// Labortransport für eine vorbereitete Hostkarte. Nicht vertrauenswürdig:
// Ein Host kann Karten fälschen; RTDB ist kein Welt-/Save-Autoritätsdienst.
// Keine Erzeugung, keine Freigabe, keine Übernahme nach Reload.
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const hex=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const coord=x=>Number.isInteger(x)&&x>=0&&x<10;
const copy=x=>JSON.parse(JSON.stringify(x));
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':object(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const biomes=['wasteland','forest','swamp','desert','mountain','city','jungle','glassed_crater','flooded_valley'];
export async function fingerprintTeamTarget(target,crypto=globalThis.crypto){
 if(!crypto?.subtle||typeof TextEncoder==='undefined')throw Error('Sektordigest nicht verfügbar.');
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(stable(target)));
 return [...new Uint8Array(bytes)].map(n=>n.toString(16).padStart(2,'0')).join('');
}
export function createTeamSectorTargetClient({network,getState,other,host,until,travel,isProtected,serverNow}){
 const uid=network?.myId,session=network?.sessionId,state=getState?.();
 if(!id(uid)||!id(other)||uid===other||![uid,other].includes(host)||!id(session)||!object(state)||!Number.isSafeInteger(until)||
  typeof travel?.read!=='function'||typeof isProtected!=='function'||typeof serverNow!=='function')throw Error('Zielkartentransport nicht bereit.');
 const [a,b]=[uid,other].sort(),path=`experimentalTeamTravelTarget/${a}/${b}`;
 const check=()=>{if(isProtected()!==true||!network.active||!network.db||network.myId!==uid||network.sessionId!==session||
  network.auth?.currentUser?.uid!==uid||getState()!==state||state.isGameOver)throw Error('Zielkartentransport nicht geschützt.');};
 const decision=async expected=>{check();const proposal=await travel.read();check();const now=await serverNow();check();
  if(!object(proposal)||proposal.status!=='accepted'||!hex(proposal.id)||!Number.isSafeInteger(proposal.revision)||proposal.revision<1||
   proposal.teamUntil!==until||!Number.isSafeInteger(proposal.deadline)||!Number.isSafeInteger(now)||now>=proposal.deadline||now>=until||
   !coord(proposal.toX)||!coord(proposal.toY)||(expected&&stable(expected)!==stable(proposal)))throw Error('Sektorentscheidung abgelaufen oder geändert.');return proposal;};
 const encode=(target,p)=>{
  if(!object(target)||Object.keys(target).sort().join(',')!=='biome,map,sector,seed'||!object(target.sector)||Object.keys(target.sector).sort().join(',')!=='x,y'||
   target.sector.x!==p.toX||target.sector.y!==p.toY||!Number.isSafeInteger(target.seed)||target.seed<=0||!biomes.includes(target.biome)||
   !Array.isArray(target.map)||target.map.length!==50||target.map.some(row=>!Array.isArray(row)||row.length!==50||row.some(t=>typeof t!=='string'||!/^[\x20-\x7e]$/.test(t))))
   throw Error('Zielkarte ungültig.');
  return {id:p.id,revision:p.revision,teamUntil:until,sectorX:p.toX,sectorY:p.toY,seed:target.seed,biome:target.biome,map:target.map.map(r=>r.join('')).join('')};
 };
 const decode=(v,p)=>{
  if(!object(v)||Object.keys(v).sort().join(',')!=='biome,id,map,revision,sectorX,sectorY,seed,teamUntil'||v.id!==p.id||v.revision!==p.revision||
   v.teamUntil!==until||v.sectorX!==p.toX||v.sectorY!==p.toY||!Number.isSafeInteger(v.seed)||v.seed<=0||!biomes.includes(v.biome)||
   typeof v.map!=='string'||!/^[\x20-\x7e]{2500}$/.test(v.map))throw Error('Zielkartendatensatz ungültig.');
  return {sector:{x:v.sectorX,y:v.sectorY},seed:v.seed,biome:v.biome,map:Array.from({length:50},(_,y)=>v.map.slice(y*50,y*50+50).split(''))};
 };
 const load=async allowWaiting=>{
  const p=await decision(),snapshot=await network.db.ref(`${path}/payload`).once('value');check();await decision(p);const value=snapshot.val();
  // A previous proposal may still occupy the one-slot register. It cannot
  // authorise a new map; wait for the host rather than treating it as one.
  if(allowWaiting&&(value===null||(object(value)&&hex(value.id)&&value.id!==p.id)))return null;
  return decode(value,p);
 };
 return Object.freeze({
  async publish(target){
   if(uid!==host)throw Error('Nur der Gastgeber veröffentlicht die Zielkarte.');const p=await decision(),payload=encode(copy(target),p);
   const op=network.db.ref(path).set({session,payload});if(!op||typeof op.then!=='function')throw Error('Zielkarte nicht bestätigt.');
   await op;check();await decision(p);const actual=(await network.db.ref(`${path}/payload`).once('value')).val();check();await decision(p);
   if(stable(actual)!==stable(payload))throw Error('Zielkarte nicht bestätigt.');return decode(actual,p);
  },
  load:()=>load(false),
  tryLoad:()=>load(true)
 });
}
