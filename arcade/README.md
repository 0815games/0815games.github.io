# 0815 Games — Spielkacheln 3.7.0

Die Startseite zeigt ausschließlich die vier Spielkacheln: Pipboy3003, Tiny Tycoon Towns, IronPath und Schattengruft. Die Schattengruft-Kachel und das App-Icon haben eigens gestaltete Artwork.

- Desktop: vier Spielkarten passen sich an die Browserbreite an; in niedrigen Fenstern werden Artwork und Abstände kompakter, damit das Grid in der Höhe bleibt.
- Experimentelle Alternative `/2/`: zusammenhängender Spielwelten-Atlas mit vier direkt anklickbaren Zielen und leuchtenden Routen; dieser Pfad dient dem Live-Test auf echten Mobilgeräten.
- Mobil: Portrait und Landscape werden unterstützt. Jede Spielkachel ist randlos im Vollbild; Landscape auf Touch-Geräten wird auch bei breiter Viewport-Auflösung als Mobile-Ansicht erkannt.
- Hoch/runter wischen bewegt die aktuelle Szene mit einem weicheren, synchronisierten Übergang aus dem Bildschirm; bei schnellen Folgeeingaben wird der Wechsel sauber fortgesetzt statt abgebrochen. Kein Seiten-Scroll.
- Die Spielnamen stehen direkt auf dem Artwork und greifen jeweils den Look des Spiels auf: grünes Terminal, farbenfrohes Tycoon-Logo, militärische Iron-Path-Schrift und düster-goldene Schattengruft-Serife. Tiny Tycoon Towns erhält einen passenden grünen Fade statt eines dunklen Balkens am Übergang zum Infotext.
- Pfeiltasten, WASD, Vor/Zurück und direkte Punktauswahl bleiben verfügbar; Enter/Leertaste startet das Spiel.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, SVG/PNG/ICO-Favicons, Safari-Pinned-Tab-Icon und Manifest mit passenden Icons und Spiel-Kurzbefehlen.
- Root-Service-Worker cached Dashboard, Icons und Karten-Artwork offline. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine zusätzliche Überschrift, Intro-Kopie, Markenleiste oder Fußzeile.
- Jede Karte startet das Spiel direkt; Spiele werden nicht in iframes geladen.
- Tests: `node arcade/tests/portals.test.cjs`.
