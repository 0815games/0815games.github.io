// NUR LABOR, NICHT IM SPIEL FREIGEBEN. Verbindet GuestTransition mit dem
// Slotjournal statt mit direkten Firebase-Writes. Weder Web Locks, Bootmarker
// noch Callbacks schützen andere Geräte/Altclients. Das echte CoopSaveGuard-
// Freigabeprotokoll ist noch nicht mit diesem Autoritätsweg kompatibel.
// Der Bootmarker wird bewusst NICHT entfernt; Recovery bleibt erforderlich.
import {GuestTransition} from './guest-transition.mjs';
import {captureHome} from './guest-save.mjs';
const copy=x=>JSON.parse(JSON.stringify(x));
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':obj(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
export function createGuestSlotTransitionAdapter({guards,fence,journal,readSlot,fingerprint,getState,isCurrent,isProtected,flushExisting,installGuest,installHome,saveBridge,experimentalJournalRelease=false}){
 if(!guards||['acquire','release','quarantine'].some(k=>typeof guards[k]!=='function')||!fence||typeof fence.begin!=='function'||
  !journal||['state','retry','beginWrite'].some(k=>typeof journal[k]!=='function')||
  [readSlot,fingerprint,getState,isCurrent,isProtected,flushExisting,installGuest,installHome].some(f=>typeof f!=='function')||
  typeof experimentalJournalRelease!=='boolean'||(experimentalJournalRelease&&typeof journal.beginRelease!=='function'))throw Error('Slot-Übergang unvollständig.');
 let stage='new',slot=null,installed=null,releaseContext=null;
 const check=()=>{if(isCurrent()!==true||isProtected()!==true)throw Error('Slot-Übergang nicht geschützt.');};
 const marker=async()=>{
  check();const state=await journal.state();check();const m=state?.marker;
  if(state?.pending||!obj(m)||m.phase!=='active'||m.slot!==slot||!id(m.lockId)||!hash(m.digest))throw Error('Slotjournal nicht aktiv.');return copy(m);
 };
 const read=async()=>{
  const m=await marker(),value=await readSlot({slot:m.slot,lockId:m.lockId,expectedDigest:m.digest});check();
  if(!obj(value)||value.slot!==m.slot||value.lockId!==m.lockId||value.digest!==m.digest||!obj(value.save))throw Error('Heimatstand nicht bestätigt.');
  const snapshot=copy(value.save),digest=await fingerprint(copy(snapshot));check();
  if(digest!==m.digest||stable(value.save)!==stable(snapshot))throw Error('Heimatstand nicht bestätigt.');
  const again=await marker();check();if(stable(again)!==stable(m))throw Error('Slotjournal geändert.');return snapshot;
 };
 const flush=async()=>{
  check();await flushExisting();check();
  if(stage==='new'){
   const home=captureHome(getState());slot=home.saveSlot;const digest=await fingerprint(copy(home));check();
   if(stable(captureHome(getState()))!==stable(home))throw Error('Heimatstand während Digest geändert.');if(!hash(digest))throw Error('Heimatdigest ungültig.');
   stage='locking';await fence.begin(slot,digest);check();await journal.retry();check();
   const remote=await read();if(stable(remote)!==stable(home)||stable(captureHome(getState()))!==stable(home))throw Error('Heimatstand während Eintritt geändert.');stage='active';
  }else if(stage!=='active')throw Error('Slot-Übergang nicht bereit.');
 };
 const write=async projected=>{
  check();if(stage!=='active')throw Error('Slot nicht aktiv.');const snapshot=captureHome(projected);
  await journal.beginWrite(snapshot);check();await journal.retry();check();const confirmed=await read();check();
  // Ein Beleg für einen anderen gespeicherten Inhalt darf keinen lokalen
  // Fortschritt als erfolgreich bestätigt ausgeben (z.B. gesperrte Caps).
  if(stable(confirmed)!==stable(snapshot))throw Error('Gastfortschritt nicht vollständig bestätigt.');
 };
 const releaseRequest=()=>{
  const context=releaseContext;if(!context)throw Error('Slotfreigabe nicht vorbereitet.');
  const expected={slot:context.slot,lockId:context.lockId,digest:context.digest};
  return {expected,release:async()=>{
   check();let record=await journal.state();check();
   if(!record.marker||record.marker.slot!==expected.slot||record.marker.lockId!==expected.lockId||record.marker.digest!==expected.digest||
    stable(captureHome(getState()))!==stable(context.home))throw Error('Heimatstand vor Slotfreigabe geändert.');
   if(record.marker.phase==='active'&&!record.pending){await journal.beginRelease();check();record=await journal.state();check();}
   if(record.pending){if(record.pending.kind!=='release')throw Error('Anderer Slotvorgang offen.');await journal.retry();check();record=await journal.state();check();}
   if(record.pending||record.marker?.phase!=='released'||record.marker.slot!==expected.slot||record.marker.lockId!==expected.lockId||
    record.marker.digest!==expected.digest||stable(captureHome(getState()))!==stable(context.home))throw Error('Slotfreigabe nicht bestätigt.');
   return {status:'released',...expected};
  }};
 };
 const transition=new GuestTransition({
  acquire:()=>guards.acquire(),quarantine:()=>guards.quarantine(),getState,isCurrent,
  flush,write,saveBridge,
  installGuest:async(host,home)=>{check();await installGuest(host,home);check();},
  installHome:async()=>{check();const home=await read();check();await installHome(copy(home));check();
   if(stable(captureHome(getState()))!==stable(home))throw Error('Heimatinstallation nicht bestätigt.');
   const again=await read();if(stable(again)!==stable(home)||stable(captureHome(getState()))!==stable(home))throw Error('Heimatstand während Rückkehr geändert.');installed=copy(home);},
  release:async(proof,mode)=>{
   check();if(mode==='guest'){await read();check();await guards.release(proof,mode);return;}
   if(mode!=='home'||!installed||stable(captureHome(getState()))!==stable(installed))throw Error('Heimatfreigabe nicht bestätigt.');
   const home=await read();if(stable(home)!==stable(installed))throw Error('Heimatstand vor Freigabe geändert.');
   if(experimentalJournalRelease){
    const m=await marker();check();const digest=await fingerprint(copy(home));check();
    if(stable(captureHome(getState()))!==stable(home)||digest!==m.digest)throw Error('Slotdigest vor Freigabe geändert.');
    releaseContext={slot:m.slot,lockId:m.lockId,digest:m.digest,home:copy(home)};stage='releasing';
    await guards.release(proof,'home',releaseRequest());stage='released';return;
   }
   // Die echte lokale SaveGuard-Freigabe akzeptiert derzeit nur direkte
   // Network-Savebelege, nicht den Slotjournal-Beleg. Serverlock NICHT vorher
   // entfernen: ein fehlschlagender lokaler Release gäbe sonst anderen Geräten
   // den Slot frei, obwohl diese Sitzung noch in Quarantäne steht.
   stage='home-locked';throw Error('Heimat bestätigt, Freigabe benötigt vollständige Recovery.');
  }
 });
 return Object.freeze({transition,getStage:()=>stage,
  async recoverRelease(){
   // A released receipt is historical; it cannot prove the slot is still
   // exclusively ours. Use the boot recovery flow to reacquire and verify a
   // fresh lock; leave local guards and boot marker in place.
   throw Error('Freigabebeleg historisch; Slot erneut sperren und Heimat wiederherstellen.');
  } });
}
