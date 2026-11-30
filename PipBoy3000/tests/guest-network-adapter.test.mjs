import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGuestNetworkAdapter} from '../src/multiplayer/guest-network-adapter.mjs';
import {GuestSaveSession} from '../src/multiplayer/guest-session.mjs';
const state=()=>({saveSlot:0,playerName:'ADA',worldSeed:1,sector:{x:1,y:2},player:{x:3,y:4},isGameOver:false,xp:1});
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r});return {promise,resolve};};
function setup() {
  let current=state(); const writes=[];
  const network={active:true,myId:'alice',sessionId:'A',auth:{currentUser:{uid:'alice'}},
    flushSavesForSlot:async()=>{},saveToSlot:async(slot,save)=>writes.push({slot,save})};
  const adapter=createGuestNetworkAdapter(network,()=>current);
  return {network,adapter,writes,setState:s=>{current=s;}};
}
test('Adapter schreibt nur den gebundenen Slot und Heimatstand',async()=>{
  const {adapter,writes}=setup(); const s=new GuestSaveSession(adapter);
  await s.begin(state()); await s.checkpoint({...state(),worldSeed:2,sector:{x:9,y:9},xp:4});
  assert.equal(writes.length,2); assert.equal(writes[1].slot,0);
  assert.equal(writes[1].save.worldSeed,1); assert.equal(writes[1].save.xp,4);
});
test('Account, Session, Slot, Name und Tod sperren alle Schreibvorgänge',async()=>{
  for (const mutate of [
    x=>{x.network.active=false;}, x=>{x.network.myId='bob';}, x=>{x.network.sessionId='B';},
    x=>{x.network.auth.currentUser.uid='bob';}, x=>x.setState({...state(),saveSlot:1}),
    x=>x.setState({...state(),playerName:'BEA'}), x=>x.setState({...state(),isGameOver:true})
  ]) {
    const x=setup(); mutate(x); assert.equal(x.adapter.isCurrent(),false);
    await assert.rejects(x.adapter.write(state()),/geändert/); await assert.rejects(x.adapter.flush(),/geändert/);
    assert.equal(x.writes.length,0);
  }
});
test('Sitzungswechsel während Serverbestätigung schlägt fehl',async()=>{
  const x=setup(), d=deferred(); x.network.saveToSlot=()=>d.promise;
  const p=x.adapter.write(state()); x.network.sessionId='B'; d.resolve();
  await assert.rejects(p,/geändert/);
});
test('Kein Schreibvorgang und fremde Daten sind keine Bestätigung',async()=>{
  const x=setup(); x.network.saveToSlot=()=>undefined;
  await assert.rejects(x.adapter.write(state()),/Bestätigung fehlt/);
  await assert.rejects(x.adapter.write({...state(),saveSlot:1}),/Falscher/);
  x.network.flushSavesForSlot=()=>undefined;
  await assert.rejects(x.adapter.flush(),/Bestätigung fehlt/);
});

test('Dynamisches Sperrtoken wird erst beim Schreiben gelesen und darf nicht fehlen',async()=>{
  const x=setup(); let token=null, seen;
  x.network.saveToSlot=async(...args)=>{seen=args;};
  const adapter=createGuestNetworkAdapter(x.network,state,{getProtection:()=>token});
  await assert.rejects(adapter.write(state()),/Speicherschutz fehlt/);
  token={}; await adapter.write(state()); assert.equal(seen[2],token);
  assert.throws(()=>createGuestNetworkAdapter(x.network,state,{getProtection:1}),/Unvollständig/);
});
