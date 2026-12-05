// LABOR: lokaler Zustand für die experimentellen serverseitigen Slotdienste.
// IndexedDB kann gelöscht/manipuliert werden, andere Geräte und Altclients
// umgehen diesen Baustein. Kein Spiel-/Bootpfad und keine Produktionsauth.
// Alle Serverfunktionen müssen atomare, dauerhafte Journale verwenden.
const DB='pipboy-coop-slot-journal-v1',STORE='state',KEY='origin';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validJson(x,depth=0,seen=new Set(),count={n:0}){
 if(++count.n>100000||depth>64)return false;
 if(x===null||typeof x==='string'||typeof x==='boolean')return true;
 if(typeof x==='number')return Number.isFinite(x)&&!Object.is(x,-0);
 if(!x||typeof x!=='object'||seen.has(x)||(!Array.isArray(x)&&![Object.prototype,null].includes(Object.getPrototypeOf(x))))return false;
 seen.add(x);const ds=Object.getOwnPropertyDescriptors(x),names=Reflect.ownKeys(ds);
 if(names.some(k=>typeof k!=='string'))return false;
 if(Array.isArray(x)){
  if(names.length!==x.length+1||!names.includes('length'))return false;
  for(let i=0;i<x.length;i++){const d=ds[String(i)];if(!d||!d.enumerable||!Object.hasOwn(d,'value')||!validJson(d.value,depth+1,seen,count))return false;}
 }else for(const k of names){const d=ds[k];if(!k||/[.#$\[\]\x00-\x1f\x7f]/.test(k)||['__proto__','constructor','prototype'].includes(k)||
   !d.enumerable||!Object.hasOwn(d,'value')||!validJson(d.value,depth+1,seen,count))return false;}
 seen.delete(x);return true;
}
function validGuest(x,slot){
 try{return obj(x)&&x.saveSlot===slot&&typeof x.playerName==='string'&&x.playerName.length>0&&x.playerName.length<=80&&x.isGameOver!==true&&
  validJson(x)&&new TextEncoder().encode(JSON.stringify(x)).length<=1024*1024;}catch{return false;}
}
function markerValid(m){return fields(m,'account,session,sessionTag,slot,lockId,digest,phase')&&key(m.account)&&key(m.session)&&hash(m.sessionTag)&&
 Number.isInteger(m.slot)&&m.slot>=0&&m.slot<=4&&id(m.lockId)&&hash(m.digest)&&['entering','active','released','aborted'].includes(m.phase);}
function pendingValid(p,m){
 if(p?.kind==='boundary'){
  if(!fields(p,'kind,operationId,input,targetSession,targetSessionTag')||!id(p.operationId)||!key(p.targetSession)||!hash(p.targetSessionTag)||
   p.targetSession===m.session||!fields(p.input,'kind,slot,lockId,fromSession,expectedDigest,oldOperationId')||
   p.input.slot!==m.slot||p.input.lockId!==m.lockId||p.input.fromSession!==m.session||p.input.expectedDigest!==m.digest||!id(p.input.oldOperationId))return false;
  return p.input.kind==='acquire'?m.phase==='entering'&&p.input.oldOperationId===m.lockId:['release','promote'].includes(p.input.kind)&&m.phase==='active';
 }
 if(p?.kind==='adopt'){
  if(!fields(p,'kind,operationId,input,targetSession,targetSessionTag')||!id(p.operationId)||!key(p.targetSession)||!hash(p.targetSessionTag)||
   p.targetSession===m.session||m.phase!=='active'||!fields(p.input,'slot,lockId,fromSession,expectedDigest,pending')||p.input.slot!==m.slot||
   p.input.lockId!==m.lockId||p.input.fromSession!==m.session||p.input.expectedDigest!==m.digest)return false;
  const old=p.input.pending;
  return old===null||(fields(old,'operationId,input')&&id(old.operationId)&&fields(old.input,'slot,lockId,expectedDigest,guest')&&
   old.input.slot===m.slot&&old.input.lockId===m.lockId&&old.input.expectedDigest===m.digest&&validGuest(old.input.guest,m.slot));
 }
 if(!fields(p,'kind,operationId,input')||!id(p.operationId)||!obj(p.input))return false;
 if(p.kind==='acquire')return m.phase==='entering'&&p.operationId===m.lockId&&fields(p.input,'slot,expectedDigest')&&p.input.slot===m.slot&&p.input.expectedDigest===m.digest;
 if(p.kind==='write')return m.phase==='active'&&fields(p.input,'slot,lockId,expectedDigest,guest')&&p.input.slot===m.slot&&p.input.lockId===m.lockId&&p.input.expectedDigest===m.digest&&validGuest(p.input.guest,m.slot);
 if(['release','promote'].includes(p.kind))return m.phase==='active'&&fields(p.input,'slot,lockId,expectedDigest')&&p.input.slot===m.slot&&p.input.lockId===m.lockId&&p.input.expectedDigest===m.digest;
 return false;
}
function validRoot(r){return fields(r,'key,version,epoch,marker,pending')&&r.key===KEY&&r.version===1&&Number.isSafeInteger(r.epoch)&&r.epoch>=0&&
 (r.marker===null?r.pending===null:markerValid(r.marker)&&(r.pending===null?r.marker.phase!=='entering':pendingValid(r.pending,r.marker)));}
export function createGuestSlotJournalStore(indexedDB){
 if(!indexedDB||typeof indexedDB.open!=='function')throw Error('IndexedDB fehlt.');
 const open=()=>new Promise((resolve,reject)=>{let done=false;const r=indexedDB.open(DB,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'key'});};
  r.onerror=()=>{if(!done){done=true;reject(r.error||Error('IndexedDB nicht verfügbar.'));}};
  r.onblocked=()=>{if(!done){done=true;reject(Error('IndexedDB blockiert.'));}};
  r.onsuccess=()=>{if(done)r.result.close();else{done=true;resolve(r.result);}};
 });
 async function change(fn){const db=await open();try{return await new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE);let result,error;
  tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(error||tx.error||Error('IndexedDB abgebrochen.'));tx.onerror=()=>{};
  const get=store.get(KEY);get.onsuccess=()=>{try{
   const root=get.result??{key:KEY,version:1,epoch:0,marker:null,pending:null};if(!validRoot(root))throw Error('Slotjournal beschädigt.');
   const next=fn(copy(root));if(!validRoot(next))throw Error('Slotjournal ungültig.');result=copy(next);store.put(next);
  }catch(e){error=e;tx.abort();}};
 });}finally{db.close();}}
 return Object.freeze({read:()=>change(r=>r),update:fn=>change(root=>{
  if(root.epoch===Number.MAX_SAFE_INTEGER)throw Error('Slotjournal erschöpft.');const next=fn(root);next.epoch++;return next;
 })});
}
export function createGuestSlotJournal({store,getIdentity,acquire,write,resolveWrite,release,adopt,recoverBoundary,promote,resolvePromote,crypto=globalThis.crypto}){
 if(!store||typeof store.read!=='function'||typeof store.update!=='function'||[getIdentity,acquire,write,resolveWrite,release].some(f=>typeof f!=='function')||
  (adopt!==undefined&&typeof adopt!=='function')||(recoverBoundary!==undefined&&typeof recoverBoundary!=='function')||(promote!==undefined&&typeof promote!=='function')||(resolvePromote!==undefined&&typeof resolvePromote!=='function')||!crypto||typeof crypto.getRandomValues!=='function')throw Error('Slotjournal unvollständig.');
 const identity=()=>{const a=getIdentity();if(!obj(a)||!key(a.account)||!key(a.session)||!hash(a.sessionTag))throw Error('Sitzung nicht bestätigt.');return {account:a.account,session:a.session,sessionTag:a.sessionTag};};
 const current=a=>{if(!eq(identity(),a))throw Error('Sitzung geändert.');};
 const read=async a=>{const r=await store.read();current(a);if(!validRoot(r))throw Error('Slotjournal beschädigt.');
  if(r.marker&&r.marker.account!==a.account)throw Error('Anderer Account benötigt Wiederherstellung.');return r;};
 const owner=(a,m)=>m&&m.account===a.account&&m.session===a.session&&m.sessionTag===a.sessionTag;
 const random=()=>{const b=new Uint8Array(16);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');};
 const prepare=async(a,kind,guest)=>{
  // Kopie unmittelbar erstellen, nicht erst nach asynchronem Öffnen der DB.
  let snapshot;if(kind==='write'){
   if(!obj(guest)||!Number.isInteger(guest.saveSlot)||!validGuest(guest,guest.saveSlot))throw Error('Gaststand ungültig.');
   snapshot=copy(guest);
  }
  const op=random();await store.update(r=>{
  if(!validRoot(r)||!owner(a,r.marker)||r.marker.phase!=='active'||r.pending)throw Error('Slotsitzung nicht bereit.');
  const m=r.marker,input={slot:m.slot,lockId:m.lockId,expectedDigest:m.digest};
  if(kind==='write'){if(!validGuest(snapshot,m.slot))throw Error('Gaststand ungültig.');input.guest=snapshot;}
  r.pending={kind,operationId:op,input};return r;
 });current(a);return op;};
 return Object.freeze({
  async state(){return copy(await read(identity()));},
  async begin(slot,digest){
   const a=identity();if(!Number.isInteger(slot)||slot<0||slot>4||!hash(digest))throw Error('Heimatstand ungültig.');
   const lockId=random();await store.update(r=>{
    if(!validRoot(r)||r.marker||r.pending)throw Error('Slotsitzung benötigt Wiederherstellung.');
    r.marker={...a,slot,lockId,digest,phase:'entering'};
    r.pending={kind:'acquire',operationId:lockId,input:{slot,expectedDigest:digest}};return r;
   });current(a);return lockId;
  },
  // A completed release is only history, not evidence that the slot is
  // currently free. Reacquire with a fresh operation ID and the last digest;
  // admission atomically rejects a newer lock or changed save. The boot
  // marker stays in place and a live lock must still be read afterwards.
  async beginReacquire(){
   const a=identity(),lockId=random();
   await store.update(r=>{
    if(!validRoot(r)||!r.marker||r.marker.account!==a.account||r.marker.phase!=='released'||r.pending||
     (r.marker.session===a.session && r.marker.sessionTag!==a.sessionTag))
     throw Error('Freigegebener Slotsitzung nicht erneut sperrbar.');
    const m=r.marker;
    r.marker={account:m.account,session:a.session,sessionTag:a.sessionTag,slot:m.slot,lockId,digest:m.digest,phase:'entering'};
    r.pending={kind:'acquire',operationId:lockId,input:{slot:m.slot,expectedDigest:m.digest}};return r;
   });current(a);return lockId;
  },
  async beginWrite(guest){return prepare(identity(),'write',guest);},
  async beginRelease(){return prepare(identity(),'release');},
  async beginPromote(){if(typeof promote!=='function')throw Error('Slot-Handoff nicht verfügbar.');return prepare(identity(),'promote');},
  async beginBoundaryRecovery(){
   const a=identity();if(typeof recoverBoundary!=='function')throw Error('Grenz-Recovery nicht verfügbar.');const op=random();
   await store.update(r=>{
    const m=r.marker,p=r.pending;
    if(!validRoot(r)||!m||m.account!==a.account||m.session===a.session||!p||!['acquire','release','promote'].includes(p.kind))
     throw Error('Grenzvorgang nicht übernehmbar.');
    r.pending={kind:'boundary',operationId:op,targetSession:a.session,targetSessionTag:a.sessionTag,
     input:{kind:p.kind,slot:m.slot,lockId:m.lockId,fromSession:m.session,expectedDigest:m.digest,oldOperationId:p.operationId}};
    return r;
   });current(a);return op;
  },
  async beginAdoption(){
   const a=identity();if(typeof adopt!=='function')throw Error('Slotübernahme nicht verfügbar.');const op=random();
   await store.update(r=>{
    const m=r.marker,p=r.pending;
    if(!validRoot(r)||!m||m.account!==a.account||m.session===a.session||m.phase!=='active'||(p&&p.kind!=='write'))
     throw Error('Slotsitzung nicht übernehmbar.');
    // Ein offener alter Write bleibt vollständig im atomaren Vorgang erhalten.
    const pending=p?{operationId:p.operationId,input:copy(p.input)}:null;
    r.pending={kind:'adopt',operationId:op,targetSession:a.session,targetSessionTag:a.sessionTag,
     input:{slot:m.slot,lockId:m.lockId,fromSession:m.session,expectedDigest:m.digest,pending}};return r;
   });current(a);return op;
  },
  async retry(){return execute(null);},
  async resolveWrite(){return execute('write');},
  async resolvePromote(){return execute('promote');}
 });
 async function execute(resolveKind){
  const a=identity(),r=await read(a),m=r.marker,p=r.pending;
  if(!p||!(['adopt','boundary'].includes(p.kind)?m&&m.account===a.account&&p.targetSession===a.session&&p.targetSessionTag===a.sessionTag:owner(a,m)))
   throw Error('Kein passender Slotvorgang.');
  if(resolveKind&&p.kind!==resolveKind)throw Error('Slotvorgang nicht passend für Klärung.');
  const fn=resolveKind==='write'?resolveWrite:resolveKind==='promote'?resolvePromote:p.kind==='acquire'?acquire:p.kind==='write'?write:p.kind==='adopt'?adopt:p.kind==='boundary'?recoverBoundary:p.kind==='promote'?promote:release;
  if(typeof fn!=='function')throw Error('Slotübernahme nicht verfügbar.');
  const result=await fn(p.operationId,copy(p.input));current(a);
  let phase=m.phase,digest=m.digest;
  if(p.kind==='acquire'){
   if(!fields(result,'version,operationId,session,slot,digest')||result.version!==1||result.operationId!==m.lockId||result.session!==m.session||result.slot!==m.slot||result.digest!==m.digest)
    throw Error('Slotsperrbestätigung ungültig.');phase='active';
  }else if(p.kind==='write'){
   if(fields(result,'status')&&result.status==='cancelled'&&resolveKind==='write'){}
   else if(fields(result,'status,digest')&&result.status==='committed'&&hash(result.digest))digest=result.digest;
   else throw Error('Gast-Savebestätigung ungültig.');
  }else if(p.kind==='boundary'){
   if(!fields(result,'status,kind,slot,lockId,fromSession,session,digest')||result.kind!==p.input.kind||
      result.lockId!==m.lockId||result.slot!==m.slot||result.fromSession!==m.session||result.session!==a.session||result.digest!==m.digest||
      (p.input.kind==='acquire'?!['active','cancelled'].includes(result.status):p.input.kind==='promote'?result.status!=='active':!['active','released'].includes(result.status)))
    throw Error('Grenz-Recovery nicht bestätigt.');
   phase=result.status==='active'?'active':result.status==='cancelled'?'aborted':'released';
  }else if(p.kind==='adopt'){
   const hasPending=!!p.input.pending,committed=result?.pendingStatus==='committed';
   const shape=committed?'status,lockId,slot,fromSession,session,digest,pendingStatus,pendingDigest':'status,lockId,slot,fromSession,session,digest,pendingStatus';
   if(!fields(result,shape)||result.status!=='adopted'||result.lockId!==m.lockId||result.slot!==m.slot||result.fromSession!==m.session||
      result.session!==a.session||!hash(result.digest)||(!hasPending&&result.pendingStatus!=='none')||
      (hasPending&&!['committed','cancelled'].includes(result.pendingStatus))||
      (committed?(!hash(result.pendingDigest)||result.pendingDigest!==result.digest):result.digest!==m.digest))
    throw Error('Slotübernahme oder Heimatstand nicht bestätigt.');
   digest=result.digest;
  }else if(p.kind==='promote'){
   if(!(resolveKind==='promote'&&fields(result,'status')&&result.status==='cancelled')&&
    !(fields(result,'status,lockId,digest')&&result.status==='compacted'&&result.lockId===m.lockId&&result.digest===m.digest))throw Error('Slot-Handoff nicht bestätigt.');
  }else{
   if(!fields(result,'status,lockId,digest')||result.status!=='released'||result.lockId!==m.lockId||result.digest!==m.digest)
    throw Error('Slotfreigabe ungültig.');phase='released';
  }
  await store.update(root=>{
   if(!validRoot(root)||!eq(root.marker,m)||!eq(root.pending,p))throw Error('Slotvorgang geändert.');
   root.marker.phase=phase;root.marker.digest=digest;
   if(['adopt','boundary'].includes(p.kind)){root.marker.session=a.session;root.marker.sessionTag=a.sessionTag;}
   root.pending=null;return root;
  });current(a);return copy(result);
 }
}
