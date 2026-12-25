import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const BUNDLE = join(ROOT, 'app.js');

test('v15.62 Monat 1: 3D-Kamera-Empfindlichkeit, Y-Umkehr & Stick-Totzone persistieren sauber', () => {
    const { window: w } = loadBundle(BUNDLE);
    try {
        const { PipSettings, UI } = w;
        assert.equal(PipSettings.get('cameraSensitivity3d'), 1.0, 'Standard-Empfindlichkeit 1.0');
        assert.equal(PipSettings.get('stickDeadzone3d'), 'normal', 'Standard-Totzone normal');
        assert.equal(PipSettings.get('invertCameraY3d'), false, 'Y-Umkehr standardmäßig aus');

        assert.equal(UI.get3dStickDeadzonePx(), 14);
        PipSettings.set('stickDeadzone3d', 'tight');
        assert.equal(UI.get3dStickDeadzonePx(), 8);
        PipSettings.set('stickDeadzone3d', 'wide');
        assert.equal(UI.get3dStickDeadzonePx(), 22);
        PipSettings.set('stickDeadzone3d', 'invalid_val');
        assert.equal(PipSettings.get('stickDeadzone3d'), 'normal', 'Ungültige Totzone fällt sicher auf normal zurück');

        PipSettings.set('cameraSensitivity3d', 9.9);
        assert.equal(PipSettings.get('cameraSensitivity3d'), 2.0, 'Empfindlichkeit auf max 2.0 begrenzt');
        PipSettings.set('cameraSensitivity3d', 0.1);
        assert.equal(PipSettings.get('cameraSensitivity3d'), 0.5, 'Empfindlichkeit auf min 0.5 begrenzt');
        PipSettings.set('invertCameraY3d', true);
        assert.equal(PipSettings.get('invertCameraY3d'), true);

        const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
        assert.match(stageSrc, /cameraSensitivity3d/, 'overworld_stage.js nutzt cameraSensitivity3d');
        assert.match(stageSrc, /invertCameraY3d/, 'overworld_stage.js nutzt invertCameraY3d');
        assert.match(stageSrc, /id\s*=\s*'world3d-ctrl-btn'/, '#world3d-ctrl-btn wird auf der 3D-Bühne gerendert');

        const cssSrc = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
        assert.match(cssSrc, /safe-area-inset-bottom/, '3D-Touch-Controls respektieren safe-area-inset-bottom');
        assert.match(cssSrc, /#touch-3d-stick-pad\[data-dir="N"\]/, 'Richtungs-Highlight für 3D-Stick vorhanden');
    } finally {
        w.close();
    }
});

test('v15.62 Monat 1: Schneller 3D-Steuerungs-Umschalter #world3d-ctrl-btn & zyklischer Wechsel', () => {
    const { window: w } = loadBundle(BUNDLE);
    try {
        w.document.body.innerHTML = `
            <div id="map-view">
                <div id="world3d-stage">
                    <button id="world3d-ctrl-btn" class="hidden"></button>
                </div>
            </div>
        `;
        const { Game, UI, PipSettings } = w;
        const logs = [];
        UI.log = (msg) => logs.push(msg);
        UI._seenTouchInput = true;
        Game.state = { view: 'map', inDialog: false, isGameOver: false, player: { x: 10, y: 10 }, currentMap: [] };

        UI.init3dTouchControls(w.document.getElementById('world3d-stage'));
        const ctrlBtn = w.document.getElementById('world3d-ctrl-btn');
        assert.equal(ctrlBtn.classList.contains('hidden'), false, '#world3d-ctrl-btn auf Touch-Geräten sichtbar');
        assert.equal(ctrlBtn.textContent, '🕹️ STICK');

        const next1 = UI.cycle3dControlMode();
        assert.equal(next1, 'autorun_cam');
        assert.equal(PipSettings.get('controls3dMode'), 'autorun_cam');
        assert.equal(ctrlBtn.textContent, '🏃 LAUF');

        const next2 = UI.cycle3dControlMode();
        assert.equal(next2, 'tap_cam');
        assert.equal(ctrlBtn.textContent, '👆 TIPP');

        const next3 = UI.cycle3dControlMode();
        assert.equal(next3, 'stick_cam');
        assert.equal(ctrlBtn.textContent, '🕹️ STICK');
        assert.ok(logs.some(l => l.includes('3D-Handysteuerung:')), 'Steuerungswechsel wird im Log bestätigt');
    } finally {
        w.close();
    }
});

test('v15.62 Monat 1: Hausruinen-Tooltip & klare Gegner-Verfolgungs-Meldungen', () => {
    const { window: w } = loadBundle(BUNDLE);
    try {
        const { Game, UI, SectorCreatures } = w;
        const logs = [];
        UI.log = (msg, cls) => logs.push({ msg, cls });

        const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
        map[25][26] = '#';
        map[25][27] = '=';
        map[25][28] = 'M';

        const monster = {
            id: 'raider',
            name: 'Ödland-Plünderer',
            level: 3,
            x: 28,
            y: 25,
            homeX: 28,
            homeY: 25,
            rot: -Math.PI / 2,
            aggroRange: 5,
            movePeriod: 1,
            alerted: false
        };

        Game.state = {
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 3, y: 3 },
            currentBiome: 'wasteland',
            currentMap: map,
            player: { x: 25, y: 25, rot: 0 },
            monsters: [monster],
            time: 12 * 60
        };
        Game.MAP_W = 50;
        Game.MAP_H = 50;
        delete Game.checkLineOfSight;

        // 1. Hausruine (#) und Alte Straße (=) haben sprechende Tooltips
        const ruinInfo = UI._describeMapTile(26, 25);
        assert.match(ruinInfo.label, /Hausruine/, 'Hausruinen (#) sind eindeutig beschriftet');
        assert.equal(ruinInfo.interactive, false);

        const roadInfo = UI._describeMapTile(27, 25);
        assert.match(roadInfo.label, /Alte Straße/, 'Alte Straße (=) ist beschriftet');

        // 2. Freie Sicht auf Gegner -> Verfolgung beginnt mit klarer Meldung & Tooltip
        map[25][26] = '.';
        const patrolInfo = UI._describeMapTile(28, 25);
        assert.match(patrolInfo.label, /Patrouille/, 'Ruhiger Gegner zeigt Patrouillen-Status');

        SectorCreatures.stepCreatures(Game, 'turn');
        assert.equal(monster.alerted, true, 'Gegner hat Spieler entdeckt');
        assert.ok(logs.some(l => l.msg.includes('verfolgt dich')), 'Entdeckung löst Verfolgungsmeldung aus');

        const chaseInfo = UI._describeMapTile(monster.x, monster.y);
        assert.match(chaseInfo.label, /VERFOLGT DICH/, 'Verfolgender Gegner zeigt klaren Tooltip');

        // 3. Sichtlinie brechen -> nach 3 Runden bricht Verfolgung mit klarer Meldung ab
        Game.state.player = { x: 22, y: 25, rot: 0 };
        for (let wy = 22; wy <= 28; wy++) map[wy][25] = '#';
        for (let i = 0; i < 3; i++) {
            SectorCreatures.stepCreatures(Game, 'turn');
        }
        assert.equal(monster.alerted, false, 'Gegner bricht Verfolgung nach 3 Runden ohne Sicht ab');
        assert.ok(logs.some(l => l.msg.includes('verliert deine Spur')), 'Abbruch wird im Log gemeldet');
    } finally {
        w.close();
    }
});
