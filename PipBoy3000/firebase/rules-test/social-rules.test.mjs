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
    rules: await readFile(new URL('../database.rules.json', import.meta.url), 'utf8')
  }});
  alice = env.authenticatedContext('alice').database();
  bob = env.authenticatedContext('bob').database();
  anon = env.unauthenticatedContext().database();
});
beforeEach(async () => {
  await env.clearDatabase();
  await set(ref(alice, 'sessions/alice'), session('A'));
  await set(ref(bob, 'sessions/bob'), session('B'));
});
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

// Paare werden lexikographisch sortiert gespeichert. Der Entwurf enthält
// erlaubt gezielte Lesezugriffe ohne Marker; eine Inbox zum Auflisten fehlt noch.
const pair = 'experimentalFriendPairs/alice/bob';
const beziehung = (sender, status, actor = ['accepted', 'declined'].includes(status) ? (sender === 'alice' ? 'bob' : 'alice') : sender) => ({sender, status, session: actor === 'alice' ? 'A' : 'B'});
const statusVon = async db => (await get(ref(db, pair + '/status'))).val();
const senderVon = async db => (await get(ref(db, pair + '/sender'))).val();

test('nur die angesprochene Person kann eine Anfrage annehmen oder ablehnen', async () => {
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','pending')));
  assert.equal(await statusVon(bob), 'pending');
  await assertFails(get(ref(bob,pair)));
  await assertFails(get(ref(bob,pair + '/session')));
  await assertFails(set(ref(alice,pair), beziehung('alice','accepted')));
  await assertFails(set(ref(alice,pair), beziehung('alice','declined')));
  await assertFails(set(ref(bob,pair), beziehung('bob','accepted')));
  await assertSucceeds(set(ref(bob,pair), beziehung('alice','accepted')));
  assert.equal(await statusVon(alice), 'accepted');
  await assertFails(set(ref(bob,pair), beziehung('alice','accepted')));
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','removed')));
  await assertSucceeds(set(ref(bob,pair), beziehung('bob','pending')));
  await assertSucceeds(set(ref(alice,pair), beziehung('bob','declined')));
});

test('nur Teilnehmer dürfen sehen und ändern; Selbstanfragen, Rohdaten und umgekehrter Schlüssel sind verboten', async () => {
  const mallory = env.authenticatedContext('mallory').database();
  await assertFails(set(ref(anon,pair), beziehung('alice','pending')));
  await assertFails(set(ref(alice,'experimentalFriendPairs/alice/alice'), beziehung('alice','pending')));
  await assertFails(set(ref(bob,'experimentalFriendPairs/bob/alice'), beziehung('bob','pending')));
  await assertFails(set(ref(alice,pair), beziehung('bob','pending')));
  await assertFails(set(ref(alice,pair), {...beziehung('alice','pending'), mail:'x'}));
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','pending')));
  await assertFails(get(ref(anon,pair)));
  await assertFails(get(ref(mallory,pair + '/status')));
  await assertFails(get(ref(alice,'experimentalFriendPairs')));
  await assertFails(set(ref(mallory,pair), beziehung('alice','accepted')));
  await assertFails(remove(ref(alice,pair)));
  await assertFails(set(ref(bob,pair), beziehung('alice','cancelled')));
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','cancelled')));
});

test('zeitgleiche gegenseitige Anfragen erzeugen nur eine ausstehende Anfrage', async () => {
  const result = await Promise.allSettled([
    set(ref(alice,pair), beziehung('alice','pending')),
    set(ref(bob,pair), beziehung('bob','pending'))
  ]);
  assert.equal(result.filter(r => r.status === 'fulfilled').length, 1);
  assert.equal(result.filter(r => r.status === 'rejected').length, 1);
  const status = await statusVon(alice);
  const sender = await senderVon(alice);
  assert.equal(status, 'pending');
  const recipient = sender === 'alice' ? bob : alice;
  await assertSucceeds(set(ref(recipient,pair), beziehung(sender,'accepted')));
});


test('verdrängte Sitzung darf Freundschaftsanfragen nicht ändern', async () => {
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','pending')));
  await assertSucceeds(set(ref(alice,'sessions/alice'), session('A2')));
  await assertFails(set(ref(alice,pair), beziehung('alice','cancelled')));
  await assertSucceeds(set(ref(alice,pair), {...beziehung('alice','cancelled'), session:'A2'}));
});

test('Paarindex ist nur ein Hinweis: eigene Liste lesbar, fremde Einträge nur bei existierender Beziehung', async () => {
  await assertSucceeds(set(ref(alice,'experimentalFriendIndex/alice/bob'), true));
  await assertFails(set(ref(alice,'experimentalFriendIndex/bob/alice'), true));
  await assertFails(get(ref(bob,'experimentalFriendIndex/alice')));
  await assertFails(set(ref(alice,'experimentalFriendIndex/alice/alice'), true));
  await assertFails(set(ref(alice,'experimentalFriendIndex/alice/bob'), 'falsch'));
  await assertSucceeds(set(ref(alice,pair), beziehung('alice','pending')));
  await assertSucceeds(set(ref(alice,'experimentalFriendIndex/bob/alice'), true));
  assert.equal((await assertSucceeds(get(ref(bob,'experimentalFriendIndex/bob/alice')))).val(), true);
  const mallory = env.authenticatedContext('mallory').database();
  await assertFails(set(ref(mallory,'experimentalFriendIndex/bob/alice'), true));
  await assertFails(remove(ref(alice,'experimentalFriendIndex/bob/alice')));
});

test('Offline-Charaktere mehrerer Slots sind auffindbar und eine Anfrage bindet Accounts', async () => {
  await vorbereiten(bob,'bob','B','0','BEA');
  await vorbereiten(bob,'bob','B','1','CORA');
  await assertSucceeds(set(ref(bob,'experimentalSocialNames/BEA'),profile('bob','0','B')));
  await assertSucceeds(set(ref(bob,'experimentalSocialNames/CORA'),profile('bob','1','B')));
  // Keine Presence und keine laufende Sitzung des Empfängers erforderlich.
  await assertSucceeds(remove(ref(bob,'sessions/bob')));
  assert.equal((await assertSucceeds(get(ref(alice,'experimentalSocialNames/BEA/uid')))).val(),'bob');
  assert.equal((await assertSucceeds(get(ref(alice,'experimentalSocialNames/CORA/uid')))).val(),'bob');
  await assertSucceeds(set(ref(alice,pair),beziehung('alice','pending')));
  await assertSucceeds(set(ref(alice,'experimentalFriendIndex/bob/alice'),true));
  await assertSucceeds(set(ref(bob,'sessions/bob'),session('B2')));
  await assertSucceeds(set(ref(bob,pair),{sender:'alice',status:'accepted',session:'B2'}));
  assert.equal(await statusVon(alice),'accepted');
});

test('Normalisierter Index ist opt-in, nur durch Betreiber freigebbar und an eigene Saves gebunden', async () => {
  const admin=env.authenticatedContext('y7leFkzBmqN05Dj5M2f49fP3v0a2').database();
  await vorbereiten(alice,'alice','A','0','Bea');
  await assertFails(set(ref(alice,'experimentalSocialCasePhase'),'ready'));
  await assertFails(set(ref(alice,'experimentalFoldedNames/BEA/alice/0'),'Bea'));
  await assertSucceeds(set(ref(admin,'experimentalSocialCasePhase'),'building'));
  await assertFails(set(ref(alice,'experimentalSocialCasePhase'),'ready'));
  await assertSucceeds(set(ref(alice,'experimentalFoldedNames/BEA/alice/0'),'Bea'));
  await assertFails(set(ref(bob,'experimentalFoldedNames/BEA/alice/0'),'Bea'));
  await assertFails(set(ref(alice,'experimentalFoldedNames/BEA/alice/1'),'Bea'));
  await assertFails(set(ref(alice,'experimentalFoldedNames/BEA/alice/0'),'FALSCH'));
  await assertFails(set(ref(alice,'experimentalFoldedNames/BEA/alice/5'),'Bea'));
  await assertFails(get(ref(anon,'experimentalFoldedNames/BEA')));
  assert.equal((await assertSucceeds(get(ref(bob,'experimentalFoldedNames/BEA/alice/0')))).val(),'Bea');
  await assertFails(get(ref(bob,'experimentalFoldedNames')));
  await assertSucceeds(get(ref(admin,'experimentalFoldedNames')));
  await assertFails(get(ref(bob,'experimentalSocialNameBindings')));
  await assertSucceeds(get(ref(admin,'experimentalSocialNameBindings')));
  await assertFails(remove(ref(alice,'experimentalFoldedNames/BEA/alice/0')));
  await assertSucceeds(remove(ref(admin,'experimentalFoldedNames/BEA/alice/0')));
  // Freigabe bleibt technisch gesperrt, bis Migration und autoritative
  // Schutzmechanismen gegen parallele Änderungen fertig sind.
  await assertFails(set(ref(admin,'experimentalSocialCasePhase'),'ready'));
  await assertSucceeds(set(ref(admin,'experimentalSocialNameBindings/alice/0'),'Bea'));
  assert.equal((await assertSucceeds(get(ref(bob,'experimentalSocialNameBindings/alice/0')))).val(),'Bea');
  await assertFails(set(ref(bob,'experimentalSocialNameBindings/alice/0'),'Bea'));
  await assertFails(set(ref(alice,'experimentalSocialNameBindings/alice/0'),'FALSCH'));
  await assertSucceeds(set(ref(alice,'saves/alice/0'),{_session:'A',playerName:'CORA'}));
  await assertFails(get(ref(bob,'experimentalSocialNameBindings/alice/0')));
});

test('Bei ready prüft der Server den Namensnachweis genau beim Anfrage-Schreiben', async () => {
  const admin=env.authenticatedContext('y7leFkzBmqN05Dj5M2f49fP3v0a2').database();
  await vorbereiten(bob,'bob','B','0','Bea');
  await assertSucceeds(set(ref(admin,'experimentalSocialCasePhase'),'building'));
  await assertSucceeds(set(ref(bob,'experimentalSocialNameBindings/bob/0'),'Bea'));
  await assertSucceeds(set(ref(bob,'experimentalFoldedNames/BEA/bob/0'),'Bea'));
  await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'experimentalSocialCasePhase'),'ready'));
  const path='experimentalFriendPairs/alice/bob';
  const basic={sender:'alice',status:'pending',session:'A'};
  const proof={lookupKey:'BEA',lookupSlot:'0',lookupName:'Bea'};
  await assertFails(set(ref(alice,path),basic));
  await assertFails(set(ref(alice,path),{...basic,...proof,lookupKey:'FALSCH'}));
  await assertFails(set(ref(alice,path),{...basic,...proof,lookupSlot:'1'}));
  await assertSucceeds(set(ref(bob,'saves/bob/0'),{_session:'B',playerName:'Cora'}));
  await assertFails(set(ref(alice,path),{...basic,...proof}));
  await assertSucceeds(set(ref(bob,'saves/bob/0'),{_session:'B',playerName:'Bea'}));
  await assertSucceeds(set(ref(alice,path),{...basic,...proof}));
  await assertSucceeds(set(ref(bob,path),{sender:'alice',status:'accepted',session:'B'}));
});
