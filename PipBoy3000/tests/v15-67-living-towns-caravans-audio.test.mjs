import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const OVERWORLD_3D = readFileSync(join(ROOT, 'src', 'game', 'world3d', 'overworld_stage.js'), 'utf8');

function createDom() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  return dom;
}

test('v15.67: Belebte Städte (Patrouillen-NPCs in 2D/3D) & Karawanen-Kursstatus', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { Game, TownHub, WorldGen } = window;
    Game.state = {
      player: { x: 25, y: 38, rot: 0 },
      sector: { x: 4, y: 5 },
      worldMinutes: 120,
      explored: {},
      view: 'map',
      _livingTick: 1
    };

    assert.equal(TownHub.enterHub(Game, 'rusty_springs'), true);
    assert.ok(Array.isArray(Game.state.townNpcs) && Game.state.townNpcs.length >= 4, 'Rusty Springs hat Patrouillen & Bürger');
    assert.ok(Game.state.townNpcs.some(n => n.role === 'guard' && n.patrol), 'Mindestens eine Wache patrouilliert');
    assert.ok(Game.state.townNpcs.some(n => n.role === 'trader' && n.patrol), 'Mindestens ein Händler patrouilliert');

    const before = Game.state.townNpcs.map(n => `${n.x},${n.y}`).join(';');
    assert.equal(TownHub.stepPatrols(Game), true);
    const after = Game.state.townNpcs.map(n => `${n.x},${n.y}`).join(';');
    assert.notEqual(before, after, 'Mindestens ein Stadt-NPC bewegt sich auf seiner Patrouille');

    const carStatus = WorldGen.getCaravanRouteStatus(120);
    assert.ok(carStatus && carStatus.current && carStatus.next);
    assert.equal(carStatus.etaMinutes, 60);
    assert.match(carStatus.label, /^Kurs \[\d+,\d+\] \(60m\)$/);

    assert.match(OVERWORLD_3D, /for \(const tn of townNpcs\)/, '3D-Overworld rendert townNpcs in dynamicGroup');
  } finally {
    dom.window.close();
  }
});

test('v15.67: WebAudio-Synth Wetter-, Wind-, Nacht- & Stadt-Audioebenen', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { PipAudio, PipSettings } = window;
    PipSettings.set('sound', true);
    const played = [];
    PipAudio.play = (kind) => { played.push(kind); };

    PipAudio._lastAmbienceEnvMs = 0;
    const rDust = PipAudio.tickAmbience({ weatherKind: 'dust', isDungeon: false, nowMs: 20000 });
    assert.equal(rDust.env, 'wind_gust');

    const rTown = PipAudio.tickAmbience({ weatherKind: 'clear', inCityHub: true, isDungeon: false, nowMs: 30000 });
    assert.equal(rTown.env, 'town_chatter');

    const rNight = PipAudio.tickAmbience({ weatherKind: 'clear', isNight: true, isDungeon: false, nowMs: 40000 });
    assert.equal(rNight.env, 'night_crickets');

    const rDay = PipAudio.tickAmbience({ weatherKind: 'clear', isNight: false, isDungeon: false, nowMs: 50000 });
    assert.equal(rDay.env, 'wind_breeze');

    assert.deepEqual(played, ['wind_gust', 'town_chatter', 'night_crickets', 'wind_breeze']);
  } finally {
    dom.window.close();
  }
});
