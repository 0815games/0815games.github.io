// Pip-Boy 3003 — 3D-V.A.T.S.-Gegnermodelle & Trefferzonen-Rigs
import * as THREE from 'three';
import { resolveEnemyArchId } from './palette.js';

export function buildVatsEnemyModel(enemy) {
    const arch = resolveEnemyArchId(enemy);
    const g = new THREE.Group();
    const partMap = new Map();
    const reg = (key, mesh) => {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.vatsPartKey = key;
        if (!partMap.has(key)) partMap.set(key, []);
        partMap.get(key).push(mesh);
        if (mesh.material && mesh.material.emissive) {
            mesh.userData.baseEmissive = mesh.material.emissive.getHex();
            mesh.userData.baseEmissiveIntensity = mesh.material.emissiveIntensity || 0;
        }
        return mesh;
    };
    const mkMat = (col, em = 0x052e16, ei = 0.22, extra = null) => new THREE.MeshStandardMaterial({
        color: col,
        emissive: em,
        emissiveIntensity: ei,
        roughness: extra?.roughness ?? 0.55,
        metalness: extra?.metalness ?? 0.08,
        transparent: Boolean(extra?.transparent),
        opacity: extra?.opacity ?? 1,
        flatShading: extra?.flatShading ?? true
    });
    const place = (key, geo, x, y, z, col, em = 0x052e16, ei = 0.22, opts = null) => {
        const m = new THREE.Mesh(geo, mkMat(col, em, ei, opts));
        m.position.set(x, y, z);
        if (opts?.rot) m.rotation.set(opts.rot[0] || 0, opts.rot[1] || 0, opts.rot[2] || 0);
        if (opts?.scale) m.scale.set(opts.scale[0] || 1, opts.scale[1] || 1, opts.scale[2] || 1);
        g.add(m);
        return reg(key, m);
    };
    const addEyes = (key, xOff, y, z, col = 0xef4444, r = 0.042) => {
        const eyeGeo = new THREE.SphereGeometry(r, 8, 6);
        place(key, eyeGeo, -xOff, y, z, col, col, 1.5);
        place(key, eyeGeo, xOff, y, z, col, col, 1.5);
    };

    if (arch === 'mirelurk') {
        const shellCol = 0x134e4a;
        const shellHigh = 0x14b8a6;
        const fleshCol = 0x0f766e;
        const clawCol = 0xd97706;

        place('shell', new THREE.SphereGeometry(0.56, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.68), 0, -0.02, -0.08, shellCol, 0x042f2e, 0.25, {
            scale: [1.14, 1.05, 1.18], rot: [-0.28, 0, 0]
        });
        for (const rz of [-0.24, 0.02, 0.24]) {
            place('shell', new THREE.TorusGeometry(0.46, 0.042, 6, 14, Math.PI), 0, 0.14 + rz * 0.35, rz - 0.08, shellHigh, 0x042f2e, 0.28, { rot: [-0.25, 0, 0] });
        }
        for (const sx of [-1, 1]) {
            place('shell', new THREE.ConeGeometry(0.06, 0.22, 5), sx * 0.48, 0.06, 0.16, shellHigh, 0x042f2e, 0.2, { rot: [0.4, 0, sx * -0.5] });
        }

        place('belly', new THREE.CylinderGeometry(0.28, 0.34, 0.56, 10), 0, -0.18, 0.08, fleshCol, 0x042f2e, 0.2, { scale: [1.05, 1, 0.72] });
        place('head', new THREE.IcosahedronGeometry(0.22, 1), 0, 0.16, 0.36, fleshCol, 0x042f2e, 0.24, { scale: [1.18, 0.78, 1.0] });
        place('weak', new THREE.SphereGeometry(0.11, 8, 6), 0, 0.10, 0.52, 0xfef08a, 0xca8a04, 0.75, { scale: [1.2, 0.65, 0.8] });
        for (const sx of [-1, 1]) {
            place('head', new THREE.CylinderGeometry(0.022, 0.028, 0.14, 6), sx * 0.13, 0.28, 0.44, shellHigh, 0x042f2e, 0.2, { rot: [0.35, 0, sx * -0.25] });
            place('head', new THREE.SphereGeometry(0.048, 8, 6), sx * 0.15, 0.34, 0.48, 0xfacc15, 0xfacc15, 1.5);
            place('head', new THREE.ConeGeometry(0.032, 0.16, 4), sx * 0.09, 0.02, 0.54, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.2] });
        }

        for (const sx of [-1, 1]) {
            const big = sx === -1 ? 1.28 : 0.96;
            place('arms', new THREE.CylinderGeometry(0.075, 0.06, 0.36, 7), sx * 0.42, -0.02, 0.24, clawCol, 0x042f2e, 0.2, { rot: [0.85, sx * -0.35, sx * 0.2] });
            place('claws', new THREE.SphereGeometry(0.16 * big, 9, 7), sx * 0.50, -0.14, 0.52, clawCol, 0x451a03, 0.25, { scale: [0.85, 0.72, 1.45] });
            place('claws', new THREE.ConeGeometry(0.065 * big, 0.28, 6), sx * 0.44, -0.10, 0.74, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * 0.22] });
            place('claws', new THREE.ConeGeometry(0.052 * big, 0.24, 6), sx * 0.56, -0.18, 0.72, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.22] });
        }
        for (const [lx, lz] of [[-0.30, 0.14], [0.30, 0.14], [-0.36, -0.14], [0.36, -0.14]]) {
            const sx = Math.sign(lx);
            place('legs', new THREE.CylinderGeometry(0.055, 0.042, 0.34, 6), lx, -0.40, lz, fleshCol, 0x042f2e, 0.2, { rot: [0, 0, sx * 0.25] });
            place('legs', new THREE.ConeGeometry(0.045, 0.26, 5), lx * 1.2, -0.62, lz + 0.04, clawCol, 0x042f2e, 0.2, { rot: [Math.PI, 0, 0] });
        }
    } else if (arch === 'radRoach' || arch === 'radScorpion') {
        const isScorp = arch === 'radScorpion';
        const colMain = isScorp ? 0x991b1b : 0x78350f;
        const colShell = isScorp ? 0x450a0a : 0x451a03;
        const colHigh = isScorp ? 0xdc2626 : 0xb45309;

        place('shell', new THREE.SphereGeometry(0.42, 12, 8), 0, -0.24, -0.02, colShell, 0x041208, 0.2, {
            scale: [isScorp ? 0.92 : 0.80, 0.46, 1.38]
        });
        for (const rz of [-0.32, -0.10, 0.12, 0.30]) {
            place('shell', new THREE.TorusGeometry(0.30, 0.036, 6, 12, Math.PI), 0, -0.22, rz, colHigh, 0x052e16, 0.22);
        }
        place('belly', new THREE.CylinderGeometry(0.24, 0.30, 0.84, 10), 0, -0.40, 0.02, colMain, 0x052e16, 0.2, {
            rot: [Math.PI / 2, 0, 0], scale: [1.0, 1, 0.5]
        });
        place('head', new THREE.IcosahedronGeometry(0.19, 1), 0, -0.28, 0.56, colMain, 0x052e16, 0.2, { scale: [1.1, 0.72, 1.0] });
        addEyes('head', 0.10, -0.22, 0.68, isScorp ? 0xfacc15 : 0xef4444, 0.038);
        for (const sx of [-1, 1]) {
            place('head', new THREE.ConeGeometry(0.028, 0.16, 4), sx * 0.09, -0.34, 0.72, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2.2, 0, sx * -0.25] });
        }

        const legZs = isScorp ? [-0.36, -0.14, 0.08, 0.28] : [-0.30, -0.02, 0.26];
        for (const sz of legZs) {
            for (const sx of [-1, 1]) {
                place('legs', new THREE.CylinderGeometry(0.030, 0.024, 0.34, 6), sx * 0.42, -0.34, sz, colMain, 0x052e16, 0.2, { rot: [0, 0, sx * 0.92] });
                place('legs', new THREE.ConeGeometry(0.024, 0.28, 5), sx * 0.58, -0.52, sz, colShell, 0x052e16, 0.2, { rot: [Math.PI, 0, sx * 0.18] });
            }
        }

        if (!isScorp) {
            for (const sx of [-1, 1]) {
                place('wings', new THREE.SphereGeometry(0.24, 8, 6), sx * 0.12, -0.13, -0.14, 0xa16207, 0x451a03, 0.25, {
                    scale: [0.68, 0.24, 1.65], rot: [0.08, sx * 0.14, 0], transparent: true, opacity: 0.85
                });
                place('head', new THREE.CylinderGeometry(0.010, 0.018, 0.62, 5), sx * 0.20, -0.10, 0.88, 0x84cc16, 0x365314, 0.45, { rot: [0.85, 0, sx * 0.42] });
            }
        } else {
            for (const sx of [-1, 1]) {
                place('arms', new THREE.CylinderGeometry(0.052, 0.044, 0.36, 7), sx * 0.36, -0.24, 0.52, colMain, 0x052e16, 0.2, { rot: [1.1, sx * -0.4, 0] });
                place('claws', new THREE.SphereGeometry(0.13, 8, 6), sx * 0.46, -0.18, 0.74, colHigh, 0x052e16, 0.25, { scale: [0.92, 0.72, 1.45] });
                place('claws', new THREE.ConeGeometry(0.052, 0.24, 6), sx * 0.41, -0.16, 0.94, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * 0.25] });
                place('claws', new THREE.ConeGeometry(0.042, 0.20, 6), sx * 0.52, -0.20, 0.92, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, sx * -0.2] });
            }
            const tailPts = [[0, -0.12, -0.50], [0, 0.08, -0.62], [0, 0.32, -0.54], [0, 0.50, -0.32], [0, 0.58, -0.12]];
            for (const [tx, ty, tz] of tailPts) {
                place('stinger', new THREE.SphereGeometry(0.092, 8, 6), tx, ty, tz, colMain, 0x052e16, 0.25);
            }
            place('stinger', new THREE.SphereGeometry(0.135, 10, 8), 0, 0.60, 0.06, 0xfacc15, 0xca8a04, 1.1);
            place('stinger', new THREE.ConeGeometry(0.048, 0.32, 6), 0, 0.54, 0.28, 0x18181b, 0x000000, 0.2, { rot: [Math.PI / 1.75, 0, 0] });
        }
    } else if (arch === 'bloatfly' || arch === 'cazador') {
        const isCaz = arch === 'cazador';
        const bodyCol = isCaz ? 0x1c1917 : 0x3f6212;
        const accentCol = isCaz ? 0xf97316 : 0xa3e635;

        place('torso', new THREE.SphereGeometry(0.26, 10, 8), 0, 0.10, 0.08, bodyCol, 0x052e16, 0.25, { scale: [0.92, 0.85, 1.25] });
        if (isCaz) {
            place('torso', new THREE.CylinderGeometry(0.07, 0.09, 0.22, 6), 0, 0.06, -0.22, bodyCol, 0x000000, 0.2, { rot: [Math.PI / 2, 0, 0] });
            for (let i = 0; i < 4; i++) {
                place('belly', new THREE.SphereGeometry(0.22 - i * 0.032, 10, 8), 0, 0.02 - i * 0.06, -0.38 - i * 0.18, i % 2 === 0 ? 0xf97316 : 0x1c1917, i % 2 === 0 ? 0x7c2d12 : 0x000000, 0.45);
            }
            for (const sx of [-1, 1]) {
                place('head', new THREE.CylinderGeometry(0.015, 0.022, 0.32, 5), sx * 0.12, 0.30, 0.62, 0xf97316, 0x7c2d12, 0.3, { rot: [0.7, 0, sx * 0.35] });
            }
        } else {
            place('belly', new THREE.SphereGeometry(0.38, 12, 10), 0, -0.06, -0.40, 0x84cc16, 0x39ff14, 0.72, { scale: [1.02, 0.94, 1.25], transparent: true, opacity: 0.92 });
        }
        place('head', new THREE.SphereGeometry(0.19, 10, 8), 0, 0.14, 0.48, bodyCol, 0x052e16, 0.25);
        addEyes('sensor', 0.12, 0.18, 0.56, isCaz ? 0xf97316 : 0xef4444, 0.095);
        place('head', new THREE.ConeGeometry(0.03, 0.30, 5), 0, 0.01, 0.70, 0x1c1917, 0x000000, 0.1, { rot: [Math.PI / 1.7, 0, 0] });
        const wingCol = isCaz ? 0xfb923c : 0xd9f99d;
        const wingEm = isCaz ? 0xea580c : 0x365314;
        const foreWingGeo = new THREE.CylinderGeometry(0.15, 0.06, 0.96, 6);
        const hindWingGeo = new THREE.CylinderGeometry(0.11, 0.05, 0.66, 6);
        const buildWingPivot = (side) => {
            const pivot = new THREE.Group();
            pivot.position.set(side * 0.22, 0.18, 0.08);
            const baseZ = side * (-Math.PI / 2.6);
            pivot.rotation.set(0.18, side * -0.22, baseZ);
            pivot.userData.baseRotZ = baseZ;

            const fore = new THREE.Mesh(foreWingGeo, mkMat(wingCol, wingEm, 0.55, {
                transparent: true,
                opacity: 0.74
            }));
            fore.position.set(0, 0.48, 0);
            fore.scale.set(1.25, 1.0, 0.14);
            pivot.add(fore);
            reg('wings', fore);

            const hind = new THREE.Mesh(hindWingGeo, mkMat(wingCol, wingEm, 0.42, {
                transparent: true,
                opacity: 0.64
            }));
            hind.position.set(side * -0.06, 0.32, -0.18);
            hind.rotation.x = -0.35;
            hind.scale.set(1.15, 1.0, 0.12);
            pivot.add(hind);
            reg('wings', hind);

            g.add(pivot);
            return pivot;
        };
        g.userData.wingL = buildWingPivot(-1);
        g.userData.wingR = buildWingPivot(1);
        for (const sx of [-1, 1]) {
            place('legs', new THREE.CylinderGeometry(0.02, 0.015, 0.36, 5), sx * 0.22, -0.22, 0.22, bodyCol, 0x052e16, 0.2, { rot: [0.6, 0, sx * 0.25] });
            place('legs', new THREE.CylinderGeometry(0.02, 0.015, 0.36, 5), sx * 0.24, -0.25, -0.05, bodyCol, 0x052e16, 0.2, { rot: [0.7, 0, sx * 0.3] });
        }
        place('stinger', new THREE.ConeGeometry(0.055, 0.44, 6), 0, -0.20, -1.02, accentCol, 0x854d0e, 0.85, { rot: [-Math.PI / 2.1, 0, 0] });
    } else if (arch === 'protectron' || arch === 'sentryBot') {
        const isSentry = arch === 'sentryBot';
        const metal = isSentry ? 0x475569 : 0x94a3b8;
        const darkMetal = 0x1e293b;
        const mOpts = { metalness: 0.68, roughness: 0.32 };

        if (isSentry) {
            place('shell', new THREE.CylinderGeometry(0.46, 0.56, 0.62, 10), 0, 0.14, 0, metal, 0x052e16, 0.15, mOpts);
            place('torso', new THREE.CylinderGeometry(0.38, 0.42, 0.52, 10), 0, 0.12, 0.05, darkMetal, 0x052e16, 0.2, mOpts);
            for (const sx of [-1, 1]) {
                place('shell', new THREE.SphereGeometry(0.24, 9, 7), sx * 0.54, 0.34, 0, metal, 0x052e16, 0.15, mOpts);
            }
            place('head', new THREE.CylinderGeometry(0.23, 0.28, 0.26, 8), 0, 0.54, 0.08, darkMetal, 0x052e16, 0.2, mOpts);
            place('sensor', new THREE.BoxGeometry(0.28, 0.075, 0.12), 0, 0.55, 0.28, 0xef4444, 0xef4444, 1.7);
            place('arms', new THREE.CylinderGeometry(0.12, 0.12, 0.42, 8), 0.62, 0.12, 0.16, darkMetal, 0x052e16, 0.2, { ...mOpts, rot: [Math.PI / 2, 0, 0] });
            for (let bIdx = 0; bIdx < 6; bIdx++) {
                const ang = (bIdx * Math.PI) / 3;
                place('arms', new THREE.CylinderGeometry(0.020, 0.020, 0.60, 6), 0.62 + Math.cos(ang) * 0.065, 0.12 + Math.sin(ang) * 0.065, 0.50, 0x94a3b8, 0x000000, 0.1, { ...mOpts, rot: [Math.PI / 2, 0, 0] });
            }
            place('arms', new THREE.TorusGeometry(0.075, 0.018, 6, 12), 0.62, 0.12, 0.72, darkMetal, 0x000000, 0.1, mOpts);
            place('arms', new THREE.BoxGeometry(0.28, 0.28, 0.48), -0.62, 0.16, 0.22, 0x3f6212, 0x052e16, 0.2, mOpts);
            for (const [rx, ry] of [[-0.56, 0.22], [-0.68, 0.22], [-0.56, 0.10], [-0.68, 0.10]]) {
                place('arms', new THREE.SphereGeometry(0.042, 6, 5), rx, ry, 0.46, 0xef4444, 0x991b1b, 0.7);
            }
            place('core', new THREE.CylinderGeometry(0.18, 0.18, 0.28, 10), 0, 0.22, -0.44, 0x39ff14, 0x39ff14, 1.7, { rot: [Math.PI / 2, 0, 0] });
            for (const sx of [-1, 1]) {
                place('core', new THREE.BoxGeometry(0.05, 0.26, 0.18), sx * 0.24, 0.22, -0.44, metal, 0x052e16, 0.2, mOpts);
            }
            for (const [lx, lz] of [[-0.36, 0.24], [0.36, 0.24], [0, -0.34]]) {
                place('legs', new THREE.CylinderGeometry(0.09, 0.11, 0.48, 6), lx, -0.42, lz, metal, 0x052e16, 0.2, mOpts);
                place('legs', new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12), lx, -0.66, lz, 0x111827, 0x000000, 0.1, { rot: [0, 0, Math.PI / 2] });
                place('legs', new THREE.BoxGeometry(0.20, 0.08, 0.34), lx, -0.52, lz, metal, 0x052e16, 0.15, mOpts);
            }
        } else {
            place('torso', new THREE.CylinderGeometry(0.32, 0.28, 0.64, 14), 0, 0.06, 0, metal, 0x052e16, 0.2, mOpts);
            place('shell', new THREE.TorusGeometry(0.32, 0.045, 6, 16), 0, 0.22, 0, 0xeab308, 0x713f12, 0.4, { rot: [Math.PI / 2, 0, 0] });
            place('shell', new THREE.BoxGeometry(0.36, 0.24, 0.12), 0, 0.04, 0.28, darkMetal, 0x052e16, 0.25, mOpts);
            place('shell', new THREE.BoxGeometry(0.24, 0.14, 0.04), 0, 0.06, 0.34, 0x39ff14, 0x39ff14, 1.3);
            place('sensor', new THREE.SphereGeometry(0.24, 14, 12), 0, 0.58, 0.02, 0xbae6fd, 0x0ea5e9, 0.55, { transparent: true, opacity: 0.44, metalness: 0.2, roughness: 0.08 });
            place('sensor', new THREE.CylinderGeometry(0.09, 0.10, 0.20, 8), 0, 0.56, 0.04, 0x0284c7, 0x38bdf8, 1.5);
            place('head', new THREE.CylinderGeometry(0.25, 0.26, 0.12, 12), 0, 0.42, 0.02, darkMetal, 0x052e16, 0.2, mOpts);
            for (const sx of [-1, 1]) {
                place('arms', new THREE.TorusGeometry(0.085, 0.032, 6, 10), sx * 0.39, 0.24, 0, darkMetal, 0x052e16, 0.2, { ...mOpts, rot: [0, Math.PI / 2, 0] });
                place('arms', new THREE.CylinderGeometry(0.08, 0.07, 0.38, 8), sx * 0.44, 0.06, 0.12, metal, 0x052e16, 0.2, { ...mOpts, rot: [-0.55, 0, 0] });
                place('claws', new THREE.ConeGeometry(0.042, 0.18, 5), sx * 0.40, -0.08, 0.34, darkMetal, 0x000000, 0.1, { rot: [Math.PI / 2, 0, sx * 0.25] });
                place('claws', new THREE.ConeGeometry(0.042, 0.18, 5), sx * 0.48, -0.14, 0.34, darkMetal, 0x000000, 0.1, { rot: [Math.PI / 2, 0, sx * -0.25] });
                place('arms', new THREE.SphereGeometry(0.034, 6, 5), sx * 0.44, -0.11, 0.28, 0xef4444, 0xef4444, 1.4);
            }
            place('core', new THREE.CylinderGeometry(0.13, 0.13, 0.24, 8), 0, 0.14, -0.32, 0x39ff14, 0x39ff14, 1.4, { rot: [Math.PI / 2, 0, 0] });
            for (const sx of [-1, 1]) {
                place('legs', new THREE.CylinderGeometry(0.11, 0.12, 0.48, 8), sx * 0.19, -0.48, 0, darkMetal, 0x052e16, 0.2, mOpts);
                place('legs', new THREE.BoxGeometry(0.22, 0.10, 0.32), sx * 0.19, -0.72, 0.06, metal, 0x052e16, 0.2, mOpts);
            }
        }
    } else if (arch === 'wildDog' || arch === 'moleRat' || arch === 'gecko' || arch === 'nightstalker') {
        const isGecko = arch === 'gecko';
        const isNight = arch === 'nightstalker';
        const isMole = arch === 'moleRat';
        const coat = isGecko ? 0x65a30d : (isNight ? 0x4c1d95 : (isMole ? 0xb47b5c : 0x78350f));
        const under = isGecko ? 0xd9f99d : (isNight ? 0x16a34a : (isMole ? 0xd6b4a1 : 0x451a03));

        place('torso', new THREE.CylinderGeometry(0.20, 0.24, 0.78, 10), 0, -0.14, 0, coat, 0x052e16, 0.2, { rot: [Math.PI / 2, 0, 0], scale: [1.0, 1.0, 0.85] });
        place('belly', new THREE.SphereGeometry(0.21, 8, 6), 0, -0.22, 0.02, under, 0x052e16, 0.15, { scale: [0.9, 0.65, 1.65] });
        place('head', new THREE.SphereGeometry(0.19, 10, 8), 0, 0.08, 0.48, coat, 0x052e16, 0.22);
        place('head', new THREE.CylinderGeometry(0.08, 0.14, 0.28, 8), 0, 0.02, 0.68, coat, 0x052e16, 0.22, { rot: [Math.PI / 2, 0, 0] });
        addEyes('head', 0.09, 0.14, 0.60, isNight ? 0x39ff14 : (isGecko ? 0xfacc15 : 0xef4444), 0.038);

        if (isMole) {
            for (const sx of [-1, 1]) {
                place('head', new THREE.BoxGeometry(0.042, 0.14, 0.032), sx * 0.042, -0.09, 0.82, 0xfef3c7, 0x713f12, 0.2);
                place('head', new THREE.SphereGeometry(0.04, 6, 5), sx * 0.15, 0.18, 0.42, 0xd6b4a1, 0x052e16, 0.15);
            }
        } else if (isGecko) {
            place('head', new THREE.CylinderGeometry(0.36, 0.22, 0.045, 12), 0, 0.06, 0.36, 0xf97316, 0x9a3412, 0.55, { rot: [Math.PI / 2.25, 0, 0] });
            for (const rz of [-0.28, -0.08, 0.12, 0.28]) {
                place('torso', new THREE.ConeGeometry(0.05, 0.20, 4), 0, 0.14, rz, 0xfacc15, 0x713f12, 0.35);
            }
        } else if (isNight) {
            place('head', new THREE.SphereGeometry(0.28, 10, 8), 0, 0.06, 0.34, 0x16a34a, 0x14532d, 0.35, { scale: [1.35, 1.05, 0.28] });
            place('head', new THREE.BoxGeometry(0.04, 0.015, 0.20), 0, -0.03, 0.86, 0xef4444, 0x991b1b, 0.6);
            for (const sx of [-1, 1]) {
                place('head', new THREE.ConeGeometry(0.025, 0.15, 5), sx * 0.06, -0.09, 0.78, 0xfef3c7, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
                place('head', new THREE.ConeGeometry(0.055, 0.18, 4), sx * 0.13, 0.26, 0.44, 0x4c1d95, 0x052e16, 0.2);
            }
        } else {
            place('torso', new THREE.TorusGeometry(0.18, 0.035, 6, 12), 0, 0.00, 0.34, 0xdc2626, 0x450a0a, 0.35, { rot: [0.4, 0, 0] });
            for (const sx of [-1, 1]) {
                place('head', new THREE.ConeGeometry(0.055, 0.18, 4), sx * 0.11, 0.26, 0.44, coat, 0x052e16, 0.2);
                place('head', new THREE.ConeGeometry(0.022, 0.09, 4), sx * 0.05, -0.06, 0.76, 0xffffff, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
            }
        }
        for (const [lx, lz, key] of [[-0.19, 0.28, 'arms'], [0.19, 0.28, 'arms'], [-0.19, -0.28, 'legs'], [0.19, -0.28, 'legs']]) {
            place(key, new THREE.CylinderGeometry(0.065, 0.05, 0.44, 7), lx, -0.44, lz, coat, 0x052e16, 0.2);
            place(key, new THREE.SphereGeometry(isMole ? 0.095 : 0.075, 6, 5), lx, -0.68, lz + 0.04, under, 0x052e16, 0.2, { scale: [1, 0.6, 1.35] });
        }
        place('stinger', new THREE.CylinderGeometry(0.035, 0.065, 0.56, 6), 0, -0.06, -0.60, isMole ? 0xd6b4a1 : coat, 0x052e16, 0.2, { rot: [Math.PI / 2.6, 0, 0] });
        if (isNight) {
            for (let k = 0; k < 4; k++) {
                place('stinger', new THREE.SphereGeometry(0.068 - k * 0.01, 7, 5), 0, 0.06 + k * 0.04, -0.84 - k * 0.08, 0xfacc15, 0x854d0e, 0.75);
            }
        }
    } else if (arch === 'yaoGuai') {
        const fur = 0x78350f;
        const darkFur = 0x451a03;
        place('torso', new THREE.SphereGeometry(0.42, 12, 9), 0, -0.02, -0.06, fur, 0x052e16, 0.2, { scale: [1.1, 0.95, 1.35] });
        place('shell', new THREE.SphereGeometry(0.32, 10, 8), 0, 0.22, 0.22, darkFur, 0x052e16, 0.2, { scale: [1.15, 0.92, 0.9] });
        place('belly', new THREE.SphereGeometry(0.32, 10, 8), 0, -0.18, 0.02, darkFur, 0x052e16, 0.15, { scale: [0.95, 0.75, 1.25] });

        place('head', new THREE.SphereGeometry(0.24, 12, 9), 0, 0.26, 0.44, fur, 0x052e16, 0.22);
        place('head', new THREE.CylinderGeometry(0.11, 0.15, 0.26, 8), 0, 0.18, 0.64, darkFur, 0x000000, 0.1, { rot: [Math.PI / 2, 0, 0] });
        addEyes('head', 0.10, 0.30, 0.60, 0xef4444, 0.042);
        for (const sx of [-1, 1]) {
            place('head', new THREE.SphereGeometry(0.065, 6, 5), sx * 0.19, 0.45, 0.38, darkFur, 0x052e16, 0.2);
            place('head', new THREE.ConeGeometry(0.028, 0.12, 4), sx * 0.065, 0.08, 0.72, 0xfef3c7, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
        }
        for (const [lx, lz, key] of [[-0.34, 0.28, 'arms'], [0.34, 0.28, 'arms'], [-0.30, -0.32, 'legs'], [0.30, -0.32, 'legs']]) {
            place(key, new THREE.CylinderGeometry(0.12, 0.095, 0.54, 8), lx, -0.34, lz, fur, 0x052e16, 0.2);
            place('claws', new THREE.SphereGeometry(0.12, 7, 5), lx, -0.62, lz + 0.06, darkFur, 0x000000, 0.15);
            for (const cx of [-0.05, 0, 0.05]) {
                place('claws', new THREE.ConeGeometry(0.022, 0.18, 4), lx + cx, -0.66, lz + 0.18, 0xfef3c7, 0x713f12, 0.2, { rot: [Math.PI / 2, 0, 0] });
            }
        }
    } else if (arch === 'gulper') {
        const skin = 0x15803d;
        const glowBelly = 0xa3e635;
        const gillCol = 0xf43f5e;
        place('torso', new THREE.CylinderGeometry(0.24, 0.30, 0.78, 10), 0, -0.02, -0.05, skin, 0x052e16, 0.25, { rot: [Math.PI / 2.6, 0, 0] });
        place('belly', new THREE.SphereGeometry(0.26, 10, 8), 0, -0.14, 0.06, glowBelly, 0x39ff14, 0.55, { scale: [0.95, 0.8, 1.3] });
        place('head', new THREE.SphereGeometry(0.28, 12, 9), 0, 0.30, 0.32, skin, 0x14532d, 0.35, { scale: [1.4, 0.65, 1.15] });
        addEyes('head', 0.20, 0.38, 0.44, 0xfacc15, 0.055);
        for (const sx of [-1, 1]) {
            for (let gi = 0; gi < 3; gi++) {
                place('head', new THREE.ConeGeometry(0.042, 0.26, 5), sx * (0.36 + gi * 0.04), 0.26 - gi * 0.08, 0.18 - gi * 0.05, gillCol, 0xbe123c, 0.55, { rot: [0, 0, sx * (-1.15 - gi * 0.15)] });
            }
        }
        for (const [lx, lz, key] of [[-0.28, 0.20, 'arms'], [0.28, 0.20, 'arms'], [-0.26, -0.24, 'legs'], [0.26, -0.24, 'legs']]) {
            place(key, new THREE.CylinderGeometry(0.07, 0.055, 0.42, 7), lx, -0.36, lz, skin, 0x052e16, 0.2);
            place('claws', new THREE.SphereGeometry(0.095, 6, 5), lx, -0.58, lz + 0.06, glowBelly, 0x39ff14, 0.3, { scale: [1.2, 0.45, 1.3] });
        }
        place('stinger', new THREE.BoxGeometry(0.10, 0.26, 0.72), 0, -0.22, -0.64, skin, 0x14532d, 0.3, { rot: [-0.25, 0, 0] });
    } else if (arch === 'centaur') {
        const flesh = 0x9f1239;
        const sore = 0x84cc16;
        place('torso', new THREE.SphereGeometry(0.36, 12, 9), 0, -0.08, 0, flesh, 0x4c0519, 0.3, { scale: [1.15, 0.85, 1.35] });
        place('belly', new THREE.SphereGeometry(0.28, 10, 8), 0, -0.22, 0.08, 0xbe123c, 0x4c0519, 0.25);
        for (const [px, py, pz] of [[-0.14, 0.24, -0.10], [0.16, 0.22, -0.18], [0, 0.28, 0.05]]) {
            place('shell', new THREE.SphereGeometry(0.11, 8, 6), px, py, pz, sore, 0x39ff14, 0.85);
        }
        place('head', new THREE.IcosahedronGeometry(0.23, 1), 0, 0.22, 0.32, 0xbe123c, 0x4c0519, 0.35, { scale: [1.2, 0.9, 1.0] });
        addEyes('head', 0.11, 0.28, 0.48, 0xfacc15, 0.048);
        for (const tx of [-0.09, 0, 0.09]) {
            place('head', new THREE.CylinderGeometry(0.025, 0.012, 0.48, 5), tx, 0.02, 0.56, 0xf43f5e, 0x881337, 0.5, { rot: [1.05, 0, tx * 2.2] });
        }
        for (const [ax, az] of [[-0.36, 0.32], [0.36, 0.32], [-0.42, 0], [0.42, 0], [-0.34, -0.30], [0.34, -0.30]]) {
            const sx = Math.sign(ax);
            place('arms', new THREE.CylinderGeometry(0.06, 0.045, 0.52, 6), ax, -0.32, az, flesh, 0x4c0519, 0.25, { rot: [0, 0, sx * 0.55] });
            place('claws', new THREE.SphereGeometry(0.075, 6, 5), ax * 1.25, -0.56, az + 0.05, 0xe11d48, 0x4c0519, 0.25);
        }
    } else if (arch === 'sporeCarrier' || arch === 'sporeBrute') {
        const isBrute = arch === 'sporeBrute';
        const s = isBrute ? 1.24 : 1.0;
        const bark = 0x166534;
        const sporeCol = 0x84cc16;
        place('torso', new THREE.CylinderGeometry(0.28 * s, 0.22 * s, 0.62 * s, 10), 0, 0.08, 0, bark, 0x052e16, 0.22);
        place('shell', new THREE.SphereGeometry(0.32 * s, 10, 8), 0, 0.16, -0.06, bark, 0x052e16, 0.2, { scale: [1.15, 0.95, 0.8] });
        place('head', new THREE.SphereGeometry(0.18 * s, 10, 8), 0, 0.56 * s, 0.04, bark, 0x14532d, 0.25);
        place('head', new THREE.ConeGeometry(0.26 * s, 0.22 * s, 8), 0, 0.72 * s, 0.02, sporeCol, 0x39ff14, 0.95);
        addEyes('head', 0.075 * s, 0.56 * s, 0.19 * s, 0xd9f99d, 0.04);
        place('weak', new THREE.SphereGeometry(0.19 * s, 10, 8), isBrute ? 0 : 0.26 * s, isBrute ? 0.12 : 0.38, isBrute ? 0.22 : 0.04, sporeCol, 0x65a30d, 1.45);
        place('weak', new THREE.SphereGeometry(0.13 * s, 8, 6), -0.22 * s, 0.34, 0.08, sporeCol, 0x65a30d, 1.3);
        for (const sx of [-1, 1]) {
            place('arms', new THREE.CylinderGeometry(0.095 * s, 0.075 * s, 0.48 * s, 8), sx * 0.40 * s, 0.08, 0.08, bark, 0x052e16, 0.2, { rot: [-0.3, 0, sx * 0.15] });
            place('legs', new THREE.CylinderGeometry(0.11 * s, 0.09 * s, 0.50 * s, 8), sx * 0.17 * s, -0.46, 0, bark, 0x052e16, 0.2);
        }
    } else if (arch === 'chronoDrone' || arch === 'primeAutomaton') {
        const isPrime = arch === 'primeAutomaton';
        const metal = isPrime ? 0x1e293b : 0x334155;
        const glowCol = isPrime ? 0xfacc15 : 0x22d3ee;
        const mOpts = { metalness: 0.72, roughness: 0.28 };
        if (isPrime) {
            place('shell', new THREE.CylinderGeometry(0.46, 0.54, 0.62, 10), 0, 0.14, 0, 0xeab308, 0x713f12, 0.25, mOpts);
            place('torso', new THREE.CylinderGeometry(0.36, 0.40, 0.52, 10), 0, 0.12, 0.04, metal, 0x052e16, 0.2, mOpts);
            place('head', new THREE.CylinderGeometry(0.22, 0.26, 0.24, 8), 0, 0.54, 0.06, 0xfacc15, 0x854d0e, 0.35, mOpts);
            place('sensor', new THREE.BoxGeometry(0.28, 0.08, 0.12), 0, 0.55, 0.26, glowCol, glowCol, 1.8);
            place('core', new THREE.CylinderGeometry(0.17, 0.17, 0.28, 10), 0, 0.18, 0.40, glowCol, glowCol, 1.8, { rot: [Math.PI / 2, 0, 0] });
            for (const sx of [-1, 1]) {
                place('arms', new THREE.BoxGeometry(0.24, 0.24, 0.54), sx * 0.58, 0.14, 0.20, metal, 0x052e16, 0.2, mOpts);
                place('arms', new THREE.CylinderGeometry(0.05, 0.05, 0.44, 8), sx * 0.58, 0.14, 0.54, glowCol, glowCol, 1.3, { rot: [Math.PI / 2, 0, 0] });
                place('legs', new THREE.CylinderGeometry(0.11, 0.13, 0.48, 8), sx * 0.24, -0.44, 0, metal, 0x052e16, 0.2, mOpts);
            }
        } else {
            place('core', new THREE.OctahedronGeometry(0.28, 0), glowCol, glowCol, 1.8);
            place('shell', new THREE.TorusGeometry(0.46, 0.055, 8, 20), 0, 0.02, 0, metal, 0x0ea5e9, 0.35, { ...mOpts, rot: [0.6, 0.3, 0] });
            place('shell', new THREE.TorusGeometry(0.36, 0.04, 6, 18), 0, 0.02, 0, glowCol, glowCol, 1.4, { rot: [-0.5, 0.9, 0] });
            place('sensor', new THREE.SphereGeometry(0.13, 10, 8), 0, 0.36, 0.18, 0x67e8f9, 0x22d3ee, 1.9);
            for (const sx of [-1, 1]) {
                place('arms', new THREE.CylinderGeometry(0.045, 0.035, 0.42, 6), sx * 0.44, -0.14, 0.22, metal, 0x0284c7, 0.5, { ...mOpts, rot: [Math.PI / 2.2, 0, sx * 0.2] });
            }
        }
    } else if (arch === 'phaseGhoul' || arch === 'vaultGuard') {
        const isPhase = arch === 'phaseGhoul';
        const suitCol = isPhase ? 0x312e81 : 0x1d4ed8;
        const glowCol = isPhase ? 0x22d3ee : 0xfacc15;
        const pOpts = isPhase ? { transparent: true, opacity: 0.82 } : { metalness: 0.38, roughness: 0.52 };
        place('torso', new THREE.CylinderGeometry(0.28, 0.22, 0.62, 10), 0, 0.08, 0, suitCol, isPhase ? 0x22d3ee : 0x052e16, isPhase ? 0.55 : 0.2, { ...pOpts, scale: [1.08, 1, 0.72] });
        if (!isPhase) {
            place('weak', new THREE.BoxGeometry(0.16, 0.22, 0.14), 0.24, 0.22, -0.18, glowCol, 0x854d0e, 0.9);
        }
        place('head', new THREE.SphereGeometry(0.18, 10, 8), 0, 0.56, 0.04, isPhase ? 0x4338ca : 0x1e293b, isPhase ? 0x22d3ee : 0x052e16, isPhase ? 0.6 : 0.2, pOpts);
        place('head', new THREE.BoxGeometry(0.22, 0.075, 0.12), 0, 0.57, 0.18, glowCol, glowCol, isPhase ? 1.6 : 0.9);
        for (const sx of [-1, 1]) {
            place('arms', new THREE.CylinderGeometry(0.09, 0.075, 0.46, 8), sx * 0.38, 0.08, 0.06, suitCol, 0x052e16, 0.2, { ...pOpts, rot: [-0.25, 0, sx * 0.12] });
            place('legs', new THREE.CylinderGeometry(0.10, 0.085, 0.50, 8), sx * 0.17, -0.46, 0, suitCol, 0x052e16, 0.2, pOpts);
        }
        if (!isPhase) {
            place('arms', new THREE.BoxGeometry(0.09, 0.12, 0.52), 0.40, -0.10, 0.36, 0x1e293b, 0x000000, 0.1, { metalness: 0.7 });
        }
    } else {
        const isDeath = arch === 'deathclaw';
        const isRust = arch === 'rustMutant';
        const isMutant = arch === 'superMutant' || isRust;
        const isGhoul = arch === 'ghoul';
        const isGunner = arch === 'gunner';

        const skinCol = isDeath ? 0x7f1d1d
            : (isRust ? 0x556b2f
            : (isMutant ? 0x4d7c0f
            : (isGhoul ? 0x92400e : (isGunner ? 0x365314 : 0x57534e))));
        const armorCol = isDeath ? 0x450a0a
            : (isRust ? 0x9a3412
            : (isMutant ? 0x3f3f46
            : (isGunner ? 0x334155 : 0x713f12)));
        const s = isDeath ? 1.20 : (isMutant ? 1.15 : 1.0);

        place('torso', new THREE.CylinderGeometry(0.29 * s, 0.23 * s, 0.62 * s, 10), 0, 0.08, 0, skinCol, 0x052e16, 0.2, { scale: [1.08, 1, 0.72] });
        place('belly', new THREE.SphereGeometry(0.24 * s, 8, 6), 0, -0.14, 0.06, skinCol, 0x052e16, 0.2, { scale: [1.0, 0.85, 0.8] });

        if (isDeath) {
            for (let i = 0; i < 5; i++) {
                place('shell', new THREE.ConeGeometry(0.065, 0.28, 5), 0, 0.42 - i * 0.16, -0.22 - i * 0.03, 0xfef3c7, 0x713f12, 0.35, { rot: [-0.85, 0, 0] });
            }
            place('stinger', new THREE.ConeGeometry(0.11, 0.88, 7), 0, -0.34, -0.52, skinCol, 0x450a0a, 0.25, { rot: [-1.15, 0, 0] });
        } else if (isGhoul) {
            for (const ry of [0.18, 0.06, -0.06]) {
                place('belly', new THREE.TorusGeometry(0.20, 0.022, 5, 10, Math.PI), 0, ry, 0.08, 0xe7e5e4, 0x000000, 0.15, { rot: [Math.PI / 2, 0, 0] });
            }
        } else {
            place('shell', new THREE.BoxGeometry(0.56 * s, 0.34 * s, 0.38 * s), 0, 0.16, 0, armorCol, 0x052e16, 0.18, { metalness: 0.38, roughness: 0.52 });
            place('shell', new THREE.SphereGeometry(0.16 * s, 8, 6), -0.34 * s, 0.28, 0, armorCol, 0x052e16, 0.2, { metalness: 0.42 });
            place('shell', new THREE.SphereGeometry(0.16 * s, 8, 6), 0.34 * s, 0.28, 0, armorCol, 0x052e16, 0.2, { metalness: 0.42 });
            if (arch === 'raider') {
                place('shell', new THREE.ConeGeometry(0.038, 0.22, 5), -0.40, 0.45, 0, 0xd4d4d8, 0x000000, 0.1, { rot: [0, 0, 0.35] });
                place('shell', new THREE.ConeGeometry(0.038, 0.22, 5), 0.40, 0.45, 0, 0xd4d4d8, 0x000000, 0.1, { rot: [0, 0, -0.35] });
                place('shell', new THREE.BoxGeometry(0.08, 0.46, 0.42), 0, 0.14, 0, 0xb45309, 0x000000, 0.15, { rot: [0, 0, 0.55] });
            } else if (isMutant) {
                place('shell', new THREE.BoxGeometry(0.08, 0.52, 0.44), 0, 0.14, 0, 0x94a3b8, 0x000000, 0.2, { metalness: 0.7, rot: [0, 0, 0.55] });
                place('shell', new THREE.BoxGeometry(0.08, 0.52, 0.44), 0, 0.14, 0, 0x94a3b8, 0x000000, 0.2, { metalness: 0.7, rot: [0, 0, -0.55] });
            }
        }

        const headY = 0.56 * s;
        if (isDeath) {
            place('head', new THREE.IcosahedronGeometry(0.21, 1), 0, headY, 0.10, skinCol, 0x450a0a, 0.3, { scale: [0.95, 0.9, 1.32] });
            place('head', new THREE.BoxGeometry(0.18, 0.08, 0.24), 0, headY - 0.10, 0.24, armorCol, 0x000000, 0.1);
            addEyes('head', 0.09, headY + 0.04, 0.26, 0xef4444, 0.044);
            for (const sx of [-1, 1]) {
                place('head', new THREE.ConeGeometry(0.06, 0.48, 6), sx * 0.22, headY + 0.24, -0.06, 0xfef3c7, 0x713f12, 0.25, { rot: [0.55, 0, sx * -0.45] });
                place('head', new THREE.ConeGeometry(0.025, 0.11, 4), sx * 0.06, headY - 0.06, 0.34, 0xffffff, 0x000000, 0.1, { rot: [Math.PI, 0, 0] });
            }
        } else {
            const headCol = isMutant ? 0x65a30d : (isGhoul ? 0xa16207 : 0xd6d3d1);
            place('head', new THREE.SphereGeometry(0.18 * s, 10, 8), 0, headY, 0.04, headCol, 0x052e16, 0.2);
            if (isMutant) {
                place('head', new THREE.BoxGeometry(0.28, 0.06, 0.12), 0, headY + 0.07, 0.18, 0x4d7c0f, 0x052e16, 0.2);
                for (const sx of [-1, 1]) {
                    place('head', new THREE.ConeGeometry(0.025, 0.09, 4), sx * 0.07, headY - 0.06, 0.20, 0xfef3c7, 0x000000, 0.1);
                }
                addEyes('head', 0.075 * s, headY + 0.02, 0.20 * s, 0xfacc15, 0.036);
            } else if (isGunner || arch === 'raider') {
                place('head', new THREE.SphereGeometry(0.20, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, headY + 0.02, 0.04, isGunner ? 0x1e293b : 0x57534e, 0x052e16, 0.2);
                place('head', new THREE.BoxGeometry(0.22, 0.08, 0.12), 0, headY + 0.01, 0.18, isGunner ? 0x38bdf8 : 0xef4444, isGunner ? 0x0284c7 : 0x991b1b, 1.2);
                if (arch === 'raider') {
                    place('head', new THREE.BoxGeometry(0.045, 0.15, 0.24), 0, headY + 0.22, 0.02, 0xef4444, 0x991b1b, 0.4);
                } else {
                    for (const sx of [-1, 1]) {
                        place('head', new THREE.CylinderGeometry(0.032, 0.032, 0.09, 6), sx * 0.055, headY + 0.14, 0.20, 0x39ff14, 0x166534, 0.9, { rot: [Math.PI / 2, 0, 0] });
                    }
                }
            } else {
                addEyes('head', 0.075 * s, headY + 0.02, 0.19 * s, 0x39ff14, 0.040);
            }
        }

        for (const sx of [-1, 1]) {
            place('arms', new THREE.CylinderGeometry(0.095 * s, 0.08 * s, 0.46 * s, 8), sx * 0.40 * s, 0.08, 0.06, skinCol, 0x052e16, 0.2, { rot: [-0.25, 0, sx * 0.12] });
            if (isDeath) {
                place('claws', new THREE.SphereGeometry(0.11 * s, 7, 5), sx * 0.43 * s, -0.18, 0.16, skinCol, 0x052e16, 0.2);
                for (const cx of [-0.06, 0, 0.06]) {
                    place('claws', new THREE.ConeGeometry(0.028 * s, 0.30 * s, 5), sx * 0.43 * s + cx, -0.26, 0.30, 0xfef3c7, 0x713f12, 0.3, { rot: [Math.PI / 2.2, 0, 0] });
                }
            } else {
                place('claws', new THREE.SphereGeometry(0.09 * s, 7, 5), sx * 0.42 * s, -0.16, 0.16, skinCol, 0x052e16, 0.2);
            }
        }
        if (arch === 'raider' || isGunner || isMutant) {
            const gunLen = isMutant ? 0.72 : 0.56;
            place('arms', new THREE.BoxGeometry(0.09, 0.12, gunLen), 0.42 * s, -0.10, 0.38, 0x27272a, 0x000000, 0.1, { metalness: 0.65, roughness: 0.38 });
            place('arms', new THREE.CylinderGeometry(0.022, 0.022, 0.26, 6), 0.42 * s, -0.07, 0.68, 0x94a3b8, 0x000000, 0.1, { metalness: 0.7, rot: [Math.PI / 2, 0, 0] });
            if (isGunner) {
                place('arms', new THREE.BoxGeometry(0.05, 0.05, 0.16), 0.42 * s, -0.04, 0.54, 0x38bdf8, 0x38bdf8, 1.4);
            }
        }

        for (const sx of [-1, 1]) {
            place('legs', new THREE.CylinderGeometry(0.11 * s, 0.09 * s, 0.52 * s, 8), sx * 0.17 * s, -0.46, 0, isDeath ? skinCol : 0x334155, 0x052e16, 0.2);
            place('legs', new THREE.BoxGeometry(0.18 * s, 0.11, 0.28 * s), sx * 0.17 * s, -0.72, 0.05, isDeath ? 0xfef3c7 : 0x1e293b, 0x000000, 0.15);
        }
    }

    if (enemy && (enemy.isBoss || enemy.isLegendary)) {
        const auraCol = enemy.isBoss ? 0xef4444 : 0xfacc15;
        const halo = new THREE.Mesh(
            new THREE.TorusGeometry(0.46, 0.025, 6, 24),
            new THREE.MeshBasicMaterial({ color: auraCol, transparent: true, opacity: 0.85 })
        );
        halo.rotation.x = Math.PI / 2;
        halo.position.y = 0.92;
        g.add(halo);
    }

    return { group: g, partMap };
}
