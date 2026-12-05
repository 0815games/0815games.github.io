// NUR FIREBASE-EMULATOR: REST/ETag-Roottransaktionen mit vollständigem UTF-8.
// Kein deploybarer Dienst; Loopback und demo-Projektnamen sind Pflicht. Das
// Emulator-Adminwort "owner" darf niemals als Produktionsauth verwendet werden.
// Root-CAS, begrenzte Retries und komplette Datenbankkopien skalieren nicht.
// Ein verlorenes PUT-Ergebnis bleibt ungewiss und benötigt das Vorgangsjournal.
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x));
async function body(response,maxBytes){
 if(!response||!response.body||typeof response.body.getReader!=='function')throw Error('Emulatorantwort nicht lesbar.');
 const length=response.headers?.get('content-length');if(length&&/^\d+$/.test(length)&&Number(length)>maxBytes)throw Error('Emulator-Snapshot zu groß.');
 const reader=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});let size=0,text='';
 try{
  for(;;){const part=await reader.read();if(part.done)break;
   if(!(part.value instanceof Uint8Array))throw Error('Emulatorantwort ungültig.');
   size+=part.value.byteLength;if(size>maxBytes)throw Error('Emulator-Snapshot zu groß.');text+=decoder.decode(part.value,{stream:true});}
  return text+decoder.decode();
 }catch(error){try{Promise.resolve(reader.cancel()).catch(()=>{});}catch{}throw error;}
 finally{try{reader.releaseLock();}catch{}}
}
export function createSlotEmulatorRest({origin,projectId,fetcher=globalThis.fetch,maxBytes=4*1024*1024,maxAttempts=5}){
 let url;try{url=new URL(origin);}catch{throw Error('Nur lokaler Emulator erlaubt.');}
 if(url.origin!==origin||url.protocol!=='http:'||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||!url.port||
  typeof projectId!=='string'||!/^demo-[a-z0-9-]{1,64}$/.test(projectId)||typeof fetcher!=='function'||
  !Number.isInteger(maxBytes)||maxBytes<1024||maxBytes>4*1024*1024||!Number.isInteger(maxAttempts)||maxAttempts<1||maxAttempts>10)
  throw Error('Nur lokaler Emulator erlaubt.');
 const endpoint=`${origin}/.json?ns=${projectId}`,base={authorization:'Bearer owner',accept:'application/json'};
 const json=value=>{const encoded=JSON.stringify(value);if(!object(value)||typeof encoded!=='string')throw Error('Root-Snapshot fehlt.');
  if(new TextEncoder().encode(encoded).byteLength>maxBytes)throw Error('Emulator-Snapshot zu groß.');return encoded;};
 async function read(){
  const res=await fetcher(endpoint,{method:'GET',headers:{...base,'X-Firebase-ETag':'true'},credentials:'omit',redirect:'error',cache:'no-store'});
  if(!res?.ok)throw Error('Emulator-Snapshot nicht bestätigt.');
  const etag=res.headers?.get('etag');if(typeof etag!=='string'||!etag||etag.length>256||/[\r\n]/.test(etag))throw Error('Emulator-ETag fehlt.');
  let value;try{value=JSON.parse(await body(res,maxBytes));}catch(e){if(e?.message==='Emulator-Snapshot zu groß.')throw e;throw Error('Emulator-Snapshot ungültig.');}
  json(value);return {value,etag};
 }
 return Object.freeze({
  async readSnapshot(){return (await read()).value;},
  async transact(update){
   if(typeof update!=='function')throw Error('Transaktion ungültig.');
   for(let i=0;i<maxAttempts;i++){
    const {value,etag}=await read(),next=update(value);if(next===undefined)return {committed:false};
    const payload=json(next),response=await fetcher(endpoint,{method:'PUT',headers:{...base,'content-type':'application/json','if-match':etag},
     body:payload,credentials:'omit',redirect:'error',cache:'no-store'});
    if(response?.status===412){try{await response.body?.cancel();}catch{}continue;}
    if(!response?.ok)throw Error('Emulator-Transaktion nicht bestätigt.');
    // Kein erneutes parsen des Echos: nur HTTP-Erfolg bestätigt Commit, das
    // Dienstjournal entscheidet über Wiederholungen nach Antwortverlust.
    try{await response.body?.cancel();}catch{}
    return {committed:true};
   }
   throw Error('Emulator-Transaktion nach Konflikten nicht bestätigt.');
  }
 });
}
