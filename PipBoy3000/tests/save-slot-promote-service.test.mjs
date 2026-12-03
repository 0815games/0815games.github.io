import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotPromoteService,assertPromotableRtdbSnapshot} from '../src/multiplayer/save-slot-promote-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,inventory:[{id:'med',count:1}]};
const id='a'.repeat(32),write='b'.repeat(32),op='c'.repeat(32),req=operationId=>({operationId});
async function fixture(guest={...home,xp:4}){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),drop=false;
 const transact=fn=>{const task=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=task.catch(()=>{});return task;};
 const deps={verifyIdentity:async()=>({uid:'alice',session:'S'}),transact,readSnapshot:async()=>structuredClone(root)};
 const admission=createSaveSlotAdmissionService(deps),save=createLockedGuestSaveService({...deps,snapshotMode:'json-v1'}),release=createSaveSlotReleaseService(deps),reader=createSaveSlotReadService(deps),promote=createSaveSlotPromoteService(deps);
 const base=fingerprintSlotSnapshot(home);await admission.acquire(req(id),{slot:0,expectedDigest:base});
 const saved=await save.write(req(write),{slot:0,lockId:id,expectedDigest:base,guest});
 return {admission,save,release,reader,promote,transact,get:()=>structuredClone(root),drop:v=>{drop=v;},input:{slot:0,lockId:id,expectedDigest:saved.digest}};
}
test('Atomare Überführung hält Serverlock und Handoffsperre über regulärem Heimatstand',async()=>{
 const f=await fixture(),result=await f.promote.promote(req(op),f.input),root=f.get();
 assert.equal(result.status,'compacted');assert.equal(root.saves.alice[0].worldSeed,101);assert.equal(root.saves.alice[0].xp,4);
 assert.equal(fingerprintSlotSnapshot(root.saves.alice[0]),f.input.expectedDigest);assert.equal(root.coopLockedSaveBlobsLab.u_alice.slot_0,undefined);
 assert.ok(root.coopSaveLocks.alice[0]);assert.equal(root.coopSlotHandoffFencesLab.u_alice.slot_0.lockId,id);
 assert.equal((await f.reader.read({},f.input)).save.xp,4);await assert.rejects(f.release.release(req('d'.repeat(32)),f.input),/Handoff/);
});
test('Antwortverlust und spätere Wiederholung hinterlassen einen historischen Beleg ohne Doppelwirkung',async()=>{
 const f=await fixture();f.drop(true);await assert.rejects(f.promote.promote(req(op),f.input),/verloren/);f.drop(false);
 const result=await f.promote.promote(req(op),f.input);assert.equal(result.status,'compacted');
 await f.transact(r=>{r.saves.alice[0].xp=99;return r;});const before=f.get();assert.deepEqual(await f.promote.promote(req(op),f.input),result);assert.deepEqual(f.get(),before);
 await assert.rejects(f.promote.promote(req(op),{...f.input,expectedDigest:'f'.repeat(64)}),/anders verwendet/);
});
test('Nicht darstellbare Werte erhalten Schatten und Sperre unverändert',async()=>{
 for(const patch of [{inventory:[]},{equip:{weapon:null}},{buffs:{}},{inventory:[{id:'med',count:1,note:'🧪'}]},{stats:{'0':'eins'}}]){
  const f=await fixture({...home,...patch});const before=f.get();await assert.rejects(f.promote.promote(req(op),f.input),/nicht sicher/);assert.deepEqual(f.get(),before);
 }
 assert.throws(()=>assertPromotableRtdbSnapshot({nested:{'x/y':1}}),/nicht sicher/);
});
test('Checkpoint und Handoff konkurrieren atomar, nie mit veralteter bestätigter Heimat',async()=>{
 for(const compactFirst of [true,false]){
  const f=await fixture(),newSave={...f.input,guest:{...home,xp:9}},promote=()=>f.promote.promote(req(op),f.input),save=()=>f.save.write(req('d'.repeat(32)),newSave);
  const outcomes=await Promise.allSettled(compactFirst?[promote(),save()]:[save(),promote()]);
  assert.equal(outcomes.filter(r=>r.status==='fulfilled').length,1);assert.equal(outcomes.filter(r=>r.status==='rejected').length,1);
  if(compactFirst){assert.equal(f.get().saves.alice[0].xp,4);assert.ok(f.get().coopSlotHandoffFencesLab.u_alice.slot_0);}
  else{assert.equal(f.get().saves.alice[0].xp,1);assert.ok(f.get().coopLockedSaveBlobsLab.u_alice.slot_0);}
 }
});
test('Fremder Slot, Generation, Sitzung und beschädigte Daten werden nicht überführt',async()=>{
 for(const mutate of [r=>{r.sessions.alice.id='T';},r=>{r.coopSaveLocks.alice[0].operationId='f'.repeat(32);},r=>{r.saves.alice[0].xp=99;},r=>{r.coopLockedSaveBlobsLab.u_alice.slot_0.saveJson='kaputt';}]){
  const f=await fixture();await f.transact(r=>{mutate(r);return r;});const before=f.get();await assert.rejects(f.promote.promote(req(op),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Handoffmarker verhindert auch nach fehlerhafter manueller Lockentfernung eine neue Aufnahme',async()=>{
 const f=await fixture();await f.promote.promote(req(op),f.input);await f.transact(r=>{delete r.coopSaveLocks.alice[0];return r;});
 await assert.rejects(f.admission.acquire(req('d'.repeat(32)),{slot:0,expectedDigest:f.input.expectedDigest}),/Wiederherstellung/);
});
test('Abbruch vor Ausführung verhindert eine verspätete Überführung und hält den Schatten',async()=>{
 const f=await fixture({...home,inventory:[]}),before=f.get();assert.deepEqual(await f.promote.resolve(req(op),f.input),{status:'cancelled'});
 await assert.rejects(f.promote.promote(req(op),f.input),/geschlossen/);const after=f.get();assert.deepEqual(after.saves,before.saves);
 assert.ok(after.coopLockedSaveBlobsLab.u_alice.slot_0);assert.ok(after.coopSaveLocks.alice[0]);
});
test('Gleichzeitige Überführung und Abbruch ergeben nur einen dauerhaften Ausgang',async()=>{
 for(const first of [true,false]){
  const f=await fixture(),a=()=>f.promote.promote(req(op),f.input),b=()=>f.promote.resolve(req(op),f.input);
  const result=await Promise.allSettled(first?[a(),b()]:[b(),a()]),resolved=result[first?1:0].value;
  if(first){assert.equal(resolved.status,'compacted');assert.equal(f.get().saves.alice[0].xp,4);}
  else{assert.equal(resolved.status,'cancelled');assert.equal(result[1].status,'rejected');assert.equal(f.get().saves.alice[0].xp,1);}
  assert.ok(f.get().coopSaveLocks.alice[0]);
 }
});
test('Handoffprüfungen lehnen unvollständige Marker, Revisionen und Belege fail-closed ab',async()=>{
 const edits=[
  r=>{delete r.coopSlotHandoffFencesLab.u_alice.slot_0;},
  r=>{delete r.coopLockedSaveStateLab.u_alice.slot_0;},
  r=>{delete r.coopLockedSaveStateLab.u_alice.slot_0.handoffOperationId;},
  r=>{r.coopLockedSaveStateLab.u_alice.slot_0.handoffOperationId='e'.repeat(32);},
  r=>{delete r.coopSlotPromotionsLab.u_alice['op_'+op];},
  r=>{r.coopSlotPromotionsLab.u_alice['op_'+op].status='cancelled';},
  r=>{r.coopSlotHandoffFencesLab.u_alice.slot_0.digest='e'.repeat(64);},
  r=>{r.saves.alice[0].xp=99;},
  r=>{r.coopLockedSaveBlobsLab.u_alice.slot_0={unexpected:true};}
 ];
 for(const edit of edits){
  const f=await fixture();await f.promote.promote(req(op),f.input);await f.transact(r=>{edit(r);return r;});const before=f.get();
  await assert.rejects(f.reader.read({},f.input));await assert.rejects(f.release.release(req('d'.repeat(32)),f.input));
  await assert.rejects(f.promote.resolve(req(op),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Auch bei fehlender Sperre und fehlendem Handoffmarker verhindert die erhaltene Revision eine neue Aufnahme',async()=>{
 const f=await fixture();await f.promote.promote(req(op),f.input);
 await f.transact(r=>{delete r.coopSaveLocks.alice[0];delete r.coopSlotHandoffFencesLab.u_alice.slot_0;return r;});const before=f.get();
 await assert.rejects(f.admission.acquire(req('d'.repeat(32)),{slot:0,expectedDigest:f.input.expectedDigest}),/Wiederherstellung/);assert.deepEqual(f.get(),before);
});
test('Handoffbeleg bleibt nach regulärer Sitzungsübernahme lesbar, aber nicht freigebbar',async()=>{
 const {createSaveSlotAdoptionService}=await import('../src/multiplayer/save-slot-adoption-service.mjs');
 const f=await fixture();await f.promote.promote(req(op),f.input);await f.transact(r=>{r.sessions.alice.id='T';return r;});
 const deps={verifyIdentity:async()=>({uid:'alice',session:'T'}),transact:f.transact,readSnapshot:async()=>f.get()};
 const adopt=createSaveSlotAdoptionService(deps),reader=createSaveSlotReadService(deps),release=createSaveSlotReleaseService(deps);
 await adopt.adopt(req('d'.repeat(32)),{slot:0,lockId:id,fromSession:'S',expectedDigest:f.input.expectedDigest,pending:null});
 assert.equal((await reader.read({},f.input)).digest,f.input.expectedDigest);
 await assert.rejects(release.release(req('e'.repeat(32)),f.input),/Handoff/);
});
test('Defekter Handoffbeleg verhindert Grenz-Recovery in neuer Sitzung ohne Sperrwechsel',async()=>{
 const {createSaveSlotBoundaryRecoveryService}=await import('../src/multiplayer/save-slot-boundary-recovery-service.mjs');
 for(const edit of [r=>{delete r.coopSlotPromotionsLab.u_alice['op_'+op];},r=>{delete r.coopSlotHandoffFencesLab.u_alice.slot_0;},r=>{delete r.coopLockedSaveStateLab.u_alice.slot_0.handoffOperationId;}]){
  const f=await fixture();await f.promote.promote(req(op),f.input);await f.transact(r=>{r.sessions.alice.id='T';edit(r);return r;});const before=f.get();
  const boundary=createSaveSlotBoundaryRecoveryService({verifyIdentity:async()=>({uid:'alice',session:'T'}),transact:f.transact});
  await assert.rejects(boundary.recover(req('d'.repeat(32)),{kind:'promote',slot:0,lockId:id,fromSession:'S',expectedDigest:f.input.expectedDigest,oldOperationId:op}));
  assert.deepEqual(f.get(),before);assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
 }
});
