// Noch nicht im Spielfluss aktiviert. Überbrückt künftig Game.performSave mit
// der bestätigten, serialisierten Gast-Sitzung; kein eigenständiger Weltbeitritt.
window.CoopGuestSaveBridge = (() => {
    let token=null, transition=null, generation=0;
    return Object.freeze({
        attach: candidate => {
            if (token || !candidate || candidate.phase!=='active' || typeof candidate.checkpoint!=='function' ||
                !window.CoopSaveGuard || !window.CoopSaveGuard.isLocked()) throw new Error('Gast-Savebrücke nicht bereit.');
            transition=candidate; token=Object.freeze({}); generation++; return token;
        },
        generation: () => generation,
        isActive: () => !!(token && transition && transition.phase==='active' &&
            window.CoopSaveGuard && window.CoopSaveGuard.isLocked()),
        checkpoint: () => {
            if (!token || !transition || transition.phase!=='active' || !window.CoopSaveGuard || !window.CoopSaveGuard.isLocked())
                throw new Error('Gast-Savebrücke nicht aktiv.');
            const result=transition.checkpoint();
            if (!result || typeof result.then!=='function') throw new Error('Cloud-Bestätigung fehlt.');
            return result;
        },
        detach: proof => {
            if (!token || proof!==token) throw new Error('Ungültige Gast-Savebrücke.');
            token=null; transition=null; generation++;
        }
    });
})();
