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
    version: '15.67',
    datum: '2026-11-24',
    title: 'Monat 3 Abschluss · Belebte Städte, Karawanen-Kurs & Wetter-/Wind-Audio',
    punkte: [
      'Belebte Städte & Patrouillen (`src/game/game_town_hub.js`, `game_map.js`, `game_render.js`, `world3d/overworld_stage.js`): Wachen, Händler und Bürger patrouillieren nun sichtbar in 2D und 3D durch Rusty Springs, Oase Neu-Arroyo und die Stahl-Zitadelle.',
      'Karawanen-Kurs & Weltkarten-Anzeige (`src/game/game_world_gen.js`, `src/ui/ui_view_world.js`): `WorldGen.getCaravanRouteStatus` zeigt das nächste Karawanen-Etappenziel samt Restzeit direkt auf der Weltkarte.',
      'Wetter-, Wind- & Stadt-Audioebenen (`src/ui/ui_settings.js`): `PipAudio.tickAmbience` ergänzt WebAudio-Synth-Schichten für `wind_gust` bei Staubwind (`dust`), `wind_breeze`, nächtliches Zirpen (`night_crickets`) und Stadt-Gemurmel (`town_chatter`).'
    ]
  },
  {
    version: '15.66',
    datum: '2026-11-24',
    title: 'Monat 3 · Lebendige Welt & Atmosphäre 2.0 (Tag-/Nacht-Ökologie)',
    punkte: [
      'Biolumineszente Sporen & Taschenlampen-Nachtbonus (`src/game/game_terrain.js`, `game_render.js`, `world3d/overworld_stage.js`, `src/ui/ui_input.js`): In Wald-, Sumpf- und Ödland-Sektoren spawnen nun leuchtende Sporen-Cluster (`biolum_spores`), die im Taschenlampen-Kegel und bei Nacht kräftig aufglühen und beim Ernten nachts extra `Nukleares Material`, `+14 KK` sowie `+18 XP` liefern.',
      'Wildnis-Lagerfeuer-Begegnungen (`wild_campfire`): Zufällige Späher-Lagerfeuer in der Wildnis wärmen Verletzte auf (`+18 TP`, `-15 RAD`), teilen Proviant (`Oasen-Kräutertee` / `Gecko-Steak`) und decken die umliegende Sektorkarte auf (`+12 XP`) – in 2D und 3D direkt interaktiv.',
      'Nachtaktive Mutanten-Ökologie (`src/game/game_map.js`): Nachtaktive Raubtiere (`Ghul`, `Nachtpirscher`, `Rad-Skorpion`, `Yao Guai`, `Todeskralle`) pirschen nachts mit erweiterter Wahrnehmung (`+1` Feld `aggroRange`), während tagaktive Kleintiere nachts scheuer bleiben (`-1` Feld).'
    ]
  },
  {
    version: '15.65',
    datum: '2026-11-24',
    title: 'Monat 2 · Granaten-Wurfbogen, Projektil-Flugbahnen & Gegner-Taktik',
    punkte: [
      'Granaten-Wurfbogen & AoE-Splash: `VatsSystem.getGrenadePreview()` skaliert Wurfweite & Splash (`40 %` gegen bis zu 2 nahe Kreaturen); Beams zielen direkt per `--vats-ang`, Granaten zeichnen `.vats-vfx-arc`.',
      'Dynamische Gegner-Taktik: Nicht-Boss-Gegner unter `<= 28 % TP` weichen einmalig `+2` Felder zurück in Deckung (`-12 %` Treffer, blockiert bei Bein-Verkrüppelung); agile Gegner flankieren.'
    ]
  },
  {
    version: '15.64',
    datum: '2026-11-24',
    title: 'Monat 1/2 · 3D-Schieberegler, weiches Abbremsen, Reichweiten & Deckung',
    punkte: [
      '3D-Schieberegler & Abbremsen: Stick-Totzone (`6–24 px`), `10 %`-Empfindlichkeitsregler und Ease-Out-Quart-Auslauf in 2D/3D.',
      'V.A.T.S.-Reichweiten & Deckung: Schrot stark nah (`1–2`), Präzision fern (`3+`); Terrain-Deckung (`-12 %` bis `-20 %` Feindtreffer).'
    ]
  },
  {
    version: '15.63',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-Mesh-/Textur-Pooling, 50+ FPS & PWA-Update-Flow',
    punkte: [
      '`FxMeshPool` & `radCloudGroup`: Recycelt Schrittstaub-, Funken-, Sporen- & Regen-Meshes und spart Per-Frame-Allokationen ein.',
      'PWA-Update-Flow & 2D/3D-Wechsel: Network-First für `build.json`/`manifest.webmanifest`, `SKIP_WAITING` und sauberes WebGL-Context-Unmounting.'
    ]
  },
  {
    version: '15.62',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-/Touch-Ergonomie, Gegner-Sichtbarkeit & Ruinen-Tooltips',
    punkte: [
      '3D-Touch-Ergonomie: Einstellbare Empfindlichkeit (`50–200 %`), Y-Umkehr, 3 Totzonen, Safe-Area-Schutz & `#world3d-ctrl-btn`.',
      'Gegner-Verfolgung & Tooltips: Klare Log-Meldungen bei Entdeckung/Spurverlust sowie Tooltips für Hausruinen (`#`) und Straßen (`=`).'
    ]
  },
  {
    version: '15.61',
    datum: '2026-11-24',
    title: 'Fraktions-Endgame-Quests, 3D-Dungeon-Anomalien, Plasma-Relais & Coop 2.0',
    punkte: [
      '6 Fraktions-Quests (`guild`, `oasis`, `steel`) mit Ehrentiteln, `plasma_relay`, Dungeon-Anomalien & `#hud-anomaly-badge`.',
      'Coop 2.0 Boss-Phasen (`⚡ SCHWACHSTELLE`, `💨 AUSWEICHEN`), Trupp-Kombo und 3D-Browser-Cache (`pipboy3000-3d-*`) mit Shader-Warmup.'
    ]
  },
  {
    version: '15.60',
    datum: '2026-11-24',
    title: 'Monat 3 · app.js Code-Splitting, Wiki-Lazy-Chunk & PWA-Polish',
    punkte: [
      'Ödland-Handbuch als Lazy-Chunk `wiki.js` und älteres Änderungsprotokoll in `patch_notes_archive.js` ausgelagert (> 200 kB Entlastung).',
      'Arcade-Portal & PWA: `pageshow`-Reset, Live-Offline-Status, Prefetch, Manifest-Shortcuts & `SKIP_WAITING`.'
    ]
  },
  {
    version: '15.00',
    datum: '2026-11-24',
    title: 'Großes Content-, Inventar-, Upgrade- & Modding-Update (4-stelliges Versionsschema)',
    punkte: [
      'Inventar-Gruppierung in 10 Sektionen, 9 Filter-Tabs & 4 Sortiermodi (inkl. Desktop-Dock).',
      'Massiver Content-Ausbau: 14 neue Waffen, 12 Rüstungsteile (`ranger`, `synth`, `t51_power`), 6 Upgrade-Materialien, 21 Rezepte & 42 neue Icons.',
      '`EquipmentUpgrade` `+1..+5`, `WeaponMods.MAX_MODS = 4`, `ArmorMods.MAX_MODS = 3` und 4-stelliges Versionsschema (`15.00`).'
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
