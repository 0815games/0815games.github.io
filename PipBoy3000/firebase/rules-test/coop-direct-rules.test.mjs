// Integrationstest für direkten GitHub-Pages-Coop (`firebase-coop-client.mjs`)
// mit echtem Firebase SDK v8 gegen Auth- & RTDB-Emulator inkl. `database.rules.json`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {webcrypto} from 'node:crypto';
import {initializeTestEnvironment, assertFails} from '@firebase/rules-unit-testing';
import {initializeApp as initAdmin, deleteApp as deleteAdmin} from 'firebase-admin/app';
import {getDatabase as adminDatabase} from 'firebase-admin/database';
import {createFirebaseCoopClient} from '../../src/multiplayer/firebase-coop-client.mjs';
import {fingerprintSlotSnapshot} from '../../src/multiplayer/save-slot-admission-service.mjs';

const require = createRequire(import.meta.url);
const firebase = require('firebase8/app');
require('firebase8/auth');
require('firebase8/database');

const projectId = 'demo-pipboy';
const config = {
    apiKey: 'demo-key',
    authDomain: 'demo-pipboy.firebaseapp.com',
    projectId,
    databaseURL: `http://127.0.0.1:9000?ns=${projectId}`,
};
const deadline = p => Promise.race([p, new Promise((_, reject) => setTimeout(() => reject(new Error('Zeitüberschreitung')), 15000))]);
const mapStr = '.'.repeat(2500);
const mapGrid = () => Array.from({length: 50}, () => Array(50).fill('.'));
const randomHex = () => {
    const b = new Uint8Array(16);
    webcrypto.getRandomValues(b);
    return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
};

function makeV8Client(name) {
    const app = firebase.initializeApp(config, name);
    const auth = app.auth();
    auth.useEmulator('http://127.0.0.1:9099/');
    const db = app.database();
    db.useEmulator('127.0.0.1', 9000);
    return {app, auth, db};
}

test('Direkter Firebase-RTDB-Coop (SDK v8) + database.rules.json im Emulator', {timeout: 60000}, async () => {
    assert.equal(process.env.FIREBASE_AUTH_EMULATOR_HOST, '127.0.0.1:9099');
    assert.equal(process.env.FIREBASE_DATABASE_EMULATOR_HOST, '127.0.0.1:9000');
    const rules = await readFile(new URL('../database.rules.json', import.meta.url), 'utf8');
    const env = await initializeTestEnvironment({
        projectId,
        database: {host: '127.0.0.1', port: 9000, rules},
    });
    const hostApp = makeV8Client('coop-direct-host');
    const guestApp = makeV8Client('coop-direct-guest');
    const eveApp = makeV8Client('coop-direct-eve');
    const adminApp = initAdmin({projectId, databaseURL: `http://127.0.0.1:9000?ns=${projectId}`}, 'coop-direct-admin');

    try {
        const [hostCred, guestCred, eveCred] = await deadline(Promise.all([
            hostApp.auth.signInAnonymously(),
            guestApp.auth.signInAnonymously(),
            eveApp.auth.signInAnonymously(),
        ]));
        const hostId = hostCred.user.uid;
        const guestId = guestCred.user.uid;
        const eveId = eveCred.user.uid;
        const [a, b] = [hostId, guestId].sort();
        const now = Date.now();
        const sessionHost = 'hostDirectS1';
        const sessionGuest = 'guestDirectS1';
        const sessionEve = 'eveDirectS1';

        const hostSave = {
            saveSlot: 0, playerName: 'Ada', worldSeed: 42, hp: 50, maxHp: 50, xp: 10, caps: 25, lvl: 2,
            inventory: [{id: 'stimpack', count: 2}, {id: 'ammo', count: 10}],
            equip: {weapon: {id: 'pistol', dmg: 12, ammoType: 'ammo', ammoCost: 1}},
            sector: {x: 1, y: 1}, player: {x: 10, y: 10}, _session: sessionHost,
        };
        const guestSave = {
            saveSlot: 0, playerName: 'Bob', worldSeed: 99, hp: 40, maxHp: 40, xp: 5, caps: 15, lvl: 1,
            inventory: [{id: 'stimpack', count: 2}],
            sector: {x: 0, y: 0}, player: {x: 5, y: 5}, _session: sessionGuest,
        };

        await env.clearDatabase();
        const adminDb = adminDatabase(adminApp);
        await adminDb.ref().set({
            sessions: {
                [hostId]: {id: sessionHost, lastSeen: now},
                [guestId]: {id: sessionGuest, lastSeen: now},
                [eveId]: {id: sessionEve, lastSeen: now},
            },
            players: {
                [hostId]: {_session: sessionHost, lastSeen: now, name: 'Ada', sector: {x: 1, y: 1}},
                [guestId]: {_session: sessionGuest, lastSeen: now, name: 'Bob', sector: {x: 0, y: 0}},
            },
            saves: {
                [hostId]: {0: hostSave},
                [guestId]: {0: guestSave},
            },
            experimentalFriendPairs: {[a]: {[b]: {status: 'accepted', sender: hostId, session: sessionHost}}},
        });

        const hostGame = {
            state: {...hostSave, view: 'map'},
            items: {stimpack: {name: 'Stimpack'}, ammo: {name: 'Munition'}, pistol: {name: 'Pistole', dmg: 12, ammoType: 'ammo', ammoCost: 1}},
            monsters: {radRoach: {name: 'Rad-Kakerlake', hp: 15, dmg: 3, xp: [10, 20], loot: 2, drops: []}},
        };
        const guestGame = {
            state: {...guestSave, view: 'map'},
            items: hostGame.items,
            monsters: hostGame.monsters,
        };

        const hostNet = {active: true, myId: hostId, sessionId: sessionHost, auth: hostApp.auth, db: hostApp.db};
        const guestNet = {active: true, myId: guestId, sessionId: sessionGuest, auth: guestApp.auth, db: guestApp.db};
        const eveNet = {active: true, myId: eveId, sessionId: sessionEve, auth: eveApp.auth, db: eveApp.db};

        const hostClient = createFirebaseCoopClient({
            network: hostNet,
            identity: {check() {}},
            getGame: () => hostGame,
            now: () => Date.now(),
            crypto: webcrypto,
        });
        const guestClient = createFirebaseCoopClient({
            network: guestNet,
            identity: {check() {}},
            getGame: () => guestGame,
            now: () => Date.now(),
            crypto: webcrypto,
        });
        const eveClient = createFirebaseCoopClient({
            network: eveNet,
            identity: {check() {}},
            getGame: () => ({state: {...guestSave, saveSlot: 0, playerName: 'Eve', view: 'map'}}),
            now: () => Date.now(),
            crypto: webcrypto,
        });

        // Nicht-Freund (Eve) darf keine Einladung an Gast anlegen (weder über Client noch direkt über RTDB).
        await assert.rejects(
            () => eveClient.send({
                operationId: randomHex(),
                action: 'create',
                input: {guest: guestId, slot: 0, name: 'Eve'},
            }),
            /akzeptierten Freunden/
        );
        const evilTeamId = randomHex();
        await assertFails(eveApp.db.ref(`coopDirect/teams/${evilTeamId}/meta`).set({
            id: evilTeamId, host: eveId, guest: guestId, state: 'waiting', until: now + 60000, session: sessionEve,
        }));
        await assertFails(eveApp.db.ref(`coopDirect/invites/${guestId}/${evilTeamId}`).set({
            id: evilTeamId, host: eveId, guest: guestId, state: 'waiting', until: now + 60000, session: sessionEve,
        }));

        // 1. Host erstellt Trupp direkt über RTDB, Gast entdeckt & tritt bei.
        const created = await hostClient.send({
            operationId: randomHex(),
            action: 'create',
            input: {guest: guestId, slot: 0, name: 'Ada'},
        });
        assert.match(created.id, /^[a-f0-9]{32}$/);

        const found = await guestClient.findMyTeam();
        assert.equal(found?.team?.id, created.id);
        assert.equal(found?.team?.state, 'waiting');

        const joined = await guestClient.send({
            operationId: randomHex(),
            action: 'join',
            input: {id: created.id, slot: 0, name: 'Bob'},
        });
        assert.equal(joined.state, 'active');

        const activeCheck = await hostClient.readActive(created.id);
        assert.equal(activeCheck.status, 'active');

        // Fremde (Eve) und Regelverstöße werden von RTDB abgewiesen.
        await assertFails(eveApp.db.ref(`coopDirect/teams/${created.id}/meta`).once('value'));
        await assertFails(eveApp.db.ref(`coopDirect/invites/${guestId}`).once('value'));
        await assertFails(eveApp.db.ref(`coopDirect/accounts/${guestId}/slots/0`).once('value'));
        await assertFails(guestApp.db.ref(`coopDirect/teams/${created.id}/sector`).set({
            teamId: created.id, sequence: 99, seed: 1, x: 1, y: 1, sectorX: 1, sectorY: 1, biome: 'wasteland', map: mapStr, session: sessionGuest,
        }));
        await assertFails(hostApp.db.ref(`coopDirect/teams/${created.id}/positions/${guestId}`).set({
            x: 9, y: 9, session: sessionHost,
        }));

        // 2. Host veröffentlicht Sektor, beide veröffentlichen Positionen.
        const sSeq = await hostClient.reservePosition(created.id);
        await hostClient.publishSector({
            teamId: created.id, sequence: sSeq, seed: 42, x: 10, y: 10, sectorX: 1, sectorY: 1, biome: 'wasteland', map: mapStr,
        });
        const secRead = await guestClient.readSector(created.id);
        assert.equal(secRead.seed, 42);

        const pHostSeq = await hostClient.reservePosition(created.id);
        await hostClient.publishPosition({teamId: created.id, sequence: pHostSeq, x: 11, y: 10, sectorX: 1, sectorY: 1});
        const pGuestSeq = await guestClient.reservePosition(created.id);
        await guestClient.publishPosition({teamId: created.id, sequence: pGuestSeq, x: 6, y: 5, sectorX: 1, sectorY: 1});
        const guestSawHost = await guestClient.readPosition(created.id);
        const hostSawGuest = await hostClient.readPosition(created.id);
        assert.equal(guestSawHost.x, 11);
        assert.equal(hostSawGuest.x, 6);

        // 3. Direkter Sektorwechsel über `coopDirect/teams/$teamId/travel*`.
        const hostTravel = hostClient.createDirectSectorClients({
            teamId: created.id, other: guestId, host: hostId, until: created.until,
            getState: () => hostGame.state, isProtected: () => true, serverNow: async () => Date.now(),
        });
        const guestTravel = guestClient.createDirectSectorClients({
            teamId: created.id, other: hostId, host: hostId, until: created.until,
            getState: () => ({...guestGame.state, sector: {x: 1, y: 1}}), isProtected: () => true, serverNow: async () => Date.now(),
        });
        const prop = await hostTravel.travelClient.request(2, 1);
        const accepted = await guestTravel.travelClient.respond(prop, 'accepted');
        assert.equal(accepted.status, 'accepted');
        const target = {sector: {x: 2, y: 1}, seed: 42, biome: 'wasteland', map: mapGrid()};
        await assert.rejects(() => guestTravel.targetClient.publish(target), /Nur der Gastgeber/);
        await assertFails(guestApp.db.ref(`coopDirect/teams/${created.id}/travelTarget`).set({
            session: sessionGuest,
            payload: {id: prop.id, revision: prop.revision, teamUntil: created.until, sectorX: 2, sectorY: 1, seed: 42, biome: 'wasteland', map: mapStr},
        }));
        await hostTravel.targetClient.publish(target);
        const loadedTarget = await guestTravel.targetClient.load();
        assert.equal(loadedTarget.sector.x, 2);

        // 4. Gemeinsamer Kampf direkt über RTDB + Settlement.
        const encounterId = randomHex();
        const started = await hostClient.startLabCombat(randomHex(), {teamId: created.id, encounterId});
        assert.equal(started.battleId, encounterId);
        const battle = await guestClient.readLabCombat(created.id);
        assert.equal(battle.players.length, 2);
        const settled = await guestClient.settleLabCombatOutcome({teamId: created.id, battleId: encounterId}).catch(() => 'active');
        assert.equal(settled, 'active');

        // 4.5 Echtzeit-Chat, Taktik-Ping, atomare Truhen (First-Writer-Wins) & Team-Events im RTDB-Emulator.
        const chatMsg = await hostClient.sendChat({teamId: created.id, text: 'Treffpunkt am Bunker!'});
        assert.equal(chatMsg.uid, hostId);
        const guestChatList = await guestClient.readChat(created.id);
        assert.ok(guestChatList.some(m => m.id === chatMsg.id && m.text === 'Treffpunkt am Bunker!'));
        // Überschreiben oder Fremdzugriff im Chat wird abgewiesen
        await assertFails(guestApp.db.ref(`coopDirect/teams/${created.id}/chat/${chatMsg.id}`).set({
            id: chatMsg.id, uid: guestId, name: 'Bob', text: 'Manipuliert', at: Date.now(), session: sessionGuest,
        }));
        await assertFails(eveApp.db.ref(`coopDirect/teams/${created.id}/chat/evemsg123456`).set({
            id: 'evemsg123456', uid: eveId, name: 'Eve', text: 'Hi', at: Date.now(), session: sessionEve,
        }));

        const ping = await hostClient.publishPing(created.id, {x: 12, y: 14, sx: 2, sy: 1, label: 'HIERHIN'});
        assert.equal(ping.x, 12);
        const partnerProfile = await guestClient.readPartnerProfile(created.id);
        assert.equal(partnerProfile?.ping?.x, 12);
        await assertFails(guestApp.db.ref(`coopDirect/teams/${created.id}/pings/${hostId}`).set({
            id: 'fakeping1234', uid: hostId, x: 1, y: 1, sx: 0, sy: 0, at: Date.now(), session: sessionGuest,
        }));

        const firstChest = await hostClient.claimCoopChest(created.id, '2,1:15,16');
        assert.equal(firstChest.claimed, true);
        const secondChest = await guestClient.claimCoopChest(created.id, '2,1:15,16');
        assert.equal(secondChest.claimed, false);
        assert.equal(secondChest.alreadyOpened, true);
        await assertFails(guestApp.db.ref(`coopDirect/teams/${created.id}/chests/2_1_15_16`).set({
            openedBy: guestId, at: Date.now(), session: sessionGuest,
        }));
        await assertFails(eveApp.db.ref(`coopDirect/teams/${created.id}/chests/2_1_15_17`).set({
            openedBy: eveId, at: Date.now(), session: sessionEve,
        }));

        const ev = await hostClient.publishTeamEvent(created.id, {kind: 'chest', text: 'Truhe geöffnet!'});
        assert.ok(ev?.id);
        const events = await guestClient.readTeamEvents(created.id);
        assert.ok(events.some(e => e.id === ev.id));

        // 5. Gast-Shadow-Slot sperren, fortschreiben & direkt in `saves/$guestId/0` committen.
        const homeSnap = (await adminDb.ref(`saves/${guestId}/0`).once('value')).val();
        const homeDigest = fingerprintSlotSnapshot(homeSnap);
        const lockId = randomHex();
        const acq = await guestClient.acquireLabSlot(lockId, {slot: 0, expectedDigest: homeDigest});
        assert.equal(acq.digest, homeDigest);
        const updatedGuest = {...homeSnap, xp: 45, caps: 99};
        const wr = await guestClient.writeLabSlot(randomHex(), {slot: 0, lockId, expectedDigest: homeDigest, guest: updatedGuest});
        assert.equal(wr.status, 'committed');
        const rel = await guestClient.commitLabSlot(randomHex(), {slot: 0, lockId, expectedDigest: wr.digest});
        assert.equal(rel.status, 'released');
        const committedCloud = (await adminDb.ref(`saves/${guestId}/0`).once('value')).val();
        assert.equal(committedCloud.xp, 45);
        assert.equal(committedCloud.caps, 99);

        // 6. Trupp verlassen.
        const left = await hostClient.send({operationId: randomHex(), action: 'leave', input: {id: created.id}});
        assert.equal(left.state, 'left');
    } finally {
        await Promise.allSettled([
            hostApp.app.delete(),
            guestApp.app.delete(),
            eveApp.app.delete(),
            deleteAdmin(adminApp),
            env.cleanup(),
        ]);
    }
});
