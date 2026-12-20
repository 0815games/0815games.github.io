// Kurze lokale Eingabesperre für künftige Weltwechsel. Noch nicht aktiviert.
// Das ist keine vollständige Spiellogik-/Timersperre und keine Schutzgrenze
// gegen manipulierte Clients. Automatische und bereits gestartete Aktionen
// müssen vor einer echten Einbindung weiterhin separat ausgeschlossen werden.
window.CoopInputGuard = (() => {
    let token=null, overlay=null, previousFocus=null, bugTimer=null;
    const blocked=['keydown','keyup','keypress','click','dblclick','pointerdown','pointerup','pointermove',
        'mousedown','mouseup','touchstart','touchmove','touchend','touchcancel','submit','contextmenu'];
    const isSystemModalEvent = event => {
        if (typeof document === 'undefined') return false;
        const target = event?.target;
        if (target && typeof target.closest === 'function' && target.closest('.pip-system-dialog-layer, #bug-report-overlay, .coop-lock-bug-btn')) {
            return true;
        }
        if (typeof event?.type === 'string' && event.type.startsWith('key') && document.querySelector('.pip-system-dialog-layer, #bug-report-overlay')) {
            return true;
        }
        return false;
    };
    const intercept = event => {
        if (!token) return;
        if (isSystemModalEvent(event)) return;
        if (event.cancelable) event.preventDefault();
        event.stopImmediatePropagation();
    };
    // Vor den Spiel-Handlern registriert, damit auch window-Handler und
    // programmatisch ausgelöste Klicks während der Sperre abgefangen werden.
    if (typeof window.addEventListener === 'function') {
        for (const type of blocked) window.addEventListener(type,intercept,{capture:true,passive:false});
    }
    const appendBugFallback = (targetOverlay, emergency) => {
        if (!targetOverlay || !targetOverlay.isConnected) return;
        if (targetOverlay.querySelector('.coop-lock-bug-btn')) return;
        if (typeof window.UI?.openQuickBugReport !== 'function') return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'action-button coop-lock-bug-btn';
        btn.textContent = '🐞 BUG MELDEN';
        btn.onclick = () => {
            window.UI.openQuickBugReport(
                emergency ? 'coop-emergency-lock' : 'coop-transition-timeout',
                targetOverlay.firstChild?.textContent || 'Koop-Sperre aktiv'
            );
        };
        targetOverlay.appendChild(btn);
    };
    const hold = emergency => {
            if (token) throw new Error('Eingabesicherung bereits aktiv.');
            const state=window.Game && window.Game.state;
            // Bei einem bereits eingetretenen Fehler werden Eingaben auch in
            // unsicheren Ansichten angehalten; das allein erlaubt KEINE Rückkehr.
            if (!emergency && (!state || state.view!=='map' || !state.player || state.inDialog || state.enemy || state.isGameOver || state.dungeonLevel || state.inCityHub))
                throw new Error('Weltwechsel nur auf der freien Karte möglich.');
            if (!document.body) throw new Error('Eingabesicherung nicht verfügbar.');
            const ui=window.UI;
            if (ui && ui.touchState && (ui.touchState.active || ui.touchState.timer)) {
                if (typeof ui.stopJoystick!=='function') throw new Error('Touchsteuerung nicht gestoppt.');
                ui.stopJoystick();
                if (ui.touchState.active || ui.touchState.timer) throw new Error('Touchsteuerung nicht gestoppt.');
            }
            previousFocus=document.activeElement;
            overlay=document.createElement('div');
            overlay.className='coop-transition-lock'; overlay.tabIndex=-1;
            overlay.setAttribute('role','status'); overlay.setAttribute('aria-live','polite');
            overlay.textContent=emergency ? 'GAST-SPEICHERUNG UNTERBROCHEN – SICHERUNG AKTIV' : 'VERBINDUNG ZUM TRUPP WIRD VORBEREITET …';
            document.body.appendChild(overlay);
            token=Object.freeze({});
            if (emergency) {
                appendBugFallback(overlay, true);
            } else if (typeof setTimeout === 'function') {
                const lockedOverlay = overlay;
                const lockedToken = token;
                bugTimer = setTimeout(() => {
                    if (token === lockedToken && overlay === lockedOverlay) {
                        appendBugFallback(lockedOverlay, false);
                    }
                }, 8000);
            }
            try { overlay.focus(); } catch (_) { /* Sperre bleibt wirksam. */ }
            return token;
    };
    return Object.freeze({
        isLocked:()=>token!==null,
        lock:()=>hold(false),
        lockEmergency:()=>hold(true),
        unlock:proof=>{
            if (!token || proof!==token) throw new Error('Ungültige Eingabe-Freigabe.');
            if (bugTimer !== null && typeof clearTimeout === 'function') { clearTimeout(bugTimer); bugTimer = null; }
            const focus=previousFocus;
            if (overlay) overlay.remove();
            overlay=null; previousFocus=null; token=null;
            try { if (focus && focus.isConnected && typeof focus.focus==='function') focus.focus(); } catch (_) {}
        }
    });
})();
// Experimentelle Aktionsbarriere für einen späteren eingeschränkten Trupplauf.
// Standardmäßig AUS und derzeit von keinem Spielfluss eingeschaltet. Sie
// schützt nur die explizit markierten Methoden, NICHT direkte state-Zugriffe,
// bereits laufende asynchrone Aktionen, andere Tabs oder manipulierte Clients.
// Sie ersetzt weder den Gast-Speicherschutz noch eine Serverautorisierung.
window.CoopWalkActionGuard = (() => {
    let token=null, canRelease=null, generation=0;
    return Object.freeze({
        isBlocked:()=>token!==null,
        generation:()=>generation,
        acquire:options=>{
            if (token) throw new Error('Trupp-Aktionssperre bereits aktiv.');
            const state=window.Game?.state;
            if (!options || typeof options.canRelease!=='function' || !state || state.view!=='map' ||
                !state.player || state.enemy || state.inDialog || state.dungeonLevel || state.inCityHub || state.isGameOver ||
                window.MiniGames?.active || window.MiniGames?.dice?.rolling || window.MiniGames?.defusal?.isRunning ||
                window.Tutorial?.offen || window.Tutorial?.aktionLaeuft)
                throw new Error('Trupp-Aktionssperre nicht bereit.');
            // Release-Bedingung muss eine unabhängige Rückkehr-/Sicherheits-
            // prüfung liefern. Ein Promise ist ausdrücklich keine Bestätigung.
            canRelease=options.canRelease;token=Object.freeze({});generation++;return token;
        },
        release:proof=>{
            if (!token || token!==proof) throw new Error('Ungültige Trupp-Aktionsfreigabe.');
            const permitted=canRelease();
            if (permitted && typeof permitted.then==='function') Promise.resolve(permitted).catch(()=>{});
            if (permitted!==true) throw new Error('Trupp-Aktionsfreigabe nicht bestätigt.');
            token=null;canRelease=null;generation++;
        }
    });
})();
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
