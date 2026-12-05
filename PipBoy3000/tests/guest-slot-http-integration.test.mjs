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
async function fixture({slotMaxBytes=32768,initialHome=home}={}){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(initialHome)}}},session='S',tail=Promise.resolve(),listeners=0,lose=false,verified=[];
 const sdk={ref:()=>({toString:()=> 'http://127.0.0.1:9000/'}),onValue:(_r,ok)=>{listeners++;queueMicrotask(()=>ok({val:()=>root}));return ()=>listeners--;},
  get:async()=>({val:()=>structuredClone(root)}),runTransaction:async(_r,fn)=>{
   const task=tail.then(()=>{const next=fn(structuredClone(root));if(next===undefined)return {committed:false};root=next;return {committed:true};});tail=task.catch(()=>{});return task;
  }};
 const auth={verifyIdToken:async(token,revoked)=>{verified.push([token,revoked]);if(token!=='alice-token')throw Error('bad token');return {uid:'alice'};}};
 const backend=createEmulatorTeamBackend({db:{},sdk,auth,maxBytes:4*1024*1024});let handler;
 const server=createServer((req,res)=>handler(req,res));await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 handler=createEmulatorTeamHttpHandler({service:backend,slotService:backend.slots,allowedOrigin:origin,maxBytes:32768,slotMaxBytes});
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
test('Großer zulässiger Gaststand durchläuft Journal, HTTP, Projektion und Rücklesen',async()=>{
 const f=await fixture({slotMaxBytes:1024*1024+8192});try{
  const a=f.client(),digest=fingerprintSlotSnapshot(home),lockId=await a.begin(0,digest);await a.retry();
  const inventory=[{id:'med',count:1,note:'ÄÖü界'.repeat(45000)}],large={...guest,inventory};
  await a.beginWrite(large);await a.retry();const marker=(await a.state()).marker;
  const read=await f.http.readLabSlot({slot:0,lockId,expectedDigest:marker.digest});
  assert.deepEqual(read.save.inventory,inventory);assert.equal(read.save.worldSeed,101);assert.equal(read.save.xp,4);
 }finally{await f.close();}
});
test('Großer gesperrter Heimatstand wird als UTF-8 über HTTP gelesen',async()=>{
 const large={...home,inventory:[{id:'med',count:1,note:'Ö界'.repeat(70000)}]},f=await fixture({slotMaxBytes:1024*1024+8192,initialHome:large});try{
  const a=f.client(),digest=fingerprintSlotSnapshot(large),lockId=await a.begin(0,digest);await a.retry();
  const read=await f.http.readLabSlot({slot:0,lockId,expectedDigest:digest});assert.deepEqual(read.save,large);
 }finally{await f.close();}
});
test('Größerer Slot-Body lockert nicht die Grenze für andere Kommandos',async()=>{
 const f=await fixture({slotMaxBytes:1024*1024+8192});try{
  const body={kind:'command',session:'S',operationId:'a'.repeat(32),action:'leave',input:{id:'x'.repeat(50000)}};
  const response=await fetch(f.origin+'/api/coop/team',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer alice-token'},body:JSON.stringify(body)});
  assert.equal(response.status,413);assert.equal(f.get().coopAuthority,undefined);
 }finally{await f.close();}
});
test('Journal-Grenze von einem MiB passt mit HTTP-Envelope und kann zurückgelesen werden',async()=>{
 const f=await fixture({slotMaxBytes:1024*1024+8192});try{
  const a=f.client(),digest=fingerprintSlotSnapshot(home),lockId=await a.begin(0,digest);await a.retry();
  const large={...guest,inventory:[{id:'med',count:1,note:''}]};
  const base=Buffer.byteLength(JSON.stringify(large));large.inventory[0].note='x'.repeat(1024*1024-base);
  assert.equal(Buffer.byteLength(JSON.stringify(large)),1024*1024);
  await a.beginWrite(large);await a.retry();const marker=(await a.state()).marker;
  const read=await f.http.readLabSlot({slot:0,lockId,expectedDigest:marker.digest});assert.equal(read.save.inventory[0].note.length,1024*1024-base);
 }finally{await f.close();}
});
test('Zusammenführung zu groß: vorgemerkter Save bleibt offen und Heimat unverändert',async()=>{
 const largeHome={...home,worldNotes:'w'.repeat(600000)},f=await fixture({slotMaxBytes:1024*1024+8192,initialHome:largeHome});try{
  const a=f.client(),digest=fingerprintSlotSnapshot(largeHome);await a.begin(0,digest);await a.retry();
  await a.beginWrite({...guest,inventory:[{id:'med',count:1,note:'g'.repeat(600000)}]});
  await assert.rejects(a.retry(),/unbestätigt/);assert.equal((await a.state()).pending.kind,'write');assert.deepEqual(f.get().saves.alice[0],largeHome);
 }finally{await f.close();}
});
test('Nicht-BMP-Zeichen im projizierten Stand werden vor Rootwrite blockiert',async()=>{
 const f=await fixture({slotMaxBytes:1024*1024+8192});try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();
  await a.beginWrite({...guest,inventory:[{id:'med',count:1,note:'🧪'.repeat(9000)}]});
  await assert.rejects(a.retry(),/unbestätigt/);assert.equal((await a.state()).pending.kind,'write');assert.deepEqual(f.get().saves.alice[0],home);
 }finally{await f.close();}
});

async function transitionFixture(){
 const {createGuestWorldSwap}=await import('../src/multiplayer/guest-world-swap.mjs');
 const {createGuestSlotBootFence}=await import('../src/multiplayer/guest-slot-boot-fence.mjs');
 const {createGuestSlotTransitionAdapter}=await import('../src/multiplayer/guest-slot-transition-adapter.mjs');
 const map=()=>Array.from({length:50},()=>Array(50).fill('.'));
 const initial={...structuredClone(home),view:'map',currentMap:map()},f=await fixture({initialHome:initial,slotMaxBytes:1024*1024+8192});
 const game={state:structuredClone(initial),worldData:{'1,2':{biome:'wasteland',layout:structuredClone(initial.currentMap)}},MAP_W:50,MAP_H:50,WORLD_W:10,WORLD_H:10,draw(){},renderStaticMap(){}};
 const hostState={...structuredClone(initial),worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},currentMap:map()};
 const host={state:hostState,worldData:{'8,8':{biome:'wasteland',layout:structuredClone(hostState.currentMap)}}};
 let input=false,save=false,current=true;const guards={
  async acquire(){if(input)throw Error('Eingabe gesperrt');input=true;save=true;return 'proof';},
  async release(proof,mode){assert.equal(proof,'proof');if(mode==='home')save=false;input=false;},
  quarantine(){input=true;return 'proof';}
 };
 const journal=f.client(),values=new Map(),storage={getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>values.set(k,v)};
 const fence=createGuestSlotBootFence({storage,journal});const swap=createGuestWorldSwap(game,{setSeed(){}},()=>input&&save);
 const adapter=createGuestSlotTransitionAdapter({guards,fence,journal,readSlot:f.http.readLabSlot,fingerprint:fingerprintSlotSnapshot,
  getState:()=>game.state,isCurrent:()=>current,isProtected:()=>save,flushExisting:async()=>{},
  installGuest:swap.installGuest,installHome:swap.installHome});
 return {...f,game,host,journal,values,adapter,initial,setCurrent:v=>current=v,protected:()=>({input,save})};
}
test('Slotjournal, HTTP, echter Weltadapter und Gastübergang verbinden Eintritt, Checkpoint und Heimat',async()=>{
 const f=await transitionFixture();try{
  const t=f.adapter.transition;await t.enter(f.host,async()=>true);
  assert.equal(f.game.state.worldSeed,202);assert.equal(f.get().coopSaveLocks.alice[0].session,'S');assert.deepEqual(f.protected(),{input:false,save:true});
  f.game.state.xp=9;await t.checkpoint();assert.equal(f.get().saves.alice[0].worldSeed,101);assert.equal(f.get().saves.alice[0].xp,9);
  await assert.rejects(t.leave(),/Freigabe benötigt/);assert.equal(f.game.state.worldSeed,101);assert.deepEqual(f.game.state.player,{x:3,y:4});assert.equal(f.game.state.xp,9);assert.equal(f.game.state.caps,12);
  assert.ok(f.get().coopSaveLocks.alice[0]);assert.equal((await f.journal.state()).marker.phase,'active');assert.equal(f.adapter.getStage(),'home-locked');
  assert.ok(f.values.has('pipboy.coop.guest-recovery.v1'));assert.deepEqual(f.protected(),{input:true,save:true});
 }finally{await f.close();}
});
test('Verlorener Checkpoint bleibt vorgemerkt und sperrt die Rückkehr bis zur Klärung',async()=>{
 const f=await transitionFixture();try{
  const t=f.adapter.transition;await t.enter(f.host,async()=>true);f.game.state.xp=8;f.lose(true);
  await assert.rejects(t.checkpoint(),/verloren/);assert.equal((await f.journal.state()).pending.kind,'write');assert.deepEqual(f.protected(),{input:true,save:true});
  assert.ok(f.get().coopSaveLocks.alice[0]);f.lose(false);await f.journal.resolveWrite();await assert.rejects(t.recover(),/Freigabe benötigt/);
  assert.equal(f.game.state.worldSeed,101);assert.equal(f.game.state.xp,8);assert.ok(f.get().coopSaveLocks.alice[0]);
  assert.ok(f.values.has('pipboy.coop.guest-recovery.v1'));
 }finally{await f.close();}
});
test('Sitzungswechsel während Gastphase hält lokale Sicherung und Serverlock',async()=>{
 const f=await transitionFixture();try{
  const t=f.adapter.transition;await t.enter(f.host,async()=>true);f.setCurrent(false);f.session('T');
  await assert.rejects(t.leave());assert.deepEqual(f.protected(),{input:true,save:true});assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
  assert.equal(f.game.state.worldSeed,202);assert.ok(f.values.has('pipboy.coop.guest-recovery.v1'));
 }finally{await f.close();}
});
test('Unbestätigter Trupp hält Sicherung nach gesichertem Heimat-Snapshot',async()=>{
 const f=await transitionFixture();try{
  const t=f.adapter.transition;await assert.rejects(t.enter(f.host,async()=>false));assert.equal(t.phase,'failed');
  assert.deepEqual(f.protected(),{input:true,save:true});assert.equal(f.game.state.worldSeed,101);assert.ok(f.get().coopSaveLocks.alice[0]);
  await t.restoreFailedEntry();assert.equal(t.phase,'home-locked');assert.ok(f.get().coopSaveLocks.alice[0]);
 }finally{await f.close();}
});
test('Gastfortschritt wird nicht als bestätigt ausgegeben, wenn die Laborautorität Kronkorken verwirft',async()=>{
 const f=await transitionFixture();try{
  const t=f.adapter.transition;await t.enter(f.host,async()=>true);f.game.state.caps=999;f.game.state.xp=9;
  await assert.rejects(t.checkpoint(),/Gastfortschritt nicht vollständig bestätigt/);
  assert.equal(f.game.state.caps,999);assert.equal(f.get().saves.alice[0].caps,12);assert.equal(f.get().saves.alice[0].xp,9);
  assert.equal(t.phase,'failed');assert.ok(f.get().coopSaveLocks.alice[0]);assert.deepEqual(f.protected(),{input:true,save:true});
  assert.ok(f.values.has('pipboy.coop.guest-recovery.v1'));
 }finally{await f.close();}
});
test('Antwortverlust, Reload und neue Sitzung: Slot wird über HTTP neu gesperrt und Heimat geladen',async()=>{
 const f=await fixture();try{
  const a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest);await a.retry();await a.beginRelease();
  f.lose(true);await assert.rejects(a.retry(),/verloren/);f.lose(false);f.session('T');const b=f.client();let current,runtime=structuredClone(guest);
  const flow=createGuestSlotRecoveryFlow({journal:b,getIdentity:()=>({account:'alice',session:'T',sessionTag:'b'.repeat(64)}),isLocked:()=>true,reacquireReleased:true,
   verifyLock:async m=>{current={slot:m.slot,lockId:m.lockId,expectedDigest:m.digest};return (await f.http.readLabSlot(current)).digest===m.digest;},
   loadHome:async()=> (await f.http.readLabSlot(current)).save,fingerprint:fingerprintSlotSnapshot,installHome:async x=>{runtime=x;},getState:()=>runtime});
  const out=await flow.restore(),m=(await b.state()).marker;assert.equal(out.status,'home-locked');assert.equal(runtime.worldSeed,101);assert.equal(runtime.xp,4);
  assert.equal(f.get().coopSaveLocks.alice[0].operationId,m.lockId);assert.equal(m.session,'T');assert.equal(f.listeners(),0);
 }finally{await f.close();}
});
test('Andere Slotgeneration verhindert erneute Aufnahme über HTTP',async()=>{
 const f=await fixture();try{
  const a=f.client(),digest=fingerprintSlotSnapshot(home);await a.begin(0,digest);await a.retry();await a.beginRelease();await a.retry();f.session('T');
  const other='f'.repeat(32);await f.http.acquireLabSlot(other,{slot:0,expectedDigest:digest});const b=f.client();
  const flow=createGuestSlotRecoveryFlow({journal:b,getIdentity:()=>({account:'alice',session:'T',sessionTag:'b'.repeat(64)}),isLocked:()=>true,reacquireReleased:true,
   verifyLock:async()=>true,loadHome:async()=>home,fingerprint:fingerprintSlotSnapshot,installHome:async()=>{throw Error('Darf nicht installieren');},getState:()=>guest});
  await assert.rejects(flow.restore(),/unbestätigt/);assert.equal(f.get().coopSaveLocks.alice[0].operationId,other);assert.equal((await b.state()).pending.kind,'acquire');
 }finally{await f.close();}
});
