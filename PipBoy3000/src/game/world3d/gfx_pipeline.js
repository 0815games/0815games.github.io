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
                    float crest = pow(max(0.0001, (c1 + c2) * 0.5), 2.4);
                    float fresnel = pow(max(0.0001, 1.0 - clamp(abs(normalize(vViewPosition).z), 0.0, 1.0)), 2.6);
                    totalEmissiveRadiance += vec3(0.09, 0.34, 0.42) * crest + vec3(0.06, 0.22, 0.28) * fresnel;`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-water-wave-v2';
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
                    diffuseColor.rgb *= (0.91 + (g1 * 0.45 + g2 * 0.35 + gMacro * 0.45) * 0.13);
                    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.76 + strata * 0.40), slopeMix * (1.0 - uIsDungeon));`
                )
                .replace(
                    '#include <roughnessmap_fragment>',
                    `#include <roughnessmap_fragment>
                    float puddleNoise = sin(vTerrainWorldPos.x * 1.15 + 0.8) * cos(vTerrainWorldPos.z * 1.15 - 0.5);
                    float puddleMask = smoothstep(0.28, 0.65, puddleNoise) * clamp(uRainWetness, 0.0, 1.0) * (1.0 - uIsDungeon);
                    roughnessFactor = mix(roughnessFactor, 0.14, puddleMask);`
                );
        };
        material.customProgramCacheKey = () => 'pipboy-terrain-detail-v1';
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
                uStrength: { value: opts.strength ?? 0.54 },
                uVignette: { value: opts.vignette ?? 0.22 },
                uVibrance: { value: opts.vibrance ?? 0.16 },
                uFlashColor: { value: new THREE.Color(0xfacc15) },
                uFlashStrength: { value: 0.0 }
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
                varying vec2 vUv;
                void main() {
                    vec4 base = texture2D(tBase, vUv);
                    vec3 bloom = texture2D(tBloom, vUv).rgb;
                    vec3 col = base.rgb + bloom * uStrength;
                    float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
                    float maxC = max(col.r, max(col.g, col.b));
                    float minC = min(col.r, min(col.g, col.b));
                    float sat = maxC - minC;
                    col = mix(vec3(luma), col, 1.0 + uVibrance * (1.0 - clamp(sat, 0.0, 1.0)));
                    col += uFlashColor * uFlashStrength;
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
        let blurPasses = Math.max(2, Math.min(3, Number(opts.blurPasses) || 2));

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
                    float contour = smoothstep(0.92, 1.0, abs(sin(vHoloWorldPos.y * 14.0)));
                    float gridX = smoothstep(0.96, 1.0, abs(cos(vHoloWorldPos.x * 1.0472)));
                    float gridZ = smoothstep(0.96, 1.0, abs(cos(vHoloWorldPos.z * 1.0472)));
                    float gridLine = max(gridX, gridZ) * 0.42;
                    float sweepWave = pow(max(0.0001, sin(vHoloWorldPos.z * 0.35 - uHoloTime * 2.1)), 10.0);
                    totalEmissiveRadiance += vec3(0.08, 0.52, 0.22) * (contour * 0.42 + gridLine * 0.32) + vec3(0.18, 0.92, 0.42) * sweepWave * 0.38;`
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
                float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
                float skyCurve = pow(max(0.0001, clamp(dir.y + 0.06, 0.0, 1.0)), 0.58);
                vec3 col = mix(uHorizonColor, uTopColor, skyCurve);
                float sunDot = max(0.0001, dot(dir, normalize(uSunDir)));
                float halo = pow(sunDot, 7.0) * 0.55 + pow(sunDot, 48.0) * 0.85;
                col += uSunColor * halo * uSunGlow;
                float auroraBand = sin(dir.x * 4.5 + uTime * 0.35) * cos(dir.z * 3.8 - uTime * 0.25);
                float auroraMask = smoothstep(0.05, 0.45, dir.y) * smoothstep(0.85, 0.35, dir.y);
                col += vec3(0.08, 0.48, 0.20) * max(0.0, auroraBand) * auroraMask * uAuroraMix;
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
