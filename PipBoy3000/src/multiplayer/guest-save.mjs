// Vorarbeit für den Gastmodus. Noch nicht im Spiel eingebunden: Ein sicherer
// Beitritt, Cloud-Recovery und die Synchronisation der Gastgeberwelt fehlen.
// Unbekannte Felder bleiben absichtlich im eigenen Spielstand: ein später neu
// eingeführtes Weltfeld darf nie unbemerkt aus der Gastwelt übernommen werden.
const PERSONAL_FIELDS = Object.freeze([
    'inventory', 'equip', 'hp', 'maxHp', 'xp', 'lvl', 'caps', 'ammo',
    'stats', 'statPoints', 'perkPoints', 'perks', 'rads', 'kills', 'buffs',
    'activeQuests', 'completedQuests', 'quests', 'trackedQuestId', 'knownRecipes'
]);

function copy(value) {
    return JSON.parse(JSON.stringify(value));
}
function checkState(state) {
    if (!state || typeof state !== 'object' || Array.isArray(state) ||
        !Number.isInteger(state.saveSlot) || state.saveSlot < 0 || state.saveSlot > 4 ||
        typeof state.playerName !== 'string' || !state.playerName ||
        !state.worldSeed || !state.sector || !state.player) {
        throw new Error('Ungültiger Gast-Spielstand; Zusammenführung abgebrochen.');
    }
}

// Snapshot vor einem möglichen Weltwechsel erstellen und getrennt aufbewahren.
// Dies allein ist keine persistente Absturzsicherung.
export function captureHome(state) {
    checkState(state);
    if (state.isGameOver) throw new Error('Ein beendeter Charakter kann nicht beitreten.');
    return copy(state);
}

// Nie direkt auf dem Live-Objekt arbeiten. Welt- und Positionsdaten stammen
// ausschließlich aus dem eigenen Snapshot, Fortschritt nur aus der Whitelist.
// Spieltod und Identitätswechsel benötigen ein eigenes, noch offenes Protokoll.
export function mergeGuestProgress(home, guest) {
    checkState(home); checkState(guest);
    if (home.saveSlot !== guest.saveSlot || home.playerName !== guest.playerName ||
        home.isGameOver || guest.isGameOver) {
        throw new Error('Charakter gewechselt oder beendet; Zusammenführung abgebrochen.');
    }
    const result = copy(home);
    for (const key of PERSONAL_FIELDS) {
        if (Object.hasOwn(guest, key) && guest[key] !== undefined) result[key] = copy(guest[key]);
    }
    return result;
}
