// Pfadbasiertes Coop-Backend für Firebase RTDB (Modular Client-SDK im Emulator
// UND Firebase Admin SDK in Produktion / Vercel Serverless).
// Keine Root-Transaktion auf `/`, keine Localhost-Sperre. Alle serverseitigen
// Autoritätsdaten liegen unter `coopRuntime/*` (im RTDB-Regelwerk schreib- und
// lesegeschützt für Clients) sowie `coopSaveLocks/${uid}/${slot}` und `saves/${uid}/${slot}`.
import {createHash, randomBytes} from 'node:crypto';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createSaveSlotAdmissionService, fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotPromoteService} from '../src/multiplayer/save-slot-promote-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createSharedCombatService} from '../src/multiplayer/shared-combat-service.mjs';
import {createSharedCombatRewardService} from '../src/multiplayer/shared-combat-rewards.mjs';
import {readLockedSlotSnapshot} from '../src/multiplayer/locked-slot-snapshot.mjs';
import {getCoopGameCatalog, buildServerEncounter} from './coop-game-catalog.mjs';

const KEY_RE = /^[A-Za-z0-9_-]{1,128}$/;
const HEX_ID = /^[a-f0-9]{32}$/;
const HEX_HASH = /^[a-f0-9]{64}$/;
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const isKey = x => typeof x === 'string' && KEY_RE.test(x) && !['__proto__', 'prototype', 'constructor'].includes(x);
const copy = x => x === undefined ? null : JSON.parse(JSON.stringify(x));
const fields = (x, n) => isObj(x) && Object.keys(x).sort().join(',') === n.split(',').sort().join(',');

const ACCOUNT_KEYS = [
    'coopSaveAdmissionsLab',
    'coopLockedSaveStateLab',
    'coopLockedSaveBlobsLab',
    'coopLockedSaveJournalLab',
    'coopSaveReleasesLab',
    'coopSaveAdoptionsLab',
    'coopBoundaryRecoveriesLab',
    'coopSlotHandoffFencesLab',
    'coopSlotPromotionsLab',
    'coopCombatProgressLab',
    'coopCombatVitalsLab',
    'coopCombatAccountReceiptsLab',
];

const TEAM_KEYS = [
    'coopPositionLab',
    'coopPositionSequenceLab',
    'coopSectorLab',
    'coopCombatLab',
    'coopCombatEncounterLab',
    'coopCombatRewardBindingsLab',
    'coopCombatVitalsBindingsLab',
    'coopCombatOperationsLab',
    'coopCombatRewardReceiptsLab',
    'coopCombatSettledByLab',
];

function createDbAdapter(db, sdk) {
    if (sdk && typeof sdk.ref === 'function' && typeof sdk.get === 'function' && typeof sdk.runTransaction === 'function') {
        return {
            async read(path) {
                const snap = await sdk.get(sdk.ref(db, path));
                return snap.exists() ? snap.val() : null;
            },
            async write(path, value) {
                await sdk.set(sdk.ref(db, path), value === undefined ? null : value);
            },
            async transact(path, updater) {
                const target = sdk.ref(db, path);
                let stop;
                try {
                    if (typeof sdk.onValue === 'function') {
                        await new Promise((resolve, reject) => {
                            stop = sdk.onValue(target, () => resolve(), reject);
                        });
                    }
                    let cause = null;
                    const res = await sdk.runTransaction(target, current => {
                        cause = null;
                        try {
                            return updater(current === undefined ? null : current);
                        } catch (error) {
                            cause = error;
                            return undefined;
                        }
                    }, {applyLocally: false});
                    if (!res?.committed && cause) throw cause;
                    return {committed: res?.committed === true, val: res?.snapshot?.val?.() ?? null};
                } finally {
                    if (typeof stop === 'function') stop();
                }
            }
        };
    }
    if (db && typeof db.ref === 'function') {
        return {
            async read(path) {
                const snap = await db.ref(path).once('value');
                return snap.exists() ? snap.val() : null;
            },
            async write(path, value) {
                await db.ref(path).set(value === undefined ? null : value);
            },
            async transact(path, updater) {
                const target = db.ref(path);
                let listener = null;
                try {
                    if (typeof target.on === 'function' && typeof target.off === 'function') {
                        await new Promise((resolve, reject) => {
                            listener = target.on('value', () => resolve(), reject);
                        });
                    }
                    let cause = null;
                    const res = await target.transaction(current => {
                        cause = null;
                        try {
                            return updater(current === undefined ? null : current);
                        } catch (error) {
                            cause = error;
                            return undefined;
                        }
                    }, undefined, false);
                    if (!res?.committed && cause) throw cause;
                    return {committed: res?.committed === true, val: res?.snapshot?.val?.() ?? null};
                } finally {
                    if (listener && typeof target.off === 'function') {
                        target.off('value', listener);
                    }
                }
            }
        };
    }
    throw new Error('Firebase-Datenbankadapter unvollständig.');
}

export function createCoopTeamBackend({
    db,
    sdk,
    auth,
    itemDefs,
    lootPolicy,
    snapshotMode = 'json-v1',
    getEncounter,
    authorizeAction,
    getRewardBindings,
    bindVitals = true,
    now = Date.now,
} = {}) {
    if (!db || !auth || typeof auth.verifyIdToken !== 'function' || typeof now !== 'function' || !['raw', 'json-v1'].includes(snapshotMode)) {
        throw new Error('Coop-Backend unvollständig.');
    }
    const rtdb = createDbAdapter(db, sdk);
    const catalog = getCoopGameCatalog();
    const activeItems = itemDefs || catalog.items;
    const activeLootPolicy = lootPolicy || catalog.lootPolicy;

    const verifyIdentity = async request => {
        if (typeof request?.token !== 'string' || !request.token || request.token.length > 16384 ||
            typeof request?.session !== 'string' || !KEY_RE.test(request.session)) {
            throw new Error('Identität nicht bestätigt.');
        }
        let decoded;
        try {
            decoded = await auth.verifyIdToken(request.token, true);
        } catch {
            throw new Error('Identität nicht bestätigt.');
        }
        if (!decoded || typeof decoded.uid !== 'string' || !KEY_RE.test(decoded.uid)) {
            throw new Error('Identität nicht bestätigt.');
        }
        return {uid: decoded.uid, session: request.session};
    };

    const readPairTree = async (tree, a, b) => {
        const [x, y] = [a, b].sort();
        const val = await rtdb.read(`${tree}/${x}/${y}`);
        return {x, y, val};
    };

    const setNested = (target, pathParts, value) => {
        let cur = target;
        for (let i = 0; i < pathParts.length - 1; i++) {
            const k = pathParts[i];
            if (!isObj(cur[k])) cur[k] = {};
            cur = cur[k];
        }
        const last = pathParts[pathParts.length - 1];
        if (value == null) delete cur[last];
        else cur[last] = value;
    };

    // Liest gezielt nur die zu einer Menge von UIDs gehörenden Pfade (nie `/`).
    async function loadUserContext(uids, {pairUids, slotsByUid} = {}) {
        const uniq = [...new Set(uids.filter(isKey))];
        const root = {sessions: {}, players: {}, saves: {}, coopSaveLocks: {}, experimentalFriendPairs: {}, experimentalInvitations: {}};
        await Promise.all(uniq.map(async u => {
            const [sess, player] = await Promise.all([
                rtdb.read(`sessions/${u}`),
                rtdb.read(`players/${u}`),
            ]);
            if (sess != null) root.sessions[u] = sess;
            if (player != null) root.players[u] = player;
            const slotList = slotsByUid?.[u];
            if (Array.isArray(slotList)) {
                for (const s of slotList) {
                    const [save, lock] = await Promise.all([
                        rtdb.read(`saves/${u}/${s}`),
                        rtdb.read(`coopSaveLocks/${u}/${s}`),
                    ]);
                    if (save != null) {
                        if (!root.saves[u]) root.saves[u] = {};
                        root.saves[u][s] = save;
                    }
                    if (lock != null) {
                        if (!root.coopSaveLocks[u]) root.coopSaveLocks[u] = {};
                        root.coopSaveLocks[u][s] = lock;
                    }
                }
            } else {
                const [saves, locks] = await Promise.all([
                    rtdb.read(`saves/${u}`),
                    rtdb.read(`coopSaveLocks/${u}`),
                ]);
                if (saves != null) root.saves[u] = saves;
                if (locks != null) root.coopSaveLocks[u] = locks;
            }
        }));
        if (Array.isArray(pairUids) && pairUids.length === 2 && isKey(pairUids[0]) && isKey(pairUids[1])) {
            const [fp, inv] = await Promise.all([
                readPairTree('experimentalFriendPairs', pairUids[0], pairUids[1]),
                readPairTree('experimentalInvitations', pairUids[0], pairUids[1]),
            ]);
            if (fp.val != null) setNested(root.experimentalFriendPairs, [fp.x, fp.y], fp.val);
            if (inv.val != null) setNested(root.experimentalInvitations, [inv.x, inv.y], inv.val);
        }
        return root;
    }

    // -------------------------------------------------------------------------
    // 1. Team-Lifecycle (`coopRuntime/authority`)
    // -------------------------------------------------------------------------
    async function loadTeamContext(uids, pairUids) {
        return loadUserContext(uids, {pairUids});
    }

    function buildAuthoritySnapshot(context, authNode) {
        const node = isObj(authNode) ? authNode : {};
        return {
            ...copy(context),
            coopAuthority: {
                teams: isObj(node.teams) ? copy(node.teams) : {},
                byAccount: isObj(node.byAccount) ? copy(node.byAccount) : {},
                usedIds: isObj(node.usedIds) ? copy(node.usedIds) : {},
            },
            coopRequestLog: isObj(node.coopRequestLog) ? copy(node.coopRequestLog) : {},
        };
    }

    function extractAuthorityNode(nextRoot) {
        return {
            teams: isObj(nextRoot?.coopAuthority?.teams) ? nextRoot.coopAuthority.teams : null,
            byAccount: isObj(nextRoot?.coopAuthority?.byAccount) ? nextRoot.coopAuthority.byAccount : null,
            usedIds: isObj(nextRoot?.coopAuthority?.usedIds) ? nextRoot.coopAuthority.usedIds : null,
            coopRequestLog: isObj(nextRoot?.coopRequestLog) ? nextRoot.coopRequestLog : null,
        };
    }

    const teamService = Object.freeze({
        async create(request, input) {
            const guest = input?.guest;
            const identity = await verifyIdentity(request);
            const uids = isKey(guest) ? [identity.uid, guest] : [identity.uid];
            const context = await loadTeamContext(uids, isKey(guest) ? [identity.uid, guest] : null);
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async updater => {
                    const res = await rtdb.transact('coopRuntime/authority', authNode => {
                        const synthetic = buildAuthoritySnapshot(context, authNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return authNode;
                        return extractAuthorityNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            return svc.create(request, input);
        },
        async join(request, input) {
            const identity = await verifyIdentity(request);
            const existing = HEX_ID.test(input?.id || '') ? await rtdb.read(`coopRuntime/authority/teams/${input.id}`) : null;
            const uids = existing ? [existing.host, existing.guest, identity.uid] : [identity.uid];
            const pairUids = existing ? [existing.host, existing.guest] : null;
            const context = await loadTeamContext(uids, pairUids);
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async updater => {
                    const res = await rtdb.transact('coopRuntime/authority', authNode => {
                        const synthetic = buildAuthoritySnapshot(context, authNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return authNode;
                        return extractAuthorityNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            return svc.join(request, input);
        },
        async leave(request, input) {
            const identity = await verifyIdentity(request);
            const existing = HEX_ID.test(input?.id || '') ? await rtdb.read(`coopRuntime/authority/teams/${input.id}`) : null;
            const uids = existing ? [existing.host, existing.guest, identity.uid] : [identity.uid];
            const pairUids = existing ? [existing.host, existing.guest] : null;
            const context = await loadTeamContext(uids, pairUids);
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async updater => {
                    const res = await rtdb.transact('coopRuntime/authority', authNode => {
                        const synthetic = buildAuthoritySnapshot(context, authNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return authNode;
                        return extractAuthorityNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            return svc.leave(request, input);
        },
        async recoverOutcome(request, action, input) {
            const identity = await verifyIdentity(request);
            const [sess, authLog] = await Promise.all([
                rtdb.read(`sessions/${identity.uid}`),
                rtdb.read(`coopRuntime/authority/coopRequestLog/${identity.uid}`),
            ]);
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async () => { throw new Error('Unerwartete Transaktion.'); },
                readSnapshot: async () => ({
                    sessions: sess != null ? {[identity.uid]: sess} : {},
                    coopRequestLog: authLog != null ? {[identity.uid]: authLog} : {},
                })
            });
            return svc.recoverOutcome(request, action, input);
        },
        async resolveOutcome(request, action, input) {
            const identity = await verifyIdentity(request);
            const sess = await rtdb.read(`sessions/${identity.uid}`);
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async updater => {
                    const res = await rtdb.transact('coopRuntime/authority', authNode => {
                        const node = isObj(authNode) ? copy(authNode) : {};
                        const synthetic = {
                            sessions: sess != null ? {[identity.uid]: copy(sess)} : {},
                            coopRequestLog: isObj(node.coopRequestLog) ? node.coopRequestLog : {},
                        };
                        const next = updater(synthetic);
                        if (next === synthetic) return authNode;
                        return {
                            teams: isObj(node.teams) ? node.teams : null,
                            byAccount: isObj(node.byAccount) ? node.byAccount : null,
                            usedIds: isObj(node.usedIds) ? node.usedIds : null,
                            coopRequestLog: isObj(next?.coopRequestLog) ? next.coopRequestLog : null,
                        };
                    });
                    return {committed: res.committed};
                }
            });
            return svc.resolveOutcome(request, action, input);
        },
        async readActive(request, teamId) {
            const identity = await verifyIdentity(request);
            const team = HEX_ID.test(teamId || '') ? await rtdb.read(`coopRuntime/authority/teams/${teamId}`) : null;
            const uids = team ? [team.host, team.guest, identity.uid] : [identity.uid];
            const pairUids = team ? [team.host, team.guest] : null;
            const [context, byHost, byGuest, usedId] = await Promise.all([
                loadTeamContext(uids, pairUids),
                team ? rtdb.read(`coopRuntime/authority/byAccount/${team.host}`) : null,
                team ? rtdb.read(`coopRuntime/authority/byAccount/${team.guest}`) : null,
                HEX_ID.test(teamId || '') ? rtdb.read(`coopRuntime/authority/usedIds/${teamId}`) : null,
            ]);
            const authority = {teams: {}, byAccount: {}, usedIds: {}};
            if (team) authority.teams[teamId] = team;
            if (team && byHost != null) authority.byAccount[team.host] = byHost;
            if (team && byGuest != null) authority.byAccount[team.guest] = byGuest;
            if (usedId != null) authority.usedIds[teamId] = usedId;
            const svc = createTeamService({
                verifyIdentity: async () => identity,
                now,
                transact: async () => { throw new Error('Unerwartete Transaktion.'); },
                readSnapshot: async () => ({...context, coopAuthority: authority})
            });
            return svc.readActive(request, teamId);
        },
        async findMyTeam(request) {
            const identity = await verifyIdentity(request);
            const [sessVal, teamId] = await Promise.all([
                rtdb.read(`sessions/${identity.uid}`),
                rtdb.read(`coopRuntime/authority/byAccount/${identity.uid}`),
            ]);
            if (sessVal?.id !== identity.session) throw new Error('Sitzung ungültig.');
            if (!HEX_ID.test(teamId || '')) return {team: null};
            const team = await rtdb.read(`coopRuntime/authority/teams/${teamId}`);
            if (!team || team.id !== teamId || !Number.isFinite(team.until) || team.until <= now()) return {team: null};
            if (team.host !== identity.uid && team.guest !== identity.uid) return {team: null};
            const expectedSession = identity.uid === team.host ? team.hostSession : team.guestSession;
            if (expectedSession !== identity.session) return {team: null};
            return {
                team: {
                    id: team.id,
                    state: team.state,
                    host: team.host,
                    guest: team.guest,
                    hostName: team.hostName,
                    guestName: team.guestName || null,
                    until: team.until,
                    invitationUntil: team.invitationUntil,
                }
            };
        }
    });

    // -------------------------------------------------------------------------
    // 2. Position & Sektor (`coopRuntime/teams/${teamId}`)
    // -------------------------------------------------------------------------
    async function loadActiveTeamSnapshot(teamId, extraUid) {
        if (!HEX_ID.test(teamId || '')) return {context: {sessions: {}, players: {}, saves: {}, experimentalFriendPairs: {}, experimentalInvitations: {}}, authority: {teams: {}, byAccount: {}, usedIds: {}}};
        const team = await rtdb.read(`coopRuntime/authority/teams/${teamId}`);
        const uids = team ? [team.host, team.guest, extraUid] : [extraUid];
        const pairUids = team ? [team.host, team.guest] : null;
        const [context, byHost, byGuest, usedId] = await Promise.all([
            loadTeamContext(uids, pairUids),
            team ? rtdb.read(`coopRuntime/authority/byAccount/${team.host}`) : null,
            team ? rtdb.read(`coopRuntime/authority/byAccount/${team.guest}`) : null,
            rtdb.read(`coopRuntime/authority/usedIds/${teamId}`),
        ]);
        const authority = {teams: {}, byAccount: {}, usedIds: {}};
        if (team) authority.teams[teamId] = team;
        if (team && byHost != null) authority.byAccount[team.host] = byHost;
        if (team && byGuest != null) authority.byAccount[team.guest] = byGuest;
        if (usedId != null) authority.usedIds[teamId] = usedId;
        return {context, authority, team};
    }

    function buildTeamNodeSnapshot(context, authority, teamNode, teamId) {
        const base = {
            ...copy(context),
            coopAuthority: copy(authority),
        };
        const node = isObj(teamNode) ? teamNode : {};
        if (teamId && base.coopAuthority?.teams?.[teamId] && isObj(node.coopTeamFlags)) {
            if (node.coopTeamFlags.hostPositionSequence === true) base.coopAuthority.teams[teamId].hostPositionSequence = true;
            if (node.coopTeamFlags.guestPositionSequence === true) base.coopAuthority.teams[teamId].guestPositionSequence = true;
        }
        for (const k of TEAM_KEYS) {
            if (node[k] != null) base[k] = copy(node[k]);
        }
        return base;
    }

    function extractTeamNode(nextRoot, teamId) {
        const out = {};
        if (teamId && nextRoot?.coopAuthority?.teams?.[teamId]) {
            const t = nextRoot.coopAuthority.teams[teamId];
            const flags = {};
            if (t.hostPositionSequence === true) flags.hostPositionSequence = true;
            if (t.guestPositionSequence === true) flags.guestPositionSequence = true;
            if (Object.keys(flags).length) out.coopTeamFlags = flags;
        }
        for (const k of TEAM_KEYS) {
            if (nextRoot?.[k] != null) out[k] = nextRoot[k];
        }
        return Object.keys(out).length ? out : null;
    }

    function makeScopedTeamRunner(teamId, extraUid, extraAccounts) {
        return {
            async readSnapshot() {
                const [{context, authority}, teamNode] = await Promise.all([
                    loadActiveTeamSnapshot(teamId, extraUid),
                    HEX_ID.test(teamId || '') ? rtdb.read(`coopRuntime/teams/${teamId}`) : null,
                ]);
                const snap = buildTeamNodeSnapshot(context, authority, teamNode, teamId);
                if (extraAccounts) Object.assign(snap, extraAccounts);
                return snap;
            },
            async transact(updater) {
                if (!HEX_ID.test(teamId || '')) throw new Error('Trupp-ID ungültig.');
                const {context, authority} = await loadActiveTeamSnapshot(teamId, extraUid);
                const res = await rtdb.transact(`coopRuntime/teams/${teamId}`, teamNode => {
                    const synthetic = buildTeamNodeSnapshot(context, authority, teamNode, teamId);
                    if (extraAccounts) Object.assign(synthetic, copy(extraAccounts));
                    const next = updater(synthetic);
                    if (next === synthetic) return teamNode;
                    return extractTeamNode(next, teamId);
                });
                return {committed: res.committed};
            }
        };
    }

    const position = Object.freeze({
        async reserveSequence(request, teamId) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(teamId, identity.uid);
            return createTeamPositionService({verifyIdentity: async () => identity, ...runner, now}).reserveSequence(request, teamId);
        },
        async publish(request, input) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(input?.teamId, identity.uid);
            return createTeamPositionService({verifyIdentity: async () => identity, ...runner, now}).publish(request, input);
        },
        async readOther(request, teamId) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(teamId, identity.uid);
            return createTeamPositionService({verifyIdentity: async () => identity, ...runner, now}).readOther(request, teamId);
        }
    });

    const sector = Object.freeze({
        async publish(request, input) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(input?.teamId, identity.uid);
            return createTeamSectorService({verifyIdentity: async () => identity, ...runner, now}).publish(request, input);
        },
        async read(request, teamId) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(teamId, identity.uid);
            return createTeamSectorService({verifyIdentity: async () => identity, ...runner, now}).read(request, teamId);
        }
    });

    // -------------------------------------------------------------------------
    // 3. Account-gescopte Slots (`coopRuntime/accounts/u_${uid}` + `coopSaveLocks` + `saves`)
    // -------------------------------------------------------------------------
    function buildAccountSnapshot(uid, slot, sessionVal, saveVal, lockVal, accountNode) {
        const node = isObj(accountNode) ? accountNode : {};
        const snap = {
            sessions: sessionVal != null ? {[uid]: copy(sessionVal)} : {},
            saves: saveVal != null ? {[uid]: {[slot]: copy(saveVal)}} : {[uid]: {}},
            coopSaveLocks: lockVal != null ? {[uid]: {[slot]: copy(lockVal)}} : {[uid]: {}},
        };
        for (const k of ACCOUNT_KEYS) {
            if (node[k] != null) snap[k] = copy(node[k]);
        }
        return snap;
    }

    function extractAccountNode(nextRoot) {
        const out = {};
        for (const k of ACCOUNT_KEYS) {
            if (nextRoot?.[k] != null) out[k] = nextRoot[k];
        }
        return Object.keys(out).length ? out : null;
    }

    function resolvePendingWrites(accountNode) {
        return isObj(accountNode?.coopSlotPendingSaveWriteLab) ? accountNode.coopSlotPendingSaveWriteLab : null;
    }

    async function syncPendingSaveWrite(uid, slot) {
        const pending = await rtdb.read(`coopRuntime/accounts/u_${uid}/coopSlotPendingSaveWriteLab/slot_${slot}`);
        if (pending && isObj(pending) && pending.save !== undefined) {
            await rtdb.write(`saves/${uid}/${slot}`, pending.save);
            await rtdb.write(`coopRuntime/accounts/u_${uid}/coopSlotPendingSaveWriteLab/slot_${slot}`, null);
        }
    }

    const slots = Object.freeze({
        async acquire(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, session = identity.session;
            const slotNum = input?.slot;
            const op = request?.operationId;
            if (!fields(input, 'slot,expectedDigest') || !Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4 ||
                !HEX_HASH.test(input.expectedDigest || '') || !HEX_ID.test(op || '')) {
                throw new Error('Slotsperrbefehl ungültig.');
            }
            const sessVal = await rtdb.read(`sessions/${uid}`);
            if (sessVal?.id !== session) throw new Error('Sitzung ungültig.');

            // Zuerst Lock setzen, damit die RTDB-Regel `saves/${uid}/${slot}` für Clients einfriert.
            const lockRecord = {version: 1, operationId: op, session, slot: slotNum, digest: input.expectedDigest};
            let wroteNewLock = false;
            const lockTx = await rtdb.transact(`coopSaveLocks/${uid}/${slotNum}`, cur => {
                wroteNewLock = false;
                if (cur != null) {
                    if (fields(cur, 'version,operationId,session,slot,digest') &&
                        cur.version === 1 && cur.operationId === op && cur.session === session &&
                        cur.slot === slotNum && cur.digest === input.expectedDigest) {
                        return cur;
                    }
                    throw new Error('Heimatslot bereits gesperrt.');
                }
                wroteNewLock = true;
                return lockRecord;
            });
            if (!lockTx.committed) throw new Error('Slotsperre nicht bestätigt.');

            try {
                const [frozenSess, frozenSave, frozenLock] = await Promise.all([
                    rtdb.read(`sessions/${uid}`),
                    rtdb.read(`saves/${uid}/${slotNum}`),
                    rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
                ]);
                const svc = createSaveSlotAdmissionService({
                    verifyIdentity: async () => identity,
                    transact: async updater => {
                        const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                            const hasHistory = accountNode?.coopSaveAdmissionsLab?.[`u_${uid}`]?.[`op_${op}`] != null;
                            const lockForRoot = (wroteNewLock && !hasHistory) ? null : frozenLock;
                            const synthetic = buildAccountSnapshot(uid, slotNum, frozenSess, frozenSave, lockForRoot, accountNode);
                            const next = updater(synthetic);
                            if (next === synthetic) return accountNode;
                            return extractAccountNode(next);
                        });
                        return {committed: res.committed};
                    }
                });
                return await svc.acquire(request, input);
            } catch (error) {
                if (wroteNewLock) {
                    await rtdb.transact(`coopSaveLocks/${uid}/${slotNum}`, cur =>
                        cur && cur.operationId === op && cur.session === session ? null : cur
                    ).catch(() => {});
                }
                throw error;
            }
        },

        async write(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Gast-Savebefehl ungültig.');
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            let nextRawSave = null, rawChanged = false;
            const svc = createLockedGuestSaveService({
                verifyIdentity: async () => identity,
                snapshotMode,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        rawChanged = false; nextRawSave = null;
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        if (snapshotMode === 'raw' && next.saves?.[uid]?.[slotNum] !== undefined) {
                            rawChanged = true;
                            nextRawSave = next.saves[uid][slotNum];
                        }
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            const result = await svc.write(request, input);
            if (rawChanged) await rtdb.write(`saves/${uid}/${slotNum}`, nextRawSave);
            return result;
        },

        async resolve(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Gast-Savebefehl ungültig.');
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            const svc = createLockedGuestSaveService({
                verifyIdentity: async () => identity,
                snapshotMode,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            return svc.resolve(request, input);
        },

        async promote(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Slot-Handoff ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            let promotedSave = null, shouldWriteSave = false;
            const svc = createSaveSlotPromoteService({
                verifyIdentity: async () => identity,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        promotedSave = null; shouldWriteSave = false;
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        shouldWriteSave = true;
                        promotedSave = next.saves?.[uid]?.[slotNum] ?? null;
                        const out = extractAccountNode(next) || {};
                        out.coopSlotPendingSaveWriteLab = {
                            ...(resolvePendingWrites(accountNode) || {}),
                            [`slot_${slotNum}`]: {save: promotedSave},
                        };
                        return out;
                    });
                    return {committed: res.committed};
                }
            });
            const result = await svc.promote(request, input);
            if (shouldWriteSave) {
                await rtdb.write(`saves/${uid}/${slotNum}`, promotedSave);
                await rtdb.write(`coopRuntime/accounts/u_${uid}/coopSlotPendingSaveWriteLab/slot_${slotNum}`, null);
            }
            return result;
        },

        async resolvePromote(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Slot-Handoff ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            const svc = createSaveSlotPromoteService({
                verifyIdentity: async () => identity,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            return svc.resolve(request, input);
        },

        async release(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Slotfreigabe ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            let clearLock = false;
            const svc = createSaveSlotReleaseService({
                verifyIdentity: async () => identity,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        clearLock = false;
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        clearLock = next.coopSaveLocks?.[uid]?.[slotNum] == null;
                        if (next === synthetic) return accountNode;
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            const result = await svc.release(request, input);
            if (result?.status === 'released' && (clearLock || lockVal?.operationId === input?.lockId)) {
                await rtdb.transact(`coopSaveLocks/${uid}/${slotNum}`, cur =>
                    cur && cur.operationId === input.lockId ? null : cur
                );
            }
            return result;
        },

        // Verlustfreie Produktiv-Freigabe: übernimmt ggf. vorhandenen Schattenstand
        // (auch mit null/[]/{}) in `saves/${uid}/${slot}`, protokolliert die Freigabe
        // idempotent und hebt `coopSaveLocks/${uid}/${slot}` atomar auf.
        async commit(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, session = identity.session;
            const op = request?.operationId;
            if (!fields(input, 'slot,lockId,expectedDigest') || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 ||
                !HEX_ID.test(input.lockId || '') || !HEX_HASH.test(input.expectedDigest || '') || !HEX_ID.test(op || '')) {
                throw new Error('Slotfreigabe ungültig.');
            }
            const slotNum = input.slot;
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            if (sessVal?.id !== session) throw new Error('Sitzung ungültig.');
            const fp = createHash('sha256').update(JSON.stringify([slotNum, input.lockId, input.expectedDigest])).digest('hex');
            let saveToWrite = null, writeSave = false, unlockSlot = false, confirmed = null;
            const tx = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                saveToWrite = null; writeSave = false; unlockSlot = false; confirmed = null;
                const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                const accountKey = `u_${uid}`, slotKey = `slot_${slotNum}`;
                const old = synthetic.coopSaveReleasesLab?.[accountKey]?.[`op_${op}`];
                if (old != null) {
                    if (old.status === 'cancelled') throw new Error('Freigabevorgang geschlossen.');
                    if (!fields(old, 'session,fingerprint,status,lockId,digest') || old.session !== session || old.fingerprint !== fp ||
                        old.status !== 'released' || old.lockId !== input.lockId || old.digest !== input.expectedDigest) {
                        throw new Error('Freigabevorgang anders verwendet.');
                    }
                    unlockSlot = lockVal?.operationId === input.lockId;
                    confirmed = {status: 'released', lockId: old.lockId, digest: old.digest};
                    return accountNode;
                }
                if (!fields(lockVal, 'version,operationId,session,slot,digest') || lockVal.version !== 1 ||
                    lockVal.operationId !== input.lockId || lockVal.session !== session || lockVal.slot !== slotNum || !HEX_HASH.test(lockVal.digest)) {
                    throw new Error('Gast-Slotsperre ungültig.');
                }
                const current = synthetic.coopLockedSaveStateLab?.[accountKey]?.[slotKey];
                if (current != null && (!(fields(current, 'lockId,digest,revision') || fields(current, 'lockId,digest,revision,handoffOperationId')) ||
                    current.lockId !== input.lockId || !HEX_HASH.test(current.digest) || !Number.isSafeInteger(current.revision) || current.revision < 1)) {
                    throw new Error('Gast-Saveregister beschädigt.');
                }
                const snapshot = readLockedSlotSnapshot(synthetic, uid, slotNum, input.lockId);
                if ((current ? current.digest : lockVal.digest) !== snapshot.digest || input.expectedDigest !== snapshot.digest) {
                    throw new Error('Heimatstand oder Revision geändert.');
                }
                saveToWrite = copy(snapshot.save);
                writeSave = true;
                unlockSlot = true;
                if (!isObj(synthetic.coopSaveReleasesLab)) synthetic.coopSaveReleasesLab = {};
                if (!isObj(synthetic.coopSaveReleasesLab[accountKey])) synthetic.coopSaveReleasesLab[accountKey] = {};
                synthetic.coopSaveReleasesLab[accountKey][`op_${op}`] = {
                    session, fingerprint: fp, status: 'released', lockId: input.lockId, digest: snapshot.digest
                };
                if (synthetic.coopLockedSaveBlobsLab?.[accountKey]) delete synthetic.coopLockedSaveBlobsLab[accountKey][slotKey];
                if (synthetic.coopLockedSaveStateLab?.[accountKey]) delete synthetic.coopLockedSaveStateLab[accountKey][slotKey];
                if (synthetic.coopSlotHandoffFencesLab?.[accountKey]) delete synthetic.coopSlotHandoffFencesLab[accountKey][slotKey];
                confirmed = {status: 'released', lockId: input.lockId, digest: snapshot.digest};
                return extractAccountNode(synthetic);
            });
            if (!tx.committed || !confirmed) throw new Error('Slotfreigabe nicht bestätigt.');
            if (writeSave) await rtdb.write(`saves/${uid}/${slotNum}`, saveToWrite);
            if (unlockSlot) {
                await rtdb.transact(`coopSaveLocks/${uid}/${slotNum}`, cur =>
                    cur && cur.operationId === input.lockId ? null : cur
                );
            }
            return Object.freeze({...confirmed});
        },

        async adopt(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Slotübernahme ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            let nextLock = null, lockChanged = false;
            const svc = createSaveSlotAdoptionService({
                verifyIdentity: async () => identity,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        nextLock = null; lockChanged = false;
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        const updatedLock = next.coopSaveLocks?.[uid]?.[slotNum] ?? null;
                        if (JSON.stringify(updatedLock) !== JSON.stringify(lockVal)) {
                            lockChanged = true;
                            nextLock = updatedLock;
                        }
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            const result = await svc.adopt(request, input);
            if (lockChanged) await rtdb.write(`coopSaveLocks/${uid}/${slotNum}`, nextLock);
            return result;
        },

        async recoverBoundary(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Grenz-Recovery ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
            ]);
            let nextLock = null, lockChanged = false;
            const svc = createSaveSlotBoundaryRecoveryService({
                verifyIdentity: async () => identity,
                transact: async updater => {
                    const res = await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
                        nextLock = null; lockChanged = false;
                        const synthetic = buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode);
                        const next = updater(synthetic);
                        if (next === synthetic) return accountNode;
                        const updatedLock = next.coopSaveLocks?.[uid]?.[slotNum] ?? null;
                        if (JSON.stringify(updatedLock) !== JSON.stringify(lockVal)) {
                            lockChanged = true;
                            nextLock = updatedLock;
                        }
                        return extractAccountNode(next);
                    });
                    return {committed: res.committed};
                }
            });
            const result = await svc.recover(request, input);
            if (lockChanged) await rtdb.write(`coopSaveLocks/${uid}/${slotNum}`, nextLock);
            return result;
        },

        async read(request, input) {
            const identity = await verifyIdentity(request);
            const uid = identity.uid, slotNum = input?.slot;
            if (!Number.isInteger(slotNum) || slotNum < 0 || slotNum > 4) throw new Error('Slotlesung ungültig.');
            await syncPendingSaveWrite(uid, slotNum);
            const [sessVal, saveVal, lockVal, accountNode] = await Promise.all([
                rtdb.read(`sessions/${uid}`),
                rtdb.read(`saves/${uid}/${slotNum}`),
                rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
                rtdb.read(`coopRuntime/accounts/u_${uid}`),
            ]);
            const svc = createSaveSlotReadService({
                verifyIdentity: async () => identity,
                readSnapshot: async () => buildAccountSnapshot(uid, slotNum, sessVal, saveVal, lockVal, accountNode)
            });
            return svc.read(request, input);
        }
    });

    // -------------------------------------------------------------------------
    // 4. Gemeinsamer Kampf (`coopRuntime/teams/${teamId}` + `coopRuntime/accounts/u_${uid}`)
    // -------------------------------------------------------------------------
    async function ensureCombatProgressInitialized(uid, slotNum, session) {
        const [saveVal, lockVal] = await Promise.all([
            rtdb.read(`saves/${uid}/${slotNum}`),
            rtdb.read(`coopSaveLocks/${uid}/${slotNum}`),
        ]);
        const generation = HEX_ID.test(lockVal?.operationId || '')
            ? lockVal.operationId
            : createHash('sha256').update(JSON.stringify([uid, slotNum, session])).digest('hex').slice(0, 32);
        let entry = null;
        await rtdb.transact(`coopRuntime/accounts/u_${uid}`, accountNode => {
            const synthetic = buildAccountSnapshot(uid, slotNum, {id: session}, saveVal, lockVal, accountNode);
            let currentSave = saveVal;
            if (lockVal && HEX_ID.test(lockVal.operationId || '')) {
                try { currentSave = readLockedSlotSnapshot(synthetic, uid, slotNum, lockVal.operationId).save; } catch { /* fallback saveVal */ }
            }
            const accountKey = `u_${uid}`, slotKey = `slot_${slotNum}`;
            const existingProg = synthetic.coopCombatProgressLab?.[accountKey]?.[slotKey];
            const existingVitals = synthetic.coopCombatVitalsLab?.[accountKey]?.[slotKey];
            if (existingProg && existingProg.generation === generation && existingVitals && existingVitals.generation === generation) {
                entry = existingProg;
                return accountNode;
            }
            const inv = Array.isArray(currentSave?.inventory) ? currentSave.inventory.filter(x => isObj(x) && isKey(x.id) && Number.isSafeInteger(x.count) && x.count > 0) : [];
            const maxSlots = Number.isSafeInteger(currentSave?.maxSlots) && currentSave.maxSlots >= 1 && currentSave.maxSlots <= 1000 ? currentSave.maxSlots : 100;
            const maxHp = Math.max(1, Math.min(100000, Number.isSafeInteger(currentSave?.maxHp) ? currentSave.maxHp : 50));
            const hp = Math.max(1, Math.min(maxHp, Number.isSafeInteger(currentSave?.hp) ? currentSave.hp : maxHp));
            const weapon = currentSave?.equip?.weapon && typeof currentSave.equip.weapon === 'object' ? currentSave.equip.weapon : null;
            const def = weapon?.id && Object.hasOwn(activeItems, weapon.id) ? activeItems[weapon.id] : null;
            const ranged = !!(weapon?.ammoType || def?.ammoType);
            const ammoId = weapon?.ammoType || def?.ammoType || 'ammo';
            const countOf = itemId => inv.reduce((sum, item) => sum + (item?.id === itemId ? item.count : 0), 0);
            const ammo = ranged ? Math.min(1000000, countOf(ammoId)) : 0;
            const stimpacks = Math.min(100000, countOf('stimpack'));

            let changed = false;
            if (!existingProg || existingProg.generation !== generation) {
                entry = {
                    generation,
                    revision: 0,
                    xp: Number.isSafeInteger(currentSave?.xp) && currentSave.xp >= 0 ? currentSave.xp : 0,
                    caps: Number.isSafeInteger(currentSave?.caps) && currentSave.caps >= 0 ? currentSave.caps : 0,
                    inventoryJson: JSON.stringify(inv),
                    maxSlots,
                };
                if (!isObj(synthetic.coopCombatProgressLab)) synthetic.coopCombatProgressLab = {};
                if (!isObj(synthetic.coopCombatProgressLab[accountKey])) synthetic.coopCombatProgressLab[accountKey] = {};
                synthetic.coopCombatProgressLab[accountKey][slotKey] = entry;
                changed = true;
            } else {
                entry = existingProg;
            }
            if (!existingVitals || existingVitals.generation !== generation) {
                if (!isObj(synthetic.coopCombatVitalsLab)) synthetic.coopCombatVitalsLab = {};
                if (!isObj(synthetic.coopCombatVitalsLab[accountKey])) synthetic.coopCombatVitalsLab[accountKey] = {};
                synthetic.coopCombatVitalsLab[accountKey][slotKey] = {
                    generation,
                    revision: 0,
                    hp,
                    maxHp,
                    ammo,
                    stimpacks,
                };
                changed = true;
            }
            return changed ? extractAccountNode(synthetic) : accountNode;
        });
        return entry;
    }

    function resolveCurrentSaveForCombat(root, uid, slotNum) {
        const lockVal = root.coopSaveLocks?.[uid]?.[slotNum];
        let baseSave = root.saves?.[uid]?.[slotNum] || {};
        if (lockVal && HEX_ID.test(lockVal.operationId || '')) {
            try { baseSave = readLockedSlotSnapshot(root, uid, slotNum, lockVal.operationId).save; } catch { /* fallback */ }
        }
        const prog = root.coopCombatProgressLab?.[`u_${uid}`]?.[`slot_${slotNum}`];
        const vitals = root.coopCombatVitalsLab?.[`u_${uid}`]?.[`slot_${slotNum}`];
        if (!prog && !vitals) return baseSave;
        const merged = copy(baseSave) || {};
        if (prog && typeof prog.inventoryJson === 'string') {
            try { merged.inventory = JSON.parse(prog.inventoryJson); } catch { /* ignore */ }
        }
        if (vitals) {
            merged.hp = vitals.hp;
            merged.maxHp = vitals.maxHp;
            merged._coopVitals = {hp: vitals.hp, maxHp: vitals.maxHp, ammo: vitals.ammo, stimpacks: vitals.stimpacks};
        }
        return merged;
    }

    const defaultGetEncounter = (root, team, _who, _encounterId) => {
        const t = root.coopAuthority?.teams?.[team.id];
        if (!t) throw new Error('Trupp nicht aktiv.');
        const hostSave = resolveCurrentSaveForCombat(root, t.host, t.hostSlot);
        const guestSave = resolveCurrentSaveForCombat(root, t.guest, t.guestSlot);
        const sector = root.coopSectorLab?.[team.id]?.payload || root.players?.[t.host]?.sector || {sectorX: 0, sectorY: 0};
        return buildServerEncounter({
            sectorX: sector.sectorX ?? sector.x ?? 0,
            sectorY: sector.sectorY ?? sector.y ?? 0,
            hostUid: t.host,
            hostSave,
            guestUid: t.guest,
            guestSave,
            catalog,
        });
    };

    const defaultAuthorizeAction = (root, team, who, battleState) => {
        if (!team || !battleState || battleState.teamId !== team.id) return false;
        return Array.isArray(battleState.players) && battleState.players.some(p => p?.uid === who.uid);
    };

    const defaultGetRewardBindings = (root, team) => {
        const t = root.coopAuthority?.teams?.[team.id];
        if (!t) throw new Error('Trupp nicht aktiv.');
        return [
            {uid: t.host, slot: t.hostSlot, generation: root.coopCombatProgressLab?.[`u_${t.host}`]?.[`slot_${t.hostSlot}`]?.generation},
            {uid: t.guest, slot: t.guestSlot, generation: root.coopCombatProgressLab?.[`u_${t.guest}`]?.[`slot_${t.guestSlot}`]?.generation},
        ];
    };

    const combat = Object.freeze({
        async start(request, input) {
            const identity = await verifyIdentity(request);
            const teamId = input?.teamId;
            if (!HEX_ID.test(teamId || '')) throw new Error('Trupp-ID ungültig.');
            const team = await rtdb.read(`coopRuntime/authority/teams/${teamId}`);
            if (!team || team.state !== 'active') throw new Error('Trupp nicht aktiv.');
            await Promise.all([
                ensureCombatProgressInitialized(team.host, team.hostSlot, team.hostSession),
                ensureCombatProgressInitialized(team.guest, team.guestSlot, team.guestSession),
            ]);
            const [hostAccount, guestAccount] = await Promise.all([
                rtdb.read(`coopRuntime/accounts/u_${team.host}`),
                rtdb.read(`coopRuntime/accounts/u_${team.guest}`),
            ]);
            const mergedAccounts = {
                coopSaveLocks: {},
                coopLockedSaveStateLab: {},
                coopLockedSaveBlobsLab: {},
                coopCombatProgressLab: {},
                coopCombatVitalsLab: {},
            };
            for (const [uid, acc] of [[team.host, hostAccount], [team.guest, guestAccount]]) {
                if (acc?.coopLockedSaveStateLab?.[`u_${uid}`]) mergedAccounts.coopLockedSaveStateLab[`u_${uid}`] = acc.coopLockedSaveStateLab[`u_${uid}`];
                if (acc?.coopLockedSaveBlobsLab?.[`u_${uid}`]) mergedAccounts.coopLockedSaveBlobsLab[`u_${uid}`] = acc.coopLockedSaveBlobsLab[`u_${uid}`];
                if (acc?.coopCombatProgressLab?.[`u_${uid}`]) mergedAccounts.coopCombatProgressLab[`u_${uid}`] = acc.coopCombatProgressLab[`u_${uid}`];
                if (acc?.coopCombatVitalsLab?.[`u_${uid}`]) mergedAccounts.coopCombatVitalsLab[`u_${uid}`] = acc.coopCombatVitalsLab[`u_${uid}`];
            }
            const [hLock, gLock] = await Promise.all([
                rtdb.read(`coopSaveLocks/${team.host}/${team.hostSlot}`),
                rtdb.read(`coopSaveLocks/${team.guest}/${team.guestSlot}`),
            ]);
            if (hLock) mergedAccounts.coopSaveLocks[team.host] = {[team.hostSlot]: hLock};
            if (gLock) mergedAccounts.coopSaveLocks[team.guest] = {[team.guestSlot]: gLock};

            // Vorherigen vollständig abgerechneten (oder verlorenen) Kampf desselben Trupps freiräumen,
            // damit ein zweiter Kampf im selben Trupp starten kann.
            await rtdb.transact(`coopRuntime/teams/${teamId}`, teamNode => {
                if (!isObj(teamNode)) return teamNode;
                const prev = teamNode.coopCombatLab?.[teamId];
                if (!prev) return teamNode;
                const prevId = prev.battleId;
                const prevSettled = !!(prevId && teamNode.coopCombatRewardReceiptsLab?.[prevId] &&
                    teamNode.coopCombatSettledByLab?.[prevId]?.[team.host] &&
                    teamNode.coopCombatSettledByLab?.[prevId]?.[team.guest]);
                if (!prevSettled && prev.status !== 'down') return teamNode;
                const next = copy(teamNode);
                if (next.coopCombatLab) delete next.coopCombatLab[teamId];
                if (next.coopCombatRewardBindingsLab) delete next.coopCombatRewardBindingsLab[teamId];
                if (next.coopCombatVitalsBindingsLab) delete next.coopCombatVitalsBindingsLab[teamId];
                const out = extractTeamNode(next, teamId) || {};
                if (isObj(teamNode.coopTeamFlags)) out.coopTeamFlags = copy(teamNode.coopTeamFlags);
                return Object.keys(out).length ? out : null;
            });

            const runner = makeScopedTeamRunner(teamId, identity.uid, mergedAccounts);
            return createSharedCombatService({
                verifyIdentity: async () => identity,
                ...runner,
                getEncounter: getEncounter || defaultGetEncounter,
                authorizeAction: authorizeAction || defaultAuthorizeAction,
                getRewardBindings: getRewardBindings || defaultGetRewardBindings,
                lootPolicy: activeLootPolicy,
                bindVitals,
                now,
            }).start(request, input);
        },

        async act(request, input) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(input?.teamId, identity.uid);
            return createSharedCombatService({
                verifyIdentity: async () => identity,
                ...runner,
                getEncounter: getEncounter || defaultGetEncounter,
                authorizeAction: authorizeAction || defaultAuthorizeAction,
                getRewardBindings: getRewardBindings || defaultGetRewardBindings,
                lootPolicy: activeLootPolicy,
                bindVitals,
                now,
            }).act(request, input);
        },

        async resolve(request, kind, input) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(input?.teamId, identity.uid);
            return createSharedCombatService({
                verifyIdentity: async () => identity,
                ...runner,
                getEncounter: getEncounter || defaultGetEncounter,
                authorizeAction: authorizeAction || defaultAuthorizeAction,
                getRewardBindings: getRewardBindings || defaultGetRewardBindings,
                lootPolicy: activeLootPolicy,
                bindVitals,
                now,
            }).resolve(request, kind, input);
        },

        async read(request, teamId) {
            const identity = await verifyIdentity(request);
            const runner = makeScopedTeamRunner(teamId, identity.uid);
            return createSharedCombatService({
                verifyIdentity: async () => identity,
                ...runner,
                getEncounter: getEncounter || defaultGetEncounter,
                authorizeAction: authorizeAction || defaultAuthorizeAction,
                getRewardBindings: getRewardBindings || defaultGetRewardBindings,
                lootPolicy: activeLootPolicy,
                bindVitals,
                now,
            }).read(request, teamId);
        }
    });

    async function settleCombatForTeam(request, input, allowFlee) {
        const identity = await verifyIdentity(request);
        if (!fields(input, 'teamId,battleId') || !HEX_ID.test(input.teamId || '') || !HEX_ID.test(input.battleId || '')) {
            throw new Error('Abrechnung ungültig.');
        }
        const {teamId, battleId} = input;
        const [sessVal, teamNode] = await Promise.all([
            rtdb.read(`sessions/${identity.uid}`),
            rtdb.read(`coopRuntime/teams/${teamId}`),
        ]);
        if (sessVal?.id !== identity.session) throw new Error('Sitzung ungültig.');
        const binding = teamNode?.coopCombatRewardBindingsLab?.[teamId];
        const recipients = Array.isArray(binding?.recipients) ? binding.recipients : null;
        if (!recipients || recipients.length !== 2 || !recipients.some(r => r?.uid === identity.uid)) {
            throw new Error('Belohnungsbindung fehlt.');
        }
        const [acc0, acc1] = await Promise.all([
            rtdb.read(`coopRuntime/accounts/u_${recipients[0].uid}`),
            rtdb.read(`coopRuntime/accounts/u_${recipients[1].uid}`),
        ]);
        const syntheticProgress = {};
        const syntheticVitals = {};
        for (const [r, acc] of [[recipients[0], acc0], [recipients[1], acc1]]) {
            if (acc?.coopCombatProgressLab?.[`u_${r.uid}`]) syntheticProgress[`u_${r.uid}`] = copy(acc.coopCombatProgressLab[`u_${r.uid}`]);
            if (acc?.coopCombatVitalsLab?.[`u_${r.uid}`]) syntheticVitals[`u_${r.uid}`] = copy(acc.coopCombatVitalsLab[`u_${r.uid}`]);
        }

        let settledOutputs = null;
        const rewardSvc = createSharedCombatRewardService({
            verifyIdentity: async () => identity,
            itemDefs: activeItems,
            lootPolicy: activeLootPolicy,
            transact: async updater => {
                const res = await rtdb.transact(`coopRuntime/teams/${teamId}`, currentTeamNode => {
                    settledOutputs = null;
                    const synthetic = {
                        sessions: {[identity.uid]: copy(sessVal)},
                        ...(isObj(currentTeamNode) ? copy(currentTeamNode) : {}),
                        coopCombatProgressLab: copy(syntheticProgress),
                        coopCombatVitalsLab: copy(syntheticVitals),
                    };
                    const next = updater(synthetic);
                    if (next === synthetic) {
                        settledOutputs = {progress: syntheticProgress, vitals: syntheticVitals};
                        return currentTeamNode;
                    }
                    settledOutputs = {
                        progress: next.coopCombatProgressLab || {},
                        vitals: next.coopCombatVitalsLab || {},
                    };
                    const out = extractTeamNode(next, teamId) || {};
                    if (isObj(currentTeamNode?.coopTeamFlags)) out.coopTeamFlags = copy(currentTeamNode.coopTeamFlags);
                    if (!isObj(out.coopCombatSettledByLab)) out.coopCombatSettledByLab = isObj(currentTeamNode?.coopCombatSettledByLab) ? copy(currentTeamNode.coopCombatSettledByLab) : {};
                    if (!isObj(out.coopCombatSettledByLab[battleId])) out.coopCombatSettledByLab[battleId] = {};
                    out.coopCombatSettledByLab[battleId][identity.uid] = true;
                    return out;
                });
                return {committed: res.committed};
            }
        });
        const receipt = allowFlee
            ? await rewardSvc.settleOutcome(request, input)
            : await rewardSvc.settle(request, input);
        // Auch wenn `settle` bereits vom Partner ausgelöst war (Idempotenzpfad), eigenen Settle-Marker setzen.
        await rtdb.transact(`coopRuntime/teams/${teamId}`, currentTeamNode => {
            if (!isObj(currentTeamNode)) return currentTeamNode;
            if (currentTeamNode.coopCombatSettledByLab?.[battleId]?.[identity.uid]) return currentTeamNode;
            const next = copy(currentTeamNode);
            if (!isObj(next.coopCombatSettledByLab)) next.coopCombatSettledByLab = {};
            if (!isObj(next.coopCombatSettledByLab[battleId])) next.coopCombatSettledByLab[battleId] = {};
            next.coopCombatSettledByLab[battleId][identity.uid] = true;
            return next;
        });

        // Fortschritt und Vitaldaten idempotent je Empfänger-Account in `coopRuntime/accounts/u_${uid}` gutschreiben.
        if (settledOutputs) {
            await Promise.all(recipients.map(async r => {
                const accountKey = `u_${r.uid}`, slotKey = `slot_${r.slot}`;
                const nextProg = settledOutputs.progress?.[accountKey]?.[slotKey];
                const nextVital = settledOutputs.vitals?.[accountKey]?.[slotKey];
                await rtdb.transact(`coopRuntime/accounts/${accountKey}`, accountNode => {
                    const next = isObj(accountNode) ? copy(accountNode) : {};
                    if (!isObj(next.coopCombatAccountReceiptsLab)) next.coopCombatAccountReceiptsLab = {};
                    if (next.coopCombatAccountReceiptsLab[battleId]) return accountNode;
                    if (nextProg) {
                        if (!isObj(next.coopCombatProgressLab)) next.coopCombatProgressLab = {};
                        if (!isObj(next.coopCombatProgressLab[accountKey])) next.coopCombatProgressLab[accountKey] = {};
                        next.coopCombatProgressLab[accountKey][slotKey] = nextProg;
                    }
                    if (nextVital) {
                        if (!isObj(next.coopCombatVitalsLab)) next.coopCombatVitalsLab = {};
                        if (!isObj(next.coopCombatVitalsLab[accountKey])) next.coopCombatVitalsLab[accountKey] = {};
                        next.coopCombatVitalsLab[accountKey][slotKey] = nextVital;
                    }
                    next.coopCombatAccountReceiptsLab[battleId] = true;
                    return next;
                });
            }));
        }
        return receipt;
    }

    const combatReward = Object.freeze({
        settle: (request, input) => settleCombatForTeam(request, input, false),
        settleOutcome: (request, input) => settleCombatForTeam(request, input, true),
    });

    return Object.freeze({
        ...teamService,
        position,
        sector,
        slots,
        combat,
        combatReward,
    });
}
