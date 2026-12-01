import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamSectorClient} from '../src/multiplayer/team-sector-client.mjs';
const now=1700000000000, until=now+60000;
function setup(){
 const state={view:'map',worldSeed:17,sector:{x:2,y:3},player:{x:12,y:13},currentMap:Array.from({length:50},()=>Array(50).fill('.')),inventory:[{id:'private'}]};
 const network={active:true,myId:'alice',sessionId:'secret',auth:{currentUser:{uid:'alice'}}}; let record;
 network.db={ref:path=>({set:async value=>{assert.equal(path,'experimentalTeamSector/alice/bob');record=structuredClone(value);},once:async()=>({val:()=>record?.payload ?? null})})};
 const client=createTeamSectorClient(network,()=>state,'bob',async()=>now,()=>({'2,3':{biome:'forest'}}));
 return {state,network,client,get:()=>record,set:v=>record=v};
}
test('Atomare Übertragung begrenzt Daten, bewahrt echten Biom und erstellt verwendbare Sektorkarte',async()=>{
 const f=setup(); await f.client.publish(until); const record=f.get();
 assert.equal(record.session,'secret'); assert.equal(record.payload.map.length,2500); assert.equal(record.payload.inventory,undefined);
 const world=await f.client.load(until); assert.equal(world.state.worldSeed,17); assert.equal(world.state.inventory,undefined);
 assert.equal(world.state.currentMap,world.worldData['2,3'].layout); assert.equal(world.worldData['2,3'].biome,'forest');
});
test('Abgelaufene, manipulierte oder inkonsistente Payload wird abgewiesen',async()=>{
 const f=setup(); await f.client.publish(until); const orig=f.get();
 for (const mutation of [{map:'bad'},{until:until+1},{updatedAt:now-30000},{seed:1.2},{biome:'bad'},{inventory:'private'},{x:1.5}]) {
  f.set({...orig,payload:{...orig.payload,...mutation}}); await assert.rejects(f.client.load(until),/ungültig oder abgelaufen/);
 }
});
test('Während Sitzung, Dialog oder Kampf ist Veröffentlichung gesperrt',async()=>{
 const f=setup(); f.state.inDialog=true; await assert.rejects(f.client.publish(until),/freien Karte/);
 f.state.inDialog=false; f.network.sessionId='other'; await assert.rejects(f.client.publish(until),/Sitzung/);
});
test('Keine Erfolgsmeldung bei Sitzungswechsel während ausstehendem Netzwerk-Write',async()=>{
 const f=setup(); let resolve; f.network.db.ref=()=>({set:()=>new Promise(r=>{resolve=r;})});
 const writing=f.client.publish(until); await new Promise(r=>setImmediate(r)); f.network.sessionId='new'; resolve();
 await assert.rejects(writing,/Sitzung/);
});
