// Prozedurale Grafik für Stein & Stahl (Neufassung).
//
// Zeicheneinheit: 64 Einheiten = 1 Kachel. Alles wird in dieser Einheit
// aufgebaut und beim Zeichnen mit (TILE / 64) skaliert. Dadurch füllen
// Gebäude ihr Baufeld und Einheiten sind etwa eine Kachel hoch.
//
// Perspektive: leichte Draufsicht von vorn oben (3/4). Dächer werden als
// Trapeze mit sichtbarer Dachfläche gezeichnet, Wände stehen senkrecht,
// Licht kommt von links oben. Weiche Bodenschatten erzeugen Tiefe.

import { BUILDINGS } from './config.js';

const DARK = 'rgba(14, 18, 10, .5)';
const LIGHT_DIR = -1; // Licht von links

export function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  return canvas;
}

// ---------------------------------------------------------------- Farbwerkzeug

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amount >= 0) {
    r += (255 - r) * amount; g += (255 - g) * amount; b += (255 - b) * amount;
  } else {
    r *= 1 + amount; g *= 1 + amount; b *= 1 + amount;
  }
  return `rgb(${r | 0}, ${g | 0}, ${b | 0})`;
}

export function withAlpha(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// Mischt zwei Hexfarben (t = 0 → a, t = 1 → b).
function mix(a, b, t) {
  const na = parseInt(a.slice(1), 16), nb = parseInt(b.slice(1), 16);
  const ar = (na >> 16) & 255, ag = (na >> 8) & 255, ab = na & 255;
  const br = (nb >> 16) & 255, bg = (nb >> 8) & 255, bb = nb & 255;
  const r = Math.round(ar + (br - ar) * t), g = Math.round(ag + (bg - ag) * t), bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function softShadow(ctx, cx, cy, rx, ry, alpha = 0.34) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, Math.max(0.05, ry / rx));
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(10, 14, 8, ${alpha})`);
  g.addColorStop(0.55, `rgba(10, 14, 8, ${alpha * 0.55})`);
  g.addColorStop(1, 'rgba(10, 14, 8, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Seitlicher Lichteinfall: hellt die linke, dunkelt die rechte Seite ab.
function directionalLight(ctx, x, y, w, h, strength = 0.2) {
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, `rgba(255, 246, 214, ${strength})`);
  g.addColorStop(0.45, 'rgba(255, 246, 214, 0)');
  g.addColorStop(0.62, 'rgba(24, 20, 12, 0)');
  g.addColorStop(1, `rgba(24, 20, 12, ${strength * 1.15})`);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- Gelände

export function createGroundTiles(ts) {
  const out = [];
  for (let i = 0; i < 4; i++) out.push(drawGroundTile(ts, i));
  return out;
}

function drawGroundTile(ts, variant) {
  const canvas = makeCanvas(ts, ts);
  const ctx = canvas.getContext('2d');
  const r = mulberry(9001 + variant * 613);
  // Flache Grundfarbe: die großflächige Variation kommt aus einer einzigen
  // weichen "Makro"-Textur über die ganze Karte (siehe renderer), damit im
  // Verbund keine Kachelkanten sichtbar werden.
  ctx.fillStyle = '#6f8c46';
  ctx.fillRect(0, 0, ts, ts);

  // Feine Sprenkel (nahtlos, weil zufällig verteilt)
  for (let i = 0; i < 26; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * (0.02 + r() * 0.05);
    ctx.fillStyle = r() > 0.5 ? 'rgba(132, 158, 84, .18)' : 'rgba(88, 112, 54, .16)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gras in kleinen Büscheln; an den Rändern umgebrochen zeichnen.
  const clumps = 16 + variant * 2;
  for (let i = 0; i < clumps; i++) {
    const cx = r() * ts, cy = r() * ts;
    const light = r() > 0.55;
    // Kräftigere, wärmere Töne: der Boden soll nach Wiese aussehen, nicht
    // nach flächigem Grün.
    const color = light
      ? `rgba(${140 + r() * 26 | 0}, ${172 + r() * 22 | 0}, ${78 + r() * 20 | 0}, .55)`
      : `rgba(${52 + r() * 16 | 0}, ${82 + r() * 16 | 0}, ${34 + r() * 12 | 0}, .45)`;
    for (const ox of [0, -ts, ts]) {
      for (const oy of [0, -ts, ts]) {
        const x = cx + ox, y = cy + oy;
        if (x < -ts * 0.2 || x > ts * 1.2 || y < -ts * 0.2 || y > ts * 1.2) continue;
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, ts * 0.009);
        ctx.lineCap = 'round';
        for (let b = 0; b < 3; b++) {
          const bx = x + (b - 1) * ts * 0.022;
          const h = ts * (0.022 + r() * 0.026);
          const lean = (b - 1) * ts * 0.012 + (r() - 0.5) * ts * 0.012;
          ctx.beginPath();
          ctx.moveTo(bx, y);
          ctx.quadraticCurveTo(bx + lean * 0.4, y - h * 0.6, bx + lean, y - h);
          ctx.stroke();
        }
      }
    }
  }

  // Feiner Kies/Blütenstaub
  for (let i = 0; i < 5; i++) {
    const x = r() * ts, y = r() * ts;
    ctx.fillStyle = 'rgba(246, 240, 200, .35)';
    ctx.beginPath();
    ctx.arc(x, y, ts * 0.006, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas;
}

// Großflächige, weiche Farbvariation über die gesamte Karte. Wird als eine
// Textur erzeugt und beim Backen der Chunks passend zugeschnitten, damit
// zwischen den Chunks kein Sprung entsteht.
export function createMacroCanvas(size, cell = 4) {
  const px = Math.max(8, Math.round(size * cell));
  const canvas = makeCanvas(px, px);
  const ctx = canvas.getContext('2d');
  const r = mulberry(4242);
  ctx.clearRect(0, 0, px, px);
  for (let i = 0; i < Math.max(60, size * 3); i++) {
    const x = r() * px, y = r() * px, rad = px * (0.05 + r() * 0.1);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const warm = r() > 0.45;
    g.addColorStop(0, warm ? 'rgba(168, 190, 104, .5)' : 'rgba(74, 100, 46, .5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas;
}

export function drawDirtTile(ctx, ts, seed = 5) {
  const r = mulberry(seed);
  // Flache Basis: die Flächenvariation kommt aus der Makro-Textur, damit
  // aneinandergrenzende Erdkacheln keine sichtbaren Kanten zeigen.
  ctx.fillStyle = '#8d7048';
  ctx.fillRect(0, 0, ts, ts);

  // Erdsprenkel / feuchte Flecken
  for (let i = 0; i < 26; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * (0.02 + r() * 0.06);
    ctx.fillStyle = r() > 0.5 ? 'rgba(168, 138, 94, .22)' : 'rgba(104, 82, 50, .2)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  // Rillen / Spuren
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(100, 78, 48, ${0.16 + r() * 0.12})`;
    ctx.lineWidth = Math.max(1, ts * (0.008 + r() * 0.01));
    ctx.lineCap = 'round';
    const y = r() * ts;
    ctx.beginPath();
    ctx.moveTo(-ts * 0.05, y);
    ctx.bezierCurveTo(ts * 0.35, y - ts * 0.05, ts * 0.65, y + ts * 0.05, ts * 1.05, y);
    ctx.stroke();
  }
  // Kiesel
  for (let i = 0; i < 7; i++) {
    const x = r() * ts, y = r() * ts, sc = ts * (0.01 + r() * 0.012);
    ctx.fillStyle = 'rgba(74, 60, 40, .3)';
    ellipse(ctx, x, y + sc * 0.5, sc, sc * 0.6);
    ctx.fillStyle = 'rgba(206, 196, 176, .5)';
    ellipse(ctx, x, y, sc, sc * 0.66);
  }
}

export function drawWaterTile(ctx, ts, seed = 9) {
  const r = mulberry(seed);
  ctx.fillStyle = '#2d5f79';
  ctx.fillRect(0, 0, ts, ts);
  // Tiefere Stellen
  for (let i = 0; i < 8; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * (0.08 + r() * 0.2);
    ctx.fillStyle = r() > 0.5 ? 'rgba(64, 118, 142, .22)' : 'rgba(34, 76, 96, .22)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  // Wellenlinien
  for (let i = 0; i < 4; i++) {
    const y = r() * ts;
    ctx.strokeStyle = `rgba(196, 232, 244, ${0.08 + r() * 0.1})`;
    ctx.lineWidth = Math.max(1, ts * 0.012);
    ctx.beginPath();
    ctx.moveTo(-ts * 0.05, y);
    ctx.bezierCurveTo(ts * 0.3, y - ts * 0.04, ts * 0.7, y + ts * 0.04, ts * 1.05, y);
    ctx.stroke();
  }
}

// Felsfläche: steiniger Boden mit Platten, Rissen und Moos. Ein einzelnes
// Felsgebiet soll wie eine zusammenhängende Felsader wirken, nicht wie ein
// Raster aus Einzelblöcken.
export function drawRockTile(ctx, ts, seed = 3) {
  const r = mulberry(seed);
  // Grundfläche: steiniger Lehmboden
  const base = ctx.createLinearGradient(0, 0, ts, ts);
  base.addColorStop(0, '#837c6f');
  base.addColorStop(0.5, '#77716a');
  base.addColorStop(1, '#6b655d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, ts, ts);

  // Geröllsprenkel
  for (let i = 0; i < 22; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * (0.02 + r() * 0.05);
    ctx.fillStyle = r() > 0.5 ? 'rgba(190, 186, 176, .35)' : 'rgba(64, 60, 54, .3)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Platten / gebrochenes Gestein
  const plates = 2 + Math.floor(r() * 3);
  for (let i = 0; i < plates; i++) {
    const cx = ts * (0.2 + r() * 0.6);
    const cy = ts * (0.3 + r() * 0.5);
    const w = ts * (0.24 + r() * 0.26);
    const h = w * (0.5 + r() * 0.35);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((r() - 0.5) * 0.9);
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, '#a9a396');
    g.addColorStop(0.55, '#8e887f');
    g.addColorStop(1, '#67625a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w / 2, h * 0.1);
    ctx.lineTo(-w * 0.28, -h / 2);
    ctx.lineTo(w * 0.22, -h * 0.42);
    ctx.lineTo(w / 2, h * 0.08);
    ctx.lineTo(w * 0.16, h / 2);
    ctx.lineTo(-w * 0.3, h * 0.44);
    ctx.closePath();
    ctx.fill();
    // Kante
    ctx.strokeStyle = 'rgba(52, 48, 42, .35)';
    ctx.lineWidth = Math.max(0.8, ts * 0.012);
    ctx.stroke();
    // Lichtkante oben links
    ctx.strokeStyle = 'rgba(236, 232, 218, .4)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.28, -h / 2);
    ctx.lineTo(w * 0.22, -h * 0.42);
    ctx.stroke();
    ctx.restore();
  }

  // Risse
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = 'rgba(58, 54, 48, .3)';
    ctx.lineWidth = Math.max(0.8, ts * 0.01);
    ctx.beginPath();
    const x0 = r() * ts, y0 = r() * ts;
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + (r() - 0.5) * ts * 0.3, y0 + ts * 0.2);
    ctx.lineTo(x0 + (r() - 0.5) * ts * 0.4, y0 + ts * 0.4);
    ctx.stroke();
  }

  // Gras, das zwischen den Platten durchwächst
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(${96 + r() * 22 | 0}, ${132 + r() * 20 | 0}, ${64 + r() * 14 | 0}, .55)`;
    ctx.lineWidth = Math.max(1, ts * 0.012);
    ctx.lineCap = 'round';
    const gx = r() * ts, gy = r() * ts;
    for (let b = 0; b < 3; b++) {
      ctx.beginPath();
      ctx.moveTo(gx + b * 3, gy);
      ctx.lineTo(gx + b * 3 + (r() - 0.5) * 4, gy - ts * (0.03 + r() * 0.03));
      ctx.stroke();
    }
  }

  // Moos in Ritzen
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(${96 + r() * 20 | 0}, ${126 + r() * 20 | 0}, ${60 + r() * 16 | 0}, .4)`;
    ctx.beginPath();
    ctx.arc(r() * ts, r() * ts, ts * (0.015 + r() * 0.025), 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------------------------------------------------------------- Rohstoffe

export function drawResource(ctx, kind, variant, ts, alpha = 1) {
  const s = ts;
  ctx.save();
  ctx.globalAlpha = alpha;
  if (kind === 'tree') drawTree(ctx, s, variant);
  else if (kind === 'berry') drawBerryBush(ctx, s, variant);
  else if (kind === 'gold') drawGoldVein(ctx, s, variant);
  else if (kind === 'stone') drawStonePile(ctx, s, variant);
  ctx.restore();
}

function drawTree(ctx, s, variant) {
  const type = variant % 3;
  softShadow(ctx, s * 0.5, s * 0.82, s * 0.42, s * 0.17, 0.42);
  const sway = Math.sin(variant * 1.7) * 0.02;
  ctx.save();
  ctx.translate(s * 0.5, s * 0.8);
  ctx.rotate(sway);

  if (type === 0) {
    // Nadelbaum: drei gestapelte Nadelringe
    ctx.fillStyle = '#4a3423';
    ctx.fillRect(-s * 0.035, -s * 0.5, s * 0.07, s * 0.5);
    ctx.fillStyle = 'rgba(30, 22, 14, .3)';
    ctx.fillRect(0, -s * 0.5, s * 0.035, s * 0.5);
    for (let i = 0; i < 4; i++) {
      const y = -s * (0.38 + i * 0.24);
      const w = s * (0.72 - i * 0.14);
      const h = s * 0.34;
      const g = ctx.createLinearGradient(-w / 2, y - h, w / 2, y);
      g.addColorStop(0, '#4d7f3c');
      g.addColorStop(0.45, '#34632c');
      g.addColorStop(1, '#204a22');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, y - h);
      ctx.bezierCurveTo(w * 0.2, y - h * 0.4, w * 0.44, y - h * 0.1, w * 0.5, y + s * 0.02);
      ctx.quadraticCurveTo(0, y + s * 0.06, -w * 0.5, y + s * 0.02);
      ctx.bezierCurveTo(-w * 0.42, y - h * 0.12, -w * 0.2, y - h * 0.42, 0, y - h);
      ctx.closePath();
      ctx.fill();
      // Nadelstriche
      ctx.strokeStyle = 'rgba(148, 190, 106, .35)';
      ctx.lineWidth = Math.max(0.6, s * 0.008);
      for (let n = 0; n < 5; n++) {
        const nx = -w * 0.34 + n * w * 0.17;
        ctx.beginPath();
        ctx.moveTo(nx, y - h * 0.1);
        ctx.lineTo(nx + (nx > 0 ? 1 : -1) * s * 0.03, y - h * (0.5 + (n % 2) * 0.2));
        ctx.stroke();
      }
    }
  } else if (type === 1) {
    // Laubbaum: runde Krone aus mehreren Blattballen
    ctx.fillStyle = '#5b4128';
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, 0);
    ctx.lineTo(-s * 0.03, -s * 0.46);
    ctx.lineTo(s * 0.03, -s * 0.46);
    ctx.lineTo(s * 0.06, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 30, 20, .4)';
    ctx.lineWidth = Math.max(0.8, s * 0.008);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.3);
    ctx.lineTo(-s * 0.12, -s * 0.5);
    ctx.moveTo(0, -s * 0.34);
    ctx.lineTo(s * 0.12, -s * 0.56);
    ctx.stroke();
    const blobs = [
      [0, -0.72, 0.3, '#3d6b34'], [-0.19, -0.62, 0.22, '#356030'],
      [0.19, -0.62, 0.22, '#33602e'], [-0.1, -0.85, 0.2, '#4d7f3c'],
      [0.13, -0.83, 0.18, '#487a38'], [0, -0.62, 0.24, '#41763a'],
    ];
    for (const [bx, by, br, col] of blobs) {
      const g = ctx.createRadialGradient(bx * s - s * 0.05, by * s - s * 0.06, 0, bx * s, by * s, br * s);
      g.addColorStop(0, shade(col, 0.22));
      g.addColorStop(0.65, col);
      g.addColorStop(1, shade(col, -0.3));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx * s, by * s, br * s, 0, Math.PI * 2);
      ctx.fill();
    }
    // Blattsprenkel
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4, rad = s * (0.1 + (i % 4) * 0.05);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(168, 208, 118, .5)' : 'rgba(36, 66, 32, .45)';
      ellipse(ctx, Math.cos(a) * rad - s * 0.03, -s * 0.72 + Math.sin(a) * rad * 0.7, s * 0.016, s * 0.011);
    }
  } else {
    // Birke: heller Stamm, luftige Krone
    const trunk = ctx.createLinearGradient(-s * 0.04, 0, s * 0.04, 0);
    trunk.addColorStop(0, '#e2ddcd');
    trunk.addColorStop(0.6, '#cfc9b6');
    trunk.addColorStop(1, '#a8a292');
    ctx.fillStyle = trunk;
    ctx.fillRect(-s * 0.035, -s * 0.6, s * 0.07, s * 0.6);
    ctx.fillStyle = 'rgba(60, 54, 44, .6)';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(-s * 0.035, -s * (0.14 + i * 0.13), s * (0.04 + (i % 2) * 0.02), s * 0.012);
    }
    for (let i = 0; i < 5; i++) {
      const bx = Math.cos(i * 2.3) * s * 0.16, by = -s * (0.68 + Math.sin(i * 1.9) * 0.12);
      const g = ctx.createRadialGradient(bx - s * 0.04, by - s * 0.04, 0, bx, by, s * 0.22);
      g.addColorStop(0, '#9fc46b');
      g.addColorStop(0.6, '#7dab55');
      g.addColorStop(1, '#4f7d3c');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, s * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawBerryBush(ctx, s, variant) {
  softShadow(ctx, s * 0.5, s * 0.8, s * 0.34, s * 0.13, 0.36);
  const blobs = [[0.5, 0.62, 0.24], [0.34, 0.7, 0.17], [0.66, 0.7, 0.17], [0.5, 0.52, 0.16]];
  for (const [bx, by, br] of blobs) {
    const g = ctx.createRadialGradient(s * (bx - 0.05), s * (by - 0.06), 0, s * bx, s * by, s * br);
    g.addColorStop(0, '#5c9047');
    g.addColorStop(0.6, '#437738');
    g.addColorStop(1, '#2c532a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(s * bx, s * by, s * br, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 8; i++) {
    const a = i * 2.1 + variant, rad = s * (0.1 + (i % 3) * 0.05);
    const x = s * 0.5 + Math.cos(a) * rad, y = s * 0.63 + Math.sin(a) * rad * 0.75;
    ctx.fillStyle = '#c33b53';
    ctx.beginPath();
    ctx.arc(x, y, s * 0.026, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 176, 186, .75)';
    ctx.beginPath();
    ctx.arc(x - s * 0.008, y - s * 0.008, s * 0.009, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGoldVein(ctx, s, variant) {
  softShadow(ctx, s * 0.5, s * 0.82, s * 0.42, s * 0.16, 0.38);
  const rock = ctx.createLinearGradient(0, s * 0.3, 0, s * 0.85);
  rock.addColorStop(0, '#8b857a');
  rock.addColorStop(0.6, '#6f6a61');
  rock.addColorStop(1, '#565249');
  ctx.fillStyle = rock;
  ctx.beginPath();
  ctx.moveTo(s * 0.12, s * 0.84);
  ctx.lineTo(s * 0.24, s * 0.4);
  ctx.lineTo(s * 0.5, s * 0.28);
  ctx.lineTo(s * 0.8, s * 0.42);
  ctx.lineTo(s * 0.9, s * 0.82);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(226, 220, 204, .22)';
  ctx.beginPath();
  ctx.moveTo(s * 0.26, s * 0.42);
  ctx.lineTo(s * 0.5, s * 0.3);
  ctx.lineTo(s * 0.56, s * 0.55);
  ctx.lineTo(s * 0.32, s * 0.62);
  ctx.closePath();
  ctx.fill();
  // Goldadern
  const gems = [[0.38, 0.56, 0.05], [0.54, 0.5, 0.06], [0.66, 0.62, 0.045], [0.48, 0.68, 0.04], [0.3, 0.7, 0.035]];
  for (const [gx, gy, gr] of gems) {
    const g = ctx.createRadialGradient(s * (gx - 0.01), s * (gy - 0.015), 0, s * gx, s * gy, s * gr);
    g.addColorStop(0, '#fff3b0');
    g.addColorStop(0.5, '#f1c440');
    g.addColorStop(1, '#b8891c');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(s * gx, s * gy, s * gr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(250, 214, 106, .55)';
  ctx.lineWidth = Math.max(1, s * 0.012);
  ctx.beginPath();
  ctx.moveTo(s * 0.3, s * 0.72);
  ctx.quadraticCurveTo(s * 0.5, s * 0.6, s * 0.7, s * 0.68);
  ctx.stroke();
}

function drawStonePile(ctx, s, variant) {
  softShadow(ctx, s * 0.5, s * 0.82, s * 0.42, s * 0.16, 0.36);
  const rocks = [
    [0.34, 0.74, 0.2, 0.16], [0.62, 0.76, 0.18, 0.14],
    [0.48, 0.6, 0.19, 0.17], [0.26, 0.66, 0.12, 0.1],
  ];
  rocks.forEach(([rx, ry, rw, rh], i) => {
    const g = ctx.createLinearGradient(s * (rx - rw), s * (ry - rh), s * (rx + rw), s * ry);
    g.addColorStop(0, '#b6b2a8');
    g.addColorStop(0.55, '#918d83');
    g.addColorStop(1, '#625f58');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(s * (rx - rw), s * (ry + rh * 0.3));
    ctx.lineTo(s * (rx - rw * 0.7), s * (ry - rh * 0.8));
    ctx.lineTo(s * (rx + rw * 0.1), s * (ry - rh));
    ctx.lineTo(s * (rx + rw * 0.9), s * (ry - rh * 0.2));
    ctx.lineTo(s * (rx + rw * 0.7), s * (ry + rh * 0.4));
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(238, 240, 232, .22)';
    ctx.beginPath();
    ctx.moveTo(s * (rx - rw * 0.68), s * (ry - rh * 0.75));
    ctx.lineTo(s * (rx + rw * 0.08), s * (ry - rh));
    ctx.lineTo(s * (rx + rw * 0.02), s * (ry - rh * 0.45));
    ctx.closePath();
    ctx.fill();
  });
  ctx.fillStyle = 'rgba(96, 128, 58, .45)';
  ellipse(ctx, s * 0.36, s * 0.84, s * 0.03, s * 0.014);
  ellipse(ctx, s * 0.66, s * 0.86, s * 0.024, s * 0.012);
}

// ---------------------------------------------------------------- Streudetails

// Wird pro Kachel auf Wunsch gestreut: Büsche, Grasbüschel, Blumen, Steine.
export function drawScenery(ctx, kind, variant, ts, alpha = 1) {
  const s = ts;
  const r = mulberry(77 + variant * 991);
  ctx.save();
  ctx.globalAlpha = alpha;
  if (kind === 'tuft') {
    const base = s * 0.7;
    for (let i = 0; i < 7; i++) {
      const x = s * 0.24 + i * s * 0.08;
      const h = s * (0.06 + r() * 0.06);
      const tipX = x + (r() - 0.5) * s * 0.1;
      ctx.strokeStyle = r() > 0.5 ? 'rgba(126, 160, 76, .75)' : 'rgba(74, 106, 48, .7)';
      ctx.lineWidth = Math.max(1, s * 0.014);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.quadraticCurveTo(x + (tipX - x) * 0.35, base - h * 0.7, tipX, base - h);
      ctx.stroke();
    }
  } else if (kind === 'flowers') {
    for (let i = 0; i < 5; i++) {
      const x = s * (0.25 + r() * 0.5), y = s * (0.4 + r() * 0.3);
      const col = ['#f4e6a0', '#f2b8cd', '#cfe0f2', '#f6d98e'][i % 4];
      ctx.strokeStyle = 'rgba(74, 108, 48, .7)';
      ctx.lineWidth = Math.max(1, s * 0.014);
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.1);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = col;
      for (let p = 0; p < 4; p++) {
        const a = p * 1.57;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * s * 0.016, y + Math.sin(a) * s * 0.016, s * 0.014, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(236, 190, 70, .95)';
      ctx.beginPath();
      ctx.arc(x, y, s * 0.011, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'bush') {
    softShadow(ctx, s * 0.5, s * 0.78, s * 0.3, s * 0.11, 0.3);
    for (let i = 0; i < 4; i++) {
      const bx = s * (0.34 + r() * 0.34), by = s * (0.52 + r() * 0.18), br = s * (0.1 + r() * 0.08);
      const g = ctx.createRadialGradient(bx - br * 0.3, by - br * 0.35, 0, bx, by, br);
      g.addColorStop(0, '#5d8f48');
      g.addColorStop(1, '#2f5730');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'pebbles') {
    for (let i = 0; i < 6; i++) {
      const x = s * (0.2 + r() * 0.6), y = s * (0.5 + r() * 0.3), rad = s * (0.014 + r() * 0.018);
      ctx.fillStyle = 'rgba(70, 60, 44, .3)';
      ellipse(ctx, x, y + rad * 0.4, rad, rad * 0.6);
      ctx.fillStyle = 'rgba(200, 194, 178, .55)';
      ellipse(ctx, x, y, rad, rad * 0.7);
    }
  } else if (kind === 'log') {
    softShadow(ctx, s * 0.5, s * 0.74, s * 0.3, s * 0.1, 0.26);
    ctx.save();
    ctx.translate(s * 0.5, s * 0.64);
    ctx.rotate(-0.16);
    const g = ctx.createLinearGradient(0, -s * 0.07, 0, s * 0.07);
    g.addColorStop(0, '#9c7448');
    g.addColorStop(0.5, '#7a5731');
    g.addColorStop(1, '#553d22');
    ctx.fillStyle = g;
    roundRect(ctx, -s * 0.26, -s * 0.06, s * 0.52, s * 0.12, s * 0.05);
    ctx.fill();
    ctx.fillStyle = '#c6a476';
    ellipse(ctx, s * 0.26, 0, s * 0.05, s * 0.06);
    ctx.strokeStyle = 'rgba(90, 66, 40, .6)';
    ctx.lineWidth = Math.max(0.8, s * 0.008);
    ctx.beginPath();
    ctx.arc(s * 0.26, 0, s * 0.026, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- Einheiten

const SKIN = ['#e6b483', '#d9a172', '#c98a5e'];
const SKIN_SHADE = ['#c08f61', '#b07c52', '#9c6b45'];

// Einheiten werden in Kachel-Einheiten gezeichnet, Füße bei y = 0.
export function drawUnit(ctx, unit, def, time, tsSec = 1) {
  const type = unit.type;
  const state = unit.state || 'idle';
  const moving = state === 'moving';
  const working = state === 'working';
  const attacking = state === 'attacking';
  const stride = moving ? Math.sin(time * 11) : 0;
  const bob = moving ? Math.abs(Math.sin(time * 11)) * 1.6 : working ? Math.sin(time * 6) * 1.2 : Math.sin(time * 1.5) * 0.5;
  const swing = attacking ? Math.max(0, Math.sin(time * 13)) : 0;
  const facingLeft = (unit.facing === -1) || (typeof unit.facing === 'number' && unit.facing < -1.6);
  const flip = facingLeft ? -1 : 1;
  const team = def.color || '#5aa9e6';
  const teamDark = shade(team, -0.4);
  const teamLight = shade(team, 0.32);
  const skin = SKIN[0];
  const skinDark = SKIN_SHADE[0];

  ctx.save();
  ctx.translate(0, -bob);
  softShadow(ctx, 0, 0.5, type === 'ram' ? 26 : type === 'horseman' ? 20 : 12, type === 'ram' ? 8 : 6, 0.4);

  if (type === 'ram') {
    drawRam(ctx, time, moving);
    ctx.restore();
    return;
  }
  if (type === 'horseman') {
    drawHorseman(ctx, time, { stride, team, teamDark, teamLight, skin, skinDark, swing, flip, state });
    ctx.restore();
    return;
  }

  const isVillager = type === 'villager';
  const bodyH = 26;

  ctx.save();
  ctx.scale(flip, 1); // Blickrichtung spiegelt die Figur

  // Beine: zwei konische Hosenbeine, im Stand leicht gespreizt
  const legSwing = moving ? stride * 3.4 : 0;
  const pants = isVillager ? '#6b5238' : '#48525d';
  for (const side of [-1, 1]) {
    const hipX = side * 2.4;
    const footX = side * 2.9 + (side > 0 ? legSwing : -legSwing);
    ctx.strokeStyle = pants;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hipX, -12);
    ctx.quadraticCurveTo(hipX + side * 0.6, -6, footX, -2.4);
    ctx.stroke();
    // Stiefel
    ctx.fillStyle = '#33271a';
    ctx.beginPath();
    ctx.ellipse(footX + side * 0.5, -1.2, 3, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 240, 210, .16)';
    ctx.beginPath();
    ctx.ellipse(footX + side * 0.5, -1.9, 2.2, 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Körper (Tunika / Rüstung)
  const torso = ctx.createLinearGradient(-6, -bodyH, 6, -bodyH + 14);
  if (isVillager) {
    torso.addColorStop(0, '#b08a5c');
    torso.addColorStop(0.5, '#96714a');
    torso.addColorStop(1, '#6f5335');
  } else {
    torso.addColorStop(0, teamLight);
    torso.addColorStop(0.45, team);
    torso.addColorStop(1, teamDark);
  }
  ctx.fillStyle = torso;
  ctx.beginPath();
  ctx.moveTo(-4.6, -bodyH - 0.6);
  ctx.quadraticCurveTo(0, -bodyH - 2, 4.6, -bodyH - 0.6);
  ctx.quadraticCurveTo(6.6, -bodyH + 5, 6.4, -bodyH + 12.4);
  ctx.quadraticCurveTo(0, -bodyH + 14.6, -6.4, -bodyH + 12.4);
  ctx.quadraticCurveTo(-6.6, -bodyH + 5, -4.6, -bodyH - 0.6);
  ctx.closePath();
  ctx.fill();
  // Saumkante
  ctx.strokeStyle = 'rgba(0, 0, 0, .18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-6.2, -bodyH + 12.6);
  ctx.quadraticCurveTo(0, -bodyH + 14.8, 6.2, -bodyH + 12.6);
  ctx.stroke();
  // Gürtel
  ctx.fillStyle = isVillager ? '#5d452c' : '#2f3942';
  ctx.fillRect(-6, -bodyH + 11, 12, 3);
  ctx.fillStyle = '#d8b26a';
  ctx.fillRect(-1.4, -bodyH + 11, 2.8, 3);
  // Brustschatten
  ctx.fillStyle = 'rgba(0, 0, 0, .16)';
  ctx.beginPath();
  ctx.moveTo(2, -bodyH);
  ctx.lineTo(6, -bodyH);
  ctx.lineTo(6, -bodyH + 11);
  ctx.lineTo(3.4, -bodyH + 11);
  ctx.closePath();
  ctx.fill();
  // Stofffalten
  ctx.strokeStyle = 'rgba(0, 0, 0, .12)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-3.4, -bodyH + 2);
  ctx.lineTo(-3.8, -bodyH + 10);
  ctx.moveTo(-0.6, -bodyH + 2.4);
  ctx.lineTo(-0.9, -bodyH + 10);
  ctx.stroke();
  // Saum
  ctx.fillStyle = 'rgba(0, 0, 0, .14)';
  ctx.fillRect(-6, -bodyH + 13.4, 12, 1.6);

  // Arme
  const armSwing = moving ? stride * 3 : working ? Math.sin(time * 8) * 3 : swing * 3.5;
  ctx.strokeStyle = isVillager ? '#a97f52' : teamDark;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, -bodyH + 3);
  ctx.lineTo(-7, -bodyH + 11 + armSwing * 0.35);
  ctx.stroke();
  ctx.strokeStyle = skin;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(5, -bodyH + 3);
  ctx.lineTo(8 + armSwing * 0.4, -bodyH + 9 - armSwing * 0.2);
  ctx.stroke();

  // Schultern (geben der Figur eine Silhouette statt eines Zylinders)
  ctx.fillStyle = isVillager ? '#a37d52' : team;
  ctx.beginPath();
  ctx.ellipse(0, -bodyH + 2, 7.2, 3.4, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0, 0, 0, .2)';
  ctx.beginPath();
  ctx.ellipse(3.2, -bodyH + 1.4, 3.4, 3, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Kopf: Kinn, Wangenlicht, Nase, Augen
  const headY = -bodyH - 5.5;
  const headGrad = ctx.createLinearGradient(-4, headY - 5, 4, headY + 5);
  headGrad.addColorStop(0, shade(skin, 0.18));
  headGrad.addColorStop(0.55, skin);
  headGrad.addColorStop(1, skinDark);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(0, headY, 4.7, 5.1, 0, 0, Math.PI * 2);
  ctx.fill();
  // Kinn-/Halslinie
  ctx.fillStyle = 'rgba(90, 60, 40, .28)';
  ctx.beginPath();
  ctx.ellipse(0, headY + 4.4, 3, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Nase
  ctx.fillStyle = shade(skinDark, -0.1);
  ctx.beginPath();
  ctx.moveTo(4.2, headY - 0.6);
  ctx.lineTo(5.6, headY + 0.9);
  ctx.lineTo(3.9, headY + 1.4);
  ctx.closePath();
  ctx.fill();
  // Augen
  ctx.fillStyle = '#2f2218';
  ctx.beginPath();
  ctx.ellipse(2.2, headY - 0.8, 0.85, 1.05, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-1.4, headY - 0.8, 0.75, 0.95, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, .6)';
  ctx.beginPath();
  ctx.arc(2.4, headY - 1.1, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Haar (nur seitlich und oben, Gesicht bleibt frei)
  ctx.fillStyle = isVillager ? '#5c3f26' : '#7a6b4a';
  ctx.beginPath();
  ctx.ellipse(0, headY - 3.1, 4.7, 2.6, 0, Math.PI * 0.98, Math.PI * 2.02);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-3.6, headY - 0.6, 1.5, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kopfbedeckung
  if (isVillager) {
    ctx.fillStyle = '#c9a05e';
    ellipse(ctx, 0, -bodyH - 10.4, 5, 2.1);
    ctx.fillStyle = 'rgba(255, 240, 200, .35)';
    ellipse(ctx, -1.4, -bodyH - 10.6, 2.4, 1.1);
  } else if (type === 'archer') {
    ctx.fillStyle = '#5b7a45';
    ctx.beginPath();
    ctx.arc(0, -bodyH - 7, 5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#4a6338';
    ctx.fillRect(-5, -bodyH - 7, 10, 1.6);
    ctx.strokeStyle = '#8a6b42';
    ctx.lineWidth = 1.4;
  } else {
    // Helm: Kuppel, Krempe über der Stirn, Wangenklappen
    const helm = ctx.createLinearGradient(-5, -bodyH - 13, 5, -bodyH - 6);
    helm.addColorStop(0, '#e4e9ee');
    helm.addColorStop(0.45, '#a9b2bb');
    helm.addColorStop(1, '#5f666e');
    ctx.fillStyle = helm;
    ctx.beginPath();
    ctx.moveTo(-5.4, -bodyH - 6.2);
    ctx.quadraticCurveTo(-5, -bodyH - 13.4, 0, -bodyH - 13.4);
    ctx.quadraticCurveTo(5, -bodyH - 13.4, 5.4, -bodyH - 6.2);
    ctx.closePath();
    ctx.fill();
    // Krempe
    ctx.fillStyle = '#7c848d';
    ctx.beginPath();
    ctx.ellipse(0, -bodyH - 6.2, 5.8, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Teamwulst als schmaler Streifen auf der Kuppel
    ctx.fillStyle = team;
    ctx.beginPath();
    ctx.moveTo(-4.4, -bodyH - 9.4);
    ctx.quadraticCurveTo(0, -bodyH - 10.6, 4.4, -bodyH - 9.4);
    ctx.quadraticCurveTo(0, -bodyH - 8.4, -4.4, -bodyH - 9.4);
    ctx.closePath();
    ctx.fill();
    // Wangenklappen
    ctx.fillStyle = '#6d757e';
    ctx.beginPath();
    ctx.moveTo(-5.2, -bodyH - 6);
    ctx.lineTo(-4.6, -bodyH - 1.4);
    ctx.lineTo(-2.2, -bodyH - 2.6);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5.2, -bodyH - 6);
    ctx.lineTo(4.6, -bodyH - 1.4);
    ctx.lineTo(2.4, -bodyH - 2.6);
    ctx.closePath();
    ctx.fill();
  }

  // Augen
  ctx.fillStyle = '#33241a';
  ctx.fillRect(1.2, -bodyH - 6.2, 1.5, 1.5);

  // Ausrüstung
  if (isVillager) {
    const carrying = unit.carrying > 0.5;
    if (carrying) {
      const col = unit.carryType === 'wood' ? '#a97a44'
        : unit.carryType === 'gold' ? '#f2c94c'
          : unit.carryType === 'stone' ? '#a8a49a' : '#cf4f66';
      ctx.fillStyle = col;
      roundRect(ctx, -4, -bodyH - 9, 12, 7, 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(40, 30, 18, .5)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, .22)';
      ctx.fillRect(-3, -bodyH - 8, 9, 1.6);
    } else {
      // Axt
      ctx.strokeStyle = '#8a6138';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(6, -bodyH + 9);
      ctx.lineTo(11 + swing * 3, -bodyH - 2 - swing * 4);
      ctx.stroke();
      ctx.fillStyle = '#cdd5dd';
      ctx.beginPath();
      ctx.moveTo(9 + swing * 3, -bodyH - 3 - swing * 4);
      ctx.lineTo(14.5 + swing * 3, -bodyH - 1 - swing * 4);
      ctx.lineTo(11.5 + swing * 3, -bodyH + 3 - swing * 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, .5)';
      ctx.fillRect(9.6 + swing * 3, -bodyH - 2.4 - swing * 4, 3.4, 1);
    }
  } else if (type === 'spearman') {
    // Speer: schlanker Schaft mit kleiner, scharfer Spitze
    const tipX = 21 + swing * 6, tipY = -bodyH - 3 - swing * 3;
    ctx.strokeStyle = '#8a6138';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(3.4, -bodyH + 11);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    ctx.fillStyle = '#dfe6ec';
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX + 5.4, tipY - 1.4);
    ctx.lineTo(tipX + 0.6, tipY + 2.2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, .55)';
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX + 4.4, tipY - 1);
    ctx.lineTo(tipX + 1.2, tipY + 0.6);
    ctx.closePath();
    ctx.fill();
    // Schild
    const sg = ctx.createLinearGradient(2, -bodyH + 4, 10, -bodyH + 16);
    sg.addColorStop(0, teamLight);
    sg.addColorStop(1, teamDark);
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(7.5, -bodyH + 8, 3.2, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d9c48a';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, .35)';
    ellipse(ctx, 6.6, -bodyH + 5.6, 1.2, 2.2);
  } else if (type === 'archer') {
    // Bogen + Sehne
    ctx.strokeStyle = '#8a6138';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(9, -bodyH + 6, 8, -Math.PI * 0.52, Math.PI * 0.52);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240, 240, 220, .8)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(9, -bodyH - 2);
    ctx.lineTo(9, -bodyH + 14);
    ctx.stroke();
    // Köcher
    ctx.fillStyle = '#6b4a2a';
    roundRect(ctx, -9, -bodyH + 1, 3.6, 8, 1.6);
    ctx.fill();
    ctx.strokeStyle = '#d9c48a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-8, -bodyH - 1);
    ctx.lineTo(-7.4, -bodyH + 2);
    ctx.moveTo(-7, -bodyH - 1.6);
    ctx.lineTo(-6.4, -bodyH + 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawHorseman(ctx, time, o) {
  const { stride, team, teamDark, teamLight, skin, swing, flip } = o;
  ctx.save();
  ctx.scale(flip, 1);
  // Pferdekörper
  const body = ctx.createLinearGradient(0, -26, 0, -6);
  body.addColorStop(0, '#a06b3c');
  body.addColorStop(0.5, '#82552e');
  body.addColorStop(1, '#5d3a1e');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, -15, 17, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hals + Kopf
  ctx.beginPath();
  ctx.moveTo(10, -19);
  ctx.quadraticCurveTo(16, -25, 20, -28);
  ctx.lineTo(24, -24);
  ctx.quadraticCurveTo(19, -20, 16, -13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4f2a';
  ctx.beginPath();
  ctx.ellipse(23, -27, 4.4, 3, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Mähne
  ctx.strokeStyle = '#3f2714';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(11, -20);
  ctx.quadraticCurveTo(15, -26, 19, -30);
  ctx.stroke();
  // Beine
  ctx.strokeStyle = '#4b3221';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  const legs = [[-12, stride], [-7, -stride], [7, stride], [12, -stride]];
  for (const [lx, st] of legs) {
    ctx.beginPath();
    ctx.moveTo(lx, -9);
    ctx.lineTo(lx + st * 4, -0.6);
    ctx.stroke();
  }
  // Satteldecke in Teamfarbe
  ctx.fillStyle = team;
  roundRect(ctx, -7, -22, 13, 7, 2.4);
  ctx.fill();
  ctx.fillStyle = teamLight;
  ctx.fillRect(-7, -22, 13, 1.4);

  // Reiter
  ctx.fillStyle = team;
  roundRect(ctx, -4.4, -37, 9, 14, 3);
  ctx.fill();
  ctx.fillStyle = teamDark;
  ctx.fillRect(1, -37, 4, 14);
  ellipse(ctx, 0, -40, 4, 4.4, skin);
  // Helm
  const helm = ctx.createLinearGradient(-4, -45, 4, -38);
  helm.addColorStop(0, '#d3d9df');
  helm.addColorStop(1, '#6a717a');
  ctx.fillStyle = helm;
  ctx.beginPath();
  ctx.arc(0, -40.6, 4.6, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = team;
  ctx.fillRect(-4.6, -41.8, 9.2, 1.8);
  // Lanze
  ctx.strokeStyle = '#8a6138';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.lineTo(24 + swing * 6, -40 - swing * 4);
  ctx.stroke();
  ctx.fillStyle = '#e6ecf2';
  ctx.beginPath();
  ctx.moveTo(24 + swing * 6, -40 - swing * 4);
  ctx.lineTo(31 + swing * 6, -42 - swing * 4);
  ctx.lineTo(25 + swing * 6, -36 - swing * 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawRam(ctx, time, moving) {
  const wheelSpin = moving ? time * 5 : time * 0.4;
  // Räder hinten
  for (const ox of [12, -12]) {
    ctx.save();
    ctx.translate(ox, -6.5);
    ctx.fillStyle = '#4d3620';
    ctx.beginPath();
    ctx.arc(0, 0, 7.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7a5836';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3d2a18';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      const a = wheelSpin + i * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * 5.4, Math.sin(a) * 5.4);
      ctx.stroke();
    }
    ctx.fillStyle = '#d8c08a';
    ctx.beginPath();
    ctx.arc(0, 0, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Chassis
  const wood = ctx.createLinearGradient(0, -26, 0, -12);
  wood.addColorStop(0, '#a8794a');
  wood.addColorStop(0.5, '#8a6138');
  wood.addColorStop(1, '#5f4226');
  ctx.fillStyle = wood;
  roundRect(ctx, -24, -25, 48, 14, 3);
  ctx.fill();
  ctx.strokeStyle = '#402d1a';
  ctx.lineWidth = 1.4;
  roundRect(ctx, -24, -25, 48, 14, 3);
  ctx.stroke();
  // Metallbänder
  ctx.fillStyle = '#5a5f66';
  ctx.fillRect(-14, -25, 3, 14);
  ctx.fillRect(11, -25, 3, 14);
  // Dach
  ctx.fillStyle = '#7d5c38';
  ctx.beginPath();
  ctx.moveTo(-22, -25);
  ctx.lineTo(0, -34);
  ctx.lineTo(22, -25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 244, 214, .16)';
  ctx.beginPath();
  ctx.moveTo(-22, -25);
  ctx.lineTo(0, -34);
  ctx.lineTo(-6, -25);
  ctx.closePath();
  ctx.fill();
  // Rammkopf
  ctx.fillStyle = '#6d737a';
  ctx.beginPath();
  ctx.moveTo(24, -22);
  ctx.lineTo(33, -19);
  ctx.lineTo(33, -13);
  ctx.lineTo(24, -11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, .3)';
  ctx.fillRect(26, -20.6, 6, 1.4);
  // Dachfirst-Fahne
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, -44);
  ctx.stroke();
  ctx.fillStyle = '#e6c15a';
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(8, -41.5);
  ctx.lineTo(0, -39);
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------- Gebäudeteile

function wallBlock(ctx, x, y, w, h, base, opts = {}) {
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, shade(base, 0.16));
  g.addColorStop(0.55, base);
  g.addColorStop(1, shade(base, -0.3));
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  if (opts.beams !== false) {
    ctx.strokeStyle = 'rgba(58, 40, 24, .45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + h * 0.42);
    ctx.moveTo(x + w, y + h);
    ctx.lineTo(x + w, y + h * 0.42);
    ctx.moveTo(x, y + h * 0.42);
    ctx.lineTo(x + w, y + h * 0.42);
    ctx.stroke();
  }
}

function stonePlinth(ctx, w, h, tone = '#9b968c') {
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
  g.addColorStop(0, shade(tone, 0.18));
  g.addColorStop(0.6, tone);
  g.addColorStop(1, shade(tone, -0.34));
  ctx.fillStyle = g;
  roundRect(ctx, -w / 2, -h, w, h, 2);
  ctx.fill();
  // Fugen
  ctx.strokeStyle = 'rgba(46, 42, 36, .38)';
  ctx.lineWidth = 1;
  const rows = Math.max(1, Math.round(h / 7));
  for (let i = 1; i < rows; i++) {
    const y = -h + (h * i) / rows;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 1, y);
    ctx.lineTo(w / 2 - 1, y);
    ctx.stroke();
  }
  for (let i = 0; i < rows; i++) {
    const y = -h + (h * i) / rows;
    const count = 3;
    for (let k = 1; k < count; k++) {
      const x = -w / 2 + (w * k) / count + ((i % 2) ? w / (count * 2) : 0);
      if (x > w / 2 - 2) continue;
      ctx.beginPath();
      ctx.moveTo(x, y + 0.5);
      ctx.lineTo(x, y + h / rows - 0.5);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255, 250, 232, .16)';
  ctx.fillRect(-w / 2 + 1, -h + 0.6, w - 2, 1.4);
}

function hipRoof(ctx, x, y, w, h, colors, opts = {}) {
  // Trapez: breite Traufe unten, schmaler First oben → 3/4-Ansicht.
  const ridgeW = w * (opts.ridge ?? 0.44);
  const eaveY = y;
  const ridgeY = y - h;
  const g = ctx.createLinearGradient(0, ridgeY, 0, eaveY);
  g.addColorStop(0, colors.top);
  g.addColorStop(0.55, colors.mid);
  g.addColorStop(1, colors.low);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, eaveY);
  ctx.lineTo(x - ridgeW / 2, ridgeY);
  ctx.lineTo(x + ridgeW / 2, ridgeY);
  ctx.lineTo(x + w / 2, eaveY);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();

  // Dachschindeln / Strohreihen
  ctx.save();
  ctx.clip();
  const rows = opts.rows ?? 6;
  for (let i = 0; i < rows; i++) {
    const t = i / rows;
    const yy = eaveY - h * t;
    ctx.strokeStyle = i % 2 ? 'rgba(40, 28, 16, .22)' : 'rgba(255, 240, 210, .14)';
    ctx.lineWidth = Math.max(0.8, h * 0.035);
    ctx.beginPath();
    ctx.moveTo(x - w / 2, yy);
    ctx.lineTo(x + w / 2, yy);
    ctx.stroke();
  }
  // senkrechte Struktur
  for (let i = -3; i <= 3; i++) {
    ctx.strokeStyle = 'rgba(40, 28, 16, .12)';
    ctx.lineWidth = Math.max(0.7, h * 0.02);
    ctx.beginPath();
    ctx.moveTo(x + i * w * 0.13, eaveY);
    ctx.lineTo(x + i * ridgeW * 0.13, ridgeY);
    ctx.stroke();
  }
  ctx.restore();
  // First
  ctx.strokeStyle = colors.ridge;
  ctx.lineWidth = Math.max(1.4, h * 0.055);
  ctx.beginPath();
  ctx.moveTo(x - ridgeW / 2, ridgeY);
  ctx.lineTo(x + ridgeW / 2, ridgeY);
  ctx.stroke();
  // Traufschatten
  ctx.fillStyle = 'rgba(30, 22, 12, .3)';
  ctx.fillRect(x - w / 2, eaveY - h * 0.035, w, h * 0.035);
}

function gableRoof(ctx, x, y, w, h, colors, opts = {}) {
  // Dreieck mit sichtbarer Dachschräge; deutlich flacher als ein Turmdach.
  const peakX = x + (opts.peakX ?? 0);
  const g = ctx.createLinearGradient(x - w / 2, y, peakX, y - h);
  g.addColorStop(0, colors.mid);
  g.addColorStop(0.5, colors.top);
  g.addColorStop(1, colors.mid);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(peakX, y - h);
  ctx.lineTo(x + w / 2, y);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  ctx.clip();
  const rows = opts.rows ?? 5;
  for (let i = 0; i < rows; i++) {
    const yy = y - (h * (i + 0.5)) / rows;
    ctx.strokeStyle = 'rgba(36, 24, 12, .2)';
    ctx.lineWidth = Math.max(0.8, h * 0.03);
    ctx.beginPath();
    ctx.moveTo(x - w / 2, yy);
    ctx.lineTo(x + w / 2, yy);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = colors.ridge;
  ctx.lineWidth = Math.max(1.2, h * 0.04);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(peakX, y - h);
  ctx.lineTo(x + w / 2, y);
  ctx.stroke();
}

function windowGlow(ctx, x, y, w, h, lit = true, time = 0) {
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  if (lit) {
    const flick = 0.82 + Math.sin(time * 3.1 + x) * 0.08;
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, `rgba(255, 208, 128, ${flick})`);
    g.addColorStop(1, 'rgba(226, 150, 68, .95)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255, 245, 205, .6)';
    ctx.fillRect(x + 0.7, y + 0.7, w * 0.4, h - 1.4);
    // Fensterkreuz
    ctx.strokeStyle = '#4a3420';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2);
    ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#241c14';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(160, 196, 214, .18)';
    ctx.fillRect(x, y, w, h * 0.35);
  }
}

function doorFrame(ctx, x, y, w, h, tone = '#4a3320') {
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, shade(tone, 0.24));
  g.addColorStop(1, shade(tone, -0.3));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + h * 0.28);
  ctx.quadraticCurveTo(x + w / 2, y - h * 0.1, x + w, y + h * 0.28);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(230, 214, 178, .35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#d8b26a';
  ctx.beginPath();
  ctx.arc(x + w * 0.78, y + h * 0.62, 1, 0, Math.PI * 2);
  ctx.fill();
}

function banner(ctx, x, y, w, h, color, phase = 0, time = 0) {
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - h);
  ctx.stroke();
  const wave = Math.sin(time * 2.6 + phase) * 1.8;
  const g = ctx.createLinearGradient(x, y - h, x + w, y - h);
  g.addColorStop(0, shade(color, 0.2));
  g.addColorStop(1, shade(color, -0.25));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y - h);
  ctx.quadraticCurveTo(x + w * 0.5, y - h - 2 + wave, x + w, y - h + 3 + wave * 0.4);
  ctx.lineTo(x + w * 0.62, y - h + 7 + wave * 0.3);
  ctx.lineTo(x + w, y - h + 10 + wave * 0.4);
  ctx.quadraticCurveTo(x + w * 0.5, y - h + 9 + wave, x, y - h + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, .28)';
  ctx.fillRect(x, y - h + 1, w * 0.3, 1.2);
}

function smoke(ctx, x, y, time, scale = 1, alpha = 0.32) {
  for (let i = 0; i < 5; i++) {
    const t = ((time * 0.28 + i * 0.2) % 1);
    const s = (2.4 + t * 6) * scale;
    const px = x + Math.sin(t * 4 + i) * 3.4 * scale + t * 8 * scale;
    const py = y - t * 30 * scale;
    ctx.fillStyle = `rgba(226, 228, 224, ${alpha * (1 - t) * (1 - t) * 1.6})`;
    ctx.beginPath();
    ctx.arc(px, py, s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function barrel(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(-4, 0, 4, 0);
  g.addColorStop(0, '#a2763f');
  g.addColorStop(0.6, '#86592c');
  g.addColorStop(1, '#5d3d1e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-3.6, 0);
  ctx.quadraticCurveTo(-5, -6, -3.6, -12);
  ctx.lineTo(3.6, -12);
  ctx.quadraticCurveTo(5, -6, 3.6, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#59606a';
  ctx.fillRect(-4.2, -9.4, 8.4, 1.6);
  ctx.fillRect(-4.2, -3.6, 8.4, 1.6);
  ctx.fillStyle = 'rgba(255, 236, 200, .18)';
  ctx.fillRect(-2.6, -11.4, 1.4, 10.6);
  ctx.restore();
}

function crate(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(-6, -12, 6, 0);
  g.addColorStop(0, '#b58a51');
  g.addColorStop(1, '#7d5a30');
  ctx.fillStyle = g;
  roundRect(ctx, -6, -12, 12, 12, 1.4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 38, 20, .6)';
  ctx.lineWidth = 1;
  roundRect(ctx, -6, -12, 12, 12, 1.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-6, -12);
  ctx.lineTo(6, 0);
  ctx.moveTo(6, -12);
  ctx.lineTo(-6, 0);
  ctx.stroke();
  ctx.restore();
}

function hay(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#d5b75b';
  ctx.beginPath();
  ctx.ellipse(0, -5, 8, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150, 118, 40, .55)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-7, -3 - i * 1.6);
    ctx.quadraticCurveTo(0, -8 - i * 1.2, 7, -3 - i * 1.6);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- Gebäude

export function drawBuilding(ctx, type, playerColor, time, opts = {}) {
  const c = playerColor || { main: '#5aa9e6', dark: '#2b6ea8', light: '#bfe2ff' };
  ctx.save();
  switch (type) {
    case 'townCenter': {
      // Steinsockel
      stonePlinth(ctx, 108, 16, '#a49c8e');
      // Untergeschoss aus Stein mit Fachwerk
      wallBlock(ctx, -44, -40, 88, 26, '#b9a887');
      ctx.strokeStyle = 'rgba(70, 52, 32, .55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = -1; i <= 1; i++) {
        ctx.moveTo(i * 22, -40);
        ctx.lineTo(i * 22, -14);
      }
      ctx.stroke();
      doorFrame(ctx, -9, -22, 18, 22, '#4b3520');
      windowGlow(ctx, -32, -32, 9, 10, true, time);
      windowGlow(ctx, 22, -32, 9, 10, true, time);
      // Obergeschoss
      wallBlock(ctx, -38, -62, 76, 24, '#c8b48c');
      windowGlow(ctx, -18, -56, 8, 9, true, time);
      windowGlow(ctx, 10, -56, 8, 9, true, time);
      // großes Walmdach
      hipRoof(ctx, 0, -62, 100, 30, { top: '#d7a55f', mid: '#bd8842', low: '#8e5f2c', ridge: '#e6c084' }, { rows: 7, ridge: 0.4 });
      // Turm links mit Spitzdach
      stonePlinth(ctx, 24, 8, '#9a9284');
      ctx.fillStyle = '#b0a48c';
      ctx.fillRect(-52, -84, 22, 60);
      ctx.fillStyle = 'rgba(60, 48, 32, .2)';
      ctx.fillRect(-36, -84, 6, 60);
      windowGlow(ctx, -46, -74, 8, 10, true, time);
      gableRoof(ctx, -41, -84, 30, 22, { top: '#c25a43', mid: '#9c4433', low: '#6d2c22', ridge: '#d97a5f' }, { rows: 4 });
      banner(ctx, -41, -104, 14, 12, c.main, 0, time);
      // Rauch aus dem Dach
      smoke(ctx, 18, -92, time, 1, 0.26);
      break;
    }
    case 'house': {
      stonePlinth(ctx, 72, 11, '#8f8a80');
      wallBlock(ctx, -30, -30, 60, 21, '#c2a273');
      doorFrame(ctx, -6, -15, 12, 15, '#4a3320');
      windowGlow(ctx, -22, -25, 8, 8, true, time);
      windowGlow(ctx, 14, -25, 8, 8, true, time);
      // Giebel
      ctx.fillStyle = '#cbb083';
      ctx.beginPath();
      ctx.moveTo(-30, -30);
      ctx.lineTo(0, -46);
      ctx.lineTo(30, -30);
      ctx.closePath();
      ctx.fill();
      hipRoof(ctx, 0, -44, 74, 22, { top: '#c98b4e', mid: '#a86f38', low: '#7a4c24', ridge: '#d9a568' }, { rows: 5, ridge: 0.3 });
      // Schornstein
      ctx.fillStyle = '#8d7f6c';
      ctx.fillRect(14, -66, 9, 22);
      ctx.fillStyle = 'rgba(50, 42, 32, .35)';
      ctx.fillRect(20, -66, 3, 22);
      ctx.fillStyle = '#6f6455';
      ctx.fillRect(12.5, -68, 12, 3);
      smoke(ctx, 18, -68, time, 0.8, 0.3);
      // Kiste + Fass
      crate(ctx, 34, 0, 0.9);
      barrel(ctx, -36, 0, 0.9);
      break;
    }
    case 'farm': {
      // Feldfläche mit Furchen
      ctx.fillStyle = '#8a6a3d';
      roundRect(ctx, -46, -12, 92, 14, 3);
      ctx.fill();
      const field = ctx.createLinearGradient(0, -34, 0, 0);
      field.addColorStop(0, '#a08549');
      field.addColorStop(1, '#7d6136');
      ctx.fillStyle = field;
      roundRect(ctx, -42, -32, 84, 30, 2);
      ctx.fill();
      // Furchen
      for (let i = 0; i < 6; i++) {
        const y = -30 + i * 5.2;
        ctx.strokeStyle = 'rgba(92, 66, 32, .5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-40, y);
        ctx.lineTo(40, y);
        ctx.stroke();
        // Halme
        for (let x = -38; x < 40; x += 7) {
          const sway = Math.sin(time * 1.6 + x * 0.1 + i) * 1.4;
          ctx.strokeStyle = '#c9c25a';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(x, y + 2);
          ctx.quadraticCurveTo(x + sway * 0.5, y - 3, x + sway, y - 6);
          ctx.stroke();
          ctx.fillStyle = '#e2cf63';
          ctx.beginPath();
          ctx.ellipse(x + sway, y - 7, 1.5, 2.6, 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Zaun
      ctx.strokeStyle = '#a3804e';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-44, -33);
      ctx.lineTo(44, -33);
      ctx.moveTo(-44, -13);
      ctx.lineTo(44, -13);
      ctx.stroke();
      for (let i = 0; i <= 8; i++) {
        const x = -44 + i * 11;
        ctx.beginPath();
        ctx.moveTo(x, -35);
        ctx.lineTo(x, -11);
        ctx.stroke();
      }
      // Vogelscheuche
      ctx.strokeStyle = '#7a5836';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -14);
      ctx.lineTo(-24, -44);
      ctx.moveTo(-31, -38);
      ctx.lineTo(-17, -38);
      ctx.stroke();
      ctx.fillStyle = c.main;
      ctx.fillRect(-28, -46, 8, 9);
      ellipse(ctx, -24, -48, 4, 4, '#e8c9a0');
      ctx.fillStyle = '#c9a55f';
      ellipse(ctx, -24, -51, 5.5, 2.4);
      // Eimer
      ctx.fillStyle = '#6d7278';
      roundRect(ctx, 26, -12, 8, 8, 1.5);
      ctx.fill();
      break;
    }
    case 'lumberCamp':
    case 'miningCamp': {
      stonePlinth(ctx, 62, 9, '#8b867c');
      wallBlock(ctx, -24, -26, 48, 18, '#a98354');
      ctx.fillStyle = '#c0a072';
      ctx.beginPath();
      ctx.moveTo(-30, -26);
      ctx.lineTo(0, -42);
      ctx.lineTo(30, -26);
      ctx.closePath();
      ctx.fill();
      hipRoof(ctx, 0, -40, 64, 18, { top: '#a4723c', mid: '#8a5c2e', low: '#63401f', ridge: '#b98a52' }, { rows: 4, ridge: 0.3 });
      windowGlow(ctx, -8, -22, 7, 7, true, time);
      doorFrame(ctx, 4, -20, 10, 12, '#4a3320');
      if (type === 'lumberCamp') {
        // Holzstapel
        const logs = [[-40, -2, 0.9], [-34, -3, 0.85], [-37, -7.5, 0.8], [30, -2, 0.9], [36, -3, 0.8]];
        for (const [x, y, s] of logs) {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(s, s);
          ctx.rotate(-0.05);
          ctx.fillStyle = '#8a6138';
          roundRect(ctx, -9, -4.5, 18, 9, 4);
          ctx.fill();
          ctx.fillStyle = '#c9a878';
          ellipse(ctx, 9, 0, 1.8, 4.4);
          ctx.restore();
        }
        // Axt im Holz
        ctx.strokeStyle = '#7a5836';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-36, -12);
        ctx.lineTo(-30, -22);
        ctx.stroke();
        ctx.fillStyle = '#c6ced6';
        ctx.beginPath();
        ctx.moveTo(-32, -22);
        ctx.lineTo(-26, -20);
        ctx.lineTo(-30, -16);
        ctx.closePath();
        ctx.fill();
      } else {
        // Erzhaufen
        ctx.fillStyle = '#6f6b64';
        ctx.beginPath();
        ctx.ellipse(38, -4, 13, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        const glints = [[34, -6], [40, -5], [44, -7], [37, -8]];
        for (const [gx, gy] of glints) {
          ctx.fillStyle = '#f2c94c';
          ctx.beginPath();
          ctx.arc(gx, gy, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        // Karren
        ctx.fillStyle = '#7d5c38';
        roundRect(ctx, -44, -10, 18, 8, 2);
        ctx.fill();
        ctx.fillStyle = '#5b4028';
        for (const ox of [-40, -30]) {
          ctx.beginPath();
          ctx.arc(ox, -1, 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'barracks': {
      stonePlinth(ctx, 96, 14, '#948e84');
      wallBlock(ctx, -40, -38, 80, 24, '#a68a63');
      // Holzvertäfelung
      ctx.strokeStyle = 'rgba(64, 44, 24, .35)';
      ctx.lineWidth = 1.2;
      for (let i = -32; i <= 32; i += 11) {
        ctx.beginPath();
        ctx.moveTo(i, -38);
        ctx.lineTo(i, -14);
        ctx.stroke();
      }
      doorFrame(ctx, -8, -22, 16, 22, '#3f2b18');
      windowGlow(ctx, -30, -32, 8, 8, true, time);
      windowGlow(ctx, 22, -32, 8, 8, true, time);
      hipRoof(ctx, 0, -62, 88, 26, { top: '#7f6c8d', mid: '#64536f', low: '#453a4e', ridge: '#9a86a8' }, { rows: 6, ridge: 0.36 });
      // Waffenständer
      ctx.strokeStyle = '#6b4a2a';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const x = -46 + i * 4;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 3, -16);
        ctx.stroke();
        ctx.fillStyle = '#cfd6de';
        ctx.beginPath();
        ctx.moveTo(x + 1.5, -17);
        ctx.lineTo(x + 6, -18);
        ctx.lineTo(x + 3, -12);
        ctx.closePath();
        ctx.fill();
      }
      // Trainingspuppe
      ctx.strokeStyle = '#8a6b42';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(42, 0);
      ctx.lineTo(42, -20);
      ctx.moveTo(35, -14);
      ctx.lineTo(49, -14);
      ctx.stroke();
      ctx.fillStyle = '#c9a86a';
      ctx.beginPath();
      ctx.arc(42, -22, 3.4, 0, Math.PI * 2);
      ctx.fill();
      banner(ctx, 36, -64, 15, 13, c.main, 1.2, time);
      break;
    }
    case 'stable': {
      stonePlinth(ctx, 96, 12, '#948e84');
      wallBlock(ctx, -38, -34, 76, 22, '#b08a5c');
      hipRoof(ctx, 0, -56, 86, 24, { top: '#96703f', mid: '#7c5a30', low: '#573d1f', ridge: '#a88452' }, { rows: 5, ridge: 0.4 });
      // Große Stalltür
      ctx.fillStyle = '#3b2a1b';
      roundRect(ctx, -13, -26, 26, 26, 2);
      ctx.fill();
      ctx.strokeStyle = '#6b4a2a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-13, -26);
      ctx.lineTo(13, 0);
      ctx.moveTo(13, -26);
      ctx.lineTo(-13, 0);
      ctx.moveTo(-13, -13);
      ctx.lineTo(13, -13);
      ctx.stroke();
      // Pferde draußen
      for (const [hx, flip] of [[40, 1], [-42, -1]]) {
        ctx.save();
        ctx.translate(hx, -2);
        ctx.scale(flip * 0.9, 0.9);
        ctx.fillStyle = '#8a5c33';
        ctx.beginPath();
        ctx.ellipse(0, -8, 9, 4.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(8, -13, 3.2, 3.6, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4b3221';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, -5); ctx.lineTo(-6, 0);
        ctx.moveTo(5, -5); ctx.lineTo(5, 0);
        ctx.stroke();
        ctx.fillStyle = '#3a2718';
        ctx.beginPath();
        ctx.moveTo(0, -12); ctx.lineTo(2, -9); ctx.lineTo(-2, -9);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      // Heu
      hay(ctx, 44, -14, 1);
      banner(ctx, -34, -52, 13, 11, c.main, 2.1, time);
      break;
    }
    case 'blacksmith': {
      stonePlinth(ctx, 70, 11, '#8a847a');
      wallBlock(ctx, -28, -30, 56, 20, '#8d7a66');
      // Dach mit Rauchabzug
      hipRoof(ctx, 0, -50, 68, 20, { top: '#5c5148', mid: '#483f39', low: '#2f2925', ridge: '#6f645b' }, { rows: 4, ridge: 0.34 });
      // Esse mit Glut
      ctx.fillStyle = '#463a30';
      ctx.fillRect(12, -40, 12, 14);
      const glow = 0.7 + Math.sin(time * 5.5) * 0.18;
      const gg = ctx.createRadialGradient(18, -27, 0, 18, -27, 9);
      gg.addColorStop(0, `rgba(255, 214, 130, ${glow})`);
      gg.addColorStop(0.5, `rgba(255, 140, 50, ${glow * 0.85})`);
      gg.addColorStop(1, 'rgba(200, 60, 20, 0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(18, -27, 9, 0, Math.PI * 2);
      ctx.fill();
      smoke(ctx, 18, -44, time, 1.1, 0.28);
      doorFrame(ctx, -20, -18, 12, 18, '#3f2b18');
      windowGlow(ctx, -2, -26, 7, 7, true, time);
      // Amboss + Fass
      ctx.fillStyle = '#4a4a4a';
      roundRect(ctx, 32, -9, 14, 4, 1);
      ctx.fill();
      ctx.fillRect(35, -14, 8, 5);
      ctx.fillStyle = '#d8b26a';
      ctx.fillRect(36, -15, 2, 2);
      barrel(ctx, -36, 0, 0.85);
      break;
    }
    case 'tower': {
      stonePlinth(ctx, 40, 10, '#928c82');
      // Turmschaft mit leichter Verjüngung
      const shaft = ctx.createLinearGradient(-14, 0, 14, 0);
      shaft.addColorStop(0, '#c1bcb0');
      shaft.addColorStop(0.55, '#a49e92');
      shaft.addColorStop(1, '#6f6a60');
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(-14, -8);
      ctx.lineTo(-11, -78);
      ctx.lineTo(11, -78);
      ctx.lineTo(14, -8);
      ctx.closePath();
      ctx.fill();
      // Steinlagen
      ctx.strokeStyle = 'rgba(50, 46, 40, .28)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 9; i++) {
        const y = -12 - i * 8;
        ctx.beginPath();
        ctx.moveTo(-13 + i * 0.2, y);
        ctx.lineTo(13 - i * 0.2, y);
        ctx.stroke();
      }
      // Zinnen
      ctx.fillStyle = '#b6b0a4';
      for (let i = -2; i <= 2; i++) {
        ctx.fillRect(i * 5.4 - 2.4, -86, 4.8, 9);
      }
      ctx.fillStyle = 'rgba(60, 54, 46, .3)';
      ctx.fillRect(-11, -78, 22, 3);
      // Schießscharte
      ctx.fillStyle = '#241d16';
      ctx.fillRect(-2.6, -58, 5.2, 12);
      // Wimpel
      banner(ctx, 0, -86, 11, 9, c.main, 0.7, time);
      break;
    }
    case 'siegeWorkshop': {
      stonePlinth(ctx, 92, 12, '#8c867c');
      wallBlock(ctx, -36, -30, 72, 20, '#96764f');
      hipRoof(ctx, 0, -48, 82, 22, { top: '#6f6559', mid: '#5a5148', low: '#3b352e', ridge: '#857a6c' }, { rows: 5, ridge: 0.4 });
      // Offene Werkstattfront
      ctx.fillStyle = '#2f2418';
      roundRect(ctx, -14, -26, 28, 26, 2);
      ctx.fill();
      ctx.strokeStyle = '#7d5c38';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-14, -26);
      ctx.lineTo(-14, 0);
      ctx.moveTo(14, -26);
      ctx.lineTo(14, 0);
      ctx.stroke();
      // Rammbock im Bau
      ctx.save();
      ctx.translate(40, -14);
      ctx.rotate(-0.05);
      ctx.fillStyle = '#8a6138';
      roundRect(ctx, -14, -8, 28, 8, 3);
      ctx.fill();
      ctx.fillStyle = '#6b4a2a';
      ctx.beginPath();
      ctx.arc(-9, 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(9, 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6d737a';
      ctx.beginPath();
      ctx.moveTo(14, -7);
      ctx.lineTo(20, -5);
      ctx.lineTo(20, -1);
      ctx.lineTo(14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Holzstapel links
      ctx.fillStyle = '#8a6138';
      roundRect(ctx, -48, -6, 16, 6, 3);
      ctx.fill();
      ctx.fillStyle = '#c9a878';
      ellipse(ctx, -32, -3, 1.4, 3);
      banner(ctx, -30, -46, 12, 10, c.main, 1.6, time);
      break;
    }
    case 'wonder': {
      // Stufenfundament
      stonePlinth(ctx, 148, 18, '#b0a98f');
      stonePlinth(ctx, 124, 12, '#c2baa0');
      stonePlinth(ctx, 100, 10, '#d2c9ac');
      // Säulenreihe
      for (let i = -2; i <= 2; i++) {
        const x = i * 24;
        const col = ctx.createLinearGradient(x - 7, 0, x + 7, 0);
        col.addColorStop(0, '#f4ecd4');
        col.addColorStop(0.5, '#e2d7b8');
        col.addColorStop(1, '#b3a88c');
        ctx.fillStyle = col;
        ctx.fillRect(x - 6, -84, 12, 42);
        ctx.fillStyle = '#efe6cf';
        ctx.fillRect(x - 8, -88, 16, 5);
        ctx.fillStyle = 'rgba(120, 104, 76, .28)';
        ctx.fillRect(x + 2, -84, 4, 42);
      }
      // Architrav
      ctx.fillStyle = '#ddd2b4';
      ctx.fillRect(-60, -100, 120, 13);
      ctx.fillStyle = 'rgba(150, 132, 100, .35)';
      ctx.fillRect(-60, -90, 120, 3);
      // Giebeldreieck
      ctx.fillStyle = '#e8ddc0';
      ctx.beginPath();
      ctx.moveTo(-64, -100);
      ctx.lineTo(0, -122);
      ctx.lineTo(64, -100);
      ctx.closePath();
      ctx.fill();
      // Teamfarbene Giebelverzierung
      ctx.fillStyle = c.main;
      ctx.beginPath();
      ctx.moveTo(-64, -100);
      ctx.lineTo(0, -122);
      ctx.lineTo(0, -100);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = withAlpha(c.main, 0.45);
      ctx.beginPath();
      ctx.moveTo(0, -122);
      ctx.lineTo(64, -100);
      ctx.lineTo(0, -100);
      ctx.closePath();
      ctx.fill();
      // Kuppel
      const dome = ctx.createLinearGradient(-14, -134, 14, -110);
      dome.addColorStop(0, '#fdf8e4');
      dome.addColorStop(0.6, '#efe2bc');
      dome.addColorStop(1, '#c3b487');
      ctx.fillStyle = dome;
      ctx.beginPath();
      ctx.arc(0, -110, 16, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 252, 236, .8)';
      ctx.fillRect(-16, -111, 32, 3);
      // Leuchtkugel mit Halo
      const pulse = 0.6 + Math.sin(time * 2.4) * 0.25;
      const halo = ctx.createRadialGradient(0, -134, 1, 0, -134, 26);
      halo.addColorStop(0, `rgba(255, 240, 170, ${0.85 * pulse + 0.15})`);
      halo.addColorStop(0.45, `rgba(255, 214, 120, ${0.35 * pulse})`);
      halo.addColorStop(1, 'rgba(255, 200, 90, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -134, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffdf2';
      ctx.beginPath();
      ctx.arc(0, -134, 6.5, 0, Math.PI * 2);
      ctx.fill();
      banner(ctx, 0, -142, 15, 12, c.main, 0.3, time);
      break;
    }
    default:
      stonePlinth(ctx, 60, 10, '#8f8a80');
      wallBlock(ctx, -26, -28, 52, 18, '#a98354');
      hipRoof(ctx, 0, -44, 62, 18, { top: '#a4723c', mid: '#8a5c2e', low: '#63401f', ridge: '#b98a52' }, { rows: 4 });
  }
  ctx.restore();
}

// Vorschau eines Bauplatzes.
export function drawBlueprint(ctx, type, color, valid) {
  const def = BUILDINGS[type];
  const w = def.w * 64, h = def.h * 64;
  ctx.save();
  const tone = valid ? '#9ee37a' : '#e6604f';
  // Fläche
  const g = ctx.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, withAlpha(valid ? '#9ee37a' : '#e6604f', 0.06));
  g.addColorStop(1, withAlpha(valid ? '#9ee37a' : '#e6604f', 0.22));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 8, 0);
  ctx.lineTo(w / 2 - 8, 0);
  ctx.lineTo(w / 2 + 6, -h * 0.72);
  ctx.lineTo(-w / 2 - 6, -h * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = tone;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.lineDashOffset = -(Date.now() / 90) % 16;
  ctx.stroke();
  // Baufeld
  ctx.setLineDash([4, 5]);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = withAlpha(valid ? '#d9ffc8' : '#ffd0c8', 0.6);
  ctx.strokeRect(-w / 2, -h, w, h);
  ctx.restore();
}

export { mulberry, mix };

// ---------------------------------------------------------------- Isometrie
// Gebäude in echter 2:1-Ansicht: zwei sichtbare Wandseiten und eine
// Dachfläche, die als Raute nach hinten läuft. Alle Maße in Sprite-Einheiten;
// die Umrechnung von Kacheln auf Bildpunkte macht der Aufrufer.
//
// Achsen: isoX nach rechts-unten (Südost), isoY nach links-unten (Südwest),
// beide je halbe Rautenbreite. Höhe zeigt nach oben (negatives y).

const FACING = {
  // Wandflächen: links die Nordwest-Fassade, rechts die Nordost-Fassade.
  left: (hex) => shade(hex, -0.16),
  right: (hex) => shade(hex, -0.34),
};

/**
 * Ein Haus in isometrischer 2:1-Ansicht.
 *
 * Grundriss ist eine Raute mit den Ecken Nord (0,-by), Ost (bx,0),
 * Süd (0,by) und West (-bx,0). Von der Kamera (Blick von Süd) sieht man die
 * beiden vorderen Wandquadrate — Süd→West links, Süd→Ost rechts — und ein
 * Satteldach, dessen First parallel zur Nordost-Kante läuft. Senkrechte
 * Kanten stehen im Bild senkrecht; an den Wänden entlang laufen Geraden mit
 * Steigung 1/2 (daher die 2:1-Raute).
 */
function isoHouse(c, opt) {
  const {
    bx, by, h, wall = '#c2a273', roof = { top: '#d7a55f', low: '#8e5f2c' },
    plinth = null, windows = 2, door = true, roofH = null,
  } = opt;
  const rh = roofH == null ? h * 0.62 : roofH;
  const N = { x: 0, y: -by }, E = { x: bx, y: 0 }, S = { x: 0, y: by }, W = { x: -bx, y: 0 };

  // Sockel: flache Raute, etwas größer als das Haus
  if (plinth) {
    c.beginPath();
    c.moveTo(0, N.y - 4);
    c.lineTo(E.x + 4, E.y);
    c.lineTo(0, S.y + 4);
    c.lineTo(W.x - 4, W.y);
    c.closePath();
    c.fillStyle = plinth;
    c.fill();
  }

  // Linke Wand (Süd→West) und rechte Wand (Süd→Ost)
  const wallFace = (from, to, tone) => {
    c.beginPath();
    c.moveTo(from.x, from.y);
    c.lineTo(to.x, to.y);
    c.lineTo(to.x, to.y - h);
    c.lineTo(from.x, from.y - h);
    c.closePath();
    const g = c.createLinearGradient(from.x, from.y - h, to.x, to.y);
    g.addColorStop(0, shade(tone, 0.1));
    g.addColorStop(1, shade(tone, -0.12));
    c.fillStyle = g;
    c.fill();
  };
  wallFace(S, W, FACING.left(wall));
  wallFace(S, E, FACING.right(wall));

  // Mauerfugen auf beiden Flächen
  c.save();
  c.globalAlpha = 0.16;
  c.strokeStyle = '#40301e';
  c.lineWidth = 0.7;
  for (let i = 1; i < 4; i++) {
    const t = i / 4;
    const lx = S.x + (W.x - S.x) * t, ly = S.y + (W.y - S.y) * t - h;
    c.beginPath();
    c.moveTo(lx, ly);
    c.lineTo(lx, ly + h);
    const rx = S.x + (E.x - S.x) * t, ry = S.y + (E.y - S.y) * t - h;
    c.moveTo(rx, ry);
    c.lineTo(rx, ry + h);
    c.stroke();
  }
  c.restore();

  // Fenster: Rechtecke, die der Wandneigung folgen (Steigung ±1/2)
  const windowOn = (side, t, wf = 0.28) => {
    const from = S, to = side === 'left' ? W : E;
    const x = from.x + (to.x - from.x) * t;
    const y = from.y + (to.y - from.y) * t;
    const ww = bx * wf, wh = h * 0.34;
    c.save();
    c.translate(x, y - h * 0.62);
    c.transform(1, side === 'left' ? -0.5 : 0.5, 0, 1, 0, 0);
    c.fillStyle = 'rgba(255, 226, 152, .92)';
    c.fillRect(-ww / 2, -wh / 2, ww, wh);
    c.fillStyle = 'rgba(74, 48, 24, .55)';
    c.fillRect(-ww / 2 - 0.8, -wh / 2 - 1, ww + 1.6, 1.6);
    c.fillRect(-ww / 2 - 0.8, wh / 2 - 0.6, ww + 1.6, 1.6);
    c.restore();
  };
  for (let i = 0; i < windows; i++) {
    const t = 0.3 + (i + 0.4) * (0.5 / Math.max(1, windows));
    windowOn('left', t);
    windowOn('right', t);
  }

  // Tür in der rechten Wand, nahe der Vorderecke
  if (door) {
    c.save();
    const t = 0.22;
    c.translate(S.x + (E.x - S.x) * t, S.y + (E.y - S.y) * t);
    c.transform(1, 0.5, 0, 1, 0, 0);
    const dw = bx * 0.22, dh = h * 0.56;
    c.fillStyle = 'rgba(58, 38, 20, .92)';
    c.fillRect(-dw / 2, -dh, dw, dh);
    c.fillStyle = 'rgba(255, 226, 160, .14)';
    c.fillRect(-dw / 2, -dh, dw, dh * 0.1);
    c.restore();
  }

  // Satteldach: Traufen an Südost- und Südwest-Kante, First parallel NO
  const up = (p) => ({ x: p.x, y: p.y - h });
  const Nu = up(N), Eu = up(E), Su = up(S), Wu = up(W);
  // Firstpunkte: Mitte der Nordwest-Kante und Mitte der Südost-Kante, angehoben
  const ridgeNW = { x: (Nu.x + Wu.x) / 2, y: (Nu.y + Wu.y) / 2 - rh };
  const ridgeSE = { x: (Su.x + Eu.x) / 2, y: (Su.y + Eu.y) / 2 - rh };

  // Dachfläche links: Traufe Südwest (Su→Wu) mit First
  const faceRoof = (a, b, top1, top2, toneA, toneB) => {
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.lineTo(top2.x, top2.y);
    c.lineTo(top1.x, top1.y);
    c.closePath();
    const g = c.createLinearGradient(top1.x, top1.y, a.x, a.y + 6);
    g.addColorStop(0, toneA);
    g.addColorStop(1, toneB);
    c.fillStyle = g;
    c.fill();
  };
  // linke Fläche (Südwest-Traufe)
  faceRoof(Su, Wu, ridgeSE, ridgeNW, shade(roof.top, 0.06), roof.low);
  // rechte Fläche (Südost-Traufe), dunkler: Licht von links oben
  faceRoof(Su, Eu, ridgeSE, ridgeNW, shade(roof.top, -0.16), shade(roof.low, -0.2));

  // Giebeldreiecke an Nordwest- und Südost-Seite (Wand bis First)
  const gable = (p1, p2, tip, tone) => {
    c.beginPath();
    c.moveTo(p1.x, p1.y);
    c.lineTo(p2.x, p2.y);
    c.lineTo(tip.x, tip.y);
    c.closePath();
    c.fillStyle = tone;
    c.fill();
  };
  gable(Wu, Nu, ridgeNW, shade(wall, -0.1));
  gable(Su, Eu, ridgeSE, shade(wall, -0.08));

  // Firstkante
  c.strokeStyle = 'rgba(255, 238, 196, .45)';
  c.lineWidth = 1.3;
  c.beginPath();
  c.moveTo(ridgeNW.x, ridgeNW.y);
  c.lineTo(ridgeSE.x, ridgeSE.y);
  c.stroke();
  // Traufkanten etwas abdunkeln
  c.strokeStyle = 'rgba(48, 30, 14, .35)';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(Su.x, Su.y); c.lineTo(Wu.x, Wu.y);
  c.moveTo(Su.x, Su.y); c.lineTo(Eu.x, Eu.y);
  c.stroke();

  // Schindelreihen auf beiden Dachflächen
  c.save();
  c.globalAlpha = 0.18;
  c.strokeStyle = '#3a2412';
  c.lineWidth = 0.8;
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const aMix = { x: Su.x + (Wu.x - Su.x) * 1, y: Su.y + (Wu.y - Su.y) * 1 };
    // Linien parallel zur Traufe zwischen Traufe und First
    const p1 = { x: Su.x + (ridgeSE.x - Su.x) * t, y: Su.y + (ridgeSE.y - Su.y) * t };
    const p2 = { x: Wu.x + (ridgeNW.x - Wu.x) * t, y: Wu.y + (ridgeNW.y - Wu.y) * t };
    c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y); c.stroke();
    const p3 = { x: Su.x + (ridgeSE.x - Su.x) * t, y: Su.y + (ridgeSE.y - Su.y) * t };
    const p4 = { x: Eu.x + (ridgeNW.x - Eu.x) * t, y: Eu.y + (ridgeNW.y - Eu.y) * t };
    c.beginPath(); c.moveTo(p3.x, p3.y); c.lineTo(p4.x, p4.y); c.stroke();
  }
  c.restore();
  return { top: ridgeNW.y, bx, by, h, rh };
}

/**
 * Gebäude in isometrischer Ansicht. Ersetzt die frontale Zeichnung: jedes
 * Gebäude steht auf einem Kachelfeld, hat zwei sichtbare Wandseiten und ein
 * Dach, das den Platz nach hinten ausfüllt.
 * opts.spanX / opts.spanY = halbe Feldbreite/-tiefe in Bildpunkten.
 */
export function drawBuildingIso(ctx, type, playerColor, time, opts = {}) {
  const c = playerColor || { main: '#5aa9e6', dark: '#2b6ea8', light: '#bfe2ff' };
  const spanX = Math.max(26, (opts.spanX || 44) * 0.86);
  const spanY = Math.max(18, (opts.spanY || 34) * 0.86);
  ctx.save();
  switch (type) {
    case 'townCenter': {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: 46, wall: '#c9b795', plinth: '#a49c8e',
        roof: { top: '#d8a761', low: '#8c5c2a' }, windows: 3, roofH: 40,
      });
      // Seitenturm mit Spitzdach, links an der Wand
      ctx.save();
      ctx.translate(-spanX * 0.78, -spanY * 0.45);
      isoHouse(ctx, {
        bx: 16, by: 13, h: 64, wall: '#b3a68d', plinth: '#968e80',
        roof: { top: '#c25a43', low: '#6d2c22' }, windows: 1, door: false, roofH: 22,
      });
      // Fahne auf dem Turm
      ctx.fillStyle = c.main;
      ctx.fillRect(-1, -108, 2, 18);
      ctx.beginPath();
      ctx.moveTo(1, -108);
      ctx.lineTo(17, -103);
      ctx.lineTo(1, -98);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Rauch
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#e8e2d4';
      for (let i = 0; i < 3; i++) {
        const t = ((time * 0.24 + i / 3) % 1);
        ctx.beginPath();
        ctx.ellipse(spanX * 0.25 + t * 10, -76 - t * 34, 5 + t * 8, 4 + t * 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      break;
    }
    case 'house': {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: 24, wall: '#c8aa79', plinth: '#8f8a80',
        roof: { top: '#c98a55', low: '#7d4a24' }, windows: 2, roofH: 22,
      });
      break;
    }
    case 'farm': {
      isoHouse(ctx, {
        bx: spanX * 0.8, by: spanY * 0.8, h: 18, wall: '#b9985f', plinth: '#7f7449',
        roof: { top: '#c8b05a', low: '#7d6a2a' }, windows: 1, roofH: 16,
      });
      // Feldstreifen davor
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = '#d8c266';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 4; i++) {
        const t = 0.2 + i * 0.2;
        ctx.beginPath();
        ctx.moveTo(-spanX * 0.9, spanY * t);
        ctx.lineTo(spanX * 0.9, spanY * (t + 0.35));
        ctx.stroke();
      }
      ctx.restore();
      break;
    }
    case 'lumberCamp':
    case 'miningCamp': {
      isoHouse(ctx, {
        bx: spanX * 0.92, by: spanY * 0.92, h: 16, wall: '#a98354', plinth: '#7d6a52',
        roof: { top: type === 'lumberCamp' ? '#8f7a4a' : '#8d8a86', low: '#5d4a2c' },
        windows: 1, roofH: 14,
      });
      // Holzstapel bzw. Steinhaufen daneben
      ctx.save();
      ctx.fillStyle = type === 'lumberCamp' ? '#8a6234' : '#9a958c';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(-spanX * 0.55 + i * 7, spanY * 0.55, 6, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      break;
    }
    case 'barracks':
    case 'stable':
    case 'siegeWorkshop': {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: 30, wall: '#b9a480', plinth: '#8c8273',
        roof: { top: '#a8a08f', low: '#5f5a4d' }, windows: 2, roofH: 20,
      });
      // Wimpel am First
      ctx.fillStyle = c.main;
      ctx.beginPath();
      ctx.moveTo(spanX * 0.3, -62);
      ctx.lineTo(spanX * 0.3 + 14, -58);
      ctx.lineTo(spanX * 0.3, -54);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'blacksmith': {
      isoHouse(ctx, {
        bx: spanX * 0.9, by: spanY * 0.9, h: 22, wall: '#a89078', plinth: '#7a6a58',
        roof: { top: '#8d7a68', low: '#4e4034' }, windows: 1, roofH: 16,
      });
      // glühende Esse
      ctx.save();
      const glow = ctx.createRadialGradient(spanX * 0.4, spanY * 0.3, 0, spanX * 0.4, spanY * 0.3, 26);
      glow.addColorStop(0, 'rgba(255, 150, 60, .55)');
      glow.addColorStop(1, 'rgba(255, 120, 40, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(-spanX, -20, spanX * 2, spanY * 2 + 20);
      ctx.restore();
      break;
    }
    case 'tower': {
      isoHouse(ctx, {
        bx: spanX * 0.72, by: spanY * 0.72, h: 66, wall: '#a9a294', plinth: '#8a8378',
        roof: { top: '#b3533f', low: '#5f2a20' }, windows: 1, door: false, roofH: 22,
      });
      break;
    }
    case 'wonder': {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: 74, wall: '#d3c49f', plinth: '#a59c86',
        roof: { top: '#e0c078', low: '#8a6a2c' }, windows: 4, roofH: 46,
      });
      ctx.save();
      ctx.fillStyle = 'rgba(255, 236, 178, .85)';
      ctx.beginPath();
      ctx.ellipse(0, -150, 7, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }
    default: {
      isoHouse(ctx, { bx: spanX, by: spanY, h: 22, wall: '#bda57f', roof: { top: '#b08a5c', low: '#6b4a2a' }, windows: 1, roofH: 18 });
    }
  }
  // Bodenschatten: dunkle Raute unter dem Bau
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = 'rgba(18, 22, 12, .26)';
  ctx.beginPath();
  ctx.ellipse(0, spanY * 0.35, spanX * 1.02, spanY * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}
