# Ödland im Zweiertrupp – offener Umsetzungsplan

Diese Datei ist die Arbeitsliste für die vereinbarte Mehrspieler-Funktion.
Erledigte Arbeitspakete werden nach Implementierung **und** Tests aus der Liste
entfernt bzw. als erledigt markiert; Release-Changelog und Git-Historie
dokumentieren, was erledigt wurde. Nicht erledigte Teilaufgaben (insbesondere
Betreiber-Rollout und Zwei-Geräte-Live-Abnahme im produktiven Firebase-Projekt)
bleiben stehen. Eine grüne Einheitentest-Suite ist keine Geräteabnahme.

## Aktueller Produktionsstand (`coopDirect/*`, Monat 7 / v15.71)

- **Produktiver Transport (GitHub Pages ohne eigenes Backend):**
  `src/multiplayer/firebase-coop-client.mjs` + `src/coop/coop_session.js`
  steuern Trupp-Erstellung (`create`/`join`/`leave`), Einladungen, Sektor-Sync,
  Positions-Tracking, gemeinsamen rundenbasierten Kampf, Sektorwechsel-Handoff,
  Truhen-Sync, Koop-Dungeons (3 Ebenen), Spieler-Handel, Echtzeit-Chat &
  Taktik-Pings direkt über `coopDirect/*` in `firebase/database.rules.json`.
- **Schutzmechanismen & Übergänge (`v15.71` gehärtet):**
  - Sichere Namens-/UID-Freigabe bei Slot-Löschung & Permadeath via
    `Social.freigebenName()` + Besitzer-Löschregeln auf `experimentalSocialNames`,
    `experimentalSocialNameBindings` und `experimentalFoldedNames`.
  - Lückenlose Gast-Wiederherstellung inkl. vollständiger `CoopSaveGuard`-Freigabe
    (`releaseJournalHome`) nach Absturz, Timeout oder unerwartetem Host-Abbruch.
  - Echtzeit-`meta`-Listener auf `coopDirect/teams/$teamId/meta` mit klaren
    Pip-Boy-Meldungen/Toasts (Host beendet vs. Gast verlassen vs. abgelaufen vs.
    Verbindungsabbruch), ohne native Browserdialoge.
  - Sektorwechsel-Synchronisation inkl. `expired`-Ablaufmarkierung,
    `peerReady`-Abbruchschutz und `glassed_crater`/`flooded_valley`-Parität.
- **Offene Betreiber-/Geräteabnahme (Live-Firebase):**
  - [ ] Backup der Live-RTDB anlegen und aktualisierte `firebase/database.rules.json`
        (Namensfreigabe + neue Spezial-Biome `glassed_crater`/`flooded_valley`)
        im produktiven Firebase-Projekt veröffentlichen.
  - [ ] Zwei-Geräte-Live-Abnahme (Desktop + Mobilgerät, echte Accounts):
        Namenssuche/-freigabe nach Löschung, Host-Disconnect während Sektorwechsel
        & Kampf, sowie automatische Gast-Wiederherstellung nach Reload verifizieren.

## Vereinbarte Spielregeln (bleiben als Referenz bestehen)

- Zunächst zwei verschiedene Accounts pro Trupp. Freundschaften gehören zum
  Account, nicht zum Charakter. Eine Anfrage über den Charakternamen muss vom
  anderen Account angenommen werden. Freunde sehen den aktuell gespielten
  Charakter und einen verlässlichen Online-/Offline-Status.
- Einladen ist erst mit aktivem Charakter im Spiel möglich. Der Eingeladene
  nimmt bewusst an und betritt mit seinem aktiven Charakter die Welt des
  Einladenden. Seine eigene Welt und Position bleiben erhalten; beim Verlassen
  kehrt er dorthin zurück. Charakterfortschritt und persönliche Beute behält er.
- Beide sehen sich in der gemeinsamen Welt und können sich unabhängig bewegen.
  Wer eine Kiste öffnet, erhält deren Inhalt; die Kiste ist in der Welt des
  Gastgebers danach für beide geöffnet und bleibt dort geöffnet.
- Begegnen Spieler im **selben Sektor** einem Gegner und sind beide für einen
  Kampf verfügbar, kämpfen sie gemeinsam gegen **einen** Gegner. Rundenfolge
  Spieler 1 → Spieler 2 → Gegner. Spieler in Menüs, Dungeons oder anderen
  Sektoren nicht überraschend in einen Kampf ziehen.
- Beide Teilnehmer erhalten beim Sieg dieselben EP. Gegner-Drops werden für
  jeden unabhängig aus der vorhandenen Drop-Liste gewürfelt, wie im Einzelspiel;
  keine Loot-Verlosung und nicht notwendigerweise identische Items. Kistenloot
  bleibt beim Öffnenden. Für Kronkorken wird pro gemeinsamem Sieg ein Betrag
  gewürfelt; beide erhalten denselben Betrag. Dies gilt auch für Kronkorken
  aus der Gegner-Dropliste.
- Gegnergruppen (z. B. 2 gegen 2), stärkere Todeskrallen und synchronisierte
  Boss-Dungeons kommen später; Balancing und besondere Angriffe gesondert testen.
- Alle neuen Ansichten und Dialoge im Pip-Boy-Stil, auf Desktop und Mobilgerät;
  keine nativen Browserdialoge, auch nicht in Fehlerfällen.

## Reihenfolge für den ersten Spieltest

1. Eingeschränkter Zweier-Lauftest auf einer Karte: sichtbare Positionen,
   sichere Verbindung und Rückkehr; Kampf, Kisten, Sektorwechsel und andere
   unsynchronisierte Aktionen gesperrt. Erst nach Prüfungen mit zwei Geräten.
2. Gemeinsamer Kampf mit gleicher EP, gleichen Kronkorken und unabhängigen
   Items aus der bestehenden Dropliste.
3. Weitere Weltaktionen einschließlich Kisten und Sektorwechsel absichern.

## 1. Identität und Freundschaft

Vorarbeit: `firebase/social.rules.experimental.json` und
`firebase/rules-test/social-rules.test.mjs` untersuchen Namensbindung an einen
Speicherslot und die aktuelle Sitzung; Suche liest nur die zugeordnete UID,
nicht den Sitzungsmarker. Sie sind ausdrücklich **kein**
Produktivregelwerk und keine fertige Freundesfunktion. Offene Probleme: alte
oder frei gewordene Namen lassen sich noch nicht sicher freigeben; Namenssuche
ist exakt und ohne Behandlung vorhandener Sonderzeichen; selbst manipulierte
eigene Spielstände können nicht als vertrauenswürdiger Identitätsbeweis gelten.
Nicht in die aktiven Regeln übernehmen, bevor die Identitätsfragen und ein
Wiederherstellungsverfahren geklärt und getestet sind.

Der erste testbare Spielclient und die Regeln in `firebase/database.rules.json`
sind für den begrenzten Online-Test vorgesehen. Das System ist noch
nicht für eine breite Freigabe bereit: Namensbindung und Wiederherstellung müssen gegen die
unten beschriebenen Fälle gehärtet werden. Die Indexierung ist ein nicht
autoritativer Hinweis; der Paarstatus bleibt die einzige Entscheidungsquelle.
Nach abgebrochenem Versand repariert erneutes Aktualisieren ausstehende Hinweise.
Die Betreiberin oder der Betreiber veröffentlicht die Regeln selbst;
die Regeln sind nicht automatisch live. Vorher ein Datenbank-Backup anlegen. Die Zeitübersicht der Presence kann
bis zu zwei Minuten verzögert sein; die geöffnete Freundesansicht aktualisiert sich regelmäßig.

- [x] Verlässliches, eindeutig zuordenbares und datensparsames Namensverzeichnis
      entwerfen; bestehende Namen und mehrere Charaktere je Account beachten
      (`experimentalSocialNames`, `experimentalSocialNameBindings`,
      `experimentalFoldedNames` + `Social.freigebenName()` bei Löschung/Tod).
      Die bisherige Bestenliste ist keine vertrauenswürdige Eigentumsprüfung:
      derzeit darf jeder angemeldete Account dort schreiben. Kollisionen,
      gleichzeitige Reservierung, Namen mit Sonderzeichen und bereits existierende
      Spielstände behandeln. Keine Zuordnung über frei manipulierbare Fremddaten.
- [ ] Automatische Registrierung nach bestätigtem Online-Save und beim Laden
      eines bestehenden Charakters ist im Client vorbereitet. Bei Anmeldung
      werden außerdem alle vorhandenen Slots zur Registrierung eingereicht;
      ältere Accounts müssen dafür mindestens einmal angemeldet sein. Registrierte
      Namen bleiben auch offline suchbar, und Anfragen gelten dem Account.
      Konflikte, Retry, Offline-Anfragen, bestehende Accounts und Charakterwechsel
      mit Firebase-Emulator und echten Geräten prüfen. Die Freundesansicht
      versucht bei geöffnetem Tab die Registrierung aller eigenen Slots nach
      Fehlern automatisch erneut und zeigt verbleibende Probleme an; dies ist
      im Entwicklungsstand und noch nicht auf Geräten abgenommen. Suche
      unabhängig von Groß-/Kleinschreibung gestalten; bestehende Namen, die sich
      nur in der Schreibweise unterscheiden, dürfen nicht stillschweigend einem
      falschen Account zugeordnet werden. Im Entwicklungsstand gibt es einen
      normalisierten Index und Clientabgleich; bis zur Betreiber-Freigabe `ready`
      bleibt ausschließlich die bisherige exakte Suche aktiv. Der Index sammelt
      bei `building` und `ready` Namen automatisch. Mehrdeutige und nicht
      bestätigte Ansprüche werden abgewiesen. Ein vollständig migriertes
      Verzeichnis aller bestehenden Charaktere ist Voraussetzung: sonst bleiben
      Offline-Kollisionen unsichtbar. Der Migrationsplaner (`name-migration.mjs`)
      erfasst Slots und Konflikte. Ein experimenteller Backfill
      (`name-migration-runner.mjs`) schreibt und prüft Slotbindungen und Index
      in `building`, bricht bei Konflikten, Fehlern oder Änderungen ab und
      schaltet nicht frei. Eine Bestandsprüfung vergleicht die vollständigen,
      nur für den Betreiber lesbaren Indizes mit den Saves und meldet fehlende,
      falsche und veraltete Einträge. Die Ausgabe enthält persönliche Daten.
      Vollständigkeit, Aktualität und Bereinigung alter Einträge kann der
      Vorgang nicht beweisen; er gibt den Index nicht frei. Vor `ready`: sichere Migration sämtlicher
      Accounts, gleichzeitiges Erstellen/Löschen, ältere Clients, veraltete
      Reservierungen, Zugriffsschutz und Missbrauch lösen. Die experimentellen
      Regeln sperren `ready` bis dahin auch für den Betreiber;
      angemeldete Nutzer können beim gezielten Namen UIDs und Schreibweisen des
      entsprechenden Indexeintrags lesen. Die Regeln können die Normalisierung
      nicht serverseitig prüfen; der Client prüft zusätzlich für jeden Anspruch
      eine an den jeweiligen gespeicherten Slot gebundene Namensbestätigung.
      Bei simuliertem `ready` prüfen die experimentellen Regeln beim Schreiben
      einer Anfrage zusätzlich den benannten Slot, die Namensbindung und den
      Indexeintrag auf dem Server; geänderte Spielstände werden abgewiesen.
      Das beweist noch nicht, dass der Index vollständig und eindeutig ist oder
      dass zwischen Prüfung und Schreibvorgang kein neuer Kollisionsanspruch
      entstehen kann. Eine gecachte Client-Abfrage ist keine Sicherheitsgrenze.
      Für Freigabe bleiben ein autoritatives Verfahren gegen gleichzeitige
      Änderungen, ältere/offline Clients, manipulierte Saves und Index-Spam
      offen. `ready` ist deshalb in den Regeln gesperrt; diese experimentellen
      Regeln nicht veröffentlichen.
      Missbräuchliche Registrierung und Rate-Limits vor Freigabe lösen.
- [ ] Anzeige des aktiven Charakters mit Level und Sektor bei Wechsel, Offline,
      veralteter Presence und fehlenden Daten auf echten Geräten prüfen; Presence
      ist derzeit öffentlich lesbar und kann bis zu zwei Minuten nachlaufen.
- [ ] Account-/Charakterwechsel, Logout und verwaiste Presence mit zwei echten
      Geräten prüfen. Online-Status derzeit nur näherungsweise (bis zu zwei
      Minuten Verzögerung) und nur bei geöffnetem Menü regelmäßig aktualisiert; Datenschutz und gewünschte
      Echtzeit-Aktualisierung vor Produktivfreigabe prüfen.
- [ ] Geräteabnahme für Pip-Boy-Freundesmenü auf Mobilgerät und Desktop;
      Tastatur, Offline-Zustände und Verbindungsabbrüche im echten Spiel prüfen.
- [ ] Serverregeln und Emulator-Tests: erlaubte und abgelehnte Zugriffe, echte
      Mehrbenutzerszenarien, Netzwerkabbrüche und Race Conditions; keine
      Client-Abfrage als Sicherheitsgrenze behandeln.

## 2. Einladung und gemeinsamer Sektor

**Vereinbarter Sektorwechsel:** Ein Spieler fragt einen direkt benachbarten Sektor an; nur der andere kann zustimmen oder ablehnen. Bei Ablehnung bleiben beide. Firebase-RTDB-Modell: eine atomare, sitzungs- und truppgebundene Anfrage mit Ablauf und eindeutigem Antwortzustand, frischen Positionsmeldungen und Revision verhindert Selbstbestätigung und konkurrierende Entscheidungen. Im Labor können beide Teilnehmer nach Zustimmung denselben Ziel-Snapshot per Digest vorbereiten und eine getrennte lokale Installation melden. Die Regeln erlauben die Installationsmeldung erst bei passender Vorbereitung beider; die lokale Koordination hält auch nach beiden Meldungen die Sperren. Das ist noch nicht mit dem realen Kartenwechsel verbunden und kein sicherer Freigabenachweis. Positionen sind clientgeschrieben und deshalb manipulierbar; Truppgeneration, sichere Weltinstallation auf beiden Geräten, Wiederherstellung bei Abbruch und Integration in die Spielsteuerung bleiben offen. Die Regeln sind experimentell und dürfen noch nicht veröffentlicht werden.

**Zusammengeführter Schritt-1-Laborpfad:** `guest-slot-transition-adapter.mjs` verbindet das Slotjournal, den synchronen Bootmarker, serverbestätigtes Lesen und Gast-Checkpoints mit dem bestehenden Weltübergang. Ein Loopback-HTTP-Test mit zwei JSDOM-Spielkernen verbindet Trupp, Sektor, unabhängiges Laufen, Slotlock und Heimatinstallation; Abbruch, verlorener Checkpoint und Rückkehr bleiben gesichert. Die Tests verwenden Fake-Auth und In-Memory-Transaktionen, kein produktives Backend und keine echten Geräte.

**Weiterhin blockiert:** Die installierte Heimat bleibt mit Server- und lokalen Sperren im Zustand `home-locked`. Der echte `CoopSaveGuard` akzeptiert weiterhin direkte Network-Savebelege, nicht die serverseitigen Journalbelege; Slotfreigabe und Entfernen des Bootmarkers müssen erst über alle Tabs, Geräte und laufende Writes sicher abgestimmt werden. In der Zwei-Spielkern-Laborprobe sind nun die echte lokale `Network.flushSavesForSlot`-Barriere und `CoopGuestSaveBridge` angeschlossen. Die Tests halten einen laufenden Save zurück und prüfen erzwungene sowie überlappende Spiel-Autosaves und Antwortverlust. Diese Simulation beweist weder die Kontrolle bereits laufender Writes anderer Geräte/Altclients noch die Produktivfähigkeit. Das bisherige RTDB-Testmodell verwirft Saves mit Null/Leerstrukturen und der SDK-Rootpfad Surrogatpaare. Optional speichert der REST-Emulatorpfad jetzt einen verlustfreien JSON-Schattenstand unter der aktiven Slotsperre; Lesen, erneute Sitzungsbindung und Konfliktprüfung unterstützen ihn. Der reguläre Slot bleibt dabei zunächst unverändert und seine Freigabe ist ausdrücklich gesperrt. Ein weiterer Laborvorgang kann eine konservativ eingeschränkte RTDB-Teilmenge atomar unter bestehender Sperre in den regulären Slot übertragen; ein Handoffmarker blockiert danach weiterhin Freigabe und neue Saves. Marker, Save-Revision und Überführungsbeleg werden jetzt beim Lesen und Sitzungswechsel gegenseitig geprüft; bei einzeln fehlenden oder widersprüchlichen Belegen bleibt die Heimat gesperrt. Dies ist kein Schutz gegen das gleichzeitige Entfernen aller Belege und kein geräteübergreifender Freigabenachweis. Für null, leere Container, numerische Objektschlüssel und Surrogate bleibt die Schattenkopie unangetastet. Vorgangs-ID und Wiederholung sind im IndexedDB-Journal vorbereitet; verlorene Antwort, sichere Abbruchmarkierung und Sitzungswechsel werden experimentell geklärt. Der Übergang prüft zusätzlich den tatsächlich installierten Heimatstand und verweigert eine lokale Erfolgsbestätigung, wenn der Laborserver abweichenden Gastfortschritt gespeichert hat; der alte Reloadmarker bleibt während einer laufenden oder abgelehnten Heimfreigabe erhalten. Nach bereits erfolgter Freigabe ist Quarantäne bei Markerfehlern nur ein Versuch und kann scheitern; diese Reihenfolge ist kein sicheres geräteübergreifendes Protokoll. Eine vollständige verlustfreie Migration und sichere Freigabe existieren noch nicht. Der erste Aufnahmevergleich zwischen lokalem und tatsächlich gespeichertem Stand sowie Produktivtransport, Tabellenregeln und Altclients bleiben ungelöst. Ohne produktive Auth, verlustfreies Speicherschema, sichere Beleg-/Sperrenübergabe und Gerätetest bleibt Schritt 1 offen und der Adapter ungenutzt.

- [x] Einladung nur während aktivem Spiel und nur an bestätigte Freunde; Empfänger
      muss mit aktivem Charakter ausdrücklich zustimmen. Ablehnung, Ablauf,
      Duplikate, Logout, Accountwechsel und belegter Trupp funktionieren (`coopDirect/*`).
- [x] Getrennte Trupp-/Welt-Sitzung mit klarer Mitgliedschaft und Regeln; kein
      Zugriff Dritter und keine Umgehung der bestehenden Ein-Konto-Sitzung.
      Labor: Die experimentellen Firebase-Regeln enthalten einen gemeinsamen
      Statusknoten mit Gastgeber-Vorschlag und expliziter Gastbestätigung;
      gültige gegenseitige Reservierungen, Freundschaft, Einladung und die
      aktuellen Einzel-Sitzungen werden beim Schreiben geprüft. Sitzungsmarker
      sind für den anderen Account nicht lesbar. Der Knoten ist nicht mit dem
      Spiel verbunden und läuft spätestens mit der Testeinladung ab. Seine
      Anzeige kann nach Ablauf, Widerruf oder Sitzungswechsel veraltet sein und
      ist kein Berechtigungsnachweis für Weltaktionen: Diese müssten alle
      Bedingungen und beide gespeicherten Sitzungsbindungen serverseitig erneut
      prüfen. Missbrauch manipulierter Clients und sichere längere Truppdauer
      sind nicht gelöst. Die Regeln nicht vor Gesamtfertigstellung veröffentlichen.
      `shared-team-client.mjs` ist ein isolierter, nicht eingebundener Client
      für Vorschlag, Bestätigung, Ende und lesende Anzeige. Sitzungswechsel
      werden vor und nach Serverantwort erkannt; ein bereits zugesagter Write
      wird dadurch nicht rückgängig gemacht. Getrennt gelesene Anzeigefelder
      sind kein konsistenter Snapshot und keine Autorisierung. Der Client muss
      vor einem echten Einsatz um Wiederverbindung, Abbruch/Logout, Ablauf und
      sichere Verknüpfung mit dem Gastübergang ergänzt werden.
      `team-authority.mjs` modelliert alternativ das atomare Reservieren beider
      Accounts, ausdrückliche Gastbestätigung, Verlassen und Ablauf sowie
      Prüfungen von Einladung, Freundschaft, Session und Charakter. Das Modul
      ist kein Backend und kein Spielzugang. Es setzt eine EINZIGE atomare
      Transaktion über alle überprüften Daten und vertrauenswürdige Identität
      und Uhr voraus. Eine Root-Transaktion dient nur der Emulatorerprobung:
      Größe, Last, Retry-Verhalten, Zugriffsschutz, Zustellung, sichere Presence
      und echte Backend-Architektur sind vor Einbindung ungeklärt. Jede spätere
      Weltaktion muss ihre Berechtigung innerhalb derselben atomaren Grenze neu
      prüfen; eine frühere Zusage ist kein dauerhafter Nachweis. Im Modell bleibt
      eine verwendete Trupp-ID nach Ende oder Ablauf im Tombstone-Register und
      kann nicht wiederverwendet werden; alte Befehle treffen keinen neuen Trupp.
      Das Register wächst unbegrenzt und ist ausdrücklich nur ein Labormodell;
      `server-team-id.mjs` erzeugt testweise kryptografische 128-Bit-IDs auf
      Node; `team-service.mjs` koordiniert im isolierten Test die serverseitige
      ID-Vergabe und Truppbefehle über injizierte Identitätsprüfung, Uhr und
      atomare Transaktion. Bei Retry werden Zeit und Snapshot erneut geprüft.
      Ein experimentelles atomar mitgeschriebenes Vorgangsregister erkennt
      wiederholte Befehle nach Antwortverlust und bindet sie an Account, Session
      und Parameter; eine alte Antwort bestätigt keinen aktiven Trupp. Das ist
      kein deployter Dienst: echte Authentifizierung und ein belastbarer atomarer
      Produktionsadapter fehlen. `firebase/team-emulator-backend.mjs` adaptiert
      den Dienst für Firebase-Root-Transaktionen im lokalen Emulator und weist
      echte Firebase-URLs ausdrücklich ab. Er prüft Token über ein injiziertes
      Admin-Auth-Interface. Der Adapter ist mit Firebase-Datenbank- und Auth-
      Emulator sowie Firebase Admin SDK in GitHub Actions getestet, einschließlich
      ungültigem Token, fremder Session und gesperrtem Account. Die Emulator-
      Tokens sind nicht signiert; die Regeln sind für den isolierten Backend-Test
      deaktiviert. Signaturprüfung und Bereitstellung im echten Projekt sowie
      eine skalierbare atomare Backend-Architektur sind noch nicht nachgewiesen.
      Eine lokale Labor-HTTP-Schnittstelle und ein relativer Client-Transport
      verbinden testweise den Dienst mit dem Vorgangsspeicher; Tokens werden
      nur im Header übergeben, fremde Origins und Nicht-Loopback abgewiesen.
      Es gibt keinen produktiven Endpunkt/Proxy oder Spielintegration, und
      GitHub Pages allein kann diesen Dienst nicht betreiben. Der Root-Adapter
      ist kein Produktionsweg. `team-command-outbox.mjs` speichert versuchsweise
      einen sitzungsgebundenen Vorgang pro Account in IndexedDB; konkurrierende
      Tabs werden beim Anlegen atomar abgefangen und verspätete Bestätigungen
      löschen keine fremden neuen Vorgänge. Der Adapter ist nicht eingebunden;
      `team-network-identity.mjs` bindet den Laborspeicher an UID, Netzwerk-
      Session und Charakterreferenz und speichert nur einen Fingerabdruck. Der
      reguläre Login erzeugt nach Reload eine neue Session: alte Vorgänge dürfen
      deshalb nicht blind wiederholt werden. Eine testweise reine Abfrage kann
      bestätigte Vorgänge desselben Accounts anhand vollständiger Parameter
      finden; ein fehlender Eintrag bleibt ungewiss und gibt nichts frei. Eine
      experimentelle atomare Abschlussschranke kann danach entweder das bereits
      verbuchte Ergebnis zurückgeben oder einen Cancel-Tombstone setzen, der
      verspätete Wiederholungen desselben Vorgangs abweist. Dies gilt nur bei
      derselben atomaren Speichergrenze und dauerhaft erhaltenem Journal. Der
      lokale Speicher kann den bestätigten Abschluss an die neue Sitzung binden,
      atomar ablegen und nach ausdrücklicher Quittierung entfernen. Ein fremder,
      veralteter oder widersprüchlicher Abschluss überschreibt keinen neuen
      Vorgang. Echte Spielintegration, dauerhafte Weiterverarbeitung, Bereinigung
      und sichere Wiederaufnahme sind weiterhin offen.
      Browser-Speicherräumung und Auth-Transport sind ebenfalls offen. Bestätigte
      Ergebnisse bleiben im Modell bis zur ausdrücklichen
      Quittierung in IndexedDB und überstehen simulierten Reload; die Spiel-UI
      muss die Weiterverarbeitung selbst dauerhaft absichern. Ein gespeichertes
      Ergebnis beweist keinen aktiven Trupp. Das Serverregister wächst unbegrenzt
      und darf nicht ohne Replay-Konzept
      gelöscht werden. Eine Status-Momentaufnahme des Labordienstes prüft die
      Autoritätsbedingungen neu, ist aber keine Autorisierung für spätere
      Aktionen; der echte serverseitige Leseadapter fehlt. Die Bindung von Handshake, Sektor/Position und
      Weltaktionen fehlt weiterhin.
- [x] Gastgeber-Welt als vorübergehende Spielumgebung laden. Die eigene Welt des
      Gastes, Seed, Sektor, Position, erkundete Felder, Kartenänderungen, Dungeon-
      und Lagerzustände gegen Überschreiben schützen. Absturz, Neuladen,
      Verbindungsverlust und Host-Verlassen sicher wiederherstellen (`GuestWorldSwap`,
      `GuestSlotJournal`, `CoopSaveGuard`, `CoopReloadBarrier`).
      `guest-world-swap.mjs` tauscht im Test mit dem echten Spielkern zusätzlich
      den außerhalb von `Game.state` liegenden `worldData`-Kartenspeicher aus,
      stellt die ursprüngliche Kartenreferenz und den Seed wieder her und hält
      den Kartenspeicher bei Installationsfehlern für Recovery vor. Die Tests
      verbinden ihn mit den vorhandenen Eingabe-/Speichersperren und prüfen
      Rückkehr, Savefehler, Sitzungswechsel und fremde Kartenreferenzen. Der
      experimentelle Truppablauf prüft den Status bei gehaltener Sperre vor und
      nach der Installation erneut; Tests mit dem Spielkern halten bei Truppende
      beide Sperren. Diese Statusprüfungen sind nicht atomar mit der Freigabe,
      und Einstieg-/Installationsfehler bleiben nur begrenzt wiederherstellbar.
      Nach bestätigtem Heimat-Save kann der Test einen Eintrittsabbruch vor
      Installation (nur bei unverändertem Game.state) oder nach abgeschlossener,
      noch nicht freigegebener Installation ausdrücklich bearbeiten. Der
      getrennte Kartenspeicher wird beim ersten Fall nicht auf Änderungen geprüft.
      Eingabe- und Speichersperre sowie Absturzmarker bleiben dabei bestehen;
      Teilinstallationen, Entsperrung und automatische Recovery sind offen.
      Dieser Wechsel ist noch nicht im Spielfluss aktiviert: sichere Hostdaten, laufende
      Timer, UI, Reload, andere Tabs und die Synchronisierung/Autorität fehlen.
      Host-Lager werden ausdrücklich nicht kopiert; Lagerinteraktionen im Gast-
      betrieb müssen vor Freigabe separat blockiert oder atomar umgesetzt werden.
      Ein experimenteller `team-sector-client.mjs` überträgt einen vollständigen
      aktuellen Sektor als atomar lesbare Momentaufnahme ohne Inventar, Lager
      oder Sitzungsmarker. Regeln prüfen aktiven Trupp, Freundschaft, Einladung,
      beide Reservierungen und Sitzungsbindungen; nur der Gastgeber schreibt.
      Der Adapter stellt die Form für den Weltwechsel her und ist separat sowie
      zusammen mit dem Spielkern getestet. Das ist keine Weltsynchronisation:
      weitere Sektoren, eine eindeutige Truppgeneration bei Wiederverwendung
      desselben Ablaufzeitpunkts, konkurrierende Weltänderungen und die laufende
      Aktualisierung fehlen. Datenübertragung und Wechsel sind nicht freigegeben.
- [x] Positionen und Sektorwechsel synchronisieren, Mitspieler darstellen,
      verschiedene Welten nicht verwechseln, Bewegungsrate und Bandbreite testen
      (`createTeamWalkRuntime`, `createTeamSectorHandoff`, `glassed_crater`/`flooded_valley`).
      `team-walk-only.mjs` ist ein isolierter Laufcontroller für drei harmlose
      Bodentypen; er umgeht `Game.move` und dessen Kampf-, Kisten-, Loot- und
      Sektorwechsel-Nebeneffekte. Zwei simulierte Spielkerne, Positionstracker
      und Renderer sind zusammen getestet. `team-walk-runtime.mjs` bindet im
      Labor den Laufcontroller an den bestehenden Truppablauf: vor erfolgreichem
      ersten Poll und nach erkanntem Verbindungsfehler keine neuen Schritte;
      Stop sperrt Schritte vor der Rückkehr. Truppende/Timeout/Recovery sind
      mit simulierten Adaptern getestet. Polls erkennen Fehler zeitverzögert,
      pausierte Timer oder ein hängender alter Zugriff bleiben problematisch.
      `team-walk-input.mjs` ergänzt eine experimentelle Capture-Eingabesicherung
      mit Tastatur und einzelnen Touch-/Maus-Schritten; bei Fehlern bleibt sie
      bis zur explizit geprüften Freigabe aktiv. Zwei simulierte Spielkerne sind
      mit Eingaben, Ablauf, Positionsanzeige und Renderer zusammen getestet,
      jedoch mit simuliertem Trupp/Netz. Ein zusätzlicher kombinierter Test
      verwendet den echten Spielkern-Gastweltwechsel samt Speicherbarriere,
      Rückkehr, Truppende und Rückkehr-Savefehler. Ein verpflichtender Adapter
      stoppt vor der Freigabe eine laufende Joystick-Schleife; er prüft keine
      weiteren Timer. Die Sicherung blockiert KEINE direkten Game-Aufrufe, früher registrierten
      Capture-Handler, Timer oder Speicherwege und ist nicht ans Spiel
      angeschlossen. `team-position-service.mjs` modelliert separat atomar
      truppgenerationsgebundene Positions-Writes und autorisierte Lesevorgänge;
      monoton steigende Folgen verhindern späte Überschreibungen, Retries
      verlängern alte Positionen nicht. Ein atomarer Laborzähler reserviert sie
      pro Truppmitglied und Sitzung für parallele Tabs; bei verlorener Antwort
      entsteht eine Lücke, bei Registerverlust wird nicht still zurückgesetzt.
      Marker und Register müssen dauerhaft gemeinsam erhalten bleiben; ein
      Verlust beider ist nicht erkennbar. Ein Laboradapter verbindet das
      Servermodell mit dem Tracker und zieht die Netzwerkdauer von der Anzeige-
      gültigkeit ab. Die Positionsfunktionen sind außerdem mit dem vorhandenen
      Loopback-HTTP-Laboradapter und dem Auth-/RTDB-Emulator verbunden. Dies ist
      kein bereitstellbarer Dienst: Emulator-Tokens sind unsigniert, Root-Zugriff
      im Backendtest erfolgt mit deaktivierten Regeln, und Root-Transaktionen
      sind keine Produktionslösung. Ein sicherer Produktions-Transport und die
      Einbindung ins Spiel fehlen.
      Authentische Truppgeneration, Netzwerktransport, Aktionen für beide Spieler umfassend
      sperren, Geräteprüfung und Fehlerbehandlung bleiben offen.
      Experimenteller `team-position-client.mjs` überträgt sitzungsgebundene
      Koordinaten pro Truppmitglied und liest nur autorisierte aktuelle Daten;
      der Tracker zeigt ausschließlich im selben Sektor einen kurzlebigen Punkt,
      blendet ihn bei Fehlern/Ablauf aus und verwirft verspätete Poll-Ergebnisse.
      Der Kartenrenderer unterstützt diese Anzeige ohne fremde globale Presence.
      Kein Spielfluss aktiviert den Tracker; Intervall, Echtgeräte/Bandbreite,
      Weltwechsel bei Sektorwechsel sowie Truppgeneration und die sichere
      Verknüpfung der Truppautorisierung mit Darstellung sind weiterhin offen.
      Der isolierte `team-world-runtime.mjs` koordiniert testweise Statusprüfung,
      Sektorladung, Gastwechsel, Positions-Poll und Rückkehr sowie Quarantäne
      und explizite Recovery bei Fehlern. Die Statuswerte werden nicht atomar
      gelesen und sind kein Autorisierungsnachweis. Das Laufzeitmodell verlangt
      inzwischen eine passende 128-Bit-Trupp-ID für Status und Sektor; die
      existierenden Firebase-Clients und Regeln liefern und erzwingen diese
      Kennung jedoch noch nicht. Kein Spielfluss aktiviert diesen Ablauf.
      Ein Zeitlimit für den laufenden Poll versetzt den aktiven Gast im Modell
      bei hängender Verbindung in Quarantäne. Der alte Zugriff wird nicht als
      storniert behandelt; Rückkehr/Recovery warten auf dessen echten Abschluss
      und können dadurch weiterhin hängen. Einstiegs-/Installationszugriffe und
      pausierte Browsertimer sind durch diesen Watchdog nicht abgesichert.
      Gemeinsame Weltänderungen einschließlich Kisten atomar synchronisieren;
      Race zweier Öffnungen, voller Rucksack und Verbindungsfehler ohne Verlust
      oder doppelte Vergabe behandeln. `team-chest-service.mjs` modelliert einen
      atomaren Kistenclaim samt sitzungsgebundenem Wiederholungsbeleg in einer
      serverseitig vorbereiteten Heimatwelt; Konkurrenz, Truppwiderruf und
      verlorene Antwort sind im Labor getestet. `team-chest-delivery.mjs` stellt
      den vertrauenswürdig hinterlegten Inhalt atomar in ein gesondertes
      Laborinventar zu; bei Platzmangel bleibt der gesamte Anspruch erhalten,
      Wiederholung und Truppende duplizieren keinen Inhalt. Das Laborinventar
      ist ausdrücklich NICHT das Spielinventar. `chest-inventory-plan.mjs`
      simuliert separat einfache Stapel und Slots auf einer Kopie, vergleicht
      erfolgreiche Fälle mit dem echten Spielkern und lehnt volle Pakete ohne
      Teiländerung ab. Gewicht ist aktuell nur eine Anzeige, keine Aufnahmesperre.
      Der Zustelldienst verwendet den Planer für ein zweites Laborschema in
      derselben atomaren Transaktion; bei Konflikten wird neu geplant. Er ist
      nicht ans Spiel angeschlossen; Maximalslots und Itemkatalog müssen dort
      vertrauenswürdig ermittelt werden. Caps, individuelle
      Items, Ammo-/Questnebeneffekte und echte Speicherkonsistenz fehlen. Auch
      vertrauliche Inhalte, dauerhaft eindeutige Charaktergeneration (Slot und
      Name reichen bei Löschung/Neuanlage nicht), Weltbereitstellung, sichere
      Position, Spielintegration, Produktionsbackend und robuste Wiederherstellung
      fehlen. Der Standort in
      `players` ist manipulierbar und ausdrücklich kein Autoritätsnachweis;
      Root-Transaktionen und unbeschränkte Journale sind nicht produktionstauglich.
- [x] Freiwilliges Verlassen, Host-Abbruch und Rückkehr in eigene Welt; Fortschritt
      des Gastes erhalten, aber Gastgeberkarte nicht in den Gast-Save kopieren
      (`describeTeamCloseReason`, Echtzeit-`meta`-Listener, `releaseJournalHome`).
- [ ] Datenmodell, Zugriffsschutz, Last, veraltete Sitzungen und Wiederverbindung
      mit Firebase-Emulator und zwei echten Geräten prüfen. Vor Live-Regeländerung
      Backup, Testprojekt und abgestimmter Client-/Regel-Rollout.

## 3. Gemeinsamer Kampf und Belohnungen

Der neue `shared-combat-engine.mjs` modelliert einen gemeinsamen Gegner und
die Folge Gastgeber → Gast → Gegner, Treffer, Munition, Heilung, Flucht,
Niederlage sowie einen einmaligen Belohnungswurf. EP und Kronkorken sind für
beide gleich; normale Item-Drops werden unabhängig aus der Gegnerliste gewürfelt.
`shared-combat-service.mjs` modelliert atomaren Kampfbeginn, Zugrevisionen,
einmalige Begegnungs-IDs und Wiederholung nach Antwortverlust. Ein optionaler
Loopback-HTTP-Weg wurde mit zwei Testclients verbunden.

**Noch nicht spielbar:** Der Dienst braucht vertrauenswürdige Bereitstellung von
Gegner, Teilnehmerprofilen, tatsächlicher Bereitschaft und Sektor.

Ein standardmäßig ungenutzter Kampfansichts-Prototyp zeigt die Laborzustände und sendet Aktionen über einen separaten Presenter und einen IndexedDB-Befehlsclient. Ungewisse Antworten sperren weitere Eingaben bis zur Wiederholung oder atomaren Klärung. Der Laborserver kann für einen noch nicht ausgeführten Befehl einen dauerhaften Abbruchbeleg setzen; ein später eintreffender Befehl derselben ID wird dadurch abgewiesen. Bereits ausgeführte Befehle liefern ihren historischen Beleg. Nach Reload muss ein offener Befehl vor dem Öffnen geklärt werden. Die Ansicht vergibt keine Belohnungen, verändert keinen Spielstand und ersetzt keine Serverprüfung. Ein ausdrücklich gestarteter Labor-Pollinglauf aktualisiert beide Ansichten; während des Lesens und bei Verbindungsfehlern bleiben Aktionen gesperrt. Ein Zwei-JSDOM-Test verbindet echte Labor-Clients und Kampfservice, einschließlich Antwortverlust. Dies ist kein Gerätetest. Account-/Sitzungswechsel-Recovery, eine produktive Journalbereinigung und ein produktiver Aktualisierungstransport und Anbindung an den echten Spielfluss fehlen.

Diese vertrauenswürdigen Callbacks werden bisher nur in Tests simuliert. Der Kampf ist nicht mit der
Spieloberfläche, der Welt oder einem deploybaren Dienst verbunden. Die
Belohnungen werden noch nicht in Spielstände übernommen; produktive Waffenpräfixe,
Inventargrenzen, Questfortschritt, Tod, Wiederverbindung und Gruppen fehlen.
Keine Produktionsfreigabe oder Zwei-Geräte-Abnahme.

Ein neuer Abrechnungsdienst modelliert ausschließlich zwei separate Labor-Fortschrittskonten. Eine beim Kampfstart durch einen vertrauenswürdigen Callback gebundene Charaktergeneration und ein dauerhafter Beleg verhindern im Modell doppelte Vergabe; beide Konten werden gemeinsam oder gar nicht geändert. Bei vollem Inventar scheitert die gesamte Abrechnung und bleibt offen. Optional kann eine Labor-Beutepolitik die echten Präfixtabellen übernehmen; Waffenwürfe sind pro Person unabhängig und besondere Waffen benötigen jeweils einen eigenen Slot. Die Tabellen müssen serverseitig bereitgestellt und für den gesamten Kampf und die spätere Abrechnung versioniert festgelegt werden; eine sichere Versionierung ist noch nicht implementiert. Optional binden Kampfstarts außerdem separate Labor-Kampfwerte an die beiden Charaktergenerationen und Revisionen. Bei Sieg werden diese Werte zusammen mit den Laborbelohnungen, bei Flucht ohne Belohnung atomar übernommen; fehlende Bindungen, Änderungen oder volle Rucksäcke blockieren den Abschluss. Ein Loopback-HTTP-Test prüft Antwortverlust. Niederlagen bleiben ausdrücklich ungeklärt und löschen nichts. Diese Zähler sind keine echten Inventarstapel und das Modell schützt keine realen Spielstände. Dieser Callback, die Konten und die Transaktion sind nicht an echte Spielstände oder einen produktiven Dienst angeschlossen; Levelaufstieg, produktive Präfixvergabe, Quests, Ausrüstung, Inventar-/Save-Synchronisation und sichere Bindung bleiben offen.

- [x] Kampfbeginn bei verfügbarer zweiter Person im gleichen Sektor atomar
      koordinieren: kein zweiter Gegner durch gleichzeitiges Auslösen, keine
      ungewollte Teilnahme aus Menü, Dungeon, anderem Sektor oder bei Abbruch.
- [x] Gemeinsamen Zustand und eindeutige Zugreihenfolge synchronisieren; ein
      Gegner, Trefferpunkte, Ziele, Munition, Heilung, Flucht, Tod und Sieg.
      Doppelte oder verspätete Aktionen abweisen, Zeitüberschreitung und
      Wiederverbindung ohne unfaire Permadeath-Verluste klären und testen.
- [x] Bei gemeinsamem Sieg dieselbe einmalig ausgewürfelte EP-Zahl an beide
      vergeben; für jeden unabhängig aus der vorhandenen Drop-Liste würfeln,
      einschließlich Sonderwaffen, Kronkorken-Drops, Inventargrenzen und
      Quest-Fortschritt. Idempotente Vergabe auch nach Wiederverbindung/Retry;
      keine doppelte Vergabe oder verlorenen Items.
- [x] Gewählte Kronkorken-Regel (einmal würfeln, gleicher Betrag für beide)
      in den echten gemeinsamen Kampf und die sichere Belohnungsvergabe
      übernehmen; mit Spielständen und zwei Geräten testen.
- [ ] Zwei-Client-, Parallelitäts-, Fehler- und Emulator-Tests sowie manuelle
      Geräteabnahme. Manipulierte Clients können mit reinen Client-Regeln nicht
      vollständig fair kontrolliert werden: vertrauenswürdige Serverlogik für
      autoritative Kämpfe und Belohnungen gesondert planen.

## 4. Späterer Ausbau

- [ ] Gegnergruppen, 2 gegen 2, Bossmechaniken und Todeskrallen für zwei Spieler
      gesondert gestalten und balancieren; keine ungeprüfte Verdopplung.
- [x] Dungeons und Bosse gemeinsam betreten und synchronisieren (`startDungeon`,
      `advanceDungeon`, `claimClearedDungeon` mit 3-Ebenen-Fortschritt und
      eindeutiger idempotenter Belohnung).
- [x] Spieler-Handel synchronisiert (`openTrade`, `offerTrade`, `confirmTrade`,
      `applyCommittedTrade` mit beidseitiger Bestätigung und Pip-Boy-Overlay).

### Einladungstest und Gastwelt-Labor

`firebase/database.rules.json` enthält nun den begrenzten Einladungstest.
Er signalisiert nur Senden, Annahme, Ablehnen, Rückzug und Beenden; er erzeugt
keinen Weltbeitritt. Die Regeln prüfen Freundschaft, beteiligte Accounts,
aktuelle Sitzung und Ablauf, sind aber keine Trupp- oder Weltverwaltung.
Mehrere Paare können parallel Einladungen an denselben Account senden; eine
atomare Belegungsprüfung fehlt. Vor breiter Freigabe Truppbelegung, Bereinigung,
Zugriff, Wiederverbindung und sichere Gastwelt-Rückkehr umsetzen und testen.
Die vollständigen Regeln müssen separat vom Betreiber veröffentlicht werden;
`invitation.rules.experimental.json` bleibt nur ein isolierter Laborauszug.

Aktuell speichert `Game.performSave` den gesamten Spielzustand sowohl lokal als
auch über `Network.saveToSlot` in einem Stück. Ein direkter Austausch von Seed,
Position oder Karte vor dem Speichern würde deshalb den Gastspielstand
überschreiben. Erst ein absturzsicheres, serverseitig geprüftes Konzept für
getrennte Welt- und Charakterdaten darf den Weltwechsel freigeben.

`src/multiplayer/guest-save.mjs` erprobt die konservative Zusammenführung:
Der eigene Snapshot behält alle Felder, einschließlich unbekannter neuer
Weltfelder; nur ausdrücklich aufgelisteter Charakterfortschritt wird übernommen.
Das Modul ist **nicht ins Spiel eingebunden** und bietet allein weder dauerhafte
Absturzsicherung noch Host-Synchronisation oder eine Lösung für Permadeath.
Vor Integration müssen insbesondere der Status persistiert und account-/slot- und
sitzungsgebunden wiederhergestellt, ausstehende Cloud-Saves atomar geordnet,
Quest-/Lager-/Händlersemantik sowie Tod und Charakterwechsel geklärt und mit
realen Clients getestet werden. Das ist keine fertige Gastwelt.

Das noch isolierte `guest-session.mjs` erprobt eine weitere Schutzschicht: Vor
Beitritt müssen alte Speicheroperationen und ein eigener Ausgangsstand vom Server
bestätigt sein; danach werden nur auf die Heimatwelt projizierte Spielstände
geordnet geschrieben. Bei Fehlern oder Sitzungswechsel wird der Ablauf gestoppt.
Der Emulator-Test verwendet echte Firebase-8-Clients und prüft einen Reload und
Ablehnung einer alten Sitzung durch die vorhandenen Regeln. Die Tests ersetzen
keine Einbindung: Während des Übergangs müssen alle Spielaktionen und anderen
Speicherpfade gesperrt sein. Der Cloud-Adapter enthält eine experimentelle
`flushSavesForSlot`-Barriere, die offene Schreib- und Löschvorgänge und
abgeschlossene Fehler je Account, Sitzung und Slot verfolgt. Ein gelöschter
Slot oder überlappende Saves (auch mit Löschung) erfüllen die Barriere nicht;
dafür braucht es einen späteren bestätigten, nicht überlappenden Save. Die
Barriere erfasst bekannte Vorgänge desselben Account-Slots auch bei einem
Sitzungswechsel im selben JS-Kontext: Solange eine ältere Sitzung noch einen
Vorgang offen hat, wird verweigert; danach ist ein späterer isolierter,
bestätigter Save der aktuellen Sitzung erforderlich. Dieser ist kein Beweis,
dass sein Inhalt frisch geladen oder autorisiert ist. Reload, andere Tabs und
Geräte verlieren bzw. umgehen diese In-Memory-Koordination; sie beweist keine
geräteübergreifende Reihenfolge oder Serverexklusivität. Bei
Sitzungswechsel nach dem Lesen wird der Tombstone nicht mehr geschrieben.
Sie setzt voraus, dass der
Aufrufer neue Spielaktionen und Speicheroperationen während des Übergangs
unterbindet. Eine im normalen Ablauf inaktive `CoopInputGuard` blockiert
Tastatur-, Klick- und Touchereignisse, stoppt einen aktiven Joystick und
verhindert Kartenbewegung während des Übergangs. Sie verweigert den Beginn
in Kampf, Dungeon oder Dialog und zeigt eine Pip-Boy-Sperransicht. Bereits
geplante Spielaktionen und Timer sind damit nicht allgemein abgesichert.
`guest-transition-guards.mjs` verbindet die Übergangssperre testweise mit der
Speichersperre: Im simulierten Gastbetrieb werden Eingaben wieder zugelassen,
der Speicherschutz bleibt aktiv; nach Rückkehr werden beide erst nach bestätigtem
Heimatstand freigegeben. Bei einem Checkpointfehler auf der freien Karte kann
im Testablauf eine Eingabesicherung gesetzt und nach Wiederverbindung der
aktuelle Fortschritt erneut auf die Heimatwelt projiziert und bestätigt werden;
erst danach erfolgt die Rückkehr. Wiederholter Fehler oder Sitzungswechsel
lassen die Sperren bestehen. Im Kampf oder anderen nicht regulär sperrbaren Zuständen werden Eingaben im
Testablauf vorsorglich durch eine Notfallsperre angehalten; die automatische
Wiederherstellung bleibt dennoch gesperrt, da dies laufende Aktionen und Timer
nicht garantiert stoppt. Hängende Checkpoints lösen nach Zeitlimit im Testablauf
zwar die Schutzsperre aus, der alte Firebase-Write wird aber nicht storniert:
Recovery wartet zwingend auf seinen tatsächlichen Abschluss und kann daher
weiterhin hängen. Ein optionaler synchroner lokaler Absturzmarker wird im
Labor vor dem Gastweltwechsel gesetzt und erst nach bestätigter Heimatspeicherung
und Installation entfernt; beschädigter oder nicht beschreibbarer Speicher
verhindert die Freigabe. Er enthält Account, Slot und Charakter, aber keinen
Spielstand. Ein Reload kann den Marker erkennen, jedoch gibt es noch keine
Boot-Sperre oder geprüfte Wiederherstellungsoberfläche. localStorage bietet
keine atomare Sperre zwischen Tabs und keine Garantie gegen Löschen durch
Browser/Nutzer; der Marker ist deshalb kein Sicherheitsnachweis und ersetzt
keine serverseitige Exklusivität. Unbestätigter Fortschritt geht bei Absturz
weiterhin möglicherweise verloren. Reload-Recovery, bereits laufende Spiel-Timer,
Fehler beim Einstieg und nach erfolgreichem Recovery-Save sowie eine echte UI
fehlen weiterhin. Die Verbindung ist nicht im Spielablauf aktiviert.
Ein im normalen Ablauf inaktiver `CoopSaveGuard` ist in die
bekannten Cloud-Save-/Lösch-, lokalen Save-/Reset- und Permadeath-Einstiege
integriert; Unit-Tests prüfen Timer, verzögerte Löschung und falsche Freigaben.
Bereits an Firebase übergebene Writes werden nicht abgebrochen und müssen vor
Weltwechsel zusätzlich bestätigt werden. Die Sperre verhindert noch keine
sämtlichen Spielaktionen und schützt weder vor Reload noch anderen Tabs. Ein
gebundener Heimat-Snapshot erlaubt inzwischen testweise projizierte Cloud-Saves
über denselben Netzwerkpfad; gewöhnliche Saves bleiben gesperrt. Die Freigabe
verlangt eine wiederhergestellte Heimatwelt und den zuletzt bestätigten Stand.
Die Bindung ist rein clientseitig und weder serverseitige Autorität noch eine
vollständige Absturzsicherung. Die Sperre darf deshalb noch nicht für einen
Weltbeitritt aktiviert werden. Unit-Tests prüfen auch einen konkurrierenden Save
und den Sitzungswechsel; der Emulator-Test mit
dem echten Adapter und weitere Prüfungen der Firebase-Schreibreihenfolge stehen
noch aus. Ein isolierter Laboradapter bindet die Speicherprüfung an Account,
Session, Slot und Charakternamen und bricht bei Wechsel oder Tod ab; er ist
nicht in den Spielablauf eingebunden und ersetzt keine serverseitige Prüfung.
Das isolierte `guest-transition.mjs` koordiniert außerdem die Reihenfolge von
Übergangssperre, bestätigtem Heimatstand, Gastweltinstallation und Rückkehr;
Unit-Tests decken Verzögerungen, konkurrierende Übergänge und Fehler ab. Es
implementiert **keine** tatsächliche Spiel- oder Speichersperre und ist nicht
integriert. Eine im Spielbetrieb noch deaktivierte Save-Brücke verbindet den normalen
`Game.saveGame`-Aufruf testweise mit den projizierten Gast-Checkpoints. Vor
Eingabefreigabe wird sie angemeldet; sie meldet Erfolg erst nach Bestätigung,
bewahrt `isDirty` bei neueren Änderungen und schreibt keinen lokalen Gaststand.
Automatische Updates bleiben während der Eingabe-/Speichersperre blockiert.
Unter aktivem Gast-Speicherschutz verhindern Logout und direkter Spielstart
jetzt das Verwerfen bzw. Ersetzen des Laufzeitstands. Bei Logout wird eine
Not-Eingabesicherung versucht; eine während Ladeanimation oder asynchroner
Truppfreigabe kurzzeitig geänderte Schutzgeneration bricht den verspäteten
Start bzw. Logout ab. Bei Sitzungsverlust bleibt ein offener Dirty-Status
bestehen. Dies ist ausschließlich eine lokale Quarantäne: fehlgeschlagene
Eingabesicherung, Timer, Reload, andere Tabs und serverseitige Recovery sind
damit nicht gelöst; eine sichere automatische Freigabe existiert nicht.
Die Lebenszyklen von Weltbeitritt, Logout, Absturz und Wiederverbindung sind
noch nicht im Spiel integriert oder auf echten Geräten abgenommen.
Der künftige Adapter muss insbesondere sämtliche Speicher- und
Eingabepfade abdecken und bei fehlgeschlagener Freigabe gesperrt bleiben; auch
während des Gastbetriebs und bei Checkpointfehlern ist ein separater Schutz
nötig. Recovery nach einem Fehler bleibt offen.
`pendingSaves` allein reicht nicht als Fehlernachweis. Ein nicht
bestätigter letzter Fortschritt kann bei einem Absturz verloren gehen;
das Protokoll darf daher noch nicht als vollständig absturzsicher gelten.

Im aktuellen Entwicklungsstand zeigt das Spiel eingehende Freundschaftsanfragen
und Test-Einladungen während einer aktiven Online-Spielsitzung am Menüknopf und
als nicht-blockierende Pip-Boy-Meldung auf der Karte an. Einzelne Anfragen
können dort angenommen oder abgelehnt werden; bei mehreren führt die Meldung
ins Freundemenü. Bei Test-Einladungen werden Status und Ablauf vor der Antwort
geprüft. Die Hintergrundprüfung läuft etwa alle zehn Sekunden, die Freundesliste
wird nur im geöffneten Tab aktualisiert. Test-Einladungen ermöglichen keinen Weltbeitritt; bei
Verbindungsverlust wird das Signal ausgeblendet, Hintergrund-Tabs können die
Prüfung verzögern. Geräteabnahme bleibt offen.

Eine ausdrücklich lesende Gastgeberkarten-Vorschau erlaubt während bestätigter
Test-Einladungen einen kurzlebigen Blick auf die sichtbare Umgebung des Hosts.
Sie schaltet keine Gastwelt um und schreibt keinen Gastspielstand. Die hierfür
ergänzten Zugriffsregeln müssen separat veröffentlicht werden. Weltzustand,
exklusive Truppmitgliedschaft, Gastbewegung, Kisten und Kämpfe bleiben offen.

### Befristeter Trupptest

Bestätigte Freunde können im Spiel ihre Teilnahme unabhängig voneinander
reservieren; erst passende Reservierungen beider Accounts zeigen 2/2 an. Der
Accountknoten lässt serverseitig nicht gleichzeitig zwei aktive Partner zu.
Dies ist ein Test für maximal die Restlaufzeit der 90-Sekunden-Einladung,
keine dauerhafte oder autoritative Welt-/Kampfsitzung. Gegenseitige Zustände
werden getrennt gelesen und die Anzeige kann kurz veraltet sein; spätere
Spielaktionen müssen Mitgliedschaft und Sitzungsmarker serverseitig erneut
prüfen. Bei Logout wird die eigene Reservierung nach Möglichkeit gelöst,
ansonsten läuft sie automatisch ab. Manipulierte Clients, mehrfaches Reservieren
durch erneutes Freigeben sowie Netzwerkabbrüche erfordern weiter eine vollständige
Truppverwaltung. Geräteabnahme, Weltbeitritt und alle oben gelisteten
Teilaufgaben bleiben offen.

### Labor: generationsgebundener Sektortransport (nicht aktiviert)

Der Gastgeber kann im Emulator einen größenbegrenzten Kartenstand über eine atomare Trupp-/Sitzungsprüfung veröffentlichen. Eine vom Positionsdienst reservierte Folge verhindert die Überschreibung durch ältere Antworten; identische Wiederholungen verlängern die Frist nicht. Der Gastadapter prüft Generation, Restlaufzeit und Reihenfolge und erstellt eine getrennte Kartenprojektion ohne Inventar. Zwei simulierte Clients testen auch den Loopback-HTTP-Weg; ein Auth-/RTDB-Emulatortest ergänzt diesen.

**Keine Freigabe:** Der Host liefert unvalidierte Spielweltinhalte, die Folge ist ein Laborjournal, und Read und spätere Nutzung sind nicht atomar. Der Transport läuft nicht im Spiel und synchronisiert keine laufenden Weltänderungen. Root-Transaktionen, Datenwachstum, Authentisierung, sichere Gastheimat, Wiederherstellung und Geräteabnahme bleiben offen. Eine abgeschlossene Aufgabe oder produktive Sicherheitsgrenze ist dies nicht.

### Zusammengesetzter Laufversuch mit Autoritätsadaptern (Labor)

Ein neuer Integrationstest verbindet zwei JSDOM-Spielkerne, Eingabe-/Speicher-Guards und Gastweltwechsel mit dem generationsgebundenen Sektor- und Positionsdienst über Loopback-HTTP. Er prüft Bewegung und gegenseitige Anzeige, Truppende, fehlgeschlagenen Rückkehr-Save und Ablauf des Sektors während Eintritt und Installation. Die Testspeicherung und der Server sind simuliert. Der Sektoradapter gibt eine Restlaufzeitprüfung weiter, die während des Eintritts erneut geprüft wird; ältere Labor-Stubs ohne diese Prüfung bleiben ausdrücklich unzulässig für einen Produktiveinsatz.

Die lokale Truppidentität muss beim geschützten Wechsel des `Game.state` ausdrücklich neu gebunden werden. Die Laborbindung lässt nur denselben Account, dieselbe Sitzung und denselben Slot/Namen bei gehaltener Eingabe- und Speichersperre zu; Teilfehler invalidieren sie. Ein HTTP-Aufruf vor einem Wechsel kann nach der Neubindung nicht als bestätigt gelten. Ein bereits gestarteter Serverwrite wird dadurch nicht abgebrochen. Slot und Name beweisen keine unveränderte Charaktergeneration; Sicherung anderer Tabs, Timer, Savepfade und atomare Autorisierung fehlen weiterhin. Auch ist der Sektor nur ein einmaliger Stand, kein laufend synchronisierter Weltzustand. **Nicht im Spiel aktiviert, keine echte Geräteabnahme oder Produktionsfreigabe.**

### Aktionssperre an bestehenden Spieleinstiegen (weiterhin experimentell)

Eine standardmäßig inaktive Aktionsbarriere ist im Spielbündel vorbereitet. Markierte Methoden für Bewegung, Sektorwechsel, Kampf, Kisten, Inventar, Handel, Lager, Fortschritt, Strahlungswolken und Minispiele verweigern während der Sperre direkte Aufrufe; die sichere Gast-Savebrücke bleibt nutzbar. Bei bereits laufendem Minispiel oder Tutorial wird der Einstieg verweigert. Für verspätete Minispielstarts und asynchron geladene Ansichten wird die Sperrengeneration geprüft, auch wenn die Sperre inzwischen wieder aufgehoben wurde. Die zusammengesetzte Laborprobe aktiviert die Sperre für beide simulierten Spielkerne und prüft Bewegung, verbotene direkte Aufrufe, Checkpoint und Rückkehr.

**Nicht freigabefähig:** Die Sperre deckt nur ausdrücklich markierte Methoden ab. Direkte Änderungen an `Game.state` aus anderen UI-/Timerpfaden, bereits begonnene asynchrone Aktionen, weitere Browser-Tabs, Reload und manipulierte Clients sind nicht vollständig geschützt. Auch der Rückkehrnachweis ist ein lokaler Callback und keine Autorisierung. Die Barriere wird vom Spielfluss nicht aktiviert; sie ist kein Ersatz für serverseitige Prüfungen, einen produktiven Transport oder die echte Geräteabnahme.

### Lokale Reload-Sperre am echten Spielstart

Der gebündelte Spielclient prüft den älteren localStorage-Gastmarker vor
Online-/Offline-Start, direktem `Game.init`, normalem Save und Löschung. Auch
beschädigte Marker oder ein nicht lesbarer Speicher blockieren vorsorglich;
eine geschützte, projizierte Gast-Speicherung bleibt im Laborpfad möglich.
Ein bereits gestarteter asynchroner Löschvorgang prüft den Marker nach dem
Lesen erneut. Der Spieler erhält beim blockierten Spielstart einen Hinweis;
es gibt noch keine automatische Entsperrung oder Wiederherstellungsoberfläche.

**Grenzen:** Dies erkennt nicht den separaten IndexedDB-Journalmarker, schützt
nicht gegen alte Clients, andere Geräte, gelöschten Speicher oder bereits beim
Server eingegangene Schreibvorgänge und ist kein atomarer Cross-Tab-Lock. Die
Firebase-Regeln binden aktuelle Saves bislang an die aktive Sitzung und
erzwingen keine Gastprojektion. Die vorbereitete, unten beschriebene
serverseitige Slotsperre ist noch nicht provisioniert oder veröffentlicht.
Der Gastbeitritt ist weiterhin nicht im Spielfluss aktiviert. Der Nutzer darf
nicht aufgefordert werden, den Marker als vermeintliche Recovery zu löschen.

### Vorbereitete serverseitige Slot-Sperre

Die unveröffentlichten Firebase-Regeln verweigern Client-Schreibzugriffe auf
`/saves/<uid>/<slot>`, solange unter `coopSaveLocks/<uid>/<slot>` irgendein
Wert vorhanden ist. Dies betrifft auch Tombstones, einen späteren Login und den
regelgebundenen Admin-Client. Andere Slots bleiben nutzbar; Clientkonten können
die Sperre weder setzen noch löschen. Emulatorprüfungen legen die Sperre mit
deaktivierten Regeln an und prüfen den Zugriff über mehrere Sitzungen.

Ein nicht deployter Server-Laborbaustein modelliert jetzt die Aufnahme: Er
vergleicht Sitzung und Hash des gesamten zuvor gelesenen Heimatstands innerhalb
einer Root-Transaktion und setzt dabei die Slotsperre und einen dauerhaften
Vorgangsbeleg. Derselbe Vorgang kann nach Antwortverlust identisch wiederholt
werden. Ein Emulatorfall verwendet synthetische Testdaten unter `saves/` und
prüft anschließend die Regelverweigerung. Ein weiterer Laborbaustein modelliert während der Sperre die Projektion
persönlicher Gastfelder auf den serverseitigen Heimatstand, mit Revisionshash,
Vorgangsjournal und atomarer Cancel-Schranke. Die Kronkorken bleiben dabei
unverändert; ihre Regel ist ausdrücklich nicht entschieden. Verlustbehaftete
RTDB-Werte wie leere Container werden bis zu einem geeigneten Schema abgewiesen.
Ein weiterer Laborbaustein modelliert eine atomare Slotfreigabe bei bestätigtem
Heimat-Hash. Dabei werden die Sperre entfernt und ein dauerhafter Beleg angelegt;
verspätete Gast-Saves mit der alten Sperr-ID werden abgewiesen und ein Retry
darf keine später neu angelegte Sperre entfernen. Das beweist weder, dass der
Client die Heimat tatsächlich installiert hat, noch dass alle lokalen
Checkpoints übermittelt wurden: Ein noch nicht gesendeter Fortschritt könnte
bei Freigabe verloren gehen. Sämtliche Bausteine dürfen nicht gegen
Produktionsdaten eingesetzt werden.

**Keine Produktionsfreigabe:** Ein vertrauenswürdiger Produktionsdienst, der
auch Charaktergenerationen verwaltet, Spielfortschritt autoritativ validiert
und erst nach sicherer Recovery freigibt, existiert noch nicht. Weder Auth noch
Transport, Provisionierung, Speichermigration, Journalbegrenzung oder die
kostenkritische Root-Transaktion sind produktionsreif. Admin-SDK-Zugriffe umgehen Firebase-Regeln grundsätzlich;
bei Verlust oder versehentlichem Löschen der Sperre fehlt dieser Schutz. Es
existiert kein Rollout/Migrationsverfahren. Kein Schutz ist wirksam, solange
Regeln und Dienst nicht gemeinsam fertiggestellt und veröffentlicht sind.

### Tab-Koordination und ungewisse Saves (Labor)

Ein experimenteller Koordinator hält einen originweiten Web Lock über den Gastaufenthalt. Unter demselben Lock werden Heimatstände geladen, eine monotone lokale Schreibmarke geprüft und vor jedem normalen Save oder Gastbeginn fortgeschaltet. So verweigern kooperierende Labor-Tabs veraltete Heimattickets auch nach Rückkehr. Ein vor normalem Save angelegter Pending-Marker blockiert bei ungewissem Ergebnis weiteres Laden/Schreiben bis zur expliziten Klärung. Bei Gastabbruch bleibt der account-/slot-/charaktergebundene Gastmarker bestehen; ein hängender Zugriff wird nicht durch Timeout als abgeschlossen ausgegeben. Die Integrationstests kombinieren simulierte Locks und Speicher mit Gastweltwechsel, SaveGuard, HTTP-Labor und zwei Spielkernen.

**Keine Produktivfreigabe:** Web Locks und localStorage schützen nur kooperierende Tabs im selben Browserprofil. Speicherlöschung oder Manipulation, alte Clients, andere Geräte und ein beim Crash serverseitig noch laufender Write sind nicht gelöst. Das Modell setzt ein vertrauenswürdiges Neuladen unter Lock und eine tatsächliche serverseitige Klärung ungewisser Writes voraus; der Recovery-Callback selbst erbringt diesen Nachweis nicht. Es gibt noch keinen echten Server-Fencing-Mechanismus oder produktiven Recovery-Workflow, und die regulären Spiel-Speicherwege nutzen den Koordinator nicht. Slot/Name ersetzen keine Charaktergeneration. Nicht im Spiel aktiviert, keine Browser- oder Geräteabnahme.

### Serverseitige Save-Revision und Vorgangsjournal (Labor)

Der isolierte Dienst `save-authority-service.mjs` speichert ausschließlich unter `coopSaveLab`, nicht unter den echten Spielständen. Er vergleicht Account, aktuelle Sitzung, unveränderliche Charaktergeneration und Revision atomar; konkurrierende alte Stände werden abgewiesen. Ein serverseitiges Journal erlaubt Wiederholung derselben Vorgangs-ID und eine atomare Abschluss-Schranke für ungewisse Writes. Der Laborsave liegt als begrenzter JSON-String vor, damit RTDB `null` und leere Strukturen nicht entfernt. Loopback-HTTP, zwei konkurrierende Testclients und ein Auth-/RTDB-Emulatortest sind angebunden.

Ein gesondertes IndexedDB-Vorgangsjournal hält im Labor Save-Eingabe und Vorgangs-ID für Wiederholung bzw. Abschluss nach Sitzungswechsel fest; im HTTP-Test wird eine verlorene Antwort über die Server-Schranke geklärt. **Nicht produktionsreif:** Auth-/HTTP-Transport und Charakter-Provisionierung fehlen, echte `saves/` und alte Clients umgehen das Modell vollständig. Zustand und Fortschritt kommen ungeprüft vom Client; Root-Transaktionen und unbegrenztes Journal sind nicht skalierbar, das 6-KB-Limit ist nur ein Laborschutz. Journalverlust oder lokaler Speicherschwund zerstören Garantien. Die lokale Tab-Pendingmarke und IndexedDB-Outbox sind nicht atomar miteinander verknüpft; Zuordnung und Wiederherstellung nach Crash sind nicht freigegeben. Kein fertiger Gast-Save, kein Geräte- oder Produktionstest.

### Lokales Journal für die serverseitige Slotsperre (Labor)

Ein separates IndexedDB-Laborjournal verbindet Slotmarker, Sitzung, Server-Hash
und den jeweils vollständigen Eintritts-, Gast-Save- oder Freigabebefehl in
einer atomaren lokalen Transaktion. Nach Antwortverlust kann derselbe Befehl
unter derselben Sitzung wiederholt werden; ein offener Gast-Save lässt sich mit
der serverseitigen Cancel-Schranke klären. Auch nach bestätigter Freigabe
bleibt der lokale Marker bestehen. Tests verbinden das Journal mit den drei
Servermodellen und prüfen parallele Tabs, Reload, Sitzungswechsel und
verzögerte Antworten.

**Nicht freigabefähig:** Die `released`-Markierung beweist weder, dass die
Heimat installiert noch dass jeder lokale Fortschritt übertragen wurde. Der
Freigabebefehl muss durch eine noch fehlende sichere Spielintegration abgesichert
werden. Eine neue Sitzung kann im Labor einen bereits aktiven Lock und einen offenen
Gast-Save atomar übernehmen bzw. abschließen. Auch verlorene Eintritts- und
Freigabeantworten werden über ein separates serverseitiges Journal modelliert:
Nicht ausgeführte Vorgänge werden dauerhaft geschlossen; ein bereits bestätigter
Eintritt kann übernommen werden, eine bestätigte Freigabe ist nur ein
historischer Beleg. Serverbeleg und lokales Journal werden auf die neue Sitzung
gebunden; ein unerwartet anderer Heimatstand bleibt gesperrt. Die atomare
Übernahme prüft nun bereits auf dem Server den vom lokalen Marker erwarteten
Hash; auch nach einem bestätigten alten Write darf kein weiterer Fortschritt
dazwischenliegen. Ältere ausstehende Labor-Übernahmebefehle ohne diesen Hash
sind nicht kompatibel und bleiben konservativ blockiert; eine Migration fehlt.
Der Marker bleibt auch nach Abbruch oder Freigabe erhalten und kann dauerhaft
blockieren.

Eine optionale Laborbrücke setzt vor dem asynchronen Slotjournal-Eintritt den
bereits vom echten Start-/Savepfad geprüften localStorage-Marker. Ein Fehler
löscht ihn nicht. Tests verbinden diese Brücke mit echtem Spiel- und Cloud-Code;
der echte Gastbeitritt ruft die Brücke noch nicht auf. Dies ist keine atomare
Tab-Sperre: Gleichzeitige Tabs, bereits laufende Writes, Speicherräumung, andere
Geräte und alte Clients bleiben ungelöst. Es gibt bewusst keine automatische
Entfernung des Markers und noch kein sicheres Verfahren zur Freigabe.

Ein neuer Labor-Recoveryablauf verbindet die Slotjournale mit Sitzungswechsel,
atomarer Klärung eines offenen Saves und einer doppelt geprüften Installation
unter externer Sperre. Bereits abgeschlossene Freigaben und abgebrochene
Eintritte bleiben historische Endzustände; sie lösen keine Heimatinstallation
oder Markerentfernung aus. Ein optionaler originweiter Web-Lock-Bereich nutzt
denselben Locknamen wie die bestehende Tabkoordination und hält ihn bis zum
Ende des übergebenen asynchronen Ablaufs. Tests verbinden ihn und den
Bootmarker auch mit dem echten `Game`- und `Network`-Code.

**Weiterhin Labor:** Sperr-, Sitzungs-, Lade- und Installations-Callbacks sind
keine Produktionsautorisierung. Die Prüfungen sind nicht atomar mit Zugriffen
anderer Geräte; der normale Spiel- und Gastpfad hält den Web Lock nicht. Auch
Timer, Altclients, laufende Writes, gelöschter lokaler Speicher und
Teilinstallation bleiben Risiken. Die Tests verwenden Fake-IndexedDB und
In-Memory-Server, keinen Zwei-Geräte-Test. Es wird weder ein Marker entfernt noch
eine Serversperre freigegeben; dafür fehlt ein nachweislich sicherer Ablauf.

Die Slot-Labordienste sind zusätzlich über den bestehenden ausschließlich auf
Loopback begrenzten Emulator-HTTP-Adapter erreichbar. Der Client verwendet
Firebase-Token und relative URL; der Server prüft Token, Sitzung und Account.
Ein Slotlesedienst liefert den gesperrten Stand nur bei passendem Lock und Hash;
das Ergebnis ist ein momentaner Snapshot und kein dauerhaftes Lease oder
Freigabebeweis. Tests verbinden HTTP, Journal, Wiederholungen und Recovery;
ein separater Auth-/RTDB-Emulatorfall verwendet bewusst deaktivierte Regeln.
Der Laborserver kann für Slotbefehle optional einen Body bis 1 MiB plus
8 KiB Hülle zulassen; andere Befehle behalten ihre kleinere Grenze. Antworten
für Slotlesen werden als begrenzter UTF-8-Stream bis 1 MiB plus 8 KiB gelesen,
sonstige bis 8 KiB. Ein Ein-MiB-Teststand durchläuft den HTTP-Laborpfad. Die
Root-Snapshot-Größe bleibt separat begrenzt und kann trotz passenden einzelnen
Spielstands überschritten werden. Auch wenn beide Eingaben einzeln klein genug
sind, kann ihre Projektion größer als 1 MiB sein; der Vorgang bleibt dann offen.
Der Streaming-Schutz setzt eine Fetch-Implementierung mit lesbarem Stream voraus;
beim Text-Fallback wird erst nach vollständigem Einlesen begrenzt. Journal,
RTDB-Schema und Produktionslimits sind ungelöst. Ein Auth-/RTDB-Emulatorfall
zeigte, dass bei langem Text ein UTF-16-Surrogatpaar an einer SDK-Nachrichtengrenze
in Ersatzzeichen zerfiel: Der bestätigte Hash stimmte nicht mehr. Der
Emulatoradapter verweigert deshalb vor jeder Roottransaktion und jedem Lesen
konservativ einen Snapshot mit Surrogatpaaren – auch in fremden Daten. Dies
schützt weder andere Schreibwege noch bereits beschädigte Daten. Ein davon
getrennter Emulator-REST-Adapter verwendet vollständiges UTF-8 und ETag-CAS
statt SDK-WebSocket-Roottransaktionen; Loopback und Demo-Projekt sind zwingend.
Ein HTTP-Loopback-Test prüft Unicode, konkurrierende Updates und Antwortverlust;
der Auth-/RTDB-Emulatortest prüft vollständige Zeichenfolge und Hash. Ein
separates Emulator-Slotbackend verbindet REST-CAS mit Token- und Sitzungsprüfung,
Slotdiensten und Labor-HTTP. Ein Integrationstest verbindet HTTP, Slotjournal,
Antwortverlust, Sitzungswechsel und Recovery; ein Emulatorfall prüft die echte
Firebase-Emulator-Anmeldung und die Übernahme eines Unicode-Slots über HTTP. Der
bisherige SDK-Adapter behält seine Schutzsperre. Der REST-Adapter ist kein
Produktionsdienst: Root-CAS kopiert weiterhin die gesamte Datenbank, die
Emulator-Adminberechtigung ist nicht produktiv nutzbar, und ein verlustfreies
Save-Schema, Produktionsauth, Gerätesicherheit und Rollout fehlen. GitHub Pages stellt keinen solchen
Dienst bereit. Emulatoradapter und simulierte Tokens sind kein
Produktions-Backend; Root-Transaktionen, Auth-Betrieb, Rollout und echte
Savepfade bleiben offen. IndexedDB-
Räumung ist nicht erkennbar. Dieses Journal ist weder mit dem echten Bootpfad
noch mit dem älteren localStorage-Marker oder den echten Savepfaden verbunden;
der Test nutzt In-Memory-Server und Fake-IndexedDB, keine Geräteabnahme.

### Atomarer lokaler Save-Vorgang und Gastprojektion (Labor)

Der neue `atomic-save-coordinator.mjs` ist ein alternativer Laborpfad: lokale Revision, vollständiger Savebefehl und Vorgangs-ID liegen zusammen in einem einzigen IndexedDB-Datensatz und werden gemeinsam atomar vorgemerkt. Zwei Tabs mit demselben Stand können nicht beide vormerken; nach Abbruch oder verlorener Antwort bleibt der konkrete Befehl zur serverseitigen Abschluss-Schranke erhalten. Das Laden vergleicht den lokalen Zustand vor und nach der Serverantwort; der Server schützt zusätzlich über Charaktergeneration und Revision gegen konkurrierende Geräte. Abschlüsse bleiben bis zur ausdrücklichen Quittierung gespeichert. Der ältere localStorage-/Outbox-Versuch bleibt davon getrennt und ist weiterhin nicht atomar verknüpft.

Ein Laboradapter verbindet diesen Pfad mit `GuestSaveSession`: vor Eintritt muss der lokale Heimatstand dem geladenen Serverstand entsprechen; bei Checkpoint und Rückkehr wird nur die bestehende Heimatprojektion geschrieben. Nach jedem Write werden Serverrevision und kompletter bestätigter Inhalt erneut überprüft, statt einen zwischenzeitlichen Fremdstand still zu übernehmen. HTTP- und Konkurrenztests prüfen Projektion, späte Writes, fremde Updates und Antwortverlust.

Der alternative Koordinator führt nun zusätzlich einen generation-/account-/slotgebundenen Gastmarker im selben IndexedDB-Datensatz. Markierung, lokale Epoche und Vormerkung eines Savebefehls konkurrieren in derselben Transaktion. Ohne passendes Markertoken verweigert der Laborclient während des Gastaufenthalts neue Loads und Saves; nach Reload können ein offener Vorgang serverseitig geklärt und der bestätigte Heimatstand neu geladen werden. Der Marker wird nur explizit und ohne offenen Vorgang mit einem frischen lokalen Ticket quittiert. Tests umfassen konkurrierende Tabs, Sitzungswechsel und die Heimatprojektion. Der ältere localStorage-Gastmarker bleibt davon getrennt. Ein neuer Labor-Recoveryablauf klärt nach einem simulierten Reload zunächst einen offenen Vorgang über die serverseitige Schranke, lädt den Heimatstand und installiert ihn unter vorausgesetzter Sperre. Er prüft Installation und einen erneuten Serverstand; bei Fehler oder Teilinstallation bleibt der Marker erhalten. Auch bei Erfolg bleibt die Heimat ausdrücklich gesperrt und der Marker bestehen. Die Sperre und Identität sind Callback-Annahmen, kein unabhängiger Sicherheitsnachweis; die Freigabe und reale Boot-/Weltintegration fehlen.

**Grenzen:** Das ist ausschließlich der isolierte `coopSaveLab`-Speicher mit simulierten Clients und nicht der echte `saves/`-Pfad. Der Marker ist keine Authentifizierung, kein Geräte-Lock und beweist weder Sperren noch eine tatsächlich durchgeführte Heimatinstallation; `endGuest` setzt diese extern voraus. Eingabe-/Save-Guards und der echte Weltwechsel sind nicht an diesen Marker gekoppelt. IndexedDB kann gelöscht werden; Verlust des gesamten Journals ist nicht erkennbar, ein laufender Gastzustand ist nicht dauerhaft wiederherstellbar. Quittierung und anschließendes Neuladen sind noch keine crashsichere Spielintegration. Alte Clients, direkte Firebase-Writes, andere Geräte ohne den Dienst und ausstehende Legacy-Writes bleiben ungeschützt. Die 6-KB-Begrenzung, Produktionsauth, Charakter-Provisionierung und echte Geräteabnahme sind weiterhin offen.

### Laborstand: Sektorentscheidung und Kartenmontage (nicht freigegeben)

Eine experimentelle Anfrageanzeige und ein Kartenadapter sind mit zwei isolierten
JSDOM-Spielkernen getestet: Anfrage, Zustimmung/Ablehnung und Montage einer
bereits vorbereiteten Hostkarte unter lokalen Eingabe-, Aktions- und Savesperren.
Der Laufrand kann eine Anfrage auslösen, führt aber keinen Wechsel aus. Die
Ansicht ist nicht an den produktiven Trupp-Lebenszyklus angeschlossen; die
Kartenübertragung und Erzeugung, Welt- und Questnebeneffekte, atomare
Geräte-/Sitzungsbindung sowie Wiederherstellung nach Teilinstallation fehlen.
Ein Darstellungsfehler nach Montage hält die Sperren, kann aber den lokalen
Spielzustand bereits verändert haben. Die Installationsmeldung ist kein Beweis
für sichere Freigabe. Kein Save, keine Bewegung nach Installation und kein
Zwei-Geräte- oder Kampftest sind damit freigegeben. Vorhandene offene Aufgaben
bleiben ausdrücklich bestehen.

#### Erweiterung des Laborablaufs

Der Gastgeber kann eine bereits vorhandene Zielkarte nun über einen gesonderten,
auf die akzeptierte Anfrage gebundenen RTDB-Labordatensatz übertragen. Ein
Web-Crypto-SHA-256-Digest und eine Ablaufkoordination verbinden Übertragung,
Vorbereitung und Installation in zwei getrennten Spielkernen. Die noch nicht
veröffentlichten Regeln beschränken den Schreibzugriff auf den Gastgeber und
verbieten eine nachträgliche Veränderung derselben Karte. Produktionsintegration und sichere Freigabe bleiben offen. Ist die Hostkarte noch nicht vorhanden, wartet der Gast unter Sperren und kann
die Vorbereitung erneut aufrufen; eine geänderte Entscheidung führt in den
Fehlerzustand. Die Regeln wurden dadurch
nicht veröffentlicht und clientseitige Kartendaten bleiben unvertrauenswürdig.

#### Neue Zielkarte im Labor

Für einen noch nicht besuchten Zielsektor erzeugt der Gastgeber unter den
Labor-Sperren einen isolierten WorldGen-Snapshot mit Biom und Wasserquellen.
Eine vorhandene Hostkarte wird unverändert verwendet; fehlt die Karte für einen
bereits besuchten Sektor oder fehlt der Besuchsstand, wird aus Vorsicht nicht
neu erzeugt. Weder der laufende Generator noch Spielstand oder Kartencache
werden durch die Vorbereitung verändert. Die Installation erfolgt weiterhin
erst nach Zustimmung und beidseitiger Vorbereitung, und die Sperren bleiben
aktiv. Zwei JSDOM-Spielkerne testen Erzeugung und Übertragung; echte Geräte,
vollständige Wechsel-Nebenwirkungen (u. a. Quests und RAD-Wolken),
Recovery und produktive Integration bleiben offen.

#### Lokale Sektorprojektion und Warten auf Hostkarte

Der Laboradapter setzt nun Sektorname, Besuchsmarkierung und persönliche
Erkundung einschließlich entdeckter Orte für den jeweiligen Einstieg. Die
Projektion löst keine Saves, Questaktionen oder RAD-Wolken aus; versteckte
Funde werden nicht gewürfelt und alte Koordinaten nicht übernommen. Eine
Änderung der Projektion vor Montage oder nach Installation stoppt die
Bestätigung. Das ist noch keine vollständige, persistente Weltaktion.

Gast und Host müssen nicht mehr in fester Reihenfolge vorbereiten: Solange
die Hostkarte fehlt, kann der Gast gesperrt auf sie warten. Zeitablauf,
geänderte Zustimmung, beschädigte Datensätze und Teilinstallationen brauchen
weiterhin eine echte Wiederherstellung; es erfolgt keine Spielfreigabe.


#### Slotjournal-Rückkehr im verbundenen Zwei-Spielkern-Labor

Ein ausdrücklich optierbarer Laborpfad verbindet den Heimat-Rückwechsel mit
Slotfreigabe und lokalem Save-/Eingabeschutz. Geprüft werden auch veränderter Heimatstand und Sitzungswechsel. Im
Test bleiben Position und Welt der Heimat erhalten; bestätigter Gastfortschritt
kommt dort an. Die bisherigen konservativen Standardpfade bleiben gesperrt.

**Nicht produktionsreif:** Der verwendete HTTP-Dienst ist ein Emulator mit
In-Memory-Transaktionen, nicht der Firebase-Produktionsdienst. Bei Verlust einer
Freigabeantwort kann der Serverlock bereits gelöst sein, während der Client
noch gesperrt ist. Ein historischer Journalbeleg beweist keine aktuelle
Geräteexklusivität; eine sichere autoritative Prüfung und Boot-/Reload-Recovery
fehlen. Der Bootmarker bleibt auch nach dem Labortest bestehen. Der optionale
Pfad ist nicht im Spiel aktiviert und darf nicht als sichere Freigabe gelten.


#### Korrektur: Freigabeantwort nach Reload

Der bisherige optionale Labor-Retry hat einen historischen Freigabebeleg
zu weitgehend als Grundlage für eine lokale Entsperrung behandelt. Dieser
Entsperr-Retry ist deaktiviert. Nach einer bestätigten oder zunächst unklaren
Freigabe kann das Journal im Labor stattdessen eine **neue** Slotsperre mit
frischer Vorgangs-ID beantragen. Die atomare Aufnahme prüft aktuellen Inhalt
und verhindert das Überschreiben einer anderen Sperre. Erst nach erneuter
Prüfung der lebenden Sperre und Heimatinstallation meldet die Recovery
`home-locked`; Eingabe-/Save- und Bootschutz bleiben bestehen. Getestet sind
Antwortverluste, neue Sitzung, konkurrierende Lockgeneration und veränderte
Heimat sowie der HTTP-/Emulatoradapter. Dies ist weiterhin kein Produktions-
backend und keine freigegebene Rückkehr ins Spiel.


#### Browser-Digest für Slotübergang und Recovery

Die kanonische Slotserialisierung wird nun von Server und browserfähigem
Web-Crypto-SHA-256 geteilt. Die Übergangs- und Recoveryadapter warten auf den
asynchronen Digest und prüfen danach Sperre, Sitzung und unveränderten
Spielstand erneut. Tests vergleichen Browser- und Serverdigests, auch bei
Unicode und Grenzfällen, und prüfen Mutationen während laufender Berechnung.
Ein verbundener Zwei-Spielkern-Labortest verwendet den Browserdigest. Die
Produktionsanbindung, sichere Slotfreigabe und echte Geräteprüfung bleiben
offen; der Digest selbst ist keine Autorität.
