// Pip-Boy 3003 — Gemeinsame Paletten, Farb-/Stil-Helfer & Basis-Geometrien für alle 3D-Bühnen
import * as THREE from 'three';
import { getPbrSurfaceMaps, applyWaterWaveShader, applyFoliageWindShader } from './gfx_pipeline.js';

export const BIOME_PALETTES = {
    wasteland: { floor: 0x455336, floorAlt: 0x56623d, patchLight: 0x6f6847, patchDark: 0x333c29, hill: 0x68724b, rock: 0x6a645a, tree: 0x3d6b38, floraA: 0x6d8c3a, floraB: 0xa18842, accent: 0xeab308, plinth: 0x3b2f26, skyDay: 0x203229, skyDusk: 0x2e231e, skyNight: 0x07100c },
    desert:    { floor: 0xa3824d, floorAlt: 0xb6935a, patchLight: 0xc9a86b, patchDark: 0x7b5d36, hill: 0xbf9d61, rock: 0x8a6b48, tree: 0x4f8640, floraA: 0x9b8e46, floraB: 0x5c8c42, accent: 0xf59e0b, plinth: 0x573f28, skyDay: 0x4a3b28, skyDusk: 0x47281e, skyNight: 0x0b0b12 },
    forest:    { floor: 0x315c2d, floorAlt: 0x3f6e37, patchLight: 0x52803e, patchDark: 0x234222, hill: 0x527d43, rock: 0x626b60, tree: 0x2e853c, floraA: 0x459442, floraB: 0x73a942, accent: 0xfde047, plinth: 0x352b21, skyDay: 0x1b372c, skyDusk: 0x25282c, skyNight: 0x05100c },
    jungle:    { floor: 0x235232, floorAlt: 0x2f663f, patchLight: 0x3d7d4a, patchDark: 0x183924, hill: 0x3f754a, rock: 0x4e5c52, tree: 0x1f8e50, floraA: 0x2da158, floraB: 0x65a30d, accent: 0x22d3ee, plinth: 0x28211b, skyDay: 0x15352d, skyDusk: 0x1e252e, skyNight: 0x040d0c },
    swamp:     { floor: 0x2e4836, floorAlt: 0x3a5741, patchLight: 0x4b633c, patchDark: 0x1f3025, hill: 0x48624b, rock: 0x505952, tree: 0x366941, floraA: 0x4d7c38, floraB: 0x84cc16, accent: 0xa3e635, plinth: 0x242823, skyDay: 0x1c2b26, skyDusk: 0x202227, skyNight: 0x050b0a },
    mountain:  { floor: 0x4c5650, floorAlt: 0x5a645d, patchLight: 0x707973, patchDark: 0x3a413d, hill: 0x6b756c, rock: 0x798286, tree: 0x2f703f, floraA: 0x51784f, floraB: 0x88967c, accent: 0xe0f2fe, plinth: 0x363b3e, skyDay: 0x25323c, skyDusk: 0x2e2733, skyNight: 0x070b12 },
    city:      { floor: 0x404646, floorAlt: 0x4d5352, patchLight: 0x606460, patchDark: 0x2f3334, hill: 0x5c635f, rock: 0x666b70, tree: 0x4b613c, floraA: 0x5f7344, floraB: 0x78716c, accent: 0xf97316, plinth: 0x2d3033, skyDay: 0x242c2a, skyDusk: 0x2c2224, skyNight: 0x070a0b },
    glassed_crater: { floor: 0x573b24, floorAlt: 0x6e4726, patchLight: 0x8a6034, patchDark: 0x382417, hill: 0x7a512a, rock: 0x4b3b34, tree: 0x4d4329, floraA: 0x9a6b2f, floraB: 0xf59e0b, accent: 0x22d3ee, plinth: 0x3b2316, skyDay: 0x4b2b18, skyDusk: 0x5c2614, skyNight: 0x100807 },
    flooded_valley: { floor: 0x2b4145, floorAlt: 0x395358, patchLight: 0x4a6368, patchDark: 0x1d2d30, hill: 0x44565a, rock: 0x5d534a, tree: 0x3b5944, floraA: 0x4d7362, floraB: 0x8c5a32, accent: 0x38bdf8, plinth: 0x233136, skyDay: 0x1a3038, skyDusk: 0x222936, skyNight: 0x050b10 }
};

export function pseudoRand(x, y) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
}

export function hashMapStrings(map) {
    if (!Array.isArray(map)) return '0';
    let h = 2166136261;
    for (let y = 0; y < map.length; y++) {
        const row = map[y];
        if (!row) continue;
        if (typeof row === 'string') {
            for (let x = 0; x < row.length; x++) {
                let code = row.charCodeAt(x);
                if (code === 77 || code === 87 || code === 78) code = 46; // 'M','W','N' -> '.'
                h ^= code;
                h = Math.imul(h, 16777619);
            }
        } else {
            for (let x = 0; x < row.length; x++) {
                const ch = String(row[x] || '');
                let code = ch.charCodeAt(0) || 0;
                if (code === 77 || code === 87 || code === 78) code = 46; // 'M','W','N' -> '.'
                h ^= code;
                h = Math.imul(h, 16777619);
            }
        }
    }
    return (h >>> 0).toString(36);
}

export function getBiomePalette(biome) {
    return BIOME_PALETTES[biome] || BIOME_PALETTES.wasteland;
}

export function blendHexColors(hexA, hexB, t) {
    const k = Math.max(0, Math.min(1, Number(t) || 0));
    const rA = (hexA >> 16) & 255, gA = (hexA >> 8) & 255, bA = hexA & 255;
    const rB = (hexB >> 16) & 255, gB = (hexB >> 8) & 255, bB = hexB & 255;
    const r = Math.round(rA + (rB - rA) * k);
    const g = Math.round(gA + (gB - gA) * k);
    const b = Math.round(bA + (bB - bA) * k);
    return (r << 16) | (g << 8) | b;
}

export function isTileKnown(state, x, y, mw, mh, expGrid) {
    if (!state) return false;
    if (state.inCityHub) {
        if (state.inCityHub !== 'ghost_city') return true;
        return Boolean(expGrid && expGrid[y * mw + x] && expGrid[y * mw + x] !== ' ');
    }
    if (!state.explored) return false;
    if (expGrid && expGrid[y * mw + x] && expGrid[y * mw + x] !== ' ') return true;
    const secPre = (state.sector && !(state.dungeonLevel > 0))
        ? `${state.sector.x},${state.sector.y}:`
        : '';
    return Boolean(state.explored[secPre + x + ',' + y] || state.explored[x + ',' + y]);
}

export function getArmorColors(state) {
    const armorId = String(state?.equip?.body?.id || state?.equip?.armor?.id || '').toLowerCase();
    if (armorId.includes('power_armor_t51') || armorId.includes('t51')) return { torso: 0x94a3b8, accent: 0x38bdf8, trim: 0x334155, isPower: true, style: 'power_t51' };
    if (armorId.includes('power')) return { torso: 0x64748b, accent: 0x38bdf8, trim: 0x334155, isPower: true, style: 'power' };
    if (armorId.includes('synth')) return { torso: 0xe2e8f0, accent: 0x22d3ee, trim: 0x475569, isPower: false, style: 'synth' };
    if (armorId.includes('ranger') || armorId.includes('arroyo_coat')) return { torso: 0x78350f, accent: 0xef4444, trim: 0x451a03, isPower: false, style: 'ranger' };
    if (armorId.includes('combat')) return { torso: 0x3f6212, accent: 0x39ff14, trim: 0x1a2e05, isPower: false, style: 'combat' };
    if (armorId.includes('metal')) return { torso: 0x71717a, accent: 0xe2e8f0, trim: 0x27272a, isPower: false, style: 'metal' };
    if (armorId.includes('raider')) return { torso: 0x57534e, accent: 0xdc2626, trim: 0x292524, isPower: false, style: 'raider' };
    if (armorId.includes('hazmat')) return { torso: 0xeab308, accent: 0x1f2937, trim: 0xa16207, isPower: false, style: 'hazmat' };
    if (armorId.includes('leather')) return { torso: 0x78350f, accent: 0xd97706, trim: 0x451a03, isPower: false, style: 'leather' };
    if (armorId.includes('vault_officer')) return { torso: 0x1e3a8a, accent: 0xfacc15, trim: 0x0f172a, isPower: false, style: 'vault_armored' };
    if (armorId.includes('vault_armored')) return { torso: 0x1d4ed8, accent: 0xfacc15, trim: 0x78350f, isPower: false, style: 'vault_armored' };
    return { torso: 0x2563eb, accent: 0xfacc15, trim: 0x1e3a8a, isPower: false, style: 'vault' };
}

export function getWeaponStyle(state) {
    const w = state?.equip?.weapon;
    if (!w) return { kind: 'fists', col: 0x94a3b8, glow: 0x000000 };
    const id = String(w.id || '').toLowerCase();
    if (id === 'fists' || id.includes('knuckle') || id.includes('power_fist')) return { kind: 'fists', col: 0x94a3b8, glow: id.includes('power') ? 0x38bdf8 : 0x000000 };
    if (id.includes('flamer') || id.includes('flame') || id.includes('incinerator')) return { kind: 'flame', col: id.includes('mycelia') ? 0x15803d : 0xb91c1c, glow: id.includes('mycelia') ? 0x84cc16 : 0xf97316 };
    if (id.includes('minigun') || id.includes('gatling') || id.includes('fatman') || id.includes('missile') || id.includes('launcher')) return { kind: 'heavy', col: 0x334155, glow: 0xfacc15 };
    if (id.includes('plasma') || id.includes('alien')) return { kind: 'energy', col: 0x334155, glow: 0x39ff14 };
    if (id.includes('railgun')) return { kind: 'energy', col: 0x1e293b, glow: 0xfacc15 };
    if (id.includes('laser') || id.includes('gauss') || id.includes('chrono')) return { kind: 'energy', col: 0x475569, glow: 0x22d3ee };
    if (w.ammoType) {
        if (id.includes('warden')) return { kind: 'pistol', col: 0x1e293b, glow: 0x22d3ee };
        if (id.includes('rifle') || id.includes('sniper') || id.includes('shotgun')) {
            return { kind: 'rifle', col: 0x3f3f46, glow: 0x000000 };
        }
        return { kind: 'pistol', col: 0x52525b, glow: 0x000000 };
    }
    return { kind: 'melee', col: 0x9ca3af, glow: 0x000000 };
}

export function getWeatherParticleColor(kind) {
    if (kind === 'radstorm') return 0x84cc16;
    if (kind === 'rain') return 0x67e8f9;
    if (kind === 'sandstorm') return 0xfbbf24;
    if (kind === 'ash') return 0xfb923c;
    if (kind === 'snow') return 0xf8fafc;
    if (kind === 'spores') return 0x6ee7b7;
    return 0xa7f3d0;
}

export function resolveEnemyArchId(enemy) {
    if (!enemy) return 'raider';
    if (enemy.id) return String(enemy.id);
    const n = String(enemy.name || '').toLowerCase();
    if (n.includes('kakerlake') || n.includes('roach')) return 'radRoach';
    if (n.includes('blähfliege') || n.includes('bloatfly')) return 'bloatfly';
    if (n.includes('cazador')) return 'cazador';
    if (n.includes('skorpion') || n.includes('scorp')) return 'radScorpion';
    if (n.includes('mirelurk')) return 'mirelurk';
    if (n.includes('todeskralle') || n.includes('deathclaw')) return 'deathclaw';
    if (n.includes('sporen-mutter') || n.includes('pilz-koloss')) return 'sporeBrute';
    if (n.includes('sporen')) return 'sporeCarrier';
    if (n.includes('chrono')) return 'chronoDrone';
    if (n.includes('phasen-ghul') || n.includes('phase')) return 'phaseGhoul';
    if (n.includes('vault-sicherheits') || n.includes('vault guard')) return 'vaultGuard';
    if (n.includes('prime-automaton') || n.includes('prime')) return 'primeAutomaton';
    if (n.includes('wachbot') || n.includes('sentry')) return 'sentryBot';
    if (n.includes('protectron')) return 'protectron';
    if (n.includes('supermutant')) return 'superMutant';
    if (n.includes('rost') || n.includes('rust')) return 'rustMutant';
    if (n.includes('ghul') || n.includes('ghoul')) return 'ghoul';
    if (n.includes('yao guai')) return 'yaoGuai';
    if (n.includes('gecko')) return 'gecko';
    if (n.includes('nachtpirscher') || n.includes('nightstalker')) return 'nightstalker';
    if (n.includes('schlinger') || n.includes('gulper')) return 'gulper';
    if (n.includes('zentaur') || n.includes('centaur')) return 'centaur';
    if (n.includes('hund') || n.includes('dog')) return 'wildDog';
    if (n.includes('maulwurf') || n.includes('mole')) return 'moleRat';
    if (n.includes('söldner') || n.includes('gunner')) return 'gunner';
    return 'raider';
}

export function createProceduralTexture(drawFn, w = 64, h = 64, repeatX = 1, repeatY = 1) {
    if (typeof document === 'undefined' || typeof drawFn !== 'function') return null;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(String(navigator.userAgent || ''))) return null;
    try {
        const cvs = document.createElement('canvas');
        cvs.width = w;
        cvs.height = h;
        const ctx = cvs.getContext ? cvs.getContext('2d') : null;
        if (!ctx) return null;
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(cvs);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
    } catch (_e) {
        return null;
    }
}

export function createTerminalCrtTexture() {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#031509';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#166534';
        ctx.fillRect(0, 0, w, 10);
        ctx.fillStyle = '#39ff14';
        ctx.fillRect(4, 3, w * 0.55, 4);
        for (let y = 14; y < h - 4; y += 6) {
            const len = 14 + ((y * 17) % (w - 22));
            ctx.fillStyle = (y % 12 === 2) ? '#86efac' : '#22c55e';
            ctx.fillRect(5, y, len, 2);
            if (y % 18 === 2) {
                ctx.fillStyle = '#15803d';
                ctx.fillRect(w - 18, y, 12, 2);
            }
        }
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        for (let y = 0; y < h; y += 2) ctx.fillRect(0, y, w, 1);
    }, 64, 64, 1, 1);
}

export function createDicePipTexture(pips = 1) {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, w - 4, h - 4);
        const coords = {
            1: [[0.5, 0.5]],
            2: [[0.28, 0.28], [0.72, 0.72]],
            3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
            4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
            5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
            6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
        }[Math.max(1, Math.min(6, pips))] || [[0.5, 0.5]];
        ctx.fillStyle = pips === 1 ? '#b91c1c' : '#1c1917';
        for (const [px, py] of coords) {
            ctx.beginPath();
            ctx.arc(px * w, py * h, w * 0.1, 0, Math.PI * 2);
            ctx.fill();
        }
    }, 64, 64, 1, 1);
}

export function createVaultNumberTexture(label = '101') {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(label || '101'), w / 2, h / 2 + 1);
    }, 64, 64, 1, 1);
}

export function createHazardStripeTexture() {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#18181b';
        for (let i = -h; i < w + h; i += 16) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 8, 0);
            ctx.lineTo(i - h + 8, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
    }, 64, 64, 1, 1);
}

export function createDialScaleTexture() {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#92400e';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fef3c7';
        for (let x = 3; x < w; x += 6) {
            const tall = ((x - 3) % 12 === 0);
            ctx.fillRect(x, tall ? 4 : 12, 2, tall ? h - 8 : h - 24);
        }
    }, 64, 64, 1, 1);
}

export function createCircuitBoardTexture(isGold = false) {
    return createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = isGold ? '#0f172a' : '#14532d';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = isGold ? '#facc15' : '#4ade80';
        ctx.lineWidth = 2;
        for (let i = 8; i < w; i += 14) {
            ctx.beginPath();
            ctx.moveTo(4, i);
            ctx.lineTo(w - 14, i);
            ctx.lineTo(w - 6, Math.min(h - 4, i + 8));
            ctx.stroke();
        }
        ctx.fillStyle = isGold ? '#eab308' : '#d97706';
        for (let x = 10; x < w - 8; x += 16) {
            ctx.fillRect(x, 6, 4, 4);
            ctx.fillRect(x, h - 10, 4, 4);
        }
    }, 64, 64, 1, 1);
}

export function createSharedAssets() {
    const roadTex = createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#363a3f';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 420; i++) {
            const x = (i * 41 + (i % 7) * 5) % w;
            const y = (i * 73 + (i % 11) * 3) % h;
            ctx.fillStyle = (i & 1) ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.16)';
            ctx.fillRect(x, y, 2, 2);
        }
        // Ölflecken & Flickstellen
        ctx.fillStyle = 'rgba(15,23,42,0.22)';
        ctx.beginPath(); ctx.ellipse(36, 42, 16, 10, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(92, 88, 13, 8, -0.3, 0, Math.PI * 2); ctx.fill();
        // Verwitterte Asphaltrisse
        ctx.strokeStyle = 'rgba(10,14,20,0.58)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(12, 18); ctx.lineTo(42, 46); ctx.lineTo(68, 38); ctx.lineTo(88, 62);
        ctx.moveTo(28, 96); ctx.lineTo(62, 108); ctx.lineTo(104, 92);
        ctx.moveTo(78, 14); ctx.lineTo(96, 36);
        ctx.stroke();
    }, 128, 128, 1, 1);

    const wallTex = createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#585f66';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 16) {
            const off = (y % 32 === 0) ? 0 : 16;
            for (let x = off; x < w; x += 32) {
                const shade = ((x * 7 + y * 13) % 18) - 9;
                ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade * 0.008})` : `rgba(0,0,0,${-shade * 0.012})`;
                ctx.fillRect(x + 1, y + 1, 30, 14);
            }
        }
        ctx.strokeStyle = 'rgba(12,18,28,0.42)';
        ctx.lineWidth = 1.5;
        for (let y = 0; y < h; y += 16) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            const off = (y % 32 === 0) ? 0 : 16;
            for (let x = off; x < w; x += 32) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 16); ctx.stroke();
            }
        }
        // Ruß & Witterungsstreifen
        ctx.fillStyle = 'rgba(10,10,12,0.16)';
        ctx.fillRect(18, 0, 12, 54);
        ctx.fillRect(84, 48, 14, 72);
    }, 128, 128, 1, 1);

    const waterTex = createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#0c6882';
        ctx.fillRect(0, 0, w, h);
        for (let y = 10; y < h; y += 16) {
            ctx.strokeStyle = (y & 16) ? 'rgba(125,211,252,0.34)' : 'rgba(56,189,248,0.22)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.quadraticCurveTo(w * 0.25, y - 6, w * 0.5, y);
            ctx.quadraticCurveTo(w * 0.75, y + 6, w, y);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(224,242,254,0.18)';
        for (let i = 0; i < 40; i++) {
            ctx.fillRect((i * 37) % w, (i * 53) % h, 3, 1);
        }
    }, 128, 128, 1, 1);

    const woodTex = createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#754932';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(30,15,5,0.24)';
        for (let y = 6; y < h; y += 12) ctx.fillRect(0, y, w, 2);
        ctx.strokeStyle = 'rgba(20,10,4,0.22)';
        ctx.lineWidth = 1;
        for (let y = 3; y < h; y += 12) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.bezierCurveTo(w * 0.3, y - 3, w * 0.7, y + 3, w, y);
            ctx.stroke();
        }
        // Nagelköpfe an Plankenstößen
        ctx.fillStyle = 'rgba(15,23,42,0.55)';
        for (let y = 12; y < h; y += 24) {
            ctx.fillRect(8, y - 3, 2, 2);
            ctx.fillRect(w - 12, y - 3, 2, 2);
        }
    }, 128, 128, 1, 1);

    const rustTex = createProceduralTexture((ctx, w, h) => {
        ctx.fillStyle = '#683822';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 110; i++) {
            ctx.fillStyle = (i & 1) ? 'rgba(194,65,12,0.30)' : 'rgba(24,20,18,0.28)';
            ctx.fillRect((i * 29) % w, (i * 47) % h, 8, 5);
        }
        // Blechnähte & Nieten
        ctx.strokeStyle = 'rgba(24,18,14,0.45)';
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = 'rgba(203,213,225,0.28)';
        for (let p = 12; p < w; p += 20) {
            ctx.fillRect(p, 8, 2, 2);
            ctx.fillRect(p, h - 10, 2, 2);
        }
    }, 128, 128, 1, 1);

    const pbr = getPbrSurfaceMaps();
    const waterMat = new THREE.MeshStandardMaterial({
        color: 0x0e7490,
        map: waterTex,
        bumpMap: pbr.waterWaveBump,
        bumpScale: 0.032,
        emissive: 0x083344,
        emissiveIntensity: 0.45,
        roughness: 0.14,
        metalness: 0.34,
        transparent: true,
        opacity: 0.86
    });
    applyWaterWaveShader(waterMat);

    const reedMat = new THREE.MeshStandardMaterial({ color: 0x5c7c32, roughness: 0.88, flatShading: true });
    applyFoliageWindShader(reedMat);

    return {
        geo: {
            box1: new THREE.BoxGeometry(0.98, 1, 0.98),
            hillTop: new THREE.BoxGeometry(0.99, 0.62, 0.99),
            roadFlat: new THREE.BoxGeometry(0.94, 0.08, 0.94),
            waterTile: new THREE.BoxGeometry(1.0, 0.24, 1.0),
            bridgeDeck: new THREE.BoxGeometry(0.88, 0.14, 0.96),
            bridgePost: new THREE.BoxGeometry(0.10, 0.38, 0.10),
            bridgeRail: new THREE.BoxGeometry(0.07, 0.07, 0.96),
            bridgePlank: new THREE.BoxGeometry(0.86, 0.04, 0.18),
            roadStripe: new THREE.BoxGeometry(0.09, 0.024, 0.36),
            milestone: new THREE.BoxGeometry(0.10, 0.24, 0.08),
            lilyPad: new THREE.CylinderGeometry(0.14, 0.14, 0.025, 6),
            wallBlock: new THREE.BoxGeometry(0.92, 1.35, 0.92),
            ruinWindow: new THREE.BoxGeometry(0.32, 0.24, 0.94),
            ruinSlab: new THREE.DodecahedronGeometry(0.20, 0),
            rebarRod: new THREE.CylinderGeometry(0.016, 0.016, 0.38, 5),
            rockPass: new THREE.CylinderGeometry(0.45, 0.56, 1.04, 6),
            rockPeak: new THREE.CylinderGeometry(0.38, 0.54, 1.54, 6),
            rockSpur: new THREE.ConeGeometry(0.30, 0.88, 5),
            coneLow: new THREE.ConeGeometry(0.54, 1.45, 6),
            coneTall: new THREE.ConeGeometry(0.42, 2.05, 6),
            trunk: new THREE.CylinderGeometry(0.08, 0.11, 0.48, 5),
            deadTrunk: new THREE.CylinderGeometry(0.055, 0.095, 0.72, 5),
            reedBlade: new THREE.ConeGeometry(0.035, 0.34, 4),
            grassBlade: new THREE.ConeGeometry(0.052, 0.28, 4),
            floraBud: new THREE.OctahedronGeometry(0.072, 0),
            groundSlab: new THREE.BoxGeometry(0.46, 0.045, 0.34),
            fencePost: new THREE.BoxGeometry(0.065, 0.42, 0.065),
            cattailHead: new THREE.CylinderGeometry(0.032, 0.032, 0.12, 5),
            scrapWreck: new THREE.BoxGeometry(0.42, 0.19, 0.26),
            pineLow: new THREE.ConeGeometry(0.38, 0.72, 6),
            pineHigh: new THREE.ConeGeometry(0.28, 0.62, 6),
            canopyRound: new THREE.IcosahedronGeometry(0.42, 1),
            palmLeaf: new THREE.ConeGeometry(0.14, 0.56, 4),
            pebble: new THREE.DodecahedronGeometry(0.11, 0),
            bush: new THREE.IcosahedronGeometry(0.16, 0),
            orb: new THREE.IcosahedronGeometry(0.5, 1),
            beacon: new THREE.OctahedronGeometry(0.22, 0),
            crate: new THREE.BoxGeometry(0.46, 0.36, 0.46),
            ring: new THREE.RingGeometry(0.38, 0.48, 24),
            cactusTrunk: new THREE.CylinderGeometry(0.10, 0.12, 0.94, 7),
            cactusArm: new THREE.CylinderGeometry(0.06, 0.068, 0.36, 6),
            shroomStem: new THREE.CylinderGeometry(0.032, 0.048, 0.24, 6),
            shroomCap: new THREE.ConeGeometry(0.18, 0.14, 7),
            hydrantBody: new THREE.CylinderGeometry(0.075, 0.09, 0.34, 7),
            stepDustPuff: new THREE.DodecahedronGeometry(0.08, 0),
            sparkOct: new THREE.OctahedronGeometry(0.048, 0),
            rainSplashRing: new THREE.RingGeometry(0.05, 0.09, 12),
            threatRing: new THREE.RingGeometry(0.30, 0.44, 18),
            alertBar: new THREE.BoxGeometry(0.08, 0.28, 0.08),
            alertDot: new THREE.BoxGeometry(0.08, 0.08, 0.08),
            hazardBarrel: new THREE.CylinderGeometry(0.13, 0.13, 0.36, 8),
            hazardRing: new THREE.TorusGeometry(0.135, 0.018, 4, 8),
            tireScrap: new THREE.TorusGeometry(0.12, 0.045, 6, 10),
            crateSmall: new THREE.BoxGeometry(0.24, 0.20, 0.24),
            signPost: new THREE.CylinderGeometry(0.02, 0.025, 0.62, 5),
            signPlate: new THREE.BoxGeometry(0.24, 0.20, 0.03)
        },
        mat: {
            water: waterMat,
            road: new THREE.MeshStandardMaterial({ color: 0x3b3f44, map: roadTex, bumpMap: pbr.asphaltBump, bumpScale: 0.035, roughness: 0.94, flatShading: true }),
            roadStripe: new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.85, flatShading: true }),
            milestone: new THREE.MeshStandardMaterial({ color: 0x94a3b8, bumpMap: pbr.rockBump, bumpScale: 0.025, roughness: 0.85, flatShading: true }),
            lilyPad: new THREE.MeshStandardMaterial({ color: 0x2e6f34, roughness: 0.88, flatShading: true }),
            bridge: new THREE.MeshStandardMaterial({ color: 0x784c35, map: woodTex, bumpMap: pbr.woodBump, bumpScale: 0.035, roughness: 0.85, flatShading: true }),
            bridgeRail: new THREE.MeshStandardMaterial({ color: 0x5c3621, map: woodTex, bumpMap: pbr.woodBump, bumpScale: 0.03, roughness: 0.88, flatShading: true }),
            wall: new THREE.MeshStandardMaterial({ color: 0x5c636a, map: wallTex, bumpMap: pbr.masonryBump, bumpScale: 0.045, roughness: 0.88, flatShading: true }),
            ruinWindow: new THREE.MeshStandardMaterial({ color: 0x0c1317, roughness: 0.96, flatShading: true }),
            trunk: new THREE.MeshStandardMaterial({ color: 0x5c3e28, map: woodTex, bumpMap: pbr.woodBump, bumpScale: 0.03, roughness: 0.92, flatShading: true }),
            deadWood: new THREE.MeshStandardMaterial({ color: 0x4b4238, bumpMap: pbr.woodBump, bumpScale: 0.03, roughness: 0.96, flatShading: true }),
            reed: reedMat,
            cattail: new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true }),
            rust: new THREE.MeshStandardMaterial({ color: 0x6b3a24, map: rustTex, bumpMap: pbr.rockBump, bumpScale: 0.035, roughness: 0.88, metalness: 0.34, flatShading: true }),
            snowCap: new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65, flatShading: true }),
            fogTile: new THREE.MeshStandardMaterial({ color: 0x07120a, roughness: 1, flatShading: true }),
            pebble: new THREE.MeshStandardMaterial({ color: 0x6b7280, bumpMap: pbr.rockBump, bumpScale: 0.03, roughness: 0.9, flatShading: true }),
            cactusMat: new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85, flatShading: true }),
            shroomMat: new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x39ff14, emissiveIntensity: 0.65, roughness: 0.65, flatShading: true }),
            hydrantMat: new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.42, roughness: 0.55, flatShading: true }),
            hazardMat: new THREE.MeshStandardMaterial({ color: 0xca8a04, map: rustTex, bumpMap: pbr.metalBump, bumpScale: 0.025, roughness: 0.58, metalness: 0.45, flatShading: true }),
            radGlowMat: new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 0.95, roughness: 0.45 }),
            tireMat: new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.94, flatShading: true }),
            signMat: new THREE.MeshStandardMaterial({ color: 0xd97706, map: rustTex, roughness: 0.65, metalness: 0.35, flatShading: true }),
            hover: new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        }
    };
}
