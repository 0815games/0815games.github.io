// Entwicklungsbaustein, nicht im Spiel aktiviert. Das Markerprotokoll ist
// absichtlich KEINE tabübergreifende Sperre: localStorage hat kein CAS. Vor
// Produktiveinsatz sind serverseitige Exklusivität, Boot-Sperre und ein
// bestätigtes, sitzungsgebundenes Recovery-Verfahren erforderlich.
const KEY = 'pipboy.coop.guest-recovery.v1';
const safeId = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(x);
const valid = x => x && typeof x === 'object' && !Array.isArray(x) &&
    Object.keys(x).sort().join(',') === 'account,character,slot,token,version' &&
    x.version === 1 && safeId(x.account) && safeId(x.token) && Number.isInteger(x.slot) && x.slot >= 0 && x.slot <= 4 &&
    typeof x.character === 'string' && x.character.length > 0 && x.character.length <= 80;

export function createGuestReloadMarker(storage, makeToken) {
    if (!storage || ['getItem','setItem','removeItem'].some(k=>typeof storage[k] !== 'function') || typeof makeToken !== 'function')
        throw new Error('Absturzmarker-Speicher fehlt.');
    const read = () => {
        const raw=storage.getItem(KEY);
        if (raw === null) return null;
        if (typeof raw !== 'string' || raw.length > 2048) throw new Error('Absturzmarker beschädigt; Wiederherstellung erforderlich.');
        let record;
        try { record=JSON.parse(raw); } catch { throw new Error('Absturzmarker beschädigt; Wiederherstellung erforderlich.'); }
        if (!valid(record)) throw new Error('Absturzmarker beschädigt; Wiederherstellung erforderlich.');
        return Object.freeze(record);
    };
    return Object.freeze({
        read,
        begin({account,slot,character}) {
            if (read() !== null) throw new Error('Ein Gastaufenthalt muss zuerst wiederhergestellt werden.');
            const record={version:1,account,slot,character,token:makeToken()};
            if (!valid(record)) throw new Error('Ungültiger Absturzmarker.');
            storage.setItem(KEY,JSON.stringify(record));
            const saved=read();
            if (!saved || saved.token !== record.token || saved.account !== account || saved.slot !== slot || saved.character !== character)
                throw new Error('Absturzmarker nicht bestätigt.');
            return Object.freeze({...record});
        },
        // Nur nach bestätigter Heimatspeicherung und Wiederherstellung; caller
        // muss außerdem ältere und fremde Tab-Writes zuverlässig ausschließen.
        clear(record) {
            if (!valid(record)) throw new Error('Ungültiger Absturzmarker.');
            const current=read();
            if (!current || Object.keys(record).some(k=>current[k] !== record[k]))
                throw new Error('Absturzmarker geändert; Wiederherstellung erforderlich.');
            storage.removeItem(KEY);
            if (storage.getItem(KEY) !== null) throw new Error('Absturzmarker konnte nicht entfernt werden.');
        }
    });
}

// Accountbindung wird beim Erzeugen festgehalten; der Übergangsadapter muss
// zusätzlich vor jeder Aktion die tatsächliche Login-Sitzung prüfen.
export function bindGuestReloadMarker(marker, account) {
    if (!marker || typeof marker.begin !== 'function' || typeof marker.clear !== 'function' || !safeId(account))
        throw new Error('Ungültige Markerbindung.');
    return Object.freeze({
        begin: home => marker.begin({account,slot:home.saveSlot,character:home.playerName}),
        clear: record => marker.clear(record)
    });
}
