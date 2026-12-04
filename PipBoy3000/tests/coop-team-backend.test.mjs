import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createCoopTeamBackend} from '../firebase/coop-team-backend.mjs';
import {createCoopHttpHandler} from '../firebase/coop-http-handler.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';

function createScopedRtdbMock(initialTree) {
    const store = structuredClone(initialTree);
    const normalizePath = path => {
        if (typeof path !== 'string' || !path || path === '/' || path.trim() === '') {
            throw new Error(`ROOT_ACCESS_FORBIDDEN:${String(path)}`);
        }
        return path.replace(/^\/+|\/+$/g, '').split('/');
    };
    const getAt = parts => {
        let cur = store;
        for (const p of parts) {
            if (cur == null || typeof cur !== 'object') return null;
            cur = cur[p];
        }
        return cur === undefined ? null : structuredClone(cur);
    };
    const setAt = (parts, val) => {
        if (parts.length === 0) throw new Error('ROOT_WRITE_FORBIDDEN');
        if (val === null || val === undefined) {
            let cur = store;
            for (let i = 0; i < parts.length - 1; i++) {
                if (cur[parts[i]] == null || typeof cur[parts[i]] !== 'object') return;
                cur = cur[parts[i]];
            }
            delete cur[parts[parts.length - 1]];
            return;
        }
        let cur = store;
        for (let i = 0; i < parts.length - 1; i++) {
            if (cur[parts[i]] == null || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
            cur = cur[parts[i]];
        }
        cur[parts[parts.length - 1]] = structuredClone(val);
    };
    // Emuliert RTDB-Verhalten für direkte /saves-Writes (null / leere Container werden entfernt).
    const stripRtdb = val => {
        if (val === null || val === undefined) return undefined;
        if (Array.isArray(val)) {
            const arr = val.map(stripRtdb).filter(x => x !== undefined);
            return arr.length ? arr : undefined;
        }
        if (typeof val === 'object') {
            const out = {};
            for (const [k, v] of Object.entries(val)) {
                const sv = stripRtdb(v);
                if (sv !== undefined) out[k] = sv;
            }
            return Object.keys(out).length ? out : undefined;
        }
        return val;
    };

    const db = {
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
                    const current = getAt(parts);
                    const next = updater(current);
                    if (next === undefined) return {committed: false, snapshot: {val: () => current}};
                    const stored = parts[0] === 'saves' ? stripRtdb(next) : next;
                    setAt(parts, stored === undefined ? null : stored);
                    return {committed: true, snapshot: {val: () => getAt(parts)}};
                }
            };
        }
    };
    return {db, getStore: () => structuredClone(store)};
}

function baseFixture(nowMs = 1_700_000_000_000) {
    const [a, b] = ['alice', 'bob'].sort();
    const hostSave = {
        saveSlot: 0, playerName: 'Alice', worldSeed: 42, hp: 50, maxHp: 50, xp: 10, caps: 20, lvl: 2,
        stats: {STR: 6}, inventory: [{id: 'stimpack', count: 3}, {id: 'ammo', count: 12}],
        equip: {weapon: {id: 'pistol', dmg: 12, ammoType: 'ammo', ammoCost: 1}},
        sector: {x: 1, y: 2}, player: {x: 10, y: 12},
    };
    const guestSave = {
        saveSlot: 1, playerName: 'Bob', worldSeed: 99, hp: 45, maxHp: 45, xp: 5, caps: 15, lvl: 1,
        stats: {STR: 5}, inventory: [{id: 'stimpack', count: 2}],
        quests: [], equip: {weapon: null},
        sector: {x: 0, y: 0}, player: {x: 5, y: 5},
    };
    const {db, getStore} = createScopedRtdbMock({
        sessions: {alice: {id: 'S_ALICE'}, bob: {id: 'S_BOB'}},
        players: {
            alice: {name: 'Alice', _session: 'S_ALICE', lastSeen: nowMs - 1000, sector: {x: 1, y: 2}},
            bob: {name: 'Bob', _session: 'S_BOB', lastSeen: nowMs - 1000, sector: {x: 0, y: 0}},
        },
        saves: {alice: {'0': hostSave}, bob: {'1': guestSave}},
        experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: 'alice'}}},
        experimentalInvitations: {[a]: {[b]: {status: 'accepted', sender: 'alice', expiresAt: nowMs + 60000}}},
    });
    const auth = {
        async verifyIdToken(token) {
            if (token === 'tok-alice') return {uid: 'alice'};
            if (token === 'tok-bob') return {uid: 'bob'};
            throw new Error('bad token');
        }
    };
    const backend = createCoopTeamBackend({db, auth, snapshotMode: 'json-v1', now: () => nowMs});
    return {db, getStore, backend, hostSave, guestSave, nowMs};
}

test('Pfadbasiertes Coop-Backend + HTTP-Handler: kompletter Ablauf ohne Root-Zugriff', async () => {
    const f = baseFixture();
    const handler = createCoopHttpHandler({backend: f.backend, allowSameOrigin: true});
    const server = createServer((req, res) => handler(req, res));
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    try {
        // Fremder Origin und fehlendes Token werden abgelehnt.
        const badOrigin = await fetch(`${origin}/api/coop/team`, {
            method: 'POST',
            headers: {'content-type': 'application/json', 'authorization': 'Bearer tok-alice', 'origin': 'https://evil.example'},
            body: JSON.stringify({kind: 'status', session: 'S_ALICE', id: 'a'.repeat(32)})
        });
        assert.equal(badOrigin.status, 403);
        const noAuth = await fetch(`${origin}/api/coop/team`, {
            method: 'POST',
            headers: {'content-type': 'application/json'},
            body: JSON.stringify({kind: 'status', session: 'S_ALICE', id: 'a'.repeat(32)})
        });
        assert.equal(noAuth.status, 401);

        const mkClient = (session, tok) => createTeamHttpClient({
            network: {sessionId: session, auth: {currentUser: {getIdToken: async () => tok}}},
            identity: {check() {}},
            fetcher: (path, opts) => fetch(`${origin}${path}`, opts)
        });
        const alice = mkClient('S_ALICE', 'tok-alice');
        const bob = mkClient('S_BOB', 'tok-bob');

        // 1. Trupp erstellen & beitreten
        const opCreate = '1'.repeat(32);
        const created = await alice.send({operationId: opCreate, action: 'create', input: {guest: 'bob', slot: 0, name: 'Alice'}});
        assert.match(created.id, /^[a-f0-9]{32}$/);
        const teamId = created.id;
        await bob.send({operationId: '2'.repeat(32), action: 'join', input: {id: teamId, slot: 1, name: 'Bob'}});
        const active = await alice.readActive(teamId);
        assert.equal(active.status, 'active');

        // 2. Gast-Slot sperren (inkl. null/[]/{} im Original-Save via json-v1)
        const baseDigest = fingerprintSlotSnapshot(f.getStore().saves.bob['1']);
        const lockId = 'a'.repeat(32);
        const acq = await bob.acquireLabSlot(lockId, {slot: 1, expectedDigest: baseDigest});
        assert.equal(acq.operationId, lockId);
        assert.ok(f.getStore().coopSaveLocks.bob['1']);

        // 3. Sektor + Positionen synchronisieren
        const seq1 = await alice.reservePosition(teamId);
        await alice.publishSector({teamId, sequence: seq1, x: 10, y: 12, sectorX: 1, sectorY: 2, seed: 42, biome: 'wasteland', map: '.'.repeat(2500)});
        const sec = await bob.readSector(teamId);
        assert.equal(sec.sectorX, 1);
        const seq2 = await alice.reservePosition(teamId);
        await alice.publishPosition({teamId, sequence: seq2, x: 11, y: 13, sectorX: 1, sectorY: 2});
        const otherPos = await bob.readPosition(teamId);
        assert.equal(otherPos.x, 11);

        // 4. Gemeinsamer Kampf aus Katalog -> Kampf bis Sieg -> Abrechnung beider Spieler
        const started = await alice.startLabCombat('3'.repeat(32), {teamId, encounterId: '4'.repeat(32)});
        assert.match(started.battleId, /^[a-f0-9]{32}$/);
        let battle = await bob.readLabCombat(teamId);
        let step = 0;
        while (battle.status === 'active' && step < 40) {
            const turnUid = battle.players[battle.turn].uid;
            const actor = turnUid === 'alice' ? alice : bob;
            const op = (++step).toString(16).padStart(32, '0');
            await actor.actLabCombat(op, {teamId, battleId: battle.id, revision: battle.revision, action: 'attack', part: 1});
            battle = await actor.readLabCombat(teamId);
        }
        assert.equal(battle.status, 'won');
        const settleA = await alice.settleLabCombat({teamId, battleId: battle.id});
        const settleB = await bob.settleLabCombat({teamId, battleId: battle.id});
        assert.equal(settleA.status, 'settled');
        assert.equal(settleB.status, 'settled');

        // 5. Kampf-Kronkorken in gesperrten Gast-Slot übertragen
        const authBobProg = f.getStore().coopRuntime.accounts.u_bob.coopCombatProgressLab.u_bob.slot_1;
        const guestNext = {
            ...f.getStore().saves.bob['1'],
            xp: authBobProg.xp,
            caps: authBobProg.caps,
            inventory: JSON.parse(authBobProg.inventoryJson),
            quests: [],
        };
        const written = await bob.writeLabSlot('b'.repeat(32), {slot: 1, lockId, expectedDigest: baseDigest, guest: guestNext});
        assert.equal(written.status, 'committed');

        // 6. Zweiter Kampf im selben Trupp nach vollständiger Abrechnung
        const started2 = await alice.startLabCombat('5'.repeat(32), {teamId, encounterId: '6'.repeat(32)});
        assert.notEqual(started2.battleId, battle.id);

        // 7. Verlustfreie Freigabe (slot-commit) + Trupp verlassen
        const committed = await bob.commitLabSlot('c'.repeat(32), {slot: 1, lockId, expectedDigest: written.digest});
        assert.equal(committed.status, 'released');
        assert.equal(f.getStore().coopSaveLocks?.bob?.['1'], undefined);
        assert.equal(f.getStore().saves.bob['1'].caps, authBobProg.caps);
        assert.equal(f.getStore().saves.bob['1'].xp, authBobProg.xp);

        await alice.send({operationId: 'd'.repeat(32), action: 'leave', input: {id: teamId}});
        await assert.rejects(alice.readActive(teamId), /unbestätigt/);
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

test('Pfadbasiertes Coop-Backend: Boundary-Recovery, Adopt und Release nach Sitzungswechsel', async () => {
    const f = baseFixture();
    // Speichersicherer Startstand ohne null/leere Strukturen für slot-promote + slot-release.
    const cleanSave = {
        saveSlot: 1, playerName: 'Bob', worldSeed: 99, hp: 45, maxHp: 45, xp: 5, caps: 15, lvl: 1,
        inventory: [{id: 'stimpack', count: 2}], sector: {x: 0, y: 0}, player: {x: 5, y: 5},
    };
    await f.db.ref('saves/bob/1').set(cleanSave);
    const digest = fingerprintSlotSnapshot(cleanSave);
    const lockId = 'e'.repeat(32);

    const acq = await f.backend.slots.acquire({token: 'tok-bob', session: 'S_BOB', operationId: lockId}, {slot: 1, expectedDigest: digest});
    assert.equal(acq.slot, 1);
    const written = await f.backend.slots.write({token: 'tok-bob', session: 'S_BOB', operationId: 'f'.repeat(32)}, {
        slot: 1, lockId, expectedDigest: digest, guest: {...cleanSave, xp: 42}
    });
    assert.equal(written.status, 'committed');

    // Sitzungswechsel -> adopt übernimmt bestehende Sperre auf neue Session.
    await f.db.ref('sessions/bob').set({id: 'S_BOB_2'});
    const adopted = await f.backend.slots.adopt({token: 'tok-bob', session: 'S_BOB_2', operationId: 'a'.repeat(32)}, {
        slot: 1, lockId, fromSession: 'S_BOB', expectedDigest: written.digest, pending: null
    });
    assert.equal(adopted.session, 'S_BOB_2');

    // Direkte Freigabe nach Boundary-Recovery (falls kein Schatten-Blob mehr existiert -> promote erst nötig? Test mit Boundary):
    const committed = await f.backend.slots.commit({token: 'tok-bob', session: 'S_BOB_2', operationId: 'b'.repeat(32)}, {
        slot: 1, lockId, expectedDigest: written.digest
    });
    assert.equal(committed.status, 'released');
    assert.equal(f.getStore().saves.bob['1'].xp, 42);
    assert.equal(f.getStore().coopSaveLocks?.bob?.['1'], undefined);
});
