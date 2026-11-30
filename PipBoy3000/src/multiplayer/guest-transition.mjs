// Labor-Protokoll für den Weltwechsel. Es bietet selbst keine Spiel- oder
// Netzwerksperre: acquire/release müssen sämtliche Eingaben UND Speicherpfade
// tatsächlich abdecken. acquire darf nur nach sicherer Sperre zurückkehren;
// release darf bei Fehler keine Schutzsperre aufheben. Im Gastbetrieb muss
// eine separate, dauerhaft wirksame Speicherbarriere bestehen, auch bei einem
// Checkpointfehler. Bis zur Integration und Prüfung bleibt es unbenutzt.
import {captureHome} from './guest-save.mjs';
import {GuestSaveSession} from './guest-session.mjs';

export class GuestTransition {
    constructor({acquire, release, getState, installGuest, installHome, flush, write, isCurrent}) {
        if ([acquire,release,getState,installGuest,installHome,flush,write,isCurrent].some(fn=>typeof fn !== 'function'))
            throw new Error('Unvollständiger Übergangsadapter.');
        Object.assign(this,{acquire,release,getState,installGuest,installHome});
        this.session=new GuestSaveSession({flush,write,isCurrent});
        this.phase='new'; this.lock=null; this.home=null;
    }
    async enter(host) {
        if (this.phase !== 'new') throw new Error('Übergang bereits gestartet.');
        this.phase='locking';
        try {
            // Die Sperre muss vor dem Lesen des Spielstands wirksam sein.
            this.lock=await this.acquire();
            if (!this.lock) throw new Error('Übergangssperre fehlt.');
            this.phase='entering';
            this.home=captureHome(this.getState());
            await this.session.begin(this.home);
            this.session.checkCurrent();
            // installGuest darf ausschließlich die Laufzeit ändern und muss
            // bei Fehlern eine vollständige Wiederherstellung ermöglichen.
            await this.installGuest(host, captureHome(this.home));
            this.session.checkCurrent();
            // Auch der freigegebene Gastbetrieb benötigt weiterhin einen
            // separaten Schutz aller nicht projizierten Speicherwege.
            await this.release(this.lock, 'guest');
            this.lock=null; this.phase='active';
        } catch (error) {
            // Nie still entsperren: insbesondere nach teilweisem Weltwechsel
            // wäre ein normales Autosave ein möglicher Datenverlust.
            this.phase='failed'; throw error;
        }
    }
    checkpoint() {
        if (this.phase !== 'active') throw new Error('Gastbetrieb nicht aktiv.');
        try {
            const pending=this.session.checkpoint(this.getState());
            return pending.catch(error=>{ this.phase='failed'; throw error; });
        } catch (error) { this.phase='failed'; throw error; }
    }
    async leave() {
        if (this.phase !== 'active') throw new Error('Gastbetrieb nicht aktiv.');
        this.phase='locking-exit';
        try {
            this.lock=await this.acquire();
            if (!this.lock) throw new Error('Übergangssperre fehlt.');
            this.phase='leaving';
            const restored=await this.session.finish(this.getState());
            this.session.checkCurrent();
            await this.installHome(restored);
            this.session.checkCurrent();
            await this.release(this.lock, 'home');
            this.lock=null; this.phase='closed';
        } catch(error) { this.phase='failed'; throw error; }
    }
}
