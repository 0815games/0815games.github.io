// Zählt Zeichenbefehle je Bild (Proxy-Kontext). Kein fps-Wert, sondern Kostenmaß je Bild.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderWorld, setBoardSize, stepWalkers } from '../src/world/scene.js';
import { createTown } from '../src/domain/engine.js';
import { isUnlocked, sizeOf } from '../src/domain/grid.js';

const here = dirname(fileURLToPath(import.meta.url));
const load = (f) => JSON.parse(readFileSync(join(here, '..', 'data', f), 'utf8'));
const data = { resources: load('resources.json'), biomes: load('biomes.json'), buildings: load('buildings.json'), economy: load('economy.json'), merchant: load('merchant.json'), npcs: load('npcs.json') };

export function countOps({ mapSize = 10, biome = 'riverlands', seed = 777, zoom = 1, W = 1280, H = 800, fancy = true } = {}) {
  let ops = 0;
  const byName = {};
  const grad = { addColorStop() {} };
  const ctx = new Proxy({}, {
    get(t, k) {
      if (k in t) return t[k];
      if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => grad;
      if (k === 'measureText') return () => ({ width: 10 });
      return (...a) => { ops++; byName[k] = (byName[k] || 0) + 1; return ctx; };
    },
    set(t, k, v) { t[k] = v; return true; },
  });
  const s = createTown({ name: 'B', biome, seed, now: 0, data, mapSize });
  // Testgebäude: eine Sägerei (Schornstein) auf der Hall-Nachbarkachel, damit der Rauch gemessen wird.
  const hx = Math.floor(mapSize / 2) - 1;
  s.tiles[`${hx},${hx}`].building = { id: 'sawmill', level: 1 };
  // Ein Haus daneben, damit es Arbeiter gibt, die laufen.
  s.tiles[`${hx + 1},${hx}`].building = { id: 'house', level: 1 };
  s.tiles[`${hx},${hx + 1}`].building = { id: 'house', level: 1 };
  setBoardSize(sizeOf(s));
  const model = {
    state: { ...s, coins: 0 }, data,
    unlocked: (x, y) => isUnlocked(x, y, s.townLevel, data, sizeOf(s)),
    reduceMotion: false, selected: null, hint: null,
  };
  const fx = { items: [], walkers: [] };
  if (fancy) stepWalkers(fx, 0.5, model, true);
  renderWorld(ctx, { W, H, view: { x: 0, y: 0, zoom }, model, time: 1, day: 1, fx, hover: null, fancy: fancy ? { water: true, trees: true, shadows: true, dust: true, walkers: true } : { water: false, trees: false, shadows: false, dust: false, walkers: false } });
  return { ops, byName };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = countOps({ mapSize: Number(process.argv[2] ?? 10), zoom: Number(process.argv[3] ?? 1) });
  console.log(`Befehle je Bild: ${r.ops}`);
  console.log(Object.entries(r.byName).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `  ${k}: ${v}`).join('\n'));
}
