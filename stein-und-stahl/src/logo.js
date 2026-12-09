// Stein & Stahl — Siegel und Wortmarke.
// Alles wird mit Canvas 2D gezeichnet: keine Schriftdatei, kein Bild. Die
// Buchstaben sind als Pfade hinterlegt und bekommen einen gemeißelten Look
// (Schatten, dunkle Kante, Goldverlauf). Das Zeichen zeigt einen Amboss mit
// Hammer — der Moment, in dem aus Stein Stahl wird.

// ---------------------------------------------------------------- Buchstaben
// Blockbuchstaben aus gefüllten Flächen: Rechtecke, Vielecke und Ringe.
// y = 0 ist die Oberkante, y = 1 die Grundlinie, x läuft von 0 bis `w`.
// So entsteht eine schwere, gemeißelte Schrift ohne Schriftdatei.

// Die Buchstaben bestehen aus Balken und Schrägen: schwere, kantige Lettern
// wie aus Stein gemeißelt, ohne Schriftdatei.
const T = 0.175;
const STROKE = 0.215; // Linienstärke für Buchstaben aus Linienzügen

// Wortmarke des Spiels. An einer Stelle festgelegt, damit Titelbild,
// Startmenü und Vorspann nie auseinanderlaufen.
export const GAME_TITLE = 'STURM ÜBER DEM TAL';
export const GAME_SUBTITLE = '0815 GAMES';

const GLYPHS = {
  // Balken: [x, y, breite, höhe] in Einheiten der Versalhöhe
  S: { w: 0.62, rects: [[0.09, 0.00, 0.50, T], [0.09, 0.4125, 0.50, T], [0.09, 0.825, 0.50, T],
    [0.09, 0.00, T, 0.44], [0.415, 0.56, T, 0.44]] },
  T: { w: 0.68, rects: [[0.00, 0.00, 0.68, T], [0.24, T, T, 1 - T]] },
  E: { w: 0.60, rects: [[0.08, 0.00, T, 1], [0.08, 0.00, 0.52, T], [0.08, 0.40, 0.44, T],
    [0.08, 0.80, 0.52, T]] },
  I: { w: 0.36, rects: [[0.08, 0.00, T, 1], [0.00, 0.00, 0.36, 0.17], [0.00, 0.83, 0.36, 0.17]] },
  N: { w: 0.70, rects: [[0.00, 0.00, T, 1], [0.50, 0.00, T, 1]],
    polys: [[[0.24, 0.00], [0.50, 0.00], [0.50, 0.12], [0.00, 1.00], [0.00, 0.88]]] },
  A: { w: 0.70, rects: [[0.15, 0.58, 0.40, 0.16]],
    polys: [[[0.00, 1.00], [0.22, 1.00], [0.44, 0.00], [0.26, 0.00]],
      [[0.70, 1.00], [0.48, 1.00], [0.26, 0.00], [0.44, 0.00]]] },
  H: { w: 0.68, rects: [[0.00, 0.00, T, 1], [0.48, 0.00, T, 1], [0.00, 0.40, 0.68, T]] },
  L: { w: 0.56, rects: [[0.08, 0.00, T, 1], [0.08, 0.80, 0.48, T]] },
  G: { w: 0.70, rects: [[0.12, 0.00, 0.46, T], [0.12, 0.80, 0.46, T], [0.10, 0.00, T, 1],
    [0.48, 0.38, 0.22, T], [0.44, 0.38, T, 0.62]] },
  // Zwei Stämme, dazwischen ein geknickter Mittelstrich. Zwei breite
  // Parallelogramme ergaben vorher ein Λ — das M war nicht lesbar.
  M: { w: 0.74, rects: [[0.00, 0.00, T, 1], [0.545, 0.00, T, 1]],
    // Die beiden Schrägen treffen sich unten in der Mitte — wie beim
    // Block-M der Originale. Oben bleibt zwischen ihnen das offene V.
    polys: [[[0.10, 0.00], [0.30, 0.00], [0.46, 1.00], [0.28, 1.00]],
      [[0.44, 0.00], [0.64, 0.00], [0.46, 1.00], [0.28, 1.00]]] },
  0: { w: 0.62, rings: [[0.31, 0.50, 0.40, 0.50, 0.20, 0.30]] },
  1: { w: 0.52, rects: [[0.16, 0.00, T, 1], [0.00, 0.80, 0.52, T]],
    polys: [[[0.00, 0.34], [0.16, 0.34], [0.16, 0.02], [0.00, 0.24]]] },
  5: { w: 0.60, rects: [[0.08, 0.00, 0.46, T], [0.08, 0.00, T, 0.50], [0.08, 0.40, 0.44, T],
    [0.42, 0.50, T, 0.50], [0.08, 0.80, 0.46, T]] },
  8: { w: 0.62, rings: [[0.31, 0.26, 0.34, 0.26, 0.15, 0.09], [0.31, 0.75, 0.37, 0.25, 0.17, 0.08]] },
  // Für den neuen Titel „Sturm über dem Tal" fehlten diese Zeichen: U, R, B
  // und das Ü. Ohne sie hätte die Wortmarke Lücken bekommen.
  U: { w: 0.68, rects: [[0.00, 0.00, T, 0.83], [0.50, 0.00, T, 0.83], [0.00, 0.80, 0.68, T]] },
  R: { w: 0.66, rects: [[0.08, 0.00, T, 1], [0.08, 0.00, 0.44, T], [0.08, 0.40, 0.42, T],
    [0.44, 0.00, T, 0.56]],
    polys: [[[0.34, 0.52], [0.50, 0.52], [0.66, 1.00], [0.46, 1.00]]] },
  B: { w: 0.64, rects: [[0.08, 0.00, T, 1], [0.08, 0.00, 0.42, T], [0.08, 0.40, 0.40, T],
    [0.08, 0.80, 0.42, T], [0.42, 0.00, T, 0.46], [0.40, 0.44, T, 0.52]] },
  // Das D fehlte noch — im Menü stand deshalb „STURM ÜBER EM TAL".
  // Balken oben, unten und links — dazu ein Bogen. Ohne den Bogen war das D
  // von einem A nicht zu unterscheiden („STURM ÜBER AEM TAL" auf dem Foto).
  // Blockbuchstabe wie das B, nur ohne Mittelstrich — mit einem gestrichenen
  // Bogen wurde daraus ein flacher Ring.
  D: { w: 0.68, rects: [[0.08, 0.00, T, 1], [0.08, 0.00, 0.44, T], [0.08, 0.80, 0.44, T],
    [0.49, 0.00, T, 1]] },
  // Die Umlautpunkte saßen bei -0.10 bis -0.01 — genau über der Oberkante und
  // damit außerhalb der Fläche, die Titelbild und Wortmarke einplanen. Jetzt
  // liegen sie innerhalb: U rückt auf 0.14…0.90, die Punkte auf 0.00…0.09.
  Ü: { w: 0.68, rects: [[0.00, 0.14, T, 0.76], [0.50, 0.14, T, 0.76], [0.00, 0.80, 0.68, T],
    [0.10, 0.00, 0.15, 0.09], [0.43, 0.00, 0.15, 0.09]] },
};

/**
 * Ein Zeichen in den aktuellen Pfad des Kontexts legen. Flächen (rects, polys)
 * und Ringe werden gefüllt, Linienzüge (paths) gestrichen.
 */
function glyphPath(ctx, g, ch, ox, oy, sx, sy) {
  ctx.beginPath();
  if (ch === '&') return;
  for (const [rx, ry, rw, rh] of g.rects || []) {
    ctx.rect(ox + rx * sx, oy + ry * sy, rw * sx, rh * sy);
  }
  for (const poly of g.polys || []) {
    poly.forEach(([px, py], i) => {
      const x = ox + px * sx, y = oy + py * sy;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
  }
  for (const [cx, cy, rx, ry, irx, iry] of g.rings || []) {
    // Mitte in Breiten-Einheiten, Radien in Versalhöhen-Einheiten
    const px = ox + cx * sx, py = oy + cy * sy;
    const rox = rx * sy, roy = ry * sy, rix = irx * sy, riy = iry * sy;
    ctx.moveTo(px + rox, py);
    ctx.ellipse(px, py, rox, roy, 0, 0, Math.PI * 2, false);
    ctx.moveTo(px + rix, py);
    ctx.ellipse(px, py, rix, riy, 0, 0, Math.PI * 2, true);
  }
  for (const cmd of g.paths || []) {
    for (const [op, ...a] of cmd) {
      if (op === 'm') ctx.moveTo(ox + a[0] * sx, oy + a[1] * sy);
      else if (op === 'l') ctx.lineTo(ox + a[0] * sx, oy + a[1] * sy);
      else if (op === 'q') ctx.quadraticCurveTo(ox + a[0] * sx, oy + a[1] * sy, ox + a[2] * sx, oy + a[3] * sy);
      else if (op === 'c') ctx.bezierCurveTo(ox + a[0] * sx, oy + a[1] * sy, ox + a[2] * sx, oy + a[3] * sy, ox + a[4] * sx, oy + a[5] * sy);
      else if (op === 'z') ctx.closePath();
    }
  }
}

/** Alle Zeichenformen — für das Prüfblatt tools/glyph-preview.mjs. */
export const GLYPH_TABLE = GLYPHS;

/** Ist für dieses Zeichen eine eigene Form hinterlegt? */
export function hasGlyph(ch) {
  return Object.hasOwn(GLYPHS, ch);
}

/** Breite eines Wortes bei gegebener Versalhöhe. */
export function measureWord(text, cap, tracking = 0.18) {
  let w = 0;
  for (const ch of text) {
    if (ch === ' ') { w += cap * 0.36; continue; }
    if (ch === '&') { w += cap * 0.95; continue; }
    const g = GLYPHS[ch];
    w += (g ? g.w : 0.44) * cap + cap * tracking;
  }
  return Math.max(0, w - cap * tracking);
}

const GOLD = ['#fffbe0', '#ffe6a0', '#efb552', '#c08a2c', '#8a6218'];

function goldGradient(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, GOLD[0]);
  g.addColorStop(0.3, GOLD[1]);
  g.addColorStop(0.58, GOLD[2]);
  g.addColorStop(0.84, GOLD[3]);
  g.addColorStop(1, GOLD[4]);
  return g;
}

/** Dauer der Logo-Animation in Millisekunden (Amboss, Schlag, Wortmarke). */
export const LOGO_DURATION = 3000;

/** Fortschritt eines Zeitfensters, auf 0…1 begrenzt. */
function seg(t, a, b) {
  if (!(b > a)) return t >= b ? 1 : 0;
  return Math.min(1, Math.max(0, (t - a) / (b - a)));
}

function easeOut(x) { return 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3); }
function easeIn(x) { return Math.pow(Math.min(1, Math.max(0, x)), 2.2); }
function easeInOut(x) {
  const k = Math.min(1, Math.max(0, x));
  return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
}

/** Deterministischer Zufall aus einem Zähler — gleiche Funken bei gleichem i. */
function hash(i, salt = 0) {
  const v = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Winkel des Hammers: 0 = senkrecht nach unten, positiv = ausgeholt.
 * `rest` ist die Ruhelage, in der der Kopf auf der Bahn liegt.
 */
function hammerAngle(time, done, rest = 0.6) {
  if (done) return rest;
  const lift = 1.18;
  if (time < 300) return rest;
  if (time < 720) return rest + lift * easeInOut(seg(time, 300, 720));
  if (time < 780) return rest + lift * (1 - easeIn(seg(time, 720, 780)));
  const k = Math.max(0, 1 - seg(time, 780, 1080));
  return rest + Math.sin((time - 780) * 0.045) * 0.2 * k;
}

/** Großer Amboss (Bahn, Horn, Waage, Fuß) in ein Rechteck gezeichnet. */
function drawAnvil(ctx, x, y, w, h) {
  ctx.save();
  ctx.translate(x, y);
  const X = (u) => u * w;
  const Y = (v) => v * h;
  const body = ctx.createLinearGradient(0, Y(0.12), 0, Y(1));
  body.addColorStop(0, '#7d868f');
  body.addColorStop(0.34, '#5b636b');
  body.addColorStop(0.72, '#3a4046');
  body.addColorStop(1, '#262a2e');
  const edge = 'rgba(10, 12, 14, .95)';

  const silhouette = (color) => {
    ctx.beginPath();
    // Bahn (oben), mit leichter Schräge zum Horn
    ctx.moveTo(X(0.12), Y(0.175));
    ctx.lineTo(X(0.80), Y(0.175));
    ctx.lineTo(X(0.87), Y(0.255));
    ctx.lineTo(X(0.80), Y(0.345));
    ctx.lineTo(X(0.70), Y(0.385));
    // Hals
    ctx.lineTo(X(0.66), Y(0.50));
    ctx.lineTo(X(0.62), Y(0.60));
    // Fuß
    ctx.lineTo(X(0.70), Y(0.74));
    ctx.lineTo(X(0.82), Y(0.87));
    ctx.lineTo(X(0.88), Y(1.0));
    ctx.lineTo(X(0.20), Y(1.0));
    ctx.lineTo(X(0.25), Y(0.87));
    ctx.lineTo(X(0.37), Y(0.74));
    ctx.lineTo(X(0.42), Y(0.60));
    ctx.lineTo(X(0.38), Y(0.50));
    ctx.lineTo(X(0.34), Y(0.385));
    ctx.lineTo(X(0.24), Y(0.345));
    ctx.lineTo(X(0.17), Y(0.255));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };

  // Horn nach links, aus der Bahn gezogen
  ctx.beginPath();
  ctx.moveTo(X(0.16), Y(0.200));
  ctx.bezierCurveTo(X(0.04), Y(0.205), X(-0.055), Y(0.225), X(-0.075), Y(0.278));
  ctx.bezierCurveTo(X(-0.045), Y(0.318), X(0.06), Y(0.345), X(0.20), Y(0.345));
  ctx.closePath();
  ctx.fillStyle = body;
  ctx.fill();
  ctx.lineWidth = Math.max(1, h * 0.022);
  ctx.strokeStyle = edge;
  ctx.lineJoin = 'round';
  ctx.stroke();

  silhouette(body);
  ctx.lineWidth = Math.max(1, h * 0.024);
  ctx.strokeStyle = edge;
  ctx.stroke();

  // Bahnplatte: helle Stahlfläche aufliegend
  ctx.beginPath();
  ctx.moveTo(X(0.10), Y(0.148));
  ctx.lineTo(X(0.82), Y(0.148));
  ctx.lineTo(X(0.86), Y(0.196));
  ctx.lineTo(X(0.78), Y(0.215));
  ctx.lineTo(X(0.20), Y(0.215));
  ctx.lineTo(X(0.115), Y(0.196));
  ctx.closePath();
  const face = ctx.createLinearGradient(0, Y(0.14), 0, Y(0.22));
  face.addColorStop(0, '#cfd6dc');
  face.addColorStop(0.45, '#98a1a9');
  face.addColorStop(1, '#6c757d');
  ctx.fillStyle = face;
  ctx.fill();
  ctx.strokeStyle = 'rgba(12, 15, 17, .9)';
  ctx.lineWidth = Math.max(1, h * 0.02);
  ctx.stroke();

  // Lichtkante vorn, Schlagschatten innen
  ctx.beginPath();
  ctx.moveTo(X(0.11), Y(0.150));
  ctx.lineTo(X(0.81), Y(0.150));
  ctx.strokeStyle = 'rgba(255, 255, 255, .55)';
  ctx.lineWidth = Math.max(1, h * 0.015);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(X(0.40), Y(0.40));
  ctx.lineTo(X(0.46), Y(0.62));
  ctx.lineTo(X(0.44), Y(0.86));
  ctx.strokeStyle = 'rgba(255, 255, 255, .16)';
  ctx.lineWidth = Math.max(1, h * 0.028);
  ctx.stroke();

  ctx.restore();
}

/**
 * Hammer zeichnen. `px/py` ist das Gelenk (Griffende oben), der Kopf sitzt
 * `len` darunter; `ang` dreht das Ganze um das Gelenk.
 */
function drawHammer(ctx, px, py, len, ang) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(ang);
  const sw = Math.max(2, len * 0.085);      // Schaftbreite
  const hw = len * 0.30;                     // halbe Kopfbreite

  // Schaft
  const wood = ctx.createLinearGradient(-sw / 2, 0, sw / 2, 0);
  wood.addColorStop(0, '#7a4f28');
  wood.addColorStop(0.35, '#b8814a');
  wood.addColorStop(0.62, '#966536');
  wood.addColorStop(1, '#5e3c1d');
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-sw / 2, -len * 0.09, sw, len * 0.95, sw / 2);
  else ctx.rect(-sw / 2, -len * 0.09, sw, len * 0.95);
  ctx.fillStyle = wood;
  ctx.fill();
  ctx.strokeStyle = 'rgba(24, 14, 6, .85)';
  ctx.lineWidth = Math.max(1, sw * 0.22);
  ctx.stroke();

  // Griffwicklung
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-sw * 0.72, -len * 0.10, sw * 1.44, len * 0.16, sw * 0.4);
  else ctx.rect(-sw * 0.72, -len * 0.10, sw * 1.44, len * 0.16);
  ctx.fillStyle = '#3a2a1a';
  ctx.fill();

  // Kopf
  ctx.save();
  const steel = ctx.createLinearGradient(-hw, len * 0.66, hw, len * 1.02);
  steel.addColorStop(0, '#98a2ab');
  steel.addColorStop(0.4, '#6d767e');
  steel.addColorStop(0.75, '#434a51');
  steel.addColorStop(1, '#2b3035');
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-hw, len * 0.66, hw * 2, len * 0.34, len * 0.05);
  else ctx.rect(-hw, len * 0.66, hw * 2, len * 0.34);
  ctx.fillStyle = steel;
  ctx.fill();
  ctx.strokeStyle = 'rgba(9, 11, 13, .95)';
  ctx.lineWidth = Math.max(1, len * 0.022);
  ctx.stroke();

  // Schlagfläche unten
  ctx.beginPath();
  ctx.rect(-hw * 1.06, len * 0.955, hw * 2.12, len * 0.06);
  ctx.fillStyle = '#c3ccd3';
  ctx.fill();
  ctx.strokeStyle = 'rgba(9, 11, 13, .8)';
  ctx.lineWidth = Math.max(1, len * 0.014);
  ctx.stroke();

  // Lichtstreifen auf dem Kopf
  ctx.beginPath();
  ctx.rect(-hw * 0.72, len * 0.70, hw * 1.44, len * 0.045);
  ctx.fillStyle = 'rgba(255, 255, 255, .30)';
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

/** Funken vom Schlagpunkt. `power` 0…1 dämpft, `size` ist der Maßstab. */
function drawSparks(ctx, x, y, power, time, count = 10, size = 60) {
  if (power <= 0.01) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const r1 = hash(i, 1), r2 = hash(i, 2), r3 = hash(i, 3);
    const life = ((time * 0.0018 + r3) % 1);
    const a = -Math.PI / 2 + (r1 - 0.5) * 2.5;
    const spd = (0.55 + r2 * 0.9) * size * (0.4 + power);
    const d = life * spd;
    const px = x + Math.cos(a) * d;
    const py = y + Math.sin(a) * d + life * life * size * 0.55;
    const alpha = Math.max(0, (1 - life) * power);
    if (alpha < 0.03) continue;
    const tail = 0.10 + 0.20 * (1 - life);
    ctx.strokeStyle = `rgba(255, ${190 + Math.round(50 * (1 - life))}, 130, ${alpha * 0.9})`;
    ctx.lineWidth = Math.max(1, size * 0.022 * (1 - life) + 0.6);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - Math.cos(a) * spd * tail, py - Math.sin(a) * spd * tail);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Amboss als Trennzeichen (statt „&“): Bahnplatte mit spitzem Horn links,
 * kräftiger Hals, breiter Fuß. Stahlgrau, damit er sich vom Gold abhebt.
 */
function anvilGlyph(ctx, x, y, cap) {
  const W = cap * 0.92;
  const top = y + cap * 0.10;
  const H = cap * 0.86;
  const px = (u) => x + u * W;
  const py = (v) => top + v * H;
  const plate = H * 0.20;                 // Dicke der Bahn
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(1, cap * 0.07);
  ctx.strokeStyle = 'rgba(8, 11, 14, .92)';

  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(px(0.30), py(0.00));                  // Bahn oben
    ctx.lineTo(px(0.96), py(0.00));
    ctx.quadraticCurveTo(px(0.99), py(0.00), px(0.985), py(0.06));
    ctx.lineTo(px(0.975), py(plate / H * 0.92));     // rechte Kante
    // Schulter: weich nach innen zum Hals
    ctx.quadraticCurveTo(px(0.72), py(0.255), px(0.655), py(0.30));
    ctx.lineTo(px(0.625), py(0.46));                  // Hals
    ctx.quadraticCurveTo(px(0.615), py(0.56), px(0.67), py(0.62));
    ctx.lineTo(px(0.80), py(0.74));                   // Fuß
    ctx.quadraticCurveTo(px(0.88), py(0.80), px(0.925), py(0.94));
    ctx.lineTo(px(0.095), py(0.94));
    ctx.quadraticCurveTo(px(0.14), py(0.80), px(0.22), py(0.74));
    ctx.lineTo(px(0.35), py(0.62));
    ctx.quadraticCurveTo(px(0.405), py(0.56), px(0.395), py(0.46));
    ctx.lineTo(px(0.365), py(0.30));
    ctx.quadraticCurveTo(px(0.345), py(0.255), px(0.30), py(0.00));
    ctx.closePath();
  };

  // Horn: eigene Fläche, links an die Bahn angesetzt
  const hornPath = () => {
    ctx.beginPath();
    ctx.moveTo(px(0.335), py(0.00));
    ctx.quadraticCurveTo(px(0.14), py(0.02), px(0.015), py(0.13));
    ctx.quadraticCurveTo(px(0.13), py(0.225), px(0.335), py(0.225));
    ctx.closePath();
  };

  const steel = () => {
    const g = ctx.createLinearGradient(0, py(0), 0, py(1));
    g.addColorStop(0, '#f4f8fb');
    g.addColorStop(0.28, '#c2ccd5');
    g.addColorStop(0.60, '#89949e');
    g.addColorStop(1, '#5c656e');
    return g;
  };

  for (const path of [bodyPath, hornPath]) {
    path(); ctx.stroke();
    path(); ctx.fillStyle = steel(); ctx.fill();
  }

  // Helle Bahnfläche
  ctx.beginPath();
  ctx.moveTo(px(0.335), py(0.03));
  ctx.lineTo(px(0.975), py(0.03));
  ctx.lineTo(px(0.975), py(plate / H * 0.86));
  ctx.lineTo(px(0.64), py(plate / H * 0.92));
  ctx.lineTo(px(0.33), py(plate / H * 0.92));
  ctx.lineTo(px(0.16), py(0.06));
  ctx.closePath();
  ctx.fillStyle = 'rgba(255, 255, 255, .34)';
  ctx.fill();

  // Lichtkante an der Bahn
  ctx.beginPath();
  ctx.moveTo(px(0.35), py(0.035));
  ctx.lineTo(px(0.945), py(0.035));
  ctx.strokeStyle = 'rgba(255, 255, 255, .85)';
  ctx.lineWidth = Math.max(1, cap * 0.024);
  ctx.stroke();

  // Schatten zwischen Hals und Fuß
  ctx.beginPath();
  ctx.moveTo(px(0.50), py(0.62));
  ctx.lineTo(px(0.44), py(0.93));
  ctx.strokeStyle = 'rgba(0, 0, 0, .22)';
  ctx.lineWidth = Math.max(1, cap * 0.035);
  ctx.stroke();

  ctx.restore();
}

/**
 * Wortmarke zeichnen. `cap` ist die Versalhöhe in Pixeln, `x` der linke Rand,
 * `y` die Oberkante. Gibt die gezeichnete Breite zurück.
 */
export function drawWord(ctx, text, x, y, cap, opts = {}) {
  const tracking0 = opts.tracking ?? 0.18;
  // Gewünschte Breite: der ganze Satz wird einheitlich verkleinert oder
  // vergrößert — Buchstaben dürfen nicht in die Breite gezogen werden.
  const natural = measureWord(text, cap, tracking0);
  const s = (opts.width && opts.width > 0) ? Math.min(4, opts.width / natural) : 1;
  const capS = cap * s;
  const tracking = tracking0;

  const widths = [];
  let total = 0;
  for (const ch of text) {
    if (ch === ' ') { widths.push(capS * 0.34); continue; }
    if (ch === '&') { widths.push(capS * 0.98); continue; }
    const g = GLYPHS[ch] || GLYPHS.N;
    const w = g.w * capS;
    widths.push(w);
    total += w + capS * tracking;
  }
  total = Math.max(1, total - capS * tracking);
  const gold = opts.gold !== false;

  const pass = (color, width, dx, dy, alpha, mode) => {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    let cx = x + dx;
    let i = 0;
    for (const ch of text) {
      const w = widths[i++];
      if (ch === ' ') { cx += w; continue; }
      if (ch === '&') {
        if (mode !== 'stroke') anvilGlyph(ctx, cx, y + dy, capS, color);
        cx += w + capS * tracking;
        continue;
      }
      const g = GLYPHS[ch];
      if (!g) { cx += w + capS * tracking; continue; }
      glyphPath(ctx, g, ch, cx, y + dy, w, capS);
      if (mode !== 'stroke') ctx.fill();
      if (mode !== 'fill') ctx.stroke();
      cx += w + capS * tracking;
    }
    ctx.restore();
  };

  if (!gold) {
    if (opts.edge) pass(opts.edge, capS * 0.1, 0, 0, 1, 'stroke');
    pass(opts.color || '#f3e7c8', 0, 0, 0, 1, 'fill');
  } else {
    // Harte Kontur und zwei Goldtöne statt eines Verlaufs: gemalte Schrift
    // wie auf den Titelbildern der Originale, kein polierter Metallic-Effekt.
    pass('rgba(26, 16, 4, .9)', 0, capS * 0.06, capS * 0.09, 0.95, 'fill');
    pass('#2a1a06', capS * 0.13, 0, 0, 1, 'stroke');
    pass('#c79a45', 0, 0, 0, 1, 'fill');
    // Obere Hälfte eine Stufe heller — harte Kante, 2 px unter der Mitte.
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - capS, y - capS, total + capS * 2, capS * 0.5);
    ctx.clip();
    pass('#f2d189', 0, 0, 0, 1, 'fill');
    ctx.restore();
  }
  return total;
}

/**
 * Das komplette Logo zeichnen.
 *
 *   t ≈ 0,0 s    Amboss kommt von unten, Staub
 *   t ≈ 0,78 s   Hammer schlägt zu: Blitz, Funken, Rütteln
 *   t ≈ 0,9 s+   Buchstaben fallen einzeln ein
 *   t ≈ 1,9 s    Untertitel und Glanz
 *
 * `t = Infinity` (oder ≥ LOGO_DURATION) zeichnet den Ruhezustand.
 */
export function drawLogo(ctx, opts = {}) {
  const {
    x = 0, y = 0, width = 800, height = 320, t = Infinity,
    layout = 'stack', subtitle = true, emblem = true, shake = true,
  } = opts;
  const done = !Number.isFinite(t) || t >= LOGO_DURATION;
  const time = done ? LOGO_DURATION : t;

  const embIn = done ? 1 : easeOut(seg(time, 0, 420));
  const impact = done ? 0 : (() => {
    if (time < 780) return 0;
    if (time < 920) return 1 - seg(time, 780, 920);
    return 0;
  })();
  const flash = done ? 0 : Math.max(0, 1 - seg(time, 780, 1080));

  let sx = 0, sy = 0;
  if (shake && !done) {
    const k = Math.max(0, 1 - seg(time, 780, 980));
    sx = Math.sin(time * 0.09) * 6 * k;
    sy = Math.cos(time * 0.11) * 4 * k;
  }

  ctx.save();
  ctx.translate(x + sx, y + sy);

  // Ein Siegel zeichnen: Glutschein, Amboss, Hammer, Funken, Blitz.
  const seal = (ex, ey, ew, len, restA) => {
    const eh = ew * 0.72;                     // Höhe des Ambosses
    const faceY = ey + eh * 0.175;            // Bahn
    const headX = ex + ew * 0.46;
    ctx.save();
    ctx.globalAlpha = embIn;
    ctx.translate(0, height * (1 - embIn) * 0.12);
    // Glutschein hinter allem
    const glow = ctx.createRadialGradient(headX, faceY, 0, headX, faceY, ew * 0.95);
    glow.addColorStop(0, `rgba(255, 168, 70, ${0.16 + impact * 0.42})`);
    glow.addColorStop(0.45, 'rgba(220, 120, 40, .08)');
    glow.addColorStop(1, 'rgba(180, 90, 30, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(headX - ew, faceY - ew * 0.8, ew * 2, ew * 1.7);
    // Hammer (liegt hinter dem Ambosskopf nicht, sondern über der Bahn)
    const ang = hammerAngle(time, done, restA);
    drawAnvil(ctx, ex, ey, ew, eh);
    // Der Hammer liegt über der Bahn: Kopf auf dem Amboss, Griff nach oben links.
    // Der Griff wird um den Kopf herum gedreht: Kopf = Ruhepunkt auf der Bahn.
    const hx = headX;
    const hy = faceY - eh * 0.05;
    const pivotX = hx + Math.sin(restA) * len;
    const pivotY = hy - Math.cos(restA) * len;
    drawHammer(ctx, pivotX, pivotY, len, ang);
    drawSparks(ctx, headX, faceY, impact * 1.2, time, 11);
    if (flash > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = flash * 0.9;
      const fl = ctx.createRadialGradient(headX, faceY, 0, headX, faceY, ew * 0.55);
      fl.addColorStop(0, 'rgba(255, 247, 214, .95)');
      fl.addColorStop(0.3, 'rgba(255, 196, 96, .38)');
      fl.addColorStop(1, 'rgba(255, 150, 60, 0)');
      ctx.fillStyle = fl;
      ctx.fillRect(headX - ew * 0.55, faceY - ew * 0.55, ew * 1.1, ew * 1.1);
      ctx.restore();
    }
    ctx.restore();
    return { eh, faceY };
  };

  if (layout === 'row') {
    // Siegel links, Wortmarke rechts. Beides wird so eingepasst, dass die
    // Wortmarke die volle Restbreite nutzt und der Untertitel darunter passt.
    const ew = Math.min(height * 0.60, width * 0.22);
    const len = ew * 0.78;
    const gap = ew * 0.10;
    const textX = emblem ? ew + gap : 0;
    const rest = width - textX;
    const tracking = 0.18;
    const natAt = (cap) => measureWord(GAME_TITLE, cap, tracking);
    // Die Wortmarke füllt die Restbreite; darunter bleibt Platz für den Untertitel.
    const unitNat = natAt(1);
    let cap = Math.min(height * 0.40, rest / unitNat * 0.97);
    cap = Math.min(cap, (height * 0.66) / 1.40);
    const blockH = cap * 1.40;
    const top = Math.max(height * 0.04, (height - blockH) / 2 - height * 0.03);
    const textW = natAt(cap);
    const tx = textX + (rest - textW) / 2;
    if (emblem) seal(0, top - height * 0.02, ew, len, 0.58);
    drawWordAnimated(ctx, GAME_TITLE, tx, top, cap, textW, time, done, 820);
    if (subtitle) {
      // Unter der Grundlinie: textY + cap ist die Grundlinie, darunter braucht
      // der Untertitel Abstand. Vorher saß er bei cap * 1.14 direkt in der
      // Wortmarke („0815 GAMES" über den Buchstaben).
      drawSubAnimated(ctx, GAME_SUBTITLE, tx + textW / 2, top + cap + cap * 0.30, cap * 0.24, time, done, 1850, true);
    }
  } else {
    // Siegel über der Wortmarke, alles mittig in der Fläche.
    const textW = width * 0.94;
    const natAt = (cap) => measureWord(GAME_TITLE, cap, 0.18);
    const ew = Math.min(width * 0.30, height * 0.34 * 1.39);
    const eh = ew * 0.72;
    // Der lange Titel bekommt kleinere Lettern, damit er in die Fläche passt.
    let cap = Math.min(height * 0.205, textW / natAt(1));
    const subCap = cap * 0.26;
    const gap = height * 0.045;
    const blockH = (emblem ? eh + gap : 0) + cap + (subtitle ? subCap * 2.9 : 0);
    const top = Math.max(0, (height - blockH) / 2);
    const len = eh * 0.86;
    if (emblem) seal((width - ew) / 2, top, ew, len, 0.6);
    const textY = top + (emblem ? eh + gap : 0);
    // `textW` war als Zeichenbreite an drawWord gegeben — drawWord streckt
    // daraufhin die Lettern, und zwar über die geplante Versalhöhe hinaus
    // (auf dem Foto lag der Untertitel deshalb mitten in der Wortmarke). Jetzt
    // wird die Wortmarke mit der Höhe gezeichnet, die auch eingeplant ist.
    const titleW = natAt(cap);
    drawWordAnimated(ctx, GAME_TITLE, (width - titleW) / 2, textY, cap, titleW, time, done, 880);
    if (subtitle) {
      drawSubAnimated(ctx, GAME_SUBTITLE, width / 2, textY + cap + subCap * 1.5, subCap, time, done, 1880, true);
    }
  }
  ctx.restore();
}

/** Wortmarke mit gestaffelt einfallenden Buchstaben. */
function drawWordAnimated(ctx, text, x, y, cap0, width, time, done, startTime) {
  if (done) { drawWord(ctx, text, x, y, cap0, { width }); return; }
  const tracking = 0.18;
  const nat = measureWord(text, cap0, tracking);
  const s = width > 0 ? Math.min(4, width / nat) : 1;
  const cap = cap0 * s;
  const widths = [];
  let total = 0;
  for (const ch of text) {
    if (ch === ' ') { widths.push(cap * 0.34); continue; }
    if (ch === '&') { widths.push(cap * 0.98); continue; }
    const g = GLYPHS[ch] || GLYPHS.N;
    const w = g.w * cap;
    widths.push(w);
    total += w + cap * tracking;
  }
  total = Math.max(1, total - cap * tracking);

  let cx = x;
  let i = 0;
  for (const ch of text) {
    const w = widths[i];
    if (ch === ' ') { cx += w; i++; continue; }
    const t0 = startTime + i * 56;
    const k = seg(time, t0, t0 + 330);
    i++;
    if (k <= 0) { cx += w + cap * tracking; continue; }
    const e = easeOut(k);
    const slide = (1 - e) * cap * 0.32;
    if (ch === '&') {
      ctx.save();
      ctx.globalAlpha = Math.min(1, k * 1.7);
      anvilGlyph(ctx, cx, y + slide, cap);
      ctx.restore();
      cx += w + cap * tracking;
      continue;
    }
    const g = GLYPHS[ch];
    if (!g) { cx += w + cap * tracking; continue; }
    const letter = (color, lineWidth, dx, dy, alpha, mode) => {
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      glyphPath(ctx, g, ch, cx + dx, y + dy + slide, w, cap);
      if (mode !== 'stroke') ctx.fill();
      if (mode !== 'fill') ctx.stroke();
      ctx.restore();
    };
    ctx.save();
    ctx.globalAlpha = Math.min(1, k * 1.7);
    letter('rgba(6, 5, 3, .55)', 0, cap * 0.05, cap * 0.075, 0.9, 'fill');
    letter('rgba(44, 29, 8, .95)', cap * 0.085, 0, 0, 1, 'stroke');
    letter(goldGradient(ctx, y + slide, y + slide + cap), 0, 0, 0, 1, 'fill');
    ctx.restore();
    cx += w + cap * tracking;
  }
  // Glanz, der am Ende über die Schrift läuft
  if (time > startTime + 620) {
    const gpos = seg(time, startTime + 620, startTime + 1250);
    if (gpos > 0 && gpos < 1) {
      const sweep = x - cap * 0.5 + total * 1.15 * gpos;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const sheen = ctx.createLinearGradient(sweep - cap * 0.55, 0, sweep + cap * 0.55, 0);
      sheen.addColorStop(0, 'rgba(255, 250, 220, 0)');
      sheen.addColorStop(0.5, 'rgba(255, 250, 220, .5)');
      sheen.addColorStop(1, 'rgba(255, 250, 220, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x, y, total, cap * 1.05);
      ctx.restore();
    }
  }
}

/** Untertitel „0815 GAMES“ mit Sperrsatz. */
function drawSubAnimated(ctx, text, x, y, cap, time, done, start, centered = false) {
  const k = done ? 1 : seg(time, start, start + 520);
  if (k <= 0) return;
  ctx.save();
  ctx.globalAlpha = k;
  const w = measureWord(text, cap, 0.44);
  const px = centered ? x - w / 2 : x;
  drawWord(ctx, text, px, y, cap, { tracking: 0.44, color: '#e5d3a2', edge: 'rgba(20, 16, 8, .85)', gold: false });
  ctx.restore();
}

/** Nur das Siegel (Amboss + Hammer) — für Favicon und kleine Stellen. */
export function drawEmblem(ctx, x, y, size) {
  drawAnvil(ctx, x, y + size * 0.2, size, size * 0.68);
  drawHammer(ctx, x + size * 0.62, y + size * 0.26, size * 0.78, 0);
}

/** Eine Leinwand bemalt: Logo passend zur Größe, einmal gezeichnet. */
export function paintLogo(canvas, w, h, t = LOGO_DURATION, layout = 'stack') {
  const c = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : canvas;
  if (!c) return;
  c.clearRect(0, 0, w, h);
  drawLogo(c, { x: 0, y: 0, width: w, height: h, t, layout });
}
