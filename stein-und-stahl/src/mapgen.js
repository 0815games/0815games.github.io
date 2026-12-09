// Kartengenerator: Gelände, Rohstoffe und Startpositionen.
// Deterministisch über einen Seed, damit Partien reproduzierbar sind.

import { MAP_SIZE, MAP_TYPES, NODE_TYPES } from './config.js';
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

/**
 * Startplätze für n Völker, gleichmäßig auf einem Kreis verteilt und mit
 * Abstand zum Rand. Rotiert je Seed, damit zwei Partien auf demselben Typ
 * nicht identisch beginnen.
 */
function startPositions(type, size, rng) {
  const n = type.players;
  const rot = rng.next() * Math.PI * 2;
  const radius = size * (n === 2 ? 0.34 : 0.33);
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    out.push({
      x: size / 2 + Math.cos(a) * radius,
      y: size / 2 + Math.sin(a) * radius,
    });
  }
  return out;
}

/**
 * Geländeform je Kartentyp. Vorher gab es nur eine Form (Wiese mit Seen);
 * jetzt unterscheiden sich die Karten in der Silhouette, nicht nur im Zufall.
 */
function shapeTerrain(tiles, size, type, rng, noise, noise2, starts) {
  const set = (x, y, t) => {
    if (x < 1 || y < 1 || x >= size - 1 || y >= size - 1) return;
    tiles[y * size + x] = t;
  };
  const get = (x, y) => (x < 0 || y < 0 || x >= size || y >= size ? TILE.rock : tiles[y * size + x]);

  if (type.id === 'tal') {
    // Ein breiter Fluss quer durch die Mitte, an beiden Rändern ins Wasser
    // laufend. Berge als Rahmen.
    for (let x = 0; x < size; x++) {
      const base = size * 0.5 + Math.sin(x / size * Math.PI * 2.2) * size * 0.075
        + Math.sin(x / size * Math.PI * 5.1) * size * 0.02;
      const w = size * 0.028 + (noise2[x] - 0.5) * size * 0.02;
      for (let y = Math.floor(base - w); y <= base + w; y++) set(x, y, TILE.water);
      // Sandufer: Erde direkt am Wasser.
      for (let d = 1; d <= 2; d++) {
        set(x, Math.floor(base - w - d), TILE.dirt);
        set(x, Math.floor(base + w + d), TILE.dirt);
      }
    }
    // Bergrand
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const edge = Math.min(x, y, size - 1 - x, size - 1 - y);
        if (edge < 2 + Math.floor(noise[y * size + x] * 4)) set(x, y, TILE.rock);
      }
    }
  } else if (type.id === 'delta') {
    // Drei Wasserarme vom Rand zur Mitte: das Land zerfällt in drei Stücke.
    const arms = 3;
    for (let a = 0; a < arms; a++) {
      const angle = (a / arms) * Math.PI * 2 + rng.next() * 0.4;
      for (let d = 0; d < size * 0.62; d++) {
        const t = d / (size * 0.62);
        const wob = Math.sin(t * 9 + a) * size * 0.02;
        const x = Math.round(size / 2 + Math.cos(angle) * d + Math.cos(angle + 1.57) * wob);
        const y = Math.round(size / 2 + Math.sin(angle) * d + Math.sin(angle + 1.57) * wob);
        const r = 1.6 + t * 2.4;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy > r * r) continue;
            set(x + dx, y + dy, TILE.water);
          }
        }
      }
    }
    // In der Mitte bleibt eine Insel mit dem besten Land.
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (get(x, y) !== TILE.water) continue;
        if (Math.hypot(x - size / 2, y - size / 2) < size * 0.11) set(x, y, TILE.grass);
      }
    }
  } else if (type.id === 'insel') {
    // Eine Bucht im Süden, Landzungen ragen von Norden hinein. Die Startplätze
    // liegen auf getrennten Halbinseln, verbunden über schmale Landengen.
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const big = Math.hypot((x - size * 0.5) / (size * 0.62), (y - size * 0.46) / (size * 0.56));
        const n = noise[y * size + x] * 0.6 + noise2[y * size + x] * 0.4;
        if (big + (n - 0.5) * 0.42 > 1) set(x, y, TILE.water);
      }
    }
    // Landzungen zu jedem Startplatz freihalten.
    for (const s of starts) {
      for (let d = 0; d < size * 0.5; d++) {
        const t = d / (size * 0.5);
        const x = Math.round(size / 2 + (s.x - size / 2) * t);
        const y = Math.round(size / 2 + (s.y - size / 2) * t);
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (dx * dx + dy * dy > 5) continue;
            if (get(x + dx, y + dy) === TILE.water) set(x + dx, y + dy, TILE.grass);
          }
        }
      }
    }
  } else {
    // Hochland: Felsrücken und Plateaus, enge Pässe dazwischen.
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const n = noise[y * size + x] * 0.7 + noise2[y * size + x] * 0.3;
        const ridge = Math.abs(Math.sin(y / size * Math.PI * 3.2 + noise2[y * size + x] * 2));
        if (n * 0.75 + ridge * 0.35 > 0.79) set(x, y, TILE.rock);
        else if (n > 0.66) set(x, y, TILE.dirt);
      }
    }
  }

  // Startzonen immer freiräumen — kein Volk startet im Wasser oder Fels.
  for (const s of starts) {
    for (let y = Math.floor(s.y - 9); y <= s.y + 9; y++) {
      for (let x = Math.floor(s.x - 9); x <= s.x + 9; x++) {
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        if (Math.hypot(x - s.x, y - s.y) <= 9) set(x, y, TILE.grass);
      }
    }
  }
}

export function createMap(seed = 1, mapTypeId = 'tal') {
  const type = MAP_TYPES[mapTypeId] || MAP_TYPES.tal;
  const size = type.size;
  const rng = new Rng(seed);
  const tiles = new Uint8Array(size * size);
  const next = () => rng.next();
  const noise = valueNoise(next, size, 11);
  const noise2 = valueNoise(next, size, 26);

  // Grundgelände: Wiesen mit Erdflächen.
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = noise[y * size + x] * 0.65 + noise2[y * size + x] * 0.35;
      tiles[y * size + x] = n > 0.66 ? TILE.dirt : TILE.grass;
    }
  }

  const starts = startPositions(type, size, rng);

  shapeTerrain(tiles, size, type, rng, noise, noise2, starts);

  // Startzonen freiräumen (auch nach den Zufallsseen).
  for (const s of starts) {
    for (let y = Math.floor(s.y - 8); y <= s.y + 8; y++) {
      for (let x = Math.floor(s.x - 8); x <= s.x + 8; x++) {
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        if (Math.hypot(x - s.x, y - s.y) <= 8) tiles[y * size + x] = TILE.grass;
      }
    }
  }

  // Verbindung zwischen allen Startzonen garantieren.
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

  // Startnahe Vorkommen für jedes Volk — gleiche Menge, gleicher Abstand.
  for (const s of starts) {
    const toward = Math.atan2(size / 2 - s.y, size / 2 - s.x);
    const dx = Math.cos(toward), dy = Math.sin(toward);
    const px = -dy, py = dx;                 // Querrichtung
    cluster('tree', s.x + px * 7 + dx * 2, s.y + py * 7 + dy * 2, 30, 4.2);
    cluster('tree', s.x - px * 6 - dx * 1, s.y - py * 6 - dy * 1, 20, 3.2);
    cluster('berry', s.x + dx * 6 - px * 3, s.y + dy * 6 - py * 3, 7, 2.2);
    cluster('gold', s.x + dx * 7 + px * 5, s.y + dy * 7 + py * 5, 4, 1.8);
    cluster('stone', s.x - dx * 6 + px * 6, s.y - dy * 6 + py * 6, 4, 1.6);
  }

  // Verstreute Vorkommen in der Mitte und an den Flanken, je Volk gespiegelt.
  const extra = [
    ['tree', 0.5, 0.5, 46, 6], ['gold', 0.5, 0.42, 5, 2.2],
    ['stone', 0.44, 0.56, 5, 2], ['tree', 0.34, 0.62, 30, 4.5],
    ['berry', 0.62, 0.38, 6, 2.4], ['gold', 0.36, 0.36, 4, 1.8],
    ['stone', 0.64, 0.64, 4, 1.8], ['tree', 0.22, 0.5, 24, 3.8],
    ['tree', 0.78, 0.5, 24, 3.8], ['gold', 0.5, 0.72, 4, 1.8],
  ];
  for (const [kind, ux, uy, count, spread] of extra) {
    const cx = ux * size, cy = uy * size;
    cluster(kind, cx, cy, count, spread);
    // Für jedes weitere Volk eine um die Mitte gedrehte Kopie.
    for (let i = 1; i < starts.length; i++) {
      const a = (i / starts.length) * Math.PI * 2;
      const ox = cx - size / 2, oy = cy - size / 2;
      cluster(kind, size / 2 + ox * Math.cos(a) - oy * Math.sin(a),
        size / 2 + ox * Math.sin(a) + oy * Math.cos(a), count, spread);
    }
  }

  // Garantieren, dass jede Basis Holz, Beeren, Gold und Stein in Reichweite hat.
  const haveNear = (kind, s, radius) => resources.some(r =>
    r.kind === kind && Math.hypot(r.x - s.x, r.y - s.y) <= radius);
  for (const s of starts) {
    const toward = Math.atan2(size / 2 - s.y, size / 2 - s.x);
    const dx = Math.cos(toward), dy = Math.sin(toward);
    const needs = [
      ['tree', 6, () => cluster('tree', s.x + dx * 4, s.y + dy * 4, 18, 2.8)],
      ['berry', 8, () => cluster('berry', s.x - dx * 3, s.y - dy * 3, 6, 2)],
      ['gold', 10, () => cluster('gold', s.x + dx * 7, s.y + dy * 7, 4, 1.6)],
      ['stone', 10, () => cluster('stone', s.x - dx * 6, s.y - dy * 6, 4, 1.6)],
    ];
    for (const [kind, radius, fn] of needs) if (!haveNear(kind, s, radius)) fn();
  }

  return {
    size, seed, tiles, resources, starts, type,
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

/**
 * Alle Startzonen über Gehwege verbinden. Vorher wurde nur ein Korridor
 * zwischen den beiden ersten Starts geschlagen — bei drei und vier Völkern
 * konnten einzelne Völker auf einer Insel festsitzen.
 */
function ensureConnected(tiles, size, starts) {
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const reach = (from) => {
    const seen = new Uint8Array(size * size);
    const queue = [Math.floor(from.y) * size + Math.floor(from.x)];
    seen[queue[0]] = 1;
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
    return seen;
  };
  for (let i = 1; i < starts.length; i++) {
    const seen = reach(starts[0]);
    const target = Math.floor(starts[i].y) * size + Math.floor(starts[i].x);
    if (seen[target]) continue;
    // Korridor schlagen, falls Wasser oder Fels die Karte teilt.
    const sx = starts[0].x, sy = starts[0].y, tx = starts[i].x, ty = starts[i].y;
    const len = Math.ceil(Math.hypot(tx - sx, ty - sy));
    for (let k = 0; k <= len; k++) {
      const t = k / len;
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
}

export function describeMap(map) {
  const counts = { wood: 0, food: 0, gold: 0, stone: 0 };
  for (const r of map.resources) {
    const key = NODE_TYPES[r.kind]?.resource;
    if (key in counts) counts[key] += r.amount;
  }
  return counts;
}

export function makeRng(seed) { return mulberry32(seed); }
