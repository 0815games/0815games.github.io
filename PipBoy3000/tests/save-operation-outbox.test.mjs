import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
import {createIndexedSaveOutboxStore,createSaveOperationOutbox} from '../src/multiplayer/save-operation-outbox.mjs';
const generation='a'.repeat(32),input=()=>({slot:0,generation,revision:1,save:{playerName:'Ada',saveSlot:0,worldSeed:1,xp:2}});
function setup(){
 let root={sessions:{alice:{id:'S'}},coopSaveLab:{u_alice:{slot_0:{generation,revision:1,
  saveJson:'{"playerName":"Ada","saveSlot":0,"worldSeed":1,"xp":0}'}}}},session='S',drop=false,tail=Promise.resolve();
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const server=createSaveAuthorityService({verifyIdentity:async r=>({uid:'alice',session:r.session}),transact,readSnapshot:async()=>structuredClone(root)});
 const idb=new IDBFactory(),store=createIndexedSaveOutboxStore(idb);
 const identity=()=>({account:'alice',sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
 const box=()=>createSaveOperationOutbox({store,getIdentity:identity,crypto:webcrypto,
  send:(operationId,value)=>server.write({session,operationId},value),resolve:(operationId,value)=>server.resolve({session,operationId},value)});
 return {box,server,store,get:()=>root,session:s=>{session=s;root.sessions.alice.id=s;},drop:v=>drop=v};
}
test('Ausgang nach verlorener Antwort bleibt über Reload im lokalen Vorgangsjournal klärbar',async()=>{
 const f=setup(),one=f.box(),p=await one.begin(input());f.drop(true);await assert.rejects(one.retry(),/verloren/);f.drop(false);
 const restored=f.box();assert.equal((await restored.pending()).operationId,p.operationId);
 assert.deepEqual(await restored.resolve(),{status:'committed',generation,revision:2});
 assert.ok((await restored.pending()).resolution);assert.deepEqual(await restored.consume(p.operationId),{status:'committed',generation,revision:2});
 assert.equal(await restored.pending(),null);assert.equal(f.get().coopSaveLab.u_alice.slot_0.revision,2);
});
test('Nach neuer Sitzung kein alter Retry; Abbruch-Schranke verhindert spätes Eintreffen',async()=>{
 const f=setup(),box=f.box(),entry=await box.begin(input());f.session('T');
 await assert.rejects(box.retry(),/nicht wiederholbar/);assert.deepEqual(await box.resolve(),{status:'cancelled'});
 f.session('S');await assert.rejects(f.server.write({session:'S',operationId:entry.operationId},entry.input),/nicht ausführbar/);
 f.session('T');await box.consume(entry.operationId);
});
test('Konkurrierende Tabs können nur einen Vorgang pro Account anlegen',async()=>{
 const f=setup(),a=f.box(),b=f.box();const r=await Promise.allSettled([a.begin(input()),b.begin(input())]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(r.filter(x=>x.status==='rejected').length,1);
 const entry=await a.pending();assert.ok(entry);assert.equal((await f.store.read('alice')).operationId,entry.operationId);
});
test('Dauerhaft gespeichertes Input ist getrennt vom veränderten Clientobjekt',async()=>{
 const f=setup(),box=f.box(),source=input(),entry=await box.begin(source);source.save.xp=900;entry.input.save.xp=500;
 assert.equal((await box.pending()).input.save.xp,2);assert.equal((await box.retry()).revision,2);
 assert.equal(JSON.parse(f.get().coopSaveLab.u_alice.slot_0.saveJson).xp,2);
});
test('Kein Quittieren vor bestätigtem Ergebnis, mit falscher ID oder anderer Sitzung',async()=>{
 const f=setup(),box=f.box(),entry=await box.begin(input());await assert.rejects(box.consume(entry.operationId),/nicht quittierbar/);
 await box.retry();await assert.rejects(box.consume('b'.repeat(32)),/nicht quittierbar/);f.session('T');
 await assert.rejects(box.consume(entry.operationId),/nicht quittierbar/);await box.resolve();await box.consume(entry.operationId);
});
test('Manipulierte Belege, übergroße und nicht verlustfrei serialisierbare Daten werden abgelehnt',async()=>{
 const f=setup(),box=f.box();for(const save of [{...input().save,xp:NaN},{...input().save,bad:undefined},
  {...input().save,inventory:[undefined]},{...input().save,inventory:Array(1)},
  {...input().save,date:new Date()},{...input().save,xp:-0},{...input().save,'bad.key':1},
  {...input().save,text:'x'.repeat(7000)}])await assert.rejects(box.begin({...input(),save}));
 const e=await box.begin(input());await f.store.remove(await f.store.read('alice'));await f.store.add({...e,operationId:'bad'});
 await assert.rejects(box.pending(),/beschädigt/);
});
test('Serverbeleg mit falscher Revision wird nicht dauerhaft übernommen',async()=>{
 const store=createIndexedSaveOutboxStore(new IDBFactory()),identity=()=>({account:'alice',sessionTag:'a'.repeat(64)});
 const box=createSaveOperationOutbox({store,getIdentity:identity,crypto:webcrypto,
  send:async()=>({status:'committed',generation,revision:999}),resolve:async()=>({status:'cancelled'})});
 const e=await box.begin(input());await assert.rejects(box.retry(),/ungültig/);assert.equal((await box.pending()).resolution,undefined);
 assert.deepEqual(await box.resolve(),{status:'cancelled'});await box.consume(e.operationId);
});
