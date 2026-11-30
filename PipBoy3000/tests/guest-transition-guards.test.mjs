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
function setup() {
 const dom=new JSDOM('<!doctype html><body><button id="x">Aktion</button></body>',{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window, writes=[]; w.Game={state:home()}; w.UI={}; w.CoopGuestProjection=projection;
 w.eval(read('coop-input-guard.js')); w.eval(read('network.js')); const n=w.Network;
 Object.assign(n,{active:true,myId:'a',sessionId:'s',auth:{currentUser:{uid:'a'}},db:{ref:path=>({set:async data=>writes.push({path,data:structuredClone(data)})})}});
 const guards=createGuestTransitionGuards(w.CoopInputGuard,w.CoopSaveGuard);
 const net=createGuestNetworkAdapter(n,()=>w.Game.state,{getProtection:()=>guards.getProtection()});
 const t=new GuestTransition({...net,acquire:guards.acquire,release:guards.release,getState:()=>w.Game.state,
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
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); await assert.rejects(x.t.leave(),/nicht aktiv/);
 // Eine automatisierte Wiederherstellung und zusätzliche Eingabesperre nach
 // Checkpointfehler sind noch offen; das ist kein freigegebener Spielablauf.
 x.dom.window.close();
});
