// Ausgelagerte Koop-Eingabesperre, Serverzeit-Offset & Loot-Policy (aus coop_session.js)
import {createCombatLootPolicy} from '../multiplayer/shared-combat-loot.mjs';

export const HEX_ID = /^[a-f0-9]{32}$/;
export const BOOT_FENCE_KEY = 'pipboy.coop.guest-recovery.v1';

export function randomHex() {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function sameJson(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
}

export function createServerClockOffset() {
    let offsetMs = 0;
    let lastNow = 0;
    let synced = false;
    let lastSyncedAt = 0;
    const monotonic = () => {
        const next = Date.now() + offsetMs;
        if (next > lastNow) lastNow = next;
        return lastNow;
    };
    return {
        async sync(force = false) {
            if (!window.Network?.db) return monotonic();
            const ts = Date.now();
            if (!force && synced && ts - lastSyncedAt < 60000) {
                return monotonic();
            }
            try {
                const snap = await window.Network.db.ref('.info/serverTimeOffset').once('value');
                const val = snap.val();
                if (Number.isFinite(val)) {
                    if (!synced || Math.abs(val - offsetMs) > 5000) {
                        lastNow = 0;
                    }
                    offsetMs = val;
                    synced = true;
                    lastSyncedAt = Date.now();
                }
            } catch { /* keep last known offset */ }
            return monotonic();
        },
        now: monotonic,
    };
}

export function buildLootPolicy() {
    const items = window.Game?.items || window.GameData?.items || {};
    const prefixes = window.Game?.lootPrefixes || {};
    const chances = window.Game?.lootChances || [];
    if (!Object.keys(prefixes).length || !chances.length) return undefined;
    try {
        return createCombatLootPolicy({itemDefs: items, prefixes, chances});
    } catch {
        return undefined;
    }
}

export function createCoopInputController({
    window,
    run,
    stopExistingInput,
    canRelease,
    clock = Date.now,
    minStepMs = 150,
    allowedTargetSelector = '[data-coop-interactive], .coop-sector-lab, #coop-hud, #coop-combat-overlay, #coop-tutorial-overlay, #pip-system-dialog, .pip-system-dialog-layer, #bug-report-overlay, #game-header .hud-xp, .coop-lock-bug-btn'
}) {
    const blockedEvents = ['keydown', 'keyup', 'keypress', 'click', 'dblclick', 'pointerdown', 'pointerup',
        'mousedown', 'mouseup', 'submit', 'contextmenu'];
    const directions = Object.freeze({
        ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
        w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
    });
    let phase = 'new';
    let lastStep = null;

    const isAllowedTarget = target => {
        if (!target || typeof target.closest !== 'function') return false;
        return Boolean(target.closest(allowedTargetSelector));
    };

    const isMapCanvasTarget = target => {
        if (!target || typeof target.closest !== 'function') return false;
        if (target.closest('button, a, input, select, textarea, #val-sector-display, #nav-pfeil, #btn-camp-overlay')) return false;
        return Boolean(target.closest('#game-canvas, #map-view'));
    };

    const step = direction => {
        if (!direction || run.getPhase() !== 'active') return;
        if (typeof document !== 'undefined' && document.getElementById('bug-report-overlay')) return;
        if (typeof window !== 'undefined' && window.CoopTutorial?.isOpen?.()) return;
        if (typeof window !== 'undefined' && typeof window.UI?.istBlockierendesOverlayOffen === 'function' && window.UI.istBlockierendesOverlayOffen()) return;
        const now = clock();
        if (Number.isFinite(now) && lastStep !== null && now - lastStep < minStepMs) return;
        if (Number.isFinite(now)) lastStep = now;
        try {
            run.move(...direction);
        } catch { /* ignore move block */ }
    };

    const intercept = e => {
        if (phase !== 'active') return;
        const target = e.target;
        if (isAllowedTarget(target)) return;
        if (typeof document !== 'undefined' && document.getElementById('bug-report-overlay')) return;

        if (e.type === 'keydown') {
            if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && ((e.code === 'KeyB') || (typeof e.key === 'string' && e.key.toLowerCase() === 'b'))) {
                return;
            }
            if (target && typeof target.closest === 'function' && target.closest('input, textarea, select')) return;
            if (!e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                const k = typeof e.key === 'string' && e.key.length === 1 ? e.key.toLowerCase() : e.key;
                if (Object.hasOwn(directions, k) && window.Game?.state?.view === 'map') {
                    if (e.cancelable) e.preventDefault();
                    e.stopImmediatePropagation();
                    const rawDir = directions[k];
                    const resolved = (typeof window.UI?.resolveMapMoveDirection === 'function')
                        ? window.UI.resolveMapMoveDirection(rawDir[0], rawDir[1])
                        : null;
                    step(resolved ? [resolved.dx, resolved.dy] : rawDir);
                    return;
                }
            }
            if (window.Game?.state?.view === 'map') {
                if (e.cancelable) e.preventDefault();
                e.stopImmediatePropagation();
            }
            return;
        }

        // Canvas/Touch-Joystick auf der Karte zulassen (UI.handleTouchStart routet an CoopSession.move),
        // aber alle Einzelspieler-Buttons/Header/Nav außerhalb von Koop-Overlays blockieren.
        if (window.Game?.state?.view === 'map' && isMapCanvasTarget(target)) {
            return;
        }
        if (e.cancelable) e.preventDefault();
        e.stopImmediatePropagation();
    };

    return Object.freeze({
        getPhase: () => phase,
        start() {
            if (phase !== 'new') return;
            const stopped = stopExistingInput();
            if (stopped && typeof stopped.then === 'function') Promise.resolve(stopped).catch(() => {});
            for (const name of blockedEvents) {
                window.addEventListener(name, intercept, {capture: true, passive: false});
            }
            phase = 'active';
        },
        release({force = false} = {}) {
            if (phase === 'closed') return;
            if (!force && typeof canRelease === 'function' && canRelease() !== true) {
                throw new Error('Eingabefreigabe nicht bestätigt.');
            }
            for (const name of blockedEvents) {
                window.removeEventListener(name, intercept, {capture: true});
            }
            phase = 'closed';
        },
    });
}
