// LABOR: lokale, originweite Revisions- und Ungewissheitsmarken. Alle
// Operationen müssen unter demselben Web Lock wie Marker und Saves erfolgen.
// localStorage ist weder manipulationssicher noch geräteübergreifend; Verlust
// der Marken ist nicht erkennbar und macht das Verfahren produktionsuntauglich.
const KEY='pipboy.coop.save-fence.v1', PENDING='pipboy.coop.save-pending.v1';
const rootValid=x=>typeof x==='string' && /^[A-Za-z0-9_-]{16,128}$/.test(x);
const valid=x=>{if(typeof x!=='string')return false;const m=/^([A-Za-z0-9_-]{16,128})\.(0|[1-9]\d{0,15})$/.exec(x);
 return !!m && Number.isSafeInteger(Number(m[2]));};
export function createGuestWriteFence(storage,makeToken){
 if(!storage || ['getItem','setItem','removeItem'].some(k=>typeof storage[k]!=='function') || typeof makeToken!=='function')
  throw new Error('Schreibmarke nicht verfügbar.');
 const readKey=key=>{const x=storage.getItem(key);if(x===null)return null;if(!valid(x))throw new Error('Schreibmarke beschädigt.');return x;};
 const read=()=>readKey(KEY);
 const readPending=()=>{
  const raw=storage.getItem(PENDING);if(raw===null)return null;
  let p;try{p=JSON.parse(raw);}catch{throw new Error('Schreibvorgang beschädigt.');}
  if(!p || typeof p!=='object' || Array.isArray(p) || Object.keys(p).sort().join(',')!=='account,character,slot,token,version' ||
   p.version!==1 || !valid(p.token) || typeof p.account!=='string' || !/^[A-Za-z0-9_-]{1,128}$/.test(p.account) ||
   !Number.isInteger(p.slot) || p.slot<0 || p.slot>4 || typeof p.character!=='string' || !p.character || p.character.length>80)
   throw new Error('Schreibvorgang beschädigt.');
  return Object.freeze(p);
 };
 const same=(a,b)=>a && b && ['version','token','account','slot','character'].every(k=>a[k]===b[k]);
 const advance=old=>{
  if(!valid(old)||read()!==old)throw new Error('Schreibmarke geändert.');
  const split=old.lastIndexOf('.'),counter=Number(old.slice(split+1));
  if(counter>=Number.MAX_SAFE_INTEGER)throw new Error('Schreibmarke erschöpft.');
  const next=`${old.slice(0,split)}.${counter+1}`;
  storage.setItem(KEY,next);if(read()!==next)throw new Error('Schreibmarke nicht bestätigt.');return next;
 };
 return Object.freeze({
  read,readPending,
  ensure(){const x=read();if(x!==null)return x;const root=makeToken();if(!rootValid(root))throw new Error('Neue Schreibmarke ungültig.');
   const next=`${root}.0`;storage.setItem(KEY,next);if(read()!==next)throw new Error('Schreibmarke nicht bestätigt.');return next;},
  advance,
  begin(expected,owner){
   if(!owner || typeof owner.account!=='string' || !/^[A-Za-z0-9_-]{1,128}$/.test(owner.account) ||
    !Number.isInteger(owner.slot) || owner.slot<0 || owner.slot>4 || typeof owner.character!=='string' || !owner.character || owner.character.length>80)
    throw new Error('Schreibvorgang ungültig.');
   if(readPending()!==null)throw new Error('Ungewisser Schreibvorgang benötigt Klärung.');
   const next=advance(expected),record={version:1,account:owner.account,slot:owner.slot,character:owner.character,token:next};
   storage.setItem(PENDING,JSON.stringify(record));
   if(!same(readPending(),record) || read()!==next)throw new Error('Schreibvorgang nicht vorgemerkt.');return Object.freeze(record);
  },
  finish(expected){
   if(!same(readPending(),expected) || read()!==expected?.token)throw new Error('Schreibvorgang geändert.');
   storage.removeItem(PENDING);if(readPending()!==null)throw new Error('Schreibvorgang nicht abgeschlossen.');
  }
 });
}
