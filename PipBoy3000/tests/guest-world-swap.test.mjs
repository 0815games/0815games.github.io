import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createGuestWorldSwap} from '../src/multiplayer/guest-world-swap.mjs';
import {createGuestTransitionGuards} from '../src/multiplayer/guest-transition-guards.mjs';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url));
const clone=x=>JSON.parse(JSON.stringify(x));
function fixture() {
 const {window:w,dom}=loadBundle(bundle); const game=w.Game;
 const map=ch=>Array.from({length:50},()=>Array(50).fill(ch));
 game.state={saveSlot:0,playerName:'Ada',view:'map',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},currentMap:map('.'),
  explored:{heim:1},visitedSectors:['1,2'],inventory:[{id:'stimpack',count:1}],xp:3,isGameOver:false,inDialog:false};
 game.worldData={'1,2':{layout:game.state.currentMap,biome:'wasteland'},'1,3':{layout:map('h'),biome:'forest'}};
 game.renderStaticMap=()=>{}; game.draw=()=>{};
 const host={state:{...clone(game.state),worldSeed:202,sector:{x:4,y:5},player:{x:7,y:8},currentMap:map('g'),explored:{host:1},
  visitedSectors:['4,5'],inventory:[{id:'host-item'}],xp:999,camp:{storage:[{id:'host-secret'}]}},worldData:{}};
 host.worldData={'4,5':{layout:clone(host.state.currentMap),biome:'city'}};
 const saved=[],network=w.Network;
 Object.assign(network,{active:true,myId:'alice',sessionId:'A',auth:{currentUser:{uid:'alice'}},db:{ref:path=>({set:async value=>saved.push({path,value:clone(value)})})}});
 const guards=createGuestTransitionGuards(w.CoopInputGuard,w.CoopSaveGuard);
 const swap=createGuestWorldSwap(game,w.WorldGen,()=>w.CoopInputGuard.isLocked() && w.CoopSaveGuard.isLocked());
 const adapter=createGuestNetworkAdapter(network,()=>game.state,{getProtection:guards.getProtection});
 const transition=new GuestTransition({...adapter,acquire:guards.acquire,release:guards.release,quarantine:guards.quarantine,
  saveBridge:w.CoopGuestSaveBridge,getState:()=>game.state,installGuest:swap.installGuest,installHome:swap.installHome});
 return {w,dom,game,host,saved,guards,swap,transition};
}
test('Spielkern wechselt mit getrenntem Kartenspeicher und kehrt mit persönlichem Fortschritt zurück',async()=>{
 const x=fixture(), original=clone(x.game.worldData);
 await x.transition.enter(x.host);
 assert.equal(x.game.state.worldSeed,202); assert.equal(x.game.state.player.x,7);
 assert.deepEqual(clone(x.game.state.inventory),[{id:'stimpack',count:1}]); assert.equal(x.game.state.xp,3);
 assert.equal(x.game.state.camp,null); assert.equal(x.game.state.savedCampStorage,null);
 assert.equal(x.game.worldData['1,2'],undefined); assert.equal(x.game.state.currentMap,x.game.worldData['4,5'].layout);
 x.host.worldData['4,5'].layout[8][7]='z'; assert.equal(x.game.state.currentMap[8][7],'g');
 x.game.state.currentMap[8][7]='x'; x.game.state.inventory.push({id:'loot'}); x.game.state.xp=10;
 assert.equal(await x.game.saveGame(true),true);
 assert.equal(x.saved.at(-1).value.worldSeed,101); assert.equal(x.saved.at(-1).value.currentMap[8][7],'.');
 await x.transition.leave();
 assert.deepEqual(clone(x.game.worldData),original); assert.equal(x.game.state.currentMap,x.game.worldData['1,2'].layout);
 assert.equal(x.game.state.worldSeed,101); assert.equal(x.game.state.xp,10); assert.equal(x.game.state.inventory.at(-1).id,'loot');
 assert.equal(x.w.CoopSaveGuard.isLocked(),false); assert.equal(x.w.CoopInputGuard.isLocked(),false); x.dom.window.close();
});
test('Ungültige oder widersprüchliche Gastgeberkarten verändern Heimat nicht und bleiben gesperrt',async()=>{
 const x=fixture(), original=clone(x.game.state); x.host.worldData['4,5'].layout[0][0]='x';
 await assert.rejects(x.transition.enter(x.host),/stimmt nicht/);
 assert.deepEqual(clone(x.game.state),original); assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true); x.dom.window.close();
});
test('Ohne Sicherungen kein direkter Wechsel und keine fremde Kartenreferenz',()=>{
 const x=fixture(); assert.throws(()=>x.swap.installGuest(x.host,x.game.state),/ohne Sperre/); assert.equal(x.game.state.worldSeed,101); x.dom.window.close();
});
test('Renderfehler nach Wechsel hält Sicherung und Heimatcache für erneute Installation',async()=>{
 const x=fixture(); let error=true; x.game.renderStaticMap=()=>{if(error) throw Error('render');};
 await assert.rejects(x.transition.enter(x.host),/render/); assert.equal(x.swap.getPhase(),'installing'); assert.ok(x.w.CoopInputGuard.isLocked());
 error=false; x.swap.installHome(x.transition.home); assert.equal(x.game.state.worldSeed,101); assert.equal(x.game.worldData['1,2'].layout,x.game.state.currentMap);
 // Sperren bleiben absichtlich bestehen; der Übergang kann nicht als abgeschlossen gelten.
 assert.equal(x.w.CoopSaveGuard.isLocked(),true); x.dom.window.close();
});
test('Bei fehlgeschlagenem Rückkehr-Save bleibt die Gastkarte erhalten, Retry stellt Heimat wieder her',async()=>{
 const x=fixture(); await x.transition.enter(x.host); x.game.state.xp=22; const db=x.w.Network.db;
 x.w.Network.db={ref:()=>({set:async()=>{throw Error('offline');}})};
 await assert.rejects(x.transition.leave(),/offline/);
 assert.equal(x.game.state.worldSeed,202); assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 x.w.Network.db=db; await x.transition.recover();
 assert.equal(x.game.state.worldSeed,101); assert.equal(x.game.state.xp,22); assert.equal(x.game.state.currentMap,x.game.worldData['1,2'].layout);
 assert.equal(x.w.CoopSaveGuard.isLocked(),false); x.dom.window.close();
});
test('Sitzungswechsel verhindert Rückkehr-Freigabe und fremde Speicherung',async()=>{
 const x=fixture(); await x.transition.enter(x.host); x.w.Network.sessionId='new';
 await assert.rejects(x.transition.leave(),/Sitzung/);
 assert.equal(x.game.state.worldSeed,202); assert.equal(x.w.CoopInputGuard.isLocked(),true); assert.equal(x.w.CoopSaveGuard.isLocked(),true);
 assert.equal(x.saved.length,1); x.dom.window.close();
});

test('Sektoraustausch und Spielkern-Wechsel greifen Ende-zu-Ende ineinander',async()=>{
 const {createTeamSectorClient}=await import('../src/multiplayer/team-sector-client.mjs');
 const x=fixture(), now=1700000000000, until=now+60000; let record;
 const db={ref:()=>({set:async value=>{record=structuredClone(value);},once:async()=>({val:()=>record?.payload ?? null})})};
 const host={...x.host.state,view:'map',inDialog:false,isGameOver:false};
 const hostNet={db,active:true,myId:'bob',sessionId:'B',auth:{currentUser:{uid:'bob'}}};
 const guestNet={db,active:true,myId:'alice',sessionId:'A',auth:{currentUser:{uid:'alice'}}};
 const publish=createTeamSectorClient(hostNet,()=>host,'alice',async()=>now,()=>x.host.worldData);
 const load=createTeamSectorClient(guestNet,()=>x.game.state,'bob',async()=>now,()=>x.game.worldData);
 await publish.publish(until); const snapshot=await load.load(until);
 await x.transition.enter(snapshot); assert.equal(x.game.state.worldSeed,202); assert.equal(x.game.state.currentMap[8][7],'g');
 x.game.state.xp=100; await x.transition.leave(); assert.equal(x.game.state.worldSeed,101); assert.equal(x.game.state.xp,100);
 assert.ok(x.saved.every(({value})=>value.worldSeed===101)); x.dom.window.close();
});

test('Truppverlust vor Installation hält Heimat und beide Spielkern-Sperren',async()=>{
 const x=fixture();let checks=0;
 await assert.rejects(x.transition.enter(x.host,async()=>{checks++;return false;}),/Truppprüfung/);
 assert.equal(checks,1);assert.equal(x.game.state.worldSeed,101);assert.equal(x.swap.getPhase(),'home');
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 assert.ok(x.saved.every(({value})=>value.worldSeed===101));x.dom.window.close();
});

test('Truppverlust nach Installation verhindert Eingabefreigabe der Gastwelt',async()=>{
 const x=fixture();let checks=0;
 await assert.rejects(x.transition.enter(x.host,async()=>++checks===1),/Truppprüfung/);
 assert.equal(checks,2);assert.equal(x.game.state.worldSeed,202);assert.equal(x.swap.getPhase(),'guest');
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 assert.ok(x.saved.every(({value})=>value.worldSeed===101));x.dom.window.close();
});

test('Gastfreigabe wartet bei installierter Welt auf die erneute Truppprüfung',async()=>{
 const x=fixture();let checks=0,release,signal;
 const waiting=new Promise(resolve=>signal=resolve);
 const entering=x.transition.enter(x.host,async()=>{if(++checks===2){signal();return new Promise(resolve=>release=resolve);}return true;});
 await waiting;assert.equal(x.game.state.worldSeed,202);
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 release(true);await entering;assert.equal(x.w.CoopInputGuard.isLocked(),false);
 await x.transition.leave();assert.equal(x.game.state.worldSeed,101);x.dom.window.close();
});

function runtimeFor(x,readTeam){
 const teamId='a'.repeat(32),positions={start(){},stop(){},async refresh(){},isActive(){return true;},getVisible(){return null;}};
 return createTeamWorldRuntime({role:'guest',teamId,host:'bob',until:200,readTeam,serverNow:async()=>100,
  loadSector:async()=>({teamId,world:x.host}),transition:x.transition,makePositions:()=>positions,
  showPositions:()=>{},clearPositions:()=>{},setIntervalFn:()=>1,clearIntervalFn:()=>{}});
}
test('Truppablauf und echter Spielkern führen abgesicherten Testbeitritt und Rückkehr aus',async()=>{
 const x=fixture(),team={id:'a'.repeat(32),host:'bob',status:'active',until:200};let reads=0;
 const runtime=runtimeFor(x,async()=>{reads++;return team;});
 await runtime.start();assert.equal(x.game.state.worldSeed,202);assert.ok(reads>=5);
 x.game.state.xp=14;await runtime.stop();
 assert.equal(x.game.state.worldSeed,101);assert.equal(x.game.state.xp,14);
 assert.equal(x.w.CoopSaveGuard.isLocked(),false);assert.ok(x.saved.every(s=>s.value.worldSeed===101));x.dom.window.close();
});

test('Truppende beim Einbau der Gastwelt verhindert Runtime-Freigabe im echten Spielkern',async()=>{
 const x=fixture(),team={id:'a'.repeat(32),host:'bob',status:'active',until:200};
 const install=x.transition.installGuest;x.transition.installGuest=async(...args)=>{await install(...args);team.status='ended';};
 const runtime=runtimeFor(x,async()=>team);
 await assert.rejects(runtime.start(),/nicht mehr aktiv/);
 assert.equal(runtime.getPhase(),'failed');assert.equal(x.game.state.worldSeed,202);
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 assert.ok(x.saved.every(s=>s.value.worldSeed===101));x.dom.window.close();
});

test('Abgebrochener Eintritt stellt bestätigte Heimat wieder her und behält beide Sperren',async()=>{
 const x=fixture(),original=clone(x.game.state),maps=clone(x.game.worldData);let checks=0;
 await assert.rejects(x.transition.enter(x.host,async()=>++checks===1),/Truppprüfung/);
 x.game.state.xp=999; // Unbeaufsichtigte Änderungen werden nicht als Gastfortschritt übernommen.
 await x.transition.restoreFailedEntry();
 assert.deepEqual(clone(x.game.state),original);assert.deepEqual(clone(x.game.worldData),maps);
 assert.equal(x.transition.phase,'home-locked');assert.equal(x.swap.getPhase(),'home');
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 assert.ok(x.saved.every(s=>s.value.worldSeed===101 && s.value.xp===3));
 await assert.rejects(x.transition.restoreFailedEntry(),/nicht wiederherstellbar/);x.dom.window.close();
});

test('Sitzungswechsel nach abgebrochenem Eintritt verhindert Heimatinstallation',async()=>{
 const x=fixture();let checks=0;
 await assert.rejects(x.transition.enter(x.host,async()=>++checks===1),/Truppprüfung/);
 x.w.Network.sessionId='new';await assert.rejects(x.transition.restoreFailedEntry(),/Sitzung/);
 assert.equal(x.game.state.worldSeed,202);assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 x.dom.window.close();
});

test('Nicht abgeschlossene Installation und bereits freigegebene Gastwelt erlauben keinen Eintrittsrollback',async()=>{
 const x=fixture();x.game.renderStaticMap=()=>{throw Error('render');};
 await assert.rejects(x.transition.enter(x.host),/render/);
 await assert.rejects(x.transition.restoreFailedEntry(),/nicht wiederherstellbar/);
 assert.ok(x.w.CoopInputGuard.isLocked());x.dom.window.close();
 const y=fixture();await y.transition.enter(y.host);
 await assert.rejects(y.transition.restoreFailedEntry(),/nicht wiederherstellbar/);
 await y.transition.leave();y.dom.window.close();
});

test('Abbruch vor Installation bestätigt unveränderte Heimat ohne fremden Kartenwechsel',async()=>{
 const x=fixture(),original=clone(x.game.state),maps=clone(x.game.worldData);
 await assert.rejects(x.transition.enter(x.host,async()=>false),/Truppprüfung/);
 await x.transition.restoreFailedEntry();
 assert.deepEqual(clone(x.game.state),original);assert.deepEqual(clone(x.game.worldData),maps);
 assert.equal(x.swap.getPhase(),'home');assert.equal(x.transition.phase,'home-locked');
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());
 assert.equal(x.saved.length,1);assert.equal(x.saved[0].value.worldSeed,101);x.dom.window.close();
});

test('Abbruch vor Installation überschreibt keine zwischenzeitlich veränderte Heimat',async()=>{
 const x=fixture();await assert.rejects(x.transition.enter(x.host,async()=>false),/Truppprüfung/);
 x.game.state.xp=44;await assert.rejects(x.transition.restoreFailedEntry(),/Heimatstand.*geändert/);
 assert.equal(x.game.state.xp,44);assert.equal(x.transition.phase,'failed');
 assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());x.dom.window.close();
});

test('Sitzungswechsel nach Abbruch vor Installation verhindert Bestätigung',async()=>{
 const x=fixture();await assert.rejects(x.transition.enter(x.host,async()=>false),/Truppprüfung/);
 x.w.Network.sessionId='new';await assert.rejects(x.transition.restoreFailedEntry(),/Sitzung/);
 assert.equal(x.transition.phase,'failed');assert.ok(x.w.CoopInputGuard.isLocked());assert.ok(x.w.CoopSaveGuard.isLocked());x.dom.window.close();
});
