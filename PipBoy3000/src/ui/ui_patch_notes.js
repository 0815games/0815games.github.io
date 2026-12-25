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
    title: 'Monat 2 · Granaten-Wurfbogen & Flächenschaden, Projektil-Flugbahnen & Gegner-Taktik',
    punkte: [
      'Granaten-Wurfbogen, Flächenschaden & gezielte Projektil-Flugbahnen (`src/game/game_combat.js`, `src/ui/ui_view_combat.js`, `shell/style.css`): `VatsSystem.getGrenadePreview()` berechnet Granaten- & AoE-Splash-Schaden (inkl. `40 %` Flächenschaden auf bis zu 2 benachbarte Sektor-Kreaturen in `useCombatItem`); V.A.T.S.-Waffenbeams zielen nun direkt auf die getroffene Ziel-Koordinate und Granaten zeichnen einen gestrichelten Parabel-Wurfbogen (`vats-vfx-arc`).',
      'Dynamische Gegner-Taktik: Rückzug bei kritischen TP & Flankieren (`src/game/game_combat.js`, `src/ui/ui_view_combat.js`): Nicht-Boss-Gegner unter `<= 28 % TP` ziehen sich einmalig um `+2` Felder zurück und gehen kurz in Deckung (`-12 %` V.A.T.S.-Treffer, solange ihre Beine/Flügel nicht verkrüppelt sind); agile Gegner können starke Terrain-Deckung des Spielers flankieren.'
    ]
  },
  {
    version: '15.64',
    datum: '2026-11-24',
    title: 'Monat 1 Abschluss & Monat 2 Start · Schieberegler, weiches Abbremsen, Waffen-Reichweite & Deckung',
    punkte: [
      '3D-Schieberegler & weicheres Abbremsen (`src/ui/ui_settings.js`, `ui_input.js`, `game_render.js`, `world3d/overworld_stage.js`): Stick-Totzone jetzt stufenlos von `6–24 px` per Schieberegler `#settings-3d-deadzone-range` (plus Schnellwahl-Buttons `ENG`/`NORMAL`/`WEIT`) und Kamera-Empfindlichkeit in `10 %`-Schritten; beim Anhalten dämpfen Spielfigur, Begleiter und 3D-Kamera per Ease-Out-Quart bzw. Geschwindigkeits-Auslauf weich ab.',
      'V.A.T.S.-Waffenreichweite & Terrain-Deckung (`src/game/game_terrain.js`, `game_combat.js`, `ui/ui_view_combat.js`): Schrotflinten dominieren auf `1–2` Feldern (`+25 %` DMG/`+14 %` Treffer) und verlieren auf weite Distanz, Scharfschützen-/Präzisionsgewehre glänzen ab `3+` Feldern, und benachbarte Felsen (`^`), Ruinen (`#`), Barrikaden (`w`/`C`) oder Bäume (`t`) geben sichtbare Terrain-Deckung (`-12 %` bis `-20 %` Feindtreffer).'
    ]
  },
  {
    version: '15.63',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-Mesh-/Textur-Pooling, 50+ FPS-Feinschliff & PWA-Update-Flow',
    punkte: [
      '3D-Mesh-/Textur-Pooling & 50+ FPS-Optimierung (`src/game/world3d/perf_manager.js`, `gfx_pipeline.js`, `palette.js`, `overworld_stage.js`, `world3d_engine.js`): Neuer `FxMeshPool` recycelt Schrittstaub-, Funken-, Sporen- und Regenspritzer-Meshes statt pro Frame neue Geometrien/Materialien anzulegen; Kontaktschatten (`createContactShadowMesh`) nutzen einen gemeinsamen Textur-/Material-Cache, wandernde RAD-Wolken aktualisieren in eigener `radCloudGroup` ohne `dynamicGroup`-Neuaufbau und `_updateAtmosphere` spart Per-Frame-Color-Allokationen ein (inkl. Pool-Telemetrie in `getPerfStats()`).',
      'Sauberer PWA-Update-Flow & 2D/3D-Wechsel (`shell/sw.js`, `src/ui/ui_update.js`, `src/game/world3d_bridge.js`): Der Service Worker umgeht `build.json` konsequent per Netzwerk und lädt `manifest.webmanifest` Network-First; bei erkannten Updates stößt `ui_update.js` `reg.update()` bzw. `SKIP_WAITING` an, und `World3D.switchModeWithSaveAndReload()` entlädt WebGL-Kontexte vor 2D-Wechsel bzw. wärmt `world3d.js` beim 3D-Wechsel vor.'
    ]
  },
  {
    version: '15.62',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-/Touch-Ergonomie, Gegner-Sichtbarkeit & Hausruinen-Tooltips',
    punkte: [
      '3D-Touch-Ergonomie & Kamera-Feinjustierung (`src/ui/ui_settings.js`, `src/ui/ui_input.js`, `src/game/world3d/overworld_stage.js`, `shell/style.css`): Einstellbare 3D-Kamera-Empfindlichkeit (`50 %–200 %`), Y-Achsen-Umkehr (`invertCameraY3d`), drei wählbare Stick-Totzonen (`ENG 8px` / `NORMAL 14px` / `WEIT 22px`), haptisches Richtungs-Feedback, `safe-area-inset`-Schutz für iPhone/Android sowie der schnelle Touch-Umschalter `#world3d-ctrl-btn` direkt auf der 3D-Bühne.',
      'Gegner-Verfolgung & Hausruinen-Klarheit (`src/game/game_map.js`, `src/ui/ui_input.js`): Klare Status-Meldungen im Log, wenn Gegner dich entdecken bzw. nach Sichtverlust/Revier-Leash die Verfolgung abbrechen, plus eindeutige Karten-Tooltips für Hausruinen (`#`), alte Straßen (`=`) und verfolgende Gegner (`M`).'
    ]
  },
  {
    version: '15.61',
    datum: '2026-11-24',
    title: 'Fraktions-Endgame-Quests, 3D-Dungeon-Anomalien, Plasma-Relais & Coop 2.0 Boss-Phasen',
    punkte: [
      'Fraktions-Endgame-Quests & Ehrentitel: 6 neue Fraktions-Quests für Karawanen-Gilde (`q_faction_guild_1`/`2`), Oasen-Zirkel (`q_faction_oasis_1`/`2`) und Stählerne Bastion (`q_faction_steel_1`/`2`) mit Ausbau-Prüfung, Rufbonus und Ehrentiteln im Rathaus.',
      'Dynamische 3D-Dungeons & Plasma-Relais: Overworld-Event `plasma_relay` in Gefahrensektoren (bis zu 4× `ammo_cell` bei Sturm & +20 % EMP), Dungeon-Anomalien (`cryo_leak`, `rad_surge`, `overcharge_grid`) inkl. Schalter-Stabilisierung & `#hud-anomaly-badge`.',
      'Coop 2.0 Boss-Phasen, Trupp-Kombo & Trupp-Missionen: 3 Boss-Phasen, AoE-Telegraphs, konterbare `⚡ SCHWACHSTELLE`, `💨 AUSWEICHEN`, `DECKUNG`-Trupp-Kombo und taktische Trupp-Befehle.',
      '3D Browser-Cache & Shader-Warmup: `world3d.js` im eigenen 3D-Browser-Cache (`pipboy3000-3d-*`), Vorlade-Optionen und `renderer.compile()`-Warmup.'
    ]
  },
  {
    version: '15.60',
    datum: '2026-11-24',
    title: 'Monat 3 Teil 2 — app.js Code-Splitting, Wiki-Lazy-Chunk & Arcade-Portal-/PWA-Polish',
    punkte: [
      'Code-Splitting & schlankeres `app.js`-Initial-Bundle: Das Ödland-Handbuch lädt als eigener Lazy-Chunk `wiki.js`, und ältere Patch-Notizen liegen im nachladbaren `patch_notes_archive.js` (> 200 kB Entlastung).',
      'Arcade-Portal & PWA-Polish: Zurück-Reset per `pageshow`, Live-Offline-Status, Hintergrund-Prefetch sowie Manifest-Shortcuts, `wiki.js`-Offline-Caching & `SKIP_WAITING`.'
    ]
  },
  {
    version: '15.59',
    datum: '2026-11-24',
    title: 'Monat 3 Teil 1 — Coop-Session-Entflechtung, Coop 2.0 Taktik-Pings & Mobile-3D-CI',
    punkte: [
      'Entflechtung von `coop_session.js`: Aufteilung in `coop_hud.js`, `coop_input.js` und `coop_tactical.js` (-740 Zeilen bei gleicher API).',
      'Coop 2.0 Taktik-Pings & Trupp-Synergie: Farbcodierte 3D-Marker (`HIERHIN`, `GEFAHR`, `BEUTE`, `SCHALTER`) sowie `🤝 SYNERGIE` (+10 % V.A.T.S.-Trefferchance).',
      'Mobile-3D-E2E-Check (`tools/viewport-check.mjs`): SwiftShader-CI prüft zusätzlich Mobile-Portrait (`390x844`, DPR 2) auf Null-Überlauf.'
    ]
  },
  {
    version: '15.00',
    datum: '2026-11-24',
    title: 'Großes Content-, Inventar-, Upgrade- & Modding-Update (4-stelliges Versionsschema)',
    punkte: [
      'Inventar-Gruppierung, Filter-Tabs & Sortierung (`templates/inventory.html`, `src/ui/ui_view_inv.js`, `src/ui/ui_desktop_dock.js`): Das Inventar unterteilt Gegenstände jetzt in 10 übersichtliche Sektionen (Waffen, Rüstungsteile nach Slot, Munition, Waffen-Mods, Rüstungs-Mods, Werkstoffe, Heilmittel, Nahrung & Wasser, Bücher/Pläne, Sonstiges) mit 9 Filter-Tabs und 4 Sortiermodi (Kategorie, Name A–Z, Wert, Gewicht) – inklusive Filterleiste im Desktop-Dock.',
      'Massiver Content-Ausbau (`src/data/data_items.js`, `src/data/data_recipes.js`, `src/data/data_monsters.js`, `src/data/data_item_icons.js`, `img/items/`): 14 neue Waffen (u. a. Vorschlaghammer, Shishkebab, Power-Fist, Thermolanze, Kampfflinte, Maschinenpistole, Scharfschützengewehr, Gaußgewehr, Plasmaschneider, Minigun, Raketenwerfer), 12 neue Rüstungsteile inkl. vollständiger Sets (`ranger`, 4-teilige `synth`- und 5-teilige `t51_power`-Rüstung), `backpack_expedition` (+6 Plätze), 6 neue Upgrade-Materialien (Aluminium, Kupferdraht, Keramikplatte, Ballistik-Faser, Gold-Schaltkreis, Ultrazit-Kristall), 21 neue Rezepte sowie 42 neue Item-Icons (189 Icons gesamt).',
      'Ausrüstungs-Upgrades `+1..+5` & erweitertes Modding (`src/game/game_inv_logic.js`, `src/game/game_combat.js`, `src/game/game_core.js`, `src/ui/ui_view_town.js`, `src/ui/ui_render_overlays.js`): Neues `EquipmentUpgrade`-System für Waffen, Rüstungen und Rucksäcke direkt an der Werkbank; `WeaponMods.MAX_MODS = 4` (inkl. 5 neuer Waffen-Mods wie Kryo-Zelle, Ultrazit-Empfänger & 4er-Synergiebonus) sowie `ArmorMods.MAX_MODS = 3` (inkl. 4 neuer Rüstungs-Mods).',
      '4-stelliges Versionsschema (`tools/patch.mjs`, `src/ui/ui_update.js`): Umstellung auf kompaktes Schema `15.00` (nächste Patches `15.01`, `15.02`, …) über alle Build-, Update- und Test-Prüfungen hinweg.',
    ],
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
                        📜 ÄLTERE PATCH-NOTIZEN LADEN (v11–v15.58)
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
