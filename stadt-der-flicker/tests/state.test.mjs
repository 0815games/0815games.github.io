// GameState mit Speicher-Attrappe: Speichern, Laden, Slots, Rechte.
import test from 'node:test';
import assert from 'node:assert/strict';
import { GameState } from '../src/game/state.mjs';
import { createCity } from '../src/game/city.mjs';

function memoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: key => map.delete(key),
    _map: map,
  };
}

test('start erzeugt einen Stand und schreibt lokal', () => {
  const store = memoryStorage();
  const gs = new GameState({ storage: store });
  gs.start('Anna', 7);
  assert.ok(gs.ready);
  assert.ok(store.getItem('flicker-save-v1'));
});

test('load liest den lokalen Stand zurück, inklusive Name', () => {
  const store = memoryStorage();
  const first = new GameState({ storage: store });
  first.start('Anna', 7);
  first.rename('Annelie');

  const second = new GameState({ storage: store });
  const result = second.load();
  assert.equal(result.ok, true);
  assert.equal(second.state.profile.name, 'Annelie');
});

test('fünf Slots sind getrennt und überschreiben sich nicht', () => {
  const store = memoryStorage();
  const gs = new GameState({ storage: store });
  gs.start('Anna', 1);
  gs.saveToSlot(1);
  gs.start('Bert', 2);
  gs.saveToSlot(2);

  assert.equal(gs.readSlot(1).profile.name, 'Anna');
  assert.equal(gs.readSlot(2).profile.name, 'Bert');
  assert.equal(gs.readSlot(3), null);
});

test('repair über die Fassade gibt Rezept und Zusammenfassung', () => {
  const gs = new GameState({ storage: memoryStorage() });
  gs.start('Anna', 1);
  const result = gs.repair('schule', 'provisorium');
  assert.equal(result.ok, true);
  assert.equal(result.receipt.spotId, 'schule');
  assert.equal(gs.state.city.spots.schule.state, 'provisorisch');
});

test('repair mit fehlendem Werkzeug sagt warum, statt still nichts zu tun', () => {
  const gs = new GameState({ storage: memoryStorage() });
  gs.start('Anna', 1);
  const result = gs.repair('dach', 'instandbesetzung');
  assert.equal(result.ok, false);
  assert.ok(['no-tool', 'no-tender'].includes(result.error));
});

test('endDay erhöht den Tag und schreibt ein Tagesprotokoll', () => {
  const gs = new GameState({ storage: memoryStorage() });
  gs.start('Anna', 1);
  const before = gs.state.day;
  const result = gs.endDay();
  assert.equal(result.ok, true);
  assert.equal(gs.state.day, before + 1);
  assert.equal(gs.state.city.days.length, 1);
});

test('Name wird begrenzt und leerer Name abgewiesen', () => {
  const gs = new GameState({ storage: memoryStorage() });
  gs.start('Anna', 1);
  assert.equal(gs.rename('   '), false);
  gs.rename('X'.repeat(40));
  assert.equal(gs.state.profile.name.length, 24);
});

test('voller Speicher wirft nicht — das Spiel läuft weiter', () => {
  const full = {
    getItem: () => null,
    setItem: () => { throw new Error('QuotaExceeded'); },
    removeItem: () => {},
  };
  const gs = new GameState({ storage: full });
  gs.start('Anna', 1);
  assert.ok(gs.ready, 'Zustand lebt auch ohne Speicher');
  assert.equal(gs.persist(), false);
});

test('neuer Stand überschreibt keinen neueren', () => {
  const store = memoryStorage();
  const state = createCity('Zukunft', 1);
  state.version = 99;
  store.setItem('flicker-save-v1', JSON.stringify(state));
  const gs = new GameState({ storage: store });
  const result = gs.load();
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'neuere-version');
});
