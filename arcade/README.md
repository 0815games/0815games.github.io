# 0815 Games — Spielwelten-Atlas 4.1.0

Die Startseite ist ein interaktiver Atlas mit vier direkt erreichbaren Spielwelten: Pipboy3003, Tiny Tycoon Towns, IronPath und Schattengruft. Oben rechts lässt sich zwischen drei Looks umschalten: Kartenatlas, leuchtende Orbitportale und Expeditionskarte auf Papier. Die Auswahl bleibt lokal im Browser gespeichert.

- Desktop: alle vier Regionen und der Atlas sind gleichzeitig sichtbar. Hover oder Tastaturfokus hebt eine Welt und ihre Route hervor.
- Mobil: dasselbe Atlas-Konzept passt sich an Portrait und Landscape an; alle vier Ziele bleiben direkt antippbar.
- Beim Start leuchtet die Route kurz auf. Bei reduzierter Bewegungseinstellung wird die Übergangsanimation übersprungen.
- iOS-Web-App-Metadaten, Apple-Touch-Icon, Favicons und Manifest bleiben aktiv.
- Der Root-Service-Worker cached Atlas, Schrift und Artwork für Offline-Zugriff. Die Spiele selbst benötigen weiterhin ihre normalen Netzwerkverbindungen.
- Installation auf iPhone/iPad: in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Keine separate Testversion unter `/2/`; der Spielwelten-Atlas ist jetzt das normale Dashboard.
- Tests: `node arcade/tests/portals.test.cjs`.
