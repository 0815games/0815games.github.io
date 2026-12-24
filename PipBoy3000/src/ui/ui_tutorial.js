// Tutorial: die ersten Schritte, interaktiv.
//
// Kein Textkasten zum Durchklicken. Jeder Schritt wartet darauf, dass die
// Handlung wirklich passiert ist - Menue geoeffnet, Inventar angesehen, ein
// Feld betreten. Erst dann gibt es den Weiter-Knopf.
//
// Form: eine Sprechblase, die auf ihr Ziel zeigt - kein Modal. Der Spieler
// soll genau das anklicken koennen, worauf das Tutorial zeigt; ein Fenster
// mit Hintergrundsperre waere das Gegenteil davon.
//
// Stand und aktueller Schritt liegen im Spielstand. Schliessen pausiert;
// Menue und Missionsliste setzen fort, bis alle Schritte erledigt sind.
//
// Was hier NICHT stehen darf und warum:
//   * Ansicht 'inv'  - das Template heisst templates/inventory.html. Mit 'inv'
//     holte switchView() eine 404 und der Klick tat sichtbar nichts.
//   * ein blinder UI.toggleMenu() im Timeout - der Klick-Verteiler in
//     ui_input.js oeffnet das Menue bei einem Klick auf den Menue-Knopf schon
//     selbst. Ein zweiter Aufruf schliesst es im selben Zug wieder.
//   * ein Zeiger ins Leere - ein Rahmen um ein verstecktes Element sieht aus
//     wie ein Fehler. Lieber kein Rahmen.

// Ist ein Element wirklich sichtbar? `hidden` und display:none zaehlen beide.
function sichtbar(id) {
  const el = document.getElementById(id);
  if (!el || el.hidden) return false;
  return el.style.display !== 'none' && !el.classList.contains('hidden');
}

const SCHRITTE = [
  {
    id: 'willkommen',
    titel: 'VAULT-TEC ORIENTIERUNG',
    text: 'Willkommen im Ödland! Hier gilt Permadeath: Fallen deine TP auf 0, ist der Charakter verloren und landet in den Vault Legends (im Harten Ödland-Modus gibt es +25 % XP, aber +35 % Strahlung & -25 % Heilung). In Vault 101 schläfst du jederzeit kostenlos und strahlungsfrei.',
    ziel: null,
    weiter: 'LOS GEHT\'S',
    pruefung: null
  },
  {
    id: 'karte',
    titel: 'KARTE, STEUERUNG & HUD',
    text: (is3D) => is3D
      ? '3D-Steuerung — Desktop: WASD / Pfeiltasten (relativ zur Kamera), Maus ziehen dreht die Kamera, Mausrad oder +/− zoomt, Klick auf ein Feld läuft dorthin. Auf dem Handy (3D) wählst du unter SYSTEM → EINSTELLUNGEN zwischen 3 Touch-Varianten: 1) Linker Stick + Rechte Kamera (Touch-Standard ohne Schrittlimit), 2) Lauf-Knopf / Auto-Lauf + Kamera-Wischen, 3) Tippen zum Hinlaufen + Kamera-Wischen (Zwei Finger zoomen). Deine Taschenlampe hilft nachts & in Dungeons (aufrüstbar an der Werkbank). Oben siehst du Sektor, Uhrzeit & Wetter; unten in der Quickbar Sektorgefahr (☠ LVL), Schnellheilung (+STIM / RAD-AW) & Pip-Boy-Radio. Tippen auf die EXP-Leiste zeigt Rest-XP; 1 Sekunde gedrückt halten (PC: Strg+Shift+B) öffnet den Bug-Report mit Screenshot.'
      : '2D-Steuerung — Desktop: WASD / Pfeiltasten oder Klick auf ein Feld. Auf dem Handy (2D): Finger auf den Spielbereich (oder ins Log) legen, halten und in die gewünschte Richtung ziehen für den Touch-Joystick, oder kurz auf ein Feld tippen zum Hinlaufen (im 3D-Modus stehen dir unter EINSTELLUNGEN 3 Touch-Varianten zur Wahl: Stick + Kamera, Lauf-Knopf + Kamera oder Tipp-Lauf + Kamera). Deine Taschenlampe hilft nachts & in Dungeons (aufrüstbar an der Werkbank). Oben siehst du Sektor, Uhrzeit & Wetter; unten in der Quickbar Sektorgefahr (☠ LVL), Schnellheilung (+STIM / RAD-AW) & Pip-Boy-Radio. Tippen auf die EXP-Leiste zeigt Rest-XP; 1 Sekunde gedrückt halten (PC: Strg+Shift+B) öffnet den Bug-Report mit Screenshot.',
    ziel: '#world3d-canvas, #game-canvas',
    weiter: 'VERSTANDEN',
    // Wirklich bewegt: die Position hat sich seit dem Start geaendert.
    pruefung: () => {
      if (typeof Game === 'undefined' || !Game.state || !Game.state.player) return false;
      const start = Game.state.tutorialStartPlayer;
      if (!start) return true;
      return Math.abs(Game.state.player.x - start.x) + Math.abs(Game.state.player.y - start.y) >= 1;
    }
  },
  {
    id: 'menue',
    titel: 'DAS PIP-BOY-MENÜ',
    text: 'Oben rechts liegt das Menü (☰). Dahinter findest du Inventar, Charakter, Weltkarte, Aufgaben & Notizbuch, Freunde & Koop, Wiki & Handbuch sowie unter SYSTEM Einstellungen, Vault Legends, Patch-Notizen und Bug melden.',
    ziel: '#btn-menu-toggle',
    weiter: 'MENÜ ÖFFNEN',
    oeffnet: 'toggleMenu',
    pruefung: () => sichtbar('main-nav')
  },
  {
    id: 'inventar',
    titel: 'DEIN ZEUG & WASSERSTELLEN',
    text: 'Im Inventar liegen Waffen, Rüstungen, Mods, Stimpacks, Chems, Baupläne, Munition (6 Typen) & Schrott — im Detaildialog siehst du direkte Item-Vergleiche. Im Ödland findest du selten Brunnen und Pfützen: Bewege dich dagegen und bestätige TRINKEN (heilt bis 20 TP, verursacht aber bei jedem Schluck RAD!). Mit ESC schließt du Ansichten.',
    ziel: '#btn-inv',
    weiter: 'INVENTAR ÖFFNEN',
    // 'inventory', nicht 'inv': das Template heisst templates/inventory.html.
    oeffnet: 'switchView',
    oeffnetArg: 'inventory',
    menueZu: true,
    pruefung: () => (typeof Game !== 'undefined' && Game.state && Game.state.view === 'inventory')
  },
  {
    id: 'ausruestung',
    titel: 'BASISAUSRÜSTUNG & SETS',
    text: 'In deinem Rucksack wartet deine Vault-Tec Start-Ausrüstung (mit ▲ markiert): Tippe auf Rohrpistole oder Klappmesser sowie Abgetragene Stiefel und wähle BENUTZEN / AUSRÜSTEN. Haarklammern bleiben als automatischer Dietrich-Ersatz im Rucksack. 7 Ausrüstungs-Slots können zudem Rüstungs-Set-Boni auslösen!',
    ziel: '#inventory-list',
    weiter: 'AUSRÜSTUNG BEREIT',
    pruefung: () => {
      if (typeof Game === 'undefined' || !Game.state) return false;
      const eq = Game.state.equip || {};
      const hatWaffe = Boolean(eq.weapon && eq.weapon.id && eq.weapon.id !== 'fists');
      const hatRuestung = Boolean(eq.feet || eq.head || eq.legs || eq.arms || (eq.body && eq.body.id && eq.body.id !== 'vault_suit'));
      if (hatWaffe || hatRuestung) return true;
      const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
      const items = Game.items || {};
      const ausruestbar = inv.some(e => {
        const def = e && items[e.id];
        return def && ['weapon', 'head', 'body', 'arms', 'legs', 'feet'].includes(def.type) && e.count > 0;
      });
      return !ausruestbar;
    }
  },
  {
    id: 'aufgaben',
    titel: 'AUFGABEN, WANDERER & NOTIZBUCH',
    text: 'Unter 📋 AUFGABEN stehen deine 50 Einstiegs-, Story-, Modding-, Unikat- & Begleiter-Missionen (mit 📌 für Kompass & HUD fixieren). Direkt daneben liegt dein 📓 NOTIZBUCH: Dort landen eigene Notizen sowie einmalige Orts-Hinweise von Ödland-Wanderern, Siedlern & Spähern — samt 🎯 ANPEILEN-Knopf. Zurück am Desktop mit ESC, mobil mit ZURÜCK.',
    ziel: '#btn-quests',
    weiter: 'AUFGABEN ÖFFNEN',
    oeffnet: 'switchView',
    oeffnetArg: 'quests',
    menueZu: true,
    pruefung: () => (typeof Game !== 'undefined' && Game.state && Game.state.view === 'quests')
  },
  {
    id: 'minispiele',
    titel: 'TÜREN, TRESORE & MINISPIELE',
    text: '7 CRT-Minispiele sichern Gebäude & Beute: Supermärkte (S → Schlossknacken mit Haarklammern), Militärbunker (A → Hacking), Funktürme (K → Schaltkreise), Raider-Lager (R → Entschärfung) sowie Tresor-Knacker, Sicherheits-Memory & Glückswürfel. Geknackte Türen bleiben offen. Teste im risikofreien Simulator mindestens 1 Minispiel!',
    ziel: null,
    weiter: 'TRAINING OK — WEITER',
    pruefung: () => Boolean(typeof Game !== 'undefined' && Game.state && Game.state.minigameTrained && Object.keys(Game.state.minigameTrained).length > 0)
  },
  {
    id: 'charakter',
    titel: 'CHARAKTER, S.P.E.C.I.A.L. & LOADOUTS',
    text: 'Im Charakter-Fenster verwaltest du unter STATUS deine 7 Slots, alle Kampf-/Überlebenswerte, 2 speicherbare Ausrüstungs-Loadouts (⚔️ KAMPF & ☢️ ÖDLAND), Begleiter, 12 Ödland-Abzeichen & Chronik. Unter S.P.E.C.I.A.L. (Start-Build wählbar, bis 20 mit Soft-Cap ab 10, Live-Effekte inkl. Boni & Klinik-Respec) sowie PERKS (alle 2 Level 1 Punkt, 17 Spezialtalente in 3 Kategorien) formst du deinen Build.',
    ziel: '#btn-char',
    weiter: 'CHARAKTER ÖFFNEN',
    oeffnet: 'switchView',
    oeffnetArg: 'char',
    menueZu: true,
    pruefung: () => (typeof Game !== 'undefined' && Game.state && Game.state.view === 'char')
  },
  {
    id: 'weltkarte',
    titel: 'WELTKARTE, ORTE & SEKTOR-EVENTS',
    text: 'Die Welt besteht aus 10×10 Sektoren & 7 Biomen mit 3-Stufen-Aufdeckung: Start nur Vault 101 → Sektor erreicht (❓ Signal & Sektor-Level) → Ort gefunden (Name & Symbol). Mit Kartenklick oder ZIEL setzt du deinen Kompass-Wegpunkt; unter ORTE peilst du bekannte Orte sowie zeitlich begrenzte Sektor-Events (Vertibird, Karawanen-Hilferuf, EMP-Anomalie) an.',
    ziel: '#btn-map',
    weiter: 'WELTKARTE ÖFFNEN',
    oeffnet: 'switchView',
    oeffnetArg: 'worldmap',
    menueZu: true,
    pruefung: () => (typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap')
  },
  {
    id: 'lager',
    titel: 'ZELT-LAGER, MONSTER-KÜCHE & RAD-WOLKEN',
    text: 'Im freien Ödland schlägst du über das Zelt-Symbol deinen wiederverwendbaren Zelt-Bausatz (C.A.M.P.) auf: Koche 15 Gerichte in 3 Methoden (🔥 Braten, 🍲 Eintopf, 🧪 Kochen — inkl. Gecko, Cazador, Nachtpirscher, Schlinger & Todeskralle!), schlafe mit RAD-Vorschau und nutze die Lagertruhe (Stufe bis Lvl 10 & Truhe reisen mit!). Achtung: Beim Kochen kann ab und an etwas zu verkohltem Fleisch verschmoren — Lager-Ausbau, INT & Meister-Tüftler senken das Risiko! Achte unterwegs zudem auf [!]-Ereignisfelder & RAD-Wolken.',
    ziel: null,
    weiter: 'VERSTANDEN',
    pruefung: null
  },
  {
    id: 'kampf',
    titel: 'KAMPF, FERNKAMPF & V.A.T.S.',
    text: 'Gegner erscheinen zufällig, wenn du dich im Ödland bewegst (nachts gefährlicher, aber +25 % Beute), oder als rotes M auf Sektor- & Dungeon-Karten. Hast du eine Fernkampfwaffe mit Munition & Sichtlinie ausgerüstet, wirst du in Schussreichweite gefragt, ob du den V.A.T.S.-Kampf auf Kachel-Distanz starten willst (Nahkampf-Gegner müssen dann erst vorrücken!). Im V.A.T.S. wählst du Körperteile direkt am Modell oder über die Chips, drückst FEUER und klappst Zusatzinfos wie Mods, Terrain & Begleiter-Haltung schlank über ⓘ auf. Bei leerem Magazin greift automatisch der Nahkampf; viele Kills stärken deine Bestiarium-Meisterschaft, Legendäre Gegner (★) bieten 3× Beute & Glückswürfel!',
    ziel: '#game-canvas',
    weiter: 'ALLES KLAR',
    // Die Mission bleibt offen, bis ein Kampf erlebt wurde. Pausieren ist
    // jederzeit moeglich, damit niemand im Tutorial festhaengt.
    pruefung: () => (typeof Game !== 'undefined' && Game.state &&
      (Game.state.kills > 0 || Game.state.view === 'combat'))
  },
  {
    id: 'staedte_modding',
    titel: '3 STÄDTE, WERKBANK & ENDGAME',
    text: 'Besuche Rusty Springs (C), Oase Neu-Arroyo (O) & Stahl-Zitadelle (Z) für Läden, Kliniken (Heilung & 🧬 Neural-Respec für S.P.E.C.I.A.L./Perks), Schwarzes Brett (inkl. ⭐ Tages-Herausforderung & Spezial-Bauplänen), Begleiter (Rex, ED-E, Boone) & Stadtruf (Rabatte + Gratis-Karawanen-Schnellreise ab Verbündeter). An der Werkbank nutzt du HERSTELLEN (mit Kategorie-Filtern & Direkt-Upgrade angelegter Ausrüstung), MODDEN (4 Waffen-/3 Rüstungs-Slots, Synergien bis MEISTERWERK 4/4, +0..+5 Upgrades, Legendäre Veredelung ★ & Modding-Tutorial) sowie ZERLEGEN (mit Ertrags-Vorschau). Karawanen (N), 5 Dungeons (bis Ebene 5), Geisterstadt (G) & Apex-Weltbosse (Lvl 8+) warten!',
    ziel: null,
    weiter: 'WEITER',
    pruefung: null
  },
  {
    id: 'wiki_system_koop',
    titel: 'WIKI, EINSTELLUNGEN & KOOP',
    text: 'Im WIKI & HANDBUCH findest du V.A.T.S.-Anatomien, Items, Baupläne & Quests. Unter SYSTEM → EINSTELLUNGEN stellst du Phosphor-Farbe (Grün/Amber/Cyan), CRT-Scanlines, Audio & Haptik ein. Und über FREUNDE kannst du mit einem Partner im Zweiertrupp (Koop) spielen — schau dir dazu direkt das interaktive Koop-Tutorial an!',
    ziel: null,
    weiter: 'WEITER',
    pruefung: null
  },
  {
    id: 'fertig',
    titel: 'RAUS INS ÖDLAND',
    text: 'Alle Grundlagen sitzen! Du kannst dieses Tutorial, das Minispiel-Training und das interaktive Koop-Tutorial jederzeit über AUFGABEN oder WIKI → HANDBUCH wieder aufrufen. Viel Erfolg im Ödland, Überlebender!',
    ziel: null,
    weiter: 'FERTIG',
    pruefung: null
  }
];

const TUTORIAL = {
  index: 0,
  offen: false,
  beobachter: null,
  zeigerHorcher: null,
  aktionLaeuft: false,
  generation: 0,

  schrittAusSpielstand: function () {
    const n = Game.state.tutorialSchritt;
    return Number.isInteger(n) && n >= 0 && n < SCHRITTE.length ? n : 0;
  },

  missionsstand: function () {
    if (typeof Game === 'undefined' || !Game.state) return null;
    const fertig = Game.state.tutorial === 'fertig';
    const index = fertig ? SCHRITTE.length : this.schrittAusSpielstand();
    return {fertig, erledigt: index, gesamt: SCHRITTE.length,
      titel: fertig ? '' : SCHRITTE[index].titel};
  },

  vielleichtStarten: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    if (typeof Game === 'undefined' || !Game.state || Game.state.tutorial !== 'laeuft') return false;
    return this.zeigen(this.schrittAusSpielstand());
  },

  start: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    if (typeof Game === 'undefined' || !Game.state) return false;
    const neuerDurchlauf = !['laeuft', 'pausiert'].includes(Game.state.tutorial);
    if (neuerDurchlauf) {
      Game.state.tutorialSchritt = 0;
      Game.state.tutorialStartPlayer = Game.state.player
        ? {x: Game.state.player.x, y: Game.state.player.y} : null;
    }
    Game.state.tutorial = 'laeuft';
    this.zeigen(this.schrittAusSpielstand());
    if (typeof Game.saveGame === 'function') Game.saveGame();
    return true;
  },

  ausblenden: function () {
    this.generation++;
    this.aktionLaeuft = false;
    this.offen = false;
    this.beobachterAbstellen();
    const feld = this.feld();
    if (feld) feld.hidden = true;
    const zeiger = document.getElementById('tutorial-zeiger');
    if (zeiger) zeiger.remove();
  },

  pausieren: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    this.ausblenden();
    if (typeof Game !== 'undefined' && Game.state && Game.state.tutorial !== 'fertig') {
      Game.state.tutorial = 'pausiert';
      if (typeof Game.saveGame === 'function') Game.saveGame();
      if (typeof UI !== 'undefined' && UI.renderQuests) UI.renderQuests();
    }
  },

  beenden: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    this.ausblenden();
    if (typeof Game !== 'undefined' && Game.state) {
      Game.state.tutorial = 'fertig';
      Game.state.tutorialSchritt = SCHRITTE.length;
      if (typeof Game.saveGame === 'function') Game.saveGame();
      if (typeof UI !== 'undefined' && UI.renderQuests) UI.renderQuests();
    }
  },

  // Das Feld entsteht beim ersten Bedarf und bleibt. Kein innerHTML pro Tick:
  // das wuerde Fokus und Animation jede Sekunde zerreissen.
  feld: function () {
    let el = document.getElementById('tutorial-feld');
    if (el || typeof document === 'undefined' || !document.body) return el;
    el = document.createElement('div');
    el.id = 'tutorial-feld';
    el.hidden = true;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = `
      <div class="tut-kopf">
        <span class="tut-schritt" data-tut-schritt>1/${SCHRITTE.length}</span>
        <span class="tut-titel" data-tut-titel></span>
        <button type="button" class="tut-zu" data-tut-ueberspringen title="Tutorial pausieren" aria-label="Tutorial pausieren">✕</button>
      </div>
      <div class="tut-balken"><div class="tut-balken-innen" data-tut-balken></div></div>
      <div class="tut-text" data-tut-text></div>
      <div class="tut-extra" data-tut-extra hidden></div>
      <div class="tut-fuss">
        <span class="tut-warten" data-tut-warten hidden>WARTE AUF DICH...</span>
        <button type="button" class="action-button tut-weiter" data-tut-weiter></button>
      </div>`;
    (document.getElementById('main-content') || document.body).appendChild(el);
    el.querySelector('[data-tut-weiter]').onclick = () => this.weiter();
    el.querySelector('[data-tut-ueberspringen]').onclick = () => this.pausieren();
    return el;
  },

  zeigen: function (index) {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    const schritt = SCHRITTE[index];
    if (!schritt) return this.beenden();
    this.generation++;
    this.aktionLaeuft = false;
    this.index = index;
    this.offen = true;
    if (typeof Game !== 'undefined' && Game.state && Game.state.tutorialSchritt !== index) {
      Game.state.tutorialSchritt = index;
      if (typeof Game.saveGame === 'function') Game.saveGame();
    }
    if (typeof UI !== 'undefined' && UI.renderQuests) UI.renderQuests();

    const feld = this.feld();
    if (!feld) return false;
    feld.hidden = false;
    const is3D = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
    const textVal = typeof schritt.text === 'function' ? schritt.text(is3D) : schritt.text;
    feld.querySelector('[data-tut-schritt]').textContent = `${index + 1}/${SCHRITTE.length}`;
    feld.querySelector('[data-tut-titel]').textContent = schritt.titel;
    feld.querySelector('[data-tut-text]').textContent = textVal;
    const extra = feld.querySelector('[data-tut-extra]');
    if (extra) {
      if (schritt.id === 'minispiele') {
        extra.hidden = false;
        extra.innerHTML = `<button type="button" id="btn-tut-minigame-trainer" class="action-button w-full text-sm py-1.5 mt-2 border-cyan-500 text-cyan-300 font-bold">🎮 MINISPIEL-SIMULATOR ÖFFNEN</button>`;
        extra.querySelector('#btn-tut-minigame-trainer').onclick = () => {
          if (typeof UI !== 'undefined' && typeof UI.openMinigameTrainer === 'function') {
            UI.openMinigameTrainer({ fromTutorial: true });
          }
        };
      } else if (schritt.id === 'wiki_system_koop') {
        extra.hidden = false;
        extra.innerHTML = `<button type="button" id="btn-tut-open-coop-tutorial" class="action-button w-full text-sm py-1.5 mt-2 border-cyan-500 text-cyan-300 font-bold">🤝 KOOP-TUTORIAL ÖFFNEN</button>`;
        extra.querySelector('#btn-tut-open-coop-tutorial').onclick = () => {
          if (typeof UI !== 'undefined' && typeof UI.openCoopTutorial === 'function') {
            UI.openCoopTutorial();
          }
        };
      } else {
        extra.hidden = true;
        extra.innerHTML = '';
      }
    }
    const balken = feld.querySelector('[data-tut-balken]');
    if (balken) balken.style.width = `${Math.round(((index + 1) / SCHRITTE.length) * 100)}%`;

    const weiter = feld.querySelector('[data-tut-weiter]');
    const warten = feld.querySelector('[data-tut-warten]');
    // Drei Arten von Schritt:
    //   ohne pruefung   reiner Text, der Knopf fuehrt weiter.
    //   mit oeffnet     der Knopf oeffnet das Ziel (Menue, Inventar) und ist
    //                   deshalb immer da - er ist die Handlung.
    //   mit pruefung ohne oeffnet  der Spieler muss es selbst tun. Dann steht
    //                   dort WARTE AUF DICH, bis die Pruefung zustimmt. Sonst
    //                   klickt man sich durch und hat nichts gelernt.
    const erledigt = !schritt.pruefung || schritt.pruefung();
    const bereitsSelbstGeoeffnet = Boolean(schritt.oeffnet && schritt.pruefung && erledigt);
    weiter.textContent = bereitsSelbstGeoeffnet ? 'WEITER ▶' : schritt.weiter;
    if (schritt.oeffnet || !schritt.pruefung || erledigt) {
      weiter.hidden = false;
      warten.hidden = true;
    } else {
      weiter.hidden = true;
      warten.hidden = false;
    }

    this.zeigerSetzen(bereitsSelbstGeoeffnet ? null : schritt.ziel);
    this.beobachterAbstellen();
    if (schritt.pruefung) this.beobachter = setInterval(() => this.pruefen(), 400);
    return true;
  },

  // Laeuft im Takt, solange ein Schritt auf eine Handlung wartet.
  pruefen: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    const schritt = SCHRITTE[this.index];
    if (!this.offen || this.aktionLaeuft || !schritt || !schritt.pruefung) return;
    if (!schritt.pruefung()) return;
    this.beobachterAbstellen();
    if (schritt.oeffnet) {
      // Spieler hat Menü / Inventar / Aufgaben / Charakter / Weltkarte selbst geöffnet:
      // direkt als Abschluss erkennen und zum nächsten Erklär-Schritt weiterschalten.
      return this.weiter();
    }
    const feld = this.feld();
    if (!feld) return;
    const weiter = feld.querySelector('[data-tut-weiter]');
    const warten = feld.querySelector('[data-tut-warten]');
    if (weiter) weiter.hidden = false;
    if (warten) warten.hidden = true;
  },

  weiter: function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    const schritt = SCHRITTE[this.index];
    if (!schritt) return this.beenden();
    if (!this.offen || this.aktionLaeuft) return false;

    // Schritte, deren Knopf das Ziel selbst oeffnet: hinfuehren und warten,
    // bis die Pruefung den Vollzug sieht. Wer es schon getan hat, springt
    // direkt weiter.
    if (schritt.oeffnet && typeof UI !== 'undefined' && UI[schritt.oeffnet]) {
      const schonDa = schritt.oeffnet === 'toggleMenu'
        ? sichtbar('main-nav')
        : (schritt.pruefung ? schritt.pruefung() : false);
      if (!schonDa) {
        if (schritt.menueZu) {
          const nav = document.getElementById('main-nav');
          if (nav && sichtbar('main-nav')) UI.toggleMenu();
        }
        // Ein Klick oeffnet die Ansicht UND fuehrt nach Erfolg weiter.
        // Abwarten ist wichtig: switchView laedt Templates asynchron.
        // Der Generationstest verhindert Weiterlaufen nach Pause, Neustart
        // oder Charakterwechsel, auch wenn die Antwort spaet eintrifft.
        this.aktionLaeuft = true;
        const generation = this.generation;
        const spielstand = Game.state;
        const walkGeneration = window.CoopWalkActionGuard?.generation();
        const nochAktuell = () => this.offen && this.generation === generation && Game.state === spielstand &&
          !window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation() === walkGeneration;
        const feld = this.feld();
        if (feld) {
          feld.querySelector('[data-tut-weiter]').hidden = true;
          feld.querySelector('[data-tut-warten]').hidden = false;
        }
        this.beobachterAbstellen();
        setTimeout(async () => {
          if (!nochAktuell()) return;
          try {
            const da = schritt.oeffnet === 'toggleMenu'
              ? sichtbar('main-nav') : (schritt.pruefung ? schritt.pruefung() : false);
            if (!da) await UI[schritt.oeffnet](schritt.oeffnetArg);
          } catch (e) { console.error(e); }
          if (!nochAktuell()) return;
          this.aktionLaeuft = false;
          if (!schritt.pruefung || schritt.pruefung()) {
            this.weiter();
          } else {
            // Fehlgeschlagenes Laden laesst die Aufgabe offen und den Knopf
            // erneut nutzbar, statt unbemerkt Fortschritt zu behaupten.
            feld.querySelector('[data-tut-weiter]').hidden = false;
            feld.querySelector('[data-tut-warten]').hidden = true;
            this.beobachter = setInterval(() => this.pruefen(), 400);
          }
        }, 0);
        return true;
      }
    }

    // Menue zu, bevor es weitergeht - auch wenn der Schritt schon erfuellt
    // war (der Spieler steht z.B. schon im Inventar). Sonst bleibt das Menue
    // ueber der Ansicht stehen, die der naechste Schritt erklaeren will.
    if (schritt.menueZu && sichtbar('main-nav') && typeof UI !== 'undefined' && UI.toggleMenu) {
      UI.toggleMenu();
    }

    // Ein nicht erfuellter Pflichtschritt darf auch durch direkte Aufrufe
    // nicht als erledigt zaehlen.
    if (schritt.pruefung && !schritt.pruefung()) return false;
    const naechster = this.index + 1;
    if (naechster >= SCHRITTE.length) return this.beenden();
    this.beobachterAbstellen();
    return this.zeigen(naechster);
  },

  beobachterAbstellen: function () {
    if (this.beobachter) clearInterval(this.beobachter);
    this.beobachter = null;
  },

  // Der Zeiger: ein Rahmen um das Ziel-Element. Kein Overlay darueber - der
  // Spieler muss klicken koennen (pointer-events: none im CSS).
  //
  // Drei Faelle, in denen es KEINEN Rahmen gibt - und das ist richtig so:
  //   Ziel fehlt      (z.B. Canvas in einer Umgebung ohne 2D-Kontext)
  //   Ziel versteckt  (der Menue-Punkt, solange das Menue zu ist)
  //   Ziel ohne Masse (Breite oder Hoehe 0)
  // Ein Rahmen um nichts ist schlimmer als kein Rahmen.
  zeigerSetzen: function (selektor) {
    let zeiger = document.getElementById('tutorial-zeiger');
    let ziel = null;
    let r = null;
    if (selektor && typeof document !== 'undefined') {
      const kandidaten = document.querySelectorAll(selektor);
      for (const cand of kandidaten) {
        if (!cand || cand.hidden || cand.classList?.contains('hidden')) continue;
        const rect = cand.getBoundingClientRect();
        if (rect && rect.width > 8 && rect.height > 8 &&
            rect.bottom > 0 && rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth) {
          ziel = cand;
          r = rect;
          break;
        }
      }
    }
    const passt = Boolean(ziel && r);
    if (!passt) {
      if (zeiger) zeiger.remove();
      return;
    }
    if (!zeiger) {
      zeiger = document.createElement('div');
      zeiger.id = 'tutorial-zeiger';
      document.body.appendChild(zeiger);
    }
    Object.assign(zeiger.style, {
      left: `${r.left - 4}px`, top: `${r.top - 4}px`,
      width: `${r.width + 8}px`, height: `${r.height + 8}px`
    });
  }
};

// Dem Ziel nachfuehren: Fenstergroesse und Scroll aendern die Lage, sonst
// haengt der Rahmen nach einem Dreh ins Leere.
if (typeof window !== 'undefined' && !window.__tutZeigerHorcher) {
  window.__tutZeigerHorcher = true;
  const nachfuehren = () => {
    if (!TUTORIAL.offen) return;
    const s = SCHRITTE[TUTORIAL.index];
    if (s) TUTORIAL.zeigerSetzen(s.ziel);
  };
  window.addEventListener('resize', nachfuehren);
  window.addEventListener('scroll', nachfuehren, true);
}

window.UI = window.UI || {};
window.Tutorial = TUTORIAL;
window.UI.starteTutorial = function () {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    if (typeof UI !== 'undefined' && typeof UI.schliesseMenueUndUnterfenster === 'function') {
        UI.schliesseMenueUndUnterfenster();
    } else if (typeof UI !== 'undefined' && UI.els && UI.els.navMenu) {
        UI.els.navMenu.classList.add('hidden');
        UI.els.navMenu.style.display = 'none';
    }
    return TUTORIAL.start();
};
window.UI.tutorialVielleicht = function () { return TUTORIAL.vielleichtStarten(); };

// Gerufen aus leaveDialog() (ui_render_overlays.js) - also genau dann, wenn
// der Spieler die Permadeath-Warnung weggeklickt hat und zum ersten Mal vor
// der Karte steht. Ein neuer Charakter kennt das Tutorial noch nicht; ein
// alter holt nur nach, was er schon angefangen hatte.
window.UI.tutorialNachWarnung = function () {
    if (typeof Game === 'undefined' || !Game.state) return false;
    if (Game.state.tutorial === 'fertig') return false;
    if (Game.state.tutorial === 'laeuft') return TUTORIAL.vielleichtStarten();
    // Erster Start: nur fuer einen Charakter, der noch nichts gespielt hat.
    if (!Game.state.kills && !Game.state.visitedCount && TUTORIAL.start()) return true;
    return false;
};
