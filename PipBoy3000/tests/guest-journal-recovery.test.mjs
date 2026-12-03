import {test} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {createGuestJournalRecovery} from '../src/multiplayer/guest-journal-recovery.mjs';
import {createIndexedAtomicSaveStore,createAtomicSaveCoordinator} from '../src/multiplayer/atomic-save-coordinator.mjs';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
const generation='a'.repeat(32),sessionTag='b'.repeat(64),home={playerName:'Ada',saveSlot:0,worldSeed:101,xp:0};
function fixture(){
 let root={sessions:{alice:{id:'S'}},coopSaveLab:{u_alice:{slot_0:{generation,revision:1,saveJson:JSON.stringify(home)}}}},tail=Promise.resolve();
 let locked=true,current=true,state={...home,worldSeed:202},drop=false;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const server=createSaveAuthorityService({verifyIdentity:async()=>({uid:'alice',session:'S'}),transact,readSnapshot:async()=>structuredClone(root)});
 const store=createIndexedAtomicSaveStore(new IDBFactory());
 const client=guestToken=>createAtomicSaveCoordinator({store,guestToken,crypto:webcrypto,getIdentity:()=>({account:'alice',sessionTag}),
  readSave:s=>server.read({},s),writeSave:(operationId,input)=>server.write({operationId},input),resolveSave:(operationId,input)=>server.resolve({operationId},input)});
 const coordinator=client(),make=overrides=>createGuestJournalRecovery({coordinator,forGuest:client,isLocked:()=>locked,isCurrent:()=>current,
  installHome:async save=>{state=save;},getState:()=>state,...overrides});
 return {server,store,client,coordinator,make,state:()=>state,set:v=>state=v,lock:v=>locked=v,current:v=>current=v,drop:v=>drop=v};
}
async function start(f){const x=await f.coordinator.load(0);return f.coordinator.beginGuest(x.ticket);}
test('Nach Reload wird bestätigter Gastfortschritt geklärt und nur die Heimat installiert; Marker bleibt',async()=>{
 const f=fixture(),marker=await start(f),guest=f.client(marker.token),x=await guest.load(0);
 const op=await guest.begin(x.ticket,{...home,xp:42});f.drop(true);await assert.rejects(guest.retry(),/verloren/);f.drop(false);
 const recovery=f.make(),result=await recovery.restore();assert.equal(result.revision,2);assert.equal(result.save.xp,42);assert.equal(f.state().worldSeed,101);
 assert.equal(recovery.getPhase(),'home-locked');assert.equal((await f.store.read()).pending,null);
 assert.equal((await f.coordinator.guestState()).token,marker.token);await assert.rejects(f.coordinator.load(0),/Wiederherstellung/);
 await assert.rejects(recovery.restore(),/bereits gestartet/);assert.ok(op.operationId);
});
test('Nicht ausgeführter Write wird per Tombstone geschlossen; verzögerter Save kann nicht nachkommen',async()=>{
 const f=fixture(),marker=await start(f),guest=f.client(marker.token),x=await guest.load(0),op=await guest.begin(x.ticket,{...home,xp:9}),pending=await guest.pending();
 assert.equal((await f.make().restore()).save.xp,0);
 await assert.rejects(f.server.write({operationId:op.operationId},pending.input),/nicht ausführbar/);assert.ok(await f.coordinator.guestState());
});
test('Fehler bei Serverklärung lässt Pending und Marker für erneuten Versuch stehen',async()=>{
 const f=fixture(),marker=await start(f),guest=f.client(marker.token),x=await guest.load(0);await guest.begin(x.ticket,home);
 const recovery=f.make({forGuest:token=>({...f.client(token),resolve:async()=>{throw Error('offline');}})});
 await assert.rejects(recovery.restore(),/offline/);assert.equal(recovery.getPhase(),'failed');assert.ok((await f.store.read()).pending);assert.ok((await f.store.read()).guest);
});
test('Teilinstallation, veränderte Heimat und fehlende Sperre räumen Marker nicht ab',async()=>{
 for(const kind of ['throw','mutate','unlock']){
  const f=fixture();await start(f);const r=f.make({installHome:async save=>{f.set(save);if(kind==='throw')throw Error('Teilinstallation');if(kind==='mutate')f.state().xp++;if(kind==='unlock')f.lock(false);}});
  await assert.rejects(r.restore());assert.equal(r.getPhase(),'failed');assert.ok((await f.store.read()).guest);
 }
});
test('Fremder Servercommit nach Installation wird erkannt und Marker bleibt erhalten',async()=>{
 const f=fixture();await start(f);const r=f.make({installHome:async save=>{f.set(save);await f.server.write({operationId:'c'.repeat(32)},
  {slot:0,generation,revision:1,save:{...home,xp:55}});}});
 await assert.rejects(r.restore(),/während Recovery geändert/);assert.equal(r.getPhase(),'failed');assert.ok(await f.coordinator.guestState());
});
test('Fehlender Marker, falscher Account und Sitzungswechsel verweigern Recovery',async()=>{
 const f=fixture();await assert.rejects(f.make().restore(),/Gastmarker fehlt/);await start(f);
 const bad=f.make({isCurrent:()=>false});await assert.rejects(bad.restore(),/Sitzung verloren/);
 const other=createAtomicSaveCoordinator({store:f.store,crypto:webcrypto,getIdentity:()=>({account:'bob',sessionTag}),readSave:async()=>{},writeSave:async()=>{},resolveSave:async()=>{}});
 await assert.rejects(f.make({coordinator:other}).restore(),/Anderer Account/);assert.ok((await f.store.read()).guest);
});
test('Absturz nach Vorgangsquittierung und vor Installation kann mit erhaltenem Marker neu starten',async()=>{
 const f=fixture(),marker=await start(f),guest=f.client(marker.token),x=await guest.load(0);await guest.begin(x.ticket,{...home,xp:12});await guest.retry();
 const fail=f.make({installHome:async()=>{throw Error('Installation abgebrochen');}});await assert.rejects(fail.restore(),/abgebrochen/);
 assert.equal((await f.store.read()).pending,null);assert.ok((await f.store.read()).guest);
 const retry=f.make(),result=await retry.restore();assert.equal(result.save.xp,12);assert.equal(f.state().worldSeed,101);
});
test('Während langsamem Serverabschluss verlorene Sperre verhindert Installation',async()=>{
 const f=fixture(),marker=await start(f),guest=f.client(marker.token),x=await guest.load(0);await guest.begin(x.ticket,home);
 let release,notify;const started=new Promise(r=>notify=r);
 const r=f.make({forGuest:token=>({...f.client(token),resolve:async()=>{notify();await new Promise(r=>{release=r;});return f.client(token).resolve();}})});
 const wait=r.restore();await started;f.lock(false);release();await assert.rejects(wait,/Sperre oder Sitzung verloren/);
 assert.equal(f.state().worldSeed,202);assert.ok((await f.store.read()).guest);assert.ok((await f.store.read()).pending);
});
