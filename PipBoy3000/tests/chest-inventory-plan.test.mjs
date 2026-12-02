import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {planChestInventory} from '../src/multiplayer/chest-inventory-plan.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url));
const clone=x=>JSON.parse(JSON.stringify(x));
const defs={stimpack:{type:'consumable'},ammo:{type:'ammo'},gun:{type:'weapon'},camp_kit:{type:'misc'},junk:{type:'junk'}};
const plan=(inventory,loot,maxSlots)=>planChestInventory({inventory,loot,itemDefs:defs,maxSlots});
function gameFixture(inventory,maxSlots){
 const {window:w,dom}=loadBundle(bundle),game=w.Game;
 game.state={inventory:clone(inventory),player:{},stats:{STR:1},equip:{},ammo:0};
 game.items=clone(defs);game.getMaxSlots=()=>maxSlots;
 game.syncAmmo=()=>{};game.updateQuestProgress=()=>{};game.updateWeight=()=>{};
 w.UI.log=()=>{};w.UI.triggerInventoryAlert=()=>{};
 return {game,dom};
}

test('Planer trifft bei erfolgreicher Aufnahme dieselbe Stapelung wie der Spielkern',()=>{
 const cases=[
  {inventory:[{id:'stimpack',count:19}],loot:[{id:'stimpack',count:22}],slots:5},
  {inventory:[{id:'ammo',count:99},{id:'gun',count:1}],loot:[{id:'ammo',count:102},{id:'gun',count:1}],slots:6},
  {inventory:[{id:'stimpack',count:2,uid:'legendary'}],loot:[{id:'stimpack',count:1}],slots:3},
  {inventory:[{id:'junk',count:50}],loot:[{id:'junk',count:3}],slots:3},
  {inventory:[],loot:[{id:'camp_kit',count:1}],slots:1}
 ];
 for(const c of cases){
  const before=clone(c.inventory),p=plan(c.inventory,c.loot,c.slots),{game,dom}=gameFixture(c.inventory,c.slots);
  assert.equal(p.status,'ready');for(const item of c.loot)assert.equal(game.addToInventory(item.id,item.count),true);
  assert.deepEqual(p.inventory,clone(game.state.inventory));assert.deepEqual(c.inventory,before);dom.window.close();
 }
});
test('Volles Inventar verändert weder ursprüngliche Stapel noch einen vorherigen Teil des Pakets',()=>{
 const inventory=[{id:'stimpack',count:19}],before=clone(inventory),loot=[{id:'stimpack',count:3}];
 assert.deepEqual(plan(inventory,loot,1),{status:'cannot-add',reason:'full'});assert.deepEqual(inventory,before);
 const {game,dom}=gameFixture(inventory,1);assert.equal(game.addToInventory('stimpack',3),false);
 assert.equal(game.state.inventory[0].count,20);dom.window.close();
 assert.deepEqual(plan([], [{id:'gun',count:1},{id:'stimpack',count:1}],1),{status:'cannot-add',reason:'full'});
});
test('Limit und einfacher Stapel behandeln benutzerdefinierte Gegenstände konservativ',()=>{
 const inv=[{id:'stimpack',count:19,props:{name:'custom'}},{id:'stimpack',count:19,isNew:true}];
 const result=plan(inv,[{id:'stimpack',count:1}],2);
 assert.equal(result.inventory[0].count,19);assert.equal(result.inventory[1].count,20);
});
test('Camp-Kit-Einzigartigkeit wird vor jedem Teilpaket geprüft',()=>{
 assert.deepEqual(plan([{id:'camp_kit',count:1}],[{id:'camp_kit',count:1}],3),{status:'cannot-add',reason:'camp-kit'});
 assert.deepEqual(plan([],[{id:'camp_kit',count:2}],3),{status:'cannot-add',reason:'camp-kit'});
 assert.deepEqual(plan([],[{id:'camp_kit',count:1},{id:'camp_kit',count:1}],3),{status:'cannot-add',reason:'camp-kit'});
});
test('Caps, unbekannte und individuelle Lootobjekte werden nicht als einfache Items ausgegeben',()=>{
 for(const loot of [[{id:'caps',count:1}],[{id:'unknown',count:1}],[{id:'gun',count:1,uid:'x'}],
  [{id:'__proto__',count:1}],[{id:'ammo',count:0}]]) assert.throws(()=>plan([],loot,10),/nicht unterstützt/);
});
test('Ungültiges Inventar und Slotgrenzen werden abgewiesen',()=>{
 for(const inv of [[{id:'x',count:0}],[{id:'x',count:NaN}],['x']])assert.throws(()=>plan(inv,[{id:'gun',count:1}],2));
 assert.throws(()=>plan([], [{id:'gun',count:1}],-1));
});

test('Viele gemischte Standardpakete stimmen bei Erfolg mit dem tatsächlichen Spielkern überein',()=>{
 const {game,dom}=gameFixture([],20);let seed=123456;
 const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 const ids=['stimpack','ammo','gun','junk'];
 for(let trial=0;trial<100;trial++){
  const inventory=Array.from({length:random(6)},()=>{const id=ids[random(ids.length)];return {id,count:id==='gun'?1:1+random(id==='ammo'?100:20)};});
  const loot=Array.from({length:1+random(4)},()=>({id:ids[random(ids.length)],count:1+random(8)}));
  game.state.inventory=clone(inventory);
  const expected=plan(inventory,loot,20);assert.equal(expected.status,'ready');
  for(const item of loot)assert.equal(game.addToInventory(item.id,item.count),true);
  assert.deepEqual(expected.inventory,clone(game.state.inventory));
 }
 dom.window.close();
});

test('Gewicht ist im aktuellen Spiel eine Anzeige, keine Aufnahmesperre',()=>{
 const {game,dom}=gameFixture([],1);
 game.items.gun.weight=5000;game.updateWeight=wUpdateWeight(game);
 assert.equal(game.addToInventory('gun',1),true);assert.equal(game.state.player.carryWeight,5000);
 assert.equal(plan([], [{id:'gun',count:1}],1).status,'ready');dom.window.close();
});
function wUpdateWeight(game){
 // An den echten Spielkern gebundene Funktion statt einer separaten Formel.
 const {window:w,dom}=loadBundle(bundle);const fn=w.Game.updateWeight;dom.window.close();return fn.bind(game);
}
