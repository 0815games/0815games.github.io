// SERVER-LABOR – NICHT DEPLOYEN. Klärt verlorene Eintritts-/Freigabeantworten
// nach Sitzungswechsel. Atomar nur bei vertrauenswürdiger Root-Transaktion und
// dauerhaftem Journal; kein Beweis für Heimatinstallation, vollständig
// übertragenen Fortschritt, Produktionsauth oder sicheres Spiel-Recovery.
import {createHash} from 'node:crypto';
import {readLockedSlotSnapshot} from './locked-slot-snapshot.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function journal(root,name,uid){
 if(root[name]==null)root[name]={};if(!obj(root[name]))throw Error('Recoveryjournal beschädigt.');
 const account=`u_${uid}`;if(root[name][account]==null)root[name][account]={};
 if(!obj(root[name][account]))throw Error('Recoveryjournal beschädigt.');return root[name][account];
}
function validResult(r){return fields(r,'status,kind,slot,lockId,fromSession,session,digest')&&
 ['active','cancelled','released'].includes(r.status)&&['acquire','release','promote'].includes(r.kind)&&
 Number.isInteger(r.slot)&&r.slot>=0&&r.slot<=4&&id(r.lockId)&&key(r.fromSession)&&key(r.session)&&hash(r.digest)&&
 (r.kind==='acquire'?r.status!=='released':r.kind==='promote'?r.status==='active':r.status!=='cancelled');}
export function createSaveSlotBoundaryRecoveryService({verifyIdentity,transact}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function')throw Error('Grenz-Recovery unvollständig.');
 return Object.freeze({
  async recover(request,input){
   if(!fields(input,'kind,slot,lockId,fromSession,expectedDigest,oldOperationId')||!['acquire','release','promote'].includes(input.kind)||
      !Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!key(input.fromSession)||
      !hash(input.expectedDigest)||!id(input.oldOperationId)||!id(request?.operationId)||
      (input.kind==='acquire'&&input.oldOperationId!==input.lockId))throw Error('Grenz-Recovery ungültig.');
   const data=copy(input),op=request.operationId,fp=digest([data.kind,data.slot,data.lockId,data.fromSession,data.expectedDigest,data.oldOperationId]);
   const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session)||identity.session===data.fromSession)throw Error('Neue Sitzung nicht bestätigt.');
   const actor={uid:identity.uid,session:identity.session};
   let invoked=false,confirmed=null;
   const tx=await transact(root=>{
    invoked=true;confirmed=null;if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
    const previous=root.coopBoundaryRecoveriesLab?.[`u_${actor.uid}`]?.[`op_${op}`];
    if(previous!=null){
     if(!fields(previous,'fingerprint,result')||previous.fingerprint!==fp||!validResult(previous.result)||
      previous.result.kind!==data.kind||previous.result.lockId!==data.lockId||previous.result.slot!==data.slot||
      previous.result.fromSession!==data.fromSession||previous.result.session!==actor.session||previous.result.digest!==data.expectedDigest)
      throw Error('Grenz-Recovery anders verwendet.');
     // Ein historischer Beleg beweist keine aktuell freie oder gesperrte Heimat.
     confirmed=copy(previous.result);return root;
    }
    const existingLock=root.coopSaveLocks?.[actor.uid]?.[data.slot];
    const next=copy(root),result={status:'active',kind:data.kind,slot:data.slot,lockId:data.lockId,fromSession:data.fromSession,session:actor.session,digest:data.expectedDigest};
    if(data.kind==='acquire'){
     const admissions=journal(next,'coopSaveAdmissionsLab',actor.uid),record=admissions[`op_${data.oldOperationId}`];
     if(record==null){
      if(existingLock!=null)throw Error('Andere Slotsperre aktiv.');
      admissions[`op_${data.oldOperationId}`]={version:1,status:'cancelled',operationId:data.lockId,session:data.fromSession,slot:data.slot,digest:data.expectedDigest};
      result.status='cancelled';
     }else{
      if(!fields(record,'version,operationId,session,slot,digest')||record.version!==1||record.operationId!==data.lockId||
         record.session!==data.fromSession||record.slot!==data.slot||record.digest!==data.expectedDigest)throw Error('Eintrittsbeleg widersprüchlich.');
      requireLock(root,actor.uid,data);next.coopSaveLocks[actor.uid][data.slot].session=actor.session;
     }
    }else if(data.kind==='promote'){
     requireLock(root,actor.uid,data);
     const promotions=journal(next,'coopSlotPromotionsLab',actor.uid),record=promotions[`op_${data.oldOperationId}`],promoteFp=digest([data.slot,data.lockId,data.expectedDigest]);
     const fence=root.coopSlotHandoffFencesLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`];
     if(record==null){
      if(fence!=null)throw Error('Handoffbeleg widersprüchlich.');
      promotions[`op_${data.oldOperationId}`]={session:data.fromSession,fingerprint:promoteFp,status:'cancelled',lockId:data.lockId,digest:data.expectedDigest};
     }else{
      if(!fields(record,'session,fingerprint,status,lockId,digest')||record.session!==data.fromSession||record.fingerprint!==promoteFp||
       !['compacted','cancelled'].includes(record.status)||record.lockId!==data.lockId||record.digest!==data.expectedDigest||
       (record.status==='compacted'?(!fields(fence,'lockId,digest,operationId')||fence.lockId!==data.lockId||fence.digest!==data.expectedDigest||fence.operationId!==data.oldOperationId):fence!=null))
       throw Error('Handoffbeleg widersprüchlich.');
     }
     next.coopSaveLocks[actor.uid][data.slot].session=actor.session;
    }else{
     const releases=journal(next,'coopSaveReleasesLab',actor.uid),record=releases[`op_${data.oldOperationId}`],releaseFp=digest([data.slot,data.lockId,data.expectedDigest]);
     if(record!=null){
      if(!fields(record,'session,fingerprint,status,lockId,digest')||record.session!==data.fromSession||record.fingerprint!==releaseFp||
         record.status!=='released'||record.lockId!==data.lockId||record.digest!==data.expectedDigest)throw Error('Freigabebeleg widersprüchlich.');
      // Lock kann inzwischen eine andere Generation betreffen: niemals anfassen.
      result.status='released';
     }else{
      requireLock(root,actor.uid,data);
      releases[`op_${data.oldOperationId}`]={session:data.fromSession,fingerprint:releaseFp,status:'cancelled',lockId:data.lockId,digest:data.expectedDigest};
      next.coopSaveLocks[actor.uid][data.slot].session=actor.session;
     }
    }
    journal(next,'coopBoundaryRecoveriesLab',actor.uid)[`op_${op}`]={fingerprint:fp,result};confirmed=result;return next;
   });
   if(!invoked||!confirmed||tx?.committed!==true)throw Error('Grenz-Recovery nicht bestätigt.');return Object.freeze(copy(confirmed));
  }
 });
}
function requireLock(root,uid,data){
 const lock=root.coopSaveLocks?.[uid]?.[data.slot];
 if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==data.lockId||lock.session!==data.fromSession||lock.slot!==data.slot||!hash(lock.digest))
  throw Error('Alte Slotsperre ungültig.');
 const state=root.coopLockedSaveStateLab?.[`u_${uid}`]?.[`slot_${data.slot}`];
 if(state!=null&&(!fields(state,'lockId,digest,revision')||state.lockId!==data.lockId||!hash(state.digest)||!Number.isSafeInteger(state.revision)||state.revision<1))
  throw Error('Gast-Saveregister beschädigt.');
 const actual=readLockedSlotSnapshot(root,uid,data.slot,data.lockId).digest;
 if(actual!==(state?state.digest:lock.digest)||actual!==data.expectedDigest)throw Error('Heimatstand oder Revision geändert.');
}
