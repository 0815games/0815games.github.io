import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import * as projection from '../src/multiplayer/guest-save.mjs';
import {createGuestTransitionGuards} from '../src/multiplayer/guest-transition-guards.mjs';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
const home=()=>({view:'map',saveSlot:0,playerName:'Ada',worldSeed:1,sector:{x:1,y:2},player:{x:3,y:4},explored:{home:1},inventory:[],xp:1,isGameOver:false});
function setup({autoBridge=false}={}) {
 const dom=new JSDOM('<!doctype html><body><button id="x">Aktion</button></body>',{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window, writes=[]; w.UI={log(){}}; w.CoopGuestProjection=projection;
 w.eval(read('coop-input-guard.js')); w.eval(read('coop-reload-barrier.js')); w.eval(read('network.js')); w.eval(read('coop-guest-save-bridge.js'));
 w.eval(read('game/game_core.js')); w.Game.state=home(); const n=w.Network;
 Object.assign(n,{active:true,myId:'a',sessionId:'s',auth:{currentUser:{uid:'a'}},db:{ref:path=>({set:async data=>writes.push({path,data:structuredClone(data)})})}});
 const guards=createGuestTransitionGuards(w.CoopInputGuard,w.CoopSaveGuard);
 const net=createGuestNetworkAdapter(n,()=>w.Game.state,{getProtection:()=>guards.getProtection()});
 const t=new GuestTransition({...net,acquire:guards.acquire,release:guards.release,quarantine:guards.quarantine,
  saveBridge:autoBridge?w.CoopGuestSaveBridge:undefined,getState:()=>w.Game.state,
  installGuest:async(host,snapshot)=>{w.Game.state={...snapshot,worldSeed:host.seed,sector:{x:8,y:8},player:{x:9,y:9},explored:{host:1}};},
  installHome:async state=>{w.Game.state=state;}});
 return {dom,w,n,guards,t,writes};
}
test('Echte Eingabe- und Speicherbarrieren koordinieren simulierten Beitritt und Rückkehr',async()=>{
 const x=setup(); await x.t.enter({seed:2});
 assert.equal(x.guards.getPhase(),'guest'); assert.equal(x.w.CoopInputGuard.isLocked(),false); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 assert.equal(x.w.Game.state.worldSeed,2); assert.throws(()=>x.n.saveToSlot(0,x.w.Game.state),/Speicherschutz/);
 x.w.Game.state.xp=8; x.w.Game.state.inventory=[{id:'loot'}]; await x.t.checkpoint();
 await x.t.leave(); assert.equal(x.guards.getPhase(),'closed'); assert.equal(x.w.CoopSaveGuard.isLocked(),false);
 assert.equal(x.w.CoopInputGuard.isLocked(),false); assert.equal(x.w.Game.state.worldSeed,1); assert.equal(x.w.Game.state.xp,8);
 assert.ok(x.writes.every(({data})=>data.worldSeed===1 && data.explored.home===1)); x.dom.window.close();
});
test('Fehlgeschlagener Heimat-Save sperrt Eingaben und Speicher weiter',async()=>{
 const x=setup(); x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 await assert.rejects(x.t.enter({seed:2}),/offline/);
 assert.equal(x.t.phase,'failed'); assert.equal(x.w.Game.state.worldSeed,1);
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); assert.equal(x.w.CoopInputGuard.isLocked(),true);
 assert.throws(()=>x.n.saveToSlot(0,x.w.Game.state),/Speicherschutz/); x.dom.window.close();
});
test('Gast-Savefehler sperrt Cloud und verhindert Rückkehr-Freigabe',async()=>{
 const x=setup(); await x.t.enter({seed:2});
 x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 await assert.rejects(x.t.checkpoint(),/offline/); assert.equal(x.t.phase,'failed');
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); assert.equal(x.w.CoopInputGuard.isLocked(),true);
 await assert.rejects(x.t.leave(),/nicht aktiv/);
 await assert.rejects(x.t.recover(),/offline/);
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); assert.equal(x.w.CoopInputGuard.isLocked(),true);
 x.dom.window.close();
});

test('Nach Checkpointfehler: Eingaben einfrieren, Fortschritt nach Reconnect sichern und Heimat wiederherstellen',async()=>{
 const x=setup(); await x.t.enter({seed:2}); x.w.Game.state.xp=44;
 const original=x.n.db.ref; x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 await assert.rejects(x.t.checkpoint(),/offline/);
 assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 x.n.db.ref=original; await x.t.recover();
 assert.equal(x.t.phase,'closed'); assert.equal(x.w.Game.state.worldSeed,1); assert.equal(x.w.Game.state.xp,44);
 assert.equal(x.w.CoopInputGuard.isLocked(),false); assert.equal(x.w.CoopSaveGuard.isLocked(),false);
 assert.equal(x.writes.at(-1).data.worldSeed,1); assert.equal(x.writes.at(-1).data.xp,44);
 x.dom.window.close();
});
test('Fehler während Kampf kann nicht durch unvollständige Eingabesicherung wiederhergestellt werden',async()=>{
 const x=setup(); await x.t.enter({seed:2}); x.w.Game.state.view='combat'; x.w.Game.state.enemy={hp:10};
 x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 await assert.rejects(x.t.checkpoint(),/offline/);
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); assert.equal(x.w.CoopInputGuard.isLocked(),true);
 assert.match(x.w.document.querySelector('.coop-transition-lock').textContent,/UNTERBROCHEN/);
 assert.match(x.t.quarantineError.message,/freien Karte/);
 await assert.rejects(x.t.recover(),/nicht verfügbar/); x.dom.window.close();
});
test('Sitzungswechsel nach Fehler erlaubt kein Wiederherstellen oder Freigeben',async()=>{
 const x=setup(); await x.t.enter({seed:2});
 x.n.db.ref=()=>({set:async()=>{throw Error('offline');}}); await assert.rejects(x.t.checkpoint(),/offline/);
 x.n.sessionId='new'; await assert.rejects(x.t.recover(),/Sitzung/);
 assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 assert.equal(x.w.Game.state.worldSeed,2); x.dom.window.close();
});

test('Fehlgeschlagener Rückkehr-Save hält beide Sperren bis zum bestätigten Retry',async()=>{
 const x=setup(); await x.t.enter({seed:2}); x.w.Game.state.xp=22;
 const original=x.n.db.ref; x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 await assert.rejects(x.t.leave(),/offline/);
 assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 x.n.db.ref=original; await x.t.recover();
 assert.equal(x.w.Game.state.worldSeed,1); assert.equal(x.w.Game.state.xp,22); assert.equal(x.t.phase,'closed');
 x.dom.window.close();
});

test('Normaler Spiel-Save nutzt im simulierten Gastbetrieb die gesicherte Heimatprojektion',async()=>{
 const x=setup({autoBridge:true}); await x.t.enter({seed:2});
 assert.equal(x.w.CoopGuestSaveBridge.isActive(),true);
 x.w.Game.state.xp=33; x.w.Game.state.inventory=[{id:'loot'}];
 assert.equal(await x.w.Game.saveGame(true),true);
 assert.equal(x.w.Game.isDirty,false); assert.equal(x.w.localStorage.getItem('pipboy_save'),null);
 assert.equal(x.writes.at(-1).data.worldSeed,1); assert.equal(x.writes.at(-1).data.xp,33);
 await x.t.leave(); assert.equal(x.w.CoopGuestSaveBridge.isActive(),false);
 assert.equal(x.w.Game.state.worldSeed,1); assert.equal(x.w.Game.state.xp,33); x.dom.window.close();
});
test('Gescheiterter Spiel-Save meldet Fehler und friert die Gastwelt im Test ein',async()=>{
 const x=setup({autoBridge:true}); await x.t.enter({seed:2});
 x.n.db.ref=()=>({set:async()=>{throw Error('offline');}});
 assert.equal(await x.w.Game.saveGame(true),false);
 assert.equal(x.w.Game.isDirty,true); assert.equal(x.w.CoopInputGuard.isLocked(),true);
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); assert.equal(x.w.localStorage.getItem('pipboy_save'),null);
 x.dom.window.close();
});

test('Marker erlaubt ausschließlich geschützte Gastprojektion, nicht direkte Cloud-Saves',async()=>{
 const x=setup({autoBridge:true});x.w.localStorage.setItem('pipboy.coop.guest-recovery.v1',JSON.stringify({marker:true}));
 assert.throws(()=>x.n.saveToSlot(0,x.w.Game.state),/Wiederherstellung/);
 await x.t.enter({seed:2});x.w.Game.state.xp=23;assert.equal(await x.w.Game.saveGame(true),true);
 assert.equal(x.writes.at(-1).data.worldSeed,1);assert.equal(x.writes.at(-1).data.xp,23);
 await x.t.leave();assert.throws(()=>x.n.saveToSlot(0,x.w.Game.state),/Wiederherstellung/);x.dom.window.close();
});
