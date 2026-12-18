import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('v15.16: Kein teures backdrop-blur-sm über Weltkarte und Overlays', () => {
  const filesToCheck = [
    'templates/worldmap.html',
    'src/ui/ui_render_views.js',
    'src/ui/ui_render_overlays.js',
    'src/ui/ui_render_core.js'
  ];
  for (const rel of filesToCheck) {
    const content = readFileSync(join(ROOT, rel), 'utf8');
    assert.equal(content.includes('backdrop-blur-sm'), false, `${rel} sollte kein backdrop-blur-sm mehr nutzen`);
  }
});

test('v15.16: Hintergrund-Ticker pausieren bei document.hidden & Radar-Modul arbeitet nach Auslagerung sauber', () => {
  const uiCoreSrc = readFileSync(join(ROOT, 'src/ui/ui_core.js'), 'utf8');
  assert.ok(uiCoreSrc.includes('document.hidden'), 'ui_core.js pausiert UI.update-Ticker bei verdecktem Tab');
  assert.ok(uiCoreSrc.includes('visibilitychange'), 'ui_core.js aktualisiert beim Zurückkehren sofort');

  const netSrc = readFileSync(join(ROOT, 'src/network.js'), 'utf8');
  assert.match(netSrc, /if\s*\(typeof document !== 'undefined' && document\.hidden\)\s*return;\s*this\.sendHeartbeat\(true\)/,
    'network.js sendet periodischen Heartbeat nur bei sichtbarem Tab');

  const dockSrc = readFileSync(join(ROOT, 'src/ui/ui_desktop_dock.js'), 'utf8');
  assert.ok(dockSrc.includes('AUFGABEN ▶'), 'Desktop-Dock nutzt konsistentes Label AUFGABEN ▶');

  const dom = loadBundle(join(ROOT, 'app.js'));
  try {
    const { Game } = dom.window;
    assert.equal(typeof Game.drawSectorRadar, 'function', 'Game.drawSectorRadar ist über src/game/game_radar.js verfügbar');
  } finally {
    dom.window.close();
  }
});
