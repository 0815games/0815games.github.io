// Regressionstests für v14.0.96:
// 1. Ödland-Ereigniskachel ('!') in Game.drawTile darf keinen ReferenceError (px/py undefiniert) auslösen.
// 2. Crash-Overlay -> BUG-BOARD übergibt Fehlertext, LOCATION & STACK ungekürzt (nicht bei 260 Zeichen im Header abgeschnitten).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const SEITE = readFileSync(join(ROOT, 'index.html'), 'utf8');

function createCanvasCtx(withRoundRect = true) {
  const calls = [];
  const ctx = {
    canvas: {clientWidth: 440, clientHeight: 440, width: 440, height: 440},
    fillStyle: '#000',
    strokeStyle: '#0f0',
    shadowColor: '#000',
    shadowBlur: 0,
    lineWidth: 1,
    font: '14px VT323, monospace',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    scale() {},
    beginPath() {},
    closePath() {},
    arc() {},
    ellipse() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    rect(...args) { calls.push({op: 'rect', args}); },
    fill() {},
    stroke() {},
    fillRect(...args) { calls.push({op: 'fillRect', args}); },
    strokeRect(...args) { calls.push({op: 'strokeRect', args}); },
    clearRect() {},
    fillText(...args) { calls.push({op: 'fillText', args}); },
    drawImage() {},
    clip() {},
    measureText: () => ({width: 12}),
    createRadialGradient: () => ({addColorStop() {}}),
    createLinearGradient: () => ({addColorStop() {}}),
    _calls: calls,
  };
  if (withRoundRect) {
    ctx.roundRect = (...args) => calls.push({op: 'roundRect', args});
  }
  return ctx;
}

test("Game.drawTile('!') und Game.draw() rendern Ödland-Ereignis-Tiles ohne px/py-ReferenceError", () => {
  const dom = new JSDOM(SEITE.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  try {
    const {window} = dom;
    window.eval(BUNDLE);

    for (const hasRoundRect of [true, false]) {
      const ctx = createCanvasCtx(hasRoundRect);
      assert.doesNotThrow(() => {
        window.Game.drawTile(ctx, 12, 14, '!');
      });
      const boxOp = ctx._calls.find(c => c.op === (hasRoundRect ? 'roundRect' : 'rect'));
      assert.ok(boxOp, 'Ereignis-Rahmen muss gezeichnet worden sein');
      assert.equal(boxOp.args[0], 12 * window.Game.TILE + 5);
      assert.equal(boxOp.args[1], 14 * window.Game.TILE + 5);
    }

    // Kompletter Game.draw()-Durchlauf mit sichtbarem '!'-Tile in Sektor 2,3
    const map = Array.from({length: window.Game.MAP_H}, () => Array(window.Game.MAP_W).fill('.'));
    map[25][27] = '!';
    window.Game.ctx = createCanvasCtx(true);
    window.Game.cacheCanvas = {width: 1600, height: 1600};
    window.Game.state = {
      view: 'map',
      sector: {x: 2, y: 3},
      player: {x: 25, y: 25, rot: 0},
      currentMap: map,
      explored: {},
      dungeonLevel: 0,
      lvl: 1,
      hp: 100,
      maxHp: 100,
      rads: 0,
    };
    assert.doesNotThrow(() => window.Game.draw());
  } finally {
    dom.window.close();
  }
});

test('Crash-Overlay BUG-BOARD übergibt Fehlermeldung, Location und Stack ungekürzt', () => {
  const dom = new JSDOM(SEITE.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  try {
    const {window, document} = dom.window ? {window: dom.window, document: dom.window.document} : {window: dom.window, document: dom.window.document};
    window.eval(BUNDLE);

    let capturedTrigger = null;
    let capturedError = null;
    window.UI.openQuickBugReport = (trigger, errorMsg) => {
      capturedTrigger = trigger;
      capturedError = errorMsg;
    };

    window.onerror(
      "ReferenceError: Can't find variable: px",
      'https://0815games.github.io/PipBoy3000/app.js',
      4201,
      12,
      {stack: "drawTile@https://0815games.github.io/PipBoy3000/app.js:4201:12\ndraw@https://0815games.github.io/PipBoy3000/app.js:3950:9"},
    );

    const bugBtn = Array.from(document.querySelectorAll('#crash-overlay button'))
      .find(b => b.textContent.includes('BUG-BOARD'));
    assert.ok(bugBtn, 'BUG-BOARD Button im Crash-Overlay fehlt');
    bugBtn.click();

    assert.equal(capturedTrigger, 'crash');
    assert.ok(capturedError, 'Crash-Fehlertext darf nicht leer sein');
    assert.match(capturedError, /ReferenceError: Can't find variable: px/);
    assert.match(capturedError, /LOCATION: https:\/\/0815games\.github\.io\/PipBoy3000\/app\.js : 4201:12/);
    assert.match(capturedError, /drawTile@/);

    const diag = window.UI.collectBugDiagnostics('crash', capturedError);
    assert.match(diag.error, /ReferenceError: Can't find variable: px/);
    assert.match(diag.error, /LOCATION:/);
    assert.match(diag.error, /drawTile@/);
  } finally {
    dom.window.close();
  }
});
