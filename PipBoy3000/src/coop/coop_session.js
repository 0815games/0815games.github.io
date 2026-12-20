// Produktive Client-Koordination für das Zweiertrupp-Coop-System.
// Verbindet UI (Freunde, Karte, Sektorwechsel, Gemeinsamer Kampf) direkt
// über Firebase Realtime Database (`window.Network.db` / `coopDirect/*`) —
// komplett ohne Vercel oder eigenen Backend-Server für GitHub Pages.
import {createFirebaseCoopClient} from '../multiplayer/firebase-coop-client.mjs';
import {createGuestSlotGameRuntime, createGuestSlotRecoveryRuntime} from '../multiplayer/guest-slot-game-runtime.mjs';
import {createGuestSlotJournalStore} from '../multiplayer/guest-slot-journal.mjs';
import {createTeamWorldRuntime} from '../multiplayer/team-world-runtime.mjs';
import {createTeamWalkRuntime} from '../multiplayer/team-walk-runtime.mjs';
import {createTeamWalkOnly} from '../multiplayer/team-walk-only.mjs';
import {createWalkJoystickStopper} from '../multiplayer/team-walk-input.mjs';
import {createAuthorityPositionClient} from '../multiplayer/team-authority-position-client.mjs';
import {createTeamPositionTracker} from '../multiplayer/team-position-client.mjs';
import {createAuthoritySectorClient} from '../multiplayer/team-authority-sector-client.mjs';
import {fingerprintTeamTarget} from '../multiplayer/team-sector-target-client.mjs';
import {createTeamSectorGameAdapter, prepareTeamTargetSector} from '../multiplayer/team-sector-game-adapter.mjs';
import {createTeamSectorHandoff} from '../multiplayer/team-sector-handoff.mjs';
import {createSharedCombatGameRuntime} from '../multiplayer/shared-combat-game-runtime.mjs';
import {createCombatLootPolicy} from '../multiplayer/shared-combat-loot.mjs';
import {fingerprintSlotSnapshotWeb} from '../multiplayer/slot-snapshot-fingerprint.mjs';
import {captureHome} from '../multiplayer/guest-save.mjs';

const HEX_ID = /^[a-f0-9]{32}$/;
const BOOT_FENCE_KEY = 'pipboy.coop.guest-recovery.v1';

function randomHex() {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}

function sameJson(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
}

function createServerClockOffset() {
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

function buildLootPolicy() {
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

function createCoopInputController({window, run, stopExistingInput, canRelease, clock = Date.now, minStepMs = 150}) {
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
        if (target.closest('[data-coop-interactive], .coop-sector-lab, #coop-hud, #coop-combat-overlay, #coop-tutorial-overlay, #pip-system-dialog, .pip-system-dialog-layer, #bug-report-overlay, #game-header .hud-xp, .coop-lock-bug-btn')) {
            return true;
        }
        return false;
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

function formatChatTime(ts) {
    if (!Number.isFinite(ts) || ts <= 0) return '';
    try {
        const d = new Date(ts);
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    } catch {
        return '';
    }
}

function renderCoopChatMessages(container, messages, myUid) {
    if (!container) return;
    container.replaceChildren();
    const list = Array.isArray(messages) ? messages : [];
    if (!list.length) {
        const empty = document.createElement('p');
        empty.className = 'text-green-700 text-[11px]';
        empty.textContent = 'Noch keine Funk-Nachrichten.';
        container.appendChild(empty);
        return;
    }
    for (const msg of list) {
        const line = document.createElement('div');
        line.className = msg.uid === myUid ? 'text-green-200 leading-tight break-words' : 'text-yellow-200 leading-tight break-words';
        const timeStr = formatChatTime(msg.at);
        const sender = document.createElement('strong');
        sender.className = msg.uid === myUid ? 'text-[#39ff14]' : 'text-yellow-400';
        sender.textContent = `${timeStr ? `[${timeStr}] ` : ''}${msg.uid === myUid ? 'DU' : (msg.name || 'PARTNER')}: `;
        const body = document.createElement('span');
        body.textContent = msg.text;
        line.append(sender, body);
        container.appendChild(line);
    }
    container.scrollTop = container.scrollHeight;
}

function renderCoopHud(sessionState, actions) {
    let hud = document.getElementById('coop-hud');
    if (!sessionState || !['waiting-guest', 'joining', 'active', 'combat', 'error', 'recovering'].includes(sessionState.phase)) {
        if (hud) hud.remove();
        return;
    }
    const mainContent = document.getElementById('main-content');
    const mainPanel = document.getElementById('main-panel');
    const inMainContent = Boolean(mainContent);
    const inlineClass = 'coop-hud-inline font-mono text-xs text-green-300';
    const fixedClass = 'fixed top-14 right-0 z-[3500] flex flex-row items-start justify-end pointer-events-none font-mono text-xs text-green-300 max-w-[calc(100%-0.35rem)]';

    if (!hud) {
        hud = document.createElement('section');
        hud.id = 'coop-hud';
        hud.dataset.coopInteractive = '1';
        if (inMainContent) {
            hud.className = inlineClass;
            mainContent.insertBefore(hud, mainPanel || mainContent.firstChild);
        } else {
            hud.className = fixedClass;
            hud.style.top = 'max(3.5rem, calc(env(safe-area-inset-top, 0px) + 3.25rem))';
            document.body.appendChild(hud);
        }
    } else if (inMainContent && hud.parentElement !== mainContent) {
        hud.className = inlineClass;
        hud.style.top = '';
        mainContent.insertBefore(hud, mainPanel || mainContent.firstChild);
    }

    if (hud.dataset.userToggled !== '1') {
        hud.dataset.drawerOpen = sessionState.phase === 'active' ? '0' : '1';
    }
    const isOpen = hud.dataset.drawerOpen !== '0';
    hud.classList.toggle('coop-hud-collapsed', !isOpen);

    const curSec = window.Game?.state?.sector;
    const ownPos = window.Game?.state?.player;
    const pos = sessionState.partnerPos;
    const syncHealth = sessionState.syncHealth || 'online';
    const syncIcon = syncHealth === 'offline' ? '🔴' : (syncHealth === 'reconnecting' ? '🟡' : '🟢');
    const secLabel = curSec && Number.isInteger(curSec.x) && Number.isInteger(curSec.y) ? `S[${curSec.x},${curSec.y}] ` : '';
    const dist = (pos && Number.isInteger(pos.x) && Number.isInteger(pos.y) && ownPos && Number.isInteger(ownPos.x) && Number.isInteger(ownPos.y))
        ? ` · ${Math.abs(pos.x - ownPos.x) + Math.abs(pos.y - ownPos.y)}F`
        : '';
    const minLeft = Number.isFinite(sessionState.until)
        ? ` · ⏳${Math.max(1, Math.ceil((sessionState.until - Date.now()) / 60000))}m`
        : '';
    const statusLineText = (pos && Number.isInteger(pos.x) && Number.isInteger(pos.y)
        ? `${secLabel}PARTNER [${pos.x},${pos.y}]${dist}`
        : (sessionState.phase === 'combat' ? `${secLabel}IM KAMPF` : `${secLabel}VERBUNDEN`)) + minLeft;

    const chatList = Array.isArray(sessionState.chat) ? sessionState.chat : [];
    const lastMsg = chatList.length ? chatList[chatList.length - 1] : null;
    const chatSig = `${chatList.length}:${lastMsg?.id || ''}:${lastMsg?.at || 0}`;
    const pp = sessionState.partnerProfile;
    const hasVitals = Boolean(['active', 'combat'].includes(sessionState.phase) && pp && Number.isFinite(pp.hp) && Number.isFinite(pp.maxHp) && pp.maxHp > 0);
    const dun = sessionState.dungeon;
    const structKey = [
        sessionState.phase,
        sessionState.role || '',
        sessionState.partnerName || '',
        isOpen ? '1' : '0',
        syncHealth,
        sessionState.unreadChat || 0,
        sessionState.chatToast ? sessionState.chatToast.text : '',
        hasVitals ? '1' : '0',
        sessionState.pendingSector ? `${sessionState.pendingSector.toX},${sessionState.pendingSector.toY}` : '',
        dun ? `${dun.status}:${dun.level}:${dun.type}` : '',
        sessionState.trade?.status || '',
        hud.dataset.sectorOpen || '0',
        hud.dataset.dungeonOpen || '0',
        sessionState.lastError || '',
        Boolean(sessionState.partnerPos),
    ].join('|');

    const chatInputFocused = document.activeElement && document.activeElement.id === 'coop-chat-input' && hud.contains(document.activeElement);
    if ((chatInputFocused || hud.dataset.structKey === structKey) && hud.querySelector('#coop-drawer-panel')) {
        if (hud.dataset.chatSig !== chatSig) {
            const msgBox = hud.querySelector('#coop-chat-messages');
            renderCoopChatMessages(msgBox, sessionState.chat, window.Network?.myId);
            hud.dataset.chatSig = chatSig;
        }
        const statusEl = hud.querySelector('#coop-status-line');
        if (statusEl && statusEl.textContent !== statusLineText) statusEl.textContent = statusLineText;
        const syncEl = hud.querySelector('#coop-sync-pill');
        if (syncEl) {
            const syncTxt = syncHealth === 'offline' ? '🔴 OFFLINE' : (syncHealth === 'reconnecting' ? '🟡 RECONNECT' : '🟢 SYNC');
            if (syncEl.textContent !== syncTxt) syncEl.textContent = syncTxt;
        }
        if (hasVitals) {
            const vitalsEl = hud.querySelector('#coop-partner-vitals');
            if (vitalsEl) {
                const pct = Math.max(0, Math.min(100, Math.round((pp.hp / pp.maxHp) * 100)));
                const vLeft = vitalsEl.querySelector('[data-vitals-hp]');
                const vRight = vitalsEl.querySelector('[data-vitals-wpn]');
                const vBar = vitalsEl.querySelector('[data-vitals-bar]');
                if (vLeft) vLeft.textContent = `❤️ ${Math.round(pp.hp)}/${Math.round(pp.maxHp)} TP${pp.lvl ? ` · LVL ${pp.lvl}` : ''}`;
                if (vRight) vRight.textContent = pp.weaponName ? `🔫 ${pp.weaponName}` : '';
                if (vBar) vBar.style.width = `${pct}%`;
            }
        }
        return;
    }
    hud.dataset.structKey = structKey;
    hud.dataset.chatSig = chatSig;

    hud.replaceChildren();

    // Linke Griffleiste zum Ein- & Ausfahren + Chat-Hinweis bei eingeklapptem Drawer
    const handleCol = document.createElement('div');
    handleCol.className = 'coop-drawer-handle-col';
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.id = 'coop-drawer-tab';
    tabBtn.className = 'coop-drawer-tab';
    tabBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    tabBtn.setAttribute('aria-label', isOpen ? 'Koop-Leiste einklappen' : 'Koop-Leiste ausklappen');
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'font-bold text-sm leading-none';
    arrowSpan.textContent = isOpen ? '›' : '‹';
    const labelSpan = document.createElement('span');
    labelSpan.className = 'font-bold text-[11px] leading-none';
    labelSpan.textContent = sessionState.phase === 'waiting-guest' ? `WARTET ${syncIcon}` : `KOOP ${syncIcon}`;
    tabBtn.append(arrowSpan, labelSpan);
    if (!isOpen && sessionState.unreadChat > 0) {
        const badge = document.createElement('span');
        badge.className = 'text-yellow-300 font-bold text-[10px] animate-pulse';
        badge.textContent = `💬${sessionState.unreadChat}`;
        tabBtn.appendChild(badge);
    }
    tabBtn.onclick = () => {
        const nextOpen = hud.dataset.drawerOpen === '0';
        hud.dataset.userToggled = '1';
        hud.dataset.drawerOpen = nextOpen ? '1' : '0';
        if (nextOpen && typeof actions.clearUnread === 'function') actions.clearUnread();
        renderCoopHud(sessionState, actions);
    };
    handleCol.appendChild(tabBtn);

    if (!isOpen && sessionState.chatToast) {
        const toast = document.createElement('button');
        toast.type = 'button';
        toast.id = 'coop-chat-toast';
        toast.className = 'coop-chat-toast';
        toast.textContent = `💬 ${sessionState.chatToast.name}: ${sessionState.chatToast.text}`;
        toast.onclick = () => {
            hud.dataset.userToggled = '1';
            hud.dataset.drawerOpen = '1';
            if (typeof actions.clearUnread === 'function') actions.clearUnread();
            renderCoopHud(sessionState, actions);
            hud.querySelector('#coop-chat-input')?.focus();
        };
        handleCol.appendChild(toast);
    }

    // Eigentliche Seitenleiste
    const panel = document.createElement('div');
    panel.id = 'coop-drawer-panel';
    panel.className = 'coop-drawer-panel';

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between gap-1.5 flex-wrap min-w-0 border-b border-green-900 pb-1';
    const title = document.createElement('strong');
    title.className = 'text-yellow-400 min-w-0 break-words text-sm';
    const roleLabel = sessionState.role === 'host' ? 'GASTGEBER' : 'GAST';
    const partnerLabel = sessionState.partnerName || 'Partner';
    title.textContent = sessionState.phase === 'waiting-guest'
        ? `KOOP WARTET: ${partnerLabel.toUpperCase()}`
        : sessionState.phase === 'joining'
            ? `VERBINDE: ${partnerLabel.toUpperCase()} …`
            : sessionState.phase === 'recovering'
                ? 'HEIMAT WIEDERHERSTELLEN …'
                : `KOOP (${roleLabel}) · ${partnerLabel}`;
    header.appendChild(title);

    const statusWrap = document.createElement('div');
    statusWrap.className = 'flex items-center gap-1.5 flex-wrap';

    const syncPill = document.createElement('span');
    syncPill.id = 'coop-sync-pill';
    syncPill.dataset.coopSync = syncHealth;
    if (syncHealth === 'offline') {
        syncPill.className = 'px-1 py-0.5 border border-red-600 text-red-300 bg-red-950/60 text-[10px] font-bold';
        syncPill.textContent = '🔴 OFFLINE';
    } else if (syncHealth === 'reconnecting') {
        syncPill.className = 'px-1 py-0.5 border border-yellow-500 text-yellow-300 bg-yellow-950/60 text-[10px] font-bold animate-pulse';
        syncPill.textContent = '🟡 RECONNECT';
    } else {
        syncPill.className = 'px-1 py-0.5 border border-green-700 text-[#39ff14] bg-green-950/40 text-[10px]';
        syncPill.textContent = '🟢 SYNC';
    }
    statusWrap.appendChild(syncPill);

    if (syncHealth !== 'online' && ['active', 'combat', 'waiting-guest'].includes(sessionState.phase) && typeof actions.reconnect === 'function') {
        const recBtn = document.createElement('button');
        recBtn.type = 'button';
        recBtn.id = 'coop-reconnect-btn';
        recBtn.dataset.coopInteractive = '1';
        recBtn.className = 'px-1.5 py-0.5 border border-yellow-400 text-yellow-200 bg-yellow-950/60 hover:bg-yellow-900/60 text-[10px] font-bold';
        recBtn.textContent = '↻ NEU VERBINDEN';
        recBtn.onclick = () => actions.reconnect();
        statusWrap.appendChild(recBtn);
    }

    const statusBadge = document.createElement('span');
    statusBadge.id = 'coop-status-line';
    statusBadge.className = 'text-green-400 text-[11px]';
    statusBadge.textContent = statusLineText;
    statusWrap.appendChild(statusBadge);
    header.appendChild(statusWrap);
    panel.appendChild(header);

    const ppCheck = sessionState.partnerProfile;
    if (['active', 'combat'].includes(sessionState.phase) && ppCheck && Number.isFinite(ppCheck.hp) && Number.isFinite(ppCheck.maxHp) && ppCheck.maxHp > 0) {
        const pct = Math.max(0, Math.min(100, Math.round((ppCheck.hp / ppCheck.maxHp) * 100)));
        const vitals = document.createElement('div');
        vitals.id = 'coop-partner-vitals';
        vitals.className = 'flex flex-col gap-0.5 border border-green-900/80 bg-black/60 px-2 py-1';
        const vRow = document.createElement('div');
        vRow.className = 'flex items-center justify-between gap-2 text-[11px]';
        const vLeft = document.createElement('span');
        vLeft.dataset.vitalsHp = '1';
        vLeft.className = pct <= 30 ? 'text-red-400 font-bold' : (pct <= 60 ? 'text-yellow-300' : 'text-[#39ff14]');
        vLeft.textContent = `❤️ ${Math.round(ppCheck.hp)}/${Math.round(ppCheck.maxHp)} TP${ppCheck.lvl ? ` · LVL ${ppCheck.lvl}` : ''}`;
        const vRight = document.createElement('span');
        vRight.dataset.vitalsWpn = '1';
        vRight.className = 'text-cyan-300/90 truncate';
        vRight.textContent = ppCheck.weaponName ? `🔫 ${ppCheck.weaponName}` : '';
        vRow.append(vLeft, vRight);
        const barTrack = document.createElement('div');
        barTrack.className = 'w-full h-1 bg-green-950 overflow-hidden';
        const barFill = document.createElement('div');
        barFill.dataset.vitalsBar = '1';
        barFill.className = pct <= 30 ? 'h-full bg-red-500' : (pct <= 60 ? 'h-full bg-yellow-400' : 'h-full bg-[#39ff14]');
        barFill.style.width = `${pct}%`;
        barTrack.appendChild(barFill);
        vitals.append(vRow, barTrack);
        panel.appendChild(vitals);
    }

    if (sessionState.pendingSector) {
        const secWrap = document.createElement('div');
        secWrap.className = 'flex items-center justify-between gap-2 text-cyan-300';
        const secNotice = document.createElement('p');
        secNotice.textContent = `⏳ SEKTORWECHSEL NACH [${sessionState.pendingSector.toX},${sessionState.pendingSector.toY}] ANGEFRAGT …`;
        secWrap.appendChild(secNotice);
        if (typeof actions.cancelSector === 'function') {
            const cancelSecBtn = document.createElement('button');
            cancelSecBtn.type = 'button';
            cancelSecBtn.className = 'coop-btn-compact border-red-500 text-red-300 shrink-0';
            cancelSecBtn.textContent = 'ABBRECHEN';
            cancelSecBtn.onclick = () => actions.cancelSector();
            secWrap.appendChild(cancelSecBtn);
        }
        panel.appendChild(secWrap);
    }

    if (sessionState.dungeon && sessionState.dungeon.status === 'active') {
        const dNames = {market: 'Supermarkt', cave: 'Höhle', military: 'Militärbunker', raider: 'Raider-Lager', tower: 'Funkturm'};
        const lvl = Math.max(1, Math.min(3, Number(sessionState.dungeon.level) || 1));
        const dBox = document.createElement('div');
        dBox.className = 'border border-yellow-600/70 bg-yellow-950/30 px-2 py-1 flex flex-col gap-1';
        const dLine = document.createElement('p');
        dLine.className = 'text-yellow-300 font-bold';
        dLine.textContent = `🏰 KOOP-DUNGEON: ${dNames[sessionState.dungeon.type] || 'Dungeon'} — EBENE ${lvl}/3`;
        const dSteps = document.createElement('div');
        dSteps.className = 'grid grid-cols-3 gap-1 text-[10px] text-center';
        for (let step = 1; step <= 3; step++) {
            const cell = document.createElement('span');
            if (step < lvl) {
                cell.className = 'border border-green-600 bg-green-950/60 text-[#39ff14] py-0.5';
                cell.textContent = `✓ E${step}`;
            } else if (step === lvl) {
                cell.className = 'border border-yellow-400 bg-yellow-900/50 text-yellow-200 font-bold py-0.5';
                cell.textContent = step === 3 ? '⚔️ E3 BOSS' : `▶ E${step}`;
            } else {
                cell.className = 'border border-green-900 text-green-700 py-0.5';
                cell.textContent = step === 3 ? 'E3 BOSS' : `E${step}`;
            }
            dSteps.appendChild(cell);
        }
        dBox.appendChild(dLine);
        dBox.appendChild(dSteps);
        panel.appendChild(dBox);
    } else if (sessionState.dungeon && sessionState.dungeon.status === 'cleared') {
        const dDone = document.createElement('p');
        dDone.className = 'text-[#39ff14] font-bold border border-green-700 bg-green-950/40 px-2 py-1';
        dDone.textContent = '🏆 KOOP-DUNGEON ABGESCHLOSSEN — TRESOR-BEUTE VERBUCHT!';
        panel.appendChild(dDone);
    }

    if (sessionState.trade && sessionState.trade.status === 'open') {
        const tLine = document.createElement('p');
        tLine.className = 'text-cyan-300';
        tLine.textContent = '🤝 SPIELER-HANDEL OFFEN — KLICKE "HANDEL" ZUM PRÜFEN';
        panel.appendChild(tLine);
    }

    if (sessionState.lastError) {
        const errWrap = document.createElement('div');
        errWrap.className = 'flex items-center justify-between gap-2 border border-red-800/80 bg-red-950/30 px-2 py-1';
        const err = document.createElement('p');
        err.className = 'text-red-400 text-[11px] break-words';
        err.textContent = sessionState.lastError;
        const bugBtn = document.createElement('button');
        bugBtn.type = 'button';
        bugBtn.className = 'coop-btn-compact border-red-500 text-red-300 shrink-0';
        bugBtn.textContent = '🐞 BUG SENDEN';
        bugBtn.onclick = () => {
            if (typeof window.UI?.openQuickBugReport === 'function') {
                window.UI.openQuickBugReport('coop-error', sessionState.lastError);
            }
        };
        errWrap.append(err, bugBtn);
        panel.appendChild(errWrap);
    }

    const row = document.createElement('div');
    row.className = 'flex flex-wrap gap-1.5 items-center';

    if (sessionState.phase === 'active') {
        if (sessionState.role === 'host') {
            const fightBtn = document.createElement('button');
            fightBtn.type = 'button';
            fightBtn.className = 'coop-btn-compact border-yellow-500 text-yellow-300';
            fightBtn.textContent = (sessionState.dungeon && sessionState.dungeon.status === 'active')
                ? `EBENE ${sessionState.dungeon.level} KAMPF`
                : 'GEMEINSAMER KAMPF';
            fightBtn.onclick = () => actions.startCombat();
            row.appendChild(fightBtn);

            if (!sessionState.dungeon || sessionState.dungeon.status !== 'active') {
                const dunToggle = document.createElement('button');
                dunToggle.type = 'button';
                dunToggle.className = 'coop-btn-compact border-yellow-600 text-yellow-200';
                dunToggle.textContent = hud.dataset.dungeonOpen === '1' ? 'DUNGEON ▾' : 'DUNGEON ▸';
                dunToggle.onclick = () => {
                    hud.dataset.dungeonOpen = hud.dataset.dungeonOpen === '1' ? '0' : '1';
                    renderCoopHud(sessionState, actions);
                };
                row.appendChild(dunToggle);
            }
        }
        if (curSec && Number.isInteger(curSec.x) && Number.isInteger(curSec.y) && typeof actions.proposeSector === 'function') {
            const secToggle = document.createElement('button');
            secToggle.type = 'button';
            secToggle.className = 'coop-btn-compact border-cyan-500 text-cyan-300';
            secToggle.textContent = hud.dataset.sectorOpen === '1' ? 'SEKTOR ▾' : 'SEKTOR ▸';
            secToggle.onclick = () => {
                hud.dataset.sectorOpen = hud.dataset.sectorOpen === '1' ? '0' : '1';
                renderCoopHud(sessionState, actions);
            };
            row.appendChild(secToggle);
        }
        if (typeof actions.openTrade === 'function') {
            const tradeBtn = document.createElement('button');
            tradeBtn.type = 'button';
            tradeBtn.className = 'coop-btn-compact border-cyan-400 text-cyan-300';
            tradeBtn.textContent = 'HANDEL';
            tradeBtn.onclick = () => actions.openTrade();
            row.appendChild(tradeBtn);
        }
        if (typeof actions.sendPing === 'function') {
            const pingBtn = document.createElement('button');
            pingBtn.type = 'button';
            pingBtn.className = 'coop-btn-compact border-cyan-500 text-cyan-300';
            pingBtn.textContent = '📍 PING';
            pingBtn.onclick = () => actions.sendPing();
            row.appendChild(pingBtn);
        }
        if (window.Game?.state?.view !== 'map') {
            const mapBtn = document.createElement('button');
            mapBtn.type = 'button';
            mapBtn.className = 'coop-btn-compact';
            mapBtn.textContent = 'KARTE';
            mapBtn.onclick = () => window.UI?.switchView?.('map');
            row.appendChild(mapBtn);
        }
    }

    if (sessionState.phase === 'error' && sessionState.role === 'guest') {
        const recBtn = document.createElement('button');
        recBtn.type = 'button';
        recBtn.className = 'coop-btn-compact border-yellow-400 text-yellow-300';
        recBtn.textContent = 'HEIMAT WIEDERHERSTELLEN';
        recBtn.onclick = () => actions.recover();
        row.appendChild(recBtn);
    }

    if (['waiting-guest', 'active'].includes(sessionState.phase) && typeof window.UI?.openCoopTutorial === 'function') {
        const helpBtn = document.createElement('button');
        helpBtn.id = 'coop-drawer-help';
        helpBtn.type = 'button';
        helpBtn.dataset.coopInteractive = '1';
        helpBtn.className = 'coop-btn-compact border-cyan-500 text-cyan-300';
        helpBtn.textContent = '❓ HILFE';
        helpBtn.title = 'Koop-Tutorial öffnen';
        helpBtn.onclick = () => window.UI.openCoopTutorial();
        row.appendChild(helpBtn);
    }

    if (['active', 'combat'].includes(sessionState.phase) && window.World3D && typeof window.World3D.toggleMode === 'function') {
        const is3dNow = typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled();
        const modeBtn = document.createElement('button');
        modeBtn.id = 'coop-toggle-render-btn';
        modeBtn.type = 'button';
        modeBtn.dataset.coopInteractive = '1';
        modeBtn.className = `coop-btn-compact ${is3dNow ? 'border-cyan-400 text-cyan-200' : 'border-green-500 text-green-300'}`;
        modeBtn.textContent = is3dNow ? '🗺️ 2D' : '🧊 3D';
        modeBtn.title = 'Nur für dich lokal zwischen 2D und 3D wechseln (unabhängig vom Partner)';
        modeBtn.onclick = async () => {
            await window.World3D.toggleMode();
            const now3d = typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled();
            modeBtn.textContent = now3d ? '🗺️ 2D' : '🧊 3D';
            modeBtn.className = `coop-btn-compact ${now3d ? 'border-cyan-400 text-cyan-200' : 'border-green-500 text-green-300'}`;
            if (typeof window.Game?.draw === 'function') window.Game.draw();
        };
        row.appendChild(modeBtn);
    }

    const leaveBtn = document.createElement('button');
    leaveBtn.type = 'button';
    leaveBtn.className = 'coop-btn-compact border-red-500 text-red-400';
    leaveBtn.textContent = sessionState.phase === 'waiting-guest' ? 'KOOP ABBRECHEN' : 'KOOP VERLASSEN';
    leaveBtn.onclick = () => actions.leave();
    row.appendChild(leaveBtn);

    panel.appendChild(row);

    if (sessionState.phase === 'active' && hud.dataset.sectorOpen === '1' &&
        curSec && Number.isInteger(curSec.x) && Number.isInteger(curSec.y) && typeof actions.proposeSector === 'function') {
        const maxW = Number.isInteger(window.Game?.WORLD_W) ? window.Game.WORLD_W : 10;
        const maxH = Number.isInteger(window.Game?.WORLD_H) ? window.Game.WORLD_H : 10;
        const secBar = document.createElement('div');
        secBar.className = 'flex flex-wrap gap-1 pt-1 border-t border-green-900';
        for (const [dir, dx, dy] of [['N', 0, -1], ['W', -1, 0], ['S', 0, 1], ['O', 1, 0]]) {
            const nx = curSec.x + dx;
            const ny = curSec.y + dy;
            if (nx < 0 || nx >= maxW || ny < 0 || ny >= maxH) continue;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'coop-btn-compact border-cyan-600 text-cyan-300';
            btn.textContent = `${dir} [${nx},${ny}]`;
            btn.disabled = Boolean(sessionState.pendingSector);
            btn.onclick = () => {
                hud.dataset.sectorOpen = '0';
                actions.proposeSector(dx, dy);
            };
            secBar.appendChild(btn);
        }
        panel.appendChild(secBar);
    }

    if (sessionState.phase === 'active' && sessionState.role === 'host' && hud.dataset.dungeonOpen === '1' &&
        (!sessionState.dungeon || sessionState.dungeon.status !== 'active') && typeof actions.startDungeon === 'function') {
        const dunBar = document.createElement('div');
        dunBar.className = 'flex flex-wrap gap-1 pt-1 border-t border-yellow-900/70';
        for (const [label, dType] of [
            ['Supermarkt', 'market'],
            ['Höhle', 'cave'],
            ['Militärbunker', 'military'],
            ['Raider-Lager', 'raider'],
            ['Funkturm', 'tower'],
        ]) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'coop-btn-compact border-yellow-600 text-yellow-300';
            btn.textContent = label;
            btn.onclick = () => {
                hud.dataset.dungeonOpen = '0';
                actions.startDungeon(dType);
            };
            dunBar.appendChild(btn);
        }
        panel.appendChild(dunBar);
    }

    // Koop-Chat (in waiting-guest & active)
    if (['waiting-guest', 'active'].includes(sessionState.phase) && typeof actions.sendChat === 'function') {
        const chatBox = document.createElement('div');
        chatBox.id = 'coop-chat-box';
        chatBox.className = 'border-t border-green-900 pt-1.5 flex flex-col gap-1';

        const chatTitle = document.createElement('span');
        chatTitle.className = 'text-[10px] text-green-500 uppercase tracking-wider font-bold';
        chatTitle.textContent = '📻 KOOP-FUNK (CHAT)';
        chatBox.appendChild(chatTitle);

        const chatMessages = document.createElement('div');
        chatMessages.id = 'coop-chat-messages';
        chatMessages.className = 'max-h-28 overflow-y-auto border border-green-900 bg-black/75 p-1.5 flex flex-col gap-0.5 text-[11px]';
        renderCoopChatMessages(chatMessages, sessionState.chat, window.Network?.myId);
        chatBox.appendChild(chatMessages);

        const quickChips = document.createElement('div');
        quickChips.className = 'flex flex-wrap gap-1';
        for (const chipText of ['📍 HIERHIN', '⚔️ KAMPF?', '🤝 HANDEL?', '❤️ HEILUNG!', '👍 OK']) {
            const chipBtn = document.createElement('button');
            chipBtn.type = 'button';
            chipBtn.className = 'coop-btn-compact border-green-800 text-green-300 text-[10px]';
            chipBtn.textContent = chipText;
            chipBtn.onclick = () => {
                chipBtn.disabled = true;
                Promise.resolve(actions.sendChat(chipText))
                    .catch(() => {})
                    .finally(() => { chipBtn.disabled = false; });
            };
            quickChips.appendChild(chipBtn);
        }
        chatBox.appendChild(quickChips);

        const chatForm = document.createElement('form');
        chatForm.className = 'flex gap-1 items-center';
        const chatInput = document.createElement('input');
        chatInput.id = 'coop-chat-input';
        chatInput.type = 'text';
        chatInput.maxLength = 160;
        chatInput.autocomplete = 'off';
        chatInput.placeholder = 'Nachricht an Partner…';
        chatInput.className = 'flex-1 min-w-0 bg-black border border-green-700 text-green-300 px-1.5 py-0.5 text-xs';
        chatInput.addEventListener('keydown', e => {
            e.stopPropagation();
        });
        const chatSend = document.createElement('button');
        chatSend.id = 'coop-chat-send';
        chatSend.type = 'submit';
        chatSend.className = 'coop-btn-compact';
        chatSend.textContent = 'SENDEN';
        chatForm.onsubmit = e => {
            e.preventDefault();
            const val = chatInput.value.trim();
            if (!val) return;
            chatInput.value = '';
            chatSend.disabled = true;
            Promise.resolve(actions.sendChat(val))
                .catch(() => {})
                .finally(() => { chatSend.disabled = false; });
        };
        chatForm.append(chatInput, chatSend);
        chatBox.appendChild(chatForm);
        panel.appendChild(chatBox);
    }

    hud.append(handleCol, panel);
}

(() => {
    const clock = createServerClockOffset();
    let state = {
        phase: 'idle', // idle | waiting-guest | joining | active | combat | leaving | recovering | error
        role: null,
        teamId: null,
        partnerUid: null,
        partnerName: null,
        until: null,
        partnerPos: null,
        partnerProfile: null,
        partnerPing: null,
        myPing: null,
        pendingSector: null,
        dungeon: null,
        trade: null,
        chat: [],
        unreadChat: 0,
        chatToast: null,
        syncHealth: 'online',
        lastError: null,
    };

    const appliedTradeIds = new Set();
    const claimedDungeonIds = new Set();
    const seenChatIds = new Set();
    const seenPingIds = new Set();
    const seenEventIds = new Set();
    const openedChestKeys = new Set();
    let chestOpening = false;
    let chatToastTimer = null;
    let chatRealtimeStop = null;
    let pollFailCount = 0;

    let activeRuntime = null;
    let waitTimer = null;
    let waitRealtimeStop = null;
    let combatPollTimer = null;
    let sectorPollTimer = null;
    let movePulseTimer = null;
    let networkRestoreStop = null;
    let activeCombat = null;
    let recoveryPromise = null;
    let busy = false;

    const notifyUi = () => {
        renderCoopHud(state, {
            move: (dx, dy) => api.move(dx, dy),
            reconnect: () => api.reconnect().catch(() => {}),
            proposeSector: (dx, dy) => {
                const sec = window.Game?.state?.sector;
                if (!sec || !activeRuntime?.proposeBoundary) return;
                activeRuntime.proposeBoundary({dx, dy, sectorX: sec.x, sectorY: sec.y});
            },
            cancelSector: () => {
                if (activeRuntime?.cancelBoundary) activeRuntime.cancelBoundary();
            },
            startCombat: () => api.startCombat().catch(err => {
                state.lastError = err?.message || 'Kampfstart fehlgeschlagen.';
                notifyUi();
            }),
            startDungeon: type => api.startDungeon(type).catch(err => {
                state.lastError = err?.message || 'Koop-Dungeon-Start fehlgeschlagen.';
                notifyUi();
            }),
            openTrade: () => api.openTrade().catch(err => {
                state.lastError = err?.message || 'Handel konnte nicht geöffnet werden.';
                notifyUi();
            }),
            sendPing: () => api.sendPing().catch(err => {
                state.lastError = err?.message || 'Ping konnte nicht gesendet werden.';
                notifyUi();
            }),
            sendChat: text => api.sendChat(text).catch(err => {
                state.lastError = err?.message || 'Nachricht konnte nicht gesendet werden.';
                notifyUi();
            }),
            clearUnread: () => {
                state.unreadChat = 0;
                state.chatToast = null;
                if (chatToastTimer) { clearTimeout(chatToastTimer); chatToastTimer = null; }
            },
            leave: () => api.leave().catch(err => {
                state.lastError = err?.message || 'Verlassen fehlgeschlagen.';
                notifyUi();
            }),
            recover: () => api.recoverIfNeeded().catch(err => {
                state.lastError = err?.message || 'Wiederherstellung fehlgeschlagen.';
                notifyUi();
            }),
        });
        renderCoopTradeOverlay();
    };

    const assertLoggedIn = () => {
        const net = window.Network;
        if (!net?.active || !net.myId || !net.sessionId || !net.auth?.currentUser || net.auth.currentUser.uid !== net.myId) {
            throw new Error('Aktive Pip-Boy-Anmeldung erforderlich.');
        }
        return net;
    };

    const createHttp = ({commitAsRelease = false} = {}) => {
        const net = assertLoggedIn();
        const http = createFirebaseCoopClient({
            network: net,
            identity: {
                check() {
                    if (!net.active || !net.myId || !net.sessionId || net.auth?.currentUser?.uid !== net.myId) {
                        throw new Error('Sitzung geändert.');
                    }
                }
            },
            now: () => clock.now(),
        });
        if (!commitAsRelease) return http;
        return Object.freeze({
            ...http,
            releaseLabSlot: http.commitLabSlot,
        });
    };

    const clearTimers = () => {
        if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
        if (waitRealtimeStop) { try { waitRealtimeStop(); } catch { /* ignore */ } waitRealtimeStop = null; }
        if (combatPollTimer) { clearInterval(combatPollTimer); combatPollTimer = null; }
        if (sectorPollTimer) { clearInterval(sectorPollTimer); sectorPollTimer = null; }
        if (movePulseTimer) { clearTimeout(movePulseTimer); movePulseTimer = null; }
        if (chatToastTimer) { clearTimeout(chatToastTimer); chatToastTimer = null; }
        if (chatRealtimeStop) { try { chatRealtimeStop(); } catch { /* ignore */ } chatRealtimeStop = null; }
        if (networkRestoreStop) { try { networkRestoreStop(); } catch { /* ignore */ } networkRestoreStop = null; }
        backgroundSyncFn = null;
        guestTravelSyncFn = null;
    };

    const clearCompletedGuestJournalIfSafe = async () => {
        if (window.CoopSaveGuard?.isLocked()) return;
        let canRemoveFence = true;
        try {
            if (window.indexedDB && typeof window.indexedDB.open === 'function') {
                const store = createGuestSlotJournalStore(window.indexedDB);
                const root = await store.read().catch(() => null);
                if (root?.marker) {
                    if (!root.pending && ['released', 'aborted'].includes(root.marker.phase)) {
                        await store.update(r => ({...r, marker: null, pending: null}));
                    } else {
                        canRemoveFence = false;
                    }
                }
            }
        } catch { /* ignore */ }
        if (canRemoveFence) {
            try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
        }
    };

    const hasActiveServerSlotLock = async (slot, lockId = null) => {
        const net = window.Network;
        if (!net?.db || typeof net.db.ref !== 'function' || !net.myId || !Number.isInteger(slot)) return true;
        try {
            const snap = await net.db.ref(`coopDirect/accounts/${net.myId}/slots/${slot}`).once('value');
            const node = snap && typeof snap.val === 'function' ? snap.val() : null;
            if (!node) return false;
            if (node.state !== 'active') return false;
            return !lockId || node.lockId === lockId;
        } catch {
            return true;
        }
    };

    const clearUnacquiredEnteringJournal = async () => {
        if (window.CoopSaveGuard?.isLocked()) return false;
        if (!window.indexedDB || typeof window.indexedDB.open !== 'function') return false;
        const store = createGuestSlotJournalStore(window.indexedDB);
        const root = await store.read().catch(() => null);
        const marker = root?.marker;
        const pending = root?.pending;
        if (!marker || marker.phase !== 'entering' || !pending || pending.kind !== 'acquire') return false;
        if (await hasActiveServerSlotLock(marker.slot, marker.lockId)) return false;
        await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
        try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
        return true;
    };

    const syncPartnerOpenedChests = openedList => {
        const game = window.Game;
        if (!Array.isArray(openedList) || !openedList.length || !game?.state?.sector || !Array.isArray(game.state.currentMap)) return;
        const secPrefix = `${game.state.sector.x},${game.state.sector.y}:`;
        let mapChanged = false;
        for (const key of openedList) {
            openedChestKeys.add(key);
            if (!key.startsWith(secPrefix)) continue;
            const [cxStr, cyStr] = key.slice(secPrefix.length).split(',');
            const cx = Number(cxStr), cy = Number(cyStr);
            if (Number.isInteger(cx) && Number.isInteger(cy) && game.state.currentMap[cy]?.[cx] === 'X') {
                game.state.currentMap[cy][cx] = '.';
                mapChanged = true;
            }
        }
        if (mapChanged) {
            const sk = `${game.state.sector.x},${game.state.sector.y}`;
            if (state.role === 'host' && game.worldData?.[sk]?.layout?.[0]) {
                game.worldData[sk].layout = JSON.parse(JSON.stringify(game.state.currentMap));
            }
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof game.draw === 'function') game.draw();
        }
    };

    const refreshPartnerProfile = async (http, teamId) => {
        if (!http || typeof http.readPartnerProfile !== 'function' || !teamId || !['active', 'combat'].includes(state.phase)) return;
        try {
            const profile = await http.readPartnerProfile(teamId);
            if (!profile) return;
            const nextProfile = {
                hp: profile.hp,
                maxHp: profile.maxHp,
                lvl: profile.lvl,
                weaponName: profile.weaponName,
            };
            let uiChanged = !sameJson(nextProfile, state.partnerProfile);
            if (uiChanged) state.partnerProfile = nextProfile;

            if (profile.ping && profile.ping.id && Number.isFinite(profile.ping.at) && (clock.now() - profile.ping.at) < 20000) {
                if (!seenPingIds.has(profile.ping.id)) {
                    seenPingIds.add(profile.ping.id);
                    state.partnerPing = profile.ping;
                    window.UI?.log?.(`📍 ${state.partnerName || 'Partner'} pingt Sektor [${profile.ping.sx},${profile.ping.sy}] · [${profile.ping.x},${profile.ping.y}]!`, 'text-cyan-300 font-bold');
                    if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('ping');
                    if (typeof window.Game?.draw === 'function') window.Game.draw();
                    uiChanged = true;
                }
            } else if (state.partnerPing && (clock.now() - state.partnerPing.at) >= 20000) {
                state.partnerPing = null;
                if (typeof window.Game?.draw === 'function') window.Game.draw();
                uiChanged = true;
            }

            if (Array.isArray(profile.openedChests) && profile.openedChests.length) {
                syncPartnerOpenedChests(profile.openedChests);
            }
            if (typeof http.readTeamEvents === 'function') {
                const events = await http.readTeamEvents(teamId).catch(() => []);
                const myUid = window.Network?.myId;
                for (const ev of events) {
                    if (!ev?.id || seenEventIds.has(ev.id)) continue;
                    seenEventIds.add(ev.id);
                    if (ev.by && ev.by !== myUid) {
                        window.UI?.log?.(ev.text, 'text-cyan-300');
                    }
                }
            }
            if (uiChanged) notifyUi();
        } catch { /* ignore transient profile read error */ }
    };

    const openCoopChest = async (nx, ny) => {
        if (chestOpening || state.phase !== 'active' || !activeRuntime?.http) return false;
        const game = window.Game;
        const s = game?.state;
        if (!s || !s.sector || !Array.isArray(s.currentMap) || s.currentMap[ny]?.[nx] !== 'X') return false;
        const chestKey = `${s.sector.x},${s.sector.y}:${nx},${ny}`;
        if (openedChestKeys.has(chestKey)) {
            s.currentMap[ny][nx] = '.';
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof game.draw === 'function') game.draw();
            return false;
        }
        chestOpening = true;
        try {
            const http = activeRuntime.http;
            if (typeof http.claimCoopChest === 'function') {
                const claim = await http.claimCoopChest(state.teamId, chestKey).catch(() => ({claimed: true}));
                if (claim && claim.claimed === false) {
                    openedChestKeys.add(chestKey);
                    s.currentMap[ny][nx] = '.';
                    if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                    if (typeof game.draw === 'function') game.draw();
                    window.UI?.log?.('📦 Diese Truhe wurde bereits vom Partner geplündert.', 'text-yellow-400');
                    return false;
                }
            } else if (typeof http.recordOpenedChest === 'function') {
                await http.recordOpenedChest(state.teamId, chestKey).catch(() => {});
            }

            openedChestKeys.add(chestKey);
            s.currentMap[ny][nx] = '.';
            const sk = `${s.sector.x},${s.sector.y}`;
            if (state.role === 'host' && game.worldData?.[sk]?.layout) {
                game.worldData[sk].layout = JSON.parse(JSON.stringify(s.currentMap));
            }
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof game.draw === 'function') game.draw();

            const lvl = Math.max(1, Number(s.lvl) || 1);
            const scaled = typeof game.generateScaledLoot === 'function'
                ? game.generateScaledLoot(lvl)
                : [{id: 'caps', count: 20 + lvl * 8}, {id: 'stimpack', count: 1}];
            const gained = [];
            for (const item of (Array.isArray(scaled) ? scaled : [])) {
                if (!item || !item.id) continue;
                const count = Math.max(1, Number(item.count) || 1);
                if (item.id === 'caps') {
                    s.caps = (Number(s.caps) || 0) + count;
                    gained.push(`${count} KK`);
                } else if (item.id === 'ammo') {
                    s.ammo = (Number(s.ammo) || 0) + count;
                    gained.push(`${count} Mun.`);
                } else if (typeof game.addToInventory === 'function') {
                    game.addToInventory(item.id, count);
                    const label = game.items?.[item.id]?.name || item.id.toUpperCase();
                    gained.push(`${count}× ${label}`);
                }
            }
            if (typeof game.updateQuestProgress === 'function') {
                game.updateQuestProgress('minigame', 'chest', 1);
                game.updateQuestProgress('minigame_with_companion', 'chest', 1);
            }
            const lootSummary = gained.join(', ') || 'Beute erhalten';
            window.UI?.log?.(`📦 KOOP-TRUHE GEPLÜNDERT: ${lootSummary}!`, 'text-yellow-300 font-bold');
            if (typeof window.UI?.update === 'function') window.UI.update();

            if (typeof http.publishTeamEvent === 'function') {
                await http.publishTeamEvent(state.teamId, {
                    kind: 'chest',
                    text: `📦 ${s.playerName || 'Partner'} hat eine Truhe [${nx},${ny}] geplündert (${lootSummary}).`,
                }).catch(() => {});
            }
            if (typeof http.syncCombatProfile === 'function') {
                await http.syncCombatProfile(state.teamId).catch(() => {});
            }
            if (state.role === 'host' && typeof http.publishSector === 'function') {
                const flatMap = s.currentMap.map(r => r.join('')).join('');
                const biome = game.worldData?.[sk]?.biome || window.WorldGen?.getSectorBiome?.(s.sector.x, s.sector.y) || 'wasteland';
                await http.publishSector({
                    teamId: state.teamId,
                    biome,
                    map: flatMap,
                    seed: s.worldSeed,
                    x: s.player.x,
                    y: s.player.y,
                    sectorX: s.sector.x,
                    sectorY: s.sector.y,
                }).catch(() => {});
            }
            if (activeRuntime.guestRuntime) {
                await activeRuntime.guestRuntime.transition.checkpoint().catch(() => {});
            } else if (typeof game.saveGame === 'function') {
                game.saveGame(true);
            }
            return true;
        } finally {
            chestOpening = false;
        }
    };

    const refreshChat = async (http, teamId) => {
        if (!http || typeof http.readChat !== 'function' || !teamId || !['waiting-guest', 'active', 'combat'].includes(state.phase)) return;
        try {
            const messages = await http.readChat(teamId);
            const myUid = window.Network?.myId;
            const hud = document.getElementById('coop-hud');
            const isDrawerOpen = !hud || hud.dataset.drawerOpen !== '0';
            let newPartnerMsg = null;
            let addedCount = 0;
            for (const m of messages) {
                if (!seenChatIds.has(m.id)) {
                    seenChatIds.add(m.id);
                    if (m.uid && m.uid !== myUid) {
                        addedCount++;
                        newPartnerMsg = m;
                    }
                }
            }
            const changed = !sameJson(messages, state.chat);
            if (changed) state.chat = messages;
            if (!isDrawerOpen && addedCount > 0 && newPartnerMsg) {
                state.unreadChat = (state.unreadChat || 0) + addedCount;
                state.chatToast = {name: newPartnerMsg.name || state.partnerName || 'Partner', text: newPartnerMsg.text};
                if (chatToastTimer) clearTimeout(chatToastTimer);
                chatToastTimer = setTimeout(() => {
                    chatToastTimer = null;
                    if (state.chatToast) {
                        state.chatToast = null;
                        notifyUi();
                    }
                }, 5000);
            }
            if (changed || (!isDrawerOpen && addedCount > 0)) notifyUi();
        } catch { /* ignore transient chat read error */ }
    };

    let backgroundSyncFn = null;
    let guestTravelSyncFn = null;

    const startChatRealtimeListener = (http, teamId) => {
        if (chatRealtimeStop) { try { chatRealtimeStop(); } catch { /* ignore */ } chatRealtimeStop = null; }
        const db = window.Network?.db;
        if (!db || typeof db.ref !== 'function' || !teamId) return;
        try {
            const unsubs = [];
            let debounceChat = null;
            let debounceProfile = null;
            let debounceState = null;
            let debounceTravel = null;
            const attach = (path, onChange) => {
                try {
                    const ref = db.ref(path);
                    if (!ref || typeof ref.on !== 'function') return;
                    let initial = true;
                    const fn = ref.on('value', () => {
                        if (initial) { initial = false; return; }
                        onChange();
                    });
                    unsubs.push(() => {
                        try { if (typeof ref.off === 'function') ref.off('value', fn); } catch { /* ignore */ }
                    });
                } catch { /* ignore listener attachment errors */ }
            };
            const triggerChat = () => {
                if (debounceChat) clearTimeout(debounceChat);
                debounceChat = setTimeout(() => { debounceChat = null; refreshChat(http, teamId); }, 60);
            };
            const triggerProfile = () => {
                if (debounceProfile) clearTimeout(debounceProfile);
                debounceProfile = setTimeout(() => { debounceProfile = null; refreshPartnerProfile(http, teamId); }, 60);
            };
            const triggerStateSync = () => {
                if (debounceState) clearTimeout(debounceState);
                debounceState = setTimeout(() => { debounceState = null; backgroundSyncFn?.(); }, 50);
            };
            const triggerTravelSync = () => {
                if (debounceTravel) clearTimeout(debounceTravel);
                debounceTravel = setTimeout(() => { debounceTravel = null; guestTravelSyncFn?.(); }, 50);
            };
            attach(`coopDirect/teams/${teamId}/chat`, triggerChat);
            attach(`coopDirect/teams/${teamId}/profiles`, () => { triggerChat(); triggerProfile(); });
            attach(`coopDirect/teams/${teamId}/pings`, triggerProfile);
            attach(`coopDirect/teams/${teamId}/chests`, triggerProfile);
            attach(`coopDirect/teams/${teamId}/events`, triggerProfile);
            attach(`coopDirect/teams/${teamId}/dungeon`, triggerStateSync);
            attach(`coopDirect/teams/${teamId}/trade`, triggerStateSync);
            attach(`coopDirect/teams/${teamId}/combat`, triggerStateSync);
            attach(`coopDirect/teams/${teamId}/travel`, triggerTravelSync);
            chatRealtimeStop = () => {
                if (debounceChat) { clearTimeout(debounceChat); debounceChat = null; }
                if (debounceProfile) { clearTimeout(debounceProfile); debounceProfile = null; }
                if (debounceState) { clearTimeout(debounceState); debounceState = null; }
                if (debounceTravel) { clearTimeout(debounceTravel); debounceTravel = null; }
                for (const u of unsubs) u();
            };
        } catch { /* fallback polling handles chat */ }
    };

    let joinPrepActive = false;
    let joinPrepAllowSave = false;
    let releasePreJoinInputBlock = () => {};
    const isPlayerActuallyInCombat = game => {
        if (!game?.state) return false;
        if (game.state.view === 'combat') return true;
        const c = typeof window.Combat !== 'undefined' ? window.Combat : null;
        if (c && c.enemy && !c.ended && !c.enemy._defeated && game.state.enemy) return true;
        if (c && c.enemy && (c.ended || c.enemy._defeated || game.state.view !== 'combat')) {
            c.enemy = null;
            c.ended = false;
        }
        return false;
    };
    const activatePreJoinInputBlock = () => {
        releasePreJoinInputBlock();
        if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
        const events = ['keydown', 'keyup', 'keypress', 'click', 'dblclick', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'submit'];
        const handler = event => {
            if (!joinPrepActive || window.CoopInputGuard?.isLocked?.()) return;
            if (typeof document !== 'undefined' && (document.getElementById('bug-report-overlay') || document.querySelector('.pip-system-dialog-layer'))) return;
            if (event.cancelable) event.preventDefault();
            event.stopImmediatePropagation();
        };
        for (const type of events) window.addEventListener(type, handler, {capture: true, passive: false});
        releasePreJoinInputBlock = () => {
            for (const type of events) window.removeEventListener(type, handler, {capture: true, passive: false});
            releasePreJoinInputBlock = () => {};
        };
    };

    const releaseAllGuards = ({force = false} = {}) => {
        if (activeRuntime?.hostSaveToken && window.CoopSaveGuard?.isLocked()) {
            try { window.CoopSaveGuard.unlock(activeRuntime.hostSaveToken); } catch { /* ignore */ }
        }
        if (activeRuntime?.walkInput) {
            try { activeRuntime.walkInput.release({force}); } catch {
                if (force) {
                    try { activeRuntime.walkInput.release({force: true}); } catch { /* ignore */ }
                }
            }
        }
        if (activeRuntime?.actionProof && window.CoopWalkActionGuard?.isBlocked()) {
            try { activeRuntime.actionProof.release?.(); } catch { /* ignore */ }
            try { window.CoopWalkActionGuard.release(activeRuntime.actionProof); } catch { /* ignore */ }
        }
    };

    const sanitizeWorldDataForCoop = game => {
        if (!game?.state?.sector) return;
        const mapW = Number.isInteger(game.MAP_W) ? game.MAP_W : 50;
        const mapH = Number.isInteger(game.MAP_H) ? game.MAP_H : 50;
        const worldW = Number.isInteger(game.WORLD_W) ? game.WORLD_W : 10;
        const worldH = Number.isInteger(game.WORLD_H) ? game.WORLD_H : 10;
        const validLayout = layout => Array.isArray(layout) && layout.length === mapH && layout.every(row =>
            Array.isArray(row) && row.length === mapW && row.every(tile => typeof tile === 'string' && tile.length === 1));
        if (!game.worldData || typeof game.worldData !== 'object' || Array.isArray(game.worldData)) {
            game.worldData = {};
        }
        for (const [k, v] of Object.entries(game.worldData)) {
            const m = /^(0|[1-9]\d*),(0|[1-9]\d*)$/.exec(k);
            if (!m || +m[1] >= worldW || +m[2] >= worldH || !v || typeof v !== 'object' || Array.isArray(v) || !validLayout(v.layout)) {
                delete game.worldData[k];
                continue;
            }
            if (typeof v.biome !== 'string' || !v.biome || v.biome.length > 40) {
                v.biome = window.WorldGen?.getSectorBiome?.(+m[1], +m[2]) || 'wasteland';
            }
        }
        const key = `${game.state.sector.x},${game.state.sector.y}`;
        if (validLayout(game.state.currentMap)) {
            const fallbackBiome = game.worldData[key]?.biome || window.WorldGen?.getSectorBiome?.(game.state.sector.x, game.state.sector.y) || 'wasteland';
            game.worldData[key] = {layout: JSON.parse(JSON.stringify(game.state.currentMap)), biome: fallbackBiome};
        }
    };

    const ensureHostSectorInCache = () => {
        const game = window.Game;
        if (!game?.state?.sector || !Array.isArray(game.state.currentMap)) return;
        sanitizeWorldDataForCoop(game);
    };

    const ensureHostIdentityObject = (net, game) => {
        const uid = net.myId;
        const session = net.sessionId;
        const slot = game.state.saveSlot;
        const name = game.state.playerName;
        return {
            check() {
                if (!net.active || net.myId !== uid || net.sessionId !== session ||
                    net.auth?.currentUser?.uid !== uid || !game.state || game.state.isGameOver ||
                    game.state.saveSlot !== slot || game.state.playerName !== name) {
                    throw new Error('Sitzung oder Charakter geändert.');
                }
            }
        };
    };

    async function launchActiveWalk({role, team}) {
        const net = assertLoggedIn();
        const game = window.Game;
        if (!game?.state || game.state.isGameOver) throw new Error('Kein aktiver Charakter.');
        if (game.state.dungeonLevel) throw new Error('Im Dungeon nicht möglich – bitte zuerst den Dungeon verlassen.');
        if (isPlayerActuallyInCombat(game)) {
            throw new Error('Im Kampf nicht möglich – bitte zuerst den Kampf beenden.');
        }
        if (role === 'host') {
            if (game.state.enemy) delete game.state.enemy;
            game.state.inDialog = false;
        }
        if (game.state.view !== 'map' || (typeof document !== 'undefined' && !document.getElementById('game-canvas'))) {
            if (typeof window.UI?.switchView === 'function') {
                await window.UI.switchView('map');
            } else {
                game.state.view = 'map';
            }
            if (role === 'guest') {
                game.state.view = 'map';
                game.state.inDialog = false;
                if (game.state.enemy) delete game.state.enemy;
            }
        }
        if (window.Tutorial?.offen && typeof window.Tutorial.ausblenden === 'function') {
            window.Tutorial.ausblenden();
        }
        if (role === 'host') {
            if (game.state.enemy) delete game.state.enemy;
            game.state.inDialog = false;
        }
        if (typeof window.UI?.stopJoystick === 'function') window.UI.stopJoystick();
        if (typeof window.Network?.sendHeartbeat === 'function') {
            Promise.resolve(window.Network.sendHeartbeat()).catch(() => {});
        }
        await clock.sync();

        const http = createHttp({commitAsRelease: true});
        const teamId = team.id;
        const hostUid = team.host;
        const guestUid = team.guest;
        const partnerUid = role === 'host' ? guestUid : hostUid;
        const partnerName = role === 'host' ? (team.guestName || 'Gast') : (team.hostName || 'Gastgeber');
        const until = team.until;

        let guestRuntime = null;
        let hostIdentity = null;
        let hostSaveToken = null;
        if (role === 'guest') {
            sanitizeWorldDataForCoop(game);
            guestRuntime = await createGuestSlotGameRuntime({
                window,
                http,
                experimentalJournalRelease: true,
            });
        } else {
            ensureHostSectorInCache();
            hostIdentity = ensureHostIdentityObject(net, game);
            hostSaveToken = window.CoopSaveGuard.lock();
        }

        const isCurrent = () => {
            if (!['joining', 'active', 'combat'].includes(state.phase) || state.teamId !== teamId) return false;
            try {
                if (guestRuntime) guestRuntime.identity.check();
                else hostIdentity.check();
                return true;
            } catch {
                return false;
            }
        };

        let tracker = null;
        let walkRuntime = null;
        let walkInput = null;
        let worldRuntime = null;
        let actionProof = null;
        let sectorChangeBusy = false;

        // Während des freien Laufens bleibt `CoopInputGuard` entsperrt, damit HUD- und Touch-Buttons
        // bedienbar bleiben; alle Einzelspieler-Mutationen sind über `CoopWalkActionGuard` +
        // `CoopSaveGuard` gesperrt.
        const isProtected = () => window.CoopSaveGuard.isLocked() && window.CoopWalkActionGuard.isBlocked();

        // Sektor-Publish nur bei Änderung oder spätestens alle 15 s wiederholen (SECTOR_TTL_MS = 25 s),
        // damit schnelle Schrittfolgen weder 2500 Zellen noch eine `positionSeq`-Transaktion auslösen.
        let lastPublishedSig = null;
        let lastPublishedAt = 0;
        const currentSectorPreSig = () => {
            const st = game.state;
            if (!st?.sector || !Array.isArray(st.currentMap)) return null;
            const biome = game.worldData?.[`${st.sector.x},${st.sector.y}`]?.biome || '';
            return `${teamId}|${st.worldSeed}|${st.sector.x},${st.sector.y}|${biome}|${st.currentMap.length}`;
        };
        const cachedPublishSector = async input => {
            const sig = `${input.teamId}|${input.seed}|${input.sectorX},${input.sectorY}|${input.biome}|${input.map}`;
            const nowMs = Date.now();
            if (sig === lastPublishedSig && nowMs - lastPublishedAt < 15000) {
                return {teamId: input.teamId, sequence: input.sequence};
            }
            const res = await http.publishSector(input);
            lastPublishedSig = sig;
            lastPublishedAt = nowMs;
            return res;
        };

        const sectorClient = createAuthoritySectorClient({
            teamId,
            until,
            getState: () => game.state,
            getWorldData: () => game.worldData,
            isCurrent,
            nextSequence: http.reservePosition,
            publishSector: cachedPublishSector,
            readSector: http.readSector,
            clock: () => clock.now(),
        });

        let lastPrePublishSig = null;
        let lastPrePublishAt = 0;
        const publishSectorIfNeeded = async (limit, group) => {
            const preSig = currentSectorPreSig();
            const nowMs = Date.now();
            if (preSig && preSig === lastPrePublishSig && nowMs - lastPrePublishAt < 15000 && game.state?.currentMap === lastPrePublishMapRef) {
                return;
            }
            await sectorClient.publish(limit, group);
            lastPrePublishSig = preSig;
            lastPrePublishAt = Date.now();
            lastPrePublishMapRef = game.state?.currentMap || null;
        };
        let lastPrePublishMapRef = null;

        const {travelClient, readyClient, targetClient} = http.createDirectSectorClients({
            teamId,
            other: partnerUid,
            host: hostUid,
            until,
            getState: () => game.state,
            isProtected,
            serverNow: () => clock.sync(),
        });

        const redraw = () => {
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof game.draw === 'function') game.draw();
            if (typeof window.UI?.update === 'function') window.UI.update();
        };
        const redrawPositionsOnly = () => {
            if (!game.loopId && typeof game.draw === 'function') game.draw();
        };

        const loadTargetWithRetry = async () => {
            let lastErr = null;
            for (let attempt = 0; attempt < 12; attempt++) {
                if (!isCurrent() || state.phase !== 'active') break;
                try {
                    return await targetClient.load();
                } catch (err) {
                    lastErr = err;
                    if (attempt < 11 && /Zielkartendatensatz|ungültig|fehlt/i.test(err?.message || '')) {
                        await new Promise(r => setTimeout(r, 350));
                        continue;
                    }
                    throw err;
                }
            }
            throw lastErr || new Error('Zielkarte des Gastgebers nicht verfügbar.');
        };

        let handoffInProgress = false;
        let pendingProposalRef = null;
        let cancelRequested = false;

        const hydrateVisitedSectorForHost = prop => {
            if (role !== 'host' || !game?.state || !game?.worldData || !prop) return;
            const key = `${prop.toX},${prop.toY}`;
            if (Object.hasOwn(game.worldData, key)) return;
            if (!Array.isArray(game.state.visitedSectors) || !game.state.visitedSectors.includes(key)) return;
            if (!window.WorldGen || typeof window.WorldGen.createIsolated !== 'function') return;
            const gen = window.WorldGen.createIsolated();
            if (!gen || typeof gen.setSeed !== 'function' || typeof gen.getSectorBiome !== 'function' || typeof gen.createSector !== 'function') return;
            gen.setSeed(game.state.worldSeed);
            const biome = gen.getSectorBiome(prop.toX, prop.toY);
            const map = gen.createSector(game.MAP_W, game.MAP_H, prop.toX, prop.toY);
            if (typeof gen.placeWaterSources === 'function') gen.placeWaterSources(map, prop.toX, prop.toY);
            game.worldData[key] = {layout: map, biome};
        };

        const runSectorHandoff = async () => {
            if (handoffInProgress || state.phase !== 'active') return;
            sectorChangeBusy = true;
            handoffInProgress = true;
            try {
                const adapter = createTeamSectorGameAdapter({game, isProtected, isCurrent, redraw});
                const handoff = createTeamSectorHandoff({
                    travel: travelClient,
                    ready: readyClient,
                    isProtected,
                    isCurrent,
                    prepareTarget: async prop => {
                        if (role === 'host') hydrateVisitedSectorForHost(prop);
                        const prepared = role === 'host'
                            ? await (async () => {
                                const p = prepareTeamTargetSector({
                                    game,
                                    worldGen: window.WorldGen,
                                    proposal: prop,
                                    isProtected,
                                    isCurrent,
                                });
                                await targetClient.publish(p);
                                return p;
                            })()
                            : await loadTargetWithRetry();
                        return adapter.prepare(prop, prepared);
                    },
                    fingerprint: target => fingerprintTeamTarget(target),
                    installTarget: async target => {
                        adapter.install(target);
                        if (role === 'host') {
                            lastPublishedSig = null;
                            lastPrePublishSig = null;
                            await publishSectorIfNeeded(until, teamId);
                        }
                    },
                    getTarget: () => adapter.getTarget(),
                });
                const prep = await handoff.prepare();
                // Warten bis der Partner ebenfalls `ready` gemeldet hat, bevor `install()` den
                // gegenseitigen Ready-Nachweis in RTDB prüft.
                for (let i = 0; i < 32; i++) {
                    if (!isCurrent() || state.phase !== 'active') break;
                    const peerReady = await readyClient.readOther().catch(() => null);
                    if (peerReady && peerReady.id === prep.id && peerReady.mapDigest === prep.mapDigest &&
                        ['ready', 'installed'].includes(peerReady.status)) {
                        break;
                    }
                    await new Promise(r => setTimeout(r, 250));
                }
                await handoff.install();
                for (let i = 0; i < 16; i++) {
                    if (await handoff.confirmPeer()) break;
                    if (!isCurrent() || state.phase !== 'active') break;
                    await new Promise(r => setTimeout(r, 250));
                }
                if (walkRuntime?.getPhase?.() === 'active' && typeof walkRuntime.rebindWalker === 'function') {
                    walkRuntime.rebindWalker();
                }
                if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                if (typeof game.draw === 'function') game.draw();
                if (typeof window.UI?.update === 'function') window.UI.update();
                window.UI?.log?.(`Koop-Team wechselte in Sektor [${game.state.sector.x},${game.state.sector.y}].`, 'text-blue-400');
            } catch (err) {
                const msg = err?.message || 'Sektorwechsel abgebrochen.';
                state.lastError = msg;
                window.UI?.log?.(msg, 'text-red-400');
            } finally {
                handoffInProgress = false;
                sectorChangeBusy = false;
                state.pendingSector = null;
                pendingProposalRef = null;
                notifyUi();
            }
        };

        const cancelBoundary = () => {
            const prop = pendingProposalRef;
            cancelRequested = true;
            if (!prop || prop.status !== 'pending') {
                sectorChangeBusy = false;
                state.pendingSector = null;
                pendingProposalRef = null;
                notifyUi();
                return;
            }
            Promise.resolve().then(async () => {
                await travelClient.respond(prop, 'cancelled').catch(() => {});
                window.UI?.log?.('Sektorwechsel-Anfrage abgebrochen.', 'text-yellow-400');
            }).finally(() => {
                sectorChangeBusy = false;
                state.pendingSector = null;
                pendingProposalRef = null;
                notifyUi();
            });
        };

        const proposeBoundary = ({dx, dy, sectorX, sectorY}) => {
            if (sectorChangeBusy || handoffInProgress || state.phase !== 'active') return;
            const toX = sectorX + dx;
            const toY = sectorY + dy;
            if (toX < 0 || toX >= game.WORLD_W || toY < 0 || toY >= game.WORLD_H) {
                window.UI?.log?.('Ende der Welt.', 'text-red-500');
                return;
            }
            sectorChangeBusy = true;
            cancelRequested = false;
            state.pendingSector = {toX, toY};
            notifyUi();
            Promise.resolve().then(async () => {
                let proposal = null;
                try {
                    proposal = await travelClient.request(toX, toY);
                } catch (reqErr) {
                    if (/bereits offen/i.test(reqErr?.message || '')) {
                        const existing = await travelClient.read().catch(() => null);
                        if (existing?.status === 'pending' && existing.initiator !== window.Network?.myId) {
                            window.UI?.log?.('Partner hat bereits einen Sektorwechsel vorgeschlagen – bitte im Fenster bestätigen.', 'text-cyan-300');
                            guestTravelSyncFn?.();
                            return;
                        }
                    }
                    throw reqErr;
                }
                pendingProposalRef = proposal;
                window.UI?.log?.(`Sektorwechsel nach [${toX},${toY}] vorgeschlagen – warte auf Zustimmung des Partners …`, 'text-yellow-400');
                for (let i = 0; i < 65; i++) {
                    if (state.phase !== 'active' || cancelRequested) break;
                    const latest = await travelClient.read();
                    if (latest?.id === proposal.id && latest.status === 'accepted') {
                        state.pendingSector = null;
                        pendingProposalRef = null;
                        notifyUi();
                        await runSectorHandoff();
                        return;
                    }
                    if (latest?.id === proposal.id && latest.status === 'declined') {
                        window.UI?.log?.('Partner hat den Sektorwechsel abgelehnt – ihr bleibt hier.', 'text-yellow-400');
                        break;
                    }
                    if (!latest || latest.id !== proposal.id || ['cancelled', 'expired'].includes(latest.status)) {
                        break;
                    }
                    await new Promise(r => setTimeout(r, 450));
                }
            }).catch(err => {
                window.UI?.log?.(err?.message || 'Sektorwechsel fehlgeschlagen.', 'text-red-400');
            }).finally(() => {
                if (!handoffInProgress) {
                    sectorChangeBusy = false;
                    state.pendingSector = null;
                    pendingProposalRef = null;
                    notifyUi();
                }
            });
        };

        let initialSectorLoaded = false;
        const loadInitialOrFreshSector = async (limit, group) => {
            if (initialSectorLoaded) return sectorClient.load(limit, group);
            let lastErr = null;
            for (let attempt = 0; attempt < 50; attempt++) {
                if (!isCurrent()) break;
                try {
                    const loaded = await sectorClient.load(limit, group);
                    initialSectorLoaded = true;
                    return loaded;
                } catch (err) {
                    lastErr = err;
                    if (attempt > 0 && attempt % 4 === 0 && typeof http.readMeta === 'function') {
                        const meta = await http.readMeta(teamId).catch(() => null);
                        if (meta && meta.state !== 'active') {
                            throw new Error('Gastgeber hat das Koop-Team bereits beendet.');
                        }
                    }
                    if (attempt < 49 && /Sektorstand|verfügbar|fehlt|404/i.test(err?.message || '')) {
                        await new Promise(r => setTimeout(r, 400));
                        continue;
                    }
                    throw err;
                }
            }
            throw lastErr || new Error('Sektorstand des Gastgebers nicht verfügbar.');
        };

        worldRuntime = createTeamWorldRuntime({
            role,
            teamId,
            host: hostUid,
            until,
            readTeam: () => http.readActive(teamId),
            serverNow: () => clock.sync(),
            publishSector: publishSectorIfNeeded,
            loadSector: loadInitialOrFreshSector,
            transition: guestRuntime?.transition,
            makePositions: () => {
                const adapter = createAuthorityPositionClient({
                    teamId,
                    getState: () => game.state,
                    isCurrent,
                    nextSequence: http.reservePosition,
                    publishPosition: http.publishPosition,
                    readOther: http.readPosition,
                    clock: () => clock.now(),
                });
                tracker = createTeamPositionTracker(adapter, () => game.state, () => clock.now());
                return tracker;
            },
            showPositions: p => {
                state.partnerPos = p?.getVisible?.() || null;
                redrawPositionsOnly();
            },
            clearPositions: () => {
                state.partnerPos = null;
                redrawPositionsOnly();
            },
            intervalMs: 3000,
            pulseTimeoutMs: 30000,
            transientErrorLimit: 5,
            onTransientError: () => {
                const nextHealth = (typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'reconnecting';
                if (state.syncHealth !== nextHealth) {
                    state.syncHealth = nextHealth;
                    notifyUi();
                }
            },
            onRecovered: () => {
                pollFailCount = 0;
                const nextHealth = (typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'online';
                if (state.syncHealth !== nextHealth) {
                    state.syncHealth = nextHealth;
                    notifyUi();
                }
            },
        });

        let lastPulseAt = 0;
        let pulseInFlight = false;
        let movePulsePending = false;
        const runMovePulse = () => {
            if (state.phase !== 'active' || activeRuntime?.worldRuntime !== worldRuntime) return;
            if (pulseInFlight) {
                movePulsePending = true;
                return;
            }
            lastPulseAt = Date.now();
            pulseInFlight = true;
            worldRuntime.pulse().catch(() => {}).finally(() => {
                pulseInFlight = false;
                if (movePulsePending && state.phase === 'active' && activeRuntime?.worldRuntime === worldRuntime) {
                    movePulsePending = false;
                    if (!movePulseTimer) {
                        movePulseTimer = setTimeout(() => {
                            movePulseTimer = null;
                            runMovePulse();
                        }, 300);
                    }
                } else {
                    movePulsePending = false;
                }
            });
        };
        const scheduleMovePulse = () => {
            const nowMs = Date.now();
            if (pulseInFlight) {
                movePulsePending = true;
                return;
            }
            if (nowMs - lastPulseAt >= 500) {
                if (movePulseTimer) { clearTimeout(movePulseTimer); movePulseTimer = null; }
                runMovePulse();
                return;
            }
            if (!movePulseTimer) {
                movePulseTimer = setTimeout(() => {
                    movePulseTimer = null;
                    runMovePulse();
                }, Math.max(80, 500 - (nowMs - lastPulseAt)));
            }
        };

        walkRuntime = createTeamWalkRuntime({
            runtime: worldRuntime,
            makeWalker: () => createTeamWalkOnly({
                game,
                isCurrent,
                isInputLocked: () => state.phase === 'combat',
                onMove: ({x, y, sectorX, sectorY}) => {
                    if (!game.loopId && typeof game.draw === 'function') game.draw();
                    if (tracker) state.partnerPos = tracker.getVisible();
                    if (role === 'host' && state.phase === 'active' && !activeCombat && Math.random() < 0.04) {
                        const tile = game.state?.currentMap?.[y]?.[x];
                        if (tile && !['=', '+', 'V', 'C'].includes(tile)) {
                            Promise.resolve().then(() => api.startCombat()).catch(() => {});
                        }
                    }
                    if (tracker && sectorX === game.state?.sector?.x && sectorY === game.state?.sector?.y) {
                        scheduleMovePulse();
                    }
                },
                onBoundary: proposeBoundary,
            })
        });

        actionProof = window.CoopWalkActionGuard.acquire({
            canRelease: () => !activeRuntime?.walking && !window.CoopInputGuard.isLocked() && !window.CoopSaveGuard.isLocked()
        });

        let sectorTravelUi = null;
        walkInput = createCoopInputController({
            window,
            run: walkRuntime,
            stopExistingInput: createWalkJoystickStopper(window.UI),
            clock: () => clock.now(),
            canRelease: () => ['closed', 'failed'].includes(walkRuntime.getPhase()) && !window.CoopInputGuard.isLocked() && !window.CoopSaveGuard.isLocked(),
        });

        activeRuntime = {
            role,
            team,
            http,
            guestRuntime,
            hostIdentity,
            hostSaveToken,
            isCurrent,
            worldRuntime,
            walkRuntime,
            walkInput,
            actionProof,
            proposeBoundary,
            cancelBoundary,
            isHandoffInProgress: () => handoffInProgress,
            setSectorTravelUi: ui => { sectorTravelUi = ui; },
            getSectorTravelUi: () => sectorTravelUi,
            walking: true,
            getTracker: () => tracker,
        };

        state = {
            ...state,
            phase: 'joining',
            role,
            teamId,
            partnerUid,
            partnerName,
            until,
            pendingSector: null,
            lastError: null,
        };
        notifyUi();

        try {
            await walkRuntime.start();
            walkInput.start();
            state.phase = 'active';
            state.partnerPos = tracker?.getVisible?.() || null;
            redraw();
            notifyUi();
            startBackgroundLoops({role, teamId, isCurrent, http, travelClient, runSectorHandoff});
            startChatRealtimeListener(http, teamId);
            refreshChat(http, teamId);
            if (typeof http.syncCombatProfile === 'function') {
                Promise.resolve(http.syncCombatProfile(teamId)).catch(() => {});
            }
            refreshPartnerProfile(http, teamId);
        } catch (err) {
            state.lastError = err?.message || 'Koop-Start fehlgeschlagen.';
            state.phase = 'error';
            activeRuntime.walking = false;
            if (role === 'host') {
                try { await walkRuntime.stop(); } catch { /* ignore */ }
                releaseAllGuards();
                await http.send({operationId: randomHex(), action: 'leave', input: {id: teamId}}).catch(() => {});
                state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, partnerProfile: null, partnerPing: null, myPing: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: err?.message || 'Koop-Start fehlgeschlagen.'};
                activeRuntime = null;
            } else {
                let rolledBackPreSwap = false;
                const preSwapGuardsPhase = guestRuntime?.guards?.getPhase?.();
                const entryNotYetReleased = guestRuntime?.transition?.phase !== 'active' &&
                    !guestRuntime?.transition?.releasePending &&
                    guestRuntime?.getStage?.() !== 'released';
                if (entryNotYetReleased &&
                    (guestRuntime?.transition?.entryRollback === 'home' || ['entering', 'failed'].includes(preSwapGuardsPhase)) &&
                    window.indexedDB && typeof window.indexedDB.open === 'function') {
                    try {
                        const store = createGuestSlotJournalStore(window.indexedDB);
                        let root = await store.read().catch(() => null);
                        let marker = root?.marker;
                        let pending = root?.pending;
                        if (guestRuntime.swap && typeof guestRuntime.swap.getPhase === 'function' && guestRuntime.swap.getPhase() !== 'home') {
                            let homeSnapshot = guestRuntime.transition?.home ? JSON.parse(JSON.stringify(guestRuntime.transition.home)) : null;
                            if (!homeSnapshot && marker && marker.phase === 'active' && typeof http.readLabSlot === 'function') {
                                const slotRead = await http.readLabSlot({slot: marker.slot, lockId: marker.lockId, expectedDigest: marker.digest}).catch(() => null);
                                if (slotRead?.save) homeSnapshot = JSON.parse(JSON.stringify(slotRead.save));
                            }
                            if (homeSnapshot) {
                                await guestRuntime.swap.installHome(homeSnapshot);
                            }
                        }
                        const swapBackHome = !guestRuntime.swap || typeof guestRuntime.swap.getPhase !== 'function' || guestRuntime.swap.getPhase() === 'home';
                        if (swapBackHome && marker && marker.phase === 'entering' && pending && pending.kind === 'acquire' &&
                            !(await hasActiveServerSlotLock(marker.slot, marker.lockId))) {
                            await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
                            try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
                            if (typeof guestRuntime.guards?.abortPreEntry === 'function') {
                                guestRuntime.guards.abortPreEntry();
                                rolledBackPreSwap = true;
                            }
                        } else if (swapBackHome && marker && marker.phase === 'active' &&
                            typeof guestRuntime.journal?.beginRelease === 'function' &&
                            typeof guestRuntime.journal?.retry === 'function') {
                            const currentDigest = window.crypto?.subtle?.digest
                                ? await fingerprintSlotSnapshotWeb(JSON.parse(JSON.stringify(captureHome(game.state))), window.crypto).catch(() => null)
                                : marker.digest;
                            if (currentDigest === marker.digest) {
                                if (!pending) {
                                    await guestRuntime.journal.beginRelease();
                                }
                                await guestRuntime.journal.retry();
                                root = await store.read().catch(() => null);
                                marker = root?.marker;
                                pending = root?.pending;
                                if (marker?.phase === 'released' && !pending) {
                                    await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
                                    try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
                                    if (typeof guestRuntime.guards?.abortPreEntry === 'function') {
                                        guestRuntime.guards.abortPreEntry();
                                        rolledBackPreSwap = true;
                                    }
                                }
                            }
                        }
                    } catch { /* fallback to conservative recovery below */ }
                }
                if (!rolledBackPreSwap) {
                    try {
                        if (walkRuntime.getPhase() === 'failed') await walkRuntime.recover();
                        else if (walkRuntime.getPhase() === 'active') await walkRuntime.stop();
                    } catch {
                        try {
                            if (guestRuntime?.transition?.phase === 'failed') await guestRuntime.transition.recover();
                        } catch { /* ignore */ }
                    }
                }
                const canForce = !window.CoopSaveGuard?.isLocked();
                releaseAllGuards({force: canForce});
                await http.send({operationId: randomHex(), action: 'leave', input: {id: teamId}}).catch(() => {});
                if (!window.CoopSaveGuard?.isLocked()) {
                    await clearCompletedGuestJournalIfSafe();
                    activeRuntime = null;
                    state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, partnerProfile: null, partnerPing: null, myPing: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: err?.message || 'Koop-Start fehlgeschlagen.'};
                }
            }
            notifyUi();
            throw err;
        }
    }

    function startBackgroundLoops({role, teamId, isCurrent, http, travelClient, runSectorHandoff}) {
        clearTimers();
        const game = window.Game;
        const hasRtdbRealtime = typeof window.Network?.db?.ref === 'function';

        let consentOpen = false;
        const runTravelCheck = async () => {
            if (state.phase !== 'active' || consentOpen) return;
            try {
                const proposal = await travelClient.read();
                if (!proposal || proposal.status !== 'pending') return;
                if (proposal.initiator === window.Network?.myId) return;
                if (typeof window.CoopSectorTravelUI?.open !== 'function') return;
                consentOpen = true;
                const travelUi = window.CoopSectorTravelUI.open({
                    travel: travelClient,
                    getState: () => game.state,
                    isCurrent: () => state.phase === 'active' && isCurrent(),
                    uid: window.Network.myId,
                    pollIntervalMs: 1000,
                });
                activeRuntime?.setSectorTravelUi?.(travelUi);
                try {
                    for (let i = 0; i < 32 && state.phase === 'active'; i++) {
                        const latest = await travelClient.read().catch(() => null);
                        if (!latest || latest.id !== proposal.id || latest.status !== 'pending') {
                            if (latest?.id === proposal.id && latest.status === 'accepted') {
                                await runSectorHandoff();
                            }
                            break;
                        }
                        await new Promise(r => setTimeout(r, 1000));
                    }
                } finally {
                    activeRuntime?.setSectorTravelUi?.(null);
                    try { travelUi.close(); } catch { /* ignore */ }
                }
            } catch { /* ignore transient poll failure */ }
            finally { consentOpen = false; }
        };
        guestTravelSyncFn = runTravelCheck;
        sectorPollTimer = setInterval(runTravelCheck, hasRtdbRealtime ? 2500 : 1500);

        let checkingCombat = false;
        let stateSyncPending = false;
        let lastFallbackChatAt = 0;
        const runBackgroundSync = async () => {
            if (!['active', 'combat'].includes(state.phase)) return;
            if (checkingCombat) {
                stateSyncPending = true;
                return;
            }
            checkingCombat = true;
            try {
                if (activeRuntime?.worldRuntime?.getPhase?.() === 'failed') {
                    const reason = activeRuntime.worldRuntime.getFailure?.()?.message || 'Koop-Verbindung beendet.';
                    checkingCombat = false;
                    await api.leave({reason});
                    return;
                }
                if (activeRuntime?.getTracker?.()) {
                    const vis = activeRuntime.getTracker().getVisible();
                    if (!sameJson(vis, state.partnerPos)) {
                        state.partnerPos = vis;
                        if (!game.loopId && typeof game.draw === 'function') game.draw();
                        notifyUi();
                    }
                }
                const nowMs = Date.now();
                const shouldFallbackChat = !hasRtdbRealtime || nowMs - lastFallbackChatAt >= 10000;
                if (shouldFallbackChat) lastFallbackChatAt = nowMs;

                let syncBatchTimer = null;
                const syncBatch = Promise.allSettled([
                    typeof http.readDungeon === 'function' ? http.readDungeon(teamId) : Promise.resolve(null),
                    typeof http.readTrade === 'function' ? http.readTrade(teamId) : Promise.resolve(null),
                    http.readLabCombat(teamId),
                    refreshPartnerProfile(http, teamId),
                    shouldFallbackChat ? refreshChat(http, teamId) : Promise.resolve(),
                ]);
                const [dunRes, trRes, battleRes] = await Promise.race([
                    syncBatch,
                    new Promise((_, reject) => {
                        syncBatchTimer = setTimeout(() => reject(new Error('Koop-Sync-Zeitüberschreitung.')), 12000);
                    }),
                ]).finally(() => {
                    if (syncBatchTimer) clearTimeout(syncBatchTimer);
                });

                if (dunRes.status === 'fulfilled' && typeof http.readDungeon === 'function') {
                    const dun = dunRes.value;
                    if (!sameJson(dun, state.dungeon)) {
                        state.dungeon = dun;
                        notifyUi();
                    }
                    if (dun && dun.status === 'cleared' && !claimedDungeonIds.has(dun.id) &&
                        !(dun.claimedBy && dun.claimedBy[window.Network?.myId])) {
                        await claimClearedDungeon(dun, http);
                    }
                }
                if (trRes.status === 'fulfilled' && typeof http.readTrade === 'function') {
                    const tr = trRes.value;
                    if (!sameJson(tr, state.trade)) {
                        state.trade = tr;
                        if (tr && tr.status === 'committed' && !appliedTradeIds.has(tr.id)) {
                            await applyCommittedTrade(tr);
                        }
                        notifyUi();
                    }
                }
                if (shouldFallbackChat && typeof http.syncCombatProfile === 'function') {
                    Promise.resolve(http.syncCombatProfile(teamId)).catch(() => {});
                }
                let battle = null;
                if (battleRes.status === 'fulfilled') {
                    battle = battleRes.value;
                } else {
                    const err = battleRes.reason;
                    if (/Trupp nicht aktiv|nicht gefunden/i.test(err?.message || '') && !/Kein Kampf gefunden/i.test(err?.message || '')) {
                        checkingCombat = false;
                        await api.leave({reason: 'Partner hat das Koop-Team verlassen.'});
                        return;
                    }
                }
                if (!battle) return;
                if (battle.status === 'active' && !activeCombat) {
                    await openSharedCombat({existing: true});
                } else if (activeCombat && ['won', 'fled'].includes(battle.status) && activeCombat.getSettledBattleId() !== battle.id) {
                    try {
                        await settleActiveCombat();
                    } catch (err) {
                        if (!/Offener Kampfvorgang/i.test(err?.message || '')) {
                            state.lastError = err?.message || 'Kampfabrechnung fehlgeschlagen.';
                            notifyUi();
                        }
                    }
                } else if (activeCombat && battle.status === 'down') {
                    state.lastError = 'Kampf verloren – bitte Koop verlassen.';
                    notifyUi();
                }
                pollFailCount = 0;
                const nextHealth = (typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'online';
                if (state.syncHealth !== nextHealth) {
                    state.syncHealth = nextHealth;
                    notifyUi();
                }
            } catch {
                pollFailCount++;
                const nextHealth = (typeof navigator !== 'undefined' && navigator.onLine === false)
                    ? 'offline'
                    : (pollFailCount >= 2 ? 'reconnecting' : state.syncHealth);
                if (state.syncHealth !== nextHealth) {
                    state.syncHealth = nextHealth;
                    notifyUi();
                }
            }
            finally {
                checkingCombat = false;
                if (stateSyncPending && ['active', 'combat'].includes(state.phase)) {
                    stateSyncPending = false;
                    setTimeout(() => { backgroundSyncFn?.(); }, 40);
                }
            }
        };
        backgroundSyncFn = runBackgroundSync;
        combatPollTimer = setInterval(runBackgroundSync, hasRtdbRealtime ? 3000 : 1200);

        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            const onRestored = () => {
                if (!['active', 'combat'].includes(state.phase)) return;
                pollFailCount = 0;
                clock.sync(true).catch(() => {});
                if (state.phase === 'active' && activeRuntime?.worldRuntime?.getPhase?.() === 'active') {
                    activeRuntime.worldRuntime.pulse().catch(() => {});
                }
                refreshChat(http, teamId);
                refreshPartnerProfile(http, teamId);
                backgroundSyncFn?.();
            };
            const onDegraded = ev => {
                if (!['active', 'combat'].includes(state.phase)) return;
                const nextHealth = (ev?.detail?.offline || (typeof navigator !== 'undefined' && navigator.onLine === false)) ? 'offline' : 'reconnecting';
                if (state.syncHealth !== nextHealth) {
                    state.syncHealth = nextHealth;
                    notifyUi();
                }
            };
            window.addEventListener('pipboy:network-restored', onRestored);
            window.addEventListener('online', onRestored);
            window.addEventListener('pipboy:network-degraded', onDegraded);
            window.addEventListener('offline', onDegraded);
            networkRestoreStop = () => {
                window.removeEventListener('pipboy:network-restored', onRestored);
                window.removeEventListener('online', onRestored);
                window.removeEventListener('pipboy:network-degraded', onDegraded);
                window.removeEventListener('offline', onDegraded);
            };
        }
    }

    async function openSharedCombat({existing = false} = {}) {
        if (!activeRuntime || activeCombat || !['active', 'combat'].includes(state.phase)) return;
        const {team, http, guestRuntime, hostIdentity, isCurrent} = activeRuntime;
        const identity = guestRuntime ? guestRuntime.identity : hostIdentity;
        const lootPolicy = buildLootPolicy();
        state.phase = 'combat';
        notifyUi();

        const runtime = await createSharedCombatGameRuntime({
            window,
            http,
            teamId: team.id,
            identity,
            itemDefs: window.Game?.items || window.GameData?.items || {},
            lootPolicy,
            onSettled: async () => {
                if (typeof http.syncCombatProfile === 'function') {
                    await http.syncCombatProfile(team.id).catch(() => {});
                }
                if (guestRuntime) {
                    await guestRuntime.transition.checkpoint();
                }
                if (typeof window.Game?.draw === 'function') window.Game.draw();
                if (typeof window.UI?.update === 'function') window.UI.update();
            }
        });
        activeCombat = runtime;
        try {
            if (existing) await runtime.openExisting();
            else await runtime.start(randomHex());
        } catch (err) {
            activeCombat = null;
            if (isCurrent()) state.phase = 'active';
            state.lastError = err?.message || 'Kampf konnte nicht geöffnet werden.';
            notifyUi();
            throw err;
        }
    }

    async function settleActiveCombat() {
        if (!activeCombat) return;
        const res = await activeCombat.settleAndApply();
        activeCombat = null;
        if (state.phase === 'combat') state.phase = 'active';
        if (res?.applied?.status === 'won' && state.role === 'host' && state.dungeon?.status === 'active' &&
            typeof activeRuntime?.http?.advanceDungeon === 'function') {
            try {
                const updatedDun = await activeRuntime.http.advanceDungeon(state.teamId, state.dungeon.id);
                state.dungeon = updatedDun;
                if (updatedDun.status === 'cleared') {
                    await claimClearedDungeon(updatedDun, activeRuntime.http);
                } else {
                    window.UI?.log?.(`🏰 Koop-Dungeon Ebene ${updatedDun.level - 1}/3 geschafft! Bereit für Ebene ${updatedDun.level}.`, 'text-yellow-300 font-bold');
                }
            } catch { /* ignore */ }
        }
        notifyUi();
        return res;
    }

    async function claimClearedDungeon(dungeon, http) {
        if (!dungeon || dungeon.status !== 'cleared' || claimedDungeonIds.has(dungeon.id)) return;
        const game = window.Game;
        const myUid = window.Network?.myId;
        if (!game?.state || !myUid) return;
        claimedDungeonIds.add(dungeon.id);
        try {
            const claimed = await http.claimDungeonReward(state.teamId, dungeon.id);
            state.dungeon = claimed;
        } catch {
            claimedDungeonIds.delete(dungeon.id);
            return;
        }
        const bonusCaps = 250;
        const bonusXp = 150;
        game.state.caps = (Number(game.state.caps) || 0) + bonusCaps;
        game.state.xp = (Number(game.state.xp) || 0) + bonusXp;
        if (typeof game.addToInventory === 'function') {
            if (game.getUsedSlots() < game.getMaxSlots()) game.addToInventory('legendary_part', 1);
            if (game.getUsedSlots() < game.getMaxSlots()) game.addToInventory('frag_grenade', 1);
        }
        if (typeof game.updateQuestProgress === 'function') {
            game.updateQuestProgress('dungeon_clear', 'any', 1);
            if (dungeon.type) game.updateQuestProgress('dungeon_clear', dungeon.type, 1);
            game.updateQuestProgress('dungeon_boss', 'any', 1);
            if (dungeon.type) game.updateQuestProgress('dungeon_boss', dungeon.type, 1);
        }
        if (activeRuntime?.guestRuntime) {
            await activeRuntime.guestRuntime.transition.checkpoint().catch(() => {});
        } else if (typeof game.saveGame === 'function') {
            game.saveGame(true);
        }
        window.UI?.log?.(`🏆 KOOP-DUNGEON-TRESOR GEPLÜNDERT! +${bonusCaps} KK, +${bonusXp} XP, 1× Legendäres Modul, 1× Splittergranate!`, 'text-yellow-300 font-bold');
        if (typeof window.UI?.update === 'function') window.UI.update();
    }

    async function applyCommittedTrade(trade) {
        if (!trade || trade.status !== 'committed' || appliedTradeIds.has(trade.id)) return;
        const game = window.Game;
        const myUid = window.Network?.myId;
        const partnerUid = state.partnerUid;
        if (!game?.state || !myUid || !partnerUid || !trade.offers) return;
        const myOffer = trade.offers[myUid] || {caps: 0, item: null};
        const partnerOffer = trade.offers[partnerUid] || {caps: 0, item: null};
        appliedTradeIds.add(trade.id);

        const giveCaps = Math.max(0, Math.min(Number(game.state.caps) || 0, Number(myOffer.caps) || 0));
        const getCaps = Math.max(0, Number(partnerOffer.caps) || 0);
        game.state.caps = Math.max(0, (Number(game.state.caps) || 0) - giveCaps + getCaps);

        if (myOffer.item && myOffer.item.id && Array.isArray(game.state.inventory)) {
            let need = myOffer.item.count || 1;
            for (let i = game.state.inventory.length - 1; i >= 0 && need > 0; i--) {
                const entry = game.state.inventory[i];
                if (!entry || entry.id !== myOffer.item.id) continue;
                const take = Math.min(need, Number(entry.count) || 1);
                entry.count = (Number(entry.count) || 1) - take;
                need -= take;
                if (entry.count <= 0) game.state.inventory.splice(i, 1);
            }
        }
        if (partnerOffer.item && partnerOffer.item.id && typeof game.addToInventory === 'function') {
            const pItem = partnerOffer.item;
            if (pItem.props || pItem.mods) {
                game.addToInventory({
                    id: pItem.id,
                    count: pItem.count || 1,
                    ...(pItem.props ? {props: JSON.parse(JSON.stringify(pItem.props))} : {}),
                    ...(pItem.mods ? {mods: JSON.parse(JSON.stringify(pItem.mods))} : {}),
                });
            } else {
                game.addToInventory(pItem.id, pItem.count || 1);
            }
        }
        if (typeof game.updateWeight === 'function') game.updateWeight();
        if (activeRuntime?.guestRuntime) {
            await activeRuntime.guestRuntime.transition.checkpoint().catch(() => {});
        } else if (typeof game.saveGame === 'function') {
            game.saveGame(true);
        }
        const existingOverlay = document.getElementById('coop-trade-overlay');
        if (existingOverlay) existingOverlay.remove();
        window.UI?.log?.('🤝 Spieler-Handel erfolgreich abgeschlossen!', 'text-cyan-300 font-bold');
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('trade');
        if (typeof window.UI?.update === 'function') window.UI.update();
    }

    function renderCoopTradeOverlay() {
        const existing = document.getElementById('coop-trade-overlay');
        const tr = state.trade;
        const myUid = window.Network?.myId;
        if (!tr || tr.status !== 'open' || state.phase !== 'active' || !myUid) {
            if (existing) existing.remove();
            return;
        }
        let overlay = existing;
        const mountTarget = document.getElementById('main-content') || document.body;
        if (!overlay) {
            overlay = document.createElement('section');
            overlay.id = 'coop-trade-overlay';
            overlay.dataset.coopInteractive = '1';
            overlay.className = mountTarget.id === 'main-content'
                ? 'unter-header-fenster z-[4200] bg-black/85 flex items-center justify-center p-4'
                : 'fixed inset-0 z-[4200] bg-black/85 flex items-center justify-center p-4';
            mountTarget.appendChild(overlay);
        } else if (overlay.parentElement !== mountTarget) {
            mountTarget.appendChild(overlay);
        }
        const myOffer = tr.offers?.[myUid] || {caps: 0, item: null, confirmed: false};
        const pOffer = tr.offers?.[state.partnerUid] || {caps: 0, item: null, confirmed: false};
        const inv = Array.isArray(window.Game?.state?.inventory) ? window.Game.state.inventory : [];
        const items = window.Game?.items || {};

        overlay.replaceChildren();
        const box = document.createElement('div');
        box.className = 'w-full max-w-lg border-2 border-cyan-500 bg-[#020c04] p-4 font-mono text-xs text-green-300 space-y-3 max-h-[90dvh] overflow-y-auto';
        overlay.appendChild(box);

        const title = document.createElement('h3');
        title.className = 'text-lg font-bold text-cyan-300 border-b border-cyan-800 pb-1';
        title.textContent = `🤝 SPIELER-HANDEL MIT ${state.partnerName || 'PARTNER'}`;
        box.appendChild(title);

        const statusNote = document.createElement('div');
        statusNote.className = 'border border-cyan-900 bg-black/70 px-2.5 py-1.5 text-xs';
        if (myOffer.confirmed && !pOffer.confirmed) {
            statusNote.className += ' text-yellow-300';
            statusNote.textContent = '⏳ Dein Angebot ist bestätigt — warte auf Bestätigung durch den Partner.';
        } else if (!myOffer.confirmed && pOffer.confirmed) {
            statusNote.className += ' text-[#39ff14] font-bold';
            statusNote.textContent = '✓ Partner hat bestätigt! Prüfe sein Angebot und klicke HANDEL BESTÄTIGEN.';
        } else {
            statusNote.className += ' text-cyan-300';
            statusNote.textContent = 'Beide Seiten setzen ihr Angebot und bestätigen anschließend den Tausch.';
        }
        box.appendChild(statusNote);

        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 md:grid-cols-2 gap-3';
        box.appendChild(grid);

        const myCol = document.createElement('div');
        myCol.className = 'border border-green-700 bg-black/70 p-2.5 space-y-2';
        const myHdr = document.createElement('div');
        myHdr.className = 'font-bold text-[#39ff14]';
        myHdr.textContent = `DEIN ANGEBOT ${myOffer.confirmed ? '✓ BEREIT' : '⏳ OFFEN'}`;
        myCol.appendChild(myHdr);

        const capsInp = document.createElement('input');
        capsInp.type = 'number';
        capsInp.min = '0';
        capsInp.max = String(Math.max(0, Number(window.Game?.state?.caps) || 0));
        capsInp.value = String(myOffer.caps || 0);
        capsInp.disabled = Boolean(myOffer.confirmed);
        capsInp.className = 'w-full bg-black border border-green-600 text-yellow-300 px-2 py-1 disabled:opacity-60';
        myCol.appendChild(capsInp);

        const itemSel = document.createElement('select');
        itemSel.disabled = Boolean(myOffer.confirmed);
        itemSel.className = 'w-full bg-black border border-green-600 text-green-300 px-2 py-1 disabled:opacity-60';
        const noneOpt = document.createElement('option');
        noneOpt.value = '';
        noneOpt.textContent = '-- Kein Item --';
        itemSel.appendChild(noneOpt);
        inv.forEach((entry, idx) => {
            if (!entry || !entry.id || ['fists', 'vault_suit', 'camp_kit'].includes(entry.id)) return;
            const opt = document.createElement('option');
            opt.value = String(idx);
            const nm = entry.props?.name || entry.name || items[entry.id]?.name || entry.id;
            opt.textContent = `${nm} (x${entry.count || 1})`;
            if (myOffer.item && myOffer.item.id === entry.id) opt.selected = true;
            itemSel.appendChild(opt);
        });
        myCol.appendChild(itemSel);

        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.disabled = Boolean(myOffer.confirmed);
        sendBtn.className = 'action-button w-full text-xs py-1';
        sendBtn.textContent = myOffer.confirmed ? 'ANGEBOT GESPERRT' : 'ANGEBOT SETZEN';
        sendBtn.onclick = () => {
            const capsVal = Math.max(0, Math.min(Number(window.Game?.state?.caps) || 0, Math.floor(Number(capsInp.value) || 0)));
            const selIdx = itemSel.value === '' ? -1 : Number(itemSel.value);
            const selItem = selIdx >= 0 ? inv[selIdx] : null;
            const itemPayload = selItem ? {
                id: selItem.id,
                count: 1,
                name: selItem.props?.name || selItem.name || items[selItem.id]?.name || selItem.id,
                props: selItem.props || null,
                mods: selItem.mods || null,
            } : null;
            api.offerTrade({caps: capsVal, item: itemPayload}).catch(err => {
                state.lastError = err?.message || 'Angebot fehlgeschlagen.';
                notifyUi();
            });
        };
        myCol.appendChild(sendBtn);
        grid.appendChild(myCol);

        const pCol = document.createElement('div');
        pCol.className = 'border border-cyan-800 bg-black/70 p-2.5 space-y-2';
        const pHdr = document.createElement('div');
        pHdr.className = 'font-bold text-cyan-300';
        pHdr.textContent = `PARTNER-ANGEBOT ${pOffer.confirmed ? '✓ BEREIT' : '⏳ OFFEN'}`;
        pCol.appendChild(pHdr);
        const pCaps = document.createElement('div');
        pCaps.className = 'text-yellow-300';
        pCaps.textContent = `Kronkorken: ${pOffer.caps || 0} KK`;
        pCol.appendChild(pCaps);
        const pItemEl = document.createElement('div');
        pItemEl.className = 'text-green-300';
        pItemEl.textContent = pOffer.item
            ? `Item: ${pOffer.item.name || items[pOffer.item.id]?.name || pOffer.item.id} (${pOffer.item.count || 1}x)`
            : 'Item: —';
        pCol.appendChild(pItemEl);
        grid.appendChild(pCol);

        const foot = document.createElement('div');
        foot.className = 'flex gap-2 pt-2 border-t border-cyan-900';
        const okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.className = 'action-button flex-1 text-xs border-[#39ff14] text-[#39ff14] py-1.5 font-bold';
        okBtn.textContent = myOffer.confirmed ? 'WARTE AUF PARTNER …' : 'HANDEL BESTÄTIGEN';
        okBtn.disabled = Boolean(myOffer.confirmed);
        okBtn.onclick = () => api.confirmTrade().catch(err => {
            state.lastError = err?.message || 'Bestätigung fehlgeschlagen.';
            notifyUi();
        });
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'action-button text-xs border-red-600 text-red-400 px-3 py-1.5';
        cancelBtn.textContent = 'ABBRECHEN';
        cancelBtn.onclick = () => api.cancelTrade().catch(() => {});
        foot.appendChild(okBtn);
        foot.appendChild(cancelBtn);
        box.appendChild(foot);
    }

    const normalizeStateAfterLeave = () => {
        const s = window.Game?.state;
        if (!s || typeof s !== 'object') return;
        if (!Array.isArray(s.activeQuests)) s.activeQuests = [];
        if (!Array.isArray(s.completedQuests)) s.completedQuests = [];
        if (!Array.isArray(s.knownRecipes)) s.knownRecipes = [];
        if (!Array.isArray(s.visitedSectors)) s.visitedSectors = s.sector ? [`${s.sector.x},${s.sector.y}`] : [];
        if (!s.perks || typeof s.perks !== 'object') s.perks = {};
        if (!s.hiddenItems || typeof s.hiddenItems !== 'object') s.hiddenItems = {};
        if (!s.explored || typeof s.explored !== 'object') s.explored = {};
        if (!s.equip || typeof s.equip !== 'object') s.equip = {weapon: null, body: null};
    };

    const api = {
        _isJoinSaveBlocked(force = false) {
            return joinPrepActive && !(force && joinPrepAllowSave);
        },
        getState() {
            return {...state};
        },
        isWalking() {
            return state.phase === 'active' && activeRuntime?.walkRuntime?.getPhase() === 'active';
        },
        isActive() {
            return state.phase !== 'idle';
        },
        getPartnerPosition() {
            if (!['active', 'combat'].includes(state.phase) || !state.partnerPos) return null;
            return {
                uid: state.partnerUid,
                name: state.partnerName,
                ...state.partnerPos,
            };
        },
        getPartnerPing() {
            const p = state.partnerPing;
            const sec = window.Game?.state?.sector;
            if (!p || !['active', 'combat'].includes(state.phase) || !sec) return null;
            if (p.sx !== sec.x || p.sy !== sec.y) return null;
            if ((clock.now() - p.at) >= 20000) return null;
            return p;
        },
        getMyPing() {
            const p = state.myPing;
            const sec = window.Game?.state?.sector;
            if (!p || !['active', 'combat'].includes(state.phase) || !sec) return null;
            if (p.sx !== sec.x || p.sy !== sec.y) return null;
            if ((clock.now() - p.at) >= 20000) return null;
            return p;
        },
        async sendPing(label = 'HIERHIN') {
            if (!['active', 'combat'].includes(state.phase) || !activeRuntime?.http?.publishPing) {
                throw new Error('Ping nur im aktiven Koop-Team verfügbar.');
            }
            const s = window.Game?.state;
            if (!s?.player || !s?.sector) throw new Error('Position nicht bereit.');
            const ping = await activeRuntime.http.publishPing(state.teamId, {
                x: s.player.x,
                y: s.player.y,
                sx: s.sector.x,
                sy: s.sector.y,
                label,
            });
            state.myPing = ping;
            window.UI?.log?.(`📍 Taktik-Ping an [${ping.x},${ping.y}] gesendet!`, 'text-cyan-300');
            if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('ping');
            if (typeof window.Game?.draw === 'function') window.Game.draw();
            notifyUi();
            return ping;
        },
        move(dx, dy) {
            if (!api.isWalking() || !activeRuntime?.walkRuntime) return false;
            if (activeRuntime?.isHandoffInProgress?.()) return false;
            if (typeof document !== 'undefined' && document.getElementById('bug-report-overlay')) return false;
            if (typeof window.UI?.istBlockierendesOverlayOffen === 'function' && window.UI.istBlockierendesOverlayOffen()) return false;
            try {
                const moved = activeRuntime.walkRuntime.move(dx, dy);
                if (moved) return true;
                const s = window.Game?.state;
                if (s?.view === 'map' && s.player && Array.isArray(s.currentMap)) {
                    const nx = s.player.x + dx;
                    const ny = s.player.y + dy;
                    const tile = s.currentMap[ny]?.[nx];
                    if (tile === 'X') {
                        Promise.resolve().then(() => openCoopChest(nx, ny)).catch(() => {});
                        return true;
                    }
                    if (tile === 'M' && state.role === 'host' && !activeCombat) {
                        s.currentMap[ny][nx] = '.';
                        const sk = s.sector ? `${s.sector.x},${s.sector.y}` : null;
                        if (sk && window.Game.worldData?.[sk]?.layout) {
                            window.Game.worldData[sk].layout = JSON.parse(JSON.stringify(s.currentMap));
                        }
                        if (typeof window.Game.renderStaticMap === 'function') window.Game.renderStaticMap();
                        Promise.resolve().then(() => api.startCombat()).catch(() => {});
                        return true;
                    }
                }
                return false;
            } catch (err) {
                state.lastError = err?.message || 'Laufbewegung blockiert.';
                notifyUi();
                return false;
            }
        },
        async reconnect() {
            const net = window.Network;
            if (!net) return {ok: false, online: false};
            state.syncHealth = 'reconnecting';
            notifyUi();
            const res = typeof net.reconnect === 'function' ? await net.reconnect() : {ok: Boolean(net.active), online: Boolean(net.active)};
            await clock.sync(true).catch(() => {});
            if (['active', 'combat'].includes(state.phase)) {
                if (state.phase === 'active' && activeRuntime?.worldRuntime?.getPhase?.() === 'active') {
                    await activeRuntime.worldRuntime.pulse().catch(() => {});
                }
                await Promise.resolve(backgroundSyncFn?.()).catch(() => {});
            }
            if (res?.ok) {
                pollFailCount = 0;
                state.syncHealth = 'online';
                state.lastError = null;
                window.UI?.toast?.('🟢 Koop-Verbindung wiederhergestellt.', 'text-[#39ff14] font-bold');
            } else {
                state.syncHealth = (typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'reconnecting';
                window.UI?.toast?.('🟡 Verbindung noch instabil – erneuter Versuch läuft …', 'text-yellow-300');
            }
            notifyUi();
            return res;
        },
        async findMyTeam() {
            try {
                assertLoggedIn();
                await clock.sync();
                const res = await createHttp().findMyTeam();
                return res?.team || null;
            } catch {
                return null;
            }
        },
        async startAsHost(guestUid, guestName) {
            if (busy || state.phase !== 'idle') throw new Error('Es läuft bereits ein Koop-Vorgang.');
            busy = true;
            try {
                const net = assertLoggedIn();
                const game = window.Game;
                if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
                    throw new Error('Aktueller Spielstand kann kein Koop-Team starten.');
                }
                if (typeof net.flushSavesForSlot === 'function') await net.flushSavesForSlot(game.state.saveSlot);
                if (typeof net.sendHeartbeat === 'function') await net.sendHeartbeat();
                await clock.sync();

                const http = createHttp({commitAsRelease: true});
                const created = await http.send({
                    operationId: randomHex(),
                    action: 'create',
                    input: {
                        guest: guestUid,
                        slot: game.state.saveSlot,
                        name: game.state.playerName,
                    }
                });
                const inviteUntil = created.inviteUntil || (clock.now() + 180000);
                state = {
                    phase: 'waiting-guest',
                    role: 'host',
                    teamId: created.id,
                    partnerUid: guestUid,
                    partnerName: guestName || 'Freund',
                    until: created.until || (clock.now() + 3600000),
                    inviteUntil,
                    partnerPos: null,
                    pendingSector: null,
                    chat: [],
                    unreadChat: 0,
                    chatToast: null,
                    lastError: null,
                };
                seenChatIds.clear();
                notifyUi();
                startChatRealtimeListener(http, created.id);
                window.UI?.toast?.(`📡 Koop-Einladung an ${state.partnerName} gesendet (3 Min.) …`, 'text-cyan-300 font-bold');

                let waitTick = 0;
                let checkingWait = false;
                let observedTeamMeta = null;
                const stopWait = () => {
                    if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
                    if (waitRealtimeStop) { try { waitRealtimeStop(); } catch { /* ignore */ } waitRealtimeStop = null; }
                };
                const readClosedMeta = async () => {
                    if (observedTeamMeta && typeof observedTeamMeta === 'object') return observedTeamMeta;
                    if (typeof http.readMeta === 'function') {
                        const m = await http.readMeta(created.id).catch(() => null);
                        if (m) return m;
                    }
                    if (net.db && typeof net.db.ref === 'function') {
                        const snap = await net.db.ref(`coopDirect/teams/${created.id}/meta`).once('value').catch(() => null);
                        const val = snap && typeof snap.val === 'function' ? snap.val() : null;
                        if (val) return val;
                    }
                    return null;
                };
                const checkWaitStatus = async () => {
                    if (state.phase !== 'waiting-guest' || state.teamId !== created.id) {
                        stopWait();
                        return;
                    }
                    if (checkingWait) return;
                    checkingWait = true;
                    try {
                        waitTick++;
                        if (clock.now() >= inviteUntil) {
                            stopWait();
                            const targetName = state.partnerName || 'Freund';
                            await http.send({operationId: randomHex(), action: 'leave', input: {id: created.id, reason: 'expired'}}).catch(() => {});
                            if (chatRealtimeStop) { try { chatRealtimeStop(); } catch { /* ignore */ } chatRealtimeStop = null; }
                            state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, inviteUntil: null, partnerPos: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: null};
                            notifyUi();
                            const expiredMsg = `⌛ Koop-Einladung an ${targetName} nach 3 Minuten ohne Antwort beendet.`;
                            window.UI?.toast?.(expiredMsg, 'text-yellow-400 font-bold');
                            window.UI?.log?.(expiredMsg, 'text-yellow-400');
                            if (typeof window.UI?.refreshFriendsNow === 'function') window.UI.refreshFriendsNow();
                            return;
                        }
                        if (waitTick % 2 === 1) await refreshChat(http, created.id);
                        const res = await http.findMyTeam();
                        const team = res?.team;
                        if (state.phase !== 'waiting-guest' || state.teamId !== created.id) {
                            stopWait();
                            return;
                        }
                        if (!team || team.id !== created.id) {
                            stopWait();
                            const targetName = state.partnerName || 'Freund';
                            const closedMeta = await readClosedMeta();
                            if (chatRealtimeStop) { try { chatRealtimeStop(); } catch { /* ignore */ } chatRealtimeStop = null; }
                            state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, inviteUntil: null, partnerPos: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: null};
                            notifyUi();
                            if (closedMeta?.state === 'left' && closedMeta?.leftBy === guestUid) {
                                window.UI?.toast?.(`❌ ${targetName} hat deine Koop-Einladung abgelehnt.`, 'text-yellow-400 font-bold');
                            } else if (closedMeta?.state === 'left' && closedMeta?.leftReason === 'expired') {
                                const expiredMsg = `⌛ Koop-Einladung an ${targetName} nach 3 Minuten ohne Antwort beendet.`;
                                window.UI?.toast?.(expiredMsg, 'text-yellow-400 font-bold');
                                window.UI?.log?.(expiredMsg, 'text-yellow-400');
                            } else if (closedMeta?.state === 'left' && closedMeta?.leftBy === net.myId) {
                                window.UI?.toast?.(`↩️ Koop-Einladung an ${targetName} zurückgezogen.`, 'text-yellow-300');
                            } else {
                                const expiredMsg = `⌛ Koop-Einladung an ${targetName} nach 3 Minuten ohne Antwort beendet.`;
                                window.UI?.toast?.(expiredMsg, 'text-yellow-400');
                                window.UI?.log?.(expiredMsg, 'text-yellow-400');
                            }
                            if (typeof window.UI?.refreshFriendsNow === 'function') window.UI.refreshFriendsNow();
                            return;
                        }
                        if (team.state === 'active') {
                            stopWait();
                            const targetName = state.partnerName || 'Freund';
                            window.UI?.toast?.(`🤝 ${targetName} hat angenommen – Koop startet!`, 'text-[#39ff14] font-bold');
                            try {
                                await launchActiveWalk({role: 'host', team});
                            } catch (launchErr) {
                                if (chatRealtimeStop) { try { chatRealtimeStop(); } catch { /* ignore */ } chatRealtimeStop = null; }
                                state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, partnerProfile: null, partnerPing: null, myPing: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: launchErr?.message || 'Koop-Start fehlgeschlagen.'};
                                notifyUi();
                                window.UI?.log?.(state.lastError, 'text-red-400');
                            }
                            return;
                        }
                    } catch { /* retry next poll */ }
                    finally { checkingWait = false; }
                };
                if (net.db && typeof net.db.ref === 'function') {
                    try {
                        const metaRef = net.db.ref(`coopDirect/teams/${created.id}/meta`);
                        if (metaRef && typeof metaRef.on === 'function') {
                            let initialMeta = true;
                            const onMeta = metaRef.on('value', snap => {
                                const val = snap && typeof snap.val === 'function' ? snap.val() : null;
                                if (val) observedTeamMeta = val;
                                if (initialMeta) { initialMeta = false; return; }
                                Promise.resolve(checkWaitStatus()).catch(() => {});
                            });
                            waitRealtimeStop = () => {
                                try { if (typeof metaRef.off === 'function') metaRef.off('value', onMeta); } catch { /* ignore */ }
                            };
                        }
                    } catch { /* polling fallback handles updates */ }
                }
                waitTimer = setInterval(checkWaitStatus, 600);
                return created;
            } finally {
                busy = false;
            }
        },
        async resumeAsHost(team) {
            if (busy || state.phase !== 'idle') throw new Error('Es läuft bereits ein Koop-Vorgang.');
            if (!team || !HEX_ID.test(team.id || '') || team.state !== 'active') throw new Error('Koop-Team nicht aktiv.');
            busy = true;
            try {
                seenChatIds.clear();
                await clock.sync();
                await launchActiveWalk({role: 'host', team});
                return team;
            } finally {
                busy = false;
            }
        },
        async joinAsGuest(team) {
            if (busy || state.phase !== 'idle') throw new Error('Es läuft bereits ein Koop-Vorgang.');
            if (!team || !HEX_ID.test(team.id || '')) throw new Error('Koop-Einladung ungültig.');
            busy = true;
            let joinedTeamOnServer = false;
            try {
                const net = assertLoggedIn();
                const game = window.Game;
                if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
                    throw new Error('Aktueller Spielstand kann keinem Koop-Team beitreten.');
                }
                if (isPlayerActuallyInCombat(game)) {
                    throw new Error('Im Kampf nicht möglich – bitte zuerst den Kampf beenden.');
                }
                // Verbliebenen Journal-/Bootmarker aus früheren Sitzungen vor Beitritt sauber klären.
                if (window.indexedDB && typeof window.indexedDB.open === 'function') {
                    const preStore = createGuestSlotJournalStore(window.indexedDB);
                    const preJournal = await preStore.read().catch(() => null);
                    if (preJournal?.marker && (['entering', 'active'].includes(preJournal.marker.phase) || preJournal.pending)) {
                        const clearedEntering = await clearUnacquiredEnteringJournal().catch(() => false);
                        if (!clearedEntering) {
                            await api.recoverIfNeeded().catch(() => {});
                        }
                    } else if (preJournal?.pending && !preJournal?.marker && !window.CoopSaveGuard?.isLocked()) {
                        await preStore.update(r => ({...r, pending: null})).catch(() => {});
                    }
                    await clearCompletedGuestJournalIfSafe();
                }
                if (window.Tutorial?.offen && typeof window.Tutorial.ausblenden === 'function') {
                    window.Tutorial.ausblenden();
                }
                if (game.saveTimer) {
                    clearTimeout(game.saveTimer);
                    game.saveTimer = null;
                }
                // Laufende Autosaves vor dem Wechsel abschließen, um überlappende Cloud-Saves zu vermeiden.
                if (typeof net.flushSavesForSlot === 'function') {
                    await Promise.resolve(net.flushSavesForSlot(game.state.saveSlot)).catch(() => {});
                }
                // Vor dem Cloud-Save in die Kartenansicht wechseln, damit der Digest
                // von `game.state` in `acquireLabSlot` exakt zu `saves/$uid/$slot` passt.
                if (game.state.view !== 'map') {
                    if (typeof window.UI?.switchView === 'function') {
                        await window.UI.switchView('map');
                    } else {
                        game.state.view = 'map';
                    }
                }
                if (window.Tutorial?.offen && typeof window.Tutorial.ausblenden === 'function') {
                    window.Tutorial.ausblenden();
                }
                if (game.saveTimer) {
                    clearTimeout(game.saveTimer);
                    game.saveTimer = null;
                }
                // Ab hier alle Spiel-Eingaben, `drawLoop` und Hintergrund-Autosaves einfrieren,
                // damit zwischen Cloud-Save-Abgleich und `acquireLabSlot` keine Abweichung entsteht.
                joinPrepActive = true;
                joinPrepAllowSave = false;
                activatePreJoinInputBlock();
                if (game.loopId && typeof cancelAnimationFrame === 'function') {
                    cancelAnimationFrame(game.loopId);
                    game.loopId = null;
                }
                game.state.view = 'map';
                game.state.inDialog = false;
                if (game.state.enemy) delete game.state.enemy;
                if (window.WorldWeather && typeof window.WorldWeather.ensureState === 'function') {
                    window.WorldWeather.ensureState(game.state);
                }
                if (window.Navigation && typeof window.Navigation.stand === 'function') {
                    window.Navigation.stand();
                }
                const saveAndFlush = async (forceDirty = true) => {
                    if (window.CoopReloadBarrier?.isBlocked?.() && !window.CoopSaveGuard?.isLocked?.()) {
                        throw new Error('Gast-Wiederherstellung erforderlich – bitte Spielstand neu laden.');
                    }
                    joinPrepAllowSave = true;
                    try {
                        if (forceDirty) game.isDirty = true;
                        if (typeof game.saveGame === 'function') game.saveGame(true);
                        if (typeof net.flushSavesForSlot === 'function') await net.flushSavesForSlot(game.state.saveSlot);
                    } finally {
                        joinPrepAllowSave = false;
                    }
                };
                try {
                    await saveAndFlush(true);
                } catch (err) {
                    if (/Überlappende Cloud-Saves/i.test(err?.message || '')) {
                        await saveAndFlush(true);
                    } else {
                        throw err;
                    }
                }
                if (typeof net.sendHeartbeat === 'function') Promise.resolve(net.sendHeartbeat()).catch(() => {});
                await clock.sync();
                if (net.db && typeof net.db.ref === 'function') {
                    const readCloudSave = async () => {
                        const snap = await net.db.ref(`saves/${net.myId}/${game.state.saveSlot}`).once('value');
                        return snap && typeof snap.val === 'function' ? snap.val() : null;
                    };
                    const normalizeHomeState = target => {
                        target.view = 'map';
                        target.inDialog = false;
                        if (target.enemy) delete target.enemy;
                        if (window.WorldWeather && typeof window.WorldWeather.ensureState === 'function') {
                            window.WorldWeather.ensureState(target);
                        }
                        if (window.Navigation && typeof window.Navigation.stand === 'function') {
                            window.Navigation.stand();
                        }
                    };
                    const applyCloudSave = cloudSave => {
                        const beforeJson = JSON.stringify(cloudSave);
                        game.state = JSON.parse(beforeJson);
                        normalizeHomeState(game.state);
                        game.isDirty = false;
                        return JSON.stringify(game.state) !== beforeJson;
                    };
                    const sameHomeCharacter = candidate => Boolean(
                        candidate &&
                        candidate.playerName === game.state.playerName &&
                        Number(candidate.worldSeed) === Number(game.state.worldSeed)
                    );
                    const describeDiffKeys = (localObj, remoteObj) => {
                        if (!localObj || !remoteObj) return ['missing-snapshot'];
                        const keys = new Set([...Object.keys(localObj), ...Object.keys(remoteObj)]);
                        const changed = [];
                        for (const k of keys) {
                            if (JSON.stringify(localObj[k]) !== JSON.stringify(remoteObj[k])) changed.push(k);
                        }
                        return changed.slice(0, 8);
                    };
                    const syncFromCloud = async () => {
                        const cloudSave = await readCloudSave();
                        if (!sameHomeCharacter(cloudSave)) return null;
                        const changed = applyCloudSave(cloudSave);
                        if (changed) {
                            await saveAndFlush(true);
                            const resavedCloud = await readCloudSave();
                            if (sameHomeCharacter(resavedCloud)) {
                                applyCloudSave(resavedCloud);
                                return resavedCloud;
                            }
                            return null;
                        }
                        return cloudSave;
                    };
                    await syncFromCloud();
                    sanitizeWorldDataForCoop(game);
                    // Preflight-Abgleich VOR `join`, damit ein abweichender Save-Stand nie
                    // den Gastgeber unnötig in einen fehlschlagenden Beitritt zieht.
                    const verifyMatch = async () => {
                        const localObj = JSON.parse(JSON.stringify(captureHome(game.state)));
                        const localDigest = await fingerprintSlotSnapshotWeb(localObj);
                        const latestRemote = await readCloudSave();
                        const remoteObj = latestRemote ? JSON.parse(JSON.stringify(latestRemote)) : null;
                        const remoteDigest = remoteObj
                            ? await fingerprintSlotSnapshotWeb(remoteObj)
                            : null;
                        return {
                            matched: Boolean(remoteDigest && remoteDigest === localDigest),
                            latestRemote,
                            diffKeys: remoteDigest && remoteDigest !== localDigest ? describeDiffKeys(localObj, remoteObj) : [],
                        };
                    };
                    const firstCheck = await verifyMatch().catch(() => ({matched: false, latestRemote: null, diffKeys: []}));
                    if (!firstCheck.matched) {
                        await saveAndFlush(true);
                        await syncFromCloud();
                        sanitizeWorldDataForCoop(game);
                        const secondCheck = await verifyMatch();
                        if (!secondCheck.matched) {
                            if (secondCheck.diffKeys?.length) {
                                console.warn('[CoopSession] Cloud-Save-Abweichung Felder:', secondCheck.diffKeys.join(', '));
                            }
                            throw new Error('Heimatstand weicht vom Cloud-Save ab.');
                        }
                    }
                } else {
                    sanitizeWorldDataForCoop(game);
                }

                const http = createHttp({commitAsRelease: true});
                await http.send({
                    operationId: randomHex(),
                    action: 'join',
                    input: {id: team.id, slot: game.state.saveSlot, name: game.state.playerName},
                });
                joinedTeamOnServer = true;
                seenChatIds.clear();
                const refreshed = (await http.findMyTeam())?.team || {...team, state: 'active'};
                await launchActiveWalk({role: 'guest', team: refreshed});
                return refreshed;
            } catch (err) {
                if (joinedTeamOnServer) {
                    busy = false;
                    await api.leave({teamId: team.id}).catch(() => {});
                    busy = true;
                }
                const msg = err?.message || 'Koop-Beitritt fehlgeschlagen.';
                window.UI?.log?.(msg, 'text-red-400');
                if (window.Game?.state?.view !== 'friends') {
                    if (typeof window.PipDialog?.confirm === 'function') {
                        Promise.resolve(window.PipDialog.confirm({
                            titel: 'KOOP-BEITRITT FEHLGESCHLAGEN',
                            text: msg,
                            bestaetigen: '🐞 BUG SENDEN',
                            abbrechen: 'SCHLIESSEN'
                        })).then(sendBug => {
                            if (sendBug && typeof window.UI?.openQuickBugReport === 'function') {
                                window.UI.openQuickBugReport('coop-error', msg);
                            }
                        }).catch(() => {});
                    } else if (typeof (window.PipDialog?.alert || window.PipDialog?.info) === 'function') {
                        const showAlert = window.PipDialog?.alert || window.PipDialog?.info;
                        Promise.resolve(showAlert({titel: 'KOOP-BEITRITT FEHLGESCHLAGEN', text: msg})).catch(() => {});
                    }
                }
                throw err;
            } finally {
                joinPrepActive = false;
                joinPrepAllowSave = false;
                releasePreJoinInputBlock();
                busy = false;
                if (window.Game?.state?.view === 'map' && !window.Game.loopId && typeof window.Game.loop === 'function' && !window.CoopInputGuard?.isLocked?.()) {
                    window.Game.loop();
                }
            }
        },
        async sendChat(text) {
            if (!state.teamId || !['waiting-guest', 'active', 'combat'].includes(state.phase)) {
                throw new Error('Koop-Funk nur im Koop-Team verfügbar.');
            }
            const http = activeRuntime?.http || createHttp({commitAsRelease: true});
            const msg = await http.sendChat({teamId: state.teamId, text});
            seenChatIds.add(msg.id);
            state.chat = [...(Array.isArray(state.chat) ? state.chat : []), msg].slice(-40);
            notifyUi();
            return msg;
        },
        async startCombat() {
            if (state.phase !== 'active' || state.role !== 'host') return;
            return openSharedCombat({existing: false});
        },
        async startDungeon(type = 'market') {
            if (state.phase !== 'active' || state.role !== 'host' || !activeRuntime?.http?.startDungeon) {
                throw new Error('Koop-Dungeon nur als aktiver Gastgeber möglich.');
            }
            const dun = await activeRuntime.http.startDungeon(state.teamId, type);
            state.dungeon = dun;
            notifyUi();
            window.UI?.log?.(`🏰 KOOP-DUNGEON GESTARTET (${type}) — EBENE 1/3!`, 'text-yellow-300 font-bold');
            return dun;
        },
        async openTrade() {
            if (state.phase !== 'active' || !activeRuntime?.http?.openTrade) {
                throw new Error('Handel nur im aktiven Koop-Team möglich.');
            }
            const tr = await activeRuntime.http.openTrade(state.teamId);
            state.trade = tr;
            notifyUi();
            return tr;
        },
        async offerTrade(offer) {
            if (state.phase !== 'active' || !state.trade?.id || !activeRuntime?.http?.offerTrade) return null;
            const tr = await activeRuntime.http.offerTrade(state.teamId, {tradeId: state.trade.id, ...offer});
            state.trade = tr;
            notifyUi();
            return tr;
        },
        async confirmTrade() {
            if (state.phase !== 'active' || !state.trade?.id || !activeRuntime?.http?.confirmTrade) return null;
            const tr = await activeRuntime.http.confirmTrade(state.teamId, state.trade.id);
            state.trade = tr;
            if (tr?.status === 'committed' && !appliedTradeIds.has(tr.id)) {
                await applyCommittedTrade(tr);
            }
            notifyUi();
            return tr;
        },
        async cancelTrade() {
            if (!state.trade?.id || !activeRuntime?.http?.cancelTrade) {
                state.trade = null;
                notifyUi();
                return null;
            }
            const tr = await activeRuntime.http.cancelTrade(state.teamId, state.trade.id);
            state.trade = tr;
            notifyUi();
            return tr;
        },
        async leave(explicitTeamIdOrOptions) {
            if (busy) return;
            busy = true;
            clearTimers();
            const opts = typeof explicitTeamIdOrOptions === 'string'
                ? {teamId: explicitTeamIdOrOptions}
                : (explicitTeamIdOrOptions || {});
            const prev = activeRuntime;
            let targetTeamId = state.teamId || opts.teamId || null;
            try {
                if (!targetTeamId && window.Network?.active) {
                    const found = await createHttp().findMyTeam().catch(() => null);
                    targetTeamId = found?.team?.id || null;
                }
                if (activeCombat) {
                    try { await settleActiveCombat(); } catch { /* ignore */ }
                    try { activeCombat?.stop?.(); } catch { /* ignore */ }
                    activeCombat = null;
                }
                if (prev) {
                    prev.walking = false;
                    try { prev.getSectorTravelUi?.()?.close?.(); } catch { /* ignore */ }
                    if (prev.walkRuntime && ['active', 'failed'].includes(prev.walkRuntime.getPhase())) {
                        try {
                            if (prev.walkRuntime.getPhase() === 'failed' && prev.role === 'guest') {
                                await prev.walkRuntime.recover();
                            } else {
                                await prev.walkRuntime.stop();
                            }
                        } catch {
                            if (prev.role === 'guest') {
                                try {
                                    if (prev.walkRuntime.getPhase() === 'failed') {
                                        await prev.walkRuntime.recover();
                                    } else if (prev.guestRuntime?.transition?.phase === 'failed') {
                                        await prev.guestRuntime.transition.recover();
                                    }
                                } catch { /* fallback below */ }
                            }
                        }
                    }
                    if (prev.role === 'guest' && window.CoopSaveGuard?.isLocked()) {
                        await api.recoverIfNeeded().catch(() => {});
                    }
                }
                if (targetTeamId && window.Network?.active) {
                    await createHttp({commitAsRelease: true}).send({
                        operationId: randomHex(),
                        action: 'leave',
                        input: {id: targetTeamId},
                    }).catch(() => {});
                }
            } finally {
                if (prev) {
                    prev.walking = false;
                    const canForce = prev.role === 'host' || !window.CoopSaveGuard?.isLocked();
                    releaseAllGuards({force: canForce});
                }
                activeRuntime = null;
                seenChatIds.clear();
                seenPingIds.clear();
                seenEventIds.clear();
                openedChestKeys.clear();
                document.querySelectorAll('[data-coop-combat-overlay="1"], #coop-trade-overlay').forEach(el => el.remove());
                normalizeStateAfterLeave();
                await clearCompletedGuestJournalIfSafe();
                state = {
                    phase: 'idle',
                    role: null,
                    teamId: null,
                    partnerUid: null,
                    partnerName: null,
                    until: null,
                    partnerPos: null,
                    partnerProfile: null,
                    partnerPing: null,
                    myPing: null,
                    pendingSector: null,
                    dungeon: null,
                    trade: null,
                    chat: [],
                    unreadChat: 0,
                    chatToast: null,
                    lastError: null,
                };
                busy = false;
                notifyUi();
                if (opts.reason) {
                    window.UI?.log?.(opts.reason, 'text-yellow-400');
                }
                if (typeof window.Game?.renderStaticMap === 'function') window.Game.renderStaticMap();
                if (typeof window.Game?.draw === 'function') window.Game.draw();
                if (typeof window.UI?.update === 'function') window.UI.update();
            }
        },
        async recoverIfNeeded() {
            if (recoveryPromise) return recoveryPromise;
            recoveryPromise = (async () => {
                const net = window.Network;
                const game = window.Game;
                if (!net?.active || !net.myId || !net.sessionId || !game?.state || !window.indexedDB) return null;
                const store = createGuestSlotJournalStore(window.indexedDB);
                const journalState = await store.read().catch(() => null);
                const marker = journalState?.marker;
                if (!marker || marker.account !== net.myId || marker.slot !== game.state.saveSlot) return null;

                state.phase = 'recovering';
                state.role = 'guest';
                notifyUi();
                const inputToken = !window.CoopInputGuard?.isLocked() ? window.CoopInputGuard?.lockEmergency?.() : null;
                const saveToken = !window.CoopSaveGuard?.isLocked() ? window.CoopSaveGuard?.lock?.() : null;
                let res = null;
                try {
                    const http = createHttp({commitAsRelease: true});
                    const rec = await createGuestSlotRecoveryRuntime({
                        window,
                        http,
                        locks: window.navigator?.locks,
                        reacquireReleased: false,
                    });
                    res = await rec.restore();
                    if (res?.status === 'home-locked') {
                        await rec.journal.beginRelease();
                        await rec.journal.retry();
                    }
                    state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, partnerProfile: null, partnerPing: null, myPing: null, pendingSector: null, chat: [], unreadChat: 0, chatToast: null, lastError: null};
                    window.UI?.log?.('Heimatspeicher nach Unterbrechung sicher wiederhergestellt.', 'text-green-400');
                } finally {
                    if (inputToken && window.CoopInputGuard?.isLocked()) {
                        try { window.CoopInputGuard.unlock(inputToken); } catch { /* ignore */ }
                    }
                    if (saveToken && window.CoopSaveGuard?.isLocked()) {
                        try { window.CoopSaveGuard.unlock(saveToken); } catch { /* ignore */ }
                    }
                    await clearCompletedGuestJournalIfSafe();
                    notifyUi();
                    if (typeof window.Game?.renderStaticMap === 'function') window.Game.renderStaticMap();
                    if (typeof window.Game?.draw === 'function') window.Game.draw();
                    if (typeof window.UI?.update === 'function') window.UI.update();
                }
                return res;
            })();
            try {
                return await recoveryPromise;
            } finally {
                recoveryPromise = null;
            }
        },
        async recoverFromCharSelect(saves) {
            if (recoveryPromise) return recoveryPromise;
            recoveryPromise = (async () => {
                const blocked = Boolean(window.CoopReloadBarrier?.isBlocked?.());
                const idb = window.indexedDB && typeof window.indexedDB.open === 'function' ? window.indexedDB : null;
                const store = idb ? createGuestSlotJournalStore(idb) : null;
                let journalState = null;
                if (store) {
                    try {
                        journalState = await store.read();
                    } catch (readErr) {
                        return {
                            status: 'manual-required',
                            reason: (readErr && readErr.message) || 'Slot-Journal konnte nicht gelesen werden — manuelle Freigabe erforderlich.',
                        };
                    }
                }
                const marker = journalState?.marker || null;

                if (!blocked && !marker) return {status: 'clean'};

                if (!marker) {
                    try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
                    return {status: 'recovered', reason: 'stale-fence'};
                }

                if (!journalState?.pending && ['released', 'aborted'].includes(marker.phase)) {
                    if (store) await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
                    try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
                    return {status: 'recovered', reason: 'completed-marker'};
                }

                const net = window.Network;
                const game = window.Game;
                if (!net?.active || !net.myId || !net.sessionId || marker.account !== net.myId) {
                    return {
                        status: 'manual-required',
                        slot: marker.slot,
                        account: marker.account,
                        reason: 'Unterbrochene Koop-Gastsitzung eines anderen Kontos oder vor Anmeldung.',
                    };
                }

                const slotSave = saves && Number.isInteger(marker.slot) ? saves[marker.slot] : null;
                if (!slotSave || slotSave.isGameOver || !game) {
                    return {
                        status: 'manual-required',
                        slot: marker.slot,
                        account: marker.account,
                        reason: 'Kein aktiver Spielstand für automatische Wiederherstellung gefunden.',
                    };
                }

                const prevState = game.state;
                const hadInputLock = Boolean(window.CoopInputGuard?.isLocked?.());
                const hadSaveLock = Boolean(window.CoopSaveGuard?.isLocked?.());
                const inputToken = !hadInputLock ? window.CoopInputGuard?.lockEmergency?.() : null;
                const saveToken = !hadSaveLock ? window.CoopSaveGuard?.lock?.() : null;
                try {
                    const tempState = JSON.parse(JSON.stringify(slotSave));
                    tempState.saveSlot = marker.slot;
                    if (!tempState.view) tempState.view = 'map';
                    game.state = tempState;
                    await clock.sync();
                    const http = createHttp({commitAsRelease: true});
                    const rec = await createGuestSlotRecoveryRuntime({
                        window,
                        http,
                        locks: window.navigator?.locks,
                        reacquireReleased: false,
                    });
                    const res = await rec.restore();
                    if (res?.status === 'home-locked') {
                        await rec.journal.beginRelease();
                        await rec.journal.retry();
                    }
                    let updatedSave = game.state ? JSON.parse(JSON.stringify(game.state)) : slotSave;
                    if (net.db && typeof net.db.ref === 'function') {
                        const cloudSnap = await net.db.ref(`saves/${net.myId}/${marker.slot}`).once('value').catch(() => null);
                        const cloudVal = cloudSnap && typeof cloudSnap.val === 'function' ? cloudSnap.val() : null;
                        if (cloudVal && typeof cloudVal === 'object') updatedSave = cloudVal;
                    }
                    if (store) await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
                    try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
                    return {status: 'recovered', slot: marker.slot, updatedSave};
                } catch (err) {
                    return {
                        status: 'manual-required',
                        slot: marker.slot,
                        account: marker.account,
                        reason: err?.message || 'Automatische Gast-Wiederherstellung fehlgeschlagen.',
                    };
                } finally {
                    game.state = prevState;
                    if (inputToken && window.CoopInputGuard?.isLocked?.()) {
                        try { window.CoopInputGuard.unlock(inputToken); } catch { /* ignore */ }
                    }
                    if (saveToken && window.CoopSaveGuard?.isLocked?.()) {
                        try { window.CoopSaveGuard.unlock(saveToken); } catch { /* ignore */ }
                    }
                }
            })();
            try {
                return await recoveryPromise;
            } finally {
                recoveryPromise = null;
            }
        },
        async forceClearCharSelectLock() {
            if (window.Game?.state || state.phase !== 'idle') {
                throw new Error('Manuelle Sperrfreigabe nur in der Charakterwahl möglich.');
            }
            if (window.indexedDB && typeof window.indexedDB.open === 'function') {
                const store = createGuestSlotJournalStore(window.indexedDB);
                await store.update(r => ({...r, marker: null, pending: null})).catch(() => {});
            }
            try { window.localStorage?.removeItem?.(BOOT_FENCE_KEY); } catch { /* ignore */ }
            return {status: 'cleared'};
        }
    };

    window.CoopSession = Object.freeze(api);
})();
