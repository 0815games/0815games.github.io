# Forma — Lebenslauf Studio

Ein eigenständiger, bewusst nicht in die 0815-Games-Startseite verlinkter Lebenslauf-Editor. Direkt im Browser nutzbar, ohne Build-Schritt, Konto, externe Bibliotheken oder Server.

## Funktionen

- Mehrere unabhängig bearbeitbare Varianten; neue Lebensläufe können aus einer Kopie, einem Beispiel oder einem leeren Dokument entstehen.
- Live-Vorschau mit vier Vorlagen, Ein- oder Zwei-Spalten-Aufbau, A4/US Letter, drei Schriftbildern, Größen- und Abstandsoptionen, Akzentfarben und auswählbarer Kompetenzdarstellung.
- Profil, Foto, Kurzprofil, Stationen, Ausbildung, Kompetenzen, Sprachen, Projekte, Zertifikate und beliebig benennbare Zusatzabschnitte.
- Abschnitte und Einträge lassen sich sortieren, ein- und ausblenden sowie umbenennen.
- Einzelne Variante oder alle Varianten gemeinsam über den Druckdialog als PDF sichern. Im Druckdialog **„Als PDF speichern“** auswählen.
- Automatische Speicherung im Browser sowie JSON-Sicherung und -Wiederherstellung.
- Keine Analyse, keine Anmeldung und keine Uploads. Lebenslaufdaten und Profilfoto bleiben in `localStorage` dieses Browsers, bis sie dort gelöscht werden.

## Direkt öffnen

GitHub Pages liefert die Seite unter `/lebenslauf/` aus. Sie ist absichtlich nicht auf der Startseite verlinkt und setzt `noindex` als Bitte an Suchmaschinen. Die URL ist dadurch **nicht geheim oder zugriffsgeschützt**; persönliche Daten werden nicht in die URL geschrieben und nicht an einen Server gesendet.

Lokal kann die Seite direkt über einen statischen Webserver geöffnet werden:

```sh
python3 -m http.server 8080
# http://localhost:8080/lebenslauf/
```

## Tests

```sh
node --test lebenslauf/tests/*.test.mjs
```
