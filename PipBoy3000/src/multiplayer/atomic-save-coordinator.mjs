// LABOR: lokale Revisionsmarke UND vollständiger Save-Vorgang werden in
// EINER IndexedDB-Transaktion festgehalten. Kein Spielfeature: echte Firebase-
// Saves und alte Clients umgehen das Modell; IndexedDB kann geräumt werden.
// Backend muss den Vorgang atomar ausführen oder durch resolve dauerhaft
// schließen; ein HTTP-Fehler oder Timeout beweist keinen Abbruch.
import {validLabSaveInput,validLabSaveResult} from './save-operation-outbox.mjs';
const DATABASE='pipboy-coop-atomic-save-v1',STORE='state',KEY='origin';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const tag=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>object(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const clone=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validEntry(e){
 const resolved=object(e)&&Object.hasOwn(e,'resolution');
 return fields(e,'account,sessionTag,operationId,input'+(resolved?',resolution':''))&&key(e.account)&&tag(e.sessionTag)&&id(e.operationId)&&
  validLabSaveInput(e.input)&&(!resolved||(fields(e.resolution,'sessionTag,result')&&tag(e.resolution.sessionTag)&&validLabSaveResult(e.resolution.result,e.input)));
}
function validGuest(g){
 return fields(g,'account,token,slot,character,generation')&&key(g.account)&&id(g.token)&&
  Number.isInteger(g.slot)&&g.slot>=0&&g.slot<=4&&typeof g.character==='string'&&g.character.length>0&&g.character.length<=80&&id(g.generation);
}
function validRoot(r){
 return fields(r,'key,version,epoch,pending,guest')&&r.key===KEY&&r.version===2&&Number.isSafeInteger(r.epoch)&&r.epoch>=0&&
  (r.pending===null||validEntry(r.pending))&&(r.guest===null||validGuest(r.guest));
}
function migrateRoot(r){
 if(fields(r,'key,version,epoch,pending')&&r.version===1) return {...r,version:2,guest:null};
 return r;
}
function guestAllowed(root,account,token){
 return root.guest===null ? token===undefined : validGuest(root.guest)&&root.guest.account===account&&root.guest.token===token;
}
// Jedes read-modify-write geschieht in EINER readwrite-Transaktion. Die
// atomare Ablage ist originweit (konservativ über alle Accounts/Slots).
export function createIndexedAtomicSaveStore(indexedDB){
 if(!indexedDB||typeof indexedDB.open!=='function')throw new Error('IndexedDB fehlt.');
 const open=()=>new Promise((resolve,reject)=>{
  let done=false;const request=indexedDB.open(DATABASE,1);
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE,{keyPath:'key'});};
  request.onerror=()=>{if(!done){done=true;reject(request.error||Error('IndexedDB nicht verfügbar.'));}};
  request.onblocked=()=>{if(!done){done=true;reject(Error('IndexedDB blockiert.'));}};
  request.onsuccess=()=>{if(done){request.result.close();return;}done=true;resolve(request.result);};
 });
 async function change(update){
  const db=await open();try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE);let result,error;
   tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(error||tx.error||Error('IndexedDB abgebrochen.'));tx.onerror=()=>{};
   const get=store.get(KEY);get.onsuccess=()=>{
    try{
     const root=migrateRoot(get.result??{key:KEY,version:2,epoch:0,pending:null,guest:null});
     if(!validRoot(root))throw Error('Lokales Savejournal beschädigt.');
     const next=update(clone(root));if(!validRoot(next))throw Error('Lokales Savejournal ungültig.');
     result=clone(next);store.put(next);
    }catch(e){error=e;tx.abort();}
   };
  });}finally{db.close();}
 }
 return Object.freeze({
  read:()=>change(root=>root),
  prepare:(epoch,entry,guestToken)=>change(root=>{
   if(!Number.isSafeInteger(epoch)||root.epoch!==epoch||root.pending!==null||root.epoch===Number.MAX_SAFE_INTEGER||!validEntry(entry)||entry.resolution||!guestAllowed(root,entry.account,guestToken)||
    (root.guest&&(root.guest.slot!==entry.input.slot||root.guest.generation!==entry.input.generation||root.guest.character!==entry.input.save.playerName)))
    throw Error('Lokaler Savezustand geändert oder gesperrt.');
   root.epoch++;root.pending=clone(entry);return root;
  }),
  beginGuest:(epoch,guest)=>change(root=>{
   if(!validGuest(guest)||root.epoch!==epoch||root.pending||root.guest||root.epoch===Number.MAX_SAFE_INTEGER)
    throw Error('Gastmarker nicht vormerkbar.');
   root.epoch++;root.guest=clone(guest);return root;
  }),
  endGuest:(epoch,guest)=>change(root=>{
   if(!validGuest(guest)||root.epoch!==epoch||root.pending||!eq(root.guest,guest)||root.epoch===Number.MAX_SAFE_INTEGER)
    throw Error('Gastmarker nicht quittierbar.');
   root.epoch++;root.guest=null;return root;
  }),
  settle:(expected,resolution)=>change(root=>{
   if(!validEntry(expected)||!fields(resolution,'sessionTag,result')||!tag(resolution.sessionTag)||!validLabSaveResult(resolution.result,expected.input))
    throw Error('Saveabschluss ungültig.');
   const next={...clone(expected),resolution:clone(resolution)};
   if(eq(root.pending,next))return root;
   if(!eq(root.pending,expected))throw Error('Savevorgang geändert.');
   if(expected.resolution&&!eq(expected.resolution.result,resolution.result))throw Error('Saveabschluss widersprüchlich.');
   root.pending=next;return root;
  }),
  consume:expected=>change(root=>{
   if(!validEntry(expected)||!expected.resolution||!eq(root.pending,expected))throw Error('Saveabschluss nicht quittierbar.');
   root.pending=null;return root;
  })
 });
}
export function createAtomicSaveCoordinator({store,getIdentity,readSave,writeSave,resolveSave,guestToken,crypto=globalThis.crypto}){
 if(!store||['read','prepare','settle','consume'].some(k=>typeof store[k]!=='function')||
  [getIdentity,readSave,writeSave,resolveSave].some(f=>typeof f!=='function')||!crypto||typeof crypto.getRandomValues!=='function')
  throw Error('Atomare Savekoordination unvollständig.');
 const tickets=new WeakMap();
 const identity=()=>{const x=getIdentity();if(!object(x)||!key(x.account)||!tag(x.sessionTag))throw Error('Sitzung nicht bestätigt.');return {account:x.account,sessionTag:x.sessionTag};};
 const current=a=>{const b=identity();if(a.account!==b.account||a.sessionTag!==b.sessionTag)throw Error('Sitzung geändert.');};
 const root=async()=>{const r=await store.read();if(!validRoot(r))throw Error('Lokales Savejournal beschädigt.');return r;};
 const entryFor=async a=>{const r=await root();current(a);if(!r.pending||r.pending.account!==a.account)throw Error('Kein passender Savevorgang.');return r.pending;};
 return Object.freeze({
  async load(slot){
   if(!Number.isInteger(slot)||slot<0||slot>4)throw Error('Speicherplatz ungültig.');
   const actor=identity(),before=await root();current(actor);if(before.pending)throw Error('Savevorgang benötigt Klärung.');
   if(!guestAllowed(before,actor.account,guestToken)||(before.guest&&before.guest.slot!==slot))throw Error('Gastaufenthalt benötigt Wiederherstellung.');
   const server=await readSave(slot);current(actor);
   if(!fields(server,'generation,revision,save')||!validLabSaveInput({slot,generation:server.generation,revision:server.revision,save:server.save}))
    throw Error('Serverstand ungültig.');
   if(before.guest&&(server.generation!==before.guest.generation||server.save.playerName!==before.guest.character))throw Error('Gastheimat geändert.');
   const after=await root();current(actor);
   if(after.pending||after.epoch!==before.epoch||!guestAllowed(after,actor.account,guestToken))throw Error('Heimat während Laden geändert.');
   const ticket=Object.freeze({});tickets.set(ticket,{...actor,epoch:after.epoch,slot,generation:server.generation,revision:server.revision,character:server.save.playerName});
   return Object.freeze({ticket,generation:server.generation,revision:server.revision,save:clone(server.save)});
  },
  async begin(ticket,save){
   const actor=identity(),bound=tickets.get(ticket);
   if(!bound||bound.account!==actor.account||bound.sessionTag!==actor.sessionTag)throw Error('Heimatticket ungültig.');
   const input={slot:bound.slot,generation:bound.generation,revision:bound.revision,save};
   if(!validLabSaveInput(input)||save.playerName!==bound.character)throw Error('Speicherstand ungültig.');
   const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
   const entry={...actor,operationId:Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join(''),input:clone(input)};
   await store.prepare(bound.epoch,entry,guestToken);current(actor);
   return Object.freeze({operationId:entry.operationId});
  },
  // Marker und Savejournal teilen denselben atomaren Ursprungseintrag.
  // Die Methoden schützen nur kooperierende Laborclients, nicht das echte Spiel.
  async beginGuest(ticket){
   const actor=identity(),bound=tickets.get(ticket);
   if(guestToken!==undefined||!bound||bound.account!==actor.account||bound.sessionTag!==actor.sessionTag||typeof store.beginGuest!=='function')throw Error('Heimatticket ungültig.');
   const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
   const guest={account:actor.account,token:Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join(''),slot:bound.slot,character:bound.character,generation:bound.generation};
   await store.beginGuest(bound.epoch,guest);current(actor);return clone(guest);
  },
  async guestState(){const actor=identity(),r=await root();current(actor);if(r.guest&&r.guest.account!==actor.account)throw Error('Anderer Account benötigt Wiederherstellung.');return r.guest?clone(r.guest):null;},
  // Nur nach tatsächlich abgeschlossener Heimatinstallation und gesperrten
  // Fremdpfaden aufrufen; ein Ticket beweist NICHT die Installation selbst.
  async endGuest(ticket){
   const actor=identity(),bound=tickets.get(ticket),r=await root();current(actor);
   if(!bound||bound.account!==actor.account||bound.sessionTag!==actor.sessionTag||!r.guest||!guestAllowed(r,actor.account,guestToken)||
    bound.slot!==r.guest.slot||bound.generation!==r.guest.generation||bound.character!==r.guest.character||typeof store.endGuest!=='function')
    throw Error('Gastmarker nicht quittierbar.');
   await store.endGuest(bound.epoch,r.guest);current(actor);
  },
  async pending(){const actor=identity(),r=await root();current(actor);if(r.pending&&r.pending.account!==actor.account)throw Error('Anderer Account benötigt Klärung.');return r.pending?clone(r.pending):null;},
  async retry(){
   const actor=identity(),e=await entryFor(actor);
   if(e.resolution||e.sessionTag!==actor.sessionTag)throw Error('Savevorgang nicht wiederholbar.');
   const result=await writeSave(e.operationId,clone(e.input));current(actor);
   if(!validLabSaveResult(result,e.input)||result.status!=='committed')throw Error('Savebestätigung ungültig.');
   await store.settle(e,{sessionTag:actor.sessionTag,result:clone(result)});current(actor);return clone(result);
  },
  async resolve(){
   const actor=identity(),e=await entryFor(actor),result=await resolveSave(e.operationId,clone(e.input));current(actor);
   if(!validLabSaveResult(result,e.input))throw Error('Saveabschluss ungültig.');
   await store.settle(e,{sessionTag:actor.sessionTag,result:clone(result)});current(actor);return clone(result);
  },
  async consume(operationId){
   const actor=identity(),e=await entryFor(actor);
   if(!id(operationId)||e.operationId!==operationId||!e.resolution||e.resolution.sessionTag!==actor.sessionTag)
    throw Error('Saveabschluss nicht quittierbar.');
   // Nur nach dauerhafter Weiterverarbeitung; neue Daten müssen erneut vom
   // Server geladen werden. Ein Journalbeleg ist keine aktuelle Revision.
   await store.consume(e);current(actor);return clone(e.resolution.result);
  }
 });
}
