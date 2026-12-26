import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const COMBAT_UI_BUNDLE = readFileSync(join(ROOT, 'views_combat.js'), 'utf8');
const COMBAT_TPL = readFileSync(join(ROOT, 'templates', 'combat.html'), 'utf8');

function createDom() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  dom.window.eval(COMBAT_UI_BUNDLE);
  return dom;
}

test('v15.65: Granaten-Vorschau, Wurfbogen-VFX, AoE-Splash auf Sektor-Kreaturen & gezielte Projektil-Linien', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { document, Game, Combat, UI, VatsSystem } = window;
    document.body.innerHTML = COMBAT_TPL;

    const previewNear = VatsSystem.getGrenadePreview({ type: 'grenade', dmg: 30, grenadeKind: 'frag' }, 2, { id: 'raider' });
    const previewFar = VatsSystem.getGrenadePreview({ type: 'grenade', dmg: 30, grenadeKind: 'frag' }, 8, { id: 'raider' });
    assert.ok(previewNear.dmg > previewFar.dmg, 'Weite Würfe (7+ Felder) skalieren etwas schwächer als Nahwürfe');
    assert.equal(previewNear.ignoresCover, true);
    assert.equal(previewNear.splashRadius, 2);

    const nearbyMob = { uid: 'mob_2', id: 'moleRat', name: 'Maulwurfsratte', x: 11, y: 11, hp: 10, maxHp: 18, underTile: '.' };
    const farMob = { uid: 'mob_3', id: 'wildDog', name: 'Wildhund', x: 25, y: 25, hp: 30, maxHp: 30, underTile: '.' };
    const map = Array.from({ length: 30 }, () => Array(30).fill('.'));
    map[11][11] = 'M';
    map[25][25] = 'M';

    Game.state = {
      hp: 90,
      maxHp: 100,
      rads: 0,
      stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
      sector: { x: 4, y: 4 },
      player: { x: 10, y: 10 },
      currentMap: map,
      monsters: [nearbyMob, farMob],
      sectorMonsters: { '4,4': [nearbyMob, farMob] },
      equip: { weapon: { id: 'laser_rifle', name: 'Lasergewehr' } },
      inventory: [{ id: 'frag_grenade', count: 1 }],
    };

    Combat.enemy = { id: 'raider', name: 'Raider', hp: 120, maxHp: 120, dmg: 6, _vatsDebuffs: { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] } };
    Combat.turn = 'player';
    Combat.ended = false;
    Combat.distance = 3;
    Combat.bodyParts = VatsSystem.getBodyParts(Combat.enemy);
    Combat.selectedPart = 0;

    UI.renderCombat();
    UI.spawnVatsWeaponVfx('laser', 'hit', 0);
    const beam = document.querySelector('#vats-vfx-layer .vats-vfx-laser .vats-vfx-beam');
    assert.ok(beam && beam.getAttribute('style').includes('--vats-ang:'), 'Laser-Flugbahn wird auf Zielwinkel ausgerichtet');

    const ok = Combat.useCombatItem('frag_grenade');
    assert.equal(ok, true, 'Granate im Kampf geworfen');
    assert.ok(Combat.enemy.hp < 120, 'Hauptziel nimmt Granaten-Schaden');
    assert.equal(map[11][11], '.', 'Naher Gegner mit <= splashDmg wurde per AoE ausgeschaltet und von Karte geräumt');
    assert.equal(farMob.hp, 30, 'Entfernter Gegner bleibt vom AoE unberührt');

    const arc = document.querySelector('#vats-vfx-layer .vats-vfx-arc .vats-vfx-arc-svg');
    assert.ok(arc, 'Granaten-Wurf zeichnet Parabel-SVG-Flugbahn');
    if (Combat._enemyTurnTimer) clearTimeout(Combat._enemyTurnTimer);
  } finally {
    dom.window.close();
  }
});

test('v15.65: Gegner weichen bei kritischen TP zurück & suchen Deckung, außer Beine sind verkrüppelt', () => {
  const dom = createDom();
  try {
    const { Game, Combat, VatsSystem } = dom.window;
    const map = Array.from({ length: 10 }, () => Array(10).fill('.'));
    Game.state = {
      hp: 100,
      maxHp: 100,
      rads: 0,
      stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
      player: { x: 5, y: 5 },
      currentMap: map,
      equip: { weapon: { id: 'hunting_rifle', name: 'Jagdgewehr' } },
      inventory: [],
    };

    Combat.enemy = {
      id: 'raider',
      name: 'Raider',
      hp: 20,
      maxHp: 100,
      dmg: 8,
      _vatsDebuffs: { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] },
    };
    Combat.bodyParts = VatsSystem.getBodyParts(Combat.enemy);
    Combat.distance = 2;
    Combat.ended = false;
    Combat.turn = 'enemy';

    const hitBefore = Combat.calculateHitChance(1);
    Combat.enemyTurn();
    assert.equal(Combat.enemy._retreatedLowHp, true, 'Gegner markiert Rückzug bei <=28% TP');
    assert.equal(Combat.distance, 4, 'Gegner weicht um +2 Felder zurück');
    assert.equal(Combat.enemy._vatsDebuffs.enemyCoverTurns, 1, 'Gegner erhält 1 Zug Deckungsbonus');
    assert.ok(Combat.calculateHitChance(1) < hitBefore, 'Gegner-Deckung senkt V.A.T.S.-Trefferchance im nächsten Zug');

    // Mit verkrüppelten Beinen darf kein Rückzug stattfinden
    Combat.enemy._retreatedLowHp = false;
    Combat.enemy._vatsDebuffs.crippledParts = ['legs'];
    Combat.distance = 2;
    Combat.enemyTurn();
    assert.equal(Combat.enemy._retreatedLowHp, false, 'Verkrüppelte Beine verhindern taktischen Rückzug');
    assert.equal(Combat.distance, 2);
  } finally {
    dom.window.close();
  }
});
