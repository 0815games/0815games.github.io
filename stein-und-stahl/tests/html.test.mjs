// Verdrahtungstest: Prüft index.html und style.css auf fehlende Dateien und
// wichtige Elemente. Verhindert den Totalausfall "HTML lädt ein Modul, das nicht existiert".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
const readFileSyncSafe = (file) => readFileSync(file, 'utf8');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const css = await readFile(resolve(root, 'style.css'), 'utf8');
const mainSrc = await readFile(resolve(root, 'src/main.js'), 'utf8');
const spriteSrc = await readFile(resolve(root, 'src/sprites.js'), 'utf8');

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
  assert.match(mainSrc, /bakeNextBlocks/, 'Gelände wird nicht vorgerendert');
  assert.match(mainSrc, /function paintBlock/, 'Geländeblöcke werden nicht gemalt');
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

// ------------------------------------------------------------ Volles Spielerlebnis
// Startbildschirm, Vorspann, Einstellungen und Tageszeit-Musik. Geprüft wird
// die Verdrahtung im Quelltext, damit ein fehlender Import nicht erst im
// Browser auffällt.

const settingsSrc = await readFile(resolve(root, 'src/settings.js'), 'utf8');
const settingsUiSrc = await readFile(resolve(root, 'src/settingsui.js'), 'utf8');
const introSrc = await readFile(resolve(root, 'src/intro.js'), 'utf8');
const introPlayerSrc = await readFile(resolve(root, 'src/introplayer.js'), 'utf8');
const musicSrc = await readFile(resolve(root, 'src/music.js'), 'utf8');
const sfxSrc = await readFile(resolve(root, 'src/sfx.js'), 'utf8');
const logoSrc = await readFile(resolve(root, 'src/logo.js'), 'utf8');
const iconSvg = await readFile(resolve(root, 'assets/icon.svg'), 'utf8');

test('Einstellungen haben einen eigenen Speicherort und alle Gruppen', () => {
  assert.match(settingsSrc, /stein-stahl\.settings\.v2/, 'kein eigener Schlüssel für Fassung 2');
  assert.match(settingsSrc, /export const DEFAULTS/);
  assert.match(settingsSrc, /export const SETTING_GROUPS/);
  assert.match(settingsSrc, /export function loadSettings/);
  assert.match(settingsSrc, /export function resetSettings/);
  assert.match(settingsSrc, /export function sanitize/, 'kaputte Werte werden nicht abgefangen');
  // Alte Tonwahl darf nicht verloren gehen.
  assert.match(settingsSrc, /stein-stahl\.settings\.v1/);
  for (const key of ['soundOn', 'sfxVolume', 'musicOn', 'musicVolume', 'effects', 'dayNight',
    'critters', 'cloudShadows', 'autosaveSeconds', 'afkCapMinutes', 'tutorialHints',
    'introOn', 'cameraFlyIn', 'doubleTapMs', 'panSensitivity', 'tapClearsSelection']) {
    assert.match(settingsSrc, new RegExp(`\\b${key}:`), `Einstellung fehlt: ${key}`);
  }
  for (const group of ['Ton', 'Grafik', 'Spiel', 'Einstieg', 'Bedienung']) {
    assert.match(settingsSrc, new RegExp(`title: '${group}'`), `Gruppe fehlt: ${group}`);
  }
});

test('Einstellungen werden als Oberfläche gebaut und gebunden', () => {
  assert.match(settingsUiSrc, /export function settingsHtml/);
  assert.match(settingsUiSrc, /export function bindSettings/);
  assert.match(settingsUiSrc, /export function syncSettings/);
  assert.match(settingsUiSrc, /type === 'toggle'/);
  assert.match(settingsUiSrc, /type === 'range'/);
  assert.match(mainSrc, /settingsHtml\(/, 'Einstellungsfläche wird nicht gebaut');
  assert.match(mainSrc, /applySetting\(/, 'Änderungen kommen nicht im Spiel an');
  assert.match(mainSrc, /bindSettings\(/, 'Schalter werden nicht verdrahtet');
  // Auch mitten im Spiel erreichbar.
  assert.match(html, /data-tab="settings"/, 'kein Einstellungs-Reiter im Tagebuch');
  assert.match(mainSrc, /journalSettingsHtml/);
  // Und im Startbildschirm.
  assert.match(mainSrc, /mode === 'settings'/);
  assert.match(mainSrc, /data-reset-settings/);
  assert.match(css, /\.set-switch/, 'Stylesheet für Schalter fehlt');
  assert.match(css, /\.set-range/);
});

test('Einstellungen wirken: Effekte, Tageslicht, Kleintiere, Eingabe, Speichern', () => {
  assert.match(mainSrc, /settings\.effects === 'minimal'/, 'Effektstufe wird nicht ausgewertet');
  assert.match(mainSrc, /settings\.dayNight/, 'Tageslicht lässt sich nicht abschalten');
  assert.match(mainSrc, /settings\.cloudShadows/, 'Wolkenschatten lassen sich nicht abschalten');
  assert.match(mainSrc, /settings\.critters/, 'Kleintiere lassen sich nicht abschalten');
  assert.match(mainSrc, /drawCritters/, 'Kleintiere werden nicht gezeichnet');
  assert.match(mainSrc, /ui\.flyTo/, 'Kameraflug fehlt');
  assert.match(mainSrc, /settings\.doubleTapMs/, 'Doppeltipp-Zeit ist fest verdrahtet');
  assert.match(mainSrc, /settings\.panSensitivity/, 'Wisch-Empfindlichkeit fehlt');
  assert.match(mainSrc, /settings\.tapClearsSelection/, 'Tippen hebt Auswahl nicht mehr auf');
  assert.match(mainSrc, /settings\.autosaveSeconds/, 'Speicherintervall ist fest');
  assert.match(mainSrc, /settings\.afkCapMinutes/, 'Sparmodus-Deckel ist fest');
  assert.match(mainSrc, /settings\.tutorialHints/, 'Tutorial-Hinweise fehlen');
  assert.match(html, /id="tutorial"/, 'Sprechblase für Hinweise fehlt');
  assert.match(mainSrc, /tutorialBubble/, 'Hinweise werden nicht angezeigt');
  assert.match(css, /\.tutorial/, 'Stylesheet für Hinweise fehlt');
  assert.match(mainSrc, /settings\.musicOn/, 'Musik lässt sich nicht abschalten');
  assert.match(mainSrc, /sfx\.setVolume/, 'Geräusch-Lautstärke wird nicht gesetzt');
});

test('Vorspann: gemalte Bilder, überspringbar, merkt sich das Überspringen', () => {
  assert.match(html, /id="intro"/, 'Vorspann-Overlay fehlt');
  assert.match(html, /data-intro-next/, 'Weiter-Knopf fehlt');
  assert.match(html, /data-intro-skip/, 'Überspringen-Knopf fehlt');
  assert.match(html, /data-intro-never/, '„Nicht mehr zeigen“ fehlt');
  assert.match(introSrc, /export const INTRO_SCENES/);
  // Artwork als echte Bilddateien: kein Canvas-Gemälde mehr, das bei jedem
  // Takt neu gezeichnet werden musste.
  assert.match(introSrc, /export function preloadIntroArt/);
  assert.match(introSrc, /assets\/art\/intro-1-arrival\.jpg/, 'Vorspann-Bild fehlt');
  for (const id of ['arrival', 'felling', 'smoke', 'banner']) {
    assert.match(introSrc, new RegExp(`id: '${id}'`), `Vorspann-Bild fehlt: ${id}`);
  }
  assert.match(introPlayerSrc, /export function createIntro/);
  assert.match(introPlayerSrc, /Escape/, 'Vorspann lässt sich nicht mit Esc beenden');
  assert.match(mainSrc, /beginNewGame/, 'Neue Partie geht nicht über den Vorspann');
  assert.match(mainSrc, /settings\.introOn/, 'Vorspann-Schalter wird nicht gelesen');
  // Kein Video — nur gemalte Standbilder.
  assert.ok(!/\.(?:mp4|webm)['"]/.test(introSrc + introPlayerSrc), 'Vorspann lädt ein Video');
});

test('Startbildschirm: Artwork, Fassung, Ladebalken und alle Wege ins Spiel', () => {
  assert.match(mainSrc, /menu-art-wide/, 'Artwork-Fläche fehlt');
  assert.match(mainSrc, /menu-keyart/, 'Bildfläche für das Artwork fehlt');
  assert.match(mainSrc, /assets\/art\//, 'Artwork-Datei wird nicht geladen');
  assert.match(mainSrc, /menu-load/, 'Ladebalken fehlt');
  assert.match(css, /\.menu-art-wide/, 'Stylesheet für das Artwork fehlt');
  assert.match(css, /\.menu-load/, 'Stylesheet für den Ladebalken fehlt');
  for (const btn of ['data-resume', 'data-new', 'data-continue', 'data-settings', 'data-help', 'data-journal-menu']) {
    assert.match(mainSrc, new RegExp(btn), `Startknopf fehlt: ${btn}`);
  }
  assert.match(mainSrc, /APP_VERSION/, 'Fassungsnummer fehlt im Startbildschirm');
  // Sieg und Niederlage bekommen ebenfalls ein Bild.
  assert.match(mainSrc, /paintMenuKeyArt\(win \? 'victory' : 'defeat'\)/, 'Sieg/Niederlage ohne Bild');
  assert.match(css, /\.intro-never/, 'Stylesheet für „nicht mehr zeigen“ fehlt');
  const emoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  for (const [name, src] of [['settings', settingsSrc], ['settingsui', settingsUiSrc],
    ['intro', introSrc], ['introplayer', introPlayerSrc], ['music', musicSrc]]) {
    const visible = src.replace(/^\s*\/\/.*$/gm, '');
    assert.ok(!emoji.test(visible), `${name}.js enthält Emoji-Zeichen`);
  }
});

test('Musik ist synthetisch und folgt der Tageszeit', () => {
  assert.match(musicSrc, /AudioContext/, 'keine WebAudio-Kette');
  assert.match(musicSrc, /export const music/);
  for (const phase of ['Morgen', 'Mittag', 'Abend', 'Nacht']) {
    assert.match(musicSrc, new RegExp(`${phase}: \\[`), `Tonleiter fehlt: ${phase}`);
  }
  assert.match(musicSrc, /setPhase/, 'Musik kennt die Tageszeit nicht');
  assert.match(mainSrc, /music\.setPhase\(/, 'Musik wird nicht an die Tageszeit gekoppelt');
  assert.match(mainSrc, /music\.start\(/, 'Musik startet nicht');
  assert.match(mainSrc, /music\.stop\(/, 'Musik hört nicht auf');
  assert.match(sfxSrc, /setVolume/, 'Geräusche ohne Lautstärke');
  assert.match(sfxSrc, /gain \*= sfxVolume/, 'Lautstärke wird nicht angewendet');
  assert.ok(!/\.(?:mp3|ogg|wav|m4a)['"]/.test(musicSrc), 'Musik lädt Audiodateien');
});

test('Logo: gemalte Wortmarke mit Amboss, Hammer und Animation', () => {
  assert.match(logoSrc, /export function drawLogo/);
  assert.match(logoSrc, /export function drawWord/);
  assert.match(logoSrc, /export const LOGO_DURATION/);
  assert.match(logoSrc, /export function drawEmblem/);
  assert.match(logoSrc, /export function paintLogo/);
  for (const fn of ['drawAnvil', 'drawHammer', 'drawSparks', 'hammerAngle']) {
    assert.match(logoSrc, new RegExp(`function ${fn}\\(`), `Logo-Helfer fehlt: ${fn}`);
  }
  // Die Buchstaben sind Flächen, keine Schriftart: keine fillText-Aufrufe für die Wortmarke.
  assert.ok(!/ctx\.fillText/.test(logoSrc), 'Logo benutzt eine Systemschrift');
  // Wortmarke und Untertitel kommen aus dem Modul, nicht aus dem HTML.
  assert.match(mainSrc, /from '\.\/logo\.js'/, 'main.js bindet das Logo nicht ein');
  assert.match(mainSrc, /paintMenuLogo/, 'Startbildschirm zeigt kein Logo');
  assert.match(mainSrc, /id="menu-logo"/, 'Startbildschirm hat keine Logo-Leinwand');
  assert.match(css, /\.menu-logo/, 'Stylesheet für die Logo-Fläche fehlt');
});

test('Vorspann spielt erst das Logo, dann die Bilder', () => {
  for (const sel of ['data-intro-logo', 'data-intro-scenes', 'data-intro-progress', 'data-intro-title',
    'data-intro-text', 'data-intro-hint', 'data-intro-step', 'data-intro-dots']) {
    assert.match(html, new RegExp(sel), `Vorspann-Element fehlt: ${sel}`);
  }
  assert.match(html, /id="intro-logo"/, 'Logo-Leinwand im Vorspann fehlt');
  assert.match(html, /id="intro-art"/, 'Bildfläche im Vorspann fehlt');
  assert.match(introPlayerSrc, /drawLogo/, 'Vorspann zeichnet das Logo nicht');
  assert.match(introPlayerSrc, /showScene/, 'Vorspann zeigt keine Bilder');
  // Ken Burns läuft als CSS-Animation, nicht als Neuzeichnen je Takt.
  assert.match(css, /@keyframes kenburns/, 'Keine Bildfahrt im Stylesheet');
  assert.match(css, /\.intro-pic\.kb/, 'Bildfahrt wird nicht angewendet');
  assert.match(introPlayerSrc, /LOGO_MS/, 'Vorspann kennt keine Logo-Phase');
  assert.match(introPlayerSrc, /preloadIntroArt/, 'Bilder werden nicht vorgeladen');
  // Kein Zeichentakt mehr: der alte Abspieler malte 14-mal je Sekunde neu.
  assert.equal(/PAINT_MS/.test(introPlayerSrc), false, 'Vorspann zeichnet wieder im Takt');
  assert.match(css, /\.intro-logo/, 'Stylesheet für das Logo fehlt');
  assert.match(css, /\.intro-stage/, 'Stylesheet für die Logo-Bühne fehlt');
});

test('HUD zeigt Zuwachs, müßige Dorfbewohner und rüttelt bei Einschlägen', () => {
  for (const id of ['d-wood', 'd-food', 'd-gold', 'd-stone', 'idle-count']) {
    assert.match(html, new RegExp(`id="${id}"`), `HUD-Element fehlt: ${id}`);
  }
  assert.match(mainSrc, /function flashResource/);
  assert.match(mainSrc, /function impact/);
  // Die Originale hatten keine Vignette: ein dunkler Rand ist ein moderner
  // Bildeffekt und darf nicht zurückkommen.
  assert.equal(/function drawVignette/.test(mainSrc), false, 'Vignette ist zurück');
  assert.match(css, /\.delta\.up/, 'Stylesheet für Rohstoff-Zuwachs fehlt');
  assert.match(css, /\.idle-count/, 'Stylesheet für den Idle-Zähler fehlt');
  assert.match(sfxSrc, /anvil\(\)/, 'Hammerschlag-Klang fehlt');
});

test('Startbildschirm zeigt die Wortmarke in beiden Anordnungen', () => {
  assert.match(logoSrc, /layout === 'row'/);
  assert.match(logoSrc, /Siegel über der Wortmarke/, 'gestapelte Anordnung fehlt im Logo');
  // Das Startmenü setzt den Titel zweizeilig („STURM ÜBER" / „DEM TAL") —
  // einzeilig wäre er in dem flachen Feld auf Briefmarkengröße geschrumpft.
  assert.match(mainSrc, /'STURM ÜBER', 'DEM TAL'/, 'Startmenü setzt den Titel nicht zweizeilig');
  assert.match(css, /clamp\(90px, 15vw, 132px\)/, 'Logo-Fläche hat keine Größe');
});

test('Icon ist ein gemaltes Siegel mit Amboss und Hammer', () => {
  assert.match(iconSvg, /<svg/);
  assert.match(iconSvg, /viewBox="0 0 64 64"/);
  assert.match(html, /rel="icon" href="assets\/icon\.svg"/);
  assert.match(iconSvg, /url\(#steel\)/, 'Amboss ohne Stahlverlauf');
  assert.match(iconSvg, /url\(#wood\)/, 'Hammergriff fehlt');
  assert.match(iconSvg, /url\(#glow\)/, 'Glutschein fehlt');
  assert.ok(!/<image|href="[^#]/.test(iconSvg), 'Icon lädt externe Bilder');
});

test('Karte und HUD zeigen mehr Zustand: Vorkommen, Tragegut, Tastenhilfe', () => {
  assert.match(mainSrc, /function nearestNode/, 'Vorkommen unterm Zeiger wird nicht gesucht');
  assert.match(mainSrc, /function drawNodeBadge/, 'Restmenge wird nicht angezeigt');
  assert.match(mainSrc, /function drawCarried/, 'Dorfbewohner zeigen kein Tragegut');
  assert.match(mainSrc, /carryType/, 'Tragegut nutzt den Rohstofftyp nicht');
  assert.match(html, /id="keys-sheet"/, 'Tastenhilfe fehlt im HTML');
  assert.match(mainSrc, /function toggleKeysSheet/, 'Tastenhilfe lässt sich nicht öffnen');
  assert.match(mainSrc, /focus-mode/, 'Fokus-Modus fehlt');
  assert.match(css, /\.keys-sheet/, 'Stylesheet für die Tastenhilfe fehlt');
  assert.match(css, /\.keys-grid/, 'Tastenhilfe hat kein Raster');
  assert.match(css, /body\.focus-mode/, 'Fokus-Modus hat kein Stylesheet');
  // Minimap unterscheidet Dorfbewohner und Kämpfer.
  assert.match(mainSrc, /u\.type === 'villager'/, 'Minimap unterscheidet keine Einheitentypen');
  // Gelände wird in Kachelauflösung übertragen, nicht verzerrt.
  assert.match(mainSrc, /terrain = \{ blocks/, 'Gelände liegt nicht in Blöcken vor');
  assert.match(mainSrc, /const TERRAIN_BLOCK_W = /, 'Blockgröße ist nicht festgelegt');
});

test('Befehle werden auf der Karte bestätigt', () => {
  assert.match(mainSrc, /type: 'order'/, 'Befehlsring fehlt');
  assert.match(mainSrc, /effects\.push\(\{ type: 'order'/, 'Befehlsring wird nicht ausgelöst');
});

test('Treffer werden als Zahl über der Figur gemeldet', async () => {
  const engineSrc = await readFile(resolve(root, 'src/engine.js'), 'utf8');
  assert.match(engineSrc, /type: 'damage'/, 'Schaden erzeugt keinen Effekt');
  assert.match(engineSrc, /amount: dealt/, 'Effekt trägt die Schadenshöhe nicht');
  assert.match(mainSrc, /e\.type === 'damage'/, 'Renderer kennt den Schadenseffekt nicht');
  assert.match(mainSrc, /roundRectPx/, 'Trefferzahl hat keine lesbare Plakette');
});

test('Lebensbalken sitzt über dem Kopf, nicht im Körper', () => {
  assert.match(mainSrc, /const barY = \(u\.type === 'ram' \? 62 : u\.type === 'horseman' \? 96 : 84\) \* k/,
    'Balkenhöhe ist nicht an die Figurgröße angepasst');
  assert.match(mainSrc, /bw = 34 \* k/, 'Balkenbreite fehlt');
});

test('HUD zeigt Feinde in Sicht mit Richtung und Sprungziel', () => {
  assert.match(html, /id="enemy-stat"/, 'Feind-Anzeige fehlt im HTML');
  assert.match(html, /id="enemy-text"/, 'Anzahl fehlt');
  assert.match(html, /id="enemy-dir"/, 'Richtungspfeil fehlt');
  assert.match(css, /\.stat\.enemy/, 'Stylesheet für die Feind-Anzeige fehlt');
  assert.match(css, /@keyframes enemyPulse/, 'Warnpuls fehlt');
  assert.match(mainSrc, /ui\.enemyThreat = count \?/, 'Bedrohung wird nicht berechnet');
  assert.match(mainSrc, /closest < 14/, 'Dringlichkeit wird nicht erkannt');
});

test('Trupps lassen sich merken, abrufen und antippen', () => {
  assert.match(html, /id="squads"/, 'Trupp-Leiste fehlt im HTML');
  assert.match(css, /\.squad-btn/, 'Stylesheet für die Trupps fehlt');
  assert.match(mainSrc, /function setGroup/, 'Trupp lässt sich nicht speichern');
  assert.match(mainSrc, /function selectGroup/, 'Trupp lässt sich nicht abrufen');
  assert.match(mainSrc, /function renderSquads/, 'Trupp-Leiste wird nicht gezeichnet');
  assert.match(mainSrc, /steinundstahl\.squads/, 'Trupps überleben den Neustart nicht');
  assert.match(mainSrc, /localStorage\.getItem\(SQUAD_KEY\)/, 'Trupps werden nicht geladen');
});

test('Gruppenbewegung fächert auf, statt zu stapeln', async () => {
  const engineSrc = await readFile(resolve(root, 'src/engine.js'), 'utf8');
  assert.match(engineSrc, /formation === false \? 0/, 'Formation lässt sich nicht abschalten');
  assert.match(engineSrc, /2\.399963/, 'Goldwinkel-Auffächerung fehlt');
  const move = engineSrc.match(/issueMove\(unitIds, x, y, opts = \{\}\)/);
  assert.ok(move, 'issueMove-Signatur hat keine Formationsoption');
});

test('Bilder werden zwischengespeichert statt jedes Mal neu gezeichnet', async () => {
  const cacheSrc = await readFile(resolve(root, 'src/spritecache.js'), 'utf8');
  assert.match(cacheSrc, /export function cachedSprite/, 'Sprite-Zwischenspeicher fehlt');
  assert.match(cacheSrc, /sprites\.get\(key\)/, 'Zwischenspeicher fragt nicht nach vorhandenen Bildern');
  assert.match(mainSrc, /cachedSprite\(`unit:/, 'Figuren werden nicht zwischengespeichert');
  assert.match(mainSrc, /cachedSprite\(`node:/, 'Bäume und Vorkommen werden nicht zwischengespeichert');
  assert.match(mainSrc, /cachedSprite\(key, sw, sh/, 'Gebäude werden nicht zwischengespeichert');
});

test('Gelände liegt in Blöcken und entsteht im Leerlauf', () => {
  assert.match(mainSrc, /terrain = \{ blocks/, 'Gelände liegt nicht in Blöcken vor');
  assert.match(mainSrc, /function paintBlock/, 'Blöcke werden nicht gemalt');
  assert.match(mainSrc, /requestIdleCallback/, 'Gelände entsteht nicht im Leerlauf');
  // In der Raute bekommt jede Kachel ihr Muster zugewiesen (Gras, Erde,
  // Wasser, Fels) — vorher war es eine rechteckige Musterfläche.
  // Vier Varianten je Kachelart: ein einziges Muster wiederholte sich alle
  // 256 Bildpunkte und zeichnete diagonale Bänder auf die Karte.
  assert.match(mainSrc, /function tilePattern/, 'Kachelvariante wird nicht gewählt');
  assert.match(mainSrc, /grass: many\(groundTiles\)/, 'Gras hat keine vier Varianten');
  assert.match(mainSrc, /dirt: many\(tiles\.dirt\)/, 'Erde hat keine vier Varianten');
  assert.match(mainSrc, /function isoPath/, 'Kacheln sind keine Rauten');
  assert.match(mainSrc, /ISO_HW/, 'Isometrische Projektion fehlt');
});

test('Figuren und Gebäude haben Umriss und Licht', () => {
  assert.match(mainSrc, /source-atop/, 'Silhouetten-Einfärbung fehlt');
  assert.match(mainSrc, /rgba\(24, 18, 12, \.9\)/, 'Einheiten ohne dunklen Umriss');
  assert.match(mainSrc, /cachedSprite\(key, sw, sh/, 'Gebäude werden nicht als Sprite gerastert');
});

test('Look der Originale: feste Palette statt Verläufe', async () => {
  const retroSrc = await readFile(resolve(root, 'src/retro.js'), 'utf8');
  // Palette, Dithering, Sättigung — die drei Hebel, mit denen der alte
  // 256-Farben-Eindruck entsteht.
  assert.match(retroSrc, /PALETTE_STEPS/, 'Keine Palettenstufen festgelegt');
  assert.match(retroSrc, /BAYER4/, 'Kein geordnetes Dithering');
  assert.match(retroSrc, /SATURATION/, 'Keine Sättigungsanhebung');
  assert.match(retroSrc, /export function retroPass/, 'Palettenfilter fehlt');
  // Palettenfilter muss auf Figuren, Bauten und Gelände liegen.
  assert.match(mainSrc, /retroPass\(c, w, w, \{ sharpen: 0 \}\)/, 'Figuren ohne Palettenfilter');
  assert.match(mainSrc, /retroize\(ic, sw, sh/, 'Gebäude ohne Palettenfilter');
  // Gebäude brauchen wie die Einheiten eine dunkle Umrisslinie, sonst
  // verschwimmen sie mit dem Boden.
  assert.match(mainSrc, /const dark = makeCanvas\(sw, sh\)/, 'Gebäude ohne dunklen Umriss');
  // Die Menükulisse ist jetzt gemaltes Artwork — kein Palettenfilter nötig;
  // die Rückfall-Zeichnung bleibt aber erhalten.
  assert.match(mainSrc, /paintMenuBackdrop\(c, w, h\)/, 'Rückfall-Kulisse fehlt');
  // Kein weicher Lichtverlauf über den Gebäuden mehr.
  assert.equal(/const shadeG = c\.createLinearGradient/.test(mainSrc), false,
    'Gebäude bekommen wieder einen weichen Verlauf');
});

test('Kamera lässt die Karte das Bild füllen', () => {
  const start = mainSrc.indexOf('function cameraLimits(');
  const body = mainSrc.slice(start, start + 1200);
  // 9 Kacheln Spielraum ließen den grauen Rand in die Bildecken ragen.
  assert.match(body, /const slack = 0;/, 'Kamera hat wieder Spielraum über den Kartenrand');
  assert.equal(/VIEW_SLACK, Math\.min\(g\.size \+ VIEW_SLACK/.test(mainSrc), false,
    'Harte Sicherung erlaubt wieder das Verlassen der Karte');
});

test('Gelände ohne diagonale Bänder', () => {
  // Ein einziges, alle 256 Bildpunkte wiederholtes Muster zieht diagonale
  // Bänder über die Karte; eine Helligkeitsänderung je Kachel erzeugt ein
  // Schachbrett. Beides ist auf den Fotos aufgetreten — beides darf nicht
  // zurückkommen.
  assert.match(mainSrc, /function tilePattern/, 'Es gibt keine Kachelvarianten');
  assert.match(mainSrc, /tilePattern\(kind, tx, ty\)/, 'Kachelvariante wird nicht je Kachel gewählt');
  assert.equal(/c\.translate\(\(ho % 97\)/.test(mainSrc), false, 'Kacheltextur wird verschoben');
  assert.equal(/patchTone/.test(mainSrc), false, 'Helligkeitsstufen je Kachel sind zurück');
});

test('Oberfläche in Holz und Pergament, gotische Schrift', async () => {
  // Die Oberfläche war aus Glas, mit weichen Schatten und serifenloser
  // Systemschrift. Beides ist der Grund für den „modernen" Eindruck.
  assert.match(css, /font-family: 'Grenze Gotisch'/, 'Keine gotische Schrift eingebunden');
  assert.match(css, /@font-face/, 'Schriftdatei wird nicht geladen');
  assert.match(css, /--wood-edge/, 'Keine Holzfarben definiert');
  assert.equal(/backdrop-filter: blur\((8|10)px\)/.test(css), false,
    'Glas-Effekt ist zurück');
  assert.match(css, /sprites\.js|fonts\/grenze-gotisch\.ttf/, 'Schriftdatei fehlt im Stylesheet');
});

test('Neuerungen sind sichtbar, nicht nur im Tagebuch versteckt', async () => {
  const newsSrc = await readFile(resolve(root, 'src/whatsnew.js'), 'utf8');
  const journalSrc = await readFile(resolve(root, 'src/journal.js'), 'utf8');
  assert.match(html, /id="news-btn"/, 'Kein Neuigkeiten-Knopf im HUD');
  assert.match(html, /id="news-badge"/, 'Kein Abzeichen für ungelesene Fassungen');
  assert.match(css, /\.whatsnew/, 'Stylesheet für die Karte fehlt');
  assert.match(css, /\.news-btn/, 'Stylesheet für den Knopf fehlt');
  assert.match(newsSrc, /export function showWhatsNew/, 'Karte lässt sich nicht öffnen');
  assert.match(newsSrc, /markVersionSeen/, 'Karte merkt sich nicht, dass sie gelesen wurde');
  assert.match(journalSrc, /export function hasUnseenVersion/, 'Ungelesene Fassung wird nicht erkannt');
  assert.match(journalSrc, /stein-stahl\.seen\.v1/, 'Gelesen-Status wird nicht gespeichert');
  assert.match(mainSrc, /announceRelease/, 'Neuerungen werden beim Start nicht angekündigt');
  assert.match(mainSrc, /showWhatsNew\(\)/, 'Fassungskarte wird nie angezeigt');
  assert.match(mainSrc, /data-whatsnew/, 'Im Startmenü fehlt der Weg zu den Neuerungen');
});

test('Patchnotes nennen die laufende Fassung und den Abstand', () => {
  assert.match(mainSrc, /patch-tag/, 'Laufende Fassung wird nicht markiert');
  assert.match(mainSrc, /Seit deinem letzten Besuch/, 'Abstand zur letzten Fassung fehlt');
  assert.match(mainSrc, /KIND_LABEL/, 'Änderungsarten werden nicht benannt');
});

test('Fassungskarte hat eine echte Kartenfläche (Layout-Absicherung)', async () => {
  const newsSrc = await readFile(resolve(root, 'src/whatsnew.js'), 'utf8');
  // Der Fehler von 1.8.0: kein .wn-card, und CSS stilisierte `.whatsnew > div`,
  // was die Knopfleiste traf statt die Karte. Auf dem Handy lag alles lose
  // übereinander.
  assert.match(newsSrc, /class="wn-card"/, 'Karte hat keine eigene Fläche');
  assert.match(css, /\.whatsnew \.wn-card \{/, 'Stylesheet für die Kartenfläche fehlt');
  assert.ok(!/\.whatsnew > div/.test(css), 'Kindselektor trifft die Knopfleiste statt die Karte');
  // Jede Hülle, die im Markup geöffnet wird, muss auch geschlossen werden.
  const cardPart = newsSrc.slice(newsSrc.indexOf('<div class="wn-card"'));
  const opens = (cardPart.match(/<div /g) || []).length;
  const closes = (cardPart.match(/<\/div>/g) || []).length;
  assert.equal(opens, closes, 'div-Hüllen der Karte sind nicht ausbalanciert');
  // Handy: eigene, kompaktere Regeln.
  assert.match(css, /@media \(max-width: 560px\)[\s\S]*\.whatsnew \.wn-card/, 'Kein Handy-Layout für die Karte');
});

test('Layout-Prüfung deckt Handy und Desktop ab und läuft in der CI', async () => {
  const tool = await readFile(resolve(root, 'tools/layout-check.mjs'), 'utf8');
  // Ohne echten Browser ist jede Layout-Aussage geraten — genau daran ist
  // 1.8.1 gescheitert. Die Prüfung muss deshalb alle Bildschirmklassen laden.
  for (const size of ['360', '390', '844', '768', '1280', '1920']) {
    assert.ok(tool.includes(`w: ${size}`), `Bildschirmbreite ${size} wird nicht geprüft`);
  }
  assert.match(tool, /--shots/, 'Bildschirmfotos sind nicht abrufbar');
  assert.match(tool, /updateBuildBar/, 'Bauleiste wird nicht in die Messung geholt');
  // und der Workflow muss sie ausführen.
  const flow = await readFile(resolve(root, '..', '.github/workflows/stein-und-stahl-layout.yml'), 'utf8');
  assert.match(flow, /layout-check\.mjs/, 'Workflow ruft die Layout-Prüfung nicht auf');
  assert.match(flow, /puppeteer browsers install/, 'Workflow installiert keinen Browser');
});

test('HUD-Maße werden gemessen statt geraten', async () => {
  // Trupp-Leiste und Kopfzeile melden ihre Höhe; Minimap, Meldungen und der
  // „Neu“-Knopf rechnen damit. Feste Pixelwerte hatten sich überdeckt.
  assert.match(mainSrc, /--squad-h/, 'Trupp-Leiste meldet ihre Höhe nicht');
  assert.match(mainSrc, /--topbar-h/, 'Kopfzeile meldet ihre Höhe nicht');
  assert.match(css, /--hud-bottom/, 'Gemeinsame HUD-Maße fehlen');
  assert.match(css, /top: calc\(var\(--hud-top\) \+ var\(--topbar-h\)/, 'Minimap richtet sich nicht nach der Kopfzeile');
  assert.match(css, /calc\(var\(--hud-bottom\) \+ var\(--squad-h/, '„Neu“-Knopf weicht der Trupp-Leiste nicht aus');
  // Startkarte darf nie höher als das Fenster werden.
  assert.match(css, /\.menu-card \{[^}]*max-height: calc\(100vh - 36px\)/, 'Startkarte kann über den Bildschirm hinauswachsen');
});

test('Karte ist isometrisch und die Projektion ist umkehrbar', () => {
  // Rautenbreite ist die Kachel, die Höhe ein fester Bruchteil davon.
  // Vorher war es genau die Hälfte (2:1) — dieser Blick kippte so steil nach
  // unten, dass sich die Karte beim Spielen wie eine schräge Fläche anfühlte.
  assert.match(mainSrc, /const ISO_HW = TILE;/, 'Rautenbreite ist nicht gesetzt');
  assert.match(mainSrc, /const ISO_FORESHORTEN = 0\.\d+;/, 'Stauchung der Raute fehlt');
  assert.match(mainSrc, /const ISO_HH = TILE \* ISO_FORESHORTEN;/,
    'Rautenhöhe folgt nicht der Stauchung');
  // Flacher als 2:1, aber deutlich isometrisch: zwischen 0,35 und 0,48.
  const m = mainSrc.match(/const ISO_FORESHORTEN = (0\.\d+);/);
  const f = m ? Number(m[1]) : 0.5;
  assert.ok(f >= 0.35 && f <= 0.48, `Stauchung ${f} liegt außerhalb des spielbaren Bereichs`);
  // Hinweg
  assert.match(mainSrc, /\(dx - dy\) \* ISO_HW \* z/, 'Projektion rechnet nicht isometrisch');
  // Rückweg: dx = u/(2HW) + v/(2HH), dy = v/(2HH) − u/(2HW) — ohne diese
  // Form war der Rückweg die Identität und Klicks trafen daneben.
  assert.match(mainSrc, /u \/ \(2 \* ISO_HW\) \+ v \/ \(2 \* ISO_HH\)/, 'Rückrechnung x fehlt oder ist falsch');
  assert.match(mainSrc, /v \/ \(2 \* ISO_HH\) - u \/ \(2 \* ISO_HW\)/, 'Rückrechnung y fehlt oder ist falsch');
  // Kacheln sind Rauten, nicht Rechtecke.
  assert.match(mainSrc, /function isoPath/, 'Kachelpfad ist keine Raute');
  assert.match(mainSrc, /function drawIsoTile/, 'Geländekacheln werden nicht als Rauten gemalt');
  // Gebäude als Körper mit Dach.
  const spritesSrc = globalThis.__spritesSrc || '';
  assert.match(mainSrc, /drawBuildingIso/, 'Gebäude werden nicht isometrisch gezeichnet');
});

test('Gebäude haben zwei Wände und ein Dach', async () => {
  const spritesSrc = await readFile(resolve(root, 'src/sprites.js'), 'utf8');
  assert.match(spritesSrc, /export function drawBuildingIso/, 'Isometrische Gebäudezeichnung fehlt');
  assert.match(spritesSrc, /function isoHouse/, 'Hauskörper fehlt');
  assert.match(spritesSrc, /const N = \{ x: 0, y: -by \}/, 'Grundrissraute ist nicht definiert');
  // Wandflächen Süd→West und Süd→Ost sowie ein First über der Grundfläche.
  assert.match(spritesSrc, /wallFace\(S, W/, 'linke Wand fehlt');
  assert.match(spritesSrc, /wallFace\(S, E/, 'rechte Wand fehlt');
  assert.match(spritesSrc, /const RA = /, 'Dachfirst fehlt');
});

test('Jeder Gebäudetyp hat eine eigene Silhouette', async () => {
  const spritesSrc = await readFile(resolve(root, 'src/sprites.js'), 'utf8');
  const start = spritesSrc.indexOf('export function drawBuildingIso');
  const body = spritesSrc.slice(start);
  // Alle Typen aus der Konfiguration müssen einen eigenen Fall haben.
  const configSrc = await readFile(resolve(root, 'src/config.js'), 'utf8');
  const block = configSrc.slice(configSrc.indexOf('export const BUILDINGS'), configSrc.indexOf('export const NODE_TYPES'));
  // Nur echte Gebäude: sie tragen ein Feldmaß w × h. Forschungen (handcart,
  // forging …) stehen im selben Block und haben keins.
  const types = [...block.matchAll(/^\s{2}(\w+): \{([\s\S]*?)^\s{2}\},/gm)]
    .filter((m) => /\bw: \d+, h: \d+/.test(m[2]))
    .map((m) => m[1]);
  assert.ok(block.length > 100, 'BUILDINGS-Block nicht gefunden');
  assert.ok(types.length >= 8, `zu wenige Gebäudetypen gefunden: ${types.join(', ')}`);
  for (const type of types) {
    assert.ok(body.includes(`case '${type}': {`), `eigene Form für ${type} fehlt`);
  }
  // Die Besonderheiten, an denen man die Typen erkennt.
  assert.match(body, /isoTower\(/, 'Turm fehlt');
  assert.match(body, /isoProps\(ctx, 'horses'/, 'Pferde am Stall fehlen');
  assert.match(body, /isoProps\(ctx, 'logs'|Holzstapel sichtbar/, 'Holzlager ohne Holz');
  assert.match(body, /aditX/, 'Mine ohne Stollen');
  assert.match(body, /'crop'|Furchen/, 'Acker ohne Furchen');
});

test('Figuren und Bäume stehen in der Perspektive', async () => {
  const spritesSrc = await readFile(resolve(root, 'src/sprites.js'), 'utf8');
  const mainSrc = await readFile(resolve(root, 'src/main.js'), 'utf8');
const spriteSrc = await readFile(resolve(root, 'src/sprites.js'), 'utf8');
  assert.match(spritesSrc, /export function drawUnit\(ctx, unit, def, time, tsSec = 1, persp = null\)/,
    'drawUnit nimmt keine Perspektive an');
  assert.match(spritesSrc, /if \(persp\) \{\s*ctx\.save\(\);\s*ctx\.scale\(/,
    'Perspektive wird nicht angewendet');
  // Die Szene muss den Faktor auch übergeben, sonst wirkt er nirgends.
  assert.match(mainSrc, /const persp = \{ sx: [\d.]+, sy: [\d.]+ \}/, 'Perspektivfaktor fehlt in der Szene');
  assert.match(mainSrc, /drawUnit\(c, figure, unitDef, animTime, 1, persp\)/, 'Szene übergibt die Perspektive nicht');
  assert.match(mainSrc, /scale\(step \* grow \* [\d.]+, step \* grow \* [\d.]+\)/, 'Bäume bleiben ungestaucht');
});

test('Kamera: ein Weg für Ziehen, Tasten und Zoom', () => {
  // Eine Umrechnung für alle: Bildschirmversatz → Welt. Draw und Tasten nutzen
  // dieselbe Funktion, sonst laufen die Richtungen auseinander.
  assert.match(mainSrc, /function panBy\(dxScreen, dyScreen, zoom = ui\.camera\.zoom\)/,
    'zentrale Ziehfunktion fehlt');
  assert.match(mainSrc, /ui\.camera\.x = panning\.camX;[\s\S]{0,200}panBy\(dx, dy\)/,
    'Ziehen nutzt nicht die zentrale Umrechnung');
  assert.match(mainSrc, /panBy\(\(-kx \/ len\) \* speed, \(-ky \/ len\) \* speed\)/,
    'Tasten laufen nicht in Bildschirmrichtung');
  // Grenzen aus den Bildecken, nicht aus halben Kantenlängen.
  assert.match(mainSrc, /function cameraLimits\(zoom = ui\.camera\.zoom\)/,
    'Kamera-Grenzen fehlen');
  assert.match(mainSrc, /const minX = b\.x0 - ui\.camera\.x/, 'Grenzen werden nicht über die Bildecken gerechnet');
  assert.ok(!/const halfX = \(b\.x1 - b\.x0\) \/ 2/.test(mainSrc), 'alte halbe Kantenlänge steckt noch in der Klemme');
  // Rechtsziehen schiebt die Karte, kurzer Rechtsklick gibt den Befehl.
  assert.match(mainSrc, /right: true, moved: false/, 'Rechtsziehen ist nicht verdrahtet');
  assert.match(mainSrc, /if \(!dragged\) handleRightClick/, 'Rechtsklick-Befehl fehlt beim Loslassen');
});

test('Auswahlrahmen liegt auf dem Bildschirm, nicht in der Welt', () => {
  // Ein in Weltkoordinaten aufgespannter Rahmen wird in der Raute gedreht und
  // passt nicht mehr zum gezogenen Rechteck.
  assert.match(mainSrc, /ui\.dragRect = \{ x0: ui\.dragStart\.x, y0: ui\.dragStart\.y, x1: e\.clientX, y1: e\.clientY \}/,
    'Rahmen wird nicht in Bildschirmkoordinaten geführt');
  assert.match(mainSrc, /function selectInRect\(rect, additive\)/, 'Auswahl nimmt kein Bildschirmrechteck');
  const body = mainSrc.slice(mainSrc.indexOf('function selectInRect'), mainSrc.indexOf('function clearSelection'));
  assert.match(body, /worldToScreen\(u\.x/, 'Treffer werden nicht über die Bildposition geprüft');
  assert.ok(!/worldToScreen\(r\.x0/.test(mainSrc), 'Rahmen wird noch über Weltkoordinaten gezeichnet');
});

test('Hinweisbanner schluckt keine Klicks', async () => {
  const cssSrc = await readFile(resolve(root, 'style.css'), 'utf8');
  assert.match(cssSrc, /\.hint, \.hint \* \{ pointer-events: none; \}/,
    'Hinweisbanner fängt weiterhin Maus und Finger ab');
});

test('Hauptmenü: Leiste, Wappen und Kulisse', () => {
  const cssSrc = css;
  assert.match(mainSrc, /class="menu-hall"/, 'Menüleiste fehlt');
  assert.match(mainSrc, /class="menu-emblem"/, 'Wappen fehlt');
  assert.match(mainSrc, /function paintMenuEmblem\(/, 'Wappen wird nicht gemalt');
  assert.match(mainSrc, /paintMenuBackdrop/, 'gemalte Kulisse wird nicht genutzt');
  const scene = readFileSync(resolve(root, 'src/menuscene.js'), 'utf8');
  assert.match(scene, /export function paintMenuBackdrop/, 'Kulissen-Modul fehlt');
  // Kein Bild als Kulisse: alles gezeichnet.
  assert.ok(!/\.(png|jpe?g|webp)/.test(scene), 'Kulisse lädt eine Bilddatei');
  for (const part of ['menu-hall', 'menu-emblem', 'menu-shield', 'shield-plate']) {
    assert.match(cssSrc, new RegExp(`\\.${part}`), `Stylesheet für ${part} fehlt`);
  }
  // Die Startkarte darf nicht über den Bildschirm hinauswachsen. Der Rand ist
  // 20 px statt 28 px, damit auf 360×640 auch die Fußzeile im Bild bleibt.
  assert.match(cssSrc, /max-height: calc\(100vh - 20px\)/, 'Startkarte kann über den Bildschirm hinauswachsen');
  // Für sehr niedrige Fenster gibt es eigene Regeln — sonst rutscht die
  // Fußzeile unter den Rand.
  assert.match(cssSrc, /@media \(max-height: 700px\)/, 'Keine Regeln für niedrige Fenster');
});

test('Neue Partie schließt das Menü und startet die Uhr', () => {
  const start = mainSrc.lastIndexOf('function startNewGame(');
  const body = mainSrc.slice(start, start + 900);
  assert.match(body, /els\.overlay\.hidden = true/, 'Menü bleibt nach Partiestart offen');
  assert.match(body, /ui\.paused = false/, 'Partie bleibt nach dem Start auf Pause');
  assert.match(mainSrc, /const tc = game\.townCenter\(0\);/, 'eigenes Dorfzentrum wird nicht gesucht');
  assert.match(mainSrc, /frameStartVillage\(tcX, tcY\)/, 'Kamera steht nicht beim eigenen Dorf');
});

test('Startblick zeigt das ganze Dorfzentrum (Hochformat-Fehler)', () => {
  // Auf 390 × 844 Punkten ragte das Dorfzentrum über den Bildrand: bei Zoom 1
  // deckt die Raute nur gut drei Kacheln Breite ab. Der Startzoom muss deshalb
  // aus der Bildbreite kommen, nicht fest 1 sein.
  const start = mainSrc.indexOf('function startupZoom(');
  assert.ok(start > 0, 'Startzoom wird nicht berechnet');
  const body = mainSrc.slice(start, start + 600);
  assert.match(body, /START_VILLAGE \* 2 \* ISO_HW/, 'Startzoom kennt die Dorfbreite nicht');
  assert.match(body, /w \* 0\.7/, 'Dorf darf wieder die ganze Breite füllen und wird abgeschnitten');
  assert.match(body, /Math\.max\(0\.5, Math\.min\(1,/, 'Startzoom ist nach oben oder unten offen');
  // Der Blick setzt denselben Zoom wie der Start — „H zum Dorf“ springt sonst
  // wieder in die Nahansicht.
  const home = mainSrc.slice(mainSrc.indexOf('function focusHomeVillage('));
  assert.match(home.slice(0, 600), /frameStartVillage\(x, y\)/, 'Dorfsprung nutzt nicht den Startblick');
});

test('Titelbild zeigt das gemalte Wappen statt eines Canvas-Ambosses', async () => {
  // Der flache Canvas-Amboss neben der Wortmarke war der schwächste Teil des
  // Vorspanns. Jetzt steht dort das gemalte Schild; logo.js zeichnet nur noch
  // die Wortmarke (emblem: false), damit sie nicht doppelt erscheint.
  assert.match(html, /id="intro-emblem"[^>]+emblem-512\.png/, 'gemaltes Wappen fehlt im Vorspann');
  const introSrc = await readFile(resolve(root, 'src/introplayer.js'), 'utf8');
  assert.match(introSrc, /emblem: false/, 'Wortmarke zeichnet das Zeichen doppelt');
  // Das Wappen im Menü nutzt dieselbe kleine Fassung — 3,4 MB sind für ein
  // 120-px-Bild zu viel Last auf dem Handy.
  assert.match(mainSrc, /assets\/art\/emblem-512\.png/, 'Menü lädt noch das große Wappen');
  assert.equal(/assets\/art\/emblem\.png/.test(mainSrc), false, 'großes Wappen hängt noch im Code');
  assert.equal(/assets\/art\/emblem\.png/.test(html), false, 'großes Wappen hängt noch im HTML');
});

test('Menü: Wortmarke wird nicht gestaucht, Wappen steht in der Mitte', () => {
  // Auf dem Foto war die Wortmarke plattgedrückt und das Wappen ein kleiner
  // schwarzer Kasten in der Ecke. Beides lag am Skript bzw. am Rasterfeld.
  const body = mainSrc.slice(mainSrc.indexOf('function paintMenuLogo('));
  const head = body.slice(0, 2200);
  // Zeichenfläche = angezeigte Höhe, sonst drückt der Browser das Bild zusammen.
  assert.match(head, /const shown = cv\.clientHeight/, 'Anzeigehöhe wird nicht gelesen');
  assert.match(head, /const h = Math\.round\(shown\)/, 'Zeichenfläche weicht von der Anzeigehöhe ab');
  assert.equal(/const sh = Math\.max/.test(head), false, 'alte gestauchte Höhe steckt noch drin');
  // Das Wappen gehört in die Mitte des Menüs, nicht in die Schwierigkeitsleiste.
  assert.match(mainSrc, /class="menu-hero"/, 'Mitte des Menüs fehlt');
  assert.match(mainSrc, /class="menu-hero"[\s\S]{0,400}class="menu-emblem"/, 'Wappen steht nicht in der Mitte');
  assert.match(css, /\.menu-hero \.menu-emblem \{[^}]*position: absolute/, 'Wappen wird nicht über dem Bild platziert');
});

test('Wortmarke ist lesbar: D hat ein Loch, M ein Tal', async () => {
  // Auf den Fotos stand „STURM ÜBER AEM TAL": das D war ein Ring, das M ein Λ.
  // Deshalb werden die Formen jetzt gerastert und ihre Innenflächen geprüft.
  const { rasterize } = await import('../tools/glyph-preview.mjs');
  const cap = 90, pad = 18;
  const r = rasterize('DM', cap);
  const W = (g) => g.w * cap;
  const glyph = await import('../src/logo.js');
  const dW = glyph.GLYPH_TABLE.D.w * cap;
  const gap = cap * 0.18;
  const midY = pad + cap * 0.5;
  // D: Mitte des Buchstabens muss offen sein (Gegenlicht), linke Wand gefüllt.
  assert.equal(r.at(pad + dW * 0.5, midY), false, 'D ist innen gefüllt — kein Loch');
  assert.equal(r.at(pad + dW * 0.5, pad + cap * 0.05), true, 'D hat keine obere Wand');
  assert.equal(r.at(pad + dW * 0.5, pad + cap * 0.95), true, 'D hat keine untere Wand');
  // M: zwischen den Stämmen liegt unten eine Lücke, oben ein Berg.
  const mx = pad + dW + gap;
  const mw = W(glyph.GLYPH_TABLE.M);
  // Beim Block-M öffnet sich oben das V und läuft unten in der Mitte zu.
  assert.equal(r.at(mx + mw * 0.5, pad + cap * 0.12), false, 'M ist oben zu — sieht wie ein Π aus');
  assert.equal(r.at(mx + mw * 0.5, pad + cap * 0.93), true, 'M läuft unten nicht zu — sieht wie ein Λ aus');
});

test('Wortmarke hat für jedes Zeichen eine Form', async () => {
  // Das D fehlte in der Glyphentabelle — im Menü stand „STURM ÜBER EM TAL“.
  const logo = await import('../src/logo.js');
  for (const ch of logo.GAME_TITLE) {
    if (ch === ' ') continue;
    assert.ok(logo.hasGlyph(ch), `Für „${ch}“ gibt es keine Form`);
  }
  for (const ch of logo.GAME_SUBTITLE) {
    if (ch === ' ') continue;
    assert.ok(logo.hasGlyph(ch), `Für „${ch}“ gibt es keine Form`);
  }
});

test('Gebäude haben eigene Formen, nicht alle dasselbe Walmdach', () => {
  // Auf dem Sprite-Blatt waren Kaserne, Stall, Schmiede und Werkstatt nur an
  // der Dachfarbe zu unterscheiden — überall dasselbe Fachwerkhaus.
  assert.match(spriteSrc, /shape = 'hip'/, 'Dachform ist nicht wählbar');
  assert.match(spriteSrc, /if \(shape === 'gable'\)/, 'Satteldach fehlt');
  assert.match(spriteSrc, /stone = false/, 'Mauerwerk ist nicht wählbar');
  assert.match(spriteSrc, /if \(stone\) \{/, 'Steinmauerwerk fehlt');
  // Die Gebäude, die anders aussehen müssen als ein Wohnhaus:
  // Nur im Iso-Renderer suchen: drawBuilding (frontal) ist Altbestand und
  // enthält dieselben Gebäudenamen weiter oben in der Datei.
  const iso = spriteSrc.slice(spriteSrc.indexOf('export function drawBuildingIso'));
  for (const t of ['barracks', 'blacksmith', 'siegeWorkshop', 'stable']) {
    const start = iso.indexOf(`case '${t}': {`);
    assert.ok(start > 0, `${t} fehlt im Iso-Renderer`);
    const block = iso.slice(start, iso.indexOf('break;', start));
    assert.match(block, /shape: 'gable'/, `${t} hat kein Satteldach`);
  }
  for (const t of ['barracks', 'blacksmith', 'siegeWorkshop']) {
    const start = iso.indexOf(`case '${t}': {`);
    const block = iso.slice(start, iso.indexOf('break;', start));
    assert.match(block, /stone: true/, `${t} ist kein Steinbau`);
  }
  // Der Acker ist ein Feld, kein Haus mit Feldfläche.
  const farmStart = spriteSrc.indexOf("case 'farm': {", spriteSrc.indexOf('export function drawBuildingIso'));
  const farm = spriteSrc.slice(farmStart, spriteSrc.indexOf('break;', farmStart));
  assert.equal(/isoHouse\(/.test(farm), false, 'Acker zeichnet wieder ein Haus');
  assert.match(farm, /Furchen|Getreidebüschel/, 'Acker hat kein Feld');
});

test('Figuren: Gesicht frei, harte Farbstufen, dunkler Umriss', () => {
  // Der Haar-Bogen lief quer durchs Gesicht (sah wie eine Augenbinde aus),
  // die Tunika hatte einen weichen Verlauf und die Figur keinen Umriss.
  const start = spriteSrc.indexOf('export function drawUnit');
  const unit = spriteSrc.slice(start, spriteSrc.indexOf('function drawHorseman', start));
  assert.equal(/const torso = ctx\.createLinearGradient/.test(unit), false,
    'Tunika hat wieder einen Verlauf');
  assert.match(unit, /tunikaHell|tunikaMittel/, 'Tunika ohne harte Tonstufen');
  assert.match(unit, /Dunkler Umriss um Kopf und Rumpf/, 'Figuren ohne Umriss');
  // Der Haaransatz muss über den Augen liegen (headY - 1.6), nicht darauf.
  assert.match(unit, /ctx\.ellipse\(0, headY - 1\.6, 4\.9, 4\.2, 0, Math\.PI, Math\.PI \* 2\)/,
    'Haar liegt wieder quer im Gesicht');
});

test('Birken haben keinen weißen Stamm mehr', () => {
  // Auf der Karte standen weiße Pfosten mit Krone: der Birkenstamm war cremeweiß.
  assert.equal(/'#d8d2c0'/.test(spriteSrc), false, 'weißer Birkenstamm ist zurück');
  const start = spriteSrc.indexOf('// Birke:');
  const birch = spriteSrc.slice(start, start + 900);
  assert.match(birch, /Rindenringe|#3f3a33/, 'Birke ohne dunkle Rinde');
});

test('Bäume sind eine Krone, keine Blasenwolke', () => {
  // Jeder Ballen hatte drei eigene Kreise mit Lichtsichel — am Ende sah der
  // Baum aus wie ein Stapel Kugeln. Jetzt wird die Krone in einer Bahn
  // gefüllt und die Lichtseite folgt dem Rand.
  assert.match(spriteSrc, /function crownMass\(/, 'Kronenmasse fehlt');
  const crown = spriteSrc.slice(spriteSrc.indexOf('function crownMass('), spriteSrc.indexOf('function drawTree('));
  assert.match(crown, /path\(-s \* 0\.05, -s \* 0\.06\)/, 'Lichtseite folgt dem Laubrand nicht');
  // Laub- und Birkenkrone müssen die gemeinsame Masse nutzen, nicht eigene Kreise.
  const laub = spriteSrc.slice(spriteSrc.indexOf("} else if (type === 1) {"), spriteSrc.indexOf('  ctx.restore();\n}\n', spriteSrc.indexOf("} else if (type === 1) {")));
  assert.match(laub, /crownMass\(ctx, s, \[/, 'Laubbaum ohne Kronenmasse');
  assert.equal(/createRadialGradient/.test(laub), false, 'Laubbaum mit weichem Verlauf');
});

test('Bergwerk ist ein Felshang mit Stollen, kein Pilz', () => {
  const iso = spriteSrc.slice(spriteSrc.indexOf('export function drawBuildingIso'));
  const start = iso.indexOf("case 'miningCamp': {");
  const mine = iso.slice(start, iso.indexOf('break;', start));
  assert.match(mine, /Stollen/, 'Mine ohne Stollen');
  assert.equal(/createLinearGradient/.test(mine), false, 'Mine mit weichem Verlauf');
  // Der Fels hat zwei sichtbare Wände und ein Plateau, keine Kuppe auf Schacht.
  assert.match(mine, /Südost-Wand/, 'Felswand fehlt');
  assert.match(mine, /Deckfläche/, 'Felsplateau fehlt');
});

test('Holzfällerlager: das Dach liegt auf den Pfosten', () => {
  const iso = spriteSrc.slice(spriteSrc.indexOf('export function drawBuildingIso'));
  const start = iso.indexOf("case 'lumberCamp': {");
  const camp = iso.slice(start, iso.indexOf('break;', start));
  // Ein flaches Brett in der Luft war der alte Zustand: Dachhöhe pro Ecke.
  assert.match(camp, /const hOf = \(pt\)/, 'Dachhöhe hängt nicht an den Ecken');
  assert.match(camp, /post\(N\); post\(W\); post\(E\);/, 'Pfosten stehen nicht auf den Ecken');
});

test('Boden kachelt nicht: ein Grundton, Flecken nur über die Makro-Textur', () => {
  const ground = spriteSrc.slice(spriteSrc.indexOf('function drawGroundTile('),
    spriteSrc.indexOf('export function createMacroCanvas('));
  // Jede Kachelvariante hatte einen eigenen Grundton. Da die Kacheln ihre
  // Variante auswürfeln, lag über der Karte ein Schachbrett aus Quadraten.
  const tones = ground.match(/const baseTone = \[[^\]]*\]/);
  assert.equal(tones, null, 'Kacheln haben wieder eigene Grundtöne');
  assert.match(ground, /ctx\.fillStyle = '#74953e';/, 'kein gemeinsamer Grundton');
  // Alles, was über den Rand ragt, muss umgebrochen gezeichnet werden, sonst
  // bleibt die Kachelkante als Gitter sichtbar.
  assert.match(ground, /const wrapped = \(draw\)/, 'Kachel zeichnet nicht umgebrochen');
  // Kein Verlauf im Boden.
  assert.equal(/createLinearGradient|createRadialGradient/.test(ground), false,
    'Boden mit weichem Verlauf');
});

test('Erde und Fels ohne durchlaufende Linien und Verläufe', () => {
  const dirt = spriteSrc.slice(spriteSrc.indexOf('export function drawDirtTile('),
    spriteSrc.indexOf('export function drawWaterTile('));
  assert.equal(/createLinearGradient/.test(dirt), false, 'Erde mit Verlauf');
  // Die alten Rillen liefen von Rand zu Rand und zogen sich als Bänder durch
  // die ganze Karte.
  assert.equal(/moveTo\(-ts \* 0\.05/.test(dirt), false, 'Erdrille läuft über die ganze Kachel');
  const rock = spriteSrc.slice(spriteSrc.indexOf('export function drawRockTile('),
    spriteSrc.indexOf('export function drawResource('));
  assert.equal(/createLinearGradient/.test(rock), false, 'Fels mit Verlauf');
  assert.match(rock, /Gesteinsplatten/, 'Fels ohne Platten');
});

test('Makro-Textur ist neutral und wird schwach aufgetragen', () => {
  // Die Flecken lagen über Gras UND Erde; rein grüne Töne zogen braune Wege
  // ins Grünliche. Und mit 0,3 Deckkraft las die Schicht über Wasser wie Nebel.
  assert.match(spriteSrc, /rgba\(255, 255, 255, \.13\)/, 'Makro ohne neutrale Flecken');
  assert.equal(/rgba\(190, 208, 116, \.34\)/.test(spriteSrc), false, 'alte grüne Makro-Flecken sind zurück');
  assert.match(mainSrc, /globalAlpha = 0\.16;/, 'Makro wird zu stark aufgetragen');
});

test('Wolkenschatten sind klein und ausgefranst, keine schiefe Fläche', () => {
  // Eine Wolke mit 9–12 Kacheln Radius deckte ein Drittel des Bildes ab; ihre
  // gerade Kante las sich wie eine schiefe Fläche über der Karte.
  const body = mainSrc.slice(mainSrc.indexOf('function drawCloudShadows('),
    mainSrc.indexOf('function drawResourceNode('));
  const radii = [...body.matchAll(/r: ([\d.]+)/g)].map((m) => Number(m[1]));
  assert.ok(radii.length >= 3, 'Wolkenliste fehlt');
  assert.ok(Math.max(...radii) <= 6, `Wolke mit Radius ${Math.max(...radii)} Kacheln ist zu groß`);
  assert.match(body, /quadraticCurveTo\(px, py, mx, my\)/, 'Wolkenrand ist nicht ausgefranst');
});
