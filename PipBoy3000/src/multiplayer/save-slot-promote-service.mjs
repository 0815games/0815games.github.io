// EMULATOR-LABOR, NICHT DEPLOYEN. Verschiebt einen konservativ für RTDB geprüften Schattenstand in den regulären Testslot, OHNE die Slotsperre
// freizugeben. Ein eigener Handoffmarker blockiert weiter jede Freigabe.
// Kein Produktions-Backend, kein Auth-/Regel-Rollout und keine Lösung für
// null/leere Strukturen, Surrogate oder den lokalen/geräteübergreifenden Handoff.
import {createHash} from 'node:crypto';
import {readLockedSlotSnapshot,validLockedSlotState} from './locked-slot-snapshot.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
// RTDB kann null/Leercontainer entfernen und numerische Objekte als Arrays
// zurückgeben; der untersuchte SDK-Pfad veränderte ein großes Surrogatpaar.
// Diese konservative Teilmenge ist kein allgemeiner RTDB-Roundtrip-Beweis.
export function assertPromotableRtdbSnapshot(value){
 const walk=x=>{
  if(x===null||typeof x==='string'&&/[\uD800-\uDFFF]/.test(x))throw Error('Stand nicht sicher in RTDB überführbar.');
  if(Array.isArray(x)){if(!x.length)throw Error('Stand nicht sicher in RTDB überführbar.');for(const item of x)walk(item);}
  else if(obj(x)){const keys=Object.keys(x);if(!keys.length||keys.some(k=>/^\d+$/.test(k)||/[\uD800-\uDFFF/]/.test(k)))throw Error('Stand nicht sicher in RTDB überführbar.');for(const v of Object.values(x))walk(v);}
  else if(!['string','number','boolean'].includes(typeof x)||(typeof x==='number'&&!Number.isFinite(x)))throw Error('Stand nicht sicher in RTDB überführbar.');
 };
 walk(value);
}
function ensure(root,name,uid){if(root[name]==null)root[name]={};if(!obj(root[name]))throw Error('Handoffregister beschädigt.');
 const account=`u_${uid}`;if(root[name][account]==null)root[name][account]={};if(!obj(root[name][account]))throw Error('Handoffregister beschädigt.');return root[name][account];}
export function createSaveSlotPromoteService({verifyIdentity,transact}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function')throw Error('Slot-Handoff unvollständig.');
 return Object.freeze({async promote(request,input){
  if(!fields(input,'slot,lockId,expectedDigest')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!hash(input.expectedDigest)||!id(request?.operationId))throw Error('Slot-Handoff ungültig.');
  const data={slot:input.slot,lockId:input.lockId,expectedDigest:input.expectedDigest},op=request.operationId,
   fingerprint=createHash('sha256').update(JSON.stringify([data.slot,data.lockId,data.expectedDigest])).digest('hex');
  const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
  const actor={uid:identity.uid,session:identity.session};let invoked=false,result=null;
  const tx=await transact(root=>{
   invoked=true;result=null;if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
   const old=root.coopSlotPromotionsLab?.[`u_${actor.uid}`]?.[`op_${op}`];
   if(old!=null){
    if(old.status==='cancelled')throw Error('Handoffvorgang geschlossen.');
    if(!fields(old,'session,fingerprint,status,lockId,digest')||old.session!==actor.session||old.fingerprint!==fingerprint||old.status!=='compacted'||old.lockId!==data.lockId||old.digest!==data.expectedDigest)
     throw Error('Handoffvorgang anders verwendet.');
    // Historischer Beleg: niemals als Nachweis eines aktuellen Locks nutzen.
    result={status:'compacted',lockId:old.lockId,digest:old.digest};return root;
   }
   const lock=root.coopSaveLocks?.[actor.uid]?.[data.slot];
   if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==data.lockId||lock.session!==actor.session||lock.slot!==data.slot||!hash(lock.digest))
    throw Error('Slotsperre ungültig.');
   const state=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`];
   if(!fields(state,'lockId,digest,revision')||state.lockId!==data.lockId||state.digest!==data.expectedDigest||!Number.isSafeInteger(state.revision)||state.revision<1)
    throw Error('Gast-Saveregister ungültig.');
   if(root.coopSlotHandoffFencesLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`]!=null)throw Error('Handoff bereits in Vorbereitung.');
   const snapshot=readLockedSlotSnapshot(root,actor.uid,data.slot,data.lockId);
   if(!snapshot.shadow||snapshot.digest!==data.expectedDigest)throw Error('Schattenstand nicht bestätigt.');
   assertPromotableRtdbSnapshot(snapshot.save);
   const next=copy(root);next.saves[actor.uid][data.slot]=copy(snapshot.save);
   delete next.coopLockedSaveBlobsLab[`u_${actor.uid}`][`slot_${data.slot}`];
   ensure(next,'coopSlotHandoffFencesLab',actor.uid)[`slot_${data.slot}`]={lockId:data.lockId,digest:data.expectedDigest,operationId:op};
   next.coopLockedSaveStateLab[`u_${actor.uid}`][`slot_${data.slot}`].handoffOperationId=op;
   ensure(next,'coopSlotPromotionsLab',actor.uid)[`op_${op}`]={session:actor.session,fingerprint,status:'compacted',lockId:data.lockId,digest:data.expectedDigest};
   result={status:'compacted',lockId:data.lockId,digest:data.expectedDigest};return next;
  });
  if(!invoked||!result||tx?.committed!==true)throw Error('Handoff nicht bestätigt.');return Object.freeze(result);
 },async resolve(request,input){
  if(!fields(input,'slot,lockId,expectedDigest')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!hash(input.expectedDigest)||!id(request?.operationId))throw Error('Slot-Handoff ungültig.');
  const data={slot:input.slot,lockId:input.lockId,expectedDigest:input.expectedDigest},op=request.operationId,
   fingerprint=createHash('sha256').update(JSON.stringify([data.slot,data.lockId,data.expectedDigest])).digest('hex');
  const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
  const actor={uid:identity.uid,session:identity.session};let invoked=false,result=null;
  const tx=await transact(root=>{
   invoked=true;result=null;if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
   const lock=root.coopSaveLocks?.[actor.uid]?.[data.slot],state=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`];
   if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==data.lockId||lock.session!==actor.session||lock.slot!==data.slot||!hash(lock.digest)||
    !validLockedSlotState(state,data.lockId)||state.digest!==data.expectedDigest||
    readLockedSlotSnapshot(root,actor.uid,data.slot,data.lockId).digest!==data.expectedDigest)throw Error('Slotsicherung nicht bestätigt.');
   const old=root.coopSlotPromotionsLab?.[`u_${actor.uid}`]?.[`op_${op}`],fence=root.coopSlotHandoffFencesLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`];
   if(old!=null){
    if(!fields(old,'session,fingerprint,status,lockId,digest')||old.session!==actor.session||old.fingerprint!==fingerprint||old.lockId!==data.lockId||old.digest!==data.expectedDigest||!['compacted','cancelled'].includes(old.status))throw Error('Handoffbeleg widersprüchlich.');
    if(old.status==='compacted'&&(!fields(fence,'lockId,digest,operationId')||fence.lockId!==data.lockId||fence.digest!==data.expectedDigest||fence.operationId!==op))throw Error('Handoffsperre fehlt.');
    if(old.status==='cancelled'&&fence!=null)throw Error('Handoffbeleg widersprüchlich.');
    result=old.status==='compacted'?{status:'compacted',lockId:data.lockId,digest:data.expectedDigest}:{status:'cancelled'};return root;
   }
   if(fence!=null)throw Error('Handoff bereits in Vorbereitung.');const next=copy(root);
   ensure(next,'coopSlotPromotionsLab',actor.uid)[`op_${op}`]={session:actor.session,fingerprint,status:'cancelled',lockId:data.lockId,digest:data.expectedDigest};
   result={status:'cancelled'};return next;
  });
  if(!invoked||!result||tx?.committed!==true)throw Error('Handoff nicht geklärt.');return Object.freeze(result);
 }});
}
