# Firebase einrichten — Stadt der Flicker

Diese Anleitung legt ein **eigenes** Firebase-Projekt für dieses Spiel an. Nichts
wird geteilt: nicht mit Pip-Boy, nicht mit IronPath, nicht mit Schattengruft.

Zeitbedarf: etwa 15 Minuten. Alles hier ist einmalig.

> Ein Firebase-**Web**-Key (`apiKey`) ist öffentlich. Er steht im Browser jedes
> Spielers. Sicherheit kommt aus den Rules, nicht aus dem Verstecken des Keys.
> Was niemals ins Repository gehört: Service-Account-JSONs, private Keys, Tokens.

---

## 1. Projekt anlegen

1. <https://console.firebase.google.com> → **Projekt hinzufügen**
2. Name: `stadt-der-flicker` (oder ähnlich), Analytics **aus** (braucht niemand).
3. Region: `europe-west1` — passt zu den Vorgängern.

## 2. Anmeldung einschalten

**Build → Authentication → Jetzt starten → Sign-in method → E-Mail/Passwort → Aktivieren.**

Kein Google, kein Telefon: E-Mail/Passwort ist eine Zeile weniger Angriffsfläche
und funktioniert ohne Drittanbieter-Skript.

## 3. Realtime Database anlegen

**Build → Realtime Database → Datenbank erstellen**

- Standort: `europe-west1`
- Modus: **gesperrt** (nicht „Testmodus"). Die Regeln kommen gleich.

## 4. Web-App registrieren und Config holen

**Projekteinstellungen → Meine Apps → Web-App hinzufügen** (`</>`),
Name `flicker-web`, kein Hosting nötig.

Du bekommst ein Objekt wie:

```js
{
  apiKey: "AIza…",
  authDomain: "stadt-der-flicker.firebaseapp.com",
  databaseURL: "https://stadt-der-flicker-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "stadt-der-flicker",
  storageBucket: "stadt-der-flicker.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc…"
}
```

## 5. Config eintragen

`firebase/config.json` im Spielordner mit genau diesen Werten füllen und
`adminUid` ergänzen (siehe Schritt 7). Die Datei ist öffentlich — das ist richtig so.
Der Build bricht ab, wenn dort ein Key im Quelltext landet, statt in dieser Datei.

## 6. Regeln veröffentlichen

**Console → Realtime Database → Regeln** → Inhalt von `firebase/database.rules.json`
einfügen → **Veröffentlichen**.

> **Ohne diesen Schritt ist die Datenbank offen.** Eine neu angelegte Database im
> Modus „gesperrt" bleibt zu, aber sobald du im „Testmodus" angelegt hast, gilt
> für 30 Tage `auth != null`-frei: jeder, der die URL kennt, kann lesen und
> schreiben. Die Datei ist fertig, sie muss nur hinein.

**Prüfen, dass es wirklich zu ist** — im Browser (nicht eingeloggt) aufrufen:

```
https://<deine-db>.<region>.firebasedatabase.app/.json
```

Erwartet: `{"error":"Permission denied"}`. Kommt stattdessen `null` oder `{}`,
sind die Regeln nicht aktiv. Dasselbe für `notice.json` und `saves.json`.

**Zwei Fassungen, gleicher Inhalt** (ein Test vergleicht sie):

| Fassung | Wofür |
|---|---|
| [`database.rules.json`](database.rules.json) | lesbar, versioniert, zum Nachlesen und Prüfen |
| [`database.rules.oneline.json`](database.rules.oneline.json) | **zum Einfügen in die Console** — eine Zeile, nichts kann beim Kopieren brechen |

Links auf den Branch `arena/d05471a2-0815games-github-io` (nach dem Merge auf
`main` zeigen dieselben Pfade auf `main`):

- lesbar: <https://github.com/0815games/0815games.github.io/blob/arena/d05471a2-0815games-github-io/stadt-der-flicker/firebase/database.rules.json>
- **einfügen:** <https://github.com/0815games/0815games.github.io/blob/arena/d05471a2-0815games-github-io/stadt-der-flicker/firebase/database.rules.oneline.json>
  → auf der Seite rechts oben **„Copy raw file"**, dann in der Console einfügen.

Wenn GitHub die Seite nicht zeigt: der Branch ist noch nicht gemergt, dann muss
der Pull Request zuerst durch.

## 6b. Verwaltung freischalten (einmalig, ohne Console)

Die Regeln erlauben **einmalig** das Setzen von `meta/adminUid` — und zwar nur auf
die eigene UID, nur von einem angemeldeten Konto, nur wenn der Knoten leer ist:

```
".write": "auth != null && !data.exists() && newData.val() === auth.uid"
```

Das heißt: **wer sich zuerst als Verwaltung einträgt, ist es.** Deshalb ist die
Reihenfolge wichtig — mach es selbst, bevor du das Spiel weitergibst:

1. Im Spiel ein Konto anlegen (E-Mail + Passwort).
2. In der Console → Realtime Database → Daten:
   unter `meta` einen Kind-Knoten `adminUid` anlegen und den Wert
   `{ "adminUid": "<deine-uid>" }` eintragen. Die UID steht in
   Authentication → Users.
3. `firebase/config.json` → `adminUid` auf denselben Wert setzen, `npm run build`.
4. `admin.html` öffnen: dort muss **„Rolle: Verwaltung"** stehen.

**Warum zwei Stellen?** Die Datenbank ist die Wahrheit — nur sie kann Rechte
vergeben (die Rules lesen `meta/adminUid`). Die Config ist eine Abschrift für die
Anzeige. Weichen sie ab, sagt die Verwaltung „der Eintrag in
`firebase/config.json` passt nicht zu `meta/adminUid`" und zeigt **keine** Daten.
Ein Test hält fest, dass beide dieselbe Quelle meinen.

**Wenn `meta/adminUid` schon gesetzt ist und du es ändern willst:** das geht nur
über die Console (Rules-Inhaber oder Console-Zugriff), nicht über das Spiel.
Das ist Absicht — sonst könnte sich jeder selbst zum Verwalter machen.

**Fehlerberichte** landen in `bugs/<uid>-<zeit>`. Lesen darf sie nur die
Verwaltung (`admin.html` → Abschnitt „Fehlerberichte"). Ohne Anmeldung wird ein
Bericht nur lokal gespeichert und das auch so gesagt.

Was die Regeln zusichern:

| Pfad | Wer darf | Was |
|---|---|---|
| `saves/$uid/slots/1…5` | nur dieselbe UID | eigener Spielstand, fünf Plätze |
| `notice/$slot/$spotId` | jede angemeldete Person lesen; schreiben mit gültiger Form | Aushang: Ort, Art, Name (2–24 Zeichen, keine `@`, `<`) |
| `presence/$slot/$uid` | nur dieselbe UID | wer gerade da ist, verschwindet beim Trennen |
| `bugs/$id` | schreiben: angemeldet; lesen: nur Verwaltung | Fehlerberichte |
| `meta/adminUid` | niemand (von Hand in der Konsole setzen) | die eine Admin-Kennung |

**Aushänge sind absichtlich nicht löschbar durch Fremde** und haben keine
Zeitstempel-Pflicht. Ein Aushang ist ein Zettel, kein Chat.

## 7. Admin-UID setzen

1. Im Spiel ein Konto anlegen (das wird die Verwaltung).
2. **Authentication → Users** → die `User UID` kopieren.
3. In der Konsole unter `meta/adminUid` den Wert eintragen (String).
4. Denselben Wert als `adminUid` in `firebase/config.json` schreiben.

Die Verwaltung (`admin.html`) liest nur. Sie schreibt nichts — auch nicht als Admin.

## 8. Eigene Domain freigeben

**Authentication → Settings → Authorized domains**: `0815games.github.io`
hinzufügen (und die Vorschau-Domain, unter der du testest).

## 9. Prüfen, ohne zu raten

```bash
cd stadt-der-flicker
npm run build            # baut mit neuer Config
npm test                 # Logik-Tests, brauchen kein Firebase
npm run check            # Version, Struktur, Secrets, Rules-Listen
```

Dann im Browser:

1. Ohne Konto spielen → alles außer der gemeinsamen Werkstatt muss gehen.
2. Konto anlegen → anmelden → ein Provisorium setzen.
3. In der Konsole unter `notice/<slot>/<ort>` nachsehen: genau vier Felder.
4. Zweites Konto (anderer Browser) → Aushang sichtbar, eigener nicht.
5. `admin.html` mit dem Admin-Konto: Zahlen sichtbar; mit einem normalen Konto: nicht.

## 10. Was absichtlich fehlt

- **Kein Freitext** zwischen Spieler:innen. Die Rules lassen es nicht zu, der
  Client kann es nicht — das ist doppelt.
- **Keine globalen Ranglisten.** Fortschritt ist privat.
- **Kein Cloud-Speichern ohne Konto.** Lokal ist der Standard, nicht der Notfall.
- **Kein Serverless-Endpoint im Repo.** Der Bug-Endpoint wird als
  `data-bug-endpoint` am `<html>` gesetzt (z. B. eine Vercel-Funktion); fehlt er,
  legt das Spiel den Bericht lokal ab und sagt das.
