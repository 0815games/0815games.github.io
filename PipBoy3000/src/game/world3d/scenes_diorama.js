// Pip-Boy 3003 — Phase 1A: 3D-Bühnen für Lager, Städte/Sperrzone & Vault-101-Einzug
import * as THREE from 'three';
import { getBiomePalette, createVaultNumberTexture, createHazardStripeTexture } from './palette.js';
import { buildPlayerGroup, buildCompanionGroup, buildWandererGroup } from './characters.js';
import { getPbrSurfaceMaps, applyTerrainDetailShader, applyFoliageWindShader, applyWaterWaveShader } from './gfx_pipeline.js';

function tagTownInteractive(obj, action, label) {
    if (!obj) return obj;
    obj.userData = obj.userData || {};
    obj.userData.townAction = action;
    obj.userData.townLabel = label;
    return obj;
}

export function isSafariWebKit() {
    if (typeof navigator === 'undefined') return false;
    const ua = String(navigator.userAgent || '');
    return /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS|Android/i.test(ua);
}

export function isMobileSafari() {
    if (!isSafariWebKit()) return false;
    const ua = String(navigator.userAgent || '');
    if (/iPhone|iPad|iPod/i.test(ua)) return true;
    const touchPts = typeof navigator.maxTouchPoints === 'number' ? navigator.maxTouchPoints : 0;
    return touchPts > 1 && /Macintosh/i.test(ua);
}

export function isMobileGpuDevice() {
    if (isMobileSafari()) return true;
    if (typeof navigator === 'undefined') return false;
    const ua = String(navigator.userAgent || '');
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) return true;
    try {
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) {
            return true;
        }
    } catch (_) {}
    return false;
}

export function resolveQualitySetting(tier) {
    let q = tier;
    if (!q && typeof window !== 'undefined') {
        if (window.World3D && typeof window.World3D.getQuality === 'function') q = window.World3D.getQuality();
        else if (window.PipSettings && typeof window.PipSettings.get === 'function') q = window.PipSettings.get('quality3d');
    }
    const safari = isSafariWebKit();
    const mobile = isMobileGpuDevice();
    if (q === 'low') return { tier: 'low', pixelRatioCap: 1, shadowsEnabled: false, shadowSize: 512, particleScale: 0.45, bloomBlurPasses: 2, bloomScale: 0.55 };
    if (q === 'high') {
        return {
            tier: 'high',
            pixelRatioCap: safari ? 1.5 : (mobile ? 1.65 : 2),
            shadowsEnabled: true,
            shadowSize: (safari || mobile) ? 1024 : 2048,
            particleScale: mobile ? 1.15 : 1.4,
            bloomBlurPasses: (safari || mobile) ? 2 : 3,
            bloomScale: mobile ? 0.72 : 1.0
        };
    }
    return {
        tier: 'medium',
        pixelRatioCap: safari ? 1.25 : (mobile ? 1.35 : 1.5),
        shadowsEnabled: true,
        shadowSize: (safari || mobile) ? 512 : 1024,
        particleScale: mobile ? 0.85 : 1.0,
        bloomBlurPasses: 2,
        bloomScale: mobile ? 0.62 : 0.82
    };
}

export function createSceneWebGLRenderer(canvas = null, quality = null) {
    const q = resolveQualitySetting(quality);
    const mobileSafari = isMobileSafari();
    const shadowsOn = mobileSafari ? (q.tier === 'high' && q.shadowsEnabled) : q.shadowsEnabled;
    const pxCap = mobileSafari ? Math.min(q.pixelRatioCap, q.tier === 'high' ? 1.35 : 1.05) : q.pixelRatioCap;
    const opts = {
        antialias: !mobileSafari && q.tier !== 'low',
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: true
    };
    if (canvas) opts.canvas = canvas;
    const r = new THREE.WebGLRenderer(opts);
    r.setPixelRatio(Math.min(typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1, pxCap));
    r.shadowMap.enabled = shadowsOn;
    r.shadowMap.type = THREE.PCFShadowMap;
    if ('outputColorSpace' in r && THREE.SRGBColorSpace) {
        r.outputColorSpace = THREE.SRGBColorSpace;
    }
    if ('toneMapping' in r && THREE.ACESFilmicToneMapping !== undefined) {
        r.toneMapping = THREE.ACESFilmicToneMapping;
        r.toneMappingExposure = 1.14;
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
        city:           { look: [0, 0.95, -0.2],  offset: [0.3, 4.3, 7.4] },
        ghost_boss:     { look: [0, 0.85, -1.6],  offset: [0.2, 2.5, 2.2] },
        ghost_scavenge: { look: [-2.1, 0.75, 0.8], offset: [-1.8, 2.4, 4.3] }
    }
};

export function resolveSceneCameraPreset(kind, opts = {}) {
    if (kind === 'minigame') {
        return { look: [0, 0.48, 0], offset: [0.0, 1.38, 3.05] };
    }
    if (kind === 'char') {
        if (String(opts?.subView || '') === 'gameover') {
            return { look: [0, 0.28, 0.05], offset: [0.18, 1.45, 2.75] };
        }
        return { look: [0, 0.68, 0], offset: [0.14, 1.25, 3.35] };
    }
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
    const campLvl = Math.max(1, Math.min(15, Number(opts.campLevel) || Number(state?.camp?.level) || 1));
    const subView = String(opts.subView || 'main');
    const cookMethod = String(opts.cookMethod || 'grill');

    const anim = {
        flames: [],
        embers: [],
        smokePuffs: [],
        chestLid: null,
        pot: null,
        fireLight: null,
        companions: [],
        player: null,
        beacons: []
    };

    const pbrMaps = getPbrSurfaceMaps();
    // Schwebender Lager-Sockel
    const campFloorMat = new THREE.MeshStandardMaterial({
        color: pal.floor,
        bumpMap: pbrMaps.soilBump,
        bumpScale: 0.032,
        roughness: 0.92,
        flatShading: true
    });
    applyTerrainDetailShader(campFloorMat);
    const island = new THREE.Mesh(
        new THREE.CylinderGeometry(3.8, 3.3, 0.55, 10),
        campFloorMat
    );
    island.position.y = -0.28;
    island.receiveShadow = true;
    root.add(island);

    const plinth = new THREE.Mesh(
        new THREE.ConeGeometry(3.25, 1.8, 8),
        new THREE.MeshStandardMaterial({
            color: pal.plinth,
            bumpMap: pbrMaps.rockBump,
            bumpScale: 0.035,
            roughness: 0.96,
            flatShading: true
        })
    );
    plinth.rotation.x = Math.PI;
    plinth.position.y = -1.42;
    root.add(plinth);

    // Kiesel & Bäume am Rand
    const treeMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true });
    applyFoliageWindShader(treeMat);
    const trunkMat = new THREE.MeshStandardMaterial({
        color: 0x5c3e28,
        bumpMap: pbrMaps.woodBump,
        bumpScale: 0.025,
        roughness: 0.9,
        flatShading: true
    });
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

    // Glut-Partikel über dem Feuer + sanfter Rauch
    const emberMat = new THREE.MeshBasicMaterial({ color: opts.cookingActive ? 0x39ff14 : 0xfbbf24 });
    for (let i = 0; i < 8; i++) {
        const emb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), emberMat);
        emb.position.set((Math.sin(i * 2.1) * 0.18), 0.35 + i * 0.14, (Math.cos(i * 1.7) * 0.18));
        fireGroup.add(emb);
        anim.embers.push({ mesh: emb, phase: i * 0.9, baseX: emb.position.x, baseZ: emb.position.z });
    }
    const campSmokeMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.28 });
    for (let sIdx = 0; sIdx < 4; sIdx++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.09 + (sIdx % 2) * 0.035, 0), campSmokeMat);
        puff.position.set(0, 0.72 + sIdx * 0.22, 0);
        fireGroup.add(puff);
        anim.smokePuffs.push({ mesh: puff, baseX: 0, baseZ: 0, baseY: 0.72, phase: sIdx * 0.24 });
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

    // Geleuchteter Sturm-Laternenpfosten, Kanister & Vorratskisten (für mehr Lager-Atmosphäre ab Lv 1)
    const lanternPost = new THREE.Group();
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 1.35, 5), trunkMat);
    lPole.position.y = 0.67;
    lPole.castShadow = true;
    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.04), trunkMat);
    lArm.position.set(0.14, 1.30, 0);
    const lLamp = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.095, 0),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.8 })
    );
    lLamp.position.set(0.26, 1.18, 0);
    lanternPost.add(lPole, lArm, lLamp);
    lanternPost.position.set(-1.05, 0, -0.78);
    root.add(lanternPost);
    if (!anim.lanterns) anim.lanterns = [];
    anim.lanterns.push(lLamp);

    const jerrycan = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.30, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.35, roughness: 0.55, flatShading: true })
    );
    jerrycan.position.set(-1.74, 0.15, 0.24);
    jerrycan.rotation.y = 0.48;
    jerrycan.castShadow = true;
    root.add(jerrycan);
    const supplyBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.24, 0.30),
        new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.85, flatShading: true })
    );
    supplyBox.position.set(-1.58, 0.12, 0.68);
    supplyBox.rotation.y = -0.25;
    supplyBox.castShadow = true;
    root.add(supplyBox);

    // Camp 2.0 (Lv 11..15): Bastion-Stahlwände, Feldtüftler-Werkbank, RAD-Wäscher, Wachturm & Funkbake
    if (campLvl >= 11) {
        const bastionSteelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4, flatShading: true });
        for (const [bx, bz, ry] of [[-2.15, -0.55, 0.35], [-1.95, 1.35, -0.4], [2.15, -0.45, -0.35]]) {
            const wall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 1.15), bastionSteelMat);
            wall.position.set(bx, 0.36, bz);
            wall.rotation.y = ry;
            wall.castShadow = true;
            root.add(wall);
        }
        const bench = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.46, 0.42), trunkMat);
        bench.position.set(1.65, 0.23, -0.85);
        bench.rotation.y = -0.45;
        root.add(bench);
        const vise = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.16), bastionSteelMat);
        vise.position.set(1.58, 0.53, -0.80);
        root.add(vise);
    }
    if (campLvl >= 12) {
        const scrubberBase = new THREE.Mesh(
            new THREE.CylinderGeometry(0.22, 0.28, 0.85, 8),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.38, flatShading: true })
        );
        scrubberBase.position.set(-1.68, 0.42, -0.95);
        root.add(scrubberBase);
        const scrubberCore = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.16, 0),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.65 })
        );
        scrubberCore.position.set(-1.68, 1.04, -0.95);
        root.add(scrubberCore);
        anim.beacons.push(scrubberCore);
    }
    if (campLvl >= 13) {
        const turretGroup = new THREE.Group();
        turretGroup.position.set(1.92, 0, 0.42);
        const triBase = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.28, 0.62, 6),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
        );
        triBase.position.y = 0.31;
        const turretHead = new THREE.Mesh(
            new THREE.BoxGeometry(0.36, 0.24, 0.46),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 })
        );
        turretHead.position.y = 0.72;
        const barrel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.04, 0.45, 6),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75 })
        );
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.72, 0.36);
        const optic = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 6, 5),
            new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.8 })
        );
        optic.position.set(0, 0.85, 0.16);
        turretGroup.add(triBase, turretHead, barrel, optic);
        turretGroup.rotation.y = -0.65;
        root.add(turretGroup);
    }
    if (campLvl >= 15) {
        const mast = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.09, 2.35, 6),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35 })
        );
        mast.position.set(-1.35, 1.18, -1.65);
        root.add(mast);
        const beaconOrb = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.18, 0),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 2.0 })
        );
        beaconOrb.position.set(-1.35, 2.48, -1.65);
        root.add(beaconOrb);
        anim.beacons.push(beaconOrb);
    }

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
    const subView = String(opts.subView || 'city');
    const isGhost = cityId === 'ghost_city';
    const isArroyo = cityId === 'new_arroyo';
    const isCitadel = cityId === 'steel_citadel';
    const cityUpgradeLvl = isGhost ? 0 : Math.max(0, Math.min(3, Number(opts.cityUpgradeLvl ?? (state?.cityUpgrades ? state.cityUpgrades[cityId] : undefined) ?? (typeof window !== 'undefined' && window.CityReputation ? window.CityReputation.getUpgradeLevel(state, cityId) : 0)) || 0));

    const anim = {
        radarDish: null,
        windRotors: [],
        smokePuffs: [],
        banners: [],
        spores: [],
        lights: [],
        companions: [],
        beacons: [],
        scanBar: null,
        sparkCore: null
    };

    // Phase 1E + 3: Dedizierte 3D-Innenraum-Bühnen für alle Stadt-Stationen (inkl. Arena, Rathaus/Platz, Kopfgeld & Begleiter)
    if (!isGhost && ['clinic', 'crafting', 'shop', 'citadel_arena', 'bounties', 'companions', 'town_square'].includes(subView)) {
        const preset = resolveSceneCameraPreset('town', { cityId, subView });
        const cx = preset.look[0];
        const cz = preset.look[2];
        const room = new THREE.Group();
        room.position.set(cx, 0, cz);

        const floorCol = subView === 'clinic' ? 0x0f241c
            : (subView === 'crafting' ? 0x1e242b
            : (subView === 'citadel_arena' ? 0x1f2937
            : (subView === 'bounties' ? 0x2b1d12
            : (subView === 'companions' ? 0x1a2618
            : (subView === 'town_square' ? (isArroyo ? 0x1b4332 : (isCitadel ? 0x28313b : 0x433423)) : 0x3b2c1e)))));
        const roomFloor = new THREE.Mesh(
            new THREE.BoxGeometry(3.8, 0.22, 2.8),
            new THREE.MeshStandardMaterial({ color: floorCol, roughness: 0.85, flatShading: true })
        );
        roomFloor.position.y = -0.11;
        roomFloor.receiveShadow = true;
        room.add(roomFloor);

        const backWallCol = subView === 'clinic' ? 0xcbd5e1
            : (subView === 'crafting' ? 0x334155
            : (subView === 'citadel_arena' ? 0x475569
            : (subView === 'bounties' ? 0x5c3a21
            : (subView === 'companions' ? 0x3f2e1f
            : (subView === 'town_square' ? (isCitadel ? 0x475569 : (isArroyo ? 0x715239 : 0x6b5344)) : 0x573b26)))));
        const backWall = new THREE.Mesh(
            new THREE.BoxGeometry(3.8, 1.85, 0.16),
            new THREE.MeshStandardMaterial({ color: backWallCol, roughness: 0.82, flatShading: true })
        );
        backWall.position.set(0, 0.92, -1.32);
        room.add(backWall);

        if (subView === 'clinic') {
            // Auto-Doc Liege + beweglicher Scan-Bogen + Monitor + Doc-NPC
            const bed = new THREE.Mesh(
                new THREE.BoxGeometry(1.65, 0.34, 0.72),
                new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, flatShading: true })
            );
            bed.position.set(-0.25, 0.25, 0.1);
            room.add(bed);
            const pillow = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.12, 0.56),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 })
            );
            pillow.position.set(-0.85, 0.48, 0.1);
            room.add(pillow);

            const archMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.8 });
            const arch = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 6, 14, Math.PI), archMat);
            arch.rotation.y = Math.PI / 2;
            arch.position.set(-0.25, 0.42, 0.1);
            room.add(arch);

            const scanBar = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.05, 0.74),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.6 })
            );
            scanBar.position.set(-0.25, 0.92, 0.1);
            room.add(scanBar);
            anim.scanBar = scanBar;

            const crossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.2 });
            const cH = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.06), crossMat);
            cH.position.set(0, 1.35, -1.2);
            room.add(cH);
            const cV = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.54, 0.06), crossMat);
            cV.position.set(0, 1.35, -1.2);
            room.add(cV);

            const doc = buildWandererGroup(0xf8fafc, 0x94a3b8);
            doc.position.set(1.05, 0, -0.35);
            doc.rotation.y = Math.PI - 0.35;
            room.add(doc);

            const medLight = new THREE.PointLight(0x22d3ee, 2.8, 7);
            medLight.position.set(0, 1.8, 0.4);
            room.add(medLight);
            anim.lights.push(medLight);
        } else if (subView === 'crafting') {
            // Stahl-Werkbank + Schraubstock + Laser-Schweißarm + Funken + Blaupause
            const bench = new THREE.Mesh(
                new THREE.BoxGeometry(2.15, 0.16, 0.95),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78, flatShading: true })
            );
            bench.position.set(0, 0.58, 0.08);
            room.add(bench);
            for (const [lx, lz] of [[-0.9, -0.3], [0.9, -0.3], [-0.9, 0.45], [0.9, 0.45]]) {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.12), new THREE.MeshStandardMaterial({ color: 0x475569 }));
                leg.position.set(lx, 0.28, lz);
                room.add(leg);
            }
            const vise = new THREE.Mesh(
                new THREE.BoxGeometry(0.30, 0.22, 0.24),
                new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.55, roughness: 0.35 })
            );
            vise.position.set(-0.72, 0.77, 0.28);
            room.add(vise);

            const blueprint = new THREE.Mesh(
                new THREE.BoxGeometry(0.82, 0.03, 0.54),
                new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x22d3ee, emissiveIntensity: 0.75 })
            );
            blueprint.position.set(0.38, 0.68, 0.12);
            room.add(blueprint);

            const gunStock = new THREE.Mesh(
                new THREE.BoxGeometry(0.68, 0.14, 0.10),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 })
            );
            gunStock.position.set(-0.08, 0.75, 0.14);
            room.add(gunStock);

            const armBase = new THREE.Mesh(
                new THREE.CylinderGeometry(0.08, 0.10, 0.72, 8),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6 })
            );
            armBase.position.set(-0.22, 1.0, -0.25);
            armBase.rotation.x = 0.45;
            room.add(armBase);

            const sparkCore = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.12, 0),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf97316, emissiveIntensity: 2.0 })
            );
            sparkCore.position.set(-0.08, 0.88, 0.14);
            room.add(sparkCore);
            anim.sparkCore = sparkCore;

            const pegBoard = new THREE.Mesh(
                new THREE.BoxGeometry(1.75, 0.72, 0.06),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
            );
            pegBoard.position.set(0, 1.25, -1.2);
            room.add(pegBoard);
            const toolMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.3 });
            for (const [tx, ty, tw, th] of [[-0.58, 1.26, 0.07, 0.42], [-0.34, 1.28, 0.12, 0.34], [-0.08, 1.24, 0.06, 0.46], [0.22, 1.32, 0.26, 0.09]]) {
                const tool = new THREE.Mesh(new THREE.BoxGeometry(tw, th, 0.05), toolMat);
                tool.position.set(tx, ty, -1.14);
                room.add(tool);
            }
            const crtGlow = new THREE.Mesh(
                new THREE.BoxGeometry(0.36, 0.28, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x052e16, emissive: 0x39ff14, emissiveIntensity: 0.95 })
            );
            crtGlow.position.set(0.62, 1.26, -1.15);
            room.add(crtGlow);

            const weldLight = new THREE.PointLight(0xfacc15, 2.6, 6);
            weldLight.position.set(0, 1.5, 0.5);
            room.add(weldLight);
            anim.lights.push(weldLight);
        } else if (subView === 'shop') {
            // Handelsposten-Tresen + Kasse + Auslagenregal + Händler-NPC
            const counter = new THREE.Mesh(
                new THREE.BoxGeometry(2.35, 0.74, 0.68),
                new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.85, flatShading: true })
            );
            counter.position.set(0, 0.37, 0.22);
            room.add(counter);

            const register = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.28, 0.32),
                new THREE.MeshStandardMaterial({ color: 0xca8a04, metalness: 0.6, roughness: 0.35 })
            );
            register.position.set(0.58, 0.88, 0.22);
            room.add(register);

            const crate = new THREE.Mesh(
                new THREE.BoxGeometry(0.45, 0.28, 0.36),
                new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.75, flatShading: true })
            );
            crate.position.set(-0.55, 0.88, 0.22);
            room.add(crate);
            const neonSign = new THREE.Mesh(
                new THREE.BoxGeometry(1.35, 0.22, 0.06),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.35 })
            );
            neonSign.position.set(0, 1.58, -1.2);
            room.add(neonSign);
            if (!anim.neonSigns) anim.neonSigns = [];
            anim.neonSigns.push(neonSign);

            const shelf = new THREE.Mesh(
                new THREE.BoxGeometry(2.2, 1.15, 0.32),
                new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.88, flatShading: true })
            );
            shelf.position.set(0, 0.85, -1.05);
            room.add(shelf);
            for (const [bx, col] of [[-0.65, 0xef4444], [-0.2, 0x39ff14], [0.25, 0x22d3ee], [0.7, 0xfacc15]]) {
                const bottle = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.06, 0.08, 0.28, 8),
                    new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.7 })
                );
                bottle.position.set(bx, 1.18, -0.88);
                room.add(bottle);
            }

            const trader = buildWandererGroup(0xd97706, 0x451a03);
            trader.position.set(0, 0, -0.45);
            trader.rotation.y = Math.PI;
            room.add(trader);

            const shopLight = new THREE.PointLight(0xfef08a, 2.8, 7);
            shopLight.position.set(0, 1.85, 0.55);
            room.add(shopLight);
            anim.lights.push(shopLight);
        } else if (subView === 'citadel_arena') {
            // Stählerner Ring: Oktagon-Kampfring, Warnbarrieren, Sparring-Puppe & Flutlicht
            const ringMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x854d0e, emissiveIntensity: 0.45, metalness: 0.4, roughness: 0.45 });
            const cageRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.08, 6, 8), ringMat);
            cageRing.rotation.x = Math.PI / 2;
            cageRing.position.set(0, 0.08, 0.08);
            room.add(cageRing);

            for (let p = 0; p < 4; p++) {
                const ang = (p * Math.PI) / 2 + Math.PI / 4;
                const post = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.06, 0.07, 1.15, 6),
                    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35 })
                );
                post.position.set(Math.cos(ang) * 1.18, 0.58, 0.08 + Math.sin(ang) * 1.18);
                room.add(post);
                const lamp = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.09, 0),
                    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.5 })
                );
                lamp.position.set(post.position.x, 1.2, post.position.z);
                room.add(lamp);
                anim.beacons.push(lamp);
            }
            if (state) {
                const fighter = buildPlayerGroup(state);
                fighter.position.set(-0.52, 0, 0.25);
                fighter.rotation.y = -1.30;
                room.add(fighter);
            }
            const sparringBot = buildWandererGroup(0x991b1b, 0x334155);
            sparringBot.position.set(0.55, 0, -0.05);
            sparringBot.rotation.y = Math.PI - 1.30;
            room.add(sparringBot);

            const arenaLight = new THREE.PointLight(0x38bdf8, 3.0, 8);
            arenaLight.position.set(0, 2.0, 0.2);
            room.add(arenaLight);
            anim.lights.push(arenaLight);
        } else if (subView === 'bounties') {
            // Sheriff-Kopfgeld-Wand mit Steckbriefen, Öllampe & Waffentruhe
            const board = new THREE.Mesh(
                new THREE.BoxGeometry(2.3, 1.15, 0.14),
                new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.86, flatShading: true })
            );
            board.position.set(0, 0.96, -1.16);
            room.add(board);
            for (const [fx, fy, fcol] of [[-0.72, 1.08, 0xfef3c7], [-0.24, 0.98, 0xfde68a], [0.24, 1.12, 0xfecaca], [0.72, 0.96, 0xfef3c7]]) {
                const poster = new THREE.Mesh(
                    new THREE.BoxGeometry(0.34, 0.44, 0.04),
                    new THREE.MeshStandardMaterial({ color: fcol, emissive: 0x78350f, emissiveIntensity: 0.28 })
                );
                poster.position.set(fx, fy, -1.07);
                room.add(poster);
            }
            const desk = new THREE.Mesh(
                new THREE.BoxGeometry(1.65, 0.62, 0.65),
                new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85, flatShading: true })
            );
            desk.position.set(0, 0.31, 0.18);
            room.add(desk);
            const lantern = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.11, 0),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf97316, emissiveIntensity: 1.7 })
            );
            lantern.position.set(0.52, 0.76, 0.18);
            room.add(lantern);
            anim.beacons.push(lantern);
            const bountyLight = new THREE.PointLight(0xfef08a, 2.5, 6);
            bountyLight.position.set(0, 1.65, 0.35);
            room.add(bountyLight);
            anim.lights.push(bountyLight);
        } else if (subView === 'companions') {
            // Gefährten-Lounge: Zeltplane, Vorräte, Kisten & Begleiter neben Spieler
            const canopy = new THREE.Mesh(
                new THREE.BoxGeometry(3.2, 0.12, 2.2),
                new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.9, flatShading: true })
            );
            canopy.position.set(0, 1.68, -0.2);
            canopy.rotation.x = 0.12;
            room.add(canopy);
            const crate = new THREE.Mesh(
                new THREE.BoxGeometry(0.65, 0.48, 0.55),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
            );
            crate.position.set(-1.1, 0.24, -0.45);
            room.add(crate);
            if (state) {
                const p = buildPlayerGroup(state);
                p.position.set(-0.35, 0, 0.25);
                p.rotation.y = Math.PI;
                room.add(p);
            }
            const compData = (state && state.companion && state.companion.id) ? state.companion : { id: 'dogmeat', name: 'Streuner' };
            const compG = buildCompanionGroup(compData);
            compG.position.set(0.55, 0, 0.25);
            compG.rotation.y = Math.PI - 0.35;
            room.add(compG);
            anim.companions.push(compG);
            const loungeLight = new THREE.PointLight(0xfb923c, 2.6, 6);
            loungeLight.position.set(0, 1.4, 0.5);
            room.add(loungeLight);
            anim.lights.push(loungeLight);
        } else if (subView === 'town_square') {
            // Stadtplatz & Rathaus-Fassade mit lokalem Wahrzeichen + Siedlern
            const hallFacade = new THREE.Mesh(
                new THREE.BoxGeometry(2.6, 1.55, 0.45),
                new THREE.MeshStandardMaterial({ color: isCitadel ? 0x334155 : (isArroyo ? 0x713f12 : 0x6b5344), roughness: 0.85, flatShading: true })
            );
            hallFacade.position.set(0, 0.78, -0.95);
            room.add(hallFacade);
            const emblem = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.22, 0),
                new THREE.MeshStandardMaterial({ color: isArroyo ? 0x38bdf8 : (isCitadel ? 0x39ff14 : 0xfacc15), emissive: isArroyo ? 0x0284c7 : 0xca8a04, emissiveIntensity: 1.3 })
            );
            emblem.position.set(0, 0.92, 0.15);
            room.add(emblem);
            anim.beacons.push(emblem);
            const npcL = buildWandererGroup(0xd97706, 0x451a03);
            npcL.position.set(-0.85, 0, 0.15);
            npcL.rotation.y = Math.PI + 0.45;
            room.add(npcL);
            const npcR = buildWandererGroup(0x0284c7, 0x1e293b);
            npcR.position.set(0.85, 0, 0.15);
            npcR.rotation.y = Math.PI - 0.45;
            room.add(npcR);
            const squareLight = new THREE.PointLight(0xfef3c7, 2.8, 7);
            squareLight.position.set(0, 1.85, 0.6);
            room.add(squareLight);
            anim.lights.push(squareLight);
        }

        root.add(room);
        return anim;
    }

    // Geisterstadt-Innenbühnen für Boss-Altar & Plünder-Schacht
    if (isGhost && (subView === 'ghost_boss' || subView === 'ghost_scavenge')) {
        const preset = resolveSceneCameraPreset('ghost_city', { cityId: 'ghost_city', subView });
        const room = new THREE.Group();
        room.userData.cityProp = `${subView}_stage`;
        room.position.set(preset.look[0], 0, preset.look[2]);
        const floor = new THREE.Mesh(
            new THREE.BoxGeometry(3.8, 0.22, 2.8),
            new THREE.MeshStandardMaterial({ color: 0x160f21, roughness: 0.9, flatShading: true })
        );
        floor.position.y = -0.11;
        room.add(floor);

        if (subView === 'ghost_boss') {
            const altar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.95, 1.15, 0.42, 8),
                new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.75, flatShading: true })
            );
            altar.position.set(0, 0.21, -0.2);
            room.add(altar);

            const core = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.32, 0),
                new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xa855f7, emissiveIntensity: 2.0, flatShading: true })
            );
            core.position.set(0, 1.05, -0.2);
            room.add(core);
            anim.beacons.push(core);

            for (const sx of [-1.25, 1.25]) {
                const col = new THREE.Mesh(
                    new THREE.BoxGeometry(0.34, 1.5, 0.34),
                    new THREE.MeshStandardMaterial({ color: 0x2e1065, roughness: 0.85, flatShading: true })
                );
                col.position.set(sx, 0.75, -0.85);
                col.rotation.z = sx > 0 ? -0.1 : 0.1;
                room.add(col);
            }
            // Einzigartiger 3D-Reaktor-Wächter-Boss (Atom-Sentinel mit Schulterspulen, Brustkern & Energieklauen)
            const bossFig = new THREE.Group();
            const hullMat = new THREE.MeshStandardMaterial({ color: 0x3b0764, metalness: 0.65, roughness: 0.35, flatShading: true });
            const plateMat = new THREE.MeshStandardMaterial({ color: 0x6b21a8, metalness: 0.55, roughness: 0.4, flatShading: true });
            const plasmaMat = new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xd946ef, emissiveIntensity: 1.9, flatShading: true });
            for (const lx of [-0.18, 0.18]) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.48, 6), hullMat);
                leg.position.set(lx, 0.24, 0);
                const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.24), plateMat);
                foot.position.set(lx, 0.04, 0.04);
                bossFig.add(leg, foot);
            }
            const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.52, 8), hullMat);
            chest.position.y = 0.72;
            const reactorChest = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), plasmaMat);
            reactorChest.position.set(0, 0.74, 0.26);
            bossFig.add(chest, reactorChest);
            for (const sx of [-1, 1]) {
                const pauldron = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), plateMat);
                pauldron.position.set(sx * 0.38, 0.90, 0);
                const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.28, 6), plasmaMat);
                coil.position.set(sx * 0.42, 1.08, -0.05);
                coil.rotation.z = sx * -0.25;
                const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.42, 6), hullMat);
                arm.position.set(sx * 0.40, 0.64, 0.12);
                arm.rotation.x = -0.55;
                const claw = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 4), plasmaMat);
                claw.position.set(sx * 0.40, 0.46, 0.34);
                claw.rotation.x = Math.PI / 2;
                bossFig.add(pauldron, coil, arm, claw);
            }
            const helm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.24, 6), plateMat);
            helm.position.y = 1.08;
            const visor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.08), plasmaMat);
            visor.position.set(0, 1.09, 0.14);
            bossFig.add(helm, visor);
            bossFig.position.set(0, 0.42, -0.2);
            room.add(bossFig);
            anim.beacons.push(reactorChest);

            const bossLight = new THREE.PointLight(0xd946ef, 3.2, 7);
            bossLight.position.set(0, 1.85, 0.45);
            room.add(bossLight);
            anim.lights.push(bossLight);
        } else {
            const hatch = new THREE.Mesh(
                new THREE.BoxGeometry(1.5, 0.32, 1.3),
                new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.45, flatShading: true })
            );
            hatch.position.set(-0.35, 0.16, -0.25);
            hatch.rotation.z = 0.08;
            room.add(hatch);

            for (const [bx, bz] of [[0.85, -0.5], [1.1, 0.15]]) {
                const barrel = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.18, 0.18, 0.58, 8),
                    new THREE.MeshStandardMaterial({ color: 0x14532d, emissive: 0x166534, emissiveIntensity: 0.4, flatShading: true })
                );
                barrel.position.set(bx, 0.29, bz);
                room.add(barrel);
            }

            const crate = new THREE.Mesh(
                new THREE.BoxGeometry(0.75, 0.44, 0.52),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82, flatShading: true })
            );
            crate.position.set(0.25, 0.22, 0.35);
            room.add(crate);

            const lootOrb = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.14, 0),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.8 })
            );
            lootOrb.position.set(0.25, 0.72, 0.35);
            room.add(lootOrb);
            anim.beacons.push(lootOrb);

            const scavLight = new THREE.PointLight(0x39ff14, 2.5, 6);
            scavLight.position.set(0, 1.5, 0.4);
            room.add(scavLight);
            anim.lights.push(scavLight);
        }

        root.add(room);
        return anim;
    }

    const floorCol = isGhost ? 0x1e1628 : (isArroyo ? 0x2c5634 : (isCitadel ? 0x333b44 : 0x5c4a35));
    const plinthCol = isGhost ? 0x120a1c : (isArroyo ? 0x233827 : (isCitadel ? 0x1e252d : 0x3b2d20));

    const pbrTownMaps = getPbrSurfaceMaps();
    // Stadt-Sockel
    const townPlatformMat = new THREE.MeshStandardMaterial({
        color: floorCol,
        bumpMap: isCitadel ? pbrTownMaps.asphaltBump : pbrTownMaps.soilBump,
        bumpScale: 0.032,
        roughness: 0.9,
        flatShading: true
    });
    applyTerrainDetailShader(townPlatformMat);
    const platform = new THREE.Mesh(
        new THREE.CylinderGeometry(5.6, 5.1, 0.65, 12),
        townPlatformMat
    );
    platform.position.y = -0.33;
    platform.receiveShadow = true;
    root.add(platform);

    const under = new THREE.Mesh(
        new THREE.ConeGeometry(4.9, 2.5, 8),
        new THREE.MeshStandardMaterial({
            color: plinthCol,
            bumpMap: pbrTownMaps.rockBump,
            bumpScale: 0.035,
            roughness: 0.98,
            flatShading: true
        })
    );
    under.rotation.x = Math.PI;
    under.position.y = -1.9;
    root.add(under);

    // Stadtmauer / Pfähle im Hintergrund
    const wallMat = new THREE.MeshStandardMaterial({
        color: isCitadel ? 0x475569 : (isGhost ? 0x312e81 : (isArroyo ? 0x78553a : 0x6b5344)),
        bumpMap: isCitadel ? pbrTownMaps.metalBump : pbrTownMaps.masonryBump,
        bumpScale: 0.028,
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
            tagTownInteractive(b, 'ghost_scavenge', 'RUINEN PLÜNDERN');
            root.add(b);
            const glowWin = new THREE.Mesh(
                new THREE.BoxGeometry(rw * 0.45, 0.25, rd + 0.05),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.1 })
            );
            glowWin.position.set(rx, rh * 0.65, rz);
            glowWin.rotation.z = tilt;
            tagTownInteractive(glowWin, 'ghost_scavenge', 'RUINEN PLÜNDERN');
            root.add(glowWin);
        }

        // Strahlungs-Tresor / Funkbake in der Mitte
        const beaconTower = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.26, 2.4, 6),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.6 })
        );
        beaconTower.position.set(0, 1.2, -0.6);
        tagTownInteractive(beaconTower, 'ghost_boss', 'REAKTOR-WÄCHTER');
        root.add(beaconTower);
        const beaconOrb = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.28, 0),
            new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.8 })
        );
        beaconOrb.position.set(0, 2.55, -0.6);
        tagTownInteractive(beaconOrb, 'ghost_boss', 'REAKTOR-WÄCHTER');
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
        trader.rotation.y = Math.PI;
        shopG.add(trader);
        shopG.position.set(-2.45, 0, -0.65);
        shopG.rotation.y = 0.35;
        tagTownInteractive(shopG, 'shop', 'HANDELSPOSTEN');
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
        doc.rotation.y = Math.PI;
        clinicG.add(doc);
        clinicG.position.set(2.45, 0, -0.7);
        clinicG.rotation.y = -0.35;
        tagTownInteractive(clinicG, 'clinic', isCitadel ? 'ZITADELLEN-MEDBAY' : (isArroyo ? 'KRÄUTER-KLINIK' : 'KLINIK'));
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
        tagTownInteractive(benchG, 'crafting', isCitadel ? 'PANZER-WERKBANK' : 'WERKBANK');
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
        tagTownInteractive(boardG, 'bounties', 'SCHWARZES BRETT');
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
        tagTownInteractive(cartG, 'caravan_travel', 'KARAWANEN-TOR');
        root.add(cartG);

        // 5b) BEGLEITER-TREFF (rechts, +1.8, +1.8)
        const compCampG = new THREE.Group();
        const compPost = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.08, 1.05, 6),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
        );
        compPost.position.y = 0.52;
        compCampG.add(compPost);
        const compLantern = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.16, 0),
            new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.4 })
        );
        compLantern.position.y = 1.12;
        compCampG.add(compLantern);
        compCampG.position.set(1.75, 0, 1.85);
        tagTownInteractive(compCampG, 'companions', 'BEGLEITER-TREFF');
        root.add(compCampG);

        // 6) STADT-SPEZIFISCHES ZENTRUM
        if (isArroyo) {
            // Oasen-Quelle & Hydroponik-Kuppel
            const poolMat = new THREE.MeshStandardMaterial({
                color: 0x0ea5e9,
                emissive: 0x0369a1,
                emissiveIntensity: 0.55,
                bumpMap: pbrTownMaps.waterWaveBump,
                bumpScale: 0.024,
                roughness: 0.18,
                metalness: 0.15,
                transparent: true,
                opacity: 0.9
            });
            applyWaterWaveShader(poolMat);
            const pool = new THREE.Mesh(
                new THREE.CylinderGeometry(1.05, 1.05, 0.14, 14),
                poolMat
            );
            pool.position.set(0, 0.04, 0.25);
            tagTownInteractive(pool, 'town_square', 'STADTPLATZ & OASE');
            root.add(pool);

            const dome = new THREE.Mesh(
                new THREE.SphereGeometry(0.85, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x15803d, emissiveIntensity: 0.45, transparent: true, opacity: 0.55, flatShading: true })
            );
            dome.position.set(-1.3, 0, -2.1);
            tagTownInteractive(dome, 'town_square', 'HYDROPONIK & STADTPLATZ');
            root.add(dome);

            // Windpumpen-Mast & rotierendes Windrad neben der Oase
            const windPole = new THREE.Mesh(
                new THREE.CylinderGeometry(0.05, 0.08, 2.25, 6),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.45, roughness: 0.5 })
            );
            windPole.position.set(1.55, 1.12, -2.35);
            root.add(windPole);
            const rotor = new THREE.Group();
            rotor.position.set(1.55, 2.15, -2.25);
            const bladeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.5, roughness: 0.4 });
            for (let b = 0; b < 4; b++) {
                const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.65, 0.03), bladeMat);
                blade.rotation.z = (b * Math.PI) / 2;
                blade.position.set(Math.sin(blade.rotation.z) * -0.30, Math.cos(blade.rotation.z) * 0.30, 0);
                rotor.add(blade);
            }
            root.add(rotor);
            anim.windRotors.push(rotor);

            const oasisLight = new THREE.PointLight(0x22d3ee, 2.2, 7.5);
            oasisLight.position.set(0, 1.35, 0.25);
            root.add(oasisLight);
            anim.lights.push(oasisLight);

            const flyMat = new THREE.MeshBasicMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.85 });
            for (let fi = 0; fi < 10; fi++) {
                const ff = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), flyMat);
                ff.position.set(Math.sin(fi * 1.4) * 1.8, 0.35 + (fi % 4) * 0.22, Math.cos(fi * 1.9) * 1.6);
                root.add(ff);
                anim.spores.push({ mesh: ff, phase: fi * 0.75, baseY: ff.position.y });
            }
        } else if (isCitadel) {
            // Stählerner Arena-Ring im Zentrum + Radar-Schüssel auf Wachturm
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(1.18, 0.11, 6, 16),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.35, flatShading: true })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.set(0, 0.12, 0.4);
            tagTownInteractive(ring, 'citadel_arena', 'STÄHLERNER RING');
            root.add(ring);

            const tower = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.45, 2.2, 6),
                new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5, roughness: 0.45, flatShading: true })
            );
            tower.position.set(1.65, 1.1, -2.55);
            tower.castShadow = true;
            tagTownInteractive(tower, 'town_square', 'STADTPLATZ & BEWOHNER');
            root.add(tower);

            const dish = new THREE.Mesh(
                new THREE.ConeGeometry(0.42, 0.28, 8),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7, flatShading: true })
            );
            dish.position.set(1.65, 2.35, -2.55);
            dish.rotation.x = 0.7;
            tagTownInteractive(dish, 'town_square', 'STADTPLATZ & BEWOHNER');
            root.add(dish);
            anim.radarDish = dish;

            // 4 wehende Bruderschafts-Banner auf Lanzen rund um den Arena-Ring
            const poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.35 });
            const clothMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0x450a0a, emissiveIntensity: 0.35, roughness: 0.85, side: THREE.DoubleSide });
            for (const [bx, bz] of [[-1.35, -0.45], [1.35, -0.45], [-1.35, 1.25], [1.35, 1.25]]) {
                const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 1.45, 6), poleMat);
                pole.position.set(bx, 0.72, bz);
                root.add(pole);
                const clothPivot = new THREE.Group();
                clothPivot.position.set(bx, 1.38, bz);
                const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.56, 0.025), clothMat);
                cloth.position.set(0, -0.28, 0.03);
                clothPivot.add(cloth);
                root.add(clothPivot);
                anim.banners.push(clothPivot);
            }

            const arenaLight = new THREE.PointLight(0x38bdf8, 2.1, 8.5);
            arenaLight.position.set(0, 2.1, 0.4);
            root.add(arenaLight);
            anim.lights.push(arenaLight);

            const forgeBeacon = new THREE.PointLight(0xef4444, 1.4, 6.0);
            forgeBeacon.position.set(-1.4, 1.5, 1.3);
            root.add(forgeBeacon);
            anim.lights.push(forgeBeacon);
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
            tagTownInteractive(tank, 'town_square', 'STADTPLATZ & BEWOHNER');
            root.add(tank);

            // Windrad oben auf dem Wasserturm von Rusty Springs
            const wtRotor = new THREE.Group();
            wtRotor.position.set(-1.35, 2.52, -1.88);
            const wtBladeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.55, roughness: 0.4 });
            for (let b = 0; b < 4; b++) {
                const bl = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.03), wtBladeMat);
                bl.rotation.z = (b * Math.PI) / 2;
                bl.position.set(Math.sin(bl.rotation.z) * -0.26, Math.cos(bl.rotation.z) * 0.26, 0);
                wtRotor.add(bl);
            }
            root.add(wtRotor);
            anim.windRotors.push(wtRotor);

            const plazaFire = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.20, 0),
                new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 1.8 })
            );
            plazaFire.position.set(0, 0.24, 0.35);
            tagTownInteractive(plazaFire, 'town_square', 'STADTPLATZ & BEWOHNER');
            root.add(plazaFire);
            anim.beacons.push(plazaFire);

            const plazaLight = new THREE.PointLight(0xfb923c, 2.5, 7.8);
            plazaLight.position.set(0, 1.05, 0.35);
            root.add(plazaLight);
            anim.lights.push(plazaLight);

            // Aufsteigende Rauchwölkchen über dem Stadtplatzfeuer
            const smokeMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.34 });
            for (let sIdx = 0; sIdx < 5; sIdx++) {
                const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11 + (sIdx % 2) * 0.04, 0), smokeMat);
                puff.position.set(0, 0.55 + sIdx * 0.22, 0.35);
                root.add(puff);
                anim.smokePuffs.push({ mesh: puff, baseX: 0, baseZ: 0.35, phase: sIdx * 0.21 });
            }
        }
    }

    // Stadt-Ausbau (Stufen 1..3): Fraktionsbanner, Ausbau-Pavillon & Ehren-Monument
    if (!isGhost && cityUpgradeLvl >= 1) {
        const facCol = isArroyo ? 0x34d399 : (isCitadel ? 0x38bdf8 : 0xf59e0b);
        const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
        const bannerMat = new THREE.MeshStandardMaterial({ color: facCol, emissive: facCol, emissiveIntensity: 0.65, roughness: 0.55 });
        for (const bx of [-1.75, 1.75]) {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.9, 6), poleMat);
            pole.position.set(bx, 0.95, 2.55);
            const flag = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.04), bannerMat);
            flag.position.set(bx, 1.48, 2.55);
            root.add(pole, flag);
            anim.banners.push(flag);
        }
        if (cityUpgradeLvl >= 2) {
            const pav = new THREE.Mesh(
                new THREE.CylinderGeometry(0.95, 1.05, 0.22, 8),
                new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7, flatShading: true })
            );
            pav.position.set(-2.35, 0.11, 1.65);
            const roof = new THREE.Mesh(
                new THREE.ConeGeometry(1.15, 0.68, 6),
                new THREE.MeshStandardMaterial({ color: facCol, emissive: facCol, emissiveIntensity: 0.35, flatShading: true })
            );
            roof.position.set(-2.35, 1.45, 1.65);
            root.add(pav, roof);
        }
        if (cityUpgradeLvl >= 3) {
            const ped = new THREE.Mesh(
                new THREE.BoxGeometry(0.92, 0.52, 0.92),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.4 })
            );
            ped.position.set(2.35, 0.26, -1.65);
            const obelisk = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.32, 0),
                new THREE.MeshStandardMaterial({ color: facCol, emissive: facCol, emissiveIntensity: 1.7 })
            );
            obelisk.position.set(2.35, 1.25, -1.65);
            root.add(ped, obelisk);
            anim.beacons.push(obelisk);
        }
    }

    // Spieler & Begleiter auf dem Platz
    if (state) {
        const playerG = buildPlayerGroup(state);
        playerG.position.set(0, 0, 1.35);
        playerG.rotation.y = Math.PI;
        root.add(playerG);
        if (state.companion && state.companion.id) {
            const compG = buildCompanionGroup(state.companion);
            compG.position.set(1.75, 0, 1.85);
            compG.rotation.y = Math.PI - 0.6;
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

    const vaultTex = createVaultNumberTexture('101');
    if (vaultTex) {
        const emblem = new THREE.Mesh(
            new THREE.CircleGeometry(0.56, 16),
            new THREE.MeshStandardMaterial({ map: vaultTex, roughness: 0.4 })
        );
        emblem.position.z = 0.33;
        doorPivot.add(emblem);
    }
    const hazTex = createHazardStripeTexture();
    const threshold = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.08, 0.85),
        new THREE.MeshStandardMaterial({ color: hazTex ? 0xffffff : 0xfacc15, map: hazTex || null, roughness: 0.72 })
    );
    threshold.position.set(0, -1.48, 0.65);
    group.add(threshold);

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

function parseHexColor(cssColor, fallback = 0x39ff14) {
    if (typeof cssColor === 'string' && cssColor.startsWith('#')) {
        const n = parseInt(cssColor.slice(1), 16);
        if (Number.isFinite(n)) return n;
    }
    return fallback;
}

// Phase 1A+: 3D-Gebäude, Eingangs-Markierungen & Wahrzeichen direkt auf der begehbaren 50x50-Stadtkarte
export function buildTownWalkableProps(staticGroup, entityCache, gameState, mw = 50, mh = 50, isTileKnownFn = null) {
    if (!staticGroup || !gameState || !gameState.inCityHub) return;
    const cid = gameState.inCityHub;
    const isGhost = cid === 'ghost_city';
    const cityUpgradeLvl = isGhost ? 0 : Math.max(0, Math.min(3, Number((gameState.cityUpgrades ? gameState.cityUpgrades[cid] : undefined) ?? (typeof window !== 'undefined' && window.CityReputation ? window.CityReputation.getUpgradeLevel(gameState, cid) : 0)) || 0));
    const factionColor = cid === 'new_arroyo' ? 0x34d399 : (cid === 'steel_citadel' ? 0x38bdf8 : 0xf59e0b);
    const stations = gameState.townStations ? Object.values(gameState.townStations) : [];
    const props = Array.isArray(gameState.townProps) ? gameState.townProps : [];

    if (entityCache) {
        entityCache.cityRings = [];
        entityCache.cityRadars = [];
    }

    const toWorld = (tx, ty) => [tx - mw / 2 + 0.5, ty - mh / 2 + 0.5];
    const isKnown = (tx, ty) => (typeof isTileKnownFn === 'function') ? isTileKnownFn(Math.round(tx), Math.round(ty)) : true;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.48, roughness: 0.45, flatShading: true });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.4, flatShading: true });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true });
    const sandWallMat = new THREE.MeshStandardMaterial({
        color: cid === 'new_arroyo' ? 0xd97706 : (cid === 'steel_citadel' ? 0x64748b : (isGhost ? 0x374151 : 0xa16207)),
        roughness: 0.85,
        flatShading: true
    });

    // 1) Begehbare Stations-Gebäude + Eingangs-Pads
    for (const st of stations) {
        if (!st || !isKnown(st.x, st.y)) continue;
        const accentHex = parseHexColor(st.color, 0x39ff14);
        const [px, pz] = toWorld(st.x, st.y);
        const [bx, bz] = toWorld(st.bx, st.by);

        // Leuchtender Boden-Ring auf dem Eingangs-Pad
        const padGroup = new THREE.Group();
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.42, 0.05, 6, 16),
            new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.35 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.05;
        padGroup.add(ring);

        const gem = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.16, 0),
            new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.5, flatShading: true })
        );
        gem.position.y = 0.72;
        padGroup.add(gem);
        padGroup.position.set(px, 0, pz);
        staticGroup.add(padGroup);
        if (entityCache && entityCache.cityRings) {
            entityCache.cityRings.push({ gem, ring, baseY: 0.72, phase: st.x * 0.4 + st.y * 0.7 });
        }

        // Maßgeschneidertes 3D-Gebäude / Wahrzeichen auf dem Footprint
        const g = new THREE.Group();
        g.position.set(bx, 0, bz);

        if (st.kind === 'gate') {
            const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.8, 0.9), steelMat);
            pillarL.position.set(-1.15, 1.4, 0);
            pillarL.castShadow = true;
            g.add(pillarL);
            const pillarR = pillarL.clone();
            pillarR.position.x = 1.15;
            g.add(pillarR);
            const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.7, 1.0), darkMetalMat);
            lintel.position.set(0, 2.95, 0);
            lintel.castShadow = true;
            g.add(lintel);
            const gateSign = new THREE.Mesh(
                new THREE.BoxGeometry(1.6, 0.35, 0.2),
                new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.3 })
            );
            gateSign.position.set(0, 2.95, -0.52);
            g.add(gateSign);
        } else if (st.kind === 'shop') {
            const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.0, 3.2), sandWallMat);
            body.position.y = 1.0;
            body.castShadow = true;
            g.add(body);
            const roof = new THREE.Mesh(
                new THREE.BoxGeometry(3.2, 0.28, 3.6),
                new THREE.MeshStandardMaterial({ color: cid === 'steel_citadel' ? 0x1d4ed8 : (cid === 'new_arroyo' ? 0x15803d : 0xb45309), roughness: 0.7, flatShading: true })
            );
            roof.position.y = 2.12;
            roof.castShadow = true;
            g.add(roof);
            const awning = new THREE.Mesh(
                new THREE.BoxGeometry(0.9, 0.12, 2.4),
                new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.45, roughness: 0.5 })
            );
            awning.position.set(1.65, 1.45, 0);
            awning.rotation.z = -0.25;
            g.add(awning);
        } else if (st.kind === 'clinic') {
            const body = new THREE.Mesh(
                new THREE.BoxGeometry(2.8, 2.1, 3.2),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75, flatShading: true })
            );
            body.position.y = 1.05;
            body.castShadow = true;
            g.add(body);
            const roof = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.25, 3.4), steelMat);
            roof.position.y = 2.22;
            g.add(roof);
            const crossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.25 });
            const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.35, 0.22), crossMat);
            c1.position.set(0, 2.58, 0);
            const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.95, 0.22), crossMat);
            c2.position.set(0, 2.58, 0);
            g.add(c1, c2);
        } else if (st.kind === 'crafting') {
            const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 2.4), darkMetalMat);
            base.position.y = 0.75;
            base.castShadow = true;
            g.add(base);
            const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.22, 2.7), woodMat);
            canopy.position.y = 2.15;
            g.add(canopy);
            const forgeGlow = new THREE.Mesh(
                new THREE.SphereGeometry(0.32, 7, 5),
                new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 1.7 })
            );
            forgeGlow.position.set(0, 1.68, 0.6);
            g.add(forgeGlow);
        } else if (st.kind === 'town_hall') {
            const hall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.35, 2.8), sandWallMat);
            hall.position.y = 1.18;
            hall.castShadow = true;
            g.add(hall);
            const pediment = new THREE.Mesh(
                new THREE.ConeGeometry(2.6, 1.2, 4),
                new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.35, roughness: 0.65, flatShading: true })
            );
            pediment.rotation.y = Math.PI / 4;
            pediment.position.y = 2.95;
            g.add(pediment);
        } else if (st.kind === 'bounties') {
            const frame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.1, 0.45), woodMat);
            frame.position.y = 1.1;
            frame.castShadow = true;
            g.add(frame);
            for (const fx of [-0.65, 0, 0.65]) {
                const paper = new THREE.Mesh(
                    new THREE.BoxGeometry(0.42, 0.56, 0.08),
                    new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0x78350f, emissiveIntensity: 0.35 })
                );
                paper.position.set(fx, 1.25, 0.26);
                g.add(paper);
            }
        } else if (st.kind === 'companions') {
            const tent = new THREE.Mesh(
                new THREE.ConeGeometry(1.6, 2.1, 5),
                new THREE.MeshStandardMaterial({ color: 0x6b21a8, roughness: 0.85, flatShading: true })
            );
            tent.position.y = 1.05;
            tent.castShadow = true;
            const flap = new THREE.Mesh(
                new THREE.BoxGeometry(0.75, 1.05, 0.14),
                new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.9, flatShading: true })
            );
            flap.position.set(0, 0.52, 1.12);
            const crate = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.46, 0.55), woodMat);
            crate.position.set(1.25, 0.23, 0.72);
            const campLamp = new THREE.Mesh(
                new THREE.SphereGeometry(0.14, 6, 5),
                new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 1.6 })
            );
            campLamp.position.set(1.25, 0.58, 0.72);
            g.add(tent, flap, crate, campLamp);
        } else if (st.kind === 'caravan') {
            const wagon = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 1.8), woodMat);
            wagon.position.y = 0.85;
            wagon.castShadow = true;
            g.add(wagon);
            const tarp = new THREE.Mesh(
                new THREE.CylinderGeometry(0.95, 0.95, 2.3, 8, 1, false, 0, Math.PI),
                new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.8, flatShading: true })
            );
            tarp.rotation.z = Math.PI / 2;
            tarp.position.y = 1.5;
            g.add(tarp);
        } else if (st.kind === 'arena') {
            const ringBase = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.7, 0.32, 8), darkMetalMat);
            ringBase.position.y = 0.16;
            ringBase.receiveShadow = true;
            g.add(ringBase);
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.9, 6), steelMat);
                post.position.set(Math.cos(a) * 2.3, 1.05, Math.sin(a) * 2.3);
                post.castShadow = true;
                g.add(post);
            }
            const spot = new THREE.Mesh(
                new THREE.TorusGeometry(2.25, 0.08, 6, 16),
                new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.15 })
            );
            spot.rotation.x = Math.PI / 2;
            spot.position.y = 1.92;
            g.add(spot);
        } else if (st.kind === 'supply_crate') {
            const pallet = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 1.5), woodMat);
            pallet.position.set(0.05, 0.06, 0.08);
            const crateA = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 1.1), woodMat);
            crateA.position.set(-0.35, 0.58, 0);
            crateA.castShadow = true;
            const crateB = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.95), steelMat);
            crateB.position.set(0.45, 0.52, 0.25);
            crateB.castShadow = true;
            const topCrate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.7), woodMat);
            topCrate.position.set(-0.15, 1.32, 0.05);
            const lock = new THREE.Mesh(
                new THREE.BoxGeometry(0.16, 0.18, 0.10),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.65, metalness: 0.65 })
            );
            lock.position.set(0.45, 0.65, 0.74);
            g.add(pallet, crateA, crateB, topCrate, lock);
        } else if (st.kind === 'spring') {
            const stoneRim = new THREE.Mesh(
                new THREE.CylinderGeometry(1.05, 1.15, 0.24, 12),
                sandWallMat
            );
            stoneRim.position.y = 0.12;
            const poolWater = new THREE.Mesh(
                new THREE.CylinderGeometry(0.86, 0.86, 0.12, 12),
                new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.9, roughness: 0.2 })
            );
            poolWater.position.y = 0.20;
            const poolRing = new THREE.Mesh(
                new THREE.TorusGeometry(0.85, 0.08, 6, 14),
                new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.25 })
            );
            poolRing.rotation.x = Math.PI / 2;
            poolRing.position.y = 0.25;
            const mistCrystal = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.18, 0),
                new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.6 })
            );
            mistCrystal.position.y = 0.65;
            g.add(stoneRim, poolWater, poolRing, mistCrystal);
        } else if (st.kind === 'ghost_reactor') {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 1.2, 8), darkMetalMat);
            base.position.y = 0.6;
            const core = new THREE.Mesh(
                new THREE.CylinderGeometry(0.82, 0.82, 2.7, 10),
                new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x39ff14, emissiveIntensity: 1.75 })
            );
            core.position.y = 1.65;
            const topCap = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.45, 8), steelMat);
            topCap.position.y = 3.05;
            const collar = new THREE.Mesh(
                new THREE.TorusGeometry(1.05, 0.10, 6, 14),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 })
            );
            collar.rotation.x = Math.PI / 2;
            collar.position.y = 2.1;
            for (let f = 0; f < 4; f++) {
                const ang = (f * Math.PI) / 2;
                const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.1, 0.48), steelMat);
                fin.position.set(Math.cos(ang) * 1.15, 1.85, Math.sin(ang) * 1.15);
                fin.rotation.y = -ang;
                g.add(fin);
            }
            g.add(base, core, topCap, collar);
        } else if (st.kind === 'ghost_terminal') {
            const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.9, 1.4), darkMetalMat);
            consoleMesh.position.y = 0.95;
            const desk = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 1.35), steelMat);
            desk.position.set(1.05, 0.82, 0);
            desk.rotation.z = -0.25;
            const screen = new THREE.Mesh(
                new THREE.BoxGeometry(1.1, 0.65, 0.1),
                new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.5 })
            );
            screen.position.set(0.92, 1.32, 0);
            screen.rotation.y = Math.PI / 2;
            const led = new THREE.Mesh(
                new THREE.BoxGeometry(0.10, 0.12, 0.18),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.7 })
            );
            led.position.set(0.95, 1.75, 0.42);
            const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.95, 5), steelMat);
            ant.position.set(-0.55, 2.35, -0.45);
            g.add(consoleMesh, desk, screen, led, ant);
        } else if (st.kind === 'ghost_locker') {
            const bank = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.1, 2.6), steelMat);
            bank.position.y = 1.05;
            bank.castShadow = true;
            g.add(bank);
            for (const dz of [-0.78, 0, 0.78]) {
                const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.85, 0.68), darkMetalMat);
                door.position.set(0.82, 1.05, dz);
                const handle = new THREE.Mesh(
                    new THREE.BoxGeometry(0.08, 0.22, 0.08),
                    new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 })
                );
                handle.position.set(0.88, 1.05, dz + 0.22);
                g.add(door, handle);
            }
            const lockerLed = new THREE.Mesh(
                new THREE.BoxGeometry(0.10, 0.14, 0.14),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 })
            );
            lockerLed.position.set(0.82, 1.92, 0);
            g.add(lockerLed);
        } else if (st.kind === 'ghost_meds') {
            const medBox = new THREE.Mesh(
                new THREE.BoxGeometry(1.5, 1.1, 1.5),
                new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.7, flatShading: true })
            );
            medBox.position.y = 0.55;
            medBox.castShadow = true;
            const lid = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.16, 1.58), steelMat);
            lid.position.y = 1.14;
            const medCrossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.3 });
            const mx1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.08), medCrossMat);
            mx1.position.set(0, 0.62, 0.77);
            const mx2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.08), medCrossMat);
            mx2.position.set(0, 0.62, 0.77);
            const vial = new THREE.Mesh(
                new THREE.CylinderGeometry(0.10, 0.10, 0.36, 7),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.5 })
            );
            vial.position.set(0.38, 1.40, 0.22);
            g.add(medBox, lid, mx1, mx2, vial);
        }

        staticGroup.add(g);
    }

    // 2) Große Wahrzeichen & Laternen
    for (const p of props) {
        if (!p || !isKnown(p.x, p.y)) continue;
        const [wx, wz] = toWorld(p.x, p.y);
        const pg = new THREE.Group();
        pg.position.set(wx, 0, wz);

        if (p.kind === 'watertower') {
            for (const [lx, lz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.1, 6), steelMat);
                leg.position.set(lx, 1.55, lz);
                leg.castShadow = true;
                pg.add(leg);
            }
            const tank = new THREE.Mesh(
                new THREE.CylinderGeometry(1.35, 1.35, 1.75, 10),
                new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.75, flatShading: true })
            );
            tank.position.y = 3.85;
            tank.castShadow = true;
            pg.add(tank);
            const cap = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.9, 10), darkMetalMat);
            cap.position.y = 5.15;
            pg.add(cap);
        } else if (p.kind === 'greenhouse') {
            const dome = new THREE.Mesh(
                new THREE.SphereGeometry(2.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.5, transparent: true, opacity: 0.65, flatShading: true })
            );
            dome.position.y = 1.9;
            pg.add(dome);
        } else if (p.kind === 'radar_tower') {
            const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.65, 3.6, 8), darkMetalMat);
            tower.position.y = 2.3;
            pg.add(tower);
            const dish = new THREE.Mesh(
                new THREE.ConeGeometry(1.05, 0.55, 8, 1, true),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, side: THREE.DoubleSide, metalness: 0.55, roughness: 0.35 })
            );
            dish.position.y = 4.35;
            dish.rotation.x = Math.PI * 0.68;
            pg.add(dish);
            if (entityCache && entityCache.cityRadars) {
                entityCache.cityRadars.push(dish);
            }
        } else if (p.kind === 'lamp') {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.2, 6), darkMetalMat);
            post.position.y = 1.1;
            const bulbCol = isGhost ? 0xa855f7 : 0xfef08a;
            const bulb = new THREE.Mesh(
                new THREE.SphereGeometry(0.18, 6, 5),
                new THREE.MeshStandardMaterial({ color: bulbCol, emissive: bulbCol, emissiveIntensity: 1.7 })
            );
            bulb.position.y = 2.25;
            pg.add(post, bulb);
        } else if (p.kind === 'ghost_ruin') {
            const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.9, 1.4), sandWallMat);
            pillar.position.y = 1.45;
            pillar.rotation.z = 0.09;
            pillar.castShadow = true;
            const rubble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), darkMetalMat);
            rubble.position.set(0.62, 0.32, 0.45);
            pg.add(pillar, rubble);
            for (const rx of [-0.35, 0.25]) {
                const rebar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 5), steelMat);
                rebar.position.set(rx, 3.05, 0.15);
                rebar.rotation.z = rx * 0.6;
                pg.add(rebar);
            }
        } else if (p.kind === 'beacon') {
            const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 3.1, 6), steelMat);
            mast.position.y = 1.55;
            const orb = new THREE.Mesh(
                new THREE.SphereGeometry(0.24, 8, 6),
                new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.8 })
            );
            orb.position.y = 3.2;
            pg.add(mast, orb);
        }

        staticGroup.add(pg);
    }

    // 3) Stadt-Ausbau-Monumente & Fraktions-Infrastruktur auf dem Stadtplatz (Monat 2)
    if (!isGhost && cityUpgradeLvl >= 1) {
        const upgGroup = new THREE.Group();
        const [cx, cz] = toWorld(Math.floor(mw / 2), Math.floor(mh / 2));
        const bannerMat = new THREE.MeshStandardMaterial({ color: factionColor, emissive: factionColor, emissiveIntensity: 0.75, flatShading: true });
        for (const [ox, oz] of [[-4.2, 4.2], [4.2, 4.2], [-4.2, -4.2], [4.2, -4.2]]) {
            const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 2.8, 6), darkMetalMat);
            mast.position.set(cx + ox, 1.4, cz + oz);
            const flag = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.95, 0.08), bannerMat);
            flag.position.set(cx + ox, 2.2, cz + oz);
            const flood = new THREE.Mesh(
                new THREE.SphereGeometry(0.18, 6, 5),
                new THREE.MeshStandardMaterial({ color: factionColor, emissive: factionColor, emissiveIntensity: 1.8 })
            );
            flood.position.set(cx + ox, 2.9, cz + oz);
            upgGroup.add(mast, flag, flood);
        }
        if (cityUpgradeLvl >= 2) {
            const stall = new THREE.Group();
            stall.position.set(cx - 5.2, 0, cz);
            const counter = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 1.8), woodMat);
            counter.position.y = 0.45;
            const canopy = new THREE.Mesh(
                new THREE.ConeGeometry(1.75, 1.15, 6),
                new THREE.MeshStandardMaterial({ color: factionColor, emissive: factionColor, emissiveIntensity: 0.45, flatShading: true })
            );
            canopy.position.y = 2.05;
            stall.add(counter, canopy);
            upgGroup.add(stall);
        }
        if (cityUpgradeLvl >= 3) {
            const monument = new THREE.Group();
            monument.position.set(cx + 5.2, 0, cz);
            const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 0.75, 8), steelMat);
            plinth.position.y = 0.38;
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.62, 2.2, 6), darkMetalMat);
            shaft.position.y = 1.65;
            const crownGem = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.45, 0),
                new THREE.MeshStandardMaterial({ color: factionColor, emissive: factionColor, emissiveIntensity: 1.9, flatShading: true })
            );
            crownGem.position.y = 3.25;
            monument.add(plinth, shaft, crownGem);
            upgGroup.add(monument);
            if (entityCache && entityCache.cityRings) {
                entityCache.cityRings.push({ gem: crownGem, ring: null, baseY: 3.25, phase: 1.25 });
            }
        }
        staticGroup.add(upgGroup);
    }
}

