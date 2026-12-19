// Pip-Boy 3003 — Optionaler 3D-Low-Poly-Diorama- & Weltkarten-Hologramm-Renderer (Lazy-Bundle world3d.js)
//
// Liest ausschließlich `Game.state`, `WorldGen` und `UI.collectWorldPois()`.
// Verändert niemals Spiellogik, Balance oder Spielstand. 2D bleibt der Standard.

import * as THREE from 'three';

const BIOME_PALETTES = {
    wasteland: { floor: 0x3b4832, floorAlt: 0x45533a, hill: 0x566444, rock: 0x5a574f, tree: 0x365b33, plinth: 0x3b2f26, skyDay: 0x203229, skyDusk: 0x2e231e, skyNight: 0x07100c },
    desert:    { floor: 0x8f7448, floorAlt: 0x9c8052, hill: 0xaa8d58, rock: 0x7c6244, tree: 0x4c7c3d, plinth: 0x573f28, skyDay: 0x4a3b28, skyDusk: 0x47281e, skyNight: 0x0b0b12 },
    forest:    { floor: 0x2f532c, floorAlt: 0x396234, hill: 0x4b743f, rock: 0x5a6359, tree: 0x2d7a39, plinth: 0x352b21, skyDay: 0x1b372c, skyDusk: 0x25282c, skyNight: 0x05100c },
    jungle:    { floor: 0x224b2e, floorAlt: 0x2a5a38, hill: 0x3a6c44, rock: 0x4b574e, tree: 0x1f824b, plinth: 0x28211b, skyDay: 0x15352d, skyDusk: 0x1e252e, skyNight: 0x040d0c },
    swamp:     { floor: 0x2c4234, floorAlt: 0x334d3c, hill: 0x435b46, rock: 0x4b534d, tree: 0x325e3c, plinth: 0x242823, skyDay: 0x1c2b26, skyDusk: 0x202227, skyNight: 0x050b0a },
    mountain:  { floor: 0x48504a, floorAlt: 0x525a54, hill: 0x626b62, rock: 0x6f777a, tree: 0x2d683b, plinth: 0x363b3e, skyDay: 0x25323c, skyDusk: 0x2e2733, skyNight: 0x070b12 },
    city:      { floor: 0x3c4140, floorAlt: 0x474c4b, hill: 0x565c58, rock: 0x5d6166, tree: 0x455838, plinth: 0x2d3033, skyDay: 0x242c2a, skyDusk: 0x2c2224, skyNight: 0x070a0b }
};

function pseudoRand(x, y) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
}

function getBiomePalette(biome) {
    return BIOME_PALETTES[biome] || BIOME_PALETTES.wasteland;
}

function isTileKnown(state, x, y, mw, mh, expGrid) {
    if (!state || !state.explored) return false;
    if (expGrid && expGrid[y * mw + x] && expGrid[y * mw + x] !== ' ') return true;
    const secPre = (state.sector && !(state.dungeonLevel > 0))
        ? `${state.sector.x},${state.sector.y}:`
        : '';
    return Boolean(state.explored[secPre + x + ',' + y] || state.explored[x + ',' + y]);
}

function getArmorColors(state) {
    const armorId = String(state?.equip?.armor?.id || '');
    if (armorId.includes('power')) return { torso: 0x94a3b8, accent: 0x38bdf8, trim: 0x475569, isPower: true };
    if (armorId.includes('combat')) return { torso: 0x3f6212, accent: 0x39ff14, trim: 0x1a2e05, isPower: false };
    if (armorId.includes('leather')) return { torso: 0x78350f, accent: 0xd97706, trim: 0x451a03, isPower: false };
    return { torso: 0x2563eb, accent: 0xfacc15, trim: 0x1e3a8a, isPower: false };
}

function getWeaponStyle(state) {
    const w = state?.equip?.weapon;
    if (!w) return { kind: 'melee', col: 0x94a3b8, glow: 0x000000 };
    const id = String(w.id || '');
    if (id.includes('plasma') || id.includes('alien')) return { kind: 'energy', col: 0x334155, glow: 0x39ff14 };
    if (id.includes('laser') || id.includes('gauss')) return { kind: 'energy', col: 0x475569, glow: 0x38bdf8 };
    if (w.ammoType) {
        if (id.includes('rifle') || id.includes('sniper') || id.includes('shotgun') || id.includes('minigun')) {
            return { kind: 'rifle', col: 0x3f3f46, glow: 0x000000 };
        }
        return { kind: 'pistol', col: 0x52525b, glow: 0x000000 };
    }
    return { kind: 'melee', col: 0x9ca3af, glow: 0x000000 };
}

function getWeatherParticleColor(kind) {
    if (kind === 'radstorm') return 0x84cc16;
    if (kind === 'rain') return 0x67e8f9;
    if (kind === 'sandstorm') return 0xfbbf24;
    return 0xa7f3d0;
}

class World3DController {
    constructor() {
        this.mounted = false;
        this.container = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.staticGroup = null;
        this.waterMesh = null;
        this.dynamicGroup = null;
        this.fxGroup = null;
        this.ambientLight = null;
        this.sunLight = null;
        this.flashlight = null;
        this.flashTarget = null;
        this.hoverRing = null;
        this.playerGroup = null;
        this.radarCanvas = null;
        this.radarCtx = null;

        this.orbit = {
            yaw: 0.55,
            pitch: 0.78,
            distance: 18,
            targetX: 0,
            targetZ: 0
        };

        this.pointer = {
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
        this.entityCache = {
            animatedWaterBase: [],
            towerLights: [],
            radOrbs: [],
            campFlames: [],
            weatherPts: null,
            weatherKind: '',
            monsters: [],
            companions: [],
            wanderers: [],
            coopPartners: []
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
            terrainMesh: null,
            playerBeacon: null,
            caravanPin: null,
            poiMeshes: [],
            orbit: { yaw: 0.42, pitch: 0.74, distance: 34, targetX: 0, targetZ: 0 },
            pointer: { down: false, dragging: false, startX: 0, startY: 0, lastX: 0, lastY: 0 },
            lastSig: '',
            rafId: null,
            boundResize: () => this.resizeWorldMap()
        };
    }

    isMounted() {
        return Boolean(this.mounted && this.container && this.container.parentElement);
    }

    isWorldMapMounted() {
        return Boolean(this.holo.mounted && this.holo.container && this.holo.container.parentElement);
    }

    _ensureSharedAssets() {
        if (this._sharedGeo.box1) return;
        this._sharedGeo = {
            box1: new THREE.BoxGeometry(0.98, 1, 0.98),
            hillTop: new THREE.BoxGeometry(0.99, 0.62, 0.99),
            roadFlat: new THREE.BoxGeometry(0.94, 0.08, 0.94),
            waterTile: new THREE.BoxGeometry(1.0, 0.24, 1.0),
            bridgeDeck: new THREE.BoxGeometry(0.88, 0.16, 0.96),
            wallBlock: new THREE.BoxGeometry(0.92, 1.35, 0.92),
            coneLow: new THREE.ConeGeometry(0.54, 1.45, 6),
            coneTall: new THREE.ConeGeometry(0.42, 2.05, 6),
            trunk: new THREE.CylinderGeometry(0.08, 0.11, 0.48, 5),
            pineLow: new THREE.ConeGeometry(0.38, 0.72, 6),
            pineHigh: new THREE.ConeGeometry(0.28, 0.62, 6),
            canopyRound: new THREE.IcosahedronGeometry(0.42, 1),
            palmLeaf: new THREE.ConeGeometry(0.14, 0.56, 4),
            pebble: new THREE.DodecahedronGeometry(0.11, 0),
            bush: new THREE.IcosahedronGeometry(0.16, 0),
            orb: new THREE.IcosahedronGeometry(0.5, 1),
            beacon: new THREE.OctahedronGeometry(0.22, 0),
            crate: new THREE.BoxGeometry(0.46, 0.36, 0.46),
            ring: new THREE.RingGeometry(0.38, 0.48, 24)
        };
        this._sharedMat = {
            water: new THREE.MeshStandardMaterial({
                color: 0x0e7490,
                emissive: 0x083344,
                emissiveIntensity: 0.45,
                roughness: 0.25,
                metalness: 0.15,
                transparent: true,
                opacity: 0.88
            }),
            road: new THREE.MeshStandardMaterial({ color: 0x3b3f44, roughness: 0.95, flatShading: true }),
            bridge: new THREE.MeshStandardMaterial({ color: 0x784c35, roughness: 0.85, flatShading: true }),
            wall: new THREE.MeshStandardMaterial({ color: 0x5c636a, roughness: 0.9, flatShading: true }),
            trunk: new THREE.MeshStandardMaterial({ color: 0x5c3e28, roughness: 0.92, flatShading: true }),
            snowCap: new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65, flatShading: true }),
            fogTile: new THREE.MeshStandardMaterial({ color: 0x07120a, roughness: 1, flatShading: true }),
            pebble: new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9, flatShading: true }),
            hover: new THREE.MeshBasicMaterial({ color: 0x39ff14, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
        };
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

        const stage = document.createElement('div');
        stage.id = 'world3d-stage';
        stage.className = 'absolute inset-0 z-[5] overflow-hidden select-none';

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
        } catch (err) {
            throw new Error('WebGLRenderer init failed: ' + (err && err.message));
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.id = 'world3d-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        stage.appendChild(renderer.domElement);

        // Kompaktes 2D-Minimap-Radar oben rechts erhalten (anklickbar -> Weltkarte)
        const radarWrap = document.createElement('button');
        radarWrap.id = 'world3d-radar-btn';
        radarWrap.type = 'button';
        radarWrap.className = 'no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400';
        radarWrap.title = 'Weltkarte öffnen';
        const radarCvs = document.createElement('canvas');
        radarCvs.id = 'world3d-radar-canvas';
        radarCvs.width = 76;
        radarCvs.height = 76;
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

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x16241d);
        scene.fog = new THREE.FogExp2(0x16241d, 0.015);

        const camera = new THREE.PerspectiveCamera(44, 1, 0.3, 180);

        const ambientLight = new THREE.HemisphereLight(0xdfffe4, 0x26221b, 1.05);
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
        sunLight.position.set(-18, 28, -14);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 1024;
        sunLight.shadow.mapSize.height = 1024;
        sunLight.shadow.camera.near = 2;
        sunLight.shadow.camera.far = 90;
        const sc = 28;
        sunLight.shadow.camera.left = -sc;
        sunLight.shadow.camera.right = sc;
        sunLight.shadow.camera.top = sc;
        sunLight.shadow.camera.bottom = -sc;
        sunLight.shadow.bias = -0.0005;
        scene.add(sunLight);

        const flashlight = new THREE.SpotLight(0xfff9c4, 0, 14, Math.PI / 4.2, 0.48, 1.2);
        const flashTarget = new THREE.Object3D();
        scene.add(flashTarget);
        flashlight.target = flashTarget;
        scene.add(flashlight);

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

        this.container = stage;
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.ambientLight = ambientLight;
        this.sunLight = sunLight;
        this.flashlight = flashlight;
        this.flashTarget = flashTarget;
        this.staticGroup = staticGroup;
        this.dynamicGroup = dynamicGroup;
        this.fxGroup = fxGroup;
        this.hoverRing = hoverRing;
        this.radarCanvas = radarCvs;
        this.radarCtx = radarCvs.getContext('2d');
        this.lastStaticSig = '';
        this.lastDynamicSig = '';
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
        if (this.renderer) {
            try { this.renderer.dispose(); } catch (_) {}
            this.renderer = null;
        }
        if (this.container && this.container.parentElement) {
            this.container.parentElement.removeChild(this.container);
        }
        this.container = null;
        this.scene = null;
        this.camera = null;
        this.staticGroup = null;
        this.dynamicGroup = null;
        this.fxGroup = null;
        this.playerGroup = null;
        this.waterMesh = null;
        this.entityCache.weatherPts = null;
        this.entityCache.weatherKind = '';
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

    _screenToMapTile(clientX, clientY) {
        if (!this.renderer || !this.camera || typeof Game === 'undefined' || !Game.state || !Game.state.currentMap) return null;
        const rect = this.renderer.domElement.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const ndc = new THREE.Vector2(
            ((clientX - rect.left) / rect.width) * 2 - 1,
            -((clientY - rect.top) / rect.height) * 2 + 1
        );
        this.raycaster.setFromCamera(ndc, this.camera);
        const hit = new THREE.Vector3();
        if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) return null;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const tx = Math.floor(hit.x + mw / 2);
        const ty = Math.floor(hit.z + mh / 2);
        if (tx < 0 || tx >= mw || ty < 0 || ty >= mh) return null;
        return { x: tx, y: ty };
    }

    _bindCanvasInput(dom) {
        dom.addEventListener('wheel', (e) => {
            if (!this.isMounted()) return;
            e.preventDefault();
            const step = e.deltaY < 0 ? 0.14 : -0.14;
            this.zoom(step);
        }, { passive: false });

        dom.addEventListener('pointerdown', (e) => {
            if (!this.isMounted() || e.button === 2) return;
            this.pointer.down = true;
            this.pointer.dragging = false;
            this.pointer.startX = e.clientX;
            this.pointer.startY = e.clientY;
            this.pointer.lastX = e.clientX;
            this.pointer.lastY = e.clientY;
        });

        dom.addEventListener('pointermove', (e) => {
            if (!this.isMounted()) return;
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
                if (this.hoverRing) this.hoverRing.visible = false;
                if (tipEl) tipEl.classList.add('hidden');
                return;
            }
            const mw = Game.MAP_W || 50;
            const mh = Game.MAP_H || 50;
            const row = Game.state?.currentMap?.[tile.y];
            const ch = row && row[tile.x];
            if (this.hoverRing) {
                this.hoverRing.position.set(tile.x - mw / 2 + 0.5, ch === 'h' ? 0.64 : 0.06, tile.y - mh / 2 + 0.5);
                this.hoverRing.visible = true;
            }
            if (typeof UI !== 'undefined' && typeof UI._describeMapTile === 'function') {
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
            if (!this.pointer.down) return;
            const wasDrag = this.pointer.dragging;
            this.pointer.down = false;
            this.pointer.dragging = false;
            if (!wasDrag && e.type === 'pointerup' && typeof UI !== 'undefined' && typeof UI._startSectorAutoWalk === 'function') {
                const tile = this._screenToMapTile(e.clientX, e.clientY);
                if (tile) UI._startSectorAutoWalk(tile.x, tile.y);
            }
        };
        dom.addEventListener('pointerup', endPointer);
        dom.addEventListener('pointercancel', endPointer);
        dom.addEventListener('pointerleave', () => {
            this.pointer.down = false;
            this.pointer.dragging = false;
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

    _computeStaticSignature(game) {
        const st = game.state;
        const sec = st.sector ? `${st.sector.x},${st.sector.y}` : '0,0';
        const expKey = (st.dungeonLevel > 0) ? `d:${st.dungeonLevel}` : `s:${sec}`;
        const expLen = st.explored && st.explored[expKey] ? String(st.explored[expKey]).length : 0;
        const evs = (typeof window !== 'undefined' && window.TerrainSystem && !(st.dungeonLevel > 0))
            ? window.TerrainSystem.getSectorEvents(st).map(e => `${e.type}:${e.x},${e.y}:${e.triggered ? 1 : 0}`).join('|')
            : '';
        let objCount = 0;
        const map = st.currentMap || [];
        for (let y = 0; y < map.length; y++) {
            const r = map[y];
            for (let x = 0; x < r.length; x++) {
                const c = r[x];
                if (c === 'X' || c === 'B' || c === '!' || c === 'b') objCount++;
            }
        }
        return `${sec}|${st.dungeonLevel || 0}|${st.currentBiome || ''}|${expLen}|${objCount}|${evs}`;
    }

    _buildStaticTerrain(game) {
        this._clearGroup(this.staticGroup);
        this.entityCache.towerLights = [];
        this.entityCache.animatedWaterBase = [];
        this.waterMesh = null;

        const st = game.state;
        const map = st.currentMap;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const biome = st.currentBiome || 'wasteland';
        const pal = getBiomePalette(biome);
        const isDungeon = (st.dungeonLevel || 0) > 0;

        // Schwebender Diorama-Sockel unter der 50x50-Insel
        const plinthTop = new THREE.Mesh(
            new THREE.BoxGeometry(mw + 1.2, 0.9, mh + 1.2),
            new THREE.MeshStandardMaterial({ color: pal.plinth, roughness: 0.95, flatShading: true })
        );
        plinthTop.position.set(0, -0.95, 0);
        plinthTop.receiveShadow = true;
        this.staticGroup.add(plinthTop);

        const plinthCore = new THREE.Mesh(
            new THREE.CylinderGeometry(mw * 0.62, mw * 0.34, 4.2, 8),
            new THREE.MeshStandardMaterial({ color: 0x241d17, roughness: 0.98, flatShading: true })
        );
        plinthCore.rotation.y = Math.PI / 8;
        plinthCore.position.set(0, -3.5, 0);
        this.staticGroup.add(plinthCore);

        if (!isDungeon) {
            const islets = [
                { x: -34, y: 2.2, z: -26, s: 2.6 },
                { x: 35, y: 3.4, z: -22, s: 2.1 }
            ];
            for (const il of islets) {
                const g = new THREE.Group();
                const rock = new THREE.Mesh(
                    new THREE.ConeGeometry(il.s, il.s * 1.4, 6),
                    new THREE.MeshStandardMaterial({ color: pal.plinth, roughness: 0.95, flatShading: true })
                );
                rock.rotation.x = Math.PI;
                g.add(rock);
                const cap = new THREE.Mesh(
                    new THREE.CylinderGeometry(il.s * 0.98, il.s * 0.98, 0.4, 6),
                    new THREE.MeshStandardMaterial({ color: pal.hill, roughness: 0.9, flatShading: true })
                );
                cap.position.y = il.s * 0.7;
                g.add(cap);
                const miniTree = new THREE.Mesh(
                    this._sharedGeo.pineLow,
                    new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true })
                );
                miniTree.position.y = il.s * 1.15;
                g.add(miniTree);
                g.position.set(il.x, il.y, il.z);
                this.staticGroup.add(g);
            }
        }

        const expKey = isDungeon ? `d:${st.dungeonLevel}` : (st.sector ? `s:${st.sector.x},${st.sector.y}` : '');
        const expGrid = (typeof window !== 'undefined' && window.ExploredCodec && st.explored && st.explored[expKey])
            ? window.ExploredCodec.decodeGrid(st.explored[expKey], mw * mh)
            : null;

        const floorPos = [];
        const hillPos = [];
        const fogPos = [];
        const roadPos = [];
        const waterPos = [];
        const bridgePos = [];
        const wallPos = [];
        const rockLowPos = [];
        const rockHighPos = [];
        const treePos = [];
        const pebblePos = [];
        const bushPos = [];
        const poiList = [];

        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                const wx = x - mw / 2 + 0.5;
                const wz = y - mh / 2 + 0.5;
                const known = isTileKnown(st, x, y, mw, mh, expGrid);
                if (!known) {
                    fogPos.push({ x: wx, z: wz });
                    continue;
                }
                const ch = row[x];
                if (ch === '~' || ch === 'b' || ch === 'p') {
                    waterPos.push({ x: wx, z: wz, isDeep: ch === '~' });
                    continue;
                }
                if (ch === '+') {
                    waterPos.push({ x: wx, z: wz, isDeep: true });
                    bridgePos.push({ x: wx, z: wz });
                    continue;
                }
                if (ch === 'h' && !isDungeon) {
                    hillPos.push({ x: wx, z: wz, tx: x, ty: y });
                    const rH = pseudoRand(x + 3, y + 7);
                    if (rH > 0.84) pebblePos.push({ x: wx + (rH - 0.88) * 2.5, z: wz + (pseudoRand(y, x) - 0.5) * 0.4, y: 0.62, tx: x, ty: y });
                    continue;
                }
                floorPos.push({ x: wx, z: wz, tx: x, ty: y });
                if (ch === '.' || ch === '"' || ch === '_') {
                    const rD = pseudoRand(x * 3 + 1, y * 5 + 2);
                    if (rD > 0.88) pebblePos.push({ x: wx + (rD - 0.92) * 3, z: wz + (pseudoRand(y, x) - 0.5) * 0.5, y: 0.05, tx: x, ty: y });
                    else if (rD < 0.09 && biome !== 'city') bushPos.push({ x: wx + (pseudoRand(x, y) - 0.5) * 0.45, z: wz + (rD - 0.04) * 4, y: 0.12, tx: x, ty: y });
                }
                if (ch === '=') roadPos.push({ x: wx, z: wz });
                else if (ch === '#' || (isDungeon && ch === '^')) wallPos.push({ x: wx, z: wz, tx: x, ty: y });
                else if (ch === '^') rockLowPos.push({ x: wx, z: wz, tx: x, ty: y });
                else if (ch === 'Y') rockHighPos.push({ x: wx, z: wz, tx: x, ty: y });
                else if (ch === 't') treePos.push({ x: wx, z: wz, tx: x, ty: y });
                else if (['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'N', 'X', 'B', '!', 'v', 'E'].includes(ch)) {
                    poiList.push({ ch, x: wx, z: wz, tx: x, ty: y });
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

        // 1. Boden
        if (floorPos.length) {
            const floorMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, flatShading: true });
            const floorMesh = new THREE.InstancedMesh(this._sharedGeo.box1, floorMat, floorPos.length);
            floorMesh.receiveShadow = true;
            for (let i = 0; i < floorPos.length; i++) {
                const it = floorPos[i];
                const r = pseudoRand(it.tx, it.ty);
                dummy.position.set(it.x, -0.25, it.z);
                dummy.scale.set(1, 0.5, 1);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                floorMesh.setMatrixAt(i, dummy.matrix);
                colorHelper.setHex(r > 0.5 ? pal.floor : pal.floorAlt);
                floorMesh.setColorAt(i, colorHelper);
            }
            floorMesh.instanceMatrix.needsUpdate = true;
            floorMesh.instanceColor.needsUpdate = true;
            this.staticGroup.add(floorMesh);
        }

        // 2. Hügel-Plateaus (h)
        if (hillPos.length) {
            const hillMat = new THREE.MeshStandardMaterial({ color: pal.hill, roughness: 0.88, flatShading: true });
            buildInstances(hillPos, this._sharedGeo.hillTop, hillMat, (it, d) => {
                d.position.set(it.x, 0.28, it.z);
                d.scale.set(1, 1, 1);
                d.rotation.set(0, 0, 0);
            }, true, true);
        }

        // 3. Nebel
        buildInstances(fogPos, this._sharedGeo.box1, this._sharedMat.fogTile, (it, d) => {
            d.position.set(it.x, -0.32, it.z);
            d.scale.set(1, 0.36, 1);
            d.rotation.set(0, 0, 0);
        }, false, false);

        // 4. Straßen, Brücken, Deko-Steine & Büsche
        buildInstances(roadPos, this._sharedGeo.roadFlat, this._sharedMat.road, (it, d) => {
            d.position.set(it.x, 0.03, it.z);
            d.scale.set(1, 1, 1);
            d.rotation.set(0, 0, 0);
        }, false, true);

        buildInstances(bridgePos, this._sharedGeo.bridgeDeck, this._sharedMat.bridge, (it, d) => {
            d.position.set(it.x, 0.02, it.z);
            d.scale.set(1, 1, 1);
            d.rotation.set(0, 0, 0);
        }, true, true);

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

        // 5. Wasser
        if (waterPos.length) {
            const wm = new THREE.InstancedMesh(this._sharedGeo.waterTile, this._sharedMat.water, waterPos.length);
            wm.receiveShadow = true;
            for (let i = 0; i < waterPos.length; i++) {
                const it = waterPos[i];
                dummy.position.set(it.x, it.isDeep ? -0.22 : -0.18, it.z);
                dummy.scale.set(1, 1, 1);
                dummy.rotation.set(0, 0, 0);
                dummy.updateMatrix();
                wm.setMatrixAt(i, dummy.matrix);
                this.entityCache.animatedWaterBase.push({ i, x: it.x, z: it.z, baseY: it.isDeep ? -0.22 : -0.18 });
            }
            wm.instanceMatrix.needsUpdate = true;
            this.waterMesh = wm;
            this.staticGroup.add(wm);
        }

        // 6. Ruinen-Mauern (#)
        buildInstances(wallPos, this._sharedGeo.wallBlock, this._sharedMat.wall, (it, d) => {
            const hVar = 0.8 + pseudoRand(it.tx, it.ty) * 0.65;
            d.position.set(it.x, (1.35 * hVar) / 2, it.z);
            d.scale.set(1, hVar, 1);
            d.rotation.set(0, 0, 0);
        }, true, true);

        // 7. Berge (^ und Y)
        const rockMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.9, flatShading: true });
        buildInstances(rockLowPos, this._sharedGeo.coneLow, rockMat, (it, d) => {
            const s = 0.9 + pseudoRand(it.tx, it.ty) * 0.4;
            d.position.set(it.x, 0.7 * s, it.z);
            d.scale.set(s, s, s);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);

        buildInstances(rockHighPos, this._sharedGeo.coneTall, rockMat, (it, d) => {
            const s = 1.05 + pseudoRand(it.tx, it.ty) * 0.35;
            d.position.set(it.x, 1.0 * s, it.z);
            d.scale.set(s, s, s);
            d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
        }, true, true);

        if (rockHighPos.length) {
            buildInstances(rockHighPos, this._sharedGeo.pineHigh, this._sharedMat.snowCap, (it, d) => {
                const s = 1.05 + pseudoRand(it.tx, it.ty) * 0.35;
                d.position.set(it.x, 1.85 * s, it.z);
                d.scale.set(0.65 * s, 0.65 * s, 0.65 * s);
                d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
            }, false, true);
        }

        // 8. Biomspezifische Low-Poly-Bäume
        if (treePos.length) {
            const foliageMat = new THREE.MeshStandardMaterial({ color: pal.tree, roughness: 0.85, flatShading: true });
            if (biome === 'desert') {
                // Wüstenpalmen: schlanker Stamm + 4 schräge Fächer
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, 0.45, it.z);
                    d.scale.set(0.8, 1.9, 0.8);
                    d.rotation.set(0.08, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                for (let f = 0; f < 4; f++) {
                    const ang = (f * Math.PI) / 2;
                    buildInstances(treePos, this._sharedGeo.palmLeaf, foliageMat, (it, d) => {
                        const baseRot = pseudoRand(it.tx, it.ty) * Math.PI + ang;
                        d.position.set(it.x + Math.sin(baseRot) * 0.24, 0.92, it.z + Math.cos(baseRot) * 0.24);
                        d.scale.set(1, 1, 0.4);
                        d.rotation.set(0.95, baseRot, 0);
                    }, true, true);
                }
            } else if (biome === 'wasteland' || biome === 'city') {
                // Knorrige Ödland-Bäume: Stamm + Seitenast + spärliche Krone
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, 0.36, it.z);
                    d.scale.set(1.1, 1.5, 1.1);
                    d.rotation.set(0.12, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 0.72 + pseudoRand(it.tx, it.ty) * 0.3;
                    d.position.set(it.x, 0.85, it.z);
                    d.scale.set(s, s * 0.7, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
            } else if (biome === 'jungle' || biome === 'swamp') {
                // Dichte Tropen-/Sumpfbäume mit gestapelten runden Kronen
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, 0.32, it.z);
                    d.scale.set(1.2, 1.35, 1.2);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 1.0 + pseudoRand(it.tx, it.ty) * 0.3;
                    d.position.set(it.x, 0.82, it.z);
                    d.scale.set(s * 1.1, s * 0.8, s * 1.1);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.canopyRound, foliageMat, (it, d) => {
                    const s = 0.68 + pseudoRand(it.ty, it.tx) * 0.25;
                    d.position.set(it.x + 0.12, 1.15, it.z - 0.1);
                    d.scale.set(s, s * 0.8, s);
                    d.rotation.set(0, 0, 0);
                }, true, true);
            } else {
                // Klassische Low-Poly-Kegeltannen (forest / mountain)
                buildInstances(treePos, this._sharedGeo.trunk, this._sharedMat.trunk, (it, d) => {
                    d.position.set(it.x, 0.24, it.z);
                    d.scale.set(1, 1, 1);
                    d.rotation.set(0, 0, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineLow, foliageMat, (it, d) => {
                    const s = 0.9 + pseudoRand(it.tx, it.ty) * 0.35;
                    d.position.set(it.x, 0.68, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineHigh, foliageMat, (it, d) => {
                    const s = 0.88 + pseudoRand(it.tx, it.ty) * 0.35;
                    d.position.set(it.x, 1.08, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.ty, it.tx) * Math.PI, 0);
                }, true, true);
                buildInstances(treePos, this._sharedGeo.pineHigh, foliageMat, (it, d) => {
                    const s = 0.62 + pseudoRand(it.tx, it.ty) * 0.2;
                    d.position.set(it.x, 1.42, it.z);
                    d.scale.set(s, s, s);
                    d.rotation.set(0, pseudoRand(it.tx, it.ty) * Math.PI, 0);
                }, true, true);
            }
        }

        // 9. POIs & Truhen
        for (const p of poiList) {
            const g = this._createPoiProp(p.ch);
            g.position.set(p.x, 0, p.z);
            this.staticGroup.add(g);
        }

        // 10. Sektor-Terrain-Ereignisse
        if (!isDungeon && typeof window !== 'undefined' && window.TerrainSystem) {
            const evs = window.TerrainSystem.getSectorEvents(st);
            for (const ev of evs) {
                if (!ev || !isTileKnown(st, ev.x, ev.y, mw, mh, expGrid)) continue;
                if (ev.type === 'buried_cache' && ev.triggered) continue;
                const wx = ev.x - mw / 2 + 0.5;
                const wz = ev.y - mh / 2 + 0.5;
                const baseH = (map[ev.y] && map[ev.y][ev.x] === 'h') ? 0.58 : 0;
                if (ev.type === 'radio_tower') {
                    const tower = new THREE.Group();
                    const mast = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.05, 0.14, 2.2, 6),
                        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.4, roughness: 0.5, flatShading: true })
                    );
                    mast.position.y = 1.1;
                    mast.castShadow = true;
                    tower.add(mast);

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
                    const crate = new THREE.Mesh(
                        this._sharedGeo.crate,
                        new THREE.MeshStandardMaterial({ color: 0xa16207, emissive: 0x422006, emissiveIntensity: 0.4, roughness: 0.8, flatShading: true })
                    );
                    crate.position.y = 0.2;
                    crate.rotation.y = 0.35;
                    crate.castShadow = true;
                    cache.add(crate);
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
    }

    _createPoiProp(ch) {
        const g = new THREE.Group();
        if (ch === 'V') {
            const bunker = new THREE.Mesh(
                new THREE.BoxGeometry(0.9, 0.9, 0.9),
                new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7, flatShading: true })
            );
            bunker.position.y = 0.45;
            bunker.castShadow = true;
            g.add(bunker);
            const gear = new THREE.Mesh(
                new THREE.CylinderGeometry(0.36, 0.36, 0.14, 10),
                new THREE.MeshStandardMaterial({ color: 0xeab308, emissive: 0x713f12, emissiveIntensity: 0.35, roughness: 0.4, flatShading: true })
            );
            gear.rotation.x = Math.PI / 2;
            gear.position.set(0, 0.48, 0.44);
            g.add(gear);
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
            g.add(c);
            return g;
        }
        if (ch === '!' || ch === 'v' || ch === 'E') {
            const col = ch === 'E' ? 0x22d3ee : (ch === 'v' ? 0xa855f7 : 0xfacc15);
            const m = new THREE.Mesh(
                this._sharedGeo.beacon,
                new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.0, flatShading: true })
            );
            m.position.y = 0.55;
            g.add(m);
            return g;
        }
        const cityCol = ch === 'O' ? 0x0ea5e9 : (ch === 'Z' ? 0x94a3b8 : (ch === 'N' ? 0xd97706 : 0x64748b));
        const base = new THREE.Mesh(
            new THREE.BoxGeometry(0.85, 0.95, 0.85),
            new THREE.MeshStandardMaterial({ color: cityCol, roughness: 0.8, flatShading: true })
        );
        base.position.y = 0.48;
        base.castShadow = true;
        g.add(base);
        const roof = new THREE.Mesh(
            new THREE.ConeGeometry(0.68, 0.55, 4),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, flatShading: true })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 1.22;
        roof.castShadow = true;
        g.add(roof);
        const lightOrb = new THREE.Mesh(
            this._sharedGeo.beacon,
            new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.1 })
        );
        lightOrb.scale.setScalar(0.5);
        lightOrb.position.y = 1.65;
        g.add(lightOrb);
        return g;
    }

    _buildPlayerGroup(state) {
        const g = new THREE.Group();
        const armor = getArmorColors(state);
        const wStyle = getWeaponStyle(state);

        // Beine (animierbar beim Laufen)
        const legGeo = new THREE.BoxGeometry(0.11, 0.24, 0.12);
        const legMat = new THREE.MeshStandardMaterial({ color: armor.trim, roughness: 0.8, flatShading: true });
        const legL = new THREE.Mesh(legGeo, legMat);
        legL.position.set(-0.09, 0.12, 0);
        legL.castShadow = true;
        g.add(legL);
        const legR = new THREE.Mesh(legGeo, legMat);
        legR.position.set(0.09, 0.12, 0);
        legR.castShadow = true;
        g.add(legR);
        g.userData.legL = legL;
        g.userData.legR = legR;

        // Torso & Rucksack
        const torso = new THREE.Mesh(
            new THREE.CylinderGeometry(armor.isPower ? 0.25 : 0.19, armor.isPower ? 0.28 : 0.21, 0.42, 7),
            new THREE.MeshStandardMaterial({ color: armor.torso, roughness: 0.65, flatShading: true })
        );
        torso.position.y = 0.44;
        torso.castShadow = true;
        g.add(torso);

        const pack = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.28, 0.14),
            new THREE.MeshStandardMaterial({ color: armor.isPower ? 0x64748b : 0x78350f, roughness: 0.75, flatShading: true })
        );
        pack.position.set(0, 0.46, 0.20);
        pack.castShadow = true;
        g.add(pack);

        if (armor.isPower) {
            const pauldronGeo = new THREE.BoxGeometry(0.14, 0.14, 0.2);
            const pauldronMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45, metalness: 0.35, flatShading: true });
            const pL = new THREE.Mesh(pauldronGeo, pauldronMat); pL.position.set(-0.26, 0.58, 0); g.add(pL);
            const pR = new THREE.Mesh(pauldronGeo, pauldronMat); pR.position.set(0.26, 0.58, 0); g.add(pR);
            const core = new THREE.Mesh(
                new THREE.CylinderGeometry(0.07, 0.07, 0.1, 8),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.5 })
            );
            core.rotation.x = Math.PI / 2;
            core.position.set(0, 0.50, 0.28);
            g.add(core);
        }

        // Kopf + Visier
        const head = new THREE.Mesh(
            new THREE.IcosahedronGeometry(armor.isPower ? 0.19 : 0.16, 1),
            new THREE.MeshStandardMaterial({ color: armor.isPower ? 0xcbd5e1 : 0xfde68a, roughness: 0.6, flatShading: true })
        );
        head.position.y = 0.78;
        head.castShadow = true;
        g.add(head);

        const visor = new THREE.Mesh(
            new THREE.BoxGeometry(0.20, 0.08, 0.12),
            new THREE.MeshStandardMaterial({ color: armor.accent, emissive: armor.accent, emissiveIntensity: 0.85 })
        );
        visor.position.set(0, 0.78, -0.14);
        g.add(visor);

        // Pip-Boy am linken Arm
        const pipGlow = new THREE.Mesh(
            new THREE.BoxGeometry(0.09, 0.09, 0.12),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 })
        );
        pipGlow.position.set(-0.23, 0.43, -0.06);
        g.add(pipGlow);

        // Sichtbare Waffe in der rechten Hand (nach vorn -Z)
        const weaponGroup = new THREE.Group();
        if (wStyle.kind === 'melee') {
            const blade = new THREE.Mesh(
                new THREE.BoxGeometry(0.06, 0.48, 0.06),
                new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.5, roughness: 0.4, flatShading: true })
            );
            blade.rotation.x = -Math.PI / 4;
            blade.position.set(0, 0.14, -0.14);
            weaponGroup.add(blade);
        } else {
            const len = wStyle.kind === 'pistol' ? 0.26 : 0.48;
            const barrel = new THREE.Mesh(
                new THREE.BoxGeometry(0.07, 0.09, len),
                new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.4, roughness: 0.5, flatShading: true })
            );
            barrel.position.set(0, 0, -len / 2);
            weaponGroup.add(barrel);
            if (wStyle.glow) {
                const tip = new THREE.Mesh(
                    new THREE.BoxGeometry(0.05, 0.05, 0.12),
                    new THREE.MeshStandardMaterial({ color: wStyle.glow, emissive: wStyle.glow, emissiveIntensity: 1.8 })
                );
                tip.position.set(0, 0.02, -len + 0.04);
                weaponGroup.add(tip);
            }
        }
        weaponGroup.position.set(0.24, 0.42, -0.08);
        g.add(weaponGroup);
        g.userData.weaponGroup = weaponGroup;

        return g;
    }

    _buildCompanionGroup(comp) {
        const g = new THREE.Group();
        const id = String(comp.id || '');
        const isBot = id.includes('bot') || id.includes('robo') || id.includes('ed');
        if (isBot) {
            const sphere = new THREE.Mesh(
                new THREE.IcosahedronGeometry(0.20, 1),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.45, flatShading: true })
            );
            sphere.position.y = 0.55;
            sphere.castShadow = true;
            g.add(sphere);
            const eye = new THREE.Mesh(
                new THREE.SphereGeometry(0.07, 8, 6),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.6 })
            );
            eye.position.set(0, 0.56, -0.17);
            g.add(eye);
            const ant = new THREE.Mesh(
                new THREE.CylinderGeometry(0.015, 0.02, 0.25, 4),
                new THREE.MeshStandardMaterial({ color: 0xeab308, emissive: 0xeab308, emissiveIntensity: 0.6 })
            );
            ant.position.y = 0.82;
            g.add(ant);
            g.userData.isBot = true;
        } else {
            // Low-Poly-Dogmeat mit 4 Beinen, Ohren, rotem Halstuch & wedelndem Schwanz
            const furMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true });
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.36), furMat);
            body.position.y = 0.22;
            body.castShadow = true;
            g.add(body);
            const scarf = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.10, 0.10),
                new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.7, flatShading: true })
            );
            scarf.position.set(0, 0.26, -0.14);
            g.add(scarf);
            const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.20), furMat);
            head.position.set(0, 0.34, -0.22);
            head.castShadow = true;
            g.add(head);
            const earGeo = new THREE.ConeGeometry(0.04, 0.10, 4);
            const earL = new THREE.Mesh(earGeo, furMat); earL.position.set(-0.06, 0.45, -0.18); g.add(earL);
            const earR = new THREE.Mesh(earGeo, furMat); earR.position.set(0.06, 0.45, -0.18); g.add(earR);
            const legGeo = new THREE.BoxGeometry(0.06, 0.14, 0.06);
            for (const [lx, lz] of [[-0.08, -0.12], [0.08, -0.12], [-0.08, 0.12], [0.08, 0.12]]) {
                const l = new THREE.Mesh(legGeo, furMat);
                l.position.set(lx, 0.07, lz);
                g.add(l);
            }
            const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.16), furMat);
            tail.position.set(0, 0.28, 0.22);
            tail.rotation.x = 0.5;
            g.add(tail);
            g.userData.tail = tail;
        }
        return g;
    }

    _buildMonsterGroup(x, y) {
        const g = new THREE.Group();
        const variant = (x * 7 + y * 13) % 3;
        if (variant === 0) {
            // Skorpion / Krabbler
            const shellMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0x450a0a, emissiveIntensity: 0.35, roughness: 0.65, flatShading: true });
            const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.22, 6), shellMat);
            shell.position.y = 0.20;
            shell.castShadow = true;
            g.add(shell);
            const clawGeo = new THREE.BoxGeometry(0.10, 0.09, 0.26);
            const cL = new THREE.Mesh(clawGeo, shellMat); cL.position.set(-0.22, 0.28, -0.20); cL.rotation.y = 0.3; g.add(cL);
            const cR = new THREE.Mesh(clawGeo, shellMat); cR.position.set(0.22, 0.28, -0.20); cR.rotation.y = -0.3; g.add(cR);
            const sting = new THREE.Mesh(
                new THREE.ConeGeometry(0.08, 0.35, 5),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.7, flatShading: true })
            );
            sting.position.set(0, 0.45, 0.18);
            sting.rotation.x = -0.6;
            g.add(sting);
        } else if (variant === 1) {
            // Fliegender Ödland-Jäger mit schlagenden Flügeln
            const body = new THREE.Mesh(
                new THREE.IcosahedronGeometry(0.22, 0),
                new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0x450a0a, emissiveIntensity: 0.45, roughness: 0.6, flatShading: true })
            );
            body.position.y = 0.56;
            body.castShadow = true;
            g.add(body);
            const wingGeo = new THREE.BoxGeometry(0.38, 0.03, 0.18);
            const wingMat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.75, flatShading: true });
            const wingL = new THREE.Mesh(wingGeo, wingMat); wingL.position.set(-0.26, 0.62, 0); g.add(wingL);
            const wingR = new THREE.Mesh(wingGeo, wingMat); wingR.position.set(0.26, 0.62, 0); g.add(wingR);
            g.userData.wingL = wingL;
            g.userData.wingR = wingR;
        } else {
            // Humanoider Mutant / Ghul / Raider
            const mMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x450a0a, emissiveIntensity: 0.45, roughness: 0.7, flatShading: true });
            const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.46, 6), mMat);
            torso.position.y = 0.36;
            torso.castShadow = true;
            g.add(torso);
            const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), mMat);
            head.position.y = 0.68;
            head.castShadow = true;
            g.add(head);
            const eye = new THREE.Mesh(
                new THREE.BoxGeometry(0.18, 0.07, 0.08),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.4 })
            );
            eye.position.set(0, 0.68, -0.14);
            g.add(eye);
        }
        return g;
    }

    _buildWandererGroup() {
        const g = new THREE.Group();
        const coat = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.24, 0.52, 6),
            new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.75, flatShading: true })
        );
        coat.position.y = 0.28;
        coat.castShadow = true;
        g.add(coat);
        const head = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.15, 0),
            new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7, flatShading: true })
        );
        head.position.y = 0.64;
        g.add(head);
        const hat = new THREE.Mesh(
            new THREE.ConeGeometry(0.24, 0.16, 6),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
        );
        hat.position.y = 0.78;
        g.add(hat);
        const staff = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.025, 0.85, 4),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.9 })
        );
        staff.position.set(0.23, 0.42, 0);
        g.add(staff);
        return g;
    }

    _syncDynamicEntities(game) {
        const st = game.state;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const map = st.currentMap || [];
        const isDungeon = (st.dungeonLevel || 0) > 0;
        const expKey = isDungeon ? `d:${st.dungeonLevel}` : (st.sector ? `s:${st.sector.x},${st.sector.y}` : '');
        const expGrid = (typeof window !== 'undefined' && window.ExploredCodec && st.explored && st.explored[expKey])
            ? window.ExploredCodec.decodeGrid(st.explored[expKey], mw * mh)
            : null;

        const monsters = [];
        const wanderers = [];
        for (let y = 0; y < mh; y++) {
            const r = map[y];
            if (!r) continue;
            for (let x = 0; x < mw; x++) {
                const c = r[x];
                if (c !== 'M' && c !== 'W') continue;
                if (!isTileKnown(st, x, y, mw, mh, expGrid)) continue;
                if (c === 'M') monsters.push({ x, y });
                else wanderers.push({ x, y });
            }
        }
        const clouds = (typeof game.radWolkenImSektor === 'function')
            ? game.radWolkenImSektor()
            : (Array.isArray(st.radClouds) ? st.radClouds.filter(c => c && c.sektor && st.sector && c.sektor.x === st.sector.x && c.sektor.y === st.sector.y) : []);
        const campHere = Boolean(!isDungeon && st.camp && st.camp.sector && st.sector && st.camp.sector.x === st.sector.x && st.camp.sector.y === st.sector.y);
        const armorId = st?.equip?.armor?.id || '';
        const weaponId = st?.equip?.weapon?.id || '';
        const compId = st?.companion?.id || '';
        const coopPartner = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getPartnerPosition === 'function')
            ? window.CoopSession.getPartnerPosition()
            : null;
        const partnerKey = coopPartner && Number.isInteger(coopPartner.x) ? `${coopPartner.x},${coopPartner.y}` : '';
        const dynSig = `${armorId}|${weaponId}|${compId}|${partnerKey}|${campHere ? `${st.camp.x},${st.camp.y}` : ''}|M:${monsters.map(m => `${m.x},${m.y}`).join(';')}|W:${wanderers.map(w => `${w.x},${w.y}`).join(';')}|C:${clouds.map(c => `${c.x},${c.y},${c.radius}`).join(';')}`;

        if (dynSig === this.lastDynamicSig && this.playerGroup) return;
        this.lastDynamicSig = dynSig;

        this._clearGroup(this.dynamicGroup);
        this.entityCache.radOrbs = [];
        this.entityCache.campFlames = [];
        this.entityCache.monsters = [];

        this.playerGroup = this._buildPlayerGroup(st);
        this.dynamicGroup.add(this.playerGroup);

        if (st.companion && st.companion.id) {
            const compG = this._buildCompanionGroup(st.companion);
            this.dynamicGroup.add(compG);
            this.entityCache.companions = [compG];
        } else {
            this.entityCache.companions = [];
        }

        if (coopPartner && Number.isInteger(coopPartner.x) && Number.isInteger(coopPartner.y)) {
            const pg = new THREE.Group();
            const body = new THREE.Mesh(
                new THREE.CylinderGeometry(0.19, 0.22, 0.56, 7),
                new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x22d3ee, emissiveIntensity: 0.7, flatShading: true })
            );
            body.position.y = 0.34;
            pg.add(body);
            const hLift = (map[coopPartner.y] && map[coopPartner.y][coopPartner.x] === 'h' && !isDungeon) ? 0.58 : 0;
            pg.position.set(coopPartner.x - mw / 2 + 0.5, hLift, coopPartner.y - mh / 2 + 0.5);
            this.dynamicGroup.add(pg);
        }

        for (const m of monsters) {
            const mg = this._buildMonsterGroup(m.x, m.y);
            const hLift = (map[m.y] && map[m.y][m.x] === 'h' && !isDungeon) ? 0.58 : 0;
            mg.position.set(m.x - mw / 2 + 0.5, hLift, m.y - mh / 2 + 0.5);
            this.dynamicGroup.add(mg);
            this.entityCache.monsters.push({ group: mg, baseY: hLift, phase: m.x * 1.3 + m.y });
        }

        for (const w of wanderers) {
            const wg = this._buildWandererGroup();
            const hLift = (map[w.y] && map[w.y][w.x] === 'h' && !isDungeon) ? 0.58 : 0;
            wg.position.set(w.x - mw / 2 + 0.5, hLift, w.y - mh / 2 + 0.5);
            this.dynamicGroup.add(wg);
        }

        if (campHere) {
            const cg = new THREE.Group();
            const tent = new THREE.Mesh(
                new THREE.ConeGeometry(0.55, 0.65, 4),
                new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.85, flatShading: true })
            );
            tent.rotation.y = Math.PI / 4;
            tent.position.y = 0.33;
            tent.castShadow = true;
            cg.add(tent);

            const flame = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.16, 0),
                new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.8 })
            );
            flame.position.set(0.42, 0.22, 0.36);
            cg.add(flame);
            this.entityCache.campFlames.push(flame);

            const hLift = (map[st.camp.y] && map[st.camp.y][st.camp.x] === 'h') ? 0.58 : 0;
            cg.position.set(st.camp.x - mw / 2 + 0.5, hLift, st.camp.y - mh / 2 + 0.5);
            this.dynamicGroup.add(cg);
        }

        for (const cl of clouds) {
            const r = Math.max(1.2, Number(cl.radius) || 2.5);
            const orb = new THREE.Mesh(
                this._sharedGeo.orb,
                new THREE.MeshStandardMaterial({
                    color: 0x84cc16,
                    emissive: 0x39ff14,
                    emissiveIntensity: 0.75,
                    transparent: true,
                    opacity: 0.26,
                    roughness: 0.2,
                    depthWrite: false
                })
            );
            orb.scale.set(r * 1.5, r * 0.75, r * 1.5);
            orb.position.set(cl.x - mw / 2 + 0.5, 0.45, cl.y - mh / 2 + 0.5);
            this.dynamicGroup.add(orb);
            this.entityCache.radOrbs.push({ mesh: orb, baseScale: r, phase: cl.x + cl.y });
        }
    }

    _syncWeatherParticles(weatherStatus, timeMs) {
        if (!this.fxGroup) return;
        const particlesOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
        if (!particlesOn) {
            if (this.entityCache.weatherPts) {
                this._clearGroup(this.fxGroup);
                this.entityCache.weatherPts = null;
            }
            return;
        }
        const kind = (weatherStatus && weatherStatus.kind) ? weatherStatus.kind : 'clear';
        if (!this.entityCache.weatherPts || this.entityCache.weatherKind !== kind) {
            this._clearGroup(this.fxGroup);
            const count = 160;
            const pos = new Float32Array(count * 3);
            for (let i = 0; i < count; i++) {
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
                size: kind === 'rain' ? 0.14 : 0.20,
                transparent: true,
                opacity: kind === 'clear' ? 0.35 : 0.75
            });
            const pts = new THREE.Points(geo, mat);
            this.fxGroup.add(pts);
            this.entityCache.weatherPts = pts;
            this.entityCache.weatherKind = kind;
        }
        const pts = this.entityCache.weatherPts;
        if (pts && pts.geometry && pts.geometry.attributes && pts.geometry.attributes.position) {
            const arr = pts.geometry.attributes.position.array;
            const fallSpeed = kind === 'rain' ? 0.16 : (kind === 'radstorm' ? 0.08 : 0.02);
            const driftX = kind === 'sandstorm' ? 0.12 : 0.015;
            for (let i = 0; i < arr.length; i += 3) {
                arr[i] += driftX;
                arr[i + 1] -= fallSpeed;
                if (arr[i] > 23) arr[i] = -23;
                if (arr[i + 1] < 0.3) arr[i + 1] = 9.0;
            }
            pts.geometry.attributes.position.needsUpdate = true;
            if (kind === 'clear') {
                pts.rotation.y = timeMs * 0.00008;
            }
        }
    }

    _updateAtmosphere(game, timePhase, weatherStatus) {
        const pal = getBiomePalette(game.state?.currentBiome);
        const lightingOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('dayNightLighting'));
        const phase = typeof timePhase === 'number' ? timePhase : 0.5;
        let darkness = 0;
        if (lightingOn) {
            const mins = phase * 1440;
            if (mins >= 1200 || mins < 360) darkness = 0.85;
            else if (mins >= 360 && mins < 480) darkness = 0.85 - ((mins - 360) / 120) * 0.85;
            else if (mins >= 1080 && mins < 1200) darkness = ((mins - 1080) / 120) * 0.85;
        }
        const dayCol = new THREE.Color(pal.skyDay);
        const nightCol = new THREE.Color(pal.skyNight);
        const duskCol = new THREE.Color(pal.skyDusk);
        const sky = darkness > 0.45
            ? duskCol.clone().lerp(nightCol, (darkness - 0.45) / 0.4)
            : dayCol.clone().lerp(duskCol, darkness / 0.45);
        if (weatherStatus && weatherStatus.kind === 'radstorm') {
            sky.lerp(new THREE.Color(0x1f3a11), 0.5);
        } else if (weatherStatus && weatherStatus.kind === 'sandstorm') {
            sky.lerp(new THREE.Color(0x5c4223), 0.45);
        }

        if (this.scene) {
            this.scene.background = sky;
            if (this.scene.fog) this.scene.fog.color.copy(sky);
        }
        if (this.ambientLight) this.ambientLight.intensity = 1.15 - darkness * 0.72;
        if (this.sunLight) this.sunLight.intensity = 1.35 - darkness * 1.15;
        if (this.flashlight) this.flashlight.intensity = darkness > 0.12 ? (darkness * 4.2) : 0;
    }

    _drawMinimapRadar(game, timeMs) {
        if (!this.radarCtx || !this.radarCanvas || typeof game.drawSectorRadar !== 'function') return;
        const r = this.radarCtx;
        r.clearRect(0, 0, this.radarCanvas.width, this.radarCanvas.height);
        const fakeViewW = 700;
        const prevRect = game._lastRadarRect;
        r.save();
        r.translate(-(fakeViewW - 76 - 14), -36);
        try {
            game.drawSectorRadar(r, fakeViewW, 400, timeMs);
        } catch (_) {}
        r.restore();
        game._lastRadarRect = prevRect;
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
        this._syncWeatherParticles(weatherStatus, timeMs);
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
        const playerLift = (map[pyInt] && map[pyInt][pxInt] === 'h' && !isDungeon) ? 0.58 : 0;
        const isMoving = Math.abs(vx - st.player.x) > 0.02 || Math.abs(vy - st.player.y) > 0.02;
        const bob = isMoving ? Math.abs(Math.sin(timeMs * 0.015)) * 0.07 : Math.sin(timeMs * 0.003) * 0.015;

        if (this.playerGroup) {
            this.playerGroup.position.set(wx, playerLift + bob, wz);
            this.playerGroup.rotation.y = -(st.player.rot || 0);
            if (this.playerGroup.userData.legL && this.playerGroup.userData.legR) {
                const swing = isMoving ? Math.sin(timeMs * 0.02) * 0.55 : 0;
                this.playerGroup.userData.legL.rotation.x = swing;
                this.playerGroup.userData.legR.rotation.x = -swing;
            }
        }

        if (this.entityCache.companions.length) {
            const c = this.entityCache.companions[0];
            const hoverY = c.userData.isBot ? Math.sin(timeMs * 0.005) * 0.08 : 0;
            c.position.set(wx - 0.55, playerLift + hoverY, wz + 0.45);
            c.rotation.y = -(st.player.rot || 0);
            if (c.userData.tail) {
                c.userData.tail.rotation.y = Math.sin(timeMs * 0.016) * 0.45;
            }
        }

        if (this.flashlight && this.flashTarget) {
            const pRot = st.player.rot || 0;
            this.flashlight.position.set(wx, playerLift + 0.9, wz);
            this.flashTarget.position.set(wx + Math.sin(pRot) * 6, playerLift, wz - Math.cos(pRot) * 6);
            this.flashTarget.updateMatrixWorld();
        }

        if (this.waterMesh && this.entityCache.animatedWaterBase.length) {
            const d = new THREE.Object3D();
            for (const w of this.entityCache.animatedWaterBase) {
                const wave = Math.sin(timeMs * 0.0028 + w.x * 0.7 + w.z * 0.5) * 0.035;
                d.position.set(w.x, w.baseY + wave, w.z);
                d.scale.set(1, 1, 1);
                d.updateMatrix();
                this.waterMesh.setMatrixAt(w.i, d.matrix);
            }
            this.waterMesh.instanceMatrix.needsUpdate = true;
        }
        for (const tl of this.entityCache.towerLights) {
            tl.mesh.rotation.y = timeMs * 0.002 + tl.phase;
            tl.mesh.position.y = tl.baseY + Math.sin(timeMs * 0.004 + tl.phase) * 0.06;
        }
        for (const ro of this.entityCache.radOrbs) {
            const s = 1 + Math.sin(timeMs * 0.0025 + ro.phase) * 0.08;
            ro.mesh.scale.set(ro.baseScale * 1.5 * s, ro.baseScale * 0.75 * s, ro.baseScale * 1.5 * s);
            ro.mesh.rotation.y = timeMs * 0.0005;
        }
        for (const fl of this.entityCache.campFlames) {
            fl.scale.setScalar(0.85 + Math.sin(timeMs * 0.015) * 0.25);
            fl.rotation.y = timeMs * 0.004;
        }
        for (const mo of this.entityCache.monsters) {
            mo.group.position.y = mo.baseY + Math.sin(timeMs * 0.004 + mo.phase) * 0.04;
            if (mo.group.userData.wingL && mo.group.userData.wingR) {
                const flap = Math.sin(timeMs * 0.025 + mo.phase) * 0.45;
                mo.group.userData.wingL.rotation.z = flap;
                mo.group.userData.wingR.rotation.z = -flap;
            }
        }

        this.orbit.targetX += (wx - this.orbit.targetX) * 0.16;
        this.orbit.targetZ += (wz - this.orbit.targetZ) * 0.16;
        const horiz = Math.cos(this.orbit.pitch) * this.orbit.distance;
        const vert = Math.sin(this.orbit.pitch) * this.orbit.distance;
        this.camera.position.set(
            this.orbit.targetX + Math.sin(this.orbit.yaw) * horiz,
            playerLift + vert,
            this.orbit.targetZ + Math.cos(this.orbit.yaw) * horiz
        );
        this.camera.lookAt(this.orbit.targetX, playerLift + 0.35, this.orbit.targetZ);

        this.renderer.render(this.scene, this.camera);
        this._drawMinimapRadar(game, timeMs);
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
            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
        } catch (err) {
            throw new Error('WorldMap WebGL init failed: ' + (err && err.message));
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.id = 'worldmap-holo-canvas';
        renderer.domElement.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none';
        container.appendChild(renderer.domElement);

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

        this.holo.container = container;
        this.holo.renderer = renderer;
        this.holo.scene = scene;
        this.holo.camera = camera;
        this.holo.rootGroup = rootGroup;
        this.holo.terrainGroup = terrainGroup;
        this.holo.markerGroup = markerGroup;
        this.holo.hoverRing = hoverRing;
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
        if (this.holo.renderer) {
            try { this.holo.renderer.dispose(); } catch (_) {}
            this.holo.renderer = null;
        }
        if (this.holo.container && this.holo.container.parentElement) {
            this.holo.container.parentElement.removeChild(this.holo.container);
        }
        this.holo.container = null;
        this.holo.scene = null;
        this.holo.camera = null;
        this.holo.terrainGroup = null;
        this.holo.markerGroup = null;
        this.holo.terrainMesh = null;
        this.holo.playerBeacon = null;
        this.holo.caravanPin = null;
        this.holo.poiMeshes = [];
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
        // Weltkarte misst 30x30 Units (3 Units pro Sektor)
        const scale = 3.0;
        this.holo.orbit.targetX = ((sec.x + px / mw) - ww / 2) * scale;
        this.holo.orbit.targetZ = ((sec.y + py / mh) - wh / 2) * scale;
        this.holo.orbit.distance = 28;
    }

    _sampleWorldElevation(gx, gy) {
        const wg = (typeof window !== 'undefined' && window.WorldGen) ? window.WorldGen : null;
        if (wg && typeof wg.getElevationAtGlobal === 'function') {
            const e = wg.getElevationAtGlobal(gx, gy);
            const river = (typeof wg.isGlobalRiver === 'function' && wg.isGlobalRiver(gx, gy));
            return river ? Math.max(-0.18, e * 0.5 - 0.35) : e;
        }
        return 0.35;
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
        if (h.terrainMesh) {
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
            h.pointer.down = true;
            h.pointer.dragging = false;
            h.pointer.startX = e.clientX;
            h.pointer.startY = e.clientY;
            h.pointer.lastX = e.clientX;
            h.pointer.lastY = e.clientY;
        });

        dom.addEventListener('pointermove', (e) => {
            if (!this.isWorldMapMounted()) return;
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
                return;
            }
            const ww = Game.WORLD_W || 10;
            const wh = Game.WORLD_H || 10;
            h.hoverRing.position.set(
                (hit.sx + 0.5 - ww / 2) * 3.0,
                Math.max(0.25, (hit.point ? hit.point.y : 0.4) + 0.2),
                (hit.sy + 0.5 - wh / 2) * 3.0
            );
            h.hoverRing.visible = true;
        });

        const endPointer = (e) => {
            if (!h.pointer.down) return;
            const wasDrag = h.pointer.dragging;
            h.pointer.down = false;
            h.pointer.dragging = false;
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
            h.pointer.down = false;
            h.pointer.dragging = false;
            if (h.hoverRing) h.hoverRing.visible = false;
        });
    }

    _buildWorldMapRelief(ui, game) {
        const h = this.holo;
        this._clearGroup(h.terrainGroup);
        this._clearGroup(h.markerGroup);
        h.poiMeshes = [];
        h.playerBeacon = null;
        h.caravanPin = null;

        const st = game.state;
        const ww = game.WORLD_W || 10;
        const wh = game.WORLD_H || 10;
        const mw = game.MAP_W || 50;
        const mh = game.MAP_H || 50;
        const totalW = ww * mw;
        const totalH = wh * mh;
        const segs = 100;
        const size = ww * 3.0; // 30x30 Units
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
                // Vorkriegs-Hologramm-Grün im unerforschten Nebel
                const gVal = 0.16 + e * 0.55;
                col.setRGB(0.03, gVal, 0.08 + e * 0.12);
            } else if (e > 0.72) {
                col.setHex(0xe2e8f0); // Verschneite Berggipfel
            } else if (e > 0.58) {
                col.setHex(0x84cc16); // Anhöhen / Gebirgshang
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
        const terrainMesh = new THREE.Mesh(geo, mat);
        h.terrainMesh = terrainMesh;
        h.terrainGroup.add(terrainMesh);

        // Feines Hologramm-Wireframe-Gitter über dem 3D-Relief
        const wireMat = new THREE.MeshBasicMaterial({
            color: 0x39ff14,
            wireframe: true,
            transparent: true,
            opacity: 0.14
        });
        const wireMesh = new THREE.Mesh(geo, wireMat);
        wireMesh.position.y = 0.02;
        h.terrainGroup.add(wireMesh);

        // Hologramm-Projektor-Sockelring unter der Weltkarte
        const baseRing = new THREE.Mesh(
            new THREE.BoxGeometry(size + 0.8, 0.7, size + 0.8),
            new THREE.MeshStandardMaterial({ color: 0x052e16, emissive: 0x064e3b, emissiveIntensity: 0.35, roughness: 0.8 })
        );
        baseRing.position.y = -0.75;
        h.terrainGroup.add(baseRing);

        // Sektor-Rasterlinien (10x10 Sektoren)
        const grid = new THREE.GridHelper(size, ww, 0x39ff14, 0x14532d);
        grid.position.y = 0.04;
        grid.material.transparent = true;
        grid.material.opacity = 0.25;
        h.terrainGroup.add(grid);

        const toHoloPos = (sx, sy, subX = 0.5, subY = 0.5) => {
            const gx = Math.max(0, Math.min(totalW - 1, Math.floor((sx + subX) * mw)));
            const gy = Math.max(0, Math.min(totalH - 1, Math.floor((sy + subY) * mh)));
            const e = (wg && typeof wg.getElevationAtGlobal === 'function') ? wg.getElevationAtGlobal(gx, gy) : 0.35;
            const y = Math.pow(Math.max(0, e), 1.45) * 4.6;
            return new THREE.Vector3(((sx + subX) - ww / 2) * 3.0, y, ((sy + subY) - wh / 2) * 3.0);
        };

        // Spieler-Beacon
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

        // Entdeckte POIs als leuchtende Hologramm-Pins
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
                h.poiMeshes.push({ mesh: pin, baseY: pos.y + 1.1 });
            }
        }

        // Karawanenroute & aktiver Handelszug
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

        // Aktives Navigationsziel als helle 3D-Linie + Ziel-Säule
        const nav = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function') ? Navigation.stand() : null;
        if (nav && st.sector) {
            const a = toHoloPos(st.sector.x, st.sector.y, st.player.x / mw, st.player.y / mh);
            const b = toHoloPos(nav.x, nav.y, 0.5, 0.5);
            a.y += 0.45;
            b.y += 0.45;
            const navGeo = new THREE.BufferGeometry().setFromPoints([a, b]);
            h.markerGroup.add(new THREE.Line(navGeo, new THREE.LineBasicMaterial({ color: 0x22d3ee })));
            const targetRing = new THREE.Mesh(
                new THREE.RingGeometry(0.65, 0.9, 16),
                new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide })
            );
            targetRing.rotation.x = -Math.PI / 2;
            targetRing.position.set(b.x, b.y + 0.1, b.z);
            h.markerGroup.add(targetRing);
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
        if (h.playerBeacon) {
            h.playerBeacon.rotation.y = timeMs * 0.0025;
            h.playerBeacon.position.y = 3.2 + Math.sin(timeMs * 0.004) * 0.18;
        }
        if (h.caravanPin) {
            h.caravanPin.rotation.y = -timeMs * 0.003;
        }
        for (let i = 0; i < h.poiMeshes.length; i++) {
            const p = h.poiMeshes[i];
            p.mesh.rotation.y = timeMs * 0.0018 + i;
            p.mesh.position.y = p.baseY + Math.sin(timeMs * 0.003 + i) * 0.08;
        }
        const horiz = Math.cos(h.orbit.pitch) * h.orbit.distance;
        const vert = Math.sin(h.orbit.pitch) * h.orbit.distance;
        h.camera.position.set(
            h.orbit.targetX + Math.sin(h.orbit.yaw) * horiz,
            vert,
            h.orbit.targetZ + Math.cos(h.orbit.yaw) * horiz
        );
        h.camera.lookAt(h.orbit.targetX, 0.8, h.orbit.targetZ);
        h.renderer.render(h.scene, h.camera);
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
        const sig = `${seed}|${st.sector?.x},${st.sector?.y}|${st.player?.x},${st.player?.y}|${expCount}|${navSig}`;
        if (sig !== this.holo.lastSig) {
            this.holo.lastSig = sig;
            this._buildWorldMapRelief(ui, game);
        }
        return this.renderWorldMapFrame();
    }
}

window.World3DEngine = new World3DController();
export { BIOME_PALETTES, getBiomePalette, getWeaponStyle, World3DController };
