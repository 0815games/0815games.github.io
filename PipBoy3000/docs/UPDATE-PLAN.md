# Pip-Boy 3003 — Update-Plan & Roadmap (6 Wochen)

Stand: 06.12.2026 · Ausgangsbasis: `v14.0.65` (Werkbank-Modding-Tutorial, 3 Städte mit Stadtruf, Geisterstadt `G`, `ArmorSets`, `ArmorMods`, `LegendaryForge`, 3 Begleiter inkl. Meisterquests, 3 Apex-Weltbosse, 44 Quests, PWA-Service-Worker, `coopDirect`-Basis).

Dieser Plan bündelt die geplanten Neuerungen für die nächsten Wochen in **sechs umsetzbaren Wellen**. Bereits bestehende Systeme werden nicht doppelt gebaut, sondern gezielt vertieft und abgerundet.

---

## Übersicht der Wellen

| Welle | Ziel-Version | Schwerpunkt | Status |
| --- | --- | --- | --- |
| **Welle 1** | **`v14.0.66`** | **Build-Komfort & Lategame-Tiefe (Sofort-Paket):** 2 Ausrüstungs-Loadouts (`EquipLoadouts`), Legendär-Recycling & Mod-Rettung bei `scrapItem`, Begleiter-Kampfhaltungen (`Offensiv`/`Defensiv`/`Späher`), Tages-Herausforderung am Schwarzen Brett, 2 neue Rüstungs-Sets (*Strahlenläufer* & *Ödland-Streuner*), Run-Statistiken im Status & Werkbank-Audio | **Umgesetzt (`v14.0.66`)** |
| **Welle 2** | **`v14.0.67`** | **Mobile-/Touch-Feinschliff & Koop-Praxis:** `viewport-fit=cover` + `env(safe-area-inset-*)`, `touch-action: manipulation`, scrollbare Modals (`90dvh`), Reconnect-/Sync-Pill (`🟢 SYNC`/`🟡 RECONNECT`/`🔴 OFFLINE`), 3-Ebenen-Dungeon-Fortschritt & Handels-Statusbanner in `coop-session.js` | **Umgesetzt (`v14.0.67`)** |
| **Welle 3** | **`v14.0.67`** | **Lebendiges Ödland & Küche (gebündelt in `v14.0.67`):** Dynamische Sektor-Events (`SectorEvents`: *Abgestürzter Vertibird*, *Karawanen-Hilferuf*, *EMP-Anomalie* mit *Three-Volt*-Meldung, Weltkarten-Puls & `ORTE`/`ALS ZIEL`) + 3 neue Lagerfeuer-Rezepte (*Ödland-Eintopf*, *Oasen-Kräutertee*, *Nuka-Boost* inkl. 128×128-PNG-Icons) | **Umgesetzt (`v14.0.67`)** |
| **Welle 4** | **`v14.0.68`** | **Neue Perks, Endgame-Dungeons & Mod-Baupläne:** 4 späte Mod-Upgrades (*Schalldämpfer*, *Kryo-Spule*, *Keramikplatte*, *Exo-Tragegestell* inkl. `128×128`-PNGs), optionale Gefahrenstufe II/III (bis Ebene 5) für Militärbunker & Funkturm sowie 4 neue Perks (*Meister-Tüftler*, *Sprengmeister*, *Nachtpirscher*, *Karawanen-Liebling* inkl. `balance.mjs`- & Test-Erweiterung) | **Umgesetzt (`v14.0.68`)** |
| **Welle 5** | **`v14.0.69`** | **Ruhmeshalle & Ödland-Chronik:** Erweiterte *Vault Legends* (erlegte Bosse, Todesursache, Hardcore-Siegel, Filter `ALLE`/`LEBEND`/`GEFALLEN`), **12 Langzeit-Abzeichen** (`WastelandChronicle`) und ausbaubare Sammler-/Chronik-Statistiken im Status-Tab & Game-Over | **Umgesetzt (`v14.0.69`)** |
| **Welle 6** | **`v14.0.70`** | **Ökonomie-Balancing, Hardcore-Modus & Portal-Sync:** Lategame-Kronkorken-/Munitions-Balancing (`docs/BALANCING.md`), optionaler *„Harter Ödland-Modus“* (+25 % XP, strengere Strahlung/Funde) bei Charakterstart und Arcade-Portal-Abgleich | **Umgesetzt (`v14.0.70`)** |

---

## Detailplanung je Welle

### Welle 1 (`v14.0.66`) — Sofort-Paket: Loadouts, Legendär-Recycling, Kampfhaltungen & Tages-Herausforderung
1. **2 Ausrüstungs-Loadouts (`EquipLoadouts`, `src/game/game_inv_logic.js`, `src/ui/ui_render_views.js`):**
   - Im Charakter-Status (`renderChar`) lassen sich **Loadout 1 (`⚔️ KAMPF`)** und **Loadout 2 (`☢️ ÖDLAND`)** speichern und mit einem Klick wechseln.
   - Signaturbasierter Tausch über `equip` + `inventory` (inkl. Inventar-Platzprüfung, damit keine gemoddeten/legendären Items verloren gehen oder dupliziert werden).
2. **Legendär-Recycling & Mod-Rettung (`src/game/game_inv_logic.js`, `src/ui/ui_view_town.js`):**
   - Das Zerlegen legendärer Waffen/Rüstungen (`isLegendary` oder `props.legendaryAffix`) an der Werkbank (`ZERLEGEN`) liefert garantiert **`1× Legendäres Modul (legendary_part)`**.
   - Noch verbaute Waffen- oder Rüstungs-Mods werden beim Zerlegen automatisch gerettet und zurück ins Inventar gelegt (vorab durch den Platz-`probe` abgesichert).
3. **2 neue Rüstungs-Sets (`ArmorSets`: 7 Sets insgesamt):**
   - **Strahlenläufer-Set** (`hazmat_suit` + `gas_mask`): **`+3 DEF, +1 PER, +25 RAD-Schutz`**.
   - **Ödland-Streuner-Set** (`cap_baseball` + `jeans` + `boots_worn`): **`+2 DEF, +1 AGI`** (2/3) bzw. **`+4 DEF, +2 AGI, +1 LUC`** (3/3).
4. **Begleiter-Kampfhaltungen (`CompanionSystem`, `src/game/world_air.js`, `src/game/game_combat.js`, `src/ui/ui_view_town.js`, `src/ui/ui_combat.js`):**
   - Drei umschaltbare Haltungen im Begleiter-Treff und direkt im V.A.T.S.-Kampf:
     - **`⚔️ OFFENSIV`**: Begleiter-Folgeangriff +40 % Schaden.
     - **`🛡️ DEFENSIV`**: Begleiter fängt 12 % (auf Loyalitätsstufe 3: 18 %) des gegnerischen Schadens ab.
     - **`🎯 SPÄHER`**: +6 % V.A.T.S.-Trefferchance und +4 % Krit-Chance für den Spieler.
5. **Tages-Herausforderung am Schwarzen Brett (`BountyBoard.getDailyChallenge`, `src/game/game_world_logic.js`, `src/ui/ui_view_town.js`):**
   - Täglich wechselnde Bonus-Aufgabe (pro Kalendertag `YYYY-MM-DD`, unabhängig von den 3 Standard-Kopfgeldern) für **KK, XP, +20 Stadtruf** und **`1× Legendäres Modul`**.
6. **Überlebens-Statistiken & Audio-Abrundung (`src/ui/ui_render_views.js`, `src/ui/ui_settings.js`, `src/game/game_combat.js`, `src/game/game_inv_logic.js`):**
   - Kompakte Run-Statistik im Status-Tab (`#char-survival-stats`: erkundete Sektoren, Gegner, V.A.T.S.-Krits, zerlegte Teile).
   - `PipAudio`: neues Werkbank-Signal `'craft'` (ergänzend zu `'geiger'`).

---

### Welle 2 (`v14.0.67`) — Geräteabnahme, Mobile-/Touch-Feinschliff & Koop-Praxis
- Echte Touch- und Viewport-Prüfung (iOS/Android/Desktop-Schmalbild) für alle Overlays, Werkbank-Tutorial, Bestiarium und Koop-HUD.
- Klarere Netzwerk-/Reconnect-Anzeigen bei `coopDirect`-Dungeons (`dungeon`) und Spieler-Handel (`trade`) im Trupp-Overlay.
- Abgleich von `docs/to_do.log` und `src/ui/ui_patch_notes.js` (`offenePunkte`).

---

### Welle 3 (`v14.0.68`) — Dynamische Sektor-Events & Lagerfeuer-Küche
- Zeitlich aktive Weltkarten-Ereignisse (1–2 gleichzeitig auf der `10×10`-Karte, durch *Three-Volt* angekündigt): *Abgestürzter Vertibird*, *Karawanen-Eskorte*, *EMP-Anomalie*.
- Neue Kochrezepte (`data_recipes.js`) inkl. neuer Item-Icons (`img/items/*.png` + `tools/icons.mjs`) für kombinierte Mahlzeiten und Oasen-Kräutertees.

---

### Welle 4 (`v14.0.69`) — Neue Perks, Mod-Upgrades & Endgame-Dungeons (Ebene 4–5)
- 3–4 späte Mod-Items (z. B. *Schalldämpfer*, *Kryo-Spule*, *Keramikplatte*) samt Bauplänen und passenden `128×128`-PNG-Icons.
- 3–4 neue Perks (*Meister-Tüftler*, *Sprengmeister*, *Nachtpirscher*, *Karawanen-Liebling*) inkl. Update von `tools/balance.mjs`, `docs/BALANCING.md` und `tests/balance.test.mjs`.
- Optionale Gefahrenstufe II/III für Militärbunker (`A`) und Funkturm (`K`) bis Ebene 5 nach Abschluss von `q_apex_predator`.

---

### Welle 5 (`v14.0.70`) — Erweiterte *Vault Legends* & Langzeit-Chronik
- Permadeath-Einträge speichern zusätzlich Todesursache/Gegner, besiegte Apex-Bosse und Überlebens-Score.
- Ausbau der Überlebens-Statistiken und freischaltbare Titel für den Status-Bildschirm.

---

### Welle 6 (`v14.0.71`) — Ökonomie-Balancing, Hardcore-Modus & Portal-Sync
- Optionaler *„Harter Ödland-Modus“* bei der Charakter-Erstellung (+25 % XP, strengere Strahlung/Heil-Ökonomie, eigenes Abzeichen).
- Finale Lategame-Wirtschaftsprüfung (`tools/balance.mjs --write`) und Aktualisierung der Portal-Karten auf `index.html` / `arcade/`.
