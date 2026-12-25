import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {IDBFactory} from 'fake-indexeddb';
import {loadBundle} from './helpers/load-bundle.mjs';
import {projectSectorEntry} from '../src/multiplayer/team-sector-projection.mjs';
import {normalizeCharacterName} from '../src/multiplayer/name-lookup.mjs';

const bundle = fileURLToPath(new URL('../app.js', import.meta.url));
const readText = rel => readFileSync(new URL('../' + rel, import.meta.url), 'utf8');

test('v15.71: Alle Koop-Sektormodule und RTDB-Regeln unterstützen glassed_crater und flooded_valley', () => {
    const modules = [
        'src/multiplayer/firebase-coop-client.mjs',
        'src/multiplayer/team-authority-sector-client.mjs',
        'src/multiplayer/team-sector-client.mjs',
        'src/multiplayer/team-sector-game-adapter.mjs',
        'src/multiplayer/team-sector-projection.mjs',
        'src/multiplayer/team-sector-service.mjs',
        'src/multiplayer/team-sector-target-client.mjs',
    ];
    for (const file of modules) {
        const txt = readText(file);
        assert.ok(txt.includes('glassed_crater'), `${file} muss glassed_crater unterstützen`);
        assert.ok(txt.includes('flooded_valley'), `${file} muss flooded_valley unterstützen`);
    }

    const rulesRaw = readText('firebase/database.rules.json');
    const rules = JSON.parse(rulesRaw);
    const secValidate = rules.rules.experimentalTeamSector.$a.$b.payload['.validate'];
    const targetValidate = rules.rules.experimentalTeamTravelTarget.$a.$b.payload['.validate'];
    for (const ruleStr of [secValidate, targetValidate]) {
        assert.ok(ruleStr.includes("'glassed_crater'"), 'RTDB-Regel muss glassed_crater zulassen');
        assert.ok(ruleStr.includes("'flooded_valley'"), 'RTDB-Regel muss flooded_valley zulassen');
    }

    const base = {visitedSectors: [], explored: {}, discoveredPOIs: {}, hiddenItems: {}, zone: 'Ödland'};
    const dummyMap = Array.from({length: 50}, () => Array(50).fill('.'));
    const pCrater = projectSectorEntry(base, {sector: {x: 4, y: 4}, biome: 'glassed_crater', map: dummyMap}, {x: 25, y: 25});
    const pValley = projectSectorEntry(base, {sector: {x: 5, y: 5}, biome: 'flooded_valley', map: dummyMap}, {x: 25, y: 25});
    assert.equal(pCrater.zone, 'Verglaste Krater-Zone (4,4)');
    assert.equal(pValley.zone, 'Überflutetes Industrie-Tal (5,5)');
});

test('v15.71: RTDB-Regeln erlauben Namensfreigabe nur dem Besitzer nach Slot-Löschung oder Namenswechsel', () => {
    const rules = JSON.parse(readText('firebase/database.rules.json'));
    const nameWrite = rules.rules.experimentalSocialNames.$name['.write'];
    const bindWrite = rules.rules.experimentalSocialNameBindings.$uid.$slot['.write'];
    const foldWrite = rules.rules.experimentalFoldedNames.$key.$uid.$slot['.write'];

    assert.ok(nameWrite.includes('!newData.exists()') && nameWrite.includes("data.child('uid').val() === auth.uid"));
    assert.ok(nameWrite.includes("child('_deleted').val() === true"));
    assert.ok(bindWrite.includes('!newData.exists()') && bindWrite.includes("child('_deleted').val() === true"));
    assert.ok(foldWrite.includes('!newData.exists()') && foldWrite.includes("child('_deleted').val() === true"));
});

test('v15.71: Social.freigebenName, Network.deleteSlot und Network.registerDeath geben Namensansprüche sicher frei', async () => {
    const store = new Map([
        ['experimentalSocialNames/ADA', {uid: 'u1', slot: '0', session: 's1'}],
        ['experimentalSocialNameBindings/u1/0', 'ADA'],
        ['experimentalFoldedNames/ADA/u1/0', 'ADA'],
        ['experimentalSocialCasePhase', 'ready'],
        ['saves/u1/0', {playerName: 'ADA', saveSlot: 0, hp: 20, lvl: 2, xp: 50}],
        ['leaderboard/ADA', {name: 'ADA', status: 'alive', owner: 'u1'}],
    ]);

    const makeRef = path => ({
        async once() { return {exists: () => store.has(path), val: () => (store.has(path) ? store.get(path) : null)}; },
        async set(v) { if (v === null) store.delete(path); else store.set(path, v); },
        async update(v) { store.set(path, {...(store.get(path) || {}), ...v}); },
        async remove() { store.delete(path); },
    });

    const windowObj = {
        localStorage: {getItem: () => null, setItem() {}, removeItem() {}},
        location: {reload() {}},
        UI: {log() {}, update() {}},
    };
    const ctx = vm.createContext({
        window: windowObj,
        console,
        JSON,
        Date,
        Promise,
        Math,
        setTimeout,
        clearTimeout,
        localStorage: windowObj.localStorage,
        document: {getElementById: () => null},
    });
    vm.runInContext(readText('src/network.js'), ctx);
    const socialSrc = readText('src/social.js').replace(/^\s*import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];\s*/m, '');
    ctx.normalizeCharacterName = normalizeCharacterName;
    ctx.resolveNameClaims = () => ({});
    vm.runInContext(socialSrc, ctx);

    const net = windowObj.Network;
    const social = windowObj.Social;
    net.active = true;
    net.myId = 'u1';
    net.sessionId = 's1';
    net.auth = {currentUser: {uid: 'u1', email: 'u1@example.com'}};
    net.db = {ref: makeRef};
    ctx.Network = net;
    ctx.Game = {state: {saveSlot: 0, playerName: 'ADA', hp: 20, lvl: 2, xp: 50}};

    // Während Speicherschutz darf Namensfreigabe nichts entfernen
    const lockTok = windowObj.CoopSaveGuard.lock();
    const blocked = await social.freigebenName('ADA', 0);
    assert.equal(blocked, false);
    assert.equal(store.has('experimentalSocialNames/ADA'), true);
    windowObj.CoopSaveGuard.unlock(lockTok);

    // Nach deleteSlot werden Save tombstone, Leaderboard und Namensindex freigegeben
    await net.deleteSlot(0);
    assert.equal(store.get('saves/u1/0')._deleted, true);
    assert.equal(store.has('leaderboard/ADA'), false);
    assert.equal(store.has('experimentalSocialNames/ADA'), false);
    assert.equal(store.has('experimentalSocialNameBindings/u1/0'), false);
    assert.equal(store.has('experimentalFoldedNames/ADA/u1/0'), false);

    // Auch registerDeath gibt Namensanspruch direkt frei
    store.set('experimentalSocialNames/BEA', {uid: 'u1', slot: '1', session: 's1'});
    store.set('experimentalSocialNameBindings/u1/1', 'BEA');
    store.set('experimentalFoldedNames/BEA/u1/1', 'BEA');
    store.set('leaderboard/BEA', {name: 'BEA', status: 'alive', owner: 'u1'});
    net.registerDeath({saveSlot: 1, playerName: 'BEA', lvl: 3, xp: 100, kills: 4});
    await new Promise(r => setTimeout(r, 20));
    assert.equal(store.has('experimentalSocialNames/BEA'), false);
    assert.equal(store.has('experimentalSocialNameBindings/u1/1'), false);
    assert.equal(store.has('experimentalFoldedNames/BEA/u1/1'), false);
});

test('v15.71: CoopSession enthält Meta-Echtzeit-Listener, Disconnect-Meldungen, releaseJournalHome-Recovery & Sektor-Guards', () => {
    const sessionSrc = readText('src/coop/coop_session.js');
    const tacticalSrc = readText('src/coop/coop_tactical.js');
    assert.ok(tacticalSrc.includes('describeTeamCloseReason') && sessionSrc.includes('describeTeamCloseReason'), 'Klare Disconnect-Erklärungen fehlen');
    assert.ok(sessionSrc.includes('coopDirect/teams/${teamId}/meta'), 'Echtzeit-Listener auf Team-Meta fehlt');
    assert.ok(sessionSrc.includes('releaseJournalHome'), 'recoverIfNeeded muss gebundenen CoopSaveGuard sauber freigeben');
    assert.ok(sessionSrc.includes("travelClient.respond(proposal, 'expired')"), 'Abgelaufene Sektoranfrage muss als expired markiert werden');
    assert.ok(sessionSrc.includes('let peerReadyOk = false;'), 'Sektor-Handoff muss fehlende Partner-Bereitschaft abweisen');

    const plan = readText('docs/MEHRSPIELER-PLAN.md');
    assert.ok(plan.includes('v15.71'), 'MEHRSPIELER-PLAN.md muss den aktuellen Produktionsstand dokumentieren');
});

test('v15.71 E2E: Host-Disconnect über Meta-Listener meldet klaren Pip-Boy-Hinweis und gibt CoopSaveGuard vollständig frei', async () => {
    const clone = x => JSON.parse(JSON.stringify(x));
    const map = () => Array.from({length: 50}, () => Array(50).fill('.'));
    const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));
    const waitFor = async (fn, msg = 'Timeout') => {
        for (let i = 0; i < 300; i++) {
            if (await fn()) return;
            await tick(25);
        }
        throw new Error(msg);
    };

    const nowMs = Date.now();
    const root = {
        sessions: {host1: {id: 'sh1'}, guest1: {id: 'sg1'}},
        experimentalFriendPairs: {guest1: {host1: {status: 'accepted', sender: 'host1'}}},
        saves: {},
        coopDirect: {accounts: {}, invites: {}, teams: {}},
    };
    const listeners = new Map();
    const getAt = parts => {
        let cur = root;
        for (const p of parts) {
            if (!cur || typeof cur !== 'object') return null;
            cur = cur[p];
        }
        return cur === undefined ? null : clone(cur);
    };
    const notifyPath = pathStr => {
        for (const [subPath, set] of listeners.entries()) {
            if (subPath === pathStr || pathStr.startsWith(subPath + '/') || subPath.startsWith(pathStr + '/')) {
                const v = getAt(subPath.split('/').filter(Boolean));
                const snap = {exists: () => v !== null, val: () => v};
                for (const cb of set) queueMicrotask(() => cb(snap));
            }
        }
    };
    const setAt = (parts, val) => {
        let cur = root;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
            cur = cur[parts[i]];
        }
        const last = parts[parts.length - 1];
        if (val === null || val === undefined) delete cur[last];
        else cur[last] = clone(val);
        notifyPath(parts.join('/'));
    };
    const stripRtdb = val => {
        if (val === null || val === undefined) return undefined;
        if (Array.isArray(val)) {
            const out = val.map(stripRtdb).filter(x => x !== undefined);
            return out.length ? out : undefined;
        }
        if (typeof val === 'object') {
            const out = {};
            for (const [k, v] of Object.entries(val)) {
                const c = stripRtdb(v);
                if (c !== undefined) out[k] = c;
            }
            return Object.keys(out).length ? out : undefined;
        }
        return val;
    };
    const makeDb = () => ({
        ref(path) {
            const parts = path.split('/').filter(Boolean);
            return {
                on(_ev, cb) {
                    if (!listeners.has(path)) listeners.set(path, new Set());
                    listeners.get(path).add(cb);
                    const v = getAt(parts);
                    queueMicrotask(() => cb({exists: () => v !== null, val: () => v}));
                    return cb;
                },
                off(_ev, cb) { listeners.get(path)?.delete(cb); },
                async once() {
                    if (path === '.info/serverTimeOffset') return {exists: () => true, val: () => 0};
                    if (path === '.info/connected') return {exists: () => true, val: () => true};
                    const v = getAt(parts);
                    return {exists: () => v !== null, val: () => v};
                },
                async set(val) {
                    const next = parts[0] === 'saves' ? stripRtdb(val) : val;
                    setAt(parts, next === undefined ? null : next);
                },
                async update(val) {
                    const cur = getAt(parts);
                    setAt(parts, {...(cur && typeof cur === 'object' ? cur : {}), ...val});
                },
                async remove() { setAt(parts, null); },
                async transaction(updater) {
                    const cur = getAt(parts);
                    const next = updater(clone(cur));
                    if (next === undefined) return {committed: false, snapshot: {val: () => cur}};
                    const stored = parts[0] === 'saves' ? stripRtdb(next) : next;
                    setAt(parts, stored === undefined ? null : stored);
                    return {committed: true, snapshot: {val: () => getAt(parts)}};
                },
            };
        },
    });

    const baseState = ({name, seed, sx, sy, x, y}) => ({
        saveSlot: 0, worldSeed: seed, playerName: name,
        sector: {x: sx, y: sy}, startSector: {x: sx, y: sy}, player: {x, y, rot: 0},
        stats: {STR: 6, PER: 6, END: 6, INT: 5, AGI: 6, LUC: 5},
        equip: {weapon: {id: 'fists', name: 'Fäuste', baseDmg: 6, type: 'weapon'}, body: null},
        inventory: [], hp: 80, maxHp: 80, xp: 0, lvl: 1, caps: 40, ammo: 10, rads: 0, kills: 0,
        view: 'map', inDialog: false, activeQuests: [], completedQuests: [], visitedSectors: [`${sx},${sy}`],
        explored: {[`${sx},${sy}_${x},${y}`]: '.'}, discoveredPOIs: {[`${sx},${sy}`]: []},
        hiddenItems: {}, knownRecipes: [], perks: {}, zone: 'Ödland',
    });

    const makeWin = async (uid, sid, state) => {
        const logs = [];
        const dom = loadBundle(bundle);
        const w = dom.window;
        const realUint8 = Uint8Array;
        const origArrayBuffer = w.ArrayBuffer;
        const origUint8 = w.Uint8Array;
        Object.defineProperty(w, 'crypto', {
            configurable: true,
            value: {
                getRandomValues: arr => webcrypto.getRandomValues(arr),
                subtle: {
                    async digest(algo, data) {
                        const buf = await webcrypto.subtle.digest(algo, data);
                        const out = new origArrayBuffer(buf.byteLength);
                        new origUint8(out).set(new realUint8(buf));
                        return out;
                    },
                },
            },
        });
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        const wrapStore = store => ({
            get(k) {
                const gr = store.get(k);
                const out = {result: undefined};
                gr.onsuccess = () => {
                    out.result = gr.result === undefined ? undefined : w.JSON.parse(JSON.stringify(gr.result));
                    out.onsuccess?.({target: out});
                };
                gr.onerror = e => out.onerror?.(e);
                return out;
            },
            put(v, k) {
                const pr = k === undefined ? store.put(JSON.parse(JSON.stringify(v))) : store.put(JSON.parse(JSON.stringify(v)), k);
                const out = {};
                pr.onsuccess = e => out.onsuccess?.(e);
                pr.onerror = e => out.onerror?.(e);
                return out;
            },
            delete(k) {
                const dr = store.delete(k);
                const out = {};
                dr.onsuccess = e => out.onsuccess?.(e);
                dr.onerror = e => out.onerror?.(e);
                return out;
            },
        });
        const wrapDb = idb => ({
            objectStoreNames: idb.objectStoreNames,
            createObjectStore: (...a) => idb.createObjectStore(...a),
            transaction(s, m) {
                const tx = idb.transaction(s, m);
                return {
                    objectStore: n => wrapStore(tx.objectStore(n)),
                    set oncomplete(fn) { tx.oncomplete = fn; },
                    set onerror(fn) { tx.onerror = fn; },
                    set onabort(fn) { tx.onabort = fn; },
                    get error() { return tx.error; },
                };
            },
            close: () => idb.close?.(),
        });
        w.indexedDB = {
            open(name, ver) {
                const realReq = rawIdb.open(name, ver);
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        w.localStorage.setItem('pipboy_coop_tutorial_seen', '1');
        w.confirm = () => { throw new Error('Nativer confirm() darf nicht genutzt werden'); };
        w.alert = () => { throw new Error('Nativer alert() darf nicht genutzt werden'); };
        await waitFor(() => w.Game && w.Network && w.CoopSession && w.UI);
        const origLog = w.UI.log.bind(w.UI);
        w.UI.log = (msg, cls, opt) => { logs.push(String(msg)); return origLog(msg, cls, opt); };
        Object.assign(w.Network, {
            active: true, myId: uid, sessionId: sid, auth: {currentUser: {uid}}, db: makeDb(),
            sendHeartbeat: async () => {},
        });
        w.Game.state = w.JSON.parse(JSON.stringify(baseState(state)));
        w.Game.worldData = w.JSON.parse(JSON.stringify({[`${state.sx},${state.sy}`]: {layout: map(), biome: 'glassed_crater'}}));
        w.Game.state.currentMap = w.Game.worldData[`${state.sx},${state.sy}`].layout;
        w.Game.renderStaticMap = () => {};
        w.Game.draw = () => {};
        w.UI.update = () => {};
        w.UI.switchView = async v => { w.Game.state.view = v; };
        w.UI.stopJoystick = () => {};
        w.WorldGen.setSeed = seed => { w.Game.state.worldSeed = seed; };
        w.WorldGen.getSectorBiome = () => 'glassed_crater';
        await w.Game.saveGame(true);
        await w.Network.flushSavesForSlot(0);
        return {dom, w, logs};
    };

    const host = await makeWin('host1', 'sh1', {name: 'HostHero', seed: 111, sx: 2, sy: 2, x: 10, y: 10});
    const guest = await makeWin('guest1', 'sg1', {name: 'GuestHero', seed: 222, sx: 6, sy: 6, x: 30, y: 30});
    try {
        await host.w.CoopSession.startAsHost('guest1', 'GuestHero');
        const invite = await guest.w.CoopSession.findMyTeam();
        assert.ok(invite?.id, 'Einladung gefunden');
        const teamId = invite.id;
        await guest.w.CoopSession.joinAsGuest(invite);
        await waitFor(() => host.w.CoopSession.getState().phase === 'active' && guest.w.CoopSession.getState().phase === 'active', 'Team aktiv');
        assert.equal(guest.w.CoopSaveGuard.isLocked(), true);
        assert.equal(guest.w.Game.state.worldSeed, 111);

        // Host beendet direkt auf Server-Meta -> Echtzeit-Listener muss Gast sofort mit klarem Hinweis zurücksetzen
        setAt(['coopDirect', 'teams', teamId, 'meta'], {
            ...root.coopDirect.teams[teamId].meta,
            state: 'left',
            leftBy: 'host1',
            leftAt: nowMs + 500,
        });
        await waitFor(() => guest.w.CoopSession.getState().phase === 'idle', 'Gast nach Host-Disconnect wieder idle');
        assert.equal(guest.w.CoopSaveGuard.isLocked(), false, 'CoopSaveGuard muss nach Disconnect sauber entsperrt sein');
        assert.equal(guest.w.Game.state.worldSeed, 222, 'Gast-Heimatwelt muss wiederhergestellt sein');
        assert.ok(guest.logs.some(m => m.includes('Gastgeber') && m.includes('beendet')), 'Klarer Host-Disconnect-Hinweis fehlt in UI.log');
        // Normales Speichern funktioniert anschließend direkt weiter
        guest.w.Game.state.caps += 5;
        await guest.w.Game.saveGame(true);
    } finally {
        await host.w.CoopSession.leave().catch(() => {});
        await guest.w.CoopSession.leave().catch(() => {});
        host.dom.window.close();
        guest.dom.window.close();
    }
});

