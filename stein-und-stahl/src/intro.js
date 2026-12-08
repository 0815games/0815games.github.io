// Stein & Stahl — Vorspann.
// Vier gemalte Zwischenbilder, die die Vorgeschichte erzählen. Alles wird mit
// Canvas gezeichnet: kein Video, keine Bilddateien. Der Vorspann lässt sich
// jederzeit überspringen und merkt sich, dass er gesehen wurde.

import { makeCanvas, mulberry, softShadow } from './sprites.js';

// Animationszeit in Sekunden. Wird vor jedem Bild gesetzt; die Maler lesen sie
// für flackerndes Feuer, ziehenden Rauch, wehendes Gras und Fahnen.
let animT = 0;

/** Zufälliger, aber stabiler Wert je Objekt (für Flackern und Flattern). */
function jitter(seed, t, speed = 1) {
  return Math.sin(t * speed + seed * 1.7) * 0.5 + Math.sin(t * speed * 2.3 + seed * 0.6) * 0.3;
}

export const INTRO_SCENES = [
  {
    id: 'arrival',
    title: 'Das Tal',
    text: 'Ein Karren, zwei Ochsen und zwölf Familien. Sie halten am Fluss, weil das Gras hier hoch steht und der Wind nach Regen riecht.',
    hint: 'Hier beginnt deine Siedlung.',
  },
  {
    id: 'felling',
    title: 'Der erste Baum',
    text: 'Vor Sonnenaufgang fällt die erste Eiche. Holz für ein Dach, Steine für einen Sockel — und die Gewissheit, dass dieser Winter zu schaffen ist.',
    hint: 'Holz und Stein sind der Anfang von allem.',
  },
  {
    id: 'smoke',
    title: 'Rauch am Horizont',
    text: 'Am dritten Tag steht Rauch über dem Ostwald. Lagerfeuer. Viele. Jemand hat dasselbe Tal gesehen wie du — und ist zuerst da gewesen.',
    hint: 'Der Feind baut ebenfalls. Sei schneller.',
  },
  {
    id: 'banner',
    title: 'Das erste Banner',
    text: 'Ein rotes Tuch über dem Tor, ein Hammer an der Wand, ein Platz in der Mitte für den Brunnen. Aus einem Lager wird ein Dorf.',
    hint: 'Baue das Dorfzentrum aus und sichere deine Wege.',
  },
];

// --- Maler je Bild ---------------------------------------------------------

function skyAndHills(c, w, h, mood = 0) {
  const horizon = h * 0.56;
  const skies = [
    ['#152235', '#41536a', '#a8875f', '#d9b184'],
    ['#1a2634', '#4a5a5e', '#9a8663', '#c9a173'],
    ['#241d2a', '#5e4148', '#a5624e', '#d2805a'],
    ['#101c2c', '#33465e', '#727e83', '#a49b83'],
  ][mood % 4];
  const sky = c.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, skies[0]);
  sky.addColorStop(0.45, skies[1]);
  sky.addColorStop(0.78, skies[2]);
  sky.addColorStop(1, skies[3]);
  c.fillStyle = sky;
  c.fillRect(0, 0, w, horizon + 2);

  // Sonne oder Mond mit weitem Halo
  const sunX = w * (mood === 2 ? 0.3 : 0.74), sunY = horizon * (mood === 3 ? 0.34 : 0.68);
  const sunR = Math.min(w, h) * (mood === 3 ? 0.035 : 0.05);
  const halo = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 9);
  halo.addColorStop(0, mood === 3 ? 'rgba(214, 226, 240, .55)' : 'rgba(255, 226, 168, .8)');
  halo.addColorStop(0.35, 'rgba(255, 196, 130, .18)');
  halo.addColorStop(1, 'rgba(255, 180, 110, 0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, w, horizon);
  c.fillStyle = mood === 3 ? 'rgba(238, 242, 246, .9)' : 'rgba(255, 248, 220, .94)';
  c.beginPath();
  c.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  c.fill();

  // Hügel
  const r = mulberry(311 + mood * 97);
  for (let layer = 0; layer < 3; layer++) {
    const base = horizon - h * (0.13 - layer * 0.05);
    c.fillStyle = ['#3a4636', '#2c3a2b', '#1f2b20'][layer];
    c.beginPath();
    c.moveTo(-10, h);
    for (let x = -10; x <= w + 10; x += 14) {
      const y = base + Math.sin(x / w * Math.PI * 2.6 + layer * 1.7) * h * 0.05
        + Math.sin(x / w * Math.PI * 6.2 + layer) * h * 0.015 + r() * h * 0.004;
      c.lineTo(x, y);
    }
    c.lineTo(w + 10, h);
    c.closePath();
    c.fill();
  }
  return horizon;
}

function ground(c, w, h, horizon, dark = '#2f4429') {
  const field = c.createLinearGradient(0, horizon, 0, h);
  field.addColorStop(0, '#48603a');
  field.addColorStop(0.5, dark);
  field.addColorStop(1, '#1d2919');
  c.fillStyle = field;
  c.fillRect(0, horizon, w, h - horizon);
  // Grasbüschel, hinten klein und blass, vorne groß
  const r = mulberry(7712);
  for (let i = 0; i < 260; i++) {
    const t = r();
    const y = horizon + t * t * (h - horizon);
    const x = r() * w;
    const s = 1 + t * 6;
    const wind = Math.sin(animT * 1.6 + x * 0.02 + y * 0.01) * s * 0.5;
    c.strokeStyle = `rgba(150, 186, 108, ${0.08 + t * 0.2})`;
    c.lineWidth = Math.max(0.6, s * 0.25);
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + s * 0.4, y - s * 1.4, x + s * (r() - 0.5) * 1.2 + wind, y - s * 2.2);
    c.stroke();
  }
}

function pine(c, x, y, s, tint = '#1f3120') {
  c.fillStyle = '#2b2118';
  c.fillRect(x - s * 0.045, y - s * 0.5, s * 0.09, s * 0.5);
  for (let k = 0; k < 4; k++) {
    const ty = y - s * (0.42 + k * 0.22);
    const tw = s * (0.62 - k * 0.13);
    c.fillStyle = k === 0 ? tint : k === 1 ? '#263a26' : '#2d452b';
    c.beginPath();
    c.moveTo(x, ty - s * 0.4);
    c.lineTo(x + tw, ty);
    c.lineTo(x - tw, ty);
    c.closePath();
    c.fill();
  }
}

function wagon(c, x, y, s) {
  c.save();
  c.translate(x, y);
  softShadow(c, 0, 2, s * 0.6, s * 0.16, 0.35);
  // Rad
  for (const ox of [-s * 0.3, s * 0.32]) {
    c.fillStyle = '#4a3520';
    c.beginPath();
    c.arc(ox, -s * 0.12, s * 0.16, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#2f2216';
    c.lineWidth = Math.max(1, s * 0.02);
    c.beginPath();
    c.arc(ox, -s * 0.12, s * 0.1, 0, Math.PI * 2);
    c.stroke();
  }
  // Kasten mit Plane
  c.fillStyle = '#7a5530';
  c.beginPath();
  c.moveTo(-s * 0.42, -s * 0.24);
  c.lineTo(s * 0.44, -s * 0.2);
  c.lineTo(s * 0.36, -s * 0.5);
  c.lineTo(-s * 0.4, -s * 0.46);
  c.closePath();
  c.fill();
  c.fillStyle = '#d8c9a4';
  c.beginPath();
  c.moveTo(-s * 0.4, -s * 0.46);
  c.quadraticCurveTo(0, -s * 0.78, s * 0.36, -s * 0.5);
  c.quadraticCurveTo(0, -s * 0.62, -s * 0.4, -s * 0.46);
  c.fill();
  // Deichsel
  c.strokeStyle = '#6b4b2a';
  c.lineWidth = Math.max(1.2, s * 0.035);
  c.beginPath();
  c.moveTo(s * 0.42, -s * 0.34);
  c.lineTo(s * 0.72, -s * 0.4);
  c.stroke();
  c.restore();
}

function ox(c, x, y, s) {
  c.save();
  c.translate(x, y);
  softShadow(c, 0, 2, s * 0.4, s * 0.12, 0.32);
  c.fillStyle = '#4a3f34';
  c.beginPath();
  c.ellipse(0, -s * 0.26, s * 0.26, s * 0.17, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#3c332a';
  c.beginPath();
  c.ellipse(s * 0.26, -s * 0.3, s * 0.11, s * 0.09, -0.4, 0, Math.PI * 2);
  c.fill();
  // Hörner
  c.strokeStyle = '#cdbf9e';
  c.lineWidth = Math.max(1, s * 0.025);
  c.beginPath();
  c.moveTo(s * 0.3, -s * 0.38);
  c.quadraticCurveTo(s * 0.36, -s * 0.48, s * 0.42, -s * 0.44);
  c.stroke();
  // Beine
  c.strokeStyle = '#332b23';
  c.lineWidth = Math.max(1.4, s * 0.045);
  for (const ox2 of [-0.16, -0.04, 0.1, 0.2]) {
    c.beginPath();
    c.moveTo(ox2 * s, -s * 0.14);
    c.lineTo(ox2 * s, 0);
    c.stroke();
  }
  c.restore();
}

function treeStumpScene(c, w, h, horizon) {
  // gefällte Eiche mit Axt
  const s = Math.min(w, h) * 0.46;
  const bx = w * 0.48, by = horizon + h * 0.34;
  softShadow(c, bx, by + s * 0.1, s * 0.9, s * 0.18, 0.4);
  c.save();
  c.translate(bx, by);
  c.rotate(-0.06);
  // Stamm
  const trunk = c.createLinearGradient(-s * 0.2, 0, s * 0.2, 0);
  trunk.addColorStop(0, '#6b4a2b');
  trunk.addColorStop(0.5, '#8a6136');
  trunk.addColorStop(1, '#553a22');
  c.fillStyle = trunk;
  c.fillRect(-s * 0.16, -s * 0.9, s * 0.32, s * 0.9);
  // Jahresringe am Schnitt
  c.fillStyle = '#d9bb87';
  c.beginPath();
  c.ellipse(0, -s * 0.9, s * 0.16, s * 0.06, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = 'rgba(140, 108, 62, .6)';
  c.lineWidth = Math.max(1, s * 0.01);
  for (let i = 1; i <= 3; i++) {
    c.beginPath();
    c.ellipse(0, -s * 0.9, s * 0.16 * (i / 4), s * 0.06 * (i / 4), 0, 0, Math.PI * 2);
    c.stroke();
  }
  // Axt im Stamm
  c.strokeStyle = '#7a5836';
  c.lineWidth = Math.max(2, s * 0.028);
  c.beginPath();
  c.moveTo(-s * 0.02, -s * 0.62);
  c.lineTo(s * 0.3, -s * 0.36);
  c.stroke();
  c.fillStyle = '#c3ccd4';
  c.beginPath();
  c.moveTo(-s * 0.06, -s * 0.66);
  c.lineTo(s * 0.1, -s * 0.6);
  c.lineTo(s * 0.06, -s * 0.46);
  c.lineTo(-s * 0.1, -s * 0.52);
  c.closePath();
  c.fill();
  c.restore();
  // Baumkrone am Boden, noch grün
  const r = mulberry(4412);
  for (let i = 0; i < 7; i++) {
    const px = bx + (r() - 0.5) * s * 1.5, py = by + (r() - 0.3) * s * 0.3;
    c.fillStyle = `rgba(${60 + r() * 30}, ${100 + r() * 40}, ${44 + r() * 20}, .85)`;
    c.beginPath();
    c.ellipse(px, py, s * (0.1 + r() * 0.1), s * (0.05 + r() * 0.05), r() * 3, 0, Math.PI * 2);
    c.fill();
  }
  // Holzstapel
  for (let i = 0; i < 5; i++) {
    const px = w * 0.2 + (i % 3) * s * 0.14;
    const py = by + s * 0.02 + Math.floor(i / 3) * s * 0.09;
    c.fillStyle = '#7d5731';
    c.beginPath();
    c.roundRect ? c.roundRect(px, py, s * 0.24, s * 0.08, s * 0.04) : c.rect(px, py, s * 0.24, s * 0.08);
    c.fill();
    c.fillStyle = '#d9bb87';
    c.beginPath();
    c.ellipse(px + s * 0.24, py + s * 0.04, s * 0.014, s * 0.04, 0, 0, Math.PI * 2);
    c.fill();
  }
}

function campScene(c, w, h, horizon) {
  // Feuer mit Zelten und Wachposten
  const s = Math.min(w, h) * 0.44;
  const fx = w * 0.52, fy = horizon + h * 0.4;
  // Zelt
  for (const [tx, sc] of [[w * 0.3, 1], [w * 0.68, 0.8]]) {
    c.save();
    c.translate(tx, fy - s * 0.1);
    c.scale(sc, sc);
    softShadow(c, 0, s * 0.24, s * 0.42, s * 0.1, 0.4);
    c.fillStyle = '#5c3a34';
    c.beginPath();
    c.moveTo(0, -s * 0.62);
    c.lineTo(s * 0.38, 0);
    c.lineTo(-s * 0.38, 0);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255, 170, 90, .5)';
    c.beginPath();
    c.moveTo(0, -s * 0.5);
    c.lineTo(s * 0.2, -s * 0.04);
    c.lineTo(-s * 0.2, -s * 0.04);
    c.closePath();
    c.fill();
    c.restore();
  }
  // Feuerstelle mit Glut
  softShadow(c, fx, fy, s * 0.3, s * 0.09, 0.45);
  const pulse = 0.82 + jitter(9, animT, 3.4) * 0.18;
  const glow = c.createRadialGradient(fx, fy - s * 0.16, 0, fx, fy - s * 0.16, s * 0.95 * pulse);
  glow.addColorStop(0, `rgba(255, 196, 110, ${(0.72 * pulse).toFixed(3)})`);
  glow.addColorStop(0.4, 'rgba(240, 140, 60, .28)');
  glow.addColorStop(1, 'rgba(220, 110, 50, 0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(fx, fy - s * 0.16, s * 0.9, 0, Math.PI * 2);
  c.fill();
  const flick = 0.85 + jitter(3, animT, 7) * 0.22;
  for (let i = 0; i < 7; i++) {
    const a = -0.5 + i * 0.18;
    const sway = Math.sin(animT * 3.1 + i * 1.3) * s * 0.03;
    c.fillStyle = i % 2 ? '#f3a24a' : '#ffcf7a';
    c.beginPath();
    c.moveTo(fx - s * 0.1 + i * s * 0.032, fy);
    c.quadraticCurveTo(fx + Math.sin(a) * s * 0.06 + sway, fy - s * 0.24,
      fx - s * 0.06 + i * s * 0.03 + sway, fy - (s * 0.4 + (i % 3) * s * 0.07) * flick);
    c.quadraticCurveTo(fx + s * 0.02, fy - s * 0.2, fx + s * 0.06 + i * s * 0.02, fy);
    c.closePath();
    c.fill();
  }
  // Glutfunken
  for (let i = 0; i < 8; i++) {
    const ph = (animT * 0.5 + i * 0.13) % 1;
    c.globalAlpha = (1 - ph) * 0.8;
    c.fillStyle = i % 2 ? '#ffd27a' : '#ff9b45';
    c.beginPath();
    c.arc(fx + Math.sin(i * 3.1 + animT * 2) * s * 0.12, fy - s * 0.35 - ph * s * 0.7, (1 - ph) * s * 0.018 + 1, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;
  // Scheite
  c.strokeStyle = '#3b2a1b';
  c.lineWidth = Math.max(2, s * 0.04);
  c.beginPath();
  c.moveTo(fx - s * 0.22, fy + s * 0.04);
  c.lineTo(fx + s * 0.2, fy - s * 0.04);
  c.moveTo(fx - s * 0.18, fy - s * 0.06);
  c.lineTo(fx + s * 0.16, fy + s * 0.06);
  c.stroke();
  // Wachposten
  c.fillStyle = '#241c16';
  c.beginPath();
  c.ellipse(fx - s * 0.55, fy - s * 0.3, s * 0.07, s * 0.13, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(fx - s * 0.55, fy - s * 0.45, s * 0.05, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#241c16';
  c.lineWidth = Math.max(1.5, s * 0.025);
  c.beginPath();
  c.moveTo(fx - s * 0.55, fy - s * 0.38);
  c.lineTo(fx - s * 0.34, fy - s * 0.62);
  c.stroke();
}

function squareScene(c, w, h, horizon) {
  // Dorfplatz mit Brunnen, Banner, Gerüst
  const s = Math.min(w, h) * 0.44;
  const gy = horizon + h * 0.34;
  // Hauptgebäude mit Turm
  const bx = w * 0.36;
  softShadow(c, bx, gy + s * 0.06, s * 0.9, s * 0.16, 0.42);
  c.fillStyle = '#cbbfa4';
  c.fillRect(bx - s * 0.5, gy - s * 0.9, s, s * 0.9);
  c.fillStyle = 'rgba(255, 246, 214, .16)';
  c.fillRect(bx - s * 0.5, gy - s * 0.9, s * 0.3, s * 0.9);
  // Turm
  c.fillStyle = '#b9ac91';
  c.fillRect(bx - s * 0.62, gy - s * 1.15, s * 0.26, s * 1.15);
  c.fillStyle = '#7d3f3a';
  c.beginPath();
  c.moveTo(bx - s * 0.68, gy - s * 1.15);
  c.lineTo(bx - s * 0.49, gy - s * 1.42);
  c.lineTo(bx - s * 0.3, gy - s * 1.15);
  c.closePath();
  c.fill();
  // Dach
  c.fillStyle = '#8a5a34';
  c.beginPath();
  c.moveTo(bx - s * 0.56, gy - s * 0.9);
  c.lineTo(bx + s * 0.02, gy - s * 1.18);
  c.lineTo(bx + s * 0.56, gy - s * 0.9);
  c.closePath();
  c.fill();
  // Fenster leuchten
  for (const [fx, fy] of [[-0.32, -0.62], [-0.06, -0.62], [0.24, -0.58], [-0.32, -0.3], [0.24, -0.26]]) {
    c.fillStyle = 'rgba(255, 210, 132, .95)';
    c.fillRect(bx + fx * s, gy + fy * s, s * 0.14, s * 0.13);
  }
  c.fillStyle = '#3d2c1c';
  c.fillRect(bx - s * 0.1, gy - s * 0.26, s * 0.18, s * 0.26);
  // Banner am Mast
  c.strokeStyle = '#5a4128';
  c.lineWidth = Math.max(2, s * 0.02);
  c.beginPath();
  c.moveTo(w * 0.74, gy);
  c.lineTo(w * 0.74, gy - s * 1.4);
  c.stroke();
  const wave = Math.sin(animT * 2.4) * s * 0.035;
  c.fillStyle = '#b5452f';
  c.beginPath();
  c.moveTo(w * 0.74, gy - s * 1.4);
  c.quadraticCurveTo(w * 0.80, gy - s * 1.36 + wave, w * 0.86 + wave * 2, gy - s * 1.27);
  c.quadraticCurveTo(w * 0.80, gy - s * 1.24 + wave, w * 0.74, gy - s * 1.2);
  c.closePath();
  c.fill();
  // Brunnen davor
  const wx = w * 0.55, wy = gy + s * 0.14;
  c.fillStyle = '#8e8779';
  c.beginPath();
  c.ellipse(wx, wy, s * 0.18, s * 0.07, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = 'rgba(70, 120, 140, .9)';
  c.beginPath();
  c.ellipse(wx, wy - s * 0.01, s * 0.13, s * 0.045, 0, 0, Math.PI * 2);
  c.fill();
  // Menschenmenge, klein
  const r = mulberry(881);
  for (let i = 0; i < 7; i++) {
    const px = w * (0.24 + r() * 0.5), py = gy + s * (0.04 + r() * 0.16);
    const ph = s * (0.1 + r() * 0.05);
    c.fillStyle = 'rgba(40, 32, 24, .9)';
    c.beginPath();
    c.ellipse(px, py - ph * 0.4, ph * 0.16, ph * 0.4, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(px, py - ph * 0.8, ph * 0.14, 0, Math.PI * 2);
    c.fill();
  }
}

/** Zeichnet eine Szene in ein Canvas (Größe in CSS-Pixeln). */
export function paintIntroScene(canvas, index, w, h, time = 0, zoom = 1) {
  const scene = INTRO_SCENES[index] || INTRO_SCENES[0];
  const c = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : canvas;
  if (!c) return;
  animT = (Number(time) || 0) / 1000;
  c.clearRect(0, 0, w, h);
  // Langsamer Kameraschwenk (Ken Burns): das Bild atmet, ohne zu wackeln.
  if (zoom && zoom !== 1) {
    c.save();
    c.translate(w / 2, h * 0.52);
    c.scale(zoom, zoom);
    c.translate(-w / 2, -h * 0.52);
  }
  const mood = INTRO_SCENES.findIndex(s => s.id === scene.id);
  const horizon = skyAndHills(c, w, h, mood);
  // Baumreihe im Mittelgrund
  const r = mulberry(1201 + mood * 13);
  const count = Math.round(w / (44 - mood * 4));
  for (let i = 0; i < count; i++) {
    const depth = r();
    const x = r() * w;
    const y = horizon + h * (0.02 + depth * 0.22);
    const s = Math.min(w, h) * (0.04 + depth * 0.09);
    c.globalAlpha = 0.4 + depth * 0.6;
    pine(c, x, y, s, mood === 2 ? '#20301f' : '#243622');
    c.globalAlpha = 1;
  }
  ground(c, w, h, horizon, mood === 2 ? '#2a3a24' : '#2f4429');

  // Vordergrund-Rahmen: dunkles Grasband unten und Vignette, gibt Tiefe wie in einem Gemälde.
  c.save();
  const fg = c.createLinearGradient(0, h * 0.78, 0, h);
  fg.addColorStop(0, 'rgba(10, 20, 14, 0)');
  fg.addColorStop(1, 'rgba(8, 16, 12, .72)');
  c.fillStyle = fg;
  c.fillRect(0, h * 0.78, w, h * 0.22);
  pine(c, w * 0.015, h * 1.2, Math.min(w, h) * 0.4, '#132019');
  pine(c, w * 0.985, h * 1.22, Math.min(w, h) * 0.42, '#132019');
  const frameVig = c.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.78);
  frameVig.addColorStop(0, 'rgba(10, 14, 12, 0)');
  frameVig.addColorStop(1, 'rgba(8, 12, 10, .5)');
  c.fillStyle = frameVig;
  c.fillRect(0, 0, w, h);
  c.restore();
  // Dunstband am Horizont
  const mist = c.createLinearGradient(0, horizon - h * 0.06, 0, horizon + h * 0.16);
  mist.addColorStop(0, 'rgba(240, 226, 196, 0)');
  mist.addColorStop(0.5, 'rgba(238, 224, 196, .16)');
  mist.addColorStop(1, 'rgba(238, 224, 196, 0)');
  c.fillStyle = mist;
  c.fillRect(0, horizon - h * 0.06, w, h * 0.24);

  if (scene.id === 'arrival') {
    // Fluss vorn
    c.fillStyle = 'rgba(70, 122, 146, .55)';
    c.beginPath();
    c.moveTo(0, h);
    c.lineTo(0, horizon + h * 0.34);
    c.bezierCurveTo(w * 0.3, horizon + h * 0.3, w * 0.5, h * 0.86, w, h);
    c.closePath();
    c.fill();
    const s = Math.min(w, h) * 0.3;
    wagon(c, w * 0.46, horizon + h * 0.36, s);
    ox(c, w * 0.62, horizon + h * 0.36, s * 0.9);
    ox(c, w * 0.72, horizon + h * 0.39, s * 0.85);
    for (let i = 0; i < 4; i++) {
      const px = w * (0.26 + i * 0.055), py = horizon + h * 0.42;
      c.fillStyle = 'rgba(38, 30, 24, .92)';
      c.beginPath();
      c.ellipse(px, py - s * 0.18, s * 0.05, s * 0.13, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(px, py - s * 0.36, s * 0.045, 0, Math.PI * 2);
      c.fill();
    }
  } else if (scene.id === 'felling') {
    treeStumpScene(c, w, h, horizon);
  } else if (scene.id === 'smoke') {
    campScene(c, w, h, horizon);
    // Rauchsäulen am Horizont
    for (let i = 0; i < 3; i++) {
      const sx = w * (0.2 + i * 0.28);
      for (let k = 0; k < 7; k++) {
        const drift = Math.sin(animT * 0.6 + k * 0.9 + i) * (4 + k * 2.2);
        c.fillStyle = `rgba(196, 190, 184, ${0.14 - k * 0.017})`;
        c.beginPath();
        c.arc(sx + drift + k * 5, horizon - h * 0.04 - k * h * 0.035, 7 + k * 4, 0, Math.PI * 2);
        c.fill();
      }
    }
  } else {
    squareScene(c, w, h, horizon);
  }

  // Vignette und Filmkorn, damit es nach Zwischenbild aussieht
  const vig = c.createRadialGradient(w / 2, h * 0.5, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.8);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(6, 8, 6, .55)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
  const grain = mulberry(1234 + index);
  c.fillStyle = 'rgba(255, 255, 255, .035)';
  for (let i = 0; i < 420; i++) {
    c.fillRect(grain() * w, grain() * h, 1, 1);
  }
  if (zoom && zoom !== 1) c.restore();
}

/** Weiche Wolkenbänder, die dem Himmel Tiefe geben. */
function clouds(c, w, h, horizon, mood) {
  const r = mulberry(4400 + mood * 31);
  for (let i = 0; i < 6; i++) {
    const y = horizon * (0.1 + r() * 0.55);
    const cw = w * (0.16 + r() * 0.24);
    const x = r() * w - cw * 0.3;
    const g = c.createLinearGradient(0, y - h * 0.03, 0, y + h * 0.035);
    g.addColorStop(0, 'rgba(255, 232, 198, 0)');
    g.addColorStop(0.45, `rgba(255, 226, 186, ${0.05 + r() * 0.05})`);
    g.addColorStop(1, 'rgba(255, 210, 170, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x + cw / 2, y, cw, h * (0.008 + r() * 0.009), 0, 0, Math.PI * 2);
    c.fill();
  }
}

/** Ein Weg, der vom Dorf zu den Betrachtenden läuft. */
function road(c, w, h, x0, y0, mood) {
  const g = c.createLinearGradient(0, y0, 0, h);
  g.addColorStop(0, 'rgba(120, 102, 74, .55)');
  g.addColorStop(1, 'rgba(88, 74, 54, .72)');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x0 - w * 0.02, y0);
  c.quadraticCurveTo(x0 + w * 0.02, (y0 + h) / 2, x0 - w * 0.16, h);
  c.lineTo(x0 + w * 0.2, h);
  c.quadraticCurveTo(x0 + w * 0.06, (y0 + h) / 2, x0 + w * 0.03, y0);
  c.closePath();
  c.fill();
}

/** Titelbild für Startmenü und Sieg/Niederlage (ein größeres Bild). */
export function paintKeyArt(canvas, w, h, variant = 'title') {
  const c = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : canvas;
  if (!c) return;
  c.clearRect(0, 0, w, h);
  const mood = variant === 'defeat' ? 2 : variant === 'victory' ? 3 : 1;
  const horizon = skyAndHills(c, w, h, mood);
  clouds(c, w, h, horizon, mood);
  const r = mulberry(9091);
  // Waldreihe im Mittelgrund
  for (let i = 0; i < Math.round(w / 30); i++) {
    const depth = r();
    pine(c, r() * w, horizon + h * (0.03 + depth * 0.2),
      Math.min(w, h) * (0.06 + depth * 0.12), mood === 2 ? '#243020' : '#26371f');
  }
  ground(c, w, h, horizon, variant === 'defeat' ? '#3a2a20' : '#2f4429');
  road(c, w, h, w * 0.52, horizon + h * 0.2, mood);

  // Dorf oder Ruine — je nach Anlass.
  if (variant === 'defeat') {
    const s = Math.min(w, h) * 0.44;
    const bx = w * 0.46, gy = horizon + h * 0.3;
    // Glutschein hinter der Ruine
    const glow = c.createRadialGradient(bx, gy - s * 0.25, s * 0.05, bx, gy - s * 0.25, s * 1.5);
    glow.addColorStop(0, 'rgba(240, 138, 66, .40)');
    glow.addColorStop(0.45, 'rgba(200, 90, 42, .16)');
    glow.addColorStop(1, 'rgba(150, 60, 30, 0)');
    c.fillStyle = glow;
    c.fillRect(bx - s * 1.6, gy - s * 1.7, s * 3.2, s * 1.9);
    // Mauerreste: geborstene Krone, dazwischen der Blick ins Innere.
    softShadow(c, bx, gy + s * 0.03, s * 1.15, s * 0.14, 0.5);
    const jag = mulberry(777);
    const wallShape = (x0, x1, base, height) => {
      c.beginPath();
      c.moveTo(x0, base);
      const steps = 4;
      c.lineTo(x0, base - height * 0.9);
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const drop = height * (i % 2 ? 0.16 : 0.02) * (0.5 + jag() * 0.9);
        c.lineTo(x0 + (x1 - x0) * t, base - height * 0.9 + drop);
      }
      c.lineTo(x1, base - height * 0.62);
      c.lineTo(x1, base);
      c.closePath();
    };
    // dunkler Innenraum hinter der Lücke
    c.fillStyle = '#1b1511';
    c.fillRect(bx - s * 0.2, gy - s * 0.66, s * 0.42, s * 0.66);
    const stone = c.createLinearGradient(0, gy - s * 0.95, 0, gy);
    stone.addColorStop(0, '#6a5c50');
    stone.addColorStop(0.55, '#514640');
    stone.addColorStop(1, '#2e2620');
    // linke Wand
    wallShape(bx - s * 0.68, bx - s * 0.18, gy, s * 0.95);
    c.fillStyle = stone;
    c.fill();
    // rechte Wand, niedriger
    wallShape(bx + s * 0.22, bx + s * 0.7, gy, s * 0.72);
    c.fillStyle = stone;
    c.fill();
    // Ziegelreihen
    c.save();
    c.strokeStyle = 'rgba(30, 24, 19, .3)';
    c.lineWidth = Math.max(1, s * 0.012);
    for (let i = 1; i < 7; i++) {
      const y = gy - (i / 7) * s * 0.8;
      c.beginPath();
      c.moveTo(bx - s * 0.68, y);
      c.lineTo(bx - s * 0.18, y);
      c.stroke();
      if (i < 5) {
        c.beginPath();
        c.moveTo(bx + s * 0.22, y + s * 0.08);
        c.lineTo(bx + s * 0.7, y + s * 0.08);
        c.stroke();
      }
    }
    c.restore();
    // Turmstumpf links, geborsten
    wallShape(bx - s * 0.95, bx - s * 0.7, gy, s * 0.72);
    c.fillStyle = stone;
    c.fill();
    // verkohlter Dachbalken, der schräg in die Lücke ragt
    c.save();
    c.translate(bx - s * 0.1, gy - s * 0.6);
    c.rotate(-0.55);
    c.fillStyle = '#241b15';
    c.fillRect(-s * 0.04, 0, s * 0.08, s * 0.5);
    c.restore();
    // Glut am Boden und im offenen Dach
    const ember = mulberry(3131);
    for (let i = 0; i < 24; i++) {
      const ex = bx - s * 0.22 + ember() * s * 0.46;
      const ey = gy - ember() * ember() * s * 0.55;
      c.fillStyle = `rgba(250, ${128 + Math.round(ember() * 60)}, 60, ${0.22 + ember() * 0.45})`;
      c.beginPath();
      c.arc(ex, ey, s * (0.006 + ember() * 0.014), 0, Math.PI * 2);
      c.fill();
    }
    // Rauch steigt aus dem offenen Dach
    for (let i = 0; i < 10; i++) {
      c.fillStyle = `rgba(154, 150, 146, ${0.16 - i * 0.014})`;
      c.beginPath();
      c.arc(bx + Math.sin(i * 0.7) * s * 0.16 + i * s * 0.07, gy - s * 0.9 - i * s * 0.13,
        s * (0.12 + i * 0.045), 0, Math.PI * 2);
      c.fill();
    }
    // Umgekipptes Banner
    c.save();
    c.translate(w * 0.76, horizon + h * 0.36);
    c.rotate(0.5);
    c.strokeStyle = '#4d3a26';
    c.lineWidth = Math.max(2, s * 0.035);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -s * 1.1);
    c.stroke();
    c.fillStyle = '#7d3024';
    c.beginPath();
    c.moveTo(0, -s * 1.1);
    c.quadraticCurveTo(s * 0.5, -s * 1.04, 0, -s * 0.92);
    c.closePath();
    c.fill();
    c.restore();
  } else if (variant === 'victory') {
    const s = Math.min(w, h) * 0.4;
    squareScene(c, w, h, horizon);
    // Menge mit Fahnen: kleine Silhouetten und Flattern
    const rr = mulberry(2411);
    for (let i = 0; i < 12; i++) {
      const x = w * (0.2 + rr() * 0.6);
      const gy = horizon + h * (0.36 + rr() * 0.14);
      const sc = s * (0.14 + rr() * 0.08);
      c.fillStyle = 'rgba(30, 34, 26, .9)';
      c.beginPath();
      c.ellipse(x, gy - sc * 0.5, sc * 0.22, sc * 0.45, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(x, gy - sc * 1.05, sc * 0.2, 0, Math.PI * 2);
      c.fill();
      if (i % 3 === 0) {
        c.strokeStyle = '#4d3a26';
        c.lineWidth = Math.max(1.5, sc * 0.07);
        c.beginPath();
        c.moveTo(x + sc * 0.28, gy - sc * 0.2);
        c.lineTo(x + sc * 0.28, gy - sc * 1.7);
        c.stroke();
        c.fillStyle = i % 2 ? '#c8a03a' : '#b5452f';
        c.beginPath();
        c.moveTo(x + sc * 0.28, gy - sc * 1.7);
        c.quadraticCurveTo(x + sc * 0.8, gy - sc * 1.62, x + sc * 0.28, gy - sc * 1.42);
        c.closePath();
        c.fill();
      }
    }
  } else {
    // Titelbild: Dorf mit Weg, Ochsenkarren und Feldern
    squareScene(c, w, h, horizon);
    const s = Math.min(w, h) * 0.4;
    wagon(c, w * 0.2, horizon + h * 0.33, s * 0.34);
    ox(c, w * 0.29, horizon + h * 0.33, s * 0.28);
    // Heuschober am Wegrand
    for (const [hx, hs] of [[w * 0.8, 0.16], [w * 0.88, 0.11]]) {
      const hh = s * hs;
      const base = horizon + h * 0.36;
      c.fillStyle = '#9c7a45';
      c.beginPath();
      c.moveTo(hx - hh * 0.5, base);
      c.lineTo(hx, base - hh * 1.1);
      c.lineTo(hx + hh * 0.5, base);
      c.closePath();
      c.fill();
      c.fillStyle = 'rgba(40, 30, 18, .28)';
      c.fillRect(hx - hh * 0.5, base - hh * 0.12, hh, hh * 0.08);
    }
    // Felder mit Furchen am unteren Rand: der Blick wandert ins Dorf hinein.
    const furrow = mulberry(6161);
    for (let i = 0; i < 22; i++) {
      const y = horizon + h * (0.42 + furrow() * 0.5);
      const x = furrow() * w;
      c.strokeStyle = `rgba(122, 104, 70, ${0.05 + furrow() * 0.12})`;
      c.lineWidth = 1 + furrow() * 1.6;
      c.beginPath();
      c.moveTo(x - w * 0.06, y);
      c.quadraticCurveTo(x, y - 3, x + w * 0.06, y);
      c.stroke();
    }
  }

  // Rahmen: dunkles Vordergrundgras, zwei Bäume, Nebel, Vignette, Korn.
  c.save();
  const fg = c.createLinearGradient(0, h * 0.72, 0, h);
  fg.addColorStop(0, 'rgba(12, 18, 12, 0)');
  fg.addColorStop(1, 'rgba(10, 14, 10, .66)');
  c.fillStyle = fg;
  c.fillRect(0, h * 0.72, w, h * 0.28);
  pine(c, w * 0.015, h * 1.18, Math.min(w, h) * 0.5, '#132019');
  pine(c, w * 0.985, h * 1.2, Math.min(w, h) * 0.54, '#132019');
  const mist = c.createLinearGradient(0, horizon - h * 0.05, 0, horizon + h * 0.2);
  mist.addColorStop(0, 'rgba(240, 226, 196, 0)');
  mist.addColorStop(0.5, 'rgba(238, 224, 196, .14)');
  mist.addColorStop(1, 'rgba(238, 224, 196, 0)');
  c.fillStyle = mist;
  c.fillRect(0, horizon - h * 0.05, w, h * 0.25);
  const vig = c.createRadialGradient(w / 2, h * 0.46, Math.min(w, h) * 0.3, w / 2, h * 0.5, Math.max(w, h) * 0.8);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(4, 6, 5, .64)');
  c.fillStyle = vig;
  c.fillRect(0, 0, w, h);
  c.restore();
  const grain = mulberry(4711);
  c.fillStyle = 'rgba(255, 255, 255, .03)';
  for (let i = 0; i < Math.round(w * h * 0.0012); i++) {
    c.fillRect(grain() * w, grain() * h, 1, 1);
  }
}

/** Kleines Vorschaubild für den Startscreen (Szene 1, ohne Text). */
export function makeIntroThumb(size = 220) {
  const cv = makeCanvas(size, size * 0.62);
  paintIntroScene(cv, 0, size, size * 0.62);
  return cv;
}

/**
 * Titelbild mit Schriftfläche: der Startbildschirm legt seine Überschrift
 * selbst darüber, deshalb bleibt die Mitte hier ruhig.
 */
export function paintTitleCanvas(ctx, w, h) {
  paintKeyArt(ctx, w, h, 'title');
}
