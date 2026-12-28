// Pip-Boy 3003 — Ausgelagerte 3D-Weltkarten-Hologramm-Bühne (Relief, Pins & Tooltip)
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

class WorldMapHoloMethods {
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

        const labelsEl = document.createElement('div');
        labelsEl.id = 'worldmap-holo-labels';
        labelsEl.className = 'absolute inset-0 z-[8] pointer-events-none overflow-hidden';
        container.appendChild(labelsEl);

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

        const qHolo = resolveQualitySetting(this.qualityTier);
        const mobileSafariHolo = isMobileSafari();
        if (mobileSafariHolo) {
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qHolo.tier === 'high' ? 1.35 : 1.05));
        }
        const holoEnv = (!mobileSafariHolo || qHolo.tier === 'high')
            ? getWastelandEnvMap(renderer, { isDungeon: true, darkness: 0.6, compactMoods: isSafariWebKit() || qHolo.tier !== 'high' })
            : null;
        if (holoEnv && 'environment' in scene) {
            scene.environment = holoEnv;
            if ('environmentIntensity' in scene) scene.environmentIntensity = 0.7;
        }
        const holoBloomOn = mobileSafariHolo ? qHolo.tier === 'high' : qHolo.tier !== 'low';
        const holoBloom = holoBloomOn
            ? createBloomComposer(renderer, scene, camera, {
                width: container.clientWidth || 800,
                height: container.clientHeight || 600,
                threshold: 0.68,
                strength: qHolo.tier === 'high' ? 0.66 : 0.50,
                vibrance: 0.20,
                vignette: 0.28,
                bloomScale: qHolo.bloomScale || 0.78,
                enabled: true
            })
            : null;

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
        this.holo.labelsEl = labelsEl;
        this.holo.labelMarkers = [];
        this.holo.lastLabelProjectMs = 0;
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
        if (this.holo.scene) {
            const disposed = disposeObjectTree(this.holo.scene, this._getSharedAssetSet(), false);
            if (this.perfMonitor) this.perfMonitor.disposedObjects += disposed;
        }
        if (this.holo.renderer) {
            const r = this.holo.renderer;
            this.holo.renderer = null;
            disposeRendererWithContextLoss(r);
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
        this.holo.labelsEl = null;
        this.holo.terrainMesh = null;
        this.holo.playerBeacon = null;
        this.holo.playerRing = null;
        this.holo.caravanPin = null;
        this.holo.poiMeshes = [];
        this.holo.labelMarkers = [];
        this.holo.lastLabelProjectMs = 0;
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
                const activeEv = (typeof window !== 'undefined' && window.SectorEvents && typeof window.SectorEvents.getActive === 'function' && Game.state)
                    ? window.SectorEvents.getActive(Game.state).find(ev => ev && !ev.resolved && Number(ev.x) === hit.sx && Number(ev.y) === hit.sy)
                    : null;
                const evDef = (activeEv && typeof window.SectorEvents.getDef === 'function') ? window.SectorEvents.getDef(activeEv.type || activeEv.id) : null;
                const meters = Math.max(0, Math.round(elevY * 180));
                const evSuffix = evDef ? ` · ${evDef.icon} ${evDef.name}` : '';
                h.tooltipEl.textContent = `[${hit.sx}, ${hit.sy}] · ${poi ? poi.name : biome.toUpperCase()} · ${meters} m${evSuffix}`;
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
        h.labelMarkers = [];
        h.radCloudMeshes = [];
        h.weatherBands = [];
        h.playerBeacon = null;
        h.playerRing = null;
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
                col.setHex(known ? 0x38bdf8 : 0x0284c7);
            } else if (!known) {
                const gVal = 0.14 + e * 0.62;
                col.setRGB(0.04 + e * 0.08, gVal, 0.09 + e * 0.14);
            } else if (e > 0.72) {
                col.setHex(0xe2e8f0);
            } else if (e > 0.58) {
                col.setHex(0xa3e635);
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

        const grid = new THREE.GridHelper(size, ww, 0x39ff14, 0x166534);
        grid.position.y = 0.06;
        grid.material.transparent = true;
        grid.material.opacity = 0.36;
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

        const nav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;

        // Spieler-Bake: Unverwechselbare hoch aufragende Cyan-Weiß-Nadel + Boden-Fadenkreuz
        if (st.sector && st.player) {
            const pPos = toHoloPos(st.sector.x, st.sector.y, st.player.x / mw, st.player.y / mh);
            const pGroup = new THREE.Group();
            const beam = new THREE.Mesh(
                new THREE.CylinderGeometry(0.09, 0.16, 4.1, 8),
                new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.72 })
            );
            beam.position.y = 2.05;
            pGroup.add(beam);

            const head = new THREE.Group();
            head.position.y = 4.25;
            const coreDiamond = new THREE.Mesh(
                new THREE.ConeGeometry(0.45, 0.95, 4),
                new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x22d3ee, emissiveIntensity: 1.85, flatShading: true })
            );
            coreDiamond.rotation.x = Math.PI;
            const crownRing = new THREE.Mesh(
                new THREE.TorusGeometry(0.55, 0.06, 6, 16),
                new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x67e8f9, emissiveIntensity: 1.7 })
            );
            crownRing.rotation.x = Math.PI / 2;
            head.add(coreDiamond, crownRing);
            pGroup.add(head);

            const pGroundRing = new THREE.Mesh(
                new THREE.RingGeometry(0.85, 1.15, 24),
                new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
            );
            pGroundRing.rotation.x = -Math.PI / 2;
            pGroundRing.position.y = 0.14;
            pGroup.add(pGroundRing);

            pGroup.position.copy(pPos);
            h.markerGroup.add(pGroup);
            h.playerBeacon = head;
            h.playerRing = pGroundRing;
            h.labelMarkers.push({
                worldPos: new THREE.Vector3(pPos.x, pPos.y + 4.7, pPos.z),
                text: `★ DU [${st.sector.x},${st.sector.y}]`,
                kind: 'player',
                color: '#ecfeff',
                border: '#22d3ee',
                bg: 'rgba(4, 28, 38, 0.96)',
                priority: 100
            });
        }

        if (ui && typeof ui.collectWorldPois === 'function') {
            const pois = ui.collectWorldPois();
            for (const poi of pois) {
                if (poi.isSectorHint) continue;
                const pos = toHoloPos(poi.x, poi.y, 0.5, 0.5);
                const isNavTarget = Boolean(nav && Number(nav.x) === Number(poi.x) && Number(nav.y) === Number(poi.y));
                let pinCol = poi.type === 'VAULT' ? 0x38bdf8
                    : (poi.type === 'CAMP' ? 0xfb923c
                    : (['C', 'O', 'Z'].includes(poi.type) ? 0xfacc15
                    : (poi.type === 'G' ? 0xc084fc : 0xf87171)));
                if (poi.isSectorEvent && typeof poi.farbe === 'string' && /^#[0-9a-fA-F]{6}$/.test(poi.farbe)) {
                    pinCol = parseInt(poi.farbe.slice(1), 16);
                }
                const stemH = poi.isSectorEvent ? 1.55 : 0.95;
                const pinMat = new THREE.MeshStandardMaterial({ color: pinCol, emissive: pinCol, emissiveIntensity: poi.isSectorEvent ? 1.6 : 1.25, flatShading: true });

                let pin;
                if (poi.type === 'VAULT') {
                    pin = new THREE.Group();
                    const gear = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 6, 12), pinMat);
                    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.22, 8), pinMat);
                    cap.rotation.x = Math.PI / 2;
                    pin.add(gear, cap);
                } else if (['C', 'O', 'Z'].includes(poi.type)) {
                    pin = new THREE.Group();
                    const keep = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.42), pinMat);
                    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.38, 0.22), pinMat);
                    wingL.position.set(-0.26, -0.1, 0.08);
                    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.46, 0.22), pinMat);
                    wingR.position.set(0.26, -0.06, -0.08);
                    pin.add(keep, wingL, wingR);
                } else if (poi.type === 'CAMP') {
                    pin = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.56, 4), pinMat);
                } else {
                    pin = new THREE.Mesh(new THREE.OctahedronGeometry(poi.isSectorEvent ? 0.40 : 0.32, 0), pinMat);
                }
                pin.userData.wmKind = poi.isSectorEvent ? 'sectorEvent' : (poi.type || 'poi');
                pin.position.set(pos.x, pos.y + stemH + 0.15, pos.z);
                h.markerGroup.add(pin);

                const stem = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.04, 0.04, stemH, 5),
                    new THREE.MeshBasicMaterial({ color: pinCol, transparent: true, opacity: 0.72 })
                );
                stem.position.set(pos.x, pos.y + stemH * 0.5, pos.z);
                h.markerGroup.add(stem);

                const halo = new THREE.Mesh(
                    new THREE.RingGeometry(poi.isSectorEvent ? 0.58 : 0.42, poi.isSectorEvent ? 0.78 : 0.56, 16),
                    new THREE.MeshBasicMaterial({ color: pinCol, side: THREE.DoubleSide, transparent: true, opacity: poi.isSectorEvent ? 0.65 : 0.45 })
                );
                halo.rotation.x = -Math.PI / 2;
                halo.position.set(pos.x, pos.y + 0.08, pos.z);
                h.markerGroup.add(halo);
                h.poiMeshes.push({ mesh: pin, halo, baseY: pos.y + stemH + 0.15 });

                const isSettlement = ['V', 'C', 'O', 'Z'].includes(poi.type);
                const iconStr = poi.icon || (poi.type === 'CAMP' ? '⛺' : '◆');
                h.labelMarkers.push({
                    worldPos: new THREE.Vector3(pos.x, pos.y + stemH + 0.65, pos.z),
                    text: `${isNavTarget ? '🎯 ' : `${iconStr} `}${String(poi.name || poi.type || 'ORT')}`,
                    kind: poi.type || 'poi',
                    color: isNavTarget ? '#39ff14' : (poi.farbe || '#fde047'),
                    border: isNavTarget ? '#39ff14' : (poi.farbe || '#facc15'),
                    bg: isNavTarget ? 'rgba(4, 24, 6, 0.94)' : 'rgba(2, 10, 4, 0.88)',
                    priority: isNavTarget ? 95 : (poi.isSectorEvent ? 85 : (isSettlement ? 75 : (poi.type === 'CAMP' ? 65 : 45)))
                });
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

    _updateHoloLabels(timeMs) {
        const h = this.holo;
        if (!h.labelsEl || !h.camera || !h.container || !Array.isArray(h.labelMarkers)) return;
        if (h.lastLabelProjectMs && (timeMs - h.lastLabelProjectMs) < 48) return;
        h.lastLabelProjectMs = timeMs;
        const w = h.container.clientWidth || 0;
        const ht = h.container.clientHeight || 0;
        if (w < 40 || ht < 40) return;

        const sorted = [...h.labelMarkers].sort((a, b) => (b.priority || 0) - (a.priority || 0));
        const placed = [];
        const fragHtml = [];
        const tmpV = new THREE.Vector3();

        for (const item of sorted) {
            if (!item || !item.worldPos) continue;
            tmpV.copy(item.worldPos).project(h.camera);
            if (tmpV.z > 1 || tmpV.z < -1) continue;
            const sx = (tmpV.x * 0.5 + 0.5) * w;
            const sy = (-tmpV.y * 0.5 + 0.5) * ht;
            if (sx < 18 || sx > w - 18 || sy < 44 || sy > ht - 54) continue;

            const textStr = String(item.text || '');
            const bw = Math.min(148, Math.max(46, textStr.length * 6.4 + 14));
            const bh = 18;
            const bx = sx - bw / 2;
            const by = sy - bh / 2;
            if (item.kind !== 'player' && placed.some(r => bx < r.x + r.w + 4 && bx + bw + 4 > r.x && by < r.y + r.h + 4 && by + bh + 4 > r.y)) {
                continue;
            }
            placed.push({ x: bx, y: by, w: bw, h: bh });
            const safeTxt = textStr.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            fragHtml.push(`<div style="position:absolute;left:${Math.round(sx)}px;top:${Math.round(sy)}px;transform:translate(-50%,-50%);background:${item.bg};border:1px solid ${item.border};color:${item.color};padding:1px 6px;font-size:11px;line-height:14px;font-family:VT323,monospace;font-weight:700;white-space:nowrap;border-radius:2px;box-shadow:0 1px 6px rgba(0,0,0,0.85);">${safeTxt}</div>`);
        }
        h.labelsEl.innerHTML = fragHtml.join('');
    }

    renderWorldMapFrame() {
        const h = this.holo;
        if (!this.isWorldMapMounted() || !h.renderer || !h.scene || !h.camera) return false;
        const timeMs = Date.now();
        HOLO_TERRAIN_UNIFORMS.uHoloTime.value = timeMs * 0.001;
        if (h.playerBeacon) {
            h.playerBeacon.rotation.y = timeMs * 0.0025;
            h.playerBeacon.position.y = 4.25 + Math.sin(timeMs * 0.004) * 0.22;
        }
        if (h.playerRing) {
            const rs = 1.0 + Math.sin(timeMs * 0.005) * 0.22;
            h.playerRing.scale.set(rs, rs, 1);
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
        this._recordPerfFrame((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now());
        if (h.bloomComposer) {
            if (typeof h.bloomComposer.setEnvFx === 'function') {
                h.bloomComposer.setEnvFx({
                    time: timeMs * 0.001,
                    radLevel: 0.14,
                    heatHaze: 0.0,
                    anamorphic: 0.68
                });
            }
            h.bloomComposer.render();
        } else {
            h.renderer.render(h.scene, h.camera);
        }
        this._updateHoloLabels(timeMs);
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
        const campSig = (st.camp && st.camp.sector) ? `${st.camp.sector.x},${st.camp.sector.y}:${st.camp.level || 1}` : '';
        const eventSig = Array.isArray(st.sectorEvents) ? st.sectorEvents.map(e => `${e.type}:${e.x},${e.y}`).join(';') : '';
        const sig = `${seed}|${st.sector?.x},${st.sector?.y}|${st.player?.x},${st.player?.y}|${expCount}|${navSig}|${carSig}|${wxKind}|${radCount}|${campSig}|${eventSig}`;
        if (sig !== this.holo.lastSig) {
            this.holo.lastSig = sig;
            this._buildWorldMapRelief(ui, game);
        }
        return this.renderWorldMapFrame();
    }

}

export function attachWorldMapHolo(Controller) {
    for (const key of Object.getOwnPropertyNames(WorldMapHoloMethods.prototype)) {
        if (key !== 'constructor') {
            Controller.prototype[key] = WorldMapHoloMethods.prototype[key];
        }
    }
}
