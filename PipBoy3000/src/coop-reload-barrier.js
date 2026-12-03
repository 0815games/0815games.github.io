// Konservative Boot-/Save-Barriere für den älteren lokalen Gastmarker.
// Nicht der IndexedDB-Journalmarker, keine atomare Tabsperre und kein Ersatz
// für eine serverseitige Autorität. Alte Clients oder andere Geräte umgehen
// sie; ausstehende Writes werden nicht abgebrochen. Kein Marker wird entfernt.
window.CoopReloadBarrier = Object.freeze({
    isBlocked: () => {
        try { return window.localStorage.getItem('pipboy.coop.guest-recovery.v1') !== null; }
        catch (_) { return true; }
    }
});
