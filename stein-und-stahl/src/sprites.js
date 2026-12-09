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
  // EIN Grundton für alle vier Varianten. Vorher hatte jede Variante einen
  // eigenen Ton; da die Kacheln ihre Variante auswürfeln, lag über der Karte
  // ein Schachbrett aus hellen und dunklen Quadraten.
  ctx.fillStyle = '#74953e';
  ctx.fillRect(0, 0, ts, ts);

  // Alles, was über den Kachelrand ragt, an allen neun Positionen zeichnen.
  // Nur so ist die Kachel wirklich nahtlos: sonst häufen sich die Halme am
  // Rand und die Kachelkanten bleiben als Gitter sichtbar.
  const wrapped = (draw) => {
    for (const ox of [-ts, 0, ts]) {
      for (const oy of [-ts, 0, ts]) {
        ctx.save();
        ctx.translate(ox, oy);
        draw();
        ctx.restore();
      }
    }
  };

  // Keine Flecken in der Kachel: jede Fläche, die größer als ein paar Pixel
  // ist, wiederholt sich alle 64 Bildpunkte und wird als Muster gelesen. Die
  // großflächige Variation macht ausschließlich die Makro-Textur, die es je
  // Karte nur einmal gibt.

  // Weniger Einzelstriche, dafür echte Büschel: die alten Striche waren so
  // kurz, dass die Fläche aus der Spielhöhe wie ein glatter Rasen wirkte.
  const tufts = 150 + variant * 14;
  for (let i = 0; i < tufts; i++) {
    const x = r() * ts, y = r() * ts;
    const tone = r();
    const col = tone > 0.74 ? '#9dc158' : tone > 0.42 ? '#7aa03e' : tone > 0.18 ? '#557a2a' : '#3c5c1a';
    const len = ts * (0.012 + r() * 0.016);
    const lean = (r() - 0.5) * ts * 0.012;
    const w = ts * 0.009;
    ctx.fillStyle = col;
    wrapped(() => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + lean, y - len);
      ctx.lineTo(x + w + lean, y - len);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
    });
  }
  // Vereinzelte helle Sandkörner und dunkle Erdpünktchen.
  for (let i = 0; i < 22; i++) {
    const x = Math.floor(r() * ts), y = Math.floor(r() * ts), sz = Math.max(1, ts * 0.012);
    // Fast alles dunkel: helle Pünktchen lasen sich wie Blüten und machten den
    // Rasen unruhig.
    ctx.fillStyle = r() > 0.85 ? '#a8b46e' : '#41571f';
    wrapped(() => ctx.fillRect(x, y, sz, sz));
  }

  // Grasbüschel: zwei bis vier dünne Halme, hell auf dunkel. Ein breiter
  // Fächer mit Schattenfächer las sich aus der Spielhöhe als dunkler Klecks
  // („Vogelfuß"), deshalb wieder schmal — aber länger als die alten Striche.
  const clumps = 5 + variant;
  for (let i = 0; i < clumps; i++) {
    const cx = r() * ts, cy = r() * ts;
    const halms = [];
    const n = 2 + Math.floor(r() * 3);
    for (let b = 0; b < n; b++) {
      const t = n === 1 ? 0 : b / (n - 1) - 0.5;
      halms.push([
        t * ts * 0.05,
        ts * (0.045 + r() * 0.035),
        t * ts * 0.05 + (r() - 0.5) * ts * 0.012,
      ]);
    }
    // Nur gut ein Drittel der Büschel ist hell. Vorher war jedes zweite hell,
    // und aus der Spielhöhe lag dadurch ein gleichmäßiger Tupfenteppich auf
    // der Wiese.
    if (r() > 0.62) continue;
    const light = r() > 0.72;
    wrapped(() => {
      ctx.strokeStyle = light ? '#95b45f' : '#5c7d2c';
      ctx.lineWidth = Math.max(1, ts * 0.009);
      ctx.lineCap = 'round';
      for (const [bx, h, lean] of halms) {
        ctx.beginPath();
        ctx.moveTo(cx + bx, cy);
        ctx.quadraticCurveTo(cx + bx + lean * 0.4, cy - h * 0.6, cx + bx + lean, cy - h);
        ctx.stroke();
      }
    });
  }

  // Feiner Kies/Blütenstaub
  for (let i = 0; i < 5; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * 0.006;
    ctx.fillStyle = 'rgba(246, 240, 200, .35)';
    wrapped(() => {
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    });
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
  // Großflächige Flecken: die einzige Stelle, an der sich der Boden über die
  // ganze Karte unterscheidet. Vier harte Tonstufen, unregelmäßige Ränder,
  // kein Verlauf — alte Karten waren gemalt, nicht weichgezeichnet.
  // Überwiegend Helligkeit, nur ein Hauch Grün: die Textur liegt über Gras
  // UND Erde, und rein grüne Flecken zogen braune Wege ins Grünliche.
  const tones = ['rgba(255, 255, 255, .13)', 'rgba(0, 0, 0, .12)',
    'rgba(214, 230, 130, .12)', 'rgba(44, 66, 22, .10)'];
  for (let i = 0; i < Math.max(140, size * 7); i++) {
    const x = r() * px, y = r() * px;
    const rad = px * (0.025 + r() * 0.07);
    const fill = tones[Math.floor(r() * tones.length)];
    const sides = 7 + Math.floor(r() * 6);
    const pts = [];
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      const rr = rad * (0.45 + r() * 0.85);
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    ctx.fillStyle = fill;
    ctx.beginPath();
    pts.forEach(([ux, uy], k) => (k ? ctx.lineTo(x + ux, y + uy) : ctx.moveTo(x + ux, y + uy)));
    ctx.closePath();
    ctx.fill();
    // Saum: einzelne Pixel lösen sich vom Fleck, damit kein glatter Rand steht.
    for (let k = 0; k < rad; k++) {
      const a = r() * Math.PI * 2;
      const rr = rad * (0.8 + r() * 0.45);
      ctx.fillRect(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1.6, 1.6);
    }
  }
  return canvas;
}

export function drawDirtTile(ctx, ts, seed = 5) {
  const r = mulberry(seed);
  // Flache Basis: die Flächenvariation kommt aus der Makro-Textur, damit
  // aneinandergrenzende Erdkacheln keine sichtbaren Kanten zeigen.
  ctx.fillStyle = '#8d7048';
  ctx.fillRect(0, 0, ts, ts);

  // Alles, was über den Rand ragt, an allen neun Positionen zeichnen — sonst
  // wiederholt sich das Muster alle 64 Bildpunkte und wird als Gitter gelesen.
  const wrapped = (draw) => {
    for (const ox of [-ts, 0, ts]) {
      for (const oy of [-ts, 0, ts]) {
        ctx.save();
        ctx.translate(ox, oy);
        draw();
        ctx.restore();
      }
    }
  };

  // Erdschollen: kantige Stücke in zwei Tonstufen, hart abgesetzt. Weiche
  // Kreise sahen aus wie Flecken auf einem Foto, nicht wie gemalte Erde.
  for (let i = 0; i < 26; i++) {
    const x = r() * ts, y = r() * ts;
    const w = ts * (0.02 + r() * 0.05), h = ts * (0.014 + r() * 0.03);
    const a = r() * Math.PI;
    const light = r() > 0.5;
    const col = light ? 'rgba(176, 146, 100, .55)' : 'rgba(104, 82, 50, .5)';
    wrapped(() => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x - w, y);
      ctx.lineTo(x, y - h);
      ctx.lineTo(x + w, y - h * 0.2);
      ctx.lineTo(x + w * 0.3, y + h);
      ctx.closePath();
      ctx.fill();
      // Schattenkante unten
      ctx.strokeStyle = 'rgba(84, 62, 34, .45)';
      ctx.lineWidth = Math.max(1, ts * 0.01);
      ctx.beginPath();
      ctx.moveTo(x - w, y);
      ctx.lineTo(x + w * 0.3, y + h);
      ctx.stroke();
    });
    void a;
  }

  // Rillen: kurze Furchen, NICHT über die ganze Kachel. Die alten Linien liefen
  // von Rand zu Rand und zogen sich als Bänder durch die ganze Karte.
  for (let i = 0; i < 4; i++) {
    const x = r() * ts, y = r() * ts;
    const len = ts * (0.18 + r() * 0.26);
    const bend = (r() - 0.5) * ts * 0.05;
    const dark = r() > 0.45;
    wrapped(() => {
      ctx.strokeStyle = dark ? 'rgba(88, 66, 38, .4)' : 'rgba(186, 158, 112, .35)';
      ctx.lineWidth = Math.max(1, ts * (0.008 + r() * 0.008));
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + bend, x + len, y + bend * 0.4);
      ctx.stroke();
    });
  }

  // Kiesel: harter Kern, dunkler Rand, heller Glanzpunkt.
  for (let i = 0; i < 9; i++) {
    const x = r() * ts, y = r() * ts, sc = ts * (0.012 + r() * 0.014);
    wrapped(() => {
      ctx.fillStyle = 'rgba(74, 58, 36, .4)';
      ellipse(ctx, x, y + sc * 0.45, sc * 1.1, sc * 0.6);
      ctx.fillStyle = '#b4a68f';
      ellipse(ctx, x, y, sc, sc * 0.7);
      ctx.fillStyle = 'rgba(226, 216, 196, .8)';
      ellipse(ctx, x - sc * 0.25, y - sc * 0.25, sc * 0.5, sc * 0.32);
    });
  }
}

export function drawWaterTile(ctx, ts, seed = 9) {
  const r = mulberry(seed);
  // Ruhige Fläche: ein Grundton, zwei kaum abgesetzte Bahnen, darauf kurze
  // Wellenstriche. Kantige Flecken in mehreren Tönen sahen aus wie Tarnstoff
  // und wiederholten sich alle 64 Bildpunkte als Muster.
  ctx.fillStyle = '#2f6279';
  ctx.fillRect(0, 0, ts, ts);
  ctx.fillStyle = '#2a5a70';
  ctx.fillRect(0, ts * 0.58, ts, ts * 0.42);
  ctx.fillStyle = '#346a82';
  ctx.fillRect(0, 0, ts, ts * 0.12);

  const wrapped = (draw) => {
    for (const ox of [-ts, 0, ts]) {
      for (const oy of [-ts, 0, ts]) {
        ctx.save();
        ctx.translate(ox, oy);
        draw();
        ctx.restore();
      }
    }
  };

  // Wellenstriche: kurze Bögen mit hellem Kern, versetzt gestreut.
  for (let i = 0; i < 9; i++) {
    const x = r() * ts, y = r() * ts;
    const len = ts * (0.1 + r() * 0.14);
    const lift = ts * 0.01;
    const bright = r() > 0.42;
    wrapped(() => {
      ctx.strokeStyle = bright ? 'rgba(198, 232, 242, .5)' : 'rgba(140, 190, 210, .34)';
      ctx.lineWidth = Math.max(1, ts * 0.012);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y - lift, x + len, y);
      ctx.stroke();
    });
  }
  // Ein paar dunkle Kräuselungen darunter, damit die Fläche Tiefe bekommt.
  for (let i = 0; i < 4; i++) {
    const x = r() * ts, y = r() * ts, len = ts * (0.08 + r() * 0.1);
    wrapped(() => {
      ctx.strokeStyle = 'rgba(28, 70, 88, .45)';
      ctx.lineWidth = Math.max(1, ts * 0.012);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y - ts * 0.008);
      ctx.stroke();
    });
  }
}

// Felsfläche: steiniger Boden mit Platten, Rissen und Moos. Ein einzelnes
// Felsgebiet soll wie eine zusammenhängende Felsader wirken, nicht wie ein
// Raster aus Einzelblöcken.
export function drawRockTile(ctx, ts, seed = 3) {
  const r = mulberry(seed);
  // Flacher Grundton. Vorher lag ein Diagonalverlauf über der Kachel: auf
  // einer Felsader sah man dadurch jede Kachel als eigenes Quadrat.
  ctx.fillStyle = '#7b756a';
  ctx.fillRect(0, 0, ts, ts);
  const wrapped = (draw) => {
    for (const ox of [-ts, 0, ts]) {
      for (const oy of [-ts, 0, ts]) {
        ctx.save();
        ctx.translate(ox, oy);
        draw();
        ctx.restore();
      }
    }
  };

  // Geröll: kantige Splitter, hart beschattet (Licht oben links, Schatten
  // unten rechts) statt weicher Farbtupfer.
  for (let i = 0; i < 20; i++) {
    const x = r() * ts, y = r() * ts;
    const w = ts * (0.02 + r() * 0.05), h = w * (0.5 + r() * 0.6);
    const tilt = (r() - 0.5) * 0.8;
    wrapped(() => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      ctx.fillStyle = '#5f594f';
      ctx.beginPath();
      ctx.moveTo(-w, h * 0.3);
      ctx.lineTo(-w * 0.5, -h * 0.6);
      ctx.lineTo(w * 0.5, -h * 0.5);
      ctx.lineTo(w, h * 0.35);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = r() > 0.5 ? '#9d968a' : '#8a8479';
      ctx.beginPath();
      ctx.moveTo(-w * 0.85, h * 0.15);
      ctx.lineTo(-w * 0.45, -h * 0.45);
      ctx.lineTo(w * 0.4, -h * 0.35);
      ctx.lineTo(w * 0.75, h * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  // Gesteinsplatten: flache Vielecke, an denen man den Fels als Fels liest.
  // Kein Verlauf — zwei harte Flächen je Platte.
  const plates = 3;
  for (let i = 0; i < plates; i++) {
    const cx = r() * ts, cy = r() * ts;
    const w = ts * (0.2 + r() * 0.22), h = w * (0.45 + r() * 0.3);
    const rot = (r() - 0.5) * 0.9;
    wrapped(() => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = '#6b6559';
      ctx.beginPath();
      ctx.moveTo(-w / 2, h * 0.12);
      ctx.lineTo(-w * 0.26, -h / 2);
      ctx.lineTo(w * 0.24, -h * 0.42);
      ctx.lineTo(w / 2, h * 0.1);
      ctx.lineTo(w * 0.14, h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#918a7d';
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, h * 0.06);
      ctx.lineTo(-w * 0.22, -h * 0.36);
      ctx.lineTo(w * 0.2, -h * 0.3);
      ctx.lineTo(w * 0.4, h * 0.05);
      ctx.lineTo(w * 0.1, h * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  // Risse: kurze Knicke, nicht über die ganze Kachel.
  for (let i = 0; i < 3; i++) {
    const x = r() * ts, y = r() * ts;
    const l1 = ts * (0.06 + r() * 0.1), l2 = ts * (0.05 + r() * 0.08);
    const sx = (r() - 0.5), sy = 0.5 + r() * 0.4;
    wrapped(() => {
      ctx.strokeStyle = 'rgba(54, 50, 44, .45)';
      ctx.lineWidth = Math.max(1, ts * 0.009);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + sx * l1, y + sy * l1);
      ctx.lineTo(x + sx * l1 - sy * l2 * 0.6, y + sy * l1 + sx * l2 * 0.6);
      ctx.stroke();
    });
  }

  // Moos in den Ritzen: harte kleine Flecken, zwei Töne.
  for (let i = 0; i < 6; i++) {
    const x = r() * ts, y = r() * ts, rad = ts * (0.012 + r() * 0.02);
    wrapped(() => {
      ctx.fillStyle = i % 2 ? '#5e7a35' : '#4b6629';
      ctx.beginPath();
      ctx.ellipse(x, y, rad * 1.4, rad, r() * 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}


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

// Kronenmasse: alle Ballen in EINER Bahn, damit keine Kugelränder im Laub
// stehen. Erst dunkle Kontur, dann Mittenton, dann eine harte Lichtbahn links
// oben, zuletzt Blattpixel und Randkerben — so lesen sich die Bäume als
// gemalte Masse wie in den Originalen, nicht als Blasen.
function crownMass(ctx, s, blobs, mid, dark) {
  const path = (dx, dy) => {
    ctx.beginPath();
    for (const [bx, by, br] of blobs) {
      ctx.moveTo(bx * s + br * s + (dx || 0), by * s + (dy || 0));
      ctx.arc(bx * s + (dx || 0), by * s + (dy || 0), br * s, 0, Math.PI * 2);
    }
  };
  // Kontur, Mittenton
  path(0, 0);
  ctx.fillStyle = dark;
  ctx.fill();
  path(0, 0);
  ctx.fillStyle = mid;
  ctx.fill();
  ctx.save();
  path(0, 0);
  ctx.clip();
  // Lichtseite als Sichel: dieselbe Krone, nur nach oben links versetzt —
  // dadurch folgt die helle Kante genau dem Laubrand. Frei gesetzte Flecken
  // oder Kappen lasen sich als weiße Blobs mitten im Baum.
  path(-s * 0.05, -s * 0.06);
  ctx.fillStyle = shade(mid, 0.16);
  ctx.fill();
  // Schattenseite unten rechts
  path(s * 0.07, s * 0.085);
  ctx.fillStyle = shade(mid, -0.3);
  ctx.fill();
  // Blattpixel nur als feine Textur
  for (let i = 0; i < 18; i++) {
    const a = i * 2.399, rad = s * (0.05 + (i % 6) * 0.04);
    const px2 = Math.cos(a) * rad * 1.5, py2 = -s * 0.72 + Math.sin(a) * rad;
    ctx.fillStyle = i % 4 === 0 ? shade(mid, 0.3) : shade(mid, -0.3);
    ctx.fillRect(px2, py2, 1.1, 1.1);
  }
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
    // Der Stamm war ein langer heller Pfahl unter dem Baum; jetzt nur noch
    // ein Stück, das der unterste Nadelring fast verdeckt.
    ctx.fillStyle = '#4a3423';
    ctx.fillRect(-s * 0.035, -s * 0.3, s * 0.07, s * 0.3);
    ctx.fillStyle = 'rgba(30, 22, 14, .3)';
    ctx.fillRect(0, -s * 0.3, s * 0.035, s * 0.3);
    for (let i = 0; i < 4; i++) {
      const y = -s * (0.26 + i * 0.22);
      const w = s * (0.72 - i * 0.14);
      const h = s * 0.34;
      // Zwei harte Stufen je Nadelring statt eines Verlaufs.
      ctx.fillStyle = '#1e4420';
      ctx.beginPath();
      ctx.moveTo(0, y - h);
      ctx.bezierCurveTo(w * 0.2, y - h * 0.4, w * 0.44, y - h * 0.1, w * 0.5, y + s * 0.02);
      ctx.quadraticCurveTo(0, y + s * 0.06, -w * 0.5, y + s * 0.02);
      ctx.bezierCurveTo(-w * 0.42, y - h * 0.12, -w * 0.2, y - h * 0.42, 0, y - h);
      ctx.closePath();
      ctx.fill();
      // Lichtseite des Rings: harte Hälfte, leicht versetzt.
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#3d6f30';
      ctx.beginPath();
      ctx.moveTo(0, y - h);
      ctx.bezierCurveTo(-w * 0.2, y - h * 0.42, -w * 0.42, y - h * 0.12, -w * 0.5, y + s * 0.02);
      ctx.lineTo(-w * 0.1, y + s * 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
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
    // Laubbaum: Stamm, zwei Äste, darüber EINE Kronenmasse. Die Krone ist ein
    // zusammenhängender Umriss aus verschmolzenen Ballen mit dunkler Kontur,
    // Mittenton und einer hellen Lichtseite. Einzeln schattierte Kugeln ließen
    // den Baum wie eine Blasenwolke aussehen.
    ctx.fillStyle = '#5b4128';
    ctx.beginPath();
    ctx.moveTo(-s * 0.055, 0);
    ctx.lineTo(-s * 0.03, -s * 0.34);
    ctx.lineTo(s * 0.03, -s * 0.34);
    ctx.lineTo(s * 0.065, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(30, 20, 10, .35)';
    ctx.fillRect(0, -s * 0.34, s * 0.03, s * 0.34);
    ctx.strokeStyle = '#4c3520';
    ctx.lineWidth = Math.max(1, s * 0.013);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.24);
    ctx.lineTo(-s * 0.13, -s * 0.42);
    ctx.moveTo(0, -s * 0.28);
    ctx.lineTo(s * 0.13, -s * 0.44);
    ctx.stroke();
    crownMass(ctx, s, [
      [0, -0.7, 0.3], [-0.2, -0.55, 0.21], [0.2, -0.55, 0.21],
      [-0.09, -0.93, 0.19], [0.11, -0.91, 0.17], [0, -0.6, 0.25],
      [-0.29, -0.7, 0.15], [0.28, -0.71, 0.14],
    ], '#457f31', '#26481f');
  } else {
    // Birke: heller, aber nicht weißer Stamm mit dunklen Rindenringen.
    // Rinde: hellgrau, aber ohne den kreideweißen Streifen — der machte aus
    // jeder Birke auf der Karte einen weißen Pfosten.
    ctx.fillStyle = '#7c7667';
    ctx.fillRect(-s * 0.04, -s * 0.5, s * 0.08, s * 0.5);
    ctx.fillStyle = 'rgba(240, 236, 226, .22)';
    ctx.fillRect(-s * 0.04, -s * 0.5, s * 0.026, s * 0.5);
    ctx.fillStyle = '#3f3a33';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(-s * 0.04, -s * (0.08 + i * 0.11), s * (0.05 + (i % 2) * 0.03), s * 0.015);
    }
    // Krone wie beim Laubbaum: eine Masse, nur heller im Ton.
    crownMass(ctx, s, [
      [0, -0.72, 0.24], [-0.17, -0.58, 0.17], [0.17, -0.58, 0.17],
      [-0.08, -0.92, 0.16], [0.09, -0.9, 0.14], [0, -0.62, 0.2],
    ], '#639743', '#2f5127');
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
export function drawUnit(ctx, unit, def, time, tsSec = 1, persp = null) {
  const type = unit.type;
  // Perspektive: in der Iso-Ansicht wird eine Figur schmaler (2:1) und leicht
  // gestaucht, weil man von schräg oben darauf sieht. Der Fußpunkt bleibt.
  if (persp) {
    ctx.save();
    ctx.scale(persp.sx || 1, persp.sy || 1);
  }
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
    if (persp) ctx.restore();
    return;
  }
  if (type === 'horseman') {
    drawHorseman(ctx, time, { stride, team, teamDark, teamLight, skin, skinDark, swing, flip, state });
    ctx.restore();
    if (persp) ctx.restore();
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
  // Tunika in drei harten Tonstufen statt eines Verlaufs — die Originale
  // kannten keine weichen Übergänge, und die Figuren wirkten dadurch „modern".
  const torsoPath = () => {
    ctx.beginPath();
    ctx.moveTo(-4.6, -bodyH - 0.6);
    ctx.quadraticCurveTo(0, -bodyH - 2, 4.6, -bodyH - 0.6);
    ctx.quadraticCurveTo(6.6, -bodyH + 5, 6.4, -bodyH + 12.4);
    ctx.quadraticCurveTo(0, -bodyH + 14.6, -6.4, -bodyH + 12.4);
    ctx.quadraticCurveTo(-6.6, -bodyH + 5, -4.6, -bodyH - 0.6);
    ctx.closePath();
  };
  const tunikaHell = isVillager ? '#b08a5c' : teamLight;
  const tunikaMittel = isVillager ? '#96714a' : team;
  const tunikaDunkel = isVillager ? '#6f5335' : teamDark;
  torsoPath();
  ctx.fillStyle = tunikaMittel;
  ctx.fill();
  ctx.save();
  torsoPath();
  ctx.clip();
  // Lichtseite links oben, Schattenseite rechts unten: harte Kanten.
  ctx.fillStyle = tunikaHell;
  ctx.fillRect(-7, -bodyH - 3, 7.4, 18);
  ctx.fillStyle = tunikaDunkel;
  ctx.fillRect(3.2, -bodyH - 3, 4.6, 18);
  ctx.restore();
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
  // Kopf: Grundton, Lichtseite als harte Sichel, Schattenseite als Streifen.
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(0, headY, 4.7, 5.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, headY, 4.7, 5.1, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = shade(skin, 0.16);
  ctx.fillRect(-5, headY - 5.5, 5.6, 11);
  ctx.fillStyle = skinDark;
  ctx.fillRect(2.6, headY - 5.5, 2.4, 11);
  ctx.restore();
  // Kinnschatten: kurzer Bogen unten am Kopf, nicht quer über dem Gesicht.
  ctx.fillStyle = 'rgba(96, 62, 40, .35)';
  ctx.beginPath();
  ctx.ellipse(0, headY + 4.2, 2.6, 1.1, 0, Math.PI * 0.1, Math.PI * 0.9);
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
  // Haar: eine Kappe auf dem Schädel, deren Unterkante über den Augen liegt.
  // Der alte Bogen lief mitten durchs Gesicht und las sich wie eine Augenbinde.
  ctx.fillStyle = isVillager ? '#5c3f26' : '#7a6b4a';
  ctx.beginPath();
  ctx.ellipse(0, headY - 1.6, 4.9, 4.2, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-4.9, headY - 1.6, 9.8, 0.8);
  // Seitenlocke links (Blickrichtung rechts)
  ctx.beginPath();
  ctx.ellipse(-3.8, headY - 0.2, 1.3, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-3.6, headY - 0.6, 1.5, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dunkler Umriss um Kopf und Rumpf: ohne ihn verschwimmt die Figur mit dem
  // Gras. Die Original-Sprites hatten alle eine harte dunkle Kante.
  ctx.save();
  ctx.strokeStyle = 'rgba(28, 20, 10, .55)';
  ctx.lineWidth = 1.6;
  torsoPath();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, headY, 4.5, 4.7, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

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
      // Last liegt als Joch über den Schultern, über dem Kopf. Vorher saß sie
      // mitten im Gesicht: der Dorfbewohner trug sein Holz wie eine Augenbinde.
      // Die Last liegt oben auf dem Kopf auf (Kopfoberkante bei -bodyH - 10.6)
      // und wird mit einer Hand gehalten. Schwebte sie höher, sah sie wie ein
      // Heiligenschein aus.
      const carryY = -bodyH - 14.2;
      ctx.fillStyle = shade(col, -0.35);
      roundRect(ctx, -9.5, carryY - 1, 19, 8, 2.5);
      ctx.fill();
      ctx.fillStyle = col;
      roundRect(ctx, -8.5, carryY, 17, 6, 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, .22)';
      ctx.fillRect(-7, carryY + 1, 13, 1.4);
      // Griff: der angewinkelte Arm stützt die Last von unten.
      ctx.strokeStyle = skin;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(5.2, -bodyH + 4);
      ctx.quadraticCurveTo(7.6, -bodyH - 1, 4.4, -bodyH - 8);
      ctx.stroke();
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
  if (persp) ctx.restore();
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
  // Wandflächen: links (Süd→West) etwas dunkler, rechts (Süd→Ost) heller —
  // das Licht kommt von links oben.
  left: (hex) => shade(hex, -0.1),
  right: (hex) => shade(hex, 0.04),
};

/**
 * Ein Haus in isometrischer 2:1-Ansicht.
 *
 * Grundriss ist eine Raute: Nord (0,-by), Ost (bx,0), Süd (0,by), West (-bx,0).
 * Die Kamera blickt von Süd, sieht also die beiden vorderen Wandflächen
 * Süd→West (links) und Süd→Ost (rechts). Darüber liegt ein Walmdach: zwei
 * trapezförmige Flächen parallel zum First, zwei dreieckige an den Enden.
 * Senkrechte Kanten stehen im Bild senkrecht, Wandkanten laufen mit 1/2
 * Steigung — genau die 2:1-Raute.
 */
/** Hof vor dem Haus: Holzstoß, Heu oder Zaun. Kleine, harte Formen. */
function drawYard(c, kind, bx, by, wallH) {
  c.save();
  if (kind === 'wood') {
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 3 - row; i++) {
        const x = -bx * 0.95 + i * 9 + row * 4.5;
        const y = by * 0.92 - row * 6;
        c.fillStyle = i % 2 ? '#96693a' : '#7f562d';
        c.beginPath(); c.ellipse(x, y, 4.6, 3, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(50, 32, 14, .55)'; c.lineWidth = 0.8; c.stroke();
        c.fillStyle = '#c79a63';
        c.beginPath(); c.ellipse(x, y - 0.6, 1.8, 1.1, 0, 0, Math.PI * 2); c.fill();
      }
    }
  } else if (kind === 'hay') {
    for (const [hx, hy, r] of [[-0.6, 0.86, 5.5], [0.05, 0.98, 4.2]]) {
      c.fillStyle = '#c9a94e';
      c.beginPath(); c.ellipse(bx * hx, by * hy, r, r * 0.62, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(96, 74, 24, .6)'; c.lineWidth = 0.9; c.stroke();
    }
  } else if (kind === 'fence') {
    const x0 = -bx * 1.1, y0 = by * 0.96, x1 = bx * 0.5, y1 = by * 1.3;
    c.strokeStyle = '#7d5c34';
    c.lineWidth = Math.max(1.4, wallH * 0.035);
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      const px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px, py - wallH * 0.4); c.stroke();
    }
    for (const f of [0.3, 0.66]) {
      c.beginPath();
      c.moveTo(x0, y0 - wallH * 0.4 * f);
      c.lineTo(x1, y1 - wallH * 0.4 * f);
      c.stroke();
    }
  }
  c.restore();
}

function isoHouse(c, opt) {
  const {
    bx, by, h, wall = '#c2a273', roof = { top: '#d7a55f', low: '#8e5f2c' },
    plinth = null, windows = 2, door = true, roofH = null, overhang = 4,
    // Dachform: 'hip' = Walmdach (Wohnhaus), 'gable' = Satteldach mit
    // sichtbarem Giebel (Scheune, Kaserne, Werkstatt). Vorher hatten fast alle
    // Gebäude dasselbe Walmdach und unterschieden sich nur in der Dachfarbe.
    shape = 'hip',
    // Mauerwerk statt Fachwerk — für Kaserne, Schmiede, Werkstatt.
    stone = false,
    // Hof davor: 'wood' (Holzstoß), 'hay' (Heu), 'fence' (Zaun).
    yard = null,
  } = opt;
  // Ein 2×2-Haus ist in der Raute fast 200 Bildpunkte breit. Mit den alten
  // Höhen wirkte es wie ein flaches Brett; Höhen werden deshalb gestreckt.
  const HS = 1.32;
  const rh = (roofH == null ? h * 0.55 : roofH) * HS;
  // Wandhöhe nie unter die halbe Gebäudebreite: sonst liegen breite Bauten wie
  // ein flaches Brett in der Landschaft.
  const wallH = Math.max(h * HS, bx * 0.6);
  const N = { x: 0, y: -by }, E = { x: bx, y: 0 }, S = { x: 0, y: by }, W = { x: -bx, y: 0 };
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const up = (p, d) => ({ x: p.x, y: p.y - d });

  // Sockel: flache Raute, etwas größer als das Haus
  if (plinth) {
    c.beginPath();
    c.moveTo(0, N.y - 3);
    c.lineTo(E.x + 3, E.y);
    c.lineTo(0, S.y + 3);
    c.lineTo(W.x - 3, W.y);
    c.closePath();
    c.fillStyle = plinth;
    c.fill();
  }

  // --- Wände: die beiden vorderen Flächen
  const wallFace = (from, to, tone) => {
    c.beginPath();
    c.moveTo(from.x, from.y);
    c.lineTo(to.x, to.y);
    c.lineTo(to.x, to.y - wallH);
    c.lineTo(from.x, from.y - wallH);
    c.closePath();
    // Kein Farbverlauf: die Originale kannten nur wenige Tonstufen. Die Wand
    // bekommt eine Grundfarbe, eine dunklere Sockelzone und helle Fugen — das
    // ergibt die „viel Information pro Bildpunkt", die den alten Look trägt.
    c.fillStyle = tone;
    c.fill();
    // Nur der Sockel ist gemauert — wie an den alten Häusern: unten Steine,
    // darüber verputzte Fläche mit zwei Riegeln und einer Strebe. Mauerwerk
    // über die ganze Wand sah aus wie ein moderner Sichtbeton-Bau, und die
    // langen Fugenstriche lasen sich wie ein Strichecode.
    c.save();
    c.clip();
    const brickH = Math.max(5, wallH * 0.17);
    c.fillStyle = shade(tone, -0.42);
    c.beginPath();
    c.moveTo(from.x, from.y);
    c.lineTo(to.x, to.y);
    c.lineTo(to.x, to.y - brickH);
    c.lineTo(from.x, from.y - brickH);
    c.closePath();
    c.fill();
    // Zwei Steinreihen mit kurzen senkrechten Fugen, aber ohne durchgezogene
    // Linien über die ganze Wandbreite.
    c.fillStyle = shade(tone, -0.14);
    for (let row = 0; row < 2; row++) {
      const ry = from.y - brickH + (brickH / 2) * row;
      const off = row ? 0.5 : 0;
      for (let k = 0; k < 7; k++) {
        const t0 = (k + off + 0.08) / 7, t1 = (k + off + 0.92) / 7;
        if (t1 > 1) break;
        const ax = from.x + (to.x - from.x) * t0, ay = from.y + (to.y - from.y) * t0;
        const bx2 = from.x + (to.x - from.x) * t1, by2 = from.y + (to.y - from.y) * t1;
        c.beginPath();
        c.moveTo(ax, ay - brickH * 0.04);
        c.lineTo(bx2, by2 - brickH * 0.04);
        c.lineTo(bx2, by2 - brickH * 0.44);
        c.lineTo(ax, ay - brickH * 0.44);
        c.closePath();
        c.fill();
      }
    }
    if (stone) {
      // Regelmäßiges Steinmauerwerk über die ganze Wand.
      c.fillStyle = shade(tone, -0.12);
      const rows = 4;
      const rh2 = (wallH - brickH) / rows;
      for (let row = 0; row < rows; row++) {
        const off = row % 2 ? 0.5 : 0;
        for (let k = 0; k < 6; k++) {
          const t0 = (k + off + 0.06) / 6, t1 = (k + off + 0.94) / 6;
          if (t1 > 1) break;
          const ax = from.x + (to.x - from.x) * t0, ay = from.y + (to.y - from.y) * t0;
          const bx2 = from.x + (to.x - from.x) * t1, by2 = from.y + (to.y - from.y) * t1;
          const y0 = wallH * 0.06 + row * rh2;
          c.beginPath();
          c.moveTo(ax, ay - y0);
          c.lineTo(bx2, by2 - y0);
          c.lineTo(bx2, by2 - y0 - rh2 * 0.82);
          c.lineTo(ax, ay - y0 - rh2 * 0.82);
          c.closePath();
          c.fill();
        }
      }
    } else {
      // Fachwerk: zwei Riegel und eine Strebe, dunkelbraun auf dem Putz.
      c.strokeStyle = 'rgba(58, 38, 20, .85)';
      c.lineWidth = Math.max(1.2, wallH * 0.05);
      for (const frac of [0.45, 0.78]) {
        c.beginPath();
        c.moveTo(from.x, from.y - wallH * frac);
        c.lineTo(to.x, to.y - wallH * frac);
        c.stroke();
      }
      c.beginPath();
      c.moveTo(from.x + (to.x - from.x) * 0.14, from.y + (to.y - from.y) * 0.14 - wallH * 0.45);
      c.lineTo(from.x + (to.x - from.x) * 0.44, from.y + (to.y - from.y) * 0.44 - wallH * 0.78);
      c.stroke();    }

    // Oberkante hell (Licht von links oben)
    c.strokeStyle = shade(tone, 0.24);
    c.lineWidth = Math.max(1, wallH * 0.03);
    c.beginPath();
    c.moveTo(from.x, from.y - wallH + 1);
    c.lineTo(to.x, to.y - wallH + 1);
    c.stroke();
    c.restore();
    return { from, to };
  };
  wallFace(S, W, wall);
  wallFace(S, E, wall);

  // Ecke zwischen den beiden Wandflächen betonen: dunkle senkrechte Kante.
  // Ohne sie laufen beide Flächen ineinander und der Bau wirkt flach.
  c.strokeStyle = 'rgba(38, 26, 14, .55)';
  c.lineWidth = Math.max(1.2, wallH * 0.035);
  c.beginPath();
  c.moveTo(S.x, S.y);
  c.lineTo(S.x, S.y - wallH);
  c.stroke();

  // --- Fenster: Parallelogramme auf der Wandfläche, der Neigung folgend
  const windowOn = (a, b, t, wf) => {
    const dx = (b.x - a.x) * wf * 0.5, dy = (b.y - a.y) * wf * 0.5;
    const cx = a.x + (b.x - a.x) * t, cy = a.y + (b.y - a.y) * t;
    const yTop = -wallH * 0.68, yBot = -wallH * 0.42;
    c.beginPath();
    c.moveTo(cx - dx, cy - dy + yTop);
    c.lineTo(cx + dx, cy + dy + yTop);
    c.lineTo(cx + dx, cy + dy + yBot);
    c.lineTo(cx - dx, cy - dy + yBot);
    c.closePath();
    c.fillStyle = '#2b1a0c';
    c.fill();
    // Warmes Licht nur in der unteren Hälfte: die Fenster leuchteten vorher
    // wie Läden, nicht wie Öffnungen.
    c.save();
    c.clip();
    c.fillStyle = '#b3702a';
    c.fillRect(cx - dx * 2, cy + dy * 2 + yBot - (yBot - yTop) * 0.42, Math.abs(dx) * 4 + 2, (yBot - yTop) * 0.5);
    c.restore();
    c.strokeStyle = '#2f1d0c';
    c.lineWidth = Math.max(1, wallH * 0.03);
    c.stroke();
  };
  const slots = windows <= 1 ? [0.62] : windows === 2 ? [0.42, 0.74] : [0.32, 0.56, 0.8];
  for (const t of slots) {
    windowOn(S, W, t, 0.17);
    windowOn(S, E, t, 0.17);
  }

  // --- Tür in der rechten Wand, nahe der Vorderecke
  if (door) {
    const a = S, b = E, t = 0.2;
    const dx = (b.x - a.x) * 0.085, dy = (b.y - a.y) * 0.085;
    const cx = a.x + (b.x - a.x) * t, cy = a.y + (b.y - a.y) * t;
    c.beginPath();
    c.moveTo(cx - dx, cy - dy - wallH * 0.62);
    c.lineTo(cx + dx, cy + dy - wallH * 0.62);
    c.lineTo(cx + dx, cy + dy);
    c.lineTo(cx - dx, cy - dy);
    c.closePath();
    c.fillStyle = 'rgba(58, 38, 20, .92)';
    c.fill();
  }

  // --- Dach: Walmdach über der Raute.
  // Hergeleitet aus der 2:1-Projektion: First parallel zur Nordost-Kante,
  // Länge = halbe Diagonale, Höhe rh. Sichtbar sind die große Fläche über der
  // Südwest-Traufe (Viereck) und die Walmfläche am Südost-Eck (Dreieck).
  const ob = overhang;
  const Nt = { x: N.x, y: N.y - ob - h };
  const Et = { x: E.x + ob * 1.7, y: E.y - h };
  const St = { x: S.x, y: S.y + ob - h };
  const Wt = { x: W.x - ob * 1.7, y: W.y - h };
  const RA = { x: -bx / 4, y: -by / 4 - h - rh };
  const RB = { x: bx / 4, y: by / 4 - h - rh };

  const fillPoly = (pts) => {
    c.beginPath();
    c.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
    c.closePath();
    // Zwei harte Tonstufen statt Verlauf: erst die dunklere Fläche, dann die
    // hellere Hälfte als eigener Streifen. So sehen es die alten Sprites.
    c.fillStyle = roof.low;
    c.fill();
    c.save();
    c.clip();
    const minX = Math.min(...pts.map(p => p.x)), maxX = Math.max(...pts.map(p => p.x));
    const minY = Math.min(...pts.map(p => p.y)), maxY = Math.max(...pts.map(p => p.y));
    c.fillStyle = roof.top;
    c.beginPath();
    c.moveTo(minX - 2, minY - 2);
    c.lineTo(maxX + 2, minY - 2);
    c.lineTo(maxX + 2, minY + (maxY - minY) * 0.52);
    c.lineTo(minX - 2, minY + (maxY - minY) * 0.74);
    c.closePath();
    c.fill();
    c.restore();
  };
  if (shape === 'gable') {
    // Satteldach. Der First läuft von der Nordwest- zur Südostecke (über die
    // Mitten der beiden Kanten), die Flächen fallen nach Südwest und Nordost
    // ab. Vorn steht damit die dreieckige Giebelwand über der Südost-Wand —
    // ein ganz anderer Umriss als das Walmdach des Wohnhauses.
    const rh2 = rh * 0.62;
    const hh = wallH;
    const R_SE = { x: bx * 0.5, y: by * 0.5 - hh - rh2 };   // vorderes Firstende
    const R_NW = { x: -bx * 0.5, y: -by * 0.5 - hh - rh2 }; // hinteres
    const o = ob * 1.1;
    const S_e = { x: S.x + o * 0.5, y: S.y + o - hh };
    const E_e = { x: E.x + o, y: E.y - hh };
    const W_e = { x: W.x - o, y: W.y - hh };
    // 1) Südwest-Dachfläche (die große, helle)
    c.beginPath();
    c.moveTo(W_e.x, W_e.y);
    c.lineTo(S_e.x, S_e.y);
    c.lineTo(R_SE.x, R_SE.y);
    c.lineTo(R_NW.x, R_NW.y);
    c.closePath();
    c.fillStyle = roof.top;
    c.fill();
    // Schindelreihen parallel zur Traufe
    c.save();
    c.clip();
    c.strokeStyle = 'rgba(44, 26, 12, .26)';
    c.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const t = i / 5;
      c.beginPath();
      c.moveTo(W_e.x + (S_e.x - W_e.x) * t, W_e.y + (S_e.y - W_e.y) * t);
      c.lineTo(R_NW.x + (R_SE.x - R_NW.x) * t, R_NW.y + (R_SE.y - R_NW.y) * t);
      c.stroke();
    }
    c.restore();
    // 2) Nordost-Dachfläche: liegt hinten, nur ein Streifen wird sichtbar
    c.beginPath();
    c.moveTo(R_NW.x, R_NW.y);
    c.lineTo(R_SE.x, R_SE.y);
    c.lineTo(E_e.x, E_e.y);
    c.lineTo(N.x + o * 0.5, N.y - o - hh);
    c.closePath();
    c.fillStyle = roof.low;
    c.fill();
    // 3) Giebelwand vorn: Dreieck mit Fachwerk
    c.beginPath();
    c.moveTo(S.x, S.y - hh);
    c.lineTo(E.x, E.y - hh);
    c.lineTo(R_SE.x, R_SE.y);
    c.closePath();
    c.fillStyle = shade(wall, 0.08);
    c.fill();
    c.save();
    c.clip();
    c.strokeStyle = 'rgba(58, 38, 20, .8)';
    c.lineWidth = Math.max(1.2, hh * 0.05);
    // Waagerechter Riegel auf halber Höhe und ein senkrechter Ständer
    c.beginPath();
    c.moveTo(S.x, S.y - hh - rh2 * 0.5);
    c.lineTo(E.x, E.y - hh - rh2 * 0.5);
    c.stroke();
    c.beginPath();
    c.moveTo(bx * 0.5, by * 0.5 - hh);
    c.lineTo(bx * 0.5, by * 0.5 - hh - rh2);
    c.stroke();
    c.restore();
    // 4) Firstbalken und Traufkante
    c.strokeStyle = 'rgba(38, 22, 10, .6)';
    c.lineWidth = Math.max(1.3, hh * 0.055);
    c.beginPath();
    c.moveTo(R_NW.x, R_NW.y);
    c.lineTo(R_SE.x, R_SE.y);
    c.stroke();
    c.beginPath();
    c.moveTo(W_e.x, W_e.y);
    c.lineTo(S_e.x, S_e.y);
    c.stroke();
    if (yard) drawYard(c, yard, bx, by, hh);
    return { top: R_SE.y, bx, by, h: hh, rh: rh2 };
  }

  // große Fläche (Südwest-Traufe → First), hell — Licht von links oben
  fillPoly([St, Wt, RA, RB]);
  // Walmfläche am Südost-Eck: dieselbe Farbfamilie, eine Stufe dunkler
  c.beginPath();
  c.moveTo(St.x, St.y);
  c.lineTo(Et.x, Et.y);
  c.lineTo(RB.x, RB.y);
  c.closePath();
  c.fillStyle = shade(roof.low, -0.08);
  c.fill();
  // Die beiden hinteren Flächen liegen außer Sicht.

  // Traufkanten abdunkeln
  c.strokeStyle = 'rgba(40, 24, 10, .38)';
  c.lineWidth = 1.7;
  c.beginPath();
  c.moveTo(St.x, St.y); c.lineTo(Wt.x, Wt.y);
  c.moveTo(St.x, St.y); c.lineTo(Et.x, Et.y);
  c.stroke();
  // Firstkante
  c.strokeStyle = 'rgba(255, 240, 200, .42)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(RA.x, RA.y); c.lineTo(RB.x, RB.y);
  c.stroke();
  // Schindelreihen parallel zur Traufe
  // Schindelreihen: kurze, versetzte Striche statt durchgehender Linien.
  // Durchgezogene Linien über die ganze Dachfläche wirkten wie ein modernes
  // Blechdach; die alten Sprites hatten gestaffelte Schindeln.
  c.save();
  c.globalAlpha = 0.34;
  c.strokeStyle = '#2e1c0c';
  c.lineWidth = 1;
  const rows = 6;
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    const p1 = { x: St.x + (Wt.x - St.x) * t, y: St.y + (Wt.y - St.y) * t };
    const p2 = { x: RB.x + (RA.x - RB.x) * t, y: RB.y + (RA.y - RB.y) * t };
    for (let k = 0; k < 7; k++) {
      const a0 = (k + 0.06) / 7, a1 = (k + (i % 2 ? 0.5 : 0.86)) / 7;
      if (a1 <= a0) continue;
      c.beginPath();
      c.moveTo(p1.x + (p2.x - p1.x) * a0, p1.y + (p2.y - p1.y) * a0);
      c.lineTo(p1.x + (p2.x - p1.x) * a1, p1.y + (p2.y - p1.y) * a1);
      c.stroke();
    }
  }
  c.restore();
  if (yard) drawYard(c, yard, bx, by, wallH);
  return { top: RA.y, bx, by, h: wallH, rh };
}

/**
 * Gebäude in isometrischer Ansicht. Ersetzt die frontale Zeichnung: jedes
 * Gebäude steht auf einem Kachelfeld, hat zwei sichtbare Wandseiten und ein
 * Dach, das den Platz nach hinten ausfüllt.
 * opts.spanX / opts.spanY = halbe Feldbreite/-tiefe in Bildpunkten.
 */


// ------------------------------------------------------- Bausteine (Iso)
// Alle Bausteine liefern sich in Bildpunkten relativ zur vorderen Ecke des
// Grundrisses (Südpunkt). Senkrechte Kanten bleiben senkrecht, Kanten entlang
// der Rauten laufen mit Steigung 1/2.

/** Rechteckiger Körper: zwei Wände + Deckfläche (für Plattformen, Kisten). */
function isoBox(c, bx, by, h, top, left, right) {
  const S = { x: 0, y: by }, E = { x: bx, y: 0 }, W = { x: -bx, y: 0 }, wallH = h;
  // linke und rechte Wand
  for (const [a, b, tone] of [[S, W, left], [S, E, right]]) {
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.lineTo(b.x, b.y - wallH);
    c.lineTo(a.x, a.y - wallH);
    c.closePath();
    c.fillStyle = tone;
    c.fill();
  }
  // Deckfläche als Raute
  c.beginPath();
  c.moveTo(S.x, S.y - wallH);
  c.lineTo(E.x, E.y - wallH);
  c.lineTo(0, -by - wallH);
  c.lineTo(W.x, W.y - wallH);
  c.closePath();
  c.fillStyle = top;
  c.fill();
}

/** Stroh- oder Schindeldach als Fläche zwischen Traufe und First. */
function isoRoofFace(c, pts, c0, c1, top, low) {
  c.beginPath();
  c.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
  c.closePath();
  const g = c.createLinearGradient(c0.x, c0.y, c1.x, c1.y);
  g.addColorStop(0, top);
  g.addColorStop(1, low);
  c.fillStyle = g;
  c.fill();
}

/** Kegeldach / Spitzdach auf quadratischem Grundriss (Turm, Rundbau). */
function isoPyramid(c, bx, by, baseY, rh, top, low) {
  const S = { x: 0, y: by }, E = { x: bx, y: 0 }, N = { x: 0, y: -by }, W = { x: -bx, y: 0 };
  const tip = { x: 0, y: -baseY - rh };
  const pts = [
    [[S, E], shade(top, 0.02)],
    [[S, W], shade(low, -0.04)],
  ];
  for (const [pair, tone] of pts) {
    const [a, b] = pair;
    c.beginPath();
    c.moveTo(a.x, a.y - baseY);
    c.lineTo(b.x, b.y - baseY);
    c.lineTo(tip.x, tip.y);
    c.closePath();
    const g = c.createLinearGradient(a.x, a.y - baseY, tip.x, tip.y);
    g.addColorStop(0, tone);
    g.addColorStop(1, shade(tone, -0.18));
    c.fillStyle = g;
    c.fill();
  }
  // Schattenkante an der Traufe
  c.strokeStyle = 'rgba(40, 24, 10, .35)';
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(W.x, W.y - baseY);
  c.lineTo(S.x, S.y - baseY);
  c.lineTo(E.x, E.y - baseY);
  c.stroke();
  return tip.y;
}

/** Turm: runder Schaft in Rautenansicht, oben Zinnen oder Kegeldach. */
function isoTower(c, r, h, stone, roofColor) {
  // Schaft: zwei Halbellipsen ergeben einen runden Turm, der unten in der
  // Rautenfläche steht.
  const topEllipse = 0.5;   // Höhenverhältnis der Ellipse (2:1)
  c.save();
  // Grundriss-Schatten
  c.beginPath();
  c.ellipse(0, 0, r, r * topEllipse, 0, 0, Math.PI * 2);
  c.fillStyle = 'rgba(20, 24, 14, .3)';
  c.fill();
  // Schaftfläche: drei harte Bahnen statt eines Rundum-Verlaufs. Der Verlauf
  // ließ den Turm wie eine moderne 3D-Röhre aussehen.
  c.fillStyle = stone;
  c.fillRect(-r, -h, r * 2, h);
  c.fillStyle = shade(stone, 0.14);
  c.fillRect(-r, -h, r * 0.62, h);
  c.fillStyle = shade(stone, -0.2);
  c.fillRect(r * 0.52, -h, r * 0.48, h);
  // untere Wölbung
  c.beginPath();
  c.ellipse(0, 0, r, r * topEllipse, 0, 0, Math.PI);
  c.fillStyle = shade(stone, -0.22);
  c.fill();
  // obere Deckfläche
  c.beginPath();
  c.ellipse(0, -h, r, r * topEllipse, 0, 0, Math.PI * 2);
  c.fillStyle = shade(stone, 0.06);
  c.fill();
  c.restore();
  // Mauerfugen
  c.save();
  c.globalAlpha = 0.3;
  c.strokeStyle = '#2e2a22';
  c.lineWidth = 0.9;
  for (let i = 1; i < 5; i++) {
    const y = -h + (h * i) / 5;
    c.beginPath();
    c.moveTo(-r + 1, y);
    c.lineTo(r - 1, y);
    c.stroke();
  }
  c.restore();
  if (roofColor) {
    // Kegeldach
    c.beginPath();
    c.moveTo(-r - 2, -h);
    c.lineTo(0, -h - r * 1.5);
    c.lineTo(r + 2, -h);
    c.closePath();
    const rg = c.createLinearGradient(-r, -h, r, -h);
    rg.addColorStop(0, shade(roofColor, 0.18));
    rg.addColorStop(0.6, roofColor);
    rg.addColorStop(1, shade(roofColor, -0.3));
    c.fillStyle = rg;
    c.fill();
    // Fahne
    c.strokeStyle = '#5a4023';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, -h - r * 1.5);
    c.lineTo(0, -h - r * 1.5 - 12);
    c.stroke();
    c.fillStyle = '#c8b06a';
    c.beginPath();
    c.moveTo(0, -h - r * 1.5 - 12);
    c.lineTo(11, -h - r * 1.5 - 8);
    c.lineTo(0, -h - r * 1.5 - 4);
    c.closePath();
    c.fill();
  } else {
    // Zinnen
    for (let i = -2; i <= 2; i++) {
      const x = i * (r * 0.42);
      const yy = -h - Math.sqrt(Math.max(0, 1 - (i / 2.4) ** 2)) * r * topEllipse;
      c.fillStyle = shade(stone, 0.1);
      c.fillRect(x - r * 0.14, yy - 7, r * 0.28, 8);
    }
  }
  return -h - (roofColor ? r * 1.5 : 8);
}

/** Fenster auf einer Wandfläche; side 'left' (Süd→West) oder 'right' (Süd→Ost). */
function isoWindow(c, S, corner, t, wallH, size = 0.22, lit = true) {
  const dx = (corner.x - S.x) * size * 0.5, dy = (corner.y - S.y) * size * 0.5;
  const cx = S.x + (corner.x - S.x) * t, cy = S.y + (corner.y - S.y) * t;
  const yTop = -wallH * 0.78, yBot = -wallH * 0.36;
  c.beginPath();
  c.moveTo(cx - dx, cy - dy + yTop);
  c.lineTo(cx + dx, cy + dy + yTop);
  c.lineTo(cx + dx, cy + dy + yBot);
  c.lineTo(cx - dx, cy - dy + yBot);
  c.closePath();
  c.fillStyle = lit ? 'rgba(255, 224, 148, .9)' : 'rgba(40, 34, 26, .8)';
  c.fill();
  c.strokeStyle = 'rgba(70, 46, 22, .55)';
  c.lineWidth = 0.9;
  c.stroke();
}

/** Holzstapel, Steinhaufen, Fässer, Feldfrüchte — Beiwerk für Lager und Höfe. */
function isoProps(c, kind, bx, by, color) {
  if (kind === 'logs') {
    for (let i = 0; i < 3; i++) {
      const y = by * 0.34 + i * 3.2;
      c.beginPath();
      c.ellipse(-bx * 0.5 + i * 5, y, 7, 3.2, 0, 0, Math.PI * 2);
      c.fillStyle = i % 2 ? '#8a6234' : '#7a5528';
      c.fill();
      c.strokeStyle = 'rgba(52, 34, 16, .5)';
      c.lineWidth = 0.8;
      c.stroke();
    }
  } else if (kind === 'stones') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c.beginPath();
      c.ellipse(-bx * 0.42 + Math.cos(a) * 7, by * 0.36 + Math.sin(a) * 3.4, 5, 3, 0.3, 0, Math.PI * 2);
      c.fillStyle = i % 2 ? '#9a958c' : '#847f77';
      c.fill();
    }
  } else if (kind === 'barrels') {
    for (let i = 0; i < 2; i++) {
      const x = -bx * 0.55 + i * 9;
      c.fillStyle = '#8b6438';
      c.fillRect(x - 3.4, by * 0.3 - 11, 6.8, 11);
      c.strokeStyle = 'rgba(48, 32, 14, .55)';
      c.lineWidth = 0.9;
      c.strokeRect(x - 3.4, by * 0.3 - 11, 6.8, 11);
      c.beginPath();
      c.ellipse(x, by * 0.3 - 11, 3.4, 1.6, 0, 0, Math.PI * 2);
      c.fillStyle = '#a87c46';
      c.fill();
    }
  } else if (kind === 'crop') {
    // Feldstreifen in Rautenrichtung
    c.save();
    c.globalAlpha = 0.85;
    for (let i = 0; i < 5; i++) {
      const t = -0.5 + i * 0.25;
      c.strokeStyle = i % 2 ? '#cdb458' : '#b89a3e';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(-bx * 0.85 + t * bx * 0.4, by * 0.2 + t * by * 0.5);
      c.lineTo(bx * 0.85 + t * bx * 0.4, by * 0.2 + t * by * 0.5 - by * 0.5);
      c.stroke();
    }
    c.restore();
  } else if (kind === 'horses') {
    // zwei Pferde angedeutet: Körper, Kopf, Beine
    for (let i = 0; i < 2; i++) {
      const x = -bx * 0.45 + i * 15, y = by * 0.34 + (i ? 2 : 0);
      c.fillStyle = i ? '#8a6a4a' : '#c9b18c';
      c.beginPath();
      c.ellipse(x, y - 9, 8, 4.4, 0, 0, Math.PI * 2);
      c.fill();
      c.fillRect(x + 5, y - 12, 3, 6);
      c.fillStyle = 'rgba(50, 34, 18, .55)';
      for (const lx of [-5, -1, 3]) c.fillRect(x + lx, y - 6, 1.4, 6);
    }
  }
}

export function drawBuildingIso(ctx, type, playerColor, time, opts = {}) {
  const c = playerColor || { main: '#5aa9e6', dark: '#2b6ea8', light: '#bfe2ff' };
  const spanX = Math.max(26, (opts.spanX || 44) * 0.86);
  const spanY = Math.max(18, (opts.spanY || 34) * 0.86);
  const S = { x: 0, y: spanY };
  ctx.save();
  switch (type) {
    case 'townCenter': {
      // Haupthaus mit hohem Walmdach, davor Steinplattform, links ein Turm.
      isoHouse(ctx, {
        bx: spanX * 0.92, by: spanY * 0.92, h: spanY * 1.35, wall: '#9d8a62',
        plinth: '#8e8676', roof: { top: '#bd8341', low: '#6f4119' },
        windows: 3, roofH: spanY * 0.95,
      });
      // Turm: links an der Wand, höher als das Dach
      ctx.save();
      ctx.translate(-spanX * 0.62, -spanY * 0.22);
      isoTower(ctx, spanX * 0.24, spanY * 1.9, '#b39a6e', '#9e4430');
      ctx.restore();
      // Schild über der Tür
      ctx.save();
      ctx.translate(spanX * 0.5, -spanY * 0.34);
      ctx.fillStyle = c.main;
      ctx.beginPath();
      ctx.moveTo(-6, -10); ctx.lineTo(6, -10); ctx.lineTo(6, -2);
      ctx.lineTo(0, 4); ctx.lineTo(-6, -2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(30, 22, 12, .5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
      // Rauch aus dem Dach
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#eee8da';
      for (let i = 0; i < 3; i++) {
        const t = ((time * 0.22 + i / 3) % 1);
        ctx.beginPath();
        ctx.ellipse(spanX * 0.2 + t * 9, -spanY * 2.1 - t * 30, 5 + t * 7, 3.5 + t * 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      break;
    }
    case 'house': {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: spanY * 0.9, wall: '#9c8355', plinth: '#807a6c',
        roof: { top: '#b0743a', low: '#6a3d17' }, windows: 2, roofH: spanY * 0.72, yard: 'wood',
      });
      // Schornstein auf dem Dach
      ctx.save();
      ctx.fillStyle = '#9a9186';
      ctx.fillRect(spanX * 0.22, -spanY * 1.55, 5, 9);
      ctx.fillStyle = '#7e756a';
      ctx.fillRect(spanX * 0.22 - 1, -spanY * 1.55 - 2, 7, 2.4);
      ctx.restore();
      break;
    }
    case 'farm': {
      // Bestelltes Feld in Rautenform: Furchen in der Ansicht (schräg, nicht
      // senkrecht — senkrechte Striche sehen aus wie Latten), Getreide am Rand.
      const fx = spanX * 1.24, fy = spanY * 1.24;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, -fy); ctx.lineTo(fx, 0); ctx.lineTo(0, fy); ctx.lineTo(-fx, 0);
      ctx.closePath();
      ctx.fillStyle = '#6d4d2a'; ctx.fill();
      ctx.save();
      ctx.clip();
      // Ackerfurchen parallel zur NO-Kante, also schräg über die Fläche.
      for (let i2 = -7; i2 <= 7; i2++) {
        const px = i2 * fx / 7;
        ctx.strokeStyle = i2 % 2 ? '#7f5c33' : '#54391c';
        ctx.lineWidth = Math.max(2.4, spanY * 0.085);
        ctx.beginPath();
        ctx.moveTo(px - fy * 0.5, -fy + Math.abs(px) * 0.5 + fy * 0.5);
        ctx.lineTo(px + fy * 0.5, -fy + Math.abs(px) * 0.5 + fy * 1.5);
        ctx.stroke();
      }
      // Getreide: kurze Halme, die aus den Furchen stehen.
      for (let i2 = 0; i2 < 46; i2++) {
        const a = i2 * 2.399;
        const k = 0.25 + (i2 % 6) * 0.11;
        const rx = Math.cos(a) * fx * k;
        const ry = Math.sin(a) * fy * k;
        ctx.fillStyle = i2 % 3 ? '#cbab48' : '#e6cf7c';
        ctx.fillRect(rx, ry - 3, 1.6, 3.4);
        ctx.fillStyle = '#f0dca0';
        ctx.fillRect(rx, ry - 4.4, 1.6, 1.4);
      }
      ctx.restore();
      // Feldrand: Steine und Erdbrocken, keine gestrichelte Linie.
      ctx.strokeStyle = 'rgba(46, 30, 14, .6)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -fy); ctx.lineTo(fx, 0); ctx.lineTo(0, fy); ctx.lineTo(-fx, 0); ctx.closePath();
      ctx.stroke();
      for (let i2 = 0; i2 < 18; i2++) {
        const t = (i2 / 18) * 4;
        const edge = Math.floor(t);
        const f2 = t - edge;
        const ex = [0, fx, 0, -fx][edge] * (1 - f2) + [fx, 0, -fx, 0][edge] * f2;
        const ey = [-fy, 0, fy, 0][edge] * (1 - f2) + [0, fy, 0, -fy][edge] * f2;
        ctx.fillStyle = i2 % 2 ? '#8d8478' : '#736a5f';
        ctx.beginPath();
        ctx.ellipse(ex, ey, spanY * 0.055, spanY * 0.04, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      break;
    }
    case 'lumberCamp': {
      // Offener Unterstand auf den vier Rautenecken: vorn zwei kurze Pfosten,
      // hinten zwei lange, dazwischen ein Schrägdach. Vorher stand ein flaches
      // Brett auf Stelzen.
      const bx = spanX * 0.55, by = spanY * 0.52;
      const hLow = spanY * 0.85, hHigh = spanY * 1.85;
      // Höhe des Dachs an einer Stelle: vorn tief, hinten hoch.
      // First (hoch) läuft von W nach N, Traufe (tief) von S nach E: ein
      // Pultdach, das nach hinten ansteigt — keine Raute in der Luft.
      const S = [0, by], E = [bx, 0], N = [0, -by], W = [-bx, 0];
      const hOf = (pt) => (pt === S || pt === E ? hLow : hHigh);
      const lift = (pt) => [pt[0], pt[1] - hOf(pt)];
      const post = (pt) => {
        ctx.strokeStyle = '#6b4f2d';
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(pt[0], pt[1]);
        ctx.lineTo(pt[0], pt[1] - hOf(pt));
        ctx.stroke();
        // Pfostenfuß: dunkler Fleck, damit er auf dem Boden steht.
        ctx.fillStyle = 'rgba(40, 26, 12, .35)';
        ctx.beginPath();
        ctx.ellipse(pt[0], pt[1], 3, 1.6, 0, 0, Math.PI * 2);
        ctx.fill();
      };
      ctx.save();
      post(N); post(W); post(E);
      const SN = lift(S), EN = lift(E), NN = lift(N), WN = lift(W);
      // Dachfläche
      ctx.beginPath();
      ctx.moveTo(SN[0], SN[1]); ctx.lineTo(EN[0], EN[1]);
      ctx.lineTo(NN[0], NN[1]); ctx.lineTo(WN[0], WN[1]);
      ctx.closePath();
      ctx.fillStyle = '#a2814a';
      ctx.fill();
      ctx.save();
      ctx.clip();
      // Schattenhälfte (Westen) als harte Bahn, kein Verlauf.
      ctx.fillStyle = '#81673a';
      ctx.beginPath();
      ctx.moveTo(SN[0], SN[1]); ctx.lineTo(WN[0], WN[1]);
      ctx.lineTo(NN[0], NN[1]); ctx.lineTo(SN[0], SN[1]);
      ctx.closePath();
      ctx.fill();
      // Brettfugen quer zur Neigung
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = '#3a2412';
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        const t = i / 6;
        ctx.beginPath();
        ctx.moveTo(SN[0] + (WN[0] - SN[0]) * t, SN[1] + (WN[1] - SN[1]) * t);
        ctx.lineTo(EN[0] + (NN[0] - EN[0]) * t, EN[1] + (NN[1] - EN[1]) * t);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(44, 30, 14, .7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(SN[0], SN[1]); ctx.lineTo(EN[0], EN[1]);
      ctx.lineTo(NN[0], NN[1]); ctx.lineTo(WN[0], WN[1]);
      ctx.closePath();
      ctx.stroke();
      // Vordere Dachkante mit Dicke
      ctx.beginPath();
      ctx.moveTo(SN[0], SN[1]); ctx.lineTo(EN[0], EN[1]);
      ctx.lineTo(EN[0], EN[1] + 4.5); ctx.lineTo(SN[0], SN[1] + 4.5);
      ctx.closePath();
      ctx.fillStyle = '#6b5128';
      ctx.fill();
      // Vorderpfosten
      post(S);
      // Querbalken zwischen den Pfosten
      ctx.strokeStyle = '#7d5f36';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(SN[0], SN[1] + 8); ctx.lineTo(EN[0], EN[1] + 8);
      ctx.stroke();
      ctx.restore();

      // Holzstapel sichtbar vor dem Unterstand: Stirnseiten der Stämme
      // mit Jahresringen, gestapelt.
      // gestapelt. Liegt vorn links im Unterstand.
      ctx.save();
      const logX = -spanX * 0.62, logY = spanY * 0.62;
      for (let row = 0; row < 3; row++) {
        for (let i = 0; i < 4 - row; i++) {
          const x = logX + i * 8.5 + row * 4;
          const y = logY - row * 7;
          ctx.beginPath();
          ctx.ellipse(x, y, 4.6, 3.2, 0, 0, Math.PI * 2);
          ctx.fillStyle = (i + row) % 2 ? '#a3743f' : '#8a5f31';
          ctx.fill();
          ctx.strokeStyle = 'rgba(48, 30, 14, .65)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(x, y, 1.9, 1.3, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(60, 38, 16, .5)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
      ctx.restore();

      // Baumstumpf mit Axt daneben
      ctx.save();
      ctx.fillStyle = '#8a6234';
      ctx.beginPath();
      ctx.ellipse(spanX * 0.76, spanY * 0.7, 6, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c09a63';
      ctx.beginPath();
      ctx.ellipse(spanX * 0.76, spanY * 0.7 - 4.2, 6, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(70, 44, 20, .55)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(spanX * 0.76, spanY * 0.7 - 4.2, 2.4, 1.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#6b4a28';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(spanX * 0.76, spanY * 0.7 - 4.2);
      ctx.lineTo(spanX * 0.76 + 9, spanY * 0.7 - 17);
      ctx.stroke();
      ctx.fillStyle = '#b9bcc1';
      ctx.beginPath();
      ctx.moveTo(spanX * 0.76 + 8, spanY * 0.7 - 18);
      ctx.lineTo(spanX * 0.76 + 15, spanY * 0.7 - 14);
      ctx.lineTo(spanX * 0.76 + 8, spanY * 0.7 - 10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'miningCamp': {
      // Felsplateau: Deckfläche in der Raute, zwei sichtbare Wände, in die
      // Südwand ist der Stollen geschlagen. Vorher stand eine graue Kuppe auf
      // einem Schacht und sah aus wie ein Pilz.
      const px2 = spanX * 0.94, py2 = spanY * 0.8;
      const hWall = spanY * 0.62;
      const S = [0, py2], E = [px2, 0], N = [0, -py2], W = [-px2, 0];
      ctx.save();
      // Südost-Wand (heller) und Südwest-Wand (dunkler)
      ctx.beginPath();
      ctx.moveTo(S[0], S[1]); ctx.lineTo(E[0], E[1]);
      ctx.lineTo(E[0], E[1] - hWall); ctx.lineTo(S[0], S[1] - hWall);
      ctx.closePath();
      ctx.fillStyle = '#8b8276';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(S[0], S[1]); ctx.lineTo(W[0], W[1]);
      ctx.lineTo(W[0], W[1] - hWall); ctx.lineTo(S[0], S[1] - hWall);
      ctx.closePath();
      ctx.fillStyle = '#6f675c';
      ctx.fill();
      // Schichtfugen im Fels
      ctx.strokeStyle = 'rgba(48, 44, 38, .4)';
      ctx.lineWidth = 1.1;
      for (let i = 1; i < 4; i++) {
        const dy = (hWall * i) / 4;
        ctx.beginPath();
        ctx.moveTo(S[0] + (E[0] - S[0]) * 0.02, S[1] - dy + 2);
        ctx.lineTo(E[0], E[1] - dy);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(S[0] + (W[0] - S[0]) * 0.02, S[1] - dy + 2);
        ctx.lineTo(W[0], W[1] - dy);
        ctx.stroke();
      }
      // Deckfläche: unregelmäßige Felskante statt glatter Raute
      ctx.beginPath();
      ctx.moveTo(S[0], S[1] - hWall);
      ctx.lineTo(S[0] + (E[0] - S[0]) * 0.42, S[1] - hWall - spanY * 0.16);
      ctx.lineTo(E[0], E[1] - hWall + spanY * 0.1);
      ctx.lineTo(0, N[1] - hWall + spanY * 0.34);
      ctx.lineTo(W[0], W[1] - hWall + spanY * 0.06);
      ctx.lineTo(S[0] + (W[0] - S[0]) * 0.5, S[1] - hWall - spanY * 0.1);
      ctx.closePath();
      ctx.fillStyle = '#a09789';
      ctx.fill();
      ctx.strokeStyle = 'rgba(44, 40, 34, .55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Geröllbrocken auf dem Plateau: kantige Splitter, keine hellen Ovale.
      for (let i = 0; i < 6; i++) {
        const a = i * 1.9 + 0.4;
        const rx = Math.cos(a) * spanX * 0.48;
        const ry = -spanY * 0.3 + Math.sin(a) * spanY * 0.3;
        const w = spanX * (0.07 + (i % 3) * 0.02), h2 = spanY * 0.06;
        ctx.fillStyle = i % 2 ? '#9a9285' : '#857d71';
        ctx.beginPath();
        ctx.moveTo(rx - w, ry + h2);
        ctx.lineTo(rx - w * 0.4, ry - h2);
        ctx.lineTo(rx + w * 0.7, ry - h2 * 0.7);
        ctx.lineTo(rx + w, ry + h2 * 0.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Stollen in der Südost-Wand: gemauerter Bogen mit Holzrahmen
      const aditX = spanX * 0.34, aditY = S[1] * 0.55;
      ctx.save();
      ctx.fillStyle = '#6d665b';
      ctx.beginPath();
      ctx.moveTo(aditX - 19, aditY);
      ctx.lineTo(aditX - 19, aditY - 15);
      ctx.quadraticCurveTo(aditX, aditY - 31, aditX + 19, aditY - 15);
      ctx.lineTo(aditX + 19, aditY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#15110e';
      ctx.beginPath();
      ctx.moveTo(aditX - 12, aditY);
      ctx.lineTo(aditX - 12, aditY - 12);
      ctx.quadraticCurveTo(aditX, aditY - 25, aditX + 12, aditY - 12);
      ctx.lineTo(aditX + 12, aditY);
      ctx.closePath();
      ctx.fill();
      // Holzrahmen: Sturz und zwei Stempel, daran erkennt man den Stollen.
      ctx.fillStyle = '#8a6338';
      ctx.fillRect(aditX - 16, aditY - 18, 32, 4.5);
      ctx.fillStyle = '#a07747';
      ctx.fillRect(aditX - 16, aditY - 18, 32, 1.6);
      ctx.fillStyle = '#75522e';
      ctx.fillRect(aditX - 16, aditY - 14, 3.5, 14);
      ctx.fillRect(aditX + 12.5, aditY - 14, 3.5, 14);
      ctx.restore();
      isoProps(ctx, 'stones', spanX, spanY, null);
break;
    }
    case 'barracks': {
      isoHouse(ctx, {
        bx: spanX * 1.08, by: spanY * 1.02, h: spanY * 1.05, wall: '#a89a80',
        plinth: '#7d7568', roof: { top: '#7f8791', low: '#4c545c' }, windows: 2,
        roofH: spanY * 0.72, shape: 'gable', stone: true, yard: 'fence',
      });
      // Waffenständer davor: Speere und ein Schild
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const x = -spanX * 0.55 + i * 5;
        ctx.strokeStyle = '#7a5a34';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x, spanY * 0.62);
        ctx.lineTo(x + 2, spanY * 0.62 - 18);
        ctx.stroke();
        ctx.fillStyle = '#c9ccd2';
        ctx.beginPath();
        ctx.moveTo(x + 2, spanY * 0.62 - 18);
        ctx.lineTo(x + 3.6, spanY * 0.62 - 14);
        ctx.lineTo(x + 0.4, spanY * 0.62 - 14);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = c.main;
      ctx.beginPath();
      ctx.ellipse(spanX * 0.6, spanY * 0.56, 5.4, 6.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(30, 22, 12, .5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'stable': {
      // Langgestallter Bau plus Pferdekoppel
      isoHouse(ctx, {
        bx: spanX * 1.2, by: spanY * 0.76, h: spanY * 0.9, wall: '#a8834e',
        roof: { top: '#9a8a4e', low: '#5d4a22' }, windows: 1, door: true,
        roofH: spanY * 0.62, shape: 'gable', yard: 'hay',
      });
      isoProps(ctx, 'horses', spanX, spanY, null);
      // Koppelzaun: Pfosten in Rautenrichtung
      ctx.save();
      ctx.strokeStyle = '#8a6a3e';
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 6; i++) {
        const x = -spanX * 0.25 + i * spanX * 0.3;
        const y = spanY * 0.72 - Math.min(i, 5) * spanY * 0.06;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - 8);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-spanX * 0.25, spanY * 0.72 - 6);
      ctx.lineTo(spanX * 1.25, spanY * 0.72 - 6 - spanY * 0.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-spanX * 0.25, spanY * 0.72 - 2);
      ctx.lineTo(spanX * 1.25, spanY * 0.72 - 2 - spanY * 0.3);
      ctx.stroke();
      ctx.restore();
      // Heuballen
      ctx.save();
      ctx.fillStyle = '#c9ac55';
      ctx.beginPath();
      ctx.ellipse(spanX * 0.96, spanY * 0.5, 6, 4, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90, 70, 24, .5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'blacksmith': {
      // Steinhaus mit Esse, Schornstein und glühender Glut
      isoHouse(ctx, {
        bx: spanX * 0.92, by: spanY * 0.92, h: spanY * 0.85, wall: '#9c8874',
        plinth: '#77695a', roof: { top: '#8a7563', low: '#4e4033' }, windows: 1,
        roofH: spanY * 0.55, shape: 'gable', stone: true, yard: 'wood',
      });
      // Kamin
      ctx.save();
      ctx.fillStyle = '#8d8478';
      ctx.fillRect(spanX * 0.34, -spanY * 2.0, 8, 30);
      ctx.fillStyle = '#6f675c';
      ctx.fillRect(spanX * 0.34 - 1.6, -spanY * 2.0 - 3, 11.2, 3.4);
      // Rauch
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#d8d2c4';
      for (let i = 0; i < 3; i++) {
        const t = (time * 0.3 + i / 3) % 1;
        ctx.beginPath();
        ctx.ellipse(spanX * 0.38 + t * 7, -spanY * 2.0 - 4 - t * 26, 4 + t * 6, 3 + t * 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Glut am Boden (Amboss-Platz)
      const glow = ctx.createRadialGradient(-spanX * 0.62, spanY * 0.55, 0, -spanX * 0.62, spanY * 0.55, 20);
      glow.addColorStop(0, 'rgba(255, 150, 60, .6)');
      glow.addColorStop(1, 'rgba(255, 120, 40, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(-spanX * 1.3, spanY * 0.1, spanX * 1.4, spanY * 1.1);
      // Amboss
      ctx.fillStyle = '#4a4740';
      ctx.fillRect(-spanX * 0.68, spanY * 0.5, 8, 3);
      ctx.fillRect(-spanX * 0.65, spanY * 0.5 - 3.6, 6, 3.6);
      ctx.restore();
      break;
    }
    case 'tower': {
      isoTower(ctx, spanX * 0.5, spanY * 3.0, '#aba294', null);
      ctx.save();
      ctx.translate(0, -spanY * 3.0 - 9);
      ctx.fillStyle = c.main;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(9, 3); ctx.lineTo(0, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'siegeWorkshop': {
      isoHouse(ctx, {
        bx: spanX * 1.12, by: spanY * 1.0, h: spanY * 0.98, wall: '#a49478',
        plinth: '#837a68', roof: { top: '#94a08a', low: '#4f5a4a' }, windows: 1, door: true,
        roofH: spanY * 0.62, shape: 'gable', stone: true, yard: 'wood',
      });
      // halbfertiger Rammbock davor
      ctx.save();
      ctx.fillStyle = '#7a5a34';
      ctx.fillRect(-spanX * 0.8, spanY * 0.66, 26, 5);
      ctx.fillStyle = '#5a4023';
      ctx.fillRect(-spanX * 0.8, spanY * 0.66 + 5, 26, 2.5);
      ctx.strokeStyle = '#4a3a26';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-spanX * 0.72, spanY * 0.66);
      ctx.lineTo(-spanX * 0.72, spanY * 0.66 + 13);
      ctx.moveTo(-spanX * 0.2, spanY * 0.66);
      ctx.lineTo(-spanX * 0.2, spanY * 0.66 + 13);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'wonder': {
      // Stufenbau mit Kuppel und Goldschmuck
      isoBox(ctx, spanX * 1.1, spanY * 1.1, 10, '#cfc3a2', '#b9ad8d', '#9c9074');
      ctx.save();
      ctx.translate(0, -10);
      isoBox(ctx, spanX * 0.84, spanY * 0.84, 12, '#d9cead', '#c3b695', '#a4977a');
      ctx.restore();
      ctx.save();
      ctx.translate(0, -22);
      isoHouse(ctx, {
        bx: spanX * 0.66, by: spanY * 0.66, h: spanY * 1.5, wall: '#e0d3ae',
        roof: { top: '#f0d189', low: '#b98f38' }, windows: 3, door: true, roofH: spanY * 0.7,
      });
      ctx.restore();
      // goldene Kugel
      ctx.save();
      ctx.fillStyle = '#f0cf78';
      ctx.beginPath();
      ctx.arc(0, -spanY * 2.9, 5.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 214, .8)';
      ctx.beginPath();
      ctx.arc(-1.6, -spanY * 2.95, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }
    default: {
      isoHouse(ctx, {
        bx: spanX, by: spanY, h: spanY * 0.95, wall: '#bda57f',
        roof: { top: '#c29a68', low: '#7a5732' }, windows: 1, roofH: spanY * 0.65,
      });
    }
  }
  // Bodenschatten unter dem ganzen Bau
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  // Schatten genau in der Grundrissraute: ein Oval verrät die Draufsicht.
  ctx.fillStyle = 'rgba(18, 22, 12, .22)';
  ctx.beginPath();
  ctx.moveTo(-spanX * 1.02, spanY * 0.12);
  ctx.lineTo(0, -spanY * 0.92);
  ctx.lineTo(spanX * 1.02, spanY * 0.12);
  ctx.lineTo(0, spanY * 1.16);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
  ctx.restore();
}
