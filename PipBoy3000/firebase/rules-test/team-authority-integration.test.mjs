// Test ausschließlich mit deaktivierten Regeln (als Simulation eines späteren
// vertrauenswürdigen Dienstes). Kein deploybarer Backend-Endpunkt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing';
import {ref,set,get,runTransaction,onValue} from 'firebase/database';
import {applyTeamOperation,assertActiveTeam} from '../../src/multiplayer/team-authority.mjs';
import {createEmulatorTeamBackend} from '../team-emulator-backend.mjs';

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
   const ended=await runTransaction(base,current=>applyTeamOperation(current,{action:'leave',id},
    {uid:'a',session:'aS'},now),{applyLocally:false});
   assert.equal(ended.committed,true);
   const after=(await get(base)).val();
   assert.equal(after.coopAuthority.usedIds[id],true);
   assert.throws(()=>applyTeamOperation(after,{action:'create',id,guest:team.guest,slot:0,name:'A'},
    {uid:'a',session:'aS'},now),/Trupp-ID/);
   const nextId=id==='T'?'U':'T';
   const reopened=await runTransaction(base,current=>applyTeamOperation(current,
    {action:'create',id:nextId,guest:team.guest,slot:0,name:'A'}, {uid:'a',session:'aS'},now),{applyLocally:false});
   assert.equal(reopened.committed,true);
   assert.throws(()=>applyTeamOperation(reopened.snapshot.val(),{action:'leave',id},{uid:'a',session:'aS'},now));
   stop();
   // Echter RTDB-Emulator, aber Sicherheitsregeln hier bewusst deaktiviert und
   // Tokenprüfung simuliert. Kein Admin-Auth- oder Produktionsnachweis.
   await set(base,initial);
   const backend=createEmulatorTeamBackend({db,sdk:{ref,get,onValue,runTransaction},now:()=>now,
    auth:{verifyIdToken:async(token,revoked)=>{assert.equal(revoked,true);if(!['a','b'].includes(token))throw Error('invalid');return {uid:token};}}});
   const req=(uid,operationId)=>({token:uid,session:uid+'S',operationId});
   const first=await backend.create(req('a','a'.repeat(32)),{guest:'b',slot:0,name:'A'});
   await backend.join(req('b','b'.repeat(32)),{id:first.id,slot:0,name:'B'});
   assert.deepEqual(await backend.readActive(req('a'),first.id),{id:first.id,status:'active',host:'a',until:now+60000});
   await backend.leave(req('a','c'.repeat(32)),{id:first.id});
   const missing=req('a','d'.repeat(32)), input={guest:'b',slot:0,name:'A'};
   assert.deepEqual(await backend.resolveOutcome(missing,'create',input),{status:'cancelled'});
   await assert.rejects(backend.create(missing,input),/anders verwendet/);
  });
  // Normale Clients haben keinerlei Zugriff auf den experimentellen Knoten.
  const normal=env.authenticatedContext('a').database();
  await assertFails(get(ref(normal,'coopAuthority')));
  await assertFails(set(ref(normal,'coopAuthority'),{}));
  await assertFails(get(ref(normal,'coopRequestLog')));
  await assertFails(set(ref(normal,'coopRequestLog/a'),{forged:true}));
 } finally { await env.cleanup(); }
});
