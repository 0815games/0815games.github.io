// Pip-Boy 3003 — Ausgelagerte 3D-V.A.T.S.-/Duell-Bühne (Kamera, Part-Targeting & Treffer-FX)
import * as THREE from 'three';
import {
    BIOME_PALETTES,
    pseudoRand,
    hashMapStrings,
    getBiomePalette,
    blendHexColors,
    isTileKnown,
    getArmorColors,
    getWeaponStyle,
    getWeatherParticleColor,
    resolveEnemyArchId,
    createSharedAssets
} from './palette.js';
import {
    buildPlayerGroup,
    buildCompanionGroup,
    buildMonsterGroup,
    buildWandererGroup
} from './characters.js';
import {
    createSceneWebGLRenderer,
    resolveSceneCameraPreset,
    resolveQualitySetting,
    isSafariWebKit,
    isMobileSafari,
    buildCampSceneContent,
    buildTownSceneContent,
    buildVaultSceneContent,
    buildTownWalkableProps
} from './scenes_diorama.js';
import {
    buildCharPreviewContent,
    buildItemPreviewContent,
    buildCaravanPreviewContent,
    buildWorldPoiPreviewContent,
    buildCookingPotPreviewContent
} from './preview_models.js';
import {
    getDungeonTheme,
    buildDungeonPoiProp,
    buildDungeonInteriorDetails,
    buildDungeonPortalPreviewContent
} from './dungeon_props.js';
import {
    buildMinigameSceneContent
} from './minigame_scenes.js';
import {
    tryAttachOptionalGlb
} from './asset_loader.js';
import {
    PerfQualityMonitor,
    collectSharedAssetSet,
    disposeObjectTree,
    disposeRendererWithContextLoss,
    tagPoiLodDetails,
    applySectorLodAndCulling
} from './perf_manager.js';
import {
    buildVatsEnemyModel
} from './vats_models.js';
import {
    mountVaultStage,
    resizeVaultStage,
    renderVaultStageFrame,
    unmountVaultStage,
    populatePreviewContent,
    renderPreviewStageFrame,
    unmountPreviewStage
} from './stage_runners.js';
import {
    WATER_SHADER_TIME,
    TERRAIN_DETAIL_UNIFORMS,
    FOLIAGE_WIND_UNIFORMS,
    SKY_DOME_UNIFORMS,
    HOLO_TERRAIN_UNIFORMS,
    getPbrSurfaceMaps,
    applyTerrainDetailShader,
    applyFoliageWindShader,
    applyHoloTerrainShader,
    createSkyDomeMesh,
    getWastelandEnvMap,
    createBloomComposer,
    createContactShadowMesh
} from './gfx_pipeline.js';
import {
    CAMERA_PRESETS,
    normalizeCameraPreset,
    getCameraPresetMeta,
    nextCameraPreset,
    computeSectorCameraPose,
    createLightningState,
    stepWeatherLightning,
    computeCampDomeOpacity,
    computeCompassHudState,
    computeCampFlickerIntensity
} from './atmosphere_cam.js';

class VatsStageMethods {
    // =========================================================================
    // OPTIONALE 3D-V.A.T.S.-KAMPFBÜHNE (drehbares Gegnermodell + Ziel-Highlight)
    // =========================================================================

    _populateVatsBiomeProps(stageGroup, biome, pal, inDunVats = false) {
        if (!stageGroup || !pal) return;
        const propRockMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.88, flatShading: true });
        for (const [rx, rz, rs] of [[-1.35, -0.85, 0.24], [1.28, -0.95, 0.28], [0.95, -1.32, 0.19], [-1.05, -1.25, 0.20]]) {
            const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), propRockMat);
            rk.position.set(rx, -0.86 + rs * 0.45, rz);
            rk.rotation.set(rx, rz, 0.4);
            rk.receiveShadow = true;
            rk.castShadow = true;
            stageGroup.add(rk);
        }
        if (inDunVats || biome === 'city') {
            const pillarMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78, flatShading: true });
            const rebarMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, metalness: 0.4, roughness: 0.7 });
            for (const [px, pz] of [[-1.55, -0.55], [1.55, -0.55]]) {
                const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 0.24), pillarMat);
                col.userData.arenaProp = 'city';
                col.position.set(px, -0.25, pz);
                const rebar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 5), rebarMat);
                rebar.userData.arenaProp = 'city';
                rebar.position.set(px + 0.05, 0.50, pz);
                rebar.rotation.z = 0.22;
                stageGroup.add(col, rebar);
            }
        } else if (biome === 'forest' || biome === 'jungle' || biome === 'swamp') {
            const trunkMat = new THREE.MeshStandardMaterial({ color: 0x573b26, roughness: 0.9, flatShading: true });
            const leafMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true });
            for (const [tx, tz] of [[-1.52, -0.68], [1.52, -0.68]]) {
                const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 6), trunkMat);
                trunk.userData.arenaProp = 'forest';
                trunk.position.set(tx, -0.45, tz);
                const crown = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 6), leafMat);
                crown.userData.arenaProp = 'forest';
                crown.position.set(tx, 0.15, tz);
                stageGroup.add(trunk, crown);
            }
            if (biome === 'swamp') {
                const shroomMat = new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x39ff14, emissiveIntensity: 0.85, flatShading: true });
                for (const [sx, sz] of [[-1.22, -0.42], [1.18, -0.48]]) {
                    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.12, 6), shroomMat);
                    cap.userData.arenaProp = 'swamp';
                    cap.position.set(sx, -0.74, sz);
                    stageGroup.add(cap);
                }
            }
        } else if (biome === 'desert') {
            const cactusMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85, flatShading: true });
            const cac = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.92, 6), cactusMat);
            cac.userData.arenaProp = 'desert';
            cac.position.set(-1.52, -0.44, -0.62);
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 6), cactusMat);
            arm.userData.arenaProp = 'desert';
            arm.position.set(-1.36, -0.36, -0.62);
            arm.rotation.z = -0.7;
            const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.30, 6), cactusMat);
            armL.userData.arenaProp = 'desert';
            armL.position.set(-1.66, -0.46, -0.62);
            armL.rotation.z = 0.65;
            const skull = new THREE.Mesh(
                new THREE.DodecahedronGeometry(0.14, 0),
                new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.88, flatShading: true })
            );
            skull.userData.arenaProp = 'desert';
            skull.position.set(1.38, -0.78, -0.50);
            stageGroup.add(cac, arm, armL, skull);
        } else {
            // Ödland / Gebirge: verrostetes Ölfaß, schiefes Straßenschild & taktische Sandsäcke
            const drum = new THREE.Mesh(
                new THREE.CylinderGeometry(0.18, 0.18, 0.46, 8),
                new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.75, metalness: 0.35, flatShading: true })
            );
            drum.userData.arenaProp = 'wasteland';
            drum.position.set(-1.50, -0.68, -0.60);
            const signPost = new THREE.Mesh(
                new THREE.CylinderGeometry(0.03, 0.035, 1.02, 5),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5 })
            );
            signPost.userData.arenaProp = 'wasteland';
            signPost.position.set(1.50, -0.42, -0.62);
            signPost.rotation.z = 0.16;
            const signPlate = new THREE.Mesh(
                new THREE.BoxGeometry(0.34, 0.24, 0.03),
                new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.7, flatShading: true })
            );
            signPlate.userData.arenaProp = 'wasteland';
            signPlate.position.set(1.44, 0.02, -0.62);
            signPlate.rotation.set(0, -0.35, 0.16);
            stageGroup.add(drum, signPost, signPlate);
        }
        const bagMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.95, flatShading: true });
        for (const [bx, bz, ry] of [[-1.32, 0.36, 0.4], [1.32, 0.36, -0.4]]) {
            const bag = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.20), bagMat);
            bag.userData.arenaProp = 'cover';
            bag.position.set(bx, -0.84, bz);
            bag.rotation.y = ry;
            stageGroup.add(bag);
        }
    }

    mountVats(enemy) {
        if (typeof document === 'undefined') return false;
        const frame = document.querySelector('.vats-monster-frame');
        if (!frame) return false;
        if (this.vats.mounted && this.vats.container && this.vats.container.parentElement === frame) {
            this.vats.container.classList.remove('hidden');
            this.resizeVats();
            this.syncVatsEnemy(enemy);
            return true;
        }

        this.unmountVats();

        const stage = document.createElement('div');
        stage.id = 'vats-3d-stage';
        stage.className = 'absolute inset-0 z-[12] overflow-hidden';

        const q = resolveQualitySetting(this.qualityTier);
        const mobileSafari = isMobileSafari();
        const shadowsOn = mobileSafari ? (q.tier === 'high' && q.shadowsEnabled) : q.shadowsEnabled;
        const pxCap = mobileSafari ? Math.min(q.pixelRatioCap, q.tier === 'high' ? 1.35 : 1.05) : q.pixelRatioCap;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: !mobileSafari && q.tier !== 'low', powerPreference: 'high-performance', alpha: true, preserveDrawingBuffer: true });
        } catch (err) {
            throw new Error('VATS WebGL init failed: ' + (err && err.message));
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pxCap));
        renderer.shadowMap.enabled = shadowsOn;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping !== undefined) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.16;
        }
        renderer.domElement.id = 'vats-3d-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        stage.appendChild(renderer.domElement);

        frame.insertBefore(stage, frame.querySelector('#vats-status-overlay') || null);

        const img = document.getElementById('enemy-img');
        if (img) img.classList.add('opacity-0');

        const biome = (typeof Game !== 'undefined' && Game.state && Game.state.currentBiome) ? Game.state.currentBiome : 'wasteland';
        const pal = getBiomePalette(biome);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.2, 40);

        const hemi = new THREE.HemisphereLight(0xdcfce7, 0x052e16, 1.25);
        scene.add(hemi);
        const dir = new THREE.DirectionalLight(0xfffbeb, 1.55);
        dir.position.set(-2.6, 4.8, 3.2);
        dir.castShadow = q.shadowsEnabled;
        dir.shadow.mapSize.width = q.shadowSize;
        dir.shadow.mapSize.height = q.shadowSize;
        dir.shadow.camera.near = 0.5;
        dir.shadow.camera.far = 15;
        dir.shadow.bias = -0.001;
        scene.add(dir);
        const rim = new THREE.DirectionalLight(0x39ff14, 1.05);
        rim.position.set(2.8, 2.2, -2.6);
        scene.add(rim);
        const underFill = new THREE.PointLight(0x22d3ee, 0.65, 5);
        underFill.position.set(0, -0.5, 1.6);
        scene.add(underFill);

        const stageGroup = new THREE.Group();

        // Taktische 3D-V.A.T.S.-Arena mit biomspezifischem Boden, Scan-Ringen & Eck-Pylonen
        const arenaFloorMat = new THREE.MeshStandardMaterial({ color: pal.plinth, roughness: 0.9, flatShading: true });
        applyTerrainDetailShader(arenaFloorMat);
        const arenaFloor = new THREE.Mesh(
            new THREE.CylinderGeometry(1.75, 1.95, 0.14, 24),
            arenaFloorMat
        );
        arenaFloor.position.y = -0.98;
        arenaFloor.receiveShadow = true;
        stageGroup.add(arenaFloor);

        const ped = new THREE.Mesh(
            new THREE.CylinderGeometry(0.84, 0.98, 0.16, 16),
            new THREE.MeshStandardMaterial({ color: 0x064e3b, emissive: 0x052e16, emissiveIntensity: 0.55, roughness: 0.45, metalness: 0.25, flatShading: true })
        );
        ped.position.y = -0.84;
        ped.receiveShadow = true;
        stageGroup.add(ped);

        const holoCone = new THREE.Mesh(
            new THREE.CylinderGeometry(1.12, 0.82, 1.55, 20, 1, true),
            new THREE.MeshBasicMaterial({
                color: 0x39ff14,
                transparent: true,
                opacity: 0.065,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        holoCone.position.y = -0.02;
        stageGroup.add(holoCone);

        const ringMesh = new THREE.Mesh(
            new THREE.RingGeometry(0.88, 1.04, 32),
            new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.52 })
        );
        ringMesh.rotation.x = -Math.PI / 2;
        ringMesh.position.y = -0.75;
        stageGroup.add(ringMesh);

        const outerRing = new THREE.Mesh(
            new THREE.RingGeometry(1.36, 1.42, 32),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.30 })
        );
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = -0.89;
        stageGroup.add(outerRing);

        const holoTickRing = new THREE.Group();
        holoTickRing.position.y = -0.74;
        const innerTickMat = new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.55 });
        const tickGeo = new THREE.BoxGeometry(0.035, 0.012, 0.14);
        for (let ti = 0; ti < 12; ti++) {
            const ang = (ti / 12) * Math.PI * 2;
            const tm = new THREE.Mesh(tickGeo, innerTickMat);
            tm.position.set(Math.sin(ang) * 1.18, 0, Math.cos(ang) * 1.18);
            tm.rotation.y = ang;
            holoTickRing.add(tm);
        }
        stageGroup.add(holoTickRing);

        // 4 taktische Eck-Pylone + biomspezifische Arena-Felsen/Ruinenstücke
        const pylonGeo = new THREE.CylinderGeometry(0.03, 0.05, 0.24, 6);
        const pylonMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.5 });
        const tipMat = new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.4 });
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI / 4;
            const px = Math.cos(ang) * 1.48;
            const pz = Math.sin(ang) * 1.48;
            const pyMesh = new THREE.Mesh(pylonGeo, pylonMat);
            pyMesh.position.set(px, -0.79, pz);
            stageGroup.add(pyMesh);
            const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), tipMat);
            tip.position.set(px, -0.64, pz);
            stageGroup.add(tip);
        }
        const inDunVats = Boolean(typeof Game !== 'undefined' && Game.state && (Game.state.dungeonLevel || 0) > 0);
        this._populateVatsBiomeProps(stageGroup, biome, pal, inDunVats);

        // 3D-Ziel-Bracket (mehrteiliges holographisches Fadenkreuz) + Biometrie-Scan-Laser-Ring
        const targetBracket = new THREE.Group();
        const bracketOuter = new THREE.Mesh(
            new THREE.TorusGeometry(0.24, 0.016, 6, 20),
            new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.92 })
        );
        const bracketInner = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.011, 5, 8),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85 })
        );
        const xraySphere = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.21, 1),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        targetBracket.add(bracketOuter, bracketInner, xraySphere);
        targetBracket.userData.xraySphere = xraySphere;
        for (const [cx, cy] of [[-0.27, 0], [0.27, 0], [0, -0.27], [0, 0.27]]) {
            const tick = new THREE.Mesh(
                new THREE.BoxGeometry(cx !== 0 ? 0.08 : 0.02, cy !== 0 ? 0.08 : 0.02, 0.02),
                new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.95 })
            );
            tick.position.set(cx, cy, 0);
            targetBracket.add(tick);
        }
        targetBracket.userData.innerRing = bracketInner;
        targetBracket.visible = false;
        stageGroup.add(targetBracket);

        const scanRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.68, 0.012, 6, 32),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.48 })
        );
        scanRing.rotation.x = Math.PI / 2;
        scanRing.position.y = -0.35;
        stageGroup.add(scanRing);

        const playerRingMesh = new THREE.Mesh(
            new THREE.RingGeometry(0.32, 0.44, 24),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
        );
        playerRingMesh.rotation.x = -Math.PI / 2;
        playerRingMesh.position.set(-0.92, -0.82, 1.05);
        stageGroup.add(playerRingMesh);

        const healRingMesh = new THREE.Mesh(
            new THREE.TorusGeometry(0.42, 0.025, 6, 24),
            new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 })
        );
        healRingMesh.rotation.x = Math.PI / 2;
        healRingMesh.position.set(-0.92, -0.78, 1.05);
        healRingMesh.visible = false;
        stageGroup.add(healRingMesh);

        const telegraphRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.92, 0.038, 6, 28),
            new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.88 })
        );
        telegraphRing.rotation.x = Math.PI / 2;
        telegraphRing.position.set(0.20, -0.68, -0.22);
        telegraphRing.visible = false;
        stageGroup.add(telegraphRing);

        const aoeWarningMesh = new THREE.Group();
        const aoeDisc = new THREE.Mesh(
            new THREE.CircleGeometry(0.86, 28),
            new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
        );
        aoeDisc.rotation.x = -Math.PI / 2;
        const aoeRim = new THREE.Mesh(
            new THREE.RingGeometry(0.76, 0.90, 28),
            new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false })
        );
        aoeRim.rotation.x = -Math.PI / 2;
        aoeRim.position.y = 0.008;
        aoeWarningMesh.add(aoeDisc, aoeRim);
        aoeWarningMesh.position.set(-0.92, -0.77, 1.05);
        aoeWarningMesh.visible = false;
        aoeWarningMesh.userData = { disc: aoeDisc, rim: aoeRim };
        stageGroup.add(aoeWarningMesh);

        const weakSpotOrb = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.14, 1),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.92 })
        );
        weakSpotOrb.visible = false;
        stageGroup.add(weakSpotOrb);

        const trajPts = [];
        for (let i = 0; i <= 12; i++) trajPts.push(new THREE.Vector3(0, 0, 0));
        const trajectoryLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(trajPts),
            new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        trajectoryLine.visible = false;
        stageGroup.add(trajectoryLine);

        scene.add(stageGroup);

        const beamGroup = new THREE.Group();
        scene.add(beamGroup);
        const fxGroup = new THREE.Group();
        scene.add(fxGroup);

        // Dynamisches Mündungs- & Treffer-Punktlicht + atmosphärischer Arena-Staub
        const fxLight = new THREE.PointLight(0xfacc15, 0, 6.5, 1.6);
        fxLight.position.set(0, 0.3, 0.5);
        scene.add(fxLight);

        const dustCount = 38;
        const dustPos = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i++) {
            dustPos[i * 3] = (pseudoRand(i, 61) - 0.5) * 3.4;
            dustPos[i * 3 + 1] = -0.8 + pseudoRand(i, 67) * 2.1;
            dustPos[i * 3 + 2] = (pseudoRand(i, 71) - 0.5) * 3.2;
        }
        const dustGeo = new THREE.BufferGeometry();
        if (typeof dustGeo.setAttribute === 'function') {
            dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
        }
        const ambientDust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
            color: biome === 'desert' ? 0xfbbf24 : 0x86efac,
            size: 0.055,
            transparent: true,
            opacity: 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        }));
        scene.add(ambientDust);

        const vatsEnv = (!mobileSafari || q.tier === 'high')
            ? getWastelandEnvMap(renderer, { isDungeon: inDunVats, darkness: inDunVats ? 0.6 : 0.1, compactMoods: isSafariWebKit() || q.tier !== 'high' })
            : null;
        if (vatsEnv && 'environment' in scene) {
            scene.environment = vatsEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.88;
        }
        const vatsBloomOn = mobileSafari ? q.tier === 'high' : q.tier !== 'low';
        const vatsBloom = vatsBloomOn
            ? createBloomComposer(renderer, scene, camera, {
                width: stage.clientWidth || 320,
                height: stage.clientHeight || 320,
                threshold: 0.74,
                strength: q.tier === 'high' ? 0.62 : 0.48,
                vibrance: 0.20,
                vignette: 0.0,
                bloomScale: q.bloomScale || 0.78,
                enabled: true
            })
            : null;

        this.vats.container = stage;
        this.vats.renderer = renderer;
        this.vats.scene = scene;
        this.vats.camera = camera;
        this.vats.sunLight = dir;
        this.vats.stageGroup = stageGroup;
        this.vats.ringMesh = ringMesh;
        this.vats.playerRingMesh = playerRingMesh;
        this.vats.healRingMesh = healRingMesh;
        this.vats.telegraphRing = telegraphRing;
        this.vats.aoeWarningMesh = aoeWarningMesh;
        this.vats.weakSpotOrb = weakSpotOrb;
        this.vats.trajectoryLine = trajectoryLine;
        this.vats.scanRing = scanRing;
        this.vats.holoTickRing = holoTickRing;
        this.vats.targetBracket = targetBracket;
        this.vats.beamGroup = beamGroup;
        this.vats.fxGroup = fxGroup;
        this.vats.fxLight = fxLight;
        this.vats.ambientDust = ambientDust;
        this.vats.bloomComposer = vatsBloom;
        this.vats.particles = [];
        this.vats.shockwaves = [];
        this.vats.camKick = 0;
        this.vats.enemySig = '';
        this.vats.duelPlayerSig = '';
        this.vats.playerAction = null;
        this.vats.enemyAttackUntil = 0;
        this.vats.playerHealUntil = 0;
        this.vats.companionAttackUntil = 0;
        this.vats.companionAttackCrit = false;
        this.vats.mounted = true;

        this._bindVatsInput(renderer.domElement);
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('resize', this.vats.boundResize);
        }
        this.resizeVats();
        this.syncVatsPlayer();
        if (enemy) this.syncVatsEnemy(enemy);
        this.setVatsCameraMode(this.vats.cameraMode || 'duel');
        this.renderVatsFrame();
        this._startVatsLoop();
        return true;
    }

    unmountVats() {
        if (this.vats.rafId && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(this.vats.rafId);
            this.vats.rafId = null;
        }
        if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('resize', this.vats.boundResize);
        }
        this.vats.mounted = false;
        this.vats.pointer.down = false;
        if (this.vats.bloomComposer) {
            try { this.vats.bloomComposer.dispose(); } catch (_) {}
            this.vats.bloomComposer = null;
        }
        if (this.vats.scene) {
            const disposed = disposeObjectTree(this.vats.scene, this._getSharedAssetSet(), false);
            if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
        }
        if (this.vats.renderer) {
            const r = this.vats.renderer;
            this.vats.renderer = null;
            disposeRendererWithContextLoss(r);
        }
        if (this.vats.container && this.vats.container.id === 'vats-3d-stage' && this.vats.container.parentElement) {
            this.vats.container.parentElement.removeChild(this.vats.container);
        }
        if (typeof document !== 'undefined') {
            const img = document.getElementById('enemy-img');
            if (img) img.classList.remove('opacity-0');
        }
        this.vats.container = null;
        this.vats.scene = null;
        this.vats.camera = null;
        this.vats.sunLight = null;
        this.vats.stageGroup = null;
        this.vats.enemyGroup = null;
        this.vats.duelPlayerGroup = null;
        this.vats.duelCompanionGroup = null;
        this.vats.duelPlayerSig = '';
        this.vats.playerRingMesh = null;
        this.vats.healRingMesh = null;
        this.vats.scanRing = null;
        this.vats.holoTickRing = null;
        this.vats.targetBracket = null;
        this.vats.beamGroup = null;
        this.vats.fxGroup = null;
        this.vats.fxLight = null;
        this.vats.ambientDust = null;
        this.vats.particles = [];
        this.vats.shockwaves = [];
        this.vats.camKick = 0;
        this.vats.playerAction = null;
        this.vats.enemyAttackUntil = 0;
        this.vats.playerHealUntil = 0;
        this.vats.partMap.clear();
        this.vats.enemySig = '';
    }

    resizeVats() {
        const v = this.vats;
        if (!v.renderer || !v.camera || !v.container) return;
        const w = v.container.clientWidth || 320;
        const h = v.container.clientHeight || 320;
        if (w <= 0 || h <= 0) return;
        v.camera.aspect = w / h;
        v.camera.updateProjectionMatrix();
        v.renderer.setSize(w, h, false);
        if (v.bloomComposer) v.bloomComposer.setSize(w, h);
    }

    _bindVatsInput(dom) {
        const v = this.vats;
        dom.addEventListener('pointerdown', (e) => {
            if (!this.isVatsMounted() || e.button === 2) return;
            v.pointer.down = true;
            v.pointer.dragging = false;
            v.pointer.startX = e.clientX;
            v.pointer.startY = e.clientY;
            v.pointer.lastX = e.clientX;
            v.pointer.lastY = e.clientY;
        });
        dom.addEventListener('pointermove', (e) => {
            if (!this.isVatsMounted() || !v.pointer.down) return;
            const dx = e.clientX - v.pointer.lastX;
            const dy = e.clientY - v.pointer.lastY;
            if (Math.hypot(e.clientX - v.pointer.startX, e.clientY - v.pointer.startY) > 5) {
                v.pointer.dragging = true;
            }
            v.orbit.yaw += dx * 0.012;
            v.orbit.pitch = Math.max(-0.2, Math.min(0.85, v.orbit.pitch + dy * 0.008));
            v.pointer.lastX = e.clientX;
            v.pointer.lastY = e.clientY;
        });
        const stop = (e) => {
            if (!v.pointer.down) return;
            const wasDrag = v.pointer.dragging;
            v.pointer.down = false;
            v.pointer.dragging = false;
            if (!wasDrag && e && e.type === 'pointerup' && v.enemyGroup && v.camera && typeof this.raycaster.intersectObjects === 'function') {
                const rect = dom.getBoundingClientRect();
                if (rect && rect.width > 0 && rect.height > 0) {
                    const ndc = new THREE.Vector2(
                        ((e.clientX - rect.left) / rect.width) * 2 - 1,
                        -((e.clientY - rect.top) / rect.height) * 2 + 1
                    );
                    this.raycaster.setFromCamera(ndc, v.camera);
                    const hits = this.raycaster.intersectObjects(v.enemyGroup.children, true);
                    if (hits && hits.length > 0) {
                        const hitKey = hits[0].object?.userData?.vatsPartKey;
                        if (hitKey && typeof Combat !== 'undefined' && Array.isArray(Combat.bodyParts)) {
                            const idx = Combat.bodyParts.findIndex(p => p.key === hitKey);
                            if (idx >= 0 && typeof UI !== 'undefined') {
                                if (Combat.selectedPart === idx && typeof UI.triggerVatsAttack === 'function' && typeof Combat.calculateHitChance === 'function') {
                                    UI.triggerVatsAttack(idx, Combat.calculateHitChance(idx));
                                } else if (typeof UI.focusVatsPart === 'function') {
                                    UI.focusVatsPart(idx);
                                }
                            }
                        }
                    }
                }
            }
        };
        dom.addEventListener('pointerup', stop);
        dom.addEventListener('pointercancel', stop);
        dom.addEventListener('pointerleave', () => { v.pointer.down = false; v.pointer.dragging = false; });
        dom.addEventListener('wheel', (e) => {
            if (!this.isVatsMounted()) return;
            e.preventDefault();
            v.orbit.distance = Math.max(2.1, Math.min(5.2, v.orbit.distance + (e.deltaY > 0 ? 0.25 : -0.25)));
        }, { passive: false });
    }

    _buildVatsEnemyModel(enemy) {
        return buildVatsEnemyModel(enemy);
    }

    syncVatsEnemy(enemy) {
        if (!this.isVatsMounted() || !this.vats.stageGroup || !enemy) return false;
        const sig = `${enemy.id || ''}|${enemy.name || ''}|${enemy.isBoss ? 1 : 0}|${enemy.isLegendary ? 1 : 0}`;
        if (sig !== this.vats.enemySig) {
            this.vats.enemySig = sig;
            if (this.vats.enemyGroup) {
                this.vats.stageGroup.remove(this.vats.enemyGroup);
                const disposed = disposeObjectTree(this.vats.enemyGroup, this._getSharedAssetSet(), true);
                if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
            }
            const built = this._buildVatsEnemyModel(enemy);
            if (!built.group.userData.contactShadow) {
                const cs = createContactShadowMesh(0.56, 0.36);
                cs.position.y = -0.74;
                built.group.add(cs);
                built.group.userData.contactShadow = cs;
            }
            this.vats.enemyGroup = built.group;
            this.vats.partMap = built.partMap;
            this.vats.stageGroup.add(built.group);
            const archKey = resolveEnemyArchId(enemy);
            tryAttachOptionalGlb(`enemy:${enemy.id || archKey}`, built.group, { targetHeight: 1.48, baseY: -0.76 })
                || tryAttachOptionalGlb(`enemy:${archKey}`, built.group, { targetHeight: 1.48, baseY: -0.76 });
            this.setVatsPartFocus(this.vats.focusedPart || 'torso');
        }
        this.syncVatsPlayer();
        return true;
    }

    syncVatsPlayer() {
        const v = this.vats;
        if (!this.isVatsMounted() || !v.stageGroup) return false;
        const st = (typeof Game !== 'undefined' && Game.state) ? Game.state : null;
        const headId = st?.equip?.head?.id || '';
        const armorId = st?.equip?.body?.id || st?.equip?.armor?.id || '';
        const weaponId = st?.equip?.weapon?.id || '';
        const compId = st?.companion?.id || '';
        const sig = `${headId}|${armorId}|${weaponId}|${compId}`;
        if (sig !== v.duelPlayerSig || !v.duelPlayerGroup) {
            v.duelPlayerSig = sig;
            if (v.duelPlayerGroup) v.stageGroup.remove(v.duelPlayerGroup);
            if (v.duelCompanionGroup) v.stageGroup.remove(v.duelCompanionGroup);
            const pg = buildPlayerGroup(st || { equip: {} });
            pg.scale.setScalar(1.08);
            pg.position.set(-0.92, -0.82, 1.05);
            pg.rotation.y = -0.72;
            if (!pg.userData.contactShadow) {
                const pcs = createContactShadowMesh(0.42, 0.32);
                pcs.position.y = 0.02;
                pg.add(pcs);
                pg.userData.contactShadow = pcs;
            }
            v.stageGroup.add(pg);
            v.duelPlayerGroup = pg;
            v.duelCompanionGroup = null;
            if (st && st.companion && st.companion.id) {
                const cg = buildCompanionGroup(st.companion);
                cg.position.set(-1.38, -0.82, 0.56);
                cg.rotation.y = -0.78;
                v.stageGroup.add(cg);
                v.duelCompanionGroup = cg;
            }
        }
        const isDuel = v.cameraMode === 'duel';
        if (v.duelPlayerGroup) v.duelPlayerGroup.visible = isDuel;
        if (v.duelCompanionGroup) v.duelCompanionGroup.visible = isDuel;
        if (v.playerRingMesh) v.playerRingMesh.visible = isDuel;
        return true;
    }

    getVatsCameraMode() {
        return this.vats.cameraMode === 'vats' ? 'vats' : 'duel';
    }

    setVatsCameraMode(mode) {
        const v = this.vats;
        const next = mode === 'vats' ? 'vats' : 'duel';
        v.cameraMode = next;
        const isDuel = next === 'duel';
        if (v.duelPlayerGroup) v.duelPlayerGroup.visible = isDuel;
        if (v.duelCompanionGroup) v.duelCompanionGroup.visible = isDuel;
        if (v.playerRingMesh) v.playerRingMesh.visible = isDuel;
        if (!v.pointer.down) {
            v.orbit.yaw = isDuel ? -0.58 : 0.35;
            v.orbit.pitch = isDuel ? 0.24 : 0.25;
        }
        return next;
    }

    triggerEnemyCounterHit() {
        const v = this.vats;
        if (!this.isVatsMounted()) return false;
        v.enemyAttackUntil = Date.now() + 340;
        v.camKick = 0.24;
        v.hitShake = Math.max(v.hitShake || 0, 0.45);
        if (v.beamGroup && v.cameraMode === 'duel') {
            this._clearGroup(v.beamGroup);
            const slash = new THREE.Mesh(
                new THREE.TorusGeometry(0.32, 0.03, 6, 16, Math.PI * 0.9),
                new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.92 })
            );
            slash.position.set(-0.88, -0.15, 0.98);
            slash.rotation.z = -0.35;
            v.beamGroup.add(slash);
            setTimeout(() => {
                if (v.beamGroup) this._clearGroup(v.beamGroup);
            }, 220);
        }
        this._spawnVatsBurst(new THREE.Vector3(-0.92, -0.18, 1.02), 0xef4444, 8, 0.055);
        this._spawnVatsShockwave(new THREE.Vector3(-0.92, -0.76, 1.02), 0xef4444, 0.72);
        if (v.fxLight) {
            if (v.fxLight.color && typeof v.fxLight.color.setHex === 'function') v.fxLight.color.setHex(0xef4444);
            if (v.fxLight.position && typeof v.fxLight.position.set === 'function') v.fxLight.position.set(-0.92, -0.15, 1.02);
            v.fxLight.intensity = 3.2;
        }
        if (v.bloomComposer && typeof v.bloomComposer.triggerFlash === 'function') {
            v.bloomComposer.triggerFlash(0xef4444, 0.22);
        }
        return true;
    }

    triggerPlayerHeal() {
        const v = this.vats;
        if (!this.isVatsMounted()) return false;
        v.playerHealUntil = Date.now() + 650;
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('heal');
        }
        this._spawnVatsBurst(new THREE.Vector3(-0.92, -0.45, 1.05), 0x39ff14, 10, 0.04, true);
        if (v.fxLight) {
            if (v.fxLight.color && typeof v.fxLight.color.setHex === 'function') v.fxLight.color.setHex(0x39ff14);
            if (v.fxLight.position && typeof v.fxLight.position.set === 'function') v.fxLight.position.set(-0.92, -0.25, 1.05);
            v.fxLight.intensity = 2.8;
        }
        if (v.bloomComposer && typeof v.bloomComposer.triggerFlash === 'function') {
            v.bloomComposer.triggerFlash(0x39ff14, 0.16);
        }
        return true;
    }

    triggerCompanionAttack(isCrit = false) {
        const v = this.vats;
        if (!this.isVatsMounted()) return false;
        v.companionAttackUntil = Date.now() + 360;
        v.companionAttackCrit = Boolean(isCrit);
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('companion_attack');
        }
        const isDuel = v.cameraMode === 'duel';
        const targetPt = new THREE.Vector3(isDuel ? 0.20 : 0, 0.1, isDuel ? -0.22 : 0);
        if (v.beamGroup && isDuel) {
            this._clearGroup(v.beamGroup);
            const compOrigin = new THREE.Vector3(-1.38, -0.42, 1.18);
            const midPt = compOrigin.clone().add(targetPt).multiplyScalar(0.5);
            const spanLen = compOrigin.distanceTo(targetPt);
            const beam = new THREE.Mesh(
                new THREE.CylinderGeometry(0.024, 0.03, spanLen, 6),
                new THREE.MeshBasicMaterial({ color: isCrit ? 0xfacc15 : 0x22d3ee })
            );
            beam.position.copy(midPt);
            if (typeof beam.lookAt === 'function') {
                beam.lookAt(targetPt);
                beam.rotateX(Math.PI / 2);
            }
            v.beamGroup.add(beam);
            setTimeout(() => {
                if (v.beamGroup) this._clearGroup(v.beamGroup);
            }, 220);
        }
        this._spawnVatsBurst(targetPt, isCrit ? 0xfacc15 : 0x22d3ee, isCrit ? 11 : 7, 0.06);
        if (isCrit) this._spawnVatsShockwave(new THREE.Vector3(targetPt.x, -0.74, targetPt.z), 0xfacc15, 0.95);
        if (v.fxLight) {
            if (v.fxLight.color && typeof v.fxLight.color.setHex === 'function') v.fxLight.color.setHex(isCrit ? 0xfacc15 : 0x22d3ee);
            if (v.fxLight.position && typeof v.fxLight.position.set === 'function') v.fxLight.position.set(targetPt.x, targetPt.y + 0.25, targetPt.z + 0.3);
            v.fxLight.intensity = isCrit ? 3.8 : 2.6;
        }
        v.hitShake = Math.max(v.hitShake || 0, isCrit ? 0.75 : 0.4);
        if (v.bloomComposer && typeof v.bloomComposer.triggerFlash === 'function') {
            v.bloomComposer.triggerFlash(isCrit ? 0xfacc15 : 0x22d3ee, isCrit ? 0.24 : 0.12);
        }
        return true;
    }

    _spawnVatsShockwave(origin, colorHex, maxScale = 1.0) {
        const v = this.vats;
        if (!v.fxGroup || !origin) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) return;
        if (!Array.isArray(v.shockwaves)) v.shockwaves = [];
        const sw = new THREE.Mesh(
            new THREE.RingGeometry(0.18, 0.28, 24),
            new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false })
        );
        sw.rotation.x = -Math.PI / 2;
        sw.position.set(origin.x, -0.73, origin.z);
        v.fxGroup.add(sw);
        v.shockwaves.push({ mesh: sw, life: 1.0, maxScale });
    }

    _spawnVatsBurst(origin, colorHex, count = 8, speed = 0.055, floatUp = false) {
        const v = this.vats;
        if (!v.fxGroup || !origin) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) return;
        if (!Array.isArray(v.particles)) v.particles = [];
        while (v.particles.length > 40) {
            const old = v.particles.shift();
            if (old && old.mesh) v.fxGroup.remove(old.mesh);
        }
        for (let i = 0; i < count; i++) {
            const m = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.042 + Math.random() * 0.025, 0),
                new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 })
            );
            m.position.copy(origin);
            const ang = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.5;
            const spread = speed * (0.6 + Math.random() * 0.7);
            v.fxGroup.add(m);
            v.particles.push({
                mesh: m,
                vx: Math.cos(ang) * spread * (floatUp ? 0.35 : 1),
                vy: floatUp ? (0.025 + Math.random() * 0.025) : ((Math.random() - 0.15) * spread),
                vz: Math.sin(ang) * spread * (floatUp ? 0.35 : 1),
                gravity: floatUp ? -0.0004 : 0.0022,
                life: 1.0
            });
        }
    }

    _getMeshWorldPoint(mesh, outVec) {
        const target = outVec || new THREE.Vector3();
        if (mesh && typeof mesh.getWorldPosition === 'function') {
            mesh.getWorldPosition(target);
            return target;
        }
        const p = (mesh && mesh.position) ? mesh.position : { x: 0, y: 0, z: 0 };
        if (typeof target.set === 'function') {
            target.set(Number(p.x) || 0, Number(p.y) || 0, Number(p.z) || 0);
        } else {
            target.x = Number(p.x) || 0;
            target.y = Number(p.y) || 0;
            target.z = Number(p.z) || 0;
        }
        return target;
    }

    _resolveVatsPartFocusPoint(partKey) {
        const v = this.vats;
        if (!v.partMap) return null;
        const meshes = v.partMap.get(partKey);
        if (!meshes || !meshes.length) return null;
        if (v.enemyGroup && typeof v.enemyGroup.updateMatrixWorld === 'function') {
            v.enemyGroup.updateMatrixWorld(true);
        }
        const pts = meshes.map((m) => this._getMeshWorldPoint(m, new THREE.Vector3()));
        if (pts.length === 1) return pts[0];

        let minX = Infinity, maxX = -Infinity;
        for (const p of pts) {
            if (p.x < minX) minX = p.x;
            if (p.x > maxX) maxX = p.x;
        }

        // Bei symmetrischen Links/Rechts-Paaren (Flügel, Arme, Scheren, Beine) nicht
        // zwischen beiden Seiten im Leeren mitteln, sondern auf die sichtbarere Seite fokussieren.
        if (maxX - minX > 0.45 && ['wings', 'arms', 'claws', 'legs'].includes(partKey)) {
            const camPos = (v.camera && v.camera.position) ? v.camera.position : { x: 0, y: 0, z: 3 };
            const leftPts = pts.filter(p => p.x < 0);
            const rightPts = pts.filter(p => p.x >= 0);
            const avg = (arr) => {
                const res = { x: 0, y: 0, z: 0 };
                for (const p of arr) { res.x += p.x; res.y += p.y; res.z += p.z; }
                const n = arr.length || 1;
                res.x /= n; res.y /= n; res.z /= n;
                return res;
            };
            if (leftPts.length && rightPts.length) {
                const lAvg = avg(leftPts);
                const rAvg = avg(rightPts);
                const dL = Math.hypot(lAvg.x - (camPos.x || 0), lAvg.y - (camPos.y || 0), lAvg.z - (camPos.z || 0));
                const dR = Math.hypot(rAvg.x - (camPos.x || 0), rAvg.y - (camPos.y || 0), rAvg.z - (camPos.z || 0));
                const chosen = (dR <= dL + 0.08) ? rAvg : lAvg;
                return new THREE.Vector3(chosen.x, chosen.y, chosen.z);
            }
        }

        let sx = 0, sy = 0, sz = 0;
        for (const p of pts) { sx += p.x; sy += p.y; sz += p.z; }
        return new THREE.Vector3(sx / pts.length, sy / pts.length, sz / pts.length);
    }

    getVatsProjectedAnchors(bodyParts) {
        const v = this.vats;
        if (!this.isVatsMounted() || !v.camera || !v.camera.matrixWorldInverse?.elements || !v.camera.projectionMatrix?.elements || !v.partMap || !Array.isArray(bodyParts)) return null;
        if (typeof THREE.Vector3 !== 'function') return null;
        const anchors = [];
        for (let i = 0; i < bodyParts.length; i++) {
            const part = bodyParts[i];
            const pt = this._resolveVatsPartFocusPoint(part && part.key);
            if (!pt || typeof pt.project !== 'function') {
                anchors.push(null);
                continue;
            }
            const ndc = pt.clone().project(v.camera);
            if (!Number.isFinite(ndc.x) || !Number.isFinite(ndc.y)) {
                anchors.push(null);
                continue;
            }
            const ax = Math.max(8, Math.min(92, Math.round(((ndc.x + 1) * 0.5) * 1000) / 10));
            const ay = Math.max(8, Math.min(92, Math.round(((1 - ndc.y) * 0.5) * 1000) / 10));
            anchors.push({ idx: i, ax, ay });
        }
        return anchors;
    }

    setVatsPartFocus(partKey) {
        const v = this.vats;
        const prevPart = v.focusedPart;
        const nextPart = partKey || 'torso';
        v.focusedPart = nextPart;
        if (this.isVatsMounted() && prevPart && prevPart !== nextPart && typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('vats_lock');
        }
        if (!v.partMap) return;
        const debuffs = (typeof Combat !== 'undefined' && Combat.enemy && Combat.enemy._vatsDebuffs)
            ? Combat.enemy._vatsDebuffs
            : (typeof Game !== 'undefined' && Game.state && Game.state.enemy ? Game.state.enemy._vatsDebuffs : null);
        const crippled = Array.isArray(debuffs?.crippledParts) ? debuffs.crippledParts : [];
        for (const [k, meshes] of v.partMap.entries()) {
            const on = k === v.focusedPart;
            const isCrippled = crippled.includes(k);
            for (const m of meshes) {
                if (!m.material || !m.material.emissive) continue;
                if (on) {
                    m.material.emissive.setHex(0xfacc15);
                    m.material.emissiveIntensity = 1.25;
                } else if (isCrippled) {
                    m.material.emissive.setHex(0xdc2626);
                    m.material.emissiveIntensity = 0.85;
                } else {
                    m.material.emissive.setHex(m.userData.baseEmissive ?? 0x052e16);
                    m.material.emissiveIntensity = m.userData.baseEmissiveIntensity ?? 0.22;
                }
            }
        }
        if (v.targetBracket) {
            const focusPt = this._resolveVatsPartFocusPoint(v.focusedPart);
            if (focusPt) {
                v.targetBracket.position.set(focusPt.x, focusPt.y, focusPt.z + 0.14);
                v.targetBracket.visible = true;
            } else {
                v.targetBracket.visible = false;
            }
        }
    }

    triggerVatsHit(kind, outcome, partKey) {
        const v = this.vats;
        if (!this.isVatsMounted()) return false;
        v.playerAction = { kind, outcome, until: Date.now() + 340 };
        if (outcome !== 'miss') {
            v.hitShake = outcome === 'crit' ? 1.0 : 0.6;
            v.hitFlash = 1.0;
            v.camKick = outcome === 'crit' ? 0.42 : 0.22;
            if (outcome === 'crit') v.hitStopUntil = Date.now() + 115;
        }
        if (v.beamGroup) {
            this._clearGroup(v.beamGroup);
            const targetPt = this._resolveVatsPartFocusPoint(partKey || v.focusedPart) || new THREE.Vector3(0, 0.1, 0);
            const isDuel = v.cameraMode === 'duel';
            const weaponPt = (isDuel && v.duelPlayerGroup?.userData?.weaponGroup)
                ? this._getMeshWorldPoint(v.duelPlayerGroup.userData.weaponGroup)
                : null;
            const muzzle = isDuel
                ? (weaponPt ? weaponPt.clone().add(new THREE.Vector3(0.08, 0.02, -0.08)) : new THREE.Vector3(-0.64, -0.18, 0.78))
                : new THREE.Vector3(targetPt.x, targetPt.y, targetPt.z + 2.1);
            if (isDuel && kind !== 'melee' && v.fxGroup) {
                const flashCol = kind === 'plasma' ? 0x39ff14
                    : (kind === 'emp' ? 0x22d3ee
                    : (kind === 'flame' ? 0xf97316
                    : (kind === 'laser' ? 0xef4444 : 0xfacc15)));
                const muzzleFlash = new THREE.Mesh(
                    new THREE.OctahedronGeometry(outcome === 'crit' ? 0.12 : 0.085, 0),
                    new THREE.MeshBasicMaterial({ color: flashCol, transparent: true, opacity: 0.94 })
                );
                muzzleFlash.position.copy(muzzle);
                muzzleFlash.userData.isMuzzleFlash = true;
                v.fxGroup.add(muzzleFlash);
                setTimeout(() => {
                    if (v.fxGroup && muzzleFlash.parent === v.fxGroup) v.fxGroup.remove(muzzleFlash);
                }, 130);
            }
            const spanVec = targetPt.clone().sub(muzzle);
            const spanLen = Math.max(0.4, spanVec.length());
            const midPt = muzzle.clone().addScaledVector(spanVec, 0.5);
            const orientAlongShot = (mesh) => {
                if (typeof mesh.lookAt === 'function') {
                    mesh.position.copy(midPt);
                    mesh.lookAt(targetPt);
                    mesh.rotateX(Math.PI / 2);
                } else {
                    mesh.position.set(targetPt.x, targetPt.y, targetPt.z + 1.05);
                    mesh.rotation.x = Math.PI / 2;
                }
            };
            if (outcome === 'miss') {
                // Abprallender Querschläger vorbei am anvisierten Körperteil
                const missBeam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.018, 0.025, Math.min(2.6, spanLen), 6),
                    new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.75 })
                );
                missBeam.position.set(targetPt.x + 0.42, targetPt.y + 0.28, targetPt.z + 0.9);
                missBeam.rotation.set(Math.PI / 2, 0, -0.28);
                v.beamGroup.add(missBeam);
            } else if (kind === 'flame') {
                // Dreifacher Feuerkegel + glühende Glut
                for (let f = 0; f < 3; f++) {
                    const fCol = f === 0 ? 0xfef08a : (f === 1 ? 0xf97316 : 0xdc2626);
                    const cone = new THREE.Mesh(
                        new THREE.ConeGeometry(0.14 + f * 0.08, Math.max(1.0, spanLen - f * 0.2), 7),
                        new THREE.MeshBasicMaterial({ color: fCol, transparent: true, opacity: 0.85 - f * 0.15 })
                    );
                    if (isDuel && typeof cone.lookAt === 'function') {
                        cone.position.copy(midPt);
                        cone.lookAt(targetPt);
                        cone.rotateX(-Math.PI / 2);
                    } else {
                        cone.position.set(targetPt.x, targetPt.y, targetPt.z + 0.75 - f * 0.15);
                        cone.rotation.x = -Math.PI / 2;
                    }
                    v.beamGroup.add(cone);
                }
            } else if (kind === 'emp') {
                // Elektrischer EMP-Schockring + Blitzstrahl
                const empBeam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.032, 0.032, spanLen, 6),
                    new THREE.MeshBasicMaterial({ color: 0x22d3ee })
                );
                orientAlongShot(empBeam);
                v.beamGroup.add(empBeam);
                for (const r of [0.26, 0.42]) {
                    const shockRing = new THREE.Mesh(
                        new THREE.TorusGeometry(r, 0.024, 6, 16),
                        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 })
                    );
                    shockRing.position.copy(targetPt);
                    v.beamGroup.add(shockRing);
                }
            } else if (kind === 'melee') {
                // Nahkampf-Hieb-Bogen + Einschlag-Stern
                const slash = new THREE.Mesh(
                    new THREE.TorusGeometry(0.36, 0.035, 6, 14, Math.PI * 0.85),
                    new THREE.MeshBasicMaterial({ color: outcome === 'crit' ? 0xfacc15 : 0xf8fafc })
                );
                slash.position.set(targetPt.x, targetPt.y, targetPt.z + 0.16);
                slash.rotation.z = -Math.PI * 0.2;
                v.beamGroup.add(slash);
            } else {
                // Plasma, Laser & Ballistik mit hellem Kernstrahl
                const col = kind === 'plasma' ? 0x39ff14 : (kind === 'laser' ? 0xef4444 : 0xfacc15);
                const radius = kind === 'plasma' ? 0.055 : (kind === 'laser' ? 0.026 : 0.03);
                const beam = new THREE.Mesh(
                    new THREE.CylinderGeometry(radius, radius * 1.2, spanLen, 6),
                    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.86 })
                );
                orientAlongShot(beam);
                v.beamGroup.add(beam);
                const coreBeam = new THREE.Mesh(
                    new THREE.CylinderGeometry(radius * 0.42, radius * 0.48, spanLen, 5),
                    new THREE.MeshBasicMaterial({ color: 0xffffff })
                );
                beam.add(coreBeam);
                if (isDuel && kind === 'gun') {
                    this._spawnVatsBurst(muzzle, 0xfbbf24, 3, 0.036, false);
                }
                const spark = new THREE.Mesh(
                    new THREE.OctahedronGeometry(outcome === 'crit' ? 0.26 : 0.16, 0),
                    new THREE.MeshBasicMaterial({ color: outcome === 'crit' ? 0xfacc15 : col, transparent: true, opacity: 0.92 })
                );
                spark.position.copy(targetPt);
                v.beamGroup.add(spark);
            }
            if (outcome === 'crit') {
                const shockFloor = new THREE.Mesh(
                    new THREE.RingGeometry(0.45, 0.72, 24),
                    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
                );
                shockFloor.rotation.x = -Math.PI / 2;
                shockFloor.position.set(0, -0.73, 0);
                v.beamGroup.add(shockFloor);
            }
            setTimeout(() => {
                if (v.beamGroup) this._clearGroup(v.beamGroup);
            }, 220);
            const burstCol = outcome === 'miss'
                ? 0x94a3b8
                : (outcome === 'crit' ? 0xfacc15
                : (kind === 'plasma' ? 0x39ff14
                : (kind === 'emp' ? 0x22d3ee
                : (kind === 'flame' ? 0xf97316 : 0xef4444))));
            this._spawnVatsBurst(targetPt, burstCol, outcome === 'crit' ? 14 : (outcome === 'miss' ? 5 : 9), outcome === 'crit' ? 0.075 : 0.055, kind === 'flame');
            if (outcome !== 'miss') {
                this._spawnVatsBurst(targetPt, 0x64748b, outcome === 'crit' ? 6 : 3, 0.032, true);
            }
            if (outcome === 'crit' || kind === 'emp' || kind === 'plasma') {
                this._spawnVatsShockwave(targetPt, burstCol, outcome === 'crit' ? 1.35 : 0.85);
            }
            if (outcome === 'crit' && v.shockwaves.length) {
                const lastSw = v.shockwaves[v.shockwaves.length - 1];
                if (lastSw && lastSw.mesh) {
                    const shockDome = new THREE.Mesh(
                        new THREE.SphereGeometry(0.18, 12, 8),
                        new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false })
                    );
                    lastSw.mesh.add(shockDome);
                }
            }
            if (v.fxLight && outcome !== 'miss') {
                if (v.fxLight.color && typeof v.fxLight.color.setHex === 'function') v.fxLight.color.setHex(burstCol);
                if (v.fxLight.position && typeof v.fxLight.position.set === 'function') v.fxLight.position.set(targetPt.x, targetPt.y + 0.25, targetPt.z + 0.35);
                v.fxLight.intensity = outcome === 'crit' ? 4.8 : 3.2;
            }
            if (v.bloomComposer && outcome !== 'miss' && typeof v.bloomComposer.triggerFlash === 'function') {
                v.bloomComposer.triggerFlash(burstCol, outcome === 'crit' ? 0.34 : 0.12);
            }
        }
        return true;
    }

    _startVatsLoop() {
        const v = this.vats;
        const tick = () => {
            if (!this.isVatsMounted()) {
                v.rafId = null;
                return;
            }
            this.renderVatsFrame();
            if (typeof requestAnimationFrame === 'function') {
                v.rafId = requestAnimationFrame(tick);
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            v.rafId = requestAnimationFrame(tick);
        }
    }

    renderVatsFrame() {
        const v = this.vats;
        if (!this.isVatsMounted() || !v.renderer || !v.scene || !v.camera) return false;
        const timeMs = Date.now();
        const inHitStop = Boolean(v.hitStopUntil && v.hitStopUntil > timeMs);
        const isDuel = v.cameraMode === 'duel';
        const enemyAtk = v.enemyAttackUntil > timeMs ? Math.sin(((v.enemyAttackUntil - timeMs) / 340) * Math.PI) : 0;
        const playerAtk = (v.playerAction && v.playerAction.until > timeMs)
            ? Math.sin(((v.playerAction.until - timeMs) / 340) * Math.PI)
            : 0;
        if (v.enemyGroup && !inHitStop) {
            if (!v.pointer.down && !isDuel) {
                v.orbit.yaw += 0.004;
            }
            let shakeX = 0;
            if (v.hitShake > 0.02) {
                shakeX = Math.sin(timeMs * 0.08) * v.hitShake * 0.12;
                v.hitShake *= 0.85;
            } else {
                v.hitShake = 0;
            }
            const baseEx = isDuel ? 0.20 : 0;
            const baseEz = isDuel ? -0.22 : 0;
            const liveEnemy = (typeof Combat !== 'undefined' && Combat.enemy) ? Combat.enemy : (typeof Game !== 'undefined' && Game.state ? Game.state.enemy : null);
            const enemyKo = Boolean(liveEnemy && Number(liveEnemy.hp) <= 0);
            const tele = !enemyKo ? liveEnemy?._bossTelegraph : null;
            const teleShake = tele ? Math.sin(timeMs * 0.06) * 0.028 : 0;
            if (enemyKo) {
                v.enemyGroup.position.set(baseEx + shakeX * 0.4, -0.52, baseEz);
                v.enemyGroup.rotation.x = -1.32;
                v.enemyGroup.rotation.z = 0.22;
                v.enemyGroup.rotation.y = isDuel ? -0.58 : 0;
            } else {
                const crippleCount = liveEnemy?.crippledParts ? Object.keys(liveEnemy.crippledParts).filter((k) => liveEnemy.crippledParts[k]).length : 0;
                const limpTilt = crippleCount > 0 ? Math.sin(timeMs * 0.0055) * Math.min(0.14, 0.05 * crippleCount) : 0;
                v.enemyGroup.position.set(
                    baseEx + shakeX + teleShake - enemyAtk * 0.34,
                    Math.sin(timeMs * 0.003) * 0.03 + enemyAtk * 0.06,
                    baseEz + enemyAtk * 0.38
                );
                v.enemyGroup.rotation.x = 0;
                v.enemyGroup.rotation.z = limpTilt;
                v.enemyGroup.rotation.y = isDuel ? -0.58 : 0;

                // Verkrüppelte Körperteile visuell absacken/abknicken lassen & sporadische Funken auslösen
                if (v.partMap && liveEnemy?.crippledParts) {
                    let firstCrippledKey = null;
                    const partEntries = (typeof v.partMap.entries === 'function')
                        ? v.partMap.entries()
                        : Object.entries(v.partMap);
                    for (const [partKey, meshes] of partEntries) {
                        const isCrippled = Boolean(liveEnemy.crippledParts[partKey]);
                        if (isCrippled && !firstCrippledKey) firstCrippledKey = partKey;
                        if (!Array.isArray(meshes)) continue;
                        for (const m of meshes) {
                            if (!m || !m.position || !m.rotation) continue;
                            if (m.userData._vatsBaseY === undefined) m.userData._vatsBaseY = m.position.y;
                            if (m.userData._vatsBaseRotZ === undefined) m.userData._vatsBaseRotZ = m.rotation.z;
                            if (isCrippled) {
                                const side = m.position.x >= 0 ? 1 : -1;
                                m.position.y = m.userData._vatsBaseY - 0.065;
                                m.rotation.z = m.userData._vatsBaseRotZ + side * 0.16;
                            } else {
                                m.position.y = m.userData._vatsBaseY;
                                m.rotation.z = m.userData._vatsBaseRotZ;
                            }
                        }
                    }
                    if (firstCrippledKey && (!v._lastCrippleSparkAt || (timeMs - v._lastCrippleSparkAt) > 950)) {
                        v._lastCrippleSparkAt = timeMs;
                        const spPt = this._resolveVatsPartFocusPoint(firstCrippledKey);
                        if (spPt) this._spawnVatsBurst(spPt, 0xf97316, 4, 0.042, true);
                    }
                }
            }
            if (v.telegraphRing) {
                if (tele && tele.id) {
                    const teleCol = tele.id === 'overcharge' ? 0x22d3ee : (tele.id === 'smash' ? 0xef4444 : 0xf97316);
                    v.telegraphRing.visible = true;
                    v.telegraphRing.position.set(baseEx, -0.64 + Math.sin(timeMs * 0.01) * 0.06, baseEz);
                    v.telegraphRing.rotation.z = timeMs * 0.004;
                    const ts = 0.92 + Math.sin(timeMs * 0.014) * 0.16;
                    v.telegraphRing.scale.set(ts, ts, 1);
                    if (v.telegraphRing.material) {
                        if (v.telegraphRing.material.color) v.telegraphRing.material.color.setHex(teleCol);
                        v.telegraphRing.material.opacity = 0.65 + Math.sin(timeMs * 0.018) * 0.28;
                    }
                } else {
                    v.telegraphRing.visible = false;
                }
            }
            if (v.aoeWarningMesh) {
                if (tele && tele.id && (tele.isAoe || tele.phase >= 2 || isDuel)) {
                    const evaded = Boolean(liveEnemy && liveEnemy._aoeEvaded);
                    const zoneCol = evaded ? 0x22d3ee : 0xef4444;
                    const rimCol = evaded ? 0x39ff14 : 0xf97316;
                    v.aoeWarningMesh.visible = true;
                    v.aoeWarningMesh.position.set(isDuel ? -0.92 : baseEx, -0.76, isDuel ? 1.05 : baseEz);
                    const pulse = 0.90 + Math.sin(timeMs * 0.015) * 0.12;
                    v.aoeWarningMesh.scale.set(pulse, 1, pulse);
                    const udAoe = v.aoeWarningMesh.userData || {};
                    if (udAoe.disc && udAoe.disc.material) {
                        udAoe.disc.material.color.setHex(zoneCol);
                        udAoe.disc.material.opacity = evaded ? 0.14 : (0.22 + Math.sin(timeMs * 0.018) * 0.12);
                    }
                    if (udAoe.rim && udAoe.rim.material) {
                        udAoe.rim.material.color.setHex(rimCol);
                        udAoe.rim.material.opacity = evaded ? 0.45 : (0.68 + Math.sin(timeMs * 0.018) * 0.25);
                    }
                } else {
                    v.aoeWarningMesh.visible = false;
                }
            }
            if (v.weakSpotOrb) {
                if (tele && tele.id) {
                    const counterKey = Array.isArray(tele.counterParts) && tele.counterParts.find(k => k !== 'weak') || 'core';
                    const weakPt = this._resolveVatsPartFocusPoint(counterKey) || new THREE.Vector3(baseEx, 0.22, baseEz);
                    v.weakSpotOrb.visible = true;
                    v.weakSpotOrb.position.set(weakPt.x, weakPt.y + 0.05 + Math.sin(timeMs * 0.012) * 0.04, weakPt.z + 0.18);
                    v.weakSpotOrb.rotation.y = timeMs * 0.008;
                    v.weakSpotOrb.rotation.x = timeMs * 0.005;
                    const ws = 0.9 + Math.sin(timeMs * 0.02) * 0.28;
                    v.weakSpotOrb.scale.setScalar(ws);
                    if (v.weakSpotOrb.material && v.weakSpotOrb.material.color) {
                        v.weakSpotOrb.material.color.setHex(Math.sin(timeMs * 0.02) > 0 ? 0x22d3ee : 0xfacc15);
                    }
                } else {
                    v.weakSpotOrb.visible = false;
                }
            }
            if (v.enemyGroup.userData.wingL && v.enemyGroup.userData.wingR) {
                const flap = Math.sin(timeMs * 0.03) * 0.28;
                const baseL = v.enemyGroup.userData.wingL.userData?.baseRotZ ?? (Math.PI / 2.6);
                const baseR = v.enemyGroup.userData.wingR.userData?.baseRotZ ?? (-Math.PI / 2.6);
                v.enemyGroup.userData.wingL.rotation.z = baseL + flap;
                v.enemyGroup.userData.wingR.rotation.z = baseR - flap;
            }
        }
        if (v.duelPlayerGroup) {
            v.duelPlayerGroup.visible = isDuel;
            if (isDuel) {
                const isMelee = v.playerAction?.kind === 'melee';
                const pRush = isMelee ? playerAtk * 0.42 : playerAtk * 0.12;
                v.duelPlayerGroup.position.set(
                    -0.92 + pRush - enemyAtk * 0.06,
                    -0.82 + Math.sin(timeMs * 0.0035) * 0.018,
                    1.05 - pRush + enemyAtk * 0.06
                );
                const pud = v.duelPlayerGroup.userData || {};
                if (pud.armR) {
                    pud.armR.rotation.x = isMelee
                        ? (-0.42 - playerAtk * 1.15)
                        : (-0.36 - playerAtk * 0.32 + Math.sin(timeMs * 0.003) * 0.03);
                }
                if (pud.armL) {
                    pud.armL.rotation.x = isMelee ? (playerAtk * 0.55) : (0.12 - playerAtk * 0.18);
                }
                if (isMelee && pud.legL && pud.legR) {
                    pud.legL.rotation.x = playerAtk * 0.35;
                    pud.legR.rotation.x = -playerAtk * 0.35;
                }
            }
        }
        if (v.duelCompanionGroup) {
            v.duelCompanionGroup.visible = isDuel;
            if (isDuel) {
                const cFrac = v.companionAttackUntil > timeMs
                    ? Math.sin(((v.companionAttackUntil - timeMs) / 360) * Math.PI)
                    : 0;
                const cRush = cFrac * 0.55;
                const cud = v.duelCompanionGroup.userData || {};
                const cHover = cud.isBot ? Math.sin(timeMs * 0.005) * 0.07 : 0;
                v.duelCompanionGroup.position.set(-1.38 + cRush, -0.82 + cHover + cRush * 0.14, 1.18 - cRush * 0.65);
                if (cud.tail) {
                    cud.tail.rotation.y = Math.sin(timeMs * 0.015) * 0.4;
                }
                if (Array.isArray(cud.quadLegs)) {
                    const cAmp = cFrac > 0.05 ? 0.65 : 0.07;
                    for (const ql of cud.quadLegs) {
                        if (ql?.pivot) ql.pivot.rotation.x = Math.sin(timeMs * (cFrac > 0.05 ? 0.025 : 0.004) + (ql.phase || 0)) * cAmp;
                    }
                } else if (cud.legL && cud.legR) {
                    const stride = cFrac > 0.05 ? Math.sin(timeMs * 0.024) * 0.55 : 0;
                    cud.legL.rotation.x = stride;
                    cud.legR.rotation.x = -stride;
                    if (cud.armR) cud.armR.rotation.x = -0.35 - cFrac * 0.42;
                }
            }
        }
        if (v.playerRingMesh) {
            v.playerRingMesh.visible = isDuel;
            if (isDuel) {
                v.playerRingMesh.rotation.z = -timeMs * 0.0014;
                if (v.playerRingMesh.material && v.playerRingMesh.material.color) {
                    v.playerRingMesh.material.color.setHex(enemyAtk > 0.1 ? 0xef4444 : 0x22d3ee);
                }
            }
        }
        if (v.holoTickRing) {
            v.holoTickRing.rotation.y = timeMs * 0.00045;
        }
        if (v.healRingMesh) {
            if (v.playerHealUntil > timeMs && isDuel) {
                const frac = 1 - (v.playerHealUntil - timeMs) / 650;
                v.healRingMesh.visible = true;
                v.healRingMesh.position.set(-0.92, -0.78 + frac * 1.15, 1.05);
                v.healRingMesh.scale.setScalar(1 + frac * 0.25);
                if (v.healRingMesh.material) v.healRingMesh.material.opacity = Math.max(0, 0.9 - frac * 0.85);
            } else {
                v.healRingMesh.visible = false;
            }
        }
        if (v.ringMesh) {
            v.ringMesh.position.set(isDuel ? 0.20 : 0, -0.75, isDuel ? -0.22 : 0);
            v.ringMesh.rotation.z = timeMs * 0.0012;
            const debuffs = (typeof Combat !== 'undefined' && Combat.enemy && Combat.enemy._vatsDebuffs)
                ? Combat.enemy._vatsDebuffs
                : (typeof Game !== 'undefined' && Game.state && Game.state.enemy ? Game.state.enemy._vatsDebuffs : null);
            const bleeding = Number(debuffs?.bleedTurns || 0) > 0;
            if (v.ringMesh.material && v.ringMesh.material.color) {
                v.ringMesh.material.color.setHex(bleeding ? 0xef4444 : 0x39ff14);
                v.ringMesh.material.opacity = bleeding ? (0.55 + Math.sin(timeMs * 0.012) * 0.25) : 0.52;
            }
        }
        if (v.hitFlash > 0.02) {
            v.hitFlash *= 0.82;
            const meshes = v.partMap ? v.partMap.get(v.focusedPart || 'torso') : null;
            if (meshes) {
                for (const m of meshes) {
                    if (m.material && m.material.emissive) {
                        m.material.emissive.setHex(0xffffff);
                        m.material.emissiveIntensity = 1.25 + v.hitFlash * 1.4;
                    }
                }
            }
        } else if (v.hitFlash > 0) {
            v.hitFlash = 0;
            this.setVatsPartFocus(v.focusedPart || 'torso');
        }
        if (v.scanRing) {
            const scanT = Math.sin(timeMs * 0.0024) * 0.5 + 0.5;
            v.scanRing.position.set(isDuel ? 0.20 : 0, -0.62 + scanT * 1.28, isDuel ? -0.22 : 0);
            if (v.scanRing.material) {
                v.scanRing.material.opacity = 0.28 + Math.sin(timeMs * 0.006) * 0.18;
            }
        }
        if (v.camKick > 0.008) {
            v.camKick *= 0.84;
        } else {
            v.camKick = 0;
        }
        const effectiveDist = Math.max(1.85, v.orbit.distance - v.camKick);
        const horiz = Math.cos(v.orbit.pitch) * effectiveDist;
        const vert = Math.sin(v.orbit.pitch) * effectiveDist;
        const duelSway = isDuel && !v.pointer.down ? Math.sin(timeMs * 0.00055) * 0.05 : 0;
        const camYaw = v.orbit.yaw + duelSway;
        v.camera.position.set(
            Math.sin(camYaw) * horiz,
            vert + 0.1,
            Math.cos(camYaw) * horiz
        );
        v.camera.lookAt(isDuel ? -0.18 : 0, isDuel ? -0.08 : 0, isDuel ? 0.18 : 0);
        if (v.camera && typeof v.camera.updateMatrixWorld === 'function') {
            v.camera.updateMatrixWorld(true);
        }
        if (v.targetBracket && v.targetBracket.visible) {
            const focusPt = this._resolveVatsPartFocusPoint(v.focusedPart || 'torso');
            if (focusPt) {
                const camX = Number(v.camera.position.x) || 0;
                const camY = Number(v.camera.position.y) || 0;
                const camZ = Number(v.camera.position.z) || 0;
                const dx = camX - focusPt.x;
                const dy = camY - focusPt.y;
                const dz = camZ - focusPt.z;
                const len = Math.hypot(dx, dy, dz) || 1;
                v.targetBracket.position.set(
                    focusPt.x + (dx / len) * 0.16,
                    focusPt.y + (dy / len) * 0.16,
                    focusPt.z + (dz / len) * 0.16
                );
            }
            const pulse = 0.92 + Math.sin(timeMs * 0.008) * 0.12;
            v.targetBracket.scale.setScalar(pulse);
            if (v.targetBracket.userData?.innerRing) {
                v.targetBracket.userData.innerRing.rotation.z = timeMs * 0.004;
            }
            if (v.targetBracket.userData?.xraySphere) {
                v.targetBracket.userData.xraySphere.rotation.y = timeMs * 0.005;
                v.targetBracket.userData.xraySphere.rotation.x = timeMs * 0.003;
            }
            if (typeof v.targetBracket.lookAt === 'function') {
                v.targetBracket.lookAt(v.camera.position);
            }
        }
        if (v.trajectoryLine) {
            const showTraj = isDuel && v.targetBracket && v.targetBracket.visible && (!v.playerAction || v.playerAction.until <= timeMs);
            v.trajectoryLine.visible = Boolean(showTraj);
            if (showTraj && v.trajectoryLine.geometry?.attributes?.position) {
                const wp = v.duelPlayerGroup?.userData?.weaponGroup ? this._getMeshWorldPoint(v.duelPlayerGroup.userData.weaponGroup) : null;
                const sx = wp ? wp.x + 0.08 : -0.64;
                const sy = wp ? wp.y + 0.02 : -0.18;
                const sz = wp ? wp.z - 0.08 : 0.78;
                const ex = Number(v.targetBracket.position.x) || 0;
                const ey = Number(v.targetBracket.position.y) || 0.1;
                const ez = Number(v.targetBracket.position.z) || 0;
                const posAttr = v.trajectoryLine.geometry.attributes.position;
                const arr = posAttr.array;
                const segs = Math.floor(arr.length / 3) - 1;
                for (let i = 0; i <= segs; i++) {
                    const t = segs > 0 ? i / segs : 0;
                    const arc = Math.sin(t * Math.PI) * 0.12;
                    arr[i * 3] = sx + (ex - sx) * t;
                    arr[i * 3 + 1] = sy + (ey - sy) * t + arc;
                    arr[i * 3 + 2] = sz + (ez - sz) * t;
                }
                posAttr.needsUpdate = true;
                if (v.trajectoryLine.material) {
                    v.trajectoryLine.material.opacity = 0.36 + Math.sin(timeMs * 0.008) * 0.18;
                    if (v.trajectoryLine.material.color) {
                        v.trajectoryLine.material.color.setHex((v.weakSpotOrb && v.weakSpotOrb.visible) ? 0xfacc15 : 0x22d3ee);
                    }
                }
            }
        }
        if (v.fxLight && v.fxLight.intensity > 0.02) {
            v.fxLight.intensity *= 0.82;
        } else if (v.fxLight) {
            v.fxLight.intensity = 0;
        }
        if (v.ambientDust) {
            v.ambientDust.rotation.y = timeMs * 0.00025;
        }
        if (typeof UI !== 'undefined' && typeof UI.updateVats3dAnchors === 'function' && typeof Combat !== 'undefined' && Array.isArray(Combat.bodyParts)) {
            const anchors = this.getVatsProjectedAnchors(Combat.bodyParts);
            if (anchors) UI.updateVats3dAnchors(anchors);
        }
        if (v.fxGroup && Array.isArray(v.shockwaves) && v.shockwaves.length > 0) {
            for (let i = v.shockwaves.length - 1; i >= 0; i--) {
                const sw = v.shockwaves[i];
                sw.life -= 0.065;
                const sc = 1 + (1 - sw.life) * (sw.maxScale || 1.0) * 2.2;
                sw.mesh.scale.set(sc, sc, 1);
                if (sw.mesh.material) sw.mesh.material.opacity = Math.max(0, sw.life * 0.85);
                if (sw.life <= 0) {
                    v.fxGroup.remove(sw.mesh);
                    v.shockwaves.splice(i, 1);
                }
            }
        }
        if (v.fxGroup && Array.isArray(v.particles) && v.particles.length > 0) {
            for (let i = v.particles.length - 1; i >= 0; i--) {
                const pt = v.particles[i];
                pt.life -= 0.045;
                pt.vy -= pt.gravity;
                pt.mesh.position.x += pt.vx;
                pt.mesh.position.y += pt.vy;
                pt.mesh.position.z += pt.vz;
                pt.mesh.rotation.y += 0.14;
                if (pt.mesh.material) pt.mesh.material.opacity = Math.max(0, pt.life);
                if (pt.life <= 0) {
                    v.fxGroup.remove(pt.mesh);
                    v.particles.splice(i, 1);
                }
            }
        }
        this._recordPerfFrame((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now());
        if (v.bloomComposer) {
            if (typeof v.bloomComposer.setEnvFx === 'function') {
                v.bloomComposer.setEnvFx({
                    time: timeMs * 0.001,
                    radLevel: inHitStop ? 0.55 : 0.06,
                    heatHaze: 0.0,
                    anamorphic: inHitStop ? 1.15 : 0.72
                });
            }
            v.bloomComposer.render();
        } else {
            v.renderer.render(v.scene, v.camera);
        }
        return true;
    }

}

export function attachVatsStage(Controller) {
    for (const key of Object.getOwnPropertyNames(VatsStageMethods.prototype)) {
        if (key !== 'constructor') {
            Controller.prototype[key] = VatsStageMethods.prototype[key];
        }
    }
}
