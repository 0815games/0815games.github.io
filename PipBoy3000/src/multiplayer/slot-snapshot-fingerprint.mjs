// Browserfähiger Gegenpart zum serverseitigen Slotfingerprint.
// Derselbe kanonische JSON-Vertrag wie fingerprintSlotSnapshot auf dem
// Server. Ein Digest schützt nicht vor manipulierten Clients oder beleglosen
// Freigaben und beweist keine atomare Sperre.
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function canonical(value,depth=0,stats={nodes:0}){
 if(++stats.nodes>100000||depth>64)throw Error('Heimatstand zu komplex.');
 if(value===null||typeof value==='boolean'||typeof value==='string')return JSON.stringify(value);
 if(typeof value==='number'&&Number.isFinite(value))return JSON.stringify(value);
 if(Array.isArray(value))return '['+value.map(item=>canonical(item,depth+1,stats)).join(',')+']';
 if(!object(value)||![Object.prototype,null].includes(Object.getPrototypeOf(value)))throw Error('Heimatstand ungültig.');
 return '{'+Object.keys(value).sort().map(k=>{
  if(!k||/[.#$\[\]\x00-\x1f\x7f]/.test(k)||['__proto__','prototype','constructor'].includes(k))throw Error('Heimatschlüssel ungültig.');
  return JSON.stringify(k)+':'+canonical(value[k],depth+1,stats);
 }).join(',')+'}';
}
export function canonicalSlotSnapshotJson(save){
 if(!object(save)||typeof save.playerName!=='string'||!save.playerName||save.playerName.length>80||save._deleted===true||save.isGameOver===true)
  throw Error('Heimatcharakter ungültig.');
 return canonical(save);
}
export async function fingerprintSlotSnapshotWeb(save,crypto=globalThis.crypto){
 if(!crypto?.subtle||typeof crypto.subtle.digest!=='function'||typeof TextEncoder==='undefined')throw Error('Heimatdigest nicht verfügbar.');
 const bytes=new TextEncoder().encode(canonicalSlotSnapshotJson(save));if(bytes.length>1024*1024)throw Error('Heimatstand zu groß.');
 const result=await crypto.subtle.digest('SHA-256',bytes);
 return [...new Uint8Array(result)].map(n=>n.toString(16).padStart(2,'0')).join('');
}
