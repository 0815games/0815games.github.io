import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {webcrypto} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createTeamNetworkIdentity} from '../src/multiplayer/team-network-identity.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {createIndexedTeamCommandStore,createTeamCommandOutbox} from '../src/multiplayer/team-command-outbox.mjs';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';

const time=200000;
function fixture(){
 let state={sessions:{alice:{id:'AS'},bob:{id:'BS'}},
  players:{alice:{_session:'AS',lastSeen:time,name:'Ada',sector:{}},bob:{_session:'BS',lastSeen:time,name:'Bob',sector:{}}},
  saves:{alice:{0:{playerName:'Ada'}},bob:{0:{playerName:'Bob'}}},
  experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},experimentalInvitations:{alice:{bob:{status:'accepted',sender:'alice',expiresAt:time+60000}}}};
 let tail=Promise.resolve();
 const transact=update=>{const p=tail.then(()=>{state=update(structuredClone(state));return {committed:true};});tail=p.catch(()=>{});return p;};
 const service=createTeamService({now:()=>time,transact,readSnapshot:async()=>structuredClone(state),
  verifyIdentity:async req=>{if(!['alice','bob'].includes(req.token))throw Error('Privates Detail');return {uid:req.token,session:req.session};}});
 return {service,get:()=>state};
}
async function serve(service){
 let handler;const server=createServer((req,res)=>handler(req,res));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 handler=createEmulatorTeamHttpHandler({service,allowedOrigin:origin});
 return {origin,close:()=>new Promise(r=>server.close(r))};
}
async function client(uid,session,name,origin){
 const network={active:true,myId:uid,sessionId:session,db:{},auth:{currentUser:{uid,getIdToken:async()=>uid}}};
 const state={saveSlot:0,playerName:name},identity=await createTeamNetworkIdentity(network,()=>state,webcrypto);
 const fetcher=(path,options)=>{assert.equal(path,'/api/coop/team');return fetch(origin+path,options);};
 return {network,identity,http:createTeamHttpClient({network,identity,fetcher})};
}

test('Vorgangsspeicher, HTTP und Truppdienst führen Zwei-Client-Handschlag aus',async()=>{
 const f=fixture(),s=await serve(f.service);
 try {
  const a=await client('alice','AS','Ada',s.origin),b=await client('bob','BS','Bob',s.origin);
  const box=(c)=>createTeamCommandOutbox({store:createIndexedTeamCommandStore(new IDBFactory()),getIdentity:c.identity.getIdentity,
   send:c.http.send,lookup:c.http.lookup,resolve:c.http.resolve,crypto:webcrypto});
  const host=box(a),guest=box(b),first=await host.begin('create',{guest:'bob',slot:0,name:'Ada'});
  const {id}=await host.retry();await host.consume(first.operationId);
  const second=await guest.begin('join',{id,slot:0,name:'Bob'});
  await guest.retry();await guest.consume(second.operationId);
  assert.deepEqual(await a.http.readActive(id),{id,status:'active',host:'alice',until:time+60000});
  assert.equal(f.get().coopAuthority.teams[id].state,'active');
 } finally {await s.close();}
});

test('Schnittstelle lehnt fremden Origin, fehlenden Token und fremde Felder ab',async()=>{
 const f=fixture(),s=await serve(f.service);
 try {
  const url=s.origin+'/api/coop/team',body=JSON.stringify({kind:'command',session:'AS',operationId:'a'.repeat(32),action:'create',input:{guest:'bob',slot:0,name:'Ada'}});
  const send=(headers,data=body)=>fetch(url,{method:'POST',headers,body:data});
  assert.equal((await send({'content-type':'application/json',authorization:'Bearer alice',origin:'https://evil.example'})).status,403);
  assert.equal((await send({'content-type':'application/json'})).status,401);
  assert.equal((await send({'content-type':'text/plain',authorization:'Bearer alice'})).status,415);
  assert.equal((await send({'content-type':'application/json',authorization:'Bearer alice'},JSON.stringify({...JSON.parse(body),uid:'bob'}))).status,400);
  const invalid=await send({'content-type':'application/json',authorization:'Bearer invalid'});
  assert.equal(invalid.status,409);assert.ok(!(await invalid.text()).includes('Privates Detail'));
  assert.equal(f.get().coopAuthority,undefined);
 } finally {await s.close();}
});

test('Sitzungswechsel während Token- oder HTTP-Antwort wird als unsicher behandelt',async()=>{
 let release;const user={uid:'alice',getIdToken:()=>new Promise(r=>release=r)},network={auth:{currentUser:user},sessionId:'AS'};
 const identity={check(){}};let sent=false;
 const http=createTeamHttpClient({network,identity,fetcher:async()=>{sent=true;}});
 const p=http.send({operationId:'a'.repeat(32),action:'leave',input:{id:'b'.repeat(32)}});
 network.sessionId='new';release('alice');await assert.rejects(p,/Sitzung geändert/);assert.equal(sent,false);
});

test('Produktive und fremde Origins lassen sich nicht als Laborschnittstelle konfigurieren',()=>{
 const f=fixture();
 for(const origin of ['https://example.org','https://localhost:3000','http://10.0.0.1:3000','http://localhost'])
  assert.throws(()=>createEmulatorTeamHttpHandler({service:f.service,allowedOrigin:origin}),/Origin/);
});

test('Verlorene HTTP-Antwort führt bei Retry nicht zu zweitem Trupp',async()=>{
 const f=fixture(),s=await serve(f.service);
 try {
  const network={active:true,myId:'alice',sessionId:'AS',db:{},auth:{currentUser:{uid:'alice',getIdToken:async()=> 'alice'}}};
  const state={saveSlot:0,playerName:'Ada'},identity=await createTeamNetworkIdentity(network,()=>state,webcrypto);
  let drop=true;const fetcher=async(path,opts)=>{const response=await fetch(s.origin+path,opts);if(drop){drop=false;throw Error('Antwort verloren');}return response;};
  const http=createTeamHttpClient({network,identity,fetcher});
  const box=createTeamCommandOutbox({store:createIndexedTeamCommandStore(new IDBFactory()),getIdentity:identity.getIdentity,
   send:http.send,lookup:http.lookup,resolve:http.resolve,crypto:webcrypto});
  const pending=await box.begin('create',{guest:'bob',slot:0,name:'Ada'});
  await assert.rejects(box.retry(),/Antwort verloren/);const id=f.get().coopAuthority.byAccount.alice;
  assert.deepEqual(await box.retry(),{id});assert.equal(Object.keys(f.get().coopAuthority.teams).length,1);
  await box.consume(pending.operationId);
 } finally {await s.close();}
});
