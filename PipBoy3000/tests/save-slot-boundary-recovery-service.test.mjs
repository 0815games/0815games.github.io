import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
const lockId='a'.repeat(32),releaseId='b'.repeat(32),recoveryId='c'.repeat(32),newLock='d'.repeat(32);
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,inventory:[{id:'med',count:1}],_session:'S'};
function fixture(){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),drop=false;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const deps=session=>({verifyIdentity:async()=>({uid:'alice',session}),transact}),admission=createSaveSlotAdmissionService(deps('S')),
  newAdmission=createSaveSlotAdmissionService(deps('T')),release=createSaveSlotReleaseService(deps('S')),
  newRelease=createSaveSlotReleaseService(deps('T')),recovery=createSaveSlotBoundaryRecoveryService(deps('T'));
 const expectedDigest=fingerprintSlotSnapshot(home),entry={kind:'acquire',slot:0,lockId,fromSession:'S',expectedDigest,oldOperationId:lockId},
  exit={kind:'release',slot:0,lockId,fromSession:'S',expectedDigest,oldOperationId:releaseId};
 return {admission,newAdmission,release,newRelease,recovery,entry,exit,expectedDigest,transact,get:()=>structuredClone(root),
  session:id=>{root.sessions.alice.id=id;},drop:v=>drop=v};
}
test('Nicht ausgeführter Eintritt wird nach Sitzungswechsel dauerhaft geschlossen',async()=>{
 const f=fixture();f.session('T');const r=await f.recovery.recover({operationId:recoveryId},f.entry);
 assert.equal(r.status,'cancelled');assert.equal(f.get().coopSaveLocks,undefined);
 f.session('S');await assert.rejects(f.admission.acquire({operationId:lockId},{slot:0,expectedDigest:f.expectedDigest}),/geschlossen/);
});
test('Bereits bestätigter Eintritt wird an neue Sitzung gebunden',async()=>{
 const f=fixture();await f.admission.acquire({operationId:lockId},{slot:0,expectedDigest:f.expectedDigest});f.session('T');
 assert.equal((await f.recovery.recover({operationId:recoveryId},f.entry)).status,'active');
 assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
});
test('Nicht ausgeführte Freigabe wird geschlossen und alte Sperre an neue Sitzung übergeben',async()=>{
 const f=fixture();await f.admission.acquire({operationId:lockId},{slot:0,expectedDigest:f.expectedDigest});f.session('T');
 assert.equal((await f.recovery.recover({operationId:recoveryId},f.exit)).status,'active');
 assert.equal(f.get().coopSaveLocks.alice[0].session,'T');f.session('S');
 await assert.rejects(f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:f.expectedDigest}),/geschlossen/);
 f.session('T');assert.equal((await f.newRelease.release({operationId:'e'.repeat(32)},{slot:0,lockId,expectedDigest:f.expectedDigest})).status,'released');
});
test('Bereits ausgeführte Freigabe liefert nur historischen Beleg und lässt spätere Sperre unangetastet',async()=>{
 const f=fixture();await f.admission.acquire({operationId:lockId},{slot:0,expectedDigest:f.expectedDigest});
 await f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:f.expectedDigest});f.session('T');
 await f.newAdmission.acquire({operationId:newLock},{slot:0,expectedDigest:f.expectedDigest});
 assert.equal((await f.recovery.recover({operationId:recoveryId},f.exit)).status,'released');
 assert.equal(f.get().coopSaveLocks.alice[0].operationId,newLock);
});
test('Verlorene Recoveryantwort wird mit derselben ID wiederholt ohne zweite Mutation',async()=>{
 const f=fixture();f.session('T');f.drop(true);await assert.rejects(f.recovery.recover({operationId:recoveryId},f.entry),/verloren/);f.drop(false);
 assert.equal((await f.recovery.recover({operationId:recoveryId},f.entry)).status,'cancelled');
 await assert.rejects(f.recovery.recover({operationId:recoveryId},{...f.entry,slot:1}),/anders verwendet/);
});
test('Veränderte Heimat, fremde Sperre und falsche Sitzung blockieren Übernahme',async()=>{
 const f=fixture();await f.admission.acquire({operationId:lockId},{slot:0,expectedDigest:f.expectedDigest});
 await assert.rejects(f.recovery.recover({operationId:recoveryId},f.entry),/Sitzung/);f.session('T');
 await assert.rejects(f.recovery.recover({operationId:recoveryId},{...f.entry,lockId:newLock,oldOperationId:newLock}),/Andere Slotsperre/);
 await f.transact(root=>{root.saves.alice[0].xp=9;return root;});
 await assert.rejects(f.recovery.recover({operationId:recoveryId},f.entry),/geändert/);assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
});
test('Konkurrierende Grenz-Recoveries lassen nur einen neuen Vorgang zu',async()=>{
 const f=fixture();f.session('T');const r=await Promise.allSettled([f.recovery.recover({operationId:recoveryId},f.entry),f.recovery.recover({operationId:'e'.repeat(32)},f.entry)]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(r.filter(x=>x.status==='rejected').length,1);
});
