// SERVER-LABOR – NICHT DEPLOYEN. Modelliert idempotente Gastprojektion auf
// einen durch save-slot-admission-service gesperrten Test-Slot. Kein Release,
// keine Produktion, keine gesicherte Charaktergeneration, keine serverseitige
// Fortschrittsvalidierung. Admin-Zugriff umgeht Regeln. Alle vertrauenswürdigen
// Schreiber müssen dieselbe atomare Transaktion und das Journal verwenden.
import {createHash} from 'node:crypto';
import {fingerprintSlotSnapshot} from './save-slot-admission-service.mjs';
import {mergeGuestProgress} from './guest-save.mjs';
import {readLockedSlotSnapshot,writeLockedSlotSnapshot} from './locked-slot-snapshot.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
export function guestSaveCommandFingerprint(input){
 if(!fields(input,'slot,lockId,expectedDigest,guest')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!hash(input.expectedDigest))
  throw Error('Gast-Savebefehl ungültig.');
 const guestDigest=fingerprintSlotSnapshot(input.guest);
 return {fingerprint:createHash('sha256').update(JSON.stringify([input.slot,input.lockId,input.expectedDigest,guestDigest])).digest('hex')};
}
// Konservative Laborgrenze: RTDB entfernt null und leere Strukturen und kann
// dadurch den bestätigten Inhalt ändern. Solche Saves nicht still akzeptieren;
// ein echtes, verlustfreies Schema ist vor Einsatz erforderlich.
function stableForRtdb(value){
 if(value===null)throw Error('Heimatstand nicht verlustfrei in RTDB darstellbar.');
 if(Array.isArray(value)){if(!value.length)throw Error('Heimatstand nicht verlustfrei in RTDB darstellbar.');for(const v of value)stableForRtdb(v);}
 else if(obj(value)){if(!Object.keys(value).length)throw Error('Heimatstand nicht verlustfrei in RTDB darstellbar.');for(const v of Object.values(value))stableForRtdb(v);}
}
function log(root,name,uid){
 if(root[name]==null)root[name]={};if(!obj(root[name]))throw Error('Gastjournal beschädigt.');
 if(root[name][`u_${uid}`]==null)root[name][`u_${uid}`]={};
 if(!obj(root[name][`u_${uid}`]))throw Error('Gastjournal beschädigt.');return root[name][`u_${uid}`];
}
export function createLockedGuestSaveService({verifyIdentity,transact,snapshotMode='raw'}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function'||!['raw','json-v1'].includes(snapshotMode))throw Error('Gast-Savedienst unvollständig.');
 async function operation(request,input,mode){
  const {fingerprint}=guestSaveCommandFingerprint(input),op=request?.operationId;if(!id(op))throw Error('Gast-Savevorgang ungültig.');
  input=copy(input);if(guestSaveCommandFingerprint(input).fingerprint!==fingerprint)throw Error('Gast-Savebefehl verändert.');
  const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
  const actor={uid:identity.uid,session:identity.session};
  let invoked=false,result=null;
  const tx=await transact(root=>{
   invoked=true;result=null;if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
   const lock=root.coopSaveLocks?.[actor.uid]?.[input.slot];
   if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==input.lockId||
      lock.slot!==input.slot||lock.session!==actor.session||!hash(lock.digest))throw Error('Gast-Slotsperre ungültig.');
   const old=root.coopLockedSaveJournalLab?.[`u_${actor.uid}`]?.[`op_${op}`];
   if(old!=null){
    if(!obj(old)||old.session!==actor.session||old.fingerprint!==fingerprint||
       !['committed','cancelled'].includes(old.status)||
       (old.status==='committed'&&(!fields(old,'session,fingerprint,status,digest')||!hash(old.digest)))||
       (old.status==='cancelled'&&!fields(old,'session,fingerprint,status')))throw Error('Gast-Savevorgang anders verwendet.');
    if(mode==='write'&&old.status!=='committed')throw Error('Gast-Savevorgang geschlossen.');
    result=old.status==='committed'?{status:'committed',digest:old.digest}:{status:'cancelled'};return root;
   }
   if(mode==='write'&&root.coopSlotHandoffFencesLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`]!=null)
    throw Error('Gast-Save während Handoff gesperrt.');
   const next=copy(root),journal=log(next,'coopLockedSaveJournalLab',actor.uid);
   if(mode==='resolve'){
    journal[`op_${op}`]={session:actor.session,fingerprint,status:'cancelled'};
    result={status:'cancelled'};return next;
   }
   const currentSnapshot=readLockedSlotSnapshot(root,actor.uid,input.slot,input.lockId),home=currentSnapshot.save,currentDigest=currentSnapshot.digest;
   if(snapshotMode==='raw'&&currentSnapshot.shadow)throw Error('Verlustfreie Sicherung benötigt passenden Speicherdienst.');
   const current=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`];
   if(current!=null&&(!fields(current,'lockId,digest,revision')||current.lockId!==input.lockId||!hash(current.digest)||!Number.isSafeInteger(current.revision)||current.revision<1))
    throw Error('Gast-Saveregister beschädigt.');
   if((current?current.digest:lock.digest)!==currentDigest||input.expectedDigest!==currentDigest)
    throw Error('Heimatstand oder Revision geändert.');
   const projected=mergeGuestProgress(home,input.guest);
   // Im reinen Lauflabor werden Kronkorken nicht übertragen. Nur wenn ein
   // serverseitig abgerechneter Kampfstand (coopCombatProgressLab) exakt diesen
   // neuen Kontostand bestätigt, darf der gesperrte Slot ihn übernehmen.
   const authCaps=root.coopCombatProgressLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`]?.caps;
   const capsAuthorized=Number.isSafeInteger(authCaps)&&authCaps>=(Number.isSafeInteger(home.caps)?home.caps:0)&&projected.caps===authCaps;
   if(!capsAuthorized){
    if(Object.hasOwn(home,'caps'))projected.caps=copy(home.caps);else delete projected.caps;
   }
   if(snapshotMode==='raw')stableForRtdb(projected);const nextDigest=fingerprintSlotSnapshot(projected);
   const revision=(current?.revision||0)+1;if(!Number.isSafeInteger(revision))throw Error('Gast-Saverevision erschöpft.');
   if(snapshotMode==='raw')next.saves[actor.uid][input.slot]=projected;
   else writeLockedSlotSnapshot(next,actor.uid,input.slot,input.lockId,currentSnapshot.baseDigest,projected,nextDigest);
   log(next,'coopLockedSaveStateLab',actor.uid)[`slot_${input.slot}`]={lockId:input.lockId,digest:nextDigest,revision};
   journal[`op_${op}`]={session:actor.session,fingerprint,status:'committed',digest:nextDigest};
   result={status:'committed',digest:nextDigest};return next;
  });
  if(!invoked||!result||tx?.committed!==true)throw Error('Gast-Saveabschluss nicht bestätigt.');return Object.freeze({...result});
 }
 return Object.freeze({write:(request,input)=>operation(request,input,'write'),resolve:(request,input)=>operation(request,input,'resolve')});
}
