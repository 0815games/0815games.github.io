import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = join(ROOT, '..');

test('v15.60: wiki.js & patch_notes_archive.js entlasten app.js deutlich', () => {
  assert.ok(existsSync(join(ROOT, 'wiki.js')), 'wiki.js wurde als eigener Chunk gebaut');
  assert.ok(existsSync(join(ROOT, 'views_town.js')), 'views_town.js wurde als eigener Chunk gebaut');
  assert.ok(existsSync(join(ROOT, 'views_combat.js')), 'views_combat.js wurde als eigener Chunk gebaut');
  assert.ok(existsSync(join(ROOT, 'views_social.js')), 'views_social.js wurde als eigener Chunk gebaut');
  assert.ok(existsSync(join(ROOT, 'worker_world.js')), 'worker_world.js wurde als eigener Chunk gebaut');
  assert.ok(existsSync(join(ROOT, 'patch_notes_archive.js')), 'patch_notes_archive.js wurde gebaut');

  const appSize = statSync(join(ROOT, 'app.js')).size;
  assert.ok(appSize < 1600 * 1024, `app.js (${(appSize / 1024).toFixed(1)} kB) soll nach Code-Splitting unter 1600 kB bleiben`);

  const appSrc = readFileSync(join(ROOT, 'app.js'), 'utf8');
  assert.ok(!appSrc.includes('renderLiveDashboardHtml'), 'Wiki-Renderer ist nicht mehr im Initial-Bundle app.js');
  assert.ok(!appSrc.includes('15.49'), 'Mittlere Patch-Notes (<=15.50) sind in patch_notes_archive.js ausgelagert');

  const archSrc = readFileSync(join(ROOT, 'patch_notes_archive.js'), 'utf8');
  assert.ok(archSrc.includes('15.50') && archSrc.includes('15.01'), 'patch_notes_archive.js enthält v15.01 bis v15.50');

  const swSrc = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  assert.match(swSrc, /\.\/wiki\.js/);
  assert.match(swSrc, /SKIP_WAITING/);
});

test('v15.60: Lazy-Loader UI.loadWikiChunk lädt wiki.js bei Bedarf dynamisch nach', async () => {
  const { window: w, dom } = loadBundle(join(ROOT, 'app.js'), { coreOnly: true });
  try {
    assert.equal(w.WikiRenderLoaded, undefined, 'Ohne wiki.js ist WikiRenderLoaded noch nicht gesetzt');
    assert.equal(typeof w.UI.loadWikiChunk, 'function');
    assert.equal(typeof w.UI.renderWiki, 'function');

    w.document.body.innerHTML = '<div id="wiki-content"></div>';
    const meta = w.document.createElement('meta');
    meta.name = 'pipboy-build';
    meta.content = '15.60';
    w.document.head.appendChild(meta);

    let injectedSrc = null;
    const origAppend = w.document.head.appendChild.bind(w.document.head);
    w.document.head.appendChild = (el) => {
      if (el && el.tagName === 'SCRIPT' && String(el.src || '').includes('wiki.js')) {
        injectedSrc = el.getAttribute('src');
        w.eval(readFileSync(join(ROOT, 'wiki.js'), 'utf8'));
        setTimeout(() => { if (typeof el.onload === 'function') el.onload(); }, 0);
        return el;
      }
      return origAppend(el);
    };

    const ok = await w.UI.loadWikiChunk();
    assert.equal(ok, true, 'loadWikiChunk meldet Erfolg nach Laden von wiki.js');
    assert.equal(injectedSrc, 'wiki.js?v=15.60', 'wiki.js wird mit Versionstempel geladen');
    assert.equal(w.WikiRenderLoaded, true, 'WikiRenderLoaded ist nach Nachladen aktiv');
    assert.equal(typeof w.WikiRegistry?.getStats, 'function');
  } finally {
    dom.window.close();
  }
});

test('v15.60: Arcade-Portal & Pip-Boy PWA-Polish (pageshow, Offline-Status, Manifest)', () => {
  const dashJs = readFileSync(join(REPO_ROOT, 'arcade', 'dashboard.js'), 'utf8');
  assert.match(dashJs, /pageshow/);
  assert.match(dashJs, /resetLaunchState/);
  assert.match(dashJs, /syncOnlineStatus/);
  assert.match(dashJs, /prefetchSelectedWorld/);

  const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.id, './');
  assert.ok(Array.isArray(manifest.display_override) && manifest.display_override.includes('standalone'));
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 1);
});
