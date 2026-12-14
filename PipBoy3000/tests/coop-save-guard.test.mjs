import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import * as projection from '../src/multiplayer/guest-save.mjs';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestSaveSession} from '../src/multiplayer/guest-session.mjs';
const source = name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
function setup() {
 const window={localStorage:{getItem:()=>null}}, writes=[], local=[], timers=[], log=[];
 const context=vm.createContext({window,console,JSON,Date,setTimeout:fn=>{timers.push(fn);return timers.length;},clearTimeout(){},
  localStorage:{setItem:(...x)=>local.push(['set',...x]),removeItem:(...x)=>local.push(['remove',...x])},
  location:{reload:()=>log.push('reload')},UI:{log(){},update(){},showGameOver(){log.push('gameover');}},document:{getElementById:()=>null}});
 vm.runInContext(source('network.js'),context); vm.runInContext(source('coop/coop_guards.js'),context); vm.runInContext(source('game/game_core.js'),context);
 context.Game=window.Game; context.Network=window.Network; vm.runInContext(source('game/game_combat.js'),context);
 const n=window.Network,g=window.Game;
 Object.assign(n,{active:true,myId:'a',sessionId:'s',auth:{currentUser:{uid:'a'}},db:{ref:path=>({set:async value=>writes.push([path,value]),
  once:async()=>({val:()=>null}),update:async value=>writes.push([path,value]),remove:async()=>writes.push([path,'remove'])})}});
 g.state={saveSlot:0,playerName:'ADA',hp:1,lvl:1,xp:0};
 window.CoopGuestProjection=projection;
 return {n,g,combat:window.Combat,guard:window.CoopSaveGuard,bridge:window.CoopGuestSaveBridge,writes,local,timers,log,context};
}
test('Normalspeicherung läuft; Sperre blockiert Cloud, Highscore und lokalen Save und behält Dirty',async()=>{
 const x=setup(); x.g.saveGame(true); assert.equal(x.writes.length,2); assert.equal(x.local.length,1);
 const token=x.guard.lock(); x.g.state.hp=7; x.g.saveGame(true);
 assert.equal(x.writes.length,2); assert.equal(x.local.length,1); assert.equal(x.g.isDirty,true);
 assert.throws(()=>x.n.saveToSlot(0,x.g.state),/Speicherschutz/);
 x.n.updateHighscore(x.g.state); x.n.registerDeath(x.g.state); assert.equal(x.writes.length,2);
 assert.throws(()=>x.guard.unlock({}),/Freigabe/); assert.throws(()=>x.guard.lock(),/bereits aktiv/);
 x.guard.unlock(token); x.g.performSave(); assert.equal(x.writes.length,4); assert.equal(x.local.length,2); assert.equal(x.g.isDirty,false);
});
test('Save-Timer, Slotlöschung, Reset und Gegnerzug bleiben während Sperre ohne Wirkung',async()=>{
 const x=setup(); x.g.saveGame(); const token=x.guard.lock(); x.timers[0]();
 await assert.rejects(x.n.deleteSlot(0),/Speicherschutz/); x.g.deleteSave(0);
 x.combat.enemy={hp:1,dmg:100}; x.combat.enemyTurn();
 assert.equal(x.g.state.hp,1); assert.equal(x.g.isDirty,true); assert.equal(x.writes.length,0); assert.equal(x.local.length,0); assert.deepEqual(x.log,[]);
 x.guard.unlock(token); await x.n.deleteSlot(0); assert.equal(x.writes[0][1]._deleted,true);
});
test('Bereits gestartete Löschung nach asynchronem Lesen stoppt vor Tombstone',async()=>{
 const x=setup(), waiting=deferred(); x.n.db.ref=path=>({once:()=>waiting.promise,set:async value=>x.writes.push([path,value])});
 const p=x.n.deleteSlot(0), handled=assert.rejects(p,/Speicherschutz/); const token=x.guard.lock();
 x.guard.unlock(token); // auch ein kurzer Übergang darf die alte Löschung nicht nachlaufen lassen
 waiting.resolve({val:()=>null}); await handled; assert.equal(x.writes.length,0);
 await assert.rejects(x.n.flushSavesForSlot(0),/nicht bestätigt/);
});
test('Verzögerter Permadeath-Callback entfernt während Sperre keinen lokalen Stand',()=>{
 const x=setup(); x.g.getStat=()=>0; x.g.equipDef=()=>0; x.g.state.maxHp=1;
 x.combat.enemy={name:'Mutant',hp:1,dmg:100}; x.combat.render=()=>{}; x.combat.log=()=>{}; x.combat.triggerFeedback=()=>{};
 x.context.Math=Object.create(Math); x.context.Math.random=()=>0; x.combat.enemyTurn();
 const deletion=x.timers.at(-1); assert.equal(typeof deletion,'function');
 const token=x.guard.lock(); const count=x.local.length; x.guard.unlock(token); deletion();
 assert.equal(x.local.length,count);
});

test('Geschützter Cloudpfad projiziert Gastfortschritt immer auf den gebundenen Heimatstand',async()=>{
 const x=setup(); Object.assign(x.g.state,{worldSeed:1,sector:{x:1,y:2},player:{x:3,y:4},explored:{home:1},inventory:[],xp:1});
 const token=x.guard.lock(); x.guard.bindHome(token);
 assert.throws(()=>x.guard.bindHome(token),/Bindung/);
 const adapter=createGuestNetworkAdapter(x.n,()=>x.g.state,{protection:token});
 const session=new GuestSaveSession(adapter); await session.begin(x.g.state);
 Object.assign(x.g.state,{worldSeed:2,sector:{x:9,y:9},player:{x:8,y:8},explored:{guest:1},xp:5,inventory:[{id:'loot'}]});
 await session.checkpoint(x.g.state);
 assert.equal(x.writes.length,2);
 assert.equal(x.writes[1][1].worldSeed,1); assert.deepEqual(x.writes[1][1].sector,{x:1,y:2});
 assert.deepEqual(x.writes[1][1].explored,{home:1}); assert.equal(x.writes[1][1].xp,5);
 assert.equal(x.local.length,0);
 const restored=await session.finish(x.g.state); assert.equal(restored.worldSeed,1); assert.equal(restored.xp,5);
 assert.throws(()=>x.guard.unlock(token),/Freigabe/);
 await assert.rejects(x.guard.releaseHome(token),/Heimatwelt/);
 x.g.state=restored; await x.guard.releaseHome(token);
 assert.throws(()=>x.n.saveToSlot(0,x.g.state,token),/nicht aktiv/);
});
test('Token, Kontowechsel, Charakter und fehlende Projektion verhindern geschützte Writes',()=>{
 const x=setup(); Object.assign(x.g.state,{worldSeed:1,sector:{x:1},player:{x:1}});
 const token=x.guard.lock(); assert.throws(()=>x.n.saveToSlot(0,x.g.state,token),/Speicherschutz/);
 x.guard.bindHome(token);
 assert.throws(()=>x.n.saveToSlot(0,x.g.state,{}),/Speicherschutz/);
 assert.throws(()=>x.n.saveToSlot(1,x.g.state,token),/Charakter/);
 assert.throws(()=>x.n.saveToSlot(0,{...x.g.state,playerName:'BEA'},token),/Charakter/);
 x.n.sessionId='new'; assert.throws(()=>x.n.saveToSlot(0,x.g.state,token),/Sitzung/);
 x.n.sessionId='s'; x.g.state.isGameOver=true; assert.throws(()=>x.n.saveToSlot(0,x.g.state,token),/Charakter/);
 assert.equal(x.writes.length,0); assert.throws(()=>x.guard.unlock(token),/Freigabe/);
});

test('Freigabe verlangt den zuletzt bestätigten Heimatstand, auch nach asynchronen Änderungen',async()=>{
 const x=setup(); Object.assign(x.g.state,{worldSeed:1,sector:{x:1},player:{x:1}});
 const token=x.guard.lock(); x.guard.bindHome(token);
 await assert.rejects(x.guard.releaseHome(token),/nicht bestätigt/);
 await x.n.saveToSlot(0,x.g.state,token);
 x.g.state.xp=10; await assert.rejects(x.guard.releaseHome(token),/nicht bestätigt/);
 await x.n.saveToSlot(0,x.g.state,token);
 await x.guard.releaseHome(token); assert.equal(x.guard.isLocked(),false);
});

test('Freigabe wartet auf Server und bricht bei Änderungen während der Wartezeit ab',async()=>{
 const x=setup(), pending=deferred(); Object.assign(x.g.state,{worldSeed:1,sector:{x:1},player:{x:1}});
 x.n.db.ref=()=>({set:()=>pending.promise});
 const token=x.guard.lock(); x.guard.bindHome(token);
 const save=x.n.saveToSlot(0,x.g.state,token); let settled=false;
 const release=x.guard.releaseHome(token).finally(()=>{settled=true;});
 await new Promise(resolve=>setImmediate(resolve)); assert.equal(settled,false);
 x.g.state.xp=20; pending.resolve(); await save;
 await assert.rejects(release,/nicht bestätigt/); assert.equal(x.guard.isLocked(),true);
});

test('Geschützte automatische Saves nutzen die Brücke und warten auf Bestätigung',async()=>{
 const x=setup(), pending=deferred(); const token=x.guard.lock();
 const t={phase:'active',checkpoint:()=>pending.promise}; const bridgeToken=x.bridge.attach(t);
 const p=x.g.saveGame(true); assert.equal(x.g.isDirty,true); assert.equal(x.local.length,0); assert.equal(x.writes.length,0);
 pending.resolve(); assert.equal(await p,true); assert.equal(x.g.isDirty,false);
 x.bridge.detach(bridgeToken); x.guard.unlock(token);
});
test('Ein älterer bestätigter Save darf neuere Änderungen nicht als gespeichert markieren',async()=>{
 const x=setup(), a=deferred(),b=deferred(); let count=0; const token=x.guard.lock();
 const t={phase:'active',checkpoint:()=>++count===1?a.promise:b.promise}, bridgeToken=x.bridge.attach(t);
 const first=x.g.saveGame(true); x.g.state.xp=10; const second=x.g.saveGame(true);
 a.resolve(); assert.equal(await first,false); assert.equal(x.g.isDirty,true);
 b.resolve(); assert.equal(await second,true); assert.equal(x.g.isDirty,false);
 x.bridge.detach(bridgeToken); x.guard.unlock(token);
});
test('Fehler oder abgelöste Brücke melden keinen erfolgreichen Speicherstand',async()=>{
 const x=setup(), pending=deferred(); const token=x.guard.lock();
 const t={phase:'active',checkpoint:()=>pending.promise}, bridgeToken=x.bridge.attach(t);
 const save=x.g.saveGame(true); t.phase='failed'; pending.reject(Error('offline'));
 assert.equal(await save,false); assert.equal(x.g.isDirty,true); assert.equal(x.local.length,0);
 x.bridge.detach(bridgeToken); assert.throws(()=>x.bridge.checkpoint(),/nicht aktiv/);
 assert.throws(()=>x.bridge.detach(bridgeToken),/Ungültige/); x.guard.unlock(token);
});
test('Alte Bestätigung nach Charakterwechsel oder Brückenabmeldung räumt Dirty nicht ab',async()=>{
 const x=setup(), pending=deferred(); const token=x.guard.lock();
 const t={phase:'active',checkpoint:()=>pending.promise}, bridgeToken=x.bridge.attach(t);
 const save=x.g.saveGame(true); x.g.state={...x.g.state,playerName:'BEA'}; x.bridge.detach(bridgeToken);
 pending.resolve(); assert.equal(await save,false); assert.equal(x.g.isDirty,true); x.guard.unlock(token);
});

test('Verzögerte Bestätigung einer alten Brücke darf neue Gast-Sitzung nicht sauber markieren',async()=>{
 const x=setup(), pending=deferred(); const token=x.guard.lock();
 const a={phase:'active',checkpoint:()=>pending.promise}, b={phase:'active',checkpoint:async()=>{}};
 const old=x.bridge.attach(a), save=x.g.saveGame(true); x.bridge.detach(old);
 const next=x.bridge.attach(b); pending.resolve(); await save; assert.equal(x.g.isDirty,true);
 x.bridge.detach(next); x.guard.unlock(token);
});

test('Direkte Zustandsänderung während eines Saves bleibt trotz fehlendem Save-Aufruf schmutzig',async()=>{
 const x=setup(), pending=deferred(), token=x.guard.lock();
 const bridgeToken=x.bridge.attach({phase:'active',checkpoint:()=>pending.promise});
 const save=x.g.saveGame(true); x.g.state.xp=77; pending.resolve();
 assert.equal(await save,false); assert.equal(x.g.isDirty,true);
 x.bridge.detach(bridgeToken); x.guard.unlock(token);
});

test('Paralleler direkter performSave verhindert ein zu frühes Sauber-Melden',async()=>{
 const x=setup(), a=deferred(), b=deferred(); let count=0; const token=x.guard.lock();
 const bridgeToken=x.bridge.attach({phase:'active',checkpoint:()=>++count===1?a.promise:b.promise});
 const one=x.g.saveGame(true), two=x.g.performSave(); a.resolve(); assert.equal(await one,false); assert.equal(x.g.isDirty,true);
 b.resolve(); assert.equal(await two,true); assert.equal(x.g.isDirty,false);
 x.bridge.detach(bridgeToken); x.guard.unlock(token);
});
