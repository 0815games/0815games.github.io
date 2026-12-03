import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createSlotEmulatorRest} from '../firebase/slot-emulator-rest.mjs';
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
