// SERVER-LABOR – NICHT DEPLOYEN. Überträgt eine bestehende Test-Slotsperre
// atomar an eine neue Sitzung desselben Accounts. Die Serverauthentisierung,
// Vollständigkeit des lokalen Journals, Recovery beim Eintritt/Freigabe und
// tatsächliche Heimatinstallation bleiben ungelöst. Ein übernommener Lock ist
// kein Nachweis, dass alle lokalen Änderungen übermittelt wurden.
import {createHash} from 'node:crypto';
import {fingerprintSlotSnapshot} from './save-slot-admission-service.mjs';
import {guestSaveCommandFingerprint} from './locked-guest-save-service.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
function accountMap(root,name,uid){
 if(root[name]==null)root[name]={};if(!obj(root[name]))throw Error('Adoptionsjournal beschädigt.');
 const account=`u_${uid}`;if(root[name][account]==null)root[name][account]={};
 if(!obj(root[name][account]))throw Error('Adoptionsjournal beschädigt.');return root[name][account];
}
function validResult(r){return obj(r)&&r.status==='adopted'&&id(r.lockId)&&Number.isInteger(r.slot)&&r.slot>=0&&r.slot<=4&&
 key(r.fromSession)&&key(r.session)&&hash(r.digest)&&['none','committed','cancelled'].includes(r.pendingStatus)&&
 (r.pendingStatus==='committed'?fields(r,'status,lockId,slot,fromSession,session,digest,pendingStatus,pendingDigest')&&hash(r.pendingDigest):
  fields(r,'status,lockId,slot,fromSession,session,digest,pendingStatus'));}
export function createSaveSlotAdoptionService({verifyIdentity,transact}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function')throw Error('Slotübernahme unvollständig.');
 return Object.freeze({
  async adopt(request,input){
   if(!fields(input,'slot,lockId,fromSession,expectedDigest,pending')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||
      !id(input.lockId)||!key(input.fromSession)||!hash(input.expectedDigest)||!id(request?.operationId))throw Error('Slotübernahme ungültig.');
   let pendingFingerprint=null;
   if(input.pending!==null){
    if(!fields(input.pending,'operationId,input')||!id(input.pending.operationId)||input.pending.input?.slot!==input.slot||input.pending.input?.lockId!==input.lockId||input.pending.input?.expectedDigest!==input.expectedDigest)
     throw Error('Offener Gast-Save ungültig.');
    pendingFingerprint=guestSaveCommandFingerprint(input.pending.input).fingerprint;
   }
   const data=copy(input),op=request.operationId;
   const fingerprint=createHash('sha256').update(JSON.stringify([data.slot,data.lockId,data.fromSession,data.expectedDigest,data.pending?.operationId||null,pendingFingerprint])).digest('hex');
   const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session)||identity.session===data.fromSession)throw Error('Neue Sitzung nicht bestätigt.');
   const actor={uid:identity.uid,session:identity.session};
   let invoked=false,confirmed=null;
   const tx=await transact(root=>{
    invoked=true;confirmed=null;
    if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
    const old=root.coopSaveAdoptionsLab?.[`u_${actor.uid}`]?.[`op_${op}`];
    if(old!=null){
     if(!fields(old,'fingerprint,result')||old.fingerprint!==fingerprint||!validResult(old.result)||old.result.session!==actor.session||
      old.result.fromSession!==data.fromSession||old.result.lockId!==data.lockId||old.result.slot!==data.slot)throw Error('Slotübernahme anders verwendet.');
     // Nur historischer Beleg: keine Aussage über einen inzwischen erfolgten
     // weiteren Save, eine Freigabe oder eine andere Sperrgeneration.
     confirmed=copy(old.result);return root;
    }
    const lock=root.coopSaveLocks?.[actor.uid]?.[data.slot];
    if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==data.lockId||
       lock.session!==data.fromSession||lock.slot!==data.slot||!hash(lock.digest))throw Error('Alte Slotsperre ungültig.');
    const state=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${data.slot}`];
    if(state!=null&&(!fields(state,'lockId,digest,revision')||state.lockId!==data.lockId||!hash(state.digest)||
       !Number.isSafeInteger(state.revision)||state.revision<1))throw Error('Gast-Saveregister beschädigt.');
    const digest=fingerprintSlotSnapshot(root.saves?.[actor.uid]?.[data.slot]);
    if(digest!==(state?state.digest:lock.digest))throw Error('Heimatstand oder Revision geändert.');
    const next=copy(root),result={status:'adopted',lockId:data.lockId,slot:data.slot,fromSession:data.fromSession,session:actor.session,digest,pendingStatus:'none'};
    if(data.pending){
     const journal=accountMap(next,'coopLockedSaveJournalLab',actor.uid),pkey=`op_${data.pending.operationId}`,saved=journal[pkey];
     if(saved!=null){
      if(!obj(saved)||saved.session!==data.fromSession||saved.fingerprint!==pendingFingerprint||
       (saved.status==='committed'?(!fields(saved,'session,fingerprint,status,digest')||!hash(saved.digest)):
        (saved.status!=='cancelled'||!fields(saved,'session,fingerprint,status'))))throw Error('Offener Gast-Save widersprüchlich.');
      result.pendingStatus=saved.status;if(saved.status==='committed')result.pendingDigest=saved.digest;
     }else{
      journal[pkey]={session:data.fromSession,fingerprint:pendingFingerprint,status:'cancelled'};result.pendingStatus='cancelled';
     }
    }
    // Der lokale Stand muss atomar zum Ergebnis passen, bevor die Sperre
    // wechselt. Ein historisch bestätigter Write genügt nur, wenn nicht
    // bereits ein anderer Write darauf gefolgt ist.
    if(digest!==(result.pendingStatus==='committed'?result.pendingDigest:data.expectedDigest))
     throw Error('Heimatstand nicht bestätigt.');
    next.coopSaveLocks[actor.uid][data.slot].session=actor.session;
    accountMap(next,'coopSaveAdoptionsLab',actor.uid)[`op_${op}`]={fingerprint,result};
    confirmed=result;return next;
   });
   if(!invoked||!confirmed||tx?.committed!==true)throw Error('Slotübernahme nicht bestätigt.');return Object.freeze(copy(confirmed));
  }
 });
}
