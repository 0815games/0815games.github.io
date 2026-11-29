import {test} from 'node:test';
import assert from 'node:assert/strict';
import {captureHome, mergeGuestProgress} from '../src/multiplayer/guest-save.mjs';

const state = () => ({saveSlot:0,playerName:'ADA',worldSeed:123,sector:{x:1,y:2},player:{x:4,y:5,rot:0},
  startSector:{x:1,y:2},explored:{home:'T'},visitedSectors:['1,2'],currentMap:[['X']],
  worldPOIs:[{x:1,y:2}],discoveredPOIs:{home:['V']},hiddenItems:{home:'ammo'},
  camp:{storage:[{id:'home'}]},savedCampStorage:[{id:'camp'}],savedCampLevel:2,
  dungeonLevel:0,savedPosition:{x:4,y:5},cooldowns:{home:4},radClouds:[{x:1}],
  shop:{stock:{home:1}},newWorldField:{home:1},view:'map',isGameOver:false,
  inventory:[{id:'ammo',count:1}],xp:10,lvl:1,caps:20,activeQuests:[{id:'q',progress:1}]});

test('Gastfortschritt übernehmen, eigene Welt inklusive unbekannter Felder erhalten', () => {
  const initial = state(), home = captureHome(initial), guest = structuredClone(initial);
  Object.assign(guest,{worldSeed:999,sector:{x:8,y:8},player:{x:9,y:9},explored:{foreign:'X'},
    currentMap:[['.']],camp:{storage:[]},savedCampStorage:[],dungeonLevel:3,shop:{stock:{}},
    newWorldField:{foreign:1},inventory:[{id:'ammo',count:5},{id:'loot'}],xp:42,caps:33,
    activeQuests:[{id:'q',progress:2}]});
  const result = mergeGuestProgress(home,guest);
  for (const key of ['worldSeed','sector','player','explored','currentMap','camp','savedCampStorage',
    'dungeonLevel','shop','newWorldField','worldPOIs','discoveredPOIs','hiddenItems','cooldowns','radClouds'])
    assert.deepEqual(result[key],initial[key],key);
  assert.deepEqual(result.inventory,guest.inventory); assert.equal(result.xp,42);
  assert.equal(result.caps,33); assert.deepEqual(result.activeQuests,guest.activeQuests);
  result.inventory[0].count = 99; result.camp.storage[0].id = 'changed';
  assert.equal(guest.inventory[0].count,5); assert.equal(home.camp.storage[0].id,'home');
});

test('Snapshot ist eine tiefe Kopie und bleibt auch nach Weltänderungen erhalten', () => {
  const original = state(), home = captureHome(original);
  original.player.x = 77; original.explored.home = '.'; original.camp.storage.length = 0;
  assert.equal(home.player.x,4); assert.equal(home.explored.home,'T'); assert.equal(home.camp.storage.length,1);
});

test('Ungültige Spielstände, Charakterwechsel und Spieltod fail-closed', () => {
  const home = captureHome(state());
  assert.throws(() => captureHome(null));
  assert.throws(() => captureHome({...state(),saveSlot:-1}));
  assert.throws(() => captureHome({...state(),isGameOver:true}));
  assert.throws(() => mergeGuestProgress(home,{...state(),saveSlot:1}));
  assert.throws(() => mergeGuestProgress(home,{...state(),playerName:'BEA'}));
  assert.throws(() => mergeGuestProgress(home,{...state(),isGameOver:true}));
  assert.deepEqual(home,state());
});

test('Fehlende Fortschrittsfelder löschen keine bestehenden Daten', () => {
  const original = state(), guest = state(); delete guest.inventory; delete guest.activeQuests;
  assert.deepEqual(mergeGuestProgress(captureHome(original),guest),original);
});
