import {test, before, after, beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment, assertSucceeds, assertFails} from '@firebase/rules-unit-testing';
import {ref, get, set, update, remove, runTransaction, onValue} from 'firebase/database';
import {createSaveSlotAdmissionService, fingerprintSlotSnapshot} from '../../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../../src/multiplayer/save-slot-boundary-recovery-service.mjs';

let env, a, b, other, admin, anon;
before(async () => {
  env = await initializeTestEnvironment({projectId: 'demo-pipboy', database: {
    host: '127.0.0.1', port: 9000,
    rules: await readFile(new URL('../database.rules.json', import.meta.url), 'utf8')
  }});
  a = env.authenticatedContext('alice', {email: 'alice@example.com'}).database();
  b = env.authenticatedContext('alice', {email: 'alice@example.com'}).database();
  other = env.authenticatedContext('bob', {email: 'bob@example.com'}).database();
  admin = env.authenticatedContext('y7leFkzBmqN05Dj5M2f49fP3v0a2', {email: 'owner@example.invalid'}).database();
  anon = env.unauthenticatedContext().database();
});
beforeEach(() => env.clearDatabase());
after(() => env?.cleanup());
const session = id => ({id, lastSeen: 1000});
const save = (id, level = 1) => ({_session: id, playerName: 'Ada', lvl: level});

test('legacy data remains readable and legacy unmarked writes are rejected', async () => {
  await env.withSecurityRulesDisabled(ctx => set(ref(ctx.database(), 'saves/alice/0'), {playerName:'Ada', lvl:3}));
  assert.equal((await assertSucceeds(get(ref(a, 'saves/alice/0')))).val().lvl, 3);
  await assertFails(set(ref(a, 'saves/alice/0'), {playerName:'Ada', lvl:4}));
  await assertFails(remove(ref(a, 'saves/alice/0')));
  await assertFails(get(ref(other, 'saves/alice/0')));
});

test('only current marked full saves, tombstones and presence can be written', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  await assertSucceeds(set(ref(a, 'saves/alice/0'), save('A')));
  await assertSucceeds(set(ref(a, 'players/alice'), {_session:'A', name:'Ada', lastSeen:1}));
  await assertFails(set(ref(a, 'saves/alice/0'), save('B')));
  await assertFails(remove(ref(a, 'saves/alice/0')));
  await assertFails(remove(ref(a, 'players/alice')));
  await assertFails(set(ref(other, 'saves/alice/0'), save('A')));
  await assertFails(set(ref(other, 'sessions/alice'), session('B')));
  await assertFails(set(ref(anon, 'sessions/alice'), session('B')));
  await assertSucceeds(set(ref(a, 'saves/alice/0'), {_session:'A', _deleted:true}));
});

test('takeover rejects delayed full saves, tombstones and old presence without touching new data', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  await assertSucceeds(set(ref(a, 'saves/alice/0'), save('A')));
  const lease = ref(b, 'sessions/alice');
  const ready = new Promise(resolve => { const stop = onValue(lease, snapshot => resolve({stop, snapshot})); });
  const {stop} = await ready;
  const taken = await assertSucceeds(runTransaction(lease, current => current && current.id === 'A' ? session('B') : undefined, {applyLocally:false}));
  stop();
  assert.equal(taken.committed, true);
  await assertSucceeds(set(ref(b, 'saves/alice/0'), save('B', 10)));
  await assertSucceeds(set(ref(b, 'players/alice'), {_session:'B', name:'New', lastSeen:2}));
  await assertFails(set(ref(a, 'saves/alice/0'), save('A', 2)));
  await assertFails(set(ref(a, 'saves/alice/0'), {_session:'A', _deleted:true}));
  await assertFails(set(ref(a, 'players/alice'), {_session:'A', name:'Old', lastSeen:3}));
  await assertFails(remove(ref(a, 'players/alice')));
  assert.equal((await get(ref(b, 'saves/alice/0'))).val().lvl, 10);
  assert.equal((await get(ref(b, 'players/alice'))).val().name, 'New');
});

test('admin can read and edit other accounts; other unrelated permissions stay intact', async () => {
  await env.withSecurityRulesDisabled(ctx => set(ref(ctx.database(), 'saves/alice/0'), save('A', 3)));
  assert.equal((await assertSucceeds(get(ref(admin, 'saves')))).val().alice[0].lvl, 3);
  await assertSucceeds(set(ref(admin, 'saves/alice/0/lvl'), 4));
  await assertFails(get(ref(a, 'saves')));
  await assertSucceeds(set(ref(anon, 'bug_reports/report'), {message:'Fehler'}));
  await assertFails(get(ref(anon, 'bug_reports')));
  await assertSucceeds(get(ref(admin, 'bug_reports')));
  await assertSucceeds(set(ref(a, 'leaderboard/Ada'), {lvl:4}));
  await assertFails(set(ref(anon, 'leaderboard/Ada'), {lvl:99}));
  await assertSucceeds(get(ref(anon, 'players')));
  await assertFails(set(ref(a, 'unlisted'), 1));
});


test('only the designated UID can administer; its own save remains session protected', async () => {
  const oldAdmin = env.authenticatedContext('old-admin', {email: 'admin@pipboy-system.com'}).database();
  await env.withSecurityRulesDisabled(ctx => set(ref(ctx.database(), 'saves/alice/0'), save('A', 3)));
  await assertFails(get(ref(oldAdmin, 'saves')));
  await assertFails(set(ref(oldAdmin, 'saves/alice/0/lvl'), 50));
  await assertFails(get(ref(oldAdmin, 'bug_reports')));
  await assertSucceeds(get(ref(admin, 'saves')));
  await assertSucceeds(set(ref(admin, 'saves/alice/0/lvl'), 4));
  const own = 'saves/y7leFkzBmqN05Dj5M2f49fP3v0a2/0';
  await assertFails(set(ref(admin, own), save('A')));
  await assertFails(remove(ref(admin, own)));
  await assertSucceeds(set(ref(admin, 'sessions/y7leFkzBmqN05Dj5M2f49fP3v0a2'), session('A')));
  await assertSucceeds(set(ref(admin, own), save('A')));
  await assertFails(set(ref(admin, own), save('wrong')));
  await assertFails(remove(ref(admin, own)));
});

test('bug reports may be created anonymously but only admin can change or delete them', async () => {
  await assertSucceeds(set(ref(anon, 'bug_reports/new-report'), {message:'Fehler'}));
  await assertFails(set(ref(anon, 'bug_reports/new-report'), {message:'verändert'}));
  await assertFails(remove(ref(anon, 'bug_reports/new-report')));
  await assertFails(remove(ref(a, 'bug_reports/new-report')));
  await assertFails(remove(ref(anon, 'bug_reports')));
  await assertSucceeds(remove(ref(admin, 'bug_reports/new-report')));
});

test('server-owned slot lock blocks ordinary old clients, tombstones and admin edits across sessions', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  await assertSucceeds(set(ref(a, 'saves/alice/0'), save('A', 3)));
  // Only the trusted backend (rules disabled here) can establish/remove the lock.
  await assertFails(set(ref(a, 'coopSaveLocks/alice/0'), {generation:'g1'}));
  await assertFails(set(ref(admin, 'coopSaveLocks/alice/0'), {generation:'g1'}));
  await env.withSecurityRulesDisabled(ctx => set(ref(ctx.database(), 'coopSaveLocks/alice/0'), {generation:'g1'}));
  assert.equal((await assertSucceeds(get(ref(a, 'coopSaveLocks/alice/0')))).val().generation, 'g1');
  await assertFails(get(ref(other, 'coopSaveLocks/alice/0')));
  await assertFails(remove(ref(a, 'coopSaveLocks/alice/0')));
  await assertFails(remove(ref(admin, 'coopSaveLocks/alice/0')));
  await assertFails(set(ref(a, 'saves/alice/0'), save('A', 4)));
  await assertFails(set(ref(a, 'saves/alice/0'), {_session:'A',_deleted:true}));
  await assertFails(set(ref(admin, 'saves/alice/0/lvl'), 999));
  await assertSucceeds(set(ref(a, 'saves/alice/1'), {...save('A',5),playerName:'Bea'}));
  await assertSucceeds(set(ref(b, 'sessions/alice'), session('B')));
  await assertFails(set(ref(b, 'saves/alice/0'), save('B', 6)));
  assert.equal((await get(ref(a, 'saves/alice/0'))).val().lvl, 3);
  await env.withSecurityRulesDisabled(ctx => remove(ref(ctx.database(), 'coopSaveLocks/alice/0')));
  await assertSucceeds(set(ref(b, 'saves/alice/0'), save('B', 7)));
});

test('any existing lock value fails closed; clients cannot lock another account', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  await assertFails(set(ref(other, 'coopSaveLocks/alice/0'), true));
  await assertFails(set(ref(anon, 'coopSaveLocks/alice/0'), true));
  for (const value of [false, true, 'broken', 0]) {
    await env.withSecurityRulesDisabled(ctx => set(ref(ctx.database(), 'coopSaveLocks/alice/0'), value));
    await assertFails(set(ref(a, 'saves/alice/0'), save('A')));
  }
});


test('server admission atomically binds real save snapshot to a lock enforced by rules', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  const home=save('A', 9);
  await assertSucceeds(set(ref(a, 'saves/alice/0'), home));
  const operationId='a'.repeat(32),input={slot:0,expectedDigest:fingerprintSlotSnapshot(home)};
  await env.withSecurityRulesDisabled(async ctx=>{
    const db=ctx.database(),root=ref(db,'/');
    // A live listener retains the complete root in the Firebase client cache;
    // a one-shot get alone does not pin it for runTransaction.
    const stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {
      const service=createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session:'A'}),
        transact:fn=>runTransaction(root,fn,{applyLocally:false})});
      const admission=await service.acquire({operationId},input);
      assert.equal(admission.digest,input.expectedDigest);
      assert.equal((await service.acquire({operationId},input)).operationId,operationId);
    } finally { stop(); }
  });
  assert.equal((await get(ref(a, 'saves/alice/0'))).val().lvl,9);
  assert.equal((await get(ref(a, 'coopSaveLocks/alice/0'))).val().operationId,operationId);
  await assertFails(set(ref(a, 'saves/alice/0'),save('A',10)));
  await assertFails(set(ref(admin, 'saves/alice/0/lvl'),10));
});


test('locked server guest projection preserves home and client rules reject direct writes', async () => {
  await assertSucceeds(set(ref(a, 'sessions/alice'), session('A')));
  const home={_session:'A',saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}]};
  const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4,caps:999,inventory:[{id:'loot',count:1}]};
  await assertSucceeds(set(ref(a, 'saves/alice/0'),home));
  const initial=(await get(ref(a, 'saves/alice/0'))).val(),lockId='a'.repeat(32),op='b'.repeat(32),expectedDigest=fingerprintSlotSnapshot(initial);
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {
      const args={verifyIdentity:async()=>({uid:'alice',session:'A'}),transact:fn=>runTransaction(root,fn,{applyLocally:false})};
      await createSaveSlotAdmissionService(args).acquire({operationId:lockId},{slot:0,expectedDigest});
      const service=createLockedGuestSaveService(args),input={slot:0,lockId,expectedDigest,guest};
      const written=await service.write({operationId:op},input);
      assert.equal((await service.resolve({operationId:op},input)).digest,written.digest);
    } finally { stop(); }
  });
  const result=(await get(ref(a,'saves/alice/0'))).val();
  assert.equal(result.worldSeed,101);assert.deepEqual(result.sector,home.sector);assert.equal(result.xp,4);assert.equal(result.caps,12);
  assert.equal(result.inventory[0].id,'loot');
  await assertFails(set(ref(a,'saves/alice/0'),guest));
});


test('server release keeps the confirmed home and prevents a late guest write', async () => {
  await assertSucceeds(set(ref(a,'sessions/alice'),session('A')));
  const home={_session:'A',saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}]};
  const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
  await assertSucceeds(set(ref(a,'saves/alice/0'),home));
  const loaded=(await get(ref(a,'saves/alice/0'))).val(),expectedDigest=fingerprintSlotSnapshot(loaded),lockId='a'.repeat(32),writeId='b'.repeat(32),releaseId='c'.repeat(32);
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {
      const args={verifyIdentity:async()=>({uid:'alice',session:'A'}),transact:fn=>runTransaction(root,fn,{applyLocally:false})};
      await createSaveSlotAdmissionService(args).acquire({operationId:lockId},{slot:0,expectedDigest});
      const service=createLockedGuestSaveService(args),saved=await service.write({operationId:writeId},{slot:0,lockId,expectedDigest,guest});
      await assertFails(set(ref(a,'saves/alice/0'),guest));
      const release=createSaveSlotReleaseService(args),input={slot:0,lockId,expectedDigest:saved.digest};
      assert.equal((await release.release({operationId:releaseId},input)).status,'released');
      assert.equal((await release.release({operationId:releaseId},input)).status,'released');
      await assert.rejects(service.write({operationId:'d'.repeat(32)},{slot:0,lockId,expectedDigest:saved.digest,guest}),/Slotsperre/);
    } finally {stop();}
  });
  const saved=(await get(ref(a,'saves/alice/0'))).val();assert.equal(saved.worldSeed,101);assert.equal(saved.xp,4);
  assert.equal((await get(ref(a,'coopSaveLocks/alice/0'))).exists(),false);
  await assertSucceeds(set(ref(a,'saves/alice/0'),{...saved,xp:5}));
});


test('server adopts a locked slot after session takeover and closes an unsent old guest write', async () => {
  await assertSucceeds(set(ref(a,'sessions/alice'),session('A')));
  const home={_session:'A',saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}]};
  const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
  await assertSucceeds(set(ref(a,'saves/alice/0'),home));
  const expectedDigest=fingerprintSlotSnapshot((await get(ref(a,'saves/alice/0'))).val()),lockId='a'.repeat(32),writeId='b'.repeat(32);
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {await createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session:'A'}),
      transact:fn=>runTransaction(root,fn,{applyLocally:false})}).acquire({operationId:lockId},{slot:0,expectedDigest});}
    finally {stop();}
  });
  await assertSucceeds(set(ref(b,'sessions/alice'),session('B')));
  const oldInput={slot:0,lockId,expectedDigest,guest};
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {
      const tx=fn=>runTransaction(root,fn,{applyLocally:false}),adopt=createSaveSlotAdoptionService({verifyIdentity:async()=>({uid:'alice',session:'B'}),transact:tx});
      const result=await adopt.adopt({operationId:'c'.repeat(32)},{slot:0,lockId,fromSession:'A',expectedDigest,pending:{operationId:writeId,input:oldInput}});
      assert.equal(result.pendingStatus,'cancelled');
      const old=createLockedGuestSaveService({verifyIdentity:async()=>({uid:'alice',session:'A'}),transact:tx});
      await assert.rejects(old.write({operationId:writeId},oldInput),/Sitzung/);
      const current=createLockedGuestSaveService({verifyIdentity:async()=>({uid:'alice',session:'B'}),transact:tx});
      await current.write({operationId:'d'.repeat(32)},oldInput);
    } finally {stop();}
  });
  assert.equal((await get(ref(b,'coopSaveLocks/alice/0'))).val().session,'B');
  const saved=(await get(ref(b,'saves/alice/0'))).val();assert.equal(saved.worldSeed,101);assert.equal(saved.xp,4);
  await assertFails(set(ref(b,'saves/alice/0'),{...saved,_session:'B',xp:100}));
});


test('session takeover closes an unsent release and leaves slot locked for the new session', async () => {
  await assertSucceeds(set(ref(a,'sessions/alice'),session('A')));
  const home={_session:'A',saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,inventory:[{id:'med',count:1}]};
  await assertSucceeds(set(ref(a,'saves/alice/0'),home));
  const expectedDigest=fingerprintSlotSnapshot((await get(ref(a,'saves/alice/0'))).val()),lockId='a'.repeat(32),releaseId='b'.repeat(32);
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {await createSaveSlotAdmissionService({verifyIdentity:async()=>({uid:'alice',session:'A'}),
      transact:fn=>runTransaction(root,fn,{applyLocally:false})}).acquire({operationId:lockId},{slot:0,expectedDigest});}
    finally {stop();}
  });
  await assertSucceeds(set(ref(b,'sessions/alice'),session('B')));
  await env.withSecurityRulesDisabled(async ctx=>{
    const root=ref(ctx.database(),'/'),stop=await new Promise(resolve=>{const unsubscribe=onValue(root,()=>resolve(unsubscribe));});
    try {
      const tx=fn=>runTransaction(root,fn,{applyLocally:false});
      const recovery=createSaveSlotBoundaryRecoveryService({verifyIdentity:async()=>({uid:'alice',session:'B'}),transact:tx});
      const result=await recovery.recover({operationId:'c'.repeat(32)},{kind:'release',slot:0,lockId,fromSession:'A',expectedDigest,oldOperationId:releaseId});
      assert.equal(result.status,'active');
      const old=createSaveSlotReleaseService({verifyIdentity:async()=>({uid:'alice',session:'A'}),transact:tx});
      await assert.rejects(old.release({operationId:releaseId},{slot:0,lockId,expectedDigest}),/Sitzung/);
    } finally {stop();}
  });
  assert.equal((await get(ref(b,'coopSaveLocks/alice/0'))).val().session,'B');
  await assertFails(set(ref(b,'saves/alice/0'),{...home,_session:'B',xp:99}));
});
