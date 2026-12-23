// AFK-Schutz: nach 15 Minuten Stille ein Fenster, kein stiller Logout.
//
// Vorher rief die update()-Schleife nach 300000 ms direkt `logout()`. Der
// Spieler landete im Login, ohne zu wissen warum. Diese Tests halten fest,
// dass jetzt erst gefragt wird - und dass aus dem Fenster heraus weder die
// Uhr weiterlaeuft noch ein zweites Fenster entsteht.

import {test, afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');
const openDoms = [];

afterEach(() => {
  while (openDoms.length) {
    const dom = openDoms.pop();
    try { dom.window.eval('if (typeof AFK !== "undefined" && AFK.stopp) AFK.stopp();'); } catch {}
    try { dom.window.close(); } catch {}
  }
});

// ui_afk.js ist eine Browsermoduldatei ohne Export. Wie bei der Navigation
// laeuft sie im jsdom-Fenster - auf dem Code, der ausgeliefert wird.
function mitAfk({imSpiel = true} = {}) {
  const dom = new JSDOM(`<!DOCTYPE html><html><body>
      <div id="login-screen"${imSpiel ? ' style="display:none"' : ''}></div>
    </body></html>`, {url: 'https://example.test/', runScripts: 'outside-only', pretendToBeVisual: true});
  openDoms.push(dom);
  const w = dom.window;
  w.eval(`var Network = { myId: ${imSpiel ? "'spieler'" : 'null'} };
          var Game = { state: ${imSpiel ? "{ view: 'map', inDialog: false }" : 'null'} };
          var UI = { lastInputTime: Date.now(), log: function(){}, logoutGrund: null,
                     logout: function(m){ this.logoutGrund = m; } };`);
  w.eval(read('src/ui', 'ui_afk.js'));
  return {dom, w, document: w.document};
}

test('nach 15 Minuten kommt ein Fenster, kein Logout', () => {
  const {w, document} = mitAfk();
  w.eval('AFK.start();');
  assert.equal(w.eval('AFK.fensterOffen'), false, 'Das Fenster steht sofort offen');

  // 15 Minuten Stille
  w.eval('UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), true, 'Nach 15 Minuten fehlt das Fenster');
  assert.equal(w.eval('UI.logoutGrund'), null, 'Es wurde ausgeloggt, statt zu fragen');

  const feld = document.getElementById('afk-popup');
  assert.ok(feld, 'kein #afk-popup im DOM');
  assert.equal(feld.hidden, false);
  // Mittig: das CSS setzt position:fixed und zentriert per Flex. Im jsdom
  // rechnet getComputedStyle die Utility-Klassen nicht, die Klasse allein
  // reicht als Nachweis - und der Stil steht in shell/style.css.
  assert.ok(feld.classList.contains('popup-mitte'), 'Das Fenster hat nicht die mittige Form');
  const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
  assert.match(css, /\.popup-mitte\s*\{[^}]*position:\s*fixed/);
  assert.match(css, /\.popup-mitte\s*\{[^}]*align-items:\s*center/);
  assert.match(css, /\.popup-mitte\s*\{[^}]*justify-content:\s*center/);
  // Und es bewegt sich: die Einrast-Animation.
  assert.match(css, /@keyframes popup-einrasten/);
  assert.match(css, /\.popup-feld\s*\{[^}]*animation:\s*popup-einrasten/);
  // Wer Bewegung abbestellt, bekommt sie nicht aufgezwungen.
  assert.match(css, /prefers-reduced-motion[^{]*\{[^}]*popup-feld/);
});

test('der Countdown zaehlt herunter und der Balken schrumpft', () => {
  const {w, document} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  const feld = document.getElementById('afk-popup');
  const zaehler = feld.querySelector('[data-afk-zaehler]');
  const balken = feld.querySelector('[data-afk-balken]');

  const erst = zaehler.textContent;
  assert.match(erst, /^\d:\d\d$/, `Zaehler unerwartet: ${erst}`);
  const breit = parseFloat(balken.style.width);
  assert.ok(breit > 90 && breit <= 100, `Balken startet bei ${breit}%`);

  // 40 Sekunden spaeter. Das Fenster rechnet seit dem Einrasten an einer
  // festen Endzeit - die Uhr des Spielers kann ruhig weiterlaufen, der
  // Zaehler folgt der Endzeit und nicht der Stille.
  w.eval('AFK.fristEnde -= 40000; AFK.pruefen();');
  const spaeter = zaehler.textContent;
  const schmal = parseFloat(balken.style.width);
  assert.notEqual(spaeter, erst, 'Der Zaehler steht still');
  assert.ok(schmal < breit, `Balken schrumpft nicht: ${breit} -> ${schmal}`);
  assert.ok(schmal < 45, `Balken steht nach 40 s noch bei ${schmal}%`);
});

test('ein Klick holt zurueck und schliesst das Fenster', () => {
  const {w, document} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  const feld = document.getElementById('afk-popup');
  assert.equal(feld.hidden, false);

  feld.querySelector('[data-afk-bleiben]').click();
  assert.equal(feld.hidden, true, 'Das Fenster bleibt nach dem Klick offen');
  assert.equal(w.eval('AFK.fensterOffen'), false);
  // Die Uhr steht wieder auf jetzt - sonst waere der naechste Tick sofort
  // wieder ueber der Grenze.
  assert.ok(w.eval('AFK.stille()') < 1000, 'Die AFK-Uhr wurde nicht zurueckgesetzt');
});

test('erst nach der Nachfrist wird ausgeloggt', () => {
  const {w} = mitAfk();
  w.eval('AFK.start();');
  // 15:30 - Fenster steht, noch kein Logout. Die Nachfrist laeuft ab hier.
  w.eval('UI.lastInputTime = Date.now() - (15*60+30)*1000; AFK.pruefen();');
  assert.equal(w.eval('UI.logoutGrund'), null, 'Nach 15:30 wurde schon ausgeloggt');
  assert.equal(w.eval('AFK.fensterOffen'), true);

  // Nach 60 s voller Nachfrist ist abgelaufen -> Logout
  w.eval('AFK.fristEnde -= 61000; AFK.pruefen();');
  assert.equal(w.eval('UI.logoutGrund'), 'AFK: ZEITÜBERSCHREITUNG',
    `Logout-Grund unerwartet: ${w.eval('UI.logoutGrund')}`);
  // Und das Fenster ist danach zu - ein Logout mit offenem Popup waere Unsinn.
  assert.equal(w.eval('AFK.fensterOffen'), false);
});

test('nach langer Hintergrundpause erscheint erst das Fenster mit 60s Frist statt sofortigem Logout', () => {
  const {w} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 25*60*1000; AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), true, 'Popup muss zuerst erscheinen');
  assert.equal(w.eval('UI.logoutGrund'), null, 'Kein sofortiger Logout nach Tab-Pause');
});

test('das Fenster laeuft auch ab, wenn die Nachfrist in einem Zug vergeht', () => {
  // Ein schlafender Tab haelt Timer an. Die Pruefung kommt dann erst nach
  // Minuten wieder - sie muss trotzdem sofort abmelden, statt noch eine
  // volle Minute herunterzuzaehlen.
  const {w} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), true);
  w.eval('AFK.fristEnde = Date.now() - 1; AFK.pruefen();');
  assert.equal(w.eval('UI.logoutGrund'), 'AFK: ZEITÜBERSCHREITUNG');
});

test('auf dem Login-Bildschirm schweigt der Schutz', () => {
  const {w} = mitAfk({imSpiel: false});
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 20*60*1000; AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), false, 'Fenster auf dem Login-Bildschirm');
  assert.equal(w.eval('UI.logoutGrund'), null, 'Logout auf dem Login-Bildschirm');
});

test('wer den Bildschirm anfasst, ist da - das Fenster geht zu', () => {
  // Im Fenster ist der Hintergrund gesperrt. Wer daneben tippt, setzt ueber
  // ui_input.js die AFK-Uhr zurueck, trifft aber nicht den Knopf. Ohne diese
  // Regel bliebe das Fenster stehen und wuerde ihn trotzdem abmelden.
  const {w, document} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), true);
  // Ein Tipp irgendwo auf den Bildschirm
  w.eval('UI.lastInputTime = Date.now(); AFK.pruefen();');
  assert.equal(w.eval('AFK.fensterOffen'), false, 'Das Fenster bleibt trotz Eingabe offen');
  assert.equal(w.eval('UI.logoutGrund'), null, 'Es wurde trotz Eingabe abgemeldet');
  assert.equal(document.body.classList.contains('fenster-offen'), false,
    'Der Hintergrund bleibt gesperrt');
});

test('bei offenem Fenster reagiert das Spiel nicht auf Tastendruecke', () => {
  // Der Hintergrund ist per CSS gesperrt - das gilt nur fuer Zeiger, nicht
  // fuer die Tastatur. Ohne die Sperre bewegt Escape oder eine Pfeiltaste das
  // Spiel dahinter, waehrend das Fenster noch steht.
  const quelle = readFileSync(join(ROOT, 'src/ui/ui_input.js'), 'utf8');
  const stelle = quelle.indexOf('handleKeyDown: function(e)');
  assert.ok(stelle > 0, 'handleKeyDown fehlt');
  const rumpf = quelle.slice(stelle, stelle + 1200);
  assert.match(rumpf, /classList\.contains\('fenster-offen'\)/,
    'Die Tastatur wird bei offenem Fenster nicht gesperrt');
  // Escape muss weiter durch, solange das Menue offen ist - sonst sperrt man
  // sich aus.
  assert.match(rumpf, /e\.key !== 'Escape'/, 'Escape darf nicht mitgesperrt werden');
});

test('solange das Fenster steht, ist der Hintergrund gesperrt', () => {
  // "Modal" im HTML heisst auch: der Hintergrund ist nicht bedienbar. Vorher
  // war er nur abgedunkelt - ein Klick auf die Karte bewegte den Spieler unter
  // dem Fenster weg, und ein Screenreader las weiter.
  const {w, document} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  assert.equal(document.body.classList.contains('fenster-offen'), true,
    'Der Hintergrund ist nicht gesperrt');
  const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
  assert.match(css, /body\.fenster-offen\s+#game-screen\s*\{[^}]*pointer-events:\s*none/);
  // Klick holt zurueck - und gibt den Hintergrund wieder frei.
  document.querySelector('[data-afk-bleiben]').click();
  assert.equal(document.body.classList.contains('fenster-offen'), false,
    'Der Hintergrund bleibt nach dem Schliessen gesperrt');
});

test('das Fenster entsperrt nicht, wenn das Update-Fenster noch offen ist', () => {
  const {w, document} = mitAfk();
  // Ein offenes Update-Fenster im DOM
  const upd = document.createElement('div');
  upd.id = 'update-banner';
  upd.hidden = false;
  document.body.appendChild(upd);
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000; AFK.pruefen();');
  assert.equal(document.body.classList.contains('fenster-offen'), true);
  document.querySelector('[data-afk-bleiben]').click();
  assert.equal(document.body.classList.contains('fenster-offen'), true,
    'Das AFK-Fenster hat den Hintergrund freigegeben, obwohl das Update-Fenster noch steht');
});

test('das Fenster entsteht nur einmal', () => {
  const {w, document} = mitAfk();
  w.eval('AFK.start(); UI.lastInputTime = Date.now() - 15*60*1000;');
  for (let i = 0; i < 20; i++) w.eval('AFK.pruefen();');
  assert.equal(document.querySelectorAll('#afk-popup').length, 1,
    'Bei jedem Tick entsteht ein neues Fenster - dann flackert und springt der Fokus');
});

test('die alte stille Abmeldung ist aus der Update-Schleife raus', () => {
  // Der eigentliche Fehler: in ui_render_core.update() stand ein Aufruf von
  // logout() nach 300000 ms. Ein Popup davor nuetzt nichts, wenn der alte
  // Abbruch daneben stehen bleibt.
  const quelle = read('src/ui', 'ui_render_core.js');
  assert.match(quelle, /AFK\.pruefen\(\)/, 'update() ruft den AFK-Schutz nicht');
  const abAfk = quelle.slice(quelle.indexOf('AFK.pruefen'));
  const naechsteSektion = abAfk.indexOf('// ---');
  const block = naechsteSektion > 0 ? abAfk.slice(0, naechsteSektion) : abAfk.slice(0, 600);
  assert.doesNotMatch(block, /this\.logout\(/, 'In update() steht noch ein direkter Logout');

  // Dasselbe in ui_core.js: dort stand die zweite Fassung.
  const core = read('src/ui', 'ui_core.js');
  assert.doesNotMatch(core, /Date\.now\(\) - this\.lastInputTime > 300000/,
    'Die alte AFK-Pruefung in ui_core.js steht noch');
});
