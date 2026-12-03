// LABOR: kooperierende Slotabläufe verwenden denselben originweiten Web Lock
// wie der ältere Gast-Tabkoordinator. KEIN Schutz gegen normale Spielpfade,
// alte Clients, andere Geräte oder ungewisse Serverwrites. Ein Lockabbruch
// macht bereits abgesendete Writes nicht rückgängig. Kein Timeout freigeben.
const NAME='pipboy.coop.guest-saves.v1';
export function createGuestSlotExclusiveScope({locks,isCurrent}){
 if(!locks||typeof locks.request!=='function'||typeof isCurrent!=='function')throw Error('Slot-Tabschutz unvollständig.');
 let running=false;
 return Object.freeze({
  async run(operation){
   if(typeof operation!=='function'||running)throw Error('Slot-Tabschutz nicht bereit.');running=true;
   try{
    return await locks.request(NAME,{mode:'exclusive',ifAvailable:true},async lock=>{
     if(!lock)throw Error('Charakter in anderem Tab gesperrt.');
     let active=true;
     const isLocked=()=>active&&isCurrent()===true;
     try{
      if(!isLocked())throw Error('Sitzung nicht aktuell.');
      const result=await operation(Object.freeze({isLocked}));
      if(!isLocked())throw Error('Sitzung während Tab-Schutz geändert.');
      return result;
     }finally{active=false;}
    });
   }finally{running=false;}
  }
 });
}
