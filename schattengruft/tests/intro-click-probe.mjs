// Nachverifikation: lädt das REAL character-ui.js gegen einen funktionalen DOM-Stub
// und prüft, ob ein Klick auf #intro-screen die Intro-Maske aufbricht (Login sichtbar).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

function makeStub() {
  const registry = new Map();
  const elements = new Set();

  function makeEl(tag) {
    const el = {
      tagName: (tag || 'div').toUpperCase(),
      id: '',
      style: { setProperty(k, v) { this[k] = v; } },
      classList: { _s: new Set(),
        add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
        contains(c) { return this._s.has(c); }, toggle(c) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); } },
      dataset: {},
      _listeners: {},
      children: [],
      setAttribute(k, v) { this[k] = v; },
      getAttribute(k) { return this[k]; },
      hasAttribute(k) { return k in this; },
      appendChild(n) { return n; },
      append(n) { return n; },
      prepend(n) { return n; },
      insertBefore(n) { return n; },
      removeChild(n) { return n; },
      addEventListener(t, fn) { (this._listeners[t] ||= []).push(fn); },
      removeEventListener() {},
      focus() {},
      getBoundingClientRect() { return { width: 390, height: 844, top: 0, left: 0 }; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      closest() { return null; },
      getContext() { return null; },
      textContent: '', innerHTML: '', value: '',
    };
    elements.add(el);
    return el;
  }

  const intro = makeEl('div'); intro.id = 'intro-screen';
  const login = makeEl('div'); login.id = 'login-screen'; login.classList.add('hidden');
  const slot = makeEl('div'); slot.id = 'slot-screen';
  const grid = makeEl('div'); grid.id = 'slots-grid'; grid.children = [];
  registry.set('#intro-screen', intro);
  registry.set('#login-screen', login);
  registry.set('#slot-screen', slot);
  registry.set('#slots-grid', grid);
  registry.set('slots-grid', grid);
  registry.set('intro-screen', intro);

  const observers = [];
  const win = {
    matchMedia(q) { return { matches: false, addEventListener() {}, addListener() {} }; },
    devicePixelRatio: 1,
    addEventListener(t, fn) { (this._listeners[t] ||= []).push(fn); },
    removeEventListener() {},
    _listeners: {},
    dispatch(t, ev) { (this._listeners[t] || []).forEach(fn => fn(ev)); },
    innerWidth: 390, innerHeight: 844,
    scrollTo() {}, scrollY: 0,
    performance: { now: () => Date.now() },
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    MutationObserver: class {
      constructor(cb) { this.cb = cb; observers.push(this); }
      observe(target, opts) { this.target = target; this.opts = opts; }
      disconnect() {}
      trigger() { if (this.cb) this.cb([], this); }
    },
  };

  const doc = {
    readyState: 'complete',
    _listeners: {},
    addEventListener(t, fn) { (this._listeners[t] ||= []).push(fn); },
    removeEventListener() {},
    dispatch(t, ev) { (this._listeners[t] || []).forEach(fn => fn(ev)); },
    hidden: false,
    getElementById(id) { return registry.get(id) || registry.get('#' + id) || null; },
    createElement(tag) { return makeEl(tag); },
    createTextNode(t) { return { textContent: t }; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    getElementsByTagName() { return []; },
    documentElement: { getAttribute: (k) => (k === 'data-rpg-build' ? '0.10.15' : null), classList: { add() {}, remove() {}, contains() { return false; } } },
    body: makeEl('body'),
    head: makeEl('head'),
    activeElement: null,
  };
  globalThis.window = win;
  globalThis.document = doc;
  globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  globalThis.requestAnimationFrame = (fn) => 0;
  globalThis.setInterval = () => 0;
  globalThis.clearInterval = () => {};
  globalThis.matchMedia = win.matchMedia;
  globalThis.ResizeObserver = win.ResizeObserver;
  globalThis.MutationObserver = win.MutationObserver;
  globalThis.performance = win.performance;
  globalThis.devicePixelRatio = 1;
  return { doc, intro, login, win, observers };
}

test('character-ui.js: Klick auf Intro-Screen bricht die Lade-Maske auf', async () => {
  const env = makeStub();
  await import(pathToFileURL(process.cwd() + '/js/systems/character-ui.js').href + '?probe=' + Date.now());

  // fire() wird im setup als Pointer-Geste gebunden; dispatch pointerup ohne Bewegung
  const ptr = { type: 'pointerup', pointerId: 1, clientX: 5, clientY: 5, detail: 0 };
  env.win.dispatch('pointerup', ptr);

  // Echter Mausklick: detail === 1 (nicht 0!). character-ui muss ihn aufnehmen
  // und die Maske aufbrechen — sonst hängt das Spiel im Ladebildschirm.
  const click = { type: 'click', clientX: 5, clientY: 5, detail: 1, preventDefault() {}, stopPropagation() {}, stopImmediatePropagation() {} };
  env.intro._listeners['click']?.forEach(fn => fn(click));

  await new Promise(r => setTimeout(r, 50));
  assert.equal(env.login.classList.contains('hidden'), false,
    'Login-Screen sollte nach echtem Klick (detail=1) sichtbar sein — Intro lädt nicht weiter');
});

test('character-ui.js: Timer-Pfad (main.js finishIntro) wird nicht rückgängig gemacht', async () => {
  const env = makeStub();
  await import(pathToFileURL(process.cwd() + '/js/systems/character-ui.js').href + '?probeT=' + Date.now());

  // Simuliere main.js' finishIntro(): Flag setzen, dann Maske verstecken.
  env.win.__rpgIntroDone = true;
  env.intro.classList.add('hidden');
  // Den keep()-Observer auf die class-Änderung treffen.
  const keepObs = env.observers.find(o => o.target === env.intro);
  assert.ok(keepObs, 'keep-Observer sollte auf intro-screen registriert sein');
  keepObs.trigger();

  assert.equal(env.intro.classList.contains('hidden'), true,
    'Wenn __rpgIntroDone gesetzt ist, darf keep() die Maske nicht wieder zeigen (Timer-Pfad)');
  assert.equal(env.login.classList.contains('hidden'), true,
    'Login darf vor dem Finish nicht vorzeitig sichtbar sein');
});

test('character-ui.js: keep() schützt das Intro, solange kein Finish erfolgt ist', async () => {
  const env = makeStub();
  await import(pathToFileURL(process.cwd() + '/js/systems/character-ui.js').href + '?probeK=' + Date.now());

  // Ohne Flag und ohne Enter: eine externe Versteckung wird korrigiert.
  env.intro.classList.add('hidden');
  const keepObs = env.observers.find(o => o.target === env.intro);
  keepObs.trigger();
  assert.equal(env.intro.classList.contains('hidden'), false,
    'Solange kein Finish erfolgt ist, muss keep() das Intro wieder sichtbar machen');
});
