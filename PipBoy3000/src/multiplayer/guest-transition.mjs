// Labor-Protokoll für den Weltwechsel. Es bietet selbst keine Spiel- oder
// Netzwerksperre: acquire/release müssen sämtliche Eingaben UND Speicherpfade
// tatsächlich abdecken. acquire darf nur nach sicherer Sperre zurückkehren;
// release darf bei Fehler keine Schutzsperre aufheben. Im Gastbetrieb muss
// eine separate, dauerhaft wirksame Speicherbarriere bestehen, auch bei einem
// Checkpointfehler. Bis zur Integration und Prüfung bleibt es unbenutzt.
import {captureHome} from './guest-save.mjs';
import {GuestSaveSession} from './guest-session.mjs';

const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':
 x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);

export class GuestTransition {
    constructor({acquire, release, getState, installGuest, installHome, flush, write, isCurrent, quarantine, saveBridge, reloadMarker,
        checkpointTimeoutMs=15000, setTimer=setTimeout, clearTimer=clearTimeout}) {
        if ([acquire,release,getState,installGuest,installHome,flush,write,isCurrent,setTimer,clearTimer].some(fn=>typeof fn !== 'function') ||
            (quarantine !== undefined && typeof quarantine !== 'function') ||
            (saveBridge !== undefined && (!saveBridge || typeof saveBridge.attach !== 'function' || typeof saveBridge.detach !== 'function')) ||
            (reloadMarker !== undefined && (!reloadMarker || typeof reloadMarker.begin !== 'function' || typeof reloadMarker.clear !== 'function')) ||
            !Number.isInteger(checkpointTimeoutMs) || checkpointTimeoutMs<1 || checkpointTimeoutMs>120000)
            throw new Error('Unvollständiger Übergangsadapter.');
        Object.assign(this,{acquire,release,getState,installGuest,installHome,quarantine,saveBridge,reloadMarker,checkpointTimeoutMs,setTimer,clearTimer});
        this.session=new GuestSaveSession({flush,write,isCurrent});
        this.phase='new'; this.lock=null; this.home=null; this.quarantineError=null; this.bridgeToken=null; this.reloadToken=null; this.releasePending=false;
        this.entryRollback=false;
    }
    checkpointFailed() {
        // Verspätete Fehler bereits vorhandener Checkpoints dürfen einen
        // begonnenen Wiederherstellungsversuch nicht erneut umschalten.
        if (this.phase==='recovering' || this.phase==='closed') return;
        this.phase='failed';
        if (!this.lock && this.quarantine) {
            try { this.lock=this.quarantine(); }
            catch (error) { this.quarantineError=error; }
        }
    }
    async enter(host, validateTeam) {
        if (this.phase !== 'new') throw new Error('Übergang bereits gestartet.');
        if (validateTeam!==undefined && typeof validateTeam!=='function') throw new Error('Truppprüfung ungültig.');
        const checkTeam=async()=>{
            if (validateTeam && await validateTeam()!==true) throw new Error('Truppprüfung nicht bestätigt.');
            this.session.checkCurrent();
        };
        this.phase='locking';
        try {
            // Die Sperre muss vor dem Lesen des Spielstands wirksam sein.
            this.lock=await this.acquire();
            if (!this.lock) throw new Error('Übergangssperre fehlt.');
            this.phase='entering';
            this.home=captureHome(this.getState());
            this.session.checkCurrent();
            // Die (optionale) dauerhafte Warnung muss vor jedem Weltwechsel
            // angelegt sein. Fehler halten den Übergang gesperrt.
            if (this.reloadMarker) {
                this.reloadToken=this.reloadMarker.begin(this.home);
                if (!this.reloadToken || typeof this.reloadToken.then === 'function') throw new Error('Absturzmarker nicht bestätigt.');
            }
            await this.session.begin(this.home);
            this.session.checkCurrent();
            // Bis zum Start der Installation ist die Heimat noch vorhanden.
            this.entryRollback='home';
            // Der Trupp kann während der Cloud-Barriere beendet worden sein.
            // Prüfen, solange beide Sperren noch gehalten werden. Die Prüfung
            // ist ein Hinweis, keine atomare Autorisierung für Weltaktionen.
            await checkTeam();
            // Ab dem ersten Installationsaufruf ist ein teilweiser Wechsel
            // möglich; Fehler darin dürfen nicht als unveränderte Heimat gelten.
            this.entryRollback=false;
            // installGuest darf ausschließlich die Laufzeit ändern und muss
            // bei Fehlern eine vollständige Wiederherstellung ermöglichen.
            await this.installGuest(host, captureHome(this.home));
            // Nur nach vollständig bestätigter Installation und vor jeder
            // Freigabe kann der ursprüngliche Stand ohne Gastfortschritt zurück.
            this.entryRollback='guest';
            this.session.checkCurrent();
            // Auch eine langwierige Installation darf keine veraltete
            // Truppbestätigung in eine Freigabe umwandeln.
            await checkTeam();
            // Brücke vor der Eingabefreigabe anmelden: sonst könnte ein Save
            // unmittelbar nach dem Weltwechsel ohne Checkpoint verloren gehen.
            // Während der Freigabe ist die Session bereits aktiv, aber die
            // Eingabesicherung muss bis zur erfolgreichen Freigabe gelten.
            this.entryRollback=false;
            this.phase='active'; this.releasePending=true;
            if (this.saveBridge) {
                this.bridgeToken=this.saveBridge.attach(this);
                if (!this.bridgeToken) throw new Error('Gast-Savebrücke fehlt.');
            }
            await this.release(this.lock, 'guest');
            this.lock=null; this.releasePending=false;
            if (this.phase!=='active') {
                this.checkpointFailed();
                throw new Error('Gast-Speicherung während der Freigabe fehlgeschlagen.');
            }
        } catch (error) {
            // Nie still entsperren: insbesondere nach teilweisem Weltwechsel
            // wäre ein normales Autosave ein möglicher Datenverlust.
            this.phase='failed'; throw error;
        }
    }
    // Eng begrenzter Labor-Abbruch nach bestätigtem Heimat-Save: vor Beginn
    // oder nach Abschluss der Installation, aber nie während Teilinstallation
    // oder nach Freigabe. Sperren und Marker bleiben bewusst bestehen; Timer,
    // weitere Tabs und eine sichere Entsperrung sind noch nicht gelöst.
    async restoreFailedEntry() {
        if (this.phase!=='failed' || !this.lock || !['home','guest'].includes(this.entryRollback) || this.session.phase!=='active')
            throw new Error('Eintritt nicht wiederherstellbar.');
        this.phase='restoring-entry';
        try {
            this.session.checkCurrent();
            if (this.entryRollback==='home') {
                // Keine stillen Änderungen durch Timer oder andere Wege
                // verwerfen und keine unveränderte Heimat vortäuschen.
                if (JSON.stringify(captureHome(this.getState()))!==JSON.stringify(this.home))
                    throw new Error('Heimatstand während Eintritt geändert.');
            } else {
                const expected=captureHome(this.home);
                await this.installHome(captureHome(expected));
                this.session.checkCurrent();
                if (stable(captureHome(this.getState()))!==stable(expected)) throw new Error('Heimatinstallation nicht bestätigt.');
            }
            this.entryRollback=false;
            this.session.checkCurrent();
            this.session.phase='closed';
            this.phase='home-locked';
        } catch (error) { this.phase='failed'; throw error; }
    }
    checkpoint() {
        if (this.phase !== 'active') throw new Error('Gastbetrieb nicht aktiv.');
        try {
            const pending=this.session.checkpoint(this.getState());
            return new Promise((resolve,reject) => {
                let timedOut=false;
                const timer=this.setTimer(() => {
                    timedOut=true;
                    this.session.failPending();
                    this.checkpointFailed();
                    reject(new Error('Cloud-Speicherung dauert zu lange.'));
                },this.checkpointTimeoutMs);
                pending.then(result=>{
                    this.clearTimer(timer);
                    if (!timedOut) resolve(result);
                },error=>{
                    this.clearTimer(timer);
                    if (!timedOut) { this.checkpointFailed(); reject(error); }
                });
            });
        } catch (error) { this.checkpointFailed(); throw error; }
    }
    // Ein gezielter Wiederholungsversuch nach Checkpoint- oder Rückkehr-Savefehler.
    // Nur mit gehaltener Eingabesicherung; Fehler oder Sitzungswechsel lassen
    // die Sperren bestehen. Einstieg-/Installationsfehler bleiben offen.
    async recover() {
        if (this.phase!=='failed' || !this.lock || !this.quarantine || this.session.phase!=='failed')
            throw new Error('Wiederherstellung nicht verfügbar.');
        this.phase='recovering';
        try {
            const restored=await this.session.recover(this.getState());
            this.session.checkCurrent();
            const expected=captureHome(restored);
            await this.installHome(captureHome(expected));
            this.session.checkCurrent();
            if (stable(captureHome(this.getState()))!==stable(expected)) throw new Error('Heimatinstallation nicht bestätigt.');
            if (this.bridgeToken) { this.saveBridge.detach(this.bridgeToken); this.bridgeToken=null; }
            // Der Marker muss auch bei abgelehnter oder noch laufender
            // Freigabe bestehen. Das ist weiterhin keine geräteübergreifende
            // Sperre und macht die Freigabe selbst nicht produktionssicher.
            await this.release(this.lock,'home');
            this.lock=null;
            this.session.checkCurrent();
            if (stable(captureHome(this.getState()))!==stable(expected)) throw new Error('Heimatstand während Freigabe geändert.');
            if (this.reloadToken) {
                const cleared=this.reloadMarker.clear(this.reloadToken);
                if (cleared && typeof cleared.then === 'function') { Promise.resolve(cleared).catch(()=>{}); throw new Error('Absturzmarker muss synchron entfernt werden.'); }
                this.reloadToken=null;
            }
            this.phase='closed';
        } catch (error) { this.phase='failed'; this.checkpointFailed(); throw error; }
    }
    async leave() {
        if (this.phase !== 'active' || this.releasePending) throw new Error('Gastbetrieb nicht aktiv.');
        this.phase='locking-exit';
        try {
            this.lock=await this.acquire();
            if (!this.lock) throw new Error('Übergangssperre fehlt.');
            this.phase='leaving';
            const restored=await this.session.finish(this.getState());
            this.session.checkCurrent();
            const expected=captureHome(restored);
            await this.installHome(captureHome(expected));
            this.session.checkCurrent();
            if (stable(captureHome(this.getState()))!==stable(expected)) throw new Error('Heimatinstallation nicht bestätigt.');
            if (this.bridgeToken) { this.saveBridge.detach(this.bridgeToken); this.bridgeToken=null; }
            // Der Marker muss auch bei abgelehnter oder noch laufender
            // Freigabe bestehen. Das ist weiterhin keine geräteübergreifende
            // Sperre und macht die Freigabe selbst nicht produktionssicher.
            await this.release(this.lock,'home');
            this.lock=null;
            this.session.checkCurrent();
            if (stable(captureHome(this.getState()))!==stable(expected)) throw new Error('Heimatstand während Freigabe geändert.');
            if (this.reloadToken) {
                const cleared=this.reloadMarker.clear(this.reloadToken);
                if (cleared && typeof cleared.then === 'function') { Promise.resolve(cleared).catch(()=>{}); throw new Error('Absturzmarker muss synchron entfernt werden.'); }
                this.reloadToken=null;
            }
            this.phase='closed';
        } catch(error) { this.checkpointFailed(); throw error; }
    }
}
