import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';
import { renderCoopHud } from '../src/coop/coop_hud.js';
import { resolvePingPreset, getTeamSynergyBonus, formatPingLog } from '../src/coop/coop_tactical.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setup() {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.init(null, null, 0, 'TestRunner', { hardcoreMode: false });
  w.UI.log = () => {};
  w.UI.showToast = () => {};
  w.UI.update = () => {};
  w.UI.switchView = () => Promise.resolve();
  w.Game.saveGame = () => {};
  return { w, g: w.Game, dom };
}

test('v15.59: coop_session.js wurde in coop_hud.js, coop_input.js & coop_tactical.js entflochten', () => {
  const sessionSrc = readFileSync(join(ROOT, 'src/coop/coop_session.js'), 'utf8');
  const hudSrc = readFileSync(join(ROOT, 'src/coop/coop_hud.js'), 'utf8');
  const inputSrc = readFileSync(join(ROOT, 'src/coop/coop_input.js'), 'utf8');
  const tacSrc = readFileSync(join(ROOT, 'src/coop/coop_tactical.js'), 'utf8');

  assert.ok(sessionSrc.split('\n').length < 2700, 'coop_session.js wurde deutlich verschlankt (<2700 Zeilen)');
  assert.match(sessionSrc, /from '\.\/coop_hud\.js'/);
  assert.match(sessionSrc, /from '\.\/coop_input\.js'/);
  assert.match(sessionSrc, /from '\.\/coop_tactical\.js'/);
  assert.match(hudSrc, /export function renderCoopHud/);
  assert.match(inputSrc, /export function createCoopInputController/);
  assert.match(tacSrc, /export function getTeamSynergyBonus/);
});

test('v15.59: Coop 2.0 Taktik-Pings, Trupp-Synergie & V.A.T.S.-Trefferbonus', () => {
  const { w, g, dom } = setup();
  try {
    // 1. Taktik-Pings & Farben
    const danger = resolvePingPreset('danger');
    assert.equal(danger.kind, 'danger');
    assert.equal(danger.color3d, 0xef4444);
    assert.equal(resolvePingPreset('SCHALTER').kind, 'switch');
    assert.match(formatPingLog({ kind: 'loot', x: 12, y: 18 }), /BEUTE.*12,18/);

    // 2. Trupp-Synergie (ab <= 6 Feldern im selben Sektor)
    g.state.sector = { x: 4, y: 4 };
    g.state.player = { x: 20, y: 20, rot: 0 };
    const closeSyn = getTeamSynergyBonus(g.state, { x: 23, y: 22, sector: { x: 4, y: 4 } });
    assert.equal(closeSyn.active, true);
    assert.equal(closeSyn.hitBonusPct, 10);
    const farSyn = getTeamSynergyBonus(g.state, { x: 40, y: 40, sector: { x: 4, y: 4 } });
    assert.equal(farSyn.active, false);
    assert.equal(farSyn.hitBonusPct, 0);

    // 3. V.A.T.S.-Synergie über CoopSession.getTeamSynergy()
    w.Combat.start('molerat');
    const hitWithout = w.Combat.calculateHitChance(0);
    const origCoopSession = w.CoopSession;
    w.CoopSession = { ...origCoopSession, getTeamSynergy: () => ({ active: true, distance: 2, hitBonusPct: 10, defBonusPct: 10 }) };
    const hitWith = w.Combat.calculateHitChance(0);
    assert.equal(hitWith, Math.min(95, hitWithout + 10), 'Koop-Synergie gibt +10% V.A.T.S.-Trefferchance');
    w.CoopSession = origCoopSession;

    // 4. HUD rendert Taktik-Ping-Leiste im aufgeklappten Ping-Menü
    const origDoc = globalThis.document;
    const origWin = globalThis.window;
    globalThis.document = dom.window.document;
    globalThis.window = dom.window;
    try {
      const sent = [];
      const sessionState = {
        phase: 'active',
        role: 'host',
        partnerName: 'PartnerX',
        partnerPos: { x: 21, y: 21 },
        chat: [],
        unreadChat: 0,
      };
      const actions = {
        sendPing: (k) => sent.push(k),
        leave: () => {},
        openTrade: () => {},
        startCombat: () => {},
        proposeSector: () => {},
        sendChat: () => Promise.resolve(),
      };
      renderCoopHud(sessionState, actions);
      const hud = dom.window.document.getElementById('coop-hud');
      assert.ok(hud, 'Koop-HUD gerendert');
      hud.dataset.drawerOpen = '1';
      hud.dataset.userToggled = '1';
      hud.dataset.pingOpen = '1';
      renderCoopHud(sessionState, actions);
      const dangerBtn = dom.window.document.querySelector('#coop-tactical-ping-bar [data-ping-kind="danger"]');
      assert.ok(dangerBtn, 'Taktik-Ping-Button für Gefahr gerendert');
      dangerBtn.click();
      assert.deepEqual(sent, ['danger']);
    } finally {
      globalThis.document = origDoc;
      globalThis.window = origWin;
    }
  } finally {
    dom.window.close();
  }
});

test('v15.59: SwiftShader Mobile-Portrait-3D-Check in viewport-check.mjs verankert', () => {
  const vpSrc = readFileSync(join(ROOT, 'tools/viewport-check.mjs'), 'utf8');
  assert.match(vpSrc, /webgl-3d-mobile/, 'Mobile-Portrait-3D-Prüfung in viewport-check.mjs vorhanden');
  assert.match(vpSrc, /width:\s*390,\s*height:\s*844/);
});
