# 0815 Games — Spielwelten-Atlas 7.3.0

Die Startseite bietet fünf eigenständige Art-Directions für dieselben fünf direkt erreichbaren Spielwelten. Nicht nur Farben, sondern Komposition, Typografie, Oberflächen, Bewegungen und Interaktionsfeedback unterscheiden sich: Kartenatlas, Neon-Arcade-Automat, redaktionelle Expeditionsakten, phosphorgrünes Terminal und Cinema-Posterwand. Die Auswahl oben rechts wird im Browser gespeichert.

- **Atlas:** kartografisches Netzwerk mit Routen, Kompass und vier Inseln.
- **Atlas:** kartografisches Netzwerk mit Routen, Kompass und fünf Inseln – fünf Spiele gleichzeitig sichtbar.
- **Arcade:** ein riesiges Cabinet auf einmal. Wischen, Pfeile oder links/rechts wechseln den Automaten; ein eigener Insert-Animationseffekt fährt die nächste Welt herein.
- **Dossier:** jeweils eine überdimensionierte Papierakte; die Reiter unten wechseln Akten, das Öffnen bekommt einen eigenen Papier-Slide.
- **Terminal:** eine einzelne phosphorgrüne Kommandoausgabe; die Tasten 1–4 wählen, Enter oder RUN startet den markierten Auftrag.
- **Cinema:** ein einzelnes großes Poster mit echter Bildleiste; Filmwahl schneidet animiert zum neuen Motiv.
- Jede Erlebnisart zeigt beim ersten Aufruf eine passende Bedienhilfe und hat ein ? zum erneuten Öffnen.
- Desktop, Mobile-Portrait und Mobile-Landscape werden unterstützt. In jedem Einzelwelt-Launcher wechseln horizontale Wischgesten und die sichtbaren Links-/Rechts-Pfeile das Spiel; Reiter, Zahlentasten und Filmstreifen bleiben ebenfalls nutzbar. Die mobile Seite selbst bleibt fixiert.
- Jede Erlebnisart hat ihre eigene Einblend-/Wechselanimation. Bei reduzierter Bewegungseinstellung werden Animationen praktisch angehalten.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, Favicons und Manifest bleiben aktiv.
- Der Root-Service-Worker cached Atlas, Schrift und Artwork für Offline-Zugriff. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine separate Testversion unter `/2/`; der Spielwelten-Atlas ist jetzt das normale Dashboard.
- Tests: `node arcade/tests/portals.test.cjs`.
