// SERVER-LABOR – NICHT DEPLOYEN: modelliert ausschließlich die Aufnahme einer
// bestehenden Heimat in eine serverseitige Sperre. Kein Write-/Freigabe-/
// Recoverydienst, keine Produktionsauth, kein Rollout und keine sichere
// Spielintegration. Ein Admin-SDK umgeht die Firebase-Regeln; deshalb darf nur
// eine vertrauenswürdige Autorität die Transaktion ausführen. Bis ein sicherer
// Freigabedienst existiert, kann ein gesetzter Lock nicht aufgehoben werden.
import {createHash} from 'node:crypto';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const container=x=>x!==null&&typeof x==='object';
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const digest=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const slot=x=>Number.isInteger(x)&&x>=0&&x<=4;
const copy=x=>JSON.parse(JSON.stringify(x));
const exact=(x,fields)=>object(x)&&Object.keys(x).sort().join(',')===fields.split(',').sort().join(',');
function canonical(value,depth=0,stats={nodes:0}){
 if(++stats.nodes>100000||depth>64)throw Error('Heimatstand zu komplex.');
 if(value===null||typeof value==='boolean'||typeof value==='string')return JSON.stringify(value);
 if(typeof value==='number'&&Number.isFinite(value))return JSON.stringify(value);
 if(Array.isArray(value))return '['+value.map(item=>canonical(item,depth+1,stats)).join(',')+']';
 if(!object(value)||![Object.prototype,null].includes(Object.getPrototypeOf(value)))throw Error('Heimatstand ungültig.');
 return '{'+Object.keys(value).sort().map(k=>{
  if(!k||/[.#$\[\]\x00-\x1f\x7f]/.test(k)||['__proto__','constructor','prototype'].includes(k))throw Error('Heimatschlüssel ungültig.');
  return JSON.stringify(k)+':'+canonical(value[k],depth+1,stats);
 }).join(',')+'}';
}
export function fingerprintSlotSnapshot(save){
 if(!object(save)||typeof save.playerName!=='string'||!save.playerName||save.playerName.length>80||save._deleted===true||save.isGameOver===true)
  throw Error('Heimatcharakter ungültig.');
 const json=canonical(save);if(Buffer.byteLength(json,'utf8')>1024*1024)throw Error('Heimatstand zu groß.');
 return createHash('sha256').update(json).digest('hex');
}
function actor(identity){
 if(!object(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität nicht bestätigt.');
 return {uid:identity.uid,session:identity.session};
}
function ensureMap(root,name,account){
 if(root[name]==null)root[name]={};if(!object(root[name]))throw Error('Speicherregister beschädigt.');
 if(root[name][account]==null)root[name][account]={};if(!container(root[name][account]))throw Error('Speicherregister beschädigt.');
 return root[name][account];
}
export function createSaveSlotAdmissionService({verifyIdentity,transact}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function')throw Error('Slotsperrdienst unvollständig.');
 return Object.freeze({
  async acquire(request,input){
   if(!exact(input,'slot,expectedDigest')||!slot(input.slot)||!digest(input.expectedDigest)||!id(request?.operationId))throw Error('Slotsperrbefehl ungültig.');
   input={slot:input.slot,expectedDigest:input.expectedDigest};const op=request.operationId,user=actor(await verifyIdentity(request));let invoked=false,confirmed=null;
   const result=await transact(root=>{
    invoked=true;confirmed=null;
    if(!object(root)||root.sessions?.[user.uid]?.id!==user.session)throw Error('Sitzung ungültig.');
    const save=root.saves?.[user.uid]?.[input.slot];
    if(fingerprintSlotSnapshot(save)!==input.expectedDigest||
       (save.saveSlot!==undefined&&save.saveSlot!==input.slot))throw Error('Heimatstand oder Slot geändert.');
    if(root.coopSlotHandoffFencesLab?.[`u_${user.uid}`]?.[`slot_${input.slot}`]!=null)throw Error('Handoff benötigt Wiederherstellung.');
    if(root.coopLockedSaveBlobsLab?.[`u_${user.uid}`]?.[`slot_${input.slot}`]!=null)throw Error('Verlustfreie Sicherung benötigt Wiederherstellung.');
    const existing=root.coopSaveLocks?.[user.uid]?.[input.slot];
    const history=root.coopSaveAdmissionsLab?.[`u_${user.uid}`]?.[`op_${op}`];
    const record={version:1,operationId:op,session:user.session,slot:input.slot,digest:input.expectedDigest};
    if(history!=null){
     if(history.status==='cancelled')throw Error('Slotsperrvorgang geschlossen.');
     if(!exact(history,'version,operationId,session,slot,digest')||Object.keys(record).some(k=>history[k]!==record[k])||
        !exact(existing,'version,operationId,session,slot,digest')||Object.keys(record).some(k=>existing[k]!==record[k]))
      throw Error('Slotsperrvorgang anders verwendet oder nicht mehr aktiv.');
     confirmed=record;return root;
    }
    if(existing!=null)throw Error('Heimatslot bereits gesperrt.');
    if(root.coopLockedSaveStateLab?.[`u_${user.uid}`]?.[`slot_${input.slot}`]!=null)throw Error('Verwaistes Gast-Saveregister benötigt Wiederherstellung.');
    const next=copy(root),locks=ensureMap(next,'coopSaveLocks',user.uid),journal=ensureMap(next,'coopSaveAdmissionsLab',`u_${user.uid}`);
    locks[String(input.slot)]=record;journal[`op_${op}`]=record;confirmed=record;return next;
   });
   if(!invoked||!confirmed||result?.committed!==true)throw Error('Slotsperre nicht bestätigt.');
   return Object.freeze({...confirmed});
  }
 });
}
