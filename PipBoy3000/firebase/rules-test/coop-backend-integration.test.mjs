// Integrationstest für das pfadbasierte Produktiv-Backend (`coop-team-backend.mjs` +
// `coop-http-handler.mjs`) mit Firebase Admin SDK (`firebase-admin/auth` +
// `firebase-admin/database`) gegen den echten Firebase Auth- & RTDB-Emulator
// inklusive scharfer `database.rules.json`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {initializeTestEnvironment, assertFails, assertSucceeds} from '@firebase/rules-unit-testing';
import {initializeApp as initClient, deleteApp as deleteClient} from 'firebase/app';
import {getAuth as clientAuth, connectAuthEmulator, signInAnonymously} from 'firebase/auth';
import {ref, set, get} from 'firebase/database';
import {initializeApp as initAdmin, deleteApp as deleteAdmin} from 'firebase-admin/app';
import {getAuth as adminAuth} from 'firebase-admin/auth';
import {getDatabase as adminDatabase} from 'firebase-admin/database';
import {createCoopTeamBackend} from '../coop-team-backend.mjs';
import {createCoopHttpHandler} from '../coop-http-handler.mjs';
import {createTeamHttpClient} from '../../src/multiplayer/team-http-client.mjs';
import {fingerprintSlotSnapshot} from '../../src/multiplayer/save-slot-admission-service.mjs';

const projectId = 'demo-pipboy';
const config = {apiKey: 'demo-key', authDomain: 'demo-pipboy.firebaseapp.com', projectId};
const deadline = p => Promise.race([p, new Promise((_, reject) => setTimeout(() => reject(new Error('Zeitüberschreitung')), 15000))]);

test('Pfadbasiertes Produktiv-Backend + Admin SDK + RTDB-Regeln im Emulator', {timeout: 60000}, async () => {
    assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:9099');
    assert.equal(process.env.FIREBASE_DATABASE_EMULATOR_HOST, '127.0.0.1:9000');
    const rules = await readFile(new URL('../database.rules.json', import.meta.url), 'utf8');
    const env = await initializeTestEnvironment({
        projectId,
        database: {host: '127.0.0.1', port: 9000, rules}
    });
    const hostApp = initClient(config, 'coop-prod-host');
    const guestApp = initClient(config, 'coop-prod-guest');
    const serverApp = initAdmin({
        projectId,
        databaseURL: `http://127.0.0.1:9000?ns=${projectId}-default-rtdb`,
    }, 'coop-prod-server');
    try {
        const hostAuth = clientAuth(hostApp), guestAuth = clientAuth(guestApp);
        connectAuthEmulator(hostAuth, 'http://127.0.0.1:9099', {disableWarnings: true});
        connectAuthEmulator(guestAuth, 'http://127.0.0.1:9099', {disableWarnings: true});
        const [host, guest] = await deadline(Promise.all([signInAnonymously(hostAuth), signInAnonymously(guestAuth)]));
        const [hostToken, guestToken] = await deadline(Promise.all([host.user.getIdToken(), guest.user.getIdToken()]));
        const hostId = host.user.uid, guestId = guest.user.uid;
        const [a, b] = [hostId, guestId].sort();
        const now = Date.now(), until = now + 60000;
        const sessionHost = 'hostSess1', sessionGuest = 'guestSess1';

        const hostSave = {
            saveSlot: 0, playerName: 'Ada', worldSeed: 42, hp: 50, maxHp: 50, xp: 10, caps: 25, lvl: 2,
            inventory: [{id: 'stimpack', count: 2}, {id: 'ammo', count: 10}],
            equip: {weapon: {id: 'pistol', dmg: 12, ammoType: 'ammo', ammoCost: 1}},
            sector: {x: 1, y: 1}, player: {x: 10, y: 10},
        };
        const guestSave = {
            saveSlot: 0, playerName: 'Bob', worldSeed: 99, hp: 40, maxHp: 40, xp: 5, caps: 15, lvl: 1,
            inventory: [{id: 'stimpack', count: 2}],
            sector: {x: 0, y: 0}, player: {x: 5, y: 5},
        };

        await env.clearDatabase();
        const adminDb = adminDatabase(serverApp);
        await adminDb.ref().set({
            sessions: {[hostId]: {id: sessionHost}, [guestId]: {id: sessionGuest}},
            players: {
                [hostId]: {_session: sessionHost, lastSeen: now, name: 'Ada', sector: {x: 1, y: 1}},
                [guestId]: {_session: sessionGuest, lastSeen: now, name: 'Bob', sector: {x: 0, y: 0}},
            },
            saves: {[hostId]: {0: hostSave}, [guestId]: {0: guestSave}},
            experimentalFriendPairs: {[a]: {[b]: {status: 'accepted'}}},
            experimentalInvitations: {[a]: {[b]: {status: 'accepted', sender: hostId, expiresAt: until}}},
        });

        const hostClientDb = env.authenticatedContext(hostId).database();
        const guestClientDb = env.authenticatedContext(guestId).database();

        // Client darf coopRuntime und coopSaveLocks niemals selbst schreiben/manipulieren.
        await assertFails(set(ref(guestClientDb, `coopSaveLocks/${guestId}/0`), {version: 1}));
        await assertFails(set(ref(guestClientDb, 'coopRuntime/authority'), {evil: true}));
        await assertFails(get(ref(guestClientDb, 'coopRuntime/authority')));

        const rawBackend = createCoopTeamBackend({
            db: adminDb,
            auth: adminAuth(serverApp),
            snapshotMode: 'json-v1',
            now: () => now,
        });
        const wrapLog = (obj, label = 'backend') => {
            const out = {};
            for (const key of Object.keys(obj)) {
                const v = obj[key];
                if (typeof v === 'function') {
                    out[key] = async (...args) => {
                        try { return await v.apply(obj, args); }
                        catch (err) { console.error(`COOP_ERR[${label}.${key}]:`, err?.stack || err); throw err; }
                    };
                } else if (v && typeof v === 'object') {
                    out[key] = wrapLog(v, `${label}.${key}`);
                } else {
                    out[key] = v;
                }
            }
            return out;
        };
        const backend = wrapLog(rawBackend);
        const handler = createCoopHttpHandler({backend, allowSameOrigin: true});
        const server = createServer((req, res) => handler(req, res));
        await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
        const origin = `http://127.0.0.1:${server.address().port}`;
        try {
            const mkHttp = (authObj, sess) => createTeamHttpClient({
                network: {auth: authObj, sessionId: sess},
                identity: {check() {}},
                fetcher: async (path, opts) => {
                    const r = await fetch(origin + path, opts);
                    if (!r.ok) console.error('COOP_HTTP_ERR:', r.status, await r.clone().text());
                    return r;
                },
            });
            const hostHttp = mkHttp(hostAuth, sessionHost);
            const guestHttp = mkHttp(guestAuth, sessionGuest);

            // 1. Trupp erstellen & beitreten
            const created = await deadline(hostHttp.send({operationId: '1'.repeat(32), action: 'create', input: {guest: guestId, slot: 0, name: 'Ada'}}));
            const teamId = created.id;
            await deadline(guestHttp.send({operationId: '2'.repeat(32), action: 'join', input: {id: teamId, slot: 0, name: 'Bob'}}));
            assert.equal((await deadline(hostHttp.readActive(teamId))).status, 'active');

            // 2. Gast-Slot sperren -> direkter Client-Write auf saves/guest/0 wird von RTDB-Regeln blockiert!
            const baseDigest = fingerprintSlotSnapshot(guestSave);
            const lockId = 'a'.repeat(32);
            await deadline(guestHttp.acquireLabSlot(lockId, {slot: 0, expectedDigest: baseDigest}));
            await assertFails(set(ref(guestClientDb, `saves/${guestId}/0`), {...guestSave, xp: 999}));
            await assertFails(set(ref(hostClientDb, `coopSaveLocks/${guestId}/0`), null));

            // 3. Sektor + Positionen + gemeinsamer Kampf
            const seq = await deadline(hostHttp.reservePosition(teamId));
            await deadline(hostHttp.publishSector({teamId, sequence: seq, x: 10, y: 10, sectorX: 1, sectorY: 1, seed: 42, biome: 'wasteland', map: '.'.repeat(2500)}));
            await deadline(hostHttp.startLabCombat('3'.repeat(32), {teamId, encounterId: '4'.repeat(32)}));
            let battle = await deadline(guestHttp.readLabCombat(teamId));
            let step = 0;
            while (battle.status === 'active' && step < 40) {
                const turnUid = battle.players[battle.turn].uid;
                const actorHttp = turnUid === hostId ? hostHttp : guestHttp;
                const op = (++step).toString(16).padStart(32, '0');
                await deadline(actorHttp.actLabCombat(op, {teamId, battleId: battle.id, revision: battle.revision, action: 'attack', part: 1}));
                battle = await deadline(actorHttp.readLabCombat(teamId));
            }
            assert.equal(battle.status, 'won');
            await deadline(hostHttp.settleLabCombat({teamId, battleId: battle.id}));
            await deadline(guestHttp.settleLabCombat({teamId, battleId: battle.id}));

            // 4. Gast-Fortschritt sichern & verlustfrei freigeben (slot-commit)
            const progSnap = await adminDb.ref(`coopRuntime/accounts/u_${guestId}/coopCombatProgressLab/u_${guestId}/slot_0`).once('value');
            const prog = progSnap.val();
            const written = await deadline(guestHttp.writeLabSlot('b'.repeat(32), {
                slot: 0, lockId, expectedDigest: baseDigest,
                guest: {...guestSave, xp: prog.xp, caps: prog.caps, inventory: JSON.parse(prog.inventoryJson)}
            }));
            const committed = await deadline(guestHttp.commitLabSlot('c'.repeat(32), {slot: 0, lockId, expectedDigest: written.digest}));
            assert.equal(committed.status, 'released');

            // Nach Freigabe darf der Client seinen eigenen Slot wieder regulär speichern!
            await assertSucceeds(set(ref(guestClientDb, `saves/${guestId}/0`), {...guestSave, xp: prog.xp, caps: prog.caps, _session: sessionGuest}));
            await deadline(hostHttp.send({operationId: 'd'.repeat(32), action: 'leave', input: {id: teamId}}));
            assert.ok(hostToken && guestToken);
        } finally {
            await new Promise(resolve => server.close(resolve));
        }
    } finally {
        await Promise.allSettled([deleteClient(hostApp), deleteClient(guestApp), deleteAdmin(serverApp), env.cleanup()]);
    }
});
