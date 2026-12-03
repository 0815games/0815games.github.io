import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {createEmulatorTeamBackend} from '../firebase/team-emulator-backend.mjs';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {createGuestSlotJournalStore,createGuestSlotJournal} from '../src/multiplayer/guest-slot-journal.mjs';
import {fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createGuestSlotRecoveryFlow} from '../src/multiplayer/guest-slot-recovery-flow.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
async function fixture(){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},session='S',tail=Promise.resolve(),listeners=0,lose=false,verified=[];
 const sdk={ref:()=>({toString:()=> 'http://127.0.0.1:9000/'}),onValue:(_r,ok)=>{listeners++;queueMicrotask(()=>ok({val:()=>root}));return ()=>listeners--;},
  get:async()=>({val:()=>structuredClone(root)}),runTransaction:async(_r,fn)=>{
   const task=tail.then(()=>{const next=fn(structuredClone(root));if(next===undefined)return {committed:false};root=next;return {committed:true};});tail=task.catch(()=>{});return task;
  }};
 const auth={verifyIdToken:async(token,revoked)=>{verified.push([token,revoked]);if(token!=='alice-token')throw Error('bad token');return {uid:'alice'};}};
 const backend=createEmulatorTeamBackend({db:{},sdk,auth});let handler;
 const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 handler=createEmulatorTeamHttpHandler({service:backend,slotService:backend.slots,allowedOrigin:origin,maxBytes:32768});
 const user={uid:'alice',getIdToken:async()=> 'alice-token'},network={auth:{currentUser:user},sessionId:session};
 const identity={check(){if(network.auth.currentUser!==user)throw Error('Account geändert.');}};
 const fetcher=async(path,options)=>{assert.equal(path,'/api/coop/team');const response=await fetch(origin+path,options);if(lose)throw Error('Antwort verloren');return response;};
 const http=createTeamHttpClient({network,identity,fetcher}),store=createGuestSlotJournalStore(new IDBFactory());
 const client=()=>createGuestSlotJournal({store,crypto:webcrypto,getIdentity:()=>({account:'alice',session,sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)}),
  acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,release:http.releaseLabSlot,adopt:http.adoptLabSlot,recoverBoundary:http.recoverLabSlotBoundary});
 return {origin,http,client,get:()=>structuredClone(root),verified:()=>verified,listeners:()=>listeners,lose:v=>{lose=v;},
  session:v=>{session=v;network.sessionId=v;root.sessions.alice.id=v;},close:()=>new Promise(r=>server.close(r))};
}
test('Journal über HTTP und Emulatoradapter: Eintritt, Gastsave und Freigabe',async()=>{
 const f=await fixture();try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest);await a.retry();
  assert.equal(f.get().saves.alice[0].xp,4);assert.equal(f.get().saves.alice[0].worldSeed,101);assert.equal(f.get().saves.alice[0].caps,12);
  await a.beginRelease();await a.retry();assert.equal((await a.state()).marker.phase,'released');assert.equal(f.get().coopSaveLocks.alice[0],undefined);
  assert.ok(f.verified().length>=3);assert.ok(f.verified().every(x=>x[0]==='alice-token'&&x[1]===true));assert.equal(f.listeners(),0);
 }finally{await f.close();}
});
test('Verlorene Gastsaveantwort und Sitzungswechsel werden über HTTP aufgeklärt',async()=>{
 const f=await fixture();try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest);
  f.lose(true);await assert.rejects(a.retry(),/verloren/);f.lose(false);f.session('T');
  const b=f.client();await b.beginAdoption();const result=await b.retry();assert.equal(result.pendingStatus,'committed');
  assert.equal((await b.state()).marker.session,'T');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');assert.equal(f.get().saves.alice[0].xp,4);
 }finally{await f.close();}
});
test('Nicht gesendete Freigabe wird bei Sitzungswechsel über HTTP geschlossen',async()=>{
 const f=await fixture();try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginRelease();f.session('T');
  const b=f.client();await b.beginBoundaryRecovery();assert.equal((await b.retry()).status,'active');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
 }finally{await f.close();}
});
test('Fremde Felder, andere Origins und Token werden vor Slotänderung zurückgewiesen',async()=>{
 const f=await fixture();try{
  const url=f.origin+'/api/coop/team',body={kind:'slot-acquire',session:'S',operationId:'a'.repeat(32),input:{slot:0,expectedDigest:fingerprintSlotSnapshot(home)}};
  const send=(b,auth='alice-token',origin=f.origin)=>fetch(url,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+auth,origin},body:JSON.stringify(b)});
  assert.equal((await send({...body,uid:'bob'})).status,400);assert.equal((await send(body,'invalid')).status,409);assert.equal((await send(body,'alice-token','https://evil.example')).status,403);
  assert.equal(f.get().coopSaveLocks,undefined);assert.equal(f.listeners(),0);
 }finally{await f.close();}
});
test('Zu großer HTTP-Body bleibt vorgemerkt und verändert den Server nicht',async()=>{
 const f=await fixture();try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();
  await a.beginWrite({...guest,longText:'x'.repeat(40000)});await assert.rejects(a.retry(),/unbestätigt/);
  assert.equal((await a.state()).pending.kind,'write');assert.equal(f.get().saves.alice[0].xp,1);
 }finally{await f.close();}
});
test('Authentifiziertes Slotlesen prüft Lock, Sitzung, Revision und Inhalt',async()=>{
 const f=await fixture();try{
  const a=f.client(),digest=fingerprintSlotSnapshot(home),lockId=await a.begin(0,digest);await a.retry();
  const input={slot:0,lockId,expectedDigest:digest},out=await f.http.readLabSlot(input);
  assert.equal(out.lockId,lockId);assert.equal(out.digest,digest);assert.equal(out.save.worldSeed,101);
  await assert.rejects(f.http.readLabSlot({...input,expectedDigest:'f'.repeat(64)}),/unbestätigt/);
  await assert.rejects(f.http.readLabSlot({...input,lockId:'f'.repeat(32)}),/unbestätigt/);
  f.session('T');await assert.rejects(f.http.readLabSlot(input),/unbestätigt/);
 }finally{await f.close();}
});
test('Recovery liest den servergesperrten Heimatstand über HTTP und belässt Sperre',async()=>{
 const f=await fixture();try{
  const a=f.client(),digest=fingerprintSlotSnapshot(home);await a.begin(0,digest);await a.retry();await a.beginWrite(guest);
  f.lose(true);await assert.rejects(a.retry(),/verloren/);f.lose(false);f.session('T');
  let current=null,runtime=structuredClone(guest);const b=f.client();
  const flow=createGuestSlotRecoveryFlow({journal:b,getIdentity:()=>({account:'alice',session:'T',sessionTag:'b'.repeat(64)}),isLocked:()=>true,
   verifyLock:async marker=>{current={slot:marker.slot,lockId:marker.lockId,expectedDigest:marker.digest};const result=await f.http.readLabSlot(current);return result.digest===marker.digest;},
   loadHome:async slot=>{assert.equal(slot,current.slot);return (await f.http.readLabSlot(current)).save;},fingerprint:fingerprintSlotSnapshot,
   installHome:async save=>{runtime=save;},getState:()=>runtime});
  const out=await flow.restore();assert.equal(out.status,'home-locked');assert.equal(runtime.xp,4);assert.equal(runtime.worldSeed,101);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
 }finally{await f.close();}
});
