import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createSlotEmulatorRest} from '../firebase/slot-emulator-rest.mjs';
import {createRestEmulatorSlotBackend} from '../firebase/slot-emulator-rest-backend.mjs';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {createGuestSlotJournal,createGuestSlotJournalStore} from '../src/multiplayer/guest-slot-journal.mjs';
import {createGuestSlotRecoveryFlow} from '../src/multiplayer/guest-slot-recovery-flow.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,inventory:[{id:'med',count:1}]};
async function fixture(initial={sessions:{alice:{id:'S'}},saves:{alice:{0:home}}}){
 let root=structuredClone(initial),version=1,requests=[];const server=createServer(async(req,res)=>{
  requests.push({method:req.method,path:req.url,auth:req.headers.authorization});const etag=`"v${version}"`;
  if(req.url!=='/.json?ns=demo-pipboy'||req.headers.authorization!=='Bearer owner'){res.writeHead(403).end();return;}
  if(req.method==='GET'){res.writeHead(200,{'content-type':'application/json',etag});res.end(JSON.stringify(root));return;}
  if(req.method==='PUT'){
   const chunks=[];for await(const chunk of req)chunks.push(chunk);const data=Buffer.concat(chunks).toString('utf8');
   if(req.headers['if-match']!==etag){res.writeHead(412,{'content-type':'application/json',etag});res.end(JSON.stringify(root));return;}
   root=JSON.parse(data);version++;res.writeHead(200,{'content-type':'application/json',etag:`"v${version}"`});res.end(JSON.stringify(root));return;
  }res.writeHead(404).end();
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 return {origin,get:()=>structuredClone(root),requests,close:()=>new Promise(r=>server.close(r))};
}
test('Unicode bleibt bei konkurrierenden CAS-Vorgängen erhalten',async()=>{
 const f=await fixture({sessions:{alice:{id:'S'}},saves:{alice:{0:home}},unrelated:{text:'Ö🧪'.repeat(9000)},count:0});try{
  const a=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'}),b=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});
  await Promise.all([a.transact(root=>{root.count++;return root;}),b.transact(root=>{root.count++;return root;})]);
  const result=await a.readSnapshot();assert.equal(result.count,2);assert.equal(result.unrelated.text,'Ö🧪'.repeat(9000));
  assert.ok(f.requests.filter(x=>x.method==='PUT').length>=3);assert.ok(f.requests.every(x=>x.auth==='Bearer owner'));
 }finally{await f.close();}
});
test('Slotdienst erhält Unicode über REST-CAS und Retry nach Antwortverlust',async()=>{
 const f=await fixture();try{
  let lose=false;const fetcher=async(url,opt)=>{const response=await fetch(url,opt);if(lose&&opt.method==='PUT'){lose=false;throw Error('Antwort verloren');}return response;};
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy',fetcher}),verifyIdentity=async()=>({uid:'alice',session:'S'}),deps={...rest,verifyIdentity};
  const admission=createSaveSlotAdmissionService(deps),saves=createLockedGuestSaveService(deps),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32),op='b'.repeat(32);
  await admission.acquire({operationId:lockId},{slot:0,expectedDigest:digest});
  const guest={...home,worldSeed:202,xp:8,inventory:[{id:'med',count:1,note:'🧪'.repeat(9000)}]},input={slot:0,lockId,expectedDigest:digest,guest};
  lose=true;await assert.rejects(saves.write({operationId:op},input),/verloren/);const result=await saves.write({operationId:op},input);
  const persisted=(await rest.readSnapshot()).saves.alice[0];assert.equal(persisted.inventory[0].note,guest.inventory[0].note);assert.equal(fingerprintSlotSnapshot(persisted),result.digest);
 }finally{await f.close();}
});
test('Nur Demo-Emulator auf Loopback ist zulässig',()=>{
 for(const [origin,projectId] of [['https://127.0.0.1:9000','demo-pipboy'],['http://remote.example:9000','demo-pipboy'],['http://127.0.0.1:9000','production'],['http://localhost:9000/path','demo-pipboy']])
  assert.throws(()=>createSlotEmulatorRest({origin,projectId}),/Emulator/);
});
test('Abbruch, ungültige ETags und zu große Roots führen zu keinem Write',async()=>{
 const f=await fixture();try{
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});assert.deepEqual(await rest.transact(()=>undefined),{committed:false});assert.equal(f.requests.filter(r=>r.method==='PUT').length,0);
  assert.throws(()=>createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy',maxAttempts:11}),/Emulator/);
  const huge=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy',maxBytes:1024});
  await assert.rejects(huge.transact(root=>({...root,large:'x'.repeat(2000)})),/zu groß/);assert.equal(f.requests.filter(r=>r.method==='PUT').length,0);
  const noEtag=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy',fetcher:async()=>new Response('{}')});
  await assert.rejects(noEtag.readSnapshot(),/ETag/);
 }finally{await f.close();}
});
test('HTTP-Konfliktgrenze ist keine Erfolgsbestätigung',async()=>{
 const f=await fixture();try{
  let n=0;const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy',maxAttempts:2,fetcher:async(url,opt)=>{
   if(opt.method==='PUT'){n++;return new Response('{}',{status:412});}return fetch(url,opt);
  }});
  await assert.rejects(rest.transact(root=>({...root,changed:true})),/Konflikten/);assert.equal(n,2);assert.equal(f.get().changed,undefined);
 }finally{await f.close();}
});
test('Unicode-Recovery über Slotjournal, HTTP, Auth und REST-CAS einschließlich Antwortverlust',async()=>{
 const f=await fixture();let handler;const server=createServer((req,res)=>handler(req,res));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const httpOrigin=`http://127.0.0.1:${server.address().port}`;
 try{
  const auth={verifyIdToken:async(token,revoked)=>{assert.equal(revoked,true);if(token!=='alice-token')throw Error('abgelehnt');return {uid:'alice'};}},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth});
  const unavailable=async()=>{throw Error('nicht benutzt');},service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unavailable]));
  handler=createEmulatorTeamHttpHandler({service,slotService:slots,allowedOrigin:httpOrigin,slotMaxBytes:1024*1024+8192});
  let session='S',drop=false,runtime=null;const user={getIdToken:async()=> 'alice-token'},network={auth:{currentUser:user},sessionId:session};
  const http=createTeamHttpClient({network,identity:{check(){}},fetcher:async(path,opt)=>{const res=await fetch(httpOrigin+path,opt);if(drop)throw Error('Antwort verloren');return res;}});
  const store=createGuestSlotJournalStore(new IDBFactory()),identity=()=>({account:'alice',session,sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
  const client=()=>createGuestSlotJournal({store,getIdentity:identity,crypto:webcrypto,acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,
   release:http.releaseLabSlot,adopt:http.adoptLabSlot,recoverBoundary:http.recoverLabSlotBoundary});
  const journal=client(),digest=fingerprintSlotSnapshot(home);await journal.begin(0,digest);await journal.retry();
  const guest={...home,worldSeed:202,xp:8,inventory:[{id:'med',count:1,note:'🧪'.repeat(9000)}]};
  await journal.beginWrite(guest);drop=true;await assert.rejects(journal.retry(),/Antwort verloren/);drop=false;
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});await rest.transact(root=>{root.sessions.alice.id='T';return root;});session='T';network.sessionId='T';
  let markerInput;const recovery=createGuestSlotRecoveryFlow({journal:client(),getIdentity:identity,isLocked:()=>true,
   verifyLock:async m=>{markerInput={slot:m.slot,lockId:m.lockId,expectedDigest:m.digest};return (await http.readLabSlot(markerInput)).digest===m.digest;},
   loadHome:async()=> (await http.readLabSlot(markerInput)).save,fingerprint:fingerprintSlotSnapshot,
   installHome:async save=>{runtime=save;},getState:()=>runtime});
  const result=await recovery.restore();assert.equal(result.status,'home-locked');assert.equal(runtime.worldSeed,101);assert.equal(runtime.xp,8);
  assert.equal(runtime.inventory[0].note,guest.inventory[0].note);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
 }finally{await new Promise(r=>server.close(r));await f.close();}
});
test('REST-Slotbackend prüft Auth, Session und wendet keine vom Client vorgegebene UID an',async()=>{
 const f=await fixture();try{
  let verified=0;const auth={verifyIdToken:async(token,revoked)=>{verified++;assert.equal(revoked,true);if(token!=='ok')throw Error('bad');return {uid:'alice'};}};
  const slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth}),input={slot:0,expectedDigest:fingerprintSlotSnapshot(home)};
  await assert.rejects(slots.acquire({token:'bad',session:'S',operationId:'a'.repeat(32)},input),/Identität/);
  await assert.rejects(slots.acquire({token:'ok',session:'WRONG',operationId:'a'.repeat(32)},input),/Sitzung/);
  const result=await slots.acquire({token:'ok',session:'S',uid:'bob',operationId:'a'.repeat(32)},input);
  assert.equal(result.session,'S');assert.ok(f.get().coopSaveLocks.alice[0]);assert.equal(f.get().coopSaveLocks.bob,undefined);assert.equal(verified,3);
 }finally{await f.close();}
});
test('Verlustfreier Schattenstand erhält null, leere Strukturen und Unicode über REST und Journal',async()=>{
 const f=await fixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 try{
  const auth={verifyIdToken:async token=>{if(token!=='alice-token')throw Error('bad');return {uid:'alice'};}},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'});
  const unused=async()=>{throw Error('unused');},service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
  handler=createEmulatorTeamHttpHandler({service,slotService:slots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
  let lose=false;const http=createTeamHttpClient({network:{sessionId:'S',auth:{currentUser:{getIdToken:async()=> 'alice-token'}}},identity:{check(){}},
   fetcher:async(path,opt)=>{const res=await fetch(origin+path,opt);if(lose)throw Error('Antwort verloren');return res;}});
  const journal=createGuestSlotJournal({store:createGuestSlotJournalStore(new IDBFactory()),getIdentity:()=>({account:'alice',session:'S',sessionTag:'a'.repeat(64)}),crypto:webcrypto,
   acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,release:http.releaseLabSlot});
  const initial=fingerprintSlotSnapshot(home),lockId=await journal.begin(0,initial);await journal.retry();
  const guest={...home,worldSeed:202,xp:9,inventory:[],activeQuests:[],equip:{weapon:null},completedQuests:[],trackedQuestId:null,knownRecipes:[],buffs:{},stats:{note:'Ö🧪界'}};
  await journal.beginWrite(guest);lose=true;await assert.rejects(journal.retry(),/verloren/);lose=false;await journal.retry();
  const marker=(await journal.state()).marker,read=await http.readLabSlot({slot:0,lockId,expectedDigest:marker.digest});
  assert.deepEqual(read.save.inventory,[]);assert.deepEqual(read.save.equip,{weapon:null});assert.deepEqual(read.save.buffs,{});assert.equal(read.save.trackedQuestId,null);
  assert.equal(read.save.stats.note,'Ö🧪界');assert.equal(read.save.worldSeed,101);assert.equal(read.save.xp,9);
  assert.deepEqual(f.get().saves.alice[0],home);assert.equal(typeof f.get().coopLockedSaveBlobsLab.u_alice.slot_0.saveJson,'string');
  await journal.beginRelease();await assert.rejects(journal.retry(),/unbestätigt/);assert.ok(f.get().coopSaveLocks.alice[0]);
  assert.equal((await journal.state()).pending.kind,'release');
 }finally{await new Promise(r=>server.close(r));await f.close();}
});
test('Schattenstand kann nach Sitzungswechsel übernommen und gelesen werden',async()=>{
 const f=await fixture();try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'}),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32),op='b'.repeat(32);
  await slots.acquire({token:'ok',session:'S',operationId:lockId},{slot:0,expectedDigest:digest});
  const guest={...home,inventory:[],equip:{weapon:null},xp:42};const outcome=await slots.write({token:'ok',session:'S',operationId:op},{slot:0,lockId,expectedDigest:digest,guest});
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});await rest.transact(root=>{root.sessions.alice.id='T';return root;});
  const adopted=await slots.adopt({token:'ok',session:'T',operationId:'c'.repeat(32)},{slot:0,lockId,fromSession:'S',expectedDigest:digest,pending:{operationId:op,input:{slot:0,lockId,expectedDigest:digest,guest}}});
  assert.equal(adopted.pendingStatus,'committed');assert.equal(adopted.digest,outcome.digest);
  const recovered=await slots.read({token:'ok',session:'T'},{slot:0,lockId,expectedDigest:outcome.digest});assert.deepEqual(recovered.save.inventory,[]);assert.equal(recovered.save.equip.weapon,null);assert.equal(recovered.save.xp,42);
  assert.ok(f.get().coopSaveLocks.alice[0]);
 }finally{await f.close();}
});
test('Parallele Schatten-Checkpoints teilen sich genau eine gültige Basisrevision',async()=>{
 const f=await fixture();try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'}),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32);
  await slots.acquire({token:'ok',session:'S',operationId:lockId},{slot:0,expectedDigest:digest});
  const input=xp=>({slot:0,lockId,expectedDigest:digest,guest:{...home,xp,inventory:[],equip:{weapon:null}}});
  const outcomes=await Promise.allSettled([slots.write({token:'ok',session:'S',operationId:'b'.repeat(32)},input(10)),slots.write({token:'ok',session:'S',operationId:'c'.repeat(32)},input(20))]);
  assert.equal(outcomes.filter(x=>x.status==='fulfilled').length,1);assert.equal(outcomes.filter(x=>x.status==='rejected').length,1);
  const confirmed=outcomes.find(x=>x.status==='fulfilled').value,read=await slots.read({token:'ok',session:'S'},{slot:0,lockId,expectedDigest:confirmed.digest});
  assert.ok([10,20].includes(read.save.xp));assert.deepEqual(read.save.inventory,[]);assert.deepEqual(f.get().saves.alice[0],home);
 }finally{await f.close();}
});
test('Veränderte Heimat, beschädigter Schatten und falscher Modus blockieren Lesen und Schreiben',async()=>{
 for(const tamper of ['raw','json','digest','lock','mode']){
  const f=await fixture();try{
   const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'}),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32);
   await slots.acquire({token:'ok',session:'S',operationId:lockId},{slot:0,expectedDigest:digest});
   const result=await slots.write({token:'ok',session:'S',operationId:'b'.repeat(32)},{slot:0,lockId,expectedDigest:digest,guest:{...home,xp:2,inventory:[]}});
   const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});if(tamper!=='mode')await rest.transact(root=>{
    const blob=root.coopLockedSaveBlobsLab.u_alice.slot_0;if(tamper==='raw')root.saves.alice[0].xp=99;
    if(tamper==='json')blob.saveJson='not JSON';if(tamper==='digest')blob.digest='f'.repeat(64);if(tamper==='lock')blob.lockId='f'.repeat(32);return root;});
   const before=f.get(),input={slot:0,lockId,expectedDigest:result.digest};
   if(tamper!=='mode')await assert.rejects(slots.read({token:'ok',session:'S'},input));
   const writer=tamper==='mode'?createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth}):slots;
   await assert.rejects(writer.write({token:'ok',session:'S',operationId:'c'.repeat(32)},{...input,guest:{...home,xp:3}}));
   await assert.rejects(slots.release({token:'ok',session:'S',operationId:'d'.repeat(32)},input),/Handoff/);
   assert.deepEqual(f.get(),before);assert.ok(f.get().coopSaveLocks.alice[0]);
  }finally{await f.close();}
 }
});
test('Nach Sitzungswechsel schließt Grenz-Recovery eine ungesendete Freigabe ohne Schattenverlust',async()=>{
 const f=await fixture();try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'}),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32),releaseOp='c'.repeat(32);
  await slots.acquire({token:'ok',session:'S',operationId:lockId},{slot:0,expectedDigest:digest});
  const result=await slots.write({token:'ok',session:'S',operationId:'b'.repeat(32)},{slot:0,lockId,expectedDigest:digest,guest:{...home,xp:15,inventory:[]}});
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});await rest.transact(root=>{root.sessions.alice.id='T';return root;});
  const recovery=await slots.recoverBoundary({token:'ok',session:'T',operationId:'d'.repeat(32)},{kind:'release',slot:0,lockId,fromSession:'S',expectedDigest:result.digest,oldOperationId:releaseOp});
  assert.equal(recovery.status,'active');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
  assert.equal((await slots.read({token:'ok',session:'T'},{slot:0,lockId,expectedDigest:result.digest})).save.xp,15);
 }finally{await f.close();}
});
test('Verwaister Schatten verhindert neue Slotsperre statt Fortschritt zu verwerfen',async()=>{
 const f=await fixture();try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'}),digest=fingerprintSlotSnapshot(home),lockId='a'.repeat(32);
  await slots.acquire({token:'ok',session:'S',operationId:lockId},{slot:0,expectedDigest:digest});
  await slots.write({token:'ok',session:'S',operationId:'b'.repeat(32)},{slot:0,lockId,expectedDigest:digest,guest:{...home,inventory:[]}});
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});await rest.transact(root=>{delete root.coopSaveLocks.alice[0];return root;});
  await assert.rejects(slots.acquire({token:'ok',session:'S',operationId:'c'.repeat(32)},{slot:0,expectedDigest:digest}),/Wiederherstellung/);
  assert.ok(f.get().coopLockedSaveBlobsLab.u_alice.slot_0);
 }finally{await f.close();}
});
test('REST-HTTP überführt geeigneten Schatten idempotent und hält den Slot weiterhin gesperrt',async()=>{
 const f=await fixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 try{
  const auth={verifyIdToken:async token=>{if(token!=='alice-token')throw Error('bad');return {uid:'alice'};}},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'});
  const unused=async()=>{throw Error('unused');},service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
  handler=createEmulatorTeamHttpHandler({service,slotService:slots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});let lose=false;
  const http=createTeamHttpClient({network:{sessionId:'S',auth:{currentUser:{getIdToken:async()=> 'alice-token'}}},identity:{check(){}},fetcher:async(path,opt)=>{const res=await fetch(origin+path,opt);if(lose)throw Error('Antwort verloren');return res;}});
  const base=fingerprintSlotSnapshot(home),lockId='a'.repeat(32);await http.acquireLabSlot(lockId,{slot:0,expectedDigest:base});
  const saved=await http.writeLabSlot('b'.repeat(32),{slot:0,lockId,expectedDigest:base,guest:{...home,xp:77}}),input={slot:0,lockId,expectedDigest:saved.digest};
  lose=true;await assert.rejects(http.promoteLabSlot('c'.repeat(32),input),/verloren/);lose=false;
  assert.equal((await http.promoteLabSlot('c'.repeat(32),input)).status,'compacted');assert.equal(f.get().saves.alice[0].xp,77);
  assert.ok(f.get().coopSaveLocks.alice[0]);await assert.rejects(http.releaseLabSlot('d'.repeat(32),input),/unbestätigt/);
  assert.equal((await http.readLabSlot(input)).digest,saved.digest);
 }finally{await new Promise(r=>server.close(r));await f.close();}
});
test('IndexedDB klärt offene Überführung nach Sitzungswechsel – ausgeführt oder sicher abgebrochen',async()=>{
 for(const sent of [false,true]){
  const f=await fixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
  try{
   const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'});
   const unused=async()=>{throw Error('unused');},service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
   handler=createEmulatorTeamHttpHandler({service,slotService:slots,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});
   let lose=false,session='S',installed=null,currentInput;const network={sessionId:session,auth:{currentUser:{getIdToken:async()=> 'ok'}}};
   const http=createTeamHttpClient({network,identity:{check(){}},fetcher:async(path,opt)=>{const res=await fetch(origin+path,opt);if(lose)throw Error('Antwort verloren');return res;}});
   const store=createGuestSlotJournalStore(new IDBFactory()),identity=()=>({account:'alice',session,sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
   const client=()=>createGuestSlotJournal({store,getIdentity:identity,crypto:webcrypto,acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,
    release:http.releaseLabSlot,adopt:http.adoptLabSlot,recoverBoundary:http.recoverLabSlotBoundary,promote:http.promoteLabSlot});
   const first=client();await first.begin(0,fingerprintSlotSnapshot(home));await first.retry();await first.beginWrite({...home,xp:50});await first.retry();
   await first.beginPromote();const pending=(await first.state()).pending;
   if(sent){lose=true;await assert.rejects(first.retry(),/verloren/);lose=false;assert.ok(f.get().coopSlotHandoffFencesLab.u_alice.slot_0);}
   const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'});await rest.transact(root=>{root.sessions.alice.id='T';return root;});session='T';network.sessionId='T';
   const recovery=createGuestSlotRecoveryFlow({journal:client(),getIdentity:identity,isLocked:()=>true,
    verifyLock:async m=>{currentInput={slot:m.slot,lockId:m.lockId,expectedDigest:m.digest};return (await http.readLabSlot(currentInput)).digest===m.digest;},
    loadHome:async()=> (await http.readLabSlot(currentInput)).save,fingerprint:fingerprintSlotSnapshot,installHome:async save=>{installed=save;},getState:()=>installed});
   assert.equal((await recovery.restore()).status,'home-locked');assert.equal(installed.xp,50);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
   const prior=f.get().coopSlotPromotionsLab.u_alice['op_'+pending.operationId];assert.equal(prior.status,sent?'compacted':'cancelled');
   if(sent){assert.equal(f.get().saves.alice[0].xp,50);assert.ok(f.get().coopSlotHandoffFencesLab.u_alice.slot_0);}
   else{assert.equal(f.get().saves.alice[0].xp,1);assert.ok(f.get().coopLockedSaveBlobsLab.u_alice.slot_0);}
  }finally{await new Promise(r=>server.close(r));await f.close();}
 }
});
test('Nicht überführbarer Schatten kann im selben Slotjournal sicher vom Handoffbefehl gelöst werden',async()=>{
 const f=await fixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'});
  const unused=async()=>{throw Error('unused');},service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));handler=createEmulatorTeamHttpHandler({service,slotService:slots,allowedOrigin:origin});
  const http=createTeamHttpClient({network:{sessionId:'S',auth:{currentUser:{getIdToken:async()=> 'ok'}}},identity:{check(){}},fetcher:(path,opt)=>fetch(origin+path,opt)});
  const journal=createGuestSlotJournal({store:createGuestSlotJournalStore(new IDBFactory()),getIdentity:()=>({account:'alice',session:'S',sessionTag:'a'.repeat(64)}),crypto:webcrypto,
   acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,release:http.releaseLabSlot,promote:http.promoteLabSlot,resolvePromote:http.resolveLabSlotPromotion});
  await journal.begin(0,fingerprintSlotSnapshot(home));await journal.retry();await journal.beginWrite({...home,inventory:[]});await journal.retry();
  await journal.beginPromote();const pending=(await journal.state()).pending;await assert.rejects(journal.retry(),/unbestätigt/);
  assert.deepEqual(await journal.resolvePromote(),{status:'cancelled'});assert.equal((await journal.state()).pending,null);
  await assert.rejects(http.promoteLabSlot(pending.operationId,pending.input),/unbestätigt/);assert.ok(f.get().coopSaveLocks.alice[0]);assert.ok(f.get().coopLockedSaveBlobsLab.u_alice.slot_0);
 }finally{await new Promise(r=>server.close(r));await f.close();}
});
test('REST-CAS prüft nach beschädigtem Handoff sowohl Lesung als auch Freigabe und Übernahme',async()=>{
 const f=await fixture();try{
  const auth={verifyIdToken:async()=>({uid:'alice'})},slots=createRestEmulatorSlotBackend({origin:f.origin,projectId:'demo-pipboy',auth,snapshotMode:'json-v1'});
  const rest=createSlotEmulatorRest({origin:f.origin,projectId:'demo-pipboy'}),lockId='a'.repeat(32),base=fingerprintSlotSnapshot(home),request=(session,operationId)=>({token:'ok',session,operationId});
  await slots.acquire(request('S',lockId),{slot:0,expectedDigest:base});
  const saved=await slots.write(request('S','b'.repeat(32)),{slot:0,lockId,expectedDigest:base,guest:{...home,xp:88}}),input={slot:0,lockId,expectedDigest:saved.digest};
  await slots.promote(request('S','c'.repeat(32)),input);assert.equal((await slots.read(request('S'),input)).save.xp,88);
  await rest.transact(root=>{delete root.coopSlotHandoffFencesLab.u_alice.slot_0;return root;});
  await assert.rejects(slots.read(request('S'),input),/Handoffsicherung/);await assert.rejects(slots.release(request('S','d'.repeat(32)),input));
  await rest.transact(root=>{root.sessions.alice.id='T';return root;});const before=f.get();
  await assert.rejects(slots.adopt(request('T','e'.repeat(32)),{slot:0,lockId,fromSession:'S',expectedDigest:saved.digest,pending:null}),/Handoffsicherung/);
  assert.deepEqual(f.get(),before);assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
 }finally{await f.close();}
});
