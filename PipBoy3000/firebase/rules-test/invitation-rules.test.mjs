// Laborversuch: ergänzt die produktiven Regeln nur im Emulator, nicht live.
import {test, before, beforeEach, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment, assertFails, assertSucceeds} from '@firebase/rules-unit-testing';
import {ref, set, get} from 'firebase/database';
let env, alice, bob, mallory;
const path = 'experimentalInvitations/alice/bob';
const invite = (sender, status, session, expiresAt) => ({sender,status,session,expiresAt});
before(async () => {
  const base = JSON.parse(await readFile(new URL('../database.rules.json', import.meta.url), 'utf8'));
  const lab = JSON.parse(await readFile(new URL('../invitation.rules.experimental.json', import.meta.url), 'utf8'));
  Object.assign(base.rules, lab);
  env = await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules:JSON.stringify(base)}});
  alice = env.authenticatedContext('alice').database(); bob = env.authenticatedContext('bob').database(); mallory = env.authenticatedContext('mallory').database();
});
beforeEach(async () => {
  await env.clearDatabase();
  await set(ref(alice,'sessions/alice'), {id:'A',lastSeen:1});
  await set(ref(bob,'sessions/bob'), {id:'B',lastSeen:1});
});
after(() => env.cleanup());
async function friends() {
  await set(ref(alice,'experimentalFriendPairs/alice/bob'), {sender:'alice',status:'pending',session:'A'});
  await set(ref(bob,'experimentalFriendPairs/alice/bob'), {sender:'alice',status:'accepted',session:'B'});
}
test('Nur bestätigte Freunde und aktuelle Sitzungen dürfen einladen', async () => {
  let end = Date.now()+60000;
  await assertFails(set(ref(alice,path),invite('alice','pending','A',end)));
  await friends();
  await assertFails(set(ref(alice,path),invite('alice','pending','alt',end)));
  await assertFails(set(ref(alice,path),invite('bob','pending','A',end)));
  await assertFails(set(ref(alice,path),invite('alice','pending','A',Date.now()+300000)));
  await assertSucceeds(set(ref(alice,path),invite('alice','pending','A',end)));
  await assertFails(get(ref(mallory,path+'/status')));
  await assertFails(get(ref(bob,path)));
  await assertFails(get(ref(bob,path+'/session')));
  assert.equal((await get(ref(bob,path+'/sender'))).val(),'alice');
});
test('Nur Empfänger entscheidet; Duplikat und nachträglich veränderte Einladung werden abgelehnt', async () => {
  await friends(); const end = Date.now()+60000;
  await assertSucceeds(set(ref(alice,path),invite('alice','pending','A',end)));
  await assertFails(set(ref(bob,path),invite('bob','pending','B',end)));
  await assertFails(set(ref(alice,path),invite('alice','accepted','A',end)));
  await assertFails(set(ref(bob,path),invite('alice','accepted','B',end+1)));
  await assertFails(set(ref(mallory,path),invite('alice','accepted','X',end)));
  await assertSucceeds(set(ref(bob,path),invite('alice','accepted','B',end)));
  await assertFails(set(ref(bob,path),invite('alice','accepted','B',end)));
  await assertSucceeds(set(ref(alice,path),invite('alice','ended','A',end)));
  await assertSucceeds(set(ref(bob,path),invite('bob','pending','B',Date.now()+60000)));
});
test('Ablauf, Ablehnung, Sitzungswechsel und entfernte Freundschaft', async () => {
  await friends();
  await env.withSecurityRulesDisabled(async context => set(ref(context.database(),path),invite('alice','pending','A',Date.now()-1000)));
  const expired = (await get(ref(bob,path+'/expiresAt'))).val();
  await assertFails(set(ref(bob,path),invite('alice','accepted','B',expired)));
  const end = Date.now()+60000;
  await assertSucceeds(set(ref(bob,path),invite('bob','pending','B',end)));
  await set(ref(alice,'sessions/alice'),{id:'A2',lastSeen:1});
  await assertFails(set(ref(alice,path),invite('bob','declined','A',end)));
  await assertSucceeds(set(ref(alice,path),invite('bob','declined','A2',end)));
  await set(ref(alice,'experimentalFriendPairs/alice/bob'),{sender:'alice',status:'removed',session:'A2'});
  await assertFails(set(ref(bob,path),invite('bob','pending','B',Date.now()+60000)));
});
test('gleichzeitige Einladungen erzeugen höchstens einen offenen Vorgang', async () => {
  await friends(); const end = Date.now()+60000;
  const result = await Promise.allSettled([set(ref(alice,path),invite('alice','pending','A',end)),set(ref(bob,path),invite('bob','pending','B',end))]);
  assert.equal(result.filter(r => r.status === 'fulfilled').length, 1);
});

test('Bestätigter Test läuft ab und blockiert keine spätere Einladung', async () => {
  await friends();
  await env.withSecurityRulesDisabled(async context => set(ref(context.database(),path),invite('alice','accepted','A',Date.now()-1000)));
  await assertSucceeds(set(ref(bob,path),invite('bob','pending','B',Date.now()+60000)));
});
