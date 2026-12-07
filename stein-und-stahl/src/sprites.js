// Prozedurale Grafik für Stein & Stahl.
// Alles wird zur Laufzeit mit Canvas gezeichnet: keine Bilddateien, keine Ladezeiten.
// Blickrichtung: schräge Draufsicht von leicht oben, Licht von links oben.

import { BUILDINGS } from './config.js';

const DARK = 'rgba(18, 14, 12, .55)';

export function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  return canvas;
}

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amount >= 0) {
    r += (255 - r) * amount; g += (255 - g) * amount; b += (255 - b) * amount;
  } else {
    r *= 1 + amount; g *= 1 + amount; b *= 1 + amount;
  }
  return `rgb(${r | 0}, ${g | 0}, ${b | 0})`;
}

function withAlpha(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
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
  const seedRand = mulberry(1000 + variant * 77);
  // Alle Varianten mit derselben Basisfarbe: kein Schachbrettmuster.
  ctx.fillStyle = '#6f8c46';
  ctx.fillRect(0, 0, ts, ts);
  // Große, weiche Farbinseln
  for (let i = 0; i < 7; i++) {
    const x = seedRand() * ts, y = seedRand() * ts;
    const r = ts * (0.18 + seedRand() * 0.22);
    const tone = seedRand();
    ctx.fillStyle = tone > 0.5 ? 'rgba(126,150,78,.28)' : 'rgba(92,116,56,.22)';
    ellipse(ctx, x, y, r, r * 0.8);
  }
  // Weiche Pinselstriche für Textur
  for (let i = 0; i < 10; i++) {
    const x = seedRand() * ts, y = seedRand() * ts;
    ctx.strokeStyle = 'rgba(104,128,62,.18)';
    ctx.lineWidth = ts * 0.05;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + ts * 0.2, y - ts * 0.1, x + ts * 0.4, y);
    ctx.stroke();
  }
  // Feine Grasstruktur
  for (let i = 0; i < 26; i++) {
    const x = seedRand() * ts, y = seedRand() * ts;
    ctx.strokeStyle = seedRand() > 0.5 ? 'rgba(72,96,42,.35)' : 'rgba(140,164,92,.32)';
    ctx.lineWidth = Math.max(1, ts * 0.012);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (seedRand() - 0.5) * ts * 0.05, y - ts * (0.04 + seedRand() * 0.05));
    ctx.stroke();
  }
  // Einzelne Blüten und Steinchen
  for (let i = 0; i < 4; i++) {
    const x = seedRand() * ts, y = seedRand() * ts;
    if (seedRand() > 0.45) {
      ctx.fillStyle = seedRand() > 0.5 ? 'rgba(232,224,150,.55)' : 'rgba(226,236,244,.4)';
      ellipse(ctx, x, y, ts * 0.014, ts * 0.014);
    } else {
      ctx.fillStyle = 'rgba(120,116,104,.35)';
      ellipse(ctx, x, y, ts * 0.022, ts * 0.016);
    }
  }
  return canvas;
}

export function drawDirtTile(ctx, ts, seed = 5) {
  const rnd = mulberry(seed);
  ctx.fillStyle = '#8d7346';
  ctx.fillRect(0, 0, ts, ts);
  for (let i = 0; i < 20; i++) {
    const x = rnd() * ts, y = rnd() * ts, r = ts * (0.05 + rnd() * 0.12);
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(157,130,86,.5)' : 'rgba(112,91,58,.45)';
    ellipse(ctx, x, y, r, r * 0.7);
  }
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = 'rgba(90,74,50,.5)';
    ellipse(ctx, rnd() * ts, rnd() * ts, ts * 0.02, ts * 0.015);
  }
}

export function drawWaterTile(ctx, ts, seed = 9) {
  const rnd = mulberry(seed);
  const grad = ctx.createLinearGradient(0, 0, ts, ts);
  grad.addColorStop(0, '#2f5f7a');
  grad.addColorStop(1, '#28536b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, ts, ts);
  ctx.strokeStyle = 'rgba(160,205,225,.25)';
  ctx.lineWidth = Math.max(1, ts * 0.02);
  for (let i = 0; i < 4; i++) {
    const y = rnd() * ts;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(ts * 0.3, y - ts * 0.06, ts * 0.7, y + ts * 0.06, ts, y);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- Rohstoffe

export function drawResource(ctx, kind, variant, ts, alpha = 1) {
  const s = ts;
  ctx.save();
  ctx.globalAlpha = alpha;
  // Schatten
  ellipse(ctx, s * 0.5, s * 0.78, s * 0.34, s * 0.13, DARK);
  if (kind === 'tree') {
    const trunkW = s * 0.13;
    ctx.fillStyle = '#5b4128';
    ctx.fillRect(s * 0.435, s * 0.6, trunkW, s * 0.24);
    const layers = 3;
    for (let i = 0; i < layers; i++) {
      const y = s * (0.24 + i * 0.17);
      const w = s * (0.66 - i * 0.09) + (variant === 1 ? i * s * 0.02 : 0);
      ctx.fillStyle = i === 0 ? '#3f6b34' : i === 1 ? '#48793b' : '#547f3f';
      ctx.beginPath();
      ctx.moveTo(s * 0.5, y - s * 0.26);
      ctx.lineTo(s * 0.5 + w / 2, y + s * 0.12);
      ctx.lineTo(s * 0.5 - w / 2, y + s * 0.12);
      ctx.closePath();
      ctx.fill();
      // Lichtkante
      ctx.fillStyle = 'rgba(170,208,126,.28)';
      ctx.beginPath();
      ctx.moveTo(s * 0.5, y - s * 0.26);
      ctx.lineTo(s * 0.5 - w * 0.26, y + s * 0.1);
      ctx.lineTo(s * 0.5 - w * 0.05, y + s * 0.02);
      ctx.closePath();
      ctx.fill();
    }
  } else if (kind === 'berry') {
    ctx.fillStyle = '#3d6a35';
    ellipse(ctx, s * 0.5, s * 0.6, s * 0.3, s * 0.22);
    ellipse(ctx, s * 0.38, s * 0.66, s * 0.18, s * 0.15);
    ctx.fillStyle = '#d94a63';
    for (let i = 0; i < 6; i++) {
      const a = i * 1.7 + variant;
      ellipse(ctx, s * 0.5 + Math.cos(a) * s * 0.18, s * 0.6 + Math.sin(a) * s * 0.12, s * 0.035, s * 0.035, '#e05a72');
    }
  } else if (kind === 'gold') {
    ctx.fillStyle = '#6b6257';
    ctx.beginPath();
    ctx.moveTo(s * 0.16, s * 0.78);
    ctx.lineTo(s * 0.3, s * 0.42);
    ctx.lineTo(s * 0.54, s * 0.36);
    ctx.lineTo(s * 0.84, s * 0.6);
    ctx.lineTo(s * 0.8, s * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8c8377';
    ctx.beginPath();
    ctx.moveTo(s * 0.3, s * 0.42);
    ctx.lineTo(s * 0.54, s * 0.36);
    ctx.lineTo(s * 0.62, s * 0.58);
    ctx.lineTo(s * 0.36, s * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2c94c';
    for (const [x, y] of [[0.42, 0.56], [0.58, 0.5], [0.64, 0.66], [0.5, 0.66], [0.34, 0.66]]) {
      ellipse(ctx, s * x, s * y, s * 0.05, s * 0.04, '#f5cd58');
      ellipse(ctx, s * x - s * 0.012, s * y - s * 0.012, s * 0.02, s * 0.015, '#fff0a8');
    }
  } else if (kind === 'stone') {
    ctx.fillStyle = '#77746e';
    ctx.beginPath();
    ctx.moveTo(s * 0.14, s * 0.78);
    ctx.lineTo(s * 0.26, s * 0.46);
    ctx.lineTo(s * 0.52, s * 0.4);
    ctx.lineTo(s * 0.7, s * 0.52);
    ctx.lineTo(s * 0.86, s * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#93908a';
    ctx.beginPath();
    ctx.moveTo(s * 0.26, s * 0.46);
    ctx.lineTo(s * 0.52, s * 0.4);
    ctx.lineTo(s * 0.56, s * 0.56);
    ctx.lineTo(s * 0.3, s * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.18)';
    ctx.fillRect(s * 0.3, s * 0.44, s * 0.14, s * 0.04);
  }
  ctx.restore();
}

// ---------------------------------------------------------------- Einheiten

// Weltkoordinaten -> Bild: Blick leicht von oben, Einheiten stehen aufrecht.
export function drawUnit(ctx, unit, def, time, tsSec = 1) {
  const scale = 1.32;
  const bob = unit.state === 'moving' ? Math.abs(Math.sin(time * 9)) * 2.2 : unit.state === 'working' ? Math.sin(time * 7) * 1.4 : Math.sin(time * 1.6) * 0.6;
  const stride = unit.state === 'moving' ? Math.sin(time * 12) : 0;
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(0, -bob);
  ellipse(ctx, 0, 1, 9, 3.6, DARK);
  const color = def.color || '#d9c39a';
  const dark = shade(color, -0.35);
  const skin = '#e8bb8c';

  const swing = unit.state === 'attacking' ? Math.max(0, Math.sin(time * 14)) * 0.9 : 0;
  const isVillager = unit.type === 'villager';
  const carrying = unit.carrying > 0.5;

  const legColor = '#4a3b2c';
  // Beine
  ctx.strokeStyle = legColor;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (unit.type === 'ram') {
    // Räder
    for (const ox of [-7, 7]) {
      ctx.fillStyle = '#5b4128';
      ellipse(ctx, ox, 2, 6, 6);
      ctx.strokeStyle = '#3a2a1b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ox, 2, 5.4, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = time * (unit.state === 'moving' ? 4 : 0.5) + i * Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(ox, 2);
        ctx.lineTo(ox + Math.cos(a) * 5, 2 + Math.sin(a) * 5);
        ctx.stroke();
      }
    }
  } else if (unit.type === 'horseman') {
    // Pferdekörper
    ctx.fillStyle = '#7a5230';
    ellipse(ctx, 0, -6, 12, 6.5);
    ctx.fillStyle = '#6b4527';
    ellipse(ctx, 8, -9, 4, 5.5);
    // Hufe
    ctx.strokeStyle = '#4b3221';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-7, -2); ctx.lineTo(-7 + stride * 3, 2);
    ctx.moveTo(-3, -2); ctx.lineTo(-3 - stride * 3, 2);
    ctx.moveTo(4, -2); ctx.lineTo(4 + stride * 3, 2);
    ctx.moveTo(8, -2); ctx.lineTo(8 - stride * 3, 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-2.4, -12);
    ctx.lineTo(-2.4 - stride * 2.4, 0);
    ctx.moveTo(2.4, -12);
    ctx.lineTo(2.4 + stride * 2.4, 0);
    ctx.stroke();
  }

  if (unit.type === 'ram') {
    // Rammbock-Körper
    roundRect(ctx, -13, -18, 26, 14, 4);
    ctx.fillStyle = '#8a6138';
    ctx.fill();
    ctx.fillStyle = '#6b4a2a';
    ctx.fillRect(-13, -10, 26, 4);
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 1.5;
    roundRect(ctx, -13, -18, 26, 14, 4);
    ctx.stroke();
    ctx.fillStyle = '#3c2a1a';
    roundRect(ctx, -4, -24, 12, 8, 3);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillRect(-2, -30, 4, 8);
    ctx.beginPath();
    ctx.moveTo(-2, -30);
    ctx.lineTo(0, -19);
    ctx.lineTo(2, -30);
    ctx.closePath();
    ctx.fill();
  } else {
    // Rumpf/Tunika
    ctx.fillStyle = isVillager ? '#8a6f4e' : color;
    roundRect(ctx, -5, -22, 10, 12, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    ctx.fillRect(2, -22, 3, 12);
    // Kopf
    ellipse(ctx, 0, -25, 4, 4.4, skin);
    if (!isVillager) {
      // Helm
      ctx.fillStyle = '#9aa3ad';
      ctx.beginPath();
      ctx.arc(0, -26, 4.6, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#7c848d';
      ctx.fillRect(-4.6, -26.4, 9.2, 1.6);
    } else {
      ctx.fillStyle = '#a97c4d';
      ellipse(ctx, 0, -28, 4.2, 2.2);
    }
    // Augen
    ctx.fillStyle = '#3b2a1e';
    ctx.fillRect(-1.6, -25.6, 1.2, 1.2);
    ctx.fillRect(1, -25.6, 1.2, 1.2);

    // Arme
    const armSwing = unit.state === 'moving' ? stride * 2 : unit.state === 'working' ? Math.sin(time * 8) * 2.4 : swing * 3;
    ctx.strokeStyle = skin;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-4.6, -18);
    ctx.lineTo(-6.4 - armSwing * 0.4, -12 + armSwing * 0.4);
    ctx.stroke();

    // Werkzeug/Waffe
    if (isVillager) {
      if (carrying) {
        // Traglast
        const col = unit.carryType === 'wood' ? '#8a6138' : unit.carryType === 'gold' ? '#f2c94c' : unit.carryType === 'stone' ? '#8d8a84' : '#d94a63';
        ctx.fillStyle = col;
        roundRect(ctx, -2, -34, 8, 7, 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        // Axt oder Hacke
        ctx.strokeStyle = '#7a5836';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(4.6, -18);
        ctx.lineTo(8 + swing * 2, -26 - swing * 3);
        ctx.stroke();
        ctx.fillStyle = '#b8bec6';
        ctx.beginPath();
        ctx.moveTo(7 + swing * 2, -27 - swing * 3);
        ctx.lineTo(11 + swing * 2, -25 - swing * 3);
        ctx.lineTo(9 + swing * 2, -22 - swing * 3);
        ctx.closePath();
        ctx.fill();
      }
    } else if (unit.type === 'spearman') {
      ctx.strokeStyle = '#7a5836';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (unit.facing < 0) {
        ctx.moveTo(4, -20);
        ctx.lineTo(4 - 10 - swing * 4, -24);
      } else {
        ctx.moveTo(4, -20);
        ctx.lineTo(14 + swing * 6, -22 - swing * 2);
      }
      ctx.stroke();
      ctx.fillStyle = '#cfd6de';
      ctx.beginPath();
      if (unit.facing < 0) {
        ctx.moveTo(-6 - swing * 4, -25);
        ctx.lineTo(-9 - swing * 4, -23);
        ctx.lineTo(-5 - swing * 4, -22);
      } else {
        ctx.moveTo(14 + swing * 6, -24 - swing * 2);
        ctx.lineTo(19 + swing * 6, -22 - swing * 2);
        ctx.lineTo(14 + swing * 6, -20 - swing * 2);
      }
      ctx.closePath();
      ctx.fill();
      // Schild
      ctx.fillStyle = dark;
      ctx.beginPath();
      ctx.ellipse(unit.facing < 0 ? 5 : -5, -17, 3.4, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d8c48a';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (unit.type === 'archer') {
      ctx.fillStyle = color;
      roundRect(ctx, -4.6, -21, 9, 11, 3);
      ctx.fill();
      ctx.strokeStyle = '#8a6b42';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(unit.facing < 0 ? -8 : 8, -17, 7, -Math.PI * 0.55, Math.PI * 0.55);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(235,235,220,.7)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(unit.facing < 0 ? -8 : 8, -23);
      ctx.lineTo(unit.facing < 0 ? -4 : 4, -17);
      ctx.stroke();
    } else if (unit.type === 'horseman') {
      // Lanze
      ctx.strokeStyle = '#7a5836';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-14, -20);
      ctx.lineTo(18, -30);
      ctx.stroke();
      ctx.fillStyle = '#d6dde5';
      ctx.beginPath();
      ctx.moveTo(18, -30);
      ctx.lineTo(24, -31);
      ctx.lineTo(19, -27);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---------------------------------------------------------------- Gebäude

export function drawBuilding(ctx, type, playerColor, time, opts = {}) {
  const c = playerColor;
  const flag = (ctx, x, y, w, h, phase = 0) => {
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - h);
    ctx.stroke();
    ctx.fillStyle = c.main;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    const wave = Math.sin(time * 2.4 + phase) * 1.6;
    ctx.quadraticCurveTo(x + w * 0.5, y - h - 2 + wave, x + w, y - h + 2 + wave * 0.4);
    ctx.lineTo(x + w, y - h + 8 + wave * 0.4);
    ctx.quadraticCurveTo(x + w * 0.5, y - h + 6 + wave, x, y - h + 7);
    ctx.closePath();
    ctx.fill();
  };
  const windowGlow = (ctx, x, y, w, h) => {
    ctx.fillStyle = '#2a2018';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#ffcf7a';
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = 'rgba(255,236,190,.55)';
    ctx.fillRect(x + 1, y + 1, (w - 2) * 0.45, h - 2);
  };
  const stoneBase = (ctx, w, h, color = '#9a958c') => {
    roundRect(ctx, -w / 2, -h * 0.55, w, h * 0.5, 3);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,34,28,.35)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h * 0.55 + (h * 0.5 * i) / 3);
      ctx.lineTo(w / 2, -h * 0.55 + (h * 0.5 * i) / 3);
      ctx.stroke();
    }
  };
  ctx.save();

  if (type === 'townCenter') {
    // Steinfundament
    stoneBase(ctx, 46, 60);
    // Haupthaus
    roundRect(ctx, -20, -46, 40, 34, 3);
    ctx.fillStyle = '#8b6b46';
    ctx.fill();
    ctx.strokeStyle = 'rgba(50,36,22,.6)';
    ctx.lineWidth = 1.2;
    for (let i = -14; i <= 14; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, -46);
      ctx.lineTo(i, -13);
      ctx.stroke();
    }
    // Dach
    ctx.fillStyle = '#c9a55f';
    ctx.beginPath();
    ctx.moveTo(-26, -46);
    ctx.lineTo(0, -70);
    ctx.lineTo(26, -46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.25)';
    ctx.beginPath();
    ctx.moveTo(-26, -46);
    ctx.lineTo(0, -70);
    ctx.lineTo(-4, -46);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,30,.5)';
    ctx.beginPath();
    ctx.moveTo(-13, -58);
    ctx.lineTo(13, -58);
    ctx.stroke();
    // Tür + Fenster
    ctx.fillStyle = '#4a3320';
    roundRect(ctx, -5, -30, 10, 16, 1.5);
    ctx.fill();
    windowGlow(ctx, -15, -39, 6, 6);
    windowGlow(ctx, 9, -39, 6, 6);
    // Turm
    roundRect(ctx, 14, -66, 15, 40, 2);
    ctx.fillStyle = '#9a7a52';
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,44,26,.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#c9a55f';
    ctx.beginPath();
    ctx.moveTo(11, -66);
    ctx.lineTo(21.5, -82);
    ctx.lineTo(32, -66);
    ctx.closePath();
    ctx.fill();
    windowGlow(ctx, 19, -58, 5, 5);
    flag(ctx, 21.5, -82, 12, 10, 0);
  } else if (type === 'house') {
    stoneBase(ctx, 30, 34, '#8b8680');
    roundRect(ctx, -13, -32, 26, 22, 2);
    ctx.fillStyle = '#a4805a';
    ctx.fill();
    ctx.fillStyle = '#b98f5e';
    ctx.beginPath();
    ctx.moveTo(-18, -32);
    ctx.lineTo(0, -48);
    ctx.lineTo(18, -32);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.22)';
    ctx.beginPath();
    ctx.moveTo(-18, -32);
    ctx.lineTo(0, -48);
    ctx.lineTo(-5, -32);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a3320';
    roundRect(ctx, -3.5, -22, 7, 12, 1);
    ctx.fill();
    windowGlow(ctx, -10, -27, 4.5, 4.5);
    windowGlow(ctx, 6, -27, 4.5, 4.5);
    // Schornstein mit Rauch
    ctx.fillStyle = '#7b6a58';
    ctx.fillRect(6, -48, 4, 8);
    ctx.fillStyle = 'rgba(230,230,230,.28)';
    for (let i = 0; i < 3; i++) {
      const t = (time * 0.5 + i * 0.33) % 1;
      ellipse(ctx, 8 + t * 6, -50 - t * 16, 2 + t * 3, 1.6 + t * 2.4 - (t > 0.7 ? (t - 0.7) * 12 : 0));
    }
  } else if (type === 'farm') {
    // Umzäuntes Feld mit Furchen und Getreide
    ctx.fillStyle = '#7a6a44';
    roundRect(ctx, -24, -30, 48, 32, 2);
    ctx.fill();
    ctx.fillStyle = '#8a5f36';
    roundRect(ctx, -21, -27, 42, 26, 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(78,52,28,.55)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(-21 + 3 + i * 7.2, -27);
      ctx.lineTo(-21 + 3 + i * 7.2, -1);
      ctx.stroke();
    }
    // Ähren
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 4; j++) {
        const x = -18 + i * 7.2, y = -23 + j * 6;
        const sway = Math.sin(time * 1.8 + i * 0.7 + j) * 1.1;
        ctx.strokeStyle = '#a9b74e';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y + 3);
        ctx.lineTo(x + sway, y - 2.5);
        ctx.stroke();
        ctx.fillStyle = '#d9c454';
        ellipse(ctx, x + sway, y - 3.4, 1.5, 2.1);
      }
    }
    // Zaun
    ctx.strokeStyle = '#9b7a4e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, -31); ctx.lineTo(24, -31);
    ctx.moveTo(-24, -10); ctx.lineTo(24, -10);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const x = -24 + i * 8;
      ctx.beginPath();
      ctx.moveTo(x, -32);
      ctx.lineTo(x, -8);
      ctx.stroke();
    }
    // Vogelscheuche
    ctx.strokeStyle = '#6b4a2a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, -12);
    ctx.lineTo(-14, -28);
    ctx.moveTo(-18, -24);
    ctx.lineTo(-10, -24);
    ctx.stroke();
    ctx.fillStyle = c.main;
    ctx.fillRect(-16, -30, 4.5, 5);
    ctx.fillStyle = '#e8c9a0';
    ellipse(ctx, -13.75, -31.5, 2.2, 2.2);
    ctx.fillStyle = '#c9a55f';
    ellipse(ctx, -13.75, -33, 3, 1.4);
  } else if (type === 'lumberCamp' || type === 'miningCamp') {
    stoneBase(ctx, 26, 30, '#8d8880');
    roundRect(ctx, -11, -28, 22, 20, 2);
    ctx.fillStyle = '#8f6b45';
    ctx.fill();
    ctx.fillStyle = '#a87f4f';
    ctx.beginPath();
    ctx.moveTo(-15, -28);
    ctx.lineTo(0, -40);
    ctx.lineTo(15, -28);
    ctx.closePath();
    ctx.fill();
    if (type === 'lumberCamp') {
      // Holzstapel
      ctx.fillStyle = '#7a5836';
      for (let i = 0; i < 3; i++) {
        roundRect(ctx, 12 + (i % 2) * 2, -6 - i * 4, 12, 4, 2);
        ctx.fill();
      }
      ctx.fillStyle = '#c9b18a';
      ellipse(ctx, 24, -4, 2, 2);
      // Säge
      ctx.strokeStyle = '#b8bec6';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-18, -2);
      ctx.lineTo(-8, -10);
      ctx.stroke();
    } else {
      // Erzhaufen
      ctx.fillStyle = '#6f6b64';
      ellipse(ctx, 16, -4, 7, 3.4);
      ctx.fillStyle = '#f2c94c';
      ellipse(ctx, 15, -5, 1.6, 1.2);
      ellipse(ctx, 18, -4.4, 1.3, 1);
      // Spitzhacke
      ctx.strokeStyle = '#7a5836';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16, -2);
      ctx.lineTo(-9, -12);
      ctx.stroke();
      ctx.strokeStyle = '#b8bec6';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12, -13);
      ctx.lineTo(-6, -11);
      ctx.stroke();
    }
    windowGlow(ctx, -6, -22, 4, 4);
    windowGlow(ctx, 2, -22, 4, 4);
  } else if (type === 'barracks') {
    stoneBase(ctx, 44, 54, '#918b82');
    roundRect(ctx, -19, -42, 38, 30, 2);
    ctx.fillStyle = '#7d6040';
    ctx.fill();
    ctx.strokeStyle = 'rgba(44,30,18,.5)';
    ctx.lineWidth = 1;
    for (let i = -14; i <= 14; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, -42);
      ctx.lineTo(i, -12);
      ctx.stroke();
    }
    ctx.fillStyle = '#8a6c8f';
    ctx.beginPath();
    ctx.moveTo(-25, -42);
    ctx.lineTo(0, -62);
    ctx.lineTo(25, -42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.main;
    ctx.beginPath();
    ctx.moveTo(16, -44);
    ctx.lineTo(24, -50);
    ctx.lineTo(24, -38);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3d2a18';
    roundRect(ctx, -6, -28, 12, 16, 1.5);
    ctx.fill();
    windowGlow(ctx, -15, -36, 5, 5);
    windowGlow(ctx, 10, -36, 5, 5);
    // Waffenständer
    ctx.strokeStyle = '#6b4a2a';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-24 + i * 3, 0);
      ctx.lineTo(-20 + i * 3, -14);
      ctx.stroke();
    }
    ctx.fillStyle = '#cfd6de';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-20.4 + i * 3, -15);
      ctx.lineTo(-18.8 + i * 3, -15);
      ctx.lineTo(-19.6 + i * 3, -11);
      ctx.closePath();
      ctx.fill();
    }
    flag(ctx, -21, -58, 12, 10, 1.2);
  } else if (type === 'stable') {
    stoneBase(ctx, 44, 46, '#8d8880');
    roundRect(ctx, -20, -36, 40, 26, 2);
    ctx.fillStyle = '#8a6746';
    ctx.fill();
    ctx.fillStyle = '#9c7a52';
    ctx.beginPath();
    ctx.moveTo(-24, -36);
    ctx.lineTo(0, -50);
    ctx.lineTo(24, -36);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b2a1b';
    roundRect(ctx, -10, -24, 20, 14, 2);
    ctx.fill();
    ctx.strokeStyle = '#6b4a2a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.lineTo(12, -16);
    ctx.stroke();
    // Pferde
    for (const [x, flip] of [[20, 1], [-24, -1]]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.scale(flip, 1);
      ctx.fillStyle = '#7a5230';
      ellipse(ctx, 0, -8, 7, 4);
      ellipse(ctx, 5, -11, 2.6, 3.4);
      ctx.strokeStyle = '#4b3221';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, -5); ctx.lineTo(-4, 0);
      ctx.moveTo(4, -5); ctx.lineTo(4, 0);
      ctx.stroke();
      ctx.restore();
    }
    flag(ctx, -20, -46, 10, 8, 2.2);
  } else if (type === 'blacksmith') {
    stoneBase(ctx, 30, 36, '#87827a');
    roundRect(ctx, -12, -30, 24, 20, 2);
    ctx.fillStyle = '#6e5a48';
    ctx.fill();
    ctx.fillStyle = '#4d4440';
    ctx.beginPath();
    ctx.moveTo(-18, -30);
    ctx.lineTo(0, -44);
    ctx.lineTo(18, -30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.beginPath();
    ctx.moveTo(-18, -30);
    ctx.lineTo(0, -44);
    ctx.lineTo(-4, -30);
    ctx.closePath();
    ctx.fill();
    // Esse mit Feuer
    ctx.fillStyle = '#3c3028';
    ctx.fillRect(2, -46, 7, 10);
    const glow = 0.65 + Math.sin(time * 6) * 0.2;
    ctx.fillStyle = `rgba(255,150,60,${glow})`;
    ellipse(ctx, 5.5, -33, 4.5, 3.2);
    ctx.fillStyle = `rgba(255,230,150,${glow})`;
    ellipse(ctx, 5.5, -34, 2.2, 1.6);
    // Rauch
    ctx.fillStyle = 'rgba(60,55,50,.25)';
    for (let i = 0; i < 3; i++) {
      const t = (time * 0.6 + i * 0.33) % 1;
      ellipse(ctx, 5.5 + t * 7, -48 - t * 14, 2.4 + t * 3, 2 + t * 2.4);
    }
    // Amboss
    ctx.fillStyle = '#4a4a4a';
    roundRect(ctx, -18, -8, 10, 4, 1);
    ctx.fill();
    ctx.fillRect(-16, -12, 6, 4);
    windowGlow(ctx, -8, -24, 4.5, 4.5);
  } else if (type === 'tower') {
    stoneBase(ctx, 22, 34, '#8f8a82');
    roundRect(ctx, -9, -52, 18, 44, 2);
    ctx.fillStyle = '#a29b90';
    ctx.fill();
    ctx.strokeStyle = 'rgba(50,44,38,.4)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-9, -52 + i * 9);
      ctx.lineTo(9, -52 + i * 9);
      ctx.stroke();
    }
    ctx.fillStyle = c.main;
    ctx.beginPath();
    ctx.moveTo(-11, -52);
    ctx.lineTo(0, -70);
    ctx.lineTo(11, -52);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = withAlpha(c.main, 0.5);
    ctx.fillRect(-9, -48, 18, 3);
    // Schießscharte
    ctx.fillStyle = '#2b241d';
    ctx.fillRect(-2, -40, 4, 8);
    flag(ctx, 0, -70, 9, 7, 0.7);
  } else if (type === 'siegeWorkshop') {
    stoneBase(ctx, 44, 46, '#8a857d');
    roundRect(ctx, -18, -34, 36, 24, 2);
    ctx.fillStyle = '#7d5f3f';
    ctx.fill();
    ctx.fillStyle = '#6b6357';
    ctx.beginPath();
    ctx.moveTo(-22, -34);
    ctx.lineTo(0, -48);
    ctx.lineTo(22, -34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3b2a1b';
    roundRect(ctx, -6, -22, 12, 12, 1.5);
    ctx.fill();
    // Holzbalken und Rammbock
    ctx.fillStyle = '#8a6138';
    roundRect(ctx, 16, -14, 18, 6, 3);
    ctx.fill();
    ctx.fillStyle = '#6b4a2a';
    for (const ox of [20, 30]) ellipse(ctx, ox, -6, 4, 4);
    windowGlow(ctx, -14, -30, 5, 5);
    flag(ctx, -18, -44, 10, 8, 1.6);
  } else if (type === 'wonder') {
    // Stufenfundament
    ctx.fillStyle = '#8f8878';
    roundRect(ctx, -26, -12, 52, 12, 2);
    ctx.fill();
    ctx.fillStyle = '#a29a88';
    roundRect(ctx, -22, -21, 44, 10, 2);
    ctx.fill();
    // Säulenreihe
    for (let i = 0; i < 5; i++) {
      const x = -20 + i * 10;
      ctx.fillStyle = '#ded2b8';
      ctx.fillRect(x, -44, 5, 23);
      ctx.fillStyle = 'rgba(110,94,70,.4)';
      ctx.fillRect(x + 3.4, -44, 1.6, 23);
      ctx.fillStyle = '#efe6cf';
      ctx.fillRect(x - 1, -46, 7, 3);
    }
    // Dachbalken und Giebel
    ctx.fillStyle = '#c9bb9c';
    ctx.beginPath();
    ctx.moveTo(-28, -46);
    ctx.lineTo(0, -66);
    ctx.lineTo(28, -46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.main;
    ctx.beginPath();
    ctx.moveTo(-28, -46);
    ctx.lineTo(0, -66);
    ctx.lineTo(0, -46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = withAlpha(c.main, 0.45);
    ctx.beginPath();
    ctx.moveTo(0, -66);
    ctx.lineTo(28, -46);
    ctx.lineTo(0, -46);
    ctx.closePath();
    ctx.fill();
    // Kuppel mit Leuchtkugel
    ctx.fillStyle = '#f0e6cc';
    ctx.beginPath();
    ctx.arc(0, -66, 8, Math.PI, 0);
    ctx.fill();
    const pulse = 0.55 + Math.sin(time * 2.2) * 0.3;
    const halo = ctx.createRadialGradient ? ctx.createRadialGradient(0, -80, 1, 0, -80, 14) : null;
    if (halo) {
      halo.addColorStop(0, `rgba(255,238,170,${0.85 * pulse + 0.15})`);
      halo.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = halo;
      ellipse(ctx, 0, -80, 14, 14);
    }
    ctx.fillStyle = `rgba(255,240,180,${0.85})`;
    ellipse(ctx, 0, -80, 5, 5);
    ctx.fillStyle = '#fffdf2';
    ellipse(ctx, -1, -81.4, 2, 2);
    // Wimpel
    flag(ctx, 0, -86, 13, 10, 0.3);
  }
  ctx.restore();
}

// Pfadvorschau für geplante Bauplätze.
export function drawBlueprint(ctx, type, color, valid) {
  const def = BUILDINGS[type];
  const w = def.w * 64, h = def.h * 64;
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = valid ? '#9ee37a' : '#e66a5a';
  ctx.fillStyle = valid ? '#9ee37a' : '#e66a5a';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.fillRect(-w / 2, -h * 0.6, w, h * 0.6);
  ctx.strokeRect(-w / 2, -h * 0.6, w, h * 0.6);
  ctx.restore();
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

export { shade, withAlpha, roundRect, ellipse };
