// Stein & Stahl — Kulisse für das Hauptmenü.
// Eine gemalte Gasse wie im Vorbild: Fachwerk rechts, Marktstände links, Kopf-
// steinpflaster, Wimpelkette. Alles Canvas 2D, keine Bilddatei. Die Szene wird
// einmal gemalt und mit der Maus leicht parallax verschoben.

import { mulberry } from './sprites.js';

function brickRow(c, x, y, w, h, color, mortar, rows = 1) {
  c.fillStyle = mortar;
  c.fillRect(x, y, w, h);
  const rh = h / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (w / 12);
    for (let i = -1; i < 7; i++) {
      const bw = w / 6;
      c.fillStyle = color;
      c.fillRect(x + offset + i * bw + 1, y + r * rh + 1, bw - 2, rh - 2);
    }
  }
}

function timberFrame(c, x, y, w, h, seed = 7) {
  const r = mulberry(seed);
  // Putz zwischen den Balken
  const wall = c.createLinearGradient(x, y, x + w, y + h);
  wall.addColorStop(0, '#e2d3ac');
  wall.addColorStop(0.55, '#cdb98d');
  wall.addColorStop(1, '#a8946a');
  c.fillStyle = wall;
  c.fillRect(x, y, w, h);
  // Balken
  c.strokeStyle = '#4a3421';
  c.lineWidth = Math.max(3, w * 0.022);
  c.strokeRect(x, y, w, h);
  c.lineWidth = Math.max(2.4, w * 0.017);
  // waagerechte Riegel
  for (const t of [0.34, 0.68]) {
    c.beginPath();
    c.moveTo(x, y + h * t);
    c.lineTo(x + w, y + h * t);
    c.stroke();
  }
  // senkrechte Ständer
  const bays = 3;
  for (let i = 1; i < bays; i++) {
    c.beginPath();
    c.moveTo(x + (w / bays) * i, y);
    c.lineTo(x + (w / bays) * i, y + h);
    c.stroke();
  }
  // Streben
  for (let i = 0; i < bays; i++) {
    const bx = x + (w / bays) * i;
    const bw = w / bays;
    if (r() > 0.35) {
      c.beginPath();
      c.moveTo(bx, y + h * 0.68);
      c.lineTo(bx + bw, y + h * 0.34);
      c.stroke();
    }
    if (r() > 0.6) {
      c.beginPath();
      c.moveTo(bx + bw, y + h * 0.68);
      c.lineTo(bx, y + h * 0.34);
      c.stroke();
    }
  }
  // Holzfaser
  c.save();
  c.globalAlpha = 0.12;
  c.strokeStyle = '#2b1d11';
  for (let i = 0; i < h * 0.4; i++) {
    const yy = y + r() * h;
    c.beginPath();
    c.moveTo(x + r() * w * 0.9, yy);
    c.lineTo(x + r() * w * 0.9 + w * 0.08, yy);
    c.stroke();
  }
  c.restore();
}

function shutterWindow(c, x, y, w, h) {
  // Fenster mit Butzenscheiben und Holzläden
  c.fillStyle = '#3a2a1b';
  c.fillRect(x - w * 0.12, y - h * 0.12, w * 1.24, h * 1.24);
  const g = c.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, 'rgba(150, 186, 178, .95)');
  g.addColorStop(0.5, 'rgba(206, 226, 210, .95)');
  g.addColorStop(1, 'rgba(120, 150, 145, .95)');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  c.strokeStyle = '#3a2a1b';
  c.lineWidth = Math.max(1.4, w * 0.06);
  c.beginPath();
  c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h);
  c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2);
  c.stroke();
  // Läden
  c.fillStyle = '#6a4a2a';
  c.fillRect(x - w * 0.42, y - h * 0.1, w * 0.3, h * 1.2);
  c.fillRect(x + w * 1.12, y - h * 0.1, w * 0.3, h * 1.2);
  c.strokeStyle = 'rgba(30, 20, 12, .6)';
  c.lineWidth = 1;
  for (const sx of [x - w * 0.4, x + w * 1.14]) {
    for (let i = 1; i < 4; i++) {
      c.beginPath();
      c.moveTo(sx, y + (h * i) / 4);
      c.lineTo(sx + w * 0.26, y + (h * i) / 4);
      c.stroke();
    }
  }
}

function awning(c, x, y, w, h, color = '#a8382f') {
  // Markise: gestreifte Bahnen mit Wellenrand
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? '#e6dcc0' : color;
    c.beginPath();
    const sw = w / stripes;
    c.moveTo(x + i * sw, y);
    c.lineTo(x + (i + 1) * sw, y);
    c.lineTo(x + (i + 1) * sw, y + h);
    c.quadraticCurveTo(x + i * sw + sw / 2, y + h * 1.32, x + i * sw, y + h);
    c.closePath();
    c.fill();
  }
  c.strokeStyle = 'rgba(40, 20, 10, .35)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + w, y);
  c.stroke();
}

function barrel(c, x, y, s) {
  const g = c.createLinearGradient(x - s * 0.5, 0, x + s * 0.5, 0);
  g.addColorStop(0, '#7a5227');
  g.addColorStop(0.45, '#a1733c');
  g.addColorStop(1, '#5c3d1d');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x - s * 0.42, y);
  c.quadraticCurveTo(x - s * 0.56, y - s * 0.55, x - s * 0.42, y - s);
  c.lineTo(x + s * 0.42, y - s);
  c.quadraticCurveTo(x + s * 0.56, y - s * 0.55, x + s * 0.42, y);
  c.closePath();
  c.fill();
  c.strokeStyle = '#3f3a33';
  c.lineWidth = Math.max(1.6, s * 0.07);
  for (const t of [0.18, 0.5, 0.82]) {
    c.beginPath();
    c.moveTo(x - s * 0.5, y - s * t);
    c.lineTo(x + s * 0.5, y - s * t);
    c.stroke();
  }
  c.fillStyle = '#b98e50';
  c.beginPath();
  c.ellipse(x, y - s, s * 0.42, s * 0.11, 0, 0, Math.PI * 2);
  c.fill();
}

function crate(c, x, y, w, h) {
  c.fillStyle = '#8a6132';
  c.fillRect(x, y - h, w, h);
  c.strokeStyle = '#4a3320';
  c.lineWidth = Math.max(1.4, w * 0.07);
  c.strokeRect(x, y - h, w, h);
  c.beginPath();
  c.moveTo(x, y - h);
  c.lineTo(x + w, y);
  c.moveTo(x + w, y - h);
  c.lineTo(x, y);
  c.stroke();
}

function banner(c, x, y, w, h, colors = ['#b3402f', '#e8d7ae']) {
  // Wimpel an einer Schnur
  const n = Math.max(3, Math.round(w / 46));
  c.strokeStyle = 'rgba(36, 26, 16, .7)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + w / 2, y + h * 0.35, x + w, y);
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = x + w * t;
    const py = y + Math.sin(t * Math.PI) * h * 0.24;
    const pw = w / n * 0.42;
    const ph = h * 0.85;
    c.fillStyle = colors[i % colors.length];
    c.beginPath();
    c.moveTo(px - pw / 2, py);
    c.lineTo(px + pw / 2, py);
    c.lineTo(px, py + ph);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(40, 24, 12, .35)';
    c.lineWidth = 1;
    c.stroke();
  }
}

function cobbles(c, w, h, y0) {
  // Kopfsteinpflaster mit Flucht: unten groß, oben klein.
  const r = mulberry(515);
  const rows = 26;
  for (let i = 0; i < rows; i++) {
    const t = i / rows;
    const yy = y0 + (h - y0) * Math.pow(t, 1.35);
    const next = y0 + (h - y0) * Math.pow((i + 1) / rows, 1.35);
    const size = 3 + t * 15;
    const offset = (i % 2) * size * 0.6;
    for (let x = -40 + offset; x < w + 40; x += size * 1.9) {
      const tone = 58 + Math.round(r() * 34);
      c.fillStyle = `rgb(${tone + 12}, ${tone + 8}, ${tone - 2})`;
      c.beginPath();
      c.ellipse(x, yy, size * (0.8 + r() * 0.3), Math.max(1.4, (next - yy) * 0.5), 0, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(26, 22, 18, .5)';
      c.lineWidth = 1;
      c.stroke();
    }
  }
  // nasse Stellen glänzen
  c.save();
  c.globalAlpha = 0.14;
  const g = c.createLinearGradient(0, y0 + h * 0.3, w, h);
  g.addColorStop(0, '#cfe3ef');
  g.addColorStop(1, 'rgba(207, 227, 239, 0)');
  c.fillStyle = g;
  c.fillRect(0, y0, w, h - y0);
  c.restore();
}

/**
 * Hauptszene. Die Mitte bleibt ruhig, weil dort die Wortmarke steht; das
 * Gewicht liegt rechts (Fachwerkhaus mit offener Werkstatt) und links
 * (Marktstände).
 */
export function paintMenuBackdrop(c, w, h, t = 0) {
  const horizon = h * 0.46;
  const r = mulberry(20261);

  // ---- Himmel und Ferne
  // Himmel als getreppte Streifen statt weichem Verlauf: die alten Titelbilder
  // waren gemalt und hatten sichtbare Farbstufen, keine fotorealistische
  // Unschärfe. Kräftiger, wärmer und heller als vorher — der Grauschleier war
  // einer der Gründe, warum die Szene „modern" und flau wirkte.
  const skyBands = ['#2a4a63', '#3d6076', '#5f7d84', '#8a9581', '#b39a72', '#d9ac74', '#edc287'];
  const skyH = horizon + h * 0.12;
  for (let i = 0; i < skyBands.length; i++) {
    c.fillStyle = skyBands[i];
    const y0 = Math.round((i / skyBands.length) * skyH);
    const y1 = Math.round(((i + 1) / skyBands.length) * skyH);
    c.fillRect(0, y0, w, y1 - y0);
  }
  // Sonne als harte Scheibe mit zwei Ringen — kein Glow.
  const sunX = w * 0.66, sunY = horizon * 0.72, sunR = Math.min(w, h) * 0.035;
  c.fillStyle = 'rgba(255, 226, 160, .22)';
  c.beginPath(); c.arc(sunX, sunY, sunR * 2.3, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffe6ae';
  c.beginPath(); c.arc(sunX, sunY, sunR, 0, Math.PI * 2); c.fill();
  // Wolkenbänder, unten flach abgeschnitten.
  c.save();
  c.globalAlpha = 0.5;
  for (let i = 0; i < 7; i++) {
    const cy = horizon * (0.1 + i * 0.11) + Math.sin(i * 2.1) * h * 0.012;
    const cw = w * (0.18 + r() * 0.3);
    const cx = r() * w - cw * 0.3;
    c.fillStyle = i % 2 ? '#e8cfa8' : '#c8b6a0';
    c.beginPath();
    c.moveTo(cx, cy + h * 0.022);
    c.lineTo(cx + cw * 0.2, cy);
    c.lineTo(cx + cw * 0.55, cy - h * 0.006);
    c.lineTo(cx + cw, cy + h * 0.016);
    c.closePath();
    c.fill();
  }
  c.restore();

  // Dächer und Türme im Dunst
  c.save();
  c.globalAlpha = 0.7;
  for (let i = 0; i < 14; i++) {
    const x = (i / 14) * w + r() * 30 - 15;
    const bw = w * (0.05 + r() * 0.07);
    const bh = h * (0.06 + r() * 0.11);
    c.fillStyle = i % 3 ? '#6c6257' : '#7e7160';
    c.fillRect(x, horizon - bh, bw, bh);
    c.fillStyle = '#8a5a48';
    c.beginPath();
    c.moveTo(x - bw * 0.08, horizon - bh);
    c.lineTo(x + bw * 0.5, horizon - bh - h * 0.04);
    c.lineTo(x + bw * 1.08, horizon - bh);
    c.closePath();
    c.fill();
    if (i % 5 === 0) {
      c.fillStyle = '#6c6257';
      c.fillRect(x + bw * 0.4, horizon - bh - h * 0.12, bw * 0.3, h * 0.1);
      c.fillStyle = '#8a5a48';
      c.beginPath();
      c.moveTo(x + bw * 0.36, horizon - bh - h * 0.12);
      c.lineTo(x + bw * 0.55, horizon - bh - h * 0.18);
      c.lineTo(x + bw * 0.74, horizon - bh - h * 0.12);
      c.closePath();
      c.fill();
    }
  }
  c.restore();
  // Dunstschleier
  const mist = c.createLinearGradient(0, horizon - h * 0.16, 0, horizon + h * 0.1);
  mist.addColorStop(0, 'rgba(246, 226, 190, .04)');
  mist.addColorStop(0.6, 'rgba(246, 226, 190, .14)');
  mist.addColorStop(1, 'rgba(246, 226, 190, .04)');
  c.fillStyle = mist;
  c.fillRect(0, horizon - h * 0.16, w, h * 0.3);

  // ---- Pflaster
  c.fillStyle = '#584f41';
  c.fillRect(0, horizon, w, h - horizon);
  cobbles(c, w, h, horizon + h * 0.02);

  // ---- linke Seite: Marktstände mit Markisen
  const lx = w * 0.02, ly = h * 0.52;
  // Stand 1
  timberFrame(c, -w * 0.02, ly, w * 0.2, h * 0.34, 31);
  awning(c, -w * 0.03, ly - h * 0.005, w * 0.22, h * 0.075, '#a8382f');
  crate(c, w * 0.035, h * 0.86, w * 0.055, h * 0.06);
  crate(c, w * 0.09, h * 0.88, w * 0.045, h * 0.05);
  // Äpfel im Korb
  for (let i = 0; i < 7; i++) {
    c.fillStyle = i % 2 ? '#b23a2a' : '#c9502f';
    c.beginPath();
    c.arc(w * 0.032 + (i % 4) * 9 + (i > 3 ? 4 : 0), h * 0.8 - Math.floor(i / 4) * 9, 5.4, 0, Math.PI * 2);
    c.fill();
  }
  barrel(c, w * 0.19, h * 0.88, h * 0.085);
  barrel(c, w * 0.235, h * 0.9, h * 0.075);
  // Stand 2 weiter hinten
  awning(c, w * 0.055, ly - h * 0.115, w * 0.17, h * 0.055, '#3f6b4e');
  timberFrame(c, w * 0.05, ly - h * 0.115, w * 0.18, h * 0.1, 57);

  // ---- rechte Seite: großes Fachwerkhaus mit offener Schmiede
  const hx = w * 0.62, hw = w * 0.42, hy = h * 0.06, hh = h * 0.86;
  timberFrame(c, hx, hy, hw, hh, 91);
  // Sockel aus Stein
  brickRow(c, hx, hy + hh * 0.72, hw, hh * 0.28, '#6f665a', '#4a443c', 4);
  // Fensterreihen
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      shutterWindow(c, hx + hw * (0.09 + col * 0.3), hy + hh * (0.12 + row * 0.3), hw * 0.13, hh * 0.14);
    }
  }
  // offene Werkhöhle unten
  c.fillStyle = '#1d1712';
  c.fillRect(hx + hw * 0.08, hy + hh * 0.62, hw * 0.52, hh * 0.36);
  // Rüstungen auf Ständern: Helm, Brustplatte, Schultern — im Halbdunkel der
  // offenen Werkstatt.
  c.save();
  for (let i = 0; i < 4; i++) {
    const px = hx + hw * (0.16 + i * 0.13);
    const py = hy + hh * 0.97;
    const sc = hh * 0.016;
    // Ständer
    c.fillStyle = '#2a2018';
    c.fillRect(px - sc * 0.08, py - sc * 3.2, sc * 0.16, sc * 3.2);
    // Brustplatte
    const plate = c.createLinearGradient(px - sc, 0, px + sc, 0);
    plate.addColorStop(0, '#8f979d');
    plate.addColorStop(0.45, '#c3cbd1');
    plate.addColorStop(1, '#5f676d');
    c.fillStyle = plate;
    c.beginPath();
    c.moveTo(px - sc * 0.85, py - sc * 3.1);
    c.lineTo(px + sc * 0.85, py - sc * 3.1);
    c.lineTo(px + sc * 0.7, py - sc * 1.5);
    c.quadraticCurveTo(px, py - sc * 1.05, px - sc * 0.7, py - sc * 1.5);
    c.closePath();
    c.fill();
    // Schulterplatten
    for (const sx of [-1, 1]) {
      c.fillStyle = '#aab2b8';
      c.beginPath();
      c.ellipse(px + sx * sc * 0.95, py - sc * 2.95, sc * 0.42, sc * 0.3, 0, 0, Math.PI * 2);
      c.fill();
    }
    // Helm
    c.fillStyle = '#b6bec4';
    c.beginPath();
    c.arc(px, py - sc * 3.55, sc * 0.5, Math.PI, Math.PI * 2);
    c.fill();
    c.fillRect(px - sc * 0.5, py - sc * 3.58, sc * 1, sc * 0.34);
    c.fillStyle = '#2a3034';
    c.fillRect(px - sc * 0.32, py - sc * 3.5, sc * 0.64, sc * 0.12);
    // Glanzkante links
    c.strokeStyle = 'rgba(255, 246, 220, .28)';
    c.lineWidth = Math.max(1, sc * 0.07);
    c.beginPath();
    c.moveTo(px - sc * 0.6, py - sc * 2.95);
    c.lineTo(px - sc * 0.45, py - sc * 1.5);
    c.stroke();
  }
  c.restore();
  // Waffenständer: Speere und Schwerter an der Wand
  c.save();
  c.strokeStyle = '#8d8478';
  c.lineWidth = Math.max(2, w * 0.0035);
  for (let i = 0; i < 7; i++) {
    const px = hx + hw * (0.63 + i * 0.045);
    c.beginPath();
    c.moveTo(px, hy + hh * 0.6);
    c.lineTo(px + (i % 2 ? 3 : -3), hy + hh * 0.72);
    c.stroke();
    c.fillStyle = '#b6bcc2';
    c.beginPath();
    c.moveTo(px - 4, hy + hh * 0.58);
    c.lineTo(px + 4, hy + hh * 0.58);
    c.lineTo(px, hy + hh * 0.545);
    c.closePath();
    c.fill();
  }
  c.restore();
  // Holzgalerie über der Werkstatt
  c.fillStyle = '#3f2c1a';
  c.fillRect(hx + hw * 0.05, hy + hh * 0.58, hw * 0.6, hh * 0.035);
  c.fillStyle = '#5a4023';
  for (let i = 0; i < 8; i++) {
    c.fillRect(hx + hw * (0.06 + i * 0.075), hy + hh * 0.6, hw * 0.012, hh * 0.06);
  }
  // weit vorspringendes Dach
  const roof = c.createLinearGradient(0, hy, 0, hy + hh * 0.16);
  roof.addColorStop(0, '#5d4136');
  roof.addColorStop(1, '#33231d');
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(hx - w * 0.03, hy + hh * 0.1);
  c.lineTo(hx + hw * 0.52, hy - h * 0.04);
  c.lineTo(hx + hw + w * 0.04, hy + hh * 0.05);
  c.lineTo(hx + hw + w * 0.02, hy + hh * 0.13);
  c.lineTo(hx - w * 0.01, hy + hh * 0.2);
  c.closePath();
  c.fill();
  // Dachschindeln
  c.save();
  c.globalAlpha = 0.4;
  c.strokeStyle = '#1d1310';
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    c.beginPath();
    c.moveTo(hx - w * 0.03 + (hx + hw * 0.52 - (hx - w * 0.03)) * t, hy + hh * 0.1 - h * 0.14 * t);
    c.lineTo(hx + hw + w * 0.04 - (hx + hw + w * 0.04 - hx - hw * 0.52) * t * 0.2, hy + hh * (0.05 + 0.08 * t));
    c.stroke();
  }
  c.restore();

  // ---- Wimpelkette über die Gasse
  banner(c, w * 0.02, h * 0.1, w * 0.62, h * 0.16, ['#b3402f', '#e8d7ae', '#3f6b4e', '#c9a13a']);
  banner(c, w * 0.3, h * 0.03, w * 0.68, h * 0.12, ['#3f6b4e', '#e8d7ae', '#b3402f']);

  // ---- rechter Rand: Wehrgang mit Waffen und Schilden
  const rw = w * 0.055;
  const wood = c.createLinearGradient(w - rw, 0, w, 0);
  wood.addColorStop(0, '#2a2018');
  wood.addColorStop(0.5, '#4a3722');
  wood.addColorStop(1, '#241a12');
  c.fillStyle = wood;
  c.fillRect(w - rw, 0, rw, h);
  // Schilde übereinander
  for (let i = 0; i < 4; i++) {
    const sy = h * (0.18 + i * 0.2);
    const sx = w - rw * 0.5;
    const sr = rw * 0.42;
    const sg = c.createLinearGradient(sx - sr, sy - sr, sx + sr, sy + sr);
    sg.addColorStop(0, i % 2 ? '#9aa3a8' : '#b3402f');
    sg.addColorStop(1, i % 2 ? '#5c666b' : '#6d2318');
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(sx - sr, sy - sr);
    c.lineTo(sx + sr, sy - sr);
    c.lineTo(sx + sr, sy + sr * 0.3);
    c.quadraticCurveTo(sx, sy + sr * 1.5, sx - sr, sy + sr * 0.3);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(28, 20, 12, .6)';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = 'rgba(240, 216, 160, .55)';
    c.fillRect(sx - sr * 0.12, sy - sr * 0.5, sr * 0.24, sr);
  }
  // Speere an der Wand
  c.strokeStyle = '#8a6a3e';
  c.lineWidth = Math.max(2, w * 0.0035);
  for (let i = 0; i < 5; i++) {
    const px = w - rw * (0.2 + i * 0.16);
    c.beginPath();
    c.moveTo(px, h * 0.02);
    c.lineTo(px, h * 0.62);
    c.stroke();
    c.fillStyle = '#b8c0c6';
    c.beginPath();
    c.moveTo(px - 5, h * 0.04);
    c.lineTo(px + 5, h * 0.04);
    c.lineTo(px, h * 0.005);
    c.closePath();
    c.fill();
  }

  // ---- Licht und Vignette
  const warm = c.createRadialGradient(w * 0.74, h * 0.62, 0, w * 0.74, h * 0.62, w * 0.5);
  warm.addColorStop(0, 'rgba(255, 206, 132, .22)');
  warm.addColorStop(1, 'rgba(255, 200, 120, 0)');
  c.fillStyle = warm;
  c.fillRect(0, 0, w, h);
  const vig = c.createRadialGradient(w * 0.44, h * 0.48, Math.min(w, h) * 0.22, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(6, 8, 8, .74)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
  // leichte Körnung
  const grain = mulberry(77);
  c.fillStyle = 'rgba(255, 255, 255, .028)';
  for (let i = 0; i < Math.round(w * h * 0.0009); i++) {
    c.fillRect(grain() * w, grain() * h, 1, 1);
  }
  void t;
}
