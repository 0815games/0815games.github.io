import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
const op='a'.repeat(32),save={playerName:'Ada',saveSlot:0,_session:'S',worldSeed:101,xp:0};
function fixture(){
 let state={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(save)}}},tail=Promise.resolve(),session='S',drop=false;
 const transact=fn=>{const p=tail.then(()=>{state=fn(structuredClone(state));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const service=createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session}),transact});
 const input={slot:0,expectedDigest:fingerprintSlotSnapshot(save)};
 return {service,transact,input,get:()=>structuredClone(state),drop:v=>drop=v,session:v=>{session=v;state.sessions.alice.id=v;}};
}
test('Aufnahme setzt echte Slot-Sperre und Journal atomar ohne den Spielstand zu verändern',async()=>{
 const f=fixture(),r=await f.service.acquire({operationId:op},f.input),state=f.get();
 assert.equal(r.operationId,op);assert.deepEqual(state.saves.alice[0],save);assert.deepEqual(state.coopSaveLocks.alice[0],r);
 assert.deepEqual(state.coopSaveAdmissionsLab.u_alice['op_'+op],r);
});
test('Verlorene Antwort erlaubt identischen Retry, aber keine andere Wiederverwendung',async()=>{
 const f=fixture();f.drop(true);await assert.rejects(f.service.acquire({operationId:op},f.input),/verloren/);f.drop(false);
 assert.equal((await f.service.acquire({operationId:op},f.input)).operationId,op);
 await assert.rejects(f.service.acquire({operationId:'b'.repeat(32)},f.input),/bereits gesperrt/);
 await f.transact(root=>{delete root.coopSaveLocks.alice[0];return root;});
 await assert.rejects(f.service.acquire({operationId:op},f.input),/nicht mehr aktiv/);
});
test('Gleichzeitiger Save gegen Aufnahme ist atomar: veralteter Snapshot sperrt nicht',async()=>{
 const f=fixture();await f.transact(root=>{root.saves.alice[0].xp=99;return root;});
 await assert.rejects(f.service.acquire({operationId:op},f.input),/geändert/);assert.equal(f.get().coopSaveLocks,undefined);
});
test('Gleichzeitige Aufnahmen desselben Slots lassen nur eine Generation zu',async()=>{
 const f=fixture(),r=await Promise.allSettled([f.service.acquire({operationId:op},f.input),f.service.acquire({operationId:'b'.repeat(32)},f.input)]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(r.filter(x=>x.status==='rejected').length,1);
});
test('Sitzungswechsel und gelöschter Charakter verweigern Aufnahme',async()=>{
 const f=fixture();f.session('T');const stale=createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session:'S'}),transact:f.transact});
 await assert.rejects(stale.acquire({operationId:op},f.input),/Sitzung/);
 await f.transact(root=>{root.saves.alice[0]._deleted=true;return root;});
 await assert.rejects(f.service.acquire({operationId:op},f.input),/ungültig/);assert.equal(f.get().coopSaveLocks,undefined);
});
test('Hash ist schlüsselordnungsunabhängig, aber unterscheidet Werte und weist kaputtes JSON zurück',()=>{
 assert.equal(fingerprintSlotSnapshot(save),fingerprintSlotSnapshot({xp:0,worldSeed:101,_session:'S',saveSlot:0,playerName:'Ada'}));
 assert.notEqual(fingerprintSlotSnapshot(save),fingerprintSlotSnapshot({...save,xp:1}));
 assert.throws(()=>fingerprintSlotSnapshot({...save,xp:NaN}),/ungültig/);
 assert.throws(()=>fingerprintSlotSnapshot({...save,nested:{'bad.key':1}}),/ungültig/);
});
test('Nicht bestätigte Transaktion, fremde Vorgangsdaten und inkonsistenter Lock werden abgewiesen',async()=>{
 const f=fixture(),never=createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session:'S'}),transact:async()=>({committed:false})});
 await assert.rejects(never.acquire({operationId:op},f.input),/nicht bestätigt/);
 await assert.rejects(f.service.acquire({operationId:'bad'},f.input),/ungültig/);
 await f.service.acquire({operationId:op},f.input);await f.transact(root=>{root.coopSaveLocks.alice[0].slot=1;return root;});
 await assert.rejects(f.service.acquire({operationId:op},f.input),/nicht mehr aktiv/);
});
