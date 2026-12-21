import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function bootWorldmap() {
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
    runScripts: 'dangerously',
    url: 'https://example.test/PipBoy3000/',
    pretendToBeVisual: true
  });
  const {window} = dom;
  window.console = {log() {}, warn() {}, error() {}};
  window.fetch = () => Promise.resolve({ok: true, text: async () => '0.0.0', json: async () => ({})});
  window.eval(readFileSync(join(ROOT, 'app.js'), 'utf8'));
  const doc = window.document;

  const container = doc.createElement('div');
  container.id = 'view-container';
  container.innerHTML = readFileSync(join(ROOT, 'templates/worldmap.html'), 'utf8');
  doc.body.appendChild(container);

  const sectorBadge = doc.createElement('div');
  sectorBadge.id = 'val-sector-display';
  doc.body.appendChild(sectorBadge);

  const navPfeil = doc.createElement('div');
  navPfeil.id = 'nav-pfeil';
  navPfeil.style.display = 'none';
  navPfeil.innerHTML = '<canvas width="44" height="44"></canvas><span data-nav-text></span>';
  doc.body.appendChild(navPfeil);

  window.WorldGen.locations = {
    vault: {x: 4, y: 4},
    city: {x: 3, y: 3},
    oasis: {x: 1, y: 7},
    citadel: {x: 7, y: 1},
    ghostTown: {x: 8, y: 8},
  };

  window.Game.state = {
    inventory: [],
    caps: 100,
    equip: {},
    perks: {},
    special: {},
    stats: {STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5},
    statPoints: 0,
    perkPoints: 0,
    playerName: 'DONE',
    lvl: 1,
    xp: 0,
    kills: 0,
    hp: 100,
    maxHp: 100,
    rads: 0,
    saveSlot: 0,
    maxSlots: 50,
    quests: [],
    activeQuests: [],
    completedQuests: [],
    knownRecipes: [],
    explored: {},
    discoveredPOIs: {'3,3': ['C'], '8,5': ['K']},
    visitedSectors: ['8,3'],
    sectorEvents: [{id: 'fixed-test-ev', type: 'supply_drop', x: 6, y: 6, expiresAtTick: 9999}],
    notebook: [],
    sector: {x: 8, y: 3},
    player: {x: 25, y: 25},
    view: 'worldmap',
    worldSeed: 12345,
    nav: null,
  };
  window.Game.saveGame = () => {};

  const cvs = doc.getElementById('world-map-canvas');
  cvs.width = 900;
  cvs.height = 900;
  cvs.getBoundingClientRect = () => ({left: 0, top: 0, width: 900, height: 900, right: 900, bottom: 900});
  cvs.parentElement.getBoundingClientRect = () => ({left: 0, top: 0, width: 900, height: 900, right: 900, bottom: 900});

  const drawnTexts = [];
  window.HTMLCanvasElement.prototype.getContext = function() {
    return {
      scale() {},
      clearRect() {},
      fillRect() {},
      strokeRect() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      closePath() {},
      arc() {},
      fill() {},
      stroke() {},
      drawImage() {},
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      setLineDash() {},
      measureText(t) { return {width: String(t).length * 6}; },
      fillText(t) { drawnTexts.push(String(t)); },
      set fillStyle(v) {},
      set strokeStyle(v) {},
      set lineWidth(v) {},
      set shadowColor(v) {},
      set shadowBlur(v) {},
      set font(v) {},
      set textAlign(v) {},
      set textBaseline(v) {},
      set imageSmoothingEnabled(v) {},
    };
  };

  window.UI.mapState.scale = 3;
  window.UI.mapState.offsetX = 0;
  window.UI.mapState.offsetY = 0;
  window.UI.mapState.centeredOnce = true;
  window.UI.initWorldMapInteraction();

  return {window, doc, cvs, drawnTexts, close: () => dom.window.close()};
}

test('Ticket 1: Expliziter Tap/Klick auf einen POI fragt nur nach diesem einen POI (kein BEKANNTE ORTE-Modal)', () => {
  const {window, doc, cvs, close} = bootWorldmap();
  try {
    // Vault 101 bei [4,4] liegt bei scale=3, offset=0 bei (4*50+25)*3 = 675
    cvs.dispatchEvent(new window.MouseEvent('mousedown', {clientX: 675, clientY: 675, bubbles: true}));
    cvs.dispatchEvent(new window.MouseEvent('mouseup', {clientX: 675, clientY: 675, bubbles: true}));

    const poiOverlay = doc.getElementById('worldmap-poi-overlay');
    assert.equal(poiOverlay.classList.contains('hidden'), true, 'Vollständiges BEKANNTE ORTE-Overlay darf bei direktem POI-Klick nicht aufgehen');

    const prompt = doc.getElementById('nav-bestaetigung');
    assert.equal(prompt.classList.contains('hidden'), false, 'Einzel-POI-Nachfrage muss erscheinen');
    assert.match(doc.getElementById('nav-bestaetigung-title').textContent, /navigieren/i);
    assert.match(doc.getElementById('nav-bestaetigung-poi').textContent, /Vault 101/);
    assert.doesNotMatch(doc.getElementById('nav-bestaetigung-poi').textContent, /Rusty Springs|Funkturm/);
    assert.equal(doc.getElementById('nav-bestaetigung-ziel').textContent, '[4, 4]');
    assert.equal(doc.getElementById('nav-bestaetigung-ok').textContent, 'HIN NAVIGIEREN');

    // Bestätigen setzt Vault 101 als Navigationsziel
    doc.getElementById('nav-bestaetigung-ok').click();
    assert.equal(window.Game.state.nav.x, 4);
    assert.equal(window.Game.state.nav.y, 4);
    assert.equal(window.Game.state.nav.name, 'Vault 101');
    assert.equal(prompt.classList.contains('hidden'), true);

    // Auch Touch-Tap (iPhone Safari) auf Rusty Springs [3, 3] -> (3*50+25)*3 = 525
    // fragt nur nach Rusty Springs und lässt #worldmap-poi-overlay geschlossen
    const touchPoint = {clientX: 525, clientY: 525};
    const ts = new window.Event('touchstart', {bubbles: true, cancelable: true});
    ts.touches = [touchPoint];
    ts.changedTouches = [touchPoint];
    cvs.dispatchEvent(ts);
    const te = new window.Event('touchend', {bubbles: true, cancelable: true});
    te.touches = [];
    te.changedTouches = [touchPoint];
    cvs.dispatchEvent(te);
    assert.equal(poiOverlay.classList.contains('hidden'), true);
    assert.match(doc.getElementById('nav-bestaetigung-poi').textContent, /Rusty Springs/);
    assert.equal(doc.getElementById('nav-bestaetigung-ziel').textContent, '[3, 3]');
    window.Navigation.verwerfen();
    window.UI.mapState.letzterTouch = 0;

    // Leerer Sektor [1, 1] -> reguläre Sektor-Nachfrage ohne POI-Untertitel
    cvs.dispatchEvent(new window.MouseEvent('mousedown', {clientX: 225, clientY: 225, bubbles: true}));
    cvs.dispatchEvent(new window.MouseEvent('mouseup', {clientX: 225, clientY: 225, bubbles: true}));
    assert.equal(doc.getElementById('nav-bestaetigung-poi').classList.contains('hidden'), true);
    assert.equal(doc.getElementById('nav-bestaetigung-ziel').textContent, '[1, 1]');
    assert.equal(doc.getElementById('nav-bestaetigung-ok').textContent, 'ZIEL SETZEN');

    // ORTE-Button öffnet weiterhin bewusst das volle Ortsfenster
    window.UI.openWorldPoiWindow();
    assert.equal(poiOverlay.classList.contains('hidden'), false);
    assert.match(doc.getElementById('worldmap-poi-list').textContent, /Vault 101/);
    assert.match(doc.getElementById('worldmap-poi-list').textContent, /Rusty Springs/);
  } finally {
    close();
  }
});

test('Ticket 2: Gesetztes POI-Ziel (z. B. Vault 101) wird auf der Weltkarte, im Banner, in der Ortsleiste und im Ortsfenster klar angezeigt', () => {
  const {window, doc, cvs, drawnTexts, close} = bootWorldmap();
  try {
    // Auch ohne explizites POI-Objekt (z. B. via Koordinaten/Quest) wird Vault 101 als Ziel-POI erkannt
    window.Navigation.setzen(4, 4);
    window.Navigation.aktualisiere();
    window.UI._lastLocUpdate = 0;
    window.UI.updateLocationText();

    const banner = doc.getElementById('worldmap-active-target');
    const bannerText = doc.getElementById('worldmap-active-target-text');
    assert.equal(banner.classList.contains('hidden'), false, 'Aktives Ziel-Banner auf der Weltkarte muss sichtbar sein');
    assert.match(bannerText.textContent, /VAULT 101/);
    assert.match(bannerText.textContent, /\[4, 4\]/);

    const locText = doc.getElementById('world-location-text').innerText;
    assert.match(locText, /VAULT 101/);
    assert.match(locText, /\[4, 4\]/);

    // Canvas-Render (auch rausgezoomt s=1.2) zeigt direkt am POI „🎯 ZIEL: VAULT 101“
    drawnTexts.length = 0;
    window.UI.mapState.scale = 1.2;
    window.UI.mapState.offsetX = 0;
    window.UI.mapState.offsetY = 0;
    const origRaf = window.requestAnimationFrame;
    window.requestAnimationFrame = () => 1;
    try {
      window.UI.renderWorldMap();
    } finally {
      window.requestAnimationFrame = origRaf;
    }
    assert.ok(
      drawnTexts.some(t => t.includes('ZIEL: VAULT 101')),
      `Erwartet Ziel-Label auf Canvas für Vault 101, gezeichnet: ${JSON.stringify(drawnTexts)}`
    );

    // Ortsfenster markiert Vault 101 als aktives Ziel mit AUFHEBEN
    window.UI.openWorldPoiWindow();
    const listText = doc.getElementById('worldmap-poi-list').textContent;
    assert.match(listText, /🎯 ZIEL/);
    assert.match(listText, /AUFHEBEN/);
    window.UI.closeWorldPoiWindow();

    // Direktes Antippen des aktiven Ziels auf der Karte bietet AUFHEBEN an und leert bei Klick alles sauber
    window.UI.mapState.scale = 3;
    cvs.dispatchEvent(new window.MouseEvent('mousedown', {clientX: 675, clientY: 675, bubbles: true}));
    cvs.dispatchEvent(new window.MouseEvent('mouseup', {clientX: 675, clientY: 675, bubbles: true}));
    assert.match(doc.getElementById('nav-bestaetigung-poi').textContent, /Vault 101.*AKTIV/);
    assert.equal(doc.getElementById('nav-bestaetigung-clear').classList.contains('hidden'), false);
    doc.getElementById('nav-bestaetigung-clear').click();

    assert.equal(window.Game.state.nav, null);
    assert.equal(banner.classList.contains('hidden'), true, 'Banner muss nach Aufheben verschwinden');
  } finally {
    close();
  }
});
