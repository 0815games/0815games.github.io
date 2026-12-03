// LABOR: verlustfreie Schattenkopie eines GASTGESPERRTEN Slots. Kein Ersatz für
// das reguläre /saves-Schema. Der normale Heimatstand bleibt unverändert;
// Freigabe ist bis zu einem sicheren Migrations-/Handoffprotokoll verboten.
// Transport und atomare Transaktion müssen den JSON-String verlustfrei halten.
import {createHash} from 'node:crypto';
import {fingerprintSlotSnapshot} from './save-slot-admission-service.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
// Nach Überführung sind Marker und Revision zwei unabhängige Sperrbelege.
// Fehlt einer oder widersprechen sie dem historischen Journal, darf kein
// Dienst den Stand als aktuellen gesicherten Slot behandeln.
export function validLockedSlotState(state,lockId){
 return (fields(state,'lockId,digest,revision')||fields(state,'lockId,digest,revision,handoffOperationId')&&id(state.handoffOperationId))&&
  state.lockId===lockId&&hash(state.digest)&&Number.isSafeInteger(state.revision)&&state.revision>=1;
}
function verifyHandoff(root,uid,slot,lockId,rawDigest,blob){
 const account=`u_${uid}`,slotKey=`slot_${slot}`;
 const state=root.coopLockedSaveStateLab?.[account]?.[slotKey],fence=root.coopSlotHandoffFencesLab?.[account]?.[slotKey];
 const handoff=state?.handoffOperationId;
 if(fence==null&&handoff===undefined)return;
 if(!validLockedSlotState(state,lockId)||!id(handoff)||!fields(fence,'lockId,digest,operationId')||
  fence.lockId!==lockId||fence.digest!==rawDigest||fence.digest!==state.digest||fence.operationId!==handoff||blob!=null)
  throw Error('Handoffsicherung widersprüchlich.');
 const record=root.coopSlotPromotionsLab?.[account]?.[`op_${handoff}`];
 const fingerprint=createHash('sha256').update(JSON.stringify([slot,lockId,rawDigest])).digest('hex');
 if(!fields(record,'session,fingerprint,status,lockId,digest')||!key(record.session)||record.fingerprint!==fingerprint||
  record.status!=='compacted'||record.lockId!==lockId||record.digest!==rawDigest)throw Error('Handoffbeleg widersprüchlich.');
}
export function readLockedSlotSnapshot(root,uid,slot,lockId){
 const raw=root.saves?.[uid]?.[slot],blob=root.coopLockedSaveBlobsLab?.[`u_${uid}`]?.[`slot_${slot}`];
 const rawDigest=fingerprintSlotSnapshot(raw);
 verifyHandoff(root,uid,slot,lockId,rawDigest,blob);
 if(blob==null)return {save:raw,digest:rawDigest,shadow:false,baseDigest:rawDigest};
 if(!fields(blob,'lockId,baseDigest,digest,saveJson')||!id(blob.lockId)||blob.lockId!==lockId||!hash(blob.baseDigest)||!hash(blob.digest)||
  blob.baseDigest!==rawDigest||typeof blob.saveJson!=='string'||Buffer.byteLength(blob.saveJson,'utf8')>1024*1024)
  throw Error('Verlustfreie Slotsicherung beschädigt oder Heimat geändert.');
 let save;try{save=JSON.parse(blob.saveJson);}catch{throw Error('Verlustfreie Slotsicherung beschädigt.');}
 if(fingerprintSlotSnapshot(save)!==blob.digest)throw Error('Verlustfreie Slotsicherung beschädigt.');
 return {save,digest:blob.digest,shadow:true,baseDigest:blob.baseDigest};
}
export function writeLockedSlotSnapshot(root,uid,slot,lockId,baseDigest,save,digest){
 if(!id(lockId)||!hash(baseDigest)||!hash(digest)||fingerprintSlotSnapshot(save)!==digest)throw Error('Verlustfreie Slotsicherung ungültig.');
 const saveJson=JSON.stringify(save);if(Buffer.byteLength(saveJson,'utf8')>1024*1024)throw Error('Verlustfreie Slotsicherung zu groß.');
 if(root.coopLockedSaveBlobsLab==null)root.coopLockedSaveBlobsLab={};if(!obj(root.coopLockedSaveBlobsLab))throw Error('Slotregister beschädigt.');
 const account=`u_${uid}`;if(root.coopLockedSaveBlobsLab[account]==null)root.coopLockedSaveBlobsLab[account]={};
 if(!obj(root.coopLockedSaveBlobsLab[account]))throw Error('Slotregister beschädigt.');
 root.coopLockedSaveBlobsLab[account][`slot_${slot}`]={lockId,baseDigest,digest,saveJson};
}
