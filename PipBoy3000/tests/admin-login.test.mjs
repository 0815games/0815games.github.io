import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

const uid = 'y7leFkzBmqN05Dj5M2f49fP3v0a2';
const source = readFileSync(new URL('../src/admin.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../shell/admin.html', import.meta.url), 'utf8');

function setup() {
  const dom = new JSDOM(html, {runScripts:'outside-only', url:'https://example.test/PipBoy3000/admin.html'});
  const w = dom.window;
  let authCallback;
  const refs = [];
  const auth = {onAuthStateChanged(fn) { authCallback = fn; }, signInWithEmailAndPassword: async () => {}};
  w.Game = {items:{}}; w.GameData = {items:{}, perks:[]};
  w.Network = {init() {}, auth, db: {ref(path) {
    const r = {path, offCalled:false, on(_event, ok, fail) {this.ok=ok; this.fail=fail;}, off(){this.offCalled=true;}};
    refs.push(r); return r;
  }}, fehlerText: () => 'Anmeldung fehlgeschlagen.'};
  w.eval(source);
  return {w, dom, admin:w.Admin, refs, auth, user: u => authCallback(u)};
}

test('nur die freigegebene Firebase-UID öffnet den Admin-Datenzugang', () => {
  const {w,dom,refs,user} = setup();
  user(null); user({uid:'fremd', email:'admin@pipboy-system.com'});
  assert.equal(refs.length, 0);
  assert.match(w.document.getElementById('gate-msg').textContent, /keinen Admin-Zugriff/);
  user({uid});
  assert.deepEqual(refs.map(r => r.path), ['saves','bug_reports','leaderboard']);
  refs[0].ok({val: () => ({})});
  assert.equal(w.document.getElementById('app-ui').classList.contains('hidden'), false);
  user(null);
  assert.ok(refs.every(r => r.offCalled));
  assert.equal(w.document.getElementById('app-ui').classList.contains('hidden'), true);
  dom.window.close();
});

test('Datenbankablehnung schließt das Panel und veraltete Listener bleiben wirkungslos', () => {
  const {w,dom,refs,user} = setup();
  user({uid});
  refs[0].fail(new Error('permission denied'));
  refs[0].ok({val: () => ({})});
  assert.equal(w.document.getElementById('app-ui').classList.contains('hidden'), true);
  assert.match(w.document.getElementById('gate-msg').textContent, /Firebase-Regeln/);
  dom.window.close();
});

test('Anmeldung nutzt Eingaben statt gespeicherter Zugangsdaten und leert Passwortfeld', async () => {
  const {w,dom,admin,auth} = setup();
  let args;
  auth.signInWithEmailAndPassword = async (...a) => {args = a;};
  w.document.getElementById('gate-email').value = 'person@example.invalid';
  w.document.getElementById('gate-pass').value = 'test-password';
  await admin.unlock();
  assert.deepEqual(args, ['person@example.invalid', 'test-password']);
  assert.equal(w.document.getElementById('gate-pass').value, '');
  dom.window.close();
});

test('eigener Spielstand wird nicht im Admin-Editor geöffnet', () => {
  const {dom,admin} = setup();
  admin.showToast = () => {};
  admin.selectUser(`saves/${uid}/0`);
  assert.equal(admin.currentPath, null);
  dom.window.close();
});

test('Spielerdaten und Fehlerberichte werden nicht als HTML interpretiert', () => {
  const {w,dom,admin} = setup();
  const attack = `<img src=x onerror="window.hacked=1">'`;
  admin.dbData = {other:{0:{playerName:attack, _userEmail:attack, lvl:attack, sector:{x:attack,y:1}}}};
  admin.renderUserList();
  assert.equal(w.document.getElementById('user-list').querySelector('img'), null);
  admin.bugData = {'report':{error:attack, playerName:attack, description:attack, userAgent:attack}};
  admin.renderBugs();
  assert.equal(w.document.getElementById('bug-list').querySelector('img'), null);
  assert.match(w.document.querySelector('[data-action="copy"]').getAttribute('data-bug'), /onerror/);
  const lb = w.document.createElement('div'); lb.id='lb-list'; w.document.body.appendChild(lb);
  admin.lbData = {"'attack":{name:attack, lvl:attack, xp:attack}};
  admin.renderLeaderboard();
  assert.equal(lb.querySelector('img'), null);
  assert.equal(lb.querySelector('[data-action="kill"]').hasAttribute('onclick'), false);
  dom.window.close();
});

test('Regeln verweisen auf UID statt alte Admin-E-Mail', () => {
  const rules = JSON.parse(readFileSync(new URL('../firebase/database.rules.json', import.meta.url), 'utf8')).rules;
  assert.match(rules.saves['.read'], new RegExp(uid));
  assert.match(rules.saves.$uid.$slot['.write'], new RegExp(uid));
  assert.match(rules.bug_reports['.read'], new RegExp(uid));
  assert.doesNotMatch(JSON.stringify(rules), /admin@pipboy-system\.com/);
});

test('Admin-Schreibpfade aktualisieren Spielstand, Inventar, Stats, Teleporter und Bestenliste korrekt', () => {
  const dom = new JSDOM(html, {runScripts:'outside-only', url:'https://example.test/PipBoy3000/admin.html'});
  const w = dom.window;
  const writes = [];
  const auth = {onAuthStateChanged() {}, signInWithEmailAndPassword: async () => {}};
  w.Game = {items:{}};
  w.GameData = {
    items:{ stimpack: {id:'stimpack', name:'Stimpack', type:'consumable'} },
    perks:[{id:'toughness', name:'Zähigkeit', max:3}]
  };
  w.Network = {
    init() {},
    auth,
    db: {
      ref(path) {
        return {
          path,
          on() {},
          off() {},
          set(val) { writes.push({op:'set', path, val}); },
          update(val) { writes.push({op:'update', path, val}); },
          remove() { writes.push({op:'remove', path}); }
        };
      }
    },
    fehlerText: () => 'Fehler'
  };
  w.eval(source);
  const admin = w.Admin;
  admin.showToast = () => {};
  admin.confirm = (_title, _text, cb) => cb();

  admin.dbData = {
    otherUid: {
      0: {
        playerName: 'MAX',
        lvl: 5, xp: 420, hp: 50, maxHp: 100, rads: 20, caps: 150,
        sector: {x: 2, y: 3},
        stats: {STR: 4, PER: 5, END: 4, CHA: 3, INT: 6, AGI: 5, LUC: 3},
        perks: {toughness: 1},
        inventory: [{id:'stimpack', count: 2}],
        equip: {weapon: {id:'pistol_10mm', name:'10mm Pistole'}}
      }
    }
  };
  admin.selectUser('saves/otherUid/0', true);
  assert.equal(admin.currentPath, 'saves/otherUid/0');

  admin.saveVal('caps', '250');
  admin.modVal('caps', 50);
  admin.saveStat('STR', 9);
  admin.savePerk('toughness', 2);
  admin.invAddDirect('stimpack', 3);
  admin.invUpdate(0, 8);
  admin.action('heal');
  admin.action('force-camp');
  w.document.getElementById('tele-x').value = '7';
  w.document.getElementById('tele-y').value = '8';
  admin.teleport();
  admin.forceUnequip('weapon');
  admin.lbAction('MAX', 'kill');
  admin.lbAction('MAX', 'revive');

  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/caps' && e.val === 250));
  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/stats/STR' && e.val === 9));
  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/perks/toughness' && e.val === 2));
  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/inventory' && e.val[0].count === 5));
  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/inventory/0/count' && e.val === 8));
  assert.ok(writes.some(e => e.op === 'update' && e.path === 'saves/otherUid/0' && e.val.hp === 100 && e.val.rads === 0));
  assert.ok(writes.some(e => e.op === 'update' && e.path === 'saves/otherUid/0' && e.val.camp?.sector?.x === 2));
  assert.ok(writes.some(e => e.op === 'set' && e.path === 'saves/otherUid/0/sector' && e.val.x === 7 && e.val.y === 8));
  assert.ok(writes.some(e => e.op === 'remove' && e.path === 'saves/otherUid/0/equip/weapon'));
  assert.ok(writes.some(e => e.op === 'update' && e.path === 'leaderboard/MAX' && e.val.status === 'dead'));
  assert.ok(writes.some(e => e.op === 'update' && e.path === 'leaderboard/MAX' && e.val.status === 'alive'));

  dom.window.close();
});
