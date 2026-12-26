// Tutorial: die ersten Schritte und vollständige Systemeinweisung, interaktiv.
//
// Die Tests laufen auf dem ausgelieferten Code (src/ui/ui_tutorial.js) in
// einem jsdom-Fenster. Was sie festhalten:
//
//   1. Ein Schritt mit Handlung gibt NICHT frei, bevor die Handlung getan ist.
//   2. Der Stand liegt im Spielstand - abgebrochen heisst fortsetzen.
//   3. Die Ansicht heisst "inventory" (nicht "inv"), und ein Klick auf die
//      Blase wirft den Spieler nicht aus dem, was er gerade ansieht.
//   4. Alle 14 Schritte erklären sämtliche eingebauten Spielsysteme bis hin zu
//      Loadouts, Notizbuch, 3-Stufen-Weltkarte, V.A.T.S. 2.0, Werkbank-Modding,
//      3 Städten, Dungeons, Apex-Bossen und Koop.

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');

function mitTutorial() {
  const dom = new JSDOM(`<!DOCTYPE html><html><body>
      <div id="main-content"></div>
      <div id="quest-list"></div>
      <button id="btn-menu-toggle"></button>
      <div id="main-nav" class="hidden"></div>
      <button id="btn-inv"></button>
      <button id="btn-char"></button>
      <button id="btn-map"></button>
      <button id="btn-quests"></button>
      <canvas id="game-canvas"></canvas>
    </body></html>`, {url: 'https://example.test/', runScripts: 'outside-only', pretendToBeVisual: true});
  const w = dom.window;
  w.eval(`
    var gespeichert = 0;
    var coopTutGeoeffnet = 0;
    var Game = {
      state: { view: 'map', player: {x: 25, y: 25}, kills: 0, activeQuests: [], completedQuests: [] },
      questDefs: [],
      saveGame: function(){ gespeichert++; }
    };
    var UI = {
      switchView: function(name){ Game.state.view = name; return Promise.resolve(); },
      openCoopTutorial: function(){ coopTutGeoeffnet++; return true; },
      toggleMenu: function(){
        var nav = document.getElementById('main-nav');
        var auf = nav.classList.contains('hidden');
        nav.classList.toggle('hidden', !auf);
        return auf;
      }
    };`);
  w.eval(read('src/ui', 'ui_tutorial.js'));
  w.eval(read('src/ui', 'ui_view_journal.js'));
  w.eval(read('src/wiki', 'wiki_registry.js'));
  w.eval(read('src/wiki', 'wiki_manual.js'));
  w.eval(read('src/wiki', 'wiki_render.js'));
  const feld = () => w.document.getElementById('tutorial-feld');
  return {
    dom, w, document: w.document, feld,
    knopf: () => feld().querySelector('[data-tut-weiter]'),
    warten: () => feld().querySelector('[data-tut-warten]'),
    titel: () => feld().querySelector('[data-tut-titel]').textContent,
    schritt: () => feld().querySelector('[data-tut-schritt]').textContent
  };
}

test('das Tutorial startet beim ersten Schritt und nennt seine Laenge', () => {
  const {w, feld, titel, schritt} = mitTutorial();
  w.eval('Tutorial.start();');
  assert.ok(feld(), 'Das Tutorial-Feld fehlt');
  assert.equal(feld().hidden, false, 'Das Feld ist versteckt');
  assert.equal(schritt(), '1/14');
  assert.match(titel(), /VAULT-TEC/);
  assert.equal(w.eval('Game.state.tutorial'), 'laeuft');
  w.close();
});

test('ein Schritt mit Handlung gibt nicht sofort frei', () => {
  const {w, feld, knopf, warten, titel} = mitTutorial();
  w.eval('Tutorial.start();');
  knopf().click();                       // Schritt 1 -> 2 (Karte, wartet)
  assert.match(titel(), /KARTE/);
  assert.equal(knopf().hidden, true, 'Der Weiter-Knopf steht offen, obwohl nichts getan wurde');
  assert.equal(warten().hidden, false, 'Der Hinweis "WARTE AUF DICH" fehlt');
  w.eval('Game.state.player.x = 26; Tutorial.pruefen();');
  assert.equal(knopf().hidden, false, 'Nach der Bewegung fehlt der Weiter-Knopf');
  w.close();
});

test('ohne Bewegung bleibt der Schritt stehen, auch nach mehreren Pruefungen', () => {
  const {w, knopf} = mitTutorial();
  w.eval('Tutorial.start();');
  knopf().click();
  for (let i = 0; i < 5; i++) w.eval('Tutorial.pruefen();');
  assert.equal(knopf().hidden, true);
  w.close();
});

test('ein Klick pro Tutorialknopf oeffnet Menue, Inventar, Basisausruestung, Aufgaben, Minispiele, Charakter und Weltkarte', async () => {
  const {w, document, knopf, titel, schritt} = mitTutorial();
  const warten = () => new Promise(resolve => setTimeout(resolve, 20));
  w.Tutorial.start();
  knopf().click();
  w.Game.state.player.x = 26;
  w.Tutorial.pruefen();
  knopf().click();
  assert.equal(schritt(), '3/14');
  knopf().click();
  await warten();
  assert.equal(schritt(), '4/14');
  assert.equal(document.getElementById('main-nav').classList.contains('hidden'), false);
  assert.match(titel(), /DEIN ZEUG/);
  knopf().click();
  await warten();
  assert.equal(w.Game.state.view, 'inventory');
  assert.equal(schritt(), '5/14');
  assert.match(titel(), /BASISAUSRÜSTUNG/);
  knopf().click();
  assert.equal(schritt(), '6/14');
  assert.match(document.querySelector('[data-tut-text]').textContent, /ESC/);
  knopf().click();
  await warten();
  assert.equal(w.Game.state.view, 'quests');
  assert.equal(schritt(), '7/14');
  assert.match(titel(), /MINISPIELE/);
  assert.ok(document.getElementById('btn-tut-minigame-trainer'), 'Minispiel-Simulator-Knopf fehlt');
  w.Game.state.minigameTrained = { lockpicking: true };
  w.Tutorial.pruefen();
  knopf().click();
  assert.equal(schritt(), '8/14');
  assert.match(titel(), /CHARAKTER/);
  knopf().click();
  await warten();
  assert.equal(w.Game.state.view, 'char');
  assert.equal(schritt(), '9/14');
  assert.match(titel(), /WELTKARTE/);
  knopf().click();
  await warten();
  assert.equal(w.Game.state.view, 'worldmap');
  assert.equal(schritt(), '10/14');
  assert.match(titel(), /ZELT-LAGER/);
  w.close();
});

test('Steuerungstexte nennen WASD, Pfeile, Touch-Joystick und zufaellige Gegner', () => {
  const {w, document} = mitTutorial();
  w.Tutorial.start();
  w.Tutorial.zeigen(1);
  const bewegung = document.querySelector('[data-tut-text]').textContent;
  assert.match(bewegung, /WASD/);
  assert.match(bewegung, /Pfeiltasten/);
  assert.match(bewegung, /halten.*Richtung ziehen/);
  assert.doesNotMatch(bewegung, /Tippe auf ein Feld/);
  w.Tutorial.zeigen(10);
  const kampf = document.querySelector('[data-tut-text]').textContent;
  assert.match(kampf, /zufällig.*bewegst/);
  assert.match(kampf, /FEUER/);
  w.close();
});

test('Tutorial deckt alle eingebauten Mechaniken ab und verlinkt das Koop-Tutorial direkt', () => {
  const {w, document} = mitTutorial();
  w.Tutorial.start();
  const texte = [];
  for (let i = 0; i < 14; i++) {
    w.Tutorial.zeigen(i);
    texte.push(
      document.querySelector('[data-tut-titel]').textContent + ' ' +
      document.querySelector('[data-tut-text]').textContent
    );
  }
  const alles = texte.join('\n');
  for (const stichwort of [
    /Permadeath/i,
    /Harten Ödland-Modus/i,
    /Quickbar/i,
    /Bug-Report/i,
    /Brunnen und Pfützen/i,
    /Haarklammern/i,
    /NOTIZBUCH/i,
    /Ödland-Wanderern/i,
    /7 CRT-Minispiele/i,
    /Loadouts/i,
    /S\.P\.E\.C\.I\.A\.L\./i,
    /3-Stufen-Aufdeckung/i,
    /Sektor-Events/i,
    /Zelt-Bausatz/i,
    /RAD-Wolken/i,
    /V\.A\.T\.S\./i,
    /Bestiarium-Meisterschaft/i,
    /Rusty Springs.*Oase Neu-Arroyo.*Stahl-Zitadelle/i,
    /Werkbank/i,
    /Legendäre Veredelung/i,
    /Geisterstadt/i,
    /Apex-Weltbosse/i,
    /Phosphor-Farbe/i,
    /Koop-Tutorial/i
  ]) {
    assert.match(alles, stichwort, `Tutorial erklärt Thema nicht: ${stichwort}`);
  }
  w.Tutorial.zeigen(12);
  const koopBtn = document.getElementById('btn-tut-open-coop-tutorial');
  assert.ok(koopBtn, 'Direkt-Button für das Koop-Tutorial in Schritt 13 fehlt');
  koopBtn.click();
  assert.equal(w.eval('coopTutGeoeffnet'), 1);
  w.close();
});

test('fehlgeschlagener Ansichtswechsel bleibt beim Schritt und kann erneut versucht werden', async () => {
  const {w, knopf, schritt} = mitTutorial();
  w.Tutorial.start();
  w.Tutorial.zeigen(3);
  w.UI.switchView = () => Promise.resolve(); // echter switchView faengt Ladefehler ab
  knopf().click();
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(schritt(), '4/14');
  assert.equal(knopf().hidden, false);
  w.UI.switchView = name => { w.Game.state.view = name; return Promise.resolve(); };
  knopf().click();
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(schritt(), '5/14');
  w.close();
});

test('spaeter Ansichtswechsel fuehrt nach Pause oder Charakterwechsel nicht weiter', async () => {
  const {w, knopf} = mitTutorial();
  w.Tutorial.start();
  w.Tutorial.zeigen(3);
  let fertig;
  w.UI.switchView = () => new Promise(resolve => { fertig = resolve; });
  knopf().click();
  await new Promise(resolve => setTimeout(resolve, 10));
  const alterStand = w.Game.state;
  w.Tutorial.pausieren();
  w.Game.state = {view: 'inventory', player:{x:1,y:1}, activeQuests:[], completedQuests:[]};
  fertig();
  await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(alterStand.tutorialSchritt, 3);
  assert.equal(w.Game.state.tutorialSchritt, undefined);
  assert.equal(w.Tutorial.offen, false);
  w.close();
});

test('der Inventar-Schritt fuehrt in die Ansicht "inventory", nicht "inv"', () => {
  // templates/inventory.html - 'inv' gibt es nicht, das waere ein 404 und der
  // Klick taete sichtbar nichts.
  const quelle = read('src/ui', 'ui_tutorial.js');
  assert.match(quelle, /oeffnetArg: 'inventory'/, 'Der Schritt zeigt auf die falsche Ansicht');
  assert.doesNotMatch(quelle, /oeffnetArg: 'inv'/, "Die Ansicht heisst 'inventory'");
});

test('das Tutorial laeuft bis zum Ende durch und merkt sich das', async () => {
  const {w, feld, knopf} = mitTutorial();
  w.eval('Tutorial.start();');
  let schutz = 0;
  while (!feld().hidden && schutz++ < 60) {
    if (w.Tutorial.aktionLaeuft) { await new Promise(resolve => setTimeout(resolve, 10)); continue; }
    if (knopf().hidden) {
      w.eval(`var t = document.querySelector('[data-tut-titel]').textContent;
        if (/KARTE,/.test(t)) Game.state.player.x = 30;
        else if (/MENÜ/.test(t)) UI.toggleMenu();
        else if (/ZEUG/.test(t)) UI.switchView('inventory');
        else if (/BASISAUSRÜSTUNG/.test(t)) Game.state.equip = { weapon: { id: 'pipe_pistol' } };
        else if (/AUFGABEN/.test(t)) UI.switchView('quests');
        else if (/MINISPIELE/.test(t)) Game.state.minigameTrained = { lockpicking: true };
        else if (/CHARAKTER/.test(t)) UI.switchView('char');
        else if (/WELTKARTE/.test(t)) UI.switchView('worldmap');
        else if (/KAMPF/.test(t)) Game.state.view = 'combat';
        Tutorial.pruefen();`);
    } else {
      knopf().click();
    }
  }
  assert.equal(feld().hidden, true, 'Das Feld steht am Ende noch offen');
  assert.equal(w.eval('Game.state.tutorial'), 'fertig');
  w.eval('Tutorial.vielleichtStarten();');
  assert.equal(feld().hidden, true, 'Das Tutorial kommt nach dem Ende wieder');
  w.close();
});

test('Schliessen pausiert die Mission und merkt sich den Fortschritt', () => {
  const {w, feld} = mitTutorial();
  w.eval('Tutorial.start();');
  feld().querySelector('[data-tut-ueberspringen]').click();
  assert.equal(feld().hidden, true);
  assert.equal(w.eval('Game.state.tutorial'), 'pausiert');
  assert.ok(w.eval('gespeichert') > 0, 'Der neue Stand wurde nicht gespeichert');
  w.close();
});

test('mitten im Tutorial abgebrochen: es geht dort weiter, nicht bei Schritt 1', () => {
  const {w, feld, knopf, schritt} = mitTutorial();
  w.eval('Tutorial.start();');
  knopf().click();                       // Schritt 2
  feld().hidden = true;                  // Abbruch (z.B. Neuladen)
  w.eval('Tutorial.vielleichtStarten();');
  assert.equal(feld().hidden, false, 'Es kommt nicht zurueck');
  assert.equal(schritt(), '2/14', 'Es faengt wieder bei Schritt 1 an');
  w.close();
});

test('Basisausruestung und Minispiel-Training warten jeweils auf echte Ausfuehrung', () => {
  const {w, knopf, warten, titel} = mitTutorial();
  w.Game.items = { pipe_pistol: { type: 'weapon' }, boots_worn: { type: 'feet' } };
  w.Game.state.inventory = [{ id: 'pipe_pistol', count: 1 }, { id: 'boots_worn', count: 1 }];
  w.Game.state.equip = { weapon: { id: 'fists' }, body: { id: 'vault_suit' } };
  w.Tutorial.start();
  w.Tutorial.zeigen(4);
  assert.match(titel(), /BASISAUSRÜSTUNG/);
  assert.equal(knopf().hidden, true, 'Basisausruestung darf vor dem Anlegen nicht freischalten');
  assert.equal(warten().hidden, false);
  w.Game.state.equip.weapon = { id: 'pipe_pistol' };
  w.Tutorial.pruefen();
  assert.equal(knopf().hidden, false);

  w.Tutorial.zeigen(6);
  assert.match(titel(), /MINISPIELE/);
  assert.equal(knopf().hidden, true, 'Minispiel-Schritt darf vor dem Ueben nicht freischalten');
  w.Game.state.minigameTrained = { wiring: true };
  w.Tutorial.pruefen();
  assert.equal(knopf().hidden, false);
  w.close();
});

test('Kampf bleibt eine offene Aufgabe bis ein Kampf erlebt wurde', () => {
  const {w, feld, knopf, titel} = mitTutorial();
  w.eval('Tutorial.start(); Tutorial.zeigen(10);');
  assert.match(titel(), /KAMPF/);
  assert.equal(knopf().hidden, true);
  assert.equal(w.Tutorial.weiter(), false);
  assert.equal(w.Game.state.tutorial, 'laeuft');
  w.eval("Game.state.view = 'combat'; Tutorial.pruefen();");
  assert.equal(knopf().hidden, false);
  knopf().click();
  assert.equal(feld().hidden, false);
  assert.match(titel(), /3 STÄDTE/);
  w.close();
});

test('Tutorial erscheint als Mission und pausiert, setzt nach Neustart und Charakterwechsel am gespeicherten Schritt fort', () => {
  const a = mitTutorial();
  a.w.UI.renderQuests();
  assert.match(a.document.getElementById('tutorial-mission').textContent, /0 \/ 14/);
  a.document.querySelector('[data-tutorial-fortsetzen]').click();
  a.knopf().click();
  assert.equal(a.w.Game.state.tutorialSchritt, 1);
  a.feld().querySelector('[data-tut-ueberspringen]').click();
  assert.equal(a.w.Game.state.tutorial, 'pausiert');
  assert.match(a.document.getElementById('tutorial-mission').textContent, /1 \/ 14/);
  const save = JSON.parse(JSON.stringify(a.w.Game.state));
  a.w.close();
  const b = mitTutorial();
  b.w.Game.state = save;
  b.w.UI.renderQuests();
  assert.match(b.document.getElementById('tutorial-mission').textContent, /1 \/ 14/);
  b.document.querySelector('[data-tutorial-fortsetzen]').click();
  assert.equal(b.schritt(), '2/14');
  // Ein anderer Spielstand darf nicht den Index dieses Charakters erben.
  b.w.Tutorial.ausblenden();
  b.w.Game.state = {view:'map', player:{x:2,y:2}, activeQuests:[], completedQuests:[]};
  b.w.UI.starteTutorial();
  assert.equal(b.schritt(), '1/14');
  b.w.close();
});

test('Tutorial-Missionsknopf funktioniert auch neben Hauptmissionen', () => {
  const {w, document} = mitTutorial();
  w.Game.questDefs = [{id:'a', title:'A'}, {id:'b', preReq:'a', title:'B'}];
  w.UI.renderQuests();
  document.querySelector('[data-tutorial-fortsetzen]').click();
  assert.equal(w.Tutorial.offen, true);
  w.close();
});

test('Abschluss der letzten Aufgabe beendet die Mission dauerhaft', () => {
  const {w, document} = mitTutorial();
  w.Tutorial.start();
  w.Tutorial.zeigen(13);
  w.Tutorial.weiter();
  assert.equal(w.Game.state.tutorial, 'fertig');
  w.UI.renderQuests();
  assert.match(document.getElementById('tutorial-mission').textContent, /ABGESCHLOSSEN/);
  assert.equal(document.querySelector('[data-tutorial-fortsetzen]'), null);
  assert.equal(w.UI.tutorialNachWarnung(), false);
  w.close();
});

test('steht der Spieler schon in der Ziel-Ansicht, schliesst sich das Menue trotzdem', () => {
  // Randfall: der Schritt gilt als erfuellt, weil die Ansicht schon stimmt -
  // dann bleibt das Menue sonst ueber der Ansicht stehen, die erklaert wird.
  const {w, document, knopf} = mitTutorial();
  w.eval(`Game.state.view = 'inventory'; UI.toggleMenu(); Tutorial.zeigen(3);`);
  assert.equal(document.getElementById('main-nav').classList.contains('hidden'), false);
  knopf().click();
  assert.equal(document.getElementById('main-nav').classList.contains('hidden'), true,
    'Das Menue steht noch ueber der Ansicht');
  w.close();
});

test('die Sprechblase steht ueber der Karte und laesst Klicks durch', () => {
  const css = read('shell', 'style.css');
  const feld = css.slice(css.indexOf('#tutorial-feld'), css.indexOf('#tutorial-feld') + 1200);
  assert.match(feld, /position:\s*absolute/);
  assert.match(feld, /bottom:\s*1rem/);
  assert.match(feld, /margin:\s*0 auto/);
  const umg = mitTutorial();
  umg.w.Tutorial.start();
  assert.equal(umg.feld().parentElement.id, 'main-content');
  umg.dom.window.close();
  assert.match(feld, /z-index:\s*10040/);
  // Der Zeiger darf keine Klicks abfangen - sonst trifft man das Ziel nicht.
  const zeiger = css.slice(css.indexOf('#tutorial-zeiger'), css.indexOf('#tutorial-zeiger') + 600);
  assert.match(zeiger, /pointer-events:\s*none/);
  // Wer Bewegung abbestellt, bekommt keine Animation.
  assert.match(css, /prefers-reduced-motion[^{]*\{[^}]*#tutorial-feld/);
});

test('ein Klick auf die Blase wirft den Spieler nicht aus der Ansicht', () => {
  // ui_input.js schaltet bei Klicks ausserhalb der Ansicht auf die Karte
  // zurueck. Ohne Ausnahme beendet jeder Klick auf "WEITER" das Inventar,
  // das man gerade ansieht.
  const quelle = read('src/ui', 'ui_input.js');
  assert.match(quelle, /closest\('#[^']*#tutorial-feld/,
    'Die Ausnahme fuer das Tutorial fehlt im Klick-Verteiler');
});

test('das Tutorial startet nach der Permadeath-Warnung, nicht auf einer Uhr', () => {
  // leaveDialog() ist der Moment, in dem der Spieler zum ersten Mal wirklich
  // vor der Karte steht. Ein Timer waere geraten - der Spieler liest die
  // Warnung vielleicht laenger.
  const core = read('src/ui', 'ui_core.js');
  const stelle = core.indexOf('leaveDialog: function');
  const rumpf = core.slice(stelle, stelle + 1600);
  assert.match(rumpf, /tutorialNachWarnung/, 'leaveDialog() gibt das Tutorial nicht frei');
  // Und der Haken existiert wirklich.
  const tut = read('src/ui', 'ui_tutorial.js');
  assert.match(tut, /UI\.tutorialNachWarnung\s*=\s*function/);
  // Ein fertiges Tutorial kommt nicht wieder.
  const {w} = mitTutorial();
  w.eval("Game.state.tutorial = 'fertig';");
  assert.equal(w.eval('UI.tutorialNachWarnung()'), false);
  w.close();
});

test('das Modul ist im Buendel registriert', () => {
  const entries = read('entries.mjs');
  assert.match(entries, /src\/ui\/ui_tutorial\.js/, 'ui_tutorial.js fehlt in entries.mjs');
  assert.match(entries, /src\/ui\/ui_coop_tutorial\.js/, 'ui_coop_tutorial.js fehlt in entries.mjs');
  const entryCombat = read('entry-combat-ui.js');
  assert.match(entryCombat, /ui_tutorial\.js/, 'ui_tutorial.js fehlt in entry-combat-ui.js');
  assert.match(entryCombat, /ui_coop_tutorial\.js/, 'ui_coop_tutorial.js fehlt in entry-combat-ui.js');
  // Tutorial ist im Wiki-Handbuch und als Mission erreichbar.
  const wiki = read('src/wiki', 'wiki_render.js');
  const journal = read('src/ui', 'ui_view_journal.js');
  assert.match(wiki, /id="wiki-tutorial-start"/, 'Der Tutorial-Zugang im Wiki fehlt');
  assert.match(wiki, /id="wiki-coop-tutorial"/, 'Der Koop-Tutorial-Zugang im Wiki fehlt');
  assert.match(journal, /data-tutorial-fortsetzen/, 'Der Tutorial-Zugang in den Aufgaben fehlt');
  assert.match(journal, /data-tutorial-coop/, 'Der Koop-Tutorial-Zugang in den Aufgaben fehlt');
});
