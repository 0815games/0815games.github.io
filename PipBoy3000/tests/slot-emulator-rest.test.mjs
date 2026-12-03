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
