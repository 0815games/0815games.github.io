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
 await assert.rejects(barrier,/erneut gespeichert/);writes[1].resolve();await next;await tick();
 await assert.rejects(n.flushSavesForSlot(0),/Überlappende/);const repair=n.saveToSlot(0,{xp:2});writes[2].resolve();await repair;await n.flushSavesForSlot(0);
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

test('Slotbarriere wartet auf Löschung und verwechselt Tombstone nicht mit Charakterstand',async()=>{
 const {n,writes}=setup(), read=deferred();
 n.db.ref=path=>({once:()=>read.promise,set(value){const d=deferred();writes.push({path,value,...d});return d.promise;}});
 const deletion=n.deleteSlot(0); let done=false;
 const barrier=n.flushSavesForSlot(0).finally(()=>{done=true;}); await tick(); assert.equal(done,false);
 read.resolve({val:()=>null}); await tick(); assert.equal(writes[0].value._deleted,true);
 writes[0].resolve(); await deletion; await assert.rejects(barrier,/Slot wurde gelöscht/);
 const save=n.saveToSlot(0,{playerName:'Ada'}); writes[1].resolve(); await save;
 await n.flushSavesForSlot(0);
});
test('Während Barriere begonnene Löschung wird erkannt und Sitzungswechsel verhindert Tombstone',async()=>{
 const {n,writes}=setup(), read=deferred();
 n.db.ref=()=>({once:()=>read.promise,set(value){const d=deferred();writes.push({value,...d});return d.promise;}});
 const save=n.saveToSlot(0,{playerName:'Ada'}); const barrier=n.flushSavesForSlot(0);
 const deletion=n.deleteSlot(0); const failed=assert.rejects(deletion,/Sitzung/);
 writes[0].resolve(); await save; await assert.rejects(barrier,/erneut gespeichert/);
 n.sessionId='B'; read.resolve({val:()=>null}); await failed; assert.equal(writes.length,1);
});
test('Überlappende Löschung und Save benötigen einen späteren, nicht überlappenden Save',async()=>{
 const {n,writes}=setup(), read=deferred();
 n.db.ref=path=>({once:()=>read.promise,set(value){const d=deferred();writes.push({path,value,...d});return d.promise;}});
 const deletion=n.deleteSlot(0); const save=n.saveToSlot(0,{playerName:'Ada'});
 writes[0].resolve(); await save; read.resolve({val:()=>null}); await tick();
 writes[1].resolve(); await deletion;
 await assert.rejects(n.flushSavesForSlot(0),/Löschung/);
 const repair=n.saveToSlot(0,{playerName:'Ada'}); writes[2].resolve(); await repair; await n.flushSavesForSlot(0);
});
test('Löschfehler bleibt in der Barriere sichtbar',async()=>{
 const {n}=setup(); n.db.ref=()=>({once:async()=>{throw Error('offline');}});
 await assert.rejects(n.deleteSlot(0),/offline/); await assert.rejects(n.flushSavesForSlot(0),/nicht bestätigt/);
});

test('Später bestätigter alter Save verhindert Freigabe bis zu einem isolierten Folge-Save',async()=>{
 const {n,writes}=setup();const old=n.saveToSlot(0,{xp:1}),newer=n.saveToSlot(0,{xp:2});
 writes[1].resolve();await newer;writes[0].resolve();await old;await tick();
 await assert.rejects(n.flushSavesForSlot(0),/Überlappende/);
 const repair=n.saveToSlot(0,{xp:2});writes[2].resolve();await repair;await n.flushSavesForSlot(0);
});
test('Fehlgeschlagener isolierter Folge-Save beseitigt die Überlappung nicht',async()=>{
 const {n,writes}=setup();const a=n.saveToSlot(0,{xp:1}),b=n.saveToSlot(0,{xp:2});writes[0].resolve();writes[1].resolve();await Promise.all([a,b]);await tick();
 const repair=n.saveToSlot(0,{xp:3});writes[2].reject(Error('offline'));await assert.rejects(repair,/offline/);await tick();
 await assert.rejects(n.flushSavesForSlot(0),/nicht bestätigt/);
 const retry=n.saveToSlot(0,{xp:3});writes[3].resolve();await retry;await n.flushSavesForSlot(0);
});
test('Parallele Saves auf unterschiedlichen Slots blockieren sich nicht',async()=>{
 const {n,writes}=setup(),a=n.saveToSlot(0,{xp:1}),b=n.saveToSlot(1,{xp:2});writes[1].resolve();writes[0].resolve();await Promise.all([a,b]);
 await n.flushSavesForSlot(0);await n.flushSavesForSlot(1);
});
test('Offener Save alter Sitzung blockiert neue Sitzung, auch wenn diese schon gespeichert hat',async()=>{
 const {n,writes}=setup(),old=n.saveToSlot(0,{xp:1});n.sessionId='B';
 const fresh=n.saveToSlot(0,{xp:2});writes[1].resolve();await fresh;await tick();
 await assert.rejects(n.flushSavesForSlot(0),/Ältere Sitzung/);
 writes[0].resolve();await old;await tick();await assert.rejects(n.flushSavesForSlot(0),/anderen Sitzung/);
 const repair=n.saveToSlot(0,{xp:2});writes[2].resolve();await repair;await n.flushSavesForSlot(0);
});
test('Alte abgeschlossene Löschung bleibt auch nach Sitzungswechsel relevant',async()=>{
 const {n,writes}=setup(),read=deferred();n.db.ref=path=>({once:()=>read.promise,set(value){const d=deferred();writes.push({path,value,...d});return d.promise;}});
 const deletion=n.deleteSlot(0);read.resolve({val:()=>null});await tick();writes[0].resolve();await deletion;await tick();
 n.sessionId='B';await assert.rejects(n.flushSavesForSlot(0),/anderen Sitzung/);
 const repair=n.saveToSlot(0,{playerName:'Ada'});writes[1].resolve();await repair;await n.flushSavesForSlot(0);
});
test('Fehlerhafter alter Save verschwindet nicht allein durch Sitzungswechsel',async()=>{
 const {n,writes}=setup(),old=n.saveToSlot(0,{xp:1});writes[0].reject(Error('offline'));await assert.rejects(old);await tick();
 n.sessionId='B';await assert.rejects(n.flushSavesForSlot(0),/anderen Sitzung/);
 const repair=n.saveToSlot(0,{xp:2});writes[1].resolve();await repair;await n.flushSavesForSlot(0);
});
test('Aktivität eines anderen Accounts oder Slots blockiert nicht',async()=>{
 const {n,writes}=setup(),old=n.saveToSlot(0,{xp:1});n.sessionId='B';
 await n.flushSavesForSlot(1);n.myId='bob';n.auth.currentUser.uid='bob';await n.flushSavesForSlot(0);
 writes[0].resolve();await old;
});
test('Sitzungswechsel während laufender Barriere verhindert Freigabe und verdeckt alten Save nicht',async()=>{
 const {n,writes}=setup(),old=n.saveToSlot(0,{xp:1}),barrier=n.flushSavesForSlot(0);n.sessionId='B';
 const rejected=assert.rejects(barrier,/Sitzung/);writes[0].resolve();await old;await rejected;await tick();
 await assert.rejects(n.flushSavesForSlot(0),/anderen Sitzung/);
});
