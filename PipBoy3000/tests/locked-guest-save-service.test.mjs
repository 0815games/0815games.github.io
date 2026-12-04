import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
const lockId='a'.repeat(32),op='b'.repeat(32);
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4,caps:999,inventory:[{id:'loot',count:1}]};
async function fixture(){
 let state={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),drop=false,session='S';
 const transact=fn=>{const p=tail.then(()=>{state=fn(structuredClone(state));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async()=>({uid:'alice',session}),admission=createSaveSlotAdmissionService({verifyIdentity,transact}),service=createLockedGuestSaveService({verifyIdentity,transact});
 const expectedDigest=fingerprintSlotSnapshot(home);await admission.acquire({operationId:lockId},{slot:0,expectedDigest});
 return {service,transact,input:{slot:0,lockId,expectedDigest,guest},get:()=>structuredClone(state),drop:v=>drop=v,session:v=>{session=v;state.sessions.alice.id=v;}};
}
test('Gesperrter Testslot erhält nur Gastfortschritt, Heimatwelt und Kronkorken bleiben erhalten',async()=>{
 const f=await fixture(),result=await f.service.write({operationId:op},f.input),state=f.get(),save=state.saves.alice[0];
 assert.equal(result.digest,fingerprintSlotSnapshot(save));assert.equal(save.worldSeed,101);assert.deepEqual(save.sector,home.sector);
 assert.deepEqual(save.player,home.player);assert.equal(save.xp,4);assert.equal(save.caps,12);assert.deepEqual(save.inventory,guest.inventory);
 assert.equal(state.coopSaveLocks.alice[0].operationId,lockId);assert.equal(state.coopLockedSaveStateLab.u_alice.slot_0.revision,1);
});
test('Antwortverlust, idempotenter Retry und historischer Beleg schreiben nicht doppelt',async()=>{
 const f=await fixture();f.drop(true);await assert.rejects(f.service.write({operationId:op},f.input),/verloren/);f.drop(false);
 const r=await f.service.write({operationId:op},f.input);assert.equal(f.get().coopLockedSaveStateLab.u_alice.slot_0.revision,1);
 const next={...f.input,expectedDigest:r.digest,guest:{...guest,xp:8}};await f.service.write({operationId:'c'.repeat(32)},next);
 assert.deepEqual(await f.service.write({operationId:op},f.input),r);assert.equal(f.get().saves.alice[0].xp,8);
});
test('Abschluss vor verzögertem Write setzt Tombstone und verhindert spätere Projektion',async()=>{
 const f=await fixture();assert.deepEqual(await f.service.resolve({operationId:op},f.input),{status:'cancelled'});
 await assert.rejects(f.service.write({operationId:op},f.input),/geschlossen/);assert.equal(f.get().saves.alice[0].xp,1);
});
test('Zwei konkurrierende Gast-Saves derselben Revision bestätigen nur einen',async()=>{
 const f=await fixture(),r=await Promise.allSettled([f.service.write({operationId:op},f.input),f.service.write({operationId:'c'.repeat(32)},f.input)]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(r.filter(x=>x.status==='rejected').length,1);
});
test('Fremdänderung, falsche Sperre und Sitzungswechsel verhindern Gastwrite',async()=>{
 const f=await fixture();await assert.rejects(f.service.write({operationId:op},{...f.input,lockId:'c'.repeat(32)}),/Slotsperre/);
 await f.transact(root=>{root.saves.alice[0].xp=99;return root;});await assert.rejects(f.service.write({operationId:op},f.input),/geändert/);
 f.session('T');await assert.rejects(f.service.write({operationId:op},f.input),/Slotsperre/);assert.equal(f.get().saves.alice[0].xp,99);
});
test('Verlustbehaftete RTDB-Daten und Charakterwechsel scheitern vor Write',async()=>{
 const f=await fixture();await assert.rejects(f.service.write({operationId:op},{...f.input,guest:{...guest,inventory:[]}}),/verlustfrei/);
 await assert.rejects(f.service.write({operationId:op},{...f.input,guest:{...guest,playerName:'Bob'}}),/Charakter/);
 assert.equal(f.get().saves.alice[0].xp,1);
});
test('Identische Vorgangs-ID mit anderem Inhalt ist gesperrt; Commit kann geklärt werden',async()=>{
 const f=await fixture(),r=await f.service.write({operationId:op},f.input);assert.deepEqual(await f.service.resolve({operationId:op},f.input),r);
 await assert.rejects(f.service.write({operationId:op},{...f.input,guest:{...guest,xp:99}}),/anders verwendet/);
});
test('Serverseitig abgerechnete Kampfkronkorken werden akzeptiert, manipulierte Beträge ignoriert',async()=>{
 const f=await fixture();
 await f.transact(root=>{root.coopCombatProgressLab={u_alice:{slot_0:{generation:'g'.repeat(32),revision:1,xp:4,caps:25,inventoryJson:'[]',maxSlots:10}}};return root;});
 const r1=await f.service.write({operationId:op},{...f.input,guest:{...guest,caps:999}});
 assert.equal(f.get().saves.alice[0].caps,12);
 const r2=await f.service.write({operationId:'d'.repeat(32)},{...f.input,expectedDigest:r1.digest,guest:{...guest,caps:25}});
 assert.equal(r2.digest,fingerprintSlotSnapshot(f.get().saves.alice[0]));
 assert.equal(f.get().saves.alice[0].caps,25);
});
