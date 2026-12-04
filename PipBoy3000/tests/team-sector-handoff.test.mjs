import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createTeamSectorTravelClient} from '../src/multiplayer/team-sector-travel-client.mjs';
import {createTeamSectorReadyClient} from '../src/multiplayer/team-sector-ready-client.mjs';
import {createTeamSectorHandoff} from '../src/multiplayer/team-sector-handoff.mjs';
const until=1700000060000,now=1700000000000,clone=x=>JSON.parse(JSON.stringify(x));
const target={sector:{x:2,y:2},seed:101,map:['...','.#.','...']};
const fingerprint=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function setup(){
 const records=new Map();let counter=0;
 function player(uid,other){
  const state={view:'map',sector:{x:1,y:2},playerName:uid};let protected_=true,current=true,actual=null,failInstall=false;
  const network={active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid}},db:{ref:path=>({
   once:async()=>({val:()=>{const p=path.endsWith('/payload')?path.slice(0,-8):path;return records.has(p)?clone(records.get(p).payload):null;}}),
   set:async v=>{records.set(path,clone(v));}
  })}};
  const travel=createTeamSectorTravelClient({network,getState:()=>state,other,until,serverNow:async()=>now,crypto:{getRandomValues:a=>{a.fill(++counter);return a;}}});
  const ready=createTeamSectorReadyClient({network,getState:()=>state,other});
  function handoff(next=target){return createTeamSectorHandoff({travel,ready,isProtected:()=>protected_,isCurrent:()=>current,
   prepareTarget:async()=>clone(next),fingerprint,installTarget:async x=>{actual=x;if(failInstall)throw Error('render');},getTarget:()=>actual});}
  return {state,network,travel,ready,handoff,setProtected:v=>protected_=v,setCurrent:v=>current=v,failInstall:v=>failInstall=v,getTarget:()=>actual};
 }
 return {a:player('alice','bob'),b:player('bob','alice'),records};
}
async function accept(f){const proposal=await f.a.travel.request(2,2);await f.b.travel.respond(proposal,'accepted');}
test('Zwei Teilnehmer bereiten dieselbe Karte vor und bestätigen getrennte Installation, ohne Freigabe',async()=>{
 const f=setup();await accept(f);const a=f.a.handoff(),b=f.b.handoff();
 await Promise.all([a.prepare(),b.prepare()]);assert.deepEqual(await a.install(),{status:'target-locked',id:'01'.repeat(16),mapDigest:fingerprint(target)});
 assert.equal(await a.confirmPeer(),false);await b.install();assert.equal(await a.confirmPeer(),true);assert.equal(await b.confirmPeer(),true);
 assert.deepEqual(f.a.getTarget(),target);assert.deepEqual(f.b.getTarget(),target);assert.equal(a.getPhase(),'target-locked');assert.equal(b.getPhase(),'target-locked');
});
test('Abweichende Zielkarten verhindern Installation beider Teilnehmer',async()=>{
 const f=setup();await accept(f);const a=f.a.handoff(),b=f.b.handoff({...target,seed:202});await Promise.all([a.prepare(),b.prepare()]);
 await assert.rejects(a.install(),/Partner.*nicht vorbereitet/);await assert.rejects(b.install(),/Partner.*nicht vorbereitet/);
 assert.equal(f.a.getTarget(),null);assert.equal(f.b.getTarget(),null);assert.equal(a.getPhase(),'failed');
});
test('Fehlende Zustimmung oder fehlerhafte Sektorkoordinaten stoppen vor jeder Installation',async()=>{
 const f=setup();await f.a.travel.request(2,2);const a=f.a.handoff();await assert.rejects(a.prepare(),/nicht bestätigt/);assert.equal(f.a.getTarget(),null);
 const g=setup();await accept(g);const b=g.b.handoff({...target,sector:{x:5,y:2}});await assert.rejects(b.prepare(),/Zielsektor ungültig/);assert.equal(g.b.getTarget(),null);
});
test('Teilinstallation, Sitzungswechsel und Verlust der Sperre bleiben im Fehlerzustand',async()=>{
 const f=setup();await accept(f);const a=f.a.handoff(),b=f.b.handoff();await Promise.all([a.prepare(),b.prepare()]);
 f.a.failInstall(true);await assert.rejects(a.install(),/render/);assert.equal(a.getPhase(),'failed');
 assert.equal((await f.a.ready.readOwn()).status,'ready');f.b.setProtected(false);await assert.rejects(b.install(),/nicht geschützt/);assert.equal(b.getPhase(),'failed');
});
test('Nach alter Installationsmeldung ist kein unkontrollierter Neustart derselben Operation möglich',async()=>{
 const f=setup();await accept(f);const a=f.a.handoff(),b=f.b.handoff();await Promise.all([a.prepare(),b.prepare()]);await a.install();
 const restarted=f.a.handoff();await assert.rejects(restarted.prepare(),/Wiederherstellung/);assert.equal(restarted.getPhase(),'failed');
});
test('Nach Bestätigung durch beide verhindert veränderte eigene Installation eine Erfolgsanzeige',async()=>{
 const f=setup();await accept(f);const a=f.a.handoff(),b=f.b.handoff();await Promise.all([a.prepare(),b.prepare()]);await a.install();await b.install();
 f.a.getTarget().seed=303;await assert.rejects(a.confirmPeer(),/nicht bestätigt/);assert.equal(a.getPhase(),'failed');
});
