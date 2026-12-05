// Nur Testlabor: Vor Einbindung fehlen u. a. Firebase-Sitzungsbindung,
// Wegsperren aller anderen Speicherpfade, Wiederverbindung und echte Clients.
import {captureHome, mergeGuestProgress} from './guest-save.mjs';

// Adapter-Vertrag: flush() bestätigt ALLE früheren Schreibvorgänge oder wirft;
// write(save) löst erst nach Serverbestätigung auf. isCurrent() prüft dieselbe
// Account-/Slot-/Sessionidentität. Firebase-Regeln müssen sie unabhängig davon
// erzwingen. Kein lokaler Speicheradapter darf als Cloud-Bestätigung gelten.
// Der Aufrufer muss während begin alle Spielaktionen und fremden Speicherpfade
// sperren; nach begin dürfen ausschließlich projizierte Saves geschrieben werden.
export class GuestSaveSession {
    constructor({flush, write, isCurrent}) {
        if ([flush, write, isCurrent].some(fn => typeof fn !== 'function')) throw new Error('Unvollständiger Speicheradapter.');
        this.flush = flush; this.write = write; this.isCurrent = isCurrent;
        this.phase = 'new'; this.home = null; this.tail = Promise.resolve();
    }
    checkCurrent() {
        const current=this.isCurrent();
        if (current && typeof current.then==='function') Promise.resolve(current).catch(()=>{});
        if (current!==true) throw new Error('Sitzung geändert.');
    }
    async confirm(operation) {
        // Ein inaktiver Netzwerkadapter kann ohne Schreibvorgang undefined
        // zurückgeben. Das darf nicht als Serverbestätigung durchgehen.
        if (!operation || typeof operation.then !== 'function')
            throw new Error('Cloud-Bestätigung fehlt.');
        await operation;
    }
    async begin(state) {
        if (this.phase !== 'new') throw new Error('Gast-Sitzung bereits gestartet.');
        this.phase = 'starting';
        try {
            const snapshot = captureHome(state);
            this.checkCurrent();
            await this.confirm(this.flush());
            this.checkCurrent();
            // Vor Freigabe muss der eigene Stand bestätigt sein; ein späterer
            // Reload liest daher nicht den zwischenzeitlichen Gastgeberstand.
            await this.confirm(this.write(captureHome(snapshot)));
            this.checkCurrent();
            this.home = snapshot;
            this.phase = 'active';
        } catch (error) { this.phase = 'failed'; throw error; }
    }
    enqueue(guest) {
        let projected;
        try { this.checkCurrent(); projected = mergeGuestProgress(this.home, guest); }
        catch (error) { this.phase = 'failed'; throw error; }
        const next = this.tail.then(async () => {
            if (this.phase === 'failed') throw new Error('Gast-Sitzung abgebrochen.');
            this.checkCurrent();
            await this.confirm(this.write(projected));
            this.checkCurrent();
            if (this.phase === 'failed') throw new Error('Gast-Sitzung abgebrochen.');
        }).catch(error => { this.phase = 'failed'; throw error; });
        this.tail = next;
        // Folgeaufrufe warten auf die ursprüngliche Promise und werden nach
        // einem Fehler nicht ausgeführt. Kein stiller späterer Überschreiber.
        return next;
    }
    checkpoint(guest) {
        if (this.phase !== 'active') throw new Error('Gast-Sitzung nicht aktiv.');
        return this.enqueue(guest);
    }
    // Ein Timeout storniert keinen Firebase-Write. Die Warteschlange bleibt
    // bestehen und Recovery muss weiter auf dessen tatsächlichen Abschluss warten.
    failPending() {
        if (this.phase === 'active' || this.phase === 'closing') this.phase='failed';
    }
    // Ausschließlich nach einem fehlgeschlagenen Checkpoint oder Rückkehr-Save
    // einer gestarteten Sitzung. Der Aufrufer muss Eingaben und fremde Writes sperren.
    // Alle älteren, ggf. gescheiterten Warteschlangeneinträge erst abwarten;
    // danach den aktuellen Fortschritt einmal erneut auf die Heimat projizieren.
    async recover(guest) {
        if (this.phase !== 'failed' || !this.home) throw new Error('Gast-Sitzung nicht wiederherstellbar.');
        this.phase = 'recovering';
        try {
            this.checkCurrent();
            const restored = mergeGuestProgress(this.home, guest);
            await Promise.allSettled([this.tail]);
            // Alte Warteschlangenfehler dürfen uns während des Wartens erneut
            // auf failed setzen; neue Checkpoints sind in beiden Phasen gesperrt.
            if (this.phase !== 'failed' && this.phase !== 'recovering') throw new Error('Gast-Sitzung geändert.');
            this.phase = 'recovering';
            this.checkCurrent();
            await this.confirm(this.write(restored));
            this.checkCurrent();
            await this.confirm(this.flush());
            this.checkCurrent();
            this.phase = 'closed';
            return restored;
        } catch (error) { this.phase = 'failed'; throw error; }
    }
    async finish(guest) {
        if (this.phase !== 'active') throw new Error('Gast-Sitzung nicht aktiv.');
        this.phase = 'closing';
        try {
            const restored = mergeGuestProgress(this.home, guest);
            await this.enqueue(guest);
            this.phase = 'closed';
            return restored;
        } catch (error) { this.phase = 'failed'; throw error; }
    }
}
