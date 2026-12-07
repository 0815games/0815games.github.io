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
    text: 'Willkommen im Ödland. Ich zeige dir die wichtigsten Griffe für Karte, Pip-Boy, Aufgaben und Kampf — das dauert zwei Minuten.',
    ziel: null,
    weiter: 'LOS GEHT\'S',
    pruefung: null
  },
  {
    id: 'karte',
    titel: 'DIE KARTE',
    text: 'Bewege dich am Desktop mit WASD oder den Pfeiltasten. Auf dem Handy: Finger auf den Spielbereich legen, halten und in die gewünschte Richtung ziehen. Oben siehst du Sektor, Uhrzeit und Wetter.',
    ziel: '#game-canvas',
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
    titel: 'DAS MENÜ',
    text: 'Oben rechts liegt das Menü (drei Striche). Dahinter findest du Inventar, Charakter & Set-Boni, Aufgaben sowie das Handbuch/Bestiarium.',
    ziel: '#btn-menu-toggle',
    weiter: 'MENÜ ÖFFNEN',
    oeffnet: 'toggleMenu',
    pruefung: () => sichtbar('main-nav')
  },
  {
    id: 'inventar',
    titel: 'DEIN ZEUG',
    text: 'Im Inventar liegen Waffen, Rüstungen, Mods, Stimpacks und Munition. In der Welt findest du Brunnen und Pfützen: Bewege dich dagegen und bestätige TRINKEN (heilt, verursacht aber bei jedem Schluck RAD). Mit ESC schließt du Ansichten.',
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
    titel: 'BASISAUSRÜSTUNG',
    text: 'In deinem Rucksack wartet deine Vault-Tec Start-Ausrüstung (mit ▲ markiert): Tippe auf Rohrpistole oder Springmesser sowie Alte Stiefel und wähle BENUTZEN / AUSRÜSTEN. Haarklammern bleiben als Dietrich-Ersatz im Rucksack.',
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
    titel: 'AUFGABEN',
    text: 'Hier stehen deine Einstiegs-, Story-, Begleiter- und Nebenmissionen samt Tutorial-Fortschritt. Mit 📌 fixierst du ein Ziel für Kompass & HUD. Zurück am Desktop mit ESC, mobil mit SCHLIESSEN.',
    ziel: '#btn-quests',
    weiter: 'AUFGABEN ÖFFNEN',
    oeffnet: 'switchView',
    oeffnetArg: 'quests',
    menueZu: true,
    pruefung: () => (typeof Game !== 'undefined' && Game.state && Game.state.view === 'quests')
  },
  {
    id: 'minispiele',
    titel: 'MINISPIEL-TRAINING',
    text: 'Türen zu Supermärkten (S), Bunkern (A), Funktürmen (K) & Raider-Lagern (R) sowie Tresore sind gesichert. Teste im risikofreien Simulator mindestens 1 Minispiel (später jederzeit unter WIKI → HANDBUCH)!',
    ziel: null,
    weiter: 'TRAINING OK — WEITER',
    pruefung: () => Boolean(typeof Game !== 'undefined' && Game.state && Game.state.minigameTrained && Object.keys(Game.state.minigameTrained).length > 0)
  },
  {
    id: 'kampf',
    titel: 'GEFAHR',
    text: 'Gegner erscheinen zufällig, wenn du dich im Ödland bewegst (nachts gefährlicher, aber +25 % Beute). Im V.A.T.S.-Kampf wählst du ein Körperteil, nutzt ggf. Granaten/Stimpacks und drückst FEUER.',
    ziel: '#game-canvas',
    weiter: 'ALLES KLAR',
    // Die Mission bleibt offen, bis ein Kampf erlebt wurde. Pausieren ist
    // jederzeit moeglich, damit niemand im Tutorial festhaengt.
    pruefung: () => (typeof Game !== 'undefined' && Game.state &&
      (Game.state.kills > 0 || Game.state.view === 'combat'))
  },
  {
    id: 'fertig',
    titel: 'RAUS INS ÖDLAND',
    text: 'Dein Zelt-Bausatz schützt dich im Ödland (auch bei RAD-Stürmen!). Besuche Rusty Springs, Oase Neu-Arroyo & die Stahl-Zitadelle für Werkbank (inkl. Modding-Tutorial & Legendäre Veredelung), Kopfgelder, Stadt-Minispiele & Begleiter — handle mit Karawanen (N) und trainiere Minispiele jederzeit im Wiki. Viel Erfolg!',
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
        <span class="tut-schritt" data-tut-schritt>1/7</span>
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
    feld.querySelector('[data-tut-schritt]').textContent = `${index + 1}/${SCHRITTE.length}`;
    feld.querySelector('[data-tut-titel]').textContent = schritt.titel;
    feld.querySelector('[data-tut-text]').textContent = schritt.text;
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
    weiter.textContent = schritt.weiter;
    if (schritt.oeffnet || !schritt.pruefung || erledigt) {
      weiter.hidden = false;
      warten.hidden = true;
    } else {
      weiter.hidden = true;
      warten.hidden = false;
    }

    this.zeigerSetzen(schritt.ziel);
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
    const ziel = selektor && document.querySelector(selektor);
    const r = ziel ? ziel.getBoundingClientRect() : null;
    const passt = r && r.width > 8 && r.height > 8 &&
      r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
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
