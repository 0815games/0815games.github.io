import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const COMBAT_BUNDLE = readFileSync(join(ROOT, 'views_combat.js'), 'utf8');
const COMBAT_TPL = readFileSync(join(ROOT, 'templates', 'combat.html'), 'utf8');

function createDom() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  dom.window.eval(COMBAT_BUNDLE);
  return dom;
}

test('Patch 3: UI.resolveWeaponVfxKind & spawnVatsWeaponVfx liefern waffenspezifische V.A.T.S.-Treffer-VFX', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { document, UI, Combat, Game } = window;
    assert.equal(UI.resolveWeaponVfxKind({ id: 'laser_rifle' }), 'laser');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'plasma_rifle' }), 'plasma');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'alien_blaster' }), 'plasma');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'combat_knife' }), 'melee');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'pistol_10mm' }), 'gun');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'emp_grenade' }), 'emp');
    assert.equal(UI.resolveWeaponVfxKind({ id: 'frag_grenade' }), 'blast');

    document.body.innerHTML = COMBAT_TPL;
    Game.state = {
      hp: 65,
      maxHp: 100,
      rads: 0,
      stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 6, LCK: 5 },
      equip: { weapon: { id: 'plasma_rifle', name: 'Plasma-Gewehr' } },
      inventory: [{ id: 'ammo_plasma', count: 14 }],
      enemy: {
        id: 'protectron',
        name: 'Protectron',
        hp: 20,
        maxHp: 100,
        _vatsDebuffs: { bleedTurns: 2, bleedDmg: 6, stunnedTurns: 1, hitPenalty: 20, crippledParts: ['head'] },
      },
    };
    Combat.enemy = Game.state.enemy;
    Combat.selectedPart = 0;

    UI.renderCombat();
    const scopeFrame = document.querySelector('.vats-monster-frame');
    assert.ok(scopeFrame, 'V.A.T.S.-Monsterframe vorhanden');
    assert.ok(scopeFrame.classList.contains('vats-status-bleed'), 'Bleed-Statusklasse am Frame');
    assert.ok(scopeFrame.classList.contains('vats-status-stun'), 'Stun-Statusklasse am Frame');
    assert.ok(scopeFrame.classList.contains('vats-status-lowhp'), 'Low-HP-Statusklasse am Frame');
    const modsHtml = document.getElementById('vats-weapon-mods-bar')?.innerHTML || '';
    assert.ok(modsHtml.includes('14'), 'Munitionsstand wird in V.A.T.S. angezeigt');

    Combat.triggerFeedback('crit', 34);
    const fx = document.querySelector('#vats-vfx-layer .vats-vfx-plasma.vats-vfx-crit');
    assert.ok(fx, 'Plasma-Crit-VFX wurde gerendert');
    assert.ok(scopeFrame.classList.contains('vats-frame-recoil-crit'), 'Crit-Recoil-Klasse am Monsterframe');

    Combat.triggerFeedback('damage', 12);
    const vatsRoot = document.querySelector('[data-vats-root]');
    assert.ok(vatsRoot.classList.contains('vats-player-hit-vignette'), 'Spielertreffer-Vignette aktiv');
  } finally {
    dom.window.close();
  }
});

test('Patch 3: Game.drawPlayer zeichnet Rüstungs- & Waffen-Details sicher auf Mock-Canvas', () => {
  const dom = createDom();
  try {
    const { Game } = dom.window;
    const fills = [];
    const ctx = {
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      beginPath() {},
      arc() {},
      fill() {},
      stroke() {},
      rect() {},
      fillRect(x, y, w, h) { fills.push({ fill: this.fillStyle, w, h }); },
      set fillStyle(v) { this._fs = v; },
      get fillStyle() { return this._fs; },
      strokeStyle: '#000',
      lineWidth: 1,
      shadowBlur: 0,
      shadowColor: '#000',
    };
    Game.TILE = 30;
    Game.state = {
      player: { x: 10, y: 10, rot: 0 },
      equip: {
        body: { id: 'power_armor_t51' },
        head: { id: 'power_helmet' },
        weapon: { id: 'plasma_rifle' },
      },
    };
    Game.drawPlayer(ctx, { x: 10, y: 10 });
    assert.ok(fills.some(f => f.fill === '#38bdf8'), 'Power-Armor-Visier/Fusionskern-Akzent gezeichnet');
    assert.ok(fills.some(f => f.fill === '#39ff14'), 'Plasmawaffen-Emitter gezeichnet');
  } finally {
    dom.window.close();
  }
});
