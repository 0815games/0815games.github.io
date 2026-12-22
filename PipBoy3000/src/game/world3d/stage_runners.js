// Pip-Boy 3003 — Ausgelagerte Stage-Runner für Vault-101-Cinematics & 3D-Vorschauen
import * as THREE from 'three';
import { resolveEnemyArchId } from './palette.js';
import { createSceneWebGLRenderer, buildVaultSceneContent } from './scenes_diorama.js';
import {
    buildItemPreviewContent,
    buildCaravanPreviewContent,
    buildWorldPoiPreviewContent,
    buildCookingPotPreviewContent
} from './preview_models.js';
import { buildDungeonPortalPreviewContent } from './dungeon_props.js';
import { tryAttachOptionalGlb } from './asset_loader.js';
import { disposeObjectTree } from './perf_manager.js';

export function mountVaultStage(v, hostEl, onFrameFn) {
    if (typeof document === 'undefined' || !hostEl) return false;
    unmountVaultStage(v);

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

    v.mounted = true;
    v.container = hostEl;
    v.renderer = renderer;
    v.scene = scene;
    v.camera = camera;
    v.parts = parts;
    v.startedAt = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();

    if (typeof window !== 'undefined') window.addEventListener('resize', v.boundResize);
    if (typeof onFrameFn === 'function') onFrameFn();
    const tick = () => {
        if (!v.mounted) { v.rafId = null; return; }
        if (typeof onFrameFn === 'function') onFrameFn();
        if (typeof requestAnimationFrame === 'function') {
            v.rafId = requestAnimationFrame(tick);
        }
    };
    if (typeof requestAnimationFrame === 'function') {
        v.rafId = requestAnimationFrame(tick);
    }
    return true;
}

export function resizeVaultStage(v) {
    if (!v.mounted || !v.container || !v.renderer || !v.camera) return;
    const w = Math.max(320, v.container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 640) || 640);
    const h = Math.max(240, v.container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 480) || 480);
    v.camera.aspect = w / h;
    v.camera.updateProjectionMatrix();
    v.renderer.setSize(w, h, false);
}

export function renderVaultStageFrame(v) {
    if (!v.mounted || !v.renderer || !v.scene || !v.camera || !v.parts) return false;
    const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const elapsed = Math.max(0, (now - v.startedAt) / 1000);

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

export function unmountVaultStage(v, sharedSet = null) {
    if (v.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(v.rafId);
    v.rafId = null;
    if (typeof window !== 'undefined') window.removeEventListener('resize', v.boundResize);
    const disposed = v.scene ? disposeObjectTree(v.scene, sharedSet) : 0;
    if (v.renderer) {
        const r = v.renderer;
        v.renderer = null;
        try { if (typeof r.forceContextLoss === 'function') r.forceContextLoss(); } catch (_) {}
        try { r.dispose(); } catch (_) {}
    }
    const c = typeof document !== 'undefined' ? document.getElementById('vault-3d-canvas') : null;
    if (c && c.parentElement) c.parentElement.removeChild(c);
    v.mounted = false;
    v.container = null;
    v.renderer = null;
    v.scene = null;
    v.camera = null;
    v.parts = null;
    return disposed;
}

export function populatePreviewContent(rootGroup, itemDef, invItem, buildEnemyFn) {
    if (itemDef.__dungeonPortal) {
        return buildDungeonPortalPreviewContent(rootGroup, itemDef.dungeonType);
    }
    if (itemDef.__cookingPreview) {
        return buildCookingPotPreviewContent(rootGroup, itemDef.cookMethod);
    }
    if (itemDef.__caravanPreview) {
        return buildCaravanPreviewContent(rootGroup);
    }
    if (itemDef.__worldPoi) {
        return buildWorldPoiPreviewContent(rootGroup, itemDef.poiKind);
    }
    if (itemDef.__monsterPreview) {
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

        const built = buildEnemyFn({ id: itemDef.enemyId || 'raider', name: itemDef.name || '' });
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
        return { kind: 'monster', turntable, itemMesh: spinWrap, staticY: true };
    }
    return buildItemPreviewContent(rootGroup, itemDef, invItem);
}

export function renderPreviewStageFrame(p) {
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

export function unmountPreviewStage(p, sharedSet = null) {
    if (p.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(p.rafId);
    p.rafId = null;
    if (typeof window !== 'undefined') window.removeEventListener('resize', p.boundResize);
    if (p.resizeObserver) {
        try { p.resizeObserver.disconnect(); } catch (_) {}
        p.resizeObserver = null;
    }
    const disposed = p.scene ? disposeObjectTree(p.scene, sharedSet) : 0;
    if (p.renderer) {
        const r = p.renderer;
        p.renderer = null;
        try { if (typeof r.forceContextLoss === 'function') r.forceContextLoss(); } catch (_) {}
        try { r.dispose(); } catch (_) {}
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
    return disposed;
}
