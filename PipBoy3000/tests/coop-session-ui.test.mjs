// End-to-End-Integrationstest des gebauten `app.js`-Bündels (`window.CoopSession`)
// mit zwei JSDOM-Fenstern über `createCoopHttpHandler` und `createCoopTeamBackend`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {webcrypto} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {IDBFactory} from 'fake-indexeddb';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createCoopTeamBackend} from '../firebase/coop-team-backend.mjs';
import {createCoopHttpHandler} from '../firebase/coop-http-handler.mjs';

const bundle = fileURLToPath(new URL('../app.js', import.meta.url));
const clone = x => JSON.parse(JSON.stringify(x));
const map = () => Array.from({length: 50}, () => Array(50).fill('.'));
const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, msg = 'Timeout') {
    for (let i = 0; i < 200; i++) {
        if (await fn()) return;
        await tick(25);
    }
    throw new Error(typeof msg === 'function' ? msg() : msg);
}

function createScopedRtdbMock(root) {
    const stripRtdb = val => {
        if (val === null || val === undefined) return undefined;
        if (Array.isArray(val)) {
            const out = {};
            for (let i = 0; i < val.length; i++) {
                const c = stripRtdb(val[i]);
                if (c !== undefined) out[String(i)] = c;
            }
            return Object.keys(out).length ? out : undefined;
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
    const normalizePath = p => p.split('/').filter(Boolean);
    const getAt = parts => {
        let cur = root;
        for (const p of parts) {
            if (!cur || typeof cur !== 'object') return null;
            cur = cur[p];
        }
        return cur === undefined ? null : clone(cur);
    };
    const setAt = (parts, val) => {
        let cur = root;
        for (let i = 0; i < parts.length - 1; i++) {
            const p = parts[i];
            if (!cur[p] || typeof cur[p] !== 'object') cur[p] = {};
            cur = cur[p];
        }
        const last = parts[parts.length - 1];
        if (val === null || val === undefined) delete cur[last];
        else cur[last] = clone(val);
    };
    return {
        db: {
            ref(path) {
                const parts = normalizePath(path);
                return {
                    async once() {
                        const v = getAt(parts);
                        return {exists: () => v !== null, val: () => v};
                    },
                    async set(val) {
                        const next = parts[0] === 'saves' ? stripRtdb(val) : val;
                        setAt(parts, next === undefined ? null : next);
                    },
                    async transaction(updater) {
                        const cur = getAt(parts);
                        const next = updater(clone(cur));
                        if (next === undefined) return {committed: false, snapshot: {val: () => cur}};
                        const stored = parts[0] === 'saves' ? stripRtdb(next) : next;
                        setAt(parts, stored === undefined ? null : stored);
                        return {committed: true, snapshot: {val: () => getAt(parts)}};
                    }
                };
            }
        }
    };
}

function makePlayerSave({name, seed, sector, x, y, hp = 80, maxHp = 80}) {
    return {
        saveSlot: 0,
        worldSeed: seed,
        playerName: name,
        sector: {...sector},
        startSector: {...sector},
        player: {x, y, rot: 0},
        stats: {STR: 6, PER: 6, END: 6, INT: 5, AGI: 6, LUC: 5},
        equip: {weapon: {id: 'fists', name: 'Fäuste', baseDmg: 6, type: 'weapon'}, body: null},
        inventory: [{id: 'stimpack', count: 1}, {id: 'ammo', count: 10}],
        hp,
        maxHp,
        xp: 0,
        lvl: 1,
        caps: 40,
        ammo: 10,
        rads: 0,
        kills: 0,
        view: 'map',
        inDialog: false,
        isGameOver: false,
        explored: {[`${sector.x},${sector.y}`]: true},
        visitedSectors: [`${sector.x},${sector.y}`],
        activeQuests: [],
        completedQuests: [],
        knownRecipes: [],
        hiddenItems: {},
        shop: {nextRestock: 0, stock: {}, merchantCaps: 500},
        perks: {},
        statPoints: 0,
        perkPoints: 0,
        startTime: 1700000000000,
    };
}

test('CoopSession (app.js) führt Host & Gast von Truppstart bis Kampf-Ende & Slot-Commit', async () => {
    const now = 1700000000000;
    const hostSave = makePlayerSave({name: 'Bob', seed: 202, sector: {x: 4, y: 5}, x: 25, y: 25});
    const guestSave = makePlayerSave({name: 'Alice', seed: 101, sector: {x: 1, y: 2}, x: 10, y: 12});

    const [a, b] = ['bob', 'alice'].sort();
    const root = {
        sessions: {bob: {id: 'bobS'}, alice: {id: 'aliceS'}},
        players: {
            bob: {_session: 'bobS', lastSeen: now, name: 'Bob', sector: {x: 4, y: 5}},
            alice: {_session: 'aliceS', lastSeen: now, name: 'Alice', sector: {x: 1, y: 2}},
        },
        experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: 'bob'}}},
        experimentalInvitations: {[a]: {[b]: {status: 'accepted', sender: 'bob', expiresAt: now + 60000}}},
        saves: {
            bob: {'0': clone(hostSave)},
            alice: {'0': clone(guestSave)},
        },
    };

    const {db} = createScopedRtdbMock(root);
    const auth = {
        async verifyIdToken(token) {
            if (token === 'bob-token') return {uid: 'bob'};
            if (token === 'alice-token') return {uid: 'alice'};
            throw new Error('Ungültiges Token.');
        }
    };
    const backend = createCoopTeamBackend({db, auth, snapshotMode: 'json-v1', now: () => now});
    const handler = createCoopHttpHandler({backend, allowedOrigins: ['https://example.test']});

    const server = createServer((req, res) => handler(req, res));
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;
    const apiBase = `http://127.0.0.1:${port}/api/coop/team`;

    const setupClient = (uid, sessionId, token, initialSave) => {
        const loaded = loadBundle(bundle);
        const w = loaded.window;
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
                    }
                }
            }
        });
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        w.indexedDB = {
            open(name, ver) {
                const realReq = rawIdb.open(name, ver);
                const wrapReq = r => {
                    const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                    Object.defineProperty(proxy, 'onsuccess', {set(fn) { r.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                    Object.defineProperty(proxy, 'onerror', {set(fn) { r.onerror = fn; }});
                    Object.defineProperty(proxy, 'result', {get() { return wrapDb(r.result); }});
                    return proxy;
                };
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
                    }
                });
                const wrapDb = db => ({
                    objectStoreNames: db.objectStoreNames,
                    createObjectStore: (...a) => db.createObjectStore(...a),
                    transaction(s, m) {
                        const tx = db.transaction(s, m);
                        const outTx = {
                            objectStore: n => wrapStore(tx.objectStore(n)),
                            set oncomplete(fn) { tx.oncomplete = fn; },
                            set onerror(fn) { tx.onerror = fn; },
                            set onabort(fn) { tx.onabort = fn; },
                            get error() { return tx.error; },
                        };
                        return outTx;
                    },
                    close: () => db.close(),
                });
                return wrapReq(realReq);
            }
        };
        const hostMap = map();
        w.Game.MAP_W = 50; w.Game.MAP_H = 50; w.Game.WORLD_W = 10; w.Game.WORLD_H = 10;
        w.Game.state = clone(initialSave);
        w.Game.state.currentMap = clone(hostMap);
        w.Game.saveGame = () => {
            const prune = v => {
                if (v === null || v === undefined) return undefined;
                if (Array.isArray(v)) {
                    const out = v.map(prune).filter(x => x !== undefined);
                    return out.length ? out : undefined;
                }
                if (typeof v === 'object') {
                    const out = {};
                    for (const [k, val] of Object.entries(v)) { const p = prune(val); if (p !== undefined) out[k] = p; }
                    return Object.keys(out).length ? out : undefined;
                }
                return v;
            };
            root.saves[uid]['0'] = prune(JSON.parse(JSON.stringify(w.Game.state)));
        };
        w.Game.worldData = {[`${initialSave.sector.x},${initialSave.sector.y}`]: {layout: clone(hostMap), biome: 'wasteland'}};
        w.Game.renderStaticMap = () => {};
        w.Game.draw = () => {};
        w.UI.update = () => {};
        w.UI.switchView = async v => { w.Game.state.view = v; };
        w.UI.stopJoystick = () => {};
        w.UI.log = () => {};
        w.WorldGen.setSeed = seed => { w.Game.state.worldSeed = seed; };
        w.WorldGen.getSectorBiome = () => 'wasteland';

        w.Network.active = true;
        w.Network.myId = uid;
        w.Network.sessionId = sessionId;
        w.Network.auth = {currentUser: {uid, getIdToken: async () => token}};
        w.Network.flushSavesForSlot = async () => {};
        w.Network.sendHeartbeat = async () => {};
        w.Network.db = {
            ref: path => ({
                once: async () => ({
                    val: () => {
                        if (path === '.info/serverTimeOffset') return now - Date.now();
                        if (path === '.info/connected') return true;
                        const parts = path.split('/').filter(Boolean);
                        let cur = root;
                        for (const p of parts) {
                            if (!cur || typeof cur !== 'object') return null;
                            cur = cur[p];
                        }
                        return cur === undefined ? null : clone(cur);
                    }
                })
            })
        };

        w.fetch = async (url, init = {}) => {
            const target = String(url) === '/api/coop/team' ? apiBase : String(url);
            const res = await globalThis.fetch(target, {
                ...init,
                headers: {
                    ...(init.headers || {}),
                    origin: 'https://example.test',
                },
            });
            const bodyText = await res.text();
            return {
                ok: res.ok,
                status: res.status,
                headers: res.headers,
                text: async () => bodyText,
            };
        };
        return loaded;
    };

    const host = setupClient('bob', 'bobS', 'bob-token', hostSave);
    const guest = setupClient('alice', 'aliceS', 'alice-token', guestSave);

    try {
        assert.ok(host.window.CoopSession, 'window.CoopSession muss im Bündel vorhanden sein');
        assert.ok(guest.window.CoopSession, 'window.CoopSession muss im Gast-Bündel vorhanden sein');

        // 1. Host startet Trupp
        const created = await host.window.CoopSession.startAsHost('alice', 'Alice');
        assert.match(created.id, /^[a-f0-9]{32}$/);
        assert.equal(host.window.CoopSession.getState().phase, 'waiting-guest');

        // 2. Gast entdeckt offenen Trupp serverseitig über findMyTeam und tritt bei
        const guestFound = await guest.window.CoopSession.findMyTeam();
        assert.equal(guestFound?.id, created.id);
        assert.equal(guestFound?.state, 'waiting');

        await guest.window.CoopSession.joinAsGuest(guestFound);

        // 3. Beide wechseln automatisch in aktiven Trupp-Lauf auf Gastgeber-Sektor
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'active' &&
            guest.window.CoopSession.getState().phase === 'active',
            'Host und Gast müssen beide aktiv im Laufmodus ankommen'
        );
        assert.equal(guest.window.Game.state.worldSeed, 202);
        assert.equal(host.window.CoopWalkActionGuard.isBlocked(), true);
        assert.equal(guest.window.CoopWalkActionGuard.isBlocked(), true);

        // 4. Beide laufen im Trupp (Game.move bleibt gesperrt, CoopSession.move funktioniert)
        assert.equal(host.window.Game.move(1, 0), undefined);
        assert.equal(host.window.CoopSession.move(1, 0), true);
        assert.equal(guest.window.CoopSession.move(-1, 0), true);
        assert.equal(host.window.Game.state.player.x, 26);
        assert.equal(guest.window.Game.state.player.x, 24);

        // 5. Host startet gemeinsamen Kampf; Gast erkennt ihn automatisch
        await host.window.CoopSession.startCombat();
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'combat' &&
            guest.window.CoopSession.getState().phase === 'combat',
            'Beide müssen im gemeinsamen Kampf ankommen'
        );
        await waitFor(() =>
            [...host.window.document.querySelectorAll('button')].some(b => /FLUCHT/i.test(b.textContent)) &&
            [...guest.window.document.querySelectorAll('button')].some(b => /FLUCHT/i.test(b.textContent)),
            `Kampf-Overlay bei Gast fehlgeschlagen: ${guest.window.CoopSession.getState().lastError || 'unbekannt'}`
        );
        const hostFlee = [...host.window.document.querySelectorAll('button')].filter(b => /FLUCHT/i.test(b.textContent));
        const guestFlee = [...guest.window.document.querySelectorAll('button')].filter(b => /FLUCHT/i.test(b.textContent));

        // 6. Kampf sauber per Flucht beenden (der jeweilige aktive Spieler klickt FLUCHT bis zur Abrechnung)
        await waitFor(() => {
            if (host.window.CoopSession.getState().phase === 'active' &&
                guest.window.CoopSession.getState().phase === 'active') return true;
            const hBtn = [...host.window.document.querySelectorAll('button')].find(b => /FLUCHT/i.test(b.textContent));
            const gBtn = [...guest.window.document.querySelectorAll('button')].find(b => /FLUCHT/i.test(b.textContent));
            if (hBtn && !hBtn.disabled) hBtn.click();
            if (gBtn && !gBtn.disabled) gBtn.click();
            return false;
        }, () => {
            const hBtn = [...host.window.document.querySelectorAll('button')].find(b => /FLUCHT/i.test(b.textContent));
            const gBtn = [...guest.window.document.querySelectorAll('button')].find(b => /FLUCHT/i.test(b.textContent));
            return `Kampf hing: hDis=${hBtn?.disabled} gDis=${gBtn?.disabled} HostUI=${[...host.window.document.querySelectorAll('p')].map(p=>p.textContent).join(' | ')}`;
        });

        // 7. Gast verlässt sauber -> Heimatwelt wiederhergestellt, Slot entsperrt, Commit erfolgt
        await guest.window.CoopSession.leave();
        assert.equal(guest.window.Game.state.worldSeed, 101);
        assert.equal(guest.window.CoopSaveGuard.isLocked(), false);
        assert.equal(guest.window.CoopInputGuard.isLocked(), false);
        assert.equal(guest.window.CoopWalkActionGuard.isBlocked(), false);
        assert.equal(root.coopSaveLocks?.alice?.[0], undefined);

        await host.window.CoopSession.leave();
        assert.equal(host.window.CoopSaveGuard.isLocked(), false);
        assert.equal(host.window.CoopWalkActionGuard.isBlocked(), false);
    } finally {
        await host.window.CoopSession?.leave?.().catch(() => {});
        await guest.window.CoopSession?.leave?.().catch(() => {});
        host.dom.window.close();
        guest.dom.window.close();
        await new Promise(resolve => server.close(resolve));
    }
});
