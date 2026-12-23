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
      'Cache-Busting für iOS Safari & Service Worker (`shell/Version`, `sw.js`, `index.html`): Versionssprung auf `15.12` erneuert `style.css?v=15.58`, `app.css?v=15.58`, `app.js?v=15.58` und den Service-Worker-Cache `pipboy3000-15.12`, damit das CRT-Monitor-Design von Boot, Login & Charakterwahl auch nach Updates zuverlässig greift.'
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
                        📜 ÄLTERE PATCH-NOTIZEN LADEN (v11–v14)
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
