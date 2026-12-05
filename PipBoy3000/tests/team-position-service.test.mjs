import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
const time=200000,id='a'.repeat(32),otherId='b'.repeat(32);
const actor=uid=>({identity:{uid,session:uid+'S'}});
const pos=(n=1,changes={})=>({teamId:id,x:4,y:5,sectorX:1,sectorY:2,sequence:n,...changes});
function initial(){
 let r={sessions:{a:{id:'aS'},b:{id:'bS'},c:{id:'cS'}},
  players:Object.fromEntries(['a','b','c'].map(uid=>[uid,{_session:uid+'S',lastSeen:time,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
  saves:Object.fromEntries(['a','b','c'].map(uid=>[uid,{0:{playerName:uid.toUpperCase()}}])),
  experimentalFriendPairs:{a:{b:{status:'accepted'}}},experimentalInvitations:{a:{b:{sender:'a',status:'accepted',expiresAt:time+60000}}}};
 r=applyTeamOperation(r,{action:'create',id,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},time);
 r=applyTeamOperation(r,{action:'join',id,slot:0,name:'B'},{uid:'b',session:'bS'},time);
 // Vorerzeugte Reservierungen für Positionsprüfungen, kein Produktionszustand.
 r.coopAuthority.teams[id].hostPositionSequence=true;r.coopAuthority.teams[id].guestPositionSequence=true;
 r.coopPositionSequenceLab={[id]:{a:{session:'aS',last:100},b:{session:'bS',last:100}}};return r;
}
function fixture(){let root=initial(),tail=Promise.resolve(),clock=time;
 const transact=fn=>{const op=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=op.catch(()=>{});return op;};
 const service=createTeamPositionService({verifyIdentity:async r=>r.identity,transact,readSnapshot:async()=>structuredClone(root),now:()=>clock});
 return {service,get:()=>root,mutate:fn=>{root=structuredClone(root);fn(root);},clock:n=>clock=n};}

test('Beide Truppmitglieder veröffentlichen und lesen ausschließlich Position des Partners',async()=>{
 const f=fixture();assert.equal(await f.service.readOther(actor('a'),id),null);
 await Promise.all([f.service.publish(actor('a'),pos()),f.service.publish(actor('b'),pos(1,{x:10,y:11}))]);
 assert.deepEqual(await f.service.readOther(actor('a'),id),{teamId:id,x:10,y:11,sectorX:1,sectorY:2,sequence:1,validForMs:15000});
 assert.deepEqual(await f.service.readOther(actor('b'),id),{teamId:id,x:4,y:5,sectorX:1,sectorY:2,sequence:1,validForMs:15000});
 await assert.rejects(f.service.readOther(actor('c'),id),/nicht aktiv/);
});
test('Späte und widersprüchliche Positionen können neue Position nicht überschreiben',async()=>{
 const f=fixture();await f.service.publish(actor('a'),pos(2,{x:8}));
 await assert.rejects(f.service.publish(actor('a'),pos(1)),/Veraltete/);
 await assert.rejects(f.service.publish(actor('a'),pos(2,{x:9})),/anders verwendet/);
 assert.equal(f.get().coopPositionLab[id].a.x,8);
 await f.service.publish(actor('a'),pos(3,{x:9}));assert.equal(f.get().coopPositionLab[id].a.x,9);
});
test('Retry der gleichen Folge verlängert die Lebensdauer nicht',async()=>{
 const f=fixture();await f.service.publish(actor('a'),pos());f.clock(time+10000);
 await f.service.publish(actor('a'),pos());assert.equal(f.get().coopPositionLab[id].a.updatedAt,time);
 assert.equal((await f.service.readOther(actor('b'),id)).validForMs,5000);
 f.clock(time+15000);assert.equal(await f.service.readOther(actor('b'),id),null);
});
test('Neuer Trupp erhält keine alte Position auch bei gleichem Host und gleicher Ablaufzeit',async()=>{
 const f=fixture();await f.service.publish(actor('a'),pos());
 f.mutate(r=>{const actorA={uid:'a',session:'aS'},actorB={uid:'b',session:'bS'};
  let next=applyTeamOperation(r,{action:'leave',id},actorA,time);
  next=applyTeamOperation(next,{action:'create',id:otherId,guest:'b',slot:0,name:'A'},actorA,time);
  next=applyTeamOperation(next,{action:'join',id:otherId,slot:0,name:'B'},actorB,time);
  for(const k of Object.keys(r))delete r[k];Object.assign(r,next);});
 assert.equal(await f.service.readOther(actor('b'),otherId),null);
 await assert.rejects(f.service.publish(actor('a'),pos()),/Truppzustand/);
});
test('Widerruf, Ablauf und Sitzungswechsel verhindern Publish und Read',async()=>{
 const mutations=[r=>{r.experimentalFriendPairs.a.b.status='removed';},r=>{r.sessions.a.id='new';},
  r=>{r.players.b._session='bad';},r=>{r.coopAuthority.byAccount.a='other';}];
 for(const change of mutations){const f=fixture();await f.service.publish(actor('b'),pos());f.mutate(change);
  await assert.rejects(f.service.publish(actor('a'),pos()));await assert.rejects(f.service.readOther(actor('a'),id));}
 const f=fixture();f.clock(time+60000);await assert.rejects(f.service.readOther(actor('a'),id));
});
test('Jeder Transaktionsretry prüft den aktuellen Trupp erneut',async()=>{
 const initialRoot=initial();let called=0;
 const service=createTeamPositionService({verifyIdentity:async r=>r.identity,readSnapshot:async()=>initialRoot,now:()=>time,transact:async fn=>{
  fn(structuredClone(initialRoot));called++;const changed=structuredClone(initialRoot);changed.experimentalFriendPairs.a.b.status='removed';fn(changed);return {committed:true};}});
 await assert.rejects(service.publish(actor('a'),pos()),/Freundschaft/);assert.equal(called,1);
});
test('Client kann Identität, Serverzeit, Fremdposition oder ungültige Koordinaten nicht vorgeben',async()=>{
 const f=fixture();for(const p of [pos(1,{uid:'b'}),pos(1,{updatedAt:time}),pos(0),pos(1,{x:-1}),pos(1,{x:50}),pos(1,{sectorX:10})])
  await assert.rejects(f.service.publish(actor('a'),p),/Truppposition/);
 await assert.rejects(f.service.publish({identity:null},pos()),/Identität/);assert.equal(f.get().coopPositionLab,undefined);
});
test('Nicht bestätigte Transaktion und beschädigtes Register melden keinen Erfolg',async()=>{
 for(const transact of [async()=>({committed:true}),async fn=>{fn(initial());return {committed:false};}]) {
  const service=createTeamPositionService({verifyIdentity:async r=>r.identity,transact,readSnapshot:async()=>initial(),now:()=>time});
  await assert.rejects(service.publish(actor('a'),pos()),/nicht bestätigt/);
 }
 const f=fixture();f.mutate(r=>{r.coopPositionLab={[id]:{b:{session:'bS',sequence:1,updatedAt:time,x:999,y:1,sectorX:1,sectorY:2}}};});
 await assert.rejects(f.service.readOther(actor('a'),id),/Positionsregister/);
});

test('Konkurrierende Positionsfolgen enden immer beim höchsten bestätigten Stand',async()=>{
 const f=fixture();const results=await Promise.allSettled([f.service.publish(actor('a'),pos(3,{x:3})),
  f.service.publish(actor('a'),pos(1,{x:1})),f.service.publish(actor('a'),pos(2,{x:2}))]);
 assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
 assert.equal(f.get().coopPositionLab[id].a.sequence,3);assert.equal(f.get().coopPositionLab[id].a.x,3);
});

test('Positionsparameter werden vor der asynchronen Authprüfung festgehalten',async()=>{
 let resolve;const block=new Promise(r=>resolve=r);let root=initial();
 const service=createTeamPositionService({verifyIdentity:async r=>{await block;return r.identity;},now:()=>time,
  readSnapshot:async()=>root,transact:async fn=>{root=fn(root);return {committed:true};}});
 const input=pos(),publishing=service.publish(actor('a'),input);input.x=49;input.teamId=otherId;resolve();await publishing;
 assert.equal(root.coopPositionLab[id].a.x,4);assert.equal(root.coopPositionLab[otherId],undefined);
});

test('Folgen werden für mehrere Tabs atomar reserviert und über Reload nicht wiederverwendet',async()=>{
 const f=fixture();f.mutate(r=>{delete r.coopAuthority.teams[id].hostPositionSequence;delete r.coopPositionSequenceLab[id].a;});
 const sequences=await Promise.all(Array.from({length:12},()=>f.service.reserveSequence(actor('a'),id)));
 assert.deepEqual([...sequences].sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i+1));
 assert.equal(await f.service.reserveSequence(actor('a'),id),13);
 await f.service.publish(actor('a'),pos(13,{x:9}));await assert.rejects(f.service.publish(actor('a'),pos(1,{x:1})),/Veraltete/);
});
test('Verlorene Reservierungsantwort erzeugt nur Lücke; nächste Reservierung ist eindeutig',async()=>{
 let root=initial(),lost=true;delete root.coopAuthority.teams[id].hostPositionSequence;delete root.coopPositionSequenceLab[id].a;
 const service=createTeamPositionService({verifyIdentity:async r=>r.identity,now:()=>time,readSnapshot:async()=>root,transact:async fn=>{
  root=fn(structuredClone(root));if(lost){lost=false;throw Error('Antwort verloren');}return {committed:true};}});
 await assert.rejects(service.reserveSequence(actor('a'),id),/Antwort verloren/);assert.equal(await service.reserveSequence(actor('a'),id),2);
 assert.equal(root.coopPositionSequenceLab[id].a.last,2);
});
test('Beschädigtes oder gelöschtes Folgenregister startet nicht still bei eins',async()=>{
 for(const change of [r=>{delete r.coopPositionSequenceLab[id].a;},r=>{delete r.coopAuthority.teams[id].hostPositionSequence;},
  r=>{r.coopPositionSequenceLab[id].a.last=Number.MAX_SAFE_INTEGER;},r=>{r.coopPositionSequenceLab[id].a.session='other';}]){
  const f=fixture();f.mutate(change);await assert.rejects(f.service.reserveSequence(actor('a'),id),/folgenregister/i);
 }
});
test('Nicht reservierte Folge und fehlende Autorität dürfen keine Position schreiben',async()=>{
 const f=fixture();await assert.rejects(f.service.publish(actor('a'),pos(101)),/nicht reserviert/);
 f.mutate(r=>{r.sessions.a.id='new';});await assert.rejects(f.service.reserveSequence(actor('a'),id));
 assert.equal(f.get().coopPositionLab,undefined);
});
test('Reservierung prüft den Trupp bei Transaktionswiederholung erneut',async()=>{
 const root=initial();let attempts=0;
 const service=createTeamPositionService({verifyIdentity:async r=>r.identity,readSnapshot:async()=>root,now:()=>time,transact:async fn=>{
  fn(structuredClone(root));attempts++;const changed=structuredClone(root);changed.experimentalFriendPairs.a.b.status='removed';fn(changed);return {committed:true};}});
 await assert.rejects(service.reserveSequence(actor('a'),id),/Freundschaft/);assert.equal(attempts,1);
});
