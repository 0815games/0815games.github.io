# Forma — Lebenslauf Studio

Ein eigenständiger, bewusst nicht in die 0815-Games-Startseite verlinkter Lebenslauf-Editor. Direkt im Browser nutzbar, ohne Build-Schritt, Konto oder Anwendungsserver. PDF.js ist für den lokalen Textimport mit der Seite gebündelt.

## Funktionen

- Mehrere unabhängig bearbeitbare Varianten; neue Lebensläufe können aus einer Kopie, einem Beispiel oder einem leeren Dokument entstehen.
- Live-Vorschau mit vier Vorlagen, Ein- oder Zwei-Spalten-Aufbau, A4/US Letter, drei Schriftbildern, Größen- und Abstandsoptionen, Akzentfarben und auswählbarer Kompetenzdarstellung.
- Profil, Foto, Kurzprofil, Stationen, Ausbildung, Kompetenzen, Sprachen, Projekte, Zertifikate und beliebig benennbare Zusatzabschnitte.
- Abschnitte und Einträge lassen sich sortieren, ein- und ausblenden sowie umbenennen.
- Einzelne Variante oder alle Varianten gemeinsam über den Druckdialog als PDF sichern. Im Druckdialog **„Als PDF speichern“** auswählen.
- Automatische Speicherung im Browser sowie JSON-Sicherung und -Wiederherstellung.
- Schritt-für-Schritt-Assistent vom Profil bis zum PDF mit optionalen Feldern, Weiter-/Zurück-Navigation, lokal gespeichertem Fortschritt und jederzeit möglichem freien Bearbeiten.
- Ein neuer leerer Lebenslauf wird als eigene Variante angelegt und überschreibt keine vorhandenen Entwürfe.
- Vorhandene Lebensläufe aus Indeed und anderen Quellen als textbasiertes PDF oder TXT lokal auslesen, Angaben grob sortieren und als neue Variante übernehmen. Die Erkennung ist eine editierbare Starthilfe; das Original und bestehende Varianten bleiben unangetastet.
- Vier Designvorlagen: Modern, Klassisch, Minimal und Kompakt.
- Bewerbungs-Check mit Basis-Checkliste, Zeitraum-Hinweisen und optionalem einspaltigem ATS-Preset.
- Lokaler Wortabgleich mit einer Stellenanzeige: häufige Begriffe werden mit den CV-Inhalten verglichen. Kein KI-Urteil und keine automatische Übernahme in den Lebenslauf.
- Keine Anmeldung oder Uploads. Lebenslaufdaten, Stellenanzeige und Profilfoto bleiben in `localStorage` dieses Browsers; Stellenanzeigen-Text wird nicht in die PDF gedruckt. Importierte Quelldateien werden nicht gespeichert oder hochgeladen; erst bestätigte Angaben landen in der neuen Variante.
- PDF-Import liest auswählbaren Text aus. Eingescannte Bild-PDFs benötigen OCR und können hier nicht automatisch erkannt werden; Text daraus lässt sich manuell einfügen.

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
