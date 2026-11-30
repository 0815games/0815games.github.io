import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=readFileSync(new URL('../src/network.js',import.meta.url),'utf8');
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
const tick=()=>new Promise(r=>setImmediate(r));
function setup() {
  const writes=[], window={}, logs=[];
  vm.runInNewContext(src,{window,console:{error(){}},UI:{log(...x){logs.push(x);}},setTimeout,clearTimeout,setInterval,clearInterval});
  const n=window.Network;
  Object.assign(n,{active:true,myId:'alice',sessionId:'A',auth:{currentUser:{uid:'alice',email:'a@example.invalid'}},db:{ref(path){return {set(value){const d=deferred();writes.push({path,value,...d});return d.promise;}};}}});
  return {n,writes,logs};
}
test('Barriere wartet auf Cloud-Bestätigung und übergibt eine Kopie',async()=>{
 const {n,writes}=setup();const state={xp:1,world:{x:1}};
 const p=n.saveToSlot(0,state);state.xp=99;state.world.x=2;
 let done=false;const barrier=n.flushSavesForSlot(0).then(()=>{done=true;});await tick();assert.equal(done,false);
 assert.equal(writes[0].value.xp,1);assert.equal(writes[0].value.world.x,1);assert.equal(writes[0].value._session,'A');
 writes[0].resolve();await Promise.all([p,barrier]);assert.equal(done,true);
});
test('Schon abgeschlossener Fehler bleibt bis zu späterer Bestätigung sichtbar',async()=>{
 const {n,writes}=setup();const p=n.saveToSlot(0,{xp:1});writes[0].reject(new Error('offline'));await assert.rejects(p,/offline/);await tick();
 assert.equal(n.pendingSaves.size,0);await assert.rejects(n.flushSavesForSlot(0),/nicht bestätigt/);
 const retry=n.saveToSlot(0,{xp:2});writes[1].resolve();await retry;await n.flushSavesForSlot(0);
});
test('Neuer Schreibvorgang während Barriere führt zu Abbruch',async()=>{
 const {n,writes}=setup();const p=n.saveToSlot(0,{xp:1});const barrier=n.flushSavesForSlot(0);
 const next=n.saveToSlot(0,{xp:2});writes[0].resolve();await p;
 await assert.rejects(barrier,/erneut gespeichert/);writes[1].resolve();await next;await n.flushSavesForSlot(0);
});
test('Sitzungswechsel und anderer Account verhindern eine erfolgreiche Barriere',async()=>{
 const {n,writes}=setup();const p=n.saveToSlot(0,{xp:1});const barrier=n.flushSavesForSlot(0);
 n.sessionId='B';writes[0].resolve();await p;await assert.rejects(barrier,/Sitzung/);
 n.auth.currentUser.uid='bob';await assert.rejects(n.flushSavesForSlot(0),/Online-Sitzung/);assert.equal(n.saveToSlot(0,{xp:1}),undefined);
});
test('Slotfehler beeinflusst andere Slots nicht; synchroner Schreibfehler wird gemerkt',async()=>{
 const {n,writes}=setup();const p=n.saveToSlot(1,{xp:1});writes[0].reject(new Error('fail'));await assert.rejects(p);await tick();
 await n.flushSavesForSlot(0);await assert.rejects(n.flushSavesForSlot(1),/nicht bestätigt/);
 n.db.ref=()=>({set(){throw new Error('ungueltig');}});
 assert.throws(()=>n.saveToSlot(0,{xp:2}),/ungueltig/);await assert.rejects(n.flushSavesForSlot(0),/nicht bestätigt/);
});
