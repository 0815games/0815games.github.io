import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source = name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
function setup() {
 const window={}, writes=[], local=[], timers=[], log=[];
 const context=vm.createContext({window,console,JSON,Date,setTimeout:fn=>{timers.push(fn);return timers.length;},clearTimeout(){},
  localStorage:{setItem:(...x)=>local.push(['set',...x]),removeItem:(...x)=>local.push(['remove',...x])},
  location:{reload:()=>log.push('reload')},UI:{log(){},update(){},showGameOver(){log.push('gameover');}},document:{getElementById:()=>null}});
 vm.runInContext(source('network.js'),context); vm.runInContext(source('game/game_core.js'),context);
 context.Game=window.Game; context.Network=window.Network; vm.runInContext(source('game/game_combat.js'),context);
 const n=window.Network,g=window.Game;
 Object.assign(n,{active:true,myId:'a',sessionId:'s',auth:{currentUser:{uid:'a'}},db:{ref:path=>({set:async value=>writes.push([path,value]),
  once:async()=>({val:()=>null}),update:async value=>writes.push([path,value]),remove:async()=>writes.push([path,'remove'])})}});
 g.state={saveSlot:0,playerName:'ADA',hp:1,lvl:1,xp:0};
 return {n,g,combat:window.Combat,guard:window.CoopSaveGuard,writes,local,timers,log,context};
}
test('Normalspeicherung läuft; Sperre blockiert Cloud, Highscore und lokalen Save und behält Dirty',async()=>{
 const x=setup(); x.g.saveGame(true); assert.equal(x.writes.length,2); assert.equal(x.local.length,1);
 const token=x.guard.lock(); x.g.state.hp=7; x.g.saveGame(true);
 assert.equal(x.writes.length,2); assert.equal(x.local.length,1); assert.equal(x.g.isDirty,true);
 assert.throws(()=>x.n.saveToSlot(0,x.g.state),/Speicherschutz/);
 x.n.updateHighscore(x.g.state); x.n.registerDeath(x.g.state); assert.equal(x.writes.length,2);
 assert.throws(()=>x.guard.unlock({}),/Freigabe/); assert.throws(()=>x.guard.lock(),/bereits aktiv/);
 x.guard.unlock(token); x.g.performSave(); assert.equal(x.writes.length,4); assert.equal(x.local.length,2); assert.equal(x.g.isDirty,false);
});
test('Save-Timer, Slotlöschung, Reset und Gegnerzug bleiben während Sperre ohne Wirkung',async()=>{
 const x=setup(); x.g.saveGame(); const token=x.guard.lock(); x.timers[0]();
 await assert.rejects(x.n.deleteSlot(0),/Speicherschutz/); x.g.deleteSave(0); x.g.hardReset();
 x.combat.enemy={hp:1,dmg:100}; x.combat.enemyTurn();
 assert.equal(x.g.state.hp,1); assert.equal(x.g.isDirty,true); assert.equal(x.writes.length,0); assert.equal(x.local.length,0); assert.deepEqual(x.log,[]);
 x.guard.unlock(token); await x.n.deleteSlot(0); assert.equal(x.writes[0][1]._deleted,true);
});
test('Bereits gestartete Löschung nach asynchronem Lesen stoppt vor Tombstone',async()=>{
 const x=setup(), waiting=deferred(); x.n.db.ref=path=>({once:()=>waiting.promise,set:async value=>x.writes.push([path,value])});
 const p=x.n.deleteSlot(0), handled=assert.rejects(p,/Speicherschutz/); const token=x.guard.lock();
 x.guard.unlock(token); // auch ein kurzer Übergang darf die alte Löschung nicht nachlaufen lassen
 waiting.resolve({val:()=>null}); await handled; assert.equal(x.writes.length,0);
 await assert.rejects(x.n.flushSavesForSlot(0),/nicht bestätigt/);
});
test('Verzögerter Permadeath-Callback entfernt während Sperre keinen lokalen Stand',()=>{
 const x=setup(); x.g.getStat=()=>0; x.g.equipDef=()=>0; x.g.state.maxHp=1;
 x.combat.enemy={name:'Mutant',hp:1,dmg:100}; x.combat.render=()=>{}; x.combat.log=()=>{}; x.combat.triggerFeedback=()=>{};
 x.context.Math=Object.create(Math); x.context.Math.random=()=>0; x.combat.enemyTurn();
 const deletion=x.timers.at(-1); assert.equal(typeof deletion,'function');
 const token=x.guard.lock(); const count=x.local.length; x.guard.unlock(token); deletion();
 assert.equal(x.local.length,count);
});
