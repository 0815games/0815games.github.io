import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createCombatLootPolicy} from '../src/multiplayer/shared-combat-loot.mjs';
import {startSharedCombat,advanceSharedCombat} from '../src/multiplayer/shared-combat-engine.mjs';
const source=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
function tables(){const sandbox={window:{}};runInNewContext(source('data/data_items.js'),sandbox);runInNewContext(source('game/game_core.js'),sandbox);
 const {Game}=sandbox.window;return {itemDefs:JSON.parse(JSON.stringify(Game.items)),prefixes:JSON.parse(JSON.stringify(Game.lootPrefixes)),chances:JSON.parse(JSON.stringify(Game.lootChances))};}
const data=tables();
test('Labor-Präfixwürfel entspricht der echten Spieltabelle einschließlich Grenzen',()=>{
 const p=createCombatLootPolicy(data);
 for(const [rng,prefix] of [[0,'legendary'],[0.01999,'legendary'],[0.02,'radiated'],[0.05,'hardened'],[0.15,'precise'],[0.3,'rusty'],[0.6,null],[0.99,null]]){
  const result=p.roll('knife',()=>rng);
  if(prefix){assert.equal(result.props.prefix,prefix);assert.equal(result.props.name,`${data.prefixes[prefix].name} ${data.itemDefs.knife.name}`);assert.deepEqual(p.verify(result),result);}
  else assert.equal(result,'knife');
 }
 assert.equal(p.roll('junk_metal',()=>{throw Error('kein Präfixwurf');}),'junk_metal');
});
test('Präfix-Objekte stimmen bei gleichem Wurf mit Game.generateLoot überein',()=>{
 for(const value of [0,0.02,0.05,0.15,0.3,0.6]){
  const math=Object.create(Math);math.random=()=>value;const sandbox={window:{},Math:math};runInNewContext(source('data/data_items.js'),sandbox);runInNewContext(source('game/game_core.js'),sandbox);
  const actual=JSON.parse(JSON.stringify(sandbox.window.Game.generateLoot('knife'))),model=createCombatLootPolicy(data).roll('knife',()=>value);
  assert.deepEqual(typeof model==='string'?{id:model,count:1}:model,actual);
 }
});
test('Beide Spieler würfeln Präfixe unabhängig, Kronkorken bleiben gemeinsam',()=>{
 const p=createCombatLootPolicy(data),player=uid=>({uid,hp:30,maxHp:30,str:4,per:5,agi:4,armor:2,damage:100,ranged:false,ammo:0,ammoCost:0,stimpacks:2,heal:10,crit:0,weaponPerk:0});
 const s=startSharedCombat({id:'a',teamId:'b',sectorX:1,sectorY:1,players:[player('a'),player('b')],enemy:{id:'enemy',name:'Test',hp:1,dmg:1,xp:10,loot:4,drops:[{id:'knife',c:1}]}});
 const numbers=[0.2,0.2,0.5,0.2,0.01,0.2,0.7];const result=advanceSharedCombat(s,{uid:'a',revision:0,action:'attack',part:1},()=>numbers.shift(),p);
 assert.equal(result.reward.caps,3);assert.equal(result.reward.items.a[0].props.prefix,'legendary');assert.equal(result.reward.items.b[0],'knife');assert.equal(numbers.length,0);
});
test('Tabellenfehler, unbekannte Items und gefälschte Präfixdaten werden abgewiesen',()=>{
 assert.throws(()=>createCombatLootPolicy({...data,chances:[{key:'rusty',bis:.5},{key:'legendary',bis:.1}]}),/ungültig/);
 const p=createCombatLootPolicy(data);assert.throws(()=>p.roll('unknown',()=>0),/unbekannt/);assert.throws(()=>p.roll('caps',()=>0),/unbekannt/);
 const special=p.roll('knife',()=>0);special.props.dmgMult=999;assert.throws(()=>p.verify(special),/ungültig/);
 assert.throws(()=>p.roll('knife',()=>1),/Zufallswert/);
});
test('Tabellen werden beim Erstellen kopiert und nachträgliche Änderungen wirken nicht',()=>{
 const mutable=structuredClone(data),p=createCombatLootPolicy(mutable);mutable.prefixes.legendary.dmgMult=999;mutable.itemDefs.knife.name='Manipuliert';
 const item=p.roll('knife',()=>0);assert.equal(item.props.dmgMult,1.5);assert.notEqual(item.props.name,'Legendäre Manipuliert');
});
