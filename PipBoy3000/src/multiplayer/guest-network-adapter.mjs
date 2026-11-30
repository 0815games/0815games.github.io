// Laboradapter für GuestSaveSession; noch nicht in den Spielablauf eingebunden.
// Der Aufrufer muss alle anderen Speicher- und Spielaktionen sperren.
export function createGuestNetworkAdapter(network, getState, {protection, getProtection} = {}) {
    if (!network || typeof getState !== 'function' || (getProtection !== undefined && typeof getProtection !== 'function') ||
        (getProtection !== undefined && protection !== undefined)) throw new Error('Unvollständiger Netzwerkadapter.');
    const state = getState();
    const uid = network.myId, session = network.sessionId;
    const slot = state && state.saveSlot, name = state && state.playerName;
    if (!uid || !session || !Number.isInteger(slot) || slot < 0 || slot > 4 ||
        typeof name !== 'string' || !name) throw new Error('Ungültige Gast-Sitzung.');
    const isCurrent = () => {
        const current = getState();
        return !!(network.active && network.myId === uid && network.sessionId === session &&
            network.auth && network.auth.currentUser && network.auth.currentUser.uid === uid &&
            current && current.saveSlot === slot && current.playerName === name && !current.isGameOver);
    };
    const assertCurrent = () => { if (!isCurrent()) throw new Error('Sitzung oder Charakter geändert.'); };
    const confirmed = async operation => {
        if (!operation || typeof operation.then !== 'function') throw new Error('Cloud-Bestätigung fehlt.');
        await operation;
        assertCurrent();
    };
    return {
        isCurrent,
        async flush() {
            assertCurrent();
            await confirmed(network.flushSavesForSlot(slot));
        },
        async write(save) {
            assertCurrent();
            if (!save || save.saveSlot !== slot || save.playerName !== name || save.isGameOver)
                throw new Error('Falscher oder beendeter Charakter.');
            const proof=getProtection ? getProtection() : protection;
            // Ein angeforderter dynamischer Schutz darf niemals still auf den
            // ungeschützten Netzwerkpfad zurückfallen.
            if (getProtection && !proof) throw new Error('Gast-Speicherschutz fehlt.');
            await confirmed(proof === undefined ? network.saveToSlot(slot, save) : network.saveToSlot(slot, save, proof));
        }
    };
}
