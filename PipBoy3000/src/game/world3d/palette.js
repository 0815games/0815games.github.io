// Pip-Boy 3003 — Gemeinsame Paletten, Farb-/Stil-Helfer & Basis-Geometrien für alle 3D-Bühnen
import * as THREE from 'three';

export const BIOME_PALETTES = {
    wasteland: { floor: 0x3b4832, floorAlt: 0x45533a, hill: 0x566444, rock: 0x5a574f, tree: 0x365b33, plinth: 0x3b2f26, skyDay: 0x203229, skyDusk: 0x2e231e, skyNight: 0x07100c },
    desert:    { floor: 0x8f7448, floorAlt: 0x9c8052, hill: 0xaa8d58, rock: 0x7c6244, tree: 0x4c7c3d, plinth: 0x573f28, skyDay: 0x4a3b28, skyDusk: 0x47281e, skyNight: 0x0b0b12 },
    forest:    { floor: 0x2f532c, floorAlt: 0x396234, hill: 0x4b743f, rock: 0x5a6359, tree: 0x2d7a39, plinth: 0x352b21, skyDay: 0x1b372c, skyDusk: 0x25282c, skyNight: 0x05100c },
    jungle:    { floor: 0x224b2e, floorAlt: 0x2a5a38, hill: 0x3a6c44, rock: 0x4b574e, tree: 0x1f824b, plinth: 0x28211b, skyDay: 0x15352d, skyDusk: 0x1e252e, skyNight: 0x040d0c },
    swamp:     { floor: 0x2c4234, floorAlt: 0x334d3c, hill: 0x435b46, rock: 0x4b534d, tree: 0x325e3c, plinth: 0x242823, skyDay: 0x1c2b26, skyDusk: 0x202227, skyNight: 0x050b0a },
    mountain:  { floor: 0x48504a, floorAlt: 0x525a54, hill: 0x626b62, rock: 0x6f777a, tree: 0x2d683b, plinth: 0x363b3e, skyDay: 0x25323c, skyDusk: 0x2e2733, skyNight: 0x070b12 },
    city:      { floor: 0x3c4140, floorAlt: 0x474c4b, hill: 0x565c58, rock: 0x5d6166, tree: 0x455838, plinth: 0x2d3033, skyDay: 0x242c2a, skyDusk: 0x2c2224, skyNight: 0x070a0b }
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
    if (armorId.includes('vault_armored')) return { torso: 0x1d4ed8, accent: 0xfacc15, trim: 0x78350f, isPower: false, style: 'vault_armored' };
    return { torso: 0x2563eb, accent: 0xfacc15, trim: 0x1e3a8a, isPower: false, style: 'vault' };
}

export function getWeaponStyle(state) {
    const w = state?.equip?.weapon;
    if (!w) return { kind: 'fists', col: 0x94a3b8, glow: 0x000000 };
    const id = String(w.id || '').toLowerCase();
    if (id === 'fists' || id.includes('knuckle') || id.includes('power_fist')) return { kind: 'fists', col: 0x94a3b8, glow: id.includes('power') ? 0x38bdf8 : 0x000000 };
    if (id.includes('flamer') || id.includes('flame') || id.includes('incinerator')) return { kind: 'flame', col: 0xb91c1c, glow: 0xf97316 };
    if (id.includes('minigun') || id.includes('gatling') || id.includes('fatman') || id.includes('missile') || id.includes('launcher')) return { kind: 'heavy', col: 0x334155, glow: 0xfacc15 };
    if (id.includes('plasma') || id.includes('alien')) return { kind: 'energy', col: 0x334155, glow: 0x39ff14 };
    if (id.includes('laser') || id.includes('gauss')) return { kind: 'energy', col: 0x475569, glow: 0x38bdf8 };
    if (w.ammoType) {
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
    if (n.includes('wachbot') || n.includes('sentry')) return 'sentryBot';
    if (n.includes('protectron')) return 'protectron';
    if (n.includes('supermutant')) return 'superMutant';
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

export function createSharedAssets() {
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
            hydrantBody: new THREE.CylinderGeometry(0.075, 0.09, 0.34, 7)
        },
        mat: {
            water: new THREE.MeshStandardMaterial({
                color: 0x0e7490,
                emissive: 0x083344,
                emissiveIntensity: 0.45,
                roughness: 0.22,
                metalness: 0.18,
                transparent: true,
                opacity: 0.86
            }),
            road: new THREE.MeshStandardMaterial({ color: 0x3b3f44, roughness: 0.95, flatShading: true }),
            roadStripe: new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.85, flatShading: true }),
            milestone: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85, flatShading: true }),
            lilyPad: new THREE.MeshStandardMaterial({ color: 0x2e6f34, roughness: 0.88, flatShading: true }),
            bridge: new THREE.MeshStandardMaterial({ color: 0x784c35, roughness: 0.85, flatShading: true }),
            bridgeRail: new THREE.MeshStandardMaterial({ color: 0x5c3621, roughness: 0.88, flatShading: true }),
            wall: new THREE.MeshStandardMaterial({ color: 0x5c636a, roughness: 0.9, flatShading: true }),
            ruinWindow: new THREE.MeshStandardMaterial({ color: 0x0c1317, roughness: 0.96, flatShading: true }),
            trunk: new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.92, flatShading: true }),
            deadWood: new THREE.MeshStandardMaterial({ color: 0x4b4238, roughness: 0.96, flatShading: true }),
            reed: new THREE.MeshStandardMaterial({ color: 0x5c7c32, roughness: 0.88, flatShading: true }),
            cattail: new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true }),
            rust: new THREE.MeshStandardMaterial({ color: 0x6b3a24, roughness: 0.92, metalness: 0.28, flatShading: true }),
            snowCap: new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65, flatShading: true }),
            fogTile: new THREE.MeshStandardMaterial({ color: 0x07120a, roughness: 1, flatShading: true }),
            pebble: new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9, flatShading: true }),
            cactusMat: new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85, flatShading: true }),
            shroomMat: new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x39ff14, emissiveIntensity: 0.55, roughness: 0.65, flatShading: true }),
            hydrantMat: new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.35, roughness: 0.65, flatShading: true }),
            hover: new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        }
    };
}
