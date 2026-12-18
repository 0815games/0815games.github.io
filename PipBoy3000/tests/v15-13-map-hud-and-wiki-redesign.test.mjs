import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = join(ROOT, 'app.js');

function setupWithWikiTemplate() {
  const {window: w, dom} = loadBundle(BUNDLE);
  const wikiTpl = readFileSync(join(ROOT, 'templates', 'wiki.html'), 'utf8');
  w.document.body.innerHTML = `
    <span id="version-display">${readFileSync(join(ROOT, 'shell', 'Version'), 'utf8').trim()}</span>
    <div id="pipboy-case">
      <div id="game-screen">
        <header id="game-header"></header>
        <div id="main-content">
          <div id="main-panel"><div id="view-container">${wikiTpl}</div></div>
        </div>
      </div>
    </div>
  `;
  w.Game.state = {
    saveSlot: 0,
    playerName: 'VaultTester',
    view: 'wiki',
    worldSeed: 123,
    sector: {x: 2, y: 3},
    player: {x: 10, y: 10},
    currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
    inventory: [
      {id: 'stimpack', count: 3},
      {id: 'scrap', count: 20},
      {id: 'screws', count: 10},
      {id: 'adhesive', count: 10},
      {id: 'cloth', count: 10}
    ],
    caps: 250,
    hp: 90,
    maxHp: 100,
    rads: 0,
    special: {S: 6, P: 7, E: 5, C: 5, I: 8, A: 6, L: 5},
    perks: {master_crafter: 2},
    bestiary: {radRoach: 4, deathclaw: 1},
    knownRecipes: [],
    discovered: {'Vault 101': true},
    activeQuests: [{id: 'q_first_blood', progress: 1, max: 3, type: 'kill'}],
    completedQuests: ['q_survival_101'],
    trackedQuestId: 'q_first_blood',
    nav: {x: 4, y: 5},
    equip: {weapon: null, body: null}
  };
  return {w, dom, doc: w.document};
}

test('Map-HUD: #nav-pfeil ist rechts unter dem Radar vertikal gestapelt und Tracker kollidiert nicht mit Quickbar', () => {
  const {window: w, dom} = loadBundle(BUNDLE);
  try {
    w.document.body.innerHTML = '<div id="main-panel"><div id="view-container"></div></div>';
    const vc = w.document.getElementById('view-container');
    w.UI.mountMapView(vc);

    const sectorHud = vc.querySelector('.sector-hud-top');
    assert.ok(sectorHud, '.sector-hud-top fehlt');
    assert.ok(sectorHud.classList.contains('right-3'), '.sector-hud-top muss rechts verankert bleiben');
    assert.ok(sectorHud.classList.contains('flex-col') && sectorHud.classList.contains('items-end'),
      '.sector-hud-top muss vertikal rechtsbündig stapeln, damit #nav-pfeil nicht mittig steht');
    assert.ok(!sectorHud.classList.contains('flex-row-reverse'),
      'horizontales flex-row-reverse darf #nav-pfeil nicht mehr nach links drücken');

    const campBtn = vc.querySelector('#btn-camp-overlay');
    const tracker = vc.querySelector('#hud-mission-tracker');
    assert.equal(campBtn.parentElement, tracker.parentElement, 'Lager-Button und Tracker teilen sich .sector-hud-stack');
    assert.ok(tracker.classList.contains('mt-auto'), 'Tracker nutzt mt-auto im Stack');

    w.Game.state = {
      sector: {x: 2, y: 3},
      hp: 80,
      maxHp: 100,
      inventory: [{id: 'stimpack', count: 2}, {id: 'radaway', count: 1}],
      sectorDanger: {shortLabel: 'LVL 2-3', label: 'NIEDRIG', color: '#39ff14', textClass: 'text-[#39ff14]'}
    };
    w.UI.updateQuickbar();
    const mapView = vc.querySelector('#map-view');
    assert.ok(mapView.classList.contains('has-quickbar'), 'updateQuickbar muss .has-quickbar am #map-view setzen');
    assert.ok(mapView.style.getPropertyValue('--quickbar-clearance'),
      'updateQuickbar muss --quickbar-clearance am #map-view setzen');

    const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
    assert.match(css, /#map-view\.has-quickbar\s+\.sector-hud-stack/,
      'CSS muss .sector-hud-stack auf Mobilgeräten oberhalb von #hud-quickbar frei halten');
    assert.doesNotMatch(css, /:has\(/,
      'CSS sollte schnelle Klassen (.has-quickbar/.has-mission-tracker) statt langsamer :has()-Selektoren verwenden');
  } finally {
    dom.window.close();
  }
});

test('Wiki-Ordnerstruktur (src/wiki/*), Live-Registry & Globale Suche funktionieren', () => {
  for (const rel of ['src/wiki/wiki_registry.js', 'src/wiki/wiki_manual.js', 'src/wiki/wiki_render.js']) {
    assert.ok(existsSync(join(ROOT, rel)), `${rel} fehlt`);
  }

  const {w, dom, doc} = setupWithWikiTemplate();
  try {
    const stats = w.WikiRegistry.getStats();
    assert.equal(stats.itemsTotal, Object.keys(w.Game.items).length);
    assert.equal(stats.recipesTotal, w.Game.recipes.length);
    assert.equal(stats.monstersCount, Object.keys(w.Game.monsters).length);
    assert.equal(stats.questsTotal, w.Game.questDefs.length);
    assert.equal(stats.perksCount, w.Game.perkDefs.length);

    const idx = w.WikiRegistry.buildItemIndex();
    assert.ok(idx.screws && idx.screws.usedIn.length > 0, 'Schrauben müssen als Rezept-Zutat verlinkt sein');
    assert.ok(idx.stimpack && idx.stimpack.craftedBy.length > 0, 'Stimpack muss als herstellbar verlinkt sein');

    // Alle 7 Tabs direkt in templates/wiki.html vorhanden
    for (const cat of ['manual', 'monsters', 'items', 'crafting', 'locs', 'perks', 'quests']) {
      assert.ok(doc.getElementById(`wiki-btn-${cat}`), `Tab #wiki-btn-${cat} fehlt in templates/wiki.html`);
    }

    // Globale Suche testen
    w.UI.renderWiki('monsters');
    const gSearch = doc.getElementById('wiki-global-search');
    const gRes = doc.getElementById('wiki-global-results');
    gSearch.value = 'Schraube';
    gSearch.dispatchEvent(new w.Event('input', {bubbles: true}));
    assert.equal(gRes.classList.contains('hidden'), false, 'Globale Suche sollte Trefferpanel einblenden');
    const firstJump = gRes.querySelector('[data-wiki-jump-cat]');
    assert.ok(firstJump, 'Trefferpanel muss klickbare Sprung-Buttons enthalten');
  } finally {
    dom.window.close();
  }
});

test('Wiki-Tabs: Manual-Dashboard, Items-Filter & Cross-Links, Crafting-Vorrat, Orte & Perks', async () => {
  const {w, dom, doc} = setupWithWikiTemplate();
  try {
    // 1. Handbuch + Live-Dashboard + Auto-Kapitel
    w.UI.ladeHandbuch = async () => '<h2 class="handbuch-kapitel-titel">1. GRUNDLAGEN</h2><p>Testinhalt</p>';
    w.UI.renderWiki('manual');
    await new Promise(r => setTimeout(r, 40));
    const jumpCards = doc.querySelectorAll('.wiki-live-dashboard [data-wiki-jump-cat]');
    assert.equal(jumpCards.length, 6, 'Live-Datenbank-Dashboard sollte 6 Kategorie-Kacheln zeigen');
    const kapitel = doc.querySelectorAll('#wiki-handbuch-text details.handbuch-kapitel');
    assert.ok(kapitel.length >= 3, 'Handbuch sollte Basis- + Auto-Sync-Kapitel als Akkordeons zeigen');

    // 2. Items: Kategorie-Filter + Rucksack-Bestand + Cross-Links
    w.UI.renderWiki('items');
    const weaponsBtn = doc.querySelector('[data-wiki-item-filter="weapons"]');
    assert.ok(weaponsBtn, 'Waffen-Filterchip fehlt in ITEMS');
    weaponsBtn.click();
    const visibleItems = [...doc.querySelectorAll('[data-wiki-item]')].filter(el => !el.classList.contains('hidden'));
    assert.ok(visibleItems.length > 0 && visibleItems.every(el => el.dataset.itemCat === 'weapons'));
    assert.match(doc.getElementById('wiki-content').textContent, /IM RUCKSACK: 3×/);

    // 3. Baupläne: Inventar-Vorratscheck
    w.UI.renderWiki('crafting');
    assert.match(doc.getElementById('wiki-content').textContent, /\(10\/\d+\)/, 'Vorratscheck im Rezept fehlt');

    // 4. Orte: Suche & Entdeckt-Status + Boss-Zuordnung
    w.UI.renderWiki('locs');
    assert.ok(doc.getElementById('wiki-locs-search'), 'Orte-Suchfeld fehlt');
    assert.match(doc.getElementById('wiki-content').textContent, /✓ ENTDECKT/);

    // 5. Perks: S.P.E.C.I.A.L.-Live-Leiste
    w.UI.renderWiki('perks');
    assert.match(doc.getElementById('wiki-content').textContent, /STUFE 2\//);
  } finally {
    dom.window.close();
  }
});

test('docs/README.md ist synchron mit app.js und shell/Version (tools/wiki-docs.mjs --check)', () => {
  execFileSync(process.execPath, [join(ROOT, 'tools', 'wiki-docs.mjs'), '--check'], {cwd: ROOT});
});

test('Toast-Container liegt in #main-panel unter dem Header, Wiki startet auf Handbuch-Hub und CRT-Flackerloop entfernt', () => {
  const indexHtml = readFileSync(join(ROOT, 'shell/index.html'), 'utf8');
  const styleCss = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
  const netJs = readFileSync(join(ROOT, 'src/network.js'), 'utf8');
  const coreJs = readFileSync(join(ROOT, 'src/game/game_core.js'), 'utf8');
  const indexDom = new JSDOM(indexHtml);
  try {
    const d = indexDom.window.document;
    const toast = d.getElementById('game-toast-container');
    const mainPanel = d.getElementById('main-panel');
    assert.ok(toast && mainPanel, '#game-toast-container und #main-panel müssen existieren');
    assert.equal(toast.parentElement, mainPanel, '#game-toast-container muss direkt in #main-panel statt #pipboy-case liegen');
    assert.ok(!toast.className.includes('top-[4.75rem]'), 'Veralteter top-[4.75rem]-Offset würde überlappen');
  } finally {
    indexDom.window.close();
  }

  assert.doesNotMatch(styleCss, /\.crt-flicker-tint\s*\{[^}]*animation:\s*flicker/i, 'Dauer-Flicker-Animation darf den CRT-Screen nicht permanent neu zeichnen');
  assert.match(netJs, /sendHeartbeat:\s*function\(force = false\)/, 'sendHeartbeat braucht force-Throttle gegen Schritt-Spam');
  assert.match(coreJs, /if\s*\(this\.state\.inDialog\)\s*minInterval\s*=\s*280/, 'drawLoop muss im Dialog-Leerlauf gedrosselt sein');

  const {w, dom, doc} = setupWithWikiTemplate();
  try {
    assert.ok(doc.querySelector('.wiki-hero'), 'Neues Wiki-Hero-Banner muss vorhanden sein');
    assert.ok(doc.querySelector('.wiki-tabs-bar'), 'Neue Wiki-Tab-Leiste muss vorhanden sein');
    w.UI.ladeHandbuch = async () => '<h2 class="handbuch-kapitel-titel">1. GRUNDLAGEN</h2><p>Test</p>';
    w.UI.renderWiki();
    assert.equal(doc.getElementById('wiki-content').dataset.wikiCategory, 'manual', 'Standard-Tab im Wiki muss manual (Handbuch-Hub) sein');
    assert.ok(doc.getElementById('wiki-btn-manual').classList.contains('bg-green-500'), '#wiki-btn-manual muss beim Öffnen aktiv sein');
  } finally {
    dom.window.close();
  }
});
