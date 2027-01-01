// Gebäude aller Epochen. Nutzt die Grundformen und die Mittelalter-Gebäude der bestehenden Grafik.
import { P, box, hipRoof, fillPoly, tree, drawBuilding } from '../src/world/art.js';
import { toScreen, hash } from '../src/world/iso.js';

const TAU = Math.PI * 2;
const dot = (g, p, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(p.x, p.y, r, 0, TAU); g.fill(); };
const oval = (g, p, rx, ry, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(p.x, p.y, rx, ry, 0, 0, TAU); g.fill(); };
const line = (g, a, b, c, w = 2) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); };

/** Kegel mit Lichtkante links und Schatten rechts. */
function cone(g, p, rx, h, a, b) {
  const ry = rx / 2, top = { x: p.x, y: p.y - h };
  for (const [f, s] of [[a, 1], [b, 0]]) {
    g.fillStyle = f; g.beginPath(); g.moveTo(top.x, top.y);
    if (s) { g.lineTo(p.x - rx, p.y); g.ellipse(p.x, p.y, rx, ry, 0, Math.PI, 0, true); } 
    else { g.lineTo(p.x + 2, p.y + ry); g.ellipse(p.x, p.y, rx, ry, 0, Math.PI / 2 - 0.1, 0, true); }
    g.closePath(); g.fill();
  }
}
/** Zylinder, Licht von links. */
function cyl(g, p, rx, h, a, b, top) {
  const ry = rx / 2, gr = g.createLinearGradient(p.x - rx, 0, p.x + rx, 0);
  gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr;
  g.beginPath(); g.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI); g.lineTo(p.x - rx, p.y - h); g.ellipse(p.x, p.y - h, rx, ry, 0, Math.PI, 0); g.closePath(); g.fill();
  oval(g, { x: p.x, y: p.y - h }, rx, ry, top);
}
function dome(g, p, rx, h, a, b) {
  const gr = g.createLinearGradient(p.x - rx, 0, p.x + rx, 0);
  gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr;
  g.beginPath(); g.ellipse(p.x, p.y, rx, rx / 2, 0, 0, Math.PI); g.ellipse(p.x, p.y, rx, h, 0, Math.PI, 0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.6;
  g.beginPath(); g.ellipse(p.x, p.y, rx * 0.72, h * 0.75, 0, Math.PI * 1.08, Math.PI * 1.4); g.stroke();
}
/** Fensterraster auf beiden sichtbaren Wänden. */
function grid(g, c, r, z0, z1, n, rows, glass, night) {
  const dz = (z1 - z0) / rows, du = (2 * r) / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const a = -r + du * (i + 0.22), b = -r + du * (i + 0.78), za = z0 + dz * (j + 0.2), zb = z0 + dz * (j + 0.8);
    const lit = night > 0.25 && hash(i, j, Math.round(c.x)) < 0.65;
    const f = lit ? '#ffdc7a' : glass;
    fillPoly(g, [P(c, r, a, za), P(c, r, b, za), P(c, r, b, zb), P(c, r, a, zb)], f);
    fillPoly(g, [P(c, a, r, za), P(c, b, r, za), P(c, b, r, zb), P(c, a, r, zb)], f);
  }
}
const quad = (g, c, r, h, z, top, left, right) => box(g, c, -r, r, -r, r, z, z + h, top, left, right);
function smoke(g, p, t, dark = 0.5) {
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.25 + i / 3) % 1;
    dot(g, { x: p.x + k * 9 + Math.sin(t + i) * 1.5, y: p.y - k * 24 }, 2.5 + k * 5, `rgba(245,245,245,${(dark * (1 - k)).toFixed(2)})`);
  }
}
function flowers(g, c, n, salt) {
  const col = ['#ffe066', '#ff8fab', '#ffffff', '#c6a6ff', '#ff9d5c'];
  for (let i = 0; i < n; i++) dot(g, P(c, (hash(i, 1, salt) - 0.5) * 0.74, (hash(i, 2, salt) - 0.5) * 0.74, 2), 2.3, col[i % 5]);
}
const grow = (l) => 1 + (l - 1) * 0.28; // Höhe je Ausbaustufe

const ART = {
  stein: {
    center(g, c, l, t) {
      for (let i = 0; i < 9; i++) dot(g, P(c, Math.cos(i * TAU / 9) * 0.25, Math.sin(i * TAU / 9) * 0.25, 1), 3.6, i % 2 ? '#8d8a84' : '#a9a69f');
      line(g, P(c, -0.14, 0.05), P(c, 0.14, -0.05, 4), '#5d3d22', 4); line(g, P(c, 0.02, 0.15), P(c, 0, -0.14, 4), '#6f4a2a', 4);
      const p = P(c, 0, 0, 3);
      for (const [w, h, f] of [[9, 26, '#f2702a'], [6, 18, '#ffb02e'], [3, 10, '#fff0a0']]) {
        const s = Math.sin(t * 7 + h) * 2; g.fillStyle = f; g.beginPath(); g.moveTo(p.x - w, p.y);
        g.quadraticCurveTo(p.x - w, p.y - h * 0.5, p.x + s, p.y - h); g.quadraticCurveTo(p.x + w, p.y - h * 0.5, p.x + w, p.y); g.quadraticCurveTo(p.x, p.y + 5, p.x - w, p.y); g.fill();
      }
      smoke(g, { x: p.x, y: p.y - 28 }, t, 0.35);
    },
    home: [(g, c, l) => {
      const p = P(c, 0, 0), h = 30 + l * 5; line(g, { x: p.x - 5, y: p.y - h - 6 }, { x: p.x + 7, y: p.y - h + 12 }, '#5d3d22'); line(g, { x: p.x + 5, y: p.y - h - 6 }, { x: p.x - 7, y: p.y - h + 12 }, '#5d3d22');
      cone(g, p, 21, h, '#dcb27c', '#b98954');
      g.fillStyle = '#5a3820'; g.beginPath(); g.moveTo(p.x - 5, p.y - 18); g.lineTo(p.x - 13, p.y + 7.5); g.lineTo(p.x - 1, p.y + 10); g.fill();
      line(g, { x: p.x + 4, y: p.y - 12 }, { x: p.x + 15, y: p.y - 8 }, '#a5482e', 2.5);
    }, (g, c, l) => {
      const p = P(c, 0, 0); cyl(g, p, 18, 13, '#c9a06b', '#93683c', '#93683c'); oval(g, { x: p.x - 7, y: p.y - 1 }, 5, 8, '#4b2f1a');
      cone(g, { x: p.x, y: p.y - 12 }, 25, 24 + l * 4, '#d9b85f', '#aa8638');
    }],
    work: [(g, c, l) => {
      for (let i = 0; i < 9; i++) { const p = P(c, ((i % 3) - 1) * 0.28, (Math.floor(i / 3) - 1) * 0.28, 4); dot(g, p, 7, i % 2 ? '#4f9440' : '#5da74b'); for (let j = 0; j < 2 + l; j++) dot(g, { x: p.x - 4 + j * 2.7, y: p.y - 3 + (j % 2) * 4 }, 1.6, '#d8345f'); }
    }, (g, c, l) => {
      for (const v of [-0.25, 0.25]) { line(g, P(c, -0.25, v), P(c, -0.25, v, 30), '#6f4a2a', 3); }
      line(g, P(c, -0.25, -0.3, 28), P(c, -0.25, 0.3, 28), '#6f4a2a', 3);
      for (let i = 0; i < 2 + Math.min(l, 2); i++) { const a = -0.22 + i * 0.13; fillPoly(g, [P(c, -0.25, a, 27), P(c, -0.25, a + 0.1, 27), P(c, -0.25, a + 0.05, 10)], i % 2 ? '#a9623c' : '#c98250'); }
      cone(g, P(c, 0.18, 0.12), 13, 20, '#d0a36c', '#a67848');
    }, (g, c, l) => {
      for (let i = 0; i < 2 + l; i++) { const p = P(c, (hash(i, 3) - 0.5) * 0.6, (hash(i, 4) - 0.5) * 0.6); oval(g, { x: p.x, y: p.y - 4 }, 9, 6.5, '#7c8083'); oval(g, { x: p.x - 2, y: p.y - 7 }, 6, 3.6, '#b4b8b9'); }
      box(g, c, 0.05, 0.35, 0.05, 0.3, 0, 8, '#b98a55', '#946a3c', '#7d5731'); fillPoly(g, [P(c, 0.1, 0.15, 9), P(c, 0.3, 0.12, 9), P(c, 0.22, 0.26, 9)], '#dfe5e6');
    }],
    joy: [(g, c, l) => {
      const n = 5 + Math.min(l, 3); const s = [...Array(n)].map((_, i) => [Math.cos(i * TAU / n) * 0.34, Math.sin(i * TAU / n) * 0.34, i]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
      for (const [u, v, i] of s) box(g, c, u - 0.06, u + 0.06, v - 0.05, v + 0.05, 0, 15 + (i % 3) * 5, '#c8cbc8', '#a3a8a5', '#858b8a'); flowers(g, c, 4, 5);
    }, (g, c, l) => {
      const col = ['#c9573a', '#e3b04b', '#4b8f8c', '#dcc7a0', '#8c4a7a'];
      for (let i = 0; i < 2 + Math.min(l, 3); i++) { box(g, c, -0.11, 0.11, -0.11, 0.11, i * 13, i * 13 + 13, col[i], col[i], '#6f4a2a'); dot(g, P(c, -0.04, 0.11, i * 13 + 7), 1.8, '#2c1c10'); dot(g, P(c, 0.07, 0.11, i * 13 + 7), 1.8, '#2c1c10'); }
      const z = (2 + Math.min(l, 3)) * 13 - 8; fillPoly(g, [P(c, -0.1, 0.1, z), P(c, -0.45, 0.45, z + 12), P(c, -0.1, 0.1, z + 8)], '#e3b04b'); fillPoly(g, [P(c, 0.1, -0.1, z), P(c, 0.45, -0.45, z + 12), P(c, 0.1, -0.1, z + 8)], '#c9573a');
    }],
  },
  mittel: {
    center: 'townHall', home: [['house', 1], ['house', 4]], work: [['farm'], ['marketSquare'], ['sawmill']],
    joy: [(g, c, l) => {
      box(g, c, -0.38, 0.38, -0.38, 0.38, 0, 3, '#7fbf57', '#d8c49a', '#c0a97b'); flowers(g, c, 12 + l * 5, 9); tree(g, P(c, -0.2, -0.2), 0.8, 0, 1);
    }, (g, c, l, t) => {
      const p = P(c, 0, 0); cyl(g, p, 16, 11, '#c9c9c2', '#8e918e', '#4b94c4');
      line(g, { x: p.x - 13, y: p.y - 9 }, { x: p.x - 13, y: p.y - 36 }, '#6f4a2a', 3); line(g, { x: p.x + 13, y: p.y - 9 }, { x: p.x + 13, y: p.y - 36 }, '#6f4a2a', 3);
      line(g, { x: p.x, y: p.y - 36 }, { x: p.x, y: p.y - 20 + Math.sin(t) * 2 }, '#7a6a50', 1.5); hipRoof(g, c, -0.24, 0.24, -0.24, 0.24, 32, 15, '#b8452f', '#d4583d'); flowers(g, c, 3 + l, 3);
    }],
  },
  dampf: {
    center(g, c, l, t, n) {
      quad(g, c, 0.4, 30, 0, '#dcae86', '#c0714c', '#a4583a'); grid(g, c, 0.38, 6, 25, 4, 1, '#cfe3ea', n); hipRoof(g, c, -0.42, 0.42, -0.42, 0.42, 30, 18, '#46606b', '#5b7a87');
      const q = P(c, 0.02, 0.02); const d = { x: q.x, y: q.y }; quad(g, d, 0.13, 50, 32, '#e5bb95', '#c97d57', '#a4583a'); hipRoof(g, d, -0.15, 0.15, -0.15, 0.15, 82, 18, '#37505b', '#4d6b78');
      for (const p of [P(d, 0.13, 0, 70), P(d, 0, 0.13, 70)]) { dot(g, p, 6, '#fff8e4'); line(g, p, { x: p.x, y: p.y - 4 }, '#333', 1.3); line(g, p, { x: p.x + Math.sin(t / 5) * 3, y: p.y - Math.cos(t / 5) * 3 }, '#333', 1.3); }
    },
    home: [(g, c, l, t, n) => {
      const h = 26 * grow(l); quad(g, c, 0.28, h, 0, '#b9694b', '#c4704f', '#9f5439'); grid(g, c, 0.25, 4, h - 2, 3, 1 + Math.ceil(l / 2), '#dbe9ee', n); hipRoof(g, c, -0.31, 0.31, -0.31, 0.31, h, 13, '#4d4a52', '#67636d');
      box(g, c, -0.2, -0.1, -0.05, 0.05, h, h + 15, '#8b4a33', '#9f5439', '#7e412b'); smoke(g, P(c, -0.15, 0, h + 16), t, 0.4);
    }, (g, c, l, t, n) => {
      const h = 32 * grow(l); for (const [u, a, b] of [[-0.17, '#e2c08f', '#c59e69'], [0.17, '#d58e78', '#b56e59']]) { box(g, c, u - 0.16, u + 0.16, -0.26, 0.26, 0, h, a, a, b); for (let j = 0; j < 1 + Math.ceil(l / 2); j++) { const z = 8 + j * 13; if (z + 9 < h) for (const o of [-0.09, 0.04]) fillPoly(g, [P(c, u + o, 0.26, z), P(c, u + o + 0.07, 0.26, z), P(c, u + o + 0.07, 0.26, z + 8), P(c, u + o, 0.26, z + 8)], n > 0.25 ? '#ffdc7a' : '#e2eef1'); } fillPoly(g, [P(c, u - 0.16, 0.26, h), P(c, u + 0.16, 0.26, h), P(c, u, 0.26, h + 15)], a); fillPoly(g, [P(c, u + 0.16, 0.26, h), P(c, u + 0.16, -0.26, h), P(c, u, -0.26, h + 15), P(c, u, 0.26, h + 15)], '#56515b'); }
    }],
    work: [(g, c, l, t, n) => {
      quad(g, c, 0.38, 24, 0, '#8d6a5a', '#b0654a', '#8f4d36'); grid(g, c, 0.36, 7, 19, 4, 1, '#dfe6d8', n);
      for (let i = 0; i < 1 + Math.min(2, l - 1); i++) { const q = P(c, -0.2 + i * 0.2, -0.15, 22), h = 38 + i * 6; cyl(g, q, 5, h, '#b9694b', '#7e412b', '#3b2a26'); smoke(g, { x: q.x, y: q.y - h - 2 }, t + i, 0.65); }
    }, ['warehouse'], (g, c, l, t, n) => {
      const h = 14 + l * 3; quad(g, c, 0.36, h, 0, '#9ecf8a', n > 0.25 ? '#ffe9a8' : '#c5e8dc', n > 0.25 ? '#f6d88a' : '#a4d1c6'); hipRoof(g, c, -0.36, 0.36, -0.36, 0.36, h, 16, '#b9e2d8', '#d9f3ec');
      for (let i = -1; i <= 1; i++) { line(g, P(c, i * 0.18, 0.36), P(c, i * 0.18, 0.36, h), '#fff', 1.5); line(g, P(c, 0.36, i * 0.18), P(c, 0.36, i * 0.18, h), '#fff', 1.5); }
      for (let i = 0; i < 4; i++) dot(g, P(c, -0.27 + i * 0.18, 0.37, 5), 4, '#5da74b');
    }],
    joy: [(g, c, l) => {
      const p = P(c, 0, 0); cyl(g, p, 23, 5, '#efe3cb', '#cdb994', '#f6edda'); for (const x of [-17, -7, 7, 17]) line(g, { x: p.x + x, y: p.y - 2 }, { x: p.x + x, y: p.y - 27 }, '#fffaf0', 2.5); cone(g, { x: p.x, y: p.y - 26 }, 25, 18, '#6fae9c', '#4b8777'); dot(g, { x: p.x, y: p.y - 45 }, 3, '#e3b04b'); flowers(g, c, l * 2, 4);
    }, (g, c, l, t) => fountain(g, c, l, t)],
  },
  heute: {
    center(g, c, l, t, n) {
      quad(g, c, 0.38, 14, 0, '#eef2f2', '#d5dde0', '#b7c2c7'); quad(g, c, 0.25, 92, 14, '#dfeef4', '#8fc4dc', '#5d9dbd'); grid(g, c, 0.23, 18, 102, 3, 9, '#b9e2f0', n); quad(g, c, 0.15, 14, 106, '#f5f8f8', '#d5dde0', '#b7c2c7'); line(g, P(c, 0, 0, 120), P(c, 0, 0, 142), '#8a979d', 2.5); dot(g, P(c, 0, 0, 142), 3, Math.sin(t * 3) > 0 ? '#ff5a4d' : '#a33a33');
    },
    home: [(g, c, l, t, n) => {
      const h = 38 * grow(l); quad(g, c, 0.3, h, 0, '#f6efe2', '#f0dcc0', '#d4b892'); grid(g, c, 0.28, 4, h - 2, 3, 2 + l, '#9fcbdc', n); for (let z = 14; z < h - 4; z += 14) box(g, c, -0.2, 0.1, 0.3, 0.37, z, z + 3, '#fff', '#e0785a', '#c35f44'); tree(g, P(c, -0.1, -0.1, h), 0.5, 0, 2); tree(g, P(c, 0.12, 0.05, h), 0.4, 0, 3);
    }, (g, c, l, t, n) => {
      const h = 58 * grow(l); quad(g, c, 0.25, h, 0, '#fbf6ec', '#ef9a77', '#cf7552'); grid(g, c, 0.23, 4, h - 4, 3, 4 + l * 2, '#d5ecf3', n); quad(g, c, 0.12, 7, h, '#e8e2d6', '#cfc7b8', '#b3ab9d');
    }],
    work: [(g, c, l, t, n) => {
      const h = 64 * grow(l); quad(g, c, 0.27, h, 0, '#e3f0f3', '#6fb5cb', '#468ca6'); grid(g, c, 0.26, 3, h - 2, 4, 5 + l * 2, '#a7dcea', n);
    }, (g, c, l, t, n) => {
      const h = 18 + l * 4; quad(g, c, 0.3, h, 0, '#e9dcc6', '#fbf3e3', '#dccdb1'); grid(g, c, 0.27, 2, 14, 2, 1, '#8ec3d3', n); for (let i = 0; i < 6; i++) { const a = -0.3 + i * 0.1; fillPoly(g, [P(c, a, 0.3, 19), P(c, a + 0.1, 0.3, 19), P(c, a + 0.1, 0.43, 13), P(c, a, 0.43, 13)], i % 2 ? '#fff' : '#3f9c8c'); } dot(g, P(c, 0, 0, h + 9), 7, '#fff'); dot(g, P(c, 0, 0, h + 9), 4.6, '#7a4a2c');
    }, (g, c, l, t) => {
      for (let i = 0; i < Math.min(3, 1 + Math.floor(l / 2)); i++) { const q = P(c, [-0.2, 0.22, 0.05][i], [-0.05, 0.1, -0.3][i]), h = 52 - i * 7; line(g, q, { x: q.x, y: q.y - h }, '#f4f7f7', 4); for (let k = 0; k < 3; k++) { const a = t * 1.3 + i + k * TAU / 3; line(g, { x: q.x, y: q.y - h }, { x: q.x + Math.cos(a) * 19, y: q.y - h + Math.sin(a) * 19 }, '#fff', 3); } dot(g, { x: q.x, y: q.y - h }, 3, '#d5dde0'); }
    }],
    joy: [(g, c, l, t) => {
      const p = P(c, 0, 0), R = 24 + l * 1.5, m = { x: p.x, y: p.y - R - 9 }; line(g, m, { x: p.x - 13, y: p.y }, '#e9edf0', 4); line(g, m, { x: p.x + 13, y: p.y + 2 }, '#c3ccd1', 4); g.strokeStyle = '#f4f7f7'; g.lineWidth = 3; g.beginPath(); g.arc(m.x, m.y, R, 0, TAU); g.stroke();
      const col = ['#ef6f5c', '#f6c44f', '#5fb78f', '#5aa7d6']; for (let i = 0; i < 8; i++) { const a = t * 0.25 + i * TAU / 8, q = { x: m.x + Math.cos(a) * R, y: m.y + Math.sin(a) * R }; line(g, m, q, 'rgba(255,255,255,.7)', 1.2); g.fillStyle = col[i % 4]; g.beginPath(); g.roundRect(q.x - 4.5, q.y, 9, 8, 3); g.fill(); }
    }, (g, c, l, t) => {
      oval(g, P(c, 0.12, 0.08, 1), 20, 9, '#5db4d8'); oval(g, P(c, 0.1, 0.06, 2), 9, 3, '#a8dff0'); tree(g, P(c, -0.3, 0), 0.95, t, 1); tree(g, P(c, -0.05, -0.32), 0.8, t, 2, true); if (l > 1) tree(g, P(c, 0.3, -0.25), 0.9, t, 4); box(g, c, -0.2, 0.05, 0.3, 0.37, 0, 5, '#c98a55', '#a66c3d', '#8a5730'); flowers(g, c, l * 3, 6);
    }],
  },
  zukunft: {
    center(g, c, l, t, n) {
      const p = P(c, 0, 0); cyl(g, p, 27, 7, '#fff', '#c7d3e4', '#eef4fb'); cyl(g, { x: p.x, y: p.y - 7 }, 9, 108, '#ffffff', '#a9bfda', '#dff'); for (const [z, r] of [[38, 20], [72, 15], [102, 11]]) { cyl(g, { x: p.x, y: p.y - z }, r, 5, '#7fe0d8', '#3aa6b5', '#c9fbf3'); }
      const q = { x: p.x, y: p.y - 130 + Math.sin(t * 1.2) * 3 }; dot(g, q, 15, 'rgba(255,225,130,.28)'); dot(g, q, 9, '#ffd966'); dot(g, { x: q.x - 3, y: q.y - 3 }, 3, '#fff6cf');
    },
    home: [(g, c, l, t, n) => {
      const p = P(c, 0, 0), r = 19 + l; cyl(g, p, r + 2, 9 + l * 3, '#ffffff', '#c3d0e2', '#dfe8f3'); dome(g, { x: p.x, y: p.y - 9 - l * 3 }, r, 22 + l * 2, n > 0.25 ? '#ffe7a0' : '#bdf1ee', n > 0.25 ? '#f1b95d' : '#68bfcd'); oval(g, { x: p.x - 8, y: p.y + 1 }, 4, 6.5, '#5a7fa6');
    }, (g, c, l, t, n) => {
      const p = P(c, 0, 0), k = 2 + l; for (let i = 0; i < k; i++) { const r = 19 - i * 1.3, y = p.y - i * 17; cyl(g, { x: p.x, y }, r - 4, 14, n > 0.25 ? '#ffe7a0' : '#ffffff', '#b4c6dc', '#e9f0f8'); cyl(g, { x: p.x, y: y - 13 }, r, 4, '#ffffff', '#cbd8e8', '#77c46a'); for (let j = 0; j < 4; j++) dot(g, { x: p.x + Math.cos(j * 1.05) * r * 0.85, y: y - 16 + Math.sin(j * 1.05) * r * 0.42 }, 4, j % 2 ? '#4f9f48' : '#66b85a'); }
    }],
    work: [(g, c, l, t) => {
      for (const [u, v] of [[-0.22, -0.2], [0.2, -0.2], [-0.22, 0.2], [0.2, 0.2]].slice(0, 1 + Math.min(3, l))) { line(g, P(c, u, v), P(c, u, v, 10), '#dfe8f0', 3); fillPoly(g, [P(c, u - 0.18, v - 0.15, 17), P(c, u + 0.18, v - 0.15, 17), P(c, u + 0.18, v + 0.15, 7), P(c, u - 0.18, v + 0.15, 7)], '#2f6fb8'); line(g, P(c, u, v - 0.15, 17), P(c, u, v + 0.15, 7), '#9fd3f5', 1.3); line(g, P(c, u - 0.18, v, 12), P(c, u + 0.18, v, 12), '#9fd3f5', 1.3); }
    }, (g, c, l, t) => {
      const p = P(c, 0, 0); cyl(g, p, 13, 20 + l * 6, '#fff', '#a9bfda', '#e9f0f8'); const q = { x: p.x, y: p.y - 38 - l * 6 }; g.lineWidth = 5; g.strokeStyle = '#8f7be0'; g.beginPath(); g.ellipse(q.x, q.y, 27, 10, Math.sin(t * 0.6) * 0.15, 0, TAU); g.stroke(); g.lineWidth = 1.5; g.strokeStyle = '#e3dcff'; g.stroke(); dot(g, q, 7, '#7fe0d8'); dot(g, { x: q.x - 2, y: q.y - 2 }, 2.5, '#fff');
    }, (g, c, l, t, n) => {
      const h = 15; for (let i = 0; i < 2 + l; i++) { quad(g, c, 0.3 - i * 0.012, h, i * h, '#78c26a', '#f4f8fa', '#c9d5e0'); for (let j = 0; j < 4; j++) { dot(g, P(c, -0.22 + j * 0.15, 0.3, i * h + 8), 3.6, j % 2 ? '#58ad4e' : '#e2645b'); dot(g, P(c, 0.3, -0.22 + j * 0.15, i * h + 8), 3.6, j % 2 ? '#e9b949' : '#479444'); } }
    }],
    joy: [(g, c, l, t) => {
      const b = Math.sin(t) * 3, d = { x: c.x, y: c.y - 30 - b }; oval(g, c, 20, 9, 'rgba(20,40,60,.2)'); g.fillStyle = '#8a6a4c'; g.beginPath(); g.moveTo(d.x - 24, d.y); g.quadraticCurveTo(d.x - 8, d.y + 24, d.x, d.y + 26); g.quadraticCurveTo(d.x + 10, d.y + 20, d.x + 24, d.y); g.fill(); oval(g, d, 25, 11, '#86cc68'); tree(g, { x: d.x - 8, y: d.y }, 0.8, t, 1); if (l > 1) tree(g, { x: d.x + 9, y: d.y + 2 }, 0.65, t, 3); dot(g, { x: d.x + 2, y: d.y + 5 }, 2.4, '#ff8fab'); dot(g, { x: d.x + 15, y: d.y + 1 }, 2.4, '#ffe066');
    }, (g, c, l, t) => {
      const p = P(c, 0, 0); g.strokeStyle = '#eaf2fa'; g.lineWidth = 5; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - 30); g.stroke(); const col = ['#7fe0d8', '#ffb3d1', '#b9a6ff', '#ffe28a']; for (let i = 0; i < 7 + l * 2; i++) { const a = i * 2.4, r = 5 + i * 2, q = { x: p.x + Math.cos(a) * r, y: p.y - 42 + Math.sin(a) * r * 0.75 }; line(g, { x: p.x, y: p.y - 28 }, q, 'rgba(234,242,250,.7)', 1.4); dot(g, q, 5.5 + Math.sin(t * 2 + i) * 0.8, col[i % 4]); }
    }],
  },
};

function fountain(g, c, l, t) {
  const p = P(c, 0, 0); cyl(g, p, 24, 7, '#efe9dc', '#bfb6a3', '#5fb4d8'); cyl(g, { x: p.x, y: p.y - 6 }, 5, 15, '#f6f0e4', '#c9c0ad', '#f6f0e4'); cyl(g, { x: p.x, y: p.y - 20 }, 12, 3, '#f6f0e4', '#c9c0ad', '#79c4e2');
  g.strokeStyle = 'rgba(225,246,255,.9)'; g.lineWidth = 1.8; for (let i = 0; i < 5; i++) { const x = (i - 2) * 6.5; g.beginPath(); g.moveTo(p.x, p.y - 24); g.quadraticCurveTo(p.x + x * 0.6, p.y - 40 - Math.sin(t * 3 + i) * 2, p.x + x * 1.25, p.y - 7); g.stroke(); }
  flowers(g, c, l, 8);
}

/** Zeichnet ein Gebäude auf Kachel (x, y). kind: home, work, joy oder center. */
export function drawBau(g, epochId, kind, type, x, y, level, t, night) {
  const set = ART[epochId][kind];
  const a = kind === 'center' ? set : set[type];
  const c = toScreen(x + 0.5, y + 0.5);
  if (kind !== 'joy') { g.fillStyle = 'rgba(25,40,25,.16)'; g.beginPath(); g.ellipse(c.x + 7, c.y + 3, 33, 16, 0, 0, TAU); g.fill(); }
  if (typeof a === 'function') return a(g, c, level, t, night);
  const [id, stage = 1] = Array.isArray(a) ? a : [a];
  g.save(); g.translate(c.x, c.y); const s = 1 + (level - 1) * 0.07; g.scale(s, s); g.translate(-c.x, -c.y);
  // Stufe 0: die alten goldenen Stufenpunkte entfallen.
  drawBuilding(g, id, x, y, 0, t, { night, day: 1 - night, stage, fancy: {} });
  g.restore();
}
