// Pip-Boy 3003 — Ausgelagerte 3D-Diorama-, Lager-, Stadt-, Vault- & Item-Vorschau-Bühne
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

class DioramaStageMethods {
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

        const mobileSafari = isMobileSafari();
        const sceneEnv = (!mobileSafari || q.tier === 'high')
            ? getWastelandEnvMap(renderer, { isGhost, isDungeon: false, darkness: isGhost ? 0.65 : 0.25, compactMoods: isSafariWebKit() || q.tier !== 'high' })
            : null;
        if (sceneEnv && 'environment' in scene) {
            scene.environment = sceneEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.78;
        }
        const sceneBloomOn = mobileSafari ? q.tier === 'high' : q.tier !== 'low';
        s.bloomComposer = sceneBloomOn
            ? createBloomComposer(renderer, scene, camera, {
                width: w,
                height: h,
                threshold: 0.76,
                strength: q.tier === 'high' ? 0.60 : 0.46,
                vibrance: 0.18,
                vignette: 0.22,
                bloomScale: q.bloomScale || 0.78,
                enabled: true
            })
            : null;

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
        const isGameOverScene = kind === 'char' && subView === 'gameover';
        const bgCol = isGameOverScene ? 0x160404 : (isGhost ? 0x0b0414 : ((kind === 'char' || kind === 'minigame') ? 0x031105 : 0x06100a));
        if (s.scene.background && typeof s.scene.background.setHex === 'function') s.scene.background.setHex(bgCol);
        if (s.scene.fog && s.scene.fog.color && typeof s.scene.fog.color.setHex === 'function') {
            s.scene.fog.color.setHex(bgCol);
            s.scene.fog.density = isGhost ? 0.065 : ((kind === 'char' || kind === 'minigame') ? 0.02 : 0.032);
        }

        const mgType = kind === 'minigame' ? String(opts.minigameType || 'hacking') : '';
        const mgDigits = kind === 'minigame' ? Number(opts.mgState?.digits || opts.mgState?.guess?.length || 0) : 0;
        const presetTag = opts.preset ? String(opts.preset) : '';
        const cityUpgLvl = (!isGhost && (kind === 'town' || kind === 'city'))
            ? Number(opts.cityUpgradeLvl ?? (typeof window !== 'undefined' && window.CityReputation ? window.CityReputation.getUpgradeLevel(effectiveState, cityId) : 0))
            : 0;
        const sig = kind === 'minigame'
            ? `minigame|${mgType}|${mgDigits}`
            : `${kind}|${cityId}|${cityUpgLvl}|${subView}|${campLevel}|${cookMethod}|${cookingActive ? 1 : 0}|${biome}|${headId}|${armorId}|${armsId}|${legsId}|${feetId}|${backId}|${weaponId}|${compId}|${presetTag}`;
        if (sig !== s.sig) {
            s.sig = sig;
            s.kind = kind;
            this._clearGroup(s.rootGroup);
            if (kind === 'minigame') {
                s.anim = buildMinigameSceneContent(s.rootGroup, { minigameType: mgType, mgState: opts.mgState });
            } else if (kind === 'char') {
                s.anim = buildCharPreviewContent(s.rootGroup, opts, effectiveState);
            } else if (kind === 'camp') {
                s.anim = buildCampSceneContent(s.rootGroup, { biome, campLevel, subView, cookMethod, cookingActive }, gameState);
            } else {
                s.anim = buildTownSceneContent(s.rootGroup, { cityId: isGhost ? 'ghost_city' : cityId, subView, cityUpgradeLvl: cityUpgLvl }, gameState);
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
            if (Array.isArray(anim.lanterns)) {
                for (const l of anim.lanterns) {
                    const pulse = 0.90 + Math.sin(t * 0.009) * 0.14;
                    l.scale.setScalar(pulse);
                    if (l.material && typeof l.material.emissiveIntensity === 'number') {
                        l.material.emissiveIntensity = 1.65 + Math.sin(t * 0.011) * 0.35;
                    }
                }
            }
            if (Array.isArray(anim.neonSigns)) {
                for (const ns of anim.neonSigns) {
                    if (ns.material && typeof ns.material.emissiveIntensity === 'number') {
                        ns.material.emissiveIntensity = 1.15 + Math.sin(t * 0.008) * 0.35;
                    }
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
        this._recordPerfFrame(t);

        if (s.bloomComposer) {
            if (typeof s.bloomComposer.setEnvFx === 'function') {
                s.bloomComposer.setEnvFx({
                    time: t * 0.001,
                    radLevel: s.anim?.isGhost ? 0.34 : 0.04,
                    heatHaze: s.anim?.kind === 'camp' ? 0.32 : 0.0,
                    anamorphic: 0.62
                });
            }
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
        if (s.scene) {
            const disposed = disposeObjectTree(s.scene, this._getSharedAssetSet(), false);
            if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
        }
        if (s.renderer) {
            const r = s.renderer;
            s.renderer = null;
            disposeRendererWithContextLoss(r);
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
        return mountVaultStage(this.vaultStage, hostEl, () => this.renderVaultFrame());
    }

    resizeVault() {
        resizeVaultStage(this.vaultStage);
    }

    renderVaultFrame() {
        return renderVaultStageFrame(this.vaultStage);
    }

    unmountVault() {
        const disposed = unmountVaultStage(this.vaultStage, this._getSharedAssetSet());
        if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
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
        const anim = populatePreviewContent(rootGroup, itemDef, invItem, (en) => this._buildVatsEnemyModel(en));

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
        return renderPreviewStageFrame(this.previewStage);
    }

    unmountPreview() {
        const disposed = unmountPreviewStage(this.previewStage, this._getSharedAssetSet());
        if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
    }
}

export function attachDioramaStage(Controller) {
    for (const key of Object.getOwnPropertyNames(DioramaStageMethods.prototype)) {
        if (key !== 'constructor') {
            Controller.prototype[key] = DioramaStageMethods.prototype[key];
        }
    }
}
