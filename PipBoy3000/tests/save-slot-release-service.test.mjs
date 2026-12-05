import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
const lockId='a'.repeat(32),writeId='b'.repeat(32),releaseId='c'.repeat(32),newLock='d'.repeat(32);
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
async function fixture(){
 let state={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),session='S',drop=false;
 const transact=fn=>{const p=tail.then(()=>{state=fn(structuredClone(state));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async()=>({uid:'alice',session}),deps={verifyIdentity,transact};
 const admission=createSaveSlotAdmissionService(deps),save=createLockedGuestSaveService(deps),release=createSaveSlotReleaseService(deps),initial=fingerprintSlotSnapshot(home);
 await admission.acquire({operationId:lockId},{slot:0,expectedDigest:initial});
 return {admission,save,release,transact,initial,write:{slot:0,lockId,expectedDigest:initial,guest},get:()=>structuredClone(state),drop:v=>drop=v,session:v=>{session=v;state.sessions.alice.id=v;}};
}
test('Bestätigter Heimatstand wird atomar freigegeben; verspäteter Gastwrite ist gesperrt',async()=>{
 const f=await fixture(),written=await f.save.write({operationId:writeId},f.write),input={slot:0,lockId,expectedDigest:written.digest};
 assert.equal((await f.release.release({operationId:releaseId},input)).status,'released');
 const root=f.get();assert.equal(root.saves.alice[0].xp,4);assert.equal(root.saves.alice[0].worldSeed,101);
 assert.equal(root.coopSaveLocks.alice[0],undefined);assert.equal(root.coopLockedSaveStateLab.u_alice.slot_0,undefined);
 await assert.rejects(f.save.write({operationId:'e'.repeat(32)},{...f.write,expectedDigest:written.digest}),/Slotsperre/);
});
test('Verlorene Freigabeantwort wird historisch bestätigt und hebt neue Generation nicht auf',async()=>{
 const f=await fixture(),input={slot:0,lockId,expectedDigest:f.initial};f.drop(true);
 await assert.rejects(f.release.release({operationId:releaseId},input),/verloren/);f.drop(false);
 await f.admission.acquire({operationId:newLock},{slot:0,expectedDigest:f.initial});
 assert.equal((await f.release.release({operationId:releaseId},input)).status,'released');
 assert.equal(f.get().coopSaveLocks.alice[0].operationId,newLock);
 await assert.rejects(f.release.release({operationId:'e'.repeat(32)},input),/Slotsperre/);
});
test('Alter oder fremd veränderter Heimatstand verhindert Freigabe und hält Sperre',async()=>{
 const f=await fixture(),written=await f.save.write({operationId:writeId},f.write);
 await assert.rejects(f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:f.initial}),/geändert/);
 await f.transact(root=>{root.saves.alice[0].xp=99;return root;});
 await assert.rejects(f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:written.digest}),/geändert/);
 assert.ok(f.get().coopSaveLocks.alice[0]);
});
test('Gleichzeitiger Checkpoint und Freigabe sind serialisiert; keine späten Überschreiber',async()=>{
 const f=await fixture(),input={slot:0,lockId,expectedDigest:f.initial};
 const result=await Promise.allSettled([f.release.release({operationId:releaseId},input),f.save.write({operationId:writeId},f.write)]);
 assert.equal(result[0].status,'fulfilled');assert.equal(result[1].status,'rejected');assert.equal(f.get().saves.alice[0].xp,1);
});
test('Checkpoint vor Freigabe macht alte Abschlussrevision ungültig',async()=>{
 const f=await fixture(),input={slot:0,lockId,expectedDigest:f.initial};
 const result=await Promise.allSettled([f.save.write({operationId:writeId},f.write),f.release.release({operationId:releaseId},input)]);
 assert.equal(result[0].status,'fulfilled');assert.equal(result[1].status,'rejected');assert.ok(f.get().coopSaveLocks.alice[0]);
});
test('Neue Sperrgeneration kann nach Freigabe wieder Gastfortschritt sichern',async()=>{
 const f=await fixture(),written=await f.save.write({operationId:writeId},f.write);
 await f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:written.digest});
 await f.admission.acquire({operationId:newLock},{slot:0,expectedDigest:written.digest});
 const next={slot:0,lockId:newLock,expectedDigest:written.digest,guest:{...guest,xp:8}};
 await f.save.write({operationId:'e'.repeat(32)},next);assert.equal(f.get().saves.alice[0].xp,8);
});
test('Verfälschte Belege, fremde Vorgänge und andere Sitzung erlauben keine Freigabe',async()=>{
 const f=await fixture();await assert.rejects(f.release.release({operationId:'invalid'},{slot:0,lockId,expectedDigest:f.initial}),/ungültig/);
 f.session('T');await assert.rejects(f.release.release({operationId:releaseId},{slot:0,lockId,expectedDigest:f.initial}),/Slotsperre/);
 assert.ok(f.get().coopSaveLocks.alice[0]);
});
