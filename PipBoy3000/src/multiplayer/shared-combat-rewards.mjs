// ISOLIERTES LABOR, NICHT DEPLOYEN: Zwei Labor-Fortschrittskonten atomar
// abrechnen. Die Bindung MUSS beim Kampfstart durch eine vertrauenswürdige
// Autorität aus exklusiv gesperrten Charaktergenerationen ermittelt werden.
// Diese Datei schreibt KEINE echten Spielstände und modelliert weder Levelaufstieg,
// Quests, Ausrüstung noch Tod. Präfixe nur mit vertrauenswürdiger Labor-Tabelle. Root-Transaktionen/Journale skalieren nicht.
import {planChestInventory} from './chest-inventory-plan.mjs';
import {planCombatVitals} from './shared-combat-vitals.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const integer=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
export function normalizeCombatRewardBindings(bindings,players){
 if(!Array.isArray(bindings)||bindings.length!==2||!Array.isArray(players)||players.length!==2||
  bindings.some((b,i)=>!fields(b,'uid,slot,generation')||!key(b.uid)||b.uid!==players[i]?.uid||!integer(b.slot,0,4)||!id(b.generation))||
  bindings[0].uid===bindings[1].uid)throw Error('Belohnungsempfänger nicht bestätigt.');
 return copy(bindings);
}
function battle(root,teamId,battleId,allowFlee){
 const entry=root.coopCombatLab?.[teamId];
 if(!fields(entry,'battleId,status,stateJson')||entry.battleId!==battleId||!(entry.status==='won'||allowFlee&&entry.status==='fled')||typeof entry.stateJson!=='string'||entry.stateJson.length>131072)
  throw Error('Kampfsieg nicht bestätigt.');
 let state;try{state=JSON.parse(entry.stateJson);}catch{throw Error('Kampfsieg beschädigt.');}
 if(!obj(state)||state.id!==battleId||state.teamId!==teamId||state.status!==entry.status||!Array.isArray(state.players)||state.players.length!==2||
  (state.status==='won'&&(!obj(state.reward)||!integer(state.reward.xp,0,1000000)||!integer(state.reward.caps,0,1000000)||!obj(state.reward.items)))||
  (state.status==='fled'&&state.reward!==null))throw Error('Kampfbelohnung ungültig.');
 const binding=root.coopCombatRewardBindingsLab?.[teamId];
 if(!(fields(binding,'battleId,recipients')||(fields(binding,'battleId,recipients,vitalsRequired')&&binding.vitalsRequired===true))||binding.battleId!==battleId)throw Error('Belohnungsbindung fehlt.');
 const recipients=normalizeCombatRewardBindings(binding.recipients,state.players);
 if(state.status==='won'&&Object.keys(state.reward.items).sort().join(',')!==recipients.map(p=>p.uid).sort().join(','))throw Error('Kampfbeute ungültig.');
 return {state,recipients,vitalsRequired:binding.vitalsRequired===true};
}
function progress(root,recipient,catalog,reward,lootPolicy){
 const p=root.coopCombatProgressLab?.[`u_${recipient.uid}`]?.[`slot_${recipient.slot}`];
 if(!fields(p,'generation,revision,xp,caps,inventoryJson,maxSlots')||p.generation!==recipient.generation||
  !integer(p.revision,0,Number.MAX_SAFE_INTEGER-1)||!integer(p.xp,0,Number.MAX_SAFE_INTEGER-reward.xp)||
  !integer(p.caps,0,Number.MAX_SAFE_INTEGER-reward.caps)||!integer(p.maxSlots,0,1000)||
  typeof p.inventoryJson!=='string'||p.inventoryJson.length>131072)throw Error('Labor-Fortschritt nicht bestätigt.');
 let inventory;try{inventory=JSON.parse(p.inventoryJson);}catch{throw Error('Labor-Inventar beschädigt.');}
 const items=reward.items[recipient.uid];
 if(!Array.isArray(inventory)||inventory.length>p.maxSlots||!Array.isArray(items)||items.length>100||items.some(x=>typeof x==='string'?( !key(x)||x==='caps'):(!obj(x)||!lootPolicy)))throw Error('Kampfbeute ungültig.');
 if(inventory.some(e=>!obj(e)||!key(e.id)||!integer(e.count,1,10000)))throw Error('Labor-Inventar ungültig.');
 for(const item of items){
  if(typeof item==='string'){
   const plan=planChestInventory({inventory,loot:[{id:item,count:1}],itemDefs:catalog,maxSlots:p.maxSlots});
   if(plan.status!=='ready')throw Error('Kampfbeute nicht zustellbar.');inventory=plan.inventory;
  }else{
   const special=lootPolicy.verify(item);
   if(!Object.hasOwn(catalog,special.id)||catalog[special.id]?.type!=='weapon'||inventory.length>=p.maxSlots)
    throw Error('Besondere Kampfbeute nicht zustellbar.');
   inventory.push({...special,isNew:true});
  }
 }
 const inventoryJson=JSON.stringify(inventory);if(inventoryJson.length>131072)throw Error('Labor-Inventar zu groß.');
 return {...p,revision:p.revision+1,xp:p.xp+reward.xp,caps:p.caps+reward.caps,inventoryJson};
}
export function createSharedCombatRewardService({verifyIdentity,transact,itemDefs,lootPolicy}){
 if(typeof verifyIdentity!=='function'||typeof transact!=='function'||!obj(itemDefs)||(lootPolicy!==undefined&&(!obj(lootPolicy)||typeof lootPolicy.verify!=='function')))throw Error('Belohnungsdienst unvollständig.');
 const catalog=copy(itemDefs);
 async function settle(request,input,allowFlee){
  if(!fields(input,'teamId,battleId')||!id(input.teamId)||!id(input.battleId))throw Error('Abrechnung ungültig.');
  input={teamId:input.teamId,battleId:input.battleId};
  const identity=await verifyIdentity(request);if(!obj(identity)||!key(identity.uid)||!key(identity.session))throw Error('Identität ungültig.');
  const who={uid:identity.uid,session:identity.session};
  let invoked=false,result=null;
  const tx=await transact(root=>{
   invoked=true;result=null;if(!obj(root)||root.sessions?.[who.uid]?.id!==who.session)throw Error('Sitzung ungültig.');
   const {state,recipients,vitalsRequired}=battle(root,input.teamId,input.battleId,allowFlee);
   const vitalBinding=root.coopCombatVitalsBindingsLab?.[input.teamId];
   if((vitalsRequired||allowFlee)&&!vitalBinding)throw Error('Kampfwerte-Bindung fehlt.');
   if(vitalBinding&&!vitalsRequired)throw Error('Kampfwerte-Bindung unerwartet.');
   if(vitalBinding&&(!fields(vitalBinding,'battleId,values')||vitalBinding.battleId!==input.battleId||!Array.isArray(vitalBinding.values)||vitalBinding.values.length!==2))throw Error('Kampfwerte-Bindung beschädigt.');
   if(!recipients.some(r=>r.uid===who.uid))throw Error('Kein Kampfteilnehmer.');
   const old=root.coopCombatRewardReceiptsLab?.[input.battleId];
   if(old!==undefined){
    if(!fields(old,'teamId,battleId,recipients')||old.teamId!==input.teamId||old.battleId!==input.battleId||JSON.stringify(old.recipients)!==JSON.stringify(recipients))throw Error('Abrechnungsbeleg beschädigt.');
    result={status:'settled',battleId:input.battleId};return root;
   }
   const planned=state.status==='won'?recipients.map(r=>progress(root,r,catalog,state.reward,lootPolicy)):null;
   const vitals=vitalBinding?planCombatVitals(root,state,recipients,vitalBinding):null;
   const next=copy(root);if(next.coopCombatRewardReceiptsLab==null)next.coopCombatRewardReceiptsLab={};
   if(!obj(next.coopCombatRewardReceiptsLab))throw Error('Abrechnungsregister beschädigt.');
   recipients.forEach((r,i)=>{if(planned)next.coopCombatProgressLab[`u_${r.uid}`][`slot_${r.slot}`]=planned[i];
    if(vitals)next.coopCombatVitalsLab[`u_${r.uid}`][`slot_${r.slot}`]=vitals[i];});
   next.coopCombatRewardReceiptsLab[input.battleId]={teamId:input.teamId,battleId:input.battleId,recipients};
   result={status:'settled',battleId:input.battleId};return next;
  });
  if(!invoked||!result||tx?.committed!==true)throw Error('Abrechnung nicht bestätigt.');return Object.freeze(result);
 }
 return Object.freeze({settle:(request,input)=>settle(request,input,false),settleOutcome:(request,input)=>settle(request,input,true)});
}
