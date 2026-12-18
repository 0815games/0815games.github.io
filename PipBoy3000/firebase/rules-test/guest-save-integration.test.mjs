// Prüft das Labor-Protokoll mit echten Firebase-8-Clients. Der Adapter ist
// Testcode und noch nicht in das Spiel eingebunden.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {GuestSaveSession} from '../../src/multiplayer/guest-session.mjs';
import * as projection from '../../src/multiplayer/guest-save.mjs';
import {createGuestNetworkAdapter} from '../../src/multiplayer/guest-network-adapter.mjs';
const require = createRequire(import.meta.url);
const firebase = require('firebase8/app');
require('firebase8/auth'); require('firebase8/database');
const config={apiKey:'demo-key',authDomain:'demo-pipboy.firebaseapp.com',projectId:'demo-pipboy',databaseURL:'http://127.0.0.1:9000?ns=demo-pipboy'};
const limit=p=>Promise.race([p,new Promise((_,reject)=>setTimeout(()=>reject(new Error('Zeitüberschreitung')),8000))]);
const home=()=>({saveSlot:0,playerName:'ADA',worldSeed:123,sector:{x:1,y:2},player:{x:3,y:4},explored:{home:'T'},inventory:[{id:'stimpack'}],xp:1,isGameOver:false});
function client(name) {
  const app=firebase.initializeApp(config,name), auth=app.auth(), db=app.database();
  auth.useEmulator('http://127.0.0.1:9099/'); db.useEmulator('127.0.0.1',9000);
  return {app,auth,db};
}
test('Heimatstand und Fortschritt überleben Neuladen; alte Sitzung darf nicht überschreiben', {timeout:40000}, async () => {
  const rules=await readFile(new URL('../database.rules.json',import.meta.url),'utf8');
  const env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
  const a=client('guest-save-a'), b=client('guest-save-b');
  try {
    await env.clearDatabase();
    const email='guest-save@example.invalid', pass='test-password-123';
    const uid=(await limit(a.auth.createUserWithEmailAndPassword(email,pass))).user.uid;
    await limit(b.auth.signInWithEmailAndPassword(email,pass));
    await limit(a.db.ref(`sessions/${uid}`).set({id:'A',lastSeen:1}));
    const source=await readFile(new URL('../../src/network.js',import.meta.url),'utf8');
    const window={localStorage:{getItem:()=>null}};
    const context=vm.createContext({window,console,UI:{log(){}},setTimeout,clearTimeout,setInterval,clearInterval});
    vm.runInContext(source,context);
    vm.runInContext(await readFile(new URL('../../src/coop/coop_guards.js',import.meta.url),'utf8'),context);
    vm.runInContext(await readFile(new URL('../../src/game/game_core.js',import.meta.url),'utf8'),context);
    context.Game=window.Game;
    const network=window.Network;
    Object.assign(network,{db:a.db,auth:a.auth,active:true,myId:uid,sessionId:'A'});
    // Der in der App verwendete Save-Pfad und die echte Barriere werden hier
    // als Adapter erprobt; das Gastprotokoll ist weiterhin nicht eingebunden.
    await limit(network.saveToSlot(0,home()));
    window.Game.state=home(); window.CoopGuestProjection=projection;
    const token=window.CoopSaveGuard.lock(); window.CoopSaveGuard.bindHome(token);
    assert.throws(()=>network.saveToSlot(0,{...home(),worldSeed:456}),/Speicherschutz/);
    const adapter=createGuestNetworkAdapter(network,()=>window.Game.state,{getProtection:()=>token});
    let simulateFailure=false;
    const guestSession=new GuestSaveSession({flush:()=>limit(adapter.flush()),isCurrent:adapter.isCurrent,
      write:save=>simulateFailure ? Promise.reject(new Error('simuliert offline')) : limit(adapter.write(save))});
    await limit(guestSession.begin(home()));
    window.Game.state={...home(),worldSeed:456,sector:{x:7,y:8},player:{x:9,y:9},explored:{foreign:'X'},xp:99,inventory:[{id:'loot'}]};
    const transition={phase:'active',checkpoint:()=>guestSession.checkpoint(window.Game.state)};
    const bridgeToken=window.CoopGuestSaveBridge.attach(transition);
    // Der tatsächliche Spiel-Save wird über die Brücke in Firebase gesichert.
    assert.equal(await limit(window.Game.saveGame(true)),true);
    assert.equal(window.Game.isDirty,false);
    transition.phase='closed'; window.CoopGuestSaveBridge.detach(bridgeToken);
    // Ein unabhängiger Client liest genau das, was nach einem Reload vorliegt.
    const saved=(await limit(b.db.ref(`saves/${uid}/0`).once('value'))).val();
    assert.equal(saved.worldSeed,123); assert.deepEqual(saved.sector,{x:1,y:2});
    assert.deepEqual(saved.player,{x:3,y:4}); assert.deepEqual(saved.explored,{home:'T'});
    assert.equal(saved.xp,99); assert.deepEqual(saved.inventory,[{id:'loot'}]);
    // Der Fehler wird im Adapter simuliert; das anschließende Retry schreibt
    // tatsächlich mit Firebase 8 und muss den Heimatstand erhalten.
    simulateFailure=true;
    await assert.rejects(guestSession.checkpoint({...home(),worldSeed:456,xp:100}),/simuliert offline/);
    simulateFailure=false;
    const restored=await limit(guestSession.recover({...home(),worldSeed:456,xp:101}));
    assert.equal(restored.worldSeed,123); assert.equal(restored.xp,101);
    assert.equal((await limit(b.db.ref(`saves/${uid}/0`).once('value'))).val().xp,101);
    await limit(b.db.ref(`sessions/${uid}`).set({id:'B',lastSeen:2}));
    // Die Clientprüfung ist hier absichtlich unwirksam: die Regel muss schützen.
    await assert.rejects(limit(adapter.write({...home(),xp:102})),/permission_denied|PERMISSION_DENIED/i);
    assert.equal((await limit(b.db.ref(`saves/${uid}/0`).once('value'))).val().xp,101);
  } finally {
    await limit(Promise.all([a.app.delete(),b.app.delete()])).catch(()=>{}); await env.cleanup();
  }
});
