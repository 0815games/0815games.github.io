// Pip-Boy 3003 — Phase 1D: Taktile 3D-Minispiel-Bühnen für alle 7 Minispiele
import * as THREE from 'three';
import { createTerminalCrtTexture, createDicePipTexture, createHazardStripeTexture, createDialScaleTexture } from './palette.js';

function disposeGroup(group) {
    if (!group) return;
    while (group.children.length > 0) {
        const ch = group.children[0];
        group.remove(ch);
        if (ch.traverse) {
            ch.traverse((node) => {
                if (node.geometry && typeof node.geometry.dispose === 'function') node.geometry.dispose();
                if (node.material) {
                    const mats = Array.isArray(node.material) ? node.material : [node.material];
                    for (const m of mats) {
                        if (m && typeof m.dispose === 'function') m.dispose();
                    }
                }
            });
        }
    }
}

export function buildMinigameSceneContent(root, opts = {}) {
    disposeGroup(root);
    const type = String(opts.minigameType || 'hacking');
    const st = opts.mgState || {};

    // Gemeinsamer Werkbank-Sockel
    const desk = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 0.18, 2.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, metalness: 0.25, flatShading: true })
    );
    desk.position.y = -0.10;
    desk.receiveShadow = true;
    root.add(desk);

    const anim = {
        kind: 'minigame',
        minigameType: type,
        updateState: null
    };

    if (type === 'lockpicking') {
        const housing = new THREE.Mesh(
            new THREE.CylinderGeometry(0.72, 0.72, 0.28, 16),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35, flatShading: true })
        );
        housing.rotation.x = Math.PI / 2;
        housing.position.set(0, 0.62, -0.15);
        root.add(housing);

        const lockCylinder = new THREE.Group();
        lockCylinder.position.set(0, 0.62, 0.02);
        const core = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.42, 0.16, 14),
            new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.7, roughness: 0.3, flatShading: true })
        );
        core.rotation.x = Math.PI / 2;
        core.userData.mgAction = { type: 'lockpicking', action: 'test', label: 'Zylinder testen' };
        lockCylinder.add(core);
        const keyhole = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.34, 0.18),
            new THREE.MeshStandardMaterial({ color: 0x020617 })
        );
        keyhole.userData.mgAction = { type: 'lockpicking', action: 'test', label: 'Zylinder testen' };
        lockCylinder.add(keyhole);

        const driver = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.65, 0.05),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 })
        );
        driver.position.set(0, -0.35, 0.12);
        driver.userData.mgAction = { type: 'lockpicking', action: 'test', label: 'Zylinder testen' };
        lockCylinder.add(driver);
        root.add(lockCylinder);

        for (const [sx, delta, lbl] of [[-1, -8, 'Dietrich links'], [1, 8, 'Dietrich rechts']]) {
            const pad = new THREE.Mesh(
                new THREE.ConeGeometry(0.14, 0.26, 4),
                new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.6, flatShading: true })
            );
            pad.position.set(sx * 0.96, 0.62, 0.08);
            pad.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
            pad.userData.mgAction = { type: 'lockpicking', action: 'rotate', delta, label: lbl };
            root.add(pad);
        }

        const pinPivot = new THREE.Group();
        pinPivot.position.set(0, 0.62, 0.14);
        const pinShaft = new THREE.Mesh(
            new THREE.CylinderGeometry(0.022, 0.022, 0.86, 6),
            new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
        );
        pinShaft.position.y = 0.38;
        pinPivot.add(pinShaft);
        const pinHandle = new THREE.Mesh(
            new THREE.BoxGeometry(0.10, 0.14, 0.04),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x713f12, emissiveIntensity: 0.5 })
        );
        pinHandle.position.y = 0.80;
        pinPivot.add(pinHandle);
        root.add(pinPivot);

        anim.lockCylinder = lockCylinder;
        anim.pinPivot = pinPivot;
        anim.updateState = (s) => {
            if (!s) return;
            const curAng = ((Number(s.currentAngle) || 0) * Math.PI) / 180;
            const lckAng = ((Number(s.lockAngle) || 0) * Math.PI) / 180;
            pinPivot.rotation.z = -curAng;
            lockCylinder.rotation.z = -lckAng;
        };
        anim.updateState(st);
        return anim;
    }

    if (type === 'hacking') {
        const crtBody = new THREE.Mesh(
            new THREE.BoxGeometry(1.55, 1.12, 0.92),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.3, flatShading: true })
        );
        crtBody.position.set(0, 0.56, -0.15);
        root.add(crtBody);

        const crtTex = createTerminalCrtTexture();
        const screenMat = new THREE.MeshStandardMaterial({
            color: crtTex ? 0xffffff : 0x052e16,
            map: crtTex || null,
            emissive: 0x39ff14,
            emissiveMap: crtTex || null,
            emissiveIntensity: crtTex ? 0.95 : 0.75
        });
        const screen = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.82, 0.06), screenMat);
        screen.position.set(0, 0.60, 0.30);
        root.add(screen);

        const keyboard = new THREE.Mesh(
            new THREE.BoxGeometry(1.42, 0.12, 0.45),
            new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7, flatShading: true })
        );
        keyboard.position.set(0, 0.06, 0.55);
        keyboard.rotation.x = 0.14;
        root.add(keyboard);

        const attemptLeds = [];
        for (let i = 0; i < 4; i++) {
            const led = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.08, 0.08),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.3 })
            );
            led.position.set(-0.42 + i * 0.28, 1.18, 0.22);
            root.add(led);
            attemptLeds.push(led);
        }
        anim.screen = screen;
        anim.attemptLeds = attemptLeds;
        anim.updateState = (s) => {
            const left = Math.max(0, Number(s?.attempts ?? 4));
            attemptLeds.forEach((led, idx) => {
                const on = idx < left;
                led.material.color.setHex(on ? 0x39ff14 : 0x7f1d1d);
                led.material.emissive.setHex(on ? 0x39ff14 : 0x450a0a);
                led.material.emissiveIntensity = on ? 1.4 : 0.3;
            });
        };
        anim.updateState(st);
        return anim;
    }

    if (type === 'dice') {
        const felt = new THREE.Mesh(
            new THREE.BoxGeometry(2.6, 0.08, 1.5),
            new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 })
        );
        felt.position.y = 0.03;
        const rim = new THREE.Mesh(
            new THREE.BoxGeometry(2.72, 0.06, 1.62),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78, flatShading: true })
        );
        rim.position.y = 0.01;
        root.add(rim, felt);

        const diceMeshes = [];
        const faceMats = [1, 2, 3, 4, 5, 6].map((p) => {
            const tex = createDicePipTexture(p);
            return new THREE.MeshStandardMaterial({
                color: tex ? 0xffffff : 0xfef08a,
                map: tex || null,
                roughness: 0.35,
                metalness: 0.12
            });
        });
        for (let i = 0; i < 3; i++) {
            const die = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), faceMats);
            die.position.set(-0.68 + i * 0.68, 0.32, 0);
            die.castShadow = true;
            die.userData.mgAction = { type: 'dice', label: 'WÜRFELN' };
            root.add(die);
            diceMeshes.push(die);
        }
        anim.diceMeshes = diceMeshes;
        anim.rolling = Boolean(st.rolling);
        anim.updateState = (s) => {
            anim.rolling = Boolean(s?.rolling);
            if (!anim.rolling && s) {
                const vals = [Number(s.d1) || 1, Number(s.d2) || 1, Number(s.d3) || 1];
                const rotMap = {
                    1: [0, 0, Math.PI / 2],
                    2: [0, 0, -Math.PI / 2],
                    3: [0, 0, 0],
                    4: [Math.PI, 0, 0],
                    5: [-Math.PI / 2, 0, 0],
                    6: [Math.PI / 2, 0, 0]
                };
                diceMeshes.forEach((d, idx) => {
                    d.position.y = 0.32;
                    const r = rotMap[Math.max(1, Math.min(6, vals[idx]))] || [0, 0, 0];
                    d.rotation.set(r[0], r[1] + (idx - 1) * 0.18, r[2]);
                });
            }
        };
        anim.updateState(st);
        return anim;
    }

    if (type === 'defusal') {
        const hazTex = createHazardStripeTexture();
        const casing = new THREE.Mesh(
            new THREE.BoxGeometry(1.7, 0.56, 0.96),
            new THREE.MeshStandardMaterial({ color: 0x7f1d1d, metalness: 0.4, roughness: 0.55, flatShading: true })
        );
        casing.position.y = 0.28;
        casing.userData.mgAction = { type: 'defusal', action: 'cut', label: 'Kabel kappen!' };
        root.add(casing);

        const hazStrip = new THREE.Mesh(
            new THREE.BoxGeometry(1.72, 0.10, 0.98),
            new THREE.MeshStandardMaterial({ color: hazTex ? 0xffffff : 0xfacc15, map: hazTex || null, roughness: 0.65 })
        );
        hazStrip.position.y = 0.10;
        root.add(hazStrip);

        const timerScreen = new THREE.Mesh(
            new THREE.BoxGeometry(0.62, 0.22, 0.06),
            new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.45 })
        );
        timerScreen.position.set(0, 0.36, 0.48);
        root.add(timerScreen);

        const clampMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 });
        const wires = [];
        const wireCols = [0xef4444, 0xfacc15, 0x39ff14];
        for (let i = 0; i < 3; i++) {
            const wx = -0.48 + i * 0.48;
            const clampL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.10), clampMat);
            clampL.position.set(wx - 0.24, 0.58, 0);
            const clampR = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 0.10), clampMat);
            clampR.position.set(wx + 0.24, 0.58, 0);
            root.add(clampL, clampR);
            const w = new THREE.Mesh(
                new THREE.TorusGeometry(0.24, 0.035, 6, 14, Math.PI),
                new THREE.MeshStandardMaterial({ color: wireCols[i], emissive: wireCols[i], emissiveIntensity: 0.7 })
            );
            w.position.set(wx, 0.56, 0);
            w.userData.mgAction = { type: 'defusal', action: 'cut', label: `Kabel ${i + 1} kappen!` };
            root.add(w);
            wires.push(w);
        }

        const cutter = new THREE.Mesh(
            new THREE.ConeGeometry(0.10, 0.30, 4),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.4 })
        );
        cutter.rotation.x = Math.PI;
        cutter.position.set(0, 1.0, 0);
        cutter.userData.mgAction = { type: 'defusal', action: 'cut', label: 'Zange auslösen!' };
        root.add(cutter);

        anim.wires = wires;
        anim.cutter = cutter;
        anim.updateState = (s) => {
            const round = Number(s?.round || 1);
            wires.forEach((w, idx) => {
                const cut = (idx + 1) < round;
                w.visible = !cut;
            });
            const curPct = Math.max(0, Math.min(100, Number(s?.cursor || 50)));
            cutter.position.x = ((curPct / 100) - 0.5) * 1.4;
        };
        anim.updateState(st);
        return anim;
    }

    if (type === 'memory') {
        const consoleBox = new THREE.Mesh(
            new THREE.BoxGeometry(1.55, 0.36, 1.45),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.4, flatShading: true })
        );
        consoleBox.position.y = 0.20;
        consoleBox.rotation.x = 0.22;
        root.add(consoleBox);

        const buttons = [];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                const idx = r * 3 + c;
                const btnMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, emissive: 0x39ff14, emissiveIntensity: 0.15, flatShading: true });
                const btn = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.32), btnMat);
                btn.position.set(-0.42 + c * 0.42, 0.40 - (r - 1) * 0.08, -0.36 + r * 0.38);
                btn.userData.mgAction = { type: 'memory', index: idx, label: `TASTE ${idx + 1}` };
                root.add(btn);
                buttons.push(btn);
            }
        }
        anim.memButtons = buttons;
        anim.updateState = (s) => {
            const active = s && typeof s.activeCell === 'number' ? s.activeCell : -1;
            buttons.forEach((b, idx) => {
                const on = idx === active;
                b.material.color.setHex(on ? 0x39ff14 : 0x064e3b);
                b.material.emissiveIntensity = on ? 1.8 : 0.15;
                b.scale.y = on ? 1.4 : 1.0;
            });
        };
        anim.updateState(st);
        return anim;
    }

    if (type === 'wiring') {
        const board = new THREE.Mesh(
            new THREE.BoxGeometry(1.9, 0.24, 1.65),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.3, flatShading: true })
        );
        board.position.y = 0.12;
        root.add(board);

        const cellsGroup = new THREE.Group();
        cellsGroup.position.y = 0.28;
        root.add(cellsGroup);

        anim.cellsGroup = cellsGroup;
        anim.updateState = (s) => {
            disposeGroup(cellsGroup);
            const grid = Array.isArray(s?.grid) ? s.grid : [];
            const size = grid.length || 3;
            const spacing = 1.35 / size;
            const curR = Number(s?.cursorR ?? -1);
            const curC = Number(s?.cursorC ?? -1);
            const basePorts = {
                straight: [1, 0, 1, 0],
                corner: [1, 1, 0, 0],
                tee: [1, 1, 1, 0],
                cross: [1, 1, 1, 1]
            };
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    const tile = grid[r]?.[c];
                    const powered = Boolean(tile?.powered);
                    const isCursor = r === curR && c === curC;
                    const col = powered ? 0x39ff14 : 0x166534;
                    const padMat = new THREE.MeshStandardMaterial({
                        color: isCursor ? 0x422006 : 0x09131c,
                        emissive: isCursor ? 0xfacc15 : 0x052e16,
                        emissiveIntensity: isCursor ? 0.55 : 0.2,
                        flatShading: true
                    });
                    const pipeMat = new THREE.MeshStandardMaterial({
                        color: col,
                        emissive: col,
                        emissiveIntensity: powered ? 1.35 : 0.2,
                        flatShading: true
                    });
                    const mgAction = { type: 'wiring', r, c, label: `LEITUNG ${r + 1}/${c + 1} DREHEN` };
                    const node = new THREE.Mesh(new THREE.CylinderGeometry(spacing * 0.15, spacing * 0.15, 0.10, 8), pipeMat);
                    node.position.set((c - (size - 1) / 2) * spacing, 0.05, (r - (size - 1) / 2) * spacing);
                    node.userData.mgAction = mgAction;

                    const pad = new THREE.Mesh(new THREE.BoxGeometry(spacing * 0.82, 0.07, spacing * 0.82), padMat);
                    pad.position.y = -0.05;
                    pad.userData.mgAction = mgAction;
                    node.add(pad);

                    const base = basePorts[tile?.kind] || [1, 0, 1, 0];
                    const rot = ((Number(tile?.rot) || 0) % 4 + 4) % 4;
                    const ports = [base[(4 - rot) % 4], base[(5 - rot) % 4], base[(6 - rot) % 4], base[(7 - rot) % 4]];
                    const armSpecs = [
                        [0, -spacing * 0.22, 0.12, spacing * 0.42],
                        [spacing * 0.22, 0, spacing * 0.42, 0.12],
                        [0, spacing * 0.22, 0.12, spacing * 0.42],
                        [-spacing * 0.22, 0, spacing * 0.42, 0.12]
                    ];
                    ports.forEach((on, dirIdx) => {
                        if (!on) return;
                        const [ax, az, aw, ad] = armSpecs[dirIdx];
                        const arm = new THREE.Mesh(new THREE.BoxGeometry(aw, 0.08, ad), pipeMat);
                        arm.position.set(ax, 0, az);
                        arm.userData.mgAction = mgAction;
                        node.add(arm);
                    });

                    cellsGroup.add(node);
                }
            }
        };
        anim.updateState(st);
        return anim;
    }

    // safecracker (3D-Tresor mit drehbaren Zahlenwalzen & Verriegelungsbolzen)
    const safeDoor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.88, 0.92, 0.30, 14),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.4, flatShading: true })
    );
    safeDoor.rotation.x = Math.PI / 2;
    safeDoor.position.set(0, 0.65, -0.18);
    root.add(safeDoor);

    const boltMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 });
    for (const bx of [-0.94, 0.94]) {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 8), boltMat);
        bolt.rotation.z = Math.PI / 2;
        bolt.position.set(bx, 0.65, -0.16);
        root.add(bolt);
    }

    const dialScaleTex = createDialScaleTexture();
    const dials = [];
    const digitsCount = Math.max(3, Math.min(5, Number(st.digits || st.guess?.length || 3)));
    for (let i = 0; i < digitsCount; i++) {
        const dial = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.14, 10),
            new THREE.MeshStandardMaterial({
                color: 0xb45309,
                map: dialScaleTex || null,
                metalness: 0.65,
                roughness: 0.35,
                flatShading: true
            })
        );
        dial.rotation.z = Math.PI / 2;
        dial.position.set((i - (digitsCount - 1) / 2) * 0.42, 0.68, 0.08);
        dial.userData.mgAction = { type: 'safecracker', index: i, label: `WALZE ${i + 1} +1` };
        root.add(dial);
        dials.push(dial);
    }

    anim.dials = dials;
    anim.updateState = (s) => {
        const guess = Array.isArray(s?.guess) ? s.guess : [];
        const cur = Number(s?.cursor ?? -1);
        dials.forEach((d, idx) => {
            const val = Number(guess[idx] || 0);
            d.rotation.x = (val / 10) * Math.PI * 2;
            const active = idx === cur;
            d.material.color.setHex(active ? 0xfacc15 : 0xb45309);
            d.material.emissive.setHex(active ? 0x713f12 : 0x000000);
            d.material.emissiveIntensity = active ? 0.9 : 0;
        });
    };
    anim.updateState(st);
    return anim;
}
