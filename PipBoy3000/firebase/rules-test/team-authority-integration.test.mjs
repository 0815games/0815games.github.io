// Test ausschließlich mit deaktivierten Regeln (als Simulation eines späteren
// vertrauenswürdigen Dienstes). Kein deploybarer Backend-Endpunkt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing';
import {ref,set,get,runTransaction,onValue} from 'firebase/database';
import {applyTeamOperation,assertActiveTeam} from '../../src/multiplayer/team-authority.mjs';

test('Simulierte Backend-Root-Transaktion bei parallelen Einladungen', {timeout:30000}, async()=>{
 const rules=await readFile(new URL('../database.rules.json',import.meta.url),'utf8');
 const env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
 const now=Date.now();
 try {
  await env.clearDatabase();
  const initial={sessions:{a:{id:'aS'},b:{id:'bS'},c:{id:'cS'}},
   players:Object.fromEntries(['a','b','c'].map(uid=>[uid,{_session:uid+'S',lastSeen:now-1,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
   saves:Object.fromEntries(['a','b','c'].map(uid=>[uid,{0:{playerName:uid.toUpperCase()}}])),
   experimentalFriendPairs:{a:{b:{status:'accepted'},c:{status:'accepted'}}},
   experimentalInvitations:{a:{b:{sender:'a',status:'accepted',expiresAt:now+60000},c:{sender:'a',status:'accepted',expiresAt:now+60000}}}};
  await env.withSecurityRulesDisabled(async ctx=>{
   const db=ctx.database(), base=ref(db); await set(base,initial);
   // RTDB-Transaktionen können zunächst null sehen, wenn kein aktiver
   // Listener den Root-Snapshot im Cache hält.
   let stop;
   await new Promise((resolve,reject)=>{ stop=onValue(base, snap=>{if(snap.val()) resolve();}, reject); });
   const errors=[];
   const run=(id,guest)=>runTransaction(base,current=>{
    if (!current) { errors.push('kein Snapshot'); return; }
    try { return applyTeamOperation(current,{action:'create',id,guest,slot:0,name:'A'},{uid:'a',session:'aS'},now); }
    catch (error) { errors.push(error.message); return; }
   },{applyLocally:false});
   const results=await Promise.all([run('T','b'),run('U','c')]);
   assert.equal(results.filter(x=>x.committed).length,1,errors.join('; '));
   const state=(await get(base)).val(), id=state.coopAuthority.byAccount.a, team=state.coopAuthority.teams[id];
   assert.equal(state.coopAuthority.byAccount[team.guest],id);
   const joined=await runTransaction(base,current=>applyTeamOperation(current,{action:'join',id,slot:0,name:team.guest.toUpperCase()},
    {uid:team.guest,session:team.guest+'S'},now),{applyLocally:false});
   assert.equal(joined.committed,true);
   assert.equal(assertActiveTeam(joined.snapshot.val(),id,{uid:'a',session:'aS'},now).guest,team.guest);
   stop();
  });
  // Normale Clients haben keinerlei Zugriff auf den experimentellen Knoten.
  const normal=env.authenticatedContext('a').database();
  await assertFails(get(ref(normal,'coopAuthority')));
  await assertFails(set(ref(normal,'coopAuthority'),{}));
 } finally { await env.cleanup(); }
});
