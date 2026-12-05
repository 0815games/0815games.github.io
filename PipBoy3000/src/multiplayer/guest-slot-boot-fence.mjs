// LABOR-BRÜCKE: Setzt den existierenden synchronen Bootmarker VOR der ersten
// asynchronen Journaloperation. Absichtlich keine Lösch-/Entsperrfunktion.
// Noch nicht in den Gast-Spielpfad eingebunden; weder Cross-Device-Schutz noch
// atomare Tab-/Netzwerk-Koordination oder Erkennung gelöschten Speichers.
const MARKER='pipboy.coop.guest-recovery.v1';
const SENTINEL='{"version":1,"kind":"slot-journal-fence","recoveryRequired":true}';
export function createGuestSlotBootFence({storage,journal}){
 if(!storage||typeof storage.getItem!=='function'||typeof storage.setItem!=='function'||!journal||typeof journal.begin!=='function')
  throw Error('Gast-Bootsicherung unvollständig.');
 let started=false;
 return Object.freeze({
  async begin(slot,digest){
   if(started)throw Error('Gast-Bootsicherung bereits verwendet.');started=true;
   // Ein fremder Marker darf niemals überschrieben werden. Auch bei Fehler
   // nach setItem bleibt jeder eventuell gesetzte Marker unangetastet.
   if(storage.getItem(MARKER)!==null)throw Error('Gast-Wiederherstellung erforderlich.');
   storage.setItem(MARKER,SENTINEL);
   if(storage.getItem(MARKER)!==SENTINEL)throw Error('Gast-Bootsicherung nicht bestätigt.');
   return journal.begin(slot,digest);
  }
 });
}
