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
    for (const type of blocked) window.addEventListener(type,intercept,{capture:true,passive:false});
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
            if (!emergency && (!state || state.view!=='map' || !state.player || state.inDialog || state.enemy || state.isGameOver || state.dungeonLevel))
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
