import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGuestSlotExclusiveScope} from '../src/multiplayer/guest-slot-exclusive-scope.mjs';
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function fakeLocks(){let held=false;return {request:async(name,options,fn)=>{
 assert.equal(name,'pipboy.coop.guest-saves.v1');assert.deepEqual(options,{mode:'exclusive',ifAvailable:true});
 if(held)return fn(null);held=true;try{return await fn({name});}finally{held=false;}
 }};}
test('Zwei kooperierende Tabs können den originweiten Slotlock nicht gleichzeitig halten',async()=>{
 const locks=fakeLocks(),a=createGuestSlotExclusiveScope({locks,isCurrent:()=>true}),b=createGuestSlotExclusiveScope({locks,isCurrent:()=>true}),started=deferred(),finish=deferred();let guard;
 const first=a.run(async lease=>{guard=lease;started.resolve();await finish.promise;return 'done';});await started.promise;
 assert.equal(guard.isLocked(),true);await assert.rejects(b.run(async()=>{}),/anderem Tab/);
 finish.resolve();assert.equal(await first,'done');assert.equal(guard.isLocked(),false);assert.equal(await b.run(async()=>7),7);
});
test('Gleiche Instanz verweigert konkurrierenden Vorgang auch vor Lockantwort',async()=>{
 const gate=deferred(),scope=createGuestSlotExclusiveScope({locks:{request:async(_n,_o,fn)=>{await gate.promise;return fn({});}},isCurrent:()=>true});
 const first=scope.run(async()=>true);await assert.rejects(scope.run(async()=>true),/nicht bereit/);gate.resolve();assert.equal(await first,true);
});
test('Sitzungswechsel und Fehler geben Lock frei, aber niemals eine fortbestehende Lease aus',async()=>{
 const locks=fakeLocks();let current=true,guard;
 const scope=createGuestSlotExclusiveScope({locks,isCurrent:()=>current});
 await assert.rejects(scope.run(async lease=>{guard=lease;current=false;return true;}),/Sitzung/);
 assert.equal(guard.isLocked(),false);current=true;
 await assert.rejects(scope.run(async lease=>{guard=lease;throw Error('kaputt');}),/kaputt/);assert.equal(guard.isLocked(),false);
 assert.equal(await scope.run(async lease=>lease.isLocked()),true);
});
test('Hängende Arbeit hält Lock bis zum tatsächlichen Abschluss',async()=>{
 const locks=fakeLocks(),a=createGuestSlotExclusiveScope({locks,isCurrent:()=>true}),b=createGuestSlotExclusiveScope({locks,isCurrent:()=>true}),gate=deferred(),started=deferred();
 const task=a.run(async()=>{started.resolve();await gate.promise;});await started.promise;
 await assert.rejects(b.run(async()=>{}),/anderem Tab/);gate.resolve();await task;await b.run(async()=>{});
});
