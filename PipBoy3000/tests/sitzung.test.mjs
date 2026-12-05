import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

function setup(initial = null, confirm = () => true, {serverOffset = 0, sessionStore = null} = {}) {
  let session = initial, listener = null, count = 0;
  const writes = [];
  const sessionRef = {
    once: async () => ({val: () => session}),
    transaction: async fn => {
      const next = fn(session);
      if (next === undefined) return {committed: false};
      session = next;
      if (listener) listener({val: () => session});
      return {committed: true};
    },
    on: (_event, cb) => { listener = cb; },
    off: () => { listener = null; }
  };
  const db = {ref(path) {
    if (!path) return {push: () => ({key: 'session-' + ++count})};
    if (path === '.info/serverTimeOffset') return {once: async () => ({val: () => serverOffset})};
    if (path.startsWith('sessions/')) return sessionRef;
    return {set: async value => { writes.push([path, value]); }, once: async () => ({val: () => null}), off() {}};
  }};
  const logouts = [];
  const window = {PipDialog: {confirm: async () => confirm()}};
  const storageMap = sessionStore instanceof Map ? sessionStore : new Map();
  const sessionStorage = {
    getItem: k => storageMap.has(k) ? storageMap.get(k) : null,
    setItem: (k, v) => { storageMap.set(k, String(v)); },
    removeItem: k => { storageMap.delete(k); }
  };
  const context = vm.createContext({window, sessionStorage, console, setTimeout, clearTimeout, setInterval, clearInterval,
    UI: {logout: (...args) => logouts.push(args)}, Game: {saveTimer: null}});
  vm.runInContext(readFileSync(new URL('../src/network.js', import.meta.url), 'utf8'), context);
  const network = window.Network;
  Object.assign(network, {db, active: true, myId: 'u', auth: {currentUser: {uid: 'u', email: 'u@example.com'}}});
  return {network, writes, logouts, context, window, storageMap, changeSession(value) { session = value; listener?.({val: () => session}); }, getSession: () => session};
}

test('aktive Sitzung wird ohne Zustimmung nicht ersetzt', async () => {
  const existing = {id: 'old', lastSeen: Date.now()};
  const t = setup(existing, () => false);
  await assert.rejects(t.network.acquireSession('u'), /abgebrochen/);
  assert.equal(t.getSession(), existing);
});

test('Übernahme markiert Saves und verdrängter Client speichert nicht beim Logout', async () => {
  const t = setup({id: 'old', lastSeen: Date.now()});
  await t.network.acquireSession('u');
  await t.network.saveToSlot(0, {playerName: 'Test'});
  assert.equal(t.writes[0][1]._session, t.network.sessionId);
  t.changeSession({id: 'new', lastSeen: Date.now()});
  assert.equal(t.network.sessionId, null);
  assert.equal(t.logouts.length, 1);
  assert.equal(t.logouts[0][1], true);
  assert.equal(t.network.saveToSlot(0, {}), undefined);
  await t.network.disconnect();
});

test('Logout gibt nur die eigene Sitzung frei', async () => {
  const t = setup();
  await t.network.acquireSession('u');
  await t.network.disconnect();
  assert.equal(t.getSession(), null);
});

test('Löschung erzeugt markierten Tombstone statt ungeschütztem remove', async () => {
  const t = setup();
  await t.network.acquireSession('u');
  await t.network.deleteSlot(2);
  assert.equal(t.writes[0][0], 'saves/u/2');
  assert.equal(t.writes[0][1]._deleted, true);
  assert.equal(t.writes[0][1]._session, t.network.sessionId);
  await t.network.disconnect();
});

test('Sitzungsverlust erhält Dirty-Status, solange Gast-Speicherschutz aktiv ist', async () => {
  const t=setup();await t.network.acquireSession('u');const guard=t.window.CoopSaveGuard;guard.lock();
  t.context.Game.isDirty=true;t.context.Game.saveTimer=setTimeout(()=>{},10000);
  t.changeSession({id:'other',lastSeen:Date.now()});
  assert.equal(t.context.Game.isDirty,true);assert.equal(t.context.Game.saveTimer,null);assert.equal(t.logouts[0][1],true);
  await t.network.disconnect();
});

test('verwaiste Sitzung (>= 5 Min ohne Heartbeat) wird ohne Dialog übernommen', async () => {
  let asked = false;
  const stale = {id: 'stale-old', lastSeen: Date.now() - (5 * 60 * 1000 + 1000)};
  const t = setup(stale, () => { asked = true; return false; });
  await t.network.acquireSession('u');
  assert.equal(asked, false);
  assert.notEqual(t.getSession().id, 'stale-old');
  await t.network.disconnect();
});

test('Reload desselben Tabs (sessionStorage) übernimmt frische eigene Sitzung ohne Dialog', async () => {
  let asked = false;
  const sessionStore = new Map([['pipboy.session.u', 'same-tab-id']]);
  const existing = {id: 'same-tab-id', lastSeen: Date.now()};
  const t = setup(existing, () => { asked = true; return false; }, {sessionStore});
  await t.network.acquireSession('u');
  assert.equal(asked, false);
  assert.equal(t.getSession().id, t.network.sessionId);
  assert.equal(sessionStore.get('pipboy.session.u'), t.network.sessionId);
  await t.network.disconnect();
  assert.equal(sessionStore.has('pipboy.session.u'), false);
});

test('Serverzeit-Offset wird beim Prüfen einer verwaisten Sitzung berücksichtigt', async () => {
  let asked = false;
  // Serverzeit ist 10 Min voraus: lastSeen ist "jetzt" lokal, aber laut Server 10 Min alt -> verwaist.
  const existing = {id: 'offset-old', lastSeen: Date.now()};
  const t = setup(existing, () => { asked = true; return false; }, {serverOffset: 10 * 60 * 1000});
  await t.network.acquireSession('u');
  assert.equal(asked, false);
  assert.notEqual(t.getSession().id, 'offset-old');
  await t.network.disconnect();
});
