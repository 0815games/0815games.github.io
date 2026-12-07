// Kartengenerator: Gelände, Rohstoffe und Startpositionen.
// Deterministisch über einen Seed, damit Partien reproduzierbar sind.

import { MAP_SIZE, NODE_TYPES } from './config.js';
import { mulberry32, Rng } from './rng.js';

export const TILE = { grass: 0, dirt: 1, water: 2, rock: 3 };
export const TILE_BLOCKED = new Set([TILE.water, TILE.rock]);

function valueNoise(rng, size, cells) {
  const grid = [];
  const step = size / cells;
  for (let gy = 0; gy <= cells; gy++) {
    grid[gy] = [];
    for (let gx = 0; gx <= cells; gx++) grid[gy][gx] = rng();
  }
  const smooth = t => t * t * (3 - 2 * t);
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const fy = y / step, y0 = Math.floor(fy), ty = smooth(fy - y0);
    for (let x = 0; x < size; x++) {
      const fx = x / step, x0 = Math.floor(fx), tx = smooth(fx - x0);
      const a = grid[y0][x0] * (1 - tx) + grid[y0][x0 + 1] * tx;
      const b = grid[y0 + 1][x0] * (1 - tx) + grid[y0 + 1][x0 + 1] * tx;
      out[y * size + x] = a * (1 - ty) + b * ty;
    }
  }
  return out;
}

function blob(tiles, size, cx, cy, radius, tile, rng) {
  const r2 = radius * radius;
  for (let y = Math.floor(cy - radius); y <= cy + radius; y++) {
    for (let x = Math.floor(cx - radius); x <= cx + radius; x++) {
      if (x < 1 || y < 1 || x >= size - 1 || y >= size - 1) continue;
      const dx = x - cx, dy = y - cy;
      if (dx * dx + dy * dy > r2 * (0.72 + rng() * 0.5)) continue;
      tiles[y * size + x] = tile;
    }
  }
}

export function createMap(seed = 1) {
  const size = MAP_SIZE;
  const rng = new Rng(seed);
  const tiles = new Uint8Array(size * size);
  const next = () => rng.next();
  const noise = valueNoise(next, size, 9);
  const noise2 = valueNoise(next, size, 22);

  // Grundgelände: Wiesen mit Erdflächen.
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = noise[y * size + x] * 0.65 + noise2[y * size + x] * 0.35;
      tiles[y * size + x] = n > 0.66 ? TILE.dirt : TILE.grass;
    }
  }

  // Punktspiegelung für faire Startbedingungen.
  const mirror = (x, y) => [size - 1 - x, size - 1 - y];

  const starts = [
    { x: 9.5, y: 9.5 },
    { x: size - 9.5, y: size - 9.5 },
  ];

  // Kleine Seen und Felsgruppen, gespiegelt.
  const blobs = 7 + Math.floor(rng.next() * 4);
  for (let i = 0; i < blobs; i++) {
    const x = 14 + Math.floor(rng.next() * (size - 28));
    const y = 14 + Math.floor(rng.next() * (size - 28));
    if (Math.hypot(x - starts[0].x, y - starts[0].y) < 13) continue;
    const kind = rng.next() < 0.55 ? TILE.water : TILE.rock;
    const radius = kind === TILE.water ? 2.4 + rng.next() * 2.6 : 1.6 + rng.next() * 1.8;
    blob(tiles, size, x, y, radius, kind, next);
    const [mx, my] = mirror(x, y);
    blob(tiles, size, mx, my, radius * 0.85, kind, next);
  }

  // Startzonen freiräumen.
  for (const s of starts) {
    for (let y = Math.floor(s.y - 8); y <= s.y + 8; y++) {
      for (let x = Math.floor(s.x - 8); x <= s.x + 8; x++) {
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        if (Math.hypot(x - s.x, y - s.y) <= 8) tiles[y * size + x] = TILE.grass;
      }
    }
  }

  // Verbindung zwischen beiden Startzonen garantieren.
  ensureConnected(tiles, size, starts);

  const resources = [];
  let nextId = 1;
  const place = (kind, x, y, tx = false) => {
    const def = NODE_TYPES[kind];
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 1 || iy < 1 || ix >= size - 1 || iy >= size - 1) return null;
    if (tiles[iy * size + ix] === TILE.water || tiles[iy * size + ix] === TILE.rock) return null;
    if (resources.some(r => Math.round(r.x) === ix && Math.round(r.y) === iy)) return null;
    const jitter = 0.18;
    const node = {
      id: nextId++,
      kind,
      x: ix + 0.5 + (rng.next() - 0.5) * jitter,
      y: iy + 0.5 + (rng.next() - 0.5) * jitter,
      amount: def.amount,
      max: def.amount,
      variant: Math.floor(rng.next() * 3),
      tx,
    };
    resources.push(node);
    return node;
  };

  const cluster = (kind, cx, cy, count, spread, opts = {}) => {
    for (let i = 0; i < count; i++) {
      const a = rng.next() * Math.PI * 2;
      const d = Math.sqrt(rng.next()) * spread;
      place(kind, cx + Math.cos(a) * d, cy + Math.sin(a) * d, opts.tx);
    }
  };

  // Startnahe Vorkommen (identisch gespiegelt).
  for (const s of starts) {
    const dir = s.x < size / 2 ? 1 : -1;
    const fx = s.x + dir * 5.5, fy = s.y - dir * 5.5;
    cluster('tree', fx + dir * 2, fy - dir * 3, 34, 4.2);
    cluster('tree', s.x - dir * 6.5, s.y + dir * 1.5, 22, 3.2);
    cluster('berry', s.x + dir * 1.5, s.y + dir * 6.5, 7, 2.2);
    cluster('gold', s.x + dir * 8, s.y + dir * 3.5, 4, 1.8);
    cluster('stone', s.x + dir * 3, s.y + dir * 8.5, 4, 1.6);
  }
  // Zusätzliche, gespiegelte Vorkommen im Umkreis; ein fetter Waldgürtel trennt die Basen.
  const extra = [
    ['tree', 0.5, 0.42, 40, 5], ['tree', 0.62, 0.5, 36, 4.5],
    ['gold', 0.5, 0.5, 5, 2.2], ['stone', 0.42, 0.6, 5, 2],
    ['tree', 0.3, 0.75, 26, 4], ['berry', 0.72, 0.3, 6, 2.4],
    ['gold', 0.3, 0.3, 4, 1.8], ['stone', 0.72, 0.7, 4, 1.8],
    ['tree', 0.14, 0.5, 22, 3.6], ['tree', 0.86, 0.5, 22, 3.6],
  ];
  for (const [kind, ux, uy, count, spread] of extra) {
    const cx = ux * size, cy = uy * size;
    cluster(kind, cx, cy, count, spread);
    const [mx, my] = mirror(cx, cy);
    cluster(kind, mx, my, count, spread);
  }

  // Garantieren, dass jede Basis Holz, Beeren, Gold und Stein in Reichweite hat.
  const haveNear = (kind, s, radius) => resources.some(r =>
    r.kind === kind && Math.hypot(r.x - s.x, r.y - s.y) <= radius);
  for (const s of starts) {
    const dir = s.x < size / 2 ? 1 : -1;
    const needs = [
      ['tree', 5, () => cluster('tree', s.x + dir * 3, s.y + dir * 4, 18, 2.8)],
      ['berry', 7, () => cluster('berry', s.x - dir * 2, s.y + dir * 5, 6, 2)],
      ['gold', 9, () => cluster('gold', s.x + dir * 6, s.y + dir * 6, 4, 1.6)],
      ['stone', 9, () => cluster('stone', s.x + dir * 7, s.y - dir * 2, 4, 1.6)],
    ];
    for (const [kind, radius, fn] of needs) if (!haveNear(kind, s, radius)) fn();
  }

  return {
    size, seed, tiles, resources, starts,
    passable(x, y) {
      if (x < 0 || y < 0 || x >= size || y >= size) return false;
      return !TILE_BLOCKED.has(tiles[y * size + x]);
    },
    tileAt(x, y) {
      if (x < 0 || y < 0 || x >= size || y >= size) return TILE.rock;
      return tiles[y * size + x];
    },
    nodesNear(x, y, radius, kind = null) {
      const out = [];
      for (const r of resources) {
        if (r.amount <= 0) continue;
        if (kind && r.kind !== kind) continue;
        if (Math.hypot(r.x - x, r.y - y) <= radius) out.push(r);
      }
      return out;
    },
  };
}

function ensureConnected(tiles, size, starts) {
  const seen = new Uint8Array(size * size);
  const queue = [Math.floor(starts[0].y) * size + Math.floor(starts[0].x)];
  seen[queue[0]] = 1;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (queue.length) {
    const idx = queue.pop();
    const x = idx % size, y = (idx - x) / size;
    for (const [dx, dy] of dirs) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
      const nidx = ny * size + nx;
      if (seen[nidx] || TILE_BLOCKED.has(tiles[nidx])) continue;
      seen[nidx] = 1;
      queue.push(nidx);
    }
  }
  const target = Math.floor(starts[1].y) * size + Math.floor(starts[1].x);
  if (seen[target]) return;
  // Korridor schlagen, falls Wasser oder Fels die Karte teilt.
  const sx = starts[0].x, sy = starts[0].y, tx = starts[1].x, ty = starts[1].y;
  const len = Math.ceil(Math.hypot(tx - sx, ty - sy));
  for (let i = 0; i <= len; i++) {
    const t = i / len;
    const wobble = Math.sin(t * Math.PI * 3) * 3;
    const x = Math.round(sx + (tx - sx) * t - wobble * 0.5);
    const y = Math.round(sy + (ty - sy) * t + wobble * 0.5);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
        if (TILE_BLOCKED.has(tiles[ny * size + nx])) tiles[ny * size + nx] = TILE.dirt;
      }
    }
  }
}

export function describeMap(map) {
  const counts = { wood: 0, food: 0, gold: 0, stone: 0 };
  for (const r of map.resources) counts[NODE_TYPES[r.kind].resource] += r.amount;
  return counts;
}

export function makeRng(seed) { return mulberry32(seed); }
