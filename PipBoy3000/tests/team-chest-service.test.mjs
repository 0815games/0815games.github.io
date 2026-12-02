import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamChestService} from '../src/multiplayer/team-chest-service.mjs';
import {createTeamChestDelivery} from '../src/multiplayer/team-chest-delivery.mjs';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';

const time=200000, teamId='a'.repeat(32), worldId='b'.repeat(32);
const request=(uid,op)=>({operationId:op.repeat(32),identity:{uid,session:uid+'S'}});
const command={teamId,worldId,chestId:'chest1'};
function initial() {
    let root={sessions:{a:{id:'aS'},b:{id:'bS'},c:{id:'cS'}},
      players:Object.fromEntries(['a','b','c'].map(uid=>[uid,{_session:uid+'S',lastSeen:time,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
      saves:Object.fromEntries(['a','b','c'].map(uid=>[uid,{0:{playerName:uid.toUpperCase()}}])),
      experimentalFriendPairs:{a:{b:{status:'accepted'}}},
      experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:time+60000}}}};
    root=applyTeamOperation(root,{action:'create',id:teamId,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},time);
    root=applyTeamOperation(root,{action:'join',id:teamId,slot:0,name:'B'},{uid:'b',session:'bS'},time);
    root.coopWorldLab={[worldId]:{id:worldId,host:'a',hostSlot:0,hostName:'A',chests:{chest1:{state:'closed',sector:{x:1,y:2}},chest2:{state:'closed',sector:{x:1,y:2}}}}};
    return root;
}
function fixture() {
    let state=initial(), tail=Promise.resolve(),clock=time;
    const transact=fn=>{const op=tail.then(()=>{state=fn(structuredClone(state));return {committed:true};});tail=op.catch(()=>{});return op;};
    const service=createTeamChestService({verifyIdentity:async req=>req.identity,transact,now:()=>clock});
    return {service,get:()=>state,mutate:fn=>{state=structuredClone(state);fn(state);},clock:n=>clock=n};
}
test('Konkurrierende Truppmitglieder erhalten höchstens einen atomaren Kistenbeleg',async()=>{
    const f=fixture();const results=await Promise.allSettled([f.service.claim(request('a','1'),command),f.service.claim(request('b','2'),command)]);
    assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(results.filter(r=>r.status==='rejected').length,1);
    const chest=f.get().coopWorldLab[worldId].chests.chest1;
    assert.equal(chest.state,'claimed');assert.ok(['a','b'].includes(chest.claimedBy));
    assert.equal(Object.keys(f.get().coopChestRequestLog).length,1);
    assert.equal(f.get().saves[chest.claimedBy][0].inventory,undefined);
});
test('Verlorene Antwort kann mit gleicher Vorgangs-ID ohne zweite Vergabe wiederholt werden',async()=>{
    let state=initial(),lose=true;
    const service=createTeamChestService({verifyIdentity:async r=>r.identity,now:()=>time,transact:async fn=>{
      state=fn(structuredClone(state));if(lose){lose=false;throw Error('Antwort verloren');}return {committed:true};}});
    const req=request('a','1');await assert.rejects(service.claim(req,command),/Antwort verloren/);
    const saved=structuredClone(state),outcome=await service.claim(req,command);
    assert.equal(outcome.status,'claimed');assert.deepEqual(state,saved);
    await assert.rejects(service.claim(req,{...command,chestId:'chest2'}),/anders verwendet/);
});
test('Beleg-Retry beweist keinen aktiven Trupp und bleibt an die Sitzung gebunden',async()=>{
    const f=fixture(),req=request('a','1');await f.service.claim(req,command);
    f.mutate(r=>{delete r.coopAuthority.teams[teamId];});
    assert.equal((await f.service.claim(req,command)).status,'claimed');
    f.mutate(r=>{r.sessions.a.id='new';});
    await assert.rejects(f.service.claim(req,command),/Sitzung/);
    await assert.rejects(f.service.claim({...req,identity:{uid:'a',session:'new'}},command),/anders verwendet/);
});
test('Ungültige Trupp-, Heimat-, Sektor- und Charakterbindungen verhindern Änderungen',async()=>{
    const changes=[
      r=>{r.coopAuthority.teams[teamId].state='waiting';},
      r=>{r.experimentalFriendPairs.a.b.status='removed';},
      r=>{r.sessions.b.id='changed';},
      r=>{r.saves.a[0].playerName='Other';},
      r=>{r.coopWorldLab[worldId].host='b';},
      r=>{r.coopWorldLab[worldId].hostSlot=1;},
      r=>{r.coopWorldLab[worldId].hostName='Other';},
      r=>{r.players.a.sector.x=3;},
      r=>{delete r.coopWorldLab[worldId].chests.chest1;},
      r=>{r.coopWorldLab[worldId].chests.chest1.sector.x=-1;}
    ];
    for(const change of changes) {const f=fixture();f.mutate(change);const before=structuredClone(f.get());
      await assert.rejects(f.service.claim(request('a','1'),command));assert.deepEqual(f.get(),before);}
    const f=fixture();f.clock(time+60000);await assert.rejects(f.service.claim(request('a','1'),command),/aktiv/);
    await assert.rejects(f.service.claim(request('c','3'),command));
});
test('Transaktionskonflikt prüft Autorität bei jedem Versuch erneut',async()=>{
    const original=initial();let seen=0;
    const service=createTeamChestService({verifyIdentity:async r=>r.identity,now:()=>time,transact:async fn=>{
      fn(structuredClone(original));seen++;const changed=structuredClone(original);changed.experimentalFriendPairs.a.b.status='removed';
      fn(changed);return {committed:true};}});
    await assert.rejects(service.claim(request('a','1'),command),/Freundschaft/);assert.equal(seen,1);
    assert.equal(original.coopWorldLab[worldId].chests.chest1.state,'closed');
});
test('Kein Erfolg ohne aufgerufene und bestätigte Transaktion',async()=>{
    for(const transact of [async()=>({committed:true}),async fn=>{fn(initial());return {committed:false};},async fn=>{fn(initial());return null;}]) {
      const service=createTeamChestService({verifyIdentity:async r=>r.identity,transact,now:()=>time});
      await assert.rejects(service.claim(request('a','1'),command),/nicht bestätigt/);
    }
});
test('Veränderte Eingabe während Identitätsprüfung beeinflusst den Befehl nicht',async()=>{
    let resolve;const wait=new Promise(r=>resolve=r),root=initial();let next;
    const service=createTeamChestService({verifyIdentity:async r=>{await wait;return r.identity;},now:()=>time,
      transact:async fn=>{next=fn(root);return {committed:true};}});
    const input={...command},promise=service.claim(request('a','1'),input);input.chestId='chest2';resolve();
    const result=await promise;assert.equal(result.chestId,'chest1');
    assert.equal(next.coopWorldLab[worldId].chests.chest2.state,'closed');
});
test('Keine Fremdparameter, gefährliche Schlüssel oder ungültige Identität',async()=>{
    const f=fixture();
    for(const input of [{...command,loot:[]},{...command,chestId:'__proto__'},{...command,worldId:'x'}])
      await assert.rejects(f.service.claim(request('a','1'),input),/Kistenbefehl/);
    await assert.rejects(f.service.claim({...request('a','1'),identity:null},command),/Identität/);
    assert.equal(f.get().coopWorldLab[worldId].chests.chest1.state,'closed');
});

test('Claim und spätere Zustellung bleiben auch nach Truppende genau einem Charakter zugeordnet',async()=>{
 let state=initial(),tail=Promise.resolve();state.coopWorldLab[worldId].chests.chest1.contents=[{id:'water',count:2}];
 state.coopInventoryLab={a:{0:{name:'A',capacity:4,items:{stimpack:1}}},b:{0:{name:'B',capacity:4,items:{stimpack:1}}}};
 const transact=fn=>{const op=tail.then(()=>{state=fn(structuredClone(state));return {committed:true};});tail=op.catch(()=>{});return op;};
 const verifyIdentity=async req=>req.identity;
 const chest=createTeamChestService({verifyIdentity,transact,now:()=>time}),delivery=createTeamChestDelivery({verifyIdentity,transact});
 const claim=request('b','2');await chest.claim(claim,command);
 state=applyTeamOperation(state,{action:'leave',id:teamId},{uid:'a',session:'aS'},time);
 const input={worldId,chestId:'chest1',claimOperationId:claim.operationId};
 await assert.rejects(delivery.deliver(request('a','3'),input),/anspruch/i);
 await delivery.deliver(request('b','4'),input);await delivery.deliver(request('b','5'),input);
 assert.deepEqual(state.coopInventoryLab.b[0].items,{stimpack:1,water:2});
 assert.deepEqual(state.coopInventoryLab.a[0].items,{stimpack:1});
});
