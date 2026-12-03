// LABOR – NICHT DEPLOYEN. Atomarer Kampfkern, keine echte Kampfsitzung.
// getEncounter/authorizeAction müssen die vertrauenswürdige Gegnerbegegnung,
// beide Charakterprofile, Bereitschaft, Sektor und Inventar prüfen. Solche
// produktiven Datenquellen existieren noch nicht; RTDB-Root-CAS skaliert nicht.
// Dieser Dienst verteilt/speichert KEINE Belohnungen in echten Spielständen.
import {randomBytes,createHmac} from 'node:crypto';
import {assertActiveTeam} from './team-authority.mjs';
import {startSharedCombat,advanceSharedCombat} from './shared-combat-engine.mjs';
import {normalizeCombatRewardBindings} from './shared-combat-rewards.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
function stream(seed){let n=0;return ()=>createHmac('sha256',seed).update(String(n++)).digest().readUInt32BE(0)/0x100000000;}
function decode(entry,teamId){
 if(!fields(entry,'battleId,status,stateJson')||!id(entry.battleId)||typeof entry.stateJson!=='string'||entry.stateJson.length>131072)throw Error('Kampfregister beschädigt.');
 let state;try{state=JSON.parse(entry.stateJson);}catch{throw Error('Kampfregister beschädigt.');}
 if(!obj(state)||state.id!==entry.battleId||state.status!==entry.status||state.teamId!==teamId||!['active','won','fled','down'].includes(state.status))throw Error('Kampfregister beschädigt.');
 return state;
}
function register(root,name,keyName){
 if(root[name]==null)root[name]={};if(!obj(root[name]))throw Error('Kampfregister beschädigt.');
 if(root[name][keyName]==null)root[name][keyName]={};if(!obj(root[name][keyName]))throw Error('Kampfregister beschädigt.');return root[name][keyName];
}
export function createSharedCombatService({verifyIdentity,transact,readSnapshot,getEncounter,authorizeAction,getRewardBindings,lootPolicy,now=Date.now}){
 if([verifyIdentity,transact,readSnapshot,getEncounter,authorizeAction,now].some(f=>typeof f!=='function')||(getRewardBindings!==undefined&&typeof getRewardBindings!=='function')||(lootPolicy!==undefined&&(!obj(lootPolicy)||typeof lootPolicy.roll!=='function')))throw Error('Kampfdienst unvollständig.');
 async function actor(req){const value=await verifyIdentity(req);if(!obj(value)||!key(value.uid)||!key(value.session))throw Error('Kampfidentität ungültig.');return value;}
 async function command(req,input,kind){
  if(!id(req?.operationId)||!obj(input)||!id(input.teamId))throw Error('Kampfbefehl ungültig.');
  if(kind==='start'&&(!fields(input,'teamId,encounterId')||!id(input.encounterId)))throw Error('Kampfstart ungültig.');
  if(kind==='action'&&(!fields(input,input.action==='attack'?'teamId,battleId,revision,action,part':'teamId,battleId,revision,action')||
   !id(input.battleId)||!Number.isSafeInteger(input.revision)||input.revision<0||!['attack','heal','flee'].includes(input.action)))throw Error('Kampfaktion ungültig.');
  const who=await actor(req),op=req.operationId,actionInput=copy(input),fingerprint=JSON.stringify([kind,actionInput]);
  const battleId=randomBytes(16).toString('hex'),seed=randomBytes(32);let result=null,invoked=false;
  const tx=await transact(root=>{
   invoked=true;result=null;const team=assertActiveTeam(root,actionInput.teamId,who,now());
   const previous=root.coopCombatOperationsLab?.[`u_${who.uid}`]?.[`op_${op}`];
   if(previous!=null){
    if(!fields(previous,'session,fingerprint,result')||previous.session!==who.session||previous.fingerprint!==fingerprint||!obj(previous.result))throw Error('Kampfvorgang anders verwendet.');
    // Historisches Ergebnis, kein Nachweis, dass der Kampf noch aktiv ist.
    result=copy(previous.result);return root;
   }
   let state,bindings=null;
   if(kind==='start'){
    if(root.coopCombatEncounterLab?.[actionInput.teamId]?.[actionInput.encounterId]!==undefined)throw Error('Begegnung bereits verwendet.');
    const existing=root.coopCombatLab?.[actionInput.teamId];
    if(existing!=null){const status=decode(existing,actionInput.teamId).status;
     throw Error(status==='active'?'Trupp ist bereits im Kampf.':'Kampfabschluss noch nicht abgerechnet.');
    }
    const found=getEncounter(root,team,who,actionInput.encounterId,now());
    if(!obj(found)||!Array.isArray(found.players)||found.players.length!==2||found.players[0]?.uid!==team.host||found.players[1]?.uid!==team.guest)
     throw Error('Begegnung oder Teilnehmer nicht bestätigt.');
    state=startSharedCombat({id:battleId,teamId:team.id,sectorX:found.sectorX,sectorY:found.sectorY,enemy:found.enemy,players:found.players});
    if(getRewardBindings)bindings=normalizeCombatRewardBindings(getRewardBindings(root,team,who,state),state.players);
   }else{
    const entry=root.coopCombatLab?.[actionInput.teamId];if(!entry)throw Error('Kampfgeneration ungültig.');
    const current=decode(entry,actionInput.teamId);if(current.id!==actionInput.battleId)throw Error('Kampfgeneration ungültig.');
    if(authorizeAction(root,team,who,current,now())!==true)throw Error('Kampfzustand nicht bestätigt.');
    state=advanceSharedCombat(current,{uid:who.uid,revision:actionInput.revision,action:actionInput.action,part:actionInput.part},stream(seed),lootPolicy);
   }
   const next=copy(root);if(next.coopCombatLab==null)next.coopCombatLab={};if(!obj(next.coopCombatLab))throw Error('Kampfregister beschädigt.');
   const stateJson=JSON.stringify(state);if(stateJson.length>131072)throw Error('Kampfzustand zu groß.');
   next.coopCombatLab[actionInput.teamId]={battleId:state.id,status:state.status,stateJson};
   if(kind==='start'){
    register(next,'coopCombatEncounterLab',actionInput.teamId)[actionInput.encounterId]=state.id;
    if(bindings){if(next.coopCombatRewardBindingsLab==null)next.coopCombatRewardBindingsLab={};
     if(!obj(next.coopCombatRewardBindingsLab)||next.coopCombatRewardBindingsLab[actionInput.teamId]!==undefined)throw Error('Belohnungsbindung bereits vorhanden.');
     next.coopCombatRewardBindingsLab[actionInput.teamId]={battleId:state.id,recipients:bindings};}
   }
   result={battleId:state.id,revision:state.revision,status:state.status};
   register(next,'coopCombatOperationsLab',`u_${who.uid}`)[`op_${op}`]={session:who.session,fingerprint,result:copy(result)};return next;
  });
  if(!invoked||!result||tx?.committed!==true)throw Error('Kampfvorgang nicht bestätigt.');return Object.freeze(result);
 }
 return Object.freeze({start:(request,input)=>command(request,input,'start'),act:(request,input)=>command(request,input,'action'),
  async read(req,teamId){
   if(!id(teamId))throw Error('Trupp ungültig.');const who=await actor(req),root=await readSnapshot(),team=assertActiveTeam(root,teamId,who,now()),entry=root.coopCombatLab?.[teamId];
   if(!entry)throw Error('Kampf nicht bestätigt.');const state=decode(entry,teamId);
   if(authorizeAction(root,team,who,state,now())!==true)throw Error('Kampf nicht bestätigt.');return copy(state);
  }
 });
}
