// Zusammengesetzter Laborversuch: Spielkern in JSDOM, Loopback-HTTP und
// atomarer In-Memory-Server. KEIN echter Browser-/Zwei-Geräte-Test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {webcrypto} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {createTeamSwapIdentity} from '../src/multiplayer/team-swap-identity.mjs';
import {createAuthoritySectorClient} from '../src/multiplayer/team-authority-sector-client.mjs';
import {createAuthorityPositionClient} from '../src/multiplayer/team-authority-position-client.mjs';
import {createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';
import {createTeamWalkRuntime} from '../src/multiplayer/team-walk-runtime.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';
import {createTeamWalkInput,createWalkJoystickStopper} from '../src/multiplayer/team-walk-input.mjs';
import {createGuestTabCoordinator} from '../src/multiplayer/guest-tab-coordinator.mjs';
import {createGuestReloadMarker} from '../src/multiplayer/guest-reload-marker.mjs';
import {createGuestWriteFence} from '../src/multiplayer/guest-write-fence.mjs';
import {createGuestWorldSwap} from '../src/multiplayer/guest-world-swap.mjs';
import {createGuestTransitionGuards} from '../src/multiplayer/guest-transition-guards.mjs';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createGuestSlotJournal,createGuestSlotJournalStore} from '../src/multiplayer/guest-slot-journal.mjs';
import {createGuestSlotBootFence} from '../src/multiplayer/guest-slot-boot-fence.mjs';
import {createGuestSlotTransitionAdapter} from '../src/multiplayer/guest-slot-transition-adapter.mjs';
import {fingerprintSlotSnapshotWeb} from '../src/multiplayer/slot-snapshot-fingerprint.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url)), now=1700000000000,until=now+60000;
const clone=x=>JSON.parse(JSON.stringify(x)),map=()=>Array.from({length:50},()=>Array(50).fill('.'));
async function setup({lockedSlots=false,experimentalJournalRelease=false,asyncFingerprint=false,fingerprintHook=null,onFlush=()=>{}}={}){
 let root={sessions:{bob:{id:'bobS'},alice:{id:'aliceS'}},players:{bob:{_session:'bobS',lastSeen:now,name:'Bob',sector:{x:4,y:5}},
  alice:{_session:'aliceS',lastSeen:now,name:'Alice',sector:{x:1,y:2}}},saves:{bob:{0:{playerName:'Bob'}},alice:{0:{playerName:'Alice'}}},
  experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},experimentalInvitations:{alice:{bob:{status:'accepted',sender:'bob',expiresAt:until}}}};
 let tail=Promise.resolve(),clock=1000,saveHook=async()=>{},httpHook=async(_uid,_opts,response)=>response,saves=[];
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async r=>{if(!['alice','bob'].includes(r.token))throw Error('invalid');return {uid:r.token,session:r.session};};
 const config={verifyIdentity,transact,readSnapshot:async()=>structuredClone(root),now:()=>now};
 const service=createTeamService(config),positionService=createTeamPositionService(config),sectorService=createTeamSectorService(config);
 let slotService;
 if(lockedSlots){const admission=createSaveSlotAdmissionService(config),saves=createLockedGuestSaveService(config),release=createSaveSlotReleaseService(config),
  adopt=createSaveSlotAdoptionService(config),boundary=createSaveSlotBoundaryRecoveryService(config),reader=createSaveSlotReadService(config);
  slotService={acquire:admission.acquire,write:saves.write,resolve:saves.resolve,release:release.release,adopt:adopt.adopt,recoverBoundary:boundary.recover,read:reader.read};}

 let handle;const server=createServer((req,res)=>handle(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin=`http://127.0.0.1:${server.address().port}`;handle=createEmulatorTeamHttpHandler({service,positionService,sectorService,slotService,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
 const db={ref:path=>({set:async value=>{await saveHook(path,value);if(path.startsWith('saves/'))saves.push({path,value:clone(value)});}})};
 function game(uid,name,seed,sector,player){
  const {window:w,dom}=loadBundle(bundle),game=w.Game,observers=[];
  const OriginalObserver=w.MutationObserver;w.MutationObserver=class extends OriginalObserver {constructor(callback){super(callback);observers.push(this);}};
  game.state={saveSlot:0,playerName:name,view:'map',worldSeed:seed,sector,player,currentMap:map(),explored:{home:1},visitedSectors:[`${sector.x},${sector.y}`],
   inventory:[{id:'stimpack',count:1}],xp:3,isGameOver:false,inDialog:false};
  game.worldData={[`${sector.x},${sector.y}`]:{layout:game.state.currentMap,biome:'wasteland'}};
  game.renderStaticMap=()=>{};game.draw=()=>{};
  Object.assign(w.Network,{active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid,getIdToken:async()=>uid}},db});
  return {w,dom,game,network:w.Network,observers};
 }
 const host=game('bob','Bob',202,{x:4,y:5},{x:7,y:8}),guest=game('alice','Alice',101,{x:1,y:2},{x:3,y:4});
 const home=clone(guest.game.state),homeMaps=clone(guest.game.worldData);if(lockedSlots)root.saves.alice[0]=clone(home);
 for(const c of [host,guest]){
  c.identity=await createTeamSwapIdentity({network:c.network,getState:()=>c.game.state,
   isLocked:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked(),crypto:webcrypto});
  c.http=createTeamHttpClient({network:c.network,identity:c.identity,fetcher:async(path,opts)=>httpHook(c.network.myId,opts,await fetch(origin+path,opts))});
 }
 const {id}=await host.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'alice',slot:0,name:'Bob'}});
 await guest.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Alice'}});
 const guards=createGuestTransitionGuards(guest.w.CoopInputGuard,guest.w.CoopSaveGuard);
 const swap=createGuestWorldSwap(guest.game,guest.w.WorldGen,()=>guest.w.CoopInputGuard.isLocked()&&guest.w.CoopSaveGuard.isLocked());
 const net=createGuestNetworkAdapter(guest.network,()=>guest.game.state,{getProtection:guards.getProtection});
 let transition,journal,slotAdapter;
 if(lockedSlots){
  journal=createGuestSlotJournal({store:createGuestSlotJournalStore(new IDBFactory()),crypto:webcrypto,
   getIdentity:()=>({account:'alice',session:guest.network.sessionId,sessionTag:'a'.repeat(64)}),acquire:guest.http.acquireLabSlot,
   write:guest.http.writeLabSlot,resolveWrite:guest.http.resolveLabSlot,release:guest.http.releaseLabSlot,adopt:guest.http.adoptLabSlot,recoverBoundary:guest.http.recoverLabSlotBoundary});
  const fence=createGuestSlotBootFence({storage:guest.w.localStorage,journal});
  slotAdapter=createGuestSlotTransitionAdapter({guards,fence,journal,experimentalJournalRelease,readSlot:guest.http.readLabSlot,fingerprint:s=>fingerprintHook?fingerprintHook(clone(s)):asyncFingerprint?fingerprintSlotSnapshotWeb(clone(s),webcrypto):fingerprintSlotSnapshot(clone(s)),
   getState:()=>guest.game.state,isCurrent:()=>{try{guest.identity.check();return true;}catch{return false;}},
   isProtected:()=>guest.w.CoopSaveGuard.isLocked(),flushExisting:()=>{onFlush();return guest.network.flushSavesForSlot(guest.game.state.saveSlot);},saveBridge:guest.w.CoopGuestSaveBridge,
   installGuest:(...args)=>guest.identity.install(swap.installGuest,...args),installHome:(...args)=>guest.identity.install(swap.installHome,...args)});
  transition=slotAdapter.transition;
 }else transition=new GuestTransition({...net,acquire:guards.acquire,release:guards.release,quarantine:guards.quarantine,
  saveBridge:guest.w.CoopGuestSaveBridge,getState:()=>guest.game.state,
  installGuest:(...args)=>guest.identity.install(swap.installGuest,...args),installHome:(...args)=>guest.identity.install(swap.installHome,...args)});
 function make(c,role){
  let tracker;
  const check=()=>{try{c.identity.check();return true;}catch{return false;}};
  const sector=createAuthoritySectorClient({teamId:id,until,getState:()=>c.game.state,getWorldData:()=>c.game.worldData,isCurrent:check,
   nextSequence:c.http.reservePosition,publishSector:c.http.publishSector,readSector:c.http.readSector,clock:()=>clock});
  const runtime=createTeamWorldRuntime({role,teamId:id,host:'bob',until,readTeam:()=>c.http.readActive(id),serverNow:async()=>now,
   publishSector:sector.publish,loadSector:sector.load,transition,
   makePositions:()=>{const adapter=createAuthorityPositionClient({teamId:id,getState:()=>c.game.state,isCurrent:check,
    nextSequence:c.http.reservePosition,publishPosition:c.http.publishPosition,readOther:c.http.readPosition,clock:()=>clock});
    tracker=createTeamPositionTracker(adapter,()=>c.game.state,()=>clock);return tracker;},
   showPositions:p=>{c.w.CoopTeamPresence=p;},clearPositions:()=>{c.w.CoopTeamPresence=null;},setIntervalFn:()=>1,clearIntervalFn:()=>{}});
  const run=createTeamWalkRuntime({runtime,makeWalker:()=>createTeamWalkOnly({game:c.game,isCurrent:check,
   isInputLocked:()=>c.w.CoopInputGuard.isLocked(),onMove:()=>{}})});
  const input=createTeamWalkInput({window:c.w,run,stopExistingInput:createWalkJoystickStopper(c.w.UI),clock:()=>clock,
   canRelease:()=>run.getPhase()==='closed'&&!c.w.CoopInputGuard.isLocked()&&!c.w.CoopSaveGuard.isLocked()});
  return {...c,runtime,run,input,getTracker:()=>tracker};
 }
 return {host:make(host,'host'),guest:make(guest,'guest'),home,homeMaps,transition,journal,slotAdapter,id,getRoot:()=>root,getSaves:()=>saves,
  setClock:n=>{clock=n;},setSaveHook:fn=>{saveHook=fn;},setHttpHook:fn=>{httpHook=fn;},async close(){for(const observer of [...host.observers,...guest.observers])observer.disconnect();host.dom.window.close();guest.dom.window.close();await new Promise(r=>server.close(r));}};
}
async function start(x){
 for(const c of [x.host,x.guest]) c.actionProof=c.w.CoopWalkActionGuard.acquire({canRelease:()=>
  c.run.getPhase()==='closed'&&!c.w.CoopInputGuard.isLocked()&&!c.w.CoopSaveGuard.isLocked()});
 await x.host.run.start();await x.guest.run.start();x.host.input.start();x.guest.input.start();
}
function releaseActions(c){c.w.CoopWalkActionGuard.release(c.actionProof);}
function key(c,k){c.w.dispatchEvent(new c.w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));}
function homeIsSafe(x){
 assert.equal(x.guest.game.state.worldSeed,x.home.worldSeed);assert.deepEqual(clone(x.guest.game.state.player),x.home.player);
 assert.deepEqual(clone(x.guest.game.worldData),x.homeMaps);
 assert.ok(x.getSaves().length>=2);assert.ok(x.getSaves().every(({path,value})=>path.includes('alice')&&value.worldSeed===101));
 assert.equal(x.guest.w.CoopInputGuard.isLocked(),false);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),false);
}
test('Labor-HTTP verbindet Sektor, Weltwechsel, zwei Spielkerne und Positionen',async()=>{
 const x=await setup();try{
  await start(x);assert.equal(x.guest.game.state.worldSeed,202);assert.deepEqual(clone(x.guest.game.state.inventory),x.home.inventory);
  const before=clone(x.guest.game.state);
  x.guest.game.move(1,0);x.guest.game.forceOpenChest(0,0);x.guest.game.addToInventory('stimpack',2);
  x.guest.w.Combat.start('rat');assert.deepEqual(clone(x.guest.game.state),before);
  assert.throws(()=>releaseActions(x.guest),/nicht bestätigt/);
  assert.equal(await x.guest.game.saveGame(true),true);
  assert.ok(x.getSaves().every(({value})=>value.worldSeed===101));
  key(x.host,'ArrowLeft');key(x.guest,'ArrowRight');
  await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);
  assert.deepEqual(x.host.getTracker().getVisible(),{x:8,y:8});assert.deepEqual(x.guest.getTracker().getVisible(),{x:6,y:8});
  assert.equal(x.getRoot().coopSectorLab[x.id].payload.teamId,x.id);
  await x.guest.run.stop();homeIsSafe(x);releaseActions(x.guest);x.guest.input.release();await x.host.run.stop();releaseActions(x.host);x.host.input.release();
 }finally{await x.close();}
});
test('Truppende im HTTP-Dienst quarantänisiert und stellt Heimat wieder her',async()=>{
 const x=await setup();try{
  await start(x);await x.host.http.send({operationId:'3'.repeat(32),action:'leave',input:{id:x.id}});
  await assert.rejects(x.guest.run.pulse());assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  assert.throws(()=>x.guest.input.release());await x.guest.run.recover();homeIsSafe(x);releaseActions(x.guest);x.guest.input.release();
 }finally{await x.close();}
});
test('Während Heimat-Save ablaufender Host-Sektor wird nicht installiert oder freigegeben',async()=>{
 const x=await setup();try{
  await x.host.run.start();x.setSaveHook(async path=>{if(path.startsWith('saves/'))x.setClock(31000);});
  await assert.rejects(x.guest.run.start(),/Sektorstand vor Eintritt abgelaufen/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  assert.equal(x.transition.phase,'failed');await x.transition.restoreFailedEntry();assert.equal(x.transition.phase,'home-locked');
 }finally{await x.close();}
});
test('Sektorablauf während Installation verhindert Gastfreigabe und erlaubt gesperrten Rückwechsel',async()=>{
 const x=await setup();try{
  await x.host.run.start();x.guest.game.renderStaticMap=()=>x.setClock(31000);
  await assert.rejects(x.guest.run.start(),/Sektorstand vor Eintritt abgelaufen/);
  assert.equal(x.guest.game.state.worldSeed,202);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  await x.transition.restoreFailedEntry();assert.equal(x.guest.game.state.worldSeed,101);
  assert.deepEqual(clone(x.guest.game.worldData),x.homeMaps);assert.equal(x.transition.phase,'home-locked');
  assert.ok(x.getSaves().every(({value})=>value.worldSeed===101));
 }finally{await x.close();}
});
test('Rückkehr-Saveausfall im verbundenen Laufmodell hält Gastwelt gesperrt bis Recovery',async()=>{
 const x=await setup();try{
  await start(x);x.setSaveHook(async path=>{if(path.startsWith('saves/'))throw Error('offline');});
  await assert.rejects(x.guest.run.stop(),/offline/);assert.equal(x.guest.game.state.worldSeed,202);
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  x.setSaveHook(async()=>{});await x.guest.run.recover();homeIsSafe(x);releaseActions(x.guest);x.guest.input.release();
  await x.host.run.stop();releaseActions(x.host);x.host.input.release();
 }finally{await x.close();}
});
test('Truppende während der Heimat-Savebarriere lässt den Gast vor Installation gesperrt',async()=>{
 const x=await setup();try{
  await x.host.run.start();let ended=false;
  x.setSaveHook(async path=>{if(path.startsWith('saves/')&&!ended){ended=true;await x.host.http.send({operationId:'4'.repeat(32),action:'leave',input:{id:x.id}});}});
  await assert.rejects(x.guest.run.start(),/unbestätigt/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  await x.transition.restoreFailedEntry();assert.equal(x.transition.phase,'home-locked');
  assert.deepEqual(clone(x.guest.game.worldData),x.homeMaps);
 }finally{await x.close();}
});

function tabs(x){
 const values=new Map(),held=new Set();let n=0;
 const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const locks={request:async(name,options,fn)=>{if(held.has(name))return fn(null);held.add(name);try{return await fn({name});}finally{held.delete(name);}}};
 const make=()=>{const marker=createGuestReloadMarker(storage,()=>`mark${++n}`),fence=createGuestWriteFence(storage,()=>`fence_${String(++n).padStart(16,'0')}`);
  return {marker,fence,client:createGuestTabCoordinator({locks,marker,fence,account:'alice',slot:0,character:'Alice',isCurrent:()=>{try{x.guest.identity.check();return true;}catch{return false;}}})};};
 return [make(),make()];
}
test('Gastsitzung im Laufmodell hält Tab-Lock, projiziert Saves und entwertet alte Heimattickets',async()=>{
 const x=await setup();try{
  const [a,b]=tabs(x),old=await b.client.loadHome(async()=>clone(x.home)),loaded=await a.client.loadHome(async()=>clone(x.home));
  const lease=await a.client.startGuest(loaded.ticket);await start(x);
  await assert.rejects(b.client.ordinaryWrite(old.ticket,async()=>true),/anderem Tab/);
  assert.equal(await lease.checkpoint(()=>x.guest.game.saveGame(true)),true);assert.ok(a.marker.read());
  await lease.finish(async()=>{await x.guest.run.stop();return true;});homeIsSafe(x);assert.equal(a.marker.read(),null);
  releaseActions(x.guest);x.guest.input.release();await x.host.run.stop();releaseActions(x.host);x.host.input.release();
  await assert.rejects(b.client.ordinaryWrite(old.ticket,async()=>true),/Veraltete/);
  const refreshed=await b.client.loadHome(async()=>clone(x.guest.game.state));assert.equal(refreshed.home.worldSeed,101);
 }finally{await x.close();}
});
test('Fehlgeschlagener Gast-Rückkehrsave hält Tab-Warnmarker bis bestätigter Recovery',async()=>{
 const x=await setup();try{
  const [a,b]=tabs(x),loaded=await a.client.loadHome(async()=>clone(x.home)),lease=await a.client.startGuest(loaded.ticket);await start(x);
  x.setSaveHook(async path=>{if(path.startsWith('saves/'))throw Error('offline');});
  await assert.rejects(lease.finish(async()=>{await x.guest.run.stop();return true;}),/offline/);assert.ok(a.marker.read());
  assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);await assert.rejects(b.client.loadHome(async()=>clone(x.home)),/anderem Tab/);
  await lease.abandon();await assert.rejects(b.client.loadHome(async()=>clone(x.home)),/Wiederherstellung/);
  x.setSaveHook(async()=>{});await b.client.recover(lease.record,async()=>{await x.guest.run.recover();return true;});
  assert.equal(b.marker.read(),null);homeIsSafe(x);releaseActions(x.guest);x.guest.input.release();
  await x.host.run.stop();releaseActions(x.host);x.host.input.release();
 }finally{await x.close();}
});

test('Zwei Spielkerne laufen mit Slotjournal und Serverlock; Heimatfreigabe bleibt vorsichtig gesperrt',async()=>{
 const x=await setup({lockedSlots:true});try{
  await start(x);assert.ok(x.getRoot().coopSaveLocks.alice[0]);assert.equal(x.guest.game.state.worldSeed,202);
  key(x.host,'ArrowLeft');key(x.guest,'ArrowRight');await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);await Promise.all([x.host.run.pulse(),x.guest.run.pulse()]);
  assert.deepEqual(x.host.getTracker().getVisible(),{x:8,y:8});assert.deepEqual(x.guest.getTracker().getVisible(),{x:6,y:8});
  assert.equal(x.guest.w.CoopGuestSaveBridge.isActive(),true);assert.equal(await x.guest.game.saveGame(true),true);assert.equal(x.getRoot().saves.alice[0].worldSeed,101);
  await assert.rejects(x.guest.run.stop(),/Freigabe benötigt/);assert.equal(x.guest.game.state.worldSeed,101);
  assert.deepEqual(clone(x.guest.game.state.player),x.home.player);assert.equal(x.slotAdapter.getStage(),'home-locked');
  assert.ok(x.getRoot().coopSaveLocks.alice[0]);assert.equal((await x.journal.state()).marker.phase,'active');
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
 }finally{await x.close();}
});

test('Truppende im verbundenen Slotjournal-Lauf stellt Heimat wieder her ohne Serverlock zu öffnen',async()=>{
 const x=await setup({lockedSlots:true});try{await start(x);await x.host.http.send({operationId:'3'.repeat(32),action:'leave',input:{id:x.id}});
  await assert.rejects(x.guest.run.pulse());assert.equal(x.transition.phase,'failed');await assert.rejects(x.guest.run.recover(),/Freigabe benötigt/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.ok(x.getRoot().coopSaveLocks.alice[0]);assert.equal(x.slotAdapter.getStage(),'home-locked');
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
 }finally{await x.close();}
});
test('Verlorener Gast-Checkpoint im Zwei-Spielkern-Lauf bleibt bis Journalauflösung gesperrt',async()=>{
 const x=await setup({lockedSlots:true});try{await start(x);x.setHttpHook(async(uid,opts,response)=>{if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-write')throw Error('Antwort verloren');return response;});
  await assert.rejects(x.transition.checkpoint(),/verloren/);assert.equal((await x.journal.state()).pending.kind,'write');
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
  x.setHttpHook(async(_uid,_opts,response)=>response);await x.journal.resolveWrite();await assert.rejects(x.transition.recover(),/Freigabe benötigt/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
 }finally{await x.close();}
});

test('Slotjournal-Gasteintritt wartet auf echte lokale Netzwerk-Savebarriere',async()=>{
 let seen;const startedFlush=new Promise(r=>seen=r),x=await setup({lockedSlots:true,onFlush:seen});let release,entering;
 try{
  const delayed=new Promise(r=>release=r),key=JSON.stringify(['alice','0']);x.guest.network.pendingSaveMeta.set(delayed,{slotKey:key,session:'aliceS'});
  delayed.then(()=>x.guest.network.pendingSaveMeta.delete(delayed));entering=start(x);await startedFlush;
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.getRoot().coopSaveLocks?.alice,undefined);
  release();await entering;assert.equal(x.guest.game.state.worldSeed,202);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
 }finally{if(release)release();if(entering)await entering.catch(()=>{});await x.close();}
});
test('Spiel-Autosave über echte Gastbrücke landet ausschließlich auf servergesperrter Heimat',async()=>{
 const x=await setup({lockedSlots:true});try{await start(x);x.guest.game.state.xp=77;const result=await x.guest.game.saveGame(true);
  assert.equal(result,true);assert.equal(x.getRoot().saves.alice[0].xp,77);assert.equal(x.getRoot().saves.alice[0].worldSeed,101);
  assert.equal(x.getSaves().length,0);assert.ok(x.getRoot().coopSaveLocks.alice[0]);assert.equal(x.guest.game.isDirty,false);
 }finally{await x.close();}
});
test('Überlappende echte Gast-Autosaves bleiben geordnet und speichern den letzten Stand',async()=>{
 const x=await setup({lockedSlots:true});let release,first;try{await start(x);let seen;const inFlight=new Promise(r=>seen=r),hold=new Promise(r=>release=r);let once=true;
  x.setHttpHook(async(uid,opts,response)=>{if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-write'&&once){once=false;seen();await hold;}return response;});
  x.guest.game.state.xp=20;first=x.guest.game.saveGame(true);await inFlight;x.guest.game.state.xp=30;const second=x.guest.game.saveGame(true);release();
  assert.equal(await first,false);assert.equal(await second,true);assert.equal(x.getRoot().saves.alice[0].xp,30);
  assert.equal(x.getRoot().saves.alice[0].worldSeed,101);assert.equal((await x.journal.state()).pending,null);
 }finally{if(release)release();if(first)await first.catch(()=>{});await x.close();}
});
test('Verlorene Autosaveantwort hält echten Spiel-Schutz und Journal bis Klärung',async()=>{
 const x=await setup({lockedSlots:true});try{await start(x);x.guest.game.state.xp=23;
  x.setHttpHook(async(uid,opts,response)=>{if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-write')throw Error('Antwort verloren');return response;});
  assert.equal(await x.guest.game.saveGame(true),false);assert.equal(x.guest.game.isDirty,true);assert.equal((await x.journal.state()).pending.kind,'write');
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
  x.setHttpHook(async(_uid,_opts,response)=>response);await x.journal.resolveWrite();await assert.rejects(x.transition.recover(),/Freigabe benötigt/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.guest.game.state.xp,23);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
 }finally{await x.close();}
});

test('Zwei Spielkerne: Gast kehrt mit Slotjournalbeleg und echten lokalen Guards in Heimat zurück',async()=>{
 const x=await setup({lockedSlots:true,experimentalJournalRelease:true});try{
  await start(x);x.guest.game.state.xp=77;assert.equal(await x.guest.game.saveGame(true),true);
  key(x.guest,'ArrowRight');await x.guest.run.stop();
  assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.guest.game.state.xp,77);assert.deepEqual(clone(x.guest.game.state.player),x.home.player);
  assert.deepEqual(clone(x.guest.game.worldData),x.homeMaps);assert.equal(x.getRoot().saves.alice[0].worldSeed,101);assert.equal(x.getRoot().saves.alice[0].xp,77);
  assert.equal(x.getRoot().coopSaveLocks.alice[0],undefined);assert.equal((await x.journal.state()).marker.phase,'released');
  assert.equal(x.slotAdapter.getStage(),'released');assert.equal(x.guest.w.CoopSaveGuard.isLocked(),false);assert.equal(x.guest.w.CoopInputGuard.isLocked(),false);
  // Bootmarker bleibt bestehen: kein vollständiges Reload-/Geräteprotokoll.
  assert.ok(x.guest.w.localStorage.getItem('pipboy.coop.guest-recovery.v1'));
  releaseActions(x.guest);x.guest.input.release();await x.host.run.stop();releaseActions(x.host);x.host.input.release();
 }finally{await x.close();}
});
test('Verlorene Freigabeantwort sperrt den Spielkern trotz bereits gelöstem Serverlock',async()=>{
 const x=await setup({lockedSlots:true,experimentalJournalRelease:true});try{
  await start(x);x.setHttpHook(async(uid,opts,response)=>{if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-release')throw Error('Freigabeantwort verloren');return response;});
  await assert.rejects(x.guest.run.stop(),/verloren/);assert.equal(x.guest.game.state.worldSeed,101);
  assert.equal((await x.journal.state()).pending.kind,'release');assert.equal(x.getRoot().coopSaveLocks.alice[0],undefined);
  assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);
  assert.ok(x.guest.w.localStorage.getItem('pipboy.coop.guest-recovery.v1'));
  x.setHttpHook(async(_uid,_opts,response)=>response);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  await assert.rejects(x.slotAdapter.recoverRelease(),/historisch/);assert.equal((await x.journal.state()).pending.kind,'release');
  assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);
 }finally{await x.close();}
});
test('Veränderung des Heimatstands während Slotfreigabe verhindert lokale Entsperrung',async()=>{
 const x=await setup({lockedSlots:true,experimentalJournalRelease:true});try{
  await start(x);let changed=false;x.setHttpHook(async(uid,opts,response)=>{
   if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-release'){changed=true;x.guest.game.state.xp++;}return response;
  });
  await assert.rejects(x.guest.run.stop(),/nicht bestätigt|Heimatstand.*geändert/);assert.equal(changed,true);
  assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);
  assert.equal(x.getRoot().coopSaveLocks.alice[0],undefined);assert.ok(x.guest.w.localStorage.getItem('pipboy.coop.guest-recovery.v1'));
 }finally{await x.close();}
});
test('Sitzungswechsel bei Slotfreigabe lässt lokale Sicherungen aktiv',async()=>{
 const x=await setup({lockedSlots:true,experimentalJournalRelease:true});try{
  await start(x);x.setHttpHook(async(uid,opts,response)=>{
   if(uid==='alice'&&JSON.parse(opts.body).kind==='slot-release')x.guest.network.sessionId='replacement';return response;
  });
  await assert.rejects(x.guest.run.stop(),/Sitzung|geschützt/);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);
  assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.ok(x.guest.w.localStorage.getItem('pipboy.coop.guest-recovery.v1'));
 }finally{await x.close();}
});

test('Zwei Spielkerne nutzen asynchronen Browserdigest für Eintritt, Fortschritt und Heimkehr',async()=>{
 const x=await setup({lockedSlots:true,asyncFingerprint:true});try{
  await start(x);assert.equal(x.guest.game.state.worldSeed,202);x.guest.game.state.xp=35;assert.equal(await x.guest.game.saveGame(true),true);
  assert.equal(x.getRoot().saves.alice[0].worldSeed,101);assert.equal(x.getRoot().saves.alice[0].xp,35);
  await assert.rejects(x.guest.run.stop(),/Freigabe benötigt/);assert.equal(x.guest.game.state.worldSeed,101);
  assert.equal(x.guest.game.state.xp,35);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.ok(x.getRoot().coopSaveLocks.alice[0]);
 }finally{await x.close();}
});

test('Heimatänderung während asynchronem Eintrittsdigest verhindert Slotsperre und Weltwechsel',async()=>{
 let beginHash,release;const started=new Promise(r=>beginHash=r),gate=new Promise(r=>release=r);
 const x=await setup({lockedSlots:true,fingerprintHook:async value=>{beginHash();await gate;return fingerprintSlotSnapshotWeb(value,webcrypto);}});let entering;
 try{entering=start(x);await started;x.guest.game.state.xp=88;release();await assert.rejects(entering,/Heimatstand während Digest geändert/);
  assert.equal(x.guest.game.state.worldSeed,101);assert.equal(x.getRoot().coopSaveLocks?.alice,undefined);assert.equal(x.guest.w.CoopSaveGuard.isLocked(),true);assert.equal(x.guest.w.CoopInputGuard.isLocked(),true);
 }finally{if(release)release();if(entering)await entering.catch(()=>{});await x.close();}
});
