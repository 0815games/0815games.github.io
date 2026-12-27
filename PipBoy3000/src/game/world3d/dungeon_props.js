// Pip-Boy 3003 — Phase 1C: Thematische 3D-Dungeons (5 Archetypen) & Interieur-Details
import * as THREE from 'three';
import { pseudoRand } from './palette.js';
import { getPbrSurfaceMaps, applyTerrainDetailShader } from './gfx_pipeline.js';

const DUNGEON_THEMES = {
    market: {
        floorA: 0x334b49,
        floorB: 0x283b39,
        wallCol: 0x7c3f28,
        wallAccent: 0x38bdf8,
        plinthTop: 0x223030,
        plinthCore: 0x111a1a,
        skyCol: 0x0b1618,
        ambientInt: 0.78,
        sunInt: 0.65,
        wallHeight: 0.98
    },
    tower: {
        floorA: 0x222d3d,
        floorB: 0x192230,
        wallCol: 0x334155,
        wallAccent: 0x22d3ee,
        plinthTop: 0x182230,
        plinthCore: 0x0b111a,
        skyCol: 0x08101c,
        ambientInt: 0.68,
        sunInt: 0.58,
        wallHeight: 1.08
    },
    military: {
        floorA: 0x2b3642,
        floorB: 0x202933,
        wallCol: 0x475569,
        wallAccent: 0xfacc15,
        plinthTop: 0x1e293b,
        plinthCore: 0x0f172a,
        skyCol: 0x0a1118,
        ambientInt: 0.72,
        sunInt: 0.60,
        wallHeight: 1.06
    },
    raider: {
        floorA: 0x3d2a1f,
        floorB: 0x2f2017,
        wallCol: 0x6b3a24,
        wallAccent: 0xf97316,
        plinthTop: 0x291a12,
        plinthCore: 0x160d09,
        skyCol: 0x160c08,
        ambientInt: 0.74,
        sunInt: 0.62,
        wallHeight: 1.02
    },
    cave: {
        floorA: 0x2c2621,
        floorB: 0x221d19,
        wallCol: 0x4b423b,
        wallAccent: 0x39ff14,
        plinthTop: 0x1f1b17,
        plinthCore: 0x110e0c,
        skyCol: 0x09110a,
        ambientInt: 0.62,
        sunInt: 0.48,
        wallHeight: 1.05
    },
    overlord: {
        floorA: 0x1e293b,
        floorB: 0x141d2b,
        wallCol: 0x334155,
        wallAccent: 0xf59e0b,
        plinthTop: 0x161f2c,
        plinthCore: 0x090d14,
        skyCol: 0x0a0d12,
        ambientInt: 0.70,
        sunInt: 0.62,
        wallHeight: 1.14
    },
    vault22: {
        floorA: 0x173223,
        floorB: 0x102519,
        wallCol: 0x2a4f38,
        wallAccent: 0x84cc16,
        plinthTop: 0x12261b,
        plinthCore: 0x08130d,
        skyCol: 0x07150d,
        ambientInt: 0.72,
        sunInt: 0.56,
        wallHeight: 1.06
    },
    vault99: {
        floorA: 0x182640,
        floorB: 0x111b2e,
        wallCol: 0x293f66,
        wallAccent: 0x22d3ee,
        plinthTop: 0x132036,
        plinthCore: 0x080e1a,
        skyCol: 0x070d1c,
        ambientInt: 0.74,
        sunInt: 0.62,
        wallHeight: 1.08
    },
    vault51: {
        floorA: 0x1c2b3a,
        floorB: 0x141f2b,
        wallCol: 0x1d4ed8,
        wallAccent: 0xfacc15,
        plinthTop: 0x162230,
        plinthCore: 0x0a1018,
        skyCol: 0x08111e,
        ambientInt: 0.76,
        sunInt: 0.64,
        wallHeight: 1.08
    },
    vault00: {
        floorA: 0x262133,
        floorB: 0x1b1726,
        wallCol: 0x3f3754,
        wallAccent: 0xfacc15,
        plinthTop: 0x1d1829,
        plinthCore: 0x0e0b14,
        skyCol: 0x0b0814,
        ambientInt: 0.74,
        sunInt: 0.66,
        wallHeight: 1.16
    },
    vault77: {
        floorA: 0x2e1a2b,
        floorB: 0x21111f,
        wallCol: 0x52254c,
        wallAccent: 0xe879f9,
        plinthTop: 0x241322,
        plinthCore: 0x120811,
        skyCol: 0x120814,
        ambientInt: 0.75,
        sunInt: 0.62,
        wallHeight: 1.08
    }
};

export function getDungeonTheme(dungeonType = 'cave', dungeonLevel = 1) {
    const base = DUNGEON_THEMES[dungeonType] || DUNGEON_THEMES.cave;
    const depth = Math.max(0, Math.min(4, Number(dungeonLevel || 1) - 1));
    return Object.assign({}, base, {
        ambientInt: Math.max(0.45, base.ambientInt - depth * 0.04)
    });
}

export function buildDungeonPoiProp(ch, dungeonType = 'cave') {
    const g = new THREE.Group();
    const theme = getDungeonTheme(dungeonType);
    const pbr = getPbrSurfaceMaps();

    if (ch === 'v') {
        // Begehbarer Abstiegsschacht mit Rahmen, Stufen & Richtungs-Juwel
        const frameMat = new THREE.MeshStandardMaterial({
            color: 0x334155,
            bumpMap: pbr.metalBump,
            bumpScale: 0.022,
            roughness: 0.6,
            metalness: 0.35,
            flatShading: true
        });
        const rim = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.14, 0.92), frameMat);
        rim.position.y = 0.07;
        g.add(rim);

        const pit = new THREE.Mesh(
            new THREE.BoxGeometry(0.66, 0.16, 0.66),
            new THREE.MeshStandardMaterial({ color: 0x020617, emissive: 0x4c1d95, emissiveIntensity: 0.4 })
        );
        pit.position.y = 0.08;
        g.add(pit);

        for (let s = 0; s < 3; s++) {
            const step = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 0.16), frameMat);
            step.position.set(0, 0.09 - s * 0.04, -0.18 + s * 0.18);
            g.add(step);
        }

        const railMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5, flatShading: true });
        for (const sx of [-0.4, 0.4]) {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), railMat);
            post.position.set(sx, 0.25, -0.35);
            g.add(post);
        }

        const marker = new THREE.Mesh(
            new THREE.ConeGeometry(0.18, 0.36, 4),
            new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 1.5, flatShading: true })
        );
        marker.rotation.x = Math.PI;
        marker.position.y = 0.72;
        g.add(marker);
        return g;
    }

    if (ch === 'E') {
        // Ausgangs-Schleusentür zurück ins Ödland
        const archMat = new THREE.MeshStandardMaterial({
            color: 0x475569,
            bumpMap: pbr.metalBump,
            bumpScale: 0.024,
            metalness: 0.4,
            roughness: 0.5,
            flatShading: true
        });
        for (const sx of [-0.42, 0.42]) {
            const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.12, 0.24), archMat);
            pillar.position.set(sx, 0.56, 0);
            pillar.castShadow = true;
            g.add(pillar);
        }
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.2, 0.28), archMat);
        lintel.position.set(0, 1.15, 0);
        g.add(lintel);

        const portal = new THREE.Mesh(
            new THREE.BoxGeometry(0.68, 0.96, 0.08),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.2, transparent: true, opacity: 0.85 })
        );
        portal.position.set(0, 0.52, 0);
        g.add(portal);
        return g;
    }

    if (ch === 'X' || ch === 'B') {
        const isOpen = ch === 'B';
        const bodyMat = new THREE.MeshStandardMaterial({
            color: isOpen ? 0x475569 : 0x78350f,
            metalness: 0.45,
            roughness: 0.55,
            flatShading: true
        });
        const trimMat = new THREE.MeshStandardMaterial({
            color: isOpen ? 0x64748b : 0xfacc15,
            metalness: 0.65,
            roughness: 0.35,
            flatShading: true
        });

        const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 0.52), bodyMat);
        base.position.y = 0.18;
        base.castShadow = true;
        g.add(base);

        const lid = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.12, 0.54), trimMat);
        if (isOpen) {
            lid.rotation.x = -1.25;
            lid.position.set(0, 0.52, -0.24);
        } else {
            lid.position.set(0, 0.42, 0);
        }
        g.add(lid);

        if (!isOpen) {
            const lock = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.14, 0.08),
                new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.5 })
            );
            lock.position.set(0, 0.26, 0.27);
            g.add(lock);

            const gem = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.15, 0),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.4 })
            );
            gem.position.y = 0.78;
            g.add(gem);
        }
        return g;
    }

    return g;
}

export function buildDungeonInteriorDetails(staticGroup, entityCache, st, mw, mh, isKnownFn) {
    if (!staticGroup || !st || !Array.isArray(st.currentMap)) return;
    if (!entityCache.dungeonPulses) entityCache.dungeonPulses = [];
    if (!entityCache.dungeonFlames) entityCache.dungeonFlames = [];

    const dtype = String(st.dungeonType || 'cave');
    const theme = getDungeonTheme(dtype, st.dungeonLevel || 1);
    const map = st.currentMap;
    let placed = 0;
    let lightsPlaced = 0;
    let archesPlaced = 0;
    const isWallTile = (c) => c === '#' || c === '^';
    const pbr = getPbrSurfaceMaps();
    const isTech = dtype === 'military' || dtype === 'tower';
    const archMat = new THREE.MeshStandardMaterial({
        color: theme.wallCol,
        bumpMap: isTech ? pbr.metalBump : pbr.masonryBump,
        bumpScale: 0.028,
        roughness: 0.78,
        metalness: isTech ? 0.35 : 0.1,
        flatShading: true
    });
    const archAccentMat = new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.15 });

    for (let y = 2; y < mh - 2 && placed < 26; y++) {
        const row = map[y];
        if (!row) continue;
        for (let x = 2; x < mw - 2 && placed < 26; x++) {
            const ch = row[x];
            const isWall = ch === '#' || ch === '^';
            if (!isWall) continue;
            if (isKnownFn && !isKnownFn(x, y)) continue;
            const r = pseudoRand(x * 13 + 7, y * 19 + 3);
            if (r < 0.90) continue;

            // Nur an Wänden platzieren, die direkt an begehbaren Boden angrenzen
            const touchesFloor = (map[y - 1]?.[x] === '.' || map[y + 1]?.[x] === '.' || row[x - 1] === '.' || row[x + 1] === '.');
            if (!touchesFloor) continue;

            const wx = x - mw / 2 + 0.5;
            const wz = y - mh / 2 + 0.5;
            const g = new THREE.Group();

            if (dtype === 'cave') {
                const crystal = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.20, 0),
                    new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.4, flatShading: true })
                );
                crystal.scale.set(0.85, 1.55, 0.85);
                crystal.position.y = 1.08;
                const stalagmite = new THREE.Mesh(
                    new THREE.ConeGeometry(0.18, 0.56, 5),
                    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.92, flatShading: true })
                );
                stalagmite.position.set(0.22, 0.28, 0.16);
                g.add(crystal, stalagmite);
                entityCache.dungeonPulses.push({ mesh: crystal, baseY: 1.08, phase: x + y });
            } else if (dtype === 'raider') {
                const barrel = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.18, 0.20, 0.44, 8),
                    new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.85, flatShading: true })
                );
                barrel.position.y = 1.15;
                g.add(barrel);
                const flame = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.16, 0),
                    new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.9 })
                );
                flame.position.y = 1.48;
                const spike = new THREE.Mesh(
                    new THREE.ConeGeometry(0.06, 0.48, 4),
                    new THREE.MeshStandardMaterial({ color: 0x44403c, metalness: 0.4, roughness: 0.7, flatShading: true })
                );
                spike.position.set(0.26, 0.24, 0.18);
                spike.rotation.z = -0.25;
                g.add(flame, spike);
                entityCache.dungeonFlames.push({ mesh: flame, baseY: 1.48, phase: x * 0.7 + y });
            } else if (dtype === 'military') {
                const locker = new THREE.Mesh(
                    new THREE.BoxGeometry(0.38, 0.82, 0.26),
                    new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.75, flatShading: true })
                );
                locker.position.set(0.18, 0.41, 0.14);
                const sandbag = new THREE.Mesh(
                    new THREE.BoxGeometry(0.42, 0.18, 0.22),
                    new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.92, flatShading: true })
                );
                sandbag.position.set(-0.18, 0.09, 0.20);
                const beacon = new THREE.Mesh(
                    new THREE.BoxGeometry(0.24, 0.12, 0.24),
                    new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.4 })
                );
                beacon.position.y = theme.wallHeight * 1.15 + 0.08;
                g.add(locker, sandbag, beacon);
                entityCache.dungeonPulses.push({ mesh: beacon, baseY: beacon.position.y, phase: x + y });
            } else if (dtype === 'tower') {
                const rack = new THREE.Mesh(
                    new THREE.BoxGeometry(0.36, 0.96, 0.30),
                    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.4, flatShading: true })
                );
                rack.position.set(0.16, 0.48, 0.14);
                const led = new THREE.Mesh(
                    new THREE.BoxGeometry(0.22, 0.08, 0.06),
                    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.6 })
                );
                led.position.set(0.16, 0.72, 0.30);
                const beacon = new THREE.Mesh(
                    new THREE.BoxGeometry(0.24, 0.12, 0.24),
                    new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.4 })
                );
                beacon.position.y = theme.wallHeight * 1.15 + 0.08;
                g.add(rack, led, beacon);
                entityCache.dungeonPulses.push({ mesh: beacon, baseY: beacon.position.y, phase: x + y });
            } else if (dtype === 'market') {
                const shelf = new THREE.Mesh(
                    new THREE.BoxGeometry(0.52, 0.72, 0.22),
                    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.35, roughness: 0.7, flatShading: true })
                );
                shelf.position.set(0.12, 0.36, 0.18);
                const boxA = new THREE.Mesh(
                    new THREE.BoxGeometry(0.18, 0.16, 0.16),
                    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.85, flatShading: true })
                );
                boxA.position.set(0.04, 0.80, 0.18);
                const neon = new THREE.Mesh(
                    new THREE.BoxGeometry(0.42, 0.08, 0.10),
                    new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.5 })
                );
                neon.position.y = theme.wallHeight * 1.15 + 0.06;
                g.add(shelf, boxA, neon);
                entityCache.dungeonPulses.push({ mesh: neon, baseY: neon.position.y, phase: x + y });
            } else {
                const beacon = new THREE.Mesh(
                    new THREE.BoxGeometry(0.24, 0.12, 0.24),
                    new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.4 })
                );
                beacon.position.y = theme.wallHeight * 1.15 + 0.08;
                g.add(beacon);
                entityCache.dungeonPulses.push({ mesh: beacon, baseY: beacon.position.y, phase: x + y });
            }

            g.position.set(wx, 0, wz);
            if (lightsPlaced < 3 && (dtype === 'raider' || dtype === 'cave' || dtype === 'market' || dtype === 'tower')) {
                const lCol = dtype === 'raider' ? 0xf97316 : theme.wallAccent;
                const pt = new THREE.PointLight(lCol, 1.35, 5.2, 1.8);
                pt.position.set(0, theme.wallHeight + 0.35, 0);
                g.add(pt);
                lightsPlaced++;
            }
            staticGroup.add(g);
            placed++;
        }
    }

    // Überkopf-Korridor-Torbögen & Stützträger zwischen gegenüberliegenden Dungeon-Wänden für echte Innenraum-Tiefe
    const archY = Math.max(1.18, theme.wallHeight * 1.18);
    for (let y = 3; y < mh - 3 && archesPlaced < 10; y += 2) {
        const row = map[y];
        if (!row) continue;
        for (let x = 3; x < mw - 3 && archesPlaced < 10; x += 2) {
            if (row[x] !== '.') continue;
            if (isKnownFn && !isKnownFn(x, y)) continue;
            const spanEW = isWallTile(row[x - 1]) && isWallTile(row[x + 1]);
            const spanNS = isWallTile(map[y - 1]?.[x]) && isWallTile(map[y + 1]?.[x]);
            if (!spanEW && !spanNS) continue;
            if (pseudoRand(x * 7 + 11, y * 13 + 5) < 0.45) continue;

            const archG = new THREE.Group();
            const beam = new THREE.Mesh(new THREE.BoxGeometry(spanEW ? 1.18 : 0.22, 0.16, spanEW ? 0.22 : 1.18), archMat);
            beam.position.y = archY;
            archG.add(beam);
            const strip = new THREE.Mesh(new THREE.BoxGeometry(spanEW ? 0.56 : 0.12, 0.06, spanEW ? 0.12 : 0.56), archAccentMat);
            strip.position.y = archY - 0.09;
            archG.add(strip);
            archG.position.set(x - mw / 2 + 0.5, 0, y - mh / 2 + 0.5);
            staticGroup.add(archG);
            archesPlaced++;
        }
    }
}

export function buildDungeonPortalPreviewContent(root, dungeonType = 'cave') {
    while (root.children.length > 0) {
        const ch = root.children[0];
        root.remove(ch);
    }
    const dtype = String(dungeonType || 'cave');
    const theme = getDungeonTheme(dtype, 1);

    const g = new THREE.Group();
    const pbr = getPbrSurfaceMaps();
    const baseMat = new THREE.MeshStandardMaterial({
        color: theme.floorA,
        bumpMap: pbr.masonryBump,
        bumpScale: 0.032,
        roughness: 0.9,
        flatShading: true
    });
    applyTerrainDetailShader(baseMat);
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.25, 0.22, 12),
        baseMat
    );
    base.position.y = -0.34;
    g.add(base);

    const pillarMat = new THREE.MeshStandardMaterial({ color: theme.wallCol, roughness: 0.78, flatShading: true });
        for (const px of [-0.72, 0.72]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.36, theme.wallHeight * 1.1, 0.36), pillarMat);
        p.position.set(px, (theme.wallHeight * 1.1) / 2 - 0.23, -0.25);
        g.add(p);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.24, 0.38), pillarMat);
    lintel.position.set(0, theme.wallHeight * 1.1 - 0.12, -0.25);
    g.add(lintel);

    const sign = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.12, 0.42),
        new THREE.MeshStandardMaterial({ color: theme.wallAccent, emissive: theme.wallAccent, emissiveIntensity: 1.3 })
    );
    sign.position.set(0, theme.wallHeight * 1.1 - 0.12, -0.24);
    g.add(sign);

    const portalProp = buildDungeonPoiProp('v', dtype);
    portalProp.position.set(0, -0.22, 0.28);
    portalProp.scale.setScalar(0.88);
    g.add(portalProp);

    root.add(g);
    return { itemMesh: g, theme };
}

export function buildDungeonMechanisms(staticGroup, entityCache, st, mw, mh, isKnownFn) {
    if (!staticGroup || !st || !(st.dungeonLevel > 0) || typeof window === 'undefined' || !window.DungeonMechanisms) return;
    const data = window.DungeonMechanisms.getLevelData(st);
    if (!data) return;
    if (!entityCache.interactiveProps) entityCache.interactiveProps = [];
    if (!entityCache.dungeonPulses) entityCache.dungeonPulses = [];

    const anyActive = Array.isArray(data.switches) && data.switches.some(s => s && s.activated);

    // 1. 3D-Kabel-/Laserlinien am Boden zwischen Konsole, Tor & Geschützturm
    for (const cable of (data.cables || [])) {
        const pts = cable.points || [];
        if (pts.length < 2) continue;
        const cableCol = anyActive ? 0x39ff14 : (cable.kind === 'turret' ? 0xef4444 : 0xf59e0b);
        const cableMat = new THREE.MeshStandardMaterial({
            color: cableCol,
            emissive: cableCol,
            emissiveIntensity: anyActive ? 1.15 : 0.75,
            roughness: 0.4
        });
        for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i], b = pts[i + 1];
            const knownA = !isKnownFn || isKnownFn(a.x, a.y);
            const knownB = !isKnownFn || isKnownFn(b.x, b.y);
            if (!knownA && !knownB) continue;
            const ax = a.x - mw / 2 + 0.5, az = a.y - mh / 2 + 0.5;
            const bx = b.x - mw / 2 + 0.5, bz = b.y - mh / 2 + 0.5;
            const seg = new THREE.Mesh(
                new THREE.BoxGeometry(Math.abs(bx - ax) > 0.1 ? 1.02 : 0.08, 0.035, Math.abs(bz - az) > 0.1 ? 1.02 : 0.08),
                cableMat
            );
            seg.position.set((ax + bx) * 0.5, 0.025, (az + bz) * 0.5);
            staticGroup.add(seg);
        }
    }

    // 2. Sicherheits-Konsolen (anklickbar in 3D)
    for (const sw of (data.switches || [])) {
        if (!sw || (isKnownFn && !isKnownFn(sw.x, sw.y))) continue;
        const g = new THREE.Group();
        const ped = new THREE.Mesh(
            new THREE.BoxGeometry(0.46, 0.48, 0.36),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.45, flatShading: true })
        );
        ped.position.y = 0.24;
        const col = sw.activated ? 0x39ff14 : 0xfacc15;
        const screen = new THREE.Mesh(
            new THREE.BoxGeometry(0.34, 0.24, 0.08),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.45, roughness: 0.3 })
        );
        screen.position.set(0, 0.56, 0.08);
        screen.rotation.x = -0.35;
        const beacon = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.11, 0),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 })
        );
        beacon.position.y = 0.92;
        g.add(ped, screen, beacon);
        g.position.set(sw.x - mw / 2 + 0.5, 0, sw.y - mh / 2 + 0.5);
        g.userData.dungeonMech = { kind: 'switch', x: sw.x, y: sw.y, id: sw.id };
        entityCache.dungeonPulses.push({ mesh: beacon, baseY: 0.92, phase: sw.x + sw.y });
        entityCache.interactiveProps.push(g);
        staticGroup.add(g);
    }

    // 3. Verriegelte / geöffnete Abkürzungs-Bunkertore
    for (const gate of (data.gates || [])) {
        if (!gate || (isKnownFn && !isKnownFn(gate.x, gate.y))) continue;
        const g = new THREE.Group();
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5, roughness: 0.5, flatShading: true });
        const doorCol = gate.opened ? 0x39ff14 : 0xef4444;
        if (!gate.opened) {
            const slab = new THREE.Mesh(
                new THREE.BoxGeometry(gate.axis === 'ns' ? 0.96 : 0.26, 1.05, gate.axis === 'ns' ? 0.26 : 0.96),
                frameMat
            );
            slab.position.y = 0.525;
            slab.castShadow = true;
            const stripe = new THREE.Mesh(
                new THREE.BoxGeometry(gate.axis === 'ns' ? 0.72 : 0.30, 0.12, gate.axis === 'ns' ? 0.30 : 0.72),
                new THREE.MeshStandardMaterial({ color: doorCol, emissive: doorCol, emissiveIntensity: 1.4 })
            );
            stripe.position.y = 0.62;
            g.add(slab, stripe);
        } else {
            for (const side of [-0.42, 0.42]) {
                const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.22), frameMat);
                post.position.set(gate.axis === 'ns' ? side : 0, 0.525, gate.axis === 'ns' ? 0 : side);
                g.add(post);
            }
            const archLamp = new THREE.Mesh(
                new THREE.BoxGeometry(0.30, 0.08, 0.12),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.4 })
            );
            archLamp.position.y = 1.02;
            g.add(archLamp);
        }
        g.position.set(gate.x - mw / 2 + 0.5, 0, gate.y - mh / 2 + 0.5);
        staticGroup.add(g);
    }

    // 4. Automatische Geschütztürme (rot = feindlich, grün/cyan = gehackt)
    for (const tur of (data.turrets || [])) {
        if (!tur || (isKnownFn && !isKnownFn(tur.x, tur.y))) continue;
        const g = new THREE.Group();
        const base = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.28, 0.26, 6),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.55, flatShading: true })
        );
        base.position.y = 0.13;
        const head = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.22, 0.36),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4, flatShading: true })
        );
        head.position.y = 0.38;
        const barrel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.035, 0.035, 0.34, 6),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7 })
        );
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.38, 0.26);
        const eyeCol = tur.friendly ? 0x22d3ee : 0xef4444;
        const eye = new THREE.Mesh(
            new THREE.SphereGeometry(0.065, 8, 8),
            new THREE.MeshStandardMaterial({ color: eyeCol, emissive: eyeCol, emissiveIntensity: 1.7 })
        );
        eye.position.set(0, 0.44, 0.19);
        g.add(base, head, barrel, eye);
        g.position.set(tur.x - mw / 2 + 0.5, 0, tur.y - mh / 2 + 0.5);
        entityCache.dungeonPulses.push({ mesh: eye, baseY: 0.44, phase: tur.x * 2 + tur.y });
        staticGroup.add(g);
    }

    // 5. Tiefe Dungeon-Anomalie-Knoten (Kühlmittel-Leck, Reaktor-Leck, Überladungs-Gitter)
    if (data.anomaly && Array.isArray(data.anomaly.nodes)) {
        const anom = data.anomaly;
        const stabilized = Boolean(anom.stabilized);
        const anomCol = stabilized ? 0x39ff14 : (anom.color3d || 0x38bdf8);
        for (const node of anom.nodes) {
            if (!node || (isKnownFn && !isKnownFn(node.x, node.y))) continue;
            const g = new THREE.Group();
            const pad = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.36, 0.05, 8),
                new THREE.MeshStandardMaterial({
                    color: 0x1e293b,
                    emissive: anomCol,
                    emissiveIntensity: stabilized ? 0.2 : 0.75,
                    roughness: 0.5
                })
            );
            pad.position.y = 0.025;
            g.add(pad);
            if (anom.id === 'cryo_leak') {
                for (let k = 0; k < 3; k++) {
                    const spire = new THREE.Mesh(
                        new THREE.ConeGeometry(0.08, 0.34 + k * 0.08, 5),
                        new THREE.MeshStandardMaterial({ color: anomCol, emissive: anomCol, emissiveIntensity: 1.1, flatShading: true })
                    );
                    spire.position.set((k - 1) * 0.12, 0.22, (k % 2 ? 0.08 : -0.06));
                    spire.rotation.z = (k - 1) * 0.22;
                    g.add(spire);
                }
            } else if (anom.id === 'rad_surge') {
                const vent = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.14, 0.18, 0.26, 6),
                    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, flatShading: true })
                );
                vent.position.y = 0.15;
                const glow = new THREE.Mesh(
                    new THREE.SphereGeometry(0.11, 8, 8),
                    new THREE.MeshStandardMaterial({ color: anomCol, emissive: anomCol, emissiveIntensity: stabilized ? 0.3 : 1.55 })
                );
                glow.position.y = 0.32;
                g.add(vent, glow);
                entityCache.dungeonPulses.push({ mesh: glow, baseY: 0.32, phase: node.x * 1.7 + node.y });
            } else {
                const coil = new THREE.Mesh(
                    new THREE.TorusGeometry(0.18, 0.035, 6, 12),
                    new THREE.MeshStandardMaterial({ color: anomCol, emissive: anomCol, emissiveIntensity: 1.35 })
                );
                coil.rotation.x = Math.PI / 2;
                coil.position.y = 0.28;
                const core = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.09, 0),
                    new THREE.MeshStandardMaterial({ color: anomCol, emissive: anomCol, emissiveIntensity: 1.6 })
                );
                core.position.y = 0.28;
                g.add(coil, core);
                entityCache.dungeonPulses.push({ mesh: core, baseY: 0.28, phase: node.x + node.y * 1.3 });
            }
            g.position.set(node.x - mw / 2 + 0.5, 0, node.y - mh / 2 + 0.5);
            staticGroup.add(g);
        }
    }
}

