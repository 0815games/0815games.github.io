// Historisches Patch-Archiv (v11–v15.59) – wird bei Bedarf nachgeladen.
window.GameData = window.GameData || {};
window.GameData.PATCH_ARCHIVE = [
  {
    version: '15.73',
    datum: '2026-11-24',
    title: 'Monat 9 · Seasons, Ödland-Modifikatoren & Run-Chronik',
    punkte: [
      'Season-Modifikatoren, Saison-Trophäen in Vault Legends & Run-Chronik.'
    ]
  },
  {
    version: '15.72',
    datum: '2026-11-24',
    title: 'Monat 8 · Koop-Dungeons, Direkthandel & Boss-Rollen',
    punkte: [
      '2-Spieler-Terminals, Koop-Boss-Rollen (`taunt`/`mark`/`teamHeal`) & Direkthandel.'
    ]
  },
  {
    version: '15.71',
    datum: '2026-11-24',
    title: 'Monat 7 · Koop-Produktivabnahme & Stabile Übergänge',
    punkte: [
      'Namensfreigabe (`Social.freigebenName`), `CoopSaveGuard`-Release, Biom-Parität (`glassed_crater`/`flooded_valley`) & Host-Disconnect-Meldungen.'
    ]
  },
  {
    version: '15.70',
    datum: '2026-11-24',
    title: 'Monat 6 · Neue Biome, Rost-Mutant & Umwelt-Rätsel',
    punkte: [
      '`glassed_crater` (Hitzewellen), `flooded_valley` (`+`-Stege), `rustMutant` & 3 Umgebungsrätsel samt UV-Scanner-Ortung.'
    ]
  },
  {
    version: '15.69',
    datum: '2026-11-24',
    title: 'Monat 5 · Begleiter-Tiefe, Ausrüstungsslots & Lebendige Fraktionen',
    punkte: [
      'Begleiter-Ausrüstung, Lagerfeuer-Dialoge (`q_bond_rex/ede/boone`) & Fraktions-Operationen (`CityReputation`).'
    ]
  },
  {
    version: '15.68',
    datum: '2026-11-24',
    title: 'Monat 4 · Handwerk 2.0, Spezial-Munition, Bauplan-Jagd & UV-Scanner',
    punkte: [
      'Spezial-Munition (`AP`/`EMP`/`BRAND`), UV-/Scanner-Modus (`FlashlightSystem` Lv 3–4) & 1-Tap-Waffenwechsel.'
    ]
  },
  {
    version: '15.67',
    datum: '2026-11-24',
    title: 'Monat 3 Abschluss · Belebte Städte, Karawanen-Kurs & Wetter-Audio',
    punkte: [
      'Stadt-Patrouillen (`TownHub.stepPatrols`) in 2D/3D, Karawanen-Etappen auf der Weltkarte (`getCaravanRouteStatus`) & `PipAudio.tickAmbience`.'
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
    version: '15.65',
    datum: '2026-11-24',
    title: 'Monat 2 · Granaten-Wurfbogen, Flugbahnen & Gegner-Taktik',
    punkte: [
      '`VatsSystem.getGrenadePreview()` mit AoE-Splash (`40 %`), `--vats-ang`-Beams & `.vats-vfx-arc`-Flugbahnen.',
      'Nicht-Boss-Gegner unter `<= 28 % TP` weichen zurück (`-12 %` Treffer); agile Gegner flankieren.'
    ]
  },
  {
    version: '15.64',
    datum: '2026-11-24',
    title: 'Monat 1/2 · 3D-Schieberegler, Abbremsen, Reichweiten & Deckung',
    punkte: [
      'Stick-Totzone (`6–24 px`), `10 %`-Empfindlichkeitsregler & Ease-Out-Quart-Auslauf in 2D/3D.',
      'V.A.T.S.-Reichweiten (Schrot nah, Präzision fern) & Terrain-Deckung (`-12 %` bis `-20 %` Feindtreffer).'
    ]
  },
  {
    version: '15.63',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-Pooling, 50+ FPS & PWA-Update-Flow',
    punkte: [
      '`FxMeshPool` & `radCloudGroup` für 3D-Partikel sowie Network-First PWA-Updates (`SKIP_WAITING`).'
    ]
  },
  {
    version: '15.62',
    datum: '2026-11-24',
    title: 'Monat 1 · 3D-/Touch-Ergonomie & Ruinen-Tooltips',
    punkte: [
      '3D-Empfindlichkeit/Y-Umkehr/Totzone sowie Entdeckungs-Logs & Ruinen-Tooltips (`#`, `=`).'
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
    version: '15.58',
    datum: '2026-11-24',
    title: 'Monat 2 Teil 2 — Stadt-Ausbau, Fraktionen & Camp 2.0',
    punkte: [
      'Camp 2.0 (Ausbau bis Level 15, `src/game/game_world_logic.js`, `src/ui/ui_view_camp.js`, `templates/camp.html`): Über `CampModules` wächst das Feldlager von Stufe 10 (*Luxus-Bunker*, 55 Truhenplätze) bis Stufe 15 (*Ödland-Zitadelle*, 80 Plätze) samt 4 schrittweisen Bastion-Modulen (`Feldtüftler-Werkbank` ab Lv 11 für +1 Koch-Portion, `RAD-Wäscher-Pylon` ab Lv 12 für -4/-8/-10 RAD beim Schlafen, `Automatik-Wachturm` ab Lv 13 für +15% V.A.T.S.-Treffer & Eröffnungssalve im Lagerumkreis sowie `Langstrecken-Funkbake` ab Lv 15).',
      'Stadt-Ausbau & Fraktionen (`src/game/game_world_logic.js`, `src/ui/ui_view_town.js`): `CityReputation` ergänzt Fraktionen (*Karawanen-Gilde*, *Oasen-Zirkel*, *Stählerne Bastion*) mit 3 Ausbaustufen pro Hauptstadt (`upgradeCity`), die neben Ruf- & Handelsboni (+5% bis +20% Verkaufserlös in `Game.sellItem`) neue Stadtplatz-Strukturen freischalten.',
      'Sichtbarer 3D-Ausbau für Camp & Städte (`src/game/world3d/scenes_diorama.js`, `src/game/world3d/overworld_stage.js`, `src/game/world3d/diorama_stage.js`): Sowohl die 3D-Dioramen als auch die begehbare 3D-Stadt (`buildTownWalkableProps`) und das 3D-Sektor-Lager (`campHere`) wachsen mit jeder Stufe um Barrikaden, RAD-Wäscher, Wachtürme, Funkbaken, Fraktionsbanner, Marktpavillons und ein rotierendes Ehren-Monument.'
    ]
  },
  {
    version: '15.57',
    datum: '2026-11-24',
    title: 'Monat 2 Teil 1 — Interaktive 3D-Umgebung, Wetter-Gameplay 2.0 & Boss-Phasen',
    punkte: [
      'Interaktive 3D-Umgebung & Terrain-Ereignisse (`src/game/game_terrain.js`, `src/game/world3d/overworld_stage.js`, `src/ui/ui_input.js`): Neben *Funkmast* (`radio_tower`) und *Bergfuß-Versteck* (`buried_cache`) spawnen nun direkt anklickbare *Schrottautos* (`scrap_car`) und aus bis zu 4 Feldern sprengbare *Gift-/Treibstoff-Fässer* (`toxic_barrel`, Flächenschaden gegen nahe Monster) samt sichtbaren 3D-Schockwellen, Ausgrabungs-Partikeln & Krater-/Hauben-Zuständen (`World3D.triggerTerrainEventFx`).',
      'Wetter-Gameplay-Kopplung 2.0 (`src/game/world_air.js`, `src/game/game_combat.js`, `src/game/game_map.js`, `src/game/game_radar.js`): Regen und Wassernähe (`~`/`p`) verstärken `emp_grenade` und Blitz-/Überladungs-Waffen (`+25%` bis `+60%` EMP-/Blitzschaden), während Staubwind und RAD-Sturm die Gegner-Entdeckungsweite (`aggroRange`), den Radar-Sichtkreis und sichtbar den Kegel/die Reichweite der 3D-Taschenlampe komprimieren.',
      'Dungeon-Schalter, 3D-Kabel & mehrphasige Boss-AoE (`src/game/world3d/dungeon_props.js`, `src/game/game_combat.js`, `src/game/world3d/vats_stage.js`, `src/ui/ui_view_combat.js`): `DungeonMechanisms` verknüpft Sicherheits-Konsolen per sichtbaren 3D-/2D-Bodenkabeln mit verriegelten Abkürzungs-Bunkertoren und automatischen Geschütztürmen; Bosse durchlaufen 3 Phasen (66 % / 33 % HP) mit AoE-Warnzonen auf dem 3D-V.A.T.S.-Boden, leuchtender `⚡ SCHWACHSTELLE` (`weak`) zum Abbrechen und `💨 AUSWEICHEN (-75%)` (`Combat.evadeTelegraph()`).'
    ]
  },
  {
    version: '15.56',
    datum: '2026-11-24',
    title: 'Monat 1 Abschluss · 3D-Stage-Splitting & deterministische Test-Suite ohne Force-Exit',
    punkte: [
      'Modulare Entflechtung der 3D-Engine (`src/game/world3d_engine.js` -> `src/game/world3d/`): Die `376 KB` große Monolith-Datei wurde in vier fokussierte Bühnenmodule (`overworld_stage.js` für Sektor-Terrain/Wetter/Navigation, `worldmap_holo.js` für das 3D-Weltkarten-Hologramm, `vats_stage.js` für die V.A.T.S.-/Duell-Kamera samt Treffer-FX und `diorama_stage.js` für Lager, Städte, Vault-Tor & Item-Vorschauen) aufgeteilt; `world3d_engine.js` bleibt als schlanke `15 KB`-Controller-Fassade vollständig kompatibel.',
      'Sauberes Timer-Cleanup & Test-Stabilisierung (`src/ui/ui_core.js`, `src/game/game_map.js`, `tools/test-suite.mjs`, `tools/patch.mjs`, `package.json`): `UI.init()` verwaltet Hintergrund-Timer über `_uiUpdateTimer` und `UI.stoppeHintergrundTimer()` (inkl. `pagehide`/`unload`-Cleanup), JSDOM-Tests und HTTP-Testserver schließen offene Sockets & Fenster deterministisch, und `--test-force-exit` wurde aus allen Test-Runnern entfernt.'
    ]
  },
  {
    version: '15.55',
    datum: '2026-11-24',
    title: 'Bugfix: 3D-Startrender-Schleife bei ausgeblendetem 2D-Canvas, Kamera-Snap & Radar-Ecken',
    punkte: [
      '3D-Render-Schleife wiederhergestellt (`src/game/game_render.js`, `src/game/world3d_bridge.js`): `Game.draw()` prüft `World3D.isActive()` und ruft `World3D.sync()` nun *vor* dem `#game-canvas.clientWidth === 0`-Abbruch auf, sodass das per `mount()` ausgeblendete (`hidden`) 2D-Canvas den 3D-Start nicht mehr komplett blockiert; zudem löst `ensureReadyForMapView()` bei vorgeladener Engine sofort das erste 3D-Frame aus.',
      'Sofortiger 3D-Kamera-Snap & vollständiger 3D-Radar (`src/game/world3d_engine.js`, `src/game/game_radar.js`): Die 3D-Sektor-Kamera snappt beim ersten Frame nach `mount()` sowie bei Sektor-Sprüngen direkt auf den Spieler statt bei Kartenmitte `(0, 0)` im Nebel zu starten; `drawSectorRadar()` skaliert die rotierte Kartenebene bei `camYaw != 0` proportional ein, damit Spielerpunkt und erkundete Felder auch in den vier Sektorecken sichtbar bleiben.',
      'Sauberer Oberwelt-Reload bei verwaistem `dungeonLevel` (`src/game/game_core.js`): Beim Laden eines Spielstands setzt `Game.init()` ein gespeichertes `dungeonLevel > 0` samt `sectorExploredCache` und `savedPosition` vor `ExploredCodec.compact()` und `loadSector()` auf die Oberwelt zurück.'
    ]
  },
  {
    version: '15.54',
    datum: '2026-11-24',
    title: 'Bugfix: Zuverlässigeres 3D-Laden auf iOS Safari, Service-Worker-Sync & WebGL-Kontextschutz',
    punkte: [
      'Robuster 3D-Script-Loader ohne Session-Sperre (`src/game/world3d_bridge.js`): `loadEngineScript()` erhält einen `15 s`-Timeout, räumt fehlgeschlagene `<script>`-Tags sauber auf und verzichtet auf die permanente `_loadFailed`-Sperre, sodass ein einzelner mobiler Ladeaussetzer 3D nicht für die gesamte Sitzung blockiert.',
      'Lückenlose 3D-Diagnose & sichtbares Fallback-Feedback (`src/game/world3d_bridge.js`, `world3d_engine.js`): `detectWebGL()` gibt den Probe-Kontext sofort via `WEBGL_lose_context` frei; Fehler beim Laden, Mounten oder Rendern werden über `console.warn`/`console.error` in `window.logBuffer` (samt `World3D.getLastError()`) erfasst statt stumm zu scheitern.',
      'Service-Worker & paralleles Preloading (`shell/sw.js`, `src/ui/ui_core.js`, `src/ui/ui_render_core.js`): `world3d.js` und `patch_notes_archive.js` laden nun Network-First (`isCore`) mit `?v=`-unabhängigem Offline-Fallback (`ignoreSearch: true`); der Spielstart blockiert nach der 3D-Wahl nicht mehr auf der Charakterauswahl, sondern lädt parallel zum Ladebildschirm vor und baut vorherige 3D-Vorschau-/Overlay-WebGL-Kontexte vor dem Kartenwechsel sauber ab.',
      'iOS-WebGL-Kontext- & Shader-Schutz (`src/game/world3d_engine.js`, `world3d/stage_runners.js`, `world3d/gfx_pipeline.js`): Partielle `mount()`-Fehler stellen `#game-canvas` wieder her, Unmounts geben WebGL-Kontexte per `forceContextLoss()` + `dispose()` direkt frei und die Wasser-/Himmel-/Holo-Shader vermeiden `pow(0.0, ...)`-NaN-Artefakte unter Apple Metal.'
    ]
  },
  {
    version: '15.53',
    datum: '2026-11-24',
    title: 'Monat 2 · 3D-Sektor-Kompass, Live-Welt-Events im Sektor & Organisches Licht',
    punkte: [
      'Live-3D-Sektor-Kompass & Navigations-Peilung (`src/game/world3d/atmosphere_cam.js`, `world3d_engine.js`): Direkt über dem 3D-Kamera-Umschalter zeigt die neue Kompass-Pill `#world3d-compass-btn` eine drehende Nord-Nadel (`N`) sowie bei aktivem `Navigation`-Marker eine laufende Richtungspeilung (`➤ [x,y]`) relativ zur aktuellen 3D-Kamera; ein Tipp auf die Pill richtet die Kamera sofort wieder nach Norden aus.',
      'Dynamische 3D-Welt-Event-Landmarks im Sektor & Weltkarten-Tooltip (`src/game/world3d_engine.js`): Aktive `SectorEvents` (`sector_vertibird`, `sector_caravan`, `sector_emp`) erscheinen beim Betreten des Sektors jetzt direkt als eigene 3D-Szenen (abgestürzter Vertibird mit Notfunk-Leuchtfeuer, liegengebliebener Karawanenwagen mit Laterne oder knisternder EMP-Relais-Pylon mit Plasmaring) und werden beim Hover auf dem 3D-Weltkarten-Hologramm im Tooltip benannt.',
      'Organisches 3D-Lagerfeuer-, Laternen- & Fackelflackern (`computeCampFlickerIntensity`): Zelt-Lagerfeuer, Straßenlaternen bei Nacht und Dungeon-Feuer flackern nun zweiharmonisch-weich und berücksichtigen die Einstellung für reduzierte Animationen.'
    ]
  },
  {
    version: '15.52',
    datum: '2026-11-24',
    title: 'Bugfix: iOS Safari 3D-Darstellung, Ladebildschirm, Menü-Steuerung & Theme-Screenshots',
    punkte: [
      'iPhone/iPad Safari 3D-Stabilität (`src/game/world3d/scenes_diorama.js`, `gfx_pipeline.js`, `world3d_engine.js`, `game_core.js`): `isMobileSafari()` erkennt iOS/iPadOS Safari und deaktiviert in den Qualitätsstufen *Sparsam* & *Ausgewogen* automatisiert schwere Offscreen-Render-Targets (Bloom-Composer, `PMREMGenerator`-Environment, Shadow-Maps, MSAA) bei gedeckeltem `pixelRatio` (`<= 1.05`); `createBloomComposer` nutzt unter Safari zudem `UnsignedByteType` statt `HalfFloatType` (verhindert schwarze WebGL2-Render-Targets), `ResizeObserver` & `webglcontextlost`-Fallback schützen `#world3d-canvas`, und `drawLoop()` legt nach schweren Frames eine kurze Event-Loop-Pause für Touch-Eingaben ein.',
      'Responsiver Ladebildschirm mit Pip-Boy-Uplink-Grafik (`src/ui/ui_core.js`): `showLoadingSequence()` verhindert doppelte Overlays, skaliert per `min(94vw, 38rem)` sauber auf Handy & Desktop, zeigt ein Inline-Pip-Boy-Uplink-CRT-SVG, erkennt langsame Verbindungen (`navigator.connection` / `.reduced-fx`) für gedrosselte Animationen und ergänzt einen Skip-Button (`WEITER ›`) plus `2.8 s`-Sicherheits-Timeout.',
      'Burger-Menü, Menü-Lock & Einstellungs-Buttons (`src/ui/ui_input.js`, `ui_render_core.js`, `ui_settings.js`, `shell/style.css`): Capture-`pointerdown`-Listener schließen `#main-nav` auf iOS Safari & Desktop auch bei geöffnetem Charakter-Menü per Tipp außerhalb; `getMenuLockReason()` heilt verwaiste `Game.state.inDialog`-Flags ohne sichtbares Overlay; `#btn-settings-radio-track` und alle Einstellungs-Buttons nutzen `.pip-setting-btn` + inneres Trunkierungs-`<span>` gegen Textabschneiden.',
      'Bug-Report-Screenshots in aktiver Theme-Farbe (`src/ui/ui_bug_report.js`): Sowohl SVG-`foreignObject`-Rasterisierung als auch der Hybrid-Canvas-Fallback übernehmen nun automatisch das eingestellte Pip-Boy-Farbschema (`green`, `amber`, `cyan`).'
    ]
  },
  {
    version: '15.51',
    datum: '2026-11-24',
    title: 'Monat 2 · Taktische 3D-Kameramodi, Sturm-Gewitter & Hologramm-Events',
    punkte: [
      'Drei taktische 3D-Sektor-Kameramodi (`src/game/world3d/atmosphere_cam.js`, `world3d_engine.js`, `world3d_bridge.js`, `ui_settings.js`, `ui_input.js`): Auf der 3D-Sektorkarte per Pill `#world3d-cam-btn`, Taste `V` oder in den Einstellungen sofort zwischen **ISOMETRISCH** (`iso`), nahem **VERFOLGER** (`chase` mit weicher Blickrichtungs-Nachführung) und hoher **TAKTIK-ÜBERSICHT** (`top`) wechseln; `0` setzt Zoom & Winkel aufs aktive Preset zurück.',
      'Dynamische Radsturm- & Gewitter-Blitze (`stepWeatherLightning`): Bei Regen und Radstürmen im Freien erhellen kurze Doppel-Blitze (eisblau bzw. giftgrün) Himmel, Umgebungslicht, Rim-Light & Bloom und lösen rate-limitierte Wind-/Donner-Akzente aus.',
      'Lager-Schutzkuppel & 3D-Weltkarten-Events: Aufgebaute Zelt-Lager tragen eine bei Nacht & Sturm sanft schimmernde Perimeter-Schutzkuppel, und das 3D-Weltkarten-Hologramm hebt aktive Sektor-Events (`SectorEvents`) farblich sowie reaktiv bei Lager-/Event-Änderungen hervor.'
    ]
  },
  {
    version: '15.50',
    datum: '2026-11-24',
    title: 'Bugfix: 3D-Ladezeit & Safari-Retina-Freeze auf der Sektorkarte behoben',
    punkte: [
      'Event-Loop-Schutz im Karten-Loop (`src/game/game_core.js`, `src/game/world3d_engine.js`): `drawLoop()` misst jetzt die echte Renderdauer nach `draw()`, erzwingt bei schweren WebGL-Frames eine adaptive Backpressure-Pause für Klicks & HUD-Eingaben, drosselt ruhiges 3D ohne Bewegung auf ~11 FPS und weckt bei Kamera-Orbit/Zoom sofort auf 60 FPS auf.',
      'Schlankere Safari-/Retina-3D-Pipeline (`src/game/world3d/scenes_diorama.js`, `gfx_pipeline.js`, `perf_manager.js`): Safari WebKit nutzt gezielte DPR-/Shadow-Caps (`1.25`/`512` auf Ausgewogen), Terrain-Boden wirft keine Selbst-Schatten mehr, PBR-/PMREM-Maps generieren 4× schneller, der Bloom-Composer nutzt 2 Blur-Passes und `PerfQualityMonitor` erkennt aktive Render-Stalls (`450–2500 ms` / `renderMs >= 110`) bereits nach wenigen Frames.',
      'Frühzeitiges 3D-Preloading (`src/game/world3d_bridge.js`, `src/ui/ui_core.js`): Bei aktivem 3D-Modus startet `World3D.preload()` schon vor dem Ladebildschirm und die Sektorkarte blendet während des Nachladens ein nicht-blockierendes Status-Badge ein.'
    ]
  },
  {
    version: '15.49',
    datum: '2026-11-24',
    title: 'Dynamische WebAudio-Soundscape, Geigerzähler- & 3D-V.A.T.S.-Audio-Kopplung',
    punkte: [
      'Erweiterte WebAudio-Signaturen (`src/ui/ui_settings.js`): Neue prozedurale Sounds für Stimpak-Heilung (`heal`), Begleiter-Angriffe (`companion_attack`), Untergrund-Schritte (`footstep`, `footstep_water`, `footstep_stone`), Höhlentropfen (`cave_drip`), Ödlandwind (`wind_gust`) und UI-Klicks (`ui`).',
      'Dynamischer Geigerzähler & Ambient-Regisseur (`PipAudio.playGeigerPulse`, `PipAudio.tickAmbience`): Skaliert Klick-Dichte und Intervall stufenlos anhand von Eigenstrahlung, RAD-Wolkennähe und Radsturm und spielt rate-limitierte Wetter- und Dungeon-Ambience ohne blockierende Timer.',
      'Direkte 3D- & Overworld-Kopplung (`src/game/world3d_engine.js`, `src/game/world_air.js`): V.A.T.S.-Trefferzonenwechsel (`vats_lock`), Heilung, Begleiter-Angriffe sowie untergrundabhängige Overworld-Schritte liefern jetzt unmittelbares Audio-Feedback.'
    ]
  },
  {
    version: '15.48',
    datum: '2026-11-24',
    title: '3D-Architektur, GPU-Hygiene & adaptiver FPS-/LOD-Auto-Scaler (Monat 1)',
    punkte: [
      'Modulare 3D-Architektur (`src/game/world3d/perf_manager.js`, `vats_models.js`, `stage_runners.js`): Die 3D-V.A.T.S.-Gegner-Rigs sowie Vault-101- und Item-Vorschau-Bühnen wurden sauber aus `world3d_engine.js` herausgelöst und in fokussierte Module verlagert.',
      'Sichere GPU-Ressourcen-Hygiene (`disposeObjectTree`): Beim Sektorwechsel, Gegner-Wechsel im V.A.T.S., Szenen-Wechsel und Unmount werden lokale Geometrien, Materialien und Texturen rekursiv entsorgt, während geteilte Katalog- und PBR-Maps geschützt bleiben.',
      'Adaptiver FPS-Auto-Scaler & Sektor-LOD (`PerfQualityMonitor`, `applySectorLodAndCulling`): Überwacht die Frame-Rate aller 3D-Bühnen, stuft bei GPU-Last automatisch zwischen Ultra/Ausgewogen/Leistung herunter (und bei Erholung wieder hoch) und blendet entfernte Sektor-POIs sowie Detail-Submeshes gestaffelt aus (inkl. Schalter in den Pip-Boy-Einstellungen).'
    ]
  },
  {
    version: '15.47',
    datum: '2026-11-24',
    title: '3D-Dungeon-, Item- & Kampf-Feinschliff: PBR-Architektur, Wellen-Oase & V.A.T.S.-Rauch',
    punkte: [
      'Dungeon- & Waffen-PBR-Relief (`src/game/world3d/dungeon_props.js`, `src/game/world3d/preview_models.js`): Dungeon-Schleusen, Torbögen, Kisten sowie alle 3D-Waffen- & Biometrie-Vorschaumodelle nutzen jetzt `metalBump`, `masonryBump` und `woodBump` samt Terrain-Detailshader auf den Podesten.',
      'Animierte Oasenquelle in New Arroyo (`src/game/world3d/scenes_diorama.js`, `src/game/world3d_engine.js`): Das Stadtplatz-Oasenbecken von New Arroyo schimmert und wellt sich per `applyWaterWaveShader` in Echtzeit.',
      'V.A.T.S.-Kontakt-Schatten, Treffer-Rauch & Heil-/Begleiter-Bloom (`src/game/world3d_engine.js`): Kämpfer und Gegner stehen im 3D-V.A.T.S. auf weichen Kontakt-Schatten; Treffer erzeugen zusätzlichen Rauch/Debris und auch Stimpak-Heilung sowie Begleiter-Crits lösen passende Bloom-Lichtblitze aus.'
    ]
  },
  {
    version: '15.46',
    datum: '2026-11-24',
    title: '3D-Himmel- & Holo-Shader: Atmosphärische Sky-Dome, WorldMap-Scan-Grid & Regen-Platschringe',
    punkte: [
      'Prozedurale 3D-Sky-Dome (`src/game/world3d/gfx_pipeline.js`, `src/game/world3d_engine.js`): `createSkyDomeMesh` ersetzt den einfarbigen Hintergrund in der Overworld durch eine GLSL-Himmelskuppel mit Tageszeit-Horizontstreuung, wandernder Sonnen-/Mondkorona sowie Nacht-/Radsturm-Aurora.',
      'Weltkarten-Hologramm-Shader & V.A.T.S.-Arena-Detail (`src/game/world3d/gfx_pipeline.js`, `src/game/world3d_engine.js`): `applyHoloTerrainShader` legt animierte Höhenlinien, ein Sektoren-Raster und eine laufende grüne Radar-Scanwelle direkt über das 3D-Weltkartenrelief.',
      'Nasse Straßen-Spiegelung, Regen-Platschringe & Diorama-PBR (`src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`): Bei Regen sinkt die Straßenrauheit dynamisch auf `0.28` und am Boden entstehen sich ausbreitende Regen-Platschringe; Lager- & Stadt-Dioramen erhalten prozedurale PBR-Bump-Maps, Terrain-Detailshader und windanimierte Bäume.'
    ]
  },
  {
    version: '15.45',
    datum: '2026-11-24',
    title: '3D-Shader-Overdrive: Volumetrisches Licht, Regen-Pfützen, Wind-Bäume & Brushed-Metal',
    punkte: [
      'Terrain-Detail- & Regen-Nässe-Shader (`src/game/world3d/gfx_pipeline.js`, `src/game/world3d_engine.js`): `applyTerrainDetailShader` ergänzt den Overworld-Boden um prozedurales FBM-Korn, automatische Klippenschichtung auf steilen Hängen und spiegelnde Regen-Pfützen (`uRainWetness`) bei Regen und Radsturm.',
      'Volumetrischer Taschenlampen-Strahl & God-Ray-Lichtschächte (`src/game/world3d_engine.js`): Nachts und in Dungeons schneidet jetzt ein additiver 3D-Lichtstrahl (`flashVolCone`) durch die Luft, ergänzt um Sonnen- bzw. Reaktor-Lichtschächte (`lightShaftGroup`) in Wäldern, Sümpfen, Ödland & Dungeons.',
      'Wind-Wiegen, Fresnel-Wasser, Rüstungs-Metall & Dual-Bloom-Impact (`src/game/world3d/characters.js`, `src/game/world3d/gfx_pipeline.js`): Baumkronen und Schilf wiegen sich per Vertex-Shader im Wind (`applyFoliageWindShader`), Wasser bekommt Schlick-Fresnel + Dual-Kaustiken, Power Armor/Roboter/Waffen erhalten eine `metalBump`-Mikrooberfläche und V.A.T.S.-Treffer zünden einen farbigen Bloom-Impact-Flash mit 3-Pass-Blur.'
    ]
  },
  {
    version: '15.44',
    datum: '2026-11-24',
    title: 'Next-Gen 3D-Shader, HDR-Bloom, PBR-Texturen & Environment-Reflections',
    punkte: [
      'Core-THREE HDR-Bloom & Vignette (`src/game/world3d/gfx_pipeline.js`, `src/game/world3d_engine.js`): Overworld, V.A.T.S.-Arena, Weltkarten-Hologramm und Stadt-/Lager-Dioramen rendern über eine eigene 4-Pass-Bloom-Pipeline (`WebGLRenderTarget` + separabler Gauß-Blur + ACES-Composite) für echtes Leuchten um Laser, Plasma, Feuer, Terminals und Straßenlaternen (in Qualitätsstufe „Niedrig“ automatisch deaktiviert).',
      'Prozedurale PBR-Surface-Maps & PMREM-Umgebungsreflexion (`src/game/world3d/gfx_pipeline.js`, `src/game/world3d/palette.js`): Welt-UV-gemappte Boden-, Fels-, Asphalt-, Mauerwerk-, Holz- und Wellen-Bump-Maps kombiniert mit einer tageszeit- und dungeonabhängigen `PMREMGenerator`-Environment-Map lassen Power Armor, Roboter, Chromwaffen, Schrott und Wasser metallisch glänzen.',
      'Animierte Wasser-Wellen, Laternen-Lichtpool & Kontakt-Schatten (`src/game/world3d_engine.js`): `onBeforeCompile`-Vertex-/Fragment-Wellen im Wasser-Shader, ein dynamischer 3-Licht-Pool für nahe Straßenlaternen bei Nacht bzw. Fackeln in Dungeons sowie weiche Boden-Kontakt-Schatten unter Spieler, Begleitern und Kreaturen.'
    ]
  },
  {
    version: '15.43',
    datum: '2026-11-24',
    title: 'Bombastisches 3D-Grafik-Overhaul: HDR-Tone-Mapping, Wolken, Nebel & V.A.T.S.-Trefferlicht',
    punkte: [
      'ACES-Filmic-HDR-Tone-Mapping (`src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`): Alle 3D-Renderer (Overworld, V.A.T.S., Weltkarten-Hologramm, Lager/Städte/Minispiele & Item-Vorschauen) nutzen jetzt `THREE.ACESFilmicToneMapping` mit tageszeitabhängiger Exposure für satte Highlights ohne Ausbrennen.',
      'Atmosphärische Overworld-Tiefe (`src/game/world3d_engine.js`): 7 ziehende Low-Poly-3D-Himmelswolken mit Tageszeit-/Sturm-Tönung, biom- und wetterabhängiger Bodennebel (`mistPts`), additive Sonnen-/Mond-Korona (`celestialOuterGlow`), glitzernde Wasser-Spitzlichter (`waterGlints`) und ein taktisches Spieler-Nahlicht (`playerFillLight`) für Dunkelheit & Dungeons.',
      'V.A.T.S.-, Diorama- & Hologramm-FX (`src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`): Dynamisches Treffer-Punktlicht (`fxLight`) in Waffenfarbe, expandierende Boden-Schockwellen, mehrteiliges holographisches 3D-Zielkreuz und Arena-Glutstaub im V.A.T.S.; echte lokale `PointLight`s + Rim-Light + schwebender Staub in Rusty Springs, New Arroyo und der Stählernen Zitadelle sowie ein laufender Scan-Sweep im Weltkarten-Hologramm.'
    ]
  },
  {
    version: '15.42',
    datum: '2026-11-24',
    title: '3D-Regenstriche, V.A.T.S.-Teileschäden & Zitadellen-Banner',
    punkte: [
      'Echter 3D-Regen & Wasser-PBR (`src/game/world3d_engine.js`, `src/game/world3d/palette.js`): `_syncWeatherParticles` rendert Regen jetzt als fallende schräge 3D-Regenstriche (`THREE.LineSegments`) statt Punktquadraten; `water` erhält eine klarere Glanz-Reflektivität (`roughness: 0.14`, `metalness: 0.28`).',
      'V.A.T.S.-Verkrüppelungs-Feedback am Körperteil (`src/game/world3d_engine.js`): Verkrüppelte Einzelteile in `partMap` sacken sichtbar ab, knicken leicht ein und schlagen periodisch Schadensfunken.',
      'Lagerfeuer-Rauch & Zitadellen-Banner (`src/game/world3d/scenes_diorama.js`, `src/game/world3d_engine.js`): Das Spieler-Lager erhält aufsteigende Rauchwölkchen und die Stählerne Zitadelle 4 im Wind wehende Lanzen-Banner rund um den Arena-Ring.'
    ]
  },
  {
    version: '15.41',
    datum: '2026-11-24',
    title: '3D-Tiefe, Atmosphäre & lebendige Dungeons',
    punkte: [
      'Schatten, Gegenlicht & Horizont (`src/game/world3d_engine.js`): `sunLight` und `sunLight.target` wandern jetzt texel-gerastert mit dem Spieler mit (mit engerem Schatten-Frustum `±15` im Dungeon für schärfere Charakterschatten); ein tageszeit- und biomabhängiges Rim-Light hebt Silhouetten plastisch ab, ein entfernter Ödland-Bergkranz schließt den Kartenhorizont, und die Sektor-Bodenfarben blenden an Tile-Ecken samt abgestuftem Erkundungs-Nebel weich ineinander.',
      'Lebendige Dungeons & Städte (`src/game/world3d/dungeon_props.js`, `src/game/world3d/scenes_diorama.js`): Schmale Dungeon-Gänge erhalten Überkopf-Torbögen und lokale `PointLight`-Stimmungslichter; Rusty Springs und New Arroyo bekommen drehende Windräder auf Wasserturm/Oasenpumpe sowie aufsteigende Rauchwölkchen über dem Stadtplatzfeuer.',
      'Overworld-Gegnerwaffen & Material-Cache (`src/game/world3d/characters.js`): Raider (Rohrgewehr), Gunner (Sturmgewehr mit Visier) und Supermutanten (Bewehrungseisen-Hammer) tragen eigene profilierte 3D-Waffen samt Ziel-Armhaltung bei Alarm; `mkStd` teilt identische Materialien über einen Cache.'
    ]
  },
  {
    version: '15.40',
    datum: '2026-11-24',
    title: '3D-Bestien-Laufzyklus & V.A.T.S.-Duel-Mündungsfeuer',
    punkte: [
      'Vierbeiner-Bestien, Radskorpion & Radkakerlake (`src/game/world3d/characters.js`): Alle 6 Vierbeiner-Gegner (`yaoGuai`, `nightstalker`, `gecko`, `gulper`, `moleRat`, `wildDog`) erhalten 4 echte animierbare Bein-Pivots (`quadLegs`) mit Pfoten/Tatzen; `nightstalker` bekommt Giftzähne & 3-gliedrige Klapperschlangen-Rassel, `radScorpion` einen 4-gliedrigen Bogenschwanz mit Giftblase & Stachel, und `radRoach` halbtransparente Flügeldecken.',
      'Overworld-Kreaturen-Bewegung (`src/game/world3d_engine.js`): `World3DEngine.sync` animiert nun sämtliche `quadLegs`-Pivots phasenversetzt im Sektor-Laufzyklus statt nur starrer Vorderbeine.',
      'V.A.T.S.-Duel-Kampffeedback (`src/game/world3d_engine.js`): `triggerVatsHit` ermittelt die echte 3D-Waffenposition (`weaponGroup`) für den Schussursprung samt farblich passendem Mündungsblitz; `renderVatsFrame` animiert Waffen-Rückstoß, Nahkampf-Armschwung, Begleiter-Beinzyklen (`quadLegs`/`legL`/`legR`) und Taumelneigung bei verkrüppelten Körperteilen.'
    ]
  },
  {
    version: '15.39',
    datum: '2026-11-24',
    title: '3D-Diorama-Feinschliff: POI-Vorschauen, Karawanen-Brahmin, Handwaffen & Spezial-Rucksäcke',
    punkte: [
      '3D-POI-, Karawanen- & Koch-Vorschauen (`src/game/world3d/preview_models.js`): Die Karawanen-Händler-Vorschau erhält jetzt das zweiköpfige Zug-Brahmin mit Deichsel und Packtaschen; Kochstationen (`grill`, `kettle`, `chemistry`) zeigen einen 6-Steine-Feuerring, Dreibein/Bunsenständer, Zwillingskolben und eine 2-Schicht-Flamme; Welt-POIs (`water`, `camp`, `terminal`, `chest`, `wanderer`) werden als vollwertige 3D-Mini-Dioramen mit Steinbrunnen-Eimer, Lager-Dreibein, Terminal-Tastaturpult und gefüllter Beutekiste dargestellt.',
      'Overworld-Handwaffen & Spezial-Rucksäcke (`src/game/world3d/characters.js`): Der 3D-Spieler-Avatar trägt nun eigene Silhouetten für Schrotflinten (Doppellauf), Scharfschützengewehre, Bögen (`bow`), `shishkebab`, `ripper`/`chainsaw` und Raketen-/Fatman-Werfer sowie Spezial-Rucksäcke (`jetpack` mit Schubdüsen, `medic_pack` mit Rotkreuz, `stealth_pack` mit Tarnprisma).',
      'Sektor-Abstiege & Ghost-City-Wahrzeichen (`src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`): Bunkerluke (`v`) mit Leitersprossen und Vault-Ausgang (`E`) mit Stahltorbogen ersetzen schlichte Platzhalter-Kristalle; die Geisterstadt-Props (`spring`, `ghost_reactor`, `ghost_terminal`) erhalten Wasserbecken, Kühlrippen und Tastaturpulte.'
    ]
  },
  {
    version: '15.38',
    datum: '2026-11-24',
    title: '3D-Vorschau komplettiert: Spezialwaffen, Bauteile, lebendige Wanderer & Begleiter-Laufzyklus',
    punkte: [
      'Spezial-Nahkampf-, Energie- & Schusswaffen in der 3D-Item-Vorschau (`src/game/world3d/preview_models.js`): Eigene 3D-Modelle für `chainsaw`/`ripper` (Sägeblatt mit Zähnen), `power_fist`/`knuckles`/`deathclaw_gauntlet`, `combat_axe`, `pipe_wrench`/`tire_iron`/`rolling_pin`, `shishkebab`/`plasma_blade`, Doppelflinte (`shotgun`), `riot_shotgun` mit Trommelmagazin, `cryo_pistol`, `gatling_laser` (6 Läufe) und `plasma_caster`.',
      'Rüstungen, Bauteile & Taktik-Granaten (`src/game/world3d/preview_models.js`, `src/game/world3d/palette.js`): Eigene 3D-Modelle für `cap_baseball`, `helmet_mining`, `ranger_helmet`, `ranger_coat`, `hazmat_suit`, `stealth_boy`, `emp_grenade`/`flash_grenade`, `ultracite`-Kristalle, `gold_circuit`/`circuit` mit prozeduraler Platinen-Textur (`createCircuitBoardTexture`), `deathclaw_hand`, `legendary_part`, `bone`, `gunpowder`, `duct_tape` und Metallbarren.',
      'Lebendige Wanderer & Begleiter-Bewegung (`src/game/world3d_engine.js`, `src/game/world3d/characters.js`): Sektor-Wanderer (`W`) werden im `entityCache.wanderers` animiert und drehen sich zum nahen Spieler um; Begleiter erhalten volle Lauf-/Schwebebewegung (`quadLegs` für Rex, Arme/Beine für Boone, Neigung & Düsenpuls für ED-E) und die 3D-Weltkarte zeigt pulsierende POI-Ringe samt Nord-Marker.'
    ]
  },
  {
    version: '15.37',
    datum: '2026-11-24',
    title: '3D-Feinschliff: Würfelaugen, Vault-101-Tor-Emblem, Warnschraffur & biom-eigene V.A.T.S.-Arenen',
    punkte: [
      '3D-Minispiele deutlich plastischer (`src/game/world3d/minigame_scenes.js`, `src/game/world3d/palette.js`): `dice` nutzt echte 6-seitige Würfelaugen-Texturen samt Holzrahmen um das Filzfeld, `defusal` bekommt gelb-schwarze Warnschraffur, Timer-Display und Kabelklemmen, und `safecracker` erhält Skalen-Walzen samt seitlichen Stahl-Verriegelungsbolzen.',
      'Vault-101-Tor & Straßen-Telegrafenmasten (`src/game/world3d/scenes_diorama.js`, `src/game/world3d_engine.js`): Das gezahnte Bunker-Tor zeigt nun das gelb-auf-blaue `101`-Emblem samt Warnschraffur-Schwelle; entlang von Überlandstraßen stehen instanziierte Holz-Telegrafenmasten mit Querträger.',
      'Biom-spezifische V.A.T.S.-Arenen (`src/game/world3d_engine.js`): `swamp` ergänzt leuchtende Sumpf-Pilzcluster, `desert` einen zweiarmigen Kaktus plus Wüstenschädel und `city`/Dungeon zeigen Bewehrungsstahl an den Betonsäulen.'
    ]
  },
  {
    version: '15.36',
    datum: '2026-11-24',
    title: '3D-Ausbau Block 2 (Prio 2): Prozedurale CanvasTexturen, CRT-Terminals, Rad-Sporen & Instancing',
    punkte: [
      'Prozedurale `CanvasTexture`-Materialien (`src/game/world3d/palette.js`, `minigame_scenes.js`, `preview_models.js`): Ohne externe Bilddateien (und JSDOM-sicher) erhalten Asphaltstraßen (`=`) Körnung & Risse, Ruinen (`#`) Beton-/Backstein-Fugen, Wasser (`~`) scrollende Kaustik-Wellen, Brücken/Stämme Holzmaserung, Wracks Roststruktur sowie 3D-Terminals (`hacking` & Scanner) leuchtende grüne Pip-Boy-CRT-Scanlines.',
      'Sektor-Strahlungswolken mit Bodenring & Sporen (`src/game/world3d_engine.js`): Wandernde Rad-Wolken sitzen nun exakt auf Terrainhöhe und besitzen einen pulsierenden Boden-Verstrahlungsring samt 3 umkreisenden Leuchtsporen.',
      'Lebendigere Animation & GPU-Instancing (`src/game/world3d_engine.js`): Straßen-Ausleger-Laternen werden nun gebündelt als 4 `InstancedMesh`-Draws statt einzelner Gruppen gerendert; stehende Avatare atmen leicht mit Pip-Boy-Armbewegung, Wasser-Kaustik driftet im Loop und Signal-Beacons pulsieren phasenversetzt.'
    ]
  },
  {
    version: '15.35',
    datum: '2026-11-24',
    title: '3D-Ausbau Block 1 (Prio 1): Rusty Springs, Medkit, Biom-Flora, Dungeon-5-Themes & Rüstungs-Slots',
    punkte: [
      'Rusty Springs (`C`) & Sanitätsstation (`P`) als eigene 3D-POIs (`src/game/world3d_engine.js`): `C` besitzt nun ein Wellblech-Rathaus mit Marktdach, 4-beinigen Wasserturm & Stadtlaterne (statt generischem Fallback); `P` zeigt ein weiß-rotes Erste-Hilfe-Podest mit Tragegriff, rotem Leuchtkreuz & Notfall-LED. `D`, `H`, `A` und `R` wurden um Treppenstufen, Stollen-Holzrahmen, Sandsackwälle, Reifenstapel & Stacheldraht erweitert.',
      'Biom-spezifische 3D-Natur (`src/game/world3d_engine.js`, `src/game/world3d/palette.js`): In `desert` wachsen abgewinkelte Saguaro-Kakteen, in `swamp` stehen Stelzwurzel-Mangroven samt leuchtenden Pilzclustern und in `city` stehen rote Hydranten an den Straßen.',
      'Spieler-Rüstungs- & Waffen-Slots (`src/game/world3d/characters.js`): Dedizierter Einhand-`pistol`-Zweig mit Schlitten & Magazinboden, differenzierte Plasma-Spulen, genietete `metal`-Brustplatte, taktische `combat`-Brusttaschen sowie Unterarm-Armschienen (`armId`).',
      'Alle 5 Dungeon-Themes & Geisterstadt-Boss (`src/game/world3d/dungeon_props.js`, `src/game/world3d/scenes_diorama.js`): `military`, `tower` und `market` erhalten Waffenspinde, Sandsäcke, Server-Racks mit LEDs und Warenregale; begehbare Stadt-Props (`ghost_locker`, `ghost_meds`, `companions`, `supply_crate`, `ghost_ruin`) wurden ausgebaut und `ghost_boss` bekommt ein eigenes 3D-Reaktor-Wächter-Modell.'
    ]
  },
  {
    version: '15.34',
    datum: '2026-11-24',
    title: 'Noch mehr 3D-Details: Oase Neu-Arroyo, Stahl-Zitadelle, Zug-Brahmin & Ruinen-Fenster',
    punkte: [
      'Oase Neu-Arroyo (`O`) & Stahl-Zitadelle (`Z`) in 3D ausgebaut (`src/game/world3d_engine.js`): Die Oase zeigt nun Kuppelbau mit Vorbau-Eingang, steinernen Uferrand ums Quellbecken, gekrümmten Palmenstamm mit 5 gefächerten Palmwedeln und Tor-Laterne; die Stahl-Zitadelle trägt Dachzinnen, Kuppeltürme, Warntor, Fahnenmast und eine aktiv rotierende Dach-Radarschüssel.',
      'Karawanen (`N`) mit zweiköpfigem 3D-Zug-Brahmin (`src/game/world3d_engine.js`): Vor der hölzernen Planwagen-Deichsel zieht nun ein beladenes zweiköpfiges Brahmin samt Packtaschen-Sattel und Hörnern.',
      'Straßen-Leitpfosten, Seerosen, Ruinen-Fenster & Ereignis-Props (`src/game/world3d_engine.js`, `src/game/world3d/palette.js`): Überlandstraßen (`=`) erhalten geerdete Leitpfosten/Meilensteine, tiefes Wasser (`~`) vereinzelte Seerosenblätter, Ruinenmauern (`#`) abgedunkelte Fensterdurchbrüche, Funkmasten einen Schaltkasten mit Verstrebungsringen und Bergfuß-Verstecke einen aufgewühlten Erdhügel samt schrägem Spaten.'
    ]
  },
  {
    version: '15.33',
    datum: '2026-11-24',
    title: '3D-Live-Screenshot, Click-Sektorwechsel, Wasser-Blockierung & feinere 3D-POIs',
    punkte: [
      '3D-Live-Screenshot im Bug-Report repariert (`src/ui/ui_bug_report.js`, `src/game/world3d_engine.js`): `collectSameOriginCss()` filtert nun alle externen/relativen `url(...)`-Regeln für Safari-`<foreignObject>` heraus, `World3DEngine.mount()` blendet das darunterliegende 2D-`#game-canvas` sauber aus, `collectVisibleCanvases()` unterdrückt `#game-canvas` bei aktivem `#world3d-canvas` und sortiert nach `z-index`, und vor der Aufnahme wird mit echter Tageszeit & Wetter frisch gerendert.',
      'Sektorwechsel per Click-Lauf (`src/ui/ui_input.js`, `src/game/world3d_engine.js`): Ein Klick hinter den Sektorrand (3D & 2D) oder ein erneuter Klick auf das eigene nicht-interaktive Randfeld führt den Auto-Walk bis zum Rand und tritt sauber in den Nachbarsektor über.',
      'Keine schwebenden Objekte im 3D-Hintergrund (`src/game/world3d_engine.js`): Die 3 schwebenden Deko-Inseln am Himmel wurden entfernt und durch 4 geerdete Eckpfosten direkt auf der Diorama-Sockelkante ersetzt.',
      'Tiefes Wasser (`~`) unpassierbar & Brücken-Garantie (`src/game/game_map.js`, `src/ui/ui_input.js`): Flüsse und Seen (`~`) sind nun auch in der Oberwelt unpassierbar (mit Wasserspritzer-Feedback & Hinweis auf Brücken `+`); `ensureWalkableSpawn()` schlägt bei Bedarf eine minimale `+`-Brücke.',
      'Mehr 3D-POI-Details (`src/game/world3d_engine.js`): Vault 101 erhält Dachrahmen, Lüfter & Eingangsrampe; Steinbrunnen zeigen Kurbel, Seil, Hänge-Eimer & Wasserspiegel; Super-Duper-Mart erhält Klimagerät & Vordach; Funkturm zeigt Verstrebungsringe & Richtfunk-Trommel; Geisterstadt ergänzt Schornstein & vernagelte Bretter; Truhen zeigen Stufendeckel & Eckbeschläge.'
    ]
  },
  {
    version: '15.32',
    datum: '2026-11-24',
    title: 'Mehr 3D-Detailgenauigkeit: Brückengeländer, Ruinen-Trümmer, Feldlager & V.A.T.S.-Kulisse',
    punkte: [
      'Detailreiche 3D-Straßen & Brücken (`src/game/world3d_engine.js`, `src/game/world3d/palette.js`): Überlandstraßen (`=`) erhalten ausgerichtete gelbe Mittelstreifen, mehrteilige Rostwracks und echte Ausleger-Straßenlaternen samt Lampenschirm; Brücken (`+`) zeigen nun Querbohlen, 4 Eckpfosten und seitliche Geländer entlang der Flussachse.',
      'Zerschossene 3D-Ruinen, Berggrate & reiche Flora (`world3d_engine.js`, `world3d/palette.js`): Oberflächen-Mauern (`#`) tragen Trümmer-Zinnen und herausragende Bewehrungsstäbe; Bergpässe (`^`) und Gipfel (`Y`) erhalten zerklüftete Schulterfelsen sowie einen zweistufigen Schneekragen; tote Bäume verzweigen sich mit Wurzelstock und 3 Ästen, lebende Ödland-Bäume mit mehrteiligen Kronenbüscheln, Wüstenpalmen mit 6 Wedeln und Uferschilf mit braunen Rohrkolben.',
      'Vollwertiges 3D-Ödland-Feldlager (`campHere`) (`src/game/world3d_engine.js`): Das eigene Lager wächst zu einem Ensemble aus A-Frame-Zelt mit Firststange & Eingang, Schlafmatte, Vorrats-Truhe mit Messingband, 6-Steine-Lagerfeuer mit gekreuzten Scheiten, Koch-Dreibein samt Kessel und zweischichtiger flackernder Flamme.',
      'Taktische 3D-V.A.T.S.- & Duell-Kulisse (`src/game/world3d_engine.js`): Die Kampfbühne ergänzt nun auch für Ödland/Gebirge (Ölfaß & schiefes Straßenschild) sowie Wüste (Saguaro-Kaktus) passende Arena-Requisiten samt Sandsack-Deckung am Boden.'
    ]
  },
  {
    version: '15.31',
    datum: '2026-11-24',
    title: 'Individuelle 3D-POI-Wahrzeichen, Taktik-Alarm & Biom-Laufspuren',
    punkte: [
      'Unverwechselbare 3D-POI-Wahrzeichen & Schloss-Statuslampen (`src/game/world3d_engine.js`): Supermarkt (`S`), Höhle (`H`), Militärbunker (`A`), Raider-Lager (`R`), Funkturm (`K`), Geisterstadt (`G`), Oase Neu-Arroyo (`O`), Stahl-Zitadelle (`Z`), Steinbrunnen (`b`) und Ödland-Abwurfkapsel (`!`) erhalten eigene architektonische 3D-Modelle samt roter/grüner `DoorSecurity`-Statusleuchte direkt über den Eingängen.',
      '3D-Sektor-Rand-Wegweiser (`N/O/S/W`) (`src/game/world3d_engine.js`): An erkundeten Überlandstraßen (`=`) zum Nachbarsektor stehen nun verwitterte 3D-Wegweiser mit Richtungsbalken und Bernstein-Leuchtboje für direkte Orientierung.',
      'Taktische Kreatur-Aufklärung & Alarm-Ausrufezeichen (`world3d_engine.js`, `src/ui/ui_input.js`): Alarmierte Sektor-Kreaturen zeigen in 3D ein hüpfendes `!`-Alarm-Abzeichen; bei Nacht bleiben unentdeckte Monster-Pips außerhalb des Taschenlampen-Lichtkegels verborgen, und der Karten-Hover nennt nun Namen, Level, Boss-Rang, `ALARMIERT`-Warnung sowie Tür-Schlossstatus (`🔒 Verriegelt` / `🔓 Offen`).',
      'Biom- & Untergrund-Laufspuren + 2D/3D-Wasser-Waten (`world3d_engine.js`, `game_render.js`): Schritte im Wasser (`~`/`b`/`p`) werfen in 3D cyanfarbene Spritztröpfchen und in 2D animierte Wellenringe; Asphaltstraßen, Schnee, Wüste, Sumpf und Vulkanasche erzeugen jeweils passende Staub-, Flocken- oder Funkenwolken.'
    ]
  },
  {
    version: '15.30',
    datum: '2026-11-24',
    title: 'Saubere 2D/3D-Höhenlandschaft, Ödland-Atmosphäre & 3D-Lichtkegel-Fix',
    punkte: [
      '3D-Taschenlampenkegel-Fix (`src/game/world3d_engine.js`): Die Geometrie von `flashConeMesh` ist nach `rotateX(-Math.PI/2)` nun exakt nach vorn (`-Z`) ausgerichtet, sodass der Lichtkegel am Boden exakt in Blickrichtung des Spielers und des Spotlights strahlt statt rückwärts.',
      'Gemeinsames kontinuierliches Höhenfeld (`src/game/game_terrain.js`): `TerrainSystem.buildHeightGrid()` und `sampleHeight()` berechnen aus der Karte ein gecachtes `51×51`-Eckpunkt-Höhenfeld mit bilinearer Interpolation für glatte Hänge zwischen Ebene, Hügel (`h`), Bergpass (`^`), Gipfel (`Y`) und eingetieften Flussbetten (`~`), während Städte & POIs plan verankert bleiben.',
      'Geschlossenes 3D-Vertex-Terrain (`src/game/world3d_engine.js`, `src/game/world3d/palette.js`): Das 3D-Diorama rendert statt isolierter Klötze ein zusammenhängendes Low-Poly-Gelände mit steigungsabhängiger Fels-/Böschungsfärbung, versenkten Flussbetten sowie Steigungen folgenden Überlandstraßen (`=`); Figuren, Begleiter, Kreaturen und Pfadmarker gleiten stufenlos über Hänge.',
      'Weicher 2D-Höhenlift & Kontrast „lebendig, aber auch tot zugleich“ (`game_render.js`, `world3d_engine.js`): Gleitender 2D-Lauf-Lift, Hügel-Geröllrampen und Senken-Nebel; in kargen Ödland-Zonen stehen verdorrte Baumgerippe und Rostschrott, während an Flussufern sattes Moos, Schilf und lebendige Bäume überdauern.'
    ]
  },
  {
    version: '15.29',
    datum: '2026-11-24',
    title: 'Lebende 3D-Sektor-Kreaturen, Boss-Telegraph-Aura, Begleiter-Duell & taktische 3D-Minispiele',
    punkte: [
      'Lebende, sichtbare Sektor-Kreaturen in 2D & 3D (`src/game/game_map.js`, `game_render.js`, `game_radar.js`, `world3d/characters.js`, `world3d_engine.js`): Patrouillierende Ödland-Kreaturen erscheinen als echte sichtbare Figuren (`M`), reagieren auf Geräusche & Taschenlampen-Lichtkegel und werden im 3D-Diorama mit 19 eigenen Anatomien (`radRoach`, `wildDog`, `moleRat`, `nightstalker`, `yaoGuai`, `gulper`, `centaur`, `gecko` u. v. m.), Boss-/Legendär-Kronen sowie Laufrichtungs- & Bein-/Arm-/Flügel-Animation dargestellt.',
      '3D-Boss-Telegraph-Aura & Begleiter-Nachsetzen im 3D-Duell (`src/game/world3d_engine.js`, `world3d_bridge.js`, `game_combat.js`): Boss-Aufladungen (`overcharge` cyan, `frenzy` orange, `smash` rot) werden als pulsierender 3D-Gefahrenring samt Boss-Zittern sichtbar; `World3D.triggerCompanionAttack(isCrit)` animiert Ausfallschritte, Tracer und Trefferfunken des Begleiters im 3D-Duell.',
      'Taktile 3D-Minispiele vervollständigt (`src/game/world3d/minigame_scenes.js`, `src/game/world3d_engine.js`): Bombe entschärfen (`defusal`) und Schlösserknacken (`lockpicking` mit Zylinder-Test sowie Links/Rechts-Dietrich-Pads) sind direkt per Klick im 3D-Fenster bedienbar.',
      '3D-Sektor-Karten-Politur (`src/game/world3d_engine.js`): Vollständiges POI-Hover-Highlighting (`Z`, `G`, `H`, `X`, `!`, `v`, `E`, orange `D`-Portale, rote `M`-Kreaturen), Straßenlaternen entlang von Überlandstraßen (`=`) sowie goldene Truhenbeschläge auf Beutekisten (`X`/`B`).'
    ]
  },
  {
    version: '15.28',
    datum: '2026-11-24',
    title: 'Taktile 3D-Minispiele, 3D-Kochritual, 3D-Rucksack-Evolution, 3D-Stadttor & Kampf-Partikel',
    punkte: [
      'Direkt klickbare 3D-Minispiele (`src/game/world3d/minigame_scenes.js`, `src/game/world3d_engine.js`): `memory`, `wiring`, `safecracker` und `dice` reagieren per Raycasting direkt auf Klicks im 3D-Fenster samt Hover-Badge; das Schaltkreis-Minispiel (`wiring`) rendert jetzt echte 3D-Leitungssegmente entsprechend der aktuellen Drehung.',
      '3D-Kochritual & alle Gerichte in 3D (`templates/camp.html`, `src/ui/ui_view_camp.js`, `src/game/world3d/preview_models.js`): Während des Kochens zeigt `#camp-cook-3d-stage` ein flackerndes 3D-Kochfeuer/Kessel/Labor-Setup (`buildCookingPotPreviewContent`), danach dreht sich das frisch gekochte Gericht (oder verkohltes `burnt_meat` samt Glut) direkt auf dem 3D-Podest; zudem erhalten Nuka-Sorten (`cherry`, `quartz`, `boost`) und Eintöpfe/Spieße/Steaks eigene 3D-Meshes.',
      '3D-Rucksack-Manager & 6 distinkte Tier-Modelle (`src/ui/ui_render_overlays.js`, `src/game/world3d/preview_models.js`): `openBackpackManager()` erhält den interaktiven `#backpack-3d-stage`-Scanner mit Live-Vergleich beim Überfahren aller Stufen von `backpack_frame` (Rohrgestell) bis `backpack_expedition` (Solar-Antennen-Pack).',
      '3D-Kampf-Partikel & K.O.-Effekt (`src/game/world3d_engine.js`): V.A.T.S.- & Duell-Bühne besitzen einen animierten 3D-Partikelpool (`_spawnVatsBurst`) für Treffer-, Crit-, Plasma-, EMP-, Feuer-, Stimpack- und Gegentreffer-Funken sowie eine K.O.-Kipp-Animation für besiegte Gegner.',
      '3D-Stadt-Eingangscinematic, Hologramm-Kompass & Nacht-Glühwürmchen (`src/ui/ui_overlay_scenes.js`, `shell/style.css`, `src/game/world3d_engine.js`): Hinter den öffnenden Stadttoren läuft nun live das 3D-Stadt-Diorama (`#city-3d-backdrop`); das Weltkarten-Hologramm zeigt 4 leuchtende Himmelsrichtungs-Marker (`N/O/S/W`), und nächtliche Wald-/Sumpf-/Dschungel-Sektoren lassen Glühwürmchen schweben.'
    ]
  },
  {
    version: '15.27',
    datum: '2026-11-24',
    title: '3D-Bugfixes, Live-Screenshots, 3D-Munitionsmodelle, Tutorial-/Menüsperre & Wiki-Ortsscanner',
    punkte: [
      '3D-Charakter- & Item-Vorschau korrigiert (`src/game/world3d_bridge.js`, `src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`, `preview_models.js`, `style.css`): `ResizeObserver` + `rAF`-Resize beheben die abgeschnittene/gestauchte Darstellung auf versteckt gemounteten Bühnen (`#char-3d-stage`, `#item-3d-stage`); Preview-FOV (`42°`), dynamischer Kameraabstand, kompaktes Podest und weichere `.artwork-soft`-Maske (`96%`) verhindern Kreis-Abschnitte.',
      'Alle 6 Munitionstypen & Detail-Meshes in 3D (`src/game/world3d/preview_models.js`): `ammo_10mm`, `ammo_shotgun`, `ammo_556`, `ammo_308`, `ammo_cell` und `ammo_flamer` besitzen jetzt eigenständige, sofort unterscheidbare 3D-Modelle im Rucksack-Scanner und Item-Dialog.',
      'Live-Bug-Screenshots mit 3D-Bühnen (`src/ui/ui_bug_report.js`): `#scene-3d-canvas`, `#vault-3d-canvas` und `#preview-3d-canvas` werden als echte 3D-Hintergrundlayer erfasst, Parent-Karten im Klon sauber transparent gemacht und ein frisches `renderPreviewFrame()` vor der Aufnahme gezeichnet.',
      'Touch-Wisch-Sperre, Tutorial & Menü-Schutz (`style.css`, `src/ui/ui_render_minigames.js`, `ui_tutorial.js`, `ui_render_core.js`, `ui_core.js`, `ui_input.js`, `ui_overlay_scenes.js`, `ui_desktop_dock.js`): Horizontales Verschieben in Overlays und Minispiel-Trainern ist gesperrt; Tutorial-Schritte schalten bei eigenem Ansichtswechsel sofort weiter und unterscheiden samt mobilem Steuerungshinweis zwischen 3D-Touch und 2D-Joystick; laufende Welt-Interaktionen und Vault-Einzug sperren unnötige Menüpunkte (`Bug melden` & Systemwechsel bleiben frei).',
      'Mehr 3D im Wiki & bei Meilensteinen (`src/wiki/wiki_render.js`, `src/ui/ui_render_overlays.js`): Das Orts-Lexikon (`locs`) erhält den interaktiven `#wiki-loc-3d-dock`-Scanner für Städte, Vault 101, Geisterstadt und Ödland-Biome; Level-Up-Banner (`#levelup-3d-stage`) und Game-Over-Chronik (`#gameover-3d-stage`) zeigen den eigenen Charakter in 3D.'
    ]
  },
  {
    version: '15.26',
    datum: '2026-11-24',
    title: '3D-Qualitätsstufen, Direktklick-Stadtgebäude, Duell-Kamera, 3D-Wetter & Koop-2D/3D-Mix',
    punkte: [
      'Direkt-Klick & 3D-Qualitätsstufen (`src/ui/ui_settings.js`, `src/game/world3d_bridge.js`, `src/game/world3d/scenes_diorama.js`, `src/game/world3d_engine.js`, `src/ui/ui_view_town.js`): Click-to-Move zeigt jetzt einen pulsierenden grünen Zielring im 3D-Terrain; Stadt- und Siedlungsgebäude im 3D-Diorama lassen sich direkt im 3D-Raum anvisieren und anklicken (`UI.openTownBuildingAction`); in den Einstellungen gibt es die drei Stufen Leistung (`low`), Ausgewogen (`medium`) und Ultra (`high`).',
      '3D-Duell-Kamera im normalen Kampf (`src/game/world3d_engine.js`, `src/game/world3d_bridge.js`, `src/game/game_combat.js`, `src/ui/ui_view_combat.js`): Auch außerhalb des V.A.T.S.-Fokus zeigt der Kampf eine dreidimensionale Duell-Bühne mit Spieler-Avatar, aktivem Begleiter und Gegner samt Rückstoß-, Strahl-/Projektil- und Stimpack-Heilanimationen sowie direktem Wechsel über `#btn-vats-duel-cam`.',
      '3D-Wetterpartikel & restliche Innenräume (`src/game/world3d/palette.js`, `src/game/world3d_engine.js`, `src/game/world3d/scenes_diorama.js`, `src/ui/ui_input.js`, `src/ui/ui_core.js`): Biom- und wetterabhängige 3D-Partikel für Regen, Sandsturm, Rad-Sturm, vulkanische Asche und Schnee skalieren mit der 3D-Qualitätsstufe; dedizierte 3D-Räume für Arena, Kopfgeldwand, Gefährten-Lounge, Rathaus/Stadtplatz sowie eine 3D-Vorschau in der Charaktererstellung (`#new-char-3d-stage`) vervollständigen alle Innenansichten.',
      'Koop-2D/3D-Mix-Absicherung (`src/coop/coop_session.js`, `src/ui/ui_coop_combat.js`, `src/game/world3d_engine.js`, `src/game/world3d_bridge.js`): Ein Teilnehmer kann im selben Koop-Lauf klassisches 2D nutzen, während der Partner gleichzeitig in 3D spielt – mit kamera-relativer WASD-/Pfeilsteuerung, lokalem Live-2D/3D-Schalter (`#coop-toggle-render-btn`) im Koop-HUD ohne Reload, leuchtenden 3D-Taktik-Pings und parallelem 2D-/3D-Koop-Kampf.',
      'Shop-/Inventar-/POI- & Charakterwahl-3D (`src/game/world3d/scenes_diorama.js`, `preview_models.js`, `world3d_engine.js`, `src/ui/ui_view_town.js`, `ui_view_inv.js`, `ui_render_overlays.js`, `ui_overlay_scenes.js`, `ui_core.js`): Geisterstadt-Innen-Dioramen (`ghost_boss`/`ghost_scavenge`), 3D-Item-Drehteller im Shop (`#shop-3d-item-stage`), 3D-Rucksack-Scanner im Inventar (`#inv-3d-preview-stage`), 3D-POI-Vorschauen in Wasserquelle/Ödland-Event/Wanderer-Begegnung, 3D-Bewohner-Vorschau in der Charakterauswahl (`#char-select-3d-stage`), Nachthimmel-Sterne, 3D-Dungeon-Eingangsportal, Monster-Gefahrenringe, biomspezifische Arena-Props sowie 3D-Karawanen, Quest-Zielsäulen & Koop-Bake auf der Weltkarte.',
      'Werkbank-/Lager-/Wiki-3D & Himmels-/Dungeon-Atmosphäre (`src/ui/ui_view_town.js`, `src/ui/ui_view_camp.js`, `src/wiki/wiki_render.js`, `src/game/world3d_engine.js`, `src/game/world3d/palette.js`): Live-3D-Item-Vorschau an der Werkbank (`#crafting-3d-item-stage` für Baupläne & Modding), in der Lager-Truhe (`#camp-3d-item-stage`) sowie im Gegenstands-Wiki (`#wiki-item-3d-dock` mit `🔮 3D`-Scanner pro Item); bogenförmig wandernde 3D-Sonne bzw. strahlender Atom-Vollmond (`celestialGroup`) und schwebende 3D-Sporenpartikel (`spores`) in Dungeons.'
    ]
  },
  {
    version: '15.25',
    datum: '2026-11-24',
    title: '3D-Innenräume, Bestiarium-Scanner, 3D-Avatar-Gear & GLB-Hybrid-Pipeline (Phase 1E–2E)',
    punkte: [
      '3D-Stadt-Innenräume (`src/game/world3d/scenes_diorama.js`, `src/game/world3d_engine.js`, `src/ui/ui_view_town.js`): Klinik (Auto-Doc-Liege mit bewegtem Scan-Bogen & Arzt), Werkbank (Stahl-Schraubstock, Blaupause & funkelnder Laser-Schweißarm) und Handelsposten (Tresen, Kasse, Nuka-Regal & Händler) besitzen jetzt dedizierte 3D-Innenraum-Bühnen.',
      '3D-Dungeon-Eingang, Karawanen-Händler & Bestiarium (`src/game/world3d/dungeon_props.js`, `preview_models.js`, `src/wiki/wiki_render.js`, `src/ui/ui_render_overlays.js`): Dungeon-Eingang, Karawane und alle 19 Bestiarium-Kreaturen sind drehbar in 3D inspizierbar, samt weicher Begegnungskamera.',
      'Lebendige 3D-Oberwelt, Laufpfad & Welthologramm (`src/game/world3d/characters.js`, `palette.js`, `src/game/world3d_engine.js`): Karawanen-Planwagen, Koop-Gefährten mit Halo, sichtbare Helme/Gasmasken/Hüte & individuelle 3D-Waffen (Minigun, Flammenwerfer, Energie, Zielfernrohr-Gewehr, Schlagringe) direkt am Avatar, wandernde Tagesschatten, Glutfunken, `pathGroup`-Laufpfad auf Höhenniveau und treibende RAD-Wolken/Sturmbänder im Welthologramm.',
      'Reaktives 3D-V.A.T.S. & GLB-Hybrid-Pipeline (`src/game/world3d/asset_loader.js`, `src/game/world3d_engine.js`): Waffenspezifische 3D-VFX, Crit-Schockwellen, Kamera-Rückstoß-Kick, Biometrie-Scan-Ring, Verkrüppelungs-/Blutungs-Signale sowie `World3DAssets` (optionales Nachladen & Auto-Skalieren von `.glb`-Modellen für Gegner, Avatar, Gefährten, Karawane & Items mit nahtlosem prozeduralem Low-Poly-Fallback).'
    ]
  },
  {
    version: '15.24',
    datum: '2026-11-24',
    title: 'Komplettes 3D-Upgrade: Begehbare Städte, Charakter- & Item-Vorschau, Themen-Dungeons, Dialog-Kamera & 3D-Minispiele',
    punkte: [
      'Modularisierte 3D-Engine & begehbare 3D-Städte (`src/game/game_town_hub.js`, `src/game/world3d/*`): Rusty Springs, Oase Neu-Arroyo, Stahl-Zitadelle und Geisterstadt sind im 3D-Modus echte 50×50-Karten mit Gebäuden, Händlern, Stationen, NPCs, Lager-Diorama und animiertem Vault-101-Tor.',
      '3D-Charakter-Biometrie & 3D-Item-Drehteller (`src/game/world3d/preview_models.js`, `src/ui/ui_render_views.js`, `src/ui/ui_render_overlays.js`): Die Charakteransicht zeigt im 3D-Modus einen drehbaren Biometrie-Scanner samt Begleiter und Ausrüstungsslots; Inventar- und Ausrüstungsdialoge zeigen alle Waffen, Rüstungen und Vorräte als echte 3D-Modelle mit Raritäts-Ring.',
      'Thematische 3D-Dungeons & Begegnungskamera (`src/game/world3d/dungeon_props.js`, `src/game/world3d_engine.js`, `src/ui/ui_overlay_scenes.js`): Alle 5 Dungeon-Typen erhalten eigene Licht-, Wand-, Tresor-, Schacht- und Interieur-Details; Wanderer- und Truhen-Begegnungen schwenken weich in eine nahe Gesprächs-Perspektive mit transparentem HUD.',
      'Taktile 3D-Minispiele (`src/game/world3d/minigame_scenes.js`, `src/ui/ui_render_minigames.js`): Alle 7 Minispiele (Schlossknacken, Terminal-Hacking, Würfelspiel, Bomben-Entschärfung, Memory, Schaltkreis & Tresor-Knacker) besitzen live reagierende 3D-Modelle direkt über dem Bedienfeld.'
    ]
  },
  {
    version: '15.23',
    datum: '2026-11-24',
    title: 'Kamera-relative 3D-Steuerung, V.A.T.S.-Flügel-Fix & ruhige Körperteil-Anzeige',
    punkte: [
      'Kamera-relative Laufsteuerung im 3D-Modus (`src/ui/ui_input.js`, `src/game/world3d_bridge.js`): `W`/`A`/`S`/`D`, Pfeiltasten und Touch-Joystick orientieren sich nun über `UI.resolveMapMoveDirection()` an `World3D.getOrbitYaw()`, sodass „Vorwärts“ immer in die gedrehte Kamerablickrichtung läuft.',
      'V.A.T.S.-Flügelmodell, 3D-Projektion & 2D-Hotspots (`src/game/world3d_engine.js`, `src/ui/ui_view_combat.js`): Blähfliege und Cazador erhalten echte, am Thorax verankerte Flügel-Pivots (`baseRotZ`), das 3D-Ziel-Bracket fokussiert den sichtbaren Flügel statt der Mitte über dem Rücken, und die Callout-Linien folgen den projizierten 3D-Körperteilen sowie korrigierten 2D-Ankern.',
      'Ruhiger Körperteil-Wechsel ohne Springen (`shell/style.css`, `templates/combat.html`, `src/ui/ui_view_combat.js`, `src/game/game_combat.js`): `.vats-node-callout.key-focus` bleibt `position: absolute`, `.vats-inspector-card` hat eine feste Mindesthöhe mit reservierter Tag-Zeile, `.vats-main-grid` verankert oben (`md:items-start`) und `Combat.moveSelection()` synchronisiert die 3D-Fokusmarkierung.'
    ]
  },
  {
    version: '15.22',
    datum: '2026-11-24',
    title: '3D-Minimap-Rotation, 3D-Navigationspfeil, begehbare Höhen/Tiefen, 3D-V.A.T.S.-Detailmodelle & Live-Bild-Fix',
    punkte: [
      'Mitdrehende 3D-Minimap & Navigationspfeil (`src/game/game_radar.js`, `src/ui/ui_navigation.js`, `src/game/world3d_engine.js`): Die Sektor-Minimap im 3D-Modus rotiert nun inklusive wanderndem Kompass-`N` live mit `orbit.yaw`, zeigt die Navigationsrichtung auf Minimap, schwebendem 3D-Pfeil, 3D-Weltkarten-Hologramm und dem mitdrehenden HUD-Kompass `#nav-pfeil`.',
      'Begehbare Höhen (`h`, `^`, `Y`) und Tiefen (`~`) in 2D & 3D + Sektor-Ausbruchsschutz (`src/game/game_map.js`, `src/game/game_terrain.js`, `src/game/game_render.js`, `src/ui/ui_input.js`, `src/game/world3d_engine.js`): Oberwelt-Berge (`^`/`Y`) und Flussfurten/Senken (`~`) sind nun in 2D und 3D inkl. Klick-to-Move und gestufter 3D-Terrassenhöhe begehbar; `ensureWalkableSpawn()` öffnet per BFS zusätzlich jeden eingeschlossenen Alt-Sektor zum Rand.',
      'Hochdetaillierte 3D-V.A.T.S.-Gegnermodelle & Arena (`src/game/world3d_engine.js`): Alle 19 Gegner-Archetypen erhielten gegliederte organische/mechanische 3D-Modelle (Schattenwurf, Augen, Hörner, Scheren, Waffen, Skorpionschwanz, Protectron-Glasdom, Sentry-Minigun), biomspezifische Arena-Requisiten, ein 3D-Ziel-Bracket und direktes Körperteil-Raycasting per Tap/Klick.',
      'Bug-Report-Live-Vorschau im 3D-Modus & Three.js-Fix (`src/game/world3d_engine.js`, `src/ui/ui_bug_report.js`): Alle drei WebGL-Renderer nutzen `preserveDrawingBuffer: true` sowie `THREE.PCFShadowMap` (ohne Deprecation-Warnung), und die Screenshot-Erfassung priorisiert `#world3d-canvas`, `#worldmap-holo-canvas` und `#vats-3d-canvas` sauber.'
    ]
  },
  {
    version: '15.21',
    datum: '2026-12-19',
    title: '2D/3D-Abfrage nach Charakter-Start & geschützter Einstellungs-Wechsel',
    punkte: [
      '2D/3D-Auswahl nach START (`shell/index.html`, `src/ui/ui_core.js`, `src/ui/ui_input.js`): Die übersehene Modus-Leiste unten im Charakter-Menü ist entfernt; direkt nach `START` (oder Charakter-Erstellung) erscheint nun eine eigene Frage zwischen **Standard 2D** und **Experimentelles 3D**.',
      'Ingame-Wechsel nur in der Spielwelt mit Speichern & Neustart (`src/ui/ui_settings.js`, `src/game/world3d_bridge.js`): Der Moduswechsel erfolgt im Spiel ausschließlich über die Einstellungen, ist nur in der Spielwelt (`view === "map"`, außerhalb von Kampf, Minispielen und Koop-Gastsperre) freigeschaltet, sichert den Spielstand vorab und lädt das Spiel sauber neu.',
      'Einheitliche Ansicht ohne Kampf-/HUD-Umschalter (`src/ui/ui_render_core.js`, `templates/worldmap.html`, `src/ui/ui_view_combat.js`): Direkte Live-Umschalter auf Sektor-Karte, Weltkarte und im V.A.T.S.-Kampf wurden entfernt — Sektor, Weltkarten-Hologramm und V.A.T.S. folgen einheitlich der gewählten Ansicht.'
    ]
  },
  {
    version: '15.20',
    datum: '2026-12-19',
    title: '3D-V.A.T.S.-Kampfbühne, mehr 3D-Details, Ödland-Bugs & 3D-Bugfixes',
    punkte: [
      'Optionale 3D-V.A.T.S.-Kampfbühne (`src/ui/ui_view_combat.js`, `src/game/world3d_bridge.js`, `src/game/world3d_engine.js`): Über den `3D`/`2D`-Knopf im V.A.T.S.-Scanner oder automatisch bei aktivem 3D-Modus erscheint der Gegner als drehbares Low-Poly-3D-Hologramm samt leuchtendem Körperteil-Highlight beim Zielen, animierten Flügeln/Gliedern und 3D-Treffer-Effekten.',
      'Mehr 3D-Atmosphäre & lebende Ödland-Bugs (`src/game/world3d_engine.js`): Warm flackerndes Lagerfeuer-Licht, beleuchtete Stadtruinen-Fenster, Dungeon-Stirnlampen-Kontrast, Lauf-Staubpartikel sowie krabbelnde 3D-Rad-Käfer und schwirrende Glüh-Insekten auf der Insel.',
      '3D-Bugfixes (`src/game/world3d_engine.js`): Präzises Hügel-Raycasting beim Klick auf Anhöhen (`h`), kompletter Map-Hash gegen veraltete Sektor-/Dungeon-Meshes, 2-Finger-Pinch-to-Zoom ohne Fehlklicks sowie Sektor-/Höhen-Hover-Tooltip im 3D-Weltkarten-Hologramm.'
    ]
  },
  {
    version: '15.19',
    datum: '2026-12-19',
    title: 'Optionaler Low-Poly-3D-Diorama-Modus (2D bleibt Standard)',
    punkte: [
      '2D-Pip-Boy bleibt unverändert Standard (`src/game/world3d_bridge.js`, `src/ui/ui_settings.js`): Three.js liegt sauber abgetrennt in einem Lazy-Bundle (`world3d.js`), das erst beim Umschalten auf 3D geladen wird. Ohne WebGL greift ein nahtloser 2D-Fallback.',
      'Dreifacher schneller Zugang (`shell/index.html`, `src/ui/ui_render_core.js`, `src/ui/ui_settings.js`): Umschaltbar direkt auf dem Charakter-Auswahlbildschirm, jederzeit live über den `3D`/`2D`-Button auf der Karte sowie in den Einstellungen.',
      'Low-Poly-3D-Diorama (`src/game/world3d_engine.js`): Schwebende 50×50-Ödlandinsel mit 3D-Hügelplateaus (`h`), schroffen Low-Poly-Bergen (`^`/`Y`), Kegel-Tannen, animiertem Wasser (`~`), leuchtenden RAD-Wolken-Kuppeln, blinkenden Funkmasten, Tag/Nacht-Beleuchtung + 3D-Taschenlampe, Low-Poly-Figuren, Orbit-Kamera und Klick-to-Move.'
    ]
  },
  {
    version: '15.18',
    datum: '2026-11-24',
    title: '2.5D-Hügel-Plateaus, Bergkämme, Höhen-Taktik & Sektor-Terrain-Ereignisse',
    punkte: [
      '2.5D-Hügel-Plateaus & verbundene Bergkämme (`src/game/game_render.js`, `src/ui/ui_view_world.js`): Zusammenhängende `h`-Plateaus mit NW-Sonnenkante und 2.5D-Südböschung, verbundene `^`/`Y`-Gebirgsgrate, `-4px`-Höhenversatz mit Bodenschatten auf Anhöhen und kräftigeres Weltkarten-Hillshading.',
      'Höhen-Taktik & Strahlungsschutz (`src/game/game_terrain.js`, `src/game/game_map.js`, `src/game/game_combat.js`, `src/game/world_air.js`): Auf Anhöhen (`h`) gibt es **+2 Felder Sichtradius**, **+10 % Fernkampf-V.A.T.S.-Trefferchance** (+5 % Nahkampf), **-30 % RAD-Dosis** in bodennahen Strahlungswolken sowie `▲ ANHÖHE`-Badge im HUD und im V.A.T.S.',
      'Atmosphäre, Wasser & Terrain-Ereignisse (`src/ui/ui_view_combat.js`, `src/game/game_terrain.js`, `src/game/game_radar.js`): Biom-/höhenpassender V.A.T.S.-Horizont, animierte Fluss-Glanzwellen (`~`), biomspezifische Straßendetails, **Funkmasten auf Hügeln** (`14`-Felder-Radarscan) und **verschüttete Bergfuß-Verstecke**.'
    ]
  },
  {
    version: '15.17',
    datum: '2026-11-24',
    title: 'RobCo-Computer-Terminal-Boot',
    punkte: [
      'Neues ROBCO-OS-Terminal-Design für den Start (`shell/index.html`, `shell/style.css`): Zeigt Status-LED, aktuelle Boot-Phase (`POST` bis `READY`), Zielkreuz-/Radar-Telemetrie, segmentierten Fortschrittsbalken, Shell-Promptbar mit blinkendem Cursor und einen klaren `[ENTER]`-Überspringen-Button (bei `pipboy_boot_seen` und `prefers-reduced-motion` weiter sofort überspringbar).',
      'Passendes Uplink-Ladefenster (`src/ui/ui_core.js`): Das `PLEASE STAND BY`-Overlay nutzt nun ebenfalls die aktualisierte CRT-Terminal-Box mit Live-Log (`#load-term-log`) und Segmentbalken.'
    ]
  },
  {
    version: '15.16',
    datum: '2026-11-24',
    title: 'Mobile GPU-Entlastung, Tab-Schonung & Sektor-Radar-Modul',
    punkte: [
      'Kein teures Backdrop-Blur mehr über Karten & Overlays (`templates/worldmap.html`, `src/ui/ui_render_views.js`, `src/ui/ui_render_overlays.js`, `src/ui/ui_render_core.js`): Entfernt `backdrop-blur-sm` über der Weltkarte und Modal-Ebenen für spürbar flüssigeres Pannen/Zoomen auf Mobilgeräten.',
      'Akku- & Hintergrund-Schonung (`src/ui/ui_core.js`, `src/network.js`): Der 1s-HUD-Ticker und der 5s-Netzwerk-Heartbeat pausieren bei verdecktem Tab (`document.hidden`) und synchronisieren beim Zurückkehren sofort über `visibilitychange`.',
      'Saubere Code-Struktur & Dock-Konsistenz (`src/game/game_radar.js`, `src/game/game_render.js`, `src/ui/ui_desktop_dock.js`): Sektor-Radar in ein eigenes Modul ausgelagert und Dock-Sprungbutton passend auf `AUFGABEN ▶` angeglichen.'
    ]
  },
  {
    version: '15.15',
    datum: '2026-11-24',
    title: 'Aufgabenliste auf aktive Aufträge fokussiert & aufgeräumtes Karten-HUD',
    punkte: [
      'Nur aktive & verfügbare Aufträge sichtbar (`src/ui/ui_view_journal.js`): Die Aufgabenliste zeigt in `AUFGABEN` keine gesperrten Zukunfts-Ketten (`??? Wird später freigeschaltet`) und keine gesperrten `AB LVL …`-Unikat-Prüfungen mehr an. Erledigte Aufträge wandern kompakt in einen standardmäßig eingeklappten Abschnitt `✔ ABGESCHLOSSENE AUFGABEN`.',
      'Karten-HUD ohne doppelte Weltkugel & Koordinaten (`src/ui/ui_render_core.js`, `shell/style.css`): Die redundante `🌍 SEKTOR [x,y]`-Pill (`#val-sector-display`) unter dem Radar ist entfernt — das klickbare Radar oben rechts übernimmt den direkten Sprung auf die Weltkarte, während `#nav-pfeil` nur bei aktivem Navigationsziel kompakt darunter erscheint.'
    ]
  },
  {
    version: '15.14',
    datum: '2026-11-24',
    title: 'Toasts unter der Header-Leiste, flüssigeres Rendering & Survival-Guide-Redesign',
    punkte: [
      'Toasts ohne Header-Überlappung (`shell/index.html`, `src/ui/ui_core.js`, `shell/style.css`): `#game-toast-container` sitzt im aktiven Spiel jetzt innerhalb von `#main-panel` direkt unterhalb von `#game-header` statt auf Höhe des Headers — Toasts werden nie mehr oben abgeschnitten und wechseln beim Ausloggen sauber in `#pipboy-case`.',
      'Performance gegen Mikroruckler (`src/network.js`, `src/game/game_core.js`, `src/game/game_render.js`, `src/ui/ui_render_core.js`, `src/ui/ui_input.js`, `shell/style.css`): `Network.sendHeartbeat(false)` drosselt Schritt-Spams, `drawLoop()` taktet im Leerlauf & Dialogen herunter, unerforschte Felder werden als Zeilen-Spans gezeichnet, Biome-Blending läuft nur noch für Gras/Bäume, die permanente Fullscreen-`.crt-flicker-tint`-Animation & teurer Toast-Blur sind entfernt und `UI.update()`/`mousemove` cachen ihre DOM-Zustände.',
      'Neues Survival-Guide-Design (`templates/wiki.html`, `src/wiki/wiki_render.js`, `src/wiki/wiki_manual.js`, `shell/style.css`): Das Wiki startet direkt im neuen Live-Hub (`manual`) mit Fortschrittsbalken, modernem Vault-Tec-Kopfbereich, Icon-Tab-Leiste und übersichtlichem 2-Spalten-Kartenraster auf Desktop-Bildschirmen.'
    ]
  },
  {
    version: '15.13',
    datum: '2026-11-24',
    title: 'Kollisionsfreies Karten-HUD, Rechtsbündiger Ziel-Kompass & Survival-Guide-Redesign',
    punkte: [
      'Karten-HUD & Ziel-Kompass oben rechts (`src/ui/ui_render_core.js`, `src/ui/ui_render_views.js`, `shell/style.css`): `.sector-hud-top` stapelt Sektor-Anzeige und `#nav-pfeil` jetzt vertikal rechtsbündig direkt unter dem Radar, sodass der Ziel-Button auf Smartphones nicht mehr in die obere Bildschirmmitte ragt; `#hud-mission-tracker` sitzt per dynamischem `--quickbar-clearance`-Abstand sauber oberhalb der Quickbar und kollidiert weder im Hoch- noch im Querformat.',
      'Neuer Survival Guide & Selbst-aktualisierende Wiki-Architektur (`src/wiki/wiki_registry.js`, `src/wiki/wiki_manual.js`, `src/wiki/wiki_render.js`, `templates/wiki.html`): Ausgelagert aus `ui_view_journal.js` in eigene Module mit globaler Enzyklopädie-Schnellsuche über alle 7 Tabs, Live-Datenbank-Kacheln im Handbuch, Item-Kategoriefiltern mit automatischen Drop-/Rezept-Querverweisen, Inventar-Vorratscheck bei Bauplänen, S.P.E.C.I.A.L.-Liveleiste & Rang-Balken bei Perks sowie Orts-Suche.',
      'Automatisierter Handbuch-Sync (`tools/wiki-docs.mjs`, `docs/README.md`): Synchronisiert Handbuch-Version und Live-Katalog-Statistiken direkt aus `app.js` und prüft die Aktualität automatisch per `--check`.'
    ]
  },
  {
    version: '15.12',
    datum: '2026-11-24',
    title: 'Kampf-Reload-Rettung (Schwarzbild-Fix), Cache-Busting & CRT-Monitor-Politur',
    punkte: [
      'Kein Schwarzbild mehr nach Kampf-Reload (`src/game/game_core.js`, `src/ui/ui_render_core.js`, `src/game/game_combat.js`): Lädt ein Spielstand mit aktivem Kampf (`view === \'combat\'` und lebendem Gegner), stellt `Game.init()` den Kampf direkt im `#view-container` wieder her statt in `UI.isCombatLocked(\'map\')` hängen zu bleiben; defekte Kampfstände ohne Gegner oder bei gescheitertem Template-Load fallen sauber auf die Karte zurück.',
      'Leer-Container-Schutz in `UI.switchView` & Abbruch-Cleanup in `Combat.start`: Blockiert ein laufender Kampf den Wechsel zu einer anderen Ansicht bei leerem `#view-container`, wird automatisch die Kampf-Ansicht nachgeladen; schlägt der Kampf-Template-Aufruf fehl, wird der Kampf-Lock wieder zurückgesetzt.',
      'Cache-Busting für iOS Safari & Service Worker (`shell/Version`, `sw.js`, `index.html`): Versionssprung auf `15.12` erneuert `style.css?v=15.12`, `app.css?v=15.12`, `app.js?v=15.12` und den Service-Worker-Cache `pipboy3000-15.12`, damit das CRT-Monitor-Design von Boot, Login & Charakterwahl auch nach Updates zuverlässig greift.'
    ]
  },
  {
    version: '15.11',
    datum: '2026-11-24',
    title: 'Aufgeräumtes Karten-HUD, Radar-Weltkarte, 60-FPS-Schleife, Mobil-V.A.T.S. & Perk-Scrollschutz',
    punkte: [
      'Sektor-HUD am Radar & Radar-Tap öffnet Weltkarte (`src/ui/ui_render_core.js`, `src/game/game_render.js`, `src/ui/ui_input.js`, `shell/style.css`): Sektor-Anzeige (`#val-sector-display`) und Navigationspfeil (`#nav-pfeil`) wandern aus der oberen Mitte direkt unter das kompakte Radar oben rechts; Tippen/Klicken auf das Radar öffnet direkt die Weltkarte.',
      'Entschlackte Karten-Quickbar (`src/ui/ui_render_views.js`, `shell/style.css`): Auf kleinen Displays (`< 640px`) kürzt `#hud-quickbar` lange Wortlabels zugunsten kompakter Symbole + Zähler ein, während der obere Mittelbereich vollständig frei bleibt.',
      'Flüssige 60-FPS-Render-Schleife (`src/game/game_core.js`): Die pauschale 30/15-FPS-Drosselung für High-DPR-Displays (`devicePixelRatio > 1.5`) wurde aufgehoben — während Bewegung und Animationen rendert die Karte wieder mit bis zu 60 FPS.',
      'Mobil-V.A.T.S., Perk-Scrollschutz & Weltkarten-Buttons (`shell/style.css`, `src/ui/ui_render_views.js`, `templates/worldmap.html`): Im schmalen Hochformat (`< 640px`) nutzt V.A.T.S. ein kompakteres Monster-Feld ohne doppelte Chip-Leiste und größere, kontrastreichere Schriften; `UI.renderStats()` bewahrt die Scroll-Position beim Vergeben von Perks/S.P.E.C.I.A.L., und `.action-button.hidden` sowie `.worldmap-confirm-actions` korrigieren verschobene untere Weltkarten-Schaltflächen.'
    ]
  },
  {
    version: '15.10',
    datum: '2026-11-24',
    title: 'V.A.T.S. 3.0 Direkt-Zielsystem, Kampf-Ausbruchsschutz, Taktik-Leiste & Laptop-Lesbarkeit',
    punkte: [
      'V.A.T.S. 3.0 mit großem interaktivem Gegner-Diorama (`templates/combat.html`, `src/ui/ui_view_combat.js`, `src/game/game_combat.js`, `shell/style.css`): Deutlich vergrößertes Gegnerbild (`max-w-[min(86vw,340px)]` / Desktop bis `420px`) mit direkt anklickbaren Körperteil-Callouts samt SVG-Führungslinien, Live-Ziel-Telemetrie (Trefferchance, `~Min–Max DMG`, `% KRIT`, Panzerung, `🛡️ KONTER!`) sowie waffenspezifischen Treffer-VFX exakt auf der getroffenen Stelle.',
      'Vollständiger Kampf-Ausbruchsschutz (`src/ui/ui_render_core.js`, `src/ui/ui_core.js`, `src/ui/ui_desktop_dock.js`, `src/ui/ui_friends.js`, `src/ui/ui_render_views.js`, `src/ui/ui_render_overlays.js`, `src/ui/ui_input.js`): Während eines aktiven Kampfes blockieren `UI.isCombatActive()` / `UI.isCombatLocked()` jede Kampf-Umgehung über Charakter-Header (`#header-char-info`), Navigationsbuttons, Menü-/Overlay-Aufrufe, Side-Dock-Tabs/Items sowie Coop-Beitrittspopups und markieren gesperrte Schaltflächen klar mit `.combat-locked`.',
      'Responsive Taktik-Leiste (`#vats-tactical-bar` in `src/ui/ui_view_combat.js`, `shell/style.css`): Auf großen Bildschirmen erscheinen wieder ungekürzte Bezeichnungen (`STIMPAK`, `SUPER-STIM`, `RADAWAY`, `SPLITTER`, `EMP`, `BLITZ`, `STEALTH`, `JET`, `BUFFOUT`); auf kleinen Displays und im Smartphone-Landscape blendet die Leiste sauber auf kompakte Symbole + Zähler um.',
      'Laptop-Lesbarkeit & Arcade-Sync (`shell/style.css`, `templates/combat.html`, `src/ui/ui_desktop_dock.js`, `/index.html`, `/arcade/games.json`): Gedämpfte Scanlines (`opacity-[0.06]`), stärkere Kontraste, Textschatten und vergrößerte Schriften für Badges, Statuszeilen, Side-Dock und Kampf-Log auf Laptop-Displays (`1388×871`) sowie Versions-Sync auf `V15.10`.'
    ]
  },
  {
    version: '15.09',
    datum: '2026-11-24',
    title: 'Boss-Telegraphen & V.A.T.S.-Konter, Dungeon-Props, Taktik-Wetter, Lazy-Chunk & Arcade-Sync',
    punkte: [
      'Boss-Telegraphen & V.A.T.S.-Konter (`src/game/game_combat.js`, `src/ui/ui_view_combat.js`): Bosse bereiten nun alle 2 Züge erkennbare Spezialangriffe vor (`ÜBERLADENER PLASMA-STRAHL`, `SPRUNG-RASEREI`, `WUCHT-SCHMETTERER`), die live im V.A.T.S.-Banner angekündigt und per gezieltem Körperteil-Treffer (`🛡️ KONTER!`, +15% DMG), `Kryo-Zelle`, `EMP-Granate`, `Blendgranate` oder `Stealth Boy` unterbrochen werden können.',
      'Dungeon-Requisiten, Straßen-Details & taktische Wettereffekte (`src/game/game_render.js`, `src/game/world_air.js`): Alle 5 Dungeon-Typen (inkl. `raider`-Wellblech/Stacheln & `cave`-Kristalladern) sowie Ödland-Straßen erhielten neue Boden-/Wanddetails; `WorldWeather.getTacticalEffects` steuert im Freien Sichtradius (`dust` `-2`, `rain` `-1`, `radstorm` `-3`), Fernkampf-Trefferchance (`-5%` bei `dust`/`radstorm`) und dämpft bei `rain` RAD-Wolken um `35%`.',
      'Schlankeres Initial-Bundle & Lazy-Loading (`build.mjs`, `entries.mjs`, `shell/sw.js`, `src/ui/ui_patch_notes.js`, `src/ui/ui_patch_notes_archive.js`): Historische Patch-Notizen (v11–v14) werden in `patch_notes_archive.js` ausgelagert, über den Service Worker vorgecacht und erst beim Laden älterer Notizen nachgeladen; `shell/index.html` preloaded zudem die VT323-Schriftart.',
      'CI-Playwright-Viewport-Checks & Arcade-Savegame-Vorschau (`.github/workflows/pipboy-verify.yml`, `tools/viewport-check.mjs`, `/index.html`, `/arcade/dashboard.js`, `/arcade/games.json`): Neue automatisierte Viewport-Prüfung für Desktop, Mobile Portrait & Mobile Landscape sowie Live-Savegame-Vorschau und Versions-Sync im Root-Arcade-Launcher (`V15.09`).'
    ]
  },
  {
    version: '15.08',
    datum: '2026-11-24',
    title: 'POI-Ausbau auf der Karte, V.A.T.S.-Archetypen (51/51), RAD-Sturm-Schutz & Arcade-Portal',
    punkte: [
      'Optischer Ausbau aller Karten-POIs (`src/game/game_render.js`, `src/ui/ui_view_world.js`): Alle 10 Hauptorte (`Vault 101` im Vault-Tec-Blau/Gold-Design, `Rusty Springs` mit Wasserturm/Laden/Klinik/Feuertonne, `Oase Neu-Arroyo` mit Palmenwedeln & Holzsteg, `Stahl-Zitadelle` mit Radar & Warnbaken, `Geisterstadt`, `Super-Duper-Mart`, `Verstrahlte Höhle`, `Militärbunker`, `Raider-Lager`, `Funkturm` mit Funkwellen) sowie `Karawane`, `Lagerzelt`, `Brunnen`/`Wasserstellen` und `Truhen` erhielten einheitliche CRT-Plaketten, Live-Türstatus-LEDs (`DoorSecurity`), Nacht-Scheinlichter sowie unterschiedliche Taktik-Rahmen auf der Weltkarte (Achteck für Städte/Vault, Raute für Dungeons).',
      'V.A.T.S.-Waffenarchetypen für alle 51 Waffen (`src/game/game_combat.js`): `sniper_rifle`, `pipe_sniper`, `pipe_rifle`, `revolver_44`, `pipe_revolver`, `smg`, `unique_citadel_fist`, `sledgehammer`, `deathclaw_gauntlet`, `ripper`, `knuckles`, `rolling_pin`, `pipe_wrench` und `police_baton` nutzen jetzt ihre echten V.A.T.S.-Klassen (`sniper`, `pistol`, `auto`, `heavy_melee`, `blade`, `blunt`) statt des generischen `0`-AP-Fallbacks.',
      'RAD-Sturm-Schutz in allen 3 Städten & T-51b Power Armor (`src/game/world_air.js`): `WorldWeather._isSheltered` schützt nun auch in *Oase Neu-Arroyo*, *Stahl-Zitadelle* sowie allen Stadt-Ansichten; `getStormProtection` erkennt zusätzlich `power_armor_t51` und hohe `RAD_RESIST`-Ausrüstung (`>= 80`).',
      'Endgame-Hologramm, Mobile-Landscape & Arcade-Launcher (`src/ui/ui_render_views.js`, `shell/index.html`, `/index.html`, `/arcade/games.json`): `drawCharSilhouette` zeichnet auch `T-51b Power Armor` und `Synth-Rüstung` mit schwerer Schulterpanzerung, `#new-char-special-rows` nutzt ab `sm` ein 2-Spalten-Raster und die Pip-Boy-Karte im Arcade-Portal steht auf `V15.08`.'
    ]
  },
  {
    version: '15.07',
    datum: '2026-11-24',
    title: 'S.P.E.C.I.A.L., Perks 2.0, Klinik-Respec, Rezepte-Audit & Wiki-Ausbau',
    punkte: [
      'S.P.E.C.I.A.L.-Start-Build & Klinik-Respec (`shell/index.html`, `src/ui/ui_input.js`, `src/game/game_core.js`, `src/game/game_char_logic.js`, `src/ui/ui_view_town.js`): Im Charakter-Erstellungsfenster stehen 5 Archetyp-Presets (*Allrounder*, *Schütze*, *Schläger*, *Tüftler*, *Händler*) sowie eine freie `35`-Punkte-Verteilung (`1..10`) bereit. In jeder Stadt-Klinik setzt `🧬 NEURAL-RESPEC` Attribute und Perks gegen Kronkorken vollständig zurück.',
      'Transparenter S.P.E.C.I.A.L.-, Status- & Perk-Ausbau (`src/ui/ui_render_views.js`, `src/game/game_combat.js`, `src/data/data_core.js`): `S.P.E.C.I.A.L.` zeigt Basis + Ausrüstungsbonus = Effektivwert, Live-Wirkungen, Soft-Cap (`2 Pkt ab 10`) und `+5`-Schaltfläche; `STATUS` ergänzt abgeleitete Werte (`RAD-SCHUTZ`, `NAH-BONUS`, `AUSWEICHEN`, `HANDEL`, `XP-MOD`); `INT` gewährt `+2 %` XP ab Wert `7`, `AGI` skaliert die Fluchtchance (`35 %–90 %`) und `strong_back` korrigiert seinen Text auf `+5` Slots/Stufe.',
      'Perk-Kadenz & 3 neue Perks (`src/data/data_core.js`, `src/game/game_core.js`, `src/game/game_combat.js`, `src/game/game_inv_logic.js`, `src/game/game_world_logic.js`): Perk-Punkte erscheinen nun alle `2` Level (inkl. automatischer Altstand-Migration `_perkCadenceV2`); `Präzisionsschütze` (`sniper`), `Ödland-Sternekoch` (`master_chef`) und `Eiserner Magen` (`iron_belly`) erweitern die Perk-Auswahl auf `17` Talente in `3` filterbaren Kategorien.',
      'Rezepte-Audit, Werkbank-Vorschau & Karawane (`src/data/recipes.json`, `src/game/game_inv_logic.js`, `src/ui/ui_view_town.js`, `src/game/game_world_logic.js`): Alle `77` Rezepte (`62` Werkbank + `15` Lagerfeuer) und Materialquellen abgeglichen, Werkbank-`ZERLEGEN` um Ertrags-Vorschau ergänzt, Bauplan-Hinweise geschärft und doppelte Baupläne bei Händlern/Karawanen ausgeschlossen.',
      'In-Game-Wiki, Bestiarium, Handbuch & Tutorial (`src/ui/ui_view_journal.js`, `src/ui/ui_tutorial.js`, `docs/README.md`): `WIKI → PERKS` und `WIKI → QUESTS` bieten Kategorie-/Status-Filter, Suchleiste, Belohnungszeilen sowie Respec-Infos; im Bestiarium wird der Supermutanten-Drop sauber als `💰 Kronkorken` dargestellt und Handbuch/Tutorial zählen einheitlich alle `50` Quests und `9` Rüstungs-Sets.'
    ]
  },
  {
    version: '15.06',
    datum: '2026-11-24',
    title: 'Performance & Offline-PWA, S.P.E.C.I.A.L.- & Item-Balancing, Mobile-Landscape, Save-Backup & Barrierefreiheit',
    punkte: [
      'Offline-Fonts & PWA (`shell/fonts/`, `shell/style.css`, `shell/index.html`, `shell/admin.html`, `shell/sw.js`, `build.mjs`): `VT323` wird jetzt lokal als WOFF2 (`34 KB`, Latin & Latin-Ext) ausgeliefert und im Service Worker vorgeladen – kein externes Google-Fonts-CDN mehr erforderlich.',
      'Adaptive Loop- & HUD-Drosselung (`src/game/game_core.js`, `src/ui/ui_render_core.js`, `src/ui/ui_render_overlays.js`): `Game.drawLoop()` drosselt im Stillstand automatisch auf 15–30 FPS (bzw. ~2 FPS bei deaktivierten Effekten), `UI.update()` überspringt unveränderte HUD-Ticks per Signature-Dirty-Checking und die Geisterstadt-Erkennung läuft ereignisgesteuert ohne 1-Sekunden-Intervall.',
      'Balancing & Daten-Clean-up (`src/data/data_core.js`, `src/data/data_items.js`, `src/data/data_recipes.js`, `src/game/game_core.js`, `src/ui/ui_render_views.js`, `templates/shop.html`): `RAD_RESIST` einheitlich auf `hazmat_suit` (+85), `power_armor` (+100) und `gas_mask` (+20) umgestellt; `CHA` (Charisma) vollständig in `statLabels`, S.P.E.C.I.A.L.-Vergabe und neue Spielstände integriert sowie neue `CHA`/`LUC`-Boni auf Ausrüstung ergänzt; `craft_ammo` auf `ammo` bereinigt, `craft_bp_expedition` freigeschaltet und `switchView(\'shop\')` auf den `KAUFEN`-Tab korrigiert.',
      'Mobile-Landscape, JSON-Backup, Barrierefreiheit & V.A.T.S.-Audio (`src/ui/ui_settings.js`, `src/ui/ui_render_views.js`, `shell/style.css`, `shell/index.html`): Schriftgrößen-Skalierung (`Normal`, `+12%`, `+24%`), Hoher-Kontrast-Modus, `aria-live`/`progressbar`-Landmarks, `PipSaveBackup` für JSON-Export & -Import in den Einstellungen, V.A.T.S.-Sound-Events (`vats_open`, `vats_lock`) sowie Landscape-Feinschliff für flache Displays.'
    ]
  },
  {
    version: '15.05',
    datum: '2026-11-24',
    title: '6 Bugfixes & UI-Überarbeitungen: Weltkarte ohne Kopfleiste, PIN 2.0, Rucksack-Evolution, Loadouts, Abzeichen & Haarklammer-Stapel',
    punkte: [
      'Haarklammern stapelbar bis 20 (`src/data/data_items.js`, `src/game/game_core.js`): `lockpick` trägt jetzt `stackLimit: 20` (während `camp_kit` einzeln bleibt); bestehende lose Haarklammern werden beim Laden automatisch zusammengelegt.',
      'Ödland-Abzeichen erklärt (`src/game/game_inv_logic.js`, `src/ui/ui_render_views.js`): Alle 12 Abzeichen in `#char-milestones` zeigen ihre Bedingung und den Live-Fortschritt (`x/y`) direkt sichtbar an (statt nur im Hover-Tooltip) und öffnen beim Antippen oder über „❓ ERKLÄRUNG“ ein Erklär-Modal samt Rang-Siegel-Übersicht.',
      'Ausrüstungs-Loadouts repariert (`src/ui/ui_render_views.js`, `src/game/game_inv_logic.js`): Tote Aufrufe von `UI.renderCharacterTab` durch `UI.renderStats(\'stats\')` ersetzt, `EquipLoadouts.apply` in zwei Durchgängen (inkl. `back`-Slot zuerst und leerer Slots zuletzt) abgesichert, Toast-Rückmeldung ergänzt und Loadout-Leeren (`✕`) hinzugefügt.',
      'Weltkarte ohne Kopfleiste (`templates/worldmap.html`, `src/ui/ui_render_views.js`, `src/ui/ui_view_world.js`, `shell/style.css`): Die vollbreite `.worldmap-header`-Leiste wurde komplett entfernt; `.worldmap-stage` nutzt die volle Fläche, während `🎯 ZIEL`, `📍 ORTE`, `⌖` (Zentrieren) sowie `+`/`−`/`?`/`✕` als kompakte Eck-HUDs in den oberen Ecken schweben und die GPS-Leiste unten links Platz für den Kompass lässt.',
      'PIN-System 2.0 (`src/ui/ui_view_journal.js`, `src/ui/ui_render_core.js`, `src/ui/ui_render_overlays.js`, `src/ui/ui_desktop_dock.js`): Multi-Pin für bis zu 3 Missionen (`pinnedQuestIds` + Fokus-Pin), Übersicht `#quests-pin-bar` mit Direkt-Kartenlink, deutliche `☆ ANPINNEN`/`📌 FOKUS-PIN`-Schaltflächen, Fortschrittsbalken + `[↻]`-Wechsel/`[✕]`-Lösen direkt im Karten-HUD (`#hud-mission-tracker`) sowie Korrektur des Quests-Tabs im `DesktopDock`.',
      'Rucksack- & Upgrade-System (`src/game/game_inv_logic.js`, `src/data/data_core.js`, `src/ui/ui_view_inv.js`, `src/ui/ui_view_town.js`, `src/ui/ui_render_overlays.js`): Einheitliches `BackpackSystem` mit In-Place-Evolution angelegter Rucksäcke ohne vorheriges Ablegen, automatischer Übernahme von `+1..+5`-Upgrades und Rüstungs-Mods beim Ausbau, eigenem Rucksack-Manager-Modal (`UI.openBackpackManager()`) mit Kapazitäts-Aufschlüsselung und Entfernung des veralteten `backpack_frame`-Duplikats.'
    ]
  },
  {
    version: '15.04',
    datum: '2026-11-24',
    title: 'Landscape-Fix für EXP-Bug-Report & saubere V.A.T.S.-Kampfansicht',
    punkte: [
      'EXP-Leiste & Quick-Bug-Report im Querformat (`src/ui/ui_bug_report.js`, `src/ui/ui_core.js`, `shell/style.css`): Die Touch-Zielhöhe von `.hud-xp` im kompakten Landscape-Modus (`max-height: 540px`) wurde auf `20px` bei `8px` oberem Gehäuserand vergrößert, Kinder leiten Pointer-Events direkt an `.hud-xp` weiter, `setPointerCapture`/`pointerleave`-Schutz, `passive: false`-Touch-PreventDefault und `26px` Bewegungstoleranz verhindern vorzeitige Touch-Abbrüche beim 1s-Halten; zudem öffnet das Bug-Modal zuverlässig auch bei einem Screenshot-Fehler (mit Gegnerbild-Fallback in V.A.T.S.) und das Systemmenü „BUG MELDEN“ nutzt denselben Vorab-Screenshot-Pfad.',
      'V.A.T.S. im Querformat (`templates/combat.html`, `src/ui/ui_render_views.js`, `shell/style.css`): Im Landscape-Modus (`max-height: 540px`) ist der Kampfcontainer scrollfähig (`overflow-y: auto`), Gegnername, TP-Balken und Zugstatus bilden eine kompakte Kopfzeile ohne Überlappung durch `V.A.T.S. ACTIVE`, und ab `560px` Breite erscheinen Scannerbild und 2-spaltiges Körperteil-Raster platzsparend nebeneinander inklusive vollständig sichtbarer Taktik-, Gefährten- und Flucht-Leiste.'
    ]
  },
  {
    version: '15.03',
    datum: '2026-11-24',
    title: '5 Unikat-Artworks, anspruchsvolle Unikat-Spezialquests & gestärkte Multiplayer-Verbindung',
    punkte: [
      '5 eigene `#39ff14`-Artworks für alle benannten Unikate (`docs/muster/unique_*.png`, `img/items/unique_*.png`, `src/data/data_items.js`, `src/data/data_item_icons.js`): `unique_reaktor_plasma` (Grüner Zorn ★), `unique_rusty_carbine` (Staubläufer-Karabiner ★), `unique_arroyo_coat` (Mantel des Oasen-Hüters ★), `unique_citadel_fist` (Stahlbrecher ★) und `unique_tundra_helm` (Späher-Helm MK-II ★) tragen jetzt eigenständige technische Linienzeichnungen ohne `iconId`-Fallback (`194` Icons gesamt).',
      '5 anspruchsvolle mehrstufige Spezial-Quests (`multi_trial` in `src/data/data_core.js`, `src/game/game_core.js`, `src/game/game_inv_logic.js`, `src/ui/ui_view_journal.js`, `src/ui/ui_render_overlays.js`): „Prüfung der Staubläufer ★“ (Lvl 6), „Schwur des Oasen-Hüters ★“ (Lvl 7), „Auge im radioaktiven Nebel ★“ (Lvl 7), „Prüfung des Stählernen Rings ★“ (Lvl 8) und „Herz aus grünem Feuer ★“ (Lvl 9) verlangen jeweils 4–5 gleichzeitige Kampf-, Dungeon-Ebene-3-, Boss- und seltene Materialziele; bei bereits vorhandenem Unikat wertet der Quest-Abschluss das Unikat kostenlos um `+1` auf.',
      'Stärkere Multiplayer- & Firebase-Verbindung (`src/network.js`, `src/multiplayer/firebase-coop-client.mjs`, `src/multiplayer/team-world-runtime.mjs`, `src/coop-session.js`): Echtzeit-Überwachung von `.info/connected`, Browser-`online`/`offline` & Tab-Rückkehr (`visibilitychange`), `Network.reconnect()` inkl. `db.goOnline()`, `10s`-Timeouts mit automatischem Retry auf transiente RTDB-Fehler, Deadlock-Schutz für Hintergrund-Sync (`12s`-Timeout), erhöhtes `transientErrorLimit: 5` sowie „↻ NEU VERBINDEN“-Button direkt im Koop-HUD.',
    ],
  },
  {
    version: '15.02',
    datum: '2026-11-24',
    title: 'Vollständiger Abschluss der Item-Artworks (alle 14 verbliebenen Platzhalter ersetzt)',
    punkte: [
      '14 letzte Platzhalter-Icons durch echte `#39ff14`-Pip-Boy-Illustrationen ersetzt (`docs/muster/*.png`, `img/items/*.png`, `src/data/data_item_icons.js`): Neben den 7 zuvor fehlenden Rohbildern (`wasteland_stew`, `rad_antidote_broth`, `nuka_boost`, `mod_suppressor` statt falscher Batterie, `mod_cryo_coil`, `armor_mod_ceramic`, `armor_mod_exo_pack`) erhielten auch die 7 älteren `256×256`-Vektor-Icons (`armor_mod_lead`, `armor_mod_pockets`, `armor_mod_servo`, `armor_mod_titanium`, `emp_grenade`, `flash_grenade`, `frag_grenade`) detaillierte technische Linienzeichnungen.',
      'Alle 189 Rohbilder und `128×128`-Item-Icons (`928 kB` gesamt) durch `npm run icons` ohne Bildfehler verifiziert und kompiliert.',
    ],
  },
  {
    version: '15.01',
    datum: '2026-11-24',
    title: 'Individuelle Pip-Boy-Artworks für alle 42 neuen Items, Rüstungen, Waffen & Mods',
    punkte: [
      '42 maßgeschneiderte `#39ff14`-Pip-Boy-Illustrationen (`docs/muster/*.png`, `img/items/*.png`, `src/data/data_item_icons.js`): Alle in `v15.00` ergänzten Gegenstände – die 14 neuen Waffen (u. a. `gauss_rifle`, `gatling_laser`, `plasma_caster`, `cryo_pistol`, `laser_scatter`, `lmg_308`, `riot_shotgun`, `lever_rifle`, `carbine_10mm`, `pipe_revolver`, `shishkebab`, `plasma_blade`, `chainsaw`, `combat_axe`, `tire_iron`), alle 12 neuen Rüstungsteile (`ranger_*`, `synth_*`, `power_*_t51`, `vault_armored_suit`), `backpack_expedition`, die 6 Materialien (`aluminum`, `copper`, `ceramic`, `ballistic_fiber`, `gold_circuit`, `ultracite`) sowie alle 9 neuen Waffen- und Rüstungs-Mods – besitzen jetzt eigenständige technische Linienzeichnungen statt geometrischer Platzhalter.',
      'Vollständige Icon-Prüfung & Kompilierung (`npm run icons`): Alle 182 Rohbilder fehlerfrei (keine weißen Pixel, kein Schleier) auf einheitliche `128×128`-PNGs mit transparentem Hintergrund aufbereitet.',
    ],
  },
  {
    version: '14.0.98',
    datum: '2026-11-24',
    title: 'Desktop-Breitbild & Rechts-Dock, Charakter-Hologramm, Tastatursteuerung & Bug-Report-Livebild',
    punkte: [
      'Desktop-Breitbild & ein-/ausblendbares Rechts-Dock (`shell/style.css`, `shell/index.html`, `src/ui/ui_desktop_dock.js`, `src/game/game_core.js`, `src/game/game_render.js`): `#pipboy-case` passt sich jetzt bis `min(98vw, 1920px)` dynamisch der Desktop-Breite an, die Sektor-Karte skaliert über `ResizeObserver` mit und zentriert sich auf breiten Monitoren; ab `1024px` sitzt rechts über die volle Höhe unterhalb des Headers ein ein-/ausblendbares Seiten-Dock für Missionen, Charakter und Inventar.',
      'Biometrie-Charakter-Hologramm (`src/ui/ui_render_views.js`): Die Charakter-Ansicht gibt `#char-silhouette-canvas` eine freie zentrale Hologramm-Bühne statt es unter opaken Slot-Karten zu verdecken; `drawVaultBoy` zeichnet Rüstungen, Helm/Gasmaske, Rucksack, Pip-Boy-Armgerät, Waffen und aktive Begleiter deutlich detaillierter.',
      'Bereinigtes Quests-Menü (`templates/quests.html`, `src/ui/ui_view_journal.js`): Doppelte Überschrift links entfernt; die vorhandenen Buttons `AUFGABEN` und `NOTIZBUCH` nutzen nun Pip-Boy-Grün (`#39ff14`) samt `role="tab"`/`aria-selected`.',
      'Intuitive Tastatursteuerung (`shell/style.css`, `src/ui/ui_input.js`, `src/game/game_combat.js`): Sichtbare `.key-focus`-Markierung, räumliche 2D-Pfeiltasten-Navigation (`WASD`/Pfeile) inkl. Leertasten-/Enter-Bestätigung für Menüs, Ausrüstungsslots, Overlays und Burger-Untermenüs sowie vollständige V.A.T.S.-Steuerung (Pfeile für Körperteile & Taktik-/Fluchtleiste, Leertaste zum Angreifen, Escape zur Flucht).',
      'Bug-Report Live-Screenshot & saubere Kurztitel (`src/ui/ui_bug_report.js`, `bug-report-api/lib/notion-bug-report.mjs`): `2000 ms` Render-Budget und Safari-kompatible Bild-/Scene-Canvas-Komposition für verlässliche Live-Screenshots sowie Wortgrenzen-Kürzung (`…`) im Notion-Tabellentitel bei ungekürzter 1500-Zeichen-Beschreibung im Seitenkörper.',
    ],
  },
  {
    version: '14.0.97',
    datum: '2026-11-24',
    title: 'Logout-Header-Fix, Querformat-Optimierung, iOS-Live-Screenshot & Zelt-Navigation',
    punkte: [
      'Nach Logout kein sichtbarer Spiel-Header mehr (`shell/style.css`, `src/ui/ui_core.js`): `#game-screen.hidden` setzt jetzt `display: none !important` und `UI.logout()` blendet `#game-screen` explizit aus, sodass XP- und TP-Leiste auf dem Login-Schirm nicht mehr stehen bleiben.',
      'Kompakter Landscape-Modus & Safe-Area (`shell/style.css`, `shell/index.html`, `templates/worldmap.html`, `templates/camp.html`, `src/ui/ui_view_world.js`): `@media (min-width: 768px)` gilt nicht mehr für flache Smartphone-Querformate (`max-height: 540px`), wodurch Notch/Dynamic-Island-Abstände erhalten bleiben. Login, Burger-Menü, Bug-Report-Modal, Lager-Karten und Weltkarte (feste schmale Kopfleiste, kompakter Zoom, nicht überlappende POI-Labels, freier Kompass) passen vollständig auf `956x418/440`.',
      'Live-Screenshot zeigt die Karte auch auf iOS Safari (`src/ui/ui_bug_report.js`): `#game-canvas`, `#world-map-canvas` und HUD-Canvases werden direkt auf das Export-Canvas komponiert statt als verschachtelte `<img>` in `<foreignObject>` verloren zu gehen.',
      'Lager-Button als reine Zelt-Navigation & Betreten per Karte (`src/ui/ui_render_core.js`, `src/ui/ui_navigation.js`, `src/game/game_map.js`): Der Button oben links setzt nach Bestätigung eine Schnell-Navigation direkt zum Zelt auf der Karte; das Zelt betritt man direkt durch Laufen auf das Zelt-Symbol der Sektorkarte.'
    ]
  },
  {
    version: '14.0.96',
    datum: '2026-11-24',
    title: 'Ödland-Karten-Crash behoben & vollständige Crash-Reports im Bug-Board',
    punkte: [
      'Karten-Crash bei sichtbaren Ödland-Ereignissen behoben (`src/game/game_render.js`): In `Game.drawTile` fehlten die lokalen Kachelkoordinaten `px` und `py` für das Ereignis-Symbol `!`, was beim Betreten oder Erkunden von Sektoren mit Ödland-Begegnungen (z. B. Sektor 2,3) sofort einen `ReferenceError` im Karten-Renderer auslöste.',
      'Vollständige Fehlerdiagnose beim Crash-Melden (`shell/index.html`, `src/ui/ui_bug_report.js`, `bug-report-api/lib/notion-bug-report.mjs`): Der `BUG-BOARD`-Button im Crash-Overlay übergibt jetzt gezielt Fehlertyp, Meldung, Fundstelle (`LOCATION`) und Stack-Trace (bis 1200 Zeichen) statt den Gesamttext nach 260 Zeichen direkt hinter dem Header abzuschneiden; die Bug-API legt mehrzeilige Crash-Stacks zusätzlich als eigenen Code-Block im Notion-Ticket ab.'
    ]
  },
  {
    version: '14.0.95',
    datum: '2026-11-24',
    title: 'Weltkarte: Einzel-POI-Navigation & aktive Ziel-Markierung',
    punkte: [
      'Gezielte Nachfrage beim POI-Tipp (`src/ui/ui_view_world.js`, `src/ui/ui_navigation.js`, `templates/worldmap.html`): Ein expliziter Klick/Tap auf einen Point of Interest auf der Weltkarte öffnet nicht mehr die gesamte „BEKANNTE ORTE“-Liste, sondern fragt gezielt nur für diesen einen Ort nach (`HIN NAVIGIEREN` / `ABBRUCH`; bei bereits aktivem Ziel auch `AUFHEBEN`). Der `ORTE`-Button im Kopf öffnet weiterhin die Übersicht aller entdeckten Orte.',
      'Aktives POI-Ziel klar sichtbar (`src/ui/ui_view_world.js`, `templates/worldmap.html`, `src/ui/ui_navigation.js`): Ein gesetztes Navigationsziel (z. B. Vault 101) wird auf der Weltkarte direkt am POI mit pulsierendem Zielring, Fadenkreuz und Label (`🎯 ZIEL: VAULT 101`), im oberen Ziel-Banner (`#worldmap-active-target` mit `ZEIGEN` & `✕`), in der GPS-Ortsleiste sowie in der Ortsliste (`🎯 ZIEL` / `AUFHEBEN`) deutlich hervorgehoben.'
    ]
  },
  {
    version: '14.0.94',
    datum: '2026-11-24',
    title: 'Optionales V.A.T.S.-Kampf-Log & prunkvolle Level-Up-Ankündigung',
    punkte: [
      'V.A.T.S.-Kampf-Log optional & mobile Zielbuttons gesichert (`templates/combat.html`, `src/ui/ui_render_views.js`, `src/ui/ui_settings.js`, `src/game/game_combat.js`): Die Schadens-/Trefferleiste (`#combat-log`) ist standardmäßig ausgeblendet und verdrängt auf kleinen Bildschirmen keine V.A.T.S.-Zielbuttons mehr; sie lässt sich per `📋 LOG`-Button im Kampf oder dauerhaft in den Einstellungen (`V.A.T.S. KAMPF-LOG`) einblenden.',
      'Prunkvolles Level-Up-Banner (`src/ui/ui_render_overlays.js`, `src/game/game_core.js`, `src/ui/ui_render_core.js`, `shell/style.css`): Stufenaufstiege melden sich jetzt mittig über der Karte mit goldenem Vault-Tec-Banner (`LEVEL UP!`, neue Stufe, S.P.E.C.I.A.L.- & Perk-Punkte, volle TP). Erfolgt der Aufstieg im Kampf, erscheint die Ankündigung automatisch nach dem Wechsel zur Karte.'
    ]
  },
  {
    version: '14.0.93',
    datum: '2026-11-24',
    title: 'HUD-Banner, Karawanen-UX & -Balancing, lebendige NPCs, Biom-Übergänge & Laptop-V.A.T.S.',
    punkte: [
      'Mission-Banner sichtbar (`src/ui/ui_render_overlays.js`): `#hud-quest-overlay` hängt nun direkt in `#main-content` (bzw. Fallback `z-[4600]`), sodass abgeschlossene Missionen nicht mehr hinter `#game-header` und der TP-Leiste verschwinden.',
      'Karawanen-Fenster & Dienste (`src/ui/ui_render_overlays.js`, `src/game/game_world_logic.js`): Gemeinsamer scrollbarer Mittelbereich (`#caravan-scroll-body`) und kompaktes Artwork lassen dem Sortiment reichlich Platz; „Schrott +40%“ zeigt vorab die exakten KK und Erklärung (`previewJunkSale`), die Späher-Karte kostet faire 120 KK und deckt maximal 2 nahe unentdeckte Orte auf.',
      'Lebendige NPCs & Biome (`src/game/game_world_gen.js`, `src/game/game_map.js`, `src/game/game_render.js`, `src/ui/ui_render_overlays.js`): Erschöpfte Wanderer und ausverkaufte Karawanen verabschieden sich, laufen sichtbar zum Sektorrand und verschwinden für einen wechselnden Cooldown (`NpcDeparture`); es reist nur noch 1 Welt-Karawane zwischen den Städten (`getActiveCaravanSector`), Wanderer nutzen biomspezifische Rollen, `loadSector` setzt `currentBiome`, und alle 7 Biome zeichnen deutlich unterschiedliche Boden-/Baumfarben mit weichem Übergang am Sektorrand.',
      'V.A.T.S. auf Laptop-Bildschirmen (`templates/combat.html`, `src/ui/ui_render_views.js`): Ausgewogenes Desktop-Grid (`minmax(220px,270px)_1fr`), eigene `.vats-info-slot`-Leiste über den Zielen für Waffen-Mods/Debuffs, auf `max-w-4xl` begrenzter Kopf und unverzerrte Skyline (`preserveAspectRatio="xMidYMax slice"`).'
    ]
  },
  {
    version: '14.0.92',
    datum: '2026-11-24',
    title: 'V.A.T.S.-Layout & -Robustheit sowie flüssigere Koop-Performance',
    punkte: [
      'V.A.T.S.-Kampfansicht (`templates/combat.html`, `src/ui/ui_render_views.js`, `src/game/game_combat.js`): Responsive 2-Spalten-Darstellung verhindert gequetschte Trefferzonen-Buttons bei kompakten Desktop-Fenstern (z. B. `1270×706`), ergänzt `#vats-turn-status` + `#combat-log` und aktualisiert `#combat-per-val` direkt.',
      'V.A.T.S.-Hänger behoben: `UI.triggerVatsAttack()` gibt `_isAttacking` im `finally`-Block frei und zerstört den Monster-Scanner pro Schuss nicht mehr; `Combat.enemyTurn()` garantiert den Rückwechsel auf `player`; `UI.renderCombat()` synchronisiert fehlende `Combat.enemy`-Referenzen und kehrt bei fehlendem Gegner sicher zur Karte zurück. Zusätzlich `1`/`2`/`3`-Tastenkürzel im Koop-Kampf.',
      'Koop-Performance & Gast-Flüssigkeit (`src/coop-session.js`, `src/multiplayer/firebase-coop-client.mjs`): Host prüft den Sektor-Cache vor `reservePosition` (keine redundanten `positionSeq`-Transaktionen pro Laufpuls), `readActive` nutzt den Meta-Cache, `runBackgroundSync` lädt parallel mit längerem Echtzeit-Fallback, und `#coop-hud` aktualisiert Vitalwerte, Statuszeile & Chat inkrementell ohne komplettes DOM-Neubauen.',
      'Canvas- & Radar-Optimierung (`src/game/game_core.js`, `src/game/game_render.js`, `src/network.js`): DPR-Deckel (max. `2` statt `3` auf Mobilgeräten), pausierte Zeichenschleife bei verdecktem Tab (`document.hidden`) und ~30-FPS-Taktung im Koop, sowie gecachte Sektor-Radar- und Scanline-Ebenen statt 2500-Tile-Neuzeichen pro Frame.'
    ]
  },
  {
    version: '14.0.91',
    datum: '2026-11-24',
    title: 'Koop-Stabilität & V.A.T.S., Notizbuch, Weltkarte, Ödland-Ereignisse & Artwork-Schliff',
    punkte: [
      'Koop-Bugreport & Sektorrand behoben: Der Bug-Report setzt im Koop kein `inDialog` mehr und blockiert das Spielfeld sauber ohne `GAST-SPEICHERUNG UNTERBROCHEN` oder `api.leave()`. Sowohl Host als auch Gast können am Sektorrand den Kartenwechsel vorschlagen; nach Rückkehr/Alt-Save und Installation im neuen Sektor wird `walkRuntime.rebindWalker()` erneuert und ein fehlender besuchter Host-Sektor nachhydriert.',
      'Koop-Kampf mit V.A.T.S.-Trefferchancen & Schadensvorschau je Körperteil (`KOPF`, `KÖRPER`, `BEINE`) sowie klarem Banner („PARTNER AM ZUG – du bist danach an der Reihe“).',
      'Weltkarte mit 3-Stufen-Aufdeckung (Start: nur Vault 101 → Sektor erreicht: allgemeines Signal `❓` → POI im Sektor gefunden: exakter Ort & Name) sowie überarbeiteter Start-Questkette (`Überleben 101` → Funkpeilung `Rusty Springs` → `Der Packesel`).',
      'Notizbuch als eigener Reiter direkt neben den Aufgaben (`📋 AUFGABEN` | `📓 NOTIZBUCH`): Ödland-Wanderer-Fragen & -Tausch sind einmalig (danach ausgegraut), und erhaltene Orts-Hinweise von Wanderern, Karawanen-Spähern oder Stadtbewohnern lassen sich dort samt Sektor-Anpeilung nachschlagen.',
      'Ödland-Ereignisse erscheinen als sichtbare `[!]`-Felder auf der Sektorkarte statt blinder Zufalls-Popups beim Laufen; Brunnen und Pfützen spawnen deutlich seltener und niemals in Stadt-, Vault-, Geisterstadt-, Dungeon- oder Zelt-Sektoren.',
      'EXP-Leiste zeigt per kurzem Tippen aktuelle und noch fehlende XP bis zum nächsten Level (1s gedrückt halten öffnet weiter den Bug-Report); Karawanen-Modals verhindern horizontales Wischen auf Mobilgeräten und Kampf-/Item-Artworks blenden nahtlos ohne rechteckige Boxen ins Pip-Boy-Display ein.'
    ]
  },
  {
    version: '14.0.90',
    datum: '2026-11-24',
    title: 'Koop-Performance, Bug-Report im Koop, Popup-Kontraste & schlankeres Koop-HUD',
    punkte: [
      'Koop-Flüssigkeit deutlich verbessert: Positions-Synchronisation zeichnet jetzt nur noch den leichten Overlay-Frame (`game.draw()`) statt bei jedem Schritt 2.500 Karten-Tiles neu zu rendern; zudem wurden Serverzeit-Offset (60s-Cache), Team-Meta-Prüfungen und Sektor-Publish spürbar entlastet und einzelne Funk-Aussetzer mit 3er-Toleranz abgefedert.',
      'EXP-Leiste (1s gedrückt halten) und Bug-Report-Overlay funktionieren jetzt auch im laufenden Koop sowie über aktiven Koop-Sperrmeldungen (`z-index: 2147483645`).',
      'Button- und Popup-Schriften beim Mouseover bzw. Fokus (insbesondere „BEITRETEN“ im Funk-Popup und „BUG MELDEN“ auf Sperrschirmen) nutzen jetzt klaren Vollton-Hintergrund statt dunkler Verläufe über schwarzer Schrift.',
      'Überflüssige Richtungsfelder (`◄ ▲ ▼ ►`) aus dem Koop-Drawer entfernt und die Koop-Lasche unterhalb der Zeit-/Wetteranzeige positioniert, damit oben rechts nichts überlappt.'
    ]
  },
  {
    version: '14.0.89',
    datum: '2026-11-24',
    title: 'Koop-Beitritts-Rollback, Firebase-Identitätsprüfung, Popup-Countdown & 3-Minuten-Einladungsfrist',
    punkte: [
      'Koop-Weltwechsel-Identität (`src/multiplayer/team-swap-identity.mjs`): Statt auf Objektreferenz-Gleichheit von `network.auth.currentUser` (die sich bei Firebase-Token-Erneuerung ändern kann) wird nun sauber die `uid` gegen den gebundenen Account geprüft; unerwartete Feldabweichungen melden jetzt exakt das betroffene Feld.',
      'Sauberer Eintritts-Rollback & entsperrter Bug-Report (`src/coop-session.js`, `src/multiplayer/guest-transition-guards.mjs`, `src/coop-input-guard.js`, `shell/style.css`): Schlägt `joinAsGuest` noch während des Eintritts (auch nach erworbenem Server-Slot-Lock) fehl, stellt der Client die Heimatwelt wieder her, gibt den frischen Server-Lock sowie den Boot-Marker geordnet frei, entfernt `.coop-transition-lock` (`VERBINDUNG ZUM TRUPP WIRD VORBEREITET …`) und verhindert falsches `GAST-WIEDERHERSTELLUNG ERFORDERLICH`; als Notfall-Sicherung bietet ein aktives Lock-Overlay zusätzlich einen direkten `🐞 BUG MELDEN`-Knopf.',
      'Social-Popup ohne „SPÄTER“ & echtes 3-Minuten-Einladungslimit (`shell/index.html`, `src/ui/ui_friends.js`, `src/coop-session.js`, `src/multiplayer/firebase-coop-client.mjs`): Das Freunde-/Koop-Popup blendet sich nach einem 12-Sekunden-Countdown automatisch aus (Badge und Freunde-Menü bleiben zum späteren Bestätigen erhalten; bei Fehlern pausiert der Countdown); Koop-Einladungen laufen jetzt server- und clientseitig nach exakt 3 Minuten (180 s) ab und schließen den Vorgang mit einer klaren Abschlussmeldung für Gastgeber und Gast.'
    ]
  },
  {
    version: '14.0.88',
    datum: '2026-11-24',
    title: 'Einheitliches, platzsparendes Pip-Boy-Menülayout, Vollbild-Weltkarte & Koop-Beitrittsfix',
    punkte: [
      'Einheitliches Menü-Layout & mehr Platz (`shell/style.css`, `templates/{inventory,quests,friends,wiki,camp}.html`, `src/ui/ui_view_inv.js`, `src/ui/ui_view_journal.js`, `src/ui/ui_render_views.js`, `src/ui/ui_view_town.js`): Alle Menüs nutzen nun einen gemeinsamen Scroll-Container (`.pip-window`) mit kompakter, linksbündiger Kopfzeile und `ZURÜCK`-Button oben rechts statt festgenagelter Fußbalken und doppelter Scroll-Boxen; das Rucksack-Subpanel wurde einzeilig verschlankt und die Wiki-Reiterleiste bleibt konsequent einzeilig scrollbar.',
      'Vollbild-Weltkarte & Einladungs-Buttons (`templates/worldmap.html`, `shell/index.html`, `src/ui/ui_friends.js`): Die Weltkarte nutzt den vollen Bildschirm ohne unnötigen Innenrand mit schwebender Kopfzeile und kompaktem GPS-Modul; doppeltes „KOOP“ auf den Einladungs-Buttons wurde zu klarem `BEITRETEN` und `ABLEHNEN` gekürzt.',
      'Koop-Beitritt ohne Cloud-Save-Abweichung (`src/coop-session.js`, `src/game/world_air.js`): Vor dem Cloud-Abgleich erzwingt `saveAndFlush()` nun das Speichern auch bei unmarkiertem `isDirty` und übernimmt den RTDB-Snapshot vollständig vor dem Fingerprint-Check; Lesezugriffe beim Karten-Rendern (`CompanionSystem.getActive`, `WorldWeather.getStatus`) verändern den Spielstand nicht mehr still.'
    ]
  },
  {
    version: '14.0.87',
    datum: '2026-12-09',
    title: 'Authentisches Pip-Boy-Finish: Hardware-Bezel, Farbschemata, Vektor-Icons, V.A.T.S.-Visier & 2D-Silhouetten',
    punkte: [
      'Hardware-Bezel, Boot-Screen, Game-Over & Farbschemata (`shell/style.css`, `shell/index.html`, `src/ui/ui_settings.js`): Untere Geräte-Leiste mit Power-/RAD-LEDs, RobCo-Typenplakette und Rändelrad, subtiler Röhrenglas-Schimmer über dem Bildschirm, RobCo-BIOS-Kopf im Bootscreen und EKG-Flatline bei Game Over. In den Einstellungen lässt sich die Phosphor-Röhrenfarbe zwischen Vault-Grün, Mojave-Amber und Vault-Cyan umschalten und ein optionaler CRT-Artwork-Filter aktivieren.',
      'Phosphor-Vektor-Icons & Minispiele (`src/ui/ui_item_symbol.js`, `src/ui/ui_view_town.js`, `src/ui/ui_render_minigames.js`): Scharfe Inline-SVG-Icons (`UI.pipIcon`) für Item-Fallbacks und Shop-Kategorien statt System-Emojis; überarbeitetes RobCo-HEX-Memory-Dump-Layout beim Terminal-Hacking sowie metallischer Schließzylinder mit genutetem Haarnadel-Dietrich beim Schlossknacken.',
      'V.A.T.S.-Kampf-Visier & 2D-Sektorkarte (`src/ui/ui_render_views.js`, `src/game/game_combat.js`, `src/ui/ui_coop_combat.js`, `src/game/game_render.js`): Laufende grüne Zielscan-Linie und Treffer-Mündungsblitz im V.A.T.S.-Visier (inkl. Koop-Kampf mit segmentierter HP-Leiste); eigene Top-Down-Silhouetten für Begleiter (Hundefleisch, ED-E, Boone) und Ödland-Wanderer, gepflasterte Vorplätze für Vault/Supermarkt sowie weicheres Streulicht und warmes Lagerfeuer-Scheinlicht bei Nacht.'
    ]
  },
  {
    version: '14.0.86',
    datum: '2026-11-24',
    title: 'Großes Grafik- & CRT-Update: Pip-Boy-Chassis, Weltkarten-Plaketten, Archetypen & Vault-101-Tür',
    punkte: [
      'Hardware-Gehäuse & CRT-Monitor (`shell/style.css`, `shell/index.html`, `assets/vault-tuer.png`, `assets/vault-tuer.jpg`): Das Hauptgehäuse zeigt nun ein gebürstetes Metall-Chassis mit Ecknieten, vertieftem Bildschirmrahmen, leichter Röhrenvignette und schärferer Scanner-Struktur auf Karten, Modals und Buttons. Der Login-Schirm präsentiert das Pip-Boy-Emblem im RobCo-Header, und auf der großen Vault-Tür im Intro prangt jetzt markant die „101“.',
      '2D-Spielkarte & Gegner-Archetypen (`src/game/game_render.js`): Prozedurale Boden-Texturen (Grasbüschel, Sandwellen, Kiesel, Betonrisse, Bunkerplatten und Fliesen), 3D-Relief-Wände, facettenreiche Berge, mehrstufige Bäume, 2.5D-Kisten, eine echte Vault-Ranger-Spielfigur, vier unterscheidbare Gegner-Silhouetten (Bot, Raider/Mutant, Krabbler, Bestie) sowie ein Taktik-Radar mit laufendem Sonar-Sweep.',
      'Weltkarte, Charakter, Kampf & Siedlungsansichten (`src/ui/ui_view_world.js`, `src/ui/ui_render_views.js`, `src/ui/ui_view_inv.js`, `templates/*.html`): Taktik-Plaketten für alle POIs, veredelter Kompass, detailliertes CRT-Charakter-Hologramm mit EKG-Kurve und deutschen Slot-Namen, V.A.T.S.-Zielvisier im Kampf, Seltenheitsrahmen im Inventar sowie eigene Artworks für Klinik, Handelsposten, Werkbank und Lagerfeuer.'
    ]
  },
  {
    version: '14.0.85',
    datum: '2026-11-24',
    title: 'Vollständige Siedlungs- & Geisterstadt-Artworks & gebalancte Karawanenrouten',
    punkte: [
      'Restlose Artworks & weiche Ränder (`assets/town-relay.jpg`, `assets/town-rusty.jpg`, `assets/town-oasis.jpg`, `assets/town-citadel.jpg`, `assets/ghost-*.jpg`, `src/ui/ui_view_town.js`, `src/ui/ui_view_journal.js`): `RELAIS-VERKABELUNG` erhält sein eigenes `town-relay.jpg`-Artwork; alle drei Siedlungen (`Rusty Springs`, `Oase Neu-Arroyo`, `Stahl-Zitadelle`) sowie alle fünf Karten der Geisterstadt (`Nebel-Patrouille`, `Reaktor-Herz`, `Stimmen-Terminal`, `Schließfächer`, `Rad-Notversorgung`) besitzen nun eigene Wasteland-Artworks mit `.artwork-soft`, und auch das Bestiarium (`ui_view_journal.js`) nutzt `.artwork-soft`.',
      'Karawanenrouten-Freischaltung & Preisbalance (`src/game/game_map.js`, `src/ui/ui_view_town.js`): `ROUTE ERKUNDEN (40 KK)` wurde entfernt — Karawanenrouten zwischen Städten schalten sich nicht mehr gegen Kronkorken selbst frei, sondern ausschließlich durch einen echten Besuch bzw. das Entdecken der Zielstadt im Ödland (`isCaravanRouteUnlocked`). Die Schnellreise kostet nun je nach Sektor-Distanz spürbare 120–250 KK (mit Bekannter-Ruf -20 % und Karawanen-Perk bis -15 % günstiger; ab Ruf `VERBÜNDETER` weiterhin gratis).'
    ]
  },
  {
    version: '14.0.84',
    datum: '2026-11-24',
    title: 'Stadt-Artworks & weiche Bildränder, freie EXP-Leiste, Karawane & klares Koop-Social-UI',
    punkte: [
      'Stadt-Artworks, weiche Übergänge & Karawanen-Tor (`assets/town-*.jpg`, `assets/dungeon-tower.jpg`, `shell/style.css`, `src/ui/ui_view_town.js`): Alle neuen Gebäude- und Stationskarten in den Siedlungen erhalten stimmige Wasteland-Artworks; statt harter schwarzer Rechteckränder sorgt nun `.artwork-soft` / `.artwork-soft-banner` (radialer Verlauf + `mask-image`) in Stadt, Lager, Monstern, Dungeons, Händler und Geisterstadt für nahtlose Übergänge. Am Karawanen-Tor lassen sich gesperrte Routen jetzt direkt per `ROUTE ERKUNDEN (40 KK)` freischalten.',
      'Saloon-Würfelspiel & saubere Overlay-Höhe (`src/ui/ui_view_town.js`, `src/ui/ui_render_minigames.js`, `src/ui/ui_coop_combat.js`, `src/coop-session.js`, `shell/style.css`): `saloon_dice` wurde aus den Stadtaktionen entfernt (Würfel-Minispiel bleibt für besondere Loot-Truhen). Alle Overlays (Minispiele, Koop-Kampf, Koop-Handel) nutzen `.unter-header-fenster` unterhalb von `#game-header` (`z-index: 4500`), sodass die EXP-Leiste oben immer sichtbar bleibt; `#game-toast-container` erscheint oben links unter dem Header statt über dem Social-Popup.',
      'Social-Popup, Freunde-Menü & Koop-Rückmeldungen (`shell/index.html`, `src/ui/ui_friends.js`, `src/coop-session.js`, `src/ui/ui_render_core.js`, `src/ui/ui_bug_report.js`): `#social-popup` trennt Koop-Einladung und Freundschaftsanfrage strikt inklusive korrekter Button-Sichtbarkeit (`.action-button[hidden]`) und zeigt Toasts bei jeder Annahme/Ablehnung. `#btn-friends` bleibt im Menü kompakt; Koop bietet einen direkten `🐞 BUG SENDEN`-Button (`coop-error`), Host-Toasts bei Gast-Ablehnung/-Verlassen (`meta.leftBy`) und bereinigt verwaiste `Combat.enemy`-Reste beim Verlassen des Kampfes gegen falsche `IM KAMPF`-Blockaden.'
    ]
  },
  {
    version: '14.0.83',
    datum: '2026-11-24',
    title: 'Getrennte Freundschafts- & Koop-Anfragen, freies Mobil-HUD & resiliente Namenssuche',
    punkte: [
      'Freundschaftsanfrage vs. Koop-Einladung (`shell/index.html`, `shell/style.css`, `src/ui/ui_friends.js`): `#social-popup` unterscheidet nun klar per Farbe, Rahmen, Titel und Aktionen zwischen Freundschaftsanfragen (Bernstein/Gelb, `👥 FREUNDSCHAFTSANFRAGE`, `ANNEHMEN`/`ABLEHNEN`) und Koop-Einladungen (Cyan, `📡 KOOP-EINLADUNG`, `KOOP BEITRETEN`/`KOOP ABLEHNEN`); ebenso setzen `#friend-notice` (`!` gelb vs. `K` cyan), `.social-alert-glow-coop` sowie die Freundesliste (`renderFriends`) eindeutige visuelle Zeichen.',
      'Missions-Tracker auf dem Handy (`src/ui/ui_render_core.js`, `shell/style.css`, `src/game/game_render.js`): `#hud-mission-tracker` sitzt nun im `inset-3`-Stack ganz unten links (`mt-auto`) und schrumpft unter `640px` zu einem kompakten einzeiligen Taktik-Streifen, sodass oben die Sektoranzeige, der Navigationspfeil, die Lager-Schaltfläche und das Radar vollständig frei bleiben; auch der Canvas-Fallback liegt unten links.',
      'Freunde-Fehler & `.info/*`-Listener (`src/social.js`, `src/firebase-sdk.js`): `Social.sucheDetail()` überspringt `PERMISSION_DENIED` auf verwaisten/umbenannten Namensvarianten in `experimentalSocialNames` bzw. `experimentalSocialNameBindings`, `Social.liste()` fängt vereinzelte `players/*`-Lesefehler ab, und `readInfoOnce()` verhindert Listener-Leaks bei synchronem `onValue`-Treffer.'
    ]
  },
  {
    version: '14.0.82',
    datum: '2026-11-24',
    title: 'Zuverlässige Social-Toasts & Popups, case-tolerante Namenssuche & stabiler Cloud-Save-Abgleich',
    punkte: [
      'Realtime-Verbindungsstatus & Toasts (`firebase-sdk.js`, `ui_core.js`, `ui_friends.js`): `Network.db.ref(".info/*").once("value")` liest `.info/connected` und `.info/serverTimeOffset` über `onValue` statt des fehlerhaften `get()`-Pfads im modularen Firebase-SDK, sodass `startSocialNotice` und die Namensregistrierung wieder zuverlässig als online erkannt werden. Zudem ist `UI.toast` nun direkt auf `UI` definiert; neue Freundschaftsanfragen und Koop-Einladungen zeigen auch in der Freunde-Ansicht Toast, Popup, `.social-alert-glow` und aktualisieren die Liste sofort.',
      'Case-tolerante Namenssuche (`social.js`): Solange `experimentalSocialCasePhase` noch nicht auf `ready` steht, prüft `Social.sucheDetail()` kanonische Schreibweisen (exakt, GROSS, klein, Titel) gegen `experimentalSocialNames`, sodass Namen unabhängig von Groß- und Kleinschreibung gefunden werden und bei echten Mehrdeutigkeiten weiterhin sicher abbrechen.',
      'Koop-Beitritt & Cloud-Save-Abgleich (`coop-session.js`): `applyCloudSave` normalisiert den Heimatstand (`view`, `inDialog`, `enemy`, `WorldWeather.ensureState`, `Navigation.stand`) konsistent vor dem Digest-Abgleich und speichert veränderte Normalisierungen erneut in die Cloud zurück, damit der Beitritt nicht an Abweichungen zwischen lokalem RAM und RTDB-Snapshot scheitert.'
    ]
  },
  {
    version: '14.0.81',
    datum: '2026-11-24',
    title: 'Saubere Koop-Fehlerbehandlung, sichere Systemdialoge & kompaktes Freunde-Menü',
    punkte: [
      'Koop-Übergang & Eingabesperre (`coop-session.js`, `coop-input-guard.js`, `guest-transition-guards.mjs`, `network.js`): Während `joinAsGuest` werden `WorldWeather.ensureState`, `Navigation.stand()` und `drawLoop` vor dem Cloud-Save-Digest stabilisiert, damit der Spielstand im RAM nach `applyCloudSave` nicht mehr mutiert; schlägt ein Gast-Beitritt noch vor der Installation der Host-Welt (ohne aktiven Server-Lock) fehl, werden Journal, Boot-Fence, `CoopSaveGuard` und `CoopInputGuard` sauber zurückgerollt, und Systemdialoge (`.pip-system-dialog-layer`) sowie `#bug-report-overlay` bleiben auch bei aktivem `CoopInputGuard` bedienbar.',
      'Firebase-Koop-Client & Host-Start (`firebase-coop-client.mjs`, `coop-session.js`): Scheitert das Schreiben von `myTeam` oder `invites` beim Trupp-Erstellen, werden `myTeam` und `meta` wieder zurückgerollt statt verwaist stehen zu bleiben; `leave` prüft vor dem Löschen der Einladung deren Existenz, um `permission_denied`-Meldungen zu vermeiden, und `startAsHost` fängt Startfehler nach `stopWait()` sichtbar ab.',
      'Freunde-Ansicht & Koop-Einladungs-Popup (`ui_friends.js`, `templates/friends.html`, `shell/style.css`): `startSocialNotice` schützt die Koop-Einladungsprüfung gegen Fehler in `Social.liste()`, verarbeitet nicht-leere erste Realtime-Snapshots direkt, meldet neue Einladungen zusätzlich per Toast und platziert `#social-popup` über den Unteransichten (`z-index: 980`). Im Freunde-Menü erscheinen `#friends-online-summary` und `#friends-list` direkt oben unter dem kompakten Header noch vor dem Suchformular.'
    ]
  },
  {
    version: '14.0.80',
    datum: '2026-11-24',
    title: 'Stabiler Koop-Beitritt & bedienbarer Bug-Report über Systemdialogen',
    punkte: [
      'Koop-Beitritt (`coop-session.js`, `game_core.js`): Während der Beitrittsvorbereitung (`joinAsGuest`) werden Spiel-Eingaben, offene Tutorial-Popups und konkurrierende Hintergrund-Autosaves eingefroren; ein Preflight-Abgleich prüft den Cloud-Save-Digest bereits vor dem Server-Join, sodass kein „Heimatstand weicht vom Cloud-Save ab“-Abbruch mehr auftritt und der Gastgeber nicht mehr in ein „KOOP-BEITRITT FEHLGESCHLAGEN“ gezogen wird.',
      'Firebase-Koop-Transaktionen (`firebase-coop-client.mjs`): `reservePosition` vermeidet optimistische `null`-Schreibversuche (`1`) bei bereits bestehender `positionSeq` und bricht bei verlassenem Team sofort ab; idempotentes `join`/`leave` schreibt nicht mehr gegen geschützte `meta`-Knoten und verhindert `permission_denied`-Meldungen.',
      'Quick-Bug-Report (`ui_bug_report.js`, `ui_core.js`, `pip-dialog.js`): Bei geöffneten Systemdialogen (`.pip-system-dialog-layer`) wird `#bug-report-overlay` darüber im Vollbild (`z-index: 2147483645`) eingehängt, der Hintergrunddialog vorübergehend für Klicks/Fokus gesperrt und `Tab`/`Escape` (inklusive aus dem Eingabefeld) für das Bug-Modal freigehalten.'
    ]
  },
  {
    version: '14.0.79',
    datum: '2026-11-24',
    title: 'Weltkarte-Levelanzeige, zuverlässiger Koop-Beitritt & Social-Benachrichtigungen',
    punkte: [
      'Weltkarte (`ui_view_world.js`): Sektor-Level-Badges (`LVL …`) werden nun erst für bereits erreichte bzw. erkundete Sektoren (`sector`, `visitedSectors`, `explored`) angezeigt statt für die gesamte unentdeckte Karte.',
      'Koop-Beitritt & Firebase-Transaktionen (`firebase-coop-client.mjs`, `coop-session.js`): `transact()` wiederholt optimistische `null`-Abbrüche bis zu 3× bei vorhandenem Serverknoten; Gastgeber wartet mit Echtzeit-`meta`-Listener und sauberer Sektor-Synchronisation (`50×400 ms`), Gast stoppt `saveTimer`, prüft laufende Kämpfe, bereinigt `enemy`/`worldData` und verifiziert das Cloud-Save doppelt.',
      'Social-Popup, Button-Glow & Begriffe (`ui_friends.js`, `ui_render_core.js`, `shell/style.css`, `templates/friends.html`): Neue `.info/connected`-Überwachung, `.social-alert-glow` auf Menü- und Freunde-Button bei offenen Freundesanfragen oder Koop-Einladungen, Popup-Refresh nach Ansichtswechseln und Umbenennung von „Trupp“ auf „Koop“ / „Koop-Team“ / „Koop-Sitzung“ in der Oberfläche.'
    ]
  },
  {
    version: '14.0.78',
    datum: '2026-11-24',
    title: 'Performance, Koop-Echtzeit & Taktik, S.P.E.C.I.A.L.-Tiefe & Audio/Haptik',
    punkte: [
      'Performance & Offline-Cache (`build.mjs`, `shell/sw.js`, `entries.mjs`): Minifizierte Produktiv-Bundles (-41 % JS), vollständiges SW-Precaching aller 12 Templates und Entfernung alter Doppeldefinitionen.',
      'Koop-Echtzeit & Taktik (`coop-session.js`, `shared-combat-engine.mjs`, `ui_coop_combat.js`, `ui_friends.js`): Echtzeit-RTDB-Listener für Dungeon, Handel, Reise und Kampf sowie die neuen Team-Kampfaktionen `DECKUNG` (-25 % Feind-Treffer, -35 % Schaden) und `PARTNER HEILEN`.',
      'S.P.E.C.I.A.L.-Tiefe & Audio/Haptik (`world_air.js`, `game_world_logic.js`, `game_inv_logic.js`, `ui_settings.js`, `game_combat.js`): `CHA` erhöht Begleiter-Folgeschaden, `END` mindert Strahlung, `getMaxSlots()` nutzt `getStat(\'STR\')`, dazu waffenspezifische Kampfsounds (`Laser`, `Plasma`, `Schuss`, `Nahkampf`) und abschaltbare Vibration.'
    ]
  },
  {
    version: '14.0.77',
    datum: '2026-11-24',
    title: 'Firebase-Regeln für Echtzeit-MP, atomare Truhen & Trupp-Ereignisse',
    punkte: [
      'Firebase-RTDB-Regeln (`firebase/database.rules.json`, `firebase/rules-test/coop-direct-rules.test.mjs`): Dedizierte Echtzeit-Kanäle für Trupp-Chat (`chat/$msgId`), atomare Truhen (`chests/$chestKey` mit First-Writer-Wins), Taktik-Pings (`pings/$uid`), geteilte Trupp-Ereignisse (`events/$eventId`) und `.indexOn`-Abfrageindizes.',
      'Dual-Path-Client (`firebase-coop-client.mjs`, `coop-session.js`): Nutzt die neuen RTDB-Pfade mit automatischem Fallback auf die bisherigen Profilpfade, solange die Regeln noch nicht in der Firebase-Konsole veröffentlicht wurden.'
    ]
  },
  {
    version: '14.0.76',
    datum: '2026-11-24',
    title: 'Char-Select-Wiederherstellung, Partner-Vitalwerte, Taktik-Ping & Koop-Truhen',
    punkte: [
      'Char-Select-Gast-Wiederherstellung (`coop-session.js`, `ui_render_views.js`, `shell/index.html`): Verbliebene Koop-Gast-Sperren (`GAST-WIEDERHERSTELLUNG ERFORDERLICH`) werden beim Öffnen der Charakterwahl automatisch geprüft, bereinigt bzw. wiederhergestellt und bieten bei Bedarf direkt einen Entsperr-Button (`#btn-char-coop-recover`) statt eines blockierten Spielstarts.',
      'Partner-Vitalwerte, Taktik-Ping & Schnell-Funk (`coop-session.js`, `firebase-coop-client.mjs`, `game_render.js`): Das Trupp-HUD zeigt Live-HP, Stufe und Waffe des Partners, bietet Schnell-Funk-Chips für den Mobil-Chat und sendet per `📍 PING` ein 20 Sekunden pulsierendes Karten-Signal.',
      'Synchronisierte Koop-Truhen (`coop-session.js`): Truhen (`X`) auf der Sektorkarte lassen sich nun im Koop öffnen, schütten Beute aus und verschwinden für beide Truppmitglieder synchron.'
    ]
  },
  {
    version: '14.0.75',
    datum: '2026-11-24',
    title: 'Koop-Seitenleiste mit Trupp-Chat, Sofort-Einladung & Online-Freundesliste',
    punkte: [
      'Koop-Seitenleiste & Trupp-Funk (`coop-session.js`, `firebase-coop-client.mjs`, `shell/style.css`): Die riesige obere Trupp-Leiste wurde durch eine kompakte, rechts ein- und ausfahrbare Seitenleiste (`#coop-drawer-tab`) ersetzt — inklusive Live-**Trupp-Chat** (`#coop-chat-input`) zwischen Gastgeber und Gast schon beim Warten sowie während des Spiels.',
      'Sofort-Popup & Gast-Stabilität (`ui_friends.js`, `coop-session.js`): Trupp-Einladungen lösen über Firebase-Echtzeit-Listener sofort eine Meldung inkl. direktem **`TRUPP BEITRETEN`**-Knopf auf allen Ansichten außerhalb des Kampfes (auch im `FREUNDE`-Tab) aus; verbliebene Gast-Slot-Marker werden beim sauberen Verlassen und vor einem neuen Beitritt bereinigt, sodass ein zweiter Koop-Beitritt zuverlässig gelingt.',
      'Freunde-Tab (`templates/friends.html`, `ui_friends.js`, `network.js`, `social.js`): Neuer manueller **`↻ AKTUALISIEREN`**-Button, Anzeige welches Spiel und welche Aktivität Freunde gerade spielen (`SPIEL: Pip-Boy 3003`), und Offline-Freunde werden automatisch ausgeblendet (nur Online-Freunde und offene Anfragen sind sichtbar).'
    ]
  },
  {
    version: '14.0.74',
    datum: '2026-11-24',
    title: 'Ingame Quick-Bug-Report mit Live-Screenshot & Notion-Sync',
    punkte: [
      'Sofort-Auslöser (`ui_bug_report.js`, `shell/index.html`): **EXP-Leiste oben 1 Sekunde gedrückt halten** (Handy & Desktop) oder **`Strg+Shift+B`** (PC) sowie ein Direkt-Button (`🐞 MELDEN`) in roten Fehler-Toasts und am Absturz-Bildschirm öffnen sofort das Bug-Fenster.',
      'Live-Screenshot & Bestätigung (`ui_bug_report.js`): Friert den aktuellen Spielbildschirm ein, **bevor** das Eingabefenster erscheint, zeigt eine Vorschau und sendet erst nach ausdrücklicher Checkbox-Bestätigung an das 0815-Bug-Board (Notion `Bugs — Schnell-Liste`, ohne E-Mail-/Passwortdaten).'
    ]
  },
  {
    version: '14.0.73',
    datum: '2026-11-24',
    title: 'Koop-Bugfixes: Trupp-Beitritt & Mobile-/Vollbild-HUD-Layout',
    punkte: [
      'Koop-Trupp-Beitritt (`network.js`, `coop-session.js`): `Network.sendHeartbeat()` liefert nun immer ein gültiges Promise und `joinAsGuest` / `launchActiveWalk` sichern asynchrone Aufrufe per `Promise.resolve(...)` ab — der Fehler *„Cannot read properties of undefined (reading \'catch\')“* beim Trupp-Beitritt ist behoben; Fehlerhinweise außerhalb von `FREUNDE` nutzen zudem `PipDialog.info`.',
      'Koop-HUD-Positionierung (`coop-session.js`, `shell/style.css`): `#coop-hud` wird nun direkt innerhalb von `#main-content` vor `#main-panel` als eigener Statusstreifen eingebunden statt per `position: fixed` am äußeren Viewport. Dadurch ragt das Fenster im Desktop-Vollbild nicht mehr rechts aus dem Pip-Boy-Gehäuse heraus und überdeckt auf dem Handy weder TP-Leiste noch Text.'
    ]
  },
  {
    version: '14.0.72',
    datum: '2026-11-24',
    title: 'Tutorial-Ausbau: Basisausrüstung & geführter Minispiel-Trainer',
    punkte: [
      'Starter-Paket & Basisausrüstung zum Spielstart (`game_core.js`, `ui_tutorial.js`): Neue Charaktere starten zusätzlich mit **Improvisierter Pistole (`.38`)**, **Klappmesser**, **Abgetragenen Stiefeln** und **Haarklammern** (`lockpick`) im Rucksack. Der neue Tutorial-Schritt **5/9 (`BASISAUSRÜSTUNG`)** führt direkt ins Inventar und zeigt, wie Waffe und Rüstung ausgerüstet werden.',
      'Geführter **Minispiel-Trainer (`#minigame-trainer-modal`, `ui_render_minigames.js`, `data_minigames.js`)**: Alle **7 Ödland-Minispiele** (*Schlossknacken*, *Terminal-Hacking*, *Bombenentschärfung*, *Schaltkreis-Überbrückung*, *Tresor-Knacker*, *Sicherheits-Memory* und *Glückswürfel*) lassen sich jetzt risikofrei, ohne Item-Verbrauch, Schaden oder Speichern von Gewinnen/Verlusten üben und sauber per **`ESC` / `ABBRECHEN`** verlassen (`dice.abort`, `effectiveDelay`-Kappung).',
      '9-Schritte-Tutorial & Handbuch-Integration (`ui_tutorial.js`, `ui_view_journal.js`): Schritt **7/9 (`MINISPIEL-TRAINING`)** öffnet direkt den Trainings-Simulator; zusätzlich sind der Simulator und die Übungs-Knöpfe jederzeit im **`HANDBUCH`-Tab** (`#wiki-minigame-trainer`) sowie auf der **Tutorial-Missionskarte** (`[data-tutorial-minispiele]`) erreichbar.'
    ]
  },
  {
    version: '14.0.71',
    datum: '2026-12-07',
    title: 'Minispiel-Ausbau & Welt-Integration (Türen knacken, Schaltkreise & Tresore)',
    punkte: [
      'Zwei neue CRT-Minispiele in `data_minigames.js` & `ui_render_minigames.js`: **Schaltkreis-Überbrückung (`wiring`)** (drehbare Leiterbahnen mit Live-Stromfluss von `⚡ IN` nach `🔓 OUT`, `INT`-Zugbonus) und **Tresor-Knacker (`safecracker`)** (3-/4-stelliges Zahlenschloss mit `█`/`▓`-Feedback und `PER ≥ 6` Richtungshinweisen), jeweils per Maus, Touch und Tastatur bedienbar.',
      'Gebäude- & Dungeon-Zugangssicherung (`DoorSecurity` in `game_map.js` & `UI.showDungeonWarning`): **Super-Duper-Mart (`S`)** startet Schlossknacken am Rolltor, **Militärbunker (`A`)** verlangt Terminal-Hacking an der Schleuse, **Funkturm (`K`)** nutzt die neue Schaltkreis-Überbrückung und **Raider-Lager (`R`)** hat eine entschärfbare Eingangsfalle. Einmal geöffnete Türen bleiben im Sektor gespeichert (`statsLog.doorsUnlocked`), und ein Not-Zugang verhindert jederzeit ein Feststecken.',
      'Haarklammern (`lockpick`) werden im Schlossknacken-Minispiel jetzt automatisch als Ersatz-Dietriche aus dem Rucksack verbraucht; zusätzlich integrieren **Saloon-Würfeltisch** (Rusty Springs), **Schleusen-Ventil** (Oase Neu-Arroyo), **Relais-Verkabelung** (Stahl-Zitadelle), Spezial-Truhen in Ruinen/Dungeons sowie Direktoptionen in Ödland-Begegnungen (`WastelandEvents`) alle Minispiele direkt ins Spielgeschehen.'
    ]
  },
  {
    version: '14.0.70',
    datum: '2026-12-06',
    title: 'Welle 6: Ökonomie-Balancing, Harter Ödland-Modus & Portal-Sync',
    punkte: [
      'Optionaler *„Harter Ödland-Modus“* bei der Charaktererstellung (`#new-char-hardcore`, `UI.startGame`, `Game.init`): Belohnt mit **+25 % XP**, fordert aber **+35 % Strahlung**, **-25 % Heilung** durch Nahrung/Chems, **40 KK** Klinik-Kosten, **+10 %** Einkaufspreise, strafferes Startkapital (`25 KK`, `6` Munition), `-20 %` Kronkorken-Beute sowie ein eigenes Abzeichen (`#char-hardcore-mode-badge` in Status, Slot-Auswahl, *Vault Legends* & Game-Over).',
      'Lategame-Kronkorken- & Munitions-Balancing (`data_items.js`, `data_recipes.js`, `data_monsters.js`, `game_core.js`, `docs/BALANCING.md`): Energiezellen (`4 KK`) und Schrotpatronen (`3 KK`) günstiger, Plasma-/Minigun-Schusskosten gesenkt, Munitions-Crafting für Mikro-/Energiezellen aufgewertet (`25×`/`12×`), Endgame-Beute bei Supermutant, Zentaur, Söldner, Wachbot (`65 KK`) und Todeskralle (`85 KK`) erhöht sowie Händlerbudget & -bestand im Lategame mit dem Spieler-Level skaliert.',
      'Arcade-Portal-Abgleich (`index.html`, `arcade/games.json`, `manifest.webmanifest`, `sw.js`, `arcade/tests/portals.test.cjs`): Einheitlicher Titel *Pip-Boy 3003*, aktualisierte Beschreibung samt Versions-Badge (`V14.0.70`) und frischer PWA-Portal-Cache (`7.2.0`).'
    ]
  },
  {
    version: '14.0.69',
    datum: '2026-12-06',
    title: 'Welle 5: Ruhmeshalle (Vault Legends) & Ödland-Chronik',
    punkte: [
      'Erweiterte *Vault Legends* (`UI.showHighscoreBoard` & `src/network.js`): Zusammenfassung oben (Legenden, Gefallene, Max-Level, erlegte Bosse), Filter-Tabs (`ALLE`, `🟢 LEBEND`, `💀 GEFALLEN`), neue Sortierspalte `BOSSE` sowie Anzeige von Hardcore-Siegel, Abzeichen (`X/12`), Dungeons und Todesursache bei gefallenen Charakteren.',
      'Ödland-Chronik & Hardcore-Siegel (`WastelandChronicle` im Status-Tab & Game-Over): Ausgebaut von 6 auf **12 Langzeit-Abzeichen** (*Kammerjäger* bis *Ödland-Legende*), gestuftes Hardcore-Siegel (`☢️ ÖDLAND` / `🛡️ VETERAN` / `🏆 LEGENDE`), erweiterte 6-Werte-Statistik (inkl. Bosse & Dungeons) und Live-Meilenstein-Chronik (`#char-chronicle`).',
      'Saubere Todesursachen-Erfassung (`Combat.enemyTurn`, `Game.addRadiation`, Truhenfalle & `UI.showGameOver`): Jeder Permadeath protokolliert Ursache, Stufe, Bosse, Abzeichen und Siegel im Game-Over-Fenster und in der Ruhmeshalle.'
    ]
  },
  {
    version: '14.0.68',
    datum: '2026-12-06',
    title: 'Welle 4: Späte Mod-Upgrades, 4 neue Perks & Endgame-Dungeons (Ebene 4–5)',
    punkte: [
      'Vier späte Werkbank- & Karawanen-Mods inkl. `128×128`-CRT-Icons: *Schalldämpfer* (+15 % Präzisions-Krit & +20 % Nacht-Krit), *Kryo-Spule* (25 % Kälte-Schock/Betäubung im V.A.T.S.), *Keramikplatte* (+6 DEF, +15 RAD-Schutz) und *Exo-Tragegestell* (+8 Inventar-Slots, +1 STR für Rucksäcke).',
      'Vier neue Perks (jetzt 14 Perks gesamt, geprüft durch `tools/balance.mjs` & `balance.test.mjs`): *Meister-Tüftler* (Bonus-Ausbeute beim Craften & Zerlegen), *Sprengmeister* (+25 % Granatenschaden/Stufe), *Nachtpirscher* (+10 % V.A.T.S.-Schaden & +4 % Krit bei Nacht/Stufe) und *Karawanen-Liebling* (-5 % Kauf- / +10 % Verkaufspreise/Stufe).',
      'Optionale Gefahrenstufe II & III (Ebene 4–5) für *Militärbunker* (`A`) und *Funkturm* (`K`) nach Abschluss der Endgame-Quest (*Der Schrecken des Ödlands* / *Apex-Jäger*): wählbar im Betreten-Dialog mit stärkeren Gegnern/Bossen, doppelten Legendär-Modulen und garantierten späten Mod-Drops.'
    ]
  },
  {
    version: '14.0.67',
    datum: '2026-12-06',
    title: 'Welle 2 + 3: Mobile-Safe-Area, Koop-Sync-Anzeige, Dynamische Sektor-Events & Lagerfeuer-Küche',
    punkte: [
      'Mobile- & Touch-Feinschliff (`viewport-fit=cover`, `env(safe-area-inset-*)`, `touch-action: manipulation`): Randlose Darstellung auf Notch-Displays, sichere Abstände für Gehäuse & Koop-HUD sowie scrollbare Overlays (`90dvh`) für kleine Bildschirme.',
      'Klareres Koop-HUD & Handels-Overlay (`src/coop-session.js`): Live-Verbindungsstatus (`🟢 SYNC` / `🟡 RECONNECT …` / `🔴 OFFLINE`), 3-Ebenen-Dungeon-Fortschrittsleiste (`E1 → E2 → E3 BOSS`) sowie Status-Banner & Angebotssperre nach Bestätigung im Spieler-Handel.',
      'Dynamische Sektor-Events (`SectorEvents`): Auf der Weltkarte erscheinen bis zu 2 zeitlich begrenzte Ereignisse (*Abgestürzter Vertibird*, *Karawanen-Hilferuf*, *EMP-Anomalie*) mit *Three-Volt*-Funkspruch, Puls-Ring auf der Karte, Eintrag im `ORTE`-Fenster (`ALS ZIEL`) und S.P.E.C.I.A.L.-Begegnung beim Betreten.',
      'Erweiterte Lagerfeuer-Küche: Drei neue kombinierte Rezepte mit eigenen `128×128`-CRT-Icons (*Ödland-Eintopf* +70 HP, *Oasen-Kräutertee* +25 HP / −25 RAD und *Nuka-Boost* +40 HP / +15 AP / +1 STR).'
    ]
  },
  {
    version: '14.0.66',
    datum: '2026-12-06',
    title: 'Welle 1: Ausrüstungs-Loadouts, Legendär-Recycling, Begleiter-Kampfhaltungen & Tages-Herausforderung',
    punkte: [
      'Ausrüstungs-Loadouts (`EquipLoadouts` im Status-Tab): Zwei eigene Ausrüstungs-Profile (`⚔️ KAMPF` & `☢️ ÖDLAND`) speichern alle 7 Slots (Waffe, Kopf, Körper, Arme, Beine, Füße, Rucksack) und wechseln per Klick zwischen Kampf- und Strahlungs-/Späh-Ausrüstung.',
      'Legendär-Recycling & Mod-Rettung (`Game.scrapItem` & Tab `ZERLEGEN`): Wer überflüssige legendäre Waffen oder Rüstungen an der Werkbank zerlegt, erhält garantiert `1× Legendäres Modul` zurück; verbaute Waffen- und Rüstungs-Mods werden beim Zerlegen automatisch gerettet und durch eine Vorab-Platzprüfung geschützt.',
      'Begleiter-Kampfhaltungen (`CompanionSystem.STANCES`): Im Begleiter-Treff und direkt im V.A.T.S.-Kampf lassen sich `⚔️ OFFENSIV` (+40 % Begleiter-Schaden), `🛡️ DEFENSIV` (fängt 12–18 % Feindschaden ab) und `🎯 SPÄHER` (+6 % V.A.T.S.-Treffer & +4 % Krit) umschalten.',
      'Tages-Herausforderung am Schwarzen Brett (`BountyBoard.getDailyChallenge`): Neben den 3 Standard-Kopfgeldern wartet täglich eine Bonus-Aufgabe (Gegnerjagd, V.A.T.S.-Kopftreffer oder Boss-Jagd) mit Kronkorken, XP, +20 Stadtruf und `1× Legendäres Modul`.',
      'Zwei neue Rüstungs-Sets (*Strahlenläufer-Set* & *Ödland-Streuner-Set*, damit 7 Sets insgesamt), kompakte Ödland-Statistik (`#char-survival-stats`) im Status-Tab, Werkbank-Audio (`PipAudio.play(\'craft\')`) und `docs/UPDATE-PLAN.md` angelegt.'
    ]
  },
  {
    version: '14.0.65',
    datum: '2026-12-06',
    title: 'Werkbank-Modding-Tutorial, Bestandsaufnahme & Abgleich von Handbüchern, Städten, Wiki & Tutorial',
    punkte: [
      'Interaktives Werkbank- & Modding-Tutorial (`#workbench-tutorial-panel` + `❓ TUTORIAL`-Button in `renderCrafting`): Öffnet beim ersten Besuch im Tab `MODDEN` automatisch und begleitet mit einer 4-Schritte-Live-Checkliste durch Ausrüstung, Mod-Beschaffung (mit Direkt-Sprung zu `HERSTELLEN`), Set-Synergien (`ABGESTIMMT` / `MEISTERWERK`), Rüstungs-/Rucksack-Mods, verlustfreien Ausbau und `Legendäre Veredelung ★`. Waffen-/Rüstungskarten zeigen nun zusätzlich ihre Kategorie (`BALLISTIK`, `ENERGIE`, `NAHKAMPF`, `RÜSTUNG`, `RUCKSACK`) sowie verständliche Hinweise bei fehlenden Mods.',
      'Städte, Weltkarte, Klinik & Schwarzes Brett abgeglichen: `BountyBoard` (Titel & Log-Meldungen) nennt nun die jeweils aktive Siedlung (*Rusty Springs*, *Oase Neu-Arroyo* oder *Stahl-Zitadelle*), `renderClinic` passt Titel/Untertitel je Stadt an, das *Karawanen-Tor* weist auf Gratisreisen ab Ruf *Verbündeter* hin, die Weltkarten-POI-Info für *Rusty Springs* entfernt das frühere Stadt-Glücksspiel und Stadtplatz-NPCs verweisen auf Modding-Tutorial & Legendäre Veredelung.',
      'In-Game-Wiki (`GameData.locations` & `ui_view_journal.js`) + Tutorial (`ui_tutorial.js`) aktualisiert: Reiter `ORTE` enthält nun alle drei Siedlungen (*Rusty Springs*, *Oase Neu-Arroyo*, *Stahl-Zitadelle*) samt *Stadtruf & Karawanen-Tor*; im Bestiarium erscheinen neben den 19 Kreaturen und 5 Dungeon-Bossen nun auch die 3 Apex-Weltbosse; im Item-Wiki sind `weapon_mod`, `armor_mod`, Taktik-Granaten und seltene Materialien sauber einsortiert; Tutorial-Schritt 7 spiegelt alle 3 Städte und Werkbank-Modding.',
      'Handbücher & Projektdokumentation synchronisiert (`docs/README.md`, `docs/ANALYSE.md`, `docs/to_do.log`, `docs/change.log`): Quest-Anzahl (44 Aufträge), alle 3 Städte, das neue Werkbank-Modding-Tutorial, der Wegfall des alten Stadt-Würfelspiels und die abgeschlossenen Punkte (`Minispiel-Konsolidierung`, `Koop-Finalisierung`) sind nun konsistent dokumentiert.'
    ]
  },
  {
    version: '14.0.64',
    datum: '2026-12-06',
    title: 'Endgame-Ausbau: Legendäre Veredelung, Begleiter-Meisterquests, Apex-Weltbosse & PWA-Offline-Cache',
    punkte: [
      'Legendäre Werkbank-Veredelung (`LegendaryForge` im Tab `MODDEN`): `Legendäre Module` (`legendary_part`) haben nun einen dauerhaften Endgame-Nutzen. Für 1× Legendäres Modul + 200 KK lassen sich beliebige Waffen (Brutal, Vampir, Panzerbrechend, Scharfäugig, Atomar) und Rüstungen/Rucksäcke (Bastion, Strahlenschild, Raumwunder, Taktisch) veredeln oder neu rollen — kollisionsfrei neben verbauten Waffen- & Rüstungs-Mods.',
      '3 Begleiter-Meisterquests (`q_loyalty_rex`, `q_loyalty_ede`, `q_loyalty_boone`): Jede Begleiter-Quest schaltet bei Abschluss einen dauerhaften Meister-Perk frei (`Meister-Instinkt` +10 % Beute & +4 % Krit für Rex, `Energiefeld` +15 RAD-Schutz & +10 % Energiewaffen-DMG für ED-E, `Veteran-Auge` +8 % Krit & +15 % Kopftreffer-DMG für Boone).',
      '3 Endgame-Apex-Weltbosse (`WastelandApex` ab Level 8+ über das Schwarze Brett aufspürbar) samt Abschlussquest „Ödland-Legende“ (`q_wasteland_legend`): *Matriarchin der Todeskrallen*, *Supermutanten-Behemoth* und *Wachbot-Koloss OMEGA* mit eigenen V.A.T.S.-Anatomien, garantierten Legendären Modulen und Spezial-Beute.',
      'Offline-fähiger PWA-Service-Worker (`shell/sw.js` → `sw.js`): Cacht die App-Shell mit Versions-Cache (`pipboy3000-14.0.64`) für das mobile Offline-Spiel und aktualisiert Kern-Dateien automatisch per Network-First.'
    ]
  },
  {
    version: '14.0.63',
    datum: '2026-12-06',
    title: '3 Städte & Stadtruf, Geisterstadt-Endzone, Begleiter, Rüstungs-Mods, Unikate & Admin-Editor',
    punkte: [
      'Drei vollwertige Ödland-Städte mit eigenem Stadtruf-System (`CityReputation`): Neben Rusty Springs (Karawanen-Fundbörse) locken nun Oase Neu-Arroyo (Hydroponik-Ernte & Wasserfilter) und die Stahl-Zitadelle (Stählerner Ring / Best-of-3-Arena & Rüstungs-Schmiede). Steigender Ruf (Bekannter, Verbündeter, Ehrenbürger) senkt Preise, schaltet Gratis-Karawanenreisen frei und vergibt Ehrenbürger-Truhen.',
      '5 benannte Unikate (Named Uniques) mit eigenen CRT-Icons und Sondereffekten ergänzt: „Grüner Zorn ★“ (Geisterstadt-Boss, +25 % Panzerbrecher & Strahlung), „Späher-Helm MK-II ★“ (Geisterstadt-Terminal), sowie die Ehrenbürger-Unikate „Staubläufer-Karabiner ★“ (Rusty Springs), „Mantel des Oasen-Hüters ★“ (Neu-Arroyo) und „Stahlbrecher ★“ (Stahl-Zitadelle, Lebensraub).',
      'Geisterstadt (`G`) als verstrahlte Endzone (Lvl 6–10) aktiviert: Mutanten-Patrouillen, Relais-Terminal, Versorgungsdepot, Bosskampf gegen „Der Leuchtende Aufseher“ und eine eigene 5-teilige Missionskette.',
      'Rüstungs-Modding (`ArmorMods` am Werkbank-Tab `MODDEN`: Bleiauskleidung, Tiefe Taschen, Titan-Verstärkung, Servo-Unterstützung), Taktik-Granaten im V.A.T.S. und 3 Ödland-Begleiter (`Rex`, `ED-E`, `Boone`) mit Loyalitätsstufen, Kampf-Folgeangriffen und Extra-Slots.',
      'Header-UI (Variante B) modernisiert (schlanke XP-Leiste ganz oben, ruhiger Info-Bereich, abgetrennter segmentierter TP-/RAD-Monitor) und das Admin-Panel (`admin.html`) direkt an `GameData`, `WorldGen`, `WeaponMods` und `ArmorMods` angebunden (inkl. `MOD/EDIT`-Waffen-/Rüstungs-Editor, direktem Ausrüsten sowie Begleiter-, Stadtruf- und Quest-Steuerung).'
    ]
  },
  {
    version: '14.0.62',
    datum: '2026-11-24',
    title: 'Interaktives Überlebenshandbuch & V.A.T.S.-Bestiarium mit Monster-Portraits',
    punkte: [
      'Ödland-Überlebenshandbuch (`docs/README.md`) komplett auf den aktuellen Spielstand gebracht: V.A.T.S. 2.0, Waffen-Modding & Set-Synergien, C.A.M.P./Kochen/Brunnen & RAD-Wolken, Fahrende Karawanen (`N`), Dungeons (`S/H/A/R/K`) inkl. Ebene-3-Endbossen sowie Koop-Zweiertrupp.',
      'Handbuch-Ansicht im Survival Guide und im Overlay (`UI.aktiviereHandbuchInteraktion`) interaktiv modernisiert: Live-Suche, klickbare Kapitel-Chips, „ALLE AUF / ALLE ZU“-Steuerung und aufklappbare Pip-Boy-Kapitelkarten (unter Beibehaltung des XSS-Escapings).',
      'Bestiarium (`UI.renderWiki`) zum interaktiven V.A.T.S.-Monster-Lexikon ausgebaut: alle 19 Kreaturen samt CRT-Portraits (`assets/monsters/*.jpg`), Lebensraum, Taktik-Tipps, Erlegt-Zähler, ausklappbaren V.A.T.S.-Anatomie- & Drop-Scannern sowie einer eigenen Sektion für alle 5 Dungeon-Endbosse.',
      'Filter & Live-Suche für Bestiarium (Gefahrenstufe Leicht/Mittel/Tödlich/Bosse + Suche nach Körperteil/Drop/Biom), Items und Baupläne ergänzt sowie `ORTE` um Fahrende Karawanen und Wasserquellen erweitert.'
    ]
  },
  {
    version: '14.0.61',
    datum: '2026-11-24',
    title: 'Firebase v10 modular, Koop-Schadensfix, Dungeon-Endbosse, Mod-Tiefe & 5 neue Quests',
    punkte: [
      'Firebase v10 modular (`firebase/app`, `firebase/auth`, `firebase/database`) über `src/firebase-sdk.js` direkt in `app.js` und `admin.js` gebündelt: die externen `8.10.1`-CDN-Skripte entfallen, Offline-Fallback (`UI.startOffline`) und Admin-Panel bleiben voll erhalten.',
      'Koop-Kampf & HUD verbessert: `buildPlayerCombatProfile` liest jetzt den echten Katalog-Waffenschaden (`baseDmg`), Mod-Multiplikatoren (`modDmgMult`), Krit-Bonus und Munitionsersparnis; die gemeinsame Kampfansicht zeigt TP-Balken, Ressourcen und V.A.T.S.-Zieltipps und das Koop-HUD zeigt die Entfernung zum Partner.',
      'Benannte Dungeon-Endbosse auf Ebene 3 für alle 5 Dungeon-Typen („Klingenzahn“, Königin der Tiefe, Bunker-Wachbot MK-IX, Kriegsherr „Eisenfaust“, Alpha-Todeskralle) inkl. garantiertem Mod-/Legendär-Drop vor der Boss-Truhe.',
      'Waffen-Modding & V.A.T.S.-Balance: Mod-Set-Synergie ab 2/3 verbauten Mods (+5 %/+10 % DMG, +5 % Treffer), Mod-Zerlegung am Werkbank-Tab `MODDEN`, doppelte `dmgMult`-Multiplikation in `Combat.playerAttack` behoben und 5 neue Quests (Anfänger-, Tutorial-, Modding- & Boss-Questkette) ergänzt.'
    ]
  },
  {
    version: '14.0.60',
    datum: '2026-11-24',
    title: 'Weltkarten-Ortsfenster, Overlay-Bewegungssperre, RLE-Spielstand & Altlastenbereinigung',
    punkte: [
      'Weltkarte erweitert: Entdeckte Dungeons (Supermarkt, Höhle, Militärbunker, Raider-Lager, Funkturm) werden nun direkt auf der Weltkarte gezeichnet. Ein Klick auf ein POI-Symbol oder auf „ORTE“ öffnet das neue Ortsfenster (`#worldmap-poi-overlay`) mit Richtung, Entfernung, „ZEIGEN“ und „ALS ZIEL“ (schließbar per X/ESC).',
      'Einheitliche Bewegungssperre (`UI.istBlockierendesOverlayOffen`) eingeführt: Alle älteren `.hidden`/Anzeige-Overlays (Burger-Menü, Handbuch, Patch-Notizen, Spielerliste, POI-Fenster, Bug-Report) blockieren nun zuverlässig Schritt-, Tastatur- und Joystick-Bewegungen.',
      'Spielstand-Größe um >90 % geschrumpft: `explored` speichert Sektoren jetzt verlustfrei RLE-komprimiert (`s:sx,sy`) inkl. automatischer Migration alter Spielstände und Bereinigung von `sectorExploredCache` beim Verlassen eines Dungeons.',
      'Altlasten aus `BEFUNDE.md` Punkt 8 / `ANALYSE.md` B10 behoben: `data_monsters.js` führt Monsterdaten via `Object.assign` zusammen, `build.json` hasht jetzt auch `shell/style.css` (`sha256.styleCss`), `.gitignore` nimmt `PipBoy3000/docs/*.log` aus und `tests/admin-login.test.mjs` testet nun auch die Schreibpfade in `src/admin.js`.'
    ]
  },
  {
    version: '14.0.59',
    datum: '2026-11-24',
    title: 'V.A.T.S. 2.0 (Monster-Anatomien & Mod-Fähigkeiten) + fehlende Icons & Dungeon-Artworks',
    punkte: [
      'Alle 7 Waffen-Mod-Icons (`img/items/mod_*.png`) als hochauflösende Pip-Boy-Phosphor-Vektorgrafiken generiert sowie 3 neue Dungeon-Szenen-Artworks für Funkturm (`dungeon-tower.jpg`), Raider-Lager (`dungeon-raider.jpg`) und Verstrahlte Höhle (`dungeon-cave.jpg`) ergänzt.',
      'V.A.T.S. 2.0 eingeführt (`VatsSystem`): Alle 19 Monster besitzen nun 4–5 individuelle Körperteile mit eigenen Trefferchancen (z. B. großer Schädel beim Supermutanten leichter zu treffen), Körperteil-Panzerung (Mirelurk-Panzer, Wachbot-Chassis) und Schwachstellen (Fusionskern, weicher Bauch, Gesichtsschlitze).',
      'Jeder Waffen-Typ und jede Modifikation schaltet jetzt gezielte V.A.T.S.-Fähigkeiten frei: Zielfernrohr-Fokus, Panzerbrecher-Verschluss (AP), EMP-Überladung gegen Roboter, Gezahnte-Klinge-Blutung, Taktischer-Griff-Verkrüppelung, Stabilisierter Lauf und Magazin-Doppelschuss.'
    ]
  },
  {
    version: '14.0.58',
    datum: '2026-11-24',
    title: '8 neue Monster mit Artworks, Waffen-Modding & Fahrender Karawanen-Händler',
    punkte: [
      '8 neue Monster samt eigener V.A.T.S.-/Koop-CRT-Artworks eingeführt: Feuergecko, Protectron, Cazador, Nachtpirscher, Schlinger, Zentaur, Ödland-Söldner und Wachbot mit abgestimmten Biomen, Dungeon-Pools, Drops und zwei neuen Jagd-Quests.',
      'Vollständiges Waffen-Modding-System ergänzt: 7 herstell-, kauf- und montierbare Mod-Items (Schwerer Lauf, Zielfernrohr, Effizienz-Magazin, Gehärteter Verschluss, Überladene Spule, Gezahnte Klinge, Taktischer Griff) plus der neue Tab MODDEN an der Waffen-Werkbank in Rusty Springs und die Quest „Meisterbüchsenmacher“.',
      'Fahrender Karawanen-Händler („N“) auf der Sektorkarte mit eigenem Artwork und Sonderfunktionen: wechselndes Spezial-Sortiment inkl. Waffen-Mods, Schrott-Ankauf mit +40% Karawanen-Bonus, Feldjustierung für die ausgerüstete Waffe, Kurierdienst zur Zelt-Truhe und Späher-Kartenaufklärung samt Quest „Geschäfte auf der Straße“.'
    ]
  },
  {
    version: '14.0.57',
    datum: '2026-11-24',
    title: 'Fallout-Dungeons mit Labyrinth & Gegnern, Monster-/Welt-Artworks & Zelt-Schutz',
    punkte: [
      'Alle 5 Dungeon-Arten grundlegend ausgebaut: Supermärkte (Regalgänge), Funktürme (echte prozedurale Labyrinthe mit K-Spawns), Höhlen, Militärbunker und Raider-Lager besitzen nun echte Räume, Truhen (Ebene 1–2), erreichbare Abstiege (▼), Ausgänge (EXIT) und sichtbare Gegner (M), die beim Betreten direkt Kämpfe auslösen.',
      '4 neue Dungeon-Quests ergänzt: „Super-Duper-Plünderer“ (Supermarkt), „Schrecken der Tiefe“ (Höhle), „Signal im Labyrinth“ (Funkturm) und „Sturm auf den Militärbunker“.',
      'Zelt-Verbot verschärft: In Dungeons und in jedem Sektor mit einem POI (V/C/G/S/H/A/R/K) lässt sich kein Zelt mehr aufschlagen.',
      'Umfangreiches Artwork-Paket ergänzt: CRT-Portraits für alle 11 Monster im V.A.T.S.- und Koop-Kampf, eigene CRT-Icons für Handelsposten, Klinik, Werkbank und Camp-Aktionen sowie Szenen-Artworks für Supermärkte, Bunker-Dungeons und die Geisterstadt.'
    ]
  },
  {
    version: '14.0.56',
    datum: '2026-11-24',
    title: 'Ausgebaute Quest-Kampagne (Akt 3 & 4), Nebenmissionen, Monster & Rezepte',
    punkte: [
      'Behoben: „Seltene Funde“ (Klemmbretter) ist jetzt durch Raider-Drops und Truhen-Loot abschließbar; „Licht am Horizont“ navigiert immer auf die tatsächlich gewürfelte Stadtposition statt fest auf [3,3].',
      'Neue Haupt-Missionsakte ergänzt: Akt 3 („In die Tiefe“ in Dungeons Ebene 3, „Stimmen aus dem Nebel“ in der Geisterstadt) und Akt 4 („Der Schrecken des Ödlands“ gegen eine Todeskralle).',
      '7 neue Nebenmissionen ergänzt: Zelt-Aufbau, Lagerfeuer-Kochen, Raider-Kopfgeld, Truhen-Knacken, Mirelurk-Jagd, Skorpion-Jagd, Supermutanten & Yao Guai.',
      'Fehlende Monster „Mirelurk“ (Sumpf/Dschungel/Höhle) und „Yao Guai“ (Wald/Gebirge) sowie echte Dungeon-Zonennamen und neue Crafting-Rezepte (Todeskralle, Kampfrüstung, Super-Stimpack, RadAway, Schießpulver, Stealth Boy, Leder aus Fell) aktiviert.'
    ]
  },
  {
    version: '14.0.55',
    datum: '2026-11-24',
    title: 'Rusty-Springs-Cinematic: Schärfe, Proportionen & Hochformat-Artwork',
    punkte: [
      'Torflügel in der Rusty-Springs-Einzugsanimation nutzen jetzt ein verzerrungsfreies ::before-Cover-Clipping statt 200%×100%-Streckung – auf Hochformat-Smartphones wird das Stadttor nicht mehr vertikal verzogen.',
      'Eigene hochauflösende Hochformat-Artworks (9:16) für Stadttor und Marktstraße auf Smartphones ergänzt sowie den Kamerazoom auf sanfte 1,12x begrenzt, damit beide Szenen gestochen scharf bleiben.',
      'Toast-Überlappung über der „RUSTY SPRINGS“-Überschrift entfernt und Safe-Area-Abstände für Notch/Dynamic Island und Home-Indicator berücksichtigt.'
    ]
  },
  {
    version: '14.0.54',
    datum: '2026-11-24',
    title: 'Einstellungen, Minimap-Lager, Rusty-Springs-Artwork & Bugfixes',
    punkte: [
      'Neues Einstellungs-Menü unter SYSTEM: Benachrichtigungen, Missions-Banner, Freunde-Funk, synthetische Pip-Boy-Töne samt Lautstärke sowie Partikel, CRT-Effekt, Animationen und Tag-/Nacht-Beleuchtung lassen sich einzeln konfigurieren.',
      'Ein aufgebautes Zelt wird wieder klar auf der Weltkarte/Minimap, im Standorttext und direkt auf der Sektorkarte angezeigt; Zelt-Button und Missions-Anzeige liegen jetzt sauber untereinander und überlappen nicht mehr.',
      'Missionen, die in eine Stadt führen (z. B. Werkbank- oder Funkmast-Aufträge), setzen beim Anpinnen automatisch die Zielsetzung auf Rusty Springs.',
      'Das Würfelspiel wurde aus Rusty Springs entfernt und kann stattdessen nach dem Sieg über ein legendäres Monster als Chance auf starken Loot ausgelöst werden.',
      'Rusty Springs erhält eine neue zweischichtige Einzugsanimation mit eigenem Stadttor- und Straßen-Artwork im Stil von Vault 101.',
      'Doppel-Benachrichtigungen beim Missionsabschluss und mehrfache EXP-Vergabe durch schnelles Klicken beim letzten Schlag im Kampf wurden behoben.'
    ]
  },
  {
    version: '14.0.53',
    datum: '2026-11-24',
    title: 'Einheitliches Pip-Boy-Design & Zelt-UI-Überarbeitung',
    punkte: [
      'Globaler Button-Reset in style.css ergänzt: Buttons ohne explizite Hintergrundklasse zeigen auf iOS/Safari keine weiß-grauen Systemflächen mehr.',
      'Lager-/Zelt-Ansicht (Hauptmenü, Lagertruhe und Lagerfeuer) komplett in den einheitlichen dunkelgrünen Pip-Boy-Stil ohne bunte Rahmen überführt; das Truhenbild verschmilzt per mix-blend-mode nahtlos mit seiner Kachel.',
      'Boot-Sequenz, Login, Charakterwahl, Spawn, Overlays/Dialoge sowie alle In-Game-Menüs (Lager, Rucksack, Charakter, Aufgaben, Freunde, Survival Guide, Weltkarte, Stadt, Klinik, Werkbank, Handelsposten) auf einheitliche Rahmen, Größen, Farben und identische ZURÜCK-Buttons angeglichen.'
    ]
  },
  {
    version: '14.0.52',
    datum: '2026-11-24',
    title: 'Verwaiste Sitzungen, Handy-Save & fairer AFK-Schutz',
    punkte: [
      'Verwaiste Sitzungen (über 5 Minuten ohne Heartbeat, per Serverzeit-Offset abgeglichen) und Neuladen im selben Browser-Tab (sessionStorage) übernehmen die Sitzung still ohne den „SITZUNG AKTIV“-Dialog.',
      'Ungespeicherte Änderungen werden auf Mobilgeräten und Desktop beim Wegwechseln (`visibilitychange`, `pagehide`) sofort gesichert; bei Rückkehr in den Tab wird direkt ein Heartbeat gesendet.',
      'AFK-Schutz von 5 auf 15 Minuten erhöht (inkl. Mausrad-Aktivität). Nach längerer Handy- oder Hintergrundpause erscheint beim Aufwachen zuerst das 60-Sekunden-Fenster „BIST DU NOCH DA?“ statt eines sofortigen Logouts.'
    ]
  },
  {
    version: '14.0.51',
    datum: '2026-11-24',
    title: 'Koop-Kartenbeitritt, Verlassen & Menü-Layout',
    punkte: [
      'Gastbeitritt aus dem Freunde-Menü korrigiert: Die Kartenansicht wird vor dem Cloud-Save und Digest-Abgleich gewechselt, laufende Autosaves werden vorher abgeschlossen und der Kartenspeicher wird konsistent übernommen.',
      'Gemeinsame Karte & Steuerung verbessert: Touch-Joystick, Tastatur und kompaktes Koop-Steuerkreuz funktionieren wieder gemeinsam, das Sektorwechsel-Overlay ist sauber sichtbar und Host/Gast synchronisieren sich vor dem Sektorwechsel.',
      'Trupp verlassen & Verbindung gehärtet: Verlässt ein Partner den Trupp oder bricht die Verbindung ab, erholt sich der Gast automatisch ohne Eingabesperre; auch nach einem Reload lässt sich ein aktiver/wartender Trupp sauber beenden.',
      'Freunde-Karten und die ZURÜCK-Buttons in allen Menüs (Freunde, Rucksack, Aufgaben, Survival Guide, Charakter) wurden vereinheitlicht.'
    ]
  },
  {
    version: '14.0.50',
    datum: '2026-11-24',
    title: 'Direkter Koop-Trupp ohne Test-UI',
    punkte: [
      'Veraltete Beta-Testknöpfe (Test-Einladung, Trupptest-Reservierung und Kartenvorschau ohne Weltbeitritt) wurden aus dem Freunde-Menü und dem Spiel-Popup entfernt.',
      'Freunde zeigen jetzt direkt den Koop-Trupp-Ablauf (TRUPP STARTEN, TRUPP BEITRETEN, TRUPP ABBRECHEN, ZUR KARTE und TRUPP VERLASSEN).'
    ]
  },
  {
    version: '14.0.49',
    datum: '2026-11-24',
    title: 'Vorbereitung auf gemeinsames Spielen',
    punkte: [
      'Die automatische Registrierung gespeicherter Charaktere wird bei Verbindungsproblemen erneut versucht.',
      'Speicher- und Übergangsschutz für den späteren Gastbeitritt wurden vorbereitet und getestet. Die neuen Firebase-Regeln sind noch nicht veröffentlicht.',
      'Gemeinsamer Weltbeitritt, Bewegung und Kampf sind noch nicht verfügbar.'
    ]
  },
  {
    version: '14.0.48',
    datum: '2026-11-24',
    title: 'Freunde-Funk im Spiel',
    punkte: [
      'Eingehende Freundschaftsanfragen und Test-Einladungen zeigen während des Spiels ein Menüsignal und auf der Karte eine Pip-Boy-Meldung. Einzelne Anfragen können dort angenommen oder abgelehnt werden.',
      'Die Freundesansicht aktualisiert sich automatisch; Registrierung und erneuter Versuch laufen im Hintergrund. Bei Problemen erscheint ein Hinweis.',
      'Test-Einladungen öffnen weiterhin keine gemeinsame Welt. Groß- und Kleinschreibung der Namenssuche sowie der echte Koop-Beitritt bleiben offen.'
    ]
  },
  {
    version: '14.0.47',
    datum: '2026-11-24',
    title: 'Freunde und Charaktere',
    punkte: [
      'Gespeicherte Charaktere werden beim Anmelden und nach bestätigtem Online-Speichern automatisch für die Freundesuche registriert. Bestehende Accounts müssen sich dafür einmal anmelden; bei Problemen kann die Registrierung erneut versucht werden.',
      'Die Freundesliste zeigt, soweit verfügbar, Level und Sektor des zuletzt gemeldeten Charakters. Freundschaft und Offline-Anfragen gelten dem Account.',
      'Namenskonflikte und Suche unabhängig von Groß- und Kleinschreibung bleiben offen. Ein gemeinsamer Weltbeitritt oder Kampf ist noch nicht enthalten.'
    ]
  },
  {
    version: '14.0.46',
    datum: '2026-11-24',
    title: 'Zweiertrupp-Reservierung testen',
    punkte: [
      'Nach einer bestätigten Test-Einladung können beide Freunde jeweils eine zeitlich begrenzte Truppreservierung setzen und wieder lösen. Der Test benötigt separat aktualisierte Firebase-Regeln.',
      'Die Anzeige meldet, wenn beide füreinander reserviert haben. Das ist noch kein Weltbeitritt; die Testreservierung endet spätestens mit der Einladung.'
    ]
  },
  {
    version: '14.0.45',
    datum: '2026-11-24',
    title: 'Gastgeberkarte als Vorschau',
    punkte: [
      'Nach einer bestätigten Test-Einladung kann der Gast im Freundemenü den sichtbaren Kartenausschnitt des Gastgebers ansehen. Die aktualisierten Firebase-Regeln müssen separat veröffentlicht werden.',
      'Nur eine kurzlebige Momentaufnahme: kein Beitritt und keine Bewegung. Der eigene Spielstand und die eigene Position bleiben unverändert.'
    ]
  },
  {
    version: '14.0.44',
    datum: '2026-11-24',
    title: 'Einladungssignal im Spiel',
    punkte: [
      'Eine eingehende Test-Einladung zeigt ein gelbes Signal am Menü und bei FREUNDE. Die Prüfung läuft während einer aktiven Online-Spielsitzung etwa alle zehn Sekunden.',
      'Das Signal öffnet keinen Dialog und unterbricht keinen Kampf. Test-Einladungen führen noch nicht in eine gemeinsame Welt.'
    ]
  },
  {
    version: '14.0.43',
    datum: '2026-11-24',
    title: 'Freundemenü aktualisiert sich selbst',
    punkte: [
      'Im geöffneten Freundemenü aktualisieren sich Anfragen und Test-Einladungen alle zehn Sekunden automatisch; AKTUALISIEREN bleibt für eine sofortige Prüfung verfügbar.',
      'Einladungstests öffnen noch keine gemeinsame Welt. Die Onlineanzeige kann weiterhin nachlaufen.'
    ]
  },
  {
    version: '14.0.42',
    datum: '2026-11-24',
    title: 'Freundemenü repariert',
    punkte: [
      'Der Klick auf FREUNDE und andere Menüansichten löst keinen Fehler durch eine fehlende Menüfunktion mehr aus.',
      'Der Menütest prüft jetzt auch die Freundeansicht und JavaScript-Fehler während der Klicks.'
    ]
  },
  {
    version: '14.0.41',
    datum: '2026-11-24',
    title: 'Einladungstest für Freunde',
    punkte: [
      'Bestätigte Freunde können Einladungen testweise senden, annehmen, ablehnen und beenden. Die aktualisierten Firebase-Regeln müssen separat veröffentlicht werden.',
      'Der Test öffnet noch keine gemeinsame Welt. Einladungen laufen nach 90 Sekunden ab; die Anzeige wird manuell aktualisiert.'
    ]
  },
  {
    version: '14.0.40',
    datum: '2026-11-24',
    title: 'Grundlage für den Zweiertrupp',
    punkte: [
      'Die Freunde-Beta bietet Namensregistrierung, Anfragen und eine Freundesliste im Pip-Boy-Stil. Sie benötigt separate Beta-Datenbankregeln; gemeinsames Spielen ist noch nicht verfügbar.',
      'Die bisherigen Einzelspieler-Würfel für Erfahrung und Gegner-Drops sind separat testbar – als Grundlage für spätere gemeinsame Kämpfe.',
      'Der Mehrspieler-Plan hält Einladungen, Weltbeitritt, gemeinsame Kämpfe und die vereinbarte Beuteverteilung fest.'
    ]
  },
  {
    version: '14.0.39',
    datum: '2026-11-24',
    title: 'Früher ins Lager',
    punkte: [
      'Neue Charaktere starten mit einem wiederverwendbaren Zelt-Bausatz; ältere Spielstände erhalten bei Bedarf einmalig einen. Aufbau und Umzug kosten keine Kronkorken.',
      'Der Händler führt Ausbau-Material. Vor dem Schlafen siehst du Heilung und Strahlung; bei Gefahr erscheint eine Warnung. Schlafen speichert sofort.',
      'Admin-Zugang über das eigene Firebase-Spielkonto und eine festgelegte UID statt hinterlegter Zugangsdaten. Die neuen Firebase-Regeln müssen separat veröffentlicht werden.'
    ]
  },
  {
    version: '14.0.38',
    datum: '2026-11-24',
    title: 'Materialien richtig stapeln',
    punkte: [
      'Säuredrüsen, Knochen, Schrott und Upgrade-Materialien werden bis zu 20 Stück gestapelt. Einfache getrennte Stapel in alten Spielständen werden beim Laden zusammengeführt.',
      'Waffen, Rüstungen und Gegenstände mit besonderen Eigenschaften bleiben getrennt. Die Werkbank berücksichtigt alle Materialstapel; Zerlegen und Einkaufen schützen vor Materialverlust.'
    ]
  },
  {
    version: '14.0.37',
    datum: '2026-11-24',
    title: 'Pip-Boy-Systemfenster',
    punkte: [
      'Die Frage zur Sitzungsübernahme erscheint als grünes Pip-Boy-Fenster statt als Browserabfrage. Abbrechen lässt die bestehende Sitzung bestehen.',
      'Auch Fehlerbericht, Minispiel-Hinweise und Verwaltungs-Fallbacks verwenden spielinterne Systemfenster. Tastatur und schmale Bildschirme werden berücksichtigt.'
    ]
  },
  {
    version: '14.0.36',
    datum: '2026-11-24',
    title: 'Sitzungsübernahme',
    punkte: [
      'Beim Anmelden kann eine bestehende Sitzung nach Bestätigung ersetzt werden.',
      'Die vorherige Sitzung wird beendet; Cloud-Spielstände tragen einen Sitzungsmarker und erfordern passende Firebase-Regeln.'
    ]
  },
  {
    version: '14.0.35',
    datum: '2026-11-24',
    title: 'Übersichtliches Pip-Boy-Menü',
    punkte: [
      'Inventar, Charakter, Weltkarte, Aufgaben, Wiki und Speichern bleiben direkt erreichbar. Vault Legends, Patch-Notizen, Bug melden und Logout stehen unter SYSTEM.',
      'Das Wiki enthält jetzt das Handbuch und einen Zugang zum Tutorial. Unfertige Tutorials lassen sich weiterhin über Aufgaben fortsetzen.',
      'Die Anleitung auf dem Login-Bildschirm bleibt erhalten; das Systemmenü hat einen Zurück-Knopf und unterstützt ESC.'
    ]
  },
  {
    version: '14.0.34',
    datum: '2026-11-24',
    title: 'Update-Fenster korrigiert',
    punkte: [
      'Nach erfolgreichem Laden einer neuen Version schließt sich das Update-Fenster automatisch. Ein zweiter Reload ist nicht mehr nötig.',
      'Versteckte Update-Knöpfe bleiben auch optisch ausgeblendet. Wenn die neue Version noch nicht geladen wurde, bleibt das Update weiter verfügbar.'
    ]
  },
  {
    version: '14.0.33',
    datum: '2026-11-24',
    title: 'Wasser, Munition und Lagertruhe',
    punkte: [
      'Die Munitionsanzeige zählt nur die Sorte der ausgerüsteten Waffe. Munitionsrezepte sind nun verfügbar; bei zu wenig Platz oder Munition geht nichts verloren.',
      'Brunnen und Pfützen im Ödland bieten freiwillige Heilung gegen Strahlung. Das Tutorial erklärt die Wasserstellen.',
      'Der bisherige Lagerschrank ist als Truhe mit eigenem Bild erkennbar. Beim Ein- und Auslagern bleiben auch besondere Gegenstände erhalten.',
      'Nuka Cola heilt wie angegeben 15 TP. Der Zelt-Bausatz bleibt wiederverwendbar und die Truhe reist beim Abbau mit.'
    ]
  },
  {
    version: '14.0.32',
    datum: '2026-11-24',
    title: 'Punkte auf einen Blick',
    punkte: [
      'S.P.E.C.I.A.L. und PERKS leuchten jeweils, solange dort Punkte vergeben werden können. Eine Zahl zeigt die verfügbaren Punkte.',
      'Der separate Navigationspunkt im Menü entfällt. Koordinaten lassen sich weiterhin über ZIEL auf der Weltkarte eingeben; die Zielführung bleibt unverändert.'
    ]
  },
  {
    version: '14.0.31',
    datum: '2026-11-26',
    title: 'Aufgeräumte Statusleiste',
    punkte: [
      'Name, Level, Kronkorken, Munition, Leben und Menü sind sauber ausgerichtet. Auf schmalen Displays steht der Lebensbalken darunter.',
      'Der Menüknopf nimmt weniger Platz ein und lange Namen werden passend gekürzt. Farben, Pip-Boy-Stil und Bedienung bleiben erhalten.',
      'Die Lebensanzeige aktualisiert nun den Balken statt versehentlich den Text; Werte und Spielmechanik bleiben unverändert.'
    ]
  },
  {
    version: '14.0.30',
    datum: '2026-11-26',
    title: 'Neuer Vault-Eingang',
    punkte: [
      'Beim Betreten rollt eine illustrierte Vault-Tür zur Seite und die Kamera fährt in den Gang hinein. Die Szene lässt sich überspringen.',
      'Das Vault-Menü ist optisch neu gestaltet. Kostenloses Ausruhen, Dekontamination und Rückkehr ins Ödland funktionieren unverändert.',
      'Bei aktivierter reduzierter Bewegung öffnet sich das Menü direkt.'
    ]
  },
  {
    version: '14.0.29',
    datum: '2026-11-26',
    title: 'Tutorial-Steuerung und Ein-Klick-Ablauf',
    punkte: [
      'Die Karte erklärt jetzt WASD und Pfeiltasten am Desktop sowie Halten und Ziehen auf dem Handy.',
      'Menü, Inventar und Aufgaben öffnen sich mit einem Tutorial-Klick; nach erfolgreichem Laden geht es direkt weiter.',
      'Der Aufgaben-Schritt erklärt ESC und SCHLIESSEN für den Rückweg. Der Kampf-Schritt erklärt zufällige Begegnungen beim Laufen und den FEUER-Knopf.'
    ]
  },
  {
    version: '14.0.28',
    datum: '2026-11-26',
    title: 'Tutorial als Mission',
    punkte: [
      'Unter AUFGABEN steht das Tutorial als eigene Mission mit Fortschritt und einem Knopf zum Fortsetzen.',
      'Das X pausiert nur; der aktuelle Schritt wird pro Spielstand gespeichert und nach erneutem Einloggen fortgesetzt.',
      'Die Mission ist erst abgeschlossen, wenn alle Schritte erledigt sind. Der Kampfschritt wartet auf eine echte Begegnung und kann bis dahin pausiert werden.',
      'Bereits als fertig gespeicherte Tutorials bleiben abgeschlossen; über das Menü kann man sie erneut starten.'
    ]
  },
  {
    version: '14.0.27',
    datum: '2026-11-26',
    title: 'Update-Bestätigung, Tutorial und Speicher-Meldungen',
    punkte: [
      'Neue Versionen werden nach JETZT LADEN geladen. Die anschließende Bestätigung lädt nach OK die Seite einmal neu, ohne das Popup erneut zu zeigen.',
      'Das Tutorial steht unten mittig innerhalb des Spielfelds statt außerhalb rechts oben.',
      'Automatische Speicherungen laufen weiter, aber die wiederholten Erfolgsmeldungen im Log entfallen.'
    ]
  },
  {
    version: '14.0.26',
    datum: '2026-11-26',
    title: 'Neues Pip-Boy-App-Icon',
    punkte: [
      'Das gewählte neue App-Icon zeigt ein leuchtend grünes P auf einem Retro-Terminal statt des Roboters.',
      'Für iPhone, Android und Browser gibt es passende Varianten. Bereits installierte Icons können noch zwischengespeichert sein.'
    ]
  },
  {
    version: '14.0.25',
    datum: '2026-11-25',
    title: 'Neues App-Icon im Retro-Future-Look',
    punkte: [
      'Ein kleiner Ödland-Roboter mit leuchtendem Bildschirmgesicht und Messingdetails ersetzt die Vault-Tür.',
      'Das neue Artwork gibt es für Android, iPhone und den Browser-Tab. Bereits installierte Icons können vom Gerät zwischengespeichert werden.'
    ]
  },
  {
    version: '14.0.24',
    datum: '2026-11-24',
    title: 'Patch-Notizen öffnen unter dem Header · Menüpunkt „Nach Update suchen" entfernt',
    punkte: [
      'Patch-Notizen und Handbuch liegen jetzt nativ in #main-content (wie Navigation und Signale) statt direkt unter #pipboy-case: sie öffnen sich unterhalb der Headerleiste, TP/KK/MUN und der Menü-Knopf bleiben frei. Vorher deckte #pipboy-case > .unter-header-fenster (z-index 1000) den gesamten Bildschirm samt Header zu.',
      'Wer die Patch-Notizen auf dem Login-Schirm öffnet und dann einsteigt, sieht sie beim Spielstart weiterhin unter dem Header: UI.startGame() holt beide Fenster aus #pipboy-case zurück nach #main-content.',
      'showPatchNotes und showManualOverlay rufen die Fenster-Logik jetzt direkt über UI auf statt über this - auch ungebundene Aufrufe (Callback-Referenzen) hängen das Fenster korrekt ein.',
      'Der Menüpunkt „NACH UPDATE SUCHEN" ist entfernt. Die Versionsprüfung läuft automatisch: beim Start, alle 60 Sekunden und sofort, wenn der Tab wieder sichtbar wird - das Update-Fenster erscheint von selbst, sobald eine neue Version auf dem Server liegt.'
    ]
  },
  {
    version: '14.0.23',
    datum: '2026-11-24',
    title: 'Zielführung repariert: Setzen per Karte, Menü & Aufgaben sowie Richtungspfeil am Spieler',
    punkte: [
      'Weltkarte (WELT): Touch-Gesten brechen nicht mehr durch das Scrollen von #view-container ab (touch-action: none), Ghost-Clicks nach touchend schließen die Bestätigung nicht mehr sofort, und die 500-ms-Sperre beim ruhigen Zielen entfällt (gemessen wird die maximale Ziehstrecke).',
      'Burger-Menü -> NAVIGATION: Zahlenfelder fangen Enter jetzt zum Setzen des Ziels ab (statt einen alten Fokus-Knopf im Hintergrund auszulösen), Pfeiltasten im Eingabefeld werden nicht mehr gekapert, und ESC schließt das Fenster sauber.',
      'Richtungspfeil im Spiel: zusätzlich zum Kompass-Pfeil neben der Sektor-Anzeige zeigt ein leuchtend grüner Pip-Boy-Peilpfeil direkt an der Spielerfigur auf der Sektorkarte die Richtung; auf der Weltkarte dreht der Kompass mit und die GPS-Zeile nennt das aktive Ziel.',
      'Sektorwechsel & Quest-Pin: Überqueren einer Sektorgrenze (changeSector) aktualisiert Richtung und Ankunft sofort; Anpinnen einer Orts-Quest in AUFGABEN setzt automatisch die Zielführung.',
      'Update-Fenster nach Versionssprung: die Bestätigung "NEUE VERSION ... GELADEN" hat jetzt einen OK-Knopf und lässt das Spiel nicht mehr mit gesperrten Klicks stehen.'
    ]
  },
  {
    version: '14.0.22',
    datum: '2026-11-24',
    title: 'Burger-Menü: alle Fenster öffnen unter dem Header im Kartenbereich',
    punkte: [
      'Jedes Fenster aus dem Burger-Menü (Handbuch, Patch-Notizen, Navigation, Vault Legends, Bug-Melden, Signale sowie alle Ansichten) öffnet sich jetzt in #main-content unterhalb des oberen Headers - TP, KK, MUN und der Menü-Knopf bleiben frei sichtbar.',
      'Patch-Notizen, Navigation und Signale hatten bisher gar keine CSS-Positionierung und schoben als statische Elemente den gesamten Spielschirm samt Header nach unten. Alle teilen sich jetzt .unter-header-fenster (position: absolute; inset: 0 in #main-content).',
      'Das Burger-Menü selbst hängt direkt an der Unterkante des Headers (top: 0, max-height: 100% in #main-content) und schließt sich zuverlässig bei jedem Menüpunkt - es bleibt nicht mehr mit z-index 999999 über Vault Legends, Navigation, Bug-Melden oder der Update-Suche stehen.',
      'Wechsel zwischen Unterfenstern oder Ansichten räumt das zuvor offene Unterfenster ab (kein Stapeln); ESC schließt Handbuch, Patch-Notizen, Navigation, Bug-Melden und Signale.',
      'Klicks in Unterfenstern, die ihren Inhalt neu zeichnen (z. B. Reiterwechsel in Patch-Notizen), werfen die darunterliegende Ansicht nicht mehr ungewollt auf die Karte zurück.',
      'Auf dem Login-Schirm (ohne Spiel-Header) hängen Anleitung und Patch-Notizen weiterhin in #pipboy-case und bleiben dort voll bedienbar.'
    ],
    offen: [
      'Neue Layout-Prüfung (tests/menue-fenster-layout.test.mjs) prüft DOM-Hierarchie und berechnete CSS-Werte gegen das gebaute Bündel; eine echte Sichtprüfung auf physischem Telefon steht weiter aus.'
    ]
  },
  {
    version: '14.0.21',
    datum: '2026-11-24',
    title: 'Tutorial: die ersten Schritte, interaktiv',
    punkte: [
      'Neuer Charakter, neue Frage: wie ging das noch? Nach der Permadeath-Warnung steht jetzt unten rechts eine Sprechblase und zeigt auf das, was gerade dran ist.',
      'Sieben Schritte: Karte, Bewegung, Menü, Inventar, Aufgaben, Kampf, Schluss. Jeder Schritt will die Handlung sehen, nicht nur ein Weiter.',
      'Solange nichts passiert ist, steht dort WARTE AUF DICH und es gibt keinen Weiter-Knopf. Sonst klickt man sich durch und hat nichts gelernt.',
      'Bei Menü, Inventar und Aufgaben öffnet der Knopf selbst das Ziel. Wer schon im Inventar steht, springt direkt weiter - und das Menü schließt sich dabei.',
      'Der Kampf-Schritt ist weich: dort steht TROTZDEM WEITER. Wer im Tutorial keinem Gegner begegnet, soll nicht festsitzen.',
      'Kein Fenster mit Sperre. Die Blase lässt alles bedienbar, worauf sie zeigt - man soll ja genau das anklicken.',
      'Der Stand liegt im Spielstand. Abgebrochen und neu geladen? Es geht dort weiter, wo du warst, nicht bei Schritt 1.',
      'Nochmal sehen: Menü - TUTORIAL. Oder das X in der Blase, dann ist es für diesen Charakter erledigt.',
      'Das Tutorial hängt am Schließen der Permadeath-Warnung, nicht an einer Uhr. Wer die Warnung lange liest, verliert nichts.'
    ],
    offen: [
      'Getestet ist der Ablauf im Browser-Ersatz (jsdom) mit echtem Server für die Templates. Auf einem echten Gerät mit Finger statt Maus steht die Prüfung aus.',
      'Die Sprechblase steht auf schmalen Bildschirmen unten - dort, wo bei manchen Handys die Daumenleiste ist. Wenn sie im Weg ist: das X schließt sie dauerhaft.'
    ]
  },
  {
    version: '14.0.20',
    datum: '2026-11-24',
    title: 'Zwei Loecher im AFK-Schutz gestopft',
    punkte: [
      'Wer im AFK-Fenster daneben tippte, war damit wieder da - die Uhr wurde zurueckgesetzt. Das Fenster merkte das aber nicht und meldete ihn trotzdem ab. Jetzt geht es zu, sobald eine echte Eingabe kommt.',
      'Bei offenem Fenster reagierte das Spiel dahinter auf Tastendruecke: Escape und die Pfeiltasten bewegten die Ansicht, waehrend das Fenster noch stand. Die Tastatur gehoert jetzt dem Fenster; Escape bleibt fuers offene Menue zustaendig, damit man sich nicht aussperrt.',
      'Beides mit Test und Gegenprobe.'
    ],
    offen: [
      'Die Fenster lassen sich hier nicht als Bild ansehen - in der Arbeitsumgebung ist kein Browser installiert. Geprueft sind Aufbau, Texte, CSS und Verhalten; die Optik auf einem echten Geraet steht aus.'
    ]
  },
  {
    version: '14.0.19',
    datum: '2026-11-24',
    title: 'Durchsicht: Fenster sperren jetzt richtig, und ein Klick wirft nicht mehr raus',
    punkte: [
      'Das AFK- und das Update-Fenster sagen "modal", sperrten aber nichts. Der Hintergrund war nur abgedunkelt: ein Klick auf die Karte bewegte den Spieler unter dem Fenster weg, und ein Screenreader las weiter.',
      'Jetzt ist der Hintergrund gesperrt, solange ein Fenster steht - und danach sofort wieder frei.',
      'Dabei fiel auf: das Update-Fenster lag in der gesperrten Flaeche. Mit der neuen Sperre waeren seine eigenen Knoepfe tot gewesen. Es steht jetzt bei den Overlays, ausserhalb.',
      'Ein Klick auf "SPAETER" oder "JETZT LADEN" warf den Spieler aus dem Inventar zurueck auf die Karte. Derselbe Fehler traf "ICH BIN DA" im AFK-Fenster. Beides ist behoben.',
      'Der AFK-Countdown rechnet jetzt mit einer festen Endzeit. Vorher hat jede Pruefung neu ab "jetzt" gezaehlt - der Balken konnte springen, wenn die Schleife spaeter kam.',
      'Kleine Texte mit Umlauten: "seit fünf Minuten", "AFK: ZEITÜBERSCHREITUNG", "VERFÜGBAR", "SPÄTER". Vorher stand da "fuenf" und "ZEITUEBERSCHREITUNG" - im Login lesbar.',
      'Geprueft am ausgelieferten Spiel: Fenster mittig, Text, Zaehler, Sperre, Knoepfe erreichbar, Ansicht bleibt stehen.'
    ],
    offen: [
      'Die ICO-Datei ist 0,9 kB klein. Das ist kein Fehler, sondern Absicht: drei PNG-Eintraege, schlichte Farbflaechen, gut komprimierbar.',
      'Auf einem echten Geraet (Finger, echter Bildschirm) steht die Sichtpruefung der Fenster noch aus.'
    ]
  },
  {
    version: '14.0.18',
    datum: '2026-11-24',
    title: 'Vault-Tuer als Icon · AFK-Fenster · Update-Fenster mittig',
    punkte: [
      'Das App-Icon ist jetzt die zackige Vault-Tuer: acht Trapez-Zaehne am Rand, dunkler Kranz mit acht Speichen, achteckige Innenplatte, Messingschild mit der 33.',
      'Die 33 traegt nur die grosse Fassung. Bei 16 px waeren das vier Pixel - ein Fleck, keine Ziffer. Die kleine Fassung ist dafuer kraeftiger im Zahnkranz.',
      'AFK: Die Zeit steht bei fuenf Minuten - das war sie vorher auch, aber es passierte ein stiller Logout. Jetzt kommt ein Fenster in der Mitte: BIST DU NOCH DA? mit Countdown und Balken. Ein Klick holt zurueck.',
      'Erst nach weiteren 60 Sekunden ohne Reaktion wird abgemeldet, mit Grund im Login-Text. Man hat also eine Minute, um zurueckzukommen.',
      'Das Update-Fenster war ein Balken unten am Rand, leicht zu uebersehen und auf dem Handy hinter der Daumenleiste. Es ist jetzt mittig, in derselben Form wie der AFK-Schutz.',
      'Beide Fenster rasten ein: zwei Stufen mit kurzem Ueberschwingen wie ein Relais, dann eine Scanlinie darueber. Wer im System Bewegung abbestellt hat, bekommt sie ohne Animation.',
      'Zwei Uhren sind zu einer geworden: die alte stille Abmeldung in ui_core.js und ui_render_core.js ist raus, die Pruefung sitzt in src/ui/ui_afk.js.'
    ],
    offen: [
      'Der AFK-Schutz haengt an update(). Steht das Spiel (kein Zug, kein Dialog), laeuft die Schleife trotzdem weiter - geprueft ist der Fall, in dem der Tab im Hintergrund war.',
      'Das Fenster laesst sich nicht mit Escape schliessen; nur der Knopf holt zurueck. Das ist Absicht: Escape wuerde wie "wegklicken" wirken und die Abmeldung trotzdem ausloesen.'
    ]
  },
  {
    version: '14.0.17',
    datum: '2026-11-24',
    title: 'App-Icon · der Kreisel vom Ladebildschirm',
    punkte: [
      'Korrektur zu 14.0.16: Der Ladebildschirm bleibt, wie er war. Der Kreisel war richtig und wird nicht angefasst.',
      'Das App-Icon zeigt jetzt genau dieses Motiv: zwei gruene Boegen oben und unten, der gelbe Ring innen, in der Mitte der Reaktor mit Kern.',
      'Zwei Fassungen, weil ein Motiv nicht in jeder Groesse traegt. Ab 64 px mit zwoelf gelben Punkten, darunter mit dickeren Boegen und einem vollen gelben Ring - zwoelf Punkte auf 32 px waeren zwoelf einzelne Pixel und damit ein grauer Ring.',
      'Bei 16 px im Browser-Tab bleibt der Kreisel erkennbar: Kern in der Mitte, gelber Ring, Boegen oben und unten, offen links und rechts. Der Test misst genau diese drei Merkmale am Favicon.',
      'Das Favicon hat jetzt vier Farben statt zwei (Leuchtgruen, Gelb, das dunkle Gruen der Scheibe, Schwarz). Der Test prueft, dass es genau diese vier sind und keine Zwischentoene - Zwischentoene heisst weichgezeichnet.'
    ],
    offen: [
      'Bei 16 px kippt der gelbe Ring optisch in ein Kreuz - das ist bei 8x8 Pixeln nicht zu vermeiden. Der Kreisel ist dort trotzdem erkennbar, die Tuer waere es nicht.',
      'Das Icon ist aus denselben Formen nachgebaut wie der CSS-Kreisel, nicht daraus exportiert. Die Maeße stimmen ueberein, ein Pixel-fuer-Pixel-Abzug ist es nicht.'
    ]
  },
  {
    version: '14.0.15',
    datum: '2026-11-24',
    title: 'Navigation · Marker setzen, Richtung sehen',
    punkte: [
      'Klick oder Tap auf die Weltkarte setzt einen Marker und fragt nach: Sektor, Himmelsrichtung und Entfernung stehen im Feld, ZIEL SETZEN oder VERWERFEN.',
      'Der Marker ist nötig, weil die Karte mit einem Finger gezogen und mit zwei Fingern gezoomt wird. Ein Klick ohne Rückfrage hätte jedes Wischen zu einem Ziel gemacht.',
      'Neben der Sektor-Anzeige sitzt ein kleiner Pfeil. Er dreht sich in die Richtung des Ziels, mit Schwanz, damit man Nord und Süd unterscheiden kann. Der Sektor-Anzeiger nennt das Ziel: "[3,4] ▸ [7,2]".',
      'Im Ziel zeigt der Pfeil einen Ring und den Text ZIEL statt einer Richtung, die es nicht mehr gibt. Ziel erreicht heißt: gleicher Sektor.',
      'Auf der Karte: gelbes Fadenkreuz für den Marker, grünes für das gesetzte Ziel, dazwischen eine gestrichelte Linie.',
      'Navigation im Spielmenü: Sektor eintippen, aufheben, oder von Hand neu prüfen. Für Koordinaten aus einer Quest, ohne den Sektor auf der Karte treffen zu müssen.',
      'Das Ziel liegt im Spielstand und überlebt ein Neuladen.',
      'Dabei gefunden und behoben: die Karten-Ereignisse nahmen `this` als UI an, obwohl `this` dort die Leinwand ist. Nach einem Kartenaufbau arbeiteten sie auf einem alten Zustandsobjekt.',
      'Und: die Sektor-Anzeige wurde an zwei Stellen geschrieben. Beim Aufheben blieb das alte Ziel deshalb stehen. Anzeige und Pfeil kommen jetzt aus einer Funktion.'
    ],
    offen: [
      'Die Nadel zeigt nach Norden oben, nicht nach der Blickrichtung. Die Karte selbst ist auch nicht gedreht - die Nadel ist also stimmig zur Karte, aber ein Pfeil, der sich mit der Blickrichtung mitdreht, waere die naheliegendere Anzeige.',
      'Ein Weg von Sektor zu Sektor wird nicht berechnet - die Entfernung ist Luftlinie, nicht die Strecke um Hindernisse.',
      'Die Marke auf der Karte laesst sich nicht verschieben; ein neuer Klick setzt eine neue.'
    ]
  },
  {
    version: '14.0.14',
    datum: '2026-11-24',
    title: 'Patch-Ablauf · Update-Fenster im Spiel',
    punkte: [
      'Ein Patch-Werkzeug für das ganze Projekt: node tools/patch.mjs check prüft Stempel, Notizen, Geheimnisse und Bündel; bump zählt die Version hoch und schreibt alle Stellen, die sie tragen.',
      'Der Stempel steht jetzt an zehn Stellen und wird gegeneinander geprüft. Vorher liefen shell/Version und build.json auseinander, ohne dass es auffiel.',
      'Neues Fenster PATCH-NOTIZEN im Spielmenü: zeigt genau diese Liste, mit dem laufenden Build oben.',
      'Neues Fenster UPDATE: prüft beim Start und danach alle 60 Sekunden, ob eine neue Version auf dem Server liegt, und lädt die Seite kontrolliert neu - aber nur, wenn kein Dialog offen ist und der Spielstand gespeichert ist.'
    ],
    offen: [
      'Zwei Geräte gleichzeitig: das Neuladen fragt vorher, ob noch Speicherungen laufen. Auf einem echten Telefon mit wackligem Netz ist das die Stelle, die Ärger machen kann.'
    ]
  },
  {
    version: '14.0.13',
    datum: '2026-11-24',
    title: 'Eine Schrift im ganzen Spiel · Item-Bild im Charaktermenü',
    punkte: [
      'font-vt323 war an 22 Stellen im Quellcode benutzt und nirgends definiert - alle fielen auf die Systemschrift zurück. Jetzt ist die Terminal-Schrift der Standard.',
      'Sechs Leucht-Klassen (glow-text, text-shadow-*) existierten nicht; jede Überschrift, die leuchten sollte, leuchtete nicht.',
      'Karte und Kampffeld beschrifteten sich in der Systemschrift; jetzt VT323.',
      'Kein weißer Text mehr: 20 Stellen weiß und 10-mal Aufhellen beim Darüberfahren sind Leuchtgrün.',
      'Das Item-Bild im Charaktermenü: alte Spielstände trugen keine id, deshalb stand dort ein Ersatz-Emoji. Wird beim Laden repariert.'
    ],
    offen: [
      'Die Schrift kommt von Google Fonts. Ohne Netz zeigt das Spiel die Ersatzschrift des Geräts.'
    ]
  }
];
if (typeof window.GameData._onPatchArchiveLoaded === 'function') {
    window.GameData._onPatchArchiveLoaded(window.GameData.PATCH_ARCHIVE);
}
