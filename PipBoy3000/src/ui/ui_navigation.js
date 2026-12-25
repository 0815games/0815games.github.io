// Navigation auf der Weltkarte.
//
// Gefragt war: "Klick auf Karte setzt die Navigation (lang klicken oder
// nachfragen? oder Marker setzen und dann Knopf fuer bestaetigen?). Kleiner
// Pfeil in die Richtung des gesetzten Punktes unter oder neben dem
// Sektor-Anzeiger - dynamisch drehend in die Richtung, in die man will."
//
// Die Frage ist mit "Marker setzen, dann bestaetigen" beantwortet, und zwar
// aus einem Grund, den man erst beim Hinsehen merkt: die Karte wird mit einem
// Finger GEZOGEN und mit zwei Fingern GEZOOMT. Ein Klick ohne Rueckfrage waere
// damit unbrauchbar - jedes Ende einer Ziehbewegung waere ein Ziel, und jedes
// Zoomen mit einem Finger (Pinch, der einen Finger zuerst hebt) ebenfalls.
//
// Der Ablauf:
//   1. Klick/Tap auf die Karte setzt einen MARKER (gelbes Fadenkreuz).
//   2. Ein Bestaetigungsfeld zeigt Sektor, Entfernung und Peilung, mit
//      UEBERNEHMEN und VERWERFEN. Ohne Bestaetigung passiert nichts.
//   3. Der gesetzte Punkt erscheint als kleiner Pfeil neben dem Sektor-Anzeiger
//      und dreht sich mit der Richtung: die Nadel zeigt vom Spieler zum Ziel,
//      wie ein Kompass mit einem festen Punkt.
//
// Warum die Nadel so dreht und nicht anders: Auf der Karte ist Norden oben.
// Ein Pfeil, der "nach rechts oben" zeigt, ist sofort lesbar. Ein Pfeil, der
// sich mit dem Spieler mitdreht ("vorwaerts"), waere nur mit Bezug auf die
// Blickrichtung des Spielers sinnvoll - und die Blickrichtung aendert sich mit
// jedem Schritt, also zitterte die Nadel bei jedem Zug. Die Karten-Nadel ist
// die ruhigere und ehrlichere Anzeige.
//
// Reine Rechnung und Darstellung: kein Netzwerk, kein Speicherzugriff. Der
// Stand liegt in Game.state.nav, damit er mit dem Spielstand gespeichert wird.

window.GameData = window.GameData || {};

// Ein Sektor ist 50x50 Felder. Die Welt ist WORLD_W x WORLD_H Sektoren.
const FELDER = 50;

// Peilung in Grad, 0 = Norden (oben), im Uhrzeigersinn. Das ist die Zahl, die
// in `transform: rotate(Xdeg)` geht.
function peilung(dx, dy) {
    // Bildschirm-Koordinaten: y waechst nach unten. Norden ist -y.
    const grad = Math.atan2(dx, -dy) * 180 / Math.PI;
    return (grad + 360) % 360;
}

// Kurztext fuer die Himmelsrichtung. Achtung: auf Deutsch ist Osten "O",
// nicht "E" - der Kompass auf der Karte beschriftet ebenfalls mit N/S/W/O.
function himmelsrichtung(grad) {
    const richtungen = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
    return richtungen[Math.round(grad / 45) % 8];
}

// Entfernung in Feldern, gerade Linie (Luftlinie). Ein Sektor sind 50 Felder.
function entfernung(von, nach) {
    const dx = (nach.x - von.x) * FELDER;
    const dy = (nach.y - von.y) * FELDER;
    return Math.sqrt(dx * dx + dy * dy);
}

// Rechnet einen Klick auf der Weltkarte in Sektor-Koordinaten um. Die Karte
// zeichnet Felder mit `scale` Pixeln, verschoben um offsetX/offsetY; ein
// Sektor ist 50 Felder breit. Ohne diese Umrechnung waere der Marker ein
// Pixel und das Ziel ein Sektor - und beides waere nie dasselbe.
function klickZuSektor(px, py, mapState, mapW, mapH) {
    const s = mapState.scale;
    const globalX = (px - mapState.offsetX) / s;
    const globalY = (py - mapState.offsetY) / s;
    const sektorX = Math.floor(globalX / mapW);
    const sektorY = Math.floor(globalY / mapH);
    const feldX = Math.floor(globalX) - sektorX * mapW;
    const feldY = Math.floor(globalY) - sektorY * mapH;
    return {sektorX, sektorY, feldX, feldY};
}

window.Navigation = {
    FELDER,
    peilung,
    himmelsrichtung,
    entfernung,
    klickZuSektor,

    // Der aktuelle Stand. `null`, solange kein Ziel gesetzt ist.
    // Zahlen werden normiert: alte Spielstaende koennen Sektor-Koordinaten als
    // String tragen, und `"4" + 0.5` waere `"40.5"` statt `4.5`.
    stand: function() {
        if (typeof Game === 'undefined' || !Game.state || !Game.state.nav) return null;
        const roh = Game.state.nav;
        const x = Number(roh.x);
        const y = Number(roh.y);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
        if (roh.x !== x || roh.y !== y) {
            roh.x = x;
            roh.y = y;
        }
        return roh;
    },

    // Setzt das Ziel. Das ist die einzige Stelle, die Game.state.nav schreibt -
    // damit es keinen zweiten Weg gibt, der die Form anders fuellt.
    setzen: function(sektorX, sektorY, extra = null) {
        if (typeof Game === 'undefined' || !Game.state) return null;
        const x = Number(sektorX);
        const y = Number(sektorY);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
        const ziel = {x, y, gesetzt: Date.now()};
        const resolvedPoi = (!extra && typeof UI !== 'undefined' && typeof UI.resolveWorldPoiAt === 'function')
            ? UI.resolveWorldPoiAt(x, y)
            : null;
        const meta = extra || resolvedPoi;
        if (meta && meta.name) ziel.name = String(meta.name);
        if (meta && meta.icon) ziel.icon = String(meta.icon);
        if (meta && meta.type) ziel.type = String(meta.type);
        if (meta && Number.isFinite(Number(meta.tileX))) ziel.tileX = Number(meta.tileX);
        if (meta && Number.isFinite(Number(meta.tileY))) ziel.tileY = Number(meta.tileY);
        if (ziel.type === 'CAMP' && Game.state.camp && Game.state.camp.sector &&
            Number(Game.state.camp.sector.x) === x && Number(Game.state.camp.sector.y) === y) {
            if (!Number.isFinite(Number(ziel.tileX)) && Number.isFinite(Number(Game.state.camp.x))) {
                ziel.tileX = Number(Game.state.camp.x);
            }
            if (!Number.isFinite(Number(ziel.tileY)) && Number.isFinite(Number(Game.state.camp.y))) {
                ziel.tileY = Number(Game.state.camp.y);
            }
        }
        Game.state.nav = ziel;
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return ziel;
    },

    loeschen: function() {
        if (typeof Game === 'undefined' || !Game.state) return;
        Game.state.nav = null;
        if (typeof Game.saveGame === 'function') Game.saveGame();
        this.aktualisiere();
        if (typeof UI !== 'undefined') {
            if (UI.mapState) UI.mapState.needsRender = true;
            if (typeof UI.updateActiveWorldTargetBanner === 'function') UI.updateActiveWorldTargetBanner();
            if (typeof UI.updateLocationText === 'function') {
                UI._lastLocUpdate = 0;
                UI.updateLocationText();
            }
        }
    },

    // Ermittelt fuer eine Quest (falls sie einen festen Ziel-Sektor hat) die
    // Sektor-Koordinate `{x, y}`. Orts-Quests tragen `target: "3,3"`; Stadt-,
    // Vault- oder Geisterstadt-Ziele koennen auch aus `def.navTarget` oder
    // `WorldGen.locations` stammen (inkl. Bau-/Werkbank-Quests in der Stadt).
    // Sammel-/Jagd-Quests ohne Ortsbezug liefern `null`.
    zielAusQuest: function(qId) {
        if (!qId || typeof Game === 'undefined' || !Game.questDefs) return null;
        const liste = Array.isArray(Game.questDefs) ? Game.questDefs : Object.values(Game.questDefs);
        const def = liste.find(d => d && d.id === qId);
        if (!def) return null;

        const loeseOrt = (ort) => {
            if (typeof ort !== 'string') return null;
            if (/^\s*\d+\s*,\s*\d+\s*$/.test(ort)) {
                const [sx, sy] = ort.split(',').map(t => parseInt(t.trim(), 10));
                if (Number.isFinite(sx) && Number.isFinite(sy)) return {x: sx, y: sy};
            }
            if (typeof WorldGen !== 'undefined' && WorldGen.locations) {
                if (ort === 'city' && WorldGen.locations.city) {
                    return {x: Number(WorldGen.locations.city.x), y: Number(WorldGen.locations.city.y)};
                }
                if ((ort === 'oasis' || ort === 'new_arroyo') && WorldGen.locations.oasis) {
                    return {x: Number(WorldGen.locations.oasis.x), y: Number(WorldGen.locations.oasis.y)};
                }
                if ((ort === 'citadel' || ort === 'steel_citadel') && WorldGen.locations.citadel) {
                    return {x: Number(WorldGen.locations.citadel.x), y: Number(WorldGen.locations.citadel.y)};
                }
                if (ort === 'vault' && WorldGen.locations.vault) {
                    return {x: Number(WorldGen.locations.vault.x), y: Number(WorldGen.locations.vault.y)};
                }
                if (ort === 'ghostTown' && WorldGen.locations.ghostTown) {
                    return {x: Number(WorldGen.locations.ghostTown.x), y: Number(WorldGen.locations.ghostTown.y)};
                }
                if ((ort === 'overlord' || ort === 'overlord_bunker') && WorldGen.locations.overlord) {
                    return {x: Number(WorldGen.locations.overlord.x), y: Number(WorldGen.locations.overlord.y)};
                }
            }
            if (Game.state && Array.isArray(Game.state.worldPOIs)) {
                const typ = ort === 'city' ? 'C'
                    : ((ort === 'oasis' || ort === 'new_arroyo') ? 'O'
                    : ((ort === 'citadel' || ort === 'steel_citadel') ? 'Z'
                    : (ort === 'vault' ? 'V'
                    : (ort === 'ghostTown' ? 'G'
                    : ((ort === 'overlord' || ort === 'overlord_bunker') ? 'Q' : null)))));
                const poi = typ ? Game.state.worldPOIs.find(p => p && p.type === typ) : null;
                if (poi && Number.isFinite(Number(poi.x)) && Number.isFinite(Number(poi.y))) {
                    return {x: Number(poi.x), y: Number(poi.y)};
                }
            }
            return null;
        };

        const direkt = loeseOrt(def.target) || loeseOrt(def.navTarget);
        if (direkt) return direkt;

        const text = `${def.title || ''} ${def.desc || ''}`.toLowerCase();
        if (/(overlord|sektor \[q\])/.test(text)) {
            return loeseOrt('overlord');
        }
        if (/(aufseher-archiv|vault 101)/.test(text)) {
            return loeseOrt('vault');
        }
        if (/(geisterstadt|nebel)/.test(text)) {
            return loeseOrt('ghostTown');
        }
        if (/(werkbank|rusty springs|\bstadt\b|händler|klinik)/.test(text)) {
            return loeseOrt('city');
        }
        return null;
    },

    // Position des Spielers als Sektor-Koordinate. Der Spieler steht in einem
    // Sektor auf einem Feld; fuer die Peilung zaehlt das Feld mit, sonst
    // springt die Nadel in 50er-Schritten.
    _spieler: function() {
        if (typeof Game === 'undefined' || !Game.state || !Game.state.sector) return null;
        const sx = Number(Game.state.sector.x) || 0;
        const sy = Number(Game.state.sector.y) || 0;
        const px = Number(Game.state.player && Game.state.player.x) || 0;
        const py = Number(Game.state.player && Game.state.player.y) || 0;
        // Globale Feldkoordinate, damit Sektorgrenzen keine Sprünge machen.
        return {x: sx + px / FELDER, y: sy + py / FELDER};
    },

    // Peilung, Richtung und Entfernung zum Ziel. `null`, wenn kein Ziel oder
    // kein Spieler da ist.
    richtung: function() {
        const ziel = this.stand();
        const spieler = this._spieler();
        if (!ziel || !spieler) return null;
        // Zielmitte: bei Lager-Navigation direkt auf das Zelt-Feld zielen, sonst Sektor-Mitte.
        const hatZeltFeld = ziel.type === 'CAMP' && Number.isFinite(Number(ziel.tileX)) && Number.isFinite(Number(ziel.tileY));
        const zx = hatZeltFeld ? (ziel.x + (Number(ziel.tileX) + 0.5) / FELDER) : (ziel.x + 0.5);
        const zy = hatZeltFeld ? (ziel.y + (Number(ziel.tileY) + 0.5) / FELDER) : (ziel.y + 0.5);
        const dx = (zx - spieler.x) * FELDER;
        const dy = (zy - spieler.y) * FELDER;
        const grad = peilung(dx, dy);
        return {
            grad,
            himmel: himmelsrichtung(grad),
            felder: Math.round(Math.sqrt(dx * dx + dy * dy)),
            sektoren: Math.round(Math.sqrt((zx - spieler.x) ** 2 + (zy - spieler.y) ** 2) * 10) / 10,
            dx, dy,
            ziel
        };
    },

    // Ist das Ziel erreicht? Ein Sektor ist 50 Felder breit, also gilt der
    // gleiche Sektor als angekommen (beim Zelt exakt das Zelt-Feld).
    angekommen: function() {
        const ziel = this.stand();
        if (!ziel || typeof Game === 'undefined' || !Game.state || !Game.state.sector) return false;
        const imSektor = Number(Game.state.sector.x) === ziel.x && Number(Game.state.sector.y) === ziel.y;
        if (!imSektor) return false;
        if (ziel.type === 'CAMP' && Number.isFinite(Number(ziel.tileX)) && Number.isFinite(Number(ziel.tileY)) && Game.state.player) {
            return Number(Game.state.player.x) === Number(ziel.tileX) && Number(Game.state.player.y) === Number(ziel.tileY);
        }
        return true;
    },

    // Zeichnet die Nadel in das Element `#nav-pfeil`. Das Ziel ist ein
    // Canvas mit fester Groesse 44x44; gezeichnet wird bei jedem Aufruf neu.
    //
    // Der Aufruf kommt aus UI.update(), also nach jedem Zug - die Nadel dreht
    // sich damit, sobald sich die Richtung aendert.
    // Die Sektor-Anzeige traegt das Ziel mit: "[3,4] ▸ [7,2]". Ohne das
    // muesste man raten, wohin die Nadel daneben zeigt.
    anzeigeAktualisieren: function() {
        const el = document.getElementById('val-sector-display');
        if (!el || typeof Game === 'undefined' || !Game.state) return;
        const sx = Game.state.sector ? Game.state.sector.x : 0;
        const sy = Game.state.sector ? Game.state.sector.y : 0;
        const ziel = this.stand();
        const neu = ziel
            ? `🌍 [${sx},${sy}] <span class="text-[#39ff14]">▸ [${ziel.x},${ziel.y}]</span>`
            : `🌍 SEKTOR [${sx},${sy}]`;
        // Nur schreiben, wenn sich etwas geaendert hat: aktualisiere() laeuft
        // nach jedem Zug, und innerHTML kostet jedes Mal Layout.
        if (el.dataset.navStand !== neu) {
            el.dataset.navStand = neu;
            el.innerHTML = neu;
        }
        el.classList.remove('border-yellow-500');
    },

    aktualisiere: function() {
        // Eine Hand fuer beides: Pfeil UND Ziel in der Sektor-Anzeige. Vorher
        // schrieb UI.update() die Anzeige und diese Funktion den Pfeil - beim
        // Aufheben blieb das Ziel deshalb in der Anzeige stehen.
        this.anzeigeAktualisieren();

        const behaelter = document.getElementById('nav-pfeil');
        if (!behaelter) return;

        const info = this.richtung();
        if (!info) {
            behaelter.classList.add('hidden');
            behaelter.style.display = 'none';
            // Auch den Text leeren. Ein verstecktes "ZIEL" von eben ist zwar
            // unsichtbar, aber beim naechsten Oeffnen waere es die falsche
            // Auskunft fuer einen Wimpernschlag.
            const leer = behaelter.querySelector('[data-nav-text]');
            if (leer && leer.textContent) leer.textContent = '';
            return;
        }
        behaelter.classList.remove('hidden');
        behaelter.style.display = 'flex';

        // Angekommen: die Nadel wird zur Markierung, statt in eine Richtung zu
        // zeigen, die es nicht mehr gibt.
        const fertig = this.angekommen();
        const cvs = behaelter.querySelector('canvas');
        // Ohne Leinwand keine Nadel - aber trotzdem der Text. Eine fehlende
        // oder ersetzte Leinwand darf die Anzeige nicht abstuerzen lassen:
        // aktualisiere() laeuft in UI.update(), also nach jedem Zug.
        const ctx = cvs && cvs.getContext ? cvs.getContext('2d') : null;
        if (ctx) {
        const w = cvs.width;
        const h = cvs.height;
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w / 2, h / 2);

        if (fertig) {
            // Ziel erreicht: Ring mit Punkt, kein Pfeil.
            ctx.strokeStyle = '#39ff14';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 9, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#39ff14';
            ctx.beginPath();
            ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else {
            const camYaw = (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isActive === 'function' && window.World3D.isActive() && window.World3DEngine && window.World3DEngine.orbit)
                ? (Number(window.World3DEngine.orbit.yaw) || 0)
                : 0;
            const needleDeg = info.grad + (camYaw * 180 / Math.PI);
            ctx.rotate(needleDeg * Math.PI / 180);
            const r = Math.min(w, h) / 2 - 4;
            // Nadel: gefuellte Spitze nach oben (Norden), Schwanz als Linie.
            // Die Spitze ist oben, weil rotate(0) nach Norden zeigt.
            ctx.fillStyle = '#39ff14';
            ctx.strokeStyle = '#39ff14';
            ctx.shadowColor = '#39ff14';
            ctx.shadowBlur = 5;
            ctx.beginPath();
            ctx.moveTo(0, -r);
            ctx.lineTo(r * 0.55, r * 0.45);
            ctx.lineTo(0, r * 0.15);
            ctx.lineTo(-r * 0.55, r * 0.45);
            ctx.closePath();
            ctx.fill();
            // Der Schwanz macht die Drehung lesbar: ohne ihn ist ein
            // symmetrischer Pfeil bei 180 Grad von 0 Grad nicht zu unterscheiden.
            ctx.shadowBlur = 0;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, r * 0.75);
            ctx.stroke();
            ctx.restore();
        }
        }

        // Text daneben: "S 12" = Richtung Sued, 12 Sektoren. Der Sektor-Anzeiger
        // bleibt die Hauptanzeige; das hier ist die Ergaenzung.
        const text = behaelter.querySelector('[data-nav-text]');
        if (text) {
            const zeltImSektor = Boolean(
                info.ziel && info.ziel.type === 'CAMP' &&
                Number.isFinite(Number(info.ziel.tileX)) &&
                typeof Game !== 'undefined' && Game.state && Game.state.sector &&
                Number(Game.state.sector.x) === info.ziel.x && Number(Game.state.sector.y) === info.ziel.y
            );
            text.textContent = fertig
                ? 'ZIEL'
                : (zeltImSektor ? `${info.himmel} ${info.felder}F` : `${info.himmel} ${info.sektoren}`);
        }
        const zielPoi = (info.ziel && info.ziel.name)
            ? info.ziel
            : (typeof UI !== 'undefined' && typeof UI.resolveWorldPoiAt === 'function' ? UI.resolveWorldPoiAt(info.ziel.x, info.ziel.y) : null);
        const zielLabel = zielPoi && zielPoi.name ? `${zielPoi.name} [${info.ziel.x}, ${info.ziel.y}]` : `Sektor [${info.ziel.x}, ${info.ziel.y}]`;
        behaelter.title = fertig
            ? `Ziel erreicht: ${zielLabel}`
            : `Ziel: ${zielLabel} - ${info.himmel}, ${info.felder} Felder`;
        behaelter.classList.toggle('nav-angekommen', fertig);
        if (typeof UI !== 'undefined' && typeof UI.updateActiveWorldTargetBanner === 'function') {
            UI.updateActiveWorldTargetBanner();
        }
    },

    // --- Karte: Marker setzen und bestaetigen -----------------------------

    // Der Marker, der auf der Karte gezeichnet wird (noch nicht bestaetigt).
    marker: null,

    // Wird vom Karten-Klick gerufen. Setzt den Marker und oeffnet das
    // Bestaetigungsfeld - aber nur, wenn der Klick kein Ziehen war.
    // `mapState` optional von aussen: die Karte haelt ihr eigenes Objekt fest
    // (Ereignis-Handler duerfen nicht von `UI.mapState` abhaengen, das beim
    // Neuaufbau ersetzt wird). Ohne Parameter wird UI.mapState genommen.
    markerSetzen: function(px, py, mapState) {
        if (typeof UI === 'undefined' || typeof Game === 'undefined') return null;
        const zustand = mapState || UI.mapState;
        if (!zustand) return null;
        const treffer = klickZuSektor(px, py, zustand, Game.MAP_W || FELDER, Game.MAP_H || FELDER);
        const {sektorX, sektorY} = treffer;
        const maxX = (Game.WORLD_W || 1) - 1;
        const maxY = (Game.WORLD_H || 1) - 1;
        if (sektorX < 0 || sektorX > maxX || sektorY < 0 || sektorY > maxY) {
            // Ausserhalb der Welt: kein Marker, keine Nachfrage. Ein Ziel, das
            // es nicht gibt, waere schlimmer als keines.
            if (typeof UI.log === 'function') UI.log('Ausserhalb der Karte', 'text-green-700');
            return null;
        }
        this.marker = {x: sektorX, y: sektorY};
        if (UI.mapState) UI.mapState.needsRender = true;
        this.bestaetigungZeigen();
        return this.marker;
    },

    markerLoeschen: function() {
        this.marker = null;
        if (typeof UI !== 'undefined' && UI.mapState) UI.mapState.needsRender = true;
    },

    bestaetigungZeigen: function() {
        const feld = document.getElementById('nav-bestaetigung');
        if (!feld || !this.marker) return;

        const spieler = this._spieler();
        const dx = (this.marker.x + 0.5 - (spieler ? spieler.x : 0)) * FELDER;
        const dy = (this.marker.y + 0.5 - (spieler ? spieler.y : 0)) * FELDER;
        const grad = peilung(dx, dy);
        const felder = Math.round(Math.sqrt(dx * dx + dy * dy));
        const himmel = himmelsrichtung(grad);

        const poi = this.marker.poi || null;
        const aktiv = this.stand();
        const istSchonAktiv = Boolean(aktiv && aktiv.x === this.marker.x && aktiv.y === this.marker.y);

        const titleEl = document.getElementById('nav-bestaetigung-title');
        const poiEl = document.getElementById('nav-bestaetigung-poi');
        const ziel = document.getElementById('nav-bestaetigung-ziel');
        const weg = document.getElementById('nav-bestaetigung-weg');
        const clearBtn = document.getElementById('nav-bestaetigung-clear');
        const cancelBtn = document.getElementById('nav-bestaetigung-cancel');

        if (titleEl) {
            if (poi) {
                titleEl.textContent = istSchonAktiv ? 'Aktives Navigationsziel' : 'Ort gewählt · Dorthin navigieren?';
            } else {
                titleEl.textContent = istSchonAktiv ? 'Aktives Ziel' : 'Ziel markiert';
            }
        }
        if (poiEl) {
            if (poi && poi.name) {
                poiEl.textContent = `${poi.icon ? poi.icon + ' ' : ''}${poi.name}${istSchonAktiv ? ' · 🎯 AKTIV' : ''}`;
                poiEl.classList.remove('hidden');
                poiEl.classList.add('flex');
            } else {
                poiEl.textContent = '';
                poiEl.classList.add('hidden');
                poiEl.classList.remove('flex');
            }
        }
        if (ziel) ziel.textContent = `[${this.marker.x}, ${this.marker.y}]`;
        if (weg) weg.textContent = `${himmel} · ${felder} Felder · ${Math.round(grad)}°`;

        // Ist der Punkt der, an dem der Spieler schon steht? Dann sagt das
        // Feld das, statt ein Ziel anzubieten, das man nicht erreichen kann.
        const schonDa = typeof Game !== 'undefined' && Game.state && Game.state.sector
            && Number(Game.state.sector.x) === this.marker.x && Number(Game.state.sector.y) === this.marker.y;
        const knopf = document.getElementById('nav-bestaetigung-ok');
        if (knopf) {
            if (poi) {
                if (istSchonAktiv) {
                    knopf.classList.add('hidden');
                } else {
                    knopf.classList.remove('hidden');
                    knopf.textContent = schonDa ? 'TROTZDEM NAVIGIEREN' : 'HIN NAVIGIEREN';
                }
            } else {
                knopf.classList.remove('hidden');
                knopf.textContent = schonDa ? 'TROTZDEM SETZEN' : 'ZIEL SETZEN';
            }
        }
        if (clearBtn) {
            clearBtn.classList.toggle('hidden', !istSchonAktiv);
        }
        if (cancelBtn) {
            cancelBtn.textContent = istSchonAktiv ? 'SCHLIESSEN' : (poi ? 'ABBRUCH' : 'VERWERFEN');
        }

        feld.classList.remove('hidden');
        feld.style.display = 'flex';
    },

    bestaetigungVerstecken: function() {
        const feld = document.getElementById('nav-bestaetigung');
        if (feld) { feld.classList.add('hidden'); feld.style.display = 'none'; }
    },

    // Der Knopf im Bestaetigungsfeld.
    bestaetigen: function() {
        if (!this.marker) return;
        const {x, y, poi} = this.marker;
        this.setzen(x, y, poi || null);
        this.bestaetigungVerstecken();
        this.marker = null;
        this.aktualisiere();
        if (typeof UI !== 'undefined') {
            if (UI.mapState) UI.mapState.needsRender = true;
            if (typeof UI.updateActiveWorldTargetBanner === 'function') UI.updateActiveWorldTargetBanner();
            if (typeof UI.updateLocationText === 'function') {
                UI._lastLocUpdate = 0;
                UI.updateLocationText();
            }
            const label = poi && poi.name ? `${poi.name} [${x}, ${y}]` : `Sektor [${x}, ${y}]`;
            if (typeof UI.log === 'function') UI.log(`Navigation: ${label}`, 'text-[#39ff14]');
        }
    },

    verwerfen: function() {
        this.bestaetigungVerstecken();
        this.markerLoeschen();
    },

    // Zeichnet auf der Sektorkarte (#game-canvas) einen klaren Pip-Boy-
    // Richtungspfeil um die Spielerfigur, solange ein Ziel ausserhalb des
    // aktuellen Sektors aktiv ist. So sieht der Spieler die Richtung direkt am
    // Charakter und nicht nur oben neben der Sektor-Anzeige.
    zeichneSpielerPfeil: function(ctx, screenPx, screenPy) {
        if (!ctx) return;
        const info = this.richtung();
        if (!info || this.angekommen()) return;
        const abstand = 28;
        ctx.save();
        ctx.translate(screenPx, screenPy);
        ctx.rotate(info.grad * Math.PI / 180);
        // Dezenter Peilbogen + leuchtende Pfeilspitze in Zielrichtung (0 Grad = Nord = oben).
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, abstand - 4, -Math.PI * 0.72, -Math.PI * 0.28);
        ctx.stroke();

        ctx.fillStyle = '#39ff14';
        ctx.strokeStyle = '#021a02';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(0, -(abstand + 7));
        ctx.lineTo(6.5, -(abstand - 4));
        ctx.lineTo(0, -(abstand - 1));
        ctx.lineTo(-6.5, -(abstand - 4));
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.restore();
    },

    // Zeichnet Marker und Ziellinie auf die Karte. Wird aus renderWorldMap
    // gerufen, direkt nach dem Spieler - damit die Linie unter dem Marker
    // liegt und der Marker ueber allem.
    zeichnen: function(ctx, mapState, felder) {
        if (typeof Game === 'undefined' || !Game.state) return;
        const s = mapState.scale;
        const ox = mapState.offsetX;
        const oy = mapState.offsetY;

        const punkt = (sektorX, sektorY) => ({
            x: (sektorX * felder + felder / 2) * s + ox,
            y: (sektorY * felder + felder / 2) * s + oy
        });

        // 1. Bestaetigtes Ziel: duenne Linie vom Spieler, dann das Kreuz.
        const ziel = this.stand();
        if (ziel) {
            const sx = Number(Game.state.sector.x) || 0;
            const sy = Number(Game.state.sector.y) || 0;
            const a = punkt(sx, sy);
            const hatZeltFeld = ziel.type === 'CAMP' && Number.isFinite(Number(ziel.tileX)) && Number.isFinite(Number(ziel.tileY));
            const b = hatZeltFeld
                ? { x: (ziel.x * felder + Number(ziel.tileX) + 0.5) * s + ox, y: (ziel.y * felder + Number(ziel.tileY) + 0.5) * s + oy }
                : punkt(ziel.x, ziel.y);
            ctx.save();
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.setLineDash([]);
            this._kreuz(ctx, b.x, b.y, 11, '#39ff14', 2);
            ctx.restore();
        }

        // 2. Der Marker, der noch bestaetigt werden muss: gelb und blinkend,
        //    damit er nicht mit dem gesetzten Ziel verwechselt wird.
        if (this.marker) {
            const m = punkt(this.marker.x, this.marker.y);
            const puls = 1 + Math.sin(Date.now() / 180) * 0.12;
            this._kreuz(ctx, m.x, m.y, 13 * puls, '#ffd700', 2);
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 215, 0, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(m.x, m.y, 20 * puls, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }
    },

    // Fadenkreuz mit Luecke in der Mitte - auf der Karte besser zu sehen als
    // ein gefuellter Punkt, der wie ein POI aussieht.
    _kreuz: function(ctx, x, y, r, farbe, dicke) {
        ctx.save();
        ctx.strokeStyle = farbe;
        ctx.lineWidth = dicke;
        ctx.beginPath();
        ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.35, y);
        ctx.moveTo(x + r * 0.35, y); ctx.lineTo(x + r, y);
        ctx.moveTo(x, y - r); ctx.lineTo(x, y - r * 0.35);
        ctx.moveTo(x, y + r * 0.35); ctx.lineTo(x, y + r);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = farbe;
        ctx.fill();
        ctx.restore();
    }
};

// ---------------------------------------------------------------------------
// Handbedienung.
//
// Zwei Wege, ein Ziel zu setzen, weil ein Klick auf der Karte nur dort geht,
// wo die Karte sichtbar ist:
//   * auf der Weltkarte: Klick/Tap setzt den Marker, dann ZIEL SETZEN;
//   * auf der Weltkarte: "ZIEL" oeffnet das Feld, in das man den Sektor
//     eintippt (bei aktivem Ziel geht das auch ueber den HUD-Pfeil). Wer die Koordinaten aus einer
//     Quest hat, muss dafuer nicht erst die Karte oeffnen und den Sektor
//     treffen.
// ---------------------------------------------------------------------------
window.UI = window.UI || {};

window.UI.oeffneNavigation = function() {
    if (typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
        if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
        return;
    }
    const feld = document.getElementById('nav-eingabe');
    if (!feld) return;
    if (typeof this.schliesseMenueUndUnterfenster === 'function') {
        this.schliesseMenueUndUnterfenster('nav-eingabe');
    }
    if (typeof this.haengeFensterEin === 'function') this.haengeFensterEin(feld);
    if (typeof this._trapEigeneOverlays === 'function') this._trapEigeneOverlays();
    if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = true;

    const ziel = Navigation.stand();
    const text = document.getElementById('nav-eingabe-stand');
    const sx = document.getElementById('nav-eingabe-x');
    const sy = document.getElementById('nav-eingabe-y');

    if (text) {
        if (ziel) {
            const info = Navigation.richtung();
            const zielPoi = (ziel.name && ziel) || (typeof UI !== 'undefined' && typeof UI.resolveWorldPoiAt === 'function' ? UI.resolveWorldPoiAt(ziel.x, ziel.y) : null);
            const poiLabel = zielPoi && zielPoi.name ? `${zielPoi.icon ? zielPoi.icon + ' ' : ''}${zielPoi.name} ` : '';
            text.innerHTML = `AKTUELL: <span class="text-[#39ff14]">${poiLabel}[${ziel.x}, ${ziel.y}]</span>`
                + (info ? ` · ${info.himmel} · ${info.felder} Felder` : '');
        } else {
            text.innerHTML = 'KEIN ZIEL GESETZT';
        }
    }
    const vorlageX = ziel ? ziel.x : (typeof Game !== 'undefined' && Game.state && Game.state.sector ? Game.state.sector.x : 0);
    const vorlageY = ziel ? ziel.y : (typeof Game !== 'undefined' && Game.state && Game.state.sector ? Game.state.sector.y : 0);
    if (sx) sx.value = vorlageX;
    if (sy) sy.value = vorlageY;

    feld.classList.remove('hidden');
    feld.style.display = 'flex';
    if (typeof this.refreshFocusables === 'function') this.refreshFocusables();
    if (sx) {
        sx.focus();
        if (typeof sx.select === 'function') sx.select();
    }
};

window.UI.schliesseNavigation = function() {
    const feld = document.getElementById('nav-eingabe');
    if (feld) { feld.classList.add('hidden'); feld.style.display = 'none'; }
    if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = false;
    if (typeof this.refreshFocusables === 'function') this.refreshFocusables();
};

// Der OK-Knopf im Eingabefeld.
window.UI.setzeNavigation = function() {
    const sx = parseInt((document.getElementById('nav-eingabe-x') || {}).value, 10);
    const sy = parseInt((document.getElementById('nav-eingabe-y') || {}).value, 10);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) {
        if (typeof UI.log === 'function') UI.log('Sektor unvollstaendig', 'text-red-400');
        return;
    }
    const maxX = (typeof Game !== 'undefined' && Game.WORLD_W ? Game.WORLD_W : 1) - 1;
    const maxY = (typeof Game !== 'undefined' && Game.WORLD_H ? Game.WORLD_H : 1) - 1;
    if (sx < 0 || sx > maxX || sy < 0 || sy > maxY) {
        // Eine Nummer ausserhalb der Welt ist keine Navigation, sondern ein
        // Tippfehler. Lieber sagen als still nichts tun.
        if (typeof UI.log === 'function') UI.log(`Sektor [${sx}, ${sy}] liegt ausserhalb (0-${maxX} / 0-${maxY})`, 'text-red-400');
        return;
    }
    Navigation.setzen(sx, sy);
    Navigation.aktualisiere();
    if (UI.mapState) UI.mapState.needsRender = true;
    if (typeof UI.updateActiveWorldTargetBanner === 'function') UI.updateActiveWorldTargetBanner();
    if (typeof UI.updateLocationText === 'function') {
        UI._lastLocUpdate = 0;
        UI.updateLocationText();
    }
    const gesetztesZiel = Navigation.stand();
    const zielLabel = gesetztesZiel && gesetztesZiel.name ? `${gesetztesZiel.name} [${sx}, ${sy}]` : `Sektor [${sx}, ${sy}]`;
    if (typeof UI.log === 'function') UI.log(`Navigation: ${zielLabel}`, 'text-[#39ff14]');
    UI.schliesseNavigation();
};

window.UI.loescheNavigation = function() {
    Navigation.loeschen();
    if (UI.mapState) UI.mapState.needsRender = true;
    if (typeof UI.updateActiveWorldTargetBanner === 'function') UI.updateActiveWorldTargetBanner();
    if (typeof UI.updateLocationText === 'function') {
        UI._lastLocUpdate = 0;
        UI.updateLocationText();
    }
    if (typeof UI.log === 'function') UI.log('Navigation aufgehoben', 'text-green-700');
    UI.schliesseNavigation();
};
