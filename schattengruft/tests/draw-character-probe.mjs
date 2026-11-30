// Browser-genauer Probe: lädt das REAL character-ui.js mit echten .class-Buttons
// und einem Canvas-2D-Kontext-Stub. Prüft, ob setup() durchläuft oder im
// Browser-Pfad (preview() -> drawCharacter()) einen Fehler wirft.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { CLASSES } from '../js/core/state.js';

// Canvas-2D-Kontext-Stub: jede Methode ist No-Op, Eigenschaften beliebig setzbar.
function makeCtx() {
  return new Proxy({}, {
    get(_t, prop) {
      if (prop in _t) return _t[prop];
      return () => {}; // jede Methode: No-Op
    },
    set(t, prop, value) { t[prop] = value; return true; },
  });
}

function makeEl(tag) {
  const el = {
    tagName: (tag || 'div').toUpperCase(),
    id: '',
    style: { setProperty() {} },
    dataset: {},
    _listeners: {},
    children: [],
    classList: { _s: new Set(), add(c){this._s.add(c);}, remove(c){this._s.delete(c);}, contains(c){return this._s.has(c);}, toggle(c){this._s.has(c)?this._s.delete(c):this._s.add(c);} },
    setAttribute(k,v){ this[k]=v; }, getAttribute(k){return this[k]??null;}, hasAttribute(k){return k in this;},
    appendChild(n){return n;}, append(n){return n;}, prepend(n){return n;}, insertBefore(n){return n;},
    addEventListener(t,fn){ (this._listeners[t] ||= []).push(fn); }, removeEventListener(){},
    focus(){}, getBoundingClientRect(){return{width:128,height:128,left:0,top:0};},
    querySelector(){return null;}, querySelectorAll(){return [];},
    closest(){return null;}, getContext(){return makeCtx();},
    textContent:'', innerHTML:'', value:'',
  };
  return el;
}

test('character-ui.js setup() läuft mit echten .class-Buttons + Canvas-Stub durch', async () => {
  const registry = new Map();
  const intro = makeEl('div'); intro.id = 'intro-screen';
  const login = makeEl('div'); login.id = 'login-screen'; login.classList.add('hidden');
  const grid = makeEl('div'); grid.id = 'slots-grid'; grid.children = [];

  // Echte .class-Buttons aus index.html (dataset.class + CLASSES-Daten)
  const classButtons = ['warrior','mage','rogue'].map(id => {
    const b = makeEl('button');
    b.dataset.class = id;
    b.classList.add('class');
    if (id === 'warrior') b.classList.add('active');
    return b;
  });

  const doc = {
    readyState: 'complete',
    _listeners: {},
    addEventListener(t,fn){ (this._listeners[t] ||= []).push(fn); },
    removeEventListener(){},
    dispatch(t,ev){ (this._listeners[t] || []).forEach(fn=>fn(ev)); },
    hidden: false,
    getElementById(id){ return registry.get(id) || registry.get('#'+id) || null; },
    createElement(t){ return makeEl(t); },
    createTextNode(){ return {}; },
    querySelector(sel){
      const first = String(sel).trim().split(/\s+/)[0];
      if (first.startsWith('#')) return registry.get(first.slice(1)) ?? null;
      return null;
    },
    querySelectorAll(sel){
      const first = String(sel).trim().split(/\s+/)[0];
      if (first === '.class') return classButtons;
      if (first.startsWith('#')) { const n = registry.get(first.slice(1)); return n ? [n] : []; }
      return [];
    },
    documentElement: { getAttribute:(k)=>k==='data-rpg-build'?'0.10.16':null, classList:{add(){},remove(){},contains(){return false;}} },
    body: makeEl('body'),
    head: makeEl('head'),
    activeElement: null,
  };
  registry.set('intro-screen', intro); registry.set('#intro-screen', intro);
  registry.set('login-screen', login); registry.set('#login-screen', login);
  registry.set('slots-grid', grid); registry.set('#slots-grid', grid);

  const observers = [];
  const win = {
    matchMedia(){ return { matches:false, addEventListener(){} }; },
    devicePixelRatio: 1,
    addEventListener(t,fn){ (this._listeners[t] ||= []).push(fn); }, removeEventListener(){},
    _listeners:{}, dispatch(t,ev){ (this._listeners[t] || []).forEach(fn=>fn(ev)); },
    innerWidth:1280, innerHeight:800, scrollTo(){}, scrollY:0,
    performance:{ now:()=>Date.now() },
    ResizeObserver: class{ observe(){} unobserve(){} disconnect(){} },
    MutationObserver: class{ constructor(cb){this.cb=cb; observers.push(this);} observe(){} disconnect(){} },
  };

  globalThis.window = win;
  globalThis.document = doc;
  globalThis.localStorage = { getItem:()=>null, setItem(){}, removeItem(){} };
  globalThis.requestAnimationFrame = () => 0;
  globalThis.setInterval = () => 0;
  globalThis.clearInterval = () => {};
  globalThis.matchMedia = win.matchMedia;
  globalThis.ResizeObserver = win.ResizeObserver;
  globalThis.MutationObserver = win.MutationObserver;
  globalThis.performance = win.performance;
  globalThis.devicePixelRatio = 1;

  // Real character-ui.js laden — setup() muss durchlaufen (preview()->drawCharacter()).
  let err = null;
  try {
    await import(pathToFileURL(process.cwd() + '/js/systems/character-ui.js').href + '?probeB=' + Date.now());
    for (const fn of doc._listeners.DOMContentLoaded || []) await fn();
  } catch (e) {
    err = e;
  }
  assert.equal(err, null,
    `character-ui.js setup() wirft im Browser-Pfad: ${err?.name}: ${err?.message}\n${err?.stack}`);

  // Klick prüfen: Intro muss aufbrechen.
  const click = { type:'click', clientX:5, clientY:5, detail:1, preventDefault(){}, stopPropagation(){}, stopImmediatePropagation(){} };
  intro._listeners['click']?.forEach(fn => fn(click));
  await new Promise(r => setTimeout(r, 30));
  assert.equal(login.classList.contains('hidden'), false, 'Login sollte nach Klick sichtbar sein');
});
