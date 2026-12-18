import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('v15.15 · quests: zeigt nur aktive/verfügbare Aufgaben und klappt erledigte separat ein', () => {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  const doc = w.document;
  try {
    doc.body.innerHTML = `
      <div id="quests-view-title"></div>
      <button id="quests-tab-btn"></button>
      <button id="notebook-tab-btn"></button>
      <div id="quest-list"></div>
    `;
    w.Game.state = {
      lvl: 2,
      tutorial: 'fertig',
      tutorialSchritt: 14,
      inventory: [],
      notebook: [],
      completedQuests: ['q_start'],
      activeQuests: [
        { id: 'q_explore', progress: 0, max: 1, type: 'visit' },
        { id: 'q_camp_builder', progress: 0, max: 1, type: 'camp' }
      ],
      trackedQuestId: 'q_explore',
      pinnedQuestIds: ['q_explore']
    };

    w.UI.renderQuests('quests');
    const listEl = doc.getElementById('quest-list');
    const txt = listEl.textContent || '';

    // Aktive Quests sichtbar
    assert.ok(txt.includes('Licht am Horizont'), 'Aktive Ketten-Quest muss sichtbar sein');
    assert.ok(txt.includes('Dach über dem Kopf'), 'Aktive Neben-Quest muss sichtbar sein');

    // Keine gesperrten Zukunfts-Quests oder Unikat-Spoiler sichtbar
    assert.equal(txt.includes('Wird später freigeschaltet'), false, 'Keine ???-Platzhalter für gesperrte Ketten');
    assert.equal(txt.includes('AB LVL'), false, 'Keine gesperrten Spezial-Aufträge anzeigen');
    assert.equal(txt.includes('Spezial-Aufträge: Unikat-Prüfungen'), false, 'Keine leere/gesperrte Unikat-Sektion');
    assert.equal(txt.includes('🔒'), false, 'Keine gesperrten Aufgaben in AUFGABEN anzeigen');

    // Erledigte Aufgaben liegen eingeklappt im separaten Bereich
    const doneSection = doc.getElementById('quests-completed-section');
    assert.ok(doneSection, 'Abgeschlossene Aufgaben haben einen eigenen Bereich');
    assert.equal(doneSection.open, false, 'Abgeschlossene Aufgaben sind standardmäßig eingeklappt');
    assert.ok(doneSection.textContent.includes('Überleben 101'), 'Erledigte Quest liegt im eingeklappten Bereich');
  } finally {
    dom.window.close();
  }
});

test('v15.15 · map: keine redundante Weltkugel-/Koordinaten-Pill rechts neben/unter dem Radar', () => {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  const doc = w.document;
  try {
    doc.body.innerHTML = '<div id="main-panel"><div id="view-container"></div></div>';
    const vc = doc.getElementById('view-container');
    w.UI.mountMapView(vc);

    assert.equal(doc.getElementById('val-sector-display'), null,
      '#val-sector-display (Weltkugel + Sektor-Koordinaten) muss aus #map-view entfernt sein');
    assert.ok(!vc.innerHTML.includes('🌍 SEKTOR'),
      'Weltkugel-Pill darf nicht mehr im Map-HUD gerendert werden');

    const sectorHud = vc.querySelector('.sector-hud-top');
    assert.ok(sectorHud, '.sector-hud-top bleibt als Container für #nav-pfeil erhalten');
    assert.ok(vc.querySelector('#nav-pfeil'), '#nav-pfeil bleibt für aktives Navigationsziel vorhanden');
  } finally {
    dom.window.close();
  }
});
