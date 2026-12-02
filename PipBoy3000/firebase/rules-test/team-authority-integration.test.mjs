// Test ausschließlich mit deaktivierten Regeln (als Simulation eines späteren
// vertrauenswürdigen Dienstes). Kein deploybarer Backend-Endpunkt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing';
import {ref,set,get,runTransaction,onValue} from 'firebase/database';
import {applyTeamOperation,assertActiveTeam} from '../../src/multiplayer/team-authority.mjs';
import {createEmulatorTeamBackend} from '../team-emulator-backend.mjs';
import {createTeamChestService} from '../../src/multiplayer/team-chest-service.mjs';
import {createTeamChestDelivery} from '../../src/multiplayer/team-chest-delivery.mjs';
import {createTeamPositionService} from '../../src/multiplayer/team-position-service.mjs';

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

test('Labor-Kistenclaim im RTDB-Emulator ist atomar und für Clients gesperrt',{timeout:30000},async()=>{
 const rules=await readFile(new URL('../database.rules.json',import.meta.url),'utf8');
 const env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
 const now=Date.now(),teamId='a'.repeat(32),worldId='b'.repeat(32);
 try {
  await env.clearDatabase();
  let initial={sessions:{a:{id:'aS'},b:{id:'bS'}},
   players:Object.fromEntries(['a','b'].map(uid=>[uid,{_session:uid+'S',lastSeen:now-1,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
   saves:{a:{0:{playerName:'A'}},b:{0:{playerName:'B'}}},
   experimentalFriendPairs:{a:{b:{status:'accepted'}}},
   experimentalInvitations:{a:{b:{sender:'a',status:'accepted',expiresAt:now+60000}}}};
  initial=applyTeamOperation(initial,{action:'create',id:teamId,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},now);
  initial=applyTeamOperation(initial,{action:'join',id:teamId,slot:0,name:'B'},{uid:'b',session:'bS'},now);
  initial.coopWorldLab={[worldId]:{id:worldId,host:'a',hostSlot:0,hostName:'A',chests:{box:{state:'closed',sector:{x:1,y:2},contents:[{id:'water',count:2}]}}}};
  initial.coopInventoryLab={a:{0:{name:'A',capacity:3,items:{stimpack:1}}},b:{0:{name:'B',capacity:3,items:{stimpack:1}}}};
  await env.withSecurityRulesDisabled(async ctx=>{
   const db=ctx.database(),base=ref(db);await set(base,initial);let stop;
   await new Promise((resolve,reject)=>{stop=onValue(base,snap=>{if(snap.val())resolve();},reject);});
   try {
    const transact=async update=>{
     let error;
     const result=await runTransaction(base,snapshot=>{error=null;try{return update(snapshot);}catch(e){error=e;return undefined;}},{applyLocally:false});
     if (!result.committed && error) throw error;
     return {committed:result.committed};
    };
    // Auth wird simuliert; echte Tokenprüfung ist hier nicht Gegenstand.
    const service=createTeamChestService({verifyIdentity:async r=>r.identity,transact,now:()=>now});
    const req=(uid,n)=>({identity:{uid,session:uid+'S'},operationId:n.repeat(32)});
    const command={teamId,worldId,chestId:'box'};
    const attempts=await Promise.allSettled([service.claim(req('a','1'),command),service.claim(req('b','2'),command)]);
    assert.equal(attempts.filter(x=>x.status==='fulfilled').length,1);
    const state=(await get(base)).val(),chest=state.coopWorldLab[worldId].chests.box;
    assert.equal(chest.state,'claimed');assert.ok(['a','b'].includes(chest.claimedBy));
    assert.equal(Object.keys(state.coopChestRequestLog).length,1);
    const winner=chest.claimedBy;assert.equal((await service.claim(req(winner,winner==='a'?'1':'2'),command)).status,'claimed');
    const delivery=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact});
    const input={worldId,chestId:'box',claimOperationId:chest.operationId};
    const deliveries=await Promise.all([delivery.deliver(req(winner,'3'),input),delivery.deliver(req(winner,'4'),input)]);
    assert.ok(deliveries.every(result=>result.status==='delivered'));
    const final=(await get(base)).val();assert.equal(final.coopWorldLab[worldId].chests.box.state,'delivered');
    assert.equal(final.coopInventoryLab[winner][0].items.water,2);
    assert.equal(final.coopInventoryLab[winner][0].items.stimpack,1);
    // Zweiter Claim mit spielähnlichem Stapelmodell, weiterhin nur im Labor.
    await set(ref(db,`coopWorldLab/${worldId}/chests/box2`),{state:'closed',sector:{x:1,y:2},contents:[{id:'stimpack',count:2}]});
    await set(ref(db,`coopInventoryLab/${winner}/0`),{name:winner.toUpperCase(),kind:'stacks-v1',maxSlots:2,stacks:[{id:'stimpack',count:19}]});
    const claim2=req(winner,'5');await service.claim(claim2,{teamId,worldId,chestId:'box2'});
    const stackDelivery=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact,itemDefs:{stimpack:{type:'consumable'}}});
    const stackInput={worldId,chestId:'box2',claimOperationId:claim2.operationId};
    await Promise.all([stackDelivery.deliver(req(winner,'6'),stackInput),stackDelivery.deliver(req(winner,'7'),stackInput)]);
    const stacks=(await get(ref(db,`coopInventoryLab/${winner}/0/stacks`))).val();
    assert.deepEqual(stacks,[{id:'stimpack',count:20},{id:'stimpack',count:1,isNew:true}]);
    const positionService=createTeamPositionService({verifyIdentity:async r=>r.identity,transact,
     readSnapshot:async()=>(await get(base)).val(),now:()=>now});
    const p=(sequence,x)=>({teamId,x,y:4,sectorX:1,sectorY:2,sequence});
    const [seqA,seqB]=await Promise.all([positionService.reserveSequence(req('a','8'),teamId),positionService.reserveSequence(req('b','9'),teamId)]);
    assert.equal(seqA,1);assert.equal(seqB,1);
    await Promise.all([positionService.publish(req('a','8'),p(seqA,3)),positionService.publish(req('b','9'),p(seqB,7))]);
    assert.equal((await positionService.readOther(req('a','8'),teamId)).x,7);
    const next=await positionService.reserveSequence(req('b','9'),teamId);assert.equal(next,2);
    await positionService.publish(req('b','9'),p(next,8));
    await assert.rejects(positionService.publish(req('b','9'),p(1,7)),/Veraltete/);
    assert.equal((await positionService.readOther(req('a','8'),teamId)).x,8);
   } finally {stop();}
  });
  const normal=env.authenticatedContext('a').database();
  await assertFails(get(ref(normal,'coopWorldLab')));
  await assertFails(set(ref(normal,`coopWorldLab/${worldId}/chests/box`),{state:'closed'}));
  await assertFails(get(ref(normal,'coopChestRequestLog/a')));
  await assertFails(set(ref(normal,'coopChestRequestLog/a'),{forged:true}));
  await assertFails(get(ref(normal,'coopPositionSequenceLab')));
  await assertFails(set(ref(normal,`coopPositionSequenceLab/${teamId}/a`),{last:0}));
  await assertFails(get(ref(normal,'coopPositionLab')));
  await assertFails(set(ref(normal,`coopPositionLab/${teamId}/a`),{x:0}));
  await assertFails(get(ref(normal,'coopInventoryLab/a')));
  await assertFails(set(ref(normal,'coopInventoryLab/a'),{forged:true}));
 } finally {await env.cleanup();}
});
