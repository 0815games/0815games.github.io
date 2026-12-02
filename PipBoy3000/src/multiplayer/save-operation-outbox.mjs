// LABOR, nicht im Spiel aktiviert. IndexedDB speichert hier Kopien privater
// Save-Daten im Browser und kann geräumt/manipuliert werden. Verlust des
// Journals ist KEIN Nachweis, dass ein Serverwrite nicht noch unterwegs ist.
// Keine atomare Transaktion mit Web Locks/localStorage oder Cloud-Speicherung.
const DATABASE='pipboy-coop-save-outbox-v1',STORE='pending';
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const tag=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const uid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const keys=(x,k)=>object(x)&&Object.keys(x).sort().join(',')===k.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
function jsonSafe(value,depth=0,seen=new Set(),count={n:0}){
 if(++count.n>5000||depth>24)return false;
 if(value===null||typeof value==='boolean'||typeof value==='string')return true;
 if(typeof value==='number')return Number.isFinite(value)&&!Object.is(value,-0);
 if(!value||typeof value!=='object'||seen.has(value))return false;
 if(!Array.isArray(value)&&Object.getPrototypeOf(value)!==Object.prototype&&Object.getPrototypeOf(value)!==null)return false;
 seen.add(value);
 const descriptors=Object.getOwnPropertyDescriptors(value),own=Reflect.ownKeys(descriptors);
 if(own.some(k=>typeof k!=='string'))return false;
 if(Array.isArray(value)){
  if(own.length!==value.length+1||!own.includes('length'))return false;
  for(let i=0;i<value.length;i++){
   const d=descriptors[String(i)];if(!d||!d.enumerable||!Object.hasOwn(d,'value')||!jsonSafe(d.value,depth+1,seen,count))return false;
  }
 }else for(const k of own){
  const d=descriptors[k];if(!k||k.length>128||/[.#$\[\]/\x00-\x1f\x7f]/.test(k)||['__proto__','constructor','prototype'].includes(k)||
   !d.enumerable||!Object.hasOwn(d,'value')||!jsonSafe(d.value,depth+1,seen,count))return false;
 }
 seen.delete(value);return true;
}
function validInput(v){
 if(!keys(v,'slot,generation,revision,save')||!Number.isInteger(v.slot)||v.slot<0||v.slot>4||!id(v.generation)||
  !Number.isSafeInteger(v.revision)||v.revision<1||!object(v.save)||v.save.saveSlot!==v.slot||
  typeof v.save.playerName!=='string'||!v.save.playerName||v.save.playerName.length>80||v.save.isGameOver===true)return false;
 try{return jsonSafe(v.save)&&new TextEncoder().encode(JSON.stringify(v.save)).length<=6000;}catch{return false;}
}
export function validLabSaveInput(v){return validInput(v);}
export function validLabSaveResult(r,input){return validResult(r,input);}
function validResult(r,input){
 return (keys(r,'status')&&r.status==='cancelled') ||
  (keys(r,'status,generation,revision')&&r.status==='committed'&&r.generation===input.generation&&
   Number.isSafeInteger(r.revision)&&input.revision<Number.MAX_SAFE_INTEGER&&r.revision===input.revision+1);
}
function validEntry(e){
 if(!object(e))return false;const resolved=Object.hasOwn(e,'resolution');
 return keys(e,'version,account,sessionTag,operationId,input'+(resolved?',resolution':''))&&e.version===1&&uid(e.account)&&tag(e.sessionTag)&&
  id(e.operationId)&&validInput(e.input)&&(!resolved||(keys(e.resolution,'result,sessionTag')&&tag(e.resolution.sessionTag)&&validResult(e.resolution.result,e.input)));
}
export function createIndexedSaveOutboxStore(indexedDB){
 if(!indexedDB||typeof indexedDB.open!=='function')throw new Error('IndexedDB fehlt.');
 const open=()=>new Promise((resolve,reject)=>{
  let done=false;const req=indexedDB.open(DATABASE,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'account'});};
  req.onerror=()=>{if(!done){done=true;reject(req.error||Error('IndexedDB nicht verfügbar.'));}};
  req.onblocked=()=>{if(!done){done=true;reject(Error('IndexedDB blockiert.'));}};
  req.onsuccess=()=>{if(done){req.result.close();return;}done=true;resolve(req.result);};
 });
 async function transaction(mode,operation){
  const db=await open();try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,mode),store=tx.objectStore(STORE);let result,error;
   tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(error||tx.error||Error('IndexedDB abgebrochen.'));tx.onerror=()=>{};
   try{operation(store,v=>result=v,e=>{error=e;tx.abort();});}catch(e){error=e;tx.abort();}
  });}finally{db.close();}
 }
 return Object.freeze({
  read:account=>transaction('readonly',(s,done)=>{const r=s.get(account);r.onsuccess=()=>done(r.result??null);}),
  add:entry=>transaction('readwrite',(s,done)=>{const r=s.add(entry);r.onsuccess=()=>done(true);}),
  resolve:(entry,resolution)=>transaction('readwrite',(s,done,abort)=>{const r=s.get(entry.account),next={...entry,resolution};
   r.onsuccess=()=>{if(JSON.stringify(r.result)===JSON.stringify(next))return done(true);
    if(JSON.stringify(r.result)!==JSON.stringify(entry))return abort(Error('Speichervorgang geändert.'));
    const p=s.put(next);p.onsuccess=()=>done(true);};}),
  remove:entry=>transaction('readwrite',(s,done,abort)=>{const r=s.get(entry.account);r.onsuccess=()=>{
   if(JSON.stringify(r.result)!==JSON.stringify(entry))return abort(Error('Speichervorgang geändert.'));
   const d=s.delete(entry.account);d.onsuccess=()=>done(true);};})
 });
}
export function createSaveOperationOutbox({store,getIdentity,send,resolve,crypto=globalThis.crypto}){
 if(!store||['read','add','resolve','remove'].some(k=>typeof store[k]!=='function')||[getIdentity,send,resolve].some(f=>typeof f!=='function')||
  !crypto||typeof crypto.getRandomValues!=='function')throw new Error('Save-Outbox unvollständig.');
 const identity=()=>{const x=getIdentity();if(!object(x)||!uid(x.account)||!tag(x.sessionTag))throw new Error('Sitzung nicht bestätigt.');return {account:x.account,sessionTag:x.sessionTag};};
 const current=x=>{const now=identity();if(now.account!==x.account||now.sessionTag!==x.sessionTag)throw new Error('Sitzung geändert.');};
 const read=async account=>{const e=await store.read(account);if(e===null)return null;if(!validEntry(e)||e.account!==account)throw new Error('Save-Outbox beschädigt.');return copy(e);};
 return Object.freeze({
  async pending(){const actor=identity(),e=await read(actor.account);current(actor);return e;},
  async begin(input){
   const actor=identity();if(!validInput(input))throw new Error('Speicherbefehl ungültig.');
   const safe=copy(input);if(!validInput(safe))throw new Error('Speicherbefehl ungültig.');
   const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
   const operationId=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
   const e={version:1,...actor,operationId,input:safe};await store.add(e);current(actor);
   const saved=await read(actor.account);current(actor);
   if(JSON.stringify(saved)!==JSON.stringify(e))throw new Error('Save-Outbox nicht bestätigt.');return copy(saved);
  },
  async retry(){
   const actor=identity(),e=await read(actor.account);current(actor);
   if(!e||e.resolution||e.sessionTag!==actor.sessionTag)throw new Error('Speichervorgang nicht wiederholbar.');
   const result=await send(e.operationId,copy(e.input));current(actor);
   if(!validResult(result,e.input)||result.status!=='committed')throw new Error('Serverbestätigung ungültig.');
   const latest=await read(actor.account);current(actor);
   if(JSON.stringify(latest)!==JSON.stringify(e))throw new Error('Speichervorgang geändert.');
   await store.resolve(e,{result:copy(result),sessionTag:actor.sessionTag});current(actor);return copy(result);
  },
  // Über eine neue Sitzung nur Abschluss-Schranke, niemals alten Write erneut
  // senden. Die Antwort bleibt bis zur expliziten lokalen Quittierung bestehen.
  async resolve(){
   const actor=identity(),e=await read(actor.account);current(actor);if(!e)throw new Error('Kein Speichervorgang.');
   const result=await resolve(e.operationId,copy(e.input));current(actor);
   if(!validResult(result,e.input)|| (e.resolution&&JSON.stringify(e.resolution.result)!==JSON.stringify(result)))throw new Error('Speicherabschluss ungültig.');
   const latest=await read(actor.account);current(actor);
   if(JSON.stringify(latest)!==JSON.stringify(e))throw new Error('Speichervorgang geändert.');
   // Vorhandenen Beleg explizit auf aktuelle Sitzung umbinden.
   await store.resolve(e,{result:copy(result),sessionTag:actor.sessionTag});
   current(actor);return copy(result);
  },
  async consume(operationId){
   const actor=identity(),e=await read(actor.account);current(actor);
   if(!id(operationId)||!e||e.operationId!==operationId||!e.resolution||e.resolution.sessionTag!==actor.sessionTag)
    throw new Error('Speicherabschluss nicht quittierbar.');
   await store.remove(e);current(actor);return copy(e.resolution.result);
  }
 });
}
