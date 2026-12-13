// Tests für den Quick-Bug-Report (1s EXP-Leiste, Strg+Shift+B, Fehler-Toast-Button,
// Live-Screenshot vor dem Öffnen, Redaction & Consent-geschützter Notion-Upload).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const HUELLE = readFileSync(join(ROOT, 'index.html'), 'utf8');

const VALID_PNG_DATA_URL =
  'data:image/png;base64,' +
  Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    Buffer.from('0000000d49484452000000010000000108060000001f15c489', 'hex'),
  ]).toString('base64');

function createHarness() {
  const dom = new JSDOM(HUELLE.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.HTMLCanvasElement.prototype.getContext = () => ({
        fillStyle: '#000',
        strokeStyle: '#0f0',
        font: '14px VT323, monospace',
        lineWidth: 1,
        scale() {},
        save() {},
        restore() {},
        beginPath() {},
        arc() {},
        fill() {},
        stroke() {},
        moveTo() {},
        lineTo() {},
        clearRect() {},
        fillRect() {},
        strokeRect() {},
        fillText() {},
        drawImage() {},
        measureText: () => ({width: 10}),
        createRadialGradient: () => ({addColorStop() {}}),
        createLinearGradient: () => ({addColorStop() {}}),
      });
      window.HTMLCanvasElement.prototype.toDataURL = () => VALID_PNG_DATA_URL;
      window.fetch = async () => ({ok: true, status: 201, text: async () => '{"ok":true}'});
    },
  });

  const {window} = dom;
  window.eval(BUNDLE);
  window.UI.init();
  window.Game.state = {
    view: 'friends',
    sector: {x: 2, y: -1},
    playerName: 'TesterOne',
    lvl: 4,
    caps: 120,
    hp: 90,
    maxHp: 100,
    inDialog: false,
  };
  const gs = window.document.getElementById('game-screen');
  if (gs) gs.classList.remove('hidden', 'opacity-0');
  return {dom, window, document: window.document};
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

test('1s EXP-Leiste gedrückt halten öffnet Quick-Bug-Report erst nach voller Sekunde', async () => {
  const {dom, window, document} = createHarness();
  try {
    const xpBar = document.querySelector('#game-header .hud-xp');
    assert.ok(xpBar, '#game-header .hud-xp fehlt');

    // Kurzes Halten (350ms) und Loslassen darf das Modal nicht öffnen
    xpBar.dispatchEvent(new window.MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 40, clientY: 8}));
    await pause(350);
    xpBar.dispatchEvent(new window.MouseEvent('mouseup', {button: 0, bubbles: true}));
    await pause(750);
    assert.equal(document.getElementById('bug-report-overlay'), null, 'Kurzes Tippen/Halten darf Bug-Report nicht öffnen');

    // Volles 1000ms-Halten öffnet Quick-Bug-Report mit Screenshot-Vorschau
    xpBar.dispatchEvent(new window.MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 40, clientY: 8}));
    await pause(1150);
    const overlay = document.getElementById('bug-report-overlay');
    assert.ok(overlay, 'Nach 1s Halten muss #bug-report-overlay öffnen');
    assert.ok(document.getElementById('main-content').contains(overlay), 'Overlay liegt unter #main-content');
    const preview = document.getElementById('bug-screenshot-img');
    assert.ok(preview && !preview.classList.contains('hidden'), 'Live-Screenshot-Vorschau muss sichtbar sein');
    assert.match(preview.src, /^data:image\/png;base64,/);
    assert.equal(xpBar.classList.contains('hud-xp-holding'), false, 'Hold-Highlight muss vor Screenshot zurückgesetzt sein');

    window.UI.schliesseBugModal();
    assert.equal(document.getElementById('bug-report-overlay'), null);
    assert.equal(window.Game.state.inDialog, false);
  } finally {
    dom.window.close();
  }
});

test('Strg+Shift+B öffnet Quick-Bug-Report und Screenshot wird vor dem Modal aufgenommen', async () => {
  const {dom, window, document} = createHarness();
  try {
    let modalOpenDuringCapture = null;
    const origCapture = window.UI.captureBugScreenshot.bind(window.UI);
    window.UI.captureBugScreenshot = async opts => {
      modalOpenDuringCapture = Boolean(document.getElementById('bug-report-overlay'));
      return origCapture(opts);
    };

    window.dispatchEvent(new window.KeyboardEvent('keydown', {
      key: 'B',
      code: 'KeyB',
      ctrlKey: true,
      shiftKey: true,
      bubbles: true,
    }));
    await pause(50);

    assert.equal(modalOpenDuringCapture, false, 'Screenshot muss VOR dem Öffnen von #bug-report-overlay erstellt werden');
    assert.ok(document.getElementById('bug-report-overlay'), 'Strg+Shift+B muss #bug-report-overlay öffnen');
  } finally {
    dom.window.close();
  }
});

test('Roter Fehler-Toast bietet direkten Melde-Button (und respektiert noBugButton)', async () => {
  const {dom, window, document} = createHarness();
  try {
    window.UI.log('Truppverbindung fehlgeschlagen', 'text-red-500 font-bold');
    await pause(30);
    const toastBtn = document.querySelector('[data-bug-toast-btn="1"]');
    assert.ok(toastBtn, 'Roter Fehler-Toast braucht direkten Bug-Melde-Button');
    toastBtn.click();
    await pause(50);

    const overlay = document.getElementById('bug-report-overlay');
    assert.ok(overlay, 'Klick auf Toast-Button muss Bug-Modal öffnen');
    assert.match(document.getElementById('bug-desc').value, /Truppverbindung fehlgeschlagen/);
    window.UI.schliesseBugModal();

    // Toast mit noBugButton: true darf keinen zweiten Melde-Button zeigen
    window.UI.isToastShowing = false;
    window.UI.toastQueue = [];
    window.UI.log('Kein Meldeknopf', 'text-red-500', {noBugButton: true});
    await pause(30);
    assert.equal(document.querySelector('[data-bug-toast-btn="1"]'), null);
  } finally {
    dom.window.close();
  }
});

test('Upload verlangt explizite Checkbox-Bestätigung, schwärzt Geheimnisse und sendet an Notion-API + Firebase-Fallback', async () => {
  const {dom, window, document} = createHarness();
  try {
    const fetchCalls = [];
    let firebaseReport = null;
    window.PIPBOY_BUG_REPORT_URL = 'https://0815games-bug-api.vercel.app/api/bug-report';
    window.fetch = async (url, init) => {
      if (String(url).includes('/api/bug-report')) fetchCalls.push({url, init});
      return {ok: true, status: 201, text: async () => '{"ok":true,"pageId":"p1"}'};
    };
    window.Network.sendBugReport = async r => {
      firebaseReport = r;
      return true;
    };

    window.logBuffer.push('[12:00] Login mit spieler@example.com password=geheim');
    window.letzteAktion = 'Klick für spieler@example.com';

    await window.UI.openQuickBugReport('xp-hold');
    const sendBtn = document.getElementById('btn-bug-send');
    const consent = document.getElementById('bug-consent-check');
    const desc = document.getElementById('bug-desc');
    desc.value = 'Menü hängt bei spieler@example.com mit Bearer supersecret123';

    // Ohne Häkchen darf nichts gesendet werden
    sendBtn.click();
    await pause(30);
    assert.equal(fetchCalls.length, 0, 'Ohne Checkbox-Bestätigung darf kein Upload starten');
    assert.ok(document.getElementById('bug-report-overlay'), 'Modal bleibt offen mit Hinweis');
    assert.match(document.getElementById('bug-submit-status').textContent, /Einverständnis/);

    // Mit Häkchen wird gesendet
    consent.checked = true;
    sendBtn.click();
    await pause(60);

    assert.equal(fetchCalls.length, 1);
    assert.equal(fetchCalls[0].url, 'https://0815games-bug-api.vercel.app/api/bug-report');
    const body = JSON.parse(fetchCalls[0].init.body);
    assert.equal(body.consent, true);
    assert.equal(body.trigger, 'xp-hold');
    assert.ok(body.screenshotDataUrl.startsWith('data:image/png;base64,'));
    assert.ok(!body.description.includes('spieler@example.com'));
    assert.ok(!body.description.includes('supersecret123'));
    assert.ok(!JSON.stringify(body.diagnostics).includes('spieler@example.com'));
    assert.ok(!JSON.stringify(body.diagnostics).includes('geheim'));

    // Firebase-Fallback erhält Metadaten, aber kein großes Base64-Bild
    assert.ok(firebaseReport, 'Firebase-Fallback wurde nicht aufgerufen');
    assert.equal(firebaseReport.hasScreenshot, true);
    assert.equal(firebaseReport.screenshotDataUrl, undefined);
    assert.equal(document.getElementById('bug-report-overlay'), null, 'Modal schließt nach Versand');
  } finally {
    dom.window.close();
  }
});

test('Bug-Report-Modal über geöffnetem PipDialog bleibt überlagert, bestätigbar und per Escape schließbar', async () => {
  const {dom, window, document} = createHarness();
  try {
    const pipDialogScript = readFileSync(join(ROOT, 'shell/pip-dialog.js'), 'utf8');
    window.eval(pipDialogScript);

    let dialogResolved = false;
    const dialogPromise = window.PipDialog.info({
      titel: 'KOOP-BEITRITT FEHLGESCHLAGEN',
      text: 'Heimatstand weicht vom Cloud-Save ab.',
    }).then(() => { dialogResolved = true; });
    await pause(20);

    const dialogLayer = document.querySelector('.pip-system-dialog-layer');
    assert.ok(dialogLayer, 'PipDialog muss offen sein');

    // Shift+Strg+B über offenem PipDialog drücken
    window.dispatchEvent(new window.KeyboardEvent('keydown', {
      key: 'B',
      code: 'KeyB',
      ctrlKey: true,
      shiftKey: true,
      bubbles: true,
    }));
    await pause(50);

    const bugOverlay = document.getElementById('bug-report-overlay');
    assert.ok(bugOverlay, 'Bug-Modal muss auch bei offenem PipDialog öffnen');
    assert.equal(bugOverlay.parentElement, document.body, 'Bei offenem PipDialog muss Bug-Modal am document.body hängen');
    assert.equal(bugOverlay.style.position, 'fixed');
    assert.ok(Number(bugOverlay.style.zIndex) > 2147483640, 'Bug-Modal muss über .pip-system-dialog-layer liegen');
    assert.equal(dialogLayer.style.pointerEvents, 'none', 'Hintergrund-PipDialog darf während Bug-Modal keine Klicks abfangen');
    assert.equal(dialogLayer.getAttribute('aria-hidden'), 'true');
    assert.equal(dialogResolved, false, 'PipDialog darf sich beim Öffnen nicht schließen');

    // Tab darf nicht von PipDialog abgefangen werden
    const tabEvent = new window.KeyboardEvent('keydown', {key: 'Tab', bubbles: true, cancelable: true});
    document.dispatchEvent(tabEvent);
    assert.equal(tabEvent.defaultPrevented, false, 'PipDialog darf Tab bei offenem Bug-Modal nicht abfangen');

    // Escape aus dem Textarea schließt NUR das Bug-Modal, nicht den PipDialog darunter
    const desc = document.getElementById('bug-desc');
    desc.dispatchEvent(new window.KeyboardEvent('keydown', {key: 'Escape', bubbles: true, cancelable: true}));
    await pause(20);
    assert.equal(document.getElementById('bug-report-overlay'), null, 'Escape im Textarea muss Bug-Modal schließen');
    assert.equal(dialogResolved, false, 'PipDialog darunter bleibt nach Schließen des Bug-Modals offen');
    assert.equal(dialogLayer.style.pointerEvents, '', 'PipDialog muss nach Schließen wieder bedienbar sein');
    assert.equal(dialogLayer.getAttribute('aria-hidden'), null);

    // Jetzt normal im PipDialog bestätigen
    dialogLayer.querySelector('button').click();
    await dialogPromise;
    assert.equal(dialogResolved, true);
  } finally {
    dom.window.close();
  }
});

test('EXP-Leiste im Landscape-Modus: Touch-Pointerleave bricht 1s-Hold nicht ab und Screenshot-Fehler blockiert Modal nicht', async () => {
  const css = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
  assert.match(css, /\.hud-xp\s*>\s*\*\s*\{\s*pointer-events:\s*none;/, 'EXP-Leisten-Kinder leiten Pointer-Events direkt an .hud-xp weiter');
  assert.match(css, /@media\s*\(max-height:\s*540px\)[\s\S]*#game-header\s+\.hud-xp\s*\{[^}]*height:\s*20px/, 'Landscape-EXP-Leiste bietet 20px Touch-Zielhöhe');

  const {dom, window, document} = createHarness();
  try {
    // PointerEvent-Polyfill für JSDOM
    window.PointerEvent = class extends window.MouseEvent {
      constructor(type, init = {}) {
        super(type, init);
        this.pointerId = init.pointerId ?? 1;
        this.pointerType = init.pointerType ?? 'touch';
      }
    };
    document.getElementById('bug-report-overlay')?.remove();
    window.UI._bugTriggersInit = false;
    window.UI.initBugReportTriggers();

    const xpBar = document.querySelector('#game-header .hud-xp');
    let capturedId = null;
    xpBar.setPointerCapture = id => { capturedId = id; };
    xpBar.hasPointerCapture = id => capturedId === id;
    xpBar.releasePointerCapture = id => { if (capturedId === id) capturedId = null; };

    // Auch wenn captureBugScreenshot wirft, muss das Bug-Modal öffnen
    window.UI.captureBugScreenshot = async () => { throw new Error('WebKit foreignObject failed'); };

    xpBar.dispatchEvent(new window.PointerEvent('pointerdown', {
      pointerId: 7, pointerType: 'touch', clientX: 60, clientY: 12, bubbles: true,
    }));
    assert.equal(capturedId, 7, 'Pointer-Capture wird beim Tippen auf die EXP-Leiste gesetzt');

    // Finger rutscht minimal aus der schmalen Landscape-Leiste -> pointerleave darf Touch-Hold nicht abbrechen
    xpBar.dispatchEvent(new window.PointerEvent('pointerleave', {
      pointerId: 7, pointerType: 'touch', clientX: 60, clientY: 22, bubbles: true,
    }));
    xpBar.dispatchEvent(new window.PointerEvent('pointermove', {
      pointerId: 7, pointerType: 'touch', clientX: 62, clientY: 24, bubbles: true,
    }));

    await pause(1150);
    const overlay = document.getElementById('bug-report-overlay');
    assert.ok(overlay, 'Nach 1s Halten trotz Touch-Drift öffnet #bug-report-overlay');
  } finally {
    dom.window.close();
  }
});

