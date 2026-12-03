// SERVER-LABOR: bindet ausschließlich hypothetische Kampfwerte beim Start und
// plant die Übernahme nach Sieg/Flucht. KEINE echten Spielstände, Inventare,
// Ladevorgänge, Charakter-Sperren oder Permadeath-Entscheidungen. Die Quelle
// muss atomar/vertrauenswürdig sein; kein Altclient darf sie schreiben können.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const num=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const fields=(x,n)=>obj(x)&&Object.keys(x).sort().join(',')===n.split(',').sort().join(',');
const copy=x=>JSON.parse(JSON.stringify(x));
function validRecipient(r){return fields(r,'uid,slot,generation')&&key(r.uid)&&num(r.slot,0,4)&&id(r.generation);}
function readVitals(root,r){
 if(!validRecipient(r))throw Error('Kampfwerte-Bindung ungültig.');
 const v=root.coopCombatVitalsLab?.[`u_${r.uid}`]?.[`slot_${r.slot}`];
 if(!fields(v,'generation,revision,hp,maxHp,ammo,stimpacks')||v.generation!==r.generation||
  !num(v.revision,0,Number.MAX_SAFE_INTEGER-1)||!num(v.maxHp,1,100000)||!num(v.hp,1,v.maxHp)||
  !num(v.ammo,0,1000000)||!num(v.stimpacks,0,100000))throw Error('Labor-Kampfwerte ungültig.');
 return v;
}
function playerCheck(p,uid,baseline){
 if(!obj(p)||p.uid!==uid||p.maxHp!==baseline.maxHp||!num(p.hp,1,p.maxHp)||
  !num(p.ammo,0,baseline.ammo)||!num(p.stimpacks,0,baseline.stimpacks))throw Error('Kampfergebnis ungültig oder Tod ungeklärt.');
}
export function bindCombatVitals(root,state,recipients){
 if(!obj(root)||!obj(state)||!id(state.id)||state.status!=='active'||state.revision!==0||
  !Array.isArray(state.players)||state.players.length!==2||!Array.isArray(recipients)||recipients.length!==2)throw Error('Kampfwerte nicht bindbar.');
 const values=recipients.map((r,i)=>{const v=readVitals(root,r),p=state.players[i];playerCheck(p,r.uid,v);
  if(p.hp!==v.hp||p.ammo!==v.ammo||p.stimpacks!==v.stimpacks)throw Error('Kampfprofil veraltet.');return {recipient:copy(r),vitals:copy(v)};});
 if(recipients[0].uid===recipients[1].uid)throw Error('Kampfwerte-Bindung ungültig.');
 return {battleId:state.id,values};
}
export function planCombatVitals(root,state,recipients,binding){
 if(!obj(state)||!id(state.id)||!['won','fled'].includes(state.status)||!Array.isArray(state.players)||state.players.length!==2||
  !fields(binding,'battleId,values')||binding.battleId!==state.id||!Array.isArray(binding.values)||binding.values.length!==2||
  !Array.isArray(recipients)||recipients.length!==2)throw Error('Kampfabschluss nicht abrechenbar.');
 return binding.values.map((entry,i)=>{
  if(!fields(entry,'recipient,vitals')||!validRecipient(entry.recipient)||['uid','slot','generation'].some(k=>entry.recipient[k]!==recipients[i][k]))throw Error('Kampfwerte-Bindung beschädigt.');
  const current=readVitals(root,recipients[i]),original=entry.vitals;
  if(!fields(original,'generation,revision,hp,maxHp,ammo,stimpacks')||Object.keys(current).some(k=>current[k]!==original[k]))throw Error('Kampfwerte seit Beginn geändert.');
  const p=state.players[i];playerCheck(p,recipients[i].uid,original);
  return {...current,revision:current.revision+1,hp:p.hp,ammo:p.ammo,stimpacks:p.stimpacks};
 });
}
