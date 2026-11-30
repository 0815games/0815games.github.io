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
        if (!this.isCurrent()) throw new Error('Sitzung geändert.');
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
