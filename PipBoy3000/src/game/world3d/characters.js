// Pip-Boy 3003 — Prozedurale 3D-Charaktere, Begleiter, Wanderer & Overworld-Kreaturen
import * as THREE from 'three';
import { getArmorColors, getWeaponStyle, resolveEnemyArchId } from './palette.js';
import { tryAttachOptionalGlb } from './asset_loader.js';
import { getPbrSurfaceMaps } from './gfx_pipeline.js';

const _STD_MAT_CACHE = new Map();

function mkStd(color, opts = null) {
    const emissive = opts?.emissive ?? 0x000000;
    const emissiveIntensity = opts?.emissiveIntensity ?? 0;
    const roughness = opts?.roughness ?? 0.65;
    const metalness = opts?.metalness ?? 0.12;
    const transparent = Boolean(opts?.transparent);
    const opacity = opts?.opacity ?? 1;
    const flatShading = opts?.flatShading ?? true;
    const useMetalBump = metalness >= 0.35;
    const key = `${color}|${emissive}|${emissiveIntensity}|${roughness}|${metalness}|${transparent ? 1 : 0}|${opacity}|${flatShading ? 1 : 0}|${useMetalBump ? 1 : 0}`;
    let mat = _STD_MAT_CACHE.get(key);
    if (!mat) {
        const matCfg = {
            color,
            emissive,
            emissiveIntensity,
            roughness,
            metalness,
            transparent,
            opacity,
            flatShading
        };
        if (useMetalBump) {
            const pbr = getPbrSurfaceMaps();
            if (pbr && pbr.metalBump) {
                matCfg.bumpMap = pbr.metalBump;
                matCfg.bumpScale = 0.022;
            }
        }
        mat = new THREE.MeshStandardMaterial(matCfg);
        _STD_MAT_CACHE.set(key, mat);
    }
    return mat;
}

function addHumanoidFace(headGroup, skinMat, hairCol = 0x3b2618, opts = null) {
    // Kiefer & Kinn
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.065, 0.10), skinMat);
    jaw.position.set(0, -0.055, -0.025);
    headGroup.add(jaw);

    // Nase
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.042, 4), skinMat);
    nose.rotation.x = -Math.PI / 2.2;
    nose.position.set(0, -0.008, -0.105);
    headGroup.add(nose);

    // Ohren
    for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.048, 0.032), skinMat);
        ear.position.set(sx * 0.102, -0.005, 0.005);
        headGroup.add(ear);
    }

    if (!opts?.hideEyes) {
        const eyeWhiteMat = mkStd(0xf8fafc, { roughness: 0.35 });
        const pupilMat = mkStd(opts?.eyeColor ?? 0x0f172a, {
            emissive: opts?.eyeGlow ?? 0x000000,
            emissiveIntensity: opts?.eyeGlow ? 1.2 : 0,
            roughness: 0.25
        });
        const browMat = mkStd(hairCol, { roughness: 0.85 });
        for (const sx of [-1, 1]) {
            const sclera = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.020, 0.018), eyeWhiteMat);
            sclera.position.set(sx * 0.038, 0.018, -0.092);
            headGroup.add(sclera);

            const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, 0.010), pupilMat);
            pupil.position.set(sx * 0.038, 0.018, -0.098);
            headGroup.add(pupil);

            const brow = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.010, 0.018), browMat);
            brow.position.set(sx * 0.038, 0.036, -0.092);
            brow.rotation.z = sx * -0.08;
            headGroup.add(brow);
        }
    }

    if (opts?.sunglasses) {
        const frameMat = mkStd(0x0f172a, { metalness: 0.65, roughness: 0.22 });
        const lensMat = mkStd(0x1e293b, { metalness: 0.85, roughness: 0.12 });
        const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.024), frameMat);
        bridge.position.set(0, 0.022, -0.096);
        headGroup.add(bridge);
        for (const sx of [-1, 1]) {
            const lens = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.030, 0.018), lensMat);
            lens.position.set(sx * 0.040, 0.018, -0.098);
            headGroup.add(lens);
        }
    }

    // Mund / Bart
    if (opts?.beard) {
        const beard = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.058, 0.088), mkStd(hairCol, { roughness: 0.9 }));
        beard.position.set(0, -0.062, -0.038);
        headGroup.add(beard);
    } else {
        const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.008, 0.012), mkStd(0x7c2d12, { roughness: 0.7 }));
        mouth.position.set(0, -0.052, -0.076);
        headGroup.add(mouth);
    }
}

function addHairCap(headGroup, hairCol = 0x3b2618) {
    const hairMat = mkStd(hairCol, { roughness: 0.88 });
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.112, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    crown.position.set(0, 0.018, 0.008);
    headGroup.add(crown);
    // Seitliche Schläfen & Nackenhaare
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.10, 0.09), hairMat);
    backHair.position.set(0, -0.01, 0.062);
    headGroup.add(backHair);
    // Stirn-Tolle
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.038, 0.06), hairMat);
    bangs.position.set(0.01, 0.078, -0.078);
    bangs.rotation.set(0.25, 0, -0.12);
    headGroup.add(bangs);
}

function buildWeaponGroup(state) {
    const style = getWeaponStyle(state);
    const wId = String(state?.equip?.weapon?.id || '').toLowerCase();
    const weaponGroup = new THREE.Group();
    const gunMat = mkStd(style.col, { metalness: 0.68, roughness: 0.34 });
    const gripMat = mkStd(0x451a03, { roughness: 0.8 });
    const brassMat = mkStd(0xb45309, { metalness: 0.6, roughness: 0.4 });
    const glowMat = style.glow
        ? mkStd(style.glow, { emissive: style.glow, emissiveIntensity: 1.5, roughness: 0.3 })
        : gunMat;

    if (style.kind === 'fists') {
        const knuck = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.075, 0.11), gunMat);
        knuck.position.set(0, 0, -0.02);
        weaponGroup.add(knuck);
        if (style.glow) {
            const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.11, 8), glowMat);
            piston.rotation.x = Math.PI / 2;
            piston.position.set(0.02, 0.025, -0.05);
            weaponGroup.add(piston);
        }
    } else if (style.kind === 'melee') {
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.14, 6), gripMat);
        handle.position.set(0, -0.02, 0);
        weaponGroup.add(handle);
        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.032), brassMat);
        guard.position.set(0, 0.05, -0.01);
        weaponGroup.add(guard);
        if (wId.includes('hammer') || wId.includes('sledge')) {
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.36, 6), gripMat);
            shaft.rotation.x = -Math.PI / 2.6;
            shaft.position.set(0, 0.10, -0.13);
            weaponGroup.add(shaft);
            const head = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.10, 0.16), gunMat);
            head.position.set(0, 0.22, -0.27);
            weaponGroup.add(head);
        } else if (wId.includes('bat') || wId.includes('club')) {
            const bat = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.015, 0.34, 8), gripMat);
            bat.rotation.x = -Math.PI / 2.8;
            bat.position.set(0, 0.11, -0.14);
            weaponGroup.add(bat);
        } else if (wId.includes('shish') || wId.includes('flame')) {
            const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.10, 6), mkStd(0xb91c1c, { roughness: 0.5 }));
            tank.position.set(0.028, 0.02, -0.02);
            weaponGroup.add(tank);
            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.30, 0.052), mkStd(0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.4, metalness: 0.5 }));
            blade.rotation.x = -Math.PI / 3.2;
            blade.position.set(0, 0.14, -0.12);
            weaponGroup.add(blade);
        } else if (wId.includes('ripper') || wId.includes('saw')) {
            const motor = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.12), mkStd(0xb91c1c, { metalness: 0.45 }));
            motor.position.set(0, 0.04, -0.05);
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.055, 0.24), mkStd(0xd4d4d8, { metalness: 0.8, roughness: 0.25 }));
            bar.position.set(0, 0.06, -0.18);
            weaponGroup.add(motor, bar);
        } else {
            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.26, 0.048), mkStd(0xd4d4d8, { metalness: 0.85, roughness: 0.22 }));
            blade.rotation.x = -Math.PI / 3.2;
            blade.position.set(0, 0.12, -0.11);
            weaponGroup.add(blade);
        }
    } else if (style.kind === 'heavy') {
        if (wId.includes('launcher') || wId.includes('fatman') || wId.includes('missile')) {
            const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.56, 8), mkStd(0x3f6212, { metalness: 0.4, roughness: 0.5 }));
            tube.rotation.x = Math.PI / 2;
            tube.position.set(0, 0.08, -0.16);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.016, 6, 12), brassMat);
            ring.position.set(0, 0.08, -0.43);
            const warhead = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 6), glowMat);
            warhead.position.set(0, 0.08, -0.44);
            weaponGroup.add(tube, ring, warhead);
        } else {
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.34), gunMat);
            body.position.set(0, 0.02, -0.14);
            const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 8), brassMat);
            drum.rotation.z = Math.PI / 2;
            drum.position.set(0, -0.06, 0.04);
            body.add(drum);
            weaponGroup.add(body);
            for (let i = 0; i < 3; i++) {
                const ang = (i * Math.PI * 2) / 3;
                const b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.30, 5), mkStd(0x94a3b8, { metalness: 0.8, roughness: 0.25 }));
                b.rotation.x = Math.PI / 2;
                b.position.set(Math.cos(ang) * 0.028, 0.02 + Math.sin(ang) * 0.028, -0.36);
                weaponGroup.add(b);
            }
        }
    } else if (style.kind === 'flame') {
        const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 8), mkStd(0xb91c1c, { roughness: 0.5 }));
        tank.rotation.x = Math.PI / 2;
        tank.position.set(0, 0.02, -0.09);
        weaponGroup.add(tank);
        const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.28, 8), gunMat);
        nozzle.rotation.x = Math.PI / 2;
        nozzle.position.set(0, 0.04, -0.26);
        weaponGroup.add(nozzle);
        const pilot = new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 0), glowMat);
        pilot.position.set(0, 0.05, -0.41);
        weaponGroup.add(pilot);
    } else if (style.kind === 'pistol') {
        if (wId.includes('bow')) {
            const stave = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.016, 6, 14, Math.PI * 0.85), gripMat);
            stave.rotation.set(0, Math.PI / 2, -Math.PI * 0.42);
            stave.position.set(0, 0.04, -0.10);
            const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 5), brassMat);
            arrow.rotation.x = Math.PI / 2;
            arrow.position.set(0, 0.04, -0.16);
            weaponGroup.add(stave, arrow);
        } else {
            const grip = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.072, 0.042), gripMat);
            grip.position.set(0, -0.022, 0.015);
            grip.rotation.x = 0.24;
            weaponGroup.add(grip);
            const magFoot = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.016, 0.046), brassMat);
            magFoot.position.set(0, -0.058, 0.022);
            weaponGroup.add(magFoot);
            const guard = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.028, 0.044), gunMat);
            guard.position.set(0, -0.002, -0.032);
            weaponGroup.add(guard);
            const slide = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.052, 0.175), gunMat);
            slide.position.set(0, 0.036, -0.068);
            weaponGroup.add(slide);
            const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.055, 8), brassMat);
            muzzle.rotation.x = Math.PI / 2;
            muzzle.position.set(0, 0.040, -0.172);
            weaponGroup.add(muzzle);
            const sight = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.022), glowMat);
            sight.position.set(0, 0.066, -0.135);
            weaponGroup.add(sight);
        }
    } else {
        const isShotgun = wId.includes('shotgun') || wId.includes('scatter');
        const isSniper = wId.includes('sniper') || wId.includes('gauss') || wId.includes('rail');
        const isLong = style.kind === 'rifle' || (style.kind === 'energy' && (wId.includes('rifle') || wId.includes('gauss') || wId.includes('laser')));
        const len = isSniper ? 0.54 : (isLong ? 0.42 : 0.23);
        const grip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.075, 0.044), gripMat);
        grip.position.set(0, -0.02, 0.02);
        grip.rotation.x = 0.2;
        weaponGroup.add(grip);
        if (isLong) {
            const stock = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.068, 0.14), gripMat);
            stock.position.set(0, 0.02, 0.07);
            weaponGroup.add(stock);
            const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.046, 0.14), isShotgun ? brassMat : gripMat);
            handguard.position.set(0, 0.024, -0.22);
            weaponGroup.add(handguard);
        }
        const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.072, len * 0.55), gunMat);
        receiver.position.set(0, 0.036, -len * 0.22);
        weaponGroup.add(receiver);
        if (isShotgun) {
            // Schrotflinte: Doppel-Lauf + Unterrohr-Magazin
            for (const py of [0.054, 0.022]) {
                const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, len * 0.68, 8), gunMat);
                bar.rotation.x = Math.PI / 2;
                bar.position.set(0, py, -len * 0.62);
                weaponGroup.add(bar);
            }
        } else {
            const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, len * 0.65, 8), gunMat);
            barrel.rotation.x = Math.PI / 2;
            barrel.position.set(0, 0.048, -len * 0.62);
            weaponGroup.add(barrel);
        }
        if (isSniper || (isLong && !isShotgun)) {
            const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, isSniper ? 0.18 : 0.13, 6), brassMat);
            scope.rotation.x = Math.PI / 2;
            scope.position.set(0, 0.095, -0.11);
            weaponGroup.add(scope);
        }
        if (style.glow) {
            if (wId.includes('plasma')) {
                for (const sx of [-1, 1]) {
                    const sidePod = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 5), glowMat);
                    sidePod.position.set(sx * 0.040, 0.048, -len * 0.56);
                    weaponGroup.add(sidePod);
                }
            } else {
                const coil = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.045, 0.12), glowMat);
                coil.position.set(0, 0.045, -len * 0.42);
                weaponGroup.add(coil);
            }
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), glowMat);
            tip.position.set(0, 0.048, -len * 0.96);
            weaponGroup.add(tip);
        }
    }
    return weaponGroup;
}

export function buildPlayerGroup(state) {
    const g = new THREE.Group();
    const eq = state?.equip || {};
    const armor = getArmorColors(state);
    const isPower = armor.isPower;

    const legId = String(eq.legs?.id || '').toLowerCase();
    const feetId = String(eq.feet?.id || '').toLowerCase();
    const armId = String(eq.arms?.id || '').toLowerCase();
    const backId = String(eq.back?.id || '').toLowerCase();
    const headId = String(eq.head?.id || '').toLowerCase();

    const suitMat = mkStd(armor.torso, { metalness: isPower ? 0.52 : 0.16, roughness: isPower ? 0.36 : 0.68 });
    const trimMat = mkStd(armor.trim, { metalness: 0.28, roughness: 0.62 });
    const accentMat = mkStd(armor.accent, {
        emissive: isPower ? armor.accent : 0x000000,
        emissiveIntensity: isPower ? 0.55 : 0,
        roughness: 0.45
    });
    const skinMat = mkStd(0xe8be9e, { roughness: 0.62, metalness: 0.04 });
    const legCol = legId.includes('power') ? 0x64748b
        : (legId.includes('combat') ? 0x365314
        : (legId.includes('leather') ? 0x5c3317
        : (isPower ? 0x64748b : (armor.style === 'vault' || armor.style === 'vault_armored' ? 0x1d4ed8 : 0x334155))));
    const legMat = mkStd(legCol, { metalness: legId.includes('power') || isPower ? 0.48 : 0.14 });
    const bootCol = feetId.includes('power') || isPower ? 0x475569 : (feetId.includes('combat') ? 0x18181b : 0x292524);
    const bootMat = mkStd(bootCol, { metalness: 0.25, roughness: 0.72 });
    const padCol = (legId.includes('metal') || isPower) ? 0x94a3b8 : (legId.includes('combat') ? 0x1a2e05 : 0x451a03);
    const padMat = mkStd(padCol, { metalness: 0.38, roughness: 0.48 });

    // 1. Gegliederte Beine + Kniepolster + Stiefel (Pivot an der Hüfte y = 0.29)
    const makeLeg = (sx) => {
        const lg = new THREE.Group();
        lg.position.set(sx * 0.088, 0.29, 0);

        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.052, 0.14, 8), legMat);
        thigh.position.set(0, -0.065, 0);
        thigh.castShadow = true;
        lg.add(thigh);

        const knee = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.065, 0.085), padMat);
        knee.position.set(0, -0.14, -0.022);
        knee.castShadow = true;
        lg.add(knee);

        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.12, 8), legMat);
        shin.position.set(0, -0.195, 0.004);
        shin.castShadow = true;
        lg.add(shin);

        // Stiefelschaft & Fußsohle (Boden genau auf y = -0.29 -> Welt-y = 0)
        const bootUpper = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.072, 0.135), bootMat);
        bootUpper.position.set(0, -0.252, -0.020);
        bootUpper.castShadow = true;
        lg.add(bootUpper);

        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.024, 0.155), mkStd(0x0f172a, { roughness: 0.9 }));
        sole.position.set(0, -0.278, -0.025);
        lg.add(sole);

        return lg;
    };
    const legL = makeLeg(-1);
    const legR = makeLeg(1);
    g.add(legL, legR);
    g.userData.legL = legL;
    g.userData.legR = legR;

    // 2. Hüfte & Utility-Gürtel mit Schnalle + Seitentaschen
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.125, 0.085, 8), trimMat);
    pelvis.position.set(0, 0.31, 0);
    g.add(pelvis);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.144, 0.144, 0.042, 10), mkStd(0x451a03, { roughness: 0.72 }));
    belt.position.set(0, 0.345, 0);
    g.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.048, 0.024), mkStd(0xeab308, { metalness: 0.75, roughness: 0.25 }));
    buckle.position.set(0, 0.345, -0.142);
    g.add(buckle);

    for (const sx of [-1, 1]) {
        const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.068, 0.072), mkStd(0x78350f, { roughness: 0.8 }));
        pouch.position.set(sx * 0.152, 0.335, -0.01);
        g.add(pouch);
    }

    // 3. Skulptierter Torso + Rüstungsdetails
    const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(isPower ? 0.195 : 0.162, isPower ? 0.152 : 0.128, 0.265, 10),
        suitMat
    );
    torso.scale.set(1.06, 1, 0.78);
    torso.position.set(0, 0.48, 0);
    torso.castShadow = true;
    g.add(torso);

    // Schulter-Trapez / Kragen
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.020, 6, 12), accentMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.608, 0);
    g.add(collar);

    if (isPower) {
        // Power-Armor Brustpanzer, Lüftungsschlitze & Reaktorkern
        const breastplate = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.18, 0.12), mkStd(0x94a3b8, { metalness: 0.68, roughness: 0.32 }));
        breastplate.position.set(0, 0.505, -0.095);
        g.add(breastplate);
        const chestVent = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 8), accentMat);
        chestVent.rotation.x = Math.PI / 2;
        chestVent.position.set(0, 0.50, -0.152);
        g.add(chestVent);
    } else if (armor.style === 'vault' || armor.style === 'vault_armored') {
        // Vault-Streifen vorn & hinten + Nummer-Plakette
        const stripeFront = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.23, 0.018), accentMat);
        stripeFront.position.set(0, 0.48, -0.128);
        g.add(stripeFront);
        const stripeBack = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.11, 0.018), accentMat);
        stripeBack.position.set(0, 0.51, 0.128);
        g.add(stripeBack);
    } else if (armor.style === 'ranger') {
        // Offener Ranger-Staubmantel (Mantelschöße)
        const coatBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.04), suitMat);
        coatBack.position.set(0, 0.25, 0.11);
        coatBack.rotation.x = 0.12;
        g.add(coatBack);
        const vest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.21, 0.06), trimMat);
        vest.position.set(0, 0.49, -0.10);
        g.add(vest);
    } else if (armor.style === 'metal') {
        // Genietete Stahlbrustplatte mit Schulter-Querstrebe
        const steelBreast = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.20, 0.075), mkStd(0x94a3b8, { metalness: 0.65, roughness: 0.34 }));
        steelBreast.position.set(0, 0.50, -0.104);
        g.add(steelBreast);
        for (const rx of [-0.085, 0.085]) {
            const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.015, 6, 5), accentMat);
            rivet.position.set(rx, 0.56, -0.142);
            g.add(rivet);
        }
    } else if (armor.style === 'combat') {
        // Taktische Kampfweste mit 3 Brusttaschen
        const tacVest = new THREE.Mesh(new THREE.BoxGeometry(0.245, 0.205, 0.07), trimMat);
        tacVest.position.set(0, 0.495, -0.102);
        g.add(tacVest);
        for (const px of [-0.072, 0, 0.072]) {
            const magPouch = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.078, 0.032), mkStd(0x1a2e05, { roughness: 0.72 }));
            magPouch.position.set(px, 0.445, -0.144);
            g.add(magPouch);
        }
    } else {
        // Brustharnisch / Leder-Weste / Schultergurt
        const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.19, 0.06), trimMat);
        chestPlate.position.set(0, 0.50, -0.102);
        g.add(chestPlate);
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.26, 0.24), mkStd(0x78350f, { roughness: 0.78 }));
        strap.position.set(0, 0.49, 0);
        strap.rotation.z = 0.52;
        g.add(strap);
    }

    // 4. Rucksack / Fusionspack (kontextabhängig je back-Slot oder Power-Armor)
    if (isPower || backId.includes('jet')) {
        const powerPack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.14), mkStd(0x64748b, { metalness: 0.6, roughness: 0.35 }));
        powerPack.position.set(0, 0.50, 0.175);
        g.add(powerPack);
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 8), mkStd(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.8 }));
        core.position.set(0, 0.51, 0.25);
        g.add(core);
        for (const sx of [-1, 1]) {
            const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.09, 6), trimMat);
            vent.position.set(sx * 0.09, 0.64, 0.18);
            vent.rotation.x = 0.28;
            g.add(vent);
            if (backId.includes('jet')) {
                const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.09, 6), mkStd(0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 1.7 }));
                nozzle.position.set(sx * 0.09, 0.34, 0.19);
                nozzle.rotation.x = Math.PI;
                g.add(nozzle);
            }
        }
    } else {
        const bpCol = backId.includes('military') || backId.includes('expedition') ? 0x365314
            : (backId.includes('stealth') ? 0x1e293b
            : (backId.includes('medic') ? 0xe2e8f0
            : (backId.includes('metal') ? 0x64748b : 0x78350f)));
        const bpScale = backId.includes('expedition') || backId.includes('cargo') ? 1.25 : 1.0;
        const pack = new THREE.Mesh(new THREE.BoxGeometry(0.20 * bpScale, 0.22 * bpScale, 0.11 * bpScale), mkStd(bpCol, { roughness: 0.82 }));
        pack.position.set(0, 0.48, 0.165);
        pack.castShadow = true;
        g.add(pack);
        const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.22 * bpScale, 8), mkStd(0x92400e, { roughness: 0.88 }));
        roll.rotation.z = Math.PI / 2;
        roll.position.set(0, 0.60, 0.165);
        g.add(roll);
        if (backId.includes('medic')) {
            const cMat = mkStd(0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.1 });
            const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.028, 0.02), cMat);
            c1.position.set(0, 0.48, 0.225);
            const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.09, 0.02), cMat);
            c2.position.set(0, 0.48, 0.225);
            g.add(c1, c2);
        } else if (backId.includes('stealth')) {
            const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mkStd(0xa855f7, { emissive: 0xa855f7, emissiveIntensity: 1.6 }));
            prism.position.set(0, 0.50, 0.23);
            g.add(prism);
        }
        if (backId.includes('expedition') || backId.includes('military')) {
            const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.26, 4), mkStd(0x94a3b8, { metalness: 0.7 }));
            ant.position.set(0.08, 0.72, 0.18);
            g.add(ant);
        }
    }

    // 5. Gegliederte Arme + Schulterpanzer + Pip-Boy 3003 (links) + Waffe in Hand (rechts)
    const armCol = armId.includes('power') || isPower ? 0x64748b
        : (armId.includes('combat') ? 0x3f6212
        : (armId.includes('metal') ? 0x71717a
        : (armId.includes('leather') ? 0x78350f : armor.torso)));
    const armMat = mkStd(armCol, { metalness: isPower ? 0.5 : 0.18 });
    const pauldronSize = isPower ? 0.095 : (armId ? 0.068 : 0.052);
    const pauldronMat = (isPower || armId) ? padMat : suitMat;

    const armL = new THREE.Group();
    armL.position.set(isPower ? -0.225 : -0.192, 0.56, 0);
    const shL = new THREE.Mesh(new THREE.SphereGeometry(pauldronSize, 8, 6), pauldronMat);
    shL.castShadow = true;
    armL.add(shL);
    const upL = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.14, 7), armMat);
    upL.position.set(0, -0.075, 0);
    upL.castShadow = true;
    armL.add(upL);
    const foreL = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.035, 0.14, 7), armMat);
    foreL.position.set(0, -0.185, -0.025);
    foreL.rotation.x = 0.28;
    foreL.castShadow = true;
    armL.add(foreL);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 5), isPower ? padMat : skinMat);
    handL.position.set(0, -0.255, -0.048);
    armL.add(handL);

    // Pip-Boy 3003 am linken Unterarm
    const pipCase = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.072, 0.088), mkStd(0x334155, { metalness: 0.55, roughness: 0.4 }));
    pipCase.position.set(-0.012, -0.185, -0.025);
    armL.add(pipCase);
    const pipGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.048, 0.056),
        mkStd(0x39ff14, { emissive: 0x39ff14, emissiveIntensity: 1.9, roughness: 0.2 })
    );
    pipGlow.position.set(-0.055, -0.185, -0.028);
    armL.add(pipGlow);
    g.add(armL);
    g.userData.armL = armL;
    g.userData.pipGlow = pipGlow;

    const armR = new THREE.Group();
    armR.position.set(isPower ? 0.225 : 0.192, 0.56, 0);
    const shR = new THREE.Mesh(new THREE.SphereGeometry(pauldronSize, 8, 6), pauldronMat);
    shR.castShadow = true;
    armR.add(shR);
    const upR = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.038, 0.14, 7), armMat);
    upR.position.set(0, -0.075, 0);
    upR.castShadow = true;
    armR.add(upR);
    const foreR = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.035, 0.14, 7), armMat);
    foreR.position.set(0, -0.175, -0.055);
    foreR.rotation.x = 0.65;
    foreR.castShadow = true;
    armR.add(foreR);
    if (armId || isPower) {
        const bracerR = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.044, 0.10, 7), pauldronMat);
        bracerR.position.set(0, -0.175, -0.055);
        bracerR.rotation.x = 0.65;
        armR.add(bracerR);
        const bracerL = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.044, 0.09, 7), pauldronMat);
        bracerL.position.set(0.008, -0.185, -0.025);
        bracerL.rotation.x = 0.28;
        armL.add(bracerL);
    }
    const handR = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 5), isPower ? padMat : skinMat);
    handR.position.set(0, -0.215, -0.115);
    armR.add(handR);

    // Waffe direkt in der rechten Hand
    const weaponGroup = buildWeaponGroup(state);
    weaponGroup.position.set(0, -0.215, -0.125);
    armR.add(weaponGroup);
    g.add(armR);
    g.userData.armR = armR;
    g.userData.weaponGroup = weaponGroup;

    // 6. Hals, Kopf, detailliertes Gesicht & Kopfbedeckung
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.06, 8), skinMat);
    neck.position.set(0, 0.635, 0);
    g.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.745, 0);
    const headGear = headId ? new THREE.Group() : null;

    const isGasMask = headId.includes('gas_mask') || headId.includes('gasmask');
    const hasFullMask = headId.includes('power') || headId.includes('ranger_helm') || headId.includes('synth_helm') || isGasMask || headId.includes('raider_helm') || headId.includes('tundra_helm');
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.106, 12, 10), skinMat);
    cranium.scale.set(0.95, 1.05, 1.02);
    cranium.castShadow = true;
    headGroup.add(cranium);

    if (!hasFullMask) {
        addHumanoidFace(headGroup, skinMat, 0x3b2618);
    }

    if (headId.includes('power')) {
        // Power-Armor Helm (T-45/T-51b): geschlossene Panzerhaube, V-Visier, Atemfilter & Helmlampe
        const shell = new THREE.Mesh(new THREE.SphereGeometry(0.128, 12, 10), mkStd(0x94a3b8, { metalness: 0.65, roughness: 0.32 }));
        shell.castShadow = true;
        headGear.add(shell);
        const chin = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.085, 0.14), mkStd(0x475569, { metalness: 0.55 }));
        chin.position.set(0, -0.055, -0.045);
        headGear.add(chin);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.044, 0.05), mkStd(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 1.7 }));
        visor.position.set(0, 0.02, -0.112);
        headGear.add(visor);
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 8), mkStd(0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.8 }));
        lamp.rotation.x = Math.PI / 2;
        lamp.position.set(0.095, 0.075, -0.075);
        headGear.add(lamp);
    } else if (headId.includes('ranger_helm') || headId.includes('tundra_helm')) {
        // NCR Ranger-Helm mit ikonischen leuchtend roten Augen & Atemfilter
        const shell = new THREE.Mesh(new THREE.SphereGeometry(0.124, 12, 10), mkStd(0x334155, { metalness: 0.45, roughness: 0.42 }));
        headGear.add(shell);
        const resp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.085, 8), mkStd(0x1e293b, { metalness: 0.5 }));
        resp.rotation.x = Math.PI / 2;
        resp.position.set(0, -0.045, -0.105);
        headGear.add(resp);
        for (const sx of [-1, 1]) {
            const eye = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.026, 0.024), mkStd(0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.8 }));
            eye.position.set(sx * 0.045, 0.022, -0.112);
            headGear.add(eye);
        }
    } else if (isGasMask) {
        const hood = new THREE.Mesh(new THREE.SphereGeometry(0.118, 10, 8), mkStd(0x27272a, { roughness: 0.78 }));
        headGroup.add(hood);
        const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.085, 8), mkStd(0x3f3f46, { metalness: 0.45 }));
        snout.rotation.x = Math.PI / 2;
        snout.position.set(0, -0.035, -0.105);
        headGroup.add(snout);
        for (const sx of [-1, 1]) {
            const goggle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.028, 8), mkStd(0x22d3ee, { emissive: 0x22d3ee, emissiveIntensity: 1.5 }));
            goggle.rotation.x = Math.PI / 2;
            goggle.position.set(sx * 0.044, 0.022, -0.108);
            headGroup.add(goggle);
            const filter = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.045, 8), mkStd(0x52525b, { metalness: 0.5 }));
            filter.rotation.z = Math.PI / 2;
            filter.position.set(sx * 0.075, -0.045, -0.095);
            headGear.add(filter);
        }
    } else if (headId.includes('synth_helm')) {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), mkStd(0xe2e8f0, { metalness: 0.35, roughness: 0.3 }));
        headGear.add(dome);
        const slit = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.030, 0.03), mkStd(0x22d3ee, { emissive: 0x22d3ee, emissiveIntensity: 1.6 }));
        slit.position.set(0, 0.015, -0.114);
        headGear.add(slit);
    } else if (headId.includes('raider_helm')) {
        const cage = new THREE.Mesh(new THREE.SphereGeometry(0.122, 10, 8), mkStd(0x57534e, { metalness: 0.45, roughness: 0.6 }));
        headGear.add(cage);
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.055, 0.04), mkStd(0x292524, { metalness: 0.5 }));
        plate.position.set(0, 0.018, -0.110);
        headGear.add(plate);
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.095, 5), mkStd(0xd4d4d8, { metalness: 0.7 }));
        spike.position.set(0, 0.145, 0);
        headGear.add(spike);
    } else if (headId.includes('combat') || headId.includes('metal') || headId.includes('mining') || headId.includes('leather_helm')) {
        addHairCap(headGroup, 0x3b2618);
        const helmCol = headId.includes('mining') ? 0xeab308 : (headId.includes('metal') ? 0x71717a : (headId.includes('leather') ? 0x78350f : 0x365314));
        const dome = new THREE.Mesh(
            new THREE.SphereGeometry(0.126, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
            mkStd(helmCol, { metalness: headId.includes('metal') ? 0.65 : 0.25, roughness: 0.42 })
        );
        dome.position.set(0, 0.02, 0);
        headGear.add(dome);
        if (headId.includes('mining')) {
            const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.036, 8), mkStd(0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.9 }));
            lamp.rotation.x = Math.PI / 2;
            lamp.position.set(0, 0.075, -0.115);
            headGear.add(lamp);
        } else {
            const goggleBar = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.034, 0.035), mkStd(0x1e293b, { metalness: 0.5 }));
            goggleBar.position.set(0, 0.055, -0.110);
            headGear.add(goggleBar);
            for (const sx of [-1, 1]) {
                const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.024, 8), mkStd(headId.includes('combat') ? 0x39ff14 : 0xf59e0b, { emissive: headId.includes('combat') ? 0x39ff14 : 0xf59e0b, emissiveIntensity: 1.2 }));
                gl.rotation.x = Math.PI / 2;
                gl.position.set(sx * 0.038, 0.055, -0.122);
                headGear.add(gl);
            }
        }
    } else if (headId.includes('hat') || headId.includes('cowboy')) {
        addHairCap(headGroup, 0x3b2618);
        const hatMat = mkStd(0x78350f, { roughness: 0.85 });
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.21, 0.020, 14), hatMat);
        brim.position.set(0, 0.072, -0.005);
        brim.castShadow = true;
        headGear.add(brim);
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.095, 10), hatMat);
        crown.position.set(0, 0.122, 0);
        headGear.add(crown);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.117, 0.117, 0.022, 10), mkStd(0x451a03));
        band.position.set(0, 0.088, 0);
        headGear.add(band);
    } else if (headId.includes('cap')) {
        addHairCap(headGroup, 0x3b2618);
        const capMat = mkStd(0xb91c1c, { roughness: 0.78 });
        const crown = new THREE.Mesh(new THREE.SphereGeometry(0.118, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), capMat);
        crown.position.set(0, 0.02, 0);
        headGear.add(crown);
        const peak = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.10), capMat);
        peak.position.set(0, 0.052, -0.12);
        peak.rotation.x = 0.12;
        headGear.add(peak);
    } else if (headGear) {
        addHairCap(headGroup, 0x3b2618);
        const hood = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mkStd(0x57534e));
        hood.position.set(0, 0.02, 0);
        headGear.add(hood);
    } else {
        // Ungeschützter Kopf mit modellierten Haaren (kein kahles Ei)
        addHairCap(headGroup, 0x3b2618);
    }

    if (headGear) {
        headGroup.add(headGear);
        g.userData.headGear = headGear;
    }
    g.add(headGroup);
    g.userData.headGroup = headGroup;

    const armorKey = String(state?.equip?.body?.id || state?.equip?.armor?.id || 'default');
    tryAttachOptionalGlb(`player:${armorKey}`, g, { targetHeight: 1.0, baseY: 0 })
        || tryAttachOptionalGlb('player:default', g, { targetHeight: 1.0, baseY: 0 });

    return g;
}

export function buildCompanionGroup(comp) {
    const g = new THREE.Group();
    const id = String(comp?.id || '').toLowerCase();
    const name = String(comp?.name || '').toLowerCase();

    const isBot = id.includes('bot') || id.includes('robo') || id === 'ede' || id.includes('ed-e') || name.includes('augenbot') || name.includes('eyebot');
    const isBoone = id.includes('boone') || name.includes('boone') || name.includes('scharfschütz');

    if (isBoone) {
        // Boone (Scharfschütze): artikulierter Veteran mit rotem 1st-Recon-Barett, Sonnenbrille & langem Scharfschützengewehr
        const pantsMat = mkStd(0x365314, { roughness: 0.75 });
        const bootMat = mkStd(0x1c1917, { roughness: 0.75 });
        const vestMat = mkStd(0x27272a, { roughness: 0.6 });
        const shirtMat = mkStd(0x6b5b45, { roughness: 0.78 });
        const skinMat = mkStd(0xe2b798, { roughness: 0.62 });
        const gunMat = mkStd(0x334155, { metalness: 0.7, roughness: 0.3 });

        const makeLeg = (sx) => {
            const lg = new THREE.Group();
            lg.position.set(sx * 0.085, 0.28, 0);
            const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.050, 0.14, 8), pantsMat);
            thigh.position.y = -0.065;
            lg.add(thigh);
            const knee = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.06, 0.075), vestMat);
            knee.position.set(0, -0.14, -0.018);
            lg.add(knee);
            const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.042, 0.12, 8), pantsMat);
            shin.position.y = -0.19;
            lg.add(shin);
            const boot = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.072, 0.135), bootMat);
            boot.position.set(0, -0.244, -0.02);
            lg.add(boot);
            return lg;
        };
        const legL = makeLeg(-1);
        const legR = makeLeg(1);
        g.add(legL, legR);
        g.userData.legL = legL;
        g.userData.legR = legR;

        const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.12, 0.08, 8), pantsMat);
        pelvis.position.y = 0.30;
        g.add(pelvis);

        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.128, 0.26, 10), shirtMat);
        torso.scale.set(1.06, 1, 0.78);
        torso.position.y = 0.47;
        torso.castShadow = true;
        g.add(torso);

        const vest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.18), vestMat);
        vest.position.set(0, 0.48, 0);
        g.add(vest);

        // Diagonaler Munitionsgurt
        const bandolier = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.25, 0.21), mkStd(0xb45309, { metalness: 0.45 }));
        bandolier.position.set(0, 0.49, 0);
        bandolier.rotation.z = -0.55;
        g.add(bandolier);

        // Schultertasche / Rucksack
        const pack = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.20, 0.10), mkStd(0x3f6212, { roughness: 0.85 }));
        pack.position.set(0, 0.48, 0.145);
        g.add(pack);

        // Arme + langes Scharfschützengewehr im Anschlag
        const armL = new THREE.Group();
        armL.position.set(-0.185, 0.55, 0);
        const aL = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.24, 7), shirtMat);
        aL.position.set(0.04, -0.10, -0.09);
        aL.rotation.set(0.85, 0, -0.35);
        armL.add(aL);
        g.add(armL);
        g.userData.armL = armL;

        const armR = new THREE.Group();
        armR.position.set(0.185, 0.55, 0);
        const aR = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.24, 7), shirtMat);
        aR.position.set(-0.02, -0.10, -0.06);
        aR.rotation.set(0.72, 0, 0.22);
        armR.add(aR);
        g.add(armR);
        g.userData.armR = armR;

        // Langes Scharfschützengewehr mit Zielfernrohr & Mündungsbremse
        const sniper = new THREE.Group();
        sniper.position.set(0.04, 0.43, -0.18);
        sniper.rotation.y = 0.18;
        const stock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.075, 0.20), mkStd(0x451a03));
        stock.position.set(0, 0, 0.10);
        sniper.add(stock);
        const rec = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.08, 0.24), gunMat);
        rec.position.set(0, 0.015, -0.10);
        sniper.add(rec);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.42, 8), gunMat);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.028, -0.39);
        sniper.add(barrel);
        const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 8), mkStd(0x0f172a, { metalness: 0.75 }));
        scope.rotation.x = Math.PI / 2;
        scope.position.set(0, 0.075, -0.12);
        sniper.add(scope);
        g.add(sniper);

        // Kopf + Sonnenbrille + ikonisches rotes 1st-Recon-Barett
        const headG = new THREE.Group();
        headG.position.set(0, 0.73, 0);
        const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.104, 12, 10), skinMat);
        cranium.scale.set(0.95, 1.05, 1.02);
        headG.add(cranium);
        addHumanoidFace(headG, skinMat, 0x292524, { hideEyes: true, sunglasses: true });

        const beretMat = mkStd(0xdc2626, { roughness: 0.72 });
        const beretCap = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.108, 0.068, 12), beretMat);
        beretCap.position.set(0.018, 0.075, 0.005);
        beretCap.rotation.z = -0.20;
        headG.add(beretCap);
        const beretRim = new THREE.Mesh(new THREE.TorusGeometry(0.106, 0.016, 6, 14), mkStd(0x991b1b));
        beretRim.rotation.x = Math.PI / 2;
        beretRim.position.set(0, 0.048, 0);
        headG.add(beretRim);
        const flash = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.028, 0.014), mkStd(0xfacc15, { metalness: 0.6 }));
        flash.position.set(-0.045, 0.076, -0.105);
        headG.add(flash);
        g.add(headG);
        if (id) tryAttachOptionalGlb(`companion:${id}`, g, { targetHeight: 0.92, baseY: 0 });

        return g;
    }

    if (isBot) {
        // ED-E (Augenbot): Kugeldrohne mit Leuchtvisier, Lautsprechern, 3 Rückenantennen & Schwebedüse
        const chromeMat = mkStd(0xcbd5e1, { metalness: 0.72, roughness: 0.28 });
        const darkMetal = mkStd(0x334155, { metalness: 0.6, roughness: 0.35 });
        const eyeGlow = mkStd(0x22d3ee, { emissive: 0x38bdf8, emissiveIntensity: 1.9, roughness: 0.2 });

        const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), chromeMat);
        sphere.position.y = 0.54;
        sphere.castShadow = true;
        g.add(sphere);

        // Äquator-Naht & Frontvisierband
        const seam = new THREE.Mesh(new THREE.TorusGeometry(0.244, 0.018, 8, 22), darkMetal);
        seam.rotation.x = Math.PI / 2;
        seam.position.y = 0.54;
        g.add(seam);

        const visorBand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.085, 0.14), darkMetal);
        visorBand.position.set(0, 0.57, -0.175);
        g.add(visorBand);

        const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.036, 12), eyeGlow);
        eye.rotation.x = Math.PI / 2;
        eye.position.set(0, 0.57, -0.238);
        g.add(eye);

        // Zwei seitliche Lautsprecher-Gitter
        for (const sx of [-1, 1]) {
            const spk = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.045, 10), darkMetal);
            spk.rotation.z = Math.PI / 2;
            spk.position.set(sx * 0.235, 0.54, -0.02);
            g.add(spk);
        }

        // Frontstoßstange / Nummernschild-Platte
        const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.055, 0.08), mkStd(0x94a3b8, { metalness: 0.65 }));
        bumper.position.set(0, 0.37, -0.16);
        g.add(bumper);

        // Drei charakteristische lange Rückenantennen
        for (const [ax, ay, rz] of [[-0.08, 0.78, 0.24], [0.08, 0.78, -0.24], [0, 0.76, 0]]) {
            const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.014, 0.42, 6), chromeMat);
            ant.position.set(ax, ay + 0.06, 0.18);
            ant.rotation.set(-0.62, 0, rz);
            g.add(ant);
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), eyeGlow);
            tip.position.set(ax - rz * 0.10, ay + 0.22, 0.31);
            g.add(tip);
        }

        // Untere Schwebedüse
        const thruster = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 6, 16), eyeGlow);
        thruster.rotation.x = Math.PI / 2;
        thruster.position.y = 0.29;
        g.add(thruster);

        g.userData.isBot = true;
        g.userData.thruster = thruster;
        if (id) tryAttachOptionalGlb(`companion:${id}`, g, { targetHeight: 0.72, baseY: 0 });
        return g;
    }

    // Rex (Cyberdog) oder Hund: Skulptierte Schäferhund-Silhouette mit spitzer Schnauze, Stehohren, Halstuch & Cyber-Hirnkuppel
    const isRex = id.includes('rex') || name.includes('rex');
    const furMat = mkStd(0x7c4a26, { roughness: 0.85 });
    const darkFurMat = mkStd(0x292524, { roughness: 0.88 });
    const steelMat = mkStd(0x94a3b8, { metalness: 0.72, roughness: 0.28 });
    const brainGlow = mkStd(0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 1.5, transparent: true, opacity: 0.85 });

    // Brustkorb (breiter) & schlankere Taille
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), furMat);
    chest.scale.set(0.95, 1.0, 1.35);
    chest.position.set(0, 0.32, -0.06);
    chest.castShadow = true;
    g.add(chest);

    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.24, 8), darkFurMat);
    waist.rotation.x = Math.PI / 2;
    waist.position.set(0, 0.30, 0.12);
    waist.castShadow = true;
    g.add(waist);

    // 4 gegliederte Läufe + Pfoten (jeweils um Hüfte/Schulter drehbar)
    const rexLegs = [];
    for (const [lx, lz, front] of [[-0.095, -0.14, true], [0.095, -0.14, true], [-0.095, 0.19, false], [0.095, 0.19, false]]) {
        const legPivot = new THREE.Group();
        legPivot.position.set(lx, 0.24, lz);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.030, 0.16, 6), furMat);
        upper.position.set(0, -0.06, 0);
        upper.rotation.x = front ? 0.08 : -0.12;
        upper.castShadow = true;
        legPivot.add(upper);
        const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.14, 6), darkFurMat);
        lower.position.set(0, -0.16, front ? -0.01 : 0.02);
        legPivot.add(lower);
        const paw = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.028, 0.075), darkFurMat);
        paw.position.set(0, -0.225, front ? -0.025 : 0.005);
        legPivot.add(paw);
        g.add(legPivot);
        rexLegs.push({ pivot: legPivot, phase: (lx < 0 ? 0 : Math.PI) + (front ? 0 : Math.PI * 0.7) });
    }
    g.userData.quadLegs = rexLegs;

    // Hals + rotes Halstuch
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.11, 0.15, 8), furMat);
    neck.position.set(0, 0.42, -0.17);
    neck.rotation.x = 0.55;
    g.add(neck);

    const bandana = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.026, 6, 12), mkStd(0xdc2626, { roughness: 0.72 }));
    bandana.rotation.x = Math.PI / 2 + 0.35;
    bandana.position.set(0, 0.41, -0.175);
    g.add(bandana);

    // Schäferhund-Kopf + Schnauze + Stehohren + Augen
    const headG = new THREE.Group();
    headG.position.set(0, 0.49, -0.25);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.098, 10, 8), furMat);
    skull.scale.set(0.95, 0.92, 1.12);
    headG.add(skull);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.064, 0.145), darkFurMat);
    snout.position.set(0, -0.022, -0.115);
    headG.add(snout);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.030, 0.030), mkStd(0x09090b, { roughness: 0.25 }));
    nose.position.set(0, -0.004, -0.19);
    headG.add(nose);

    for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.115, 5), darkFurMat);
        ear.position.set(sx * 0.068, 0.112, 0.015);
        ear.rotation.z = sx * -0.18;
        headG.add(ear);

        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), mkStd(0xfbbf24, { emissive: 0xd97706, emissiveIntensity: 1.2 }));
        eye.position.set(sx * 0.052, 0.026, -0.088);
        headG.add(eye);
    }

    if (isRex) {
        // Rex: Leuchtende Cyan-Cyber-Hirnkuppel + Stahl-Kieferplatte + Rücken-Cyberknoten
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), brainGlow);
        dome.position.set(0, 0.042, 0.005);
        headG.add(dome);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.080, 0.012, 6, 14), steelMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(0, 0.042, 0.005);
        headG.add(rim);
        const jawPlate = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.05, 0.075), steelMat);
        jawPlate.position.set(-0.02, -0.02, -0.05);
        headG.add(jawPlate);

        for (let i = 0; i < 3; i++) {
            const node = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.045, 6), steelMat);
            node.position.set(0, 0.42, -0.04 + i * 0.10);
            g.add(node);
        }
    }

    g.add(headG);

    // Schwanz (wedelbar)
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.24, 6), darkFurMat);
    tail.position.set(0, 0.36, 0.29);
    tail.rotation.x = -0.85;
    g.add(tail);
    g.userData.tail = tail;
    if (id) tryAttachOptionalGlb(`companion:${id}`, g, { targetHeight: 0.55, baseY: 0 });

    return g;
}

export function buildWandererGroup(coatColor = 0x0284c7, hatColor = 0x78350f) {
    const g = new THREE.Group();
    const isMedic = coatColor === 0xf8fafc;
    const isArena = coatColor === 0x991b1b;

    const coatMat = mkStd(coatColor, { roughness: 0.78 });
    const pantsMat = mkStd(0x334155, { roughness: 0.82 });
    const bootMat = mkStd(0x1c1917, { roughness: 0.8 });
    const skinMat = mkStd(0xe4b89a, { roughness: 0.62 });
    const leatherMat = mkStd(0x451a03, { roughness: 0.78 });

    // Beine & Stiefel
    for (const sx of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 7), pantsMat);
        leg.position.set(sx * 0.082, 0.15, 0);
        leg.castShadow = true;
        g.add(leg);
        const boot = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.068, 0.13), bootMat);
        boot.position.set(sx * 0.082, 0.034, -0.02);
        g.add(boot);
    }

    // Mantel / Laborkittel / Arenarüstung
    const coatSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.195, 0.30, 9), coatMat);
    coatSkirt.position.set(0, 0.29, 0);
    coatSkirt.castShadow = true;
    g.add(coatSkirt);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.138, 0.26, 9), coatMat);
    torso.scale.set(1.04, 1, 0.78);
    torso.position.set(0, 0.51, 0);
    torso.castShadow = true;
    g.add(torso);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 10), leatherMat);
    belt.position.set(0, 0.40, 0);
    g.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.022), mkStd(0xeab308, { metalness: 0.7 }));
    buckle.position.set(0, 0.40, -0.148);
    g.add(buckle);

    if (isMedic) {
        // Rotes Kreuz auf Kittel & Mediziner-Tasche
        const crossMat = mkStd(0xdc2626, { roughness: 0.4 });
        const ch = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.026, 0.016), crossMat);
        ch.position.set(0.055, 0.54, -0.125);
        const cv = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.09, 0.016), crossMat);
        cv.position.set(0.055, 0.54, -0.125);
        g.add(ch, cv);
    } else {
        // Umhängetasche & Reiserucksack
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.25, 0.24), leatherMat);
        strap.position.set(0, 0.50, 0);
        strap.rotation.z = 0.48;
        g.add(strap);
        const pack = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.22, 0.11), leatherMat);
        pack.position.set(0, 0.50, 0.145);
        g.add(pack);
    }

    // Arme + Laternenstab (oder Schwert/Knüppel für Arena-Gegner)
    const armLPivot = new THREE.Group();
    armLPivot.position.set(-0.185, 0.56, 0);
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.24, 7), coatMat);
    armL.position.set(0, -0.09, -0.02);
    armL.rotation.set(0.25, 0, -0.12);
    armLPivot.add(armL);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 6, 5), skinMat);
    handL.position.set(-0.015, -0.21, -0.05);
    armLPivot.add(handL);
    g.add(armLPivot);

    const armRPivot = new THREE.Group();
    armRPivot.position.set(0.185, 0.56, 0);
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.24, 7), coatMat);
    armR.position.set(0, -0.08, -0.04);
    armR.rotation.set(0.45, 0, 0.10);
    armRPivot.add(armR);
    const handR = new THREE.Mesh(new THREE.SphereGeometry(0.034, 6, 5), skinMat);
    handR.position.set(0.015, -0.19, -0.09);
    armRPivot.add(handR);

    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.88, 6), leatherMat);
    staff.position.set(0.035, -0.12, -0.10);
    armRPivot.add(staff);
    const lantern = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.056, 0),
        mkStd(isArena ? 0xef4444 : 0xfacc15, { emissive: isArena ? 0xef4444 : 0xfacc15, emissiveIntensity: 1.5 })
    );
    lantern.position.set(0.035, 0.34, -0.10);
    armRPivot.add(lantern);
    g.add(armRPivot);

    g.userData.armL = armLPivot;
    g.userData.armR = armRPivot;
    g.userData.lantern = lantern;

    // Kopf mit modelliertem Gesicht + Hut/Kopfspiegel/Helm
    const headG = new THREE.Group();
    headG.position.set(0, 0.73, 0);
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.102, 10, 8), skinMat);
    headG.add(cranium);
    addHumanoidFace(headG, skinMat, 0x451a03, { beard: !isMedic && !isArena });

    if (isMedic) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.07, 10), mkStd(0xf8fafc));
        cap.position.set(0, 0.075, 0);
        headG.add(cap);
        const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.015, 10), mkStd(0xe2e8f0, { metalness: 0.85, roughness: 0.15 }));
        mirror.rotation.x = Math.PI / 2;
        mirror.position.set(0, 0.068, -0.112);
        headG.add(mirror);
    } else if (isArena) {
        const helm = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mkStd(hatColor, { metalness: 0.6 }));
        headG.add(helm);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.034, 0.03), mkStd(0xef4444, { emissive: 0xef4444, emissiveIntensity: 1.4 }));
        visor.position.set(0, 0.015, -0.112);
        headG.add(visor);
    } else {
        const hatMat = mkStd(hatColor, { roughness: 0.86 });
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.022, 14), hatMat);
        brim.position.set(0, 0.072, 0);
        headG.add(brim);
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.09, 10), hatMat);
        crown.position.set(0, 0.12, 0);
        headG.add(crown);
        const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.02, 10), mkStd(0x1c1917));
        hatBand.position.set(0, 0.088, 0);
        headG.add(hatBand);
    }
    g.add(headG);
    g.userData.head = headG;

    return g;
}

export function buildMonsterGroup(x, y, enemyInfo = null) {
    const g = new THREE.Group();
    const fallbacks = ['deathclaw', 'superMutant', 'radScorpion', 'raider', 'ghoul', 'mirelurk', 'protectron', 'cazador', 'yaoGuai', 'gecko', 'nightstalker', 'wildDog'];
    const arch = enemyInfo
        ? resolveEnemyArchId(enemyInfo)
        : fallbacks[Math.abs((x * 7 + y * 13) | 0) % fallbacks.length];
    const isBoss = Boolean(enemyInfo && enemyInfo.isBoss);
    const isLeg = Boolean(enemyInfo && enemyInfo.isLegendary);

    if (arch === 'deathclaw') {
        const skin = mkStd(0x7f1d1d, { roughness: 0.72 });
        const horn = mkStd(0xfef3c7, { roughness: 0.45 });
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.44, 8), skin);
        torso.position.set(0, 0.44, 0);
        torso.rotation.x = 0.25;
        torso.castShadow = true;
        g.add(torso);
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.22), skin);
        head.position.set(0, 0.72, -0.10);
        g.add(head);
        for (const sx of [-1, 1]) {
            const h = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.24, 5), horn);
            h.position.set(sx * 0.10, 0.84, -0.02);
            h.rotation.set(-0.45, 0, sx * -0.45);
            g.add(h);
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 5, 4), mkStd(0xfacc15, { emissive: 0xef4444, emissiveIntensity: 1.5 }));
            eye.position.set(sx * 0.048, 0.74, -0.20);
            g.add(eye);

            const armG = new THREE.Group();
            armG.position.set(sx * 0.19, 0.50, -0.04);
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.28, 6), skin);
            arm.position.set(0, -0.10, -0.06);
            arm.rotation.x = 0.55;
            armG.add(arm);
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.17, 4), horn);
            claw.position.set(0, -0.22, -0.18);
            claw.rotation.x = Math.PI / 2;
            armG.add(claw);
            g.add(armG);
            if (sx < 0) g.userData.armL = armG;
            else g.userData.armR = armG;

            const legG = new THREE.Group();
            legG.position.set(sx * 0.10, 0.28, 0.02);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.28, 6), skin);
            leg.position.set(0, -0.14, 0);
            leg.castShadow = true;
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.40, 6), skin);
        tail.position.set(0, 0.24, 0.24);
        tail.rotation.x = -1.1;
        g.add(tail);
        g.userData.tail = tail;
    } else if (arch === 'radScorpion') {
        const shell = mkStd(0x78350f, { roughness: 0.42, metalness: 0.25 });
        const sting = mkStd(0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.9 });
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 8), shell);
        body.scale.set(1.1, 0.55, 1.3);
        body.position.y = 0.18;
        body.castShadow = true;
        g.add(body);
        for (const sx of [-1, 1]) {
            const pincer = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.26), shell);
            pincer.position.set(sx * 0.18, 0.18, -0.22);
            pincer.rotation.y = sx * -0.25;
            g.add(pincer);
            if (sx < 0) g.userData.armL = pincer;
            else g.userData.armR = pincer;
            for (let i = 0; i < 3; i++) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.012, 0.22, 4), shell);
                leg.position.set(sx * 0.23, 0.12, -0.10 + i * 0.11);
                leg.rotation.z = sx * 0.85;
                g.add(leg);
            }
        }
        const tailGroup = new THREE.Group();
        for (const [ty, tz, r] of [[0.24, 0.20, 0.045], [0.36, 0.25, 0.042], [0.47, 0.20, 0.038], [0.53, 0.11, 0.036]]) {
            const seg = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), shell);
            seg.position.set(0, ty, tz);
            tailGroup.add(seg);
        }
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), sting);
        bulb.position.set(0, 0.54, 0.02);
        tailGroup.add(bulb);
        const barb = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.13, 5), mkStd(0x18181b, { roughness: 0.3 }));
        barb.rotation.x = -Math.PI / 1.85;
        barb.position.set(0, 0.50, -0.06);
        tailGroup.add(barb);
        g.add(tailGroup);
        g.userData.tail = tailGroup;
    } else if (arch === 'cazador' || arch === 'bloatfly') {
        const isCaz = arch === 'cazador';
        const bodyMat = mkStd(isCaz ? 0x18181b : 0x3f6212, { roughness: 0.55 });
        const glowMat = mkStd(isCaz ? 0xf97316 : 0x84cc16, { emissive: isCaz ? 0xea580c : 0x39ff14, emissiveIntensity: 1.1 });
        const abd = new THREE.Mesh(new THREE.SphereGeometry(isCaz ? 0.11 : 0.17, 10, 8), isCaz ? bodyMat : glowMat);
        abd.scale.set(0.9, 0.9, 1.5);
        abd.position.set(0, 0.52, 0.14);
        abd.castShadow = true;
        g.add(abd);
        const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), bodyMat);
        thorax.position.set(0, 0.54, -0.05);
        g.add(thorax);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), glowMat);
        head.position.set(0, 0.56, -0.17);
        g.add(head);
        for (const sx of [-1, 1]) {
            const wingPivot = new THREE.Group();
            wingPivot.position.set(sx * 0.08, 0.62, -0.02);
            const wing = new THREE.Mesh(
                new THREE.BoxGeometry(0.32, 0.015, 0.15),
                mkStd(isCaz ? 0xfb923c : 0xd9f99d, { transparent: true, opacity: 0.72, emissive: isCaz ? 0xea580c : 0x4d7c0f, emissiveIntensity: 0.5 })
            );
            wing.position.set(sx * 0.15, 0.02, 0.04);
            wing.rotation.set(0.15, sx * 0.22, 0);
            wingPivot.add(wing);
            wingPivot.userData.baseRotZ = sx * 0.20;
            wingPivot.rotation.z = sx * 0.20;
            g.add(wingPivot);
            if (sx < 0) g.userData.wingL = wingPivot;
            else g.userData.wingR = wingPivot;
        }
    } else if (arch === 'radRoach') {
        const carapace = mkStd(0x5c3a1e, { roughness: 0.45, metalness: 0.18 });
        const belly = mkStd(0x291a0d, { roughness: 0.75 });
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 7), carapace);
        body.scale.set(1.05, 0.44, 1.48);
        body.position.set(0, 0.12, 0.02);
        body.castShadow = true;
        g.add(body);
        const wingCoverMat = mkStd(0xa16207, { transparent: true, opacity: 0.84, roughness: 0.42 });
        for (const sx of [-1, 1]) {
            const elytron = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 5), wingCoverMat);
            elytron.scale.set(0.62, 0.22, 1.55);
            elytron.position.set(sx * 0.065, 0.17, 0.06);
            elytron.rotation.y = sx * -0.14;
            g.add(elytron);
        }
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 5), belly);
        head.position.set(0, 0.11, -0.22);
        g.add(head);
        for (const sx of [-1, 1]) {
            const feeler = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.22, 4), mkStd(0x84cc16, { emissive: 0x39ff14, emissiveIntensity: 0.7 }));
            feeler.rotation.set(-0.95, 0, sx * -0.35);
            feeler.position.set(sx * 0.06, 0.18, -0.32);
            g.add(feeler);
            for (let i = 0; i < 3; i++) {
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.010, 0.18, 4), belly);
                leg.position.set(sx * 0.18, 0.08, -0.10 + i * 0.11);
                leg.rotation.z = sx * 0.95;
                g.add(leg);
            }
        }
    } else if (arch === 'protectron' || arch === 'sentryBot') {
        const isSentry = arch === 'sentryBot';
        const metal = mkStd(isSentry ? 0x334155 : 0x64748b, { metalness: 0.65, roughness: 0.35 });
        const eyeCol = isSentry ? 0xef4444 : 0x38bdf8;
        const eyeMat = mkStd(eyeCol, { emissive: eyeCol, emissiveIntensity: 1.7 });
        const body = new THREE.Mesh(new THREE.CylinderGeometry(isSentry ? 0.22 : 0.16, isSentry ? 0.19 : 0.14, 0.38, 10), metal);
        body.position.y = 0.44;
        body.castShadow = true;
        g.add(body);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(isSentry ? 0.12 : 0.14, 10, 8), isSentry ? metal : mkStd(0x67e8f9, { transparent: true, opacity: 0.6, emissive: 0x22d3ee, emissiveIntensity: 0.8 }));
        dome.position.y = 0.68;
        g.add(dome);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.06), eyeMat);
        visor.position.set(0, isSentry ? 0.68 : 0.56, -0.15);
        g.add(visor);
        for (const sx of [-1, 1]) {
            const armG = new THREE.Group();
            armG.position.set(sx * (isSentry ? 0.28 : 0.21), 0.50, -0.02);
            const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.12), metal);
            arm.position.set(0, -0.08, -0.06);
            armG.add(arm);
            if (isSentry) {
                const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 6), mkStd(0x0f172a, { metalness: 0.8 }));
                barrel.rotation.x = Math.PI / 2;
                barrel.position.set(0, -0.12, -0.20);
                armG.add(barrel);
                const muzzleGlow = new THREE.Mesh(new THREE.SphereGeometry(0.026, 5, 4), eyeMat);
                muzzleGlow.position.set(0, -0.12, -0.33);
                armG.add(muzzleGlow);
            } else {
                const claw = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.12), mkStd(0x94a3b8, { metalness: 0.7 }));
                claw.position.set(0, -0.16, -0.14);
                armG.add(claw);
            }
            g.add(armG);
            if (sx < 0) g.userData.armL = armG;
            else g.userData.armR = armG;

            const legG = new THREE.Group();
            legG.position.set(sx * 0.11, 0.26, 0);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.26, 6), metal);
            leg.position.set(0, -0.13, 0);
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
    } else if (arch === 'mirelurk') {
        const shellMat = mkStd(0x713f12, { roughness: 0.65 });
        const clawMat = mkStd(0xd97706, { roughness: 0.55 });
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65), shellMat);
        dome.scale.set(1.15, 0.9, 1.25);
        dome.position.set(0, 0.34, 0.04);
        dome.castShadow = true;
        g.add(dome);
        for (const sx of [-1, 1]) {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 5, 4), mkStd(0xfacc15, { emissive: 0xef4444, emissiveIntensity: 1.4 }));
            eye.position.set(sx * 0.06, 0.29, -0.18);
            g.add(eye);
            const claw = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.22), clawMat);
            claw.position.set(sx * 0.22, 0.26, -0.18);
            g.add(claw);
            if (sx < 0) g.userData.armL = claw;
            else g.userData.armR = claw;

            const legG = new THREE.Group();
            legG.position.set(sx * 0.14, 0.22, 0);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.22, 5), clawMat);
            leg.position.set(0, -0.11, 0);
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
    } else if (arch === 'superMutant' || arch === 'rustMutant' || arch === 'raider' || arch === 'gunner' || arch === 'ghoul') {
        const isMut = arch === 'superMutant' || arch === 'rustMutant';
        const isRust = arch === 'rustMutant';
        const isGhoul = arch === 'ghoul';
        const isGun = arch === 'gunner';
        const skin = mkStd(isRust ? 0x526b36 : (isMut ? 0x4d7c0f : (isGhoul ? 0xa16207 : 0x57534e)), { roughness: 0.72 });
        const armor = mkStd(isRust ? 0x9a3412 : (isGun ? 0x334155 : (isMut ? 0x3f3f46 : 0x713f12)), { metalness: isRust ? 0.55 : 0.35 });
        const sc = isMut ? 1.18 : 1.0;
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * sc, 0.13 * sc, 0.34 * sc, 8), isGhoul ? skin : armor);
        torso.position.y = 0.44 * sc;
        torso.castShadow = true;
        g.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.11 * sc, 9, 7), skin);
        head.position.y = 0.70 * sc;
        g.add(head);
        if (arch === 'raider') {
            const mohawk = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.10, 0.14), mkStd(0xef4444, { emissive: 0x991b1b, emissiveIntensity: 0.4 }));
            mohawk.position.set(0, 0.81, 0);
            g.add(mohawk);
        }
        const eyeCol = isGhoul ? 0x39ff14 : (isGun ? 0x38bdf8 : 0xef4444);
        for (const sx of [-1, 1]) {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 5, 4), mkStd(eyeCol, { emissive: eyeCol, emissiveIntensity: 1.5 }));
            eye.position.set(sx * 0.045, 0.71 * sc, -0.10 * sc);
            g.add(eye);

            const armG = new THREE.Group();
            armG.position.set(sx * 0.19 * sc, 0.56 * sc, 0);
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * sc, 0.036 * sc, 0.24 * sc, 6), isGhoul ? skin : armor);
            arm.position.set(0, -0.11 * sc, -0.04);
            arm.rotation.x = isGhoul ? 0.85 : 0.35;
            armG.add(arm);
            if (!isGhoul && sx > 0) {
                const wpnG = new THREE.Group();
                wpnG.position.set(0, -0.20 * sc, -0.12);
                if (isMut) {
                    // Supermutant: schwerer Bewehrungseisen-Hammer
                    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.44, 6), mkStd(0x451a03, { roughness: 0.85 }));
                    shaft.rotation.x = Math.PI / 2;
                    shaft.position.set(0, 0, -0.14);
                    const headHammer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.16), mkStd(0x475569, { metalness: 0.78, roughness: 0.35 }));
                    headHammer.position.set(0, 0.02, -0.34);
                    wpnG.add(shaft, headHammer);
                } else if (isGun) {
                    // Gunner: Taktisches Sturmgewehr mit Zielvisier & Lauf
                    const bodyG = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.075, 0.26), mkStd(0x1e293b, { metalness: 0.75, roughness: 0.35 }));
                    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.24, 6), mkStd(0x0f172a, { metalness: 0.85 }));
                    barrel.rotation.x = Math.PI / 2;
                    barrel.position.set(0, 0.015, -0.22);
                    const scope = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.028, 0.10), mkStd(0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.9 }));
                    scope.position.set(0, 0.052, -0.02);
                    wpnG.add(bodyG, barrel, scope);
                } else {
                    // Raider: Rostiges Rohrgewehr mit Holzschaft
                    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.06, 0.18), mkStd(0x78350f, { roughness: 0.88 }));
                    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.28, 6), mkStd(0x713f12, { metalness: 0.65, roughness: 0.55 }));
                    barrel.rotation.x = Math.PI / 2;
                    barrel.position.set(0, 0.015, -0.18);
                    wpnG.add(stock, barrel);
                }
                armG.add(wpnG);
                g.userData.weaponGroup = wpnG;
            }
            g.add(armG);
            if (sx < 0) g.userData.armL = armG;
            else g.userData.armR = armG;

            const legG = new THREE.Group();
            legG.position.set(sx * 0.09 * sc, 0.26 * sc, 0);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * sc, 0.04 * sc, 0.26 * sc, 6), armor);
            leg.position.set(0, -0.13 * sc, 0);
            leg.castShadow = true;
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
    } else if (arch === 'centaur') {
        const flesh = mkStd(0x9f1239, { roughness: 0.65 });
        const glow = mkStd(0x84cc16, { emissive: 0x39ff14, emissiveIntensity: 0.85 });
        const torso = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), flesh);
        torso.scale.set(1.1, 0.9, 1.3);
        torso.position.y = 0.28;
        torso.castShadow = true;
        g.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), flesh);
        head.position.set(0, 0.44, -0.16);
        g.add(head);
        const maw = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), glow);
        maw.position.set(0, 0.42, -0.25);
        g.add(maw);
        for (const sx of [-1, 1]) {
            const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.018, 0.34, 6), flesh);
            tent.position.set(sx * 0.22, 0.30, -0.16);
            tent.rotation.set(0.65, 0, sx * -0.4);
            g.add(tent);
            if (sx < 0) g.userData.armL = tent;
            else g.userData.armR = tent;
            const armLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.22, 5), flesh);
            armLeg.position.set(sx * 0.14, 0.11, -0.05);
            g.add(armLeg);
        }
    } else if (arch === 'sporeCarrier' || arch === 'sporeBrute') {
        const isBrute = arch === 'sporeBrute';
        const sc = isBrute ? 1.28 : 1.02;
        const bark = mkStd(0x166534, { roughness: 0.85 });
        const spore = mkStd(0x84cc16, { emissive: 0x65a30d, emissiveIntensity: 1.25 });
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * sc, 0.14 * sc, 0.36 * sc, 8), bark);
        torso.position.y = 0.44 * sc;
        torso.castShadow = true;
        g.add(torso);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18 * sc, 0.16 * sc, 7), spore);
        cap.position.y = 0.76 * sc;
        g.add(cap);
        for (const [sx, sy, sz, r] of [[0.14, 0.56, 0.06, 0.08], [-0.12, 0.50, 0.08, 0.07], [0.06, 0.42, -0.13, 0.065]]) {
            const pod = new THREE.Mesh(new THREE.SphereGeometry(r * sc, 7, 5), spore);
            pod.position.set(sx * sc, sy * sc, sz * sc);
            g.add(pod);
        }
        for (const sx of [-1, 1]) {
            const armG = new THREE.Group();
            armG.position.set(sx * 0.21 * sc, 0.56 * sc, 0);
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.048 * sc, 0.036 * sc, 0.28 * sc, 6), bark);
            arm.position.set(0, -0.12 * sc, -0.05);
            arm.rotation.x = 0.55;
            armG.add(arm);
            g.add(armG);
            if (sx < 0) g.userData.armL = armG;
            else g.userData.armR = armG;
            const legG = new THREE.Group();
            legG.position.set(sx * 0.09 * sc, 0.26 * sc, 0);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055 * sc, 0.045 * sc, 0.26 * sc, 6), bark);
            leg.position.set(0, -0.13 * sc, 0);
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
    } else if (arch === 'chronoDrone' || arch === 'primeAutomaton') {
        const isPrime = arch === 'primeAutomaton';
        const bodyCol = isPrime ? 0x1e293b : 0x334155;
        const glowCol = isPrime ? 0xfacc15 : 0x22d3ee;
        const metal = mkStd(bodyCol, { metalness: 0.72, roughness: 0.28 });
        const glow = mkStd(glowCol, { emissive: glowCol, emissiveIntensity: 1.65 });
        if (isPrime) {
            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.42, 10), metal);
            body.position.y = 0.48;
            body.castShadow = true;
            g.add(body);
            const core = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), glow);
            core.position.set(0, 0.48, -0.18);
            g.add(core);
            const helm = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mkStd(0xfacc15, { metalness: 0.78, roughness: 0.25 }));
            helm.position.y = 0.76;
            g.add(helm);
            for (const sx of [-1, 1]) {
                const armG = new THREE.Group();
                armG.position.set(sx * 0.29, 0.54, 0);
                const cannon = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.34), metal);
                cannon.position.set(0, -0.06, -0.14);
                armG.add(cannon);
                g.add(armG);
                if (sx < 0) g.userData.armL = armG;
                else g.userData.armR = armG;
                const legG = new THREE.Group();
                legG.position.set(sx * 0.12, 0.26, 0);
                const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.26, 6), metal);
                leg.position.set(0, -0.13, 0);
                legG.add(leg);
                g.add(legG);
                if (sx < 0) g.userData.legL = legG;
                else g.userData.legR = legG;
            }
        } else {
            const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), glow);
            core.position.y = 0.56;
            g.add(core);
            const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.028, 6, 16), metal);
            ring1.position.y = 0.56;
            ring1.rotation.x = 0.65;
            g.add(ring1);
            const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.022, 6, 16), glow);
            ring2.position.y = 0.56;
            ring2.rotation.y = 0.85;
            g.add(ring2);
            g.userData.isBot = true;
            g.userData.thruster = ring2;
        }
    } else if (arch === 'phaseGhoul' || arch === 'vaultGuard') {
        const isPhase = arch === 'phaseGhoul';
        const suit = mkStd(isPhase ? 0x312e81 : 0x1d4ed8, {
            roughness: isPhase ? 0.35 : 0.6,
            metalness: isPhase ? 0.15 : 0.35,
            transparent: isPhase,
            opacity: isPhase ? 0.82 : 1
        });
        const accent = mkStd(isPhase ? 0x22d3ee : 0xfacc15, { emissive: isPhase ? 0x22d3ee : 0x713f12, emissiveIntensity: isPhase ? 1.4 : 0.35 });
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.34, 8), suit);
        torso.position.y = 0.44;
        torso.castShadow = true;
        g.add(torso);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.24, 0.22), accent);
        trim.position.y = 0.46;
        g.add(trim);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 9, 7), isPhase ? suit : mkStd(0x1e293b, { metalness: 0.45 }));
        head.position.y = 0.70;
        g.add(head);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.06), accent);
        visor.position.set(0, 0.71, -0.10);
        g.add(visor);
        for (const sx of [-1, 1]) {
            const armG = new THREE.Group();
            armG.position.set(sx * 0.19, 0.56, 0);
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.036, 0.24, 6), suit);
            arm.position.set(0, -0.11, -0.04);
            arm.rotation.x = isPhase ? 0.9 : 0.4;
            armG.add(arm);
            g.add(armG);
            if (sx < 0) g.userData.armL = armG;
            else g.userData.armR = armG;
            const legG = new THREE.Group();
            legG.position.set(sx * 0.09, 0.26, 0);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.26, 6), suit);
            leg.position.set(0, -0.13, 0);
            legG.add(leg);
            g.add(legG);
            if (sx < 0) g.userData.legL = legG;
            else g.userData.legR = legG;
        }
    } else {
        // Bestien & Mutanten (yaoGuai, nightstalker, gulper, gecko, moleRat, wildDog)
        const isYao = arch === 'yaoGuai';
        const isNight = arch === 'nightstalker';
        const isGecko = arch === 'gecko';
        const isGulper = arch === 'gulper';
        const isMole = arch === 'moleRat';
        const isDog = arch === 'wildDog';
        const bodyCol = isYao ? 0x5c2d16
            : (isNight ? 0x312e81
            : (isGecko ? 0xd97706
            : (isGulper ? 0x15803d
            : (isMole ? 0x9a6b56 : 0x57534e))));
        const mat = mkStd(bodyCol, { roughness: 0.75 });
        const sc = isYao ? 1.24 : (isMole ? 0.85 : 1.0);

        const body = new THREE.Mesh(new THREE.SphereGeometry(0.18 * sc, 10, 8), mat);
        body.scale.set(isYao ? 1.15 : 0.95, 0.85, 1.48);
        body.position.y = 0.26 * sc;
        body.castShadow = true;
        g.add(body);

        if (isYao) {
            const hump = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), mat);
            hump.position.set(0, 0.42, -0.08);
            g.add(hump);
        }

        const head = new THREE.Mesh(new THREE.SphereGeometry((isGulper ? 0.15 : 0.11) * sc, 8, 6), mat);
        head.position.set(0, 0.34 * sc, -0.23 * sc);
        g.add(head);

        const snout = new THREE.Mesh(
            new THREE.BoxGeometry(0.09 * sc, 0.07 * sc, 0.14 * sc),
            isMole ? mkStd(0xe7a292, { roughness: 0.65 }) : mat
        );
        snout.position.set(0, 0.31 * sc, -0.34 * sc);
        g.add(snout);

        if (isGecko) {
            const frill = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.08, 0.04, 8), mkStd(0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.65 }));
            frill.rotation.x = Math.PI / 2;
            frill.position.set(0, 0.34, -0.16);
            g.add(frill);
        }
        if (isGulper) {
            const crest = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.28), mkStd(0x84cc16, { emissive: 0x39ff14, emissiveIntensity: 0.7 }));
            crest.position.set(0, 0.42, 0.04);
            g.add(crest);
        }
        if (isYao || isNight || isDog) {
            for (const sx of [-1, 1]) {
                const ear = new THREE.Mesh(
                    isYao ? new THREE.SphereGeometry(0.045, 6, 5) : new THREE.ConeGeometry(0.032, 0.10, 4),
                    mat
                );
                ear.position.set(sx * 0.08 * sc, 0.44 * sc, -0.21 * sc);
                g.add(ear);
            }
        }
        const eyeCol = isNight ? 0x22d3ee : (isGulper ? 0x39ff14 : 0xfacc15);
        for (const sx of [-1, 1]) {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022 * sc, 5, 4), mkStd(eyeCol, { emissive: eyeCol, emissiveIntensity: 1.5 }));
            eye.position.set(sx * 0.055 * sc, 0.37 * sc, -0.32 * sc);
            g.add(eye);
            if (isNight) {
                const fang = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.055, 4), mkStd(0xfef3c7));
                fang.rotation.x = Math.PI;
                fang.position.set(sx * 0.030, 0.26, -0.39);
                g.add(fang);
            }
        }
        // Echte 4-Bein-Pivots (quadLegs) + Pfoten/Krallen für flüssigen Sektor-Laufzyklus
        const quadLegs = [];
        for (const [lx, lz, front] of [[-0.11, -0.10, true], [0.11, -0.10, true], [-0.11, 0.11, false], [0.11, 0.11, false]]) {
            const legG = new THREE.Group();
            legG.position.set(lx * sc, 0.20 * sc, lz * sc);
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.038 * sc, 0.028 * sc, 0.20 * sc, 5), mat);
            leg.position.set(0, -0.10 * sc, 0);
            leg.castShadow = true;
            legG.add(leg);
            const paw = new THREE.Mesh(
                new THREE.BoxGeometry(0.062 * sc, 0.028 * sc, 0.078 * sc),
                isYao ? mkStd(0x1c1917, { roughness: 0.7 }) : mat
            );
            paw.position.set(0, -0.195 * sc, -0.018 * sc);
            legG.add(paw);
            g.add(legG);
            quadLegs.push({ pivot: legG, phase: (lx < 0 ? 0 : Math.PI) + (front ? 0 : Math.PI * 0.7) });
        }
        g.userData.quadLegs = quadLegs;
        g.userData.legL = quadLegs[0].pivot;
        g.userData.legR = quadLegs[1].pivot;

        if (isNight) {
            const rattleGroup = new THREE.Group();
            rattleGroup.position.set(0, 0.26, 0.26);
            const rattleMat = mkStd(0xfacc15, { emissive: 0xca8a04, emissiveIntensity: 0.75 });
            for (let k = 0; k < 3; k++) {
                const seg = new THREE.Mesh(new THREE.SphereGeometry(0.038 - k * 0.007, 6, 5), rattleMat);
                seg.position.set(0, 0.05 + k * 0.04, 0.06 + k * 0.05);
                rattleGroup.add(seg);
            }
            g.add(rattleGroup);
            g.userData.tail = rattleGroup;
        } else {
            const tail = new THREE.Mesh(
                new THREE.ConeGeometry(0.032, isMole ? 0.22 : 0.30, 5),
                mat
            );
            tail.position.set(0, 0.26 * sc, 0.28 * sc);
            tail.rotation.x = -1.0;
            g.add(tail);
            g.userData.tail = tail;
        }
    }

    if (isBoss || isLeg) {
        const crownCol = isBoss ? 0xfacc15 : 0xa855f7;
        const halo = new THREE.Mesh(
            new THREE.TorusGeometry(0.22, 0.024, 6, 16),
            mkStd(crownCol, { emissive: crownCol, emissiveIntensity: 1.7 })
        );
        halo.rotation.x = Math.PI / 2;
        halo.position.y = 1.05;
        g.add(halo);
        g.scale.setScalar(isBoss ? 1.22 : 1.10);
    }

    return g;
}
