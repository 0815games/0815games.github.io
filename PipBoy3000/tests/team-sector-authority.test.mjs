import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createAuthoritySectorClient} from '../src/multiplayer/team-authority-sector-client.mjs';
const id='a'.repeat(32),now=200000,until=now+60000,req=uid=>({identity:{uid,session:uid+'S'}});
const payload=(sequence,changes={})=>({teamId:id,sequence,seed:100,x:4,y:5,sectorX:1,sectorY:2,biome:'wasteland',map:'.'.repeat(2500),...changes});
function setup(){
 let root={sessions:{a:{id:'aS'},b:{id:'bS'},c:{id:'cS'}},players:Object.fromEntries(['a','b','c'].map(uid=>[uid,{_session:uid+'S',lastSeen:now,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
  saves:Object.fromEntries(['a','b','c'].map(uid=>[uid,{0:{playerName:uid.toUpperCase()}}])),experimentalFriendPairs:{a:{b:{status:'accepted'}}},
  experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:until}}}};
 root=applyTeamOperation(root,{action:'create',id,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},now);
 root=applyTeamOperation(root,{action:'join',id,slot:0,name:'B'},{uid:'b',session:'bS'},now);
 let tail=Promise.resolve(),time=now;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=p.catch(()=>{});return p;};
 const config={verifyIdentity:async r=>r.identity,transact,readSnapshot:async()=>structuredClone(root),now:()=>time};
 return {position:createTeamPositionService(config),sector:createTeamSectorService(config),get:()=>root,clock:t=>time=t,mutate:fn=>{root=structuredClone(root);fn(root);}};
}
test('Nur Gastgeber veröffentlicht reservierten Sektor; Gast liest gebundene Generation',async()=>{
 const f=setup(),sequence=await f.position.reserveSequence(req('a'),id);
 await f.sector.publish(req('a'),payload(sequence));const result=await f.sector.read(req('b'),id);
 assert.equal(result.teamId,id);assert.equal(result.map.length,2500);assert.equal(result.validForMs,30000);
 const guestSeq=await f.position.reserveSequence(req('b'),id);await assert.rejects(f.sector.publish(req('b'),payload(guestSeq)),/Gastgeber/);
 await assert.rejects(f.sector.read(req('c'),id));
});
test('Folgen, Retries und Zeitlimits verhindern veraltete Sektorstände',async()=>{
 const f=setup(),s1=await f.position.reserveSequence(req('a'),id),s2=await f.position.reserveSequence(req('a'),id);
 await f.sector.publish(req('a'),payload(s2,{x:7}));await assert.rejects(f.sector.publish(req('a'),payload(s1)),/Veraltete/);
 await assert.rejects(f.sector.publish(req('a'),payload(s2,{x:8})),/anders verwendet/);
 f.clock(now+10000);await f.sector.publish(req('a'),payload(s2,{x:7}));assert.equal((await f.sector.read(req('b'),id)).validForMs,20000);
 f.clock(now+30000);assert.equal(await f.sector.read(req('b'),id),null);
});
test('Keine ungültige Karte, Truppgeneration oder unbelegte Folge zulassen',async()=>{
 const f=setup(),n=await f.position.reserveSequence(req('a'),id);
 for(const change of [{map:'.'.repeat(2499)},{map:'\n'.repeat(2500)},{biome:'invalid'},{teamId:'bad'},{seed:0},{x:50},{sequence:n+1},{extra:'x'}])
  await assert.rejects(f.sector.publish(req('a'),payload(n,change)));
 assert.equal(f.get().coopSectorLab,undefined);
});
test('Truppende oder Sitzungstausch sperren neue Sektor-Lese- und Schreibvorgänge',async()=>{
 const f=setup(),n=await f.position.reserveSequence(req('a'),id);await f.sector.publish(req('a'),payload(n));
 f.mutate(r=>{r.sessions.b.id='new';});await assert.rejects(f.sector.read(req('b'),id));await assert.rejects(f.sector.publish(req('a'),payload(n)));
});
test('Adapter überträgt Sektor ohne Inventar und baut eine getrennte Gastwelt',async()=>{
 const f=setup(),map=Array.from({length:50},()=>Array(50).fill('.'));
 const host={worldSeed:100,view:'map',sector:{x:1,y:2},player:{x:4,y:5},currentMap:map,inventory:[{id:'secret'}]},guest={view:'map'};
 const common={teamId:id,until,isCurrent:()=>true,nextSequence:()=>f.position.reserveSequence(req('a'),id),
  publishSector:p=>f.sector.publish(req('a'),p),readSector:team=>f.sector.read(req('b'),team),clock:()=>1000};
 const writer=createAuthoritySectorClient({...common,getState:()=>host,getWorldData:()=>({'1,2':{biome:'wasteland'}})});
 const reader=createAuthoritySectorClient({...common,getState:()=>guest,getWorldData:()=>({})});
 await writer.publish(until,id);const snapshot=await reader.load(until,id);
 assert.equal(snapshot.teamId,id);assert.equal(snapshot.world.state.worldSeed,100);assert.equal(snapshot.world.state.inventory,undefined);
 assert.equal(snapshot.world.worldData['1,2'].layout,snapshot.world.state.currentMap);snapshot.world.state.currentMap[0][0]='X';assert.equal(host.currentMap[0][0],'.');
 await assert.rejects(reader.load(until,'b'.repeat(32)),/Truppgeneration/);
});
test('Langsame und veraltete Sektorantwort darf Gastwelt nicht erreichen',async()=>{
 let clock=1000,response={...payload(2),validForMs:500};const guest={view:'map'};
 const client=createAuthoritySectorClient({teamId:id,until,getState:()=>guest,getWorldData:()=>({}),isCurrent:()=>true,nextSequence:async()=>1,
  publishSector:async()=>({}),readSector:async()=>response,clock:()=>clock});
 await client.load(until,id);response={...response,sequence:1};await assert.rejects(client.load(until,id),/Veralteter/);
 response={...response,sequence:2,x:9};await assert.rejects(client.load(until,id),/widersprüchlicher/);
 const slow=createAuthoritySectorClient({teamId:id,until,getState:()=>guest,getWorldData:()=>({}),isCurrent:()=>true,nextSequence:async()=>1,
  publishSector:async()=>({}),readSector:async()=>{clock+=500;return {...payload(3),validForMs:500};},clock:()=>clock});
 await assert.rejects(slow.load(until,id),/abgelaufen/);
});
