// SERVER-LABOR – NICHT DEPLOYEN. Atomare serverseitige Slotschließung für
// das Labormodell. Dies beweist NICHT, dass der Gastclient die Heimat wirklich
// installiert hat oder dass alle lokalen Checkpoints bestätigt wurden. Ohne
// vollständige Boot-, Eingabe-, Tab- und Geräteintegration darf dieser Dienst
// nicht produktiv freigeben. Admin-SDK-Zugriffe umgehen Firebase-Regeln.
import {createHash} from 'node:crypto';
import {fingerprintSlotSnapshot} from './save-slot-admission-service.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const container=x=>x!==null&&typeof x==='object';
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
export function createSaveSlotReleaseService({verifyIdentity,transact}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function')throw Error('Slotfreigabedienst unvollständig.');
 return Object.freeze({
  async release(request,input){
   if(!fields(input,'slot,lockId,expectedDigest')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!hash(input.expectedDigest)||!id(request?.operationId))
    throw Error('Slotfreigabe ungültig.');
   input={slot:input.slot,lockId:input.lockId,expectedDigest:input.expectedDigest};const op=request.operationId;
   const fingerprint=createHash('sha256').update(JSON.stringify([input.slot,input.lockId,input.expectedDigest])).digest('hex');
   const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
   const actor={uid:identity.uid,session:identity.session};
   let invoked=false,confirmed=null;
   const tx=await transact(root=>{
    invoked=true;confirmed=null;
    if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
    const old=root.coopSaveReleasesLab?.[`u_${actor.uid}`]?.[`op_${op}`];
    if(old!=null){
     if(old.status==='cancelled')throw Error('Freigabevorgang geschlossen.');
     if(!fields(old,'session,fingerprint,status,lockId,digest')||old.session!==actor.session||old.fingerprint!==fingerprint||
      old.status!=='released'||old.lockId!==input.lockId||old.digest!==input.expectedDigest)throw Error('Freigabevorgang anders verwendet.');
     // Historischer Beleg; darf weder eine spätere Sperre aufheben noch den
     // aktuellen Heimatstand oder dessen weitere Nutzung bestätigen.
     confirmed={status:'released',lockId:old.lockId,digest:old.digest};return root;
    }
    if(root.coopSlotHandoffFencesLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`]!=null)throw Error('Handoff noch nicht freigegeben.');
    if(root.coopLockedSaveBlobsLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`]!=null)
     throw Error('Verlustfreie Sicherung benötigt gesicherten Handoff.');
    const lock=root.coopSaveLocks?.[actor.uid]?.[input.slot];
    if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==input.lockId||
       lock.session!==actor.session||lock.slot!==input.slot||!hash(lock.digest))throw Error('Gast-Slotsperre ungültig.');
    const current=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`];
    if(current!=null&&(!fields(current,'lockId,digest,revision')||current.lockId!==input.lockId||!hash(current.digest)||
       !Number.isSafeInteger(current.revision)||current.revision<1))throw Error('Gast-Saveregister beschädigt.');
    const digest=fingerprintSlotSnapshot(root.saves?.[actor.uid]?.[input.slot]);
    if((current?current.digest:lock.digest)!==digest||input.expectedDigest!==digest)throw Error('Heimatstand oder Revision geändert.');
    const next=copy(root);
    if(next.coopSaveReleasesLab==null)next.coopSaveReleasesLab={};
    if(!obj(next.coopSaveReleasesLab))throw Error('Freigabejournal beschädigt.');
    const account=`u_${actor.uid}`;
    if(next.coopSaveReleasesLab[account]==null)next.coopSaveReleasesLab[account]={};
    if(!obj(next.coopSaveReleasesLab[account]))throw Error('Freigabejournal beschädigt.');
    next.coopSaveReleasesLab[account][`op_${op}`]={session:actor.session,fingerprint,status:'released',lockId:input.lockId,digest};
    delete next.coopSaveLocks[actor.uid][input.slot];
    const states=next.coopLockedSaveStateLab?.[account];
    if(states!=null){if(!container(states))throw Error('Gast-Saveregister beschädigt.');delete states[`slot_${input.slot}`];}
    confirmed={status:'released',lockId:input.lockId,digest};return next;
   });
   if(!invoked||!confirmed||tx?.committed!==true)throw Error('Slotfreigabe nicht bestätigt.');return Object.freeze({...confirmed});
  }
 });
}
