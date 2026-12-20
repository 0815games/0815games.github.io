// End-to-End-Integrationstest des gebauten `app.js`-Bündels (`window.CoopSession`)
// mit zwei JSDOM-Fenstern direkt über `window.Network.db` (Firebase RTDB, ohne Vercel/HTTP).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {IDBFactory} from 'fake-indexeddb';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createFirebaseCoopClient} from '../src/multiplayer/firebase-coop-client.mjs';

const bundle = fileURLToPath(new URL('../app.js', import.meta.url));
const styleCssPath = fileURLToPath(new URL('../shell/style.css', import.meta.url));
const clone = x => JSON.parse(JSON.stringify(x));
const map = () => Array.from({length: 50}, () => Array(50).fill('.'));
const tick = (ms = 20) => new Promise(r => setTimeout(r, ms));
async function waitFor(fn, msg = 'Timeout') {
    for (let i = 0; i < 400; i++) {
        if (await fn()) return;
        await tick(25);
    }
    throw new Error(typeof msg === 'function' ? msg() : msg);
}

function createScopedRtdbMock(root, getNow) {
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
                    on(_ev, cb) {
                        queueMicrotask(() => cb?.({exists: () => getAt(parts) !== null, val: () => getAt(parts)}));
                        return cb;
                    },
                    off() {},
                    async once() {
                        if (path === '.info/serverTimeOffset') return {exists: () => true, val: () => getNow() - Date.now()};
                        if (path === '.info/connected') return {exists: () => true, val: () => true};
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

test('CoopSession (app.js) führt Host & Gast direkt über RTDB von Truppstart bis Kampf-Ende & Slot-Commit', async () => {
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
        saves: {
            bob: {'0': clone(hostSave)},
            alice: {'0': clone(guestSave)},
        },
    };

    const {db} = createScopedRtdbMock(root, () => now);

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
                const wrapDb = idb => ({
                    objectStoreNames: idb.objectStoreNames,
                    createObjectStore: (...a) => idb.createObjectStore(...a),
                    transaction(s, m) {
                        const tx = idb.transaction(s, m);
                        const outTx = {
                            objectStore: n => wrapStore(tx.objectStore(n)),
                            set oncomplete(fn) { tx.oncomplete = fn; },
                            set onerror(fn) { tx.onerror = fn; },
                            set onabort(fn) { tx.onabort = fn; },
                            get error() { return tx.error; },
                        };
                        return outTx;
                    },
                    close: () => idb.close(),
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
        w.Network.db = db;

        // Kein HTTP-Backend mehr: jeder /api/coop/team-Aufruf muss scheitern.
        w.fetch = async url => {
            throw new Error(`Unerwarteter HTTP-Aufruf ohne Vercel: ${url}`);
        };
        return loaded;
    };

    const host = setupClient('bob', 'bobS', 'bob-token', hostSave);
    const guest = setupClient('alice', 'aliceS', 'alice-token', guestSave);

    try {
        assert.ok(host.window.CoopSession, 'window.CoopSession muss im Bündel vorhanden sein');
        assert.ok(guest.window.CoopSession, 'window.CoopSession muss im Gast-Bündel vorhanden sein');

        // 1. Host startet Trupp direkt über RTDB (ohne vorherige Test-Einladung)
        const created = await host.window.CoopSession.startAsHost('alice', 'Alice');
        assert.match(created.id, /^[a-f0-9]{32}$/);
        assert.equal(host.window.CoopSession.getState().phase, 'waiting-guest');

        // 2. Gast entdeckt offenen Trupp über findMyTeam und tritt bei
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
            return `Kampf hing: hDis=${hBtn?.disabled} gDis=${gBtn?.disabled} HostUI=${[...host.window.document.querySelectorAll('p')].map(p=>p.textContent).join(' | ')} GuestUI=${[...guest.window.document.querySelectorAll('p')].map(p=>p.textContent).join(' | ')} combat=${JSON.stringify(root.coopDirect?.teams?.[created.id]?.combat?.state)}`;
        });

        // 7. Gast verlässt sauber -> Heimatwelt wiederhergestellt, Slot-Shadow freigegeben & Commit in saves/alice/0
        await guest.window.CoopSession.leave();
        assert.equal(guest.window.Game.state.worldSeed, 101);
        assert.equal(guest.window.CoopSaveGuard.isLocked(), false);
        assert.equal(guest.window.CoopInputGuard.isLocked(), false);
        assert.equal(guest.window.CoopWalkActionGuard.isBlocked(), false);
        assert.equal(root.coopDirect?.accounts?.alice?.slots?.['0']?.state, 'released');
        assert.equal(root.saves?.alice?.['0']?.worldSeed, 101);
        assert.equal(root.saves?.alice?.['0']?._session, 'aliceS');

        await host.window.CoopSession.leave();
        assert.equal(host.window.CoopSaveGuard.isLocked(), false);
        assert.equal(host.window.CoopWalkActionGuard.isBlocked(), false);
    } finally {
        await host.window.CoopSession?.leave?.().catch(() => {});
        await guest.window.CoopSession?.leave?.().catch(() => {});
        host.dom.window.close();
        guest.dom.window.close();
    }
});

test('CoopSession: Beitritt aus Freunde-Menü, Partner-Anzeige, Sektorwechsel, Host-Leave-Recovery & Reload-Leave', async () => {
    const now = 1700000000000;
    const hostSave = makePlayerSave({name: 'Bob', seed: 202, sector: {x: 4, y: 5}, x: 49, y: 25});
    const guestSave = makePlayerSave({name: 'Alice', seed: 101, sector: {x: 1, y: 2}, x: 10, y: 12});
    guestSave.view = 'friends';

    const [a, b] = ['bob', 'alice'].sort();
    const root = {
        sessions: {bob: {id: 'bobS'}, alice: {id: 'aliceS'}},
        players: {
            bob: {_session: 'bobS', lastSeen: now, name: 'Bob', sector: {x: 4, y: 5}},
            alice: {_session: 'aliceS', lastSeen: now, name: 'Alice', sector: {x: 1, y: 2}},
        },
        experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: 'bob'}}},
        saves: {
            bob: {'0': clone(hostSave)},
            alice: {'0': clone(guestSave)},
        },
    };
    const {db} = createScopedRtdbMock(root, () => now);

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
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => { out.result = gr.result === undefined ? undefined : w.JSON.parse(JSON.stringify(gr.result)); out.onsuccess?.({target: out}); };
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
                    close: () => idb.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            }
        };
        const hostMap = map();
        w.Game.MAP_W = 50; w.Game.MAP_H = 50; w.Game.WORLD_W = 10; w.Game.WORLD_H = 10;
        w.Game.state = clone(initialSave);
        w.Game.state.currentMap = clone(hostMap);
        w.Game.saveGame = () => {
            const prune = v => {
                if (v === null || v === undefined) return undefined;
                if (Array.isArray(v)) { const out = v.map(prune).filter(x => x !== undefined); return out.length ? out : undefined; }
                if (typeof v === 'object') { const out = {}; for (const [k, val] of Object.entries(v)) { const p = prune(val); if (p !== undefined) out[k] = p; } return Object.keys(out).length ? out : undefined; }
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
        w.WorldGen.createSector = () => map();
        w.Network.active = true;
        w.Network.myId = uid;
        w.Network.sessionId = sessionId;
        w.Network.auth = {currentUser: {uid, getIdToken: async () => token}};
        w.Network.flushSavesForSlot = async () => {};
        w.Network.sendHeartbeat = async () => {};
        w.Network.db = db;
        return loaded;
    };

    const host = setupClient('bob', 'bobS', 'bob-token', hostSave);
    const guest = setupClient('alice', 'aliceS', 'alice-token', guestSave);

    try {
        const created = await host.window.CoopSession.startAsHost('alice', 'Alice');
        const found = await guest.window.CoopSession.findMyTeam();
        // Gast startet aus view === 'friends': Digest-Prüfung gegen Cloud-Save muss gelingen!
        await guest.window.CoopSession.joinAsGuest(found);

        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'active' &&
            guest.window.CoopSession.getState().phase === 'active',
            'Host und Gast müssen beide aktiv auf der Karte landen'
        );
        assert.equal(guest.window.Game.state.view, 'map');

        // Beide sehen ihre Partner-Position auf der gemeinsamen Karte
        await waitFor(() =>
            Boolean(host.window.CoopSession.getPartnerPosition()) &&
            Boolean(guest.window.CoopSession.getPartnerPosition()),
            'Partnerposition muss für beide sichtbar sein'
        );

        // Überflüssiges HUD-Steuerkreuz wurde entfernt; Gast bewegt sich direkt über CoopSession.move / Kartensteuerung
        const upBtn = [...guest.window.document.querySelectorAll('#coop-hud button')].find(b => b.textContent === '▲');
        assert.equal(upBtn, undefined, 'Überflüssiges HUD-Steuerkreuz darf nicht mehr im Coop-HUD gerendert werden');
        assert.equal(guest.window.CoopSession.move(0, -1), true);
        assert.equal(guest.window.Game.state.player.y, 24);

        // Host sieht SEKTOR-Steuerung und Restlaufzeit im HUD und kann auch darüber einen Sektorwechsel vorschlagen
        assert.match(host.window.document.querySelector('#coop-hud').textContent, /⏳\d+m/);
        const secToggle = [...host.window.document.querySelectorAll('#coop-hud button')].find(b => b.textContent.startsWith('SEKTOR'));
        assert.ok(secToggle, 'Host muss SEKTOR-Menü im Coop-HUD haben');

        // Host schlägt Sektorwechsel über Grenze (+1 nach Osten -> [5,5]) vor (Grenzübertritt gibt false zurück und startet Anfrage)
        assert.equal(host.window.CoopSession.move(1, 0), false);
        await waitFor(() =>
            [...guest.window.document.querySelectorAll('.coop-sector-lab button')].some(b => /Gemeinsam wechseln/i.test(b.textContent)),
            'Gast muss sichtbare Sektorwechsel-Anfrage erhalten'
        );
        const acceptBtn = [...guest.window.document.querySelectorAll('.coop-sector-lab button')].find(b => /Gemeinsam wechseln/i.test(b.textContent));
        acceptBtn.click();

        await waitFor(() =>
            host.window.Game.state.sector.x === 5 &&
            guest.window.Game.state.sector.x === 5,
            () => `Sektorwechsel hing: host=${JSON.stringify(host.window.Game.state.sector)} guest=${JSON.stringify(guest.window.Game.state.sector)} hostErr=${host.window.CoopSession.getState().lastError} guestErr=${guest.window.CoopSession.getState().lastError}`
        );

        // Host verlässt -> Gast muss sich automatisch sauber wiederherstellen, ohne in CoopInputGuard einzufrieren!
        await host.window.CoopSession.leave();
        await waitFor(() =>
            guest.window.CoopSession.getState().phase === 'idle',
            () => `Gast hing nach Host-Leave in phase=${guest.window.CoopSession.getState().phase} err=${guest.window.CoopSession.getState().lastError}`
        );
        assert.equal(guest.window.Game.state.worldSeed, 101);
        assert.equal(guest.window.CoopInputGuard.isLocked(), false);
        assert.equal(guest.window.CoopSaveGuard.isLocked(), false);
        assert.equal(guest.window.CoopWalkActionGuard.isBlocked(), false);

        // Reload-Leave-Prüfung: frischer Client ohne lokalen State ruft leave(teamId) auf -> räumt aktiven/wartenden Trupp in RTDB auf
        const host2 = setupClient('bob', 'bobS', 'bob-token', hostSave);
        const created2 = await host2.window.CoopSession.startAsHost('alice', 'Alice');
        const reloadedHost = setupClient('bob', 'bobS', 'bob-token', hostSave);
        assert.equal(reloadedHost.window.CoopSession.getState().teamId, null);
        await reloadedHost.window.CoopSession.leave(created2.id);
        assert.equal(root.coopDirect?.teams?.[created2.id]?.meta?.state, 'left');
        assert.equal(root.coopDirect?.accounts?.bob?.myTeam, undefined);
        host2.dom.window.close();
        reloadedHost.dom.window.close();
    } finally {
        await host.window.CoopSession?.leave?.().catch(() => {});
        await guest.window.CoopSession?.leave?.().catch(() => {});
        host.dom.window.close();
        guest.dom.window.close();
    }
});

test('Regression: joinAsGuest scheitert nicht bei synchronem sendHeartbeat und #coop-hud bleibt in #main-content', async () => {
    const now = Date.now();
    const [a, b] = ['alice', 'bob'].sort();
    const hostSave = {
        playerName: 'Bob',
        saveSlot: 0,
        worldSeed: 202,
        hp: 100, maxHp: 100, caps: 50, xp: 0, lvl: 2,
        sector: {x: 4, y: 5},
        player: {x: 25, y: 25},
        view: 'friends',
        stats: {STR: 6, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5},
        inventory: [{id: 'stimpack', count: 1}],
        equip: {weapon: {id: 'pistol_10mm', dmg: 8, ammoType: 'ammo'}, body: {id: 'vault_suit', armor: 2}, head: null},
        quests: ['q1'],
    };
    const guestSave = {
        playerName: 'Alice',
        saveSlot: 0,
        worldSeed: 101,
        hp: 85, maxHp: 90, caps: 20, xp: 0, lvl: 1,
        sector: {x: 0, y: 0},
        player: {x: 10, y: 10},
        view: 'friends',
        stats: {STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5},
        inventory: [{id: 'stimpack', count: 1}],
        equip: {weapon: {id: 'pistol_10mm', dmg: 8, ammoType: 'ammo'}, body: {id: 'vault_suit', armor: 2}, head: null},
        quests: ['q1'],
    };
    const root = {
        sessions: {bob: {id: 'bobS'}, alice: {id: 'aliceS'}},
        players: {
            bob: {_session: 'bobS', lastSeen: now, name: 'Bob', sector: {x: 4, y: 5}},
            alice: {_session: 'aliceS', lastSeen: now, name: 'Alice', sector: {x: 1, y: 2}},
        },
        experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: 'bob'}}},
        saves: {bob: {'0': clone(hostSave)}, alice: {'0': clone(guestSave)}},
    };
    const {db} = createScopedRtdbMock(root, () => now);

    const makeClient = (uid, sessionId, initialSave) => {
        const loaded = loadBundle(bundle);
        const w = loaded.window;
        w.document.body.innerHTML = '<div id="pipboy-case"><div id="game-screen"><header id="game-header"></header><div id="main-content"><div id="main-panel"></div></div></div></div>';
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
        w.indexedDB = {
            open(name, ver) {
                const realReq = rawIdb.open(name, ver);
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => { out.result = gr.result === undefined ? undefined : w.JSON.parse(JSON.stringify(gr.result)); out.onsuccess?.({target: out}); };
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
                    createObjectStore: (...args) => idb.createObjectStore(...args),
                    transaction(s, mode) {
                        const tx = idb.transaction(s, mode);
                        const outTx = {
                            objectStore: n => wrapStore(tx.objectStore(n)),
                            set oncomplete(fn) { tx.oncomplete = fn; },
                            set onerror(fn) { tx.onerror = fn; },
                            set onabort(fn) { tx.onabort = fn; },
                            get error() { return tx.error; },
                        };
                        return outTx;
                    },
                    close: () => idb.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        const m = map();
        w.Game.MAP_W = 50; w.Game.MAP_H = 50; w.Game.WORLD_W = 10; w.Game.WORLD_H = 10;
        w.Game.state = clone(initialSave);
        w.Game.state.currentMap = clone(m);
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
        w.Game.worldData = {[`${initialSave.sector.x},${initialSave.sector.y}`]: {layout: clone(m), biome: 'wasteland'}};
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
        w.Network.auth = {currentUser: {uid, getIdToken: async () => `${uid}-t`}};
        w.Network.flushSavesForSlot = async () => {};
        w.Network.db = db;
        return loaded;
    };

    const host = makeClient('bob', 'bobS', hostSave);
    const guest = makeClient('alice', 'aliceS', guestSave);
    assert.equal(typeof guest.window.Network.sendHeartbeat()?.then, 'function');
    guest.window.Network.sendHeartbeat = () => undefined;

    try {
        await host.window.CoopSession.startAsHost('alice', 'Alice');
        const hud = host.window.document.getElementById('coop-hud');
        const mainContent = host.window.document.getElementById('main-content');
        const mainPanel = host.window.document.getElementById('main-panel');
        assert.ok(hud, '#coop-hud muss gerendert sein');
        assert.equal(hud.parentElement, mainContent, '#coop-hud muss innerhalb von #main-content liegen');
        assert.equal(hud.nextElementSibling, mainPanel, '#coop-hud muss vor #main-panel sitzen');
        assert.equal(hud.classList.contains('coop-hud-inline'), true);

        const found = await guest.window.CoopSession.findMyTeam();
        await guest.window.CoopSession.joinAsGuest(found);
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'active' &&
            guest.window.CoopSession.getState().phase === 'active',
            'Trupp-Beitritt muss auch bei synchronem sendHeartbeat funktionieren'
        );

        // Side-Drawer einklappen/ausklappen und Trupp-Chat zwischen Host & Gast testen
        const hostHud = host.window.document.getElementById('coop-hud');
        const guestHud = guest.window.document.getElementById('coop-hud');
        assert.equal(hostHud.classList.contains('coop-hud-collapsed'), true, 'Aktiver Trupp startet eingeklappt als schmale Seitenleiste');
        host.window.document.getElementById('coop-drawer-tab').click();
        assert.equal(hostHud.classList.contains('coop-hud-collapsed'), false, 'Klick auf Griffleiste klappt Seitenleiste aus');

        const chatInput = host.window.document.getElementById('coop-chat-input');
        chatInput.value = 'Hallo Partner!';
        host.window.document.getElementById('coop-chat-send').click();
        await waitFor(() =>
            (guest.window.CoopSession.getState().chat || []).some(m => m.text === 'Hallo Partner!'),
            'Gast muss Trupp-Chat-Nachricht empfangen'
        );
        const firstTeamId = host.window.CoopSession.getState().teamId;
        assert.ok(Object.keys(root.coopDirect?.teams?.[firstTeamId]?.chat || {}).length >= 1, 'Chat muss im dedizierten RTDB-Kanal landen');
        assert.ok(guest.window.CoopSession.getState().unreadChat >= 1, 'Eingeklappter Gast erhält Ungelesen-Zähler');
        assert.ok(guestHud.querySelector('#coop-chat-toast'), 'Eingeklappter Gast sieht Chat-Hinweis');
        guest.window.document.getElementById('coop-drawer-tab').click();
        assert.equal(guest.window.CoopSession.getState().unreadChat, 0, 'Ausklappen setzt Ungelesen-Zähler zurück');

        // Sauberes Verlassen und erneuter zweiter Beitritt ohne Journal-Altlasten
        await host.window.CoopSession.leave();
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'idle' &&
            guest.window.CoopSession.getState().phase === 'idle',
            'Beide müssen nach Leave sauber in idle landen'
        );
        assert.equal(guest.window.CoopReloadBarrier.isBlocked(), false, 'Boot-Sperre muss nach sauberem Verlassen aufgehoben sein');

        await host.window.CoopSession.startAsHost('alice', 'Alice');
        const found2 = await guest.window.CoopSession.findMyTeam();
        await guest.window.CoopSession.joinAsGuest(found2);
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'active' &&
            guest.window.CoopSession.getState().phase === 'active',
            'Zweiter Trupp-Beitritt nacheinander muss fehlerfrei gelingen'
        );

        // Big Moves (v14.0.76): Partner-Vitalwerte, Taktik-Ping, Schnell-Funk & Koop-Truhe
        await waitFor(() => Boolean(
            host.window.document.getElementById('coop-partner-vitals') &&
            guest.window.document.getElementById('coop-partner-vitals')
        ), 'Partner-Vitalleiste muss im Koop-HUD sichtbar werden');
        assert.match(host.window.document.getElementById('coop-partner-vitals').textContent, /TP/);

        await host.window.CoopSession.sendPing();
        assert.ok(host.window.CoopSession.getMyPing(), 'Eigener Ping muss aktiv sein');
        await waitFor(() => Boolean(guest.window.CoopSession.getPartnerPing()), 'Partner muss Taktik-Ping empfangen');

        host.window.Game.state.currentMap[25][26] = 'X';
        guest.window.Game.state.currentMap[25][26] = 'X';
        const capsBefore = Number(host.window.Game.state.caps) || 0;
        assert.equal(host.window.CoopSession.move(1, 0), true, 'Schritt auf Koop-Truhe X muss akzeptiert werden');
        await waitFor(() =>
            host.window.Game.state.currentMap[25][26] === '.' &&
            guest.window.Game.state.currentMap[25][26] === '.',
            'Geöffnete Koop-Truhe X muss für beide zu . werden'
        );
        assert.ok(host.window.Game.state.caps >= capsBefore, 'Koop-Truhe darf Kronkorken-Bestand nicht verringern');
        const activeTeamId = host.window.CoopSession.getState().teamId;
        assert.ok(root.coopDirect?.teams?.[activeTeamId]?.pings?.bob, 'Ping muss im dedizierten RTDB-Kanal landen');
        assert.ok(root.coopDirect?.teams?.[activeTeamId]?.chests?.['4_5_26_25'], 'Truhe muss atomar unter chests/$key verbucht sein');
        assert.ok(Object.keys(root.coopDirect?.teams?.[activeTeamId]?.events || {}).length >= 1, 'Trupp-Ereignis muss unter events/$eventId landen');
    } finally {
        await host.window.CoopSession?.leave?.().catch(() => {});
        await guest.window.CoopSession?.leave?.().catch(() => {});
        host.dom.window.close();
        guest.dom.window.close();
    }
});

test('Char-Select-Wiederherstellung löst verbliebene Gast-Sperren automatisch oder per Recovery-Button', async () => {
    const loaded = loadBundle(bundle);
    const w = loaded.window;
    w.document.body.innerHTML = `
        <div id="char-select-screen" style="display:none">
            <div id="char-coop-recovery-banner" class="hidden">
                <div id="char-coop-recovery-text"></div>
                <button id="btn-char-coop-recover" type="button">WIEDERHERSTELLEN</button>
            </div>
            <div id="char-slots-list"></div>
        </div>
        <div id="login-screen"></div>
        <div id="login-status"></div>
        <div id="game-screen" class="hidden"></div>
    `;
    w.UI.els = {
        loginScreen: w.document.getElementById('login-screen'),
        loginStatus: w.document.getElementById('login-status'),
        charSelectScreen: w.document.getElementById('char-select-screen'),
        charSlotsList: w.document.getElementById('char-slots-list'),
        gameScreen: w.document.getElementById('game-screen'),
    };
    w.UI.stoppeAfkSchutz = () => {};
    w.UI.showLoadingSequence = async () => {};
    w.Game.init = save => { w.Game.state = clone(save); };
    w.Network.active = true;
    w.Network.myId = 'alice';
    w.Network.sessionId = 'aliceS';
    w.Network.auth = {currentUser: {uid: 'alice'}};
    const saves = {0: makePlayerSave({name: 'Alice', seed: 101, sector: {x: 1, y: 2}, x: 10, y: 12})};

    try {
        // Fall 1: Verwaister Boot-Marker ohne aktives IndexedDB-Journal -> automatische Bereinigung
        w.localStorage.setItem('pipboy.coop.guest-recovery.v1', '{kaputt');
        assert.equal(w.CoopReloadBarrier.isBlocked(), true);
        w.UI.renderCharacterSelection(saves);
        await waitFor(() => w.CoopReloadBarrier.isBlocked() === false, 'Verwaister Marker muss in Char-Select automatisch bereinigt werden');
        const banner = w.document.getElementById('char-coop-recovery-banner');
        assert.equal(banner.classList.contains('hidden'), true, 'Banner muss nach erfolgreicher Bereinigung versteckt sein');

        // Fall 2: Fremde/nicht automatisch auflösbare Sperre -> Banner & manueller Entsperr-Button
        const realIndexedDb = new IDBFactory();
        Object.defineProperty(w, 'indexedDB', {configurable: true, value: realIndexedDb});
        await new Promise((resolve, reject) => {
            const req = realIndexedDb.open('pipboy-coop-slot-journal-v1', 1);
            req.onupgradeneeded = () => {
                if (!req.result.objectStoreNames.contains('state')) req.result.createObjectStore('state');
            };
            req.onsuccess = () => {
                const tx = req.result.transaction('state', 'readwrite');
                tx.objectStore('state').put({
                    version: 1,
                    marker: {account: 'other-user', slot: 0, phase: 'active', lockId: 'a'.repeat(32), digest: 'b'.repeat(64)},
                    pending: null,
                }, 'journal');
                tx.oncomplete = () => { req.result.close(); resolve(); };
                tx.onerror = () => reject(tx.error);
            };
            req.onerror = () => reject(req.error);
        });
        w.localStorage.setItem('pipboy.coop.guest-recovery.v1', JSON.stringify({account: 'other-user', slot: 0}));
        w.UI.renderCharacterSelection(saves);
        await waitFor(() =>
            !banner.classList.contains('hidden') &&
            w.document.getElementById('btn-char-coop-recover').disabled === false,
            'Bei fremdem Marker muss das Recovery-Banner mit aktivem Button erscheinen'
        );
        w.document.getElementById('btn-char-coop-recover').click();
        await waitFor(() => w.CoopReloadBarrier.isBlocked() === false, 'Manueller Recovery-Button muss die Sperre lösen');
        assert.equal(banner.classList.contains('hidden'), true, 'Banner muss nach manuellem Entsperren verschwinden');
    } finally {
        loaded.dom.window.close();
    }
});

test('Firebase-Coop-Client verhindert permission_denied bei positionSeq-Cache-Miss und idempotentem leave/join', async () => {
    let nowMs = 1_700_000_000_000;
    const teamId = 'a'.repeat(32);
    const root = {
        sessions: {alice: {id: 'S_ALICE'}, bob: {id: 'S_BOB'}},
        coopDirect: {
            teams: {
                [teamId]: {
                    meta: {
                        id: teamId,
                        host: 'alice',
                        guest: 'bob',
                        state: 'active',
                        until: nowMs + 60_000,
                        session: 'S_ALICE',
                    },
                    positionSeq: 2,
                },
            },
        },
    };
    const permissionErrors = [];
    let forceFirstTransactionNull = true;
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
            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
            cur = cur[parts[i]];
        }
        const last = parts[parts.length - 1];
        if (val === null || val === undefined) delete cur[last];
        else cur[last] = clone(val);
    };
    const bobNetwork = {
        active: true,
        myId: 'bob',
        sessionId: 'S_BOB',
        auth: {currentUser: {uid: 'bob'}},
        db: {
            ref(path) {
                const parts = normalizePath(path);
                return {
                    on(_ev, cb) {
                        queueMicrotask(() => cb?.({exists: () => getAt(parts) !== null, val: () => getAt(parts)}));
                        return cb;
                    },
                    off() {},
                    async once() {
                        const v = getAt(parts);
                        return {exists: () => v !== null, val: () => v};
                    },
                    async set(val) {
                        setAt(parts, val);
                    },
                    async transaction(updater) {
                        const real = getAt(parts);
                        // Simuliere optimistischen null-Cache-Miss des Firebase-Web-SDKs beim 1. Callback
                        const input = (parts.at(-1) === 'positionSeq' && forceFirstTransactionNull)
                            ? (forceFirstTransactionNull = false, null)
                            : clone(real);
                        const next = updater(input);
                        if (next === undefined) return {committed: false, snapshot: {val: () => real}};
                        // Strenge Nachbildung der RTDB-Regeln:
                        if (parts.at(-1) === 'positionSeq') {
                            const expected = real === null ? 1 : real + 1;
                            if (root.coopDirect.teams[teamId].meta.state !== 'active' || next !== expected) {
                                const err = new Error('permission_denied');
                                err.code = 'PERMISSION_DENIED';
                                permissionErrors.push(err);
                                throw err;
                            }
                        }
                        if (parts.at(-1) === 'meta') {
                            const prev = real;
                            if ((prev.state === 'left' || prev.state === 'ended') || next.session !== 'S_BOB') {
                                const err = new Error('permission_denied');
                                err.code = 'PERMISSION_DENIED';
                                permissionErrors.push(err);
                                throw err;
                            }
                        }
                        setAt(parts, next);
                        return {committed: true, snapshot: {val: () => getAt(parts)}};
                    },
                };
            },
        },
    };

    const client = createFirebaseCoopClient({
        network: bobNetwork,
        identity: {check() {}},
        now: () => nowMs,
        crypto: webcrypto,
    });

    const seq = await client.reservePosition(teamId);
    assert.equal(seq, 3, 'Trotz erstem null-Cache-Miss muss positionSeq sauber 3 statt 1 reservieren');
    assert.equal(permissionErrors.length, 0, 'Kein permission_denied bei positionSeq durch Cache-Miss');

    // Team wurde inzwischen durch Partner auf 'left' (mit fremder Session) gesetzt -> leave darf KEIN permission_denied werfen
    root.coopDirect.teams[teamId].meta = {
        ...root.coopDirect.teams[teamId].meta,
        state: 'left',
        leftBy: 'alice',
        session: 'S_ALICE',
    };
    const leaveRes = await client.send({operationId: 'b'.repeat(32), action: 'leave', input: {id: teamId}});
    assert.equal(leaveRes.state, 'left');
    assert.equal(permissionErrors.length, 0, 'Idempotentes leave darf bei bereits geschlossenem Team kein permission_denied auslösen');
});

test('joinAsGuest bleibt bei offenem Tutorial und konkurrierendem Save-Versuch in friends konsistent mit Cloud-Save', async () => {
    let nowMs = 1_700_000_000_000;
    const [a, b] = ['alice', 'bob'].sort();
    const aliceSave = makePlayerSave({name: 'Alice', seed: 101, sector: {x: 1, y: 2}, x: 10, y: 12});
    const bobSave = makePlayerSave({name: 'Bob', seed: 202, sector: {x: 1, y: 2}, x: 20, y: 22});
    const root = {
        sessions: {alice: {id: 'aliceS'}, bob: {id: 'bobS'}},
        players: {
            alice: {_session: 'aliceS', lastSeen: nowMs, name: 'Alice', sector: {x: 1, y: 2}},
            bob: {_session: 'bobS', lastSeen: nowMs, name: 'Bob', sector: {x: 1, y: 2}},
        },
        experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: 'alice'}}},
        saves: {alice: {'0': clone(aliceSave)}, bob: {'0': clone(bobSave)}},
    };
    const rtdb = createScopedRtdbMock(root, () => nowMs);
    // Echtes Firebase RTDB liefert dichte 0..N-Arrays als Arrays zurück (im Mock oben wird
    // für Test 1–3 `w.Game.saveGame` überschrieben; hier testen wir den echten `Game.saveGame`-Pfad).
    const baseDb = rtdb.db;
    const arraySafeDb = {
        ref(path) {
            const inner = baseDb.ref(path);
            if (!path.startsWith('saves/')) return inner;
            const parts = path.split('/').filter(Boolean);
            const stripKeepingDenseArrays = val => {
                if (val === null || val === undefined) return undefined;
                if (Array.isArray(val)) {
                    const arr = val.map(stripKeepingDenseArrays).filter(x => x !== undefined);
                    return arr.length ? arr : undefined;
                }
                if (typeof val === 'object') {
                    const out = {};
                    for (const [k, v] of Object.entries(val)) {
                        const c = stripKeepingDenseArrays(v);
                        if (c !== undefined) out[k] = c;
                    }
                    return Object.keys(out).length ? out : undefined;
                }
                return val;
            };
            return {
                ...inner,
                async set(val) {
                    const next = stripKeepingDenseArrays(val);
                    let cur = root;
                    for (let i = 0; i < parts.length - 1; i++) {
                        if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
                        cur = cur[parts[i]];
                    }
                    const last = parts[parts.length - 1];
                    if (next === undefined) delete cur[last];
                    else cur[last] = clone(next);
                },
            };
        },
    };
    const aliceLoad = loadBundle(bundle);
    const bobLoad = loadBundle(bundle);
    const aw = aliceLoad.window;
    const bw = bobLoad.window;

    const patchEnv = (w, uid, name, save) => {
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
        w.indexedDB = {
            open(idbName, ver) {
                const realReq = rawIdb.open(idbName, ver);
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
                const wrapDb = d => ({
                    objectStoreNames: d.objectStoreNames,
                    createObjectStore: (...args) => d.createObjectStore(...args),
                    transaction(names, mode) {
                        const tx = d.transaction(names, mode);
                        const wrapTx = {objectStore: n => wrapStore(tx.objectStore(n)), set oncomplete(fn) { tx.oncomplete = fn; }, set onerror(fn) { tx.onerror = fn; }, set onabort(fn) { tx.onabort = fn; }};
                        return wrapTx;
                    },
                    close: () => d.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        w.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
        w.Network.active = true;
        w.Network.myId = uid;
        w.Network.myDisplayName = name;
        w.Network.sessionId = `${uid}S`;
        w.Network.auth = {currentUser: {uid, email: `${uid}@example.test`}};
        w.Network.db = arraySafeDb;
        w.Network.updateHighscore = () => {};
        w.Network.sendHeartbeat = () => Promise.resolve();
        if (w.Social) w.Social.automatischRegistrieren = async () => {};
        w.Game.MAP_W = 50;
        w.Game.MAP_H = 50;
        w.Game.WORLD_W = 10;
        w.Game.WORLD_H = 10;
        w.Game.state = w.JSON.parse(JSON.stringify(save));
        w.Game.worldData = w.JSON.parse(JSON.stringify({'1,2': {layout: map(), biome: 'wasteland'}}));
        w.Game.state.currentMap = w.Game.worldData['1,2'].layout;
        w.Game.renderStaticMap = () => {};
        w.Game.draw = () => {};
        w.UI.update = () => {};
        w.UI.log = () => {};
        w.UI.stopJoystick = () => {};
    };

    try {
        patchEnv(aw, 'alice', 'Alice', aliceSave);
        patchEnv(bw, 'bob', 'Bob', bobSave);
        bw.Game.state.view = 'friends';
        bw.Game.state.inDialog = false;
        bw.Tutorial = {offen: true, aktionLaeuft: false, ausblenden() { this.offen = false; }};
        bw.UI.switchView = async v => {
            bw.Game.state.view = v;
            bw.Game.saveGame();
        };

        await aw.CoopSession.startAsHost('bob', 'Bob');
        const invite = await bw.CoopSession.findMyTeam();
        assert.ok(invite);

        const intruder = setInterval(() => { bw.Game.saveGame(true); }, 10);
        try {
            await bw.CoopSession.joinAsGuest(invite);
        } finally {
            clearInterval(intruder);
        }
        await waitFor(() => aw.CoopSession.getState().phase === 'active' && bw.CoopSession.getState().phase === 'active');
        assert.equal(bw.Tutorial.offen, false, 'Offenes Tutorial muss beim Koop-Beitritt ausgeblendet werden');

        await bw.CoopSession.leave().catch(() => {});
        await aw.CoopSession.leave().catch(() => {});
        await bw.Network.flushSavesForSlot(0).catch(() => {});
        await aw.Network.flushSavesForSlot(0).catch(() => {});
    } finally {
        aliceLoad.dom.window.close();
        bobLoad.dom.window.close();
    }
});

test('joinAsGuest bereinigt Pre-Swap-Fehler ohne schwarzen Lockscreen und create() rollt Invite-Fehler sauber zurück', async () => {
    const dbState = {
        sessions: {
            alice: {id: 'aliceS', lastSeen: Date.now()},
            bob: {id: 'bobS', lastSeen: Date.now()},
        },
        saves: {alice: {}, bob: {}},
        experimentalFriendPairs: {alice: {bob: {status: 'accepted'}}},
        coopDirect: {teams: {}, invites: {}, accounts: {}},
    };
    const {db} = createScopedRtdbMock(dbState, () => Date.now());
    const denyDb = {
        ref(path) {
            const inner = db.ref(path);
            return {
                ...inner,
                once: (...a) => inner.once(...a),
                on: (...a) => inner.on(...a),
                off: (...a) => inner.off(...a),
                transaction: (...a) => inner.transaction(...a),
                async set(val) {
                    if (String(path).startsWith('coopDirect/invites/bob/')) {
                        const err = new Error('PERMISSION_DENIED: Permission denied');
                        err.code = 'PERMISSION_DENIED';
                        throw err;
                    }
                    return inner.set(val);
                },
            };
        },
    };

    const aliceLoad = loadBundle(bundle);
    const aw = aliceLoad.window;
    try {
        const realUint8 = Uint8Array;
        const origArrayBuffer = aw.ArrayBuffer;
        const origUint8 = aw.Uint8Array;
        Object.defineProperty(aw, 'crypto', {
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
        aw.TextEncoder = TextEncoder;
        aw.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        aw.indexedDB = {
            open(idbName, ver) {
                const realReq = rawIdb.open(idbName, ver);
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => {
                            out.result = gr.result === undefined ? undefined : aw.JSON.parse(JSON.stringify(gr.result));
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
                const wrapDb = d => ({
                    objectStoreNames: d.objectStoreNames,
                    createObjectStore: (...args) => d.createObjectStore(...args),
                    transaction(names, mode) {
                        const tx = d.transaction(names, mode);
                        return {objectStore: n => wrapStore(tx.objectStore(n)), set oncomplete(fn) { tx.oncomplete = fn; }, set onerror(fn) { tx.onerror = fn; }, set onabort(fn) { tx.onabort = fn; }};
                    },
                    close: () => d.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        aw.PipDialog = {alert: async () => true, info: async () => true};
        aw.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
        const aliceSave = {
            saveSlot: 0,
            playerName: 'Alice',
            worldSeed: 111,
            view: 'map',
            inDialog: false,
            sector: {x: 1, y: 2},
            player: {x: 3, y: 4},
            lvl: 2,
            xp: 10,
            hp: 100,
            maxHp: 100,
            caps: 15,
            inventory: [],
            explored: {'1,2': 1},
            quests: [],
            stats: {str: 5, per: 5, end: 5, cha: 5, int: 5, agi: 5, lck: 5},
            isGameOver: false,
        };
        dbState.saves.alice['0'] = JSON.parse(JSON.stringify(aliceSave));
        aw.Game.MAP_W = 50; aw.Game.MAP_H = 50; aw.Game.WORLD_W = 10; aw.Game.WORLD_H = 10;
        aw.Game.state = aw.JSON.parse(JSON.stringify(aliceSave));
        aw.Game.worldData = aw.JSON.parse(JSON.stringify({'1,2': {layout: map(), biome: 'wasteland'}}));
        aw.Game.state.currentMap = aw.Game.worldData['1,2'].layout;
        aw.Game.renderStaticMap = () => {};
        aw.Game.draw = () => {
            if (aw.WorldWeather?.ensureState) aw.WorldWeather.ensureState(aw.Game.state);
        };
        aw.UI.update = () => {};
        aw.UI.log = () => {};
        aw.UI.stopJoystick = () => {};
        aw.Network.active = true;
        aw.Network.myId = 'alice';
        aw.Network.myDisplayName = 'Alice';
        aw.Network.sessionId = 'aliceS';
        aw.Network.auth = {currentUser: {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't'}};
        aw.Network.flushSavesForSlot = async () => {};
        aw.Network.sendHeartbeat = async () => {};
        aw.Network.updateHighscore = () => {};
        aw.Network.db = denyDb;

        // 1) Create-Fehler auf invites rollt myTeam & meta zurück statt hängendem Trupp
        await assert.rejects(aw.CoopSession.startAsHost('bob', 'Bob'), /Koop-Einladung konnte nicht zugestellt werden/);
        assert.equal(dbState.coopDirect.accounts.alice?.myTeam || null, null);
        const createdMeta = Object.values(dbState.coopDirect.teams || {})[0]?.meta;
        assert.equal(createdMeta?.state, 'ended');

        // 2) Simulierter Pre-Swap-Fehler in acquireLabSlot -> kein schwarzer Lockscreen, keine hängende Save-/Reload-Sperre
        const bobLoad = loadBundle(bundle);
        const bw = bobLoad.window;
        try {
            Object.defineProperty(bw, 'crypto', {configurable: true, value: aw.crypto});
            bw.TextEncoder = TextEncoder;
            bw.TextDecoder = TextDecoder;
            bw.indexedDB = aw.indexedDB;
            bw.PipDialog = {alert: async () => true, info: async () => true};
            bw.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
            const bobSave = {...aliceSave, playerName: 'Bob', worldSeed: 222};
            dbState.saves.bob['0'] = JSON.parse(JSON.stringify(bobSave));
            bw.Game.MAP_W = 50; bw.Game.MAP_H = 50; bw.Game.WORLD_W = 10; bw.Game.WORLD_H = 10;
            bw.Game.state = bw.JSON.parse(JSON.stringify(bobSave));
            bw.Game.worldData = bw.JSON.parse(JSON.stringify({'1,2': {layout: map(), biome: 'wasteland'}}));
            bw.Game.state.currentMap = bw.Game.worldData['1,2'].layout;
            bw.Game.renderStaticMap = () => {};
            bw.Game.draw = () => {};
            bw.UI.update = () => {};
            bw.UI.log = () => {};
            bw.UI.stopJoystick = () => {};
            bw.Network.active = true;
            bw.Network.myId = 'bob';
            bw.Network.myDisplayName = 'Bob';
            bw.Network.sessionId = 'bobS';
            bw.Network.auth = {currentUser: {uid: 'bob', email: 'bob@example.test', getIdToken: async () => 't'}};
            bw.Network.flushSavesForSlot = async () => {};
            bw.Network.sendHeartbeat = async () => {};
            bw.Network.updateHighscore = () => {};
            bw.Network.db = createScopedRtdbMock(dbState, () => Date.now()).db;
            dbState.experimentalFriendPairs.alice.bob.status = 'accepted';

            await bw.CoopSession.startAsHost('alice', 'Alice');
            const origRef = db.ref.bind(db);
            aw.Network.db = {
                ref(path) {
                    const r = origRef(path);
                    if (String(path) === 'coopDirect/accounts/alice/slots/0') {
                        return {
                            ...r,
                            set: async () => { throw new Error('Heimatstand weicht vom Cloud-Save ab.'); },
                        };
                    }
                    return r;
                },
            };
            const invite = await aw.CoopSession.findMyTeam();
            assert.ok(invite);

            await assert.rejects(
                aw.CoopSession.joinAsGuest(invite),
                /Heimatstand weicht vom Cloud-Save ab/
            );
            assert.equal(aw.CoopInputGuard.isLocked(), false, `CoopInputGuard gesperrt: save=${aw.CoopSaveGuard.isLocked()}, barrier=${aw.CoopReloadBarrier.isBlocked()}, lastErr=${aw.CoopSession.getState().lastError}, slot=${JSON.stringify(dbState.coopDirect.accounts.alice?.slots)}`);
            assert.equal(aw.CoopSaveGuard.isLocked(), false, 'CoopSaveGuard darf nach Pre-Swap-Fehler nicht gesperrt bleiben');
            assert.equal(aw.CoopReloadBarrier.isBlocked(), false, 'CoopReloadBarrier darf nach Pre-Swap-Fehler nicht blockiert bleiben');
            assert.equal(aw.document.querySelector('.coop-transition-lock'), null);
            assert.doesNotThrow(() => aw.Game.saveGame(true), 'Normales Speichern muss nach abgebrochenem Beitritt weiter funktionieren');
            await bw.CoopSession.leave().catch(() => {});
        } finally {
            bobLoad.dom.window.close();
        }
    } finally {
        aliceLoad.dom.window.close();
    }
});

test('joinAsGuest synchronisiert normalisierte Home-Felder (WorldWeather/Navigation) ohne Cloud-Save-Mismatch', async () => {
    const dbState = {
        sessions: {alice: {id: 'sess-alice', lastSeen: Date.now()}, bob: {id: 'sess-bob', lastSeen: Date.now()}},
        players: {alice: {name: 'Alice', _session: 'sess-alice', lastSeen: Date.now()}, bob: {name: 'Bob', _session: 'sess-bob', lastSeen: Date.now()}},
        saves: {},
        experimentalFriendPairs: {alice: {bob: {sender: 'alice', status: 'accepted', session: 'sess-alice'}}},
        coopDirect: {accounts: {}, teams: {}, invites: {}},
    };
    const attachRuntime = win => {
        const realUint8 = Uint8Array;
        const origArrayBuffer = win.ArrayBuffer;
        const origUint8 = win.Uint8Array;
        Object.defineProperty(win, 'crypto', {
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
        win.TextEncoder = TextEncoder;
        win.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        win.indexedDB = {
            open(idbName, ver) {
                const realReq = rawIdb.open(idbName, ver);
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => {
                            out.result = gr.result === undefined ? undefined : win.JSON.parse(JSON.stringify(gr.result));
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
                const wrapDb = d => ({
                    objectStoreNames: d.objectStoreNames,
                    createObjectStore: (...args) => d.createObjectStore(...args),
                    transaction(names, mode) {
                        const tx = d.transaction(names, mode);
                        return {objectStore: n => wrapStore(tx.objectStore(n)), set oncomplete(fn) { tx.oncomplete = fn; }, set onerror(fn) { tx.onerror = fn; }, set onabort(fn) { tx.onabort = fn; }};
                    },
                    close: () => d.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        win.PipDialog = {alert: async () => true, info: async () => true};
        win.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
    };

    const aliceLoad = loadBundle(bundle);
    const aw = aliceLoad.window;
    attachRuntime(aw);
    try {
        // Alice besitzt im RAM String-Koordinaten in nav, leere Arrays/Objekte und veraltetes view;
        // saveAndFlush + applyCloudSave normalisieren das sauber bevor verifyMatch und acquireLabSlot laufen.
        aw.Game.MAP_W = 50; aw.Game.MAP_H = 50; aw.Game.WORLD_W = 10; aw.Game.WORLD_H = 10;
        aw.Game.state = aw.JSON.parse(JSON.stringify({
            saveSlot: 0,
            playerName: 'Alice',
            worldSeed: 12345,
            view: 'friends',
            inDialog: false,
            hp: 100,
            maxHp: 100,
            lvl: 4,
            xp: 0,
            caps: 40,
            ammo: 10,
            sector: {x: 6, y: 7},
            player: {x: 10, y: 10},
            nav: {x: '6', y: '7'},
            currentMap: map(),
            inventory: [],
            equip: {},
            stats: {str: 5, per: 5, end: 5, cha: 5, int: 5, agi: 5, lck: 5},
            activeQuests: [],
            completedQuests: [],
            isGameOver: false,
        }));
        aw.Game.worldData = aw.JSON.parse(JSON.stringify({'6,7': {biome: 'wasteland', layout: map()}}));
        aw.Game.draw = () => {};
        aw.Game.renderStaticMap = () => {};
        aw.UI.update = () => {};
        aw.UI.log = () => {};
        aw.UI.stopJoystick = () => {};
        aw.UI.switchView = async v => { aw.Game.state.view = v; };
        aw.Network.active = true;
        aw.Network.myId = 'alice';
        aw.Network.myDisplayName = 'Alice';
        aw.Network.sessionId = 'sess-alice';
        aw.Network.auth = {currentUser: {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't'}};
        aw.Network.sendHeartbeat = async () => {};
        aw.Network.updateHighscore = () => {};
        const {db: rawDb} = createScopedRtdbMock(dbState, () => Date.now());
        const stripLikeRealRtdb = val => {
            if (val === null || val === undefined) return undefined;
            if (Array.isArray(val)) {
                const next = val.map(stripLikeRealRtdb).filter(v => v !== undefined);
                return next.length ? next : undefined;
            }
            if (typeof val === 'object') {
                const out = {};
                for (const [k, v] of Object.entries(val)) {
                    const next = stripLikeRealRtdb(v);
                    if (next !== undefined) out[k] = next;
                }
                return Object.keys(out).length ? out : undefined;
            }
            return val;
        };
        const rtdbAwareDb = {
            ref(path) {
                const r = rawDb.ref(path);
                if (!String(path).startsWith('saves/')) return r;
                return {
                    ...r,
                    async set(val) {
                        const parts = String(path).split('/').filter(Boolean);
                        let cur = dbState;
                        for (let i = 0; i < parts.length - 1; i++) {
                            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
                            cur = cur[parts[i]];
                        }
                        const cleaned = stripLikeRealRtdb(JSON.parse(JSON.stringify(val)));
                        if (cleaned === undefined) delete cur[parts[parts.length - 1]];
                        else cur[parts[parts.length - 1]] = cleaned;
                    },
                };
            },
        };
        aw.Network.db = rtdbAwareDb;
        dbState.saves.alice = {'0': stripLikeRealRtdb({...JSON.parse(JSON.stringify(aw.Game.state)), _session: 'sess-alice', _lastSeen: Date.now()})};

        const bobLoad = loadBundle(bundle);
        const bw = bobLoad.window;
        attachRuntime(bw);
        try {
            bw.Game.MAP_W = 50; bw.Game.MAP_H = 50; bw.Game.WORLD_W = 10; bw.Game.WORLD_H = 10;
            bw.Game.state = bw.JSON.parse(JSON.stringify({
                saveSlot: 0,
                playerName: 'Bob',
                worldSeed: 99999,
                view: 'map',
                inDialog: false,
                hp: 120,
                maxHp: 120,
                lvl: 6,
                xp: 0,
                caps: 80,
                ammo: 20,
                sector: {x: 1, y: 4},
                player: {x: 20, y: 20},
                currentMap: map(),
                isGameOver: false,
            }));
            bw.Game.worldData = bw.JSON.parse(JSON.stringify({'1,4': {biome: 'city', layout: map()}}));
            bw.Game.draw = () => {};
            bw.Game.renderStaticMap = () => {};
            bw.UI.update = () => {};
            bw.UI.log = () => {};
            bw.UI.stopJoystick = () => {};
            bw.Network.active = true;
            bw.Network.myId = 'bob';
            bw.Network.myDisplayName = 'Bob';
            bw.Network.sessionId = 'sess-bob';
            bw.Network.auth = {currentUser: {uid: 'bob', email: 'bob@example.test', getIdToken: async () => 't'}};
            bw.Network.flushSavesForSlot = async () => {};
            bw.Network.sendHeartbeat = async () => {};
            bw.Network.updateHighscore = () => {};
            bw.Network.db = createScopedRtdbMock(dbState, () => Date.now()).db;
            dbState.saves.bob = {'0': {...JSON.parse(JSON.stringify(bw.Game.state)), _session: 'sess-bob', _lastSeen: Date.now()}};

            await bw.CoopSession.startAsHost('alice', 'Alice');
            const invite = await aw.CoopSession.findMyTeam();
            assert.ok(invite);

            const joined = await aw.CoopSession.joinAsGuest(invite);
            assert.equal(joined.state, 'active');
            assert.equal(aw.CoopSession.getState().phase, 'active');
            assert.equal(aw.Game.state.nav.x, 6);
            await aw.CoopSession.leave().catch(() => {});
            await bw.CoopSession.leave().catch(() => {});
        } finally {
            bobLoad.dom.window.close();
        }
    } finally {
        aliceLoad.dom.window.close();
    }
});

test('joinAsGuest bleibt bei isDirty=false, RTDB-Stripping und Render-Lesezugriffen konsistent', async () => {
    const dbState = {
        sessions: {alice: {id: 'sess-alice', lastSeen: Date.now()}, bob: {id: 'sess-bob', lastSeen: Date.now()}},
        players: {alice: {name: 'Alice', _session: 'sess-alice', lastSeen: Date.now()}, bob: {name: 'Bob', _session: 'sess-bob', lastSeen: Date.now()}},
        saves: {},
        experimentalFriendPairs: {alice: {bob: {sender: 'alice', status: 'accepted', session: 'sess-alice'}}},
        coopDirect: {accounts: {}, teams: {}, invites: {}},
    };
    const attachRuntime = win => {
        const realUint8 = Uint8Array;
        const origArrayBuffer = win.ArrayBuffer;
        const origUint8 = win.Uint8Array;
        Object.defineProperty(win, 'crypto', {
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
        win.TextEncoder = TextEncoder;
        win.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        win.indexedDB = {
            open(idbName, ver) {
                const realReq = rawIdb.open(idbName, ver);
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => {
                            out.result = gr.result === undefined ? undefined : win.JSON.parse(JSON.stringify(gr.result));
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
                const wrapDb = d => ({
                    objectStoreNames: d.objectStoreNames,
                    createObjectStore: (...args) => d.createObjectStore(...args),
                    transaction(names, mode) {
                        const tx = d.transaction(names, mode);
                        return {objectStore: n => wrapStore(tx.objectStore(n)), set oncomplete(fn) { tx.oncomplete = fn; }, set onerror(fn) { tx.onerror = fn; }, set onabort(fn) { tx.onabort = fn; }};
                    },
                    close: () => d.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        win.PipDialog = {alert: async () => true, info: async () => true};
        win.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
    };
    const aliceLoad = loadBundle(bundle);
    const aw = aliceLoad.window;
    let aliceCloudSaveCount = 0;

    const map = () => Array.from({length: 50}, (_, y) =>
        Array.from({length: 50}, (_, x) => (x === 0 || y === 0 || x === 49 || y === 49 ? '#' : '.'))
    );
    const stripLikeRealRtdb = val => {
        if (val === null || val === undefined) return undefined;
        if (Array.isArray(val)) {
            const next = val.map(stripLikeRealRtdb).filter(v => v !== undefined);
            return next.length ? next : undefined;
        }
        if (typeof val === 'object') {
            const out = {};
            for (const [k, v] of Object.entries(val)) {
                const next = stripLikeRealRtdb(v);
                if (next !== undefined) out[k] = next;
            }
            return Object.keys(out).length ? out : undefined;
        }
        return val;
    };

    attachRuntime(aw);
    try {
        aw.Game.MAP_W = 50; aw.Game.MAP_H = 50; aw.Game.WORLD_W = 10; aw.Game.WORLD_H = 10;
        aw.Game.isDirty = false;
        aw.Game.state = aw.JSON.parse(JSON.stringify({
            saveSlot: 0,
            playerName: 'Alice',
            worldSeed: 12345,
            view: 'map',
            inDialog: false,
            hp: 100,
            maxHp: 100,
            lvl: 4,
            xp: 0,
            caps: 40,
            ammo: 10,
            sector: {x: 6, y: 7},
            player: {x: 10, y: 10},
            nav: {x: '6', y: '7'},
            companions: {unlocked: [], active: null, xp: {}, mastery: [], stance: 'offensive'},
            currentMap: map(),
            inventory: [],
            equip: {},
            stats: {str: 5, per: 5, end: 5, cha: 5, int: 5, agi: 5, lck: 5},
            activeQuests: [],
            completedQuests: [],
            isGameOver: false,
        }));
        aw.Game.worldData = aw.JSON.parse(JSON.stringify({'6,7': {biome: 'wasteland', layout: map()}}));
        aw.Game.draw = () => {
            aw.CompanionSystem.getActive(aw.Game.state);
            aw.WorldWeather.getStatus(aw.Game.state);
        };
        aw.Game.renderStaticMap = () => {};
        aw.UI.update = () => {
            aw.Game.draw();
        };
        aw.UI.log = () => {};
        aw.UI.stopJoystick = () => {};
        aw.UI.switchView = async v => {
            aw.Game.state.view = v;
            aw.UI.update();
        };
        aw.Network.active = true;
        aw.Network.myId = 'alice';
        aw.Network.myDisplayName = 'Alice';
        aw.Network.sessionId = 'sess-alice';
        aw.Network.auth = {currentUser: {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't'}};
        aw.Network.sendHeartbeat = async () => {};
        aw.Network.updateHighscore = () => {};
        const {db: rawDb} = createScopedRtdbMock(dbState, () => Date.now());
        aw.Network.db = {
            ref(path) {
                const r = rawDb.ref(path);
                if (!String(path).startsWith('saves/')) return r;
                return {
                    ...r,
                    async set(val) {
                        if (String(path).startsWith('saves/alice/')) aliceCloudSaveCount++;
                        const parts = String(path).split('/').filter(Boolean);
                        let cur = dbState;
                        for (let i = 0; i < parts.length - 1; i++) {
                            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
                            cur = cur[parts[i]];
                        }
                        const cleaned = stripLikeRealRtdb(JSON.parse(JSON.stringify(val)));
                        if (cleaned === undefined) delete cur[parts[parts.length - 1]];
                        else cur[parts[parts.length - 1]] = cleaned;
                    },
                };
            },
        };
        // Cloud-Save startet absichtlich veraltet (altes _lastSeen, fehlendes weather, String-nav)
        // bei gleichzeitig gesetztem Game.isDirty = false im Client.
        dbState.saves.alice = {
            '0': stripLikeRealRtdb({
                ...JSON.parse(JSON.stringify(aw.Game.state)),
                _session: 'sess-alice-alt',
                _lastSeen: Date.now() - 60000,
                _userEmail: 'alice@example.test',
            }),
        };

        const bobLoad = loadBundle(bundle);
        const bw = bobLoad.window;
        attachRuntime(bw);
        try {
            bw.Game.MAP_W = 50; bw.Game.MAP_H = 50; bw.Game.WORLD_W = 10; bw.Game.WORLD_H = 10;
            bw.Game.state = bw.JSON.parse(JSON.stringify({
                saveSlot: 0,
                playerName: 'Bob',
                worldSeed: 99999,
                view: 'map',
                inDialog: false,
                hp: 120,
                maxHp: 120,
                lvl: 6,
                xp: 0,
                caps: 80,
                ammo: 20,
                sector: {x: 1, y: 4},
                player: {x: 20, y: 20},
                currentMap: map(),
                isGameOver: false,
            }));
            bw.Game.worldData = bw.JSON.parse(JSON.stringify({'1,4': {biome: 'city', layout: map()}}));
            bw.Game.draw = () => {};
            bw.Game.renderStaticMap = () => {};
            bw.UI.update = () => {};
            bw.UI.log = () => {};
            bw.UI.stopJoystick = () => {};
            bw.Network.active = true;
            bw.Network.myId = 'bob';
            bw.Network.myDisplayName = 'Bob';
            bw.Network.sessionId = 'sess-bob';
            bw.Network.auth = {currentUser: {uid: 'bob', email: 'bob@example.test', getIdToken: async () => 't'}};
            bw.Network.flushSavesForSlot = async () => {};
            bw.Network.sendHeartbeat = async () => {};
            bw.Network.updateHighscore = () => {};
            bw.Network.db = createScopedRtdbMock(dbState, () => Date.now()).db;
            dbState.saves.bob = {'0': {...JSON.parse(JSON.stringify(bw.Game.state)), _session: 'sess-bob', _lastSeen: Date.now()}};

            await bw.CoopSession.startAsHost('alice', 'Alice');
            const invite = await aw.CoopSession.findMyTeam();
            assert.ok(invite);

            const joined = await aw.CoopSession.joinAsGuest(invite);
            assert.equal(joined.state, 'active');
            assert.equal(aw.CoopSession.getState().phase, 'active');
            assert.ok(aliceCloudSaveCount >= 1, 'Cloud-Save muss trotz initialem isDirty=false geschrieben worden sein');
            assert.equal(aw.Game.state.nav.x, 6);
            // CompanionSystem.getActive darf den gestrippten Snapshot nicht nachtraeglich mutiert haben
            assert.equal(aw.Game.state.companions.unlocked, undefined);

            await aw.CoopSession.leave().catch(() => {});
            await bw.CoopSession.leave().catch(() => {});
        } finally {
            bobLoad.dom.window.close();
        }
    } finally {
        aliceLoad.dom.window.close();
    }
});

test('10. Fehlgeschlagener Gast-Beitritt nach Server-Lock rollt Overlay, SaveGuard & Boot-Fence sauber zurück und auth-Refresh stört nicht', async () => {
    const nowMs = Date.now();
    const dbState = {
        sessions: {alice: {id: 'sess-alice', lastSeen: nowMs}, bob: {id: 'sess-bob', lastSeen: nowMs}},
        players: {alice: {name: 'Alice', _session: 'sess-alice', lastSeen: nowMs}, bob: {name: 'Bob', _session: 'sess-bob', lastSeen: nowMs}},
        saves: {},
        experimentalFriendPairs: {alice: {bob: {sender: 'alice', status: 'accepted', session: 'sess-alice'}}},
        coopDirect: {accounts: {}, teams: {}, invites: {}},
    };
    const attachRuntime = (win, {hostAbortsBeforeSector = false, refreshUser = false} = {}) => {
        const realUint8 = Uint8Array;
        const origArrayBuffer = win.ArrayBuffer;
        const origUint8 = win.Uint8Array;
        Object.defineProperty(win, 'crypto', {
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
        win.TextEncoder = TextEncoder;
        win.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        win.indexedDB = {
            open(idbName, ver) {
                const realReq = rawIdb.open(idbName, ver);
                const wrapStore = store => ({
                    get(k) {
                        const gr = store.get(k);
                        const out = {result: undefined};
                        gr.onsuccess = () => { out.result = gr.result === undefined ? undefined : win.JSON.parse(JSON.stringify(gr.result)); out.onsuccess?.({target: out}); };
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
                const wrapDb = d => ({
                    objectStoreNames: d.objectStoreNames,
                    createObjectStore: (...args) => d.createObjectStore(...args),
                    transaction(names, mode) {
                        const tx = d.transaction(names, mode);
                        return {objectStore: n => wrapStore(tx.objectStore(n)), set oncomplete(fn) { tx.oncomplete = fn; }, set onerror(fn) { tx.onerror = fn; }, set onabort(fn) { tx.onabort = fn; }};
                    },
                    close: () => d.close(),
                });
                const proxy = {set onupgradeneeded(fn) { realReq.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { realReq.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { realReq.onerror = e => fn(e); }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(realReq.result); }});
                return proxy;
            },
        };
        win.PipDialog = {confirm: async () => false, alert: async () => true, info: async () => true};
        win.document.body.innerHTML = `<div id="main-content"><div id="view-container"><canvas id="game-canvas" width="200" height="200"></canvas></div></div>`;
        win.Game.MAP_W = 50; win.Game.MAP_H = 50; win.Game.WORLD_W = 10; win.Game.WORLD_H = 10;
        win.Game.draw = () => {};
        win.Game.renderStaticMap = () => {};
        win.UI.update = () => {};
        win.UI.log = () => {};
        win.UI.stopJoystick = () => {};
        win.UI.switchView = async v => { win.Game.state.view = v; };
        win.WorldGen = {setSeed: () => {}, getSectorBiome: () => 'wasteland'};
        const {db} = createScopedRtdbMock(dbState, () => nowMs);
        win.Network.db = {
            ref(path) {
                const base = db.ref(path);
                if (hostAbortsBeforeSector && path.startsWith('coopDirect/teams/') && path.endsWith('/sector')) {
                    return {
                        ...base,
                        once: async () => {
                            if (refreshUser) {
                                win.Network.auth.currentUser = {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't2'};
                            }
                            throw new Error('Simulierter Sektor-Abbruch nach Slot-Lock');
                        }
                    };
                }
                if (refreshUser && path.startsWith('coopDirect/teams/') && path.endsWith('/sector')) {
                    const origOnce = base.once.bind(base);
                    return {
                        ...base,
                        once: async (...args) => {
                            win.Network.auth.currentUser = {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't2'};
                            return origOnce(...args);
                        }
                    };
                }
                return base;
            }
        };
    };

    const setupAliceState = aw => {
        aw.Game.state = aw.JSON.parse(JSON.stringify({
            saveSlot: 0, playerName: 'Alice', worldSeed: 12345, view: 'friends', inDialog: false,
            hp: 100, maxHp: 100, lvl: 4, xp: 0, caps: 40, ammo: 10,
            sector: {x: 6, y: 7}, player: {x: 10, y: 10}, currentMap: map(), isGameOver: false,
        }));
        aw.Game.worldData = aw.JSON.parse(JSON.stringify({'6,7': {biome: 'wasteland', layout: map()}}));
        aw.Game.isDirty = false;
        aw.Game.saveGame = () => {
            dbState.saves.alice = dbState.saves.alice || {};
            dbState.saves.alice['0'] = JSON.parse(JSON.stringify(aw.Game.state));
        };
        aw.Network.active = true; aw.Network.myId = 'alice'; aw.Network.myDisplayName = 'Alice'; aw.Network.sessionId = 'sess-alice';
        aw.Network.auth = {currentUser: {uid: 'alice', email: 'alice@example.test', getIdToken: async () => 't'}};
        aw.Network.flushSavesForSlot = async () => {};
        aw.Network.sendHeartbeat = async () => {};
        aw.Network.updateHighscore = () => {};
    };
    const setupBobState = bw => {
        bw.Game.state = bw.JSON.parse(JSON.stringify({
            saveSlot: 0, playerName: 'Bob', worldSeed: 99999, view: 'map', inDialog: false,
            hp: 120, maxHp: 120, lvl: 6, xp: 0, caps: 80, ammo: 20,
            sector: {x: 1, y: 4}, player: {x: 20, y: 20}, currentMap: map(), isGameOver: false,
        }));
        bw.Game.worldData = bw.JSON.parse(JSON.stringify({'1,4': {biome: 'city', layout: map()}}));
        bw.Network.active = true; bw.Network.myId = 'bob'; bw.Network.myDisplayName = 'Bob'; bw.Network.sessionId = 'sess-bob';
        bw.Network.auth = {currentUser: {uid: 'bob', email: 'bob@example.test', getIdToken: async () => 't'}};
        bw.Network.flushSavesForSlot = async () => {};
        bw.Network.sendHeartbeat = async () => {};
        bw.Network.updateHighscore = () => {};
        dbState.saves.bob = {'0': {...JSON.parse(JSON.stringify(bw.Game.state)), _session: 'sess-bob', _lastSeen: nowMs}};
    };

    // Teil A: Fehler nach acquireLabSlot -> Overlay, SaveGuard & Boot-Fence müssen sauber freigegeben werden!
    const aliceFail = loadBundle(bundle);
    const awFail = aliceFail.window;
    attachRuntime(awFail, {hostAbortsBeforeSector: true});
    setupAliceState(awFail);
    const bobLoad = loadBundle(bundle);
    const bw = bobLoad.window;
    attachRuntime(bw);
    setupBobState(bw);
    try {
        await bw.CoopSession.startAsHost('alice', 'Alice');
        const invite = await awFail.CoopSession.findMyTeam();
        assert.ok(invite);
        assert.ok(invite.inviteUntil > nowMs);

        await assert.rejects(awFail.CoopSession.joinAsGuest(invite), /Sektor-Abbruch|Sektorstand|abgebrochen/i);
        assert.equal(awFail.CoopInputGuard.isLocked(), false);
        assert.equal(awFail.document.querySelector('.coop-transition-lock'), null);
        assert.equal(awFail.CoopSaveGuard.isLocked(), false);
        assert.equal(awFail.CoopReloadBarrier.isBlocked(), false);
        assert.equal(awFail.Game.state.worldSeed, 12345);
        assert.equal(awFail.localStorage.getItem('pipboy.coop.guest-recovery.v1'), null);
        assert.equal(dbState.coopDirect?.accounts?.alice?.slots?.['0']?.lockId || null, null);
        await bw.CoopSession.leave().catch(() => {});
    } finally {
        aliceFail.dom.window.close();
        bobLoad.dom.window.close();
    }

    // Teil B: auth.currentUser Referenz-Erneuerung bei gleicher UID darf den Beitritt nicht abbrechen!
    const aliceOk = loadBundle(bundle);
    const awOk = aliceOk.window;
    attachRuntime(awOk, {hostAbortsBeforeSector: false, refreshUser: true});
    setupAliceState(awOk);
    const bobOk = loadBundle(bundle);
    const bwOk = bobOk.window;
    attachRuntime(bwOk);
    setupBobState(bwOk);
    try {
        await bwOk.CoopSession.startAsHost('alice', 'Alice');
        const invite2 = await awOk.CoopSession.findMyTeam();
        const joined = await awOk.CoopSession.joinAsGuest(invite2);
        assert.equal(joined.state, 'active');
        assert.equal(awOk.CoopSession.getState().phase, 'active');
        assert.equal(awOk.CoopInputGuard.isLocked(), false);

        // 1. Im Coop-HUD gibt es keine überflüssigen D-Pad-Richtungsbuttons (◄ ▲ ▼ ►) mehr
        const hudButtons = [...awOk.document.querySelectorAll('#coop-hud button')].map(b => b.textContent.trim());
        for (const arrow of ['◄', '▲', '▼', '►']) {
            assert.equal(hudButtons.includes(arrow), false, `Überflüssiger Richtungs-Button ${arrow} darf nicht im #coop-hud sein`);
        }

        // 2. .hud-xp (EXP-Leiste) darf im aktiven Koop nicht vom CoopInputController weggeblockt werden
        const header = awOk.document.createElement('header');
        header.id = 'game-header';
        const xpBar = awOk.document.createElement('div');
        xpBar.className = 'hud-xp';
        let xpPointerSeen = false;
        xpBar.addEventListener('pointerdown', () => { xpPointerSeen = true; });
        header.appendChild(xpBar);
        awOk.document.body.appendChild(header);
        xpBar.dispatchEvent(new awOk.MouseEvent('pointerdown', {bubbles: true, cancelable: true}));
        assert.equal(xpPointerSeen, true, '.hud-xp muss im aktiven Koop pointerdown erhalten (1s Bug-Report-Hold)');

        // 3. Wenn .coop-transition-lock aktiv ist, öffnet UI.openBugModal darüber (zIndex 2147483645)
        const lockOverlay = awOk.document.createElement('div');
        lockOverlay.className = 'coop-transition-lock';
        lockOverlay.textContent = 'GAST-SPEICHERUNG UNTERBROCHEN – SICHERUNG AKTIV';
        awOk.document.body.appendChild(lockOverlay);
        awOk.UI.openBugModal(null, {trigger: 'xp-hold', preCapturedScreenshot: null});
        const bugOverlay = awOk.document.getElementById('bug-report-overlay');
        assert.ok(bugOverlay, 'Bug-Report-Overlay muss trotz Coop-Lock geöffnet werden');
        assert.equal(bugOverlay.parentElement, awOk.document.body);
        assert.equal(bugOverlay.style.zIndex, '2147483645');
        assert.equal(lockOverlay.style.pointerEvents, 'none');
        awOk.UI.schliesseBugModal();
        assert.equal(awOk.document.getElementById('bug-report-overlay'), null);
        assert.equal(lockOverlay.style.pointerEvents, '');
        lockOverlay.remove();

        // 4. Positions-Pulse / Partner-Sync ruft kein teures renderStaticMap() auf
        let staticMapCalls = 0;
        let drawCalls = 0;
        awOk.Game.renderStaticMap = () => { staticMapCalls++; };
        awOk.Game.draw = () => { drawCalls++; };
        bwOk.CoopSession.move(1, 0);
        await new Promise(r => setTimeout(r, 80));
        assert.equal(staticMapCalls, 0, 'Normale Positions-Updates im Koop dürfen nicht renderStaticMap() (2500 Tiles) auslösen');
        assert.ok(drawCalls >= 0);

        await awOk.CoopSession.leave().catch(() => {});
        await bwOk.CoopSession.leave().catch(() => {});
    } finally {
        aliceOk.dom.window.close();
        bobOk.dom.window.close();
    }
});

test('Regression CSS: Hover/Popup-Kontraste und HUD-Abstand sind sauber gesetzt', () => {
    const css = readFileSync(styleCssPath, 'utf8');
    assert.match(css, /\.action-button:hover[\s\S]*background-image:\s*none/s);
    assert.match(css, /\.coop-hud-inline\s*\{[^}]*top:\s*2\.9rem/s);
    assert.match(css, /\.coop-lock-bug-btn\s*\{[^}]*background:\s*#2b0707/s);
    assert.match(css, /#social-popup-coop-join:hover[\s\S]*color:\s*#000\s*!important/s);
});

test('E2E Koop-2D/3D-Mix: Host in 2D und Gast in 3D spielen gleichzeitig über RTDB (kamera-relative Steuerung, Live-Toggle & 2D/3D-Kampf)', async () => {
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
        saves: {bob: {'0': clone(hostSave)}, alice: {'0': clone(guestSave)}},
    };
    const {db} = createScopedRtdbMock(root, () => now);
    const world3dCode = readFileSync(fileURLToPath(new URL('../world3d.js', import.meta.url)), 'utf8');

    const setupMixedClient = (uid, sessionId, token, initialSave, mode) => {
        const loaded = loadBundle(bundle);
        const w = loaded.window;
        w.PipSettings.set('renderMode', mode);
        w.eval(world3dCode);
        const origArr = w.ArrayBuffer, origU8 = w.Uint8Array;
        Object.defineProperty(w, 'crypto', {
            configurable: true,
            value: {
                getRandomValues: arr => webcrypto.getRandomValues(arr),
                subtle: {async digest(algo, data) { const buf = await webcrypto.subtle.digest(algo, data); const out = new origArr(buf.byteLength); new origU8(out).set(new Uint8Array(buf)); return out; }},
            },
        });
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
        const rawIdb = new IDBFactory();
        const wrapDb = idb => ({
            objectStoreNames: idb.objectStoreNames,
            createObjectStore: (...args) => idb.createObjectStore(...args),
            transaction(s, m) {
                const tx = idb.transaction(s, m);
                return {
                    objectStore: n => {
                        const st = tx.objectStore(n);
                        return {
                            get(k) { const r = st.get(k); const o = {result: undefined}; r.onsuccess = () => { o.result = r.result === undefined ? undefined : w.JSON.parse(JSON.stringify(r.result)); o.onsuccess?.({target: o}); }; r.onerror = e => o.onerror?.(e); return o; },
                            put(v, k) { const r = k === undefined ? st.put(JSON.parse(JSON.stringify(v))) : st.put(JSON.parse(JSON.stringify(v)), k); const o = {}; r.onsuccess = e => o.onsuccess?.(e); r.onerror = e => o.onerror?.(e); return o; },
                            delete(k) { const r = st.delete(k); const o = {}; r.onsuccess = e => o.onsuccess?.(e); r.onerror = e => o.onerror?.(e); return o; },
                        };
                    },
                    set oncomplete(fn) { tx.oncomplete = fn; },
                    set onerror(fn) { tx.onerror = fn; },
                    set onabort(fn) { tx.onabort = fn; },
                    get error() { return tx.error; },
                };
            },
            close: () => idb.close(),
        });
        w.indexedDB = {
            open(name, ver) {
                const rr = rawIdb.open(name, ver);
                const proxy = {set onupgradeneeded(fn) { rr.onupgradeneeded = e => fn({target: {result: wrapDb(e.target.result)}}); }};
                Object.defineProperty(proxy, 'onsuccess', {set(fn) { rr.onsuccess = e => fn({target: {result: wrapDb(e.target.result)}}); }});
                Object.defineProperty(proxy, 'onerror', {set(fn) { rr.onerror = fn; }});
                Object.defineProperty(proxy, 'result', {get() { return wrapDb(rr.result); }});
                return proxy;
            },
        };
        const hostMap = map();
        w.Game.MAP_W = 50; w.Game.MAP_H = 50; w.Game.WORLD_W = 10; w.Game.WORLD_H = 10;
        w.Game.state = clone(initialSave);
        w.Game.state.currentMap = clone(hostMap);
        w.Game.saveGame = () => { root.saves[uid]['0'] = JSON.parse(JSON.stringify(w.Game.state)); };
        w.Game.worldData = {[`${initialSave.sector.x},${initialSave.sector.y}`]: {layout: clone(hostMap), biome: 'wasteland'}};
        w.Game.renderStaticMap = () => {};
        w.Game.draw = () => {};
        w.UI.update = () => {};
        w.UI.switchView = async v => { w.Game.state.view = v; };
        w.UI.stopJoystick = () => {};
        w.UI.log = () => {};
        w.WorldGen.setSeed = seed => { w.Game.state.worldSeed = seed; };
        w.WorldGen.getSectorBiome = () => 'wasteland';
        w.Network.active = true; w.Network.myId = uid; w.Network.sessionId = sessionId;
        w.Network.auth = {currentUser: {uid, getIdToken: async () => token}};
        w.Network.flushSavesForSlot = async () => {}; w.Network.sendHeartbeat = async () => {}; w.Network.db = db;
        w.fetch = async () => ({ok: false, status: 404, json: async () => ({error: 'no http'})});
        return loaded;
    };

    const host = setupMixedClient('bob', 'bobS', 'bob-token', hostSave, '2d');
    const guest = setupMixedClient('alice', 'aliceS', 'alice-token', guestSave, '3d');

    try {
        // Gast im 3D-Modus mit gedrehter Orbit-Kamera (90° nach links -> W = [-1, 0])
        guest.window.World3D.isActive = () => guest.window.PipSettings.get('renderMode') === '3d';
        guest.window.World3DEngine.orbit.yaw = Math.PI / 2;
        const guestVatsMounts = [];
        guest.window.World3D.isVats3dEnabled = () => guest.window.PipSettings.get('renderMode') === '3d';
        guest.window.World3D.ensureReadyForVats = e => guestVatsMounts.push(e?.name);

        const hostVatsMounts = [];
        host.window.World3D.isVats3dEnabled = () => false;
        host.window.World3D.ensureReadyForVats = e => hostVatsMounts.push(e?.name);

        const created = await host.window.CoopSession.startAsHost('alice', 'Alice');
        const guestFound = await guest.window.CoopSession.findMyTeam();
        await guest.window.CoopSession.joinAsGuest(guestFound);

        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'active' &&
            guest.window.CoopSession.getState().phase === 'active',
            'Host (2D) und Gast (3D) müssen aktiv im Koop laufen'
        );

        // 1. Kamera-relativer Tastendruck 'w' beim 3D-Gast bewegt ihn um [-1, 0] (nicht [0, -1]) und Host empfängt ihn
        const beforeX = guest.window.Game.state.player.x;
        const beforeY = guest.window.Game.state.player.y;
        guest.window.document.dispatchEvent(new guest.window.KeyboardEvent('keydown', {key: 'w', bubbles: true, cancelable: true}));
        assert.equal(guest.window.Game.state.player.x, beforeX - 1, '3D-Gast läuft kamera-relativ nach Westen');
        assert.equal(guest.window.Game.state.player.y, beforeY);

        await waitFor(() => host.window.CoopSession.getPartnerPosition()?.x === beforeX - 1, '2D-Host sieht 3D-Gast-Position im Sektor');

        // 2. Host schaltet über den lokalen #coop-hud-Button auf 3D (und zurück) ohne Reload & ohne Gast-Einfluss
        let hostModeSwitched = null;
        host.window.World3D.toggleMode = async () => {
            const next = host.window.PipSettings.get('renderMode') === '3d' ? '2d' : '3d';
            host.window.PipSettings.set('renderMode', next);
            hostModeSwitched = next;
            return next;
        };
        const hostToggleBtn = host.window.document.getElementById('coop-toggle-render-btn');
        assert.ok(hostToggleBtn, '#coop-hud zeigt lokalen 2D/3D-Schalter');
        await hostToggleBtn.onclick();
        assert.equal(hostModeSwitched, '3d');
        assert.equal(guest.window.PipSettings.get('renderMode'), '3d', 'Gast bleibt unberührt');
        await hostToggleBtn.onclick();
        assert.equal(host.window.PipSettings.get('renderMode'), '2d', 'Host wechselt live zurück auf 2D');

        // 3. Gemeinsames Gefecht: Host bleibt rein 2D, Gast nutzt gleichzeitig 3D-Duell-Kamera
        await host.window.CoopSession.startCombat();
        await waitFor(() =>
            host.window.CoopSession.getState().phase === 'combat' &&
            guest.window.CoopSession.getState().phase === 'combat',
            '2D-Host und 3D-Gast starten gemeinsames Gefecht'
        );
        await waitFor(() =>
            Boolean(guest.window.document.getElementById('btn-vats-duel-cam')) &&
            guestVatsMounts.length >= 1,
            '3D-Gast mountet im gemeinsamen Gefecht seine 3D-Duell-Szene'
        );
        assert.equal(hostVatsMounts.length, 0, '2D-Host bleibt im selben Gefecht im klassischen 2D-Modus');
        assert.equal(host.window.document.getElementById('btn-vats-duel-cam'), null);

        await host.window.CoopSession.leave().catch(() => {});
        await guest.window.CoopSession.leave().catch(() => {});
    } finally {
        host.dom.window.close();
        guest.dom.window.close();
    }
});


