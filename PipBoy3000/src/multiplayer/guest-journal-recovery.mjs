// LABOR: Recovery nach Neustart aus dem atomaren Savejournal. Der Aufrufer
// muss VOR Aufruf alle Spielaktionen und echten Schreibwege sperren und diese
// Sperre über alle awaits halten. Dieses Modul erkennt keine anderen Geräte,
// alten Clients, gelöschten IndexedDB-Inhalt oder manipulierte Callbacks.
// Es gibt ausdrücklich NICHT frei und entfernt den Gastmarker nicht.
const copy=x=>JSON.parse(JSON.stringify(x));
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':
 x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const methods=(value,names)=>value&&names.every(name=>typeof value[name]==='function');

export function createGuestJournalRecovery({coordinator,forGuest,isLocked,isCurrent,installHome,getState}) {
 if(!methods(coordinator,['guestState','pending'])||[forGuest,isLocked,isCurrent,installHome,getState].some(f=>typeof f!=='function'))
  throw Error('Gast-Recovery unvollständig.');
 let phase='new';
 const check=()=>{if(isLocked()!==true||isCurrent()!==true)throw Error('Recovery-Sperre oder Sitzung verloren.');};
 return Object.freeze({
  getPhase:()=>phase,
  async restore(){
   if(phase!=='new')throw Error('Gast-Recovery bereits gestartet.');
   phase='checking';
   try{
    check();const marker=await coordinator.guestState();check();
    if(!marker)throw Error('Gastmarker fehlt.');
    const guest=forGuest(marker.token);
    if(!methods(guest,['guestState','pending','resolve','consume','load']))throw Error('Gast-Recoveryadapter unvollständig.');
    const sameMarker=async()=>{
     const current=await guest.guestState();check();
     if(!current||stable(current)!==stable(marker))throw Error('Gastmarker geändert.');
    };
    await sameMarker();
    const pending=await guest.pending();check();
    if(pending){
     // resolve ist die atomare Server-Schranke: cancelled schließt einen
     // verspäteten Write aus; committed bestätigt nur den historischen Write.
     phase='resolving';await guest.resolve();check();
     await guest.consume(pending.operationId);check();
    }
    await sameMarker();phase='loading';
    const home=await guest.load(marker.slot);check();
    await sameMarker();phase='installing';
    // Auch ein Werfen nach Teilinstallation lässt den Marker stehen.
    await installHome(copy(home.save));check();
    if(stable(getState())!==stable(home.save))throw Error('Heimatinstallation nicht bestätigt.');
    // Erneutes Laden kann Fremdänderungen erkennen, ersetzt aber keine atomare
    // Sperre gegen andere Geräte während und nach dieser Prüfung.
    const after=await guest.load(marker.slot);check();
    if(after.generation!==home.generation||after.revision!==home.revision||stable(after.save)!==stable(home.save)||
       stable(getState())!==stable(home.save))throw Error('Heimatstand während Recovery geändert.');
    await sameMarker();
    if(await guest.pending())throw Error('Neuer Savevorgang während Recovery.');
    check();phase='home-locked';
    return Object.freeze({generation:home.generation,revision:home.revision,save:copy(home.save)});
   }catch(error){phase='failed';throw error;}
  }
 });
}
