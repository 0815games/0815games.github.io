import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GuestSaveSession} from '../src/multiplayer/guest-session.mjs';
const make = () => ({saveSlot:0,playerName:'ADA',worldSeed:10,sector:{x:1,y:2},player:{x:4,y:5},explored:{home:1},inventory:[{id:'med'}],xp:0,isGameOver:false});
const guest = xp => ({...make(),worldSeed:20,sector:{x:8,y:9},player:{x:10,y:11},explored:{host:1},inventory:[{id:'med'},{id:'loot'}],xp});
const deferred = () => { let resolve, reject; const promise = new Promise((a,b) => {resolve=a;reject=b}); return {promise,resolve,reject}; };
const tick = () => new Promise(resolve => setImmediate(resolve));

test('Vor Beitritt warten und beim Speichern sowie Verlassen nur Heimatwelt sichern', async () => {
  const oldSave = deferred(), persisted = [];
  const session = new GuestSaveSession({flush:()=>oldSave.promise,write:async s=>persisted.push(s),isCurrent:()=>true});
  const initial = make(), starting = session.begin(initial);
  assert.equal(session.phase,'starting'); assert.throws(()=>session.checkpoint(guest(1)));
  assert.equal(persisted.length,0); oldSave.resolve(); await starting;
  initial.player.x=99;
  await session.checkpoint(guest(1)); const restored = await session.finish(guest(2));
  assert.equal(session.phase,'closed');
  for (const save of persisted) { assert.equal(save.worldSeed,10); assert.deepEqual(save.sector,{x:1,y:2}); assert.deepEqual(save.player,{x:4,y:5}); assert.deepEqual(save.explored,{home:1}); }
  assert.equal(restored.xp,2); assert.equal(persisted.at(-1).xp,2);
  assert.deepEqual(restored.inventory,[{id:'med'},{id:'loot'}]);
  assert.throws(()=>session.checkpoint(guest(3)));
});

test('Verzögerte Saves werden in Aufrufreihenfolge bestätigt und kopiert', async () => {
  const blocker = deferred(), writes = [];
  const s = new GuestSaveSession({flush:async()=>{},isCurrent:()=>true,write:async save=>{writes.push(save); if(writes.length===2) await blocker.promise;}});
  await s.begin(make()); const g=guest(1); const one=s.checkpoint(g); g.xp=200;
  const two=s.checkpoint(guest(2)); await tick(); assert.deepEqual(writes.map(x=>x.xp),[0,1]);
  blocker.resolve(); await Promise.all([one,two]); assert.deepEqual(writes.map(x=>x.xp),[0,1,2]);
});

test('Schreibfehler stoppt nachfolgende Saves und lässt den letzten bestätigten Heimatstand zurück', async () => {
  const blocker=deferred(), writes=[];
  const s=new GuestSaveSession({flush:async()=>{},isCurrent:()=>true,write:async save=>{writes.push(save);if(writes.length===2) await blocker.promise;}});
  await s.begin(make()); const p1=s.checkpoint(guest(1)); const p2=s.checkpoint(guest(2));
  await tick(); blocker.reject(new Error('offline'));
  await assert.rejects(p1,/offline/); await assert.rejects(p2,/offline/);
  assert.equal(s.phase,'failed'); assert.equal(writes.length,2); assert.equal(writes[0].worldSeed,10);
  await assert.rejects(s.finish(guest(3)),/nicht aktiv/);
});

test('Sitzungswechsel oder fehlende Bestätigung verhindern Beitritt', async () => {
  let current=true, writes=0; const block=deferred();
  const s=new GuestSaveSession({flush:()=>block.promise,write:async()=>writes++,isCurrent:()=>current});
  const starting=s.begin(make()); current=false; block.resolve(); await assert.rejects(starting,/Sitzung geändert/);
  assert.equal(s.phase,'failed'); assert.equal(writes,0);
  const s2=new GuestSaveSession({flush:async()=>{throw new Error('offline')},write:async()=>writes++,isCurrent:()=>true});
  await assert.rejects(s2.begin(make()),/offline/); assert.equal(s2.phase,'failed'); assert.equal(writes,0);
});

test('Charakterwechsel und Tod stoppen die Projektion', async () => {
  let count=0; const s=new GuestSaveSession({flush:async()=>{},write:async()=>count++,isCurrent:()=>true});
  await s.begin(make()); assert.throws(()=>s.checkpoint({...guest(1),playerName:'BEA'}),/Charakter gewechselt/);
  assert.equal(s.phase,'failed'); assert.equal(count,1);
  const t=new GuestSaveSession({flush:async()=>{},write:async()=>count++,isCurrent:()=>true});
  await t.begin(make()); await assert.rejects(t.finish({...guest(1),isGameOver:true}),/Charakter gewechselt/);
  assert.equal(t.phase,'failed'); assert.equal(count,2);
});

test('Ein still inaktiver Adapter darf keinen Beitritt oder Checkpoint bestätigen', async () => {
  const noFlush = new GuestSaveSession({flush:()=>undefined,write:async()=>{},isCurrent:()=>true});
  await assert.rejects(noFlush.begin(make()),/Cloud-Bestätigung fehlt/);
  assert.equal(noFlush.phase,'failed');
  const noWrite = new GuestSaveSession({flush:async()=>{},write:()=>undefined,isCurrent:()=>true});
  await assert.rejects(noWrite.begin(make()),/Cloud-Bestätigung fehlt/);
  assert.equal(noWrite.phase,'failed');
  let active=true;
  const disconnect = new GuestSaveSession({flush:async()=>{},write:()=>active ? Promise.resolve() : undefined,isCurrent:()=>true});
  await disconnect.begin(make()); active=false;
  await assert.rejects(disconnect.checkpoint(guest(1)),/Cloud-Bestätigung fehlt/);
  assert.equal(disconnect.phase,'failed');
});

test('Recovery wartet auf alte Saves, sichert neuesten Gastfortschritt und bleibt auf Heimatwelt',async()=>{
  const pending=deferred(), writes=[]; let attempts=0, flushes=0;
  const s=new GuestSaveSession({flush:async()=>{flushes++;},isCurrent:()=>true,write:async state=>{
    writes.push(state); if(++attempts===2) await pending.promise;
  }});
  await s.begin(make());
  const one=s.checkpoint(guest(1)), two=s.checkpoint(guest(2));
  const rejected1=assert.rejects(one,/offline/), rejected2=assert.rejects(two,/offline/);
  await tick(); pending.reject(Error('offline')); await Promise.all([rejected1,rejected2]);
  const restored=await s.recover(guest(3));
  assert.deepEqual(writes.map(x=>x.xp),[0,1,3]);
  assert.ok(writes.every(x=>x.worldSeed===10)); assert.equal(restored.xp,3); assert.equal(flushes,2); assert.equal(s.phase,'closed');
  await assert.rejects(s.recover(guest(4)),/nicht wiederherstellbar/);
});
test('Recovery bricht bei wiederholtem Offlinefehler und Sitzungswechsel ohne Freigabe ab',async()=>{
  let current=true, fail=false, count=0;
  const s=new GuestSaveSession({flush:async()=>{},isCurrent:()=>current,write:async()=>{count++;if(fail) throw Error('offline');}});
  await s.begin(make()); fail=true; await assert.rejects(s.checkpoint(guest(1)),/offline/);
  await assert.rejects(s.recover(guest(2)),/offline/); assert.equal(s.phase,'failed');
  current=false; await assert.rejects(s.recover(guest(2)),/Sitzung/); assert.equal(count,3); assert.equal(s.phase,'failed');
});
test('Sitzungsprüfung verlangt ein synchrones true statt Promise oder wahrheitsähnlichem Wert',async()=>{
 for(const value of [1,'yes',Promise.resolve(true),Promise.reject(Error('offline'))]){
  let writes=0;const s=new GuestSaveSession({flush:async()=>{},write:async()=>{writes++;},isCurrent:()=>value});
  await assert.rejects(s.begin(make()),/Sitzung geändert/);assert.equal(writes,0);assert.equal(s.phase,'failed');
 }
});
