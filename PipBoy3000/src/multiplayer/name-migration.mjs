// Ausschließlich Prüf-/Planungslogik. Keine Firebase-Verbindung und keine
// Schreiboperationen. Der Aufrufer muss nachweisen, dass der Input ein
// vollständiger, konsistenter Datenbankexport ist und während einer späteren
// Migration keine gleichzeitigen Charakteränderungen verloren gehen.
import {normalizeCharacterName} from './name-lookup.mjs';

const UID = /^[A-Za-z0-9_-]{1,128}$/;
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export function planNameMigration(saves) {
    if (!object(saves)) throw new Error('Vollständiger Save-Export erwartet.');
    const index = Object.create(null), issues = [];
    let characters = 0;
    for (const [uid, slots] of Object.entries(saves)) {
        if (!UID.test(uid) || (!object(slots) && !Array.isArray(slots))) {
            issues.push({uid, reason:'Ungültiger Account oder Slot-Container.'});
            continue;
        }
        for (const [slot, save] of Object.entries(slots)) {
            if (save == null) continue;
            if (!/^[0-4]$/.test(slot) || !object(save)) {
                issues.push({uid, slot, reason:'Ungültiger Spielstand oder Slot.'});
                continue;
            }
            if (save._deleted === true || save.isGameOver === true) continue;
            let key;
            try { key = normalizeCharacterName(save.playerName); }
            catch (_) {
                issues.push({uid, slot, reason:'Ungültiger oder nicht normalisierbarer Charaktername.'});
                continue;
            }
            if (!own(index,key)) index[key] = Object.create(null);
            if (!own(index[key],uid)) index[key][uid] = Object.create(null);
            index[key][uid][slot] = save.playerName;
            characters++;
        }
    }
    const conflicts = Object.keys(index).filter(key => Object.keys(index[key]).length > 1).sort();
    // Dies besagt nichts über Vollständigkeit oder Aktualität des Exports.
    return {index, characters, conflicts, issues, internallyConsistent:issues.length === 0 && conflicts.length === 0};
}
