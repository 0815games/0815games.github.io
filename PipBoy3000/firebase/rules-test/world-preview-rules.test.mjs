import {test,before,beforeEach,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {ref,set,get} from 'firebase/database';
let env,alice,bob,mallory;
const invite='experimentalInvitations/alice/bob', preview='experimentalWorldPreview/alice/bob';
const sample = expiry => ({map:'.'.repeat(2500),x:3,y:4,sectorX:4,sectorY:4,updatedAt:Date.now(),expiresAt:expiry,session:'A'});
before(async()=>{
  env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules:await readFile(new URL('../database.rules.json',import.meta.url),'utf8')}});
  alice=env.authenticatedContext('alice').database();bob=env.authenticatedContext('bob').database();mallory=env.authenticatedContext('mallory').database();
});
beforeEach(async()=>{await env.clearDatabase();await set(ref(alice,'sessions/alice'),{id:'A',lastSeen:1});await set(ref(bob,'sessions/bob'),{id:'B',lastSeen:1});});
after(()=>env.cleanup());
async function accepted(end) {
 await set(ref(alice,'experimentalFriendPairs/alice/bob'),{sender:'alice',status:'pending',session:'A'});
 await set(ref(bob,'experimentalFriendPairs/alice/bob'),{sender:'alice',status:'accepted',session:'B'});
 await set(ref(alice,invite),{sender:'alice',status:'pending',session:'A',expiresAt:end});
 await set(ref(bob,invite),{sender:'alice',status:'accepted',session:'B',expiresAt:end});
}
test('Nur eingeladener Freund liest die Karte, nur Gastgeber veröffentlicht; Marker bleibt geheim',async()=>{
 const end=Date.now()+60000; await assertFails(set(ref(alice,preview),sample(end))); await accepted(end);
 await assertSucceeds(set(ref(alice,preview),sample(end)));
 assert.equal((await assertSucceeds(get(ref(bob,preview+'/map')))).val().length,2500);
 await assertFails(get(ref(bob,preview))); await assertFails(get(ref(bob,preview+'/session')));
 await assertFails(get(ref(mallory,preview+'/map'))); await assertFails(set(ref(bob,preview),sample(end)));
 await assertFails(set(ref(alice,preview),{...sample(end),session:'alt'}));
 await assertFails(set(ref(alice,preview),{...sample(end),map:'kurz'}));
 await assertFails(set(ref(alice,preview),{...sample(end),email:'geheim'}));
 await assertFails(set(ref(alice,preview),{...sample(end),expiresAt:end-1}));
 await set(ref(alice,invite),{sender:'alice',status:'ended',session:'A',expiresAt:end});
 await assertFails(get(ref(bob,preview+'/map'))); await assertFails(set(ref(alice,preview),sample(end)));
});
test('Alte Vorschau bleibt auch nach erneuter Einladung verborgen und Sitzungstausch sperrt Schreiben',async()=>{
 const end=Date.now()+60000; await accepted(end); await set(ref(alice,preview),sample(end));
 await set(ref(alice,invite),{sender:'alice',status:'ended',session:'A',expiresAt:end});
 const end2=end+1000; await set(ref(alice,invite),{sender:'alice',status:'pending',session:'A',expiresAt:end2});
 await set(ref(bob,invite),{sender:'alice',status:'accepted',session:'B',expiresAt:end2});
 await assertFails(get(ref(bob,preview+'/map')));
 await set(ref(alice,'sessions/alice'),{id:'A2',lastSeen:1}); await assertFails(get(ref(bob,preview+'/map'))); await assertFails(set(ref(alice,preview),sample(end2)));
 await assertSucceeds(set(ref(alice,preview),{...sample(end2),session:'A2'}));
 await assertSucceeds(get(ref(bob,preview+'/map')));
});


test('Ein veralteter Kartenausschnitt darf nicht mehr gelesen werden',async()=>{
 const end=Date.now()+60000; await accepted(end);
 await env.withSecurityRulesDisabled(async ctx=>set(ref(ctx.database(),preview),{...sample(end),updatedAt:Date.now()-31000}));
 await assertFails(get(ref(bob,preview+'/map')));
 await assertSucceeds(set(ref(alice,preview),sample(end)));
 await assertSucceeds(get(ref(bob,preview+'/map')));
});
