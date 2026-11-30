import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createTown, placeBuilding, upgradeBuilding, advance, underConstruction } from '../src/domain/engine.js';

const here = dirname(fileURLToPath(import.meta.url));
const load = (f) => JSON.parse(readFileSync(join(here, '..', 'data', f), 'utf8'));
const base = {
  resources: load('resources.json'),
  biomes: load('biomes.json'),
  buildings: load('buildings.json'),
  economy: load('economy.json'),
  merchant: load('merchant.json'),
};
const NOW = Date.UTC(2026, 10, 24, 8, 0, 0);
const SEC = 1000;

/** Daten mit eigener Bauzeit, ohne die echte Konfiguration zu verändern. */
function dataWith(construction) {
  return { ...base, economy: { ...base.economy, construction } };
}
function townFor(data) {
  const t = createTown({ name: 'T', biome: 'riverlands', seed: 7, now: NOW, data });
  return { ...t, coins: 100_000, stock: { ...t.stock, grain: 900, lumber: 20, stone: 900 } };
}
/** Erste Kachel, auf der sich eine Sägerei setzen lässt und die nach fünf Minuten wirklich etwas liefert. */
function firstFree(state, data, now) {
  const sellOff = Object.fromEntries(Object.keys(state.stock).map((r) => [r, false]));
  for (const k of Object.keys(state.tiles)) {
    const [x, y] = k.split(',').map(Number);
    const r = placeBuilding(state, { x, y, buildingId: 'sawmill' }, { data, nowMs: now });
    if (r.error) continue;
    const probe = { ...r.state, sellEnabled: sellOff };
    const later = now + 5 * 60 * SEC;
    const out = advance(probe, later, { data, nowMs: later });
    const made = out.events.find((e) => e.type === 'produced')?.amounts?.[data.buildings.sawmill.resource] ?? 0;
    if (made > 0) return { x, y, state: r.state };
  }
  throw new Error('keine Kachel mit Ertrag gefunden');
}

test('ohne Bauzeit (Standard 0) ist ein Gebäude sofort fertig', () => {
  const data = dataWith({ placeSec: 0, upgradeSecPerLevel: 0 });
  const p = firstFree(townFor(data), data, NOW);
  const b = p.state.tiles[`${p.x},${p.y}`].building;
  assert.equal(b.doneAt, undefined);
  assert.equal(underConstruction(b, NOW), false);
});

test('mit Bauzeit steht ein neues Gebäude bis zum Fertigstellen im Bau', () => {
  const data = dataWith({ placeSec: 60, upgradeSecPerLevel: 0 });
  const p = firstFree(townFor(data), data, NOW);
  const b = p.state.tiles[`${p.x},${p.y}`].building;
  assert.equal(b.doneAt, NOW + 60 * SEC);
  assert.equal(underConstruction(b, NOW + 30 * SEC), true);
  assert.equal(underConstruction(b, NOW + 61 * SEC), false);
});

test('im Bau wird nicht produziert, danach schon', () => {
  const data = dataWith({ placeSec: 60, upgradeSecPerLevel: 0 });
  const p = firstFree(townFor(data), data, NOW);
  const key = `${p.x},${p.y}`;
  // Verkauf aus, damit nur die Produktion den Lagerbestand verändert.
  const sellOff = Object.fromEntries(Object.keys(p.state.stock).map((r) => [r, false]));
  p.state = { ...p.state, sellEnabled: sellOff };
  const before = p.state.stock[data.buildings.sawmill.resource] ?? 0;
  // 30 Sekunden nach dem Bau: noch im Bau, kein Ertrag.
  const during = advance(p.state, NOW + 30 * SEC, { data, nowMs: NOW + 30 * SEC });
  const producedDuring = (during.state.stock[data.buildings.sawmill.resource] ?? 0) - before;
  assert.ok(Math.abs(producedDuring) < 1e-9, `im Bau darf nichts entstehen, war ${producedDuring}`);
  // 5 Minuten nach dem Bau: fertig, es entsteht etwas.
  const after = advance(p.state, NOW + 5 * 60 * SEC, { data, nowMs: NOW + 5 * 60 * SEC });
  const producedAfter = (after.state.stock[data.buildings.sawmill.resource] ?? 0) - before;
  assert.ok(producedAfter > 0, 'nach dem Bau muss produziert werden');
  assert.ok(after.state.tiles[key].building.doneAt <= NOW + 5 * 60 * SEC);
});

test('Aufwerten während des Baus wird abgelehnt', () => {
  const data = dataWith({ placeSec: 60, upgradeSecPerLevel: 0 });
  const p = firstFree(townFor(data), data, NOW);
  const r = upgradeBuilding(p.state, { x: p.x, y: p.y }, { data, nowMs: NOW + 10 * SEC });
  assert.equal(r.error, 'underConstruction');
});

test('Aufwerten setzt eine Bauzeit je neuer Stufe', () => {
  const data = dataWith({ placeSec: 0, upgradeSecPerLevel: 20 });
  const p = firstFree(townFor(data), data, NOW);
  const r = upgradeBuilding(p.state, { x: p.x, y: p.y }, { data, nowMs: NOW });
  const b = r.state.tiles[`${p.x},${p.y}`].building;
  assert.equal(b.level, 2);
  assert.equal(b.doneAt, NOW + 2 * 20 * SEC);
});
