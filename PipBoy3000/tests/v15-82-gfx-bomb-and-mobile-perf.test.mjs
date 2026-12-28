import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { JSDOM } from 'jsdom';
import {
  applyWaterWaveShader,
  applyTerrainDetailShader,
  createBloomComposer,
  createSkyDomeMesh
} from '../src/game/world3d/gfx_pipeline.js';
import {
  isMobileGpuDevice,
  resolveQualitySetting,
  buildCampSceneContent,
  buildTownSceneContent
} from '../src/game/world3d/scenes_diorama.js';
import { createSharedAssets } from '../src/game/world3d/palette.js';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

test('v15.82 WaterWave-v3, TerrainDetail-v2, SkyDome-Clouds/Aurora & Bloom-Scale-Pipeline', () => {
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x115544 });
  applyWaterWaveShader(waterMat);
  assert.equal(waterMat.customProgramCacheKey(), 'pipboy-water-wave-v3');
  const fakeW = {
    uniforms: {},
    vertexShader: '#include <begin_vertex>',
    fragmentShader: '#include <emissivemap_fragment>\n#include <roughnessmap_fragment>'
  };
  waterMat.onBeforeCompile(fakeW);
  assert.ok(fakeW.fragmentShader.includes('caustic'), 'WaterWave v3 enthält Kaustiken');
  assert.ok(fakeW.fragmentShader.includes('glint'), 'WaterWave v3 enthält Sonnen-Glints');

  const terrainMat = new THREE.MeshStandardMaterial({ color: 0x334422 });
  applyTerrainDetailShader(terrainMat);
  assert.equal(terrainMat.customProgramCacheKey(), 'pipboy-terrain-detail-v2');
  const fakeT = {
    uniforms: {},
    vertexShader: '#include <begin_vertex>',
    fragmentShader: '#include <color_fragment>\n#include <roughnessmap_fragment>'
  };
  terrainMat.onBeforeCompile(fakeT);
  assert.ok(fakeT.fragmentShader.includes('puddleMask'), 'TerrainDetail v2 enthält Pfützen-Spekularität');
  assert.ok(fakeT.fragmentShader.includes('ridgeGlow'), 'TerrainDetail v2 enthält Grat-Schimmer');

  const skyDome = createSkyDomeMesh(88);
  assert.ok(skyDome.material.fragmentShader.includes('cloudMask'), 'SkyDome enthält prozedurale Ödland-Wolken');
  assert.ok(skyDome.material.fragmentShader.includes('auroraBand'), 'SkyDome enthält Rad-Aurora');
  assert.ok(skyDome.material.fragmentShader.includes('starGrid'), 'SkyDome enthält Sternenfeld');

  const fakeGl = {
    getContextAttributes: () => ({}),
    getParameter: () => 2048
  };
  const fakeRenderer = {
    getContext: () => fakeGl,
    getPixelRatio: () => 1,
    getRenderTarget: () => null,
    setRenderTarget: () => {},
    clear: () => {},
    render: () => {}
  };
  const composer = createBloomComposer(fakeRenderer, new THREE.Scene(), new THREE.PerspectiveCamera(), {
    width: 1000,
    height: 800,
    bloomScale: 0.5,
    vibrance: 0.22,
    enabled: true
  });
  assert.equal(composer.bloomScale, 0.5);
  assert.equal(composer.rtScene.width, 500);
  assert.equal(composer.rtScene.height, 400);
  assert.equal(composer.compMat.uniforms.uVibrance.value, 0.22);
  composer.setEnvFx({ time: 12.5, rainGlass: 0.9, radLevel: 0.65, heatHaze: 0.4, anamorphic: 1.1 });
  assert.equal(composer.compMat.uniforms.uRainGlass.value, 0.9);
  assert.equal(composer.compMat.uniforms.uRadLevel.value, 0.65);
  assert.equal(composer.compMat.uniforms.uHeatHaze.value, 0.4);
  assert.equal(composer.compMat.uniforms.uAnamorphic.value, 1.1);
  assert.ok(composer.compMat.fragmentShader.includes('uRainGlass') && composer.compMat.fragmentShader.includes('uHeatHaze'), 'Composite-Shader enthält Regentropfen-, Hitze- und Geiger-FX');
  composer.setSize(600, 400);
  assert.equal(composer.rtScene.width, 300);
  assert.equal(composer.rtScene.height, 200);
  composer.dispose();
});

test('v15.82 Mobile-GPU-Budgets begrenzen DPR, ShadowMap & BloomScale automatisch', () => {
  const origWin = globalThis.window;
  const origNav = globalThis.navigator;
  try {
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile Safari/537.36' }
    });
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        matchMedia: (q) => ({ matches: q.includes('coarse') }),
        innerWidth: 390,
        innerHeight: 844,
        PipSettings: { get: () => 'high' }
      }
    });

    assert.equal(isMobileGpuDevice(), true, 'Android/Coarse-Pointer wird als Mobile-GPU erkannt');
    const qMobileHigh = resolveQualitySetting();
    assert.equal(qMobileHigh.tier, 'high');
    assert.ok(qMobileHigh.pixelRatioCap <= 1.7, `Mobile High DPR-Cap (${qMobileHigh.pixelRatioCap}) <= 1.7`);
    assert.ok(qMobileHigh.shadowSize <= 1024, `Mobile High ShadowMap (${qMobileHigh.shadowSize}) <= 1024`);
    assert.ok(qMobileHigh.bloomScale <= 0.75, `Mobile High BloomScale (${qMobileHigh.bloomScale}) <= 0.75`);

    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/128.0.0.0 Safari/537.36' }
    });
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        matchMedia: () => ({ matches: false }),
        innerWidth: 1920,
        innerHeight: 1080,
        PipSettings: { get: () => 'high' }
      }
    });

    assert.equal(isMobileGpuDevice(), false, 'Desktop wird nicht als Mobile-GPU erkannt');
    const qDesktopHigh = resolveQualitySetting();
    assert.equal(qDesktopHigh.pixelRatioCap, 2);
    assert.equal(qDesktopHigh.shadowSize, 2048);
    assert.equal(qDesktopHigh.bloomScale, 1.0);
  } finally {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: origWin });
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: origNav });
  }
});

test('v15.82 V.A.T.S.-Canvas-VFX-Engine zeichnet gepoolte Strahlen/Partikel ohne Fehler', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const appJs = readFileSync(join(ROOT, 'app.js'), 'utf8');
  const combatJs = readFileSync(join(ROOT, 'views_combat.js'), 'utf8');
  const combatTpl = readFileSync(join(ROOT, 'templates', 'combat.html'), 'utf8');

  const dom = new JSDOM(html.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously'
  });
  try {
    const { window } = dom;
    const rafQueue = [];
    window.requestAnimationFrame = (fn) => { rafQueue.push(fn); return rafQueue.length; };
    window.cancelAnimationFrame = () => {};
    window.eval(appJs);
    window.eval(combatJs);

    const { document, UI } = window;
    document.body.innerHTML = combatTpl;
    const frame = document.createElement('div');
    frame.className = 'vats-monster-frame';
    const layer = document.createElement('div');
    layer.id = 'vats-vfx-layer';
    frame.appendChild(layer);
    document.body.appendChild(frame);

    const drawCalls = [];
    const origCreate = document.createElement.bind(document);
    document.createElement = (tag) => {
      const el = origCreate(tag);
      if (tag === 'canvas') {
        el.getContext = () => ({
          save() {},
          restore() {},
          setTransform() {},
          clearRect() {},
          beginPath() {},
          moveTo() {},
          lineTo() {},
          arc() {},
          stroke() { drawCalls.push('stroke'); },
          fill() { drawCalls.push('fill'); },
          globalCompositeOperation: 'source-over',
          globalAlpha: 1,
          strokeStyle: '',
          fillStyle: '',
          lineWidth: 1
        });
      }
      return el;
    };

    // Simulate non-jsdom UA temporarily so Canvas2D path runs
    Object.defineProperty(window.navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (Linux; Android 14) Chrome/128.0'
    });
    UI._emitVatsCanvasBurst('emp', 'crit', 12, 84, 54, 42);
    assert.ok(document.getElementById('vats-vfx-canvas'), 'Canvas #vats-vfx-canvas erzeugt');
    assert.ok(rafQueue.length > 0, 'On-demand RAF-Schleife gestartet');
    rafQueue.shift()();
    assert.ok(drawCalls.includes('stroke') && drawCalls.includes('fill'), 'Canvas2D-Strahlen und Funken gezeichnet');

    UI._emitVatsCanvasBurst('gun', 'hit', 12, 84, 54, 42);
    assert.ok(UI._vfxState.shells.length >= 2, 'Ballistik-Schuss wirft glühende Patronenhülsen aus');
    while (rafQueue.length > 0) rafQueue.shift()();
  } finally {
    dom.window.close();
  }
});

test('v15.82 Mega-Detail-Pass: 128px-Textur-Assets, Ödland-Props & Camp/Stadt-Diorama-Details', () => {
  const shared = createSharedAssets();
  assert.ok(shared.geo.hazardBarrel && shared.geo.tireScrap && shared.geo.signPlate, 'Ödland-Detailgeometrien vorhanden');
  assert.ok(shared.mat.hazardMat && shared.mat.radGlowMat && shared.mat.tireMat && shared.mat.signMat, 'Ödland-Detailmaterialien vorhanden');

  const campRoot = new THREE.Group();
  const campAnim = buildCampSceneContent(campRoot, { biome: 'wasteland', campLevel: 3 }, null);
  assert.ok(Array.isArray(campAnim.lanterns) && campAnim.lanterns.length >= 1, 'Lagerfeuer-Sturmlaterne im Camp-Diorama registriert');
  assert.ok(campRoot.children.length >= 10, 'Camp-Diorama enthält Vorratskisten, Kanister & Laterne');

  const shopRoot = new THREE.Group();
  const shopAnim = buildTownSceneContent(shopRoot, { cityId: 'rusty_springs', subView: 'shop' }, null);
  assert.ok(Array.isArray(shopAnim.neonSigns) && shopAnim.neonSigns.length >= 1, 'Laden-Neon-Schild im Stadt-Diorama registriert');

  const craftRoot = new THREE.Group();
  const craftAnim = buildTownSceneContent(craftRoot, { cityId: 'rusty_springs', subView: 'crafting' }, null);
  assert.ok(craftAnim.sparkCore, 'Werkbank-Schweißfunke vorhanden');
});

test('v15.82 Signature-Showcase: 3D Pip-Sonar-Welle, Vertibird-Überflug & V.A.T.S. Crit-Hit-Stop', () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  engine.mounted = true;
  engine.fxGroup = new THREE.Group();
  engine.orbit = { targetX: 0, targetZ: 0 };
  engine.entityCache.monsters = [{ curX: 3, curZ: 4, curY: 0.2 }];
  const propObj = new THREE.Object3D();
  propObj.position.set(-4, 0, 2);
  engine.entityCache.interactiveProps = [propObj];

  const ok = engine.triggerSonarPulse();
  assert.equal(ok, true, 'triggerSonarPulse startet 3D-Sonarwelle');
  assert.ok(engine.sonarPulse && engine.sonarPulse.ring && engine.sonarPulse.dome, 'Sonar-Ring & Drahtgitter-Kuppel erzeugt');
  assert.equal(engine.sonarPulse.targets.length, 2, 'Sonar erfasst Gegner- und Fundort-Ziele');
  const boltOk = engine._spawnOverworldLightningBolt(0x84cc16);
  assert.equal(boltOk, true, '3D-Himmel-zu-Boden-Blitz erzeugt');
  assert.equal(engine.entityCache.lightningBolts.length, 1);
  engine.mounted = false;

  engine.vats.mounted = true;
  engine.vats.container = { parentElement: {} };
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.fxGroup = new THREE.Group();
  engine.vats.shockwaves = [];
  engine.vats.particles = [];
  engine.vats.cameraMode = 'focus';
  engine.triggerVatsHit('plasma', 'crit', 'head');
  assert.ok(engine.vats.hitStopUntil > Date.now(), 'Kritischer Treffer aktiviert Bullet-Time Hit-Stop');
  assert.ok(engine.vats.shockwaves.some(sw => sw.mesh?.children?.some(c => c.geometry?.type === 'SphereGeometry')), 'Kritischer Treffer spawnt 3D-Energie-Schockkuppel');
  engine.vats.mounted = false;
});
