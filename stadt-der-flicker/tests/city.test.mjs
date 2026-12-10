// Spielstandformat und Zeit: was gespeichert wird, darf nicht überraschen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createCity, isValidSave, migrate, pickForSave, slotSummary, SAVE_VERSION } from '../src/game/city.mjs';
import { tickDay } from '../src/game/workshop.mjs';

test('fünf Plätze, jeder ein eigener Stand', () => {
  const a = createCity('Anna', 1);
  const b = createCity('Bert', 2);
  assert.equal(a.profile.name, 'Anna');
  assert.equal(b.profile.name, 'Bert');
  assert.notEqual(a.seed, b.seed);
});

test('pickForSave lässt UI-Zustand draußen', () => {
  const state = createCity('Anna', 1);
  state.flüchtig = { temporär: true };
  const saved = pickForSave(state);
  assert.equal(saved.flüchtig, undefined);
  assert.equal(saved.version, SAVE_VERSION);
  for (const key of ['profile', 'day', 'season', 'stock', 'tools', 'city']) assert.ok(key in saved);
});

test('gespeicherter Stand ist ladbar', () => {
  const state = createCity('Anna', 1);
  assert.ok(isValidSave(pickForSave(state)));
});

test('Unsinn wird abgewiesen statt halb geladen', () => {
  assert.equal(isValidSave(null), false);
  assert.equal(isValidSave({}), false);
  assert.equal(isValidSave({ version: 1, profile: { name: '' }, day: 1, season: 'herbst', stock: {}, tools: [], city: { spots: {}, receipts: [] } }), false);
  assert.equal(migrate({ version: 1 }).ok, false);
});

test('neuere Versionen werden nicht angefasst', () => {
  const state = createCity('Anna', 1);
  const future = { ...pickForSave(state), version: SAVE_VERSION + 5 };
  const result = migrate(future);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'neuere-version');
});

test('Tageswechsel zählt Jahreszeiten weiter und behält den Tag im Rahmen', () => {
  let state = createCity('Anna', 1);
  const seen = new Set();
  for (let i = 0; i < 40; i++) {
    state = tickDay(state).state;
    seen.add(state.season);
    assert.ok(state.day >= 1 && state.day <= state.seasonLength, `Tag ${state.day} im Rahmen`);
  }
  assert.ok(seen.size >= 2, 'mindestens zwei Jahreszeiten durchlaufen');
});

test('Slot-Zusammenfassung sagt, was drin ist — oder dass nichts drin ist', () => {
  assert.equal(slotSummary(null).empty, true);
  const summary = slotSummary(createCity('Anna', 1));
  assert.equal(summary.empty, false);
  assert.match(summary.meta, /Tag 1/);
  assert.match(summary.meta, /Menschen/);
});
