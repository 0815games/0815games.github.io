import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.28 3D-Minispiele: Direktklick-Raycasting & echte 3D-Schaltkreis-Leitungen', () => {
  const mgScenes = read('src/game/world3d/minigame_scenes.js');
  const engine = read('src/game/world3d_engine.js');

  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'memory'/, '3D-Memory-Tasten tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'wiring'/, '3D-Schaltkreis-Felder tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'safecracker'/, '3D-Tresor-Walzen tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'dice'/, '3D-Würfel tragen mgAction');
  assert.match(mgScenes, /armSpecs/, '3D-Schaltkreis zeichnet drehbare Rohrsegmente pro Kachel');
  assert.match(engine, /_findMinigameInteractiveAt/, 'world3d_engine.js raycastet interaktive 3D-Minispiel-Meshes');
  assert.match(engine, /MiniGames\.wiring\.rotate/, 'Direktklick auf 3D-Schaltkreis dreht die Leitung');
});

test('v15.28 3D-V.A.T.S. & Duell: Partikelpool, Heil-/Gegenangriff-Effekte & K.O.-Animation', () => {
  const engine = read('src/game/world3d_engine.js');

  assert.match(engine, /_spawnVatsBurst/, '3D-Kampfbühne besitzt eigenen Partikel-Burst-Spawner');
  assert.match(engine, /v\.particles/, 'renderVatsFrame animiert den 3D-Partikelpool');
  assert.match(engine, /enemyKo/, 'Besiegter Gegner kippt in der 3D-Kampfbühne sauber um');
});

test('v15.28 3D-Kochritual & 3D-Rucksack-Tier-Modelle', () => {
  const preview = read('src/game/world3d/preview_models.js');
  const campHtml = read('templates/camp.html');
  const campUi = read('src/ui/ui_view_camp.js');
  const overlays = read('src/ui/ui_render_overlays.js');

  for (const bpToken of ['frame', 'expedition', 'cargo', 'military', 'metal']) {
    assert.ok(preview.includes(`id.includes('${bpToken}')`), `preview_models.js differenziert Rucksack-Tier ${bpToken}`);
  }
  assert.match(preview, /buildCookingPotPreviewContent/, 'preview_models.js exportiert 3D-Kochfeuer-Vorschau');
  assert.match(preview, /isFood/, 'preview_models.js routet gekochte Gerichte ins 3D-Food-Mesh statt Spritze');
  assert.match(preview, /id\.includes\('burnt'\)/, 'Verschmortes Gericht hat eigenes Glut-/Kohle-3D-Mesh');
  assert.match(campHtml, /id="camp-cook-3d-stage"/, 'camp.html enthält #camp-cook-3d-stage im Kochritual');
  assert.match(campUi, /__cookingPreview:\s*true/, 'startCookingRitual startet die 3D-Kochstelle im Ritual');
  assert.match(overlays, /id="backpack-3d-stage"/, 'openBackpackManager bindet #backpack-3d-stage ein');
  assert.match(overlays, /data-bp-preview/, 'Rucksack-Tier-Reihen aktualisieren die 3D-Vorschau live');
});

test('v15.28 3D-Stadt-Cinematic, Hologramm-Kompass & Nacht-Atmosphäre', () => {
  const scenesUi = read('src/ui/ui_overlay_scenes.js');
  const css = read('shell/style.css');
  const engine = read('src/game/world3d_engine.js');

  assert.match(scenesUi, /id="city-3d-backdrop"/, 'enterCityCinematic bettet #city-3d-backdrop hinter dem Stadttor ein');
  assert.match(scenesUi, /unmountScene/, '_cancelCityCinematic räumt die 3D-Stadtszene sauber auf');
  assert.match(css, /\.city-cinematic-3d/, 'style.css definiert .city-cinematic-3d');
  assert.match(engine, /compassSpecs/, 'Weltkarten-Hologramm zeichnet 4 Himmelsrichtungs-Kompassmarker');
  assert.match(engine, /_lastDarkness/, 'Überwelt unterstützt nächtliche Glühwürmchen-Partikel in Wald/Sumpf/Dschungel');
});
