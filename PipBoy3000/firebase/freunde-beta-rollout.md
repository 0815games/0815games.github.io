# Freunde-Beta: Test und Grenzen

Die Oberfläche und `database.rules.json` sind für einen begrenzten Online-Test
vorbereitet, aber nicht automatisch live. Den Beta-Kandidaten
nicht mit `social.rules.experimental.json` verwechseln: Letztere ist nur ein
unvollständiges isoliertes Laborregelwerk.

**Noch keine produktionsreife Identitätsgarantie:** Die Zuordnung wird mit dem
aktuellen Spielstand geprüft. Ein Kontoinhaber kann aber seine eigenen Saves
bewusst manipulieren und einen noch nicht registrierten fremden Namen anmelden.
Bestehende doppelte Namen, Freigabe alter Einträge und Namenskonflikte sind
nicht umfassend gelöst. Bei Unklarheit Anfrage nicht annehmen, sondern Identität
außerhalb des Spiels bestätigen. Reines Firebase-Clientrecht kann einen
kontrollierten, vertrauenswürdigen Identitätsdienst nicht ersetzen.

Für den vereinbarten Online-Test zwei separate Testaccounts verwenden; die
Website verwendet in `src/network.js` das bestehende produktive Projekt. Vor
jeder Änderung im Echtprojekt vollständiges Datenbank-Backup erstellen und die
Risiken bewusst abwägen. Die Regeln und Website müssen separat veröffentlicht
werden; nur wenn beide vorhanden sind, funktioniert die Freunde-Beta. Ein Rückwechsel auf die Regeln aus dem Commit vor der Freunde-Beta sperrt
die Beta-Pfade wieder, löscht aber keine bereits angelegten Beta-Daten.

Testablauf (aktueller Entwicklungsstand): Zwei Accounts mit gespeicherten
Charakteren anmelden; die Registrierung läuft automatisch. Ein Account sendet
im Menü FREUNDE eine Anfrage mit dem exakten Namen, der andere nimmt sie an.
Die Ansicht aktualisiert sich im geöffneten Menü automatisch. Freund entfernen,
Anfrage ablehnen/zurückziehen und erneute Anfrage ausprobieren. Falls die
Zustellung nach einem Abbruch aussteht, muss der Absender online sein, damit
sie automatisch erneut versucht werden kann. Die Onlineanzeige kann bis zu zwei
Minuten nachlaufen. Invalidierte/ältere Namensreservierungen bleiben offen und können
wiederholte Registrierungen blockieren; die Beta nicht als verbindliches
Namensverzeichnis für wertvolle Accounts verwenden.

Zwei Tabs mit demselben Account sind wegen des vorhandenen Ein-Gerät-Schutzes
kein Zweiertrupp. Es müssen zwei unterschiedliche Accounts sein; dafür zwei
verschiedene Browser, ein privates Fenster oder zwei Geräte verwenden, weil
Firebase-Anmeldungen zwischen Tabs desselben Browserprofils geteilt werden. Gemeinsame
Welten und Kämpfe sind nicht Teil dieser Beta.

## Einladungstest

Der vollständige Regelstand in `database.rules.json` muss nach einem Backup
separat veröffentlicht werden. Die Datei `invitation.rules.experimental.json`
ist nur ein Teilentwurf und darf nicht als vollständiges Regelwerk eingesetzt
werden. Zwei bestätigte Freunde öffnen mit aktiven Charakteren das Freunde-Menü.
Account A tippt TEST-EINLADUNG; Account B wählt TEST ANNEHMEN oder ABLEHNEN.
Zurückziehen und TEST BEENDEN prüfen; nach 90 Sekunden läuft ein Test ab. Die geöffnete Ansicht prüft den Status alle zehn Sekunden; die Aktualisierung kann bei schlechter Verbindung länger dauern.
Das ist ausdrücklich nur ein Signaltest ohne Weltbeitritt oder Truppbelegung.
Mehrere parallele Paare pro Account sind möglich; die Einladungsanzeige ist keine
exklusive Reservierung. Nach Freundschaftsentfernung kann ein offener Test erst
nach Wiederherstellen der Freundschaft oder seinem Ablauf ersetzt werden.
Manipulierte Clients können Präsenz und eigene Saves fälschen.

Zusätzlich prüft das Spiel bei aktivem Online-Charakter regelmäßig, ob Test-Einladungen eingegangen sind, und zeigt sie am Menüknopf an. Bei Verbindungsverlust wird das Signal ausgeblendet; Hintergrund-Tabs oder Mobilgeräte können die Prüfung verzögern. Die Freundesliste selbst aktualisiert sich nur im geöffneten Menü.

## Gastgeberkarten-Vorschau

Die vollständigen `database.rules.json` müssen nach einem Backup getrennt
veröffentlicht werden. Nach Test-Einladung und Zusage veröffentlicht der
Einladende automatisch etwa alle zehn Sekunden einen sichtbaren Kartenausschnitt,
solange er auf der Karte oder im Freundemenü und nicht im Dungeon ist. Der Gast
wählt KARTE ANSEHEN; wenn noch keine Momentaufnahme vorliegt, einige Sekunden
warten und VORSCHAU AKTUALISIEREN. Nur mit bestätigter, noch gültiger Einladung
ist der Ausschnitt lesbar; er verfällt spätestens nach 30 Sekunden bzw. beim
Ende der Einladung. Es werden keine Gast-Saves geändert und kein Weltbeitritt
durchgeführt. Hintergrund-Tabs können den Versand verzögern. Eine Einladung
ist weiterhin keine exklusive Truppbelegung. Die Regeln begrenzen Zugriff und
Datengröße; sie können manipulierte eigene Spielstände nicht verhindern.

Die abgelaufene Momentaufnahme wird in Firebase nicht automatisch gelöscht:
Die Regeln verweigern dann den Zugriff, und eine neue Aufnahme desselben Paars
überschreibt sie. Betreiber können alte `experimentalWorldPreview`-Einträge nach
Backup administrativ bereinigen. Wer der Vorschau zustimmt, teilt seinen
sichtbaren Ausschnitt mit dem jeweiligen Freund; kein Einsatz für vertrauliche
oder manipulationssichere Daten.

## Befristeter Trupptest

Nach Datenbank-Backup vollständige `database.rules.json` separat veröffentlichen.
Zwei befreundete Accounts nehmen eine Test-Einladung an und wählen beide
TRUPPTEST RESERVIEREN. Danach erscheint nach Aktualisierung „BEIDE RESERVIERT“.
Eine eigene Reservierung kann mit RESERVIERUNG LÖSEN beendet werden; beim
Abmelden wird sie nach Möglichkeit gelöst, sonst verfällt sie mit der Einladung
nach spätestens 90 Sekunden. Das ist kein Weltbeitritt. Die beiden Kontoknoten
sind keine atomare gemeinsame Sitzung; die Anzeige kann kurz veraltet sein und
darf noch nicht als Sicherheitsnachweis für Welt- oder Kampfaktionen gelten.
Die Einträge unter `experimentalTeamLeases` verbleiben nach Ablauf in der
Datenbank und können nach Backup administrativ bereinigt werden; sie enthalten
Account-UIDs und den sitzungsgeschützten Marker, keine Spielstände.
