import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planNameMigration} from '../src/multiplayer/name-migration.mjs';

test('Alle Accounts und Slots einschließlich offline erfassen; gelöschte auslassen', () => {
  const exported={alice:{0:{playerName:'Bea'},1:{playerName:'Cora'},2:{_deleted:true}},
    bob:{0:{playerName:'Dora'},4:{playerName:'Eve'},3:{isGameOver:true}}};
  const before=JSON.stringify(exported), plan=planNameMigration(exported);
  assert.equal(plan.characters,4); assert.equal(plan.index.BEA.alice['0'],'Bea');
  assert.equal(plan.index.CORA.alice['1'],'Cora'); assert.equal(plan.index.EVE.bob['4'],'Eve');
  assert.equal(plan.internallyConsistent,true); assert.deepEqual(plan.issues,[]); assert.deepEqual(plan.conflicts,[]);
  assert.equal(JSON.stringify(exported),before);
});

test('Kollisionen zwischen Accounts blockieren Freigabe, mehrere Slots desselben Accounts nicht', () => {
  const ok=planNameMigration({alice:{0:{playerName:'Bea'},1:{playerName:'BEA'}}});
  assert.equal(ok.internallyConsistent,true); assert.equal(ok.characters,2);
  const result=planNameMigration({alice:{0:{playerName:'Straße'}},bob:{4:{playerName:'STRASSE'}}});
  assert.equal(result.internallyConsistent,false); assert.deepEqual(result.conflicts,['STRASSE']);
  assert.equal(result.index.STRASSE.alice['0'],'Straße'); assert.equal(result.index.STRASSE.bob['4'],'STRASSE');
});

test('Fehlerhafte Accounts, Namen und Slots machen den Plan unvollständig', () => {
  const plan=planNameMigration({'invalid.uid':{0:{playerName:'ADA'}},alice:{0:{playerName:'Ada'},1:{playerName:'A/B'},7:{playerName:'Bob'},2:'bad'}});
  assert.equal(plan.internallyConsistent,false); assert.equal(plan.characters,1); assert.equal(plan.issues.length,4);
  for(const value of [null,undefined,[],42,'x']) assert.throws(()=>planNameMigration(value));
});

test('Array-Slots und gefährliche Objektnamen ändern keine Prototypen', () => {
  const plan=planNameMigration({alice:[{playerName:'__proto__'},null,{playerName:'Constructor'}]});
  assert.equal(plan.internallyConsistent,true); assert.equal(Object.getPrototypeOf(plan.index),null);
  assert.equal(plan.index.__PROTO__.alice['0'],'__proto__');
  assert.equal(plan.index.CONSTRUCTOR.alice['2'],'Constructor');
});
