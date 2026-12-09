// Stein & Stahl — Oberfläche und Renderer.
// Die Simulation liegt vollständig in src/engine.js; hier nur Darstellung und Eingabe.

import {
  Game,
} from './engine.js';
import {
  UNITS, BUILDINGS, TECHS, NODE_TYPES, AGES, AGE_UP, RESOURCES,
  DIFFICULTIES, MAP_TYPES, START_POP_CAP, canAfford, costText, formatClock,
} from './config.js';
import {
  makeCanvas, createGroundTiles, createMacroCanvas, drawDirtTile, drawWaterTile, drawRockTile,
  drawResource, drawScenery, drawUnit, drawBuilding, drawBuildingIso, drawBlueprint, ellipse,
  softShadow, mulberry, shade,
} from './sprites.js';
import { sfx } from './sfx.js';
import { cachedSprite, spriteStats } from './spritecache.js';
import { showWhatsNew, hideWhatsNew, isWhatsNewOpen } from './whatsnew.js';
import { buildPanelGlyph, buildPhaseGlyph } from './glyphs.js';
import { dayPhaseLabel, dayTime } from './daycycle.js';
import { loadSettings, saveSettings as persistSettings, resetSettings } from './settings.js';
import { settingsHtml, bindSettings, syncSettings } from './settingsui.js';
import { music } from './music.js';
import { paintMenuBackdrop } from './menuscene.js';
import { retroize, retroPass } from './retro.js';
import { drawLogo, drawWord, measureWord, paintLogo, LOGO_DURATION } from './logo.js';
import { createIntro } from './introplayer.js';
import {
  APP_VERSION, APP_VERSION_NAME, CHANGELOG, hasUnseenVersion, unseenCount, markVersionSeen, currentRelease, seenVersion,
  addLog, readLog, clearLog, readBugs, reportBug, closeBug, clearBugs,
  installBugCatcher, loadAfk, saveAfk, awaySeconds,
} from './journal.js';

const TILE = 64;
// ---------------------------------------------------------------- Isometrie
// Perspektive: eine Kachel ist eine Raute. Halbe Breite und halbe Höhe legen
// die Projektion fest; alles andere (Kamera, Klick, Auswahl) rechnet damit.
//
// Die Raute war genau 2:1 (halbe Höhe = halbe Breite). Bei 2:1 kippt der Blick
// aber sehr steil nach unten — die Karte liest sich wie eine schräge Fläche,
// und beim Ziehen wandert der Boden schneller als die Figuren. Age of Empires
// ist flacher (etwa 1:0,41). Deshalb hier ein eigener Faktor statt der festen
// Hälfte: flacher Blick, ruhigeres Bild, gleiche Bedienung.
const ISO_HW = TILE;                       // halbe Rautenbreite
const ISO_FORESHORTEN = 0.42;              // Höhe/Breite der Raute (vorher 0,5)
const ISO_HH = TILE * ISO_FORESHORTEN;     // halbe Rautenhöhe
// Wie weit die Kamera über die Kartenkante hinaus darf (in Kacheln).
const VIEW_SLACK = 9;
// Farbe, mit der Gebäude/Einheiten in den UI-Icons eingefärbt werden.
const ICON_TEAM = { main: '#3c74a8', dark: '#204a6e', light: '#7fa8cc' };
const SAVE_KEY = 'stein-stahl.save.v1';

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
  journal: document.getElementById('journal'),
  journalBody: document.getElementById('journal-body'),
  bugBadge: document.getElementById('bug-badge'),
  phase: document.getElementById('phase-text'),
  tutorial: document.getElementById('tutorial'),
  delta: {
    wood: document.getElementById('d-wood'),
    food: document.getElementById('d-food'),
    gold: document.getElementById('d-gold'),
    stone: document.getElementById('d-stone'),
  },
  idleCount: document.getElementById('idle-count'),
  keysSheet: document.getElementById('keys-sheet'),
  enemyStat: document.getElementById('enemy-stat'),
  enemyText: document.getElementById('enemy-text'),
  enemyDir: document.getElementById('enemy-dir'),
  squads: document.getElementById('squads'),
  newsBtn: document.getElementById('news-btn'),
  newsBadge: document.getElementById('news-badge'),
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
  shake: 0,
  flash: 0,
  flashColor: null,
};

// Alle Einstellungen liegen in src/settings.js; hier steht nur der aktuelle
// Stand und die Stelle, an der eine Änderung im Spiel ankommt.
let settings = loadSettings();
ui.settings = settings;

// Vorspann-Abspieler: braucht nur das Overlay aus index.html.
const introEl = document.getElementById('intro');
const intro = introEl ? createIntro(introEl) : null;
introEl?.querySelector('[data-intro-never]')?.addEventListener('change', ev => {
  settings = { ...settings, introOn: !ev.target.checked, introSeen: true };
  ui.settings = settings;
  saveSettings();
  toast(ev.target.checked ? 'Vorspann wird nicht mehr gezeigt.' : 'Vorspann wird wieder gezeigt.');
});

// ------------------------------------------------------------------ Speicher

function saveSettings(extra = null) {
  if (extra) Object.assign(settings, extra);
  if (ui.lastDifficulty) settings.difficulty = ui.lastDifficulty;
  settings = persistSettings(settings);
  ui.settings = settings;
  return settings;
}

/** Eine Einstellung ändern und sofort anwenden. */
function applySetting(key, value) {
  settings = { ...settings, [key]: value };
  ui.settings = settings;
  if (key === 'soundOn') ui.soundOn = !!value;
  if (key === 'difficulty') ui.lastDifficulty = value;
  applySettings();
  saveSettings();
  return settings;
}

/** Was der aktuelle Stand für Ton, Licht, Eingabe und Speichern bedeutet. */
function applySettings() {
  ui.soundOn = !!settings.soundOn;
  sfx.setEnabled(ui.soundOn);
  sfx.setVolume(settings.sfxVolume);
  music.setVolume(settings.musicVolume);
  if (settings.musicOn && ui.running && !ui.paused) music.start();
  else if (!settings.musicOn) music.stop();
  ui.lastDifficulty = settings.difficulty;
  ui.afkCap = Math.round(settings.afkCapMinutes * 60);
  ui.autosaveMs = Math.max(10, Number(settings.autosaveSeconds) || 60) * 1000;
  if (ui.saveTimer) {
    clearInterval(ui.saveTimer);
    ui.saveTimer = null;
  }
  restartAutosave();
}

function restartAutosave() {
  if (ui.saveTimer) clearInterval(ui.saveTimer);
  ui.saveTimer = null;
  const g = ui.game;
  if (!g || !ui.running) return;
  ui.saveTimer = setInterval(() => {
    if (ui.game === g && ui.running && !g.gameOver) saveGame();
  }, ui.autosaveMs || 60000);
}

// ------------------------------------------------------------------ Welt/Gitter

const screenW = () => canvas.clientWidth;
const screenH = () => canvas.clientHeight;

/** Weltkoordinate (Kacheln) → Bildschirmpunkt. Die Raute steckt hier drin. */
function worldToScreen(x, y) {
  const { camera } = ui;
  const z = camera.zoom;
  const dx = x - camera.x, dy = y - camera.y;
  return {
    x: (dx - dy) * ISO_HW * z + screenW() / 2,
    y: (dx + dy) * ISO_HH * z + screenH() / 2,
  };
}
/**
 * Umkehrung: Bildschirmpunkt → Weltkoordinate.
 * Aus u = (dx−dy)·HW und v = (dx+dy)·HH folgt dx = u/(2HW) + v/(2HH) und
 * dy = v/(2HH) − u/(2HW).
 */
function screenToWorld(px, py) {
  const { camera } = ui;
  const z = camera.zoom;
  const u = (px - screenW() / 2) / z;
  const v = (py - screenH() / 2) / z;
  return {
    x: u / (2 * ISO_HW) + v / (2 * ISO_HH) + camera.x,
    y: v / (2 * ISO_HH) - u / (2 * ISO_HW) + camera.y,
  };
}
function screenToTile(px, py) {
  const w = screenToWorld(px, py);
  return { x: Math.floor(w.x), y: Math.floor(w.y) };
}

/** Umschließendes Rechteck des sichtbaren Bereichs in Weltkoordinaten. */
function viewBounds(w, h, zoom = ui.camera.zoom) {
  const { camera } = ui;
  const z = zoom || camera.zoom;
  const toWorld = (px, py) => {
    const u = (px - w / 2) / z, v = (py - h / 2) / z;
    return { x: u / (2 * ISO_HW) + v / (2 * ISO_HH) + camera.x, y: v / (2 * ISO_HH) - u / (2 * ISO_HW) + camera.y };
  };
  const pts = [[0, 0], [w, 0], [0, h], [w, h]].map(([px, py]) => toWorld(px, py));
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pts) {
    if (p.x < x0) x0 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.x > x1) x1 = p.x;
    if (p.y > y1) y1 = p.y;
  }
  return { x0, y0, x1, y1 };
}

/**
 * Kamera-Grenzen als echte Raute.
 *
 * Vorher wurden beide Achsen unabhängig geklemmt: die sichtbaren Weltkoordinaten
 * decken in der 2:1-Ansicht ein Rechteck ab, dessen Ecken weit über die Karte
 * hinausragen. Dadurch ließ sich die Kamera in die leeren Ecken neben dem Feld
 * schieben (schwarze Flächen) — das war der „schiefe" Eindruck beim Ziehen.
 *
 * Jetzt wird der Kartenmittelpunkt um den halben sichtbaren Bereich geschrumpft
 * und die Kamera darauf begrenzt: die Karte bleibt zu jeder Zeit unter dem
 * größten Teil des Bildes, die Kamera kann höchstens um VIEW_SLACK über den Rand.
 */
function cameraLimits(zoom = ui.camera.zoom) {
  const g = ui.game;
  if (!g) return { x0: -Infinity, x1: Infinity, y0: -Infinity, y1: Infinity };
  // Sichtbarer Bereich in Kacheln. viewBounds liefert bereits das Rechteck, das
  // die vier Bildschirmecken aufspannen — daraus den halben Bereich zu machen
  // war der Fehler: die Kamera durfte dadurch weit über den Kartenrand.
  const b = viewBounds(screenW(), screenH(), zoom);
  const minX = b.x0 - ui.camera.x, maxX = b.x1 - ui.camera.x;
  const minY = b.y0 - ui.camera.y, maxY = b.y1 - ui.camera.y;
  // Die Karte muss das Bild füllen. Vorher waren hier 9 Kacheln Spielraum —
  // auf großen Bildschirmen ragte der graue Rand damit sichtbar in die Ecken,
  // und die Kamera durfte in leeres Land neben der Karte fahren.
  const slack = 0;
  // Erlaubter Bereich für die Kameramitte: die Karte soll das Bild füllen.
  const x0 = -minX - slack;   // linke Bildkante liegt höchstens `slack` links der Karte
  const x1 = g.size - maxX + slack;
  const y0 = -minY - slack;
  const y1 = g.size - maxY + slack;
  const mid = g.size / 2;
  return {
    x0: Math.min(x0, mid), x1: Math.max(x1, mid),
    y0: Math.min(y0, mid), y1: Math.max(y1, mid),
  };
}

function clampCamera() {
  const g = ui.game;
  if (!g) return;
  const { camera } = ui;
  const lim = cameraLimits();
  camera.x = Math.max(lim.x0, Math.min(lim.x1, camera.x));
  camera.y = Math.max(lim.y0, Math.min(lim.y1, camera.y));
  // Harte Sicherung: die Kameramitte bleibt innerhalb der Karte, egal was
  // rechnet. Ohne sie konnte ein einzelner Rechenfehler die Ansicht in den
  // leeren Saum schieben.
  camera.x = Math.max(0, Math.min(g.size, camera.x));
  camera.y = Math.max(0, Math.min(g.size, camera.y));
}

/**
 * Karte mit einem Zeiger greifen. Weltkoordinaten direkt aus der Projektion:
 * dx = (u/ISO_HW + v/ISO_HH) / 2, dy = (v/ISO_HH − u/ISO_HW) / 2. Genau die
 * Umkehrung von worldToScreen, ohne Zwischenschritt über die Kachel.
 */
function panBy(dxScreen, dyScreen, zoom = ui.camera.zoom) {
  const u = dxScreen / zoom, v = dyScreen / zoom;
  const wantX = ui.camera.x - (u / ISO_HW + v / ISO_HH) / 2;
  const wantY = ui.camera.y - (v / ISO_HH - u / ISO_HW) / 2;
  ui.camera.x = wantX;
  ui.camera.y = wantY;
  clampCamera();
  // Wurde die Bewegung geklemmt? Dann muss der Griff nachrutschen, sonst
  // klebt die Karte am Rand, bis man die Maus weit zurückzieht.
  return Math.abs(ui.camera.x - wantX) > 0.001 || Math.abs(ui.camera.y - wantY) > 0.001;
}

/**
 * Startzoom: so weit heraus, dass das eigene Dorf ganz ins Bild passt.
 *
 * Auf dem Handy im Hochformat ist das Bild nur 390 Punkte breit, bei Zoom 1
 * deckt die Raute dort keine vier Kacheln ab — das 4×4 große Dorfzentrum ragte
 * deshalb über den Bildrand (gemeldet als „Haus abgeschnitten"). Der Zoom wird
 * darum aus der Bildbreite gerechnet: das Dorf soll höchstens 70 % davon
 * füllen, mehr als 1:1 wird aber nicht hineingezoomt.
 */
const START_VILLAGE = 4;   // Kantenlänge des Dorfzentrums in Kacheln
function startupZoom(w = screenW()) {
  const villageW = START_VILLAGE * 2 * ISO_HW;   // Rautenbreite bei Zoom 1
  return Math.max(0.5, Math.min(1, (w * 0.7) / villageW));
}

/**
 * Blick auf das eigene Dorf setzen: passender Zoom, und der Mittelpunkt wird um
 * den Streifen angehoben, den Kopfzeile und Bauleiste am Handy verdecken.
 */
function frameStartVillage(tx, ty) {
  const zoom = startupZoom();
  ui.camera.zoom = zoom;
  const topH = document.querySelector('.topbar')?.getBoundingClientRect().height || 0;
  // Im Hochformat deckt die Bauleiste unten rund ein Drittel ab. Solange sie
  // nicht offen ist, bleibt der Streifen trotzdem frei — sonst springt die
  // Karte, sobald man das erste Gebäude auswählt.
  const barH = screenW() <= 760 && screenH() > screenW() ? screenH() * 0.30 : 0;
  const lift = Math.max(0, (barH - topH) / 2);
  const d = lift / (2 * ISO_HH * zoom);
  centerOn(tx + d, ty + d, true);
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
  ctx.imageSmoothingEnabled = true;
  if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
  clampCamera();
  if (ui.game) buildTerrainCache();
}
window.addEventListener('resize', resize);

// Statisches Gelände in ein Offscreen-Canvas backen, damit jeder Frame schnell bleibt.
// Pro Kachel wird zusätzlich ein kleiner "Streubeutel" (Gras, Büsche, Blumen,
// Kiesel, Baumstümpfe) deterministisch ausgewürfelt, damit die Karte lebendig
// wirkt, ohne dass zur Laufzeit tausende Objekte sortiert werden müssen.
const CHUNK = 16; // Kacheln pro Cache-Kachel (16×16 = 1024 px)

const SCATTER = {
  grass: [
    { kind: 'tuft', p: 0.46 }, { kind: 'flowers', p: 0.18 },
    { kind: 'bush', p: 0.07 }, { kind: 'pebbles', p: 0.06 },
  ],
  dirt: [
    { kind: 'pebbles', p: 0.3 }, { kind: 'tuft', p: 0.12 }, { kind: 'log', p: 0.03 },
  ],
};

// Das Gelände wird in Blöcken von 4×4 Kacheln vorgerendert. Auflösung je
// Kachel: volle Kachelgröße heißt scharf, auf kleinen Bildschirmen reicht die
// halbe Auflösung (spart Speicher und Backzeit).
const CHUNK_TS = 64;
// Auf großen Karten liegen bis zu 18×18 Blöcke im Speicher. Bei 64 px je
// Kachel sind das über 300 MB nur für den Boden — auf dem Handy zu viel.
// Deshalb wird die Blockauflösung mit der Kartengröße kleiner; auf normalen
// Bildschirmen sieht man davon nichts, weil die Kachel ohnehin kleiner
// gezeichnet wird als sie gemalt ist.
function chunkResolution(size) {
  if (size >= 140) return 32;
  if (size >= 110) return 44;
  return 64;
}
// Kacheln je Geländeblock. In der Raute deckt ein Block 16×16 Kacheln ab:
// 1024 Bildpunkte breit und 512 hoch — groß genug für wenige Zeichenaufrufe,
// klein genug, dass ein Block in einem Frame gebacken ist.
const BLOCK_TS = 8;
// Geländebacken: das ist der teuerste Einzelposten beim Start. Weil jede
// Zeile etliche tausend Zeichenbefehle braucht, wird sie in kleinen Portionen
// abgearbeitet — im Leerlauf mehr, während des Spiels weniger.
// Geländekacheln in Pixeln (4 Kacheln Kantenlänge = 256 px). Klein genug für
// schnelle Übertragung, groß genug für wenige Aufrufe pro Bild.
// Blockmaße in Bildpunkten: Breite 16 Kacheln à 64, Höhe durch die 2:1-Raute halbiert.
// Eine Blockraute über BLOCK_TS × BLOCK_TS Kacheln ist 2·n·ISO_HW breit und
// 2·n·ISO_HH hoch — bei n = 8 also 1024 × 512 Bildpunkte.
const TERRAIN_BLOCK_W = 2 * BLOCK_TS * ISO_HW;
const TERRAIN_BLOCK_H = 2 * BLOCK_TS * ISO_HH;
// Rand um den Block, damit Streudetails über die Kante hinausragen dürfen.
const BLOCK_PAD = TILE * 0.5;

/** Vier fertige Raster je Kachelart — Erde, Wasser, Fels. */
function createTileVariants(ts) {
  const make = (paint) => {
    const out = [];
    for (let v = 0; v < 4; v++) {
      const cv = makeCanvas(ts, ts);
      const c = cv.getContext('2d');
      paint(c, v);
      out.push(cv);
    }
    return out;
  };
  return {
    dirt: make((c, v) => drawDirtTile(c, ts, 1013 + v * 977)),
    water: make((c, v) => drawWaterTile(c, ts, 2029 + v * 613)),
    rock: make((c, v) => drawRockTile(c, ts, 3041 + v * 431)),
  };
}

/**
 * Muster für das Gelände. Jede Kachelart hat vier Varianten, und jede Variante
 * ist ein eigenes, in sich nahtloses Muster. Die Kachel wählt ihre Variante
 * über einen Streuwert — dadurch entstehen weder diagonale Bänder (die ein
 * einziges, alle 256 Bildpunkte wiederholtes Muster erzeugt) noch sichtbare
 * Kachelquadrate (die eine Helligkeitsänderung je Kachel erzeugt).
 */
function createTerrainPatterns(ts, tiles, groundTiles) {
  const many = (list) => list.map((cv) => {
    const tile = makeCanvas(ts, ts);
    tile.getContext('2d').drawImage(cv, 0, 0);
    return tile.getContext('2d').createPattern(tile, 'repeat');
  });
  return {
    grass: many(groundTiles),
    dirt: many(tiles.dirt),
    water: many(tiles.water),
    rock: many(tiles.rock),
  };
}

/** Variante einer Kachelart nach Position (stabil, ohne sichtbares Muster). */
function tilePattern(kind, tx, ty) {
  const set = ui.patterns && ui.patterns[kind];
  if (!set) return null;
  if (!Array.isArray(set)) return set;
  const h = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;
  return set[h % set.length];
}

// Kanten laufen über die Kachelgrenze hinaus; so viel Rand braucht jedes Sprite.
const EDGE_PAD = 0.04;
// Bitmaske für die vier Nachbarn: 1 = rechts, 2 = links, 4 = unten, 8 = oben.
function edgeCode(g, x, y) {
  const t = g.map.tileAt(x, y);
  const nb = [g.map.tileAt(x + 1, y), g.map.tileAt(x - 1, y), g.map.tileAt(x, y + 1), g.map.tileAt(x, y - 1)];
  let code = 0;
  for (let i = 0; i < 4; i++) {
    const n = nb[i];
    if (n === t) continue;
    if (t === 2 && n !== 2) code |= 1 << i;                    // Wassersaum
    else if (t === 3 && n !== 3) code |= 1 << i;               // Felsrand
    else if ((t === 0 || t === 1) && (n === 3 || n === 0 || n === 1)) code |= 1 << i;
  }
  return code;
}

/** Fertiges Kantenbild für Kachelart + Nachbarschaft (wird nur einmal gemalt). */
function edgeSprite(tile, code, ts) {
  const w = ts + EDGE_PAD * ts * 2;
  return cachedSprite(`edge:${tile}:${code}:${ts}`, w, ts, (c) => {
    c.translate(EDGE_PAD * ts, 0);
    const neighbour = (dx, dy) => {
      if (dx === 0 && dy === 0) return tile;
      const bit = dx === 1 ? 1 : dx === -1 ? 2 : dy === 1 ? 4 : 8;
      if (!(code & bit)) return tile;
      if (tile === 2) return 0;
      if (tile === 3) return 0;
      return 3;
    };
    const fakeG = { map: { tileAt: neighbour } };
    if (tile === 0 || tile === 1) {
      bleedEdge(c, fakeG, 0, 0, ts, tile === 1 ? '#8d7048' : '#6f8c46', tile === 1 ? 0.75 : 0.55);
      grassOverRock(c, fakeG, 0, 0, ts);
    } else if (tile === 2) {
      shoreEdges(c, fakeG, 0, 0, ts, seeded(code * 31 + ts));
    } else if (tile === 3) {
      rockShore(c, fakeG, 0, 0, ts);
      rockEdges(c, fakeG, 0, 0, ts);
    }
  });
}

function buildTerrainCache() {
  const g = ui.game;
  if (!g) return;
  const size = g.size;
  if (!ui.macro || ui.macro.size !== size) {
    const macro = createMacroCanvas(size, 6);
    macro.size = size;
    ui.macro = macro;
  }
  // Ein Canvas je 16×16-Kachelblock. In der Raute ist ein Block doppelt so
  // breit wie hoch; die eine Kachel Überstand an jeder Seite fängt die
  // Streudetails ab, die über ihre Kachel hinausragen.
  const bw = TERRAIN_BLOCK_W;
  const bh = TERRAIN_BLOCK_H;
  const count = Math.ceil(size / BLOCK_TS);
  const blocks = new Map();
  for (let by = 0; by < count; by++) {
    for (let bx = 0; bx < count; bx++) blocks.set(`${bx}:${by}`, makeCanvas(bw + BLOCK_PAD * 2, bh + BLOCK_PAD * 2));
  }
  ui.chunkTs = chunkResolution(size);
  ui.terrain = { blocks, count, bw, bh, size, cursor: 0, macroDone: false, painted: new Set() };
  bakeNextBlocks(g, 2);
  buildMinimapBase();
}

/**
 * Ein Block deckt 4×4 Kacheln ab (256×256 Bildpunkte bei 64 px je Kachel).
 * Alles wird direkt in Blockpixeln gerechnet: Muster für die Grundfläche,
 * fertige Kantensprites, Streudetails mit örtlichem Ursprung.
 */
function paintBlock(c, bx, by, ts, g) {
  const bw = TERRAIN_BLOCK_W, bh = TERRAIN_BLOCK_H;
  const tx0 = bx * BLOCK_TS, ty0 = by * BLOCK_TS;
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  // Blocklokale Iso-Koordinaten: Kachel (tx0,ty0) sitzt an der oberen Ecke
  // der Blockraute, Kachel (tx0+n-1,ty0+n-1) an der unteren. BLOCK_PAD Rand
  // an jeder Seite fängt die Streudetails ab, die über ihre Kachel ragen.
  const ox = BLOCK_TS * ISO_HW + BLOCK_PAD;
  const oy = BLOCK_PAD;
  const pxOf = (tx, ty) => ((tx - tx0) - (ty - ty0)) * ISO_HW + ox;
  const pyOf = (tx, ty) => ((tx - tx0) + (ty - ty0)) * ISO_HH + oy;

  for (let ty = ty0; ty < ty0 + BLOCK_TS; ty++) {
    for (let tx = tx0; tx < tx0 + BLOCK_TS; tx++) {
      const tile = g.map.tileAt(tx, ty);
      if (tile === undefined) continue;
      drawIsoTile(c, pxOf(tx, ty), pyOf(tx, ty), tile, tx, ty, g, ts);
    }
  }
  for (let ty = ty0; ty < ty0 + BLOCK_TS; ty++) {
    for (let tx = tx0; tx < tx0 + BLOCK_TS; tx++) {
      const tile = g.map.tileAt(tx, ty);
      if (tile === 2 || tile === 3) continue;
      if (g.buildings.some(b => tx >= b.tx && tx < b.tx + b.w && ty >= b.ty && ty < b.ty + b.h)) continue;
      drawIsoScatter(c, pxOf(tx, ty), pyOf(tx, ty), tile, tx, ty, ts);
    }
  }
}

/**
 * Eine Geländekachel als Raute: Grundfläche aus dem Texturmuster, dann weiche
 * Übergänge zu den Nachbarn. Wasser bekommt dunklen Saum und Gischt, Erde und
 * Fels fransen zum Gras aus.
 */
function drawIsoTile(c, px, py, tile, tx, ty, g, ts) {
  const kind = tile === 2 ? 'water' : tile === 3 ? 'rock' : tile === 1 ? 'dirt' : 'grass';
  const pattern = tilePattern(kind, tx, ty);
  c.save();
  isoPath(c, px, py);
  c.fillStyle = pattern;
  c.fill();
  c.restore();

  const nb = [
    [g.map.tileAt(tx + 1, ty), 1, 0], [g.map.tileAt(tx - 1, ty), -1, 0],
    [g.map.tileAt(tx, ty + 1), 0, 1], [g.map.tileAt(tx, ty - 1), 0, -1],
  ];
  if (tile === 2) {
    for (const [n, dx, dy] of nb) {
      if (n === 2) continue;
      isoEdgeShade(c, px, py, dx, dy, 'rgba(18, 46, 60, .55)', 0.45);
      isoShoreFoam(c, px, py, dx, dy, tx, ty);
    }
  } else if (tile === 3) {
    for (const [n, dx, dy] of nb) {
      if (n === 3) continue;
      isoEdgeShade(c, px, py, dx, dy, 'rgba(24, 26, 20, .34)', 0.32);
    }
  } else if (tile === 1) {
    for (const [n, dx, dy] of nb) {
      if (n === 1 || n === 2) continue;
      isoEdgeShade(c, px, py, dx, dy, 'rgba(141, 112, 72, .6)', 0.45);
    }
  } else {
    for (const [n, dx, dy] of nb) {
      if (n === 1) isoEdgeShade(c, px, py, dx, dy, 'rgba(112, 140, 74, .55)', 0.42);
      else if (n === 2) isoEdgeShade(c, px, py, dx, dy, 'rgba(96, 128, 74, .55)', 0.45);
      else if (n === 3) isoEdgeShade(c, px, py, dx, dy, 'rgba(132, 150, 96, .45)', 0.4);
    }
  }
}

/** Rautenpfad um einen Mittelpunkt (2:1). */
function isoPath(c, px, py) {
  // Etwas größer als die Raute (halber Bildpunkt je Seite): sonst bleiben
  // beim Aneinanderlegen der Kacheln helle Haarlinien sichtbar.
  const ew = 0.5, eh = 0.5;
  c.beginPath();
  c.moveTo(px, py - ISO_HH - eh);
  c.lineTo(px + ISO_HW + ew, py);
  c.lineTo(px, py + ISO_HH + eh);
  c.lineTo(px - ISO_HW - ew, py);
  c.closePath();
}

/**
 * Weicher Saum an einer Rautenkante. dx/dy geben die Richtung des Nachbarn an
 * (+1 rechts = Südost, -1 links = Nordwest, +1 unten = Südwest, -1 oben = Nordost).
 */
function isoEdgeShade(c, px, py, dx, dy, color, alpha) {
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = color;
  c.beginPath();
  if (dx === 1) {
    c.moveTo(px, py - ISO_HH); c.lineTo(px + ISO_HW, py); c.lineTo(px, py + ISO_HH);
    c.lineTo(px + ISO_HW * 0.62, py + ISO_HH * 0.38); c.lineTo(px + ISO_HW * 0.62, py - ISO_HH * 0.38);
  } else if (dx === -1) {
    c.moveTo(px, py - ISO_HH); c.lineTo(px - ISO_HW, py); c.lineTo(px, py + ISO_HH);
    c.lineTo(px - ISO_HW * 0.62, py + ISO_HH * 0.38); c.lineTo(px - ISO_HW * 0.62, py - ISO_HH * 0.38);
  } else if (dy === 1) {
    c.moveTo(px - ISO_HW, py); c.lineTo(px, py + ISO_HH); c.lineTo(px + ISO_HW, py);
    c.lineTo(px + ISO_HW * 0.62, py + ISO_HH * 0.38); c.lineTo(px - ISO_HW * 0.62, py + ISO_HH * 0.38);
  } else {
    c.moveTo(px - ISO_HW, py); c.lineTo(px, py - ISO_HH); c.lineTo(px + ISO_HW, py);
    c.lineTo(px + ISO_HW * 0.62, py - ISO_HH * 0.38); c.lineTo(px - ISO_HW * 0.62, py - ISO_HH * 0.38);
  }
  c.closePath();
  c.fill();
  c.restore();
}

/** Gischt an der Wasserkante: kleine Bögen entlang der Rautenkante. */
function isoShoreFoam(c, px, py, dx, dy, tx, ty) {
  const r = mulberry((tx * 92837111) ^ (ty * 689287499));
  c.save();
  c.strokeStyle = 'rgba(214, 240, 246, .42)';
  c.lineWidth = Math.max(1.2, TILE * 0.028);
  c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const t = 0.16 + i * 0.22 + r() * 0.06;
    let ax, ay, bx2, by2;
    if (dx === 1) { ax = px + ISO_HW * (1 - t * 2) * 0.5 + ISO_HW * 0.5; ay = py; bx2 = ax; by2 = ay; }
    if (dx === 1) {
      ax = px + ISO_HW * (1 - 2 * t); ay = py - ISO_HH * (1 - Math.abs(1 - 2 * t));
      bx2 = ax + ISO_HW * 0.1; by2 = ay + ISO_HH * 0.06;
    } else if (dx === -1) {
      ax = px - ISO_HW * (1 - 2 * t); ay = py - ISO_HH * (1 - Math.abs(1 - 2 * t));
      bx2 = ax - ISO_HW * 0.1; by2 = ay + ISO_HH * 0.06;
    } else if (dy === 1) {
      ax = px - ISO_HW * (1 - 2 * t); ay = py + ISO_HH * (1 - Math.abs(1 - 2 * t));
      bx2 = ax + ISO_HW * 0.1; by2 = ay + ISO_HH * 0.02;
    } else {
      ax = px + ISO_HW * (1 - 2 * t); ay = py - ISO_HH * (1 - Math.abs(1 - 2 * t));
      bx2 = ax - ISO_HW * 0.1; by2 = ay - ISO_HH * 0.02;
    }
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx2, by2);
    c.stroke();
  }
  c.restore();
}

/** Streudetails auf einer Raute: nur innerhalb der vier Kanten. */
function drawIsoScatter(c, px, py, tile, tx, ty, ts) {
  const table = tile === 1 ? SCATTER.dirt : SCATTER.grass;
  const r = mulberry(((tx * 73856093) ^ (ty * 19349663) ^ (tile * 2654435761)) >>> 0);
  const roll = r();
  let acc = 0;
  for (const entry of table) {
    acc += entry.p;
    if (roll < acc) {
      // Punkt in der Raute: u,v in [0,1] bilden die Fläche ab.
      const u = r(), v = r();
      const sx = px + (u - v) * ISO_HW * 0.72;
      const sy = py + (u + v - 1) * ISO_HH * 0.72;
      c.save();
      c.translate(sx - ts * 0.3, sy - ts * 0.18);
      c.scale(0.6, 0.6);
      drawScenery(c, entry.kind, Math.floor(r() * 97), ts, 1);
      c.restore();
      break;
    }
  }
}

/** Streudetails einer Kachel — Koordinaten relativ zum Block. */
function drawScatterAt(c, lx, ly, tile, ts, tileAt, blocked) {
  const table = tile === 1 ? SCATTER.dirt : SCATTER.grass;
  const r = mulberry(((lx * 73856093) ^ (ly * 19349663) ^ (tile * 2654435761)) >>> 0);
  if (blocked(lx, ly)) return;
  const roll = r();
  let acc = 0;
  for (const entry of table) {
    acc += entry.p;
    if (roll < acc) {
      // Streudetails werden einmal je Art und Variante gerastert und danach
      // nur kopiert. Vorher zeichnete jede Kachel ihre Büsche neu — auf einer
      // 144er-Karte sind das mehrere zehntausend Aufrufe beim Backen.
      const variant = Math.floor(r() * 8);
      const spr = cachedSprite(`scatter:${entry.kind}:${variant}:${Math.round(ts)}`, ts * 0.8, ts * 0.8, (c2, w2) => {
        c2.save();
        c2.translate(w2 * 0.1, w2 * 0.78);
        drawScenery(c2, entry.kind, variant * 13 + 1, ts, 1);
        c2.restore();
      });
      c.drawImage(spr, lx * ts - ts * 0.1, ly * ts - ts * 0.78 + ts * 0.32);
      break;
    }
  }
}

/** Backt die nächsten `n` Blöcke (Zeitbudget wird nicht überschritten). */
function bakeNextBlocks(g, n = 1, budgetMs = 0) {
  const t = ui.terrain;
  if (!t) return true;
  const total = t.count * t.count;
  const deadline = budgetMs ? performance.now() + budgetMs : Infinity;
  let done = 0;
  while (t.cursor < total) {
    if (done >= n || performance.now() > deadline) break;
    const bx = t.cursor % t.count, by = Math.floor(t.cursor / t.count);
    const cv = t.blocks.get(`${bx}:${by}`);
    if (cv) {
      const c = cv.getContext('2d');
      c.clearRect(0, 0, cv.width, cv.height);
      paintBlock(c, bx, by, ui.chunkTs || CHUNK_TS, g);
      t.painted.add(t.cursor);
    }
    t.cursor++;
    done++;
  }
  return t.cursor >= total;
}

/** Farbvariation über die ganze Karte, sobald alle Blöcke stehen. */
function applyTerrainMacro() {
  const t = ui.terrain;
  const g = ui.game;
  if (!t || !ui.macro || !g || t.macroDone) return;
  for (const [key, cv] of t.blocks) {
    const [bx, by] = key.split(':').map(Number);
    const c = cv.getContext('2d');
    c.save();
    // Schwach halten: über Wasser las eine starke Makro-Schicht wie Nebel-
    // wolken auf dem See.
    c.globalAlpha = 0.16;
    // Nur die gemalten Rauten einfärben — 'overlay' würde die transparenten
    // Ecken des Blocks mitfüllen und als große farbige Flächen zeigen.
    c.globalCompositeOperation = 'source-atop';
    // Die Farbvariation liegt als Rechteck über der ganzen Karte; je Block wird
    // der passende Ausschnitt darübergelegt.
    const mx = ((bx * t.bw) / (g.size * TILE * 2)) * ui.macro.width;
    const my = ((by * t.bh) / (g.size * TILE)) * ui.macro.height;
    const mw = (t.bw / (g.size * TILE * 2)) * ui.macro.width;
    const mh = (t.bh / (g.size * TILE)) * ui.macro.height;
    // Der Block ist um BLOCK_PAD größer als sein Ausschnitt. Vorher wurde der
    // Ausschnitt auf die gepolsterte Fläche gestreckt: damit war jeder Block
    // ein paar Prozent anders skaliert, und an den Blockgrenzen standen
    // sichtbare Keile und Kanten in der Landschaft. Jetzt gilt überall
    // derselbe Maßstab, der Rand wird aus dem Makro mitgelesen.
    const sx = mw / t.bw, sy = mh / t.bh;
    c.drawImage(
      ui.macro,
      mx - BLOCK_PAD * sx, my - BLOCK_PAD * sy,
      mw + BLOCK_PAD * 2 * sx, mh + BLOCK_PAD * 2 * sy,
      -BLOCK_PAD, -BLOCK_PAD,
      t.bw + BLOCK_PAD * 2, t.bh + BLOCK_PAD * 2,
    );
    c.restore();
  }
  t.macroDone = true;
}

/** Backt Gelände in der Leerlaufzeit, damit die ersten Bilder flüssig bleiben. */
function scheduleIdleBake() {
  const idle = typeof window !== 'undefined' ? (window.requestIdleCallback || null) : null;
  const run = () => {
    const t = ui.terrain;
    if (!t || t.cursor >= t.count * t.count) {
      if (t) applyTerrainMacro();
      return;
    }
    const finished = bakeNextBlocks(ui.game, 64, 8);
    if (finished) applyTerrainMacro();
    else if (idle) idle(run, { timeout: 240 });
    else setTimeout(run, 24);
  };
  if (idle) idle(run, { timeout: 240 });
  else setTimeout(run, 24);
}

// Felsrand: Kiesel, die in die Nachbarkachel rieseln.
function rockShore(c, g, x, y, ts) {
  const r = mulberry(((x * 2654435761) ^ (y * 40503)) >>> 0);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    if (g.map.tileAt(x + dx, y + dy) === 3 || g.map.tileAt(x + dx, y + dy) === 2) continue;
    for (let i = 0; i < 5; i++) {
      const along = r() * ts;
      const depth = ts * (0.05 + r() * 0.22);
      let px, py;
      if (dx === 1) { px = (x + 1) * ts - depth * 0.5; py = y * ts + along; }
      else if (dx === -1) { px = x * ts + depth * 0.5; py = y * ts + along; }
      else if (dy === 1) { px = x * ts + along; py = (y + 1) * ts - depth * 0.5; }
      else { px = x * ts + along; py = y * ts + depth * 0.5; }
      c.fillStyle = 'rgba(150, 144, 132, .8)';
      c.beginPath();
      c.ellipse(px, py, depth * 0.7, depth * 0.5, r() * 3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(196, 190, 176, .4)';
      c.beginPath();
      c.ellipse(px - depth * 0.2, py - depth * 0.2, depth * 0.32, depth * 0.24, 0, 0, Math.PI * 2);
      c.fill();
    }
  }
}

// Gras wächst über den Felsrand.
function grassOverRock(c, g, x, y, ts) {
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    if (g.map.tileAt(x + dx, y + dy) !== 3) continue;
    const grad = dy === 1
      ? c.createLinearGradient(0, (y + 1) * ts - ts * 0.26, 0, (y + 1) * ts)
      : dy === -1
        ? c.createLinearGradient(0, y * ts, 0, y * ts + ts * 0.26)
        : dx === 1
          ? c.createLinearGradient((x + 1) * ts - ts * 0.26, 0, (x + 1) * ts, 0)
          : c.createLinearGradient(x * ts, 0, x * ts + ts * 0.26, 0);
    grad.addColorStop(0, 'rgba(109, 138, 70, .6)');
    grad.addColorStop(1, 'rgba(109, 138, 70, 0)');
    c.fillStyle = grad;
    if (dy === 1) c.fillRect(x * ts, (y + 1) * ts - ts * 0.26, ts, ts * 0.26);
    else if (dy === -1) c.fillRect(x * ts, y * ts, ts, ts * 0.26);
    else if (dx === 1) c.fillRect((x + 1) * ts - ts * 0.26, y * ts, ts * 0.26, ts);
    else c.fillRect(x * ts, y * ts, ts * 0.26, ts);
  }
}

// Farbe eines Terrains in die Nachbarkachel auslaufen lassen.
function bleedEdge(c, g, x, y, ts, color, alpha) {
  const rnd = seeded(x * 7919 + y * 104729);
  const self = g.map.tileAt(x, y);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const n = g.map.tileAt(x + dx, y + dy);
    if (n === self) continue;
    // Erde fräst in Gras, Gras kann nur in Erde laufen.
    if (self === 0 && n !== 1) continue;
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = color;
    for (let i = 0; i < 11; i++) {
      const along = rnd() * ts;
      const depth = ts * (0.05 + rnd() * rnd() * 0.5);
      let px, py;
      if (dx === 1) { px = (x + 1) * ts - depth * 0.35; py = y * ts + along; }
      else if (dx === -1) { px = x * ts + depth * 0.35; py = y * ts + along; }
      else if (dy === 1) { px = x * ts + along; py = (y + 1) * ts - depth * 0.35; }
      else { px = x * ts + along; py = y * ts + depth * 0.35; }
      c.beginPath();
      c.ellipse(px, py, depth, depth * (0.45 + rnd() * 0.6), rnd() * 3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
}

function shoreEdges(c, g, x, y, ts, rnd) {
  const x0 = x * ts, y0 = y * ts;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    if (g.map.tileAt(x + dx, y + dy) === 2) continue;
    c.save();
    // dunkler Saum im Wasser
    const grad = dx === 1
      ? c.createLinearGradient(x0 + ts, y0, x0 + ts * 0.72, y0)
      : dx === -1
        ? c.createLinearGradient(x0, y0, x0 + ts * 0.28, y0)
        : dy === 1
          ? c.createLinearGradient(x0, y0 + ts, x0, y0 + ts * 0.72)
          : c.createLinearGradient(x0, y0, x0, y0 + ts * 0.28);
    grad.addColorStop(0, 'rgba(18, 46, 60, .5)');
    grad.addColorStop(1, 'rgba(18, 46, 60, 0)');
    c.fillStyle = grad;
    if (dx === 1) c.fillRect(x0 + ts * 0.66, y0, ts * 0.34, ts);
    else if (dx === -1) c.fillRect(x0, y0, ts * 0.34, ts);
    else if (dy === 1) c.fillRect(x0, y0 + ts * 0.66, ts, ts * 0.34);
    else c.fillRect(x0, y0, ts, ts * 0.34);
    // Gischt
    c.strokeStyle = 'rgba(214, 240, 246, .38)';
    c.lineWidth = Math.max(1.4, ts * 0.03);
    c.lineCap = 'round';
    c.beginPath();
    const wob = () => (rnd ? (rnd() - 0.5) * 10 : 0);
    if (dx === 1) { c.moveTo(x0 + ts - 3, y0 + 6 + wob()); c.lineTo(x0 + ts - 3, y0 + ts - 6 + wob()); }
    else if (dx === -1) { c.moveTo(x0 + 3, y0 + 6 + wob()); c.lineTo(x0 + 3, y0 + ts - 6 + wob()); }
    else if (dy === 1) { c.moveTo(x0 + 6 + wob(), y0 + ts - 3); c.lineTo(x0 + ts - 6 + wob(), y0 + ts - 3); }
    else { c.moveTo(x0 + 6 + wob(), y0 + 3); c.lineTo(x0 + ts - 6 + wob(), y0 + 3); }
    c.stroke();
    c.restore();
  }
}

function rockEdges(c, g, x, y, ts, rnd) {
  const x0 = x * ts, y0 = y * ts;
  // Fußschatten an der Süd- und Ostkante
  for (const [dx, dy] of [[0, 1], [1, 0]]) {
    if (g.map.tileAt(x + dx, y + dy) === 3) continue;
    const grad = dy === 1
      ? c.createLinearGradient(x0, y0 + ts * 0.72, x0, y0 + ts)
      : c.createLinearGradient(x0 + ts * 0.72, y0, x0 + ts, y0);
    grad.addColorStop(0, 'rgba(24, 26, 20, 0)');
    grad.addColorStop(1, 'rgba(24, 26, 20, .34)');
    c.fillStyle = grad;
    if (dy === 1) c.fillRect(x0, y0 + ts * 0.7, ts, ts * 0.3);
    else c.fillRect(x0 + ts * 0.7, y0, ts * 0.3, ts);
  }
}


/**
 * Nächstes Rohstoffvorkommen unter dem Zeiger. Der Radius ist großzügig,
 * weil Bäume und Steine über ihre Kachel hinausragen.
 */
function nearestNode(g, tx, ty) {
  if (!g || !g.map || !g.map.resources) return null;
  let best = null, bestD = 1.5 * 1.5;
  for (const r of g.map.resources) {
    if (r.amount <= 0 || r.amount >= r.max) continue;      // nur angeknabberte zeigen
    const dx = r.x - tx, dy = r.y - ty;
    const d = dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = r; }
  }
  return best;
}

/** Kleine Anzeige am Vorkommen: Restmenge als Balken mit Zahl. */
function drawNodeBadge(node, ts, now) {
  const def = NODE_TYPES[node.kind];
  const ratio = Math.max(0, Math.min(1, node.amount / node.max));
  const k = Math.max(0.7, Math.min(1.5, ui.camera.zoom));
  const np = worldToScreen(node.x, node.y);
  const x = np.x;
  // Bäume ragen weit über ihre Kachel hinaus: die Anzeige sitzt über der Krone.
  const lift = node.kind === 'tree' ? 1.14 : node.kind === 'berry' ? 0.74 : 0.66;
  const top = np.y - ts * lift * ui.camera.zoom;
  const w = 46 * k, h = 5.5 * k;
  const label = `${Math.ceil(node.amount)}`;
  ctx.save();
  ctx.globalAlpha = 0.92;
  // Schattenplatte
  ctx.fillStyle = 'rgba(10, 14, 9, .62)';
  roundRectPx(ctx, x - w / 2 - 2 * k, top - 2 * k, w + 4 * k, h + 4 * k, 3 * k);
  ctx.fill();
  // Restbalken
  const col = def.resource === 'wood' ? '#8fc46a' : def.resource === 'food' ? '#e0838f'
    : def.resource === 'gold' ? '#f0c14a' : '#c8ccd2';
  ctx.fillStyle = col;
  roundRectPx(ctx, x - w / 2, top, Math.max(1.5 * k, w * ratio), h, 2.5 * k);
  ctx.fill();
  // Zahl darunter
  ctx.font = `${Math.round(9.5 * k)}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(244, 238, 220, .92)';
  ctx.fillText(label, x, top + h + 11 * k);
  ctx.restore();
}

/** Was ein Dorfbewohner trägt: kleines Bündel am Rücken, farbig nach Rohstoff. */
function drawCarried(u, k) {
  const kind = u.carryType;
  if (!kind) return;
  const scale = Math.min(1, 0.35 + u.carrying / 12);
  const s = 6.4 * k * scale;
  const palette = {
    wood: ['#a97c46', '#7d5730'],
    food: ['#c4566a', '#8e3846'],
    gold: ['#f0c14a', '#b4871f'],
    stone: ['#b9bcc0', '#7f8489'],
  }[kind] || ['#b9a07a', '#8a7452'];
  ctx.save();
  // über der Schulter, entgegen der Blickrichtung
  const flip = (u.facing === -1) ? -1 : 1;
  ctx.translate(-11 * flip * k, -26 * k);
  ctx.rotate(-0.14 * flip);
  const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
  g.addColorStop(0, palette[0]);
  g.addColorStop(1, palette[1]);
  ctx.fillStyle = g;
  ctx.strokeStyle = 'rgba(18, 14, 8, .55)';
  ctx.lineWidth = 1.2 * k;
  if (kind === 'wood') {
    // Holzbündel: zwei Stämme
    for (const dy of [-1.6 * k, 1.6 * k]) {
      roundRectPx(ctx, -s * 0.55, -s * 0.22 + dy, s * 1.1, s * 0.34, s * 0.16);
      ctx.fill();
      ctx.stroke();
    }
  } else if (kind === 'stone') {
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.5, s * 0.42, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'gold') {
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.46, s * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 250, 220, .55)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.12, -s * 0.14, s * 0.16, s * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Korb mit Beeren
    ctx.beginPath();
    ctx.moveTo(-s * 0.46, -s * 0.1);
    ctx.lineTo(s * 0.46, -s * 0.1);
    ctx.lineTo(s * 0.32, s * 0.4);
    ctx.lineTo(-s * 0.32, s * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette[1];
    for (const dx of [-0.2, 0.05, 0.25]) {
      ctx.beginPath();
      ctx.arc(dx * s, -s * 0.16, s * 0.11, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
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
  // Rütteln bei Einschlägen: nur die Welt wackelt, die Oberfläche steht still.
  let shX = 0, shY = 0;
  if (ui.shake > 0.001) {
    const k = Math.min(1, ui.shake);
    shX = Math.sin(now * 0.062) * 9 * k;
    shY = Math.cos(now * 0.079) * 6 * k;
  }
  // Die Welt wird in Bildschirmpunkten gezeichnet: Gelände als fertige Blöcke,
  // alles Stehende (Bäume, Figuren, Gebäude) aufrecht an seiner Iso-Position.
  // Ein perspektivischer Canvas-Transform würde die Figuren mitscheren.
  const toIsoX = (wx, wy) => (wx - wy) * ISO_HW;
  const toIsoY = (wx, wy) => (wx + wy) * ISO_HH;
  const camIX = (camera.x - camera.y) * ISO_HW;
  const camIY = (camera.x + camera.y) * ISO_HH;
  const sx = (u) => (u - camIX) * z + w / 2 + shX;
  const sy = (v) => (v - camIY) * z + h / 2 + shY;

  // Sichtbarer Bereich in Kachelkoordinaten (die Raute deckt ein Rechteck ab)
  const vb = viewBounds(w, h);
  const viewX0 = vb.x0 - 2, viewY0 = vb.y0 - 2;
  const viewX1 = vb.x1 + 2, viewY1 = vb.y1 + 2;

  // Außerhalb der Karte liegt kein Land: dort steht ein dunkler Waldsaum,
  // damit der Rand nicht als schwarzes Loch wirkt, wenn man ans Ende scrollt.
  ctx.fillStyle = '#1b2417';
  ctx.fillRect(0, 0, w, h);

  // Gelände: fertige Blöcke, in Bildschirmpunkten platziert.
  if (ui.terrain) {
    const t = ui.terrain;
    const bw = t.bw, bh = t.bh;
    // Sichtbare Blöcke bestimmen (Blockdeckung in Iso-Bildpunkten).
    const firstX = Math.max(0, Math.floor((vb.x0) / BLOCK_TS));
    const lastX = Math.min(t.count - 1, Math.ceil((vb.x1) / BLOCK_TS));
    const firstY = Math.max(0, Math.floor((vb.y0) / BLOCK_TS));
    const lastY = Math.min(t.count - 1, Math.ceil((vb.y1) / BLOCK_TS));
    let bakedOne = false;
    for (let by = firstY; by <= lastY; by++) {
      for (let bx = firstX; bx <= lastX; bx++) {
        const idx = by * t.count + bx;
        if (!t.painted.has(idx) && !bakedOne) {
          const cv = t.blocks.get(`${bx}:${by}`);
          if (cv) {
            paintBlock(cv.getContext('2d'), bx, by, ui.chunkTs || CHUNK_TS, g);
            t.painted.add(idx);
            bakedOne = true;
          }
        }
      }
    }
    for (let by = firstY; by <= lastY; by++) {
      for (let bx = firstX; bx <= lastX; bx++) {
        if (!t.painted.has(by * t.count + bx)) continue;
        const cv = t.blocks.get(`${bx}:${by}`);
        if (!cv) continue;
        const tx0 = bx * BLOCK_TS, ty0 = by * BLOCK_TS;
        // Blockpixel (0,0) liegt bei diesem Iso-Punkt (siehe paintBlock:
        // obere Blockecke minus halbe Kachel Rand).
        const u0 = (tx0 - ty0) * ISO_HW - BLOCK_TS * ISO_HW - BLOCK_PAD;
        const v0 = (tx0 + ty0) * ISO_HH - BLOCK_PAD;
        ctx.drawImage(cv, sx(u0), sy(v0), cv.width * z, cv.height * z);
      }
    }
  }

  // Wolkenschatten: langsam ziehende, sehr weiche Flecken. Sie geben der
  // Karte Tiefe und Bewegung, ohne die Lesbarkeit zu stören.
  if (settings.cloudShadows && settings.effects !== 'minimal') {
    drawCloudShadows(now, viewX0, viewY0, viewX1, viewY1, ts);
  }

  // Rohstoffvorkommen: jede Variante wird einmal gerastert und dann nur noch
  // kopiert. Vorher wurde jeder Baum pro Bild komplett neu gezeichnet.
  const nodeSpan = ts * 2.1;
  for (const node of g.map.resources) {
    if (node.amount <= 0) continue;
    if (node.x < viewX0 - 1 || node.x > viewX1 + 1 || node.y < viewY0 - 1 || node.y > viewY1 + 1) continue;
    // Baum-/Buschgröße skaliert mit dem Vorrat — in Stufen, damit der Cache
    // nicht für jeden angeknabberten Baum eine neue Rasterung braucht.
    const ratio = Math.max(0.6, node.amount / node.max);
    const step = Math.round(ratio * 8) / 8;
    const spr = cachedSprite(`node:${node.kind}:${node.variant % 6}:${step}`, nodeSpan, nodeSpan,
      (c, w) => {
        const s2 = w;
        c.save();
        c.translate(s2 / 2, s2 / 2 + s2 * 0.12);
        const grow = node.kind === 'tree' ? 1.24 : 1.1;
        // Bäume stehen schmaler und eine Spur gedrungener da; seit die Karte
        // flacher liegt, weniger stark als vorher.
        c.scale(step * grow * 0.9, step * grow * 0.98);
        c.translate(-ts / 2, -ts / 2);
        // Umriss wie bei den Einheiten: der Baum wird versetzt nachgezeichnet
        // und auf Silhouette eingefärbt, dann kommt die Farbfassung darüber.
        const base = cachedSprite(`nodebase:${node.kind}:${node.variant % 6}`, ts * 1.25, ts * 1.25,
          (c2, w2) => {
            c2.translate(w2 * 0.125, w2 * 0.125);
            drawResourceNode(c2, node, ts);
          });
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + 0.5;
          const off = ts * 0.028;
          c.save();
          c.translate(Math.cos(a) * off, Math.sin(a) * off);
          c.drawImage(base, 0, 0);
          c.globalCompositeOperation = 'source-atop';
          c.fillStyle = 'rgba(20, 26, 14, .85)';
          c.fillRect(-ts, -ts, ts * 4, ts * 4);
          c.restore();
        }
        c.drawImage(base, 0, 0);
        c.restore();
      });
    const nsx = sx(toIsoX(node.x, node.y)) - (nodeSpan / 2) * z;
    const nsy = sy(toIsoY(node.x, node.y)) - (nodeSpan * 0.9) * z;
    ctx.drawImage(spr, nsx, nsy, nodeSpan * z, nodeSpan * z);
  }

  // Vorkommen-Anzeige: unter dem Zeiger steht klein, wie viel in einem
  // angeknabberten Baum, Busch oder Steinbruch noch steckt — über dem Motiv,
  // damit die Grafik nichts verdeckt.
  if (ui.hoverTile && !ui.placing) {
    const near = nearestNode(g, ui.hoverTile.x, ui.hoverTile.y);
    if (near) drawNodeBadge(near, ts, now);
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
    else drawUnitIcon(item.obj, item.y);
  }
  drawOrders(g, ts);

  // Projektile
  for (const p of g.projectiles) {
    const pp = worldToScreen(p.x, p.y);
    ctx.save();
    ctx.translate(pp.x, pp.y);
    ctx.scale(z, z);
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

  // Effekte (bei „Sparsam“ nur jedes zweite, bei „Minimal“ keine)
  const effectStep = settings.effects === 'minimal' ? 0 : settings.effects === 'light' ? 2 : 1;
  for (let ei = 0; ei < g.effects.length; ei++) {
    if (effectStep === 0) break;
    if (effectStep > 1 && ei % effectStep) continue;
    const e = g.effects[ei];
    const t = 1 - e.t / e.life;
    const ep = worldToScreen(e.x, e.y);
    ctx.save();
    ctx.translate(ep.x, ep.y);
    ctx.scale(z, z);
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
    } else if (e.type === 'damage') {
      // Trefferzahl steigt auf und verblasst. Zahlen sind billiger als Sprites
      // und sagen mehr: man sieht, wie viel ein Schlag wirklich tut.
      // Konstante Bildschirmgröße: der Weltmaßstab wird durch z geteilt,
      // sonst wächst die Zahl beim Hineinzoomen ins Riesige.
      const size = Math.round(Math.min(26, Math.max(10, 15 / z)));
      ctx.globalAlpha = Math.min(1, (1 - t) * 1.7);
      ctx.font = `700 ${size}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const dy = -96 - t * 24;
      const text = `−${Math.round(e.amount)}`;
      // Dunkle Plakette statt Kontur: bleibt auch über hellem Gras lesbar.
      const tw = ctx.measureText(text).width;
      ctx.fillStyle = 'rgba(12, 10, 7, .62)';
      roundRectPx(ctx, -tw / 2 - 3.5, dy - size * 0.58, tw + 7, size * 1.16, size * 0.3);
      ctx.fill();
      ctx.fillStyle = e.player === 0 ? '#ffcdbe' : '#ffe9a4';
      ctx.fillText(text, 0, dy + 0.5);
    } else if (e.type === 'order') {
      // Befehl bestätigt: ein flacher Ring, der nach außen läuft.
      ctx.globalAlpha = (1 - t) * 0.85;
      ctx.strokeStyle = e.color || '#c8ff9e';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 6 + t * 22, (6 + t * 22) * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Bauplatz-Markierung
  if (ui.placing && ui.placing.type && ui.hoverTile) {
    const def = BUILDINGS[ui.placing.type];
    const tx = Math.round(ui.hoverTile.x - (def.w - 1) / 2);
    const ty = Math.round(ui.hoverTile.y - (def.h - 1) / 2);
    const valid = g.buildingTileFree(tx, ty, def.w, def.h) && g.canReachBlueprint(0, tx, ty, def);
    const bp = worldToScreen(tx + def.w / 2, ty + def.h / 2);
    ctx.save();
    ctx.translate(bp.x, bp.y);
    ctx.scale(z * (def.w + def.h) / 2 / 1.4, z * (def.w + def.h) / 2 / 1.4);
    drawBlueprint(ctx, ui.placing.type, g.players[0].color, valid);
    ctx.restore();
  }

  // Auswahl-Rahmen: ein Rechteck auf dem Bildschirm, genau wie gezogen.
  if (ui.dragRect) {
    const r = ui.dragRect;
    const x = Math.min(r.x0, r.x1), y = Math.min(r.y0, r.y1);
    const w = Math.abs(r.x1 - r.x0), h = Math.abs(r.y1 - r.y0);
    ctx.save();
    ctx.fillStyle = 'rgba(190, 240, 160, .14)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(196, 245, 168, .92)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(x + 0.5, y + 0.5, w, h);
    ctx.setLineDash([]);
    // Ecken betonen
    ctx.strokeStyle = 'rgba(232, 255, 210, .95)';
    ctx.lineWidth = 2;
    const k = Math.min(14, w * 0.3, h * 0.3);
    for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * k, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * k);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Sammelpunkt-Fahne
  for (const b of g.buildings) {
    if (!b.rally) continue;
    if (b.x < viewX0 - 4 || b.x > viewX1 + 4 || b.y < viewY0 - 4 || b.y > viewY1 + 4) continue;
    const rp = worldToScreen(b.rally.x, b.rally.y);
    const bpz = worldToScreen(b.x, b.y);
    const x = rp.x, y = rp.y;
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(bpz.x, bpz.y);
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
    const pg = worldToScreen(p.x, p.y);
    ctx.save();
    ctx.translate(pg.x, pg.y);
    ctx.scale(z, z);
    ctx.strokeStyle = p.color;
    ctx.globalAlpha = 1 - t;
    ctx.lineWidth = 2.5 / z;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8 + t * 26, (8 + t * 26) * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // Kleintiere: ein paar Schmetterlinge über der Wiese und Vögel am Himmel.
  if (settings.critters && settings.effects === 'full') drawCritters(now, viewX0, viewY0, viewX1, viewY1, ts);

  // Lichtstimmung je Tageszeit (vor allen Bedienelementen)
  if (settings.dayNight && settings.effects !== 'minimal') drawDayLight(w, h);

  // Auswahlringe in Bildschirmkoordinaten (gleichmäßig dick)
  ctx.save();
  for (const unit of ui.selection) {
    if (unit.kind !== 'unit') continue;
    const p = worldToScreen(unit.x, unit.y);
    if (p.x < -60 || p.y < -60 || p.x > w + 60 || p.y > h + 60) continue;
    const r = Math.max(9, 0.26 * TILE * z);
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
    // Feld als Raute nachzeichnen: so sieht man, welche Kacheln gemeint sind.
    const c0 = worldToScreen(sb.tx, sb.ty), c1 = worldToScreen(sb.tx + sb.w, sb.ty);
    const c2 = worldToScreen(sb.tx + sb.w, sb.ty + sb.h), c3 = worldToScreen(sb.tx, sb.ty + sb.h);
    ctx.strokeStyle = '#c8ff9e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(c0.x, c0.y); ctx.lineTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y);
    ctx.closePath();
    ctx.stroke();
    if (!sb.built) {
      const ratio = sb.progress;
      ctx.fillStyle = 'rgba(0,0,0,.6)';
      ctx.fillRect(p.x - 40, p.y - Math.max(30, 70 * z), 80, 8);
      ctx.fillStyle = '#f0c14a';
      ctx.fillRect(p.x - 40, p.y - Math.max(30, 70 * z), 80 * ratio, 8);
    }
  }
  ctx.restore();

  // Einschlag-Blitz über der Welt, unter den Bedienelementen. Eine Vignette
  // gibt es nicht mehr: die Originale hatten keine dunklen Ecken.
  if (ui.flash > 0.01) {
    // Kein flächiger Weißschleier: der Blitz sitzt als warmer Schein am Rand
    // und lässt die Mitte lesbar.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.34, ui.flash * 1.25);
    const tint = ui.flashColor || '#ffd28a';
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.82, tint);
    g.addColorStop(1, tint);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  drawMinimap();
}



/** Kurz rütteln und aufblitzen — bei Angriffen und Verlusten. */
function impact(strength = 0.6, color = '#ffd28a') {
  if (settings.effects === 'minimal') return;
  ui.shake = Math.max(ui.shake || 0, Math.min(1, strength));
  ui.flash = Math.max(ui.flash || 0, Math.min(0.20, strength * 0.24));
  ui.flashColor = color;
}


// ---------------------------------------------------------------- Licht
// Sehr weiche Farbflächen: morgens kühl, mittags klar, abends warm, nachts
// tiefblau. Kein Bild, nur Verläufe.
const LIGHT_KEYS = [
  { at: 0.0, sky: '#7e98be', a: 0.30, warm: 0.0 },
  { at: 0.14, sky: '#a9b7c6', a: 0.20, warm: 0.08 },
  { at: 0.30, sky: '#fff1cf', a: 0.10, warm: 0.12 },
  { at: 0.50, sky: '#fffdf2', a: 0.05, warm: 0.03 },
  { at: 0.72, sky: '#ffb877', a: 0.16, warm: 0.22 },
  { at: 0.86, sky: '#bf8a80', a: 0.24, warm: 0.14 },
  { at: 1.0, sky: '#7e98be', a: 0.30, warm: 0.0 },
];

const hexRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// Das Licht wird einmal je Farbstufe in eine kleine Zwischenfläche gezeichnet
// und dann nur noch kopiert. Zwei Vollbild-Verläufe pro Frame wären auf
// schwachen Geräten zu teuer.
let lightCache = { key: '', canvas: null };

function drawDayLight(w, h) {
  const t = dayTime(ui.game ? ui.game.time : 0);
  const step = Math.round(t * 180);            // 180 Stufen pro Tag
  const key = `${step}:${Math.round(w)}x${Math.round(h)}`;
  if (lightCache.key !== key || !lightCache.canvas) {
    const tt = step / 180;
    let a = LIGHT_KEYS[0], b = LIGHT_KEYS[LIGHT_KEYS.length - 1];
    for (let i = 0; i < LIGHT_KEYS.length - 1; i++) {
      if (tt >= LIGHT_KEYS[i].at && tt <= LIGHT_KEYS[i + 1].at) { a = LIGHT_KEYS[i]; b = LIGHT_KEYS[i + 1]; break; }
    }
    const k = (tt - a.at) / Math.max(0.0001, b.at - a.at);
    const ca = hexRgb(a.sky), cb = hexRgb(b.sky);
    const rgb = ca.map((v, i) => Math.round(v + (cb[i] - v) * k));
    const alpha = a.a + (b.a - a.a) * k;
    const warm = a.warm + (b.warm - a.warm) * k;
    const k2 = Math.max(1, Math.min(2, w / 900));
    const cv = makeCanvas(Math.round(w / k2), Math.round(h / k2));
    const c = cv.getContext('2d');
    const gw = cv.width, gh = cv.height;
    const grad = c.createLinearGradient(0, 0, 0, gh);
    grad.addColorStop(0, `rgba(${rgb.join(',')}, ${(alpha * 0.9).toFixed(3)})`);
    grad.addColorStop(0.62, `rgba(${rgb.join(',')}, ${(alpha * 0.55).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${rgb.join(',')}, ${(alpha * 0.75).toFixed(3)})`);
    c.fillStyle = grad;
    c.fillRect(0, 0, gw, gh);
    if (warm > 0.02) {
      c.globalCompositeOperation = 'overlay';
      const warmGrad = c.createRadialGradient(gw * 0.3, gh * 0.18, 0, gw * 0.3, gh * 0.18, Math.max(gw, gh) * 0.85);
      warmGrad.addColorStop(0, `rgba(255, 186, 108, ${warm.toFixed(3)})`);
      warmGrad.addColorStop(1, 'rgba(255, 150, 90, 0)');
      c.fillStyle = warmGrad;
      c.fillRect(0, 0, gw, gh);
    }
    lightCache = { key, canvas: cv };
  }
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lightCache.canvas, 0, 0, w, h);
  ctx.restore();
}

// Kleintiere: Schmetterlinge flattern über die Wiese, Vögel ziehen am Himmel.
// Alles rein gezeichnet, nichts geladen. Die Position folgt der Zeit, damit es
// ohne Zustand auskommt.
function drawCritters(now, x0, y0, x1, y1, ts) {
  const t = now / 1000;
  const spanX = x1 - x0, spanY = y1 - y0;
  if (spanX <= 0 || spanY <= 0) return;
  ctx.save();
  // Schmetterlinge
  for (let i = 0; i < 7; i++) {
    const seed = i * 1.7;
    const cx = x0 + ((seed * 3.1 + Math.sin(t * 0.31 + seed) * 1.6 + t * 0.22) % spanX + spanX) % spanX;
    const cy = y0 + ((seed * 5.7 + Math.cos(t * 0.27 + seed) * 1.2) % spanY + spanY) % spanY;
    const b = Math.sin(t * 7 + i) * 0.5 + 0.5;
    const wx = cx * ts, wy = cy * ts;
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = i % 2 ? '#f4e6a4' : '#cfe6f2';
    ctx.beginPath();
    ctx.ellipse(wx - 2.2, wy - b * 1.8, 2.4, 1.3 + b * 1.4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(wx + 2.2, wy - b * 1.8, 2.4, 1.3 + b * 1.4, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Vögel: kleine V-Häkchen, die langsam nach Osten ziehen
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = '#1c2a24';
  ctx.lineWidth = 1.6 / Math.max(0.5, ui.camera.zoom);
  for (let i = 0; i < 4; i++) {
    const prog = ((t * (0.08 + i * 0.012) + i * 0.27) % 1);
    const vx = (x0 + spanX * prog) * ts;
    const vy = (y0 + spanY * (0.12 + i * 0.06) + Math.sin(t * 0.6 + i) * 0.4) * ts;
    const flap = Math.sin(t * 6 + i * 2) * 3;
    ctx.beginPath();
    ctx.moveTo(vx - 7, vy + flap);
    ctx.lineTo(vx, vy - 3);
    ctx.lineTo(vx + 7, vy + flap);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCloudShadows(now, x0, y0, x1, y1, ts) {
  const t = now / 1000;
  // Vier kleinere Wolken statt drei riesiger. Eine einzelne Wolke mit 9–12
  // Kacheln Radius deckte ein Drittel des Bildes ab; ihre gerade Kante las sich
  // wie eine schiefe Fläche über der ganzen Karte — genau der Eindruck, der
  // das Bild „schief" wirken ließ.
  const blobs = [
    { x: 0.18, y: 0.24, r: 4.4, speed: 0.04, seed: 1 },
    { x: 0.58, y: 0.42, r: 5.2, speed: 0.03, seed: 2 },
    { x: 0.34, y: 0.72, r: 3.8, speed: 0.05, seed: 3 },
    { x: 0.78, y: 0.14, r: 4.0, speed: 0.035, seed: 4 },
  ];
  ctx.save();
  for (const b of blobs) {
    const size = ts * b.r;
    const span = (x1 - x0) + size * 2;
    const cx = x0 + ((b.x * span + t * b.speed * ts * 10) % span) - size;
    const cy = y0 + b.y * ((y1 - y0) + size * 2) - size;
    // Wolkenumriss aus vielen kleinen Bögen: dadurch franst die Kante aus und
    // steht nicht mehr als gerade Linie im Gras. Der Schatten bleibt eine
    // Fläche in einer Tonstufe (kein weicher Verlauf) — nur eben nicht mehr
    // ein Vieleck mit zwölf Ecken.
    const edge = 22;
    const pts = [];
    for (let i = 0; i < edge; i++) {
      const a = (i / edge) * Math.PI * 2;
      const lump = 0.86 + Math.sin(i * 2.7 + b.seed) * 0.06 + Math.sin(i * 5.1 + b.seed * 3) * 0.04;
      pts.push([Math.cos(a) * size * lump, Math.sin(a) * size * 0.55 * lump]);
    }
    ctx.fillStyle = 'rgba(18, 30, 16, .05)';
    ctx.beginPath();
    pts.forEach(([px, py], i) => {
      const q = pts[(i + 1) % pts.length];
      const mx = (px + q[0]) / 2, my = (py + q[1]) / 2;
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.quadraticCurveTo(px, py, mx, my);
    });
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawResourceNode(c, node, ts) {
  // Aufruf mit bereits gesetzter Skalierung/Position; drawResource erwartet 0..ts
  drawResource(c, node.kind, node.variant, ts);
}

// Größe der Gebäudegrafik relativ zum Baufeld.
const BUILDING_SCALE = 0.96;
// Nennbreite der Gebäudegrafik in Sprite-Einheiten (Basis 64 = 1 Kachel).
const ART_WIDTH = {
  townCenter: 108, house: 74, farm: 88, lumberCamp: 64, miningCamp: 64,
  barracks: 92, stable: 92, blacksmith: 68, tower: 40, siegeWorkshop: 92, wonder: 148,
};

function drawBuildingIcon(b) {
  const def = BUILDINGS[b.type];
  const color = ui.game.players[b.player].color;
  const time = performance.now() / 1000;
  const z = ui.camera.zoom;
  // Das Gebäude füllt sein Baufeld in der Raute: Breite und Tiefe ergeben sich
  // aus den Feldmaßen, nicht aus einer festen Grafikbreite.
  const spanX = ((def.w + def.h) / 2) * ISO_HW * 0.78;
  const spanY = ((def.w + def.h) / 2) * ISO_HH * 0.78;
  // Höhe aus dem Spiel: höhere Gebäude brauchen mehr Platz nach oben.
  // Wand + Dach: das höchste Verhältnis ist der Turm mit 2,6 × Feldtiefe.
  const ratio = { townCenter: 2.9, wonder: 3.6, tower: 3.1, house: 2.3, farm: 1.9,
    barracks: 2.3, stable: 2.0, blacksmith: 2.1, lumberCamp: 2.0, miningCamp: 1.9, siegeWorkshop: 2.2 };
  const bodyH = spanY * (ratio[b.type] || 2.2);
  // Der Turm steht seitlich versetzt neben dem Hauptbau: etwas Rand links dazu.
  const sw = Math.ceil(spanX * 2.6 + 24), sh = Math.ceil(spanY * 1.2 + bodyH + 60);
  const key = `biso:${b.type}:${b.player}`;
  const spr = cachedSprite(key, sw, sh, (c) => {
    // Erst auf eine eigene Fläche malen: nur so lässt sich eine gleichmäßige
    // dunkle Umrisslinie um den ganzen Bau legen — wie bei den Einheiten und
    // wie in den Originalen. Ohne Umriss verschwimmt ein Gebäude mit dem
    // Boden und wirkt wie eine Illustration statt wie ein Sprite.
    const inner = makeCanvas(sw, sh);
    const ic = inner.getContext('2d');
    ic.translate(sw / 2 + spanX * 0.35, sh - 26);
    drawBuildingIso(ic, b.type, color, 0, { spanX, spanY });
    // Kein weicher Farbverlauf mehr darüber: der war einer der Gründe, warum
    // die Bauten „modern" wirkten. Stattdessen die feste Palette der Originale.
    retroize(ic, sw, sh, { sharpen: 0.45 });
    // Dunkle Fassung der Silhouette als Umrissring.
    const dark = makeCanvas(sw, sh);
    const dc = dark.getContext('2d');
    dc.drawImage(inner, 0, 0);
    dc.globalCompositeOperation = 'source-atop';
    dc.fillStyle = 'rgba(28, 20, 12, .95)';
    dc.fillRect(0, 0, sw, sh);
    const ring = Math.max(1.4, spanX * 0.035);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.drawImage(dark, Math.cos(a) * ring, Math.sin(a) * ring);
    }
    c.drawImage(dark, -ring * 0.35, ring * 0.6);
    c.drawImage(inner, 0, 0);
  });
  const p = worldToScreen(b.tx + b.w / 2, b.ty + b.h / 2);
  ctx.save();
  if (!b.built) ctx.globalAlpha = 0.66;
  ctx.drawImage(spr, p.x - (sw / 2) * z, p.y - (sh - 24) * z, sw * z, sh * z);
  ctx.restore();

  // Feld als Raute: Fortschritt, Leben und Ausbildungsstand sitzen darüber
  const c0 = worldToScreen(b.tx, b.ty), c1 = worldToScreen(b.tx + b.w, b.ty);
  const c2 = worldToScreen(b.tx + b.w, b.ty + b.h), c3 = worldToScreen(b.tx, b.ty + b.h);
  const topY = Math.min(c0.y, c1.y);
  const k = z;
  if (!b.built) {
    // Gerüst: die vier Feldkanten als Pfosten mit Querbalken
    ctx.save();
    ctx.strokeStyle = 'rgba(210, 186, 138, .8)';
    ctx.lineWidth = 2 * k;
    ctx.lineCap = 'round';
    for (const pt of [c0, c1, c2, c3]) {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x, pt.y - 34 * k);
      ctx.stroke();
    }
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = [c0, c1, c2, c3][i], bb = [c1, c2, c3, c0][i];
      ctx.moveTo(a.x, a.y - 26 * k);
      ctx.lineTo(bb.x, bb.y - 26 * k);
    }
    ctx.stroke();
    ctx.restore();
    // Fortschrittsbalken
    const bw = Math.min(120, Math.hypot(c2.x - c0.x, c2.y - c0.y) * 0.6);
    const bx = (c0.x + c2.x) / 2, byy = topY - 52 * k;
    ctx.fillStyle = 'rgba(8, 12, 8, .62)';
    roundRectPx(ctx, bx - bw / 2, byy, bw, 7 * k, 3.5 * k);
    ctx.fill();
    ctx.fillStyle = '#f0c14a';
    roundRectPx(ctx, bx - bw / 2, byy, Math.max(2, bw * b.progress), 7 * k, 3.5 * k);
    ctx.fill();
  } else {
    const bx = (c0.x + c2.x) / 2;
    const bw = Math.min(110, Math.hypot(c2.x - c0.x, c2.y - c0.y) * 0.55);
    if (b.hp < b.maxHp * 0.99) {
      const ratio = b.hp / b.maxHp;
      ctx.fillStyle = 'rgba(8, 12, 8, .62)';
      roundRectPx(ctx, bx - bw / 2, topY - 8 * k, bw, 5 * k, 2.5 * k);
      ctx.fill();
      ctx.fillStyle = ratio > 0.5 ? '#8ce06a' : ratio > 0.25 ? '#f0c14a' : '#e6604f';
      roundRectPx(ctx, bx - bw / 2, topY - 8 * k, Math.max(2, bw * ratio), 5 * k, 2.5 * k);
      ctx.fill();
    }
    if (b.queue.length) {
      const ratio = b.queue[0].progress / b.queue[0].time;
      ctx.fillStyle = 'rgba(8, 12, 8, .62)';
      roundRectPx(ctx, bx - bw / 2, topY - 16 * k, bw, 4 * k, 2 * k);
      ctx.fill();
      ctx.fillStyle = '#7fd1f0';
      roundRectPx(ctx, bx - bw / 2, topY - 16 * k, Math.max(2, bw * ratio), 4 * k, 2 * k);
      ctx.fill();
    }
    if (b.research) {
      const ratio = b.research.progress / b.research.time;
      ctx.fillStyle = 'rgba(8, 12, 8, .62)';
      roundRectPx(ctx, bx - bw / 2, topY - 23 * k, bw, 4 * k, 2 * k);
      ctx.fill();
      ctx.fillStyle = '#c79ef0';
      roundRectPx(ctx, bx - bw / 2, topY - 23 * k, Math.max(2, bw * ratio), 4 * k, 2 * k);
      ctx.fill();
    }
  }
}

function roundRectPx(c, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.arcTo(x + w, y, x + w, y + h, rr);
  c.arcTo(x + w, y + h, x, y + h, rr);
  c.arcTo(x, y + h, x, y, rr);
  c.arcTo(x, y, x + w, y, rr);
  c.closePath();
}

function drawUnitIcon(u, depth) {
  const def = UNITS[u.type];
  const color = ui.game.players[u.player].color;
  const time = performance.now() / 1000 + u.anim;
  const k = TILE / 64;
  // Figuren sind der zweitgrößte Posten nach dem Gelände. Statt jede Einheit
  // in jedem Bild neu aufzubauen, wird eine Handvoll Varianten gerastert:
  // Typ, Spieler, Blickrichtung, Gangphase (8 Stufen) und Tragegut.
  const facing = u.facing === -1 || (typeof u.facing === 'number' && u.facing < -1.6) ? -1 : 1;
  const moving = u.state === 'moving';
  const working = u.state === 'working';
  const attacking = u.state === 'attacking';
  const phase = moving ? Math.round((Math.abs(Math.sin(time * 11)) * 1.6) * 3) : 0;
  const swing = attacking ? Math.round(Math.max(0, Math.sin(time * 13)) * 2) : working ? Math.round(Math.sin(time * 6) * 2) : 0;
  const carryKey = u.carrying > 0.05 ? (u.carryType || 'wood') : '-';
  const unitDef = { ...def, color: u.type === 'villager' ? '#8a6f4e' : color.main };
  // Nur so groß wie nötig: die Figur ist rund 100 Einheiten hoch und 30 breit.
  // Ein quadratisches Sprite in doppelter Kachelgröße kostete ein Vielfaches
  // an Bildpunkten, obwohl die meiste Fläche leer blieb.
  const span = TILE * 1.75;
  const spr = cachedSprite(`unit:${u.type}:${u.player}:${facing}:${moving ? 1 : 0}:${attacking ? 1 : working ? 2 : 0}:${phase}:${swing}:${carryKey}`, span, span,
    (c, w) => {
      const kk = w / 64;               // Sprite-Einheiten → Bildpunkt
      const figure = {
        ...u, facing, carryType: u.carryType, carrying: u.carrying,
        state: moving ? 'moving' : attacking ? 'attacking' : working ? 'working' : 'idle',
      };
      const animTime = phase === 0 ? 0 : phase / 3 * 0.26;
      // Perspektive: die Figur ist schmaler und eine Spur gedrungener, weil
      // die Kamera schräg von oben schaut. Nach dem Abflachen der Karte
      // (ISO_FORESHORTEN) fällt die Stauchung milder aus — sonst wirken die
      // Leute wie gestauchte Zwerge auf einer flachen Wiese.
      const persp = { sx: 0.84, sy: 0.95 };
      c.save();
      c.setTransform(kk, 0, 0, kk, w / 2, w * 0.86);
      if (u.carrying > 0.05) drawCarried({ ...u, facing }, 1);
      // Zeit fest vorgeben: die Variante soll immer gleich aussehen.
      drawUnit(c, figure, unitDef, animTime, 1, persp);
      c.restore();
      // Dunkler Umriss: die Figur wird vierfach versetzt nachgezeichnet und
      // jeweils auf ihre Silhouette eingefärbt (source-atop). Das trennt
      // Einheiten vom Boden — ohne Umriss verschwimmen sie auf der Wiese.
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        c.save();
        c.setTransform(kk, 0, 0, kk, w / 2 + Math.cos(a) * 1.7, w * 0.86 + Math.sin(a) * 1.7);
        drawUnit(c, figure, unitDef, animTime, 1, persp);
        c.globalCompositeOperation = 'source-atop';
        c.fillStyle = 'rgba(24, 18, 12, .9)';
        c.fillRect(-w, -w, w * 3, w * 3);
        c.restore();
      }
      // Figur noch einmal sauber darüber: jetzt liegt der Umriss nur außen.
      c.save();
      c.setTransform(kk, 0, 0, kk, w / 2, w * 0.86);
      if (u.carrying > 0.05) drawCarried({ ...u, facing }, 1);
      drawUnit(c, figure, unitDef, animTime, 1, persp);
      c.restore();
      // Alte Palette: harte Kanten, kräftige Farben, sichtbare Körnung.
      // Das geschieht einmal je Sprite, nicht je Bild — sonst kostet es auf
      // großen Bildschirmen spürbar Bildrate.
      retroPass(c, w, w, { sharpen: 0 });
    });
  const up = worldToScreen(u.x, u.y);
  const uz = ui.camera.zoom;
  ctx.drawImage(spr, up.x - (span / 2) * uz, up.y - span * 0.86 * uz, span * uz, span * uz);
  // Lebensbalken über dem Kopf: die Figur ist rund 77 Einheiten hoch, der
  // Balken sitzt darüber, damit er nichts verdeckt.
  const barY = (u.type === 'ram' ? 62 : u.type === 'horseman' ? 96 : 84) * k * uz;
  if (u.hp < u.maxHp) {
    const ratio = Math.max(0, u.hp / u.maxHp);
    const bw = 34 * k * uz, bh = 5.5 * k * uz;
    ctx.fillStyle = 'rgba(8, 12, 8, .62)';
    roundRectPx(ctx, up.x - bw / 2 - 1, up.y - barY - 1, bw + 2, bh + 2, 3 * k * uz);
    ctx.fill();
    ctx.fillStyle = ratio > 0.5 ? '#8ce06a' : ratio > 0.25 ? '#f0c14a' : '#e6604f';
    roundRectPx(ctx, up.x - bw / 2, up.y - barY, Math.max(2, bw * ratio), bh, 2.5 * k * uz);
    ctx.fill();
    // Glanzkante oben
    ctx.fillStyle = 'rgba(255, 255, 255, .3)';
    roundRectPx(ctx, up.x - bw / 2, up.y - barY, Math.max(2, bw * ratio), bh * 0.45, 2.5 * k * uz);
    ctx.fill();
  }
}

// Wegweiser: dünne Linien zu Zielen der ausgewählten Einheiten.
// Kleine Status-Symbole über Einheiten (bauen, angreifen) – gezeichnet, nicht Emoji.
function drawStatusGlyph(cx, cy, kind, k = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1.05 * k, 1.05 * k);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(20, 16, 10, .55)';
  ctx.lineWidth = 4.4;
  for (let pass = 0; pass < 2; pass++) {
    ctx.globalAlpha = pass === 0 ? 0.55 : 1;
    ctx.strokeStyle = pass === 0 ? 'rgba(20, 16, 10, .55)' : (kind === 'attack' ? '#ffcf9e' : '#ffe8b0');
    ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath();
    if (kind === 'attack') {
      // Ein Schwert senkrecht, Spitze nach oben: auf einen Blick als Waffe zu lesen.
      const blade = pass === 0 ? 'rgba(20, 16, 10, .55)' : '#ffcf9e';
      ctx.strokeStyle = blade;
      ctx.fillStyle = blade;
      // Klinge
      ctx.beginPath();
      ctx.moveTo(0, -10.5);
      ctx.lineTo(1.5, -0.6);
      ctx.lineTo(1.5, 1.8);
      ctx.lineTo(-1.5, 1.8);
      ctx.lineTo(-1.5, -0.6);
      ctx.closePath();
      ctx.fill();
      // Parierstange
      ctx.beginPath();
      ctx.moveTo(-3.2, 1.8);
      ctx.lineTo(3.2, 1.8);
      ctx.stroke();
      // Griff und Knauf
      ctx.beginPath();
      ctx.moveTo(0, 1.8);
      ctx.lineTo(0, 4.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 5.4, 1.1, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.lineWidth = pass === 0 ? 4.4 : 2.4;
      ctx.beginPath();
      ctx.moveTo(0, 6); ctx.lineTo(0, -3);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6, -3); ctx.lineTo(6, -3); ctx.lineTo(5, -8); ctx.lineTo(-5, -8);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawOrders(g, ts) {
  if (ui.selection.length > 4) return;
  const z = ui.camera.zoom;
  ctx.save();
  ctx.lineWidth = 1.6 / Math.max(0.6, z);
  ctx.setLineDash([6 / Math.max(0.6, z), 7 / Math.max(0.6, z)]);
  for (const u of ui.selection) {
    if (!g.units.includes(u) || !u.order) continue;
    const o = u.order;
    let tx = null, ty = null;
    if (o.type === 'gather' || o.type === 'move' || o.type === 'attackMove') { tx = o.x; ty = o.y; }
    if (tx == null) continue;
    const from = worldToScreen(u.x, u.y);
    const to = worldToScreen(tx, ty);
    ctx.strokeStyle = u.player === 0 ? 'rgba(198, 255, 158, .55)' : 'rgba(255, 180, 160, .55)';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y - 4);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(220, 255, 200, .8)';
    ctx.beginPath();
    ctx.ellipse(to.x, to.y, 7 * z, 3.6 * z, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([6 / Math.max(0.6, z), 7 / Math.max(0.6, z)]);
  }
  ctx.restore();
}

// ------------------------------------------------------------------ Startszene
// Unter dem Startmenü liegt eine gezeichnete Kulisse: Siedlung am Fluss,
// Hügel, Wald, Sonnenaufgang. Sie wird einmalig gerendert und leicht
// parallax verschoben, wenn die Maus wandert.
/**
 * Kulisse hinter dem Menü: das gemalte Tal (assets/art/menu.jpg).
 *
 * Vorher stand hier eine im Code gezeichnete Gasse. Die war ordentlich, aber
 * flach — gemaltes Artwork trägt ein Titelbild. Der Canvas bleibt als
 * Rückfall, falls das Bild fehlt.
 */
let menuArtState = 'idle';
function renderMenuScene() {
  const canvas = document.getElementById('menu-scene');
  if (!canvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(320, canvas.clientWidth || window.innerWidth || 1024);
  const h = Math.max(240, canvas.clientHeight || window.innerHeight || 720);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const c = canvas.getContext('2d');
  if (!c) return;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const fallback = () => {
    try { paintMenuBackdrop(c, w, h); } catch (err) { console.warn('Menükulisse', err); }
  };
  if (menuArtState === 'fail') { fallback(); return; }
  if (menuArtState === 'ok') return;
  const img = new Image();
  img.onload = () => {
    menuArtState = 'ok';
    // Bild flächendeckend einsetzen und mittig beschneiden.
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    c.clearRect(0, 0, w, h);
    c.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  };
  img.onerror = () => { menuArtState = 'fail'; fallback(); };
  img.src = new URL('assets/art/menu.jpg', document.baseURI).href;
}

/** Alte Startszene (Siedlung am Fluss) — bleibt für Ruhestands-Bildschirme. */
// eslint-disable-next-line no-unused-vars
function renderMenuSceneLegacy() {
  const canvas = document.getElementById('menu-scene');
  if (!canvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(320, canvas.clientWidth || window.innerWidth || 1024);
  const h = Math.max(240, canvas.clientHeight || window.innerHeight || 720);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const c = canvas.getContext('2d');
  if (!c) return;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const horizon = h * 0.52;

  // Himmel
  const sky = c.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#1c2a3a');
  sky.addColorStop(0.42, '#3c4a52');
  sky.addColorStop(0.72, '#8a7a63');
  sky.addColorStop(1, '#c9a173');
  c.fillStyle = sky;
  c.fillRect(0, 0, w, horizon + 2);

  // Sonne mit Halo
  const sunX = w * 0.72, sunY = horizon * 0.66, sunR = Math.min(w, h) * 0.06;
  const halo = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 7);
  halo.addColorStop(0, 'rgba(255, 226, 160, .8)');
  halo.addColorStop(0.3, 'rgba(255, 196, 120, .22)');
  halo.addColorStop(1, 'rgba(255, 180, 100, 0)');
  c.fillStyle = halo;
  c.fillRect(0, 0, w, horizon);
  c.fillStyle = 'rgba(255, 246, 214, .92)';
  c.beginPath();
  c.arc(sunX, sunY, sunR, 0, Math.PI * 2);
  c.fill();

  // Wolkenbänder
  for (let i = 0; i < 7; i++) {
    const y = horizon * (0.14 + i * 0.1);
    const x = ((i * 197) % w) - w * 0.1;
    const cw = w * (0.3 + (i % 3) * 0.18);
    const g = c.createLinearGradient(0, y, 0, y + h * 0.05);
    g.addColorStop(0, `rgba(20, 26, 32, ${0.05 + i * 0.012})`);
    g.addColorStop(0.5, `rgba(232, 208, 178, ${0.06 + (i % 2) * 0.03})`);
    g.addColorStop(1, 'rgba(232, 208, 178, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x + cw / 2, y, cw, h * (0.02 + (i % 3) * 0.012), 0, 0, Math.PI * 2);
    c.fill();
  }

  // Ferne Hügelkette (drei Schichten, nach hinten heller)
  const hills = [
    { y: horizon - h * 0.12, amp: h * 0.05, color: '#4a5546', step: 0.9 },
    { y: horizon - h * 0.06, amp: h * 0.06, color: '#3c4a38', step: 1.3 },
    { y: horizon + h * 0.01, amp: h * 0.05, color: '#2c3a2a', step: 1.8 },
  ];
  for (const hill of hills) {
    c.fillStyle = hill.color;
    c.beginPath();
    c.moveTo(-20, h);
    for (let x = -20; x <= w + 20; x += 12) {
      const y = hill.y + Math.sin(x / w * Math.PI * 3.2 * hill.step + hill.step * 4) * hill.amp
        + Math.sin(x / w * Math.PI * 7.1 * hill.step) * hill.amp * 0.28;
      c.lineTo(x, y);
    }
    c.lineTo(w + 20, h);
    c.closePath();
    c.fill();
  }

  // Vordergrund: Wiesenplateau
  const field = c.createLinearGradient(0, horizon, 0, h);
  field.addColorStop(0, '#4c6436');
  field.addColorStop(0.45, '#3d5330');
  field.addColorStop(1, '#27331f');
  c.fillStyle = field;
  c.beginPath();
  c.moveTo(0, h);
  c.lineTo(0, horizon + h * 0.06);
  for (let x = 0; x <= w; x += 16) {
    const y = horizon + h * 0.06 + Math.sin(x / w * Math.PI * 2.4 + 1.1) * h * 0.02;
    c.lineTo(x, y);
  }
  c.lineTo(w, h);
  c.closePath();
  c.fill();

  // Fluss, der sich von rechts nach hinten windet
  c.save();
  const river = c.createLinearGradient(w * 0.3, horizon, w, h);
  river.addColorStop(0, 'rgba(120, 170, 190, .55)');
  river.addColorStop(0.5, 'rgba(70, 120, 145, .65)');
  river.addColorStop(1, 'rgba(40, 80, 100, .7)');
  c.fillStyle = river;
  c.beginPath();
  c.moveTo(w, horizon + h * 0.1);
  c.bezierCurveTo(w * 0.72, horizon + h * 0.05, w * 0.66, h * 0.8, w * 0.34, h);
  c.lineTo(w * 0.52, h);
  c.bezierCurveTo(w * 0.8, h * 0.82, w * 0.84, horizon + h * 0.1, w, horizon + h * 0.16);
  c.closePath();
  c.fill();
  // Sonnenglitzern auf dem Wasser
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const x = w * (0.94 - t * 0.55) + Math.sin(t * 9) * w * 0.02;
    const y = horizon + h * (0.13 + t * 0.8);
    c.fillStyle = `rgba(255, 226, 170, ${0.5 * (1 - t)})`;
    c.fillRect(x, y, w * 0.04 * (1 - t * 0.6), 1.4);
  }
  c.restore();

  // Wald im Mittelgrund: Baumgruppen mit Nebel
  const rnd = mulberry(9182);
  const treeCount = Math.round(w / 26);
  for (let i = 0; i < treeCount; i++) {
    const x = rnd() * w;
    const depth = rnd();
    const y = horizon + h * (0.02 + depth * 0.3);
    const s = (0.5 + depth * 1.5) * Math.min(w, h) * 0.03;
    const alpha = 0.35 + depth * 0.55;
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.fillStyle = '#1d2a1c';
    c.fillRect(-s * 0.05, 0, s * 0.1, -s * 0.9);
    for (let k = 0; k < 3; k++) {
      const ty = -s * (0.7 + k * 0.42);
      const tw = s * (1.15 - k * 0.24);
      c.fillStyle = k === 0 ? '#22301f' : k === 1 ? '#27361f' : '#2c3d22';
      c.beginPath();
      c.moveTo(0, ty - s * 0.85);
      c.lineTo(tw * 0.5, ty);
      c.lineTo(-tw * 0.5, ty);
      c.closePath();
      c.fill();
    }
    c.restore();
  }

  // Siedlung: kleine Häuser mit warmem Licht
  const houses = [
    { x: w * 0.16, y: horizon + h * 0.13, s: Math.min(w, h) * 0.075 },
    { x: w * 0.27, y: horizon + h * 0.17, s: Math.min(w, h) * 0.055 },
    { x: w * 0.5, y: horizon + h * 0.21, s: Math.min(w, h) * 0.045 },
  ];
  for (const house of houses) {
    c.save();
    c.translate(house.x, house.y);
    c.scale(house.s / 40, house.s / 40);
    // Rauch
    for (let i = 0; i < 4; i++) {
      c.fillStyle = `rgba(200, 198, 190, ${0.16 - i * 0.03})`;
      c.beginPath();
      c.arc(14 + i * 5, -34 - i * 11, 4 + i * 2.4, 0, Math.PI * 2);
      c.fill();
    }
    // Mauer
    c.fillStyle = '#8b8070';
    c.fillRect(-18, -16, 36, 16);
    c.fillStyle = 'rgba(255, 236, 190, .12)';
    c.fillRect(-18, -16, 12, 16);
    // Dach
    c.fillStyle = '#5d4a34';
    c.beginPath();
    c.moveTo(-22, -16);
    c.lineTo(0, -34);
    c.lineTo(22, -16);
    c.closePath();
    c.fill();
    // Fenster
    c.fillStyle = 'rgba(255, 206, 130, .95)';
    c.fillRect(-9, -11, 6, 6);
    c.fillRect(4, -11, 6, 6);
    c.restore();
  }

  // Dunstschleier über allem
  const haze = c.createLinearGradient(0, horizon - h * 0.12, 0, h * 0.9);
  haze.addColorStop(0, 'rgba(240, 220, 190, .18)');
  haze.addColorStop(0.35, 'rgba(180, 190, 180, .05)');
  haze.addColorStop(1, 'rgba(10, 14, 10, .32)');
  c.fillStyle = haze;
  c.fillRect(0, 0, w, h);
}

// ------------------------------------------------------------------ Icons
// Die Oberfläche benutzt keine Emojis mehr: für jedes Gebäude und jede Einheit
// wird einmalig ein kleines Sprite gerendert und als CSS-Hintergrund gesetzt.

// Canvas -> DataURL, unabhängig davon, ob der Canvas-Stub toDataURL kennt.
function canvasDataUrl(canvas) {
  if (typeof canvas.toDataURL === 'function') return canvas.toDataURL('image/png');
  if (typeof canvas.toBuffer === 'function') return `data:image/png;base64,${canvas.toBuffer('image/png').toString('base64')}`;
  return null;
}

function buildIcon(type) {
  if (typeof document === 'undefined') return makeCanvas(1, 1);
  const isUnit = !!UNITS[type];
  const w = isUnit ? 40 : 96;
  const canvas = makeCanvas(w, w);
  const c = canvas.getContext('2d');
  if (isUnit) {
    const def = { ...UNITS[type], color: type === 'villager' ? '#8a6f4e' : ICON_TEAM.main };
    c.save();
    c.translate(w / 2, w * 0.82);
    c.scale(w / 44, w / 44);
    drawUnit(c, { type, state: 'idle', facing: 1, anim: 0, carrying: 0 }, def, 0.4);
    c.restore();
  } else {
    const def = BUILDINGS[type];
    // Auch die Knopfsymbole zeigen das Gebäude in Rautenansicht — sonst sähen
    // Leiste und Karte unterschiedlich aus.
    // Die Knopfhöhe richtet sich nach der echten Bauhöhe: sonst stünde der
    // Turm als Zwerg neben dem Dorfzentrum.
    const tallest = { wonder: 3.5, townCenter: 3.1, tower: 2.9, house: 2.15, farm: 1.9,
      barracks: 2.25, stable: 2.0, blacksmith: 2.15, lumberCamp: 2.35, miningCamp: 1.85, siegeWorkshop: 2.2 };
    const spanX = ((def.w + def.h) / 2) * 13;
    const spanY = spanX / 2;
    const wid = spanX * 2.2;
    const hei = spanY * (tallest[type] || 2.2) + spanY * 0.9;
    const scale = Math.min((w * 0.94) / wid, (w * 0.96) / hei);
    c.save();
    c.translate(w / 2, w * 0.9);
    c.scale(scale, scale);
    drawBuildingIso(c, type, ICON_TEAM, 0.6, { spanX, spanY });
    c.restore();
  }
  return canvas;
}

function installIcons() {
  const root = document.documentElement;
  const set = (name, canvas) => {
    try {
      const url = canvasDataUrl(canvas);
      if (url) root.style.setProperty(`--icon-${name}`, `url("${url}")`);
    } catch (err) { console.error('ICONFAIL set', name, err.message); }
  };
  for (const type of Object.keys(UNITS)) {
    try { set(type, buildIcon(type)); } catch (err) { console.error('ICONFAIL unit', type, err.message); }
  }
  for (const type of Object.keys(BUILDINGS)) {
    try { set(type, buildIcon(type)); } catch (err) { console.error('ICONFAIL building', type, err.message); }
  }
  // Ressourcen-Icons für die Kopfzeile (Holz, Nahrung, Gold, Stein)
  for (const key of RESOURCES) set(`res-${key}`, buildResIcon(key));
  // Aktionssymbole für Knöpfe (Angriff, Stopp, Bauen, Stufenaufstieg …)
  for (const key of Object.keys(ACTION_GLYPHS)) set(`act-${key}`, buildGlyph(key));
  // Symbole für die neuen Panels (Chronik, Patchnotes, Fehlerbericht …)
  for (const key of ['sun', 'sun-high', 'sun-down', 'moon', 'shield', 'notes', 'gear', 'bell', 'balance']) {
    set(`act-${key}`, buildPanelGlyph(key));
  }
  // Technologie-Icon: Schriftrolle, gezeichnet statt Emoji
  const scroll = makeCanvas(40, 40);
  const sc = scroll.getContext('2d');
  sc.fillStyle = '#e6d7ae';
  sc.beginPath();
  sc.roundRect ? sc.roundRect(9, 7, 22, 26, 3) : sc.rect(9, 7, 22, 26);
  sc.fill();
  sc.fillStyle = '#b9a273';
  sc.fillRect(9, 7, 22, 3);
  sc.fillRect(9, 30, 22, 3);
  sc.fillStyle = '#8a7450';
  for (let i = 0; i < 4; i++) sc.fillRect(13, 14 + i * 4, 14 - (i % 2) * 5, 1.6);
  set('tech', scroll);
}

// Kleine, gemalte Symbole statt Emojis (Tinte auf Steinplatte).
const ACTION_GLYPHS = { attack: 0, stop: 0, build: 0, age: 0, idle: 0, rally: 0, repair: 0,
  'sound-on': 0, 'sound-off': 0, 'pin-on': 0, 'pin-off': 0, pop: 0, menu: 0 };

function buildResIcon(kind) {
  const w = 32;
  const canvas = makeCanvas(w, w);
  const c = canvas.getContext('2d');
  c.save();
  c.translate(w / 2, w / 2);
  c.scale(0.52, 0.52);
  if (kind === 'wood') {
    c.save();
    c.rotate(-0.4);
    const g = c.createLinearGradient(0, -14, 0, 14);
    g.addColorStop(0, '#b1854f');
    g.addColorStop(1, '#6d4a26');
    c.fillStyle = g;
    c.beginPath();
    c.roundRect ? c.roundRect(-26, -13, 52, 26, 12) : c.rect(-26, -13, 52, 26);
    c.fill();
    c.fillStyle = '#d8b989';
    c.beginPath();
    c.ellipse(26, 0, 5, 13, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = 'rgba(110, 78, 40, .7)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(26, 0, 2.6, 7, 0, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  } else if (kind === 'food') {
    // Weizenähre
    c.strokeStyle = '#8a9c3e';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(0, 26);
    c.lineTo(0, -14);
    c.stroke();
    for (let i = 0; i < 5; i++) {
      const y = -18 + i * 8;
      for (const dir of [-1, 1]) {
        c.fillStyle = i % 2 ? '#e0c659' : '#eecd66';
        c.beginPath();
        c.ellipse(dir * 7, y, 6, 4, dir * 0.6, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.fillStyle = '#f2dd80';
    c.beginPath();
    c.ellipse(0, -22, 4, 7, 0, 0, Math.PI * 2);
    c.fill();
  } else if (kind === 'gold') {
    for (const [x, y, r] of [[-8, 6, 9], [8, 8, 8], [0, -6, 10]]) {
      const g = c.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r);
      g.addColorStop(0, '#fff6c2');
      g.addColorStop(0.5, '#f2c94c');
      g.addColorStop(1, '#b8860f');
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
    }
  } else {
    const g = c.createLinearGradient(-14, -16, 14, 16);
    g.addColorStop(0, '#c9c4ba');
    g.addColorStop(0.5, '#9a958c');
    g.addColorStop(1, '#66625b');
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-18, 14);
    c.lineTo(-10, -10);
    c.lineTo(6, -16);
    c.lineTo(18, 2);
    c.lineTo(8, 16);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255, 255, 255, .38)';
    c.beginPath();
    c.moveTo(-10, -10);
    c.lineTo(6, -16);
    c.lineTo(2, -2);
    c.closePath();
    c.fill();
  }
  c.restore();
  return canvas;
}

// Symbole für Knöpfe: dünne, helle Linien auf dunklem Grund.
function buildGlyph(kind) {
  const w = 34;
  const canvas = makeCanvas(w, w);
  const c = canvas.getContext('2d');
  c.translate(w / 2, w / 2);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.strokeStyle = '#efe7d2';
  c.fillStyle = '#efe7d2';
  c.lineWidth = 2.4;
  if (kind === 'attack') {
    // Gekreuzte Klingen
    for (const dir of [-1, 1]) {
      c.save();
      c.rotate(dir * 0.62);
      c.beginPath();
      c.moveTo(0, 11);
      c.lineTo(0, -9);
      c.stroke();
      c.beginPath();
      c.moveTo(-3, 8);
      c.lineTo(3, 8);
      c.stroke();
      c.beginPath();
      c.moveTo(0, -9);
      c.lineTo(-2.6, -5);
      c.lineTo(2.6, -5);
      c.closePath();
      c.fill();
      c.restore();
    }
  } else if (kind === 'stop') {
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 9, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(-4.6, -4.6);
    c.lineTo(4.6, 4.6);
    c.stroke();
  } else if (kind === 'build') {
    // Hammer
    c.save();
    c.rotate(-0.5);
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(0, 11);
    c.lineTo(0, -4);
    c.stroke();
    c.beginPath();
    c.moveTo(-7, -4);
    c.lineTo(7, -4);
    c.lineTo(6, -10);
    c.lineTo(-6, -10);
    c.closePath();
    c.fill();
    c.restore();
  } else if (kind === 'age') {
    // Aufsteigender Pfeil über Stufen
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(-8, 9);
    c.lineTo(-8, 3);
    c.moveTo(0, 9);
    c.lineTo(0, -1);
    c.moveTo(8, 9);
    c.lineTo(8, -7);
    c.stroke();
    c.beginPath();
    c.moveTo(5, -11);
    c.lineTo(8, -15);
    c.lineTo(11, -11);
    c.closePath();
    c.fill();
  } else if (kind === 'idle') {
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(0, -2, 6, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(-7, 10);
    c.quadraticCurveTo(0, 2, 7, 10);
    c.stroke();
  } else if (kind === 'sound-on') {
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-8, -3); c.lineTo(-4, -3); c.lineTo(1, -8); c.lineTo(1, 8); c.lineTo(-4, 3); c.lineTo(-8, 3);
    c.closePath();
    c.fill();
    for (let i = 1; i <= 2; i++) {
      c.beginPath();
      c.arc(2, 0, 3 + i * 3.4, -0.9, 0.9);
      c.stroke();
    }
  } else if (kind === 'sound-off') {
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-8, -3); c.lineTo(-4, -3); c.lineTo(1, -8); c.lineTo(1, 8); c.lineTo(-4, 3); c.lineTo(-8, 3);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(6, -5); c.lineTo(13, 5);
    c.moveTo(13, -5); c.lineTo(6, 5);
    c.stroke();
  } else if (kind === 'pin-on' || kind === 'pin-off') {
    // Reißzwecke / leere Markierung
    c.lineWidth = 2;
    if (kind === 'pin-on') {
      c.beginPath();
      c.arc(0, -3, 5.4, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.moveTo(0, 2.4);
      c.lineTo(0, 11);
      c.stroke();
    } else {
      c.strokeStyle = 'rgba(239, 231, 210, .7)';
      c.beginPath();
      c.arc(0, -3, 5.4, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.moveTo(0, 2.4);
      c.lineTo(0, 11);
      c.stroke();
    }
  } else if (kind === 'pop') {
    // Zelt der Bevölkerung
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -9);
    c.lineTo(9, 8);
    c.lineTo(-9, 8);
    c.closePath();
    c.stroke();
    c.beginPath();
    c.moveTo(0, -9);
    c.lineTo(0, 8);
    c.stroke();
  } else if (kind === 'menu') {
    c.lineWidth = 2.6;
    for (let i = -1; i <= 1; i++) {
      c.beginPath();
      c.moveTo(-9, i * 6);
      c.lineTo(9, i * 6);
      c.stroke();
    }
  } else if (kind === 'rally' || kind === 'repair') {
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-7, 10);
    c.lineTo(-7, -10);
    c.stroke();
    c.beginPath();
    c.moveTo(-7, -10);
    c.lineTo(8, -6);
    c.lineTo(-7, -1);
    c.closePath();
    c.fill();
  }
  return canvas;
}

// ------------------------------------------------------------------ Minimap

function buildMinimapBase() {
  const g = ui.game;
  if (!g) return;
  const size = 256;
  const cell = size / g.size;
  const base = makeCanvas(size, size);
  const b = base.getContext('2d');
  for (let y = 0; y < g.size; y++) {
    for (let x = 0; x < g.size; x++) {
      const t = g.map.tileAt(x, y);
      b.fillStyle = t === 2 ? '#2d5f79' : t === 3 ? '#77736b' : t === 1 ? '#8d7048' : '#6d8a46';
      b.fillRect(x * cell, y * cell, cell + 0.6, cell + 0.6);
    }
  }
  // Wald und Rohstoffe als Textur
  for (const r of g.map.resources) {
    if (r.amount <= 0) continue;
    const col = NODE_TYPES[r.kind].resource;
    b.fillStyle = col === 'wood' ? '#2f5427' : col === 'food' ? '#c0455c' : col === 'gold' ? '#e8bd3f' : '#a5a09a';
    b.beginPath();
    b.arc((r.x + 0.5) * cell, (r.y + 0.5) * cell, Math.max(0.8, cell * 0.75), 0, Math.PI * 2);
    b.fill();
  }
  ui.minimapBase = base;
  ui.minimapDirty = false;
}

function drawMinimap() {
  const g = ui.game;
  if (!g) return;
  const size = 220;
  const cell = size / g.size;
  if (ui.minimapDirty || !ui.minimapBase) buildMinimapBase();
  mctx.clearRect(0, 0, size, size);
  mctx.drawImage(ui.minimapBase, 0, 0, size, size);
  // Gebäude
  for (const bd of g.buildings) {
    mctx.fillStyle = g.players[bd.player].color.main;
    mctx.fillRect(bd.tx * cell, bd.ty * cell, bd.w * cell, bd.h * cell);
    mctx.strokeStyle = 'rgba(0, 0, 0, .45)';
    mctx.lineWidth = 1;
    mctx.strokeRect(bd.tx * cell, bd.ty * cell, bd.w * cell, bd.h * cell);
  }
  // Einheiten: Dorfbewohner als Punkt, Kämpfer als kleine Spitze, damit man
  // auf einen Blick sieht, wo die Armee steht.
  for (const u of g.units) {
    const px = u.x * cell, py = u.y * cell;
    if (u.type === 'villager') {
      mctx.fillStyle = u.player === 0 ? 'rgba(223, 246, 255, .9)' : 'rgba(255, 208, 200, .9)';
      mctx.fillRect(px - 1, py - 1, 2.2, 2.2);
    } else {
      mctx.fillStyle = u.player === 0 ? '#9fe3ff' : '#ff9c8c';
      mctx.beginPath();
      mctx.moveTo(px, py - 2.6);
      mctx.lineTo(px + 2.1, py + 1.8);
      mctx.lineTo(px - 2.1, py + 1.8);
      mctx.closePath();
      mctx.fill();
    }
  }
  // Feindberührung: pulsierender Ring um feindliche Truppen in eigener Nähe.
  const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 320);
  for (const u of g.units) {
    if (u.player === 0) continue;
    mctx.strokeStyle = `rgba(255, 120, 100, ${0.25 + pulse * 0.4})`;
    mctx.lineWidth = 1;
    mctx.beginPath();
    mctx.arc(u.x * cell, u.y * cell, 4 + pulse * 2, 0, Math.PI * 2);
    mctx.stroke();
  }
  // Sichtfenster
  const { camera } = ui;
  const z = camera.zoom;
  const vb = viewBounds(screenW(), screenH());
  const halfW = (vb.x1 - vb.x0) / 2;
  const halfH = (vb.y1 - vb.y0) / 2;
  mctx.strokeStyle = 'rgba(255, 255, 255, .85)';
  mctx.lineWidth = 1.5;
  mctx.strokeRect((camera.x - halfW) * cell, (camera.y - halfH) * cell, halfW * 2 * cell, halfH * 2 * cell);
  mctx.fillStyle = 'rgba(255, 255, 255, .06)';
  mctx.fillRect((camera.x - halfW) * cell, (camera.y - halfH) * cell, halfW * 2 * cell, halfH * 2 * cell);
  // Auswahl
  mctx.fillStyle = '#c8ff9e';
  for (const u of ui.selection) {
    if (u.kind === 'unit') mctx.fillRect(u.x * cell - 2.4, u.y * cell - 2.4, 4.8, 4.8);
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

/**
 * Rahmenauswahl. Der Rahmen ist ein Rechteck in Bildschirmkoordinaten (so, wie
 * man ihn aufzieht). Getroffen wird, was auf dem Bildschirm darin liegt — die
 * frühere Fassung verglich Weltkoordinaten und zog dadurch ein schiefes,
 * gedrehtes Feld auf, das nicht dem gezogenen Rechteck entsprach.
 */
function selectInRect(rect, additive) {
  const g = ui.game;
  if (!g || !rect) return;
  const x0 = Math.min(rect.x0, rect.x1), x1 = Math.max(rect.x0, rect.x1);
  const y0 = Math.min(rect.y0, rect.y1), y1 = Math.max(rect.y0, rect.y1);
  const z = ui.camera.zoom;
  const footY = 0.5;   // Fußpunkt der Figur in Kacheln über dem Kachelmittelpunkt
  const found = g.units.filter((u) => {
    if (u.player !== 0) return false;
    const p = worldToScreen(u.x, u.y - footY * 0.5);
    // Etwas Spielraum um die Figur, damit der Rand nicht „durchfällt".
    const pad = 10 * z;
    return p.x >= x0 - pad && p.x <= x1 + pad && p.y >= y0 - pad && p.y <= y1 + pad;
  });
  const soldiers = found.filter(u => u.type !== 'villager');
  const picked = soldiers.length ? soldiers : found;
  if (picked.length) {
    ui.selection = additive ? [...new Set([...ui.selection, ...picked])] : picked;
    ui.selectedBuilding = null;
    renderInfoPanel();
    updateBuildBar();
    sfx.select?.();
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

// Ein Zeigegerät für alles: Maus (ziehen = Rahmen), Finger (ziehen = Karte,
// Doppeltipp = Einheiten in der Nähe) und Stift.
let tapState = null;

canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture?.(e.pointerId);
  if (e.pointerType === 'mouse' && e.button === 2) {
    // Rechts: kurz klicken gibt den Befehl, ziehen schiebt die Karte. Das ist
    // die gewohnte Steuerung aus Age of Empires.
    e.preventDefault();
    if (ui.flyTo) ui.flyTo = null;   // eigener Griff schlägt den Einflug
    panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y,
      right: true, moved: false, startX: e.clientX, startY: e.clientY };
    return;
  }
  if (e.pointerType === 'mouse' && e.button === 1) {
    // Mittlere Maustaste: Karte greifen und schieben (wie in Kartenprogrammen).
    e.preventDefault();
    panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y };
    return;
  }
  if (e.pointerType === 'mouse' && e.button !== 0) return;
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
  if (e.shiftKey && e.pointerType === 'mouse') {
    if (ui.flyTo) ui.flyTo = null;
    panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y };
    return;
  }
  if (e.pointerType === 'touch' || e.pointerType === 'pen') {
    // Finger ziehen immer die Karte — wie in einem Kartenprogramm. Ein kurzes
    // Tippen (ohne Bewegung) wählt aus; zwei Tipps kurz hintereinander wählen
    // alle eigenen Einheiten im Umkreis.
    const now = performance.now();
    const isDouble = tapState && now - tapState.time < (settings.doubleTapMs || 320)
      && Math.hypot(e.clientX - tapState.x, e.clientY - tapState.y) < 34;
    tapState = { time: now, x: e.clientX, y: e.clientY, double: isDouble };
    if (ui.flyTo) ui.flyTo = null;
    panning = { x: e.clientX, y: e.clientY, camX: ui.camera.x, camY: ui.camera.y,
      touch: true, moved: false, startX: e.clientX, startY: e.clientY, double: isDouble };
    // Lange drücken und dann ziehen: Auswahlrahmen (wie auf dem Desktop).
    if (ui.longPressTimer) clearTimeout(ui.longPressTimer);
    ui.longPressTimer = setTimeout(() => {
      ui.longPressTimer = null;
      if (!panning || panning.moved) return;
      panning = null;
      pointer.down = true;
      ui.dragStart = { x: e.clientX, y: e.clientY };
      ui.touchFrame = true;
      toast('Rahmen aufziehen: Einheiten im Rechteck wählen.');
    }, 420);
    return;
  }
  pointer.down = true;
  pointer.id = e.pointerId;
  pointer.x = e.clientX; pointer.y = e.clientY;
  ui.dragStart = { x: e.clientX, y: e.clientY };
});

/**
 * Klemme zieht den Anker mit: stößt die Kamera an den Kartenrand, wird der
 * Startpunkt der Bewegung nachgezogen. Sonst müsste man erst „zurücklaufen",
 * bevor sich die Karte wieder bewegt — das fühlte sich zäh an.
 */
function reanchorPan() {
  if (!panning) return;
  panning.x += panning.lastDX || 0;
  panning.y += panning.lastDY || 0;
  panning.lastDX = 0;
  panning.lastDY = 0;
  panning.camX = ui.camera.x;
  panning.camY = ui.camera.y;
}

canvas.addEventListener('pointermove', e => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  const t = screenToTile(e.clientX, e.clientY);
  ui.hoverTile = t;
  if (panning) {
    const sens = panning.touch ? (settings.panSensitivity || 1) : 1;
    // Immer vom Startpunkt aus rechnen: so kann sich kein Fehler aufsummieren
    // und die Karte bleibt exakt unter dem Finger bzw. der Maus.
    const dx = (e.clientX - panning.x) * sens;
    const dy = (e.clientY - panning.y) * sens;
    // Karte folgt dem Zeiger: Inhalt wandert mit, nicht dagegen.

    ui.camera.x = panning.camX;
    ui.camera.y = panning.camY;
    const clamped = panBy(dx, dy);
    panning.lastDX = dx;
    panning.lastDY = dy;
    if (clamped) reanchorPan();
    if (Math.hypot(e.clientX - panning.startX, e.clientY - panning.startY) > 9) {
      panning.moved = true;
      if (panning.touch && ui.longPressTimer) { clearTimeout(ui.longPressTimer); ui.longPressTimer = null; }
    }
    return;
  }
  if (pointer.down && ui.dragStart && !ui.placing) {
    const dx = e.clientX - ui.dragStart.x;
    const dy = e.clientY - ui.dragStart.y;
    if (Math.hypot(dx, dy) > 6) {
      ui.dragRect = { x0: ui.dragStart.x, y0: ui.dragStart.y, x1: e.clientX, y1: e.clientY };
    }
  }
});

canvas.addEventListener('pointerup', e => {
  if (ui.longPressTimer) { clearTimeout(ui.longPressTimer); ui.longPressTimer = null; }
  if (panning) {
    const wasPan = panning;
    panning = null;
    if (wasPan.right) {
      const dragged = wasPan.moved
        || Math.hypot(e.clientX - wasPan.startX, e.clientY - wasPan.startY) > 8;
      if (!dragged) handleRightClick(e.clientX, e.clientY);
      return;
    }
    if (wasPan.touch && !wasPan.moved) {
      handleTapSelect(e.clientX, e.clientY, wasPan.double);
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
    const additive = e.shiftKey || e.ctrlKey || e.metaKey;
    if (!selectAt(world.x, world.y, additive) && !additive) clearSelection();
  } else if (moved) {
    selectInRect(moved, e.shiftKey);
  }
  ui.dragStart = null;
  ui.touchFrame = false;
});

canvas.addEventListener('pointercancel', () => {
  if (ui.longPressTimer) { clearTimeout(ui.longPressTimer); ui.longPressTimer = null; }
  pointer.down = false; ui.dragStart = null; ui.dragRect = null; panning = null; ui.touchFrame = false;
});

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  // Um den Mauszeiger zoomen: der Punkt unter dem Zeiger bleibt stehen.
  const before = screenToWorld(e.clientX, e.clientY);
  const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
  const z = Math.max(0.45, Math.min(1.9, ui.camera.zoom * factor));
  if (Math.abs(z - ui.camera.zoom) < 1e-4) return;
  ui.camera.zoom = z;
  const after = screenToWorld(e.clientX, e.clientY);
  ui.camera.x += before.x - after.x;
  ui.camera.y += before.y - after.y;
  clampCamera();
}, { passive: false });

// Zwei-Finger-Zoom: Pinch um den Mittelpunkt der Finger, zusätzlich verschiebbar.
const touchPts = new Map();
canvas.addEventListener('touchstart', e => {
  for (const t of e.changedTouches) touchPts.set(t.identifier, t);
  if (e.touches.length === 2) {
    const [a, b] = e.touches;
    const cx = (a.clientX + b.clientX) / 2, cy = (a.clientY + b.clientY) / 2;
    pinch = {
      dist: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
      zoom: ui.camera.zoom,
      anchor: screenToWorld(cx, cy),
    };
    panning = null;
    if (ui.longPressTimer) { clearTimeout(ui.longPressTimer); ui.longPressTimer = null; }
    pointer.down = false; ui.dragRect = null;
  }
}, { passive: true });

canvas.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && pinch) {
    const [a, b] = e.touches;
    const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const zoom = Math.max(0.45, Math.min(1.9, pinch.zoom * (d / pinch.dist)));
    ui.camera.zoom = zoom;
    // Der Punkt zwischen den Fingern bleibt stehen, die Karte zoomt darum herum.
    const cx = (a.clientX + b.clientX) / 2, cy = (a.clientY + b.clientY) / 2;
    const u = (cx - screenW() / 2) / (ISO_HW * zoom);
    const v = (cy - screenH() / 2) / (ISO_HH * zoom);
    ui.camera.x = pinch.anchor.x - (u + v) / 2;
    ui.camera.y = pinch.anchor.y - (v - u) / 2;
    // Erst rechnen, dann begrenzen: der Anker unter den Fingern bleibt so
    // stehen, solange die Karte nicht am Rand anschlägt.
    clampCamera();
    e.preventDefault();
  }
}, { passive: false });

canvas.addEventListener('touchend', e => {
  for (const t of e.changedTouches) touchPts.delete(t.identifier);
  if (e.touches.length < 2) pinch = null;
}, { passive: true });

// Liegt der Punkt auf eigenem Boden (Einheit oder Gebäude)?
function ownsPoint(wx, wy) {
  const g = ui.game;
  if (!g) return false;
  if (g.units.some(u => u.player === 0 && Math.hypot(u.x - wx, u.y - wy) < 0.7)) return true;
  return g.buildings.some(b => b.player === 0 && wx >= b.tx && wx < b.tx + b.w && wy >= b.ty - b.h && wy < b.ty + b.h);
}

// Tippen auf dem Touchscreen: Einheit wählen, Doppeltipp = Umkreis wählen,
// Tippen auf eigene Fläche ohne Einheit = Auswahl aufheben.
function handleTapSelect(px, py, double) {
  const world = screenToWorld(px, py);
  if (double) {
    selectInRadius(world.x, world.y, 2.6);
    return;
  }
  if (!selectAt(world.x, world.y, false)) {
    if (!settings.tapClearsSelection) return;
    if (ownsPoint(world.x, world.y)) return;
    clearSelection();
  }
}

function selectInRadius(wx, wy, radius) {
  const g = ui.game;
  const found = g.units.filter(u => u.player === 0 && Math.hypot(u.x - wx, u.y - wy) <= radius);
  const soldiers = found.filter(u => u.type !== 'villager');
  const picked = soldiers.length ? soldiers : found;
  if (!picked.length) { clearSelection(); return; }
  ui.selection = picked;
  ui.selectedBuilding = null;
  sfx.select();
  renderInfoPanel();
  updateBuildBar();
}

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
  // Dazu ein kleiner Ring am Boden, damit der Befehl auch bei voller Karte
  // sofort sichtbar wird.
  if (settings.effects !== 'minimal') {
    ui.game?.effects.push({ type: 'order', x, y, t: 0.5, life: 0.5, color });
  }
}

// Tastatur
window.addEventListener('keydown', e => {
  if (e.target.matches?.('input, textarea')) return;
  // Solange der Vorspann läuft, gehören Tasten ihm allein.
  if (introEl && !introEl.hidden) return;
  // Im Menü und in den Einstellungen nur Esc: sonst würden Spielkürzel wie
  // „B“ oder „J“ hinter dem offenen Fenster arbeiten.
  if (!els.overlay.hidden) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (ui.menuMode === 'settings' || ui.menuMode === 'help') showMenu('start');
      else if (ui.running) {
        // Laufende Partie: Menü zu, Spiel weiter.
        els.overlay.hidden = true;
        ui.paused = false;
        restartAutosave();
        if (settings.musicOn) music.start();
        ui.lastFrame = 0;
      }
      // Sonst bleibt der Startbildschirm offen — dort gibt es kein Spiel,
      // in das man zurückkehren könnte.
    }
    return;
  }
  keys.add(e.key.toLowerCase());
  const g = ui.game;
  if (!g) return;
  if (e.key === 'Escape') {
    if (els.keysSheet && !els.keysSheet.hidden) { toggleKeysSheet(false); e.preventDefault(); return; }
    if (!els.journal.hidden) { closeJournal(); e.preventDefault(); return; }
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
  if (e.key === '?' || e.key === 'F1') {
    e.preventDefault();
    toggleKeysSheet();
    return;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    document.body.classList.toggle('focus-mode');
    toast(document.body.classList.contains('focus-mode') ? 'Nur Karte — Tab zeigt wieder alles.' : 'Bedienelemente wieder sichtbar.');
    return;
  }
  if (e.key.toLowerCase() === 'j') { if (els.journal.hidden) openJournal(); else closeJournal(); }
  if (e.key.toLowerCase() === 'n') { e.preventDefault(); openWhatsNew(); }
  if (e.key === 'h') {
    const tc = g.townCenter(0) || g.buildings.find(b => b.player === 0);
    if (tc) centerOn(tc.x, tc.y);
  }
  if (e.key === 'b') togglePanel('build');
  if (e.key === 'q') togglePanel('army');
  if (e.key === 'f') { const z = ui.camera.zoom > 1 ? 0.9 : 1.35; ui.camera.zoom = z; clampCamera(); }
  // Trupps: Alt + Zahl merkt sich die Auswahl, Alt+Shift + Zahl speichert sie.
  if (e.altKey && /^[1-9]$/.test(e.key)) {
    e.preventDefault();
    const idx = Number(e.key) - 1;
    if (e.shiftKey) setGroup(idx);
    else selectGroup(idx);
  }
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

/** Tastenhilfe ein- und ausblenden (F1 oder ?). */
function toggleKeysSheet(force = null) {
  if (!els.keysSheet) return;
  const show = force === null ? els.keysSheet.hidden : force;
  els.keysSheet.hidden = !show;
  if (show) {
    els.keysSheet.querySelector('.keys-grid')?.animate?.(
      [{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }],
      { duration: 160, easing: 'ease-out' },
    );
  }
}
document.getElementById('keys-close')?.addEventListener('click', () => toggleKeysSheet(false));

// Feind-Anzeige: Klick bringt die Kamera zur bedrohten Stelle.
els.enemyStat?.addEventListener('click', () => {
  const threat = ui.enemyThreat;
  if (!threat) return;
  centerOn(threat.x, threat.y);
  ping(threat.x, threat.y, '#ff8a72');
  toast(`${threat.count} feindliche Einheiten im Blick.`);
});

// ------------------------------------------------------------------ Trupps

const SQUAD_KEY = 'steinundstahl.squads';

/** Trupps aus dem letzten Lauf zurückholen (nur IDs, Tote werden gefiltert). */
function loadSquads() {
  try {
    const raw = localStorage.getItem(SQUAD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') ui.groups = parsed;
    }
  } catch { /* egal */ }
}

function saveSquads() {
  try { localStorage.setItem(SQUAD_KEY, JSON.stringify(ui.groups || {})); } catch { /* egal */ }
}

/** Aktuelle Auswahl als Trupp unter der Nummer idx (0-basiert) merken. */
function setGroup(idx) {
  const g = ui.game;
  if (!g) return;
  const ids = ui.selection.map(u => u.id);
  ui.groups = ui.groups || {};
  if (!ids.length) {
    delete ui.groups[idx];
    saveSquads(); renderSquads();
    toast(`Trupp ${idx + 1} gelöscht.`);
    return;
  }
  ui.groups[idx] = ids;
  saveSquads(); renderSquads();
  toast(`Trupp ${idx + 1} gespeichert (${ids.length})`);
}

/** Trupp auswählen und die Kamera dorthin ziehen. */
function selectGroup(idx) {
  const g = ui.game;
  if (!g) return;
  const ids = ui.groups?.[idx] || [];
  ui.selection = g.units.filter(u => ids.includes(u.id));
  if (!ui.selection.length) {
    toast(`Trupp ${idx + 1} ist leer.`);
    return;
  }
  ui.selectedBuilding = null;
  const c = g.armyCenter(ui.selection);
  if (c) centerOn(c.x, c.y);
  renderInfoPanel(); renderSquads();
}

/** Trupp-Leiste unten links: nur Trupps mit lebenden Einheiten. */
function renderSquads() {
  const box = els.squads;
  const g = ui.game;
  if (!box || !g) return;
  const groups = ui.groups || {};
  const keys = Object.keys(groups)
    .map(Number)
    .filter(i => (groups[i] || []).some(id => g.units.some(u => u.id === id)))
    .sort((a, b) => a - b);
  box.hidden = keys.length === 0;
  if (!keys.length) {
    box.textContent = '';
    document.getElementById('app')?.style.setProperty('--squad-h', '0px');
    return;
  }
  const selIds = new Set(ui.selection.map(u => u.id));
  const html = keys.map(i => {
    const alive = g.units.filter(u => (groups[i] || []).includes(u.id));
    const on = alive.length > 0 && alive.every(u => selIds.has(u.id));
    return `<button type="button" class="squad-btn${on ? ' on' : ''}" data-squad="${i}" title="Trupp ${i + 1} (Alt+${i + 1})">`
      + `<span>${i + 1}</span><b>${alive.length}</b></button>`;
  }).join('');
  if (box.innerHTML !== html) box.innerHTML = html;
  // Höhe melden, damit der Knopf „Neu“ darüber rutscht statt darauf.
  const h = box.getBoundingClientRect?.().height || 0;
  document.getElementById('app')?.style.setProperty('--squad-h', `${Math.round(h) || 0}px`);
}

// Neu-Knopf: öffnet die Neuerungen, das Abzeichen zeigt ungelesene Fassungen.
function updateNewsBadge() {
  if (!els.newsBtn) return;
  const fresh = hasUnseenVersion();
  els.newsBtn.classList.toggle('fresh', fresh);
  // Beim allerersten Besuch ist „alles neu“ — dann steht dort eine 1, nicht
  // die Zahl aller Fassungen seit Anbeginn. Gezählt wird, was seit dem
  // letzten Besuch dazukam.
  const count = seenVersion() ? Math.max(1, unseenCount()) : 1;
  if (els.newsBadge) {
    els.newsBadge.hidden = !fresh;
    els.newsBadge.textContent = String(count);
  }
  els.newsBtn.title = fresh
    ? `Neu: Fassung ${APP_VERSION} „${APP_VERSION_NAME}“ — klicken (N)`
    : `Patchnotes ansehen (N) — Fassung ${APP_VERSION}`;
}

function openWhatsNew() {
  showWhatsNew();
  updateNewsBadge();
}

els.newsBtn?.addEventListener('click', () => openWhatsNew());

// Aus der Karte heraus: alle Patchnotes öffnen.
window.addEventListener('stein:open-journal', e => {
  openJournal(e.detail?.tab || 'patch');
  updateNewsBadge();
});

els.squads?.addEventListener('click', e => {
  const btn = e.target.closest('[data-squad]');
  if (!btn) return;
  selectGroup(Number(btn.dataset.squad));
});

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
      <button type="button" class="bar-pin${ui.barPinned ? ' on' : ''}" data-pin aria-pressed="${ui.barPinned}" title="Leiste offen halten"><i class="ico-act" style="background-image:var(--icon-act-${ui.barPinned ? 'pin-on' : 'pin-off'})"></i></button>
    </div>`
    + `<div class="build-grid">${types.map(t => {
      const def = BUILDINGS[t];
      const affordable = canAfford(player.res, def.cost);
      const known = def.age <= player.age;
      return `<button type="button" class="build-btn${affordable ? '' : ' poor'}" data-build="${t}" title="${def.name} — ${costText(def.cost) || 'kostenlos'}\n${def.desc}">
        <i class="ico-art" style="background-image:var(--icon-${t})" aria-hidden="true"></i>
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


// Meldet die Höhe des unteren Auswahlblatts an das Layout, damit die Bauleiste
// auf schmalen Bildschirmen nicht darüber liegt. Auf dem Desktop bleibt es bei 0.
function updateSheetMetrics() {
  const app = document.getElementById('app');
  if (!app) return;
  const open = !els.info.hidden && window.matchMedia('(max-width: 760px)').matches;
  app.classList.toggle('sheet-info', open);
  if (open) app.style.setProperty('--sheet-h', `${Math.round(els.info.offsetHeight || 0)}px`);
  else app.style.setProperty('--sheet-h', '0px');
}

// Meldet die Höhe der Kopfzeile an das Layout. Minimap und Meldungen richten
// sich danach, statt einen festen Pixelwert zu raten: am Handy wird die Leiste
// höher, sobald Knöpfe größer werden oder eine Zahl zweistellig wird.
function updateTopbarMetrics() {
  const app = document.getElementById('app');
  const bar = document.querySelector('.topbar');
  if (!app || !bar) return;
  const h = Math.ceil(bar.getBoundingClientRect().height || 0);
  if (h > 0) app.style.setProperty('--topbar-h', `${h}px`);
}
window.addEventListener('resize', () => { updateSheetMetrics(); updateTopbarMetrics(); });

function renderInfoPanel() {
  const g = ui.game;
  const panel = els.info;
  if (!g) return;
  if (ui.selectedBuilding && g.buildings.includes(ui.selectedBuilding)) {
    renderBuildingPanel(ui.selectedBuilding);
    panel.hidden = false;
    updateSheetMetrics();
    return;
  }
  const sel = ui.selection.filter(u => g.units.includes(u));
  if (!sel.length) { panel.hidden = true; updateSheetMetrics(); return; }
  panel.hidden = false;
  updateSheetMetrics();
  const first = sel[0];
  const def = UNITS[first.type];
  const counts = {};
  for (const u of sel) counts[u.type] = (counts[u.type] || 0) + 1;
  const summary = Object.entries(counts).map(([t, n]) => `${n}× ${UNITS[t].name}`).join(', ');
  const hpTotal = sel.reduce((s, u) => s + u.hp, 0);
  const hpMax = sel.reduce((s, u) => s + u.maxHp, 0);
  panel.innerHTML = `
    <div class="panel-head">
      <i class="ico-art" style="background-image:var(--icon-${first.type})" aria-hidden="true"></i>
      <div><b>${summary}</b><small>${def.desc}</small></div>
      <button type="button" class="close" aria-label="Schließen" data-close>×</button>
    </div>
    <div class="hp-row"><span>Leben</span><div class="bar"><i style="width:${(hpTotal / hpMax) * 100}%"></i></div><em>${Math.round(hpTotal)}/${hpMax}</em></div>
    <div class="unit-stats">
      <span title="Angriff">Angriff ${def.attack}</span>
      <span title="Rüstung">Rüstung ${def.armor}</span>
      <span title="Reichweite">◎ ${def.range < 1 ? 'Nah' : def.range.toFixed(1)}</span>
      <span title="Tempo">» ${def.speed.toFixed(1)}</span>
    </div>
    <div class="quick-actions">
      ${first.type === 'villager' ? `
        <button type="button" data-act="build"><i class="ico-act" style="background-image:var(--icon-act-build)"></i>Bauen</button>
        <button type="button" data-act="stop"><i class="ico-act" style="background-image:var(--icon-act-stop)"></i>Stopp</button>
      ` : `
        <button type="button" data-act="attackmove"><i class="ico-act" style="background-image:var(--icon-act-attack)"></i>Angreifen (A)</button>
        <button type="button" data-act="stop"><i class="ico-act" style="background-image:var(--icon-act-stop)"></i>Stopp</button>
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
        <i class="ico-art" style="background-image:var(--icon-${b.type})" aria-hidden="true"></i>
        <div><b>${def.name} (Feind)</b><small>${def.desc}</small></div>
        <button type="button" class="close" aria-label="Schließen" data-close>×</button>
      </div>
      <div class="hp-row"><span>Leben</span><div class="bar"><i class="low" style="width:${(b.hp / b.maxHp) * 100}%"></i></div><em>${Math.round(b.hp)}/${b.maxHp}</em></div>
      <div class="quick-actions"><button type="button" data-attack-building><i class="ico-act" style="background-image:var(--icon-act-attack)"></i>Angreifen</button></div>`;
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
      <i class="ico-art" style="background-image:var(--icon-${b.type})" aria-hidden="true"></i>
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
          <i class="ico-art" style="background-image:var(--icon-${t})" aria-hidden="true"></i>
          <span class="tn">${u.name}</span>
          <span class="tc">${shortCost(u.cost)}</span>
          ${locked ? `<span class="lock">${AGES[u.age - 1].short}</span>` : ''}
        </button>`;
      }).join('');
      parts.push(`<div class="sub-title">Ausbilden</div><div class="train-grid">${rows}</div>`);
      if (b.queue.length) {
        parts.push(`<div class="queue">${b.queue.map((q, i) => `<button type="button" class="q-item" data-cancel-queue="${i}" title="Abbrechen">
          <i class="ico-art" style="background-image:var(--icon-${q.type})"></i><i class="qp"><b style="width:${(q.progress / q.time) * 100}%"></b></i></button>`).join('')}</div>`);
      }
    }
    if (b.researches?.length) {
      const rows = b.researches.map(t => {
        const tech = TECHS[t];
        const done = player.techs.has(t);
        const running = b.research && b.research.id === t;
        const locked = tech.age > player.age;
        return `<button type="button" class="train-btn${canAfford(player.res, tech.cost) && !done && !locked ? '' : ' poor'}" data-research="${t}"${done || locked ? ' disabled' : ''} title="${tech.desc}">
          <i class="ico-art" style="background-image:var(--icon-tech)" aria-hidden="true"></i>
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
        parts.push(`<div class="quick-actions"><button type="button" data-rally><i class="ico-act" style="background-image:var(--icon-act-rally)"></i>Sammelpunkt setzen</button><button type="button" data-goto>Zentrieren</button></div>`);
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

/**
 * Zuwachs je Rohstoff anzeigen: kurz aufblitzen, wenn etwas dazukommt oder
 * ausgegeben wird. So sieht man, dass die Siedlung wirklich arbeitet.
 */
const resShown = {};
const resPulse = {};
function flashResource(key, from, to) {
  const el = els.delta && els.delta[key];
  if (!el) return;
  const diff = to - from;
  const p = resPulse[key] || (resPulse[key] = { at: 0, text: '', kind: '' });
  if (Math.abs(diff) < 1) {
    if (performance.now() - p.at > 400 && el.textContent) el.textContent = '';
    return;
  }
  if (performance.now() - p.at < 260) return;    // nicht bei jedem Tick flackern
  p.at = performance.now();
  const sign = diff > 0 ? '+' : '−';
  const text = `${sign}${Math.abs(Math.round(diff))}`;
  if (el.textContent !== text) el.textContent = text;
  el.classList.remove('up', 'down');
  void el.offsetWidth;
  el.classList.add(diff > 0 ? 'up' : 'down');
  const row = el.parentElement;
  row.classList.remove('bump-up', 'bump-down');
  void row.offsetWidth;
  row.classList.add(diff > 0 ? 'bump-up' : 'bump-down');
}

function updateHud() {
  const g = ui.game;
  if (!g) return;
  const res = g.human.res;
  const now = performance.now();
  for (const key of RESOURCES) {
    const value = Math.floor(res[key]);
    const text = value.toString();
    if (els.res[key].textContent !== text) {
      const prev = resShown[key];
      if (prev !== undefined && Math.abs(value - prev) >= 1) flashResource(key, prev, value);
      resShown[key] = value;
      els.res[key].textContent = text;
    } else if (resShown[key] === undefined) {
      resShown[key] = value;
    }
  }
  // Feind in Sicht: Anzahl der Feinde, die gerade in der Nähe eigener Sachen
  // stehen, plus Richtung von der Kameramitte. Ein Klick springt hin.
  if (els.enemyStat) {
    if (!ui.enemyAt || now - ui.enemyAt > 400) {
      ui.enemyAt = now;
      let count = 0, sx = 0, sy = 0, closest = Infinity;
      const targets = g.buildings.filter(b => b.player === 0).concat(g.units.filter(u => u.player === 0));
      for (const u of g.units) {
        if (u.player === 0) continue;
        let near = false;
        for (const t of targets) {
          const d = Math.hypot(t.x - u.x, t.y - u.y);
          if (d < 12 || (u.state === 'attacking' && d < 16)) { near = true; break; }
        }
        if (!near) continue;
        count++;
        sx += u.x; sy += u.y;
        closest = Math.min(closest, Math.hypot(u.x - ui.camera.x, u.y - ui.camera.y));
      }
      ui.enemyThreat = count ? { count, x: sx / count, y: sy / count, closest } : null;
    }
    const threat = ui.enemyThreat;
    els.enemyStat.hidden = !threat;
    if (threat) {
      if (els.enemyText.textContent !== String(threat.count)) els.enemyText.textContent = String(threat.count);
      els.enemyStat.classList.toggle('urgent', threat.closest < 14);
      if (els.enemyDir) {
        const ang = Math.atan2(threat.y - ui.camera.y, threat.x - ui.camera.x);
        els.enemyDir.style.transform = `rotate(${(ang * 180) / Math.PI + 90}deg)`;
      }
      els.enemyStat.title = `Feind in Sicht: ${threat.count} Einheiten — anklicken, um dorthin zu springen`;
    }
  }

  if (!ui.squadAt || now - ui.squadAt > 500) {
    ui.squadAt = now;
    renderSquads();
  }

  // Idle-Zähler: zeigt an, wie viele Dorfbewohner nichts tun.
  if (els.idleCount) {
    if (!ui.idleAt || now - ui.idleAt > 700) {
      ui.idleAt = now;
      ui.idleUnits = g.units.filter(u => u.player === 0 && u.type === 'villager' && !u.order).length;
    }
    const n = ui.idleUnits || 0;
    if (els.idleCount.textContent !== String(n)) els.idleCount.textContent = String(n);
    els.idleCount.hidden = n === 0;
  }
  if (!els.pop || !els.age || !els.clock) return;
  const pop = g.populationInfo();
  els.pop.textContent = `${pop.used}/${pop.cap}`;
  els.pop.parentElement.classList.toggle('full', pop.used >= pop.cap);
  els.age.textContent = AGES[g.human.age - 1].short;
  els.clock.textContent = formatClock(g.time);
  const phase = dayPhaseLabel(g.time);
  if (els.phase && els.phase.textContent !== phase) {
    // Weicher Wechsel: der Name blendet kurz auf, statt hart umzuspringen.
    els.phase.textContent = phase;
    const stat = els.phase.parentElement;
    if (stat) {
      stat.classList.remove('phase-on');
      void stat.offsetWidth;
      stat.classList.add('phase-on');
    }
  }
  if (phase !== ui.musicPhase) {
    ui.musicPhase = phase;
    music.setPhase(phase);
  }
  if (phase !== ui.lastPhase) {
    ui.lastPhase = phase;
    try {
      const url = canvasDataUrl(buildPhaseGlyph(phase));
      if (url) els.phase?.parentElement?.querySelector('.ico-act')?.style.setProperty('background-image', `url("${url}")`);
    } catch {}
  }
}

let lastPanelRefresh = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - (ui.lastFrame || now)) / 1000);
  ui.lastFrame = now;
  ui.fps = ui.fps * 0.9 + (1 / Math.max(dt, 0.001)) * 0.1;
  const g = ui.game;
  if (!g) return;

  // Kamera per Tastatur: die Pfeile laufen in Bildschirmrichtung. In der
  // Schrägansicht heißt „nach rechts" eine Bewegung, bei der sich beide
  // Weltachsen ändern — vorher lief „rechts" schräg über den Bildschirm.
  let kx = 0, ky = 0;
  if (keys.has('arrowleft') || keys.has('a')) kx -= 1;
  if (keys.has('arrowright') || keys.has('d')) kx += 1;
  if (keys.has('arrowup') || keys.has('w')) ky -= 1;
  if (keys.has('arrowdown') || keys.has('s')) ky += 1;
  if (kx || ky) {
    const len = Math.hypot(kx, ky) || 1;
    const speed = 700 * dt;           // Bildpunkte je Bild, in Bildschirmrichtung
    // Pfeil nach rechts soll die Sicht nach rechts schieben (Inhalt läuft
    // links heraus) — deshalb umgekehrt zum Ziehen der Karte.
    panBy((-kx / len) * speed, (-ky / len) * speed);
  }

  // Kameraflug zum Partiebeginn (Einstellung „Kamera fliegt zum Dorf“).
  if (ui.flyTo) {
    const fly = ui.flyTo;
    fly.t = Math.min(1, fly.t + dt / fly.dur);
    const k = fly.t < 0.5 ? 2 * fly.t * fly.t : 1 - Math.pow(-2 * fly.t + 2, 2) / 2;
    ui.camera.x = ui.camera.x + (fly.x - ui.camera.x) * Math.min(1, k * 0.24);
    ui.camera.y = ui.camera.y + (fly.y - ui.camera.y) * Math.min(1, k * 0.24);
    ui.camera.zoom = ui.camera.zoom + (fly.zoom - ui.camera.zoom) * Math.min(1, k * 0.18);
    if (fly.t >= 1) { ui.camera.zoom = fly.zoom; ui.flyTo = null; }
  }

  // Rütteln und Blitz klingen schnell ab.
  if (ui.shake > 0) ui.shake = Math.max(0, ui.shake - dt * 2.4);
  if (ui.flash > 0) ui.flash = Math.max(0, ui.flash - dt * 3.2);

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
  // Zeichenzeit messen: so lässt sich trennen, ob eine niedrige Bildrate vom
  // Zeichnen je Bild kommt oder von der Umgebung (kalter Cache, CI-Rechner).
  const tRender0 = performance.now();
  render(now);
  ui.renderMs = ui.renderMs == null ? (performance.now() - tRender0)
    : ui.renderMs * 0.9 + (performance.now() - tRender0) * 0.1;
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


// ------------------------------------------------------------------ Tagebuch
// Ein Fenster für alles, was man im Spiel wissen will: was passiert ist
// (Chronik), was sich geändert hat (Patchnotes), was klemmt (Fehler) und was
// passiert, wenn das Spiel im Hintergrund läuft (Sparmodus).

let journalTab = 'log';
let afkState = loadAfk();
let afkWatch = null;

function fmtDateTime(ms) {
  try {
    return new Date(ms).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}

function openJournal(tab = journalTab) {
  journalTab = tab;
  els.journal.hidden = false;
  ui.journalOpen = true;
  ui.paused = true;
  renderJournal();
}

function closeJournal() {
  els.journal.hidden = true;
  ui.journalOpen = false;
  if (ui.running && !ui.game?.gameOver) ui.paused = false;
}

function renderJournal() {
  const body = els.journalBody;
  if (!body) return;
  els.journal.querySelectorAll('.jt').forEach(b => {
    const on = b.dataset.tab === journalTab;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  if (journalTab === 'log') body.innerHTML = journalLogHtml();
  else if (journalTab === 'settings') body.innerHTML = journalSettingsHtml();
  else if (journalTab === 'patch') body.innerHTML = journalPatchHtml();
  else if (journalTab === 'bugs') body.innerHTML = journalBugsHtml();
  else if (journalTab === 'afk') body.innerHTML = journalAfkHtml();
  else body.innerHTML = journalAboutHtml();
  bindJournalEvents();
  updateBugBadge();
}

// Chronik: die letzten Meldungen des Spiels, neueste zuerst.
function journalLogHtml() {
  const entries = readLog().slice().reverse();
  const g = ui.game;
  const head = `<h3>Chronik</h3>
    <p>Was in dieser und den letzten Sitzungen passiert ist. Die Liste bleibt im
    Browser gespeichert, damit ein Absturz nicht alles vergisst.</p>`;
  if (!entries.length) {
    return head + '<p><small>Noch nichts eingetragen. Baue dein erstes Haus oder schicke Dorfbewohner zum Holz.</small></p>';
  }
  const zh = (t) => {
    const m = Math.floor(t / 60), s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };
  const rows = entries.map(e => {
    const stamp = e.game != null ? zh(e.game) : fmtDateTime(e.t);
    return `<li class="k-${e.kind}"><time>${stamp}</time><span>${escapeHtml(e.text)}</span></li>`;
  }).join('');
  return head + `<ul class="log-list">${rows}</ul>`
    + `<div class="journal-actions" style="margin-top:12px">
        <button type="button" data-j="clear-log" class="ghost">Chronik leeren</button>
      </div>`
    + (g ? `<p style="margin-top:12px"><small>Aktuelle Partie: ${formatClock(g.time)} · ${AGES[g.human.age - 1].name} · Schwierigkeit ${(DIFFICULTIES[g.difficultyId] || {}).name || g.difficultyId}</small></p>` : '');
}

// Beschriftung der Änderungsarten in den Patchnotes.
const KIND_LABEL = { neu: 'Neu', besser: 'Besser', fix: 'Behoben', weg: 'Entfernt' };

// Patchnotes: was sich in welcher Fassung geändert hat.
function journalPatchHtml() {
  const seen = seenVersion();
  const list = CHANGELOG.map((v, idx) => {
    const current = v.version === APP_VERSION;
    const fresh = seen ? CHANGELOG.slice(0, idx).some(x => x.version === seen) : true;
    const items = v.entries.map(([kind, text]) =>
      `<li class="t-${kind}"><i>${escapeHtml(KIND_LABEL[kind] || kind)}</i><span>${escapeHtml(text)}</span></li>`).join('');
    return `<section class="patch${current ? ' current' : ''}${fresh && !current ? '' : ''}">
      <div class="patch-head">
        <b>Fassung ${v.version}</b>
        <span>${escapeHtml(v.name)}</span>
        <small>${v.date}</small>
        ${current ? '<em class="patch-tag">läuft gerade</em>' : ''}
      </div>
      <ul>${items}</ul>
    </section>`;
  }).join('');
  const missing = unseenCount();
  return `<h3>Patchnotes</h3>
    <p>Du spielst <b>Fassung ${APP_VERSION} · ${APP_VERSION_NAME}</b>.
    ${missing > 0 ? `Seit deinem letzten Besuch ${missing === 1 ? 'ist eine Fassung' : `sind ${missing} Fassungen`} dazugekommen.` : 'Du bist auf dem neuesten Stand.'}</p>
    ${list}`;
}

// Fehlerbericht: gesammelte Laufzeitfehler und eigene Meldungen.
function journalBugsHtml() {
  const bugs = readBugs();
  const open = bugs.filter(b => b.open);
  const rows = bugs.length ? bugs.slice().reverse().map(b => `
    <li class="${b.open ? '' : 'done'}">
      <b>${escapeHtml(b.text)}</b>
      <span class="pill">${b.open ? 'offen' : 'erledigt'}${b.count > 1 ? ` · ${b.count}×` : ''}</span>
      <small>${escapeHtml(b.detail || 'ohne Ort')} · ${fmtDateTime(b.last)} · ${b.version}</small>
      ${b.open ? `<button type="button" class="ghost" data-j="close-bug" data-id="${b.id}" style="grid-column:1/-1;justify-self:start;padding:4px 10px;border-radius:7px;border:1px solid #ffffff26;background:#ffffff0a;font-size:11.5px">als erledigt markieren</button>` : ''}
    </li>`).join('') : '<li><b>Keine Fehler gesammelt.</b><span class="pill">sauber</span><small>Wenn etwas klemmt, steht es hier.</small></li>';
  return `<h3>Fehlerbericht</h3>
    <p>Das Spiel schreibt Laufzeitfehler hierher, statt sie nur in der Konsole zu
    verstecken. ${open.length ? `<b>${open.length} offen.</b>` : 'Zurzeit ist nichts offen.'}</p>
    <ul class="bug-list">${rows}</ul>
    <h3 style="margin-top:14px">Etwas melden</h3>
    <textarea id="bug-text" placeholder="Was ist passiert? Zum Beispiel: Karte lässt sich mit dem Finger nicht verschieben." aria-label="Fehlerbeschreibung"></textarea>
    <div class="journal-actions">
      <button type="button" class="primary" data-j="send-bug">Bericht speichern</button>
      <button type="button" class="ghost" data-j="clear-bugs">Liste leeren</button>
    </div>
    <p style="margin-top:10px"><small>Der Bericht bleibt auf diesem Gerät. Zusätzlich werden automatisch
    Meldungen von JavaScript-Fehlern gesammelt (mit Datei und Zeile).</small></p>`;
}

// Sparmodus: was passiert, wenn das Spiel im Hintergrund läuft.
// Einstellungen: dieselben Schalter wie im Startbildschirm, mitten im Spiel.
function journalSettingsHtml() {
  return `<h3>Einstellungen</h3>
    <p>Alles wird sofort übernommen und in diesem Browser gespeichert. Die
    Lautstärke lässt sich mit den Reglern fein stellen; Musik ist ein ruhiger,
    erzeugter Klangteppich.</p>
    <div id="journal-settings">${settingsHtml(settings)}</div>
    <div class="journal-actions">
      <button type="button" data-j="reset-settings" class="ghost">Auf Standard zurücksetzen</button>
      <button type="button" data-j="replay-intro" class="ghost">Vorspann ansehen</button>
      <button type="button" data-j="close-journal" class="primary">Zurück ins Spiel</button>
    </div>
    <p style="margin-top:10px"><small>Der Vorspann läuft beim Start einer neuen Partie. Mit
    „Vorspann ansehen“ siehst du ihn sofort.</small></p>`;
}

function journalAfkHtml() {
  const total = Math.round(afkState.totalAway || 0);
  const cap = ui.afkCap ?? 600;
  return `<h3>Sparmodus</h3>
    <p>Läuft das Spiel im Hintergrund oder schläft das Gerät, sammelt der Sparmodus
    die Zeit und rechnet sie beim Zurückkommen in wenigen großen Schritten nach.
    So bleibt der Akku geschont und nichts läuft unkontrolliert weiter.</p>
    <dl class="kv">
      <dt>Insgesamt abwesend</dt><dd>${formatClock(total)}</dd>
      <dt>Sitzungen</dt><dd>${afkState.sessions || 0}</dd>
      <dt>Nachrechnen pro Rückkehr</dt><dd>höchstens ${Math.round(cap / 60)} Minuten Spielzeit</dd>
      <dt>Pause bei verstecktem Reiter</dt><dd>automatisch</dd>
    </dl>
    <div class="switch">
      <input type="checkbox" id="afk-toggle" ${ui.afkEnabled !== false ? 'checked' : ''}>
      <label for="afk-toggle"><b>Sparmodus aktiv</b><small>Ohne Haken läuft die Simulation im Hintergrund weiter.</small></label>
    </div>
    <div class="journal-actions">
      <button type="button" data-j="afk-reset" class="ghost">Zähler zurücksetzen</button>
    </div>
    <p style="margin-top:12px"><small>Tipp: Das Spiel speichert zusätzlich jede Minute und beim Verlassen des Tabs.</small></p>`;
}

function journalAboutHtml() {
  const g = ui.game;
  return `<h3>Über Stein &amp; Stahl</h3>
    <p><b>Fassung ${APP_VERSION} · ${APP_VERSION_NAME}</b></p>
    <dl class="kv">
      <dt>Spiel</dt><dd>Echtzeit-Strategie, Solo gegen die KI</dd>
      <dt>Steuerung Handy</dt><dd>Ziehen bewegt die Karte, Tippen wählt, Doppeltipp wählt alle Einheiten in der Nähe, lange drücken und ziehen spannt einen Auswahlrahmen auf.</dd>
      <dt>Steuerung Desktop</dt><dd>Ziehen wählt einen Rahmen, Rechtsklick gibt Befehle, Mausrad zoomt.</dd>
      <dt>Bildrate</dt><dd>${Math.round(ui.fps || 0)} fps</dd>
      ${g ? `<dt>Partie</dt><dd>${formatClock(g.time)} · Karte ${g.size}×${g.size}</dd>` : ''}
      <dt>Speicherstand</dt><dd>${hasSave() ? 'vorhanden' : 'keiner'}</dd>
    </dl>
    <div class="journal-actions">
      <button type="button" data-j="save-now" class="primary">Jetzt speichern</button>
      <button type="button" data-j="help" class="ghost">Steuerung</button>
    </div>`;
}

function updateBugBadge() {
  if (!els.bugBadge) return;
  const open = readBugs().filter(b => b.open).length;
  els.bugBadge.hidden = open === 0;
  els.bugBadge.textContent = String(open);
}

function bindJournalEvents() {
  const body = els.journalBody;
  body.querySelectorAll('[data-j]').forEach(btn => btn.addEventListener('click', () => {
    const what = btn.dataset.j;
    if (what === 'clear-log') { clearLog(); addLog('info', 'Chronik geleert.'); renderJournal(); }
    else if (what === 'send-bug') {
      const field = body.querySelector('#bug-text');
      const text = (field?.value || '').trim();
      if (!text) { toast('Bitte kurz beschreiben, was klemmt.', 'error'); return; }
      reportBug(text, `manuell · ${ui.game ? formatClock(ui.game.time) : 'ohne Partie'}`);
      addLog('info', `Fehler gemeldet: ${text}`);
      renderJournal();
      toast('Bericht gespeichert.');
    } else if (what === 'close-bug') {
      closeBug(btn.dataset.id);
      renderJournal();
    } else if (what === 'clear-bugs') { clearBugs(); renderJournal(); }
    else if (what === 'afk-reset') {
      afkState = { lastSeen: Date.now(), totalAway: 0, sessions: 0 };
      saveAfk(afkState);
      renderJournal();
    } else if (what === 'save-now') { saveGame(); }
    else if (what === 'help') { closeJournal(); showMenu('help'); }
    else if (what === 'reset-settings') {
      settings = resetSettings();
      ui.soundOn = !!settings.soundOn;
      settings = persistSettings(settings);
      ui.settings = settings;
      applySettings();
      renderJournal();
      toast('Einstellungen zurückgesetzt.');
    } else if (what === 'replay-intro') {
      closeJournal();
      if (intro) intro.play(0);
    } else if (what === 'close-journal') closeJournal();
  }));
  const box = body.querySelector('#journal-settings');
  if (box) {
    bindSettings(box, (key, value) => {
      applySetting(key, value);
      syncSettings(body.querySelector('#journal-settings'), settings);
      if (key === 'soundOn' && ui.soundOn) sfx.click();
    });
  }
  body.querySelector('#afk-toggle')?.addEventListener('change', ev => {
    ui.afkEnabled = ev.target.checked;
    toast(ui.afkEnabled ? 'Sparmodus an.' : 'Sparmodus aus.');
  });
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

// ------------------------------------------------------------- Sparmodus
// Zwei Wege: Seite ist unsichtbar (Tab weg) oder Gerät schläft. Beim Zurück­
// kommen wird die Zeit gedeckelt nachgerechnet — die Siedlung soll weiterlaufen,
// aber nicht über Nacht zum Trümmerhaufen werden.

const AFK_CAP = 600; // höchstens 10 Minuten Spielzeit pro Rückkehr

function setupSparmodus() {
  ui.afkEnabled = true;
  ui.afkCap = AFK_CAP;
  afkState.lastSeen = afkState.lastSeen || Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!ui.afkEnabled) return;
      afkState.lastSeen = Date.now();
      saveAfk(afkState);
      saveGame();
      if (ui.running) ui.paused = true;
    } else {
      const away = awaySeconds(afkState, Date.now(), AFK_CAP);
      afkState.totalAway = (afkState.totalAway || 0) + away;
      afkState.sessions = (afkState.sessions || 0) + 1;
      afkState.lastSeen = Date.now();
      saveAfk(afkState);
      const g = ui.game;
      if (ui.afkEnabled && g && ui.running && !g.gameOver && away > 4) {
        // In wenigen großen Schritten nachrechnen: schnell und ohne Sprünge
        // in der Wegfindung.
        const steps = 24;
        for (let i = 0; i < steps; i++) g.update(away / steps);
        toast(`Willkommen zurück — ${formatClock(away)} nachgerechnet.`);
        addLog('info', `Sparmodus: ${formatClock(away)} nachgerechnet.`, { gameTime: g.time });
      }
      if (ui.running && !ui.game?.gameOver) ui.paused = false;
      ui.lastFrame = 0;
    }
  });
  // Sicherheitsnetz: alle 20 Sekunden den Zeitstempel festhalten, damit ein
  // Absturz nicht mehr als diese Spanne kostet.
  if (afkWatch) clearInterval(afkWatch);
  afkWatch = setInterval(() => {
    if (document.hidden) return;
    afkState.lastSeen = Date.now();
    saveAfk(afkState);
  }, 20000);
}

// ------------------------------------------------------------------ Menü / Spielablauf

function showMenu(mode = 'start') {
  els.overlay.hidden = false;
  // Eine laufende Partie bleibt lauffähig, nur angehalten: sonst würde
  // „Weiterspielen“ die Simulation für immer einfrieren.
  const live = !!(ui.game && !ui.game.gameOver);
  ui.running = live;
  ui.paused = true;
  ui.menuMode = mode;
  music.stop();
  renderMenuScene();
  installBugCatcher(window);
  setupSparmodus();
  if (!ui.bootLogged) {
    ui.bootLogged = true;
    addLog('info', `Spiel gestartet — Fassung ${APP_VERSION} „${APP_VERSION_NAME}“.`);
  }
  if (settings.difficulty) ui.lastDifficulty = settings.difficulty;
  const diffKey = settings.difficulty || 'normal';
  const mapKey = settings.mapType || ui.lastMapType || 'tal';
  const running = ui.game && !ui.game.gameOver;
  const neverBox = introEl?.querySelector('[data-intro-never]');
  if (neverBox) neverBox.checked = !settings.introOn;
  if (mode === 'start') {
    els.menuCard.classList.add('menu-start');
    els.menuCard.innerHTML = `
      <div class="menu-logo"><canvas id="menu-logo" aria-label="Sturm über dem Tal"></canvas></div>
      <!-- Mitte: gemaltes Wappen und ein Bild aus dem Vorspann. Vorher stand
           dort nach der Wortmarke nur leerer Grund. -->
      <figure class="menu-hero">
        <img class="hero-art" src="assets/art/intro-2-felling.jpg" alt="" aria-hidden="true" decoding="async">
        <canvas id="menu-emblem" class="menu-emblem" aria-hidden="true"></canvas>
      </figure>
      <p class="kicker"><span class="kick-name">${APP_VERSION_NAME}</span><span class="kick-kind">· Echtzeit-Strategie</span></p>
      <p class="tagline">Baue deine Siedlung, sammle Rohstoffe, bilde ein Heer und schlage den Feind, bevor er dich findet.</p>

      <nav class="menu-hall" aria-label="Hauptmenü">
        ${running ? `<button type="button" class="hall primary" data-resume><i class="hall-ico" aria-hidden="true"></i><span><b>Weiterspielen</b><small>${formatClock(ui.game.time)} gespielt</small></span></button>` : ''}
        <button type="button" class="hall${running ? '' : ' primary'}" data-new data-hall="spiel"><i class="hall-ico" aria-hidden="true"></i><span><b>Neue Partie</b><small>Ein Tal, ein Dorf, ein Feind</small></span></button>
        <button type="button" class="hall" data-continue ${hasSave() ? '' : 'disabled'}><i class="hall-ico" aria-hidden="true"></i><span><b>Fortsetzen</b><small>${hasSave() ? 'Gespeicherten Stand laden' : 'Kein Spielstand vorhanden'}</small></span></button>
        <button type="button" class="hall" data-settings><i class="hall-ico" aria-hidden="true"></i><span><b>Einstellungen</b><small>Ton, Grafik, Bedienung</small></span></button>
        <button type="button" class="hall" data-help><i class="hall-ico" aria-hidden="true"></i><span><b>Steuerung</b><small>Tasten und Gesten</small></span></button>
        <button type="button" class="hall" data-journal-menu><i class="hall-ico" aria-hidden="true"></i><span><b>Tagebuch</b><small>Chronik und Patchnotes</small></span></button>
      </nav>

      <p class="menu-tip"><b>Tipp</b> Erst Dorfbewohner auf Holz und Beeren schicken, dann Häuser bauen.</p>

      <div class="menu-load" aria-hidden="true"><b>Lade Siedlung</b><i data-load-bar></i></div>

      <section class="menu-shield" aria-label="Schwierigkeit und Tipp">
        <div class="shield-plate">
          <p class="shield-title">Schwierigkeit</p>
          <div class="diff-row" role="radiogroup" aria-label="Schwierigkeit">
            ${Object.values(DIFFICULTIES).map(d => `<button type="button" class="${d.id === diffKey ? 'on' : ''}" data-diff="${d.id}" role="radio" aria-checked="${d.id === diffKey}"><b>${d.name}</b><small>${d.desc}</small></button>`).join('')}
          </div>
        </div>
        <div class="shield-plate map-plate">
          <p class="shield-title">Karte</p>
          <div class="diff-row map-row" role="radiogroup" aria-label="Karte">
            ${Object.values(MAP_TYPES).map(m => `<button type="button" class="${m.id === mapKey ? 'on' : ''}" data-map="${m.id}" role="radio" aria-checked="${m.id === mapKey}"><b>${m.name}</b><small>${m.size}×${m.size} · ${m.players} Völker</small></button>`).join('')}
          </div>
        </div>
        <p class="shield-tip"><b>Tipp</b> Erst Dorfbewohner auf Holz und Beeren schicken, dann Häuser bauen.</p>
      </section>

      <div class="menu-corner">
        <button type="button" class="sound-toggle" data-sound aria-pressed="${ui.soundOn}"><i class="ico-act" style="background-image:var(--icon-act-${ui.soundOn ? 'sound-on' : 'sound-off'})"></i>${ui.soundOn ? 'Ton an' : 'Ton aus'}</button>
        <p class="menu-foot"><span class="menu-version">Fassung ${APP_VERSION}</span> · <a href="#" data-whatsnew>Was ist neu?</a> · <a href="#" data-journal>Patchnotes</a></p>
        <p class="menu-foot"><a href="../index.html">← Spielebibliothek</a></p>
      </div>`;
    paintMenuEmblem();
    paintMenuLogo(true);
    fillMenuLoad();
  }
  if (mode !== 'start') els.menuCard.classList.remove('menu-start');
  if (mode === 'settings') {
    els.menuCard.innerHTML = `
      <p class="kicker">EINSTELLUNGEN</p>
      <h1>Einrichten</h1>
      <p class="tagline">Ton, Grafik, Spiel und Bedienung. Alles wird sofort übernommen und bleibt in diesem Browser gespeichert.</p>
      <div class="menu-settings" id="menu-settings">${settingsHtml(settings)}</div>
      <div class="settings-foot">
        <button type="button" class="primary" data-back>Fertig</button>
        <button type="button" data-reset-settings>Zurücksetzen</button>
      </div>`;
    bindMenuSettings();
  }
  if (mode === 'help') {
    els.menuCard.innerHTML = `
      <p class="kicker">STEUERUNG</p>
      <h1>So spielst du</h1>
      <ul class="help-list">
        <li><b>Linksklick</b> Einheit/Gebäude wählen, <b>Ziehen</b> mehrere wählen.</li>
        <li><b>Handy:</b> Ziehen bewegt die Karte, Tippen wählt, <b>Doppeltipp</b> wählt alle Einheiten in der Nähe, <b>lange drücken und ziehen</b> spannt einen Auswahlrahmen auf, zwei Finger zoomen.</li>
        <li><b>J</b> öffnet das Tagebuch mit Chronik, Patchnotes, Fehlerbericht, Einstellungen und Sparmodus.</li>
        <li><b>Rechtsklick</b> Bewegen, Sammeln, Bauen oder Angreifen.</li>
        <li><b>WASD / Pfeile</b> Kamera, <b>Mausrad</b> zoomen, <b>H</b> zum Dorfzentrum.</li>
        <li><b>B</b> Baumenü, <b>.</b> nächster müßiger Dorfbewohner, <b>Alt+1…9</b> Gruppen.</li>
        <li><b>Leertaste</b> Pause, <b>+/-</b> Spieltempo.</li>
        <li><b>Ziel:</b> Zerstöre das feindliche Dorfzentrum — oder baue das Weltwunder.</li>
      </ul>
      <div class="menu-actions"><button type="button" class="primary" data-back>Zurück</button></div>`;
  }
  if (mode === 'victory' || mode === 'defeat') {
    const win = mode === 'victory';
    // Ohne Partie gibt es nichts zu feiern — dann zurück zum Startbildschirm.
    if (!ui.game) { showMenu('start'); return; }
    els.menuCard.innerHTML = `
      <div class="menu-art-wide"><img id="menu-keyart" class="keyart" alt="" aria-hidden="true"><span class="menu-badge">${win ? 'Sieg' : 'Niederlage'}</span></div>
      <div class="menu-logo small"><canvas id="menu-logo" aria-label="Stein &amp; Stahl"></canvas></div>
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
    paintMenuKeyArt(win ? 'victory' : 'defeat');
    paintMenuLogo(false);
  }
  bindMenuEvents();
}

/**
 * Wortmarke im Startbildschirm. Beim ersten Anzeigen läuft die Animation
 * einmal durch (Amboss, Schlag, Buchstaben), danach steht sie still.
 */
let menuLogoAnim = 0;
let menuLogoStarted = false;
function paintMenuLogo(animate = false) {
  const cv = document.getElementById('menu-logo');
  if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(280, cv.clientWidth || 620);
  // Der Puffer ist absichtlich höher als die Anzeigefläche: die Anzeige
  // beschneidet nichts, die Schrift darf unten etwas Luft haben, ohne
  // abgeschnitten zu werden.
  const shown = cv.clientHeight || Math.max(90, Math.round(w * 0.36));
  // Zeichenfläche MUSS die angezeigte Höhe haben. Vorher war sie 1,26-mal
  // höher als das Feld; der Browser hat das Bild dadurch zusammengedrückt und
  // die Wortmarke plattgedrückt („ausgewaschen" auf dem Foto).
  const h = Math.round(shown);
  cv.width = Math.floor(w * dpr);
  cv.height = Math.floor(h * dpr);
  const c = cv.getContext('2d');
  if (!c) return;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  // Zwei Textzeilen statt drawLogo: der volle Titel würde in einem Feld von
  // 92 Punkten Höhe auf Briefmarkengröße schrumpfen. Hier bekommt jede Zeile
  // ihre eigene Versalhöhe — groß, ruhig, mittig wie auf einer Titeltafel.
  const zeilen = ['STURM ÜBER', 'DEM TAL'];
  const draw = (t) => {
    c.clearRect(0, 0, w, h);
    try {
      const k = !Number.isFinite(t) || t >= LOGO_DURATION ? 1 : Math.min(1, t / 1100);
      c.globalAlpha = 0.25 + 0.75 * k;
      // Beide Zeilen zusammen müssen in die Höhe passen, sonst schneidet das
      // Canvas die zweite Zeile an (auf dem Handy ragte „DEM TAL" in die
      // Zeile darunter).
      const capGross = Math.min(h * 0.40, w * 0.115);
      const capKlein = capGross * 0.78;
      const tracking = 0.16;
      // Zeile 1 groß in Gold, Zeile 2 etwas kleiner — liest sich wie ein
      // Buchtitel und bleibt auch auf dem Handy lesbar.
      const z1 = zeilen[0], z2 = zeilen[1];
      const w1 = measureWord(z1, capGross, tracking);
      drawWord(c, z1, (w - w1) / 2, h * 0.04, capGross, { tracking });
      const w2 = measureWord(z2, capKlein, tracking);
      drawWord(c, z2, (w - w2) / 2, h * 0.04 + capGross * 1.30, capKlein, { tracking });
      c.globalAlpha = 1;
    } catch (err) { console.warn('Logo', err); }
  };
  if (menuLogoAnim) { cancelAnimationFrame(menuLogoAnim); menuLogoAnim = 0; }
  if (!animate && menuLogoStarted) { draw(Infinity); return; }
  menuLogoStarted = true;
  let frames = 0;
  const t0 = performance.now();
  const step = (now) => {
    frames++;
    if (!cv.isConnected) { menuLogoAnim = 0; return; }
    const t = now - t0;
    draw(t);
    if (t < LOGO_DURATION + 260) menuLogoAnim = requestAnimationFrame(step);
    else { menuLogoAnim = 0; draw(Infinity); }
  };
  menuLogoAnim = requestAnimationFrame(step);
  setTimeout(() => { if (!frames && cv.isConnected) draw(Infinity); }, 220);
}

/**
 * Wappen neben der Wortmarke: ein Schild mit Amboss und gekreuztem Hammer —
 * das Zeichen des Spiels, größer und in Metalloptik.
 */
/**
 * Wappen im Menü: das gemalte Schild aus assets/art/emblem-512.png.
 *
 * Vorher zeichnete diese Stelle ein Canvas-Schild mit Hammer und Amboss —
 * sauber, aber ohne Leben. Jetzt steht dort das gemalte Wappen; der Canvas
 * bleibt als Rückfall, falls das Bild nicht lädt (Offline, alter Stand).
 */
let emblemState = 'idle';   // 'idle' | 'ok' | 'fail'
function paintMenuEmblem() {
  const cv = document.getElementById('menu-emblem');
  if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(64, cv.clientWidth || 120);
  const h = Math.max(80, cv.clientHeight || 150);
  if (!cv.width || Math.abs(cv.width - w * dpr) > 1) {
    cv.width = Math.floor(w * dpr);
    cv.height = Math.floor(h * dpr);
  }
  const c = cv.getContext('2d');
  if (!c) return;
  const drawFallback = () => {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#3a2614';
    c.beginPath();
    c.moveTo(w * 0.5, h * 0.04);
    c.bezierCurveTo(w * 0.9, h * 0.1, w * 0.96, h * 0.5, w * 0.5, h * 0.98);
    c.bezierCurveTo(w * 0.04, h * 0.5, w * 0.1, h * 0.1, w * 0.5, h * 0.04);
    c.fill();
    c.strokeStyle = '#c9a04a';
    c.lineWidth = Math.max(2, w * 0.04);
    c.stroke();
    c.fillStyle = '#f0d38a';
    c.fillRect(w * 0.42, h * 0.3, w * 0.16, h * 0.34);
    c.fillRect(w * 0.3, h * 0.58, w * 0.4, h * 0.1);
  };
  if (emblemState === 'fail') { drawFallback(); return; }
  if (emblemState === 'ok') return;
  const img = new Image();
  img.onload = () => {
    emblemState = 'ok';
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    // Quadratisch einpassen: die CSS-Maske rundet die Ecken aus, ein
    // verzerrtes Bild bleibt aber verzerrt.
    const side = Math.max(w, h);
    c.drawImage(img, (w - side) / 2, (h - side) / 2, side, side);
  };
  img.onerror = () => { emblemState = 'fail'; drawFallback(); };
  // Kleine Fassung: die 3,4 MB große Originaldatei wäre auf dem Handy
  // unnötiger Ballast für ein 120 px großes Bild.
  img.src = new URL('assets/art/emblem-512.png', document.baseURI).href;
}

/**
 * Bild im Ergebnis-Fenster (Sieg oder Niederlage). Gemaltes Artwork statt
 * Canvas: die Titelfläche ist der erste Eindruck nach der Partie.
 */
function paintMenuKeyArt(variant = 'victory') {
  const img = document.getElementById('menu-keyart');
  if (!img) return;
  const file = variant === 'defeat' ? 'assets/art/intro-3-smoke.jpg' : 'assets/art/intro-4-banner.jpg';
  img.src = new URL(file, document.baseURI).href;
}

// Kleine Ladeanzeige: das Gelände der nächsten Partie wird vorbereitet.
function fillMenuLoad() {
  const bar = els.menuCard.querySelector('[data-load-bar]');
  if (!bar) return;
  let p = 0;
  const tick = () => {
    if (!bar.isConnected) return;
    p = Math.min(1, p + 0.07 + Math.random() * 0.11);
    bar.style.width = `${Math.round(p * 100)}%`;
    if (p < 1) setTimeout(tick, 90 + Math.random() * 120);
  };
  setTimeout(tick, 60);
}

// Einstellungen im Startbildschirm: ändert sofort, zeigt sofort.
function bindMenuSettings() {
  const box = document.getElementById('menu-settings');
  if (!box) return;
  bindSettings(box, (key, value) => {
    applySetting(key, value);
    syncSettings(box, settings);
    if (key === 'soundOn' && ui.soundOn) sfx.click();
    if (key === 'introOn' && value) {
      // Vorschau anbieten, damit man weiß, was man einschaltet.
      settings.introSeen = false;
      saveSettings();
    }
  });
  els.menuCard.querySelector('[data-reset-settings]')?.addEventListener('click', () => {
    settings = resetSettings();
    ui.soundOn = !!settings.soundOn;
    applySettings();
    saveSettings({});
    showMenu('settings');
    toast('Einstellungen zurückgesetzt.');
  });
}

function bindMenuEvents() {
  const card = els.menuCard;
  card.querySelectorAll('[data-diff]').forEach(btn => btn.addEventListener('click', () => {
    ui.lastDifficulty = btn.dataset.diff;
    card.querySelectorAll('[data-diff]').forEach(b => {
      b.classList.toggle('on', b === btn);
      b.setAttribute('aria-checked', b === btn ? 'true' : 'false');
    });
    saveSettings({ difficulty: btn.dataset.diff });
  }));
  card.querySelectorAll('[data-map]').forEach(btn => btn.addEventListener('click', () => {
    ui.lastMapType = btn.dataset.map;
    card.querySelectorAll('[data-map]').forEach(b => {
      b.classList.toggle('on', b === btn);
      b.setAttribute('aria-checked', b === btn ? 'true' : 'false');
    });
    saveSettings({ mapType: btn.dataset.map });
  }));
  card.querySelector('[data-new]')?.addEventListener('click', () => {
    if (ui.game && !ui.game.gameOver && !confirm('Laufende Partie verwerfen und neu starten?')) return;
    beginNewGame(ui.lastDifficulty || settings.difficulty || 'normal');
  });
  card.querySelector('[data-resume]')?.addEventListener('click', () => {
    els.overlay.hidden = true;
    ui.running = true;
    ui.paused = false;
    restartAutosave();
    if (settings.musicOn) music.start();
    ui.lastFrame = 0;
  });
  card.querySelector('[data-continue]')?.addEventListener('click', () => { if (!loadSave()) startNewGame('normal'); });
  card.querySelector('[data-help]')?.addEventListener('click', () => showMenu('help'));
  card.querySelector('[data-settings]')?.addEventListener('click', () => showMenu('settings'));
  card.querySelector('[data-journal-menu]')?.addEventListener('click', () => {
    els.overlay.hidden = true;
    openJournal('log');
  });
  card.querySelector('[data-sound]')?.addEventListener('click', ev => {
    applySetting('soundOn', !ui.soundOn);
    if (ui.soundOn) sfx.click();
    ev.currentTarget.innerHTML = `<i class="ico-act" style="background-image:var(--icon-act-${ui.soundOn ? 'sound-on' : 'sound-off'})"></i>${ui.soundOn ? 'Ton an' : 'Ton aus'}`;
    ev.currentTarget.setAttribute('aria-pressed', String(ui.soundOn));
    saveSettings();
  });
  card.querySelector('[data-back]')?.addEventListener('click', () => showMenu('start'));
  card.querySelector('[data-whatsnew]')?.addEventListener('click', ev => {
    ev.preventDefault();
    showWhatsNew();
    updateNewsBadge();
  });
  card.querySelector('[data-journal]')?.addEventListener('click', ev => {
    ev.preventDefault();
    els.overlay.hidden = true;
    openJournal('patch');
  });
  card.querySelector('[data-close-overlay]')?.addEventListener('click', () => { els.overlay.hidden = true; });
}

function toggleMenu() {
  if (els.overlay.hidden) {
    showMenu('start');
    ui.paused = true;
  } else {
    els.overlay.hidden = true;
    ui.paused = false;
    if (ui.running) {
      restartAutosave();
      if (settings.musicOn) music.start();
    }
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
      v: 1, time: g.time, seed: g.seed, difficulty: g.difficultyId, mapType: g.mapType,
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

/**
 * Neue Partie mit Einstieg: erst der Vorspann (wenn eingeschaltet), dann das
 * Spielfeld — und beim ersten Mal mit einem kurzen Kameraflug statt eines
 * Sprungs.
 */
/**
 * Blick auf das eigene Dorf richten. Die Karte ist größer als der Bildschirm;
 * ohne das landete man beim Start in der Kartenmitte, wo nichts steht.
 */
function focusHomeVillage(instant = true) {
  const g = ui.game;
  if (!g) return;
  const tc = g.townCenter?.(0) || g.buildings.find(b => b.player === 0);
  if (!tc) return;
  const x = tc.tx + (tc.w || 3) / 2;
  const y = tc.ty + (tc.h || 3) / 2;
  // Mit demselben Blick wie beim Start: sonst landet man auf dem Handy wieder
  // mitten im Dach des Dorfzentrums.
  frameStartVillage(x, y);
  if (!instant) clampCamera();
}

async function beginNewGame(difficulty = 'normal', restore = null) {
  ui.pendingDifficulty = difficulty;
  // introSeen bleibt für „nicht mehr zeigen“ erhalten; der Schalter introOn
  // entscheidet, ob der Vorspann überhaupt läuft.
  const showIntro = !restore && settings.introOn && introEl;
  if (showIntro) {
    els.overlay.hidden = true;
    ui.paused = true;
    await intro.play(0);
  }
  startNewGame(difficulty, restore, { fly: !restore && !!settings.cameraFlyIn });
}

/** Rastert die häufigsten Figuren- und Baumvarianten vorab. */
function primeSprites(g) {
  if (!g) return;
  const seen = new Set();
  for (const u of g.units) {
    const key = `${u.type}:${u.player}:${u.facing === -1 || u.facing < -1.6 ? -1 : 1}`;
    if (seen.has(key)) continue;
    seen.add(key);
    drawUnitIcon(u, u.y);
  }
  for (const node of g.map.resources.slice(0, 24)) {
    if (node.amount <= 0) continue;
    const step = Math.round(Math.max(0.6, node.amount / node.max) * 8) / 8;
    const span = TILE * 2.1;
    cachedSprite(`node:${node.kind}:${node.variant % 6}:${step}`, span, span, (c, w) => {
      const s2 = w;
      c.save();
      c.translate(s2 / 2, s2 / 2 + s2 * 0.12);
      const grow = node.kind === 'tree' ? 1.24 : 1.1;
      c.scale(step * grow, step * grow);
      c.translate(-TILE / 2, -TILE / 2);
      c.drawImage(cachedSprite(`nodebase:${node.kind}:${node.variant % 6}`, TILE * 1.2, TILE * 1.2,
        (c2, w2) => {
          c2.translate(w2 * 0.1, w2 * 0.1);
          c2.scale(0.82, 0.94);
          drawResourceNode(c2, node, TILE);
        }), 0, 0);
      c.restore();
    });
  }
}

/**
 * Zeigt die Neuerungen der aktuellen Fassung genau einmal: beim ersten
 * Spielfeld-Aufbau nach einem Update. Zusätzlich landet ein Hinweis in der
 * Chronik, damit man später nachlesen kann, was sich geändert hat.
 */
function announceRelease() {
  updateNewsBadge();
  if (!hasUnseenVersion()) return;
  const rel = currentRelease();
  markVersionSeen(APP_VERSION);
  updateNewsBadge();
  if (rel) {
    addLog('info', `Fassung ${APP_VERSION} „${APP_VERSION_NAME}“ eingespielt: ${rel.entries.length} Änderungen.`);
  }
  // Kurz warten, damit die Karte nicht über dem ersten Bild klebt.
  setTimeout(() => {
    if (!ui.game || ui.menuMode) return;
    showWhatsNew();
    updateNewsBadge();
  }, 900);
}

function startNewGame(difficulty = 'normal', restore = null, opts = {}) {
  ui.ended = false;
  // Echter Fehler bis 1.10: Nach „Neue Partie" blieb das Startmenü offen und
  // die Partie stand auf Pause (Clock 00:00). Das Menü wird hier geschlossen,
  // die Uhr läuft wieder — unabhängig davon, welcher Weg den Start auslöst.
  els.overlay.hidden = true;
  ui.paused = false;
  ui.running = true;
  // Wichtig für die Erkennung „läuft gerade eine Partie?“: das Startmenü
  // setzt menuMode, der Spielstart muss ihn wieder abräumen.
  ui.menuMode = null;
  if (ui.saveTimer) clearInterval(ui.saveTimer);
  ui.lastDifficulty = difficulty;
  saveSettings();
  const seed = restore ? restore.seed : Math.floor(Math.random() * 99999);
  const mapType = restore ? (restore.mapType || 'tal') : (opts.mapType || ui.lastMapType || settings.mapType || 'tal');
  const game = new Game({ seed, difficulty, mapType });
  ui.lastMapType = mapType;
  ui.game = game;
  loadSquads();
  renderSquads();
  game.onEvent = (type, text) => {
    if (type === 'build') sfx.build();
    else if (type === 'tech' || type === 'trained') sfx.complete();
    else if (type === 'attack') { sfx.attack(); impact(0.75, '#ffb066'); }
    else if (type === 'age') sfx.age();
    else if (type === 'victory') sfx.victory();
    else if (type === 'defeat') { sfx.defeat(); impact(0.5, '#e6604f'); }
    else if (type === 'lost') impact(0.55, '#e6604f');
    if (type === 'build' || type === 'attack' || type === 'lost') ui.minimapDirty = true;
    if (type === 'attack' || type === 'lost' || type === 'victory' || type === 'defeat') toast(text);
    // Jedes Ereignis landet zusätzlich in der Chronik — dort kann man in Ruhe
    // nachlesen, was passiert ist, statt nur den kurzen Hinweis zu sehen.
    if (type !== 'blueprint') addLog(type, text, { gameTime: game.time });
    else if (type === 'build' || type === 'age' || type === 'trained' || type === 'tech') {
      if (performance.now() - ui.lastAlert > 1200) {
        ui.lastAlert = performance.now();
        toast(text);
      }
    }
  };
  const chunkTs = chunkResolution(game.size);
  ui.groundTiles = createGroundTiles(chunkTs);
  ui.tileVariants = createTileVariants(chunkTs);
  ui.patterns = createTerrainPatterns(chunkTs, ui.tileVariants, ui.groundTiles);
  // Figuren und Vorkommen einmal vorrastern: der erste Bildaufbau nach dem
  // Start soll nicht ruckeln, weil 40 Varianten gleichzeitig entstehen.
  primeSprites(game);
  buildTerrainCache();
  scheduleIdleBake();
  ui.selection = [];
  ui.selectedBuilding = null;
  ui.placing = null;
  ui.minimapDirty = true;
  els.overlay.hidden = true;
  // Nach einem Update einmal die Änderungen zeigen — sonst geht sie unter.
  announceRelease();
  els.info.hidden = true;
  els.buildBar.hidden = true;
  ui.running = true;
  ui.paused = false;
  const tc = game.townCenter(0);
  const tcX = tc ? tc.tx + tc.w / 2 : 10, tcY = tc ? tc.ty + tc.h / 2 : 10;
  // Auf kleinen Bildschirmen erst den passenden Zoom setzen, dann blicken.
  frameStartVillage(tcX, tcY);
  resize();
  if (opts.fly) {
    // Kameraflug: weit weg anfangen und zum Dorfzentrum gleiten.
    const ziel = startupZoom();
    ui.camera.zoom = ziel * 0.62;
    ui.camera.x = tcX + 6;
    ui.camera.y = tcY + 5;
    ui.flyTo = { x: ui.camera.x, y: ui.camera.y, zoom: ziel, t: 0, dur: 1.6 };
  } else {
    ui.flyTo = null;
  }
  if (settings.musicOn) music.start();
  sfx.begin();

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
    if (tc2) centerOn(tc2.tx + tc2.w / 2, tc2.ty + tc2.h / 2, true);
  }
  toast(settings.tutorialHints
    ? 'Sammle Rohstoffe und baue deine Siedlung aus. Tipp: Dorfbewohner auf Holz schicken.'
    : 'Sammle Rohstoffe und baue deine Siedlung aus.');
  updateBuildBar();
  restartAutosave();
  setTimeout(showTutorialHint, 2600);
}

// Kurze Sprechblasen für die ersten Schritte — nur wenn in den Einstellungen
// eingeschaltet. Sie hängen an der Sache, die sie erklären: unter der Kopfzeile,
// beim Baumenü und am Tagebuch-Knopf.
let tutorialShown = 0;
let tutorialTimer = null;

const TUTORIAL = [
  {
    text: 'Dorfbewohner mit Rechtsklick auf Bäume schicken — Holz ist der Anfang.',
    at: 'center',
  },
  {
    text: 'Mit B das Baumenü öffnen. Ein Haus bringt mehr Platz für neue Leute.',
    at: 'build',
  },
  {
    text: 'J öffnet das Tagebuch: Chronik, Patchnotes, Fehler, Einstellungen.',
    at: 'journal',
  },
  {
    text: 'Jeder Tag hat seine eigene Stimmung. Nachts leuchten die Fenster.',
    at: 'clock',
  },
];

function showTutorialHint() {
  if (!settings.tutorialHints || !ui.running || ui.paused) return;
  if (tutorialShown >= TUTORIAL.length) return;
  const step = TUTORIAL[tutorialShown++];
  tutorialBubble(step.text, step.at);
  if (tutorialShown < TUTORIAL.length) {
    tutorialTimer = setTimeout(showTutorialHint, 26000);
  }
}

function tutorialBubble(text, at = 'center') {
  if (!els.tutorial) return;
  els.tutorial.innerHTML = `<span>${escapeHtml(text)}</span><button type="button" aria-label="Hinweis schließen">×</button>`;
  els.tutorial.dataset.at = at;
  els.tutorial.hidden = false;
  els.tutorial.classList.remove('in');
  void els.tutorial.offsetWidth;
  els.tutorial.classList.add('in');
  els.tutorial.querySelector('button').addEventListener('click', () => {
    els.tutorial.hidden = true;
    if (tutorialTimer) clearTimeout(tutorialTimer);
  });
  if (ui.tutorialHide) clearTimeout(ui.tutorialHide);
  ui.tutorialHide = setTimeout(() => { els.tutorial.hidden = true; }, 14000);
}

function stopTutorial() {
  if (tutorialTimer) clearTimeout(tutorialTimer);
  if (ui.tutorialHide) clearTimeout(ui.tutorialHide);
  tutorialShown = TUTORIAL.length;
  if (els.tutorial) els.tutorial.hidden = true;
}

function endGame() {
  if (ui.ended) return;
  ui.ended = true;
  ui.running = false;
  music.stop(2.4);
  stopTutorial();
  if (ui.saveTimer) clearInterval(ui.saveTimer);
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  setTimeout(() => showMenu(ui.game.winner === 0 ? 'victory' : 'defeat'), 800);
}

// ------------------------------------------------------------------ Start

document.getElementById('btn-menu').addEventListener('click', toggleMenu);
document.getElementById('btn-journal')?.addEventListener('click', () => {
  if (els.journal.hidden) openJournal(); else closeJournal();
});
document.getElementById('journal-close')?.addEventListener('click', closeJournal);
document.querySelectorAll('.jt').forEach(btn => {
  btn.addEventListener('click', () => openJournal(btn.dataset.tab));
});
document.getElementById('btn-idle').addEventListener('click', focusIdleVillager);
// Minimap: antippen springt dorthin, ziehen schiebt die Kamera mit — genau wie
// eine Karte in der Hand. Rechtsklick gibt weiterhin Befehle.
let minimapDrag = false;
function minimapToWorld(e) {
  const rect = minimap.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(ui.game.size, (e.clientX - rect.left) / rect.width * ui.game.size)),
    y: Math.max(0, Math.min(ui.game.size, (e.clientY - rect.top) / rect.height * ui.game.size)),
  };
}
minimap.addEventListener('pointerdown', e => {
  if (!ui.game) return;
  const p = minimapToWorld(e);
  if (e.button === 2) {
    const g = ui.game;
    if (ui.selection.length) g.issueMove(ui.selection.map(u => u.id), p.x, p.y);
    return;
  }
  minimap.setPointerCapture?.(e.pointerId);
  minimapDrag = true;
  centerOn(p.x, p.y, true);
});
minimap.addEventListener('pointermove', e => {
  if (!minimapDrag || !ui.game) return;
  const p = minimapToWorld(e);
  centerOn(p.x, p.y, true);
});
const endMinimapDrag = () => { minimapDrag = false; };
minimap.addEventListener('pointerup', endMinimapDrag);
minimap.addEventListener('pointercancel', endMinimapDrag);
minimap.addEventListener('contextmenu', e => e.preventDefault());

resize();
updateTopbarMetrics();
try { installIcons(); } catch (err) { console.warn('Icons konnten nicht erzeugt werden', err); }
applySettings();
// Beim ersten Start die Standardwerte gleich festschreiben, damit ein
// späterer Blick in den Speicher etwas findet.
saveSettings();
showMenu('start');
requestAnimationFrame(frame);
// Musik darf erst nach einer Nutzeraktion starten — der Browser blockt sonst.
const startMusicOnGesture = () => {
  if (settings.musicOn && ui.running && !ui.paused) music.start();
  window.removeEventListener('pointerdown', startMusicOnGesture);
  window.removeEventListener('keydown', startMusicOnGesture);
};
window.addEventListener('pointerdown', startMusicOnGesture, { once: false });
window.addEventListener('keydown', startMusicOnGesture, { once: false });

// Kleiner Haken für Tests und Fehlersuche: nichts davon verändert das Spiel selbst.
window.__steinUndStahl = {
  ui, startNewGame, beginNewGame, showMenu, selectAt, renderInfoPanel, updateBuildBar, toast, saveGame, loadSave,
  get settings() { return settings; }, applySetting, intro, music, paintMenuKeyArt, drawCritters, updateHud,
  hasSave, handleRightClick, placeFromGhost, render, resize,
  openJournal, closeJournal, selectInRadius, updateSheetMetrics, updateTopbarMetrics, updateBuildBar, ownsPoint, toggleKeysSheet,
  centerOn, worldToScreen, screenToWorld, clampCamera, cameraLimits, panBy, selectInRect, focusHomeVillage,
  setGroup, selectGroup, renderSquads, loadSquads, saveSquads,
  spriteStats, perfStats: () => ({ terrainBlocks: ui.terrain ? ui.terrain.painted.size : 0, sprites: spriteStats() }),
};
