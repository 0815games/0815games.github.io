// Pip-Boy 3003 — Phase 1A: 3D-Bühnen für Lager, Städte/Sperrzone & Vault-101-Einzug
import * as THREE from 'three';
import { getBiomePalette } from './palette.js';
import { buildPlayerGroup, buildCompanionGroup, buildWandererGroup } from './characters.js';

export function createSceneWebGLRenderer(canvas = null) {
    const opts = {
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: true
    };
    if (canvas) opts.canvas = canvas;
    const r = new THREE.WebGLRenderer(opts);
    r.setPixelRatio(Math.min(typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1, 2));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    if ('outputColorSpace' in r && THREE.SRGBColorSpace) {
        r.outputColorSpace = THREE.SRGBColorSpace;
    }
    return r;
}

function disposeGroupMeshes(group) {
    if (!group) return;
    while (group.children.length > 0) {
        const ch = group.children[0];
        group.remove(ch);
        if (ch.traverse) {
            ch.traverse((node) => {
                if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
                if (node.material) {
                    const mats = Array.isArray(node.material) ? node.material : [node.material];
                    for (const m of mats) {
                        if (m && typeof m.dispose === 'function') m.dispose();
                    }
                }
            });
        }
    }
}

const CAMP_CAMERA_TARGETS = {
    main:    { look: [0, 0.55, 0],     offset: [0.3, 3.1, 4.9] },
    cooking: { look: [0.65, 0.45, 0.3], offset: [0.9, 1.85, 2.75] },
    storage: { look: [-1.15, 0.42, 0.45], offset: [-1.5, 1.75, 2.65] },
    sleep:   { look: [-0.25, 0.72, -1.05], offset: [0.7, 2.1, 2.8] }
};

const TOWN_CAMERA_TARGETS = {
    rusty_springs: {
        city:           { look: [0, 0.7, 0],      offset: [0.2, 4.4, 7.6] },
        shop:           { look: [-2.4, 0.9, -0.6], offset: [-2.1, 2.3, 3.6] },
        clinic:         { look: [2.4, 0.85, -0.8], offset: [2.3, 2.3, 3.5] },
        crafting:       { look: [-2.0, 0.7, 1.9], offset: [-1.8, 2.0, 4.7] },
        town_square:    { look: [0.0, 0.75, 0.3], offset: [0.4, 2.3, 3.8] },
        bounties:       { look: [0.0, 1.1, -2.2], offset: [0.0, 2.1, 1.5] },
        companions:     { look: [1.8, 0.75, 1.8], offset: [2.1, 2.1, 4.8] },
        caravan_travel: { look: [2.9, 0.9, 1.4],  offset: [4.2, 2.6, 5.1] }
    },
    new_arroyo: {
        city:           { look: [0, 0.7, 0],      offset: [0.2, 4.5, 7.8] },
        shop:           { look: [-2.4, 0.9, -0.5], offset: [-2.1, 2.3, 3.6] },
        clinic:         { look: [2.4, 0.85, -0.6], offset: [2.2, 2.3, 3.6] },
        crafting:       { look: [-2.0, 0.7, 1.9], offset: [-1.8, 2.0, 4.7] },
        town_square:    { look: [0.0, 0.6, 0.2],  offset: [0.3, 2.4, 3.9] },
        bounties:       { look: [0.0, 1.05, -2.2], offset: [0.0, 2.1, 1.6] },
        companions:     { look: [1.8, 0.75, 1.8], offset: [2.1, 2.1, 4.8] },
        caravan_travel: { look: [2.8, 0.9, 1.4],  offset: [4.1, 2.6, 5.0] }
    },
    steel_citadel: {
        city:           { look: [0, 0.85, 0],     offset: [0.3, 4.7, 8.0] },
        shop:           { look: [-2.5, 0.95, -0.5], offset: [-2.2, 2.4, 3.6] },
        clinic:         { look: [2.4, 0.95, -0.7], offset: [2.2, 2.4, 3.5] },
        crafting:       { look: [-2.1, 0.75, 1.9], offset: [-1.9, 2.1, 4.8] },
        citadel_arena:  { look: [0.0, 0.75, 0.4], offset: [0.2, 2.9, 4.2] },
        town_square:    { look: [0.0, 0.8, 0.2],  offset: [0.3, 2.4, 3.9] },
        bounties:       { look: [0.0, 1.15, -2.3], offset: [0.0, 2.2, 1.6] },
        companions:     { look: [1.9, 0.75, 1.9], offset: [2.2, 2.1, 4.8] },
        caravan_travel: { look: [2.9, 0.9, 1.4],  offset: [4.2, 2.6, 5.0] }
    },
    ghost_city: {
        ghost_city:     { look: [0, 0.95, -0.2],  offset: [0.3, 4.3, 7.4] },
        city:           { look: [0, 0.95, -0.2],  offset: [0.3, 4.3, 7.4] }
    }
};

export function resolveSceneCameraPreset(kind, opts = {}) {
    if (kind === 'camp') {
        const sub = String(opts.subView || 'main');
        return CAMP_CAMERA_TARGETS[sub] || CAMP_CAMERA_TARGETS.main;
    }
    const cityKey = opts.cityId === 'ghost_city' || kind === 'ghost_city'
        ? 'ghost_city'
        : (TOWN_CAMERA_TARGETS[opts.cityId] ? opts.cityId : 'rusty_springs');
    const table = TOWN_CAMERA_TARGETS[cityKey];
    const sub = String(opts.subView || 'city');
    return table[sub] || table.city || table.ghost_city;
}

export function buildCampSceneContent(root, opts = {}, state = null) {
    disposeGroupMeshes(root);
    const biome = opts.biome || state?.currentBiome || 'wasteland';
    const pal = getBiomePalette(biome);
    const campLvl = Math.max(1, Math.min(10, Number(opts.campLevel) || Number(state?.camp?.level) || 1));
    const subView = String(opts.subView || 'main');
    const cookMethod = String(opts.cookMethod || 'grill');

    const anim = {
        flames: [],
        embers: [],
        chestLid: null,
        pot: null,
        fireLight: null,
        companions: [],
        player: null
    };

    // Schwebender Lager-Sockel
    const island = new THREE.Mesh(
        new THREE.CylinderGeometry(3.8, 3.3, 0.55, 10),
        new THREE.MeshStandardMaterial({ color: pal.floor, roughness: 0.92, flatShading: true })
    );
    island.position.y = -0.28;
    island.receiveShadow = true;
    root.add(island);

    const plinth = new THREE.Mesh(
        new THREE.ConeGeometry(3.25, 1.8, 8),
        new THREE.MeshStandardMaterial({ color: pal.plinth, roughness: 0.96, flatShading: true })
    );
    plinth.rotation.x = Math.PI;
    plinth.position.y = -1.42;
    root.add(plinth);

    // Kiesel & Bäume am Rand
    const treeMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.9, flatShading: true });
    for (const [tx, tz, sc] of [[-2.5, -2.0, 1.0], [2.4, -1.9, 0.85], [2.7, 1.1, 0.72]]) {
        const tg = new THREE.Group();
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.55, 5), trunkMat);
        tr.position.y = 0.27;
        tr.castShadow = true;
        tg.add(tr);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.48 * sc, 1.05 * sc, 6), treeMat);
        cone.position.y = 0.82;
        cone.castShadow = true;
        tg.add(cone);
        tg.position.set(tx, 0, tz);
        root.add(tg);
    }

    // Zelt (wächst mit campLvl)
    const tentScale = 0.92 + (campLvl - 1) * 0.045;
    const tentGroup = new THREE.Group();
    const tentColor = campLvl >= 7 ? 0x15803d : (campLvl >= 4 ? 0xa16207 : 0xb45309);
    const tentBody = new THREE.Mesh(
        new THREE.ConeGeometry(0.95 * tentScale, 1.25 * tentScale, 4),
        new THREE.MeshStandardMaterial({ color: tentColor, roughness: 0.82, flatShading: true })
    );
    tentBody.rotation.y = Math.PI / 4;
    tentBody.position.y = 0.62 * tentScale;
    tentBody.castShadow = true;
    tentBody.receiveShadow = true;
    tentGroup.add(tentBody);

    // Dunkler Zelteingang & Schlafsack davor
    const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.55, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x090d0a, roughness: 1 })
    );
    door.position.set(0, 0.28, 0.58 * tentScale);
    tentGroup.add(door);

    const bedroll = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.09, 0.78),
        new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.85, flatShading: true })
    );
    bedroll.position.set(0, 0.05, 0.82);
    bedroll.receiveShadow = true;
    tentGroup.add(bedroll);

    if (campLvl >= 4) {
        const solar = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.05, 0.35),
            new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.35, roughness: 0.3, flatShading: true })
        );
        solar.position.set(0.45, 0.75 * tentScale, 0);
        solar.rotation.z = -0.5;
        tentGroup.add(solar);
    }
    if (campLvl >= 7) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.75, 5), trunkMat);
        pole.position.set(-0.78, 0.87, -0.2);
        tentGroup.add(pole);
        const flag = new THREE.Mesh(
            new THREE.BoxGeometry(0.42, 0.22, 0.03),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x14532d, emissiveIntensity: 0.8 })
        );
        flag.position.set(-0.56, 1.56, -0.2);
        tentGroup.add(flag);
    }
    tentGroup.position.set(-0.25, 0, -1.15);
    root.add(tentGroup);

    // Lagerfeuer + Koch-Station
    const fireGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), stoneMat);
        st.position.set(Math.cos(ang) * 0.42, 0.07, Math.sin(ang) * 0.42);
        st.castShadow = true;
        fireGroup.add(st);
    }
    for (let i = 0; i < 3; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.56, 5), trunkMat);
        log.position.y = 0.08;
        log.rotation.z = Math.PI / 2;
        log.rotation.y = (i * Math.PI) / 3;
        fireGroup.add(log);
    }

    const flameOuter = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.52, 5),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.9, transparent: true, opacity: 0.88 })
    );
    flameOuter.position.y = 0.30;
    fireGroup.add(flameOuter);
    anim.flames.push({ mesh: flameOuter, speed: 5.5, baseY: 0.30 });

    const flameInner = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 2.2 })
    );
    flameInner.position.y = 0.24;
    fireGroup.add(flameInner);
    anim.flames.push({ mesh: flameInner, speed: 8.2, baseY: 0.24 });

    // Kochgestell & Gefäß je nach Methode
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.55 });
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.92, 4), frameMat);
    legL.position.set(-0.44, 0.44, 0);
    legL.rotation.z = -0.18;
    fireGroup.add(legL);
    const legR = legL.clone();
    legR.position.x = 0.44;
    legR.rotation.z = 0.18;
    fireGroup.add(legR);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.88, 5), frameMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.y = 0.85;
    fireGroup.add(bar);

    const potGroup = new THREE.Group();
    if (cookMethod === 'grill') {
        const grate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.03, 0.42), frameMat);
        grate.position.y = 0.46;
        potGroup.add(grate);
        const meat = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.08, 0.16),
            new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.65, flatShading: true })
        );
        meat.position.set(-0.06, 0.51, 0);
        potGroup.add(meat);
    } else {
        const isBoil = cookMethod === 'boil';
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.22, 0.18, 0.26, 8),
            new THREE.MeshStandardMaterial({ color: isBoil ? 0x475569 : 0x1e293b, metalness: 0.5, roughness: 0.45 })
        );
        pot.position.y = 0.58;
        potGroup.add(pot);
        const soup = new THREE.Mesh(
            new THREE.CylinderGeometry(0.19, 0.19, 0.04, 8),
            new THREE.MeshStandardMaterial({
                color: isBoil ? 0x38bdf8 : 0xf59e0b,
                emissive: isBoil ? 0x0284c7 : 0xd97706,
                emissiveIntensity: 0.8
            })
        );
        soup.position.y = 0.70;
        potGroup.add(soup);
    }
    fireGroup.add(potGroup);
    anim.pot = potGroup;

    // Glut-Partikel über dem Feuer
    const emberMat = new THREE.MeshBasicMaterial({ color: opts.cookingActive ? 0x39ff14 : 0xfbbf24 });
    for (let i = 0; i < 8; i++) {
        const emb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), emberMat);
        emb.position.set((Math.sin(i * 2.1) * 0.18), 0.35 + i * 0.14, (Math.cos(i * 1.7) * 0.18));
        fireGroup.add(emb);
        anim.embers.push({ mesh: emb, phase: i * 0.9, baseX: emb.position.x, baseZ: emb.position.z });
    }

    const fireLight = new THREE.PointLight(0xf97316, opts.cookingActive ? 4.2 : 3.0, 9);
    fireLight.position.set(0, 0.75, 0);
    fireGroup.add(fireLight);
    anim.fireLight = fireLight;

    fireGroup.position.set(0.68, 0, 0.35);
    root.add(fireGroup);

    // Lagertruhe (öffnet sich in subView === 'storage')
    const chestGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({ color: campLvl >= 5 ? 0x475569 : 0x78350f, roughness: 0.75, flatShading: true });
    const trimMat = new THREE.MeshStandardMaterial({ color: campLvl >= 5 ? 0xfacc15 : 0x94a3b8, metalness: 0.5, roughness: 0.4 });
    const chestBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.38, 0.48), woodMat);
    chestBase.position.y = 0.19;
    chestBase.castShadow = true;
    chestGroup.add(chestBase);
    const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.06), trimMat);
    lockPlate.position.set(0, 0.28, 0.25);
    chestGroup.add(lockPlate);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.38, -0.24);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 0.50), woodMat);
    lid.position.set(0, 0.07, 0.24);
    lid.castShadow = true;
    lidPivot.add(lid);
    if (subView === 'storage') {
        lidPivot.rotation.x = -0.85;
        const lootGlow = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.06, 0.32),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.2 })
        );
        lootGlow.position.set(0, 0.39, 0);
        chestGroup.add(lootGlow);
    }
    chestGroup.add(lidPivot);
    anim.chestLid = lidPivot;
    chestGroup.position.set(-1.18, 0, 0.48);
    chestGroup.rotation.y = 0.35;
    root.add(chestGroup);

    // Spielerfigur + optional Begleiter
    if (state) {
        const playerG = buildPlayerGroup(state);
        playerG.position.set(-0.22, 0, 0.88);
        playerG.rotation.y = -0.55;
        root.add(playerG);
        anim.player = playerG;
        if (state.companion && state.companion.id) {
            const compG = buildCompanionGroup(state.companion);
            compG.position.set(1.42, 0, 0.85);
            compG.rotation.y = 0.8;
            root.add(compG);
            anim.companions.push(compG);
        }
    }

    return anim;
}

export function buildTownSceneContent(root, opts = {}, state = null) {
    disposeGroupMeshes(root);
    const cityId = opts.cityId === 'ghost_city' ? 'ghost_city' : (opts.cityId || state?.currentCityId || 'rusty_springs');
    const isGhost = cityId === 'ghost_city';
    const isArroyo = cityId === 'new_arroyo';
    const isCitadel = cityId === 'steel_citadel';

    const anim = {
        radarDish: null,
        spores: [],
        lights: [],
        companions: [],
        beacons: []
    };

    const floorCol = isGhost ? 0x1e1628 : (isArroyo ? 0x2c5634 : (isCitadel ? 0x333b44 : 0x5c4a35));
    const plinthCol = isGhost ? 0x120a1c : (isArroyo ? 0x233827 : (isCitadel ? 0x1e252d : 0x3b2d20));

    // Stadt-Sockel
    const platform = new THREE.Mesh(
        new THREE.CylinderGeometry(5.6, 5.1, 0.65, 12),
        new THREE.MeshStandardMaterial({ color: floorCol, roughness: 0.9, flatShading: true })
    );
    platform.position.y = -0.33;
    platform.receiveShadow = true;
    root.add(platform);

    const under = new THREE.Mesh(
        new THREE.ConeGeometry(4.9, 2.5, 8),
        new THREE.MeshStandardMaterial({ color: plinthCol, roughness: 0.98, flatShading: true })
    );
    under.rotation.x = Math.PI;
    under.position.y = -1.9;
    root.add(under);

    // Stadtmauer / Pfähle im Hintergrund
    const wallMat = new THREE.MeshStandardMaterial({
        color: isCitadel ? 0x475569 : (isGhost ? 0x312e81 : (isArroyo ? 0x78553a : 0x6b5344)),
        roughness: 0.85,
        metalness: isCitadel ? 0.35 : 0.08,
        flatShading: true
    });
    for (let i = -3; i <= 3; i++) {
        if (i === 0) continue;
        const h = isCitadel ? 1.8 : (isGhost ? 1.1 + Math.abs(i % 2) * 0.9 : 1.15);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.95, h, 0.36), wallMat);
        post.position.set(i * 1.15, h / 2, -3.55);
        if (isGhost) post.rotation.z = (i % 2 === 0 ? 0.12 : -0.1);
        post.castShadow = true;
        root.add(post);
    }

    if (isGhost) {
        // Verfallene Bank- & Hochhaus-Ruinen
        const ruinMat = new THREE.MeshStandardMaterial({ color: 0x2a2438, roughness: 0.92, flatShading: true });
        for (const [rx, rz, rw, rh, rd, tilt] of [
            [-2.5, -1.2, 1.5, 2.8, 1.4, 0.08],
            [2.5, -1.3, 1.6, 3.2, 1.5, -0.09],
            [-1.9, 1.9, 1.2, 1.6, 1.2, 0.05],
            [2.1, 1.8, 1.3, 1.9, 1.1, -0.06]
        ]) {
            const b = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, rd), ruinMat);
            b.position.set(rx, rh / 2, rz);
            b.rotation.z = tilt;
            b.castShadow = true;
            root.add(b);
            const glowWin = new THREE.Mesh(
                new THREE.BoxGeometry(rw * 0.45, 0.25, rd + 0.05),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.1 })
            );
            glowWin.position.set(rx, rh * 0.65, rz);
            glowWin.rotation.z = tilt;
            root.add(glowWin);
        }

        // Strahlungs-Tresor / Funkbake in der Mitte
        const beaconTower = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.26, 2.4, 6),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.6 })
        );
        beaconTower.position.set(0, 1.2, -0.6);
        root.add(beaconTower);
        const beaconOrb = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.28, 0),
            new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.8 })
        );
        beaconOrb.position.set(0, 2.55, -0.6);
        root.add(beaconOrb);
        anim.beacons.push(beaconOrb);

        // Schwebende Rad-Sporen
        const sporeMat = new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 });
        for (let i = 0; i < 18; i++) {
            const sp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), sporeMat);
            sp.position.set(Math.sin(i * 1.9) * 3.8, 0.4 + (i % 5) * 0.42, Math.cos(i * 2.3) * 3.4);
            root.add(sp);
            anim.spores.push({ mesh: sp, phase: i * 0.65, baseY: sp.position.y });
        }

        const ghostLight = new THREE.PointLight(0xa855f7, 3.2, 12);
        ghostLight.position.set(0, 2.8, 0);
        root.add(ghostLight);
        anim.lights.push(ghostLight);
    } else {
        // 1) HANDELSPOSTEN (links, -2.4, -0.6)
        const shopG = new THREE.Group();
        const shopBody = new THREE.Mesh(
            new THREE.BoxGeometry(1.55, 1.15, 1.2),
            new THREE.MeshStandardMaterial({ color: isCitadel ? 0x334155 : (isArroyo ? 0x854d0e : 0x7c2d12), roughness: 0.8, flatShading: true })
        );
        shopBody.position.y = 0.58;
        shopBody.castShadow = true;
        shopG.add(shopBody);
        const awning = new THREE.Mesh(
            new THREE.BoxGeometry(1.72, 0.14, 0.72),
            new THREE.MeshStandardMaterial({ color: isArroyo ? 0x16a34a : (isCitadel ? 0x0284c7 : 0xeab308), roughness: 0.7, flatShading: true })
        );
        awning.position.set(0, 1.06, 0.62);
        awning.rotation.x = 0.25;
        shopG.add(awning);
        const sign = new THREE.Mesh(
            new THREE.BoxGeometry(0.95, 0.24, 0.08),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 1.0 })
        );
        sign.position.set(0, 1.38, 0.45);
        shopG.add(sign);
        const trader = buildWandererGroup(0xd97706, 0x451a03);
        trader.position.set(0, 0, 0.78);
        shopG.add(trader);
        shopG.position.set(-2.45, 0, -0.65);
        shopG.rotation.y = 0.35;
        root.add(shopG);

        // 2) KLINIK / MEDBAY (rechts, +2.4, -0.7)
        const clinicG = new THREE.Group();
        const clinicBody = new THREE.Mesh(
            new THREE.BoxGeometry(1.5, 1.12, 1.25),
            new THREE.MeshStandardMaterial({ color: isCitadel ? 0x475569 : 0xe2e8f0, roughness: 0.75, flatShading: true })
        );
        clinicBody.position.y = 0.56;
        clinicBody.castShadow = true;
        clinicG.add(clinicBody);
        const crossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.1 });
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.06), crossMat);
        crossH.position.set(0, 0.92, 0.64);
        clinicG.add(crossH);
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.06), crossMat);
        crossV.position.set(0, 0.92, 0.64);
        clinicG.add(crossV);
        const doc = buildWandererGroup(0xf8fafc, 0x94a3b8);
        doc.position.set(0, 0, 0.8);
        clinicG.add(doc);
        clinicG.position.set(2.45, 0, -0.7);
        clinicG.rotation.y = -0.35;
        root.add(clinicG);

        // 3) WERKBANK (vorne links, -2.0, +1.9)
        const benchG = new THREE.Group();
        const benchTop = new THREE.Mesh(
            new THREE.BoxGeometry(1.25, 0.14, 0.62),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8, flatShading: true })
        );
        benchTop.position.y = 0.58;
        benchTop.castShadow = true;
        benchG.add(benchTop);
        for (const [lx, lz] of [[-0.5, -0.22], [0.5, -0.22], [-0.5, 0.22], [0.5, 0.22]]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.1), wallMat);
            leg.position.set(lx, 0.28, lz);
            benchG.add(leg);
        }
        const anvil = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.22, 0.2),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
        );
        anvil.position.set(-0.28, 0.74, 0);
        benchG.add(anvil);
        const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.1, 6, 5),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 })
        );
        lamp.position.set(0.38, 0.85, -0.15);
        benchG.add(lamp);
        benchG.position.set(-2.05, 0, 1.9);
        benchG.rotation.y = 0.55;
        root.add(benchG);

        // 4) SCHWARZES BRETT (hinten Mitte, 0, -2.2)
        const boardG = new THREE.Group();
        const boardPanel = new THREE.Mesh(
            new THREE.BoxGeometry(1.25, 0.95, 0.12),
            new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.85, flatShading: true })
        );
        boardPanel.position.y = 1.05;
        boardPanel.castShadow = true;
        boardG.add(boardPanel);
        for (const px of [-0.36, 0, 0.36]) {
            const flyer = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.32, 0.03),
                new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0x78350f, emissiveIntensity: 0.2 })
            );
            flyer.position.set(px, 1.06, 0.07);
            boardG.add(flyer);
        }
        boardG.position.set(0, 0, -2.25);
        root.add(boardG);

        // 5) KARAWANEN-WAGEN (rechts vorne, +2.9, +1.4)
        const cartG = new THREE.Group();
        const cartBox = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 0.62, 0.72),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true })
        );
        cartBox.position.y = 0.52;
        cartBox.castShadow = true;
        cartG.add(cartBox);
        const tarp = new THREE.Mesh(
            new THREE.CylinderGeometry(0.38, 0.38, 1.08, 6, 1, false, 0, Math.PI),
            new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.9, flatShading: true })
        );
        tarp.rotation.z = Math.PI / 2;
        tarp.position.y = 0.82;
        cartG.add(tarp);
        cartG.position.set(2.95, 0, 1.45);
        cartG.rotation.y = -0.65;
        root.add(cartG);

        // 6) STADT-SPEZIFISCHES ZENTRUM
        if (isArroyo) {
            // Oasen-Quelle & Hydroponik-Kuppel
            const pool = new THREE.Mesh(
                new THREE.CylinderGeometry(1.05, 1.05, 0.14, 14),
                new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.55, roughness: 0.2, transparent: true, opacity: 0.9 })
            );
            pool.position.set(0, 0.04, 0.25);
            root.add(pool);

            const dome = new THREE.Mesh(
                new THREE.SphereGeometry(0.85, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x15803d, emissiveIntensity: 0.45, transparent: true, opacity: 0.55, flatShading: true })
            );
            dome.position.set(-1.3, 0, -2.1);
            root.add(dome);
        } else if (isCitadel) {
            // Stählerner Arena-Ring im Zentrum + Radar-Schüssel auf Wachturm
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(1.18, 0.11, 6, 16),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.35, flatShading: true })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.set(0, 0.12, 0.4);
            root.add(ring);

            const tower = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.45, 2.2, 6),
                new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5, roughness: 0.45, flatShading: true })
            );
            tower.position.set(1.65, 1.1, -2.55);
            tower.castShadow = true;
            root.add(tower);

            const dish = new THREE.Mesh(
                new THREE.ConeGeometry(0.42, 0.28, 8),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7, flatShading: true })
            );
            dish.position.set(1.65, 2.35, -2.55);
            dish.rotation.x = 0.7;
            root.add(dish);
            anim.radarDish = dish;
        } else {
            // Rusty Springs: Wasserturm + Stadtplatz-Feuer
            const wtLegMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
            for (const [lx, lz] of [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]]) {
                const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.65, 4), wtLegMat);
                l.position.set(-1.35 + lx, 0.82, -2.45 + lz);
                root.add(l);
            }
            const tank = new THREE.Mesh(
                new THREE.CylinderGeometry(0.54, 0.54, 0.82, 8),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.65, flatShading: true })
            );
            tank.position.set(-1.35, 1.92, -2.45);
            tank.castShadow = true;
            root.add(tank);

            const plazaFire = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.20, 0),
                new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 1.8 })
            );
            plazaFire.position.set(0, 0.24, 0.35);
            root.add(plazaFire);
            anim.beacons.push(plazaFire);
        }
    }

    // Spieler & Begleiter auf dem Platz
    if (state) {
        const playerG = buildPlayerGroup(state);
        playerG.position.set(0, 0, 1.35);
        root.add(playerG);
        if (state.companion && state.companion.id) {
            const compG = buildCompanionGroup(state.companion);
            compG.position.set(1.75, 0, 1.85);
            compG.rotation.y = -0.6;
            root.add(compG);
            anim.companions.push(compG);
        }
    }

    return anim;
}

export function buildVaultSceneContent(scene) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.45, flatShading: true });
    const darkWallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78, flatShading: true });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x854d0e, emissiveIntensity: 0.45, roughness: 0.45, flatShading: true });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55, flatShading: true });

    // Korridor dahinter (tiefer Tunnel)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 18), darkWallMat);
    floor.position.set(0, -1.65, -7);
    group.add(floor);
    const ceil = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 18), darkWallMat);
    ceil.position.set(0, 2.35, -7);
    group.add(ceil);
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.2, 18), darkWallMat);
    wallL.position.set(-2.9, 0.35, -7);
    group.add(wallL);
    const wallR = wallL.clone();
    wallR.position.x = 2.9;
    group.add(wallR);

    for (let z = -2; z >= -14; z -= 3) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.25, 0.35), steelMat);
        rib.position.set(0, 2.1, z);
        group.add(rib);
        const lamp = new THREE.Mesh(
            new THREE.BoxGeometry(1.4, 0.08, 0.24),
            new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x39ff14, emissiveIntensity: 1.5 })
        );
        lamp.position.set(0, 1.98, z);
        group.add(lamp);
    }

    // Bunker-Torrahmen
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 4.4, 1.2), steelMat);
    frameL.position.set(-2.4, 0.35, 0);
    group.add(frameL);
    const frameR = frameL.clone();
    frameR.position.x = 2.4;
    group.add(frameR);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.1, 1.2), steelMat);
    frameTop.position.set(0, 2.25, 0);
    group.add(frameTop);

    // Das gezahnte Vault-101-Tor
    const doorPivot = new THREE.Group();
    doorPivot.position.set(0, 0.2, 0.15);

    const doorDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.55, 16), steelMat);
    doorDisc.rotation.x = Math.PI / 2;
    doorDisc.castShadow = true;
    doorPivot.add(doorDisc);

    const yellowRing = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.12, 6, 16), yellowMat);
    yellowRing.position.z = 0.28;
    doorPivot.add(yellowRing);

    const centerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.64, 12), blueMat);
    centerHub.rotation.x = Math.PI / 2;
    doorPivot.add(centerHub);

    // 8 Zahnradspeichen rund um das Tor
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.58), steelMat);
        tooth.position.set(Math.cos(ang) * 1.72, Math.sin(ang) * 1.72, 0);
        tooth.rotation.z = ang;
        doorPivot.add(tooth);
    }

    // Gelbes Warnlicht oben auf dem Rahmen
    const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 8, 6),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 2.0 })
    );
    beacon.position.set(0, 1.72, 0.68);
    group.add(beacon);

    const warnLight = new THREE.PointLight(0xfacc15, 3.6, 10);
    warnLight.position.set(0, 1.6, 1.4);
    group.add(warnLight);

    const tunnelLight = new THREE.PointLight(0x39ff14, 2.8, 16);
    tunnelLight.position.set(0, 1.2, -5.5);
    group.add(tunnelLight);

    group.add(doorPivot);
    scene.add(group);

    return { group, doorPivot, beacon, warnLight };
}
