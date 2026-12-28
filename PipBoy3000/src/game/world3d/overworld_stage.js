// Pip-Boy 3003 — Ausgelagerte 3D-Overworld-Bühne (Terrain, Wetter, Sky-Dome, Navigation)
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
    buildDungeonPortalPreviewContent,
    buildDungeonMechanisms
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

class OverworldStageMethods {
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

        try {
            const savedCam = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
                ? window.PipSettings.get('camera3dPreset')
                : null;
            if (savedCam === 'iso' || savedCam === 'chase' || savedCam === 'top' || savedCam === 'fps') {
                this.cameraPreset = savedCam;
                if (savedCam === 'fps') {
                    this._fpsPitch = 0;
                    const pRot = (typeof Game !== 'undefined' && Game.state?.player) ? (Game.state.player.rot || 0) : 0;
                    this.orbit.yaw = -pRot;
                }
            }
        } catch (_) {}

        const q = resolveQualitySetting(this.qualityTier);
        this.qualityTier = q.tier;
        const mobileSafari = isMobileSafari();
        const shadowsOn = mobileSafari ? (q.tier === 'high' && q.shadowsEnabled) : q.shadowsEnabled;
        const pxCap = mobileSafari ? Math.min(q.pixelRatioCap, q.tier === 'high' ? 1.8 : 1.45) : q.pixelRatioCap;

        const stage = document.createElement('div');
        stage.id = 'world3d-stage';
        stage.className = 'absolute inset-0 z-[5] overflow-hidden select-none';

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: !mobileSafari && q.tier !== 'low', powerPreference: 'high-performance', alpha: false, preserveDrawingBuffer: true });
        } catch (err) {
            throw new Error('WebGLRenderer init failed: ' + (err && err.message));
        }

        const gameCanvas = mapView.querySelector('#game-canvas');
        try {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pxCap));
        renderer.shadowMap.enabled = shadowsOn;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        if ('toneMapping' in renderer && THREE.ACESFilmicToneMapping !== undefined) {
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.12;
        }
        renderer.domElement.id = 'world3d-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        if (typeof renderer.domElement.addEventListener === 'function') {
            renderer.domElement.addEventListener('webglcontextlost', (ev) => {
                if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
                if (!this.mounted || this.renderer !== renderer) return;
                if (typeof console !== 'undefined' && typeof console.warn === 'function') {
                    console.warn('[World3D:webglcontextlost] WebGL-Kontext verloren auf #world3d-canvas');
                }
                if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setMode === 'function') {
                    window.World3D.setMode('2d', { silent: true });
                }
                if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ WebGL-Kontext verloren — automatisch auf 2D-Ansicht umgeschaltet.', 'text-yellow-400');
                }
            }, false);
        }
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

        const compassBtn = document.createElement('button');
        compassBtn.id = 'world3d-compass-btn';
        compassBtn.type = 'button';
        compassBtn.className = 'no-joystick absolute bottom-[4.75rem] right-3 z-20 px-2 py-0.5 bg-black/85 border border-[#39ff14]/70 rounded-full text-[11px] font-mono text-[#39ff14] flex items-center gap-1.5 shadow-[0_0_8px_rgba(57,255,20,0.24)] cursor-pointer hover:border-yellow-400 hover:text-yellow-300';
        compassBtn.title = '3D-Kompass — Tippen richtet Kamera nach Norden aus';
        compassBtn.setAttribute('aria-label', '3D-Kompass nach Norden ausrichten');
        compassBtn.innerHTML = '<span id="world3d-compass-needle" class="inline-block font-bold text-yellow-300 transition-transform duration-100">▲</span><span>N</span><span id="world3d-compass-nav" class="hidden items-center gap-0.5 text-cyan-300"><span id="world3d-compass-nav-arrow" class="inline-block font-bold">➤</span><span id="world3d-compass-nav-label"></span></span>';
        compassBtn.onclick = (ev) => {
            ev.stopPropagation();
            this.resetSectorNorth();
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('ui');
            }
        };
        stage.appendChild(compassBtn);

        const camBtn = document.createElement('button');
        camBtn.id = 'world3d-cam-btn';
        camBtn.type = 'button';
        const activeMeta = getCameraPresetMeta(this.cameraPreset);
        const camLabels = { iso: '🎥 ISO', chase: '🎥 FOLGE', top: '🛰️ TAKTIK', fps: '🎯 FPS' };
        camBtn.className = 'no-joystick absolute bottom-11 right-3 z-20 px-2.5 py-1 bg-black/85 border border-[#39ff14]/70 rounded-full text-[11px] font-mono text-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.28)] cursor-pointer hover:border-yellow-400 hover:text-yellow-300';
        camBtn.textContent = camLabels[activeMeta.id] || '🎥 ISO';
        camBtn.dataset.cameraPreset = activeMeta.id;
        camBtn.title = '3D-Kameramodus wechseln (Taste V)';
        camBtn.setAttribute('aria-label', `3D-Kameramodus wechseln (${activeMeta.id}, Taste V)`);
        camBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.cycleCameraPreset === 'function') {
                window.World3D.cycleCameraPreset();
            } else {
                this.cycleCameraPreset();
            }
        };
        stage.appendChild(camBtn);

        const fpsBtn = document.createElement('button');
        fpsBtn.id = 'world3d-fps-btn';
        fpsBtn.type = 'button';
        fpsBtn.className = 'no-joystick absolute bottom-[10.75rem] right-3 z-20 px-2.5 py-0.5 bg-black/85 border border-yellow-500/80 rounded-full text-[11px] font-mono text-yellow-300 shadow-[0_0_10px_rgba(250,204,21,0.28)] cursor-pointer hover:border-yellow-300';
        fpsBtn.title = 'Ego-Shooter-Ansicht (FPS-Hybrid) umschalten';
        fpsBtn.setAttribute('aria-label', 'Ego-Shooter-Ansicht umschalten');
        fpsBtn.setAttribute('aria-pressed', activeMeta.id === 'fps' ? 'true' : 'false');
        fpsBtn.textContent = '🎯 FPS';
        fpsBtn.onclick = (ev) => {
            ev.stopPropagation();
            const nextPreset = this.cameraPreset === 'fps' ? 'iso' : 'fps';
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setCameraPreset === 'function') {
                window.World3D.setCameraPreset(nextPreset);
            } else {
                this.setCameraPreset(nextPreset);
            }
        };
        stage.appendChild(fpsBtn);

        const fpsHud = document.createElement('div');
        fpsHud.id = 'world3d-fps-hud';
        fpsHud.className = `${activeMeta.id === 'fps' ? '' : 'hidden '}absolute inset-0 z-[18] pointer-events-none select-none`;
        fpsHud.innerHTML = `
            <div id="world3d-fps-crosshair" class="fps-crosshair" aria-hidden="true">
                <span class="fps-tick t"></span><span class="fps-tick b"></span><span class="fps-tick l"></span><span class="fps-tick r"></span>
                <span class="fps-dot"></span>
                <span id="world3d-fps-hitmarker" class="fps-hitmarker hidden">✕</span>
            </div>
            <div id="world3d-fps-target" class="hidden absolute top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-black/85 border border-red-500/80 rounded text-[11px] font-mono text-red-200 whitespace-nowrap shadow-[0_0_12px_rgba(239,68,68,0.35)]"></div>
            <div id="world3d-fps-ammo" class="absolute bottom-3 left-3 px-2.5 py-1 bg-black/80 border border-yellow-500/65 rounded text-[11px] font-mono text-yellow-300">🔫 BEREIT</div>
            <div class="no-joystick pointer-events-auto absolute bottom-11 left-3 flex flex-col gap-1.5">
                <button type="button" id="world3d-fps-fire-btn" class="px-3.5 py-2 bg-red-950/90 border-2 border-red-400 rounded-lg text-xs font-mono font-bold text-red-100 shadow-[0_0_16px_rgba(239,68,68,0.45)] active:scale-95">🔥 FEUER</button>
                <div class="flex gap-1.5">
                    <button type="button" id="world3d-fps-vats-btn" class="px-2 py-1 bg-black/85 border border-[#39ff14]/80 rounded text-[10px] font-mono font-bold text-[#39ff14]">🎯 V.A.T.S.</button>
                    <button type="button" id="world3d-fps-lock-btn" class="hidden md:inline-flex px-2 py-1 bg-black/85 border border-cyan-500/80 rounded text-[10px] font-mono text-cyan-200">🔒 MAUS</button>
                </div>
            </div>`;
        stage.appendChild(fpsHud);
        const fpsFireBtn = fpsHud.querySelector('#world3d-fps-fire-btn');
        if (fpsFireBtn) fpsFireBtn.onclick = (ev) => { ev.stopPropagation(); this.triggerFpsFire(); };
        const fpsVatsBtn = fpsHud.querySelector('#world3d-fps-vats-btn');
        if (fpsVatsBtn) fpsVatsBtn.onclick = (ev) => { ev.stopPropagation(); this.triggerFpsVatsEngage(); };
        const fpsLockBtn = fpsHud.querySelector('#world3d-fps-lock-btn');
        if (fpsLockBtn) fpsLockBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (this.renderer?.domElement && typeof this.renderer.domElement.requestPointerLock === 'function') {
                try { this.renderer.domElement.requestPointerLock(); } catch (_) {}
            }
        };

        const rotateGate = document.createElement('div');
        rotateGate.id = 'world3d-fps-rotate-gate';
        rotateGate.className = 'hidden absolute inset-0 z-[28] bg-black/95 flex flex-col items-center justify-center p-5 text-center select-none';
        rotateGate.innerHTML = `
            <div class="max-w-sm w-full border-2 border-yellow-400 bg-[#050d05] p-4 rounded-lg shadow-[0_0_28px_rgba(250,204,21,0.3)] flex flex-col items-center gap-3">
                <div class="text-4xl animate-pulse">📱↻</div>
                <div class="text-base font-mono font-bold text-yellow-300 tracking-wider">BITTE GERÄT QUER HALTEN (LANDSCAPE)</div>
                <p class="text-xs font-mono text-green-300/90 leading-relaxed">Die Ego-Shooter-Ansicht ist im Hochformat gesperrt, damit du volle Sicht auf Hände, Waffe und Umgebung hast.</p>
                <button type="button" id="world3d-fps-rotate-fallback" class="no-joystick px-3 py-1.5 bg-green-950/80 border border-[#39ff14] rounded text-xs font-mono font-bold text-[#39ff14]">🎥 STATTDESSEN ISO-3D NUTZEN</button>
            </div>`;
        stage.appendChild(rotateGate);
        const rotateFallbackBtn = rotateGate.querySelector('#world3d-fps-rotate-fallback');
        if (rotateFallbackBtn) rotateFallbackBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setCameraPreset === 'function') {
                window.World3D.setCameraPreset('iso');
            } else {
                this.setCameraPreset('iso');
            }
        };

        const ctrlBtn = document.createElement('button');
        ctrlBtn.id = 'world3d-ctrl-btn';
        ctrlBtn.type = 'button';
        ctrlBtn.className = 'no-joystick hidden absolute bottom-[6.75rem] right-3 z-20 px-2.5 py-0.5 bg-black/85 border border-cyan-400/75 rounded-full text-[11px] font-mono text-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.25)] cursor-pointer hover:border-yellow-400 hover:text-yellow-300';
        ctrlBtn.title = '3D-Handysteuerung wechseln';
        ctrlBtn.setAttribute('aria-label', '3D-Handysteuerung wechseln');
        ctrlBtn.textContent = '🕹️ STICK';
        ctrlBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (typeof UI !== 'undefined' && typeof UI.cycle3dControlMode === 'function') {
                UI.cycle3dControlMode();
            }
        };
        stage.appendChild(ctrlBtn);

        const sonarBtn = document.createElement('button');
        sonarBtn.id = 'world3d-sonar-btn';
        sonarBtn.type = 'button';
        sonarBtn.className = 'no-joystick absolute bottom-[8.75rem] right-3 z-20 px-2.5 py-0.5 bg-black/85 border border-[#39ff14]/75 rounded-full text-[11px] font-mono text-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.28)] cursor-pointer hover:border-yellow-400 hover:text-yellow-300';
        sonarBtn.title = 'Pip-Sonar-Puls aussenden (scannt Gegner, Verstecke & POIs in 3D)';
        sonarBtn.setAttribute('aria-label', 'Pip-Sonar-Puls aussenden');
        sonarBtn.textContent = '📡 SONAR';
        sonarBtn.onclick = (ev) => {
            ev.stopPropagation();
            this.triggerSonarPulse();
        };
        stage.appendChild(sonarBtn);

        const hint = document.createElement('div');
        hint.className = 'hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap';
        hint.textContent = 'Ziehen: Kamera · Scrollen: Zoom · V: Kamera-Modus · Klick: Laufen';
        stage.appendChild(hint);

        mapView.insertBefore(stage, mapView.firstChild);
        if (gameCanvas) gameCanvas.classList.add('hidden');

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x16241d);
        scene.fog = new THREE.FogExp2(0x16241d, 0.015);
        const skyDome = createSkyDomeMesh(88);
        scene.add(skyDome);
        this.skyDome = skyDome;

        const camera = new THREE.PerspectiveCamera(this.cameraPreset === 'fps' ? 72 : 44, 1, this.cameraPreset === 'fps' ? 0.05 : 0.3, 180);
        scene.add(camera);
        const fpsViewLight = new THREE.PointLight(0xeefce8, 0.9, 1.9, 1.2);
        fpsViewLight.position.set(0.05, 0.08, -0.1);
        if (typeof camera.add === 'function') camera.add(fpsViewLight);
        const fpsWeaponGroup = new THREE.Group();
        fpsWeaponGroup.position.set(0, -0.22, -0.38);
        fpsWeaponGroup.visible = this.cameraPreset === 'fps';
        if (typeof camera.add === 'function') camera.add(fpsWeaponGroup);
        const fpsLegsGroup = new THREE.Group();
        fpsLegsGroup.visible = this.cameraPreset === 'fps';
        scene.add(fpsLegsGroup);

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

        // Atmosphärische God-Ray-Lichtschächte (nur als Gruppen-Hook ohne störende wandernde Spieler-Kegel)
        const lightShaftGroup = new THREE.Group();
        const shaftMat = new THREE.MeshBasicMaterial({
            color: 0xfef08a,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
        });
        lightShaftGroup.userData.shaftMat = shaftMat;
        lightShaftGroup.visible = false;
        scene.add(lightShaftGroup);
        this.lightShaftGroup = lightShaftGroup;

        const campLight = new THREE.PointLight(0xfb923c, 0, 10, 1.5);
        scene.add(campLight);

        const staticGroup = new THREE.Group();
        const fogGroup = new THREE.Group();
        const neighborGroup = new THREE.Group();
        const dynamicGroup = new THREE.Group();
        const radCloudGroup = new THREE.Group();
        const fxGroup = new THREE.Group();
        scene.add(staticGroup);
        scene.add(fogGroup);
        scene.add(neighborGroup);
        scene.add(dynamicGroup);
        scene.add(radCloudGroup);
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

        // Biolumineszierende Glühwürmchen & Rad-Sporen-Schimmer (Nacht, Sumpf, Wald, Leuchtendes Meer)
        const ffCount = q.tier === 'low' ? 20 : 48;
        const ffPos = new Float32Array(ffCount * 3);
        for (let i = 0; i < ffCount; i++) {
            ffPos[i * 3] = (pseudoRand(i, 81) - 0.5) * 24;
            ffPos[i * 3 + 1] = 0.35 + pseudoRand(i, 83) * 1.65;
            ffPos[i * 3 + 2] = (pseudoRand(i, 89) - 0.5) * 24;
        }
        const ffGeo = new THREE.BufferGeometry();
        if (typeof ffGeo.setAttribute === 'function') {
            ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
        }
        const fireflyPts = new THREE.Points(ffGeo, new THREE.PointsMaterial({
            color: 0xd9f99d,
            size: 0.14,
            transparent: true,
            opacity: 0.72,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        }));
        fireflyPts.visible = false;
        scene.add(fireflyPts);

        // 3D-Vertibird-Himmelspatrouille (Überflug über die Oberwelt)
        let skyPatrolGroup = null;
        if (q.tier !== 'low') {
            skyPatrolGroup = new THREE.Group();
            const hullMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35, flatShading: true });
            const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65, roughness: 0.2 });
            const rotorMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.58 });
            const fuselage = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 1.35), hullMat);
            const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.42), glassMat);
            canopy.position.set(0, 0.08, -0.58);
            const wingBar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.08, 0.28), hullMat);
            wingBar.position.set(0, 0.10, -0.05);
            const tail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.36, 0.48), hullMat);
            tail.position.set(0, 0.16, 0.68);
            const rotorL = new THREE.Group();
            rotorL.position.set(-0.88, 0.20, -0.05);
            const bladeL1 = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.08), rotorMat);
            const bladeL2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.86), rotorMat);
            rotorL.add(bladeL1, bladeL2);
            const rotorR = rotorL.clone();
            rotorR.position.set(0.88, 0.20, -0.05);
            const strobeRed = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
            strobeRed.position.set(-0.92, 0.12, -0.05);
            const strobeGrn = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), new THREE.MeshBasicMaterial({ color: 0x39ff14 }));
            strobeGrn.position.set(0.92, 0.12, -0.05);
            const searchCone = new THREE.Mesh(
                new THREE.ConeGeometry(1.25, 6.5, 12, 1, true),
                new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
            );
            searchCone.position.set(0, -3.3, -0.45);
            searchCone.rotation.x = 0.18;
            skyPatrolGroup.add(fuselage, canopy, wingBar, tail, rotorL, rotorR, strobeRed, strobeGrn, searchCone);
            skyPatrolGroup.userData = { rotorL, rotorR, strobeRed, strobeGrn, searchCone };
            skyPatrolGroup.position.set(0, 11.6, -12);
            scene.add(skyPatrolGroup);
        }

        // Pool aus 3 dynamischen Punktlichtern für nahe Straßenlaternen, Fackeln & Lagerfeuer
        const localLightPool = [];
        for (let i = 0; i < 3; i++) {
            const pl = new THREE.PointLight(0xfbbf24, 0, 7.2, 1.8);
            scene.add(pl);
            localLightPool.push(pl);
        }

        const envTex = (q.tier !== 'low' && (!mobileSafari || q.tier === 'high'))
            ? getWastelandEnvMap(renderer, { isDungeon: false, darkness: 0, compactMoods: isSafariWebKit() || q.tier !== 'high' })
            : null;
        if (envTex && 'environment' in scene) {
            scene.environment = envTex;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.85;
        }
        const bloomEnabled = mobileSafari ? q.tier === 'high' : q.tier !== 'low';
        const bloomComposer = bloomEnabled
            ? createBloomComposer(renderer, scene, camera, {
                width: stage.clientWidth || 800,
                height: stage.clientHeight || 600,
                threshold: 0.76,
                strength: q.tier === 'high' ? 0.62 : 0.48,
                vignette: 0.22,
                vibrance: 0.20,
                blurPasses: q.bloomBlurPasses || 2,
                bloomScale: q.bloomScale || 0.82,
                enabled: true
            })
            : null;

        this.container = stage;
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.fpsViewLight = fpsViewLight;
        this.fpsWeaponGroup = fpsWeaponGroup;
        this.fpsLegsGroup = fpsLegsGroup;
        this._fpsWeaponSig = '';
        this._fpsLegsSig = '';
        this._fpsPitch = this._fpsPitch || 0;
        this._fpsRecoil = 0;
        this._fpsLastShotAt = 0;
        this._fpsHitmarkerUntil = 0;
        this._fpsMuzzleFlash = null;
        this.ambientLight = ambientLight;
        this.sunLight = sunLight;
        this.rimLight = rimLight;
        this.horizonGroup = null;
        this.cloudGroup = cloudGroup;
        this.playerFillLight = playerFillLight;
        this.mistPts = mistPts;
        this.fireflyPts = fireflyPts;
        this.skyPatrolGroup = skyPatrolGroup;
        this.sonarPulse = null;
        this.mistKind = '';
        this.localLightPool = localLightPool;
        this.bloomComposer = bloomComposer;
        this.flashlight = flashlight;
        this.flashTarget = flashTarget;
        this.campLight = campLight;
        this.staticGroup = staticGroup;
        this.fogGroup = fogGroup;
        this.neighborGroup = neighborGroup;
        this.dynamicGroup = dynamicGroup;
        this.radCloudGroup = radCloudGroup;
        this._lastRadCloudSig = '';
        this._atmosColors = {
            day: new THREE.Color(),
            night: new THREE.Color(),
            dusk: new THREE.Color(),
            sky: new THREE.Color(),
            tint: new THREE.Color()
        };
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
        this.lastNeighborSig = '';
        this._fogRevealState = null;
        this.lastDynamicSig = '';
        this.lastPlayerPos = { x: null, y: null };
        this._lastSectorCtx = null;
        this._lastNavYaw = null;
        this._snapCameraOnNextSync = true;
        this.mounted = true;

        this._bindCanvasInput(renderer.domElement);
        if (typeof UI !== 'undefined' && typeof UI.init3dTouchControls === 'function') {
            UI.init3dTouchControls(stage);
        }
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('resize', this._boundResize);
        }
        if (typeof ResizeObserver === 'function') {
            this._stageResizeObserver = new ResizeObserver(() => this.resize());
            this._stageResizeObserver.observe(stage);
        }
        this.resize();
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(() => { if (this.mounted) this.resize(); });
        }
        return true;
        } catch (mountErr) {
            this.mounted = false;
            this.renderer = null;
            if (typeof bloomComposer !== 'undefined' && bloomComposer) {
                try { bloomComposer.dispose(); } catch (_) {}
            }
            disposeRendererWithContextLoss(renderer);
            if (stage && stage.parentElement) {
                try { stage.parentElement.removeChild(stage); } catch (_) {}
            }
            if (gameCanvas) gameCanvas.classList.remove('hidden');
            throw mountErr;
        }
    }

    unmount(destroyAll = false) {
        if (this._stageResizeObserver) {
            try { this._stageResizeObserver.disconnect(); } catch (_) {}
            this._stageResizeObserver = null;
        }
        if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('resize', this._boundResize);
        }
        if (typeof document !== 'undefined' && this._fpsDocKeyHandler) {
            document.removeEventListener('keydown', this._fpsDocKeyHandler, false);
            this._fpsDocKeyHandler = null;
        }
        if (typeof document !== 'undefined' && this._fpsPointerMoveHandler) {
            document.removeEventListener('mousemove', this._fpsPointerMoveHandler, false);
            this._fpsPointerMoveHandler = null;
        }
        if (typeof document !== 'undefined' && document.pointerLockElement && typeof document.exitPointerLock === 'function') {
            try { document.exitPointerLock(); } catch (_) {}
        }
        this.mounted = false;
        if (typeof UI !== 'undefined' && typeof UI.stop3dTouchControls === 'function') {
            UI.stop3dTouchControls();
        }
        this.pointer.active.clear();
        this.pointer.down = false;
        this.pointer.dragging = false;
        if (this.bloomComposer) {
            try { this.bloomComposer.dispose(); } catch (_) {}
            this.bloomComposer = null;
        }
        if (this.fxPool) {
            this.fxPool.clear(true);
        }
        if (this.scene) {
            const disposed = disposeObjectTree(this.scene, this._getSharedAssetSet(), false);
            if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
        }
        if (this.renderer) {
            const r = this.renderer;
            this.renderer = null;
            disposeRendererWithContextLoss(r);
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
        this.fogGroup = null;
        this.neighborGroup = null;
        this.floorMesh = null;
        this.hillMesh = null;
        this.rockLowMesh = null;
        this.rockHighMesh = null;
        this.dynamicGroup = null;
        this.radCloudGroup = null;
        this._lastRadCloudSig = '';
        this._atmosColors = null;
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
        this._campDomeMesh = null;
        this._campDomeRing = null;
        this.rimLight = null;
        this.horizonGroup = null;
        this.cloudGroup = null;
        this.playerFillLight = null;
        this.mistPts = null;
        this.fireflyPts = null;
        this.skyPatrolGroup = null;
        this.sonarPulse = null;
        this.fpsViewLight = null;
        this.fpsWeaponGroup = null;
        this.fpsLegsGroup = null;
        this._fpsWeaponSig = '';
        this._fpsLegsSig = '';
        this._fpsMuzzleFlash = null;
        this.mistKind = '';
        this.skyDome = null;
        this.flashConeMesh = null;
        this.flashVolCone = null;
        this.lightShaftGroup = null;
        this.localLightPool = [];
        this.entityCache.waterGlints = null;
        this.entityCache.streetLamps = [];
        this.entityCache.streetLampCones = null;
        this.entityCache.weatherPts = null;
        this.entityCache.weatherKind = '';
        this.entityCache.ambientBugs = [];
        this.entityCache.stepDust = [];
        this.entityCache.ambientSparks = [];
        this.entityCache.rainSplashes = [];
        this.radarCanvas = null;
        this.radarCtx = null;
        this.lastStaticSig = '';
        this.lastNeighborSig = '';
        this._fogRevealState = null;
        this.lastDynamicSig = '';
        this._lastSectorCtx = null;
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
        this._syncFpsOrientationGate();
    }

    _isPortraitBlockedForFps() {
        if (this.cameraPreset !== 'fps') return false;
        if (typeof window === 'undefined') return false;
        const w = Number(window.innerWidth) || 0;
        const h = Number(window.innerHeight) || 0;
        return w > 0 && h > w;
    }

    _syncFpsOrientationGate() {
        if (typeof document === 'undefined') return;
        const gate = document.getElementById('world3d-fps-rotate-gate');
        const hud = document.getElementById('world3d-fps-hud');
        const blocked = this._isPortraitBlockedForFps();
        if (gate) gate.classList.toggle('hidden', !blocked);
        if (hud) hud.classList.toggle('hidden', this.cameraPreset !== 'fps' || blocked);
    }

    zoom(delta) {
        const next = Math.max(7.2, Math.min(34, this.orbit.distance - (Number(delta) || 0) * 14));
        this.orbit.distance = next;
        return next;
    }

    getCameraPreset() {
        return normalizeCameraPreset(this.cameraPreset);
    }

    setCameraPreset(preset, opts = {}) {
        const meta = getCameraPresetMeta(preset);
        this.cameraPreset = meta.id;
        if (!opts.keepOrbit) {
            this.orbit.pitch = meta.pitch;
            this.orbit.distance = meta.distance;
            if (meta.id === 'iso') this.orbit.yaw = 0.55;
            if (meta.id === 'fps') {
                this._fpsPitch = 0;
                const pRot = (typeof Game !== 'undefined' && Game.state?.player) ? (Game.state.player.rot || 0) : 0;
                this.orbit.yaw = -pRot;
            }
        }
        if (this.camera) {
            const wantFov = meta.id === 'fps' ? 72 : 44;
            const wantNear = meta.id === 'fps' ? 0.05 : 0.3;
            if (this.camera.fov !== wantFov || this.camera.near !== wantNear) {
                this.camera.fov = wantFov;
                this.camera.near = wantNear;
                if (typeof this.camera.updateProjectionMatrix === 'function') this.camera.updateProjectionMatrix();
            }
        }
        if (this.fpsWeaponGroup) {
            this.fpsWeaponGroup.visible = meta.id === 'fps';
        }
        if (this.fpsLegsGroup) {
            this.fpsLegsGroup.visible = meta.id === 'fps';
        }
        if (this.playerGroup) {
            this.playerGroup.visible = meta.id !== 'fps';
        }
        if (typeof document !== 'undefined') {
            const btn = document.getElementById('world3d-cam-btn');
            if (btn) {
                const labels = { iso: '🎥 ISO', chase: '🎥 FOLGE', top: '🛰️ TAKTIK', fps: '🎯 FPS' };
                btn.textContent = labels[meta.id] || '🎥 ISO';
                btn.dataset.cameraPreset = meta.id;
                btn.setAttribute('aria-label', `3D-Kameramodus wechseln (${meta.id}, Taste V)`);
            }
            const fpsBtn = document.getElementById('world3d-fps-btn');
            if (fpsBtn) {
                fpsBtn.setAttribute('aria-pressed', meta.id === 'fps' ? 'true' : 'false');
            }
            this._syncFpsOrientationGate();
            if (meta.id === 'fps' && typeof screen !== 'undefined' && screen.orientation && typeof screen.orientation.lock === 'function') {
                try { Promise.resolve(screen.orientation.lock('landscape')).catch(() => {}); } catch (_) {}
            } else if (meta.id !== 'fps' && typeof screen !== 'undefined' && screen.orientation && typeof screen.orientation.unlock === 'function') {
                try { screen.orientation.unlock(); } catch (_) {}
            }
            if (meta.id !== 'fps' && document.pointerLockElement && typeof document.exitPointerLock === 'function') {
                try { document.exitPointerLock(); } catch (_) {}
            }
        }
        return meta.id;
    }

    cycleCameraPreset() {
        return this.setCameraPreset(nextCameraPreset(this.cameraPreset));
    }

    resetSectorNorth() {
        this.orbit.yaw = 0;
        this._lastManualOrbitMs = (typeof Date !== 'undefined') ? Date.now() : 0;
        this._lastCompassKey = '';
        this._syncCompassHud(typeof Game !== 'undefined' ? Game : null);
        return 0;
    }

    _syncCompassHud(game) {
        if (typeof document === 'undefined') return;
        const needle = document.getElementById('world3d-compass-needle');
        if (!needle) return;
        const st = game && game.state;
        const nav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function')
            ? Navigation.stand()
            : null;
        const hud = computeCompassHudState({
            cameraYaw: this.orbit ? this.orbit.yaw : 0,
            sectorX: st && st.sector ? st.sector.x : 0,
            sectorY: st && st.sector ? st.sector.y : 0,
            navTargetX: nav ? nav.x : null,
            navTargetY: nav ? nav.y : null
        });
        const key = `${Math.round(hud.northDeg / 2)}|${(hud.hasNavTarget && nav) ? `${nav.x},${nav.y}:${Math.round(hud.navBearingDeg / 2)}` : 'none'}`;
        if (this._lastCompassKey === key) return;
        this._lastCompassKey = key;
        needle.style.transform = `rotate(${hud.northDeg}deg)`;
        const navWrap = document.getElementById('world3d-compass-nav');
        const navArrow = document.getElementById('world3d-compass-nav-arrow');
        const navLabel = document.getElementById('world3d-compass-nav-label');
        if (navWrap && navArrow && navLabel) {
            if (hud.hasNavTarget && nav) {
                navWrap.classList.remove('hidden');
                navWrap.classList.add('inline-flex');
                navArrow.style.transform = `rotate(${hud.navBearingDeg - 90}deg)`;
                navLabel.textContent = `[${nav.x},${nav.y}]`;
            } else {
                navWrap.classList.add('hidden');
                navWrap.classList.remove('inline-flex');
            }
        }
    }

    resetCamera() {
        const meta = getCameraPresetMeta(this.cameraPreset);
        this.orbit.distance = meta.distance;
        this.orbit.pitch = meta.pitch;
        this.orbit.yaw = 0.55;
        this._lastManualOrbitMs = 0;
        return meta.distance;
    }

    resetZoom() {
        return this.resetCamera();
    }

    getLightningState() {
        return { ...(this.lightningState || createLightningState()) };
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
        if (this.entityCache?.interactiveProps?.length && typeof this.raycaster.intersectObjects === 'function') {
            const propHits = this.raycaster.intersectObjects(this.entityCache.interactiveProps, true);
            if (propHits && propHits.length > 0) {
                let obj = propHits[0].object;
                while (obj) {
                    const meta = obj.userData?.terrainEvent || obj.userData?.dungeonMech;
                    if (meta && Number.isFinite(meta.x) && Number.isFinite(meta.y)) {
                        return { x: meta.x, y: meta.y, interactiveProp: meta };
                    }
                    obj = obj.parent;
                }
            }
        }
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
        this._lastHoverRaycastMs = 0;
        dom.addEventListener('wheel', (e) => {
            if (!this.isMounted()) return;
            e.preventDefault();
            this._lastInteractionMs = Date.now();
            const step = e.deltaY < 0 ? 0.14 : -0.14;
            this.zoom(step);
        }, { passive: false });

        dom.addEventListener('pointerdown', (e) => {
            if (!this.isMounted() || e.button === 2) return;
            if (typeof document !== 'undefined' && document.pointerLockElement === dom && this.cameraPreset === 'fps') {
                e.preventDefault();
                this.triggerFpsFire();
                return;
            }
            if (e.pointerType === 'touch' && typeof UI !== 'undefined') {
                UI._seenTouchInput = true;
                if (typeof UI.sync3dTouchControls === 'function') UI.sync3dTouchControls();
            }
            this._lastInteractionMs = Date.now();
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
                this._lastInteractionMs = Date.now();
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
                    const nowDrag = Date.now();
                    this._lastInteractionMs = nowDrag;
                    this._lastManualOrbitMs = nowDrag;
                    const sensRaw = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
                        ? Number(window.PipSettings.get('cameraSensitivity3d') || 1)
                        : 1;
                    const sens = (Number.isFinite(sensRaw) && sensRaw >= 0.5 && sensRaw <= 2.5) ? sensRaw : 1;
                    const invertY = Boolean(typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function' && window.PipSettings.get('invertCameraY3d'));
                    this.orbit.yaw -= dx * 0.008 * sens;
                    if (this.cameraPreset === 'fps') {
                        this._fpsPitch = Math.max(-1.32, Math.min(0.85, (this._fpsPitch || 0) - dy * 0.006 * sens * (invertY ? -1 : 1)));
                    } else {
                        this.orbit.pitch = Math.max(0.32, Math.min(1.28, this.orbit.pitch + dy * 0.006 * sens * (invertY ? -1 : 1)));
                    }
                }
                this.pointer.lastX = e.clientX;
                this.pointer.lastY = e.clientY;
                return;
            }
            const nowHover = Date.now();
            if (nowHover - this._lastHoverRaycastMs < 55) return;
            this._lastHoverRaycastMs = nowHover;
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
                        : (['C', 'N', 'W', 'U', 'V', 'O', 'R', 'T', 'B', 'K', 'A', 'L', 'I', 'J', 'Z', 'G', 'Q', 'H', 'X', '!', 'v', 'E'].includes(ch) ? 0xfacc15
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
            if (!wasDrag && e.type === 'pointerup') {
                if (this.cameraPreset === 'fps') {
                    this.triggerFpsFire();
                    return;
                }
                const tile = this._screenToMapTile(e.clientX, e.clientY);
                if (tile) {
                    const px = Number(Game.state?.player?.x);
                    const py = Number(Game.state?.player?.y);
                    const inDungeon = (Game.state?.dungeonLevel || 0) > 0;
                    if (!inDungeon && typeof window !== 'undefined' && window.TerrainSystem) {
                        const ev = window.TerrainSystem.getEventAt(Game.state, tile.x, tile.y);
                        if (ev && window.TerrainSystem.canRemoteInteract(ev, px, py, Game.state)) {
                            this.targetPulseState = { x: tile.x, y: tile.y, until: Date.now() + 1400 };
                            window.TerrainSystem.triggerEventAt(Game, tile.x, tile.y);
                            if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                            return;
                        }
                    }
                    if (inDungeon && typeof window !== 'undefined' && window.DungeonMechanisms) {
                        const sw = window.DungeonMechanisms.getSwitchAt(Game.state, tile.x, tile.y);
                        if (sw && !sw.activated && (Math.abs(sw.x - px) + Math.abs(sw.y - py) <= 1)) {
                            this.targetPulseState = { x: tile.x, y: tile.y, until: Date.now() + 1400 };
                            window.DungeonMechanisms.activateSwitch(Game, tile.x, tile.y);
                            if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                            return;
                        }
                    }
                    if (typeof UI !== 'undefined' && typeof UI._startSectorAutoWalk === 'function') {
                        this.targetPulseState = { x: tile.x, y: tile.y, until: Date.now() + 2000 };
                        const ctrlMode = typeof UI.get3dControlMode === 'function' ? UI.get3dControlMode() : 'stick_cam';
                        const walkOpts = tile.isBorderExit
                            ? { exitDx: tile.exitDx, exitDy: tile.exitDy, maxSteps: ctrlMode === 'tap_cam' ? 22 : 5 }
                            : (ctrlMode === 'tap_cam' ? { maxSteps: 22 } : undefined);
                        UI._startSectorAutoWalk(tile.x, tile.y, walkOpts);
                    }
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
        if (typeof document !== 'undefined') {
            this._fpsPointerMoveHandler = (e) => {
                if (!this.isMounted() || this.cameraPreset !== 'fps' || document.pointerLockElement !== dom) return;
                const sensRaw = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
                    ? Number(window.PipSettings.get('cameraSensitivity3d') || 1) : 1;
                const sens = (Number.isFinite(sensRaw) && sensRaw >= 0.5 && sensRaw <= 2.5) ? sensRaw : 1;
                const invertY = Boolean(typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function' && window.PipSettings.get('invertCameraY3d'));
                this.orbit.yaw -= (e.movementX || 0) * 0.0024 * sens;
                this._fpsPitch = Math.max(-1.32, Math.min(0.85, (this._fpsPitch || 0) - (e.movementY || 0) * 0.002 * sens * (invertY ? -1 : 1)));
            };
            document.addEventListener('mousemove', this._fpsPointerMoveHandler, false);

            this._fpsDocKeyHandler = (e) => {
                if (!this.isMounted() || this.cameraPreset !== 'fps') return;
                if (typeof Game === 'undefined' || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver) return;
                const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
                if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
                if (e.code === 'Space' || e.key === ' ') {
                    e.preventDefault();
                    this.triggerFpsFire();
                } else if (e.key === 'q' || e.key === 'Q') {
                    e.preventDefault();
                    this.triggerFpsVatsEngage();
                }
            };
            document.addEventListener('keydown', this._fpsDocKeyHandler, false);
        }
    }

    _clearGroup(group) {
        if (!group) return;
        const disposed = disposeObjectTree(group, this._getSharedAssetSet(), true);
        if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
    }

    // Bug-Fix 2: Echter Map-Hash in Signatur (Erkundungs-Nebel & Nachbarrand laufen getrennt ohne Rebuild)
    _computeStaticSignature(game) {
        const st = game.state;
        const sec = st.sector ? `${st.sector.x},${st.sector.y}` : '0,0';
        const inCityHub = st.inCityHub ? String(st.inCityHub) : '';
        const evs = (!inCityHub && typeof window !== 'undefined' && window.TerrainSystem && !(st.dungeonLevel > 0))
            ? window.TerrainSystem.getSectorEvents(st).map(e => `${e.type}:${e.x},${e.y}:${e.triggered ? 1 : 0}`).join('|')
            : '';
        const doorSig = (!inCityHub && !(st.dungeonLevel > 0) && st.unlockedDoors)
            ? ['market', 'military', 'tower', 'raider'].map(dt => st.unlockedDoors[`${sec}_${dt}`] ? '1' : '0').join('')
            : '';
        const mechData = (st.dungeonLevel > 0 && typeof window !== 'undefined' && window.DungeonMechanisms)
            ? window.DungeonMechanisms.getLevelData(st)
            : null;
        const mechSig = mechData
            ? `${(mechData.switches || []).map(s => s.activated ? '1' : '0').join('')}:${(mechData.gates || []).map(g => g.opened ? '1' : '0').join('')}:${mechData.anomaly ? `${mechData.anomaly.id}:${mechData.anomaly.stabilized ? '1' : '0'}` : ''}`
            : '';
        const worldEvSig = (!inCityHub && !(st.dungeonLevel > 0) && typeof window !== 'undefined' && window.SectorEvents && typeof window.SectorEvents.getActive === 'function' && st.sector)
            ? window.SectorEvents.getActive(st)
                .filter(ev => ev && !ev.resolved && Number(ev.x) === Number(st.sector.x) && Number(ev.y) === Number(st.sector.y))
                .map(ev => `${ev.type || ev.id}:${ev.resolved ? 1 : 0}`)
                .join('|')
            : '';
        const cityUpgSig = inCityHub && typeof window !== 'undefined' && window.CityReputation
            ? `|cupg:${window.CityReputation.getUpgradeLevel(st, inCityHub)}`
            : '';
        const mapHash = hashMapStrings(st.currentMap);
        return `${inCityHub}${cityUpgSig}|${sec}|${st.dungeonLevel || 0}|${st.dungeonType || ''}|${st.currentBiome || ''}|${mapHash}|${evs}|${doorSig}|${mechSig}|${worldEvSig}`;
    }

    _computeNeighborSignature(game) {
        const st = game && game.state;
        if (!st || !st.sector || st.inCityHub || (st.dungeonLevel || 0) > 0) return '';
        const sec = `${st.sector.x},${st.sector.y}`;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const nearEdgeSig = st.player
            ? `${st.player.x <= 6 ? 'W' : ''}${st.player.x >= mw - 7 ? 'E' : ''}${st.player.y <= 6 ? 'N' : ''}${st.player.y >= mh - 7 ? 'S' : ''}`
            : '';
        const mapHash = hashMapStrings(st.currentMap);
        return `${sec}|${nearEdgeSig}|${st.currentBiome || ''}|${mapHash}`;
    }

    _buildStaticTerrain(game) {
        this._clearGroup(this.staticGroup);
        if (this.fogGroup) this._clearGroup(this.fogGroup);
        this.entityCache.towerLights = [];
        this.entityCache.animatedWaterBase = [];
        this.entityCache.waterGlints = null;
        this.entityCache.streetLamps = [];
        this.entityCache.streetLampCones = null;
        this.entityCache.ambientBugs = [];
        this.entityCache.cityRings = [];
        this.entityCache.cityRadars = [];
        this.entityCache.dungeonPulses = [];
        this.entityCache.dungeonFlames = [];
        this.entityCache.sectorEventAnims = [];
        this.entityCache.interactiveProps = [];
        this.floorMesh = null;
        this.hillMesh = null;
        this.rockLowMesh = null;
        this.rockHighMesh = null;
        this.waterMesh = null;
        this._fogRevealState = null;

        const st = game.state;
        const map = st.currentMap;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const biome = st.currentBiome || 'wasteland';
        const pal = getBiomePalette(biome);
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const dungeonTheme = isDungeon ? getDungeonTheme(st.dungeonType, st.dungeonLevel) : null;
        const inCityHub = Boolean(st.inCityHub);

        const isOverworldSeamless = !isDungeon && !inCityHub && Boolean(st.sector);
        // Schwebender Diorama-Sockel (in der Oberwelt dauerhaft breit für nahtlose Nachbarränder ohne Edge-Rebuild)
        const plinthTop = new THREE.Mesh(
            new THREE.BoxGeometry(isOverworldSeamless ? (mw + 29.2) : (mw + 1.2), 0.9, isOverworldSeamless ? (mh + 29.2) : (mh + 1.2)),
            new THREE.MeshStandardMaterial({ color: dungeonTheme ? dungeonTheme.plinthTop : pal.plinth, roughness: 0.92, flatShading: true })
        );
        plinthTop.position.set(0, isOverworldSeamless ? -1.55 : -0.95, 0);
        plinthTop.receiveShadow = true;
        this.staticGroup.add(plinthTop);

        const plinthCore = new THREE.Mesh(
            new THREE.CylinderGeometry(mw * 0.62, mw * 0.34, 4.2, 8),
            new THREE.MeshStandardMaterial({ color: dungeonTheme ? dungeonTheme.plinthCore : 0x241d17, roughness: 0.98, flatShading: true })
        );
        plinthCore.rotation.y = Math.PI / 8;
        plinthCore.position.set(0, isOverworldSeamless ? -3.95 : -3.5, 0);
        this.staticGroup.add(plinthCore);

        // Nur im Stadthub dezente Ecksäulen; in der nahtlosen Oberwelt fließen die Sektorränder frei ineinander
        if (!isDungeon && inCityHub) {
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

        const hasRoadNeighbor = (tx, ty) => {
            for (let dy = -1; dy <= 1; dy++) {
                const nr = map[ty + dy];
                if (!nr) continue;
                for (let dx = -1; dx <= 1; dx++) {
                    if (dx === 0 && dy === 0) continue;
                    if (nr[tx + dx] === '=') return true;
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
        const grassTuftPos = [];
        const floraAccentPos = [];
        const boulderPos = [];
        const roadPostPos = [];
        const groundSlabPos = [];
        const fallenLogPos = [];
        const poiList = [];
        const bugSpots = [];

        const isDryWasteland = !isDungeon && !inCityHub && (biome === 'wasteland' || biome === 'city' || biome === 'mountain' || biome === 'desert');
        const tsRef = (!isDungeon && !inCityHub && typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getTileHeightSummary === 'function')
            ? window.TerrainSystem
            : null;
        if (tsRef && typeof tsRef.buildHeightGrid === 'function') tsRef.buildHeightGrid(st);

        const knownMask = new Uint8Array(mw * mh);
        const edgeMask = new Uint8Array(mw * mh);
        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                if (isTileKnown(st, x, y, mw, mh, expGrid)) knownMask[y * mw + x] = 1;
            }
        }
        for (let y = 0; y < mh; y++) {
            for (let x = 0; x < mw; x++) {
                const idx = y * mw + x;
                if (!knownMask[idx]) {
                    const edge = (x > 0 && knownMask[idx - 1])
                        || (x + 1 < mw && knownMask[idx + 1])
                        || (y > 0 && knownMask[idx - mw])
                        || (y + 1 < mh && knownMask[idx + mw]);
                    if (edge) edgeMask[idx] = 1;
                }
            }
        }

        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                const wx = x - mw / 2 + 0.5;
                const wz = y - mh / 2 + 0.5;
                const ch = row[x];
                const hInfo = tsRef
                    ? tsRef.getTileHeightSummary(st, x, y)
                    : { h00: 0, h10: 0, h01: 0, h11: 0, center: 0, min: 0, max: 0, slope: 0 };
                const tileY = hInfo.center;
                const nearWater = !isDungeon && hasWaterNeighbor(x, y);
                const nearRoad = !isDungeon && hasRoadNeighbor(x, y);
                terrainCells.push({ x, y, wx, wz, ch, hInfo, nearWater, nearRoad });

                if (ch === '~' || ch === 'b' || ch === 'p') {
                    waterPos.push({ x: wx, z: wz, tx: x, ty: y, isDeep: ch === '~', y: Math.max(-0.08, tileY + 0.16) });
                    if (ch === 'b') {
                        poiList.push({ ch: 'b', x: wx, z: wz, y: Math.max(0, tileY + 0.08), tx: x, ty: y });
                    }
                    if (pseudoRand(x * 11, y * 13) > 0.90 && bugSpots.length < 22) {
                        bugSpots.push({ x: wx, y: 0.25, z: wz, tx: x, ty: y, flyer: true });
                    }
                    continue;
                }
                if (ch === '+') {
                    waterPos.push({ x: wx, z: wz, tx: x, ty: y, isDeep: true, y: Math.max(-0.10, tileY - 0.08) });
                    const ewBridge = (map[y]?.[x - 1] === '+' || map[y]?.[x + 1] === '+' || map[y]?.[x - 1] === '=' || map[y]?.[x + 1] === '=');
                    bridgePos.push({ x: wx, z: wz, y: Math.max(0.02, tileY + 0.04), tx: x, ty: y, ew: ewBridge });
                    continue;
                }
                if (ch === 'h' && !isDungeon) {
                    const rH = pseudoRand(x + 3, y + 7);
                    if (rH > 0.62) {
                        pebblePos.push({
                            x: wx + (rH - 0.80) * 1.9,
                            z: wz + (pseudoRand(y, x) - 0.5) * 0.48,
                            y: tileY + 0.05,
                            tx: x,
                            ty: y
                        });
                    }
                    if (rH < 0.24) {
                        grassTuftPos.push({
                            x: wx + (pseudoRand(x * 7, y * 3) - 0.5) * 0.52,
                            z: wz + (pseudoRand(y * 5, x * 2) - 0.5) * 0.52,
                            y: tileY,
                            tx: x,
                            ty: y,
                            alt: rH < 0.12
                        });
                    }
                    if (rH > 0.86) {
                        boulderPos.push({ x: wx + 0.24, z: wz - 0.22, y: tileY, tx: x, ty: y });
                    }
                    continue;
                }
                if (ch === '.' || ch === '"' || ch === '_' || ch === ',' || ch === ';') {
                    const rD = pseudoRand(x * 3 + 1, y * 5 + 2);
                    const r2 = pseudoRand(x * 13 + 7, y * 17 + 11);
                    if (nearWater && rD > 0.44 && rD < 0.74) {
                        reedPos.push({ x: wx + (rD - 0.6) * 1.4, z: wz + (pseudoRand(y, x) - 0.5) * 0.55, y: tileY, tx: x, ty: y });
                    }
                    if (rD > 0.84) {
                        pebblePos.push({ x: wx + (rD - 0.90) * 3.1, z: wz + (pseudoRand(y, x) - 0.5) * 0.5, y: tileY + 0.04, tx: x, ty: y });
                    } else if (rD < 0.12 && biome !== 'city' && !isDungeon) {
                        bushPos.push({ x: wx + (pseudoRand(x, y) - 0.5) * 0.48, z: wz + (rD - 0.05) * 4, y: tileY + 0.11, tx: x, ty: y });
                    } else if (((nearWater && rD > 0.74 && rD < 0.80) || (rD > 0.48 && rD < 0.505)) && bugSpots.length < 22) {
                        bugSpots.push({ x: wx, y: tileY + 0.10, z: wz, tx: x, ty: y, flyer: nearWater || biome === 'swamp' || biome === 'jungle' });
                    }

                    if (!isDungeon && !inCityHub) {
                        // Organische Gras-/Gestrüpp-Büschel, Wildblumen & Bodenplatten gegen leere Einheitsflächen
                        const tuftCluster = Math.sin(x * 0.31 + y * 0.23) * Math.cos(x * 0.17 - y * 0.29);
                        const grassThreshold = ch === '"' ? 0.56 : (ch === ';' ? 0.48 : (ch === '_' ? 0.20 : (ch === ',' ? 0.26 : 0.36)));
                        if (r2 < grassThreshold + tuftCluster * 0.14) {
                            grassTuftPos.push({
                                x: wx + (pseudoRand(x * 5, y * 9) - 0.5) * 0.55,
                                z: wz + (pseudoRand(y * 7, x * 3) - 0.5) * 0.55,
                                y: tileY,
                                tx: x,
                                ty: y,
                                alt: rD > 0.52
                            });
                        }
                        if (r2 > 0.86 && ch !== ',' && biome !== 'city') {
                            floraAccentPos.push({
                                x: wx + (pseudoRand(y * 11, x * 5) - 0.5) * 0.48,
                                z: wz + (pseudoRand(x * 3, y * 13) - 0.5) * 0.48,
                                y: tileY,
                                tx: x,
                                ty: y
                            });
                        }
                        if ((ch === ',' && rD > 0.68 && rD < 0.84) || (nearRoad && r2 > 0.78 && r2 < 0.86)) {
                            groundSlabPos.push({
                                x: wx + (pseudoRand(x + 9, y + 3) - 0.5) * 0.35,
                                z: wz + (pseudoRand(y + 5, x + 1) - 0.5) * 0.35,
                                y: tileY + 0.015,
                                tx: x,
                                ty: y
                            });
                        }
                        if ((ch === ',' && r2 > 0.88) || (ch === '.' && rD > 0.935)) {
                            boulderPos.push({
                                x: wx + (pseudoRand(x * 2, y * 7) - 0.5) * 0.42,
                                z: wz + (pseudoRand(y * 3, x * 5) - 0.5) * 0.42,
                                y: tileY,
                                tx: x,
                                ty: y
                            });
                        } else if ((biome === 'forest' || biome === 'wasteland' || biome === 'swamp') && ch === '.' && rD > 0.43 && rD < 0.46) {
                            fallenLogPos.push({
                                x: wx + (pseudoRand(x, y * 2) - 0.5) * 0.3,
                                z: wz + (pseudoRand(y, x * 2) - 0.5) * 0.3,
                                y: tileY + 0.06,
                                tx: x,
                                ty: y
                            });
                        }
                    }
                }
                if (ch === '=') {
                    roadPos.push({ x: wx, z: wz, tx: x, ty: y, hInfo });
                    if (!isDungeon && !inCityHub && ((x * 17 + y * 29) & 63) === 7) {
                        wreckPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
                    }
                    if (!isDungeon && !inCityHub && ((x * 11 + y * 23) & 15) === 4) {
                        roadPostPos.push({ x: wx, z: wz, y: tileY, tx: x, ty: y });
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
                } else if (['V', 'C', 'O', 'Z', 'G', 'Q', 'S', 'H', 'A', 'R', 'K', 'N', 'X', 'B', '!', 'P', 'v', 'E'].includes(ch)) {
                    poiList.push({ ch, x: wx, z: wz, y: tileY, tx: x, ty: y });
                }
            }
        }

        const dummy = new THREE.Object3D();
        const colorHelper = new THREE.Color();
        const zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
        const fogInstancedMeshes = [];

        const buildInstances = (items, geo, mat, setupFn, castShadow = false, receiveShadow = true) => {
            if (!items.length) return null;
            const mesh = new THREE.InstancedMesh(geo, mat, items.length);
            mesh.castShadow = castShadow;
            mesh.receiveShadow = receiveShadow;
            const matrices = new Float32Array(items.length * 16);
            const tileBuckets = new Map();
            for (let i = 0; i < items.length; i++) {
                const it = items[i];
                setupFn(it, dummy, colorHelper, i);
                dummy.updateMatrix();
                const el = dummy.matrix.elements;
                if (el) matrices.set(el, i * 16);
                const tx = Number.isFinite(it.tx) ? it.tx : Math.max(0, Math.min(mw - 1, Math.round(it.x + mw / 2 - 0.5)));
                const ty = Number.isFinite(it.ty) ? it.ty : Math.max(0, Math.min(mh - 1, Math.round(it.z + mh / 2 - 0.5)));
                const tIdx = ty * mw + tx;
                let bucket = tileBuckets.get(tIdx);
                if (!bucket) {
                    bucket = [];
                    tileBuckets.set(tIdx, bucket);
                }
                bucket.push(i);
                mesh.setMatrixAt(i, knownMask[tIdx] ? dummy.matrix : zeroMat);
            }
            mesh.userData.fogMatrices = matrices;
            mesh.userData.fogTileBuckets = tileBuckets;
            mesh.instanceMatrix.needsUpdate = true;
            fogInstancedMeshes.push(mesh);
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
                const { ch, hInfo, nearWater, nearRoad, x, y } = c;
                const r = pseudoRand(x, y);
                const patchWave = Math.sin(x * 0.24 + y * 0.19) * Math.cos(x * 0.13 - y * 0.27);
                const patchMix = Math.max(0, Math.min(1, patchWave * 0.5 + 0.5));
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
                    hex = blendHexColors(pal.hill, r > 0.5 ? (pal.patchLight || pal.floorAlt) : pal.hill, 0.34);
                } else if (nearWater) {
                    // Lebendiges Moosufer entlang von Flüssen/Seen
                    hex = blendHexColors(r > 0.5 ? pal.floor : pal.floorAlt, mossTint, 0.52);
                } else if (hInfo.center < -0.05) {
                    hex = valleyTint;
                } else {
                    const basePatch = blendHexColors(pal.patchDark || pal.floor, pal.patchLight || pal.floorAlt, patchMix);
                    hex = blendHexColors(r > 0.5 ? pal.floor : pal.floorAlt, basePatch, 0.45);
                    if (ch === ',') hex = blendHexColors(hex, pal.rock, 0.32);
                    else if (ch === '_') hex = blendHexColors(hex, pal.patchLight || pal.hill, 0.38);
                    else if (ch === '"') hex = blendHexColors(hex, pal.floraA || pal.tree, 0.30);
                    else if (ch === ';') hex = blendHexColors(hex, mossTint, 0.34);
                    if (nearRoad) hex = blendHexColors(hex, 0x6b5c49, 0.28);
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

            const tileFloorSlots = new Map();
            for (const c of terrainCells) {
                const { wx, wz, hInfo, x, y, hex } = c;
                const cellPtr = ptr;
                tileFloorSlots.set(y * mw + x, {
                    ptr: cellPtr,
                    h00: hInfo.h00,
                    h01: hInfo.h01,
                    h11: hInfo.h11,
                    h10: hInfo.h10
                });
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
            for (const [tIdx, slot] of tileFloorSlots) {
                if (!knownMask[tIdx]) {
                    const p = slot.ptr;
                    posArr[p + 1] = -0.55;
                    posArr[p + 4] = -0.55;
                    posArr[p + 7] = -0.55;
                    posArr[p + 10] = -0.55;
                    posArr[p + 13] = -0.55;
                    posArr[p + 16] = -0.55;
                }
            }
            const floorMatKey = isDungeon ? 'floorMatDungeon' : 'floorMatOverworld';
            let floorMat = this._sharedMat ? this._sharedMat[floorMatKey] : null;
            if (!floorMat) {
                const pbrMaps = getPbrSurfaceMaps();
                floorMat = new THREE.MeshStandardMaterial({
                    color: 0xffffff,
                    vertexColors: true,
                    bumpMap: isDungeon ? pbrMaps.masonryBump : pbrMaps.soilBump,
                    bumpScale: isDungeon ? 0.035 : 0.045,
                    roughness: isDungeon ? 0.84 : 0.94,
                    flatShading: true
                });
                applyTerrainDetailShader(floorMat);
                if (this._sharedMat) this._sharedMat[floorMatKey] = floorMat;
            }
            if (this._sharedMat?.road) applyTerrainDetailShader(this._sharedMat.road);
            const floorMesh = new THREE.Mesh(terrainGeo, floorMat);
            floorMesh.receiveShadow = true;
            floorMesh.castShadow = false;
            floorMesh.userData.tileFloorSlots = tileFloorSlots;
            this.floorMesh = floorMesh;
            this.hillMesh = floorMesh;
            this.staticGroup.add(floorMesh);
        }

        // 3. Abgestufter Erkundungs-Nebel (separates InstancedMesh mit Inkrementell-Update ohne Terrain-Rebuild)
        const fogTotal = mw * mh;
        const fogMesh = new THREE.InstancedMesh(this._sharedGeo.box1, this._sharedMat.fogTile, fogTotal);
        fogMesh.castShadow = false;
        fogMesh.receiveShadow = false;
        const fogArr = fogMesh.instanceMatrix && fogMesh.instanceMatrix.array;
        if (fogArr && fogArr.length >= fogTotal * 16) {
            for (let y = 0; y < mh; y++) {
                const wz = y - mh / 2 + 0.5;
                for (let x = 0; x < mw; x++) {
                    const idx = y * mw + x;
                    const off = idx * 16;
                    if (knownMask[idx]) {
                        fogArr[off] = 0; fogArr[off + 5] = 0; fogArr[off + 10] = 0; fogArr[off + 15] = 1;
                    } else {
                        const isEdge = edgeMask[idx] === 1;
                        fogArr[off] = 1;
                        fogArr[off + 5] = isEdge ? 0.16 : 0.36;
                        fogArr[off + 10] = 1;
                        fogArr[off + 12] = x - mw / 2 + 0.5;
                        fogArr[off + 13] = isEdge ? -0.39 : -0.32;
                        fogArr[off + 14] = wz;
                        fogArr[off + 15] = 1;
                    }
                }
            }
        } else {
            for (let y = 0; y < mh; y++) {
                for (let x = 0; x < mw; x++) {
                    const idx = y * mw + x;
                    if (knownMask[idx]) {
                        fogMesh.setMatrixAt(idx, zeroMat);
                    } else {
                        const isEdge = edgeMask[idx] === 1;
                        dummy.position.set(x - mw / 2 + 0.5, isEdge ? -0.39 : -0.32, y - mh / 2 + 0.5);
                        dummy.scale.set(1, isEdge ? 0.16 : 0.36, 1);
                        dummy.rotation.set(0, 0, 0);
                        dummy.updateMatrix();
                        fogMesh.setMatrixAt(idx, dummy.matrix);
                    }
                }
            }
        }
        fogMesh.instanceMatrix.needsUpdate = true;
        (this.fogGroup || this.staticGroup).add(fogMesh);

        // 4. Höhenfolgende Straßen, Straßenlaternen, Ödland-Schrott, Brücken, Deko-Steine & Büsche
        let roadMeshRef = null;
        if (roadPos.length) {
            const roadPosArr = new Float32Array(roadPos.length * 18);
            const roadUvArr = new Float32Array(roadPos.length * 12);
            const tileRoadSlots = new Map();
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
                const cellPtr = rPtr;
                tileRoadSlots.set(rp.ty * mw + rp.tx, {
                    ptr: cellPtr,
                    h00: h.h00 + rLift,
                    h01: h.h01 + rLift,
                    h11: h.h11 + rLift,
                    h10: h.h10 + rLift
                });
                const xL = rp.x - 0.45, xR = rp.x + 0.45;
                const zT = rp.z - 0.45, zB = rp.z + 0.45;
                pushRoadTri(xL, h.h00 + rLift, zT, xL, h.h01 + rLift, zB, xR, h.h11 + rLift, zB);
                pushRoadTri(xL, h.h00 + rLift, zT, xR, h.h11 + rLift, zB, xR, h.h10 + rLift, zT);
            }
            const roadGeo = new THREE.BufferGeometry();
            roadGeo.setAttribute('position', new THREE.BufferAttribute(roadPosArr, 3));
            roadGeo.setAttribute('uv', new THREE.BufferAttribute(roadUvArr, 2));
            if (typeof roadGeo.computeVertexNormals === 'function') roadGeo.computeVertexNormals();
            for (const [tIdx, slot] of tileRoadSlots) {
                if (!knownMask[tIdx]) {
                    const p = slot.ptr;
                    roadPosArr[p + 1] = -0.55;
                    roadPosArr[p + 4] = -0.55;
                    roadPosArr[p + 7] = -0.55;
                    roadPosArr[p + 10] = -0.55;
                    roadPosArr[p + 13] = -0.55;
                    roadPosArr[p + 16] = -0.55;
                }
            }
            const roadMesh = new THREE.Mesh(roadGeo, this._sharedMat.road);
            roadMesh.receiveShadow = true;
            roadMesh.userData.tileRoadSlots = tileRoadSlots;
            roadMeshRef = roadMesh;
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
                const coneGeo = new THREE.ConeGeometry(0.68, 1.15, 14, 1, true);
                const coneMat = new THREE.MeshBasicMaterial({
                    color: 0xfef08a,
                    transparent: true,
                    opacity: 0,
                    blending: THREE.AdditiveBlending,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                const coneMesh = buildInstances(roadLampItems, coneGeo, coneMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.14, rpY + 0.50, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, false, false);
                if (coneMesh) coneMesh.visible = false;
                const poolGeo = new THREE.CircleGeometry(1.05, 16);
                poolGeo.rotateX(-Math.PI / 2);
                const poolMat = new THREE.MeshBasicMaterial({
                    color: 0xfde047,
                    transparent: true,
                    opacity: 0,
                    blending: THREE.AdditiveBlending,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                const poolMesh = buildInstances(roadLampItems, poolGeo, poolMat, (rp, d) => {
                    const rpY = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.14, rpY + 0.08, rp.z + 0.36);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, false, false);
                if (poolMesh) poolMesh.visible = false;
                this.entityCache.streetLampCones = { coneMesh, coneMat, poolMesh, poolMat, lampMat };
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
            // Altreifen, Ölfass & rostige Beutekiste am Wrack
            buildInstances(wreckPos, this._sharedGeo.tireScrap, this._sharedMat.tireMat, (it, d) => {
                d.position.set(it.x + 0.14, it.y + 0.06, it.z - 0.12);
                d.scale.set(1, 1, 1);
                d.rotation.set(Math.PI / 2 - 0.18, pseudoRand(it.tx, 17) * Math.PI, 0.15);
            }, true, true);
            buildInstances(wreckPos, this._sharedGeo.hazardBarrel, this._sharedMat.hazardMat, (it, d) => {
                d.position.set(it.x + 0.45, it.y + 0.18, it.z - 0.06);
                d.scale.set(0.85, 0.85, 0.85);
                d.rotation.set(0.08, 0, -0.12);
            }, true, true);
        }

        if (!isDungeon && !inCityHub && roadPos.length) {
            const signItems = roadPos.filter((rp) => ((rp.tx * 23 + rp.ty * 31) & 63) === 9);
            if (signItems.length) {
                buildInstances(signItems, this._sharedGeo.signPost, this._sharedMat.rust, (rp, d) => {
                    const hC = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.44, hC + 0.30, rp.z - 0.42);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0.05, 0, -0.12);
                }, true, true);
                buildInstances(signItems, this._sharedGeo.signPlate, this._sharedMat.signMat, (rp, d) => {
                    const hC = rp.hInfo ? rp.hInfo.center : 0;
                    d.position.set(rp.x + 0.47, hC + 0.56, rp.z - 0.41);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0.06, ((rp.tx + rp.ty) & 1) ? 0.35 : -0.35, -0.22);
                }, true, true);
            }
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
        if (grassTuftPos.length) {
            const grassA = new THREE.MeshStandardMaterial({ color: pal.floraA || pal.tree, roughness: 0.88, flatShading: true });
            const grassB = new THREE.MeshStandardMaterial({ color: pal.floraB || pal.hill, roughness: 0.9, flatShading: true });
            applyFoliageWindShader(grassA);
            applyFoliageWindShader(grassB);
            const tuftsA = grassTuftPos.filter(g => !g.alt);
            const tuftsB = grassTuftPos.filter(g => g.alt);
            for (const [list, mat] of [[tuftsA, grassA], [tuftsB, grassB]]) {
                if (!list.length) continue;
                for (let b = 0; b < 2; b++) {
                    buildInstances(list, this._sharedGeo.grassBlade, mat, (it, d) => {
                        const s = 0.72 + pseudoRand(it.tx + b * 3, it.ty + b * 5) * 0.55;
                        const ang = pseudoRand(it.tx, it.ty) * Math.PI + b * 1.15;
                        d.position.set(it.x + Math.cos(ang) * 0.05, it.y + 0.11 * s, it.z + Math.sin(ang) * 0.05);
                        d.scale.set(s, s, s);
                        d.rotation.set(0.18 * (b === 0 ? 1 : -1), ang, 0.14);
                    }, false, true);
                }
            }
        }
        if (floraAccentPos.length) {
            const accentMat = new THREE.MeshStandardMaterial({
                color: pal.accent || pal.floraB || 0xeab308,
                roughness: 0.75,
                flatShading: true
            });
            buildInstances(floraAccentPos, this._sharedGeo.floraBud, accentMat, (it, d) => {
                const s = 0.65 + pseudoRand(it.tx * 7, it.ty * 3) * 0.6;
                d.position.set(it.x, it.y + 0.12 * s, it.z);
                d.scale.set(s, s * 1.15, s);
                d.rotation.set(0.1, pseudoRand(it.tx, it.ty) * Math.PI, 0.1);
            }, false, true);
        }
        if (boulderPos.length) {
            const boulderMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.92, flatShading: true });
            buildInstances(boulderPos, this._sharedGeo.rockSpur, boulderMat, (it, d) => {
                const s = 0.34 + pseudoRand(it.tx * 3, it.ty * 5) * 0.28;
                d.position.set(it.x, it.y + 0.09 * s, it.z);
                d.scale.set(s * 1.2, s * 0.78, s);
                d.rotation.set(0.12, pseudoRand(it.ty, it.tx) * Math.PI * 2, -0.08);
            }, true, true);
        }
        if (groundSlabPos.length) {
            const slabMat = new THREE.MeshStandardMaterial({ color: blendHexColors(pal.rock, 0x52525b, 0.45), roughness: 0.94, flatShading: true });
            buildInstances(groundSlabPos, this._sharedGeo.groundSlab, slabMat, (it, d) => {
                const s = 0.72 + pseudoRand(it.tx, it.ty) * 0.52;
                d.position.set(it.x, it.y, it.z);
                d.scale.set(s, 1, s * 0.88);
                d.rotation.set(0.03, pseudoRand(it.tx * 5, it.ty) * Math.PI, -0.02);
            }, false, true);
        }
        if (roadPostPos.length) {
            buildInstances(roadPostPos, this._sharedGeo.fencePost, this._sharedMat.deadWood, (it, d) => {
                const side = ((it.tx + it.ty) & 1) ? 0.44 : -0.44;
                d.position.set(it.x + side, it.y + 0.18, it.z + 0.36);
                d.scale.set(1, 0.85 + pseudoRand(it.tx, it.ty) * 0.35, 1);
                d.rotation.set(0.08, pseudoRand(it.tx, 7) * 0.4, (pseudoRand(7, it.ty) - 0.5) * 0.22);
            }, true, true);
        }
        if (fallenLogPos.length) {
            buildInstances(fallenLogPos, this._sharedGeo.deadTrunk, this._sharedMat.deadWood, (it, d) => {
                d.position.set(it.x, it.y, it.z);
                d.scale.set(0.62, 0.72, 0.62);
                d.rotation.set(Math.PI / 2 - 0.05, pseudoRand(it.tx, it.ty) * Math.PI, 0.15);
            }, true, true);
        }

        // 5. Wasser (flachere Platte auf tieferem Flussbett für erkennbare Uferkante)
        let glintMetaRef = null;
        if (waterPos.length) {
            const wm = new THREE.InstancedMesh(this._sharedGeo.waterTile, this._sharedMat.water, waterPos.length);
            wm.receiveShadow = true;
            for (let i = 0; i < waterPos.length; i++) {
                const it = waterPos[i];
                const wy = Number.isFinite(it.y) ? it.y : (it.isDeep ? -0.10 : -0.08);
                const tIdx = it.ty * mw + it.tx;
                const isKnownTile = Boolean(knownMask[tIdx]);
                if (isKnownTile) {
                    dummy.position.set(it.x, wy, it.z);
                    dummy.scale.set(1, 0.45, 1);
                    dummy.rotation.set(0, 0, 0);
                    dummy.updateMatrix();
                    wm.setMatrixAt(i, dummy.matrix);
                } else {
                    wm.setMatrixAt(i, zeroMat);
                }
                this.entityCache.animatedWaterBase.push({ i, x: it.x, z: it.z, baseY: wy, tileIdx: tIdx, hidden: !isKnownTile });
            }
            wm.instanceMatrix.needsUpdate = true;
            this.waterMesh = wm;
            this.staticGroup.add(wm);

            // Glitzernde Wasser-Spitzlichter über den Wellen
            const glintCount = Math.min(160, waterPos.length);
            if (glintCount > 0 && typeof THREE.Points === 'function') {
                const glintPos = new Float32Array(glintCount * 3);
                const glintMeta = [];
                const step = Math.max(1, Math.floor(waterPos.length / glintCount));
                let gi = 0;
                for (let idx = 0; idx < waterPos.length && gi < glintCount; idx += step) {
                    const it = waterPos[idx];
                    const wy = Number.isFinite(it.y) ? it.y : (it.isDeep ? -0.10 : -0.08);
                    const tIdx = it.ty * mw + it.tx;
                    const baseGy = wy + 0.14;
                    glintPos[gi * 3] = it.x + (pseudoRand(idx, 41) - 0.5) * 0.55;
                    glintPos[gi * 3 + 1] = knownMask[tIdx] ? baseGy : -50;
                    glintPos[gi * 3 + 2] = it.z + (pseudoRand(idx, 43) - 0.5) * 0.55;
                    glintMeta.push({ gi, tileIdx: tIdx, baseY: baseGy });
                    gi++;
                }
                glintMetaRef = glintMeta;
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
            const barrelWalls = wallPos.filter(it => ((it.tx * 11 + it.ty * 19) & 15) === 3);
            if (barrelWalls.length) {
                buildInstances(barrelWalls, this._sharedGeo.hazardBarrel, this._sharedMat.hazardMat, (it, d) => {
                    d.position.set(it.x + 0.46, it.y + 0.18, it.z + 0.44);
                    d.scale.set(0.95, 0.95, 0.95);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(barrelWalls, this._sharedGeo.hazardRing, this._sharedMat.radGlowMat, (it, d) => {
                    d.position.set(it.x + 0.46, it.y + 0.34, it.z + 0.44);
                    d.scale.set(0.95, 0.95, 0.95);
                    d.rotation.set(Math.PI / 2, 0, 0);
                }, false, false);
                buildInstances(barrelWalls, this._sharedGeo.crateSmall, this._sharedMat.bridge, (it, d) => {
                    d.position.set(it.x - 0.44, it.y + 0.10, it.z + 0.42);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, pseudoRand(it.ty, it.tx) * 0.8, 0);
                }, true, true);
            }
        }

        // 7. Begehbare Bergpässe (^) & Gipfel-Plateaus (Y): begehbare Felsplatte unter den Füßen,
        //    Schulterfelsen & Schneeränder nur seitlich an den Ecken, damit der Charakter NIE im Berg steckt
        const rockMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.9, flatShading: true });
        this.rockLowMesh = buildInstances(rockLowPos, this._sharedGeo.pebble, rockMat, (it, d) => {
            d.position.set(it.x, it.y - 0.04, it.z);
            d.scale.set(2.35, 0.34, 2.35);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);
        if (rockLowPos.length) {
            for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
                buildInstances(rockLowPos, this._sharedGeo.rockSpur, rockMat, (it, d) => {
                    const ang = pseudoRand(it.tx, it.ty) * Math.PI * 2 + sideIdx * 2.35;
                    const rad = sideIdx === 0 ? 0.39 : 0.43;
                    const s = sideIdx === 0 ? 0.58 : 0.38;
                    d.position.set(it.x + Math.cos(ang) * rad, it.y + 0.08, it.z + Math.sin(ang) * rad);
                    d.scale.set(s, s * 0.94, s);
                    d.rotation.set(0.15, ang, -0.18);
                }, true, true);
            }
        }

        this.rockHighMesh = buildInstances(rockHighPos, this._sharedGeo.pebble, rockMat, (it, d) => {
            d.position.set(it.x, it.y - 0.03, it.z);
            d.scale.set(2.45, 0.40, 2.45);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);

        if (rockHighPos.length) {
            buildInstances(rockHighPos, this._sharedGeo.rockSpur, rockMat, (it, d) => {
                const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2;
                d.position.set(it.x + Math.cos(ang) * 0.40, it.y + 0.14, it.z + Math.sin(ang) * 0.40);
                d.scale.set(0.65, 0.68, 0.65);
                d.rotation.set(0.12, ang, -0.15);
            }, true, true);
            buildInstances(rockHighPos, this._sharedGeo.pebble, this._sharedMat.snowCap, (it, d) => {
                const ang = pseudoRand(it.ty, it.tx) * Math.PI * 2 + 2.1;
                d.position.set(it.x + Math.cos(ang) * 0.36, it.y + 0.08, it.z + Math.sin(ang) * 0.36);
                d.scale.set(1.05, 0.28, 1.05);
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
        const fogDynamicStartIdx = this.staticGroup.children.length;
        for (const p of poiList) {
            const g = (isDungeon && ['v', 'E', 'X', 'B'].includes(p.ch))
                ? buildDungeonPoiProp(p.ch, st.dungeonType)
                : this._createPoiProp(p.ch, st);
            g.position.set(p.x, p.y ?? 0, p.z);
            tagPoiLodDetails(g);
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
            buildTownWalkableProps(this.staticGroup, this.entityCache, st, mw, mh, () => true);
        }

        // 10c. Thematische 3D-Dungeon-Interieur-Details (Phase 1C) + Schalter/Kabel/Tore/Geschütztürme (Monat 2)
        if (isDungeon) {
            buildDungeonInteriorDetails(this.staticGroup, this.entityCache, st, mw, mh, () => true);
            buildDungeonMechanisms(this.staticGroup, this.entityCache, st, mw, mh, () => true);
        }

        // 10. Sektor-Terrain-Ereignisse (anklickbare 3D-Umgebungsobjekte)
        if (!isDungeon && !inCityHub && typeof window !== 'undefined' && window.TerrainSystem) {
            const evs = window.TerrainSystem.getSectorEvents(st);
            for (const ev of evs) {
                if (!ev) continue;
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
                    tower.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    if (!ev.triggered) this.entityCache.interactiveProps.push(tower);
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
                        new THREE.MeshStandardMaterial({
                            color: ev.triggered ? 0x4b5563 : 0xa16207,
                            emissive: ev.triggered ? 0x000000 : 0x422006,
                            emissiveIntensity: 0.4,
                            roughness: 0.85,
                            flatShading: true
                        })
                    );
                    crate.position.y = ev.triggered ? 0.10 : 0.20;
                    crate.scale.y = ev.triggered ? 0.55 : 1.0;
                    crate.rotation.y = 0.35;
                    crate.castShadow = true;
                    cache.add(crate);
                    if (!ev.triggered) {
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
                        const gem = new THREE.Mesh(
                            this._sharedGeo.beacon,
                            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.1 })
                        );
                        gem.scale.setScalar(0.55);
                        gem.position.y = 0.62;
                        cache.add(shovelHandle, shovelBlade, gem);
                        this.entityCache.interactiveProps.push(cache);
                    }
                    cache.position.set(wx, baseH, wz);
                    cache.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(cache);
                } else if (ev.type === 'scrap_car') {
                    const car = new THREE.Group();
                    const rustMat = new THREE.MeshStandardMaterial({
                        color: ev.triggered ? 0x44403c : 0x7c2d12,
                        roughness: 0.85,
                        metalness: 0.35,
                        flatShading: true
                    });
                    const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 0.48), rustMat);
                    body.position.y = 0.20;
                    body.castShadow = true;
                    const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.20, 0.42), rustMat);
                    cabin.position.set(-0.06, 0.40, 0);
                    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.95 });
                    for (const [wxOff, wzOff] of [[-0.26, -0.25], [0.26, -0.25], [-0.26, 0.25], [0.26, 0.25]]) {
                        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 8), wheelMat);
                        wh.rotation.x = Math.PI / 2;
                        wh.position.set(wxOff, 0.11, wzOff);
                        car.add(wh);
                    }
                    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.42), rustMat);
                    if (ev.triggered) {
                        hood.position.set(0.26, 0.44, 0);
                        hood.rotation.z = 0.68;
                    } else {
                        hood.position.set(0.28, 0.33, 0);
                        const glint = new THREE.Mesh(
                            this._sharedGeo.beacon,
                            new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 1.15 })
                        );
                        glint.scale.setScalar(0.48);
                        glint.position.set(0, 0.72, 0);
                        car.add(glint);
                        this.entityCache.interactiveProps.push(car);
                    }
                    car.add(body, cabin, hood);
                    car.rotation.y = (ev.x % 3) * 0.45 - 0.3;
                    car.position.set(wx, baseH, wz);
                    car.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(car);
                } else if (ev.type === 'toxic_barrel') {
                    const drum = new THREE.Group();
                    const barrelCol = ev.triggered ? 0x292524 : 0xca8a04;
                    const cyl = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.22, 0.22, ev.triggered ? 0.24 : 0.56, 10),
                        new THREE.MeshStandardMaterial({ color: barrelCol, roughness: 0.65, metalness: 0.4, flatShading: true })
                    );
                    cyl.position.y = ev.triggered ? 0.12 : 0.28;
                    cyl.castShadow = true;
                    drum.add(cyl);
                    if (!ev.triggered) {
                        const hazRing = new THREE.Mesh(
                            new THREE.CylinderGeometry(0.23, 0.23, 0.12, 10),
                            new THREE.MeshStandardMaterial({ color: 0x84cc16, emissive: 0x84cc16, emissiveIntensity: 1.35 })
                        );
                        hazRing.position.y = 0.32;
                        const warnOrb = new THREE.Mesh(
                            this._sharedGeo.beacon,
                            new THREE.MeshStandardMaterial({ color: 0xa3e635, emissive: 0x84cc16, emissiveIntensity: 1.4 })
                        );
                        warnOrb.scale.setScalar(0.5);
                        warnOrb.position.y = 0.76;
                        drum.add(hazRing, warnOrb);
                        this.entityCache.towerLights.push({ mesh: warnOrb, baseY: 0.76, phase: ev.x + ev.y * 2 });
                        this.entityCache.interactiveProps.push(drum);
                    }
                    drum.position.set(wx, baseH, wz);
                    drum.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(drum);
                } else if (ev.type === 'plasma_relay') {
                    const relay = new THREE.Group();
                    const base = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.26, 0.34, 0.22, 6),
                        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.5, flatShading: true })
                    );
                    base.position.y = 0.11;
                    base.castShadow = true;
                    const mast = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.08, 0.12, 0.92, 6),
                        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, flatShading: true })
                    );
                    mast.position.y = 0.56;
                    mast.castShadow = true;
                    relay.add(base, mast);
                    if (!ev.triggered) {
                        const ring = new THREE.Mesh(
                            new THREE.TorusGeometry(0.24, 0.035, 6, 12),
                            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.5 })
                        );
                        ring.rotation.x = Math.PI / 2;
                        ring.position.y = 0.72;
                        const core = new THREE.Mesh(
                            this._sharedGeo.beacon,
                            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x22d3ee, emissiveIntensity: 1.7 })
                        );
                        core.scale.setScalar(0.55);
                        core.position.y = 1.12;
                        relay.add(ring, core);
                        this.entityCache.towerLights.push({ mesh: core, baseY: 1.12, phase: ev.x * 1.3 + ev.y });
                        this.entityCache.interactiveProps.push(relay);
                    }
                    relay.position.set(wx, baseH, wz);
                    relay.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(relay);
                } else if (ev.type === 'biolum_spores') {
                    const cluster = new THREE.Group();
                    const stemMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.72, flatShading: true });
                    const capMat = new THREE.MeshStandardMaterial({
                        color: ev.triggered ? 0x334155 : 0x22d3ee,
                        emissive: ev.triggered ? 0x000000 : 0x10b981,
                        emissiveIntensity: ev.triggered ? 0 : 1.15,
                        roughness: 0.35,
                        flatShading: true
                    });
                    const spots = [[-0.16, 0.22, -0.1, 0.16], [0.15, 0.17, 0.12, 0.12], [0.02, 0.30, 0.02, 0.20]];
                    const stemGeo = new THREE.CylinderGeometry(0.03, 0.05, 1, 6);
                    const capGeo = new THREE.SphereGeometry(1, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55);
                    for (const [sx, sh, sz, rad] of spots) {
                        const stem = new THREE.Mesh(stemGeo, stemMat);
                        stem.scale.set(1, sh, 1);
                        stem.position.set(sx, sh * 0.5, sz);
                        const cap = new THREE.Mesh(capGeo, capMat);
                        cap.scale.set(rad, rad * 0.72, rad);
                        cap.position.set(sx, sh, sz);
                        cluster.add(stem, cap);
                    }
                    if (!ev.triggered) {
                        const orb = new THREE.Mesh(
                            new THREE.OctahedronGeometry(0.11, 0),
                            new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.85 })
                        );
                        orb.position.set(0.02, 0.52, 0.02);
                        cluster.add(orb);
                        this.entityCache.towerLights.push({ mesh: orb, baseY: 0.52, phase: ev.x + ev.y * 0.7 });
                        this.entityCache.interactiveProps.push(cluster);
                    }
                    cluster.position.set(wx, baseH, wz);
                    cluster.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(cluster);
                } else if (ev.type === 'wild_campfire') {
                    const camp = new THREE.Group();
                    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9, flatShading: true });
                    const stoneGeo = new THREE.OctahedronGeometry(0.11, 0);
                    for (let a = 0; a < 7; a++) {
                        const ang = (a / 7) * Math.PI * 2;
                        const stMesh = new THREE.Mesh(stoneGeo, stoneMat);
                        stMesh.scale.set(1.1, 0.65, 1.0);
                        stMesh.position.set(Math.cos(ang) * 0.34, 0.06, Math.sin(ang) * 0.34);
                        camp.add(stMesh);
                    }
                    const logMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true });
                    const logGeo = new THREE.BoxGeometry(1, 1, 1);
                    for (let l = 0; l < 2; l++) {
                        const log = new THREE.Mesh(logGeo, logMat);
                        log.scale.set(0.55, 0.08, 0.09);
                        log.position.y = 0.06;
                        log.rotation.y = (l === 0 ? 0.65 : -0.65);
                        camp.add(log);
                    }
                    if (!ev.triggered) {
                        const flame = new THREE.Mesh(
                            new THREE.ConeGeometry(0.16, 0.38, 6),
                            new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.92 })
                        );
                        flame.position.y = 0.25;
                        camp.add(flame);
                        this.entityCache.towerLights.push({ mesh: flame, baseY: 0.25, phase: ev.x * 1.9 + ev.y });
                        this.entityCache.interactiveProps.push(camp);
                    }
                    camp.position.set(wx, baseH, wz);
                    camp.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(camp);
                } else if (ev.type === 'power_generator' || ev.type === 'energy_cache' || ev.type === 'sluice_valve' || ev.type === 'sluice_depot' || ev.type === 'signal_relay' || ev.type === 'signal_cache') {
                    if (ev.hidden && !ev.triggered) continue;
                    const pGrp = new THREE.Group();
                    const pCols = {
                        power_generator: [0x475569, 0xfacc15],
                        energy_cache: [0x1e293b, 0x38bdf8],
                        sluice_valve: [0x7c2d12, 0x22d3ee],
                        sluice_depot: [0x334155, 0x34d399],
                        signal_relay: [0x475569, 0xa855f7],
                        signal_cache: [0x3f3f46, 0xfde047]
                    }[ev.type];
                    const box = new THREE.Mesh(
                        new THREE.BoxGeometry(0.56, 0.44, 0.56),
                        new THREE.MeshStandardMaterial({ color: ev.triggered ? 0x334155 : pCols[0], roughness: 0.72, metalness: 0.4, flatShading: true })
                    );
                    box.position.y = 0.22;
                    box.castShadow = true;
                    pGrp.add(box);
                    if (!ev.triggered) {
                        const orb = new THREE.Mesh(
                            this._sharedGeo.beacon,
                            new THREE.MeshStandardMaterial({ color: pCols[1], emissive: pCols[1], emissiveIntensity: 1.25 })
                        );
                        orb.scale.setScalar(0.6);
                        orb.position.y = 0.56;
                        pGrp.add(orb);
                        this.entityCache.towerLights.push({ mesh: orb, baseY: 0.56, phase: ev.x + ev.y * 0.9 });
                        this.entityCache.interactiveProps.push(pGrp);
                    }
                    pGrp.position.set(wx, baseH, wz);
                    pGrp.userData.terrainEvent = { x: ev.x, y: ev.y, type: ev.type, id: ev.id };
                    this.staticGroup.add(pGrp);
                }
            }
        }

        // 10b. Dynamische Sektor-Welt-Events (SectorEvents: Vertibird-Wrack, Karawanen-Wagen, EMP-Anomalie)
        if (!isDungeon && !inCityHub && typeof window !== 'undefined' && window.SectorEvents && typeof window.SectorEvents.getActive === 'function' && st.sector) {
            const activeWorldEvs = window.SectorEvents.getActive(st).filter(
                ev => ev && !ev.resolved && Number(ev.x) === Number(st.sector.x) && Number(ev.y) === Number(st.sector.y)
            );
            for (const wEv of activeWorldEvs) {
                let spotX = Math.floor(mw / 2);
                let spotY = Math.floor(mh / 2) - 4;
                let foundSpot = false;
                for (let r = 0; r <= 12 && !foundSpot; r++) {
                    for (let dy = -r; dy <= r && !foundSpot; dy++) {
                        for (let dx = -r; dx <= r && !foundSpot; dx++) {
                            const tx = Math.max(3, Math.min(mw - 4, spotX + dx));
                            const ty = Math.max(3, Math.min(mh - 4, spotY + dy));
                            const row = map[ty];
                            if (row && row[tx] === '.' && Math.hypot(tx - (st.player?.x || 25), ty - (st.player?.y || 25)) > 3) {
                                spotX = tx;
                                spotY = ty;
                                foundSpot = true;
                            }
                        }
                    }
                }
                const wx = spotX - mw / 2 + 0.5;
                const wz = spotY - mh / 2 + 0.5;
                const baseH = this._sampleTerrainHeight(spotX, spotY, game);
                const evGroup = new THREE.Group();
                const evType = wEv.type || wEv.id;

                if (evType === 'sector_vertibird') {
                    const hullMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.55, flatShading: true });
                    const fuselage = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.72, 0.95), hullMat);
                    fuselage.position.y = 0.38;
                    fuselage.rotation.set(0.14, 0.35, -0.22);
                    fuselage.castShadow = true;
                    evGroup.add(fuselage);

                    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.34, 0.38), hullMat);
                    tail.position.set(-1.05, 0.62, -0.28);
                    tail.rotation.set(0.18, 0.35, 0.14);
                    tail.castShadow = true;
                    evGroup.add(tail);

                    const rotorGroup = new THREE.Group();
                    rotorGroup.position.set(0.32, 0.92, 0.14);
                    rotorGroup.rotation.set(0.12, 0.35, -0.26);
                    const bladeA = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.04, 0.12), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, flatShading: true }));
                    const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 2.1), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, flatShading: true }));
                    rotorGroup.add(bladeA, bladeB);
                    evGroup.add(rotorGroup);

                    const beacon = new THREE.Mesh(
                        this._sharedGeo.beacon,
                        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.5 })
                    );
                    beacon.scale.setScalar(0.65);
                    beacon.position.set(0.25, 1.35, 0.15);
                    evGroup.add(beacon);
                    this.entityCache.sectorEventAnims.push({ kind: 'vertibird', beacon, rotor: rotorGroup, baseY: 1.35, phase: (spotX + spotY) * 0.4 });
                } else if (evType === 'sector_caravan') {
                    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88, flatShading: true });
                    const cart = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.46, 0.9), woodMat);
                    cart.position.y = 0.42;
                    cart.rotation.set(0.08, -0.45, 0.15);
                    cart.castShadow = true;
                    evGroup.add(cart);

                    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true });
                    const wheelL = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 8), wheelMat);
                    wheelL.rotation.x = Math.PI / 2;
                    wheelL.position.set(-0.3, 0.32, 0.56);
                    const wheelR = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 8), wheelMat);
                    wheelR.rotation.set(Math.PI / 2, 0.3, 0.4);
                    wheelR.position.set(0.45, 0.22, -0.52);
                    evGroup.add(wheelL, wheelR);

                    const crate = new THREE.Mesh(
                        new THREE.BoxGeometry(0.48, 0.4, 0.44),
                        new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.82, flatShading: true })
                    );
                    crate.position.set(0.55, 0.22, 0.48);
                    crate.rotation.y = 0.4;
                    crate.castShadow = true;
                    evGroup.add(crate);

                    const lantern = new THREE.Mesh(
                        this._sharedGeo.beacon,
                        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 1.45 })
                    );
                    lantern.scale.setScalar(0.58);
                    lantern.position.set(-0.42, 0.95, 0.22);
                    evGroup.add(lantern);
                    this.entityCache.sectorEventAnims.push({ kind: 'caravan', beacon: lantern, baseY: 0.95, phase: (spotX + spotY) * 0.5 });
                } else {
                    // EMP-Anomalie: Vorkriegs-Relais-Pylon mit schwebenden Plasmaringen
                    const pylon = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.14, 0.28, 1.85, 6),
                        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.45, flatShading: true })
                    );
                    pylon.position.y = 0.92;
                    pylon.rotation.z = 0.14;
                    pylon.castShadow = true;
                    evGroup.add(pylon);

                    const core = new THREE.Mesh(
                        new THREE.OctahedronGeometry(0.34, 0),
                        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.6, flatShading: true })
                    );
                    core.position.set(-0.18, 1.92, 0);
                    evGroup.add(core);

                    const ring = new THREE.Mesh(
                        new THREE.RingGeometry(0.95, 1.18, 18),
                        new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
                    );
                    ring.rotation.x = -Math.PI / 2;
                    ring.position.y = 0.16;
                    evGroup.add(ring);
                    this.entityCache.sectorEventAnims.push({ kind: 'emp', beacon: core, ring, baseY: 1.92, phase: (spotX + spotY) * 0.6 });
                }

                evGroup.position.set(wx, baseH, wz);
                this.staticGroup.add(evGroup);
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

        // Alle dynamisch hinzugefügten POIs/Props/Events/Bugs nach Kachel indizieren & bei Unbekannt ausblenden
        const fogDynamicGroups = [];
        for (let ci = fogDynamicStartIdx; ci < this.staticGroup.children.length; ci++) {
            const child = this.staticGroup.children[ci];
            if (!child || child.isInstancedMesh || child === this.floorMesh || child === roadMeshRef || child === this.entityCache.waterGlints) continue;
            const tx = Math.max(0, Math.min(mw - 1, Math.round((child.position?.x || 0) + mw / 2 - 0.5)));
            const ty = Math.max(0, Math.min(mh - 1, Math.round((child.position?.z || 0) + mh / 2 - 0.5)));
            const tIdx = ty * mw + tx;
            child.userData = child.userData || {};
            child.userData.fogTile = tIdx;
            child.visible = Boolean(knownMask[tIdx]);
            fogDynamicGroups.push(child);
        }

        this._fogRevealState = {
            mw,
            mh,
            expKey,
            knownMask,
            edgeMask,
            fogMesh,
            fogInstancedMeshes,
            fogDynamicGroups,
            roadMesh: roadMeshRef,
            glintMeta: glintMetaRef
        };

        // 12. Vorgeladener & gerenderter 4-Tile-Nachbarsektor-Rand (in eigener Gruppe, falls gemountet)
        if (isOverworldSeamless && !this.neighborGroup) {
            this._buildNeighborBorderStrip(game);
        }
    }

    _syncFogAndReveal(game) {
        const rev = this._fogRevealState;
        const st = game && game.state;
        if (!rev || !st) return;
        const { mw, mh, knownMask, edgeMask, fogMesh, fogInstancedMeshes, fogDynamicGroups, roadMesh, glintMeta } = rev;
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(st.inCityHub);
        const expKey = inCityHub ? `city:${st.inCityHub}` : (isDungeon ? `d:${st.dungeonLevel}` : (st.sector ? `s:${st.sector.x},${st.sector.y}` : ''));
        if (expKey !== rev.expKey) return;

        const expGrid = (typeof window !== 'undefined' && window.ExploredCodec && st.explored && st.explored[expKey])
            ? window.ExploredCodec.decodeGrid(st.explored[expKey], mw * mh)
            : null;

        const changedKnown = [];
        for (let y = 0; y < mh; y++) {
            for (let x = 0; x < mw; x++) {
                const idx = y * mw + x;
                const nowKnown = isTileKnown(st, x, y, mw, mh, expGrid) ? 1 : 0;
                if (nowKnown !== knownMask[idx]) {
                    knownMask[idx] = nowKnown;
                    changedKnown.push(idx);
                }
            }
        }
        if (!changedKnown.length) return;

        const dummy = new THREE.Object3D();
        const zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
        const tempMat = new THREE.Matrix4();

        // Betroffene Nachbar-Nebelfelder für weiche Kanten neu prüfen
        const fogCheckSet = new Set(changedKnown);
        for (const idx of changedKnown) {
            const x = idx % mw;
            const y = (idx / mw) | 0;
            if (x > 0) fogCheckSet.add(idx - 1);
            if (x + 1 < mw) fogCheckSet.add(idx + 1);
            if (y > 0) fogCheckSet.add(idx - mw);
            if (y + 1 < mh) fogCheckSet.add(idx + mw);
        }

        let fogDirty = false;
        if (fogMesh) {
            for (const idx of fogCheckSet) {
                if (knownMask[idx]) {
                    if (edgeMask[idx] !== 0) edgeMask[idx] = 0;
                    fogMesh.setMatrixAt(idx, zeroMat);
                    fogDirty = true;
                } else {
                    const x = idx % mw;
                    const y = (idx / mw) | 0;
                    const isEdge = ((x > 0 && knownMask[idx - 1])
                        || (x + 1 < mw && knownMask[idx + 1])
                        || (y > 0 && knownMask[idx - mw])
                        || (y + 1 < mh && knownMask[idx + mw])) ? 1 : 0;
                    if (edgeMask[idx] !== isEdge || changedKnown.includes(idx)) {
                        edgeMask[idx] = isEdge;
                        dummy.position.set(x - mw / 2 + 0.5, isEdge ? -0.39 : -0.32, y - mh / 2 + 0.5);
                        dummy.scale.set(1, isEdge ? 0.16 : 0.36, 1);
                        dummy.rotation.set(0, 0, 0);
                        dummy.updateMatrix();
                        fogMesh.setMatrixAt(idx, dummy.matrix);
                        fogDirty = true;
                    }
                }
            }
            if (fogDirty) fogMesh.instanceMatrix.needsUpdate = true;
        }

        const changedSet = new Set(changedKnown);

        // 1) Terrain-Vertices anheben/absenken
        const floorSlots = this.floorMesh && this.floorMesh.userData && this.floorMesh.userData.tileFloorSlots;
        const floorPosAttr = this.floorMesh && this.floorMesh.geometry && this.floorMesh.geometry.attributes && this.floorMesh.geometry.attributes.position;
        if (floorSlots && floorPosAttr && floorPosAttr.array) {
            const arr = floorPosAttr.array;
            let floorDirty = false;
            for (const idx of changedKnown) {
                const slot = floorSlots.get(idx);
                if (!slot) continue;
                const p = slot.ptr;
                if (knownMask[idx]) {
                    arr[p + 1] = slot.h00;
                    arr[p + 4] = slot.h01;
                    arr[p + 7] = slot.h11;
                    arr[p + 10] = slot.h00;
                    arr[p + 13] = slot.h11;
                    arr[p + 16] = slot.h10;
                } else {
                    arr[p + 1] = -0.55;
                    arr[p + 4] = -0.55;
                    arr[p + 7] = -0.55;
                    arr[p + 10] = -0.55;
                    arr[p + 13] = -0.55;
                    arr[p + 16] = -0.55;
                }
                floorDirty = true;
            }
            if (floorDirty) floorPosAttr.needsUpdate = true;
        }

        // 2) Straßen-Vertices anheben/absenken
        const roadSlots = roadMesh && roadMesh.userData && roadMesh.userData.tileRoadSlots;
        const roadPosAttr = roadMesh && roadMesh.geometry && roadMesh.geometry.attributes && roadMesh.geometry.attributes.position;
        if (roadSlots && roadPosAttr && roadPosAttr.array) {
            const arr = roadPosAttr.array;
            let roadDirty = false;
            for (const idx of changedKnown) {
                const slot = roadSlots.get(idx);
                if (!slot) continue;
                const p = slot.ptr;
                if (knownMask[idx]) {
                    arr[p + 1] = slot.h00;
                    arr[p + 4] = slot.h01;
                    arr[p + 7] = slot.h11;
                    arr[p + 10] = slot.h00;
                    arr[p + 13] = slot.h11;
                    arr[p + 16] = slot.h10;
                } else {
                    arr[p + 1] = -0.55;
                    arr[p + 4] = -0.55;
                    arr[p + 7] = -0.55;
                    arr[p + 10] = -0.55;
                    arr[p + 13] = -0.55;
                    arr[p + 16] = -0.55;
                }
                roadDirty = true;
            }
            if (roadDirty) roadPosAttr.needsUpdate = true;
        }

        // 3) Wasser & Glitzerpunkte
        if (this.waterMesh && this.entityCache.animatedWaterBase.length) {
            let waterDirty = false;
            for (const w of this.entityCache.animatedWaterBase) {
                if (!changedSet.has(w.tileIdx)) continue;
                const vis = Boolean(knownMask[w.tileIdx]);
                w.hidden = !vis;
                if (!vis) {
                    this.waterMesh.setMatrixAt(w.i, zeroMat);
                } else {
                    dummy.position.set(w.x, w.baseY, w.z);
                    dummy.scale.set(1, 0.45, 1);
                    dummy.rotation.set(0, 0, 0);
                    dummy.updateMatrix();
                    this.waterMesh.setMatrixAt(w.i, dummy.matrix);
                }
                waterDirty = true;
            }
            if (waterDirty) this.waterMesh.instanceMatrix.needsUpdate = true;
        }
        if (glintMeta && this.entityCache.waterGlints && this.entityCache.waterGlints.geometry?.attributes?.position) {
            const gAttr = this.entityCache.waterGlints.geometry.attributes.position;
            const gArr = gAttr.array;
            let glintDirty = false;
            for (const gm of glintMeta) {
                if (!changedSet.has(gm.tileIdx)) continue;
                gArr[gm.gi * 3 + 1] = knownMask[gm.tileIdx] ? gm.baseY : -50;
                glintDirty = true;
            }
            if (glintDirty) gAttr.needsUpdate = true;
        }

        // 4) InstancedMeshes (Bäume, Laternen, Felsen, Gräser, Sträucher, Brücken ...)
        for (const mesh of fogInstancedMeshes) {
            const buckets = mesh.userData && mesh.userData.fogTileBuckets;
            const mats = mesh.userData && mesh.userData.fogMatrices;
            if (!buckets || !mats) continue;
            let dirty = false;
            for (const idx of changedKnown) {
                const instList = buckets.get(idx);
                if (!instList) continue;
                const vis = Boolean(knownMask[idx]);
                for (let j = 0; j < instList.length; j++) {
                    const instIdx = instList[j];
                    if (vis) {
                        tempMat.fromArray(mats, instIdx * 16);
                        mesh.setMatrixAt(instIdx, tempMat);
                    } else {
                        mesh.setMatrixAt(instIdx, zeroMat);
                    }
                }
                dirty = true;
            }
            if (dirty) mesh.instanceMatrix.needsUpdate = true;
        }

        // 5) POIs, Wegweiser, Events, Käfer
        for (const grp of fogDynamicGroups) {
            const tIdx = grp.userData && grp.userData.fogTile;
            if (tIdx !== undefined && changedSet.has(tIdx)) {
                grp.visible = Boolean(knownMask[tIdx]);
            }
        }
    }

    _buildNeighborBorderStrip(game) {
        const targetGroup = this.neighborGroup || this.staticGroup;
        if (this.neighborGroup) this._clearGroup(this.neighborGroup);
        const st = game && game.state;
        if (!st || !st.sector) return;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const ww = game.WORLD_W || 10;
        const wh = game.WORLD_H || 10;
        const csx = Number(st.sector.x);
        const csy = Number(st.sector.y);
        const px = Number(st.player?.x);
        const py = Number(st.player?.y);
        const preloadMargin = 6;
        const depthW = (Number.isFinite(px) && px <= preloadMargin) ? 14 : 4;
        const depthE = (Number.isFinite(px) && px >= mw - 1 - preloadMargin) ? 14 : 4;
        const depthN = (Number.isFinite(py) && py <= preloadMargin) ? 14 : 4;
        const depthS = (Number.isFinite(py) && py >= mh - 1 - preloadMargin) ? 14 : 4;

        const sectorCache = new Map();
        const getNeighborSector = (nsx, nsy) => {
            if (nsx < 0 || nsx >= ww || nsy < 0 || nsy >= wh) return null;
            const k = `${nsx},${nsy}`;
            if (sectorCache.has(k)) return sectorCache.get(k);
            let sec = null;
            if (game.worldData && game.worldData[k]) {
                sec = game.worldData[k];
            } else if (typeof game.ensureNeighborSector === 'function') {
                sec = game.ensureNeighborSector(nsx, nsy);
            }
            sectorCache.set(k, sec);
            return sec;
        };

        const tsRef = (typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.buildHeightGrid === 'function')
            ? window.TerrainSystem
            : null;
        const edgeGrid = tsRef ? tsRef.buildHeightGrid(st) : null;
        const sampleCurrentEdge = (vx, vz) => {
            if (!edgeGrid) return 0;
            const cx = Math.max(0, Math.min(mw, vx));
            const cz = Math.max(0, Math.min(mh, vz));
            const row = edgeGrid[cz];
            return row && Number.isFinite(row[cx]) ? row[cx] : 0;
        };

        // Keine fremden Hintergrund-Berge (^ / Y) außerhalb des aktiven Sektors!
        // Nachbar-Terrain verläuft weich von der exakten Sektorgrenze in sanfte flache Landschaft.
        const neighborBaseHeight = (ch, edgeDist) => {
            if (ch === '~' || ch === 'b' || ch === 'p') return -0.14;
            const taper = Math.max(0.25, 1.0 - (edgeDist - 1) * 0.06);
            if (ch === 'h') return 0.18 * taper;
            return 0.0;
        };

        const verts = [];
        const cols = [];
        const waterRim = [];
        const roadRim = [];
        const bridgeRim = [];
        const treeRim = [];
        const grassRim = [];
        const poiRim = [];
        const cTmp = new THREE.Color();

        for (let ty = -depthN; ty < mh + depthS; ty++) {
            for (let tx = -depthW; tx < mw + depthE; tx++) {
                if (tx >= 0 && tx < mw && ty >= 0 && ty < mh) continue;
                const dsx = tx < 0 ? -1 : (tx >= mw ? 1 : 0);
                const dsy = ty < 0 ? -1 : (ty >= mh ? 1 : 0);
                const nsx = csx + dsx;
                const nsy = csy + dsy;
                const sec = getNeighborSector(nsx, nsy);
                if (!sec || !Array.isArray(sec.layout)) continue;

                const lx = ((tx % mw) + mw) % mw;
                const ly = ((ty % mh) + mh) % mh;
                const ch = (sec.layout[ly] && sec.layout[ly][lx]) ? sec.layout[ly][lx] : '.';
                const pal = getBiomePalette(sec.biome || st.currentBiome || 'wasteland');
                const wx = tx - mw / 2 + 0.5;
                const wz = ty - mh / 2 + 0.5;
                const edgeDist = Math.max(
                    tx < 0 ? -tx : (tx >= mw ? tx - mw + 1 : 0),
                    ty < 0 ? -ty : (ty >= mh ? ty - mh + 1 : 0)
                );
                const yFar = neighborBaseHeight(ch, edgeDist);
                const blendCorner = (vx, vz) => {
                    const d = Math.max(
                        vx < 0 ? -vx : (vx > mw ? vx - mw : 0),
                        vz < 0 ? -vz : (vz > mh ? vz - mh : 0)
                    );
                    if (d === 0) return sampleCurrentEdge(vx, vz);
                    if (d >= 3) return yFar;
                    const eH = sampleCurrentEdge(Math.max(0, Math.min(mw, vx)), Math.max(0, Math.min(mh, vz)));
                    const t = d / 3;
                    return eH * (1 - t) + yFar * t;
                };
                const h00 = blendCorner(tx, ty);
                const h10 = blendCorner(tx + 1, ty);
                const h01 = blendCorner(tx, ty + 1);
                const h11 = blendCorner(tx + 1, ty + 1);
                const y = (h00 + h10 + h01 + h11) * 0.25;

                const fade = edgeDist <= 8
                    ? Math.max(0.84, 0.98 - (edgeDist - 1) * 0.018)
                    : Math.max(0.32, 0.84 - (edgeDist - 8) * 0.09);

                const r = pseudoRand(lx, ly);
                let hex = r > 0.5 ? pal.floor : pal.floorAlt;
                if (ch === '~' || ch === 'b' || ch === 'p') hex = blendHexColors(pal.plinth, 0x0b222a, 0.55);
                else if (ch === 'h' || ch === 'Y' || ch === '^') hex = blendHexColors(pal.hill, pal.floorAlt, 0.35);
                else if (ch === '=') hex = 0x52525b;
                else if (ch === ',') hex = blendHexColors(hex, pal.rock, 0.28);
                cTmp.setHex(blendHexColors(0x06100a, hex, fade));

                const x0 = wx - 0.5, x1 = wx + 0.5;
                const z0 = wz - 0.5, z1 = wz + 0.5;
                verts.push(
                    x0, h00, z0, x0, h01, z1, x1, h10, z0,
                    x1, h10, z0, x0, h01, z1, x1, h11, z1
                );
                for (let k = 0; k < 6; k++) cols.push(cTmp.r, cTmp.g, cTmp.b);

                const approachedSide = (tx < 0 && depthW > 4) || (tx >= mw && depthE > 4) || (ty < 0 && depthN > 4) || (ty >= mh && depthS > 4);
                const propMaxDist = approachedSide ? 11 : 3;
                if (edgeDist <= propMaxDist) {
                    if (ch === '~' || ch === 'b' || ch === 'p' || ch === '+') {
                        waterRim.push({ x: wx, y: Math.max(-0.10, y + 0.04), z: wz });
                        if (ch === '+') {
                            const ew = sec.layout[ly]?.[lx - 1] === '+' || sec.layout[ly]?.[lx + 1] === '+' || sec.layout[ly]?.[lx - 1] === '=' || sec.layout[ly]?.[lx + 1] === '=';
                            bridgeRim.push({ x: wx, y: Math.max(0.02, y + 0.04), z: wz, ew });
                        }
                    } else if (ch === '=') {
                        roadRim.push({ x: wx, y: y + 0.025, z: wz });
                    } else if (ch === 't') {
                        treeRim.push({ x: wx, y, z: wz, tx: lx, ty: ly, biome: sec.biome || st.currentBiome || 'wasteland' });
                    } else if (approachedSide && (ch === '.' || ch === '"' || ch === ';') && r < 0.30) {
                        grassRim.push({ x: wx + (r - 0.15) * 1.4, y, z: wz + (pseudoRand(ly, lx) - 0.5) * 0.45, tx: lx, ty: ly });
                    } else if (approachedSide && edgeDist <= 9 && ['T', 'D', 'V', 'C', 'S', 'H', 'A', 'K', 'R', 'O', 'Z', 'G', 'Q'].includes(ch)) {
                        poiRim.push({ ch, x: wx, y, z: wz });
                    }
                }
            }
        }

        if (verts.length > 0) {
            const borderGeo = new THREE.BufferGeometry();
            if (typeof borderGeo.setAttribute === 'function') {
                borderGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
                borderGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cols), 3));
            }
            borderGeo.computeVertexNormals();
            const borderMat = new THREE.MeshStandardMaterial({
                vertexColors: true,
                roughness: 0.94,
                flatShading: true
            });
            const borderMesh = new THREE.Mesh(borderGeo, borderMat);
            borderMesh.receiveShadow = true;
            targetGroup.add(borderMesh);
        }

        if (waterRim.length && typeof THREE.InstancedMesh === 'function') {
            const wm = new THREE.InstancedMesh(this._sharedGeo.waterTile, this._sharedMat.water, waterRim.length);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < waterRim.length; i++) {
                const it = waterRim[i];
                dummy.position.set(it.x, it.y, it.z);
                dummy.scale.set(1, 0.4, 1);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                wm.setMatrixAt(i, dummy.matrix);
            }
            wm.instanceMatrix.needsUpdate = true;
            targetGroup.add(wm);
        }

        if (bridgeRim.length && typeof THREE.InstancedMesh === 'function') {
            const bm = new THREE.InstancedMesh(this._sharedGeo.bridgeDeck, this._sharedMat.bridge, bridgeRim.length);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < bridgeRim.length; i++) {
                const it = bridgeRim[i];
                dummy.position.set(it.x, it.y, it.z);
                dummy.scale.set(1, 1, 1);
                dummy.rotation.set(0, it.ew ? Math.PI / 2 : 0, 0);
                dummy.updateMatrix();
                bm.setMatrixAt(i, dummy.matrix);
            }
            bm.instanceMatrix.needsUpdate = true;
            targetGroup.add(bm);
        }

        if (roadRim.length && typeof THREE.InstancedMesh === 'function') {
            const roadRimMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.92, flatShading: true });
            const rm = new THREE.InstancedMesh(this._sharedGeo.roadFlat, roadRimMat, roadRim.length);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < roadRim.length; i++) {
                const it = roadRim[i];
                dummy.position.set(it.x, it.y, it.z);
                dummy.scale.set(1, 1, 1);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                rm.setMatrixAt(i, dummy.matrix);
            }
            rm.instanceMatrix.needsUpdate = true;
            targetGroup.add(rm);
        }

        if (treeRim.length && typeof THREE.InstancedMesh === 'function') {
            const trunkRimMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.94, flatShading: true });
            const pal = getBiomePalette(st.currentBiome || 'wasteland');
            const crownRimMat = new THREE.MeshStandardMaterial({ color: blendHexColors(0x06100a, pal.tree, 0.85), roughness: 0.92, flatShading: true });
            const tm = new THREE.InstancedMesh(this._sharedGeo.trunk, trunkRimMat, treeRim.length);
            const cm = new THREE.InstancedMesh(this._sharedGeo.pineLow, crownRimMat, treeRim.length);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < treeRim.length; i++) {
                const it = treeRim[i];
                const s = 0.8 + pseudoRand(it.tx, it.ty) * 0.35;
                dummy.position.set(it.x, it.y + 0.45, it.z);
                dummy.scale.set(s, s, s);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                tm.setMatrixAt(i, dummy.matrix);

                dummy.position.set(it.x, it.y + 1.05, it.z);
                dummy.scale.set(s, s, s);
                dummy.updateMatrix();
                cm.setMatrixAt(i, dummy.matrix);
            }
            tm.instanceMatrix.needsUpdate = true;
            cm.instanceMatrix.needsUpdate = true;
            targetGroup.add(tm, cm);
        }

        if (grassRim.length && typeof THREE.InstancedMesh === 'function' && this._sharedGeo.grassBlade) {
            const pal = getBiomePalette(st.currentBiome || 'wasteland');
            const gmMat = new THREE.MeshStandardMaterial({ color: pal.floraA || pal.tree, roughness: 0.9, flatShading: true });
            const gm = new THREE.InstancedMesh(this._sharedGeo.grassBlade, gmMat, grassRim.length);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < grassRim.length; i++) {
                const it = grassRim[i];
                const s = 0.72 + pseudoRand(it.tx, it.ty) * 0.45;
                dummy.position.set(it.x, it.y + 0.11 * s, it.z);
                dummy.scale.set(s, s, s);
                dummy.rotation.set(0.14, pseudoRand(it.ty, it.tx) * Math.PI, 0.1);
                dummy.updateMatrix();
                gm.setMatrixAt(i, dummy.matrix);
            }
            gm.instanceMatrix.needsUpdate = true;
            targetGroup.add(gm);
        }

        for (const p of poiRim) {
            const g = this._createPoiProp(p.ch, st);
            g.position.set(p.x, p.y ?? 0, p.z);
            targetGroup.add(g);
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
        if (ch === 'A' || ch === 'Q') {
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
        const pingKey = `${coopPartnerPing ? `${coopPartnerPing.x},${coopPartnerPing.y},${coopPartnerPing.kind || ''}` : ''}|${coopMyPing ? `${coopMyPing.x},${coopMyPing.y},${coopMyPing.kind || ''}` : ''}`;
        const townNpcs = (inCityHub && Array.isArray(st.townNpcs)) ? st.townNpcs : [];
        const npcSig = townNpcs.map(n => `${n.x},${n.y}`).join(';');
        this._syncRadClouds(game, clouds);
        const nonMonsterSig = `${armorId}|${headId}|${weaponId}|${compId}|${partnerKey}|${pingKey}|${campHere ? `${st.camp.x},${st.camp.y},${st.camp.level || 1}` : ''}|W:${wanderers.map(w => `${w.x},${w.y}`).join(';')}|TN:${npcSig}`;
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
        this.entityCache.campFlames = [];
        this._campDomeMesh = null;
        this._campDomeRing = null;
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

        const resolvePingCol = (ping, fallback) => {
            if (typeof window !== 'undefined' && window.CoopTactical && typeof window.CoopTactical.resolvePingPreset === 'function') {
                return window.CoopTactical.resolvePingPreset(ping.kind || ping.label).color3d;
            }
            return fallback;
        };
        const pingSpecs = [
            coopPartnerPing && Number.isInteger(coopPartnerPing.x) && Number.isInteger(coopPartnerPing.y) ? { ping: coopPartnerPing, col: resolvePingCol(coopPartnerPing, 0x22d3ee) } : null,
            coopMyPing && Number.isInteger(coopMyPing.x) && Number.isInteger(coopMyPing.y) ? { ping: coopMyPing, col: resolvePingCol(coopMyPing, 0xfde047) } : null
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
                this._sharedGeo.threatRing || new THREE.RingGeometry(0.30, 0.44, 18),
                new THREE.MeshBasicMaterial({ color: ringCol, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false })
            );
            threatRing.rotation.x = -Math.PI / 2;
            threatRing.position.y = 0.04;
            threatRing.renderOrder = 6;
            mg.add(threatRing);

            // Dezenter Sichtbarkeits-Indikator über der Kreatur (verhindert Verdeckung hinter Baumkronen/Schatten)
            const sightPip = new THREE.Mesh(
                this._sharedGeo.beacon || new THREE.OctahedronGeometry(0.10, 0),
                new THREE.MeshBasicMaterial({ color: ringCol, transparent: true, opacity: 0.75, depthTest: false })
            );
            sightPip.scale.setScalar(0.45);
            sightPip.position.y = 1.32;
            sightPip.renderOrder = 10;
            mg.add(sightPip);

            // Taktisches 3D-Alarm-Ausrufezeichen (!) bei alarmierten Kreaturen
            const alertBadge = new THREE.Group();
            const alertCol = (m.isBoss || (mInfo && (mInfo.isBoss || mInfo.isLegendary))) ? 0xfacc15 : 0xf97316;
            const alertMat = new THREE.MeshBasicMaterial({ color: alertCol, transparent: true, opacity: 0.95, depthTest: false });
            const alertBar = new THREE.Mesh(this._sharedGeo.alertBar || new THREE.BoxGeometry(0.08, 0.28, 0.08), alertMat);
            alertBar.position.y = 0.22;
            const alertDot = new THREE.Mesh(this._sharedGeo.alertDot || new THREE.BoxGeometry(0.08, 0.08, 0.08), alertMat);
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
                tileX: m.x,
                tileY: m.y,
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

        for (const tn of townNpcs) {
            const tg = this._buildWandererGroup();
            if (tn.role === 'guard') {
                const crest = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.11, 0),
                    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
                );
                crest.position.y = 1.38;
                tg.add(crest);
            }
            const hLift = this._sampleTerrainHeight(tn.x + 0.5, tn.y + 0.5, game);
            const txW = tn.x - mw / 2 + 0.5;
            const tzW = tn.y - mh / 2 + 0.5;
            tg.position.set(txW, hLift, tzW);
            tg.rotation.y = Number(tn.rot) || 0;
            this.dynamicGroup.add(tg);
            this.entityCache.wanderers.push({
                group: tg,
                x: txW,
                z: tzW,
                baseY: hLift,
                phase: tn.x * 1.3 + tn.y * 1.1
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

            // Camp 2.0 (Lv 5..15): Wachsendes 3D-Lager auf der Sektorkarte
            const cLvl = Math.max(1, Number(st.camp.level || 1));
            if (cLvl >= 5) {
                const pole = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.015, 0.02, 0.72, 5),
                    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5 })
                );
                pole.position.set(-0.46, 0.36, -0.35);
                const flag = new THREE.Mesh(
                    new THREE.BoxGeometry(0.24, 0.14, 0.02),
                    new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x166534, emissiveIntensity: 0.85 })
                );
                flag.position.set(-0.34, 0.64, -0.35);
                cg.add(pole, flag);
            }
            if (cLvl >= 11) {
                const wallMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4, flatShading: true });
                for (const [wx, wz, ry] of [[-0.68, -0.25, 0.35], [0.68, -0.25, -0.35], [0.02, -0.68, Math.PI / 2]]) {
                    const bWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.52), wallMat);
                    bWall.position.set(wx, 0.17, wz);
                    bWall.rotation.y = ry;
                    cg.add(bWall);
                }
            }
            if (cLvl >= 12) {
                const scrub = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.07, 0.09, 0.32, 6),
                    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55 })
                );
                scrub.position.set(-0.56, 0.16, 0.48);
                const scrubGem = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.07, 0),
                    new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.5 })
                );
                scrubGem.position.set(-0.56, 0.38, 0.48);
                cg.add(scrub, scrubGem);
            }
            if (cLvl >= 13) {
                const tBase = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.06, 0.10, 0.28, 6),
                    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65 })
                );
                tBase.position.set(0.62, 0.14, 0.42);
                const tHead = new THREE.Mesh(
                    new THREE.BoxGeometry(0.16, 0.12, 0.22),
                    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.7 })
                );
                tHead.position.set(0.62, 0.32, 0.42);
                cg.add(tBase, tHead);
            }
            if (cLvl >= 15) {
                const ant = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.02, 0.04, 1.05, 5),
                    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65 })
                );
                ant.position.set(0.38, 0.52, -0.45);
                const antOrb = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.08, 0),
                    new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.8 })
                );
                antOrb.position.set(0.38, 1.08, -0.45);
                cg.add(ant, antOrb);
            }

            const domeRing = new THREE.Mesh(
                new THREE.RingGeometry(1.12, 1.24, 24),
                new THREE.MeshBasicMaterial({
                    color: 0x39ff14,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.28,
                    depthWrite: false
                })
            );
            domeRing.rotation.x = -Math.PI / 2;
            domeRing.position.set(0.1, 0.04, 0.1);
            cg.add(domeRing);
            this._campDomeRing = domeRing;

            const domeMesh = new THREE.Mesh(
                new THREE.SphereGeometry(1.22, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
                new THREE.MeshBasicMaterial({
                    color: 0x4ade80,
                    transparent: true,
                    opacity: 0.1,
                    wireframe: false,
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            domeMesh.position.set(0.1, 0.02, 0.1);
            cg.add(domeMesh);
            this._campDomeMesh = domeMesh;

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
    }

    _syncRadClouds(game, clouds) {
        const list = Array.isArray(clouds) ? clouds : [];
        const targetGroup = this.radCloudGroup || this.dynamicGroup;
        if (!targetGroup) return;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const shapeSig = list.map(cl => Math.max(1.2, Number(cl.radius) || 2.5).toFixed(2)).join(',');
        if (shapeSig === this._lastRadCloudSig && this.entityCache.radOrbs.length === list.length) {
            for (let i = 0; i < list.length; i++) {
                const cl = list[i];
                const ro = this.entityCache.radOrbs[i];
                const hLift = this._sampleTerrainHeight(cl.x + 0.5, cl.y + 0.5, game);
                const cx = cl.x - mw / 2 + 0.5;
                const cz = cl.y - mh / 2 + 0.5;
                if (ro && ro.group && ro.group.position) {
                    ro.group.position.set(cx, hLift, cz);
                }
                if (ro) ro.phase = cl.x + cl.y;
            }
            return;
        }

        this._lastRadCloudSig = shapeSig;
        this._clearGroup(targetGroup);
        this.entityCache.radOrbs = [];

        for (const cl of list) {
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

            targetGroup.add(cloudGrp);
            this.entityCache.radOrbs.push({ group: cloudGrp, mesh: orb, ring, spores, baseScale: r, phase: cl.x + cl.y });
        }
    }

    _syncWeatherParticles(weatherStatus, timeMs, biome = 'wasteland', isDungeon = false) {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            if (this.entityCache.weatherPts) {
                if (this.fxPool) this.fxPool.clear(true);
                this._clearGroup(this.fxGroup);
                this.entityCache.weatherPts = null;
                this.entityCache.stepDust = [];
                this.entityCache.ambientSparks = [];
                this.entityCache.rainSplashes = [];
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
            if (this.fxPool) this.fxPool.clear(true);
            this._clearGroup(this.fxGroup);
            this.entityCache.stepDust = [];
            this.entityCache.ambientSparks = [];
            this.entityCache.rainSplashes = [];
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
        if (moved && typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.playFootstep === 'function') {
            window.PipAudio.playFootstep(tileCh);
        }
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
            const acquireFx = (kind, geo, colorHex, opacity) => {
                if (this.fxPool) {
                    const m = this.fxPool.acquire(kind, () => new THREE.Mesh(
                        geo,
                        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity })
                    ));
                    if (m && m.material) {
                        if (m.material.color && typeof m.material.color.setHex === 'function') m.material.color.setHex(colorHex);
                        m.material.opacity = opacity;
                    }
                    return m;
                }
                return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity }));
            };
            const puffGeo = (this._sharedGeo && this._sharedGeo.stepDustPuff) || new THREE.DodecahedronGeometry(0.08, 0);
            const puff = acquireFx('stepDust', puffGeo, col, op);
            puff.position.set(wx + (Math.random() - 0.5) * spread, lift + 0.08, wz + (Math.random() - 0.5) * spread);
            if (isWater) puff.scale.setScalar(0.82);
            if (!puff.parent) this.fxGroup.add(puff);
            this.entityCache.stepDust.push({ mesh: puff, life: 1.0, vy, baseOp: op, baseScale: isWater ? 0.82 : 1.0 });

            // 3D Terrain-Spuren: Wasserwellen & glühende Rad-Fußabdrücke
            const curWx = String(this.entityCache.weatherKind || '').split(':')[0];
            if (isWater || b.includes('glow') || curWx === 'rain' || curWx === 'radstorm') {
                if (!this.entityCache.terrainFxRings) this.entityCache.terrainFxRings = [];
                if (this.entityCache.terrainFxRings.length < 18) {
                    const isRadStep = b.includes('glow') || curWx === 'radstorm';
                    const ringCol = isRadStep ? 0x39ff14 : 0x7dd3fc;
                    const stepRing = new THREE.Mesh(
                        (this._sharedGeo && this._sharedGeo.rainSplashRing) || new THREE.RingGeometry(0.08, 0.14, 14),
                        new THREE.MeshBasicMaterial({ color: ringCol, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false })
                    );
                    stepRing.rotation.x = -Math.PI / 2;
                    stepRing.position.set(wx, lift + 0.05, wz);
                    this.fxGroup.add(stepRing);
                    this.entityCache.terrainFxRings.push({ mesh: stepRing, life: 0.78, maxScale: isWater ? 3.4 : 2.3 });
                }
            }
        }
        for (let i = this.entityCache.stepDust.length - 1; i >= 0; i--) {
            const d = this.entityCache.stepDust[i];
            d.life -= 0.06;
            d.mesh.position.y += d.vy || 0.014;
            d.mesh.scale.setScalar((d.baseScale || 1) * (1 + (1 - d.life) * 0.8));
            if (d.mesh.material) d.mesh.material.opacity = Math.max(0, d.life * (d.baseOp || 0.55));
            if (d.life <= 0) {
                if (this.fxPool) this.fxPool.release('stepDust', d.mesh);
                else this.fxGroup.remove(d.mesh);
                this.entityCache.stepDust.splice(i, 1);
            }
        }
    }

    _updateAmbientSparks(timeMs) {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            for (const sp of this.entityCache.ambientSparks) {
                if (this.fxPool) this.fxPool.release('ambientSpark', sp.mesh);
                else this.fxGroup.remove(sp.mesh);
            }
            this.entityCache.ambientSparks = [];
            return;
        }
        const acquireSpark = (colorHex, opacity, baseScale = 1) => {
            const sparkGeo = (this._sharedGeo && this._sharedGeo.sparkOct) || new THREE.OctahedronGeometry(0.048, 0);
            const m = this.fxPool
                ? this.fxPool.acquire('ambientSpark', () => new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity })))
                : new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity }));
            if (m && m.material) {
                if (m.material.color && typeof m.material.color.setHex === 'function') m.material.color.setHex(colorHex);
                m.material.opacity = opacity;
            }
            if (m && m.scale && typeof m.scale.setScalar === 'function') m.scale.setScalar(baseScale);
            if (m && !m.parent) this.fxGroup.add(m);
            return m;
        };
        // Lagerfeuer-Glutfunken (warme Glut) + Strahlungswolken-Sporen (neongrün)
        if (this.entityCache.ambientSparks.length < 18) {
            if (this.entityCache.campFlames.length && this.campLight && this.campLight.intensity > 0 && (timeMs % 3 === 0)) {
                const ember = acquireSpark(0xfb923c, 0.9, 0.94);
                ember.position.set(
                    this.campLight.position.x + (Math.random() - 0.5) * 0.24,
                    this.campLight.position.y - 0.25,
                    this.campLight.position.z + (Math.random() - 0.5) * 0.24
                );
                this.entityCache.ambientSparks.push({ mesh: ember, life: 1.0, vy: 0.032, drift: (Math.random() - 0.5) * 0.01 });
            } else if (this.entityCache.radOrbs.length && (timeMs % 5 === 0)) {
                const ro = this.entityCache.radOrbs[Math.floor(Math.random() * this.entityCache.radOrbs.length)];
                if (ro && ro.mesh) {
                    const spore = acquireSpark(0x39ff14, 0.78, 1.12);
                    const spread = ro.baseScale * 0.75;
                    const basePx = (ro.group && ro.group.position) ? ro.group.position.x : ro.mesh.position.x;
                    const basePz = (ro.group && ro.group.position) ? ro.group.position.z : ro.mesh.position.z;
                    spore.position.set(
                        basePx + (Math.random() - 0.5) * spread,
                        0.28 + Math.random() * 0.4,
                        basePz + (Math.random() - 0.5) * spread
                    );
                    this.entityCache.ambientSparks.push({ mesh: spore, life: 1.0, vy: 0.018, drift: (Math.random() - 0.5) * 0.015 });
                }
            } else if (this._lastDarkness > 0.35 && this.playerGroup && ['forest', 'jungle', 'swamp'].includes(String(this._lastBiome || '')) && (timeMs % 7 === 0)) {
                const firefly = acquireSpark(0xfef08a, 0.9, 0.85);
                firefly.position.set(
                    this.playerGroup.position.x + (Math.random() - 0.5) * 9,
                    0.35 + Math.random() * 1.1,
                    this.playerGroup.position.z + (Math.random() - 0.5) * 9
                );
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
                if (this.fxPool) this.fxPool.release('ambientSpark', sp.mesh);
                else this.fxGroup.remove(sp.mesh);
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
            const splashGeo = (this._sharedGeo && this._sharedGeo.rainSplashRing) || new THREE.RingGeometry(0.05, 0.09, 12);
            const ring = this.fxPool
                ? this.fxPool.acquire('rainSplash', () => new THREE.Mesh(
                    splashGeo,
                    new THREE.MeshBasicMaterial({ color: 0xbae6fd, side: THREE.DoubleSide, transparent: true, opacity: 0.62, depthWrite: false })
                ))
                : new THREE.Mesh(splashGeo, new THREE.MeshBasicMaterial({ color: 0xbae6fd, side: THREE.DoubleSide, transparent: true, opacity: 0.62, depthWrite: false }));
            if (ring.material) ring.material.opacity = 0.62;
            ring.rotation.set(-Math.PI / 2, 0, 0);
            ring.position.set(wx + (Math.random() - 0.5) * 12, playerLift + 0.04, wz + (Math.random() - 0.5) * 12);
            if (!ring.parent) this.fxGroup.add(ring);
            splashes.push({ mesh: ring, life: 1.0 });
        }
        for (let i = splashes.length - 1; i >= 0; i--) {
            const sp = splashes[i];
            sp.life -= 0.09;
            const sc = 1 + (1 - sp.life) * 2.6;
            sp.mesh.scale.set(sc, sc, 1);
            if (sp.mesh.material) sp.mesh.material.opacity = Math.max(0, sp.life * 0.55);
            if (sp.life <= 0) {
                if (this.fxPool) this.fxPool.release('rainSplash', sp.mesh);
                else this.fxGroup.remove(sp.mesh);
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
        const ac = this._atmosColors || (this._atmosColors = {
            day: new THREE.Color(),
            night: new THREE.Color(),
            dusk: new THREE.Color(),
            sky: new THREE.Color(),
            tint: new THREE.Color()
        });
        ac.day.set(dTheme ? dTheme.skyCol : pal.skyDay);
        ac.night.set(dTheme ? dTheme.skyCol : pal.skyNight);
        ac.dusk.set(dTheme ? dTheme.skyCol : pal.skyDusk);
        const sky = darkness > 0.45
            ? ac.sky.copy(ac.dusk).lerp(ac.night, (darkness - 0.45) / 0.4)
            : ac.sky.copy(ac.day).lerp(ac.dusk, darkness / 0.45);
        if (!isDungeon && weatherStatus && weatherStatus.kind === 'radstorm') {
            sky.lerp(ac.tint.setHex(0x1f3a11), 0.5);
        } else if (!isDungeon && weatherStatus && weatherStatus.kind === 'sandstorm') {
            sky.lerp(ac.tint.setHex(0x5c4223), 0.45);
        }

        const particlesAllowed = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        const lightning = stepWeatherLightning(
            this.lightningState,
            Date.now(),
            particlesAllowed ? (weatherStatus?.kind || 'clear') : 'clear',
            isDungeon
        );
        if (lightning.intensity > 0.01) {
            sky.lerp(ac.tint.setHex(lightning.colorHex), lightning.intensity * 0.65);
            if (lightning.peakTrigger) {
                if (this.bloomComposer && typeof this.bloomComposer.triggerFlash === 'function') {
                    this.bloomComposer.triggerFlash(lightning.colorHex || 0xe0f2fe, 0.34);
                }
                if (typeof this._spawnOverworldLightningBolt === 'function') {
                    this._spawnOverworldLightningBolt(lightning.colorHex || 0xe0f2fe);
                }
            }
            if (lightning.shouldPlayThunder && typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('wind_gust');
            }
        }

        if (this.scene) {
            this.scene.background = sky;
            if (this.scene.fog) this.scene.fog.color.copy(sky);
            if (this.renderer && 'environment' in this.scene) {
                if (this.qualityTier === 'low' || (isMobileSafari() && this.qualityTier !== 'high')) {
                    this.scene.environment = null;
                } else {
                    const envTex = getWastelandEnvMap(this.renderer, {
                        isDungeon,
                        darkness,
                        compactMoods: isSafariWebKit() || this.qualityTier !== 'high'
                    });
                    if (envTex) {
                        this.scene.environment = envTex;
                        if ('environmentIntensity' in this.scene) {
                            this.scene.environmentIntensity = isDungeon ? 0.65 : (darkness > 0.45 ? 0.45 : 0.85);
                        }
                    }
                }
            }
        }
        if (this.renderer && typeof this.renderer.toneMappingExposure === 'number') {
            this.renderer.toneMappingExposure = isDungeon ? 1.24 : (1.12 + darkness * 0.12);
        }
        if (this.ambientLight) this.ambientLight.intensity = (dTheme ? dTheme.ambientInt : (1.15 - darkness * 0.72)) + lightning.intensity * 0.95;
        if (this.rimLight) {
            const rimCol = lightning.intensity > 0.15
                ? lightning.colorHex
                : (isDungeon
                    ? (dTheme ? dTheme.wallAccent : 0x39ff14)
                    : (darkness > 0.42 ? 0x60a5fa : (String(st?.currentBiome || '') === 'glowing_sea' ? 0x84cc16 : 0xfde68a)));
            if (this.rimLight.color && typeof this.rimLight.color.setHex === 'function') {
                this.rimLight.color.setHex(rimCol);
            }
            this.rimLight.intensity = (isDungeon ? 0.52 : (0.28 + darkness * 0.28)) + lightning.intensity * 1.45;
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
        if (this.fireflyPts && this.fireflyPts.material) {
            const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
            const bStr = String(st?.currentBiome || '');
            const wxKind = weatherStatus?.kind || 'clear';
            const showFf = particlesOn && !isDungeon && (darkness > 0.24 || bStr === 'swamp' || bStr === 'forest' || bStr === 'jungle' || bStr === 'glowing_sea' || wxKind === 'radstorm');
            this.fireflyPts.visible = showFf;
            if (showFf && this.fireflyPts.material.color?.setHex) {
                const ffHex = wxKind === 'radstorm' || bStr === 'glowing_sea' ? 0x39ff14 : (bStr === 'desert' ? 0xfbbf24 : 0xd9f99d);
                this.fireflyPts.material.color.setHex(ffHex);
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
            const showShafts = particlesOn && (isDungeon || (darkness < 0.35 && (bStr === 'forest' || bStr === 'jungle' || bStr === 'swamp')));
            this.lightShaftGroup.visible = showShafts;
            const sMat = this.lightShaftGroup.userData?.shaftMat;
            if (showShafts && sMat) {
                if (sMat.color && typeof sMat.color.setHex === 'function') {
                    sMat.color.setHex(isDungeon ? (dTheme ? dTheme.wallAccent : 0x39ff14) : 0xfef08a);
                }
                sMat.opacity = isDungeon ? 0.065 : Math.max(0.02, (0.38 - darkness) * 0.14);
            }
        }
        if (this.entityCache.streetLampCones) {
            const slc = this.entityCache.streetLampCones;
            const lampActive = !isDungeon && darkness > 0.12;
            if (slc.coneMesh) slc.coneMesh.visible = lampActive;
            if (slc.poolMesh) slc.poolMesh.visible = lampActive;
            if (slc.coneMat) slc.coneMat.opacity = lampActive ? Math.min(0.22, (darkness - 0.12) * 0.34) : 0;
            if (slc.poolMat) slc.poolMat.opacity = lampActive ? Math.min(0.38, (darkness - 0.12) * 0.56) : 0;
            if (slc.lampMat) slc.lampMat.emissiveIntensity = lampActive ? (0.85 + darkness * 1.15) : 0.4;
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
        const animOn = !(typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function' && window.PipSettings.get('animations') === false);
        const sig = this._computeStaticSignature(game);
        let staticChanged = false;
        if (sig !== this.lastStaticSig) {
            this.lastStaticSig = sig;
            this._buildStaticTerrain(game);
            staticChanged = true;
        } else {
            this._syncFogAndReveal(game);
        }

        if (this.neighborGroup) {
            const nSig = this._computeNeighborSignature(game);
            if (nSig !== this.lastNeighborSig) {
                this.lastNeighborSig = nSig;
                if (nSig) this._buildNeighborBorderStrip(game);
                else this._clearGroup(this.neighborGroup);
            }
        }

        this._syncDynamicEntities(game);
        if (staticChanged && this.renderer && typeof this.renderer.compile === 'function') {
            try { this.renderer.compile(this.scene, this.camera); } catch (_) {}
        }
        this._syncPathPreview(game, timeMs);
        this._syncWeatherParticles(weatherStatus, timeMs, st.currentBiome, (st.dungeonLevel || 0) > 0);
        this._updateAtmosphere(game, timePhase, weatherStatus);

        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = st.currentMap;
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const curSecCtx = {
            sx: st.sector ? Number(st.sector.x) : 0,
            sy: st.sector ? Number(st.sector.y) : 0,
            dl: st.dungeonLevel || 0,
            city: st.inCityHub || ''
        };
        if (this._lastSectorCtx &&
            this._lastSectorCtx.dl === 0 && curSecCtx.dl === 0 &&
            !this._lastSectorCtx.city && !curSecCtx.city) {
            const dsx = curSecCtx.sx - this._lastSectorCtx.sx;
            const dsy = curSecCtx.sy - this._lastSectorCtx.sy;
            if (Math.abs(dsx) + Math.abs(dsy) === 1) {
                this.orbit.targetX -= dsx * mw;
                this.orbit.targetZ -= dsy * mh;
                if (this.lastPlayerPos.x !== null) this.lastPlayerPos.x -= dsx * mw;
                if (this.lastPlayerPos.y !== null) this.lastPlayerPos.y -= dsy * mh;
                this._snapCameraOnNextSync = false;
            }
        }
        this._lastSectorCtx = curSecCtx;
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
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.tickAmbience === 'function') {
            const radBase = Math.min(0.6, (Number(st.rads) || 0) / 100);
            const stormBoost = (weatherStatus && weatherStatus.kind === 'radstorm') ? 0.5 : 0;
            let cloudBoost = 0;
            if (Array.isArray(st.radWolken)) {
                for (const rw of st.radWolken) {
                    if (!rw) continue;
                    const dist = Math.hypot((rw.x || 0) - st.player.x, (rw.y || 0) - st.player.y);
                    const rad = Number(rw.r || 3) + 2;
                    if (dist <= rad) cloudBoost = Math.max(cloudBoost, 1 - dist / (rad + 0.5));
                }
            }
            window.PipAudio.tickAmbience({
                radIntensity: Math.min(1, Math.max(radBase, stormBoost, cloudBoost)),
                weatherKind: weatherStatus ? weatherStatus.kind : 'clear',
                isNight: Boolean(weatherStatus && weatherStatus.isNight),
                inCityHub: Boolean(st.inCityHub),
                isDungeon,
                biome: st.currentBiome,
                nowMs: timeMs
            });
        }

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

        const pm = this._playerMotion || (this._playerMotion = { speed: 0, lastMovingMs: 0 });
        if (isMoving) {
            pm.speed = Math.min(1, pm.speed + (1 - pm.speed) * 0.38);
            pm.lastMovingMs = timeMs;
        } else {
            pm.speed = pm.speed > 0.025 ? pm.speed * 0.80 : 0;
        }
        const stride = isMoving ? 1 : pm.speed;
        const bob = stride > 0.02
            ? Math.abs(Math.sin(timeMs * 0.015)) * 0.07 * stride + Math.sin(timeMs * 0.003) * 0.015 * (1 - stride)
            : Math.sin(timeMs * 0.003) * 0.015;

        if (this.playerGroup) {
            this.playerGroup.position.set(wx, playerLift + bob, wz);
            this.playerGroup.rotation.y = -(st.player.rot || 0);
            if (this.playerGroup.userData.contactShadow) {
                this.playerGroup.userData.contactShadow.position.y = 0.025 - bob;
            }
            if (this.playerGroup.userData.legL && this.playerGroup.userData.legR) {
                const swing = stride > 0.02 ? Math.sin(timeMs * 0.02) * 0.55 * stride : 0;
                this.playerGroup.userData.legL.rotation.x = swing;
                this.playerGroup.userData.legR.rotation.x = -swing;
            }
            if (this.playerGroup.userData.armL && this.playerGroup.userData.armR) {
                const idleArm = Math.sin(timeMs * 0.0028) * 0.04;
                const moveArm = Math.sin(timeMs * 0.02) * 0.32 * stride;
                this.playerGroup.userData.armL.rotation.x = stride > 0.02
                    ? (-moveArm * stride + (-0.08 + idleArm) * (1 - stride))
                    : (-0.08 + idleArm);
                this.playerGroup.userData.armR.rotation.x = stride > 0.02
                    ? ((moveArm * 0.5) * stride + (-0.05 - idleArm * 0.6) * (1 - stride))
                    : (-0.05 - idleArm * 0.6);
            }
        }

        if (this.entityCache.companions.length) {
            const c = this.entityCache.companions[0];
            const hoverY = c.userData.isBot
                ? Math.sin(timeMs * 0.005) * 0.08
                : (stride > 0.02 ? Math.abs(Math.sin(timeMs * 0.015 + 0.8)) * 0.05 * stride : Math.sin(timeMs * 0.003 + 0.5) * 0.012);
            const compLift = this._sampleTerrainHeight(vx - 0.05, vy + 0.95, game);
            c.position.set(wx - 0.55, compLift + hoverY, wz + 0.45);
            c.rotation.y = -(st.player.rot || 0);
            if (c.userData.isBot) {
                c.rotation.x = stride > 0.02 ? (-0.14 * stride + Math.sin(timeMs * 0.0025) * 0.04 * (1 - stride)) : Math.sin(timeMs * 0.0025) * 0.04;
                if (c.userData.thruster) {
                    const ts = 0.92 + Math.sin(timeMs * 0.018) * 0.14;
                    c.userData.thruster.scale.set(ts, ts, 1);
                }
            } else {
                c.rotation.x = 0;
                if (c.userData.legL && c.userData.legR) {
                    const cSwing = stride > 0.02 ? Math.sin(timeMs * 0.02 + 0.7) * 0.50 * stride : 0;
                    c.userData.legL.rotation.x = cSwing;
                    c.userData.legR.rotation.x = -cSwing;
                }
                if (c.userData.armL && c.userData.armR) {
                    const ca = stride > 0.02 ? Math.sin(timeMs * 0.02 + 0.7) * 0.18 * stride : Math.sin(timeMs * 0.0026) * 0.035;
                    c.userData.armL.rotation.x = ca;
                    c.userData.armR.rotation.x = -ca * 0.6;
                }
                if (Array.isArray(c.userData.quadLegs)) {
                    const trotAmp = 0.46 * stride;
                    for (const ql of c.userData.quadLegs) {
                        ql.pivot.rotation.x = trotAmp > 0.01 ? Math.sin(timeMs * 0.022 + ql.phase) * trotAmp : 0;
                    }
                }
            }
            if (c.userData.tail) {
                c.userData.tail.rotation.y = Math.sin(timeMs * (stride > 0.25 ? 0.022 : 0.014)) * 0.45;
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
            const pRot = this.cameraPreset === 'fps' ? -(this.orbit?.yaw || 0) : (st.player.rot || 0);
            const wxEffects = (!isDungeon && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
                ? window.WorldWeather.getTacticalEffects(st)
                : null;
            const flashRangeMult = (wxEffects && Number.isFinite(wxEffects.flashlightRangeMult)) ? wxEffects.flashlightRangeMult : 1;
            const flSpec = (typeof window !== 'undefined' && window.FlashlightSystem && typeof window.FlashlightSystem.getSpec === 'function')
                ? window.FlashlightSystem.getSpec(st)
                : { spotDistance: 14, spotAngle: Math.PI / 3.4, coneLengthScale: 1, coneWidthScale: 1 };
            const uvActive3d = Boolean(typeof window !== 'undefined' && window.FlashlightSystem && window.FlashlightSystem.isUvActive && window.FlashlightSystem.isUvActive(st));
            if (this.flashlight.color && typeof this.flashlight.color.setHex === 'function') {
                this.flashlight.color.setHex(uvActive3d ? 0xc084fc : 0xfff5d6);
            }
            if (uvActive3d && (this.flashlight.intensity || 0) < 1.8) {
                this.flashlight.intensity = 1.8;
            }
            if (typeof this.flashlight.distance === 'number') {
                this.flashlight.distance = flSpec.spotDistance * flashRangeMult;
            }
            if (typeof this.flashlight.angle === 'number') {
                this.flashlight.angle = flSpec.spotAngle;
            }
            const targetLen = (flSpec.spotDistance * 0.45) * flashRangeMult;
            this.flashlight.position.set(wx, playerLift + 0.9, wz);
            this.flashTarget.position.set(wx + Math.sin(pRot) * targetLen, playerLift, wz - Math.cos(pRot) * targetLen);
            this.flashTarget.updateMatrixWorld();
            if (this.flashConeMesh) {
                const flashOn = this.flashlight.intensity > 0.05 && this.cameraPreset !== 'fps';
                this.flashConeMesh.visible = flashOn;
                if (this.flashConeMesh.material && this.flashConeMesh.material.color && typeof this.flashConeMesh.material.color.setHex === 'function') {
                    this.flashConeMesh.material.color.setHex(uvActive3d ? 0xc084fc : 0xfff3c4);
                }
                if (flashOn) {
                    this.flashConeMesh.position.set(wx, playerLift + 0.12, wz);
                    this.flashConeMesh.rotation.y = -pRot;
                    if (this.flashConeMesh.scale && typeof this.flashConeMesh.scale.set === 'function') {
                        this.flashConeMesh.scale.set(
                            flSpec.coneWidthScale * flashRangeMult,
                            1,
                            flSpec.coneLengthScale * flashRangeMult
                        );
                    }
                }
                if (this.flashVolCone) {
                    this.flashVolCone.visible = flashOn;
                    if (flashOn) {
                        this.flashVolCone.position.set(wx, playerLift + 0.85, wz);
                        this.flashVolCone.rotation.set(0.10, -pRot, 0);
                        if (this.flashVolCone.scale && typeof this.flashVolCone.scale.set === 'function') {
                            this.flashVolCone.scale.set(
                                flSpec.coneWidthScale * flashRangeMult,
                                flSpec.coneWidthScale * flashRangeMult,
                                flSpec.coneLengthScale * flashRangeMult
                            );
                        }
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
                if (w.hidden) continue;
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
            this.campLight.intensity = animOn ? computeCampFlickerIntensity(timeMs, 2.1, 0.3) : 2.1;
        }
        for (const sea of this.entityCache.sectorEventAnims) {
            if (sea.beacon) {
                sea.beacon.position.y = sea.baseY + Math.sin(timeMs * 0.0045 + sea.phase) * 0.08;
                sea.beacon.rotation.y = timeMs * 0.003 + sea.phase;
                if (sea.beacon.material && typeof sea.beacon.material.emissiveIntensity === 'number') {
                    sea.beacon.material.emissiveIntensity = 1.2 + Math.sin(timeMs * 0.009 + sea.phase) * 0.45;
                }
            }
            if (sea.rotor && animOn) {
                sea.rotor.rotation.y = Math.sin(timeMs * 0.0012 + sea.phase) * 0.14;
            }
            if (sea.ring) {
                const s = 1 + Math.sin(timeMs * 0.0055 + sea.phase) * 0.16;
                sea.ring.scale.set(s, s, 1);
                if (sea.ring.material) {
                    sea.ring.material.opacity = 0.48 + Math.sin(timeMs * 0.007 + sea.phase) * 0.26;
                }
            }
        }
        if (this._campDomeMesh && this._campDomeMesh.material) {
            const domeAlpha = computeCampDomeOpacity(this._lastDarkness || 0, weatherStatus?.kind || 'clear', timeMs);
            this._campDomeMesh.material.opacity = domeAlpha;
            if (this._campDomeRing && this._campDomeRing.material) {
                this._campDomeRing.material.opacity = Math.min(0.6, domeAlpha * 2.1);
            }
        }
        const pRot3d = st.player.rot || 0;
        const pDirX = Math.sin(pRot3d);
        const pDirZ = -Math.cos(pRot3d);
        const flBeamSpec = (typeof window !== 'undefined' && window.FlashlightSystem && typeof window.FlashlightSystem.getSpec === 'function')
            ? window.FlashlightSystem.getSpec(st)
            : { beamDist: 11, beamCos: Math.cos(Math.PI / 3.2) };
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
            const inBeam = dist <= (flBeamSpec.beamDist || 11) && (((-dx) * pDirX + (-dz) * pDirZ) / Math.max(0.1, dist)) >= (flBeamSpec.beamCos || Math.cos(Math.PI / 3.2));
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
        if (this.fireflyPts && this.fireflyPts.visible && this.fireflyPts.geometry?.attributes?.position) {
            this.fireflyPts.position.set(wx, 0, wz);
            const fArr = this.fireflyPts.geometry.attributes.position.array;
            for (let i = 0; i < fArr.length; i += 3) {
                fArr[i] += Math.sin(timeMs * 0.0018 + i) * 0.009;
                fArr[i + 1] = 0.4 + Math.abs(Math.sin(timeMs * 0.0022 + i * 0.7)) * 1.45;
                fArr[i + 2] += Math.cos(timeMs * 0.0016 + i * 1.3) * 0.009;
            }
            this.fireflyPts.geometry.attributes.position.needsUpdate = true;
            if (this.fireflyPts.material) {
                this.fireflyPts.material.opacity = 0.42 + Math.sin(timeMs * 0.0048) * 0.32;
            }
        }
        if (this.skyPatrolGroup) {
            this.skyPatrolGroup.visible = !isDungeon;
            if (!isDungeon) {
                const pt = timeMs * 0.00024;
                const px = wx + Math.sin(pt) * 16;
                const pz = wz + Math.sin(pt * 2.0) * 10;
                const nx = wx + Math.sin(pt + 0.02) * 16;
                const nz = wz + Math.sin((pt + 0.02) * 2.0) * 10;
                this.skyPatrolGroup.position.set(px, 11.8 + Math.sin(timeMs * 0.0015) * 0.45, pz);
                if (typeof this.skyPatrolGroup.lookAt === 'function') {
                    this.skyPatrolGroup.lookAt(nx, this.skyPatrolGroup.position.y, nz);
                }
                const sud = this.skyPatrolGroup.userData || {};
                if (sud.rotorL) sud.rotorL.rotation.y = timeMs * 0.032;
                if (sud.rotorR) sud.rotorR.rotation.y = -timeMs * 0.032;
                const blink = Math.sin(timeMs * 0.012) > 0.25;
                if (sud.strobeRed) sud.strobeRed.visible = blink;
                if (sud.strobeGrn) sud.strobeGrn.visible = !blink;
                if (sud.searchCone) {
                    sud.searchCone.rotation.z = Math.sin(timeMs * 0.0018) * 0.28;
                    if (sud.searchCone.material) {
                        sud.searchCone.material.opacity = (this._lastDarkness || 0) > 0.25 ? 0.11 : 0.035;
                    }
                }
            }
        }
        if (this.sonarPulse && this.fxGroup) {
            const sp = this.sonarPulse;
            sp.life -= 0.018;
            sp.radius = 0.5 + (1 - Math.max(0, sp.life)) * 20;
            if (sp.ring) {
                sp.ring.scale.set(sp.radius, sp.radius, 1);
                if (sp.ring.material) sp.ring.material.opacity = Math.max(0, sp.life * 0.85);
            }
            if (sp.dome) {
                sp.dome.scale.setScalar(sp.radius);
                if (sp.dome.material) sp.dome.material.opacity = Math.max(0, sp.life * 0.14);
            }
            if (Array.isArray(sp.targets)) {
                for (const tg of sp.targets) {
                    if (!tg.pinged && sp.radius >= tg.dist) {
                        tg.pinged = true;
                        const pillar = new THREE.Mesh(
                            new THREE.CylinderGeometry(0.05, 0.14, 2.8, 8),
                            new THREE.MeshBasicMaterial({ color: tg.col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
                        );
                        pillar.position.set(tg.x, tg.y + 1.45, tg.z);
                        this.fxGroup.add(pillar);
                        if (!this.entityCache.sonarPillars) this.entityCache.sonarPillars = [];
                        this.entityCache.sonarPillars.push({ mesh: pillar, life: 1.0 });
                    }
                }
            }
            if (sp.life <= 0) {
                if (sp.ring) this.fxGroup.remove(sp.ring);
                if (sp.dome) this.fxGroup.remove(sp.dome);
                this.sonarPulse = null;
            }
        }
        if (Array.isArray(this.entityCache.sonarPillars) && this.entityCache.sonarPillars.length && this.fxGroup) {
            for (let i = this.entityCache.sonarPillars.length - 1; i >= 0; i--) {
                const pl = this.entityCache.sonarPillars[i];
                pl.life -= 0.016;
                pl.mesh.scale.set(1 + (1 - pl.life) * 0.4, Math.max(0.1, pl.life), 1 + (1 - pl.life) * 0.4);
                if (pl.mesh.material) pl.mesh.material.opacity = Math.max(0, pl.life * 0.82);
                if (pl.life <= 0) {
                    this.fxGroup.remove(pl.mesh);
                    this.entityCache.sonarPillars.splice(i, 1);
                }
            }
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
        if (this.entityCache.terrainFxRings && this.entityCache.terrainFxRings.length && this.fxGroup) {
            for (let i = this.entityCache.terrainFxRings.length - 1; i >= 0; i--) {
                const tr = this.entityCache.terrainFxRings[i];
                tr.life -= 0.045;
                const sc = 1 + (1 - tr.life) * (tr.maxScale || 3.2);
                tr.mesh.scale.set(sc, sc, 1);
                if (tr.mesh.material) tr.mesh.material.opacity = Math.max(0, tr.life * 0.85);
                if (tr.life <= 0) {
                    this.fxGroup.remove(tr.mesh);
                    this.entityCache.terrainFxRings.splice(i, 1);
                }
            }
        }
        if (this.entityCache.terrainFxParticles && this.entityCache.terrainFxParticles.length && this.fxGroup) {
            for (let i = this.entityCache.terrainFxParticles.length - 1; i >= 0; i--) {
                const tp = this.entityCache.terrainFxParticles[i];
                tp.life -= 0.04;
                tp.mesh.position.x += tp.vx;
                tp.mesh.position.y += tp.vy;
                tp.mesh.position.z += tp.vz;
                tp.vy -= 0.003;
                if (tp.mesh.material) tp.mesh.material.opacity = Math.max(0, tp.life);
                if (tp.life <= 0) {
                    this.fxGroup.remove(tp.mesh);
                    this.entityCache.terrainFxParticles.splice(i, 1);
                }
            }
        }
        if (this.entityCache.lightningBolts && this.entityCache.lightningBolts.length && this.fxGroup) {
            for (let i = this.entityCache.lightningBolts.length - 1; i >= 0; i--) {
                const lb = this.entityCache.lightningBolts[i];
                lb.life -= 0.14;
                if (lb.line?.material) lb.line.material.opacity = Math.max(0, lb.life);
                if (lb.flash?.material) lb.flash.material.opacity = Math.max(0, lb.life * 0.85);
                if (lb.life <= 0) {
                    if (lb.line) this.fxGroup.remove(lb.line);
                    if (lb.flash) this.fxGroup.remove(lb.flash);
                    this.entityCache.lightningBolts.splice(i, 1);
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
        } else {
            this.dialogCam.blend = Math.max(0, this.dialogCam.blend - 0.12);
        }

        const camPose = computeSectorCameraPose({
            preset: this.cameraPreset,
            baseYaw: this.orbit.yaw,
            basePitch: this.orbit.pitch,
            baseDistance: this.orbit.distance,
            playerRot: st.player.rot || 0,
            manualDragging: this.pointer.dragging,
            lastManualOrbitMs: this._lastManualOrbitMs,
            nowMs: timeMs,
            wantDialogCam,
            dialogBlend: this.dialogCam.blend,
            dialogYaw: camYaw
        });
        this.orbit.yaw = camPose.yaw;
        camPitch = camPose.pitch;
        camDist = camPose.distance;

        if (this._snapCameraOnNextSync || Math.hypot(camTargetX - this.orbit.targetX, camTargetZ - this.orbit.targetZ) > 16) {
            this._snapCameraOnNextSync = false;
            this.orbit.targetX = camTargetX;
            this.orbit.targetZ = camTargetZ;
        } else {
            const camDamp = isMoving ? 0.16 : 0.11;
            this.orbit.targetX += (camTargetX - this.orbit.targetX) * camDamp;
            this.orbit.targetZ += (camTargetZ - this.orbit.targetZ) * camDamp;
        }
        if (this.cameraPreset === 'fps') {
            if (this.playerGroup) this.playerGroup.visible = false;
            const bob = Math.sin(timeMs * 0.015) * 0.036 * stride;
            const eyeY = playerLift + 1.54 + bob;
            this.orbit.targetX = wx;
            this.orbit.targetZ = wz;
            const yaw = this.orbit.yaw;
            const pitch = Math.max(-1.32, Math.min(0.85, this._fpsPitch || 0));
            const cosP = Math.cos(pitch);
            const dirX = -Math.sin(yaw) * cosP;
            const dirY = Math.sin(pitch);
            const dirZ = -Math.cos(yaw) * cosP;
            this.camera.position.set(wx, eyeY, wz);
            this.camera.lookAt(wx + dirX * 10, eyeY + dirY * 10, wz + dirZ * 10);
            if (this.fpsLegsGroup) {
                this.fpsLegsGroup.visible = true;
                this._syncFpsLegsModel(st);
                this.fpsLegsGroup.position.set(wx + Math.sin(yaw) * 0.14, playerLift, wz + Math.cos(yaw) * 0.14);
                this.fpsLegsGroup.rotation.y = yaw;
                const legSwing = Math.sin(timeMs * 0.015) * 0.42 * stride;
                if (this.fpsLegsGroup.userData.legL) this.fpsLegsGroup.userData.legL.rotation.x = legSwing;
                if (this.fpsLegsGroup.userData.legR) this.fpsLegsGroup.userData.legR.rotation.x = -legSwing;
            }
            if (this.fpsWeaponGroup) {
                this.fpsWeaponGroup.visible = true;
                this._syncFpsWeaponModel(st);
                this._fpsRecoil = Math.max(0, (this._fpsRecoil || 0) * 0.80);
                const swayX = Math.cos(timeMs * 0.0075) * 0.011 * (0.2 + stride);
                const swayY = Math.abs(Math.sin(timeMs * 0.015)) * 0.012 * (0.15 + stride);
                this.fpsWeaponGroup.position.set(
                    swayX,
                    -0.22 - swayY + this._fpsRecoil * 0.032,
                    -0.38 + this._fpsRecoil * 0.075
                );
                this.fpsWeaponGroup.rotation.set(this._fpsRecoil * 0.24, swayX * 0.5, -swayX * 0.6);
                if (this._fpsMuzzleFlash) {
                    const fScale = Math.max(0, (this._fpsRecoil - 0.15) * 1.4);
                    this._fpsMuzzleFlash.visible = fScale > 0.02;
                    if (fScale > 0.02) this._fpsMuzzleFlash.scale.setScalar(fScale);
                }
            }
            this._syncFpsOrientationGate();
            this._updateFpsAimHud(st, wx, eyeY, wz, dirX, dirY, dirZ, timeMs);
        } else {
            if (this.playerGroup) this.playerGroup.visible = true;
            if (this.fpsWeaponGroup) this.fpsWeaponGroup.visible = false;
            if (this.fpsLegsGroup) this.fpsLegsGroup.visible = false;
            const effYaw = camPose.effYaw;
            const horiz = Math.cos(camPitch) * camDist;
            const vert = Math.sin(camPitch) * camDist;
            this.camera.position.set(
                this.orbit.targetX + Math.sin(effYaw) * horiz,
                playerLift + vert,
                this.orbit.targetZ + Math.cos(effYaw) * horiz
            );
            this.camera.lookAt(this.orbit.targetX, playerLift + camPose.targetLift, this.orbit.targetZ);
        }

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
                        if (d2 < 225) cands.push({ x: sl.x, y: sl.y, z: sl.z, d2, col: 0xfef08a, baseInt: 2.8, dist: 10.5 });
                    }
                }
                if (isDungeon && Array.isArray(this.entityCache.dungeonFlames)) {
                    for (const df of this.entityCache.dungeonFlames) {
                        const fx = df.mesh?.position?.x ?? 0;
                        const fz = df.mesh?.position?.z ?? 0;
                        const d2 = (fx - wx) * (fx - wx) + (fz - wz) * (fz - wz);
                        if (d2 < 196) cands.push({ x: fx, y: (df.baseY ?? 0.5) + 0.3, z: fz, d2, col: 0xf97316, baseInt: 2.3, dist: 7.2 });
                    }
                }
                if (cands.length > 1) cands.sort((a, b) => a.d2 - b.d2);
                for (let k = 0; k < this.localLightPool.length; k++) {
                    const pl = this.localLightPool[k];
                    const c = cands[k];
                    if (c) {
                        if (pl.color && typeof pl.color.setHex === 'function') pl.color.setHex(c.col);
                        if (pl.position && typeof pl.position.set === 'function') pl.position.set(c.x, c.y, c.z);
                        if (typeof pl.distance === 'number' && c.dist) pl.distance = c.dist;
                        pl.intensity = animOn ? computeCampFlickerIntensity(timeMs, c.baseInt, k * 2.1) : c.baseInt;
                    } else {
                        pl.intensity = 0;
                    }
                }
            }
        }
        this._syncCompassHud(game);
        const lodStats = applySectorLodAndCulling(this.staticGroup, wx, wz, this.qualityTier);
        if (this.perfMonitor) {
            this.perfMonitor.culledPois = lodStats.culled;
            this.perfMonitor.lodTrimmedDetails = lodStats.trimmed;
        }
        const renderStart = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        if (this.bloomComposer) {
            if (typeof this.bloomComposer.setEnvFx === 'function') {
                const wxK = String(weatherStatus?.kind || 'clear');
                const bStr = String(st?.currentBiome || '');
                const rainGlass = isDungeon ? 0.0 : (wxK === 'rain' ? 1.0 : (wxK === 'radstorm' ? 0.45 : 0.0));
                const maxRad = Math.max(100, Number(st?.maxRad || 100));
                const radRatio = Math.min(1, (Number(st?.rads || st?.rad || 0) / maxRad) * 0.85 + (wxK === 'radstorm' ? 0.35 : 0.0) + (bStr === 'glowing_sea' ? 0.18 : 0.0));
                const isHot = !isDungeon && (bStr === 'desert' || bStr === 'crater' || bStr === 'ash' || bStr === 'volcano') && (this._lastDarkness || 0) < 0.35;
                const heatHaze = isHot ? 0.85 : (wxK === 'sandstorm' ? 0.65 : 0.0);
                this.bloomComposer.setEnvFx({
                    time: timeMs * 0.001,
                    rainGlass,
                    radLevel: radRatio,
                    heatHaze,
                    anamorphic: isDungeon || (this._lastDarkness || 0) > 0.25 ? 0.72 : 0.48
                });
            }
            this.bloomComposer.render();
        } else {
            this.renderer.render(this.scene, this.camera);
        }
        const renderEnd = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        const renderMs = Math.max(0, renderEnd - renderStart);
        this._recordPerfFrame(renderEnd, null, {
            renderMs,
            hidden: typeof document !== 'undefined' && Boolean(document.hidden)
        });
        this._drawMinimapRadar(game, timeMs);
        return true;
    }

    _spawnOverworldLightningBolt(colorHex = 0xe0f2fe) {
        if (!this.fxGroup) return false;
        if (!this.entityCache.lightningBolts) this.entityCache.lightningBolts = [];
        if (this.entityCache.lightningBolts.length >= 4) return false;
        const cx = this.orbit?.targetX || 0;
        const cz = this.orbit?.targetZ || 0;
        const ang = Math.random() * Math.PI * 2;
        const dist = 7 + Math.random() * 11;
        const gx = cx + Math.cos(ang) * dist;
        const gz = cz + Math.sin(ang) * dist;
        const pts = [];
        const segs = 8;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const jitter = i === 0 || i === segs ? 0 : (1 - t * 0.4) * 1.15;
            pts.push(new THREE.Vector3(
                gx + (Math.random() - 0.5) * jitter,
                16 * (1 - t),
                gz + (Math.random() - 0.5) * jitter
            ));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({
            color: colorHex,
            transparent: true,
            opacity: 0.98,
            blending: THREE.AdditiveBlending
        }));
        const flash = new THREE.Mesh(
            new THREE.RingGeometry(0.3, 1.4, 16),
            new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        flash.rotation.x = -Math.PI / 2;
        flash.position.set(gx, 0.14, gz);
        this.fxGroup.add(line, flash);
        this.entityCache.lightningBolts.push({ line, flash, life: 1.0 });
        return true;
    }

    focusEncounter(tx, ty) {
        this.dialogCam.active = true;
        this.dialogCam.targetTx = Number.isFinite(tx) ? tx : null;
        this.dialogCam.targetTy = Number.isFinite(ty) ? ty : null;
        return true;
    }

    triggerTerrainEventFx(tx, ty, kind = 'buried_cache') {
        if (!this.fxGroup || typeof Game === 'undefined' || !Game.state) return false;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const wx = Number(tx) - mw / 2 + 0.5;
        const wz = Number(ty) - mh / 2 + 0.5;
        const baseY = this._sampleTerrainHeight(Number(tx) + 0.5, Number(ty) + 0.5, Game) + 0.12;
        const colMap = {
            toxic_barrel: 0x84cc16,
            buried_cache: 0xfacc15,
            scrap_car: 0xfbbf24,
            radio_tower: 0x22d3ee,
            plasma_relay: 0x38bdf8,
            biolum_spores: 0x22d3ee,
            wild_campfire: 0xf97316,
            power_generator: 0xfacc15,
            energy_cache: 0x38bdf8,
            sluice_valve: 0x22d3ee,
            sluice_depot: 0x34d399,
            signal_relay: 0xa855f7,
            signal_cache: 0xfde047,
            dungeon_switch: 0x39ff14
        };
        const col = colMap[kind] || 0x39ff14;
        if (!this.entityCache.terrainFxRings) this.entityCache.terrainFxRings = [];
        if (!this.entityCache.terrainFxParticles) this.entityCache.terrainFxParticles = [];

        const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.18, 0.30, 22),
            new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(wx, baseY, wz);
        this.fxGroup.add(ring);
        this.entityCache.terrainFxRings.push({
            mesh: ring,
            life: 1.0,
            maxScale: (kind === 'toxic_barrel' || kind === 'plasma_relay') ? 4.4 : 2.8
        });

        const count = kind === 'toxic_barrel' ? 14 : 9;
        for (let i = 0; i < count; i++) {
            const p = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.06, 0),
                new THREE.MeshBasicMaterial({ color: (kind === 'buried_cache' && i % 2 === 0) ? 0x78350f : col, transparent: true, opacity: 0.95 })
            );
            p.position.set(wx, baseY + 0.1, wz);
            const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
            const spd = (kind === 'toxic_barrel' ? 0.08 : 0.05) * (0.7 + Math.random() * 0.6);
            this.fxGroup.add(p);
            this.entityCache.terrainFxParticles.push({
                mesh: p,
                vx: Math.cos(ang) * spd,
                vy: 0.05 + Math.random() * 0.05,
                vz: Math.sin(ang) * spd,
                life: 1.0
            });
        }
        return true;
    }

    clearEncounterFocus() {
        this.dialogCam.active = false;
        this.dialogCam.targetTx = null;
        this.dialogCam.targetTy = null;
        return true;
    }

    triggerSonarPulse() {
        if (!this.fxGroup || !this.mounted) return false;
        if (this.sonarPulse) {
            if (this.sonarPulse.ring) this.fxGroup.remove(this.sonarPulse.ring);
            if (this.sonarPulse.dome) this.fxGroup.remove(this.sonarPulse.dome);
            this.sonarPulse = null;
        }
        const st = (typeof Game !== 'undefined' && Game.state) ? Game.state : null;
        const mw = (typeof Game !== 'undefined' && Game.MAP_W) || 50;
        const mh = (typeof Game !== 'undefined' && Game.MAP_H) || 50;
        const px = st?.player ? (st.player.x - mw / 2 + 0.5) : (this.orbit?.targetX || 0);
        const pz = st?.player ? (st.player.y - mh / 2 + 0.5) : (this.orbit?.targetZ || 0);
        const py = (st?.player && typeof Game !== 'undefined') ? this._sampleTerrainHeight(st.player.x + 0.5, st.player.y + 0.5, Game) : 0;

        const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.75, 1.15, 36),
            new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(px, py + 0.16, pz);
        this.fxGroup.add(ring);

        const dome = new THREE.Mesh(
            new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
            new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.14, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        dome.position.set(px, py + 0.05, pz);
        this.fxGroup.add(dome);

        const targets = [];
        let enemyHits = 0;
        let poiHits = 0;
        if (Array.isArray(this.entityCache.monsters)) {
            for (const mo of this.entityCache.monsters) {
                const mx = Number.isFinite(mo.curX) ? mo.curX : mo.x;
                const mz = Number.isFinite(mo.curZ) ? mo.curZ : mo.z;
                const d = Math.hypot(mx - px, mz - pz);
                if (d <= 20) {
                    targets.push({ x: mx, y: mo.curY ?? mo.baseY ?? 0, z: mz, dist: d, col: 0xef4444, pinged: false });
                    enemyHits++;
                }
            }
        }
        if (Array.isArray(this.entityCache.interactiveProps)) {
            for (const ip of this.entityCache.interactiveProps) {
                if (!ip || !ip.position) continue;
                const d = Math.hypot(ip.position.x - px, ip.position.z - pz);
                if (d <= 20) {
                    targets.push({ x: ip.position.x, y: ip.position.y, z: ip.position.z, dist: d, col: 0xfacc15, pinged: false });
                    poiHits++;
                }
            }
        }
        this.sonarPulse = { ring, dome, targets, radius: 0.5, life: 1.0 };
        if (this.bloomComposer && typeof this.bloomComposer.triggerFlash === 'function') {
            this.bloomComposer.triggerFlash(0x39ff14, 0.16);
        }
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('vats_open');
        }
        if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
            UI.log(`📡 PIP-SONAR: ${enemyHits} Feindsignatur(en) & ${poiHits} Fundort(e) im 20m-Sektor erfasst.`, 'text-cyan-300');
        }
        return true;
    }

    _getFpsWeaponInfo(st) {
        const rawWpn = st?.equip?.weapon;
        let wpn = (typeof Combat !== 'undefined' && typeof Combat.getSafeWeapon === 'function')
            ? Combat.getSafeWeapon()
            : (typeof rawWpn === 'string' ? { id: rawWpn } : (rawWpn || { id: 'fists', name: 'Fäuste', baseDmg: 2 }));
        if (typeof wpn === 'string') wpn = { id: wpn };
        const wId = String(wpn.id || 'fists').toLowerCase();
        const dbItem = (typeof Game !== 'undefined' && Game.items && Game.items[wId]) || {};
        const stats = (typeof Combat !== 'undefined' && typeof Combat.getWeaponStats === 'function')
            ? Combat.getWeaponStats(wpn)
            : { dmg: wpn.dmg || dbItem.baseDmg || 5, ammoType: dbItem.ammoType || null, ammoCost: dbItem.ammoCost || 1 };
        const cls = (typeof window !== 'undefined' && window.VatsSystem && typeof window.VatsSystem.getWeaponClass === 'function')
            ? window.VatsSystem.getWeaponClass(wpn)
            : { archetype: stats.ammoType ? 'pistol' : 'melee', isRanged: Boolean(stats.ammoType) };
        const kind = cls.archetype === 'plasma' ? 'plasma'
            : (cls.archetype === 'laser' ? 'laser'
                : (!cls.isRanged ? 'melee'
                    : (wId.includes('flamer') || wId.includes('flame') ? 'flame'
                        : (wId.includes('emp') || wId.includes('tesla') || wId.includes('gauss') || wId.includes('railgun') ? 'emp' : 'gun'))));
        const range = (typeof Combat !== 'undefined' && typeof Combat.getWeaponRange === 'function')
            ? Combat.getWeaponRange(wpn)
            : (cls.isRanged ? 6 : 1);
        return {
            wpn,
            wId,
            name: wpn.name || dbItem.name || wId,
            kind,
            isRanged: Boolean(cls.isRanged),
            dmg: Number(stats.dmg) || 5,
            ammoType: stats.ammoType || null,
            ammoCost: Number(stats.ammoCost) || 1,
            range
        };
    }

    _syncFpsLegsModel(st) {
        if (!this.fpsLegsGroup) return;
        const armorObj = st?.equip?.armor;
        const armorId = typeof armorObj === 'string' ? armorObj : (armorObj?.id || 'vault_suit');
        if (this._fpsLegsSig === armorId) return;
        this._fpsLegsSig = armorId;
        while (this.fpsLegsGroup.children.length > 0) {
            this.fpsLegsGroup.remove(this.fpsLegsGroup.children[0]);
        }

        const ac = getArmorColors(armorObj);
        const legMat = new THREE.MeshStandardMaterial({ color: ac.pants || 0x1e3a8a, roughness: 0.72, metalness: 0.15 });
        const trimMat = new THREE.MeshStandardMaterial({ color: ac.trim || 0x475569, roughness: 0.45, metalness: 0.5 });
        const bootMat = new THREE.MeshStandardMaterial({ color: ac.boot || 0x1e1b18, roughness: 0.85, metalness: 0.12 });

        const waist = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.16, 0.24), trimMat);
        waist.position.set(0, 0.88, 0);
        this.fpsLegsGroup.add(waist);

        const makeLeg = (sx) => {
            const pivot = new THREE.Group();
            pivot.position.set(sx * 0.12, 0.82, 0);
            const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.42, 0.16), legMat);
            thigh.position.set(0, -0.22, 0);
            pivot.add(thigh);
            const knee = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.18), trimMat);
            knee.position.set(0, -0.44, -0.02);
            pivot.add(knee);
            const shin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.15), legMat);
            shin.position.set(0, -0.62, 0);
            pivot.add(shin);
            const boot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.28), bootMat);
            boot.position.set(0, -0.76, -0.06);
            pivot.add(boot);
            return pivot;
        };

        const legL = makeLeg(-1);
        const legR = makeLeg(1);
        this.fpsLegsGroup.add(legL, legR);
        this.fpsLegsGroup.userData.legL = legL;
        this.fpsLegsGroup.userData.legR = legR;
    }

    _syncFpsWeaponModel(st) {
        if (!this.fpsWeaponGroup) return;
        const wInfo = this._getFpsWeaponInfo(st);
        const wpn = wInfo.wId;
        const kind = wInfo.kind;
        const armorObj = st?.equip?.armor;
        const armorId = typeof armorObj === 'string' ? armorObj : (armorObj?.id || 'vault_suit');
        const sig = `${wpn}|${kind}|${armorId}`;
        if (this._fpsWeaponSig === sig) return;
        this._fpsWeaponSig = sig;
        while (this.fpsWeaponGroup.children.length > 0) {
            this.fpsWeaponGroup.remove(this.fpsWeaponGroup.children[0]);
        }
        this._fpsMuzzleFlash = null;

        const ac = getArmorColors(armorObj);
        const armMat = new THREE.MeshStandardMaterial({ color: ac.suit || 0x1d4ed8, roughness: 0.72, metalness: 0.22 });
        const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9a077, roughness: 0.78, metalness: 0.05 });
        const cuffMat = new THREE.MeshStandardMaterial({ color: ac.trim || 0x334155, roughness: 0.42, metalness: 0.62 });
        const ledMat = new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 });
        const gunMetal = new THREE.MeshStandardMaterial({ color: 0x262f3b, roughness: 0.34, metalness: 0.85 });
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.78, metalness: 0.1 });

        const addPipBoyArm = (lx, ly, lz, rotY = 0.32, rotX = 0.14) => {
            const leftArm = new THREE.Group();
            leftArm.position.set(lx, ly, lz);
            leftArm.rotation.set(rotX, rotY, -0.18);
            const lForearm = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.09, 0.30), armMat);
            lForearm.position.set(0, 0, 0.10);
            leftArm.add(lForearm);
            const pipBody = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.11, 0.10), cuffMat);
            pipBody.position.set(0, 0.005, 0.01);
            leftArm.add(pipBody);
            const pipScreen = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.065, 0.065), ledMat);
            pipScreen.position.set(0.054, 0.018, 0.01);
            leftArm.add(pipScreen);
            const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.082, 0.09), skinMat);
            lHand.position.set(0, 0.005, -0.075);
            leftArm.add(lHand);
            this.fpsWeaponGroup.add(leftArm);
            return leftArm;
        };

        const addRightArm = (rx, ry, rz, rotY = -0.16, rotX = 0.08) => {
            const rightArm = new THREE.Group();
            rightArm.position.set(rx, ry, rz);
            rightArm.rotation.set(rotX, rotY, 0.12);
            const rForearm = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.09, 0.30), armMat);
            rForearm.position.set(0, 0, 0.12);
            rightArm.add(rForearm);
            const rCuff = new THREE.Mesh(new THREE.BoxGeometry(0.106, 0.10, 0.05), cuffMat);
            rCuff.position.set(0, 0, 0.02);
            rightArm.add(rCuff);
            const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.084, 0.09), skinMat);
            rHand.position.set(0, 0.005, -0.055);
            rightArm.add(rHand);
            this.fpsWeaponGroup.add(rightArm);
            return rightArm;
        };

        // Unbewaffnet: beide Fäuste + linker Pip-Boy im Blickfeld (Fallout-Kampfhaltung)
        if (kind === 'melee' && wpn === 'fists') {
            addPipBoyArm(-0.22, -0.01, -0.02, 0.24, 0.22);
            addRightArm(0.22, -0.03, 0.0, -0.24, 0.18);
            return;
        }

        // Nahkampfwaffe: rechte Hand führt Klinge/Hammer, linke Hand mit Pip-Boy sichtbar
        if (kind === 'melee') {
            addPipBoyArm(-0.25, -0.06, 0.02, 0.38, 0.18);
            const rightArm = addRightArm(0.22, -0.04, 0.04, -0.14, 0.10);
            const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, 0.18, 8), woodMat);
            hilt.position.set(0, 0.02, -0.06);
            hilt.rotation.x = 0.32;
            rightArm.add(hilt);
            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.36, 0.055), new THREE.MeshStandardMaterial({
                color: 0xdbeafe, roughness: 0.20, metalness: 0.92
            }));
            blade.position.set(0, 0.22, -0.14);
            blade.rotation.x = -0.32;
            rightArm.add(blade);
            return;
        }

        // Fernkampfwaffe (Ein- oder Zweihand + linker Pip-Boy-Unterarm)
        const isTwoHanded = wpn.includes('rifle') || wpn.includes('shotgun') || wpn.includes('carbine') || wpn.includes('gauss') || wpn.includes('minigun') || wpn.includes('flamer') || wpn.includes('lmg') || wpn.includes('smg');
        if (isTwoHanded) {
            addPipBoyArm(-0.08, -0.06, -0.16, 0.56, 0.12);
        } else {
            addPipBoyArm(-0.24, -0.07, 0.02, 0.38, 0.14);
        }

        const gunHolder = new THREE.Group();
        gunHolder.position.set(0.21, -0.01, -0.04);
        this.fpsWeaponGroup.add(gunHolder);

        const rightArm = new THREE.Group();
        rightArm.position.set(0.02, -0.07, 0.08);
        rightArm.rotation.set(0.14, -0.12, 0.08);
        const rForearm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.085, 0.28), armMat);
        rForearm.position.set(0, 0, 0.13);
        rightArm.add(rForearm);
        const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.08, 0.085), skinMat);
        rHand.position.set(-0.01, 0.02, -0.02);
        rightArm.add(rHand);
        gunHolder.add(rightArm);

        const accentHex = kind === 'laser' ? 0xef4444
            : (kind === 'plasma' ? 0x22c55e
                : (kind === 'emp' ? 0x38bdf8
                    : (kind === 'flame' ? 0xf97316 : 0xfacc15)));
        const bodyLen = isTwoHanded ? 0.44 : 0.30;
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.10, bodyLen), gunMetal);
        body.position.set(0.0, 0.0, -bodyLen * 0.35);
        gunHolder.add(body);

        const grip = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.11, 0.072), woodMat);
        grip.position.set(0.0, -0.075, 0.03);
        grip.rotation.x = 0.24;
        gunHolder.add(grip);

        const barrelLen = isTwoHanded ? 0.38 : 0.24;
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, barrelLen, 10), gunMetal);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0.0, 0.026, -bodyLen * 0.65 - barrelLen * 0.45);
        gunHolder.add(barrel);

        const coil = new THREE.Mesh(
            new THREE.BoxGeometry(0.080, 0.040, isTwoHanded ? 0.22 : 0.15),
            new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.5, roughness: 0.25 })
        );
        coil.position.set(0.0, 0.036, -bodyLen * 0.50);
        gunHolder.add(coil);

        const sight = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.024, 0.024), ledMat);
        sight.position.set(0.0, 0.064, -bodyLen * 0.72);
        gunHolder.add(sight);

        const flash = new THREE.Mesh(
            new THREE.SphereGeometry(0.065, 8, 8),
            new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        flash.position.set(0.0, 0.026, -bodyLen * 0.65 - barrelLen * 0.95);
        flash.visible = false;
        gunHolder.add(flash);
        this._fpsMuzzleFlash = flash;
    }

    _hasFpsTileLineOfSight(wx, wz, tx, tz, game) {
        if (!game || !game.state || !Array.isArray(game.state.map)) return true;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = game.state.map;
        const dist = Math.hypot(tx - wx, tz - wz);
        const steps = Math.max(2, Math.ceil(dist * 2.5));
        for (let i = 1; i < steps; i++) {
            const t = i / steps;
            const gx = Math.floor(wx + (tx - wx) * t + mw / 2);
            const gy = Math.floor(wz + (tz - wz) * t + mh / 2);
            const row = map[gy];
            const ch = row && row[gx];
            if (ch === '#' || ch === 'U' || ch === '^' || ch === '|') return false;
        }
        return true;
    }

    _findFpsAimTarget(st, wx, eyeY, wz, dirX, dirY, dirZ, maxRange = 22) {
        const game = typeof Game !== 'undefined' ? Game : null;
        let best = null;
        let bestDist = maxRange;

        if (Array.isArray(this.entityCache?.monsters)) {
            for (const mo of this.entityCache.monsters) {
                const mx = Number.isFinite(mo.curX) ? mo.curX : mo.x;
                const mz = Number.isFinite(mo.curZ) ? mo.curZ : mo.z;
                const my = (Number.isFinite(mo.curY) ? mo.curY : (mo.baseY || 0)) + 0.85;
                const vx = mx - wx;
                const vy = my - eyeY;
                const vz = mz - wz;
                const proj = vx * dirX + vy * dirY + vz * dirZ;
                if (proj <= 0.35 || proj >= bestDist) continue;
                const px = wx + dirX * proj;
                const py = eyeY + dirY * proj;
                const pz = wz + dirZ * proj;
                const perpHoriz = Math.hypot(mx - px, mz - pz);
                const perpVert = Math.abs(my - py);
                if (perpHoriz <= 0.82 && perpVert <= 1.25) {
                    if (!this._hasFpsTileLineOfSight(wx, wz, mx, mz, game)) continue;
                    const mInfo = Array.isArray(st?.monsters)
                        ? st.monsters.find(e => e && ((Number.isFinite(mo.tileX) && e.x === mo.tileX && e.y === mo.tileY) || (Math.abs((e.x - (game?.MAP_W || 50) / 2 + 0.5) - mo.x) < 0.1 && Math.abs((e.y - (game?.MAP_H || 50) / 2 + 0.5) - mo.z) < 0.1)))
                        : null;
                    if (!mInfo || (mInfo.hp ?? 1) <= 0) continue;
                    bestDist = proj;
                    best = {
                        kind: 'monster',
                        cacheEntry: mo,
                        monster: mInfo,
                        dist: proj,
                        hitX: mx,
                        hitY: my + (perpVert < 0.35 ? 0.35 : 0),
                        hitZ: mz,
                        headshot: py > my + 0.22
                    };
                }
            }
        }
        return best;
    }

    _spawnFpsTracer(x0, y0, z0, x1, y1, z1, hexColor) {
        if (!this.fxGroup || typeof THREE === 'undefined') return;
        const pts = [new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)];
        const geom = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({ color: hexColor, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending });
        const line = new THREE.Line(geom, mat);
        this.fxGroup.add(line);
        const flash = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 8, 8),
            new THREE.MeshBasicMaterial({ color: hexColor, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        flash.position.set(x1, y1, z1);
        this.fxGroup.add(flash);
        this.entityCache.lightningBolts.push({ line, flash, life: 1.0 });
    }

    _updateFpsAimHud(st, wx, eyeY, wz, dirX, dirY, dirZ, timeMs) {
        if (typeof document === 'undefined') return;
        const hud = document.getElementById('world3d-fps-hud');
        if (!hud || hud.classList.contains('hidden')) return;

        const wInfo = this._getFpsWeaponInfo(st);
        const ammoEl = document.getElementById('world3d-fps-ammo');
        if (ammoEl) {
            let ammoTxt = 'NAHKAMPF';
            if (wInfo.ammoType && wInfo.wId !== 'alien_blaster') {
                const inv = Array.isArray(st?.inventory) ? st.inventory : [];
                const cnt = inv.reduce((sum, it) => sum + (it && it.id === wInfo.ammoType ? (Number(it.count) || 0) : 0), 0);
                ammoTxt = `${cnt} SCHUSS`;
            } else if (wInfo.isRanged) {
                ammoTxt = '∞ ENERGIE';
            }
            ammoEl.textContent = `🔫 ${wInfo.name} · ${ammoTxt}`;
        }

        const maxR = Math.max(2.6, Math.min(24, (wInfo.range || 6) * 2.4));
        const aim = this._findFpsAimTarget(st, wx, eyeY, wz, dirX, dirY, dirZ, maxR);
        const cross = document.getElementById('world3d-fps-crosshair');
        const tgtEl = document.getElementById('world3d-fps-target');
        const hmEl = document.getElementById('world3d-fps-hitmarker');
        if (cross) cross.classList.toggle('is-locked', Boolean(aim));
        if (hmEl) hmEl.classList.toggle('hidden', (this._fpsHitmarkerUntil || 0) <= timeMs);
        if (tgtEl) {
            if (aim && aim.monster) {
                const m = aim.monster;
                tgtEl.classList.remove('hidden');
                tgtEl.textContent = `🎯 ${String(m.name || 'ZIEL').toUpperCase()} · ${Math.max(0, m.hp)}/${m.maxHp || m.hp} TP · ${aim.dist.toFixed(1)}m${aim.headshot ? ' [KOPF]' : ''}`;
            } else {
                tgtEl.classList.add('hidden');
            }
        }
    }

    triggerFpsVatsEngage() {
        if (this._isPortraitBlockedForFps()) return false;
        if (typeof Game === 'undefined' || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver) return false;
        const st = Game.state;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const wx = st.player.x - mw / 2 + 0.5;
        const wz = st.player.y - mh / 2 + 0.5;
        const eyeY = this._sampleTerrainHeight(st.player.x + 0.5, st.player.y + 0.5, Game) + 1.54;
        const yaw = this.orbit.yaw;
        const pitch = this._fpsPitch || 0;
        const dirX = -Math.sin(yaw) * Math.cos(pitch);
        const dirY = Math.sin(pitch);
        const dirZ = -Math.cos(yaw) * Math.cos(pitch);
        const aim = this._findFpsAimTarget(st, wx, eyeY, wz, dirX, dirY, dirZ, 18);
        let chosen = aim ? aim.monster : null;
        if (!chosen && Array.isArray(st.monsters) && st.monsters.length) {
            let bestD = 999;
            for (const m of st.monsters) {
                if (!m || m.hp <= 0) continue;
                const d = Math.hypot(m.x - st.player.x, m.y - st.player.y);
                if (d < bestD && d <= 12) {
                    bestD = d;
                    chosen = m;
                }
            }
        }
        if (!chosen) {
            if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log('🎯 V.A.T.S.: Kein feindliches Ziel in Reichweite.', 'text-yellow-300');
            }
            return false;
        }
        if (typeof document !== 'undefined' && document.pointerLockElement && typeof document.exitPointerLock === 'function') {
            try { document.exitPointerLock(); } catch (_) {}
        }
        if (typeof Game.startCombat === 'function') {
            Game.startCombat(chosen);
            return true;
        }
        return false;
    }

    triggerFpsFire() {
        if (this._isPortraitBlockedForFps()) return false;
        if (typeof Game === 'undefined' || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver) return false;
        const now = Date.now();
        if (now - (this._fpsLastShotAt || 0) < 250) return false;
        this._fpsLastShotAt = now;

        const st = Game.state;
        const wInfo = this._getFpsWeaponInfo(st);
        const kind = wInfo.kind;

        if (wInfo.ammoType && wInfo.ammoCost > 0 && wInfo.wId !== 'alien_blaster') {
            const inv = Array.isArray(st.inventory) ? st.inventory : [];
            const count = inv.reduce((sum, it) => sum + (it && it.id === wInfo.ammoType ? (Number(it.count) || 0) : 0), 0);
            if (count < wInfo.ammoCost) {
                if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('click');
                if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log(`🔫 ${wInfo.name}: Munition leer (${wInfo.ammoType})!`, 'text-yellow-400');
                }
                return false;
            }
            if (typeof Game.removeFromInventory === 'function') {
                Game.removeFromInventory(wInfo.ammoType, wInfo.ammoCost);
            }
        }

        this._fpsRecoil = 1.0;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const wx = st.player.x - mw / 2 + 0.5;
        const wz = st.player.y - mh / 2 + 0.5;
        const eyeY = this._sampleTerrainHeight(st.player.x + 0.5, st.player.y + 0.5, Game) + 1.54;
        const yaw = this.orbit.yaw;
        const pitch = this._fpsPitch || 0;
        const dirX = -Math.sin(yaw) * Math.cos(pitch);
        const dirY = Math.sin(pitch);
        const dirZ = -Math.cos(yaw) * Math.cos(pitch);

        const maxR = Math.max(2.6, Math.min(24, (wInfo.range || 6) * 2.4));
        const aim = this._findFpsAimTarget(st, wx, eyeY, wz, dirX, dirY, dirZ, maxR);
        const tracerHex = kind === 'laser' ? 0xef4444
            : (kind === 'plasma' ? 0x22c55e
                : (kind === 'emp' ? 0x38bdf8
                    : (kind === 'flame' ? 0xf97316 : 0xfacc15)));

        const muzzleX = wx + dirX * 0.65 - dirZ * 0.18;
        const muzzleY = eyeY - 0.16 + dirY * 0.55;
        const muzzleZ = wz + dirZ * 0.65 + dirX * 0.18;
        const hitX = aim ? aim.hitX : wx + dirX * maxR;
        const hitY = aim ? aim.hitY : eyeY + dirY * maxR;
        const hitZ = aim ? aim.hitZ : wz + dirZ * maxR;
        if (kind !== 'melee') {
            this._spawnFpsTracer(muzzleX, muzzleY, muzzleZ, hitX, hitY, hitZ, tracerHex);
        }
        if (this.bloomComposer && typeof this.bloomComposer.triggerFlash === 'function') {
            this.bloomComposer.triggerFlash(tracerHex, 0.12);
        }
        if (window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play(kind === 'laser' || kind === 'plasma' || kind === 'emp' ? 'laser' : (kind === 'melee' ? 'hit' : 'gunshot'));
        }

        if (aim && aim.monster) {
            const m = aim.monster;
            const baseDmg = Math.max(2, wInfo.dmg || 6);
            const dMin = Math.max(1, Math.floor(baseDmg * 0.85));
            const dMax = Math.max(dMin + 1, Math.ceil(baseDmg * 1.15));
            let dmg = dMin + Math.floor(Math.random() * (dMax - dMin + 1));
            const luck = typeof Game.getStat === 'function' ? Game.getStat('luck') : 5;
            const isCrit = aim.headshot || Math.random() < Math.min(0.35, 0.06 + luck * 0.02);
            if (isCrit) dmg = Math.round(dmg * 1.65);
            dmg = Math.max(1, dmg);

            m.hp = Math.max(0, (m.hp || 1) - dmg);
            m.alerted = true;
            this._fpsHitmarkerUntil = now + 260;

            if (m.hp <= 0) {
                if (typeof SectorCreatures !== 'undefined' && typeof SectorCreatures.removeAt === 'function') {
                    SectorCreatures.removeAt(st, m.x, m.y);
                } else {
                    if (Array.isArray(st.monsters)) st.monsters = st.monsters.filter(e => e !== m);
                    if (st.map && st.map[m.y]) {
                        st.map[m.y] = st.map[m.y].substring(0, m.x) + '.' + st.map[m.y].substring(m.x + 1);
                    }
                }
                const xp = m.xp || 25;
                const caps = Math.max(2, Math.floor((m.maxHp || 18) * 0.35));
                st.caps = (st.caps || 0) + caps;
                st.kills = (st.kills || 0) + 1;
                if (typeof Game.gainExp === 'function') Game.gainExp(xp);
                if (typeof window !== 'undefined' && window.BestiaryMastery && typeof window.BestiaryMastery.recordKill === 'function') {
                    window.BestiaryMastery.recordKill(m, st);
                }
                if (typeof Game.updateQuestProgress === 'function') {
                    Game.updateQuestProgress('kill', m.mobId || m.id || 'enemy');
                }
                if (typeof window !== 'undefined' && window.BountyBoard) {
                    if (typeof window.BountyBoard.onKill === 'function') window.BountyBoard.onKill(m.mobId || m.id, m);
                    if (typeof window.BountyBoard.onDailyProgress === 'function') window.BountyBoard.onDailyProgress('kills', 1);
                }
                if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log(`💀 FPS-ELIMINIERUNG: ${m.name} (${dmg} DMG${isCrit ? ' KRIT!' : ''}) · +${xp} XP, +${caps} KK!`, 'text-[#39ff14]');
                }
                this.lastDynamicSig = '';
            } else if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log(`🎯 TREFFER auf ${m.name}: -${dmg} TP${isCrit ? ' (KRIT!)' : ''} (${m.hp}/${m.maxHp || m.hp} TP übrig)`, 'text-yellow-300');
            }
            if (typeof UI !== 'undefined' && typeof UI.updateHUD === 'function') UI.updateHUD();
        } else if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
            UI.log(`💨 ${wInfo.name}: Schuss abgefeuert.`, 'text-green-400/70');
        }
        return true;
    }

}

export function attachOverworldStage(Controller) {
    for (const key of Object.getOwnPropertyNames(OverworldStageMethods.prototype)) {
        if (key !== 'constructor') {
            Controller.prototype[key] = OverworldStageMethods.prototype[key];
        }
    }
}
