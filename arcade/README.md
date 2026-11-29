# 0815 Games — Spielwelten-Atlas 5.0.0

Die Startseite bietet fünf eigenständige Art-Directions für dieselben vier direkt erreichbaren Spielwelten. Nicht nur Farben, sondern Komposition, Typografie, Oberflächen, Bewegungen und Interaktionsfeedback unterscheiden sich: Kartenatlas, Neon-Arcade-Automat, redaktionelle Expeditionsakten, phosphorgrünes Terminal und Cinema-Posterwand. Die Auswahl oben rechts wird im Browser gespeichert.

- **Atlas:** kartografisches Netzwerk mit Routen, Kompass und vier Inseln.
- **Arcade:** aufrechte Spielkabinetts, Neon-Marquee und knackige Pixel-Bewegung.
- **Dossier:** vier papierne Akten in einer editorialen Listenansicht mit gestempelten Kategorien.
- **Terminal:** monochrome Kommandozeile mit Eingabecursor, Scanbeam und Launch-Zeilen.
- **Cinema:** eine große, wechselnde Feature-Leinwand neben einer Posterleiste; Hover oder Tastaturfokus wechseln den Fokusfilm.
- Desktop, Mobile-Portrait und Mobile-Landscape werden unterstützt; alle vier Spiele bleiben in jeder Ansicht direkt erreichbar. Die mobile Dashboard-Fläche ist fixiert, damit die Seite beim Wischen nicht verschoben oder über den Viewport hinaus gescrollt wird. Tastaturfokus und Touch-Ziele sind berücksichtigt.
- Der Atlas animiert seine Verbindungslinien, Arcade-Kacheln pulsieren, Akten gleiten ein, das Terminal zeigt einen Scanbeam und Cinema-Poster atmen langsam. Bei reduzierter Bewegungseinstellung werden Animationen praktisch angehalten.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, Favicons und Manifest bleiben aktiv.
- Der Root-Service-Worker cached Atlas, Schrift und Artwork für Offline-Zugriff. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine separate Testversion unter `/2/`; der Spielwelten-Atlas ist jetzt das normale Dashboard.
- Tests: `node arcade/tests/portals.test.cjs`.
