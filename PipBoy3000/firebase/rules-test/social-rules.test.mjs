// Experiment: Diese Regeln sind NICHT die Produktivregeln. Die Namensbindung
// verhindert einige versehentliche/fremde Änderungen, ist aber kein Nachweis
// gegen Kontoinhaber, die eigene Saves absichtlich manipulieren.
import {test, before, after, beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment, assertSucceeds, assertFails} from '@firebase/rules-unit-testing';
import {ref, get, set, remove} from 'firebase/database';

let env, alice, bob, anon;
before(async () => {
  env = await initializeTestEnvironment({projectId:'demo-pipboy', database: {
    host:'127.0.0.1', port:9000,
    rules: await readFile(new URL('../social.rules.experimental.json', import.meta.url), 'utf8')
  }});
  alice = env.authenticatedContext('alice').database();
  bob = env.authenticatedContext('bob').database();
  anon = env.unauthenticatedContext().database();
});
beforeEach(() => env.clearDatabase());
after(() => env.cleanup());
const session = id => ({id,lastSeen:1});
const profile = (uid,slot,sessionId) => ({uid,slot,session:sessionId});
async function vorbereiten(db, uid, id, slot, name) {
  await assertSucceeds(set(ref(db, `sessions/${uid}`), session(id)));
  await assertSucceeds(set(ref(db, `saves/${uid}/${slot}`), {_session:id,playerName:name}));
}

test('Namenseintrag benötigt eigenen gespeicherten Charakter und aktuelle Sitzung', async () => {
  await vorbereiten(alice, 'alice', 'A', '0', 'ADA');
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')));
  assert.equal((await assertSucceeds(get(ref(bob,'experimentalSocialNames/ADA/uid')))).val(), 'alice');
  await assertFails(get(ref(anon,'experimentalSocialNames/ADA/uid')));
  await assertFails(get(ref(bob,'experimentalSocialNames')));
  await assertFails(get(ref(bob,'experimentalSocialNames/ADA')));
  await assertFails(get(ref(bob,'experimentalSocialNames/ADA/session')));
  await assertFails(get(ref(bob,'experimentalSocialNames/ADA/slot')));
  await assertFails(set(ref(alice,'experimentalSocialNames/FALSCH'), profile('alice','0','A')));
  await assertFails(set(ref(alice,'experimentalSocialNames/ADA'), profile('bob','0','A')));
  await assertFails(set(ref(alice,'experimentalSocialNames/ADA'), {...profile('alice','0','A'), email:'nicht erlaubt'}));
  await assertFails(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','ALT')));
});

test('Namenskollision und fremde Löschung scheitern, auch wenn beide Saves den Namen tragen', async () => {
  await vorbereiten(alice,'alice','A','0','ADA');
  await vorbereiten(bob,'bob','B','0','ADA');
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')));
  await assertFails(set(ref(bob,'experimentalSocialNames/ADA'), profile('bob','0','B')));
  await assertFails(remove(ref(bob,'experimentalSocialNames/ADA')));
  await assertFails(remove(ref(alice,'experimentalSocialNames/ADA'))); // bewusst noch kein Freigabe-Protokoll
});

test('veralteter Charaktereintrag ist nach Löschen oder Ersetzen nicht mehr lesbar', async () => {
  await vorbereiten(alice,'alice','A','0','ADA');
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')));
  await assertSucceeds(set(ref(alice,'saves/alice/0'), {_session:'A',_deleted:true}));
  await assertFails(get(ref(bob,'experimentalSocialNames/ADA/uid')));
  await assertSucceeds(set(ref(alice,'saves/alice/0'), {_session:'A',playerName:'BEA'}));
  await assertFails(get(ref(bob,'experimentalSocialNames/ADA/uid')));
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/BEA'), profile('alice','0','A')));
});

test('Sitzungswechsel sperrt alte Marker; fünf Slots können ein Konto abbilden', async () => {
  await vorbereiten(alice,'alice','A','0','ADA');
  await assertSucceeds(set(ref(alice,'saves/alice/4'), {_session:'A',playerName:'BEA'}));
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')));
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/BEA'), profile('alice','4','A')));
  assert.equal((await get(ref(bob,'experimentalSocialNames/ADA/uid'))).val(), (await get(ref(bob,'experimentalSocialNames/BEA/uid'))).val());
  await assertSucceeds(set(ref(alice,'sessions/alice'), session('B')));
  await assertFails(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')));
  await assertSucceeds(set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','B')));
  await assertFails(set(ref(alice,'experimentalSocialNames/BEA'), profile('alice','5','B')));
});


test('gleichzeitige Ansprüche erzeugen genau einen Eigentümer', async () => {
  await vorbereiten(alice,'alice','A','0','ADA');
  await vorbereiten(bob,'bob','B','0','ADA');
  const ergebnisse = await Promise.allSettled([
    set(ref(alice,'experimentalSocialNames/ADA'), profile('alice','0','A')),
    set(ref(bob,'experimentalSocialNames/ADA'), profile('bob','0','B'))
  ]);
  assert.equal(ergebnisse.filter(r => r.status === 'fulfilled').length, 1);
  assert.equal(ergebnisse.filter(r => r.status === 'rejected').length, 1);
  assert.ok(['alice','bob'].includes((await get(ref(alice,'experimentalSocialNames/ADA/uid'))).val()));
});
