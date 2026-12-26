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
            rolleHost: 'Als Gastgeber teilst du Welt, Sektor, Gegner, Truhen und Koop-Dungeons. Dein Fortschritt läuft direkt weiter.',
            rolleGast: 'Als Gast bringst du deinen eigenen Helden (Level, S.P.E.C.I.A.L., Inventar & Waffen) mit; dein Heimatstand bleibt in der Cloud geschützt!',
            text: 'Zu zweit erkundet ihr denselben Sektor in Echtzeit, stimmt Kartenwechsel ab, handelt Items, öffnet Truhen und kämpft gemeinsam im V.A.T.S.',
            diagramm: () => `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"><div class="border border-yellow-600/80 bg-yellow-950/20 p-2"><div class="text-yellow-300 font-bold">👑 GASTGEBER</div><div class="text-green-200/90">Welt, Kämpfe &amp; Dungeons</div></div><div class="border border-cyan-500/80 bg-cyan-950/20 p-2"><div class="text-cyan-300 font-bold">🧳 GAST</div><div class="text-green-200/90">Eigener Held · Cloud-Schutz</div></div></div>`,
            tipp: 'Ein Koop-Team besteht immer aus genau 2 Spielern (Gastgeber + Gast).'
        },
        {
            id: 'einladung',
            kurz: '2 · Einladen',
            titel: 'FREUNDE FINDEN & EINLADEN (3-MINUTEN-FRIST)',
            rolleHost: 'Öffne FREUNDE und tippe beim Online-Partner auf „KOOP STARTEN“ — die Einladung gilt exakt 3 Minuten (180s).',
            rolleGast: 'Bei Einladung erscheint oben „📡 KOOP-EINLADUNG“ (und „K“ am Menü). Du kannst sofort oder innerhalb von 3 Minuten (180s) beitreten.',
            text: 'Beide Spieler müssen online angemeldet und über ihre Charakternamen befreundet sein.',
            diagramm: () => `<div class="border border-cyan-400 bg-[#02141a] p-2 text-xs font-mono flex justify-between items-center gap-2"><span class="text-cyan-300 font-bold">📡 KOOP-EINLADUNG (3m)</span><span><span class="px-1.5 py-0.5 border border-cyan-400 text-cyan-200">BEITRETEN</span> <span class="px-1.5 py-0.5 border border-red-500 text-red-200">ABLEHNEN</span></span></div>`,
            tipp: 'Nach 12s Auto-Hide wartet die Einladung weiter unter MENÜ → FREUNDE.'
        },
        {
            id: 'beitritt',
            kurz: '3 · Beitritt',
            titel: 'SICHERER BEITRITT & CLOUD-SCHUTZ',
            rolleHost: 'In der Wartezeit kannst du bereits über „📻 KOOP-FUNK“ schreiben; der Gast spawnt direkt in deinem Sektor.',
            rolleGast: 'Vor „BEITRETEN“ darf kein Kampf/Dungeon laufen. Dein Heimatstand wird sicher in der Cloud eingefroren und beim Ausstieg wiederhergestellt.',
            text: 'Solo-Popups und Autosaves pausieren während des Übergangs automatisch, sodass kein Spielstand verloren geht.',
            diagramm: () => `<div class="border border-green-800 bg-black/75 p-2 text-[11px] font-mono text-green-300">1. Heimatstand sichern ➔ 2. Cloud-Abgleich ➔ 3. Host-Sektor laden ➔ 4. Aktiv!</div>`,
            tipp: 'Offline-Charaktere können keinen Online-Koop betreten.'
        },
        {
            id: 'seitenleiste',
            kurz: '4 · Funk & Ping',
            titel: 'KOOP-SEITENLEISTE, FUNK & TAKTIK-PING',
            rolleHost: 'Rechts sitzt „‹ KOOP 🟢“ mit Partner-TP, Waffe, Distanz, Taktik-Ping, Handel, Sektorwechsel & Dungeon-Start.',
            rolleGast: 'Über „‹ KOOP 🟢“ siehst du Werte & Distanz des Gastgebers, sendest Funk-Nachrichten und markierst Ziele per „📍 PING“.',
            text: 'Die Seitenleiste klappt schmal an den rechten Rand; neue Funk-Nachrichten erscheinen als Banner an der Lasche.',
            diagramm: () => `<div class="border border-cyan-700/80 bg-[#02100a] p-2 text-[11px] font-mono flex flex-wrap justify-between gap-2"><span class="text-yellow-300 font-bold">KOOP · 🟢 SYNC</span><span class="text-cyan-300">📍 PING · 🤝 HANDEL · 📻 KOOP-FUNK</span></div>`,
            tipp: 'Ampel: 🟢 SYNC (stabil), 🟡 RECONNECT, 🔴 OFFLINE.'
        },
        {
            id: 'laufen_handel',
            kurz: '5 · Beute & Handel',
            titel: 'GEMEINSAM ERKUNDEN, TRUHEN & HANDELN',
            rolleHost: 'Truhen (X) gehören dem Öffner und verschwinden synchron für beide. Über „HANDEL“ tauscht ihr Items & Kronkorken.',
            rolleGast: 'Auch du öffnest Truhen (X) atomar. Über „HANDEL“ legt ihr Items/KK ins Angebot — erst beidseitige Bestätigung tauscht.',
            text: 'TRUHEN und HANDEL arbeiten atomar ohne Verdopplung oder Verlust.',
            diagramm: () => `<div class="grid grid-cols-2 gap-2 text-[11px] font-mono"><div class="border border-green-700 p-2 text-green-200"><b class="text-[#39ff14]">📦 TRUHEN (X)</b><br>Atomare Gutschrift</div><div class="border border-cyan-600 p-2 text-green-200"><b class="text-cyan-300">🤝 HANDEL</b><br>Beidseitig bestätigt</div></div>`,
            tipp: 'Tauscht vor schweren Bossen Munition, Stimpacks oder RadAway!'
        },
        {
            id: 'sektorwechsel',
            kurz: '6 · Sektorwechsel',
            titel: 'GEMEINSAMER SEKTORWECHSEL (10×10 WELT)',
            rolleHost: 'Am Sektorrand oder über „SEKTOR ▸“ schlägst du den Nachbarsektor vor; erst nach Zustimmung reist ihr weiter.',
            rolleGast: 'Auch als Gast kannst du am Sektorrand oder per „SEKTOR ▸“ einen Kartenwechsel vorschlagen.',
            text: 'Im SEKTORWECHSEL bleibt das Team immer zusammen; bei Ablehnung bleiben beide im aktuellen Sektor.',
            diagramm: () => `<div class="border border-cyan-500/80 bg-[#021216] p-2 text-[11px] font-mono text-green-200"><b class="text-cyan-300">🧭 SEKTORWECHSEL</b> — Gemeinsam wechseln oder ablehnen</div>`,
            tipp: 'Während der Übertragung sind Lauf-Eingaben kurz gesperrt.'
        },
        {
            id: 'kampf_dungeon',
            kurz: '7 · Kampf & Dungeon',
            titel: 'GEMEINSAMER V.A.T.S.-KAMPF & KOOP-DUNGEONS',
            rolleHost: 'Als Gastgeber startest du „GEMEINSAMER KAMPF“ oder einen 3-Ebenen-Koop-Dungeon (Supermarkt, Höhle, Militärbunker, Raider, Turm).',
            rolleGast: 'Bei Kampf- oder Dungeon-Start öffnet sich automatisch das gemeinsame V.A.T.S. — ihr wechselt euch Runde für Runde ab!',
            text: 'Wählt Körperteile (KOPF, KÖRPER, BEINE) oder HEILEN, PARTNER HEILEN, DECKUNG (-25 % Treffer, -35 % DMG) & FLUCHT.',
            diagramm: () => `<div class="border border-green-700 bg-black/80 p-2 text-[11px] font-mono space-y-1"><div class="text-[#39ff14] font-bold">🎯 DEIN ZUG · V.A.T.S. &amp; 🏰 3-Ebenen-Koop-Dungeon</div><div class="text-cyan-300">HEILEN · PARTNER HEILEN · DECKUNG · FLUCHT</div></div>`,
            tipp: 'Mit „PARTNER HEILEN“ rettest du dem Partner mit deinem eigenen Stimpack das Leben!'
        },
        {
            id: 'verlassen_hilfe',
            kurz: '8 · Ende & Hilfe',
            titel: 'SAUBER VERLASSEN, WIEDERHERSTELLUNG & BUG-REPORT',
            rolleHost: 'Über „KOOP VERLASSEN“ beendest du die Sitzung sauber; der Gast kehrt sofort sicher in seine Heimatwelt zurück.',
            rolleGast: 'Über „KOOP VERLASSEN“ kehrst du heim. Nach Verbindungsabbruch/Reload löst „⚠ GAST-WIEDERHERSTELLUNG“ in der Charakterwahl die Sperre.',
            text: 'EXP-Leiste 1s halten (Strg+Shift+B) oder „🐞 BUG SENDEN“ sendet jederzeit einen Bug-Report samt Screenshot.',
            diagramm: () => `<div class="border border-yellow-600/80 bg-yellow-950/20 p-2 text-[11px] font-mono text-green-200"><b class="text-yellow-300">🛡️ SCHUTZNETZ:</b> KOOP VERLASSEN · GAST-WIEDERHERSTELLUNG · BUG SENDEN</div>`,
            tipp: 'Dieses Koop-Tutorial öffnest du jederzeit über FREUNDE, WIKI, AUFGABEN oder „❓ HILFE“.'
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

        const btnCls = (on, cOn, cOff) => `px-2 py-0.5 text-xs font-mono border ${on ? cOn : cOff}`;
        overlay.innerHTML = `<div data-coop-interactive="1" class="pip-modal-box max-w-2xl w-full h-full max-h-full flex flex-col gap-2 overflow-hidden border-2 border-cyan-400">
<div class="pip-header flex items-center justify-between gap-2 shrink-0 border-b border-cyan-800 pb-1.5">
<div class="min-w-0"><div class="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">VAULT-TEC // KOOP</div><h2 class="pip-title text-cyan-300 leading-tight">🤝 KOOP-TUTORIAL (${activeStep + 1}/${total})</h2></div>
<button type="button" id="coop-tut-close-top" data-coop-interactive="1" class="action-button pip-back-btn border-cyan-500 text-cyan-300">✕</button>
</div>
<div class="w-full h-2 bg-black border border-cyan-800 shrink-0 overflow-hidden"><div id="coop-tut-progress" class="h-full bg-cyan-400" style="width:${pct}%"></div></div>
<div id="coop-tut-nav-pills" class="flex gap-1 overflow-x-auto custom-scroll pb-1 shrink-0">${COOP_STEPS.map((s, idx) => `<button type="button" data-coop-interactive="1" data-coop-tut-step="${idx}" class="px-2 py-1 text-[11px] font-mono whitespace-nowrap border shrink-0 ${idx === activeStep ? 'border-cyan-300 bg-cyan-400 text-black font-bold' : 'border-cyan-900 bg-black/70 text-cyan-400'}">${s.kurz}</button>`).join('')}</div>
<div class="flex-1 min-h-0 overflow-y-auto custom-scroll pr-1 space-y-2.5">
<div class="border border-cyan-700/80 bg-[#020d10] p-2.5 space-y-1.5">
<h3 id="coop-tut-step-title" class="text-xl font-vt323 text-yellow-300 tracking-wider leading-tight">${step.titel}</h3>
<p id="coop-tut-step-text" class="text-sm text-green-100 leading-relaxed">${step.text}</p>
</div>
<div class="border border-green-800 bg-black/75 p-2 space-y-1.5">
<div class="flex flex-wrap items-center justify-between gap-2 border-b border-green-900/70 pb-1">
<span class="text-[11px] font-mono uppercase text-green-400 font-bold">PERSPEKTIVE:</span>
<div class="flex gap-1.5">
<button type="button" id="coop-tut-role-host" data-coop-interactive="1" class="${btnCls(activeRole === 'host', 'border-yellow-400 bg-yellow-400 text-black font-bold', 'border-yellow-800 text-yellow-300')}">👑 GASTGEBER</button>
<button type="button" id="coop-tut-role-guest" data-coop-interactive="1" class="${btnCls(activeRole === 'guest', 'border-cyan-300 bg-cyan-300 text-black font-bold', 'border-cyan-800 text-cyan-300')}">🧳 GAST</button>
</div>
</div>
<p id="coop-tut-role-text" class="text-sm leading-relaxed ${activeRole === 'host' ? 'text-yellow-200' : 'text-cyan-200'}">${activeRole === 'host' ? step.rolleHost : step.rolleGast}</p>
</div>
<div id="coop-tut-diagram">${step.diagramm()}</div>
<div class="border-l-2 border-yellow-500 bg-yellow-950/20 px-2.5 py-1.5 text-xs font-mono text-yellow-200">💡 ${step.tipp}</div>
</div>
<div class="flex items-center justify-between gap-2 pt-2 border-t border-cyan-900 shrink-0">
<button type="button" id="coop-tut-prev" data-coop-interactive="1" class="action-button px-3 py-1.5 text-xs border-green-700 text-green-300 ${isFirst ? 'opacity-40 cursor-not-allowed' : ''}" ${isFirst ? 'disabled' : ''}>◄ ZURÜCK</button>
<button type="button" id="coop-tut-next" data-coop-interactive="1" class="action-button flex-1 py-1.5 text-sm font-bold border-cyan-400 text-cyan-300">${isLast ? '✔ VERSTANDEN & SCHLIESSEN' : 'WEITER ►'}</button>
</div>
</div>`;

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
    window.CombatViewsLoaded = true;
})();
