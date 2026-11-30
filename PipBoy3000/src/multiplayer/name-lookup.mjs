// Fallunabhängige Suche; im Client nur bei explizit freigegebenem Index aktiv.
// Eine vollständige, serverseitig kontrollierte Migration aller bestehenden
// Namen ist Voraussetzung: eine fehlende Anspruchszeile kann sonst einen
// Konflikt unsichtbar machen. Vor der Freigabe bleibt die exakte Suche aktiv.
const INVALID_KEY = /[.#$\[\]/\u0000-\u001f\u007f]/;
export function normalizeCharacterName(name) {
    if (typeof name !== 'string' || name !== name.trim() || name.length < 3 || name.length > 80 || INVALID_KEY.test(name))
        throw new Error('Ungültiger Charaktername.');
    const normalized = name.normalize('NFC').toUpperCase().normalize('NFC');
    if (normalized.length < 3 || normalized.length > 80 || INVALID_KEY.test(normalized))
        throw new Error('Charaktername kann nicht sicher gesucht werden.');
    return normalized;
}

// claims sind vollständige, für den Suchschlüssel geladene Ansprüche. verify
// bestätigt jeden Anspruch unabhängig anhand der maßgeblichen Bindung und gibt
// true oder false zurück. Ein Fehler oder veralteter Anspruch bricht ab, statt
// möglicherweise eine andere Person als richtig auszugeben. Dies löst weder
// vollständige Migration noch Angriffe mittels manipulierten eigenen Saves.
export async function resolveNameClaims(name, claims, verify) {
    const key = normalizeCharacterName(name);
    if (!Array.isArray(claims) || typeof verify !== 'function' || claims.length > 50)
        throw new Error('Namensverzeichnis nicht sicher prüfbar.');
    const owners = new Set();
    for (const claim of claims) {
        if (!claim || typeof claim.uid !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(claim.uid) ||
            !Number.isInteger(claim.slot) || claim.slot < 0 || claim.slot > 4 ||
            normalizeCharacterName(claim.name) !== key)
            throw new Error('Namensverzeichnis enthält ungültige Einträge.');
        let valid;
        try { valid = await verify(claim); } catch (_) { throw new Error('Namenszuordnung konnte nicht geprüft werden.'); }
        if (valid !== true) throw new Error('Namenszuordnung ist veraltet oder widersprüchlich.');
        owners.add(claim.uid);
    }
    if (owners.size > 1) throw new Error('Name ist mehrdeutig; bitte Identität klären.');
    return owners.size ? [...owners][0] : null;
}
