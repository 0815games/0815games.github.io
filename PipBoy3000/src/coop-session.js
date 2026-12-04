// Produktive Client-Koordination für das Zweiertrupp-Coop-System.
// Verbindet UI (Freunde, Karte, Sektorwechsel, Gemeinsamer Kampf) mit den
// abgesicherten Multiplayer-Modulen über `/api/coop/team`.
import {createTeamHttpClient} from './multiplayer/team-http-client.mjs';
import {createGuestSlotGameRuntime, createGuestSlotRecoveryRuntime} from './multiplayer/guest-slot-game-runtime.mjs';
import {createGuestSlotJournalStore} from './multiplayer/guest-slot-journal.mjs';
import {createTeamWorldRuntime} from './multiplayer/team-world-runtime.mjs';
import {createTeamWalkRuntime} from './multiplayer/team-walk-runtime.mjs';
import {createTeamWalkOnly} from './multiplayer/team-walk-only.mjs';
import {createTeamWalkInput, createWalkJoystickStopper} from './multiplayer/team-walk-input.mjs';
import {createAuthorityPositionClient} from './multiplayer/team-authority-position-client.mjs';
import {createTeamPositionTracker} from './multiplayer/team-position-client.mjs';
import {createAuthoritySectorClient} from './multiplayer/team-authority-sector-client.mjs';
import {createTeamSectorTravelClient} from './multiplayer/team-sector-travel-client.mjs';
import {createTeamSectorReadyClient} from './multiplayer/team-sector-ready-client.mjs';
import {createTeamSectorTargetClient} from './multiplayer/team-sector-target-client.mjs';
import {createTeamSectorGameAdapter, prepareTeamTargetSector} from './multiplayer/team-sector-game-adapter.mjs';
import {createTeamSectorHandoff} from './multiplayer/team-sector-handoff.mjs';
import {createSharedCombatGameRuntime} from './multiplayer/shared-combat-game-runtime.mjs';
import {createCombatLootPolicy} from './multiplayer/shared-combat-loot.mjs';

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
    const monotonic = () => {
        const next = Date.now() + offsetMs;
        if (next > lastNow) lastNow = next;
        return lastNow;
    };
    return {
        async sync() {
            if (!window.Network?.db) return monotonic();
            try {
                const snap = await window.Network.db.ref('.info/serverTimeOffset').once('value');
                const val = snap.val();
                if (Number.isFinite(val)) offsetMs = val;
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

function renderCoopHud(sessionState, actions) {
    let hud = document.getElementById('coop-hud');
    if (!sessionState || !['waiting-guest', 'joining', 'active', 'combat', 'error', 'recovering'].includes(sessionState.phase)) {
        if (hud) hud.remove();
        return;
    }
    if (!hud) {
        hud = document.createElement('section');
        hud.id = 'coop-hud';
        hud.dataset.coopInteractive = '1';
        hud.className = 'fixed top-14 left-2 right-2 md:left-auto md:right-4 md:max-w-md z-[3500] bg-black/95 border-2 border-green-500 p-2 font-mono text-xs text-green-300 shadow-lg flex flex-col gap-2';
        document.body.appendChild(hud);
    }
    hud.replaceChildren();

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between gap-2';
    const title = document.createElement('strong');
    title.className = 'text-yellow-400';
    const roleLabel = sessionState.role === 'host' ? 'GASTGEBER' : 'GAST';
    const partnerLabel = sessionState.partnerName || 'Partner';
    title.textContent = sessionState.phase === 'waiting-guest'
        ? `TRUPP WARTET AUF ${partnerLabel.toUpperCase()} …`
        : sessionState.phase === 'joining'
            ? `VERBINDE MIT ${partnerLabel.toUpperCase()} …`
            : sessionState.phase === 'recovering'
                ? 'HEIMATSPEICHER WIRD WIEDERHERGESTELLT …'
                : `KOOP (${roleLabel}) · ${partnerLabel}`;
    header.appendChild(title);

    const statusBadge = document.createElement('span');
    statusBadge.className = 'text-green-400';
    const pos = sessionState.partnerPos;
    statusBadge.textContent = pos && Number.isInteger(pos.x) && Number.isInteger(pos.y)
        ? `PARTNER [${pos.x},${pos.y}]`
        : (sessionState.phase === 'combat' ? 'IM KAMPF' : 'BEREIT');
    header.appendChild(statusBadge);
    hud.appendChild(header);

    if (sessionState.lastError) {
        const err = document.createElement('p');
        err.className = 'text-red-400';
        err.textContent = sessionState.lastError;
        hud.appendChild(err);
    }

    const row = document.createElement('div');
    row.className = 'flex flex-wrap gap-2 items-center';

    if (sessionState.phase === 'active') {
        if (sessionState.role === 'host') {
            const fightBtn = document.createElement('button');
            fightBtn.type = 'button';
            fightBtn.className = 'action-button text-xs border-yellow-500 text-yellow-300';
            fightBtn.textContent = 'GEMEINSAMER KAMPF';
            fightBtn.onclick = () => actions.startCombat();
            row.appendChild(fightBtn);
        }
        if (window.Game?.state?.view !== 'map') {
            const mapBtn = document.createElement('button');
            mapBtn.type = 'button';
            mapBtn.className = 'action-button text-xs';
            mapBtn.textContent = 'KARTE';
            mapBtn.onclick = () => window.UI?.switchView?.('map');
            row.appendChild(mapBtn);
        }
    }

    if (sessionState.phase === 'error' && sessionState.role === 'guest') {
        const recBtn = document.createElement('button');
        recBtn.type = 'button';
        recBtn.className = 'action-button text-xs border-yellow-400 text-yellow-300';
        recBtn.textContent = 'HEIMAT WIEDERHERSTELLEN';
        recBtn.onclick = () => actions.recover();
        row.appendChild(recBtn);
    }

    const leaveBtn = document.createElement('button');
    leaveBtn.type = 'button';
    leaveBtn.className = 'action-button text-xs border-red-500 text-red-400';
    leaveBtn.textContent = sessionState.phase === 'waiting-guest' ? 'TRUPP ABBRECHEN' : 'TRUPP VERLASSEN';
    leaveBtn.onclick = () => actions.leave();
    row.appendChild(leaveBtn);

    hud.appendChild(row);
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
        lastError: null,
    };

    let activeRuntime = null;
    let waitTimer = null;
    let combatPollTimer = null;
    let sectorPollTimer = null;
    let activeCombat = null;
    let recoveryPromise = null;
    let busy = false;

    const notifyUi = () => {
        renderCoopHud(state, {
            startCombat: () => api.startCombat().catch(err => {
                state.lastError = err?.message || 'Kampfstart fehlgeschlagen.';
                notifyUi();
            }),
            leave: () => api.leave().catch(err => {
                state.lastError = err?.message || 'Verlassen fehlgeschlagen.';
                notifyUi();
            }),
            recover: () => api.recoverIfNeeded().catch(err => {
                state.lastError = err?.message || 'Wiederherstellung fehlgeschlagen.';
                notifyUi();
            }),
        });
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
        const http = createTeamHttpClient({
            network: net,
            identity: {
                check() {
                    if (!net.active || !net.myId || !net.sessionId || net.auth?.currentUser?.uid !== net.myId) {
                        throw new Error('Sitzung geändert.');
                    }
                }
            }
        });
        if (!commitAsRelease) return http;
        return Object.freeze({
            ...http,
            releaseLabSlot: http.commitLabSlot,
        });
    };

    const clearTimers = () => {
        if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
        if (combatPollTimer) { clearInterval(combatPollTimer); combatPollTimer = null; }
        if (sectorPollTimer) { clearInterval(sectorPollTimer); sectorPollTimer = null; }
    };

    const releaseAllGuards = () => {
        if (activeRuntime?.hostSaveToken && window.CoopSaveGuard?.isLocked()) {
            try { window.CoopSaveGuard.unlock(activeRuntime.hostSaveToken); } catch { /* ignore */ }
        }
        if (activeRuntime?.walkInput) {
            try { activeRuntime.walkInput.release(); } catch { /* ignore */ }
        }
        if (activeRuntime?.actionProof && window.CoopWalkActionGuard?.isBlocked()) {
            try { window.CoopWalkActionGuard.release(activeRuntime.actionProof); } catch { /* ignore */ }
        }
    };

    const ensureHostSectorInCache = () => {
        const game = window.Game;
        if (!game?.state?.sector || !Array.isArray(game.state.currentMap)) return;
        const key = `${game.state.sector.x},${game.state.sector.y}`;
        if (!game.worldData) game.worldData = {};
        if (!game.worldData[key] || !Array.isArray(game.worldData[key].layout)) {
            const biome = window.WorldGen?.getSectorBiome?.(game.state.sector.x, game.state.sector.y) || 'wasteland';
            game.worldData[key] = {layout: JSON.parse(JSON.stringify(game.state.currentMap)), biome};
        }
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
        if (game.state.view !== 'map') {
            await window.UI.switchView('map');
        }
        if (typeof window.UI?.stopJoystick === 'function') window.UI.stopJoystick();
        if (typeof window.Network?.sendHeartbeat === 'function') await window.Network.sendHeartbeat();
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

        const sectorClient = createAuthoritySectorClient({
            teamId,
            until,
            getState: () => game.state,
            getWorldData: () => game.worldData,
            isCurrent,
            nextSequence: http.reservePosition,
            publishSector: http.publishSector,
            readSector: http.readSector,
            clock: () => clock.now(),
        });

        const travelClient = createTeamSectorTravelClient({
            network: net,
            getState: () => game.state,
            other: partnerUid,
            host: hostUid,
            until,
            isProtected,
            serverNow: () => clock.sync(),
        });
        const readyClient = createTeamSectorReadyClient({network: net, getState: () => game.state, other: partnerUid});
        const targetClient = createTeamSectorTargetClient({
            network: net,
            getState: () => game.state,
            other: partnerUid,
            host: hostUid,
            until,
            travel: travelClient,
            isProtected,
            serverNow: () => clock.sync(),
        });

        const redraw = () => {
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof game.draw === 'function') game.draw();
            if (typeof window.UI?.update === 'function') window.UI.update();
        };

        const runSectorHandoff = async (proposal) => {
            if (sectorChangeBusy || state.phase !== 'active') return;
            sectorChangeBusy = true;
            try {
                const adapter = createTeamSectorGameAdapter({game, isProtected, isCurrent, redraw});
                const handoff = createTeamSectorHandoff({
                    travel: travelClient,
                    ready: readyClient,
                    isProtected,
                    isCurrent,
                    prepareTarget: async prop => {
                        if (role === 'host') {
                            const prepared = prepareTeamTargetSector({
                                game,
                                worldGen: window.WorldGen,
                                proposal: prop,
                                isProtected,
                                isCurrent,
                            });
                            await targetClient.publish(prop, prepared);
                            return prepared;
                        }
                        return targetClient.load(prop);
                    },
                    fingerprint: async target => `${target.sector.x},${target.sector.y}:${target.seed}`,
                    installTarget: async (prop, target) => {
                        adapter.install(prop, target);
                        if (role === 'host') await sectorClient.publish(until, teamId);
                    },
                    getTarget: () => adapter.getInstalled(),
                });
                await handoff.run(proposal);
                window.UI?.log?.(`Trupp wechselte in Sektor [${game.state.sector.x},${game.state.sector.y}].`, 'text-blue-400');
            } catch (err) {
                state.lastError = err?.message || 'Sektorwechsel abgebrochen.';
            } finally {
                sectorChangeBusy = false;
                notifyUi();
            }
        };

        const proposeBoundary = ({dx, dy, sectorX, sectorY}) => {
            if (role !== 'host' || sectorChangeBusy || state.phase !== 'active') return;
            const toX = sectorX + dx;
            const toY = sectorY + dy;
            if (toX < 0 || toX >= game.WORLD_W || toY < 0 || toY >= game.WORLD_H) {
                window.UI?.log?.('Ende der Welt.', 'text-red-500');
                return;
            }
            sectorChangeBusy = true;
            Promise.resolve().then(async () => {
                const proposal = await travelClient.propose(dx, dy);
                window.UI?.log?.('Sektorwechsel vorgeschlagen – warte auf Zustimmung des Partners …', 'text-yellow-400');
                for (let i = 0; i < 20; i++) {
                    if (state.phase !== 'active') break;
                    const latest = await travelClient.read();
                    if (latest?.id === proposal.id && latest.status === 'accepted') {
                        sectorChangeBusy = false;
                        await runSectorHandoff(latest);
                        return;
                    }
                    if (latest?.id === proposal.id && latest.status === 'declined') {
                        window.UI?.log?.('Partner hat den Sektorwechsel abgelehnt – ihr bleibt hier.', 'text-yellow-400');
                        break;
                    }
                    await new Promise(r => setTimeout(r, 1000));
                }
            }).catch(err => {
                window.UI?.log?.(err?.message || 'Sektorwechsel fehlgeschlagen.', 'text-red-400');
            }).finally(() => {
                sectorChangeBusy = false;
            });
        };

        let initialSectorLoaded = false;
        const loadInitialOrFreshSector = async (limit, group) => {
            if (initialSectorLoaded) return sectorClient.load(limit, group);
            let lastErr = null;
            for (let attempt = 0; attempt < 15; attempt++) {
                if (!isCurrent()) break;
                try {
                    const loaded = await sectorClient.load(limit, group);
                    initialSectorLoaded = true;
                    return loaded;
                } catch (err) {
                    lastErr = err;
                    if (attempt < 14 && /Sektorstand|verfügbar|fehlt|404/i.test(err?.message || '')) {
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
            publishSector: sectorClient.publish,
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
                redraw();
            },
            clearPositions: () => {
                state.partnerPos = null;
                redraw();
            },
            intervalMs: 2500,
        });

        walkRuntime = createTeamWalkRuntime({
            runtime: worldRuntime,
            makeWalker: () => createTeamWalkOnly({
                game,
                isCurrent,
                isInputLocked: () => state.phase === 'combat',
                onMove: ({x, y, sectorX, sectorY}) => {
                    if (typeof game.draw === 'function') game.draw();
                    if (tracker) state.partnerPos = tracker.getVisible();
                    if (role === 'host' && state.phase === 'active' && !activeCombat && Math.random() < 0.04) {
                        const tile = game.state?.currentMap?.[y]?.[x];
                        if (tile && !['=', '+', 'V', 'C'].includes(tile)) {
                            Promise.resolve().then(() => api.startCombat()).catch(() => {});
                        }
                    }
                    if (tracker && sectorX === game.state?.sector?.x && sectorY === game.state?.sector?.y) {
                        worldRuntime.pulse().catch(() => {});
                    }
                },
                onBoundary: proposeBoundary,
            })
        });

        actionProof = window.CoopWalkActionGuard.acquire({
            canRelease: () => !activeRuntime?.walking && !window.CoopInputGuard.isLocked() && !window.CoopSaveGuard.isLocked()
        });

        let sectorTravelUi = null;
        let lastTapAt = 0;
        const interactiveSectorUI = {
            handleInput(e) {
                if (sectorTravelUi && typeof sectorTravelUi.handleInput === 'function' && sectorTravelUi.handleInput(e) === true) {
                    return true;
                }
                if (!e) return false;
                const isTap = e.type === 'click' || (e.type === 'pointerdown' && e.pointerType === 'touch');
                if (!isTap) return false;
                const target = e.target;
                const btn = target && typeof target.closest === 'function' ? target.closest('button') : null;
                if (!btn || btn.disabled || !btn.closest('[data-coop-interactive]')) return false;
                const t = Date.now();
                if (e.type === 'click' && t - lastTapAt < 120) return true;
                if (e.type === 'pointerdown') lastTapAt = t;
                if (typeof btn.onclick === 'function') {
                    btn.onclick(e);
                    return true;
                }
                return false;
            }
        };

        walkInput = createTeamWalkInput({
            window,
            run: walkRuntime,
            stopExistingInput: createWalkJoystickStopper(window.UI),
            sectorUI: interactiveSectorUI,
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
        } catch (err) {
            state.lastError = err?.message || 'Truppstart fehlgeschlagen.';
            state.phase = 'error';
            activeRuntime.walking = false;
            if (role === 'host') {
                try { await walkRuntime.stop(); } catch { /* ignore */ }
                releaseAllGuards();
                await http.send({operationId: randomHex(), action: 'leave', input: {id: teamId}}).catch(() => {});
                state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: err?.message || 'Truppstart fehlgeschlagen.'};
                activeRuntime = null;
            }
            notifyUi();
            throw err;
        }
    }

    function startBackgroundLoops({role, teamId, isCurrent, http, travelClient, runSectorHandoff}) {
        clearTimers();
        const game = window.Game;

        let consentOpen = false;
        if (role === 'guest') {
            sectorPollTimer = setInterval(async () => {
                if (state.phase !== 'active' || consentOpen) return;
                try {
                    const proposal = await travelClient.read();
                    if (!proposal || proposal.status !== 'pending') return;
                    if (typeof window.CoopSectorTravelUI?.open !== 'function') return;
                    consentOpen = true;
                    const travelUi = window.CoopSectorTravelUI.open({
                        travel: {
                            read: () => travelClient.read(),
                            request: (toX, toY) => travelClient.propose(toX - game.state.sector.x, toY - game.state.sector.y),
                            respond: (p, decision) => travelClient.respond(p.id, decision),
                        },
                        getState: () => game.state,
                        isCurrent: () => state.phase === 'active' && isCurrent(),
                        uid: window.Network.myId,
                        pollIntervalMs: 1000,
                    });
                    activeRuntime?.setSectorTravelUi?.(travelUi);
                    try {
                        for (let i = 0; i < 30 && state.phase === 'active'; i++) {
                            const latest = await travelClient.read().catch(() => null);
                            if (!latest || latest.id !== proposal.id || latest.status !== 'pending') {
                                if (latest?.id === proposal.id && latest.status === 'accepted') {
                                    await runSectorHandoff(latest);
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
            }, 2000);
        }

        let checkingCombat = false;
        combatPollTimer = setInterval(async () => {
            if (!['active', 'combat'].includes(state.phase) || checkingCombat) return;
            checkingCombat = true;
            try {
                if (activeRuntime?.getTracker?.()) {
                    const vis = activeRuntime.getTracker().getVisible();
                    if (!sameJson(vis, state.partnerPos)) {
                        state.partnerPos = vis;
                        if (typeof game.draw === 'function') game.draw();
                        notifyUi();
                    }
                }
                const battle = await http.readLabCombat(teamId).catch(() => null);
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
                    state.lastError = 'Kampf verloren – bitte Trupp verlassen.';
                    notifyUi();
                }
            } catch { /* ignore poll errors */ }
            finally { checkingCombat = false; }
        }, 1000);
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
        notifyUi();
        return res;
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
        move(dx, dy) {
            if (!api.isWalking() || !activeRuntime?.walkRuntime) return false;
            try {
                return activeRuntime.walkRuntime.move(dx, dy);
            } catch (err) {
                state.lastError = err?.message || 'Laufbewegung blockiert.';
                notifyUi();
                return false;
            }
        },
        async findMyTeam() {
            try {
                assertLoggedIn();
                const res = await createHttp().findMyTeam();
                return res?.team || null;
            } catch {
                return null;
            }
        },
        async startAsHost(guestUid, guestName) {
            if (busy || state.phase !== 'idle') throw new Error('Es läuft bereits ein Truppvorgang.');
            busy = true;
            try {
                const net = assertLoggedIn();
                const game = window.Game;
                if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
                    throw new Error('Aktueller Spielstand kann keinen Trupp starten.');
                }
                if (typeof net.flushSavesForSlot === 'function') await net.flushSavesForSlot(game.state.saveSlot);
                if (typeof net.sendHeartbeat === 'function') await net.sendHeartbeat();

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
                state = {
                    phase: 'waiting-guest',
                    role: 'host',
                    teamId: created.id,
                    partnerUid: guestUid,
                    partnerName: guestName || 'Freund',
                    until: Date.now() + 90000,
                    partnerPos: null,
                    lastError: null,
                };
                notifyUi();

                waitTimer = setInterval(async () => {
                    if (state.phase !== 'waiting-guest') { clearInterval(waitTimer); waitTimer = null; return; }
                    try {
                        const res = await http.findMyTeam();
                        const team = res?.team;
                        if (!team || team.id !== created.id) {
                            clearInterval(waitTimer); waitTimer = null;
                            state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: null};
                            notifyUi();
                            return;
                        }
                        if (team.state === 'active') {
                            clearInterval(waitTimer); waitTimer = null;
                            await launchActiveWalk({role: 'host', team});
                        }
                    } catch { /* retry next poll */ }
                }, 600);
                return created;
            } finally {
                busy = false;
            }
        },
        async joinAsGuest(team) {
            if (busy || state.phase !== 'idle') throw new Error('Es läuft bereits ein Truppvorgang.');
            if (!team || !HEX_ID.test(team.id || '')) throw new Error('Trupp-Einladung ungültig.');
            busy = true;
            try {
                const net = assertLoggedIn();
                const game = window.Game;
                if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
                    throw new Error('Aktueller Spielstand kann keinem Trupp beitreten.');
                }
                if (typeof game.saveGame === 'function') game.saveGame(true);
                if (typeof net.flushSavesForSlot === 'function') await net.flushSavesForSlot(game.state.saveSlot);
                if (typeof net.sendHeartbeat === 'function') await net.sendHeartbeat();
                if (net.db && typeof net.db.ref === 'function') {
                    const snap = await net.db.ref(`saves/${net.myId}/${game.state.saveSlot}`).once('value');
                    const cloudSave = snap && typeof snap.val === 'function' ? snap.val() : null;
                    if (cloudSave && cloudSave.playerName === game.state.playerName && Number(cloudSave.worldSeed) === Number(game.state.worldSeed)) {
                        game.state = cloudSave;
                    }
                }

                const http = createHttp({commitAsRelease: true});
                await http.send({
                    operationId: randomHex(),
                    action: 'join',
                    input: {id: team.id, slot: game.state.saveSlot, name: game.state.playerName},
                });
                const refreshed = (await http.findMyTeam())?.team || {...team, state: 'active'};
                await launchActiveWalk({role: 'guest', team: refreshed});
                return refreshed;
            } finally {
                busy = false;
            }
        },
        async startCombat() {
            if (state.phase !== 'active' || state.role !== 'host') return;
            return openSharedCombat({existing: false});
        },
        async leave() {
            if (busy) return;
            busy = true;
            clearTimers();
            const prev = activeRuntime;
            const prevTeamId = state.teamId;
            try {
                if (activeCombat) {
                    try { await settleActiveCombat(); } catch { /* ignore */ }
                    try { activeCombat?.stop?.(); } catch { /* ignore */ }
                    activeCombat = null;
                }
                if (prev) {
                    prev.walking = false;
                    try { prev.getSectorTravelUi?.()?.close?.(); } catch { /* ignore */ }
                    if (prev.walkRuntime && ['active', 'failed'].includes(prev.walkRuntime.getPhase())) {
                        if (prev.walkRuntime.getPhase() === 'failed' && prev.role === 'guest') {
                            await prev.walkRuntime.recover();
                        } else {
                            await prev.walkRuntime.stop();
                        }
                    }
                    releaseAllGuards();
                }
                if (prevTeamId && window.Network?.active) {
                    await createHttp({commitAsRelease: true}).send({
                        operationId: randomHex(),
                        action: 'leave',
                        input: {id: prevTeamId},
                    }).catch(() => {});
                }
            } finally {
                activeRuntime = null;
                normalizeStateAfterLeave();
                state = {
                    phase: 'idle',
                    role: null,
                    teamId: null,
                    partnerUid: null,
                    partnerName: null,
                    until: null,
                    partnerPos: null,
                    lastError: null,
                };
                busy = false;
                notifyUi();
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
                    try { window.localStorage.removeItem(BOOT_FENCE_KEY); } catch { /* ignore */ }
                    state = {phase: 'idle', role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: null};
                    window.UI?.log?.('Heimatspeicher nach Unterbrechung sicher wiederhergestellt.', 'text-green-400');
                } finally {
                    if (inputToken && window.CoopInputGuard?.isLocked()) {
                        try { window.CoopInputGuard.unlock(inputToken); } catch { /* ignore */ }
                    }
                    if (saveToken && window.CoopSaveGuard?.isLocked()) {
                        try { window.CoopSaveGuard.unlock(saveToken); } catch { /* ignore */ }
                    }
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
        }
    };

    window.CoopSession = Object.freeze(api);
})();
