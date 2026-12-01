import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createTown } from '../src/domain/engine.js';
import { ratePerMin, ratePerMinAtLevel } from '../src/domain/economy.js';

const load = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'));
const data = { resources: load('resources.json'), biomes: load('biomes.json'), buildings: load('buildings.json'), economy: load('economy.json'), merchant: load('merchant.json'), npcs: load('npcs.json') };

function townWith(id, level) {
  const t = createTown({ name: 'D', biome: 'riverlands', seed: 777, now: 0, data, mapSize: 10 });
  const key = '4,4';
  t.tiles[key] = { ...t.tiles[key], building: { id, level } };
  return { t, key };
}

test('the next-level preview equals the real rate of that level', () => {
  const { t } = townWith('sawmill', 1);
  const preview = ratePerMinAtLevel(t, 4, 4, data, 2);
  const real = ratePerMin({ ...t, tiles: { ...t.tiles, '4,4': { ...t.tiles['4,4'], building: { id: 'sawmill', level: 2 } } } }, 4, 4, data);
  assert.ok(Math.abs(preview - real) < 1e-9, `Vorschau ${preview} != echt ${real}`);
  assert.ok(preview > ratePerMin(t, 4, 4, data), 'die nächste Stufe bringt mehr');
});

test('the preview does not change the town', () => {
  const { t } = townWith('sawmill', 1);
  const before = JSON.stringify(t);
  ratePerMinAtLevel(t, 4, 4, data, 3);
  assert.equal(JSON.stringify(t), before);
});

test('an empty tile previews zero', () => {
  const t = createTown({ name: 'D', biome: 'riverlands', seed: 777, now: 0, data, mapSize: 10 });
  assert.equal(ratePerMinAtLevel(t, 0, 0, data, 2), 0);
});
