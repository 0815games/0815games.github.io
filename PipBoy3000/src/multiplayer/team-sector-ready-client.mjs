// RTDB-LABOR: doppelseitige Vorbereitung und lokale Installationsmeldung.
// Kein sicherer Identitäts-/Weltbeweis: beide Clients können lügen, getrennte
// Reads sind nicht atomar, ein Serverbeleg installiert keine Spielwelt und
// ersetzt keine tab-/geräteübergreifende Save- oder Eingabesicherung.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const hex=(x,n)=>typeof x==='string'&&new RegExp(`^[a-f0-9]{${n}}$`).test(x);
const exact=(x,fields)=>obj(x)&&Object.keys(x).sort().join(',')===fields.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
function checkRecord(v){return exact(v,'id,revision,teamUntil,mapDigest,status')&&hex(v.id,32)&&Number.isSafeInteger(v.revision)&&v.revision>0&&
 Number.isSafeInteger(v.teamUntil)&&hex(v.mapDigest,64)&&['ready','installed'].includes(v.status);}
export function createTeamSectorReadyClient({network,getState,other}){
 const uid=network?.myId,session=network?.sessionId,state=getState?.();
 if(!id(uid)||!id(other)||uid===other||!id(session)||!obj(state))throw Error('Sektorvorbereitung nicht bereit.');
 const [a,b]=[uid,other].sort(),path=`experimentalTeamTravelReady/${a}/${b}`;
 const check=()=>{if(!network.db||!network.active||network.myId!==uid||network.sessionId!==session||network.auth?.currentUser?.uid!==uid||
  getState()!==state||state.isGameOver)throw Error('Sitzung oder Charakter geändert.');};
 const read=async member=>{check();const v=(await network.db.ref(`${path}/${member}/payload`).once('value')).val();check();
  if(v===null)return null;if(!checkRecord(v))throw Error('Sektorvorbereitung beschädigt.');return copy(v);};
 const same=(a,b)=>a&&b&&['id','revision','teamUntil','mapDigest'].every(k=>a[k]===b[k]);
 const write=async expected=>{
  check();const op=network.db.ref(`${path}/${uid}`).set({session,payload:copy(expected)});
  if(!op||typeof op.then!=='function')throw Error('Sektorvorbereitung nicht bestätigt.');await op;check();
 };
 const desired=(travel,mapDigest,status)=>{
  if(!obj(travel)||travel.status!=='accepted'||!hex(travel.id,32)||!Number.isSafeInteger(travel.revision)||travel.revision<1||
   !Number.isSafeInteger(travel.teamUntil)||!hex(mapDigest,64))throw Error('Sektorentscheidung ungültig.');
  return {id:travel.id,revision:travel.revision,teamUntil:travel.teamUntil,mapDigest,status};
 };
 return Object.freeze({
  readOwn:()=>read(uid),readOther:()=>read(other),
  async prepare(travel,mapDigest){
   const expected=desired(travel,mapDigest,'ready'),old=await read(uid);
   if(old?.id===expected.id){if(!same(old,expected))throw Error('Vorbereitung widersprüchlich.');return Object.freeze(old);}
   await write(expected);return Object.freeze(copy(expected));
  },
  async installed(travel,mapDigest){
   const expected=desired(travel,mapDigest,'installed'),old=await read(uid),otherRecord=await read(other);
   if(!same(old,expected)||!same(otherRecord,expected))throw Error('Beide Sektoren nicht vorbereitet.');
   if(old.status==='installed')return Object.freeze(old);
   await write(expected);return Object.freeze(copy(expected));
  }
 });
}
