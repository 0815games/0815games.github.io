import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fingerprintSlotSnapshot,createSaveSlotAdmissionService} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,inventory:[{id:'med',count:1}]},id='a'.repeat(32);
async function fixture(){
 let root={sessions:{alice:{id:'S'},bob:{id:'B'}},saves:{alice:{0:structuredClone(home)}}};
 const transact=async fn=>{root=fn(structuredClone(root));return {committed:true};},verifyIdentity=async req=>({uid:req.uid,session:req.session});
 const admission=createSaveSlotAdmissionService({verifyIdentity,transact}),reader=createSaveSlotReadService({verifyIdentity,readSnapshot:async()=>structuredClone(root)}),digest=fingerprintSlotSnapshot(home);
 await admission.acquire({uid:'alice',session:'S',operationId:id},{slot:0,expectedDigest:digest});
 return {reader,input:{slot:0,lockId:id,expectedDigest:digest},mutate:fn=>{fn(root);},get:()=>structuredClone(root)};
}
test('Leser liefert Kopie nur bei passendem Account, Sitzung, Lock und Digest',async()=>{
 const f=await fixture(),r=await f.reader.read({uid:'alice',session:'S'},f.input);r.save.xp=99;assert.equal(f.get().saves.alice[0].xp,1);
 await assert.rejects(f.reader.read({uid:'bob',session:'B'},f.input),/Slotsperre/);
 await assert.rejects(f.reader.read({uid:'alice',session:'wrong'},f.input),/Sitzung/);
});
test('Manipulierte Heimat oder beschädigtes Revisionsregister werden zurückgewiesen',async()=>{
 const f=await fixture();f.mutate(root=>{root.saves.alice[0].xp=8;});await assert.rejects(f.reader.read({uid:'alice',session:'S'},f.input),/geändert/);
 const g=await fixture();g.mutate(root=>{root.coopLockedSaveStateLab={u_alice:{slot_0:{lockId:id,digest:g.input.expectedDigest,revision:0}}};});
 await assert.rejects(g.reader.read({uid:'alice',session:'S'},g.input),/beschädigt/);
});
test('Unvollständiger Befehl und Fremdfelder sind nicht gültig',async()=>{
 const f=await fixture();await assert.rejects(f.reader.read({uid:'alice',session:'S'},{...f.input,uid:'bob'}),/ungültig/);
 await assert.rejects(f.reader.read({uid:'alice',session:'S'},{slot:0,lockId:id}),/ungültig/);
});
