import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildCaravanPreviewContent } from '../src/game/world3d/preview_models.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.25 Phase 1F: Karawanen-3D-Vorschau & Bestiarium-3D-Scanner funktionieren im 3D-Modus und schützen 2D', () => {
  // 1. 3D-Karawanen-Modell prüfen
  const cRoot = new THREE.Group();
  const cAnim = buildCaravanPreviewContent(cRoot);
  assert.equal(cAnim.kind, 'caravan');
  assert.ok(cAnim.itemMesh && cAnim.itemMesh.children.length >= 9, '3D-Karawane enthält Sockel, Wagen, Plane, 4 Räder, Laterne & Händler');

  // 2. UI-Verdrahtung für Bestiarium & Karawane prüfen
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D } = window;

  document.body.innerHTML = `<div id="view-container"></div><div id="ui-dialog-overlay"></div>`;
  UI.els = {
    view: document.getElementById('view-container'),
    dialog: document.getElementById('ui-dialog-overlay')
  };
  Game.state = {
    view: 'map',
    caps: 300,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    equip: { weapon: { id: 'fists', name: 'Fäuste' } },
    bestiary: { deathclaw: 2 },
    activeQuests: [],
    completedQuests: []
  };

  // Templates-Stub für renderWiki
  UI._wikiContainerHtml = `
    <div class="pip-window">
      <div class="flex gap-1">
        <button id="wiki-btn-manual" onclick="UI.renderWiki('manual')"></button>
        <button id="wiki-btn-monsters" onclick="UI.renderWiki('monsters')"></button>
        <button id="wiki-btn-items" onclick="UI.renderWiki('items')"></button>
      </div>
      <div id="wiki-content"></div>
    </div>
  `;
  const origSwitchView = UI.switchView;
  UI.switchView = async (name) => {
    if (name === 'wiki') {
      UI.els.view.innerHTML = UI._wikiContainerHtml;
      return true;
    }
    return origSwitchView.call(UI, name);
  };

  const previewCalls = [];
  let unmountCalls = 0;
  World3D.ensureReadyForPreview = (el, itemDef) => {
    previewCalls.push({ id: el.id, itemDef });
    return true;
  };
  World3D.unmountPreview = () => { unmountCalls++; };

  // 2D-Modus: Keine 3D-Buttons im Bestiarium sichtbar
  World3D.isEnabled = () => false;
  UI.els.view.innerHTML = UI._wikiContainerHtml;
  UI.renderWiki('monsters');
  const firstBtn2d = document.querySelector('.bestiary-3d-btn');
  assert.ok(firstBtn2d && firstBtn2d.classList.contains('hidden'), '2D-Modus versteckt Bestiarium-3D-Buttons');

  // 3D-Modus: Bestiarium-3D-Buttons sichtbar & mounten 3D-Monster
  World3D.isEnabled = () => true;
  UI.renderWiki('monsters');
  const deathclawBtn = document.querySelector('[data-bestiary-3d-id="deathclaw"]');
  assert.ok(deathclawBtn && !deathclawBtn.classList.contains('hidden'), '3D-Modus zeigt Bestiarium-3D-Button');
  deathclawBtn.click();
  assert.equal(document.getElementById('bestiary-3d-dock').classList.contains('hidden'), false);
  assert.equal(previewCalls.at(-1).itemDef.__monsterPreview, true);
  assert.equal(previewCalls.at(-1).itemDef.enemyId, 'deathclaw');

  document.getElementById('bestiary-3d-close').click();
  assert.equal(document.getElementById('bestiary-3d-dock').classList.contains('hidden'), true);
  assert.ok(unmountCalls >= 1);

  // Karawanen-Händler-Dialog im 3D-Modus
  const traderKey = '1,1:10,10';
  Game.state._caravanTraders = {
    [traderKey]: {
      name: 'Händler Rex',
      specialty: 'Munition & Chems',
      initialCount: 1,
      offers: [{ id: 'stimpack', qty: 1, price: 35, tag: 'MED' }]
    }
  };
  UI.openCaravanTrader(10, 10);
  assert.equal(previewCalls.at(-1).itemDef.__caravanPreview, true);
  assert.equal(document.getElementById('caravan-3d-stage').classList.contains('hidden'), false);
  assert.equal(document.getElementById('caravan-2d-banner').classList.contains('hidden'), true);
});
