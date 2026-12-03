import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGuestReloadMarker,bindGuestReloadMarker} from '../src/multiplayer/guest-reload-marker.mjs';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
function storage() { const map=new Map(); return {getItem:k=>map.get(k) ?? null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k),map}; }
const home=()=>({saveSlot:0,playerName:'Ada',worldSeed:1,sector:{x:1},player:{x:2},xp:0,isGameOver:false});
function setup() {
 const disk=storage(), marker=createGuestReloadMarker(disk,()=> 'random-token'), bound=bindGuestReloadMarker(marker,'alice');
 let state=home(), saved=[], events=[], fail=false;
 const transition=new GuestTransition({reloadMarker:bound,acquire:async()=>({}),release:async(_,mode)=>events.push(mode),getState:()=>state,
  installGuest:async()=>{assert.ok(marker.read());state={...state,worldSeed:2};},installHome:async x=>{state=x;},
  flush:async()=>{},write:async x=>{if(fail) throw Error('offline');saved.push(structuredClone(x));},isCurrent:()=>true,
  quarantine:()=>({})});
 return {disk,marker,transition,saved,events,getState:()=>state,setFail:v=>fail=v};
}
test('Marker überlebt simulierten Reload, bis bestätigte Rückkehr abgeschlossen ist',async()=>{
 const f=setup(); await f.transition.enter({});
 const restarted=createGuestReloadMarker(f.disk,()=> 'another-token');
 assert.deepEqual(restarted.read(),{version:1,account:'alice',slot:0,character:'Ada',token:'random-token'});
 assert.throws(()=>restarted.begin({account:'alice',slot:0,character:'Ada'}),/wiederhergestellt/);
 f.getState().xp=4; await f.transition.leave(); assert.equal(restarted.read(),null);
 assert.equal(f.saved.at(-1).worldSeed,1); assert.equal(f.saved.at(-1).xp,4);
});
test('Schreibfehler und gescheiterte Rückkehr erhalten Marker und Sperre',async()=>{
 const f=setup(); await f.transition.enter({}); f.setFail(true);
 await assert.rejects(f.transition.leave(),/offline/); assert.ok(f.marker.read()); assert.ok(f.transition.lock);
 assert.ok(!f.events.includes('home'));
});
test('Defekter Speicher, fehlerhafter Marker und fremdes Token verhindern stille Freigabe',()=>{
 const disk=storage(), marker=createGuestReloadMarker(disk,()=> 'safe');
 const record=marker.begin({account:'alice',slot:0,character:'Ada'});
 assert.throws(()=>marker.clear({...record,token:'other'}),/geändert/); assert.ok(marker.read());
 const key=[...disk.map.keys()][0]; disk.setItem(key,'{kaputt');
 assert.throws(()=>marker.read(),/beschädigt/); assert.throws(()=>marker.clear(record),/beschädigt/);
 const broken=createGuestReloadMarker({...storage(),setItem(){throw Error('Quota');}},()=> 'safe');
 assert.throws(()=>broken.begin({account:'alice',slot:0,character:'Ada'}),/Quota/);
});
test('Markerfehler vor Beitritt verhindert Gastinstallation und Eingabefreigabe',async()=>{
 let installed=false,released=false;
 const transition=new GuestTransition({reloadMarker:{begin:()=>{throw Error('Storage');},clear:()=>{}},acquire:async()=>({}),release:async()=>{released=true;},
 getState:home,installGuest:async()=>{installed=true;},installHome:async()=>{},flush:async()=>{},write:async()=>{},isCurrent:()=>true});
 await assert.rejects(transition.enter({}),/Storage/); assert.equal(installed,false); assert.equal(released,false); assert.ok(transition.lock);
});
test('Fehler beim Entfernen nach Freigabe hält Marker und fordert Quarantäne',async()=>{
 const f=setup(); await f.transition.enter({}); f.disk.removeItem=()=>{throw Error('Storage');};
 await assert.rejects(f.transition.leave(),/Storage/); assert.ok(f.marker.read()); assert.ok(f.transition.lock); assert.ok(f.events.includes('home'));
});
test('Recovery entfernt Marker erst nach bestätigtem Heimatsave',async()=>{
 const f=setup(); await f.transition.enter({}); f.getState().xp=8; f.setFail(true);
 await assert.rejects(f.transition.checkpoint(),/offline/); assert.ok(f.marker.read());
 f.setFail(false); await f.transition.recover(); assert.equal(f.marker.read(),null);
 assert.equal(f.getState().worldSeed,1); assert.equal(f.getState().xp,8); assert.ok(f.events.includes('home'));
});
test('Marker bleibt während eines hängenden Rückkehr-Writes bestehen',async()=>{
 let finish; const disk=storage(), marker=createGuestReloadMarker(disk,()=> 'tok'); let state=home(), writes=0;
 const transition=new GuestTransition({reloadMarker:bindGuestReloadMarker(marker,'alice'),acquire:async()=>({}),release:async()=>{},getState:()=>state,
 installGuest:async()=>{state={...state,worldSeed:2};},installHome:async x=>{state=x;},flush:async()=>{},
 write:async()=>{if(++writes===2) await new Promise(r=>{finish=r;});},isCurrent:()=>true});
 await transition.enter({}); const leave=transition.leave(); await new Promise(r=>setImmediate(r));
 assert.ok(marker.read()); assert.equal(state.worldSeed,2); finish(); await leave;
 assert.equal(marker.read(),null); assert.equal(state.worldSeed,1);
});
test('Abgewiesene oder hängende Heimfreigabe darf den Reloadmarker nicht entfernen',async()=>{
 for(const reject of [false,true]){
  const disk=storage(),marker=createGuestReloadMarker(disk,()=> 'tok');let state=home(),decide;
  const blocked=new Promise((resolve,rejectFn)=>{decide=reject?()=>rejectFn(Error('Freigabe fehlgeschlagen')):resolve;});
  const t=new GuestTransition({reloadMarker:bindGuestReloadMarker(marker,'alice'),acquire:async()=>({}),release:async(_,mode)=>{if(mode==='home')await blocked;},
   getState:()=>state,installGuest:async()=>{state={...state,worldSeed:2};},installHome:async s=>{state=s;},flush:async()=>{},write:async()=>{},isCurrent:()=>true});
  await t.enter({});const result=t.leave();await new Promise(r=>setImmediate(r));assert.ok(marker.read());
  if(reject){const failed=assert.rejects(result,/Freigabe fehlgeschlagen/);decide();await failed;assert.ok(marker.read());assert.ok(t.lock);}
  else{decide();await result;assert.equal(marker.read(),null);}
 }
});
test('Sitzungswechsel während Freigabe lässt Marker stehen und versucht Quarantäne',async()=>{
 const disk=storage(),marker=createGuestReloadMarker(disk,()=> 'tok');let state=home(),current=true,quarantines=0;
 const t=new GuestTransition({reloadMarker:bindGuestReloadMarker(marker,'alice'),acquire:async()=>({}),release:async(_,mode)=>{if(mode==='home')current=false;},
  quarantine:()=>{quarantines++;return {};},getState:()=>state,installGuest:async()=>{state={...state,worldSeed:2};},installHome:async s=>{state=s;},flush:async()=>{},write:async()=>{},isCurrent:()=>current});
 await t.enter({});await assert.rejects(t.leave(),/Sitzung geändert/);assert.ok(marker.read());assert.equal(quarantines,1);assert.ok(t.lock);
});
