# Ödland im Zweiertrupp – offener Umsetzungsplan

Diese Datei ist die Arbeitsliste für die vereinbarte Mehrspieler-Funktion.
Erledigte Arbeitspakete werden nach Implementierung **und** Tests aus der Liste
entfernt; Release-Changelog und Git-Historie dokumentieren, was erledigt wurde.
Nicht erledigte Teilaufgaben bleiben stehen. Eine grüne Einheitentest-Suite ist
keine Geräte- oder Produktionsabnahme.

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
  bleibt beim Öffnenden. Handhabung von Kronkorken im Koop noch festlegen.
- Gegnergruppen (z. B. 2 gegen 2), stärkere Todeskrallen und synchronisierte
  Boss-Dungeons kommen später; Balancing und besondere Angriffe gesondert testen.
- Alle neuen Ansichten und Dialoge im Pip-Boy-Stil, auf Desktop und Mobilgerät;
  keine nativen Browserdialoge, auch nicht in Fehlerfällen.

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

Ein erster testbarer Spielclient und ein gesonderter vollständiger Regelkandidat
`firebase/database.rules.freunde-beta.json` sind in Arbeit. Das System ist noch
nicht produktionsreif: Namensbindung und Wiederherstellung müssen gegen die
unten beschriebenen Fälle gehärtet werden. Die Indexierung ist ein nicht
autoritativer Hinweis; der Paarstatus bleibt die einzige Entscheidungsquelle.
Nach abgebrochenem Versand repariert erneutes Aktualisieren ausstehende Hinweise.
Vor Einsatz mit echten Accounts Testprojekt und ausdrückliche Beta-Freigabe;
die Regeln sind nicht automatisch live. Die Zeitübersicht der Presence kann
bis zu zwei Minuten verzögert sein; Aktualisieren ist manuell.

- [ ] Verlässliches, eindeutig zuordenbares und datensparsames Namensverzeichnis
      entwerfen; bestehende Namen und mehrere Charaktere je Account beachten.
      Die bisherige Bestenliste ist keine vertrauenswürdige Eigentumsprüfung:
      derzeit darf jeder angemeldete Account dort schreiben. Kollisionen,
      gleichzeitige Reservierung, Namen mit Sonderzeichen und bereits existierende
      Spielstände behandeln. Keine Zuordnung über frei manipulierbare Fremddaten.
- [ ] Suche nach Charakternamen, Anfrage senden, annehmen, ablehnen, zurückziehen,
      Freund entfernen; Selbstanfrage, Duplikate, unberechtigte Änderungen und
      gleichzeitige Anfragen sicher behandeln. Freundschaft dem Account zuordnen.
- [ ] Freundesliste mit aktuellem Charakter und Online-Status; Schutz vor alten
      oder verwaisten Presence-Daten, Account-/Charakterwechsel und Logout.
      Status nur angemessen freigeben; keine E-Mail, Spielstände oder UID unnötig
      im Interface zeigen. Namenssuche und Sichtbarkeit transparent erklären.
- [ ] Geräteabnahme für Pip-Boy-Freundesmenü auf Mobilgerät und Desktop;
      Tastatur, Offline-Zustände und Verbindungsabbrüche im echten Spiel prüfen.
- [ ] Serverregeln und Emulator-Tests: erlaubte und abgelehnte Zugriffe, echte
      Mehrbenutzerszenarien, Netzwerkabbrüche und Race Conditions; keine
      Client-Abfrage als Sicherheitsgrenze behandeln.

## 2. Einladung und gemeinsamer Sektor

- [ ] Einladung nur während aktivem Spiel und nur an bestätigte Freunde; Empfänger
      muss mit aktivem Charakter ausdrücklich zustimmen. Ablehnung, Ablauf,
      Duplikate, Logout, Accountwechsel und belegter Trupp funktionieren.
- [ ] Getrennte Trupp-/Welt-Sitzung mit klarer Mitgliedschaft und Regeln; kein
      Zugriff Dritter und keine Umgehung der bestehenden Ein-Konto-Sitzung.
- [ ] Gastgeber-Welt als vorübergehende Spielumgebung laden. Die eigene Welt des
      Gastes, Seed, Sektor, Position, erkundete Felder, Kartenänderungen, Dungeon-
      und Lagerzustände gegen Überschreiben schützen. Absturz, Neuladen,
      Verbindungsverlust und Host-Verlassen sicher wiederherstellen.
- [ ] Positionen und Sektorwechsel synchronisieren, Mitspieler darstellen,
      verschiedene Welten nicht verwechseln, Bewegungsrate und Bandbreite testen.
      Gemeinsame Weltänderungen einschließlich Kisten atomar synchronisieren;
      Race zweier Öffnungen, voller Rucksack und Verbindungsfehler ohne Verlust
      oder doppelte Vergabe behandeln.
- [ ] Freiwilliges Verlassen, Host-Abbruch und Rückkehr in eigene Welt; Fortschritt
      des Gastes erhalten, aber Gastgeberkarte nicht in den Gast-Save kopieren.
- [ ] Datenmodell, Zugriffsschutz, Last, veraltete Sitzungen und Wiederverbindung
      mit Firebase-Emulator und zwei echten Geräten prüfen. Vor Live-Regeländerung
      Backup, Testprojekt und abgestimmter Client-/Regel-Rollout.

## 3. Gemeinsamer Kampf und Belohnungen

- [ ] Kampfbeginn bei verfügbarer zweiter Person im gleichen Sektor atomar
      koordinieren: kein zweiter Gegner durch gleichzeitiges Auslösen, keine
      ungewollte Teilnahme aus Menü, Dungeon, anderem Sektor oder bei Abbruch.
- [ ] Gemeinsamen Zustand und eindeutige Zugreihenfolge synchronisieren; ein
      Gegner, Trefferpunkte, Ziele, Munition, Heilung, Flucht, Tod und Sieg.
      Doppelte oder verspätete Aktionen abweisen, Zeitüberschreitung und
      Wiederverbindung ohne unfaire Permadeath-Verluste klären und testen.
- [ ] Bei gemeinsamem Sieg dieselbe einmalig ausgewürfelte EP-Zahl an beide
      vergeben; für jeden unabhängig aus der vorhandenen Drop-Liste würfeln,
      einschließlich Sonderwaffen, Kronkorken-Drops, Inventargrenzen und
      Quest-Fortschritt. Idempotente Vergabe auch nach Wiederverbindung/Retry;
      keine doppelte Vergabe oder verlorenen Items.
- [ ] Kronkorken-Regel für reguläre Gegnerbelohnung vor Umsetzung entscheiden;
      Nutzerentscheidung einholen, nicht stillschweigend verteilen.
- [ ] Zwei-Client-, Parallelitäts-, Fehler- und Emulator-Tests sowie manuelle
      Geräteabnahme. Manipulierte Clients können mit reinen Client-Regeln nicht
      vollständig fair kontrolliert werden: vertrauenswürdige Serverlogik für
      autoritative Kämpfe und Belohnungen gesondert planen.

## 4. Späterer Ausbau

- [ ] Gegnergruppen, 2 gegen 2, Bossmechaniken und Todeskrallen für zwei Spieler
      gesondert gestalten und balancieren; keine ungeprüfte Verdopplung.
- [ ] Dungeons und Bosse gemeinsam betreten und synchronisieren, einschließlich
      Dungeon-Instanzen, Loot, Rückkehr, Cooldowns und Verbindungsabbrüchen.
- [ ] Gemeinsame Missionen, Handel oder Trupplager nur nach gesonderter Planung
      und Zustimmung; keine Annahme, dass sie bereits Bestandteil des MVP sind.
