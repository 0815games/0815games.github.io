import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('Game.pruneBuffs bereinigt abgelaufene Buffs automatisch über getStat und recalcStats', () => {
  const {window: w, dom} = loadBundle(join(ROOT, 'app.js'));
  try {
    const g = w.Game;
    g.state = {
      lvl: 1,
      hp: 100,
      maxHp: 100,
      stats: {STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5},
      perks: {},
      equip: {},
      inventory: [],
      buffs: [
        {id: 'expired_buff', name: 'Alt', bonus: {STR: 3}, expires: Date.now() - 5000},
        {id: 'active_buff', name: 'Aktiv', bonus: {STR: 2}, expires: Date.now() + 60000}
      ]
    };

    const str = g.getStat('STR');
    assert.equal(str, 7, 'Nur aktiver Buff zählt zu STR');
    assert.equal(g.state.buffs.length, 1, 'Abgelaufener Buff wurde durch getStat bereinigt');
    assert.equal(g.state.buffs[0].id, 'active_buff');

    g.state.buffs.push({id: 'expired_2', name: 'Alt2', bonus: {END: 4}, expires: Date.now() - 100});
    g.recalcStats();
    assert.equal(g.state.buffs.length, 1, 'recalcStats bereinigt ebenfalls abgelaufene Buffs');
  } finally {
    dom.window.close();
  }
});

test('UI.syncPracticeBanner zeigt Trainings-Banner in allen Minispiel-Renderern bei practiceMode', () => {
  const {window: w, dom} = loadBundle(join(ROOT, 'app.js'));
  try {
    const ui = w.UI;
    const mg = w.MiniGames;
    const vc = w.document.createElement('div');
    vc.id = 'view-container';
    w.document.body.appendChild(vc);
    ui.els = ui.els || {};
    ui.els.view = vc;

    mg.practiceMode = true;
    mg.hacking.attempts = 4;
    mg.hacking.words = ['PASS', 'CODE'];
    mg.hacking.logs = [];
    ui.renderHacking();
    const banner = w.document.getElementById('minigame-practice-banner');
    assert.ok(banner, 'Trainings-Banner wird im practiceMode angezeigt');
    assert.match(banner.textContent, /TRAININGS-SIMULATOR/);

    mg.practiceMode = false;
    ui.renderHacking();
    assert.equal(w.document.getElementById('minigame-practice-banner'), null, 'Banner verschwindet außerhalb von practiceMode');
  } finally {
    dom.window.close();
  }
});

test('Entfernte Altlasten fehlen in Quellen, Templates und Hüllseiten', () => {
  const indexHtml = readFileSync(join(ROOT, 'shell/index.html'), 'utf8');
  const craftingHtml = readFileSync(join(ROOT, 'templates/crafting.html'), 'utf8');
  assert.equal(indexHtml.includes('id="reset-overlay"'), false);
  assert.equal(indexHtml.includes('id="changelog-overlay"'), false);
  assert.equal(indexHtml.includes('id="btn-toggle-dpad"'), false);
  assert.equal(indexHtml.includes('id="overlay-controls"'), false);
  assert.equal(craftingHtml.includes('<script>'), false);
  assert.equal(existsSync(join(ROOT, 'src/ui/ui_combat.js')), false);
  assert.equal(existsSync(join(ROOT, 'tmp-bild.cjs')), false);
});
