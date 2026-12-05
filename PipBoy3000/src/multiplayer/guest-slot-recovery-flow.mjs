// LABOR: verbindet das Slotjournal mit einer konservativen Heimatinstallation.
// Nichts davon autorisiert Produktions- oder Gerätezugriffe. Der Aufrufer muss
// Eingaben, Timer, laufende Saves und alle kooperierenden Tabs sperren; die
// asynchronen Prüfungen sind NICHT atomar mit anderen Geräten. Der Bootmarker
// bleibt auch nach Erfolg und Fehler stehen. Keine automatische Slotfreigabe.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':
 obj(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const exact=(a,b)=>stable(a)===stable(b);
export function createGuestSlotRecoveryFlow({journal,getIdentity,isLocked,verifyLock,loadHome,fingerprint,installHome,getState,reacquireReleased=false}){
 if(!journal||['state','retry','resolveWrite','beginAdoption','beginBoundaryRecovery'].some(k=>typeof journal[k]!=='function')||
  [getIdentity,isLocked,verifyLock,loadHome,fingerprint,installHome,getState].some(x=>typeof x!=='function')||
  typeof reacquireReleased!=='boolean'||(reacquireReleased&&typeof journal.beginReacquire!=='function'))throw Error('Slot-Recovery unvollständig.');
 let phase='new';
 return Object.freeze({
  getPhase:()=>phase,
  async restore(){
   if(phase!=='new')throw Error('Slot-Recovery bereits gestartet.');phase='checking';
   let actor;
   const check=()=>{
    if(isLocked()!==true||!obj(actor)||!exact(getIdentity(),actor))throw Error('Recovery-Sperre oder Sitzung verloren.');
   };
   try{
    const identity=getIdentity();if(!obj(identity)||typeof identity.account!=='string'||typeof identity.session!=='string'||typeof identity.sessionTag!=='string')
     throw Error('Recovery-Sitzung ungültig.');actor=copy(identity);check();
    let state=await journal.state();check();
    if(!state.marker||state.marker.account!==actor.account)throw Error('Slotmarker fehlt oder Account geändert.');
    if(reacquireReleased && state.marker.phase==='released' && !state.pending){
     phase='reacquiring';await journal.beginReacquire();check();state=await journal.state();check();
    }
    if(state.marker.session!==actor.session||state.marker.sessionTag!==actor.sessionTag){
     if(state.marker.session===actor.session)throw Error('Sitzungsbindung geändert.');
     if(state.pending&&['adopt','boundary'].includes(state.pending.kind)){
      if(state.pending.targetSession!==actor.session||state.pending.targetSessionTag!==actor.sessionTag)
       throw Error('Offene Übernahme einer anderen Sitzung benötigt Klärung.');
     }else if(state.pending&&['acquire','release','promote'].includes(state.pending.kind)){
      phase='transferring';await journal.beginBoundaryRecovery();check();
     }else if(state.marker.phase==='active'&&(!state.pending||state.pending.kind==='write')){
      phase='transferring';await journal.beginAdoption();check();
     }else throw Error('Slotzustand nicht übernehmbar.');
     state=await journal.state();check();
    }
    if(state.pending){
     phase='resolving';
     if(state.pending.kind==='write')await journal.resolveWrite();else await journal.retry();
     check();state=await journal.state();check();
    }
    if(state.pending||!state.marker)throw Error('Slotvorgang nicht geklärt.');
    // A boundary recovery can discover a released operation after the first
    // check. Re-lock under a fresh ID; only then verify the live lock and load.
    if(reacquireReleased&&state.marker.phase==='released'){
     phase='reacquiring';await journal.beginReacquire();check();await journal.retry();check();state=await journal.state();check();
    }
    if(['released','aborted'].includes(state.marker.phase)){
     // Historische Belege zeigen weder aktuelle Nutzung noch eine Installation.
     phase='terminal-locked';return Object.freeze({status:state.marker.phase});
    }
    if(state.marker.phase!=='active'||state.marker.account!==actor.account||state.marker.session!==actor.session||state.marker.sessionTag!==actor.sessionTag)
     throw Error('Slot nicht aktiv in der aktuellen Sitzung.');
    const marker=copy(state.marker);
    const sameMarker=async()=>{
     const now=await journal.state();check();
     if(now.pending||!exact(now.marker,marker))throw Error('Slotjournal während Recovery geändert.');
    };
    const assertLock=async()=>{
     if(await verifyLock(copy(marker))!==true)throw Error('Serversperre nicht bestätigt.');check();await sameMarker();
    };
    phase='loading';await assertLock();const home=await loadHome(marker.slot);check();
    if(!obj(home))throw Error('Heimatstand nicht bestätigt.');
    const snapshot=copy(home),digest=await fingerprint(copy(snapshot));check();
    if(digest!==marker.digest||!exact(home,snapshot))throw Error('Heimatstand nicht bestätigt.');
    await sameMarker();await assertLock();phase='installing';
    await installHome(copy(snapshot));check();
    if(!exact(getState(),snapshot))throw Error('Heimatinstallation nicht bestätigt.');
    await sameMarker();await assertLock();
    const again=await loadHome(marker.slot);check();
    if(!obj(again)||!exact(again,snapshot)||!exact(getState(),snapshot))throw Error('Heimatstand während Recovery geändert.');
    const againDigest=await fingerprint(copy(again));check();
    if(againDigest!==marker.digest||!exact(again,snapshot)||!exact(getState(),snapshot))throw Error('Heimatstand während Recovery geändert.');
    await sameMarker();await assertLock();phase='home-locked';
    return Object.freeze({status:'home-locked',slot:marker.slot,digest:marker.digest,save:copy(snapshot)});
   }catch(error){phase='failed';throw error;}
  }
 });
}
