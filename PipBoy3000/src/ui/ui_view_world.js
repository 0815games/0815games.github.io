// [2026-02-21 06:30:00] ui_view_world.js - Dynamic POIs Fix

let _wmIdleTimer = null;
function _wmWakeRender(uiObj) {
    if (_wmIdleTimer !== null) {
        clearTimeout(_wmIdleTimer);
        _wmIdleTimer = null;
        if (uiObj && uiObj.mapState) uiObj.mapState.rafScheduled = false;
    }
    if (uiObj && uiObj.mapState && !uiObj.mapState.rafScheduled && typeof requestAnimationFrame === 'function') {
        uiObj.mapState.rafScheduled = true;
        requestAnimationFrame(() => {
            if (uiObj.mapState) uiObj.mapState.rafScheduled = false;
            if (typeof Game !== 'undefined' && Game && Game.state && Game.state.view === 'worldmap') {
                uiObj.renderWorldMap();
            }
        });
    }
}

Object.assign(UI, {
    mapState: {
        offsetX: 0, offsetY: 0,
        scale: 3, minScale: 0.5, maxScale: 12,
        isDragging: false, isPinching: false,
        lastX: 0, lastY: 0,
        pinchStartDist: 0, pinchStartScale: 3,
        needsRender: true,
        centeredOnce: false,
        worldBuffer: null,
        topoBuffer: null,
        topoSeed: null,
        lastRenderTime: 0,
        rafScheduled: false,
        lastExploredCount: 0,
        lastExploredSig: ''
    },

    getTouchDistance: function(t1, t2) {
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        return Math.sqrt(dx*dx + dy*dy);
    },

    initWorldMapInteraction: function() {
        const cvs = document.getElementById('world-map-canvas');
        if(!cvs) return;

        if(Game.state && Game.state.player && !this.mapState.centeredOnce) {
            const rect = cvs.getBoundingClientRect();
            if(rect.width > 0) {
                this.centerMapOnPlayer(cvs, rect);
                this.mapState.centeredOnce = true;
            }
        }

        // Buffer Init
        this.updateWorldBuffer();

        // `this` in den Ereignis-Handlern ist die Leinwand, nicht UI. Deshalb
        // hier einmal festhalten: sonst landet ein `this.mapState` aus einem
        // alten Objekt im Nichts, und der zweite Klick tut nichts mehr.
        const karte = this.mapState;

        cvs.onmousedown = (e) => {
            if(e.button !== 0) return;
            // Auf Touchscreens feuern manche Browser trotz preventDefault noch
            // synthetische Maus-Ereignisse kurz nach touchend. Die duerfen den
            // frisch gesetzten Marker weder verschieben noch doppelt ausloesen.
            if (karte.letzterTouch && Date.now() - karte.letzterTouch < 500) return;
            karte.isDragging = true;
            karte.lastX = e.clientX;
            karte.lastY = e.clientY;
            // Wo die Bewegung begann und wie weit maximal gezogen wurde. Ohne
            // maximale Ziehstrecke wuerde ein Hin-und-zurueck-Ziehen als Klick
            // durchgehen, waehrend eine feste 500-ms-Sperre jedes ruhige Zielen
            // verwirft.
            karte.downX = e.clientX;
            karte.downY = e.clientY;
            karte.maxBewegt = 0;
            cvs.style.cursor = "grabbing";
        };
        
        cvs.onmousemove = (e) => {
            if(karte.isDragging) {
                const dx = e.clientX - karte.lastX;
                const dy = e.clientY - karte.lastY;
                karte.offsetX += dx;
                karte.offsetY += dy;
                karte.lastX = e.clientX;
                karte.lastY = e.clientY;
                const dist = Math.hypot(e.clientX - (karte.downX ?? e.clientX), e.clientY - (karte.downY ?? e.clientY));
                if (dist > (karte.maxBewegt || 0)) karte.maxBewegt = dist;
                karte.needsRender = true;
                _wmWakeRender(this);
            }
        };

        // Ein Klick ist jede Geste ohne nennenswerte Bewegung (<= 10 px), egal
        // wie lange der Spieler beim Zielen die Taste gedrueckt haelt.
        // `mouseleave` zaehlt nie als Klick - dort endet eine Bewegung.
        const klickPunkt = (e) => {
            const endDist = Math.hypot(e.clientX - (karte.downX ?? -9999), e.clientY - (karte.downY ?? -9999));
            return Math.max(karte.maxBewegt || 0, endDist) <= 10;
        };

        cvs.onmouseup = (e) => {
            if (karte.letzterTouch && Date.now() - karte.letzterTouch < 500) return;
            const warKlick = karte.isDragging && klickPunkt(e);
            karte.isDragging = false;
            cvs.style.cursor = "move";
            if (!warKlick) return;
            const rect = cvs.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;
            const hitPoi = typeof this.hitTestWorldPoi === 'function' ? this.hitTestWorldPoi(px, py, karte) : null;
            if (hitPoi) {
                if (typeof this.promptWorldPoiNavigation === 'function') {
                    this.promptWorldPoiNavigation(hitPoi);
                } else if (typeof Navigation !== 'undefined' && Navigation.markerSetzen) {
                    Navigation.markerSetzen(px, py, karte);
                }
                return;
            }
            if (typeof Navigation !== 'undefined' && Navigation.markerSetzen) {
                Navigation.markerSetzen(px, py, karte);
            }
        };
        cvs.onmouseleave = () => { karte.isDragging = false; cvs.style.cursor = "move"; };

        cvs.onwheel = (e) => {
            e.preventDefault();
            const zoomFactor = 1.1;
            const dir = e.deltaY < 0 ? 1 : -1;
            let newScale = karte.scale * (dir > 0 ? zoomFactor : (1 / zoomFactor));
            newScale = Math.max(karte.minScale, Math.min(karte.maxScale, newScale));

            const rect = cvs.getBoundingClientRect();
            const mx = e.clientX - rect.left; 
            const my = e.clientY - rect.top;
            karte.offsetX = mx - ((mx - karte.offsetX) / karte.scale) * newScale;
            karte.offsetY = my - ((my - karte.offsetY) / karte.scale) * newScale;
            karte.scale = newScale;
            karte.needsRender = true;
            _wmWakeRender(this);
        };

        cvs.ontouchstart = (e) => {
            if (e.cancelable) e.preventDefault();
            karte.letzterTouch = Date.now();
            if(e.touches.length === 1) {
                karte.isDragging = true;
                karte.isPinching = false;
                karte.lastX = e.touches[0].clientX;
                karte.lastY = e.touches[0].clientY;
                karte.downX = e.touches[0].clientX;
                karte.downY = e.touches[0].clientY;
                karte.maxBewegt = 0;
                // Ein zweiter Finger macht aus dem Tippen ein Zoomen. Das wird
                // gemerkt, damit das Ende nicht als Klick durchgeht.
                karte.pinchBeruehrt = false;
            } else if (e.touches.length === 2) {
                karte.pinchBeruehrt = true;
                karte.isDragging = false;
                karte.isPinching = true;
                karte.pinchStartDist = this.getTouchDistance(e.touches[0], e.touches[1]);
                karte.pinchStartScale = karte.scale;
            }
        };

        cvs.ontouchmove = (e) => {
            if (e.cancelable) e.preventDefault();
            karte.letzterTouch = Date.now();
            if(karte.isDragging && e.touches.length === 1) {
                const dx = e.touches[0].clientX - karte.lastX;
                const dy = e.touches[0].clientY - karte.lastY;
                karte.offsetX += dx;
                karte.offsetY += dy;
                karte.lastX = e.touches[0].clientX;
                karte.lastY = e.touches[0].clientY;
                const dist = Math.hypot(
                    e.touches[0].clientX - (karte.downX ?? e.touches[0].clientX),
                    e.touches[0].clientY - (karte.downY ?? e.touches[0].clientY)
                );
                if (dist > (karte.maxBewegt || 0)) karte.maxBewegt = dist;
                karte.needsRender = true;
                _wmWakeRender(this);
            } else if(karte.isPinching && e.touches.length === 2) {
                const newDist = this.getTouchDistance(e.touches[0], e.touches[1]);
                const scaleRatio = newDist / karte.pinchStartDist;
                let newScale = karte.pinchStartScale * scaleRatio;
                newScale = Math.max(karte.minScale, Math.min(karte.maxScale, newScale));
                const rect = cvs.getBoundingClientRect();
                const mx = ((e.touches[0].clientX + e.touches[1].clientX) / 2) - rect.left;
                const my = ((e.touches[0].clientY + e.touches[1].clientY) / 2) - rect.top;
                karte.offsetX = mx - ((mx - karte.offsetX) / karte.scale) * newScale;
                karte.offsetY = my - ((my - karte.offsetY) / karte.scale) * newScale;
                karte.scale = newScale;
                karte.needsRender = true;
                _wmWakeRender(this);
            }
        };
        
        cvs.ontouchend = (e) => {
            // preventDefault unterbindet den synthetischen Ghost-Click, der
            // sonst unmittelbar auf das frisch eingeblendete #nav-bestaetigung
            // (z. B. VERWERFEN) faellt.
            if (e.cancelable) e.preventDefault();
            karte.letzterTouch = Date.now();
            const beruhrung = e.changedTouches && e.changedTouches[0];
            const endDist = beruhrung
                ? Math.hypot(beruhrung.clientX - (karte.downX ?? -9999), beruhrung.clientY - (karte.downY ?? -9999))
                : 9999;
            const warTipp = karte.isDragging && !karte.pinchBeruehrt
                && beruhrung
                && Math.max(karte.maxBewegt || 0, endDist) <= 14;
            karte.isDragging = false;
            if(e.touches.length < 2) karte.isPinching = false;
            if(!warTipp) return;
            const rect = cvs.getBoundingClientRect();
            const px = beruhrung.clientX - rect.left;
            const py = beruhrung.clientY - rect.top;
            const hitPoi = typeof this.hitTestWorldPoi === 'function' ? this.hitTestWorldPoi(px, py, karte) : null;
            if (hitPoi) {
                if (typeof this.promptWorldPoiNavigation === 'function') {
                    this.promptWorldPoiNavigation(hitPoi);
                } else if (typeof Navigation !== 'undefined' && Navigation.markerSetzen) {
                    Navigation.markerSetzen(px, py, karte);
                }
                return;
            }
            if (typeof Navigation !== 'undefined' && Navigation.markerSetzen) {
                Navigation.markerSetzen(px, py, karte);
            }
        };

        cvs.ontouchcancel = () => {
            karte.isDragging = false;
            karte.isPinching = false;
        };
    },

    updateWorldBuffer: function() {
        if(!Game.state || !Game.state.explored) return;

        const mapW = Game.MAP_W || 50;
        const mapH = Game.MAP_H || 50;
        const totalW = (Game.WORLD_W || 10) * mapW;
        const totalH = (Game.WORLD_H || 10) * mapH;
        const worldSeed = (typeof WorldGen !== 'undefined' && Number.isFinite(Number(WorldGen._seed)))
            ? Number(WorldGen._seed)
            : (Game.state.worldSeed || 12345);

        // Vorkriegs-Höhenlinien-/Topo-Scan einmalig pro Seed erzeugen (unterhalb des Nebels)
        if (!this.mapState.topoBuffer || this.mapState.topoSeed !== worldSeed ||
            this.mapState.topoBuffer.width !== totalW || this.mapState.topoBuffer.height !== totalH) {
            const tb = this.mapState.topoBuffer || document.createElement('canvas');
            tb.width = totalW;
            tb.height = totalH;
            const tctx = tb.getContext('2d');
            if (tctx) {
                tctx.fillStyle = '#030804';
                tctx.fillRect(0, 0, totalW, totalH);
                const wg = typeof WorldGen !== 'undefined' ? WorldGen : null;
                if (wg && typeof wg.getElevationAtGlobal === 'function' && typeof tctx.createImageData === 'function') {
                    const img = tctx.createImageData(totalW, totalH);
                    const data = img.data;
                    // Vorab Elevation-Gitter mit 2px-Schritt berechnen und bilinear interpolieren für sofortigen Aufbau
                    const step = 2;
                    const gw = Math.ceil(totalW / step) + 2;
                    const gh = Math.ceil(totalH / step) + 2;
                    const elevGrid = new Float32Array(gw * gh);
                    for (let gy = 0; gy < gh; gy++) {
                        for (let gx = 0; gx < gw; gx++) {
                            elevGrid[gy * gw + gx] = wg.getElevationAtGlobal(gx * step, gy * step);
                        }
                    }
                    const sampleElev = (x, y) => {
                        const fx = x / step;
                        const fy = y / step;
                        const ix = Math.floor(fx);
                        const iy = Math.floor(fy);
                        const tx = fx - ix;
                        const ty = fy - iy;
                        const a = elevGrid[iy * gw + ix];
                        const b = elevGrid[iy * gw + ix + 1];
                        const c = elevGrid[(iy + 1) * gw + ix];
                        const d = elevGrid[(iy + 1) * gw + ix + 1];
                        return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
                    };
                    for (let y = 0; y < totalH; y++) {
                        for (let x = 0; x < totalW; x++) {
                            const e = sampleElev(x, y);
                            const eW = x > 0 ? sampleElev(x - 1, y) : e;
                            const eN = y > 0 ? sampleElev(x, y - 1) : e;
                            // NW-Schräglicht-Hillshade + Iso-Höhenlinien
                            const slope = (e - eW) * 10.5 + (e - eN) * 10.5;
                            const shade = Math.max(-18, Math.min(28, slope * 20));
                            const band = Math.floor(e * 14);
                            const isContour = (x > 0 && Math.floor(eW * 14) !== band) || (y > 0 && Math.floor(eN * 14) !== band);
                            const isRiver = wg.isGlobalRiver ? wg.isGlobalRiver(x, y) : false;
                            const idx = (y * totalW + x) * 4;
                            if (isRiver) {
                                data[idx] = 12;
                                data[idx + 1] = 56;
                                data[idx + 2] = 68;
                                data[idx + 3] = 255;
                            } else if (isContour) {
                                data[idx] = 22;
                                data[idx + 1] = Math.min(155, Math.round(78 + e * 58));
                                data[idx + 2] = 30;
                                data[idx + 3] = 255;
                            } else {
                                const baseG = Math.round(14 + e * 28 + shade);
                                data[idx] = Math.max(2, Math.round(baseG * 0.28));
                                data[idx + 1] = Math.max(8, Math.min(82, baseG));
                                data[idx + 2] = Math.max(4, Math.round(baseG * 0.36));
                                data[idx + 3] = 255;
                            }
                        }
                    }
                    tctx.putImageData(img, 0, 0);

                    // Krater-Messringe als schwache Vorkriegs-Gefahrenkreise im Nebel
                    if (Array.isArray(wg._craters)) {
                        tctx.save();
                        tctx.strokeStyle = 'rgba(234, 179, 8, 0.28)';
                        tctx.lineWidth = 1;
                        if (typeof tctx.setLineDash === 'function') tctx.setLineDash([3, 3]);
                        for (const c of wg._craters) {
                            tctx.beginPath();
                            tctx.arc(c.cx, c.cy, c.radius, 0, Math.PI * 2);
                            tctx.stroke();
                        }
                        if (typeof tctx.setLineDash === 'function') tctx.setLineDash([]);
                        tctx.restore();
                    }

                    // Vorkriegs-Überlandstraßen-Spur (gestrichelt, dunkelgrün)
                    if (wg.sectorRoads && typeof wg.sectorRoads === 'object') {
                        tctx.save();
                        tctx.strokeStyle = 'rgba(57, 255, 20, 0.20)';
                        tctx.lineWidth = 1.2;
                        if (typeof tctx.setLineDash === 'function') tctx.setLineDash([4, 4]);
                        tctx.beginPath();
                        for (const [k, dirs] of Object.entries(wg.sectorRoads)) {
                            const [rx, ry] = k.split(',').map(Number);
                            if (!Array.isArray(dirs) || !Number.isFinite(rx) || !Number.isFinite(ry)) continue;
                            const cx = rx * mapW + mapW / 2;
                            const cy = ry * mapH + mapH / 2;
                            if (dirs.includes('E')) { tctx.moveTo(cx, cy); tctx.lineTo((rx + 1) * mapW + mapW / 2, cy); }
                            if (dirs.includes('S')) { tctx.moveTo(cx, cy); tctx.lineTo(cx, (ry + 1) * mapH + mapH / 2); }
                        }
                        tctx.stroke();
                        if (typeof tctx.setLineDash === 'function') tctx.setLineDash([]);
                        tctx.restore();
                    }
                }
            }
            this.mapState.topoBuffer = tb;
            this.mapState.topoSeed = worldSeed;
            this.mapState.needsRender = true;
        }

        if(!this.mapState.worldBuffer) {
            this.mapState.worldBuffer = document.createElement('canvas');
            this.mapState.worldBuffer.width = totalW;
            this.mapState.worldBuffer.height = totalH;
            const ctx = this.mapState.worldBuffer.getContext('2d');
            if (ctx && typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, totalW, totalH);
            this.mapState.lastExploredCount = 0;
            this.mapState.lastExploredSig = '';
        }

        const ctx = this.mapState.worldBuffer.getContext('2d');
        const keys = Object.keys(Game.state.explored);
        let lenSum = 0;
        for (let i = 0; i < keys.length; i++) {
            const v = Game.state.explored[keys[i]];
            lenSum += typeof v === 'string' ? v.length : 1;
        }
        const rev = (typeof window !== 'undefined' && window.ExploredCodec) ? window.ExploredCodec.rev : 0;
        const sig = `${rev}:${keys.length}:${lenSum}`;
        if (sig === this.mapState.lastExploredSig && (!this.mapState.worldSeedPainted || this.mapState.worldSeedPainted === worldSeed)) return;

        // Bei Seedwechsel / Zurücksetzen sauber neu aufbauen
        if (typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, totalW, totalH);

        const colors = {
            '.': '#52473c', ',': '#747982', '_': '#c49248', '"': '#28661b',
            ';': '#335527', '~': '#1e48b8', 'h': '#7c7856', '^': '#968874', 'Y': '#c5ced6',
            '#': '#2b2d30', '=': '#686c73', '+': '#8b5e34', 't': '#184a10',
            'V': '#ffcc00', 'C': '#ff4400', 'O': '#22d3ee', 'Z': '#facc15', 'G': '#cccccc', 'X': '#8B4513',
            'S': '#00e5ff', 'H': '#a855f7', 'A': '#ef4444', 'R': '#f97316', 'K': '#39ff14'
        };

        const paintPixel = (gx, gy, ch) => {
            ctx.fillStyle = colors[ch] || '#52473c';
            ctx.fillRect(gx, gy, 1, 1);
            // 2.5D-Relief-Schattierung für erhabene Strukturen auf der Weltkarte
            if (ch === 'Y' || ch === '^' || ch === '#' || ch === 't') {
                ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
                ctx.fillRect(gx, gy + 1, 1, 1);
            } else if (ch === 'h') {
                ctx.fillStyle = 'rgba(255, 255, 230, 0.16)';
                ctx.fillRect(gx, Math.max(0, gy - 1), 1, 1);
                ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
                ctx.fillRect(gx, gy + 1, 1, 1);
            }
        };

        keys.forEach(key => {
            if (key.startsWith('s:')) {
                const [sx, sy] = key.slice(2).split(',').map(Number);
                if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
                const val = Game.state.explored[key];
                const grid = (typeof window !== 'undefined' && window.ExploredCodec)
                    ? window.ExploredCodec.decodeGrid(val, mapW * mapH)
                    : null;
                if (!grid) return;
                for (let idx = 0; idx < grid.length; idx++) {
                    const ch = grid[idx];
                    if (ch === ' ') continue;
                    const lx = idx % mapW;
                    const ly = Math.floor(idx / mapW);
                    paintPixel(sx * mapW + lx, sy * mapH + ly, ch);
                }
                return;
            }
            const parts = key.split('_');
            if(parts.length !== 2) return;
            
            const [sx, sy] = parts[0].split(',').map(Number);
            const [lx, ly] = parts[1].split(',').map(Number);
            if (!Number.isFinite(sx) || !Number.isFinite(sy) || !Number.isFinite(lx) || !Number.isFinite(ly)) return;
            
            const tileChar = Game.state.explored[key];
            paintPixel(sx * mapW + lx, sy * mapH + ly, tileChar);
        });

        this.mapState.lastExploredCount = keys.length;
        this.mapState.lastExploredSig = sig;
        this.mapState.worldSeedPainted = worldSeed;
        this.mapState.needsRender = true;
    },

    collectWorldPois: function() {
        const meta = {
            V: { icon: '⚙️', name: 'Vault 101', desc: 'Sicherer Ausgangspunkt, Klinik-Terminal & Basis', farbe: '#fde047' },
            C: { icon: '🏙️', name: 'Rusty Springs', desc: 'Handelszentrum mit Moiras Laden, Klinik, Werkbank, Fundbörse & Kopfgeld-Brett', farbe: '#fb923c' },
            O: { icon: '🌴', name: 'Oase Neu-Arroyo', desc: 'Grüne Hydroponik-Siedlung mit Heilquelle, Botanik-Handel & Stadtplatz', farbe: '#22d3ee' },
            Z: { icon: '🏰', name: 'Stahl-Zitadelle', desc: 'Befestigte Bastion mit Waffenkammer, Taktik-Simulator & Mod-Werkbank', farbe: '#facc15' },
            G: { icon: '👻', name: 'Geisterstadt', desc: 'Verlassene Ruinen im radioaktiven Nebel', farbe: '#c084fc' },
            Q: { icon: '☢️', name: 'Overlord-Bunker', desc: 'Vorkriegs-Zentralbunker (3 Ebenen · Kampagnen-Finale)', farbe: '#f59e0b' },
            S: { icon: '🛒', name: 'Supermarkt', desc: 'Dungeon (3 Ebenen) · Vorräte & Plünderer', farbe: '#38bdf8' },
            H: { icon: '🕳️', name: 'Verstrahlte Höhle', desc: 'Dungeon (3 Ebenen) · Mutierte Kreaturen', farbe: '#a855f7' },
            A: { icon: '☢️', name: 'Militärbunker', desc: 'Dungeon (3 Ebenen) · Vorkriegs-Technologie & Roboter', farbe: '#f87171' },
            R: { icon: '💀', name: 'Raider-Lager', desc: 'Dungeon (3 Ebenen) · Bewaffnete Plünderer', farbe: '#fb923c' },
            K: { icon: '📡', name: 'Funkturm', desc: 'Dungeon-Labyrinth (3 Ebenen) · Funkrelais & Beute', farbe: '#39ff14' },
            CAMP: { icon: '⛺', name: 'Eigenes Lager', desc: 'Aufgebautes Zelt mit Lagertruhe & Werkbank', farbe: '#facc15' }
        };
        const liste = [];
        const gesehen = new Set();
        const addPoi = (x, y, type, extra = null) => {
            const sx = Number(x), sy = Number(y);
            if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
            const schluessel = `${type}@${sx},${sy}`;
            if (gesehen.has(schluessel)) return;
            gesehen.add(schluessel);
            const info = meta[type] || { icon: '❓', name: 'Unbekannter Ort', desc: 'Entdeckter Wegpunkt', farbe: '#ffffff' };
            liste.push(Object.assign({ x: sx, y: sy, type, icon: info.icon, name: info.name, desc: info.desc, farbe: info.farbe }, extra || {}));
        };

        // Stufe 1: Am Spielstart ist ausschließlich Vault 101 sichtbar.
        if (typeof WorldGen !== 'undefined' && WorldGen.locations && WorldGen.locations.vault) {
            addPoi(WorldGen.locations.vault.x, WorldGen.locations.vault.y, 'V');
        } else if (Game.state && Array.isArray(Game.state.worldPOIs)) {
            Game.state.worldPOIs.forEach(p => { if (p && p.type === 'V') addPoi(p.x, p.y, 'V'); });
        }

        if (Game.state && Game.state.camp && Game.state.camp.sector) {
            addPoi(Game.state.camp.sector.x, Game.state.camp.sector.y, 'CAMP');
        }
        if (Game.state && (Game.state._vaultArchiveRead || window.StoryCampaign?.isOverlordUnlocked(Game.state)) && typeof WorldGen !== 'undefined' && WorldGen.locations && WorldGen.locations.overlord) {
            addPoi(WorldGen.locations.overlord.x, WorldGen.locations.overlord.y, 'Q');
        }

        // Stufe 3: Exakte Punkte erst, sobald der POI im Sektor entdeckt wurde.
        const discoveredBySector = new Set();
        if (Game.state && Game.state.discoveredPOIs && typeof Game.state.discoveredPOIs === 'object') {
            Object.entries(Game.state.discoveredPOIs).forEach(([sk, types]) => {
                if (!Array.isArray(types) || types.length === 0) return;
                const [sx, sy] = sk.split(',').map(Number);
                types.forEach(t => {
                    addPoi(sx, sy, t);
                    discoveredBySector.add(`${sx},${sy}`);
                });
            });
        }

        // Stufe 2: Beim Erreichen eines Sektors nur anzeigen, DASS ein noch
        // unentdeckter POI in diesem Sektor liegt (ohne Position/Typ zu verraten).
        if (Game.state) {
            const reached = new Set();
            if (Game.state.sector) reached.add(`${Number(Game.state.sector.x)},${Number(Game.state.sector.y)}`);
            if (Array.isArray(Game.state.visitedSectors)) {
                Game.state.visitedSectors.forEach(sk => { if (typeof sk === 'string') reached.add(sk); });
            }
            const wgSeed = (typeof WorldGen !== 'undefined' && Number.isFinite(Number(WorldGen._seed))) ? Number(WorldGen._seed) : null;
            const locs = (typeof WorldGen !== 'undefined' && WorldGen.locations) ? WorldGen.locations : null;
            reached.forEach(sk => {
                if (discoveredBySector.has(sk)) return;
                const [sx, sy] = sk.split(',').map(Number);
                if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
                let hasHiddenPoi = false;
                if (locs) {
                    if ((locs.city && locs.city.x === sx && locs.city.y === sy) ||
                        (locs.oasis && locs.oasis.x === sx && locs.oasis.y === sy) ||
                        (locs.citadel && locs.citadel.x === sx && locs.citadel.y === sy) ||
                        (locs.ghostTown && locs.ghostTown.x === sx && locs.ghostTown.y === sy) ||
                        (locs.overlord && locs.overlord.x === sx && locs.overlord.y === sy)) {
                        hasHiddenPoi = true;
                    }
                    if (!hasHiddenPoi && !(locs.vault && locs.vault.x === sx && locs.vault.y === sy) && wgSeed !== null) {
                        const sectorRNG = Math.abs((sx * 17 + sy * 23 + wgSeed) % 100);
                        if (sectorRNG < 18) hasHiddenPoi = true;
                    }
                }
                if (hasHiddenPoi) {
                    addPoi(sx, sy, 'SIGNAL', {
                        icon: '❓',
                        name: `Signal [${sx},${sy}]`,
                        desc: 'In diesem Sektor liegt ein unentdeckter Ort. Suche ihn auf der Sektorkarte!',
                        farbe: '#eab308',
                        isSectorHint: true
                    });
                }
            });
        }

        if (Game.state && window.SectorEvents && typeof window.SectorEvents.ensureActive === 'function') {
            const activeEvents = window.SectorEvents.ensureActive(Game.state, 1);
            activeEvents.forEach(ev => {
                const def = window.SectorEvents.TYPES.find(t => t.id === ev.type);
                if (!def) return;
                liste.push({
                    x: Number(ev.x),
                    y: Number(ev.y),
                    type: `EVENT_${ev.type}`,
                    icon: def.icon,
                    name: def.name,
                    desc: def.desc,
                    farbe: def.farbe,
                    isSectorEvent: true
                });
            });
        }

        return liste;
    },

    hitTestWorldPoi: function(px, py, mapState) {
        const zustand = mapState || this.mapState;
        if (!zustand || !Game || !Game.state) return null;
        const s = zustand.scale;
        const ox = zustand.offsetX;
        const oy = zustand.offsetY;
        const mapW = Game.MAP_W || 50;
        const mapH = Game.MAP_H || 50;
        const pois = this.collectWorldPois();
        let bester = null;
        let minDist = 22;
        for (const poi of pois) {
            let cx = (poi.x * mapW + (mapW / 2)) * s + ox;
            let cy = (poi.y * mapH + (mapH / 2)) * s + oy;
            if (poi.isSectorHint) {
                cx = (poi.x + 1) * mapW * s + ox - 12;
                cy = poi.y * mapH * s + oy + 12;
            } else if (poi.type === 'CAMP' && Game.state.camp) {
                const lx = Number.isFinite(Number(Game.state.camp.x)) ? Number(Game.state.camp.x) : (mapW / 2);
                const ly = Number.isFinite(Number(Game.state.camp.y)) ? Number(Game.state.camp.y) : (mapH / 2);
                cx = (poi.x * mapW + lx + 0.5) * s + ox;
                cy = (poi.y * mapH + ly + 0.5) * s + oy;
            }
            const dist = Math.hypot(px - cx, py - cy);
            if (dist <= minDist) {
                minDist = dist;
                bester = poi;
            }
        }
        return bester;
    },

    resolveWorldPoiAt: function(sektorX, sektorY) {
        const sx = Number(sektorX);
        const sy = Number(sektorY);
        if (!Number.isFinite(sx) || !Number.isFinite(sy)) return null;
        const pois = this.collectWorldPois();
        const treffer = pois.filter(p => Number(p.x) === sx && Number(p.y) === sy);
        if (treffer.length === 0) return null;
        return treffer.find(p => !p.isSectorHint && !p.isSectorEvent)
            || treffer.find(p => !p.isSectorHint)
            || treffer[0];
    },

    promptWorldPoiNavigation: function(poi) {
        if (!poi) return;
        const sx = Number(poi.x);
        const sy = Number(poi.y);
        if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
        if (typeof Navigation !== 'undefined' && typeof Navigation.bestaetigungZeigen === 'function') {
            Navigation.marker = { x: sx, y: sy, poi };
            if (this.mapState) this.mapState.needsRender = true;
            Navigation.bestaetigungZeigen();
            return;
        }
        this.selectWorldPoi(sx, sy, poi.name);
    },

    clearWorldNavFromPrompt: function() {
        if (typeof Navigation !== 'undefined') {
            if (typeof Navigation.loeschen === 'function') Navigation.loeschen();
            if (typeof Navigation.verwerfen === 'function') Navigation.verwerfen();
        }
        if (this.mapState) this.mapState.needsRender = true;
        if (typeof this.updateActiveWorldTargetBanner === 'function') this.updateActiveWorldTargetBanner();
        this._lastLocUpdate = 0;
        if (typeof this.updateLocationText === 'function') this.updateLocationText();
        if (typeof this.log === 'function') this.log('Navigation aufgehoben', 'text-green-700');
    },

    focusActiveNavTarget: function() {
        const ziel = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        if (!ziel) return;
        this.focusWorldPoi(ziel.x, ziel.y);
    },

    updateActiveWorldTargetBanner: function() {
        const box = document.getElementById('worldmap-active-target');
        const txtEl = document.getElementById('worldmap-active-target-text');
        if (!box || !txtEl) return;
        const ziel = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        if (!ziel) {
            box.classList.add('hidden');
            box.style.display = 'none';
            txtEl.textContent = '';
            return;
        }
        const poi = this.resolveWorldPoiAt(ziel.x, ziel.y) || (ziel.name ? ziel : null);
        const poiName = poi && poi.name ? `${poi.icon ? poi.icon + ' ' : ''}${poi.name.toUpperCase()}` : `SEKTOR`;
        const angekommen = (typeof Navigation.angekommen === 'function') && Navigation.angekommen();
        const info = (!angekommen && typeof Navigation.richtung === 'function') ? Navigation.richtung() : null;
        const status = angekommen
            ? 'ERREICHT'
            : (info ? `${info.himmel} · ${info.felder} Felder` : '');
        txtEl.textContent = `🎯 ZIEL: ${poiName} [${ziel.x}, ${ziel.y}]${status ? ' · ' + status : ''}`;
        box.classList.remove('hidden');
        box.style.display = 'block';
    },

    worldPoiFilter: 'all',
    worldPoiSearch: '',
    _worldPoiSelected: null,

    setWorldPoiFilter: function(filterId) {
        this.worldPoiFilter = ['all', 'towns', 'dungeons', 'events'].includes(filterId) ? filterId : 'all';
        this.openWorldPoiWindow(this._worldPoiSelected || null);
    },

    setWorldPoiSearch: function(query) {
        this.worldPoiSearch = String(query || '');
        this.openWorldPoiWindow(this._worldPoiSelected || null);
    },

    _getWorldPoiCategory: function(poi) {
        if (!poi) return 'events';
        if (poi.isSectorEvent || poi.isSectorHint || poi.type === 'SIGNAL') return 'events';
        if (['S', 'H', 'A', 'R', 'K', 'Q'].includes(poi.type)) return 'dungeons';
        return 'towns';
    },

    openWorldPoiWindow: function(selectedPoi = null) {
        const overlay = document.getElementById('worldmap-poi-overlay');
        const list = document.getElementById('worldmap-poi-list');
        if (!overlay || !list) return;
        this._worldPoiSelected = selectedPoi || null;
        if (typeof this._trapEigeneOverlays === 'function') this._trapEigeneOverlays();

        const pois = this.collectWorldPois();
        const activeNav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        const spieler = (typeof Navigation !== 'undefined' && typeof Navigation._spieler === 'function')
            ? Navigation._spieler()
            : (Game.state && Game.state.sector ? { x: Game.state.sector.x + 0.5, y: Game.state.sector.y + 0.5 } : { x: 0.5, y: 0.5 });

        const searchEl = document.getElementById('worldmap-poi-search');
        const wasSearchFocused = typeof document !== 'undefined' && document.activeElement === searchEl;
        const selStart = wasSearchFocused && searchEl ? searchEl.selectionStart : null;
        const selEnd = wasSearchFocused && searchEl ? searchEl.selectionEnd : null;
        if (searchEl && searchEl.value !== (this.worldPoiSearch || '')) {
            searchEl.value = this.worldPoiSearch || '';
        }

        const catCounts = { all: pois.length, towns: 0, dungeons: 0, events: 0 };
        const enriched = pois.map(poi => {
            const cat = this._getWorldPoiCategory(poi);
            catCounts[cat]++;
            const dx = (poi.x + 0.5 - spieler.x) * (Game.MAP_W || 50);
            const dy = (poi.y + 0.5 - spieler.y) * (Game.MAP_H || 50);
            const felder = Math.round(Math.hypot(dx, dy));
            const grad = (typeof Navigation !== 'undefined' && Navigation.peilung) ? Navigation.peilung(dx, dy) : 0;
            const richtung = (typeof Navigation !== 'undefined' && Navigation.himmelsrichtung) ? Navigation.himmelsrichtung(grad) : '';
            const amOrt = Boolean(Game.state && Game.state.sector && Number(Game.state.sector.x) === poi.x && Number(Game.state.sector.y) === poi.y);
            const istAktivesZiel = Boolean(activeNav && activeNav.x === poi.x && activeNav.y === poi.y);
            return { poi, cat, felder, richtung, amOrt, istAktivesZiel };
        });

        const filterBar = document.getElementById('worldmap-poi-filters');
        const activeFilter = this.worldPoiFilter || 'all';
        if (filterBar) {
            const tabs = [
                ['all', 'ALLE'],
                ['towns', 'STÄDTE/CAMP'],
                ['dungeons', 'DUNGEONS'],
                ['events', 'EREIGNISSE']
            ];
            filterBar.innerHTML = tabs.map(([id, lbl]) => {
                const active = id === activeFilter;
                return `<button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" onclick="UI.setWorldPoiFilter('${id}')" class="px-2 py-0.5 text-[10px] font-mono border rounded transition-colors ${active ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-900 bg-black/60 text-green-400 hover:border-green-500'}">${lbl} (${catCounts[id] || 0})</button>`;
            }).join('');
        }

        const qLow = String(this.worldPoiSearch || '').trim().toLowerCase();
        const visible = enriched.filter(({ poi, cat }) => {
            if (activeFilter !== 'all' && cat !== activeFilter) return false;
            if (!qLow) return true;
            const hay = `${poi.name || ''} ${poi.desc || ''} ${poi.type || ''} [${poi.x},${poi.y}] ${poi.x},${poi.y}`.toLowerCase();
            return hay.includes(qLow);
        });
        visible.sort((a, b) => {
            if (a.istAktivesZiel !== b.istAktivesZiel) return a.istAktivesZiel ? -1 : 1;
            if (a.amOrt !== b.amOrt) return a.amOrt ? -1 : 1;
            return a.felder - b.felder;
        });

        list.innerHTML = '';
        if (pois.length === 0) {
            list.innerHTML = '<div class="text-sm text-green-600 italic p-3 text-center">Noch keine Orte entdeckt. Erkunde Sektoren auf der Karte.</div>';
        } else if (visible.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'text-sm text-green-500 italic p-3 text-center';
            empty.textContent = 'Keine passenden Orte gefunden.';
            list.appendChild(empty);
        } else {
            visible.forEach(({ poi, felder, richtung, amOrt, istAktivesZiel }) => {
                const istGewaehlt = selectedPoi && selectedPoi.x === poi.x && selectedPoi.y === poi.y && selectedPoi.type === poi.type;

                const card = document.createElement('div');
                card.className = istAktivesZiel
                    ? 'border-2 border-[#39ff14] bg-green-950/35 shadow-[0_0_12px_rgba(57,255,20,0.22)] p-2.5 flex flex-col gap-1.5'
                    : (istGewaehlt
                        ? 'border-2 border-yellow-400 bg-yellow-950/30 p-2.5 flex flex-col gap-1.5'
                        : 'border border-green-800 bg-[#021202] p-2.5 flex flex-col gap-1.5');
                card.innerHTML = `<div class="flex items-start justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><span class="text-xl shrink-0">${poi.icon}</span><div class="min-w-0"><div class="font-bold text-base text-[#39ff14] leading-tight truncate flex items-center gap-1.5"><span class="truncate">${poi.name}</span>${istAktivesZiel ? '<span class="text-[10px] px-1.5 py-0.5 border border-[#39ff14] text-[#39ff14] bg-black/70 shrink-0">🎯 ZIEL</span>' : ''}</div><div class="text-xs text-green-500 leading-snug">${poi.desc}</div></div></div><span class="text-xs font-mono text-yellow-400 shrink-0">[${poi.x}, ${poi.y}]</span></div><div class="flex items-center justify-between gap-2 text-xs text-green-400 border-t border-green-900/60 pt-1.5"><span>${amOrt ? 'HIER IM SEKTOR' : `${richtung} · ${felder} Felder`}</span><div class="flex gap-1.5 shrink-0"><button type="button" data-poi-action="focus" class="action-button px-2.5 py-1 text-xs border-green-700 text-green-300" style="min-height: 1.75rem; margin: 0;">ZEIGEN</button>${istAktivesZiel
                                ? '<button type="button" data-poi-action="clear" class="action-button px-2.5 py-1 text-xs border-red-600 text-red-400 font-bold" style="min-height: 1.75rem; margin: 0;">AUFHEBEN</button>'
                                : '<button type="button" data-poi-action="nav" class="action-button px-2.5 py-1 text-xs border-[#39ff14] text-[#39ff14] font-bold" style="min-height: 1.75rem; margin: 0;">ALS ZIEL</button>'
                            }</div></div>`;
                card.querySelector('[data-poi-action="focus"]').onclick = () => this.focusWorldPoi(poi.x, poi.y);
                const navBtn = card.querySelector('[data-poi-action="nav"]');
                if (navBtn) navBtn.onclick = () => this.selectWorldPoi(poi.x, poi.y, poi.name, poi);
                const clearBtn = card.querySelector('[data-poi-action="clear"]');
                if (clearBtn) clearBtn.onclick = () => {
                    if (typeof Navigation !== 'undefined' && typeof Navigation.loeschen === 'function') Navigation.loeschen();
                    this.openWorldPoiWindow(selectedPoi);
                };
                list.appendChild(card);
            });
        }

        overlay.classList.remove('hidden');
        overlay.style.display = 'flex';
        if (wasSearchFocused && searchEl && typeof searchEl.focus === 'function') {
            searchEl.focus();
            if (typeof selStart === 'number' && typeof searchEl.setSelectionRange === 'function') {
                try { searchEl.setSelectionRange(selStart, selEnd ?? selStart); } catch (_) {}
            }
        } else {
            const closeBtn = document.getElementById('worldmap-poi-close');
            if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
        }
    },

    closeWorldPoiWindow: function() {
        const overlay = document.getElementById('worldmap-poi-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.style.display = 'none';
        }
    },

    selectWorldPoi: function(sektorX, sektorY, name, poiObj = null) {
        const meta = poiObj || this.resolveWorldPoiAt(sektorX, sektorY) || (name ? { name } : null);
        if (typeof Navigation !== 'undefined' && typeof Navigation.setzen === 'function') {
            Navigation.setzen(sektorX, sektorY, meta);
            Navigation.aktualisiere();
        }
        this.closeWorldPoiWindow();
        if (this.mapState) this.mapState.needsRender = true;
        if (typeof this.updateActiveWorldTargetBanner === 'function') this.updateActiveWorldTargetBanner();
        this._lastLocUpdate = 0;
        this.updateLocationText();
        if (typeof this.log === 'function') {
            this.log(`Navigation: ${name || (meta && meta.name) || 'Wegpunkt'} [${sektorX}, ${sektorY}]`, 'text-[#39ff14]');
        }
    },

    focusWorldPoi: function(sektorX, sektorY) {
        const cvs = document.getElementById('world-map-canvas');
        if (cvs && this.mapState && Game) {
            const rect = cvs.getBoundingClientRect();
            const mapW = Game.MAP_W || 50;
            const mapH = Game.MAP_H || 50;
            const gx = sektorX * mapW + mapW / 2;
            const gy = sektorY * mapH + mapH / 2;
            this.mapState.offsetX = (rect.width / 2) - (gx * this.mapState.scale);
            this.mapState.offsetY = (rect.height / 2) - (gy * this.mapState.scale);
            this.mapState.needsRender = true;
        }
        this.closeWorldPoiWindow();
    },

    centerMapOnPlayer: function(cvs, rect) {
        if(!Game.state) return;
        const compact = Boolean(rect && ((rect.height > 0 && rect.height < 360) || (rect.width > 0 && rect.width < 360)));
        this.mapState.scale = compact ? 2 : 3;
        const globalX = Game.state.sector.x * Game.MAP_W + Game.state.player.x;
        const globalY = Game.state.sector.y * Game.MAP_H + Game.state.player.y;
        this.mapState.offsetX = (rect.width / 2) - (globalX * this.mapState.scale);
        this.mapState.offsetY = (rect.height / 2) - (globalY * this.mapState.scale);
        this.mapState.needsRender = true;
    },

    centerWorldMapOnPlayer: function() {
        if (typeof window !== 'undefined' && window.World3D && window.World3D.isWorldMapHoloActive()) {
            window.World3D.centerWorldMapOnPlayer();
            return;
        }
        const cvs = document.getElementById('world-map-canvas');
        if (!cvs) return;
        const rect = cvs.getBoundingClientRect();
        this.centerMapOnPlayer(cvs, rect);
        this.mapState.centeredOnce = true;
    },

    zoomWorldMap: function(factor) {
        if (typeof window !== 'undefined' && window.World3D && window.World3D.isWorldMapHoloActive()) {
            window.World3D.zoomWorldMap(factor);
            return;
        }
        const cvs = document.getElementById('world-map-canvas');
        const karte = this.mapState;
        if (!cvs || !karte) return;
        const rect = cvs.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        let newScale = karte.scale * Number(factor || 1);
        newScale = Math.max(karte.minScale, Math.min(karte.maxScale, newScale));
        karte.offsetX = cx - ((cx - karte.offsetX) / karte.scale) * newScale;
        karte.offsetY = cy - ((cy - karte.offsetY) / karte.scale) * newScale;
        karte.scale = newScale;
        karte.needsRender = true;
    },

    renderWorldMap: function() {
        if (!Game || !Game.state) return;

        const cvs = document.getElementById('world-map-canvas');
        if(!cvs) return;
        const ctx = cvs.getContext('2d');
        if (typeof this.updateActiveWorldTargetBanner === 'function') this.updateActiveWorldTargetBanner();
        if (typeof window !== 'undefined' && window.World3D) {
            if (typeof window.World3D.ensureReadyForWorldMap === 'function') {
                window.World3D.ensureReadyForWorldMap();
            }
            if (typeof window.World3D.isWorldMapHoloActive === 'function' && window.World3D.isWorldMapHoloActive()) {
                window.World3D.syncWorldMap(this, Game);
                this.updateLocationText();
                return;
            }
        }

        const dpr = window.devicePixelRatio || 1;
        const rect = cvs.parentElement.getBoundingClientRect();
        
        if(rect.width === 0 || rect.height === 0) {
            requestAnimationFrame(() => this.renderWorldMap());
            return;
        }

        const targetWidth = Math.floor(rect.width * dpr);
        const targetHeight = Math.floor(rect.height * dpr);

        if (cvs.width !== targetWidth || cvs.height !== targetHeight) {
            cvs.width = targetWidth;
            cvs.height = targetHeight;
            ctx.scale(dpr, dpr);
            ctx.imageSmoothingEnabled = false;
            this.centerMapOnPlayer(cvs, rect); 
            this.mapState.needsRender = true;
        }

        if(!cvs.dataset.init) { 
            this.initWorldMapInteraction(); 
            cvs.dataset.init = "true"; 
            if(!this.mapState.centeredOnce) {
                this.centerMapOnPlayer(cvs, rect);
                this.mapState.centeredOnce = true;
            }
        }

        this.updateWorldBuffer();
        const now = Date.now();
        this.mapState.lastRenderTime = now;
        this.mapState.needsRender = false;

        // 1. Background
        ctx.fillStyle = "#030704"; 
        ctx.fillRect(0, 0, rect.width, rect.height);

        const s = this.mapState.scale;
        const ox = this.mapState.offsetX;
        const oy = this.mapState.offsetY;
        const worldW = (Game.WORLD_W || 10) * (Game.MAP_W || 50) * s;
        const worldH = (Game.WORLD_H || 10) * (Game.MAP_H || 50) * s;

        // 2a. Vorkriegs-Topo-Scan im unerkundeten Nebel (pro Seed einzigartig)
        if (this.mapState.topoBuffer) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(
                this.mapState.topoBuffer,
                ox, oy,
                this.mapState.topoBuffer.width * s,
                this.mapState.topoBuffer.height * s
            );
        }

        // 2b. Erkundete Gebiete vollfarbig mit 2.5D-Relief überlagern
        if (this.mapState.worldBuffer) {
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(
                this.mapState.worldBuffer, 
                ox, oy, 
                this.mapState.worldBuffer.width * s, 
                this.mapState.worldBuffer.height * s
            );
        }

        // 2c. Live-Karawanenroute & aktiver Handelszug-Marker
        if (typeof WorldGen !== 'undefined' && typeof WorldGen.getCaravanRoute === 'function') {
            const route = WorldGen.getCaravanRoute();
            const mapW = Game.MAP_W || 50;
            const mapH = Game.MAP_H || 50;
            if (Array.isArray(route) && route.length > 1) {
                ctx.save();
                ctx.strokeStyle = 'rgba(250, 204, 21, 0.34)';
                ctx.lineWidth = Math.max(1.2, s * 0.45);
                if (typeof ctx.setLineDash === 'function') {
                    ctx.setLineDash([6, 5]);
                    ctx.lineDashOffset = -(now / 90);
                }
                ctx.beginPath();
                route.forEach((pt, idx) => {
                    const rx = (pt.x * mapW + mapW / 2) * s + ox;
                    const ry = (pt.y * mapH + mapH / 2) * s + oy;
                    if (idx === 0) ctx.moveTo(rx, ry);
                    else ctx.lineTo(rx, ry);
                });
                ctx.stroke();
                if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
                ctx.restore();
            }
            if (typeof WorldGen.getActiveCaravanSector === 'function') {
                const car = WorldGen.getActiveCaravanSector(Game.state.worldMinutes || 0);
                if (car) {
                    const cx = (car.x * mapW + mapW * 0.5) * s + ox;
                    const cy = (car.y * mapH + mapH * 0.5) * s + oy;
                    if (cx > -40 && cx < rect.width + 40 && cy > -40 && cy < rect.height + 40) {
                        const cPulse = 7 + Math.sin(now / 260) * 2;
                        ctx.save();
                        ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
                        ctx.beginPath(); ctx.arc(cx, cy, cPulse + 3, 0, Math.PI * 2); ctx.fill();
                        ctx.fillStyle = 'rgba(24, 16, 4, 0.92)';
                        ctx.strokeStyle = '#fde047';
                        ctx.lineWidth = 1.4;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy - cPulse);
                        ctx.lineTo(cx + cPulse, cy);
                        ctx.lineTo(cx, cy + cPulse);
                        ctx.lineTo(cx - cPulse, cy);
                        ctx.lineTo(cx, cy - cPulse);
                        if (typeof ctx.closePath === 'function') ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                        ctx.font = 'bold 10px VT323, monospace';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = '#fde047';
                        ctx.fillText('🐫', cx, cy + 0.5);
                        if (typeof WorldGen.getCaravanRouteStatus === 'function') {
                            const cst = WorldGen.getCaravanRouteStatus(Game.state.worldMinutes || 0);
                            if (cst && cst.label) {
                                ctx.font = '10px VT323, monospace';
                                ctx.fillStyle = 'rgba(253, 224, 71, 0.85)';
                                ctx.fillText(cst.label, cx, cy + cPulse + 9);
                            }
                        }
                        ctx.restore();
                    }
                }
            }
        }

        // 2d. Aktive Wetterfronten & treibende RAD-Wolken über der Weltkarte
        const wxStatus = (typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getStatus === 'function')
            ? window.WorldWeather.getStatus(Game.state)
            : null;
        if (wxStatus && wxStatus.kind !== 'clear' && typeof ctx.rect === 'function' && typeof ctx.clip === 'function') {
            ctx.save();
            ctx.beginPath();
            ctx.rect(ox, oy, worldW, worldH);
            ctx.clip();
            const bandColor = wxStatus.kind === 'radstorm'
                ? 'rgba(132, 204, 22, 0.14)'
                : (wxStatus.kind === 'rain' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(217, 119, 6, 0.12)');
            const drift = ((now / 70) % (worldW + worldH));
            ctx.fillStyle = bandColor;
            for (let b = -2; b < 5; b++) {
                const bx = ox + ((drift + b * (worldW * 0.36)) % (worldW + 180)) - 120;
                ctx.beginPath();
                if (typeof ctx.ellipse === 'function') {
                    ctx.ellipse(bx, oy + worldH * (0.22 + (b % 3) * 0.28), Math.max(40, worldW * 0.22), Math.max(18, worldH * 0.10), -0.32, 0, Math.PI * 2);
                } else {
                    ctx.rect(bx - 50, oy + worldH * 0.25, 100, 40);
                }
                ctx.fill();
            }
            ctx.restore();
        }
        if (Array.isArray(Game.state.radClouds) && Game.state.radClouds.length > 0) {
            const mapW = Game.MAP_W || 50;
            const mapH = Game.MAP_H || 50;
            ctx.save();
            for (const w of Game.state.radClouds) {
                if (!w || !w.sektor) continue;
                const wx = (w.sektor.x * mapW + w.x) * s + ox;
                const wy = (w.sektor.y * mapH + w.y) * s + oy;
                if (wx < -20 || wx > rect.width + 20 || wy < -20 || wy > rect.height + 20) continue;
                const rr = Math.max(3, (w.radius || 2) * s * 1.15 + Math.sin(now / 500 + w.x) * 1.2);
                ctx.fillStyle = 'rgba(132, 255, 70, 0.24)';
                ctx.beginPath(); ctx.arc(wx, wy, rr, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
        }

        // 3. Grid & Sektor-Rahmen
        ctx.strokeStyle = "rgba(57, 255, 20, 0.13)";
        ctx.lineWidth = 1;
        const gridSize = 50 * s;
        const startGridX = Math.floor(-ox / gridSize);
        const endGridX = Math.ceil((rect.width - ox) / gridSize);
        const startGridY = Math.floor(-oy / gridSize);
        const endGridY = Math.ceil((rect.height - oy) / gridSize);

        ctx.beginPath();
        for(let x=startGridX; x<=endGridX; x++) { const pos = ox + x * gridSize; ctx.moveTo(pos, 0); ctx.lineTo(pos, rect.height); }
        for(let y=startGridY; y<=endGridY; y++) { const pos = oy + y * gridSize; ctx.moveTo(0, pos); ctx.lineTo(rect.width, pos); }
        ctx.stroke();

        // Weltgrenzen hervorheben
        ctx.strokeStyle = "rgba(57, 255, 20, 0.45)";
        ctx.lineWidth = 2;
        if (typeof ctx.strokeRect === 'function') ctx.strokeRect(ox, oy, worldW, worldH);

        // 3b. Sektor-Koordinaten & Gefahrenstufen für Orientierung auf der Weltkarte
        if (s >= 0.75) {
            const secW = (Game.MAP_W || 50) * s;
            const secH = (Game.MAP_H || 50) * s;
            const minSX = Math.max(0, Math.floor(-ox / secW));
            const maxSX = Math.min((Game.WORLD_W || 10) - 1, Math.ceil((rect.width - ox) / secW));
            const minSY = Math.max(0, Math.floor(-oy / secH));
            const maxSY = Math.min((Game.WORLD_H || 10) - 1, Math.ceil((rect.height - oy) / secH));
            const reached = new Set();
            if (Game.state.sector && Number.isInteger(Game.state.sector.x) && Number.isInteger(Game.state.sector.y)) {
                reached.add(`${Game.state.sector.x},${Game.state.sector.y}`);
            }
            if (Array.isArray(Game.state.visitedSectors)) {
                for (const sk of Game.state.visitedSectors) {
                    if (typeof sk === 'string') reached.add(sk);
                }
            }
            if (Game.state.explored && typeof Game.state.explored === 'object') {
                for (const ek of Object.keys(Game.state.explored)) {
                    if (ek.startsWith('s:')) reached.add(ek.slice(2));
                    else if (ek.includes('_')) reached.add(ek.split('_')[0]);
                }
            }

            ctx.save();
            // Aktuellen Sektor sanft umrahmen zur schnellen Orientierung
            if (Game.state.sector) {
                const csx = ox + Game.state.sector.x * secW;
                const csy = oy + Game.state.sector.y * secH;
                ctx.strokeStyle = 'rgba(34, 211, 238, 0.78)';
                ctx.lineWidth = 2;
                if (typeof ctx.strokeRect === 'function') ctx.strokeRect(csx + 1, csy + 1, Math.max(4, secW - 2), Math.max(4, secH - 2));
            }

            ctx.font = `bold ${s >= 2 ? 11 : 9}px VT323, monospace`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            for (let sy = minSY; sy <= maxSY; sy++) {
                for (let sx = minSX; sx <= maxSX; sx++) {
                    const cellX = ox + sx * secW + 3;
                    const cellY = oy + sy * secH + 2;
                    if (reached.has(`${sx},${sy}`) && typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function') {
                        const d = WorldGen.getSectorDanger(sx, sy);
                        ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
                        ctx.fillRect(cellX - 1, cellY - 1, s >= 2 ? 40 : 32, s >= 2 ? 12 : 10);
                        ctx.fillStyle = d.color || '#39ff14';
                        ctx.fillText(d.shortLabel, cellX, cellY);
                        if (s >= 1.05) {
                            ctx.fillStyle = 'rgba(57, 255, 20, 0.42)';
                            ctx.fillText(`${sx},${sy}`, cellX, oy + (sy + 1) * secH - (s >= 2 ? 12 : 10));
                        }
                    } else if (s >= 1.05) {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.32)';
                        ctx.fillText(`${sx},${sy}`, cellX, cellY);
                    }
                }
            }
            ctx.restore();
        }

        // 4. Player — unverwechselbarer Cyan-Weiß-Diamant + Fadenkreuz (eindeutig von POIs getrennt)
        const currSX = Game.state.sector.x; const currSY = Game.state.sector.y;
        const pGlobalX = (currSX * Game.MAP_W) + Game.state.player.x;
        const pGlobalY = (currSY * Game.MAP_H) + Game.state.player.y;
        
        const pDrawX = (pGlobalX * s) + ox + (s/2);
        const pDrawY = (pGlobalY * s) + oy + (s/2);
        const drawnLabelBoxes = [];
        const placeLabelBox = (cx, cy, w, h, altY = null) => {
            const overlaps = (bx, by) => drawnLabelBoxes.some(b =>bx < b.x + b.w + 3 && bx + w + 3 > b.x && by < b.y + b.h + 2 && by + h + 2 > b.y
            );
            const x = cx - w / 2;
            const y = cy - h / 2;
            if (!overlaps(x, y)) {
                drawnLabelBoxes.push({ x, y, w, h });
                return cy;
            }
            if (altY !== null) {
                const ay = altY - h / 2;
                if (!overlaps(x, ay)) {
                    drawnLabelBoxes.push({ x, y: ay, w, h });
                    return altY;
                }
            }
            return null;
        };

        ctx.save();
        const pScale = Math.max(0.85, Math.min(1.6, s / 2.2));
        const pRingR = 11 * pScale + Math.sin(Date.now() / 190) * 2.5;
        ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
        ctx.beginPath(); ctx.arc(pDrawX, pDrawY, pRingR + 3, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(pDrawX, pDrawY, pRingR, 0, Math.PI * 2); ctx.stroke();

        // Fadenkreuz-Striche am Spieler-Standort
        const cIn = pRingR - 2;
        const cOut = pRingR + 5;
        ctx.beginPath();
        ctx.moveTo(pDrawX - cOut, pDrawY); ctx.lineTo(pDrawX - cIn, pDrawY);
        ctx.moveTo(pDrawX + cIn, pDrawY); ctx.lineTo(pDrawX + cOut, pDrawY);
        ctx.moveTo(pDrawX, pDrawY - cOut); ctx.lineTo(pDrawX, pDrawY - cIn);
        ctx.moveTo(pDrawX, pDrawY + cIn); ctx.lineTo(pDrawX, pDrawY + cOut);
        ctx.stroke();

        // Weißer Kern-Diamant
        const dRad = Math.max(5.5, 6.5 * pScale);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#083344';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pDrawX, pDrawY - dRad);
        ctx.lineTo(pDrawX + dRad, pDrawY);
        ctx.lineTo(pDrawX, pDrawY + dRad);
        ctx.lineTo(pDrawX - dRad, pDrawY);
        ctx.lineTo(pDrawX, pDrawY - dRad);
        if (typeof ctx.closePath === 'function') ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Immer sichtbares "★ DU"-Schild oberhalb des Spielers
        const duText = `★ DU [${currSX},${currSY}]`;
        ctx.font = 'bold 11px VT323, monospace';
        const duW = (typeof ctx.measureText === 'function' ? ctx.measureText(duText).width : duText.length * 6.2) + 10;
        const duLy = placeLabelBox(pDrawX, pDrawY - pRingR - 11, duW, 13, pDrawY + pRingR + 11) ?? (pDrawY - pRingR - 11);
        ctx.fillStyle = 'rgba(4, 24, 34, 0.95)';
        ctx.fillRect(pDrawX - duW / 2, duLy - 6.5, duW, 13);
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.4;
        if (typeof ctx.strokeRect === 'function') ctx.strokeRect(pDrawX - duW / 2, duLy - 6.5, duW, 13);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ecfeff';
        ctx.fillText(duText, pDrawX, duLy + 0.5);
        ctx.restore();

        // 4b. Navigation: Ziellinie, gesetztes Ziel und der Marker, der noch
        //     bestaetigt werden muss. Nach dem Spieler, damit beides ueber der
        //     Karte liegt und der Marker ueber der Linie.
        if (typeof Navigation !== 'undefined' && Navigation.zeichnen) {
            Navigation.zeichnen(ctx, this.mapState, Game.MAP_W || 50);
        }

        // 5. FIX: DYNAMISCHE POIs (Hauptorte + entdeckte Dungeons) als Taktik-Plaketten zeichnen
        const activePOIs = this.collectWorldPois().filter(p => p.type !== 'CAMP');
        const activeNav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;

        // Aktives Navigationsziel zuerst zeichnen, damit sein Label Vorrang hat
        activePOIs.sort((a, b) => {
            const aNav = Boolean(activeNav && Number(activeNav.x) === Number(a.x) && Number(activeNav.y) === Number(a.y));
            const bNav = Boolean(activeNav && Number(activeNav.x) === Number(b.x) && Number(activeNav.y) === Number(b.y));
            return (bNav ? 1 : 0) - (aNav ? 1 : 0);
        });

        activePOIs.forEach(poi => {
            const mapW = Game.MAP_W || 50;
            const mapH = Game.MAP_H || 50;
            const istAktivesZiel = Boolean(activeNav && Number(activeNav.x) === Number(poi.x) && Number(activeNav.y) === Number(poi.y));
            if (poi.isSectorHint) {
                const secX = poi.x * mapW * s + ox;
                const secY = poi.y * mapH * s + oy;
                const secW = mapW * s;
                const secH = mapH * s;
                if (secX + secW > -40 && secX < rect.width + 40 && secY + secH > -40 && secY < rect.height + 40) {
                    ctx.save();
                    ctx.strokeStyle = istAktivesZiel ? '#39ff14' : 'rgba(234, 179, 8, 0.72)';
                    ctx.lineWidth = istAktivesZiel ? 2.2 : 1.6;
                    if (typeof ctx.setLineDash === 'function') ctx.setLineDash([4, 4]);
                    if (typeof ctx.strokeRect === 'function') ctx.strokeRect(secX + 2, secY + 2, Math.max(8, secW - 4), Math.max(8, secH - 4));
                    if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
                    const bx = secX + secW - 12;
                    const by = secY + 12;
                    ctx.fillStyle = 'rgba(15, 12, 2, 0.9)';
                    ctx.beginPath();
                    ctx.arc(bx, by, 9, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.font = 'bold 12px VT323, monospace';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillStyle = istAktivesZiel ? '#39ff14' : '#fde047';
                    ctx.fillText(istAktivesZiel ? '🎯' : '?', bx, by + 0.5);
                    ctx.restore();
                }
                return;
            }
            // Wichtig: +25 positioniert das Icon in die Mitte des 50x50 Sektors
            const px = (poi.x * mapW + (mapW/2)) * s + ox; 
            const py = (poi.y * mapH + (mapH/2)) * s + oy;
            
            if(px > -60 && px < rect.width+60 && py > -60 && py < rect.height+60) {
                const col = poi.farbe || '#39ff14';
                const badgeR = Math.max(10, Math.min(18, 12 * (s / 3)));
                if (poi.isSectorEvent) {
                    const evPulse = badgeR + 4 + Math.sin(Date.now() / 220) * 3;
                    ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
                    ctx.beginPath();
                    ctx.arc(px, py, evPulse, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.save();
                if (istAktivesZiel) {
                    const targetPulse = badgeR + 5 + Math.sin(Date.now() / 190) * 2.5;
                    ctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
                    ctx.beginPath();
                    ctx.arc(px, py, targetPulse, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#39ff14';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(px, py, targetPulse, 0, Math.PI * 2);
                    ctx.stroke();
                    // Fadenkreuz-Kerben um den Ziel-POI
                    const tickIn = targetPulse - 2;
                    const tickOut = targetPulse + 4;
                    ctx.beginPath();
                    ctx.moveTo(px - tickOut, py); ctx.lineTo(px - tickIn, py);
                    ctx.moveTo(px + tickIn, py); ctx.lineTo(px + tickOut, py);
                    ctx.moveTo(px, py - tickOut); ctx.lineTo(px, py - tickIn);
                    ctx.moveTo(px, py + tickIn); ctx.lineTo(px, py + tickOut);
                    ctx.stroke();
                }
                ctx.fillStyle = 'rgba(2, 14, 4, 0.90)';
                ctx.strokeStyle = istAktivesZiel ? '#39ff14' : col;
                ctx.lineWidth = istAktivesZiel ? 2.2 : 1.7;
                ctx.shadowColor = istAktivesZiel ? '#39ff14' : col;
                ctx.shadowBlur = istAktivesZiel ? 11 : 7;

                const isSettlement = ['V', 'C', 'O', 'Z'].includes(poi.type);
                const isDungeon = ['S', 'H', 'A', 'R', 'K'].includes(poi.type);
                const isGhost = poi.type === 'G';

                if (isDungeon) {
                    const dr = badgeR + 2;
                    ctx.beginPath();
                    ctx.moveTo(px, py - dr);
                    ctx.lineTo(px + dr, py);
                    ctx.lineTo(px, py + dr);
                    ctx.lineTo(px - dr, py);
                    ctx.lineTo(px, py - dr);
                    if (typeof ctx.closePath === 'function') ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                } else if (isSettlement) {
                    const rOut = badgeR + 1.5;
                    ctx.beginPath();
                    let firstVx = px, firstVy = py;
                    for (let i = 0; i < 8; i++) {
                        const a = (i * Math.PI) / 4 + Math.PI / 8;
                        const vx = px + Math.cos(a) * rOut;
                        const vy = py + Math.sin(a) * rOut;
                        if (i === 0) {
                            firstVx = vx;
                            firstVy = vy;
                            ctx.moveTo(vx, vy);
                        } else {
                            ctx.lineTo(vx, vy);
                        }
                    }
                    ctx.lineTo(firstVx, firstVy);
                    if (typeof ctx.closePath === 'function') ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.arc(px, py, badgeR - 2.5, 0, Math.PI * 2);
                    ctx.stroke();
                } else {
                    if (isGhost && typeof ctx.setLineDash === 'function') ctx.setLineDash([3, 2]);
                    ctx.beginPath();
                    ctx.arc(px, py, badgeR, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    if (isGhost && typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
                }
                ctx.shadowBlur = 0;

                ctx.font = `bold ${Math.max(11, Math.min(18, 14 * (s/3)))}px VT323, monospace`;
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillStyle = col;
                ctx.fillText(poi.icon || "?", px, py + 0.5);

                const showPoiLabel = istAktivesZiel || isSettlement || poi.isSectorEvent || s >= 1.65;
                if (showPoiLabel) {
                    const baseName = String(poi.name || '').toUpperCase();
                    const shortName = istAktivesZiel ? `🎯 ZIEL: ${baseName}` : baseName;
                    ctx.font = `bold ${s >= 1.8 ? 11 : 10}px VT323, monospace`;
                    const tw = (typeof ctx.measureText === 'function' ? ctx.measureText(shortName).width : shortName.length * 5.6) + 10;
                    const prefLy = py + badgeR + (istAktivesZiel ? 11 : 8);
                    const altLy = py - badgeR - 9;
                    const ly = istAktivesZiel ? (placeLabelBox(px, prefLy, tw, 12, altLy) ?? prefLy) : placeLabelBox(px, prefLy, tw, 12, altLy);
                    if (ly !== null) {
                        ctx.fillStyle = istAktivesZiel ? 'rgba(4, 24, 6, 0.95)' : 'rgba(2, 12, 4, 0.86)';
                        ctx.fillRect(px - tw / 2, ly - 6, tw, 12);
                        ctx.strokeStyle = istAktivesZiel ? '#39ff14' : 'rgba(57, 255, 20, 0.35)';
                        ctx.lineWidth = istAktivesZiel ? 1.4 : 1;
                        if (typeof ctx.strokeRect === 'function') ctx.strokeRect(px - tw / 2, ly - 6, tw, 12);
                        ctx.fillStyle = istAktivesZiel ? '#39ff14' : col;
                        ctx.fillText(shortName, px, ly + 0.5);
                    }
                }
                ctx.restore();
            }
        });

        // 5b. Aufgebautes Lager/Zelt auf der Weltkarte sichtbar machen
        if (Game.state.camp && Game.state.camp.sector) {
            const mapW = Game.MAP_W || 50;
            const mapH = Game.MAP_H || 50;
            const campX = Number.isFinite(Number(Game.state.camp.x)) ? Number(Game.state.camp.x) : (mapW / 2);
            const campY = Number.isFinite(Number(Game.state.camp.y)) ? Number(Game.state.camp.y) : (mapH / 2);
            const cx = (Game.state.camp.sector.x * mapW + campX + 0.5) * s + ox;
            const cy = (Game.state.camp.sector.y * mapH + campY + 0.5) * s + oy;
            const campIstZiel = Boolean(activeNav && Number(activeNav.x) === Number(Game.state.camp.sector.x) && Number(activeNav.y) === Number(Game.state.camp.sector.y));

            if (cx > -50 && cx < rect.width + 50 && cy > -50 && cy < rect.height + 50) {
                const campPulse = (campIstZiel ? 12 : 8) + Math.sin(Date.now() / 260) * 2.5;
                ctx.fillStyle = campIstZiel ? "rgba(57, 255, 20, 0.24)" : "rgba(250, 204, 21, 0.22)";
                ctx.beginPath();
                ctx.arc(cx, cy, Math.max(7, campPulse * (s / 3)), 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = campIstZiel ? "#39ff14" : "#facc15";
                ctx.lineWidth = campIstZiel ? 2 : 1.5;
                ctx.stroke();

                ctx.font = `bold ${Math.max(12, 16 * (s / 3))}px VT323, monospace`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.shadowColor = "black";
                ctx.shadowBlur = 5;
                ctx.fillStyle = "#fde047";
                ctx.fillText("⛺", cx, cy);
                if (s >= 1.1 || campIstZiel) {
                    const campLabel = campIstZiel ? "🎯 ZIEL: LAGER" : "LAGER";
                    ctx.font = `bold ${Math.max(10, 11 * (s / 3))}px VT323, monospace`;
                    const cw = (typeof ctx.measureText === 'function' ? ctx.measureText(campLabel).width : campLabel.length * 6) + 8;
                    const prefCy = cy + Math.max(12, 14 * (s / 3));
                    const altCy = cy - Math.max(12, 14 * (s / 3));
                    const ly = campIstZiel ? (placeLabelBox(cx, prefCy, cw, 12, altCy) ?? prefCy) : placeLabelBox(cx, prefCy, cw, 12, altCy);
                    if (ly !== null) {
                        ctx.fillStyle = campIstZiel ? "#39ff14" : "#fde047";
                        ctx.fillText(campLabel, cx, ly);
                    }
                }
                ctx.shadowBlur = 0;
            }
        }

        // 5c. Dezente CRT-Scanline & Pip-Boy-Raster-Sweep über der Weltkarte
        const sweepY = ((now / 28) % (rect.height + 40)) - 20;
        ctx.fillStyle = 'rgba(57, 255, 20, 0.04)';
        ctx.fillRect(0, sweepY, rect.width, 14);

        // 6. Compass & Text
        this.drawCompass(ctx, rect.width, rect.height);
        this.updateLocationText();
        if (typeof this.updateActiveWorldTargetBanner === 'function') this.updateActiveWorldTargetBanner();

        if (Game.state.view === 'worldmap' && !this.mapState.rafScheduled) {
            this.mapState.rafScheduled = true;
            const scheduleNext = () => {
                _wmIdleTimer = null;
                this.mapState.rafScheduled = false;
                if (Game && Game.state && Game.state.view === 'worldmap') {
                    this.renderWorldMap();
                }
            };
            if (this.mapState.isDragging || this.mapState.isPinching || this.mapState.needsRender) {
                requestAnimationFrame(scheduleNext);
            } else {
                _wmIdleTimer = setTimeout(() => {
                    _wmIdleTimer = null;
                    requestAnimationFrame(scheduleNext);
                }, 45);
            }
        }
    },

    drawCompass: function(ctx, w, h) {
        const compact = h < 340 || w < 380;
        const r = compact ? 23 : 34;
        const cx = w - (compact ? 32 : 58);
        const cy = h - (compact ? 32 : 58);
        ctx.save();
        ctx.fillStyle = "rgba(2, 16, 4, 0.9)";
        ctx.strokeStyle = "#39ff14";
        ctx.lineWidth = 2;
        ctx.shadowColor = "rgba(57, 255, 20, 0.35)";
        ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;

        // Innerer Skalenring + 45-Grad-Ticks
        ctx.strokeStyle = "rgba(57, 255, 20, 0.32)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, Math.PI*2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
            ctx.lineTo(cx + Math.cos(a) * (r - 1), cy + Math.sin(a) * (r - 1));
            ctx.stroke();
        }

        const labelOff = compact ? 7 : 11;
        const crossOff = compact ? 12 : 17;
        const needleLen = compact ? (r - 9) : (r - 14);
        ctx.fillStyle = "#fde047"; ctx.font = compact ? "bold 10px VT323, monospace" : "bold 12px VT323, monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("N", cx, cy - r + labelOff);
        ctx.fillStyle = "#39ff14";
        ctx.fillText("S", cx, cy + r - labelOff);
        ctx.fillText("W", cx - r + labelOff, cy); ctx.fillText("O", cx + r - labelOff, cy);
        ctx.strokeStyle = "rgba(57, 255, 20, 0.25)";
        ctx.beginPath(); ctx.moveTo(cx, cy - r + crossOff); ctx.lineTo(cx, cy + r - crossOff); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - r + crossOff, cy); ctx.lineTo(cx + r - crossOff, cy); ctx.stroke();

        // Ist ein Navigationsziel aktiv, dreht eine Zielnadel im Kompass mit.
        const navInfo = (typeof Navigation !== 'undefined' && Navigation.richtung) ? Navigation.richtung() : null;
        if (navInfo && !Navigation.angekommen()) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(navInfo.grad * Math.PI / 180);
            ctx.fillStyle = "#fde047";
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, -needleLen);
            ctx.lineTo(compact ? 3.5 : 4.5, 3);
            ctx.lineTo(0, 0);
            ctx.lineTo(compact ? -3.5 : -4.5, 3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = "#39ff14"; ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, Math.PI*2); ctx.fill();
        ctx.restore();
    },

    updateLocationText: function() {
        const el = document.getElementById('world-location-text');
        if(!el) return;
        if(!this._lastLocUpdate || Date.now() - this._lastLocUpdate > 500) {
            let txt = `SEKTOR [${Game.state.sector.x}, ${Game.state.sector.y}]`;
            if(Game.state.zone) {
                let zoneName = Game.state.zone.split('(')[0].trim();
                txt += ` // ${zoneName.toUpperCase()}`;
            } else { txt += " // UNBEKANNTES GEBIET"; }
            const danger = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
                ? WorldGen.getSectorDanger(Game.state.sector.x, Game.state.sector.y)
                : Game.state.sectorDanger;
            if (danger) {
                txt += ` // ☠ ${danger.label || danger.shortLabel}`;
            }
            if (typeof Navigation !== 'undefined' && Navigation.stand && Navigation.stand()) {
                const ziel = Navigation.stand();
                const zielPoi = (typeof this.resolveWorldPoiAt === 'function' ? this.resolveWorldPoiAt(ziel.x, ziel.y) : null) || (ziel.name ? ziel : null);
                const zielLabel = zielPoi && zielPoi.name
                    ? `${zielPoi.icon ? zielPoi.icon + ' ' : ''}${String(zielPoi.name).toUpperCase()} [${ziel.x}, ${ziel.y}]`
                    : `[${ziel.x}, ${ziel.y}]`;
                if (Navigation.angekommen && Navigation.angekommen()) {
                    txt += ` // ZIEL ${zielLabel} ERREICHT`;
                } else {
                    const info = Navigation.richtung ? Navigation.richtung() : null;
                    txt += info
                        ? ` // ZIEL ${zielLabel} (${info.himmel} · ${info.felder} FELDER)`
                        : ` // ZIEL ${zielLabel}`;
                }
            }
            if (Game.state.camp && Game.state.camp.sector) {
                txt += ` // ⛺ LAGER [${Game.state.camp.sector.x}, ${Game.state.camp.sector.y}]`;
            }
            el.innerText = txt;
            this._lastLocUpdate = Date.now();
        }
    }
});
