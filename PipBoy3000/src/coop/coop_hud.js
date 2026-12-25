// Ausgelagerte Koop-HUD- & Chat-Darstellung + Coop 2.0 Taktik-Pings & Synergie (aus coop_session.js)
import {COOP_PING_TYPES, COOP_SQUAD_ORDERS, getTeamSynergyBonus} from './coop_tactical.js';

export function formatChatTime(ts) {
    if (!Number.isFinite(ts) || ts <= 0) return '';
    try {
        const d = new Date(ts);
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    } catch {
        return '';
    }
}

export function renderCoopChatMessages(container, messages, myUid) {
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

export function renderCoopHud(sessionState, actions) {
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
    const synergy = getTeamSynergyBonus(window.Game?.state, pos ? { ...pos, sector: curSec } : null);
    const synTag = synergy.active ? ' · 🤝 SYNERGIE +10%' : '';
    const minLeft = Number.isFinite(sessionState.until)
        ? ` · ⏳${Math.max(1, Math.ceil((sessionState.until - Date.now()) / 60000))}m`
        : '';
    const statusLineText = (pos && Number.isInteger(pos.x) && Number.isInteger(pos.y)
        ? `${secLabel}PARTNER [${pos.x},${pos.y}]${dist}${synTag}`
        : (sessionState.phase === 'combat' ? `${secLabel}IM KAMPF` : `${secLabel}VERBUNDEN`)) + minLeft;

    const chatList = Array.isArray(sessionState.chat) ? sessionState.chat : [];
    const lastMsg = chatList.length ? chatList[chatList.length - 1] : null;
    const chatSig = `${chatList.length}:${lastMsg?.id || ''}:${lastMsg?.at || 0}`;
    const pp = sessionState.partnerProfile;
    const hasVitals = Boolean(['active', 'combat'].includes(sessionState.phase) && pp && Number.isFinite(pp.hp) && Number.isFinite(pp.maxHp) && pp.maxHp > 0);
    const dun = sessionState.dungeon;
    const term = dun?.terminal;
    const termHeldActive = Boolean(term && term.heldBy && Number(term.heldUntil) > Date.now());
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
        dun ? `${dun.status}:${dun.level}:${dun.type}:${term?.status || 'locked'}:${termHeldActive ? term.heldBy : ''}` : '',
        sessionState.trade?.status || '',
        hud.dataset.sectorOpen || '0',
        hud.dataset.dungeonOpen || '0',
        hud.dataset.pingOpen || '0',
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
        const dLabel = dNames[sessionState.dungeon.type] || sessionState.dungeon.type || 'Dungeon';
        const dunBox = document.createElement('div');
        dunBox.id = 'coop-dungeon-status-box';
        dunBox.className = 'border border-yellow-700/70 bg-black/60 px-2 py-1 space-y-1';
        const dunNotice = document.createElement('p');
        dunNotice.className = 'text-yellow-300 font-bold';
        dunNotice.textContent = `🏚️ KOOP-DUNGEON: ${dLabel.toUpperCase()} · EBENE ${sessionState.dungeon.level}/${sessionState.dungeon.maxLevel || 3}`;
        dunBox.appendChild(dunNotice);

        const dTerm = sessionState.dungeon.terminal || {status: 'locked'};
        const myUidNow = window.Network?.myId || '';
        const holdActive = Boolean(dTerm.heldBy && Number(dTerm.heldUntil) > Date.now());
        const termRow = document.createElement('div');
        termRow.id = 'coop-dungeon-terminal-bar';
        termRow.className = 'flex flex-wrap items-center gap-1.5 text-[10px] font-mono';
        if (dTerm.status === 'open') {
            const okSpan = document.createElement('span');
            okSpan.className = 'text-[#39ff14] font-bold';
            okSpan.textContent = '🔓 2-SPIELER-SCHLEUSE OFFEN · Boss-Schild deaktiviert & Tresor-Bonus aktiv!';
            termRow.appendChild(okSpan);
        } else if (holdActive && dTerm.heldBy !== myUidNow) {
            const info = document.createElement('span');
            info.className = 'text-cyan-300 font-bold';
            info.textContent = '⚡ PARTNER HÄLT FELD OFFEN!';
            termRow.appendChild(info);
            if (typeof actions.breachDungeonTerminal === 'function') {
                const breachBtn = document.createElement('button');
                breachBtn.id = 'coop-terminal-breach-btn';
                breachBtn.type = 'button';
                breachBtn.className = 'coop-btn-compact border-[#39ff14] text-[#39ff14] font-bold';
                breachBtn.textContent = '⚡ SCHLEUSE PASSIEREN';
                breachBtn.onclick = () => actions.breachDungeonTerminal();
                termRow.appendChild(breachBtn);
            }
        } else {
            if (holdActive && dTerm.heldBy === myUidNow) {
                const secs = Math.max(1, Math.ceil((Number(dTerm.heldUntil) - Date.now()) / 1000));
                const waitSpan = document.createElement('span');
                waitSpan.className = 'text-yellow-300';
                waitSpan.textContent = `⏳ DU HÄLTST TERMINAL (${secs}s) — PARTNER RÜCKT VOR!`;
                termRow.appendChild(waitSpan);
            } else {
                const lockSpan = document.createElement('span');
                lockSpan.className = 'text-amber-300';
                lockSpan.textContent = '🔒 2-SPIELER-TERMINAL:';
                termRow.appendChild(lockSpan);
            }
            if (typeof actions.holdDungeonTerminal === 'function') {
                const holdBtn = document.createElement('button');
                holdBtn.id = 'coop-terminal-hold-btn';
                holdBtn.type = 'button';
                holdBtn.className = 'coop-btn-compact border-cyan-500 text-cyan-300';
                holdBtn.textContent = holdActive ? '🔌 WEITER HALTEN' : '🔌 TERMINAL HALTEN';
                holdBtn.onclick = () => actions.holdDungeonTerminal();
                termRow.appendChild(holdBtn);
            }
        }
        dunBox.appendChild(termRow);
        panel.appendChild(dunBox);
    }

    if (sessionState.trade && sessionState.trade.status === 'pending') {
        const tradeNotice = document.createElement('p');
        tradeNotice.className = 'text-cyan-300';
        tradeNotice.textContent = '🤝 HANDEL OFFEN';
        panel.appendChild(tradeNotice);
    }

    if (sessionState.lastError) {
        const err = document.createElement('p');
        err.className = 'text-red-400 break-words';
        err.textContent = sessionState.lastError;
        panel.appendChild(err);
    }

    const row = document.createElement('div');
    row.className = 'flex flex-wrap gap-1.5';

    if (sessionState.phase === 'active') {
        if (typeof actions.startCombat === 'function') {
            const fightBtn = document.createElement('button');
            fightBtn.type = 'button';
            fightBtn.className = 'coop-btn-compact border-yellow-500 text-yellow-300';
            fightBtn.textContent = 'KAMPF';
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
            pingBtn.textContent = hud.dataset.pingOpen === '1' ? '📍 PING ▾' : '📍 PING ▸';
            pingBtn.onclick = () => {
                hud.dataset.pingOpen = hud.dataset.pingOpen === '1' ? '0' : '1';
                renderCoopHud(sessionState, actions);
            };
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

    // Coop 2.0: Trupp-Mission & Taktik-Ping-/Befehls-Leiste
    if (sessionState.phase === 'active' && sessionState.squadChallenge) {
        const sc = sessionState.squadChallenge;
        const scRow = document.createElement('div');
        scRow.id = 'coop-squad-challenge-row';
        scRow.className = 'text-[10px] font-mono px-1.5 py-0.5 rounded border border-emerald-700/70 bg-emerald-950/30 flex items-center justify-between gap-2';
        const scLabel = document.createElement('span');
        scLabel.className = sc.completed ? 'text-[#39ff14] font-bold' : 'text-emerald-200';
        scLabel.textContent = sc.completed
            ? `✅ ${sc.title} (${sc.max}/${sc.max}) · +${sc.xp} XP / +${sc.caps} KK`
            : `🎯 TRUPP-MISSION: ${sc.title} (${sc.progress || 0}/${sc.max}) — ${sc.desc}`;
        scRow.appendChild(scLabel);
        panel.appendChild(scRow);
    }

    if (sessionState.phase === 'active' && hud.dataset.pingOpen === '1' && typeof actions.sendPing === 'function') {
        const pingBar = document.createElement('div');
        pingBar.id = 'coop-tactical-ping-bar';
        pingBar.className = 'flex flex-wrap gap-1 pt-1 border-t border-cyan-900/70';
        for (const preset of Object.values(COOP_PING_TYPES)) {
            const pBtn = document.createElement('button');
            pBtn.type = 'button';
            pBtn.dataset.pingKind = preset.kind;
            pBtn.className = 'coop-btn-compact border-cyan-700 text-cyan-200';
            pBtn.textContent = `${preset.icon} ${preset.label}`;
            pBtn.onclick = () => {
                hud.dataset.pingOpen = '0';
                actions.sendPing(preset.kind);
            };
            pingBar.appendChild(pBtn);
        }
        if (typeof actions.sendSquadOrder === 'function') {
            for (const ord of Object.values(COOP_SQUAD_ORDERS)) {
                const oBtn = document.createElement('button');
                oBtn.type = 'button';
                oBtn.dataset.orderKind = ord.kind;
                oBtn.className = 'coop-btn-compact border-amber-700 text-amber-200';
                oBtn.textContent = `${ord.icon} ${ord.label}`;
                oBtn.onclick = () => {
                    hud.dataset.pingOpen = '0';
                    actions.sendSquadOrder(ord.kind);
                };
                pingBar.appendChild(oBtn);
            }
        }
        panel.appendChild(pingBar);
    }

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

export function renderCoopTradeOverlay(state, actions) {
    const existing = document.getElementById('coop-trade-overlay');
    const tr = state?.trade;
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

    const curView = window.Game?.state?.view;
    const isCampTrade = curView === 'camp';
    const isCityTrade = curView === 'city' || Boolean(window.Game?.state?.inCityHub);
    const title = document.createElement('h3');
    title.className = 'text-lg font-bold text-cyan-300 border-b border-cyan-800 pb-1';
    title.textContent = isCampTrade
        ? `🔥 LAGERFEUER-HANDEL MIT ${state.partnerName || 'PARTNER'}`
        : (isCityTrade
            ? `🏙️ STADT-HANDEL MIT ${state.partnerName || 'PARTNER'}`
            : `🤝 SPIELER-HANDEL MIT ${state.partnerName || 'PARTNER'}`);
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

    const qtyWrap = document.createElement('div');
    qtyWrap.className = 'flex items-center gap-2 text-[11px]';
    const qtyLbl = document.createElement('span');
    qtyLbl.className = 'text-green-400';
    qtyLbl.textContent = 'Menge:';
    const qtyInp = document.createElement('input');
    qtyInp.id = 'coop-trade-item-count';
    qtyInp.type = 'number';
    qtyInp.min = '1';
    qtyInp.max = '100';
    qtyInp.value = String(Math.max(1, Number(myOffer.item?.count) || 1));
    qtyInp.disabled = Boolean(myOffer.confirmed);
    qtyInp.className = 'w-20 bg-black border border-green-600 text-green-200 px-2 py-0.5 disabled:opacity-60';
    qtyWrap.append(qtyLbl, qtyInp);
    myCol.appendChild(qtyWrap);

    const sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.disabled = Boolean(myOffer.confirmed);
    sendBtn.className = 'action-button w-full text-xs py-1';
    sendBtn.textContent = myOffer.confirmed ? 'ANGEBOT GESPERRT' : 'ANGEBOT SETZEN';
    sendBtn.onclick = () => {
        const capsVal = Math.max(0, Math.min(Number(window.Game?.state?.caps) || 0, Math.floor(Number(capsInp.value) || 0)));
        const selIdx = itemSel.value === '' ? -1 : Number(itemSel.value);
        const selItem = selIdx >= 0 ? inv[selIdx] : null;
        const maxQty = selItem ? Math.max(1, Math.min(100, Number(selItem.count) || 1)) : 1;
        const itemCount = Math.max(1, Math.min(maxQty, Math.floor(Number(qtyInp.value) || 1)));
        const itemPayload = selItem ? {
            id: selItem.id,
            count: itemCount,
            name: selItem.props?.name || selItem.name || items[selItem.id]?.name || selItem.id,
            props: selItem.props || null,
            mods: selItem.mods || null,
        } : null;
        actions?.offerTrade?.({caps: capsVal, item: itemPayload});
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
    okBtn.onclick = () => actions?.confirmTrade?.();
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'action-button text-xs border-red-600 text-red-400 px-3 py-1.5';
    cancelBtn.textContent = 'ABBRECHEN';
    cancelBtn.onclick = () => actions?.cancelTrade?.();
    foot.appendChild(okBtn);
    foot.appendChild(cancelBtn);
    box.appendChild(foot);
}
