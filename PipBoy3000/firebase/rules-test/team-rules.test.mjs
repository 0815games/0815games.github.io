import {test,before,beforeEach,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {ref,set,get} from 'firebase/database';
let env,a,b,c;
const lease=(peer,until,session,state='held')=>({peer,until,session,state});
const session=uid=>uid.toUpperCase();
before(async()=>{env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules:await readFile(new URL('../database.rules.json',import.meta.url),'utf8')}});a=env.authenticatedContext('alice').database();b=env.authenticatedContext('bob').database();c=env.authenticatedContext('carol').database();});
beforeEach(async()=>{await env.clearDatabase();for(const [db,uid] of [[a,'alice'],[b,'bob'],[c,'carol']]) await set(ref(db,'sessions/'+uid),{id:session(uid),lastSeen:1});});
after(()=>env.cleanup());
async function makeAccepted(first,firstId,second,secondId,end) {
 const [x,y]=[firstId,secondId].sort(), p=`experimentalFriendPairs/${x}/${y}`, inv=`experimentalInvitations/${x}/${y}`;
 await set(ref(first,p),{sender:firstId,status:'pending',session:session(firstId)});
 await set(ref(second,p),{sender:firstId,status:'accepted',session:session(secondId)});
 await set(ref(first,inv),{sender:firstId,status:'pending',session:session(firstId),expiresAt:end});
 await set(ref(second,inv),{sender:firstId,status:'accepted',session:session(secondId),expiresAt:end});
}
test('Beide bestätigen selbst, kein Dritter darf schreiben oder Marker lesen',async()=>{
 const end=Date.now()+60000;await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await makeAccepted(a,'alice',b,'bob',end);
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await assertSucceeds(set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,session('bob'))));
 assert.equal((await assertSucceeds(get(ref(a,'experimentalTeamLeases/bob/peer')))).val(),'alice');
 await assertFails(get(ref(c,'experimentalTeamLeases/alice/peer')));
 await assertFails(get(ref(b,'experimentalTeamLeases/alice/session')));
 await assertFails(get(ref(b,'experimentalTeamLeases/alice')));
 await assertFails(set(ref(c,'experimentalTeamLeases/alice'),lease('carol',end,session('carol'))));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'alt')));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),{...lease('bob',end,session('alice')),email:'geheim'}));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'),'released')));
});
test('Gleichzeitige Reservierungen auf einen Account erlauben höchstens einen Partner',async()=>{
 const end=Date.now()+60000;await makeAccepted(a,'alice',b,'bob',end);await makeAccepted(a,'alice',c,'carol',end);
 const result=await Promise.allSettled([set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))),set(ref(a,'experimentalTeamLeases/alice'),lease('carol',end,session('alice')))]);
 assert.equal(result.filter(x=>x.status==='fulfilled').length,1);
 const peer=(await get(ref(a,'experimentalTeamLeases/alice/peer'))).val();assert.ok(['bob','carol'].includes(peer));
});
test('Abgelaufene Reservierung ist ersetzbar; Sitzungswechsel sperrt alte Schreiber',async()=>{
 const end=Date.now()+60000;await makeAccepted(a,'alice',b,'bob',end);
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'experimentalTeamLeases/alice'),lease('carol',Date.now()-1000,session('alice'))));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await assertFails(get(ref(b,'experimentalTeamLeases/alice/peer')));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'),'released')));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'A2','released')));
});
