# Iron Path – Patch-Log

Dieses Protokoll ist der dauerhafte Einstiegspunkt für zukünftige Änderungen.
Es ergänzt den [Patchplan](PATCH-BLOECKE.md) und das [Datenblatt](DATENBLATT.md),
aber ersetzt weder Git noch die GitHub-PR-Historie. Die dazugehörige
[Arbeitsanweisung](../../AGENTS.md) verlangt, dieses Log vor der Arbeit zu lesen
und nach jedem in sich abgeschlossenen Schritt fortzuschreiben.

Die Einträge IPL-0001 bis IPL-0131 stehen im
[Archiv](PATCH-LOG-ARCHIV.md); hier stehen die neuesten 20. Beide Dateien
zusammen sind lückenlos und doppelfrei - `../scripts/patch.mjs` (Unterbefehl `check`) und
`../tests/patch-log-archive.test.mjs` prüfen das.

## So wird protokolliert

- **Jede logische Änderung:** Was und warum, betroffene Dateien, Tests mit
  tatsächlichem Ergebnis, verbleibende Risiken und Blockzuordnung.
- **Git/GitHub und Betrieb:** Branch und Basis; nach Commit, Push, PR,
  CI, Merge und Deployment jeweils ein zusätzliches Ereignis mit Hash,
  PR-/Job-Link und belegtem Ergebnis. Keine vermuteten Ereignisse eintragen.
  Ein lokal geändertes Log ist nicht automatisch gepusht oder veröffentlicht.
- **Status genau benennen:** `lokal/uncommittet`, `committet`, `gepusht`,
  `PR offen`, `gemergt`, `ausgeliefert` oder `abgenommen`; diese Zustände sind
  nicht austauschbar. Bei ausstehenden oder fehlgeschlagenen Tests dies nennen.
- **Datierung:** Das vorgegebene Sitzungsdatum ist 2026-10-31 UTC. Die
  abgefragte Umgebungsuhr zeigte 2026-11-15 bzw. 2026-11-16 UTC und GitHub
  meldete eigene Zeitstempel. Diese abweichenden Quellen getrennt angeben; die
  Reihenfolge anhand von Commits/PRs prüfen. Ein Build-Token ist kein Nachweis
  für einen Releasetag.
- **Keine Geheimnisse oder privaten Daten:** Keine Passwörter, Tokens, UIDs,
  Freundes-/Partycodes, privaten Profile oder Firebase-Schlüssel protokollieren.
- Ein Commit kann seinen eigenen endgültigen Hash nicht im selben Commit
  enthalten. Nachträgliche Git-/PR-Ereignisse werden deshalb als neuer Eintrag
  ergänzt und bei einem später freigegebenen Commit mitgenommen. Kein Commit,
  Push, Merge oder Release wird allein durch diesen Hinweis beauftragt.
- Es gibt keinen automatisch installierten Git-Hook. Änderungen außerhalb
  dieses Arbeitsablaufs können fehlen und müssen bei Bedarf aus Git/GitHub
  nachgetragen werden.

### Vorlage für einen neuen Eintrag

Die Vorlage steht als einzige Quelle in
[patch-log-vorlage.md](patch-log-vorlage.md), zusammen mit der Erklärung, was in
jedes Feld gehört und was nicht hineindarf. Eine Kopie hier würde auseinanderlaufen.
























## IPL-0132 – Einheiten im Tusche-Flach-Stil und Weg-Fahnen entlang der Gegnerroute (Welle `20261124-aim10`, PR `#451`)

**Problem (Betreiber-Meldung):** „Soldat und Gegner passen jetzt halt so gar nicht zum restlichen design mehr" – nach IPL-0130/0131 (dicke Tusche, satte Flächen bei Deko und Türmen) liefen die sieben Einheiten-Sprites noch in der alten, gedämpft-realistischen Malweise. Zweitens der Wunsch: „mehr Flaggen um den Weg, den die Gegner langlaufen" – am Weg stand bisher nur die Bunkerfahne (IPL-0128).

- **Sieben Einheiten-Sprites neu im verbindlichen Referenzstil (`mg2`/`cannon2`):** `hero2`, `infantry2`, `tank2`, `plane2`, `train2`, `bossheavy2`, `bossplane2` – erzeugt, Weiß→Alpha über die Freistellen-Pipeline, danach in die Canvas-Maße und Inhalts-Boxen der alten Dateien eingepasst (kein Layout-Shift, keine Verzerrung). Orientierungen exakt wie bisher: Hero und Boss-Panzer nach rechts, Infanterie, Panzer, Flugzeuge und Lokomotive nach links. Feindliche Einheiten tragen das rote Akzent der Bosse (Kragen/Armband bzw. Wimpel).
- **Weg-Fahnen als Vektorart im Terrain-Cache:** `drawPathFlags` (exportiert), aufgerufen nach den Zonen, vor dem Deko-Layer. Paare beidseitig, **36 px** vom geglätteten Mittelpunkt (Fahrbahn 30, Einheiten-Korridor ±14,1 – die Pole stehen auf der Schulter), alle **~125 px** Arclänge, `inset 70`/`outset 90` (Spawn und Bunker frei). Bunkerfahnen-Sprache: Holzmast, Kugel, rot/creme wechselnder Wimpel mit Tusche-Kontur; `roadHash`-deterministisch, **vollständig statisch** (Reduced-Motion- und Wetter-Vertrag intakt, kein Sim-State). Gilt für alle `paths` – jede Gegenspур inkl. Schiene, Story- und Vier-Spieler-Karten. Reihenfolge Zones → Flaggen → Deko: bei seltener Berührung liest sich die Tiefe korrekt. **Dichte `forest`: 22 Fahnen** (11 Marken × 2), vorher 0 am Weg.

**Prüfungen:** neu `IronPath/tests/path-flags.test.mjs` (3 Cases: Paare ±36 px mit exakter Arclength-Dichte und Leerpfad-Guard; Determinismus – zwei Läufe identisch – und rot/creme-Wechsel; echte Schulter-Distanzen auf `forest` 30–36,5 px). Suite **1357 pass / 1358, 0 fail**; `schnelltor` ohne Fehler. Sicht-Boards: `preview-sprites/review-units-board.png` (alt/neu je Einheit) und `preview-sprites/review-flags-forest.png` (Fahnen auf echter `buildRoadPath`-Geometrie mit Fahrbahn-Bändern und Einheiten-Korridor).

**Git / PR / Release:** Commit `f1f92cf` auf dem genannten Branch (7 Sprites, Fahnen-Code, Test), Push, PR `#451`; zweiter Commit: Doku (dieser Eintrag, Archiv-Schiebung `IPL-0112`, AUSBAU-Zeile 17, Feldnotizen `aim10` mit `pr: 451`) und Cache-Welle `20261124-aim10` (`bump ... --from 20261124-aim9 --apply`). Sprite-Cache-Token `?v=20261121-towerdeco1` → `?v=20261124-aim10`, damit die neuen Einheiten auch bei wiederkommenden Spielern landen. Nach grünem CI gemergt: `gh pr merge 451 --merge` → Merge-Commit `349e208`, alle 12 IronPath-Checks pass (der externe `Vercel – pipboy3003`-Check failte unabhängig von diesem PR); Pages `built`, Nachtragskommentar `#issuecomment-7154930760`.

## IPL-0133 – Toon-Boden: flache Platten mit Tusche-Nähten statt Öl-Mosaik (Welle `20261125-aim11`, PR `#454`)

**Problem (Betreiber-Meldung):** „Schaut ganz gut aus, jetzt passt aber der Hintergrund der Karte auch nemme ganz so…" – nach IPL-0130–0132 (Deko, Schatten, Einheiten im Tusche-Flach-Stil) wirkte der Boden gemutet: gefiedertes Öl-Mosaik, blasser Tint-Schleier, starker Oliv-Cast. Entscheidung per ask_user: **Toon-Boden (Neumalerei)** statt reiner Farbkorrektur.

- **Mosaik → flache Platten mit Tusche-Nähten:** `paintTileMosaic` clippt jeden Patch hart an der Blob-Kante (Federrand-`destination-in` raus) und stroke't dieselbe Path mit Sprite-Ink (2,4 px). Darunter pro Theme eine **gewichtete Flat-Platten-Palette** `GROUND_PLATES` (9 Themes, aus den `terrain3`-Platten per Median-Cut abgeleitet + Akzent-Slot: Rost/Warmweiß/Moos); hellste Farben am häufigsten, Dunkeltöne als Schattenplatten. Die gemalte Platte flüstert nur noch mit **α .32** – Textur ohne Collage.
- **Blasser Tint raus:** `GROUND_TINTS`-Waschschleier (5 Pastellfarben) komplett entfernt.
- **Oliv-Cast halbiert:** `.14 → .08`; Vignette bleibt (Rahmen-Tiefe).
- **Boden-Detailflecken in Tusche:** die großen Theme-Wasch-Ellipsen tragen jetzt eine Haarlinien-Kontur in Sprite-Ink (α .16–.24) – flache gemalte Bodenplatten statt nebeliger Schleier.

Nur Darstellung, kein Sim-State, kein Wire-Format, statisch im Terrain-Cache (Reduced-Motion/Wetter unberührt). Story-Maps behalten ihre eigene Story-Kunst (`drawStoryTerrain`); die Boden-Platten selbst blieben bilddatei-unverändert – der Unterschied entsteht komplett im Paint-Pfad.

**Prüfungen:** Suite **1357 pass / 1358, 0 fail** (alle visuellen Tests grün: field-visuals, battle-art, road-design, zone-interior, path-flags); `schnelltor` ohne Fehler. Sichtboard mit echter Weggeometrie, Straße, Fahne, Soldat, Panzer und Hütte: `preview-sprites/review-toon-ground.png` – drei Vorstufen (Foto-Mosaik-Stroke, Posterize-Bake) wurden verworfen, nur die flache Plattenvariante liest sich wie die Einheiten.

**Git / PR / Release:** Commit `224df68` auf dem genannten Branch (Paint-Pfad, Paletten, Test-Suite grün), Push, PR `#454`; zweiter Commit: Doku (dieser Eintrag, Archiv-Schiebung `IPL-0113`, AUSBAU-Zeile 18, Feldnotizen `aim11` mit `pr: 454`) und Cache-Welle `20261125-aim11` (`bump ... --from 20261124-aim10 --apply`). Nach grünem CI gemergt: `gh pr merge 454 --merge` → Merge-Commit `a4a0250`, alle 11 IronPath-Checks pass (der externe `Vercel – pipboy3003`-Check failte unabhängig von diesem PR); Nachtrags-PR `#457` → `0b4e75a`; Pages `built`, Nachtragskommentar `#issuecomment-7157433650`.

## IPL-0134 – Power-Governor: Frame-, DPR- und Effekt-Regelung gegen Hitze und Akku (Welle `20261125-aim12`, PR `#463`)

**Problem (Betreiber-Meldung):** „Gerät wird schon ganz schön heiß beim spielen. Bekommen wir das irgendwie reguliert?" – Bestandsaufnahme: der Toon-Boden wird einmal in den Terrain-Cache gemalt, die Dauerlast sitzt in der Render-Schleife, die bisher bei **jedem** rAF-Frame (60–120 Hz) das ganze Feld in voller Pixeldichte gemalt hat (Backing-Store bis DPR 3).

**Lösung – ein Governor, der nur die Darstellung drosselt (`core/power-governor.mjs` + vier Integrationsstellen in `game.js`):**
- **Drei Stufen:** `full` = unverändert; `eco` = Paint-Lücke ≥30 ms (~30 fps), DPR max 2; `max` = ≥40 ms (~20 fps), DPR max 1,5, Wetter-/Tracer-Effekte aus. Die **Simulation läuft bei jedem rAF weiter** (`update(dt)` vor dem Paint-Gate, Paint im Slot via `lastDrawAt`).
- **Frame-Signal:** EMA der rohen rAF-Lücke – >26 ms über 4 s → Stufe runter (5 s Mindestabstand), <18 ms über 20 s → Stufe hoch; ein einzelner Tab-Resume-Sprung zählt nicht. Die rohe Lücke (nicht die Paint-Dauer) kann durch das eigene Frameskippen nicht gefaked werden.
- **Akku-Signal** (`navigator.getBattery`, feature-detected): ohne Netz ≤30 % → mindestens `eco`, ≤15 % → `max`; am Netz frei. Fehlt die API, gilt nur das Frame-Signal.
- **Vertrag:** Spielereinstellungen (Grafik-Schalter, Wetter, Tracer) werden nie aufgeweicht, nur per UND gedrosselt (eigene + Gegner-Spur); jede Stufe kehrt von selbst zurück. Kein Sim-State, kein Wire-Format, Reduced-Motion unberührt; Wechsel per `console.debug('IronPath: power policy -> …')`.

**Prüfungen:** neu `tests/power-governor.test.mjs` (7 Cases: Policy-Tabelle, Slow-Hold → eco → max, Einzel-Spike, Erholung, Akku-Floor + Freigabe, defekter Probe); die 13 Game-UI-Test-Harnesses listen den neuen Import; `endless-retreat-viewport` prüft Paints mit 50-ms-Slots (die 50-ms-Wellen-Steps sind für den Governor ein kämpfendes Gerät – genau die Regelung, die bestätigt wird). Suite **1364 pass / 1365, 0 fail**; `schnelltor` ohne Fehler.

**Git / PR / Release:** Commits auf dem genannten Branch (Modul, Tests, game.js-Integration, Harness-Anpassungen), Push, PR `#463`; zweiter Commit: Doku (dieser Eintrag, Archiv-Schiebung `IPL-0114`, AUSBAU-Zeile 19, Feldnotizen `aim12` mit `pr: 463`) und Cache-Welle `20261125-aim12` (`bump ... --from 20261125-aim11 --apply`). Nach grünem CI gemergt: `gh pr merge 463 --merge` → Merge-Commit `e02dddc`, alle 11 IronPath-Checks pass (der externe `Vercel – pipboy3003`-Check failte unabhängig von diesem PR); Pages `built`, Nachtragskommentar `#issuecomment-7160341519`.

## IPL-0135 – Command Center kompakt: Field-Buttons in die Settings, Raster zentriert (Welle `20261125-aim13`, PR `#469`)

**Problem (Betreiber-Screenshot):** Auf dem Computer wirkte die Aufteilung auseinandergezogen – vier Utility-Buttons schwebten in leerer Fläche, die Spalten liefen über die volle Bildschirmbreite auseinander, „Choose an operation" hängt unten in seiner Spalte.

**Änderungen:**
- **Utilities halbiert:** `FIELD NOTES` und `FIELD TUTORIAL` sitzen jetzt als Card „FIELD & HELP" im Settings-General-Panel (gleiche IDs → Handler, Tour-Inspects und Feature-Gates laufen weiter); FIELD TUTORIAL schließt die Settings vor dem Coach-Start. Im Hauptmenü bleiben nur **SETTINGS** und **SIGN OUT**. Der Confirm-Flow „PLAY THE FIRST RUN AGAIN" (`settingsTutorialReset`) bleibt in OPERATION & TRAINING.
- **Desktop-Raster:** `#commandCenter` bekommt ab 860 px `max-width: 1240px; margin-inline: auto`; der nav-head steht `align-self: start` statt `end` (rechte Spalte beginnt direkt unter dem Hero).
- **DE-Strings** für den neuen Card in `i18n/localization-settings-de.mjs` (`FIELD & HELP`, `Field Notes`, `Field Tutorial`).

**Verträge:** `menu-redesign` (Utilities = `[menuSettings, menuLogout]`, beide Feld-IDs im General-Panel), `patch-notes` (Position in `settingsPanelGeneral`), `settings` (IDS + beide Buttons), Browser-Smoke `command-center.cjs` (2 Utilities; FIELD NOTES/FIELD TUTORIAL sichtbar im General; die Restart-Flows öffnen erst die Settings; der Dossier-Flow klickt `#menuTutorial` von dort). Unverändert grün: `command-center`, `tutorial-dossier`, `first-run-layout`, `field-signout`, Tour-Inspects.

**Prüfungen:** Suite **1364 pass / 1365, 0 fail**; `schnelltor` ohne Fehler; Smoke-Fix nach zwei CI-Läufen grün (die Utility-Count- und Sichtbarkeits-Verträge mussten der beauftragten Bewegung folgen).

**Git / PR / Release:** Commits auf dem genannten Branch (index.html, menu-redesign.css, command-center.mjs, localization-settings-de, Tests, Browser-Smoke), Push, PR `#469`; zweiter Commit: Doku (dieser Eintrag, Archiv-Schiebung `IPL-0115`, AUSBAU-Zeile 20, Feldnotizen `aim13` mit `pr: 469`) und Cache-Welle `20261125-aim13` (`bump ... --from 20261125-aim12 --apply`). CI, Merge und Pages werden als Ereignis nachgetragen.

## IPL-0136 – Character Hub: Paper-Doll mit drei Slot-Karten im Dossier (Welle `20261125-aim14`, PR `#479`)

**Auftrag (Betreiber-Entscheidungen per Rückfrage):** Dossier ausbauen (nicht neuer Screen) · Darstellung „Figur + Slot-Karten drumherum" · Reihenfolge **Hub → Fund → Optik** · Fund-System als Wellen-Belohnung mit Item-Chance (kommt in Welle B).

**Änderungen:**
- **Panel01 „Current equipment (ONE SLOT)" → „FIELD LOADOUT (3 SLOTS)":** das Porträt steht als Figur in der Mitte der Paper-Doll, GEAR links, WEAPON rechts, GADGET unten – jede Slot-Karte nennt das getragene Stück und seinen Effekt (Workshop-Catalog/Preistrophy/Legacy-ITEMS). Identitäts-Rail behält Name/Rang/XP/Skill, nur das Porträt wandert in die Doll.
- **Inline-Picker:** Klick/Enter auf eine Karte öffnet die owned-Liste des Slots mit EQUIP/UNEQUIP; jede Änderung läuft über den bestehenden Workshop-Service (`workshopService.command({type:'equip'})` → `onProfile`), Statuszeile wie im Armory (Saving…/Saved/locked). Ohne vorbereitetes Workshop zeigt der Picker den Armory-Hinweis.
- **Legacy-Note:** das alte One-Slot-Stück wird benannt („still counts in your combat profile"); Collection-Panel03 unverändert.
- **`slotOf`** exportiert aus `workshop/workshop-model.mjs`; neue DE-Strings für alle Oberflächenliterale (translation-coverage grün).

**Verträge:** `soldier-screen.test` neu (5 Tests inkl. Equip-Flow mit Fake-Service und Wire-String-Fixture `encodeWorkshop`); Browser-Smoke `command-center.cjs` liest `#soldierSlotWeaponName`/`#soldierSlotGearName` statt `#soldierEquipped`; ID-Liste im Markup-Test um Doll-/Slot-/Picker-IDs aktualisiert; CSS-Test pinnt den Doll-Stack im Phone-Layout.

**Prüfungen:** Suite **1365 pass / 1366, 0 fail**; `schnelltor` ohne Fehler; alle 11 IronPath-Checks grün (der externe `Vercel – pipboy3003`-Check failt unabhängig).

**Git / PR / Release:** Commits auf dem genannten Branch (index.html, soldier-screen.css, soldier-screen.mjs, account.js, workshop-model, localization-de, Tests, Smoke), Push, PR `#479`; zweiter Commit: Doku (dieser Eintrag, Archiv-Schiebung `IPL-0116`, AUSBAU-Zeile 21, Feldnotizen `aim14` mit `pr: 479`) und Cache-Welle `20261125-aim14` (`bump ... --from 20261125-aim13 --apply`). CI, Merge und Pages werden als Ereignis nachgetragen.

## IPL-0137 – Alles gleichzeitig: equipped wird die Taken-Liste, kein Slot-Wettbewerb mehr (Welle `20261125-aim15`, PR `#483`)

**Auftrag (Betreiber-Rückfrage `slot-system` = „alles gleichzeitig", verbindlich):** Jedes angelegte Stück zählt gleichzeitig; nichts assert etwas (Weste + Schuhe + Radio + Waffe parallel), Boni stapeln. Toggle (an/aus) bleibt; kein Slot-Ersatz mehr. Auslöser: Betreiber meldete „Veste legt Schuhe ab" – Analyse zeigte Slot-Konkurrenz (legacySlots teilen `gear`), keinen Defekt.

**Änderungen:**
- **`workshop-model` v2:** `equipped` ist die Taken-Liste (Array). `migrateWorkshop` zieht beim Erst-Read alles, was das Konto besitzt; `craftWorkshop` nimmt Frisch-Crafts sofort; `toggleEquipped` ersetzt den Slot-Equip (Slot-Argument wird ignoriert, alte Aufrufer harmlos); `unlockPrestige` ergänzt owned+equipped.
- **`workshop-wire` v2:** encodet `[2,components,owned,taken,mods]`, liest das alte Drei-Slot-v1 weiter und migriert es zu „alles anziehen"; Profil-Reducer behalten ihre Signaturen; `meltWorkshop`/`meltPrestige`/`completeStoryMission` laufen auf der Liste; Match-Loadout-Encoder/Decoder bei `protocol` 2.
- **Effects/Coop:** `captureWorkshopLoadout`/`workshopEffects` akzeptieren beliebige, eindeutige Item-Mengen `{id,mod}` (kein Slot-Feld mehr); `workshop-multiplayer` `protocol=2`, Lock/Verify wie gehabt.
- **UI:** Dossier-Picker und Armory-Werkstatt sind TAKE/TAKEN/TAKE-OFF-Toggles (Command `{type:'equip',item}`); die Figurenkarten zeigen jedes getragene Stück ihrer Kategorie (`NOTHING TAKEN` ohne); Armory-Sektion „Taken right now" statt Slot-Karten; neue DE-Strings.
- **Profil-Stats:** `core/soldier-profile.mjs` und die HERO-DAMAGE-Zeilen in `account.js` lesen die Taken-Liste über dieselben `workshopEffects` wie der Match (Fallback: alter Ein-Slot-Index), die Collection-Flags folgen der Liste.
- **Cache-Welle** `20261125-aim15` (`patch.mjs bump ... --from 20261125-aim14 --apply`,79 Dateien); patch-notes-Welle `aim15` (`pr: 483`).

**Verträge:** `workshop-{model,wire,effects,multiplayer,solo,view,account,transactions}` und `prestige-campaign`, `relics`, `balance-suite`, `soldier-*`, `solo-deployment`, `progression-service` auf v2 umgeschrieben; Emulator-Regeltests `workshop-storage`/`workshop-draft` folgen der Taken-Liste (auto-take + Toggle); Smoke `command-center.cjs` pinnt `NOTHING TAKEN` und den TAKEN-Toggle der Werkstatt.

**Prüfungen:** Suite **1365 pass / 1366, 0 fail**; `schnelltor` „Kein Fehler, 2 Hinweis(e)" ohne Zugangsdaten-Muster; Stress grün; alle 11 IronPath-Checks grün (der externe `Vercel – pipboy3003`-Check failt unabhängig).

**Git / PR / Release:** Branch `arena/4f288910-0815games-github-io` ab `cf1d0ca`; Commits `cd8a8c9` (Kern+Tests), `f544854` (patch-notes pr:483), `eaf8d5c`/`fefbdbc` (Emulator-Regeltests); Push, PR `#483`. Während der CI-Phase war GitHub-API-instabil (502/500 auf Mutationen, tote Push-Events); Close/Reopen brachte PR-Head und Checks auf den finalen Commit. CI: 11/11 grün, Merge `3c33b982` (2026-11-25 16:30:54Z). Pages und Betreiber-Kommentar werden als Ereignis nachgetragen.

**Offen / nächster Schritt:** Pages-Lauf + Kommentar nachtragen; dann Welle B (Fund-System „FOUND"), danach Welle C (Armory-Optik).

## IPL-0138 – Fund-System „FOUND" im Bericht: jede Welle würfelt, der Bericht bietet Anziehen oder Lager (Welle `20261121-fund1`, PR `#487`)

- **Was:** Aus dem `ask_user` zwei verbindliche Antworten. (a) **Jede Welle**: ab Welle 1 würfeln alle abgeschlossenen Wellen mit **15 %** auf ein zufällig noch nicht besessenes der zehn Legacy-Teile – die Anker-Wellen 2/4/…/20 sind abgeschafft, und die Welle bleibt die einzige Item-Quelle (kein Kistensystem, keine Doppelquelle). (b) **Wahl im Bericht**: FOUND zeigt die Funde mit [TAKE] (anlegen über den Workshop-Service) und [STORE] (Einlagern-Vermerk) – nichts zieht sich still selbst an; getragen bleibt die Toggle-Liste aus IPL-0137.
- **Mechanik:** `rewardWave(value, wave, rng)` würfelt gegen den Pool der fehlenden Bits (`FIND_CHANCE = 0.15`; Chance und Auswahl laufen über `rng`, damit Tests deterministisch bleiben). Die Doppel-Fund-Regel (+10 Extra) ist entfallen, `+10` Schrott pro Welle bleibt. `rewardDelta` liefert neben `items` (Namen) jetzt `foundIds` (`legacy-N`) für die Buttons; Solo- und Coop-Credit reichen `rng` durch. Erwartete Wellen bis alle zehn: H10 / 0,15 ≈ 20 – derselbe Horizont wie der alte Ankerplan.
- **Prüfung:** Suite **1368 pass / 1369, 0 fail** – neu `fund-system.test.mjs` (kein Ankerplan, keine Duplikate, der Fund zieht nie allein an, der Delta nennt die Fund-ID), Anker-Tests auf den neuen Würfel umgestellt, UI-Harness-Listen kennen `armory`/`workshop-wire`, DOM-Stubs guarden die Fund-Zeilen; `schnelltor` „Kein Fehler, 2 Hinweis(e)".
- **Git / PR / Release:** Branch `arena/3a67c99d-0815games-github-io` ab `ebb73c33`; Commits `2cb832d` (Fund + Report-Wahl), `b93f731` (Amend), `a223fb9` (Cache-Welle `20261121-fund1`, 88 Dateien, Doku), `2b3f15ab` (einheitlicher `armory`-Token), Test-Fixes `30df04f`…`3d26d416` (Emulator-Pins folgen dem Fund: Doppel-Bonus raus, Cold-Roll-Rng, Log-Capture für die Workshop-Steps); Push, PR `#487`, CI grün (externes Vercel-Rate-Limit ohne Einfluss), Merge `5f1d5ab`. Pages und Betreiber-Kommentar werden als Ereignis nachgetragen.
- **Offen / nächster Schritt:** Pages-Lauf + Kommentar nachtragen; dann Welle C (Armory-Optik), danach Skills-Optik.

## IPL-0139 – Dossier: RPG-Plätze für die Waffen + gemaltes Item-Artwork (Welle `20261121-dossier1`, PR `#491`)

- **Was:** Aus dem `ask_user` zur Betreiber-Sichtung auf #487 („das sieht Scheiße aus… richtige Plätze… gerne Bilder… ARTE"). Nur das Dossier, nicht die Werkstatt: Die Figurenkarten sind jetzt ein klassisches RPG-Ladeout-Board um die Figur – Waffe in der Hand, Weste auf der Brust, Schuhe an den Füßen, Rest-Ausrüstung an der Hüfte, Gadgets am Gurt. Jeder Platz zeigt das Artwork des getragenen Stücks, die Picker und die Sammlungsliste ebenfalls.
- **Artwork:** Alle 26 Stücke haben gemaltes Item-Artwork im Armory-Stil (painterly, Olive/Sand, gewebter Grund wie `armory-kit.jpg`): zehn Legacy-Fundstücke (Scope, Vest, Boots, Binoculars, Field Radio, Satchel, Pouch, Manual, Badge, Tank Kit), vier Craft-Stücke (Marksman Rifle, Mechanic Kit, Tactical Radio, Field Boots) und zwölf Prestige-Stücke — in drei Batches über `#491`, `#493` und den Abschluss-PR nachgeliefert (Bildkontingent pro Turn).
- **Mechanik unangetastet:** `slotOf` bleibt die drei Slots weapon/gear/gadget, Toggle-Ausrüstung (IPL-0137) und Fund (IPL-0138) unverändert – die Platz-Aufteilung ist reine Darstellung (`placeOf`: boots=`legacy-3`/`boots`, vest=`legacy-2`/`prestige-convoy-plate`, der Rest gear). Neue Platz-IDs `soldierSlotVest`/`soldierSlotBoots` neben den bestehenden; i18n `VEST`/`BOOTS`/`5 PLACES`; Cache-Welle `20261121-dossier1` auf Screen, CSS, Workshop-De und Patch-Notes.
- **Prüfung:** Suite 1368 pass / 1 skipped (Shallow-Checkout-Skip, lokal ohne vollen Git-Checkout), 0 fail; `soldier-screen.test.mjs` pinnt die fünf Plätze und den Boots-Platz; Browser-Pins (`soldierSlot*Name`, Sammlungsliste) unverändert grün; `schnelltor` „Kein Fehler".
- **Git / PR / Release:** Branch `arena/d9f74ff0-0815games-github-io` ab `3fb0923`; Commits `f16c0eb` (Plätze + Artwork, 109 Dateien mit den zehn Legacy-Bildern), `e2d0ea2` (PR-Nummer), Merge-Basis `cdb84850` nach Parallel-Merge #489 (der erste CI-Lauf scheiterte am verschobenen `origin/main`-Basisvergleich), Push, PR `#491`, CI grün, Merge `2c3115c2`. Nachlauf `#493` (Craft + sechs Prestige, Merge `07dc2ea4`) und Abschluss-PR (letzte sechs Prestige) komplettieren die 26 Bilder.
- **Offen / nächster Schritt:** Craft- und Prestige-Artwork nachliefern; danach die Skills-Optik.

## IPL-0140 – Inventar-Look: EQUIPMENT-Plätze, INVENTORY-Raster, ITEM DETAILS in Dossier und Werkstatt (Welle `20261121-inventory1`, PR `#499`)

- **Was:** Aus dem `ask_user` drei verbindliche Antworten zum Referenz-Board (Desktop + Mobile): **Scope = Dossier + Werkstatt**, **voll interaktiv** (Kategorie-Tabs filtern echt, Suche filtert nach Namen, Zellenklick öffnet ITEM DETAILS mit großem Bild, Typ, Effekt und ANZIEHEN/ANGEZOGEN-Toggle über den bestehenden Workshop-Service), **alle 26 Stücke als Fortschrittsraster** (besessen gefüllt, fehlend gestrichelt mit Herkunfts-Hinweis: Welle/Werkstatt/Mission).
- **Dossier:** Die fünf Plätze werden zu runden Messing-Slots mit Nummern-Badges (1–5) um die Figur; Panel 03 wird zum INVENTORY mit Tab-Leiste (ALLE/WAFFE/AUSRÜSTUNG/GERÄT), Suchfeld, Zellenraster und ITEM-DETAILS-Panel darunter. Dialogbreite `min(1180px,95vw)`, Desktop zweispaltig (Last-Loadout+Profil links, Inventar rechts), Phone weiter gestapelt. Namens-Captions unter den Plätzen bleiben, Effekt zieht mit in die Details.
- **Werkstatt:** Gleiche Panel-Sprache – geschraubte Panels, DIN-Header, Messingrahmen, gemaltes Artwork auf Karten (gemeinsames `ui/item-art.mjs`), grüne EQUIP-Buttons; alle gepinnten Texte/Buttons (PREPARE/CRAFT/TAKE/MODIFY/INSTALLED/RETRY) bleiben.
- **Mechanik unangetastet:** `slotOf`, Toggle (0137), Fund (0138), Craft-Bestätigungen, alter Ein-Slot-Armory-Pfad – nur Darstellung.
- **Prüfung:** Suite **1370 pass / 0 fail / 1 skip** (Shallow-Checkout-Skip lokal; zwei Fails nur am `pr:0`-Platzhalter bis zur PR-Nummer) – neu: Filter-/Details-Tests im `soldier-screen.test.mjs` (Tabs, Suche, Herkunfts-Hinweise, Toggle über den Service), Browser-Pins zeigen26 Zellen + `.is-owned` + Details; `workshop-view.test.mjs` unverändert grün; `schnelltor` ohne Fehler (gleicher Platzhalter).
- **Git / PR / Release:** Branch `arena/2f95b5e0-0815games-github-io` ab `4871272d`; Commits `9d89a5e` (102 Dateien: Ringe, Raster, Details, Werkstatt-Restyle, `item-art.mjs`), `bdbcc20` (PR-Nummer), `f82457d` (Wallet-Case-Fix nach dem roten `interface-browser-smoke`: `text-transform:uppercase` machte `50 scrap` zu `50 SCRAP`), Push, PR `#499`, CI grün, Merge `f179f195`.
- **Offen / nächster Schritt:** Skills-Optik.

## IPL-0141 – Skills-Optik: das Fortschrittsfenster im Brett-Look von Dossier und Werkstatt (Welle `20261121-skills1`, PR `#506`)

- **Was:** Letzte Stufe der Optik-Leiter nach dem `go` des Betreibers: `skill-menu.css` wird vollständig in die Referenz-Sprache gebracht — Dialograhmen wie die Feldakte, Hero-Leiste, geschraubte Messing-Platte für die Punktanzeige, eckige Messing-Tabs (ASSAULT…ALL), geschraubte Panels für Inspector und Build-Zusammenfassung, grüner Feldknopf für die Klassen-/Freischalt-Aktion, DIN-Header in den Gruppenüberschriften, dunklere Plattflächen für alle Skill-Karten. Reines CSS: kein DOM-Eingriff, keine Mechanik (Entwurf/Reset/Save, Draft-Status), keine neuen Strings.
- **Zustände bleiben lesbar:** `is-unlocked`/`is-active`/`is-selected`/Capstone behalten Farbe UND Textlabel; Legend unverändert. Bewusst kein `text-transform` auf `.skill-card-name`, `#skillDetailText` und `#skillStatus` — diese Texte pinnen Browser-Tests per `innerText` (Lesson aus IPL-0140 „50 SCRAP").
- **Prüfung:** Suite 1372+2 pr-Platzhalter/1 (Skill-Gruppe 20/0 inkl. neuem Style-Pin), Schnelltor nur pr-Platzhalter; neuer Pin `skill-menu-style.test.mjs` (Platte/Schrauben/Brass/Field-Button + kein `text-transform` auf `.skill-card-name`/`#skillDetailText`/`#skillStatus` + Mobile-Scroll-Architektur).
- **Git / PR / Release:** Branch `arena/dfa2a3b8-0815games-github-io` ab `418933be`; Push, **PR `#506`**, Suite 1372+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün, **Merge `61565fbd` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Optik-Leiter vollständig (Command Center · Dossier · Werkstatt · Skills).

## IPL-0142 – PWA-Manifest: Home-Screen-Icon öffnet das Spiel statt `assets/index.html` (Welle `20261121-pwa1`, PR `#514`)

- **Was:** Der Bericht des Betreibers — beim Speichern von IronPath als Web-App am Home-Bildschirm entsteht immer `https://0815games.github.io/IronPath/assets/index.html`, obwohl nur `/IronPath/` aufgerufen wird. Ursache: `assets/manifest.webmanifest` hatte `"start_url": "./index.html"` (und kein `scope`); relative URLs im Manifest werden gegen die Manifest-URL aufgelöst, also `…/IronPath/assets/index.html`. iOS (16.4+) speichert genau diese aufgelöste start_url am Icon. **Fix:** `start_url` und `scope` = `/IronPath/` — dieselben Werte, die `release-tools/stage-version.mjs` für gestagte Builds schon schreibt (die Quelle, die GitHub Pages direkt ausliefert, war nie repariert).
- **Cache:** Alle vier Asset-Links (favicon.svg/ico, apple-touch-icon, manifest) auf `?v=20261121-pwa1` — iOS cached Manifests hart; ohne Stempel bleibt das alte Manifest im Cache. `loading-scene.test.mjs` trägt denselben Wellen-Token.
- **Prüfung:** Neuer Pin `pwa-manifest.test.mjs` (löst start_url/scope wie ein Browser gegen die Manifest-URL auf und fällt bei jedem Rücksprung unter `/IronPath/assets/`; vier Asset-Links teilen einen Token); Pin-Gruppe 17/0, Suite 1374+2 pr-Platzhalter/1, Schnelltor nur pr-Platzhalter.
- **Git / PR / Release:** Branch `arena/32003763-0815games-github-io` ab `998e234`; Push, **PR `#514`**, Suite 1374+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün, **Merge `9d5527ec` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Nach dem Deploy das alte Home-Screen-Icon einmal entfernen und neu hinzufügen — iOS hält die am Icon gespeicherte URL fest.

## IPL-0143 – Skills-Hierarchie: nummerierte Kapitel, Pfad-A/B-Spaltenköpfe, Fortschritts-Chips (Welle `20261121-skills2`, PR `#518`)

- **Was:** Rückmeldung des Betreibers nach IPL-0141 — „Skills sieht immer noch sehr unübersichtlich aus, vorallem die Unterkategorien in den Hauptkategorien." Struktur-Redesign des Klassenbaums (Phase 2) in `ui/development-ui.mjs` + `skill-menu.css`, **Mechanik unangetastet** (Entwurf/Save/Reset, `parseBuild`, Tabs/Filter, Zustands-Semantik + Legend, Daten-Attribute `data-path`/`data-rank`/`data-phase`/`data-lane`/`data-tier` bleiben):
  1. **Jede Unterkategorie wird ein nummeriertes Kapitel** im eigenen vertieften Panel (Pfad-Kante am Panel): 01 Training · 02 Spezialistenpfade · 03 Meisterschaft · 04 Klassenkombos — Messing-Nummernplakette, Zweck-Zeile linksbündig unter dem DIN-Titel, Fortschritts-Chip (`2/3`, nur Zahlen, keine neuen Strings).
  2. **Spezialisten-Pfade bekommen echte Spaltenköpfe** `PFAD A` / `PFAD B` (+ Spezialisten-Name) über den jeweiligen Spalten — Doktrinen hängen sichtbar unter ihrem Pfad statt zwischen den Pfaden zu schweben (Karten bleiben direkte Grid-Kinder, Connectoren/`data-lane`-Pins der Tests unverändert).
  3. Klassenwähler (Phase 1) nutzt dieselbe Titel-Box ohne Nummer/Chip.
- **i18n:** keine neuen Strings (Pfad A/B, Kapiteltitel, Untertitel existieren in `localization-skills-de.mjs`; `'ACTIVE ABILITY'` liegt in `localization-de.mjs`, `'MASTERY / CAPSTONE'` in `localization-advanced-skills-de.mjs`).
- **Prüfung:** `development-ui.test.mjs` um Kapitel-/Lane-Struktur ergänzt (17-Buttons-Pin bestätigt weiter) · `skill-menu-style.test.mjs` pinnt Plakette/Panel/Lane-Kopf · Pin-Gruppe 7/0, Suite 1375+2 pr-Platzhalter/1, Schnelltor nur pr-Platzhalter.
- **Git / PR / Release:** Branch `arena/c694b6c4-0815games-github-io` ab `bbc9f7e5`; Push, **PR `#518`**, Suite 1375+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün, **Merge `1b18fb2f` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Sichtung durch den Betreiber; bei Bedarf Folge-Feinlesen (z. B. Klappbarkeit).

## IPL-0144 – Skills pro Klasse: klasseneigenes Chrome + Auswahlreihe verschwindet nach der Wahl (Welle `20261121-skills3`, PR `#525`)

- **Was:** Rückmeldung des Betreibers nach IPL-0143 („Optisch sieht das schon mal ganz geil aus"): (1) nach der Klassenwahl soll das Skill-Fenster **pro Klasse optisch eigen** sein, (2) die **Auswahlreihe oben** (Klassen-Tabs) soll **komplett verschwinden**, sobald eine Klasse feststeht — „lässt das ganze sauberer wirken".
  1. **`is-class-themed`-Modus** (nur Phase 2, gesetzt von `renderSkillTree` über `container.closest('#skillDialog')`): Akzent-Band am Header (`inset 0 4px 0` in der Klassenfarbe), Kopfverlauf mit `color-mix`-Tönung, Kicker in Klassenfarbe, Rahmen des Fensters und Haarlinie der Aktionsleiste getönt — dazu der schon vorhandene Klassen-Hero, pfadfarbene Kapitel-Panels, Spaltenköpfe und Kartenkanten. **Phase 1 (vor der Wahl) bleibt pixel-identisch** (`--skill-accent`-Default `#d8c596`, themed-Regeln greifen nur unter `.is-class-themed`).
  2. **`renderSkills` setzt `hidden` auf `.skills-tabs`**, sobald `classId` gesetzt ist (neben der bestehenden Button-Logik); CSS-Sicherung `#skillDialog .skills-tabs[hidden]{display:none}` (display:flex schlägt sonst die UA-Regel). Nach Reset/Abwahl erscheint die Reihe wieder.
- **Mechanik unangetastet:** Draft/Save/Reset, `parseBuild`, Filter (`#skillFilter` bleibt), aria-Pressed-Logik der Buttons bleibt (Browser-Pins `[data-skill-path]` getAttribute/isHidden laufen weiter — versteckter Vorfahre erfüllt `isHidden`), Zustände + Legend, Mobile-Scroll-Fixes.
- **i18n:** keine neuen Strings.
- **Prüfung:** `skill-menu-style.test.mjs` pinnt Default-Akzent, Header-Band/-Tönung, Rahmen-Mix, Aktions-Haarlinie, Kicker, themed-only-Opt-in und `[hidden]`-Guard; Pin-Gruppe 8/0, Suite 1376+2 pr-Platzhalter/1, Schnelltor nur pr-Platzhalter.
- **Git / PR / Release:** Branch `arena/02764ced-0815games-github-io` ab `d3ab5029`; Push, **PR `#525`**, Suite 1376+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün (ein Flake in `party-offline-modes` des ersten Laufes, Gegenlauf grün), **Merge `9b8c7041` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Sichtung; auf Wunsch Intensität der Klassentönung nachjustieren.

## IPL-0145 – Skills Desktop-Lesbarkeit: Wörter brechen statt abschneiden, Sidebar stapelt unter 1100px (Welle `20261121-skills4`, PR `#529`)

- **Was:** Rückmeldung des Betreibers (Screenshot-Batch zeigte kein Skills-Fenster): „auf der Desktop anwendung sind schriften abgeschnitten und nach rechts und links kann man nicht alles lesen wenn die fähigkeiten von links nach rechts ausgebaut werden". Zwei Ursachen in `skill-menu.css`:
  1. **Lange deutsche Komposita laufen über die Spalte** — `overflow-wrap:break-word` jetzt auf `.skill-card-name`, `.skill-card-description`, `.skill-card-requirement`, `.skill-card-tag`/`.skill-card-state`, `.skill-group-heading p`, `.skill-chapter-title` und `.skill-lane-head span` (Spaltenkopf bricht statt Ellipsis-Schnitt). Nicht betroffen: `#skillDetailText`/`#skillStatus`/`.skill-card-name` bleiben ohne `text-transform` (innerText-Pins).
  2. **Die 285px-Sidebar drückt unter 1100px die Trunk-/Komboreihen in unlesbare Spalten** — neuer `@media(max-width:1100px)`-Block (bewusst VOR dem ≤700-Block platziert): `.skills-workspace` wird Flex-Spalte, `.skills-sidebar` statisch/vollbreit — dieselbe gebilligte Mobil-Anordnung; ≤700px gewinnt weiterhin mit identischen Werten.
- **Mechanik unangetastet:** nur Layout/CSS; Draft/Save/Reset, Badges, Zustände, aria-Pins, Mobile-Scroll-Fixes unverändert.
- **Zweite Meldung (offen):** „wieso steht überall 'Freigeschaltet' in grau wenn ich die Fähigkeit nicht habe?" — Badge+Button laut Betreiber betroffen; Übersetzungen geprüft (UNLOCKED→FREIGESCHALTET, AVAILABLE→VERFÜGBAR, LOCKED→GESPERRT, Merge-Reihenfolge sauber), Auto-Spend/Regex/Migration geprüft, **frisch gewählter Render zeigt korrekt GESPERRT/VERFÜGBAR** — Nachweis-Screenshot steht aus, eigenes Ticket/Wellen-Nachtrag.
- **Prüfung:** `skill-menu-style.test.mjs` pinnt Umbruch-Regeln (alle selektierten Selektoren), Lane-Head-Umbruch und Stack-Block vor Phone-Block; Pin-Gruppe 9/0, Suite 1377+2 pr-Platzhalter/1, Schnelltor nur pr-Platzhalter.
- **Git / PR / Release:** Branch `arena/a1f52e38-0815games-github-io` ab `f9ca23e6`; Push, **PR `#529`**, Suite 1377+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün, **Merge `4c594e3a` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Betreiber-Screenshot zur „Freigeschaltet"-Frage abwarten.

## IPL-0146 – Skills Badge-Farbe: „Freigeschaltet" in klarem Feldgrün statt Oliv-Grau (Welle `20261121-skills5`, PR `#531`)

- **Was:** Screenshot des Betreibers (Logistik Rang 3/3, Stufe 11, 0 Punkte): „wieso steht überall 'Freigeschaltet' in grau wenn ich die Fähigkeit nicht habe?" Analyse:
  - **Daten korrekt, kein Auto-Grant:** Stufe 11 = `min(17, 10)` = 10 Punkte gesamt; 0 übrig + Rang 3 → **7 Knoten gesetzt**. Schreib-Pfade geprüft: nur die drei Inspector-Buttons (`account.js` UPGRADE/UNLOCK/UNLOCK&SELECT) und der Klassenwahl-Click (`v2;…;1;0;…`) ändern Rang/Bits; Migration schreibt ausschließlich `v2;none`; V2-Regex streng; Tutorial gibt den ersten Punkt bewusst selbst aus (`first-run-ending.mjs`).
  - **Der echte Fehler war die Farbe:** `UNLOCKED`-Badge nutzte `#456b49`/`#e8f7df` — gedämpftes Oliv-Grau, das wie „deaktiviert/nicht meins" las. **Fix:** Badge `background:#3f7a33;color:#f4ffec` (klar grün, Kontrast ≈4,9:1). Grau bleibt den echten Nicht-Besitz-Zuständen: `GESPERRT` (`#35443b/#c2cdc1`) und `VERFÜGBAR` (Basis `#2a3a32/#d5e3d6`); `✓ AUSGERÜSTET` teal bleibt.
- **Mechanik unangetastet:** Texte (`FREIGESCHALTET`), Draft/Save/Reset, Punktelogik, Pins.
- **Desktop-Schnitt (Rückmeldung1):** Fix via IPL-0145 (`20261121-skills4`) live — Wortumbruch + Sidebar-Stapelung ≤1100px; Betreiber soll hart neu laden (Screenshot zeigt Stand mit Scroll-Fold unter der Aktionsleiste).
- **Prüfung:** Style-Pin (owned=grün, locked=grau, Oliv-Grau weg); Pin-Gruppe 10/0, Suite 1378+2 pr-Platzhalter/1, Schnelltor nur pr-Platzhalter.
- **Git / PR / Release:** Branch `arena/ea2bdfd4-0815games-github-io` ab `cd2f5d06`; Push, **PR `#531`**, Suite 1378+2 pr-Platzhalter, CI (`game-regressions`/`interface-browser-smoke`/`database-rules`/party-finalization) — alle Checks grün, **Merge `c9309f27` auf `main`**. Doku-PR im Anschluss.
- **Offen / nächster Schritt:** Bestätigung nach hartem Neu-Laden, dass die skills4-Desktop-Fixes sichtbar sind.

## IPL-0147 – Hauptmenü: aufgeräumtes Zwei-Spalten-HQ, echte Lücke über den Einstellungen (Welle `20261121-menu1`, PR `#533`)

- **Was:** Rückmeldung des Betreibers („Hauptmenü passt immer noch nicht ! WICHTIG. Alles sauber hinrücken. Viel platz über den 3 Spielmodi, lücke unter waffen freunde bestenliste zu einstellungen buttons hin."):
  1. **Linke Schiene als eigene Spalte:** SOLDAT-Karte, Schnellaktionen (Waffen/Fähigkeiten/Freunde/Bestenliste), SETTINGS/SIGN OUT und die Speicherzeilen stecken jetzt in `.command-home-side` (eigene Flex-Spalte, `grid-row:1/span 12`) — die alte zeilenfeste Platzierung (`utilities=row4`) kippte, sobald Resume/Ergebnis/Feldschule zusätzliche Zeilen belegten.
  2. **Feste Lücke:** `.command-utilities{margin-top:24px}` — der Abstand Waffen/Freunde/Bestenliste → Einstellungen ist deterministic, unabhängig vom Right-Column-Inhalt.
  3. **Platz über den Modi:** Einsatz-Kopf `margin-bottom:12→22px` (+4px Top), `.command-home-layout{margin-top:16→22px}`.
  4. Rechte Spalte (Kopf/Resume/Modi/Ergebnis/Feldschule) räumt automatisch in Spalte2 ein — keine expliziten `grid-row` mehr. Mobil (≤859px) behält den Flex-Stapel (Reihenfolge: Soldat → Aktionen → Einstellungen → Einsatzkopf → Modi).
- **Pins respektiert:** `command-home-layout` bleibt `minmax(0,1fr)` (Test „single column - no side dossier"), Dokumentreihenfolge `card<actions<head<modes` ✓, Utilities-Content `[menuSettings,menuLogout]` ✓ (Test), Resume<Modi<Results ✓, SHOW-TASK-Pille bleibt rechts (kein Overlap) ✓, Handler/IDs unverändert.
- **Prüfung:** neue Struktur-/Abstands-Pins (Side-Reihenfolge, Flex-Spalte,24px-Lücke,22px-Headroom, kein fixes `grid-template-rows`) · Suite **1381 grün /0 rot /1 übersprungen** · Schnelltor 32/32 grün · `check --fast` ohne Fehler (nur pr-Platzhalter).
- **Git / PR / Release:** Branch `arena/e8c58d12-0815games-github-io` ab `716dc9d6`; Commits `c0c1635` (Surgery/CSS/Bump) + Struktur-Rebuild, **PR `#533`**, CI-Lauf `46027978321` grün (alle Browser-Jobs nach; der erste Lauf `46022163078` war durch eine defekte Seitenstruktur rot — Kopf außerhalb der Section, Side-Wrapper spannte über `</section>` — Logs nicht abrufbar, lokal rebuildet), **Merge `487a1b03`**, Pages `46029435252` success.
- **Offen / nächster Schritt:** Betreiber-Backlog danach: Build-Pad-Optik, AFK-Popup/Logout-Meldung, Admin-Integration.

## IPL-0148 – Build-Pads: Geschützstellungs-Platte im Turm-Stil neu ausgestattet (Welle `20261121-padart1`, PR `#538`)

- **Zeit / Quelle:** Sitzungsdatum 2026-11-21 UTC; Betreiber-Auftrag (4-Punkte-Nachricht): „Optik anpassen beim rest - Build Pads".
- **Block / Ziel:** Kein Spiel-Block; reine Darstellung auf der Spielmap. Kein neuer Zustand auf dem Draht; Reduced-Motion- und Wetter-Schalter unberührt; keine Mechanik- oder Handler-Änderung. Sichtung macht der Betreiber („Mach alles Live, ich teste dann").
- **Branch / Basis:** `arena/840f9060-0815games-github-io` ab `f8de8cfb` (`main`, Merge PR `#537`).
- **Änderungen / Dateien:**
  - `IronPath/assets/gunpit-sprite.png`: die Platte unter jedem Turm war das letzte größere Feldbild, das die Turm-Stil-Welle `towerdeco1` (IPL-0130,38 Deko-Sprites) ausgelassen hatte - Türme, Bunker und Dressing waren längst neu, der Build Pad trug noch das V2-Bild. Neu erzeugt in derselben Sprache: dicke Tusche-Konturen, malerische Betonplatten, Erd-/Stein-Plinth mit Sandsäcken, dunkler Schützengraben. Freistellung über `scripts/freistellen-sprites.py` (Weiß→Alpha); das graue Schattenband am Fuß wurde nachgemessen (luma ~137, unter der Schwelle des Shadow-Ring-Passes) und im Ingame-Maßstab (62 px Breite) sub-pixel bewusst belassen, statt mit einem aggressiven Zusatzpass Beton zu fressen. Ersatz unter demselben Dateinamen (1023×666, Seitenverhältnis ~1,54; die Draw-Box `62×38` bleibt unverändert - die Abweichung liegt im Rahmen der bisherigen Dehnung).
  - `IronPath/patch-notes.mjs`: Eintrag `padart1` an die Spitze von `RELEASED_PATCHES` (pr-Platzhalter bis zur PR-Nummer); die Open-Zeile von `menu1` nennt jetzt nur noch die Admin-Integration.
  - Cache-Welle `20261121-padart1` (`bump … --from 20261121-menu1 --apply`,96 Dateien,7/7 Anker) - der `sprite()`-Loader in `cartoon-art.mjs` hängt am Token, damit auch wiederkommende Spieler die neue Platte laden.
- **Prüfung:** Pins unverändert grün (`fillText('BUILD')`, Verbot von `#ffed70`, Zeichen-Code unangetastet); Suite-Endstand mit `pr:538` belegt durch grünes CI `game-regressions` auf Lauf `46047353033` (lokal `patch-notes`-/Archiv-Tests nach dem Nachtrag grün); Schnelltor nach dem Nachtrag ohne Fehler; `check --fast` ohne Fehler. Der Stand vor dem Nachtrag zeigte die zwei bekannten pr:0-Platzhalter-Rots (1379/2/1).
- **Git / PR / Release:** Branch `arena/840f9060-0815games-github-io` ab `f8de8cfb`; Commits `40ba8e6` (Art/Bump/Notes) + `821cfc1` (pr:538), **PR `#538`**, CI `46047353033` grün (erster Lauf `46047345103` nur pr:0-Platzhalter-Rot), **Merge `54442cf0`**, Pages `46048914316` success auf `54442cf0`.
- **Offen / nächster Schritt:** Betreiber-Sichtprüfung der neuen Platte auf allen fünf Boden-Themen nach hartem Neu-Laden; danach Backlog-Punkte AFK-Popup/„ausgeloggt"-Meldung und Admin-Panel-Vollintegration.

## IPL-0149 – Sitzung: die Inaktivitäts-Karte in jedem Tab, unverschluckbar (Welle `20261121-afkmsg1`, PR `#543`)

- **Zeit / Quelle:** Sitzungsdatum 2026-11-21 UTC; Betreiber-Auftrag (4-Punkte-Nachricht): „richtiges popup bei AFK SEIN und meldung das man ausgeloggt wurde".
- **Block / Ziel:** Kein Spiel-Block; Sitzungs-/Anmelde-UI. Die Karte selbst stammt aus IPL-0046 (PR `#306`, gemalte PAUSE-IM-FELD-Szene, im Browser-/Handy-Test abgenommen) - dieser Schritt macht sie zuverlässig sichtbar. Keine Mechanik-Änderung:30-Minuten-Frist, Safety-Gates und Wortlaute unverändert.
- **Branch / Basis:** `arena/840f9060-0815games-github-io` ab `f8de8cfb` (`main`).
- **Änderungen / Dateien:**
  - `IronPath/account.js`: (1) `afkNotice` nutzt jetzt `localStorage` statt `sessionStorage` - Firebase LOCAL persistence meldet den ganzen Browser ab, der Tab, den der Spieler ansieht, ist oft nicht der inaktive Tab, der die Abmeldung auslöste; der Vermerk ist browserweit und wird beim Wegklicken und bei der nächsten Anmeldung gelöscht. (2) `maybeShowAfkCard` entscheidet allein über `!auth.currentUser` - die veraltete `user`-Referenz mittendrin in der Abmeldung darf die Karte nicht mehr schlucken. (3) Der Auth-Landing-Pfad (`if(!currentUser)`) ruft `maybeShowAfkCard()` zusätzlich auf - der eine Ort, der von Timing-Rennen nicht erreicht werden kann; die Karte öffnet sich damit in jedem Tab, der auf dem Anmeldebildschirm landet.
  - `IronPath/tests/afk-rest.test.mjs`: neuer Pin - Notice in `localStorage` (nicht `sessionStorage`), Gate ohne `!user`, Landing-Pfad ruft die Karte auf, frische Anmeldung löscht den Vermerk.
  - `IronPath/patch-notes.mjs`: Eintrag `afkmsg1` an die Spitze (pr-Platzhalter bis zur PR-Nummer).
  - Cache-Welle `20261121-afkmsg1` (`bump … --from 20261121-padart1 --apply`,96 Dateien,7/7 Anker).
- **Prüfung:** `afk-rest`-Suite nach dem Einbau grün (7/7, neue Pins für Notice/Gate/Landing/Anmeldung); Gesamtlauf vor dem PR **1380 grün /2 rot (nur pr:0-Platzhalter) /1 übersprungen**, Endstand mit `pr:543` belegt durch grünes CI `game-regressions` auf Lauf `46053631772`; Schnelltor und `check --fast` nach dem Nachtrag ohne Fehler; Patch-Log-Rotation auf IPL-0149 (149 Einträge) vom Archiv-Test grün abgesichert.
- **Git / PR / Release:** Branch `arena/840f9060-0815games-github-io` ab `f8de8cfb`; Commits `58f0944` (Code/Test/Bump/Notes) + `70c7ece` (pr:543), **PR `#543`**, CI `46053631772` grün, **Merge `38aa60dd`**, Pages `46055550543` success auf `38aa60dd`.
- **Offen / nächster Schritt:** Betreiber-Prüfung (inaktiv melden, auch mit zweitem Tab desselben Browsers); danach letzter Backlog-Punkt Admin-Panel-Vollintegration.

## IPL-0150 – Betriebssteuerung: Konto & Charakter (XP setzen, Name ändern) (Welle `20261121-adminacc1`, PR `#548`)

- **Zeit / Quelle:** Sitzungsdatum 2026-11-21 UTC; Betreiber-Auftrag (4-Punkte-Nachricht, Punkt3): „Punkt3 muss das adminpanel noch voll integrieren - zum acc sachen ändern und char sachen".
- **Block / Ziel:** Kein Spiel-Block; Betriebssteuerung (`admin.html`-Welt) plus Firebase-Rules. Bestehende Sprache: Wartungsschalter bleibt, darunter kommt **KONTO & CHARAKTER** - Lookup, Anzeige, zwei Bearbeitungen, alles über den Bestätigungsdialog. Kein Tutorial-Reset, kein Geschlechtswechsel, keine Accountsperre; Spieltexte und Spielverhalten unverändert.
- **Branch / Basis:** `arena/67fbb6df-0815games-github-io` ab `31c4160` (`main`); die vorherige Session war am gemergten PR gesperrt, die Welle wurde hier neu aufgesetzt.
- **Änderungen / Dateien:**
  - `IronPath/core/admin-players.mjs` (neu): `createAdminPlayers` - Lookup per Charaktername (`characterNames/{Key}` → UID, Key über `characterNameKey`) oder UID; Karte mit Name/UID/XP/Level (`characterProgress`, Import mit geteiltem `prestige1`-Token)/Dienstzeit; **XP festlegen** validiert ganzzahlig0–10 Mio. und schreibt transaktional (`runTransaction`), Freigabe erst im `adminPlayerConfirm`-Dialog; **Name ändern** validiert über `validateCharacterName`, prüft den neuen Claim (fremder Inhaber → Abweisung) und schreibt dann Multi-Location: `players/{uid}/name`, `characterNames/{neuerKey}={uid}`, alten Claim nur bei eigenem Besitz löschen; frische Lese-/Transaktions-Disziplin wie `transitionMaintenance` (Generation-/Session-Vergleich, Permission-Denied mit deutschem Hinweis auf die Account-Rules).
  - `IronPath/core/admin-firebase.mjs`: `update` aus dem WebSDK importiert, `createAdminPlayers` mit eigenem sdk-Ausschnitt gestartet.
  - `IronPath/admin.html`: Abschnitt KONTO & CHARAKTER (Lookup-Zeile, Spielerkarte, XP-/Name-Edit, `adminPlayerMessage`), zweiter Dialog `adminPlayerConfirm`, Cache-Tokens admin-entry/admin.css auf die Wellen-Ära; `IronPath/admin.css`: `.player-tools`/`.player-card`/`.player-lookup-row` im Panel-Look.
  - `IronPath/firebase/ADMIN-ACCOUNT-RULES-TO-PUBLISH.json` (neu, TO-PUBLISH wie gehabt): Basis BLOCK9D; Operator-UID `fKrII8AGsHPhKlrS3IWy0LXQ3cp1` darf `players/$uid` lesen (auch während Wartung) und formvalidiert schreiben (`data.exists()`, Name2–24, XP-Zahl0–10 Mio. ganzzahlig, `gender` identisch); `name`-/`xp`-Child-Validates behalten Basis-Checks für alle, Spieler-Zweig (Gate, Monotonie, unveränderlicher Name) unverändert; **`characterNames` Admin-only** (`{uid}`-Shape) - Spielkonten bleiben aus dem Index, der In-Game-Namensanspruch bleibt `unsupported` bis zu eigener Freigabe.
  - `IronPath/firebase/rules-test/admin-account.test.mjs` (neu): Emulator-Abdeckung der Publish-Datei - Operator liest/schreibt, Deckel- und Formfehler, Rename mit Reservierung, Spieler lesen/schreiben niemand fremdes, `characterNames` für Spieler gesperrt, Monotonie/Name des Owners greifen weiter, Wartungs-Gate blockiert Spieler weiter, Operator liest während `mode: down`; hängt in der `test:maintenance`-Chain (`rules-test/package.json`).
  - `IronPath/tests/admin-players.test.mjs` (neu): Quell-Pins - HTML-IDs/Dialog/Überschrift/Styles, `update`-Import und `createAdminPlayers`-Start, Rules-Pins (Admin-Zweig, Child-Basis-Checks, Admin-only-Index), CI-Chain.
  - `IronPath/patch-notes.mjs`: Eintrag `adminacc1` an die Spitze (pr-Platzhalter bis zur PR-Nummer); Cache-Welle `20261121-adminacc1` (`bump … --from 20261121-afkmsg1 --apply`,100 Dateien,383 Tokens,7 Anker).
- **Prüfung:** `node --test IronPath/tests/admin-players.test.mjs` 4/4, `admin-maintenance` 7/7, Patch-Notes-Import sauber; Gesamtlauf vor dem PR-Nummern-Nachtrag **1384 grün / 2 rot (nur pr:0) / 1 skip**, `check --fast` und `schnelltor` meldeten nur diesen erwarteten Fehler; Bump trocken100 Dateien/383 Token/7 Anker vor `--apply`; Patch-Log-Rotation auf IPL-0150 (Log20 =0131–0150, Archiv130, gesamt150) abgesichert. CI-Lauf **`46122828239` mit12/12 grünen Jobs** - `database-rules` inkl. `admin-account.test.mjs` an der `test:maintenance`-Chain (13s) und `interface-browser-smoke` mit dem Panel-Browser-Test. Unterwegs behoben: RTDB kennt kein `isObject()`, der Panel-Test tauscht den Entry-Token wellenunabhängig, das Auth-Double musste mehrere Observer und signIn-Broadcast bekommen (zweiter Listener hätte sonst das Panel um `observe()` gebracht), die Emulator-Kontexte brauchten v3-Objekt-Aufrufe statt eines `as()`-Wrappers sowie `auth.time`-Tokens für das Wartungs-Gate, und `after(env.cleanup())` gehört auf Top-Level (sonst hing die Wartungskette bis zum15-Minuten-Job-Timeout). Rules-Veröffentlichung liegt beim Betreiber (TO-PUBLISH).
- **Git / PR / Release:** Branch `arena/67fbb6df-0815games-github-io` ab `31c4160` (`main`); die Vorgängerwelle war am gemergten Vorgänger-PR gesperrt und wurde hier neu aufgesetzt. Commits `7878b5c` (Code/Test/Bump/Notes) + `08c0c87` (pr:548) + Fix-Serie `8c3988a`…`e6d042d`; **PR `#548`** (13 Checks grün), CI `46122828239` alle12 Jobs grün, **Merge `b408c9a`**, Pages `46123674962` success auf `b408c9a`, Main-Nachlauf-Regeln `46123675482` success.
- **Offen / nächster Schritt:** Betreiber-Prüfung: Admin-Rules publizieren, dann im Panel ein Testkonto per Name laden, XP setzen, umbenennen und die Freunde-Liste nach dem nächsten Konto-Laden gegenprüfen.

## IPL-0151 – Betriebssteuerung: Wippenschalter und volles Charakter-Menü (Welle `20261128-admfull1`, PR `#563`)

- **Zeit / Quelle:** Sitzungsdatum 2026-11-21 UTC; Betreiber-Auftrag: „Admin panel sauberer gestalten. Wippen Schalter für Wartung und online. Dann komplett Menü inkl. Gesichtern von Charakteren. Alle die existieren mit Filterungen und alles einstellbar, welche Fähigkeit wie stark bla bla. Volles admin Programm."
- **Block / Ziel:** Kein Spiel-Block; Betriebssteuerung plus Account-Rules. Keine neuen Spiel-Strings, Skills-Mechanik unangetastet (nur über `core/skills.mjs` geschrieben), bestehende Confirm-Flow-Texte und Browser-Test-IDs (`#adminEnable`, `#adminDisable`, `#adminConfirmAction`) bleiben.
- **Branch / Basis:** `arena/5b124447-0815games-github-io` ab `2b5e305` (`main`).
- **Änderungen / Dateien:**
  - `IronPath/admin.html`/`admin.css`: Wippe `.power-switch` mit den beiden bestehenden Halften-Buttons (WARTUNG/ONLINE, `data-state`), `#adminRefresh` separat; neuer Abschnitt CHARAKTERE (Filter Name/UID, Geschlecht, Klasse, Sortierung, `LISTE LADEN`, `#adminRosterList`); im Editor Gender-Select, Skill-Grid (Klasse/Rang/Synergie + 14 Knoten mit Stufenbudget), Look-Editor (Gesicht/Frisur/Bart/Farbe mit Canvas-Vorschau).
  - `IronPath/core/admin-roster.mjs` (neu): `createAdminRoster` - liest `players` über den Admin-Read, rendert Porträts (`facePortrait(decodeAvatar(...))`), filtert clientseitig, Zeilenklick → `loadByUid`, `refreshIfLoaded` nach Operator-Schreibvorgängen, `highlight` markiert die geladene Zeile; Namen ausschließlich über `textContent`.
  - `IronPath/core/admin-players.mjs`: `loadByUid`; Geschlecht (Avatar re-kodiert über `encodeAvatar` + Layer-Mapping, leere Layer bleiben leer); Skills (`parseBuild`/`encodeBuild`/`pointsSpent`/`pointsLeft`, Budget `min(17, level-1)`, Knotennamen aus `classNodes`); Look (`layerOptions`-Füllung, `composePortrait`-Vorschau); Confirm-Fälle `gender`/`skills`/`look` neben `xp`/`name`; `onSaved`-Hook.
  - `IronPath/core/admin-panel.mjs`: `render()` schreibt `data-state` auf `#adminPowerSwitch`.
  - `IronPath/core/admin-firebase.mjs`: startet Roster + Spieler mit Callbacks (Highlight/Refresh), Roster-SDK-Schnitt `{onAuthStateChanged,ref,get}`.
  - `IronPath/firebase/ADMIN-ACCOUNT-RULES-TO-PUBLISH.json`: **neu auf LIVE-Basis `live-rules-20261123.json`** (BLOCK9D war veraltet - `tutorial` und der komplette `characterNames`-Claim-Flow der Spieler bleiben unangetastet); Admin-Deltas: `players/.read` (Roster), Admin-Write ohne Gender-Gleichheit mit voller Formvalidierung, Gender-Validate weicht für Admin (Form bleibt), `xp`/`name`-Validate weichen für Admin, `characterNames/$key` Admin-OR (Read/Write/uid-Validate, Release alter Keys).
  - `IronPath/firebase/rules-test/admin-account.test.mjs`: gegen Live-Semantik neu - Claims für Spieler lesbar/schreibbar (fremde frische Claims bleiben tabu), Operator-Liste/Rename/Release, Gender-Swap, V2-Skills, monotones XP; Wartungs-Gate unverändert.
  - `IronPath/tests/admin-players.test.mjs`: neue Element-/Rule-/Roster-Pins (4/4).
- **Prüfung:** lokal `node --test IronPath/tests/admin-players.test.mjs` 4/4, `multiplayer-build-stamp` 2/2 (Cache-Welle `20261128-admfull1`, `bump … --from 20261121-adminacc1 --apply`, 100 Dateien), Gesamtlauf `node --test IronPath/tests/*.test.mjs` **1387 Tests / 1386 grün / 0 rot / 1 skip**; `check --fast` nach dem RELEASED-Nachtrag „Kein Fehler, 2 Hinweis(e)“, Verträge 32/32 grün. CI auf dem finalen Head `13bcf78`: `database-rules` **`46200676007` success** (Wartungskette inkl. `admin-account.test.mjs`), `interface-browser-smoke` pass, `game-regressions` pass, alle 8 `party-finalization-browser` pass. Unterwegs behoben (Diagnose über `::error`-Annotations, weil die Job-Logs hostseitig unlesbar sind): `firebase/testing` existiert in firebase@10 nicht (kanonische Imports aus `@firebase/rules-unit-testing`), `mockUserToken` wirft `uid`-Claims (`sub` kommt aus dem `authenticatedContext`-Argument), der Wartungs-Write ist Transition-only (open→maintenance mit gleichem `authAfterMs`), Claim-Keys müssen Hex nach `characterNameKey` sein, der `phase()`-Wrapper muss `node:test`-Options-Argumente durchreichen, und Spieler dürfen ihren eigenen Namen nach Live-Regeln ohnehin ziehen (Owner-Branch). Rules-Veröffentlichung liegt beim Betreiber (TO-PUBLISH).
- **Git / PR / Release:** Commits `38d2bfa` (Code/Tests/Bump) + `b173899` (RELEASED pr:563, Log, Rotation) + Fix-Serie `5453c0d`, `217f546`, `937b36b`, `15eac35`, `a550c33`, `13bcf78`; **PR `#563`** alle Checks grün, **Merge `282e75e`** (2026-11-28T23:25:42Z), Pages `46201552854` success + Main-Nachlauf-Regeln `46201553468` success auf `282e75e`. Patch-Log-Rotation auf IPL-0151 (Log20 = 0132–0151, Archiv131, gesamt151).
- **Betrieb / Nachtrag (Sitzungsdatum 2026-11-21 UTC, GitHub-Zeitstempel 2026-11-28):** Admin-Account-Rules **vom Betreiber live gestellt** (Bestätigung im Sitzungsgespräch: „Rules sind live"): die `ADMIN-ACCOUNT-RULES-TO-PUBLISH.json` von `main` (Stand `a8af69e`) wurde in die Realtime-Database-Rules übertragen - die Operator-Deltas dieser Welle sind damit aktiv, Live-Baseline, Wartungs- und Claim-Regeln blieben wie gebaut unverändert; der Snap `live-rules-20261123.json` beschreibt weiterhin den Stand davor. Nachtragskommentar auf PR `#563`: `issuecomment-7247838958`.
- **Offen / nächster Schritt:** Betreuer-Sichtung (Roster laden, Wippe beide Richtungen, Gender/Skills/Look am Testkonto); In-Game-Namensanspruch bleibt wie besprochen später.
