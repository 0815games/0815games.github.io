import { writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';
import { GLYPH_TABLE, GAME_TITLE, measureWord } from '../src/logo.js';
export const CAP = 90;            // Versalhöhe in Punkten
export const PAD = 18;
const SS = 3;              // Überabtastung für glatte Kanten

/**
 * Wortmarke in ein Raster aus 0/1 umrechnen (Breite, Höhe, Maske).
 * Wird auch von den Tests benutzt: so lässt sich prüfen, ob das D ein Loch
 * hat oder das M ein Tal — genau die Fehler, die auf den Fotos standen.
 */
export function rasterize(text = GAME_TITLE, cap = CAP) {
const W = Math.ceil(measureWord(text, cap, 0.18) + PAD * 2);
const H = Math.ceil(cap * 1.45 + PAD * 2);
const w = W * SS, h = H * SS;
const mask = new Uint8Array(w * h);
/** Fläche an einem Punkt (in Punkten) ist gefüllt? */
const at = (x, y) => mask[Math.min(h - 1, Math.max(0, Math.round(y * SS))) * w + Math.min(w - 1, Math.max(0, Math.round(x * SS)))] === 1;

const fillRect = (x0, y0, x1, y1) => {
  const ax = Math.max(0, Math.round(x0 * SS)), bx = Math.min(w, Math.round(x1 * SS));
  const ay = Math.max(0, Math.round(y0 * SS)), by = Math.min(h, Math.round(y1 * SS));
  for (let y = ay; y < by; y++) for (let x = ax; x < bx; x++) mask[y * w + x] = 1;
};
/** Gerade Kante zwischen zwei Punkten (Kreuzprodukt-Test, beide Richtungen). */
const fillEdge = (x0, y0, x1, y1, thick = 0.75) => {
  const ax = Math.round(x0 * SS), ay = Math.round(y0 * SS);
  const bx = Math.round(x1 * SS), by = Math.round(y1 * SS);
  const minX = Math.min(ax, bx), maxX = Math.max(ax, bx);
  const minY = Math.min(ay, by), maxY = Math.max(ay, by);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      // Abstand zur Geraden in Rastereinheiten; halbe Pixelbreite genügt.
      const dx = bx - ax || 1e-6, dy = by - ay;
      const t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
      if (t < -0.02 || t > 1.02) continue;
      const px = ax + t * dx, py = ay + t * dy;
      if (Math.hypot(x - px, y - py) <= thick) mask[y * w + x] = 1;
    }
  }
};
const fillEllipse = (cx, cy, rx, ry) => {
  for (let y = Math.max(0, Math.floor((cy - ry) * SS)); y < Math.min(h, Math.ceil((cy + ry) * SS)); y++) {
    for (let x = Math.max(0, Math.floor((cx - rx) * SS)); x < Math.min(w, Math.ceil((cx + rx) * SS)); x++) {
      const u = (x / SS - cx) / rx, v = (y / SS - cy) / ry;
      if (u * u + v * v <= 1) mask[y * w + x] = 1;
    }
  }
};
/** Vieleck per Scanline (even-odd) füllen. */
const fillPoly = (pts) => {
  const p = pts.map(([x, y]) => [x * SS, y * SS]);
  let minY = Infinity, maxY = -Infinity;
  for (const [, y] of p) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  for (let y = Math.max(0, Math.floor(minY)); y <= Math.min(h - 1, Math.ceil(maxY)); y++) {
    const xs = [];
    for (let i = 0; i < p.length; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length];
      if (y0 <= y && y1 > y) xs.push([x0 + (y - y0) / (y1 - y0) * (x1 - x0), 1]);
      else if (y1 <= y && y0 > y) xs.push([x0 + (y - y0) / (y1 - y0) * (x1 - x0), -1]);
    }
    // Nonzero-Regel wie bei ctx.fill(): überlappende Flächen bleiben gefüllt.
    const sorted = xs.sort((a, b) => a[0] - b[0]);
    let wind = 0;
    for (let i = 0; i + 1 < sorted.length; i++) {
      wind += sorted[i][1];
      if (wind === 0) continue;
      const ax = Math.max(0, Math.round(sorted[i][0])), bx = Math.min(w, Math.round(sorted[i + 1][0]));
      for (let x = ax; x < bx; x++) mask[y * w + x] = 1;
    }
  }
};
const clearEllipse = (cx, cy, rx, ry) => {
  for (let y = Math.max(0, Math.floor((cy - ry) * SS)); y < Math.min(h, Math.ceil((cy + ry) * SS)); y++) {
    for (let x = Math.max(0, Math.floor((cx - rx) * SS)); x < Math.min(w, Math.ceil((cx + rx) * SS)); x++) {
      const u = (x / SS - cx) / rx, v = (y / SS - cy) / ry;
      if (u * u + v * v <= 1) mask[y * w + x] = 0;
    }
  }
};

function emit(g, ox, oy) {
  const sx = (v) => ox + v * cap, sy = (v) => oy + v * cap;
  for (const [x, y, rw, rh] of g.rects || []) fillRect(sx(x), sy(y), sx(x + rw), sy(y + rh));
  for (const poly of g.polys || []) fillPoly(poly.map(([x, y]) => [sx(x), sy(y)]));
  for (const [cx, cy, rx, ry, irx, iry] of g.rings || []) {
    fillEllipse(sx(cx), sy(cy), rx * cap, ry * cap);
    clearEllipse(sx(cx), sy(cy), irx * cap, iry * cap);
  }
  for (const cmds of g.paths || []) {
    // Pfade werden als Kantenzug mit Stärke 0.215 gefüllt (wie in drawWord).
    const pts = [];
    for (const [op, ...a] of cmds) {
      if (op === 'm' || op === 'l') pts.push([sx(a[0]), sy(a[1])]);
      else if (op === 'q') {
        const [c0, c1] = pts.slice(-1)[0];
        for (let i = 1; i <= 12; i++) {
          const t = i / 12, u = 1 - t;
          pts.push([u * u * c0 + 2 * u * t * sx(a[0]) + t * t * sx(a[2]),
            u * u * c1 + 2 * u * t * sy(a[1]) + t * t * sy(a[3])]);
        }
      }
    }
    const th = cap * 0.215 / 2;  // STROKE halbe Breite
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      fillEdge(x0, y0, x1, y1, th * SS);
      fillEllipse(x0, y0, th, th);
      fillEllipse(x1, y1, th, th);
    }
  }
}

let x = PAD;
for (const ch of text) {
  if (ch === ' ') { x += cap * 0.36; continue; }
  const g = GLYPH_TABLE[ch];
  if (!g) { console.error(`keine Form für „${ch}"`); x += cap * 0.44; continue; }
  emit(g, x, PAD);
  x += g.w * cap + cap * 0.18;
}

return { W, H, w, h, mask, at, SS, cap, text };
}

// ---------------------------------------------------------------- CLI
// Wird das Werkzeug direkt aufgerufen, entsteht ein PNG-Prüfblatt.
if (process.argv[1] && process.argv[1].endsWith('glyph-preview.mjs')) {
  const text = process.argv[3] || GAME_TITLE;
  const { W, H, w, mask } = rasterize(text);
// ---------------------------------------------------------------- PNG schreiben
const rgb = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    let k = 0;
    for (let dy = 0; dy < SS; dy++) for (let dx = 0; dx < SS; dx++) k += mask[(y * SS + dy) * w + (x * SS + dx)];
    const a = k / (SS * SS);
    const i = (y * W + x) * 3;
    rgb[i] = Math.round(27 + a * (232 - 27));
    rgb[i + 1] = Math.round(18 + a * (196 - 18));
    rgb[i + 2] = Math.round(8 + a * (119 - 8));
  }
}
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
  raw[y * (W * 3 + 1)] = 0;
  rgb.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3);
}
const outW = W, outH = H;
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const sum = Buffer.alloc(4); sum.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, sum]);
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(outW, 0); ihdr.writeUInt32BE(outH, 4);
ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);
await writeFile(process.argv[2] || 'glyphen.png', png);
console.log(`${process.argv[2] || 'glyphen.png'}: ${outW}×${outH}`);
}
