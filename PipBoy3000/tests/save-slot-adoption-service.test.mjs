import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
const lockId='a'.repeat(32),writeId='b'.repeat(32),adoptId='c'.repeat(32),releaseId='d'.repeat(32);
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
async function fixture(){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),drop=false;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const deps=session=>({verifyIdentity:async()=>({uid:'alice',session}),transact});
 const admission=createSaveSlotAdmissionService(deps('S')),oldWrite=createLockedGuestSaveService(deps('S'));
 const adopt=createSaveSlotAdoptionService(deps('T')),newWrite=createLockedGuestSaveService(deps('T')),release=createSaveSlotReleaseService(deps('T'));
 const expectedDigest=fingerprintSlotSnapshot(home);await admission.acquire({operationId:lockId},{slot:0,expectedDigest});
 return {adopt,oldWrite,newWrite,release,transact,initial:expectedDigest,write:{slot:0,lockId,expectedDigest,guest},
  takeover:()=>{root.sessions.alice.id='T';},drop:v=>drop=v,get:()=>structuredClone(root)};
}
test('Neue Sitzung übernimmt Sperre und storniert noch nicht ausgeführten alten Save atomar',async()=>{
 const f=await fixture();f.takeover();const p={operationId:writeId,input:f.write};
 const result=await f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:p});
 assert.equal(result.pendingStatus,'cancelled');assert.equal(result.digest,f.initial);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
 await assert.rejects(f.oldWrite.write({operationId:writeId},f.write),/Sitzung/);
 assert.equal(f.get().coopLockedSaveJournalLab.u_alice['op_'+writeId].status,'cancelled');
 const written=await f.newWrite.write({operationId:'e'.repeat(32)},f.write);assert.equal(written.status,'committed');assert.equal(f.get().saves.alice[0].worldSeed,101);
});
test('Vor Übernahme bestätigter Save bleibt erhalten und wird korrekt gemeldet',async()=>{
 const f=await fixture(),saved=await f.oldWrite.write({operationId:writeId},f.write);f.takeover();
 const result=await f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:{operationId:writeId,input:f.write}});
 assert.equal(result.pendingStatus,'committed');assert.equal(result.pendingDigest,saved.digest);assert.equal(result.digest,saved.digest);assert.equal(f.get().saves.alice[0].xp,4);
});
test('Nach verlorenem Übernahmebeleg darf Retry keine spätere Sperre verändern',async()=>{
 const f=await fixture();f.takeover();const input={slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:null};f.drop(true);
 await assert.rejects(f.adopt.adopt({operationId:adoptId},input),/verloren/);f.drop(false);
 await f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:f.initial});
 const prior=await f.adopt.adopt({operationId:adoptId},input);assert.equal(prior.status,'adopted');assert.equal(f.get().coopSaveLocks.alice[0],undefined);
});
test('Übernahme verlangt aktuelle neue Sitzung, passenden Slot und unveränderte Heimat',async()=>{
 const f=await fixture(),input={slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:null};
 await assert.rejects(f.adopt.adopt({operationId:adoptId},input),/Sitzung/);f.takeover();
 await assert.rejects(f.adopt.adopt({operationId:adoptId},{...input,lockId:'e'.repeat(32)}),/Slotsperre/);
 await f.transact(root=>{root.saves.alice[0].xp=99;return root;});await assert.rejects(f.adopt.adopt({operationId:adoptId},input),/geändert/);
 assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
});
test('Anderer Inhalt für vorhandene Vorgangs-ID stoppt Übernahme ohne Lockwechsel',async()=>{
 const f=await fixture();await f.oldWrite.write({operationId:writeId},f.write);f.takeover();
 const input={slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:{operationId:writeId,input:{...f.write,guest:{...guest,xp:999}}}};
 await assert.rejects(f.adopt.adopt({operationId:adoptId},input),/widersprüchlich/);assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
});
test('Konkurrierende Übernahmen und Wiederverwendung einer ID sind fail-closed',async()=>{
 const f=await fixture();f.takeover();const input={slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:null};
 const result=await Promise.allSettled([f.adopt.adopt({operationId:adoptId},input),f.adopt.adopt({operationId:'e'.repeat(32)},input)]);
 assert.equal(result.filter(x=>x.status==='fulfilled').length,1);assert.equal(result.filter(x=>x.status==='rejected').length,1);
 await assert.rejects(f.adopt.adopt({operationId:adoptId},{...input,slot:1}),/anders verwendet|Slotsperre/);
});
test('Nicht erwähnter Gastfortschritt verhindert Sperrübernahme atomar',async()=>{
 const f=await fixture();await f.oldWrite.write({operationId:writeId},f.write);f.takeover();
 const before=f.get();await assert.rejects(f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:null}),/nicht bestätigt/);
 assert.deepEqual(f.get(),before);
});
test('Nach einem bestätigten alten Write verhindert weiterer Fortschritt die Übernahme',async()=>{
 const f=await fixture(),first=await f.oldWrite.write({operationId:writeId},f.write);
 await f.oldWrite.write({operationId:'e'.repeat(32)},{...f.write,expectedDigest:first.digest,guest:{...guest,xp:9}});f.takeover();
 const before=f.get();await assert.rejects(f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',expectedDigest:f.initial,pending:{operationId:writeId,input:f.write}}),/nicht bestätigt/);
 assert.deepEqual(f.get(),before);
});
test('Fehlender oder widersprüchlicher lokaler Hash wird schon vor der Transaktion abgelehnt',async()=>{
 const f=await fixture();f.takeover();const before=f.get();
 await assert.rejects(f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',pending:null}),/ungültig/);
 await assert.rejects(f.adopt.adopt({operationId:adoptId},{slot:0,lockId,fromSession:'S',expectedDigest:'f'.repeat(64),pending:{operationId:writeId,input:f.write}}),/ungültig/);
 assert.deepEqual(f.get(),before);
});
