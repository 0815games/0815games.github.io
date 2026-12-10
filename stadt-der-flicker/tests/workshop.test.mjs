// Werkstatt-Logik: reine Funktionen, keine DOM-Abhängigkeit.
// Diese Tests sind die Abnahme für „Reparieren ist ein Zustandsübergang".
import test from 'node:test';
import assert from 'node:assert/strict';
import { createCity } from '../src/game/city.mjs';
import {
  validateRepair, applyRepair, tickDay, summarize, missingMaterials, WORKSHOP_ERRORS,
} from '../src/game/workshop.mjs';

const fresh = (name = 'Testflicker') => createCity(name, 42);

test('neue Stadt: fünf Orte, alle beschädigt, Werkzeug vorhanden', () => {
  const state = fresh();
  assert.equal(Object.keys(state.city.spots).length, 5);
  for (const spot of Object.values(state.city.spots)) assert.equal(spot.state, 'kaputt');
  assert.deepEqual(state.tools.sort(), ['hammer', 'hand', 'schnur']);
  assert.equal(state.time, 6);
});

test('Provisorium: kostet Zeit und Material, hält nur einen Tag', () => {
  const state = fresh();
  const before = state.time;
  const { state: next, receipt } = applyRepair(state, 'schule', 'provisorium', { tools: state.tools, stock: state.stock, day: 1 });

  assert.ok(receipt, 'Rezept entsteht');
  assert.equal(next.city.spots.schule.state, 'provisorisch');
  assert.equal(next.time, before - 1);
  assert.equal(next.stock.holz, state.stock.holz - 1);
  assert.equal(next.stock.stoff, state.stock.stoff - 1);

  const { state: later } = tickDay(next);
  assert.equal(later.city.spots.schule.state, 'verfallen', 'ein Provisorium hält nicht ewig');
});

test('Instandsetzung: bleibt stehen, Menschen kommen zurück', () => {
  const state = fresh();
  const { state: next } = applyRepair(state, 'brunnen', 'instandsetzung', { tools: state.tools, stock: state.stock, day: 1 });
  assert.equal(next.city.spots.brunnen.state, 'provisorisch');
  assert.equal(next.city.spots.brunnen.wear, 2);
  assert.ok(next.city.people > state.city.people);

  const { state: day2 } = tickDay(next);
  assert.equal(day2.city.spots.brunnen.state, 'provisorisch', 'hält den zweiten Tag');
});

test('Instandbesetzung braucht eine Übergabe an jemand anderen', () => {
  const state = fresh();
  const tools = [...state.tools, 'leim'];

  const ohne = validateRepair(state, 'dach', 'instandbesetzung', { tools, stock: state.stock, tenders: [] });
  assert.equal(ohne.ok, false);
  assert.equal(ohne.error, WORKSHOP_ERRORS.NO_TENDER);

  const selbst = validateRepair(state, 'dach', 'instandbesetzung', {
    tools, stock: state.stock, tenders: [{ spotId: 'dach', owner: 'Testflicker' }],
  });
  assert.equal(selbst.ok, false);
  assert.equal(selbst.error, WORKSHOP_ERRORS.SAME_OWNER);

  const fremd = validateRepair(state, 'dach', 'instandbesetzung', {
    tools, stock: state.stock, tenders: [{ spotId: 'dach', owner: 'Jemand anderes' }],
  });
  assert.equal(fremd.ok, true);
});

test('fehlendes Material blockiert die Reparatur und nennt, was fehlt', () => {
  const state = fresh();
  const stock = { ...state.stock, kitt: 0 };
  assert.deepEqual(missingMaterials(state.city.spots.brunnen, stock), ['kitt']);
  const result = validateRepair(state, 'brunnen', 'instandsetzung', { tools: [...state.tools, 'hammer'], stock });
  assert.equal(result.ok, false);
  assert.equal(result.error, WORKSHOP_ERRORS.MISSING_MATERIALS);
  assert.deepEqual(result.missing, ['kitt']);
});

test('Zeit ist eine harte Grenze — nie negativ', () => {
  const state = fresh();
  const arm = { ...state, time: 1 };
  const result = validateRepair(arm, 'wasserwerk', 'instandbesetzung', {
    tools: [...state.tools, 'leim'], stock: state.stock, tenders: [{ spotId: 'wasserwerk', owner: 'Andere' }],
  });
  assert.equal(result.ok, false);
  assert.equal(result.error, WORKSHOP_ERRORS.NO_TIME);

  const { state: next } = applyRepair(state, 'schule', 'provisorium', { tools: state.tools, stock: state.stock, day: 1 });
  assert.ok(next.time >= 0);
});

test('doppelte Reparatur wird abgewiesen, nicht überschrieben', () => {
  const state = fresh();
  const { state: once } = applyRepair(state, 'tor', 'instandsetzung', { tools: [...state.tools], stock: state.stock, day: 1 });
  const twice = validateRepair(once, 'tor', 'instandsetzung', { tools: once.tools, stock: once.stock });
  assert.equal(twice.ok, false);
  assert.equal(twice.error, WORKSHOP_ERRORS.ALREADY_DONE);
});

test('verfallener Ort ist gesperrt statt stillschweigend reparierbar', () => {
  const state = fresh();
  const { state: prov } = applyRepair(state, 'schule', 'provisorium', { tools: state.tools, stock: state.stock, day: 1 });
  const { state: broken } = tickDay(prov);
  const result = validateRepair(broken, 'schule', 'instandsetzung', { tools: broken.tools, stock: broken.stock });
  assert.equal(result.ok, false);
  assert.equal(result.error, WORKSHOP_ERRORS.ALREADY_BROKEN);
});

test('alle Reparaturen landen als Rezept im Kittbuch, in Reihenfolge', () => {
  const state = fresh();
  const one = applyRepair(state, 'brunnen', 'provisorium', { tools: state.tools, stock: state.stock, day: 1 }).state;
  const two = applyRepair(one, 'schule', 'instandsetzung', { tools: one.tools, stock: one.stock, day: 2 }).state;
  assert.equal(two.city.receipts.length, 2);
  assert.deepEqual(two.city.receipts.map(r => r.spotId), ['brunnen', 'schule']);
  assert.ok(two.city.receipts.every(r => r.id && r.day > 0));
});

test('Summarize zählt, was hält — nicht, was versucht wurde', () => {
  const state = fresh();
  const one = applyRepair(state, 'brunnen', 'instandsetzung', { tools: state.tools, stock: state.stock, day: 1 }).state;
  const summary = summarize(one);
  assert.equal(summary.completed, 1);
  assert.equal(summary.provisional, 1);
  assert.equal(summary.handed, 0);
});

test('Eingaben werden nicht mutiert (Reinheit als Zusage)', () => {
  const state = fresh();
  const copy = structuredClone(state);
  applyRepair(state, 'schule', 'provisorium', { tools: state.tools, stock: state.stock, day: 1 });
  assert.deepEqual(state, copy, 'applyRepair arbeitet auf einer Kopie');
});

test('Unbekannter Ort und unbekannte Reparaturart werfen nicht, sondern melden', () => {
  const state = fresh();
  assert.equal(validateRepair(state, 'gibtsnicht', 'provisorium', {}).error, WORKSHOP_ERRORS.UNKNOWN_SPOT);
  assert.equal(validateRepair(state, 'schule', 'zaubern', {}).error, WORKSHOP_ERRORS.UNKNOWN_KIND);
});
