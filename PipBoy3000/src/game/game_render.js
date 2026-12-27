// [2026-02-22 00:15:00] game_render.js - Flashlight & Day Cycle Overhaul

const BIOME_FLOOR_RGB = {
    wasteland: [34, 29, 24],
    desert: [88, 69, 36],
    glassed_crater: [74, 48, 28],
    flooded_valley: [34, 52, 56],
    forest: [24, 56, 24],
    jungle: [15, 62, 36],
    swamp: [31, 46, 25],
    mountain: [47, 50, 56],
    city: [39, 41, 46]
};

function mixBiomeRgb(a, b, w) {
    const t = Math.max(0, Math.min(1, w));
    const r = Math.round(a[0] + (b[0] - a[0]) * t);
    const g = Math.round(a[1] + (b[1] - a[1]) * t);
    const bl = Math.round(a[2] + (b[2] - a[2]) * t);
    return `rgb(${r},${g},${bl})`;
}

function getBiomeBlendAtTile(game, x, y, biomeCtx) {
    if (!biomeCtx || !biomeCtx.center) return { rgb: BIOME_FLOOR_RGB.wasteland, dominant: 'wasteland' };
    const center = biomeCtx.center;
    const baseRgb = BIOME_FLOOR_RGB[center] || BIOME_FLOOR_RGB.wasteland;
    const w = game.MAP_W || 50;
    const h = game.MAP_H || 50;
    const jitter = (game.pseudoRand(x * 0.7 + 3, y * 0.7 + 9) - 0.5) * 3.5;
    const band = 14;
    let rAcc = baseRgb[0], gAcc = baseRgb[1], bAcc = baseRgb[2];
    let dominant = center;
    let maxWeight = 0;

    const applyEdge = (nbBiome, distToEdge) => {
        if (!nbBiome || nbBiome === center) return;
        const d = distToEdge + jitter;
        if (d >= band) return;
        const weight = Math.max(0, Math.min(0.58, ((band - d) / band) * 0.58));
        const nbRgb = BIOME_FLOOR_RGB[nbBiome] || baseRgb;
        rAcc += (nbRgb[0] - rAcc) * weight;
        gAcc += (nbRgb[1] - gAcc) * weight;
        bAcc += (nbRgb[2] - bAcc) * weight;
        if (weight > maxWeight) {
            maxWeight = weight;
            if (weight > 0.34) dominant = nbBiome;
        }
    };

    applyEdge(biomeCtx.west, x);
    applyEdge(biomeCtx.east, w - 1 - x);
    applyEdge(biomeCtx.north, y);
    applyEdge(biomeCtx.south, h - 1 - y);

    return {
        rgb: [Math.round(rAcc), Math.round(gAcc), Math.round(bAcc)],
        dominant
    };
}

// Modul-lokaler Engine-Status (haelt Object.keys(Game) fuer Coop-Guards unveraendert).
const _FOG_STATIC_TILES = new Set(['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'N', 'X', 'v', 'E', 'B']);
let _cacheDpr = 1;
const _dominantBiomeCache = { sig: '', w: 0, h: 0, grid: null };

function _getDominantBiomeCached(game, x, y, biomeCtx) {
    if (!biomeCtx || !biomeCtx.center) return game?.state?.currentBiome || 'wasteland';
    const w = (game && game.MAP_W) || 50;
    const h = (game && game.MAP_H) || 50;
    if (x < 0 || y < 0 || x >= w || y >= h) return getBiomeBlendAtTile(game, x, y, biomeCtx).dominant;
    const sig = `${w}x${h}:${biomeCtx.center}|${biomeCtx.west}|${biomeCtx.east}|${biomeCtx.north}|${biomeCtx.south}`;
    if (_dominantBiomeCache.sig !== sig || !_dominantBiomeCache.grid) {
        const grid = new Array(w * h);
        for (let ty = 0; ty < h; ty++) {
            for (let tx = 0; tx < w; tx++) {
                grid[ty * w + tx] = getBiomeBlendAtTile(game, tx, ty, biomeCtx).dominant;
            }
        }
        _dominantBiomeCache.sig = sig;
        _dominantBiomeCache.w = w;
        _dominantBiomeCache.h = h;
        _dominantBiomeCache.grid = grid;
    }
    return _dominantBiomeCache.grid[y * w + x];
}

function _getSectorBiomeCtx(game) {
    const dLvl = game && game.state ? (game.state.dungeonLevel || 0) : 0;
    if (dLvl > 0 || !game || !game.state || !game.state.sector) return null;
    const sx = Number(game.state.sector.x || 0);
    const sy = Number(game.state.sector.y || 0);
    const wg = typeof WorldGen !== 'undefined' ? WorldGen : null;
    const center = game.state.currentBiome || (wg && wg.getSectorBiome ? wg.getSectorBiome(sx, sy) : 'wasteland');
    return {
        center,
        west: (wg && wg.getSectorBiome && sx > 0) ? wg.getSectorBiome(sx - 1, sy) : center,
        east: (wg && wg.getSectorBiome && sx < 9) ? wg.getSectorBiome(sx + 1, sy) : center,
        north: (wg && wg.getSectorBiome && sy > 0) ? wg.getSectorBiome(sx, sy - 1) : center,
        south: (wg && wg.getSectorBiome && sy < 9) ? wg.getSectorBiome(sx, sy + 1) : center
    };
}

function _drawObliqueShoreline(ctx, x, y, map, ts, mw, mh, biomeCtx, game) {
    const px = x * ts;
    const py = y * ts;
    const isWaterOrBridge = (tx, ty) => {
        if (tx < 0 || ty < 0 || tx >= mw || ty >= mh) return true;
        const ch = map[ty][tx];
        return ch === '~' || ch === '+';
    };
    const nWater = isWaterOrBridge(x, y - 1);
    const sWater = isWaterOrBridge(x, y + 1);
    const wWater = isWaterOrBridge(x - 1, y);
    const eWater = isWaterOrBridge(x + 1, y);

    const dominant = biomeCtx ? _getDominantBiomeCached(game, x, y, biomeCtx) : (game?.state?.currentBiome || 'wasteland');
    const bankTop = dominant === 'desert' ? '#9c7d48' : (dominant === 'swamp' ? '#364a2b' : '#584b3a');
    const bankShade = dominant === 'desert' ? '#6b532d' : '#2a2219';

    if (!nWater) {
        // 2.5D-Nordböschung: Erdkante + dunkler Uferschatten ins Wasser
        ctx.fillStyle = bankTop;
        ctx.fillRect(px, py, ts, 4);
        ctx.fillStyle = bankShade;
        ctx.fillRect(px, py + 4, ts, 3);
        ctx.fillStyle = 'rgba(0, 10, 28, 0.42)';
        ctx.fillRect(px, py + 7, ts, 4);
    }
    if (!sWater) {
        ctx.fillStyle = bankTop;
        ctx.fillRect(px, py + ts - 4, ts, 4);
        ctx.fillStyle = 'rgba(155, 220, 255, 0.16)';
        ctx.fillRect(px, py + ts - 6, ts, 2);
    }
    if (!wWater) {
        ctx.fillStyle = bankTop;
        ctx.fillRect(px, py, 3.5, ts);
        ctx.fillStyle = 'rgba(0, 10, 28, 0.25)';
        ctx.fillRect(px + 3.5, py, 2.5, ts);
    }
    if (!eWater) {
        ctx.fillStyle = bankTop;
        ctx.fillRect(px + ts - 3.5, py, 3.5, ts);
    }
}

function _isHighElevationTile(t) {
    return t === 'h' || t === '^' || t === 'Y';
}

function _hasAdjacentWater2D(map, x, y) {
    if (!Array.isArray(map)) return false;
    for (let dy = -1; dy <= 1; dy++) {
        const row = map[y + dy];
        if (!row) continue;
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const ch = row[x + dx];
            if (ch === '~' || ch === 'b' || ch === 'p') return true;
        }
    }
    return false;
}

function _getHillLiftPx(game, tx, ty) {
    if (!game || !game.state || (game.state.dungeonLevel || 0) > 0 || game.state.inCityHub || !Array.isArray(game.state.currentMap)) return 0;
    const fx = Number(tx);
    const fy = Number(ty);
    if (!Number.isFinite(fx) || !Number.isFinite(fy)) return 0;
    const isFrac = Math.abs(fx - Math.round(fx)) > 0.02 || Math.abs(fy - Math.round(fy)) > 0.02;
    if (isFrac && typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.sampleHeight === 'function') {
        const h = window.TerrainSystem.sampleHeight(game.state, fx + 0.5, fy + 0.5);
        return Math.max(-13, Math.min(4, -h * 7.5));
    }
    const x = Math.round(fx);
    const y = Math.round(fy);
    const row = game.state.currentMap[y];
    if (!row) return 0;
    let ch = row[x];
    if (ch === 'M' && Array.isArray(game.state.monsters)) {
        const m = game.state.monsters.find(e => e && e.x === x && e.y === y);
        if (m && m.underTile) ch = m.underTile;
    }
    if (ch === 'Y') return -12;
    if (ch === '^') return -8;
    if (ch === 'h') return -4;
    if (ch === '~') return 3;
    return 0;
}

const _creatureVisuals = new Map();
function _findCreatureAt(state, x, y) {
    if (!state || !Array.isArray(state.monsters)) return null;
    return state.monsters.find(m => m && m.x === x && m.y === y) || null;
}

function _syncCreatureVisual(creature, tx, ty, nowMs) {
    if (!creature || !creature.uid) return { x: tx, y: ty };
    const key = creature.uid;
    let rec = _creatureVisuals.get(key);
    const tNow = nowMs || Date.now();
    if (!rec) {
        const startX = Number.isFinite(creature.prevX) ? creature.prevX : tx;
        const startY = Number.isFinite(creature.prevY) ? creature.prevY : ty;
        rec = {
            fromX: startX, fromY: startY,
            targetX: tx, targetY: ty,
            renderX: startX, renderY: startY,
            startMs: tNow, animMs: 280
        };
        _creatureVisuals.set(key, rec);
        if (_creatureVisuals.size > 48) {
            const firstKey = _creatureVisuals.keys().next().value;
            if (firstKey && firstKey !== key) _creatureVisuals.delete(firstKey);
        }
    }
    if (rec.targetX !== tx || rec.targetY !== ty) {
        const dist = Math.hypot(tx - rec.renderX, ty - rec.renderY);
        if (_animationsEnabled() && dist > 0.05 && dist <= 2.5) {
            rec.fromX = rec.renderX;
            rec.fromY = rec.renderY;
            rec.targetX = tx;
            rec.targetY = ty;
            rec.startMs = tNow;
        } else {
            rec.fromX = tx; rec.fromY = ty;
            rec.targetX = tx; rec.targetY = ty;
            rec.renderX = tx; rec.renderY = ty;
            rec.startMs = tNow;
        }
    }
    const elapsed = tNow - rec.startMs;
    if (!_animationsEnabled() || elapsed >= rec.animMs) {
        rec.renderX = rec.targetX;
        rec.renderY = rec.targetY;
    } else {
        const t = _easeOutCubic(elapsed / rec.animMs);
        rec.renderX = rec.fromX + (rec.targetX - rec.fromX) * t;
        rec.renderY = rec.fromY + (rec.targetY - rec.fromY) * t;
    }
    return { x: rec.renderX, y: rec.renderY };
}

function _isInFlashlightCone(px, py, pRot, tx, ty, maxTiles = 10.5) {
    const dx = tx - px;
    const dy = ty - py;
    const dist = Math.hypot(dx, dy);
    if (dist <= 0.15) return true;
    if (dist > maxTiles) return false;
    const dirX = Math.sin(pRot || 0);
    const dirY = -Math.cos(pRot || 0);
    const dot = (dx * dirX + dy * dirY) / dist;
    return dot >= Math.cos(Math.PI / 2.85);
}

function _drawHillPlateauEdges(ctx, x, y, map, ts, mw, mh, biomeCtx, game) {
    if (!map || !map[y] || map[y][x] !== 'h') return;
    const px = x * ts;
    const py = y * ts;
    const isHigh = (tx, ty) => {
        if (tx < 0 || ty < 0 || tx >= mw || ty >= mh) return false;
        return _isHighElevationTile(map[ty]?.[tx]);
    };
    const nHigh = isHigh(x, y - 1);
    const sHigh = isHigh(x, y + 1);
    const wHigh = isHigh(x - 1, y);
    const eHigh = isHigh(x + 1, y);

    const dominant = biomeCtx ? _getDominantBiomeCached(game, x, y, biomeCtx) : (game?.state?.currentBiome || 'wasteland');
    const sunRim = dominant === 'desert' ? 'rgba(246, 214, 152, 0.42)'
        : (dominant === 'forest' || dominant === 'jungle') ? 'rgba(134, 214, 118, 0.30)'
        : 'rgba(220, 218, 206, 0.30)';
    const slopeMid = dominant === 'desert' ? '#6d552d'
        : (dominant === 'swamp') ? '#283622'
        : '#3c3833';
    const slopeDark = dominant === 'desert' ? '#46351a' : '#211f1c';

    // Nordkante (wenn Norden tiefer liegt): Sonnenkante + feiner Konturstrich
    if (!nHigh) {
        ctx.fillStyle = sunRim;
        ctx.fillRect(px, py, ts, 2.5);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
        ctx.fillRect(px, py + 2.5, ts, 1);
    }

    // Südkante (wenn Süden tiefer liegt): echte 2.5D-Fels-/Erdböschung + Bodenschatten
    if (!sHigh) {
        ctx.fillStyle = sunRim;
        ctx.fillRect(px, py + ts - 7.5, ts, 1.5);
        ctx.fillStyle = slopeMid;
        ctx.fillRect(px, py + ts - 6, ts, 4);
        ctx.fillStyle = slopeDark;
        ctx.fillRect(px, py + ts - 2, ts, 2);
        // Kleine Felsrippen & Trittstufen auf der Böschung
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.fillRect(px + 4, py + ts - 5, 2, 3);
        ctx.fillRect(px + Math.round(ts * 0.48), py + ts - 5, 2, 3);
        ctx.fillRect(px + ts - 7, py + ts - 5, 2, 3);
        if (map[y + 1]?.[x] === '=') {
            // Begehbare Geröll-Rampe, wo eine Straße auf einen Hügel steigt
            ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
            ctx.fillRect(px + ts * 0.25, py + ts - 6, ts * 0.5, 2);
            ctx.fillRect(px + ts * 0.22, py + ts - 3, ts * 0.56, 2);
        }
    }

    // Westkante (leicht sonnig)
    if (!wHigh) {
        ctx.fillStyle = sunRim;
        ctx.fillRect(px, py + (nHigh ? 0 : 2), 2.5, ts - (nHigh ? 0 : 2) - (sHigh ? 0 : 5));
    }

    // Ostkante (schattige Flanke)
    if (!eHigh) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.fillRect(px + ts - 2.5, py + (nHigh ? 0 : 1), 2.5, ts - (nHigh ? 0 : 1) - (sHigh ? 0 : 2));
    }

    // Dezente innere Höhenschicht-Linien für zusammenhängende Plateaus
    if (nHigh && sHigh && wHigh && eHigh) {
        const r = game.pseudoRand(x * 3 + 1, y * 5 + 7);
        if (r > 0.62) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px + 4, py + ts * 0.48);
            ctx.lineTo(px + ts - 4, py + ts * 0.44);
            ctx.stroke();
        }
    }
}

function _drawTerrainEventSprite(ctx, ev, ts, time, liftPx = 0) {
    if (!ev) return;
    const cx = ev.x * ts + ts / 2;
    const cy = ev.y * ts + ts / 2 + liftPx;
    ctx.save();
    if (ev.type === 'radio_tower') {
        // Bodenschatten
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.beginPath();
        ctx.ellipse(cx + 2, ev.y * ts + ts * 0.84, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Stahl-Gittermast auf Hügel
        ctx.strokeStyle = ev.triggered ? '#38bdf8' : '#94a3b8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy + 10);
        ctx.lineTo(cx, cy - 16);
        ctx.lineTo(cx + 6, cy + 10);
        ctx.moveTo(cx - 4, cy + 3);
        ctx.lineTo(cx + 4, cy + 3);
        ctx.moveTo(cx - 2.5, cy - 5);
        ctx.lineTo(cx + 2.5, cy - 5);
        ctx.moveTo(cx - 6, cy - 10);
        ctx.lineTo(cx + 6, cy - 10);
        ctx.stroke();
        // Blinkende Warn-LED an der Mastspitze
        const blink = ev.triggered ? 0.9 : (0.35 + Math.abs(Math.sin((time || 0) / 260)) * 0.65);
        ctx.fillStyle = ev.triggered ? `rgba(57, 255, 20, ${blink.toFixed(2)})` : `rgba(34, 211, 238, ${blink.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx, cy - 17, 2.8, 0, Math.PI * 2);
        ctx.fill();
        if (!ev.triggered) {
            const ringR = 5 + ((Math.floor((time || 0) / 80) % 10));
            ctx.strokeStyle = `rgba(34, 211, 238, ${Math.max(0.1, 0.65 - ringR * 0.04).toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy - 17, ringR, 0, Math.PI * 2);
            ctx.stroke();
        }
    } else if (ev.type === 'buried_cache') {
        // Halb im Geröll vergrabene Vorratskiste am Bergfuß
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(cx - 9, ev.y * ts + ts * 0.72, 18, 4);
        ctx.fillStyle = '#475569';
        ctx.fillRect(cx - 8, cy - 3, 16, 9);
        ctx.fillStyle = '#57534e';
        ctx.fillRect(cx - 10, cy + 3, 7, 4);
        ctx.fillRect(cx + 4, cy + 4, 6, 3);
        ctx.strokeStyle = ev.triggered ? '#64748b' : '#facc15';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(cx - 8, cy - 3, 16, 9);
        if (!ev.triggered) {
            const glint = 0.45 + Math.abs(Math.sin((time || 0) / 340 + ev.x)) * 0.55;
            ctx.fillStyle = `rgba(250, 204, 21, ${glint.toFixed(2)})`;
            ctx.fillRect(cx - 2, cy - 1, 4, 3);
        }
    } else if (ev.type === 'scrap_car') {
        // Plünderbares Schrottauto am Straßen-/Ödlandrand
        ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
        ctx.fillRect(cx - 11, ev.y * ts + ts * 0.74, 22, 4);
        ctx.fillStyle = ev.triggered ? '#44403c' : '#9a3412';
        ctx.fillRect(cx - 10, cy - 2, 20, 9);
        ctx.fillStyle = ev.triggered ? '#292524' : '#7c2d12';
        ctx.fillRect(cx - 6, cy - 6, 11, 5);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 8, cy + 6, 4, 3);
        ctx.fillRect(cx + 4, cy + 6, 4, 3);
        if (!ev.triggered) {
            const glint = 0.45 + Math.abs(Math.sin((time || 0) / 300 + ev.y)) * 0.55;
            ctx.fillStyle = `rgba(251, 191, 36, ${glint.toFixed(2)})`;
            ctx.fillRect(cx + 6, cy - 1, 3, 3);
        }
    } else if (ev.type === 'toxic_barrel') {
        // Zerstörbares Gift-/Treibstoff-Fass
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.beginPath();
        ctx.ellipse(cx + 1, ev.y * ts + ts * 0.78, 7, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = ev.triggered ? '#292524' : '#ca8a04';
        ctx.fillRect(cx - 5, cy - 5, 10, 13);
        if (!ev.triggered) {
            const glow = 0.55 + Math.abs(Math.sin((time || 0) / 230 + ev.x)) * 0.45;
            ctx.fillStyle = `rgba(132, 204, 22, ${glow.toFixed(2)})`;
            ctx.fillRect(cx - 5, cy - 1, 10, 4);
            ctx.strokeStyle = '#a3e635';
            ctx.lineWidth = 1;
            ctx.strokeRect(cx - 5, cy - 5, 10, 13);
        }
    } else if (ev.type === 'biolum_spores') {
        const isNight = Boolean(typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.isNightActive === 'function' && window.TerrainSystem.isNightActive(typeof Game !== 'undefined' ? Game.state : null));
        const flashRad = (typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getFlashlightScanRadius === 'function')
            ? window.TerrainSystem.getFlashlightScanRadius(typeof Game !== 'undefined' ? Game.state : null)
            : 4;
        const pPos = (typeof Game !== 'undefined' && Game.state && Game.state.player) ? Game.state.player : null;
        const inFlash = pPos ? Math.hypot(ev.x - pPos.x, ev.y - pPos.y) <= flashRad : false;
        const glowAlpha = ev.triggered ? 0.25 : ((isNight || inFlash) ? (0.65 + Math.abs(Math.sin((time || 0) / 210 + ev.x)) * 0.35) : 0.42);
        ctx.fillStyle = ev.triggered ? '#334155' : `rgba(34, 211, 238, ${glowAlpha.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(cx - 4, cy + 2, 4, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 4, cy + 3, 3.2, Math.PI, 0); ctx.fill();
        if (!ev.triggered) {
            ctx.fillStyle = `rgba(57, 255, 20, ${glowAlpha.toFixed(2)})`;
            ctx.beginPath(); ctx.arc(cx, cy - 2, 4.5, Math.PI, 0); ctx.fill();
        }
    } else if (ev.type === 'wild_campfire') {
        ctx.fillStyle = '#57534e';
        for (let a = 0; a < 6; a++) {
            const ang = (a / 6) * Math.PI * 2;
            ctx.fillRect(cx + Math.cos(ang) * 6 - 1.5, cy + Math.sin(ang) * 4 - 1.5, 3, 3);
        }
        if (!ev.triggered) {
            const flk = 0.72 + Math.sin((time || 0) / 110 + ev.x) * 0.22;
            ctx.fillStyle = `rgba(249, 115, 22, ${flk.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(cx, cy - 8);
            ctx.lineTo(cx + 4, cy + 2);
            ctx.lineTo(cx - 4, cy + 2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fde047';
            ctx.fillRect(cx - 1.5, cy - 3, 3, 4);
        }
    } else if (ev.type === 'power_generator' || ev.type === 'energy_cache' || ev.type === 'sluice_valve' || ev.type === 'sluice_depot' || ev.type === 'signal_relay' || ev.type === 'signal_cache') {
        if (ev.hidden && !ev.triggered) { ctx.restore(); return; }
        const pal = {
            power_generator: ['#facc15', '#334155'],
            energy_cache: ['#38bdf8', '#1e293b'],
            sluice_valve: ['#22d3ee', '#7c2d12'],
            sluice_depot: ['#34d399', '#334155'],
            signal_relay: ['#a855f7', '#475569'],
            signal_cache: ['#fde047', '#3f3f46']
        }[ev.type];
        ctx.fillStyle = ev.triggered ? '#334155' : pal[1];
        ctx.fillRect(cx - 7, cy - 5, 14, 11);
        ctx.strokeStyle = ev.triggered ? '#64748b' : pal[0];
        ctx.lineWidth = 1.4;
        ctx.strokeRect(cx - 7, cy - 5, 14, 11);
        if (!ev.triggered) {
            const p = 0.5 + Math.abs(Math.sin((time || 0) / 240 + ev.x)) * 0.5;
            ctx.fillStyle = pal[0];
            ctx.globalAlpha = p;
            ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
        }
    }
    ctx.restore();
}

function _drawTerrainCastShadow(ctx, x, y, map, ts, mw, mh) {
    const px = x * ts;
    const py = y * ts;
    const cur = map[y]?.[x];
    if (!cur || cur === '#' || cur === '^' || cur === 'Y') return;
    const nTile = y > 0 ? map[y - 1]?.[x] : null;
    const wTile = x > 0 ? map[y]?.[x - 1] : null;
    const nwTile = (x > 0 && y > 0) ? map[y - 1]?.[x - 1] : null;

    const tall = t => t === '#' || t === '^' || t === 'Y';
    if (tall(nTile)) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
        ctx.fillRect(px, py, ts, 7);
    } else if (cur !== 'h' && nTile === 'h') {
        // Bodenschatten unter einer nach Süden abfallenden Hügelböschung
        ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
        ctx.fillRect(px, py, ts, 4);
    }
    if (tall(wTile)) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.fillRect(px, py, 6, ts);
    } else if (cur !== 'h' && wTile === 'h') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        ctx.fillRect(px, py, 3, ts);
    }
    if (tall(nwTile) && !tall(nTile) && !tall(wTile)) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
        ctx.fillRect(px, py, 5, 5);
    }
}

function _drawSectorEdgeHints(ctx, game, startX, startY, endX, endY, time) {
    if (!game || !game.state || (game.state.dungeonLevel || 0) > 0 || !game.state.player) return;
    const ts = game.TILE;
    const mw = game.MAP_W || 50;
    const mh = game.MAP_H || 50;
    const p = game.state.player;
    const pulse = 0.28 + Math.abs(Math.sin((time || 0) / 360)) * 0.35;

    ctx.save();
    if (p.x <= 4 && startX <= 1) {
        const g = ctx.createLinearGradient(0, 0, ts * 1.4, 0);
        g.addColorStop(0, `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`);
        g.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, startY * ts, ts * 1.4, (endY - startY) * ts);
    }
    if (p.x >= mw - 5 && endX >= mw - 1) {
        const rx = mw * ts;
        const g = ctx.createLinearGradient(rx, 0, rx - ts * 1.4, 0);
        g.addColorStop(0, `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`);
        g.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(rx - ts * 1.4, startY * ts, ts * 1.4, (endY - startY) * ts);
    }
    if (p.y <= 4 && startY <= 1) {
        const g = ctx.createLinearGradient(0, 0, 0, ts * 1.4);
        g.addColorStop(0, `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`);
        g.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(startX * ts, 0, (endX - startX) * ts, ts * 1.4);
    }
    if (p.y >= mh - 5 && endY >= mh - 1) {
        const by = mh * ts;
        const g = ctx.createLinearGradient(0, by, 0, by - ts * 1.4);
        g.addColorStop(0, `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`);
        g.addColorStop(1, 'rgba(57, 255, 20, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(startX * ts, by - ts * 1.4, (endX - startX) * ts, ts * 1.4);
    }
    ctx.restore();
}

function _roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, w, h, r);
    } else {
        ctx.rect(x, y, w, h);
    }
}

function _drawPoiPlaque(ctx, text, x, y, accent, bg = 'rgba(2, 12, 5, 0.88)', fontSize = 9) {
    ctx.save();
    ctx.font = `bold ${fontSize}px VT323, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const tw = (typeof ctx.measureText === 'function' ? ctx.measureText(text).width : text.length * 5.2) + 8;
    const th = fontSize + 3;
    ctx.fillStyle = bg;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    _roundRectPath(ctx, x - tw / 2, y - th / 2, tw, th, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 4;
    ctx.fillText(text, x, y + 0.5);
    ctx.shadowBlur = 0;
    ctx.restore();
}

function _isPoiDoorUnlocked(game, dungeonType) {
    if (typeof window !== 'undefined' && window.DoorSecurity && typeof window.DoorSecurity.isUnlocked === 'function') {
        return window.DoorSecurity.isUnlocked(game && game.state, dungeonType);
    }
    return false;
}

const _POI_NIGHT_GLOWS = {
    V: { rgb: '59, 130, 246', rad: 115, alpha: 0.36 },
    C: { rgb: '251, 191, 36', rad: 135, alpha: 0.40 },
    O: { rgb: '34, 211, 238', rad: 135, alpha: 0.38 },
    Z: { rgb: '250, 204, 21', rad: 140, alpha: 0.40 },
    G: { rgb: '192, 132, 252', rad: 115, alpha: 0.30 },
    S: { rgb: '57, 255, 20', rad: 95, alpha: 0.28 },
    H: { rgb: '34, 211, 238', rad: 95, alpha: 0.30 },
    A: { rgb: '248, 113, 113', rad: 95, alpha: 0.28 },
    R: { rgb: '249, 115, 22', rad: 105, alpha: 0.38 },
    K: { rgb: '57, 255, 20', rad: 105, alpha: 0.32 },
    N: { rgb: '250, 204, 21', rad: 85, alpha: 0.36 }
};
const _LOS_BLOCKERS = new Set(['#', '^', 'Y', 't']);
const _DUST_TILES = new Set(['.', '_', '=', ',', ';']);

let _staticMapEpoch = 0;
let _lastRenderMs = 0;
let _mapZoomCache = null;

const _playerVisual = {
    mapRef: null, sx: null, sy: null, dl: null,
    fromX: 0, fromY: 0, targetX: 0, targetY: 0,
    renderX: 0, renderY: 0, startMs: 0, animMs: 195, chainedUntil: 0
};

const _partnerVisual = {
    id: null, fromX: 0, fromY: 0, targetX: 0, targetY: 0,
    renderX: 0, renderY: 0, startMs: 0, animMs: 120
};

const _losCache = {
    mapRef: null, sx: null, sy: null, dl: null,
    px: null, py: null, epoch: -1, fn: null,
    radius: 10, mask: null
};

const _exploredCache = {
    expRef: null, sk: null, rawVal: undefined, w: 0, h: 0, grid: null
};

const _lightPolyCache = {
    key: '', points: null
};

function _easeOutCubic(t) {
    const inv = 1 - Math.max(0, Math.min(1, t));
    return 1 - inv * inv * inv;
}

function _easeOutQuart(t) {
    const inv = 1 - Math.max(0, Math.min(1, t));
    return 1 - inv * inv * inv * inv;
}

function _animationsEnabled() {
    return !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
}

function _getMapZoom() {
    if (typeof window !== 'undefined' && typeof window.__pipMapZoom === 'number' && Number.isFinite(window.__pipMapZoom)) {
        return Math.max(0.75, Math.min(1.65, window.__pipMapZoom));
    }
    if (_mapZoomCache === null) {
        let z = 1.0;
        try {
            if (typeof localStorage !== 'undefined') {
                const raw = parseFloat(localStorage.getItem('pipboy_map_zoom'));
                if (Number.isFinite(raw)) z = raw;
            }
        } catch (_) {}
        _mapZoomCache = Math.max(0.75, Math.min(1.65, z));
        if (typeof window !== 'undefined') window.__pipMapZoom = _mapZoomCache;
    }
    return _mapZoomCache;
}

function _syncPlayerVisual(game, nowMs) {
    const p = game && game.state && game.state.player;
    if (!p) return { x: 0, y: 0 };
    const mapRef = game.state.currentMap || null;
    const sx = game.state.sector ? game.state.sector.x : null;
    const sy = game.state.sector ? game.state.sector.y : null;
    const dl = game.state.dungeonLevel || 0;
    const tx = Number(p.x) || 0;
    const ty = Number(p.y) || 0;

    const sameContext = _playerVisual.mapRef === mapRef &&
        _playerVisual.sx === sx &&
        _playerVisual.sy === sy &&
        _playerVisual.dl === dl;

    if (!sameContext) {
        const prevSx = _playerVisual.sx;
        const prevSy = _playerVisual.sy;
        const prevDl = _playerVisual.dl;
        _playerVisual.mapRef = mapRef;
        _playerVisual.sx = sx;
        _playerVisual.sy = sy;
        _playerVisual.dl = dl;
        const mw = (game && game.MAP_W) || 50;
        const mh = (game && game.MAP_H) || 50;
        const dsx = (sx !== null && prevSx !== null) ? (sx - prevSx) : 0;
        const dsy = (sy !== null && prevSy !== null) ? (sy - prevSy) : 0;
        const isAdjacentOverworldCross = _animationsEnabled() &&
            dl === 0 && prevDl === 0 && !game.state.inCityHub &&
            Math.abs(dsx) + Math.abs(dsy) === 1 &&
            ((dsx === 1 && tx === 0) || (dsx === -1 && tx === mw - 1) ||
             (dsy === 1 && ty === 0) || (dsy === -1 && ty === mh - 1));
        if (isAdjacentOverworldCross) {
            const startX = tx - dsx;
            const startY = ty - dsy;
            _playerVisual.fromX = startX;
            _playerVisual.fromY = startY;
            _playerVisual.targetX = tx;
            _playerVisual.targetY = ty;
            _playerVisual.renderX = startX;
            _playerVisual.renderY = startY;
            _playerVisual.startMs = nowMs;
            if (typeof window !== 'undefined') window.__pipMapAnimUntil = nowMs + _playerVisual.animMs + 25;
            return { x: startX, y: startY };
        }
        _playerVisual.fromX = tx;
        _playerVisual.fromY = ty;
        _playerVisual.targetX = tx;
        _playerVisual.targetY = ty;
        _playerVisual.renderX = tx;
        _playerVisual.renderY = ty;
        _playerVisual.startMs = nowMs;
        return { x: tx, y: ty };
    }

    if (_playerVisual.targetX !== tx || _playerVisual.targetY !== ty) {
        const dist = Math.hypot(tx - _playerVisual.renderX, ty - _playerVisual.renderY);
        if (_animationsEnabled() && dist > 0.05 && dist <= 2.6) {
            const wasMidStep = nowMs - _playerVisual.startMs < _playerVisual.animMs;
            _playerVisual.fromX = _playerVisual.renderX;
            _playerVisual.fromY = _playerVisual.renderY;
            _playerVisual.targetX = tx;
            _playerVisual.targetY = ty;
            _playerVisual.startMs = nowMs;
            _playerVisual.chainedUntil = wasMidStep ? (nowMs + 240) : 0;
            if (typeof window !== 'undefined') window.__pipMapAnimUntil = nowMs + _playerVisual.animMs + 25;
            if (mapRef && mapRef[ty] && _DUST_TILES.has(mapRef[ty][tx]) && typeof game.spawnParticle === 'function') {
                game.spawnParticle(tx, ty, 'dust', 2);
            }
        } else {
            _playerVisual.fromX = tx;
            _playerVisual.fromY = ty;
            _playerVisual.targetX = tx;
            _playerVisual.targetY = ty;
            _playerVisual.renderX = tx;
            _playerVisual.renderY = ty;
            _playerVisual.startMs = nowMs;
            _playerVisual.chainedUntil = 0;
        }
    }

    const elapsed = nowMs - _playerVisual.startMs;
    if (!_animationsEnabled() || elapsed >= _playerVisual.animMs) {
        _playerVisual.renderX = _playerVisual.targetX;
        _playerVisual.renderY = _playerVisual.targetY;
    } else {
        const u = elapsed / _playerVisual.animMs;
        const t = nowMs <= (_playerVisual.chainedUntil || 0) ? _easeOutCubic(u) : _easeOutQuart(u);
        _playerVisual.renderX = _playerVisual.fromX + (_playerVisual.targetX - _playerVisual.fromX) * t;
        _playerVisual.renderY = _playerVisual.fromY + (_playerVisual.targetY - _playerVisual.fromY) * t;
        if (typeof window !== 'undefined') window.__pipMapAnimUntil = Math.max(window.__pipMapAnimUntil || 0, nowMs + 25);
    }
    return { x: _playerVisual.renderX, y: _playerVisual.renderY };
}

function _syncPartnerVisual(id, tx, ty, nowMs) {
    if (_partnerVisual.id !== id) {
        _partnerVisual.id = id;
        _partnerVisual.fromX = tx;
        _partnerVisual.fromY = ty;
        _partnerVisual.targetX = tx;
        _partnerVisual.targetY = ty;
        _partnerVisual.renderX = tx;
        _partnerVisual.renderY = ty;
        _partnerVisual.startMs = nowMs;
        return { x: tx, y: ty };
    }
    if (_partnerVisual.targetX !== tx || _partnerVisual.targetY !== ty) {
        const dist = Math.hypot(tx - _partnerVisual.renderX, ty - _partnerVisual.renderY);
        if (_animationsEnabled() && dist > 0.05 && dist <= 3.0) {
            _partnerVisual.fromX = _partnerVisual.renderX;
            _partnerVisual.fromY = _partnerVisual.renderY;
            _partnerVisual.targetX = tx;
            _partnerVisual.targetY = ty;
            _partnerVisual.startMs = nowMs;
        } else {
            _partnerVisual.fromX = tx;
            _partnerVisual.fromY = ty;
            _partnerVisual.targetX = tx;
            _partnerVisual.targetY = ty;
            _partnerVisual.renderX = tx;
            _partnerVisual.renderY = ty;
            _partnerVisual.startMs = nowMs;
        }
    }
    const elapsed = nowMs - _partnerVisual.startMs;
    if (!_animationsEnabled() || elapsed >= _partnerVisual.animMs) {
        _partnerVisual.renderX = _partnerVisual.targetX;
        _partnerVisual.renderY = _partnerVisual.targetY;
    } else {
        const t = _easeOutCubic(elapsed / _partnerVisual.animMs);
        _partnerVisual.renderX = _partnerVisual.fromX + (_partnerVisual.targetX - _partnerVisual.fromX) * t;
        _partnerVisual.renderY = _partnerVisual.fromY + (_partnerVisual.targetY - _partnerVisual.fromY) * t;
    }
    return { x: _partnerVisual.renderX, y: _partnerVisual.renderY };
}

function _getExploredGrid(game) {
    const st = game && game.state;
    const exp = st && st.explored;
    if (!exp || typeof exp !== 'object') return null;
    const w = game.MAP_W || 50;
    const h = game.MAP_H || 50;
    const sx = st.sector ? st.sector.x : 0;
    const sy = st.sector ? st.sector.y : 0;
    const sk = `${sx},${sy}`;
    const rawVal = exp[`s:${sk}`];
    if (_exploredCache.expRef === exp &&
        _exploredCache.sk === sk &&
        _exploredCache.rawVal === rawVal &&
        _exploredCache.w === w &&
        _exploredCache.h === h &&
        _exploredCache.grid) {
        return _exploredCache.grid;
    }
    let grid = null;
    if (typeof window !== 'undefined' && window.ExploredCodec && typeof window.ExploredCodec.decodeGrid === 'function') {
        grid = window.ExploredCodec.decodeGrid(rawVal, w * h);
    } else {
        grid = new Array(w * h).fill(' ');
    }
    // Falls noch unkomprimierte Legacy-Keys fuer den Sektor existieren, beruecksichtigen
    const prefix = `${sk}_`;
    for (const k of Object.keys(exp)) {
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
    _exploredCache.expRef = exp;
    _exploredCache.sk = sk;
    _exploredCache.rawVal = rawVal;
    _exploredCache.w = w;
    _exploredCache.h = h;
    _exploredCache.grid = grid;
    return grid;
}

function _getLosMask(game, px, py, radius) {
    const st = game && game.state;
    const mapRef = st && st.currentMap;
    const sx = st && st.sector ? st.sector.x : 0;
    const sy = st && st.sector ? st.sector.y : 0;
    const dl = st ? (st.dungeonLevel || 0) : 0;
    const fn = game && game.checkLineOfSight;
    if (_losCache.mapRef === mapRef &&
        _losCache.sx === sx &&
        _losCache.sy === sy &&
        _losCache.dl === dl &&
        _losCache.px === px &&
        _losCache.py === py &&
        _losCache.epoch === _staticMapEpoch &&
        _losCache.fn === fn &&
        _losCache.radius === radius &&
        _losCache.mask) {
        return _losCache.mask;
    }
    const span = radius * 2 + 1;
    const mask = new Uint8Array(span * span);
    const mw = game.MAP_W || 50;
    const mh = game.MAP_H || 50;
    for (let dy = -radius; dy <= radius; dy++) {
        const ty = py + dy;
        if (ty < 0 || ty >= mh) continue;
        for (let dx = -radius; dx <= radius; dx++) {
            const tx = px + dx;
            if (tx < 0 || tx >= mw) continue;
            if (dx * dx + dy * dy > radius * radius) continue;
            if (typeof fn === 'function' && fn.call(game, px, py, tx, ty)) {
                mask[(dy + radius) * span + (dx + radius)] = 1;
            }
        }
    }
    _losCache.mapRef = mapRef;
    _losCache.sx = sx;
    _losCache.sy = sy;
    _losCache.dl = dl;
    _losCache.px = px;
    _losCache.py = py;
    _losCache.epoch = _staticMapEpoch;
    _losCache.fn = fn;
    _losCache.radius = radius;
    _losCache.mask = mask;
    return mask;
}

function _getFlashlightPolygon(game, originTileX, originTileY, pRot, maxTiles) {
    const map = game && game.state && game.state.currentMap;
    if (!map) return null;
    const key = `${originTileX.toFixed(2)},${originTileY.toFixed(2)},${pRot.toFixed(3)},${_staticMapEpoch},${game.MAP_W},${game.MAP_H}`;
    if (_lightPolyCache.key === key && _lightPolyCache.points) {
        return _lightPolyCache.points;
    }
    const mw = game.MAP_W || 50;
    const mh = game.MAP_H || 50;
    const centerAng = pRot - Math.PI / 2;
    const halfSpread = Math.PI / 2.85;
    const rays = 32;
    const step = 0.22;
    const points = [];
    for (let i = 0; i <= rays; i++) {
        const ang = centerAng - halfSpread + (2 * halfSpread * i) / rays;
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);
        let hitDist = maxTiles;
        for (let d = 0.35; d <= maxTiles; d += step) {
            const tx = Math.floor(originTileX + cos * d);
            const ty = Math.floor(originTileY + sin * d);
            if (tx < 0 || tx >= mw || ty < 0 || ty >= mh) {
                hitDist = d;
                break;
            }
            const t = map[ty] && map[ty][tx];
            if (_LOS_BLOCKERS.has(t) && d > 0.52) {
                hitDist = Math.min(maxTiles, d + 0.18);
                break;
            }
        }
        points.push({ dx: cos * hitDist, dy: sin * hitDist });
    }
    _lightPolyCache.key = key;
    _lightPolyCache.points = points;
    return points;
}

Object.assign(Game, {
    particles: [],
    weatherParticles: [], 

    initCache: function() {
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio)
            ? Math.min(2, Math.max(1, window.devicePixelRatio))
            : 1;
        _cacheDpr = dpr;
        this.cacheCanvas = document.createElement('canvas');
        this.cacheCanvas.width = Math.round(this.MAP_W * this.TILE * dpr);
        this.cacheCanvas.height = Math.round(this.MAP_H * this.TILE * dpr);
        this.cacheCtx = this.cacheCanvas.getContext('2d');
    },

    pseudoRand: function(x, y) {
        return Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    },

    spawnParticle: function(x, y, type, count = 5) {
        if (typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles')) return;
        const ts = this.TILE; 
        const px = x * ts + ts/2; 
        const py = y * ts + ts/2;
        for(let i=0; i<count; i++) {
            this.particles.push({
                x: px + (Math.random()*10-5), 
                y: py + (Math.random()*10-5),
                vx: (Math.random()-0.5)*4, 
                vy: (Math.random()-0.5)*4,
                life: 1.0, 
                type: type,
                color: type==='blood'?'#d32f2f':(type==='water'?'#38bdf8':(type==='dust'?'#a1887f':'#fff')),
                size: Math.random()*3+1, 
                decay: 0.05
            });
        }
    },

    updateParticles: function(dtScale = 1) {
        const s = Number.isFinite(dtScale) && dtScale > 0 ? dtScale : 1;
        for(let i=this.particles.length-1; i>=0; i--) {
            let p = this.particles[i]; 
            p.x += p.vx * s;
            p.y += p.vy * s;
            p.life -= p.decay * s;
            if(p.life<=0) this.particles.splice(i,1);
        }
    },

    drawParticles: function(ctx) {
        for(let p of this.particles) { 
            ctx.globalAlpha = p.life; ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, p.size, p.size); 
        }
        ctx.globalAlpha = 1.0;
    },

    renderStaticMap: function() { 
        _staticMapEpoch++;
        if(!this.cacheCtx) this.initCache();
        const ctx = this.cacheCtx; 
        if(!ctx) return;
        const map = this.state.currentMap;
        const cacheScale = (this.cacheCanvas && this.MAP_W && this.TILE)
            ? Math.max(1, this.cacheCanvas.width / (this.MAP_W * this.TILE))
            : 1;
        _cacheDpr = cacheScale;

        ctx.save();
        if (typeof ctx.setTransform === 'function') ctx.setTransform(cacheScale, 0, 0, cacheScale, 0, 0);
        ctx.fillStyle = "#0d0d0d";
        ctx.fillRect(0, 0, this.MAP_W * this.TILE, this.MAP_H * this.TILE);
        
        if(!map) {
            ctx.restore();
            return;
        }

        const dLvl = this.state?.dungeonLevel || 0;
        const dType = dLvl > 0 ? this.state.dungeonType : null;
        const biomeCtx = _getSectorBiomeCtx(this);

        // Pass 1: Boden-Tiles, 2.5D-Schlagschatten auf dem Boden & Uferböschungen
        for (let y = 0; y < this.MAP_H; y++) {
            for (let x = 0; x < this.MAP_W; x++) {
                const t = map[y][x];
                this.drawFloorDetail(ctx, x, y, t, biomeCtx);
                if (t === '~') {
                    ctx.fillStyle = "#0b3c82";
                    ctx.fillRect(x * this.TILE, y * this.TILE, this.TILE, this.TILE);
                    _drawObliqueShoreline(ctx, x, y, map, this.TILE, this.MAP_W, this.MAP_H, biomeCtx, this);
                } else {
                    if (t === 'h') {
                        _drawHillPlateauEdges(ctx, x, y, map, this.TILE, this.MAP_W, this.MAP_H, biomeCtx, this);
                    }
                    _drawTerrainCastShadow(ctx, x, y, map, this.TILE, this.MAP_W, this.MAP_H);
                }
            }
        }

        // Pass 2: Erhöhte 2.5D-Architektur, Straßen, Brücken & Gebirge von Nord nach Süd
        for (let y = 0; y < this.MAP_H; y++) {
            for (let x = 0; x < this.MAP_W; x++) {
                const t = map[y][x];
                if (t === '#') this.drawConnectedWall(ctx, x, y, map);
                else if (t === '^') {
                    if (dType === 'cave') this.drawConnectedWall(ctx, x, y, map);
                    else this.drawMountain(ctx, x, y);
                } else if (t === 'Y') this.drawHighMountain(ctx, x, y);
                else if (t === '=') this.drawRoad(ctx, x, y);
                else if (t === '+') this.drawBridge(ctx, x, y);
                else if (t === 'b' || t === 'p') this.drawWaterSource(ctx, x, y, t);
            }
        }
        ctx.restore();
    },

    drawFloorDetail: function(ctx, x, y, type, biomeCtx) {
        const ts = this.TILE;
        const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const rand2 = this.pseudoRand(x * 3 + 7, y * 5 + 11);

        const dLvl = this.state?.dungeonLevel || 0;
        const dt = dLvl > 0 ? this.state.dungeonType : null;
        if (type === '~') return;

        let color = "#171815";
        let dominantBiome = this.state?.currentBiome || 'wasteland';

        if (dt) {
            const vnTheme = (typeof window !== 'undefined' && window.VaultNetwork && typeof window.VaultNetwork.getTheme === 'function')
                ? window.VaultNetwork.getTheme(this.state)
                : null;
            if (vnTheme) color = ((x + y) % 2 === 0) ? vnTheme.floorA : vnTheme.floorB;
            else if (dt === 'market') color = ((x + y) % 2 === 0) ? "#232a24" : "#1a201b";
            else if (dt === 'military') color = "#182219";
            else if (dt === 'tower') color = "#101a18";
            else if (dt === 'raider') color = "#241813";
            else if (dt === 'cave') color = "#1b1714";
        } else {
            const blend = biomeCtx ? getBiomeBlendAtTile(this, x, y, biomeCtx) : { rgb: BIOME_FLOOR_RGB[dominantBiome] || BIOME_FLOOR_RGB.wasteland, dominant: dominantBiome };
            dominantBiome = blend.dominant;
            let base = blend.rgb;
            if (type === '"') base = [Math.round(base[0] * 0.8 + 20 * 0.2), Math.round(base[1] * 0.8 + 54 * 0.2), Math.round(base[2] * 0.8 + 22 * 0.2)];
            else if (type === '_') base = [Math.round(base[0] * 0.65 + 88 * 0.35), Math.round(base[1] * 0.65 + 69 * 0.35), Math.round(base[2] * 0.65 + 36 * 0.35)];
            else if (type === ';') base = [Math.round(base[0] * 0.7 + 30 * 0.3), Math.round(base[1] * 0.7 + 44 * 0.3), Math.round(base[2] * 0.7 + 24 * 0.3)];
            else if (type === ',') base = [Math.round(base[0] * 0.75 + 48 * 0.25), Math.round(base[1] * 0.75 + 48 * 0.25), Math.round(base[2] * 0.75 + 52 * 0.25)];
            else if (type === 'h') base = [Math.min(180, base[0] + 18), Math.min(180, base[1] + 18), Math.min(180, base[2] + 14)];
            else if (type === 't') base = [Math.max(12, base[0] - 6), Math.min(90, base[1] + 6), Math.max(10, base[2] - 4)];
            else if (type === '^' || type === 'Y') base = [34, 36, 39];
            const jitterTone = rand > 0.5 ? 4 : -3;
            color = `rgb(${Math.max(8, Math.min(240, base[0] + jitterTone))},${Math.max(8, Math.min(240, base[1] + jitterTone))},${Math.max(8, Math.min(240, base[2] + jitterTone))})`;
        }

        ctx.fillStyle = color;
        ctx.fillRect(px, py, ts, ts);

        // Dungeon-Bodenstrukturen
        if (dt === 'market') {
            ctx.strokeStyle = "rgba(0,0,0,0.32)";
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 0.5, py + 0.5, ts - 1, ts - 1);
            if (rand > 0.72) {
                ctx.fillStyle = "rgba(120,90,60,0.28)";
                ctx.fillRect(px + rand2 * (ts - 9), py + rand * (ts - 8), 7, 5);
                ctx.fillStyle = "rgba(217, 165, 32, 0.25)";
                ctx.fillRect(px + rand2 * (ts - 9) + 1, py + rand * (ts - 8) + 1, 5, 1.5);
            } else if (rand < 0.16) {
                ctx.strokeStyle = "rgba(255,255,255,0.08)";
                ctx.beginPath(); ctx.moveTo(px + 3, py + ts * 0.5); ctx.lineTo(px + ts - 3, py + ts * 0.5); ctx.stroke();
            }
            return;
        }
        if (dt === 'military' || dt === 'tower') {
            ctx.strokeStyle = dt === 'tower' ? "rgba(57,255,20,0.10)" : "rgba(140,180,140,0.12)";
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 1, py + 1, ts - 2, ts - 2);
            if (rand > 0.65) {
                ctx.fillStyle = dt === 'tower' ? "rgba(57,255,20,0.22)" : "rgba(120,150,120,0.24)";
                ctx.fillRect(px + 3, py + 3, 2, 2);
                ctx.fillRect(px + ts - 5, py + ts - 5, 2, 2);
            }
            if (dt === 'military' && rand2 > 0.84) {
                ctx.fillStyle = "rgba(234, 179, 8, 0.22)";
                ctx.fillRect(px + 2, py + ts - 4, ts * 0.4, 2);
                ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
                ctx.fillRect(px + ts * 0.5, py + ts - 4, ts * 0.35, 2);
            } else if (dt === 'tower' && rand2 > 0.78) {
                ctx.strokeStyle = "rgba(34, 211, 238, 0.22)";
                ctx.beginPath(); ctx.moveTo(px + 4, py + ts * 0.3); ctx.lineTo(px + ts * 0.6, py + ts * 0.3); ctx.lineTo(px + ts * 0.6, py + ts - 4); ctx.stroke();
            }
            return;
        }
        if (dt === 'raider') {
            if (rand > 0.62) {
                ctx.fillStyle = "rgba(120, 62, 32, 0.28)";
                ctx.fillRect(px + rand2 * (ts - 8), py + rand * (ts - 8), 6, 5);
            }
            if (rand2 > 0.80) {
                ctx.fillStyle = "rgba(12, 10, 9, 0.55)";
                if (typeof ctx.ellipse === 'function') {
                    ctx.beginPath(); ctx.ellipse(px + ts * 0.5, py + ts * 0.55, 5, 3, rand, 0, Math.PI * 2); ctx.fill();
                } else {
                    ctx.fillRect(px + ts * 0.35, py + ts * 0.42, 8, 5);
                }
            }
            return;
        }
        if (dt === 'cave') {
            if (rand > 0.74) {
                ctx.fillStyle = "rgba(34, 211, 238, 0.24)";
                ctx.fillRect(px + rand2 * (ts - 6), py + rand * (ts - 6), 2.5, 2.5);
            } else if (rand2 > 0.68) {
                ctx.strokeStyle = "rgba(0, 0, 0, 0.45)";
                ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(px + 4, py + ts * 0.35); ctx.lineTo(px + ts * 0.72, py + ts * 0.68); ctx.stroke();
            }
            return;
        }

        // Organische, biomspezifische Terrain-Texturen
        if (type === 'h') {
            // Grundtextur für begehbare 2.5D-Hügelanhöhe (Ränder & Böschungen folgen via _drawHillPlateauEdges)
            ctx.fillStyle = "rgba(255, 250, 220, 0.08)";
            ctx.fillRect(px + 2, py + 2, ts - 6, 2);
            ctx.fillStyle = dominantBiome === 'desert' ? "rgba(196, 158, 92, 0.24)"
                : (dominantBiome === 'forest' || dominantBiome === 'jungle') ? "rgba(62, 128, 52, 0.22)"
                : "rgba(130, 126, 112, 0.22)";
            ctx.fillRect(px + 4 + rand2 * (ts - 14), py + 6 + rand * (ts - 16), 7, 3);
            ctx.fillStyle = "rgba(38, 34, 30, 0.42)";
            ctx.fillRect(px + 3 + rand * (ts - 9), py + 4 + rand2 * (ts - 10), 3, 2);
            if (typeof ctx.ellipse === 'function' && rand > 0.35) {
                ctx.fillStyle = dominantBiome === 'desert' ? "rgba(196, 158, 92, 0.16)"
                    : (dominantBiome === 'forest' || dominantBiome === 'jungle') ? "rgba(62, 128, 52, 0.16)"
                    : "rgba(130, 126, 112, 0.16)";
                ctx.beginPath();
                ctx.ellipse(px + ts * (0.35 + rand2 * 0.3), py + ts * (0.38 + rand * 0.25), ts * 0.24, ts * 0.13, (rand - 0.5) * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (type === '"' || dominantBiome === 'forest' || dominantBiome === 'jungle') {
            ctx.fillStyle = dominantBiome === 'jungle' ? "#1e6b43" : "#2f6b29";
            ctx.fillRect(px + rand * (ts - 6), py + rand2 * (ts - 6), 3, 2);
            if (rand2 > 0.55) {
                ctx.fillStyle = dominantBiome === 'jungle' ? "#0c331e" : "#153613";
                ctx.fillRect(px + (1 - rand) * (ts - 5), py + rand * (ts - 5), 4, 2);
            }
        } else if (type === '_' || dominantBiome === 'desert') {
            if (rand > 0.35) {
                ctx.strokeStyle = "rgba(176, 140, 82, 0.38)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(px + 2, py + ts * (0.3 + rand * 0.4));
                if (typeof ctx.quadraticCurveTo === 'function') {
                    ctx.quadraticCurveTo(px + ts * 0.5, py + ts * (0.2 + rand2 * 0.3), px + ts - 2, py + ts * (0.35 + rand * 0.4));
                } else {
                    ctx.lineTo(px + ts - 2, py + ts * (0.35 + rand * 0.4));
                }
                ctx.stroke();
            }
            if (rand2 > 0.72) {
                ctx.fillStyle = "#8a7249";
                ctx.fillRect(px + rand * (ts - 4), py + rand2 * (ts - 4), 2, 2);
            }
        } else if (type === ',' || dominantBiome === 'mountain') {
            ctx.fillStyle = "#62666e";
            if (typeof ctx.ellipse === 'function') {
                ctx.beginPath();
                ctx.ellipse(px + ts * (0.25 + rand * 0.3), py + ts * (0.35 + rand2 * 0.25), 4, 3, rand, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(px + ts * (0.25 + rand * 0.3) - 3, py + ts * (0.35 + rand2 * 0.25) - 2, 6, 4);
            }
            ctx.fillStyle = "#838891";
            ctx.fillRect(px + ts * (0.25 + rand * 0.3) - 1, py + ts * (0.35 + rand2 * 0.25) - 1, 2, 1);
            if (rand2 > 0.45) {
                ctx.fillStyle = "#484c52";
                ctx.beginPath();
                ctx.arc(px + ts * 0.72, py + ts * 0.68, 2.5, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (type === ';' || dominantBiome === 'swamp') {
            ctx.fillStyle = "#2d4c2c";
            ctx.fillRect(px + rand * (ts - 6), py + rand2 * (ts - 6), 5, 3);
            if (rand > 0.62) {
                ctx.fillStyle = "rgba(46, 98, 72, 0.55)";
                if (typeof ctx.ellipse === 'function') {
                    ctx.beginPath();
                    ctx.ellipse(px + ts * (0.3 + rand2 * 0.4), py + ts * (0.4 + rand * 0.3), 4.5, 2.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillRect(px + ts * (0.3 + rand2 * 0.4) - 4, py + ts * (0.4 + rand * 0.3) - 2, 8, 4);
                }
            }
        } else if (dominantBiome === 'city' && rand > 0.45) {
            ctx.strokeStyle = "rgba(18, 20, 24, 0.65)";
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 1, py + 1, ts - 2, ts - 2);
            if (rand2 > 0.75) {
                ctx.fillStyle = "#52565e";
                ctx.fillRect(px + rand * (ts - 5), py + rand2 * (ts - 5), 3, 2);
            }
        } else if (type === '.' && rand > 0.52) {
            ctx.strokeStyle = "rgba(0,0,0,0.4)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px + rand * (ts - 8), py + rand2 * (ts - 6));
            ctx.lineTo(px + rand * (ts - 8) + 5, py + rand2 * (ts - 6) + 3);
            ctx.stroke();
            if (rand > 0.8) {
                ctx.fillStyle = "#3c3732";
                ctx.fillRect(px + rand2 * (ts - 4), py + rand * (ts - 4), 2, 2);
            }
        }

        // Lebendige Ufer-Nische: Moos & kleines Schilf direkt neben Wasser (~)
        const map = this.state && Array.isArray(this.state.currentMap) ? this.state.currentMap : null;
        if (map && _hasAdjacentWater2D(map, x, y) && ['.', '"', '_', ';', ','].includes(type)) {
            ctx.fillStyle = 'rgba(54, 118, 50, 0.24)';
            ctx.fillRect(px + 1, py + 1, ts - 2, ts - 2);
            if (rand > 0.42) {
                ctx.strokeStyle = '#65a30d';
                ctx.lineWidth = 1.1;
                const rx = px + 5 + rand2 * (ts - 12);
                const ry = py + ts - 3;
                ctx.beginPath();
                ctx.moveTo(rx, ry);
                ctx.lineTo(rx - 2, ry - 7);
                ctx.moveTo(rx + 3, ry);
                ctx.lineTo(rx + 4, ry - 8);
                ctx.stroke();
            }
        }
    },

    drawWaterSource: function(ctx, x, y, type) {
        const ts = this.TILE, px = x * ts, py = y * ts;
        ctx.save();
        if (type === 'b') {
            // Steinbrunnen mit Querbalken, Seilwinde & klarem Wasser
            ctx.fillStyle = 'rgba(0,0,0,0.42)';
            ctx.fillRect(px + ts * 0.14, py + ts * 0.72, ts * 0.74, ts * 0.14);
            ctx.fillStyle = '#4b5563';
            ctx.fillRect(px + ts * 0.16, py + ts * 0.40, ts * 0.68, ts * 0.40);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
            ctx.strokeRect(px + ts * 0.16, py + ts * 0.40, ts * 0.68, ts * 0.40);
            ctx.fillStyle = '#0ea5e9';
            ctx.fillRect(px + ts * 0.25, py + ts * 0.47, ts * 0.50, ts * 0.16);
            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(px + ts * 0.30, py + ts * 0.50, ts * 0.22, ts * 0.05);
            // Holzgerüst & Dachgiebel
            ctx.fillStyle = '#78350f';
            ctx.fillRect(px + ts * 0.21, py + ts * 0.10, ts * 0.09, ts * 0.32);
            ctx.fillRect(px + ts * 0.70, py + ts * 0.10, ts * 0.09, ts * 0.32);
            ctx.fillStyle = '#92400e';
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.12, py + ts * 0.16);
            ctx.lineTo(px + ts * 0.50, py + ts * 0.02);
            ctx.lineTo(px + ts * 0.88, py + ts * 0.16);
            ctx.closePath(); ctx.fill();
        } else {
            // Verstrahlte/klare Wasserpfütze mit Steinrand
            ctx.fillStyle = '#1e3a2f';
            if (typeof ctx.ellipse === 'function') {
                ctx.beginPath(); ctx.ellipse(px + ts * 0.5, py + ts * 0.58, ts * 0.43, ts * 0.25, 0, 0, Math.PI * 2); ctx.fill();
            } else {
                ctx.fillRect(px + ts * 0.1, py + ts * 0.36, ts * 0.8, ts * 0.44);
            }
            ctx.fillStyle = '#256d66';
            if (typeof ctx.ellipse === 'function') {
                ctx.beginPath(); ctx.ellipse(px + ts * 0.5, py + ts * 0.58, ts * 0.37, ts * 0.19, 0, 0, Math.PI * 2); ctx.fill();
            }
            ctx.strokeStyle = '#6ee7b7'; ctx.lineWidth = 1.6; ctx.stroke();
            ctx.fillStyle = '#a7f3d0';
            ctx.fillRect(px + ts * 0.34, py + ts * 0.52, ts * 0.24, ts * 0.05);
        }
        ctx.restore();
    },

    drawRoad: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const rand2 = this.pseudoRand(x * 7 + 3, y * 5 + 1);
        ctx.fillStyle = "#37393b"; ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = "#4b4e52"; ctx.fillRect(px, py, ts, 2); ctx.fillRect(px, py + ts - 2, ts, 2);
        if (rand > 0.45) {
            ctx.fillStyle = "rgba(217, 165, 32, 0.55)";
            ctx.fillRect(px + ts * 0.2, py + ts * 0.48, ts * 0.5, 2);
        }
        if (rand < 0.35) {
            ctx.fillStyle = "#222426";
            ctx.fillRect(px + ts * 0.25, py + ts * 0.22, 5, 3);
        }
        if (rand2 > 0.58) {
            ctx.strokeStyle = "rgba(20, 22, 24, 0.55)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.18, py + ts * 0.72);
            ctx.lineTo(px + ts * 0.42, py + ts * 0.58);
            ctx.lineTo(px + ts * 0.65, py + ts * 0.78);
            ctx.stroke();
        }
        if (rand > 0.89) {
            // Kleiner Straßenrand-Schrott (Autoreifen / verrostetes Fassstück)
            ctx.fillStyle = "#18181b";
            ctx.beginPath(); ctx.arc(px + ts * 0.8, py + ts * 0.22, 3.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#7c2d12";
            ctx.beginPath(); ctx.arc(px + ts * 0.8, py + ts * 0.22, 1.6, 0, Math.PI * 2); ctx.fill();
        }
        const biome = this.state?.currentBiome || 'wasteland';
        if (biome === 'desert' && rand > 0.56) {
            ctx.fillStyle = "rgba(180, 142, 78, 0.34)";
            ctx.fillRect(px + 2, py + ts * 0.68, ts * 0.45, 3);
        } else if ((biome === 'forest' || biome === 'jungle' || biome === 'swamp') && rand2 > 0.62) {
            ctx.fillStyle = "rgba(56, 118, 52, 0.36)";
            ctx.fillRect(px + ts * 0.55, py + 3, 5, 2.5);
        }
    },

    drawBridge: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        // Wasserbasis + Holzpfosten im Fluss
        ctx.fillStyle = "#0b3c82"; ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = "rgba(0, 8, 24, 0.45)";
        ctx.fillRect(px + 2, py + ts - 4, ts - 4, 4);
        ctx.fillStyle = "#3e2723";
        ctx.fillRect(px + 3, py + ts - 6, 3, 6);
        ctx.fillRect(px + ts - 6, py + ts - 6, 3, 6);
        // 2.5D-Brückendeck mit Planken & Geländer
        ctx.fillStyle = "#6d4c41"; ctx.fillRect(px + 3, py, ts - 6, ts - 2);
        ctx.fillStyle = "#4e342e";
        for (let i = 2; i < ts - 3; i += 5) ctx.fillRect(px + 4, py + i, ts - 8, 1.4);
        ctx.fillStyle = "#a1887f";
        ctx.fillRect(px + 2, py, 2.5, ts - 1);
        ctx.fillRect(px + ts - 4.5, py, 2.5, ts - 1);
    },

    drawConnectedWall: function(ctx, x, y, map) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const dType = (this.state?.dungeonLevel || 0) > 0 ? this.state.dungeonType : null;
        const wallChar = dType === 'cave' ? '^' : '#';
        const isWall = (tx, ty) => {
            if (tx < 0 || ty < 0 || tx >= this.MAP_W || ty >= this.MAP_H) return false;
            return map[ty]?.[tx] === wallChar;
        };
        const n = isWall(x, y - 1);
        const s = isWall(x, y + 1);
        const w = isWall(x - 1, y);
        const e = isWall(x + 1, y);
        const roofH = s ? ts : Math.round(ts * 0.58);
        const frontH = ts - roofH;
        const vnTheme = (dType && typeof window !== 'undefined' && window.VaultNetwork && typeof window.VaultNetwork.getTheme === 'function')
            ? window.VaultNetwork.getTheme(this.state)
            : null;
        if (vnTheme) {
            ctx.fillStyle = vnTheme.wall; ctx.fillRect(px, py, ts, roofH);
            if (!n) { ctx.fillStyle = vnTheme.wallTop; ctx.fillRect(px, py, ts, 3); }
            if (!s) {
                ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.fillRect(px, py + roofH, ts, frontH);
                ctx.fillStyle = vnTheme.accent; ctx.fillRect(px + 4, py + roofH + 3, ts - 8, 2);
            }
            return;
        }

        if (dType === 'market') {
            ctx.fillStyle = '#4a382e'; ctx.fillRect(px, py, ts, roofH);
            ctx.fillStyle = '#6b4c3b'; ctx.fillRect(px + 2, py + 2, ts - 4, Math.max(4, roofH - 4));
            if (!n) { ctx.fillStyle = '#8d6e63'; ctx.fillRect(px, py, ts, 2.5); }
            if (!s) {
                ctx.fillStyle = '#2d201a'; ctx.fillRect(px, py + roofH, ts, frontH);
                ctx.fillStyle = rand > 0.5 ? '#2d7a4f' : '#9b4a2b';
                ctx.fillRect(px + 3, py + roofH + 2, 7, frontH - 4);
                ctx.fillRect(px + ts - 11, py + roofH + 2, 7, frontH - 4);
                ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(px, py + ts - 2, ts, 2);
            }
            return;
        }
        if (dType === 'military') {
            ctx.fillStyle = '#364738'; ctx.fillRect(px, py, ts, roofH);
            if (!n) { ctx.fillStyle = '#658068'; ctx.fillRect(px, py, ts, 3); }
            if (!w) { ctx.fillStyle = '#567058'; ctx.fillRect(px, py, 2.5, roofH); }
            ctx.fillStyle = '#6d8a6f'; ctx.fillRect(px + 4, py + 5, 2, 2); ctx.fillRect(px + ts - 6, py + 5, 2, 2);
            if (!s) {
                ctx.fillStyle = '#1b261c'; ctx.fillRect(px, py + roofH, ts, frontH);
                ctx.fillStyle = '#4f6351'; ctx.fillRect(px + 2, py + roofH + 1, ts - 4, 2);
                ctx.fillStyle = 'rgba(234, 179, 8, 0.35)';
                ctx.fillRect(px + 3, py + ts - 4, 6, 2);
                ctx.fillRect(px + ts - 9, py + ts - 4, 6, 2);
            }
            return;
        }
        if (dType === 'tower') {
            ctx.fillStyle = '#1d2f2c'; ctx.fillRect(px, py, ts, roofH);
            ctx.fillStyle = '#0f1817'; ctx.fillRect(px + 2, py + 2, ts - 4, Math.max(4, roofH - 4));
            if (!n) { ctx.fillStyle = '#2c4743'; ctx.fillRect(px, py, ts, 3); }
            if (!s) {
                ctx.fillStyle = '#091211'; ctx.fillRect(px, py + roofH, ts, frontH);
                if (rand > 0.45) {
                    ctx.fillStyle = rand > 0.72 ? '#22d3ee' : '#22c55e';
                    ctx.fillRect(px + 5, py + roofH + 3, ts - 10, 2);
                }
            }
            return;
        }
        if (dType === 'raider') {
            ctx.fillStyle = '#4f2d20'; ctx.fillRect(px, py, ts, roofH);
            ctx.fillStyle = '#7c3f23'; ctx.fillRect(px + 2, py + 3, ts - 4, 4);
            if (!n) { ctx.fillStyle = '#9ca3af'; ctx.fillRect(px + 3, py, 2, 3); ctx.fillRect(px + ts - 6, py, 2, 3); }
            if (!s) {
                ctx.fillStyle = '#2b160f'; ctx.fillRect(px, py + roofH, ts, frontH);
                ctx.fillStyle = '#573123'; ctx.fillRect(px + 2, py + roofH + 2, ts - 4, 4);
                ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.fillRect(px, py + ts - 2, ts, 2);
            }
            return;
        }
        if (dType === 'cave') {
            const cTone = Math.floor(46 + rand * 16);
            ctx.fillStyle = `rgb(${cTone + 10},${cTone + 4},${cTone - 2})`;
            ctx.fillRect(px, py, ts, roofH);
            if (!n) {
                ctx.fillStyle = `rgb(${cTone + 26},${cTone + 20},${cTone + 14})`;
                ctx.fillRect(px, py, ts, 3);
            }
            if (!w) {
                ctx.fillStyle = `rgb(${cTone + 18},${cTone + 12},${cTone + 6})`;
                ctx.fillRect(px, py, 2.5, roofH);
            }
            if (!s) {
                ctx.fillStyle = `rgb(${cTone - 12},${cTone - 16},${cTone - 18})`;
                ctx.fillRect(px, py + roofH, ts, frontH);
                ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(px + 4, py + roofH + 2); ctx.lineTo(px + ts * 0.45, py + ts - 2);
                ctx.moveTo(px + ts * 0.65, py + roofH + 1); ctx.lineTo(px + ts - 4, py + ts - 3);
                ctx.stroke();
            }
            if (rand > 0.72) {
                ctx.fillStyle = rand > 0.86 ? '#a855f7' : '#22d3ee';
                ctx.fillRect(px + ts * 0.25, py + ts * 0.35, 3, 3);
            }
            return;
        }

        // Outdoor 2.5D-Oblique-Mauerwerk: Dachkrone + hervortretende Südfassade
        const shade = Math.floor(76 + rand * 22);
        ctx.fillStyle = `rgb(${shade},${shade - 3},${shade - 6})`;
        ctx.fillRect(px, py, ts, roofH);
        if (!n) { ctx.fillStyle = "#9ca39c"; ctx.fillRect(px, py, ts, 3); }
        if (!w) { ctx.fillStyle = "#85857f"; ctx.fillRect(px, py, 2.5, roofH); }
        if (!e) { ctx.fillStyle = "#484844"; ctx.fillRect(px + ts - 2.5, py, 2.5, roofH); }
        if (!s) {
            ctx.fillStyle = "#343230";
            ctx.fillRect(px, py + roofH, ts, frontH);
            ctx.fillStyle = "#56534e";
            ctx.fillRect(px, py + roofH, ts, 2);
            ctx.strokeStyle = "rgba(0,0,0,0.45)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.5, py + roofH + 2); ctx.lineTo(px + ts * 0.5, py + ts);
            ctx.moveTo(px, py + ts - 2); ctx.lineTo(px + ts, py + ts - 2);
            ctx.stroke();
        } else {
            ctx.strokeStyle = "rgba(0,0,0,0.26)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(px, py + ts * 0.5); ctx.lineTo(px + ts, py + ts * 0.5); ctx.stroke();
        }
        if (rand > 0.45) {
            ctx.strokeStyle = "#1c1c1a"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(px + ts * rand, py + ts * 0.16); ctx.lineTo(px + ts * rand + 3, py + ts * 0.48); ctx.stroke();
        }
    },

    drawHighMountain: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const map = this.state && Array.isArray(this.state.currentMap) ? this.state.currentMap : null;
        const isMtn = (tx, ty) => !!(map && map[ty] && (map[ty][tx] === '^' || map[ty][tx] === 'Y'));
        const wMtn = isMtn(x - 1, y);
        const eMtn = isMtn(x + 1, y);
        const nMtn = isMtn(x, y - 1);

        // Verbindende Berggrat-Sättel zu benachbarten Bergen
        if (wMtn) {
            ctx.fillStyle = "#35393e";
            ctx.beginPath();
            ctx.moveTo(px - 2, py + ts);
            ctx.lineTo(px - 2, py + ts * 0.34);
            ctx.lineTo(px + ts * 0.5, py + ts * 0.14);
            ctx.lineTo(px + ts * 0.5, py + ts);
            ctx.closePath(); ctx.fill();
        }
        if (eMtn) {
            ctx.fillStyle = "#26282b";
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.5, py + ts);
            ctx.lineTo(px + ts * 0.5, py + ts * 0.14);
            ctx.lineTo(px + ts + 2, py + ts * 0.34);
            ctx.lineTo(px + ts + 2, py + ts);
            ctx.closePath(); ctx.fill();
        }
        if (nMtn) {
            ctx.fillStyle = "#31353a";
            ctx.fillRect(px + ts * 0.16, py - 2, ts * 0.68, ts * 0.5);
        }

        ctx.fillStyle = "rgba(0,0,0,0.46)";
        ctx.beginPath(); ctx.ellipse(px + ts * 0.56, py + ts * 0.92, ts * 0.50, ts * 0.17, 0, 0, Math.PI * 2); ctx.fill();
        // Basis-Fels & 2.5D-Felswand nach Süden
        ctx.fillStyle = "#26282b"; ctx.beginPath(); ctx.moveTo(px - 2, py + ts); ctx.lineTo(px + ts * 0.5, py - ts * 0.28); ctx.lineTo(px + ts + 2, py + ts); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#484d52"; ctx.beginPath(); ctx.moveTo(px + ts * 0.12, py + ts); ctx.lineTo(px + ts * 0.5, py - ts * 0.28); ctx.lineTo(px + ts * 0.52, py + ts); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#666c72"; ctx.beginPath(); ctx.moveTo(px + ts * 0.5, py - ts * 0.28); ctx.lineTo(px + ts * 0.68, py + ts * 0.44); ctx.lineTo(px + ts * 0.52, py + ts * 0.62); ctx.closePath(); ctx.fill();
        // Geröllfuß & Schneekappe
        ctx.fillStyle = "#1c1e21"; ctx.fillRect(px + 2, py + ts - 4, ts - 4, 4);
        ctx.fillStyle = "#dce6ea"; ctx.beginPath(); ctx.moveTo(px + ts * 0.36, py + ts * 0.16); ctx.lineTo(px + ts * 0.5, py - ts * 0.28); ctx.lineTo(px + ts * 0.64, py + ts * 0.16); ctx.lineTo(px + ts * 0.54, py + ts * 0.27); ctx.lineTo(px + ts * 0.45, py + ts * 0.22); ctx.closePath(); ctx.fill();
    },

    drawMountain: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const map = this.state && Array.isArray(this.state.currentMap) ? this.state.currentMap : null;
        const isMtn = (tx, ty) => !!(map && map[ty] && (map[ty][tx] === '^' || map[ty][tx] === 'Y'));
        const wMtn = isMtn(x - 1, y);
        const eMtn = isMtn(x + 1, y);
        const nMtn = isMtn(x, y - 1);

        if (wMtn) {
            ctx.fillStyle = "#3f3a34";
            ctx.beginPath();
            ctx.moveTo(px - 1, py + ts);
            ctx.lineTo(px - 1, py + ts * 0.46);
            ctx.lineTo(px + ts * 0.5, py + ts * 0.26);
            ctx.lineTo(px + ts * 0.5, py + ts);
            ctx.closePath(); ctx.fill();
        }
        if (eMtn) {
            ctx.fillStyle = "#2d2a27";
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.5, py + ts);
            ctx.lineTo(px + ts * 0.5, py + ts * 0.26);
            ctx.lineTo(px + ts + 1, py + ts * 0.46);
            ctx.lineTo(px + ts + 1, py + ts);
            ctx.closePath(); ctx.fill();
        }
        if (nMtn) {
            ctx.fillStyle = "#38342f";
            ctx.fillRect(px + ts * 0.18, py - 1, ts * 0.64, ts * 0.45);
        }

        ctx.fillStyle = "rgba(0,0,0,0.40)";
        ctx.beginPath(); ctx.ellipse(px + ts * 0.54, py + ts * 0.92, ts * 0.46, ts * 0.15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#2d2a27"; ctx.beginPath(); ctx.moveTo(px - 1, py + ts); ctx.lineTo(px + ts * 0.5, py + ts * 0.04); ctx.lineTo(px + ts + 1, py + ts); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#4d4740"; ctx.beginPath(); ctx.moveTo(px + ts * 0.18, py + ts); ctx.lineTo(px + ts * 0.5, py + ts * 0.04); ctx.lineTo(px + ts * 0.54, py + ts); ctx.closePath(); ctx.fill();
        ctx.fillStyle = (rand > 0.7) ? "#786e64" : "#645b52"; ctx.beginPath(); ctx.moveTo(px + ts * 0.5, py + ts * 0.04); ctx.lineTo(px + ts * 0.34, py + ts * 0.42); ctx.lineTo(px + ts * 0.64, py + ts * 0.38); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#1f1d1b"; ctx.fillRect(px + 3, py + ts - 3, ts - 6, 3);
    },

    drawTree: function(ctx, x, y, time, biomeOverride = null) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const sway = Math.sin(time / 1000 + x) * 2;
        const biome = biomeOverride || this.state?.currentBiome || 'wasteland';
        const isOasis = !!(this.state?.zone && this.state.zone.includes('Arroyo'));
        const map = this.state && Array.isArray(this.state.currentMap) ? this.state.currentMap : null;
        const nearWater = _hasAdjacentWater2D(map, x, y);
        const isDryBiome = (biome === 'wasteland' || biome === 'city' || biome === 'mountain' || biome === 'desert');
        const isDeadTree = !nearWater && !isOasis && isDryBiome && this.pseudoRand(x * 7 + 3, y * 11 + 5) < 0.36;

        if (isDeadTree) {
            // Verdorrtes, totes Baumgerippe im Ödland (Kontrast zur lebendigen Umgebung)
            ctx.fillStyle = "rgba(0,0,0,0.34)";
            ctx.beginPath(); ctx.ellipse(px + ts * 0.56, py + ts - 3, ts * 0.34, ts * 0.13, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#574c41";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.5, py + ts - 4);
            ctx.lineTo(px + ts * 0.48, py + ts * 0.38);
            ctx.lineTo(px + ts * 0.34, py + ts * 0.20);
            ctx.moveTo(px + ts * 0.48, py + ts * 0.46);
            ctx.lineTo(px + ts * 0.68, py + ts * 0.28);
            ctx.moveTo(px + ts * 0.49, py + ts * 0.60);
            ctx.lineTo(px + ts * 0.30, py + ts * 0.48);
            ctx.stroke();
            ctx.strokeStyle = "#3b322a";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(px + ts * 0.68, py + ts * 0.28);
            ctx.lineTo(px + ts * 0.74, py + ts * 0.18);
            ctx.stroke();
            return;
        }

        if (biome === 'desert') {
            // Wüsten-Kaktus / Dornengestrüpp mit 2.5D-Schlagschatten
            ctx.fillStyle = "rgba(0,0,0,0.38)";
            ctx.beginPath(); ctx.ellipse(px + ts * 0.55, py + ts - 3, ts / 3.2, ts / 7, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = rand > 0.5 ? "#3f6b2e" : "#4d7c36";
            ctx.fillRect(px + ts * 0.44, py + ts * 0.22, ts * 0.14, ts * 0.68);
            ctx.fillRect(px + ts * 0.24, py + ts * 0.40, ts * 0.2, ts * 0.11);
            ctx.fillRect(px + ts * 0.24, py + ts * 0.28, ts * 0.10, ts * 0.18);
            ctx.fillRect(px + ts * 0.58, py + ts * 0.48, ts * 0.18, ts * 0.10);
            ctx.fillRect(px + ts * 0.66, py + ts * 0.34, ts * 0.10, ts * 0.20);
            ctx.fillStyle = "#6ca34f";
            ctx.fillRect(px + ts * 0.46, py + ts * 0.24, ts * 0.05, ts * 0.62);
            return;
        }

        ctx.fillStyle = "rgba(0,0,0,0.44)"; ctx.beginPath(); ctx.ellipse(px + ts * 0.55, py + ts - 3, ts / 2.6, ts / 5.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = biome === 'swamp' ? "#2f2a22" : "#4e342e"; ctx.fillRect(px + ts / 2 - 2.5, py + ts * 0.48, 5, ts * 0.5);
        ctx.fillStyle = "#3e2723"; ctx.fillRect(px + ts / 2 - 1, py + ts * 0.52, 2, ts * 0.44);

        let outer = rand > 0.5 ? "#3a492a" : "#48442c";
        let mid = rand > 0.5 ? "#54633a" : "#5e5738";
        let hi = "#778552";
        if (biome === 'forest' || isOasis) {
            outer = rand > 0.5 ? "#1b5e20" : "#2e7d32";
            mid = rand > 0.5 ? "#388e3c" : "#43a047";
            hi = "#66bb6a";
        } else if (biome === 'jungle') {
            outer = rand > 0.5 ? "#064e3b" : "#065f46";
            mid = rand > 0.5 ? "#059669" : "#10b981";
            hi = "#34d399";
        } else if (biome === 'swamp') {
            outer = rand > 0.5 ? "#2d4026" : "#3a4f2c";
            mid = rand > 0.5 ? "#4a6335" : "#55723d";
            hi = "#78924d";
        } else if (biome === 'mountain' || biome === 'city') {
            outer = rand > 0.5 ? "#3b4238" : "#46493d";
            mid = rand > 0.5 ? "#525849" : "#5b5e4d";
            hi = "#717762";
        }
        ctx.fillStyle = outer;
        ctx.beginPath(); ctx.arc(px + ts / 2 + sway, py + ts * 0.46, ts / 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = mid;
        ctx.beginPath(); ctx.arc(px + ts * 0.42 + sway * 1.2, py + ts * 0.38, ts / 3.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px + ts * 0.62 + sway * 1.1, py + ts * 0.40, ts / 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hi;
        ctx.beginPath(); ctx.arc(px + ts / 2 + sway * 1.5, py + ts * 0.26, ts / 4.1, 0, Math.PI * 2); ctx.fill();
    },

    drawWater: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        ctx.fillStyle = "rgba(15, 78, 168, 0.52)"; ctx.fillRect(px + 3, py + 4, ts - 6, ts - 7);
        ctx.strokeStyle = "rgba(120, 225, 255, 0.50)"; ctx.lineWidth = 1.2;
        const offset = 3 + ((time / 120 + x * 9 + y * 5) % (ts - 6));
        ctx.beginPath(); ctx.moveTo(px + 3, py + offset);
        if (typeof ctx.quadraticCurveTo === 'function') ctx.quadraticCurveTo(px + ts * 0.5, py + offset + 2.2, px + ts - 3, py + offset);
        else ctx.lineTo(px + ts - 3, py + offset);
        ctx.stroke();
        const offset2 = 3 + ((offset + ts * 0.45) % (ts - 6));
        ctx.strokeStyle = "rgba(180, 240, 255, 0.25)";
        ctx.beginPath(); ctx.moveTo(px + 5, py + offset2); ctx.lineTo(px + ts - 5, py + offset2); ctx.stroke();
    },

    drawGrass: function(ctx, x, y, time, biomeOverride = null) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        if(rand < 0.6) return;
        const sway = Math.sin(time / 500 + x * y) * 3;
        const biome = biomeOverride || this.state?.currentBiome || 'wasteland';
        if (biome === 'desert') ctx.strokeStyle = (rand > 0.8) ? "#c2a35d" : "#9c7e42";
        else if (biome === 'jungle') ctx.strokeStyle = (rand > 0.8) ? "#34d399" : "#10b981";
        else if (biome === 'swamp') ctx.strokeStyle = (rand > 0.8) ? "#84a955" : "#5e7a3b";
        else if (biome === 'mountain' || biome === 'city') ctx.strokeStyle = (rand > 0.8) ? "#889182" : "#676f61";
        else ctx.strokeStyle = (rand > 0.8) ? "#7cb342" : "#558b2f";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px+10, py+ts); ctx.lineTo(px+10+sway, py+ts-8); ctx.stroke();
    },

    drawCity: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const t = time || 0;

        ctx.save();
        ctx.translate(px, py);

        // Verdichteter Stadtplatz & Wellblech-Schutzring
        ctx.fillStyle = "rgba(18, 16, 14, 0.92)";
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(0, ts * 0.08, ts * 2.65, ts * 2.05, 0, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillRect(-ts * 2.5, -ts * 1.9, ts * 5.0, ts * 3.8);
        }
        ctx.strokeStyle = "#78716c"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, ts * 0.05, ts * 2.25, Math.PI * 0.65, Math.PI * 2.35);
        ctx.stroke();

        // Links: genieteter Wasserturm auf Stahlstelzen
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-ts * 1.75, ts * 0.55); ctx.lineTo(-ts * 1.5, -ts * 0.65);
        ctx.moveTo(-ts * 1.15, ts * 0.55); ctx.lineTo(-ts * 1.4, -ts * 0.65);
        ctx.moveTo(-ts * 1.65, 0); ctx.lineTo(-ts * 1.25, 0);
        ctx.stroke();
        ctx.fillStyle = "#334155"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
        _roundRectPath(ctx, -ts * 1.85, -ts * 1.55, ts * 0.85, ts * 0.95, 3);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#0ea5e9"; ctx.fillRect(-ts * 1.80, -ts * 1.18, ts * 0.75, ts * 0.14);

        // Rechts oben: Moiras Laden mit gestreifter Markise & warmem Schaufenster
        ctx.fillStyle = "#5d4037"; ctx.fillRect(ts * 0.75, -ts * 1.05, ts * 1.45, ts * 1.15);
        ctx.fillStyle = "#3e2723"; ctx.fillRect(ts * 0.68, -ts * 1.15, ts * 1.60, ts * 0.25);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = (i % 2 === 0) ? "#b45309" : "#e2e8f0";
            ctx.fillRect(ts * (0.76 + i * 0.35), -ts * 0.90, ts * 0.35, ts * 0.20);
        }
        ctx.fillStyle = "#fde047"; ctx.fillRect(ts * 0.92, -ts * 0.45, ts * 0.42, ts * 0.32);
        ctx.fillStyle = "#0f172a"; ctx.fillRect(ts * 1.52, -ts * 0.50, ts * 0.38, ts * 0.60);

        // Rechts unten: Klinik-Schild (+) & leuchtendes Nuka-Fass
        ctx.fillStyle = "#1e293b"; ctx.fillRect(ts * 0.85, ts * 0.30, ts * 0.75, ts * 0.65);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(ts * 1.17, ts * 0.40, ts * 0.12, ts * 0.45);
        ctx.fillRect(ts * 1.00, ts * 0.56, ts * 0.46, ts * 0.12);
        const radGlow = 0.5 + Math.sin(t / 200) * 0.3;
        ctx.fillStyle = "#166534"; ctx.fillRect(ts * 1.72, ts * 0.48, ts * 0.36, ts * 0.52);
        ctx.fillStyle = `rgba(57, 255, 20, ${radGlow})`;
        ctx.beginPath(); ctx.arc(ts * 1.90, ts * 0.48, ts * 0.28, 0, Math.PI * 2); ctx.fill();

        // Zentrum: Eingangstor & Feuertonne
        ctx.fillStyle = "#44403c";
        ctx.fillRect(-ts * 0.72, -ts * 0.95, ts * 0.28, ts * 1.35);
        ctx.fillRect(ts * 0.44, -ts * 0.95, ts * 0.28, ts * 1.35);
        ctx.fillStyle = "#292524"; ctx.fillRect(-ts * 0.88, -ts * 0.95, ts * 1.76, ts * 0.38);

        // Tor-Laternen + Feuerfass
        const lamp = 0.7 + Math.sin(t / 170) * 0.25;
        ctx.fillStyle = `rgba(251, 191, 36, ${lamp})`;
        ctx.beginPath(); ctx.arc(-ts * 0.58, -ts * 0.40, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ts * 0.58, -ts * 0.40, 2.8, 0, Math.PI * 2); ctx.fill();

        const fireCol = ["#ef4444", "#f97316", "#facc15"][Math.floor((t / 110) % 3)];
        ctx.fillStyle = "#27272a"; ctx.fillRect(-ts * 0.16, ts * 0.55, ts * 0.32, ts * 0.36);
        ctx.fillStyle = fireCol;
        ctx.beginPath(); ctx.arc(0, ts * 0.50 + Math.sin(t / 70) * 1.2, 3.8, 0, Math.PI * 2); ctx.fill();

        _drawPoiPlaque(ctx, "RUSTY SPRINGS", 0, -ts * 1.75, "#fb923c", "rgba(18, 9, 4, 0.9)");
        ctx.restore();
    },

    drawOasis: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const t = time || 0;

        ctx.save();
        ctx.translate(px, py);

        // Schimmerndes Oasenbecken mit konzentrischen Wasserwellen
        const ripple = Math.sin(t / 360) * 1.6;
        ctx.fillStyle = "rgba(6, 95, 118, 0.55)";
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(0, ts * 0.28, ts * 2.55 + ripple, ts * 1.78 + ripple * 0.6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "rgba(103, 232, 249, 0.45)"; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.ellipse(0, ts * 0.32, ts * 2.1 - ripple * 0.5, ts * 1.35, 0, 0, Math.PI * 2); ctx.stroke();
        } else {
            ctx.fillRect(-ts * 2.4, -ts * 1.2, ts * 4.8, ts * 2.9);
        }

        // Holzsteg am Ufer
        ctx.fillStyle = "#78350f";
        ctx.fillRect(-ts * 0.32, ts * 0.72, ts * 0.64, ts * 0.95);
        ctx.fillStyle = "#92400e";
        ctx.fillRect(-ts * 0.36, ts * 0.92, ts * 0.72, 2);
        ctx.fillRect(-ts * 0.36, ts * 1.26, ts * 0.72, 2);

        // Hydroponik-Gewächshauskuppel mit warmem Wachstumslicht
        ctx.fillStyle = "rgba(16, 185, 129, 0.34)";
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -ts * 0.15, ts * 1.48, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

        const growPulse = 0.28 + Math.sin(t / 400) * 0.10;
        ctx.fillStyle = `rgba(163, 230, 53, ${growPulse})`;
        ctx.beginPath(); ctx.arc(0, -ts * 0.15, ts * 0.95, Math.PI, 0); ctx.fill();

        // Kuppel-Gitterrippen & Schleuse
        ctx.strokeStyle = "rgba(165, 243, 252, 0.62)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        if (typeof ctx.ellipse === 'function') {
            ctx.ellipse(0, -ts * 0.15, ts * 0.68, ts * 1.48, 0, Math.PI, 0);
        }
        ctx.moveTo(-ts * 1.48, -ts * 0.15); ctx.lineTo(ts * 1.48, -ts * 0.15);
        ctx.stroke();
        ctx.fillStyle = "#083344"; ctx.fillRect(-ts * 0.30, -ts * 0.55, ts * 0.60, ts * 0.42);

        // Detaillierte Palmen links & rechts mit schwingenden Wedeln
        const palmSway = Math.sin(t / 700) * 2;
        for (const [bx, by, dir] of [[-ts * 1.75, ts * 0.75, -1], [ts * 1.75, ts * 0.68, 1]]) {
            ctx.strokeStyle = "#78350f"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + dir * 4, by - ts * 0.45, bx + dir * 6 + palmSway, by - ts * 0.95); ctx.stroke();
            const topX = bx + dir * 6 + palmSway;
            const topY = by - ts * 0.95;
            ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2.2;
            for (let a = 0; a < 5; a++) {
                const ang = -Math.PI * 0.9 + (a * Math.PI * 0.45);
                ctx.beginPath();
                ctx.moveTo(topX, topY);
                ctx.quadraticCurveTo(topX + Math.cos(ang) * ts * 0.35, topY + Math.sin(ang) * ts * 0.25 - 3, topX + Math.cos(ang) * ts * 0.62, topY + Math.sin(ang) * ts * 0.55 + 3);
                ctx.stroke();
            }
        }

        _drawPoiPlaque(ctx, "OASE NEU-ARROYO", 0, -ts * 1.92, "#22d3ee", "rgba(4, 24, 34, 0.9)");
        ctx.restore();
    },

    drawCitadel: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const t = time || 0;

        ctx.save();
        ctx.translate(px, py);

        // Gepanzerte Beton- & Stahlplattform mit abgeschrägter Bastion
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(-ts * 2.25, -ts * 1.45, ts * 4.5, ts * 3.15);
        ctx.fillStyle = "#1f2937";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.fillRect(-ts * 2.15, -ts * 1.6, ts * 4.3, ts * 3.0);
        ctx.strokeRect(-ts * 2.15, -ts * 1.6, ts * 4.3, ts * 3.0);

        // Warnstreifen am Südtor
        for (let i = -2; i < 2; i++) {
            ctx.fillStyle = (i % 2 === 0) ? "#eab308" : "#111827";
            ctx.fillRect(i * ts * 0.35, ts * 1.15, ts * 0.35, ts * 0.22);
        }

        // Vier Eck-Geschütztürme mit Nieten
        ctx.fillStyle = "#374151"; ctx.strokeStyle = "#9ca3af"; ctx.lineWidth = 1;
        for (const [tx, ty] of [[-ts * 2.35, -ts * 1.8], [ts * 1.45, -ts * 1.8], [-ts * 2.35, ts * 0.7], [ts * 1.45, ts * 0.7]]) {
            ctx.fillRect(tx, ty, ts * 0.9, ts * 0.9);
            ctx.strokeRect(tx, ty, ts * 0.9, ts * 0.9);
        }

        // Inneres Bollwerk, Panzertor & Zitadellen-Zahnrad-Emblem
        ctx.fillStyle = "#4b5563"; ctx.fillRect(-ts * 1.15, -ts * 1.05, ts * 2.3, ts * 1.85);
        ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 1.5; ctx.strokeRect(-ts * 1.15, -ts * 1.05, ts * 2.3, ts * 1.85);
        ctx.fillStyle = "#0f172a"; ctx.fillRect(-ts * 0.48, ts * 0.08, ts * 0.96, ts * 0.72);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0, -ts * 0.35, ts * 0.34, 0, Math.PI * 2); ctx.stroke();

        // Rotierender Taktik-Radarstrahl
        const sweep = (t / 700) % (Math.PI * 2);
        ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
        ctx.beginPath(); ctx.moveTo(0, -ts * 0.35); ctx.arc(0, -ts * 0.35, ts * 0.85, sweep, sweep + 0.8); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, -ts * 0.35, ts * 0.55, sweep, sweep + 1.0); ctx.stroke();

        // Pulsierende Eck-Baken
        const beacon = Math.sin(t / 180) * 0.35 + 0.65;
        ctx.fillStyle = `rgba(250, 204, 21, ${beacon})`;
        for (const [bx, by] of [[-ts * 1.90, -ts * 1.35], [ts * 1.90, -ts * 1.35], [-ts * 1.90, ts * 1.15], [ts * 1.90, ts * 1.15]]) {
            ctx.beginPath(); ctx.arc(bx, by, ts * 0.16, 0, Math.PI * 2); ctx.fill();
        }

        _drawPoiPlaque(ctx, "STAHL-ZITADELLE", 0, -ts * 2.08, "#facc15", "rgba(20, 16, 4, 0.92)");
        ctx.restore();
    },

    drawGhostTown: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const t = time || 0;

        ctx.save();
        ctx.translate(px, py);

        // Staubiger Kraterboden + geisterhafter Nebelschimmer
        ctx.fillStyle = "#332e29";
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(0, 0, ts * 2.8, ts * 2.15, 0, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillRect(-ts * 2.6, -ts * 2.0, ts * 5.2, ts * 4.0);
        }
        const mistAlpha = 0.16 + Math.sin(t / 600) * 0.08;
        ctx.fillStyle = `rgba(168, 85, 247, ${mistAlpha})`;
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(Math.sin(t / 1100) * 8, ts * 0.3, ts * 2.3, ts * 1.2, 0, 0, Math.PI * 2); ctx.fill();
        }

        // Klapprige Windmühle links
        ctx.save();
        ctx.translate(-ts * 1.8, -ts * 1.15);
        ctx.strokeStyle = "#3b2c23"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-9, 24); ctx.lineTo(0, -24); ctx.lineTo(9, 24); ctx.stroke();
        ctx.translate(0, -24);
        ctx.rotate(t / 1000);
        ctx.fillStyle = "#1c130e";
        ctx.fillRect(-2, -18, 4, 36);
        ctx.fillRect(-18, -2, 36, 4);
        ctx.restore();

        // Eingestürzte Holzhütte rechts & schiefe Grabkreuze
        ctx.save();
        ctx.translate(ts * 1.5, -ts * 0.8);
        ctx.fillStyle = "#2d1f18"; ctx.fillRect(-ts * 0.8, -ts * 0.8, ts * 1.6, ts * 1.2);
        ctx.fillStyle = "#150d09";
        ctx.beginPath(); ctx.moveTo(-ts, -ts * 0.8); ctx.lineTo(-ts * 0.2, -ts * 1.5); ctx.lineTo(ts * 0.8, -ts * 0.6); ctx.fill();
        ctx.fillStyle = "#000"; ctx.fillRect(-ts * 0.4, -ts * 0.2, ts * 0.4, ts * 0.6);
        ctx.restore();

        ctx.fillStyle = "#44342b";
        ctx.fillRect(ts * 1.2, ts * 0.8, 3, 12); ctx.fillRect(ts * 1.0, ts * 1.0, 7, 3);
        ctx.fillRect(ts * 1.8, ts * 1.2, 3, 10); ctx.fillRect(ts * 1.6, ts * 1.4, 7, 3);

        // Alter Saloon im Zentrum mit schrägem "HOPELESS"-Schild & Geisterlaterne
        ctx.fillStyle = "#2a1e18"; ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 1.2);
        ctx.fillStyle = "#1a120e";
        ctx.beginPath(); ctx.moveTo(-ts * 1.1, -ts * 0.8); ctx.lineTo(0, -ts * 1.4); ctx.lineTo(ts * 1.1, -ts * 0.8); ctx.fill();
        ctx.fillStyle = "#050505";
        ctx.fillRect(-ts * 0.6, -ts * 0.2, ts * 0.3, ts * 0.4);
        ctx.fillRect(ts * 0.3, -ts * 0.2, ts * 0.3, ts * 0.4);
        ctx.fillRect(-ts * 0.25, ts * 0.1, ts * 0.5, ts * 0.3);

        const lantern = 0.5 + Math.sin(t / 240) * 0.35;
        ctx.fillStyle = `rgba(192, 132, 252, ${lantern})`;
        ctx.beginPath(); ctx.arc(-ts * 0.95, ts * 0.2, 3.2, 0, Math.PI * 2); ctx.fill();

        ctx.save();
        ctx.translate(0, -ts * 0.6);
        ctx.rotate(0.15);
        ctx.fillStyle = "#111"; ctx.fillRect(-ts * 0.7, -ts * 0.2, ts * 1.4, ts * 0.4);
        ctx.fillStyle = "#a855f7";
        ctx.font = `bold ${ts * 0.23}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("HOPELESS", 0, 0);
        ctx.restore();

        // Rollender Tumbleweed
        const tX = ((t / 20) % (ts * 8)) - ts * 4;
        const bounce = Math.abs(Math.sin(t / 150)) * 9;
        ctx.save();
        ctx.translate(tX, ts * 0.85 - bounce);
        ctx.rotate(t / 80);
        ctx.strokeStyle = "#8b7355"; ctx.lineWidth = 1.5;
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath();
            for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.ellipse(0, 0, ts * 0.24, ts * 0.17, 0, 0, Math.PI * 2); }
            ctx.stroke();
        }
        ctx.restore();

        _drawPoiPlaque(ctx, "GEISTERSTADT", 0, -ts * 1.85, "#c084fc", "rgba(18, 6, 28, 0.9)");
        ctx.restore();
    },

    drawVault: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const t = time || 0;

        ctx.save();
        ctx.translate(px, py);

        // Beton-Bunkerrampe mit schwarz-gelben Warnmarkierungen
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.fillRect(-ts * 1.45, -ts * 1.15, ts * 2.9, ts * 2.3);
        ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6;
        ctx.strokeRect(-ts * 1.45, -ts * 1.15, ts * 2.9, ts * 2.3);
        // Seiten-Flutlichter
        ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
        ctx.fillRect(-ts * 1.38, -ts * 0.25, ts * 0.20, ts * 0.50);
        ctx.fillRect(ts * 1.18, -ts * 0.25, ts * 0.20, ts * 0.50);

        // Schwarzer Schleusenschacht & Warnring
        ctx.fillStyle = "#090d16";
        ctx.beginPath(); ctx.arc(0, 0, ts * 0.98, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 3;
        for (let i = 0; i < 12; i++) {
            ctx.strokeStyle = (i % 2 === 0) ? "#eab308" : "#111827";
            ctx.beginPath(); ctx.arc(0, 0, ts * 0.88, (i * Math.PI) / 6, ((i + 1) * Math.PI) / 6); ctx.stroke();
        }

        // Rotierende Vault-Tec Zahnradtür (Blau + Gold)
        ctx.save();
        const rot = Math.sin(t / 2000) * 0.45;
        ctx.rotate(rot);
        ctx.fillStyle = "#1d4ed8";
        for (let i = 0; i < 8; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI) / 4);
            ctx.fillRect(-ts * 0.14, -ts * 0.84, ts * 0.28, ts * 0.22);
            ctx.restore();
        }
        ctx.beginPath(); ctx.arc(0, 0, ts * 0.70, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath(); ctx.arc(0, 0, ts * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        const pulse = (Math.sin(t / 300) + 1) / 2;
        ctx.shadowBlur = 8 + pulse * 12; ctx.shadowColor = "#eab308";
        ctx.fillStyle = "#facc15";
        ctx.font = `bold ${ts * 0.36}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("101", 0, 0.5);
        ctx.shadowBlur = 0;

        _drawPoiPlaque(ctx, "VAULT 101", 0, -ts * 1.48, "#facc15", "rgba(10, 22, 54, 0.92)");
        ctx.restore();
    },

    drawMarket: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        const unlocked = _isPoiDoorUnlocked(this, 'market');
        ctx.save(); ctx.translate(px, py);

        // Asphalt-Vorplatz mit verblichenen Parkplatzlinien & rostigem Einkaufswagen
        ctx.fillStyle = "#181d1a"; ctx.fillRect(-ts * 1.45, -ts * 1.15, ts * 2.9, ts * 2.3);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.28)"; ctx.lineWidth = 1;
        ctx.beginPath();
        for (const lx of [-ts * 1.05, -ts * 0.55, ts * 0.55, ts * 1.05]) {
            ctx.moveTo(lx, ts * 0.65); ctx.lineTo(lx, ts * 1.05);
        }
        ctx.stroke();

        // Verrostetes Autowrack am Rand
        ctx.fillStyle = "#7c2d12"; ctx.fillRect(-ts * 1.32, ts * 0.35, ts * 0.42, ts * 0.24);
        ctx.fillStyle = "#451a03"; ctx.fillRect(-ts * 1.24, ts * 0.28, ts * 0.24, ts * 0.10);

        // Hauptgebäude mit gestreifter Markise & drehenden Dachlüftern
        ctx.fillStyle = "#334155"; ctx.fillRect(-ts * 1.05, -ts * 0.85, ts * 2.1, ts * 1.45);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(-ts * 1.05, -ts * 0.85, ts * 2.1, ts * 0.22);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = (i % 2 === 0) ? "#0f766e" : "#991b1b";
            ctx.fillRect(-ts * 1.02 + i * ts * 0.34, -ts * 0.30, ts * 0.34, ts * 0.16);
        }

        // Dachlüfter mit rotierenden Blättern
        for (const fx of [-ts * 0.68, ts * 0.68]) {
            ctx.fillStyle = "#475569"; ctx.fillRect(fx - ts * 0.16, -ts * 0.60, ts * 0.32, ts * 0.24);
            ctx.save(); ctx.translate(fx, -ts * 0.48); ctx.rotate(t / 180);
            ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.moveTo(0, -3); ctx.lineTo(0, 3); ctx.stroke();
            ctx.restore();
        }

        // Schaufenster & Rolltor (Statusanzeige offen/gesichert)
        ctx.fillStyle = "#090d0b";
        ctx.fillRect(-ts * 0.85, -ts * 0.08, ts * 0.45, ts * 0.56);
        ctx.fillRect(ts * 0.40, -ts * 0.08, ts * 0.45, ts * 0.56);
        ctx.fillStyle = unlocked ? "#020617" : "#475569";
        ctx.fillRect(-ts * 0.30, -ts * 0.10, ts * 0.60, ts * 0.68);
        if (!unlocked) {
            ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
            for (let ry = 0; ry < 4; ry++) {
                ctx.beginPath(); ctx.moveTo(-ts * 0.28, ry * 4); ctx.lineTo(ts * 0.28, ry * 4); ctx.stroke();
            }
        }
        ctx.fillStyle = unlocked ? "#39ff14" : "#38bdf8";
        ctx.beginPath(); ctx.arc(ts * 0.38, -ts * 0.06, 2.3, 0, Math.PI * 2); ctx.fill();

        const flicker = Math.sin(t / 120) > -0.3 ? "#38bdf8" : "#075985";
        _drawPoiPlaque(ctx, "SUPER DUPER", 0, -ts * 1.15, flicker, "rgba(4, 18, 28, 0.90)", 8);
        ctx.restore();
    },

    drawCave: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        ctx.save(); ctx.translate(px, py);

        // Schroffe Fels-Schichten & Schattenbasis
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(0, ts * 0.48, ts * 1.35, ts * 0.42, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#3f3f46";
        ctx.beginPath(); ctx.arc(0, ts * 0.36, ts * 1.12, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#52525b";
        ctx.beginPath(); ctx.arc(-ts * 0.25, ts * 0.36, ts * 0.85, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#27272a";
        ctx.beginPath(); ctx.arc(ts * 0.22, ts * 0.36, ts * 0.78, Math.PI, 0); ctx.fill();

        // Tiefe Höhlenöffnung + hängende Stalaktiten
        ctx.fillStyle = "#050507";
        ctx.beginPath(); ctx.arc(0, ts * 0.40, ts * 0.50, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#3f3f46";
        ctx.beginPath();
        ctx.moveTo(-ts * 0.26, ts * 0.02); ctx.lineTo(-ts * 0.16, ts * 0.22); ctx.lineTo(-ts * 0.06, ts * 0.0);
        ctx.moveTo(ts * 0.08, ts * 0.0); ctx.lineTo(ts * 0.18, ts * 0.20); ctx.lineTo(ts * 0.28, ts * 0.04);
        ctx.fill();

        // Verrostete Loren-Schiene & Warnpfosten
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-ts * 0.18, ts * 0.40); ctx.lineTo(-ts * 0.32, ts * 0.92);
        ctx.moveTo(ts * 0.18, ts * 0.40); ctx.lineTo(ts * 0.32, ts * 0.92);
        ctx.stroke();

        // Pulsierende strahlende Kristallcluster (Cyan & Violett)
        const glow = 0.55 + Math.sin(t / 300) * 0.4;
        ctx.fillStyle = `rgba(34, 211, 238, ${glow})`;
        ctx.beginPath(); ctx.moveTo(-ts * 0.75, ts * 0.32); ctx.lineTo(-ts * 0.62, -ts * 0.08); ctx.lineTo(-ts * 0.48, ts * 0.32); ctx.fill();
        ctx.fillStyle = `rgba(168, 85, 247, ${glow})`;
        ctx.beginPath(); ctx.moveTo(ts * 0.52, ts * 0.34); ctx.lineTo(ts * 0.68, -ts * 0.04); ctx.lineTo(ts * 0.80, ts * 0.34); ctx.fill();
        ctx.fillStyle = `rgba(57, 255, 20, ${(glow * 0.65).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(0, ts * 0.26, 3.2, 0, Math.PI * 2); ctx.fill();

        _drawPoiPlaque(ctx, "HÖHLE", 0, -ts * 0.98, "#a855f7", "rgba(18, 6, 28, 0.90)", 8);
        ctx.restore();
    },

    drawMilitary: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        const unlocked = _isPoiDoorUnlocked(this, 'military');
        ctx.save(); ctx.translate(px, py);

        // Verstärkte Betonbasis & Sandsack-Wall
        ctx.fillStyle = "#1c1f1a"; ctx.fillRect(-ts * 1.38, -ts * 1.05, ts * 2.76, ts * 2.15);
        ctx.fillStyle = "#78716c";
        for (let i = -3; i <= 3; i++) {
            ctx.fillRect(i * ts * 0.36 - 4, ts * 0.82, 9, 4);
        }

        // Olivgrüner Panzerbunker & Dachkante
        ctx.fillStyle = "#3f4d28"; ctx.fillRect(-ts * 1.05, -ts * 0.85, ts * 2.1, ts * 1.55);
        ctx.fillStyle = "#262b1b"; ctx.fillRect(-ts * 1.05, -ts * 0.85, ts * 2.1, ts * 0.28);
        ctx.strokeStyle = "#65a30d"; ctx.lineWidth = 1.2; ctx.strokeRect(-ts * 1.05, -ts * 0.85, ts * 2.1, ts * 1.55);

        // Militär-Stern-Emblem & Schießscharten
        ctx.fillStyle = "#eab308";
        ctx.beginPath(); ctx.arc(-ts * 0.65, -ts * 0.32, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#090d0a";
        ctx.fillRect(ts * 0.45, -ts * 0.36, ts * 0.42, ts * 0.12);

        // Gepanzerte Schleusentür (offen vs. verriegelt)
        ctx.fillStyle = unlocked ? "#020617" : "#374151";
        ctx.fillRect(-ts * 0.34, -ts * 0.08, ts * 0.68, ts * 0.78);
        if (!unlocked) {
            ctx.fillStyle = "#6b7280";
            ctx.fillRect(-ts * 0.28, 0, ts * 0.24, ts * 0.66);
            ctx.fillRect(ts * 0.04, 0, ts * 0.24, ts * 0.66);
        }
        ctx.fillStyle = unlocked ? "#39ff14" : "#ef4444";
        ctx.beginPath(); ctx.arc(ts * 0.44, -ts * 0.04, 2.5, 0, Math.PI * 2); ctx.fill();

        // Rotierender Militär-Radar auf dem Dach
        ctx.save();
        ctx.translate(0, -ts * 0.96);
        ctx.rotate(t / 240);
        ctx.fillStyle = "rgba(239, 68, 68, 0.55)";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, ts * 0.92, 0, Math.PI / 4); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, ts * 0.92, Math.PI, Math.PI + Math.PI / 4); ctx.fill();
        ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        _drawPoiPlaque(ctx, "BUNKER", 0, -ts * 1.32, "#f87171", "rgba(28, 8, 8, 0.90)", 8);
        ctx.restore();
    },

    drawRaider: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        const unlocked = _isPoiDoorUnlocked(this, 'raider');
        ctx.save(); ctx.translate(px, py);

        // Schrottplatz-Boden & Stacheldraht-Pfähle
        ctx.fillStyle = "#261a14"; ctx.fillRect(-ts * 1.35, -ts * 0.95, ts * 2.7, ts * 1.9);
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-ts * 1.0, ts * 0.55); ctx.lineTo(-ts * 1.38, -ts * 0.25);
        ctx.moveTo(-ts * 1.35, ts * 0.40); ctx.lineTo(-ts * 0.92, -ts * 0.15);
        ctx.moveTo(ts * 1.0, ts * 0.55); ctx.lineTo(ts * 1.38, -ts * 0.25);
        ctx.moveTo(ts * 1.35, ts * 0.40); ctx.lineTo(ts * 0.92, -ts * 0.15);
        ctx.stroke();

        // Geflicktes Kriegszelt / Wellblechfestung
        ctx.fillStyle = "#451a03"; ctx.fillRect(-ts * 0.88, -ts * 0.65, ts * 1.76, ts * 1.05);
        ctx.fillStyle = "#7c2d12";
        ctx.beginPath(); ctx.moveTo(-ts * 0.96, -ts * 0.65); ctx.lineTo(-ts * 0.50, -ts * 1.05); ctx.lineTo(-ts * 0.10, -ts * 0.65); ctx.fill();
        ctx.fillStyle = "#991b1b"; ctx.fillRect(-ts * 0.35, -ts * 0.60, ts * 0.70, ts * 0.24);

        // Schädel-Totem & Fallen-Status-LED
        ctx.fillStyle = "#f5f5f4"; ctx.beginPath(); ctx.arc(0, -ts * 0.20, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#000"; ctx.fillRect(-2, -ts * 0.20 - 1, 1.5, 1.5); ctx.fillRect(0.5, -ts * 0.20 - 1, 1.5, 1.5);
        ctx.fillStyle = unlocked ? "#39ff14" : "#f97316";
        ctx.beginPath(); ctx.arc(-ts * 0.55, ts * 0.22, 2.3, 0, Math.PI * 2); ctx.fill();

        // Brennendes Ölfass mit animierter Flamme
        ctx.fillStyle = "#18181b"; ctx.fillRect(ts * 0.42, ts * 0.04, ts * 0.34, ts * 0.44);
        const fireColors = ["#ef4444", "#f97316", "#facc15"];
        ctx.fillStyle = fireColors[Math.floor((t / 100) % 3)];
        ctx.beginPath(); ctx.arc(ts * 0.59, -1 + Math.sin(t / 50) * 2.2, 4.5, 0, Math.PI * 2); ctx.fill();

        _drawPoiPlaque(ctx, "RAIDER", 0, -ts * 1.32, "#fb923c", "rgba(28, 12, 4, 0.90)", 8);
        ctx.restore();
    },

    drawTower: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        const unlocked = _isPoiDoorUnlocked(this, 'tower');
        ctx.save(); ctx.translate(px, py);

        // Beton-Relaisstation & Server-Schränke
        ctx.fillStyle = "#111827"; ctx.fillRect(-ts * 1.05, -ts * 0.25, ts * 2.1, ts * 1.0);
        ctx.strokeStyle = "#374151"; ctx.lineWidth = 1.2; ctx.strokeRect(-ts * 1.05, -ts * 0.25, ts * 2.1, ts * 1.0);
        ctx.fillStyle = "#1f2937"; ctx.fillRect(-ts * 0.78, -ts * 0.10, ts * 1.56, ts * 0.72);
        ctx.fillStyle = unlocked ? "#39ff14" : "#eab308";
        ctx.fillRect(-ts * 0.60, ts * 0.14, 3, 3);
        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(ts * 0.45, ts * 0.14, 3, 3);

        // Gittermast mit Kreuzstreben & Richtfunk-Schüsseln
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-ts * 0.42, ts * 0.25); ctx.lineTo(0, -ts * 1.10); ctx.lineTo(ts * 0.42, ts * 0.25);
        ctx.moveTo(-ts * 0.30, -ts * 0.15); ctx.lineTo(ts * 0.30, -ts * 0.15);
        ctx.moveTo(-ts * 0.20, -ts * 0.55); ctx.lineTo(ts * 0.20, -ts * 0.55);
        ctx.moveTo(-ts * 0.28, -ts * 0.15); ctx.lineTo(ts * 0.18, -ts * 0.55);
        ctx.moveTo(ts * 0.28, -ts * 0.15); ctx.lineTo(-ts * 0.18, -ts * 0.55);
        ctx.stroke();

        // Ausbreitende Funkwellen-Ringe
        const wave = ((t % 1600) / 1600);
        ctx.strokeStyle = `rgba(57, 255, 20, ${(0.75 * (1 - wave)).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, -ts * 1.10, 5 + wave * ts * 0.95, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();

        // Blinkendes Mast-Signal
        const blink = Math.sin(t / 240) > 0;
        ctx.fillStyle = blink ? "#39ff14" : "#065f46";
        ctx.shadowBlur = blink ? 12 : 0; ctx.shadowColor = "#39ff14";
        ctx.beginPath(); ctx.arc(0, -ts * 1.10, 4, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        _drawPoiPlaque(ctx, "FUNKTURM", 0, -ts * 1.52, "#39ff14", "rgba(2, 18, 8, 0.90)", 8);
        ctx.restore();
    },

    drawCaravan: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const t = time || 0;
        ctx.save(); ctx.translate(px, py);

        // Schatten & Vorratskiste neben dem Wagen
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        if (typeof ctx.ellipse === 'function') {
            ctx.beginPath(); ctx.ellipse(0, ts * 0.34, ts * 0.72, ts * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#92400e"; ctx.fillRect(-ts * 0.80, ts * 0.08, ts * 0.26, ts * 0.26);
        ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1; ctx.strokeRect(-ts * 0.80, ts * 0.08, ts * 0.26, ts * 0.26);

        // Wagenkasten & geripptes Planendach
        ctx.fillStyle = "#78350f"; ctx.fillRect(-ts * 0.50, -ts * 0.16, ts * 1.00, ts * 0.46);
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.arc(0, -ts * 0.16, ts * 0.46, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(-ts * 0.15, -ts * 0.16, ts * 0.43, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();

        // Speichenräder
        ctx.fillStyle = "#111"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.5;
        for (const wx of [-ts * 0.30, ts * 0.30]) {
            ctx.beginPath(); ctx.arc(wx, ts * 0.34, ts * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Schwingende Karawanen-Laterne
        const glow = 0.7 + 0.3 * Math.sin(t / 220);
        ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
        ctx.shadowBlur = 10; ctx.shadowColor = "#facc15";
        ctx.beginPath(); ctx.arc(ts * 0.54, -ts * 0.05, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        _drawPoiPlaque(ctx, "KARAWANE", 0, -ts * 0.82, "#fde047", "rgba(24, 16, 4, 0.90)", 8);
        ctx.restore();
    },

    checkLineOfSight: function(x0, y0, x1, y1) {
        const startRow = this.state && this.state.currentMap && this.state.currentMap[y0];
        const startTile = startRow ? startRow[x0] : '.';
        const inDungeon = (this.state && this.state.dungeonLevel > 0);
        const startElev = inDungeon ? 0 : (startTile === 'Y' ? 3 : (startTile === '^' ? 2 : (startTile === 'h' ? 1 : 0)));
        let dx = Math.abs(x1-x0); let dy = Math.abs(y1-y0);
        let sx = (x0<x1) ? 1 : -1; let sy = (y0<y1) ? 1 : -1;
        let err = dx-dy; let dist = 0;
        while(true) {
            if(x0===x1 && y0===y1) return true; 
            if(dist > 0) { 
                if(x0>=0 && x0<this.MAP_W && y0>=0 && y0<this.MAP_H) {
                    const t = this.state.currentMap[y0][x0];
                    if (inDungeon || startElev < 2) {
                        if(['#', '^', 'Y', 't'].includes(t)) return false;
                    } else {
                        if (t === '#' || (t === 'Y' && startElev < 3)) return false;
                    }
                }
            }
            let e2 = 2*err; if(e2>-dy) { err-=dy; x0+=sx; } if(e2<dx) { err+=dx; y0+=sy; } dist++;
        }
    },

    // RAD-Wolken zeichnen (world_air.js haelt die Daten). Bewusst hier und
    // nicht in world_air: die Datei bleibt frei von Canvas-Code, damit die
    // Regeln testbar sind.
    drawRadClouds: function(ctx, time) {
        if(typeof this.radWolkenImSektor !== 'function') return;
        const wolken = this.radWolkenImSektor();
        if(!wolken.length) return;

        for(const w of wolken) {
            const cx = (w.x + 0.5) * this.TILE;
            const cy = (w.y + 0.5) * this.TILE;
            const r = (w.radius + 0.5) * this.TILE;

            // Pulsieren: die Wolke atmet, damit sie von Gelaende zu
            // unterscheiden ist.
            const puls = 1 + Math.sin(time / 700 + w.x) * 0.06;
            const dichte = (w.dichte === undefined) ? 1 : w.dichte;

            const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * puls);
            grad.addColorStop(0, `rgba(120, 255, 80, ${0.30 * dichte})`);
            grad.addColorStop(0.55, `rgba(80, 200, 60, ${0.18 * dichte})`);
            grad.addColorStop(1, 'rgba(40, 120, 30, 0)');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, r * puls, 0, Math.PI * 2);
            ctx.fill();

            // Ein paar treibende Schwaeden, damit die Form nicht wie ein
            // starrer Kreis wirkt.
            for(let i = 0; i < 3; i++) {
                const phase = time / 1100 + i * 2.1 + w.x * 0.7;
                const dx = Math.cos(phase) * r * 0.45;
                const dy = Math.sin(phase * 1.3) * r * 0.35;
                ctx.fillStyle = `rgba(150, 255, 110, ${0.10 * dichte})`;
                ctx.beginPath();
                ctx.arc(cx + dx, cy + dy, r * 0.45, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    },

    drawAmbientLife: function(ctx, time) {
        if (!this.state || !this.state.player || (this.state.dungeonLevel || 0) > 0) return;
        const ts = this.TILE;
        const pxInt = Math.floor(Number(this.state.player.x) || 0);
        const pyInt = Math.floor(Number(this.state.player.y) || 0);
        const bCtx = _getSectorBiomeCtx(this);
        const biome = bCtx ? _getDominantBiomeCached(this, pxInt, pyInt, bCtx) : (this.state.currentBiome || 'wasteland');
        const px = this.state.player.x * ts;
        const py = this.state.player.y * ts;
        const isGreen = biome === 'forest' || biome === 'jungle' || biome === 'swamp' || (this.state.zone && this.state.zone.includes('Arroyo'));
        const isCitadel = this.state.zone && this.state.zone.includes('Zitadelle');
        const isGhost = this.state.zone && this.state.zone.includes('Geisterstadt');
        const col = isGhost ? 'rgba(192, 132, 252,' : (isGreen ? 'rgba(57, 255, 20,' : (isCitadel ? 'rgba(250, 204, 21,' : 'rgba(214, 211, 209,'));

        for (let i = 0; i < (isGhost ? 14 : 10); i++) {
            const ang = (time / (2200 + i * 240)) + i * 1.37;
            const rad = ts * (2.5 + (i % 4) * 1.8);
            const fx = px + Math.cos(ang) * rad + Math.sin(time / 900 + i) * 10;
            const fy = py + Math.sin(ang * 0.85) * rad + Math.cos(time / 1100 + i) * 8;
            const alpha = isGreen || isCitadel || isGhost
                ? (0.28 + Math.abs(Math.sin(time / 450 + i)) * 0.48)
                : 0.16;
            ctx.fillStyle = `${col} ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(fx, fy, (isGreen || isGhost) ? 2.1 : 1.3, 0, Math.PI * 2);
            ctx.fill();
        }

        if (isGhost) {
            const patrols = [
                { cx: 16, cy: 25, dx: 5, dy: 0, speed: 1600 },
                { cx: 34, cy: 25, dx: 5, dy: 0, speed: 1900 },
                { cx: 25, cy: 15, dx: 0, dy: 4, speed: 1750 },
                { cx: 25, cy: 34, dx: 0, dy: 5, speed: 2100 }
            ];
            ctx.save();
            patrols.forEach((pt, idx) => {
                const wave = Math.sin((time || 0) / pt.speed + idx * 1.4);
                const mx = (pt.cx + wave * pt.dx) * ts + ts / 2;
                const my = (pt.cy + wave * pt.dy) * ts + ts / 2;
                const glow = 0.55 + Math.abs(Math.sin((time || 0) / 360 + idx)) * 0.35;
                ctx.fillStyle = `rgba(168, 85, 247, ${(glow * 0.35).toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(mx, my, 10, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#c084fc';
                ctx.strokeStyle = '#39ff14';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(mx, my, 5, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            ctx.restore();
        }
    },

    draw: function() { 
        if(!this.state || !this.state.currentMap) return;
        
        const time = Date.now();
        const visualPos = _syncPlayerVisual(this, time);

        if (typeof window !== 'undefined' && window.World3D && window.World3D.isActive()) {
            const wStatus3d = (typeof window.WorldWeather !== 'undefined') ? window.WorldWeather.getStatus(this.state, time) : null;
            const cycle3d = 10 * 60 * 1000;
            const phase3d = wStatus3d ? wStatus3d.phase : (((time + 60000) % cycle3d) / cycle3d);
            if (window.World3D.sync(this, visualPos, phase3d, wStatus3d)) return;
        }

        if(!this.ctx || !this.cacheCanvas) return; 
        const ctx = this.ctx; const cvs = ctx.canvas;
        if (cvs.clientWidth === 0) return;
        const viewW = cvs.clientWidth; const viewH = cvs.clientHeight;
        const dtMs = _lastRenderMs ? Math.min(80, Math.max(4, time - _lastRenderMs)) : 16.6667;
        _lastRenderMs = time;
        const dtScale = dtMs / 16.6667;

        const zoom = _getMapZoom();
        const effW = viewW / zoom;
        const effH = viewH / zoom;
        const pxInt = Math.floor(Number(this.state.player.x) || 0);
        const pyInt = Math.floor(Number(this.state.player.y) || 0);
        
        let targetCamX = (visualPos.x * this.TILE + this.TILE / 2) - (effW / 2); 
        let targetCamY = (visualPos.y * this.TILE + this.TILE / 2) - (effH / 2); 
        const mapPixelW = this.MAP_W * this.TILE;
        const mapPixelH = this.MAP_H * this.TILE;
        const clampedCamX = effW >= mapPixelW
            ? -(effW - mapPixelW) / 2
            : Math.max(0, Math.min(targetCamX, mapPixelW - effW));
        const clampedCamY = effH >= mapPixelH
            ? -(effH - mapPixelH) / 2
            : Math.max(0, Math.min(targetCamY, mapPixelH - effH));
        
        const lerp = _animationsEnabled() ? (1 - Math.pow(1 - 0.16, dtScale)) : 1;
        this.camera.x += (clampedCamX - this.camera.x) * lerp;
        this.camera.y += (clampedCamY - this.camera.y) * lerp;
        if (Math.abs(clampedCamX - this.camera.x) < 0.2) this.camera.x = clampedCamX;
        if (Math.abs(clampedCamY - this.camera.y) < 0.2) this.camera.y = clampedCamY;
        
        ctx.fillStyle = "#000"; ctx.fillRect(0, 0, viewW, viewH); 
        ctx.save();
        if (zoom !== 1) ctx.scale(zoom, zoom);
        ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y)); 
        
        const startX = Math.max(0, Math.floor(this.camera.x / this.TILE)); 
        const startY = Math.max(0, Math.floor(this.camera.y / this.TILE)); 
        const endX = Math.min(this.MAP_W, Math.floor((this.camera.x + effW) / this.TILE) + 2); 
        const endY = Math.min(this.MAP_H, Math.floor((this.camera.y + effH) / this.TILE) + 2); 

        // Single-Blit der vorgerenderten Hi-DPI-Karte für den sichtbaren Ausschnitt
        const cacheScale = (this.cacheCanvas.width && this.MAP_W && this.TILE)
            ? Math.max(1, this.cacheCanvas.width / (this.MAP_W * this.TILE))
            : 1;
        const spanW = (endX - startX) * this.TILE;
        const spanH = (endY - startY) * this.TILE;
        if (spanW > 0 && spanH > 0) {
            ctx.drawImage(
                this.cacheCanvas,
                startX * this.TILE * cacheScale,
                startY * this.TILE * cacheScale,
                spanW * cacheScale,
                spanH * cacheScale,
                startX * this.TILE,
                startY * this.TILE,
                spanW,
                spanH
            );
        }

        const wxEffects = (window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
            ? window.WorldWeather.getTacticalEffects(this.state)
            : { losRadiusMod: 0 };
        const elevInfo = (typeof window !== 'undefined' && window.TerrainSystem)
            ? window.TerrainSystem.getTacticalElevation(this.state, pxInt, pyInt)
            : { losBonus: 0, isHighGround: false };
        const losRadius = Math.max(5, Math.min(14, 10 + (wxEffects.losRadiusMod || 0) + (elevInfo.losBonus || 0)));
        const losSpan = losRadius * 2 + 1;
        const losMask = _getLosMask(this, pxInt, pyInt, losRadius);
        const exploredGrid = _getExploredGrid(this);
        const biomeCtx = _getSectorBiomeCtx(this);
        const mapW = this.MAP_W || 50;
        const visibleTiles = [];
        const fogTiles = [];
        const unexploredSpans = [];

        for (let y = startY; y < endY; y++) {
            const row = this.state.currentMap[y];
            if (!row) continue;
            const dy = y - pyInt;
            let unexpStart = -1;
            for (let x = startX; x < endX; x++) {
                if (y >= 0 && y < this.MAP_H && x >= 0 && x < this.MAP_W) {
                    const dx = x - pxInt;
                    const distSq = dx * dx + dy * dy;
                    const inLos = distSq <= losRadius * losRadius &&
                        losMask[(dy + losRadius) * losSpan + (dx + losRadius)] === 1;
                    const t = row[x];

                    if (!inLos) {
                        if (exploredGrid && exploredGrid[y * mapW + x] && exploredGrid[y * mapW + x] !== ' ') {
                            if (unexpStart !== -1) {
                                unexploredSpans.push(unexpStart, y, x - unexpStart);
                                unexpStart = -1;
                            }
                            fogTiles.push({ x, y, t });
                        } else if (unexpStart === -1) {
                            unexpStart = x;
                        }
                        continue;
                    }
                    if (unexpStart !== -1) {
                        unexploredSpans.push(unexpStart, y, x - unexpStart);
                        unexpStart = -1;
                    }

                    const dist = Math.sqrt(distSq);
                    const tileBiome = (t === '"' || t === 't')
                        ? (biomeCtx ? _getDominantBiomeCached(this, x, y, biomeCtx) : (this.state?.currentBiome || 'wasteland'))
                        : null;
                    visibleTiles.push({ x, y, dist, t, tileBiome });

                    if (t === '~') this.drawWater(ctx, x, y, time);
                    else if (t === '"') this.drawGrass(ctx, x, y, time, tileBiome);
                } else if (unexpStart !== -1) {
                    unexploredSpans.push(unexpStart, y, x - unexpStart);
                    unexpStart = -1;
                }
            }
            if (unexpStart !== -1) {
                unexploredSpans.push(unexpStart, y, endX - unexpStart);
            }
        }

        // Unbekannte Felder vollständig verbergen; erkundete Felder außerhalb der Sicht abdimmen
        if (unexploredSpans.length > 0) {
            ctx.fillStyle = '#000000';
            for (let i = 0; i < unexploredSpans.length; i += 3) {
                ctx.fillRect(
                    unexploredSpans[i] * this.TILE,
                    unexploredSpans[i + 1] * this.TILE,
                    unexploredSpans[i + 2] * this.TILE,
                    this.TILE
                );
            }
        }
        if (fogTiles.length > 0) {
            fogTiles.forEach(tile => {
                if (!_FOG_STATIC_TILES.has(tile.t)) return;
                if (tile.t === 'V') this.drawVault(ctx, tile.x, tile.y, time);
                else if (tile.t === 'C') this.drawCity(ctx, tile.x, tile.y, time);
                else if (tile.t === 'O') this.drawOasis(ctx, tile.x, tile.y, time);
                else if (tile.t === 'Z') this.drawCitadel(ctx, tile.x, tile.y, time);
                else if (tile.t === 'G') this.drawGhostTown(ctx, tile.x, tile.y, time);
                else if (tile.t === 'S') this.drawMarket(ctx, tile.x, tile.y, time);
                else if (tile.t === 'H') this.drawCave(ctx, tile.x, tile.y, time);
                else if (tile.t === 'A') this.drawMilitary(ctx, tile.x, tile.y, time);
                else if (tile.t === 'R') this.drawRaider(ctx, tile.x, tile.y, time);
                else if (tile.t === 'K') this.drawTower(ctx, tile.x, tile.y, time);
                else if (tile.t === 'N') this.drawCaravan(ctx, tile.x, tile.y, time);
                else if (['X', 'v', 'E', 'B'].includes(tile.t)) this.drawTile(ctx, tile.x, tile.y, tile.t);
            });
            ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
            for (const tile of fogTiles) {
                ctx.fillRect(tile.x * this.TILE, tile.y * this.TILE, this.TILE, this.TILE);
            }
        }

        // Click-/Tap-to-Move Zielpfad & Desktop-Hover-Markierung
        if (typeof window !== 'undefined' && Array.isArray(window.__pipMapPath) && window.__pipMapPath.length > 0) {
            const path = window.__pipMapPath;
            ctx.save();
            for (let i = 0; i < path.length; i++) {
                const step = path[i];
                const cx = step.x * this.TILE + this.TILE / 2;
                const cy = step.y * this.TILE + this.TILE / 2;
                if (i === path.length - 1) {
                    const p = 7 + Math.sin(time / 180) * 2;
                    ctx.strokeStyle = 'rgba(57, 255, 20, 0.9)';
                    ctx.lineWidth = 1.6;
                    ctx.beginPath(); ctx.arc(cx, cy, p, 0, Math.PI * 2); ctx.stroke();
                    ctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                    ctx.fill();
                } else {
                    ctx.fillStyle = 'rgba(57, 255, 20, 0.45)';
                    ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.restore();
        }
        if (typeof window !== 'undefined' && window.__pipMapHover) {
            const hv = window.__pipMapHover;
            if (hv.x >= startX && hv.x < endX && hv.y >= startY && hv.y < endY) {
                ctx.save();
                ctx.strokeStyle = hv.interactive ? 'rgba(250, 204, 21, 0.78)' : 'rgba(57, 255, 20, 0.36)';
                ctx.lineWidth = 1.3;
                ctx.strokeRect(hv.x * this.TILE + 1.5, hv.y * this.TILE + 1.5, this.TILE - 3, this.TILE - 3);
                ctx.restore();
            }
        }

        // Animierte Fluss-Glanzwellen & leiser Bodennebel in Senken
        if (_animationsEnabled()) {
            ctx.save();
            ctx.fillStyle = 'rgba(186, 230, 253, 0.24)';
            for (let i = 0; i < visibleTiles.length; i++) {
                const vt = visibleTiles[i];
                if (vt.t !== '~') continue;
                const phase = ((time / 700 + vt.x * 0.65 + vt.y * 0.35) % 1);
                const wx = vt.x * this.TILE + 4 + phase * (this.TILE - 14);
                const wy = vt.y * this.TILE + 7 + ((vt.x + vt.y) % 3) * 6;
                ctx.fillRect(wx, wy, 7, 1.5);
            }
            if (!(this.state.dungeonLevel > 0)) {
                ctx.fillStyle = 'rgba(203, 213, 225, 0.08)';
                for (let i = 0; i < visibleTiles.length; i++) {
                    const vt = visibleTiles[i];
                    if (vt.t === '~' || vt.t === ';' || (this.state.currentBiome === 'swamp' && ((vt.x + vt.y) & 3) === 0)) {
                        const drift = Math.sin(time / 1800 + vt.x * 0.7 + vt.y) * 5;
                        ctx.fillRect(vt.x * this.TILE + 2 + drift, vt.y * this.TILE + this.TILE * 0.55, this.TILE - 6, 3);
                    }
                }
            }
            ctx.restore();
        }

        // Wolken unter die Y-sortierte Vordergrund-Ebene legen
        this.drawRadClouds(ctx, time);

        // Dungeon-Bodenstrukturen & Vault-Netzwerk-Overlays
        if ((this.state.dungeonLevel || 0) > 0 && typeof window !== 'undefined' && window.VaultNetwork && typeof window.VaultNetwork.drawMapOverlay === 'function') {
            window.VaultNetwork.drawMapOverlay(ctx, this, { startX, endX, startY, endY, time });
        }
        // Dungeon-Bodenkabel & Mechanismen (Schalter, Abkürzungstore, Geschütztürme) in 2D
        if ((this.state.dungeonLevel || 0) > 0 && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const dMech = window.DungeonMechanisms.getLevelData(this.state);
            if (dMech) {
                const anyActive = Array.isArray(dMech.switches) && dMech.switches.some(s => s && s.activated);
                ctx.save();
                for (const cable of (dMech.cables || [])) {
                    const pts = cable.points || [];
                    if (pts.length < 2) continue;
                    ctx.strokeStyle = anyActive ? 'rgba(57, 255, 20, 0.72)' : (cable.kind === 'turret' ? 'rgba(239, 68, 68, 0.65)' : 'rgba(245, 158, 11, 0.7)');
                    ctx.lineWidth = 2.2;
                    ctx.setLineDash([4, 3]);
                    ctx.beginPath();
                    for (let p = 0; p < pts.length; p++) {
                        const pxC = pts[p].x * this.TILE + this.TILE / 2;
                        const pyC = pts[p].y * this.TILE + this.TILE / 2;
                        if (p === 0) ctx.moveTo(pxC, pyC);
                        else ctx.lineTo(pxC, pyC);
                    }
                    ctx.stroke();
                }
                ctx.setLineDash([]);
                for (const gate of (dMech.gates || [])) {
                    if (!gate || gate.x < startX || gate.x >= endX || gate.y < startY || gate.y >= endY) continue;
                    const gx = gate.x * this.TILE, gy = gate.y * this.TILE;
                    ctx.fillStyle = gate.opened ? 'rgba(57, 255, 20, 0.20)' : '#475569';
                    ctx.fillRect(gx + 2, gy + 2, this.TILE - 4, this.TILE - 4);
                    ctx.strokeStyle = gate.opened ? '#39ff14' : '#ef4444';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(gx + 2, gy + 2, this.TILE - 4, this.TILE - 4);
                }
                for (const sw of (dMech.switches || [])) {
                    if (!sw || sw.x < startX || sw.x >= endX || sw.y < startY || sw.y >= endY) continue;
                    const scx = sw.x * this.TILE + this.TILE / 2, scy = sw.y * this.TILE + this.TILE / 2;
                    ctx.fillStyle = '#1e293b';
                    ctx.fillRect(scx - 7, scy - 7, 14, 14);
                    ctx.fillStyle = sw.activated ? '#39ff14' : '#facc15';
                    ctx.fillRect(scx - 4, scy - 4, 8, 6);
                }
                for (const tur of (dMech.turrets || [])) {
                    if (!tur || tur.x < startX || tur.x >= endX || tur.y < startY || tur.y >= endY) continue;
                    const tcx = tur.x * this.TILE + this.TILE / 2, tcy = tur.y * this.TILE + this.TILE / 2;
                    ctx.fillStyle = '#334155';
                    ctx.beginPath(); ctx.arc(tcx, tcy, 7, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = tur.friendly ? '#22d3ee' : '#ef4444';
                    ctx.beginPath(); ctx.arc(tcx, tcy, 3.2, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }
        }

        // 2.5D-Oblique Y-Sortierung für Bäume, POIs, Gegenstände, Lager, Terrain-Ereignisse & Akteure
        const yDrawables = [];
        const litMonsters = [];
        const terrainEventLookup = new Map();
        if (typeof window !== 'undefined' && window.TerrainSystem && !(this.state.dungeonLevel > 0)) {
            const evList = window.TerrainSystem.getSectorEvents(this.state);
            for (let i = 0; i < evList.length; i++) {
                const ev = evList[i];
                if (ev) terrainEventLookup.set(`${ev.x},${ev.y}`, ev);
            }
        }
        const playerLiftPx = _getHillLiftPx(this, visualPos.x, visualPos.y);

        for (const tile of visibleTiles) {
            const t = tile.t;
            const tileLift = _getHillLiftPx(this, tile.x, tile.y);
            const evOnTile = terrainEventLookup.get(`${tile.x},${tile.y}`);
            if (evOnTile) {
                yDrawables.push({
                    sortY: tile.y + 0.44,
                    fn: () => _drawTerrainEventSprite(ctx, evOnTile, this.TILE, time, tileLift)
                });
            }
            if (t === 't') {
                const occludesPlayer = tile.y === pyInt + 1 && Math.abs(tile.x - pxInt) <= 1;
                const occludesMonster = Boolean(this.state.currentMap[tile.y - 1] && this.state.currentMap[tile.y - 1][tile.x] === 'M');
                yDrawables.push({
                    sortY: tile.y + 0.55,
                    fn: () => {
                        ctx.save();
                        if (tileLift) ctx.translate(0, tileLift);
                        if (occludesPlayer || occludesMonster) ctx.globalAlpha = 0.45;
                        this.drawTree(ctx, tile.x, tile.y, time, tile.tileBiome);
                        ctx.restore();
                    }
                });
            } else if (t === 'V') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawVault(ctx, tile.x, tile.y, time) });
            else if (t === 'C') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawCity(ctx, tile.x, tile.y, time) });
            else if (t === 'O') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawOasis(ctx, tile.x, tile.y, time) });
            else if (t === 'Z') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawCitadel(ctx, tile.x, tile.y, time) });
            else if (t === 'G') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawGhostTown(ctx, tile.x, tile.y, time) });
            else if (t === 'S') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawMarket(ctx, tile.x, tile.y, time) });
            else if (t === 'H') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawCave(ctx, tile.x, tile.y, time) });
            else if (t === 'A') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawMilitary(ctx, tile.x, tile.y, time) });
            else if (t === 'R') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawRaider(ctx, tile.x, tile.y, time) });
            else if (t === 'K') yDrawables.push({ sortY: tile.y + 0.35, fn: () => this.drawTower(ctx, tile.x, tile.y, time) });
            else if (t === 'N') yDrawables.push({ sortY: tile.y + 0.48, fn: () => this.drawCaravan(ctx, tile.x, tile.y, time) });
            else if (['X', '!', 'v', 'E', 'B'].includes(t)) yDrawables.push({
                sortY: tile.y + 0.30,
                fn: () => {
                    if (!tileLift) { this.drawTile(ctx, tile.x, tile.y, t); return; }
                    ctx.save(); ctx.translate(0, tileLift); this.drawTile(ctx, tile.x, tile.y, t); ctx.restore();
                }
            });
            else if (t === 'M') {
                litMonsters.push(tile);
                yDrawables.push({
                    sortY: tile.y + 0.50,
                    fn: () => {
                        if (!tileLift) { this.drawMonster(ctx, tile.x, tile.y, time); return; }
                        ctx.save(); ctx.translate(0, tileLift); this.drawMonster(ctx, tile.x, tile.y, time); ctx.restore();
                    }
                });
            }
            else if (t === 'W') yDrawables.push({
                sortY: tile.y + 0.50,
                fn: () => {
                    if (!tileLift) { this.drawWanderer(ctx, tile.x, tile.y, time); return; }
                    ctx.save(); ctx.translate(0, tileLift); this.drawWanderer(ctx, tile.x, tile.y, time); ctx.restore();
                }
            });
        }

        if (Array.isArray(this.state.townNpcs) && this.state.townNpcs.length > 0 && window.TownHub && window.TownHub.isActive(this.state)) {
            for (const npc of this.state.townNpcs) {
                if (!npc || npc.x < startX || npc.x >= endX || npc.y < startY || npc.y >= endY) continue;
                yDrawables.push({
                    sortY: npc.y + 0.49,
                    fn: () => {
                        this.drawWanderer(ctx, npc.x, npc.y, time);
                        if (npc.role === 'guard') {
                            ctx.fillStyle = '#38bdf8';
                            ctx.fillRect(npc.x * this.TILE + this.TILE / 2 - 2, npc.y * this.TILE + 2, 4, 4);
                        }
                    }
                });
            }
        }

        const campImSektor = this.state.camp && this.state.camp.sector &&
            this.state.camp.sector.x === this.state.sector.x &&
            this.state.camp.sector.y === this.state.sector.y;
        if (campImSektor) {
            const campLift = _getHillLiftPx(this, this.state.camp.x, this.state.camp.y);
            yDrawables.push({
                sortY: this.state.camp.y + 0.42,
                fn: () => {
                    if (!campLift) { drawCampTile(ctx, this.TILE, this.state.camp.x, this.state.camp.y, time); return; }
                    ctx.save(); ctx.translate(0, campLift); drawCampTile(ctx, this.TILE, this.state.camp.x, this.state.camp.y, time); ctx.restore();
                }
            });
        }

        yDrawables.push({
            sortY: visualPos.y + 0.50,
            fn: () => {
                const playerTile = this.state.currentMap[pyInt]?.[pxInt];
                const wading = playerTile === '~' && !(this.state.dungeonLevel > 0);
                if (wading) {
                    const ripple = 8 + Math.sin(time * 0.008) * 2.2;
                    ctx.save();
                    ctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.ellipse(visualPos.x * this.TILE + this.TILE / 2, visualPos.y * this.TILE + this.TILE * 0.76, ripple, ripple * 0.45, 0, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();
                }
                if (playerLiftPx) {
                    ctx.save();
                    if (playerLiftPx < 0) {
                        ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
                        ctx.beginPath();
                        ctx.ellipse(visualPos.x * this.TILE + this.TILE / 2, visualPos.y * this.TILE + this.TILE * 0.72, 9, 4, 0, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.translate(0, playerLiftPx);
                    this.drawPlayer(ctx, visualPos);
                    this.drawCompanionOnMap(ctx, time, visualPos);
                    ctx.restore();
                } else {
                    this.drawPlayer(ctx, visualPos);
                    this.drawCompanionOnMap(ctx, time, visualPos);
                }
                this.drawOtherPlayers(ctx, time);
            }
        });

        yDrawables.sort((a, b) => a.sortY - b.sortY);
        for (let i = 0; i < yDrawables.length; i++) yDrawables[i].fn();

        // Durchscheinen-Signalring, falls Spieler unmittelbar nördlich hinter einer Wand/Fels steht
        const southTile = this.state.currentMap[pyInt + 1]?.[pxInt];
        if (southTile && ['#', '^', 'Y'].includes(southTile)) {
            ctx.save();
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.48)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(visualPos.x * this.TILE + this.TILE / 2, visualPos.y * this.TILE + this.TILE / 2, 12.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        if (typeof this.drawAmbientLife === 'function') this.drawAmbientLife(ctx, time);
        this.updateParticles(dtScale);
        this.drawParticles(ctx);

        // Weicher radialer LOS-Übergang statt harter 30x30-Blöcke
        const losPx = visualPos.x * this.TILE + this.TILE / 2;
        const losPy = visualPos.y * this.TILE + this.TILE / 2;
        const innerR = Math.max(this.TILE * 3.6, (losRadius - 5.2) * this.TILE);
        const outerR = (losRadius + 0.6) * this.TILE;
        const losVig = ctx.createRadialGradient(losPx, losPy, innerR, losPx, losPy, outerR);
        losVig.addColorStop(0, 'rgba(0, 0, 0, 0)');
        losVig.addColorStop(0.65, 'rgba(0, 0, 0, 0.24)');
        losVig.addColorStop(1, 'rgba(0, 0, 0, 0.66)');
        ctx.fillStyle = losVig;
        ctx.fillRect(startX * this.TILE, startY * this.TILE, spanW, spanH);

        _drawSectorEdgeHints(ctx, this, startX, startY, endX, endY, time);

        // WETTER SYSTEM
        if (!this.weatherParticles) this.weatherParticles = [];
        const weatherStatus = (window.WorldWeather && typeof window.WorldWeather.getStatus === 'function')
            ? window.WorldWeather.getStatus(this.state)
            : null;
        let wType = 'ash'; 
        const zn = this.state.zone || '';
        if (weatherStatus && (this.state.dungeonLevel || 0) <= 0) {
            if (weatherStatus.kind === 'radstorm') wType = 'radstorm';
            else if (weatherStatus.kind === 'rain') wType = 'rain';
            else if (weatherStatus.kind === 'dust') wType = 'ash';
            else if (zn.includes('Glühende')) wType = 'radstorm';
            else if (zn.includes('Sümpfe')) wType = 'rain';
        } else {
            if (zn.includes('Glühende')) wType = 'radstorm';
            else if (zn.includes('Sümpfe')) wType = 'rain';
        }

        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            this.weatherParticles = [];
        } else {
            const spawnRate = wType === 'radstorm' ? 3 : (wType === 'rain' ? 4 : 1);
            const spawnChance = Math.min(0.95, 0.6 * dtScale);
            for(let i=0; i<spawnRate; i++) {
                if(this.weatherParticles.length < 180 && Math.random() < spawnChance) {
                    this.weatherParticles.push({
                        x: this.camera.x + Math.random() * effW,
                        y: this.camera.y - 20,
                        vx: wType === 'radstorm' ? (Math.random() * 4 + 4) : (Math.random() - 0.5), 
                        vy: wType === 'rain' ? (Math.random() * 5 + 10) : (wType === 'radstorm' ? (Math.random()*2+1) : (Math.random()*1.5 + 0.5)),
                        size: wType === 'rain' ? 1.5 : (wType === 'radstorm' ? 2.5 : 1.5),
                        life: 1.0,
                        type: wType
                    });
                }
            }

            for (let i = this.weatherParticles.length - 1; i >= 0; i--) {
                let p = this.weatherParticles[i];
                p.x += p.vx * dtScale;
                p.y += p.vy * dtScale;
                
                if (p.type === 'ash') {
                    p.x += Math.sin(time/1000 + p.y/100) * 0.5 * dtScale;
                    ctx.fillStyle = `rgba(200, 200, 200, ${p.life * 0.5})`;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
                } else if (p.type === 'radstorm') {
                    ctx.fillStyle = `rgba(57, 255, 20, ${p.life * 0.8})`;
                    ctx.fillRect(p.x, p.y, p.size*3, p.size/2); 
                } else if (p.type === 'rain') {
                    ctx.fillStyle = `rgba(100, 200, 255, ${p.life * 0.6})`;
                    ctx.fillRect(p.x, p.y, 1, p.size*5);
                }

                if (p.y > this.camera.y + effH || p.x > this.camera.x + effW || p.x < this.camera.x) {
                    this.weatherParticles.splice(i, 1);
                }
            }
        }

        ctx.restore(); 
        
        // --- SCREEN SPACE OVERLAYS ---

        if (wType === 'radstorm') {
            const radPulse = (Math.sin(time / 500) + 1) / 2;
            ctx.fillStyle = `rgba(20, 80, 0, ${0.1 + radPulse * 0.15})`;
            ctx.fillRect(0, 0, viewW, viewH);
        }

        // TAGESZEIT & TASCHENLAMPE (WorldWeather-Zyklus oder Fallback 10-Min-Timer)
        const cycleLength = 10 * 60 * 1000; 
        const timePhase = weatherStatus ? weatherStatus.phase : (((time + 60000) % cycleLength) / cycleLength); 
        
        const lightingOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('dayNightLighting'));
        let darkness = 0;
        if (lightingOn) {
            if (weatherStatus) {
                const mins = weatherStatus.phase * 1440;
                if (mins >= 1200 || mins < 360) darkness = 0.85;
                else if (mins >= 360 && mins < 480) darkness = 0.85 - ((mins - 360) / 120) * 0.85;
                else if (mins >= 1080 && mins < 1200) darkness = ((mins - 1080) / 120) * 0.85;
            } else {
                if (timePhase < 0.25 || timePhase > 0.75) darkness = 0.85; 
                else if (timePhase < 0.35) darkness = 0.85 - ((timePhase - 0.25) / 0.1) * 0.85; 
                else if (timePhase > 0.65) darkness = ((timePhase - 0.65) / 0.1) * 0.85; 
            }
        }

        if (darkness > 0) {
            ctx.save();
            
            // Exakte Spielerposition auf dem Bildschirm berechnen
            const screenPx = ((visualPos.x * this.TILE + this.TILE/2) - Math.floor(this.camera.x)) * zoom;
            const screenPy = ((visualPos.y * this.TILE + this.TILE/2) - Math.floor(this.camera.y)) * zoom;
            const pRot = this.state.player.rot || 0;
            const lightPoly = _getFlashlightPolygon(this, visualPos.x + 0.5, visualPos.y + 0.5, pRot, 310 / this.TILE);

            // Echte Aussparungs-Lichtmaske im Browser: Sicht-Halo & Taschenlampenkegel
            // schneiden die Dunkelheit aus, damit beleuchtete Kreaturen & Details nie verdeckt werden.
            let usedCutoutMask = false;
            if (typeof document !== 'undefined') {
                const mwPx = Math.max(1, Math.floor(viewW));
                const mhPx = Math.max(1, Math.floor(viewH));
                if (!this._lightMaskCanvas || this._lightMaskCanvas.width !== mwPx || this._lightMaskCanvas.height !== mhPx) {
                    this._lightMaskCanvas = document.createElement('canvas');
                    this._lightMaskCanvas.width = mwPx;
                    this._lightMaskCanvas.height = mhPx;
                }
                const mctx = this._lightMaskCanvas.getContext && this._lightMaskCanvas.getContext('2d');
                if (mctx) {
                    usedCutoutMask = true;
                    mctx.clearRect(0, 0, mwPx, mhPx);
                    mctx.globalCompositeOperation = 'source-over';
                    const ambientGrad = mctx.createRadialGradient(screenPx, screenPy, 30 * zoom, screenPx, screenPy, 250 * zoom);
                    ambientGrad.addColorStop(0, `rgba(0,0,0,${Math.max(0, darkness - 0.52)})`);
                    ambientGrad.addColorStop(1, `rgba(0,0,0,${darkness})`);
                    mctx.fillStyle = ambientGrad;
                    mctx.fillRect(0, 0, mwPx, mhPx);

                    mctx.globalCompositeOperation = 'destination-out';
                    const closeCut = mctx.createRadialGradient(screenPx, screenPy, 18 * zoom, screenPx, screenPy, 118 * zoom);
                    closeCut.addColorStop(0, 'rgba(0,0,0,0.92)');
                    closeCut.addColorStop(0.55, 'rgba(0,0,0,0.65)');
                    closeCut.addColorStop(1, 'rgba(0,0,0,0)');
                    mctx.fillStyle = closeCut;
                    mctx.beginPath();
                    mctx.arc(screenPx, screenPy, 118 * zoom, 0, Math.PI * 2);
                    mctx.fill();

                    mctx.save();
                    mctx.translate(screenPx, screenPy);
                    if (lightPoly && lightPoly.length > 1) {
                        mctx.beginPath();
                        mctx.moveTo(0, 0);
                        for (let i = 0; i < lightPoly.length; i++) {
                            mctx.lineTo(lightPoly[i].dx * this.TILE * zoom, lightPoly[i].dy * this.TILE * zoom);
                        }
                        mctx.closePath();
                        mctx.clip();
                    }
                    mctx.rotate(pRot);
                    const flSpec2d = (typeof window !== 'undefined' && window.FlashlightSystem && typeof window.FlashlightSystem.getSpec === 'function')
                        ? window.FlashlightSystem.getSpec(this.state)
                        : { twoDRangePx: 315, twoDSpread: Math.PI / 3 };
                    const coneLenPx = (flSpec2d.twoDRangePx || 315) * zoom;
                    const coneSpread = flSpec2d.twoDSpread || (Math.PI / 3);
                    const coneCut = mctx.createRadialGradient(0, 0, 12 * zoom, 0, 0, coneLenPx);
                    coneCut.addColorStop(0, 'rgba(0,0,0,0.96)');
                    coneCut.addColorStop(0.62, 'rgba(0,0,0,0.82)');
                    coneCut.addColorStop(1, 'rgba(0,0,0,0)');
                    mctx.fillStyle = coneCut;
                    mctx.beginPath();
                    mctx.moveTo(0, 0);
                    mctx.arc(0, 0, coneLenPx, -Math.PI/2 - coneSpread, -Math.PI/2 + coneSpread);
                    mctx.fill();
                    mctx.restore();
                    mctx.globalCompositeOperation = 'source-over';

                    ctx.drawImage(this._lightMaskCanvas, 0, 0, viewW, viewH);
                }
            }

            if (!usedCutoutMask) {
                // Umgebung verdunkeln, Spieler-Mitte leicht aufhellen (Mock/Fallback)
                const ambientGrad = ctx.createRadialGradient(screenPx, screenPy, 30 * zoom, screenPx, screenPy, 250 * zoom);
                ambientGrad.addColorStop(0, `rgba(0,0,0,${Math.max(0, darkness - 0.5)})`); 
                ambientGrad.addColorStop(1, `rgba(0,0,0,${darkness})`); 
                ctx.fillStyle = ambientGrad;
                ctx.fillRect(0, 0, viewW, viewH);
            }

            // Wand-gebrochener Taschenlampen-Kegel (sanfter Lichtschein)
            ctx.translate(screenPx, screenPy);
            if (lightPoly && lightPoly.length > 1) {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                for (let i = 0; i < lightPoly.length; i++) {
                    ctx.lineTo(lightPoly[i].dx * this.TILE * zoom, lightPoly[i].dy * this.TILE * zoom);
                }
                ctx.closePath();
                ctx.clip();
            }
            ctx.rotate(pRot); 
            const flSpecBeam = (typeof window !== 'undefined' && window.FlashlightSystem && typeof window.FlashlightSystem.getSpec === 'function')
                ? window.FlashlightSystem.getSpec(this.state)
                : { twoDRangePx: 310, twoDSpread: Math.PI / 3 };
            const wideR = Math.round((flSpecBeam.twoDRangePx || 310) * 0.72) * zoom;
            const beamR = (flSpecBeam.twoDRangePx || 310) * zoom;
            const beamSpread = flSpecBeam.twoDSpread || (Math.PI / 3);
            const uvOn2d = Boolean(typeof window !== 'undefined' && window.FlashlightSystem && window.FlashlightSystem.isUvActive && window.FlashlightSystem.isUvActive(this.state));
            const wideRgb = uvOn2d ? '192, 132, 252' : '210, 255, 200';
            const beamRgb = uvOn2d ? '216, 180, 254' : '255, 255, 200';
            
            const wideGrad = ctx.createRadialGradient(0, 0, 12 * zoom, 0, 0, wideR);
            wideGrad.addColorStop(0, `rgba(${wideRgb}, ${darkness * (usedCutoutMask ? 0.14 : 0.25)})`);
            wideGrad.addColorStop(1, `rgba(${wideRgb}, 0)`);
            ctx.fillStyle = wideGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, wideR, -Math.PI/2 - beamSpread, -Math.PI/2 + beamSpread);
            ctx.fill();

            const beamGrad = ctx.createRadialGradient(0, 0, 10 * zoom, 0, 0, beamR);
            beamGrad.addColorStop(0, `rgba(${beamRgb}, ${darkness * (usedCutoutMask ? 0.26 : 0.62)})`);
            beamGrad.addColorStop(1, `rgba(${beamRgb}, 0)`);
            
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 310 * zoom, -Math.PI/2 - Math.PI/5.2, -Math.PI/2 + Math.PI/5.2);
            ctx.fill();
            
            ctx.restore();

            // Kreaturen im Sicht- & Lichtkegel klar beleuchtet über dem Dunkelheits-Layer halten
            if (litMonsters.length > 0) {
                ctx.save();
                if (zoom !== 1) ctx.scale(zoom, zoom);
                ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));
                for (let i = 0; i < litMonsters.length; i++) {
                    const mt = litMonsters[i];
                    const inBeam = _isInFlashlightCone(visualPos.x, visualPos.y, pRot, mt.x, mt.y, 10.5);
                    if (!inBeam && mt.dist > 4.6) continue;
                    const mLift = _getHillLiftPx(this, mt.x, mt.y);
                    ctx.save();
                    if (mLift) ctx.translate(0, mLift);
                    this.drawMonster(ctx, mt.x, mt.y, time, { litInDarkness: true, inBeam });
                    ctx.restore();
                }
                ctx.restore();
            }

            // Warmes Scheinlicht an Lager/Städten/Karawanen/POIs bei Nacht
            for (let i = 0; i < visibleTiles.length; i++) {
                const vt = visibleTiles[i];
                const gSpec = _POI_NIGHT_GLOWS[vt.t];
                if (!gSpec) continue;
                const lpx = ((vt.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
                const lpy = ((vt.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
                if (lpx > -160 && lpx < viewW + 160 && lpy > -160 && lpy < viewH + 160) {
                    const pRad = (gSpec.rad + Math.sin(time / 240 + vt.x) * 5) * zoom;
                    const pg = ctx.createRadialGradient(lpx, lpy, 6 * zoom, lpx, lpy, pRad);
                    pg.addColorStop(0, `rgba(${gSpec.rgb}, ${(darkness * gSpec.alpha).toFixed(3)})`);
                    pg.addColorStop(1, `rgba(${gSpec.rgb}, 0)`);
                    ctx.fillStyle = pg;
                    ctx.beginPath(); ctx.arc(lpx, lpy, pRad, 0, Math.PI * 2); ctx.fill();
                }
            }
            if (this.state.camp && this.state.camp.sector && this.state.camp.sector.x === this.state.sector.x && this.state.camp.sector.y === this.state.sector.y) {
                const lcx = ((this.state.camp.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
                const lcy = ((this.state.camp.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
                if (lcx > -120 && lcx < viewW + 120 && lcy > -120 && lcy < viewH + 120) {
                    const fRad = (90 + Math.sin(time / 140) * 6) * zoom;
                    const fg = ctx.createRadialGradient(lcx, lcy, 4 * zoom, lcx, lcy, fRad);
                    fg.addColorStop(0, `rgba(251, 146, 60, ${darkness * 0.45})`);
                    fg.addColorStop(1, 'rgba(251, 146, 60, 0)');
                    ctx.fillStyle = fg;
                    ctx.beginPath(); ctx.arc(lcx, lcy, fRad, 0, Math.PI * 2); ctx.fill();
                }
            }
            if (typeof window !== 'undefined' && window.TerrainSystem && !(this.state.dungeonLevel > 0)) {
                const evs = window.TerrainSystem.getSectorEvents(this.state);
                for (let i = 0; i < evs.length; i++) {
                    const ev = evs[i];
                    if (!ev || (ev.type !== 'radio_tower' && ev.type !== 'biolum_spores' && ev.type !== 'wild_campfire')) continue;
                    if (ev.triggered && ev.type !== 'radio_tower') continue;
                    const ltx = ((ev.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
                    const lty = ((ev.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
                    if (ltx > -120 && ltx < viewW + 120 && lty > -120 && lty < viewH + 120) {
                        const rRad = (ev.type === 'wild_campfire' ? (76 + Math.sin(time / 130) * 6) : (62 + Math.sin(time / 200) * 8)) * zoom;
                        const rg = ctx.createRadialGradient(ltx, lty, 3 * zoom, ltx, lty, rRad);
                        const col = ev.type === 'wild_campfire' ? '251, 146, 60' : (ev.type === 'biolum_spores' ? '34, 211, 238' : (ev.triggered ? '57, 255, 20' : '34, 211, 238'));
                        rg.addColorStop(0, `rgba(${col}, ${(darkness * (ev.type === 'wild_campfire' ? 0.44 : 0.34)).toFixed(3)})`);
                        rg.addColorStop(1, `rgba(${col}, 0)`);
                        ctx.fillStyle = rg;
                        ctx.beginPath(); ctx.arc(ltx, lty, rRad, 0, Math.PI * 2); ctx.fill();
                    }
                }
            }
        }

        // Auch am Tag verhindern Baumkronen direkt vor einem sichtbaren Monster kein Erkennen:
        // Kreaturen im aktiven Sichtfeld mit Baum-Überdeckung erhalten eine dezente Vordergrund-Silhouette.
        if (darkness === 0 && litMonsters.length > 0 && Array.isArray(this.state.currentMap)) {
            const pRotDay = this.state.player.rot || 0;
            const mapGrid = this.state.currentMap;
            const occluded = litMonsters.filter(mt => {
                const southT = mapGrid[mt.y + 1] && mapGrid[mt.y + 1][mt.x];
                return southT === 't' || southT === '#' || _isInFlashlightCone(visualPos.x, visualPos.y, pRotDay, mt.x, mt.y, 10.5);
            });
            if (occluded.length > 0) {
                ctx.save();
                if (zoom !== 1) ctx.scale(zoom, zoom);
                ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));
                for (let i = 0; i < occluded.length; i++) {
                    const mt = occluded[i];
                    const southT = mapGrid[mt.y + 1] && mapGrid[mt.y + 1][mt.x];
                    const isCovered = southT === 't' || southT === '#';
                    if (!isCovered) continue;
                    const mLift = _getHillLiftPx(this, mt.x, mt.y);
                    ctx.save();
                    if (mLift) ctx.translate(0, mLift);
                    this.drawMonster(ctx, mt.x, mt.y, time, { revealBadgeOnly: true });
                    ctx.restore();
                }
                ctx.restore();
            }
        }

        // Aktive Zielfuehrung direkt am Spieler auf der Sektorkarte zeigen:
        // nach der Dunkelheit gezeichnet, damit die grüne Pip-Boy-Peilung auch
        // nachts klar sichtbar bleibt.
        if (typeof Navigation !== 'undefined' && typeof Navigation.zeichneSpielerPfeil === 'function' && this.state && this.state.player) {
            const navPx = ((visualPos.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
            const navPy = ((visualPos.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
            Navigation.zeichneSpielerPfeil(ctx, navPx, navPy);
        }

        if (typeof window !== 'undefined' && window.FlashlightSystem && window.FlashlightSystem.isUvActive && window.FlashlightSystem.isUvActive(this.state)) {
            const scan = window.FlashlightSystem.scanHiddenNear(this.state);
            const pulse = 0.55 + Math.abs(Math.sin((time || 0) / 260)) * 0.45;
            const drawUvMark = (gx, gy, col, label) => {
                const sx = ((gx * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
                const sy = ((gy * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
                ctx.save();
                ctx.strokeStyle = col;
                ctx.lineWidth = Math.max(1.5, 2 * zoom);
                ctx.beginPath();
                ctx.arc(sx, sy, (10 + pulse * 4) * zoom, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = col;
                ctx.font = `bold ${Math.round(11 * zoom)}px VT323, monospace`;
                ctx.textAlign = 'center';
                ctx.fillText(label, sx, sy - 12 * zoom);
                ctx.restore();
            };
            scan.hiddenItems.forEach(h => drawUvMark(h.x, h.y, `rgba(192,132,252,${pulse.toFixed(2)})`, '✨'));
            scan.caches.forEach(c => drawUvMark(c.x, c.y, `rgba(250,204,21,${pulse.toFixed(2)})`, '⛏️'));
            scan.traps.forEach(t => drawUvMark(t.x, t.y, `rgba(248,113,113,${pulse.toFixed(2)})`, '☢️'));
            (scan.puzzles || []).forEach(p => drawUvMark(p.x, p.y, `rgba(56,189,248,${pulse.toFixed(2)})`, p.type.includes('sluice') ? '🔧' : (p.type.includes('signal') ? '📡' : '⚡')));
        }

        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.tickAmbience === 'function') {
            const wStat = (window.WorldWeather && typeof window.WorldWeather.getStatus === 'function') ? window.WorldWeather.getStatus(this.state) : null;
            window.PipAudio.tickAmbience({
                radIntensity: Math.min(1, (Number(this.state.rads) || 0) / 100),
                weatherKind: wStat ? wStat.kind : 'clear',
                isNight: Boolean(wStat && wStat.isNight),
                inCityHub: Boolean(window.TownHub && window.TownHub.isActive(this.state)),
                isDungeon: (this.state.dungeonLevel || 0) > 0,
                nowMs: time
            });
        }

        // Koop-Partner auch nachts als Peilpunkt auf der gemeinsamen Karte sichtbar halten
        if (darkness > 0 && window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function') {
            const partner = window.CoopSession.getPartnerPosition();
            if (partner && Number.isInteger(partner.x) && Number.isInteger(partner.y)) {
                const pv = _syncPartnerVisual(partner.uid || partner.name || 'coop', partner.x, partner.y, time);
                const spx = ((pv.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
                const spy = ((pv.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
                if (spx >= -20 && spx <= viewW + 20 && spy >= -20 && spy <= viewH + 20) {
                    ctx.save();
                    ctx.fillStyle = '#00ffff';
                    ctx.shadowColor = '#00ffff';
                    ctx.shadowBlur = 12;
                    ctx.beginPath();
                    ctx.arc(spx, spy, 6, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    ctx.font = 'bold 11px VT323, monospace';
                    ctx.textAlign = 'center';
                    ctx.fillStyle = '#a5f3fc';
                    ctx.fillText(partner.name || 'PARTNER', spx, spy - 11);
                    ctx.restore();
                }
            }
        }

        // Zelt-Marker im eigenen Sektor auch nachts leicht sichtbar halten
        if (campImSektor && this.state.camp) {
            const scx = ((this.state.camp.x * this.TILE + this.TILE / 2) - Math.floor(this.camera.x)) * zoom;
            const scy = ((this.state.camp.y * this.TILE + this.TILE / 2) - Math.floor(this.camera.y)) * zoom;
            if (scx >= -20 && scx <= viewW + 20 && scy >= -20 && scy <= viewH + 20) {
                ctx.save();
                ctx.font = 'bold 14px VT323, monospace';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#fde047';
                ctx.shadowColor = '#000';
                ctx.shadowBlur = 6;
                ctx.fillText('▲ LAGER', scx, scy - 16);
                ctx.restore();
            }
        }

        if (typeof document !== 'undefined') {
            if (!this._scanlineCanvas || this._scanlineW !== viewW || this._scanlineH !== viewH) {
                const sc = document.createElement('canvas');
                sc.width = Math.max(1, Math.floor(viewW));
                sc.height = Math.max(1, Math.floor(viewH));
                const sctx = sc.getContext && sc.getContext('2d');
                if (sctx) {
                    sctx.fillStyle = "rgba(0, 255, 0, 0.02)";
                    for (let i = 0; i < sc.height; i += 4) sctx.fillRect(0, i, sc.width, 1);
                    this._scanlineCanvas = sc;
                    this._scanlineW = viewW;
                    this._scanlineH = viewH;
                }
            }
        }
        if (this._scanlineCanvas) {
            ctx.drawImage(this._scanlineCanvas, 0, 0);
        } else {
            ctx.fillStyle = "rgba(0, 255, 0, 0.02)";
            for(let i=0; i<viewH; i+=4) { ctx.fillRect(0, i, viewW, 1); }
        }

        const totalMinutes = Math.floor(timePhase * 24 * 60);
        const hours = Math.floor(totalMinutes / 60).toString().padStart(2, '0');
        const mins = (totalMinutes % 60).toString().padStart(2, '0');
        const wTag = weatherStatus ? ` · ${weatherStatus.label}` : '';
        
        ctx.fillStyle = (weatherStatus && weatherStatus.kind === 'radstorm') ? "#bef264" : "#39ff14";
        ctx.font = viewW < 640 ? "bold 12px VT323, monospace" : "bold 14px VT323, monospace";
        ctx.textAlign = "right";
        ctx.fillText(`ZEIT: ${hours}:${mins}${wTag}`, viewW < 640 ? viewW - 12 : viewW - 15, viewW < 640 ? 21 : 25);

        this.drawSectorRadar(ctx, viewW, viewH, time);

        const domMissionHud = (typeof document !== 'undefined') ? document.getElementById('hud-mission-tracker') : null;
        if(!domMissionHud && this.state && this.state.trackedQuestId && this.state.view === 'map' && !this.state.inDialog) {
            const qId = this.state.trackedQuestId;
            let qData = null;
            if (Array.isArray(this.state.activeQuests)) qData = this.state.activeQuests.find(q => q.id === qId);
            else if (this.state.activeQuests) qData = this.state.activeQuests[qId];

            let def = null;
            if (this.questDefs) {
                if (Array.isArray(this.questDefs)) def = this.questDefs.find(d => d.id === qId);
                else def = this.questDefs[qId];
            }

            if (qData || def) {
                let title = def ? def.title : "Unbekannt";
                let prog = "";
                
                if (def && def.type === 'collect_multi') {
                    let td = 0; let tr = def.reqItems ? Object.keys(def.reqItems).length : 1;
                    if(def.reqItems) Object.entries(def.reqItems).forEach(([id, amt]) => {
                        const inInv = this.state.inventory.filter(i => i.id === id).reduce((s, i) => s + i.count, 0);
                        if(inInv >= amt) td++;
                    });
                    prog = `[${td}/${tr}]`;
                } else {
                    prog = `[${qData ? (qData.progress||0) : 0}/${qData ? (qData.max||1) : 1}]`;
                }

                const txt = `📌 MISSION: ${title.toUpperCase()} ${prog}`;
                
                ctx.font = "bold 16px VT323, monospace";
                const maxBoxW = Math.max(120, viewW - 24);
                let label = txt;
                while (ctx.measureText(label).width + 24 > maxBoxW && label.length > 14) {
                    label = label.slice(0, -4) + '...';
                }
                const tw = ctx.measureText(label).width;
                const bx = 12;
                const by = Math.max(12, viewH - 38);

                ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
                ctx.fillRect(bx, by, tw + 20, 26);

                ctx.strokeStyle = "#facc15";
                ctx.lineWidth = 1.5;
                ctx.strokeRect(bx, by, tw + 20, 26);

                ctx.fillStyle = "#facc15";
                ctx.textAlign = "left";
                ctx.textBaseline = "middle";
                ctx.fillText(label, bx + 10, by + 13); 
            }
        }
    },
    
    // Vault-Ranger Top-Down-Silhouette mit Ausrüstungs-Variante, Waffe & Pip-Boy-Licht
    drawPlayer: function(ctx, visualPos) {
        const vx = (visualPos && typeof visualPos.x === 'number') ? visualPos.x : this.state.player.x;
        const vy = (visualPos && typeof visualPos.y === 'number') ? visualPos.y : this.state.player.y;
        const px = vx * this.TILE + this.TILE / 2;
        const py = vy * this.TILE + this.TILE / 2;
        const time = Date.now();
        const isMoving = Math.abs(vx - this.state.player.x) > 0.02 || Math.abs(vy - this.state.player.y) > 0.02;
        const stepBob = isMoving ? Math.sin(time / 45) * 1.1 : 0;
        const pulse = 0.55 + Math.sin(time / 320) * 0.25;

        const eq = this.state?.equip || {};
        const bodyId = String(eq.body?.id || '').toLowerCase();
        const headId = String(eq.head?.id || '').toLowerCase();
        const wpnId = String(eq.weapon?.id || '').toLowerCase();
        const isPowerArmor = /power|t45|t51|t60|x01|enclave/.test(bodyId) || /power|t45|t51|t60|x01|enclave/.test(headId);
        const isRanger = !isPowerArmor && /ranger|duster|coat|combat|leather|raider/.test(bodyId);

        let suitFill = "#15803d";
        let suitStroke = "#39ff14";
        let packFill = "#166534";
        let headFill = "#39ff14";
        let visorFill = "#fde047";
        if (isPowerArmor) {
            suitFill = "#475569";
            suitStroke = "#cbd5e1";
            packFill = "#334155";
            headFill = "#94a3b8";
            visorFill = "#38bdf8";
        } else if (isRanger) {
            suitFill = "#57534e";
            suitStroke = "#d97706";
            packFill = "#44403c";
            headFill = "#78716c";
            visorFill = "#ef4444";
        }

        ctx.save();
        ctx.translate(px, py + stepBob);
        const pTileX = Math.max(0, Math.min((this.MAP_W || 50) - 1, Math.round(vx)));
        const pTileY = Math.max(0, Math.min((this.MAP_H || 50) - 1, Math.round(vy)));
        const pCurTile = this.state?.currentMap?.[pTileY]?.[pTileX];
        if (!(this.state?.dungeonLevel > 0) && (pCurTile === '~' || pCurTile === 'b' || pCurTile === 'p')) {
            const wPhase = (time % 900) / 900;
            const r1 = 8 + wPhase * (isMoving ? 11 : 6);
            const r2 = 6 + ((wPhase + 0.5) % 1) * (isMoving ? 10 : 5);
            ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - wPhase) * 0.55).toFixed(2)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.arc(0, 2, r1, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - ((wPhase + 0.5) % 1)) * 0.45).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(0, 2, r2, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.rotate((this.state.player.rot || 0) - Math.PI / 2);

        if (typeof window !== 'undefined' && window.VaultNetwork && window.VaultNetwork.isNetworkVault(this.state) && this.state.vaultNetwork?.active?.mode === 'drone') {
            const hover = Math.sin(time / 160) * 1.5;
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.75)';
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(0, hover, 11, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#0891b2';
            ctx.beginPath(); ctx.arc(0, hover, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#67e8f9';
            ctx.beginPath(); ctx.arc(4, hover, 2.5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            return;
        }

        // Dezenter Ortungs-Ring
        ctx.strokeStyle = `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, isPowerArmor ? 12.5 : 11, 0, Math.PI * 2);
        ctx.stroke();

        // Rucksack / Fusionskern-Pack hinten
        ctx.fillStyle = packFill;
        ctx.fillRect(isPowerArmor ? -9 : -8, -5, 4, 10);
        if (isPowerArmor) {
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(-8.5, -2, 2, 4);
        }

        // Schultern / Anzug (Power Armor breiter)
        ctx.fillStyle = suitFill;
        ctx.strokeStyle = suitStroke;
        ctx.lineWidth = isPowerArmor ? 1.8 : 1.4;
        ctx.beginPath();
        const sw = isPowerArmor ? 10 : 9;
        const sh = isPowerArmor ? 18 : 16;
        if (typeof ctx.roundRect === 'function') ctx.roundRect(-5, -sh / 2, sw, sh, 3);
        else ctx.rect(-5, -sh / 2, sw, sh);
        ctx.fill();
        ctx.stroke();

        // Sichtbare Waffe in rechter Hand (+Y Seite nach vorn +X)
        if (wpnId && wpnId !== 'fists') {
            if (/plasma|alien|reaktor/.test(wpnId)) {
                ctx.fillStyle = "#14532d";
                ctx.fillRect(2, 4.5, 8, 2.5);
                ctx.fillStyle = "#39ff14";
                ctx.fillRect(8, 4.8, 3, 2);
            } else if (/laser|gauss/.test(wpnId)) {
                ctx.fillStyle = "#374151";
                ctx.fillRect(2, 4.5, 8, 2.5);
                ctx.fillStyle = "#ef4444";
                ctx.fillRect(8.5, 4.8, 2.5, 2);
            } else if (/sword|knife|bat|hammer|machete|shishkebab|ripper|spear|knife|knife/.test(wpnId)) {
                ctx.fillStyle = "#d1d5db";
                ctx.fillRect(2, 5.2, 8.5, 1.5);
            } else {
                ctx.fillStyle = "#1f2937";
                ctx.fillRect(2, 4.8, 7.5, 2.2);
            }
        }

        // Kopf & Visier nach vorn (+X)
        ctx.fillStyle = headFill;
        ctx.shadowBlur = isPowerArmor ? 6 : 8;
        ctx.shadowColor = isPowerArmor ? "#38bdf8" : "#39ff14";
        ctx.beginPath();
        ctx.arc(1.5, 0, isPowerArmor ? 5 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = visorFill;
        ctx.fillRect(3.5, -2.5, 3, 5);

        // Leuchtendes Pip-Boy-Display am linken Arm
        ctx.fillStyle = "#a7ff96";
        ctx.fillRect(-1, isPowerArmor ? -10.5 : -9.5, 4, 2.5);
        ctx.shadowBlur = 0;
        ctx.restore();
    },

    drawOtherPlayers: function(ctx, time) {
        const now = time || Date.now();
        // Ein Trupppunkt ist bewusst getrennt von globaler Presence: andere
        // Spieler mit gleicher Sektornummer sind nicht in derselben Welt.
        const team=window.CoopTeamPresence;
        if (team && team.isActive()) {
                const p=team.getVisible();
                if (p) {
                    const pv = _syncPartnerVisual('team', p.x, p.y, now);
                    ctx.save(); ctx.fillStyle='#00ffff'; ctx.shadowColor='#00ffff'; ctx.shadowBlur=10;
                    ctx.beginPath(); ctx.arc(pv.x*this.TILE+this.TILE/2,pv.y*this.TILE+this.TILE/2,7,0,Math.PI*2); ctx.fill(); ctx.restore();
                }
                return;
            }
            const coopPartner = window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function' ? window.CoopSession.getPartnerPosition() : null;
            if (coopPartner && Number.isInteger(coopPartner.x) && Number.isInteger(coopPartner.y)) {
                const pv = _syncPartnerVisual(coopPartner.uid || coopPartner.name || 'coop', coopPartner.x, coopPartner.y, now);
                const px = pv.x * this.TILE + this.TILE / 2;
                const py = pv.y * this.TILE + this.TILE / 2;
                ctx.save();
                ctx.fillStyle = '#00ffff';
                ctx.shadowColor = '#00ffff';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(px, py, 7, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
                ctx.font = 'bold 11px VT323, monospace';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#a5f3fc';
                ctx.fillText(coopPartner.name || 'PARTNER', px, py - 11);
                ctx.restore();
            }
            if (window.CoopSession) {
                const pings = [
                    typeof window.CoopSession.getPartnerPing === 'function' ? {p: window.CoopSession.getPartnerPing(), color: '#22d3ee', tag: '📍 PARTNER'} : null,
                    typeof window.CoopSession.getMyPing === 'function' ? {p: window.CoopSession.getMyPing(), color: '#fde047', tag: '📍 PING'} : null,
                ].filter(item => item && item.p);
                for (const item of pings) {
                    const px = item.p.x * this.TILE + this.TILE / 2;
                    const py = item.p.y * this.TILE + this.TILE / 2;
                    const pulse = 9 + Math.sin((Date.now() % 1200) / 1200 * Math.PI * 2) * 3;
                    ctx.save();
                    ctx.strokeStyle = item.color;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(px, py, pulse, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.font = 'bold 11px VT323, monospace';
                    ctx.textAlign = 'center';
                    ctx.fillStyle = item.color;
                    ctx.fillText(item.tag, px, py - pulse - 3);
                    ctx.restore();
                }
            }
            if (window.CoopSession && typeof window.CoopSession.isActive === 'function' && window.CoopSession.isActive()) return;
        if(typeof Network==='undefined'||!Network.otherPlayers)return;
        for(let pid in Network.otherPlayers){ const p=Network.otherPlayers[pid]; if(p.sector&&(p.sector.x!==this.state.sector.x||p.sector.y!==this.state.sector.y))continue; const ox=p.x*this.TILE+this.TILE/2; const oy=p.y*this.TILE+this.TILE/2; ctx.fillStyle="#00ffff"; ctx.beginPath(); ctx.arc(ox,oy,6,0,Math.PI*2); ctx.fill(); }
    },
    drawMonster: function(ctx, x, y, time, opts = null) {
        const ts = this.TILE;
        const creature = _findCreatureAt(this.state, x, y);
        const vPos = creature ? _syncCreatureVisual(creature, x, y, time) : { x, y };
        const px = vPos.x * ts + ts / 2;
        const py = vPos.y * ts + ts / 2;
        const seed = this.pseudoRand(x * 7 + 3, y * 13 + 5);
        const dt = (this.state?.dungeonLevel || 0) > 0 ? this.state.dungeonType : null;
        const sc = 1 + Math.sin((time || 0) / 220 + vPos.x + vPos.y) * 0.08;

        // Spezies-basierter Archetyp aus state.monsters (fällt in isolierten Mocks auf Seed zurück)
        let archetype = 'beast';
        const cid = creature && creature.id ? String(creature.id) : '';
        if (cid === 'protectron' || cid === 'sentryBot') archetype = 'bot';
        else if (cid === 'raider' || cid === 'gunner' || cid === 'ghoul' || cid === 'superMutant' || cid === 'rustMutant' || cid === 'centaur') archetype = 'humanoid';
        else if (cid === 'radRoach' || cid === 'radScorpion' || cid === 'mirelurk' || cid === 'bloatfly' || cid === 'cazador') archetype = 'crawler';
        else if (cid) archetype = 'beast';
        else if (dt === 'tower' || dt === 'military') archetype = seed > 0.28 ? 'bot' : 'humanoid';
        else if (dt === 'raider' || dt === 'market') archetype = seed > 0.32 ? 'humanoid' : 'crawler';
        else if (dt === 'cave') archetype = seed > 0.25 ? 'crawler' : 'beast';
        else if (seed > 0.72) archetype = 'bot';
        else if (seed > 0.46) archetype = 'humanoid';
        else if (seed > 0.22) archetype = 'crawler';

        const alerted = Boolean(creature && creature.alerted);
        const lvl = creature && Number.isFinite(Number(creature.level)) ? Number(creature.level) : null;
        const playerLvl = Math.max(1, Number(this.state && this.state.lvl) || 1);
        const isDangerHigh = lvl !== null && lvl >= playerLvl + 2;
        const isEasy = lvl !== null && lvl <= playerLvl - 1;
        const ringColor = (creature && creature.isLegendary)
            ? 'rgba(250, 204, 21, 0.85)'
            : (alerted ? 'rgba(239, 68, 68, 0.92)' : (isDangerHigh ? 'rgba(249, 115, 22, 0.75)' : 'rgba(239, 68, 68, 0.58)'));

        if (opts && opts.revealBadgeOnly) {
            ctx.save();
            ctx.translate(px, py);
            ctx.strokeStyle = ringColor;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, 0, 12, 0, Math.PI * 2);
            ctx.stroke();
            if (lvl !== null) {
                ctx.font = 'bold 9px VT323, monospace';
                ctx.textAlign = 'center';
                ctx.fillStyle = alerted ? '#fca5a5' : (isEasy ? '#86efac' : '#fde047');
                ctx.fillText(`${alerted ? '!' : ''}L${lvl}`, 0, -14);
            }
            ctx.restore();
            return;
        }

        ctx.save();
        ctx.translate(px, py);

        // Weicher Lichtschein, wenn die Kreatur im Nacht-Lichtkegel steht
        if (opts && opts.litInDarkness) {
            ctx.fillStyle = opts.inBeam ? 'rgba(254, 240, 138, 0.22)' : 'rgba(239, 68, 68, 0.16)';
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fill();
        }

        // Gefahren-Bodenring
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = alerted ? 1.8 : 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.scale(sc, sc);
        if (archetype === 'bot') {
            // Wachbot / Drohne mit rotem Scanner & Chassis-Kanten
            ctx.fillStyle = cid === 'sentryBot' ? "#475569" : "#374151";
            ctx.strokeStyle = "#9ca3af";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') ctx.roundRect(-7, -7, 14, 14, 3);
            else ctx.rect(-7, -7, 14, 14);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#1f2937";
            ctx.fillRect(-5, 2, 10, 3);
            ctx.fillStyle = "#ef4444";
            ctx.shadowBlur = 7; ctx.shadowColor = "#ef4444";
            ctx.beginPath(); ctx.arc(Math.sin((time || 0) / 350) * 1.5, -1.5, 3.1, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(-4, -7); ctx.lineTo(-6, -11); ctx.moveTo(4, -7); ctx.lineTo(6, -11); ctx.stroke();
        } else if (archetype === 'humanoid') {
            // Raider / Mutant / Ghul Silhouette mit Schulterplatten
            const bodyCol = cid === 'ghoul' ? '#4d7c0f' : (cid === 'superMutant' ? '#3f6212' : (cid === 'rustMutant' ? '#9a3412' : (cid === 'gunner' ? '#1e3a8a' : '#7f1d1d')));
            const rimCol = (cid === 'ghoul' || cid === 'superMutant') ? '#a3e635' : (cid === 'rustMutant' ? '#fb923c' : '#f87171');
            ctx.fillStyle = bodyCol;
            ctx.strokeStyle = rimCol;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            if (typeof ctx.ellipse === 'function') ctx.ellipse(0, 1, 8.5, 5.5, 0, 0, Math.PI * 2);
            else ctx.arc(0, 1, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#9ca3af";
            ctx.fillRect(-8, -1, 2.5, 4);
            ctx.fillRect(5.5, -1, 2.5, 4);
            ctx.fillStyle = cid === 'ghoul' ? '#65a30d' : (cid === 'superMutant' ? '#65a30d' : '#dc2626');
            ctx.beginPath(); ctx.arc(0, -2, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.fillRect(-3, -3, 2, 2);
            ctx.fillRect(1, -3, 2, 2);
        } else if (archetype === 'crawler') {
            // Skorpion / Kakerlake / Mirelurk / Bloatfly mit Zangen & Panzerkamm
            ctx.strokeStyle = cid === 'mirelurk' ? '#06b6d4' : (cid === 'cazador' ? '#fb923c' : '#f97316');
            ctx.lineWidth = 1.6;
            for (let side of [-1, 1]) {
                for (let leg = -1; leg <= 1; leg++) {
                    ctx.beginPath();
                    ctx.moveTo(side * 4, leg * 3);
                    ctx.lineTo(side * 10, leg * 4 + Math.sin((time || 0) / 120 + leg) * 1.5);
                    ctx.stroke();
                }
            }
            ctx.fillStyle = cid === 'mirelurk' ? '#164e63' : (cid === 'cazador' ? '#7c2d12' : '#9a3412');
            ctx.beginPath();
            if (typeof ctx.ellipse === 'function') ctx.ellipse(0, 0, 6.5, 8, 0, 0, Math.PI * 2);
            else ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = cid === 'mirelurk' ? '#22d3ee' : '#ea580c';
            ctx.fillRect(-1.5, -4, 3, 9);
            ctx.fillStyle = "#facc15";
            ctx.fillRect(-2.5, -5, 2, 2); ctx.fillRect(0.5, -5, 2, 2);
        } else {
            // Ödland-Bestie / Hund / Todeskralle mit Hörnern
            ctx.fillStyle = cid === 'deathclaw' ? '#7f1d1d' : (cid === 'moleRat' ? '#92400e' : (cid === 'gecko' ? '#15803d' : '#991b1b'));
            ctx.strokeStyle = cid === 'gecko' ? '#4ade80' : '#ef4444';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, -9); ctx.lineTo(8, 2); ctx.lineTo(5, 8); ctx.lineTo(-5, 8); ctx.lineTo(-8, 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = "#fca5a5"; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(-7, -10); ctx.moveTo(4, -5); ctx.lineTo(7, -10); ctx.stroke();
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(-3.5, -2, 2.5, 2.5); ctx.fillRect(1, -2, 2.5, 2.5);
        }
        ctx.restore();

        // Kompaktes Level-/Alarm-Tag über der Kreatur
        if (lvl !== null) {
            ctx.font = 'bold 9px VT323, monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = alerted ? '#fca5a5' : (isEasy ? '#86efac' : (isDangerHigh ? '#fb923c' : '#fde047'));
            ctx.fillText(`${alerted ? '! ' : ''}L${lvl}`, 0, -14);
        }
        ctx.restore();
    },
    drawWanderer: function(ctx,x,y,time) {
        const ts = this.TILE; const px = x * ts + ts / 2; const py = y * ts + ts / 2;
        const b = Math.abs(Math.sin((time || 0) / 300)) * 2.5;
        const biome = this.state?.currentBiome || 'wasteland';
        const coatMap = {
            desert: '#d97706',
            forest: '#16a34a',
            jungle: '#10b981',
            swamp: '#65a30d',
            mountain: '#64748b',
            city: '#0ea5e9',
            wasteland: '#0284c7'
        };
        const coat = coatMap[biome] || '#0ea5e9';
        ctx.save(); ctx.translate(px, py - b);
        // Bodenschatten
        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.beginPath(); ctx.ellipse(0, 9, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
        // Wanderstab
        ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(6, -6); ctx.lineTo(8, 9); ctx.stroke();
        // Rucksack & Mantel (biomspezifisch)
        ctx.fillStyle = "#57534e"; ctx.fillRect(-6, -3, 12, 10);
        ctx.fillStyle = coat; ctx.fillRect(-4, -2, 8, 8);
        // Oedland-Hut (Krempe + Krone)
        ctx.fillStyle = "#78350f";
        ctx.beginPath(); ctx.ellipse(0, -6, 7.5, 3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#92400e";
        ctx.beginPath(); ctx.arc(0, -8, 4, Math.PI, 0); ctx.fill();
        // Leuchtendes Pip-Signal
        const pip = 0.55 + Math.sin((time || 0) / 250) * 0.4;
        ctx.fillStyle = `rgba(57, 255, 20, ${pip})`;
        ctx.beginPath(); ctx.arc(0, -14, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    },
    drawCompanionOnMap: function(ctx, time, visualPos) {
        if (!window.CompanionSystem || typeof window.CompanionSystem.getActive !== 'function') return;
        const comp = window.CompanionSystem.getActive(this.state);
        if (!comp || !this.state || !this.state.player) return;
        const ts = this.TILE;
        const rot = this.state.player.rot || 0;
        const px = (visualPos && typeof visualPos.x === 'number') ? visualPos.x : this.state.player.x;
        const py = (visualPos && typeof visualPos.y === 'number') ? visualPos.y : this.state.player.y;
        const ox = px * ts + ts / 2 - Math.sin(rot) * 14 - Math.cos(rot) * 10;
        const oy = py * ts + ts / 2 + Math.cos(rot) * 14 - Math.sin(rot) * 10;
        const bob = Math.sin((time || 0) / 260) * 1.5;

        ctx.save();
        ctx.translate(ox, oy + bob);
        ctx.rotate(rot - Math.PI / 2);
        if (comp.id === 'ede') {
            // ED-E Eyebot-Kapsel mit Antennen & Sensor-Auge
            ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
            ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#155e75';
            ctx.strokeStyle = '#a5f3fc';
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath(); ctx.arc(3.2, 0, 1.8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(-2, -4); ctx.lineTo(-7, -7); ctx.moveTo(-2, 4); ctx.lineTo(-7, 7); ctx.stroke();
        } else if (comp.id === 'boone') {
            // Boone Scharfschütze mit Barett & Gewehrlauf
            ctx.fillStyle = '#365314';
            ctx.strokeStyle = '#a3e635';
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#d1d5db'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(1, 2); ctx.lineTo(10, 2); ctx.stroke();
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.arc(1, 0, 3.2, 0, Math.PI * 2); ctx.fill();
        } else {
            // Hundefleisch (Top-Down Hund mit Halsband, spitzen Ohren & Schwanz)
            const wag = Math.sin((time || 0) / 110) * 2.5;
            ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-9, wag); ctx.stroke();
            ctx.fillStyle = '#ca8a04';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.ellipse(-1, 0, 5, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(2, -2.5, 1.6, 5);
            ctx.fillStyle = '#eab308';
            ctx.beginPath(); ctx.arc(5, 0, 2.8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#854d0e';
            ctx.fillRect(3.5, -4, 2, 2); ctx.fillRect(3.5, 2, 2, 2);
        }
        ctx.restore();
    },

    // drawSectorRadar liegt ausgelagert in src/game/game_radar.js

    drawTile: function(ctx,x,y,type) {
        const ts=this.TILE; const px=x*ts; const py=y*ts; const cx=px+ts/2; const cy=py+ts/2;
        const dI=(c,cl,s=20)=>{ctx.font=`bold ${s}px VT323, monospace`;ctx.fillStyle=cl;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(c,cx,cy);};
        switch(type){
            case 'R':
                ctx.save();
                ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(cx, cy+6, 9, 4, 0, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle='#450a0a'; ctx.strokeStyle='#facc15'; ctx.lineWidth=1.5;
                ctx.beginPath(); ctx.arc(cx, cy+1, 8, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                dI('KK','#facc15',11);
                ctx.restore();
                break;
            case 'X':
                ctx.save();
                ctx.fillStyle="rgba(0,0,0,0.52)"; ctx.fillRect(cx-9,cy+5,18,4);
                ctx.fillStyle="#78350f"; ctx.fillRect(cx-10,cy-7,20,13);
                ctx.fillStyle="#b45309"; ctx.fillRect(cx-10,cy-7,20,5);
                ctx.strokeStyle="#facc15"; ctx.lineWidth=1.5; ctx.strokeRect(cx-10,cy-7,20,13);
                ctx.fillStyle="#d97706"; ctx.fillRect(cx-9,cy-6,2,2); ctx.fillRect(cx+7,cy-6,2,2);
                ctx.fillStyle="#fde047"; ctx.fillRect(cx-3,cy-2.5,6,5);
                ctx.fillStyle="#111827"; ctx.fillRect(cx-1,cy-1,2,2.5);
                ctx.restore();
                break;
            case 'B':
                ctx.save();
                ctx.fillStyle="rgba(0,0,0,0.45)"; ctx.fillRect(cx-9,cy+5,18,4);
                ctx.fillStyle="#0f291e"; _roundRectPath(ctx, cx-10, cy-7, 20, 14, 2); ctx.fill();
                ctx.strokeStyle="#39ff14"; ctx.lineWidth=1.5; ctx.stroke();
                ctx.fillStyle="#39ff14"; ctx.fillRect(cx-5,cy-1.5,10,3);
                ctx.fillRect(cx-1.5,cy-4.5,3,9);
                ctx.restore();
                break;
            case 'v':
                ctx.save();
                ctx.fillStyle="#052312"; ctx.fillRect(cx-10,cy-10,20,20);
                ctx.fillStyle="#0f3d21"; ctx.fillRect(cx-8,cy-7,16,3);
                ctx.fillStyle="#166534"; ctx.fillRect(cx-8,cy-2,16,3);
                ctx.strokeStyle="#facc15"; ctx.lineWidth=2; ctx.strokeRect(cx-10,cy-10,20,20);
                dI("▼","#facc15",15);
                ctx.restore();
                break;
            case 'S':
                ctx.save();
                ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(cx-8,cy+6,18,3);
                ctx.fillStyle='#052e16'; ctx.strokeStyle='#39ff14'; ctx.lineWidth=1.5;
                ctx.fillRect(cx-9, cy-7, 18, 14); ctx.strokeRect(cx-9, cy-7, 18, 14);
                ctx.fillStyle='#16a34a'; ctx.fillRect(cx-10, cy-9, 20, 5);
                dI('$','#fde047',12);
                ctx.restore();
                break;
            case 'H':
                ctx.save();
                ctx.fillStyle='#1f2937'; ctx.strokeStyle='#6b7280'; ctx.lineWidth=1.5;
                ctx.beginPath();
                ctx.moveTo(cx-11, cy+8); ctx.lineTo(cx-2, cy-8); ctx.lineTo(cx+3, cy+1); ctx.lineTo(cx+6, cy-4); ctx.lineTo(cx+11, cy+8);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.restore();
                break;
            case 'E':
                ctx.save();
                ctx.fillStyle="#041d1d"; _roundRectPath(ctx, cx-12, cy-8, 24, 16, 2); ctx.fill();
                ctx.strokeStyle="#22d3ee"; ctx.lineWidth=1.8; ctx.stroke();
                dI("EXIT","#67e8f9",11);
                ctx.restore();
                break;
            case 'Q':
                ctx.save();
                ctx.fillStyle='#2a0a0a'; _roundRectPath(ctx,cx-11,cy-10,22,20,3); ctx.fill();
                ctx.strokeStyle='#f59e0b'; ctx.lineWidth=2; ctx.stroke();
                ctx.fillStyle='#f59e0b'; ctx.fillRect(cx-8,cy-8,16,3);
                dI("OB","#fde047",12);
                ctx.restore();
                break;
            case 'P':
                ctx.save();
                ctx.fillStyle='#450a0a'; ctx.strokeStyle='#ef4444'; ctx.lineWidth=1.5;
                ctx.fillRect(cx-8, cy-8, 16, 16); ctx.strokeRect(cx-8, cy-8, 16, 16);
                dI('+','#ef4444',18);
                ctx.restore();
                break;
            case '!':
                ctx.save();
                ctx.fillStyle='rgba(120, 53, 15, 0.55)';
                ctx.strokeStyle='rgba(250, 204, 21, 0.95)'; ctx.lineWidth=1.8;
                _roundRectPath(ctx, px+5, py+5, ts-10, ts-10, 4);
                ctx.fill(); ctx.stroke();
                dI('!','#fde047',18);
                ctx.restore();
                break;
        }
    }
});

function drawCampTile(ctx, ts, x, y, time) {
    const px = x * ts + ts / 2;
    const py = y * ts + ts / 2;
    const t = time || 0;
    const glow = 0.65 + Math.sin(t / 220) * 0.25;

    ctx.save();
    ctx.translate(px, py);

    // Bodenschatten & Abspannleinen
    ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
    if (typeof ctx.ellipse === 'function') {
        ctx.beginPath(); ctx.ellipse(0, ts * 0.25, ts * 0.52, ts * 0.24, 0, 0, Math.PI * 2); ctx.fill();
    } else {
        ctx.fillRect(-ts * 0.45, ts * 0.08, ts * 0.9, ts * 0.34);
    }
    ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-ts * 0.42, ts * 0.28); ctx.lineTo(-ts * 0.54, ts * 0.36);
    ctx.moveTo(ts * 0.42, ts * 0.28); ctx.lineTo(ts * 0.54, ts * 0.36);
    ctx.stroke();

    // Taktisches Ödland-Zelt
    ctx.fillStyle = "#3f6212";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.44);
    ctx.lineTo(ts * 0.44, ts * 0.28);
    ctx.lineTo(-ts * 0.44, ts * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#090f05";
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.10);
    ctx.lineTo(ts * 0.14, ts * 0.28);
    ctx.lineTo(-ts * 0.14, ts * 0.28);
    ctx.closePath();
    ctx.fill();

    // Vorratskiste links & Lagerfeuer mit Steinkreis rechts
    ctx.fillStyle = "#78350f"; ctx.fillRect(-ts * 0.46, ts * 0.12, ts * 0.22, ts * 0.20);
    ctx.fillStyle = "#57534e";
    ctx.beginPath(); ctx.arc(ts * 0.42, ts * 0.28, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(255, 165, 0, ${glow})`;
    ctx.beginPath(); ctx.arc(ts * 0.42, ts * 0.24 + Math.sin(t / 90) * 1.2, 3.2, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
}
