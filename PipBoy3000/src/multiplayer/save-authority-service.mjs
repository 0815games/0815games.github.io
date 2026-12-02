// SERVER-LABOR: isolierter Speicher in coopSaveLab, KEIN echter Spielstand.
// Nur ein vertrauenswürdiger Server darf den Adapter benutzen. ALLE beteiligten
// Clients müssten künftig über eine einzige atomare Autorität speichern; alte
// Firebase-Direktwrites umgehen dieses Modell. Root-Transaktionen, unbegrenztes
// Journal, Produktionsauth, Charakter-Provisionierung und Datenschutz fehlen.
import {createHash} from 'node:crypto';
const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const id=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const slot=x=>Number.isInteger(x)&&x>=0&&x<=4;
const revision=x=>Number.isSafeInteger(x)&&x>=1;
const copy=x=>JSON.parse(JSON.stringify(x));
const fields=(x,names)=>object(x)&&Object.keys(x).sort().join(',')===names.slice().sort().join(',');
const keysafe=x=>typeof x==='string'&&x.length>0&&x.length<=128&&!/[.#$\[\]/\x00-\x1f\x7f]/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
// Nur endliches JSON ohne leere RTDB-Schlüssel, mit beschränkter Tiefe, Zahl
// und Größe. Keine Behauptung, dass clientgelieferter Fortschritt legitim ist.
function canonical(value,depth=0,stats={nodes:0}) {
 if(++stats.nodes>5000 || depth>24)throw new Error('Speicherstand zu komplex.');
 if(value===null || typeof value==='boolean' || typeof value==='string')return JSON.stringify(value);
 if(typeof value==='number') {if(!Number.isFinite(value))throw new Error('Speicherstand ungültig.');return JSON.stringify(value);}
 if(Array.isArray(value))return '['+value.map(v=>canonical(v,depth+1,stats)).join(',')+']';
 if(!object(value) || ![Object.prototype,null].includes(Object.getPrototypeOf(value)))throw new Error('Speicherstand ungültig.');
 return '{'+Object.keys(value).sort().map(k=>{if(!keysafe(k))throw new Error('Speicherschlüssel ungültig.');return JSON.stringify(k)+':'+canonical(value[k],depth+1,stats);}).join(',')+'}';
}
function values(input){
 if(!fields(input,['slot','generation','revision','save']) || !slot(input.slot) || !id(input.generation) || !revision(input.revision) || !object(input.save))
  throw new Error('Speicherbefehl ungültig.');
 const encoded=canonical(input.save);
 if(Buffer.byteLength(encoded,'utf8')>6000)throw new Error('Speicherstand zu groß.');
 const save=JSON.parse(encoded);
 if(save.saveSlot!==input.slot || typeof save.playerName!=='string' || !save.playerName || save.playerName.length>80 || save.isGameOver===true)
  throw new Error('Speichercharakter ungültig.');
 const digest=createHash('sha256').update(JSON.stringify([input.slot,input.generation,input.revision,save])).digest('hex');
 return {slot:input.slot,generation:input.generation,revision:input.revision,save,encoded,fingerprint:digest};
}
function actorFrom(identity){if(!object(identity)||!key(identity.uid)||!key(identity.session))throw new Error('Identität nicht bestätigt.');return {uid:identity.uid,session:identity.session};}
function rootCheck(root,actor){if(!object(root)||root.sessions?.[actor.uid]?.id!==actor.session)throw new Error('Sitzung ungültig.');}
function entry(root,actor,index){
 const registry=root.coopSaveLab, account=registry?.[`u_${actor.uid}`], found=account?.[`slot_${index}`];
 // JSON als einzelner String: RTDB entfernt sonst null und leere Arrays/Objekte
 // und würde einen bestätigten Stand unbemerkt verändern.
 if(!object(registry)||!object(account)||!fields(found,['generation','revision','saveJson'])||!id(found.generation)||!revision(found.revision)||
    typeof found.saveJson!=='string'||Buffer.byteLength(found.saveJson,'utf8')>6000)throw new Error('Speicherregister ungültig.');
 let save;try {save=JSON.parse(found.saveJson);}catch{throw new Error('Speicherregister ungültig.');}
 const parsed=values({slot:index,generation:found.generation,revision:found.revision,save});
 if(parsed.encoded!==found.saveJson)throw new Error('Speicherregister ungültig.');
 return {generation:found.generation,revision:found.revision,save:parsed.save};
}
function journal(root,uid,operationId){
 const log=root.coopSaveJournalLab;
 if(log!=null && !object(log))throw new Error('Speicherjournal ungültig.');
 const account=log?.[`u_${uid}`];if(account!=null && !object(account))throw new Error('Speicherjournal ungültig.');
 return account?.[`op_${operationId}`];
}
function outcome(previous,value){
 if(!object(previous)||!key(previous.session)||previous.fingerprint!==value.fingerprint)throw new Error('Speichervorgang anders verwendet.');
 if(previous.status==='cancelled' && fields(previous,['session','fingerprint','status']))return {status:'cancelled'};
 if(previous.status==='committed' && fields(previous,['session','fingerprint','status','generation','revision']) &&
    previous.generation===value.generation && value.revision<Number.MAX_SAFE_INTEGER && previous.revision===value.revision+1)return {status:'committed',generation:previous.generation,revision:previous.revision};
 throw new Error('Speicherjournal ungültig.');
}
function append(root,uid,operationId,value){
 const next=copy(root);if(next.coopSaveJournalLab==null)next.coopSaveJournalLab={};
 if(next.coopSaveJournalLab[`u_${uid}`]==null)next.coopSaveJournalLab[`u_${uid}`]={};next.coopSaveJournalLab[`u_${uid}`][`op_${operationId}`]=value;return next;
}
export function createSaveAuthorityService({verifyIdentity,transact,readSnapshot}){
 if([verifyIdentity,transact,readSnapshot].some(f=>typeof f!=='function'))throw new Error('Speicherdienst unvollständig.');
 const actor=async request=>actorFrom(await verifyIdentity(request));
 return Object.freeze({
  async read(request,index){
   if(!slot(index))throw new Error('Speicherplatz ungültig.');const user=await actor(request),root=await readSnapshot();rootCheck(root,user);
   return Object.freeze(entry(root,user,index));
  },
  async write(request,input){
   const value=values(input),operationId=request?.operationId;if(!id(operationId))throw new Error('Speichervorgang ungültig.');
   const user=await actor(request);let invoked=false,confirmed=null;
   const result=await transact(root=>{
    invoked=true;confirmed=null;rootCheck(root,user);const old=journal(root,user.uid,operationId);
    if(old!==undefined){
     const existing=outcome(old,value);if(old.session!==user.session || existing.status!=='committed')throw new Error('Speichervorgang nicht ausführbar.');
     confirmed=existing;return root;
    }
    const current=entry(root,user,value.slot);
    if(current.generation!==value.generation || current.revision!==value.revision || current.save.playerName!==value.save.playerName)
     throw new Error('Veralteter Speicherstand oder Charaktergeneration.');
    if(current.revision===Number.MAX_SAFE_INTEGER)throw new Error('Speichergeneration erschöpft.');
    const nextRevision=current.revision+1;
    const next=append(root,user.uid,operationId,{session:user.session,fingerprint:value.fingerprint,status:'committed',generation:value.generation,revision:nextRevision});
    next.coopSaveLab[`u_${user.uid}`][`slot_${value.slot}`]={generation:value.generation,revision:nextRevision,saveJson:value.encoded};
    confirmed={status:'committed',generation:value.generation,revision:nextRevision};return next;
   });
   if(!invoked||!confirmed||result?.committed!==true)throw new Error('Speicherung nicht bestätigt.');return Object.freeze(confirmed);
  },
  async inspect(request,input){
   const value=values(input),operationId=request?.operationId;if(!id(operationId))throw new Error('Speichervorgang ungültig.');
   const user=await actor(request),root=await readSnapshot();rootCheck(root,user);const old=journal(root,user.uid,operationId);
   return Object.freeze(old===undefined?{status:'unknown'}:outcome(old,value));
  },
  async resolve(request,input){
   const value=values(input),operationId=request?.operationId;if(!id(operationId))throw new Error('Speichervorgang ungültig.');
   const user=await actor(request);let invoked=false,confirmed=null;
   const result=await transact(root=>{
    invoked=true;confirmed=null;rootCheck(root,user);const old=journal(root,user.uid,operationId);
    if(old!==undefined){confirmed=outcome(old,value);return root;}
    const next=append(root,user.uid,operationId,{session:user.session,fingerprint:value.fingerprint,status:'cancelled'});
    confirmed={status:'cancelled'};return next;
   });
   if(!invoked||!confirmed||result?.committed!==true)throw new Error('Speicherklärung nicht bestätigt.');return Object.freeze(confirmed);
  }
 });
}
