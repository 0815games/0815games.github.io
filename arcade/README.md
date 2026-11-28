# 0815 Games — Spielkacheln 3.4.0

Die Startseite zeigt ausschließlich die vier Spielkacheln: Pipboy3003, Tiny Tycoon Towns, IronPath und Schattengruft. Die Schattengruft-Kachel und das App-Icon haben eigens gestaltete Artwork.

- Desktop: vier Spielkarten mit Vorschaubildern nebeneinander.
- Mobil: jede Spielkachel ist eine randlose Vollbildansicht. Hoch/runter wischen schiebt die aktuelle Szene aus dem Bildschirm und die nächste hinein; es gibt keinen Seiten-Scroll. Pfeiltasten, WASD, Vor/Zurück und direkte Punktauswahl bleiben verfügbar; Enter/Leertaste startet das Spiel.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, SVG/PNG/ICO-Favicons, Safari-Pinned-Tab-Icon und Manifest mit passenden Icons und Spiel-Kurzbefehlen.
- Root-Service-Worker cached Dashboard, Icons und Karten-Artwork offline. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine zusätzliche Überschrift, Intro-Kopie, Markenleiste oder Fußzeile.
- Jede Karte startet das Spiel direkt; Spiele werden nicht in iframes geladen.
- Tests: `node arcade/tests/portals.test.cjs`.
