# 0815 Games — Spielwelten-Atlas 4.3.0

Die Startseite bietet fünf deutlich unterschiedliche Dashboard-Kompositionen für dieselben vier direkt erreichbaren Spielwelten: Kartenatlas, Neon-Arcade, Expeditions-Dossiers, Retro-Terminal und Cinema-Showcase. Oben rechts lässt sich der Look umschalten; die Auswahl bleibt lokal im Browser gespeichert.

- Die fünf Ansichten ordnen dieselben Ziele verschieden an: Kartenatlas, vierteilige Arcade-Kachelwand, papierartige Dossierkarten, Terminal-Listenzeilen oder ein großes Cinema-Feature mit drei Nebenwelten.
- Desktop, Mobile-Portrait und Mobile-Landscape werden unterstützt; alle vier Spiele bleiben in jeder Ansicht direkt erreichbar. Die mobile Dashboard-Fläche ist fixiert, damit die Seite beim Wischen nicht verschoben oder über den Viewport hinaus gescrollt wird. Tastaturfokus und Touch-Ziele sind berücksichtigt.
- Beim Start leuchtet die Route kurz auf. Bei reduzierter Bewegungseinstellung wird die Übergangsanimation übersprungen.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, Favicons und Manifest bleiben aktiv.
- Der Root-Service-Worker cached Atlas, Schrift und Artwork für Offline-Zugriff. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine separate Testversion unter `/2/`; der Spielwelten-Atlas ist jetzt das normale Dashboard.
- Tests: `node arcade/tests/portals.test.cjs`.
