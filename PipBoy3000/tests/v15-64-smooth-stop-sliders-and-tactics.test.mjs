import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const APP_PATH = join(ROOT, 'app.js');

test('v15.64: Stick-Totzone akzeptiert Schieberegler-Pixel (6–24 px) sowie Presets und Settings rendert Slider', () => {
    const { window: w } = loadBundle(APP_PATH);
    try {
        const { PipSettings, UI } = w;
        PipSettings.set('stickDeadzone3d', 18);
        assert.equal(PipSettings.get('stickDeadzone3d'), 18);
        assert.equal(UI.get3dStickDeadzonePx(), 18);

        PipSettings.set('stickDeadzone3d', 99);
        assert.equal(UI.get3dStickDeadzonePx(), 24, 'Maximale Totzone auf 24px begrenzt');
        PipSettings.set('stickDeadzone3d', 1);
        assert.equal(UI.get3dStickDeadzonePx(), 6, 'Minimale Totzone auf 6px begrenzt');

        PipSettings.set('stickDeadzone3d', 'normal');
        assert.equal(UI.get3dStickDeadzonePx(), 14);

        const settingsSrc = readFileSync(join(ROOT, 'src/ui/ui_settings.js'), 'utf8');
        assert.match(settingsSrc, /id="settings-3d-deadzone-range"/, 'Schieberegler für Stick-Totzone vorhanden');
        assert.match(settingsSrc, /id="settings-3d-sens-range"[^>]*step="10"/, 'Kamera-Schieberegler in 10%-Schritten');

        const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
        assert.match(stageSrc, /_playerMotion/, 'Weiches Geschwindigkeits-Abbremsen in 3D vorhanden');
    } finally {
        w.close();
    }
});

test('v15.64: Waffen-Reichweitencharakter (Schrot nah vs Präzision fern) & Terrain-Deckung wirken im Kampf', () => {
    const { window: w } = loadBundle(APP_PATH);
    try {
        const { Game, Combat, TerrainSystem, VatsSystem, UI } = w;
        UI.switchView = () => Promise.resolve();
        UI.log = () => {};

        const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
        map[20][21] = '^'; // Fels direkt neben Spieler
        Game.state = {
            view: 'map',
            dungeonLevel: 0,
            player: { x: 20, y: 20, rot: 0 },
            currentMap: map,
            inventory: [{ id: 'ammo_shell', count: 20 }, { id: 'ammo_308', count: 20 }],
            equip: {},
            stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
            hp: 100, maxHp: 100, lvl: 5, perks: {}
        };

        const cover = TerrainSystem.getCombatCover(Game.state);
        assert.equal(cover.coverPct, 20, 'Benachbarter Fels gewährt 20% Deckung');
        assert.match(cover.label, /FELS-DECKUNG/);

        const sgClose = VatsSystem.getRangeModifiers({ id: 'shotgun' }, 1);
        const sgFar = VatsSystem.getRangeModifiers({ id: 'shotgun' }, 6);
        assert.ok(sgClose.dmgMult > 1.1 && sgFar.dmgMult < 0.85, 'Schrotflinte dominiert nah und verliert auf weite Distanz');
        assert.ok(sgClose.hitBonus > sgFar.hitBonus, 'Schrotflinte trifft nah deutlich besser als fern');

        const sniperClose = VatsSystem.getRangeModifiers({ id: 'sniper_rifle' }, 1);
        const sniperFar = VatsSystem.getRangeModifiers({ id: 'sniper_rifle' }, 5);
        assert.ok(sniperFar.hitBonus > sniperClose.hitBonus, 'Scharfschützengewehr ist auf Distanz präziser als auf 1 Feld');
        assert.ok(sniperFar.dmgMult > 1.05, 'Scharfschützengewehr erhält Fernkampf-Bonus');

        // Im Kampf reduziert Fels-Deckung die Gegner-Trefferchance spürbar
        Combat.enemy = { id: 'raider', name: 'Raider', hp: 60, maxHp: 60, dmg: 12, _vatsDebuffs: { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] } };
        Combat.bodyParts = VatsSystem.getBodyParts(Combat.enemy);
        Combat.playerCover = cover;
        Combat.distance = 1;
        Combat.turn = 'enemy';
        Combat.ended = false;
        const origRand = w.Math.random;
        // Basis: 85 - 5*3 = 70% Trefferchance; mit 20% Fels-Deckung = 50%.
        // Bei roll = 0.60 * 100 = 60: ohne Deckung Treffer, mit Fels-Deckung verfehlt der Raider!
        w.Math.random = () => 0.60;
        const hpBefore = Game.state.hp;
        try {
            Combat.enemyTurn();
            assert.equal(Game.state.hp, hpBefore, 'Fels-Deckung lässt Gegner-Angriff bei 60% Wurf verfehlen');
        } finally {
            w.Math.random = origRand;
        }
    } finally {
        w.close();
    }
});
