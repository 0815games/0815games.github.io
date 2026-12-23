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
    version: '15.61',
    datum: '2026-11-24',
    title: 'Fraktions-Endgame-Quests, 3D-Dungeon-Anomalien, Plasma-Relais & Coop 2.0 Boss-Phasen',
    punkte: [
      'Fraktions-Endgame-Quests & Ehrentitel (`src/data/data_core.js`, `src/game/game_core.js`, `src/game/game_world_logic.js`, `src/ui/ui_view_town.js`): 6 neue Fraktions-Quests für Karawanen-Gilde (`q_faction_guild_1`/`2`), Oasen-Zirkel (`q_faction_oasis_1`/`2`) und Stählerne Bastion (`q_faction_steel_1`/`2`) mit Ausbaustufen-Prüfung (`city_upgrade`), Fraktionsruf-Belohnung und den Ehrentiteln *Gilden-Meister*, *Oasen-Hüter* & *Bastions-Paladin* im Rathaus.',
      'Dynamische 3D-Dungeons & Plasma-Relais (`src/game/game_terrain.js`, `src/game/game_combat.js`, `src/game/world3d/dungeon_props.js`, `src/game/world3d/overworld_stage.js`, `src/ui/ui_render_core.js`): Neues Overworld-Event `plasma_relay` in Gefahrensektoren (bis zu 4× `ammo_cell` bei Sturm, +20 % Energie-/EMP-Überladung & 3D-Schockwellen), deterministische Dungeon-Anomalien (`cryo_leak`, `rad_surge`, `overcharge_grid`) inkl. Schalter-Stabilisierung sowie Live-Status im `#hud-anomaly-badge`.',
      'Coop 2.0 Boss-Phasen, Trupp-Kombo & Trupp-Missionen (`src/multiplayer/shared-combat-engine.mjs`, `firebase-coop-client.mjs`, `src/ui/ui_coop_combat.js`, `src/coop/coop_tactical.js`, `coop_hud.js`, `coop_session.js`): Koop-Dungeon-Bosse erhalten 3 Boss-Phasen, AoE-Telegraphs, konterbare `⚡ SCHWACHSTELLE`-Zonen, `💨 AUSWEICHEN` (-75 % AoE-Schaden), Trupp-Kombos über `DECKUNG` (+25 % DMG / +15 % Treffer) sowie taktische Trupp-Befehle und dynamische Trupp-Missionen im HUD.',
      '3D Browser-Cache, Vorladen & Shader-Warmup (`shell/sw.js`, `src/game/world3d_bridge.js`, `world3d_engine.js`, `world3d/overworld_stage.js`, `src/ui/ui_settings.js`, `ui_core.js`): `world3d.js` liegt nun in einem eigenen Cache-First-3D-Browser-Cache (`pipboy3000-3d-*`), kann über die Systemeinstellungen (`AUS` / `LEERLAUF` / `BEIM START`) oder Startabfrage vorgeladen sowie manuell gecacht/geleert werden, und `World3DEngine.warmup()` + Sektor-`renderer.compile()` bereiten Texturen, Geometrien und Shader vorab gegen erste Ruckler vor.'
    ]
  },
  {
    version: '15.60',
    datum: '2026-11-24',
    title: 'Monat 3 Teil 2 — app.js Code-Splitting, Wiki-Lazy-Chunk & Arcade-Portal-/PWA-Polish',
    punkte: [
      'Code-Splitting & schlankeres `app.js`-Initial-Bundle (`build.mjs`, `entries.mjs`, `entry-wiki.js`, `src/ui/ui_view_journal.js`, `src/ui/ui_render_core.js`, `src/ui/ui_core.js`): Das gesamte Ödland-Handbuch (`src/wiki/wiki_registry.js`, `wiki_manual.js`, `wiki_render.js`) wird nun als eigener Lazy-Chunk `wiki.js` gebaut, parallel beim Öffnen von `wiki` bzw. im Leerlauf vorgeladen und reduziert zusammen mit der Auslagerung von `v15.01`–`v15.50` in `patch_notes_archive.js` die Startgröße von `app.js` um über 200 kB.',
      'Arcade-Portal & PWA-Polish (`arcade/dashboard.js`, `arcade/dashboard.css`, `PipBoy3000/shell/sw.js`, `shell/manifest.webmanifest`, `shell/index.html`): Der Launcher setzt Startübergänge bei Browser-Zurück (`pageshow`) zurück, zeigt den Online-/Offline-Status live, prefetcht das gewählte Spiel im Hintergrund (`saveData`-bewusst), und das Pip-Boy-Manifest/SW ergänzt `display_override`, `shortcuts`, `wiki.js`-Offline-Caching sowie `SKIP_WAITING`.'
    ]
  },
  {
    version: '15.59',
    datum: '2026-11-24',
    title: 'Monat 3 Teil 1 — Coop-Session-Entflechtung, Coop 2.0 Taktik-Pings & Mobile-3D-CI',
    punkte: [
      'Entflechtung von `src/coop/coop_session.js`: Die 3.337 Zeilen große Koop-Sitzung wurde sauber in fokussierte Module aufgeteilt (`src/coop/coop_hud.js` für HUD/Drawer/Chat, `src/coop/coop_input.js` für Eingabesperre/Serveruhr/Loot-Policy und `src/coop/coop_tactical.js` für Taktik-Pings & Trupp-Synergie); `coop_session.js` schrumpft um über 740 Zeilen bei 100 % identischer `CoopSession`-API.',
      'Coop 2.0 Taktik-Pings & Trupp-Synergie (`src/coop/coop_tactical.js`, `src/coop/coop_hud.js`, `src/game/game_combat.js`, `src/game/world3d/overworld_stage.js`): Im Koop-HUD lassen sich gezielte Taktik-Pings (`📍 HIERHIN`, `⚠️ GEFAHR`, `📦 BEUTE`, `🔌 SCHALTER`) mit farbcodierten 3D-Markern senden; steht dein Partner innerhalb von 6 Feldern im selben Sektor, gewährt `🤝 SYNERGIE` +10 % V.A.T.S.-Trefferchance.',
      'Mobile-3D-E2E-Check (`tools/viewport-check.mjs`): `runWebGL3dSmokeCheck` prüft im SwiftShader-WebGL-CI-Lauf zusätzlich das Mobile-Portrait-Layout (`390x844`, DPR 2) auf `#world3d-canvas`, `#world3d-cam-btn` und Null-Überlauf.'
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
                        📜 ÄLTERE PATCH-NOTIZEN LADEN (v11–v15.50)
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
