// Pip-Boy 3003 — Optionale GLB/GLTF-Asset-Pipeline mit sofortigem prozeduralen Fallback
// Wenn unter einem Schlüssel ein `.glb` registriert ist, wird es asynchron geladen,
// via THREE.Box3 exakt in das Podest-/Tile-Maß skaliert und ersetzt das prozedurale Mesh.
// Ohne registrierte `.glb`-Datei bleibt 100% offline/zero-latency das Low-Poly-Mesh aktiv.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const _registry = new Map();
const _cache = new Map();
const _pending = new Map();
const _failed = new Set();
let _loader = null;

function getLoader() {
    if (!_loader) _loader = new GLTFLoader();
    return _loader;
}

export function registerGlbAsset(key, url) {
    if (!key || !url) return false;
    const k = String(key);
    _registry.set(k, String(url));
    _failed.delete(k);
    return true;
}

export function registerGlbAssets(map) {
    if (!map || typeof map !== 'object') return 0;
    let count = 0;
    for (const [k, url] of Object.entries(map)) {
        if (registerGlbAsset(k, url)) count++;
    }
    return count;
}

export function clearGlbRegistry() {
    _registry.clear();
    _cache.clear();
    _pending.clear();
    _failed.clear();
}

export function hasGlbAsset(key) {
    return Boolean(key && _registry.has(String(key)) && !_failed.has(String(key)));
}

export function fitGlbModel(sceneObj, opts = {}) {
    if (!sceneObj) return null;
    const clone = typeof sceneObj.clone === 'function' ? sceneObj.clone(true) : sceneObj;
    if (typeof clone.traverse === 'function') {
        clone.traverse((node) => {
            if (node && node.isMesh) {
                node.castShadow = true;
                node.receiveShadow = true;
            }
        });
    }
    const targetHeight = Number(opts.targetHeight) || 1.45;
    const baseY = typeof opts.baseY === 'number' ? opts.baseY : -0.76;
    if (typeof THREE.Box3 === 'function') {
        try {
            const box = new THREE.Box3().setFromObject(clone);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);
            const maxDim = Math.max(size.x || 0, size.y || 0, size.z || 0, 0.001);
            const s = targetHeight / maxDim;
            clone.scale.multiplyScalar(s);
            clone.position.set(-center.x * s, -box.min.y * s + baseY, -center.z * s);
        } catch (_) {}
    }
    clone.userData = clone.userData || {};
    clone.userData.isGlbAsset = true;
    return clone;
}

export function parseGlbBuffer(key, arrayBuffer) {
    const k = String(key || '');
    if (!k || !arrayBuffer) return Promise.reject(new Error('Invalid GLB buffer'));
    let normalized = arrayBuffer;
    if (typeof ArrayBuffer === 'function' && !(arrayBuffer instanceof ArrayBuffer) && typeof arrayBuffer.byteLength === 'number') {
        normalized = Uint8Array.from(new Uint8Array(arrayBuffer)).buffer;
    }
    return new Promise((resolve, reject) => {
        try {
            getLoader().parse(normalized, '', (gltf) => {
                const root = (gltf && gltf.scene) ? gltf.scene : new THREE.Group();
                _cache.set(k, root);
                _registry.set(k, `memory://${k}`);
                _failed.delete(k);
                resolve(root);
            }, (err) => {
                _failed.add(k);
                reject(err);
            });
        } catch (err) {
            _failed.add(k);
            reject(err);
        }
    });
}

export function loadGlbPrototype(key) {
    const k = String(key || '');
    if (!k) return Promise.resolve(null);
    if (_cache.has(k)) return Promise.resolve(_cache.get(k));
    if (_failed.has(k) || !_registry.has(k)) return Promise.resolve(null);
    if (_pending.has(k)) return _pending.get(k);

    const url = _registry.get(k);
    const p = getLoader().loadAsync(url)
        .then((gltf) => {
            const root = (gltf && gltf.scene) ? gltf.scene : null;
            if (root) _cache.set(k, root);
            else _failed.add(k);
            _pending.delete(k);
            return root;
        })
        .catch(() => {
            _failed.add(k);
            _pending.delete(k);
            return null;
        });
    _pending.set(k, p);
    return p;
}

export function tryAttachOptionalGlb(key, hostGroup, opts = {}) {
    const k = String(key || '');
    if (!k || !hostGroup) return null;
    if (_cache.has(k)) {
        const fitted = fitGlbModel(_cache.get(k), opts);
        if (fitted) {
            for (const ch of [...(hostGroup.children || [])]) {
                if (!ch?.userData?.keepWithGlb) ch.visible = false;
            }
            hostGroup.add(fitted);
            if (typeof opts.onLoaded === 'function') opts.onLoaded(fitted);
        }
        return Promise.resolve(fitted);
    }
    if (!hasGlbAsset(k)) return null;

    return loadGlbPrototype(k).then((proto) => {
        if (!proto || !hostGroup) return null;
        const fitted = fitGlbModel(proto, opts);
        if (!fitted) return null;
        for (const ch of [...(hostGroup.children || [])]) {
            if (!ch?.userData?.keepWithGlb) ch.visible = false;
        }
        hostGroup.add(fitted);
        if (typeof opts.onLoaded === 'function') opts.onLoaded(fitted);
        return fitted;
    });
}

if (typeof window !== 'undefined') {
    window.World3DAssets = {
        register: registerGlbAsset,
        registerMany: registerGlbAssets,
        clear: clearGlbRegistry,
        has: hasGlbAsset,
        parseBuffer: parseGlbBuffer,
        attach: tryAttachOptionalGlb
    };
}
