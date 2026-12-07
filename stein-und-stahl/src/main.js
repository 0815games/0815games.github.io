// Stein & Stahl — Oberfläche und Renderer.
// Die Simulation liegt vollständig in src/engine.js; hier nur Darstellung und Eingabe.

import {
  Game,
} from './engine.js';
import {
  UNITS, BUILDINGS, TECHS, NODE_TYPES, AGES, AGE_UP, RESOURCES,
  DIFFICULTIES, START_POP_CAP, canAfford, costText, formatClock,
} from './config.js';
import {
  makeCanvas, createGroundTiles, drawDirtTile, drawWaterTile, drawResource,
  drawUnit, drawBuilding, drawBlueprint, ellipse,
} from './sprites.js';
import { sfx } from './sfx.js';

const TILE = 64;
const SAVE_KEY = 'stein-stahl.save.v1';
const SETTINGS_KEY = 'stein-stahl.settings.v1';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const minimap = document.getElementById('minimap');
const mctx = minimap.getContext('2d');
const els = {
  res: {
    wood: document.getElementById('res-wood'),
    food: document.getElementById('res-food'),
    gold: document.getElementById('res-gold'),
    stone: document.getElementById('res-stone'),
  },
  pop: document.getElementById('pop-text'),
  age: document.getElementById('age-text'),
  clock: document.getElementById('clock'),
  buildBar: document.getElementById('build-bar'),
  info: document.getElementById('info-panel'),
  hint: document.getElementById('hint'),
  alerts: document.getElementById('alerts'),
  overlay: document.getElementById('overlay'),
  menuCard: document.getElementById('menu-card'),
  minimapWrap: document.getElementById('minimap-wrap'),
};

const ui = {
  game: null,
  camera: { x: 0, y: 0, zoom: 1 },
  selection: [],
  selectedBuilding: null,
  placing: null,          // { type } oder { mode: 'rally' | 'gather' | 'build' | 'repair' }
  hoverTile: null,
  dragStart: null,
  dragRect: null,
  running: false,
  speed: 1,
  paused: false,
  lastFrame: 0,
  accumulator: 0,
  groundTiles: null,
  cachedTerrain: null,
  fogTimer: 0,
  notifications: [],
  minimapDirty: true,
  workersMemory: {},
  soundOn: false,
  showFps: false,
  fps: 60,
  hintTimer: 0,
  lastAlert: 0,
  idleCursor: 0,
};

// ------------------------------------------------------------------ Speicher

function loadSettings() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch { return {}; }
}
function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      soundOn: ui.soundOn, difficulty: ui.lastDifficulty || 'normal',
    }));
  } catch {}
}

// ------------------------------------------------------------------ Welt/Gitter

const screenW = () => canvas.clientWidth;
const screenH = () => canvas.clientHeight;

function worldToScreen(x, y) {
  const { camera } = ui;
  return {
    x: (x - camera.x) * TILE * camera.zoom + screenW() / 2,
    y: (y - camera.y) * TILE * camera.zoom + screenH() / 2,
  };
}
function screenToWorld(px, py) {
  const { camera } = ui;
  return {
    x: (px - screenW() / 2) / (TILE * camera.zoom) + camera.x,
    y: (py - screenH() / 2) / (TILE * camera.zoom) + camera.y,
  };
}
function screenToTile(px, py) {
  const w = screenToWorld(px, py);
  return { x: Math.floor(w.x), y: Math.floor(w.y) };
}

function clampCamera() {
  const g = ui.game;
  if (!g) return;
  const { camera } = ui;
  const halfW = screenW() / (2 * TILE * camera.zoom);
  const halfH = screenH() / (2 * TILE * camera.zoom);
  camera.x = Math.max(Math.min(halfW, g.size / 2), Math.min(g.size - halfW, camera.x));
  camera.y = Math.max(Math.min(halfH, g.size / 2), Math.min(g.size - halfH, camera.y));
}

function centerOn(x, y, instant = false) {
  ui.camera.x = x;
  ui.camera.y = y;
  clampCamera();
  if (!instant) ui.cameraLerp = null;
}

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(canvas.clientWidth * dpr);
  canvas.height = Math.floor(canvas.clientHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  clampCamera();
  if (ui.game) buildTerrainCache();
}
window.addEventListener('resize', resize);

// Statisches Gelände in ein Offscreen-Canvas backen, damit jeder Frame schnell bleibt.
const CHUNK = 16; // Kacheln pro Cache-Kachel (16×16 = 1024 px)

function buildTerrainCache() {
  const g = ui.game;
  if (!g) return;
  const ts = TILE;
  const size = g.size;
  ui.chunks = [];
  const count = Math.ceil(size / CHUNK);
  for (let cy = 0; cy < count; cy++) {
    for (let cx = 0; cx < count; cx++) {
      const w = Math.min(CHUNK, size - cx * CHUNK);
      const h = Math.min(CHUNK, size - cy * CHUNK);
      if (w <= 0 || h <= 0) continue;
      const canvas = makeCanvas(w * ts, h * ts);
      paintTerrainChunk(canvas.getContext('2d'), cx * CHUNK, cy * CHUNK, w, h, ts, g);
      ui.chunks.push({ cx: cx * CHUNK, cy: cy * CHUNK, w, h, canvas });
    }
  }
}

function paintTerrainChunk(ctx, ox, oy, w, h, ts, g) {
  const rnd = seeded(42 + ox * 7 + oy * 13);
  ctx.setTransform(1, 0, 0, 1, -ox * ts, -oy * ts);
  // Basiskacheln
  for (let y = oy; y < oy + h; y++) {
    for (let x = ox; x < ox + w; x++) {
      const tile = g.map.tileAt(x, y);
      if (tile === 1) {
        drawDirtTile(ctx, ts, x * 131 + y * 17);
      } else if (tile === 2) {
        drawWaterTile(ctx, ts, x * 17 + y * 31);
      } else {
        const v = Math.abs((x * 37 + y * 91) % 4);
        ctx.drawImage(ui.groundTiles[v], x * ts, y * ts);
      }
    }
  }
  // Weiche Übergänge: Erde über Gras leicht ausfransen
  for (let y = oy; y < oy + h; y++) {
    for (let x = ox; x < ox + w; x++) {
      if (g.map.tileAt(x, y) !== 1) continue;
      checkNeighbors(ctx, g, x, y, ts);
    }
  }
  // Wasserufer
  for (let y = oy; y < oy + h; y++) {
    for (let x = ox; x < ox + w; x++) {
      if (g.map.tileAt(x, y) !== 2) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (g.map.tileAt(x + dx, y + dy) === 2) continue;
        ctx.strokeStyle = 'rgba(190,225,235,.28)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        const x0 = x * ts, y0 = y * ts;
        if (dx === 1) { ctx.moveTo(x0 + ts, y0 + 4); ctx.lineTo(x0 + ts, y0 + ts - 4); }
        else if (dx === -1) { ctx.moveTo(x0, y0 + 4); ctx.lineTo(x0, y0 + ts - 4); }
        else if (dy === 1) { ctx.moveTo(x0 + 4, y0 + ts); ctx.lineTo(x0 + ts - 4, y0 + ts); }
        else { ctx.moveTo(x0 + 4, y0); ctx.lineTo(x0 + ts - 4, y0); }
        ctx.stroke();
      }
    }
  }
  // Felsvorkommen als zähe Brocken
  for (let y = oy; y < oy + h; y++) {
    for (let x = ox; x < ox + w; x++) {
      if (g.map.tileAt(x, y) !== 3) continue;
      const x0 = x * ts, y0 = y * ts;
      ctx.fillStyle = '#6e6a63';
      ctx.beginPath();
      ctx.moveTo(x0 + ts * 0.1, y0 + ts * 0.9);
      ctx.lineTo(x0 + ts * 0.2, y0 + ts * (0.25 + rnd() * 0.2));
      ctx.lineTo(x0 + ts * (0.55 + rnd() * 0.2), y0 + ts * 0.12);
      ctx.lineTo(x0 + ts * 0.9, y0 + ts * 0.6);
      ctx.lineTo(x0 + ts * 0.8, y0 + ts * 0.95);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#918c84';
      ctx.beginPath();
      ctx.moveTo(x0 + ts * 0.22, y0 + ts * 0.3);
      ctx.lineTo(x0 + ts * 0.58, y0 + ts * 0.16);
      ctx.lineTo(x0 + ts * 0.6, y0 + ts * 0.5);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function checkNeighbors(c, g, x, y, ts) {
  const rnd = seeded(x * 7919 + y * 104729);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    if (g.map.tileAt(x + dx, y + dy) === 1) continue;
    c.save();
    c.globalAlpha = 0.5;
    c.fillStyle = '#8d7346';
    for (let i = 0; i < 3; i++) {
      const px = (x + (dx > 0 ? 1 : 0) + (dx === 0 ? rnd() : 0)) * ts + (dy ? rnd() * ts : 0);
      const py = (y + (dy > 0 ? 1 : 0) + (dy === 0 ? rnd() : 0)) * ts + (dx ? rnd() * ts : 0);
      c.beginPath();
      c.arc(px + (dx < 0 ? 0 : dx > 0 ? 0 : 0), py, ts * (0.08 + rnd() * 0.14), 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ Rendering

function render(now) {
  const g = ui.game;
  if (!g) return;
  const w = screenW(), h = screenH();
  const { camera } = ui;
  const z = camera.zoom;
  const ts = TILE;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(z, z);
  ctx.translate(-camera.x * TILE, -camera.y * TILE);

  // Sichtbarer Bereich
  const viewX0 = camera.x - w / (2 * TILE * z) - 2;
  const viewY0 = camera.y - h / (2 * TILE * z) - 2;
  const viewX1 = camera.x + w / (2 * TILE * z) + 2;
  const viewY1 = camera.y + h / (2 * TILE * z) + 2;

  for (const chunk of ui.chunks || []) {
    const cx0 = chunk.cx, cy0 = chunk.cy;
    if (cx0 > viewX1 || cy0 > viewY1 || cx0 + chunk.w < viewX0 || cy0 + chunk.h < viewY0) continue;
    ctx.drawImage(chunk.canvas, cx0 * ts, cy0 * ts);
  }

  // Gitterlinien dezent
  if (z >= 0.85) {
    ctx.strokeStyle = 'rgba(0,0,0,.055)';
    ctx.lineWidth = 1 / z;
    ctx.beginPath();
    for (let x = Math.floor(viewX0); x <= viewX1; x++) {
      ctx.moveTo(x * TILE, viewY0 * TILE);
      ctx.lineTo(x * TILE, viewY1 * TILE);
    }
    for (let y = Math.floor(viewY0); y <= viewY1; y++) {
      ctx.moveTo(viewX0 * TILE, y * TILE);
      ctx.lineTo(viewX1 * TILE, y * TILE);
    }
    ctx.stroke();
  }

  // Rohstoffvorkommen (nur sichtbare zeichnen)
  for (const node of g.map.resources) {
    if (node.amount <= 0) continue;
    if (node.x < viewX0 || node.x > viewX1 || node.y < viewY0 || node.y > viewY1) continue;
    const sx = node.x * ts, sy = node.y * ts;
    const half = ts * 0.5;
    ctx.save();
    ctx.translate(sx, sy - ts * 0.32);
    ctx.scale(1, 1);
    // Baum-/Buschgröße skaliert mit dem Vorrat
    const ratio = Math.max(0.55, node.amount / node.max);
    if (node.kind === 'tree') ctx.scale(ratio * 0.95, ratio * 0.95);
    ctx.translate(-half, -half);
    drawResourceNode(ctx, node, ts);
    ctx.restore();
  }

  // Bauplätze / Gebäude / Einheiten einsammeln und nach y sortieren
  const drawables = [];
  for (const b of g.buildings) {
    if (b.x < viewX0 - 4 || b.x > viewX1 + 4 || b.y < viewY0 - 4 || b.y > viewY1 + 4) continue;
    drawables.push({ kind: 'building', y: b.y + b.h * 0.5, obj: b });
  }
  for (const u of g.units) {
    if (u.x < viewX0 - 2 || u.x > viewX1 + 2 || u.y < viewY0 - 2 || u.y > viewY1 + 2) continue;
    drawables.push({ kind: 'unit', y: u.y, obj: u });
  }
  drawables.sort((a, b) => a.y - b.y);

  for (const item of drawables) {
    if (item.kind === 'building') drawBuildingIcon(item.obj);
    else drawUnitIcon(item.obj);
  }

  // Projektile
  for (const p of g.projectiles) {
    ctx.save();
    ctx.translate(p.x * ts, p.y * ts);
    ctx.rotate(p.angle || 0);
    ctx.strokeStyle = '#e8d9a8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.lineTo(9, 0);
    ctx.stroke();
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(5, -2.4);
    ctx.lineTo(5, 2.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Effekte
  for (const e of g.effects) {
    const t = 1 - e.t / e.life;
    ctx.save();
    ctx.translate(e.x * ts, e.y * ts);
    if (e.type === 'hit') {
      ctx.globalAlpha = 1 - t;
      ctx.strokeStyle = '#ffd9a0';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7 + e.x;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 6 * (0.4 + t), Math.sin(a) * 6 * (0.4 + t));
        ctx.lineTo(Math.cos(a) * 13 * (0.6 + t), Math.sin(a) * 13 * (0.6 + t));
        ctx.stroke();
      }
    } else if (e.type === 'death') {
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = e.player === 0 ? '#bcd9ff' : '#ffc0b4';
      for (let i = 0; i < 5; i++) {
        ellipse(ctx, Math.cos(i * 2.1) * 10 * t, -Math.sin(i * 1.4) * 12 * t, 3 * (1 - t), 3 * (1 - t));
      }
    } else if (e.type === 'rubble') {
      ctx.globalAlpha = 0.65 * (1 - t * 0.6);
      ctx.fillStyle = '#4a443c';
      for (let i = 0; i < 10; i++) {
        const r = seeded(i * 31 + e.x)();
        ellipse(ctx, (r - 0.5) * 48, (seeded(i + e.y)() - 0.5) * 40, 5 + r * 5, 3 + r * 3);
      }
      ctx.globalAlpha = (1 - t) * 0.5;
      ctx.fillStyle = '#6b6259';
      for (let i = 0; i < 5; i++) {
        const r = seeded(i * 13 + e.y)();
        ellipse(ctx, (r - 0.5) * 28, -12 - t * 22 - i * 5, 8 + t * 14, 6 + t * 10);
      }
    } else if (e.type === 'heal') {
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = '#9ee37a';
      ellipse(ctx, 0, -8 - t * 10, 4, 4);
    }
    ctx.restore();
  }

  // Bauplatz-Markierung
  if (ui.placing && ui.placing.type && ui.hoverTile) {
    const def = BUILDINGS[ui.placing.type];
    const tx = Math.round(ui.hoverTile.x - (def.w - 1) / 2);
    const ty = Math.round(ui.hoverTile.y - (def.h - 1) / 2);
    const valid = g.buildingTileFree(tx, ty, def.w, def.h) && g.canReachBlueprint(0, tx, ty, def);
    ctx.save();
    ctx.translate((tx + def.w / 2) * ts, (ty + def.h / 2) * ts);
    drawBlueprint(ctx, ui.placing.type, g.players[0].color, valid);
    ctx.restore();
  }

  // Auswahl-Rahmen
  if (ui.dragRect) {
    const r = ui.dragRect;
    ctx.strokeStyle = 'rgba(180,235,150,.9)';
    ctx.fillStyle = 'rgba(180,235,150,.12)';
    ctx.lineWidth = 2 / z;
    ctx.beginPath();
    ctx.rect(r.x0 * ts, r.y0 * ts, (r.x1 - r.x0) * ts, (r.y1 - r.y0) * ts);
    ctx.fill();
    ctx.stroke();
  }

  // Sammelpunkt-Fahne
  for (const b of g.buildings) {
    if (!b.rally) continue;
    if (b.x < viewX0 - 4 || b.x > viewX1 + 4 || b.y < viewY0 - 4 || b.y > viewY1 + 4) continue;
    const x = b.rally.x * ts, y = b.rally.y * ts;
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(b.x * ts, b.y * ts);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = g.players[b.player].color.main;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 26);
    ctx.lineTo(x + 16, y - 20);
    ctx.lineTo(x, y - 14);
    ctx.closePath();
    ctx.fill();
  }

  // Befehlspings (Rechtsklick-Rückmeldung) in Weltkoordinaten
  for (const p of pings) {
    const t = 1 - p.t / p.life;
    ctx.save();
    ctx.translate(p.x * ts, p.y * ts);
    ctx.strokeStyle = p.color;
    ctx.globalAlpha = 1 - t;
    ctx.lineWidth = 2.5 / z;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8 + t * 26, (8 + t * 26) * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // Auswahlringe in Bildschirmkoordinaten (gleichmäßig dick)
  ctx.save();
  for (const unit of ui.selection) {
    if (unit.kind !== 'unit') continue;
    const p = worldToScreen(unit.x, unit.y);
    if (p.x < -60 || p.y < -60 || p.x > w + 60 || p.y > h + 60) continue;
    const r = Math.max(12, 0.34 * TILE * z);
    ctx.strokeStyle = '#c8ff9e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, r, r * 0.48, 0, 0, Math.PI * 2);
    ctx.stroke();
    // HP-Balken
    const ratio = unit.hp / unit.maxHp;
    if (ratio < 1) {
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.fillRect(p.x - r, p.y + r * 0.6, r * 2, 5);
      ctx.fillStyle = ratio > 0.5 ? '#8ce06a' : ratio > 0.25 ? '#f0c14a' : '#e6604f';
      ctx.fillRect(p.x - r, p.y + r * 0.6, r * 2 * ratio, 5);
    }
  }
  const sb = ui.selectedBuilding;
  if (sb && g.buildings.includes(sb)) {
    const p = worldToScreen(sb.tx + sb.w / 2, sb.ty + sb.h / 2);
    ctx.strokeStyle = '#c8ff9e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + sb.h * TILE * z * 0.28, (sb.w * TILE * z) / 2 + 6, (sb.h * TILE * z) * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (!sb.built) {
      const ratio = sb.progress;
      ctx.fillStyle = 'rgba(0,0,0,.6)';
      ctx.fillRect(p.x - 40, p.y - sb.h * TILE * z * 0.55, 80, 8);
      ctx.fillStyle = '#f0c14a';
      ctx.fillRect(p.x - 40, p.y - sb.h * TILE * z * 0.55, 80 * ratio, 8);
    }
  }
  ctx.restore();

  drawMinimap();
}

function drawResourceNode(c, node, ts) {
  // Aufruf mit bereits gesetzter Skalierung/Position; drawResource erwartet 0..ts
  drawResource(c, node.kind, node.variant, ts);
}

// Wie viel des Baufelds die Grafik einnimmt (Rest ist Wiese für Schatten und Überstand).
const BUILDING_SCALE = 0.74;

// Nennbreite der Gebäudegrafik (in Sprite-Einheiten), damit sie das Baufeld füllt.
const ART_WIDTH = {
  townCenter: 58, house: 38, farm: 44, lumberCamp: 42, miningCamp: 42,
  barracks: 50, stable: 48, blacksmith: 36, tower: 22, siegeWorkshop: 44, wonder: 54,
};

function drawBuildingIcon(b) {
  const ts = TILE;
  const def = BUILDINGS[b.type];
  const color = ui.game.players[b.player].color;
  const time = performance.now() / 1000;
  ctx.save();
  ctx.translate(b.tx * ts, (b.ty + b.h) * ts);
  const scale = Math.min(2.9, ((def.w * ts) * BUILDING_SCALE) / (ART_WIDTH[b.type] || 50)) * (ts / 64);
  ctx.scale(scale, scale);
  // Bodenschatten
  ctx.save();
  ctx.fillStyle = 'rgba(14,20,10,.26)';
  ctx.beginPath();
  ctx.ellipse((def.w * ts) / 2, -ts * 0.12, (def.w * ts) * 0.42, (def.h * ts) * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (!b.built) ctx.globalAlpha = 0.72;
  ctx.translate((def.w * 64) / (2 * (scale / (ts / 64))), 0);
  drawBuilding(ctx, b.type, color, time);
  ctx.restore();

  // Gerüst bei Bau
  if (!b.built) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200,180,140,.65)';
    ctx.lineWidth = 2;
    const x0 = b.tx * ts, y0 = b.ty * ts, w = b.w * ts, h = b.h * ts;
    ctx.beginPath();
    for (let i = 0; i <= 2; i++) {
      ctx.moveTo(x0 + (w * i) / 2, y0 + h * 0.5);
      ctx.lineTo(x0 + (w * i) / 2, y0 + h);
    }
    ctx.stroke();
    // Fortschrittsbalken
    const px = x0 + w / 2, py = y0 - 10;
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillRect(px - w * 0.4, py, w * 0.8, 6);
    ctx.fillStyle = '#f0c14a';
    ctx.fillRect(px - w * 0.4, py, w * 0.8 * b.progress, 6);
    ctx.restore();
  } else {
    // Lebensbalken bei Schaden
    if (b.hp < b.maxHp * 0.99) {
      const x0 = b.tx * ts, y0 = b.ty * ts, w = b.w * ts;
      const ratio = b.hp / b.maxHp;
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.fillRect(x0 + w * 0.1, y0 - 8, w * 0.8, 5);
      ctx.fillStyle = ratio > 0.5 ? '#8ce06a' : ratio > 0.25 ? '#f0c14a' : '#e6604f';
      ctx.fillRect(x0 + w * 0.1, y0 - 8, w * 0.8 * ratio, 5);
    }
    // Trainingswarteschlange
    if (b.queue.length) {
      const x0 = b.tx * ts, y0 = b.ty * ts, w = b.w * ts;
      const ratio = b.queue[0].progress / b.queue[0].time;
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.fillRect(x0 + w * 0.1, y0 - 15, w * 0.8, 4);
      ctx.fillStyle = '#7fd1f0';
      ctx.fillRect(x0 + w * 0.1, y0 - 15, w * 0.8 * ratio, 4);
    }
    if (b.research) {
      const x0 = b.tx * ts, y0 = b.ty * ts, w = b.w * ts;
      const ratio = b.research.progress / b.research.time;
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.fillRect(x0 + w * 0.1, y0 - 22, w * 0.8, 4);
      ctx.fillStyle = '#c79ef0';
      ctx.fillRect(x0 + w * 0.1, y0 - 22, w * 0.8 * ratio, 4);
    }
  }
}

function drawUnitIcon(u) {
  const def = UNITS[u.type];
  const color = ui.game.players[u.player].color;
  const time = performance.now() / 1000 + u.anim;
  ctx.save();
  ctx.translate(u.x * TILE, u.y * TILE);
  const scale = (TILE / 64) * 1.55;
  ctx.scale(scale, scale);
  const unitDef = { ...def, color: u.type === 'villager' ? '#8a6f4e' : color.main };
  drawUnit(ctx, u, unitDef, time);
  ctx.restore();
  // HP bei Schaden
  if (u.hp < u.maxHp) {
    const ratio = u.hp / u.maxHp;
    ctx.fillStyle = 'rgba(0,0,0,.5)';
    ctx.fillRect(u.x * TILE - 15, u.y * TILE - 62, 30, 4);
    ctx.fillStyle = ratio > 0.5 ? '#8ce06a' : ratio > 0.25 ? '#f0c14a' : '#e6604f';
    ctx.fillRect(u.x * TILE - 15, u.y * TILE - 62, 30 * ratio, 4);
  }
  // Arbeitssymbol
  if (u.order && u.order.type === 'build') {
    ctx.fillStyle = 'rgba(255,235,170,.9)';
    ctx.font = '14px sans-serif';
    ctx.fillText('⚒', u.x * TILE - 6, u.y * TILE - 48);
  }
}

// ------------------------------------------------------------------ Minimap

function drawMinimap() {
  const g = ui.game;
  if (!g) return;
  const size = 220;
  const cell = size / g.size;
  if (ui.minimapDirty || !ui.minimapBase) {
    const base = makeCanvas(size, size);
    const b = base.getContext('2d');
    for (let y = 0; y < g.size; y++) {
      for (let x = 0; x < g.size; x++) {
        const t = g.map.tileAt(x, y);
        b.fillStyle = t === 2 ? '#28536b' : t === 3 ? '#6e6a63' : t === 1 ? '#8d7346' : '#68873f';
        b.fillRect(x * cell, y * cell, cell + 0.5, cell + 0.5);
      }
    }
    for (const r of g.map.resources) {
      if (r.amount <= 0) continue;
      const col = NODE_TYPES[r.kind].resource;
      b.fillStyle = col === 'wood' ? '#2f5427' : col === 'food' ? '#c0455c' : col === 'gold' ? '#e8bd3f' : '#a5a09a';
      b.fillRect(r.x * cell - 0.5, r.y * cell - 0.5, Math.max(1, cell), Math.max(1, cell));
    }
    ui.minimapBase = base;
    ui.minimapDirty = false;
  }
  mctx.clearRect(0, 0, size, size);
  mctx.drawImage(ui.minimapBase, 0, 0);
  // Gebäude
  for (const bd of g.buildings) {
    mctx.fillStyle = g.players[bd.player].color.main;
    mctx.fillRect(bd.tx * cell, bd.ty * cell, bd.w * cell, bd.h * cell);
  }
  // Einheiten
  for (const u of g.units) {
    mctx.fillStyle = u.player === 0 ? '#dff6ff' : '#ffd0c8';
    mctx.fillRect(u.x * cell - 1, u.y * cell - 1, 2.4, 2.4);
  }
  // Sichtfenster
  const { camera } = ui;
  const z = camera.zoom;
  const halfW = screenW() / (2 * TILE * z);
  const halfH = screenH() / (2 * TILE * z);
  mctx.strokeStyle = 'rgba(255,255,255,.75)';
  mctx.lineWidth = 1.5;
  mctx.strokeRect((camera.x - halfW) * cell, (camera.y - halfH) * cell, halfW * 2 * cell, halfH * 2 * cell);
  // Auswahl
  mctx.fillStyle = '#c8ff9e';
  for (const u of ui.selection) {
    if (u.kind === 'unit') mctx.fillRect(u.x * cell - 2, u.y * cell - 2, 4, 4);
  }
}

// ------------------------------------------------------------------ Auswahl

function unitRadiusPx(zoom) { return 16 * zoom; }

function selectAt(wx, wy, additive = false) {
  const g = ui.game;
  // Einheiten haben Vorrang vor Gebäuden, sonst wählt man beim Klick auf einen
  // Dorfbewohner vor dem Dorfzentrum immer das Gebäude.
  const hit = g.units.filter(u => u.player === 0 && Math.hypot(u.x - wx, u.y - wy) < 0.55)
    .sort((a, b2) => Math.hypot(a.x - wx, a.y - wy) - Math.hypot(b2.x - wx, b2.y - wy))[0];
  if (hit) {
    sfx.select();
    if (additive) {
      const exists = ui.selection.includes(hit);
      ui.selection = exists ? ui.selection.filter(u => u !== hit) : [...ui.selection, hit];
    } else {
      ui.selection = g.units.filter(u => u.player === 0 && u.type === hit.type && Math.hypot(u.x - hit.x, u.y - hit.y) < 2.2);
    }
    ui.selectedBuilding = null;
    renderInfoPanel();
    updateBuildBar();
    return true;
  }
  const b = g.buildings.find(o => wx >= o.tx && wx < o.tx + o.w && wy >= o.ty - o.h * 0.9 && wy < o.ty + o.h);
  if (b) {
    ui.selection = [];
    ui.selectedBuilding = b;
    ui.placing = null;
    renderInfoPanel();
    updateBuildBar();
    return true;
  }
  return false;
}

function selectInRect(x0, y0, x1, y1, additive) {
  const g = ui.game;
  const minX = Math.min(x0, x1), maxX = Math.max(x0, x1);
  const minY = Math.min(y0, y1), maxY = Math.max(y0, y1);
  const found = g.units.filter(u => u.player === 0 && u.x >= minX && u.x <= maxX && u.y >= minY && u.y <= maxY);
  const soldiers = found.filter(u => u.type !== 'villager');
  const picked = soldiers.length ? soldiers : found;
  if (picked.length) {
    ui.selection = additive ? [...new Set([...ui.selection, ...picked])] : picked;
    ui.selectedBuilding = null;
    renderInfoPanel();
    updateBuildBar();
  }
}

function clearSelection() {
  ui.selection = [];
  ui.selectedBuilding = null;
  renderInfoPanel();
  updateBuildBar();
}

function selectedVillagers() {
  return ui.selection.filter(u => u.type === 'villager' && ui.game.units.includes(u));
}

// ------------------------------------------------------------------ Eingaben

let pointer = { x: 0, y: 0, down: false, id: null };
const keys = new Set();
let panning = null;
let pinch = null;

canvas.addEventListener('contextmenu', e => e.preventDefault());

canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture?.(e.pointerId);
  if (e.button === 2 || e.button === 1) {
    e.preventDefault();
    // Rechtsklick: Befehl
    handleRightClick(e.clientX, e.clientY);
    return;
  }
  if (e.button !== 0) return;
  const tile = screenToTile(e.clientX, e.clientY);
  const world = screenToWorld(e.clientX, e.clientY);
  if (ui.placing && ui.placing.type) {
    placeFromGhost(tile.x, tile.y);
    return;
  }
  if (ui.placing && ui.placing.mode) {
    handlePlacingClick(world, tile);
    return;
  }
  if (e.shiftKey) {
    // Kamera-Pan per Shift+Ziehen
    panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y, camY0: ui.camera.y };
    return;
  }
  if (e.pointerType === 'touch') {
    const w = screenToWorld(e.clientX, e.clientY);
    const onOwn = g.units.some(u => u.player === 0 && Math.hypot(u.x - w.x, u.y - w.y) < 0.7)
      || g.buildings.some(b => w.x >= b.tx && w.x < b.tx + b.w && w.y >= b.ty - b.h && w.y < b.ty + b.h);
    if (!onOwn) {
      // Freie Fläche: Wischen bewegt die Karte, kurzes Tippen wählt.
      panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y, touch: true };
      return;
    }
  }
  pointer.down = true;
  pointer.id = e.pointerId;
  pointer.x = e.clientX; pointer.y = e.clientY;
  ui.dragStart = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointermove', e => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  const t = screenToTile(e.clientX, e.clientY);
  ui.hoverTile = t;
  if (panning) {
    const dx = (e.clientX - panning.x) / (TILE * ui.camera.zoom);
    const dy = (e.clientY - panning.y) / (TILE * ui.camera.zoom);
    ui.camera.x = panning.camX - dx;
    ui.camera.y = panning.camY - dy;
    if (panning.touch) panning.moved = panning.moved || Math.hypot(dx, dy) > 0.35;
    clampCamera();
    return;
  }
  if (pointer.down && ui.dragStart && !ui.placing) {
    const dx = e.clientX - ui.dragStart.x;
    const dy = e.clientY - ui.dragStart.y;
    if (Math.hypot(dx, dy) > 12) {
      const a = screenToWorld(ui.dragStart.x, ui.dragStart.y);
      const b = screenToWorld(e.clientX, e.clientY);
      ui.dragRect = { x0: a.x, y0: a.y, x1: b.x, y1: b.y };
    }
  }
});

canvas.addEventListener('pointerup', e => {
  if (panning) {
    const wasPan = panning;
    panning = null;
    if (wasPan.touch && !wasPan.moved) {
      // Kurzes Tippen auf freie Fläche: Auswahl aufheben.
      clearSelection();
    }
    return;
  }
  if (!pointer.down) return;
  pointer.down = false;
  const moved = ui.dragRect;
  const wasClick = !moved && Math.hypot(e.clientX - ui.dragStart.x, e.clientY - ui.dragStart.y) < 10;
  ui.dragRect = null;
  if (wasClick) {
    const world = screenToWorld(e.clientX, e.clientY);
    if (!selectAt(world.x, world.y, e.shiftKey || e.ctrlKey || e.metaKey)) {
      if (!(e.shiftKey || e.ctrlKey || e.metaKey)) clearSelection();
    }
  } else if (moved) {
    selectInRect(moved.x0, moved.y0, moved.x1, moved.y1, e.shiftKey);
  }
  ui.dragStart = null;
});

canvas.addEventListener('pointercancel', () => { pointer.down = false; ui.dragStart = null; ui.dragRect = null; panning = null; });

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const before = screenToWorld(e.clientX, e.clientY);
  const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
  ui.camera.zoom = Math.max(0.45, Math.min(1.9, ui.camera.zoom * factor));
  const after = screenToWorld(e.clientX, e.clientY);
  ui.camera.x += before.x - after.x;
  ui.camera.y += before.y - after.y;
  clampCamera();
}, { passive: false });

// Zwei-Finger-Zoom und Wischen auf Touchgeräten
canvas.addEventListener('touchstart', e => {
  if (e.touches.length === 2) {
    const [a, b] = e.touches;
    pinch = { dist: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), zoom: ui.camera.zoom,
      cx: (a.clientX + b.clientX) / 2, cy: (a.clientY + b.clientY) / 2 };
  }
}, { passive: true });
canvas.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && pinch) {
    const [a, b] = e.touches;
    const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    ui.camera.zoom = Math.max(0.45, Math.min(1.9, pinch.zoom * (d / pinch.dist)));
    clampCamera();
  }
}, { passive: true });
canvas.addEventListener('touchend', () => { if (pinch && event.touches.length < 2) pinch = null; });

function handleRightClick(px, py) {
  const g = ui.game;
  if (ui.placing) { ui.placing = null; els.hint.hidden = true; updateBuildBar(); return; }
  if (!ui.selection.length) {
    if (ui.selectedBuilding && g.buildings.includes(ui.selectedBuilding) && ui.selectedBuilding.player === 0) {
      const w = screenToWorld(px, py);
      ui.selectedBuilding.rally = { x: w.x, y: w.y };
      ui.minimapDirty = true;
      toast('Sammelpunkt gesetzt.');
      return;
    }
    return;
  }
  const world = screenToWorld(px, py);
  const enemy = g.units.find(u => u.player === 1 && Math.hypot(u.x - world.x, u.y - world.y) < 0.7)
    || g.buildings.find(b => b.player === 1 && world.x >= b.tx && world.x < b.tx + b.w && world.y >= b.ty - b.h && world.y < b.ty + b.h);
  const villagers = selectedVillagers();
  if (enemy) {
    const ids = ui.selection.map(u => u.id);
    g.issueAttack(ids, enemy.id);
    ping(world.x, world.y, '#e6604f');
    return;
  }
  // Dorfbewohner: Ressource, Baustelle oder Reparatur
  if (villagers.length) {
    const node = g.map.nodesNear(world.x, world.y, 1.2).sort((a, b) =>
      Math.hypot(a.x - world.x, a.y - world.y) - Math.hypot(b.x - world.x, b.y - world.y))[0];
    if (node) {
      g.issueGather(villagers.map(v => v.id), node.id);
      ping(node.x, node.y, '#cddc6b');
      return;
    }
    const b = g.buildings.find(o => world.x >= o.tx && world.x < o.tx + o.w && world.y >= o.ty - o.h && world.y < o.ty + o.h);
    if (b && !b.built && b.player === 0) {
      g.issueBuild(villagers.map(v => v.id), b.id);
      ping(b.x, b.y, '#f0c14a');
      return;
    }
    if (b && b.hp < b.maxHp && b.player === 0) {
      g.issueRepair(villagers.map(v => v.id), b.id);
      ping(b.x, b.y, '#9ee37a');
      return;
    }
    if (b && b.player === 0 && b.type === 'farm') {
      for (const v of villagers) {
        g.setOrder(v, { type: 'gather', nodeId: null, resource: 'food', farmId: b.id, x: b.x, y: b.y + b.h / 2 + 0.6 });
      }
      ping(b.x, b.y, '#cddc6b');
      return;
    }
  }
  const ids = ui.selection.filter(u => g.units.includes(u)).map(u => u.id);
  if (!ids.length) return;
  g.issueMove(ids, world.x, world.y);
  ping(world.x, world.y, '#9ee37a');
}

const pings = [];
function ping(x, y, color) {
  pings.push({ x, y, color, t: 0.6, life: 0.6 });
}

// Tastatur
window.addEventListener('keydown', e => {
  if (e.target.matches?.('input, textarea')) return;
  keys.add(e.key.toLowerCase());
  const g = ui.game;
  if (!g) return;
  if (e.key === 'Escape') {
    if (!els.overlay.hidden) { els.overlay.hidden = true; ui.paused = false; e.preventDefault(); return; }
    if (ui.placing) { ui.placing = null; els.hint.hidden = true; updateBuildBar(); }
    else if (ui.selection.length || ui.selectedBuilding) clearSelection();
    else toggleMenu();
    e.preventDefault();
  }
  if (ui.overlay && !els.overlay.hidden && e.key === 'Enter') return;
  if (e.key === ' ') {
    ui.paused = !ui.paused;
    toast(ui.paused ? 'Pause' : 'Weiter');
    e.preventDefault();
  }
  if (e.key === '+' || e.key === ']') { ui.speed = Math.min(3, ui.speed + 0.5); toast(`Tempo ${ui.speed}×`); }
  if (e.key === '-' || e.key === '[') { ui.speed = Math.max(0.5, ui.speed - 0.5); toast(`Tempo ${ui.speed}×`); }
  if (e.key === '.') focusIdleVillager();
  if (e.key === 'h') {
    const tc = g.townCenter(0) || g.buildings.find(b => b.player === 0);
    if (tc) centerOn(tc.x, tc.y);
  }
  if (e.key === 'b') togglePanel('build');
  if (e.key === 'q') togglePanel('army');
  if (e.key === 'f') { const z = ui.camera.zoom > 1 ? 0.9 : 1.35; ui.camera.zoom = z; clampCamera(); }
  // Gruppen: Strg/Alt + Zahl
  if (e.altKey && /^[1-9]$/.test(e.key)) {
    e.preventDefault();
    const idx = Number(e.key) - 1;
    if (e.shiftKey) {
      ui.groups = ui.groups || {};
      ui.groups[idx] = ui.selection.map(u => u.id);
      toast(`Gruppe ${e.key} gespeichert (${ui.selection.length})`);
    } else {
      const ids = ui.groups?.[idx] || [];
      ui.selection = g.units.filter(u => ids.includes(u.id));
      if (ui.selection.length) {
        ui.selectedBuilding = null;
        const c = g.armyCenter(ui.selection);
        if (c) centerOn(c.x, c.y);
        renderInfoPanel();
      }
    }
  }
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

function focusIdleVillager() {
  const g = ui.game;
  const idle = g.units.filter(u => u.player === 0 && u.type === 'villager' && !u.order);
  if (!idle.length) { toast('Keine müßigen Dorfbewohner.'); return; }
  ui.idleCursor = (ui.idleCursor + 1) % idle.length;
  const u = idle[ui.idleCursor];
  ui.selection = [u];
  ui.selectedBuilding = null;
  centerOn(u.x, u.y);
  renderInfoPanel();
}

// ------------------------------------------------------------------ Bauen

let selectedBuildType = null;

function togglePanel(kind) {
  if (kind === 'build') {
    if (!selectedVillagers().length) {
      toast('Erst Dorfbewohner auswählen.', 'error');
      return;
    }
    els.buildBar.hidden = !els.buildBar.hidden;
    if (!els.buildBar.hidden) updateBuildBar();
  } else if (kind === 'army') {
    const tc = ui.game.townCenter(0);
    if (tc) { ui.selectedBuilding = tc; ui.selection = []; renderInfoPanel(); }
  }
}

function updateBuildBar() {
  const g = ui.game;
  if (!g) return;
  const villagers = selectedVillagers();
  const show = villagers.length > 0;
  if (!show) { els.buildBar.hidden = true; ui.barPinned = false; return; }
  // Nach dem Platzieren bleibt die Leiste offen, bis sie geschlossen wird.
  els.buildBar.hidden = ui.barPinned ? els.buildBar.hidden : false;
  const player = g.players[0];
  const types = Object.keys(BUILDINGS).filter(t => {
    const def = BUILDINGS[t];
    if (def.unique) return false;
    if (def.age > player.age) return false;
    return true;
  });
  els.buildBar.innerHTML = `<div class="bar-title">Bauen <span>${villagers.length} Dorfbewohner</span>
      <button type="button" class="bar-pin" data-pin title="Leiste offen halten">${ui.barPinned ? '📌' : '☆'}</button>
    </div>`
    + `<div class="build-grid">${types.map(t => {
      const def = BUILDINGS[t];
      const affordable = canAfford(player.res, def.cost);
      const known = def.age <= player.age;
      return `<button type="button" class="build-btn${affordable ? '' : ' poor'}" data-build="${t}" title="${def.name} — ${costText(def.cost) || 'kostenlos'}\n${def.desc}">
        <span class="bi bi-${t}" aria-hidden="true"></span>
        <span class="bn">${def.name}</span>
        <span class="bc">${shortCost(def.cost)}</span>
      </button>`;
    }).join('')}</div>`;
  els.buildBar.querySelector('[data-pin]')?.addEventListener('click', () => {
    ui.barPinned = !ui.barPinned;
    updateBuildBar();
  });
  els.buildBar.querySelectorAll('[data-build]').forEach(btn => {
    btn.addEventListener('click', () => startPlacement(btn.dataset.build));
  });
}

function shortCost(cost) {
  return Object.entries(cost).filter(([, v]) => v > 0)
    .map(([k, v]) => `<i class="ico ico-${k}"></i>${v}`).join(' ');
}

function startPlacement(type) {
  const g = ui.game;
  const def = BUILDINGS[type];
  const player = g.players[0];
  if (def.age > player.age) { toast(`Braucht ${AGES[def.age - 1].name}.`); return; }
  if (!canAfford(player.res, def.cost)) { toast('Zu wenig Rohstoffe.'); return; }
  ui.placing = { type };
  els.hint.hidden = false;
  els.hint.innerHTML = `<b>${def.name} platzieren</b> · Linksklick zum Bauen, Rechtsklick/Esc zum Abbrechen.<br><span>${def.desc}</span>`;
}

function placeFromGhost(tx, ty) {
  const g = ui.game;
  const def = BUILDINGS[ui.placing.type];
  const px = Math.round(tx - (def.w - 1) / 2);
  const py = Math.round(ty - (def.h - 1) / 2);
  const result = g.placeBlueprint(ui.placing.type, 0, px, py);
  if (!result.ok) { toast(result.reason, 'error'); return; }
  const villagers = selectedVillagers();
  if (villagers.length) g.issueBuild(villagers.map(v => v.id), result.building.id);
  else {
    // Nächste Dorfbewohner automatisch schicken
    const near = g.units.filter(u => u.player === 0 && u.type === 'villager')
      .sort((a, b) => Math.hypot(a.x - result.building.x, a.y - result.building.y) - Math.hypot(b.x - result.building.x, b.y - result.building.y))
      .slice(0, 2);
    if (near.length) g.issueBuild(near.map(v => v.id), result.building.id);
    else toast('Keine Dorfbewohner verfügbar!');
  }
  const keepPlacing = ui.barPinned;
  if (!keepPlacing) {
    ui.placing = null;
    els.hint.hidden = true;
  }
  updateBuildBar();
}

function handlePlacingClick(world) {
  const g = ui.game;
  const mode = ui.placing.mode;
  if (mode === 'attackmove') {
    const ids = ui.selection.filter(u => g.units.includes(u)).map(u => u.id);
    if (ids.length) {
      g.issueAttackMove(ids, world.x, world.y);
      ping(world.x, world.y, '#e6604f');
    }
    ui.placing = null;
  } else if (mode === 'gather') {
    const node = g.map.nodesNear(world.x, world.y, 1.4)[0];
    if (node && ui.selection.length) { g.issueGather(ui.selection.map(u => u.id), node.id); }
    ui.placing = null;
  } else if (mode === 'rally' && ui.pendingBuilding) {
    ui.pendingBuilding.rally = { x: world.x, y: world.y };
    ui.placing = null;
  }
}

// ------------------------------------------------------------------ Infopanel

function renderInfoPanel() {
  const g = ui.game;
  const panel = els.info;
  if (!g) return;
  if (ui.selectedBuilding && g.buildings.includes(ui.selectedBuilding)) {
    renderBuildingPanel(ui.selectedBuilding);
    panel.hidden = false;
    return;
  }
  const sel = ui.selection.filter(u => g.units.includes(u));
  if (!sel.length) { panel.hidden = true; return; }
  panel.hidden = false;
  const first = sel[0];
  const def = UNITS[first.type];
  const counts = {};
  for (const u of sel) counts[u.type] = (counts[u.type] || 0) + 1;
  const summary = Object.entries(counts).map(([t, n]) => `${n}× ${UNITS[t].name}`).join(', ');
  const hpTotal = sel.reduce((s, u) => s + u.hp, 0);
  const hpMax = sel.reduce((s, u) => s + u.maxHp, 0);
  panel.innerHTML = `
    <div class="panel-head">
      <span class="up-icon up-${first.type}" aria-hidden="true"></span>
      <div><b>${summary}</b><small>${def.desc}</small></div>
      <button type="button" class="close" aria-label="Schließen" data-close>×</button>
    </div>
    <div class="hp-row"><span>Leben</span><div class="bar"><i style="width:${(hpTotal / hpMax) * 100}%"></i></div><em>${Math.round(hpTotal)}/${hpMax}</em></div>
    <div class="unit-stats">
      <span title="Angriff">⚔ ${def.attack}</span>
      <span title="Rüstung">🛡 ${def.armor}</span>
      <span title="Reichweite">◎ ${def.range < 1 ? 'Nah' : def.range.toFixed(1)}</span>
      <span title="Tempo">» ${def.speed.toFixed(1)}</span>
    </div>
    <div class="quick-actions">
      ${first.type === 'villager' ? `
        <button type="button" data-act="build">⚒ Bauen</button>
        <button type="button" data-act="stop">■ Stopp</button>
      ` : `
        <button type="button" data-act="attackmove">⚔ Angreifen (A)</button>
        <button type="button" data-act="stop">■ Stopp</button>
      `}
    </div>`;
  panel.querySelector('[data-close]').onclick = clearSelection;
  panel.querySelectorAll('[data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      if (act === 'build') { els.buildBar.hidden = false; updateBuildBar(); }
      if (act === 'stop') { for (const u of sel) g.stopUnit(u); }
      if (act === 'attackmove') {
        toast('Ziel für Angriff anklicken.');
        ui.placing = { mode: 'attackmove' };
      }
    });
  });
}

function renderBuildingPanel(b) {
  const g = ui.game;
  const panel = els.info;
  const def = BUILDINGS[b.type];
  const player = g.players[0];
  if (b.player !== 0) {
    // Feindliche Gebäude nur anzeigen, nicht bedienen.
    panel.innerHTML = `<div class="panel-head">
        <span class="up-icon bi-${b.type}" aria-hidden="true"></span>
        <div><b>${def.name} (Feind)</b><small>${def.desc}</small></div>
        <button type="button" class="close" aria-label="Schließen" data-close>×</button>
      </div>
      <div class="hp-row"><span>Leben</span><div class="bar"><i class="low" style="width:${(b.hp / b.maxHp) * 100}%"></i></div><em>${Math.round(b.hp)}/${b.maxHp}</em></div>
      <div class="quick-actions"><button type="button" data-attack-building>⚔ Angreifen</button></div>`;
    panel.querySelector('[data-close]').onclick = clearSelection;
    panel.querySelector('[data-attack-building]').onclick = () => {
      const ids = ui.selection.filter(u => g.units.includes(u)).map(u => u.id);
      if (!ids.length) { toast('Erst eigene Truppen auswählen.', 'error'); return; }
      g.issueAttack(ids, b.id);
      toast('Angriff befohlen.');
    };
    panel.hidden = false;
    return;
  }
  const parts = [];
  parts.push(`<div class="panel-head">
      <span class="up-icon bi-${b.type}" aria-hidden="true"></span>
      <div><b>${def.name}${b.built ? '' : ' (im Bau)'}</b><small>${def.desc}</small></div>
      <button type="button" class="close" aria-label="Schließen" data-close>×</button>
    </div>`);
  if (!b.built) {
    parts.push(`<div class="hp-row"><span>Bau</span><div class="bar gold"><i style="width:${b.progress * 100}%"></i></div><em>${Math.round(b.progress * 100)}%</em></div>
      <div class="quick-actions"><button type="button" data-cancel-build>Bau abbrechen (75 % zurück)</button></div>`);
  } else {
    const ratio = b.hp / b.maxHp;
    parts.push(`<div class="hp-row"><span>Leben</span><div class="bar"><i class="${ratio < 0.4 ? 'low' : ''}" style="width:${ratio * 100}%"></i></div><em>${Math.round(b.hp)}/${b.maxHp}</em></div>`);
    if (b.trains.length) {
      const rows = b.trains.map(t => {
        const u = UNITS[t];
        const err = g.canTrain(0, b, t);
        const locked = u.age > player.age;
        return `<button type="button" class="train-btn${err ? ' poor' : ''}" data-train="${t}" title="${u.desc}\n${costText(u.cost)}"${locked ? ' disabled' : ''}>
          <span class="up-icon up-${t}" aria-hidden="true"></span>
          <span class="tn">${u.name}</span>
          <span class="tc">${shortCost(u.cost)}</span>
          ${locked ? `<span class="lock">${AGES[u.age - 1].short}</span>` : ''}
        </button>`;
      }).join('');
      parts.push(`<div class="sub-title">Ausbilden</div><div class="train-grid">${rows}</div>`);
      if (b.queue.length) {
        parts.push(`<div class="queue">${b.queue.map((q, i) => `<button type="button" class="q-item" data-cancel-queue="${i}" title="Abbrechen">
          <span class="up-icon up-${q.type}"></span><i class="qp"><b style="width:${(q.progress / q.time) * 100}%"></b></i></button>`).join('')}</div>`);
      }
    }
    if (b.researches?.length) {
      const rows = b.researches.map(t => {
        const tech = TECHS[t];
        const done = player.techs.has(t);
        const running = b.research && b.research.id === t;
        const locked = tech.age > player.age;
        return `<button type="button" class="train-btn${canAfford(player.res, tech.cost) && !done && !locked ? '' : ' poor'}" data-research="${t}"${done || locked ? ' disabled' : ''} title="${tech.desc}">
          <span class="up-icon up-tech" aria-hidden="true"></span>
          <span class="tn">${tech.name}</span>
          <span class="tc">${done ? 'erledigt' : running ? Math.round((b.research.progress / b.research.time) * 100) + '%' : shortCost(tech.cost)}</span>
        </button>`;
      }).join('');
      parts.push(`<div class="sub-title">Forschung</div><div class="train-grid">${rows}</div>`);
    }
    if (b.type === 'townCenter' && b.player === 0) {
      const next = AGE_UP[player.age + 1];
      if (next) {
        const err = !canAfford(player.res, next) ? 'Zu wenig Rohstoffe'
          : next.requires.some(r => !g.findBuilding(0, r)) ? `Braucht ${next.requires.map(r => BUILDINGS[r].name).join(', ')}` : null;
        const running = player.ageUp;
        parts.push(`<div class="sub-title">Zeitalter</div>
          <button type="button" class="age-btn${err || running ? ' poor' : ''}" data-ageup ${running ? 'disabled' : ''}>
            <span>${running ? `Aufstieg läuft: ${Math.round((running.progress / running.time) * 100)} %` : `→ ${AGES[next.to ? next.to - 1 : player.age].name}`}</span>
            <em>${running ? '' : err || costText(next)}</em>
          </button>`);
      } else {
        parts.push('<div class="sub-title">Höchstes Zeitalter erreicht.</div>');
      }
      if (def.dropoff) {
        parts.push(`<div class="quick-actions"><button type="button" data-rally>⛳ Sammelpunkt setzen</button><button type="button" data-goto>⌖ Zentrieren</button></div>`);
      }
    }
  }
  panel.innerHTML = parts.join('');
  panel.querySelector('[data-close]').onclick = clearSelection;
  panel.querySelectorAll('[data-train]').forEach(btn => btn.addEventListener('click', () => {
    const res = g.queueUnit(b.id, btn.dataset.train);
    if (!res.ok) toast(res.reason, 'error');
    else if (!ui.soundOn) {}
    renderBuildingPanel(b);
  }));
  panel.querySelectorAll('[data-cancel-queue]').forEach(btn => btn.addEventListener('click', () => {
    g.cancelQueue(b.id, Number(btn.dataset.cancelQueue));
    renderBuildingPanel(b);
  }));
  panel.querySelectorAll('[data-research]').forEach(btn => btn.addEventListener('click', () => {
    const res = g.startResearch(b.id, btn.dataset.research);
    if (!res.ok) toast(res.reason, 'error');
    renderBuildingPanel(b);
  }));
  panel.querySelector('[data-cancel-build]')?.addEventListener('click', () => {
    g.cancelBlueprint(b.id);
    clearSelection();
  });
  panel.querySelector('[data-ageup]')?.addEventListener('click', () => {
    const res = g.startAgeUp();
    if (!res.ok) toast(res.reason, 'error');
    else toast('Zeitalteraufstieg gestartet.');
    renderBuildingPanel(b);
  });
  panel.querySelector('[data-rally]')?.addEventListener('click', () => {
    ui.placing = { mode: 'rally' };
    ui.pendingBuilding = b;
    toast('Klicke auf das Spielfeld, um den Sammelpunkt zu setzen.');
  });
  panel.querySelector('[data-goto]')?.addEventListener('click', () => centerOn(b.x, b.y));
}

function updateHud() {
  const g = ui.game;
  if (!g) return;
  const res = g.human.res;
  for (const key of RESOURCES) {
    const text = Math.floor(res[key]).toString();
    if (els.res[key].textContent !== text) els.res[key].textContent = text;
  }
  const pop = g.populationInfo();
  els.pop.textContent = `${pop.used}/${pop.cap}`;
  els.pop.parentElement.classList.toggle('full', pop.used >= pop.cap);
  els.age.textContent = AGES[g.human.age - 1].short;
  els.clock.textContent = formatClock(g.time);
}

let lastPanelRefresh = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - (ui.lastFrame || now)) / 1000);
  ui.lastFrame = now;
  ui.fps = ui.fps * 0.9 + (1 / Math.max(dt, 0.001)) * 0.1;
  const g = ui.game;
  if (!g) return;

  // Kamera per Tastatur/Touch
  const panSpeed = 14 / ui.camera.zoom;
  if (keys.has('arrowleft') || keys.has('a')) ui.camera.x -= panSpeed * dt;
  if (keys.has('arrowright') || keys.has('d')) ui.camera.x += panSpeed * dt;
  if (keys.has('arrowup') || keys.has('w')) ui.camera.y -= panSpeed * dt;
  if (keys.has('arrowdown') || keys.has('s')) ui.camera.y += panSpeed * dt;

  // Simulation
  if (!ui.paused && ui.running && !g.gameOver) {
    const speed = ui.speed;
    g.update(dt * speed);
  }
  clampCamera();
  for (let i = pings.length - 1; i >= 0; i--) {
    pings[i].t -= dt;
    if (pings[i].t <= 0) pings.splice(i, 1);
  }
  render(now);
  updateHud();
  if (now - lastPanelRefresh > 260) {
    lastPanelRefresh = now;
    if (ui.selectedBuilding && g.buildings.includes(ui.selectedBuilding) && !els.info.hidden) {
      // Nur Fortschritte aktualisieren, keine Knöpfe neu verdrahten
      refreshPanelProgress(ui.selectedBuilding);
    }
    // Gestorbene Einheiten und zerstörte Gebäude aus der Auswahl entfernen.
    const alive = ui.selection.filter(u => g.units.includes(u));
    if (alive.length !== ui.selection.length) {
      ui.selection = alive;
      if (!alive.length && !(ui.selectedBuilding && g.buildings.includes(ui.selectedBuilding))) {
        els.info.hidden = true;
        els.buildBar.hidden = true;
      } else renderInfoPanel();
    }
    if (ui.selectedBuilding && !g.buildings.includes(ui.selectedBuilding)) {
      ui.selectedBuilding = null;
      els.info.hidden = true;
      els.buildBar.hidden = true;
    }
  }
  if (g.gameOver) endGame();
}

function refreshPanelProgress(b) {
  const bar = els.info.querySelector('.hp-row .bar i');
  if (bar) {
    if (!b.built) bar.style.width = `${b.progress * 100}%`;
    else bar.style.width = `${(b.hp / b.maxHp) * 100}%`;
  }
  const q = els.info.querySelector('.queue');
  if (q && b.queue.length) {
    const first = q.querySelector('.qp b');
    if (first) first.style.width = `${(b.queue[0].progress / b.queue[0].time) * 100}%`;
  }
  const ageBtn = els.info.querySelector('[data-ageup] span');
  if (ageBtn && ui.game.human.ageUp) {
    ageBtn.textContent = `Aufstieg läuft: ${Math.round((ui.game.human.ageUp.progress / ui.game.human.ageUp.time) * 100)} %`;
  }
}

// ------------------------------------------------------------------ Meldungen

function toast(text, kind = 'info') {
  if (kind === 'error' || kind === 'warn') sfx.error();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  els.alerts.append(el);
  setTimeout(() => el.classList.add('out'), 1900);
  setTimeout(() => el.remove(), 2500);
  while (els.alerts.children.length > 4) els.alerts.firstElementChild.remove();
}

// ------------------------------------------------------------------ Menü / Spielablauf

function showMenu(mode = 'start') {
  els.overlay.hidden = false;
  ui.running = false;
  const settings = loadSettings();
  const diffKey = settings.difficulty || 'normal';
  if (mode === 'start') {
    els.menuCard.innerHTML = `
      <div class="menu-art"></div>
      <p class="kicker">0815 GAMES · ECHTZEIT-STRATEGIE</p>
      <h1>Stein &amp; Stahl</h1>
      <p class="tagline">Baue deine Siedlung, sammle Rohstoffe, bilde ein Heer — und schlage den Feind, bevor er dich findet.</p>
      <div class="menu-actions">
        ${ui.game && !ui.game.gameOver ? '<button type="button" class="primary" data-resume>Weiterspielen</button>' : ''}
        <button type="button" class="${ui.game && !ui.game.gameOver ? '' : 'primary'}" data-new>Neue Partie</button>
        <button type="button" data-continue ${hasSave() ? '' : 'disabled'}>Fortsetzen</button>
        <button type="button" data-help>Steuerung</button>
      </div>
      <div class="diff-row" role="radiogroup" aria-label="Schwierigkeit">
        ${Object.values(DIFFICULTIES).map(d => `<button type="button" class="${d.id === diffKey ? 'on' : ''}" data-diff="${d.id}" role="radio" aria-checked="${d.id === diffKey}"><b>${d.name}</b><small>${d.desc}</small></button>`).join('')}
      </div>
      <p class="menu-foot">Tipp: Erst Dorfbewohner auf Holz und Beeren schicken, dann Häuser bauen.</p>
      <button type="button" class="sound-toggle" data-sound aria-pressed="${ui.soundOn}">${ui.soundOn ? '🔊 Ton an' : '🔇 Ton aus'}</button>
      <p class="menu-foot"><a href="../index.html">← Zurück zur Spielebibliothek</a></p>`;
  } else if (mode === 'help') {
    els.menuCard.innerHTML = `
      <p class="kicker">STEUERUNG</p>
      <h1>So spielst du</h1>
      <ul class="help-list">
        <li><b>Linksklick</b> Einheit/Gebäude wählen, <b>Ziehen</b> mehrere wählen.</li>
        <li><b>Rechtsklick</b> Bewegen, Sammeln, Bauen oder Angreifen.</li>
        <li><b>WASD / Pfeile</b> Kamera, <b>Mausrad</b> zoomen, <b>H</b> zum Dorfzentrum.</li>
        <li><b>B</b> Baumenü, <b>.</b> nächster müßiger Dorfbewohner, <b>Alt+1…9</b> Gruppen.</li>
        <li><b>Leertaste</b> Pause, <b>+/-</b> Spieltempo.</li>
        <li><b>Ziel:</b> Zerstöre das feindliche Dorfzentrum — oder baue das Weltwunder.</li>
      </ul>
      <div class="menu-actions"><button type="button" class="primary" data-back>Zurück</button></div>`;
  } else if (mode === 'victory' || mode === 'defeat') {
    const win = mode === 'victory';
    els.menuCard.innerHTML = `
      <p class="kicker">${win ? 'SIEG' : 'NIEDERLAGE'}</p>
      <h1>${win ? 'Die Front hält!' : 'Das Dorf ist gefallen'}</h1>
      <p class="tagline">${win ? 'Die feindliche Siedlung ist zerstört. Dein Volk erinnert sich.' : 'Der Feind war zu stark. Ein neuer Versuch?'}</p>
      <ul class="stats-list">
        <li><span>Spielzeit</span><b>${formatClock(ui.game.time)}</b></li>
        <li><span>Einheiten besiegt</span><b>${ui.game.stats.killed}</b></li>
        <li><span>Einheiten verloren</span><b>${ui.game.stats.lost}</b></li>
        <li><span>Gebäude errichtet</span><b>${ui.game.stats.built}</b></li>
      </ul>
      <div class="menu-actions">
        <button type="button" class="primary" data-new>Neue Partie</button>
        <button type="button" data-close-overlay>Weiter ansehen</button>
      </div>`;
  }
  bindMenuEvents();
}

function bindMenuEvents() {
  const card = els.menuCard;
  card.querySelectorAll('[data-diff]').forEach(btn => btn.addEventListener('click', () => {
    ui.lastDifficulty = btn.dataset.diff;
    card.querySelectorAll('[data-diff]').forEach(b => {
      b.classList.toggle('on', b === btn);
      b.setAttribute('aria-checked', b === btn ? 'true' : 'false');
    });
    saveSettings();
  }));
  card.querySelector('[data-new]')?.addEventListener('click', () => {
    if (ui.game && !ui.game.gameOver && !confirm('Laufende Partie verwerfen und neu starten?')) return;
    startNewGame(ui.lastDifficulty || loadSettings().difficulty || 'normal');
  });
  card.querySelector('[data-resume]')?.addEventListener('click', () => {
    els.overlay.hidden = true;
    ui.paused = false;
  });
  card.querySelector('[data-continue]')?.addEventListener('click', () => { if (!loadSave()) startNewGame('normal'); });
  card.querySelector('[data-help]')?.addEventListener('click', () => showMenu('help'));
  card.querySelector('[data-sound]')?.addEventListener('click', ev => {
    ui.soundOn = !ui.soundOn;
    sfx.setEnabled(ui.soundOn);
    if (ui.soundOn) sfx.click();
    ev.currentTarget.textContent = ui.soundOn ? '🔊 Ton an' : '🔇 Ton aus';
    ev.currentTarget.setAttribute('aria-pressed', String(ui.soundOn));
    saveSettings();
  });
  card.querySelector('[data-back]')?.addEventListener('click', () => showMenu('start'));
  card.querySelector('[data-close-overlay]')?.addEventListener('click', () => { els.overlay.hidden = true; });
}

function toggleMenu() {
  if (els.overlay.hidden) {
    showMenu('start');
    ui.paused = true;
  } else {
    els.overlay.hidden = true;
    ui.paused = false;
  }
}

function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
}

function saveGame() {
  const g = ui.game;
  if (!g || g.gameOver) return;
  try {
    const data = {
      v: 1, time: g.time, seed: g.seed, difficulty: g.difficultyId,
      res: g.human.res, age: g.human.age, techs: [...g.human.techs], popCap: g.human.popCap,
      units: g.units.map(u => ({ id: u.id, type: u.type, player: u.player, x: u.x, y: u.y, hp: u.hp })),
      buildings: g.buildings.map(b => ({ id: b.id, type: b.type, player: b.player, tx: b.tx, ty: b.ty, hp: b.hp, built: b.built, progress: b.progress, queue: b.queue })),
      nodes: g.map.resources.map(n => [n.id, Math.round(n.amount)]),
      aiRes: g.players[1].res, aiAge: g.players[1].age,
      stats: g.stats, nextId: g.nextId,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    toast('Spiel gespeichert.');
  } catch (err) {
    console.warn('Speichern fehlgeschlagen', err);
    toast('Speichern nicht möglich.');
  }
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    startNewGame(data.difficulty || 'normal', data);
    return true;
  } catch {
    return false;
  }
}

function startNewGame(difficulty = 'normal', restore = null) {
  ui.ended = false;
  if (ui.saveTimer) clearInterval(ui.saveTimer);
  ui.lastDifficulty = difficulty;
  saveSettings();
  const seed = restore ? restore.seed : Math.floor(Math.random() * 99999);
  const game = new Game({ seed, difficulty });
  ui.game = game;
  game.onEvent = (type, text) => {
    if (type === 'build') sfx.build();
    else if (type === 'tech' || type === 'trained') sfx.complete();
    else if (type === 'attack') sfx.attack();
    else if (type === 'age') sfx.age();
    else if (type === 'victory') sfx.victory();
    else if (type === 'defeat') sfx.defeat();
    if (type === 'attack' || type === 'lost' || type === 'victory' || type === 'defeat') toast(text);
    else if (type === 'build' || type === 'age' || type === 'trained' || type === 'tech') {
      if (performance.now() - ui.lastAlert > 1200) {
        ui.lastAlert = performance.now();
        toast(text);
      }
    }
  };
  ui.groundTiles = createGroundTiles(TILE);
  buildTerrainCache();
  ui.selection = [];
  ui.selectedBuilding = null;
  ui.placing = null;
  ui.minimapDirty = true;
  els.overlay.hidden = true;
  els.info.hidden = true;
  els.buildBar.hidden = true;
  ui.running = true;
  ui.paused = false;
  const tc = game.townCenter(0);
  centerOn(tc ? tc.x : 10, tc ? tc.y : 10, true);
  resize();

  if (restore) {
    game.units = [];
    game.buildings = [];
    game.nextId = restore.nextId || 1000;
    for (const b of restore.buildings) {
      const def = BUILDINGS[b.type];
      game.buildings.push({
        id: b.id, kind: 'building', type: b.type, player: b.player, tx: b.tx, ty: b.ty, w: def.w, h: def.h,
        x: b.tx + def.w / 2, y: b.ty + def.h / 2, hp: b.hp, maxHp: def.hp, progress: b.progress,
        built: b.built, queue: b.queue || [], rally: null, trains: def.trains || [], researches: def.researches || [],
        research: null, cooldown: 0, anim: 0, age: 1,
      });
    }
    game.rebuildGrid();
    // Bevölkerungslimit aus den geladenen Gebäuden neu berechnen
    game.human.popCap = START_POP_CAP;
    for (const b of game.buildings) {
      if (BUILDINGS[b.type].pop && b.player === 0) game.human.popCap += BUILDINGS[b.type].pop;
    }
    for (const u of restore.units) {
      const unit = game.spawnUnit(u.type, u.player, u.x, u.y);
      unit.id = u.id;
      unit.hp = u.hp;
    }
    const nodeMap = new Map(restore.nodes.map(([id, amount]) => [id, amount]));
    for (const node of game.map.resources) if (nodeMap.has(node.id)) node.amount = nodeMap.get(node.id);
    game.time = restore.time;
    game.human.res = restore.res;
    game.human.age = restore.age;
    game.human.techs = new Set(restore.techs || []);
    game.players[1].res = restore.aiRes;
    game.players[1].age = restore.aiAge;
    game.stats = restore.stats;
    game.nextId = Math.max(restore.nextId || 0, ...game.units.map(u => u.id), ...game.buildings.map(b => b.id)) + 1;
    // Dorfbewohner ohne Auftrag sollen weitersammeln, statt dumm herumzustehen.
    for (const u of game.units.filter(o => o.player === 0 && o.type === 'villager')) {
      const node = game.map.resources.filter(r => r.amount > 0)
        .sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y))[0];
      if (node) game.issueGather([u.id], node.id);
    }
    const tc2 = game.townCenter(0);
    if (tc2) centerOn(tc2.x, tc2.y, true);
  }
  toast('Sammle Rohstoffe und baue deine Siedlung aus.');
  updateBuildBar();
  ui.saveTimer = setInterval(() => { if (ui.game === game && ui.running && !game.gameOver) saveGame(); }, 60000);
}

function endGame() {
  if (ui.ended) return;
  ui.ended = true;
  ui.running = false;
  if (ui.saveTimer) clearInterval(ui.saveTimer);
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  setTimeout(() => showMenu(ui.game.winner === 0 ? 'victory' : 'defeat'), 800);
}

// ------------------------------------------------------------------ Start

document.getElementById('btn-menu').addEventListener('click', toggleMenu);
document.getElementById('btn-idle').addEventListener('click', focusIdleVillager);
minimap.addEventListener('pointerdown', e => {
  const rect = minimap.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width * ui.game.size;
  const y = (e.clientY - rect.top) / rect.height * ui.game.size;
  if (e.button === 2) {
    // Rechtsklick auf Minimap: Befehl
    const g = ui.game;
    if (ui.selection.length) g.issueMove(ui.selection.map(u => u.id), x, y);
    return;
  }
  centerOn(x, y, true);
});
minimap.addEventListener('contextmenu', e => e.preventDefault());

const settings = loadSettings();
ui.soundOn = !!settings.soundOn;
sfx.setEnabled(ui.soundOn);
ui.lastDifficulty = settings.difficulty || 'normal';
resize();
showMenu('start');
requestAnimationFrame(frame);

// Kleiner Haken für Tests und Fehlersuche: nichts davon verändert das Spiel selbst.
window.__steinUndStahl = { ui, startNewGame, showMenu, selectAt, renderInfoPanel, updateBuildBar, toast, saveGame, loadSave, hasSave, handleRightClick, placeFromGhost };
