import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const SHELL_INDEX = readFileSync(join(ROOT, 'shell', 'index.html'), 'utf8');
const SHELL_ADMIN = readFileSync(join(ROOT, 'shell', 'admin.html'), 'utf8');

function createDom() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  return dom;
}

test('Patch 2: #hud-quickbar erscheint in switchView("map") & renderMapScanline nutzt dieselbe Kartenansicht', async () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { document, UI, Game } = window;
    Game.initCanvas = () => {};
    Game.state = {
      view: 'map',
      sector: { x: 4, y: 4 },
      player: { x: 25, y: 25, rot: 0 },
      hp: 80,
      maxHp: 100,
      rads: 10,
      lvl: 3,
      inventory: [
        { id: 'stimpack', count: 3 },
        { id: 'radaway', count: 2 },
      ],
      equip: {},
    };
    UI.els.view = document.getElementById('view-container');
    await UI.switchView('map');

    const quickbar = document.querySelector('#map-view #hud-quickbar');
    assert.ok(quickbar, '#hud-quickbar muss direkt in #map-view eingebunden sein');
    assert.ok(quickbar.textContent.includes('STIM (3)'), 'Quickbar zeigt Stimpack-Anzahl');
    assert.ok(quickbar.textContent.includes('RAD-AW (2)'), 'Quickbar zeigt RadAway-Anzahl');
    assert.ok(quickbar.textContent.includes('RADIO'), 'Quickbar zeigt Radio-Toggle');
    assert.ok(quickbar.classList.contains('no-joystick'), 'Quickbar verhindert versehentlichen Joystick-Start');

    // renderMapScanline delegiert auf die aktuelle Kartenansicht (kein doppelter D-Pad-Code)
    UI.renderMapScanline(UI.els.view);
    assert.ok(document.getElementById('map-zoom-hud'), 'renderMapScanline rendert die echte Kartenansicht');
    assert.ok(document.getElementById('hud-quickbar'), 'renderMapScanline enthält #hud-quickbar');
  } finally {
    dom.window.close();
  }
});

test('Patch 2: switchView() cached Templates im Speicher & speichert keine Fehlerantworten', async () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { document, UI, Game } = window;
    Game.initCanvas = () => {};
    Game.state = {
      view: 'map',
      sector: { x: 4, y: 4 },
      player: { x: 25, y: 25, rot: 0 },
      hp: 100,
      maxHp: 100,
      rads: 0,
      lvl: 1,
      inventory: [],
      equip: {},
      stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
      perks: {},
    };
    UI.els.view = document.getElementById('view-container');
    UI.renderStats = () => {};

    let fetchCount = 0;
    let shouldFail = false;
    window.fetch = async (url) => {
      fetchCount++;
      if (shouldFail) return { ok: false, status: 500, text: async () => '' };
      return { ok: true, text: async () => `<div id="char-cached-ok">CHAR ${url}</div>` };
    };

    await UI.switchView('char');
    assert.equal(fetchCount, 1, 'Erster Aufruf lädt Template via fetch');
    assert.ok(document.getElementById('char-cached-ok'));

    await UI.switchView('map');
    await UI.switchView('char');
    assert.equal(fetchCount, 1, 'Zweiter Aufruf nutzt den In-Memory-Template-Cache ohne fetch');

    UI.clearTemplateCache();
    shouldFail = true;
    await UI.switchView('char');
    assert.equal(fetchCount, 2, 'Nach Cache-Reset wird erneut geladen');
    assert.equal(UI.getCachedTemplate('char'), null, 'Fehlerhafte Antworten werden nicht gecacht');
  } finally {
    dom.window.close();
  }
});

test('Patch 2: shell/index.html & shell/admin.html nutzen sauberes <link>-CSS und überspringbare Boot-Sequenz', async () => {
  assert.doesNotMatch(SHELL_INDEX, /document\.write\(/, 'shell/index.html darf kein document.write verwenden');
  assert.doesNotMatch(SHELL_ADMIN, /document\.write\(/, 'shell/admin.html darf kein document.write verwenden');
  assert.match(SHELL_INDEX, /<link rel="stylesheet" href="style\.css">/, 'shell/index.html bindet style.css direkt per <link> ein');
  assert.match(SHELL_INDEX, /id="boot-skip-hint"/, 'Boot-Screen zeigt Skip-Hinweis');

  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
    beforeParse(w) {
      w.fetch = async () => ({ ok: true, text: async () => '15.06' });
      w.requestAnimationFrame = () => 1;
      w.cancelAnimationFrame = () => {};
    },
  });
  try {
    const { window } = dom;
    const { document } = window;
    window.eval('scriptsLoaded = true; if (typeof runBootSequence === "function") runBootSequence(null);');
    const bootSeq = document.getElementById('boot-sequence');
    bootSeq.dispatchEvent(new window.Event('click'));
    await new Promise(r => setTimeout(r, 80));
    assert.equal(bootSeq.style.display, 'none', 'Klick auf Boot-Sequenz überspringt Wartezeit');
    assert.equal(window.localStorage.getItem('pipboy_boot_seen'), '1', 'Wiederholungs-Flag wird gespeichert');
  } finally {
    dom.window.close();
  }
});
