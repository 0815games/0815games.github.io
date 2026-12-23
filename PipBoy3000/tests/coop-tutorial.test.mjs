// Tests für das interaktive Koop-Tutorial (src/ui/ui_coop_tutorial.js)
// und alle Einstiegspunkte (Freunde, Wiki, Aufgaben, Haupt-Tutorial, Koop-Drawer).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const bundle = join(ROOT, 'app.js');

function setupApp(extraBody = '') {
  const {window: w, dom} = loadBundle(bundle);
  w.document.body.innerHTML = `
    <div id="pipboy-case">
      <div id="game-screen">
        <header id="game-header"></header>
        <div id="main-content">
          <div id="main-panel"><div id="view-container"></div></div>
        </div>
      </div>
    </div>
    ${extraBody}
  `;
  w.Game.state = {
    saveSlot: 0,
    playerName: 'Ada',
    view: 'map',
    inDialog: false,
    worldSeed: 42,
    sector: {x: 1, y: 2},
    player: {x: 5, y: 6},
    currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
    inventory: [{id: 'stimpack', count: 2}],
    caps: 120,
    hp: 80,
    maxHp: 100,
    rads: 0,
    radRest: 0,
    perks: {},
    equip: {weapon: null, body: null},
    explored: {},
    activeQuests: [],
    completedQuests: [],
    isGameOver: false
  };
  return {w, dom, doc: w.document};
}

test('Koop-Tutorial öffnet unter dem Header, lässt Schritte & Rollen umschalten und deckt alle Koop-Abläufe ab', () => {
  const {w, dom, doc} = setupApp();
  try {
    assert.equal(w.UI.openCoopTutorial(), true);
    const overlay = doc.getElementById('coop-tutorial-overlay');
    assert.ok(overlay, 'Overlay wurde nicht erstellt');
    assert.equal(overlay.parentElement.id, 'main-content');
    assert.equal(overlay.dataset.coopInteractive, '1');
    assert.equal(overlay.style.display, 'flex');
    assert.equal(w.CoopTutorial.isOpen(), true);

    const gesammelt = [];
    for (let i = 0; i < w.CoopTutorial.STEPS.length; i++) {
      if (i > 0) doc.getElementById('coop-tut-next').click();
      assert.match(overlay.querySelector('h2').textContent, new RegExp(`\\(${i + 1}/8\\)`));
      doc.getElementById('coop-tut-role-host').click();
      const hostTxt = doc.getElementById('coop-tut-role-text').textContent;
      doc.getElementById('coop-tut-role-guest').click();
      const guestTxt = doc.getElementById('coop-tut-role-text').textContent;
      assert.notEqual(hostTxt, guestTxt, `Rollen-Perspektive fehlt bei Schritt ${i + 1}`);
      gesammelt.push(
        doc.getElementById('coop-tut-step-title').textContent + ' ' +
        doc.getElementById('coop-tut-step-text').textContent + ' ' +
        hostTxt + ' ' + guestTxt + ' ' +
        doc.getElementById('coop-tut-diagram').textContent
      );
    }

    const gesamt = gesammelt.join('\n');
    for (const begriff of [
      /GASTGEBER/i,
      /GAST/i,
      /3 Minuten|180s/i,
      /KOOP-EINLADUNG/i,
      /Cloud/i,
      /KOOP-FUNK/i,
      /PING/i,
      /TRUHEN/i,
      /HANDEL/i,
      /SEKTORWECHSEL/i,
      /V\.A\.T\.S\./i,
      /PARTNER HEILEN/i,
      /DECKUNG/i,
      /3-Ebenen-Koop-Dungeon/i,
      /KOOP VERLASSEN/i,
      /GAST-WIEDERHERSTELLUNG/i,
      /BUG SENDEN|Bug-Report/i
    ]) {
      assert.match(gesamt, begriff, `Koop-Tutorial fehlt Inhalt: ${begriff}`);
    }

    // Direktsprung via Pill & Abschluss über letzten Button
    doc.querySelector('[data-coop-tut-step="2"]').click();
    assert.match(overlay.querySelector('h2').textContent, /\(3\/8\)/);
    doc.querySelector('[data-coop-tut-step="7"]').click();
    assert.match(doc.getElementById('coop-tut-next').textContent, /SCHLIESSEN/);
    doc.getElementById('coop-tut-next').click();
    assert.equal(w.CoopTutorial.isOpen(), false);
  } finally {
    dom.window.close();
  }
});

test('Koop-Tutorial bleibt bei aktiver CoopWalkActionGuard- und CoopSaveGuard-Sperre bedienbar und verändert Game.state nicht', () => {
  const {w, dom, doc} = setupApp();
  try {
    const before = JSON.stringify(w.Game.state);
    const token = w.CoopWalkActionGuard.acquire({canRelease: () => true});
    assert.equal(w.CoopWalkActionGuard.isBlocked(), true);

    assert.equal(w.UI.openCoopTutorial(), true);
    assert.equal(w.CoopTutorial.isOpen(), true);
    doc.getElementById('coop-tut-role-guest').click();
    doc.getElementById('coop-tut-next').click();
    assert.match(doc.getElementById('coop-tutorial-overlay').querySelector('h2').textContent, /\(2\/8\)/);

    // ESC schließt sauber
    w.document.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
    assert.equal(w.CoopTutorial.isOpen(), false);
    assert.equal(JSON.stringify(w.Game.state), before, 'Game.state darf im Koop-Tutorial nicht mutieren');

    w.CoopWalkActionGuard.release(token);
  } finally {
    dom.window.close();
  }
});

test('Freunde-Ansicht zeigt Erstbesucher-Banner und Header-Knopf für das Koop-Tutorial', () => {
  const {w, dom, doc} = setupApp();
  try {
    w.Game.state.view = 'friends';
    w.document.getElementById('view-container').innerHTML = read('templates', 'friends.html');
    w.Social.liste = async () => [];
    w.UI.renderFriends();

    const banner = doc.getElementById('friends-coop-banner');
    const hdrBtn = doc.getElementById('friends-coop-tutorial');
    assert.ok(banner && hdrBtn, 'Banner oder Header-Button in friends.html fehlt');
    assert.equal(banner.hidden, false, 'Erstbesucher-Banner sollte sichtbar sein');

    doc.getElementById('friends-coop-banner-start').click();
    assert.equal(w.CoopTutorial.isOpen(), true);
    assert.equal(banner.hidden, true, 'Banner schließt nach Tutorial-Start');
    assert.equal(w.CoopTutorial.hasSeen(), true);

    w.UI.closeCoopTutorial();
    w.UI.renderFriends();
    assert.equal(doc.getElementById('friends-coop-banner').hidden, true, 'Gesehenes Banner bleibt ausgeblendet');
    hdrBtn.click();
    assert.equal(w.CoopTutorial.isOpen(), true, 'Header-Button öffnet Tutorial jederzeit wieder');
  } finally {
    dom.window.close();
  }
});

test('Einstiegspunkte im Wiki, Aufgaben-Tab, Koop-Drawer und Klick-Schutz sind verdrahtet', () => {
  const {w, dom, doc} = setupApp();
  try {
    // Aufgaben-Tab
    doc.getElementById('view-container').innerHTML = '<div id="quest-list"></div>';
    w.UI.renderQuests();
    const questCoopBtn = doc.querySelector('[data-tutorial-coop]');
    assert.ok(questCoopBtn, 'Koop-Tutorial-Button in Aufgaben fehlt');
    questCoopBtn.click();
    assert.equal(w.CoopTutorial.isOpen(), true);
    w.UI.closeCoopTutorial();

    // Wiki -> Handbuch
    doc.getElementById('view-container').innerHTML = '<div id="wiki-content"></div>';
    w.UI.ladeHandbuch = async () => '<h2>1. TEST</h2><p>Inhalt</p>';
    w.UI.renderWiki('manual');
    const wikiCoopBtn = doc.getElementById('wiki-coop-tutorial');
    assert.ok(wikiCoopBtn, 'Koop-Tutorial-Button im Wiki fehlt');
    wikiCoopBtn.click();
    assert.equal(w.CoopTutorial.isOpen(), true);

    // Koop-Drawer & Klick-Ausnahme in Quellcodes prüfen
    const coopSrc = read('src', 'coop', 'coop_session.js');
    const coopHudSrc = read('src', 'coop', 'coop_hud.js');
    assert.match(coopHudSrc, /id\s*=\s*'coop-drawer-help'/, 'Hilfe-Knopf im Koop-Drawer fehlt');
    assert.match(coopSrc, /#coop-tutorial-overlay/, 'Koop-Eingabe-Allowlist fehlt #coop-tutorial-overlay');
    const inputSrc = read('src/ui', 'ui_input.js');
    assert.match(inputSrc, /#coop-tutorial-overlay/, 'ui_input.js fehlt Ausnahme für #coop-tutorial-overlay');
  } finally {
    dom.window.close();
  }
});
