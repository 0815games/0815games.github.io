// LABOR-BRÜCKE: Verdrahtet den Slotjournal-Übergang mit den echten
// Spiel-Objekten (Game, Network, Guards, WorldGen). Kein Produktivpfad:
// Der Aufrufer muss einen authentifizierten Slot-Transport (z. B. den
// Team-HTTP-Client gegen einen Emulator) liefern; GitHub Pages allein
// stellt keinen Backend-Endpunkt bereit. Die Bootmarker-/Sperrlogik
// bleibt konservativ: Nach Erfolg bleibt die Heimat gesperrt.
import {createGuestTransitionGuards} from './guest-transition-guards.mjs';
import {createGuestSlotBootFence} from './guest-slot-boot-fence.mjs';
import {createGuestSlotExclusiveScope} from './guest-slot-exclusive-scope.mjs';
import {createGuestSlotJournal,createGuestSlotJournalStore} from './guest-slot-journal.mjs';
import {createGuestSlotRecoveryFlow} from './guest-slot-recovery-flow.mjs';
import {createGuestSlotTransitionAdapter} from './guest-slot-transition-adapter.mjs';
import {createGuestWorldSwap} from './guest-world-swap.mjs';
import {createTeamSwapIdentity} from './team-swap-identity.mjs';
import {fingerprintSlotSnapshotWeb} from './slot-snapshot-fingerprint.mjs';

const copy=x=>JSON.parse(JSON.stringify(x));
const validUid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);

async function sessionTagFor(crypto,uid,session,slot,name){
 if(!crypto?.subtle||typeof crypto.subtle.digest!=='function')throw Error('Sitzungs-Fingerabdruck nicht verfügbar.');
 const bytes=new TextEncoder().encode(JSON.stringify(['pipboy-guest-slot-v1',uid,session,slot,name]));
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 if(!(digest instanceof ArrayBuffer)||digest.byteLength!==32)throw Error('Sitzungs-Fingerabdruck ungültig.');
 return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('');
}

// Erzeugt die vollständige Verdrahtung für einen Gast-Slotübergang auf
// einem echten Spielkern. `http` muss die Labor-Slotmethoden des
// Team-HTTP-Clients bereitstellen (acquireLabSlot, writeLabSlot,
// resolveLabSlot, releaseLabSlot, adoptLabSlot, recoverLabSlotBoundary,
// readLabSlot). Die Rückgabe enthält den fertigen Transition-Adapter
// sowie die Bausteine für Tests und Recovery.
export async function createGuestSlotGameRuntime({window,http,identity:providedIdentity,crypto,indexedDB,experimentalJournalRelease=false}={}){
 if(!window||!window.Game||!window.Network||!window.CoopInputGuard||!window.CoopSaveGuard||
  !window.CoopGuestSaveBridge||!window.CoopReloadBarrier||!window.WorldGen||!window.localStorage)
  throw Error('Spielkern für Slotübergang unvollständig.');
 if(!http||['acquireLabSlot','writeLabSlot','resolveLabSlot','releaseLabSlot','adoptLabSlot','recoverLabSlotBoundary','readLabSlot'].some(k=>typeof http[k]!=='function'))
  throw Error('Slot-Transport unvollständig.');
 const network=window.Network,game=window.Game;
 const cryptoImpl=crypto||window.crypto;
 if(!cryptoImpl||typeof cryptoImpl.getRandomValues!=='function')throw Error('Krypto für Slotübergang fehlt.');
 const idb=indexedDB||window.indexedDB;
 if(!idb||typeof idb.open!=='function')throw Error('IndexedDB für Slotjournal fehlt.');
 const state=game.state;
 if(!network.active||!validUid(network.myId)||typeof network.sessionId!=='string'||!network.sessionId||
  !network.auth||!network.auth.currentUser||network.auth.currentUser.uid!==network.myId||
  !state||state.isGameOver||!Number.isInteger(state.saveSlot)||state.saveSlot<0||state.saveSlot>4||
  typeof state.playerName!=='string'||!state.playerName)
  throw Error('Aktive Sitzung für Slotübergang erforderlich.');
 const uid=network.myId,session=network.sessionId,slot=state.saveSlot,name=state.playerName;
 const sessionTag=await sessionTagFor(cryptoImpl,uid,session,slot,name);
 const getIdentity=()=>{
  if(!network.active||network.myId!==uid||network.sessionId!==session||
   !network.auth||!network.auth.currentUser||network.auth.currentUser.uid!==uid||
   game.state?.saveSlot!==slot||game.state?.playerName!==name||game.state?.isGameOver)
   throw Error('Sitzung oder Charakter geändert.');
  return {account:uid,session,sessionTag};
 };
 const store=createGuestSlotJournalStore(idb);
 const journal=createGuestSlotJournal({store,getIdentity,crypto:cryptoImpl,
  acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,
  release:http.releaseLabSlot,adopt:http.adoptLabSlot,recoverBoundary:http.recoverLabSlotBoundary});
 const guards=createGuestTransitionGuards(window.CoopInputGuard,window.CoopSaveGuard);
 const fence=createGuestSlotBootFence({storage:window.localStorage,journal});
 const isLocked=()=>window.CoopInputGuard.isLocked()&&window.CoopSaveGuard.isLocked();
 const swap=createGuestWorldSwap(game,window.WorldGen,isLocked);
 const identity=providedIdentity||await createTeamSwapIdentity({network,getState:()=>game.state,isLocked,crypto:cryptoImpl});
 if(!identity||typeof identity.check!=='function'||typeof identity.install!=='function')throw Error('Truppidentität für Slotübergang fehlt.');
 const adapter=createGuestSlotTransitionAdapter({guards,fence,journal,experimentalJournalRelease,
  readSlot:http.readLabSlot,
  fingerprint:save=>fingerprintSlotSnapshotWeb(copy(save),cryptoImpl),
  getState:()=>game.state,
  isCurrent:()=>{try{identity.check();return true;}catch{return false;}},
  isProtected:()=>window.CoopSaveGuard.isLocked(),
  flushExisting:()=>network.flushSavesForSlot(game.state.saveSlot),
  saveBridge:window.CoopGuestSaveBridge,
  installGuest:(...args)=>identity.install(swap.installGuest,...args),
  installHome:(...args)=>identity.install(swap.installHome,...args)});
 return Object.freeze({transition:adapter.transition,adapter,guards,fence,journal,swap,identity,
  getStage:adapter.getStage,getIdentity});
}

// Erzeugt die Labor-Wiederherstellung nach Reload/Abbruch auf einem echten
// Spielkern. Sperrt Eingabe und Save-Guard konservativ, nutzt optional
// originweite Web Locks und installiert die bestätigte Heimat über die
// neu gebundene Truppidentität. Der Bootmarker bleibt stehen.
export async function createGuestSlotRecoveryRuntime({window,http,identity:providedIdentity,crypto,indexedDB,locks,reacquireReleased=false}={}){
 if(!window||!window.Game||!window.Network||!window.CoopInputGuard||!window.CoopSaveGuard||
  !window.CoopReloadBarrier||!window.WorldGen||!window.localStorage)
  throw Error('Spielkern für Slot-Recovery unvollständig.');
 if(!http||['acquireLabSlot','writeLabSlot','resolveLabSlot','releaseLabSlot','adoptLabSlot','recoverLabSlotBoundary','readLabSlot'].some(k=>typeof http[k]!=='function'))
  throw Error('Slot-Transport unvollständig.');
 const network=window.Network,game=window.Game;
 const cryptoImpl=crypto||window.crypto;
 if(!cryptoImpl||typeof cryptoImpl.getRandomValues!=='function')throw Error('Krypto für Slot-Recovery fehlt.');
 const idb=indexedDB||window.indexedDB;
 if(!idb||typeof idb.open!=='function')throw Error('IndexedDB für Slot-Recovery fehlt.');
 const state=game.state;
 if(!network.active||!validUid(network.myId)||typeof network.sessionId!=='string'||!network.sessionId||
  !network.auth||!network.auth.currentUser||network.auth.currentUser.uid!==network.myId||
  !state||state.isGameOver||!Number.isInteger(state.saveSlot)||state.saveSlot<0||state.saveSlot>4||
  typeof state.playerName!=='string'||!state.playerName)
  throw Error('Aktive Sitzung für Slot-Recovery erforderlich.');
 if(!window.CoopInputGuard.isLocked())window.CoopInputGuard.lock();
 if(!window.CoopSaveGuard.isLocked())window.CoopSaveGuard.lock();
 const uid=network.myId,session=network.sessionId,slot=state.saveSlot,name=state.playerName;
 const sessionTag=await sessionTagFor(cryptoImpl,uid,session,slot,name);
 const getIdentity=()=>{
  if(!network.active||network.myId!==uid||network.sessionId!==session||
   !network.auth||!network.auth.currentUser||network.auth.currentUser.uid!==uid||
   game.state?.saveSlot!==slot||game.state?.playerName!==name||game.state?.isGameOver)
   throw Error('Sitzung oder Charakter geändert.');
  return {account:uid,session,sessionTag};
 };
 const isLocalLocked=()=>window.CoopInputGuard.isLocked()&&window.CoopSaveGuard.isLocked();
 const identity=providedIdentity||await createTeamSwapIdentity({network,getState:()=>game.state,isLocked:isLocalLocked,crypto:cryptoImpl});
 if(!identity||typeof identity.check!=='function'||typeof identity.install!=='function')throw Error('Truppidentität für Slot-Recovery fehlt.');
 const store=createGuestSlotJournalStore(idb);
 const journal=createGuestSlotJournal({store,getIdentity,crypto:cryptoImpl,
  acquire:http.acquireLabSlot,write:http.writeLabSlot,resolveWrite:http.resolveLabSlot,
  release:http.releaseLabSlot,adopt:http.adoptLabSlot,recoverBoundary:http.recoverLabSlotBoundary});
 const runRestore=async isLocked=>createGuestSlotRecoveryFlow({
  journal,getIdentity,isLocked,reacquireReleased,
  verifyLock:async m=>{
   const read=await http.readLabSlot({slot:m.slot,lockId:m.lockId,expectedDigest:m.digest});
   return !!read&&read.slot===m.slot&&read.lockId===m.lockId&&read.digest===m.digest;
  },
  loadHome:async s=>{
   const m=(await journal.state()).marker;
   const read=await http.readLabSlot({slot:s,lockId:m.lockId,expectedDigest:m.digest});
   return read.save;
  },
  fingerprint:save=>fingerprintSlotSnapshotWeb(copy(save),cryptoImpl),
  installHome:async home=>identity.install(async s=>{
   game.state=s;
   window.WorldGen.setSeed(s.worldSeed);
   if(typeof game.renderStaticMap==='function')game.renderStaticMap();
   if(typeof game.draw==='function')game.draw();
  },home),
  getState:()=>game.state
 }).restore();
 return Object.freeze({
  journal,identity,getIdentity,
  async restore(){
   if(locks){
    const scope=createGuestSlotExclusiveScope({locks,isCurrent:()=>{try{identity.check();return isLocalLocked();}catch{return false;}}});
    return scope.run(lease=>runRestore(()=>lease.isLocked()&&isLocalLocked()));
   }
   return runRestore(isLocalLocked);
  }
 });
}
