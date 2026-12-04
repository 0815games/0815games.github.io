// Testweise Verkabelung der tatsächlichen Eingabe- und Speicherbarrieren mit
// GuestTransition. Kein Spielfeature: Weltwechsel, Fehler-/Reload-Recovery,
// serverseitige Autorität und unbeaufsichtigte Timer sind weiterhin offen.
export function createGuestTransitionGuards(inputGuard, saveGuard) {
    if (!inputGuard || !saveGuard || ['lock','unlock'].some(k=>typeof inputGuard[k]!=='function') ||
        ['lock','bindHome','releaseHome'].some(k=>typeof saveGuard[k]!=='function'))
        throw new Error('Unvollständige Übergangssperren.');
    let phase='home', input=null, save=null;
    return {
        getProtection() { return save; },
        getPhase() { return phase; },
        // Nach einem fehlgeschlagenen Gast-Checkpoint zunächst Eingaben
        // einfrieren. Kann auf der aktuellen Ansicht nicht sicher gesperrt
        // werden, bleibt die Wiederherstellung gesperrt und der Fehler sichtbar.
        quarantine() {
            if (phase==='leaving' && input) return input;
            if (phase!=='guest' || !save) throw new Error('Gast-Sperre nicht verfügbar.');
            try {
                input=inputGuard.lock();
                if (!input) throw new Error('Eingabesicherung fehlt.');
                phase='leaving'; return input;
            } catch (error) {
                // In Kampf/Dialog/Dungeon Eingaben vorsorglich einfrieren,
                // aber die automatische Rückkehr NICHT freigeben: laufende
                // Timer und Permadeath sind dort noch nicht geklärt.
                if (!input && typeof inputGuard.lockEmergency==='function') {
                    try { input=inputGuard.lockEmergency(); }
                    catch (_) { /* Ursprünglicher Fehler bleibt sichtbar. */ }
                }
                phase='failed'; throw error;
            }
        },
        async acquire() {
            if (phase!=='home' && phase!=='guest') throw new Error('Übergangssperre nicht verfügbar.');
            const entering=phase==='home'; phase='locking';
            try {
                input=inputGuard.lock();
                if (!input) throw new Error('Eingabesicherung fehlt.');
                if (entering) {
                    save=saveGuard.lock();
                    if (!save) throw new Error('Speicherschutz fehlt.');
                    saveGuard.bindHome(save);
                }
                phase=entering?'entering':'leaving';
                return input;
            } catch (error) {
                // Keine pauschale Entsperrung: eventuell wurde der Heimatstand
                // schon gebunden oder eine Eingabe nur teilweise gestoppt.
                phase='failed'; throw error;
            }
        },
        // Wiederholung ausschließlich für einen unklaren Labor-Slotrelease;
        // Eingabe und Save müssen noch gehalten sein. Kein anderer Fehlerfall
        // wird hier automatisch als sicher freigegeben.
        async resumeJournalRelease(proof,journalRelease) {
            if(phase!=='failed'||!input||proof!==input||!save||!journalRelease||typeof journalRelease.release!=='function'||
                typeof saveGuard.releaseJournalHome!=='function')throw Error('Slotfreigabe nicht wiederherstellbar.');
            await saveGuard.releaseJournalHome(save,journalRelease.expected,journalRelease.release);
            save=null;inputGuard.unlock(input);input=null;phase='closed';
        },
        async release(proof,mode,journalRelease) {
            if (!input || proof!==input || !((phase==='entering' && mode==='guest') || (phase==='leaving' && mode==='home')))
                throw new Error('Ungültige Übergangsfreigabe.');
            try {
                if (mode==='home') {
                    if(journalRelease!==undefined){
                        if(!journalRelease||typeof journalRelease.release!=='function'||typeof saveGuard.releaseJournalHome!=='function')throw Error('Slotfreigabe nicht bereit.');
                        await saveGuard.releaseJournalHome(save,journalRelease.expected,journalRelease.release);
                    }else await saveGuard.releaseHome(save);
                    save=null;
                }
                inputGuard.unlock(input);
                input=null; phase=mode==='guest'?'guest':'closed';
            } catch (error) { phase='failed'; throw error; }
        }
    };
}
