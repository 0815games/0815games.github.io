// Direkter Firebase-RTDB-Transport für Zweiertrupp-Coop auf GitHub Pages.
// Nutzt ausschließlich window.Network.db (Firebase v10 modular) unter `coopDirect/*`
// und `saves/$uid/$slot` — ohne Vercel, ohne Admin-SDK und ohne Backend-Server.
import {startSharedCombat, advanceSharedCombat} from './shared-combat-engine.mjs';
import {fingerprintSlotSnapshotWeb} from './slot-snapshot-fingerprint.mjs';
import {createCombatLootPolicy} from './shared-combat-loot.mjs';

const KEY_RE = /^[A-Za-z0-9_-]{1,128}$/;
const HEX_ID = /^[a-f0-9]{32}$/;
const HEX_HASH = /^[a-f0-9]{64}$/;
const BIOMES = new Set(['wasteland', 'forest', 'swamp', 'desert', 'mountain', 'city', 'jungle', 'glassed_crater', 'flooded_valley']);
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const isKey = x => typeof x === 'string' && KEY_RE.test(x) && !['__proto__', 'prototype', 'constructor'].includes(x);
const copy = x => (x === undefined || x === null ? null : JSON.parse(JSON.stringify(x)));
const coord = (x, max = 10) => Number.isInteger(x) && x >= 0 && x < max;
const exact = (x, fields) => isObj(x) && Object.keys(x).sort().join(',') === fields.split(',').sort().join(',');
const stable = x => Array.isArray(x)
    ? '[' + x.map(stable).join(',') + ']'
    : isObj(x)
        ? '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + stable(x[k])).join(',') + '}'
        : JSON.stringify(x);

const TEAM_LEASE_MS = 60 * 60 * 1000;
const INVITE_TTL_MS = 3 * 60 * 1000;
const POS_TTL_MS = 10000;
const SECTOR_TTL_MS = 25000;
const inviteDeadline = item => (Number.isSafeInteger(item?.inviteUntil) ? item.inviteUntil : item?.until);

function countItem(inventory, itemId) {
    if (!Array.isArray(inventory)) return 0;
    return inventory.reduce((sum, item) => sum + (item?.id === itemId && Number.isSafeInteger(item.count) && item.count > 0 ? item.count : 0), 0);
}

export function buildPlayerCombatProfile(uid, save, items = {}) {
    const inv = Array.isArray(save?.inventory) ? save.inventory : [];
    const maxHp = Math.max(1, Math.min(100000, Number.isSafeInteger(save?.maxHp) ? save.maxHp : 50));
    const hp = Math.max(1, Math.min(maxHp, Number.isSafeInteger(save?.hp) ? save.hp : maxHp));
    const stats = isObj(save?.stats) ? save.stats : {};
    const stat = (k, def = 5) => Math.max(0, Math.min(100, Number.isSafeInteger(stats[k]) ? stats[k] : def));
    const weapon = isObj(save?.equip?.weapon) ? save.equip.weapon : null;
    const def = weapon?.id && Object.hasOwn(items, weapon.id) ? items[weapon.id] : null;
    const str = stat('STR', 5);
    const per = stat('PER', 5);
    const agi = stat('AGI', 5);
    const lck = stat('LUC', 5);
    let damage = weapon && Number.isFinite(weapon.dmg)
        ? weapon.dmg
        : (weapon && Number.isFinite(weapon.baseDmg)
            ? weapon.baseDmg
            : (def && Number.isFinite(def.baseDmg)
                ? def.baseDmg
                : (def && Number.isFinite(def.dmg) ? def.dmg : 6)));
    const dmgMult = weapon?.props && Number.isFinite(weapon.props.dmgMult) ? weapon.props.dmgMult : 1;
    const modDmgMult = weapon?.props && Number.isFinite(weapon.props.modDmgMult) ? weapon.props.modDmgMult : 1;
    const mult = (weapon && Number.isFinite(weapon.dmg)) ? modDmgMult : (dmgMult * modDmgMult);
    const ranged = !!(weapon?.ammoType || def?.ammoType);
    const ammoId = weapon?.ammoType || def?.ammoType || 'ammo';
    const baseAmmoCost = Number.isSafeInteger(weapon?.ammoCost || def?.ammoCost) ? (weapon?.ammoCost || def?.ammoCost) : 1;
    const ammoReduction = weapon?.props && Number.isSafeInteger(weapon.props.ammoReduction) ? weapon.props.ammoReduction : 0;
    const ammoCost = ranged ? Math.max(1, Math.min(100, baseAmmoCost - ammoReduction)) : 0;
    if (!ranged) damage += Math.max(0, Math.floor(str / 2));
    damage = Math.max(1, Math.min(100000, Math.floor(damage * mult)));
    const bodyArmor = Number.isSafeInteger(save?.equip?.body?.armor) ? save.equip.body.armor : 0;
    const headArmor = Number.isSafeInteger(save?.equip?.head?.armor) ? save.equip.head.armor : 0;
    let slotDef = 0;
    for (const s of ['body', 'head', 'arms', 'legs', 'feet']) {
        const piece = save?.equip?.[s];
        if (!piece) continue;
        const catDef = piece.id && Object.hasOwn(items, piece.id) && Number.isFinite(items[piece.id]?.def) ? items[piece.id].def : 0;
        const baseD = Number.isFinite(piece.def) ? piece.def : catDef;
        const modD = Number.isFinite(piece?.props?.modDef) ? piece.props.modDef : 0;
        slotDef += Math.max(0, Math.floor(baseD + modD));
    }
    const armor = Math.max(0, Math.min(100000, bodyArmor + headArmor + slotDef));
    const stimpacks = Math.min(100000, countItem(inv, 'stimpack'));
    const ammo = ranged ? Math.min(1000000, countItem(inv, ammoId)) : 0;
    const heal = Math.max(1, Math.min(100000, 15 + stat('END', 5)));
    const modCrit = weapon?.props && Number.isFinite(weapon.props.critBonus) ? weapon.props.critBonus : 0;
    const crit = Math.max(0, Math.min(100, Math.floor(5 + lck + modCrit)));
    return {uid, hp, maxHp, str, per, agi, armor, damage, ranged, ammo, ammoCost, stimpacks, heal, crit, weaponPerk: 0};
}

function buildDirectEncounter({sectorX, sectorY, hostLvl = 1, guestLvl = 1, monsters = {}, items = {}, rng = Math.random}) {
    const sx = coord(sectorX, 10) ? sectorX : 0;
    const sy = coord(sectorY, 10) ? sectorY : 0;
    const avgLvl = Math.max(1, Math.floor(((Number(hostLvl) || 1) + (Number(guestLvl) || 1)) / 2));
    const pool = Object.entries(isObj(monsters) ? monsters : {}).filter(([, m]) =>
        m && typeof m.name === 'string' && Number.isSafeInteger(m.hp) && m.hp >= 1 &&
        Number.isSafeInteger(m.dmg) && m.dmg >= 1 && (Number(m.minLvl) || 1) <= avgLvl + 1
    );
    const chosenEntry = pool.length ? pool[Math.floor(rng() * pool.length) % pool.length] : ['radRoach', {
        name: 'Rad-Kakerlake', hp: 15, dmg: 3, xp: [10, 20], loot: 2, drops: [{id: 'junk_metal', c: 0.6}]
    }];
    const [chosenId, chosen] = chosenEntry;
    const minXp = Array.isArray(chosen.xp) ? Math.max(0, Number(chosen.xp[0]) || 10) : Math.max(0, Number(chosen.xp) || 10);
    const maxXp = Array.isArray(chosen.xp) ? Math.max(minXp, Number(chosen.xp[1]) || minXp) : minXp;
    const loot = Math.max(0, Math.min(1000000, Number.isSafeInteger(chosen.loot) ? chosen.loot : 0));
    const drops = Array.isArray(chosen.drops)
        ? chosen.drops
            .filter(d => d && typeof d.id === 'string' && (d.id === 'caps' || Object.hasOwn(items, d.id)) && Number(d.c) >= 0)
            .map(d => ({id: d.id, c: Math.min(1, Math.max(0, Number(d.c)))}))
        : [];
    return {
        sectorX: sx,
        sectorY: sy,
        enemy: {
            id: String(chosenId).replace(/[^A-Za-z0-9_-]/g, '_'),
            name: String(chosen.name).slice(0, 120),
            hp: Math.max(1, Math.min(1000000, Math.round(chosen.hp * 1.4))),
            dmg: Math.max(0, Math.min(100000, chosen.dmg)),
            xp: [minXp, maxXp],
            loot,
            drops,
        }
    };
}

export function createFirebaseCoopClient({
    network,
    identity,
    getGame = () => (typeof window !== 'undefined' ? window.Game : null),
    getGameData = () => (typeof window !== 'undefined' ? window.GameData : null),
    now = Date.now,
    crypto = globalThis.crypto,
    rng = Math.random,
} = {}) {
    if (!network || !network.db || typeof network.db.ref !== 'function' || !identity || typeof identity.check !== 'function') {
        throw new Error('Firebase-Coop-Verbindung unvollständig.');
    }
    if (!crypto || typeof crypto.getRandomValues !== 'function') {
        throw new Error('Krypto für Coop fehlt.');
    }

    const opResults = new Map();
    const randomHex = () => {
        const b = new Uint8Array(16);
        crypto.getRandomValues(b);
        return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    };

    const currentCreds = () => {
        identity.check();
        const uid = network.myId;
        const session = network.sessionId;
        if (!isKey(uid) || !isKey(session) || !network.active || !network.auth?.currentUser || network.auth.currentUser.uid !== uid) {
            throw new Error('Aktive Pip-Boy-Anmeldung erforderlich.');
        }
        return {uid, session};
    };

    const assertSameSession = (uid, session) => {
        const cur = currentCreds();
        if (cur.uid !== uid || cur.session !== session) throw new Error('Sitzung geändert.');
    };

    const isTransientError = err => {
        const msg = `${err?.code || ''} ${err?.message || ''}`;
        if (/permission_denied|PERMISSION_DENIED|Trupp nicht aktiv|Sitzung geändert|Ungültig|abgelaufen|nicht gefunden|bereits/i.test(msg)) {
            return false;
        }
        return /network|timeout|unavailable|disconnected|offline|aborted|ECONNRESET|ETIMEDOUT|Zeitüberschreitung/i.test(msg);
    };

    const withTimeout = async (promiseOrValue, ms = 10000, msg = 'Firebase-Zeitüberschreitung.') => {
        let timer = null;
        try {
            return await Promise.race([
                Promise.resolve(promiseOrValue),
                new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(msg)), ms); }),
            ]);
        } finally {
            if (timer) clearTimeout(timer);
        }
    };

    async function readOnce(path) {
        const snap = await withTimeout(network.db.ref(path).once('value'), 10000, 'Firebase-Lese-Zeitüberschreitung.');
        if (!snap) return null;
        if (typeof snap.exists === 'function' && !snap.exists()) return null;
        return typeof snap.val === 'function' ? snap.val() : null;
    }

    async function read(path) {
        let lastErr = null;
        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                return await readOnce(path);
            } catch (err) {
                lastErr = err;
                if (attempt >= 2 || !isTransientError(err)) throw err;
                await new Promise(r => setTimeout(r, 70 * (attempt + 1)));
            }
        }
        throw lastErr;
    }

    async function write(path, value) {
        const {uid, session} = currentCreds();
        let lastErr = null;
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                assertSameSession(uid, session);
                const op = network.db.ref(path).set(value === undefined ? null : value);
                if (op && typeof op.then === 'function') {
                    await withTimeout(op, 10000, 'Firebase-Schreib-Zeitüberschreitung.');
                }
                return;
            } catch (err) {
                lastErr = err;
                if (attempt >= 1 || !isTransientError(err)) throw err;
                await new Promise(r => setTimeout(r, 100));
            }
        }
        throw lastErr;
    }

    async function transact(path, updater, {skipObserve = false, initialObserved = null, hasInitialObserved = false} = {}) {
        const ref = network.db.ref(path);
        if (typeof ref.transaction !== 'function') {
            const cur = await read(path);
            const next = updater(cur === undefined ? null : copy(cur));
            if (next === undefined) return {committed: false, val: cur};
            await write(path, next);
            return {committed: true, val: next};
        }
        let listener = null;
        let observedVal = initialObserved;
        let hasObserved = hasInitialObserved;
        try {
            if (!skipObserve && typeof ref.on === 'function' && typeof ref.off === 'function') {
                await new Promise((resolve, reject) => {
                    let settled = false;
                    let obsTimer = null;
                    const done = fn => {
                        if (settled) return;
                        settled = true;
                        if (obsTimer) clearTimeout(obsTimer);
                        fn();
                    };
                    obsTimer = setTimeout(() => done(resolve), 4000);
                    listener = ref.on('value', snap => {
                        observedVal = snap && typeof snap.exists === 'function'
                            ? (snap.exists() ? snap.val() : null)
                            : (snap && typeof snap.val === 'function' ? snap.val() : null);
                        hasObserved = true;
                        done(resolve);
                    }, err => {
                        done(() => reject(err));
                    });
                });
            }
            for (let attempt = 0; attempt < 3; attempt++) {
                let cause = null;
                let sawNull = false;
                let res;
                try {
                    res = await withTimeout(ref.transaction(current => {
                        cause = null;
                        const val = current === undefined ? null : current;
                        if (val === null) sawNull = true;
                        try {
                            return updater(val, {hasObserved, observedVal});
                        } catch (err) {
                            cause = err;
                            return undefined;
                        }
                    }, undefined, false), 10000, 'Firebase-Transaktions-Zeitüberschreitung.');
                } catch (err) {
                    if (attempt < 2 && isTransientError(err)) {
                        await new Promise(r => setTimeout(r, 90 * (attempt + 1)));
                        continue;
                    }
                    throw err;
                }
                if (!res?.committed && cause) {
                    if (sawNull && attempt < 2) {
                        const serverVal = await read(path).catch(() => null);
                        if (serverVal !== null && serverVal !== undefined) {
                            observedVal = serverVal;
                            hasObserved = true;
                            await new Promise(r => setTimeout(r, 40 * (attempt + 1)));
                            continue;
                        }
                    }
                    throw cause;
                }
                return {committed: res?.committed === true, val: res?.snapshot?.val?.() ?? null};
            }
        } finally {
            if (listener && typeof ref.off === 'function') {
                ref.off('value', listener);
            }
        }
    }

    function activeItems() {
        const g = getGame();
        const gd = getGameData();
        return g?.items || gd?.items || {};
    }

    function activeMonsters() {
        const g = getGame();
        const gd = getGameData();
        return g?.monsters || gd?.monsters || {};
    }

    function activeLootPolicy() {
        const g = getGame();
        const items = activeItems();
        const prefixes = g?.lootPrefixes || {};
        const chances = g?.lootChances || [];
        if (!Object.keys(prefixes).length || !chances.length) return undefined;
        try {
            return createCombatLootPolicy({itemDefs: items, prefixes, chances});
        } catch {
            return undefined;
        }
    }

    async function syncCombatProfile(teamId) {
        const {uid, session} = currentCreds();
        if (!HEX_ID.test(teamId)) return;
        const g = getGame();
        if (!g?.state || g.state.isGameOver) return;
        const profile = buildPlayerCombatProfile(uid, g.state, activeItems());
        const eqWpn = g.state.equip?.weapon;
        const weaponName = eqWpn
            ? String(eqWpn.props?.name || eqWpn.name || activeItems()[eqWpn.id]?.name || eqWpn.id || '').slice(0, 40)
            : null;
        await transact(`coopDirect/teams/${teamId}/profiles/${uid}`, cur => {
            const existingChat = Array.isArray(cur?.chat) ? cur.chat : undefined;
            const existingPing = isObj(cur?.ping) ? cur.ping : undefined;
            const existingChests = Array.isArray(cur?.openedChests) ? cur.openedChests : undefined;
            return {
                ...profile,
                lvl: Number.isInteger(g.state.lvl) ? g.state.lvl : 1,
                ...(weaponName ? {weaponName} : {}),
                session,
                ...(existingChat ? {chat: existingChat} : {}),
                ...(existingPing ? {ping: existingPing} : {}),
                ...(existingChests ? {openedChests: existingChests} : {}),
            };
        });
    }

    const isDeniedError = err => /permission_denied|PERMISSION_DENIED/i.test(`${err?.code || ''} ${err?.message || ''}`);

    const normalizeChestKey = chestKey => {
        const mColon = /^(\d{1,2}),(\d{1,2}):(\d{1,2}),(\d{1,2})$/.exec(String(chestKey || ''));
        if (mColon) return {legacy: `${mColon[1]},${mColon[2]}:${mColon[3]},${mColon[4]}`, rtdb: `${mColon[1]}_${mColon[2]}_${mColon[3]}_${mColon[4]}`};
        const mUnder = /^(\d{1,2})_(\d{1,2})_(\d{1,2})_(\d{1,2})$/.exec(String(chestKey || ''));
        if (mUnder) return {legacy: `${mUnder[1]},${mUnder[2]}:${mUnder[3]},${mUnder[4]}`, rtdb: `${mUnder[1]}_${mUnder[2]}_${mUnder[3]}_${mUnder[4]}`};
        return null;
    };

    const normalizePing = rawPing => {
        if (!isObj(rawPing) || !Number.isInteger(rawPing.x) || !Number.isInteger(rawPing.y)) return null;
        return {
            id: typeof rawPing.id === 'string' ? rawPing.id : '',
            x: rawPing.x,
            y: rawPing.y,
            sx: Number.isInteger(rawPing.sx) ? rawPing.sx : 0,
            sy: Number.isInteger(rawPing.sy) ? rawPing.sy : 0,
            label: typeof rawPing.label === 'string' ? rawPing.label.slice(0, 32) : 'PING',
            at: Number.isFinite(rawPing.at) ? rawPing.at : 0,
        };
    };

    async function readPartnerProfile(teamId) {
        const {partnerUid} = await requireTeamMember(teamId);
        if (!isKey(partnerUid)) return null;
        const [raw, directPing, directChests] = await Promise.all([
            read(`coopDirect/teams/${teamId}/profiles/${partnerUid}`).catch(() => null),
            read(`coopDirect/teams/${teamId}/pings/${partnerUid}`).catch(() => null),
            read(`coopDirect/teams/${teamId}/chests`).catch(() => null),
        ]);
        if (!isObj(raw) && !isObj(directPing) && !isObj(directChests)) return null;
        const profileObj = isObj(raw) ? raw : {};
        const pDirect = normalizePing(directPing);
        const pLegacy = normalizePing(profileObj.ping);
        const bestPing = (pDirect && (!pLegacy || pDirect.at >= pLegacy.at)) ? pDirect : pLegacy;

        const chestSet = new Set();
        if (Array.isArray(profileObj.openedChests)) {
            for (const k of profileObj.openedChests) {
                const norm = normalizeChestKey(k);
                if (norm) chestSet.add(norm.legacy);
            }
        }
        if (isObj(directChests)) {
            for (const k of Object.keys(directChests)) {
                const norm = normalizeChestKey(k);
                if (norm) chestSet.add(norm.legacy);
            }
        }

        return {
            uid: partnerUid,
            hp: Number.isFinite(profileObj.hp) ? profileObj.hp : null,
            maxHp: Number.isFinite(profileObj.maxHp) ? profileObj.maxHp : null,
            lvl: Number.isInteger(profileObj.lvl) ? profileObj.lvl : null,
            weaponName: typeof profileObj.weaponName === 'string' ? profileObj.weaponName.slice(0, 40) : null,
            ping: bestPing,
            openedChests: [...chestSet].slice(-60),
        };
    }

    async function publishPing(teamId, {x, y, sx, sy, label = 'HIERHIN'} = {}) {
        const {uid, session} = await requireTeamMember(teamId);
        if (!Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(sx) || !Number.isInteger(sy)) {
            throw new Error('Ungültige Ping-Koordinaten.');
        }
        const g = getGame();
        const ping = {
            id: randomHex().slice(0, 12),
            uid,
            x,
            y,
            sx,
            sy,
            label: String(label || 'HIERHIN').slice(0, 32),
            at: now(),
            session,
        };
        try {
            await write(`coopDirect/teams/${teamId}/pings/${uid}`, ping);
            return ping;
        } catch (err) {
            if (!isDeniedError(err)) throw err;
        }
        await transact(`coopDirect/teams/${teamId}/profiles/${uid}`, cur => {
            const base = isObj(cur) ? copy(cur) : (
                g?.state && !g.state.isGameOver
                    ? {...buildPlayerCombatProfile(uid, g.state, activeItems()), lvl: Number.isInteger(g.state.lvl) ? g.state.lvl : 1}
                    : {uid}
            );
            return {...base, uid, session, ping};
        });
        return ping;
    }

    async function recordOpenedChest(teamId, chestKey) {
        const norm = normalizeChestKey(chestKey);
        if (!norm) return;
        const {uid, session} = await requireTeamMember(teamId);
        const g = getGame();
        await transact(`coopDirect/teams/${teamId}/profiles/${uid}`, cur => {
            const base = isObj(cur) ? copy(cur) : (
                g?.state && !g.state.isGameOver
                    ? {...buildPlayerCombatProfile(uid, g.state, activeItems()), lvl: Number.isInteger(g.state.lvl) ? g.state.lvl : 1}
                    : {uid}
            );
            const prev = Array.isArray(base.openedChests) ? base.openedChests.filter(k => typeof k === 'string') : [];
            if (prev.includes(norm.legacy)) return {...base, uid, session};
            return {...base, uid, session, openedChests: [...prev, norm.legacy].slice(-40)};
        });
    }

    async function claimCoopChest(teamId, chestKey) {
        const norm = normalizeChestKey(chestKey);
        if (!norm) throw new Error('Ungültiger Truhenschlüssel.');
        const {uid, session} = await requireTeamMember(teamId);
        const path = `coopDirect/teams/${teamId}/chests/${norm.rtdb}`;
        const existing = await read(path).catch(() => null);
        if (isObj(existing)) return {claimed: false, alreadyOpened: true, key: norm.legacy};
        try {
            await write(path, {openedBy: uid, at: now(), session});
            return {claimed: true, alreadyOpened: false, key: norm.legacy};
        } catch (err) {
            if (!isDeniedError(err)) throw err;
            const checkAfter = await read(path).catch(() => null);
            if (isObj(checkAfter)) return {claimed: false, alreadyOpened: true, key: norm.legacy};
            await recordOpenedChest(teamId, norm.legacy);
            return {claimed: true, alreadyOpened: false, key: norm.legacy, fallback: true};
        }
    }

    async function publishTeamEvent(teamId, {kind = 'info', text} = {}) {
        const clean = String(text ?? '').replace(/\s+/g, ' ').trim().slice(0, 200);
        if (!clean) return null;
        const {uid, session} = await requireTeamMember(teamId);
        const id = randomHex().slice(0, 12);
        const ev = {id, by: uid, kind: String(kind || 'info').slice(0, 24), text: clean, at: now(), session};
        try {
            await write(`coopDirect/teams/${teamId}/events/${id}`, ev);
            return ev;
        } catch (err) {
            if (isDeniedError(err)) return null;
            throw err;
        }
    }

    async function readTeamEvents(teamId) {
        await requireTeamMember(teamId);
        const raw = await read(`coopDirect/teams/${teamId}/events`).catch(() => null);
        if (!isObj(raw)) return [];
        return Object.values(raw)
            .filter(e => isObj(e) && typeof e.id === 'string' && typeof e.text === 'string')
            .sort((a, b) => (Number(a.at) - Number(b.at)) || a.id.localeCompare(b.id))
            .slice(-30);
    }

    async function readMeta(teamId) {
        if (!HEX_ID.test(teamId)) throw new Error('Trupp-ID ungültig.');
        const meta = await read(`coopDirect/teams/${teamId}/meta`);
        return isObj(meta) ? meta : null;
    }

    async function requireTeamMember(teamId) {
        const {uid, session} = currentCreds();
        const meta = await readMeta(teamId);
        const t = now();
        const deadline = meta?.state === 'waiting' ? inviteDeadline(meta) : meta?.until;
        if (!meta || !['waiting', 'active'].includes(meta.state) || (meta.host !== uid && meta.guest !== uid) || !Number.isSafeInteger(deadline) || deadline <= t) {
            throw new Error('Trupp nicht aktiv.');
        }
        assertSameSession(uid, session);
        return {uid, session, meta, partnerUid: meta.host === uid ? meta.guest : meta.host};
    }

    async function sendChat({teamId, text}) {
        const clean = String(text ?? '').replace(/\s+/g, ' ').trim().slice(0, 200);
        if (!clean) throw new Error('Nachricht leer.');
        const {uid, session, meta} = await requireTeamMember(teamId);
        const g = getGame();
        const myName = String(
            g?.state?.playerName ||
            (meta.host === uid ? meta.hostName : meta.guestName) ||
            'Spieler'
        ).slice(0, 40);
        const id = randomHex().slice(0, 12);
        const msg = {
            id,
            uid,
            name: myName,
            text: clean,
            at: now(),
            session,
        };
        try {
            await write(`coopDirect/teams/${teamId}/chat/${id}`, msg);
            return msg;
        } catch (err) {
            if (!isDeniedError(err)) throw err;
        }
        await transact(`coopDirect/teams/${teamId}/profiles/${uid}`, cur => {
            const base = isObj(cur) ? copy(cur) : (
                g?.state && !g.state.isGameOver
                    ? {...buildPlayerCombatProfile(uid, g.state, activeItems()), lvl: Number.isInteger(g.state.lvl) ? g.state.lvl : 1}
                    : {uid}
            );
            const prev = Array.isArray(base.chat) ? base.chat.filter(m => isObj(m) && typeof m.text === 'string') : [];
            const nextChat = [...prev, {id, uid, name: myName, text: clean, at: msg.at}].slice(-20);
            return {
                ...base,
                uid,
                session,
                chat: nextChat,
            };
        });
        return msg;
    }

    async function readChat(teamId) {
        const {uid, partnerUid} = await requireTeamMember(teamId);
        const [directChat, mine, theirs] = await Promise.all([
            read(`coopDirect/teams/${teamId}/chat`).catch(() => null),
            read(`coopDirect/teams/${teamId}/profiles/${uid}/chat`).catch(() => null),
            isKey(partnerUid) ? read(`coopDirect/teams/${teamId}/profiles/${partnerUid}/chat`).catch(() => null) : Promise.resolve(null),
        ]);
        const byId = new Map();
        const lists = [
            isObj(directChat) ? Object.values(directChat) : null,
            Array.isArray(mine) ? mine : null,
            Array.isArray(theirs) ? theirs : null,
        ];
        for (const list of lists) {
            if (!Array.isArray(list)) continue;
            for (const m of list) {
                if (!isObj(m) || typeof m.text !== 'string' || !m.text.trim()) continue;
                const id = typeof m.id === 'string' && m.id ? m.id : `${m.uid || ''}:${m.at || 0}:${m.text}`;
                if (!byId.has(id)) {
                    byId.set(id, {
                        id,
                        uid: typeof m.uid === 'string' ? m.uid : '',
                        name: typeof m.name === 'string' && m.name.trim() ? m.name.trim().slice(0, 40) : 'Partner',
                        text: m.text.slice(0, 160),
                        at: Number.isFinite(m.at) ? m.at : 0,
                    });
                }
            }
        }
        return [...byId.values()]
            .sort((a, b) => (a.at - b.at) || a.id.localeCompare(b.id))
            .slice(-40);
    }

    const metaCache = new Map();
    const lastSeqByTeam = new Map();
    const seqKeepAlive = new Map();

    function ensureSeqListener(teamId) {
        if (seqKeepAlive.has(teamId)) return;
        const ref = network?.db?.ref?.(`coopDirect/teams/${teamId}/positionSeq`);
        if (!ref || typeof ref.on !== 'function') return;
        try {
            const fn = ref.on('value', snap => {
                const v = snap && typeof snap.exists === 'function'
                    ? (snap.exists() ? snap.val() : null)
                    : (snap && typeof snap.val === 'function' ? snap.val() : null);
                if (Number.isSafeInteger(v) && v >= 1) {
                    const prev = lastSeqByTeam.get(teamId) || 0;
                    if (v > prev) lastSeqByTeam.set(teamId, v);
                }
            }, () => {});
            seqKeepAlive.set(teamId, () => {
                try { if (typeof ref.off === 'function') ref.off('value', fn); } catch { /* ignore */ }
            });
        } catch { /* ignore */ }
    }

    function stopSeqListener(teamId) {
        const stop = seqKeepAlive.get(teamId);
        if (stop) {
            seqKeepAlive.delete(teamId);
            stop();
        }
    }

    async function readMetaCached(teamId, maxAgeMs = 1500) {
        const entry = metaCache.get(teamId);
        const ts = Date.now();
        if (entry && ts - entry.at < maxAgeMs) {
            return copy(entry.meta);
        }
        const meta = await readMeta(teamId);
        if (meta) metaCache.set(teamId, {meta: copy(meta), at: ts});
        else metaCache.delete(teamId);
        return meta;
    }

    async function requireActiveMember(teamId, {cached = false} = {}) {
        const {uid, session} = currentCreds();
        const meta = cached ? await readMetaCached(teamId) : await readMeta(teamId);
        const t = now();
        if (!meta || meta.state !== 'active' || (meta.host !== uid && meta.guest !== uid) || !Number.isSafeInteger(meta.until) || meta.until <= t) {
            metaCache.delete(teamId);
            stopSeqListener(teamId);
            throw new Error('Trupp nicht aktiv.');
        }
        assertSameSession(uid, session);
        return {uid, session, meta, partnerUid: meta.host === uid ? meta.guest : meta.host};
    }

    async function findMyTeam() {
        const {uid} = currentCreds();
        const t = now();
        const myRef = await read(`coopDirect/accounts/${uid}/myTeam`);
        if (isObj(myRef) && HEX_ID.test(myRef.id)) {
            const meta = await readMeta(myRef.id).catch(() => null);
            const deadline = meta?.state === 'waiting' ? inviteDeadline(meta) : meta?.until;
            if (meta && ['waiting', 'active'].includes(meta.state) && (meta.host === uid || meta.guest === uid) && Number.isSafeInteger(deadline) && deadline > t) {
                return {team: copy(meta)};
            }
            await write(`coopDirect/accounts/${uid}/myTeam`, null).catch(() => {});
        }
        const invites = await read(`coopDirect/invites/${uid}`).catch(() => null);
        if (isObj(invites)) {
            const entries = Object.values(invites)
                .filter(v => isObj(v) && HEX_ID.test(v.id))
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            for (const inv of entries) {
                const invDeadline = inviteDeadline(inv);
                if (!Number.isSafeInteger(invDeadline) || invDeadline <= t) {
                    await write(`coopDirect/invites/${uid}/${inv.id}`, null).catch(() => {});
                    continue;
                }
                const meta = await readMeta(inv.id).catch(() => null);
                const metaDeadline = inviteDeadline(meta);
                if (meta && meta.state === 'waiting' && meta.guest === uid && Number.isSafeInteger(metaDeadline) && metaDeadline > t) {
                    return {team: copy(meta)};
                }
                await write(`coopDirect/invites/${uid}/${inv.id}`, null).catch(() => {});
            }
        }
        return {team: null};
    }

    async function send(cmd) {
        if (!isObj(cmd) || !HEX_ID.test(cmd.operationId || '') || typeof cmd.action !== 'string') {
            throw new Error('Truppbefehl ungültig.');
        }
        const opKey = `${cmd.action}:${cmd.operationId}`;
        if (opResults.has(opKey)) return copy(opResults.get(opKey));
        const {uid, session} = currentCreds();
        const t = now();

        if (cmd.action === 'create') {
            const guest = cmd.input?.guest;
            const slot = cmd.input?.slot;
            const name = cmd.input?.name;
            if (!isKey(guest) || guest === uid || !Number.isInteger(slot) || slot < 0 || slot > 4 || typeof name !== 'string' || !name) {
                throw new Error('Truppeinladung ungültig.');
            }
            const [a, b] = [uid, guest].sort();
            const pairStatus = await read(`experimentalFriendPairs/${a}/${b}/status`);
            assertSameSession(uid, session);
            if (pairStatus !== 'accepted') {
                throw new Error('Trupp nur mit akzeptierten Freunden möglich.');
            }
            const existing = await findMyTeam();
            if (existing?.team) {
                throw new Error('Bereits in einem aktiven oder wartenden Trupp.');
            }
            const teamId = randomHex();
            const until = t + TEAM_LEASE_MS;
            const inviteUntil = t + INVITE_TTL_MS;
            const meta = {
                id: teamId,
                host: uid,
                hostName: name.slice(0, 80),
                guest,
                guestName: '',
                state: 'waiting',
                createdAt: t,
                inviteUntil,
                until,
                session,
            };
            await transact(`coopDirect/teams/${teamId}/meta`, cur => {
                if (cur !== null) throw new Error('Trupp-ID belegt.');
                return meta;
            });
            assertSameSession(uid, session);
            try {
                await Promise.all([
                    write(`coopDirect/accounts/${uid}/myTeam`, {id: teamId, role: 'host', inviteUntil, until, session}),
                    write(`coopDirect/invites/${guest}/${teamId}`, {
                        id: teamId,
                        host: uid,
                        hostName: meta.hostName,
                        guest,
                        state: 'waiting',
                        createdAt: t,
                        inviteUntil,
                        until,
                        session,
                    }),
                ]);
            } catch (err) {
                await write(`coopDirect/accounts/${uid}/myTeam`, null).catch(() => {});
                await transact(`coopDirect/teams/${teamId}/meta`, cur => (
                    cur && cur.host === uid && cur.state === 'waiting'
                        ? {...cur, state: 'ended', leftBy: uid, leftAt: now(), session}
                        : undefined
                )).catch(() => {});
                if (isDeniedError(err)) {
                    throw new Error('Koop-Einladung konnte nicht zugestellt werden (Sitzung prüfen und erneut versuchen).');
                }
                throw err;
            }
            await syncCombatProfile(teamId).catch(() => {});
            opResults.set(opKey, meta);
            return copy(meta);
        }

        if (cmd.action === 'join') {
            const teamId = cmd.input?.id;
            const slot = cmd.input?.slot;
            const name = cmd.input?.name;
            if (!HEX_ID.test(teamId || '') || !Number.isInteger(slot) || slot < 0 || slot > 4 || typeof name !== 'string' || !name) {
                throw new Error('Truppbeitritt ungültig.');
            }
            const res = await transact(`coopDirect/teams/${teamId}/meta`, cur => {
                if (!cur) throw new Error('Trupp nicht gefunden.');
                if (cur.guest !== uid) throw new Error('Nicht als Gast eingeladen.');
                if (cur.state !== 'waiting') {
                    if (cur.state === 'active' && cur.session === session) return undefined;
                    throw new Error('Trupp nicht mehr offen.');
                }
                const deadline = inviteDeadline(cur);
                if (!Number.isSafeInteger(deadline) || deadline <= t) throw new Error('Truppeinladung abgelaufen.');
                return {
                    ...cur,
                    state: 'active',
                    guestName: name.slice(0, 80),
                    joinedAt: t,
                    session,
                };
            });
            assertSameSession(uid, session);
            const meta = res.committed ? res.val : await read(`coopDirect/teams/${teamId}/meta`);
            if (!meta || meta.state !== 'active' || meta.guest !== uid) {
                throw new Error('Truppbeitritt nicht bestätigt.');
            }
            await write(`coopDirect/accounts/${uid}/myTeam`, {id: teamId, role: 'guest', until: meta.until, session});
            await write(`coopDirect/invites/${uid}/${teamId}`, null).catch(() => {});
            await syncCombatProfile(teamId).catch(() => {});
            opResults.set(opKey, meta);
            return copy(meta);
        }

        if (cmd.action === 'leave') {
            const teamId = cmd.input?.id;
            const leaveReason = cmd.input?.reason === 'expired' ? 'expired' : null;
            if (!HEX_ID.test(teamId || '')) throw new Error('Trupp-ID ungültig.');
            let res = null;
            let alreadyClosedState = null;
            try {
                res = await transact(`coopDirect/teams/${teamId}/meta`, cur => {
                    if (!cur) return undefined;
                    if (cur.host !== uid && cur.guest !== uid) throw new Error('Kein Truppmitglied.');
                    if (cur.state === 'left' || cur.state === 'ended') {
                        alreadyClosedState = cur.state;
                        return undefined;
                    }
                    return {
                        ...cur,
                        state: 'left',
                        leftBy: uid,
                        leftAt: t,
                        ...(leaveReason ? {leftReason: leaveReason} : {}),
                        session,
                    };
                });
            } finally {
                stopSeqListener(teamId);
                metaCache.delete(teamId);
                await write(`coopDirect/accounts/${uid}/myTeam`, null).catch(() => {});
                const guestUid = res?.val?.guest;
                const targetUid = isKey(guestUid) ? guestUid : uid;
                const existingInvite = await read(`coopDirect/invites/${targetUid}/${teamId}`).catch(() => null);
                if (isObj(existingInvite) && (targetUid === uid || existingInvite.host === uid)) {
                    await write(`coopDirect/invites/${targetUid}/${teamId}`, null).catch(() => {});
                }
            }
            const out = {id: teamId, state: alreadyClosedState || res?.val?.state || 'left'};
            opResults.set(opKey, out);
            return copy(out);
        }

        throw new Error(`Unbekannte Truppaktion: ${cmd.action}`);
    }

    async function readActive(teamId) {
        const {meta} = await requireActiveMember(teamId, {cached: true});
        return {...copy(meta), status: meta.state};
    }

    // -------------------------------------------------------------------------
    // Positions & Sector
    // -------------------------------------------------------------------------
    async function reservePosition(teamId) {
        ensureSeqListener(teamId);
        let knownSeq = lastSeqByTeam.get(teamId) ?? null;
        let lastErr = null;
        for (let attempt = 0; attempt < 4; attempt++) {
            await requireActiveMember(teamId, {cached: attempt === 0});
            if (knownSeq === null) {
                const existing = await read(`coopDirect/teams/${teamId}/positionSeq`).catch(() => null);
                if (Number.isSafeInteger(existing) && existing >= 1) knownSeq = existing;
            }
            try {
                const res = await transact(`coopDirect/teams/${teamId}/positionSeq`, (cur, ctx) => {
                    if (cur === null) {
                        const observed = ctx?.hasObserved ? ctx.observedVal : null;
                        if ((Number.isSafeInteger(observed) && observed >= 1) ||
                            (Number.isSafeInteger(knownSeq) && knownSeq >= 1)) {
                            throw new Error('POSITION_SEQ_CACHE_MISS');
                        }
                        return 1;
                    }
                    if (!Number.isSafeInteger(cur) || cur < 0) {
                        throw new Error('Positionsfolge ungültig.');
                    }
                    knownSeq = cur;
                    return cur + 1;
                }, {
                    skipObserve: knownSeq !== null,
                    hasInitialObserved: knownSeq !== null,
                    initialObserved: knownSeq,
                });
                if (res.committed && Number.isSafeInteger(res.val) && res.val >= 1) {
                    lastSeqByTeam.set(teamId, res.val);
                    return res.val;
                }
                lastErr = new Error('Positionsfolge nicht bestätigt.');
            } catch (err) {
                lastErr = err;
                const latest = await read(`coopDirect/teams/${teamId}/positionSeq`).catch(() => null);
                if (Number.isSafeInteger(latest) && latest >= 1) {
                    knownSeq = latest;
                    lastSeqByTeam.set(teamId, latest);
                }
                await requireActiveMember(teamId);
            }
            if (attempt < 3) {
                await new Promise(r => setTimeout(r, 40 + attempt * 50));
            }
        }
        throw lastErr || new Error('Positionsfolge nicht bestätigt.');
    }

    async function publishPosition(input) {
        if (!isObj(input) || !HEX_ID.test(input.teamId || '') || !Number.isSafeInteger(input.sequence) || input.sequence < 1 ||
            !coord(input.x, 50) || !coord(input.y, 50) || !coord(input.sectorX, 10) || !coord(input.sectorY, 10)) {
            throw new Error('Positionsdaten ungültig.');
        }
        const {uid, session} = await requireActiveMember(input.teamId, {cached: true});
        const t = now();
        await write(`coopDirect/teams/${input.teamId}/positions/${uid}`, {
            teamId: input.teamId,
            uid,
            sequence: input.sequence,
            x: input.x,
            y: input.y,
            sectorX: input.sectorX,
            sectorY: input.sectorY,
            at: t,
            session,
        });
        return {teamId: input.teamId, sequence: input.sequence};
    }

    async function readPosition(teamId) {
        const {partnerUid} = await requireActiveMember(teamId, {cached: true});
        const pos = await read(`coopDirect/teams/${teamId}/positions/${partnerUid}`);
        if (!isObj(pos) || pos.teamId !== teamId || !Number.isSafeInteger(pos.sequence) || pos.sequence < 1 ||
            !coord(pos.x, 50) || !coord(pos.y, 50) || !coord(pos.sectorX, 10) || !coord(pos.sectorY, 10)) {
            return null;
        }
        const age = Math.max(0, now() - (Number(pos.at) || 0));
        if (age >= POS_TTL_MS) return null;
        return {
            teamId,
            sequence: pos.sequence,
            x: pos.x,
            y: pos.y,
            sectorX: pos.sectorX,
            sectorY: pos.sectorY,
            validForMs: Math.max(1, Math.min(POS_TTL_MS, POS_TTL_MS - age)),
        };
    }

    async function publishSector(input) {
        if (!isObj(input) || !HEX_ID.test(input.teamId || '') || !Number.isSafeInteger(input.sequence) || input.sequence < 1 ||
            !Number.isSafeInteger(input.seed) || input.seed <= 0 || !coord(input.x, 50) || !coord(input.y, 50) ||
            !coord(input.sectorX, 10) || !coord(input.sectorY, 10) || !BIOMES.has(input.biome) ||
            typeof input.map !== 'string' || !/^[\x20-\x7e]{2500}$/.test(input.map)) {
            throw new Error('Sektordaten ungültig.');
        }
        const {uid, session, meta} = await requireActiveMember(input.teamId);
        if (meta.host !== uid) throw new Error('Nur der Gastgeber veröffentlicht den Sektor.');
        const t = now();
        await write(`coopDirect/teams/${input.teamId}/sector`, {
            teamId: input.teamId,
            sequence: input.sequence,
            seed: input.seed,
            x: input.x,
            y: input.y,
            sectorX: input.sectorX,
            sectorY: input.sectorY,
            biome: input.biome,
            map: input.map,
            at: t,
            session,
        });
        return {teamId: input.teamId, sequence: input.sequence};
    }

    async function readSector(teamId) {
        await requireActiveMember(teamId);
        const sec = await read(`coopDirect/teams/${teamId}/sector`);
        if (!isObj(sec)) throw new Error('Sektorstand des Gastgebers fehlt.');
        const age = Math.max(0, now() - (Number(sec.at) || 0));
        if (age >= SECTOR_TTL_MS) throw new Error('Sektorstand abgelaufen.');
        return {
            teamId: sec.teamId,
            sequence: sec.sequence,
            seed: sec.seed,
            x: sec.x,
            y: sec.y,
            sectorX: sec.sectorX,
            sectorY: sec.sectorY,
            biome: sec.biome,
            map: sec.map,
            validForMs: Math.max(1, Math.min(SECTOR_TTL_MS, SECTOR_TTL_MS - age)),
        };
    }

    // -------------------------------------------------------------------------
    // Guest Shadow Slot (`coopDirect/accounts/$uid/slots/$slot` + `saves/$uid/$slot`)
    // -------------------------------------------------------------------------
    const slotPath = (uid, slot) => `coopDirect/accounts/${uid}/slots/${slot}`;

    async function readLabSlot(input) {
        if (!isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_ID.test(input.lockId || '')) {
            throw new Error('Slotlesung ungültig.');
        }
        const {uid} = currentCreds();
        const node = await read(slotPath(uid, input.slot));
        if (!isObj(node) || node.state !== 'active' || node.lockId !== input.lockId || !isObj(node.save)) {
            return null;
        }
        if (input.expectedDigest && node.digest !== input.expectedDigest) {
            throw new Error('Slot-Digest weicht ab.');
        }
        return {slot: input.slot, lockId: node.lockId, digest: node.digest, save: copy(node.save)};
    }

    async function acquireLabSlot(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_HASH.test(input.expectedDigest || '')) {
            throw new Error('Slotsperre ungültig.');
        }
        const {uid, session} = currentCreds();
        const existing = await read(slotPath(uid, input.slot));
        if (isObj(existing) && existing.lockId === operationId && existing.state === 'active') {
            return {version: 1, operationId, session: existing.session, slot: input.slot, digest: existing.digest};
        }
        const rawHomeSave = await read(`saves/${uid}/${input.slot}`);
        assertSameSession(uid, session);
        if (!isObj(rawHomeSave)) throw new Error('Heimatspeicher nicht gefunden.');
        const homeSave = copy(rawHomeSave);
        const actualDigest = await fingerprintSlotSnapshotWeb(homeSave, crypto);
        assertSameSession(uid, session);
        if (actualDigest !== input.expectedDigest) {
            throw new Error('Heimatstand weicht vom Cloud-Save ab.');
        }
        const node = {
            version: 1,
            lockId: operationId,
            session,
            slot: input.slot,
            digest: actualDigest,
            state: 'active',
            save: copy(homeSave),
            lastOp: operationId,
            acquiredAt: now(),
        };
        await write(slotPath(uid, input.slot), node);
        assertSameSession(uid, session);
        return {version: 1, operationId, session, slot: input.slot, digest: actualDigest};
    }

    async function writeLabSlot(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 ||
            !HEX_ID.test(input.lockId || '') || !HEX_HASH.test(input.expectedDigest || '') || !isObj(input.guest)) {
            throw new Error('Gast-Speicherung ungültig.');
        }
        const {uid, session} = currentCreds();
        const guestSnap = copy(input.guest);
        const nextDigest = await fingerprintSlotSnapshotWeb(guestSnap, crypto);
        assertSameSession(uid, session);
        const res = await transact(slotPath(uid, input.slot), cur => {
            if (!isObj(cur) || cur.state !== 'active' || cur.lockId !== input.lockId) {
                throw new Error('Slotsperre nicht aktiv.');
            }
            if (cur.lastOp === operationId) return cur;
            if (cur.digest !== input.expectedDigest) throw new Error('Gast-Save-Digest veraltet.');
            return {
                ...cur,
                session,
                digest: nextDigest,
                save: guestSnap,
                lastOp: operationId,
                updatedAt: now(),
            };
        });
        assertSameSession(uid, session);
        return {status: 'committed', digest: res.val.digest};
    }

    async function resolveLabSlot(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot)) {
            throw new Error('Slot-Klärung ungültig.');
        }
        const {uid} = currentCreds();
        const cur = await read(slotPath(uid, input.slot));
        if (isObj(cur) && cur.lockId === input.lockId && cur.lastOp === operationId && HEX_HASH.test(cur.digest || '')) {
            return {status: 'committed', digest: cur.digest};
        }
        return {status: 'cancelled'};
    }

    async function commitOrReleaseLabSlot(operationId, input, {commitHome}) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 ||
            !HEX_ID.test(input.lockId || '') || !HEX_HASH.test(input.expectedDigest || '')) {
            throw new Error('Slotfreigabe ungültig.');
        }
        const {uid, session} = currentCreds();
        const cur = await read(slotPath(uid, input.slot));
        assertSameSession(uid, session);
        if (!isObj(cur) || cur.lockId !== input.lockId) {
            throw new Error('Slotsperre nicht gefunden.');
        }
        if (cur.state === 'released' && cur.lastReleaseOp === operationId) {
            return {status: 'released', lockId: input.lockId, digest: input.expectedDigest};
        }
        if (cur.state !== 'active' || cur.digest !== input.expectedDigest) {
            throw new Error('Slotzustand nicht freigabefähig.');
        }
        if (commitHome && isObj(cur.save)) {
            const committedSave = {...copy(cur.save), _session: session};
            await write(`saves/${uid}/${input.slot}`, committedSave);
            assertSameSession(uid, session);
        }
        await write(slotPath(uid, input.slot), {
            ...cur,
            state: 'released',
            lastReleaseOp: operationId,
            releasedAt: now(),
            session,
        });
        assertSameSession(uid, session);
        return {status: 'released', lockId: input.lockId, digest: input.expectedDigest};
    }

    async function adoptLabSlot(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot) || !HEX_ID.test(input.lockId || '') ||
            !isKey(input.fromSession) || !HEX_HASH.test(input.expectedDigest || '')) {
            throw new Error('Slotübernahme ungültig.');
        }
        const {uid, session} = currentCreds();
        let pendingStatus = 'none';
        let pendingDigest;
        let nextDigest = input.expectedDigest;
        let nextSave = null;
        if (input.pending && isObj(input.pending.input) && isObj(input.pending.input.guest)) {
            nextSave = copy(input.pending.input.guest);
            nextDigest = await fingerprintSlotSnapshotWeb(nextSave, crypto);
            pendingStatus = 'committed';
            pendingDigest = nextDigest;
        }
        await transact(slotPath(uid, input.slot), cur => {
            if (!isObj(cur) || cur.state !== 'active' || cur.lockId !== input.lockId) {
                throw new Error('Slotsperre nicht übernehmbar.');
            }
            if (cur.lastAdoptOp === operationId) return cur;
            return {
                ...cur,
                session,
                digest: nextSave ? nextDigest : cur.digest,
                save: nextSave || cur.save,
                lastAdoptOp: operationId,
                adoptedAt: now(),
            };
        });
        assertSameSession(uid, session);
        const out = {
            status: 'adopted',
            lockId: input.lockId,
            slot: input.slot,
            fromSession: input.fromSession,
            session,
            digest: nextSave ? nextDigest : input.expectedDigest,
            pendingStatus,
        };
        if (pendingStatus === 'committed') out.pendingDigest = pendingDigest;
        return out;
    }

    async function recoverLabSlotBoundary(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !Number.isInteger(input.slot) || !HEX_ID.test(input.lockId || '') ||
            !isKey(input.fromSession) || !HEX_HASH.test(input.expectedDigest || '')) {
            throw new Error('Grenz-Recovery ungültig.');
        }
        const {uid, session} = currentCreds();
        const cur = await read(slotPath(uid, input.slot));
        assertSameSession(uid, session);
        if (input.kind === 'acquire') {
            const status = isObj(cur) && cur.state === 'active' && cur.lockId === input.lockId ? 'active' : 'cancelled';
            if (status === 'active') {
                await write(slotPath(uid, input.slot), {...cur, session});
            }
            return {status, kind: 'acquire', slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest};
        }
        if (isObj(cur) && cur.state === 'released') {
            return {status: 'released', kind: input.kind, slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest};
        }
        if (isObj(cur) && cur.state === 'active' && cur.lockId === input.lockId) {
            await write(slotPath(uid, input.slot), {...cur, session});
            return {status: 'active', kind: input.kind, slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest};
        }
        throw new Error('Grenz-Recovery nicht auflösbar.');
    }

    // -------------------------------------------------------------------------
    // Shared Combat (`coopDirect/teams/$teamId/combat`)
    // -------------------------------------------------------------------------
    async function startLabCombat(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !HEX_ID.test(input.teamId || '') || !HEX_ID.test(input.encounterId || '')) {
            throw new Error('Kampfstart ungültig.');
        }
        const {uid, session, meta, partnerUid} = await requireActiveMember(input.teamId);
        if (meta.host !== uid) throw new Error('Nur der Gastgeber startet einen gemeinsamen Kampf.');
        await syncCombatProfile(input.teamId);
        const [hostProfileRaw, guestProfileRaw, existing, activeDungeon] = await Promise.all([
            read(`coopDirect/teams/${input.teamId}/profiles/${uid}`),
            read(`coopDirect/teams/${input.teamId}/profiles/${partnerUid}`),
            read(`coopDirect/teams/${input.teamId}/combat`),
            read(`coopDirect/teams/${input.teamId}/dungeon/payload`),
        ]);
        assertSameSession(uid, session);
        if (isObj(existing) && existing.lastOp === operationId && isObj(existing.state)) {
            return {battleId: existing.state.id, revision: existing.state.revision, status: existing.state.status};
        }
        if (isObj(existing) && isObj(existing.state) && existing.state.status === 'active') {
            throw new Error('Es läuft bereits ein gemeinsamer Kampf.');
        }
        if (!isObj(hostProfileRaw) || !isObj(guestProfileRaw)) {
            throw new Error('Spielerprofile für Kampf nicht bereit.');
        }
        const stripProfile = p => ({
            uid: p.uid, hp: p.hp, maxHp: p.maxHp, str: p.str, per: p.per, agi: p.agi, armor: p.armor,
            damage: p.damage, ranged: !!p.ranged, ammo: p.ammo, ammoCost: p.ammoCost,
            stimpacks: p.stimpacks, heal: p.heal, crit: p.crit, weaponPerk: p.weaponPerk || 0,
        });
        const g = getGame();
        const sectorX = coord(g?.state?.sector?.x, 10) ? g.state.sector.x : 0;
        const sectorY = coord(g?.state?.sector?.y, 10) ? g.state.sector.y : 0;
        const encounter = buildDirectEncounter({
            sectorX,
            sectorY,
            hostLvl: hostProfileRaw.lvl || 1,
            guestLvl: guestProfileRaw.lvl || 1,
            monsters: activeMonsters(),
            items: activeItems(),
            rng,
        });
        if (isObj(activeDungeon) && activeDungeon.status === 'active' && Number.isInteger(activeDungeon.level)) {
            const dLevel = Math.max(1, Math.min(3, activeDungeon.level));
            const dungeonLabel = {
                market: 'Supermarkt', cave: 'Höhle', military: 'Militärbunker', raider: 'Raider-Lager', tower: 'Funkturm'
            }[activeDungeon.type] || 'Dungeon';
            if (dLevel === 3) {
                const bossConfigs = {
                    market: {baseId: 'raider', name: 'Koop-Boss: „Klingenzahn“', hpMult: 3.0, dmgMult: 1.5, lootMult: 3.0},
                    cave: {baseId: 'radScorpion', name: 'Koop-Boss: Königin der Tiefe', hpMult: 2.8, dmgMult: 1.45, lootMult: 3.0},
                    military: {baseId: 'sentryBot', name: 'Koop-Boss: Wachbot MK-IX', hpMult: 2.6, dmgMult: 1.4, lootMult: 3.0},
                    raider: {baseId: 'superMutant', name: 'Koop-Boss: Kriegsherr „Eisenfaust“', hpMult: 2.8, dmgMult: 1.45, lootMult: 3.0},
                    tower: {baseId: 'deathclaw', name: 'Koop-Boss: Alpha-Todeskralle', hpMult: 2.5, dmgMult: 1.35, lootMult: 3.0},
                };
                const cfg = bossConfigs[activeDungeon.type] || bossConfigs.market;
                const monsters = activeMonsters();
                const tmpl = monsters[cfg.baseId] || encounter.enemy;
                const minXp = Array.isArray(tmpl.xp) ? Number(tmpl.xp[0] || 20) : Number(tmpl.xp || 20);
                const maxXp = Array.isArray(tmpl.xp) ? Number(tmpl.xp[1] || minXp) : minXp;
                const termOpen = activeDungeon.terminal?.status === 'open';
                const shieldMult = termOpen ? 1.0 : 1.25;
                encounter.enemy = {
                    ...encounter.enemy,
                    id: cfg.baseId,
                    name: `${cfg.name} (${dungeonLabel} E3${termOpen ? '' : ' · SCHILD'})`,
                    hp: Math.max(40, Math.round((Number(tmpl.hp) || 50) * cfg.hpMult * shieldMult)),
                    dmg: Math.max(5, Math.round((Number(tmpl.dmg) || 10) * cfg.dmgMult)),
                    xp: [Math.round(minXp * 3), Math.round(maxXp * 3)],
                    loot: Math.round((Number(tmpl.loot) || 30) * cfg.lootMult),
                    isBoss: true,
                };
            } else {
                const mult = dLevel === 2 ? 1.5 : 1.2;
                encounter.enemy.name = `${encounter.enemy.name} (${dungeonLabel} E${dLevel})`;
                encounter.enemy.hp = Math.max(10, Math.round(encounter.enemy.hp * mult));
                encounter.enemy.dmg = Math.max(2, Math.round(encounter.enemy.dmg * (1 + (dLevel - 1) * 0.2)));
                encounter.enemy.loot = Math.round((encounter.enemy.loot || 10) * (1 + dLevel * 0.25));
            }
        }
        const battle = startSharedCombat({
            id: input.encounterId,
            teamId: input.teamId,
            sectorX: encounter.sectorX,
            sectorY: encounter.sectorY,
            enemy: encounter.enemy,
            players: [stripProfile(hostProfileRaw), stripProfile(guestProfileRaw)],
        });
        const res = await transact(`coopDirect/teams/${input.teamId}/combat`, cur => {
            if (isObj(cur) && cur.lastOp === operationId) return cur;
            if (isObj(cur) && isObj(cur.state) && cur.state.status === 'active') {
                throw new Error('Es läuft bereits ein gemeinsamer Kampf.');
            }
            return {state: battle, lastOp: operationId, session, updatedAt: now()};
        });
        const saved = res.val.state;
        return {battleId: saved.id, revision: saved.revision, status: saved.status};
    }

    async function actLabCombat(operationId, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !HEX_ID.test(input.teamId || '') || !HEX_ID.test(input.battleId || '') ||
            !Number.isSafeInteger(input.revision) || !['attack', 'heal', 'flee', 'cover', 'aid', 'evade', 'taunt', 'mark', 'teamHeal'].includes(input.action)) {
            throw new Error('Kampfzug ungültig.');
        }
        const {uid, session} = await requireActiveMember(input.teamId);
        const lootPolicy = activeLootPolicy();
        const res = await transact(`coopDirect/teams/${input.teamId}/combat`, cur => {
            if (!isObj(cur) || !isObj(cur.state)) throw new Error('Kein aktiver Kampf.');
            if (cur.lastOp === operationId) return cur;
            if (cur.state.id !== input.battleId) throw new Error('Kampfgeneration geändert.');
            const next = advanceSharedCombat(cur.state, {
                uid,
                revision: input.revision,
                action: input.action,
                part: input.part,
            }, rng, lootPolicy);
            return {state: next, lastOp: operationId, session, updatedAt: now()};
        });
        const saved = res.val.state;
        return {battleId: saved.id, revision: saved.revision, status: saved.status};
    }

    async function readLabCombat(teamId) {
        await requireActiveMember(teamId);
        const node = await read(`coopDirect/teams/${teamId}/combat`);
        if (!isObj(node) || !isObj(node.state)) throw new Error('Kein Kampf gefunden.');
        return copy(node.state);
    }

    async function resolveLabCombat(operationId, commandKind, input) {
        if (!HEX_ID.test(operationId || '') || !isObj(input) || !HEX_ID.test(input.teamId || '')) {
            throw new Error('Kampfauflösung ungültig.');
        }
        await requireActiveMember(input.teamId);
        const node = await read(`coopDirect/teams/${input.teamId}/combat`);
        if (isObj(node) && node.lastOp === operationId && isObj(node.state)) {
            return {
                status: 'committed',
                result: {battleId: node.state.id, revision: node.state.revision, status: node.state.status},
            };
        }
        return {status: 'cancelled'};
    }

    async function settleCombatCore(input, expectedStatus) {
        if (!isObj(input) || !HEX_ID.test(input.teamId || '') || !HEX_ID.test(input.battleId || '')) {
            throw new Error('Kampfabrechnung ungültig.');
        }
        const {uid, session} = await requireActiveMember(input.teamId);
        const node = await read(`coopDirect/teams/${input.teamId}/combat`);
        if (!isObj(node) || !isObj(node.state) || node.state.id !== input.battleId || !expectedStatus.includes(node.state.status)) {
            throw new Error('Kampf nicht abrechenbar.');
        }
        await write(`coopDirect/teams/${input.teamId}/combatSettled/${uid}`, {
            battleId: input.battleId,
            status: 'settled',
            at: now(),
            session,
        });
        return {status: 'settled', battleId: input.battleId};
    }

    // -------------------------------------------------------------------------
    // Direct Sector Travel Clients (`coopDirect/teams/$teamId/travel*`)
    // -------------------------------------------------------------------------
    function createDirectSectorClients({teamId, other, host, until, getState, isProtected, serverNow}) {
        if (!HEX_ID.test(teamId) || !isKey(other) || !isKey(host) || !Number.isSafeInteger(until) ||
            typeof getState !== 'function' || typeof isProtected !== 'function' || typeof serverNow !== 'function') {
            throw new Error('Sektorclient unvollständig.');
        }
        const checkState = () => {
            const {uid} = currentCreds();
            const st = getState();
            if (!isObj(st) || st.isGameOver) throw new Error('Sitzung oder Charakter geändert.');
            return {uid, st};
        };
        const travelPath = `coopDirect/teams/${teamId}/travel`;
        const readyPath = `coopDirect/teams/${teamId}/travelReady`;
        const targetPath = `coopDirect/teams/${teamId}/travelTarget`;

        const travelValidate = value => {
            const fields = 'id,revision,initiator,fromX,fromY,toX,toY,teamUntil,deadline,status';
            if (!exact(value, fields) || !HEX_ID.test(value.id) || !Number.isSafeInteger(value.revision) || value.revision < 1 ||
                ![host, other].includes(value.initiator) ||
                !coord(value.fromX, 10) || !coord(value.fromY, 10) || !coord(value.toX, 10) || !coord(value.toY, 10) ||
                Math.abs(value.fromX - value.toX) + Math.abs(value.fromY - value.toY) !== 1 ||
                value.teamUntil !== until || !Number.isSafeInteger(value.deadline) || value.deadline > until ||
                !['pending', 'accepted', 'declined', 'cancelled', 'expired'].includes(value.status)) {
                throw new Error('Sektorwechsel-Datensatz ungültig.');
            }
            return value;
        };

        const travelClient = Object.freeze({
            async read() {
                checkState();
                const payload = await read(`${travelPath}/payload`);
                if (payload === null) return null;
                return copy(travelValidate(payload));
            },
            async request(toX, toY) {
                const {uid, st} = checkState();
                const {session} = currentCreds();
                if (st.view !== 'map' || st.enemy || st.inDialog || st.dungeonLevel || !coord(st.sector?.x, 10) || !coord(st.sector?.y, 10)) {
                    throw new Error('Sektorwechsel nur auf freier Karte.');
                }
                const origin = {x: st.sector.x, y: st.sector.y};
                if (!coord(toX, 10) || !coord(toY, 10) || Math.abs(origin.x - toX) + Math.abs(origin.y - toY) !== 1) {
                    throw new Error('Ungültiger Zielsektor.');
                }
                const previous = await travelClient.read();
                const t = await serverNow();
                checkState();
                if (previous?.status === 'pending' && previous.teamUntil === until && previous.deadline > t) {
                    throw new Error('Sektorwechsel bereits offen.');
                }
                const next = travelValidate({
                    id: randomHex(),
                    revision: (previous?.revision || 0) + 1,
                    initiator: uid,
                    fromX: origin.x,
                    fromY: origin.y,
                    toX,
                    toY,
                    teamUntil: until,
                    deadline: Math.min(t + 30000, until),
                    status: 'pending',
                });
                await write(travelPath, {session, payload: copy(next)});
                return Object.freeze(copy(next));
            },
            async respond(observed, decision) {
                const {uid, st} = checkState();
                const {session} = currentCreds();
                const proposal = copy(travelValidate(observed));
                if (proposal.status !== 'pending' || !['accepted', 'declined', 'cancelled', 'expired'].includes(decision)) {
                    throw new Error('Sektorantwort ungültig.');
                }
                const t = await serverNow();
                if ((decision === 'accepted' || decision === 'declined') && (proposal.initiator === uid || proposal.deadline <= t)) {
                    throw new Error('Sektorantwort nicht erlaubt.');
                }
                if (decision === 'cancelled' && proposal.initiator !== uid) {
                    throw new Error('Sektorabbruch nicht erlaubt.');
                }
                if (decision === 'accepted' && (st.sector?.x !== proposal.fromX || st.sector?.y !== proposal.fromY)) {
                    throw new Error('Ausgangssektor geändert.');
                }
                const next = {...proposal, status: decision};
                await write(travelPath, {session, payload: copy(next)});
                return Object.freeze(copy(next));
            },
        });

        const checkReadyRecord = v => exact(v, 'id,revision,teamUntil,mapDigest,status') &&
            HEX_ID.test(v.id) && Number.isSafeInteger(v.revision) && v.revision > 0 &&
            Number.isSafeInteger(v.teamUntil) && HEX_HASH.test(v.mapDigest) && ['ready', 'installed'].includes(v.status);

        const readyRead = async member => {
            checkState();
            const v = await read(`${readyPath}/${member}/payload`);
            if (v === null) return null;
            if (!checkReadyRecord(v)) throw new Error('Sektorvorbereitung beschädigt.');
            return copy(v);
        };
        const sameReady = (a, b) => a && b && ['id', 'revision', 'teamUntil', 'mapDigest'].every(k => a[k] === b[k]);
        const readyClient = Object.freeze({
            readOwn: () => readyRead(currentCreds().uid),
            readOther: () => readyRead(other),
            async prepare(travel, mapDigest) {
                const {uid, session} = currentCreds();
                const expected = {id: travel.id, revision: travel.revision, teamUntil: travel.teamUntil, mapDigest, status: 'ready'};
                const old = await readyRead(uid);
                if (old?.id === expected.id) {
                    if (!sameReady(old, expected)) throw new Error('Vorbereitung widersprüchlich.');
                    return Object.freeze(old);
                }
                await write(`${readyPath}/${uid}`, {session, payload: copy(expected)});
                return Object.freeze(copy(expected));
            },
            async installed(travel, mapDigest) {
                const {uid, session} = currentCreds();
                const expected = {id: travel.id, revision: travel.revision, teamUntil: travel.teamUntil, mapDigest, status: 'installed'};
                const old = await readyRead(uid);
                const otherRec = await readyRead(other);
                if (!sameReady(old, expected) || !sameReady(otherRec, expected)) {
                    throw new Error('Beide Sektoren nicht vorbereitet.');
                }
                if (old.status === 'installed') return Object.freeze(old);
                await write(`${readyPath}/${uid}`, {session, payload: copy(expected)});
                return Object.freeze(copy(expected));
            },
        });

        const checkProtectedTarget = () => {
            if (isProtected() !== true) throw new Error('Zielkartentransport nicht geschützt.');
            return checkState();
        };
        const acceptedDecision = async () => {
            checkProtectedTarget();
            const proposal = await travelClient.read();
            const t = await serverNow();
            checkProtectedTarget();
            if (!isObj(proposal) || proposal.status !== 'accepted' || proposal.teamUntil !== until || t >= proposal.deadline || t >= until) {
                throw new Error('Sektorentscheidung abgelaufen oder geändert.');
            }
            return proposal;
        };
        const targetClient = Object.freeze({
            async publish(target) {
                const {uid} = checkProtectedTarget();
                const {session} = currentCreds();
                if (uid !== host) throw new Error('Nur der Gastgeber veröffentlicht die Zielkarte.');
                const p = await acceptedDecision();
                if (!isObj(target) || target.sector?.x !== p.toX || target.sector?.y !== p.toY || !BIOMES.has(target.biome) ||
                    !Array.isArray(target.map) || target.map.length !== 50) {
                    throw new Error('Zielkarte ungültig.');
                }
                const payload = {
                    id: p.id,
                    revision: p.revision,
                    teamUntil: until,
                    sectorX: p.toX,
                    sectorY: p.toY,
                    seed: target.seed,
                    biome: target.biome,
                    map: target.map.map(r => r.join('')).join(''),
                };
                await write(targetPath, {session, payload});
                return copy(target);
            },
            async load() {
                const p = await acceptedDecision();
                const v = await read(`${targetPath}/payload`);
                if (!isObj(v) || v.id !== p.id || v.revision !== p.revision || v.teamUntil !== until ||
                    v.sectorX !== p.toX || v.sectorY !== p.toY || !BIOMES.has(v.biome) ||
                    typeof v.map !== 'string' || !/^[\x20-\x7e]{2500}$/.test(v.map)) {
                    throw new Error('Zielkartendatensatz ungültig.');
                }
                return {
                    sector: {x: v.sectorX, y: v.sectorY},
                    seed: v.seed,
                    biome: v.biome,
                    map: Array.from({length: 50}, (_, y) => v.map.slice(y * 50, y * 50 + 50).split('')),
                };
            },
        });

        return {travelClient, readyClient, targetClient};
    }

    // -------------------------------------------------------------------------
    // Koop-Dungeons (`coopDirect/teams/$teamId/dungeon`)
    // -------------------------------------------------------------------------
    const DUNGEON_TYPES = new Set(['market', 'cave', 'military', 'raider', 'tower']);

    async function readDungeon(teamId) {
        await requireActiveMember(teamId);
        const payload = await read(`coopDirect/teams/${teamId}/dungeon/payload`);
        return isObj(payload) ? copy(payload) : null;
    }

    async function startDungeon(teamId, type = 'market') {
        const {uid, session, meta} = await requireActiveMember(teamId);
        if (meta.host !== uid) throw new Error('Nur der Gastgeber startet einen Koop-Dungeon.');
        if (!DUNGEON_TYPES.has(type)) throw new Error('Dungeon-Typ ungültig.');
        const cur = await read(`coopDirect/teams/${teamId}/dungeon/payload`);
        if (isObj(cur) && cur.status === 'active') throw new Error('Es läuft bereits ein Koop-Dungeon.');
        const dungeon = {
            id: randomHex(),
            type,
            level: 1,
            status: 'active',
            startedBy: uid,
            startedAt: now(),
            claimedBy: {},
            terminal: {status: 'locked', heldBy: null, heldUntil: 0, unlockedBy: null, unlockedAt: 0},
        };
        await write(`coopDirect/teams/${teamId}/dungeon`, {session, payload: dungeon});
        return copy(dungeon);
    }

    async function holdDungeonTerminal(teamId, expectedDungeonId) {
        const {uid, session} = await requireActiveMember(teamId);
        const ts = now();
        const res = await transact(`coopDirect/teams/${teamId}/dungeon`, cur => {
            const d = cur?.payload;
            if (!isObj(d) || d.status !== 'active') throw new Error('Kein aktiver Koop-Dungeon.');
            if (expectedDungeonId && d.id !== expectedDungeonId) throw new Error('Dungeon geändert.');
            const next = copy(d);
            if (!isObj(next.terminal)) next.terminal = {status: 'locked', heldBy: null, heldUntil: 0, unlockedBy: null, unlockedAt: 0};
            if (next.terminal.status === 'open') return cur;
            next.terminal.heldBy = uid;
            next.terminal.heldUntil = ts + 12000;
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    async function breachDungeonTerminal(teamId, expectedDungeonId) {
        const {uid, session} = await requireActiveMember(teamId);
        const ts = now();
        const res = await transact(`coopDirect/teams/${teamId}/dungeon`, cur => {
            const d = cur?.payload;
            if (!isObj(d) || d.status !== 'active') throw new Error('Kein aktiver Koop-Dungeon.');
            if (expectedDungeonId && d.id !== expectedDungeonId) throw new Error('Dungeon geändert.');
            const next = copy(d);
            const term = isObj(next.terminal) ? next.terminal : {status: 'locked'};
            if (term.status === 'open') return cur;
            if (!term.heldBy || (Number(term.heldUntil) || 0) <= ts) {
                throw new Error('Terminal-Feld muss erst vom Partner gehalten werden.');
            }
            if (term.heldBy === uid) {
                throw new Error('Der Partner muss das Terminal halten, während du vorrückst.');
            }
            next.terminal = {...term, status: 'open', unlockedBy: uid, unlockedAt: ts};
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    async function advanceDungeon(teamId, expectedDungeonId) {
        const {uid, session, meta} = await requireActiveMember(teamId);
        if (meta.host !== uid) throw new Error('Nur der Gastgeber steuert den Dungeon-Fortschritt.');
        const res = await transact(`coopDirect/teams/${teamId}/dungeon`, cur => {
            const d = cur?.payload;
            if (!isObj(d) || d.status !== 'active') throw new Error('Kein aktiver Koop-Dungeon.');
            if (expectedDungeonId && d.id !== expectedDungeonId) return cur;
            const next = copy(d);
            if (next.level < 3) {
                next.level += 1;
            } else {
                next.status = 'cleared';
                next.clearedAt = now();
            }
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    async function claimDungeonReward(teamId, dungeonId) {
        const {uid, session} = await requireActiveMember(teamId);
        const res = await transact(`coopDirect/teams/${teamId}/dungeon`, cur => {
            const d = cur?.payload;
            if (!isObj(d) || d.id !== dungeonId || d.status !== 'cleared') {
                throw new Error('Dungeon-Tresor noch nicht freigeschaltet.');
            }
            const next = copy(d);
            if (!isObj(next.claimedBy)) next.claimedBy = {};
            next.claimedBy[uid] = true;
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    // -------------------------------------------------------------------------
    // Spieler-Handel (`coopDirect/teams/$teamId/trade`)
    // -------------------------------------------------------------------------
    function sanitizeTradeOffer(rawOffer) {
        if (!isObj(rawOffer)) return {caps: 0, item: null, confirmed: false};
        const caps = Number.isSafeInteger(rawOffer.caps) ? Math.max(0, Math.min(999999, rawOffer.caps)) : 0;
        let item = null;
        if (isObj(rawOffer.item) && typeof rawOffer.item.id === 'string' && rawOffer.item.id) {
            const count = Number.isSafeInteger(rawOffer.item.count) ? Math.max(1, Math.min(100, rawOffer.item.count)) : 1;
            item = {
                id: String(rawOffer.item.id).slice(0, 64),
                count,
                name: typeof rawOffer.item.name === 'string' ? rawOffer.item.name.slice(0, 80) : null,
                props: isObj(rawOffer.item.props) ? copy(rawOffer.item.props) : null,
                mods: isObj(rawOffer.item.mods) ? copy(rawOffer.item.mods) : null,
            };
        }
        return {caps, item, confirmed: false};
    }

    async function readTrade(teamId) {
        await requireActiveMember(teamId);
        const payload = await read(`coopDirect/teams/${teamId}/trade/payload`);
        return isObj(payload) ? copy(payload) : null;
    }

    async function openTrade(teamId) {
        const {uid, session, meta, partnerUid} = await requireActiveMember(teamId);
        const cur = await read(`coopDirect/teams/${teamId}/trade/payload`);
        if (isObj(cur) && cur.status === 'open') return copy(cur);
        const trade = {
            id: randomHex(),
            revision: 1,
            status: 'open',
            initiator: uid,
            host: meta.host,
            guest: meta.guest,
            offers: {
                [uid]: {caps: 0, item: null, confirmed: false},
                [partnerUid]: {caps: 0, item: null, confirmed: false},
            },
            updatedAt: now(),
        };
        await write(`coopDirect/teams/${teamId}/trade`, {session, payload: trade});
        return copy(trade);
    }

    async function offerTrade(teamId, {tradeId, caps = 0, item = null} = {}) {
        const {uid, session, partnerUid} = await requireActiveMember(teamId);
        const clean = sanitizeTradeOffer({caps, item});
        const res = await transact(`coopDirect/teams/${teamId}/trade`, cur => {
            const t = cur?.payload;
            if (!isObj(t) || t.status !== 'open' || (tradeId && t.id !== tradeId)) {
                throw new Error('Kein offener Handel.');
            }
            const next = copy(t);
            if (!isObj(next.offers)) next.offers = {};
            next.offers[uid] = clean;
            if (!isObj(next.offers[partnerUid])) next.offers[partnerUid] = {caps: 0, item: null, confirmed: false};
            next.offers[partnerUid].confirmed = false;
            next.revision = (Number(next.revision) || 0) + 1;
            next.updatedAt = now();
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    async function confirmTrade(teamId, tradeId) {
        const {uid, session, partnerUid} = await requireActiveMember(teamId);
        const res = await transact(`coopDirect/teams/${teamId}/trade`, cur => {
            const t = cur?.payload;
            if (!isObj(t) || t.status !== 'open' || (tradeId && t.id !== tradeId)) {
                throw new Error('Handel nicht mehr offen.');
            }
            const next = copy(t);
            if (!isObj(next.offers)) next.offers = {};
            if (!isObj(next.offers[uid])) next.offers[uid] = {caps: 0, item: null, confirmed: false};
            next.offers[uid].confirmed = true;
            if (next.offers[uid].confirmed && next.offers[partnerUid]?.confirmed) {
                next.status = 'committed';
                next.committedAt = now();
            }
            next.revision = (Number(next.revision) || 0) + 1;
            next.updatedAt = now();
            return {session, payload: next};
        });
        return copy(res.val.payload);
    }

    async function cancelTrade(teamId, tradeId) {
        const {session} = await requireActiveMember(teamId);
        const res = await transact(`coopDirect/teams/${teamId}/trade`, cur => {
            const t = cur?.payload;
            if (!isObj(t) || t.status !== 'open' || (tradeId && t.id !== tradeId)) return cur;
            const next = copy(t);
            next.status = 'cancelled';
            next.updatedAt = now();
            return {session, payload: next};
        });
        return isObj(res?.val?.payload) ? copy(res.val.payload) : null;
    }

    return Object.freeze({
        findMyTeam,
        readMeta,
        send,
        lookup: () => Promise.resolve({status: 'unknown'}),
        resolve: () => Promise.resolve({status: 'cancelled'}),
        readActive,
        reservePosition,
        publishPosition,
        readPosition,
        publishSector,
        readSector,
        readLabSlot,
        acquireLabSlot,
        writeLabSlot,
        resolveLabSlot,
        releaseLabSlot: (operationId, input) => commitOrReleaseLabSlot(operationId, input, {commitHome: true}),
        commitLabSlot: (operationId, input) => commitOrReleaseLabSlot(operationId, input, {commitHome: true}),
        adoptLabSlot,
        recoverLabSlotBoundary,
        startLabCombat,
        actLabCombat,
        readLabCombat,
        resolveLabCombat,
        settleLabCombat: input => settleCombatCore(input, ['won']),
        settleLabCombatOutcome: input => settleCombatCore(input, ['won', 'fled']),
        syncCombatProfile,
        readPartnerProfile,
        publishPing,
        recordOpenedChest,
        claimCoopChest,
        publishTeamEvent,
        readTeamEvents,
        sendChat,
        readChat,
        createDirectSectorClients,
        readDungeon,
        startDungeon,
        holdDungeonTerminal,
        breachDungeonTerminal,
        advanceDungeon,
        claimDungeonReward,
        readTrade,
        openTrade,
        offerTrade,
        confirmTrade,
        cancelTrade,
    });
}
