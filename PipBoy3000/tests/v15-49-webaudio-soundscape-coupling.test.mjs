import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.49 PipAudio Soundscape-Signaturen, Geiger-Skalierung, Schrittgeräusche & Ambience', () => {
  const { window } = loadBundle(APP_PATH);
  const PipAudio = window.PipAudio;
  window.PipSettings.set('sound', true);

  const tones = [];
  const noises = [];
  PipAudio._tone = (...args) => tones.push(args);
  PipAudio._noise = (...args) => noises.push(args);

  for (const kind of ['ui', 'heal', 'companion_attack', 'footstep', 'footstep_water', 'footstep_stone', 'cave_drip', 'wind_gust']) {
    const beforeT = tones.length;
    const beforeN = noises.length;
    PipAudio.play(kind);
    assert.ok(tones.length > beforeT || noises.length > beforeN, `${kind} erzeugt Audio-Signal`);
  }

  // Dynamischer Geiger-Impuls skaliert Klickzahl mit Strahlungsintensität
  assert.equal(PipAudio.playGeigerPulse(0.1), 1);
  assert.equal(PipAudio.playGeigerPulse(0.3), 2);
  assert.equal(PipAudio.playGeigerPulse(0.6), 3);
  assert.equal(PipAudio.playGeigerPulse(0.95), 4);

  // Schrittgeräusche unterscheiden Untergrund und beachten Rate-Limit
  assert.equal(PipAudio.playFootstep('~', 10000), 'footstep_water');
  assert.equal(PipAudio.playFootstep('~', 10100), false, 'Schritt-Rate-Limit verhindert Doppelauslösung');
  assert.equal(PipAudio.playFootstep('=', 10500), 'footstep_stone');
  assert.equal(PipAudio.playFootstep('.', 11000), 'footstep');

  // Ambience-Regisseur: Geiger + Höhle + Regen + Radsturm
  const resDun = PipAudio.tickAmbience({ radIntensity: 0.85, isDungeon: true, nowMs: 20000 });
  assert.equal(resDun.geiger, true);
  assert.equal(resDun.env, 'cave_drip');

  const resRain = PipAudio.tickAmbience({ radIntensity: 0, weatherKind: 'rain', isDungeon: false, nowMs: 26000 });
  assert.equal(resRain.geiger, false);
  assert.equal(resRain.env, 'weather_rain');

  const resStorm = PipAudio.tickAmbience({ radIntensity: 0.5, weatherKind: 'radstorm', isDungeon: false, nowMs: 31000 });
  assert.equal(resStorm.geiger, true);
  assert.equal(resStorm.env, 'weather_radstorm');
});

test('v15.49 V.A.T.S.- & Overworld-Audio-Kopplung an World3DEngine', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const played = [];
  const origPlay = window.PipAudio.play.bind(window.PipAudio);
  window.PipAudio.play = (kind) => {
    played.push(kind);
    return origPlay(kind);
  };

  engine.vats.mounted = true;
  engine.vats.container = { parentElement: {} };
  engine.vats.renderer = {};
  engine.vats.stageGroup = new THREE.Group();
  engine.vats.fxGroup = new THREE.Group();
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.focusedPart = 'torso';
  engine.vats.partMap = new Map([['torso', []], ['head', []]]);

  engine.setVatsPartFocus('head');
  engine.triggerPlayerHeal();
  engine.triggerCompanionAttack(false);

  assert.ok(played.includes('vats_lock'), 'Trefferzonenwechsel löst vats_lock-Audio aus');
  assert.ok(played.includes('heal'), 'Stimpak-Heilung löst heal-Audio aus');
  assert.ok(played.includes('companion_attack'), 'Begleiter-Angriff löst companion_attack-Audio aus');
  engine.vats.mounted = false;
});
