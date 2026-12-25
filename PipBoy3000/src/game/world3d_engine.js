// Pip-Boy 3003 — Optionaler 3D-Low-Poly-Diorama-, Weltkarten-Hologramm- & V.A.T.S.-3D-Renderer
// (Lazy-Bundle world3d.js)
//
// Schlanke Controller-Fassade; die vier Bühnen liegen modular in ./world3d/:
//   - overworld_stage.js  (Sektor-Terrain, Wetter, Sky-Dome, Navigation)
//   - worldmap_holo.js    (3D-Weltkarten-Relief, Tooltip & Pins)
//   - vats_stage.js       (Duell-/V.A.T.S.-Kamera, Part-Targeting, Treffer-FX)
//   - diorama_stage.js    (Lager, Städte, Vault-Tor, Minigame- & Item-Vorschau)
//
// Liest ausschließlich `Game.state`, `WorldGen` und `UI.collectWorldPois()`.
// Verändert niemals Spiellogik, Balance oder Spielstand. 2D bleibt der Standard.

import * as THREE from 'three';
import {
    BIOME_PALETTES,
    getBiomePalette,
    getWeaponStyle,
    resolveEnemyArchId,
    createSharedAssets
} from './world3d/palette.js';
import {
    resolveQualitySetting,
    isMobileSafari
} from './world3d/scenes_diorama.js';
import {
    PerfQualityMonitor,
    FxMeshPool,
    collectSharedAssetSet
} from './world3d/perf_manager.js';
import {
    WATER_SHADER_TIME,
    getPbrSurfaceMaps,
    getContactShadowCacheAssets
} from './world3d/gfx_pipeline.js';
import {
    CAMERA_PRESETS,
    normalizeCameraPreset,
    createLightningState
} from './world3d/atmosphere_cam.js';
import { attachOverworldStage } from './world3d/overworld_stage.js';
import { attachWorldMapHolo } from './world3d/worldmap_holo.js';
import { attachVatsStage } from './world3d/vats_stage.js';
import { attachDioramaStage } from './world3d/diorama_stage.js';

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
        this.radCloudGroup = null;
        this.fxGroup = null;
        this._lastRadCloudSig = '';
        this._atmosColors = null;
        this._playerMotion = { speed: 0, lastMovingMs: 0 };
        this.fxPool = new FxMeshPool({ maxPerKind: 24 });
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
        this._campDomeMesh = null;
        this._campDomeRing = null;
        this.cameraPreset = 'iso';
        this.lightningState = createLightningState();
        this._lastManualOrbitMs = 0;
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
        this._snapCameraOnNextSync = true;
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
            sectorEventAnims: [],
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
        this._warmed = false;
        this._warmupMs = 0;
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

        const autoPref = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
            ? (window.PipSettings.get('autoQuality3d') !== false)
            : true;
        this.perfMonitor = new PerfQualityMonitor(this.qualityTier, autoPref);
        this._sharedAssetSet = null;
    }

    _getSharedAssetSet() {
        if (!this._sharedAssetSet) {
            let pbrMaps = null;
            try { pbrMaps = getPbrSurfaceMaps(); } catch (_) {}
            this._sharedAssetSet = collectSharedAssetSet(this._sharedGeo, this._sharedMat, pbrMaps, null);
        }
        try {
            const shadowAssets = getContactShadowCacheAssets();
            for (let i = 0; i < shadowAssets.length; i++) {
                if (shadowAssets[i]) this._sharedAssetSet.add(shadowAssets[i]);
            }
        } catch (_) {}
        return this._sharedAssetSet;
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
        this._sharedAssetSet = null;
    }

    _applyTierHardware(tier) {
        const q = resolveQualitySetting(tier || this.qualityTier);
        this.qualityTier = q.tier;
        const mobileSafari = isMobileSafari();
        const shadowsOn = mobileSafari ? (q.tier === 'high' && q.shadowsEnabled) : q.shadowsEnabled;
        const pxCap = mobileSafari ? Math.min(q.pixelRatioCap, q.tier === 'high' ? 1.35 : 1.05) : q.pixelRatioCap;
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const applyR = (r, sun) => {
            if (!r) return;
            if (typeof r.setPixelRatio === 'function') r.setPixelRatio(Math.min(dpr, pxCap));
            if (r.shadowMap) {
                r.shadowMap.enabled = shadowsOn;
                r.shadowMap.needsUpdate = true;
            }
            if (sun) {
                sun.castShadow = shadowsOn;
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
        const bloomOn = mobileSafari ? q.tier === 'high' : q.tier !== 'low';
        if (this.bloomComposer) {
            this.bloomComposer.setEnabled(bloomOn);
            if (typeof this.bloomComposer.setParams === 'function') this.bloomComposer.setParams({ blurPasses: q.bloomBlurPasses || 2 });
        }
        if (this.holo?.bloomComposer) this.holo.bloomComposer.setEnabled(bloomOn);
        if (this.vats?.bloomComposer) this.vats.bloomComposer.setEnabled(bloomOn);
        if (this.sceneStage?.bloomComposer) this.sceneStage.bloomComposer.setEnabled(bloomOn);
        if (this.scene && 'environment' in this.scene && (q.tier === 'low' || (mobileSafari && q.tier !== 'high'))) {
            this.scene.environment = null;
        }
        if (this.entityCache && this.entityCache.weatherPts) {
            this.entityCache.weatherKind = '';
        }
        return this.qualityTier;
    }

    isInteracting() {
        const now = Date.now();
        return Boolean(
            this.pointer.down
            || this.pointer.dragging
            || (this.pointer.active && this.pointer.active.size > 0)
            || (this._lastInteractionMs && (now - this._lastInteractionMs) < 900)
        );
    }

    setQuality(tier, opts = {}) {
        const q = resolveQualitySetting(tier || this.qualityTier);
        if (this.perfMonitor && !opts.isAuto) {
            this.perfMonitor.setPreferredTier(q.tier, true);
        }
        return this._applyTierHardware(q.tier);
    }

    setAutoQuality(enabled) {
        if (!this.perfMonitor) return false;
        const next = this.perfMonitor.setAutoEnabled(enabled);
        if (this.perfMonitor.activeTier !== this.qualityTier) {
            this._applyTierHardware(this.perfMonitor.activeTier);
        }
        return next;
    }

    warmup(opts = {}) {
        const start = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        let texturesReady = false;
        try {
            const maps = getPbrSurfaceMaps();
            texturesReady = Boolean(maps && Object.keys(maps).length > 0);
        } catch (_) {}
        try {
            if (typeof this._ensureSharedAssets === 'function') this._ensureSharedAssets();
        } catch (_) {}
        if (opts && opts.compileShaders && typeof document !== 'undefined' && typeof navigator !== 'undefined' && !/jsdom/i.test(String(navigator.userAgent || ''))) {
            try {
                const cvs = document.createElement('canvas');
                cvs.width = 64;
                cvs.height = 64;
                const r = new THREE.WebGLRenderer({ canvas: cvs, antialias: false, powerPreference: 'high-performance' });
                const sc = new THREE.Scene();
                const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 20);
                const mat = this._sharedMat && this._sharedMat.crate ? this._sharedMat.crate : new THREE.MeshStandardMaterial({ color: 0x39ff14 });
                const geo = this._sharedGeo && this._sharedGeo.box ? this._sharedGeo.box : new THREE.BoxGeometry(1, 1, 1);
                sc.add(new THREE.AmbientLight(0xffffff, 0.8));
                sc.add(new THREE.DirectionalLight(0xffffff, 1.0));
                sc.add(new THREE.Mesh(geo, mat));
                if (typeof r.compile === 'function') r.compile(sc, cam);
                if (typeof r.dispose === 'function') r.dispose();
            } catch (_) {}
        }
        const end = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        this._warmed = true;
        this._warmupMs = Math.max(0, Math.round(end - start));
        return this.getWarmupInfo();
    }

    getWarmupInfo() {
        return {
            warmed: Boolean(this._warmed),
            warmupMs: this._warmupMs || 0,
            texturesReady: Boolean(this._warmed),
            sharedGeometries: Object.keys(this._sharedGeo || {}).length,
            sharedMaterials: Object.keys(this._sharedMat || {}).length
        };
    }

    getPerfStats() {
        if (!this.perfMonitor) return null;
        return {
            ...this.perfMonitor.getStats(),
            fxPool: this.fxPool ? this.fxPool.getStats() : null,
            warmed: Boolean(this._warmed),
            warmupMs: this._warmupMs || 0
        };
    }

    _recordPerfFrame(nowMs, explicitDtMs = null, opts = null) {
        if (!this.perfMonitor) return null;
        const res = this.perfMonitor.recordFrame(nowMs, explicitDtMs, opts);
        if (res && res.changed) {
            this._applyTierHardware(res.nextTier);
        }
        return res;
    }

}

attachOverworldStage(World3DController);
attachWorldMapHolo(World3DController);
attachVatsStage(World3DController);
attachDioramaStage(World3DController);

window.World3DEngine = new World3DController();
export { BIOME_PALETTES, getBiomePalette, getWeaponStyle, resolveEnemyArchId, World3DController };
