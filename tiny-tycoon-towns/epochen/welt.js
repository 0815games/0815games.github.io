// Zeichnet die Stadt: Land, Straßen, Häuser, Leute. Kennt nur den Spielstand, ändert ihn nie.
import { drawTile, fillPoly, P } from '../src/world/art.js';
import { toScreen, toTile, HW } from '../src/world/iso.js';
import { EPOCHS, lotOrder, isRoad, dist, hash } from './spiel.js';
import { drawBau } from './bauten.js';

const MAX = 8;
const SKY = [['#6fc3e3', '#3b9bcb'], ['#63b8e0', '#2f8fcf'], ['#8bbccb', '#4f8fa9'], ['#58b9e6', '#2a86c8'], ['#8fa8ea', '#5a76cf']];
const ROAD = ['#d9bd83', '#d6c39a', '#a79d92', '#7c868c', '#dfe7f2'];
const PAVE = [null, null, 'rgba(205,190,165,.75)', 'rgba(221,225,222,.85)', 'rgba(226,235,246,.9)'];
const key = (x, y) => `${x},${y}`;
const ease = (k) => 1 + 2.3 * (k - 1) ** 3 + 1.3 * (k - 1) ** 2; // leicht über das Ziel hinaus

/** Landkarte einer Stadt in einer Epoche: Gelände, Straßen und Häuser je Kachel. */
export function plan(s, epoch = s.epoch) {
  const order = lotOrder(s.seed), R = EPOCHS[epoch].radius, land = new Map(), lots = new Map();
  s.lots.forEach((l, i) => lots.set(key(order[i].x, order[i].y), { ...l, i }));
  const near = (x, y) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (lots.has(key(x + a, y + b)) || (!(x + a) && !(y + b))) return true; return false; };
  for (let y = -MAX; y <= MAX; y++) for (let x = -MAX; x <= MAX; x++) {
    const d = dist(x, y), h = hash(x, y, s.seed + 5);
    if (d > R + 0.85 + h * 0.6) continue;
    const rim = d > R - 0.15;
    const river = s.theme === 0 && x === 3, road = isRoad(x, y) && near(x, y), lot = lots.get(key(x, y));
    let t = 'meadow';
    if (!lot && !road) {
      if (rim) t = s.theme === 2 ? (h < 0.75 ? 'sand' : 'forest') : s.theme === 3 ? (h < 0.4 ? 'mountain' : h < 0.65 ? 'rock' : 'forest') : h < 0.65 ? 'forest' : 'meadow';
      else if (h < (s.theme === 1 ? 0.5 : 0.24)) t = 'forest';
      else if (h > 0.93) t = 'rock';
    }
    const water = river && !(road && y % 3 === 0);
    land.set(key(x, y), { x, y, d, t: water ? 'water' : t, road: road && !water, bridge: river && road && !water, lot: x === 3 ? null : lot });
  }
  return { land, tiles: [...land.values()].sort((a, b) => a.x + a.y - b.x - b.y || a.x - b.x), R };
}

function road(g, q, epoch, map) {
  const c = toScreen(q.x + 0.5, q.y + 0.5), f = ROAD[epoch];
  fillPoly(g, [P(c, -0.5, -0.5), P(c, 0.5, -0.5), P(c, 0.5, 0.5), P(c, -0.5, 0.5)], f);
  if (q.bridge) { for (const v of [-0.46, 0.46]) fillPoly(g, [P(c, -0.5, v, 0), P(c, 0.5, v, 0), P(c, 0.5, v, 7), P(c, -0.5, v, 7)], epoch < 2 ? '#8a5f38' : '#eef1f2'); return; }
  const isR = (x, y) => map.get(key(x, y))?.road;
  const along = isR(q.x - 1, q.y) || isR(q.x + 1, q.y), across = isR(q.x, q.y - 1) || isR(q.x, q.y + 1);
  if (epoch < 3) { g.fillStyle = 'rgba(80,60,40,.16)'; for (let i = 0; i < 5; i++) { const p = P(c, hash(q.x, q.y, i) - 0.5, hash(q.x, q.y, i + 9) - 0.5); g.beginPath(); g.ellipse(p.x, p.y, 3.2, 1.6, 0, 0, 7); g.fill(); } return; }
  if (along && across) return;
  g.strokeStyle = epoch === 3 ? '#f4ecd0' : '#5fd3cf'; g.lineWidth = epoch === 3 ? 1.6 : 2.4; g.setLineDash(epoch === 3 ? [7, 7] : []);
  const a = along ? P(c, -0.5, 0) : P(c, 0, -0.5), b = along ? P(c, 0.5, 0) : P(c, 0, 0.5);
  g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]);
}

const WEAR = [['#a9623c', '#c98250', '#8a5a34'], ['#3f6fa8', '#b8452f', '#6b8a3a'], ['#3b3f4a', '#7c4a5a', '#4d6b78'], ['#ef6f5c', '#3f9c8c', '#f6c44f'], ['#8f7be0', '#3aa6b5', '#ff9dc0']];
function walker(g, w, epoch, t) {
  const p = toScreen(w.x + 0.5 + w.ox, w.y + 0.5 + w.oy), f = WEAR[epoch][w.id % 3];
  if (epoch >= 3 && w.id % 3 === 0) { // Auto oder Schwebekapsel
    const z = epoch === 4 ? 9 + Math.sin(t * 2 + w.id) * 1.5 : 0;
    g.fillStyle = 'rgba(20,30,40,.25)'; g.beginPath(); g.ellipse(p.x, p.y + 1, 11, 5, 0, 0, 7); g.fill();
    g.fillStyle = f; g.beginPath(); g.roundRect(p.x - 11, p.y - 9 - z, 22, 9, 4.5); g.fill();
    g.fillStyle = '#d8f1f7'; g.beginPath(); g.roundRect(p.x - 6, p.y - 14 - z, 12, 7, 3.5); g.fill(); return;
  }
  const hop = Math.abs(Math.sin(t * 7 + w.id)) * 1.6;
  g.fillStyle = 'rgba(20,30,20,.22)'; g.beginPath(); g.ellipse(p.x, p.y, 4.5, 2, 0, 0, 7); g.fill();
  g.fillStyle = f; g.beginPath(); g.roundRect(p.x - 3.2, p.y - 10 - hop, 6.4, 10, 3); g.fill();
  g.fillStyle = '#f0c9a0'; g.beginPath(); g.arc(p.x, p.y - 12.5 - hop, 3.3, 0, 7); g.fill();
}

export function createWorld(canvas, reduce) {
  const g = canvas.getContext('2d');
  let W = 1, H = 1, cur = null, old = null, wave = null, town = null, walkers = [], bottom = 230;
  const cam = { zoom: 0.7, want: 0.7, x: 0, y: 0, user: 1, px: 0, py: 0 };
  const pop = new Map(); // Hausnummer -> Startzeit der Aufbau-Animation
  const bits = [];       // aufsteigende Texte und Staub
  let last = 0;

  const dust = (x, y, n, now) => { if (reduce) return; const c = toScreen(x + 0.5, y + 0.5); for (let i = 0; i < n; i++) bits.push({ x: c.x + (Math.random() - 0.5) * 50, y: c.y + (Math.random() - 0.5) * 22, r: 4 + Math.random() * 6, at: now, len: 0.7 }); };

  function setTown(s, { built = null, epochChange = false, now = performance.now() / 1000 } = {}) {
    if (epochChange) { old = { plan: cur, epoch: town.epoch }; wave = reduce ? null : now; }
    if (!town || town.seed !== s.seed) { walkers = []; pop.clear(); wave = null; }
    town = s; cur = plan(s);
    if (built !== null) { pop.set(built, now); const l = lotOrder(s.seed)[built]; dust(l.x, l.y, 12, now); }
    const roads = cur.tiles.filter((q) => q.road), want = Math.min(22, 3 + Math.floor(s.lots.length * 0.6));
    while (walkers.length < want && roads.length) { const q = roads[Math.floor(Math.random() * roads.length)]; walkers.push({ id: walkers.length, x: q.x, y: q.y, tx: q.x, ty: q.y, fx: q.x, fy: q.y, v: 0.25 + Math.random() * 0.2, ox: 0, oy: 0 }); }
  }
  function resize(panel) {
    const r = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; bottom = panel;
    canvas.width = Math.round(W * r); canvas.height = Math.round(H * r);
  }
  function step(dt) {
    for (const w of walkers) {
      const d = Math.hypot(w.tx - w.x, w.ty - w.y), m = w.v * dt * (town.epoch >= 3 && w.id % 3 === 0 ? 2.4 : 1);
      if (d <= m) {
        w.x = w.tx; w.y = w.ty;
        const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [w.x + a, w.y + b]).filter(([a, b]) => cur.land.get(key(a, b))?.road);
        const go = n.filter(([a, b]) => a !== w.fx || b !== w.fy), c = (go.length ? go : n)[Math.floor(Math.random() * (go.length || n.length))];
        w.fx = w.x; w.fy = w.y; if (c) { [w.tx, w.ty] = c; w.ox = c[1] !== w.y ? (c[1] > w.y ? -0.27 : 0.27) : 0; w.oy = c[0] !== w.x ? (c[0] > w.x ? 0.27 : -0.27) : 0; }
      } else { w.x += (w.tx - w.x) / d * m; w.y += (w.ty - w.y) / d * m; }
    }
  }
  function drawCity(c, pl, epoch, t, night, now) {
    const by = new Map();
    if (c === g) for (const w of walkers) { const k = key(Math.round(w.x), Math.round(w.y)); (by.get(k) ?? by.set(k, []).get(k)).push(w); }
    // Erst der Boden, dann alles, was steht. So deckt Gras nie ein Haus ab.
    const items = [];
    for (const base of pl.tiles) {
      let q = base, e = epoch, flip = 1;
      if (wave !== null && c === g) { const k = now - wave - base.d * 0.34; if (k < 0) { q = old.plan.land.get(key(base.x, base.y)); e = old.epoch; if (!q) continue; } else flip = Math.min(1, k / 0.55); if (k > 0 && !base.hit) { base.hit = true; if (base.lot || !base.d) dust(base.x, base.y, 7, now); } }
      const flat = q.lot || q.road || (!q.x && !q.y);
      const env = { day: 1, sideS: !pl.land.has(key(q.x, q.y + 1)), sideE: !pl.land.has(key(q.x + 1, q.y)), detail: !flat, fancy: { water: true } };
      if (q.t === 'water') { env.sideS = env.sideE = false; }
      const tall = !flat && (q.t === 'forest' || q.t === 'rock' || q.t === 'mountain');
      drawTile(c, q.x, q.y, tall ? 'meadow' : q.t, t, tall ? { ...env, detail: false } : env);
      if (q.road || (!q.x && !q.y)) road(c, q, e, pl.land);
      else if (q.lot && PAVE[e]) { const p = toScreen(q.x + 0.5, q.y + 0.5); fillPoly(c, [P(p, -0.45, -0.45), P(p, 0.45, -0.45), P(p, 0.45, 0.45), P(p, -0.45, 0.45)], PAVE[e]); }
      items.push([q, e, flip, tall ? env : null, by.get(key(base.x, base.y))]);
    }
    for (const [q, e, flip, tall, ws] of items) {
      if (tall) drawTile(c, q.x, q.y, q.t, t, { ...tall, sideS: false, sideE: false });
      const mid = !q.x && !q.y;
      if (q.lot || mid) {
        let k = flip; const at = mid ? undefined : pop.get(q.lot.i);
        if (at !== undefined && c === g) { const a = (now - at) / 0.55; if (a >= 1 || reduce) pop.delete(q.lot.i); else k = Math.min(k, Math.max(0.02, a)); }
        const p = toScreen(q.x + 0.5, q.y + 0.5), f = k < 1 ? Math.max(0.02, ease(k)) : 1;
        c.save(); if (f !== 1) { c.translate(p.x, p.y); c.scale(0.7 + 0.3 * f, f); c.translate(-p.x, -p.y); }
        drawBau(c, EPOCHS[e].id, mid ? 'center' : q.lot.k, mid ? 0 : q.lot.t, q.x, q.y, mid ? 1 : q.lot.l, t, night); c.restore();
      }
      if (ws) for (const w of ws) walker(c, w, e, t);
    }
  }
  function frame(now) {
    const dt = Math.min(0.1, now - last); last = now;
    if (!town) return;
    const t = reduce ? 1 : now, r = canvas.width / W;
    // Ein Tag dauert vier Minuten, davon gut eine Minute Abend und Nacht.
    const night = reduce ? 0 : Math.max(0, Math.min(1, (Math.sin(now / 240 * Math.PI * 2 - 0.6) - 0.55) * 4)) * 0.9;
    if (!reduce) step(dt);
    const R = cur.R + 1.2, freeH = H - bottom - 92;
    cam.want = Math.min(W / (R * 2 * Math.SQRT2 * HW * 0.94), freeH / (R * 1.35 * Math.SQRT2 * HW + 105), 1.5);
    if (wave === null || now - wave > 0.6) cam.zoom += (cam.want - cam.zoom) * (reduce ? 1 : Math.min(1, dt * 1.6));
    const z = cam.zoom * cam.user, sky = SKY[town.epoch], gr = g.createLinearGradient(0, 0, 0, H);
    g.setTransform(r, 0, 0, r, 0, 0); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 30; i++) { const w = 8 + hash(i, 3) * 18; g.fillRect((hash(i, 1) * (W + 60) + t * 4) % (W + 60) - 30, hash(i, 2) * H + Math.sin(t + i) * 2, w, 2); }
    const ox = W / 2 + cam.px, oy = 92 + freeH / 2 + 8 * z + cam.py; Object.assign(cam, { ox, oy, z });
    g.save(); g.translate(ox, oy); g.scale(z, z); drawCity(g, cur, town.epoch, t, night, now);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i], k = (now - b.at) / b.len; if (k >= 1) { bits.splice(i, 1); continue; }
      if (b.text) { g.globalAlpha = 1 - k * k; g.font = `800 ${17 / Math.max(z, 0.5)}px ui-rounded,system-ui,sans-serif`; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#5b3d16'; g.strokeText(b.text, b.x, b.y - k * 42); g.fillStyle = '#ffe48a'; g.fillText(b.text, b.x, b.y - k * 42); } 
      else { g.globalAlpha = 0.6 * (1 - k); g.fillStyle = '#fff5dd'; g.beginPath(); g.arc(b.x, b.y - k * 10, b.r * (0.6 + k), 0, 7); g.fill(); }
      g.globalAlpha = 1;
    }
    g.restore();
    if (night > 0.01) { g.fillStyle = `rgba(16,24,70,${(night * 0.36).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    if (wave !== null && now - wave > cur.R * 0.34 + 1.6) { wave = null; old = null; }
  }
  const at = (sx, sy) => { const p = toTile((sx - cam.ox) / cam.z, (sy - cam.oy) / cam.z); return [Math.floor(p.x), Math.floor(p.y)]; };
  /** Haus unter dem Finger. Hohe Häuser ragen nach oben, darum auch die Kacheln davor prüfen. */
  function hit(sx, sy) {
    for (const up of [26, 0, 52]) { const [x, y] = at(sx, sy + up * cam.z); const q = cur.land.get(key(x, y)); if (q && (q.lot || (!x && !y))) return q; }
    return null;
  }
  function tap(q, text, now = performance.now() / 1000) { const c = toScreen(q.x + 0.5, q.y + 0.5); if (q.lot && !reduce) pop.set(q.lot.i, now - 0.3); if (bits.length < 120) bits.push({ x: c.x, y: c.y - 50, text, at: now, len: 1 }); }
  function pan(dx, dy) { const m = 220 * cam.user; cam.px = Math.max(-m, Math.min(m, cam.px + dx)); cam.py = Math.max(-m, Math.min(m, cam.py + dy)); }
  function zoom(f) { cam.user = Math.max(1, Math.min(3, cam.user * f)); if (cam.user === 1) { cam.px *= 0.8; cam.py *= 0.8; } }
  return { setTown, resize, frame, hit, tap, pan, zoom };
}

/** Kleines Bild einer Karte oder einer ganzen Stadt. */
export function thumb(canvas, w, h, draw) {
  const r = Math.min(window.devicePixelRatio || 1, 2), g = canvas.getContext('2d'); canvas.width = w * r; canvas.height = h * r; g.scale(r, r); draw(g, w, h);
}
export function cardArt(g, w, h, epoch, card, level) {
  const size = card.act === 'fest' ? 0 : 1, tall = [62, 78, 86, 124, 104][epoch], z = Math.min(1, (h - 8) / (tall + 22));
  g.translate(w / 2, h - 20 * z - 2); g.scale(z, z); g.translate(0, -22);
  drawTile(g, 0, 0, 'meadow', 1, { day: 1, sideS: true, sideE: true, detail: false });
  if (size) drawBau(g, EPOCHS[epoch].id, card.k, card.t, 0, 0, Math.min(level, 3), 1, 0);
  else { const c = toScreen(0.5, 0.5); const col = ['#ef6f5c', '#f6c44f', '#5fb78f', '#8f7be0']; g.strokeStyle = '#6f4a2a'; g.lineWidth = 3; for (const s of [-30, 30]) { g.beginPath(); g.moveTo(c.x + s, c.y); g.lineTo(c.x + s, c.y - 48); g.stroke(); } for (let i = 0; i < 6; i++) { const x = c.x - 27 + i * 9.5, y = c.y - 46 + Math.sin((i + 0.5) / 6 * Math.PI) * 11; fillPoly(g, [{ x, y }, { x: x + 9, y }, { x: x + 4.5, y: y + 13 }], col[i % 4]); } }
}
export function townArt(g, w, h, s) {
  const pl = plan(s, EPOCHS.length - 1), z = Math.min(w / 660, h / 560); g.translate(w / 2, h / 2 + 22 * z + 4); g.scale(z, z);
  drawStill(g, pl);
}
function drawStill(g, pl) {
  const e = EPOCHS.length - 1;
  for (const q of pl.tiles) { drawTile(g, q.x, q.y, q.t, 1, { day: 1, sideS: !pl.land.has(key(q.x, q.y + 1)), sideE: !pl.land.has(key(q.x + 1, q.y)), detail: false, waves: false }); if (q.road) road(g, q, e, pl.land); if (q.lot || (!q.x && !q.y)) drawBau(g, EPOCHS[e].id, q.lot ? q.lot.k : 'center', q.lot?.t ?? 0, q.x, q.y, q.lot?.l ?? 1, 1, 0); }
}
