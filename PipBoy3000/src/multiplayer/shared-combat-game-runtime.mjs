// LABOR-BRÜCKE: Verbindet den gemeinsamen Kampfkern (Client, Presenter,
// UI.openCoopCombatView, Belohnungsabrechnung) mit dem echten Spielobjekt
// (Game, Network, CoopWalkActionGuard). Kein Produktivpfad: erfordert einen
// authentifizierten Labor-HTTP-Transport und aktive CoopWalkActionGuard-Sperre.
import {createSharedCombatCommandStore,createSharedCombatClient} from './shared-combat-client.mjs';
import {createSharedCombatPresenter} from './shared-combat-presenter.mjs';
import {planChestInventory} from './chest-inventory-plan.mjs';

const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const validUid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const copy=x=>JSON.parse(JSON.stringify(x));

async function sessionTagFor(crypto,uid,session,slot,name){
 if(!crypto?.subtle||typeof crypto.subtle.digest!=='function')throw Error('Kampf-Fingerabdruck nicht verfügbar.');
 const bytes=new TextEncoder().encode(JSON.stringify(['pipboy-shared-combat-v1',uid,session,slot,name]));
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 if(!(digest instanceof ArrayBuffer)||digest.byteLength!==32)throw Error('Kampf-Fingerabdruck ungültig.');
 return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('');
}

function countItem(inventory,itemId){
 return inventory.reduce((sum,item)=>sum+(item?.id===itemId&&int(item.count,1,10000)?item.count:0),0);
}

function consumeItem(inventory,itemId,amount){
 if(amount<=0)return inventory;
 let remaining=amount;
 const next=[];
 for(const entry of inventory){
  const item=copy(entry);
  if(remaining>0&&item?.id===itemId&&int(item.count,1,10000)){
   const take=Math.min(item.count,remaining);
   item.count-=take;remaining-=take;
   if(item.count>0)next.push(item);
  }else next.push(item);
 }
 if(remaining!==0)throw Error('Kampfverbrauch passt nicht zum Inventar.');
 return next;
}

function detectAmmoId(game){
 const weapon=game.state?.equip?.weapon;
 if(weapon&&typeof weapon.ammoType==='string'&&weapon.ammoType)return weapon.ammoType;
 const def=weapon?.id&&game.items?game.items[weapon.id]:null;
 if(def&&typeof def.ammoType==='string'&&def.ammoType)return def.ammoType;
 return 'ammo';
}

function maxInventorySlots(game){
 if(typeof game.getMaxSlots==='function'){
  const slots=game.getMaxSlots();
  if(int(slots,1,1000))return slots;
 }
 return 100;
}

export async function createSharedCombatGameRuntime({
 window,http,teamId,identity:providedIdentity,crypto,indexedDB,itemDefs,lootPolicy,onSettled,
 schedule=setTimeout,cancel=clearTimeout,pollInterval=2000
}={}){
 if(!window||!window.Game||!window.Network||!window.UI||typeof window.UI.openCoopCombatView!=='function'||
  !window.CoopWalkActionGuard||typeof window.CoopWalkActionGuard.isBlocked!=='function'||
  typeof window.CoopWalkActionGuard.generation!=='function')
  throw Error('Spielkern für gemeinsamen Kampf unvollständig.');
 if(!http||['startLabCombat','actLabCombat','readLabCombat','resolveLabCombat','settleLabCombat','settleLabCombatOutcome'].some(k=>typeof http[k]!=='function'))
  throw Error('Kampftransport unvollständig.');
 if(!id(teamId))throw Error('Trupp-ID ungültig.');
 const cryptoImpl=crypto||window.crypto;
 if(!cryptoImpl||typeof cryptoImpl.getRandomValues!=='function')throw Error('Krypto für gemeinsamen Kampf fehlt.');
 const idb=indexedDB||window.indexedDB;
 if(!idb||typeof idb.open!=='function')throw Error('IndexedDB für gemeinsamen Kampf fehlt.');
 if(lootPolicy!==undefined&&(!obj(lootPolicy)||typeof lootPolicy.verify!=='function'))throw Error('Beutepolitik ungültig.');
 if(onSettled!==undefined&&typeof onSettled!=='function')throw Error('Abschluss-Callback ungültig.');

 const network=window.Network,game=window.Game,stateRef=game.state;
 const catalog=copy(itemDefs||game.items||{});
 if(!obj(catalog))throw Error('Itemkatalog ungültig.');
 if(!network.active||!validUid(network.myId)||typeof network.sessionId!=='string'||!network.sessionId||
  !network.auth||!network.auth.currentUser||network.auth.currentUser.uid!==network.myId||
  !obj(stateRef)||stateRef.isGameOver||!int(stateRef.saveSlot,0,4)||
  typeof stateRef.playerName!=='string'||!stateRef.playerName)
  throw Error('Aktive Sitzung für gemeinsamen Kampf erforderlich.');
 if(window.CoopWalkActionGuard.isBlocked()!==true)throw Error('Trupp-Aktionssperre für gemeinsamen Kampf erforderlich.');

 const uid=network.myId,session=network.sessionId,slot=stateRef.saveSlot,name=stateRef.playerName;
 const guardGeneration=window.CoopWalkActionGuard.generation();
 const sessionTag=await sessionTagFor(cryptoImpl,uid,session,slot,name);
 const isCurrent=()=>{
  if(providedIdentity){try{providedIdentity.check();}catch{return false;}}
  return !!(network.active&&network.myId===uid&&network.sessionId===session&&
   network.auth&&network.auth.currentUser&&network.auth.currentUser.uid===uid&&
   game.state===stateRef&&!stateRef.isGameOver&&stateRef.saveSlot===slot&&stateRef.playerName===name&&
   window.CoopWalkActionGuard.isBlocked()===true&&window.CoopWalkActionGuard.generation()===guardGeneration);
 };
 const getIdentity=()=>{
  if(!isCurrent())throw Error('Kampfsitzung oder Charakter geändert.');
  return {account:uid,session,sessionTag};
 };

 const store=createSharedCombatCommandStore(idb);
 const client=createSharedCombatClient({store,getIdentity,transport:http,crypto:cryptoImpl});

 let activeBattleId=null,settledBattleId=null,settling=false,opened=false;
 const appliedBattles=new Set();

 const presenter=createSharedCombatPresenter({
  client,ui:window.UI,teamId,uid,isCurrent,
  canClose:()=>!settling&&settledBattleId!==null&&settledBattleId===activeBattleId,
  schedule,cancel,pollInterval
 });

 function planStateDelta(battle){
  if(!obj(battle)||!id(battle.id)||battle.teamId!==teamId||!['won','fled'].includes(battle.status))
   throw Error('Kampfabschluss nicht abrechenbar.');
  const me=Array.isArray(battle.players)?battle.players.find(p=>p?.uid===uid):null;
  if(!me||!int(me.hp,1,100000)||!int(me.maxHp,me.hp,100000)||!int(me.stimpacks,0,100000)||!int(me.ammo,0,1000000))
   throw Error('Eigene Kampfwerte ungültig.');
  const currentInv=Array.isArray(stateRef.inventory)?copy(stateRef.inventory):[];
  let nextInv=currentInv;
  const currentStimpacks=countItem(nextInv,'stimpack');
  if(currentStimpacks>me.stimpacks)nextInv=consumeItem(nextInv,'stimpack',currentStimpacks-me.stimpacks);
  const ammoId=detectAmmoId(game);
  if(me.ranged===true){
   const currentAmmo=countItem(nextInv,ammoId);
   if(currentAmmo>me.ammo)nextInv=consumeItem(nextInv,ammoId,currentAmmo-me.ammo);
  }
  let xpGain=0,capsGain=0,lootItems=[];
  if(battle.status==='won'){
   if(!obj(battle.reward)||!int(battle.reward.xp,0,1000000)||!int(battle.reward.caps,0,1000000)||!obj(battle.reward.items))
    throw Error('Kampfbelohnung ungültig.');
   xpGain=battle.reward.xp;
   capsGain=battle.reward.caps;
   const rawItems=battle.reward.items[uid];
   if(!Array.isArray(rawItems)||rawItems.length>100)throw Error('Kampfbeute ungültig.');
   const maxSlots=maxInventorySlots(game);
   for(const item of rawItems){
    if(typeof item==='string'){
     const plan=planChestInventory({inventory:nextInv,loot:[{id:item,count:1}],itemDefs:catalog,maxSlots});
     if(plan.status!=='ready')throw Error('Kampfbeute passt nicht ins Inventar.');
     nextInv=plan.inventory;
     lootItems.push(item);
    }else{
     if(!lootPolicy)throw Error('Besondere Beute ohne Politik nicht zulässig.');
     const special=lootPolicy.verify(item);
     if(!Object.hasOwn(catalog,special.id)||catalog[special.id]?.type!=='weapon'||nextInv.length>=maxSlots)
      throw Error('Besondere Kampfbeute passt nicht ins Inventar.');
     nextInv.push({...special,isNew:true});
     lootItems.push(special);
    }
   }
  }
  const maxHp=int(stateRef.maxHp,1,100000)?stateRef.maxHp:me.maxHp;
  const nextHp=Math.min(maxHp,me.hp);
  const baseXp=int(stateRef.xp,0,Number.MAX_SAFE_INTEGER-xpGain)?stateRef.xp:0;
  const baseCaps=int(stateRef.caps,0,Number.MAX_SAFE_INTEGER-capsGain)?stateRef.caps:0;
  return {
   battleId:battle.id,status:battle.status,nextHp,
   nextXp:baseXp+xpGain,nextCaps:baseCaps+capsGain,
   xpGain,capsGain,lootItems,nextInv,ammoId
  };
 }

 return Object.freeze({
  client,presenter,getIdentity,isCurrent,
  getActiveBattleId:()=>activeBattleId,
  getSettledBattleId:()=>settledBattleId,
  async start(encounterId){
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   if(opened)throw Error('Kampfansicht bereits geöffnet.');
   const started=await client.begin('start',{teamId,encounterId});
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   activeBattleId=started.battleId;
   const view=await presenter.open();
   opened=true;
   presenter.startPolling();
   return {started,view};
  },
  async openExisting(){
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   if(opened)throw Error('Kampfansicht bereits geöffnet.');
   const recovered=await presenter.recover();
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   activeBattleId=recovered.id;
   const view=await presenter.open();
   opened=true;
   presenter.startPolling();
   return {state:recovered,view};
  },
  async settleAndApply(){
   if(settling)throw Error('Kampfabrechnung läuft bereits.');
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   if(await client.pending())throw Error('Offener Kampfvorgang muss zuerst geklärt werden.');
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   const battle=await client.read(teamId);
   if(!isCurrent())throw Error('Kampfsitzung geändert.');
   if(activeBattleId&&battle.id!==activeBattleId)throw Error('Kampfgeneration geändert.');
   activeBattleId=battle.id;
   if(appliedBattles.has(battle.id)){
    settledBattleId=battle.id;
    return {status:'settled',battleId:battle.id,alreadyApplied:true};
   }
   if(!['won','fled'].includes(battle.status))throw Error('Kampf kann nicht abgerechnet werden.');
   const planned=planStateDelta(battle);
   settling=true;
   try{
    const settlement=battle.status==='won'
     ? await http.settleLabCombat({teamId,battleId:battle.id})
     : await http.settleLabCombatOutcome({teamId,battleId:battle.id});
    if(!isCurrent())throw Error('Kampfsitzung nach Abrechnung geändert.');
    if(!settlement||settlement.status!=='settled'||settlement.battleId!==battle.id)
     throw Error('Kampfabrechnung nicht bestätigt.');
    stateRef.hp=planned.nextHp;
    stateRef.xp=planned.nextXp;
    stateRef.caps=planned.nextCaps;
    stateRef.inventory=planned.nextInv;
    if(stateRef.ammo!==undefined)stateRef.ammo=countItem(planned.nextInv,planned.ammoId);
    appliedBattles.add(battle.id);
    settledBattleId=battle.id;
   }finally{settling=false;}
   if(onSettled)await onSettled(battle,planned);
   if(opened){
    presenter.stopPolling();
    try{presenter.close();}finally{opened=false;}
   }
   return {status:'settled',battleId:battle.id,applied:planned};
  },
  stop(){
   presenter.stopPolling();
   if(opened&&settledBattleId!==null&&settledBattleId===activeBattleId){
    presenter.close();
    opened=false;
   }
  }
 });
}
