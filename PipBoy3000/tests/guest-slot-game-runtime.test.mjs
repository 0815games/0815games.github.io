// Verdrahtung des Slotjournal-Übergangs mit dem echten Spielkern.
// Zwei JSDOM-Spielkerne, Loopback-HTTP und atomarer In-Memory-Server.
// KEIN echter Browser-/Zwei-Geräte-Test und kein Produktivpfad.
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
import {createSaveSlotAdmissionService} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createGuestSlotGameRuntime,createGuestSlotRecoveryRuntime} from '../src/multiplayer/guest-slot-game-runtime.mjs';
import {IDBFactory} from 'fake-indexeddb';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url)),now=1700000000000,until=now+60000;
const clone=x=>JSON.parse(JSON.stringify(x)),map=()=>Array.from({length:50},()=>Array(50).fill('.'));
async function setup(){
 let root={sessions:{bob:{id:'bobS'},alice:{id:'aliceS'}},players:{bob:{_session:'bobS',lastSeen:now,name:'Bob',sector:{x:4,y:5}},
  alice:{_session:'aliceS',lastSeen:now,name:'Alice',sector:{x:1,y:2}}},saves:{bob:{0:{playerName:'Bob'}},alice:{0:{playerName:'Alice'}}},
  experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},experimentalInvitations:{alice:{bob:{status:'accepted',sender:'bob',expiresAt:until}}}};
 let tail=Promise.resolve();
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async r=>{if(!['alice','bob'].includes(r.token))throw Error('invalid');return {uid:r.token,session:r.session};};
 const config={verifyIdentity,transact,readSnapshot:async()=>structuredClone(root),now:()=>now};
 const service=createTeamService(config),positionService=createTeamPositionService(config),sectorService=createTeamSectorService(config);
 const admission=createSaveSlotAdmissionService(config),saves=createLockedGuestSaveService(config),release=createSaveSlotReleaseService(config),
  adopt=createSaveSlotAdoptionService(config),boundary=createSaveSlotBoundaryRecoveryService(config),reader=createSaveSlotReadService(config);
 const slotService={acquire:admission.acquire,write:saves.write,resolve:saves.resolve,release:release.release,adopt:adopt.adopt,recoverBoundary:boundary.recover,read:reader.read};
 let handle;const server=createServer((req,res)=>handle(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin=`http://127.0.0.1:${server.address().port}`;handle=createEmulatorTeamHttpHandler({service,positionService,sectorService,slotService,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
 const db={ref:path=>({set:async()=>{}})};
 function game(uid,name,seed,sector,player,sessionId=uid+'S'){
  const {window:w,dom}=loadBundle(bundle),game=w.Game;
  game.state={saveSlot:0,playerName:name,view:'map',worldSeed:seed,sector,player,currentMap:map(),explored:{home:1},visitedSectors:[`${sector.x},${sector.y}`],
   inventory:[{id:'stimpack',count:1}],xp:3,caps:12,isGameOver:false,inDialog:false};
  game.worldData={[`${sector.x},${sector.y}`]:{layout:game.state.currentMap,biome:'wasteland'}};
  game.renderStaticMap=()=>{};game.draw=()=>{};
  Object.assign(w.Network,{active:true,myId:uid,sessionId,auth:{currentUser:{uid,getIdToken:async()=>uid}},db});
  return {w,dom,game,network:w.Network};
 }
 const host=game('bob','Bob',202,{x:4,y:5},{x:7,y:8}),guest=game('alice','Alice',101,{x:1,y:2},{x:3,y:4});
 const home=clone(guest.game.state);root.saves.alice[0]=clone(home);
 for(const c of [host,guest]){
  c.identity=await createTeamSwapIdentity({network:c.network,getState:()=>c.game.state,
   isLocked:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked(),crypto:webcrypto});
  c.http=createTeamHttpClient({network:c.network,identity:c.identity,fetcher:async(path,opts)=>fetch(origin+path,opts)});
 }
 const {id}=await host.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'alice',slot:0,name:'Bob'}});
 await guest.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Alice'}});
 const idb=new IDBFactory();
 const runtime=await createGuestSlotGameRuntime({window:guest.w,http:guest.http,identity:guest.identity,crypto:webcrypto,indexedDB:idb});
 return {server,origin,root:()=>structuredClone(root),setSession:(uid,sid)=>{root.sessions[uid].id=sid;},game,host,guest,runtime,home,idb,close:()=>new Promise(r=>server.close(r))};
}
test('Echte Spielkern-Verdrahtung: Eintritt, Checkpoint und gesperrte Rückkehr',async()=>{
 const f=await setup();try{
  const t=f.runtime.transition;
  await t.enter({state:f.host.game.state,worldData:f.host.game.worldData},async()=>true);
  assert.equal(f.guest.game.state.worldSeed,202);
  assert.equal(f.guest.game.state.playerName,'Alice');
  assert.equal(f.guest.w.CoopSaveGuard.isLocked(),true);
  assert.equal(f.guest.w.CoopReloadBarrier.isBlocked(),true);
  f.guest.game.state.xp=9;
  await t.checkpoint();
  assert.equal(f.root().saves.alice[0].xp,9);
  assert.equal(f.root().saves.alice[0].worldSeed,101);
  await assert.rejects(t.leave(),/Freigabe benötigt/);
  assert.equal(f.guest.game.state.worldSeed,101);
  assert.equal(f.guest.game.state.xp,9);
  assert.equal(f.runtime.getStage(),'home-locked');
  assert.ok(f.root().coopSaveLocks.alice[0]);
  assert.equal(f.guest.w.CoopSaveGuard.isLocked(),true);
  assert.equal(f.guest.w.CoopReloadBarrier.isBlocked(),true);
 }finally{await f.close();}
});
test('Echte Spielkern-Verdrahtung: Bootmarker sperrt Start und Saves nach Eintritt',async()=>{
 const f=await setup();try{
  await f.runtime.transition.enter({state:f.host.game.state,worldData:f.host.game.worldData},async()=>true);
  f.guest.w.UI.els={charSelectScreen:f.guest.w.document.createElement('div'),gameScreen:f.guest.w.document.createElement('div'),loginStatus:f.guest.w.document.createElement('div')};
  f.guest.w.UI.log=()=>{};
  assert.equal(await f.guest.w.UI.startGame(null,0,'Bob'),false);
  assert.throws(()=>f.guest.network.saveToSlot(0,f.guest.game.state),/Speicherschutz|Wiederherstellung/);
 }finally{await f.close();}
});
test('Echte Spielkern-Verdrahtung: Reload-Recovery übernimmt Sperre in neuer Sitzung und installiert Heimat',async()=>{
 const f=await setup();try{
  await f.runtime.transition.enter({state:f.host.game.state,worldData:f.host.game.worldData},async()=>true);
  f.guest.game.state.xp=7;
  await f.runtime.transition.checkpoint();
  // Echten Reload simulieren: neues Browser-Fenster mit bestehendem localStorage/IndexedDB und neuer Session.
  f.setSession('alice','aliceS2');
  const reloaded=f.game('alice','Alice',999,{x:0,y:0},{x:1,y:1},'aliceS2');
  for(let i=0;i<f.guest.w.localStorage.length;i++){
   const k=f.guest.w.localStorage.key(i);reloaded.w.localStorage.setItem(k,f.guest.w.localStorage.getItem(k));
  }
  const rIdentity=await createTeamSwapIdentity({network:reloaded.network,getState:()=>reloaded.game.state,
   isLocked:()=>reloaded.w.CoopInputGuard.isLocked()&&reloaded.w.CoopSaveGuard.isLocked(),crypto:webcrypto});
  const rHttp=createTeamHttpClient({network:reloaded.network,identity:rIdentity,fetcher:async(path,opts)=>fetch(f.origin+path,opts)});
  let held=false;
  const locks={request:async(_name,_opts,fn)=>{if(held)return fn(null);held=true;try{return await fn({});}finally{held=false;}}};
  const recovery=await createGuestSlotRecoveryRuntime({window:reloaded.w,http:rHttp,identity:rIdentity,crypto:webcrypto,indexedDB:f.idb,locks});
  const out=await recovery.restore();
  assert.equal(out.status,'home-locked');
  assert.equal(reloaded.game.state.worldSeed,101);
  assert.equal(reloaded.game.state.xp,7);
  assert.equal(f.root().coopSaveLocks.alice[0].session,'aliceS2');
  assert.equal(reloaded.w.CoopReloadBarrier.isBlocked(),true);
  assert.equal(reloaded.w.CoopSaveGuard.isLocked(),true);
  assert.throws(()=>reloaded.network.saveToSlot(0,reloaded.game.state),/Speicherschutz|Wiederherstellung/);
 }finally{await f.close();}
});
test('Echte Spielkern-Verdrahtung: Reacquire nach Freigabebeleg sperrt Slot im Reload neu',async()=>{
 const f=await setup();try{
  await f.runtime.transition.enter({state:f.host.game.state,worldData:f.host.game.worldData},async()=>true);
  f.guest.game.state.xp=11;
  await f.runtime.transition.checkpoint();
  await f.runtime.journal.beginRelease();await f.runtime.journal.retry();
  assert.equal(f.root().coopSaveLocks.alice[0],undefined);
  f.setSession('alice','aliceS2');
  const reloaded=f.game('alice','Alice',999,{x:0,y:0},{x:1,y:1},'aliceS2');
  for(let i=0;i<f.guest.w.localStorage.length;i++){
   const k=f.guest.w.localStorage.key(i);reloaded.w.localStorage.setItem(k,f.guest.w.localStorage.getItem(k));
  }
  const rIdentity=await createTeamSwapIdentity({network:reloaded.network,getState:()=>reloaded.game.state,
   isLocked:()=>reloaded.w.CoopInputGuard.isLocked()&&reloaded.w.CoopSaveGuard.isLocked(),crypto:webcrypto});
  const rHttp=createTeamHttpClient({network:reloaded.network,identity:rIdentity,fetcher:async(path,opts)=>fetch(f.origin+path,opts)});
  const recovery=await createGuestSlotRecoveryRuntime({window:reloaded.w,http:rHttp,identity:rIdentity,crypto:webcrypto,indexedDB:f.idb,reacquireReleased:true});
  const out=await recovery.restore();
  assert.equal(out.status,'home-locked');
  assert.equal(reloaded.game.state.worldSeed,101);
  assert.equal(reloaded.game.state.xp,11);
  assert.equal(f.root().coopSaveLocks.alice[0].session,'aliceS2');
 }finally{await f.close();}
});
test('Echte Spielkern-Verdrahtung: Unvollständige Sitzung wird abgewiesen',async()=>{
 const f=await setup();try{
  f.guest.network.sessionId='';
  await assert.rejects(createGuestSlotGameRuntime({window:f.guest.w,http:f.guest.http,crypto:webcrypto,indexedDB:new IDBFactory()}),/Sitzung/);
 }finally{await f.close();}
});
