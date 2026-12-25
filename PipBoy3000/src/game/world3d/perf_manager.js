// Pip-Boy 3003 — 3D-Performance-, GPU-Ressourcen- & LOD-Manager
//
// 1. Misst Frame-Zeiten & FPS (EMA) und skaliert bei anhaltender Last automatisch
//    zwischen 'high' -> 'medium' -> 'low' (mit Cooldown & Erholung bis preferredTier).
// 2. Entsorgt beim Sektorwechsel und Unmount rekursiv alle nicht-geteilten Geometrien,
//    Materialien und Texturen (Schutz gegen WebGL-Speicherlecks).
// 3. Wendet distanzbasiertes LOD & Sichtbarkeits-Culling auf Sektor-POI-Props an.

export const LOD_RADII_BY_TIER = {
    low: { detailRadius: 10, cullRadius: 18 },
    medium: { detailRadius: 15, cullRadius: 26 },
    high: { detailRadius: 22, cullRadius: 38 }
};

export function resolveLodRadii(tier) {
    if (tier === 'low') return LOD_RADII_BY_TIER.low;
    if (tier === 'high') return LOD_RADII_BY_TIER.high;
    return LOD_RADII_BY_TIER.medium;
}

export function disposeRendererWithContextLoss(renderer) {
    if (!renderer) return;
    try {
        if (typeof renderer.forceContextLoss === 'function') renderer.forceContextLoss();
    } catch (_) {}
    try {
        if (typeof renderer.dispose === 'function') renderer.dispose();
    } catch (_) {}
}

const TIER_ORDER = ['low', 'medium', 'high'];

export class PerfQualityMonitor {
    constructor(preferredTier = 'medium', autoEnabled = true) {
        this.preferredTier = TIER_ORDER.includes(preferredTier) ? preferredTier : 'medium';
        this.activeTier = this.preferredTier;
        this.autoEnabled = Boolean(autoEnabled);
        this.emaFps = 60;
        this.lastFps = 60;
        this.lastFrameMs = 0;
        this.lastScaleChangeMs = 0;
        this.lowStreak = 0;
        this.stallStreak = 0;
        this.highStreak = 0;
        this.totalFrames = 0;
        this.scaleDownCount = 0;
        this.scaleUpCount = 0;
        this.disposedObjects = 0;
        this.culledPois = 0;
        this.lodTrimmedDetails = 0;
    }

    setPreferredTier(tier, resetActive = true) {
        const norm = TIER_ORDER.includes(tier) ? tier : 'medium';
        this.preferredTier = norm;
        if (resetActive) {
            this.activeTier = norm;
        } else {
            const prefIdx = TIER_ORDER.indexOf(norm);
            const actIdx = TIER_ORDER.indexOf(this.activeTier);
            if (actIdx > prefIdx) this.activeTier = norm;
        }
        this.lowStreak = 0;
        this.stallStreak = 0;
        this.highStreak = 0;
        return this.activeTier;
    }

    setAutoEnabled(enabled) {
        this.autoEnabled = Boolean(enabled);
        this.lowStreak = 0;
        this.stallStreak = 0;
        this.highStreak = 0;
        if (!this.autoEnabled) {
            this.activeTier = this.preferredTier;
        }
        return this.autoEnabled;
    }

    recordFrame(nowMs = Date.now(), explicitDtMs = null, opts = null) {
        this.totalFrames++;
        let dt = Number.isFinite(explicitDtMs) ? explicitDtMs : 0;
        if (!Number.isFinite(explicitDtMs) || dt <= 0) {
            if (this.lastFrameMs > 0 && nowMs > this.lastFrameMs) {
                dt = nowMs - this.lastFrameMs;
            } else {
                this.lastFrameMs = nowMs;
                return { changed: false, nextTier: this.activeTier, reason: 'init', emaFps: this.emaFps };
            }
        }
        this.lastFrameMs = nowMs;

        const renderMs = opts && Number.isFinite(opts.renderMs) ? opts.renderMs : 0;
        const hidden = Boolean(opts && opts.hidden);

        // Lange Tab-Pausen (> 2.5s) verwerfen, aktive Render-Stalls (450..2500ms) hingegen als Last werten
        if (dt < 4 || dt > 2500 || (dt > 450 && hidden)) {
            return { changed: false, nextTier: this.activeTier, reason: dt < 4 ? 'same_frame' : 'pause_skip', emaFps: this.emaFps };
        }
        const isStall = dt > 450 || renderMs >= 110;
        const clampedDt = Math.min(dt, 450);
        const instFps = Math.min(120, 1000 / clampedDt);
        this.lastFps = instFps;
        this.emaFps = this.emaFps * 0.88 + instFps * 0.12;

        if (!this.autoEnabled) {
            return { changed: false, nextTier: this.activeTier, reason: 'auto_disabled', emaFps: this.emaFps };
        }

        const curIdx = TIER_ORDER.indexOf(this.activeTier);
        const prefIdx = TIER_ORDER.indexOf(this.preferredTier);
        const sinceSwitch = this.lastScaleChangeMs > 0 ? (nowMs - this.lastScaleChangeMs) : Infinity;

        if (isStall) {
            this.stallStreak++;
            this.lowStreak += 6;
            this.highStreak = 0;
            if ((this.stallStreak >= 4 || this.lowStreak >= 36) && curIdx > 0 && sinceSwitch >= 1800) {
                const nextTier = TIER_ORDER[curIdx - 1];
                this.activeTier = nextTier;
                this.lastScaleChangeMs = nowMs;
                this.lowStreak = 0;
                this.stallStreak = 0;
                this.scaleDownCount++;
                return { changed: true, nextTier, reason: 'render_stall', emaFps: this.emaFps };
            }
        } else if (instFps < 27 && this.emaFps < 28) {
            this.lowStreak++;
            this.stallStreak = Math.max(0, this.stallStreak - 1);
            this.highStreak = 0;
            if (this.lowStreak >= 36 && curIdx > 0 && sinceSwitch >= 3500) {
                const nextTier = TIER_ORDER[curIdx - 1];
                this.activeTier = nextTier;
                this.lastScaleChangeMs = nowMs;
                this.lowStreak = 0;
                this.stallStreak = 0;
                this.scaleDownCount++;
                return { changed: true, nextTier, reason: 'fps_drop', emaFps: this.emaFps };
            }
        } else if (this.emaFps >= 52 && curIdx < prefIdx) {
            this.highStreak++;
            this.lowStreak = Math.max(0, this.lowStreak - 1);
            this.stallStreak = 0;
            if (this.highStreak >= 120 && sinceSwitch >= 10000) {
                const nextTier = TIER_ORDER[curIdx + 1];
                this.activeTier = nextTier;
                this.lastScaleChangeMs = nowMs;
                this.highStreak = 0;
                this.scaleUpCount++;
                return { changed: true, nextTier, reason: 'fps_recover', emaFps: this.emaFps };
            }
        } else {
            this.lowStreak = Math.max(0, this.lowStreak - 1);
            this.stallStreak = Math.max(0, this.stallStreak - 1);
            if (this.emaFps < 48) this.highStreak = 0;
        }

        return { changed: false, nextTier: this.activeTier, reason: 'steady', emaFps: this.emaFps };
    }

    getStats() {
        return {
            fps: Math.round(this.emaFps),
            instantFps: Math.round(this.lastFps),
            activeTier: this.activeTier,
            preferredTier: this.preferredTier,
            autoEnabled: this.autoEnabled,
            totalFrames: this.totalFrames,
            scaleDownCount: this.scaleDownCount,
            scaleUpCount: this.scaleUpCount,
            disposedObjects: this.disposedObjects,
            culledPois: this.culledPois,
            lodTrimmedDetails: this.lodTrimmedDetails
        };
    }
}

export function collectSharedAssetSet(sharedGeo, sharedMat, pbrMaps, envMap = null) {
    const protectedSet = new Set();
    const addObjValues = (obj) => {
        if (!obj || typeof obj !== 'object') return;
        for (const val of Object.values(obj)) {
            if (!val) continue;
            protectedSet.add(val);
            if (val.map) protectedSet.add(val.map);
            if (val.bumpMap) protectedSet.add(val.bumpMap);
            if (val.roughnessMap) protectedSet.add(val.roughnessMap);
            if (val.metalnessMap) protectedSet.add(val.metalnessMap);
            if (val.emissiveMap) protectedSet.add(val.emissiveMap);
            if (val.alphaMap) protectedSet.add(val.alphaMap);
        }
    };
    addObjValues(sharedGeo);
    addObjValues(sharedMat);
    addObjValues(pbrMaps);
    if (envMap) protectedSet.add(envMap);
    return protectedSet;
}

const TEX_SLOTS = ['map', 'bumpMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'normalMap'];

function disposeMaterialSafe(mat, sharedSet, seen) {
    if (!mat || (sharedSet && sharedSet.has(mat)) || seen.has(mat)) return 0;
    seen.add(mat);
    let count = 0;
    for (const slot of TEX_SLOTS) {
        const tex = mat[slot];
        if (tex && (!sharedSet || !sharedSet.has(tex)) && !seen.has(tex)) {
            seen.add(tex);
            if (typeof tex.dispose === 'function') {
                try { tex.dispose(); count++; } catch (_) {}
            }
        }
    }
    if (typeof mat.dispose === 'function') {
        try { mat.dispose(); count++; } catch (_) {}
    }
    return count;
}

export function disposeObjectTree(root, sharedSet = null, removeChildren = true) {
    if (!root) return 0;
    const seen = new Set();
    let disposed = 0;

    const visit = (node) => {
        if (!node) return;
        if (Array.isArray(node.children)) {
            for (let i = node.children.length - 1; i >= 0; i--) {
                visit(node.children[i]);
            }
        }
        if (node.geometry && (!sharedSet || !sharedSet.has(node.geometry)) && !seen.has(node.geometry)) {
            seen.add(node.geometry);
            if (typeof node.geometry.dispose === 'function') {
                try { node.geometry.dispose(); disposed++; } catch (_) {}
            }
        }
        if (node.material) {
            if (Array.isArray(node.material)) {
                for (const m of node.material) disposed += disposeMaterialSafe(m, sharedSet, seen);
            } else {
                disposed += disposeMaterialSafe(node.material, sharedSet, seen);
            }
        }
    };

    visit(root);
    if (removeChildren && Array.isArray(root.children)) {
        while (root.children.length > 0) {
            const child = root.children.pop();
            if (typeof root.remove === 'function') {
                try { root.remove(child); } catch (_) {}
            }
        }
    }
    return disposed;
}

export function tagPoiLodDetails(poiGroup) {
    if (!poiGroup || !Array.isArray(poiGroup.children) || poiGroup.children.length < 3) return poiGroup;
    poiGroup.userData = poiGroup.userData || {};
    poiGroup.userData.isPoiLodRoot = true;
    for (let i = 0; i < poiGroup.children.length; i++) {
        const ch = poiGroup.children[i];
        if (!ch) continue;
        ch.userData = ch.userData || {};
        if (ch.userData.keepInLod) continue;
        // Erstes Haupt-Element (Basis/Hülle) immer behalten; kleine oder sekundäre Deko-Teile im Fern-LOD abkürzen
        if (i >= 2) {
            ch.userData.isLodDetail = true;
        }
    }
    return poiGroup;
}

export function applySectorLodAndCulling(staticGroup, playerX, playerZ, tier = 'medium') {
    const out = { culled: 0, trimmed: 0, totalPois: 0 };
    if (!staticGroup || !Array.isArray(staticGroup.children)) return out;
    const { detailRadius, cullRadius } = resolveLodRadii(tier);
    const detailR2 = detailRadius * detailRadius;
    const cullR2 = cullRadius * cullRadius;

    for (let i = 0; i < staticGroup.children.length; i++) {
        const child = staticGroup.children[i];
        if (!child || !child.userData) continue;
        if (!child.userData.isPoiLodRoot || child.userData.neverCull) continue;
        out.totalPois++;
        const pos = child.position || { x: 0, z: 0 };
        const dx = (Number(pos.x) || 0) - (Number(playerX) || 0);
        const dz = (Number(pos.z) || 0) - (Number(playerZ) || 0);
        const d2 = dx * dx + dz * dz;

        if (d2 > cullR2) {
            child.visible = false;
            out.culled++;
            continue;
        }
        child.visible = true;
        const showDetail = d2 <= detailR2;
        if (Array.isArray(child.children)) {
            for (let j = 0; j < child.children.length; j++) {
                const sub = child.children[j];
                if (sub && sub.userData && sub.userData.isLodDetail) {
                    sub.visible = showDetail;
                    if (!showDetail) out.trimmed++;
                }
            }
        }
    }
    return out;
}

export class FxMeshPool {
    constructor({ maxPerKind = 24 } = {}) {
        this.maxPerKind = Math.max(4, Number(maxPerKind) || 24);
        this._pools = new Map();
        this.hits = 0;
        this.misses = 0;
        this.recycled = 0;
        this.disposed = 0;
    }

    _bucket(kind) {
        const key = String(kind || 'default');
        let b = this._pools.get(key);
        if (!b) {
            b = { active: new Set(), free: [] };
            this._pools.set(key, b);
        }
        return b;
    }

    acquire(kind, factory) {
        const b = this._bucket(kind);
        let mesh = b.free.pop();
        if (mesh) {
            this.hits++;
            mesh.visible = true;
            if (mesh.scale && typeof mesh.scale.set === 'function') mesh.scale.set(1, 1, 1);
            if (mesh.rotation && typeof mesh.rotation.set === 'function') mesh.rotation.set(0, 0, 0);
        } else {
            this.misses++;
            mesh = typeof factory === 'function' ? factory() : null;
            if (mesh) mesh.visible = true;
        }
        if (mesh) b.active.add(mesh);
        return mesh;
    }

    release(kind, mesh) {
        if (!mesh) return false;
        const b = this._bucket(kind);
        b.active.delete(mesh);
        mesh.visible = false;
        if (mesh.scale && typeof mesh.scale.set === 'function') mesh.scale.set(1, 1, 1);
        if (b.free.length < this.maxPerKind) {
            b.free.push(mesh);
            this.recycled++;
            return true;
        }
        if (mesh.parent && typeof mesh.parent.remove === 'function') {
            try { mesh.parent.remove(mesh); } catch (_) {}
        }
        if (mesh.material && typeof mesh.material.dispose === 'function') {
            try { mesh.material.dispose(); } catch (_) {}
        }
        this.disposed++;
        return false;
    }

    clear(disposeAll = false) {
        for (const b of this._pools.values()) {
            const items = [...b.active, ...b.free];
            b.active.clear();
            b.free.length = 0;
            for (const mesh of items) {
                if (!mesh) continue;
                mesh.visible = false;
                if (disposeAll) {
                    if (mesh.parent && typeof mesh.parent.remove === 'function') {
                        try { mesh.parent.remove(mesh); } catch (_) {}
                    }
                    if (mesh.material && typeof mesh.material.dispose === 'function') {
                        try { mesh.material.dispose(); } catch (_) {}
                    }
                    this.disposed++;
                } else if (b.free.length < this.maxPerKind) {
                    b.free.push(mesh);
                }
            }
        }
        if (disposeAll) this._pools.clear();
    }

    getStats() {
        let active = 0;
        let pooled = 0;
        for (const b of this._pools.values()) {
            active += b.active.size;
            pooled += b.free.length;
        }
        const total = this.hits + this.misses;
        return {
            active,
            pooled,
            hits: this.hits,
            misses: this.misses,
            recycled: this.recycled,
            disposed: this.disposed,
            hitRate: total > 0 ? Number((this.hits / total).toFixed(3)) : 1
        };
    }
}

