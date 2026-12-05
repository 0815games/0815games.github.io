import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createAuthorityPositionClient} from '../src/multiplayer/team-authority-position-client.mjs';
import {createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
const id='a'.repeat(32),time=200000;
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function setup(){
 let root={sessions:{a:{id:'aS'},b:{id:'bS'}},players:{a:{_session:'aS',lastSeen:time,name:'A',sector:{x:1,y:2}},b:{_session:'bS',lastSeen:time,name:'B',sector:{x:1,y:2}}},
  saves:{a:{0:{playerName:'A'}},b:{0:{playerName:'B'}}},experimentalFriendPairs:{a:{b:{status:'accepted'}}},
  experimentalInvitations:{a:{b:{sender:'a',status:'accepted',expiresAt:time+60000}}}};
 root=applyTeamOperation(root,{action:'create',id,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},time);
 root=applyTeamOperation(root,{action:'join',id,slot:0,name:'B'},{uid:'b',session:'bS'},time);
 let tail=Promise.resolve();const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=p.catch(()=>{});return p;};
 const service=createTeamPositionService({verifyIdentity:async r=>r.identity,transact,readSnapshot:async()=>structuredClone(root),now:()=>time});
 function make(uid,x){
  const state={view:'map',sector:{x:1,y:2},player:{x,y:4}},request={identity:{uid,session:uid+'S'}};let current=true,clock=time;
  const client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>current,clock:()=>clock,
   nextSequence:team=>service.reserveSequence(request,team),publishPosition:input=>service.publish(request,input),readOther:team=>service.readOther(request,team)});
  const tracker=createTeamPositionTracker(client,()=>state,()=>clock);
  return {state,client,tracker,current:v=>current=v,setClock:v=>clock=v};
 }
 return {a:make('a',4),b:make('b',8),service};
}
test('Dienst, gebundene Clientadapter und zwei Tracker tauschen Positionen aus',async()=>{
 const {a,b}=setup();a.tracker.start();b.tracker.start();await Promise.all([a.client.publish(),b.client.publish()]);
 await Promise.all([a.tracker.refresh(),b.tracker.refresh()]);
 assert.deepEqual(a.tracker.getVisible(),{x:8,y:4});assert.deepEqual(b.tracker.getVisible(),{x:4,y:4});
 b.state.player.x=9;await b.tracker.refresh();await a.tracker.refresh();assert.deepEqual(a.tracker.getVisible(),{x:9,y:4});
 a.setClock(time+10000);assert.equal(a.tracker.getVisible(),null);a.tracker.stop();b.tracker.stop();
});
test('Sitzungswechsel während Positionsfolge oder Netzwerkantwort verhindert Anzeige',async()=>{
 let current=true;const p=deferred(),state={view:'map',sector:{x:1,y:2},player:{x:4,y:4}};
 const client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>current,nextSequence:()=>p.promise,
  publishPosition:async()=>{throw Error('darf nicht senden');},readOther:async()=>null});
 const pending=client.publish();current=false;p.resolve(1);await assert.rejects(pending,/Sitzung/);assert.equal(client.isCurrent(),false);
});
test('Langsame Antwort verliert ihre Restlaufzeit statt alte Position länger anzuzeigen',async()=>{
 let clock=1000;const state={view:'map',sector:{x:1,y:2},player:{x:1,y:1}};
 const p=deferred(),client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>true,clock:()=>clock,
  nextSequence:async()=>1,publishPosition:async()=>({teamId:id,sequence:1}),readOther:()=>p.promise});
 const reading=client.read();clock+=5000;p.resolve({teamId:id,x:3,y:4,sectorX:1,sectorY:2,sequence:1,validForMs:6000});
 assert.deepEqual(await reading,{x:3,y:4,sectorX:1,sectorY:2,validForMs:1000});
});
test('Antwort nach Ablauf wird nicht angezeigt und eine rückwärtslaufende Uhr bricht ab',async()=>{
 let clock=1000;const state={view:'map',sector:{x:1,y:2},player:{x:1,y:1}},p=deferred();
 const client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>true,clock:()=>clock,
  nextSequence:async()=>1,publishPosition:async()=>({teamId:id,sequence:1}),readOther:()=>p.promise});
 const reading=client.read();clock+=5000;p.resolve({teamId:id,x:1,y:1,sectorX:1,sectorY:2,sequence:1,validForMs:4000});assert.equal(await reading,null);
 let t=0;const bad=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>true,clock:()=>t--,
  nextSequence:async()=>1,publishPosition:async()=>({teamId:id,sequence:1}),readOther:async()=>null});await assert.rejects(bad.read(),/Positionsuhr/);
});
test('Alte oder widersprüchliche Folgen und fremde Truppgenerationen werden abgelehnt',async()=>{
 let response={teamId:id,x:3,y:4,sectorX:1,sectorY:2,sequence:5,validForMs:1000};
 const state={view:'map',sector:{x:1,y:2},player:{x:1,y:1}},client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>true,
  nextSequence:async()=>1,publishPosition:async()=>({teamId:id,sequence:1}),readOther:async()=>response});
 await client.read();response={...response,sequence:4};await assert.rejects(client.read(),/Veraltete/);
 response={...response,sequence:5,x:9};await assert.rejects(client.read(),/widersprüchliche/);
 response={...response,teamId:'b'.repeat(32)};await assert.rejects(client.read(),/ungültig/);
});
test('Parallele Publishes und fehlende Sequenzbestätigung werden nicht still akzeptiert',async()=>{
 const state={view:'map',sector:{x:1,y:2},player:{x:1,y:1}},wait=deferred();
 const client=createAuthorityPositionClient({teamId:id,getState:()=>state,isCurrent:()=>true,nextSequence:()=>wait.promise,
  publishPosition:async()=>({teamId:id,sequence:1}),readOther:async()=>null});
 const first=client.publish();await assert.rejects(client.publish(),/bereits aktiv/);wait.resolve(undefined);await assert.rejects(first,/nicht bestätigt/);
});
