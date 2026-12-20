// Pip-Boy 3003 — Wiederverwendbare Low-Poly-3D-Figuren für Sektor, Lager & Stadt-Szenen
import * as THREE from 'three';
import { getArmorColors, getWeaponStyle } from './palette.js';
import { tryAttachOptionalGlb } from './asset_loader.js';

export function buildPlayerGroup(state) {
    const g = new THREE.Group();
    const armor = getArmorColors(state);
    const wStyle = getWeaponStyle(state);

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

    const pipGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.09, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.5 })
    );
    pipGlow.position.set(-0.23, 0.43, -0.06);
    g.add(pipGlow);

    // Sichtbare Kopfbedeckung / Gasmaske / Kampfhelm direkt am Avatar
    const headId = String(state?.equip?.head?.id || '').toLowerCase();
    if (headId) {
        const headGear = new THREE.Group();
        if (headId.includes('mask') || headId.includes('gas')) {
            const filterMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.4, flatShading: true });
            for (const sx of [-0.07, 0.07]) {
                const flt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 8), filterMat);
                flt.rotation.x = Math.PI / 2;
                flt.position.set(sx, 0.72, -0.17);
                headGear.add(flt);
            }
        } else if (headId.includes('hat') || headId.includes('hut') || headId.includes('cap')) {
            const hatMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true });
            const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.03, 12), hatMat);
            brim.position.set(0, 0.90, 0);
            headGear.add(brim);
            const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.14, 10), hatMat);
            crown.position.set(0, 0.97, 0);
            headGear.add(crown);
        } else {
            const helmCol = headId.includes('power') ? 0xcbd5e1 : (headId.includes('combat') ? 0x3f6212 : 0x57534e);
            const dome = new THREE.Mesh(
                new THREE.SphereGeometry(0.205, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65),
                new THREE.MeshStandardMaterial({ color: helmCol, metalness: 0.35, roughness: 0.5, flatShading: true })
            );
            dome.position.set(0, 0.80, 0);
            headGear.add(dome);
        }
        g.add(headGear);
        g.userData.headGear = headGear;
    }

    const weaponGroup = new THREE.Group();
    if (wStyle.kind === 'fists') {
        const knuck = new THREE.Mesh(
            new THREE.BoxGeometry(0.10, 0.10, 0.12),
            new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.5, roughness: 0.4, flatShading: true })
        );
        weaponGroup.add(knuck);
        if (wStyle.glow) {
            const cell = new THREE.Mesh(
                new THREE.BoxGeometry(0.06, 0.06, 0.08),
                new THREE.MeshStandardMaterial({ color: wStyle.glow, emissive: wStyle.glow, emissiveIntensity: 1.6 })
            );
            cell.position.set(0, 0.06, -0.02);
            weaponGroup.add(cell);
        }
    } else if (wStyle.kind === 'melee') {
        const blade = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.50, 0.06),
            new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.5, roughness: 0.4, flatShading: true })
        );
        blade.rotation.x = -Math.PI / 4;
        blade.position.set(0, 0.14, -0.14);
        weaponGroup.add(blade);
        const guard = new THREE.Mesh(
            new THREE.BoxGeometry(0.16, 0.04, 0.05),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 })
        );
        guard.position.set(0, 0.02, -0.05);
        weaponGroup.add(guard);
    } else if (wStyle.kind === 'heavy') {
        const body = new THREE.Mesh(
            new THREE.BoxGeometry(0.13, 0.15, 0.34),
            new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.45, roughness: 0.45, flatShading: true })
        );
        body.position.set(0, 0, -0.18);
        weaponGroup.add(body);
        const barrelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.35 });
        for (const [bx, by] of [[-0.03, 0.03], [0.03, 0.03], [0, -0.03]]) {
            const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.36, 6), barrelMat);
            b.rotation.x = Math.PI / 2;
            b.position.set(bx, by, -0.44);
            weaponGroup.add(b);
        }
    } else if (wStyle.kind === 'flame') {
        const tank = new THREE.Mesh(
            new THREE.CylinderGeometry(0.075, 0.075, 0.24, 8),
            new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5, flatShading: true })
        );
        tank.rotation.x = Math.PI / 2;
        tank.position.set(0, -0.02, -0.14);
        weaponGroup.add(tank);
        const nozzle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.028, 0.035, 0.34, 6),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
        );
        nozzle.rotation.x = Math.PI / 2;
        nozzle.position.set(0, 0.02, -0.34);
        weaponGroup.add(nozzle);
        const pilot = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.05, 0),
            new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 2.0 })
        );
        pilot.position.set(0, 0.02, -0.53);
        weaponGroup.add(pilot);
    } else {
        const len = wStyle.kind === 'pistol' ? 0.26 : 0.50;
        const barrel = new THREE.Mesh(
            new THREE.BoxGeometry(0.07, 0.09, len),
            new THREE.MeshStandardMaterial({ color: wStyle.col, metalness: 0.4, roughness: 0.5, flatShading: true })
        );
        barrel.position.set(0, 0, -len / 2);
        weaponGroup.add(barrel);
        if (wStyle.kind === 'rifle') {
            const scope = new THREE.Mesh(
                new THREE.CylinderGeometry(0.022, 0.022, 0.18, 6),
                new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6 })
            );
            scope.rotation.x = Math.PI / 2;
            scope.position.set(0, 0.07, -0.22);
            weaponGroup.add(scope);
        }
        if (wStyle.glow) {
            const tip = new THREE.Mesh(
                new THREE.BoxGeometry(0.05, 0.05, 0.14),
                new THREE.MeshStandardMaterial({ color: wStyle.glow, emissive: wStyle.glow, emissiveIntensity: 1.8 })
            );
            tip.position.set(0, 0.02, -len + 0.04);
            weaponGroup.add(tip);
        }
    }
    weaponGroup.position.set(0.24, 0.42, -0.08);
    g.add(weaponGroup);
    g.userData.weaponGroup = weaponGroup;

    const armorKey = String(state?.equip?.body?.id || state?.equip?.armor?.id || 'default');
    tryAttachOptionalGlb(`player:${armorKey}`, g, { targetHeight: 1.0, baseY: 0 })
        || tryAttachOptionalGlb('player:default', g, { targetHeight: 1.0, baseY: 0 });

    return g;
}

export function buildCompanionGroup(comp) {
    const g = new THREE.Group();
    const id = String(comp?.id || '');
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
    if (id) {
        tryAttachOptionalGlb(`companion:${id}`, g, { targetHeight: isBot ? 0.72 : 0.55, baseY: 0 });
    }
    return g;
}

export function buildMonsterGroup(x, y) {
    const g = new THREE.Group();
    const variant = (x * 7 + y * 13) % 4;
    if (variant === 0) {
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
    } else if (variant === 2) {
        const bugMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, emissive: 0x431407, emissiveIntensity: 0.4, roughness: 0.5, flatShading: true });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.46), bugMat);
        body.position.y = 0.18;
        body.castShadow = true;
        g.add(body);
        const legGeo = new THREE.BoxGeometry(0.26, 0.04, 0.05);
        for (const lz of [-0.14, 0, 0.14]) {
            const lL = new THREE.Mesh(legGeo, bugMat); lL.position.set(-0.20, 0.12, lz); lL.rotation.z = 0.4; g.add(lL);
            const lR = new THREE.Mesh(legGeo, bugMat); lR.position.set(0.20, 0.12, lz); lR.rotation.z = -0.4; g.add(lR);
        }
        const fL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.22), new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 0.8 }));
        fL.position.set(-0.08, 0.24, -0.28); fL.rotation.x = -0.3; g.add(fL);
        const fR = fL.clone(); fR.position.x = 0.08; g.add(fR);
    } else {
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

export function buildWandererGroup(coatColor = 0x0284c7, hatColor = 0x78350f) {
    const g = new THREE.Group();
    const coat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.24, 0.52, 6),
        new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.75, flatShading: true })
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
        new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.85, flatShading: true })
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
