// Sektor-Radar (Canvas-Minimap oben rechts, ausgelagert aus game_render.js).
const _radarExploredCache = { expRef: null, sk: null, rawVal: undefined, w: 0, h: 0, grid: null };

function _getRadarExploredGrid(game) {
    const st = game && game.state;
    const exp = st && st.explored;
    if (!exp || typeof exp !== 'object') return null;
    const w = game.MAP_W || 50;
    const h = game.MAP_H || 50;
    const sx = st.sector ? st.sector.x : 0;
    const sy = st.sector ? st.sector.y : 0;
    const sk = st.inCityHub ? `city:${st.inCityHub}` : `${sx},${sy}`;
    const rawVal = st.inCityHub ? exp[sk] : exp[`s:${sk}`];
    if (_radarExploredCache.expRef === exp &&
        _radarExploredCache.sk === sk &&
        _radarExploredCache.rawVal === rawVal &&
        _radarExploredCache.w === w &&
        _radarExploredCache.h === h &&
        _radarExploredCache.grid) {
        return _radarExploredCache.grid;
    }
    let grid = null;
    if (typeof window !== 'undefined' && window.ExploredCodec && typeof window.ExploredCodec.decodeGrid === 'function') {
        grid = window.ExploredCodec.decodeGrid(rawVal, w * h);
    } else {
        grid = new Array(w * h).fill(' ');
    }
    const prefix = `${sk}_`;
    if (!st.inCityHub) for (const k of Object.keys(exp)) {
        if (!k.startsWith(prefix)) continue;
        const parts = k.slice(prefix.length).split(',');
        if (parts.length === 2) {
            const lx = parseInt(parts[0], 10);
            const ly = parseInt(parts[1], 10);
            if (lx >= 0 && lx < w && ly >= 0 && ly < h) {
                const idx = ly * w + lx;
                if (grid[idx] === ' ' && typeof exp[k] === 'string' && exp[k].length > 0) {
                    grid[idx] = exp[k][0];
                }
            }
        }
    }
    _radarExploredCache.expRef = exp;
    _radarExploredCache.sk = sk;
    _radarExploredCache.rawVal = rawVal;
    _radarExploredCache.w = w;
    _radarExploredCache.h = h;
    _radarExploredCache.grid = grid;
    return grid;
}

Object.assign(Game, {
    drawSectorRadar: function(ctx, viewW, viewH, time, opts = null) {
        const mapGrid = this.state && this.state.currentMap;
        if (!mapGrid || !mapGrid.length || !this.state || !this.state.player || viewW < 300) return;
        if (this.state.inDialog || this.state.showRadar === false) {
            this._lastRadarRect = null;
            return;
        }
        const compact = viewW < 640;
        const size = compact ? 64 : 76;
        const rx = viewW - size - (compact ? 12 : 14);
        const ry = compact ? 28 : 36;
        this._lastRadarRect = { x: rx, y: ry, size, viewW, viewH };
        const rcx = rx + size / 2;
        const rcy = ry + size / 2;
        const mw = this.MAP_W || (mapGrid[0] && mapGrid[0].length) || 50;
        const mh = this.MAP_H || mapGrid.length || 50;
        const sx = size / mw;
        const sy = size / mh;
        const camYaw = (opts && Number.isFinite(Number(opts.cameraYaw))) ? Number(opts.cameraYaw) : 0;

        const inCityHub = Boolean(this.state && this.state.inCityHub);
        const danger = inCityHub
            ? { shortLabel: this.state.inCityHub === 'ghost_city' ? 'SPERRZONE' : 'STADT', color: this.state.inCityHub === 'ghost_city' ? '#c084fc' : '#22d3ee' }
            : ((this.state && this.state.sectorDanger)
                || ((typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function' && this.state.sector)
                    ? WorldGen.getSectorDanger(this.state.sector.x, this.state.sector.y)
                    : { shortLabel: 'LVL 1-2', color: '#39ff14' }));

        ctx.save();
        ctx.fillStyle = 'rgba(0, 14, 2, 0.88)';
        ctx.fillRect(rx, ry, size, size);

        // Taktische Radar-Ringe & Fadenkreuz
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rcx, rcy, size * 0.23, 0, Math.PI * 2);
        ctx.arc(rcx, rcy, size * 0.44, 0, Math.PI * 2);
        ctx.moveTo(rx, rcy); ctx.lineTo(rx + size, rcy);
        ctx.moveTo(rcx, ry); ctx.lineTo(rcx, ry + size);
        ctx.stroke();

        // Umlaufender Sonar-Sweep
        const sweepAngle = ((time || 0) / 1400) % (Math.PI * 2);
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry, size, size);
        ctx.clip();
        ctx.fillStyle = 'rgba(57, 255, 20, 0.12)';
        ctx.beginPath();
        ctx.moveTo(rcx, rcy);
        ctx.arc(rcx, rcy, size * 0.68, sweepAngle - 0.5, sweepAngle);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = danger.color || 'rgba(57, 255, 20, 0.72)';
        ctx.lineWidth = 1.8;
        if (typeof ctx.strokeRect === 'function') {
            ctx.strokeRect(rx, ry, size, size);
        } else {
            ctx.beginPath();
            ctx.rect(rx, ry, size, size);
            ctx.stroke();
        }

        const exp = this.state.explored || {};
        const expGrid = _getRadarExploredGrid(this);
        const secKey = this.state.sector ? `${this.state.sector.x},${this.state.sector.y}` : '';
        const secPre = secKey ? `${secKey},` : '';
        const compactVal = inCityHub ? exp[`city:${this.state.inCityHub}`] : exp[`s:${secKey}`];
        const expRev = (typeof window !== 'undefined' && window.ExploredCodec) ? window.ExploredCodec.rev : 0;
        const radarSig = `${inCityHub ? this.state.inCityHub : secPre}|${mw}x${mh}|${expRev}|${typeof compactVal === 'string' ? compactVal.length : Object.keys(exp).length}`;
        const nowMs = time || Date.now();
        let drewCachedRadar = false;
        if (typeof document !== 'undefined') {
            if (!this._radarCanvas || this._radarCanvas.width !== size || this._radarCanvas.height !== size) {
                this._radarCanvas = document.createElement('canvas');
                this._radarCanvas.width = size;
                this._radarCanvas.height = size;
                this._radarSig = null;
            }
            const rctx = this._radarCanvas.getContext && this._radarCanvas.getContext('2d');
            if (rctx) {
                if (this._radarSig !== radarSig || this._radarMapRef !== mapGrid || nowMs - (this._radarBuiltAt || 0) > 600) {
                    rctx.clearRect(0, 0, size, size);
                    for (let y = 0; y < mh; y++) {
                        const row = mapGrid[y];
                        if (!row) continue;
                        for (let x = 0; x < mw; x++) {
                            const t = row[x];
                            const isKnown = (expGrid && expGrid[y * mw + x] && expGrid[y * mw + x] !== ' ') || exp[secPre + x + ',' + y] || exp[x + ',' + y];
                            if (!isKnown) continue;
                            if (t === '#' || t === 'H') {
                                rctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                            } else if (t === '~') {
                                rctx.fillStyle = 'rgba(14, 165, 233, 0.34)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                            } else if (t === 'h') {
                                rctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1, sx), Math.max(1, sy));
                            } else if (t === '^' || t === 'Y') {
                                rctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                            } else {
                                rctx.fillStyle = 'rgba(57, 255, 20, 0.08)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1, sx), Math.max(1, sy));
                            }
                            if (t === 'E' || t === 'O') {
                                rctx.fillStyle = '#22d3ee';
                                rctx.fillRect(x * sx - 1, y * sy - 1, 3, 3);
                            } else if (t === 'C' || t === 'V' || t === 'Z' || t === 'S' || t === 'N' || t === 'Q') {
                                rctx.fillStyle = '#eab308';
                                rctx.fillRect(x * sx - 1, y * sy - 1, 3, 3);
                            } else if (t === 'W') {
                                rctx.fillStyle = '#4fc3f7';
                                rctx.fillRect(x * sx, y * sy, 2.2, 2.2);
                            } else if (t === 'X' || t === 'B') {
                                rctx.fillStyle = '#f472b6';
                                rctx.fillRect(x * sx, y * sy, 2, 2);
                            }
                        }
                    }
                    this._radarSig = radarSig;
                    this._radarMapRef = mapGrid;
                    this._radarBuiltAt = nowMs;
                }
                drewCachedRadar = true;
            }
        }

        // Rotierbarer Karten-Layer (bei 3D dreht sich die gesamte Minimap mit der Kamera!)
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx + 1, ry + 1, size - 2, size - 2);
        ctx.clip();
        if (camYaw !== 0) {
            const rotFitScale = ((size - 3) / size) / (Math.abs(Math.cos(camYaw)) + Math.abs(Math.sin(camYaw)));
            ctx.translate(rcx, rcy);
            ctx.rotate(camYaw);
            if (rotFitScale < 0.999) ctx.scale(rotFitScale, rotFitScale);
            ctx.translate(-rcx, -rcy);
        }

        if (drewCachedRadar) {
            ctx.drawImage(this._radarCanvas, rx, ry);
        } else {
            for (let y = 0; y < mh; y++) {
                const row = mapGrid[y];
                if (!row) continue;
                for (let x = 0; x < mw; x++) {
                    const t = row[x];
                    const isKnown = (expGrid && expGrid[y * mw + x] && expGrid[y * mw + x] !== ' ') || exp[secPre + x + ',' + y] || exp[x + ',' + y];
                    if (!isKnown) continue;
                    if (t === '#' || t === 'H') {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                    } else if (t === '~') {
                        ctx.fillStyle = 'rgba(14, 165, 233, 0.34)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                    } else if (t === 'h') {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1, sx), Math.max(1, sy));
                    } else if (t === '^' || t === 'Y') {
                        ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                    } else {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.08)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1, sx), Math.max(1, sy));
                    }
                    if (t === 'E' || t === 'O') {
                        ctx.fillStyle = '#22d3ee';
                        ctx.fillRect(rx + x * sx - 1, ry + y * sy - 1, 3, 3);
                    } else if (t === 'C' || t === 'V' || t === 'Z' || t === 'S' || t === 'N' || t === 'Q') {
                        ctx.fillStyle = '#eab308';
                        ctx.fillRect(rx + x * sx - 1, ry + y * sy - 1, 3, 3);
                    } else if (t === 'W') {
                        ctx.fillStyle = '#4fc3f7';
                        ctx.fillRect(rx + x * sx, ry + y * sy, 2.2, 2.2);
                    } else if (t === 'X' || t === 'B') {
                        ctx.fillStyle = '#f472b6';
                        ctx.fillRect(rx + x * sx, ry + y * sy, 2, 2);
                    }
                }
            }
        }

        if (this.state.camp && this.state.camp.sector && this.state.sector &&
            this.state.camp.sector.x === this.state.sector.x &&
            this.state.camp.sector.y === this.state.sector.y) {
            ctx.fillStyle = '#fde047';
            ctx.fillRect(rx + this.state.camp.x * sx - 1.5, ry + this.state.camp.y * sy - 1.5, 3.5, 3.5);
        }

        if (typeof window !== 'undefined' && window.TerrainSystem && !(this.state.dungeonLevel > 0)) {
            const terrainEvents = window.TerrainSystem.getSectorEvents(this.state);
            for (let i = 0; i < terrainEvents.length; i++) {
                const ev = terrainEvents[i];
                if (!ev || ev.triggered) continue;
                const isKnown = (expGrid && expGrid[ev.y * mw + ev.x] && expGrid[ev.y * mw + ev.x] !== ' ') || exp[secPre + ev.x + ',' + ev.y] || exp[ev.x + ',' + ev.y];
                if (!isKnown) continue;
                ctx.fillStyle = ev.type === 'radio_tower' ? '#22d3ee' : (ev.type === 'toxic_barrel' ? '#84cc16' : '#facc15');
                ctx.fillRect(rx + ev.x * sx - 1.2, ry + ev.y * sy - 1.2, 2.8, 2.8);
            }
        }
        if ((this.state.dungeonLevel || 0) > 0 && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const dMech = window.DungeonMechanisms.getLevelData(this.state);
            if (dMech) {
                for (const sw of (dMech.switches || [])) {
                    if (!sw || sw.activated) continue;
                    ctx.fillStyle = '#facc15';
                    ctx.fillRect(rx + sw.x * sx - 1.4, ry + sw.y * sy - 1.4, 3, 3);
                }
            }
        }

        if (inCityHub && this.state.townStations) {
            for (const st of Object.values(this.state.townStations)) {
                if (!st) continue;
                const isKnownSt = this.state.inCityHub !== 'ghost_city' || (expGrid && expGrid[st.y * mw + st.x] && expGrid[st.y * mw + st.x] !== ' ');
                if (!isKnownSt) continue;
                ctx.fillStyle = st.color || '#facc15';
                ctx.fillRect(rx + st.x * sx - 1.5, ry + st.y * sy - 1.5, 3.6, 3.6);
            }
        }

        // Lebende Kreaturen im aktuellen Sichtfeld als pulsierende Radar-Kontakte anzeigen
        const pxRadar = this.state.player.x;
        const pyRadar = this.state.player.y;
        const hasLosFn = typeof this.checkLineOfSight === 'function';
        for (let y = 0; y < mh; y++) {
            const row = mapGrid[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                if (row[x] !== 'M') continue;
                const dSq = (x - pxRadar) * (x - pxRadar) + (y - pyRadar) * (y - pyRadar);
                if (dSq > 12 * 12) continue;
                if (hasLosFn && !this.checkLineOfSight(pxRadar, pyRadar, x, y)) continue;
                ctx.fillStyle = '#ef4444';
                ctx.fillRect(rx + x * sx - 1, ry + y * sy - 1, 2.6, 2.6);
            }
        }

        const pRx = rx + this.state.player.x * sx;
        const pRy = ry + this.state.player.y * sy;
        if (!(this.state.dungeonLevel > 0) && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function') {
            const wxFx = window.WorldWeather.getTacticalEffects(this.state);
            if (wxFx && wxFx.enemySightMult < 1) {
                const radarVisR = Math.max(8, 10 * wxFx.enemySightMult * sx * 1.4);
                ctx.save();
                ctx.strokeStyle = wxFx.kind === 'radstorm' ? 'rgba(163, 230, 53, 0.52)' : 'rgba(245, 158, 11, 0.52)';
                ctx.lineWidth = 1;
                ctx.setLineDash([3, 3]);
                ctx.beginPath();
                ctx.arc(pRx, pRy, radarVisR, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }
        const pPulse = 2.2 + Math.sin((time || 0) / 220) * 0.6;
        ctx.fillStyle = '#39ff14';
        ctx.beginPath();
        ctx.arc(pRx, pRy, pPulse, 0, Math.PI * 2);
        ctx.fill();

        // Navigations-Richtungspfeil im rotierten Radar-Layer
        if (typeof Navigation !== 'undefined' && typeof Navigation.richtung === 'function') {
            const navInfo = Navigation.richtung();
            if (navInfo && !(typeof Navigation.angekommen === 'function' && Navigation.angekommen())) {
                const ang = (navInfo.grad - 90) * Math.PI / 180;
                const nx = Math.cos(ang);
                const ny = Math.sin(ang);
                const pxTip = pRx + nx * 9;
                const pyTip = pRy + ny * 9;
                ctx.save();
                ctx.strokeStyle = '#22d3ee';
                ctx.fillStyle = '#22d3ee';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(pRx + nx * 3.5, pRy + ny * 3.5);
                ctx.lineTo(pxTip, pyTip);
                ctx.stroke();
                ctx.translate(pxTip, pyTip);
                ctx.rotate(navInfo.grad * Math.PI / 180);
                ctx.beginPath();
                ctx.moveTo(0, -3.5);
                ctx.lineTo(2.4, 1.8);
                ctx.lineTo(-2.4, 1.8);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
        }
        ctx.restore();

        // N-Anzeige (wandert bei 3D-Kameradrehung auf dem Kompasskreis mit), MAP-Hinweis & Danger-Tag
        ctx.fillStyle = 'rgba(57, 255, 20, 0.72)';
        ctx.font = 'bold 9px VT323, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('MAP', rx + 3, ry + 8);
        ctx.fillStyle = 'rgba(57, 255, 20, 0.85)';
        ctx.textAlign = 'center';
        if (camYaw !== 0) {
            const nPosX = Math.max(rx + 6, Math.min(rx + size - 6, rcx + Math.sin(camYaw) * (size * 0.39)));
            const nPosY = Math.max(ry + 9, Math.min(ry + size - 14, rcy - Math.cos(camYaw) * (size * 0.39) + 3));
            ctx.fillText('N', nPosX, nPosY);
        } else {
            ctx.fillText('N', rcx, ry + 8);
        }

        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(rx + 1, ry + size - 11, size - 2, 10);
        ctx.fillStyle = danger.color || 'rgba(57, 255, 20, 0.85)';
        ctx.font = 'bold 10px VT323, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(danger.shortLabel || 'RADAR', rx + 3, ry + size - 2);
        ctx.restore();
    }
});
