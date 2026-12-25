import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { loadBundle } from './helpers/load-bundle.mjs';
import { FxMeshPool } from '../src/game/world3d/perf_manager.js';
import { createContactShadowMesh, getContactShadowCacheAssets } from '../src/game/world3d/gfx_pipeline.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.63 Monat 1: FxMeshPool recycelt Partikel-Meshes und getContactShadowCacheAssets teilt Schatten-GPU-Objekte', () => {
    const pool = new FxMeshPool({ maxPerKind: 4 });
    let created = 0;
    const factory = () => {
        created++;
        return {
            visible: false,
            scale: { set: () => {} },
            rotation: { set: () => {} },
            material: { dispose: () => {} }
        };
    };

    const m1 = pool.acquire('stepDust', factory);
    const m2 = pool.acquire('stepDust', factory);
    assert.equal(created, 2, 'Zwei neue Meshes bei Pool-Miss erzeugt');
    assert.equal(pool.getStats().active, 2);

    pool.release('stepDust', m1);
    assert.equal(m1.visible, false, 'Freigegebenes Mesh wird versteckt');
    assert.equal(pool.getStats().pooled, 1);

    const m3 = pool.acquire('stepDust', factory);
    assert.equal(m3, m1, 'Freigegebenes Mesh wird wiederverwendet statt neu angelegt');
    assert.equal(created, 2, 'Keine zusätzliche Allokation beim Pool-Hit');
    assert.equal(pool.getStats().hits, 1);
    assert.equal(pool.getStats().misses, 2);
    assert.ok(pool.getStats().hitRate > 0.3);

    pool.release('stepDust', m2);
    pool.release('stepDust', m3);
    pool.clear(true);
    assert.equal(pool.getStats().pooled, 0, 'clear(true) leert den Pool sauber');

    const s1 = createContactShadowMesh(0.34, 0.36);
    const s2 = createContactShadowMesh(0.34, 0.36);
    assert.equal(s1.geometry, s2.geometry, 'Kontaktschatten teilen sich dieselbe CircleGeometry');
    assert.equal(s1.material, s2.material, 'Kontaktschatten teilen sich dasselbe MeshBasicMaterial');
    const cachedAssets = getContactShadowCacheAssets();
    assert.ok(cachedAssets.includes(s1.geometry) && cachedAssets.includes(s1.material), 'Cache-Assets sind gegen Dispose geschützt');
});

test('v15.63 Monat 1: World3DEngine.getPerfStats liefert fxPool-Telemetrie & RAD-Wolken wandern ohne dynamicGroup-Rebuild', () => {
    const { window } = loadBundle(WORLD3D_PATH);
    const eng = window.World3DEngine;
    assert.ok(eng, 'World3DEngine geladen');

    const stats = eng.getPerfStats();
    assert.ok(stats && stats.fxPool, 'getPerfStats enthält fxPool-Telemetrie');
    assert.equal(typeof stats.fxPool.hits, 'number');
    assert.equal(typeof stats.fxPool.recycled, 'number');

    // RAD-Wolken aktualisieren Position in-place in radCloudGroup statt dynamicGroup neu zu bauen
    eng.radCloudGroup = {
        children: [],
        add(c) { this.children.push(c); },
        remove(c) {
            const idx = this.children.indexOf(c);
            if (idx >= 0) this.children.splice(idx, 1);
        }
    };
    eng.entityCache.radOrbs = [];
    eng._lastRadCloudSig = '';

    const game = {
        MAP_W: 50,
        MAP_H: 50,
        state: { sector: { x: 4, y: 4 }, dungeonLevel: 0, inCityHub: false, currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')) }
    };
    eng._syncRadClouds(game, [{ x: 10, y: 12, radius: 2.5 }, { x: 30, y: 18, radius: 3.0 }]);
    assert.equal(eng.entityCache.radOrbs.length, 2, 'Zwei RAD-Wolken angelegt');
    const firstOrbGroup = eng.entityCache.radOrbs[0].group;

    eng._syncRadClouds(game, [{ x: 11, y: 12, radius: 2.5 }, { x: 29, y: 18, radius: 3.0 }]);
    assert.equal(eng.entityCache.radOrbs[0].group, firstOrbGroup, 'Wandernde RAD-Wolke behält ihre 3D-Gruppe (In-Place-Positionierung)');
});

test('v15.63 Monat 1: Service Worker umgeht build.json, Update-UI triggert SKIP_WAITING & 2D-Wechsel räumt 3D auf', async () => {
    const swSrc = readFileSync(join(ROOT, 'shell/sw.js'), 'utf8');
    assert.match(swSrc, /url\.pathname\.endsWith\('\/build\.json'\)\)\s*return;/, 'sw.js cached build.json niemals');
    assert.match(swSrc, /url\.pathname\.endsWith\('\/manifest\.webmanifest'\)/, 'sw.js behandelt manifest.webmanifest als Network-First');

    // Update-UI ruft reg.update() und SKIP_WAITING bei Warte-Worker auf
    const updateSrc = readFileSync(join(ROOT, 'src/ui/ui_update.js'), 'utf8')
        .replace(/^export\s+/gm, '');
    const dom = new JSDOM(`<!doctype html><html><head><meta name="pipboy-build" content="15.62"></head><body>
        <div id="update-banner" hidden><span id="update-banner-stand"></span><span id="update-banner-text"></span><button id="update-banner-now"></button><button id="update-banner-later"></button></div>
    </body></html>`, { url: 'https://example.test/index.html', runScripts: 'dangerously' });
    let updateCalled = false;
    let skipWaitingPosted = false;
    let replacedHref = null;
    dom.window.eval(updateSrc + '\nwindow.__updateApi = { createUpdateUI };');
    Object.defineProperty(dom.window.navigator, 'serviceWorker', {
        configurable: true,
        value: {
            getRegistration: async () => ({
                update: async () => { updateCalled = true; },
                waiting: {
                    postMessage: (msg) => {
                        if (msg && msg.type === 'SKIP_WAITING') skipWaitingPosted = true;
                    }
                }
            })
        }
    });
    const ui = dom.window.__updateApi.createUpdateUI({
        document: dom.window.document,
        window: dom.window,
        fetcher: async () => ({ ok: true, text: async () => JSON.stringify({ version: '15.63' }) }),
        replace: (href) => { replacedHref = href; }
    });
    const hasUpdate = await ui.pruefen();
    assert.equal(hasUpdate, true, 'Update-Probe erkennt neue Version 15.63');
    await Promise.resolve();
    assert.equal(updateCalled, true, 'Bei neuer Version wird ServiceWorker.update() angestoßen');

    dom.window.document.getElementById('update-banner-now').click();
    await new Promise(r => setTimeout(r, 0));
    assert.equal(skipWaitingPosted, true, 'JETZT LADEN sendet SKIP_WAITING an wartenden Service Worker');
    assert.match(String(replacedHref), /_pb_auf=15\.63/, 'Reload-URL trägt Zielbuild 15.63');
    dom.window.close();

    // World3D.switchModeWithSaveAndReload('2d') ruft unmount vor Reload auf
    const { window: appWin } = loadBundle(APP_PATH);
    let unmountCalled = false;
    let reloaded = false;
    appWin.Game = { state: { view: 'map', isGameOver: false }, saveGame: () => {} };
    appWin.PipSettings.set('renderMode', '3d');
    appWin.PipSettings.reloadGame = () => { reloaded = true; };
    appWin.World3DEngine = { unmount: () => { unmountCalled = true; } };
    const res = await appWin.World3D.switchModeWithSaveAndReload('2d');
    assert.equal(res.ok, true);
    assert.equal(unmountCalled, true, 'Wechsel zu 2D entlädt aktiven 3D-Kontext sauber vor Reload');
    assert.equal(reloaded, true);
});
