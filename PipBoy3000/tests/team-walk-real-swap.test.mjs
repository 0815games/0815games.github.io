// Zwei reale Spielkerne mit simuliertem Netzwerk/Trupp; kein Gerätetest und
// keine aktivierte Spielfunktion. Der Gast verwendet die echten Labor-Guards,
// den Weltwechsel und den vorhandenen Network-Savepfad des Spielkerns.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createGuestWorldSwap} from '../src/multiplayer/guest-world-swap.mjs';
import {createGuestTransitionGuards} from '../src/multiplayer/guest-transition-guards.mjs';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
import {createTeamPositionClient,createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';
import {createTeamWalkRuntime} from '../src/multiplayer/team-walk-runtime.mjs';
import {createTeamWalkInput,createWalkJoystickStopper} from '../src/multiplayer/team-walk-input.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url)),id='a'.repeat(32),now=1700000000000,until=now+60000;
const clone=x=>JSON.parse(JSON.stringify(x)),map=()=>Array.from({length:50},()=>Array(50).fill('.'));
function setup(){
 const records={},saves=[];
 const db={ref:path=>({set:async v=>{records[path]=clone(v);if(path.startsWith('saves/'))saves.push({path,value:clone(v)});},
  once:async()=>({val:()=>records[path.replace('/payload','')]?.payload??null})})};
 let team={id,status:'active',host:'bob',until};
 function client(uid,seed,sector,player){
  const {window:w,dom}=loadBundle(bundle),game=w.Game;
  game.state={saveSlot:0,playerName:uid,view:'map',worldSeed:seed,sector,player,currentMap:map(),explored:{home:1},visitedSectors:[`${sector.x},${sector.y}`],
   inventory:[{id:'stimpack',count:1}],xp:3,isGameOver:false,inDialog:false};
  game.worldData={[`${sector.x},${sector.y}`]:{layout:game.state.currentMap,biome:'wasteland'}};
  game.renderStaticMap=()=>{};game.draw=()=>{};
  Object.assign(w.Network,{active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid}},db});
  return {w,dom,game,network:w.Network};
 }
 const host=client('bob',202,{x:4,y:5},{x:7,y:8}),guest=client('alice',101,{x:1,y:2},{x:3,y:4});
 const home=clone(guest.game.state),homeMaps=clone(guest.game.worldData);
 const guards=createGuestTransitionGuards(guest.w.CoopInputGuard,guest.w.CoopSaveGuard);
 const swap=createGuestWorldSwap(guest.game,guest.w.WorldGen,()=>guest.w.CoopInputGuard.isLocked() && guest.w.CoopSaveGuard.isLocked());
 const net=createGuestNetworkAdapter(guest.network,()=>guest.game.state,{getProtection:guards.getProtection});
 const transition=new GuestTransition({...net,acquire:guards.acquire,release:guards.release,quarantine:guards.quarantine,
  saveBridge:guest.w.CoopGuestSaveBridge,getState:()=>guest.game.state,installGuest:swap.installGuest,installHome:swap.installHome});
 function make(c,role,other){
  let tracker;
  const runtime=createTeamWorldRuntime({role,teamId:id,host:'bob',until,readTeam:async()=>team,serverNow:async()=>now,
   publishSector:async()=>{},loadSector:async()=>({teamId:id,world:{state:clone(host.game.state),worldData:clone(host.game.worldData)}}),transition,
   makePositions:()=>{tracker=createTeamPositionTracker(createTeamPositionClient(c.network,()=>c.game.state,other,async()=>now,until),()=>c.game.state,()=>now);return tracker;},
   showPositions:p=>{c.w.CoopTeamPresence=p;},clearPositions:()=>{c.w.CoopTeamPresence=null;},setIntervalFn:()=>1,clearIntervalFn:()=>{}});
  const run=createTeamWalkRuntime({runtime,makeWalker:()=>createTeamWalkOnly({game:c.game,
   isCurrent:()=>c.network.active && c.network.auth.currentUser.uid===c.network.myId,
   isInputLocked:()=>c.w.CoopInputGuard.isLocked(),onMove:()=>{}})});
  const input=createTeamWalkInput({window:c.w,run,stopExistingInput:createWalkJoystickStopper(c.w.UI),clock:()=>1000,
   canRelease:()=>run.getPhase()==='closed' && !c.w.CoopInputGuard.isLocked() && !c.w.CoopSaveGuard.isLocked()});
  return {...c,runtime,run,input,getTracker:()=>tracker};
 }
 return {host:make(host,'host','alice'),guest:make(guest,'guest','bob'),home,homeMaps,saves,transition,guards,
  end:()=>{team={...team,status:'ended'};}};
}
async function start(x){await x.host.run.start();await x.guest.run.start();x.host.input.start();x.guest.input.start();}
function key(x,k){x.w.dispatchEvent(new x.w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));}
function checkHome(x){
 assert.equal(x.guest.game.state.worldSeed,x.home.worldSeed);assert.deepEqual(clone(x.guest.game.state.player),x.home.player);
 assert.deepEqual(clone(x.guest.game.worldData),x.homeMaps);
 assert.ok(x.saves.length>=2);assert.ok(x.saves.every(({path,value})=>path.includes('alice') && value.worldSeed===101));
 assert.equal(x.guest.w.CoopSaveGuard.isLocked(),false);assert.equal(x.guest.w.CoopInputGuard.isLocked(),false);
}

test('Gast besucht echte Hostkarte im Laufmodell, beide sehen sich, Heimat wird sicher zurückgestellt',async()=>{
 const x=setup();try {
  await start(x);assert.equal(x.guest.game.state.worldSeed,202);assert.deepEqual(clone(x.guest.game.state.sector),{x:4,y:5});
  assert.deepEqual(clone(x.guest.game.state.inventory),x.home.inventory);
  key(x.host,'ArrowLeft');key(x.guest,'ArrowRight');
  await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);
  assert.deepEqual(x.host.getTracker().getVisible(),{x:8,y:8});assert.deepEqual(x.guest.getTracker().getVisible(),{x:6,y:8});
  await x.guest.run.stop();checkHome(x);x.guest.input.release();await x.host.run.stop();x.host.input.release();
 } finally {x.host.dom.window.close();x.guest.dom.window.close();}
});

test('Truppende friert Gast ein und Recovery speichert ausschließlich Heimat',async()=>{
 const x=setup();try {
  await start(x);key(x.guest,'ArrowRight');x.end();await assert.rejects(x.guest.run.pulse(),/nicht mehr aktiv/);
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  assert.throws(()=>x.guest.input.release(),/nicht bestätigt/);await x.guest.run.recover();checkHome(x);
  x.guest.input.release();await x.host.run.stop();x.host.input.release();
 } finally {x.host.dom.window.close();x.guest.dom.window.close();}
});

test('Fehlgeschlagener Rückkehr-Save hält Lauf- und Speichersperren bis zum Wiederholungsversuch',async()=>{
 const x=setup();try {
  await start(x);key(x.guest,'ArrowRight');const original=x.guest.network.db;
  x.guest.network.db={ref:path=>path.startsWith('saves/')?{set:async()=>{throw Error('offline');}}:original.ref(path)};
  await assert.rejects(x.guest.run.stop(),/offline/);
  assert.equal(x.guest.game.state.worldSeed,202);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);
  assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.throws(()=>x.guest.input.release(),/nicht bestätigt/);
  x.guest.network.db=original;await x.guest.run.recover();checkHome(x);
  x.guest.input.release();await x.host.run.stop();x.host.input.release();
 } finally {x.host.dom.window.close();x.guest.dom.window.close();}
});
