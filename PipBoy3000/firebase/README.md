# Firebase-Regeln: Bestandsaufnahme

`database.rules.current.json` ist eine am 24.11.2026 vom Betreiber mitgeteilte
Momentaufnahme der Realtime-Database-Regeln. Die Datei ist **kein Deployment**
und wurde nicht gegen das Live-Projekt verifiziert. Kommentare wurden für
valide JSON-Syntax entfernt; die Regel-Ausdrücke sind unverändert.

## Ein Konto auf mehreren Geräten

Die aktuellen Regeln erlauben jedem authentifizierten Gerät desselben Accounts,
`/saves/$uid` und `/players/$uid` zu schreiben. Ein `lastSeen`-Check allein ist
keine Schreibsperre: Beim Umschalten könnte eine alte Sitzung noch Spielstände
überschreiben oder die gemeinsame Presence löschen. Insbesondere entfernt das
bestehende `onDisconnect().remove()` den kompletten Presence-Knoten.

Eine Umstellung muss daher den Besitz einer Sitzung serverseitig durchsetzen,
Speicher- und Löschvorgänge atomar absichern, alte Clients und unterbrochene
Verbindungen berücksichtigen und mit den vorhandenen Spielständen und dem
Admin-Zugriff verträglich sein. Client-Abfragen allein sind keine ausreichende
Garantie. Die Regeln sind auf dem Realtime-Database-Server zu veröffentlichen;
ein Website-Deployment ändert sie nicht. Vor einem Rollout müssen die neuen
Regeln samt Client mit Emulator und anschließend gegen eine Testdatenbank
geprüft werden. Kein produktives Regelwerk ohne diese Prüfung veröffentlichen.

## Neue Regeln und Rollout

`database.rules.json` gehört zum neuen Client auf diesem Arbeitsbranch. Die
Regeln und die Anmeldung wurden mit getrennten Accounts/Sitzungen im Firebase
Auth- und Realtime-Database-Emulator getestet. Ein Test auf dem echten Gerät
oder gegen das produktive Firebase-Projekt wurde nicht durchgeführt.

**Vor der Umstellung:** In Firebase Realtime Database ein vollständiges
JSON-Backup exportieren und alle Spiel-Tabs schließen. Die alte Website darf
während der Umstellung nicht speichern. Neue Regeln mit altem Client sperren
Cloud-Speichern; neuer Client mit alten Regeln kann keine Sitzung anlegen.
Die Veröffentlichung der Website und das Einspielen der Regeln müssen daher
in einem Wartungsfenster unmittelbar aufeinanderfolgen.

In der Firebase-Konsole des Projekts `pipboy-rpg`: Realtime Database → Regeln,
Inhalt von `database.rules.json` vollständig einsetzen und veröffentlichen.
Danach die neue Website öffnen, neu laden und Anmeldung, Speichern, Abbrechen
und Übernahme in zwei Tabs testen. Bei Problemen beide Tabs schließen; nicht
weiterspielen, bis Ursache und Wiederherstellung geklärt sind.

Die Admin-Ausnahme erlaubt Bearbeitung anderer Accounts; Änderungen am eigenen
Admin-Account brauchen eine aktive Spielsitzung, direkte Löschung des eigenen
Slots ist im Admin-Panel nicht erlaubt. Die Leaderboard-Regeln bleiben wie
bisher und sind nicht sitzungsgeschützt. Marker schützen nicht vor absichtlicher
Manipulation durch jemanden mit Zugriff auf denselben Account.


## Umstellung des Admin-Zugangs

Der Admin-Zugang setzt eine echte Firebase-Anmeldung mit dem Spielkonto voraus;
die Benutzer-UID ist keine Anmeldeinformation. `database.rules.json` gewährt
nur der darin ausdrücklich genannten UID Zugriff auf alle Spielstände und
Bugberichte. Die frühere Admin-E-Mail ist nicht mehr berechtigt. Das Panel nutzt
eine bestehende Anmeldung oder fragt nach dem normalen Spielkonto; ein
Kontowechsel kann andere Spiel-Tabs abmelden. Das Admin-Panel öffnet den eigenen
Spielstand nicht zur Bearbeitung: eigene Änderungen und Löschmarkierungen
bleiben der sitzungsgeschützten Spiellogik vorbehalten. Anonyme Bugmeldungen
können erstellt, aber nur von der Admin-UID geändert oder gelöscht werden.

**Wichtig:** Alte Zugangsdaten wurden im veröffentlichten Code offengelegt.
Den alten Firebase-Admin-Account deaktivieren oder löschen und bestehende
Sitzungen widerrufen. Code-Änderungen und eine Website-Veröffentlichung ändern
keine Firebase-Regeln. Erst Emulator- und Testprojekt-Prüfung durchführen,
ein Datenbank-Backup anlegen, dann die Regeln in Firebase veröffentlichen und
die neue Website ausliefern. Bis dahin gilt das bisherige Live-Regelwerk;
ein neuer Admin-Login kann damit noch nicht auf die Daten zugreifen. Nach dem
Rollout Admin-Login, Ablehnung eines anderen Accounts, eigenes Spiel-Speichern
und Erstellen/Löschen eines Bugberichts testen.


## Freunde-Beta

`database.rules.json` enthält die Regeln für den begrenzten Online-Test der
Freundesansicht. Die Website kann Anfragen erst nach Veröffentlichung dieser
Regeln anzeigen. Beachte vor dem Test die Identitäts- und Rollback-Hinweise
in `freunde-beta-rollout.md`. Gemeinsames Erkunden und Kämpfen sind noch nicht
Teil der Freunde-Beta.

## Koop-Echtzeit-Kanäle & Auto-Deploy (`v14.0.77`)

`database.rules.json` ergänzt unter `coopDirect/teams/$teamId` dedizierte
Echtzeit-Knoten:
- `chat/$msgId`: append-only Trupp-Nachrichten (max. 200 Zeichen, `.indexOn: ["at"]`)
- `chests/$chestKey`: atomares First-Writer-Wins (`!data.exists()`) gegen Doppel-Loot
- `pings/$uid`: Taktik-Kartenpings je Truppmitglied
- `events/$eventId`: append-only Trupp-Ereignisprotokoll (`.indexOn: ["at"]`)
- `.indexOn`-Indizes auf `leaderboard/caps`, `players/lastSeen` und `coopDirect/invites/$guestUid/until`

Der Client (`firebase-coop-client.mjs`) fällt bei `PERMISSION_DENIED` automatisch auf
`profiles/$uid` zurück, sodass die App auch vor der Live-Veröffentlichung stabil bleibt.
Für einen automatischen Rollout bei `push` auf `main` kann in GitHub das Repository-Secret
`FIREBASE_SERVICE_ACCOUNT_PIPBOY_RPG` hinterlegt werden (`.github/workflows/pipboy-firebase-rules-deploy.yml`).

