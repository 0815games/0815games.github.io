// LABOR: Kampfbefehle vor Senden in IndexedDB vormerken. Kein freigeschalteter
// Spielpfad und keine Vertrauensgrenze: tatsächliche Auth, Begegnungsprüfung,
// Save-/Belohnungszustellung und Recovery bei Sitzungswechsel fehlen.
const DB='pipboy-coop-combat-commands-v1',STORE='state',KEY='origin';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
function identityValid(a){return fields(a,'account,session,sessionTag')&&key(a.account)&&key(a.session)&&hash(a.sessionTag);}
function validInput(kind,x){return kind==='start'?fields(x,'teamId,encounterId')&&id(x.teamId)&&id(x.encounterId):
 kind==='act'&&fields(x,x.action==='attack'?'teamId,battleId,revision,action,part':'teamId,battleId,revision,action')&&id(x.teamId)&&id(x.battleId)&&
 Number.isSafeInteger(x.revision)&&x.revision>=0&&['attack','heal','flee','cover','aid','evade','taunt','mark','teamHeal'].includes(x.action)&&
 (x.action!=='attack'||Number.isInteger(x.part)&&x.part>=0&&x.part<=3);}
function validPending(p){return fields(p,'key,identity,operationId,kind,input')&&p.key===KEY&&identityValid(p.identity)&&id(p.operationId)&&validInput(p.kind,p.input);}
function confirmed(result,pending){return fields(result,'battleId,revision,status')&&id(result.battleId)&&Number.isSafeInteger(result.revision)&&
 ['active','won','fled','down'].includes(result.status)&&
 (pending.kind==='start'?(result.revision===0&&result.status==='active'):(result.battleId===pending.input.battleId&&result.revision===pending.input.revision+1));}

export function createSharedCombatCommandStore(indexedDB){
 if(!indexedDB||typeof indexedDB.open!=='function')throw Error('Kampfspeicher fehlt.');
 const open=()=>new Promise((resolve,reject)=>{let done=false;const r=indexedDB.open(DB,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'key'});};
  r.onerror=()=>{if(!done){done=true;reject(r.error||Error('Kampfspeicher nicht verfügbar.'));}};
  r.onblocked=()=>{if(!done){done=true;reject(Error('Kampfspeicher blockiert.'));}};
  r.onsuccess=()=>{if(done)r.result.close();else{done=true;resolve(r.result);}};
 });
 async function change(fn){const db=await open();try{return await new Promise((resolve,reject)=>{
  const tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE);let result,error;
  tx.oncomplete=()=>resolve(result);tx.onabort=()=>reject(error||tx.error||Error('Kampfspeicher abgebrochen.'));tx.onerror=()=>{};
  const get=store.get(KEY);get.onsuccess=()=>{try{
   const current=get.result??null;if(current!==null&&!validPending(current))throw Error('Kampfspeicher beschädigt.');
   const next=fn(current===null?null:copy(current));if(next!==null&&!validPending(next))throw Error('Kampfbefehl beschädigt.');
   result=next===null?null:copy(next);if(next===null)store.delete(KEY);else store.put(next);
  }catch(e){error=e;tx.abort();}};
 });}finally{db.close();}}
 return Object.freeze({read:()=>change(x=>x),begin:p=>change(x=>{if(x!==null)throw Error('Kampfvorgang benötigt Klärung.');return copy(p);}),
  consume:p=>change(x=>{if(!eq(x,p))throw Error('Kampfvorgang geändert.');return null;})});
}
export function createSharedCombatClient({store,getIdentity,transport,crypto=globalThis.crypto}){
 if(!store||['read','begin','consume'].some(k=>typeof store[k]!=='function')||typeof getIdentity!=='function'||
  !transport||['startLabCombat','actLabCombat','readLabCombat'].some(k=>typeof transport[k]!=='function')||!crypto||typeof crypto.getRandomValues!=='function')
  throw Error('Kampfclient unvollständig.');
 const identity=()=>{const a=getIdentity();if(!identityValid(a))throw Error('Kampfsitzung ungültig.');return copy(a);};
 const current=a=>{if(!eq(identity(),a))throw Error('Kampfsitzung geändert.');};
 const operationId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
 let busy=false;
 const exclusive=async fn=>{if(busy)throw Error('Kampfclient beschäftigt.');busy=true;try{return await fn();}finally{busy=false;}};
 async function retry(a){
  const pending=await store.read();current(a);if(!validPending(pending)||!eq(pending.identity,a))throw Error('Kampfvorgang benötigt Wiederherstellung.');
  const result=await (pending.kind==='start'?transport.startLabCombat:transport.actLabCombat)(pending.operationId,copy(pending.input));current(a);
  if(!confirmed(result,pending))throw Error('Kampfantwort nicht bestätigt.');
  await store.consume(pending);current(a);return copy(result);
 }
 return Object.freeze({
  pending:()=>store.read(),
  async begin(kind,input){return exclusive(async()=>{
   const a=identity();if(!validInput(kind,input))throw Error('Kampfbefehl ungültig.');
   const pending={key:KEY,identity:a,operationId:operationId(),kind,input:copy(input)};
   await store.begin(pending);current(a);return retry(a);
  });},
  async retry(){return exclusive(()=>retry(identity()));},
  async resolve(){return exclusive(async()=>{
   const a=identity(),pending=await store.read();current(a);
   if(!validPending(pending)||!eq(pending.identity,a)||typeof transport.resolveLabCombat!=='function')throw Error('Kampfvorgang benötigt Wiederherstellung.');
   const result=await transport.resolveLabCombat(pending.operationId,pending.kind,copy(pending.input));current(a);
   if(!(fields(result,'status')&&result.status==='cancelled')&&
      !(fields(result,'status,result')&&result.status==='committed'&&confirmed(result.result,pending)))throw Error('Kampfauflösung nicht bestätigt.');
   await store.consume(pending);current(a);return copy(result);
  });},
  async read(teamId){return exclusive(async()=>{
   const a=identity();if(!id(teamId))throw Error('Trupp ungültig.');
   if(await store.read())throw Error('Kampfvorgang benötigt Klärung.');current(a);
   const state=await transport.readLabCombat(teamId);current(a);
   if(!obj(state)||state.teamId!==teamId||!id(state.id)||!Number.isSafeInteger(state.revision)||state.revision<0||
    !['active','won','fled','down'].includes(state.status)||!Array.isArray(state.players)||state.players.length!==2||
    state.players.filter(p=>p?.uid===a.account).length!==1||!obj(state.enemy))throw Error('Kampfzustand ungültig.');
   return copy(state);
  });}
 });
}
