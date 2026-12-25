// Patch-Notizen: was die letzte Version geaendert hat, lesbar im Spiel.
//
// Vorbild sind IronPath/patch-notes.mjs und
// tiny-tycoon-towns/src/patch-notes.mjs. Beide zeigen denselben Aufbau:
// veroeffentlichte Wellen und offene Punkte getrennt, jeder Eintrag mit
// Kennung, Titel und Zeilen. Dieses Projekt hat dafuer bisher nur
// docs/change.log gebraucht - eine Markdown-Datei im Repo, die der Spieler im
// Spiel nie sieht. Ein Update ohne sichtbare Begruendung ist aber genau das,
// was als "was hat sich geaendert?" zurueckkam.
//
// Regeln, die diese Datei einhaelt:
//
//   * nur Darstellung. Kein Netzwerk, kein Spielstand, keine Konten. Wenn die
//     Datei nicht laedt, bricht nichts anderes;
//   * jeder Eintrag ist auf Deutsch. Das Spiel ist einsprachig deutsch; eine
//     zweite Sprache waere hier eine Behauptung, die niemand prueft;
//   * veroeffentlicht und offen bleiben getrennt. Eine gruene Testsuite ist
//     keine Abnahme am Geraet, und eine Abnahme hier waere erfunden;
//   * der oberste Eintrag traegt die Version aus `shell/Version`. Genau das
//     prueft tools/patch.mjs check - sonst zeigt das Fenster "NEU" fuer etwas,
//     das die Datei nicht hergibt.
window.GameData = window.GameData || {};

// Was noch offen ist. Diese Liste ist die ehrliche Gegenseite zu den
// veroeffentlichten Eintraegen und bleibt bestehen, bis es erledigt ist.
window.GameData.offenePunkte = [
    'Geräteabnahme: die Ansichten wurden im Browser mit Test-Doubles und als gerenderte Bilder geprüft, nicht auf einem echten Telefon.'
];

// Veroeffentlichte Versionen, neueste zuerst. Nach jedem echten Release wird
// hier ein Eintrag ergaenzt - mit dem, was tatsaechlich ausgeliefert wurde,
// nicht mit dem, was geplant war.
window.GameData.RELEASED_PATCHES = [
  {
    version: '15.73',
    datum: '2026-11-24',
    title: 'Monat 9 · Seasons, Ödland-Modifikatoren & Run-Chronik',
    punkte: [
      'Freiwillige Saison-Modifikatoren bei der Charaktererstellung (`❄️ Radioaktiver Winter` +30 % XP / +40 % RAD / -1 Sicht / mehr RAD-Stürme, `🔧 Nur Rohrwaffen` +25 % XP / +25 % Rohr-DMG / Waffen-Filter, `🦴 Eiserner Plünderer` +20 % XP / +15 % Beute / -20 % Heilung).',
      'Saison-Trophäen (`🏅 WINTER-TROPHÄE`, `🏅 ROHR-MEISTER`, `🏅 PLÜNDERER-KRONE`) & Überlebenstage in Vault Legends (`🏅 SEASON`-Filter) sowie kompakte Run-Chronik zum Teilen und Vergleichen im Status-Tab & Freunde-Menü.'
    ]
  },
  {
    version: '15.72',
    datum: '2026-11-24',
    title: 'Monat 8 · Koop-Dungeons, 2-Spieler-Terminals, Direkthandel & Boss-Rollen',
    punkte: [
      '2-Spieler-Terminal-Mechanik (`holdDungeonTerminal` / `breachDungeonTerminal`): Ein Spieler hält die Schleuse 12 s offen, der Partner rückt durch — deaktiviert das E3-Boss-Schild & gewährt Tresor-Bonus.',
      'Koop-Boss-Rollen im V.A.T.S. (`taunt` Aggro ziehen, `mark` Schwachstelle [4] +40 % DMG / +25 % Hit markieren, `teamHeal` Team-Heilung) sowie direkter Stapel-Handel am Lagerfeuer & in der Stadt.'
    ]
  },
  {
    version: '15.71',
    datum: '2026-11-24',
    title: 'Monat 7 · Koop-Produktivabnahme & Stabile Übergänge',
    punkte: [
      'Sichere Namensfreigabe (`Social.freigebenName` bei Slot-Löschung/Permadeath), `CoopSaveGuard`-Release bei Recovery & Biom-Parität (`glassed_crater`/`flooded_valley`).',
      'Echtzeit-Host-Disconnect-Meldungen im Pip-Boy-Stil, automatische Gast-Wiederherstellung und saubere Sektorwechsel-Synchronisation.'
    ]
  },
  {
    version: '15.70',
    datum: '2026-11-24',
    title: 'Monat 6 · Neue Biome, Rost-Mutant & Umwelt-Rätsel',
    punkte: [
      'Zwei Spezial-Biome (`glassed_crater` mit Hitzewellen/`+15%` Energie-DMG & `flooded_valley` mit Industrie-Stegen `+`) sowie neuer Gegner `rustMutant`.',
      'Drei mehrstufige Umgebungsrätsel (`power_generator`→`energy_cache`, `sluice_valve`→`sluice_depot`, `signal_relay`→`signal_cache`) samt UV-Scanner-Ortung.'
    ]
  },
  {
    version: '15.69',
    datum: '2026-11-24',
    title: 'Monat 5 · Begleiter-Tiefe, Ausrüstungsslots & Lebendige Fraktionen',
    punkte: [
      'Begleiter-Ausrüstung, Lagerfeuer-Dialoge & Quests (`CompanionSystem`): Waffen-/Rüstungsslots, `talkAtCampfire` & 3 Quests (`q_bond_rex/ede/boone`).',
      'Lebendige Fraktionen (`CityReputation`): Eskort-, Schmuggel- & Sabotage-Aufträge steigern Sektor-Kontrolle (`50%+` -10% Rabatt, `75%+` Eliteware).'
    ]
  },
  {
    version: '15.68',
    datum: '2026-11-24',
    title: 'Monat 4 · Handwerk 2.0, Spezial-Munition, Bauplan-Jagd & UV-Scanner',
    punkte: [
      'Spezial-Munition (`AP`, `EMP`, `BRAND`) an der Werkbank craftbar & im V.A.T.S. umschaltbar; Baupläne in Truhen & Verstecken.',
      'UV-/Scanner (`FlashlightSystem` Stufe 3–4) markiert Verstecke/Fallen in 2D/3D; 1-Tap-Waffenwechsel in `#hud-quickbar`.'
    ]
  },
  {
    version: '15.67',
    datum: '2026-11-24',
    title: 'Monat 3 · Belebte Städte, Karawanen-Kurs & Wetter-Audio',
    punkte: [
      'Stadt-Patrouillen (`TownHub.stepPatrols`) in 2D/3D, Karawanen-Etappen auf der Weltkarte & `PipAudio.tickAmbience`.'
    ]
  },
  {
    version: '15.66',
    datum: '2026-11-24',
    title: 'Monat 3 · Tag-/Nacht-Ökologie (Sporen, Lagerfeuer & Mutanten)',
    punkte: [
      'Biolumineszente Sporen (`biolum_spores`), Wildnis-Lagerfeuer (`wild_campfire`) & nachtaktive Jäger (`+1` Aggro).'
    ]
  },
  {
    version: '15.00',
    datum: '2026-11-24',
    title: 'Content-, Inventar-, Upgrade- & Modding-Update',
    punkte: [
      '10 Inventar-Sektionen, 14 Waffen, 12 Rüstungsteile, `EquipmentUpgrade` `+1..+5`, 4 Waffen-Mods & 4-stelliges Versionsschema.'
    ]
  }

];

// ---------------------------------------------------------------------------
// Das Fenster im Spiel.
//
// Vorbild: createPatchNotes() in IronPath/patch-notes.mjs. Zwei Reiter
// (veroeffentlicht / offen), gebaut aus den Daten oben - kein Markdown, kein
// Netzwerk. Die Markup-Huelle steht in index.html, damit hier nur Logik steht.
// ---------------------------------------------------------------------------
window.UI = window.UI || {};

window.GameData.loadPatchArchive = function() {
    if (Array.isArray(window.GameData.PATCH_ARCHIVE)) {
        return Promise.resolve(window.GameData.PATCH_ARCHIVE);
    }
    if (window.GameData._patchArchivePromise) {
        return window.GameData._patchArchivePromise;
    }
    if (typeof document === 'undefined' || !document.head) {
        return Promise.resolve([]);
    }
    const build = (document.querySelector('meta[name="pipboy-build"]') || {}).content || '';
    const src = 'patch_notes_archive.js' + (build ? '?v=' + encodeURIComponent(build) : '');
    window.GameData._patchArchivePromise = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve(Array.isArray(window.GameData.PATCH_ARCHIVE) ? window.GameData.PATCH_ARCHIVE : []);
        s.onerror = () => resolve([]);
        document.head.appendChild(s);
    });
    return window.GameData._patchArchivePromise;
};

window.UI.loadOlderPatchNotes = function() {
    const btn = document.getElementById('btn-load-patch-archive');
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'LADE ARCHIV…';
    }
    return window.GameData.loadPatchArchive().then(() => {
        if (typeof UI.showPatchNotes === 'function') UI.showPatchNotes('veroeffentlicht');
    });
};

window.UI.showPatchNotes = function(reiter) {
    if (typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
        if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
        return;
    }
    const overlay = document.getElementById('patch-notes-overlay');
    const inhalt = document.getElementById('patch-notes-content');
    if (!overlay || !inhalt) return;
    // Absichtlich UI. statt this.: die Funktion wird auch ungebunden
    // aufgerufen (z. B. als Callback-Referenz). Ohne Bindung waere `this`
    // undefined bzw. window - dann bliebe das Fenster in #pipboy-case
    // haengen und deckte den Header zu.
    if (typeof UI.schliesseMenueUndUnterfenster === 'function') {
        UI.schliesseMenueUndUnterfenster('patch-notes-overlay');
    } else if (typeof UI.els === 'object' && UI.els && UI.els.navMenu) {
        UI.els.navMenu.classList.add('hidden');
        UI.els.navMenu.style.display = 'none';
    }
    if (typeof UI.haengeFensterEin === 'function') UI.haengeFensterEin(overlay);
    if (typeof UI._trapEigeneOverlays === 'function') UI._trapEigeneOverlays();
    overlay.onclick = (e) => { if (e.target === overlay && typeof UI.hidePatchNotes === 'function') UI.hidePatchNotes(); };
    if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = true;

    const tab = reiter === 'offen' ? 'offen' : 'veroeffentlicht';
    const archiv = Array.isArray(window.GameData.PATCH_ARCHIVE) ? window.GameData.PATCH_ARCHIVE : null;
    const eintraege = (window.GameData.RELEASED_PATCHES || []).concat(archiv || []);
    const offen = window.GameData.offenePunkte || [];
    const build = (document.querySelector('meta[name="pipboy-build"]') || {}).content || '?';

    const kopf = `
        <div class="flex items-center justify-between border-b-2 border-green-800 pb-2 mb-3">
            <div>
                <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase">Vault-Tec // Änderungsprotokoll</div>
                <h2 class="text-3xl font-bold text-[#39ff14] glow-text leading-none mt-1">PATCH-NOTIZEN</h2>
            </div>
            <div class="text-right text-sm text-green-600">
                <div>INSTALLIERT</div>
                <div class="text-[#39ff14] font-bold text-lg leading-none">v${build}</div>
            </div>
        </div>
        <div class="flex border-b-2 border-green-800 mb-3">
            <button onclick="UI.showPatchNotes('veroeffentlicht')" class="flex-1 py-2 uppercase tracking-widest text-lg ${tab === 'veroeffentlicht' ? 'bg-[#39ff14] text-black font-bold' : 'bg-[#001100] text-green-600 hover:text-green-300'}">VERÖFFENTLICHT</button>
            <button onclick="UI.showPatchNotes('offen')" class="flex-1 py-2 uppercase tracking-widest text-lg ${tab === 'offen' ? 'bg-[#39ff14] text-black font-bold' : 'bg-[#001100] text-green-600 hover:text-green-300'}">NOCH OFFEN</button>
        </div>
    `;

    let rumpf = '';
    if (tab === 'veroeffentlicht') {
        rumpf = eintraege.map((eintrag, index) => {
            const aktuell = index === 0;
            const punkte = (eintrag.punkte || []).map(p => `<li class="mb-1 leading-snug">${p}</li>`).join('');
            const offenePunkte = (eintrag.offen || []).map(p => `<li class="mb-1 leading-snug">${p}</li>`).join('');
            return `
                <article class="border border-green-800 bg-[#001100]/60 p-3 mb-3 ${aktuell ? 'border-l-4 border-l-[#39ff14]' : ''}">
                    <div class="flex items-baseline justify-between gap-2 mb-1">
                        <span class="text-sm text-green-700 tracking-widest">v${eintrag.version} · ${eintrag.datum}</span>
                        ${aktuell ? '<span class="text-[10px] bg-[#39ff14] text-black px-1 font-bold tracking-widest">NEU</span>' : ''}
                    </div>
                    <h3 class="text-xl font-bold text-[#39ff14] leading-tight mb-2">${eintrag.title}</h3>
                    <ul class="text-base text-green-300 list-none">${punkte}</ul>
                    ${offenePunkte ? `<div class="mt-2 pt-2 border-t border-green-900/60"><div class="text-[10px] tracking-[0.2em] text-yellow-600 uppercase mb-1">Dabei aufgefallen</div><ul class="text-sm text-yellow-200/80 list-none">${offenePunkte}</ul></div>` : ''}
                </article>
            `;
        }).join('');
        if (!archiv) {
            rumpf += `
                <div class="mt-2 mb-3 text-center">
                    <button id="btn-load-patch-archive" type="button" onclick="UI.loadOlderPatchNotes()" class="w-full py-2 px-3 border border-green-700 bg-[#001400] text-[#39ff14] hover:bg-green-950/60 font-mono text-sm tracking-widest uppercase">
                        📜 ÄLTERE PATCH-NOTIZEN LADEN (v11–v15.59)
                    </button>
                </div>
            `;
        }
    } else {
        rumpf = `
            <div class="border border-yellow-800 bg-[#0f0f00]/60 p-3">
                <div class="text-[10px] tracking-[0.3em] text-yellow-600 uppercase mb-2">Bekannt und nicht behoben</div>
                <ul class="text-base text-yellow-200/90 list-none space-y-2">
                    ${offen.map(punkt => `<li class="flex gap-2"><span class="text-yellow-500">▸</span><span>${punkt}</span></li>`).join('')}
                </ul>
            </div>
        `;
    }

    inhalt.innerHTML = kopf + rumpf;
    overlay.style.display = 'flex';
    overlay.classList.remove('hidden');
};

window.UI.hidePatchNotes = function() {
    const overlay = document.getElementById('patch-notes-overlay');
    if (overlay) { overlay.classList.add('hidden'); overlay.style.display = 'none'; }
    if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = false;
};
