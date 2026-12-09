// Interaktives Koop-Tutorial: erklärt Schritt für Schritt, wie Gastgeber & Gast
// im Zweiertrupp zusammenspielen — vor dem Start (über FREUNDE, WIKI, AUFGABEN,
// Haupt-Tutorial) sowie sicher während einer laufenden Koop-Sitzung (über
// `#coop-drawer-help`).
//
// Wichtig für Koop-Sicherheit:
//   * Verändert niemals `Game.state` (kein `inDialog`, kein `view`-Wechsel, kein Save),
//     sodass weder `CoopWalkActionGuard` noch `CoopSaveGuard` ausgelöst werden.
//   * Trägt `data-coop-interactive="1"`, damit der Koop-Eingabeschutz Klicks zulässt.
(() => {
    const STORAGE_KEY = 'pipboy_coop_tutorial_seen';

    const COOP_STEPS = [
        {
            id: 'ueberblick',
            kurz: '1 · Prinzip',
            titel: 'SO FUNKTIONIERT KOOP (ZWEIERTRUPP)',
            rolleHost: 'Als Gastgeber teilst du deine Welt, deinen aktuellen Sektor, Gegner, Truhen und Koop-Dungeons. Dein Spielfortschritt läuft direkt in deiner Welt weiter.',
            rolleGast: 'Als Gast behältst du deinen eigenen Charakter (Level, S.P.E.C.I.A.L., Inventar & Waffen), besuchst aber vorübergehend die Welt des Gastgebers. Dein Heimatstand bleibt in der Cloud geschützt!',
            text: 'Im Koop erkundet ihr zu zweit denselben Sektor in Echtzeit, stimmt Kartenwechsel gemeinsam ab, handelt Gegenstände, öffnet Truhen und kämpft abwechselnd im gemeinsamen V.A.T.S.-Kampf.',
            diagramm: () => `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div class="border border-yellow-600/80 bg-yellow-950/20 p-2.5 space-y-1">
                        <div class="text-yellow-300 font-bold">👑 GASTGEBER (HOST)</div>
                        <div class="text-green-200/90">• Stellt Welt, Sektor &amp; Biome</div>
                        <div class="text-green-200/90">• Startet gemeinsame Kämpfe &amp; Dungeons</div>
                        <div class="text-green-200/90">• Sektorrand / Handel / Ping für beide</div>
                    </div>
                    <div class="border border-cyan-500/80 bg-cyan-950/20 p-2.5 space-y-1">
                        <div class="text-cyan-300 font-bold">🧳 GAST (GUEST)</div>
                        <div class="text-green-200/90">• Bringt eigenen Helden &amp; Inventar mit</div>
                        <div class="text-green-200/90">• Heimatstand in der Cloud eingefroren</div>
                        <div class="text-green-200/90">• Beute, XP, KK &amp; Handel sicher synchronisiert</div>
                    </div>
                </div>`,
            tipp: 'Wichtig: Ein Koop-Team besteht immer aus genau 2 Spielern (Gastgeber + Gast).'
        },
        {
            id: 'einladung',
            kurz: '2 · Einladen',
            titel: 'FREUNDE FINDEN & EINLADEN (3-MINUTEN-FRIST)',
            rolleHost: 'Öffne im Menü FREUNDE. Online-Freunde erscheinen ganz oben. Tippe beim Partner auf „KOOP STARTEN“ — die Einladung gilt exakt 3 Minuten (180s).',
            rolleGast: 'Sobald dich ein Freund einlädt, erscheint oben ein cyanfarbenes Funk-Popup („📡 KOOP-EINLADUNG“) und ein „K“ am Menü-Knopf. Du kannst sofort beitreten oder innerhalb von 3 Minuten über FREUNDE annehmen.',
            text: 'Beide Spieler müssen mit einem Online-Konto angemeldet sein (nicht im Offline-Modus) und sich zuerst über den exakten Charakternamen als Freunde hinzufügen. Freundschaften gelten für den gesamten Account.',
            diagramm: () => `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div class="border border-cyan-400 bg-[#02141a] p-2.5 space-y-1.5">
                        <div class="text-cyan-300 font-bold">📡 KOOP-EINLADUNG (CYAN)</div>
                        <div class="text-green-200/90">„Koop-Einladung von Partner“ (12s Auto-Hide, 3m gültig)</div>
                        <div class="flex gap-1.5 pt-1">
                            <span class="px-2 py-0.5 bg-cyan-950 border border-cyan-400 text-cyan-200 font-bold">BEITRETEN</span>
                            <span class="px-2 py-0.5 bg-red-950 border border-red-500 text-red-200 font-bold">ABLEHNEN</span>
                        </div>
                    </div>
                    <div class="border border-yellow-500/80 bg-[#171100] p-2.5 space-y-1.5">
                        <div class="text-yellow-300 font-bold">👥 FREUNDSCHAFT (GELB)</div>
                        <div class="text-green-200/90">Strikte Trennung von Freundschafts- und Koop-Anfragen</div>
                        <div class="flex gap-1.5 pt-1">
                            <span class="px-2 py-0.5 bg-green-950 border border-green-500 text-green-200 font-bold">ANNEHMEN</span>
                            <span class="px-2 py-0.5 bg-red-950 border border-red-500 text-red-200 font-bold">ABLEHNEN</span>
                        </div>
                    </div>
                </div>`,
            tipp: 'Schließt das Popup nach 12 Sekunden automatisch, wartet die Einladung weiterhin unter MENÜ → FREUNDE.'
        },
        {
            id: 'beitritt',
            kurz: '3 · Beitritt',
            titel: 'SICHERER BEITRITT & CLOUD-SCHUTZ',
            rolleHost: 'Während du wartest, siehst du bereits die Koop-Seitenleiste und kannst dem Gast schon über „📻 KOOP-FUNK“ schreiben. Sobald der Gast beitritt, spawnt er direkt in deinem Sektor.',
            rolleGast: 'Vor dem Klick auf „BEITRETEN“ darfst du in keinem Kampf oder Dungeon sein. Das System speichert und prüft deinen Heimatstand in der Cloud, blendet Solo-Tutorials aus und lädt dann die Welt des Gastgebers.',
            text: 'Damit beim Besuch eines fremden Ödlands niemals ein Spielstand verloren geht, friert das Spiel den Heimat-Slot des Gastes sicher ein. Beim späteren Verlassen kehrst du automatisch an deinen Heimatort zurück.',
            diagramm: () => `
                <div class="border border-green-800 bg-black/75 p-2.5 text-xs font-mono space-y-1.5">
                    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span class="px-2 py-0.5 border border-green-600 text-[#39ff14]">1. Heimatstand sichern</span>
                        <span class="text-green-600">➔</span>
                        <span class="px-2 py-0.5 border border-yellow-500 text-yellow-300">2. Cloud-Abgleich</span>
                        <span class="text-green-600">➔</span>
                        <span class="px-2 py-0.5 border border-cyan-400 text-cyan-300">3. Host-Sektor laden</span>
                        <span class="text-green-600">➔</span>
                        <span class="px-2 py-0.5 border border-[#39ff14] bg-green-950/60 text-[#39ff14] font-bold">4. Gemeinsam aktiv!</span>
                    </div>
                    <div class="text-[11px] text-green-300/80">Laufende Solo-Popups &amp; Hintergrund-Autosaves werden beim Übergang automatisch pausiert.</div>
                </div>`,
            tipp: 'Offline-Charaktere können keinen Online-Koop betreten — melde dich dazu mit deinem Konto an.'
        },
        {
            id: 'seitenleiste',
            kurz: '4 · Funk & Ping',
            titel: 'KOOP-SEITENLEISTE, FUNK & TAKTIK-PING',
            rolleHost: 'Rechts sitzt die ausfahrbare Koop-Lasche („‹ KOOP 🟢“). Darin siehst du Verbindung, Partner-TP, Waffe, Distanz und kannst pingen, handeln, Sektor wechseln oder einen Dungeon starten.',
            rolleGast: 'Über „‹ KOOP 🟢“ siehst du TP, Level, Waffe und Sektor-Distanz des Gastgebers, sendest Funk-Nachrichten / Quick-Chips und markierst Ziele per „📍 PING“ direkt auf der Karte.',
            text: 'Im aktiven Spiel klappt sich die Seitenleiste schlank an den rechten Rand, damit die Karte frei bleibt. Neue Chat-Nachrichten erscheinen als klickbares Banner direkt an der Lasche.',
            diagramm: () => `
                <div class="border border-cyan-700/80 bg-[#02100a] p-2.5 text-xs font-mono space-y-2">
                    <div class="flex items-center justify-between border-b border-green-900 pb-1">
                        <span class="text-yellow-300 font-bold">KOOP · PARTNER [24,18] · 3F</span>
                        <span class="px-1.5 py-0.5 border border-green-600 text-[#39ff14] text-[10px]">🟢 SYNC</span>
                    </div>
                    <div class="flex items-center justify-between text-[11px] bg-black/60 px-2 py-1 border border-green-900">
                        <span class="text-[#39ff14]">❤️ 92/100 TP · LVL 6</span>
                        <span class="text-cyan-300">🔫 Lasergewehr</span>
                    </div>
                    <div class="flex flex-wrap gap-1 text-[10px]">
                        <span class="px-1.5 py-0.5 border border-cyan-500 text-cyan-300">📍 PING (20s Signal)</span>
                        <span class="px-1.5 py-0.5 border border-cyan-400 text-cyan-300">🤝 HANDEL</span>
                        <span class="px-1.5 py-0.5 border border-green-700 text-green-300">📻 FUNK: 📍 HIERHIN · 👍 OK</span>
                    </div>
                </div>`,
            tipp: 'Die Ampel zeigt deinen Live-Status: 🟢 SYNC (stabil), 🟡 RECONNECT (kurze Schwankung), 🔴 OFFLINE (Netz prüfen).'
        },
        {
            id: 'laufen_handel',
            kurz: '5 · Beute & Handel',
            titel: 'GEMEINSAM ERKUNDEN, TRUHEN & HANDELN',
            rolleHost: 'Beide Figuren bewegen sich live über dieselbe Karte. Öffnet einer von euch eine Truhe (X), erhält der Öffner die Beute und die Truhe verschwindet für beide synchron. Über „HANDEL“ tauscht ihr Items & Kronkorken.',
            rolleGast: 'Du kannst Truhen (X) genauso öffnen wie der Gastgeber — wer zuerst öffnet, bekommt den Inhalt sauber gutgeschrieben. Über „HANDEL“ im Drawer legt ihr beide Items/KK ins Angebot und bestätigt gemeinsam.',
            text: 'Sowohl Truhen als auch der Spieler-Handel arbeiten atomar (First-Writer-Wins bzw. beidseitige Bestätigung), sodass nichts verdoppelt wird oder verloren geht.',
            diagramm: () => `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div class="border border-green-700 bg-black/70 p-2 space-y-1">
                        <div class="text-[#39ff14] font-bold">📦 SYNCHRONISIERTE TRUHEN (X)</div>
                        <div class="text-green-200/90">Ein Spieler öffnet X ➔ Loot wird atomar gutgeschrieben ➔ Truhe verschwindet bei beiden.</div>
                    </div>
                    <div class="border border-cyan-600 bg-black/70 p-2 space-y-1">
                        <div class="text-cyan-300 font-bold">🤝 SPIELER-HANDEL</div>
                        <div class="text-green-200/90">1. „HANDEL“ öffnen · 2. Items/KK anbieten · 3. Erst wenn BEIDE bestätigen, wird getauscht!</div>
                    </div>
                </div>`,
            tipp: 'Nutze den Handel, um dem Partner vor einem schweren Bosskampf Munition, Stimpacks oder RadAway abzugeben!'
        },
        {
            id: 'sektorwechsel',
            kurz: '6 · Sektorwechsel',
            titel: 'GEMEINSAMER SEKTORWECHSEL (10×10 WELT)',
            rolleHost: 'Berührst du den Sektorrand (oder wählst „SEKTOR ▸“ im Drawer), schlägst du den Nachbarsektor vor. Erst wenn der Gast zustimmt, reist ihr gemeinsam weiter.',
            rolleGast: 'Auch du als Gast kannst am Sektorrand oder über „SEKTOR ▸“ einen Kartenwechsel vorschlagen! Erhältst du eine Anfrage, erscheint „GEMEINSAMER SEKTORWECHSEL“.',
            text: 'Im Koop bleibt das Team immer zusammen im selben Sektor. Während einer Anfrage oder Übertragung werden Lauf-Eingaben kurz gesperrt, bis der neue Sektor bei beiden geladen ist.',
            diagramm: () => `
                <div class="border border-cyan-500/80 bg-[#021216] p-2.5 text-xs font-mono space-y-1.5">
                    <div class="text-cyan-300 font-bold">🧭 GEMEINSAMER SEKTORWECHSEL</div>
                    <div class="text-green-200">Anfrage: Sektor [2, 3] (Rand berührt oder Drawer → SEKTOR ▸ N/W/S/O)</div>
                    <div class="flex flex-wrap gap-1.5 pt-1">
                        <span class="px-2 py-0.5 border border-[#39ff14] text-[#39ff14] font-bold">Gemeinsam wechseln</span>
                        <span class="px-2 py-0.5 border border-red-500 text-red-300">Ablehnen (beide bleiben)</span>
                    </div>
                </div>`,
            tipp: 'Lehnt ein Partner ab oder läuft die Anfrage ab, bleiben einfach beide sicher im bisherigen Sektor.'
        },
        {
            id: 'kampf_dungeon',
            kurz: '7 · Kampf & Dungeon',
            titel: 'GEMEINSAMER V.A.T.S.-KAMPF & KOOP-DUNGEONS',
            rolleHost: 'Als Gastgeber startest du im Drawer „GEMEINSAMER KAMPF“ oder wählst unter „DUNGEON ▸“ einen 3-Ebenen-Koop-Dungeon (Supermarkt, Höhle, Militärbunker, Raider-Lager, Funkturm).',
            rolleGast: 'Sobald der Gastgeber einen Kampf oder Dungeon startet, öffnet sich automatisch die gemeinsame V.A.T.S.-Ansicht. Ihr wechselt euch Runde für Runde am Zug ab!',
            text: 'Im gemeinsamen Kampf seht ihr ein klares Zug-Banner („🎯 DEIN ZUG“ / „⏳ PARTNER AM ZUG“). Tippe direkt auf KOPF, KÖRPER oder BEINE (mit Treffer-% & ~DMG-Vorschau) oder wähle HEILEN, PARTNER HEILEN, DECKUNG (-25 % Feind-Treffer, -35 % DMG) bzw. FLUCHT. Nach dem Sieg werden XP, Kronkorken & Beute verbucht!',
            diagramm: () => `
                <div class="border border-green-700 bg-black/80 p-2.5 text-xs font-mono space-y-1.5">
                    <div class="px-2 py-1 border border-[#39ff14] bg-green-950/50 text-[#39ff14] font-bold">🎯 DEIN ZUG — Wähle V.A.T.S.-Zone oder Team-Aktion!</div>
                    <div class="grid grid-cols-3 gap-1 text-center text-[11px]">
                        <div class="border border-green-700 p-1"><div class="text-yellow-300 font-bold">KOPF</div><div class="text-green-300">×2.0 DMG</div></div>
                        <div class="border border-green-700 p-1"><div class="text-yellow-300 font-bold">KÖRPER</div><div class="text-green-300">×1.0 DMG</div></div>
                        <div class="border border-green-700 p-1"><div class="text-yellow-300 font-bold">BEINE</div><div class="text-green-300">1.3× Hit</div></div>
                    </div>
                    <div class="flex flex-wrap gap-1 text-[10px] pt-0.5">
                        <span class="px-1.5 py-0.5 border border-green-600 text-green-300">HEILEN</span>
                        <span class="px-1.5 py-0.5 border border-cyan-500 text-cyan-300">PARTNER HEILEN</span>
                        <span class="px-1.5 py-0.5 border border-yellow-500 text-yellow-300">DECKUNG</span>
                        <span class="px-1.5 py-0.5 border border-red-500 text-red-300">FLUCHT</span>
                        <span class="px-1.5 py-0.5 border border-amber-500 text-amber-300">🏰 3-Ebenen-Dungeon</span>
                    </div>
                </div>`,
            tipp: 'Achte im Kampf auf die TP deines Partners: Mit „PARTNER HEILEN“ kannst du ihm mit deinem eigenen Stimpack das Leben retten!'
        },
        {
            id: 'verlassen_hilfe',
            kurz: '8 · Ende & Hilfe',
            titel: 'SAUBER VERLASSEN, WIEDERHERSTELLUNG & BUG-REPORT',
            rolleHost: 'Über „KOOP VERLASSEN“ (im Drawer oder unter FREUNDE) beendest du die Sitzung sauber. Der Gast erhält sofort eine Meldung und kehrt sicher in seine Heimatwelt zurück.',
            rolleGast: 'Über „KOOP VERLASSEN“ kehrst du geordnet zu deinem Heimat-Spielstand zurück. Reißt die Verbindung ab oder lädst du den Tab neu, erscheint in der Charakterwahl das Banner „⚠ GAST-WIEDERHERSTELLUNG“ — ein Klick löst die Schutzsperre sauber auf.',
            text: 'Wenn im Koop etwas klemmt: Halte oben die gelbe EXP-Leiste 1 Sekunde gedrückt (PC: Strg+Shift+B) oder tippe auf „🐞 BUG SENDEN“ in Fehlermeldungen — der Bug-Report funktioniert auch im laufenden Koop und über Sperrbildschirmen!',
            diagramm: () => `
                <div class="border border-yellow-600/80 bg-yellow-950/20 p-2.5 text-xs font-mono space-y-1.5">
                    <div class="text-yellow-300 font-bold">🛡️ SCHUTZNETZ &amp; SCHNELLHILFE</div>
                    <div class="text-green-200/90">• <b>KOOP VERLASSEN</b>: Sauberer Ausstieg &amp; Rückkehr zum Heimatstand</div>
                    <div class="text-green-200/90">• <b>Charakterwahl-Banner</b>: „WIEDERHERSTELLEN / SPERRE LÖSEN“ nach Verbindungsabbruch</div>
                    <div class="text-green-200/90">• <b>EXP-Leiste 1s halten / Strg+Shift+B</b>: Sofort-Bug-Report mit Screenshot</div>
                </div>`,
            tipp: 'Du kannst dieses Koop-Tutorial jederzeit erneut über FREUNDE, WIKI → HANDBUCH, AUFGABEN oder im Koop-Drawer („❓ HILFE“) öffnen.'
        }
    ];

    let activeStep = 0;
    let activeRole = 'host'; // 'host' | 'guest'
    let escHandler = null;

    function markSeen() {
        try {
            if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, '1');
        } catch (_) { /* ignore */ }
    }

    function hasSeen() {
        try {
            return typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1';
        } catch (_) { return false; }
    }

    function ensureOverlay() {
        if (typeof document === 'undefined' || !document.body) return null;
        let overlay = document.getElementById('coop-tutorial-overlay');
        if (overlay) return overlay;

        overlay = document.createElement('div');
        overlay.id = 'coop-tutorial-overlay';
        overlay.className = 'unter-header-fenster hidden';
        overlay.style.display = 'none';
        overlay.style.zIndex = '10050';
        overlay.dataset.coopInteractive = '1';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Koop-Tutorial');
        overlay.onclick = (e) => {
            if (e.target === overlay) closeCoopTutorial();
        };
        return overlay;
    }

    function mountOverlay(overlay) {
        if (!overlay) return;
        if (typeof window.UI !== 'undefined' && typeof window.UI.haengeFensterEin === 'function') {
            window.UI.haengeFensterEin(overlay);
            return;
        }
        const host = document.getElementById('main-content') || document.body;
        if (overlay.parentElement !== host) host.appendChild(overlay);
    }

    function renderStep(overlay) {
        if (!overlay) return;
        const step = COOP_STEPS[activeStep] || COOP_STEPS[0];
        const total = COOP_STEPS.length;
        const pct = Math.round(((activeStep + 1) / total) * 100);
        const isLast = activeStep >= total - 1;
        const isFirst = activeStep <= 0;

        overlay.innerHTML = `
            <div data-coop-interactive="1" class="pip-modal-box max-w-2xl w-full h-full max-h-full flex flex-col gap-2.5 overflow-hidden border-2 border-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.28)]">
                <div class="pip-header flex items-center justify-between gap-2 shrink-0 border-b border-cyan-800 pb-2">
                    <div class="min-w-0">
                        <div class="text-[10px] font-mono tracking-[0.22em] text-cyan-400 uppercase">VAULT-TEC // KOOP-EINSATZHANDBUCH</div>
                        <h2 class="pip-title text-cyan-300 leading-tight">🤝 KOOP-TUTORIAL (${activeStep + 1}/${total})</h2>
                    </div>
                    <button type="button" id="coop-tut-close-top" data-coop-interactive="1" class="action-button pip-back-btn border-cyan-500 text-cyan-300">✕</button>
                </div>

                <div class="w-full h-2 bg-black border border-cyan-800 shrink-0 overflow-hidden">
                    <div id="coop-tut-progress" class="h-full bg-cyan-400 transition-all duration-200" style="width:${pct}%"></div>
                </div>

                <div id="coop-tut-nav-pills" class="flex gap-1 overflow-x-auto custom-scroll pb-1 shrink-0">
                    ${COOP_STEPS.map((s, idx) => `
                        <button type="button" data-coop-interactive="1" data-coop-tut-step="${idx}"
                            class="px-2 py-1 text-[11px] font-mono whitespace-nowrap border transition-colors shrink-0 ${idx === activeStep
                                ? 'border-cyan-300 bg-cyan-400 text-black font-bold'
                                : 'border-cyan-900 bg-black/70 text-cyan-400 hover:border-cyan-500'}">
                            ${s.kurz}
                        </button>
                    `).join('')}
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto custom-scroll pr-1 space-y-3">
                    <div class="border border-cyan-700/80 bg-[#020d10] p-3 space-y-2">
                        <h3 id="coop-tut-step-title" class="text-xl font-vt323 text-yellow-300 tracking-wider leading-tight">${step.titel}</h3>
                        <p id="coop-tut-step-text" class="text-sm text-green-100 leading-relaxed">${step.text}</p>
                    </div>

                    <div class="border border-green-800 bg-black/75 p-2.5 space-y-2">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-green-900/70 pb-1.5">
                            <span class="text-[11px] font-mono uppercase tracking-wider text-green-400 font-bold">PERSPEKTIVE PRÜFEN:</span>
                            <div class="flex gap-1.5">
                                <button type="button" id="coop-tut-role-host" data-coop-interactive="1"
                                    class="px-2.5 py-0.5 text-xs font-mono border ${activeRole === 'host'
                                        ? 'border-yellow-400 bg-yellow-400 text-black font-bold'
                                        : 'border-yellow-800 text-yellow-300 bg-black/60 hover:border-yellow-500'}">
                                    👑 ALS GASTGEBER
                                </button>
                                <button type="button" id="coop-tut-role-guest" data-coop-interactive="1"
                                    class="px-2.5 py-0.5 text-xs font-mono border ${activeRole === 'guest'
                                        ? 'border-cyan-300 bg-cyan-300 text-black font-bold'
                                        : 'border-cyan-800 text-cyan-300 bg-black/60 hover:border-cyan-400'}">
                                    🧳 ALS GAST
                                </button>
                            </div>
                        </div>
                        <p id="coop-tut-role-text" class="text-sm leading-relaxed ${activeRole === 'host' ? 'text-yellow-200' : 'text-cyan-200'}">
                            ${activeRole === 'host' ? step.rolleHost : step.rolleGast}
                        </p>
                    </div>

                    <div id="coop-tut-diagram">${step.diagramm()}</div>

                    <div class="border-l-2 border-yellow-500 bg-yellow-950/20 px-3 py-2 text-xs font-mono text-yellow-200">
                        💡 ${step.tipp}
                    </div>
                </div>

                <div class="flex items-center justify-between gap-2 pt-2 border-t border-cyan-900 shrink-0">
                    <button type="button" id="coop-tut-prev" data-coop-interactive="1"
                        class="action-button px-3 py-1.5 text-xs border-green-700 text-green-300 ${isFirst ? 'opacity-40 cursor-not-allowed' : ''}"
                        ${isFirst ? 'disabled' : ''}>
                        ◄ ZURÜCK
                    </button>
                    <button type="button" id="coop-tut-next" data-coop-interactive="1"
                        class="action-button flex-1 py-1.5 text-sm font-bold border-cyan-400 text-cyan-300">
                        ${isLast ? '✔ VERSTANDEN & SCHLIESSEN' : 'WEITER ►'}
                    </button>
                </div>
            </div>
        `;

        overlay.querySelector('#coop-tut-close-top').onclick = () => closeCoopTutorial();
        overlay.querySelector('#coop-tut-role-host').onclick = () => {
            activeRole = 'host';
            renderStep(overlay);
        };
        overlay.querySelector('#coop-tut-role-guest').onclick = () => {
            activeRole = 'guest';
            renderStep(overlay);
        };
        overlay.querySelector('#coop-tut-prev').onclick = () => {
            if (activeStep > 0) {
                activeStep -= 1;
                renderStep(overlay);
            }
        };
        overlay.querySelector('#coop-tut-next').onclick = () => {
            if (activeStep < total - 1) {
                activeStep += 1;
                renderStep(overlay);
            } else {
                closeCoopTutorial();
            }
        };
        overlay.querySelectorAll('[data-coop-tut-step]').forEach(btn => {
            btn.onclick = () => {
                const idx = Number(btn.getAttribute('data-coop-tut-step'));
                if (Number.isInteger(idx) && idx >= 0 && idx < total) {
                    activeStep = idx;
                    renderStep(overlay);
                }
            };
        });
    }

    function openCoopTutorial(stepIndex = 0) {
        const overlay = ensureOverlay();
        if (!overlay) return false;

        activeStep = (Number.isInteger(stepIndex) && stepIndex >= 0 && stepIndex < COOP_STEPS.length) ? stepIndex : 0;
        const coopRole = window.CoopSession?.getState?.()?.role;
        if (coopRole === 'guest' || coopRole === 'host') activeRole = coopRole;
        else activeRole = 'host';

        mountOverlay(overlay);
        markSeen();

        const banner = document.getElementById('friends-coop-banner');
        if (banner) banner.hidden = true;

        renderStep(overlay);
        overlay.classList.remove('hidden');
        overlay.style.display = 'flex';

        if (escHandler) document.removeEventListener('keydown', escHandler, true);
        escHandler = (e) => {
            if (e.key === 'Escape' && overlay.style.display === 'flex' && !overlay.classList.contains('hidden')) {
                e.preventDefault();
                e.stopPropagation();
                closeCoopTutorial();
            }
        };
        document.addEventListener('keydown', escHandler, true);
        return true;
    }

    function closeCoopTutorial() {
        const overlay = document.getElementById('coop-tutorial-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.style.display = 'none';
        }
        if (escHandler) {
            document.removeEventListener('keydown', escHandler, true);
            escHandler = null;
        }
        return true;
    }

    window.CoopTutorial = Object.freeze({
        STEPS: COOP_STEPS,
        open: openCoopTutorial,
        close: closeCoopTutorial,
        hasSeen,
        markSeen,
        isOpen: () => {
            const el = document.getElementById('coop-tutorial-overlay');
            return Boolean(el && !el.classList.contains('hidden') && el.style.display !== 'none');
        }
    });

    window.UI = window.UI || {};
    window.UI.openCoopTutorial = openCoopTutorial;
    window.UI.closeCoopTutorial = closeCoopTutorial;
})();
