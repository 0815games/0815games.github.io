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
import {GuestSaveSession} from '../src/multiplayer/guest-session.mjs';
import {createAuthorityGuestSaveAdapter} from '../src/multiplayer/authority-guest-save-adapter.mjs';
import {createIndexedAtomicSaveStore,createAtomicSaveCoordinator} from '../src/multiplayer/atomic-save-coordinator.mjs';
import {createIndexedSaveOutboxStore,createSaveOperationOutbox} from '../src/multiplayer/save-operation-outbox.mjs';
import {createGuestTabCoordinator} from '../src/multiplayer/guest-tab-coordinator.mjs';
import {createGuestReloadMarker} from '../src/multiplayer/guest-reload-marker.mjs';
import {createGuestWriteFence} from '../src/multiplayer/guest-write-fence.mjs';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createAuthoritySectorClient} from '../src/multiplayer/team-authority-sector-client.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createAuthorityPositionClient} from '../src/multiplayer/team-authority-position-client.mjs';
import {createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';

const time=200000;
function fixture(){
 let state={sessions:{alice:{id:'AS'},bob:{id:'BS'}},
  players:{alice:{_session:'AS',lastSeen:time,name:'Ada',sector:{}},bob:{_session:'BS',lastSeen:time,name:'Bob',sector:{}}},
  saves:{alice:{0:{playerName:'Ada'}},bob:{0:{playerName:'Bob'}}},
  experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},experimentalInvitations:{alice:{bob:{status:'accepted',sender:'alice',expiresAt:time+60000}}},
  coopSaveLab:{u_alice:{slot_0:{generation:'a'.repeat(32),revision:1,saveJson:'{\"playerName\":\"Ada\",\"saveSlot\":0,\"worldSeed\":101}'}}}};
 let tail=Promise.resolve();
 const transact=update=>{const p=tail.then(()=>{state=update(structuredClone(state));return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async req=>{if(!['alice','bob'].includes(req.token))throw Error('Privates Detail');return {uid:req.token,session:req.session};};
 const readSnapshot=async()=>structuredClone(state);
 const service=createTeamService({now:()=>time,transact,readSnapshot,verifyIdentity});
 const positionService=createTeamPositionService({now:()=>time,transact,readSnapshot,verifyIdentity});
 const sectorService=createTeamSectorService({now:()=>time,transact,readSnapshot,verifyIdentity});
 const saveService=createSaveAuthorityService({transact,readSnapshot,verifyIdentity});
 return {service,positionService,sectorService,saveService,get:()=>state};
}
async function serve(service,positionService,sectorService,saveService){
 let handler;const server=createServer((req,res)=>handler(req,res));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 handler=createEmulatorTeamHttpHandler({service,positionService,sectorService,saveService,allowedOrigin:origin});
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

test('Zwei Clients reservieren und übertragen Trupppositionen über Labor-HTTP bis zum Tracker',async()=>{
 const f=fixture(),s=await serve(f.service,f.positionService);
 try {
  const a=await client('alice','AS','Ada',s.origin),b=await client('bob','BS','Bob',s.origin);
  const {id}=await a.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'bob',slot:0,name:'Ada'}});
  await b.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Bob'}});
  function position(c,x){
   const state={view:'map',sector:{x:1,y:2},player:{x,y:4}};
   const adapter=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>{try{c.identity.check();return true;}catch{return false;}},
    nextSequence:c.http.reservePosition,publishPosition:c.http.publishPosition,readOther:c.http.readPosition});
   const tracker=createTeamPositionTracker(adapter,()=>state);tracker.start();return {adapter,tracker,state};
  }
  const pa=position(a,3),pb=position(b,8);
  await Promise.all([pa.adapter.publish(),pb.adapter.publish()]);
  await Promise.all([pa.tracker.refresh(),pb.tracker.refresh()]);
  assert.deepEqual(pa.tracker.getVisible(),{x:8,y:4});assert.deepEqual(pb.tracker.getVisible(),{x:3,y:4});
  pb.state.player.x=9;await pb.tracker.refresh();await pa.tracker.refresh();assert.deepEqual(pa.tracker.getVisible(),{x:9,y:4});
  assert.ok(f.get().coopPositionSequenceLab[id].bob.last>=3);
  await a.http.send({operationId:'3'.repeat(32),action:'leave',input:{id}});
  await assert.rejects(pb.tracker.refresh(),/unbestätigt/);assert.equal(pb.tracker.getVisible(),null);
  pa.tracker.stop();pb.tracker.stop();
 } finally {await s.close();}
});

test('Positions-HTTP verweigert Fremdfelder, ungültige Identität und nicht reservierte Folgen',async()=>{
 const f=fixture(),s=await serve(f.service,f.positionService);
 try {
  const a=await client('alice','AS','Ada',s.origin),b=await client('bob','BS','Bob',s.origin);
  const {id}=await a.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'bob',slot:0,name:'Ada'}});
  await b.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Bob'}});
  const payload={teamId:id,sequence:1,x:3,y:4,sectorX:1,sectorY:2};
  await assert.rejects(a.http.publishPosition(payload),/unbestätigt/);
  const url=s.origin+'/api/coop/team',headers={'content-type':'application/json',authorization:'Bearer alice'};
  const extra=await fetch(url,{method:'POST',headers,body:JSON.stringify({kind:'position-reserve',session:'AS',id,uid:'bob'})});assert.equal(extra.status,400);
  const malformed=await fetch(url,{method:'POST',headers,body:JSON.stringify({kind:'position-publish',session:'AS',input:{...payload,uid:'bob'}})});assert.equal(malformed.status,409);
  const invalid=await fetch(url,{method:'POST',headers:{...headers,authorization:'Bearer invalid'},body:JSON.stringify({kind:'position-reserve',session:'AS',id})});assert.equal(invalid.status,409);
  assert.equal(f.get().coopPositionLab,undefined);
 } finally {await s.close();}
});

test('Verlorene HTTP-Reservierungsantwort wird nicht als freie Folge interpretiert',async()=>{
 const f=fixture(),s=await serve(f.service,f.positionService);
 try {
  const a=await client('alice','AS','Ada',s.origin),b=await client('bob','BS','Bob',s.origin);
  const {id}=await a.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'bob',slot:0,name:'Ada'}});
  await b.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Bob'}});
  let lose=true;
  const fetcher=async(path,opts)=>{const res=await fetch(s.origin+path,opts);if(lose){lose=false;throw Error('Antwort verloren');}return res;};
  const flaky=createTeamHttpClient({network:a.network,identity:a.identity,fetcher});
  await assert.rejects(flaky.reservePosition(id),/Antwort verloren/);
  assert.equal(await flaky.reservePosition(id),2);assert.equal(f.get().coopPositionSequenceLab[id].alice.last,2);
 } finally {await s.close();}
});

test('Gast erhält Host-Sektor über Labor-HTTP, nach Truppende nicht mehr',async()=>{
 const f=fixture(),s=await serve(f.service,f.positionService,f.sectorService);
 try {
  const a=await client('alice','AS','Ada',s.origin),b=await client('bob','BS','Bob',s.origin);
  const {id}=await a.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'bob',slot:0,name:'Ada'}});
  await b.http.send({operationId:'2'.repeat(32),action:'join',input:{id,slot:0,name:'Bob'}});
  const host={view:'map',worldSeed:123,sector:{x:1,y:2},player:{x:3,y:4},currentMap:Array.from({length:50},()=>Array(50).fill('.'))},guest={view:'map'};
  const adapter=(c,state)=>createAuthoritySectorClient({teamId:id,until:time+60000,getState:()=>state,getWorldData:()=>({'1,2':{biome:'wasteland'}}),
   isCurrent:()=>{try{c.identity.check();return true;}catch{return false;}},nextSequence:c.http.reservePosition,publishSector:c.http.publishSector,readSector:c.http.readSector});
  const writer=adapter(a,host),reader=adapter(b,guest);await writer.publish(time+60000,id);
  assert.equal((await reader.load(time+60000,id)).world.state.currentMap[0][0],'.');
  await assert.rejects(b.http.publishSector({...f.get().coopSectorLab[id].payload}),/unbestätigt/);
  await a.http.send({operationId:'3'.repeat(32),action:'leave',input:{id}});
  await assert.rejects(reader.load(time+60000,id),/unbestätigt/);
 } finally {await s.close();}
});

test('Zwei Clients konkurrieren über Labor-HTTP atomar um dieselbe Save-Revision',async()=>{
 const f=fixture(),s=await serve(f.service,undefined,undefined,f.saveService);
 try{
  const a=await client('alice','AS','Ada',s.origin),b=await client('alice','AS','Ada',s.origin);
  const initial=await a.http.readLabSave(0);assert.equal(initial.revision,1);
  const payload={slot:0,generation:initial.generation,revision:initial.revision,save:{...initial.save,xp:3}};
  const writes=await Promise.allSettled([a.http.writeLabSave('1'.repeat(32),payload),b.http.writeLabSave('2'.repeat(32),{...payload,save:{...payload.save,xp:5}})]);
  assert.equal(writes.filter(r=>r.status==='fulfilled').length,1);assert.equal(writes.filter(r=>r.status==='rejected').length,1);
  const next=await a.http.readLabSave(0);assert.equal(next.revision,2);
  const outcome=await a.http.inspectLabSave('1'.repeat(32),payload);
  assert.ok(['committed','unknown'].includes(outcome.status));
  if(outcome.status==='unknown'){await a.http.resolveLabSave('1'.repeat(32),payload);await assert.rejects(a.http.writeLabSave('1'.repeat(32),payload));}
  const bob=await client('bob','BS','Bob',s.origin);await assert.rejects(bob.http.readLabSave(0),/unbestätigt/);
 }finally{await s.close();}
});

test('Ungewisse Labor-Saveantwort wird über das Serverjournal atomar geklärt',async()=>{
 const f=fixture(),s=await serve(f.service,undefined,undefined,f.saveService);
 try{
  const a=await client('alice','AS','Ada',s.origin),values=new Map(),active=new Set();
  const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  const locks={request:async(name,opts,fn)=>{if(active.has(name))return fn(null);active.add(name);try{return await fn({name});}finally{active.delete(name);}}};
  const marker=createGuestReloadMarker(storage,()=> 'guestToken'),fence=createGuestWriteFence(storage,()=> 'random_seed_1234567890');
  const tab=createGuestTabCoordinator({locks,marker,fence,account:'alice',slot:0,character:'Ada',isCurrent:()=>{try{a.identity.check();return true;}catch{return false;}}});
  let initial;const loaded=await tab.loadHome(async()=>{initial=await a.http.readLabSave(0);return initial.save;});
  const input={slot:0,generation:initial.generation,revision:initial.revision,save:{...loaded.home,xp:7}};
  let drop=true;const flaky=createTeamHttpClient({network:a.network,identity:a.identity,fetcher:async(path,opts)=>{
   const result=await fetch(s.origin+path,opts);if(drop){drop=false;throw Error('Antwort verloren');}return result;}});
  const store=createIndexedSaveOutboxStore(new IDBFactory());
  const box=client=>createSaveOperationOutbox({store,getIdentity:a.identity.getIdentity,crypto:webcrypto,
   send:client.writeLabSave,resolve:a.http.resolveLabSave});
  const first=box(flaky),entry=await first.begin(input);
  await assert.rejects(tab.ordinaryWrite(loaded.ticket,async()=>{await first.retry();return true;}),/verloren/);
  await assert.rejects(tab.loadHome(async()=>loaded.home),/Ungewisser/);
  const pending=fence.readPending();assert.ok(pending);
  const restarted=box(a.http);assert.equal((await restarted.pending()).operationId,entry.operationId);
  await tab.recoverOrdinary(pending,async()=>{const result=await restarted.resolve();assert.equal(result.status,'committed');return true;});
  const latest=await a.http.readLabSave(0);assert.equal(latest.save.xp,7);assert.equal(latest.revision,2);
  const reloaded=await tab.loadHome(async()=>latest.save);assert.equal(reloaded.home.xp,7);await restarted.consume(entry.operationId);
 }finally{await s.close();}
});

test('Atomarer lokaler Vorgang bleibt nach verlorener HTTP-Antwort eindeutig klärbar',async()=>{
 const f=fixture(),s=await serve(f.service,undefined,undefined,f.saveService);
 try{
  const a=await client('alice','AS','Ada',s.origin),idb=new IDBFactory();let lose=true;
  const flaky=createTeamHttpClient({network:a.network,identity:a.identity,fetcher:async(path,opts)=>{const response=await fetch(s.origin+path,opts);
   if(lose&&JSON.parse(opts.body).kind==='save-write'){lose=false;throw Error('Antwort verloren');}return response;}});
  const box=http=>createAtomicSaveCoordinator({store:createIndexedAtomicSaveStore(idb),getIdentity:a.identity.getIdentity,crypto:webcrypto,
   readSave:http.readLabSave,writeSave:http.writeLabSave,resolveSave:http.resolveLabSave});
  const first=box(flaky),loaded=await first.load(0),pending=await first.begin(loaded.ticket,{...loaded.save,xp:42});
  await assert.rejects(first.retry(),/Antwort verloren/);
  const restarted=box(a.http);assert.equal((await restarted.pending()).operationId,pending.operationId);
  assert.equal((await restarted.resolve()).status,'committed');await restarted.consume(pending.operationId);
  assert.equal((await restarted.load(0)).save.xp,42);
 }finally{await s.close();}
});

test('Labor-Gastprojektion schreibt Heimatstand über atomaren Journalclient und HTTP',async()=>{
 const f=fixture(),s=await serve(f.service,undefined,undefined,f.saveService);
 try{
  const a=await client('alice','AS','Ada',s.origin),first=await a.http.readLabSave(0);
  let state={...first.save,sector:{x:1,y:2},player:{x:3,y:4},explored:{home:1},inventory:[],xp:0,isGameOver:false};
  await a.http.writeLabSave('5'.repeat(32),{slot:0,generation:first.generation,revision:first.revision,save:state});
  const coordinator=createAtomicSaveCoordinator({store:createIndexedAtomicSaveStore(new IDBFactory()),getIdentity:a.identity.getIdentity,crypto:webcrypto,
   readSave:a.http.readLabSave,writeSave:a.http.writeLabSave,resolveSave:a.http.resolveLabSave});
  const adapter=await createAuthorityGuestSaveAdapter({coordinator,getState:()=>state,isCurrent:()=>true,flushLegacy:async()=>{}});
  const session=new GuestSaveSession(adapter);await session.begin(state);
  state={...state,worldSeed:202,sector:{x:7,y:8},player:{x:9,y:9},explored:{guest:1},xp:7};
  await session.checkpoint(state);await session.finish(state);
  const saved=await a.http.readLabSave(0);assert.equal(saved.save.worldSeed,101);assert.deepEqual(saved.save.sector,{x:1,y:2});
  assert.deepEqual(saved.save.player,{x:3,y:4});assert.deepEqual(saved.save.explored,{home:1});assert.equal(saved.save.xp,7);
 }finally{await s.close();}
});
