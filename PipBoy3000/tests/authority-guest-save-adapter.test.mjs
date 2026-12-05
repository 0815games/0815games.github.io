import {test} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {GuestSaveSession} from '../src/multiplayer/guest-session.mjs';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
import {createIndexedAtomicSaveStore,createAtomicSaveCoordinator} from '../src/multiplayer/atomic-save-coordinator.mjs';
import {createAuthorityGuestSaveAdapter} from '../src/multiplayer/authority-guest-save-adapter.mjs';
const gen='a'.repeat(32),actor={account:'alice',sessionTag:'a'.repeat(64)};
const home=()=>({saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},explored:{home:1},inventory:[{id:'med',count:1}],xp:0,isGameOver:false});
const guest=xp=>({...home(),worldSeed:202,sector:{x:7,y:8},player:{x:5,y:6},explored:{host:1},xp});
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
function setup(){
 let root={sessions:{alice:{id:'S'}},coopSaveLab:{u_alice:{slot_0:{generation:gen,revision:1,saveJson:stable(home())}}}},tail=Promise.resolve(),current=true,drop=false;
 let state=home();const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const server=createSaveAuthorityService({verifyIdentity:async()=>({uid:'alice',session:'S'}),transact,readSnapshot:async()=>structuredClone(root)});
 const store=createIndexedAtomicSaveStore(new IDBFactory());
 const client=guestToken=>createAtomicSaveCoordinator({store,getIdentity:()=>actor,crypto:webcrypto,guestToken,readSave:slot=>server.read({},slot),
  writeSave:(operationId,input)=>server.write({operationId},input),resolveSave:(operationId,input)=>server.resolve({operationId},input)});
 const coordinator=client();
 const make=c=>createAuthorityGuestSaveAdapter({coordinator:c||coordinator,getState:()=>state,isCurrent:()=>current,flushLegacy:async()=>{}});
 return {server,store,coordinator,client,make,get:()=>state,set:v=>state=v,drop:v=>drop=v,disable:()=>current=false};
}
test('Gastfortschritt wird über Saveautorität nur in die Heimatwelt projiziert',async()=>{
 const f=setup(),adapter=await f.make(),session=new GuestSaveSession(adapter);await session.begin(f.get());
 f.set(guest(4));await session.checkpoint(f.get());f.set(guest(7));const restored=await session.finish(f.get());
 const result=await f.server.read({},0);assert.equal(result.revision,4);assert.equal(result.save.xp,7);
 assert.equal(result.save.worldSeed,101);assert.deepEqual(result.save.sector,{x:1,y:2});assert.deepEqual(result.save.player,{x:3,y:4});
 assert.deepEqual(result.save.explored,{home:1});assert.equal(restored.worldSeed,101);assert.equal((await f.store.read()).pending,null);
});
test('Veränderter lokaler Heimatstand wird vor dem Einstieg abgewiesen',async()=>{
 const f=setup();f.get().xp=99;await assert.rejects(f.make(),/nicht serverbestätigt/);
 assert.equal((await f.server.read({},0)).revision,1);
});
test('Fremder Save unmittelbar nach Bestätigung darf nicht still neu gebunden werden',async()=>{
 const f=setup();let loads=0;
 const wrapped={...f.coordinator,async load(slot){
  if(++loads===2){const old=await f.server.read({},0);await f.server.write({operationId:'b'.repeat(32)},
   {slot:0,generation:gen,revision:old.revision,save:{...old.save,xp:999}});}
  return f.coordinator.load(slot);
 }};
 const adapter=await f.make(wrapped),session=new GuestSaveSession(adapter);
 await assert.rejects(session.begin(f.get()),/zwischenzeitlich geändert/);
 assert.equal(adapter.getPhase(),'failed');assert.equal((await f.server.read({},0)).save.xp,999);
});
test('Ungewisser Save lässt Vorgangsbeleg stehen statt Heimat freizugeben',async()=>{
 const f=setup(),adapter=await f.make(),session=new GuestSaveSession(adapter);f.drop(true);
 await assert.rejects(session.begin(f.get()),/verloren/);assert.equal(adapter.getPhase(),'failed');
 assert.ok((await f.store.read()).pending);assert.equal(session.phase,'failed');
});
test('Sitzungsausfall, fehlende Legacy-Barriere und falscher Charakter verweigern Speicherung',async()=>{
 const f=setup();await assert.rejects(createAuthorityGuestSaveAdapter({coordinator:f.coordinator,getState:f.get,isCurrent:()=>true,flushLegacy:()=>{}}).then(async adapter=>adapter.flush()),/barriere/);
 const adapter=await f.make();await assert.rejects(adapter.write({...home(),playerName:'Mallory'}));
 const other=setup(),active=await other.make();other.disable();await assert.rejects(active.write(home()),/identität/);
});

test('Gastprojektion und Marker teilen Journal: Reload erhält Heimat statt Gastgeberwelt',async()=>{
 const f=setup(),loaded=await f.coordinator.load(0),marker=await f.coordinator.beginGuest(loaded.ticket),g=f.client(marker.token);
 const adapter=await f.make(g),session=new GuestSaveSession(adapter);await session.begin(f.get());
 f.set(guest(42));await session.checkpoint(f.get());
 const restarted=f.client(marker.token);assert.equal((await restarted.guestState()).token,marker.token);
 await assert.rejects(f.coordinator.load(0),/Wiederherstellung/);
 const recovered=await restarted.load(0);assert.equal(recovered.save.xp,42);assert.equal(recovered.save.worldSeed,101);
 assert.deepEqual(recovered.save.sector,{x:1,y:2});
 // Test simuliert die Heimatinstallation; Marker selbst belegt sie nicht.
 f.set(recovered.save);await restarted.endGuest(recovered.ticket);assert.equal((await f.coordinator.load(0)).save.xp,42);
});
