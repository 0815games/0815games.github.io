// [2026-02-22 00:15:00] game_render.js - Flashlight & Day Cycle Overhaul

const BIOME_FLOOR_RGB = {
    wasteland: [34, 29, 24],
    desert: [88, 69, 36],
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

Object.assign(Game, {
    particles: [],
    weatherParticles: [], 

    initCache: function() {
        this.cacheCanvas = document.createElement('canvas');
        this.cacheCanvas.width = this.MAP_W * this.TILE;
        this.cacheCanvas.height = this.MAP_H * this.TILE;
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
                color: type==='blood'?'#d32f2f':(type==='dust'?'#a1887f':'#fff'),
                size: Math.random()*3+1, 
                decay: 0.05
            });
        }
    },

    updateParticles: function() {
        for(let i=this.particles.length-1; i>=0; i--) {
            let p = this.particles[i]; 
            p.x+=p.vx; p.y+=p.vy; p.life-=p.decay;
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
        if(!this.cacheCtx) this.initCache();
        const ctx = this.cacheCtx; 
        if(!ctx) return;
        const map = this.state.currentMap;
        
        ctx.fillStyle = "#0d0d0d"; 
        ctx.fillRect(0, 0, this.cacheCanvas.width, this.cacheCanvas.height); 
        
        if(!map) return;

        const dLvl = this.state?.dungeonLevel || 0;
        let biomeCtx = null;
        if (dLvl <= 0 && this.state?.sector) {
            const sx = Number(this.state.sector.x || 0);
            const sy = Number(this.state.sector.y || 0);
            const wg = typeof WorldGen !== 'undefined' ? WorldGen : null;
            const center = this.state.currentBiome || (wg && wg.getSectorBiome ? wg.getSectorBiome(sx, sy) : 'wasteland');
            biomeCtx = {
                center,
                west: (wg && wg.getSectorBiome && sx > 0) ? wg.getSectorBiome(sx - 1, sy) : center,
                east: (wg && wg.getSectorBiome && sx < 9) ? wg.getSectorBiome(sx + 1, sy) : center,
                north: (wg && wg.getSectorBiome && sy > 0) ? wg.getSectorBiome(sx, sy - 1) : center,
                south: (wg && wg.getSectorBiome && sy < 9) ? wg.getSectorBiome(sx, sy + 1) : center
            };
        }

        for(let y=0; y<this.MAP_H; y++) {
            for(let x=0; x<this.MAP_W; x++) {
                const t = map[y][x];
                this.drawFloorDetail(ctx, x, y, t, biomeCtx);

                if(t === '#') this.drawConnectedWall(ctx, x, y, map);
                else if(t === '^') this.drawMountain(ctx, x, y); 
                else if(t === 'Y') this.drawHighMountain(ctx, x, y); 
                else if(t === '=') this.drawRoad(ctx, x, y); 
                else if(t === '+') this.drawBridge(ctx, x, y); 
                else if(t === 'b' || t === 'p') this.drawWaterSource(ctx, x, y, t);
                else if(t === '~') { 
                    ctx.fillStyle = "#0d47a1"; 
                    ctx.fillRect(x*this.TILE, y*this.TILE, this.TILE, this.TILE); 
                }
            }
        }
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
            if (dt === 'market') color = ((x + y) % 2 === 0) ? "#232a24" : "#1a201b";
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
                ctx.fillStyle = "rgba(120,90,60,0.22)";
                ctx.fillRect(px + rand2 * (ts - 8), py + rand * (ts - 8), 6, 4);
            }
            return;
        }
        if (dt === 'military' || dt === 'tower') {
            ctx.strokeStyle = dt === 'tower' ? "rgba(57,255,20,0.08)" : "rgba(140,180,140,0.1)";
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 1, py + 1, ts - 2, ts - 2);
            if (rand > 0.65) {
                ctx.fillStyle = dt === 'tower' ? "rgba(57,255,20,0.18)" : "rgba(120,150,120,0.2)";
                ctx.fillRect(px + 3, py + 3, 2, 2);
                ctx.fillRect(px + ts - 5, py + ts - 5, 2, 2);
            }
            return;
        }

        // Organische, biomspezifische Terrain-Texturen
        if (type === '"' || dominantBiome === 'forest' || dominantBiome === 'jungle') {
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
                ctx.quadraticCurveTo(px + ts * 0.5, py + ts * (0.2 + rand2 * 0.3), px + ts - 2, py + ts * (0.35 + rand * 0.4));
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
    },

    drawWaterSource: function(ctx, x, y, type) {
        const ts = this.TILE, px = x * ts, py = y * ts;
        ctx.save();
        if(type === 'b') {
            ctx.fillStyle = '#657c6b'; ctx.fillRect(px+ts*.16, py+ts*.38, ts*.68, ts*.42);
            ctx.strokeStyle = '#b6d2a1'; ctx.lineWidth = 2; ctx.strokeRect(px+ts*.16, py+ts*.38, ts*.68, ts*.42);
            ctx.fillStyle = '#63c79d'; ctx.fillRect(px+ts*.25, py+ts*.46, ts*.5, ts*.15);
            ctx.fillStyle = '#bdd9b0'; ctx.fillRect(px+ts*.22, py+ts*.08, ts*.09, ts*.34); ctx.fillRect(px+ts*.69, py+ts*.08, ts*.09, ts*.34); ctx.fillRect(px+ts*.22, py+ts*.08, ts*.56, ts*.08);
        } else {
            ctx.fillStyle = '#306d59'; ctx.beginPath(); ctx.ellipse(px+ts*.5, py+ts*.6, ts*.4, ts*.22, 0, 0, Math.PI*2); ctx.fill();
            ctx.strokeStyle = '#85d7a7'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#c1f4cd'; ctx.fillRect(px+ts*.35, py+ts*.53, ts*.25, ts*.05);
        }
        ctx.restore();
    },

    drawRoad: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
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
    },

    drawBridge: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        ctx.fillStyle = "#0d47a1"; ctx.fillRect(px, py, ts, ts); 
        ctx.fillStyle = "#5d4037"; ctx.fillRect(px + 4, py, ts - 8, ts); 
        ctx.fillStyle = "#3e2723"; 
        for(let i=0; i<ts; i+=5) ctx.fillRect(px+4, py+i, ts-8, 1);
        ctx.fillStyle = "#8d6e63"; 
        ctx.fillRect(px+2, py, 2, ts); ctx.fillRect(px+ts-4, py, 2, ts); 
    },

    drawConnectedWall: function(ctx, x, y, map) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const n = (y > 0) && map[y-1][x] === '#';
        const s = (y < this.MAP_H - 1) && map[y+1][x] === '#';
        const w = (x > 0) && map[y][x-1] === '#';
        const e = (x < this.MAP_W - 1) && map[y][x+1] === '#';
        const dType = (this.state?.dungeonLevel || 0) > 0 ? this.state.dungeonType : null;
        if (dType === 'market') {
            ctx.fillStyle = '#3b2d26'; ctx.fillRect(px, py, ts, ts);
            ctx.fillStyle = '#6b4c3b'; ctx.fillRect(px + 2, py + 2, ts - 4, 4);
            ctx.fillStyle = '#523b2e'; ctx.fillRect(px + 2, py + ts * 0.45, ts - 4, 4);
            ctx.fillStyle = rand > 0.5 ? '#2d7a4f' : '#9b4a2b';
            ctx.fillRect(px + 4, py + 6, 5, 6);
            ctx.fillRect(px + ts - 10, py + ts * 0.55, 6, 5);
            if (!s) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(px, py + ts - 4, ts, 4); }
            return;
        }
        if (dType === 'military') {
            ctx.fillStyle = '#2d3b2e'; ctx.fillRect(px, py, ts, ts);
            ctx.fillStyle = '#1b251c'; ctx.fillRect(px, py + ts - 6, ts, 6);
            ctx.fillStyle = '#567058'; if (!n) ctx.fillRect(px, py, ts, 4);
            ctx.fillStyle = '#6d8a6f'; ctx.fillRect(px + 3, py + 5, 2, 2); ctx.fillRect(px + ts - 5, py + 5, 2, 2);
            return;
        }
        if (dType === 'tower') {
            ctx.fillStyle = '#1a2927'; ctx.fillRect(px, py, ts, ts);
            ctx.fillStyle = '#0f1817'; ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
            if (!n) { ctx.fillStyle = '#2c4743'; ctx.fillRect(px, py, ts, 3); }
            if (rand > 0.55) { ctx.fillStyle = '#22c55e'; ctx.fillRect(px + 4, py + ts * 0.4, ts - 8, 2); }
            return;
        }
        const shade = Math.floor(68 + rand * 24);
        ctx.fillStyle = `rgb(${shade},${shade - 2},${shade - 4})`; ctx.fillRect(px, py, ts, ts);
        if (!s) { ctx.fillStyle = "#262626"; ctx.fillRect(px, py + ts - 7, ts, 7); }
        if (!n) { ctx.fillStyle = "#8a8a86"; ctx.fillRect(px, py, ts, 3); }
        if (!w) { ctx.fillStyle = "#72726e"; ctx.fillRect(px, py, 2, ts); }
        if (!e) { ctx.fillStyle = "#3a3a38"; ctx.fillRect(px + ts - 2, py, 2, ts); }
        ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py + ts * 0.5); ctx.lineTo(px + ts, py + ts * 0.5); ctx.stroke();
        if (rand > 0.4) {
            ctx.strokeStyle = "#181818"; ctx.beginPath(); ctx.moveTo(px + ts * rand, py + ts * 0.2); ctx.lineTo(px + ts * rand + 3, py + ts * 0.65); ctx.stroke();
        }
    },

    drawHighMountain: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.beginPath(); ctx.ellipse(px + ts * 0.52, py + ts * 0.92, ts * 0.48, ts * 0.16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#27292b"; ctx.beginPath(); ctx.moveTo(px - 1, py + ts); ctx.lineTo(px + ts / 2, py - ts * 0.24); ctx.lineTo(px + ts + 1, py + ts); ctx.fill();
        ctx.fillStyle = "#45494d"; ctx.beginPath(); ctx.moveTo(px + ts * 0.18, py + ts); ctx.lineTo(px + ts / 2, py - ts * 0.24); ctx.lineTo(px + ts / 2, py + ts); ctx.fill();
        ctx.fillStyle = "#62676b"; ctx.beginPath(); ctx.moveTo(px + ts / 2, py - ts * 0.24); ctx.lineTo(px + ts * 0.68, py + ts * 0.45); ctx.lineTo(px + ts / 2, py + ts * 0.6); ctx.fill();
        ctx.fillStyle = "#d9e4e8"; ctx.beginPath(); ctx.moveTo(px + ts * 0.37, py + ts * 0.18); ctx.lineTo(px + ts / 2, py - ts * 0.24); ctx.lineTo(px + ts * 0.63, py + ts * 0.18); ctx.lineTo(px + ts * 0.54, py + ts * 0.28); ctx.lineTo(px + ts * 0.45, py + ts * 0.23); ctx.fill();
    },

    drawMountain: function(ctx, x, y) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        ctx.fillStyle = "rgba(0,0,0,0.4)";
        ctx.beginPath(); ctx.ellipse(px + ts * 0.5, py + ts * 0.92, ts * 0.46, ts * 0.14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#2d2a27"; ctx.beginPath(); ctx.moveTo(px, py + ts); ctx.lineTo(px + ts / 2, py + ts * 0.08); ctx.lineTo(px + ts, py + ts); ctx.fill();
        ctx.fillStyle = "#4b453f"; ctx.beginPath(); ctx.moveTo(px + ts * 0.24, py + ts); ctx.lineTo(px + ts / 2, py + ts * 0.08); ctx.lineTo(px + ts * 0.55, py + ts); ctx.fill();
        ctx.fillStyle = (rand > 0.7) ? "#746b62" : "#625a52"; ctx.beginPath(); ctx.moveTo(px + ts / 2, py + ts * 0.08); ctx.lineTo(px + ts * 0.35, py + ts * 0.42); ctx.lineTo(px + ts * 0.65, py + ts * 0.38); ctx.fill();
    },

    drawTree: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        const sway = Math.sin(time / 1000 + x) * 2;
        const biome = this.state?.currentBiome || 'wasteland';
        const isOasis = !!(this.state?.zone && this.state.zone.includes('Arroyo'));

        if (biome === 'desert') {
            // Wüsten-Kaktus / Dornengestrüpp
            ctx.fillStyle = "rgba(0,0,0,0.35)";
            ctx.beginPath(); ctx.ellipse(px + ts / 2, py + ts - 4, ts / 3.5, ts / 7, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = rand > 0.5 ? "#3f6b2e" : "#4d7c36";
            ctx.fillRect(px + ts * 0.44, py + ts * 0.25, ts * 0.14, ts * 0.65);
            ctx.fillRect(px + ts * 0.24, py + ts * 0.42, ts * 0.2, ts * 0.11);
            ctx.fillRect(px + ts * 0.24, py + ts * 0.30, ts * 0.10, ts * 0.18);
            ctx.fillRect(px + ts * 0.58, py + ts * 0.50, ts * 0.18, ts * 0.10);
            ctx.fillRect(px + ts * 0.66, py + ts * 0.36, ts * 0.10, ts * 0.20);
            return;
        }

        ctx.fillStyle = "rgba(0,0,0,0.42)"; ctx.beginPath(); ctx.ellipse(px + ts / 2, py + ts - 4, ts / 2.8, ts / 6, 0, 0, Math.PI * 2); ctx.fill();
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
        ctx.beginPath(); ctx.arc(px + ts / 2 + sway, py + ts * 0.5, ts / 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = mid;
        ctx.beginPath(); ctx.arc(px + ts * 0.42 + sway * 1.2, py + ts * 0.42, ts / 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px + ts * 0.62 + sway * 1.1, py + ts * 0.44, ts / 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hi;
        ctx.beginPath(); ctx.arc(px + ts / 2 + sway * 1.5, py + ts * 0.3, ts / 4.2, 0, Math.PI * 2); ctx.fill();
    },

    drawWater: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        ctx.fillStyle = "#0b3c82"; ctx.fillRect(px, py, ts, ts);
        ctx.fillStyle = "#0f4ea8"; ctx.fillRect(px + 2, py + 2, ts - 4, ts - 4);
        ctx.strokeStyle = "rgba(120, 225, 255, 0.48)"; ctx.lineWidth = 1.2;
        const offset = (time / 120 + x * 9 + y * 5) % ts;
        ctx.beginPath(); ctx.moveTo(px + 2, py + offset); ctx.quadraticCurveTo(px + ts * 0.5, py + offset + 2.5, px + ts - 2, py + offset); ctx.stroke();
        const offset2 = (offset + ts * 0.5) % ts;
        ctx.strokeStyle = "rgba(180, 240, 255, 0.25)";
        ctx.beginPath(); ctx.moveTo(px + 5, py + offset2); ctx.lineTo(px + ts - 5, py + offset2); ctx.stroke();
    },

    drawGrass: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts; const py = y * ts;
        const rand = this.pseudoRand(x, y);
        if(rand < 0.6) return;
        const sway = Math.sin(time / 500 + x * y) * 3;
        const biome = this.state?.currentBiome || 'wasteland';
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

        ctx.save();
        ctx.translate(px, py);

        ctx.fillStyle = "#1a1a1a";
        ctx.beginPath(); ctx.ellipse(0, 0, ts*2.5, ts*2, 0, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = "#2d2d2d"; ctx.fillRect(-ts*1.8, -ts*1.5, ts*0.8, ts*2);
        ctx.fillStyle = "#444"; ctx.fillRect(-ts*1.9, -ts*1.5, ts*1.0, ts*0.3); 
        ctx.fillStyle = "#ffeb3b"; ctx.fillRect(-ts*1.5, -ts*1.2, ts*0.2, ts*0.2); 

        ctx.fillStyle = "#5d4037"; ctx.fillRect(ts*0.8, -ts*0.8, ts*1.5, ts*1.2);
        ctx.fillStyle = "#3e2723"; ctx.fillRect(ts*0.7, -ts*0.9, ts*1.7, ts*0.3); 
        ctx.fillStyle = "#000"; ctx.fillRect(ts*1.2, -ts*0.2, ts*0.4, ts*0.6); 

        const glow = Math.sin(time/200)*0.3 + 0.5;
        ctx.fillStyle = "#1b5e20"; ctx.fillRect(ts*1.5, ts*0.5, ts*0.4, ts*0.6);
        ctx.fillStyle = `rgba(57, 255, 20, ${glow})`;
        ctx.beginPath(); ctx.arc(ts*1.7, ts*0.5, ts*0.3, 0, Math.PI*2); ctx.fill();

        ctx.fillStyle = "#3e2723"; 
        ctx.fillRect(-ts*0.8, -ts*1.2, ts*0.4, ts*1.5); 
        ctx.fillRect(ts*0.4, -ts*1.2, ts*0.4, ts*1.5);  
        
        ctx.fillStyle = "#2d1a11";
        ctx.fillRect(-ts*1.0, -ts*1.0, ts*2.0, ts*0.5); 

        const flicker = Math.sin(time/150)*0.2 + 0.8;
        ctx.fillStyle = `rgba(0, 255, 255, ${flicker})`;
        ctx.shadowBlur = 10; ctx.shadowColor = "#0ff";
        ctx.font = `bold ${ts*0.25}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("RUSTY SPRINGS", 0, -ts*0.75);
        ctx.shadowBlur = 0;

        ctx.restore();
    },

    drawOasis: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;

        ctx.save();
        ctx.translate(px, py);

        // Shimmering oasis water pool
        const ripple = Math.sin((time || 0) / 360) * 1.5;
        ctx.fillStyle = "rgba(8, 145, 178, 0.45)";
        ctx.beginPath(); ctx.ellipse(0, ts * 0.25, ts * 2.4 + ripple, ts * 1.7 + ripple * 0.6, 0, 0, Math.PI * 2); ctx.fill();

        // Hydroponic geodesic dome
        ctx.fillStyle = "rgba(16, 185, 129, 0.28)";
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -ts * 0.2, ts * 1.45, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Dome lattice ribs
        ctx.strokeStyle = "rgba(165, 243, 252, 0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, -ts * 0.2, ts * 0.65, ts * 1.45, 0, Math.PI, 0);
        ctx.moveTo(-ts * 1.45, -ts * 0.2); ctx.lineTo(ts * 1.45, -ts * 0.2);
        ctx.stroke();

        // Palm / greenery silhouettes
        ctx.fillStyle = "#22c55e";
        ctx.beginPath(); ctx.arc(-ts * 1.65, ts * 0.3, ts * 0.45, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ts * 1.65, ts * 0.2, ts * 0.45, 0, Math.PI * 2); ctx.fill();

        const glow = Math.sin((time || 0) / 220) * 0.2 + 0.8;
        ctx.fillStyle = `rgba(34, 211, 238, ${glow})`;
        ctx.shadowBlur = 10; ctx.shadowColor = "#22d3ee";
        ctx.font = `bold ${ts * 0.25}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("OASE NEU-ARROYO", 0, -ts * 1.9);
        ctx.shadowBlur = 0;

        ctx.restore();
    },

    drawCitadel: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;

        ctx.save();
        ctx.translate(px, py);

        // Armored steel platform
        ctx.fillStyle = "#1f2937";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2;
        ctx.fillRect(-ts * 2.1, -ts * 1.6, ts * 4.2, ts * 3.0);
        ctx.strokeRect(-ts * 2.1, -ts * 1.6, ts * 4.2, ts * 3.0);

        // Bastion corner towers
        ctx.fillStyle = "#374151";
        ctx.fillRect(-ts * 2.3, -ts * 1.8, ts * 0.9, ts * 0.9);
        ctx.fillRect(ts * 1.4, -ts * 1.8, ts * 0.9, ts * 0.9);
        ctx.fillRect(-ts * 2.3, ts * 0.7, ts * 0.9, ts * 0.9);
        ctx.fillRect(ts * 1.4, ts * 0.7, ts * 0.9, ts * 0.9);

        // Gate & inner keep
        ctx.fillStyle = "#4b5563";
        ctx.fillRect(-ts * 1.1, -ts * 1.0, ts * 2.2, ts * 1.8);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(-ts * 0.45, ts * 0.1, ts * 0.9, ts * 0.7);

        // Rotating radar sweep on roof
        const sweep = ((time || 0) / 700) % (Math.PI * 2);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, -ts * 0.35, ts * 0.45, sweep, sweep + 1.1);
        ctx.stroke();

        // Amber beacon pulse
        const beacon = Math.sin((time || 0) / 180) * 0.35 + 0.65;
        ctx.fillStyle = `rgba(250, 204, 21, ${beacon})`;
        ctx.beginPath(); ctx.arc(-ts * 1.85, -ts * 1.35, ts * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ts * 1.85, -ts * 1.35, ts * 0.18, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = `rgba(253, 224, 71, ${beacon})`;
        ctx.shadowBlur = 10; ctx.shadowColor = "#facc15";
        ctx.font = `bold ${ts * 0.25}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("STAHL-ZITADELLE", 0, -ts * 2.05);
        ctx.shadowBlur = 0;

        ctx.restore();
    },

    drawGhostTown: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;

        ctx.save();
        ctx.translate(px, py);

        ctx.fillStyle = "#3e3a35";
        ctx.beginPath(); ctx.ellipse(0, 0, ts*2.8, ts*2.2, 0, 0, Math.PI*2); ctx.fill();

        ctx.save(); 
        ctx.translate(-ts*1.8, -ts*1.2);
        ctx.strokeStyle = "#2a1e18"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-10, 25); ctx.lineTo(0, -25); ctx.lineTo(10, 25); ctx.stroke();
        ctx.translate(0, -25);
        ctx.rotate(time / 1000); 
        ctx.fillStyle = "#1a120e";
        ctx.fillRect(-2, -20, 4, 40);
        ctx.fillRect(-20, -2, 40, 4);
        ctx.restore();

        ctx.save(); 
        ctx.translate(ts*1.5, -ts*0.8);
        ctx.fillStyle = "#2d1f18"; ctx.fillRect(-ts*0.8, -ts*0.8, ts*1.6, ts*1.2);
        ctx.fillStyle = "#150d09";
        ctx.beginPath(); ctx.moveTo(-ts, -ts*0.8); ctx.lineTo(-ts*0.2, -ts*1.5); ctx.lineTo(ts*0.8, -ts*0.6); ctx.fill();
        ctx.fillStyle = "#000"; ctx.fillRect(-ts*0.4, -ts*0.2, ts*0.4, ts*0.6); 
        ctx.restore();

        ctx.fillStyle = "#2a1e18";
        ctx.fillRect(ts*1.2, ts*0.8, 3, 12);
        ctx.fillRect(ts*1.0, ts*1.0, 7, 3); 
        ctx.fillRect(ts*1.8, ts*1.2, 3, 10);
        ctx.fillRect(ts*1.6, ts*1.4, 7, 3); 

        ctx.fillStyle = "#2a1e18";
        ctx.fillRect(-ts*0.9, -ts*0.8, ts*1.8, ts*1.2);
        ctx.fillStyle = "#1a120e";
        ctx.beginPath(); ctx.moveTo(-ts*1.1, -ts*0.8); ctx.lineTo(0, -ts*1.4); ctx.lineTo(ts*1.1, -ts*0.8); ctx.fill();

        ctx.fillStyle = "#000";
        ctx.fillRect(-ts*0.6, -ts*0.2, ts*0.3, ts*0.4); 
        ctx.fillRect(ts*0.3, -ts*0.2, ts*0.3, ts*0.4);  
        ctx.fillRect(-ts*0.25, ts*0.1, ts*0.5, ts*0.3); 

        ctx.save();
        ctx.translate(0, -ts*0.6);
        ctx.rotate(0.15);
        ctx.fillStyle = "#111";
        ctx.fillRect(-ts*0.7, -ts*0.2, ts*1.4, ts*0.4);
        ctx.fillStyle = "#555";
        ctx.font = `bold ${ts*0.25}px VT323, monospace`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("HOPELESS", 0, 0);
        ctx.restore();

        const tX = ((time / 20) % (ts * 8)) - ts * 4;
        const bounce = Math.abs(Math.sin(time / 150)) * 10;
        ctx.save();
        ctx.translate(tX, ts*0.8 - bounce);
        ctx.rotate(time / 80);
        ctx.strokeStyle = "#8b7355"; ctx.lineWidth = 1.5;
        ctx.beginPath();
        for(let i=0; i<4; i++) { ctx.rotate(Math.PI/2); ctx.ellipse(0,0, ts*0.25, ts*0.18, 0,0, Math.PI*2); ctx.stroke(); }
        ctx.restore();

        ctx.restore();
    },

    drawVault: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;

        ctx.save();
        ctx.translate(px, py);

        // Gepflasterte Betonplattform & Warnschraffur
        ctx.fillStyle = "rgba(30, 41, 59, 0.72)";
        ctx.fillRect(-ts * 1.35, -ts * 1.1, ts * 2.7, ts * 2.2);
        ctx.strokeStyle = "rgba(234, 179, 8, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.rect(-ts * 1.35, -ts * 1.1, ts * 2.7, ts * 2.2); ctx.stroke();

        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.95, 0, Math.PI*2);
        ctx.fill();
        
        ctx.lineWidth = 3;
        for(let i=0; i<12; i++) {
            ctx.strokeStyle = (i%2 === 0) ? "#eab308" : "#000";
            ctx.beginPath();
            ctx.arc(0, 0, ts * 0.85, (i*Math.PI)/6, ((i+1)*Math.PI)/6);
            ctx.stroke();
        }

        const rot = Math.sin(time / 2000) * 0.5; 
        ctx.rotate(rot);

        ctx.fillStyle = "#4a5568";
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.7, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = "#4a5568";
        for(let i=0; i<8; i++) {
            ctx.save();
            ctx.rotate(i * Math.PI / 4);
            ctx.fillRect(-ts*0.15, -ts*0.85, ts*0.3, ts*0.2);
            ctx.restore();
        }

        ctx.fillStyle = "#2d3748";
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.5, 0, Math.PI * 2);
        ctx.fill();

        const pulse = (Math.sin(time / 300) + 1) / 2; 
        ctx.shadowBlur = 10 + pulse * 15;
        ctx.shadowColor = "#eab308";
        ctx.fillStyle = "#facc15";
        ctx.font = `bold ${ts*0.35}px VT323, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("101", 0, 0);

        ctx.restore();
    },

    drawMarket: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        // Vorplatz mit verblichenen Parkplatz-Linien
        ctx.fillStyle = "#1a1f1b"; ctx.fillRect(-ts*1.25, -ts*1.05, ts*2.5, ts*2.1);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.25)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-ts*0.9, ts*0.7); ctx.lineTo(-ts*0.9, ts*1.0);
        ctx.moveTo(-ts*0.45, ts*0.7); ctx.lineTo(-ts*0.45, ts*1.0);
        ctx.moveTo(ts*0.45, ts*0.7); ctx.lineTo(ts*0.45, ts*1.0);
        ctx.moveTo(ts*0.9, ts*0.7); ctx.lineTo(ts*0.9, ts*1.0);
        ctx.stroke();

        ctx.fillStyle = "#3b3b3b"; ctx.fillRect(-ts*0.9, -ts*0.8, ts*1.8, ts*1.4);
        ctx.fillStyle = "#222"; ctx.fillRect(-ts*0.9, -ts*0.8, ts*1.8, ts*0.2); 
        // Dachluefter
        ctx.fillStyle = "#52525b"; ctx.fillRect(-ts*0.7, -ts*0.15, ts*0.3, ts*0.25); ctx.fillRect(ts*0.4, -ts*0.15, ts*0.3, ts*0.25);
        ctx.fillStyle = "#0a0a0a"; 
        ctx.fillRect(-ts*0.7, -ts*0.2, ts*0.5, ts*0.6);
        ctx.fillRect(ts*0.2, -ts*0.2, ts*0.5, ts*0.6);
        ctx.fillStyle = "#111"; ctx.fillRect(-ts*0.8, -ts*0.6, ts*1.6, ts*0.3);
        const flicker = Math.sin(time/120) > 0 ? "#10b981" : "#064e3b";
        ctx.fillStyle = flicker;
        ctx.font = `bold ${ts*0.2}px VT323, monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("SUPER DUPER", 0, -ts*0.45);
        ctx.restore();
    },

    drawCave: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "#4a4a4a"; ctx.beginPath(); ctx.arc(0, ts*0.4, ts, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#333"; ctx.beginPath(); ctx.arc(ts*0.2, ts*0.4, ts*0.8, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(0, ts*0.4, ts*0.4, Math.PI, 0); ctx.fill();
        const glow = Math.sin(time/300)*0.5 + 0.5;
        ctx.fillStyle = `rgba(0, 255, 255, ${glow})`;
        ctx.beginPath(); ctx.arc(-ts*0.6, 0, 3, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(ts*0.5, ts*0.2, 2, 0, Math.PI*2); ctx.fill();
        ctx.restore();
    },

    drawMilitary: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "#4b5320"; ctx.fillRect(-ts*0.9, -ts*0.8, ts*1.8, ts*1.4); 
        ctx.fillStyle = "#333"; ctx.fillRect(-ts*0.9, -ts*0.8, ts*1.8, ts*0.3); 
        ctx.fillStyle = "#1a1a1a"; ctx.fillRect(-ts*0.3, -ts*0.1, ts*0.6, ts*0.7);
        ctx.fillStyle = "#555"; ctx.fillRect(-ts*0.25, 0, ts*0.2, ts*0.6); 
        ctx.fillRect(ts*0.05, 0, ts*0.2, ts*0.6); 
        ctx.save();
        ctx.translate(0, -ts*0.9);
        ctx.rotate(time/200);
        ctx.fillStyle = "rgba(255, 0, 0, 0.6)";
        ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0, 0, ts, 0, Math.PI/4); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0, 0, ts, Math.PI, Math.PI + Math.PI/4); ctx.fill();
        ctx.fillStyle = "#f00"; ctx.beginPath(); ctx.arc(0,0, 4, 0, Math.PI*2); ctx.fill();
        ctx.restore();
        ctx.restore();
    },

    drawRaider: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "#3e2723"; ctx.fillRect(-ts*0.8, -ts*0.6, ts*1.6, ts);
        ctx.fillStyle = "#5d4037"; 
        ctx.beginPath(); ctx.moveTo(-ts*0.8, -ts*0.6); ctx.lineTo(-ts*0.5, -ts); ctx.lineTo(-ts*0.2, -ts*0.6); ctx.fill();
        ctx.strokeStyle = "#4e342e"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-ts*0.9, ts*0.4); ctx.lineTo(-ts*1.2, -ts*0.2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ts*0.9, ts*0.4); ctx.lineTo(ts*1.2, -ts*0.2); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, -ts*0.2, 4, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = "#111"; ctx.fillRect(ts*0.4, 0, ts*0.3, ts*0.4);
        const fireColors = ["#ef4444", "#f59e0b", "#eab308"];
        ctx.fillStyle = fireColors[Math.floor((time/100) % 3)];
        ctx.beginPath(); ctx.arc(ts*0.55, -2 + Math.sin(time/50)*2, 4, 0, Math.PI*2); ctx.fill();
        ctx.restore();
    },

    drawTower: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "#1f2937"; ctx.fillRect(-ts*0.65, -ts*0.1, ts*1.3, ts*0.7);
        ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-ts*0.35, ts*0.2); ctx.lineTo(0, -ts*0.95); ctx.lineTo(ts*0.35, ts*0.2);
        ctx.moveTo(-ts*0.25, -ts*0.2); ctx.lineTo(ts*0.25, -ts*0.2);
        ctx.moveTo(-ts*0.15, -ts*0.55); ctx.lineTo(ts*0.15, -ts*0.55);
        ctx.stroke();
        const blink = Math.sin(time/240) > 0;
        ctx.fillStyle = blink ? "#39ff14" : "#065f46";
        ctx.shadowBlur = blink ? 12 : 0; ctx.shadowColor = "#39ff14";
        ctx.beginPath(); ctx.arc(0, -ts*0.95, 4, 0, Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
    },

    drawCaravan: function(ctx, x, y, time) {
        const ts = this.TILE; const px = x * ts + ts/2; const py = y * ts + ts/2;
        ctx.save(); ctx.translate(px, py);
        // Wagenkasten & Planendach
        ctx.fillStyle = "#78350f"; ctx.fillRect(-ts*0.48, -ts*0.15, ts*0.96, ts*0.45);
        ctx.fillStyle = "#d97706";
        ctx.beginPath();
        ctx.arc(0, -ts*0.15, ts*0.45, Math.PI, 0);
        ctx.fill();
        // Räder
        ctx.fillStyle = "#111"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.5;
        for (const wx of [-ts*0.3, ts*0.3]) {
            ctx.beginPath(); ctx.arc(wx, ts*0.34, ts*0.14, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        }
        // Schwingende Karawanen-Laterne
        const glow = 0.7 + 0.3 * Math.sin(time / 220);
        ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
        ctx.shadowBlur = 10; ctx.shadowColor = "#facc15";
        ctx.beginPath(); ctx.arc(ts*0.52, -ts*0.05, 3.5, 0, Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.font = "bold 9px VT323, monospace";
        ctx.fillStyle = "#fde047";
        ctx.textAlign = "center";
        ctx.fillText("KARAWANE", 0, -ts*0.72);
        ctx.restore();
    },

    checkLineOfSight: function(x0, y0, x1, y1) {
        let dx = Math.abs(x1-x0); let dy = Math.abs(y1-y0);
        let sx = (x0<x1) ? 1 : -1; let sy = (y0<y1) ? 1 : -1;
        let err = dx-dy; let dist = 0;
        while(true) {
            if(x0===x1 && y0===y1) return true; 
            if(dist > 0) { 
                if(x0>=0 && x0<this.MAP_W && y0>=0 && y0<this.MAP_H) {
                    const t = this.state.currentMap[y0][x0];
                    if(['#', '^', 'Y', 't'].includes(t)) return false; 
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
        const biome = this.state.currentBiome || 'wasteland';
        const px = this.state.player.x * ts;
        const py = this.state.player.y * ts;
        const isGreen = biome === 'forest' || biome === 'jungle' || (this.state.zone && this.state.zone.includes('Arroyo'));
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
        if(!this.ctx || !this.cacheCanvas) return; 
        if(!this.state.currentMap) return;
        
        const ctx = this.ctx; const cvs = ctx.canvas; const time = Date.now();
        if (cvs.clientWidth === 0) return;
        const viewW = cvs.clientWidth; const viewH = cvs.clientHeight;
        
        let targetCamX = (this.state.player.x * this.TILE) - (viewW / 2); 
        let targetCamY = (this.state.player.y * this.TILE) - (viewH / 2); 
        const mapPixelW = this.MAP_W * this.TILE;
        const mapPixelH = this.MAP_H * this.TILE;
        const clampedCamX = viewW >= mapPixelW
            ? -(viewW - mapPixelW) / 2
            : Math.max(0, Math.min(targetCamX, mapPixelW - viewW));
        const clampedCamY = viewH >= mapPixelH
            ? -(viewH - mapPixelH) / 2
            : Math.max(0, Math.min(targetCamY, mapPixelH - viewH));
        
        const lerp = 0.1;
        this.camera.x += (clampedCamX - this.camera.x) * lerp;
        this.camera.y += (clampedCamY - this.camera.y) * lerp;
        
        ctx.fillStyle = "#000"; ctx.fillRect(0, 0, viewW, viewH); 
        ctx.save(); ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y)); 
        
        const startX = Math.max(0, Math.floor(this.camera.x / this.TILE)); 
        const startY = Math.max(0, Math.floor(this.camera.y / this.TILE)); 
        const endX = Math.min(this.MAP_W, Math.floor((this.camera.x + viewW) / this.TILE) + 2); 
        const endY = Math.min(this.MAP_H, Math.floor((this.camera.y + viewH) / this.TILE) + 2); 

        const visibleTiles = [];

        for(let y=startY; y<endY; y++) { 
            for(let x=startX; x<endX; x++) { 
                if(y>=0 && y<this.MAP_H && x>=0 && x<this.MAP_W) { 
                    const dist = Math.sqrt((x-this.state.player.x)**2 + (y-this.state.player.y)**2);
                    if(dist > 10) continue;
                    if(!this.checkLineOfSight(this.state.player.x, this.state.player.y, x, y)) continue;

                    visibleTiles.push({x, y, dist, t: this.state.currentMap[y][x]});

                    ctx.drawImage(this.cacheCanvas, x*this.TILE, y*this.TILE, this.TILE, this.TILE, x*this.TILE, y*this.TILE, this.TILE, this.TILE);
                    
                    const t = this.state.currentMap[y][x]; 
                    if(t === '~') this.drawWater(ctx, x, y, time);
                    else if(t === 't') this.drawTree(ctx, x, y, time);
                    else if(t === '"') this.drawGrass(ctx, x, y, time);
                    else if(t === '.') this.drawGrass(ctx, x, y, time);
                } 
            } 
        } 

        visibleTiles.forEach(tile => {
            if(tile.t === 'V') this.drawVault(ctx, tile.x, tile.y, time);
            if(tile.t === 'C') this.drawCity(ctx, tile.x, tile.y, time);
            if(tile.t === 'O') this.drawOasis(ctx, tile.x, tile.y, time);
            if(tile.t === 'Z') this.drawCitadel(ctx, tile.x, tile.y, time);
            if(tile.t === 'G') this.drawGhostTown(ctx, tile.x, tile.y, time);
            if(tile.t === 'S') this.drawMarket(ctx, tile.x, tile.y, time);
            if(tile.t === 'H') this.drawCave(ctx, tile.x, tile.y, time);
            if(tile.t === 'A') this.drawMilitary(ctx, tile.x, tile.y, time);
            if(tile.t === 'R') this.drawRaider(ctx, tile.x, tile.y, time);
            if(tile.t === 'K') this.drawTower(ctx, tile.x, tile.y, time);
            if(tile.t === 'N') this.drawCaravan(ctx, tile.x, tile.y, time);
            if(['X', '?', '!', 'v', 'E', 'B'].includes(tile.t)) this.drawTile(ctx, tile.x, tile.y, tile.t);
        });

        visibleTiles.forEach(tile => {
            if(tile.t === 'M') this.drawMonster(ctx, tile.x, tile.y, time); 
            if(tile.t === 'W') this.drawWanderer(ctx, tile.x, tile.y, time);
        });

        // Aufgebautes Zelt im aktuellen Sektor auf der Sektorkarte zeichnen
        const campImSektor = this.state.camp && this.state.camp.sector &&
            this.state.camp.sector.x === this.state.sector.x &&
            this.state.camp.sector.y === this.state.sector.y;
        if (campImSektor) {
            drawCampTile(ctx, this.TILE, this.state.camp.x, this.state.camp.y, time);
        }

        // Wolken unter den Spieler legen: er soll sichtbar bleiben, auch
        // wenn er drinsteht.
        this.drawRadClouds(ctx, time);
        if (typeof this.drawAmbientLife === 'function') this.drawAmbientLife(ctx, time);

        this.drawPlayer(ctx); 
        this.drawCompanionOnMap(ctx, time);
        this.drawOtherPlayers(ctx);

        this.updateParticles(); 
        this.drawParticles(ctx);

        visibleTiles.forEach(tile => {
            const opacity = Math.max(0, (tile.dist - 4) / (10 - 4));
            if(opacity > 0) { 
                ctx.fillStyle = `rgba(0,0,0,${opacity})`; 
                ctx.fillRect(tile.x*this.TILE, tile.y*this.TILE, this.TILE, this.TILE); 
            }
        });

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
            for(let i=0; i<spawnRate; i++) {
                if(Math.random() < 0.6) {
                    this.weatherParticles.push({
                        x: this.camera.x + Math.random() * viewW,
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
                p.x += p.vx;
                p.y += p.vy;
                
                if (p.type === 'ash') {
                    p.x += Math.sin(time/1000 + p.y/100) * 0.5;
                    ctx.fillStyle = `rgba(200, 200, 200, ${p.life * 0.5})`;
                    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
                } else if (p.type === 'radstorm') {
                    ctx.fillStyle = `rgba(57, 255, 20, ${p.life * 0.8})`;
                    ctx.fillRect(p.x, p.y, p.size*3, p.size/2); 
                } else if (p.type === 'rain') {
                    ctx.fillStyle = `rgba(100, 200, 255, ${p.life * 0.6})`;
                    ctx.fillRect(p.x, p.y, 1, p.size*5);
                }

                if (p.y > this.camera.y + viewH || p.x > this.camera.x + viewW || p.x < this.camera.x) {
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
            const screenPx = (this.state.player.x * this.TILE + this.TILE/2) - this.camera.x;
            const screenPy = (this.state.player.y * this.TILE + this.TILE/2) - this.camera.y;
            
            // Umgebung verdunkeln, Spieler-Mitte leicht aufhellen
            const ambientGrad = ctx.createRadialGradient(screenPx, screenPy, 30, screenPx, screenPy, 250);
            ambientGrad.addColorStop(0, `rgba(0,0,0,${Math.max(0, darkness - 0.5)})`); 
            ambientGrad.addColorStop(1, `rgba(0,0,0,${darkness})`); 
            
            ctx.fillStyle = ambientGrad;
            ctx.fillRect(0, 0, viewW, viewH);

            // Natürlicher, weicher Taschenlampen-Kegel (innerer Fokus + breites Streulicht)
            ctx.translate(screenPx, screenPy);
            const pRot = this.state.player.rot || 0;
            ctx.rotate(pRot); 
            
            const wideGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 220);
            wideGrad.addColorStop(0, `rgba(210, 255, 200, ${darkness * 0.25})`);
            wideGrad.addColorStop(1, 'rgba(210, 255, 200, 0)');
            ctx.fillStyle = wideGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 220, -Math.PI/2 - Math.PI/3, -Math.PI/2 + Math.PI/3);
            ctx.fill();

            const beamGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 310);
            beamGrad.addColorStop(0, `rgba(255, 255, 200, ${darkness * 0.62})`);
            beamGrad.addColorStop(1, 'rgba(255, 255, 200, 0)');
            
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 310, -Math.PI/2 - Math.PI/5.2, -Math.PI/2 + Math.PI/5.2);
            ctx.fill();
            
            ctx.restore();

            // Warmes Scheinlicht an Lager/Staedten/Karawanen bei Nacht
            if (this.state.camp && this.state.camp.sector && this.state.camp.sector.x === this.state.sector.x && this.state.camp.sector.y === this.state.sector.y) {
                const lcx = (this.state.camp.x * this.TILE + this.TILE / 2) - this.camera.x;
                const lcy = (this.state.camp.y * this.TILE + this.TILE / 2) - this.camera.y;
                if (lcx > -120 && lcx < viewW + 120 && lcy > -120 && lcy < viewH + 120) {
                    const fRad = 90 + Math.sin(time / 140) * 6;
                    const fg = ctx.createRadialGradient(lcx, lcy, 4, lcx, lcy, fRad);
                    fg.addColorStop(0, `rgba(251, 146, 60, ${darkness * 0.45})`);
                    fg.addColorStop(1, 'rgba(251, 146, 60, 0)');
                    ctx.fillStyle = fg;
                    ctx.beginPath(); ctx.arc(lcx, lcy, fRad, 0, Math.PI * 2); ctx.fill();
                }
            }
        }

        // Aktive Zielfuehrung direkt am Spieler auf der Sektorkarte zeigen:
        // nach der Dunkelheit gezeichnet, damit die grüne Pip-Boy-Peilung auch
        // nachts klar sichtbar bleibt.
        if (typeof Navigation !== 'undefined' && typeof Navigation.zeichneSpielerPfeil === 'function' && this.state && this.state.player) {
            const navPx = (this.state.player.x * this.TILE + this.TILE / 2) - this.camera.x;
            const navPy = (this.state.player.y * this.TILE + this.TILE / 2) - this.camera.y;
            Navigation.zeichneSpielerPfeil(ctx, navPx, navPy);
        }

        // Koop-Partner auch nachts als Peilpunkt auf der gemeinsamen Karte sichtbar halten
        if (darkness > 0 && window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function') {
            const partner = window.CoopSession.getPartnerPosition();
            if (partner && Number.isInteger(partner.x) && Number.isInteger(partner.y)) {
                const spx = (partner.x * this.TILE + this.TILE / 2) - this.camera.x;
                const spy = (partner.y * this.TILE + this.TILE / 2) - this.camera.y;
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
            const scx = (this.state.camp.x * this.TILE + this.TILE / 2) - this.camera.x;
            const scy = (this.state.camp.y * this.TILE + this.TILE / 2) - this.camera.y;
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
        ctx.font = "bold 14px VT323, monospace";
        ctx.textAlign = "right";
        ctx.fillText(`ZEIT: ${hours}:${mins}${wTag}`, viewW - 15, 25);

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
    
    // Vault-Ranger Top-Down-Silhouette mit Visier, Schulterpanzer & Pip-Boy-Licht
    drawPlayer: function(ctx) {
        const px = this.state.player.x * this.TILE + this.TILE / 2;
        const py = this.state.player.y * this.TILE + this.TILE / 2;
        const time = Date.now();
        const pulse = 0.55 + Math.sin(time / 320) * 0.25;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((this.state.player.rot || 0) - Math.PI / 2);

        // Dezenter Ortungs-Ring
        ctx.strokeStyle = `rgba(57, 255, 20, ${(pulse * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 11, 0, Math.PI * 2);
        ctx.stroke();

        // Rucksack hinten
        ctx.fillStyle = "#166534";
        ctx.fillRect(-8, -5, 4, 10);

        // Schultern / Vault-Anzug
        ctx.fillStyle = "#15803d";
        ctx.strokeStyle = "#39ff14";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') ctx.roundRect(-5, -8, 9, 16, 3);
        else ctx.rect(-5, -8, 9, 16);
        ctx.fill();
        ctx.stroke();

        // Kopf & Visier nach vorn (+X)
        ctx.fillStyle = "#39ff14";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#39ff14";
        ctx.beginPath();
        ctx.arc(1.5, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.fillRect(3.5, -2.5, 3, 5);

        // Leuchtendes Pip-Boy-Display am linken Arm
        ctx.fillStyle = "#a7ff96";
        ctx.fillRect(-1, -9.5, 4, 2.5);
        ctx.shadowBlur = 0;
        ctx.restore();
    },

    drawOtherPlayers: function(ctx) {
        // Ein Trupppunkt ist bewusst getrennt von globaler Presence: andere
        // Spieler mit gleicher Sektornummer sind nicht in derselben Welt.
        const team=window.CoopTeamPresence;
        if (team && team.isActive()) {
                const p=team.getVisible();
                if (p) {
                    ctx.save(); ctx.fillStyle='#00ffff'; ctx.shadowColor='#00ffff'; ctx.shadowBlur=10;
                    ctx.beginPath(); ctx.arc(p.x*this.TILE+this.TILE/2,p.y*this.TILE+this.TILE/2,7,0,Math.PI*2); ctx.fill(); ctx.restore();
                }
                return;
            }
            const coopPartner = window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function' ? window.CoopSession.getPartnerPosition() : null;
            if (coopPartner && Number.isInteger(coopPartner.x) && Number.isInteger(coopPartner.y)) {
                const px = coopPartner.x * this.TILE + this.TILE / 2;
                const py = coopPartner.y * this.TILE + this.TILE / 2;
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
    drawMonster: function(ctx, x, y, time) {
        const ts = this.TILE;
        const px = x * ts + ts / 2;
        const py = y * ts + ts / 2;
        const seed = this.pseudoRand(x * 7 + 3, y * 13 + 5);
        const dt = (this.state?.dungeonLevel || 0) > 0 ? this.state.dungeonType : null;
        const sc = 1 + Math.sin(time / 220 + x + y) * 0.08;

        // Archetyp anhand Dungeon / Seed bestimmen
        let archetype = 'beast';
        if (dt === 'tower' || dt === 'military') archetype = seed > 0.28 ? 'bot' : 'humanoid';
        else if (dt === 'raider' || dt === 'market') archetype = seed > 0.32 ? 'humanoid' : 'crawler';
        else if (dt === 'cave') archetype = seed > 0.25 ? 'crawler' : 'beast';
        else if (seed > 0.72) archetype = 'bot';
        else if (seed > 0.46) archetype = 'humanoid';
        else if (seed > 0.22) archetype = 'crawler';

        ctx.save();
        ctx.translate(px, py);

        // Gefahren-Bodenring
        ctx.strokeStyle = "rgba(239, 68, 68, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.scale(sc, sc);
        if (archetype === 'bot') {
            // Wachbot / Drohne mit rotem Scanner
            ctx.fillStyle = "#374151";
            ctx.strokeStyle = "#9ca3af";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') ctx.roundRect(-7, -7, 14, 14, 3);
            else ctx.rect(-7, -7, 14, 14);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#ef4444";
            ctx.shadowBlur = 7; ctx.shadowColor = "#ef4444";
            ctx.beginPath(); ctx.arc(0, -1, 3.2, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(-4, -7); ctx.lineTo(-6, -11); ctx.moveTo(4, -7); ctx.lineTo(6, -11); ctx.stroke();
        } else if (archetype === 'humanoid') {
            // Raider / Mutant / Ghul Silhouette
            ctx.fillStyle = "#7f1d1d";
            ctx.strokeStyle = "#f87171";
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.ellipse(0, 1, 8.5, 5.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#dc2626";
            ctx.beginPath(); ctx.arc(0, -2, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.fillRect(-3, -3, 2, 2);
            ctx.fillRect(1, -3, 2, 2);
        } else if (archetype === 'crawler') {
            // Skorpion / Kakerlake / Mirelurk mit Zangen
            ctx.strokeStyle = "#f97316";
            ctx.lineWidth = 1.6;
            for (let side of [-1, 1]) {
                for (let leg = -1; leg <= 1; leg++) {
                    ctx.beginPath();
                    ctx.moveTo(side * 4, leg * 3);
                    ctx.lineTo(side * 10, leg * 4 + Math.sin(time / 120 + leg) * 1.5);
                    ctx.stroke();
                }
            }
            ctx.fillStyle = "#9a3412";
            ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#facc15";
            ctx.fillRect(-2.5, -5, 2, 2); ctx.fillRect(0.5, -5, 2, 2);
        } else {
            // Ödland-Bestie / Hund / Todeskralle
            ctx.fillStyle = "#991b1b";
            ctx.strokeStyle = "#ef4444";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(0, -9); ctx.lineTo(8, 2); ctx.lineTo(5, 8); ctx.lineTo(-5, 8); ctx.lineTo(-8, 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(-3.5, -2, 2.5, 2.5); ctx.fillRect(1, -2, 2.5, 2.5);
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
    drawCompanionOnMap: function(ctx, time) {
        if (!window.CompanionSystem || typeof window.CompanionSystem.getActive !== 'function') return;
        const comp = window.CompanionSystem.getActive(this.state);
        if (!comp || !this.state || !this.state.player) return;
        const ts = this.TILE;
        const rot = this.state.player.rot || 0;
        const ox = this.state.player.x * ts + ts / 2 - Math.sin(rot) * 14 - Math.cos(rot) * 10;
        const oy = this.state.player.y * ts + ts / 2 + Math.cos(rot) * 14 - Math.sin(rot) * 10;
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

    drawSectorRadar: function(ctx, viewW, viewH, time) {
        if (!this.map || !this.map.length || !this.state || !this.state.player || viewW < 300) return;
        if (this.state.inDialog || this.state.showRadar === false) return;
        const size = 76;
        const rx = viewW - size - 14;
        const ry = 36;
        const rcx = rx + size / 2;
        const rcy = ry + size / 2;
        const mw = this.MAP_W || this.map[0].length || 45;
        const mh = this.MAP_H || this.map.length || 45;
        const sx = size / mw;
        const sy = size / mh;

        const danger = (this.state && this.state.sectorDanger)
            || ((typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function' && this.state.sector)
                ? WorldGen.getSectorDanger(this.state.sector.x, this.state.sector.y)
                : { shortLabel: 'LVL 1-2', color: '#39ff14' });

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
        ctx.strokeRect(rx, ry, size, size);

        const exp = this.state.explored || {};
        const secPre = this.state.sector ? `${this.state.sector.x},${this.state.sector.y},` : '';
        const expCount = Object.keys(exp).length;
        const radarSig = `${secPre}|${mw}x${mh}|${expCount}`;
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
                if (this._radarSig !== radarSig || this._radarMapRef !== this.map || nowMs - (this._radarBuiltAt || 0) > 600) {
                    rctx.clearRect(0, 0, size, size);
                    for (let y = 0; y < mh; y++) {
                        const row = this.map[y];
                        if (!row) continue;
                        for (let x = 0; x < mw; x++) {
                            const t = row[x];
                            if (!exp[secPre + x + ',' + y] && !exp[x + ',' + y]) continue;
                            if (t === '#' || t === 'H') {
                                rctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                            } else {
                                rctx.fillStyle = 'rgba(57, 255, 20, 0.08)';
                                rctx.fillRect(x * sx, y * sy, Math.max(1, sx), Math.max(1, sy));
                            }
                            if (t === 'E' || t === 'O') {
                                rctx.fillStyle = '#22d3ee';
                                rctx.fillRect(x * sx - 1, y * sy - 1, 3, 3);
                            } else if (t === 'C' || t === 'V' || t === 'Z' || t === 'S' || t === 'N') {
                                rctx.fillStyle = '#eab308';
                                rctx.fillRect(x * sx - 1, y * sy - 1, 3, 3);
                            } else if (t === 'W') {
                                rctx.fillStyle = '#4fc3f7';
                                rctx.fillRect(x * sx, y * sy, 2.2, 2.2);
                            } else if (t === 'X' || t === 'B' || t === '?') {
                                rctx.fillStyle = '#f472b6';
                                rctx.fillRect(x * sx, y * sy, 2, 2);
                            }
                        }
                    }
                    this._radarSig = radarSig;
                    this._radarMapRef = this.map;
                    this._radarBuiltAt = nowMs;
                }
                ctx.drawImage(this._radarCanvas, rx, ry);
                drewCachedRadar = true;
            }
        }
        if (!drewCachedRadar) {
            for (let y = 0; y < mh; y++) {
                const row = this.map[y];
                if (!row) continue;
                for (let x = 0; x < mw; x++) {
                    const t = row[x];
                    if (!exp[secPre + x + ',' + y] && !exp[x + ',' + y]) continue;
                    if (t === '#' || t === 'H') {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1.2, sx), Math.max(1.2, sy));
                    } else {
                        ctx.fillStyle = 'rgba(57, 255, 20, 0.08)';
                        ctx.fillRect(rx + x * sx, ry + y * sy, Math.max(1, sx), Math.max(1, sy));
                    }
                    if (t === 'E' || t === 'O') {
                        ctx.fillStyle = '#22d3ee';
                        ctx.fillRect(rx + x * sx - 1, ry + y * sy - 1, 3, 3);
                    } else if (t === 'C' || t === 'V' || t === 'Z' || t === 'S' || t === 'N') {
                        ctx.fillStyle = '#eab308';
                        ctx.fillRect(rx + x * sx - 1, ry + y * sy - 1, 3, 3);
                    } else if (t === 'W') {
                        ctx.fillStyle = '#4fc3f7';
                        ctx.fillRect(rx + x * sx, ry + y * sy, 2.2, 2.2);
                    } else if (t === 'X' || t === 'B' || t === '?') {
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

        const pPulse = 2.2 + Math.sin((time || 0) / 220) * 0.6;
        ctx.fillStyle = '#39ff14';
        ctx.beginPath();
        ctx.arc(rx + this.state.player.x * sx, ry + this.state.player.y * sy, pPulse, 0, Math.PI * 2);
        ctx.fill();

        // N-Anzeige oben & Danger-Tag unten
        ctx.fillStyle = 'rgba(57, 255, 20, 0.65)';
        ctx.font = 'bold 9px VT323, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('N', rcx, ry + 8);

        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(rx + 1, ry + size - 11, size - 2, 10);
        ctx.fillStyle = danger.color || 'rgba(57, 255, 20, 0.85)';
        ctx.font = 'bold 10px VT323, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(danger.shortLabel || 'RADAR', rx + 3, ry + size - 2);
        ctx.restore();
    },

    drawTile: function(ctx,x,y,type) {
        const ts=this.TILE; const px=x*ts; const py=y*ts; const cx=px+ts/2; const cy=py+ts/2;
        const dI=(c,cl,s=20)=>{ctx.font=`bold ${s}px VT323, monospace`;ctx.fillStyle=cl;ctx.textAlign="center";ctx.textBaseline="middle";ctx.shadowColor=cl;ctx.shadowBlur=5;ctx.fillText(c,cx,cy);ctx.shadowBlur=0;};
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
                ctx.fillStyle="rgba(0,0,0,0.5)"; ctx.fillRect(cx-8,cy+5,18,4);
                ctx.fillStyle="#7c3a0f"; ctx.fillRect(cx-10,cy-7,20,13);
                ctx.fillStyle="#9a4b16"; ctx.fillRect(cx-10,cy-7,20,5);
                ctx.strokeStyle="#ffd700"; ctx.lineWidth=1.5; ctx.strokeRect(cx-10,cy-7,20,13);
                ctx.fillStyle="#fde047"; ctx.fillRect(cx-2.5,cy-2,5,4);
                ctx.restore();
                break;
            case 'B':
                ctx.save();
                ctx.fillStyle="rgba(0,0,0,0.45)"; ctx.fillRect(cx-8,cy+5,18,4);
                ctx.fillStyle="#18311b"; ctx.fillRect(cx-9,cy-6,18,12);
                ctx.strokeStyle="#39ff14"; ctx.lineWidth=1.5; ctx.strokeRect(cx-9,cy-6,18,12);
                ctx.fillStyle="#39ff14"; ctx.fillRect(cx-5,cy-1.5,10,3);
                ctx.fillRect(cx-1.5,cy-4.5,3,9);
                ctx.restore();
                break;
            case 'v':
                ctx.save();
                ctx.fillStyle="#052312"; ctx.fillRect(cx-10,cy-10,20,20);
                ctx.strokeStyle="#facc15"; ctx.lineWidth=2; ctx.strokeRect(cx-10,cy-10,20,20);
                dI("▼","#facc15",17);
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
                ctx.fillStyle="#041d1d"; ctx.fillRect(cx-12,cy-8,24,16);
                ctx.strokeStyle="#22d3ee"; ctx.lineWidth=1.8; ctx.strokeRect(cx-12,cy-8,24,16);
                dI("EXIT","#67e8f9",11);
                ctx.restore();
                break;
            case 'P':
                ctx.save();
                ctx.fillStyle='#450a0a'; ctx.strokeStyle='#ef4444'; ctx.lineWidth=1.5;
                ctx.fillRect(cx-8, cy-8, 16, 16); ctx.strokeRect(cx-8, cy-8, 16, 16);
                dI('+','#ef4444',18);
                ctx.restore();
                break;
            case '?':
                ctx.save();
                ctx.fillStyle='rgba(88, 28, 135, 0.35)';
                ctx.strokeStyle='rgba(232, 121, 249, 0.85)'; ctx.lineWidth=1.5;
                ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                dI('?','#f0abfc',17);
                ctx.restore();
                break;
            case '!':
                ctx.save();
                ctx.fillStyle='rgba(120, 53, 15, 0.55)';
                ctx.strokeStyle='rgba(250, 204, 21, 0.95)'; ctx.lineWidth=1.8;
                ctx.beginPath(); ctx.roundRect ? ctx.roundRect(px+5, py+5, ts-10, ts-10, 4) : ctx.rect(px+5, py+5, ts-10, ts-10);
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
    const glow = 0.65 + Math.sin(time / 220) * 0.25;

    ctx.save();
    ctx.translate(px, py);

    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, ts * 0.25, ts * 0.48, ts * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#4d7c0f";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.42);
    ctx.lineTo(ts * 0.42, ts * 0.28);
    ctx.lineTo(-ts * 0.42, ts * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#090f05";
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.08);
    ctx.lineTo(ts * 0.14, ts * 0.28);
    ctx.lineTo(-ts * 0.14, ts * 0.28);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(255, 165, 0, ${glow})`;
    ctx.beginPath();
    ctx.arc(ts * 0.42, ts * 0.26, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}
