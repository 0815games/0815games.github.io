// EXPERIMENTELL: Firebase-Entscheidung über einen gemeinsamen Sektorwechsel.
// Kein Weltwechsel, keine Savesperre, keine vertrauenswürdige Positionsquelle.
// Nur die unveröffentlichten RTDB-Regeln erzwingen die Antwortberechtigung;
// ein akzeptierter Datensatz ist kein Nachweis, dass beide bereits bewegt sind.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const rid=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const coord=x=>Number.isInteger(x)&&x>=0&&x<10;
const exact=(x,keys)=>obj(x)&&Object.keys(x).sort().join(',')===keys.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
const fields='id,revision,initiator,fromX,fromY,toX,toY,teamUntil,deadline,status';
function validate(value,a,b,until){
 if(!exact(value,fields)||!rid(value.id)||!Number.isSafeInteger(value.revision)||value.revision<1||value.revision>1000000||
  ![a,b].includes(value.initiator)||![value.fromX,value.fromY,value.toX,value.toY].every(coord)||
  Math.abs(value.fromX-value.toX)+Math.abs(value.fromY-value.toY)!==1||value.teamUntil!==until||
  !Number.isSafeInteger(value.deadline)||value.deadline>until||!['pending','accepted','declined','cancelled','expired'].includes(value.status))
  throw Error('Sektorwechsel-Datensatz ungültig.');
 return value;
}
export function createTeamSectorTravelClient({network,getState,other,until,serverNow,crypto=globalThis.crypto}){
 const uid=network?.myId,session=network?.sessionId,state=getState?.();
 if(!id(uid)||!id(other)||uid===other||!id(session)||!obj(state)||!Number.isSafeInteger(until)||
  typeof serverNow!=='function'||!crypto||typeof crypto.getRandomValues!=='function')throw Error('Sektorwechsel nicht bereit.');
 const [a,b]=[uid,other].sort(),path=`experimentalTeamTravel/${a}/${b}`;
 const check=()=>{if(!network.db||!network.active||network.myId!==uid||network.sessionId!==session||
  network.auth?.currentUser?.uid!==uid||getState()!==state||state.isGameOver)throw Error('Sitzung oder Charakter geändert.');};
 const location=()=>{
  if(state.view!=='map'||state.enemy||state.inDialog||state.dungeonLevel||!coord(state.sector?.x)||!coord(state.sector?.y))
   throw Error('Sektorwechsel nur auf freier Karte.');
  return {x:state.sector.x,y:state.sector.y};
 };
 const time=async()=>{const now=await serverNow();check();if(!Number.isSafeInteger(now)||now>=until)throw Error('Truppzeit nicht bestätigt.');return now;};
 const read=async()=>{
  check();const snapshot=await network.db.ref(`${path}/payload`).once('value');check();const value=snapshot.val();
  if(value===null)return null;
  // Frühere Truppgenerationen können einen Abschluss zurücklassen. Für einen
  // neuen Vorschlag bleibt die Revision sichtbar; sie autorisiert nichts.
  if(!obj(value)||!Number.isSafeInteger(value.teamUntil))throw Error('Sektorwechsel-Datensatz ungültig.');
  return copy(validate(value,a,b,value.teamUntil));
 };
 const send=async payload=>{
  check();const operation=network.db.ref(path).set({session,payload:copy(payload)});
  if(!operation||typeof operation.then!=='function')throw Error('Sektorwechsel nicht bestätigt.');
  await operation;check();
 };
 const makeId=()=>{const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return [...bytes].map(x=>x.toString(16).padStart(2,'0')).join('');};
 return Object.freeze({
  read,
  async request(toX,toY){
   check();const origin=location();if(!coord(toX)||!coord(toY)||Math.abs(origin.x-toX)+Math.abs(origin.y-toY)!==1)throw Error('Ungültiger Zielsektor.');
   const previous=await read(),now=await time();check();const current=location();
   if(current.x!==origin.x||current.y!==origin.y)throw Error('Sektor während Anfrage geändert.');
   if(previous?.status==='pending'&&previous.teamUntil===until&&previous.deadline>now)throw Error('Sektorwechsel bereits offen.');
   if(previous?.status==='accepted'&&previous.teamUntil===until&&(origin.x!==previous.toX||origin.y!==previous.toY))throw Error('Vorheriger Sektorwechsel nicht abgeschlossen.');
   const next={id:makeId(),revision:(previous?.revision||0)+1,initiator:uid,fromX:origin.x,fromY:origin.y,toX,toY,teamUntil:until,deadline:Math.min(now+30000,until),status:'pending'};
   validate(next,a,b,until);if(next.deadline<=now)throw Error('Truppzeit nicht bestätigt.');await send(next);return Object.freeze(copy(next));
  },
  async respond(observed,decision){
   check();const proposal=copy(validate(observed,a,b,until));if(proposal.status!=='pending'||!['accepted','declined','cancelled','expired'].includes(decision))throw Error('Sektorantwort ungültig.');
   const here=location(),now=await time();
   if((decision==='accepted'||decision==='declined')&&(proposal.initiator===uid||proposal.deadline<=now))throw Error('Sektorantwort nicht erlaubt.');
   if(decision==='cancelled'&&proposal.initiator!==uid)throw Error('Sektorabbruch nicht erlaubt.');
   if(decision==='expired'&&proposal.deadline>now)throw Error('Sektorwechsel noch nicht abgelaufen.');
   if(decision==='accepted'&&(here.x!==proposal.fromX||here.y!==proposal.fromY||location().x!==here.x||location().y!==here.y))throw Error('Ausgangssektor geändert.');
   const next={...proposal,status:decision};await send(next);return Object.freeze(copy(next));
  }
 });
}
