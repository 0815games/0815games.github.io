// Pip-Boy 3003 — Next-Gen 3D-Grafikpipeline: Prozedurale PBR-Maps, PMREM-EnvMap, Shader-Hooks & Dual-Bloom
import * as THREE from 'three';

let _pbrMapsCache = null;
const _envMapWeakCache = new WeakMap();
const _pmremWeakCache = new WeakMap();
export const WATER_SHADER_TIME = { value: 0 };
export const TERRAIN_DETAIL_UNIFORMS = {
    uRainWetness: { value: 0 },
    uIsDungeon: { value: 0 }
};
export const FOLIAGE_WIND_UNIFORMS = {
    uTime: { value: 0 },
    uWindStrength: { value: 0.045 }
};
export const SKY_DOME_UNIFORMS = {
    uTime: { value: 0 },
    uTopColor: { value: new THREE.Color(0x16241d) },
    uHorizonColor: { value: new THREE.Color(0x3a5244) },
    uSunColor: { value: new THREE.Color(0xfef08a) },
    uSunDir: { value: new THREE.Vector3(0.4, 0.55, -0.72).normalize() },
    uSunGlow: { value: 0.48 },
    uAuroraMix: { value: 0.0 }
};
export const HOLO_TERRAIN_UNIFORMS = {
    uHoloTime: { value: 0 }
};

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

    const soilBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 220; i++) {
            const x = (i * 53 + (i * i) % 19) % w;
            const y = (i * 97 + (i * 7) % 23) % h;
            const v = 90 + ((i * 37) % 85);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(x, y, (i % 3) + 1, (i % 2) + 1);
        }
        ctx.strokeStyle = 'rgba(40,40,40,0.55)';
        ctx.lineWidth = 1;
        for (let c = 0; c < 6; c++) {
            const sx = (c * 31) % w;
            const sy = (c * 43) % h;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo((sx + 10) % w, (sy + 7) % h);
            ctx.lineTo((sx + 16) % w, (sy + 14) % h);
            ctx.stroke();
        }
    });

    const rockBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#787878';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 4) {
            const shade = 95 + ((y * 19) % 65);
            ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
            ctx.fillRect(0, y, w, 3);
        }
        for (let i = 0; i < 90; i++) {
            const v = (i & 1) ? 185 : 55;
            ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
            ctx.fillRect((i * 41) % w, (i * 29) % h, 4, 2);
        }
    });

    const asphaltBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#828282';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 280; i++) {
            const v = 100 + ((i * 29) % 64);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect((i * 67) % w, (i * 89) % h, 2, 2);
        }
        ctx.strokeStyle = '#202020';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(6, 10); ctx.lineTo(26, 28); ctx.lineTo(50, 22);
        ctx.moveTo(14, 54); ctx.lineTo(38, 43); ctx.lineTo(58, 51);
        ctx.stroke();
    });

    const masonryBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#b4b4b4';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#323232';
        ctx.lineWidth = 2;
        for (let y = 0; y < h; y += 16) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            const off = ((y / 16) & 1) ? 16 : 0;
            for (let x = off; x < w; x += 32) {
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 16); ctx.stroke();
            }
        }
        for (let i = 0; i < 90; i++) {
            const v = 120 + ((i * 23) % 70);
            ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
            ctx.fillRect((i * 37) % w, (i * 53) % h, 2, 2);
        }
    });

    const woodBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#8c8c8c';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 3) {
            const v = 110 + Math.round(Math.sin(y * 0.6) * 28);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(0, y, w, 2);
        }
        ctx.fillStyle = '#2c2c2c';
        for (let y = 16; y < h; y += 16) ctx.fillRect(0, y, w, 1);
    });

    const waterWaveBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 4) {
            for (let x = 0; x < w; x += 4) {
                const wave = Math.sin(x * 0.24 + y * 0.14) * Math.cos(y * 0.26 - x * 0.12);
                const v = Math.max(20, Math.min(240, Math.round(128 + wave * 68)));
                ctx.fillStyle = `rgb(${v},${v},${v})`;
                ctx.fillRect(x, y, 4, 4);
            }
        }
    });

    const metalBump = makeCanvasTex(64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#868686';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 2) {
            const v = 122 + ((y * 17) % 24);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(0, y, w, 1);
        }
        for (let i = 0; i < 60; i++) {
            const v = (i & 1) ? 168 : 88;
            ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
            ctx.fillRect((i * 47) % w, (i * 31) % h, 2, 2);
        }
        ctx.strokeStyle = 'rgba(42,42,42,0.5)';
        ctx.lineWidth = 1;
        ctx.strokeRect(2, 2, w - 4, h - 4);
    });

    _pbrMapsCache = { soilBump, rockBump, asphaltBump, masonryBump, woodBump, waterWaveBump, metalBump };
    return _pbrMapsCache;
}

export function applyWaterWaveShader(material, timeUniform = WATER_SHADER_TIME) {
    if (!material || material.userData?._waterWaveHooked) return material;
    material.userData = material.userData || {};
    material.userData._waterWaveHooked = true;
    try {
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uWaterTime = timeUniform;
            shader.vertexShader = 'uniform float uWaterTime;\nvarying vec3 vWaterWorldPos;\n' + shader.vertexShader
                .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    #ifdef USE_INSTANCING
                        vec4 wInst = instanceMatrix * vec4(transformed, 1.0);
                        float waveH = sin(wInst.x * 2.3 + uWaterTime * 2.1) * cos(wInst.z * 2.0 - uWaterTime * 1.65) * 0.032;
                        if (position.y > 0.0) transformed.y += waveH;
                        vWaterWorldPos = (modelMatrix * wInst).xyz;
                    #else
                        float waveH = sin(position.x * 2.3 + uWaterTime * 2.1) * cos(position.z * 2.0 - uWaterTime * 1.65) * 0.025;
                        if (position.y > 0.0) transformed.y += waveH;
                        vWaterWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
                    #endif`
                );
            shader.fragmentShader = 'uniform float uWaterTime;\nvarying vec3 vWaterWorldPos;\n' + shader.fragmentShader
                .replace(
                    '#include <emissivemap_fragment>',
                    `#include <emissivemap_fragment>
                    float c1 = sin(vWaterWorldPos.x * 3.4 + uWaterTime * 2.3) * cos(vWaterWorldPos.z * 3.1 - uWaterTime * 1.8);
                    float c2 = cos(vWaterWorldPos.x * 5.2 - uWaterTime * 1.7 + vWaterWorldPos.z * 4.3);
                    float c3 = sin((vWaterWorldPos.x + vWaterWorldPos.z) * 7.8 + uWaterTime * 2.9);
                    float crest = pow(max(0.0001, (c1 + c2) * 0.5), 2.2);
                    float caustic = pow(max(0.0001, 1.0 - abs(c1 - c2) * 1.35), 3.4) * (0.65 + 0.35 * c3);
                    float fresnel = pow(max(0.0001, 1.0 - clamp(abs(normalize(vViewPosition).z), 0.0, 1.0)), 2.5);
                    float glint = pow(max(0.0001, crest * fresnel * 1.35), 2.0);
                    totalEmissiveRadiance += vec3(0.09, 0.36, 0.44) * crest + vec3(0.14, 0.48, 0.54) * caustic * 0.52 + vec3(0.08, 0.25, 0.32) * fresnel + vec3(0.45, 0.85, 0.92) * glint * 0.65;`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-water-wave-v3';
        material.needsUpdate = true;
    } catch (_e) {
        // Fallback: Basis-Material bleibt unverändert
    }
    return material;
}

export function applyTerrainDetailShader(material, uniforms = TERRAIN_DETAIL_UNIFORMS) {
    if (!material || material.userData?._terrainDetailHooked) return material;
    material.userData = material.userData || {};
    material.userData._terrainDetailHooked = true;
    try {
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uRainWetness = uniforms.uRainWetness;
            shader.uniforms.uIsDungeon = uniforms.uIsDungeon;
            shader.vertexShader = 'varying vec3 vTerrainWorldPos;\nvarying vec3 vTerrainWorldNorm;\n' + shader.vertexShader
                .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
                    vTerrainWorldNorm = normalize(mat3(modelMatrix) * normal);`
                );
            shader.fragmentShader = 'uniform float uRainWetness;\nuniform float uIsDungeon;\nvarying vec3 vTerrainWorldPos;\nvarying vec3 vTerrainWorldNorm;\n' + shader.fragmentShader
                .replace(
                    '#include <color_fragment>',
                    `#include <color_fragment>
                    float g1 = sin(vTerrainWorldPos.x * 2.7 + vTerrainWorldPos.z * 2.3) * cos(vTerrainWorldPos.x * 1.9 - vTerrainWorldPos.z * 3.1);
                    float g2 = sin(vTerrainWorldPos.x * 7.3 - vTerrainWorldPos.z * 6.7);
                    float gMacro = sin(vTerrainWorldPos.x * 0.42 - vTerrainWorldPos.z * 0.37) * cos(vTerrainWorldPos.x * 0.28 + vTerrainWorldPos.z * 0.48);
                    float strata = sin(vTerrainWorldPos.y * 14.0 + g1 * 1.6) * 0.5 + 0.5;
                    float slopeMix = smoothstep(0.88, 0.55, abs(vTerrainWorldNorm.y));
                    float ridgeGlow = smoothstep(0.22, 0.85, vTerrainWorldPos.y) * (1.0 - slopeMix) * 0.09;
                    diffuseColor.rgb *= (0.90 + (g1 * 0.48 + g2 * 0.38 + gMacro * 0.46) * 0.14 + ridgeGlow);
                    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.74 + strata * 0.44), slopeMix * (1.0 - uIsDungeon));`
                )
                .replace(
                    '#include <roughnessmap_fragment>',
                    `#include <roughnessmap_fragment>
                    float puddleNoise = sin(vTerrainWorldPos.x * 1.15 + 0.8) * cos(vTerrainWorldPos.z * 1.15 - 0.5);
                    float puddleMask = smoothstep(0.22, 0.62, puddleNoise) * clamp(uRainWetness, 0.0, 1.0) * (1.0 - uIsDungeon);
                    roughnessFactor = mix(roughnessFactor, 0.11, puddleMask);`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-terrain-detail-v2';
        material.needsUpdate = true;
    } catch (_e) {
        // Fallback: Basis-Material bleibt unverändert
    }
    return material;
}

export function applyFoliageWindShader(material, uniforms = FOLIAGE_WIND_UNIFORMS) {
    if (!material || material.userData?._foliageWindHooked) return material;
    material.userData = material.userData || {};
    material.userData._foliageWindHooked = true;
    try {
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uTime = uniforms.uTime;
            shader.uniforms.uWindStrength = uniforms.uWindStrength;
            shader.vertexShader = 'uniform float uTime;\nuniform float uWindStrength;\n' + shader.vertexShader
                .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    #ifdef USE_INSTANCING
                        vec4 fInst = instanceMatrix * vec4(transformed, 1.0);
                        float hFactor = clamp(position.y + 0.35, 0.0, 1.4);
                        float sway = sin(uTime * 2.1 + fInst.x * 0.9 + fInst.z * 0.7) * uWindStrength * hFactor;
                        transformed.x += sway;
                        transformed.z += sway * 0.55;
                    #else
                        float hFactor = clamp(position.y + 0.35, 0.0, 1.4);
                        float sway = sin(uTime * 2.1 + position.x * 0.9 + position.z * 0.7) * uWindStrength * hFactor;
                        transformed.x += sway;
                    #endif`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-foliage-wind-v1';
        material.needsUpdate = true;
    } catch (_e) {
        // Fallback
    }
    return material;
}

export function getWastelandEnvMap(renderer, opts = {}) {
    if (opts.skipEnv) return null;
    if (!renderer || typeof THREE.PMREMGenerator !== 'function' || typeof THREE.DataTexture !== 'function') return null;
    if (typeof renderer.getContext !== 'function') return null;
    const mood = opts.isGhost ? 'ghost'
        : (opts.isDungeon ? 'dungeon'
        : (opts.darkness > 0.45 ? 'night'
        : (!opts.compactMoods && opts.darkness > 0.16 ? 'dusk' : 'day')));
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
        const w = 32, h = 16;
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

        let pmrem = _pmremWeakCache.get(renderer);
        if (!pmrem) {
            pmrem = new THREE.PMREMGenerator(renderer);
            if (typeof pmrem.compileEquirectangularShader === 'function') pmrem.compileEquirectangularShader();
            _pmremWeakCache.set(renderer, pmrem);
        }
        const envRT = pmrem.fromEquirectangular(rawTex);
        rawTex.dispose();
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
        const bloomScale = Math.max(0.45, Math.min(1.0, Number(opts.bloomScale) || 1.0));
        const w = Math.max(64, Number(opts.width) || 320);
        const h = Math.max(64, Number(opts.height) || 240);
        const rtOpts = {
            minFilter: THREE.LinearFilter,
            magFilter: THREE.LinearFilter,
            format: THREE.RGBAFormat
        };
        const uaStr = typeof navigator !== 'undefined' ? String(navigator.userAgent || '') : '';
        const isSafari = /Safari/i.test(uaStr) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS|Android/i.test(uaStr);
        // Safari WebGL2 / iOS Metal rendert bei HalfFloatType-Targets ohne EXT_color_buffer_half_float oft still schwarz.
        const hdrOpts = (THREE.HalfFloatType && !isSafari) ? { ...rtOpts, type: THREE.HalfFloatType } : rtOpts;

        const swInit = Math.max(64, Math.round(w * bloomScale));
        const shInit = Math.max(64, Math.round(h * bloomScale));
        const rtScene = new THREE.WebGLRenderTarget(swInit, shInit, hdrOpts);
        const bw = Math.max(32, Math.floor(swInit / 2));
        const bh = Math.max(32, Math.floor(shInit / 2));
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
                uStrength: { value: opts.strength ?? 0.54 },
                uVignette: { value: opts.vignette ?? 0.22 },
                uVibrance: { value: opts.vibrance ?? 0.16 },
                uFlashColor: { value: new THREE.Color(0xfacc15) },
                uFlashStrength: { value: 0.0 },
                uTime: { value: 0.0 },
                uRainGlass: { value: 0.0 },
                uRadLevel: { value: 0.0 },
                uHeatHaze: { value: 0.0 },
                uAnamorphic: { value: opts.anamorphic ?? 0.55 }
            },
            vertexShader: vert,
            fragmentShader: `
                uniform sampler2D tBase;
                uniform sampler2D tBloom;
                uniform float uStrength;
                uniform float uVignette;
                uniform float uVibrance;
                uniform vec3 uFlashColor;
                uniform float uFlashStrength;
                uniform float uTime;
                uniform float uRainGlass;
                uniform float uRadLevel;
                uniform float uHeatHaze;
                uniform float uAnamorphic;
                varying vec2 vUv;
                void main() {
                    vec2 uv = vUv;
                    // 1) Konvektives Hitzeflimmern (Wüste / Krater / Lagerfeuer)
                    if (uHeatHaze > 0.01) {
                        float horizonMask = smoothstep(0.18, 0.78, uv.y);
                        float waveX = sin(uv.y * 46.0 - uTime * 5.2 + sin(uv.x * 14.0)) * 0.0016;
                        float waveY = cos(uv.x * 38.0 + uTime * 4.1) * 0.0009;
                        uv += vec2(waveX, waveY) * uHeatHaze * horizonMask;
                    }
                    // 2) Prozedurale Regentropfen-Brechung auf der Kameralinse
                    float rainSpec = 0.0;
                    if (uRainGlass > 0.01) {
                        vec2 dropGrid = vec2(18.0, 10.0);
                        vec2 cellUv = uv * dropGrid;
                        cellUv.y += uTime * (1.45 + fract(sin(floor(cellUv.x) * 41.2) * 193.1) * 0.85);
                        vec2 gv = fract(cellUv) - 0.5;
                        vec2 id = floor(cellUv);
                        float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
                        vec2 dropPos = vec2((h - 0.5) * 0.45, sin(uTime * 1.3 + h * 18.0) * 0.22);
                        float dDrop = length(gv - dropPos);
                        float dropMask = smoothstep(0.22, 0.04, dDrop) * step(0.42, h) * uRainGlass;
                        uv += (gv - dropPos) * dropMask * 0.032;
                        rainSpec = smoothstep(0.12, 0.02, dDrop) * dropMask * 0.16;
                    }
                    // 3) Geiger-Strahlungs-Scanlines & Mikro-Sync-Jitter
                    float scanMod = 1.0;
                    if (uRadLevel > 0.01) {
                        float band = sin(uv.y * 140.0 + uTime * 12.0);
                        float jitterGate = smoothstep(0.86, 0.99, sin(uTime * 17.0 + uv.y * 23.0));
                        uv.x += band * jitterGate * uRadLevel * 0.0045;
                        scanMod = 1.0 - (0.5 + 0.5 * sin(uv.y * 260.0 + uTime * 9.0)) * uRadLevel * 0.065;
                    }
                    uv = clamp(uv, 0.001, 0.999);
                    vec2 d = uv - vec2(0.5);
                    float edgeDist = dot(d, d);
                    vec2 caShift = d * (0.0022 + uFlashStrength * 0.014 + uRadLevel * 0.0045) * edgeDist;
                    vec4 base = texture2D(tBase, uv);
                    float rShift = texture2D(tBase, clamp(uv + caShift, 0.001, 0.999)).r;
                    float bShift = texture2D(tBase, clamp(uv - caShift, 0.001, 0.999)).b;
                    base.rgb = mix(base.rgb, vec3(rShift, base.g, bShift), clamp(edgeDist * 1.85 + uFlashStrength * 2.1 + uRadLevel * 0.45, 0.0, 0.72));
                    vec3 bloom = texture2D(tBloom, uv).rgb;
                    // 4) Anamorphischer Horizontal-Streak für helle Neon-/Plasma-Lichter
                    vec3 streak = (
                        texture2D(tBloom, clamp(uv + vec2(0.018, 0.0), 0.001, 0.999)).rgb +
                        texture2D(tBloom, clamp(uv - vec2(0.018, 0.0), 0.001, 0.999)).rgb +
                        texture2D(tBloom, clamp(uv + vec2(0.036, 0.0), 0.001, 0.999)).rgb * 0.55 +
                        texture2D(tBloom, clamp(uv - vec2(0.036, 0.0), 0.001, 0.999)).rgb * 0.55
                    ) * 0.16 * uAnamorphic;
                    vec3 col = (base.rgb + bloom * uStrength + streak) * scanMod;
                    col += vec3(0.72, 0.92, 1.0) * rainSpec;
                    if (uRadLevel > 0.02) {
                        col += vec3(0.05, 0.24, 0.06) * edgeDist * uRadLevel * (0.85 + 0.15 * sin(uTime * 11.0));
                    }
                    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
                    float maxC = max(col.r, max(col.g, col.b));
                    float minC = min(col.r, min(col.g, col.b));
                    float sat = maxC - minC;
                    col = mix(vec3(luma), col, 1.0 + uVibrance * (1.0 - clamp(sat, 0.0, 1.0)));
                    // Sanfter S-Kurven-Kontrast für sattere Tiefen und leuchtende Highlights
                    col = mix(col, col * col * (3.0 - 2.0 * clamp(col, 0.0, 1.0)), 0.14);
                    col += uFlashColor * uFlashStrength;
                    float vig = 1.0 - edgeDist * uVignette * 1.45;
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

        let curW = swInit, curH = shInit;
        let enabled = opts.enabled !== false;
        let blurPasses = Math.max(2, Math.min(3, Number(opts.blurPasses) || 2));

        return {
            enabled,
            bloomScale,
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
            triggerFlash(colorHex = 0xfacc15, strength = 0.35) {
                if (compMat.uniforms.uFlashColor?.value?.setHex) {
                    compMat.uniforms.uFlashColor.value.setHex(colorHex);
                }
                compMat.uniforms.uFlashStrength.value = Math.max(0, Math.min(0.65, Number(strength) || 0));
            },
            setParams({ threshold, strength, vignette, vibrance, blurPasses: nextPasses } = {}) {
                if (Number.isFinite(threshold)) brightMat.uniforms.uThreshold.value = threshold;
                if (Number.isFinite(strength)) compMat.uniforms.uStrength.value = strength;
                if (Number.isFinite(vignette)) compMat.uniforms.uVignette.value = vignette;
                if (Number.isFinite(vibrance)) compMat.uniforms.uVibrance.value = vibrance;
                if (Number.isFinite(nextPasses)) blurPasses = Math.max(2, Math.min(3, Math.round(nextPasses)));
            },
            setEnvFx({ time, rainGlass, radLevel, heatHaze, anamorphic } = {}) {
                if (Number.isFinite(time)) compMat.uniforms.uTime.value = time;
                if (Number.isFinite(rainGlass)) compMat.uniforms.uRainGlass.value = Math.max(0, Math.min(1, rainGlass));
                if (Number.isFinite(radLevel)) compMat.uniforms.uRadLevel.value = Math.max(0, Math.min(1, radLevel));
                if (Number.isFinite(heatHaze)) compMat.uniforms.uHeatHaze.value = Math.max(0, Math.min(1, heatHaze));
                if (Number.isFinite(anamorphic)) compMat.uniforms.uAnamorphic.value = Math.max(0, Math.min(1.5, anamorphic));
            },
            setSize(nw, nh) {
                const sw = Math.max(64, Math.round((nw || 0) * bloomScale));
                const sh = Math.max(64, Math.round((nh || 0) * bloomScale));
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
                    renderer.setRenderTarget(rtScene);
                    if (typeof renderer.clear === 'function') renderer.clear();
                    renderer.render(scene, camera);

                    brightMat.uniforms.tDiffuse.value = rtScene.texture;
                    quad.material = brightMat;
                    renderer.setRenderTarget(rtBlurA);
                    renderer.render(postScene, orthoCam);

                    const invW = 1 / Math.max(32, rtBlurA.width || 160);
                    const invH = 1 / Math.max(32, rtBlurA.height || 120);
                    for (let pass = 0; pass < blurPasses; pass++) {
                        blurMat.uniforms.tDiffuse.value = rtBlurA.texture;
                        blurMat.uniforms.uDir.value.set(invW * (pass + 1), 0);
                        quad.material = blurMat;
                        renderer.setRenderTarget(rtBlurB);
                        renderer.render(postScene, orthoCam);

                        blurMat.uniforms.tDiffuse.value = rtBlurB.texture;
                        blurMat.uniforms.uDir.value.set(0, invH * (pass + 1));
                        quad.material = blurMat;
                        renderer.setRenderTarget(rtBlurA);
                        renderer.render(postScene, orthoCam);
                    }

                    compMat.uniforms.tBase.value = rtScene.texture;
                    compMat.uniforms.tBloom.value = rtBlurA.texture;
                    quad.material = compMat;
                    renderer.setRenderTarget(prevTarget || null);
                    renderer.render(postScene, orthoCam);

                    if (compMat.uniforms.uFlashStrength.value > 0.005) {
                        compMat.uniforms.uFlashStrength.value *= 0.78;
                    } else {
                        compMat.uniforms.uFlashStrength.value = 0;
                    }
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

export function applyHoloTerrainShader(material, uniforms = HOLO_TERRAIN_UNIFORMS) {
    if (!material || material.userData?._holoTerrainHooked) return material;
    material.userData = material.userData || {};
    material.userData._holoTerrainHooked = true;
    try {
        material.onBeforeCompile = (shader) => {
            shader.uniforms.uHoloTime = uniforms.uHoloTime;
            shader.vertexShader = 'varying vec3 vHoloWorldPos;\n' + shader.vertexShader
                .replace(
                    '#include <begin_vertex>',
                    `#include <begin_vertex>
                    vHoloWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
                );
            shader.fragmentShader = 'uniform float uHoloTime;\nvarying vec3 vHoloWorldPos;\n' + shader.fragmentShader
                .replace(
                    '#include <emissivemap_fragment>',
                    `#include <emissivemap_fragment>
                    float contour = smoothstep(0.91, 1.0, abs(sin(vHoloWorldPos.y * 14.0)));
                    float gridX = smoothstep(0.96, 1.0, abs(cos(vHoloWorldPos.x * 1.0472)));
                    float gridZ = smoothstep(0.96, 1.0, abs(cos(vHoloWorldPos.z * 1.0472)));
                    float gridLine = max(gridX, gridZ) * 0.45;
                    float sweepWave = pow(max(0.0001, sin(vHoloWorldPos.z * 0.35 - uHoloTime * 2.1)), 10.0);
                    float radialPing = pow(max(0.0001, sin(length(vHoloWorldPos.xz) * 0.62 - uHoloTime * 2.4)), 14.0);
                    totalEmissiveRadiance += vec3(0.08, 0.56, 0.24) * (contour * 0.46 + gridLine * 0.34)
                        + vec3(0.18, 0.94, 0.44) * sweepWave * 0.36
                        + vec3(0.14, 0.85, 0.92) * radialPing * 0.44;`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-holo-terrain-v1';
        material.needsUpdate = true;
    } catch (_e) {
        // Fallback
    }
    return material;
}

export function createSkyDomeMesh(radius = 88, uniforms = SKY_DOME_UNIFORMS) {
    const geo = new THREE.SphereGeometry(radius, 24, 16);
    const mat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
            uTime: uniforms.uTime,
            uTopColor: uniforms.uTopColor,
            uHorizonColor: uniforms.uHorizonColor,
            uSunColor: uniforms.uSunColor,
            uSunDir: uniforms.uSunDir,
            uSunGlow: uniforms.uSunGlow,
            uAuroraMix: uniforms.uAuroraMix
        },
        vertexShader: `
            varying vec3 vWorldDir;
            void main() {
                vWorldDir = normalize(position);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform float uTime;
            uniform vec3 uTopColor;
            uniform vec3 uHorizonColor;
            uniform vec3 uSunColor;
            uniform vec3 uSunDir;
            uniform float uSunGlow;
            uniform float uAuroraMix;
            varying vec3 vWorldDir;
            void main() {
                vec3 dir = normalize(vWorldDir);
                float skyCurve = pow(max(0.0001, clamp(dir.y + 0.06, 0.0, 1.0)), 0.56);
                vec3 col = mix(uHorizonColor, uTopColor, skyCurve);

                // Sonnen-/Mond-Korona & Horizont-Streuung
                vec3 sDir = normalize(uSunDir);
                float sunDot = max(0.0001, dot(dir, sDir));
                float halo = pow(sunDot, 5.5) * 0.42 + pow(sunDot, 22.0) * 0.58 + pow(sunDot, 96.0) * 1.1;
                col += uSunColor * halo * uSunGlow;

                // Ziehende prozedurale Ödland-Wolkenschleier (0 extra Draw-Calls)
                float cloudElev = smoothstep(0.03, 0.36, dir.y) * smoothstep(0.92, 0.48, dir.y);
                vec2 cloudUv = dir.xz / max(0.22, dir.y + 0.24);
                float n1 = sin(cloudUv.x * 1.8 + uTime * 0.065) * cos(cloudUv.y * 1.5 - uTime * 0.048);
                float n2 = sin(cloudUv.x * 3.7 - cloudUv.y * 2.9 + uTime * 0.11) * 0.5;
                float n3 = cos(cloudUv.x * 6.4 + cloudUv.y * 5.1 - uTime * 0.15) * 0.25;
                float cloudMask = smoothstep(0.18, 0.85, (n1 + n2 + n3) * 0.5 + 0.5) * cloudElev;
                vec3 cloudLit = mix(uHorizonColor * 1.15, uSunColor * 1.12, pow(sunDot, 3.0) * 0.72 + 0.18);
                col = mix(col, cloudLit, cloudMask * 0.34);

                // Funkelnde Sterne & duale Rad-Aurora bei Nacht / Rad-Sturm
                float starGrid = sin(dir.x * 145.0) * sin(dir.y * 145.0) * sin(dir.z * 145.0);
                float starPin = smoothstep(0.94, 0.995, starGrid) * smoothstep(0.12, 0.55, dir.y);
                float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + dir.x * 40.0);
                col += vec3(0.75, 0.95, 0.85) * starPin * twinkle * clamp(uAuroraMix * 1.35, 0.0, 1.0);

                float auroraBand = sin(dir.x * 4.5 + uTime * 0.35 + sin(dir.z * 2.2) * 0.8) * cos(dir.z * 3.8 - uTime * 0.25);
                float auroraMask = smoothstep(0.05, 0.42, dir.y) * smoothstep(0.85, 0.32, dir.y);
                vec3 auroraCol = mix(vec3(0.08, 0.56, 0.24), vec3(0.32, 0.85, 0.38), sin(dir.x * 2.5 + uTime * 0.2) * 0.5 + 0.5);
                col += auroraCol * max(0.0, auroraBand) * auroraMask * uAuroraMix;

                gl_FragColor = vec4(col, 1.0);
            }
        `
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = -10;
    mesh.frustumCulled = false;
    mesh.userData = { isSkyDome: true };
    return mesh;
}

const _contactShadowCache = new Map();

export function getContactShadowCacheAssets() {
    const out = [];
    for (const entry of _contactShadowCache.values()) {
        if (entry && entry.geo) out.push(entry.geo);
        if (entry && entry.mat) out.push(entry.mat);
    }
    return out;
}

export function createContactShadowMesh(radius = 0.34, opacity = 0.36) {
    const key = `${Number(radius).toFixed(2)}:${Number(opacity).toFixed(2)}`;
    let entry = _contactShadowCache.get(key);
    if (!entry) {
        entry = {
            geo: new THREE.CircleGeometry(radius, 16),
            mat: new THREE.MeshBasicMaterial({
                color: 0x020617,
                transparent: true,
                opacity,
                depthWrite: false
            })
        };
        _contactShadowCache.set(key, entry);
    }
    const m = new THREE.Mesh(entry.geo, entry.mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.025;
    m.renderOrder = 2;
    return m;
}
