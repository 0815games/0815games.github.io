// Noch kein Netzwerk-Koop: prüft nur die herausgelösten, unveränderten
// Einzelspieler-Würfel als Grundlage für spätere unabhängige Beute.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadBundle} from './helpers/load-bundle.mjs';
import {fileURLToPath} from 'node:url';

const bundle = fileURLToPath(new URL('../app.js', import.meta.url));

test('EP werden einmal pro Begegnung gewürfelt und können identisch verteilt werden', () => {
  const {window, dom} = loadBundle(bundle);
  const kampf = window.Combat;
  let anzahl = 0;
  const xp = kampf.wuerfleKampfErfahrung({xp:[100, 200]}, () => { anzahl++; return 0.5; });
  assert.equal(xp, 150);
  assert.deepEqual([xp, xp], [150, 150]);
  assert.equal(anzahl, 1);
  assert.equal(kampf.wuerfleKampfErfahrung({xp:30}), 30);
  assert.equal(kampf.wuerfleKampfErfahrung({xp:'ungültig'}), 5);
  dom.window.close();
});

test('Gegner-Drops können für jeden Teilnehmer unabhängig gewürfelt werden', () => {
  const {window, dom} = loadBundle(bundle);
  const kampf = window.Combat;
  const drop = {id:'cloth', c:0.3};
  assert.equal(kampf.wuerfleGegnerDrop(drop, () => 0.2), true);
  assert.equal(kampf.wuerfleGegnerDrop(drop, () => 0.8), false);
  assert.equal(kampf.wuerfleGegnerDrop({id:'caps'}, () => 0.99), true);
  assert.equal(kampf.wuerfleGegnerDrop(null, () => 0), false);
  assert.deepEqual(drop, {id:'cloth', c:0.3});
  dom.window.close();
});
