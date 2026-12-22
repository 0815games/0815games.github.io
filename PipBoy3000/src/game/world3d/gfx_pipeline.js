// Pip-Boy 3003 — Next-Gen 3D-Grafikpipeline: Prozedurale PBR-Maps, PMREM-EnvMap, Wellen-Shader & HDR-Bloom
import * as THREE from 'three';

let _pbrMapsCache = null;
const _envMapWeakCache = new WeakMap();
export const WATER_SHADER_TIME = { value: 0 };

function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1, isColor = false) {
    if (typeof document === 'undefined' || typeof drawFn !== 'function') return null;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(String(navigator.userAgent || ''))) return null;
    try {
        const cvs = document.createElement('canvas');
        cvs.width = w;
        cvs.height = h;
        const ctx = cvs.getContext ? cvs.getContext('2d') : null;
        if (!ctx) return null;
        drawFn(ctx, w, h);
        const tex = new THREE.CanvasTexture(cvs);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        if (repeatX !== 1 || repeatY !== 1) tex.repeat.set(repeatX, repeatY);
        if (isColor && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
    } catch (_e) {
        return null;
    }
}

export function getPbrSurfaceMaps() {
    if (_pbrMapsCache) return _pbrMapsCache;

    const soilBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 650; i++) {
            const x = (i * 53 + (i * i) % 19) % w;
            const y = (i * 97 + (i * 7) % 23) % h;
            const v = 90 + ((i * 37) % 85);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(x, y, (i % 3) + 1, (i % 2) + 1);
        }
        ctx.strokeStyle = 'rgba(40,40,40,0.55)';
        ctx.lineWidth = 1;
        for (let c = 0; c < 10; c++) {
            const sx = (c * 31) % w;
            const sy = (c * 43) % h;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo((sx + 14) % w, (sy + 9) % h);
            ctx.lineTo((sx + 22) % w, (sy + 21) % h);
            ctx.stroke();
        }
    });

    const rockBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#787878';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 6) {
            const shade = 95 + ((y * 19) % 65);
            ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
            ctx.fillRect(0, y, w, 4);
        }
        for (let i = 0; i < 240; i++) {
            const v = (i & 1) ? 185 : 55;
            ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
            ctx.fillRect((i * 41) % w, (i * 29) % h, 5, 3);
        }
    });

    const asphaltBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#828282';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 900; i++) {
            const v = 100 + ((i * 29) % 64);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect((i * 67) % w, (i * 89) % h, 2, 2);
        }
        ctx.strokeStyle = '#202020';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(10, 18); ctx.lineTo(48, 52); ctx.lineTo(96, 44);
        ctx.moveTo(28, 108); ctx.lineTo(76, 86); ctx.lineTo(118, 102);
        ctx.stroke();
    });

    const masonryBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#b4b4b4';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#323232';
        ctx.lineWidth = 3;
        for (let y = 0; y < h; y += 32) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            const off = ((y / 32) & 1) ? 32 : 0;
            for (let x = off; x < w; x += 64) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
            }
        }
        for (let i = 0; i < 260; i++) {
            const v = 120 + ((i * 23) % 70);
            ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
            ctx.fillRect((i * 37) % w, (i * 53) % h, 3, 3);
        }
    });

    const woodBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#8c8c8c';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 4) {
            const v = 110 + Math.round(Math.sin(y * 0.45) * 28);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(0, y, w, 2);
        }
        ctx.fillStyle = '#2c2c2c';
        for (let y = 32; y < h; y += 32) ctx.fillRect(0, y, w, 2);
    });

    const waterWaveBump = makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 4) {
            for (let x = 0; x < w; x += 4) {
                const wave = Math.sin(x * 0.14 + y * 0.08) * Math.cos(y * 0.16 - x * 0.06);
                const v = Math.max(20, Math.min(240, Math.round(128 + wave * 68)));
                ctx.fillStyle = `rgb(${v},${v},${v})`;
                ctx.fillRect(x, y, 4, 4);
            }
        }
    });

    _pbrMapsCache = { soilBump, rockBump, asphaltBump, masonryBump, woodBump, waterWaveBump };
    return _pbrMapsCache;
}

export function applyWaterWaveShader(material, timeUniform = WATER_SHADER_TIME) {
    if (!material || material.userData?._waterWaveHooked) return material;
    material.userData = material.userData || {};
    material.userData._waterWaveHooked = true;
    try {
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uWaterTime = timeUniform;
            shader.vertexShader = 'uniform float uWaterTime;\n' + shader.vertexShader
                .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    #ifdef USE_INSTANCING
                        vec4 wInst = instanceMatrix * vec4(transformed, 1.0);
                        float waveH = sin(wInst.x * 2.3 + uWaterTime * 2.1) * cos(wInst.z * 2.0 - uWaterTime * 1.65) * 0.032;
                        if (position.y > 0.0) transformed.y += waveH;
                    #else
                        float waveH = sin(position.x * 2.3 + uWaterTime * 2.1) * cos(position.z * 2.0 - uWaterTime * 1.65) * 0.025;
                        if (position.y > 0.0) transformed.y += waveH;
                    #endif`
                );
            shader.fragmentShader = 'uniform float uWaterTime;\n' + shader.fragmentShader
                .replace(
                    '#include <emissivemap_fragment>',
                    `#include <emissivemap_fragment>
                    float crest = pow(max(0.0, sin(vViewPosition.x * 1.8 + uWaterTime * 2.4) * cos(vViewPosition.z * 1.6 - uWaterTime * 1.9)), 3.0);
                    totalEmissiveRadiance += vec3(0.08, 0.28, 0.34) * crest;`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-water-wave-v1';
        material.needsUpdate = true;
    } catch (_e) {
        // Fallback: Basis-Material bleibt unverändert
    }
    return material;
}

export function getWastelandEnvMap(renderer, opts = {}) {
    if (!renderer || typeof THREE.PMREMGenerator !== 'function' || typeof THREE.DataTexture !== 'function') return null;
    if (typeof renderer.getContext !== 'function') return null;
    const mood = opts.isGhost ? 'ghost'
        : (opts.isDungeon ? 'dungeon'
        : (opts.darkness > 0.45 ? 'night'
        : (opts.darkness > 0.16 ? 'dusk' : 'day')));
    let mapByMood = _envMapWeakCache.get(renderer);
    if (!mapByMood) {
        mapByMood = new Map();
        _envMapWeakCache.set(renderer, mapByMood);
    }
    if (mapByMood.has(mood)) return mapByMood.get(mood);

    try {
        const palettes = {
            day:     { top: [72, 118, 92],  mid: [215, 198, 148], bot: [48, 42, 32], sun: [255, 246, 200] },
            dusk:    { top: [52, 46, 74],   mid: [218, 128, 72],  bot: [34, 24, 22], sun: [255, 170, 95] },
            night:   { top: [8, 26, 20],    mid: [30, 88, 52],    bot: [6, 12, 10],  sun: [95, 255, 130] },
            dungeon: { top: [16, 46, 36],   mid: [42, 92, 68],    bot: [12, 18, 16], sun: [85, 235, 160] },
            ghost:   { top: [38, 16, 66],   mid: [145, 72, 200],  bot: [14, 8, 22],  sun: [220, 140, 255] }
        };
        const pal = palettes[mood] || palettes.day;
        const w = 64, h = 32;
        const data = new Uint8Array(w * h * 4);
        for (let y = 0; y < h; y++) {
            const v = y / (h - 1); // 0 = bottom, 1 = top
            let r, g, b;
            if (v >= 0.5) {
                const t = (v - 0.5) * 2;
                r = pal.mid[0] + (pal.top[0] - pal.mid[0]) * t;
                g = pal.mid[1] + (pal.top[1] - pal.mid[1]) * t;
                b = pal.mid[2] + (pal.top[2] - pal.mid[2]) * t;
            } else {
                const t = v * 2;
                r = pal.bot[0] + (pal.mid[0] - pal.bot[0]) * t;
                g = pal.bot[1] + (pal.mid[1] - pal.bot[1]) * t;
                b = pal.bot[2] + (pal.mid[2] - pal.bot[2]) * t;
            }
            for (let x = 0; x < w; x++) {
                const u = x / w;
                const dSun = Math.hypot(u - 0.28, v - 0.72);
                const sunBoost = Math.max(0, 1 - dSun * 5.2);
                const idx = (y * w + x) * 4;
                data[idx] = Math.min(255, Math.round(r + pal.sun[0] * sunBoost * 0.55));
                data[idx + 1] = Math.min(255, Math.round(g + pal.sun[1] * sunBoost * 0.55));
                data[idx + 2] = Math.min(255, Math.round(b + pal.sun[2] * sunBoost * 0.55));
                data[idx + 3] = 255;
            }
        }
        const rawTex = new THREE.DataTexture(data, w, h);
        rawTex.mapping = THREE.EquirectangularReflectionMapping;
        if (THREE.SRGBColorSpace) rawTex.colorSpace = THREE.SRGBColorSpace;
        rawTex.needsUpdate = true;

        const pmrem = new THREE.PMREMGenerator(renderer);
        if (typeof pmrem.compileEquirectangularShader === 'function') pmrem.compileEquirectangularShader();
        const envRT = pmrem.fromEquirectangular(rawTex);
        rawTex.dispose();
        pmrem.dispose();
        const envTex = envRT ? envRT.texture : null;
        if (envTex) mapByMood.set(mood, envTex);
        return envTex;
    } catch (_e) {
        return null;
    }
}

export function createBloomComposer(renderer, scene, camera, opts = {}) {
    if (!renderer || !scene || !camera
        || typeof THREE.WebGLRenderTarget !== 'function'
        || typeof THREE.ShaderMaterial !== 'function'
        || typeof THREE.OrthographicCamera !== 'function'
        || typeof renderer.setRenderTarget !== 'function') {
        return null;
    }
    try {
        const w = Math.max(64, Number(opts.width) || 320);
        const h = Math.max(64, Number(opts.height) || 240);
        const rtOpts = {
            minFilter: THREE.LinearFilter,
            magFilter: THREE.LinearFilter,
            format: THREE.RGBAFormat
        };
        const hdrOpts = THREE.HalfFloatType ? { ...rtOpts, type: THREE.HalfFloatType } : rtOpts;

        const rtScene = new THREE.WebGLRenderTarget(w, h, hdrOpts);
        const bw = Math.max(32, Math.floor(w / 2));
        const bh = Math.max(32, Math.floor(h / 2));
        const rtBlurA = new THREE.WebGLRenderTarget(bw, bh, hdrOpts);
        const rtBlurB = new THREE.WebGLRenderTarget(bw, bh, hdrOpts);

        const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const quadGeo = new THREE.PlaneGeometry(2, 2);

        const vert = `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = vec4(position.xy, 0.0, 1.0);
            }
        `;

        const brightMat = new THREE.ShaderMaterial({
            uniforms: {
                tDiffuse: { value: null },
                uThreshold: { value: opts.threshold ?? 0.78 },
                uKnee: { value: 0.24 }
            },
            vertexShader: vert,
            fragmentShader: `
                uniform sampler2D tDiffuse;
                uniform float uThreshold;
                uniform float uKnee;
                varying vec2 vUv;
                void main() {
                    vec4 c = texture2D(tDiffuse, vUv);
                    float lum = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
                    float soft = clamp((lum - uThreshold + uKnee) / max(0.001, 2.0 * uKnee), 0.0, 1.0);
                    float weight = max(lum - uThreshold, 0.0) + soft * soft * uKnee * 0.5;
                    gl_FragColor = vec4(c.rgb * (weight / max(lum, 0.0001)), 1.0);
                }
            `,
            depthTest: false,
            depthWrite: false
        });

        const blurMat = new THREE.ShaderMaterial({
            uniforms: {
                tDiffuse: { value: null },
                uDir: { value: new THREE.Vector2(1 / bw, 0) }
            },
            vertexShader: vert,
            fragmentShader: `
                uniform sampler2D tDiffuse;
                uniform vec2 uDir;
                varying vec2 vUv;
                void main() {
                    vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
                    sum += texture2D(tDiffuse, vUv + uDir * 1.384615).rgb * 0.316216;
                    sum += texture2D(tDiffuse, vUv - uDir * 1.384615).rgb * 0.316216;
                    sum += texture2D(tDiffuse, vUv + uDir * 3.230769).rgb * 0.070270;
                    sum += texture2D(tDiffuse, vUv - uDir * 3.230769).rgb * 0.070270;
                    gl_FragColor = vec4(sum, 1.0);
                }
            `,
            depthTest: false,
            depthWrite: false
        });

        const compMat = new THREE.ShaderMaterial({
            uniforms: {
                tBase: { value: null },
                tBloom: { value: null },
                uStrength: { value: opts.strength ?? 0.52 },
                uVignette: { value: opts.vignette ?? 0.24 }
            },
            vertexShader: vert,
            fragmentShader: `
                uniform sampler2D tBase;
                uniform sampler2D tBloom;
                uniform float uStrength;
                uniform float uVignette;
                varying vec2 vUv;
                void main() {
                    vec4 base = texture2D(tBase, vUv);
                    vec3 bloom = texture2D(tBloom, vUv).rgb;
                    vec3 col = base.rgb + bloom * uStrength;
                    vec2 d = vUv - vec2(0.5);
                    float vig = 1.0 - dot(d, d) * uVignette * 1.45;
                    col *= clamp(vig, 0.58, 1.0);
                    float bloomAlpha = clamp(max(bloom.r, max(bloom.g, bloom.b)) * uStrength, 0.0, 1.0);
                    gl_FragColor = vec4(col, max(base.a, bloomAlpha));
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }
            `,
            depthTest: false,
            depthWrite: false
        });

        const quad = new THREE.Mesh(quadGeo, brightMat);
        const postScene = new THREE.Scene();
        postScene.add(quad);

        let curW = w, curH = h;
        let enabled = opts.enabled !== false;

        return {
            enabled,
            rtScene,
            rtBlurA,
            rtBlurB,
            brightMat,
            blurMat,
            compMat,
            setEnabled(flag) {
                enabled = Boolean(flag);
                this.enabled = enabled;
            },
            setParams({ threshold, strength, vignette } = {}) {
                if (Number.isFinite(threshold)) brightMat.uniforms.uThreshold.value = threshold;
                if (Number.isFinite(strength)) compMat.uniforms.uStrength.value = strength;
                if (Number.isFinite(vignette)) compMat.uniforms.uVignette.value = vignette;
            },
            setSize(nw, nh) {
                const sw = Math.max(64, Math.round(nw || 0));
                const sh = Math.max(64, Math.round(nh || 0));
                if (sw === curW && sh === curH) return;
                curW = sw; curH = sh;
                rtScene.setSize(sw, sh);
                const nbw = Math.max(32, Math.floor(sw / 2));
                const nbh = Math.max(32, Math.floor(sh / 2));
                rtBlurA.setSize(nbw, nbh);
                rtBlurB.setSize(nbw, nbh);
            },
            render() {
                if (!enabled) {
                    renderer.render(scene, camera);
                    return false;
                }
                try {
                    const prevTarget = typeof renderer.getRenderTarget === 'function' ? renderer.getRenderTarget() : null;
                    // 1. Hauptszene in HDR-Target
                    renderer.setRenderTarget(rtScene);
                    if (typeof renderer.clear === 'function') renderer.clear();
                    renderer.render(scene, camera);

                    // 2. Bright-Pass -> rtBlurA
                    brightMat.uniforms.tDiffuse.value = rtScene.texture;
                    quad.material = brightMat;
                    renderer.setRenderTarget(rtBlurA);
                    renderer.render(postScene, orthoCam);

                    // 3. Separabler 2-Pass-Gauß-Blur (H + V)
                    const invW = 1 / Math.max(32, rtBlurA.width || 160);
                    const invH = 1 / Math.max(32, rtBlurA.height || 120);
                    for (let pass = 0; pass < 2; pass++) {
                        blurMat.uniforms.tDiffuse.value = rtBlurA.texture;
                        blurMat.uniforms.uDir.value.set(invW * (pass + 1), 0);
                        quad.material = blurMat;
                        renderer.setRenderTarget(rtBlurB);
                        renderer.render(postScene, orthoCam);

                        blurMat.uniforms.tDiffuse.value = rtBlurB.texture;
                        blurMat.uniforms.uDir.value.set(0, invH * (pass + 1));
                        renderer.setRenderTarget(rtBlurA);
                        renderer.render(postScene, orthoCam);
                    }

                    // 4. Composite (Base + Bloom + Vignette) auf Bildschirm
                    compMat.uniforms.tBase.value = rtScene.texture;
                    compMat.uniforms.tBloom.value = rtBlurA.texture;
                    quad.material = compMat;
                    renderer.setRenderTarget(prevTarget || null);
                    renderer.render(postScene, orthoCam);
                    return true;
                } catch (_e) {
                    try { renderer.setRenderTarget(null); } catch (_) {}
                    renderer.render(scene, camera);
                    return false;
                }
            },
            dispose() {
                try { rtScene.dispose(); } catch (_) {}
                try { rtBlurA.dispose(); } catch (_) {}
                try { rtBlurB.dispose(); } catch (_) {}
                try { quadGeo.dispose(); } catch (_) {}
                try { brightMat.dispose(); } catch (_) {}
                try { blurMat.dispose(); } catch (_) {}
                try { compMat.dispose(); } catch (_) {}
            }
        };
    } catch (_e) {
        return null;
    }
}

export function createContactShadowMesh(radius = 0.34, opacity = 0.36) {
    const geo = new THREE.CircleGeometry(radius, 16);
    const mat = new THREE.MeshBasicMaterial({
        color: 0x020617,
        transparent: true,
        opacity,
        depthWrite: false
    });
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.025;
    m.renderOrder = 2;
    return m;
}
