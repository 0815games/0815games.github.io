import {test} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {fingerprintSlotSnapshotWeb} from '../src/multiplayer/slot-snapshot-fingerprint.mjs';
import {fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
const base={playerName:'Ada',saveSlot:0,worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},inventory:[]};
test('Browser und Server hashen Schlüsselreihenfolge, Unicode, null und Container identisch',async()=>{
 for(const save of [base,{...base,note:'Ödland 🧪 Straße',empty:{},list:[null,{},[],true,0,-1.3]},
  {...base,note:'🧪'.repeat(9000),nested:{z:2,a:{y:3,x:4}}},{...base,note:'\ud800'}, {...base,number:-0}])
  assert.equal(await fingerprintSlotSnapshotWeb(save,webcrypto),fingerprintSlotSnapshot(save));
 const a={...base,nested:{z:1,a:2}},b={nested:{a:2,z:1},...base};assert.equal(await fingerprintSlotSnapshotWeb(a,webcrypto),await fingerprintSlotSnapshotWeb(b,webcrypto));
});
test('Browserdigest verweigert fehlerhafte Schlüssel, Größen, Werte und Charakter',async()=>{
 for(const save of [{...base, 'x.y':1},{...base,n:NaN},{...base,playerName:''},{...base,isGameOver:true},
  {...base,large:'x'.repeat(1024*1024)}, {...base,thing:()=>{}}]){
  await assert.rejects(fingerprintSlotSnapshotWeb(save,webcrypto));assert.throws(()=>fingerprintSlotSnapshot(save));
 }
 await assert.rejects(fingerprintSlotSnapshotWeb(base,{}),/nicht verfügbar/);
});
test('Digest verwendet einen beim Aufruf unveränderlich kodierten Snapshot',async()=>{
 const save={...base,inventory:[{id:'stimpack'}]},original=structuredClone(save);let release;
 const gate=new Promise(r=>release=r),crypto={subtle:{digest:async(...args)=>{await gate;return webcrypto.subtle.digest(...args);}}};
 const pending=fingerprintSlotSnapshotWeb(save,crypto);save.inventory[0].id='anderes';release();
 assert.equal(await pending,fingerprintSlotSnapshot(original));assert.notEqual(await fingerprintSlotSnapshotWeb(save,webcrypto),fingerprintSlotSnapshot(original));
});
