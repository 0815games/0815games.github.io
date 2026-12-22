// Pip-Boy 3003 — Optionaler 3D-Low-Poly-Diorama-, Weltkarten-Hologramm- & V.A.T.S.-3D-Renderer
// (Lazy-Bundle world3d.js)
//
// Liest ausschließlich `Game.state`, `WorldGen` und `UI.collectWorldPois()`.
// Verändert niemals Spiellogik, Balance oder Spielstand. 2D bleibt der Standard.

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
} from './world3d/palette.js';
import {
    buildPlayerGroup,
    buildCompanionGroup,
    buildMonsterGroup,
    buildWandererGroup
} from './world3d/characters.js';
import {
    createSceneWebGLRenderer,
    resolveSceneCameraPreset,
    resolveQualitySetting,
    buildCampSceneContent,
    buildTownSceneContent,
    buildVaultSceneContent,
    buildTownWalkableProps
} from './world3d/scenes_diorama.js';
import {
    buildCharPreviewContent,
    buildItemPreviewContent,
    buildCaravanPreviewContent,
    buildWorldPoiPreviewContent,
    buildCookingPotPreviewContent
} from './world3d/preview_models.js';
import {
    getDungeonTheme,
    buildDungeonPoiProp,
    buildDungeonInteriorDetails,
    buildDungeonPortalPreviewContent
} from './world3d/dungeon_props.js';
import {
    buildMinigameSceneContent
} from './world3d/minigame_scenes.js';
import {
    tryAttachOptionalGlb
} from './world3d/asset_loader.js';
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
} from './world3d/gfx_pipeline.js';

class World3DController {
    constructor() {
        this.mounted = false;
        this.container = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.staticGroup = null;
        this.floorMesh = null;
        this.hillMesh = null;
        this.rockLowMesh = null;
        this.rockHighMesh = null;
        this.waterMesh = null;
        this.dynamicGroup = null;
        this.fxGroup = null;
        this.ambientLight = null;
        this.sunLight = null;
        this.rimLight = null;
        this.horizonGroup = null;
        this.cloudGroup = null;
        this.playerFillLight = null;
        this.mistPts = null;
        this.mistKind = '';
        this.skyDome = null;
        this.bloomComposer = null;
        this.localLightPool = [];
        this._waterShaderTime = WATER_SHADER_TIME;
        this.flashlight = null;
        this.flashTarget = null;
        this.flashConeMesh = null;
        this.flashVolCone = null;
        this.lightShaftGroup = null;
        this._monsterVisualPos = new Map();
        this._lastNonMonsterDynSig = '';
        this.campLight = null;
        this.hoverRing = null;
        this.targetPulseRing = null;
        this.targetPulseState = null;
        this.qualityTier = 'medium';
        this.pathGroup = null;
        this._hoverPathTile = null;
        this._lastPathSig = '';
        this.navArrowGroup = null;
        this.wadeRing = null;
        this.playerGroup = null;
        this.radarCanvas = null;
        this.radarCtx = null;
        this._lastNavYaw = null;

        this.orbit = {
            yaw: 0.55,
            pitch: 0.78,
            distance: 18,
            targetX: 0,
            targetZ: 0
        };

        this.pointer = {
            active: new Map(),
            pinchDist: 0,
            down: false,
            dragging: false,
            startX: 0,
            startY: 0,
            lastX: 0,
            lastY: 0
        };

        this.raycaster = new THREE.Raycaster();
        this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        this.lastStaticSig = '';
        this.lastDynamicSig = '';
        this.lastPlayerPos = { x: null, y: null };
        this.entityCache = {
            animatedWaterBase: [],
            towerLights: [],
            radOrbs: [],
            campFlames: [],
            streetLamps: [],
            ambientBugs: [],
            waterGlints: null,
            cityRings: [],
            cityRadars: [],
            dungeonPulses: [],
            dungeonFlames: [],
            stepDust: [],
            ambientSparks: [],
            rainSplashes: [],
            weatherPts: null,
            weatherKind: '',
            monsters: [],
            companions: [],
            wanderers: [],
            coopPartners: [],
            coopPings: []
        };
        this.dialogCam = {
            active: false,
            targetTx: null,
            targetTy: null,
            blend: 0,
            savedYaw: null,
            savedPitch: null,
            savedDist: null
        };
        this._sharedGeo = {};
        this._sharedMat = {};
        this._boundResize = () => this.resize();

        // Separater Zustand für das drehbare 3D-Weltkarten-Hologramm
        this.holo = {
            mounted: false,
            container: null,
            renderer: null,
            scene: null,
            camera: null,
            rootGroup: null,
            terrainGroup: null,
            markerGroup: null,
            hoverRing: null,
            tooltipEl: null,
            terrainMesh: null,
            playerBeacon: null,
            caravanPin: null,
            poiMeshes: [],
            radCloudMeshes: [],
            weatherBands: [],
            scanPlane: null,
            holoDust: null,
            bloomComposer: null,
            orbit: { yaw: 0.42, pitch: 0.74, distance: 34, targetX: 0, targetZ: 0 },
            pointer: { active: new Map(), pinchDist: 0, down: false, dragging: false, startX: 0, startY: 0, lastX: 0, lastY: 0 },
            lastSig: '',
            rafId: null,
            boundResize: () => this.resizeWorldMap()
        };

        // Separater Zustand für die optionale 3D-V.A.T.S.- & Duell-Kampfbühne
        this.vats = {
            mounted: false,
            container: null,
            renderer: null,
            scene: null,
            camera: null,
            sunLight: null,
            stageGroup: null,
            enemyGroup: null,
            duelPlayerGroup: null,
            duelCompanionGroup: null,
            duelPlayerSig: '',
            beamGroup: null,
            fxGroup: null,
            fxLight: null,
            ambientDust: null,
            bloomComposer: null,
            particles: [],
            shockwaves: [],
            ringMesh: null,
            playerRingMesh: null,
            healRingMesh: null,
            telegraphRing: null,
            scanRing: null,
            targetBracket: null,
            partMap: new Map(),
            focusedPart: 'torso',
            enemySig: '',
            cameraMode: 'duel',
            hitShake: 0,
            hitFlash: 0,
            camKick: 0,
            playerAction: null,
            enemyAttackUntil: 0,
            playerHealUntil: 0,
            companionAttackUntil: 0,
            companionAttackCrit: false,
            orbit: { yaw: 0.35, pitch: 0.25, distance: 3.3 },
            pointer: { down: false, dragging: false, startX: 0, startY: 0, lastX: 0, lastY: 0 },
            rafId: null,
            boundResize: () => this.resizeVats()
        };

        // Phase 1A: Gemeinsame 3D-Bühne für Lager, Städte & Sperrzone
        this.sceneStage = {
            mounted: false,
            container: null,
            renderer: null,
            scene: null,
            camera: null,
            sunLight: null,
            ambientDust: null,
            bloomComposer: null,
            rootGroup: null,
            hoverBadge: null,
            kind: '',
            sig: '',
            anim: null,
            lookTarget: new THREE.Vector3(0, 0.7, 0),
            desiredLook: new THREE.Vector3(0, 0.7, 0),
            desiredOffset: new THREE.Vector3(0.3, 3.8, 6.6),
            orbitYawOffset: 0,
            pointer: { down: false, dragging: false, startX: 0, startY: 0, lastX: 0, lastY: 0 },
            rafId: null,
            boundResize: () => this.resizeScene()
        };

        // Phase 1A: 3D-Vault-101-Tor-Einzug
        this.vaultStage = {
            mounted: false,
            container: null,
            renderer: null,
            scene: null,
            camera: null,
            parts: null,
            startedAt: 0,
            rafId: null,
            boundResize: () => this.resizeVault()
        };

        // Phase 1B: Unabhängige 3D-Item-/Waffen-Vorschau für Modals & Inspektor
        this.previewStage = {
            mounted: false,
            container: null,
            renderer: null,
            scene: null,
            camera: null,
            rootGroup: null,
            anim: null,
            sig: '',
            orbitYaw: 0.45,
            orbitPitch: 0.25,
            pointer: { down: false, lastX: 0, lastY: 0 },
            rafId: null,
            boundResize: () => this.resizePreview()
        };
    }

    _getTileElevationY(ch, isDungeon = false) {
        if (isDungeon) return 0;
        if (ch === 'Y') return 1.54;
        if (ch === '^') return 1.04;
        if (ch === 'h') return 0.58;
        if (ch === '~') return -0.14;
        if (ch === '+') return 0.10;
        return 0;
    }

    _sampleTerrainHeight(fx, fy, game) {
        const st = game && game.state;
        if (!st || (st.dungeonLevel || 0) > 0 || st.inCityHub) return 0;
        if (typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.sampleHeight === 'function') {
            return window.TerrainSystem.sampleHeight(st, fx, fy);
        }
        const map = st.currentMap;
        if (!Array.isArray(map)) return 0;
        const mw = (game && game.MAP_W) || 50;
        const mh = (game && game.MAP_H) || 50;
        const tx = Math.max(0, Math.min(mw - 1, Math.floor(fx)));
        const ty = Math.max(0, Math.min(mh - 1, Math.floor(fy)));
        const ch = map[ty] ? map[ty][tx] : '.';
        return this._getTileElevationY(ch, false);
    }

    isMounted() {
        return Boolean(this.mounted && this.container && this.container.parentElement);
    }

    isWorldMapMounted() {
        return Boolean(this.holo.mounted && this.holo.container && this.holo.container.parentElement);
    }

    isVatsMounted() {
        return Boolean(this.vats.mounted && this.vats.container && this.vats.container.parentElement);
    }

    isSceneMounted() {
        return Boolean(this.sceneStage.mounted && this.sceneStage.container && this.sceneStage.container.parentElement);
    }

    isVaultMounted() {
        return Boolean(this.vaultStage.mounted && this.vaultStage.container && this.vaultStage.container.parentElement);
    }

    _ensureSharedAssets() {
        if (this._sharedGeo.box1) return;
        const assets = createSharedAssets();
        this._sharedGeo = assets.geo;
        this._sharedMat = assets.mat;
    }

    setQuality(tier) {
        const q = resolveQualitySetting(tier || this.qualityTier);
        this.qualityTier = q.tier;
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const applyR = (r, sun) => {
            if (!r) return;
            if (typeof r.setPixelRatio === 'function') r.setPixelRatio(Math.min(dpr, q.pixelRatioCap));
            if (r.shadowMap) {
                r.shadowMap.enabled = q.shadowsEnabled;
                r.shadowMap.needsUpdate = true;
            }
            if (sun) {
                sun.castShadow = q.shadowsEnabled;
                if (sun.shadow && sun.shadow.mapSize && typeof sun.shadow.mapSize.set === 'function') {
                    sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
                    if (sun.shadow.map && typeof sun.shadow.map.dispose === 'function') {
                        sun.shadow.map.dispose();
                        sun.shadow.map = null;
                    }
                }
            }
        };
        applyR(this.renderer, this.sunLight);
        applyR(this.holo?.renderer, null);
        applyR(this.vats?.renderer, this.vats?.sunLight);
        applyR(this.sceneStage?.renderer, this.sceneStage?.sunLight);
        applyR(this.previewStage?.renderer, null);
        const bloomOn = q.tier !== 'low';
        if (this.bloomComposer) this.bloomComposer.setEnabled(bloomOn);
        if (this.holo?.bloomComposer) this.holo.bloomComposer.setEnabled(bloomOn);
        if (this.vats?.bloomComposer) this.vats.bloomComposer.setEnabled(bloomOn);
        if (this.sceneStage?.bloomComposer) this.sceneStage.bloomComposer.setEnabled(bloomOn);
        if (this.entityCache && this.entityCache.weatherPts) {
            this.entityCache.weatherKind = '';
        }
        return this.qualityTier;
    }

    mount() {
        if (typeof document === 'undefined') return false;
        const mapView = document.getElementById('map-view');
        if (!mapView) return false;
        if (this.mounted && this.container && this.container.parentElement === mapView) {
            this.container.classList.remove('hidden');
            this.resize();
            return true;
        }

        this._ensureSharedAssets();
        this.unmount(true);

        const q = resolveQualitySetting(this.qualityTier);
        this.qualityTier = q.tier;

        const stage = document.createElement('div');
        stage.id = 'world3d-stage';
        stage.className = 'absolute inset-0 z-[5] overflow-hidden select-none';

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: q.tier !== 'low', powerPreference: 'high-performance', alpha: false, preserveDrawingBuffer: true });
        } catch (err) {
            throw new Error('WebGLRenderer init failed: ' + (err && err.message));
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatioCap));
        renderer.shadowMap.enabled = q.shadowsEnabled;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping !== undefined) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.12;
        }
        renderer.domElement.id = 'world3d-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        stage.appendChild(renderer.domElement);

        const radarWrap = document.createElement('button');
        radarWrap.id = 'world3d-radar-btn';
        radarWrap.type = 'button';
        radarWrap.className = 'no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400';
        radarWrap.title = 'Weltkarte öffnen';
        const radarCvs = document.createElement('canvas');
        radarCvs.id = 'world3d-radar-canvas';
        radarCvs.width = 152;
        radarCvs.height = 152;
        radarCvs.className = 'block w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]';
        radarWrap.appendChild(radarCvs);
        radarWrap.onclick = () => {
            if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') UI.switchView('worldmap');
        };
        stage.appendChild(radarWrap);

        const hint = document.createElement('div');
        hint.className = 'hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap';
        hint.textContent = 'Ziehen: Kamera drehen · Scrollen: Zoom · Klick: Laufen';
        stage.appendChild(hint);

        mapView.insertBefore(stage, mapView.firstChild);
        const gameCanvas = mapView.querySelector('#game-canvas');
        if (gameCanvas) gameCanvas.classList.add('hidden');

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x16241d);
        scene.fog = new THREE.FogExp2(0x16241d, 0.015);
        const skyDome = createSkyDomeMesh(88);
        scene.add(skyDome);
        this.skyDome = skyDome;

        const camera = new THREE.PerspectiveCamera(44, 1, 0.3, 180);

        const ambientLight = new THREE.HemisphereLight(0xdfffe4, 0x26221b, 1.05);
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
        sunLight.position.set(-18, 28, -14);
        sunLight.castShadow = q.shadowsEnabled;
        sunLight.shadow.mapSize.width = q.shadowSize;
        sunLight.shadow.mapSize.height = q.shadowSize;
        sunLight.shadow.camera.near = 2;
        sunLight.shadow.camera.far = 90;
        const sc = 28;
        sunLight.shadow.camera.left = -sc;
        sunLight.shadow.camera.right = sc;
        sunLight.shadow.camera.top = sc;
        sunLight.shadow.camera.bottom = -sc;
        sunLight.shadow.bias = -0.0005;
        scene.add(sunLight);
        if (sunLight.target) scene.add(sunLight.target);

        // Dezentes Gegenlicht (Rim-Light) für plastische Silhouetten bei Nacht, Dämmerung & im Dungeon
        const rimLight = new THREE.DirectionalLight(0x86efac, 0.34);
        rimLight.position.set(20, 14, 22);
        scene.add(rimLight);

        // Entfernte Ödland-Horizont-Silhouetten außerhalb der 50x50-Sektorplatte für räumliche Tiefe
        const horizonGroup = new THREE.Group();
        const horMat = new THREE.MeshStandardMaterial({ color: 0x262a24, roughness: 0.98, flatShading: true });
        for (let hi = 0; hi < 16; hi++) {
            const ang = (hi / 16) * Math.PI * 2 + 0.12;
            const dist = 34 + (hi % 3) * 3.5;
            const hPeak = 2.6 + (hi % 4) * 1.1;
            const wPeak = 5.2 + (hi % 3) * 1.8;
            const ridge = new THREE.Mesh(new THREE.ConeGeometry(wPeak, hPeak, 5), horMat);
            ridge.position.set(Math.cos(ang) * dist, -0.8 + hPeak * 0.38, Math.sin(ang) * dist);
            ridge.rotation.y = ang * 0.7;
            horizonGroup.add(ridge);
        }
        scene.add(horizonGroup);

        // Schwebende 3D-Low-Poly-Himmelswolken am Sektorhimmel
        const cloudGroup = new THREE.Group();
        const cloudMat = new THREE.MeshStandardMaterial({
            color: 0xf1f5f9,
            roughness: 0.96,
            flatShading: true,
            transparent: true,
            opacity: 0.78
        });
        cloudGroup.userData.cloudMat = cloudMat;
        for (let ci = 0; ci < 7; ci++) {
            const cCluster = new THREE.Group();
            const ang = (ci / 7) * Math.PI * 2 + 0.35;
            const dist = 24 + (ci % 3) * 4.5;
            const cy = 12.5 + (ci % 3) * 1.6;
            for (let pi = 0; pi < 3; pi++) {
                const puff = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(1.55 - pi * 0.28, 0),
                    cloudMat
                );
                puff.scale.set(1.5, 0.52, 1.05);
                puff.position.set((pi - 1) * 1.35, (pi === 1 ? 0.25 : 0), (pi % 2) * 0.45);
                cCluster.add(puff);
            }
            cCluster.position.set(Math.cos(ang) * dist, cy, Math.sin(ang) * dist);
            cCluster.rotation.y = -ang + Math.PI / 2;
            cloudGroup.add(cCluster);
        }
        scene.add(cloudGroup);

        // Taktisches Spieler-Nahlicht für plastische Rüstungs-/Fels-Beleuchtung in Dungeons & Nacht
        const playerFillLight = new THREE.PointLight(0x86efac, 0, 5.8, 1.8);
        scene.add(playerFillLight);

        const flashlight = new THREE.SpotLight(0xfff9c4, 0, 18, Math.PI / 3.4, 0.42, 1.0);
        const flashTarget = new THREE.Object3D();
        scene.add(flashTarget);
        flashlight.target = flashTarget;
        scene.add(flashlight);

        // Sichtbarer 3D-Taschenlampenkegel am Boden, damit der Lichtkegel im Nacht-/Dungeon-Modus klar erkennbar ist.
        // Nach rotateX(-PI/2) zeigt lokales +Y der XY-Ebene in Richtung -Z (Blickrichtung des Spielers bei rot = 0).
        const flashConeGeo = new THREE.CircleGeometry(9.5, 22, Math.PI / 2 - Math.PI / 4.2, Math.PI / 2.1);
        flashConeGeo.rotateX(-Math.PI / 2);
        const flashConeMesh = new THREE.Mesh(
            flashConeGeo,
            new THREE.MeshBasicMaterial({
                color: 0xfef08a,
                transparent: true,
                opacity: 0.14,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        flashConeMesh.renderOrder = 2;
        flashConeMesh.visible = false;
        scene.add(flashConeMesh);
        this.flashConeMesh = flashConeMesh;

        // Echter volumetrischer 3D-Taschenlampen-Lichtstrahl in der Luft
        const flashVolGeo = new THREE.ConeGeometry(2.15, 8.2, 16, 1, true);
        flashVolGeo.translate(0, -4.1, 0);
        flashVolGeo.rotateX(Math.PI / 2);
        const flashVolCone = new THREE.Mesh(
            flashVolGeo,
            new THREE.MeshBasicMaterial({
                color: 0xfef08a,
                transparent: true,
                opacity: 0.085,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        flashVolCone.renderOrder = 3;
        flashVolCone.visible = false;
        scene.add(flashVolCone);
        this.flashVolCone = flashVolCone;

        // Atmosphärische God-Ray-Lichtschächte (Wald-/Dschungel-Sonnenstrahlen bzw. Dungeon-Reaktor-Schächte)
        const lightShaftGroup = new THREE.Group();
        const shaftMat = new THREE.MeshBasicMaterial({
            color: 0xfef08a,
            transparent: true,
            opacity: 0.055,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
        });
        lightShaftGroup.userData.shaftMat = shaftMat;
        const shaftOffsets = [[-5.2, -3.5], [4.8, -4.2], [-2.4, 4.6], [5.8, 3.4], [0.5, -6.5]];
        for (const [sx, sz] of shaftOffsets) {
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 1.05, 11.5, 10, 1, true), shaftMat);
            shaft.position.set(sx, 5.2, sz);
            shaft.rotation.set(0.18, 0, -0.26);
            lightShaftGroup.add(shaft);
        }
        lightShaftGroup.visible = false;
        scene.add(lightShaftGroup);
        this.lightShaftGroup = lightShaftGroup;

        const campLight = new THREE.PointLight(0xfb923c, 0, 10, 1.5);
        scene.add(campLight);

        const staticGroup = new THREE.Group();
        const dynamicGroup = new THREE.Group();
        const fxGroup = new THREE.Group();
        scene.add(staticGroup);
        scene.add(dynamicGroup);
        scene.add(fxGroup);

        const hoverRing = new THREE.Mesh(this._sharedGeo.ring, this._sharedMat.hover);
        hoverRing.rotation.x = -Math.PI / 2;
        hoverRing.position.y = 0.06;
        hoverRing.visible = false;
        scene.add(hoverRing);

        const targetPulseRing = new THREE.Mesh(
            new THREE.RingGeometry(0.22, 0.44, 24),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        );
        targetPulseRing.rotation.x = -Math.PI / 2;
        targetPulseRing.visible = false;
        scene.add(targetPulseRing);

        const pathGroup = new THREE.Group();
        scene.add(pathGroup);

        // 3D-Navigationsrichtungspfeil um die Spielerfigur + Watt-Wellenring
        const navArrowGroup = new THREE.Group();
        const navMat = new THREE.MeshStandardMaterial({
            color: 0x39ff14,
            emissive: 0x39ff14,
            emissiveIntensity: 1.5,
            roughness: 0.25
        });
        const navCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 6), navMat);
        navCone.rotation.x = -Math.PI / 2;
        navCone.position.z = -0.18;
        navArrowGroup.add(navCone);
        const navStem = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.26), navMat);
        navStem.position.z = 0.05;
        navArrowGroup.add(navStem);
        navArrowGroup.visible = false;
        scene.add(navArrowGroup);

        const wadeRing = new THREE.Mesh(
            new THREE.RingGeometry(0.28, 0.42, 20),
            new THREE.MeshBasicMaterial({ color: 0xbae6fd, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
        );
        wadeRing.rotation.x = -Math.PI / 2;
        wadeRing.visible = false;
        scene.add(wadeRing);

        // Nachthimmel-Sterne für atmosphärische 3D-Nachtstimmung
        const starCount = 110;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            const ang = pseudoRand(i, 11) * Math.PI * 2;
            const dist = 28 + pseudoRand(i, 13) * 18;
            starPos[i * 3] = Math.cos(ang) * dist;
            starPos[i * 3 + 1] = 10 + pseudoRand(i, 17) * 16;
            starPos[i * 3 + 2] = Math.sin(ang) * dist;
        }
        const starGeo = new THREE.BufferGeometry();
        if (typeof starGeo.setAttribute === 'function') {
            starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        }
        const starMat = new THREE.PointsMaterial({ color: 0xdcfce7, size: 0.24, transparent: true, opacity: 0.0 });
        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // 3D-Himmelskörper (Sonne tagsüber, Atom-Vollmond bei Nacht) + additive Korona
        const celestialGroup = new THREE.Group();
        const celestialCore = new THREE.Mesh(
            new THREE.SphereGeometry(1.55, 16, 12),
            new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        const celestialHalo = new THREE.Mesh(
            new THREE.RingGeometry(1.9, 2.55, 24),
            new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0.32 })
        );
        celestialHalo.rotation.x = Math.PI / 5;
        const celestialOuterGlow = new THREE.Mesh(
            new THREE.RingGeometry(2.6, 4.1, 24),
            new THREE.MeshBasicMaterial({
                color: 0xf59e0b,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.18,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        celestialOuterGlow.rotation.x = Math.PI / 5;
        celestialGroup.add(celestialCore, celestialHalo, celestialOuterGlow);
        celestialGroup.position.set(16, 22, -26);
        scene.add(celestialGroup);

        // Bodennebel- / Dunst-Partikel (Sumpf, Dschungel, Sturm, Dungeon)
        const mistCount = 64;
        const mistPos = new Float32Array(mistCount * 3);
        for (let i = 0; i < mistCount; i++) {
            mistPos[i * 3] = (pseudoRand(i, 21) - 0.5) * 38;
            mistPos[i * 3 + 1] = 0.25 + pseudoRand(i, 23) * 0.95;
            mistPos[i * 3 + 2] = (pseudoRand(i, 29) - 0.5) * 38;
        }
        const mistGeo = new THREE.BufferGeometry();
        if (typeof mistGeo.setAttribute === 'function') {
            mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
        }
        const mistMat = new THREE.PointsMaterial({
            color: 0xa7f3d0,
            size: 0.85,
            transparent: true,
            opacity: 0.14,
            depthWrite: false
        });
        const mistPts = new THREE.Points(mistGeo, mistMat);
        scene.add(mistPts);

        // Pool aus 3 dynamischen Punktlichtern für nahe Straßenlaternen, Fackeln & Lagerfeuer
        const localLightPool = [];
        for (let i = 0; i < 3; i++) {
            const pl = new THREE.PointLight(0xfbbf24, 0, 7.2, 1.8);
            scene.add(pl);
            localLightPool.push(pl);
        }

        const envTex = getWastelandEnvMap(renderer, { isDungeon: false, darkness: 0 });
        if (envTex && 'environment' in scene) {
            scene.environment = envTex;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.85;
        }
        const bloomComposer = createBloomComposer(renderer, scene, camera, {
            width: stage.clientWidth || 800,
            height: stage.clientHeight || 600,
            threshold: 0.78,
            strength: q.tier === 'high' ? 0.56 : 0.44,
            vignette: 0.22,
            enabled: q.tier !== 'low'
        });

        this.container = stage;
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.ambientLight = ambientLight;
        this.sunLight = sunLight;
        this.rimLight = rimLight;
        this.horizonGroup = horizonGroup;
        this.cloudGroup = cloudGroup;
        this.playerFillLight = playerFillLight;
        this.mistPts = mistPts;
        this.mistKind = '';
        this.localLightPool = localLightPool;
        this.bloomComposer = bloomComposer;
        this.flashlight = flashlight;
        this.flashTarget = flashTarget;
        this.campLight = campLight;
        this.staticGroup = staticGroup;
        this.dynamicGroup = dynamicGroup;
        this.fxGroup = fxGroup;
        this.hoverRing = hoverRing;
        this.targetPulseRing = targetPulseRing;
        this.targetPulseState = null;
        this.pathGroup = pathGroup;
        this._hoverPathTile = null;
        this._lastPathSig = '';
        this.navArrowGroup = navArrowGroup;
        this.wadeRing = wadeRing;
        this.starField = starField;
        this.celestialGroup = celestialGroup;
        this.celestialCore = celestialCore;
        this.celestialHalo = celestialHalo;
        this.celestialOuterGlow = celestialOuterGlow;
        this.radarCanvas = radarCvs;
        this.radarCtx = radarCvs.getContext('2d');
        this.lastStaticSig = '';
        this.lastDynamicSig = '';
        this.lastPlayerPos = { x: null, y: null };
        this._lastNavYaw = null;
        this.mounted = true;

        this._bindCanvasInput(renderer.domElement);
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('resize', this._boundResize);
        }
        this.resize();
        return true;
    }

    unmount(destroyAll = false) {
        if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('resize', this._boundResize);
        }
        this.mounted = false;
        this.pointer.active.clear();
        this.pointer.down = false;
        this.pointer.dragging = false;
        if (this.bloomComposer) {
            try { this.bloomComposer.dispose(); } catch (_) {}
            this.bloomComposer = null;
        }
        if (this.renderer) {
            try { this.renderer.dispose(); } catch (_) {}
            this.renderer = null;
        }
        if (this.container && this.container.id === 'world3d-stage' && this.container.parentElement) {
            this.container.parentElement.removeChild(this.container);
        }
        const gameCanvas = typeof document !== 'undefined' ? document.getElementById('game-canvas') : null;
        if (gameCanvas) gameCanvas.classList.remove('hidden');
        this.container = null;
        this.scene = null;
        this.camera = null;
        this.staticGroup = null;
        this.floorMesh = null;
        this.hillMesh = null;
        this.rockLowMesh = null;
        this.rockHighMesh = null;
        this.dynamicGroup = null;
        this.fxGroup = null;
        this.hoverRing = null;
        this.targetPulseRing = null;
        this.targetPulseState = null;
        this.pathGroup = null;
        this._hoverPathTile = null;
        this._lastPathSig = '';
        this.playerGroup = null;
        this.waterMesh = null;
        this.navArrowGroup = null;
        this.wadeRing = null;
        this.starField = null;
        this.celestialGroup = null;
        this.celestialCore = null;
        this.celestialHalo = null;
        this.celestialOuterGlow = null;
        this.campLight = null;
        this.rimLight = null;
        this.horizonGroup = null;
        this.cloudGroup = null;
        this.playerFillLight = null;
        this.mistPts = null;
        this.mistKind = '';
        this.skyDome = null;
        this.flashConeMesh = null;
        this.flashVolCone = null;
        this.lightShaftGroup = null;
        this.localLightPool = [];
        this.entityCache.waterGlints = null;
        this.entityCache.streetLamps = [];
        this.entityCache.weatherPts = null;
        this.entityCache.weatherKind = '';
        this.entityCache.ambientBugs = [];
        this.entityCache.stepDust = [];
        this.entityCache.ambientSparks = [];
        this.entityCache.rainSplashes = [];
        this.radarCanvas = null;
        this.radarCtx = null;
        this.lastStaticSig = '';
        this.lastDynamicSig = '';
        if (!destroyAll && typeof document !== 'undefined') {
            const tipEl = document.getElementById('map-tile-tooltip');
            if (tipEl) tipEl.classList.add('hidden');
        }
    }

    resize() {
        if (!this.renderer || !this.camera || !this.container) return;
        const w = this.container.clientWidth || 800;
        const h = this.container.clientHeight || 600;
        if (w <= 0 || h <= 0) return;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);
        if (this.bloomComposer) this.bloomComposer.setSize(w, h);
    }

    zoom(delta) {
        const next = Math.max(8, Math.min(34, this.orbit.distance - (Number(delta) || 0) * 14));
        this.orbit.distance = next;
        return next;
    }

    resetZoom() {
        this.orbit.distance = 18;
        this.orbit.yaw = 0.55;
        this.orbit.pitch = 0.78;
        return 18;
    }

    // Bug-Fix 1: Echtes Mesh-Raycasting auf Hügelplateaus (h) & Boden (statt flacher y=0-Ebene)
    _screenToMapTile(clientX, clientY) {
        if (!this.renderer || !this.camera || typeof Game === 'undefined' || !Game.state || !Game.state.currentMap) return null;
        const rect = this.renderer.domElement.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const ndc = new THREE.Vector2(
            ((clientX - rect.left) / rect.width) * 2 - 1,
            -((clientY - rect.top) / rect.height) * 2 + 1
        );
        this.raycaster.setFromCamera(ndc, this.camera);
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const terrainTargets = [];
        if (this.rockHighMesh) terrainTargets.push(this.rockHighMesh);
        if (this.rockLowMesh) terrainTargets.push(this.rockLowMesh);
        if (this.hillMesh) terrainTargets.push(this.hillMesh);
        if (this.waterMesh) terrainTargets.push(this.waterMesh);
        if (this.floorMesh) terrainTargets.push(this.floorMesh);
        if (terrainTargets.length > 0 && typeof this.raycaster.intersectObjects === 'function') {
            const hits = this.raycaster.intersectObjects(terrainTargets, false);
            if (hits && hits.length > 0) {
                const pt = hits[0].point;
                const tx = Math.floor(pt.x + mw / 2);
                const ty = Math.floor(pt.z + mh / 2);
                if (tx >= 0 && tx < mw && ty >= 0 && ty < mh) return { x: tx, y: ty };
            }
        }
        const hit = new THREE.Vector3();
        if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) return null;
        const tx = Math.floor(hit.x + mw / 2);
        const ty = Math.floor(hit.z + mh / 2);
        if (tx >= 0 && tx < mw && ty >= 0 && ty < mh) return { x: tx, y: ty };

        const inDungeon = (Game.state?.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state));
        if (!inDungeon && !inCityHub && tx >= -14 && tx < mw + 14 && ty >= -14 && ty < mh + 14) {
            const cx = Math.max(0, Math.min(mw - 1, tx));
            const cy = Math.max(0, Math.min(mh - 1, ty));
            const overX = tx < 0 ? tx : (tx >= mw ? tx - (mw - 1) : 0);
            const overY = ty < 0 ? ty : (ty >= mh ? ty - (mh - 1) : 0);
            const exitDx = Math.abs(overX) >= Math.abs(overY) ? (overX < 0 ? -1 : 1) : 0;
            const exitDy = exitDx !== 0 ? 0 : (overY < 0 ? -1 : 1);
            return { x: cx, y: cy, exitDx, exitDy, isBorderExit: true };
        }
        return null;
    }

    // Bug-Fix 4: Saubere Multi-Touch-Pinch- & Drag-Verwaltung
    _bindCanvasInput(dom) {
        dom.addEventListener('wheel', (e) => {
            if (!this.isMounted()) return;
            e.preventDefault();
            const step = e.deltaY < 0 ? 0.14 : -0.14;
            this.zoom(step);
        }, { passive: false });

        dom.addEventListener('pointerdown', (e) => {
            if (!this.isMounted() || e.button === 2) return;
            this.pointer.active.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (this.pointer.active.size >= 2) {
                const pts = [...this.pointer.active.values()];
                this.pointer.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                this.pointer.dragging = true;
                return;
            }
            this.pointer.down = true;
            this.pointer.dragging = false;
            this.pointer.startX = e.clientX;
            this.pointer.startY = e.clientY;
            this.pointer.lastX = e.clientX;
            this.pointer.lastY = e.clientY;
        });

        dom.addEventListener('pointermove', (e) => {
            if (!this.isMounted()) return;
            if (this.pointer.active.has(e.pointerId)) {
                this.pointer.active.set(e.pointerId, { x: e.clientX, y: e.clientY });
            }
            if (this.pointer.active.size >= 2) {
                const pts = [...this.pointer.active.values()];
                const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                if (this.pointer.pinchDist > 0) {
                    const delta = (dist - this.pointer.pinchDist) * 0.008;
                    this.zoom(delta);
                }
                this.pointer.pinchDist = dist;
                this.pointer.dragging = true;
                return;
            }
            if (this.pointer.down) {
                const dx = e.clientX - this.pointer.lastX;
                const dy = e.clientY - this.pointer.lastY;
                const total = Math.hypot(e.clientX - this.pointer.startX, e.clientY - this.pointer.startY);
                if (total > 5) this.pointer.dragging = true;
                if (this.pointer.dragging) {
                    this.orbit.yaw -= dx * 0.008;
                    this.orbit.pitch = Math.max(0.38, Math.min(1.26, this.orbit.pitch + dy * 0.006));
                }
                this.pointer.lastX = e.clientX;
                this.pointer.lastY = e.clientY;
                return;
            }
            const tile = this._screenToMapTile(e.clientX, e.clientY);
            const tipEl = document.getElementById('map-tile-tooltip');
            if (!tile) {
                this._hoverPathTile = null;
                if (this.hoverRing) this.hoverRing.visible = false;
                if (tipEl) tipEl.classList.add('hidden');
                return;
            }
            this._hoverPathTile = { x: tile.x, y: tile.y };
            const mw = Game.MAP_W || 50;
            const mh = Game.MAP_H || 50;
            const row = Game.state?.currentMap?.[tile.y];
            const ch = row && row[tile.x];
            const isDungeon = (Game.state?.dungeonLevel || 0) > 0;
            if (this.hoverRing) {
                const hoverY = this._sampleTerrainHeight(tile.x + 0.5, tile.y + 0.5, Game) + 0.08;
                this.hoverRing.position.set(tile.x - mw / 2 + 0.5, hoverY, tile.y - mh / 2 + 0.5);
                if (this.hoverRing.material && this.hoverRing.material.color) {
                    const ringCol = tile.isBorderExit ? 0x22d3ee
                        : (ch === 'M' ? 0xef4444
                        : (ch === 'D' ? 0xf97316
                        : (['C', 'N', 'W', 'U', 'V', 'O', 'R', 'T', 'B', 'K', 'A', 'L', 'I', 'J', 'Z', 'G', 'H', 'X', '!', 'v', 'E'].includes(ch) ? 0xfacc15
                        : (ch === '~' ? 0x38bdf8 : ((ch === '#' || ch === 'Y') ? 0x94a3b8 : 0x39ff14)))));
                    this.hoverRing.material.color.setHex(ringCol);
                }
                this.hoverRing.visible = true;
            }
            if (tile.isBorderExit && tipEl) {
                const dirLabel = tile.exitDx > 0 ? 'Ost' : (tile.exitDx < 0 ? 'West' : (tile.exitDy > 0 ? 'Süd' : 'Nord'));
                tipEl.textContent = `🚪 Sektor verlassen (${dirLabel})`;
                tipEl.classList.remove('hidden');
            } else if (typeof UI !== 'undefined' && typeof UI._describeMapTile === 'function') {
                const info = UI._describeMapTile(tile.x, tile.y);
                if (info && info.label && tipEl) {
                    tipEl.textContent = info.label;
                    tipEl.classList.remove('hidden');
                } else if (tipEl) {
                    tipEl.classList.add('hidden');
                }
            }
        });

        const endPointer = (e) => {
            this.pointer.active.delete(e.pointerId);
            if (this.pointer.active.size > 0) {
                this.pointer.pinchDist = 0;
                return;
            }
            if (!this.pointer.down) return;
            const wasDrag = this.pointer.dragging;
            this.pointer.down = false;
            this.pointer.dragging = false;
            this.pointer.pinchDist = 0;
            if (!wasDrag && e.type === 'pointerup' && typeof UI !== 'undefined' && typeof UI._startSectorAutoWalk === 'function') {
                const tile = this._screenToMapTile(e.clientX, e.clientY);
                if (tile) {
                    this.targetPulseState = { x: tile.x, y: tile.y, until: Date.now() + 2000 };
                    UI._startSectorAutoWalk(tile.x, tile.y, tile.isBorderExit ? { exitDx: tile.exitDx, exitDy: tile.exitDy } : undefined);
                }
            }
        };
        dom.addEventListener('pointerup', endPointer);
        dom.addEventListener('pointercancel', endPointer);
        dom.addEventListener('pointerleave', () => {
            this.pointer.active.clear();
            this.pointer.down = false;
            this.pointer.dragging = false;
            this.pointer.pinchDist = 0;
            this._hoverPathTile = null;
            if (this.hoverRing) this.hoverRing.visible = false;
            const tipEl = document.getElementById('map-tile-tooltip');
            if (tipEl) tipEl.classList.add('hidden');
        });
    }

    _clearGroup(group) {
        if (!group) return;
        while (group.children.length > 0) {
            const child = group.children.pop();
            group.remove(child);
        }
    }

    // Bug-Fix 2: Echter Map-Hash + Erkundungs-Tail in Signatur gegen veraltetes Terrain
    _computeStaticSignature(game) {
        const st = game.state;
        const sec = st.sector ? `${st.sector.x},${st.sector.y}` : '0,0';
        const inCityHub = st.inCityHub ? String(st.inCityHub) : '';
        const expKey = inCityHub ? `city:${inCityHub}` : ((st.dungeonLevel > 0) ? `d:${st.dungeonLevel}` : `s:${sec}`);
        const expStr = (st.explored && st.explored[expKey]) ? String(st.explored[expKey]) : '';
        const expSig = `${expStr.length}:${expStr.slice(-16)}`;
        const evs = (!inCityHub && typeof window !== 'undefined' && window.TerrainSystem && !(st.dungeonLevel > 0))
            ? window.TerrainSystem.getSectorEvents(st).map(e => `${e.type}:${e.x},${e.y}:${e.triggered ? 1 : 0}`).join('|')
            : '';
        const doorSig = (!inCityHub && !(st.dungeonLevel > 0) && st.unlockedDoors)
            ? ['market', 'military', 'tower', 'raider'].map(dt => st.unlockedDoors[`${sec}_${dt}`] ? '1' : '0').join('')
            : '';
        const mapHash = hashMapStrings(st.currentMap);
        return `${inCityHub}|${sec}|${st.dungeonLevel || 0}|${st.dungeonType || ''}|${st.currentBiome || ''}|${expSig}|${mapHash}|${evs}|${doorSig}`;
    }

    _buildStaticTerrain(game) {
        this._clearGroup(this.staticGroup);
        this.entityCache.towerLights = [];
        this.entityCache.animatedWaterBase = [];
        this.entityCache.waterGlints = null;
        this.entityCache.streetLamps = [];
        this.entityCache.ambientBugs = [];
        this.entityCache.cityRings = [];
        this.entityCache.cityRadars = [];
        this.entityCache.dungeonPulses = [];
        this.entityCache.dungeonFlames = [];
        this.floorMesh = null;
        this.hillMesh = null;
        this.rockLowMesh = null;
        this.rockHighMesh = null;
        this.waterMesh = null;

        const st = game.state;
        const map = st.currentMap;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const biome = st.currentBiome || 'wasteland';
        const pal = getBiomePalette(biome);
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const dungeonTheme = isDungeon ? getDungeonTheme(st.dungeonType, st.dungeonLevel) : null;
        const inCityHub = Boolean(st.inCityHub);

        // Schwebender Diorama-Sockel (Dungeon = thematischer Bunker-/Fels-/Markt-Kern)
        const plinthTop = new THREE.Mesh(
            new THREE.BoxGeometry(mw + 1.2, 0.9, mh + 1.2),
            new THREE.MeshStandardMaterial({ color: dungeonTheme ? dungeonTheme.plinthTop : pal.plinth, roughness: 0.92, flatShading: true })
        );
        plinthTop.position.set(0, -0.95, 0);
        plinthTop.receiveShadow = true;
        this.staticGroup.add(plinthTop);

        const plinthCore = new THREE.Mesh(
            new THREE.CylinderGeometry(mw * 0.62, mw * 0.34, 4.2, 8),
            new THREE.MeshStandardMaterial({ color: dungeonTheme ? dungeonTheme.plinthCore : 0x241d17, roughness: 0.98, flatShading: true })
        );
        plinthCore.rotation.y = Math.PI / 8;
        plinthCore.position.set(0, -3.5, 0);
        this.staticGroup.add(plinthCore);

        // Keine schwebenden Deko-Inseln am Himmel — geerdete Diorama-Ecksäulen direkt auf der Sockelkante
        if (!isDungeon) {
            const borderCairnMat = new THREE.MeshStandardMaterial({ color: pal.plinth, roughness: 0.94, flatShading: true });
            const beaconCairnMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.7, flatShading: true });
            const corners = [
                [-mw * 0.5 - 0.15, -mh * 0.5 - 0.15],
                [mw * 0.5 + 0.15, -mh * 0.5 - 0.15],
                [-mw * 0.5 - 0.15, mh * 0.5 + 0.15],
                [mw * 0.5 + 0.15, mh * 0.5 + 0.15]
            ];
            for (const [cx, cz] of corners) {
                const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.72, 6), borderCairnMat);
                post.position.set(cx, -0.18, cz);
                const cap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.14), beaconCairnMat);
                cap.position.set(cx, 0.22, cz);
                this.staticGroup.add(post, cap);
            }
        }

        const expKey = inCityHub ? `city:${st.inCityHub}` : (isDungeon ? `d:${st.dungeonLevel}` : (st.sector ? `s:${st.sector.x},${st.sector.y}` : ''));
        const expGrid = (typeof window !== 'undefined' && window.ExploredCodec && st.explored && st.explored[expKey])
            ? window.ExploredCodec.decodeGrid(st.explored[expKey], mw * mh)
            : null;

        const hasWaterNeighbor = (tx, ty) => {
            for (let dy = -1; dy <= 1; dy++) {
                const nr = map[ty + dy];
                if (!nr) continue;
                for (let dx = -1; dx <= 1; dx++) {
                    if (dx === 0 && dy === 0) continue;
                    const nc = nr[tx + dx];
                    if (nc === '~' || nc === 'b' || nc === 'p') return true;
                }
            }
            return false;
        };

        const terrainCells = [];
        const fogPos = [];
        const roadPos = [];
        const waterPos = [];
        const bridgePos = [];
        const wallPos = [];
        const rockLowPos = [];
        const rockHighPos = [];
        const treePos = [];
        const deadTreePos = [];
        const reedPos = [];
        const wreckPos = [];
        const pebblePos = [];
        const bushPos = [];
        const poiList = [];
        const bugSpots = [];

        const isDryWasteland = !isDungeon && !inCityHub && (biome === 'wasteland' || biome === 'city' || biome === 'mountain' || biome === 'desert');
        const tsRef = (!isDungeon && !inCityHub && typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getTileHeightSummary === 'function')
            ? window.TerrainSystem
            : null;
        if (tsRef && typeof tsRef.buildHeightGrid === 'function') tsRef.buildHeightGrid(st);

        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                const wx = x - mw / 2 + 0.5;
                const wz = y - mh / 2 + 0.5;
                const known = isTileKnown(st, x, y, mw, mh, expGrid);
                if (!known) {
                    const edge = isTileKnown(st, x - 1, y, mw, mh, expGrid)
                        || isTileKnown(st, x + 1, y, mw, mh, expGrid)
                        || isTileKnown(st, x, y - 1, mw, mh, expGrid)
                        || isTileKnown(st, x, y + 1, mw, mh, expGrid);
                    fogPos.push({ x: wx, z: wz, edge });
                    continue;
                }
                const ch = row[x];
                const hInfo = tsRef
                    ? tsRef.getTileHeightSummary(st, x, y)
                    : { h00: 0, h10: 0, h01: 0, h11: 0, center: 0, min: 0, max: 0, slope: 0 };
                const tileY = hInfo.center;
                const nearWater = !isDungeon && hasWaterNeighbor(x, y);
                terrainCells.push({ x, y, wx, wz, ch, hInfo, nearWater });

                if (ch === '~' || ch === 'b' || ch === 'p') {
                    waterPos.push({ x: wx, z: wz, isDeep: ch === '~', y: Math.max(-0.08, tileY + 0.16) });
                    if (ch === 'b') {
                        poiList.push({ ch: 'b', x: wx, z: wz, y: Math.max(0, tileY + 0.08), tx: x, ty: y });
                    }
                    if (pseudoRand(x * 11, y * 13) > 0.90 && bugSpots.length < 22) {
                        bugSpots.push({ x: wx, y: 0.25, z: wz, flyer: true });
                    }
                    continue;
                }
                if (ch === '+') {
                    waterPos.push({ x: wx, z: wz, isDeep: true, y: Math.max(-0.10, tileY - 0.08) });
                    const ewBridge = (map[y]?.[x - 1] === '+' || map[y]?.[x + 1] === '+' || map[y]?.[x - 1] === '=' || map[y]?.[x + 1] === '=');
                    bridgePos.push({ x: wx, z: wz, y: Math.max(0.02, tileY + 0.04), tx: x, ty: y, ew: ewBridge });
                    continue;
                }
                if (ch === 'h' && !isDungeon) {
                    const rH = pseudoRand(x + 3, y + 7);
                    if (rH > 0.80) {
                        pebblePos.push({
                            x: wx + (rH - 0.88) * 2.5,
                            z: wz + (pseudoRand(y, x) - 0.5) * 0.4,
                            y: tileY + 0.05,
                            tx: x,
                            ty: y
                        });
                    }
                    continue;
                }
                if (ch === '.' || ch === '"' || ch === '_' || ch === ',' || ch === ';') {
                    const rD = pseudoRand(x * 3 + 1, y * 5 + 2);
                    if (nearWater && rD > 0.48 && rD < 0.72) {
                        reedPos.push({ x: wx + (rD - 0.6) * 1.4, z: wz + (pseudoRand(y, x) - 0.5) * 0.55, y: tileY, tx: x, ty: y });
                    }
                    if (rD > 0.88) {
                        pebblePos.push({ x: wx + (rD - 0.92) * 3, z: wz + (pseudoRand(y, x) - 0.5) * 0.5, y: tileY + 0.04, tx: x, ty: y });
                    } else if (rD < 0.09 && biome !== 'city' && !isDungeon) {
                        bushPos.push({ x: wx + (pseudoRand(x, y) - 0.5) * 0.45, z: wz + (rD - 0.04) * 4, y: tileY + 0.11, tx: x, ty: y });
                    } else if (((nearWater && rD > 0.74 && rD < 0.80) || (rD > 0.48 && rD < 0.505)) && bugSpots.length < 22) {
                        bugSpots.push({ x: wx, y: tileY + 0.10, z: wz, flyer: nearWater || biome === 'swamp' || biome === 'jungle' });
                    }
                }
                if (ch === '=') {
                    roadPos.push({ x: wx, z: wz, tx: x, ty: y, hInfo });
                    if (!isDungeon && !inCityHub && ((x * 17 + y * 29) & 63) === 7) {
                        wreckPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                    }
                } else if (ch === '#' || (isDungeon && ch === '^')) {
                    wallPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                } else if (ch === '^') {
                    rockLowPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                } else if (ch === 'Y') {
                    rockHighPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                } else if (ch === 't') {
                    if (isDryWasteland && !nearWater && pseudoRand(x * 7 + 3, y * 11 + 5) < 0.36) {
                        deadTreePos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                    } else {
                        treePos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                    }
                } else if (['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'N', 'X', 'B', '!', 'P', 'v', 'E'].includes(ch)) {
                    poiList.push({ ch, x: wx, z: wz, y: tileY, tx: x, ty: y });
                }
            }
        }

        const dummy = new THREE.Object3D();
        const colorHelper = new THREE.Color();

        const buildInstances = (items, geo, mat, setupFn, castShadow = false, receiveShadow = true) => {
            if (!items.length) return null;
            const mesh = new THREE.InstancedMesh(geo, mat, items.length);
            mesh.castShadow = castShadow;
            mesh.receiveShadow = receiveShadow;
            for (let i = 0; i < items.length; i++) {
                setupFn(items[i], dummy, colorHelper, i);
                dummy.updateMatrix();
                mesh.setMatrixAt(i, dummy.matrix);
            }
            mesh.instanceMatrix.needsUpdate = true;
            this.staticGroup.add(mesh);
            return mesh;
        };

        // 1. Geschlossenes, nahtloses Low-Poly-Vertex-Terrain mit Steigungs-, Ufer- & Höhenfärbung
        if (terrainCells.length) {
            const quadCount = terrainCells.length;
            const skirtBottom = -0.58;
            const edgeSet = new Set(terrainCells.map(c => `${c.x},${c.y}`));
            const sideSkirts = [];
            for (const c of terrainCells) {
                if (!edgeSet.has(`${c.x},${c.y - 1}`)) sideSkirts.push({ x0: c.wx - 0.5, z0: c.wz - 0.5, y0: c.hInfo.h00, x1: c.wx + 0.5, z1: c.wz - 0.5, y1: c.hInfo.h10 });
                if (!edgeSet.has(`${c.x},${c.y + 1}`)) sideSkirts.push({ x0: c.wx + 0.5, z0: c.wz + 0.5, y0: c.hInfo.h11, x1: c.wx - 0.5, z1: c.wz + 0.5, y1: c.hInfo.h01 });
                if (!edgeSet.has(`${c.x - 1},${c.y}`)) sideSkirts.push({ x0: c.wx - 0.5, z0: c.wz + 0.5, y0: c.hInfo.h01, x1: c.wx - 0.5, z1: c.wz - 0.5, y1: c.hInfo.h00 });
                if (!edgeSet.has(`${c.x + 1},${c.y}`)) sideSkirts.push({ x0: c.wx + 0.5, z0: c.wz - 0.5, y0: c.hInfo.h10, x1: c.wx + 0.5, z1: c.wz + 0.5, y1: c.hInfo.h11 });
            }

            const totalTris = (quadCount + sideSkirts.length) * 2;
            const posArr = new Float32Array(totalTris * 9);
            const colArr = new Float32Array(totalTris * 9);
            const uvArr = new Float32Array(totalTris * 6);
            let ptr = 0;
            let uvPtr = 0;

            const pushTri = (ax, ay, az, bx, by, bz, cx, cy, cz, r, g, b) => {
                posArr[ptr] = ax; posArr[ptr + 1] = ay; posArr[ptr + 2] = az;
                posArr[ptr + 3] = bx; posArr[ptr + 4] = by; posArr[ptr + 5] = bz;
                posArr[ptr + 6] = cx; posArr[ptr + 7] = cy; posArr[ptr + 8] = cz;
                colArr[ptr] = r; colArr[ptr + 1] = g; colArr[ptr + 2] = b;
                colArr[ptr + 3] = r; colArr[ptr + 4] = g; colArr[ptr + 5] = b;
                colArr[ptr + 6] = r; colArr[ptr + 7] = g; colArr[ptr + 8] = b;
                uvArr[uvPtr++] = ax * 0.65; uvArr[uvPtr++] = az * 0.65;
                uvArr[uvPtr++] = bx * 0.65; uvArr[uvPtr++] = bz * 0.65;
                uvArr[uvPtr++] = cx * 0.65; uvArr[uvPtr++] = cz * 0.65;
                ptr += 9;
            };

            const valleyTint = blendHexColors(pal.floor, 0x16221c, 0.35);
            const mossTint = blendHexColors(pal.floor, 0x3b6e2f, 0.45);
            const bedTint = blendHexColors(pal.plinth, 0x0b222a, 0.55);

            const tileColorGrid = new Map();
            const c00 = new THREE.Color();
            const c10 = new THREE.Color();
            const c01 = new THREE.Color();
            const c11 = new THREE.Color();
            const cTmp = new THREE.Color();

            const pushBlendTri = (ax, ay, az, ca, bx, by, bz, cb, cx, cy, cz, cc) => {
                posArr[ptr] = ax; posArr[ptr + 1] = ay; posArr[ptr + 2] = az;
                posArr[ptr + 3] = bx; posArr[ptr + 4] = by; posArr[ptr + 5] = bz;
                posArr[ptr + 6] = cx; posArr[ptr + 7] = cy; posArr[ptr + 8] = cz;
                colArr[ptr] = ca.r; colArr[ptr + 1] = ca.g; colArr[ptr + 2] = ca.b;
                colArr[ptr + 3] = cb.r; colArr[ptr + 4] = cb.g; colArr[ptr + 5] = cb.b;
                colArr[ptr + 6] = cc.r; colArr[ptr + 7] = cc.g; colArr[ptr + 8] = cc.b;
                uvArr[uvPtr++] = ax * 0.65; uvArr[uvPtr++] = az * 0.65;
                uvArr[uvPtr++] = bx * 0.65; uvArr[uvPtr++] = bz * 0.65;
                uvArr[uvPtr++] = cx * 0.65; uvArr[uvPtr++] = cz * 0.65;
                ptr += 9;
            };

            for (const c of terrainCells) {
                const { ch, hInfo, nearWater, x, y } = c;
                const r = pseudoRand(x, y);
                let hex;
                if (dungeonTheme) {
                    hex = r > 0.5 ? dungeonTheme.floorA : dungeonTheme.floorB;
                } else if (ch === '~' || ch === 'b' || ch === 'p') {
                    hex = bedTint;
                } else if (ch === 'Y' || ch === '^') {
                    hex = blendHexColors(pal.rock, pal.hill, 0.25);
                } else if (hInfo.slope > 0.26) {
                    // Steile Böschung zwischen zwei Höhenstufen: natürlicher Fels-/Geröllübergang
                    hex = blendHexColors(pal.hill, pal.rock, Math.min(0.85, hInfo.slope * 1.15));
                } else if (ch === 'h' || hInfo.center > 0.36) {
                    hex = blendHexColors(pal.hill, r > 0.5 ? pal.floorAlt : pal.hill, 0.28);
                } else if (nearWater) {
                    // Lebendiges Moosufer entlang von Flüssen/Seen
                    hex = blendHexColors(r > 0.5 ? pal.floor : pal.floorAlt, mossTint, 0.46);
                } else if (hInfo.center < -0.05) {
                    hex = valleyTint;
                } else {
                    hex = r > 0.5 ? pal.floor : pal.floorAlt;
                }
                c.hex = hex;
                tileColorGrid.set(`${x},${y}`, hex);
            }

            const sampleCornerColor = (outCol, cx, cy, baseHex) => {
                outCol.setHex(baseHex);
                let n = 1;
                for (const [ox, oy] of [[cx - 1, cy], [cx, cy - 1], [cx - 1, cy - 1]]) {
                    const nHex = tileColorGrid.get(`${ox},${oy}`);
                    if (nHex !== undefined) {
                        cTmp.setHex(nHex);
                        outCol.r += cTmp.r;
                        outCol.g += cTmp.g;
                        outCol.b += cTmp.b;
                        n++;
                    }
                }
                if (n > 1) {
                    outCol.r /= n;
                    outCol.g /= n;
                    outCol.b /= n;
                }
            };

            for (const c of terrainCells) {
                const { wx, wz, hInfo, x, y, hex } = c;
                if (dungeonTheme) {
                    colorHelper.setHex(hex);
                    const xL = wx - 0.5, xR = wx + 0.5;
                    const zT = wz - 0.5, zB = wz + 0.5;
                    pushTri(xL, hInfo.h00, zT, xL, hInfo.h01, zB, xR, hInfo.h11, zB, colorHelper.r, colorHelper.g, colorHelper.b);
                    pushTri(xL, hInfo.h00, zT, xR, hInfo.h11, zB, xR, hInfo.h10, zT, colorHelper.r, colorHelper.g, colorHelper.b);
                } else {
                    sampleCornerColor(c00, x, y, hex);
                    sampleCornerColor(c10, x + 1, y, hex);
                    sampleCornerColor(c01, x, y + 1, hex);
                    sampleCornerColor(c11, x + 1, y + 1, hex);
                    const xL = wx - 0.5, xR = wx + 0.5;
                    const zT = wz - 0.5, zB = wz + 0.5;
                    pushBlendTri(xL, hInfo.h00, zT, c00, xL, hInfo.h01, zB, c01, xR, hInfo.h11, zB, c11);
                    pushBlendTri(xL, hInfo.h00, zT, c00, xR, hInfo.h11, zB, c11, xR, hInfo.h10, zT, c10);
                }
            }

            colorHelper.setHex(pal.plinth || 0x2b241d);
            for (const s of sideSkirts) {
                pushTri(s.x0, s.y0, s.z0, s.x0, skirtBottom, s.z0, s.x1, skirtBottom, s.z1, colorHelper.r, colorHelper.g, colorHelper.b);
                pushTri(s.x0, s.y0, s.z0, s.x1, skirtBottom, s.z1, s.x1, s.y1, s.z1, colorHelper.r, colorHelper.g, colorHelper.b);
            }

            const terrainGeo = new THREE.BufferGeometry();
            terrainGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
            terrainGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
            terrainGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
            if (typeof terrainGeo.computeVertexNormals === 'function') terrainGeo.computeVertexNormals();
            const pbrMaps = getPbrSurfaceMaps();
            const floorMat = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                vertexColors: true,
                bumpMap: isDungeon ? pbrMaps.masonryBump : pbrMaps.soilBump,
                bumpScale: isDungeon ? 0.035 : 0.045,
                roughness: isDungeon ? 0.84 : 0.94,
                flatShading: true
            });
            applyTerrainDetailShader(floorMat);
            if (this._sharedMat?.road) applyTerrainDetailShader(this._sharedMat.road);
            const floorMesh = new THREE.Mesh(terrainGeo, floorMat);
            floorMesh.receiveShadow = true;
            floorMesh.castShadow = !isDungeon;
            this.floorMesh = floorMesh;
            this.hillMesh = floorMesh;
            this.staticGroup.add(floorMesh);
        }

        // 3. Abgestufter Erkundungs-Nebel (weiche Randkante statt harter Blöcke)
        buildInstances(fogPos, this._sharedGeo.box1, this._sharedMat.fogTile, (it, d) => {
            d.position.set(it.x, it.edge ? -0.39 : -0.32, it.z);
            d.scale.set(1, it.edge ? 0.16 : 0.36, 1);
            d.rotation.set(0, 0, 0);
        }, false, false);

        // 4. Höhenfolgende Straßen, Straßenlaternen, Ödland-Schrott, Brücken, Deko-Steine & Büsche
        if (roadPos.length) {
            const roadPosArr = new Float32Array(roadPos.length * 18);
            const roadUvArr = new Float32Array(roadPos.length * 12);
            let rPtr = 0;
            let rUvPtr = 0;
            const rLift = 0.045;
            const pushRoadTri = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
                roadPosArr[rPtr++] = ax; roadPosArr[rPtr++] = ay; roadPosArr[rPtr++] = az;
                roadPosArr[rPtr++] = bx; roadPosArr[rPtr++] = by; roadPosArr[rPtr++] = bz;
                roadPosArr[rPtr++] = cx; roadPosArr[rPtr++] = cy; roadPosArr[rPtr++] = cz;
                roadUvArr[rUvPtr++] = ax * 0.85; roadUvArr[rUvPtr++] = az * 0.85;
                roadUvArr[rUvPtr++] = bx * 0.85; roadUvArr[rUvPtr++] = bz * 0.85;
                roadUvArr[rUvPtr++] = cx * 0.85; roadUvArr[rUvPtr++] = cz * 0.85;
            };
            for (const rp of roadPos) {
                const h = rp.hInfo || { h00: 0, h10: 0, h01: 0, h11: 0 };
                const xL = rp.x - 0.45, xR = rp.x + 0.45;
                const zT = rp.z - 0.45, zB = rp.z + 0.45;
                pushRoadTri(xL, h.h00 + rLift, zT, xL, h.h01 + rLift, zB, xR, h.h11 + rLift, zB);
                pushRoadTri(xL, h.h00 + rLift, zT, xR, h.h11 + rLift, zB, xR, h.h10 + rLift, zT);
            }
            const roadGeo = new THREE.BufferGeometry();
            roadGeo.setAttribute('position', new THREE.BufferAttribute(roadPosArr, 3));
            roadGeo.setAttribute('uv', new THREE.BufferAttribute(roadUvArr, 2));
            if (typeof roadGeo.computeVertexNormals === 'function') roadGeo.computeVertexNormals();
            const roadMesh = new THREE.Mesh(roadGeo, this._sharedMat.road);
            roadMesh.receiveShadow = true;
            this.staticGroup.add(roadMesh);

            if (!isDungeon && !inCityHub) {
                const roadSet = new Set(roadPos.map(rp => `${rp.tx},${rp.ty}`));
                const stripeItems = roadPos.filter(rp => ((rp.tx + rp.ty) & 1) === 0);
                if (stripeItems.length) {
                    buildInstances(stripeItems, this._sharedGeo.roadStripe, this._sharedMat.roadStripe, (it, d) => {
                        const ew = roadSet.has(`${it.tx - 1},${it.ty}`) || roadSet.has(`${it.tx + 1},${it.ty}`);
                        const ns = roadSet.has(`${it.tx},${it.ty - 1}`) || roadSet.has(`${it.tx},${it.ty + 1}`);
                        const hC = it.hInfo ? it.hInfo.center : 0;
                        d.position.set(it.x, hC + 0.056, it.z);
                        d.scale.set(1, 1, 1);
                        d.rotation.set(0, (ew && !ns) ? Math.PI / 2 : 0, 0);
                    }, false, true);
                }
                const milestoneItems = roadPos.filter(rp => ((rp.tx * 7 + rp.ty * 11) & 15) === 5);
                if (milestoneItems.length) {
                    buildInstances(milestoneItems, this._sharedGeo.milestone, this._sharedMat.milestone, (it, d) => {
                        const ew = roadSet.has(`${it.tx - 1},${it.ty}`) || roadSet.has(`${it.tx + 1},${it.ty}`);
                        const ns = roadSet.has(`${it.tx},${it.ty - 1}`) || roadSet.has(`${it.tx},${it.ty + 1}`);
                        const hC = it.hInfo ? it.hInfo.center : 0;
                        d.position.set(it.x + (ew && !ns ? 0 : -0.44), hC + 0.14, it.z + (ew && !ns ? -0.44 : 0));
                        d.scale.set(1, 1, 1);
                        d.rotation.set(0, (ew && !ns) ? Math.PI / 2 : 0, 0);
                    }, true, true);
                }
            }
        }
        if (!isDungeon && roadPos.length) {
            const roadLampItems = roadPos.filter((rp) => ((rp.tx * 13 + rp.ty * 7) & 31) === 3);
            if (roadLampItems.length) {
                const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.45, flatShading: true });
                const hoodMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.4, flatShading: true });
                const lampMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.25 });
                const poleGeo = new THREE.CylinderGeometry(0.03, 0.045, 1.12, 6);
                const armGeo = new THREE.BoxGeometry(0.28, 0.04, 0.04);
                const hoodGeo = new THREE.ConeGeometry(0.11, 0.08, 6);
                const bulbGeo = new THREE.SphereGeometry(0.06, 6, 5);
                buildInstances(roadLampItems, poleGeo, poleMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.36, rpY + 0.56, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                buildInstances(roadLampItems, armGeo, poleMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.24, rpY + 1.10, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, false, true);
                buildInstances(roadLampItems, hoodGeo, hoodMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.14, rpY + 1.07, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, false, true);
                buildInstances(roadLampItems, bulbGeo, lampMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.14, rpY + 1.01, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, false, false);
                for (const rp of roadLampItems) {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    this.entityCache.streetLamps.push({ x: rp.x + 0.14, y: rpY + 1.02, z: rp.z + 0.36 });
                }
            }
            if (biome === 'city') {
                const hydrants = roadPos.filter((rp) => ((rp.tx * 19 + rp.ty * 23) & 31) === 11);
                if (hydrants.length) {
                    buildInstances(hydrants, this._sharedGeo.hydrantBody, this._sharedMat.hydrantMat, (it, d) => {
                        const hC = it.hInfo ? it.hInfo.center : 0;
                        d.position.set(it.x - 0.38, hC + 0.17, it.z + 0.38);
                        d.scale.set(1, 1, 1);
                        d.rotation.set(0, 0, 0);
                    }, true, true);
                }
            } else if (!inCityHub) {
                const utilityPoles = roadPos.filter((rp) => ((rp.tx * 29 + rp.ty * 17) & 63) === 21);
                if (utilityPoles.length) {
                    const crossGeo = new THREE.BoxGeometry(0.46, 0.05, 0.05);
                    buildInstances(utilityPoles, this._sharedGeo.deadTrunk, this._sharedMat.deadWood, (rp, d) => {
                        const hC = rp.hInfo ? rp.hInfo.center : 0;
                        d.position.set(rp.x - 0.42, hC + 0.68, rp.z - 0.42);
                        d.scale.set(0.85, 1.85, 0.85);
                        d.rotation.set(0.06, 0, -0.08);
                    }, true, true);
                    buildInstances(utilityPoles, crossGeo, this._sharedMat.deadWood, (rp, d) => {
                        const hC = rp.hInfo ? rp.hInfo.center : 0;
                        d.position.set(rp.x - 0.46, hC + 1.24, rp.z - 0.42);
                        d.scale.set(1, 1, 1);
                        d.rotation.set(0, ((rp.tx + rp.ty) & 1) ? Math.PI / 2 : 0, -0.08);
                    }, true, true);
                }
            }
        }
        if (wreckPos.length) {
            buildInstances(wreckPos, this._sharedGeo.scrapWreck, this._sharedMat.rust, (it, d) => {
                d.position.set(it.x + 0.32, it.y + 0.09, it.z - 0.28);
                d.scale.set(1.05, 1, 1);
                d.rotation.set(0.08, pseudoRand(it.tx, it.ty) * Math.PI, -0.06);
            }, true, true);
            buildInstances(wreckPos, this._sharedGeo.scrapWreck, this._sharedMat.wall, (it, d) => {
                d.position.set(it.x + 0.30, it.y + 0.21, it.z - 0.26);
                d.scale.set(0.55, 0.65, 0.72);
                d.rotation.set(0.14, pseudoRand(it.tx, it.ty) * Math.PI + 0.2, -0.10);
            }, true, true);
        }

        buildInstances(bridgePos, this._sharedGeo.bridgeDeck, this._sharedMat.bridge, (it, d) => {
            d.position.set(it.x, it.y ?? 0.02, it.z);
            d.scale.set(1, 1, 1);
            d.rotation.set(0, it.ew ? Math.PI / 2 : 0, 0);
        }, true, true);
        if (bridgePos.length) {
            for (const zOff of [-0.30, 0, 0.30]) {
                buildInstances(bridgePos, this._sharedGeo.bridgePlank, this._sharedMat.bridgeRail, (it, d) => {
                    const rot = it.ew ? Math.PI / 2 : 0;
                    d.position.set(it.x + (it.ew ? zOff : 0), (it.y ?? 0.02) + 0.08, it.z + (it.ew ? 0 : zOff));
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, rot, 0);
                }, false, true);
            }
            for (const sOff of [-0.40, 0.40]) {
                buildInstances(bridgePos, this._sharedGeo.bridgeRail, this._sharedMat.bridgeRail, (it, d) => {
                    d.position.set(it.x + (it.ew ? 0 : sOff), (it.y ?? 0.02) + 0.26, it.z + (it.ew ? sOff : 0));
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, it.ew ? Math.PI / 2 : 0, 0);
                }, true, true);
            }
            for (const [px, pz] of [[-0.40, -0.40], [0.40, -0.40], [-0.40, 0.40], [0.40, 0.40]]) {
                buildInstances(bridgePos, this._sharedGeo.bridgePost, this._sharedMat.bridgeRail, (it, d) => {
                    d.position.set(it.x + px, (it.y ?? 0.02) + 0.16, it.z + pz);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, true, true);
            }
        }

        buildInstances(pebblePos, this._sharedGeo.pebble, this._sharedMat.pebble, (it, d) => {
            const s = 0.7 + pseudoRand(it.tx, it.ty) * 0.7;
            d.position.set(it.x, it.y, it.z);
            d.scale.set(s, s * 0.65, s);
            d.rotation.set(pseudoRand(it.tx, 1), pseudoRand(1, it.ty) * 3, 0);
        }, true, true);

        if (bushPos.length) {
            const bushMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.9, flatShading: true });
            buildInstances(bushPos, this._sharedGeo.bush, bushMat, (it, d) => {
                const s = 0.8 + pseudoRand(it.tx, it.ty) * 0.6;
                d.position.set(it.x, it.y, it.z);
                d.scale.set(s, s * 0.85, s);
                d.rotation.set(0, pseudoRand(it.ty, it.tx) * 3, 0);
            }, true, true);
        }
        if (reedPos.length) {
            buildInstances(reedPos, this._sharedGeo.reedBlade, this._sharedMat.reed, (it, d) => {
                const s = 0.85 + pseudoRand(it.tx, it.ty) * 0.55;
                d.position.set(it.x, it.y + 0.14 * s, it.z);
                d.scale.set(s, s, s);
                d.rotation.set((pseudoRand(it.tx, 3) - 0.5) * 0.25, pseudoRand(it.ty, it.tx) * Math.PI, 0);
            }, true, true);
            const cattails = reedPos.filter(it => pseudoRand(it.tx * 5, it.ty * 3) > 0.45);
            if (cattails.length) {
                buildInstances(cattails, this._sharedGeo.cattailHead, this._sharedMat.cattail, (it, d) => {
                    const s = 0.85 + pseudoRand(it.tx, it.ty) * 0.55;
                    d.position.set(it.x, it.y + 0.29 * s, it.z);
                    d.scale.set(1, 1, 1);
                    d.rotation.set((pseudoRand(it.tx, 3) - 0.5) * 0.2, pseudoRand(it.ty, it.tx) * Math.PI, 0);
                }, false, true);
            }
        }

        // 5. Wasser (flachere Platte auf tieferem Flussbett für erkennbare Uferkante)
        if (waterPos.length) {
            const wm = new THREE.InstancedMesh(this._sharedGeo.waterTile, this._sharedMat.water, waterPos.length);
            wm.receiveShadow = true;
            for (let i = 0; i < waterPos.length; i++) {
                const it = waterPos[i];
                const wy = Number.isFinite(it.y) ? it.y : (it.isDeep ? -0.10 : -0.08);
                dummy.position.set(it.x, wy, it.z);
                dummy.scale.set(1, 0.45, 1);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                wm.setMatrixAt(i, dummy.matrix);
                this.entityCache.animatedWaterBase.push({ i, x: it.x, z: it.z, baseY: wy });
            }
            wm.instanceMatrix.needsUpdate = true;
            this.waterMesh = wm;
            this.staticGroup.add(wm);

            // Glitzernde Wasser-Spitzlichter über den Wellen
            const glintCount = Math.min(160, waterPos.length);
            if (glintCount > 0 && typeof THREE.Points === 'function') {
                const glintPos = new Float32Array(glintCount * 3);
                const step = Math.max(1, Math.floor(waterPos.length / glintCount));
                let gi = 0;
                for (let idx = 0; idx < waterPos.length && gi < glintCount; idx += step) {
                    const it = waterPos[idx];
                    const wy = Number.isFinite(it.y) ? it.y : (it.isDeep ? -0.10 : -0.08);
                    glintPos[gi * 3] = it.x + (pseudoRand(idx, 41) - 0.5) * 0.55;
                    glintPos[gi * 3 + 1] = wy + 0.14;
                    glintPos[gi * 3 + 2] = it.z + (pseudoRand(idx, 43) - 0.5) * 0.55;
                    gi++;
                }
                const glintGeo = new THREE.BufferGeometry();
                if (typeof glintGeo.setAttribute === 'function') {
                    glintGeo.setAttribute('position', new THREE.BufferAttribute(glintPos, 3));
                }
                const glintMat = new THREE.PointsMaterial({
                    color: 0xe0f2fe,
                    size: 0.16,
                    transparent: true,
                    opacity: 0.65,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                });
                const glints = new THREE.Points(glintGeo, glintMat);
                this.staticGroup.add(glints);
                this.entityCache.waterGlints = glints;
            }

            if (!isDungeon) {
                const lilyItems = waterPos.filter((it, idx) => it.isDeep && ((idx + Math.round(it.x * 5 + it.z * 3)) & 3) === 0);
                if (lilyItems.length) {
                    buildInstances(lilyItems, this._sharedGeo.lilyPad, this._sharedMat.lilyPad, (it, d) => {
                        const wy = Number.isFinite(it.y) ? it.y : -0.10;
                        const ox = (pseudoRand(Math.round(it.x + 30), Math.round(it.z + 30)) - 0.5) * 0.44;
                        const oz = (pseudoRand(Math.round(it.z + 40), Math.round(it.x + 10)) - 0.5) * 0.44;
                        d.position.set(it.x + ox, wy + 0.06, it.z + oz);
                        const s = 0.78 + pseudoRand(Math.round(it.x + 7), Math.round(it.z + 9)) * 0.45;
                        d.scale.set(s, 1, s);
                        d.rotation.set(0, pseudoRand(Math.round(it.x), Math.round(it.z)) * Math.PI, 0);
                    }, false, true);
                }
            }
        }

        // 6. Ruinen-/Dungeon-Mauern (#) mit Fensterdurchbrüchen, Trümmer-Zinnen & Bewehrung
        const wallMat = dungeonTheme
            ? new THREE.MeshStandardMaterial({ color: dungeonTheme.wallCol, roughness: 0.78, flatShading: true })
            : this._sharedMat.wall;
        buildInstances(wallPos, this._sharedGeo.wallBlock, wallMat, (it, d) => {
            const hVar = dungeonTheme
                ? (dungeonTheme.wallHeight * (0.92 + pseudoRand(it.tx, it.ty) * 0.16))
                : (0.8 + pseudoRand(it.tx, it.ty) * 0.65);
            d.position.set(it.x, it.y + (1.35 * hVar) / 2, it.z);
            d.scale.set(1, hVar, 1);
            d.rotation.set(0, 0, 0);
        }, true, true);
        if (!dungeonTheme && wallPos.length) {
            const windowWalls = wallPos.filter(it => ((it.tx + it.ty) & 1) === 0);
            if (windowWalls.length) {
                buildInstances(windowWalls, this._sharedGeo.ruinWindow, this._sharedMat.ruinWindow, (it, d) => {
                    const hVar = 0.8 + pseudoRand(it.tx, it.ty) * 0.65;
                    d.position.set(it.x, it.y + 1.35 * hVar * 0.52, it.z);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, ((it.tx + it.ty) & 2) ? Math.PI / 2 : 0, 0);
                }, false, false);
            }
            const ruinedWalls = wallPos.filter(it => pseudoRand(it.tx * 7, it.ty * 11) > 0.35);
            if (ruinedWalls.length) {
                buildInstances(ruinedWalls, this._sharedGeo.ruinSlab, this._sharedMat.pebble, (it, d) => {
                    const hVar = 0.8 + pseudoRand(it.tx, it.ty) * 0.65;
                    const ox = (pseudoRand(it.tx, 2) - 0.5) * 0.48;
                    const oz = (pseudoRand(it.ty, 5) - 0.5) * 0.48;
                    d.position.set(it.x + ox, it.y + 1.35 * hVar + 0.04, it.z + oz);
                    d.scale.set(1.2, 0.75, 1.0);
                    d.rotation.set(pseudoRand(it.tx, 1), pseudoRand(it.ty, 3) * Math.PI, 0.2);
                }, true, true);
                buildInstances(ruinedWalls, this._sharedGeo.rebarRod, this._sharedMat.rust, (it, d) => {
                    const hVar = 0.8 + pseudoRand(it.tx, it.ty) * 0.65;
                    const ox = (pseudoRand(it.ty, 4) - 0.5) * 0.5;
                    const oz = (pseudoRand(it.tx, 8) - 0.5) * 0.5;
                    d.position.set(it.x + ox, it.y + 1.35 * hVar + 0.16, it.z + oz);
                    d.scale.set(1, 1, 1);
                    d.rotation.set((pseudoRand(it.tx, 9) - 0.5) * 0.45, 0, (pseudoRand(it.ty, 6) - 0.5) * 0.45);
                }, true, false);
            }
        }

        // 7. Zerklüftete Bergpässe (^) & Gipfel (Y) mit Schulterfelsen & Schneekragen
        const rockMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.9, flatShading: true });
        this.rockLowMesh = buildInstances(rockLowPos, this._sharedGeo.rockPass, rockMat, (it, d) => {
            d.position.set(it.x, Math.max(0.52, it.y * 0.56 + 0.12), it.z);
            d.scale.set(1, 0.92, 1);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);
        if (rockLowPos.length) {
            buildInstances(rockLowPos, this._sharedGeo.rockSpur, rockMat, (it, d) => {
                const ang = pseudoRand(it.tx, it.ty) * Math.PI * 2;
                d.position.set(it.x + Math.cos(ang) * 0.26, Math.max(0.45, it.y * 0.55 + 0.14), it.z + Math.sin(ang) * 0.26);
                d.scale.set(0.85, 0.85, 0.85);
                d.rotation.set(0.15, ang, -0.18);
            }, true, true);
        }

        this.rockHighMesh = buildInstances(rockHighPos, this._sharedGeo.rockPeak, rockMat, (it, d) => {
            d.position.set(it.x, Math.max(0.77, it.y * 0.55 + 0.15), it.z);
            d.scale.set(1, 0.94, 1);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);

        if (rockHighPos.length) {
            buildInstances(rockHighPos, this._sharedGeo.rockSpur, rockMat, (it, d) => {
                const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2;
                d.position.set(it.x + Math.cos(ang) * 0.30, Math.max(0.72, it.y * 0.56 + 0.24), it.z + Math.sin(ang) * 0.30);
                d.scale.set(1.05, 1.18, 1.05);
                d.rotation.set(0.12, ang, -0.15);
            }, true, true);
            buildInstances(rockHighPos, this._sharedGeo.pineHigh, this._sharedMat.snowCap, (it, d) => {
                d.position.set(it.x - 0.16, Math.max(1.62, it.y + 0.14), it.z - 0.14);
                d.scale.set(0.55, 0.48, 0.55);
                d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
            }, false, true);
            buildInstances(rockHighPos, this._sharedGeo.pineLow, this._sharedMat.snowCap, (it, d) => {
                d.position.set(it.x + 0.08, Math.max(1.42, it.y - 0.02), it.z + 0.06);
                d.scale.set(0.72, 0.36, 0.72);
                d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
            }, false, true);
        }

        // 8a. Verzweigte, verdorrte tote Bäume im trockenen Ödland („lebendig, aber auch tot zugleich“)
        if (deadTreePos.length) {
            buildInstances(deadTreePos, this._sharedGeo.pebble, this._sharedMat.deadWood, (it, d) => {
                d.position.set(it.x, it.y + 0.04, it.z);
                d.scale.set(1.5, 0.55, 1.5);
                d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
            }, true, true);
            buildInstances(deadTreePos, this._sharedGeo.deadTrunk, this._sharedMat.deadWood, (it, d) => {
                const s = 0.85 + pseudoRand(it.tx, it.ty) * 0.45;
                d.position.set(it.x, it.y + 0.34 * s, it.z);
                d.scale.set(s, s, s);
                d.rotation.set((pseudoRand(it.tx, 5) - 0.5) * 0.28, pseudoRand(it.tx, it.ty) * Math.PI, (pseudoRand(it.ty, 9) - 0.5) * 0.24);
            }, true, true);
            for (let bIdx = 0; bIdx < 3; bIdx++) {
                buildInstances(deadTreePos, this._sharedGeo.deadTrunk, this._sharedMat.deadWood, (it, d) => {
                    const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2 + (bIdx * Math.PI * 2) / 3;
                    const hOff = 0.48 + bIdx * 0.07;
                    d.position.set(it.x + Math.sin(ang) * 0.13, it.y + hOff, it.z + Math.cos(ang) * 0.13);
                    d.scale.set(0.45, 0.52 - bIdx * 0.06, 0.45);
                    d.rotation.set(0.76 + bIdx * 0.08, ang, 0.32);
                }, true, true);
            }
        }

        // 8b. Lebende biomspezifische Low-Poly-Bäume
        if (treePos.length) {
            const foliageMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true });
            applyFoliageWindShader(foliageMat);
            if (biome === 'desert') {
                const cactusTrees = treePos.filter((it) => pseudoRand(it.tx * 11, it.ty * 7) < 0.65);
                const palmTrees = treePos.filter((it) => pseudoRand(it.tx * 11, it.ty * 7) >= 0.65);
                if (cactusTrees.length) {
                    buildInstances(cactusTrees, this._sharedGeo.cactusTrunk, this._sharedMat.cactusMat, (it, d) => {
                        const s = 0.85 + pseudoRand(it.tx, it.ty) * 0.45;
                        d.position.set(it.x, it.y + 0.45 * s, it.z);
                        d.scale.set(s, s, s);
                        d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                    }, true, true);
                    for (const sx of [-1, 1]) {
                        buildInstances(cactusTrees, this._sharedGeo.cactusArm, this._sharedMat.cactusMat, (it, d) => {
                            const s = 0.85 + pseudoRand(it.tx, it.ty) * 0.45;
                            const rotY = pseudoRand(it.tx, it.ty) * Math.PI;
                            const hOff = sx < 0 ? 0.56 : 0.42;
                            d.position.set(it.x + Math.cos(rotY) * sx * 0.16 * s, it.y + hOff * s, it.z - Math.sin(rotY) * sx * 0.16 * s);
                            d.scale.set(s, s, s);
                            d.rotation.set(0, rotY, sx * 0.48);
                        }, true, true);
                    }
                }
                if (palmTrees.length) {
                    buildInstances(palmTrees, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                        d.position.set(it.x, it.y + 0.45, it.z);
                        d.scale.set(0.8, 1.9, 0.8);
                        d.rotation.set(0.08, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                    }, true, true);
                    for (let f = 0; f < 6; f++) {
                        const ang = (f * Math.PI) / 3;
                        buildInstances(palmTrees, this._sharedGeo.palmLeaf, foliageMat, (it, d) => {
                            const baseRot = pseudoRand(it.tx, it.ty) * Math.PI + ang;
                            d.position.set(it.x + Math.sin(baseRot) * 0.25, it.y + 0.92, it.z + Math.cos(baseRot) * 0.25);
                            d.scale.set(1, 1, 0.4);
                            d.rotation.set(0.95, baseRot, 0);
                        }, true, true);
                    }
                }
            } else if (biome === 'wasteland' || biome === 'city') {
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, it.y + 0.36, it.z);
                    d.scale.set(1.1, 1.5, 1.1);
                    d.rotation.set(0.12, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 0.72 + pseudoRand(it.tx, it.ty) * 0.3;
                    d.position.set(it.x, it.y + 0.85, it.z);
                    d.scale.set(s, s * 0.7, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2;
                    const s = 0.48 + pseudoRand(it.tx, 3) * 0.22;
                    d.position.set(it.x + Math.cos(ang) * 0.18, it.y + 0.74, it.z + Math.sin(ang) * 0.18);
                    d.scale.set(s, s * 0.72, s);
                    d.rotation.set(0, ang, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2 + 2.4;
                    const s = 0.42 + pseudoRand(it.ty, 7) * 0.18;
                    d.position.set(it.x + Math.cos(ang) * 0.16, it.y + 1.02, it.z + Math.sin(ang) * 0.16);
                    d.scale.set(s, s * 0.75, s);
                    d.rotation.set(0, ang, 0);
                }, true, true);
            } else if (biome === 'jungle' || biome === 'swamp') {
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, it.y + 0.32, it.z);
                    d.scale.set(1.2, 1.35, 1.2);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 1.0 + pseudoRand(it.tx, it.ty) * 0.3;
                    d.position.set(it.x, it.y + 0.82, it.z);
                    d.scale.set(s * 1.1, s * 0.8, s * 1.1);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 0.68 + pseudoRand(it.ty, it.tx) * 0.25;
                    d.position.set(it.x + 0.12, it.y + 1.15, it.z - 0.1);
                    d.scale.set(s, s * 0.8, s);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                if (biome === 'swamp') {
                    // Stelzwurzeln & leuchtende Sumpf-Pilze unter den Bäumen
                    for (const sx of [-1, 1]) {
                        buildInstances(treePos, this._sharedGeo.deadTrunk, this._sharedMat.trunk, (it, d) => {
                            d.position.set(it.x + sx * 0.16, it.y + 0.16, it.z + sx * 0.08);
                            d.scale.set(0.38, 0.42, 0.38);
                            d.rotation.set(0.12, 0, sx * -0.45);
                        }, true, true);
                    }
                    const shroomSpots = treePos.filter((it) => pseudoRand(it.tx * 5, it.ty * 9) > 0.45);
                    if (shroomSpots.length) {
                        buildInstances(shroomSpots, this._sharedGeo.shroomStem, this._sharedMat.milestone, (it, d) => {
                            d.position.set(it.x - 0.24, it.y + 0.12, it.z + 0.24);
                            d.scale.set(1, 1, 1);
                            d.rotation.set(0, 0, 0);
                        }, false, true);
                        buildInstances(shroomSpots, this._sharedGeo.shroomCap, this._sharedMat.shroomMat, (it, d) => {
                            d.position.set(it.x - 0.24, it.y + 0.26, it.z + 0.24);
                            d.scale.set(1, 1, 1);
                            d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                        }, false, true);
                    }
                }
            } else {
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, it.y + 0.24, it.z);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineLow, foliageMat, (it, d) => {
                    const s = 0.9 + pseudoRand(it.tx, it.ty) * 0.35;
                    d.position.set(it.x, it.y + 0.68, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineHigh, foliageMat, (it, d) => {
                    const s = 0.88 + pseudoRand(it.tx, it.ty) * 0.35;
                    d.position.set(it.x, it.y + 1.08, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineHigh, foliageMat, (it, d) => {
                    const s = 0.62 + pseudoRand(it.tx, it.ty) * 0.2;
                    d.position.set(it.x, it.y + 1.42, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
            }
        }

        // 9. POIs & Truhen
        for (const p of poiList) {
            const g = (isDungeon && ['v', 'E', 'X', 'B'].includes(p.ch))
                ? buildDungeonPoiProp(p.ch, st.dungeonType)
                : this._createPoiProp(p.ch, st);
            g.position.set(p.x, p.y ?? 0, p.z);
            this.staticGroup.add(g);
        }

        // 9b. 3D-Sektor-Rand-Wegweiser (N/O/S/W) an erkundeten Straßen-Ausgängen
        if (!isDungeon && !inCityHub && roadPos.length) {
            const edgeSeen = { N: false, S: false, W: false, E: false };
            const postMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.85, flatShading: true });
            const plankMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.82, flatShading: true });
            const signBeaconMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.25 });
            for (const rp of roadPos) {
                let edgeDir = '';
                let yaw = 0;
                if (rp.ty === 0 && !edgeSeen.N) { edgeDir = 'N'; yaw = 0; }
                else if (rp.ty === mh - 1 && !edgeSeen.S) { edgeDir = 'S'; yaw = Math.PI; }
                else if (rp.tx === 0 && !edgeSeen.W) { edgeDir = 'W'; yaw = Math.PI / 2; }
                else if (rp.tx === mw - 1 && !edgeSeen.E) { edgeDir = 'E'; yaw = -Math.PI / 2; }
                if (!edgeDir) continue;
                edgeSeen[edgeDir] = true;
                const sign = new THREE.Group();
                const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.95, 5), postMat);
                pole.position.set(0.36, 0.47, 0.36);
                pole.castShadow = true;
                const plank = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.46), plankMat);
                plank.position.set(0.36, 0.78, 0.24);
                plank.rotation.y = yaw;
                plank.castShadow = true;
                const tip = new THREE.Mesh(this._sharedGeo.beacon, signBeaconMat);
                tip.scale.setScalar(0.35);
                tip.position.set(0.36, 1.02, 0.36);
                sign.add(pole, plank, tip);
                const rpY = rp.hInfo ? rp.hInfo.center : 0;
                sign.position.set(rp.x, rpY, rp.z);
                this.staticGroup.add(sign);
                this.entityCache.towerLights.push({ mesh: tip, baseY: 1.02, phase: rp.tx + rp.ty });
            }
        }

        // 10b. Begehbare 3D-Stadt-Gebäude, Eingangs-Marker & Wahrzeichen (Phase 1A+)
        if (inCityHub) {
            buildTownWalkableProps(this.staticGroup, this.entityCache, st, mw, mh, (tx, ty) => isTileKnown(st, tx, ty, mw, mh, expGrid));
        }

        // 10c. Thematische 3D-Dungeon-Interieur-Details (Phase 1C)
        if (isDungeon) {
            buildDungeonInteriorDetails(this.staticGroup, this.entityCache, st, mw, mh, (tx, ty) => isTileKnown(st, tx, ty, mw, mh, expGrid));
        }

        // 10. Sektor-Terrain-Ereignisse
        if (!isDungeon && !inCityHub && typeof window !== 'undefined' && window.TerrainSystem) {
            const evs = window.TerrainSystem.getSectorEvents(st);
            for (const ev of evs) {
                if (!ev || !isTileKnown(st, ev.x, ev.y, mw, mh, expGrid)) continue;
                if (ev.type === 'buried_cache' && ev.triggered) continue;
                const wx = ev.x - mw / 2 + 0.5;
                const wz = ev.y - mh / 2 + 0.5;
                const baseH = this._sampleTerrainHeight(ev.x + 0.5, ev.y + 0.5, game);
                if (ev.type === 'radio_tower') {
                    const tower = new THREE.Group();
                    const mastMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.4, roughness: 0.5, flatShading: true });
                    const mast = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.05, 0.14, 2.2, 6),
                        mastMat
                    );
                    mast.position.y = 1.1;
                    mast.castShadow = true;
                    tower.add(mast);

                    for (const ry of [0.75, 1.30, 1.85]) {
                        const ring = new THREE.Mesh(new THREE.BoxGeometry(0.28 - ry * 0.06, 0.04, 0.28 - ry * 0.06), mastMat);
                        ring.position.y = ry;
                        tower.add(ring);
                    }
                    const ctrlBox = new THREE.Mesh(
                        new THREE.BoxGeometry(0.30, 0.34, 0.24),
                        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7, metalness: 0.35, flatShading: true })
                    );
                    ctrlBox.position.set(0.20, 0.17, 0.16);
                    ctrlBox.castShadow = true;
                    tower.add(ctrlBox);

                    const dish = new THREE.Mesh(
                        new THREE.BoxGeometry(0.6, 0.08, 0.14),
                        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.6 })
                    );
                    dish.position.y = 1.65;
                    tower.add(dish);

                    const beaconCol = ev.triggered ? 0x39ff14 : 0x22d3ee;
                    const beacon = new THREE.Mesh(
                        this._sharedGeo.beacon,
                        new THREE.MeshStandardMaterial({
                            color: beaconCol,
                            emissive: beaconCol,
                            emissiveIntensity: 1.4,
                            roughness: 0.2
                        })
                    );
                    beacon.position.y = 2.3;
                    tower.add(beacon);
                    this.entityCache.towerLights.push({ mesh: beacon, baseY: 2.3, phase: ev.x + ev.y });

                    tower.position.set(wx, baseH, wz);
                    this.staticGroup.add(tower);
                } else if (ev.type === 'buried_cache') {
                    const cache = new THREE.Group();
                    const moundMat = new THREE.MeshStandardMaterial({ color: 0x574231, roughness: 0.95, flatShading: true });
                    for (let m = 0; m < 4; m++) {
                        const ang = (m * Math.PI) / 2 + 0.4;
                        const dirt = new THREE.Mesh(this._sharedGeo.pebble, moundMat);
                        dirt.scale.set(1.4, 0.7, 1.4);
                        dirt.position.set(Math.cos(ang) * 0.24, 0.05, Math.sin(ang) * 0.24);
                        cache.add(dirt);
                    }
                    const crate = new THREE.Mesh(
                        this._sharedGeo.crate,
                        new THREE.MeshStandardMaterial({ color: 0xa16207, emissive: 0x422006, emissiveIntensity: 0.4, roughness: 0.8, flatShading: true })
                    );
                    crate.position.y = 0.2;
                    crate.rotation.y = 0.35;
                    crate.castShadow = true;
                    cache.add(crate);
                    const shovelHandle = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.018, 0.018, 0.56, 5),
                        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 })
                    );
                    shovelHandle.position.set(-0.26, 0.34, 0.16);
                    shovelHandle.rotation.set(0.25, 0, 0.38);
                    const shovelBlade = new THREE.Mesh(
                        new THREE.BoxGeometry(0.12, 0.14, 0.02),
                        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.55, flatShading: true })
                    );
                    shovelBlade.position.set(-0.34, 0.12, 0.12);
                    shovelBlade.rotation.set(0.25, 0, 0.38);
                    cache.add(shovelHandle, shovelBlade);
                    const gem = new THREE.Mesh(
                        this._sharedGeo.beacon,
                        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.1 })
                    );
                    gem.scale.setScalar(0.55);
                    gem.position.y = 0.62;
                    cache.add(gem);
                    cache.position.set(wx, baseH, wz);
                    this.staticGroup.add(cache);
                }
            }
        }

        // 11. Lebendige kleine 3D-Ödland-"Bugs" (krabbelnde Rad-Käfer & schwirrende Glüh-Insekten)
        if (!isDungeon) {
            for (let i = 0; i < bugSpots.length; i++) {
                const sp = bugSpots[i];
                const bg = new THREE.Group();
                if (sp.flyer) {
                    const body = new THREE.Mesh(
                        new THREE.BoxGeometry(0.06, 0.05, 0.09),
                        new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x39ff14, emissiveIntensity: 1.1 })
                    );
                    bg.add(body);
                } else {
                    const shell = new THREE.Mesh(
                        new THREE.BoxGeometry(0.11, 0.06, 0.14),
                        new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.5, metalness: 0.2, flatShading: true })
                    );
                    bg.add(shell);
                    const ant = new THREE.Mesh(
                        new THREE.BoxGeometry(0.09, 0.02, 0.05),
                        new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 0.6 })
                    );
                    ant.position.z = -0.09;
                    bg.add(ant);
                }
                bg.position.set(sp.x, sp.y, sp.z);
                this.staticGroup.add(bg);
                this.entityCache.ambientBugs.push({
                    mesh: bg,
                    cx: sp.x,
                    cy: sp.y,
                    cz: sp.z,
                    flyer: sp.flyer,
                    phase: i * 1.7
                });
            }
        }
    }

    _createPoiProp(ch, st = null) {
        const g = new THREE.Group();
        const doorLocked = (dtype) => {
            if (!st || typeof window === 'undefined' || !window.DoorSecurity || typeof window.DoorSecurity.isUnlocked !== 'function') return false;
            return !window.DoorSecurity.isUnlocked(st, dtype);
        };
        const addDoorStatusLamp = (x, y, z, locked) => {
            const col = locked ? 0xef4444 : 0x39ff14;
            const lamp = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.08, 0.08),
                new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.5 })
            );
            lamp.position.set(x, y, z);
            g.add(lamp);
        };

        if (ch === 'D') {
            // 3D-Dungeon-Eingang mit Steinportal, Stahltürträger, Treppenstufen & Scanner-Ring
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78, flatShading: true });
            const archL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.95, 0.36), frameMat);
            archL.position.set(-0.34, 0.48, 0);
            const archR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.95, 0.36), frameMat);
            archR.position.set(0.34, 0.48, 0);
            const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 0.42), frameMat);
            lintel.position.set(0, 1.0, 0);
            const crossBeam = new THREE.Mesh(
                new THREE.BoxGeometry(0.92, 0.08, 0.12),
                new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.45, roughness: 0.6 })
            );
            crossBeam.position.set(0, 0.86, 0.20);
            const stepA = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.22), frameMat);
            stepA.position.set(0, 0.04, 0.26);
            const stepB = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.16), frameMat);
            stepB.position.set(0, 0.07, 0.10);
            const voidCore = new THREE.Mesh(
                new THREE.BoxGeometry(0.46, 0.78, 0.14),
                new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0xf97316, emissiveIntensity: 0.75 })
            );
            voidCore.position.set(0, 0.42, -0.02);
            const portalRing = new THREE.Mesh(
                new THREE.TorusGeometry(0.46, 0.03, 6, 20),
                new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 1.5 })
            );
            portalRing.rotation.x = Math.PI / 2;
            portalRing.position.y = 0.05;
            g.add(archL, archR, lintel, crossBeam, stepA, stepB, voidCore, portalRing);
            return g;
        }
        if (ch === 'P') {
            // 3D-Sanitätsstation / Erste-Hilfe-Podest mit rotem Kreuz & Notfall-LED
            const plinth = new THREE.Mesh(
                new THREE.BoxGeometry(0.58, 0.14, 0.52),
                new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.55, flatShading: true })
            );
            plinth.position.y = 0.07;
            const medBox = new THREE.Mesh(
                new THREE.BoxGeometry(0.50, 0.34, 0.36),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, flatShading: true })
            );
            medBox.position.y = 0.31;
            medBox.castShadow = true;
            const handle = new THREE.Mesh(
                new THREE.BoxGeometry(0.22, 0.06, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6 })
            );
            handle.position.y = 0.51;
            const crossMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.35 });
            const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.38), crossMat);
            c1.position.y = 0.32;
            const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.22, 0.38), crossMat);
            c2.position.y = 0.32;
            const statusOrb = new THREE.Mesh(this._sharedGeo.beacon, crossMat);
            statusOrb.scale.setScalar(0.28);
            statusOrb.position.set(0.20, 0.56, 0);
            g.add(plinth, medBox, handle, c1, c2, statusOrb);
            this.entityCache.towerLights.push({ mesh: statusOrb, baseY: 0.56, phase: 0.9 });
            return g;
        }
        if (ch === 'V') {
            const bunker = new THREE.Mesh(
                new THREE.BoxGeometry(0.95, 0.95, 0.95),
                new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.2, flatShading: true })
            );
            bunker.position.y = 0.48;
            bunker.castShadow = true;
            g.add(bunker);
            const roofRim = new THREE.Mesh(
                new THREE.BoxGeometry(1.04, 0.10, 1.04),
                new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.3, flatShading: true })
            );
            roofRim.position.y = 0.97;
            const vent = new THREE.Mesh(
                new THREE.CylinderGeometry(0.10, 0.12, 0.28, 6),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.45, flatShading: true })
            );
            vent.position.set(-0.26, 1.14, -0.22);
            const ramp = new THREE.Mesh(
                new THREE.BoxGeometry(0.72, 0.08, 0.34),
                new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85, flatShading: true })
            );
            ramp.position.set(0, 0.04, 0.56);
            const gear = new THREE.Mesh(
                new THREE.CylinderGeometry(0.38, 0.38, 0.14, 10),
                new THREE.MeshStandardMaterial({ color: 0xeab308, emissive: 0x713f12, emissiveIntensity: 0.5, roughness: 0.4, flatShading: true })
            );
            gear.rotation.x = Math.PI / 2;
            gear.position.set(0, 0.5, 0.46);
            const gearHub = new THREE.Mesh(
                new THREE.CylinderGeometry(0.14, 0.14, 0.18, 8),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, flatShading: true })
            );
            gearHub.rotation.x = Math.PI / 2;
            gearHub.position.set(0, 0.5, 0.48);
            const lamp = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.08, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.4 })
            );
            lamp.position.set(0, 0.92, 0.44);
            g.add(roofRim, vent, ramp, gear, gearHub, lamp);
            return g;
        }
        if (ch === 'X' || ch === 'B') {
            const col = ch === 'B' ? 0xf59e0b : 0x92400e;
            const c = new THREE.Mesh(
                this._sharedGeo.crate,
                new THREE.MeshStandardMaterial({ color: col, roughness: 0.75, flatShading: true })
            );
            c.position.y = 0.22;
            c.castShadow = true;
            const lid = new THREE.Mesh(
                new THREE.BoxGeometry(0.56, 0.07, 0.48),
                new THREE.MeshStandardMaterial({ color: ch === 'B' ? 0xd97706 : 0x78350f, roughness: 0.68, flatShading: true })
            );
            lid.position.y = 0.44;
            const strapMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.45, flatShading: true });
            const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.47), strapMat);
            strapL.position.set(-0.18, 0.24, 0);
            const strapR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.47), strapMat);
            strapR.position.set(0.18, 0.24, 0);
            const clasp = new THREE.Mesh(
                new THREE.BoxGeometry(0.16, 0.10, 0.46),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.75, metalness: 0.6 })
            );
            clasp.position.y = 0.28;
            g.add(c, lid, strapL, strapR, clasp);
            return g;
        }
        if (ch === '!') {
            // 3D-Abwurfkapsel / Ödland-Signalboje mit Blinkfackel
            const pod = new THREE.Mesh(
                new THREE.CylinderGeometry(0.24, 0.30, 0.56, 6),
                new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72, metalness: 0.25, flatShading: true })
            );
            pod.position.y = 0.28;
            pod.rotation.z = 0.14;
            pod.castShadow = true;
            const stripe = new THREE.Mesh(
                new THREE.CylinderGeometry(0.26, 0.28, 0.12, 6),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.5, flatShading: true })
            );
            stripe.position.y = 0.38;
            stripe.rotation.z = 0.14;
            const ant = new THREE.Mesh(
                new THREE.CylinderGeometry(0.02, 0.025, 0.65, 5),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 })
            );
            ant.position.set(0.10, 0.72, 0);
            const flare = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf97316, emissiveIntensity: 1.4, flatShading: true })
            );
            flare.scale.setScalar(0.55);
            flare.position.set(0.10, 1.08, 0);
            g.add(pod, stripe, ant, flare);
            this.entityCache.towerLights.push({ mesh: flare, baseY: 1.08, phase: 1.3 });
            return g;
        }
        if (ch === 'v') {
            // 3D-Bunkerluke / Abstiegsleiter in tiefere Ebene
            const rim = new THREE.Mesh(
                new THREE.TorusGeometry(0.42, 0.08, 6, 12),
                new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.48, roughness: 0.55, flatShading: true })
            );
            rim.rotation.x = Math.PI / 2;
            rim.position.y = 0.08;
            const shaft = new THREE.Mesh(
                new THREE.CylinderGeometry(0.34, 0.34, 0.08, 12),
                new THREE.MeshStandardMaterial({ color: 0x090d16, emissive: 0x7e22ce, emissiveIntensity: 0.8 })
            );
            shaft.position.y = 0.05;
            const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.35 });
            for (const rx of [-0.14, 0.14]) {
                const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.66, 0.05), railMat);
                rail.position.set(rx, 0.34, -0.08);
                rail.rotation.x = 0.22;
                g.add(rail);
            }
            for (const ry of [0.16, 0.30, 0.44, 0.58]) {
                const rung = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.038, 0.042), railMat);
                rung.position.set(0, ry, -0.08 - (ry - 0.34) * 0.22);
                g.add(rung);
            }
            const downOrb = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.5 })
            );
            downOrb.scale.setScalar(0.32);
            downOrb.position.set(0, 0.78, 0);
            g.add(rim, shaft, downOrb);
            this.entityCache.towerLights.push({ mesh: downOrb, baseY: 0.78, phase: 0.4 });
            return g;
        }
        if (ch === 'E') {
            // 3D-Vault-Aufzug / Ausgangsportal mit Warnschwelle & Cyan-Signalboje
            const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.45, flatShading: true });
            const base = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.10, 0.66), steelMat);
            base.position.y = 0.05;
            const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.88, 0.28), steelMat);
            pillarL.position.set(-0.30, 0.48, 0);
            const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.88, 0.28), steelMat);
            pillarR.position.set(0.30, 0.48, 0);
            const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.18, 0.32), steelMat);
            topBar.position.set(0, 0.96, 0);
            const portalField = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.76, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x22d3ee, emissiveIntensity: 1.35, transparent: true, opacity: 0.82 })
            );
            portalField.position.set(0, 0.48, 0);
            const warnBand = new THREE.Mesh(
                new THREE.BoxGeometry(0.76, 0.06, 0.12),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.6 })
            );
            warnBand.position.set(0, 0.11, 0.28);
            const exitOrb = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x22d3ee, emissiveIntensity: 1.7 })
            );
            exitOrb.scale.setScalar(0.36);
            exitOrb.position.set(0, 1.24, 0);
            g.add(base, pillarL, pillarR, topBar, portalField, warnBand, exitOrb);
            this.entityCache.towerLights.push({ mesh: exitOrb, baseY: 1.24, phase: 1.7 });
            return g;
        }
        if (ch === 'b') {
            // 3D-Steinbrunnen mit Holzgestell, Kurbel, Hänge-Eimer, Wasseroberfläche & kleinem Dach
            const rim = new THREE.Mesh(
                new THREE.CylinderGeometry(0.34, 0.38, 0.28, 8),
                new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true })
            );
            rim.position.y = 0.14;
            rim.castShadow = true;
            const wellWater = new THREE.Mesh(
                new THREE.CylinderGeometry(0.26, 0.26, 0.04, 8),
                new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.65, roughness: 0.25 })
            );
            wellWater.position.y = 0.22;
            const postMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true });
            const pL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.06), postMat);
            pL.position.set(-0.26, 0.42, 0);
            const pR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.54, 0.06), postMat);
            pR.position.set(0.26, 0.42, 0);
            const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.58, 6), postMat);
            axle.rotation.z = Math.PI / 2;
            axle.position.y = 0.52;
            const rope = new THREE.Mesh(
                new THREE.CylinderGeometry(0.012, 0.012, 0.22, 4),
                new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.95 })
            );
            rope.position.y = 0.40;
            const bucket = new THREE.Mesh(
                new THREE.CylinderGeometry(0.07, 0.055, 0.11, 6),
                new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true })
            );
            bucket.position.y = 0.29;
            const cap = new THREE.Mesh(
                new THREE.ConeGeometry(0.46, 0.28, 4),
                new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true })
            );
            cap.rotation.y = Math.PI / 4;
            cap.position.y = 0.78;
            cap.castShadow = true;
            g.add(rim, wellWater, pL, pR, axle, rope, bucket, cap);
            return g;
        }
        if (ch === 'S') {
            // Super-Duper-Mart: Flachdach, Klimagerät, Vordach, Schaufenster, grünes Dachschild & Rolltor-Status
            const body = new THREE.Mesh(
                new THREE.BoxGeometry(1.06, 0.78, 0.90),
                new THREE.MeshStandardMaterial({ color: 0x1e3a2f, roughness: 0.82, flatShading: true })
            );
            body.position.y = 0.39;
            body.castShadow = true;
            const roof = new THREE.Mesh(
                new THREE.BoxGeometry(1.12, 0.12, 0.96),
                new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, flatShading: true })
            );
            roof.position.y = 0.84;
            const acUnit = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.18, 0.28),
                new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.75, metalness: 0.3, flatShading: true })
            );
            acUnit.position.set(-0.24, 0.98, -0.14);
            const awning = new THREE.Mesh(
                new THREE.BoxGeometry(0.84, 0.06, 0.26),
                new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.85, flatShading: true })
            );
            awning.rotation.x = 0.22;
            awning.position.set(0, 0.56, 0.52);
            const sign = new THREE.Mesh(
                new THREE.BoxGeometry(0.76, 0.22, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x16a34a, emissive: 0x39ff14, emissiveIntensity: 0.85 })
            );
            sign.position.set(0, 1.00, 0.44);
            const glass = new THREE.Mesh(
                new THREE.BoxGeometry(0.68, 0.34, 0.05),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.3 })
            );
            glass.position.set(0, 0.34, 0.45);
            g.add(body, roof, acUnit, awning, sign, glass);
            addDoorStatusLamp(0.34, 0.62, 0.46, doorLocked('market'));
            return g;
        }
        if (ch === 'H') {
            // 3D-Höhlenmaul: Felsbogen, Holz-Stollenstütze, Loren-Schienen & flackernde Höhlenlaterne
            const rockMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.92, flatShading: true });
            const timberMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88, flatShading: true });
            const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), rockMat);
            mound.scale.set(1.05, 0.88, 0.92);
            mound.position.set(0, 0.46, -0.06);
            mound.castShadow = true;
            const jawL = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.68, 5), rockMat);
            jawL.position.set(-0.34, 0.34, 0.24);
            const jawR = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.62, 5), rockMat);
            jawR.position.set(0.34, 0.31, 0.24);
            const beamL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), timberMat);
            beamL.position.set(-0.22, 0.28, 0.40);
            const beamR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.08), timberMat);
            beamR.position.set(0.22, 0.28, 0.40);
            const crossTimber = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.10), timberMat);
            crossTimber.position.set(0, 0.56, 0.40);
            for (const rx of [-0.11, 0.11]) {
                const rail = new THREE.Mesh(
                    new THREE.BoxGeometry(0.03, 0.03, 0.38),
                    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55 })
                );
                rail.position.set(rx, 0.02, 0.46);
                g.add(rail);
            }
            const caveVoid = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.50, 0.16),
                new THREE.MeshStandardMaterial({ color: 0x030712, emissive: 0x451a03, emissiveIntensity: 0.45 })
            );
            caveVoid.position.set(0, 0.26, 0.34);
            const lantern = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 1.25 })
            );
            lantern.scale.setScalar(0.32);
            lantern.position.set(-0.22, 0.66, 0.42);
            g.add(mound, jawL, jawR, beamL, beamR, crossTimber, caveVoid, lantern);
            return g;
        }
        if (ch === 'A') {
            // 3D-Militärbunker: Stahlbeton, Panzerschott, Sandsackwall, Funkmast & Schleusen-Statusleuchte
            const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88, flatShading: true });
            const sandbagMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.92, flatShading: true });
            const bunker = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.72, 0.68, 4), concreteMat);
            bunker.rotation.y = Math.PI / 4;
            bunker.position.y = 0.34;
            bunker.castShadow = true;
            const door = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.46, 0.10),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.5 })
            );
            door.position.set(0, 0.24, 0.46);
            for (const sx of [-0.34, 0.34]) {
                const bag = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.18), sandbagMat);
                bag.position.set(sx, 0.08, 0.48);
                g.add(bag);
            }
            const dish = new THREE.Mesh(
                new THREE.CylinderGeometry(0.18, 0.04, 0.16, 6),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45 })
            );
            dish.rotation.x = 0.45;
            dish.position.set(-0.18, 0.78, -0.10);
            const whip = new THREE.Mesh(
                new THREE.CylinderGeometry(0.015, 0.02, 0.48, 4),
                new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6 })
            );
            whip.position.set(0.22, 0.90, -0.16);
            g.add(bunker, door, dish, whip);
            addDoorStatusLamp(0, 0.56, 0.48, doorLocked('military'));
            return g;
        }
        if (ch === 'R') {
            // 3D-Raider-Lager: Schrott-Barrikade, Stachelpfähle, Reifenstapel, Rauchrohr, Feuertonne & Banner
            const scrapMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.88, flatShading: true });
            const wall = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.68), scrapMat);
            wall.position.y = 0.28;
            wall.castShadow = true;
            const spikeMat = new THREE.MeshStandardMaterial({ color: 0x44403c, metalness: 0.35, roughness: 0.7, flatShading: true });
            for (const sx of [-0.36, 0.36]) {
                const sp = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.58, 4), spikeMat);
                sp.position.set(sx, 0.62, 0.32);
                sp.rotation.x = 0.25;
                g.add(sp);
            }
            const wireBar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.04), spikeMat);
            wireBar.position.set(0, 0.66, 0.34);
            const tire = new THREE.Mesh(
                new THREE.TorusGeometry(0.14, 0.055, 6, 10),
                new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.95 })
            );
            tire.rotation.x = Math.PI / 2;
            tire.position.set(-0.34, 0.08, 0.42);
            const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.44, 6), spikeMat);
            pipe.position.set(0.24, 0.74, -0.16);
            const banner = new THREE.Mesh(
                new THREE.BoxGeometry(0.06, 0.96, 0.06),
                spikeMat
            );
            banner.position.set(-0.26, 0.72, -0.16);
            const flag = new THREE.Mesh(
                new THREE.BoxGeometry(0.36, 0.26, 0.04),
                new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0x7f1d1d, emissiveIntensity: 0.45 })
            );
            flag.position.set(-0.08, 1.04, -0.16);
            const barrelGlow = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.5 })
            );
            barrelGlow.scale.setScalar(0.38);
            barrelGlow.position.set(0.34, 0.32, 0.40);
            g.add(wall, wireBar, tire, pipe, banner, flag, barrelGlow);
            addDoorStatusLamp(0, 0.62, 0.36, doorLocked('raider'));
            return g;
        }
        if (ch === 'K') {
            // 3D-Funkturm (Dungeon): hoher Stahlgitter-Mast mit Verstrebungen, Parabolschüssel & Flugwarnleuchte
            const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.45, roughness: 0.55, flatShading: true });
            const shack = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 0.76), steelMat);
            shack.position.y = 0.21;
            shack.castShadow = true;
            const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.22, 1.95, 4), steelMat);
            mast.rotation.y = Math.PI / 4;
            mast.position.y = 1.18;
            mast.castShadow = true;
            for (const ry of [0.85, 1.38, 1.85]) {
                const collar = new THREE.Mesh(new THREE.BoxGeometry(0.34 - ry * 0.08, 0.05, 0.34 - ry * 0.08), steelMat);
                collar.position.y = ry;
                g.add(collar);
            }
            const dish = new THREE.Mesh(
                new THREE.BoxGeometry(0.56, 0.10, 0.14),
                new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5 })
            );
            dish.position.set(0, 1.62, 0.12);
            const microDrum = new THREE.Mesh(
                new THREE.CylinderGeometry(0.11, 0.11, 0.14, 8),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, flatShading: true })
            );
            microDrum.rotation.x = Math.PI / 2;
            microDrum.position.set(0.12, 1.36, 0.14);
            const warn = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.6 })
            );
            warn.scale.setScalar(0.45);
            warn.position.y = 2.24;
            g.add(shack, mast, dish, microDrum, warn);
            this.entityCache.towerLights.push({ mesh: warn, baseY: 2.24, phase: 2.1 });
            addDoorStatusLamp(0, 0.36, 0.40, doorLocked('tower'));
            return g;
        }
        if (ch === 'G') {
            // 3D-Geisterstadt: verfallene Ruine mit schiefem Dach, vernagelten Brettern, Schornstein & grünem Rad-Glimmen
            const ruinMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.92, flatShading: true });
            const base = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.88, 0.86), ruinMat);
            base.position.y = 0.44;
            base.castShadow = true;
            const slantRoof = new THREE.Mesh(
                new THREE.ConeGeometry(0.68, 0.52, 4),
                new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.92, flatShading: true })
            );
            slantRoof.rotation.set(0.18, Math.PI / 4, -0.16);
            slantRoof.position.set(0.04, 1.08, 0);
            slantRoof.castShadow = true;
            const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.46, 0.18), ruinMat);
            chimney.position.set(-0.26, 1.06, -0.20);
            const plankMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9, flatShading: true });
            const plankA = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.05), plankMat);
            plankA.rotation.z = 0.26;
            plankA.position.set(0.20, 0.52, 0.44);
            const plankB = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.05), plankMat);
            plankB.rotation.z = -0.22;
            plankB.position.set(0.20, 0.42, 0.44);
            const radWin = new THREE.Mesh(
                new THREE.BoxGeometry(0.22, 0.22, 0.05),
                new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x39ff14, emissiveIntensity: 1.1 })
            );
            radWin.position.set(-0.18, 0.50, 0.44);
            g.add(base, slantRoof, chimney, plankA, plankB, radWin);
            return g;
        }
        if (ch === 'O') {
            // 3D-Oase Neu-Arroyo: Sandstein-Kuppel mit Vorbau, Ufermauer ums Wasserbecken, gekrümmte Palme mit 5 Wedeln & Marktlaterne
            const adobeMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.85, flatShading: true });
            const trimMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88, flatShading: true });
            const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 0.72, 7), adobeMat);
            dome.position.set(-0.08, 0.36, -0.06);
            dome.castShadow = true;
            const roofCap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 7, 5, 0, Math.PI * 2, 0, Math.PI * 0.5), trimMat);
            roofCap.position.set(-0.08, 0.70, -0.06);
            const porch = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.24), trimMat);
            porch.position.set(-0.08, 0.17, 0.38);
            const poolRim = new THREE.Mesh(
                new THREE.CylinderGeometry(0.46, 0.48, 0.08, 8),
                new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.92, flatShading: true })
            );
            poolRim.position.set(0.18, 0.04, 0.22);
            const pool = new THREE.Mesh(
                new THREE.CylinderGeometry(0.39, 0.41, 0.12, 8),
                new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.8, roughness: 0.25 })
            );
            pool.position.set(0.18, 0.08, 0.22);
            const palmTrunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.055, 0.08, 0.92, 5),
                this._sharedMat.trunk
            );
            palmTrunk.position.set(-0.34, 0.46, 0.26);
            palmTrunk.rotation.z = 0.14;
            palmTrunk.castShadow = true;
            const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.82, flatShading: true });
            for (let f = 0; f < 5; f++) {
                const ang = (f * Math.PI * 2) / 5;
                const frond = new THREE.Mesh(this._sharedGeo.palmLeaf, palmLeafMat);
                frond.scale.set(0.65, 0.75, 0.65);
                frond.position.set(-0.40 + Math.cos(ang) * 0.18, 0.92, 0.26 + Math.sin(ang) * 0.18);
                frond.rotation.set(0.95, -ang, 0);
                g.add(frond);
            }
            const lantern = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 1.3 })
            );
            lantern.scale.setScalar(0.30);
            lantern.position.set(0.08, 0.42, 0.46);
            g.add(dome, roofCap, porch, poolRim, pool, palmTrunk, lantern);
            return g;
        }
        if (ch === 'Z') {
            // 3D-Stahl-Zitadelle: gepanzerte Doppel-Bastion mit Zinnen, Kuppeltürmen, Warntor, Banner & Dreh-Radar
            const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.4, roughness: 0.55, flatShading: true });
            const darkSteel = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.5, flatShading: true });
            const keep = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.02, 0.92), steelMat);
            keep.position.y = 0.51;
            keep.castShadow = true;
            for (const [mx, mz] of [[-0.36, -0.40], [0, -0.40], [0.36, -0.40], [-0.36, 0.40], [0.36, 0.40]]) {
                const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.14), darkSteel);
                merlon.position.set(mx, 1.09, mz);
                g.add(merlon);
            }
            for (const bx of [-0.38, 0.38]) {
                const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 1.24, 6), steelMat);
                turret.position.set(bx, 0.62, 0.32);
                turret.castShadow = true;
                const cap = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.22, 6), darkSteel);
                cap.position.set(bx, 1.34, 0.32);
                g.add(turret, cap);
            }
            const gate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.08), darkSteel);
            gate.position.set(0, 0.22, 0.46);
            const warnBar = new THREE.Mesh(
                new THREE.BoxGeometry(0.40, 0.07, 0.09),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.55 })
            );
            warnBar.position.set(0, 0.48, 0.46);
            const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.65, 5), darkSteel);
            flagPole.position.set(-0.32, 1.34, -0.22);
            const banner = new THREE.Mesh(
                new THREE.BoxGeometry(0.28, 0.18, 0.03),
                new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.5 })
            );
            banner.position.set(-0.18, 1.56, -0.22);
            const radarDish = new THREE.Group();
            const dishPlate = new THREE.Mesh(
                new THREE.BoxGeometry(0.34, 0.08, 0.16),
                new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.55 })
            );
            dishPlate.rotation.x = 0.45;
            radarDish.add(dishPlate);
            radarDish.position.set(0.24, 1.18, -0.18);
            if (this.entityCache && Array.isArray(this.entityCache.cityRadars)) {
                this.entityCache.cityRadars.push(radarDish);
            }
            const core = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.5 })
            );
            core.scale.setScalar(0.48);
            core.position.y = 1.24;
            g.add(keep, gate, warnBar, flagPole, banner, radarDish, core);
            return g;
        }
        if (ch === 'N') {
            // Phase 2A+: Fahrender 3D-Karawanen-Planwagen + zweiköpfiges Zug-Brahmin + Händler + Laterne
            const cart = new THREE.Mesh(
                new THREE.BoxGeometry(0.84, 0.36, 0.54),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
            );
            cart.position.set(-0.08, 0.30, -0.08);
            cart.castShadow = true;
            g.add(cart);
            const tarp = new THREE.Mesh(
                new THREE.CylinderGeometry(0.28, 0.28, 0.80, 6, 1, false, 0, Math.PI),
                new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.9, flatShading: true })
            );
            tarp.rotation.z = Math.PI / 2;
            tarp.position.set(-0.08, 0.48, -0.08);
            tarp.castShadow = true;
            g.add(tarp);
            for (const [wx, wz] of [[-0.36, 0.20], [0.20, 0.20], [-0.36, -0.36], [0.20, -0.36]]) {
                const wheel = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.15, 0.15, 0.05, 8),
                    new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 })
                );
                wheel.rotation.x = Math.PI / 2;
                wheel.position.set(wx, 0.15, wz);
                g.add(wheel);
            }
            // Deichsel + zweiköpfiges 3D-Brahmin mit Packtaschen
            const yoke = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.04, 0.05),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 })
            );
            yoke.position.set(0.42, 0.24, -0.08);
            const brahmin = new THREE.Group();
            const hideMat = new THREE.MeshStandardMaterial({ color: 0x7c4a32, roughness: 0.88, flatShading: true });
            const packMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85, flatShading: true });
            const hornMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.6, flatShading: true });
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 0.26), hideMat);
            body.position.set(0, 0.26, 0);
            body.castShadow = true;
            const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), packMat);
            saddle.position.set(-0.02, 0.30, 0);
            brahmin.add(body, saddle);
            for (const [lx, lz] of [[-0.14, -0.09], [0.14, -0.09], [-0.14, 0.09], [0.14, 0.09]]) {
                const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.06), hideMat);
                leg.position.set(lx, 0.09, lz);
                brahmin.add(leg);
            }
            for (const hz of [-0.09, 0.09]) {
                const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.11), hideMat);
                head.position.set(0.27, 0.30, hz);
                const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), hornMat);
                hornL.position.set(0.28, 0.38, hz - 0.04);
                const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), hornMat);
                hornR.position.set(0.28, 0.38, hz + 0.04);
                brahmin.add(head, hornL, hornR);
            }
            brahmin.position.set(0.62, 0, -0.08);
            brahmin.rotation.y = -0.18;
            g.add(yoke, brahmin);

            const lantern = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.08, 0),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.8 })
            );
            lantern.position.set(0.38, 0.54, 0.14);
            g.add(lantern);
            const trader = buildWandererGroup(0xd97706, 0x451a03);
            trader.position.set(0.32, 0, 0.30);
            trader.rotation.y = Math.PI - 0.35;
            trader.scale.setScalar(0.86);
            g.add(trader);
            tryAttachOptionalGlb('poi:caravan', g, { targetHeight: 1.45, baseY: 0 });
            return g;
        }
        if (ch === 'C') {
            // 3D-Rusty Springs: Wellblech-Torbogen, Marktdach, Wasserturm auf 4 Stahlbeinen & warme Stadtlaterne
            const rustMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true });
            const sheetMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.45, roughness: 0.55, flatShading: true });
            const hall = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.68, 0.66), rustMat);
            hall.position.set(-0.10, 0.34, -0.06);
            hall.castShadow = true;
            const roof = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.10, 0.78), sheetMat);
            roof.position.set(-0.10, 0.72, -0.06);
            const awning = new THREE.Mesh(
                new THREE.BoxGeometry(0.56, 0.06, 0.26),
                new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.85 })
            );
            awning.rotation.x = 0.24;
            awning.position.set(-0.10, 0.48, 0.36);
            for (const [lx, lz] of [[0.20, 0.12], [0.42, 0.12], [0.20, 0.34], [0.42, 0.34]]) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.76, 5), sheetMat);
                leg.position.set(lx, 0.38, lz);
                g.add(leg);
            }
            const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.32, 8), rustMat);
            tank.position.set(0.31, 0.88, 0.23);
            tank.castShadow = true;
            const tankCap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 8), sheetMat);
            tankCap.position.set(0.31, 1.12, 0.23);
            const townLantern = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 1.45 })
            );
            townLantern.scale.setScalar(0.34);
            townLantern.position.set(-0.34, 0.56, 0.38);
            g.add(hall, roof, awning, tank, tankCap, townLantern);
            return g;
        }
        const cityCol = ch === 'O' ? 0x0ea5e9 : (ch === 'Z' ? 0x94a3b8 : 0x64748b);
        const base = new THREE.Mesh(
            new THREE.BoxGeometry(0.86, 0.98, 0.86),
            new THREE.MeshStandardMaterial({ color: cityCol, roughness: 0.78, flatShading: true })
        );
        base.position.y = 0.49;
        base.castShadow = true;
        g.add(base);
        // Beleuchtete Gebäude-Fenster
        const winMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfbbf24, emissiveIntensity: 0.9 });
        for (const [wx, wz] of [[-0.2, 0.44], [0.2, 0.44], [-0.2, -0.44], [0.2, -0.44]]) {
            const win = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, 0.04), winMat);
            win.position.set(wx, 0.54, wz);
            g.add(win);
        }
        const roof = new THREE.Mesh(
            new THREE.ConeGeometry(0.68, 0.55, 4),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, flatShading: true })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 1.24;
        roof.castShadow = true;
        g.add(roof);
        const lightOrb = new THREE.Mesh(
            this._sharedGeo.beacon,
            new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.1 })
        );
        lightOrb.scale.setScalar(0.5);
        lightOrb.position.y = 1.66;
        g.add(lightOrb);
        return g;
    }

    _buildPlayerGroup(state) { return buildPlayerGroup(state); }

    _buildCompanionGroup(comp) { return buildCompanionGroup(comp); }

    _buildMonsterGroup(x, y, enemyInfo = null) { return buildMonsterGroup(x, y, enemyInfo); }

    _buildWandererGroup(coatCol, hatCol) { return buildWandererGroup(coatCol, hatCol); }

    _syncDynamicEntities(game) {
        const st = game.state;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = st.currentMap || [];
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(st.inCityHub);
        const expKey = inCityHub ? `city:${st.inCityHub}` : (isDungeon ? `d:${st.dungeonLevel}` : (st.sector ? `s:${st.sector.x},${st.sector.y}` : ''));
        const expGrid = (typeof window !== 'undefined' && window.ExploredCodec && st.explored && st.explored[expKey])
            ? window.ExploredCodec.decodeGrid(st.explored[expKey], mw * mh)
            : null;

        const monsters = [];
        const wanderers = [];
        const px3d = st.player ? Number(st.player.x) : 0;
        const py3d = st.player ? Number(st.player.y) : 0;
        const hasLosCheck = typeof game.checkLineOfSight === 'function';
        for (let y = 0; y < mh; y++) {
            const r = map[y];
            if (!r) continue;
            for (let x = 0; x < mw; x++) {
                const c = r[x];
                if (c !== 'M' && c !== 'W') continue;
                if (!isTileKnown(st, x, y, mw, mh, expGrid)) continue;
                if (c === 'M') {
                    const dSq = (x - px3d) * (x - px3d) + (y - py3d) * (y - py3d);
                    if (hasLosCheck && dSq > 9 && (dSq > 16 * 16 || !game.checkLineOfSight(px3d, py3d, x, y))) continue;
                    const mInfo = Array.isArray(st.monsters) ? st.monsters.find(e => e && e.x === x && e.y === y) : null;
                    monsters.push({ x, y, info: mInfo });
                } else {
                    wanderers.push({ x, y });
                }
            }
        }
        const clouds = (!inCityHub && typeof game.radWolkenImSektor === 'function')
            ? game.radWolkenImSektor()
            : ((!inCityHub && Array.isArray(st.radClouds)) ? st.radClouds.filter(c => c && c.sektor && st.sector && c.sektor.x === st.sector.x && c.sektor.y === st.sector.y) : []);
        const campHere = Boolean(!isDungeon && !inCityHub && st.camp && st.camp.sector && st.sector && st.camp.sector.x === st.sector.x && st.camp.sector.y === st.sector.y);
        const armorId = st?.equip?.body?.id || st?.equip?.armor?.id || '';
        const headId = st?.equip?.head?.id || '';
        const weaponId = st?.equip?.weapon?.id || '';
        const compId = st?.companion?.id || '';
        const coopPartner = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function')
            ? window.CoopSession.getPartnerPosition()
            : null;
        const coopPartnerPing = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getPartnerPing === 'function')
            ? window.CoopSession.getPartnerPing()
            : null;
        const coopMyPing = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getMyPing === 'function')
            ? window.CoopSession.getMyPing()
            : null;
        const partnerKey = coopPartner && Number.isInteger(coopPartner.x) ? `${coopPartner.x},${coopPartner.y}` : '';
        const pingKey = `${coopPartnerPing ? `${coopPartnerPing.x},${coopPartnerPing.y}` : ''}|${coopMyPing ? `${coopMyPing.x},${coopMyPing.y}` : ''}`;
        const nonMonsterSig = `${armorId}|${headId}|${weaponId}|${compId}|${partnerKey}|${pingKey}|${campHere ? `${st.camp.x},${st.camp.y}` : ''}|W:${wanderers.map(w => `${w.x},${w.y}`).join(';')}|C:${clouds.map(c => `${c.x},${c.y},${c.radius}`).join(';')}`;
        const mIdsSig = monsters.map(m => (m.info && m.info.uid) ? m.info.uid : `${m.x},${m.y}`).join(';');
        const dynSig = `${nonMonsterSig}|M:${monsters.map(m => `${m.x},${m.y},${m.info?.alerted ? 1 : 0}`).join(';')}`;

        if (dynSig === this.lastDynamicSig && this.playerGroup) return;

        // Schneller In-Place-Update wenn sich nur Sektor-Kreaturen bewegt haben (kein Flackern/Neuaufbau)
        if (nonMonsterSig === this._lastNonMonsterDynSig &&
            this.playerGroup &&
            this.entityCache.monsters.length === monsters.length &&
            monsters.length > 0 &&
            monsters.every((m, idx) => {
                const uid = (m.info && m.info.uid) ? m.info.uid : null;
                return uid && this.entityCache.monsters[idx] && this.entityCache.monsters[idx].uid === uid;
            })) {
            this.lastDynamicSig = dynSig;
            for (let i = 0; i < monsters.length; i++) {
                const m = monsters[i];
                const mInfo = m.info;
                const entry = this.entityCache.monsters[i];
                entry.baseY = this._sampleTerrainHeight(m.x + 0.5, m.y + 0.5, game);
                entry.targetX = m.x - mw / 2 + 0.5;
                entry.targetZ = m.y - mh / 2 + 0.5;
                entry.x = entry.targetX;
                entry.z = entry.targetZ;
                entry.rot = (mInfo && typeof mInfo.rot === 'number') ? mInfo.rot : entry.rot;
                entry.alerted = Boolean(mInfo && mInfo.alerted);
            }
            return;
        }

        this.lastDynamicSig = dynSig;
        this._lastNonMonsterDynSig = nonMonsterSig;
        this._lastMonsterIdsSig = mIdsSig;

        this._clearGroup(this.dynamicGroup);
        this.entityCache.radOrbs = [];
        this.entityCache.campFlames = [];
        this.entityCache.monsters = [];
        this.entityCache.wanderers = [];
        this.entityCache.coopPings = [];

        this.playerGroup = this._buildPlayerGroup(st);
        const playerShadow = createContactShadowMesh(0.32, 0.36);
        this.playerGroup.userData.contactShadow = playerShadow;
        this.playerGroup.add(playerShadow);
        this.dynamicGroup.add(this.playerGroup);

        if (st.companion && st.companion.id) {
            const compG = this._buildCompanionGroup(st.companion);
            const compShadow = createContactShadowMesh(0.28, 0.32);
            compG.userData.contactShadow = compShadow;
            compG.add(compShadow);
            this.dynamicGroup.add(compG);
            this.entityCache.companions = [compG];
        } else {
            this.entityCache.companions = [];
        }

        if (coopPartner && Number.isInteger(coopPartner.x) && Number.isInteger(coopPartner.y)) {
            const pg = buildWandererGroup(0x06b6d4, 0x0e7490);
            const halo = new THREE.Mesh(
                new THREE.TorusGeometry(0.24, 0.025, 6, 16),
                new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.6 })
            );
            halo.rotation.x = Math.PI / 2;
            halo.position.y = 1.05;
            pg.add(halo);
            const hLift = this._sampleTerrainHeight(coopPartner.x + 0.5, coopPartner.y + 0.5, game);
            pg.position.set(coopPartner.x - mw / 2 + 0.5, hLift, coopPartner.y - mh / 2 + 0.5);
            this.dynamicGroup.add(pg);
        }

        const pingSpecs = [
            coopPartnerPing && Number.isInteger(coopPartnerPing.x) && Number.isInteger(coopPartnerPing.y) ? { ping: coopPartnerPing, col: 0x22d3ee } : null,
            coopMyPing && Number.isInteger(coopMyPing.x) && Number.isInteger(coopMyPing.y) ? { ping: coopMyPing, col: 0xfde047 } : null
        ].filter(Boolean);
        for (const spec of pingSpecs) {
            const pGrp = new THREE.Group();
            const hLift = this._sampleTerrainHeight(spec.ping.x + 0.5, spec.ping.y + 0.5, game);
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.28, 0.42, 20),
                new THREE.MeshBasicMaterial({ color: spec.col, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
            );
            ring.rotation.x = -Math.PI / 2;
            ring.position.y = 0.04;
            pGrp.add(ring);
            const beacon = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.18, 0),
                new THREE.MeshStandardMaterial({ color: spec.col, emissive: spec.col, emissiveIntensity: 1.4, flatShading: true })
            );
            beacon.position.y = 0.95;
            pGrp.add(beacon);
            pGrp.position.set(spec.ping.x - mw / 2 + 0.5, hLift, spec.ping.y - mh / 2 + 0.5);
            this.dynamicGroup.add(pGrp);
            this.entityCache.coopPings.push({ group: pGrp, ring, beacon });
        }

        for (const m of monsters) {
            const mInfo = m.info || (Array.isArray(st.monsters) ? st.monsters.find(e => e && e.x === m.x && e.y === m.y) : null);
            const uid = (mInfo && mInfo.uid) ? mInfo.uid : `m_${m.x}_${m.y}`;
            const mg = this._buildMonsterGroup(m.x, m.y, mInfo || m);
            const mobShadow = createContactShadowMesh(0.34, 0.34);
            mg.userData.contactShadow = mobShadow;
            mg.add(mobShadow);
            const hLift = this._sampleTerrainHeight(m.x + 0.5, m.y + 0.5, game);
            const ringCol = (m.isBoss || (mInfo && (mInfo.isBoss || mInfo.isLegendary))) ? 0xfacc15 : 0xef4444;
            const threatRing = new THREE.Mesh(
                new THREE.RingGeometry(0.30, 0.44, 18),
                new THREE.MeshBasicMaterial({ color: ringCol, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false })
            );
            threatRing.rotation.x = -Math.PI / 2;
            threatRing.position.y = 0.04;
            threatRing.renderOrder = 6;
            mg.add(threatRing);

            // Dezenter Sichtbarkeits-Indikator über der Kreatur (verhindert Verdeckung hinter Baumkronen/Schatten)
            const sightPip = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.10, 0),
                new THREE.MeshBasicMaterial({ color: ringCol, transparent: true, opacity: 0.75, depthTest: false })
            );
            sightPip.position.y = 1.32;
            sightPip.renderOrder = 10;
            mg.add(sightPip);

            // Taktisches 3D-Alarm-Ausrufezeichen (!) bei alarmierten Kreaturen
            const alertBadge = new THREE.Group();
            const alertCol = (m.isBoss || (mInfo && (mInfo.isBoss || mInfo.isLegendary))) ? 0xfacc15 : 0xf97316;
            const alertMat = new THREE.MeshBasicMaterial({ color: alertCol, transparent: true, opacity: 0.95, depthTest: false });
            const alertBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.08), alertMat);
            alertBar.position.y = 0.22;
            const alertDot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), alertMat);
            alertDot.position.y = 0.02;
            alertBadge.add(alertBar, alertDot);
            alertBadge.position.y = 1.48;
            alertBadge.renderOrder = 11;
            alertBadge.visible = Boolean(mInfo && mInfo.alerted);
            mg.add(alertBadge);

            const targetX = m.x - mw / 2 + 0.5;
            const targetZ = m.y - mh / 2 + 0.5;
            const prevV = this._monsterVisualPos.get(uid);
            const curX = prevV ? prevV.x : targetX;
            const curZ = prevV ? prevV.z : targetZ;
            mg.position.set(curX, hLift, curZ);
            this.dynamicGroup.add(mg);
            this.entityCache.monsters.push({
                uid,
                group: mg,
                threatRing,
                sightPip,
                alertBadge,
                baseY: hLift,
                curY: hLift,
                curX,
                curZ,
                x: targetX,
                z: targetZ,
                targetX,
                targetZ,
                rot: (mInfo && typeof mInfo.rot === 'number') ? mInfo.rot : 0,
                alerted: Boolean(mInfo && mInfo.alerted),
                phase: m.x * 1.3 + m.y
            });
        }

        for (const w of wanderers) {
            const wg = this._buildWandererGroup();
            const hLift = this._sampleTerrainHeight(w.x + 0.5, w.y + 0.5, game);
            const wxW = w.x - mw / 2 + 0.5;
            const wzW = w.y - mh / 2 + 0.5;
            wg.position.set(wxW, hLift, wzW);
            this.dynamicGroup.add(wg);
            this.entityCache.wanderers.push({
                group: wg,
                x: wxW,
                z: wzW,
                baseY: hLift,
                phase: w.x * 1.7 + w.y * 0.9
            });
        }

        if (campHere) {
            const cg = new THREE.Group();
            const tentMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true });
            const canvasMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88, flatShading: true });
            const tent = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.68, 4), canvasMat);
            tent.rotation.y = Math.PI / 4;
            tent.position.set(-0.08, 0.34, -0.06);
            tent.castShadow = true;
            const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.72, 5), tentMat);
            ridge.position.set(-0.08, 0.42, -0.06);
            const entry = new THREE.Mesh(
                new THREE.ConeGeometry(0.22, 0.42, 3),
                new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.95 })
            );
            entry.position.set(-0.08, 0.21, 0.19);
            const bedroll = new THREE.Mesh(
                new THREE.CylinderGeometry(0.075, 0.075, 0.36, 7),
                new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 })
            );
            bedroll.rotation.z = Math.PI / 2;
            bedroll.position.set(-0.08, 0.075, 0.32);

            const crate = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.24, 0.24),
                new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82, flatShading: true })
            );
            crate.position.set(-0.46, 0.12, 0.18);
            crate.rotation.y = 0.28;
            crate.castShadow = true;
            const crateBand = new THREE.Mesh(
                new THREE.BoxGeometry(0.06, 0.25, 0.25),
                new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.55, roughness: 0.4 })
            );
            crateBand.position.copy(crate.position);
            crateBand.rotation.y = 0.28;

            // Steinkreis-Lagerfeuer + gekreuzte Holzscheite + Koch-Dreibein + 2-Schicht-Flamme
            const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.92, flatShading: true });
            const fx = 0.42, fz = 0.36;
            for (let s = 0; s < 6; s++) {
                const a = (s * Math.PI * 2) / 6;
                const stn = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), stoneMat);
                stn.position.set(fx + Math.cos(a) * 0.18, 0.04, fz + Math.sin(a) * 0.18);
                cg.add(stn);
            }
            const logMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.95 });
            for (const rY of [0.55, -0.55]) {
                const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.28, 5), logMat);
                lg.rotation.set(Math.PI / 2, 0, rY);
                lg.position.set(fx, 0.05, fz);
                cg.add(lg);
            }
            const tripodMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 });
            for (let t = 0; t < 3; t++) {
                const a = (t * Math.PI * 2) / 3 + 0.3;
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.52, 5), tripodMat);
                leg.position.set(fx + Math.cos(a) * 0.11, 0.24, fz + Math.sin(a) * 0.11);
                leg.rotation.set(Math.sin(a) * 0.38, 0, -Math.cos(a) * 0.38);
                cg.add(leg);
            }
            const pot = new THREE.Mesh(
                new THREE.CylinderGeometry(0.09, 0.07, 0.11, 8),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.45 })
            );
            pot.position.set(fx, 0.32, fz);

            const flame = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.14, 0),
                new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.85 })
            );
            flame.position.set(fx, 0.18, fz);
            const flameCore = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.08, 0),
                new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 2.1 })
            );
            flameCore.position.set(0, -0.02, 0);
            flame.add(flameCore);
            cg.add(tent, ridge, entry, bedroll, crate, crateBand, pot, flame);
            this.entityCache.campFlames.push(flame);

            const hLift = this._sampleTerrainHeight(st.camp.x + 0.5, st.camp.y + 0.5, game);
            const cx = st.camp.x - mw / 2 + 0.5;
            const cz = st.camp.y - mh / 2 + 0.5;
            cg.position.set(cx, hLift, cz);
            this.dynamicGroup.add(cg);
            if (this.campLight) {
                this.campLight.position.set(cx + 0.42, hLift + 0.65, cz + 0.36);
                this.campLight.intensity = 2.4;
            }
        } else if (this.campLight) {
            this.campLight.intensity = 0;
        }

        for (const cl of clouds) {
            const r = Math.max(1.2, Number(cl.radius) || 2.5);
            const hLift = this._sampleTerrainHeight(cl.x + 0.5, cl.y + 0.5, game);
            const cx = cl.x - mw / 2 + 0.5;
            const cz = cl.y - mh / 2 + 0.5;
            const cloudGrp = new THREE.Group();
            cloudGrp.position.set(cx, hLift, cz);

            const orb = new THREE.Mesh(
                this._sharedGeo.orb,
                new THREE.MeshStandardMaterial({
                    color: 0x84cc16,
                    emissive: 0x39ff14,
                    emissiveIntensity: 0.75,
                    transparent: true,
                    opacity: 0.24,
                    roughness: 0.2,
                    depthWrite: false
                })
            );
            orb.scale.set(r * 1.5, r * 0.75, r * 1.5);
            orb.position.y = 0.45;
            cloudGrp.add(orb);

            const ring = new THREE.Mesh(
                new THREE.RingGeometry(Math.max(0.4, r * 0.65), r * 0.85, 24),
                new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.34, depthWrite: false })
            );
            ring.rotation.x = -Math.PI / 2;
            ring.position.y = 0.06;
            cloudGrp.add(ring);

            const spores = [];
            const sporeMat = new THREE.MeshStandardMaterial({ color: 0xbef264, emissive: 0x39ff14, emissiveIntensity: 1.7 });
            for (let sp = 0; sp < 3; sp++) {
                const sm = new THREE.Mesh(this._sharedGeo.beacon, sporeMat);
                sm.scale.setScalar(0.32);
                cloudGrp.add(sm);
                spores.push(sm);
            }

            this.dynamicGroup.add(cloudGrp);
            this.entityCache.radOrbs.push({ mesh: orb, ring, spores, baseScale: r, phase: cl.x + cl.y });
        }
    }

    _syncWeatherParticles(weatherStatus, timeMs, biome = 'wasteland', isDungeon = false) {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            if (this.entityCache.weatherPts) {
                this._clearGroup(this.fxGroup);
                this.entityCache.weatherPts = null;
                this.entityCache.stepDust = [];
            }
            return;
        }
        let kind = isDungeon ? 'spores' : ((weatherStatus && weatherStatus.kind) ? weatherStatus.kind : 'clear');
        if (kind === 'clear' && !isDungeon) {
            const b = String(biome || '').toLowerCase();
            if (b.includes('volcan') || b.includes('ash') || b.includes('glow')) kind = 'ash';
            else if (b.includes('snow') || b.includes('frost') || b.includes('arctic') || b.includes('ice')) kind = 'snow';
        }
        const q = resolveQualitySetting(this.qualityTier);
        const targetCount = Math.max(40, Math.round(180 * q.particleScale));
        if (!this.entityCache.weatherPts || this.entityCache.weatherKind !== `${kind}:${targetCount}`) {
            this._clearGroup(this.fxGroup);
            this.entityCache.stepDust = [];
            const isRain = kind === 'rain';
            if (isRain && typeof THREE.LineSegments === 'function') {
                const linePos = new Float32Array(targetCount * 6);
                for (let i = 0; i < targetCount; i++) {
                    const rx = (pseudoRand(i, 1) - 0.5) * 46;
                    const ry = 0.6 + pseudoRand(i, 2) * 8.5;
                    const rz = (pseudoRand(i, 3) - 0.5) * 46;
                    linePos[i * 6] = rx;
                    linePos[i * 6 + 1] = ry;
                    linePos[i * 6 + 2] = rz;
                    linePos[i * 6 + 3] = rx + 0.05;
                    linePos[i * 6 + 4] = ry + 0.42;
                    linePos[i * 6 + 5] = rz;
                }
                const geo = new THREE.BufferGeometry();
                if (typeof geo.setAttribute === 'function') {
                    geo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
                }
                const mat = new THREE.LineBasicMaterial({
                    color: getWeatherParticleColor(kind),
                    transparent: true,
                    opacity: 0.72
                });
                const rainLines = new THREE.LineSegments(geo, mat);
                rainLines.userData.isRainLines = true;
                this.fxGroup.add(rainLines);
                this.entityCache.weatherPts = rainLines;
            } else {
                const pos = new Float32Array(targetCount * 3);
                for (let i = 0; i < targetCount; i++) {
                    pos[i * 3] = (pseudoRand(i, 1) - 0.5) * 46;
                    pos[i * 3 + 1] = 0.6 + pseudoRand(i, 2) * 8.5;
                    pos[i * 3 + 2] = (pseudoRand(i, 3) - 0.5) * 46;
                }
                const geo = new THREE.BufferGeometry();
                if (typeof geo.setAttribute === 'function') {
                    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
                }
                const mat = new THREE.PointsMaterial({
                    color: getWeatherParticleColor(kind),
                    size: kind === 'rain' ? 0.14 : (kind === 'snow' ? 0.22 : (kind === 'spores' ? 0.16 : (kind === 'ash' ? 0.17 : 0.20))),
                    transparent: true,
                    opacity: kind === 'clear' ? 0.35 : (kind === 'snow' ? 0.85 : (kind === 'spores' ? 0.58 : 0.78))
                });
                const pts = new THREE.Points(geo, mat);
                this.fxGroup.add(pts);
                this.entityCache.weatherPts = pts;
            }
            this.entityCache.weatherKind = `${kind}:${targetCount}`;
        }
        const pts = this.entityCache.weatherPts;
        if (pts && pts.geometry && pts.geometry.attributes && pts.geometry.attributes.position) {
            const arr = pts.geometry.attributes.position.array;
            if (pts.userData?.isRainLines) {
                const fallSpeed = 0.24;
                for (let i = 0; i < arr.length; i += 6) {
                    arr[i] += 0.025;
                    arr[i + 1] -= fallSpeed;
                    arr[i + 3] = arr[i] + 0.05;
                    arr[i + 4] = arr[i + 1] + 0.42;
                    if (arr[i] > 23) arr[i] = -23;
                    if (arr[i + 1] < 0.2) {
                        arr[i + 1] = 9.0;
                        arr[i + 4] = 9.42;
                    }
                }
            } else {
                const fallSpeed = kind === 'rain' ? 0.18 : (kind === 'radstorm' ? 0.08 : (kind === 'snow' ? 0.032 : (kind === 'spores' ? 0.009 : (kind === 'ash' ? 0.018 : 0.02))));
                const driftX = kind === 'sandstorm' ? 0.14 : (kind === 'radstorm' ? 0.055 : (kind === 'spores' ? 0.005 : 0.015));
                for (let i = 0; i < arr.length; i += 3) {
                    const sway = (kind === 'snow' || kind === 'ash' || kind === 'spores') ? Math.sin(timeMs * 0.002 + i) * 0.018 : 0;
                    arr[i] += driftX + sway;
                    arr[i + 1] -= fallSpeed;
                    if (arr[i] > 23) arr[i] = -23;
                    if (arr[i] < -23) arr[i] = 23;
                    if (arr[i + 1] < 0.3) arr[i + 1] = 9.0;
                }
            }
            pts.geometry.attributes.position.needsUpdate = true;
            if (kind === 'clear' || kind === 'ash') {
                pts.rotation.y = timeMs * 0.00008;
            }
        }
    }

    _updateStepDust(wx, lift, wz, moved, tileCh = '.', biome = 'wasteland') {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (moved && particlesOn && this.entityCache.stepDust.length < 16) {
            const isWater = tileCh === '~' || tileCh === 'b' || tileCh === 'p';
            const b = String(biome || '').toLowerCase();
            let col = 0x8c7a61;
            let op = 0.48;
            let vy = 0.014;
            let spread = 0.25;
            if (isWater) {
                col = 0x7dd3fc;
                op = 0.72;
                vy = 0.024;
                spread = 0.42;
            } else if (tileCh === '=') {
                col = 0x94a3b8;
                op = 0.45;
            } else if (b.includes('snow') || b.includes('frost') || b.includes('arctic') || b.includes('ice')) {
                col = 0xe2e8f0;
                op = 0.65;
            } else if (b.includes('desert')) {
                col = 0xd6b88d;
                op = 0.58;
            } else if (b.includes('swamp') || b.includes('glow')) {
                col = 0x84cc16;
                op = 0.56;
            } else if (b.includes('volcan') || b.includes('ash')) {
                col = 0xf97316;
                op = 0.62;
                vy = 0.018;
            }
            const puff = new THREE.Mesh(
                new THREE.DodecahedronGeometry(isWater ? 0.065 : 0.08, 0),
                new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op })
            );
            puff.position.set(wx + (Math.random() - 0.5) * spread, lift + 0.08, wz + (Math.random() - 0.5) * spread);
            this.fxGroup.add(puff);
            this.entityCache.stepDust.push({ mesh: puff, life: 1.0, vy, baseOp: op });
        }
        for (let i = this.entityCache.stepDust.length - 1; i >= 0; i--) {
            const d = this.entityCache.stepDust[i];
            d.life -= 0.06;
            d.mesh.position.y += d.vy || 0.014;
            d.mesh.scale.setScalar(1 + (1 - d.life) * 0.8);
            if (d.mesh.material) d.mesh.material.opacity = Math.max(0, d.life * (d.baseOp || 0.55));
            if (d.life <= 0) {
                this.fxGroup.remove(d.mesh);
                this.entityCache.stepDust.splice(i, 1);
            }
        }
    }

    _updateAmbientSparks(timeMs) {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            for (const sp of this.entityCache.ambientSparks) this.fxGroup.remove(sp.mesh);
            this.entityCache.ambientSparks = [];
            return;
        }
        // Lagerfeuer-Glutfunken (warme Glut) + Strahlungswolken-Sporen (neongrün)
        if (this.entityCache.ambientSparks.length < 18) {
            if (this.entityCache.campFlames.length && this.campLight && this.campLight.intensity > 0 && (timeMs % 3 === 0)) {
                const ember = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.045, 0),
                    new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.9 })
                );
                ember.position.set(
                    this.campLight.position.x + (Math.random() - 0.5) * 0.24,
                    this.campLight.position.y - 0.25,
                    this.campLight.position.z + (Math.random() - 0.5) * 0.24
                );
                this.fxGroup.add(ember);
                this.entityCache.ambientSparks.push({ mesh: ember, life: 1.0, vy: 0.032, drift: (Math.random() - 0.5) * 0.01 });
            } else if (this.entityCache.radOrbs.length && (timeMs % 5 === 0)) {
                const ro = this.entityCache.radOrbs[Math.floor(Math.random() * this.entityCache.radOrbs.length)];
                if (ro && ro.mesh) {
                    const spore = new THREE.Mesh(
                        new THREE.OctahedronGeometry(0.055, 0),
                        new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.78 })
                    );
                    const spread = ro.baseScale * 0.75;
                    spore.position.set(
                        ro.mesh.position.x + (Math.random() - 0.5) * spread,
                        0.28 + Math.random() * 0.4,
                        ro.mesh.position.z + (Math.random() - 0.5) * spread
                    );
                    this.fxGroup.add(spore);
                    this.entityCache.ambientSparks.push({ mesh: spore, life: 1.0, vy: 0.018, drift: (Math.random() - 0.5) * 0.015 });
                }
            } else if (this._lastDarkness > 0.35 && this.playerGroup && ['forest', 'jungle', 'swamp'].includes(String(this._lastBiome || '')) && (timeMs % 7 === 0)) {
                const firefly = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.04, 0),
                    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.9 })
                );
                firefly.position.set(
                    this.playerGroup.position.x + (Math.random() - 0.5) * 9,
                    0.35 + Math.random() * 1.1,
                    this.playerGroup.position.z + (Math.random() - 0.5) * 9
                );
                this.fxGroup.add(firefly);
                this.entityCache.ambientSparks.push({ mesh: firefly, life: 1.0, vy: 0.008, drift: (Math.random() - 0.5) * 0.02 });
            }
        }
        for (let i = this.entityCache.ambientSparks.length - 1; i >= 0; i--) {
            const sp = this.entityCache.ambientSparks[i];
            sp.life -= 0.035;
            sp.mesh.position.y += sp.vy;
            sp.mesh.position.x += sp.drift;
            sp.mesh.rotation.y += 0.08;
            if (sp.mesh.material) sp.mesh.material.opacity = Math.max(0, sp.life * 0.85);
            if (sp.life <= 0) {
                this.fxGroup.remove(sp.mesh);
                this.entityCache.ambientSparks.splice(i, 1);
            }
        }
    }

    _updateRainSplashes(wx, playerLift, wz, weatherStatus, isDungeon, timeMs) {
        if (!this.fxGroup) return;
        const splashes = this.entityCache.rainSplashes || (this.entityCache.rainSplashes = []);
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        const isRain = !isDungeon && particlesOn && weatherStatus && weatherStatus.kind === 'rain';
        if (isRain && splashes.length < 14 && (timeMs % 2 === 0)) {
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.05, 0.09, 12),
                new THREE.MeshBasicMaterial({ color: 0xbae6fd, side: THREE.DoubleSide, transparent: true, opacity: 0.62, depthWrite: false })
            );
            ring.rotation.x = -Math.PI / 2;
            ring.position.set(wx + (Math.random() - 0.5) * 12, playerLift + 0.04, wz + (Math.random() - 0.5) * 12);
            this.fxGroup.add(ring);
            splashes.push({ mesh: ring, life: 1.0 });
        }
        for (let i = splashes.length - 1; i >= 0; i--) {
            const sp = splashes[i];
            sp.life -= 0.09;
            const sc = 1 + (1 - sp.life) * 2.6;
            sp.mesh.scale.set(sc, sc, 1);
            if (sp.mesh.material) sp.mesh.material.opacity = Math.max(0, sp.life * 0.55);
            if (sp.life <= 0) {
                this.fxGroup.remove(sp.mesh);
                splashes.splice(i, 1);
            }
        }
    }

    _updateAtmosphere(game, timePhase, weatherStatus) {
        const st = game.state;
        const isDungeon = (st?.dungeonLevel || 0) > 0;
        const dTheme = isDungeon ? getDungeonTheme(st?.dungeonType, st?.dungeonLevel) : null;
        const pal = getBiomePalette(st?.currentBiome);
        const lightingOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('dayNightLighting'));
        const phase = typeof timePhase === 'number' ? timePhase : 0.5;
        let darkness = 0;
        if (isDungeon) {
            darkness = 0.62;
        } else if (lightingOn) {
            const mins = phase * 1440;
            if (mins >= 1200 || mins < 360) darkness = 0.85;
            else if (mins >= 360 && mins < 480) darkness = 0.85 - ((mins - 360) / 120) * 0.85;
            else if (mins >= 1080 && mins < 1200) darkness = ((mins - 1080) / 120) * 0.85;
        }
        this._lastDarkness = darkness;
        this._lastBiome = st?.currentBiome || 'wasteland';
        const dayCol = new THREE.Color(dTheme ? dTheme.skyCol : pal.skyDay);
        const nightCol = new THREE.Color(dTheme ? dTheme.skyCol : pal.skyNight);
        const duskCol = new THREE.Color(dTheme ? dTheme.skyCol : pal.skyDusk);
        const sky = darkness > 0.45
            ? duskCol.clone().lerp(nightCol, (darkness - 0.45) / 0.4)
            : dayCol.clone().lerp(duskCol, darkness / 0.45);
        if (!isDungeon && weatherStatus && weatherStatus.kind === 'radstorm') {
            sky.lerp(new THREE.Color(0x1f3a11), 0.5);
        } else if (!isDungeon && weatherStatus && weatherStatus.kind === 'sandstorm') {
            sky.lerp(new THREE.Color(0x5c4223), 0.45);
        }

        if (this.scene) {
            this.scene.background = sky;
            if (this.scene.fog) this.scene.fog.color.copy(sky);
            if (this.renderer && 'environment' in this.scene) {
                const envTex = getWastelandEnvMap(this.renderer, { isDungeon, darkness });
                if (envTex) {
                    this.scene.environment = envTex;
                    if ('environmentIntensity' in this.scene) {
                        this.scene.environmentIntensity = isDungeon ? 0.65 : (darkness > 0.45 ? 0.45 : 0.85);
                    }
                }
            }
        }
        if (this.renderer && typeof this.renderer.toneMappingExposure === 'number') {
            this.renderer.toneMappingExposure = isDungeon ? 1.24 : (1.12 + darkness * 0.12);
        }
        if (this.ambientLight) this.ambientLight.intensity = dTheme ? dTheme.ambientInt : (1.15 - darkness * 0.72);
        if (this.rimLight) {
            const rimCol = isDungeon
                ? (dTheme ? dTheme.wallAccent : 0x39ff14)
                : (darkness > 0.42 ? 0x60a5fa : (String(st?.currentBiome || '') === 'glowing_sea' ? 0x84cc16 : 0xfde68a));
            if (this.rimLight.color && typeof this.rimLight.color.setHex === 'function') {
                this.rimLight.color.setHex(rimCol);
            }
            this.rimLight.intensity = isDungeon ? 0.52 : (0.28 + darkness * 0.28);
        }
        if (this.horizonGroup) {
            this.horizonGroup.visible = !isDungeon;
            if (!isDungeon && this.horizonGroup.children[0]?.material?.color?.setHex) {
                const horHex = blendHexColors(pal.rock || 0x3f3f46, sky.getHex(), 0.58);
                this.horizonGroup.children[0].material.color.setHex(horHex);
            }
        }
        if (this.cloudGroup) {
            this.cloudGroup.visible = !isDungeon;
            const cMat = this.cloudGroup.userData?.cloudMat;
            if (!isDungeon && cMat && cMat.color && typeof cMat.color.setHex === 'function') {
                let cHex = darkness > 0.45 ? 0x334155 : (darkness > 0.15 ? 0xfdba74 : 0xfffbeb);
                if (weatherStatus?.kind === 'radstorm') cHex = 0x84cc16;
                else if (weatherStatus?.kind === 'sandstorm') cHex = 0xd97706;
                cMat.color.setHex(cHex);
                cMat.opacity = weatherStatus?.kind === 'rain' ? 0.88 : (darkness > 0.45 ? 0.55 : 0.78);
            }
        }
        if (this.playerFillLight) {
            const fillCol = isDungeon ? (dTheme ? dTheme.wallAccent : 0x39ff14) : 0x86efac;
            if (this.playerFillLight.color && typeof this.playerFillLight.color.setHex === 'function') {
                this.playerFillLight.color.setHex(fillCol);
            }
            this.playerFillLight.intensity = isDungeon ? 1.15 : Math.max(0, darkness * 1.1);
        }
        if (this.mistPts && this.mistPts.material) {
            const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
            const bStr = String(st?.currentBiome || '');
            const wxKind = weatherStatus?.kind || 'clear';
            const showMist = particlesOn && (isDungeon || bStr === 'swamp' || bStr === 'jungle' || bStr === 'glowing_sea' || wxKind !== 'clear');
            this.mistPts.visible = showMist;
            if (showMist && this.mistPts.material.color && typeof this.mistPts.material.color.setHex === 'function') {
                const mCol = wxKind === 'radstorm' ? 0x84cc16
                    : (wxKind === 'sandstorm' ? 0xfbbf24
                    : (isDungeon ? (dTheme ? dTheme.wallAccent : 0x6ee7b7)
                    : (bStr === 'swamp' || bStr === 'glowing_sea' ? 0x84cc16 : 0xa7f3d0)));
                this.mistPts.material.color.setHex(mCol);
                this.mistPts.material.opacity = wxKind === 'radstorm' || wxKind === 'sandstorm' ? 0.24 : (isDungeon ? 0.16 : 0.13);
            }
        }
        const wxK = weatherStatus?.kind || 'clear';
        TERRAIN_DETAIL_UNIFORMS.uIsDungeon.value = isDungeon ? 1.0 : 0.0;
        TERRAIN_DETAIL_UNIFORMS.uRainWetness.value = isDungeon ? 0.0 : (wxK === 'rain' ? 1.0 : (wxK === 'radstorm' ? 0.45 : 0.0));
        FOLIAGE_WIND_UNIFORMS.uWindStrength.value = isDungeon ? 0.008 : (wxK === 'radstorm' || wxK === 'sandstorm' || wxK === 'rain' ? 0.11 : 0.042);
        if (this._sharedMat?.road) {
            this._sharedMat.road.roughness = isDungeon ? 0.88 : (wxK === 'rain' ? 0.28 : (wxK === 'radstorm' ? 0.56 : 0.90));
        }
        if (this.skyDome) {
            this.skyDome.visible = !isDungeon;
            if (!isDungeon) {
                const topHex = blendHexColors(sky.getHex(), darkness > 0.45 ? 0x020617 : 0x0c241c, 0.48);
                SKY_DOME_UNIFORMS.uTopColor.value.setHex(topHex);
                SKY_DOME_UNIFORMS.uHorizonColor.value.copy(sky);
                const sunColHex = wxK === 'radstorm' ? 0x84cc16 : (wxK === 'sandstorm' ? 0xf59e0b : (darkness > 0.45 ? 0x4ade80 : (darkness > 0.16 ? 0xfb923c : 0xfef08a)));
                SKY_DOME_UNIFORMS.uSunColor.value.setHex(sunColHex);
                const arc = (phase - 0.5) * Math.PI * 1.15;
                SKY_DOME_UNIFORMS.uSunDir.value.set(Math.sin(arc) * 0.72, Math.max(0.18, Math.cos(arc) * 0.75), -0.68).normalize();
                SKY_DOME_UNIFORMS.uSunGlow.value = wxK === 'rain' ? 0.22 : (darkness > 0.45 ? 0.34 : 0.58);
                SKY_DOME_UNIFORMS.uAuroraMix.value = wxK === 'radstorm' ? 0.72 : (darkness > 0.45 ? 0.46 : 0.0);
            }
        }
        if (this.lightShaftGroup) {
            const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
            const bStr = String(st?.currentBiome || '');
            const showShafts = particlesOn && (isDungeon || (darkness < 0.35 && (bStr === 'forest' || bStr === 'jungle' || bStr === 'swamp' || bStr === 'wasteland')));
            this.lightShaftGroup.visible = showShafts;
            const sMat = this.lightShaftGroup.userData?.shaftMat;
            if (showShafts && sMat) {
                if (sMat.color && typeof sMat.color.setHex === 'function') {
                    sMat.color.setHex(isDungeon ? (dTheme ? dTheme.wallAccent : 0x39ff14) : 0xfef08a);
                }
                sMat.opacity = isDungeon ? 0.065 : Math.max(0.02, (0.38 - darkness) * 0.14);
            }
        }
        if (this.sunLight) {
            this.sunLight.intensity = dTheme ? dTheme.sunInt : (1.35 - darkness * 1.15);
            const mw = game.MAP_W || 50;
            const mh = game.MAP_H || 50;
            const pFocusX = st?.player ? Math.round((st.player.x - mw / 2 + 0.5) * 2) * 0.5 : 0;
            const pFocusZ = st?.player ? Math.round((st.player.y - mh / 2 + 0.5) * 2) * 0.5 : 0;
            if (this.sunLight.target && this.sunLight.target.position && typeof this.sunLight.target.position.set === 'function') {
                this.sunLight.target.position.set(pFocusX, 0, pFocusZ);
                if (typeof this.sunLight.target.updateMatrixWorld === 'function') this.sunLight.target.updateMatrixWorld();
            }
            if (this.sunLight.shadow && this.sunLight.shadow.camera) {
                const targetSc = isDungeon ? 15 : 28;
                if (this.sunLight.shadow.camera.right !== targetSc) {
                    this.sunLight.shadow.camera.left = -targetSc;
                    this.sunLight.shadow.camera.right = targetSc;
                    this.sunLight.shadow.camera.top = targetSc;
                    this.sunLight.shadow.camera.bottom = -targetSc;
                    if (typeof this.sunLight.shadow.camera.updateProjectionMatrix === 'function') {
                        this.sunLight.shadow.camera.updateProjectionMatrix();
                    }
                }
            }
            if (!isDungeon && this.sunLight.position && typeof this.sunLight.position.set === 'function') {
                // Tageszeit-wandernder Sonnenbogen relativ zum Spieler für scharfe, flimmerfreie Schatten
                const sunAng = (phase - 0.5) * Math.PI * 1.15;
                this.sunLight.position.set(
                    pFocusX + Math.sin(sunAng) * 42,
                    Math.max(12, Math.cos(sunAng) * 32),
                    pFocusZ + 14
                );
            } else if (isDungeon && this.sunLight.position && typeof this.sunLight.position.set === 'function') {
                this.sunLight.position.set(pFocusX - 8, 22, pFocusZ - 6);
            }
        }
        if (this.flashlight) this.flashlight.intensity = (isDungeon || darkness > 0.12) ? (Math.max(0.55, darkness) * 4.4) : 0;
        if (this.starField && this.starField.material) {
            const starAlpha = (!isDungeon && darkness > 0.25) ? Math.min(0.85, (darkness - 0.25) * 1.4) : 0;
            this.starField.material.opacity = starAlpha;
            this.starField.visible = starAlpha > 0.02;
        }
        if (this.celestialGroup) {
            if (isDungeon) {
                this.celestialGroup.visible = false;
            } else {
                this.celestialGroup.visible = true;
                const arcAng = (phase - 0.5) * Math.PI * 1.15;
                this.celestialGroup.position.set(Math.sin(arcAng) * 26, Math.max(10, Math.cos(arcAng) * 24), -24);
                const isNight = darkness > 0.42;
                if (this.celestialCore && this.celestialCore.material && typeof this.celestialCore.material.color?.setHex === 'function') {
                    this.celestialCore.material.color.setHex(isNight ? 0x86efac : 0xfef08a);
                }
                if (this.celestialHalo && this.celestialHalo.material) {
                    if (typeof this.celestialHalo.material.color?.setHex === 'function') {
                        this.celestialHalo.material.color.setHex(isNight ? 0x39ff14 : 0xfde047);
                    }
                    this.celestialHalo.material.opacity = isNight ? 0.36 : 0.25;
                }
                if (this.celestialOuterGlow && this.celestialOuterGlow.material) {
                    if (typeof this.celestialOuterGlow.material.color?.setHex === 'function') {
                        this.celestialOuterGlow.material.color.setHex(isNight ? 0x22c55e : 0xf59e0b);
                    }
                    this.celestialOuterGlow.material.opacity = isNight ? 0.22 : 0.18;
                }
            }
        }
    }

    _drawMinimapRadar(game, timeMs) {
        if (!this.radarCtx || !this.radarCanvas || typeof game.drawSectorRadar !== 'function') return;
        const r = this.radarCtx;
        r.clearRect(0, 0, this.radarCanvas.width, this.radarCanvas.height);
        const fakeViewW = 700;
        const dprScale = (this.radarCanvas.width || 76) / 76;
        const prevRect = game._lastRadarRect;
        r.save();
        if (dprScale !== 1 && typeof r.scale === 'function') r.scale(dprScale, dprScale);
        r.translate(-(fakeViewW - 76 - 14), -36);
        try {
            game.drawSectorRadar(r, fakeViewW, 400, timeMs, { cameraYaw: this.orbit.yaw });
        } catch (_) {}
        r.restore();
        game._lastRadarRect = prevRect;
    }

    _syncPathPreview(game, timeMs) {
        if (!this.pathGroup) return;
        const st = game && game.state;
        if (!st || !st.currentMap || !st.player) return;

        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = st.currentMap;
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const activePath = (typeof window !== 'undefined' && Array.isArray(window.__pipMapPath) && window.__pipMapPath.length > 0)
            ? window.__pipMapPath
            : null;
        let path = activePath;
        let isActiveWalk = Boolean(activePath);

        if (!path && this._hoverPathTile && !st.inDialog && typeof UI !== 'undefined' && typeof UI._findSectorPath === 'function') {
            if (this._hoverPathTile.x !== st.player.x || this._hoverPathTile.y !== st.player.y) {
                const preview = UI._findSectorPath(st.player.x, st.player.y, this._hoverPathTile.x, this._hoverPathTile.y);
                if (Array.isArray(preview) && preview.length > 0 && preview.length <= 42) {
                    path = preview;
                }
            }
        }

        const sig = path
            ? `${isActiveWalk ? 'A' : 'H'}:${st.player.x},${st.player.y}>${path.map(p => `${p.x},${p.y}`).join(';')}`
            : '';

        if (sig !== this._lastPathSig) {
            this._lastPathSig = sig;
            this._clearGroup(this.pathGroup);
            if (path && path.length > 0) {
                const dotCol = isActiveWalk ? 0x39ff14 : 0x22d3ee;
                const dotMat = new THREE.MeshBasicMaterial({
                    color: dotCol,
                    transparent: true,
                    opacity: isActiveWalk ? 0.9 : 0.65
                });
                const dotGeo = new THREE.OctahedronGeometry(isActiveWalk ? 0.11 : 0.085, 0);
                for (let i = 0; i < path.length; i++) {
                    const pt = path[i];
                    const row = map[pt.y];
                    const ch = row ? row[pt.x] : '.';
                    const sampledY = this._sampleTerrainHeight(pt.x + 0.5, pt.y + 0.5, game);
                    const rawTileY = this._getTileElevationY(ch, isDungeon);
                    const y = Math.max(sampledY, rawTileY * 0.72) + 0.16;
                    const wx = pt.x - mw / 2 + 0.5;
                    const wz = pt.y - mh / 2 + 0.5;
                    const marker = new THREE.Mesh(dotGeo, dotMat);
                    marker.position.set(wx, y, wz);
                    marker.userData.baseY = y;
                    marker.userData.stepIdx = i;
                    this.pathGroup.add(marker);
                }
            }
        }

        if (this.pathGroup.children.length > 0) {
            for (const ch of this.pathGroup.children) {
                const idx = ch.userData.stepIdx || 0;
                const baseY = ch.userData.baseY ?? 0.18;
                ch.position.y = baseY + Math.sin(timeMs * 0.008 - idx * 0.45) * 0.04;
                ch.rotation.y = timeMs * 0.003 + idx * 0.3;
            }
        }
    }

    sync(game, visualPos, timePhase, weatherStatus) {
        if (!this.isMounted() || !this.renderer || !this.scene || !this.camera) return false;
        const st = game.state;
        if (!st || !st.currentMap || !st.player) return false;

        const timeMs = Date.now();
        const sig = this._computeStaticSignature(game);
        if (sig !== this.lastStaticSig) {
            this.lastStaticSig = sig;
            this._buildStaticTerrain(game);
        }

        this._syncDynamicEntities(game);
        this._syncPathPreview(game, timeMs);
        this._syncWeatherParticles(weatherStatus, timeMs, st.currentBiome, (st.dungeonLevel || 0) > 0);
        this._updateAtmosphere(game, timePhase, weatherStatus);

        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = st.currentMap;
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const vx = (visualPos && typeof visualPos.x === 'number') ? visualPos.x : st.player.x;
        const vy = (visualPos && typeof visualPos.y === 'number') ? visualPos.y : st.player.y;
        const wx = vx - mw / 2 + 0.5;
        const wz = vy - mh / 2 + 0.5;
        const pxInt = Math.max(0, Math.min(mw - 1, Math.round(vx)));
        const pyInt = Math.max(0, Math.min(mh - 1, Math.round(vy)));
        const curTile = map[pyInt] ? map[pyInt][pxInt] : '.';
        const playerLift = this._sampleTerrainHeight(vx + 0.5, vy + 0.5, game);
        const isMoving = Math.abs(vx - st.player.x) > 0.02 || Math.abs(vy - st.player.y) > 0.02
            || (this.lastPlayerPos.x !== null && (Math.abs(this.lastPlayerPos.x - vx) > 0.03 || Math.abs(this.lastPlayerPos.y - vy) > 0.03));
        this.lastPlayerPos.x = vx;
        this.lastPlayerPos.y = vy;
        this._updateStepDust(wx, playerLift, wz, isMoving, curTile, st.currentBiome);
        this._updateAmbientSparks(timeMs);
        this._updateRainSplashes(wx, playerLift, wz, weatherStatus, isDungeon, timeMs);

        if (this.targetPulseRing) {
            const tp = this.targetPulseState;
            if (tp && timeMs < tp.until && (Math.abs(tp.x - st.player.x) + Math.abs(tp.y - st.player.y) > 0)) {
                const tpLift = this._sampleTerrainHeight(tp.x + 0.5, tp.y + 0.5, game) + 0.08;
                this.targetPulseRing.position.set(tp.x - mw / 2 + 0.5, tpLift, tp.y - mh / 2 + 0.5);
                const leftFrac = Math.max(0, (tp.until - timeMs) / 2000);
                const pulseScale = 0.8 + Math.sin(timeMs * 0.015) * 0.25;
                this.targetPulseRing.scale.set(pulseScale, pulseScale, 1);
                if (this.targetPulseRing.material) this.targetPulseRing.material.opacity = 0.35 + leftFrac * 0.55;
                this.targetPulseRing.visible = true;
            } else {
                this.targetPulseRing.visible = false;
                if (tp && (timeMs >= tp.until || (tp.x === st.player.x && tp.y === st.player.y))) {
                    this.targetPulseState = null;
                }
            }
        }

        if (this.wadeRing) {
            if (curTile === '~' && !isDungeon) {
                this.wadeRing.visible = true;
                this.wadeRing.position.set(wx, -0.05, wz);
                const s = 1 + Math.sin(timeMs * 0.008) * 0.16;
                this.wadeRing.scale.set(s, s, 1);
            } else {
                this.wadeRing.visible = false;
            }
        }

        if (this.navArrowGroup) {
            const navInfo = (typeof Navigation !== 'undefined' && typeof Navigation.richtung === 'function') ? Navigation.richtung() : null;
            const navArrived = (typeof Navigation !== 'undefined' && typeof Navigation.angekommen === 'function') ? Navigation.angekommen() : false;
            if (navInfo && !navArrived) {
                const radWorld = navInfo.grad * Math.PI / 180;
                const dirX = Math.sin(radWorld);
                const dirZ = -Math.cos(radWorld);
                this.navArrowGroup.visible = true;
                this.navArrowGroup.position.set(
                    wx + dirX * 0.95,
                    playerLift + 0.30 + Math.sin(timeMs * 0.006) * 0.04,
                    wz + dirZ * 0.95
                );
                this.navArrowGroup.rotation.y = -radWorld;
            } else {
                this.navArrowGroup.visible = false;
            }
        }

        if (this._lastNavYaw === null || Math.abs(this._lastNavYaw - this.orbit.yaw) > 0.025) {
            this._lastNavYaw = this.orbit.yaw;
            if (typeof Navigation !== 'undefined' && typeof Navigation.aktualisiere === 'function') {
                Navigation.aktualisiere();
            }
        }

        const bob = isMoving ? Math.abs(Math.sin(timeMs * 0.015)) * 0.07 : Math.sin(timeMs * 0.003) * 0.015;

        if (this.playerGroup) {
            this.playerGroup.position.set(wx, playerLift + bob, wz);
            this.playerGroup.rotation.y = -(st.player.rot || 0);
            if (this.playerGroup.userData.contactShadow) {
                this.playerGroup.userData.contactShadow.position.y = 0.025 - bob;
            }
            if (this.playerGroup.userData.legL && this.playerGroup.userData.legR) {
                const swing = isMoving ? Math.sin(timeMs * 0.02) * 0.55 : 0;
                this.playerGroup.userData.legL.rotation.x = swing;
                this.playerGroup.userData.legR.rotation.x = -swing;
            }
            if (this.playerGroup.userData.armL && this.playerGroup.userData.armR) {
                const armSwing = isMoving ? Math.sin(timeMs * 0.02) * 0.32 : Math.sin(timeMs * 0.0028) * 0.04;
                this.playerGroup.userData.armL.rotation.x = isMoving ? -armSwing : (-0.08 + armSwing);
                this.playerGroup.userData.armR.rotation.x = isMoving ? (armSwing * 0.5) : (-0.05 - armSwing * 0.6);
            }
        }

        if (this.entityCache.companions.length) {
            const c = this.entityCache.companions[0];
            const hoverY = c.userData.isBot
                ? Math.sin(timeMs * 0.005) * 0.08
                : (isMoving ? Math.abs(Math.sin(timeMs * 0.015 + 0.8)) * 0.05 : Math.sin(timeMs * 0.003 + 0.5) * 0.012);
            const compLift = this._sampleTerrainHeight(vx - 0.05, vy + 0.95, game);
            c.position.set(wx - 0.55, compLift + hoverY, wz + 0.45);
            c.rotation.y = -(st.player.rot || 0);
            if (c.userData.isBot) {
                c.rotation.x = isMoving ? -0.14 : Math.sin(timeMs * 0.0025) * 0.04;
                if (c.userData.thruster) {
                    const ts = 0.92 + Math.sin(timeMs * 0.018) * 0.14;
                    c.userData.thruster.scale.set(ts, ts, 1);
                }
            } else {
                c.rotation.x = 0;
                if (c.userData.legL && c.userData.legR) {
                    const cSwing = isMoving ? Math.sin(timeMs * 0.02 + 0.7) * 0.50 : 0;
                    c.userData.legL.rotation.x = cSwing;
                    c.userData.legR.rotation.x = -cSwing;
                }
                if (c.userData.armL && c.userData.armR) {
                    const ca = isMoving ? Math.sin(timeMs * 0.02 + 0.7) * 0.18 : Math.sin(timeMs * 0.0026) * 0.035;
                    c.userData.armL.rotation.x = ca;
                    c.userData.armR.rotation.x = -ca * 0.6;
                }
                if (Array.isArray(c.userData.quadLegs)) {
                    const trotAmp = isMoving ? 0.46 : 0;
                    for (const ql of c.userData.quadLegs) {
                        ql.pivot.rotation.x = Math.sin(timeMs * 0.022 + ql.phase) * trotAmp;
                    }
                }
            }
            if (c.userData.tail) {
                c.userData.tail.rotation.y = Math.sin(timeMs * (isMoving ? 0.022 : 0.014)) * 0.45;
            }
        }

        if (Array.isArray(this.entityCache.wanderers) && this.entityCache.wanderers.length) {
            for (const wa of this.entityCache.wanderers) {
                const dx = wx - wa.x;
                const dz = wz - wa.z;
                const dSq = dx * dx + dz * dz;
                const breath = Math.sin(timeMs * 0.0026 + wa.phase) * 0.015;
                wa.group.position.y = wa.baseY + breath;
                wa.group.rotation.y = dSq < 25
                    ? Math.atan2(-dx, -dz)
                    : Math.sin(timeMs * 0.0007 + wa.phase) * 0.65;
                const ud = wa.group.userData;
                if (ud.armL) ud.armL.rotation.x = Math.sin(timeMs * 0.0022 + wa.phase) * 0.06;
                if (ud.armR) ud.armR.rotation.x = -Math.sin(timeMs * 0.0022 + wa.phase) * 0.05;
                if (ud.head) ud.head.rotation.y = Math.sin(timeMs * 0.0014 + wa.phase) * (dSq < 25 ? 0.08 : 0.25);
                if (ud.lantern && ud.lantern.material && typeof ud.lantern.material.emissiveIntensity === 'number') {
                    ud.lantern.material.emissiveIntensity = 1.3 + Math.sin(timeMs * 0.007 + wa.phase) * 0.35;
                }
            }
        }

        if (this.flashlight && this.flashTarget) {
            const pRot = st.player.rot || 0;
            this.flashlight.position.set(wx, playerLift + 0.9, wz);
            this.flashTarget.position.set(wx + Math.sin(pRot) * 6, playerLift, wz - Math.cos(pRot) * 6);
            this.flashTarget.updateMatrixWorld();
            if (this.flashConeMesh) {
                const flashOn = this.flashlight.intensity > 0.05;
                this.flashConeMesh.visible = flashOn;
                if (flashOn) {
                    this.flashConeMesh.position.set(wx, playerLift + 0.12, wz);
                    this.flashConeMesh.rotation.y = -pRot;
                }
                if (this.flashVolCone) {
                    this.flashVolCone.visible = flashOn;
                    if (flashOn) {
                        this.flashVolCone.position.set(wx, playerLift + 0.85, wz);
                        this.flashVolCone.rotation.set(0.10, -pRot, 0);
                    }
                }
            }
        }
        if (this.lightShaftGroup && this.lightShaftGroup.visible) {
            this.lightShaftGroup.position.set(wx, playerLift, wz);
        }

        if (this.waterMesh && this.entityCache.animatedWaterBase.length) {
            const d = new THREE.Object3D();
            for (const w of this.entityCache.animatedWaterBase) {
                const wave = Math.sin(timeMs * 0.0028 + w.x * 0.7 + w.z * 0.5) * 0.025;
                d.position.set(w.x, w.baseY + wave, w.z);
                d.scale.set(1, 0.45, 1);
                d.updateMatrix();
                this.waterMesh.setMatrixAt(w.i, d.matrix);
            }
            this.waterMesh.instanceMatrix.needsUpdate = true;
            if (this._sharedMat?.water?.map?.offset) {
                this._sharedMat.water.map.offset.x = (timeMs * 0.00018) % 1;
                this._sharedMat.water.map.offset.y = (timeMs * 0.00011) % 1;
            }
        }
        for (const tl of this.entityCache.towerLights) {
            tl.mesh.rotation.y = timeMs * 0.002 + tl.phase;
            tl.mesh.position.y = tl.baseY + Math.sin(timeMs * 0.004 + tl.phase) * 0.06;
            if (tl.mesh.material && typeof tl.mesh.material.emissiveIntensity === 'number') {
                tl.mesh.material.emissiveIntensity = 1.15 + Math.sin(timeMs * 0.009 + tl.phase * 2.3) * 0.45;
            }
        }
        for (const ro of this.entityCache.radOrbs) {
            const s = 1 + Math.sin(timeMs * 0.0025 + ro.phase) * 0.08;
            ro.mesh.scale.set(ro.baseScale * 1.5 * s, ro.baseScale * 0.75 * s, ro.baseScale * 1.5 * s);
            ro.mesh.rotation.y = timeMs * 0.0005;
            if (ro.ring) {
                const rs = 1 + Math.sin(timeMs * 0.003 + ro.phase) * 0.06;
                ro.ring.scale.set(rs, rs, 1);
            }
            if (Array.isArray(ro.spores)) {
                ro.spores.forEach((sm, idx) => {
                    const ang = timeMs * 0.0018 + ro.phase + (idx * Math.PI * 2) / ro.spores.length;
                    const rad = ro.baseScale * 0.55;
                    sm.position.set(Math.cos(ang) * rad, 0.48 + Math.sin(timeMs * 0.004 + idx * 1.7) * 0.22, Math.sin(ang) * rad);
                    sm.rotation.y = ang * 1.5;
                });
            }
        }
        for (const fl of this.entityCache.campFlames) {
            fl.scale.setScalar(0.85 + Math.sin(timeMs * 0.015) * 0.25);
            fl.rotation.y = timeMs * 0.004;
        }
        if (this.campLight && this.campLight.intensity > 0) {
            this.campLight.intensity = 2.1 + Math.sin(timeMs * 0.018) * 0.45;
        }
        const pRot3d = st.player.rot || 0;
        const pDirX = Math.sin(pRot3d);
        const pDirZ = -Math.cos(pRot3d);
        for (const mo of this.entityCache.monsters) {
            const tx = Number.isFinite(mo.targetX) ? mo.targetX : mo.x;
            const tz = Number.isFinite(mo.targetZ) ? mo.targetZ : mo.z;
            if (!Number.isFinite(mo.curX)) mo.curX = tx;
            if (!Number.isFinite(mo.curZ)) mo.curZ = tz;
            if (!Number.isFinite(mo.curY)) mo.curY = mo.baseY;
            mo.curX += (tx - mo.curX) * 0.18;
            mo.curZ += (tz - mo.curZ) * 0.18;
            if (Math.abs(tx - mo.curX) < 0.01) mo.curX = tx;
            if (Math.abs(tz - mo.curZ) < 0.01) mo.curZ = tz;
            const liveGroundY = this._sampleTerrainHeight(mo.curX + mw / 2, mo.curZ + mh / 2, game);
            mo.curY += (liveGroundY - mo.curY) * 0.25;
            if (mo.uid) this._monsterVisualPos.set(mo.uid, { x: mo.curX, z: mo.curZ });

            const dx = wx - mo.curX;
            const dz = wz - mo.curZ;
            const distSq = dx * dx + dz * dz;
            const dist = Math.sqrt(distSq);
            const inBeam = dist <= 11 && (((-dx) * pDirX + (-dz) * pDirZ) / Math.max(0.1, dist)) >= Math.cos(Math.PI / 3.2);
            const alert = Boolean(mo.alerted) || distSq < 20.25;
            const isMoving = Math.hypot(tx - mo.curX, tz - mo.curZ) > 0.03;
            const bobAmp = isMoving ? 0.08 : (alert ? 0.065 : 0.035);
            const bobSpeed = isMoving ? 0.016 : (alert ? 0.0085 : 0.0038);
            mo.group.position.set(
                mo.curX,
                mo.curY + Math.abs(Math.sin(timeMs * bobSpeed + mo.phase)) * bobAmp,
                mo.curZ
            );
            if (mo.threatRing) {
                const p = 0.92 + Math.sin(timeMs * (alert ? 0.01 : 0.004) + mo.phase) * 0.16;
                mo.threatRing.scale.set(p, p, 1);
                if (mo.threatRing.material) mo.threatRing.material.opacity = (alert || inBeam) ? 0.9 : 0.5;
            }
            if (mo.sightPip) {
                const darkMask = !isDungeon && this._lastDarkness > 0.35;
                mo.sightPip.visible = alert || inBeam || (!darkMask && distSq < 49);
                mo.sightPip.rotation.y = timeMs * (alert ? 0.009 : 0.004) + mo.phase;
                mo.sightPip.position.y = 1.30 + Math.sin(timeMs * (alert ? 0.011 : 0.006) + mo.phase) * (alert ? 0.11 : 0.07);
                const ps = alert ? (1.15 + Math.sin(timeMs * 0.015 + mo.phase) * 0.2) : 0.85;
                mo.sightPip.scale.setScalar(ps);
            }
            if (mo.alertBadge) {
                const showAlert = Boolean(mo.alerted);
                mo.alertBadge.visible = showAlert;
                if (showAlert) {
                    mo.alertBadge.position.y = 1.50 + Math.abs(Math.sin(timeMs * 0.014 + mo.phase)) * 0.16;
                    mo.alertBadge.rotation.y = timeMs * 0.006 + mo.phase;
                }
            }
            const targetYaw = (alert || distSq < 25)
                ? Math.atan2(-dx, -dz)
                : (typeof mo.rot === 'number' ? -mo.rot : Math.sin(timeMs * 0.0008 + mo.phase) * 0.55);
            mo.group.rotation.y = targetYaw;
            const stride = (isMoving || alert) ? Math.sin(timeMs * (alert ? 0.018 : 0.011) + mo.phase) : 0;
            const ud = mo.group.userData;
            if (Array.isArray(ud.quadLegs) && ud.quadLegs.length > 0) {
                const amp = (isMoving || alert) ? (alert ? 0.56 : 0.42) : 0.06;
                const spd = isMoving ? (alert ? 0.019 : 0.013) : 0.0045;
                for (const ql of ud.quadLegs) {
                    if (ql?.pivot) ql.pivot.rotation.x = Math.sin(timeMs * spd + mo.phase + (ql.phase || 0)) * amp;
                }
            } else if (ud.legL && ud.legR) {
                ud.legL.rotation.x = stride * 0.52;
                ud.legR.rotation.x = -stride * 0.52;
            }
            if (ud.armL && ud.armR) {
                if (alert && ud.weaponGroup) {
                    ud.armL.rotation.x = -stride * 0.28;
                    ud.armR.rotation.x = -0.55 + Math.sin(timeMs * 0.014 + mo.phase) * 0.16;
                } else {
                    ud.armL.rotation.x = -stride * 0.38;
                    ud.armR.rotation.x = stride * 0.38;
                }
            }
            if (ud.tail) {
                ud.tail.rotation.y = Math.sin(timeMs * (alert ? 0.012 : 0.005) + mo.phase) * 0.35;
            }
            if (ud.wingL && ud.wingR) {
                const flap = Math.sin(timeMs * (alert ? 0.035 : 0.022) + mo.phase) * 0.45;
                const baseL = ud.wingL.userData?.baseRotZ ?? 0;
                const baseR = ud.wingR.userData?.baseRotZ ?? 0;
                ud.wingL.rotation.z = baseL + flap;
                ud.wingR.rotation.z = baseR - flap;
            }
        }
        for (const ab of this.entityCache.ambientBugs) {
            const t = timeMs * 0.003 + ab.phase;
            const rad = ab.flyer ? 0.35 : 0.22;
            const nx = ab.cx + Math.cos(t) * rad;
            const nz = ab.cz + Math.sin(t * 1.3) * rad;
            const ny = ab.cy + (ab.flyer ? Math.sin(t * 3.1) * 0.14 : 0);
            ab.mesh.position.set(nx, ny, nz);
            ab.mesh.rotation.y = -t;
        }
        if (this.entityCache.cityRings) {
            for (const cr of this.entityCache.cityRings) {
                if (cr.gem) {
                    cr.gem.rotation.y = timeMs * 0.0025 + cr.phase;
                    cr.gem.position.y = cr.baseY + Math.sin(timeMs * 0.004 + cr.phase) * 0.1;
                }
                if (cr.ring) {
                    const pulse = 1 + Math.sin(timeMs * 0.0045 + cr.phase) * 0.12;
                    cr.ring.scale.set(pulse, pulse, 1);
                }
            }
        }
        if (this.entityCache.cityRadars) {
            for (const dish of this.entityCache.cityRadars) {
                dish.rotation.y = timeMs * 0.0011;
            }
        }
        if (this.entityCache.dungeonPulses) {
            for (const dp of this.entityCache.dungeonPulses) {
                const s = 0.92 + Math.sin(timeMs * 0.0045 + dp.phase) * 0.14;
                dp.mesh.scale.y = (dp.mesh.geometry?.type === 'OctahedronGeometry' ? 1.55 : 1) * s;
                dp.mesh.rotation.y = timeMs * 0.0015 + dp.phase;
            }
        }
        if (this.entityCache.dungeonFlames) {
            for (const df of this.entityCache.dungeonFlames) {
                df.mesh.scale.setScalar(0.85 + Math.sin(timeMs * 0.016 + df.phase) * 0.25);
                df.mesh.rotation.y = timeMs * 0.005;
            }
        }
        if (this.playerFillLight) {
            this.playerFillLight.position.set(wx, playerLift + 1.15, wz);
        }
        if (this.cloudGroup && this.cloudGroup.visible) {
            this.cloudGroup.rotation.y = timeMs * 0.000035;
        }
        if (this.celestialOuterGlow && this.celestialGroup && this.celestialGroup.visible) {
            const cPulse = 0.94 + Math.sin(timeMs * 0.0022) * 0.12;
            this.celestialOuterGlow.scale.setScalar(cPulse);
        }
        if (this.mistPts && this.mistPts.visible && this.mistPts.geometry?.attributes?.position) {
            const mArr = this.mistPts.geometry.attributes.position.array;
            for (let i = 0; i < mArr.length; i += 3) {
                mArr[i] += 0.012 + Math.sin(timeMs * 0.001 + i) * 0.004;
                mArr[i + 2] += Math.cos(timeMs * 0.0009 + i) * 0.004;
                if (mArr[i] > 19) mArr[i] = -19;
            }
            this.mistPts.geometry.attributes.position.needsUpdate = true;
        }
        if (this.entityCache.waterGlints && this.entityCache.waterGlints.material) {
            this.entityCache.waterGlints.material.opacity = 0.42 + Math.sin(timeMs * 0.0055) * 0.26;
            this.entityCache.waterGlints.position.y = Math.sin(timeMs * 0.003) * 0.018;
        }
        if (this.entityCache.coopPings && this.entityCache.coopPings.length) {
            for (let i = 0; i < this.entityCache.coopPings.length; i++) {
                const cp = this.entityCache.coopPings[i];
                const pulse = 1 + Math.sin(timeMs * 0.0055 + i) * 0.18;
                if (cp.ring) cp.ring.scale.set(pulse, pulse, 1);
                if (cp.beacon) {
                    cp.beacon.rotation.y = timeMs * 0.003;
                    cp.beacon.position.y = 0.95 + Math.sin(timeMs * 0.006 + i) * 0.14;
                }
            }
        }

        // Phase 1C: Begegnungs- & Dialog-Kamera (sanfter Over-Shoulder-/Nah-Zoom)
        const wantDialogCam = Boolean(
            this.dialogCam.active ||
            (st.inDialog && st.view === 'map' && st._encounterTarget)
        );
        let camTargetX = wx;
        let camTargetZ = wz;
        let camYaw = this.orbit.yaw;
        let camPitch = this.orbit.pitch;
        let camDist = this.orbit.distance;

        if (wantDialogCam) {
            const tgt = (this.dialogCam.targetTx !== null && this.dialogCam.targetTy !== null)
                ? { x: this.dialogCam.targetTx, y: this.dialogCam.targetTy }
                : st._encounterTarget;
            if (tgt && typeof tgt.x === 'number' && typeof tgt.y === 'number') {
                const txWorld = tgt.x - mw / 2 + 0.5;
                const tzWorld = tgt.y - mh / 2 + 0.5;
                camTargetX = (wx + txWorld) * 0.5;
                camTargetZ = (wz + tzWorld) * 0.5;
                const dx = txWorld - wx;
                const dz = tzWorld - wz;
                if (dx * dx + dz * dz > 0.01) {
                    camYaw = Math.atan2(-dx, -dz) + 0.55;
                }
            }
            this.dialogCam.blend = Math.min(1, this.dialogCam.blend + 0.12);
            camPitch = this.orbit.pitch + (0.36 - this.orbit.pitch) * this.dialogCam.blend;
            camDist = this.orbit.distance + (4.4 - this.orbit.distance) * this.dialogCam.blend;
        } else {
            this.dialogCam.blend = Math.max(0, this.dialogCam.blend - 0.12);
            if (this.dialogCam.blend > 0.01) {
                camPitch = this.orbit.pitch + (0.36 - this.orbit.pitch) * this.dialogCam.blend;
                camDist = this.orbit.distance + (4.4 - this.orbit.distance) * this.dialogCam.blend;
            }
        }

        this.orbit.targetX += (camTargetX - this.orbit.targetX) * 0.16;
        this.orbit.targetZ += (camTargetZ - this.orbit.targetZ) * 0.16;
        const effYaw = wantDialogCam
            ? (this.orbit.yaw + (camYaw - this.orbit.yaw) * this.dialogCam.blend * 0.35)
            : this.orbit.yaw;
        const horiz = Math.cos(camPitch) * camDist;
        const vert = Math.sin(camPitch) * camDist;
        this.camera.position.set(
            this.orbit.targetX + Math.sin(effYaw) * horiz,
            playerLift + vert,
            this.orbit.targetZ + Math.cos(effYaw) * horiz
        );
        this.camera.lookAt(this.orbit.targetX, playerLift + (wantDialogCam ? 0.52 : 0.35), this.orbit.targetZ);

        WATER_SHADER_TIME.value = timeMs * 0.001;
        FOLIAGE_WIND_UNIFORMS.uTime.value = timeMs * 0.001;
        SKY_DOME_UNIFORMS.uTime.value = timeMs * 0.001;
        if (Array.isArray(this.localLightPool) && this.localLightPool.length > 0) {
            const needLocal = isDungeon || (this._lastDarkness || 0) > 0.14;
            if (!needLocal) {
                for (const pl of this.localLightPool) pl.intensity = 0;
            } else {
                const cands = [];
                if (!isDungeon && Array.isArray(this.entityCache.streetLamps)) {
                    for (const sl of this.entityCache.streetLamps) {
                        const d2 = (sl.x - wx) * (sl.x - wx) + (sl.z - wz) * (sl.z - wz);
                        if (d2 < 196) cands.push({ x: sl.x, y: sl.y, z: sl.z, d2, col: 0xfef08a, baseInt: 2.1 });
                    }
                }
                if (isDungeon && Array.isArray(this.entityCache.dungeonFlames)) {
                    for (const df of this.entityCache.dungeonFlames) {
                        const fx = df.mesh?.position?.x ?? 0;
                        const fz = df.mesh?.position?.z ?? 0;
                        const d2 = (fx - wx) * (fx - wx) + (fz - wz) * (fz - wz);
                        if (d2 < 196) cands.push({ x: fx, y: (df.baseY ?? 0.5) + 0.3, z: fz, d2, col: 0xf97316, baseInt: 2.3 });
                    }
                }
                if (cands.length > 1) cands.sort((a, b) => a.d2 - b.d2);
                for (let k = 0; k < this.localLightPool.length; k++) {
                    const pl = this.localLightPool[k];
                    const c = cands[k];
                    if (c) {
                        if (pl.color && typeof pl.color.setHex === 'function') pl.color.setHex(c.col);
                        if (pl.position && typeof pl.position.set === 'function') pl.position.set(c.x, c.y, c.z);
                        pl.intensity = c.baseInt + Math.sin(timeMs * 0.009 + k * 2.1) * 0.25;
                    } else {
                        pl.intensity = 0;
                    }
                }
            }
        }
        if (this.bloomComposer) {
            this.bloomComposer.render();
        } else {
            this.renderer.render(this.scene, this.camera);
        }
        this._drawMinimapRadar(game, timeMs);
        return true;
    }

    focusEncounter(tx, ty) {
        this.dialogCam.active = true;
        this.dialogCam.targetTx = Number.isFinite(tx) ? tx : null;
        this.dialogCam.targetTy = Number.isFinite(ty) ? ty : null;
        return true;
    }

    clearEncounterFocus() {
        this.dialogCam.active = false;
        this.dialogCam.targetTx = null;
        this.dialogCam.targetTy = null;
        return true;
    }

    // =========================================================================
    // DREHBARES 3D-PIP-BOY-WELTKARTEN-HOLOGRAMM (mit Bergen, Tälern & Flüssen)
    // =========================================================================

    mountWorldMap() {
        if (typeof document === 'undefined') return false;
        const stageHost = document.querySelector('.worldmap-stage');
        if (!stageHost) return false;
        if (this.holo.mounted && this.holo.container && this.holo.container.parentElement === stageHost) {
            this.holo.container.classList.remove('hidden');
            this.resizeWorldMap();
            return true;
        }

        this.unmountWorldMap();

        const container = document.createElement('div');
        container.id = 'worldmap-holo-stage';
        container.className = 'absolute inset-0 z-[5] overflow-hidden select-none bg-[#020a04]';

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false, preserveDrawingBuffer: true });
        } catch (err) {
            throw new Error('WorldMap WebGL init failed: ' + (err && err.message));
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping !== undefined) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;
        }
        renderer.domElement.id = 'worldmap-holo-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        container.appendChild(renderer.domElement);

        const tooltipEl = document.createElement('div');
        tooltipEl.id = 'worldmap-holo-tooltip';
        tooltipEl.className = 'hidden absolute top-11 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/85 border border-yellow-400/75 rounded text-[11px] font-mono text-yellow-200 pointer-events-none whitespace-nowrap';
        container.appendChild(tooltipEl);

        const hint = document.createElement('div');
        hint.className = 'hidden sm:flex items-center gap-2 absolute bottom-2 right-3 z-10 px-2.5 py-0.5 bg-black/80 border border-cyan-700/70 rounded text-[11px] font-mono text-cyan-300 pointer-events-none';
        hint.textContent = '3D-HOLOGRAMM · Ziehen: Drehen · Scrollen: Zoom · Klick: Ziel';
        container.appendChild(hint);

        stageHost.insertBefore(container, stageHost.querySelector('.worldmap-hud-tl'));

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x020a05);
        scene.fog = new THREE.FogExp2(0x020a05, 0.011);

        const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 220);

        const hemi = new THREE.HemisphereLight(0x86efac, 0x052e16, 1.1);
        scene.add(hemi);
        const dir = new THREE.DirectionalLight(0xdcfce7, 1.25);
        dir.position.set(-22, 32, -18);
        scene.add(dir);

        const rootGroup = new THREE.Group();
        const terrainGroup = new THREE.Group();
        const markerGroup = new THREE.Group();
        rootGroup.add(terrainGroup);
        rootGroup.add(markerGroup);
        scene.add(rootGroup);

        const hoverRing = new THREE.Mesh(
            new THREE.RingGeometry(1.1, 1.38, 4),
            new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
        );
        hoverRing.rotation.x = -Math.PI / 2;
        hoverRing.rotation.z = Math.PI / 4;
        hoverRing.visible = false;
        scene.add(hoverRing);

        // Holographischer Scan-Sweep-Balken + schwebende Telemetrie-Partikel
        const scanPlane = new THREE.Mesh(
            new THREE.BoxGeometry(31, 0.08, 0.45),
            new THREE.MeshBasicMaterial({
                color: 0x39ff14,
                transparent: true,
                opacity: 0.32,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        scanPlane.position.set(0, 2.2, 0);
        scene.add(scanPlane);

        const hdCount = 80;
        const hdPos = new Float32Array(hdCount * 3);
        for (let i = 0; i < hdCount; i++) {
            hdPos[i * 3] = (pseudoRand(i, 51) - 0.5) * 34;
            hdPos[i * 3 + 1] = 0.6 + pseudoRand(i, 53) * 7.5;
            hdPos[i * 3 + 2] = (pseudoRand(i, 59) - 0.5) * 34;
        }
        const hdGeo = new THREE.BufferGeometry();
        if (typeof hdGeo.setAttribute === 'function') {
            hdGeo.setAttribute('position', new THREE.BufferAttribute(hdPos, 3));
        }
        const holoDust = new THREE.Points(hdGeo, new THREE.PointsMaterial({
            color: 0x67e8f9,
            size: 0.16,
            transparent: true,
            opacity: 0.48,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        }));
        scene.add(holoDust);

        const holoEnv = getWastelandEnvMap(renderer, { isDungeon: true, darkness: 0.6 });
        if (holoEnv && 'environment' in scene) {
            scene.environment = holoEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.7;
        }
        const qHolo = resolveQualitySetting(this.qualityTier);
        const holoBloom = createBloomComposer(renderer, scene, camera, {
            width: container.clientWidth || 800,
            height: container.clientHeight || 600,
            threshold: 0.68,
            strength: qHolo.tier === 'high' ? 0.62 : 0.48,
            vignette: 0.28,
            enabled: qHolo.tier !== 'low'
        });

        this.holo.container = container;
        this.holo.renderer = renderer;
        this.holo.scene = scene;
        this.holo.camera = camera;
        this.holo.rootGroup = rootGroup;
        this.holo.terrainGroup = terrainGroup;
        this.holo.markerGroup = markerGroup;
        this.holo.hoverRing = hoverRing;
        this.holo.scanPlane = scanPlane;
        this.holo.holoDust = holoDust;
        this.holo.bloomComposer = holoBloom;
        this.holo.tooltipEl = tooltipEl;
        this.holo.lastSig = '';
        this.holo.mounted = true;

        this._bindWorldMapInput(renderer.domElement);
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('resize', this.holo.boundResize);
        }
        this.resizeWorldMap();
        this.centerWorldMapOnPlayer();
        this._startWorldMapLoop();
        return true;
    }

    unmountWorldMap() {
        if (this.holo.rafId && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(this.holo.rafId);
            this.holo.rafId = null;
        }
        if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('resize', this.holo.boundResize);
        }
        this.holo.mounted = false;
        this.holo.pointer.active.clear();
        this.holo.pointer.down = false;
        this.holo.pointer.dragging = false;
        if (this.holo.bloomComposer) {
            try { this.holo.bloomComposer.dispose(); } catch (_) {}
            this.holo.bloomComposer = null;
        }
        if (this.holo.renderer) {
            try { this.holo.renderer.dispose(); } catch (_) {}
            this.holo.renderer = null;
        }
        if (this.holo.container && this.holo.container.id === 'worldmap-holo-stage' && this.holo.container.parentElement) {
            this.holo.container.parentElement.removeChild(this.holo.container);
        }
        this.holo.container = null;
        this.holo.scene = null;
        this.holo.camera = null;
        this.holo.terrainGroup = null;
        this.holo.markerGroup = null;
        this.holo.tooltipEl = null;
        this.holo.terrainMesh = null;
        this.holo.playerBeacon = null;
        this.holo.caravanPin = null;
        this.holo.poiMeshes = [];
        this.holo.radCloudMeshes = [];
        this.holo.weatherBands = [];
        this.holo.scanPlane = null;
        this.holo.holoDust = null;
        this.holo.lastSig = '';
    }

    resizeWorldMap() {
        const h = this.holo;
        if (!h.renderer || !h.camera || !h.container) return;
        const w = h.container.clientWidth || 800;
        const ht = h.container.clientHeight || 600;
        if (w <= 0 || ht <= 0) return;
        h.camera.aspect = w / ht;
        h.camera.updateProjectionMatrix();
        h.renderer.setSize(w, ht, false);
        if (h.bloomComposer) h.bloomComposer.setSize(w, ht);
    }

    zoomWorldMap(factor) {
        const f = Number(factor) || 1;
        this.holo.orbit.distance = Math.max(12, Math.min(58, this.holo.orbit.distance / f));
        return this.holo.orbit.distance;
    }

    centerWorldMapOnPlayer() {
        const sec = (typeof Game !== 'undefined' && Game.state && Game.state.sector) ? Game.state.sector : { x: 4, y: 4 };
        const px = (typeof Game !== 'undefined' && Game.state && Game.state.player) ? Game.state.player.x : 25;
        const py = (typeof Game !== 'undefined' && Game.state && Game.state.player) ? Game.state.player.y : 25;
        const ww = (typeof Game !== 'undefined' && Game.WORLD_W) ? Game.WORLD_W : 10;
        const wh = (typeof Game !== 'undefined' && Game.WORLD_H) ? Game.WORLD_H : 10;
        const mw = (typeof Game !== 'undefined' && Game.MAP_W) ? Game.MAP_W : 50;
        const mh = (typeof Game !== 'undefined' && Game.MAP_H) ? Game.MAP_H : 50;
        const scale = 3.0;
        this.holo.orbit.targetX = ((sec.x + px / mw) - ww / 2) * scale;
        this.holo.orbit.targetZ = ((sec.y + py / mh) - wh / 2) * scale;
        this.holo.orbit.distance = 28;
    }

    _screenToWorldSector(clientX, clientY) {
        const h = this.holo;
        if (!h.renderer || !h.camera || typeof Game === 'undefined') return null;
        const rect = h.renderer.domElement.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const ndc = new THREE.Vector2(
            ((clientX - rect.left) / rect.width) * 2 - 1,
            -((clientY - rect.top) / rect.height) * 2 + 1
        );
        this.raycaster.setFromCamera(ndc, h.camera);
        if (h.terrainMesh && typeof this.raycaster.intersectObject === 'function') {
            const hits = this.raycaster.intersectObject(h.terrainMesh, false);
            if (hits && hits.length > 0) {
                const pt = hits[0].point;
                const ww = Game.WORLD_W || 10;
                const wh = Game.WORLD_H || 10;
                const sx = Math.floor(pt.x / 3.0 + ww / 2);
                const sy = Math.floor(pt.z / 3.0 + wh / 2);
                if (sx >= 0 && sx < ww && sy >= 0 && sy < wh) return { sx, sy, point: pt };
            }
        }
        const planeHit = new THREE.Vector3();
        if (!this.raycaster.ray.intersectPlane(this.groundPlane, planeHit)) return null;
        const ww = Game.WORLD_W || 10;
        const wh = Game.WORLD_H || 10;
        const sx = Math.floor(planeHit.x / 3.0 + ww / 2);
        const sy = Math.floor(planeHit.z / 3.0 + wh / 2);
        if (sx < 0 || sx >= ww || sy < 0 || sy >= wh) return null;
        return { sx, sy, point: planeHit };
    }

    _bindWorldMapInput(dom) {
        const h = this.holo;
        dom.addEventListener('wheel', (e) => {
            if (!this.isWorldMapMounted()) return;
            e.preventDefault();
            this.zoomWorldMap(e.deltaY < 0 ? 1.15 : 0.87);
        }, { passive: false });

        dom.addEventListener('pointerdown', (e) => {
            if (!this.isWorldMapMounted() || e.button === 2) return;
            h.pointer.active.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (h.pointer.active.size >= 2) {
                const pts = [...h.pointer.active.values()];
                h.pointer.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                h.pointer.dragging = true;
                return;
            }
            h.pointer.down = true;
            h.pointer.dragging = false;
            h.pointer.startX = e.clientX;
            h.pointer.startY = e.clientY;
            h.pointer.lastX = e.clientX;
            h.pointer.lastY = e.clientY;
        });

        dom.addEventListener('pointermove', (e) => {
            if (!this.isWorldMapMounted()) return;
            if (h.pointer.active.has(e.pointerId)) {
                h.pointer.active.set(e.pointerId, { x: e.clientX, y: e.clientY });
            }
            if (h.pointer.active.size >= 2) {
                const pts = [...h.pointer.active.values()];
                const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
                if (h.pointer.pinchDist > 0) {
                    const f = dist > h.pointer.pinchDist ? 1.04 : 0.96;
                    if (Math.abs(dist - h.pointer.pinchDist) > 1.5) this.zoomWorldMap(f);
                }
                h.pointer.pinchDist = dist;
                h.pointer.dragging = true;
                return;
            }
            if (h.pointer.down) {
                const dx = e.clientX - h.pointer.lastX;
                const dy = e.clientY - h.pointer.lastY;
                if (Math.hypot(e.clientX - h.pointer.startX, e.clientY - h.pointer.startY) > 5) {
                    h.pointer.dragging = true;
                }
                if (h.pointer.dragging) {
                    h.orbit.yaw -= dx * 0.008;
                    h.orbit.pitch = Math.max(0.28, Math.min(1.38, h.orbit.pitch + dy * 0.006));
                }
                h.pointer.lastX = e.clientX;
                h.pointer.lastY = e.clientY;
                return;
            }
            const hit = this._screenToWorldSector(e.clientX, e.clientY);
            if (!hit || !h.hoverRing) {
                if (h.hoverRing) h.hoverRing.visible = false;
                if (h.tooltipEl) h.tooltipEl.classList.add('hidden');
                return;
            }
            const ww = Game.WORLD_W || 10;
            const wh = Game.WORLD_H || 10;
            const elevY = hit.point ? hit.point.y : 0.4;
            h.hoverRing.position.set(
                (hit.sx + 0.5 - ww / 2) * 3.0,
                Math.max(0.25, elevY + 0.2),
                (hit.sy + 0.5 - wh / 2) * 3.0
            );
            h.hoverRing.visible = true;
            if (h.tooltipEl) {
                const wg = (typeof window !== 'undefined' && window.WorldGen) ? window.WorldGen : null;
                const biome = (wg && typeof wg.getSectorBiome === 'function') ? wg.getSectorBiome(hit.sx, hit.sy) : 'wasteland';
                const poi = (typeof UI !== 'undefined' && typeof UI.resolveWorldPoiAt === 'function') ? UI.resolveWorldPoiAt(hit.sx, hit.sy) : null;
                const meters = Math.max(0, Math.round(elevY * 180));
                h.tooltipEl.textContent = `[${hit.sx}, ${hit.sy}] · ${poi ? poi.name : biome.toUpperCase()} · ${meters} m`;
                h.tooltipEl.classList.remove('hidden');
            }
        });

        const endPointer = (e) => {
            h.pointer.active.delete(e.pointerId);
            if (h.pointer.active.size > 0) {
                h.pointer.pinchDist = 0;
                return;
            }
            if (!h.pointer.down) return;
            const wasDrag = h.pointer.dragging;
            h.pointer.down = false;
            h.pointer.dragging = false;
            h.pointer.pinchDist = 0;
            if (!wasDrag && e.type === 'pointerup') {
                const hit = this._screenToWorldSector(e.clientX, e.clientY);
                if (!hit) return;
                const hitPoi = (typeof UI !== 'undefined' && typeof UI.resolveWorldPoiAt === 'function')
                    ? UI.resolveWorldPoiAt(hit.sx, hit.sy)
                    : null;
                if (hitPoi && typeof UI !== 'undefined' && typeof UI.promptWorldPoiNavigation === 'function') {
                    UI.promptWorldPoiNavigation(hitPoi);
                } else if (typeof Navigation !== 'undefined' && typeof Navigation.bestaetigungZeigen === 'function') {
                    Navigation.marker = { x: hit.sx, y: hit.sy };
                    Navigation.bestaetigungZeigen();
                }
            }
        };
        dom.addEventListener('pointerup', endPointer);
        dom.addEventListener('pointercancel', endPointer);
        dom.addEventListener('pointerleave', () => {
            h.pointer.active.clear();
            h.pointer.down = false;
            h.pointer.dragging = false;
            h.pointer.pinchDist = 0;
            if (h.hoverRing) h.hoverRing.visible = false;
            if (h.tooltipEl) h.tooltipEl.classList.add('hidden');
        });
    }

    _buildWorldMapRelief(ui, game) {
        const h = this.holo;
        this._clearGroup(h.terrainGroup);
        this._clearGroup(h.markerGroup);
        h.poiMeshes = [];
        h.radCloudMeshes = [];
        h.weatherBands = [];
        h.playerBeacon = null;
        h.caravanPin = null;
        h.northBeacon = null;

        const st = game.state;
        const ww = game.WORLD_W || 10;
        const wh = game.WORLD_H || 10;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const totalW = ww * mw;
        const totalH = wh * mh;
        const segs = 100;
        const size = ww * 3.0;
        const wg = (typeof window !== 'undefined' && window.WorldGen) ? window.WorldGen : null;

        const geo = new THREE.PlaneGeometry(size, size, segs, segs);
        geo.rotateX(-Math.PI / 2);

        const posAttr = geo.attributes.position;
        const count = posAttr.count;
        const colors = new Float32Array(count * 3);
        const col = new THREE.Color();

        for (let i = 0; i < count; i++) {
            const vx = posAttr.getX(i);
            const vz = posAttr.getZ(i);
            const u = (vx / size) + 0.5;
            const v = (vz / size) + 0.5;
            const gx = Math.max(0, Math.min(totalW - 1, Math.floor(u * totalW)));
            const gy = Math.max(0, Math.min(totalH - 1, Math.floor(v * totalH)));
            const sx = Math.max(0, Math.min(ww - 1, Math.floor(gx / mw)));
            const sy = Math.max(0, Math.min(wh - 1, Math.floor(gy / mh)));

            const e = (wg && typeof wg.getElevationAtGlobal === 'function') ? wg.getElevationAtGlobal(gx, gy) : 0.35;
            const isRiver = Boolean(wg && typeof wg.isGlobalRiver === 'function' && wg.isGlobalRiver(gx, gy));
            const height = isRiver ? -0.35 : (Math.pow(Math.max(0, e), 1.45) * 4.6);
            posAttr.setY(i, height);

            const secKey = `s:${sx},${sy}`;
            const known = Boolean(st.explored && st.explored[secKey]);
            if (isRiver) {
                col.setHex(known ? 0x0ea5e9 : 0x0c4a6e);
            } else if (!known) {
                const gVal = 0.16 + e * 0.55;
                col.setRGB(0.03, gVal, 0.08 + e * 0.12);
            } else if (e > 0.72) {
                col.setHex(0xe2e8f0);
            } else if (e > 0.58) {
                col.setHex(0x84cc16);
            } else {
                const biome = (wg && typeof wg.getSectorBiome === 'function') ? wg.getSectorBiome(sx, sy) : 'wasteland';
                const pal = getBiomePalette(biome);
                col.setHex(pal.hill);
            }
            colors[i * 3] = col.r;
            colors[i * 3 + 1] = col.g;
            colors[i * 3 + 2] = col.b;
        }

        if (typeof geo.setAttribute === 'function') {
            geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        }
        geo.computeVertexNormals();

        const mat = new THREE.MeshStandardMaterial({
            vertexColors: true,
            roughness: 0.72,
            metalness: 0.12,
            flatShading: true
        });
        applyHoloTerrainShader(mat);
        const terrainMesh = new THREE.Mesh(geo, mat);
        h.terrainMesh = terrainMesh;
        h.terrainGroup.add(terrainMesh);

        const wireMat = new THREE.MeshBasicMaterial({
            color: 0x39ff14,
            wireframe: true,
            transparent: true,
            opacity: 0.14
        });
        const wireMesh = new THREE.Mesh(geo, wireMat);
        wireMesh.position.y = 0.02;
        h.terrainGroup.add(wireMesh);

        const baseRing = new THREE.Mesh(
            new THREE.BoxGeometry(size + 0.8, 0.7, size + 0.8),
            new THREE.MeshStandardMaterial({ color: 0x052e16, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.8 })
        );
        baseRing.position.y = -0.75;
        h.terrainGroup.add(baseRing);

        const grid = new THREE.GridHelper(size, ww, 0x39ff14, 0x14532d);
        grid.position.y = 0.04;
        grid.material.transparent = true;
        grid.material.opacity = 0.25;
        h.terrainGroup.add(grid);

        // 4 Himmelsrichtungs-Kompass-Marker am Hologramm-Sockel (Nordspitze hervorgehoben)
        const compassSpecs = [
            { x: 0, z: -(size * 0.5 + 0.55), col: 0x22d3ee, isNorth: true },
            { x: size * 0.5 + 0.55, z: 0, col: 0x39ff14, isNorth: false },
            { x: 0, z: size * 0.5 + 0.55, col: 0xfacc15, isNorth: false },
            { x: -(size * 0.5 + 0.55), z: 0, col: 0x39ff14, isNorth: false }
        ];
        for (const cp of compassSpecs) {
            const beacon = new THREE.Mesh(
                cp.isNorth ? new THREE.ConeGeometry(0.42, 1.05, 4) : new THREE.BoxGeometry(0.45, 0.32, 0.45),
                new THREE.MeshStandardMaterial({ color: cp.col, emissive: cp.col, emissiveIntensity: cp.isNorth ? 1.5 : 0.9, flatShading: true })
            );
            beacon.position.set(cp.x, cp.isNorth ? 0.12 : -0.25, cp.z);
            if (cp.isNorth) {
                beacon.rotation.x = -Math.PI / 2;
                h.northBeacon = beacon;
            }
            h.terrainGroup.add(beacon);
        }

        const toHoloPos = (sx, sy, subX = 0.5, subY = 0.5) => {
            const gx = Math.max(0, Math.min(totalW - 1, Math.floor((sx + subX) * mw)));
            const gy = Math.max(0, Math.min(totalH - 1, Math.floor((sy + subY) * mh)));
            const e = (wg && typeof wg.getElevationAtGlobal === 'function') ? wg.getElevationAtGlobal(gx, gy) : 0.35;
            const y = Math.pow(Math.max(0, e), 1.45) * 4.6;
            return new THREE.Vector3(((sx + subX) - ww / 2) * 3.0, y, ((sy + subY) - wh / 2) * 3.0);
        };

        if (st.sector && st.player) {
            const pPos = toHoloPos(st.sector.x, st.sector.y, st.player.x / mw, st.player.y / mh);
            const pGroup = new THREE.Group();
            const beam = new THREE.Mesh(
                new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6),
                new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.55 })
            );
            beam.position.y = 1.6;
            pGroup.add(beam);
            const head = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.42, 0),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.6 })
            );
            head.position.y = 3.2;
            pGroup.add(head);
            pGroup.position.copy(pPos);
            h.markerGroup.add(pGroup);
            h.playerBeacon = head;
        }

        if (ui && typeof ui.collectWorldPois === 'function') {
            const pois = ui.collectWorldPois();
            for (const poi of pois) {
                if (poi.isSectorHint) continue;
                const pos = toHoloPos(poi.x, poi.y, 0.5, 0.5);
                const pinCol = poi.type === 'VAULT' ? 0x38bdf8 : (poi.type === 'CAMP' ? 0xfb923c : 0xfacc15);
                const pin = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.35, 0),
                    new THREE.MeshStandardMaterial({ color: pinCol, emissive: pinCol, emissiveIntensity: 1.3 })
                );
                pin.position.set(pos.x, pos.y + 1.1, pos.z);
                h.markerGroup.add(pin);
                const stem = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.04, 0.04, 1.0, 5),
                    new THREE.MeshBasicMaterial({ color: pinCol, transparent: true, opacity: 0.7 })
                );
                stem.position.set(pos.x, pos.y + 0.5, pos.z);
                h.markerGroup.add(stem);
                const halo = new THREE.Mesh(
                    new THREE.RingGeometry(0.42, 0.56, 16),
                    new THREE.MeshBasicMaterial({ color: pinCol, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
                );
                halo.rotation.x = -Math.PI / 2;
                halo.position.set(pos.x, pos.y + 0.08, pos.z);
                h.markerGroup.add(halo);
                h.poiMeshes.push({ mesh: pin, halo, baseY: pos.y + 1.1 });
            }
        }

        if (wg && typeof wg.getCaravanRoute === 'function') {
            const route = wg.getCaravanRoute();
            if (Array.isArray(route) && route.length > 1) {
                const pts = route.map(pt => {
                    const v = toHoloPos(pt.x, pt.y, 0.5, 0.5);
                    v.y += 0.35;
                    return v;
                });
                const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
                const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.65 }));
                h.markerGroup.add(line);
            }
            if (typeof wg.getActiveCaravanSector === 'function') {
                const car = wg.getActiveCaravanSector(st.worldMinutes || 0);
                if (car) {
                    const cPos = toHoloPos(car.x, car.y, 0.5, 0.5);
                    const cPin = new THREE.Mesh(
                        new THREE.OctahedronGeometry(0.32, 0),
                        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xeab308, emissiveIntensity: 1.5 })
                    );
                    cPin.position.set(cPos.x, cPos.y + 0.85, cPos.z);
                    h.markerGroup.add(cPin);
                    h.caravanPin = cPin;
                }
            }
        }

        const nav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        if (nav && st.sector) {
            const a = toHoloPos(st.sector.x, st.sector.y, st.player.x / mw, st.player.y / mh);
            const b = toHoloPos(nav.x, nav.y, 0.5, 0.5);
            a.y += 0.45;
            b.y += 0.45;
            const navGeo = new THREE.BufferGeometry().setFromPoints([a, b]);
            h.markerGroup.add(new THREE.Line(navGeo, new THREE.LineBasicMaterial({ color: 0x22d3ee })));
            const dirVec = new THREE.Vector3().subVectors(b, a);
            if (dirVec.length() > 0.25) {
                const arrowTip = new THREE.Mesh(
                    new THREE.ConeGeometry(0.28, 0.72, 6),
                    new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.4 })
                );
                const mid = new THREE.Vector3().lerpVectors(a, b, 0.78);
                arrowTip.position.copy(mid);
                arrowTip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.normalize());
                h.markerGroup.add(arrowTip);
            }
            const targetRing = new THREE.Mesh(
                new THREE.RingGeometry(0.65, 0.9, 16),
                new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide })
            );
            targetRing.rotation.x = -Math.PI / 2;
            targetRing.position.set(b.x, b.y + 0.1, b.z);
            h.markerGroup.add(targetRing);
        }

        // Phase 2C: Treibende 3D-RAD-Wolken & 3D-Wetterfront-Bänder auf dem Welthologramm
        if (Array.isArray(st.radClouds) && st.radClouds.length > 0) {
            const radMat = new THREE.MeshStandardMaterial({
                color: 0x84cc16,
                emissive: 0x39ff14,
                emissiveIntensity: 0.9,
                transparent: true,
                opacity: 0.42,
                depthWrite: false
            });
            for (const w of st.radClouds) {
                if (!w || !w.sektor) continue;
                const rPos = toHoloPos(w.sektor.x, w.sektor.y, (w.x || 25) / mw, (w.y || 25) / mh);
                const radR = Math.max(0.32, Math.min(1.1, (Number(w.radius) || 2.5) * 0.16));
                const cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(radR, 10, 8), radMat);
                cloudMesh.scale.set(1.25, 0.55, 1.25);
                cloudMesh.position.set(rPos.x, rPos.y + 0.55, rPos.z);
                h.markerGroup.add(cloudMesh);
                h.radCloudMeshes.push({ mesh: cloudMesh, baseScale: 1.0, phase: (w.x || 0) + (w.y || 0) });
            }
        }

        const wxStatus = (typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getStatus === 'function')
            ? window.WorldWeather.getStatus(st)
            : null;
        if (wxStatus && wxStatus.kind && wxStatus.kind !== 'clear') {
            const bandCol = wxStatus.kind === 'radstorm' ? 0x84cc16
                : (wxStatus.kind === 'rain' ? 0x38bdf8 : 0xd97706);
            const bandMat = new THREE.MeshBasicMaterial({
                color: bandCol,
                transparent: true,
                opacity: 0.24,
                depthWrite: false
            });
            for (let b = 0; b < 4; b++) {
                const band = new THREE.Mesh(new THREE.BoxGeometry(size * 0.46, 0.22, size * 0.16), bandMat);
                const baseZ = (b - 1.5) * (size * 0.22);
                band.position.set((b - 1.5) * 4.5, 5.1 + (b % 2) * 0.55, baseZ);
                band.rotation.y = -0.32;
                h.markerGroup.add(band);
                h.weatherBands.push({ mesh: band, span: size * 0.52, speed: 0.0022 + b * 0.0004, offset: b * 5.2 });
            }
        }

        // Aktive 3D-Karawanen-Wagen auf der Weltkarte
        const caravans = (ui && ui.mapState && Array.isArray(ui.mapState.caravans)) ? ui.mapState.caravans : [];
        for (const car of caravans) {
            if (!car || !Number.isFinite(car.x) || !Number.isFinite(car.y)) continue;
            const cPos = toHoloPos(Math.floor(car.x), Math.floor(car.y), car.x - Math.floor(car.x), car.y - Math.floor(car.y));
            const carGrp = new THREE.Group();
            carGrp.userData.wmKind = 'caravan';
            const hull = new THREE.Mesh(
                new THREE.BoxGeometry(0.55, 0.28, 0.36),
                new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.85, flatShading: true })
            );
            hull.position.y = 0.22;
            const tarp = new THREE.Mesh(
                new THREE.BoxGeometry(0.46, 0.22, 0.34),
                new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0.45, flatShading: true })
            );
            tarp.position.y = 0.42;
            carGrp.add(hull, tarp);
            carGrp.position.set(cPos.x, cPos.y + 0.25, cPos.z);
            h.markerGroup.add(carGrp);
        }

        // 3D-Quest-Ziel-Säulen auf dem Welthologramm
        if (Array.isArray(st.activeQuests)) {
            for (const q of st.activeQuests) {
                const qx = Number.isInteger(q?.targetSector?.x) ? q.targetSector.x : (Number.isInteger(q?.sx) ? q.sx : null);
                const qy = Number.isInteger(q?.targetSector?.y) ? q.targetSector.y : (Number.isInteger(q?.sy) ? q.sy : null);
                if (qx === null || qy === null) continue;
                const qPos = toHoloPos(qx, qy, 0.5, 0.5);
                const beam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.08, 0.16, 2.2, 6),
                    new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.5, transparent: true, opacity: 0.72 })
                );
                beam.userData.wmKind = 'quest';
                beam.position.set(qPos.x, qPos.y + 1.2, qPos.z);
                h.markerGroup.add(beam);
            }
        }

        // Koop-Partner-Bake auf dem Welthologramm
        const coopState = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getState === 'function')
            ? window.CoopSession.getState()
            : null;
        if (coopState && ['active', 'combat'].includes(coopState.phase) && st.sector) {
            const pPos = (typeof window.CoopSession.getPartnerPosition === 'function') ? window.CoopSession.getPartnerPosition() : null;
            const cPos = toHoloPos(
                st.sector.x,
                st.sector.y,
                (pPos && Number.isInteger(pPos.x) ? pPos.x : st.player.x) / mw,
                (pPos && Number.isInteger(pPos.y) ? pPos.y : st.player.y) / mh
            );
            const pBeacon = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.36, 0),
                new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.6 })
            );
            pBeacon.userData.wmKind = 'coop';
            pBeacon.position.set(cPos.x, cPos.y + 1.15, cPos.z);
            h.markerGroup.add(pBeacon);
        }
    }

    _startWorldMapLoop() {
        const h = this.holo;
        const tick = () => {
            if (!this.isWorldMapMounted()) {
                h.rafId = null;
                return;
            }
            this.renderWorldMapFrame();
            if (typeof requestAnimationFrame === 'function') {
                h.rafId = requestAnimationFrame(tick);
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            h.rafId = requestAnimationFrame(tick);
        }
    }

    renderWorldMapFrame() {
        const h = this.holo;
        if (!this.isWorldMapMounted() || !h.renderer || !h.scene || !h.camera) return false;
        const timeMs = Date.now();
        HOLO_TERRAIN_UNIFORMS.uHoloTime.value = timeMs * 0.001;
        if (h.playerBeacon) {
            h.playerBeacon.rotation.y = timeMs * 0.0025;
            h.playerBeacon.position.y = 3.2 + Math.sin(timeMs * 0.004) * 0.18;
        }
        if (h.caravanPin) {
            h.caravanPin.rotation.y = -timeMs * 0.003;
        }
        if (h.northBeacon && h.northBeacon.material && typeof h.northBeacon.material.emissiveIntensity === 'number') {
            h.northBeacon.material.emissiveIntensity = 1.25 + Math.sin(timeMs * 0.0045) * 0.45;
        }
        for (let i = 0; i < h.poiMeshes.length; i++) {
            const p = h.poiMeshes[i];
            p.mesh.rotation.y = timeMs * 0.0018 + i;
            p.mesh.position.y = p.baseY + Math.sin(timeMs * 0.003 + i) * 0.08;
            if (p.halo) {
                const hs = 0.92 + Math.sin(timeMs * 0.0035 + i) * 0.14;
                p.halo.scale.set(hs, hs, 1);
            }
        }
        for (const rc of h.radCloudMeshes) {
            const s = 1 + Math.sin(timeMs * 0.0035 + rc.phase) * 0.16;
            rc.mesh.scale.set(1.25 * s, 0.55 * s, 1.25 * s);
            rc.mesh.rotation.y = timeMs * 0.0008;
        }
        for (const wb of h.weatherBands) {
            const span = wb.span || 15;
            wb.mesh.position.x = (((timeMs * wb.speed + wb.offset) % (span * 2)) - span);
        }
        if (h.scanPlane) {
            h.scanPlane.position.z = Math.sin(timeMs * 0.0009) * 14.5;
            if (h.scanPlane.material) h.scanPlane.material.opacity = 0.24 + Math.sin(timeMs * 0.004) * 0.1;
        }
        if (h.holoDust) {
            h.holoDust.rotation.y = timeMs * 0.00018;
        }
        const horiz = Math.cos(h.orbit.pitch) * h.orbit.distance;
        const vert = Math.sin(h.orbit.pitch) * h.orbit.distance;
        h.camera.position.set(
            h.orbit.targetX + Math.sin(h.orbit.yaw) * horiz,
            vert,
            h.orbit.targetZ + Math.cos(h.orbit.yaw) * horiz
        );
        h.camera.lookAt(h.orbit.targetX, 0.8, h.orbit.targetZ);
        if (h.bloomComposer) {
            h.bloomComposer.render();
        } else {
            h.renderer.render(h.scene, h.camera);
        }
        return true;
    }

    syncWorldMap(ui, game) {
        if (!this.isWorldMapMounted() || !game || !game.state) return false;
        const st = game.state;
        const seed = (typeof window !== 'undefined' && window.WorldGen && Number.isFinite(Number(window.WorldGen._seed)))
            ? Number(window.WorldGen._seed)
            : (st.worldSeed || 1);
        const nav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        const navSig = nav ? `${nav.x},${nav.y}` : '';
        const expCount = st.explored ? Object.keys(st.explored).length : 0;
        const carSec = (typeof window !== 'undefined' && window.WorldGen && typeof window.WorldGen.getActiveCaravanSector === 'function')
            ? window.WorldGen.getActiveCaravanSector(st.worldMinutes || 0)
            : null;
        const carSig = carSec ? `${carSec.x},${carSec.y}` : '';
        const wxStatus = (typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getStatus === 'function')
            ? window.WorldWeather.getStatus(st)
            : null;
        const wxKind = wxStatus ? (wxStatus.kind || 'clear') : 'clear';
        const radCount = Array.isArray(st.radClouds) ? st.radClouds.length : 0;
        const sig = `${seed}|${st.sector?.x},${st.sector?.y}|${st.player?.x},${st.player?.y}|${expCount}|${navSig}|${carSig}|${wxKind}|${radCount}`;
        if (sig !== this.holo.lastSig) {
            this.holo.lastSig = sig;
            this._buildWorldMapRelief(ui, game);
        }
        return this.renderWorldMapFrame();
    }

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
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: q.tier !== 'low', powerPreference: 'high-performance', alpha: true, preserveDrawingBuffer: true });
        } catch (err) {
            throw new Error('VATS WebGL init failed: ' + (err && err.message));
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatioCap));
        renderer.shadowMap.enabled = q.shadowsEnabled;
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
        targetBracket.add(bracketOuter, bracketInner);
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

        const vatsEnv = getWastelandEnvMap(renderer, { isDungeon: inDunVats, darkness: inDunVats ? 0.6 : 0.1 });
        if (vatsEnv && 'environment' in scene) {
            scene.environment = vatsEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.88;
        }
        const vatsBloom = createBloomComposer(renderer, scene, camera, {
            width: stage.clientWidth || 320,
            height: stage.clientHeight || 320,
            threshold: 0.74,
            strength: q.tier === 'high' ? 0.58 : 0.45,
            vignette: 0.0,
            enabled: q.tier !== 'low'
        });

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
        this.vats.scanRing = scanRing;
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
        if (this.vats.renderer) {
            try { this.vats.renderer.dispose(); } catch (_) {}
            this.vats.renderer = null;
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
        const arch = resolveEnemyArchId(enemy);
        const g = new THREE.Group();
        const partMap = new Map();
        const reg = (key, mesh) => {
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            mesh.userData.vatsPartKey = key;
            if (!partMap.has(key)) partMap.set(key, []);
            partMap.get(key).push(mesh);
            if (mesh.material && mesh.material.emissive) {
                mesh.userData.baseEmissive = mesh.material.emissive.getHex();
                mesh.userData.baseEmissiveIntensity = mesh.material.emissiveIntensity || 0;
            }
            return mesh;
        };
        const mkMat = (col, em = 0x052e16, ei = 0.22, extra = null) => new THREE.MeshStandardMaterial({
            color: col,
            emissive: em,
            emissiveIntensity: ei,
            roughness: extra?.roughness ?? 0.55,
            metalness: extra?.metalness ?? 0.08,
            transparent: Boolean(extra?.transparent),
            opacity: extra?.opacity ?? 1,
            flatShading: extra?.flatShading ?? true
        });
        const place = (key, geo, x, y, z, col, em = 0x052e16, ei = 0.22, opts = null) => {
            const m = new THREE.Mesh(geo, mkMat(col, em, ei, opts));
            m.position.set(x, y, z);
            if (opts?.rot) m.rotation.set(opts.rot[0] || 0, opts.rot[1] || 0, opts.rot[2] || 0);
            if (opts?.scale) m.scale.set(opts.scale[0] || 1, opts.scale[1] || 1, opts.scale[2] || 1);
            g.add(m);
            return reg(key, m);
        };
        const addEyes = (key, xOff, y, z, col = 0xef4444, r = 0.042) => {
            const eyeGeo = new THREE.SphereGeometry(r, 8, 6);
            place(key, eyeGeo, -xOff, y, z, col, col, 1.5);
            place(key, eyeGeo, xOff, y, z, col, col, 1.5);
        };

        if (arch === 'mirelurk') {
            // Mirelurk: Aufrechter gedrungener Krabben-Mutant mit gewölbtem Rippenschild, gestielten Augen & ungleichen Hummerschere-Klauen
            const shellCol = 0x134e4a;
            const shellHigh = 0x14b8a6;
            const fleshCol = 0x0f766e;
            const clawCol = 0xd97706;

            // Großer gewölbter Rückenpanzer mit Chitin-Rippen & Zackenrand
            place('shell', new THREE.SphereGeometry(0.56, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.68), 0, -0.02, -0.08, shellCol, 0x042f2e, 0.25, {
                scale: [1.14, 1.05, 1.18], rot: [-0.28, 0, 0]
            });
            for (const rz of [-0.24, 0.02, 0.24]) {
                place('shell', new THREE.TorusGeometry(0.46, 0.042, 6, 14, Math.PI), 0, 0.14 + rz * 0.35, rz - 0.08, shellHigh, 0x042f2e, 0.28, { rot: [-0.25, 0, 0] });
            }
            for (const sx of [-1, 1]) {
                place('shell', new THREE.ConeGeometry(0.06, 0.22, 5), sx * 0.48, 0.06, 0.16, shellHigh, 0x042f2e, 0.2, { rot: [0.4, 0, sx * -0.5] });
            }

            // Gepanzerter Bauch + verletzliches Gesicht unter dem Panzerhelm
            place('belly', new THREE.CylinderGeometry(0.28, 0.34, 0.56, 10), 0, -0.18, 0.08, fleshCol, 0x042f2e, 0.2, { scale: [1.05, 1, 0.72] });
            place('head', new THREE.IcosahedronGeometry(0.22, 1), 0, 0.16, 0.36, fleshCol, 0x042f2e, 0.24, { scale: [1.18, 0.78, 1.0] });
            place('weak', new THREE.SphereGeometry(0.11, 8, 6), 0, 0.10, 0.52, 0xfef08a, 0xca8a04, 0.75, { scale: [1.2, 0.65, 0.8] });
            // Gestielte Krabbenaugen + Mandibeln
            for (const sx of [-1, 1]) {
                place('head', new THREE.CylinderGeometry(0.022, 0.028, 0.14, 6), sx * 0.13, 0.28, 0.44, shellHigh, 0x042f2e, 0.2, { rot: [0.35, 0, sx * -0.25] });
                place('head', new THREE.SphereGeometry(0.048, 8, 6), sx * 0.15, 0.34, 0.48, 0xfacc15, 0xfacc15, 1.5);
                place('head', new THREE.ConeGeometry(0.032, 0.16, 4), sx * 0.09, 0.02, 0.54, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.2] });
            }

            // Asymmetrische Hummerschere (links Brecher, rechts Zangen-Schneider)
            for (const sx of [-1, 1]) {
                const big = sx === -1 ? 1.28 : 0.96;
                place('arms', new THREE.CylinderGeometry(0.075, 0.06, 0.36, 7), sx * 0.42, -0.02, 0.24, clawCol, 0x042f2e, 0.2, { rot: [0.85, sx * -0.35, sx * 0.2] });
                place('claws', new THREE.SphereGeometry(0.16 * big, 9, 7), sx * 0.50, -0.14, 0.52, clawCol, 0x451a03, 0.25, { scale: [0.85, 0.72, 1.45] });
                place('claws', new THREE.ConeGeometry(0.065 * big, 0.28, 6), sx * 0.44, -0.10, 0.74, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * 0.22] });
                place('claws', new THREE.ConeGeometry(0.052 * big, 0.24, 6), sx * 0.56, -0.18, 0.72, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.22] });
            }
            // 4 kräftige Krabben-Schreitbeine
            for (const [lx, lz] of [[-0.30, 0.14], [0.30, 0.14], [-0.36, -0.14], [0.36, -0.14]]) {
                const sx = Math.sign(lx);
                place('legs', new THREE.CylinderGeometry(0.055, 0.042, 0.34, 6), lx, -0.40, lz, fleshCol, 0x042f2e, 0.2, { rot: [0, 0, sx * 0.25] });
                place('legs', new THREE.ConeGeometry(0.045, 0.26, 5), lx * 1.2, -0.62, lz + 0.04, clawCol, 0x042f2e, 0.2, { rot: [Math.PI, 0, 0] });
            }
        } else if (arch === 'radRoach' || arch === 'radScorpion') {
            const isScorp = arch === 'radScorpion';
            const colMain = isScorp ? 0x991b1b : 0x78350f;
            const colShell = isScorp ? 0x450a0a : 0x451a03;
            const colHigh = isScorp ? 0xdc2626 : 0xb45309;

            // Flacher gegliederter Insekten/Arachniden-Körper
            place('shell', new THREE.SphereGeometry(0.42, 12, 8), 0, -0.24, -0.02, colShell, 0x041208, 0.2, {
                scale: [isScorp ? 0.92 : 0.80, 0.46, 1.38]
            });
            for (const rz of [-0.32, -0.10, 0.12, 0.30]) {
                place('shell', new THREE.TorusGeometry(0.30, 0.036, 6, 12, Math.PI), 0, -0.22, rz, colHigh, 0x052e16, 0.22);
            }
            place('belly', new THREE.CylinderGeometry(0.24, 0.30, 0.84, 10), 0, -0.40, 0.02, colMain, 0x052e16, 0.2, {
                rot: [Math.PI / 2, 0, 0], scale: [1.0, 1, 0.5]
            });
            place('head', new THREE.IcosahedronGeometry(0.19, 1), 0, -0.28, 0.56, colMain, 0x052e16, 0.2, { scale: [1.1, 0.72, 1.0] });
            addEyes('head', 0.10, -0.22, 0.68, isScorp ? 0xfacc15 : 0xef4444, 0.038);
            for (const sx of [-1, 1]) {
                place('head', new THREE.ConeGeometry(0.028, 0.16, 4), sx * 0.09, -0.34, 0.72, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2.2, 0, sx * -0.25] });
            }

            // 6–8 gewinkelte Gliederbeine
            const legZs = isScorp ? [-0.36, -0.14, 0.08, 0.28] : [-0.30, -0.02, 0.26];
            for (const sz of legZs) {
                for (const sx of [-1, 1]) {
                    place('legs', new THREE.CylinderGeometry(0.030, 0.024, 0.34, 6), sx * 0.42, -0.34, sz, colMain, 0x052e16, 0.2, { rot: [0, 0, sx * 0.92] });
                    place('legs', new THREE.ConeGeometry(0.024, 0.28, 5), sx * 0.58, -0.52, sz, colShell, 0x052e16, 0.2, { rot: [Math.PI, 0, sx * 0.18] });
                }
            }

            if (!isScorp) {
                // Rad-Kakerlake: gespaltene halb-transluzente Flügeldecken + 2 lange geschwungene Fühler
                for (const sx of [-1, 1]) {
                    place('wings', new THREE.SphereGeometry(0.24, 8, 6), sx * 0.12, -0.13, -0.14, 0xa16207, 0x451a03, 0.25, {
                        scale: [0.68, 0.24, 1.65], rot: [0.08, sx * 0.14, 0], transparent: true, opacity: 0.85
                    });
                    place('head', new THREE.CylinderGeometry(0.010, 0.018, 0.62, 5), sx * 0.20, -0.10, 0.88, 0x84cc16, 0x365314, 0.45, { rot: [0.85, 0, sx * 0.42] });
                }
            } else {
                // Rad-Skorpion: zweigliedrige Scherenarme + 5-segmentiger Bogenschwanz + Giftblase & Stachel
                for (const sx of [-1, 1]) {
                    place('arms', new THREE.CylinderGeometry(0.052, 0.044, 0.36, 7), sx * 0.36, -0.24, 0.52, colMain, 0x052e16, 0.2, { rot: [1.1, sx * -0.4, 0] });
                    place('claws', new THREE.SphereGeometry(0.13, 8, 6), sx * 0.46, -0.18, 0.74, colHigh, 0x052e16, 0.25, { scale: [0.92, 0.72, 1.45] });
                    place('claws', new THREE.ConeGeometry(0.052, 0.24, 6), sx * 0.41, -0.16, 0.94, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * 0.25] });
                    place('claws', new THREE.ConeGeometry(0.042, 0.20, 6), sx * 0.52, -0.20, 0.92, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.2] });
                }
                const tailPts = [[0, -0.12, -0.50], [0, 0.08, -0.62], [0, 0.32, -0.54], [0, 0.50, -0.32], [0, 0.58, -0.12]];
                for (const [tx, ty, tz] of tailPts) {
                    place('stinger', new THREE.SphereGeometry(0.092, 8, 6), tx, ty, tz, colMain, 0x052e16, 0.25);
                }
                place('stinger', new THREE.SphereGeometry(0.135, 10, 8), 0, 0.60, 0.06, 0xfacc15, 0xca8a04, 1.1);
                place('stinger', new THREE.ConeGeometry(0.048, 0.32, 6), 0, 0.54, 0.28, 0x18181b, 0x000000, 0.2, { rot: [Math.PI / 1.75, 0, 0] });
            }
        } else if (arch === 'bloatfly' || arch === 'cazador') {
            const isCaz = arch === 'cazador';
            const bodyCol = isCaz ? 0x1c1917 : 0x3f6212;
            const accentCol = isCaz ? 0xf97316 : 0xa3e635;

            // Thorax + Wespen-Taille bei Cazador
            place('torso', new THREE.SphereGeometry(0.26, 10, 8), 0, 0.10, 0.08, bodyCol, 0x052e16, 0.25, { scale: [0.92, 0.85, 1.25] });
            if (isCaz) {
                place('torso', new THREE.CylinderGeometry(0.07, 0.09, 0.22, 6), 0, 0.06, -0.22, bodyCol, 0x000000, 0.2, { rot: [Math.PI / 2, 0, 0] });
                for (let i = 0; i < 4; i++) {
                    place('belly', new THREE.SphereGeometry(0.22 - i * 0.032, 10, 8), 0, 0.02 - i * 0.06, -0.38 - i * 0.18, i % 2 === 0 ? 0xf97316 : 0x1c1917, i % 2 === 0 ? 0x7c2d12 : 0x000000, 0.45);
                }
                // Gebogene Cazador-Hörner / Fühler
                for (const sx of [-1, 1]) {
                    place('head', new THREE.CylinderGeometry(0.015, 0.022, 0.32, 5), sx * 0.12, 0.30, 0.62, 0xf97316, 0x7c2d12, 0.3, { rot: [0.7, 0, sx * 0.35] });
                }
            } else {
                // Aufgeblähter leuchtend-grüner Larven-Hinterleib der Blähfliege
                place('belly', new THREE.SphereGeometry(0.38, 12, 10), 0, -0.06, -0.40, 0x84cc16, 0x39ff14, 0.72, { scale: [1.02, 0.94, 1.25], transparent: true, opacity: 0.92 });
            }
            // Kopf + große Facettenaugen + Stechrüssel
            place('head', new THREE.SphereGeometry(0.19, 10, 8), 0, 0.14, 0.48, bodyCol, 0x052e16, 0.25);
            addEyes('sensor', 0.12, 0.18, 0.56, isCaz ? 0xf97316 : 0xef4444, 0.095);
            place('head', new THREE.ConeGeometry(0.03, 0.30, 5), 0, 0.01, 0.70, 0x1c1917, 0x000000, 0.1, { rot: [Math.PI / 1.7, 0, 0] });
            // 4 schimmernde Insektenflügel mit Schulter-Pivot direkt am Thorax
            const wingCol = isCaz ? 0xfb923c : 0xd9f99d;
            const wingEm = isCaz ? 0xea580c : 0x365314;
            const foreWingGeo = new THREE.CylinderGeometry(0.15, 0.06, 0.96, 6);
            const hindWingGeo = new THREE.CylinderGeometry(0.11, 0.05, 0.66, 6);
            const buildWingPivot = (side) => {
                const pivot = new THREE.Group();
                pivot.position.set(side * 0.22, 0.18, 0.08);
                const baseZ = side * (-Math.PI / 2.6);
                pivot.rotation.set(0.18, side * -0.22, baseZ);
                pivot.userData.baseRotZ = baseZ;

                const fore = new THREE.Mesh(foreWingGeo, mkMat(wingCol, wingEm, 0.55, {
                    transparent: true,
                    opacity: 0.74
                }));
                fore.position.set(0, 0.48, 0);
                fore.scale.set(1.25, 1.0, 0.14);
                pivot.add(fore);
                reg('wings', fore);

                const hind = new THREE.Mesh(hindWingGeo, mkMat(wingCol, wingEm, 0.42, {
                    transparent: true,
                    opacity: 0.64
                }));
                hind.position.set(side * -0.06, 0.32, -0.18);
                hind.rotation.x = -0.35;
                hind.scale.set(1.15, 1.0, 0.12);
                pivot.add(hind);
                reg('wings', hind);

                g.add(pivot);
                return pivot;
            };
            g.userData.wingL = buildWingPivot(-1);
            g.userData.wingR = buildWingPivot(1);
            for (const sx of [-1, 1]) {
                place('legs', new THREE.CylinderGeometry(0.02, 0.015, 0.36, 5), sx * 0.22, -0.22, 0.22, bodyCol, 0x052e16, 0.2, { rot: [0.6, 0, sx * 0.25] });
                place('legs', new THREE.CylinderGeometry(0.02, 0.015, 0.36, 5), sx * 0.24, -0.25, -0.05, bodyCol, 0x052e16, 0.2, { rot: [0.7, 0, sx * 0.3] });
            }
            place('stinger', new THREE.ConeGeometry(0.055, 0.44, 6), 0, -0.20, -1.02, accentCol, 0x854d0e, 0.85, { rot: [-Math.PI / 2.1, 0, 0] });
        } else if (arch === 'protectron' || arch === 'sentryBot') {
            const isSentry = arch === 'sentryBot';
            const metal = isSentry ? 0x475569 : 0x94a3b8;
            const darkMetal = 0x1e293b;
            const mOpts = { metalness: 0.68, roughness: 0.32 };

            if (isSentry) {
                // Wachbot: Schweres Dreibein-Radfahrwerk mit Kotflügeln, Schulter-Raketenwerfer-Pods, 6-Lauf-Gatling & Fusions-Kühlrippen
                place('shell', new THREE.CylinderGeometry(0.46, 0.56, 0.62, 10), 0, 0.14, 0, metal, 0x052e16, 0.15, mOpts);
                place('torso', new THREE.CylinderGeometry(0.38, 0.42, 0.52, 10), 0, 0.12, 0.05, darkMetal, 0x052e16, 0.2, mOpts);
                for (const sx of [-1, 1]) {
                    place('shell', new THREE.SphereGeometry(0.24, 9, 7), sx * 0.54, 0.34, 0, metal, 0x052e16, 0.15, mOpts);
                }
                // Gepanzerter Helm + glühender roter Zyklopen-Visor-Schlitz
                place('head', new THREE.CylinderGeometry(0.23, 0.28, 0.26, 8), 0, 0.54, 0.08, darkMetal, 0x052e16, 0.2, mOpts);
                place('sensor', new THREE.BoxGeometry(0.28, 0.075, 0.12), 0, 0.55, 0.28, 0xef4444, 0xef4444, 1.7);
                // Rechter Arm: 6-läufige Gatling-Minigun
                place('arms', new THREE.CylinderGeometry(0.12, 0.12, 0.42, 8), 0.62, 0.12, 0.16, darkMetal, 0x052e16, 0.2, { ...mOpts, rot: [Math.PI / 2, 0, 0] });
                for (let bIdx = 0; bIdx < 6; bIdx++) {
                    const ang = (bIdx * Math.PI) / 3;
                    place('arms', new THREE.CylinderGeometry(0.020, 0.020, 0.60, 6), 0.62 + Math.cos(ang) * 0.065, 0.12 + Math.sin(ang) * 0.065, 0.50, 0x94a3b8, 0x000000, 0.1, { ...mOpts, rot: [Math.PI / 2, 0, 0] });
                }
                place('arms', new THREE.TorusGeometry(0.075, 0.018, 6, 12), 0.62, 0.12, 0.72, darkMetal, 0x000000, 0.1, mOpts);
                // Linker Arm: 4-fach Raketenwerfer-Pod
                place('arms', new THREE.BoxGeometry(0.28, 0.28, 0.48), -0.62, 0.16, 0.22, 0x3f6212, 0x052e16, 0.2, mOpts);
                for (const [rx, ry] of [[-0.56, 0.22], [-0.68, 0.22], [-0.56, 0.10], [-0.68, 0.10]]) {
                    place('arms', new THREE.SphereGeometry(0.042, 6, 5), rx, ry, 0.46, 0xef4444, 0x991b1b, 0.7);
                }
                // Fusionskern + Kühlrippen hinten
                place('core', new THREE.CylinderGeometry(0.18, 0.18, 0.28, 10), 0, 0.22, -0.44, 0x39ff14, 0x39ff14, 1.7, { rot: [Math.PI / 2, 0, 0] });
                for (const sx of [-1, 1]) {
                    place('core', new THREE.BoxGeometry(0.05, 0.26, 0.18), sx * 0.24, 0.22, -0.44, metal, 0x052e16, 0.2, mOpts);
                }
                // 3 gepanzerte Rad-Beine mit Kotflügeln
                for (const [lx, lz] of [[-0.36, 0.24], [0.36, 0.24], [0, -0.34]]) {
                    place('legs', new THREE.CylinderGeometry(0.09, 0.11, 0.48, 6), lx, -0.42, lz, metal, 0x052e16, 0.2, mOpts);
                    place('legs', new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12), lx, -0.66, lz, 0x111827, 0x000000, 0.1, { rot: [0, 0, Math.PI / 2] });
                    place('legs', new THREE.BoxGeometry(0.20, 0.08, 0.34), lx, -0.52, lz, metal, 0x052e16, 0.15, mOpts);
                }
            } else {
                // Retro-Protectron: Glasdom mit CPU-Kern, Brust-CRT-Monitor, gelbe Warnstreifen, Ziehharmonika-Arme & Greifzangen
                place('torso', new THREE.CylinderGeometry(0.32, 0.28, 0.64, 14), 0, 0.06, 0, metal, 0x052e16, 0.2, mOpts);
                place('shell', new THREE.TorusGeometry(0.32, 0.045, 6, 16), 0, 0.22, 0, 0xeab308, 0x713f12, 0.4, { rot: [Math.PI / 2, 0, 0] });
                place('shell', new THREE.BoxGeometry(0.36, 0.24, 0.12), 0, 0.04, 0.28, darkMetal, 0x052e16, 0.25, mOpts);
                place('shell', new THREE.BoxGeometry(0.24, 0.14, 0.04), 0, 0.06, 0.34, 0x39ff14, 0x39ff14, 1.3);
                // Transparenter Glasdom + sichtbarer Cyan-CPU-Kern
                place('sensor', new THREE.SphereGeometry(0.24, 14, 12), 0, 0.58, 0.02, 0xbae6fd, 0x0ea5e9, 0.55, { transparent: true, opacity: 0.44, metalness: 0.2, roughness: 0.08 });
                place('sensor', new THREE.CylinderGeometry(0.09, 0.10, 0.20, 8), 0, 0.56, 0.04, 0x0284c7, 0x38bdf8, 1.5);
                place('head', new THREE.CylinderGeometry(0.25, 0.26, 0.12, 12), 0, 0.42, 0.02, darkMetal, 0x052e16, 0.2, mOpts);
                // Ziehharmonika-Schultern + Greifzangen-Klauen + rote Laseremitter
                for (const sx of [-1, 1]) {
                    place('arms', new THREE.TorusGeometry(0.085, 0.032, 6, 10), sx * 0.39, 0.24, 0, darkMetal, 0x052e16, 0.2, { ...mOpts, rot: [0, Math.PI / 2, 0] });
                    place('arms', new THREE.CylinderGeometry(0.08, 0.07, 0.38, 8), sx * 0.44, 0.06, 0.12, metal, 0x052e16, 0.2, { ...mOpts, rot: [-0.55, 0, 0] });
                    place('claws', new THREE.ConeGeometry(0.042, 0.18, 5), sx * 0.40, -0.08, 0.34, darkMetal, 0x000000, 0.1, { rot: [Math.PI / 2, 0, sx * 0.25] });
                    place('claws', new THREE.ConeGeometry(0.042, 0.18, 5), sx * 0.48, -0.14, 0.34, darkMetal, 0x000000, 0.1, { rot: [Math.PI / 2, 0, sx * -0.25] });
                    place('arms', new THREE.SphereGeometry(0.034, 6, 5), sx * 0.44, -0.11, 0.28, 0xef4444, 0xef4444, 1.4);
                }
                place('core', new THREE.CylinderGeometry(0.13, 0.13, 0.24, 8), 0, 0.14, -0.32, 0x39ff14, 0x39ff14, 1.4, { rot: [Math.PI / 2, 0, 0] });
                for (const sx of [-1, 1]) {
                    place('legs', new THREE.CylinderGeometry(0.11, 0.12, 0.48, 8), sx * 0.19, -0.48, 0, darkMetal, 0x052e16, 0.2, mOpts);
                    place('legs', new THREE.BoxGeometry(0.22, 0.10, 0.32), sx * 0.19, -0.72, 0.06, metal, 0x052e16, 0.2, mOpts);
                }
            }
        } else if (arch === 'wildDog' || arch === 'moleRat' || arch === 'gecko' || arch === 'nightstalker') {
            const isGecko = arch === 'gecko';
            const isNight = arch === 'nightstalker';
            const isMole = arch === 'moleRat';
            const coat = isGecko ? 0x65a30d : (isNight ? 0x4c1d95 : (isMole ? 0xb47b5c : 0x78350f));
            const under = isGecko ? 0xd9f99d : (isNight ? 0x16a34a : (isMole ? 0xd6b4a1 : 0x451a03));

            place('torso', new THREE.CylinderGeometry(0.20, 0.24, 0.78, 10), 0, -0.14, 0, coat, 0x052e16, 0.2, { rot: [Math.PI / 2, 0, 0], scale: [1.0, 1.0, 0.85] });
            place('belly', new THREE.SphereGeometry(0.21, 8, 6), 0, -0.22, 0.02, under, 0x052e16, 0.15, { scale: [0.9, 0.65, 1.65] });
            place('head', new THREE.SphereGeometry(0.19, 10, 8), 0, 0.08, 0.48, coat, 0x052e16, 0.22);
            place('head', new THREE.CylinderGeometry(0.08, 0.14, 0.28, 8), 0, 0.02, 0.68, coat, 0x052e16, 0.22, { rot: [Math.PI / 2, 0, 0] });
            addEyes('head', 0.09, 0.14, 0.60, isNight ? 0x39ff14 : (isGecko ? 0xfacc15 : 0xef4444), 0.038);

            if (isMole) {
                // Maulwurfsratte: Nackte faltige Haut, riesige weiße Nagezähne & breite Grabklauen
                for (const sx of [-1, 1]) {
                    place('head', new THREE.BoxGeometry(0.042, 0.14, 0.032), sx * 0.042, -0.09, 0.82, 0xfef3c7, 0x713f12, 0.2);
                    place('head', new THREE.SphereGeometry(0.04, 6, 5), sx * 0.15, 0.18, 0.42, 0xd6b4a1, 0x052e16, 0.15);
                }
            } else if (isGecko) {
                // Kragenechse: Großer leuchtend-oranger gespreizter Halskragen & Rückenkamm
                place('head', new THREE.CylinderGeometry(0.36, 0.22, 0.045, 12), 0, 0.06, 0.36, 0xf97316, 0x9a3412, 0.55, { rot: [Math.PI / 2.25, 0, 0] });
                for (const rz of [-0.28, -0.08, 0.12, 0.28]) {
                    place('torso', new THREE.ConeGeometry(0.05, 0.20, 4), 0, 0.14, rz, 0xfacc15, 0x713f12, 0.35);
                }
            } else if (isNight) {
                // Nachtpirscher: Kojoten-Ohren + grüne Kobra-Halskrause + Giftzähne + gespaltene Zunge
                place('head', new THREE.SphereGeometry(0.28, 10, 8), 0, 0.06, 0.34, 0x16a34a, 0x14532d, 0.35, { scale: [1.35, 1.05, 0.28] });
                place('head', new THREE.BoxGeometry(0.04, 0.015, 0.20), 0, -0.03, 0.86, 0xef4444, 0x991b1b, 0.6);
                for (const sx of [-1, 1]) {
                    place('head', new THREE.ConeGeometry(0.025, 0.15, 5), sx * 0.06, -0.09, 0.78, 0xfef3c7, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
                    place('head', new THREE.ConeGeometry(0.055, 0.18, 4), sx * 0.13, 0.26, 0.44, 0x4c1d95, 0x052e16, 0.2);
                }
            } else {
                // Wilder Hund: Fletschende Zähne, Spitzohren & rotes Stachelhalsband
                place('torso', new THREE.TorusGeometry(0.18, 0.035, 6, 12), 0, 0.00, 0.34, 0xdc2626, 0x450a0a, 0.35, { rot: [0.4, 0, 0] });
                for (const sx of [-1, 1]) {
                    place('head', new THREE.ConeGeometry(0.055, 0.18, 4), sx * 0.11, 0.26, 0.44, coat, 0x052e16, 0.2);
                    place('head', new THREE.ConeGeometry(0.022, 0.09, 4), sx * 0.05, -0.06, 0.76, 0xffffff, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
                }
            }
            for (const [lx, lz, key] of [[-0.19, 0.28, 'arms'], [0.19, 0.28, 'arms'], [-0.19, -0.28, 'legs'], [0.19, -0.28, 'legs']]) {
                place(key, new THREE.CylinderGeometry(0.065, 0.05, 0.44, 7), lx, -0.44, lz, coat, 0x052e16, 0.2);
                place(key, new THREE.SphereGeometry(isMole ? 0.095 : 0.075, 6, 5), lx, -0.68, lz + 0.04, under, 0x052e16, 0.2, { scale: [1, 0.6, 1.35] });
            }
            place('stinger', new THREE.CylinderGeometry(0.035, 0.065, 0.56, 6), 0, -0.06, -0.60, isMole ? 0xd6b4a1 : coat, 0x052e16, 0.2, { rot: [Math.PI / 2.6, 0, 0] });
            if (isNight) {
                for (let k = 0; k < 4; k++) {
                    place('stinger', new THREE.SphereGeometry(0.068 - k * 0.01, 7, 5), 0, 0.06 + k * 0.04, -0.84 - k * 0.08, 0xfacc15, 0x854d0e, 0.75);
                }
            }
        } else if (arch === 'yaoGuai') {
            // Yao Guai: Massiver vernarbter Mutanten-Grizzly mit Fellkragen, Brüllmaul, Reißzähnen & Prankenklauen
            const fur = 0x78350f;
            const darkFur = 0x451a03;
            place('torso', new THREE.SphereGeometry(0.42, 12, 9), 0, -0.02, -0.06, fur, 0x052e16, 0.2, { scale: [1.1, 0.95, 1.35] });
            place('shell', new THREE.SphereGeometry(0.32, 10, 8), 0, 0.22, 0.22, darkFur, 0x052e16, 0.2, { scale: [1.15, 0.92, 0.9] });
            place('belly', new THREE.SphereGeometry(0.32, 10, 8), 0, -0.18, 0.02, darkFur, 0x052e16, 0.15, { scale: [0.95, 0.75, 1.25] });

            place('head', new THREE.SphereGeometry(0.24, 12, 9), 0, 0.26, 0.44, fur, 0x052e16, 0.22);
            place('head', new THREE.CylinderGeometry(0.11, 0.15, 0.26, 8), 0, 0.18, 0.64, darkFur, 0x000000, 0.1, { rot: [Math.PI / 2, 0, 0] });
            addEyes('head', 0.10, 0.30, 0.60, 0xef4444, 0.042);
            for (const sx of [-1, 1]) {
                place('head', new THREE.SphereGeometry(0.065, 6, 5), sx * 0.19, 0.45, 0.38, darkFur, 0x052e16, 0.2);
                place('head', new THREE.ConeGeometry(0.028, 0.12, 4), sx * 0.065, 0.08, 0.72, 0xfef3c7, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
            }
            for (const [lx, lz, key] of [[-0.34, 0.28, 'arms'], [0.34, 0.28, 'arms'], [-0.30, -0.32, 'legs'], [0.30, -0.32, 'legs']]) {
                place(key, new THREE.CylinderGeometry(0.12, 0.095, 0.54, 8), lx, -0.34, lz, fur, 0x052e16, 0.2);
                place('claws', new THREE.SphereGeometry(0.12, 7, 5), lx, -0.62, lz + 0.06, darkFur, 0x000000, 0.15);
                for (const cx of [-0.05, 0, 0.05]) {
                    place('claws', new THREE.ConeGeometry(0.022, 0.18, 4), lx + cx, -0.66, lz + 0.18, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, 0] });
                }
            }
        } else if (arch === 'gulper') {
            // Schlinger (Gulper): Riesiger Axolotl/Salamander-Mutant mit pink/grünen Kiemenbüscheln, breitem Froschmaul, leuchtendem Bauch & Ruderschwanz
            const skin = 0x15803d;
            const glowBelly = 0xa3e635;
            const gillCol = 0xf43f5e;
            place('torso', new THREE.CylinderGeometry(0.24, 0.30, 0.78, 10), 0, -0.02, -0.05, skin, 0x052e16, 0.25, { rot: [Math.PI / 2.6, 0, 0] });
            place('belly', new THREE.SphereGeometry(0.26, 10, 8), 0, -0.14, 0.06, glowBelly, 0x39ff14, 0.55, { scale: [0.95, 0.8, 1.3] });
            place('head', new THREE.SphereGeometry(0.28, 12, 9), 0, 0.30, 0.32, skin, 0x14532d, 0.35, { scale: [1.4, 0.65, 1.15] });
            addEyes('head', 0.20, 0.38, 0.44, 0xfacc15, 0.055);
            // 6 gefiederte Axolotl-Kiemen an den Halsseiten
            for (const sx of [-1, 1]) {
                for (let gi = 0; gi < 3; gi++) {
                    place('head', new THREE.ConeGeometry(0.042, 0.26, 5), sx * (0.36 + gi * 0.04), 0.26 - gi * 0.08, 0.18 - gi * 0.05, gillCol, 0xbe123c, 0.55, { rot: [0, 0, sx * (-1.15 - gi * 0.15)] });
                }
            }
            for (const [lx, lz, key] of [[-0.28, 0.20, 'arms'], [0.28, 0.20, 'arms'], [-0.26, -0.24, 'legs'], [0.26, -0.24, 'legs']]) {
                place(key, new THREE.CylinderGeometry(0.07, 0.055, 0.42, 7), lx, -0.36, lz, skin, 0x052e16, 0.2);
                place('claws', new THREE.SphereGeometry(0.095, 6, 5), lx, -0.58, lz + 0.06, glowBelly, 0x39ff14, 0.3, { scale: [1.2, 0.45, 1.3] });
            }
            // Breiter Ruderschwanz
            place('stinger', new THREE.BoxGeometry(0.10, 0.26, 0.72), 0, -0.22, -0.64, skin, 0x14532d, 0.3, { rot: [-0.25, 0, 0] });
        } else if (arch === 'centaur') {
            // Zentaur: Entstellter Fleischkriecher mit Brüllmaul, 3 peitschenden Zungen, 6 Hand-Tentakeln & grünen Giftpusteln
            const flesh = 0x9f1239;
            const sore = 0x84cc16;
            place('torso', new THREE.SphereGeometry(0.36, 12, 9), 0, -0.08, 0, flesh, 0x4c0519, 0.3, { scale: [1.15, 0.85, 1.35] });
            place('belly', new THREE.SphereGeometry(0.28, 10, 8), 0, -0.22, 0.08, 0xbe123c, 0x4c0519, 0.25);
            // Giftpusteln auf dem Rücken
            for (const [px, py, pz] of [[-0.14, 0.24, -0.10], [0.16, 0.22, -0.18], [0, 0.28, 0.05]]) {
                place('shell', new THREE.SphereGeometry(0.11, 8, 6), px, py, pz, sore, 0x39ff14, 0.85);
            }
            // Schiefes Doppelgesicht + 3 Peitschenzungen
            place('head', new THREE.IcosahedronGeometry(0.23, 1), 0, 0.22, 0.32, 0xbe123c, 0x4c0519, 0.35, { scale: [1.2, 0.9, 1.0] });
            addEyes('head', 0.11, 0.28, 0.48, 0xfacc15, 0.048);
            for (const tx of [-0.09, 0, 0.09]) {
                place('head', new THREE.CylinderGeometry(0.025, 0.012, 0.48, 5), tx, 0.02, 0.56, 0xf43f5e, 0x881337, 0.5, { rot: [1.05, 0, tx * 2.2] });
            }
            // 6 kriechende Menschenarm-Tentakel
            for (const [ax, az] of [[-0.36, 0.32], [0.36, 0.32], [-0.42, 0], [0.42, 0], [-0.34, -0.30], [0.34, -0.30]]) {
                const sx = Math.sign(ax);
                place('arms', new THREE.CylinderGeometry(0.06, 0.045, 0.52, 6), ax, -0.32, az, flesh, 0x4c0519, 0.25, { rot: [0, 0, sx * 0.55] });
                place('claws', new THREE.SphereGeometry(0.075, 6, 5), ax * 1.25, -0.56, az + 0.05, 0xe11d48, 0x4c0519, 0.25);
            }
        } else {
            // Humanoide Riesen & Kämpfer: Deathclaw, Supermutant, Ghul, Raider, Gunner
            const isDeath = arch === 'deathclaw';
            const isMutant = arch === 'superMutant';
            const isGhoul = arch === 'ghoul';
            const isGunner = arch === 'gunner';

            const skinCol = isDeath ? 0x7f1d1d
                : (isMutant ? 0x4d7c0f
                : (isGhoul ? 0x92400e : (isGunner ? 0x365314 : 0x57534e)));
            const armorCol = isDeath ? 0x450a0a
                : (isMutant ? 0x3f3f46
                : (isGunner ? 0x334155 : 0x713f12));
            const s = isDeath ? 1.20 : (isMutant ? 1.15 : 1.0);

            place('torso', new THREE.CylinderGeometry(0.29 * s, 0.23 * s, 0.62 * s, 10), 0, 0.08, 0, skinCol, 0x052e16, 0.2, { scale: [1.08, 1, 0.72] });
            place('belly', new THREE.SphereGeometry(0.24 * s, 8, 6), 0, -0.14, 0.06, skinCol, 0x052e16, 0.2, { scale: [1.0, 0.85, 0.8] });

            if (isDeath) {
                // Deathclaw: Rückendornen + langer Stachelschwanz
                for (let i = 0; i < 5; i++) {
                    place('shell', new THREE.ConeGeometry(0.065, 0.28, 5), 0, 0.42 - i * 0.16, -0.22 - i * 0.03, 0xfef3c7, 0x713f12, 0.35, { rot: [-0.85, 0, 0] });
                }
                place('stinger', new THREE.ConeGeometry(0.11, 0.88, 7), 0, -0.34, -0.52, skinCol, 0x450a0a, 0.25, { rot: [-1.15, 0, 0] });
            } else if (isGhoul) {
                // Ghul: Freiliegende Rippen & Nekrose-Flecken
                for (const ry of [0.18, 0.06, -0.06]) {
                    place('belly', new THREE.TorusGeometry(0.20, 0.022, 5, 10, Math.PI), 0, ry, 0.08, 0xe7e5e4, 0x000000, 0.15, { rot: [Math.PI / 2, 0, 0] });
                }
            } else {
                // Schulterpanzer & Brustplatte (Raider / Gunner / Supermutant)
                place('shell', new THREE.BoxGeometry(0.56 * s, 0.34 * s, 0.38 * s), 0, 0.16, 0, armorCol, 0x052e16, 0.18, { metalness: 0.38, roughness: 0.52 });
                place('shell', new THREE.SphereGeometry(0.16 * s, 8, 6), -0.34 * s, 0.28, 0, armorCol, 0x052e16, 0.2, { metalness: 0.42 });
                place('shell', new THREE.SphereGeometry(0.16 * s, 8, 6), 0.34 * s, 0.28, 0, armorCol, 0x052e16, 0.2, { metalness: 0.42 });
                if (arch === 'raider') {
                    // Raider: Schulterstacheln + diagonaler Patronengurt
                    place('shell', new THREE.ConeGeometry(0.038, 0.22, 5), -0.40, 0.45, 0, 0xd4d4d8, 0x000000, 0.1, { rot: [0, 0, 0.35] });
                    place('shell', new THREE.ConeGeometry(0.038, 0.22, 5), 0.40, 0.45, 0, 0xd4d4d8, 0x000000, 0.1, { rot: [0, 0, -0.35] });
                    place('shell', new THREE.BoxGeometry(0.08, 0.46, 0.42), 0, 0.14, 0, 0xb45309, 0x000000, 0.15, { rot: [0, 0, 0.55] });
                } else if (isMutant) {
                    // Supermutant: Gekreuzte Eisenketten über Brust
                    place('shell', new THREE.BoxGeometry(0.08, 0.52, 0.44), 0, 0.14, 0, 0x94a3b8, 0x000000, 0.2, { metalness: 0.7, rot: [0, 0, 0.55] });
                    place('shell', new THREE.BoxGeometry(0.08, 0.52, 0.44), 0, 0.14, 0, 0x94a3b8, 0x000000, 0.2, { metalness: 0.7, rot: [0, 0, -0.55] });
                }
            }

            // Kopf, Kiefer, Augen & Kopfschmuck
            const headY = 0.56 * s;
            if (isDeath) {
                place('head', new THREE.IcosahedronGeometry(0.21, 1), 0, headY, 0.10, skinCol, 0x450a0a, 0.3, { scale: [0.95, 0.9, 1.32] });
                place('head', new THREE.BoxGeometry(0.18, 0.08, 0.24), 0, headY - 0.10, 0.24, armorCol, 0x000000, 0.1);
                addEyes('head', 0.09, headY + 0.04, 0.26, 0xef4444, 0.044);
                for (const sx of [-1, 1]) {
                    place('head', new THREE.ConeGeometry(0.06, 0.48, 6), sx * 0.22, headY + 0.24, -0.06, 0xfef3c7, 0x713f12, 0.25, { rot: [0.55, 0, sx * -0.45] });
                    place('head', new THREE.ConeGeometry(0.025, 0.11, 4), sx * 0.06, headY - 0.06, 0.34, 0xffffff, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
                }
            } else {
                const headCol = isMutant ? 0x65a30d : (isGhoul ? 0xa16207 : 0xd6d3d1);
                place('head', new THREE.SphereGeometry(0.18 * s, 10, 8), 0, headY, 0.04, headCol, 0x052e16, 0.2);
                if (isMutant) {
                    // Supermutant: Wuchtiger Überaugenwulst + vorstehende Unterkiefer-Hauer
                    place('head', new THREE.BoxGeometry(0.28, 0.06, 0.12), 0, headY + 0.07, 0.18, 0x4d7c0f, 0x052e16, 0.2);
                    for (const sx of [-1, 1]) {
                        place('head', new THREE.ConeGeometry(0.025, 0.09, 4), sx * 0.07, headY - 0.06, 0.20, 0xfef3c7, 0x000000, 0.1);
                    }
                    addEyes('head', 0.075 * s, headY + 0.02, 0.20 * s, 0xfacc15, 0.036);
                } else if (isGunner || arch === 'raider') {
                    place('head', new THREE.SphereGeometry(0.20, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, headY + 0.02, 0.04, isGunner ? 0x1e293b : 0x57534e, 0x052e16, 0.2);
                    place('head', new THREE.BoxGeometry(0.22, 0.08, 0.12), 0, headY + 0.01, 0.18, isGunner ? 0x38bdf8 : 0xef4444, isGunner ? 0x0284c7 : 0x991b1b, 1.2);
                    if (arch === 'raider') {
                        // Roter Irokese auf Raider-Helm
                        place('head', new THREE.BoxGeometry(0.045, 0.15, 0.24), 0, headY + 0.22, 0.02, 0xef4444, 0x991b1b, 0.4);
                    } else {
                        // NVG-Nachtsichtgerät hochgeklappt auf Gunner-Helm
                        for (const sx of [-1, 1]) {
                            place('head', new THREE.CylinderGeometry(0.032, 0.032, 0.09, 6), sx * 0.055, headY + 0.14, 0.20, 0x39ff14, 0x166534, 0.9, { rot: [Math.PI / 2, 0, 0] });
                        }
                    }
                } else {
                    addEyes('head', 0.075 * s, headY + 0.02, 0.19 * s, 0x39ff14, 0.040);
                }
            }

            // Gegliederte Arme + Hände/Klauen + Waffe für Bewaffnete
            for (const sx of [-1, 1]) {
                place('arms', new THREE.CylinderGeometry(0.095 * s, 0.08 * s, 0.46 * s, 8), sx * 0.40 * s, 0.08, 0.06, skinCol, 0x052e16, 0.2, { rot: [-0.25, 0, sx * 0.12] });
                if (isDeath) {
                    place('claws', new THREE.SphereGeometry(0.11 * s, 7, 5), sx * 0.43 * s, -0.18, 0.16, skinCol, 0x052e16, 0.2);
                    for (const cx of [-0.06, 0, 0.06]) {
                        place('claws', new THREE.ConeGeometry(0.028 * s, 0.30 * s, 5), sx * 0.43 * s + cx, -0.26, 0.30, 0xfef3c7, 0x713f12, 0.3, { rot: [Math.PI / 2.2, 0, 0] });
                    }
                } else {
                    place('claws', new THREE.SphereGeometry(0.09 * s, 7, 5), sx * 0.42 * s, -0.16, 0.16, skinCol, 0x052e16, 0.2);
                }
            }
            if (arch === 'raider' || isGunner || isMutant) {
                const gunLen = isMutant ? 0.72 : 0.56;
                place('arms', new THREE.BoxGeometry(0.09, 0.12, gunLen), 0.42 * s, -0.10, 0.38, 0x27272a, 0x000000, 0.1, { metalness: 0.65, roughness: 0.38 });
                place('arms', new THREE.CylinderGeometry(0.022, 0.022, 0.26, 6), 0.42 * s, -0.07, 0.68, 0x94a3b8, 0x000000, 0.1, { metalness: 0.7, rot: [Math.PI / 2, 0, 0] });
                if (isGunner) {
                    place('arms', new THREE.BoxGeometry(0.05, 0.05, 0.16), 0.42 * s, -0.04, 0.54, 0x38bdf8, 0x38bdf8, 1.4);
                }
            }

            // Kräftige Beine + Stiefel/Füße
            for (const sx of [-1, 1]) {
                place('legs', new THREE.CylinderGeometry(0.11 * s, 0.09 * s, 0.52 * s, 8), sx * 0.17 * s, -0.46, 0, isDeath ? skinCol : 0x334155, 0x052e16, 0.2);
                place('legs', new THREE.BoxGeometry(0.18 * s, 0.11, 0.28 * s), sx * 0.17 * s, -0.72, 0.05, isDeath ? 0xfef3c7 : 0x1e293b, 0x000000, 0.15);
            }
        }

        // Boss- / Legendär-Krone bzw. Signatur-Aura
        if (enemy && (enemy.isBoss || enemy.isLegendary)) {
            const auraCol = enemy.isBoss ? 0xef4444 : 0xfacc15;
            const halo = new THREE.Mesh(
                new THREE.TorusGeometry(0.46, 0.025, 6, 24),
                new THREE.MeshBasicMaterial({ color: auraCol, transparent: true, opacity: 0.85 })
            );
            halo.rotation.x = Math.PI / 2;
            halo.position.y = 0.92;
            g.add(halo);
        }

        return { group: g, partMap };
    }

    syncVatsEnemy(enemy) {
        if (!this.isVatsMounted() || !this.vats.stageGroup || !enemy) return false;
        const sig = `${enemy.id || ''}|${enemy.name || ''}|${enemy.isBoss ? 1 : 0}|${enemy.isLegendary ? 1 : 0}`;
        if (sig !== this.vats.enemySig) {
            this.vats.enemySig = sig;
            if (this.vats.enemyGroup) {
                this.vats.stageGroup.remove(this.vats.enemyGroup);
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
        v.focusedPart = partKey || 'torso';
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
                // Plasma, Laser & Ballistik
                const col = kind === 'plasma' ? 0x39ff14 : (kind === 'laser' ? 0xef4444 : 0xfacc15);
                const radius = kind === 'plasma' ? 0.05 : (kind === 'laser' ? 0.022 : 0.028);
                const beam = new THREE.Mesh(
                    new THREE.CylinderGeometry(radius, radius * 1.2, spanLen, 6),
                    new THREE.MeshBasicMaterial({ color: col })
                );
                orientAlongShot(beam);
                v.beamGroup.add(beam);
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
        const isDuel = v.cameraMode === 'duel';
        const enemyAtk = v.enemyAttackUntil > timeMs ? Math.sin(((v.enemyAttackUntil - timeMs) / 340) * Math.PI) : 0;
        const playerAtk = (v.playerAction && v.playerAction.until > timeMs)
            ? Math.sin(((v.playerAction.until - timeMs) / 340) * Math.PI)
            : 0;
        if (v.enemyGroup) {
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
            if (typeof v.targetBracket.lookAt === 'function') {
                v.targetBracket.lookAt(v.camera.position);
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
        if (v.bloomComposer) {
            v.bloomComposer.render();
        } else {
            v.renderer.render(v.scene, v.camera);
        }
        return true;
    }

    // =====================================================
    // === PHASE 1A: 3D-BÜHNE FÜR LAGER & STÄDTE ========
    // =====================================================
    mountScene(hostEl, kind, opts = {}) {
        if (typeof document === 'undefined' || !hostEl) return false;
        const s = this.sceneStage;
        if (s.mounted && s.container === hostEl && s.renderer) {
            return this.syncScene(kind, opts);
        }
        this.unmountScene();

        const canvas = document.createElement('canvas');
        canvas.id = 'scene-3d-canvas';
        canvas.className = 'w-full h-full block cursor-grab active:cursor-grabbing';

        const q = resolveQualitySetting(this.qualityTier);
        let renderer;
        try {
            renderer = createSceneWebGLRenderer(canvas, q.tier);
        } catch (_) {
            return false;
        }

        const scene = new THREE.Scene();
        const isGhost = kind === 'ghost_city' || opts.cityId === 'ghost_city';
        const bgCol = isGhost ? 0x0b0414 : 0x06100a;
        scene.background = new THREE.Color(bgCol);
        scene.fog = new THREE.FogExp2(bgCol, isGhost ? 0.065 : 0.032);

        const rect = typeof hostEl.getBoundingClientRect === 'function' ? hostEl.getBoundingClientRect() : null;
        const w = Math.max(64, Math.round(hostEl.clientWidth || (rect && rect.width) || 320));
        const h = Math.max(64, Math.round(hostEl.clientHeight || (rect && rect.height) || 200));
        const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 80);

        const hemi = new THREE.HemisphereLight(isGhost ? 0xc084fc : 0xbbf7d0, 0x0f172a, 0.95);
        scene.add(hemi);
        const sun = new THREE.DirectionalLight(isGhost ? 0xd8b4fe : 0xfef3c7, 1.35);
        sun.position.set(4.5, 8.5, 5.5);
        sun.castShadow = q.shadowsEnabled;
        if (sun.shadow && sun.shadow.mapSize) sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
        scene.add(sun);

        const rim = new THREE.DirectionalLight(isGhost ? 0xa855f7 : 0x39ff14, 0.48);
        rim.position.set(-5.0, 3.5, -5.5);
        scene.add(rim);

        const sdCount = 52;
        const sdPos = new Float32Array(sdCount * 3);
        for (let i = 0; i < sdCount; i++) {
            sdPos[i * 3] = (pseudoRand(i, 81) - 0.5) * 14;
            sdPos[i * 3 + 1] = 0.25 + pseudoRand(i, 83) * 5.2;
            sdPos[i * 3 + 2] = (pseudoRand(i, 89) - 0.5) * 14;
        }
        const sdGeo = new THREE.BufferGeometry();
        if (typeof sdGeo.setAttribute === 'function') {
            sdGeo.setAttribute('position', new THREE.BufferAttribute(sdPos, 3));
        }
        const sceneDust = new THREE.Points(sdGeo, new THREE.PointsMaterial({
            color: isGhost ? 0xe879f9 : 0x86efac,
            size: 0.08,
            transparent: true,
            opacity: 0.36,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        }));
        scene.add(sceneDust);
        s.ambientDust = sceneDust;

        const sceneEnv = getWastelandEnvMap(renderer, { isGhost, isDungeon: false, darkness: isGhost ? 0.65 : 0.25 });
        if (sceneEnv && 'environment' in scene) {
            scene.environment = sceneEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.78;
        }
        s.bloomComposer = createBloomComposer(renderer, scene, camera, {
            width: w,
            height: h,
            threshold: 0.76,
            strength: q.tier === 'high' ? 0.56 : 0.44,
            vignette: 0.22,
            enabled: q.tier !== 'low'
        });

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const hoverBadge = document.createElement('div');
        hoverBadge.id = 'scene-3d-hover-label';
        hoverBadge.className = 'hidden absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 bg-black/85 border border-[#39ff14]/80 rounded text-[11px] font-mono text-[#39ff14] pointer-events-none whitespace-nowrap shadow-[0_0_8px_rgba(57,255,20,0.3)]';

        hostEl.innerHTML = '';
        hostEl.appendChild(canvas);
        hostEl.appendChild(hoverBadge);
        renderer.setSize(w, h, false);

        s.mounted = true;
        s.container = hostEl;
        s.renderer = renderer;
        s.scene = scene;
        s.camera = camera;
        s.sunLight = sun;
        s.rootGroup = rootGroup;
        s.hoverBadge = hoverBadge;
        s.kind = kind;
        s.sig = '';
        s.orbitYawOffset = 0;

        this._bindSceneInput(canvas);
        if (typeof window !== 'undefined') window.addEventListener('resize', s.boundResize);
        if (typeof ResizeObserver === 'function') {
            try {
                s.resizeObserver = new ResizeObserver(() => this.resizeScene());
                s.resizeObserver.observe(hostEl);
            } catch (_) {}
        }

        this.syncScene(kind, opts, true);
        this._startSceneLoop();
        return true;
    }

    _findTownInteractiveAt(clientX, clientY) {
        const s = this.sceneStage;
        if (!s.mounted || !s.renderer || !s.camera || !s.rootGroup) return null;
        if (s.kind !== 'town' && s.kind !== 'ghost_city') return null;
        const rect = s.renderer.domElement.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const ndc = new THREE.Vector2(
            ((clientX - rect.left) / rect.width) * 2 - 1,
            -((clientY - rect.top) / rect.height) * 2 + 1
        );
        this.raycaster.setFromCamera(ndc, s.camera);
        if (typeof this.raycaster.intersectObjects !== 'function') return null;
        const hits = this.raycaster.intersectObjects(s.rootGroup.children, true);
        for (const h of hits) {
            let cur = h.object;
            while (cur && cur !== s.rootGroup) {
                if (cur.userData && cur.userData.townAction) {
                    return { townAction: cur.userData.townAction, townLabel: cur.userData.townLabel || cur.userData.townAction };
                }
                cur = cur.parent;
            }
        }
        return null;
    }

    _findMinigameInteractiveAt(clientX, clientY) {
        const s = this.sceneStage;
        if (!s.mounted || !s.renderer || !s.camera || !s.rootGroup || s.kind !== 'minigame') return null;
        const rect = s.renderer.domElement.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const ndc = new THREE.Vector2(
            ((clientX - rect.left) / rect.width) * 2 - 1,
            -((clientY - rect.top) / rect.height) * 2 + 1
        );
        this.raycaster.setFromCamera(ndc, s.camera);
        if (typeof this.raycaster.intersectObjects !== 'function') return null;
        const hits = this.raycaster.intersectObjects(s.rootGroup.children, true);
        for (const h of hits) {
            let cur = h.object;
            while (cur && cur !== s.rootGroup) {
                if (cur.userData && cur.userData.mgAction) {
                    return cur.userData.mgAction;
                }
                cur = cur.parent;
            }
        }
        return null;
    }

    _bindSceneInput(dom) {
        const s = this.sceneStage;
        const setBadge = (hit) => {
            if (!s.hoverBadge) return;
            if (hit && hit.townLabel) {
                s.hoverBadge.textContent = `🏛️ ${hit.townLabel} · KLICKEN`;
                s.hoverBadge.classList.remove('hidden');
                dom.style.cursor = 'pointer';
            } else if (hit && hit.label) {
                s.hoverBadge.textContent = `🎮 ${hit.label}`;
                s.hoverBadge.classList.remove('hidden');
                dom.style.cursor = 'pointer';
            } else {
                s.hoverBadge.classList.add('hidden');
                dom.style.cursor = s.pointer.down ? 'grabbing' : 'grab';
            }
        };
        const onDown = (x, y) => {
            s.pointer.down = true;
            s.pointer.dragging = false;
            s.pointer.startX = x;
            s.pointer.startY = y;
            s.pointer.lastX = x;
            s.pointer.lastY = y;
        };
        const onMove = (x, y) => {
            if (!s.pointer.down) {
                if (s.kind === 'town' || s.kind === 'ghost_city') {
                    setBadge(this._findTownInteractiveAt(x, y));
                } else if (s.kind === 'minigame') {
                    setBadge(this._findMinigameInteractiveAt(x, y));
                }
                return;
            }
            const dx = x - s.pointer.lastX;
            const total = Math.hypot(x - s.pointer.startX, y - s.pointer.startY);
            if (total > 5) s.pointer.dragging = true;
            s.pointer.lastX = x;
            s.pointer.lastY = y;
            if (s.pointer.dragging) {
                if (s.hoverBadge) s.hoverBadge.classList.add('hidden');
                if (s.kind === 'char') {
                    s.orbitYawOffset -= dx * 0.012;
                } else {
                    s.orbitYawOffset = Math.max(-1.6, Math.min(1.6, s.orbitYawOffset - dx * 0.009));
                }
            }
        };
        const onUp = (e) => {
            const wasDrag = s.pointer.dragging;
            const wasDown = s.pointer.down;
            s.pointer.down = false;
            s.pointer.dragging = false;
            if (wasDown && !wasDrag && e) {
                if (s.kind === 'town' || s.kind === 'ghost_city') {
                    const hit = this._findTownInteractiveAt(e.clientX, e.clientY);
                    if (hit && hit.townAction && typeof UI !== 'undefined' && typeof UI.openTownBuildingAction === 'function') {
                        UI.openTownBuildingAction(hit.townAction);
                    }
                } else if (s.kind === 'minigame' && typeof MiniGames !== 'undefined') {
                    const mgHit = this._findMinigameInteractiveAt(e.clientX, e.clientY);
                    if (mgHit) {
                        if (mgHit.type === 'memory' && MiniGames.memory && typeof MiniGames.memory.input === 'function') {
                            MiniGames.memory.input(mgHit.index);
                        } else if (mgHit.type === 'wiring' && MiniGames.wiring && typeof MiniGames.wiring.rotate === 'function') {
                            MiniGames.wiring.rotate(mgHit.r, mgHit.c);
                        } else if (mgHit.type === 'safecracker' && MiniGames.safecracker && typeof MiniGames.safecracker.stepDigit === 'function') {
                            MiniGames.safecracker.stepDigit(mgHit.index, 1);
                        } else if (mgHit.type === 'dice' && MiniGames.dice && !MiniGames.dice.rolling && typeof MiniGames.dice.roll === 'function') {
                            MiniGames.dice.roll();
                        } else if (mgHit.type === 'defusal' && MiniGames.defusal && typeof MiniGames.defusal.cutWire === 'function') {
                            MiniGames.defusal.cutWire();
                        } else if (mgHit.type === 'lockpicking' && MiniGames.lockpicking) {
                            if (mgHit.action === 'rotate' && typeof MiniGames.lockpicking.rotatePin === 'function') {
                                MiniGames.lockpicking.rotatePin(Number(mgHit.delta) || 0);
                            } else if (typeof MiniGames.lockpicking.testLock === 'function') {
                                MiniGames.lockpicking.testLock();
                            }
                        }
                    }
                }
            }
        };
        dom.addEventListener('pointerdown', (e) => onDown(e.clientX, e.clientY));
        dom.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
        dom.addEventListener('pointerup', onUp);
        dom.addEventListener('pointercancel', () => { s.pointer.down = false; s.pointer.dragging = false; });
        dom.addEventListener('pointerleave', () => {
            s.pointer.down = false;
            s.pointer.dragging = false;
            if (s.hoverBadge) s.hoverBadge.classList.add('hidden');
        });
    }

    resizeScene() {
        const s = this.sceneStage;
        if (!s.mounted || !s.container || !s.renderer || !s.camera) return;
        const rect = typeof s.container.getBoundingClientRect === 'function' ? s.container.getBoundingClientRect() : null;
        const rawW = s.container.clientWidth || (rect && rect.width) || 0;
        const rawH = s.container.clientHeight || (rect && rect.height) || 0;
        if (rawW < 10 || rawH < 10) return;
        const w = Math.max(64, Math.round(rawW));
        const h = Math.max(64, Math.round(rawH));
        s.camera.aspect = w / h;
        s.camera.updateProjectionMatrix();
        s.renderer.setSize(w, h, false);
        if (s.bloomComposer) s.bloomComposer.setSize(w, h);
    }

    syncScene(kind, opts = {}, snapCamera = false) {
        const s = this.sceneStage;
        if (!s.mounted || !s.rootGroup || !s.scene) return false;
        const gameState = (typeof Game !== 'undefined' && Game.state) ? Game.state : null;
        const effectiveState = (kind === 'char' && opts.previewState) ? opts.previewState : gameState;
        const cityId = opts.cityId || effectiveState?.currentCityId || 'rusty_springs';
        const subView = opts.subView || (kind === 'camp' ? 'main' : kind);
        const campLevel = Number(opts.campLevel || effectiveState?.camp?.level || 1);
        const cookMethod = opts.cookMethod || 'grill';
        const cookingActive = Boolean(opts.cookingActive);
        const biome = opts.biome || effectiveState?.currentBiome || 'wasteland';
        const armorId = effectiveState?.equip?.body?.id || effectiveState?.equip?.armor?.id || '';
        const headId = effectiveState?.equip?.head?.id || '';
        const armsId = effectiveState?.equip?.arms?.id || '';
        const legsId = effectiveState?.equip?.legs?.id || '';
        const feetId = effectiveState?.equip?.feet?.id || '';
        const backId = effectiveState?.equip?.back?.id || '';
        const weaponId = effectiveState?.equip?.weapon?.id || '';
        const compId = effectiveState?.companion?.id || '';

        const isGhost = kind === 'ghost_city' || cityId === 'ghost_city';
        const bgCol = isGhost ? 0x0b0414 : ((kind === 'char' || kind === 'minigame') ? 0x031105 : 0x06100a);
        if (s.scene.background && typeof s.scene.background.setHex === 'function') s.scene.background.setHex(bgCol);
        if (s.scene.fog && s.scene.fog.color && typeof s.scene.fog.color.setHex === 'function') {
            s.scene.fog.color.setHex(bgCol);
            s.scene.fog.density = isGhost ? 0.065 : ((kind === 'char' || kind === 'minigame') ? 0.02 : 0.032);
        }

        const mgType = kind === 'minigame' ? String(opts.minigameType || 'hacking') : '';
        const mgDigits = kind === 'minigame' ? Number(opts.mgState?.digits || opts.mgState?.guess?.length || 0) : 0;
        const presetTag = opts.preset ? String(opts.preset) : '';
        const sig = kind === 'minigame'
            ? `minigame|${mgType}|${mgDigits}`
            : `${kind}|${cityId}|${subView}|${campLevel}|${cookMethod}|${cookingActive ? 1 : 0}|${biome}|${headId}|${armorId}|${armsId}|${legsId}|${feetId}|${backId}|${weaponId}|${compId}|${presetTag}`;
        if (sig !== s.sig) {
            s.sig = sig;
            s.kind = kind;
            if (kind === 'minigame') {
                s.anim = buildMinigameSceneContent(s.rootGroup, { minigameType: mgType, mgState: opts.mgState });
            } else if (kind === 'char') {
                s.anim = buildCharPreviewContent(s.rootGroup, opts, effectiveState);
            } else if (kind === 'camp') {
                s.anim = buildCampSceneContent(s.rootGroup, { biome, campLevel, subView, cookMethod, cookingActive }, gameState);
            } else {
                s.anim = buildTownSceneContent(s.rootGroup, { cityId: isGhost ? 'ghost_city' : cityId, subView }, gameState);
            }
        } else if (kind === 'minigame' && s.anim && typeof s.anim.updateState === 'function') {
            s.anim.updateState(opts.mgState);
        }

        const preset = resolveSceneCameraPreset(kind, { cityId: isGhost ? 'ghost_city' : cityId, subView });
        s.desiredLook.set(preset.look[0], preset.look[1], preset.look[2]);
        s.desiredOffset.set(preset.offset[0], preset.offset[1], preset.offset[2]);
        if (snapCamera && s.camera) {
            s.lookTarget.copy(s.desiredLook);
            s.camera.position.copy(s.desiredLook).add(s.desiredOffset);
            s.camera.lookAt(s.lookTarget);
        }
        return true;
    }

    _startSceneLoop() {
        const s = this.sceneStage;
        if (s.rafId) return;
        const tick = () => {
            if (!s.mounted) { s.rafId = null; return; }
            this.renderSceneFrame();
            if (typeof requestAnimationFrame === 'function') {
                s.rafId = requestAnimationFrame(tick);
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            s.rafId = requestAnimationFrame(tick);
        }
    }

    renderSceneFrame() {
        const s = this.sceneStage;
        if (!s.mounted || !s.renderer || !s.scene || !s.camera) return false;
        const t = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        const anim = s.anim;
        if (anim) {
            if (Array.isArray(anim.flames)) {
                for (const fl of anim.flames) {
                    const wave = Math.sin(t * 0.001 * fl.speed);
                    fl.mesh.scale.set(1 + wave * 0.14, 1 + Math.cos(t * 0.0014 * fl.speed) * 0.2, 1 - wave * 0.12);
                    fl.mesh.position.y = fl.baseY + wave * 0.03;
                }
            }
            if (Array.isArray(anim.embers)) {
                for (const em of anim.embers) {
                    const cyc = ((t * 0.0008 + em.phase) % 1);
                    em.mesh.position.y = 0.32 + cyc * 1.15;
                    em.mesh.position.x = em.baseX + Math.sin(t * 0.003 + em.phase) * 0.08;
                    em.mesh.position.z = em.baseZ + Math.cos(t * 0.0028 + em.phase) * 0.08;
                }
            }
            if (anim.fireLight) {
                anim.fireLight.intensity = 2.8 + Math.sin(t * 0.012) * 0.55 + Math.cos(t * 0.019) * 0.35;
            }
            if (anim.radarDish) {
                anim.radarDish.rotation.y = t * 0.0009;
            }
            if (Array.isArray(anim.windRotors)) {
                for (const wr of anim.windRotors) {
                    wr.rotation.z = t * 0.0022;
                }
            }
            if (Array.isArray(anim.smokePuffs)) {
                for (const sp of anim.smokePuffs) {
                    const cyc = ((t * 0.00045 + sp.phase) % 1);
                    sp.mesh.position.y = (sp.baseY ?? 0.45) + cyc * 1.35;
                    sp.mesh.position.x = sp.baseX + Math.sin(t * 0.0025 + sp.phase * 6) * 0.12;
                    sp.mesh.position.z = sp.baseZ + Math.cos(t * 0.0022 + sp.phase * 6) * 0.10;
                    sp.mesh.scale.setScalar(0.75 + cyc * 0.65);
                }
            }
            if (Array.isArray(anim.banners)) {
                anim.banners.forEach((bn, idx) => {
                    bn.rotation.x = Math.sin(t * 0.0038 + idx * 1.1) * 0.14;
                });
            }
            if (Array.isArray(anim.beacons)) {
                for (const b of anim.beacons) {
                    b.rotation.y = t * 0.002;
                    const pulse = 0.92 + Math.sin(t * 0.006) * 0.14;
                    b.scale.setScalar(pulse);
                }
            }
            if (Array.isArray(anim.spores)) {
                for (const sp of anim.spores) {
                    sp.mesh.position.y = sp.baseY + Math.sin(t * 0.0018 + sp.phase) * 0.25;
                }
            }
            if (anim.scanBar) {
                anim.scanBar.position.x = -0.25 + Math.sin(t * 0.0025) * 0.55;
            }
            if (anim.sparkCore) {
                anim.sparkCore.scale.setScalar(0.8 + Math.abs(Math.sin(t * 0.02)) * 0.75);
                anim.sparkCore.rotation.y = t * 0.01;
            }
            if (Array.isArray(anim.companions)) {
                for (const c of anim.companions) {
                    if (c.userData?.tail) c.userData.tail.rotation.y = Math.sin(t * 0.01) * 0.4;
                    if (c.userData?.isBot) c.position.y = Math.sin(t * 0.004) * 0.08;
                }
            }
            if (anim.kind === 'char') {
                if (anim.scanBeam) {
                    anim.scanBeam.position.y = 0.20 + ((Math.sin(t * 0.0022) + 1) * 0.5) * 1.15;
                }
                if (anim.scanRing) {
                    anim.scanRing.rotation.z = t * 0.0012;
                }
                if (anim.player) {
                    anim.player.position.y = Math.sin(t * 0.0025) * 0.025;
                }
                if (anim.companion) {
                    if (anim.companion.userData?.tail) anim.companion.userData.tail.rotation.y = Math.sin(t * 0.01) * 0.4;
                    if (anim.companion.userData?.isBot) anim.companion.position.y = Math.sin(t * 0.004) * 0.08;
                }
            }
            if (anim.kind === 'minigame' && anim.rolling && Array.isArray(anim.diceMeshes)) {
                anim.diceMeshes.forEach((d, idx) => {
                    d.rotation.x = t * 0.014 + idx * 1.1;
                    d.rotation.y = t * 0.018 + idx * 0.7;
                    d.position.y = 0.46 + Math.abs(Math.sin(t * 0.01 + idx)) * 0.35;
                });
            }
        }

        if (s.ambientDust) {
            s.ambientDust.rotation.y = t * 0.00018;
        }
        FOLIAGE_WIND_UNIFORMS.uTime.value = t * 0.001;
        WATER_SHADER_TIME.value = t * 0.001;
        s.lookTarget.lerp(s.desiredLook, 0.12);
        const yaw = s.orbitYawOffset + Math.sin(t * 0.00035) * 0.07;
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const rx = s.desiredOffset.x * cosY + s.desiredOffset.z * sinY;
        const rz = -s.desiredOffset.x * sinY + s.desiredOffset.z * cosY;
        const targetCamPos = new THREE.Vector3(
            s.lookTarget.x + rx,
            s.lookTarget.y + s.desiredOffset.y,
            s.lookTarget.z + rz
        );
        s.camera.position.lerp(targetCamPos, 0.12);
        s.camera.lookAt(s.lookTarget);

        if (s.bloomComposer) {
            s.bloomComposer.render();
        } else {
            s.renderer.render(s.scene, s.camera);
        }
        return true;
    }

    unmountScene() {
        const s = this.sceneStage;
        if (s.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(s.rafId);
        s.rafId = null;
        if (typeof window !== 'undefined') window.removeEventListener('resize', s.boundResize);
        if (s.resizeObserver) {
            try { s.resizeObserver.disconnect(); } catch (_) {}
            s.resizeObserver = null;
        }
        if (s.bloomComposer) {
            try { s.bloomComposer.dispose(); } catch (_) {}
            s.bloomComposer = null;
        }
        if (s.renderer) {
            try { s.renderer.dispose(); } catch (_) {}
        }
        if (s.container) {
            try { s.container.innerHTML = ''; } catch (_) {}
        }
        s.mounted = false;
        s.container = null;
        s.renderer = null;
        s.scene = null;
        s.camera = null;
        s.sunLight = null;
        s.ambientDust = null;
        s.hoverBadge = null;
        s.rootGroup = null;
        s.anim = null;
        s.sig = '';
        s.pointer.down = false;
        s.pointer.dragging = false;
    }

    // =====================================================
    // === PHASE 1A: 3D-VAULT-101-TOR CINEMATIC ============
    // =====================================================
    mountVault(hostEl) {
        if (typeof document === 'undefined' || !hostEl) return false;
        this.unmountVault();

        const canvas = document.createElement('canvas');
        canvas.id = 'vault-3d-canvas';
        canvas.className = 'absolute inset-0 w-full h-full block z-[2] pointer-events-none';

        let renderer;
        try {
            renderer = createSceneWebGLRenderer(canvas);
        } catch (_) {
            return false;
        }

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x040906);
        scene.fog = new THREE.FogExp2(0x040906, 0.055);

        const w = Math.max(320, hostEl.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 640) || 640);
        const h = Math.max(240, hostEl.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 480) || 480);
        const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 60);
        camera.position.set(0, 0.3, 6.2);

        scene.add(new THREE.HemisphereLight(0x86efac, 0x0f172a, 0.85));
        const keyLight = new THREE.DirectionalLight(0xfef08a, 1.3);
        keyLight.position.set(3, 5, 6);
        scene.add(keyLight);

        const parts = buildVaultSceneContent(scene);
        hostEl.appendChild(canvas);
        renderer.setSize(w, h, false);

        const v = this.vaultStage;
        v.mounted = true;
        v.container = hostEl;
        v.renderer = renderer;
        v.scene = scene;
        v.camera = camera;
        v.parts = parts;
        v.startedAt = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();

        if (typeof window !== 'undefined') window.addEventListener('resize', v.boundResize);
        this.renderVaultFrame();
        const tick = () => {
            if (!v.mounted) { v.rafId = null; return; }
            this.renderVaultFrame();
            if (typeof requestAnimationFrame === 'function') {
                v.rafId = requestAnimationFrame(tick);
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            v.rafId = requestAnimationFrame(tick);
        }
        return true;
    }

    resizeVault() {
        const v = this.vaultStage;
        if (!v.mounted || !v.container || !v.renderer || !v.camera) return;
        const w = Math.max(320, v.container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 640) || 640);
        const h = Math.max(240, v.container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 480) || 480);
        v.camera.aspect = w / h;
        v.camera.updateProjectionMatrix();
        v.renderer.setSize(w, h, false);
    }

    renderVaultFrame() {
        const v = this.vaultStage;
        if (!v.mounted || !v.renderer || !v.scene || !v.camera || !v.parts) return false;
        const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        const elapsed = Math.max(0, (now - v.startedAt) / 1000);

        // 0..0.7s Rütteln/Entriegeln, 0.7..3.4s Wegrollen nach links, 2.2..4.8s Kamerafahrt hinein
        const shake = elapsed < 0.7 ? Math.sin(elapsed * 42) * 0.035 : 0;
        const openT = Math.max(0, Math.min(1, (elapsed - 0.65) / 2.7));
        const ease = openT < 0.5 ? 2 * openT * openT : 1 - Math.pow(-2 * openT + 2, 2) / 2;
        v.parts.doorPivot.position.x = -ease * 3.15 + shake;
        v.parts.doorPivot.position.z = 0.15 + Math.sin(openT * Math.PI) * 0.35;
        v.parts.doorPivot.rotation.z = ease * 2.15;

        const camT = Math.max(0, Math.min(1, (elapsed - 1.9) / 2.8));
        const camEase = camT * camT * (3 - 2 * camT);
        v.camera.position.set(shake * 0.5, 0.3 - camEase * 0.1, 6.2 - camEase * 8.4);
        v.camera.lookAt(0, 0.2, -5.0);

        if (v.parts.warnLight) {
            v.parts.warnLight.intensity = 2.0 + Math.max(0, Math.sin(elapsed * 9.0)) * 3.2;
        }

        v.renderer.render(v.scene, v.camera);
        return true;
    }

    unmountVault() {
        const v = this.vaultStage;
        if (v.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(v.rafId);
        v.rafId = null;
        if (typeof window !== 'undefined') window.removeEventListener('resize', v.boundResize);
        if (v.renderer) {
            try { v.renderer.dispose(); } catch (_) {}
        }
        const c = document.getElementById('vault-3d-canvas');
        if (c && c.parentElement) c.parentElement.removeChild(c);
        v.mounted = false;
        v.container = null;
        v.renderer = null;
        v.scene = null;
        v.camera = null;
        v.parts = null;
    }

    // =====================================================
    // === PHASE 1B: 3D-ITEM- & WAFFEN-VORSCHAU ============
    // =====================================================
    isPreviewMounted() {
        const p = this.previewStage;
        return Boolean(p.mounted && p.container && p.container.parentElement);
    }

    mountPreview(hostEl, itemDef, invItem = null) {
        if (typeof document === 'undefined' || !hostEl || !itemDef) return false;
        this.unmountPreview();

        const canvas = document.createElement('canvas');
        canvas.id = 'preview-3d-canvas';
        canvas.className = 'w-full h-full block cursor-grab active:cursor-grabbing';

        let renderer;
        try {
            renderer = createSceneWebGLRenderer(canvas);
        } catch (_) {
            return false;
        }

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x031105);
        scene.fog = new THREE.FogExp2(0x031105, 0.04);

        const rect = typeof hostEl.getBoundingClientRect === 'function' ? hostEl.getBoundingClientRect() : null;
        const w = Math.max(64, Math.round(hostEl.clientWidth || (rect && rect.width) || 220));
        const h = Math.max(64, Math.round(hostEl.clientHeight || (rect && rect.height) || 160));
        const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 40);

        scene.add(new THREE.HemisphereLight(0x86efac, 0x0f172a, 1.05));
        const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.45);
        keyLight.position.set(2.5, 4.5, 3.5);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x39ff14, 0.55);
        rimLight.position.set(-3.0, 2.0, -3.0);
        scene.add(rimLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        let anim;
        if (itemDef.__dungeonPortal) {
            anim = buildDungeonPortalPreviewContent(rootGroup, itemDef.dungeonType);
        } else if (itemDef.__cookingPreview) {
            anim = buildCookingPotPreviewContent(rootGroup, itemDef.cookMethod);
        } else if (itemDef.__caravanPreview) {
            anim = buildCaravanPreviewContent(rootGroup);
        } else if (itemDef.__worldPoi) {
            anim = buildWorldPoiPreviewContent(rootGroup, itemDef.poiKind);
        } else if (itemDef.__monsterPreview) {
            const accentCol = itemDef.isApex ? 0xf59e0b : (itemDef.isBoss ? 0xef4444 : 0x39ff14);
            const turntable = new THREE.Group();
            const plinth = new THREE.Mesh(
                new THREE.CylinderGeometry(0.85, 0.98, 0.14, 16),
                new THREE.MeshStandardMaterial({ color: 0x071a0c, roughness: 0.72, metalness: 0.25, flatShading: true })
            );
            plinth.position.y = -0.58;
            turntable.add(plinth);
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(0.82, 0.024, 8, 24),
                new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.6 })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.y = -0.49;
            turntable.add(ring);

            const built = this._buildVatsEnemyModel({ id: itemDef.enemyId || 'raider', name: itemDef.name || '' });
            const mGroup = built?.group || new THREE.Group();
            try {
                const box = new THREE.Box3().setFromObject(mGroup);
                const size = new THREE.Vector3();
                const center = new THREE.Vector3();
                box.getSize(size);
                box.getCenter(center);
                const maxDim = Math.max(0.5, size.x, size.y, size.z);
                const sc = 1.18 / maxDim;
                mGroup.scale.setScalar(sc);
                mGroup.position.set(-center.x * sc, -box.min.y * sc - 0.50, -center.z * sc);
            } catch (_) {
                mGroup.scale.setScalar(0.55);
                mGroup.position.set(0, -0.48, 0);
            }
            const spinWrap = new THREE.Group();
            spinWrap.add(mGroup);
            const archKey = resolveEnemyArchId({ id: itemDef.enemyId || 'raider', name: itemDef.name || '' });
            tryAttachOptionalGlb(`enemy:${itemDef.enemyId || archKey}`, spinWrap, { targetHeight: 1.18, baseY: -0.50 })
                || tryAttachOptionalGlb(`enemy:${archKey}`, spinWrap, { targetHeight: 1.18, baseY: -0.50 });
            turntable.add(spinWrap);
            rootGroup.add(turntable);
            anim = { kind: 'monster', turntable, itemMesh: spinWrap, staticY: true };
        } else {
            anim = buildItemPreviewContent(rootGroup, itemDef, invItem);
        }

        hostEl.innerHTML = '';
        hostEl.appendChild(canvas);
        renderer.setSize(w, h, false);

        const p = this.previewStage;
        p.mounted = true;
        p.container = hostEl;
        p.renderer = renderer;
        p.scene = scene;
        p.camera = camera;
        p.rootGroup = rootGroup;
        p.anim = anim;
        p.orbitYaw = 0.45;
        p.orbitPitch = 0.25;
        p.sig = `${itemDef.id || itemDef.name || ''}|${invItem?.upgradeLevel || 0}|${invItem?.props?.modCount || 0}`;

        const onDown = (x, y) => { p.pointer.down = true; p.pointer.lastX = x; p.pointer.lastY = y; };
        const onMove = (x, y) => {
            if (!p.pointer.down) return;
            const dx = x - p.pointer.lastX;
            const dy = y - p.pointer.lastY;
            p.pointer.lastX = x;
            p.pointer.lastY = y;
            p.orbitYaw -= dx * 0.015;
            p.orbitPitch = Math.max(-0.45, Math.min(0.85, p.orbitPitch + dy * 0.01));
        };
        const onUp = () => { p.pointer.down = false; };
        canvas.addEventListener('pointerdown', (e) => onDown(e.clientX, e.clientY));
        canvas.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
        canvas.addEventListener('pointerup', onUp);
        canvas.addEventListener('pointercancel', onUp);
        canvas.addEventListener('pointerleave', onUp);

        if (typeof window !== 'undefined') window.addEventListener('resize', p.boundResize);
        if (typeof ResizeObserver === 'function') {
            try {
                p.resizeObserver = new ResizeObserver(() => this.resizePreview());
                p.resizeObserver.observe(hostEl);
            } catch (_) {}
        }

        this.renderPreviewFrame();
        const tick = () => {
            if (!p.mounted) { p.rafId = null; return; }
            this.renderPreviewFrame();
            if (typeof requestAnimationFrame === 'function') {
                p.rafId = requestAnimationFrame(tick);
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            p.rafId = requestAnimationFrame(tick);
        }
        return true;
    }

    resizePreview() {
        const p = this.previewStage;
        if (!p.mounted || !p.container || !p.renderer || !p.camera) return;
        const rect = typeof p.container.getBoundingClientRect === 'function' ? p.container.getBoundingClientRect() : null;
        const rawW = p.container.clientWidth || (rect && rect.width) || 0;
        const rawH = p.container.clientHeight || (rect && rect.height) || 0;
        if (rawW < 10 || rawH < 10) return;
        const w = Math.max(64, Math.round(rawW));
        const h = Math.max(64, Math.round(rawH));
        p.camera.aspect = w / h;
        p.camera.updateProjectionMatrix();
        p.renderer.setSize(w, h, false);
    }

    renderPreviewFrame() {
        const p = this.previewStage;
        if (!p.mounted || !p.renderer || !p.scene || !p.camera) return false;
        const t = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (p.anim && p.anim.itemMesh) {
            if (!p.anim.staticY) {
                p.anim.itemMesh.position.y = 0.08 + Math.sin(t * 0.0028) * 0.04;
            }
            if (!p.pointer.down) {
                p.anim.itemMesh.rotation.y = t * 0.0011;
            }
            if (p.anim.flame) {
                const flk = 0.88 + Math.sin(t * 0.018) * 0.18;
                p.anim.flame.scale.set(flk, 0.9 + Math.cos(t * 0.022) * 0.24, flk);
            }
        }
        // Abstand dynamisch an Aspect anpassen, damit Podest & Scan-Kreis unten und seitlich nie abgeschnitten werden
        const aspect = Math.max(0.65, Math.min(1.6, Number(p.camera.aspect) || 1));
        const dist = aspect < 1.05 ? (3.05 / Math.max(0.75, aspect)) : 2.95;
        const cp = Math.cos(p.orbitPitch);
        p.camera.position.set(
            Math.sin(p.orbitYaw) * cp * dist,
            Math.sin(p.orbitPitch) * dist + 0.14,
            Math.cos(p.orbitYaw) * cp * dist
        );
        p.camera.lookAt(0, -0.06, 0);
        p.renderer.render(p.scene, p.camera);
        return true;
    }

    unmountPreview() {
        const p = this.previewStage;
        if (p.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(p.rafId);
        p.rafId = null;
        if (typeof window !== 'undefined') window.removeEventListener('resize', p.boundResize);
        if (p.resizeObserver) {
            try { p.resizeObserver.disconnect(); } catch (_) {}
            p.resizeObserver = null;
        }
        if (p.renderer) {
            try { p.renderer.dispose(); } catch (_) {}
        }
        if (p.container) {
            try { p.container.innerHTML = ''; } catch (_) {}
        }
        p.mounted = false;
        p.container = null;
        p.renderer = null;
        p.scene = null;
        p.camera = null;
        p.rootGroup = null;
        p.anim = null;
        p.sig = '';
    }
}

window.World3DEngine = new World3DController();
export { BIOME_PALETTES, getBiomePalette, getWeaponStyle, resolveEnemyArchId, World3DController };
