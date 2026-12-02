import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
const generation='a'.repeat(32),other='b'.repeat(32),op=n=>String(n).repeat(32);
const state=(xp=0)=>({inventory:[],isGameOver:false,playerName:'Ada',saveSlot:0,worldSeed:1,xp});
const serialized=x=>JSON.stringify(Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))));
const req=(id='1',session='S',uid='alice')=>({uid,session,operationId:op(id)});
function setup(){
 let root={sessions:{alice:{id:'S'},bob:{id:'B'}},saves:{alice:{0:{worldSeed:999}}},
  coopSaveLab:{u_alice:{slot_0:{generation,revision:1,saveJson:serialized(state())}}}};
 let tail=Promise.resolve(),unknown=false;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(unknown)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const service=createSaveAuthorityService({verifyIdentity:async r=>({uid:r.uid,session:r.session}),transact,readSnapshot:async()=>structuredClone(root)});
 return {service,root:()=>root,mutate:fn=>{root=structuredClone(root);fn(root);},lose:v=>unknown=v};
}
const input=(revision=1,save=state(1),gen=generation)=>({slot:0,generation:gen,revision,save});
test('Nur einer von zwei Geräten mit derselben Revision darf schreiben',async()=>{
 const f=setup(),a=await f.service.read(req(),0),b=await f.service.read(req('2'),0);
 assert.deepEqual(a,b);const results=await Promise.allSettled([f.service.write(req('1'),input(1,state(1))),f.service.write(req('2'),input(1,state(2)))]);
 assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(results.filter(r=>r.status==='rejected').length,1);
 const end=await f.service.read(req(),0);assert.equal(end.revision,2);assert.equal(end.save.xp,1);
 assert.deepEqual(f.root().saves.alice[0],{worldSeed:999});
});
test('Verlorene Bestätigung wird mit derselben Vorgangs-ID einmalig wiedergefunden',async()=>{
 const f=setup(),p=input();f.lose(true);await assert.rejects(f.service.write(req(),p),/verloren/);f.lose(false);
 assert.deepEqual(await f.service.inspect(req(),p),{status:'committed',generation,revision:2});
 assert.deepEqual(await f.service.write(req(),p),{status:'committed',generation,revision:2});
 assert.equal((await f.service.read(req(),0)).revision,2);
 await assert.rejects(f.service.write(req(),input(1,state(2))),/anders verwendet/);
});
test('Unbekannter Vorgang ist kein Abbruch; atomare Schranke verhindert verspäteten Write',async()=>{
 const f=setup(),p=input();assert.deepEqual(await f.service.inspect(req(),p),{status:'unknown'});
 assert.deepEqual(await f.service.resolve(req(),p),{status:'cancelled'});
 await assert.rejects(f.service.write(req(),p),/nicht ausführbar/);
 assert.deepEqual(await f.service.inspect(req(),p),{status:'cancelled'});assert.equal((await f.service.read(req(),0)).revision,1);
 await assert.rejects(f.service.resolve(req(),input(1,state(3))),/anders verwendet/);
});
test('Auflösung und konkurrierender Write ergeben genau einen dauerhaften Ausgang',async()=>{
 const f=setup(),p=input();const result=await Promise.allSettled([f.service.resolve(req(),p),f.service.write(req(),p)]);
 assert.equal(result[0].value.status,'cancelled');assert.equal(result[1].status,'rejected');
 const g=setup();const next=await Promise.all([g.service.write(req(),p),g.service.resolve(req(),p)]);
 assert.equal(next[0].status,'committed');assert.deepEqual(next[0],next[1]);
});
test('Neue Charaktergeneration schützt auch bei gleichem Slot und Namen',async()=>{
 const f=setup(),p=input();f.mutate(r=>{r.coopSaveLab.u_alice.slot_0={generation:other,revision:1,saveJson:serialized(state(40))};});
 await assert.rejects(f.service.write(req(),p),/Charaktergeneration/);
 assert.equal((await f.service.read(req(),0)).save.xp,40);
});
test('Sitzungswechsel schützt Write; spätere Sitzung darf Ergebnis abfragen und schließen',async()=>{
 const f=setup(),p=input();f.mutate(r=>r.sessions.alice.id='new');
 await assert.rejects(f.service.write(req(),p),/Sitzung/);
 assert.deepEqual(await f.service.resolve(req('1','new'),p),{status:'cancelled'});
 f.mutate(r=>r.sessions.alice.id='S');await assert.rejects(f.service.write(req(),p),/nicht ausführbar/);
});
test('Wiederholung eines bestätigten Saves beweist keine aktuelle Revision',async()=>{
 const f=setup(),p=input();await f.service.write(req(),p);
 await f.service.write(req('2'),input(2,state(2)));
 assert.equal((await f.service.write(req(),p)).revision,2);assert.equal((await f.service.read(req(),0)).revision,3);
});
test('Falscher Account, Slot, Schema, Größe und manipulierte Daten werden abgelehnt',async()=>{
 const f=setup();await assert.rejects(f.service.read(req('1','B','bob'),0),/register/);
 for(const p of [{...input(),slot:7},{...input(),extra:1},input(1,{...state(),saveSlot:1}),input(1,{...state(),playerName:'Bob'}),
  input(1,{...state(),isGameOver:true}),input(1,{...state(),xp:NaN}),input(1,{...state(),note:'x'.repeat(7000)}),
  input(1,{...state(),'bad.key':1}),input(1,{...state(),nested:{constructor:1}})]) await assert.rejects(f.service.write(req(),p));
 assert.equal((await f.service.read(req(),0)).revision,1);
});
test('Null, leere Arrays und Objekte bleiben im serialisierten RTDB-Stand erhalten',async()=>{
 const f=setup(),save={...state(3),nested:{empty:{},list:[],nullValue:null,arr:[null,{}]}};
 await f.service.write(req(),input(1,save));assert.deepEqual((await f.service.read(req(),0)).save,save);
 assert.equal(typeof f.root().coopSaveLab.u_alice.slot_0.saveJson,'string');
});
test('Manipulierte Register, Journalbelege und fehlende Transaktionsbestätigung scheitern geschlossen',async()=>{
 const f=setup();await f.service.write(req(),input());f.mutate(r=>r.coopSaveJournalLab.u_alice[`op_${op('1')}`].revision=400);
 await assert.rejects(f.service.inspect(req(),input()),/journal/);
 f.mutate(r=>{r.coopSaveLab.u_alice.slot_0.saveJson='{}';});await assert.rejects(f.service.read(req(),0));
 const fake=createSaveAuthorityService({verifyIdentity:async()=>({uid:'alice',session:'S'}),readSnapshot:async()=>f.root(),transact:async()=>({committed:true})});
 await assert.rejects(fake.resolve(req('2'),input()),/nicht bestätigt/);
});
