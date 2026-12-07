// Verdrahtungstest: Prüft index.html und style.css auf fehlende Dateien und
// wichtige Elemente. Verhindert den Totalausfall "HTML lädt ein Modul, das nicht existiert".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const css = await readFile(resolve(root, 'style.css'), 'utf8');
const mainSrc = await readFile(resolve(root, 'src/main.js'), 'utf8');

const exists = path => access(path).then(() => true, () => false);

test('alle lokalen Verweise in index.html existieren', async () => {
  const refs = [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/g)]
    .map(m => m[1])
    .filter(ref => !/^(?:https?:)?\/\//.test(ref) && !ref.startsWith('#') && !ref.startsWith('data:'));
  assert.ok(refs.length >= 3, 'index.html verweist auf zu wenige Dateien');
  for (const ref of refs) {
    const target = resolve(root, ref.split('?')[0].split('#')[0]);
    assert.ok(await exists(target), `index.html verweist auf fehlende Datei: ${ref}`);
  }
});

test('index.html nimmt das Spielmodul und alle HUD-Elemente mit', () => {
  assert.match(html, /<script type="module" src="src\/main\.js"><\/script>/);
  for (const id of ['game', 'res-wood', 'res-food', 'res-gold', 'res-stone', 'pop-text', 'age-text',
    'build-bar', 'info-panel', 'minimap', 'overlay', 'btn-menu', 'btn-idle', 'hint', 'alerts']) {
    assert.match(html, new RegExp(`id="${id}"`), `HUD-Element fehlt: ${id}`);
  }
  assert.match(html, /<style|rel="stylesheet" href="style\.css"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /lang="de"/);
});

test('Modulimporte in main.js zeigen auf vorhandene Dateien', async () => {
  const imports = [...mainSrc.matchAll(/from\s+'(\.[^']+)'/g)].map(m => m[1]);
  assert.ok(imports.includes('./engine.js'));
  for (const imp of imports) {
    assert.ok(await exists(resolve(root, 'src', imp)), `Import fehlt: ${imp}`);
  }
});

test('stylesheet deckt mobile Layouts und reduzierte Bewegung ab', () => {
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /\.build-bar/);
  assert.match(css, /\.info-panel/);
});

test('Spiel verweist auf die Spielebibliothek und speichert lokal', () => {
  assert.match(mainSrc, /\.\.\/index\.html/, 'Link zur Bibliothek fehlt');
  assert.match(mainSrc, /localStorage\.setItem\(SAVE_KEY/, 'Spielstand wird nicht gespeichert');
  assert.match(mainSrc, /addEventListener\('pointerdown'/);
  assert.match(mainSrc, /requestAnimationFrame\(frame\)/);
});

test('Grafikschicht stellt Icons und Startszene ohne Emojis bereit', () => {
  assert.match(html, /id="menu-scene"/, 'Startszene-Canvas fehlt');
  assert.match(css, /\.ico-art/, 'Icon-Klasse für gemalte Sprites fehlt');
  assert.match(css, /\.menu-scene/, 'Stylesheet für die Startszene fehlt');
  assert.match(mainSrc, /installIcons\(\)/, 'Icons werden nicht installiert');
  assert.match(mainSrc, /--icon-/, 'Icons werden nicht als CSS-Variablen gesetzt');
  assert.match(mainSrc, /bakeTerrainChunks/, 'Gelände wird nicht vorgerendert');
  // Keine Emoji-Icons mehr in der generierten Oberfläche
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  const visible = mainSrc.replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!emoji.test(visible), 'Oberfläche enthält noch Emoji-Zeichen');
});

test('Sprite-Modul exportiert die neuen Zeichenbausteine', async () => {
  const src = await readFile(resolve(root, 'src/sprites.js'), 'utf8');
  for (const name of ['createGroundTiles', 'createMacroCanvas', 'drawDirtTile', 'drawWaterTile',
    'drawRockTile', 'drawResource', 'drawScenery', 'drawUnit', 'drawBuilding', 'drawBlueprint',
    'softShadow']) {
    assert.match(src, new RegExp(`export function ${name}\\(`), `Export fehlt: ${name}`);
  }
});

// ------------------------------------------------------------ Neue Runde
// Die folgenden Prüfungen halten fest, was am Handy und im Tagebuch gelten soll.
// Sie schauen nur in den Quelltext — kein Browser nötig.

const glyphSrc = await readFile(resolve(root, 'src/glyphs.js'), 'utf8');
const journalSrc = await readFile(resolve(root, 'src/journal.js'), 'utf8');
const daySrc = await readFile(resolve(root, 'src/daycycle.js'), 'utf8');

test('Tagebuch ist verdrahtet: Reiter, Panels und Schaltflächen', () => {
  for (const id of ['journal', 'journal-body', 'journal-close', 'btn-journal', 'bug-badge', 'phase-text']) {
    assert.match(html, new RegExp(`id="${id}"`), `Tagebuch-Element fehlt: ${id}`);
  }
  for (const tab of ['log', 'patch', 'bugs', 'afk', 'about']) {
    assert.match(html, new RegExp(`data-tab="${tab}"`), `Reiter fehlt: ${tab}`);
  }
  assert.match(mainSrc, /openJournal/, 'Tagebuch wird nicht geöffnet');
  assert.match(mainSrc, /installBugCatcher/, 'Fehlerfänger wird nicht installiert');
  assert.match(mainSrc, /setupSparmodus/, 'Sparmodus wird nicht eingerichtet');
  assert.match(css, /\.journal/, 'Stylesheet für das Tagebuch fehlt');
});

test('Bedienung am Handy: Wischen, Doppeltipp, Auswahlrahmen, Pinch', () => {
  assert.match(mainSrc, /pointerType === 'touch'/, 'Touch wird nicht unterschieden');
  assert.match(mainSrc, /handleTapSelect/, 'Tipp-Auswahl fehlt');
  assert.match(mainSrc, /selectInRadius/, 'Doppeltipp-Auswahl fehlt');
  assert.match(mainSrc, /longPressTimer/, 'Langes Drücken für den Auswahlrahmen fehlt');
  assert.match(mainSrc, /pinch\.anchor/, 'Pinch-Zoom rechnet nicht um den Fingermittelpunkt');
  assert.match(mainSrc, /minimapDrag/, 'Karte lässt sich nicht über die Minimap ziehen');
  // Die Karte oben rechts darf das Auswahlfenster nicht mehr überdecken.
  assert.match(css, /\.minimap-wrap\s*\{[^}]*\btop:/, 'Minimap sitzt nicht oben');
  assert.match(css, /\.info-panel\s*\{[^}]*left:/, 'Auswahlfenster ist auf dem Handy kein unteres Blatt');
});

test('Chronik, Patchnotes, Fehler und Sparmodus sind inhaltlich gefüllt', () => {
  assert.match(journalSrc, /export const CHANGELOG/, 'Patchnotes fehlen');
  assert.match(journalSrc, /export const APP_VERSION/, 'Fassungsnummer fehlt');
  assert.match(journalSrc, /export function addLog/, 'Chronik schreibt nichts');
  assert.match(journalSrc, /export function reportBug/, 'Fehlerbericht fehlt');
  assert.match(journalSrc, /export function awaySeconds/, 'Sparmodus misst keine Abwesenheit');
  // Fehler dürfen nicht nur in der Konsole landen.
  assert.match(journalSrc, /addEventListener\('error'/, 'Laufzeitfehler werden nicht gesammelt');
});

test('Tageszeit hat eine Anzeige und ein eigenes Modul', () => {
  assert.match(daySrc, /export function dayPhaseLabel/);
  assert.match(mainSrc, /dayPhaseLabel\(/, 'Tageszeit wird nicht angezeigt');
  assert.match(mainSrc, /drawDayLight\(/, 'Tageszeit färbt die Karte nicht');
  assert.match(mainSrc, /LIGHT_KEYS/, 'Lichtstufen fehlen');
});

test('Symbole für die neuen Panels werden gemalt, nicht gesetzt', () => {
  assert.match(glyphSrc, /export function buildPanelGlyph/);
  assert.match(glyphSrc, /export function buildPhaseGlyph/);
  assert.match(mainSrc, /buildPanelGlyph/);
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  const visible = glyphSrc.replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!emoji.test(visible), 'Symbole enthalten Emoji-Zeichen');
});
