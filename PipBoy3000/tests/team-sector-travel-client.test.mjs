import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamSectorTravelClient} from '../src/multiplayer/team-sector-travel-client.mjs';
const clone=x=>JSON.parse(JSON.stringify(x)),end=1700000060000;
function fixture(){
 let value=null,now=1700000000000;const state={view:'map',sector:{x:1,y:2},playerName:'Ada'},events=[];
 const network={active:true,myId:'alice',sessionId:'S',auth:{currentUser:{uid:'alice'}},db:{ref:path=>({
  once:async()=>({val:()=>value&&clone(value.payload)}),set:async v=>{events.push({path,value:clone(v)});value=clone(v);}
 })}};
 let count=0;const client=createTeamSectorTravelClient({network,getState:()=>state,other:'bob',until:end,serverNow:async()=>now,
  crypto:{getRandomValues:array=>{array.fill(++count);return array;}}});
 return {client,network,state,events,setNow:x=>now=x,setValue:x=>value=x};
}
test('Vorschlag enthält Nachbarsektor, einmalige ID und Sitzung – aber bewegt keinen Spieler',async()=>{
 const f=fixture(),p=await f.client.request(2,2);assert.equal(p.status,'pending');assert.equal(p.revision,1);
 assert.equal(p.id,'01'.repeat(16));assert.deepEqual(f.state.sector,{x:1,y:2});assert.equal(f.events[0].value.session,'S');
 await assert.rejects(f.client.request(1,3),/bereits offen/);
 await assert.rejects(f.client.respond(p,'accepted'),/nicht erlaubt/);
 const cancelled=await f.client.respond(p,'cancelled');assert.equal(cancelled.status,'cancelled');
 const second=await f.client.request(1,3);assert.equal(second.revision,2);assert.notEqual(second.id,p.id);
});
test('Antwort darf nur auf passende aktuelle Anfrage und Sitzung erfolgen',async()=>{
 const f=fixture(),p={id:'b'.repeat(32),revision:1,initiator:'bob',fromX:1,fromY:2,toX:2,toY:2,teamUntil:end,deadline:end-10000,status:'pending'};
 f.setValue({session:'B',payload:p});await assert.rejects(f.client.respond(p,'cancelled'),/nicht erlaubt/);
 const accepted=await f.client.respond(p,'accepted');assert.equal(accepted.status,'accepted');assert.deepEqual(f.state.sector,{x:1,y:2});
 await assert.rejects(f.client.request(1,3),/nicht abgeschlossen/);
 f.state.sector={x:2,y:2};const next=await f.client.request(3,2);assert.equal(next.revision,2);
 f.network.sessionId='T';await assert.rejects(f.client.respond(next,'cancelled'),/Sitzung/);
});
test('Abgelaufene Anfrage, falsche Daten und falscher oder nicht freier Sektor werden verweigert',async()=>{
 const f=fixture();for(const args of [[2,3],[10,2],[1,2]])await assert.rejects(f.client.request(...args),/Zielsektor/);
 const p={id:'a'.repeat(32),revision:1,initiator:'bob',fromX:1,fromY:2,toX:2,toY:2,teamUntil:end,deadline:end-10000,status:'pending'};
 f.setNow(end-5000);await assert.rejects(f.client.respond(p,'accepted'),/nicht erlaubt/);assert.equal((await f.client.respond(p,'expired')).status,'expired');
 f.state.inDialog=true;await assert.rejects(f.client.request(2,2),/freier Karte/);f.state.inDialog=false;
 f.setValue({payload:{...p,status:'nonsense'}});await assert.rejects(f.client.read(),/ungültig/);
});
test('Sektor- oder Sitzungswechsel während Anfrage unterbindet den verspäteten Write',async()=>{
 const f=fixture();let finish;f.network.db.ref=()=>({once:()=>new Promise(r=>{finish=r;}),set:()=>{throw Error('unerwarteter Write');}});
 const pending=f.client.request(2,2);f.state.sector.x=3;finish({val:()=>null});await assert.rejects(pending,/Sektor während Anfrage geändert/);
});
