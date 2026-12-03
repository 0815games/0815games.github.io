import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:1,sector:{x:1,y:1},player:{x:2,y:2},xp:1,inventory:[{id:'med',count:1}]};
const digest=fingerprintSlotSnapshot(home),lock='a'.repeat(32),op='b'.repeat(32);
function fixture(){let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}};
 return {transact:async fn=>{root=fn(structuredClone(root));return {committed:true};},readSnapshot:async()=>structuredClone(root),get:()=>structuredClone(root)};
}
function gate(){let open,entered;const called=new Promise(r=>entered=r),wait=new Promise(r=>open=r);return {called,open,verifyIdentity:async()=>{entered();await wait;return {uid:'alice',session:'S'};}};}
test('Slotaufnahme verwendet ursprüngliche Werte und Vorgangs-ID auch bei verzögerter Auth',async()=>{
 const f=fixture(),g=gate(),service=createSaveSlotAdmissionService({...f,verifyIdentity:g.verifyIdentity});const request={operationId:lock},input={slot:0,expectedDigest:digest};
 const promise=service.acquire(request,input);await g.called;request.operationId=op;input.slot=1;input.expectedDigest='f'.repeat(64);g.open();const result=await promise;
 assert.equal(result.operationId,lock);assert.equal(result.slot,0);assert.equal(f.get().coopSaveLocks.alice[0].operationId,lock);
});
test('Gastsave kann nach Fingerabdruck nicht heimlich geändert werden',async()=>{
 const f=fixture(),auth=async()=>({uid:'alice',session:'S'});await createSaveSlotAdmissionService({...f,verifyIdentity:auth}).acquire({operationId:lock},{slot:0,expectedDigest:digest});
 const g=gate(),service=createLockedGuestSaveService({...f,verifyIdentity:g.verifyIdentity}),input={slot:0,lockId:lock,expectedDigest:digest,guest:{...structuredClone(home),xp:4}};
 const request={operationId:op},pending=service.write(request,input);await g.called;input.guest.xp=999;input.lockId='c'.repeat(32);request.operationId='d'.repeat(32);g.open();
 const result=await pending;assert.equal(f.get().saves.alice[0].xp,4);assert.ok(f.get().coopLockedSaveJournalLab.u_alice['op_'+op]);
 assert.equal(result.digest,fingerprintSlotSnapshot(f.get().saves.alice[0]));
});
test('Freigabe bezieht sich immer auf geprüfte ID, Slot und Digest',async()=>{
 const f=fixture(),auth=async()=>({uid:'alice',session:'S'});await createSaveSlotAdmissionService({...f,verifyIdentity:auth}).acquire({operationId:lock},{slot:0,expectedDigest:digest});
 const g=gate(),service=createSaveSlotReleaseService({...f,verifyIdentity:g.verifyIdentity}),request={operationId:op},input={slot:0,lockId:lock,expectedDigest:digest};
 const pending=service.release(request,input);await g.called;input.slot=1;input.lockId='f'.repeat(32);request.operationId='d'.repeat(32);g.open();const result=await pending;
 assert.equal(result.lockId,lock);assert.ok(f.get().coopSaveReleasesLab.u_alice['op_'+op]);assert.equal(f.get().coopSaveLocks.alice[0],undefined);
});
test('Gesperrter Slotleser erfasst Argumente vor Auth und gibt keine andere Heimat zurück',async()=>{
 const f=fixture(),auth=async()=>({uid:'alice',session:'S'});await createSaveSlotAdmissionService({...f,verifyIdentity:auth}).acquire({operationId:lock},{slot:0,expectedDigest:digest});
 const g=gate(),service=createSaveSlotReadService({...f,verifyIdentity:g.verifyIdentity}),input={slot:0,lockId:lock,expectedDigest:digest};
 const pending=service.read({},input);await g.called;input.slot=1;input.lockId='f'.repeat(32);g.open();assert.equal((await pending).save.playerName,'Ada');
});
