import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {createGuestReloadMarker} from '../src/multiplayer/guest-reload-marker.mjs';
const read=n=>readFileSync(new URL('../src/'+n,import.meta.url),'utf8');
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function fixture(){
 const dom=new JSDOM('<body><div id="char"></div><div id="game"></div><div id="status"></div></body>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;
 w.console={log(){},error(){}};w.eval(read('coop-reload-barrier.js'));w.eval(read('network.js'));w.eval(read('game/game_core.js'));w.eval(read('ui/ui_core.js'));
 const marker=createGuestReloadMarker(w.localStorage,()=> 'abc'),ui=w.UI,g=w.Game,n=w.Network,writes=[];
 ui.els={charSelectScreen:w.document.getElementById('char'),gameScreen:w.document.getElementById('game'),loginStatus:w.document.getElementById('status')};ui.log=()=>{};
 g.state={saveSlot:0,playerName:'Ada',worldSeed:202,xp:4};g.isDirty=true;
 Object.assign(n,{active:true,myId:'alice',sessionId:'S',auth:{currentUser:{uid:'alice'}},db:{ref:path=>({set:async v=>writes.push({path,v})})}});
 return {dom,w,marker,ui,g,n,writes,start:()=>marker.begin({account:'alice',slot:0,character:'Ada'})};
}
test('Lokaler Gastmarker sperrt normalen Online-/Offline-Spielstart und direkte Speicher-/Löschpfade',async()=>{
 const f=fixture(),state=f.g.state;f.start();let loading=0;f.ui.showLoadingSequence=async()=>loading++;
 assert.equal(await f.ui.startGame(null,0,'Bob'),false);assert.match(f.ui.els.loginStatus.textContent,/WIEDERHERSTELLUNG/);
 f.g.init(null,null,0,'Bob');assert.equal(f.g.state,state);assert.equal(loading,0);
 f.g.performSave();assert.equal(f.g.isDirty,true);assert.equal(f.w.localStorage.getItem('pipboy_save'),null);assert.equal(f.writes.length,0);
 assert.throws(()=>f.n.saveToSlot(0,state),/Wiederherstellung/);await assert.rejects(f.n.deleteSlot(0),/Wiederherstellung/);
 f.g.deleteSave(0);f.g.hardReset();assert.equal(f.g.state,state);assert.equal(f.writes.length,0);f.dom.window.close();
});
test('Marker, der während einer Ladeanimation entsteht, bricht verspäteten Start ab',async()=>{
 const f=fixture(),state=f.g.state,delay=deferred();f.ui.showLoadingSequence=()=>delay.promise;
 const start=f.ui.startGame(null,0,'Bob');f.start();delay.resolve();assert.equal(await start,false);assert.equal(f.g.state,state);f.dom.window.close();
});
test('Beschädigter Marker und nicht lesbarer Speicher bleiben gesperrt',async()=>{
 const f=fixture();f.w.localStorage.setItem('pipboy.coop.guest-recovery.v1','{kaputt');assert.equal(f.w.CoopReloadBarrier.isBlocked(),true);
 assert.throws(()=>f.n.saveToSlot(0,f.g.state),/Wiederherstellung/);
 Object.defineProperty(f.w,'localStorage',{configurable:true,get(){throw Error('denied');}});
 assert.equal(f.w.CoopReloadBarrier.isBlocked(),true);await assert.rejects(f.n.deleteSlot(0),/Wiederherstellung/);f.dom.window.close();
});
test('Bereits begonnene Löschung wird nach Lesen durch neu erschienenen Marker gestoppt',async()=>{
 const f=fixture(),delay=deferred();f.n.db.ref=()=>({once:()=>delay.promise,set:async v=>f.writes.push(v)});
 const removal=f.n.deleteSlot(0),rejected=assert.rejects(removal,/Speicherschutz/);f.start();delay.resolve({val:()=>null});await rejected;
 assert.equal(f.writes.length,0);f.dom.window.close();
});
test('Ohne Marker bleiben reguläre Cloud-Saves möglich',async()=>{
 const f=fixture();assert.equal(f.w.CoopReloadBarrier.isBlocked(),false);await f.n.saveToSlot(0,f.g.state);assert.equal(f.writes.length,1);f.dom.window.close();
});

test('Neuer Marker verhindert auch Logout mit laufendem Zustand',async()=>{
 const f=fixture(),state=f.g.state;let disconnect=0;f.n.disconnect=async()=>disconnect++;f.start();
 assert.equal(await f.ui.logout('Logout'),false);assert.equal(f.g.state,state);assert.equal(disconnect,0);f.dom.window.close();
});
