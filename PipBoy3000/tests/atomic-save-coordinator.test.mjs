import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {createIndexedAtomicSaveStore,createAtomicSaveCoordinator} from '../src/multiplayer/atomic-save-coordinator.mjs';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
const gen='a'.repeat(32),home={playerName:'Ada',saveSlot:0,worldSeed:1,xp:0};
function fixture(){
 let state={sessions:{alice:{id:'S'}},coopSaveLab:{u_alice:{slot_0:{generation:gen,revision:1,saveJson:JSON.stringify(home)}}}};
 let session='S',drop=false,tail=Promise.resolve();
 const transact=fn=>{const p=tail.then(()=>{state=fn(structuredClone(state));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const server=createSaveAuthorityService({verifyIdentity:async req=>({uid:'alice',session:req.session}),transact,readSnapshot:async()=>structuredClone(state)});
 const factory=new IDBFactory(),store=()=>createIndexedAtomicSaveStore(factory);
 const actor=()=>({account:'alice',sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
 const client=extra=>createAtomicSaveCoordinator({store:store(),getIdentity:actor,crypto:webcrypto,
  readSave:slot=>server.read({session},slot),writeSave:(operationId,input)=>server.write({session,operationId},input),
  resolveSave:(operationId,input)=>server.resolve({session,operationId},input),...extra});
 return {client,server,store,get:()=>state,drop:v=>drop=v,session:v=>{session=v;state.sessions.alice.id=v;}};
}
test('Atomarer Eintrag verbindet lokale Schreibmarke mit vollständiger Vorgangs-ID und Save',async()=>{
 const f=fixture(),a=f.client(),before=await a.load(0),started=await a.begin(before.ticket,{...before.save,xp:3});
 const record=await f.store().read();assert.equal(record.epoch,1);assert.equal(record.pending.operationId,started.operationId);
 assert.equal(record.pending.input.revision,1);assert.equal(record.pending.input.save.xp,3);
 await assert.rejects(f.client().load(0),/Klärung/);
 assert.equal((await a.retry()).revision,2);await assert.rejects(a.load(0),/Klärung/);
 await a.consume(started.operationId);assert.equal((await f.store().read()).pending,null);
 const after=await a.load(0);assert.equal(after.save.xp,3);
 await assert.rejects(a.begin(before.ticket,before.save),/geändert/);
});
test('Zwei Tabs können mit gleichem Snapshot nur einen atomaren Vorgang vormerken',async()=>{
 const f=fixture(),a=f.client(),b=f.client(),[x,y]=await Promise.all([a.load(0),b.load(0)]);
 const results=await Promise.allSettled([a.begin(x.ticket,{...x.save,xp:1}),b.begin(y.ticket,{...y.save,xp:2})]);
 assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(results.filter(r=>r.status==='rejected').length,1);
 const pending=await a.pending();assert.equal((await f.store().read()).epoch,1);assert.ok([1,2].includes(pending.input.save.xp));
});
test('Nach Antwortverlust bleibt der konkrete Befehl für Reload und Serverklärung erhalten',async()=>{
 const f=fixture(),a=f.client(),start=await a.load(0),p=await a.begin(start.ticket,{...start.save,xp:7});
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);
 const restarted=f.client(),entry=await restarted.pending();assert.equal(entry.operationId,p.operationId);assert.equal(entry.input.save.xp,7);
 assert.deepEqual(await restarted.resolve(),{status:'committed',generation:gen,revision:2});
 await restarted.consume(p.operationId);assert.equal((await restarted.load(0)).save.xp,7);
});
test('Server-Cancel tombstone sperrt verzögerten Save nach Reload endgültig',async()=>{
 const f=fixture(),a=f.client(),start=await a.load(0),p=await a.begin(start.ticket,{...start.save,xp:9}),pending=await a.pending();
 const restarted=f.client();assert.deepEqual(await restarted.resolve(),{status:'cancelled'});
 await assert.rejects(f.server.write({session:'S',operationId:p.operationId},pending.input),/nicht ausführbar/);
 await restarted.consume(p.operationId);assert.equal((await restarted.load(0)).save.xp,0);
});
test('Neue Anmeldung darf nicht mit alter Sitzung wiederholen, aber den Ausgang schließen',async()=>{
 const f=fixture(),a=f.client(),x=await a.load(0),p=await a.begin(x.ticket,{...x.save,xp:2});f.session('T');
 const restored=f.client();await assert.rejects(restored.retry(),/nicht wiederholbar/);
 assert.deepEqual(await restored.resolve(),{status:'cancelled'});await restored.consume(p.operationId);
 assert.equal((await restored.load(0)).save.xp,0);
});
test('Veraltetes Load während konkurrierender Änderung gibt kein Ticket frei',async()=>{
 const f=fixture(),a=f.client(),b=f.client(),x=await b.load(0);let finish;
 const c=f.client({readSave:async()=>new Promise(r=>{finish=r;})});const wait=c.load(0);
 await new Promise(r=>setImmediate(r));await b.begin(x.ticket,{...x.save,xp:1});
 finish({generation:gen,revision:1,save:home});await assert.rejects(wait,/während Laden geändert/);
});
test('Ticket ist lokal, sitzungsgebunden und darf nicht für anderen Charakter benutzt werden',async()=>{
 const f=fixture(),a=f.client(),b=f.client(),x=await a.load(0);
 await assert.rejects(b.begin(x.ticket,x.save),/ticket/);await assert.rejects(a.begin(x.ticket,{...x.save,playerName:'Mallory'}),/ungültig/);
 f.session('T');await assert.rejects(a.begin(x.ticket,x.save),/ticket/);assert.equal((await f.store().read()).pending,null);
});
test('Ergebnis muss zum Vorgang passen und vor Quittierung dauerhaft abgelegt sein',async()=>{
 const f=fixture(),a=f.client({writeSave:async()=>({status:'committed',generation:gen,revision:99})}),x=await a.load(0),p=await a.begin(x.ticket,x.save);
 await assert.rejects(a.retry(),/ungültig/);await assert.rejects(a.consume(p.operationId),/nicht quittierbar/);
 assert.equal((await a.pending()).resolution,undefined);assert.equal((await a.resolve()).status,'cancelled');await a.consume(p.operationId);
});
test('Sitzungswechsel nach Commit erhält den lokalen Pending-Eintrag',async()=>{
 const f=fixture();let resolveNetwork,started;const ready=new Promise(r=>started=r);
 const a=f.client({writeSave:()=>new Promise(r=>{resolveNetwork=r;started();})}),x=await a.load(0),p=await a.begin(x.ticket,x.save);
 const attempt=a.retry();await ready;f.session('T');resolveNetwork({status:'committed',generation:gen,revision:2});
 await assert.rejects(attempt,/Sitzung/);assert.equal((await f.client().pending()).operationId,p.operationId);
});
test('Unterschiedliche Accounts teilen denselben konservativen Ursprungsspeicher',async()=>{
 const f=fixture(),a=f.client(),x=await a.load(0);await a.begin(x.ticket,x.save);
 const other=f.client({getIdentity:()=>({account:'bob',sessionTag:'b'.repeat(64)})});
 await assert.rejects(other.pending(),/Anderer Account/);await assert.rejects(other.load(0),/Klärung/);
});
test('Abschluss während verzögertem Write setzt Tombstone vor dem späten Serverzugriff',async()=>{
 const f=fixture();let release,started;const ready=new Promise(r=>started=r);
 const a=f.client({writeSave:async(operationId,input)=>{await new Promise(r=>{release=r;started();});return f.server.write({session:'S',operationId},input);}});
 const b=f.client(),x=await a.load(0),p=await a.begin(x.ticket,{...x.save,xp:12}),pending=a.retry();await ready;
 assert.deepEqual(await b.resolve(),{status:'cancelled'});release();await assert.rejects(pending,/nicht ausführbar/);
 await b.consume(p.operationId);assert.equal((await b.load(0)).save.xp,0);
});
test('Sitzungswechsel direkt nach atomarem Vormerken lässt gespeicherten Vorgang stehen',async()=>{
 const f=fixture(),base=f.store();const modified={...base,async prepare(epoch,entry){const result=await base.prepare(epoch,entry);f.session('T');return result;}};
 const a=f.client({store:modified}),x=await a.load(0);await assert.rejects(a.begin(x.ticket,x.save),/Sitzung/);
 const saved=await f.client().pending();assert.ok(saved);assert.equal(saved.input.revision,1);
 const restored=f.client();assert.equal((await restored.resolve()).status,'cancelled');await restored.consume(saved.operationId);
});
test('Anderer Client kann nach späterem Fremd-Commit nicht mit alter Serverrevision überschreiben',async()=>{
 const f=fixture(),a=f.client(),x=await a.load(0);
 await f.server.write({session:'S',operationId:'b'.repeat(32)},{slot:0,generation:gen,revision:1,save:{...x.save,xp:99}});
 const pending=await a.begin(x.ticket,{...x.save,xp:1});await assert.rejects(a.retry(),/Veralteter/);
 assert.equal((await a.resolve()).status,'cancelled');await a.consume(pending.operationId);
 assert.equal((await a.load(0)).save.xp,99);
});
test('Beschädigtes lokales Journal wird gesperrt statt als leerer Vorgang behandelt',async()=>{
 const factory=new IDBFactory(),store=createIndexedAtomicSaveStore(factory);await store.read();
 const db=await new Promise((resolve,reject)=>{const r=factory.open('pipboy-coop-atomic-save-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 await new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite');tx.objectStore('state').put({key:'origin',version:1,epoch:0,pending:{operationId:'bad'}});tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);});db.close();
 await assert.rejects(store.read(),/beschädigt/);
});
test('Quittierung ist sitzungsgebunden und löst kein überschreibendes erneutes Speichern aus',async()=>{
 const f=fixture(),a=f.client(),x=await a.load(0),p=await a.begin(x.ticket,{...x.save,xp:8});await a.retry();f.session('T');
 const b=f.client();await assert.rejects(b.consume(p.operationId),/nicht quittierbar/);
 assert.equal((await b.resolve()).status,'committed');await b.consume(p.operationId);
 assert.equal((await b.load(0)).save.xp,8);assert.equal(f.get().coopSaveLab.u_alice.slot_0.revision,2);
});
