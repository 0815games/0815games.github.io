import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PIPBOY_ROOT = path.resolve(__dirname, '..');

import {
    computeCompassHudState,
    computeCampFlickerIntensity
} from '../src/game/world3d/atmosphere_cam.js';

describe('v15.53 · 3D-Kompass, Sektor-Welt-Events & Organisches Lager-/Fackellicht', () => {
    it('computeCompassHudState dreht Norden & Navigations-Peilung korrekt relativ zur 3D-Kamera', () => {
        const atZero = computeCompassHudState({
            cameraYaw: 0,
            sectorX: 4,
            sectorY: 4,
            navTargetX: 4,
            navTargetY: 1
        });
        assert.equal(atZero.northDeg, 0);
        assert.equal(atZero.hasNavTarget, true);
        assert.equal(atZero.navBearingDeg, 0, 'Ziel im Norden bei yaw=0 zeigt genau nach oben (0°)');
        assert.equal(atZero.navDist, 3);

        const eastTarget = computeCompassHudState({
            cameraYaw: 0,
            sectorX: 4,
            sectorY: 4,
            navTargetX: 7,
            navTargetY: 4
        });
        assert.equal(eastTarget.navBearingDeg, 90, 'Ziel im Osten bei yaw=0 zeigt nach rechts (90°)');

        const rotatedCam = computeCompassHudState({
            cameraYaw: Math.PI / 2,
            sectorX: 4,
            sectorY: 4,
            navTargetX: 7,
            navTargetY: 4
        });
        assert.equal(rotatedCam.northDeg, 270, 'Bei yaw=+90° dreht sich N um -90° (=270°)');
        assert.equal(rotatedCam.navBearingDeg, 0, 'Osten liegt nach 90°-Rechtsdrehung geradeaus voraus (0°)');

        const sameSector = computeCompassHudState({
            cameraYaw: 0.4,
            sectorX: 5,
            sectorY: 5,
            navTargetX: 5,
            navTargetY: 5
        });
        assert.equal(sameSector.hasNavTarget, false);
        assert.equal(sameSector.navDist, 0);

        const noNav = computeCompassHudState({
            cameraYaw: 0.55,
            sectorX: 4,
            sectorY: 4,
            navTargetX: null,
            navTargetY: null
        });
        assert.equal(noNav.hasNavTarget, false, 'null-Ziel darf auch bei Sektor [4,4] nicht als [0,0]-Ziel gelten');
        assert.equal(noNav.navDist, 0);
    });

    it('computeCampFlickerIntensity moduliert Feuerlicht organisch und sicher oberhalb 0.4', () => {
        const samples = [0, 80, 160, 240, 320, 400].map(t => computeCampFlickerIntensity(t, 2.1, 0.3));
        for (const val of samples) {
            assert.ok(Number.isFinite(val) && val >= 0.4 && val <= 2.6, `unerwarteter Flackerwert: ${val}`);
        }
        const unique = new Set(samples.map(v => v.toFixed(3)));
        assert.ok(unique.size >= 4, 'Feuerflackern soll weich über die Zeit variieren');
        assert.equal(computeCampFlickerIntensity(0, 0.2, 0), 0.4, 'Mindestintensität 0.4 bleibt garantiert');
    });

    it('world3d_engine.js bindet #world3d-compass-btn, resetSectorNorth & aktive Sektor-Welt-Events ein', () => {
        const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(p => fs.readFileSync(path.join(PIPBOY_ROOT, p), 'utf8')).join('\n');
        assert.match(engineSrc, /id\s*=\s*'world3d-compass-btn'/);
        assert.match(engineSrc, /resetSectorNorth\s*\(\)/);
        assert.match(engineSrc, /_syncCompassHud\s*\(game\)/);
        assert.match(engineSrc, /computeCompassHudState/);
        assert.match(engineSrc, /computeCampFlickerIntensity/);
        assert.match(engineSrc, /evType\s*===\s*'sector_vertibird'/);
        assert.match(engineSrc, /evType\s*===\s*'sector_caravan'/);
        assert.match(engineSrc, /sectorEventAnims/);
        assert.match(engineSrc, /worldEvSig/);
        assert.match(engineSrc, /evSuffix/, '3D-Weltkarten-Tooltip zeigt aktive SectorEvents');
    });

    it('viewport-check.mjs prüft #world3d-compass-btn & Nord-Reset im WebGL-Smoke-Test', () => {
        const vcSrc = fs.readFileSync(path.join(PIPBOY_ROOT, 'tools/viewport-check.mjs'), 'utf8');
        assert.match(vcSrc, /#world3d-compass-btn/);
        assert.match(vcSrc, /yawAfterCompass/);
    });
});
