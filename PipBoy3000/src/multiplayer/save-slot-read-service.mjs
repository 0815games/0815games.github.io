// NUR LABOR. Ein konsistenter Snapshot des gesperrten Slots; die Aussage ist
// nach dem Lesen sofort veraltet und weder ein Lock-Lease noch Freigabebeweis.
// Root-Snapshot, Auth-Adapter und sämtliche Spielpfade sind nicht produktiv.
import {fingerprintSlotSnapshot} from './save-slot-admission-service.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const copy=x=>JSON.parse(JSON.stringify(x));
export function createSaveSlotReadService({verifyIdentity,readSnapshot}){
 if(typeof verifyIdentity!=='function'||typeof readSnapshot!=='function')throw Error('Slotlesedienst unvollständig.');
 return Object.freeze({async read(request,input){
  if(!fields(input,'slot,lockId,expectedDigest')||!Number.isInteger(input.slot)||input.slot<0||input.slot>4||!id(input.lockId)||!hash(input.expectedDigest))throw Error('Slotlesebefehl ungültig.');
  input={slot:input.slot,lockId:input.lockId,expectedDigest:input.expectedDigest};
  const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
  const actor={uid:identity.uid,session:identity.session};
  const root=await readSnapshot();if(!obj(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw Error('Sitzung ungültig.');
  const lock=root.coopSaveLocks?.[actor.uid]?.[input.slot];
  if(!fields(lock,'version,operationId,session,slot,digest')||lock.version!==1||lock.operationId!==input.lockId||lock.slot!==input.slot||lock.session!==actor.session||!hash(lock.digest))throw Error('Slotsperre ungültig.');
  const state=root.coopLockedSaveStateLab?.[`u_${actor.uid}`]?.[`slot_${input.slot}`];
  if(state!=null&&(!fields(state,'lockId,digest,revision')||state.lockId!==input.lockId||!hash(state.digest)||!Number.isSafeInteger(state.revision)||state.revision<1))throw Error('Gast-Saveregister beschädigt.');
  const save=root.saves?.[actor.uid]?.[input.slot],digest=fingerprintSlotSnapshot(save);
  if(digest!==(state?state.digest:lock.digest)||digest!==input.expectedDigest)throw Error('Heimatstand oder Revision geändert.');
  return Object.freeze({slot:input.slot,lockId:input.lockId,digest,save:copy(save)});
 }});
}
