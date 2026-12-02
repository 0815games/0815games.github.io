// LABORBRÜCKE, nicht im Spiel aktiviert: GastSaveSession projiziert den
// Fortschritt, dieser Adapter schreibt ausschließlich über das isolierte
// Save-Autoritätsmodell. Der Aufrufer muss ALLE anderen Schreibwege sperren.
// Es gibt keine echte Cloud-Anbindung, keinen Schutz vor alten Clients und
// keine dauerhafte Wiederherstellung des laufenden Gastzustands.
import {validLabSaveInput} from './save-operation-outbox.mjs';
const stable=x=>{
 if(Array.isArray(x))return '['+x.map(stable).join(',')+']';
 if(x && typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}';
 return JSON.stringify(x);
};
export async function createAuthorityGuestSaveAdapter({coordinator,getState,isCurrent,flushLegacy}){
 if(!coordinator||['load','begin','retry','consume'].some(k=>typeof coordinator[k]!=='function')||
  [getState,isCurrent,flushLegacy].some(f=>typeof f!=='function'))throw Error('Gast-Saveadapter unvollständig.');
 const initial=getState();
 if(!initial||!validLabSaveInput({slot:initial.saveSlot,generation:'a'.repeat(32),revision:1,save:initial})||isCurrent()!==true)
  throw Error('Gastidentität ungültig.');
 const slot=initial.saveSlot,expected=stable(initial),first=await coordinator.load(slot);
 if(isCurrent()!==true||getState()!==initial||stable(initial)!==expected||stable(first.save)!==expected)
  throw Error('Heimatstand nicht serverbestätigt.');
 let ticket=first.ticket,generation=first.generation,revision=first.revision,phase='ready',busy=false;
 const check=()=>{if(isCurrent()!==true)throw Error('Gastidentität geändert.');};
 return Object.freeze({
  getPhase:()=>phase,
  isCurrent:()=>{try{check();return phase==='ready';}catch{return false;}},
  async flush(){
   if(phase!=='ready')throw Error('Gast-Saveadapter nicht verfügbar.');check();
   const result=flushLegacy();if(!result||typeof result.then!=='function')throw Error('Speicherbarriere fehlt.');
   await result;check();
  },
  async write(save){
   if(phase!=='ready'||busy)throw Error('Gast-Saveadapter nicht schreibbereit.');check();
   if(!validLabSaveInput({slot,generation,revision,save}))throw Error('Gast-Speicherstand ungültig.');
   busy=true;const expectedSave=stable(save);
   try{
    const op=await coordinator.begin(ticket,save);check();
    const confirmed=await coordinator.retry();check();
    if(confirmed.status!=='committed'||confirmed.generation!==generation||confirmed.revision!==revision+1)
     throw Error('Gast-Save nicht bestätigt.');
    await coordinator.consume(op.operationId);check();
    // Keine blinde Übernahme eines zwischenzeitlichen Fremdstands. Die
    // Serverrevision und der gesamte Stand müssen exakt unserem Write
    // entsprechen, bevor ein weiteres Ticket vergeben wird.
    const next=await coordinator.load(slot);check();
    if(next.generation!==generation||next.revision!==confirmed.revision||stable(next.save)!==expectedSave)
     throw Error('Heimatstand zwischenzeitlich geändert.');
    ticket=next.ticket;revision=next.revision;
   } catch(error){phase='failed';throw error;} finally{busy=false;}
  }
 });
}
