// Pip-Boy 3003 — Phase 1B: 3D-Charakter-Biometrie & Waffen-/Item-Vorschau
import * as THREE from 'three';
import { getArmorColors, createTerminalCrtTexture, createCircuitBoardTexture, createHazardStripeTexture } from './palette.js';
import { buildPlayerGroup, buildCompanionGroup, buildWandererGroup } from './characters.js';
import { tryAttachOptionalGlb } from './asset_loader.js';
import { getPbrSurfaceMaps, applyTerrainDetailShader } from './gfx_pipeline.js';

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

function resolveRarityColor(itemDef, invItem) {
    const col = String(invItem?.props?.color || itemDef?.color || '');
    const rarity = String(invItem?.props?.rarity || itemDef?.rarity || '');
    const upg = Number(invItem?.upgradeLevel || invItem?.props?.upgradeLevel || 0);
    const mods = Number(invItem?.props?.modCount || 0);
    if (col.includes('yellow') || col.includes('amber') || rarity === 'legendary') return 0xfacc15;
    if (col.includes('cyan') || col.includes('purple') || rarity === 'rare' || rarity === 'epic' || upg > 0 || mods > 0) return 0x22d3ee;
    return 0x39ff14;
}

export function buildCharPreviewContent(root, opts = {}, state = null) {
    disposeGroup(root);
    const st = state || {};
    const armor = getArmorColors(st);
    const isGameOver = String(opts?.subView || '') === 'gameover';
    const ringCol = isGameOver ? 0xef4444 : (armor.isPower ? 0x38bdf8 : 0x39ff14);

    const turntable = new THREE.Group();
    root.add(turntable);

    const pbr = getPbrSurfaceMaps();
    // Biometrie-Podest
    const baseMat = new THREE.MeshStandardMaterial({
        color: isGameOver ? 0x260808 : 0x0b1f10,
        bumpMap: pbr.masonryBump,
        bumpScale: 0.028,
        roughness: 0.75,
        metalness: 0.25,
        flatShading: true
    });
    applyTerrainDetailShader(baseMat);
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.32, 0.22, 16),
        baseMat
    );
    base.position.y = -0.11;
    base.receiveShadow = true;
    turntable.add(base);

    const scanRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.06, 0.03, 8, 24),
        new THREE.MeshStandardMaterial({ color: ringCol, emissive: ringCol, emissiveIntensity: 1.5 })
    );
    scanRing.rotation.x = Math.PI / 2;
    scanRing.position.y = 0.02;
    turntable.add(scanRing);

    const scanBeam = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.015, 6, 24),
        new THREE.MeshStandardMaterial({ color: ringCol, emissive: ringCol, emissiveIntensity: 1.8, transparent: true, opacity: 0.55 })
    );
    scanBeam.rotation.x = Math.PI / 2;
    scanBeam.position.y = 0.35;
    root.add(scanBeam);

    // Hauptfigur aus buildPlayerGroup (bringt bereits Rüstung, Beinschienen, Stiefel, Rucksack, Gesicht/Helm & Waffe mit)
    const player = buildPlayerGroup(st);
    player.scale.setScalar(isGameOver ? 1.15 : 1.38);
    if (isGameOver) {
        player.rotation.set(-Math.PI / 2 + 0.12, Math.PI, 0.28);
        player.position.set(0, 0.26, 0.18);
    } else {
        player.rotation.y = Math.PI;
    }

    turntable.add(player);

    // Aktiver Begleiter leicht versetzt daneben (ebenfalls zur Kamera gerichtet)
    let companion = null;
    if (st.companion) {
        companion = buildCompanionGroup(st.companion);
        companion.scale.setScalar(1.15);
        companion.position.set(-0.62, 0, 0.28);
        companion.rotation.y = Math.PI - 0.28;
        turntable.add(companion);
    }

    return {
        kind: 'char',
        turntable,
        player,
        companion,
        scanRing,
        scanBeam
    };
}

function buildWeaponMesh(itemDef, invItem, accentCol) {
    const g = new THREE.Group();
    const id = String(invItem?.id || itemDef?.id || '').toLowerCase();
    const name = String(itemDef?.name || '').toLowerCase();
    const upg = Number(invItem?.upgradeLevel || invItem?.props?.upgradeLevel || 0);
    const modCount = Number(invItem?.props?.modCount || 0);

    const pbr = getPbrSurfaceMaps();
    const metalDark = new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: pbr.metalBump, bumpScale: 0.022, metalness: 0.65, roughness: 0.35, flatShading: true });
    const metalLight = new THREE.MeshStandardMaterial({ color: 0x94a3b8, bumpMap: pbr.metalBump, bumpScale: 0.022, metalness: 0.72, roughness: 0.3, flatShading: true });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c3f1c, bumpMap: pbr.woodBump, bumpScale: 0.025, roughness: 0.8, flatShading: true });
    const isEnergy = id.includes('laser') || id.includes('plasma') || id.includes('gauss') || id.includes('alien') || id.includes('tesla') || id.includes('cryo') || id.includes('chrono') || id.includes('railgun');
    const isHeavy = id.includes('minigun') || id.includes('launcher') || id.includes('flamer') || id.includes('fatman') || id.includes('gatling');
    const isMelee = !itemDef?.ammoType && (id.includes('knife') || id.includes('sword') || id.includes('machete') || id.includes('bat') || id.includes('hammer') || id.includes('sledge') || id.includes('club') || id.includes('blade') || id.includes('fist') || id.includes('ripper') || id.includes('chainsaw') || id.includes('axe') || id.includes('wrench') || id.includes('iron') || id.includes('pin') || id.includes('knuckle') || id.includes('gauntlet') || id.includes('shishkebab') || id.includes('spear') || (!id.includes('gun') && !id.includes('pistol') && !id.includes('rifle') && !isEnergy));

    if (isMelee) {
        if (id.includes('chainsaw') || id.includes('ripper')) {
            const isSmall = id.includes('ripper');
            const motor = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.24, 0.36),
                new THREE.MeshStandardMaterial({ color: isSmall ? 0xb91c1c : 0xea580c, metalness: 0.35, roughness: 0.45, flatShading: true })
            );
            motor.position.set(0, -0.05, 0.28);
            g.add(motor);
            const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 12, Math.PI), metalDark);
            handle.position.set(0, 0.08, 0.20);
            g.add(handle);
            const barLen = isSmall ? 0.56 : 0.84;
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, barLen), metalLight);
            bar.position.set(0, -0.05, -(barLen / 2 - 0.10));
            g.add(bar);
            for (let t = 0; t < 5; t++) {
                const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.06, 4), metalLight);
                tooth.position.set(0, 0.04, 0.04 - t * (barLen * 0.2));
                g.add(tooth);
            }
        } else if (id.includes('deathclaw_gauntlet') || id.includes('gauntlet')) {
            const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.36, 10), woodMat);
            cuff.rotation.x = Math.PI / 2;
            cuff.position.z = 0.24;
            g.add(cuff);
            const mount = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.22), metalDark);
            mount.position.z = 0.02;
            g.add(mount);
            const clawMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45, flatShading: true });
            for (const cx of [-0.09, 0, 0.09]) {
                const claw = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.62, 5), clawMat);
                claw.rotation.x = -Math.PI / 2.15;
                claw.position.set(cx, 0.02, -0.34);
                g.add(claw);
            }
        } else if (id.includes('power_fist') || id.includes('citadel_fist') || id.includes('fist')) {
            const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.54), metalDark);
            sleeve.position.z = 0.14;
            g.add(sleeve);
            const ram = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.30, 0.22), metalLight);
            ram.position.z = -0.22;
            g.add(ram);
            for (const sx of [-0.16, 0.16]) {
                const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.48, 8), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.3 }));
                piston.rotation.x = Math.PI / 2;
                piston.position.set(sx, 0, -0.02);
                g.add(piston);
            }
        } else if (id.includes('knuckles')) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.06), metalLight);
            bar.position.y = -0.08;
            g.add(bar);
            for (const rx of [-0.15, -0.05, 0.05, 0.15]) {
                const ring = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.018, 6, 12), metalDark);
                ring.position.set(rx, 0.05, 0);
                g.add(ring);
            }
        } else if (id.includes('axe')) {
            const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 1.32, 8), woodMat);
            handle.position.y = -0.10;
            g.add(handle);
            for (const sx of [-1, 1]) {
                const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.04), metalLight);
                blade.position.set(sx * 0.15, 0.44, 0);
                blade.rotation.z = sx * 0.18;
                g.add(blade);
            }
        } else if (id.includes('wrench') || id.includes('tire_iron')) {
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.15, 8), new THREE.MeshStandardMaterial({ color: id.includes('wrench') ? 0xb91c1c : 0x64748b, metalness: 0.65, roughness: 0.38, flatShading: true }));
            shaft.position.y = -0.10;
            g.add(shaft);
            const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.08), metalLight);
            jaw.position.set(0.06, 0.48, 0);
            jaw.rotation.z = id.includes('wrench') ? 0 : 0.45;
            g.add(jaw);
        } else if (id.includes('rolling_pin')) {
            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.68, 12), woodMat);
            g.add(body);
            for (const sy of [-0.46, 0.46]) {
                const h = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.24, 8), woodMat);
                h.position.y = sy;
                g.add(h);
            }
        } else if (id.includes('hammer') || id.includes('sledge') || name.includes('hammer')) {
            const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.35, 8), woodMat);
            handle.position.y = -0.15;
            g.add(handle);
            const head = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.30, 0.32), metalDark);
            head.position.y = 0.50;
            g.add(head);
            const booster = new THREE.Mesh(
                new THREE.CylinderGeometry(0.09, 0.11, 0.16, 8),
                new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.2 })
            );
            booster.rotation.z = Math.PI / 2;
            booster.position.set(0.30, 0.50, 0);
            g.add(booster);
        } else if (id.includes('bat') || id.includes('club') || name.includes('schläger')) {
            const batMat = id.includes('alum') ? metalLight : woodMat;
            const bat = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.035, 1.25, 10), batMat);
            g.add(bat);
            const band = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 10), metalDark);
            band.position.y = 0.38;
            g.add(band);
            if (id.includes('spiked')) {
                for (let s = 0; s < 4; s++) {
                    const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 5), metalLight);
                    spike.rotation.z = Math.PI / 2;
                    spike.rotation.y = (s * Math.PI) / 4;
                    spike.position.y = 0.20 + s * 0.10;
                    g.add(spike);
                }
            }
        } else {
            const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.32, 8), woodMat);
            grip.position.y = -0.45;
            g.add(grip);
            const guard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.10), metalDark);
            guard.position.y = -0.27;
            g.add(guard);
            const isLong = id.includes('sword') || id.includes('machete') || id.includes('shishkebab') || id.includes('plasma_blade');
            const bladeLen = isLong ? 0.96 : 0.62;
            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, bladeLen, 0.03), metalLight);
            blade.position.y = -0.22 + bladeLen / 2;
            g.add(blade);
            if (id.includes('shishkebab') || id.includes('plasma_blade')) {
                const edgeCol = id.includes('shishkebab') ? 0xf97316 : 0x39ff14;
                const edge = new THREE.Mesh(
                    new THREE.BoxGeometry(0.035, bladeLen * 0.88, 0.045),
                    new THREE.MeshStandardMaterial({ color: edgeCol, emissive: edgeCol, emissiveIntensity: 1.7 })
                );
                edge.position.set(0.055, -0.20 + bladeLen / 2, 0);
                g.add(edge);
            }
        }
        g.rotation.z = -0.42;
    } else if (isHeavy) {
        const isGatlingLaser = id.includes('gatling');
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.85), metalDark);
        g.add(body);
        const drum = new THREE.Mesh(
            new THREE.CylinderGeometry(0.20, 0.20, 0.32, 10),
            isGatlingLaser ? new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.2 }) : woodMat
        );
        drum.rotation.z = Math.PI / 2;
        drum.position.set(0, -0.22, 0.1);
        g.add(drum);
        const brlCount = isGatlingLaser ? 6 : 4;
        for (let i = 0; i < brlCount; i++) {
            const a = (i / brlCount) * Math.PI * 2;
            const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.88, 6), metalLight);
            brl.rotation.x = Math.PI / 2;
            brl.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, -0.78);
            g.add(brl);
        }
        g.rotation.y = 0.45;
    } else if (isEnergy) {
        const isCryo = id.includes('cryo') || id.includes('chrono');
        const glowCol = isCryo ? 0x67e8f9 : (id.includes('railgun') ? 0xfacc15 : ((id.includes('plasma') || id.includes('alien')) ? 0x39ff14 : 0x38bdf8));
        const glowMat = new THREE.MeshStandardMaterial({ color: glowCol, emissive: glowCol, emissiveIntensity: 1.6 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, id.includes('caster') ? 0.92 : 0.72), metalDark);
        g.add(body);
        if (!id.includes('pistol')) {
            const stock = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.20, 0.38), woodMat);
            stock.position.set(0, -0.05, 0.48);
            g.add(stock);
        } else {
            const grip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.26, 0.12), metalLight);
            grip.position.set(0, -0.18, 0.22);
            grip.rotation.x = 0.22;
            g.add(grip);
        }
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.56, 8), metalLight);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.03, -0.58);
        g.add(barrel);
        for (const zOff of [-0.42, -0.60, -0.76]) {
            const coil = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 12), glowMat);
            coil.position.set(0, 0.03, zOff);
            g.add(coil);
        }
        const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 8), glowMat);
        cell.position.set(0, -0.18, -0.05);
        g.add(cell);
        g.rotation.y = 0.55;
    } else {
        const isPistol = id.includes('pistol') || id.includes('revolver') || id.includes('10mm') || id.includes('44') || id.includes('warden');
        const isShotgun = id.includes('shotgun');
        const bodyLen = isPistol ? 0.46 : 0.78;
        const barrelLen = isPistol ? 0.34 : 0.68;
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.17, bodyLen), metalDark);
        g.add(body);
        const grip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.28, 0.13), woodMat);
        grip.position.set(0, -0.19, bodyLen * 0.25);
        grip.rotation.x = 0.22;
        g.add(grip);
        if (!isPistol) {
            const stock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.38), woodMat);
            stock.position.set(0, -0.04, bodyLen / 2 + 0.16);
            g.add(stock);
            if (id.includes('sniper') || id.includes('marksman')) {
                const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.36, 8), metalLight);
                scope.rotation.x = Math.PI / 2;
                scope.position.set(0, 0.15, -0.05);
                g.add(scope);
            }
        }
        if (isShotgun && !id.includes('combat') && !id.includes('riot')) {
            for (const bx of [-0.038, 0.038]) {
                const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, barrelLen, 8), metalLight);
                brl.rotation.x = Math.PI / 2;
                brl.position.set(bx, 0.03, -(bodyLen / 2 + barrelLen / 2 - 0.04));
                g.add(brl);
            }
        } else {
            const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, barrelLen, 8), metalLight);
            barrel.rotation.x = Math.PI / 2;
            barrel.position.set(0, 0.03, -(bodyLen / 2 + barrelLen / 2 - 0.04));
            g.add(barrel);
            if (id.includes('warden')) {
                const supp = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.30, 10), metalDark);
                supp.rotation.x = Math.PI / 2;
                supp.position.set(0, 0.03, -(bodyLen / 2 + barrelLen + 0.08));
                g.add(supp);
            }
        }
        if (id.includes('riot_shotgun')) {
            const drumMag = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12), metalDark);
            drumMag.rotation.x = Math.PI / 2;
            drumMag.position.set(0, -0.14, -0.08);
            g.add(drumMag);
        } else {
            const mag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.11), metalLight);
            mag.position.set(0, -0.18, -0.08);
            mag.rotation.x = -0.15;
            g.add(mag);
        }
        g.rotation.y = 0.55;
    }

    if (upg > 0 || modCount > 0) {
        const badge = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.02, 6, 16),
            new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.5 })
        );
        badge.position.set(0, 0.24, 0);
        g.add(badge);
    }
    return g;
}

function buildArmorOrGearMesh(itemDef, invItem, accentCol) {
    const g = new THREE.Group();
    const type = String(itemDef?.type || '');
    const id = String(invItem?.id || itemDef?.id || '').toLowerCase();
    const isPower = id.includes('power');
    const isCombat = id.includes('combat');
    const isSynth = id.includes('synth');
    const isHazmat = id.includes('hazmat');
    const isVaultOfficer = id.includes('vault_officer');
    const isChronoVisor = id.includes('chrono_visor');
    const isRanger = id.includes('ranger') || id.includes('arroyo') || id.includes('tundra');
    const mainCol = isPower ? 0x94a3b8
        : (isChronoVisor ? 0x0f172a
        : (isVaultOfficer ? 0x1e3a8a
        : (isSynth ? 0xe2e8f0
        : (isHazmat ? 0xeab308
        : (isCombat ? 0x3f6212
        : (isRanger ? 0x713f12
        : (id.includes('vault') ? 0x2563eb : 0x78350f)))))));
    const mat = new THREE.MeshStandardMaterial({ color: mainCol, metalness: (isPower || isSynth) ? 0.52 : 0.2, roughness: isPower ? 0.4 : 0.72, flatShading: true });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.5, flatShading: true });
    const glowMat = new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.3 });

    if (type === 'head') {
        if (id.includes('mask') || id.includes('gas')) {
            const mask = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), trimMat);
            g.add(mask);
            for (const sx of [-0.14, 0.14]) {
                const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 8), glowMat);
                eye.rotation.x = Math.PI / 2;
                eye.position.set(sx, 0.06, -0.28);
                g.add(eye);
            }
            const filter = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.16, 8), mat);
            filter.rotation.x = Math.PI / 2;
            filter.position.set(0, -0.14, -0.30);
            g.add(filter);
        } else if (id.includes('cap_baseball') || id.includes('cap')) {
            const crown = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.75, flatShading: true }));
            g.add(crown);
            const brim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.30), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65 }));
            brim.position.set(0, 0.02, -0.34);
            g.add(brim);
        } else if (id.includes('mining')) {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, flatShading: true }));
            g.add(dome);
            const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 0.14, 10), new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 1.8 }));
            lamp.rotation.x = Math.PI / 2;
            lamp.position.set(0, 0.18, -0.34);
            g.add(lamp);
        } else if (isRanger) {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), trimMat);
            g.add(dome);
            for (const sx of [-0.12, 0.12]) {
                const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.08, 8), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.5 }));
                eye.rotation.x = Math.PI / 2;
                eye.position.set(sx, 0.05, -0.30);
                g.add(eye);
            }
            const resp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.16), mat);
            resp.position.set(0, -0.14, -0.30);
            g.add(resp);
        } else if (isChronoVisor) {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), trimMat);
            g.add(dome);
            const visor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.18), new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.7 }));
            visor.position.set(0, 0.04, -0.29);
            g.add(visor);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.025, 6, 18), new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x22d3ee, emissiveIntensity: 1.4 }));
            ring.rotation.x = Math.PI / 2;
            ring.position.y = 0.14;
            g.add(ring);
        } else {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8), mat);
            g.add(dome);
            const visor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.16), glowMat);
            visor.position.set(0, 0.03, -0.28);
            g.add(visor);
            if (id.includes('raider')) {
                for (const sx of [-0.22, 0, 0.22]) {
                    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.20, 5), trimMat);
                    spike.position.set(sx, 0.40, 0);
                    g.add(spike);
                }
            }
        }
    } else if (type === 'body') {
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.30, 0.68, 8), mat);
        g.add(torso);
        if (isRanger) {
            const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.40, 0.34, 8), mat);
            skirt.position.y = -0.38;
            g.add(skirt);
        }
        if (isHazmat) {
            const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.42, 8), trimMat);
            tank.position.set(0, 0.04, 0.30);
            g.add(tank);
        }
        for (const sx of [-0.42, 0.42]) {
            const pad = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 0.28), (isPower || isSynth) ? mat : trimMat);
            pad.position.set(sx, 0.22, 0);
            g.add(pad);
        }
        const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), glowMat);
        crest.position.set(0, 0.12, -0.32);
        g.add(crest);
    } else if (type === 'back') {
        if (id.includes('frame')) {
            // Tier 0: Offenes Aluminium-/Rohr-Tragegestell mit Querstreben & Spanngurt
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.35, flatShading: true });
            for (const sx of [-0.22, 0.22]) {
                const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.68, 8), frameMat);
                rail.position.set(sx, 0.02, 0.06);
                g.add(rail);
            }
            for (const sy of [-0.24, 0.02, 0.28]) {
                const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.48, 8), frameMat);
                bar.rotation.z = Math.PI / 2;
                bar.position.set(0, sy, 0.06);
                g.add(bar);
            }
            const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.28), trimMat);
            shelf.position.set(0, -0.26, -0.06);
            g.add(shelf);
            const strap = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.05), glowMat);
            strap.position.set(0, 0.06, -0.02);
            g.add(strap);
        } else if (id.includes('expedition')) {
            // Tier 4: Großer Endgame-Expeditions-Rucksack mit Solar-Kern, Funkantenne & Schlafrolle
            const expMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.35, roughness: 0.55, flatShading: true });
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.34), expMat);
            g.add(pack);
            for (const sx of [-0.34, 0.34]) {
                const sidePod = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.44, 8), trimMat);
                sidePod.position.set(sx, -0.04, 0);
                g.add(sidePod);
            }
            const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), glowMat);
            core.position.set(0, 0.08, -0.20);
            g.add(core);
            const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.42, 6), trimMat);
            antenna.position.set(0.24, 0.48, 0.08);
            g.add(antenna);
            const tip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 5), glowMat);
            tip.position.set(0.24, 0.70, 0.08);
            g.add(tip);
            const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.58, 8), glowMat);
            roll.rotation.z = Math.PI / 2;
            roll.position.set(0, 0.39, 0);
            g.add(roll);
        } else if (id.includes('cargo')) {
            // Tier 3 Lastesel: Breiter Doppel-Pack-Rucksack mit Seitenkisten
            const cargoMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.78, flatShading: true });
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.64, 0.36), cargoMat);
            g.add(pack);
            for (const sx of [-0.36, 0.36]) {
                const crate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.40, 0.28), trimMat);
                crate.position.set(sx, -0.06, -0.02);
                g.add(crate);
            }
            const topBag = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.64, 8), glowMat);
            topBag.rotation.z = Math.PI / 2;
            topBag.position.set(0, 0.38, 0);
            g.add(topBag);
        } else if (id.includes('military')) {
            // Tier 3 Taktik: Olivgrüner Militär-Rucksack mit Molle-Taschen & Feldflasche
            const milMat = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.68, flatShading: true });
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.32), milMat);
            g.add(pack);
            for (const sy of [-0.14, 0.12]) {
                const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.12), trimMat);
                pouch.position.set(0, sy, -0.20);
                g.add(pouch);
            }
            const canteen = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 8), glowMat);
            canteen.position.set(-0.31, -0.10, 0);
            g.add(canteen);
        } else if (id.includes('metal')) {
            // Tier 2 Verstärkt: Leder-Rucksack mit verschraubten Stahlplatten
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.62, 0.30), mat);
            g.add(pack);
            const steelPlate = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.44, 0.08),
                new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.35, flatShading: true })
            );
            steelPlate.position.set(0, 0.04, -0.17);
            g.add(steelPlate);
            const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.06), glowMat);
            clasp.position.set(0, 0.12, -0.21);
            g.add(clasp);
        } else {
            // Tier 1 Standard: Leder-Feldrucksack mit Schlafrolle
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.60, 0.28), mat);
            g.add(pack);
            const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.12), trimMat);
            pocket.position.set(0, -0.12, -0.17);
            g.add(pocket);
            const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.54, 8), glowMat);
            roll.rotation.z = Math.PI / 2;
            roll.position.set(0, 0.35, 0);
            g.add(roll);
        }
    } else if (type === 'feet') {
        for (const sx of [-0.20, 0.20]) {
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.38, 8), mat);
            shaft.position.set(sx, 0.06, 0.06);
            g.add(shaft);
            const sole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.42), trimMat);
            sole.position.set(sx, -0.16, -0.04);
            g.add(sole);
        }
    } else {
        for (const sx of [-0.22, 0.22]) {
            const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.48, 7), mat);
            plate.position.set(sx, 0, 0);
            g.add(plate);
            const band = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.025, 6, 12), trimMat);
            band.rotation.x = Math.PI / 2;
            band.position.set(sx, 0.10, 0);
            g.add(band);
        }
    }
    return g;
}

function buildSupplyOrMiscMesh(itemDef, invItem, accentCol) {
    const g = new THREE.Group();
    const id = String(invItem?.id || itemDef?.id || '').toLowerCase();
    const type = String(itemDef?.type || '');

    const isFood = Boolean(
        itemDef?.raw ||
        id.includes('cooked') ||
        id.includes('burnt') ||
        id.includes('steak') ||
        id.includes('meat') ||
        id.includes('stew') ||
        id.includes('cake') ||
        id.includes('roast') ||
        id.includes('ration')
    );

    if (id.includes('stealth_boy')) {
        // Stealth Boy: Handgelenk-Tarnfeld-Modul mit leuchtendem Tarnemitter
        const chassis = new THREE.Mesh(
            new THREE.BoxGeometry(0.46, 0.28, 0.34),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35, flatShading: true })
        );
        const emitter = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 12, 8),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x22d3ee, emissiveIntensity: 1.7, transparent: true, opacity: 0.85 })
        );
        emitter.position.y = 0.16;
        const cloakRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.28, 0.022, 6, 18),
            new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x22d3ee, emissiveIntensity: 1.4 })
        );
        cloakRing.rotation.x = Math.PI / 2;
        cloakRing.position.y = 0.18;
        g.add(chassis, emitter, cloakRing);
        return g;
    }

    if (id.includes('stimpack') || id.includes('radaway') || id.includes('radx') || (type === 'consumable' && !id.includes('cola') && !id.includes('water') && !id.includes('quantum') && !isFood)) {
        if (id.includes('radaway')) {
            // Infusionsbeutel mit Schlauch & Strahlen-Emblem
            const bag = new THREE.Mesh(
                new THREE.BoxGeometry(0.42, 0.56, 0.14),
                new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.35, flatShading: true })
            );
            bag.position.y = 0.06;
            g.add(bag);
            const label = new THREE.Mesh(
                new THREE.BoxGeometry(0.28, 0.24, 0.16),
                new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
            );
            label.position.y = 0.08;
            g.add(label);
            const hook = new THREE.Mesh(
                new THREE.TorusGeometry(0.08, 0.018, 6, 12),
                new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 })
            );
            hook.position.y = 0.40;
            g.add(hook);
            const tube = new THREE.Mesh(
                new THREE.CylinderGeometry(0.025, 0.025, 0.34, 8),
                new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.4 })
            );
            tube.position.set(0.06, -0.34, 0);
            tube.rotation.z = 0.25;
            g.add(tube);
            return g;
        }
        if (id.includes('radx') || id.includes('buff')) {
            // Pillendose mit Schraubdeckel & Warnband
            const bottleCol = id.includes('rad') ? 0xf59e0b : 0x22d3ee;
            const bottle = new THREE.Mesh(
                new THREE.CylinderGeometry(0.20, 0.20, 0.50, 12),
                new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.35, roughness: 0.45, flatShading: true })
            );
            g.add(bottle);
            const band = new THREE.Mesh(
                new THREE.CylinderGeometry(0.21, 0.21, 0.22, 12),
                new THREE.MeshStandardMaterial({ color: bottleCol, emissive: bottleCol, emissiveIntensity: 0.8 })
            );
            g.add(band);
            const cap = new THREE.Mesh(
                new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
            );
            cap.position.y = 0.31;
            g.add(cap);
            return g;
        }
        if (id.includes('jet')) {
            // Inhalator mit Druckampulle
            const nozzle = new THREE.Mesh(
                new THREE.BoxGeometry(0.18, 0.36, 0.18),
                new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45, flatShading: true })
            );
            nozzle.position.set(-0.08, -0.06, 0);
            g.add(nozzle);
            const mouth = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.14, 0.16),
                new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 })
            );
            mouth.position.set(0.08, -0.17, 0);
            g.add(mouth);
            const canister = new THREE.Mesh(
                new THREE.CylinderGeometry(0.08, 0.08, 0.40, 10),
                new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.9, metalness: 0.5 })
            );
            canister.position.set(-0.08, 0.24, 0);
            g.add(canister);
            return g;
        }
        // Stimpack: Injektor mit Glasampulle, Messingring, Manometer & Nadel
        const liqCol = id.includes('super') ? 0xf97316 : 0xef4444;
        const tube = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.52, 12),
            new THREE.MeshStandardMaterial({ color: liqCol, emissive: liqCol, emissiveIntensity: 0.95, flatShading: true })
        );
        g.add(tube);
        const frame = new THREE.Mesh(
            new THREE.CylinderGeometry(0.165, 0.165, 0.10, 12),
            new THREE.MeshStandardMaterial({ color: 0xca8a04, metalness: 0.72, roughness: 0.3 })
        );
        frame.position.y = 0.26;
        g.add(frame);
        const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.14, 0.12, 12),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.65, roughness: 0.3 })
        );
        cap.position.y = 0.36;
        g.add(cap);
        const gauge = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, 0.05, 10),
            new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0x39ff14, emissiveIntensity: 0.55 })
        );
        gauge.rotation.x = Math.PI / 2;
        gauge.position.set(0.15, 0.16, 0.04);
        g.add(gauge);
        const needle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.018, 0.012, 0.34, 6),
            new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
        );
        needle.position.y = -0.40;
        g.add(needle);
        g.rotation.z = -0.35;
        return g;
    }

    if (id.includes('cola') || id.includes('water') || id.includes('quantum')) {
        const isQuantum = id.includes('quantum');
        const isCherry = id.includes('cherry');
        const isQuartz = id.includes('quartz');
        const isBoost = id.includes('boost');
        const isDirtyWater = id.includes('dirty');
        const col = isQuantum ? 0x38bdf8 : (isCherry ? 0xf43f5e : (isQuartz ? 0xe2e8f0 : (isBoost ? 0xf59e0b : (isDirtyWater ? 0x84cc16 : (id.includes('water') ? 0x60a5fa : 0xdc2626)))));
        const emIntensity = (isQuantum || isQuartz) ? 1.4 : (isBoost ? 0.95 : 0.45);
        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.22, 0.55, 10),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: emIntensity, roughness: 0.25 })
        );
        g.add(body);
        const neck = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.16, 0.26, 10),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: emIntensity * 0.85, roughness: 0.25 })
        );
        neck.position.y = 0.38;
        g.add(neck);
        const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.09, 0.06, 10),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 })
        );
        cap.position.y = 0.52;
        g.add(cap);
        return g;
    }

    if (type === 'ammo') {
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.78, roughness: 0.28 });
        const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.25 });
        const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.32 });

        if (id === 'ammo_cell') {
            // Energiezelle: Rippencylinder, Ladestand-Balken & 2 Kupferelektroden oben
            const body = new THREE.Mesh(
                new THREE.CylinderGeometry(0.28, 0.28, 0.62, 16),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35, flatShading: true })
            );
            g.add(body);
            for (const ry of [-0.18, -0.02, 0.14]) {
                const fin = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.305, 0.305, 0.045, 16),
                    new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x22c55e, emissiveIntensity: 0.85 })
                );
                fin.position.y = ry;
                g.add(fin);
            }
            const meter = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.38, 0.06),
                new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x38bdf8, emissiveIntensity: 1.5 })
            );
            meter.position.set(0, 0, 0.28);
            g.add(meter);
            for (const ex of [-0.11, 0.11]) {
                const base = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 10), steelMat);
                base.position.set(ex, 0.34, 0);
                const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 8), copperMat);
                pin.position.set(ex, 0.42, 0);
                g.add(base, pin);
            }
            return g;
        }

        if (id === 'ammo_micro') {
            // Mikro-Zellen (Minigun-Munition): Industrietrommel + Gurtpatronen
            const drum = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.32, 0.34, 14),
                new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.35, flatShading: true })
            );
            drum.rotation.z = Math.PI / 2;
            drum.position.set(-0.08, 0, 0);
            g.add(drum);
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(0.24, 0.03, 8, 16),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.4 })
            );
            ring.rotation.y = Math.PI / 2;
            ring.position.set(0.10, 0, 0);
            g.add(ring);
            for (let i = 0; i < 4; i++) {
                const link = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8), brassMat);
                link.rotation.x = Math.PI / 2;
                link.position.set(0.24, -0.14 + i * 0.095, 0.08);
                const tip = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 8), copperMat);
                tip.rotation.x = Math.PI / 2;
                tip.position.set(0.24, -0.14 + i * 0.095, 0.24);
                g.add(link, tip);
            }
            return g;
        }

        if (id === 'ammo_shell') {
            // Schrotpatronen: 3 rote gerippte Hülsen mit Messingboden & gefaltetem Sternverschluss
            const redHullMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45, flatShading: true });
            const crimpMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.65, flatShading: true });
            const positions = [[-0.22, 0.04], [0.0, -0.05], [0.22, 0.04]];
            positions.forEach(([sx, sz], idx) => {
                const sh = new THREE.Group();
                const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 12), redHullMat);
                hull.position.y = 0.05;
                const brassBase = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.095, 0.16, 12), brassMat);
                brassBase.position.y = -0.22;
                const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.03, 12), brassMat);
                rim.position.y = -0.30;
                const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.05, 6), crimpMat);
                crimp.position.y = 0.28;
                sh.add(hull, brassBase, rim, crimp);
                sh.position.set(sx, idx === 1 ? 0.04 : 0, sz);
                sh.rotation.z = idx === 0 ? 0.07 : (idx === 2 ? -0.07 : 0);
                g.add(sh);
            });
            return g;
        }

        if (id === 'ammo_308') {
            // .308-Gewehrpatronen: 3 lange Flaschenhals-Hülsen + spitze Kupfergeschosse auf Ladestreifen
            const clip = new THREE.Mesh(
                new THREE.BoxGeometry(0.62, 0.08, 0.16),
                steelMat
            );
            clip.position.y = -0.30;
            g.add(clip);
            for (const sx of [-0.19, 0, 0.19]) {
                const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.072, 0.36, 10), brassMat);
                casing.position.set(sx, -0.08, 0);
                const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.08, 10), brassMat);
                shoulder.position.set(sx, 0.14, 0);
                const bullet = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.22, 10), copperMat);
                bullet.position.set(sx, 0.29, 0);
                g.add(casing, shoulder, bullet);
            }
            return g;
        }

        if (id === 'ammo_10mm') {
            // 10mm-Munition: Schlankes Taktik-Magazin + 3 saubere 10mm-Patronen daneben
            const mag = new THREE.Mesh(
                new THREE.BoxGeometry(0.24, 0.62, 0.14),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.32, flatShading: true })
            );
            mag.position.set(-0.18, -0.02, -0.04);
            mag.rotation.z = 0.12;
            g.add(mag);
            const floorplate = new THREE.Mesh(
                new THREE.BoxGeometry(0.27, 0.06, 0.17),
                steelMat
            );
            floorplate.position.set(-0.22, -0.32, -0.04);
            floorplate.rotation.z = 0.12;
            g.add(floorplate);
            for (const [sx, sy] of [[0.10, -0.04], [0.26, 0.04]]) {
                const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.30, 10), brassMat);
                casing.position.set(sx, sy - 0.06, 0.06);
                const tip = new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 8), copperMat);
                tip.scale.set(1, 1.35, 1);
                tip.position.set(sx, sy + 0.11, 0.06);
                g.add(casing, tip);
            }
            return g;
        }

        // Standard: Schrott-Munition (.38) — 3 handgefertigte, leicht verwitterte Patronen mit Rand & Blei-Kupfer-Kopf
        const scrapBrass = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.62, roughness: 0.45, flatShading: true });
        const leadMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.55, roughness: 0.42, flatShading: true });
        const strip = new THREE.Mesh(
            new THREE.BoxGeometry(0.62, 0.07, 0.18),
            new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85, flatShading: true })
        );
        strip.position.y = -0.28;
        g.add(strip);
        [[-0.20, 0.06], [0.0, -0.04], [0.20, -0.08]].forEach(([sx, rot]) => {
            const rnd = new THREE.Group();
            const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.03, 10), scrapBrass);
            rim.position.y = -0.22;
            const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.34, 10), scrapBrass);
            casing.position.y = -0.04;
            const slug = new THREE.Mesh(new THREE.SphereGeometry(0.066, 10, 8), leadMat);
            slug.scale.set(1, 1.55, 1);
            slug.position.y = 0.17;
            rnd.add(rim, casing, slug);
            rnd.position.set(sx, 0, 0);
            rnd.rotation.z = rot;
            g.add(rnd);
        });
        return g;
    }

    if (type === 'weapon_mod' || type === 'armor_mod') {
        const metalMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.32, flatShading: true });
        const accentMat = new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.4 });
        if (type === 'weapon_mod') {
            // Zielfernrohr / Lauf-Mod-Baugruppe
            const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.66, 12), metalMat);
            tube.rotation.z = Math.PI / 2;
            const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.14, 12), metalMat);
            lens.rotation.z = Math.PI / 2;
            lens.position.x = 0.34;
            const glass = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), accentMat);
            glass.rotation.y = Math.PI / 2;
            glass.position.x = 0.415;
            const mount = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.14), metalMat);
            mount.position.y = -0.14;
            g.add(tube, lens, glass, mount);
        } else {
            // Rüstungs-Mod: Gepanzerte Servo-Platte mit Energiekern
            const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.14), metalMat);
            plate.rotation.z = Math.PI / 4;
            const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), accentMat);
            core.position.z = 0.10;
            g.add(plate, core);
        }
        return g;
    }

    if (type === 'blueprint' || id.startsWith('bp_')) {
        // Gerollter Vault-Tec Bauplan mit Leuchtband
        const roll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.15, 0.72, 12),
            new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x1e40af, emissiveIntensity: 0.45, roughness: 0.55, flatShading: true })
        );
        roll.rotation.z = 0.65;
        const band = new THREE.Mesh(
            new THREE.CylinderGeometry(0.165, 0.165, 0.10, 12),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.4 })
        );
        band.rotation.z = 0.65;
        g.add(roll, band);
        return g;
    }

    if (id.includes('bobby') || id.includes('lockpick')) {
        const pinMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
        const pin1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.035, 0.035), pinMat);
        pin1.position.set(0, 0.06, 0);
        pin1.rotation.z = 0.18;
        const pin2 = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.035, 0.035), pinMat);
        pin2.position.set(0.02, -0.08, 0.04);
        pin2.rotation.z = -0.14;
        const hook = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.04), pinMat);
        hook.position.set(0.26, 0.05, 0);
        g.add(pin1, pin2, hook);
        return g;
    }

    if (id.includes('camp_kit') || type === 'tool') {
        // Kompakter Lager-Bausatz: Zeltrolle + Laterne
        const roll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.64, 10),
            new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8, flatShading: true })
        );
        roll.rotation.z = Math.PI / 2;
        roll.position.y = -0.05;
        const strap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.19, 0.19, 0.07, 10),
            new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 })
        );
        strap.rotation.z = Math.PI / 2;
        strap.position.set(-0.14, -0.05, 0);
        const strap2 = strap.clone();
        strap2.position.x = 0.14;
        const lantern = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.11, 0),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.6 })
        );
        lantern.position.set(0, 0.24, 0.10);
        g.add(roll, strap, strap2, lantern);
        return g;
    }

    if (id.includes('fusion') || id.includes('nuclear')) {
        // Leuchtender Fusionskern / Nuklearmaterial
        const core = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.24, 0.56, 12),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.55, roughness: 0.35, flatShading: true })
        );
        const glow = new THREE.Mesh(
            new THREE.CylinderGeometry(0.26, 0.26, 0.22, 12),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.7 })
        );
        g.add(core, glow);
        return g;
    }

    if (id.includes('circuit') || id.includes('sensor') || id.includes('chip')) {
        // Platine mit prozeduraler Leiterbahn-Textur & Goldkontakten
        const isGold = id.includes('gold');
        const pcbTex = createCircuitBoardTexture(isGold);
        const pcb = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.42, 0.06),
            new THREE.MeshStandardMaterial({
                color: pcbTex ? 0xffffff : (isGold ? 0x0f172a : 0x15803d),
                map: pcbTex,
                roughness: 0.42,
                metalness: isGold ? 0.4 : 0.15,
                flatShading: true
            })
        );
        const chip = new THREE.Mesh(
            new THREE.BoxGeometry(0.20, 0.20, 0.10),
            new THREE.MeshStandardMaterial({ color: isGold ? 0xfacc15 : 0x0f172a, metalness: isGold ? 0.75 : 0.2, roughness: 0.32 })
        );
        const ledCol = isGold ? 0xfacc15 : 0x22d3ee;
        const led = new THREE.Mesh(
            new THREE.SphereGeometry(0.05, 8, 8),
            new THREE.MeshStandardMaterial({ color: ledCol, emissive: ledCol, emissiveIntensity: 1.8 })
        );
        led.position.set(0.18, 0.12, 0.05);
        g.add(pcb, chip, led);
        return g;
    }

    if (id.includes('ultracite')) {
        // Violett-leuchtendes Ultracit-Kristallcluster
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, flatShading: true });
        const cryMat = new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x22c55e, emissiveIntensity: 1.5, roughness: 0.22 });
        const base = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 0), rockMat);
        base.scale.set(1.2, 0.65, 1.1);
        base.position.y = -0.14;
        g.add(base);
        for (const [cx, cz, h, rx, rz] of [[0, 0, 0.48, 0.08, -0.05], [-0.14, 0.08, 0.34, 0.22, 0.28], [0.15, -0.06, 0.36, -0.24, -0.25]]) {
            const shard = new THREE.Mesh(new THREE.ConeGeometry(0.085, h, 5), cryMat);
            shard.position.set(cx, 0.06, cz);
            shard.rotation.set(rx, 0, rz);
            g.add(shard);
        }
        return g;
    }

    if (id.includes('legendary_part')) {
        // Legendäres Modul: Schwebender gold-cyan Reaktorwürfel
        const core = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.26, 0),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 1.5, metalness: 0.65, roughness: 0.2 })
        );
        const halo = new THREE.Mesh(
            new THREE.TorusGeometry(0.36, 0.03, 6, 18),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x22d3ee, emissiveIntensity: 1.7 })
        );
        halo.rotation.x = Math.PI / 3;
        g.add(core, halo);
        return g;
    }

    if (id.includes('deathclaw_hand')) {
        // Trophäen-Klaue mit 3 gebogenen Hörnern
        const palm = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.22, 0.26),
            new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.72, flatShading: true })
        );
        palm.position.z = 0.14;
        g.add(palm);
        const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45, flatShading: true });
        for (const cx of [-0.11, 0, 0.11]) {
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.56, 5), hornMat);
            claw.rotation.x = -Math.PI / 2.2;
            claw.position.set(cx, 0.02, -0.20);
            g.add(claw);
        }
        return g;
    }

    if (id.includes('bone')) {
        // Knochen mit Gelenkköpfen
        const boneMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7, flatShading: true });
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.54, 8), boneMat);
        shaft.rotation.z = Math.PI / 2.6;
        g.add(shaft);
        for (const [bx, by] of [[-0.24, -0.10], [-0.26, -0.18], [0.24, 0.10], [0.26, 0.18]]) {
            const knob = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), boneMat);
            knob.position.set(bx, by, 0);
            g.add(knob);
        }
        return g;
    }

    if (id.includes('gunpowder')) {
        // Schießpulver-Fass mit Warnschraffur
        const hazTex = createHazardStripeTexture();
        const keg = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.24, 0.52, 12),
            new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.65, flatShading: true })
        );
        const stripe = new THREE.Mesh(
            new THREE.CylinderGeometry(0.25, 0.25, 0.14, 12),
            new THREE.MeshStandardMaterial({ color: hazTex ? 0xffffff : 0xfacc15, map: hazTex, roughness: 0.5 })
        );
        g.add(keg, stripe);
        return g;
    }

    if (id.includes('duct_tape')) {
        const tape = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.28, 0.18, 16),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.3, roughness: 0.45 })
        );
        tape.rotation.x = Math.PI / 2.6;
        const core = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.19, 14),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 })
        );
        core.rotation.x = Math.PI / 2.6;
        g.add(tape, core);
        return g;
    }

    if (id.includes('cloth') || id.includes('leather') || id.includes('hide') || id.includes('ballistic_fiber')) {
        const rollCol = id.includes('ballistic') ? 0x1e293b : (id.includes('cloth') ? 0xd6d3d1 : (id.includes('hide') ? 0x5c2d16 : 0x78350f));
        const roll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.58, 12),
            new THREE.MeshStandardMaterial({ color: rollCol, roughness: 0.85, flatShading: true })
        );
        roll.rotation.z = Math.PI / 2;
        const tie = new THREE.Mesh(
            new THREE.CylinderGeometry(0.19, 0.19, 0.06, 12),
            new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.6 })
        );
        tie.rotation.z = Math.PI / 2;
        g.add(roll, tie);
        return g;
    }

    if (id.includes('titanium') || id.includes('aluminum') || id.includes('copper') || id.includes('ceramic')) {
        const barCol = id.includes('copper') ? 0xd97706 : (id.includes('ceramic') ? 0xe2e8f0 : (id.includes('titanium') ? 0x94a3b8 : 0xcbd5e1));
        const barMat = new THREE.MeshStandardMaterial({ color: barCol, metalness: id.includes('ceramic') ? 0.15 : 0.78, roughness: 0.28, flatShading: true });
        for (const [bx, by, bz] of [[-0.14, -0.08, 0], [0.14, -0.08, 0], [0, 0.08, 0]]) {
            const ingot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.44), barMat);
            ingot.position.set(bx, by, bz);
            g.add(ingot);
        }
        return g;
    }

    if (id.includes('gear') || id.includes('spring') || id.includes('screw')) {
        const metal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.28, flatShading: true });
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.12, 8), metal);
        wheel.rotation.x = Math.PI / 2;
        const hub = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 6, 12), metal);
        g.add(wheel, hub);
        return g;
    }

    if (id.includes('acid') || id.includes('oil') || id.includes('adhesive')) {
        const liqCol = id.includes('acid') ? 0x84cc16 : (id.includes('oil') ? 0x1e293b : 0xe2e8f0);
        const flask = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.24, 0.50, 12),
            new THREE.MeshStandardMaterial({ color: liqCol, emissive: id.includes('acid') ? 0x65a30d : 0x000000, emissiveIntensity: 0.9, roughness: 0.25 })
        );
        const neck = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.11, 0.16, 10),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.3 })
        );
        neck.position.y = 0.30;
        g.add(flask, neck);
        return g;
    }

    if (type === 'grenade' || id.includes('grenade') || id.includes('mine')) {
        if (id.includes('emp')) {
            const core = new THREE.Mesh(
                new THREE.CylinderGeometry(0.18, 0.18, 0.46, 12),
                new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.32 })
            );
            const coil = new THREE.Mesh(
                new THREE.TorusGeometry(0.22, 0.036, 8, 16),
                new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x22d3ee, emissiveIntensity: 1.7 })
            );
            coil.rotation.x = Math.PI / 2;
            g.add(core, coil);
            return g;
        }
        if (id.includes('flash')) {
            const body = new THREE.Mesh(
                new THREE.CylinderGeometry(0.16, 0.16, 0.48, 12),
                new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.45, roughness: 0.35 })
            );
            const band = new THREE.Mesh(
                new THREE.CylinderGeometry(0.17, 0.17, 0.14, 12),
                new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 1.2 })
            );
            g.add(body, band);
            return g;
        }
        const sphere = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.28, 1),
            new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.6, flatShading: true })
        );
        g.add(sphere);
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(0.09, 0.02, 6, 12),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.8, roughness: 0.2 })
        );
        ring.position.set(0.14, 0.28, 0);
        g.add(ring);
        return g;
    }

    if (isFood) {
        const plate = new THREE.Mesh(
            new THREE.CylinderGeometry(0.44, 0.36, 0.08, 12),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, roughness: 0.4 })
        );
        plate.position.y = -0.18;
        g.add(plate);

        if (id.includes('burnt')) {
            // Verschmortes Gericht: dunkle Holzkohle-Stücke + glühende Glut
            const charMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.95, flatShading: true });
            const emberMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.5 });
            for (const [cx, cz, s] of [[-0.10, 0.04, 0.18], [0.12, -0.05, 0.15], [0.0, 0.10, 0.13]]) {
                const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), charMat);
                chunk.position.set(cx, -0.05, cz);
                g.add(chunk);
            }
            const ember = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), emberMat);
            ember.position.set(0.03, 0.06, 0.02);
            g.add(ember);
            return g;
        }

        if (id.includes('cazador') || id.includes('nightstalker') || id.includes('gulper') || id.includes('stew')) {
            // Schmortopf / Suppenkessel mit kräftiger Brühe
            const bowl = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.22, 0.24, 12),
                new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.45, flatShading: true })
            );
            bowl.position.y = -0.03;
            g.add(bowl);
            const brothCol = id.includes('cazador') ? 0x22d3ee : (id.includes('gulper') ? 0x84cc16 : 0xd97706);
            const broth = new THREE.Mesh(
                new THREE.CylinderGeometry(0.28, 0.28, 0.04, 12),
                new THREE.MeshStandardMaterial({ color: brothCol, emissive: brothCol, emissiveIntensity: 0.75, roughness: 0.2 })
            );
            broth.position.y = 0.08;
            g.add(broth);
            return g;
        }

        if (id.includes('roach') || id.includes('fly') || id.includes('scorp')) {
            // Knusprig gegrillter Ödland-Spieß auf Metallstab
            const skewer = new THREE.Mesh(
                new THREE.CylinderGeometry(0.018, 0.018, 0.72, 6),
                new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
            );
            skewer.rotation.z = Math.PI / 2.3;
            skewer.position.y = 0.04;
            g.add(skewer);
            const meatCol = id.includes('scorp') ? 0xb45309 : 0x78350f;
            for (const sx of [-0.16, 0, 0.16]) {
                const bit = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(0.11, 0),
                    new THREE.MeshStandardMaterial({ color: meatCol, roughness: 0.72, flatShading: true })
                );
                bit.position.set(sx, 0.04 - sx * 0.22, 0);
                g.add(bit);
            }
            return g;
        }

        // Saftiges Steak / Deathclaw-Braten
        const isLegend = id.includes('deathclaw');
        const food = new THREE.Mesh(
            new THREE.DodecahedronGeometry(isLegend ? 0.30 : 0.26, 0),
            new THREE.MeshStandardMaterial({
                color: itemDef?.raw ? 0xb91c1c : (isLegend ? 0xb45309 : 0x92400e),
                emissive: isLegend ? 0x78350f : 0x000000,
                emissiveIntensity: isLegend ? 0.55 : 0,
                roughness: 0.78,
                flatShading: true
            })
        );
        food.scale.set(1.25, 0.62, 0.95);
        food.position.y = -0.02;
        g.add(food);
        if (!itemDef?.raw) {
            // Grillstreifen / Kräuter-Garnitur
            const herb = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.065, 0),
                new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x16a34a, emissiveIntensity: 0.6 })
            );
            herb.position.set(0.04, 0.14, 0.02);
            g.add(herb);
        }
        return g;
    }

    // Bauteil / Material-Barren (Fallback für Aluminium, Ballistische Faser, Knochen etc.)
    const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.50, 0.36, 0.42),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.52, roughness: 0.48, flatShading: true })
    );
    g.add(crate);
    const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.53, 0.09, 0.45),
        new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 0.85 })
    );
    g.add(band);
    return g;
}

export function buildCookingPotPreviewContent(root, cookMethod = 'grill') {
    disposeGroup(root);
    const method = String(cookMethod || 'grill').toLowerCase();
    const g = new THREE.Group();

    const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.76, 0.88, 0.14, 16),
        new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9, flatShading: true })
    );
    plinth.position.y = -0.52;
    g.add(plinth);

    const flameCol = method === 'chemistry' ? 0x39ff14 : 0xf97316;
    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.024, 8, 24),
        new THREE.MeshStandardMaterial({ color: flameCol, emissive: flameCol, emissiveIntensity: 1.6 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.43;
    g.add(ring);

    // 6er-Steinkreis + gekreuzte Holzscheite + 2-Schicht-Flamme
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.92, flatShading: true });
    for (let s = 0; s < 6; s++) {
        const a = (s * Math.PI * 2) / 6;
        const stn = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), stoneMat);
        stn.position.set(Math.cos(a) * 0.36, -0.40, Math.sin(a) * 0.36);
        g.add(stn);
    }
    const logMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true });
    for (let i = 0; i < 4; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.56, 6), logMat);
        log.rotation.z = Math.PI / 2;
        log.rotation.y = (i * Math.PI) / 4;
        log.position.y = -0.36;
        g.add(log);
    }

    const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.42, 6),
        new THREE.MeshStandardMaterial({ color: flameCol, emissive: flameCol, emissiveIntensity: 1.85, transparent: true, opacity: 0.88 })
    );
    flame.position.y = -0.14;
    const flameCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.11, 0),
        new THREE.MeshStandardMaterial({
            color: method === 'chemistry' ? 0xbef264 : 0xfef08a,
            emissive: method === 'chemistry' ? 0x84cc16 : 0xfacc15,
            emissiveIntensity: 2.1
        })
    );
    flameCore.position.y = -0.06;
    flame.add(flameCore);
    g.add(flame);

    const ironMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.38, flatShading: true });

    if (method === 'chemistry') {
        const stand = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.32, 0.07, 12),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.3 })
        );
        stand.position.y = 0.06;
        g.add(stand);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 6), ironMat);
        rod.position.set(-0.24, 0.34, 0);
        g.add(rod);
        const flaskMain = new THREE.Mesh(
            new THREE.SphereGeometry(0.22, 12, 10),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.15, roughness: 0.18, transparent: true, opacity: 0.9 })
        );
        flaskMain.position.set(0, 0.28, 0);
        const neck = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.08, 0.18, 8),
            new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.2, transparent: true, opacity: 0.75 })
        );
        neck.position.set(0, 0.50, 0);
        const sideFlask = new THREE.Mesh(
            new THREE.ConeGeometry(0.14, 0.26, 8),
            new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x39ff14, emissiveIntensity: 1.25, roughness: 0.2 })
        );
        sideFlask.position.set(0.28, 0.22, 0.08);
        const tube = new THREE.Mesh(
            new THREE.TorusGeometry(0.16, 0.018, 6, 12, Math.PI),
            new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x22c55e, emissiveIntensity: 0.8 })
        );
        tube.position.set(0.14, 0.54, 0.04);
        g.add(flaskMain, neck, sideFlask, tube);
    } else if (method === 'kettle' || method === 'smoker') {
        for (let t = 0; t < 3; t++) {
            const a = (t * Math.PI * 2) / 3;
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.62, 5), ironMat);
            leg.position.set(Math.cos(a) * 0.36, -0.08, Math.sin(a) * 0.36);
            leg.rotation.set(Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22);
            g.add(leg);
        }
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.28, 0.36, 12),
            ironMat
        );
        pot.position.y = 0.22;
        g.add(pot);
        for (const sx of [-1, 1]) {
            const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 5, 10, Math.PI), ironMat);
            handle.position.set(sx * 0.34, 0.26, 0);
            handle.rotation.z = sx * -Math.PI / 2;
            g.add(handle);
        }
        const lid = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.37, 0.12, 12),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35 })
        );
        lid.position.y = 0.44;
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 }));
        knob.position.y = 0.54;
        g.add(lid, knob);
    } else {
        // Dreibein-Grillrost + gegrilltes Steak mit Bratstreifen
        for (let t = 0; t < 3; t++) {
            const a = (t * Math.PI * 2) / 3;
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.56, 5), ironMat);
            leg.position.set(Math.cos(a) * 0.40, -0.14, Math.sin(a) * 0.40);
            leg.rotation.set(Math.sin(a) * 0.15, 0, -Math.cos(a) * 0.15);
            g.add(leg);
        }
        const grate = new THREE.Mesh(
            new THREE.CylinderGeometry(0.46, 0.46, 0.036, 14),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
        );
        grate.position.y = 0.08;
        g.add(grate);
        for (const gz of [-0.20, -0.07, 0.07, 0.20]) {
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.022, 0.024), ironMat);
            bar.position.set(0, 0.105, gz);
            g.add(bar);
        }
        const steak = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.22, 0),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, flatShading: true })
        );
        steak.scale.set(1.28, 0.50, 0.92);
        steak.position.y = 0.19;
        const searMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
        for (const sx of [-0.09, 0.04]) {
            const sear = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.24), searMat);
            sear.position.set(sx, 0.26, 0);
            sear.rotation.y = 0.35;
            g.add(sear);
        }
        g.add(steak);
    }

    root.add(g);
    return { kind: 'cooking', itemMesh: g, flame };
}

export function buildItemPreviewContent(root, itemDef, invItem = null) {
    disposeGroup(root);
    const accentCol = resolveRarityColor(itemDef, invItem);

    const turntable = new THREE.Group();
    root.add(turntable);

    const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.80, 0.13, 18),
        new THREE.MeshStandardMaterial({ color: 0x071a0c, roughness: 0.7, metalness: 0.3, flatShading: true })
    );
    plinth.position.y = -0.54;
    turntable.add(plinth);

    const scanRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.022, 8, 28),
        new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.6 })
    );
    scanRing.rotation.x = Math.PI / 2;
    scanRing.position.y = -0.46;
    turntable.add(scanRing);

    const t = String(itemDef?.type || '');
    let itemMesh;
    if (t === 'weapon') {
        itemMesh = buildWeaponMesh(itemDef, invItem, accentCol);
    } else if (['head', 'body', 'arms', 'legs', 'feet', 'back'].includes(t)) {
        itemMesh = buildArmorOrGearMesh(itemDef, invItem, accentCol);
    } else {
        itemMesh = buildSupplyOrMiscMesh(itemDef, invItem, accentCol);
    }
    itemMesh.position.y = 0.08;
    if (itemDef?.id) {
        tryAttachOptionalGlb(`item:${itemDef.id}`, itemMesh, { targetHeight: 0.92, baseY: -0.34 });
    }
    turntable.add(itemMesh);

    return {
        kind: 'item',
        turntable,
        itemMesh,
        scanRing
    };
}

export function buildCaravanPreviewContent(root) {
    disposeGroup(root);
    const g = new THREE.Group();

    const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(1.18, 1.32, 0.16, 16),
        new THREE.MeshStandardMaterial({ color: 0x4b3a26, roughness: 0.92, flatShading: true })
    );
    plinth.position.y = -0.45;
    g.add(plinth);

    const trailRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.14, 0.024, 8, 28),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 1.35 })
    );
    trailRing.rotation.x = Math.PI / 2;
    trailRing.position.y = -0.35;
    g.add(trailRing);

    const cart = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.38, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
    );
    cart.position.set(-0.34, -0.06, -0.14);
    g.add(cart);

    const tarp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.30, 0.30, 0.84, 6, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.9, flatShading: true })
    );
    tarp.rotation.z = Math.PI / 2;
    tarp.position.set(-0.34, 0.14, -0.14);
    g.add(tarp);

    for (const [wx, wz] of [[-0.64, 0.17], [-0.04, 0.17], [-0.64, -0.45], [-0.04, -0.45]]) {
        const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.055, 10),
            new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 })
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, -0.21, wz);
        g.add(wheel);
    }

    // Deichsel + zweiköpfiges Zug-Brahmin mit Packtaschen
    const yoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.04, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 })
    );
    yoke.position.set(0.20, -0.12, -0.14);
    g.add(yoke);

    const brahmin = new THREE.Group();
    const hideMat = new THREE.MeshStandardMaterial({ color: 0x7c4a32, roughness: 0.88, flatShading: true });
    const packMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85, flatShading: true });
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.6, flatShading: true });
    const bBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.26), hideMat);
    bBody.position.set(0, 0.26, 0);
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), packMat);
    saddle.position.set(-0.02, 0.30, 0);
    brahmin.add(bBody, saddle);
    for (const [lx, lz] of [[-0.14, -0.09], [0.14, -0.09], [-0.14, 0.09], [0.14, 0.09]]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.06), hideMat);
        leg.position.set(lx, 0.09, lz);
        brahmin.add(leg);
    }
    for (const hz of [-0.09, 0.09]) {
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.11), hideMat);
        head.position.set(0.27, 0.30, hz);
        const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), hornMat);
        hornL.position.set(0.28, 0.38, hz - 0.04);
        const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 4), hornMat);
        hornR.position.set(0.28, 0.38, hz + 0.04);
        brahmin.add(head, hornL, hornR);
    }
    brahmin.position.set(0.48, -0.37, -0.14);
    brahmin.rotation.y = -0.22;
    g.add(brahmin);

    const lantern = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.085, 0),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.85 })
    );
    lantern.position.set(0.14, 0.22, 0.14);
    g.add(lantern);

    const trader = buildWandererGroup(0xd97706, 0x451a03);
    trader.position.set(0.24, -0.37, 0.38);
    trader.rotation.y = Math.PI - 0.35;
    trader.scale.setScalar(0.74);
    g.add(trader);
    tryAttachOptionalGlb('poi:caravan', g, { targetHeight: 1.25, baseY: -0.37 });

    root.add(g);
    return { kind: 'caravan', itemMesh: g };
}

export function buildWorldPoiPreviewContent(root, poiKind = 'chest') {
    disposeGroup(root);
    const kind = String(poiKind || 'chest').toLowerCase();
    const g = new THREE.Group();

    const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.1, 0.16, 14),
        new THREE.MeshStandardMaterial({ color: 0x16241b, roughness: 0.85, metalness: 0.2, flatShading: true })
    );
    plinth.position.y = -0.45;
    g.add(plinth);

    const ringCol = kind === 'water' ? 0x38bdf8 : (kind === 'terminal' ? 0x39ff14 : (kind === 'camp' ? 0xfb923c : 0xfacc15));
    const scanRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.028, 8, 24),
        new THREE.MeshStandardMaterial({ color: ringCol, emissive: ringCol, emissiveIntensity: 1.5 })
    );
    scanRing.rotation.x = Math.PI / 2;
    scanRing.position.y = -0.35;
    g.add(scanRing);

    let flameMesh = null;

    if (kind === 'terminal') {
        const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.58, roughness: 0.42, flatShading: true });
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.62, 0.44), metalMat);
        stand.position.y = -0.06;
        const deck = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.10, 0.32), metalMat);
        deck.position.set(0, 0.22, 0.22);
        deck.rotation.x = 0.28;
        const keys = new THREE.Mesh(
            new THREE.BoxGeometry(0.46, 0.04, 0.18),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
        );
        keys.position.set(0, 0.26, 0.24);
        keys.rotation.x = 0.28;
        const head = new THREE.Mesh(
            new THREE.BoxGeometry(0.58, 0.44, 0.46),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.45, flatShading: true })
        );
        head.position.set(0, 0.48, 0.02);
        const crtTex = createTerminalCrtTexture();
        const crt = new THREE.Mesh(
            new THREE.BoxGeometry(0.44, 0.29, 0.04),
            new THREE.MeshStandardMaterial({
                color: crtTex ? 0xffffff : 0x39ff14,
                map: crtTex || null,
                emissive: 0x39ff14,
                emissiveMap: crtTex || null,
                emissiveIntensity: 1.55
            })
        );
        crt.position.set(0, 0.48, 0.25);
        const led = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.04, 0.04),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.8 })
        );
        led.position.set(0.20, 0.28, 0.24);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.30, 6), metalMat);
        ant.position.set(-0.22, 0.84, -0.10);
        g.add(stand, deck, keys, head, crt, led, ant);
    } else if (kind === 'water') {
        const rim = new THREE.Mesh(
            new THREE.CylinderGeometry(0.46, 0.52, 0.34, 10),
            new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true })
        );
        rim.position.y = -0.20;
        const pool = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.36, 0.08, 12),
            new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.95, roughness: 0.22 })
        );
        pool.position.y = -0.06;
        const postMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true });
        for (const sx of [-1, 1]) {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.08), postMat);
            post.position.set(sx * 0.34, 0.16, 0);
            g.add(post);
        }
        const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.78, 6), postMat);
        axle.rotation.z = Math.PI / 2;
        axle.position.y = 0.28;
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 5), new THREE.MeshStandardMaterial({ color: 0xd6d3d1 }));
        rope.position.y = 0.14;
        const bucket = new THREE.Mesh(
            new THREE.CylinderGeometry(0.09, 0.07, 0.14, 8),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true })
        );
        bucket.position.y = 0.02;
        const cap = new THREE.Mesh(
            new THREE.ConeGeometry(0.58, 0.36, 4),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85, flatShading: true })
        );
        cap.rotation.y = Math.PI / 4;
        cap.position.y = 0.62;
        g.add(rim, pool, axle, rope, bucket, cap);
    } else if (kind === 'camp') {
        const tent = new THREE.Mesh(
            new THREE.ConeGeometry(0.56, 0.68, 4),
            new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88, flatShading: true })
        );
        tent.rotation.y = Math.PI / 4;
        tent.position.set(-0.22, -0.02, -0.14);
        const entry = new THREE.Mesh(
            new THREE.ConeGeometry(0.22, 0.40, 3),
            new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.95 })
        );
        entry.position.set(-0.22, -0.16, 0.12);
        const bedroll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.075, 0.075, 0.36, 7),
            new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 })
        );
        bedroll.rotation.z = Math.PI / 2;
        bedroll.position.set(-0.22, -0.30, 0.32);
        const crate = new THREE.Mesh(
            new THREE.BoxGeometry(0.28, 0.22, 0.22),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82, flatShading: true })
        );
        crate.position.set(-0.56, -0.26, 0.18);
        crate.rotation.y = 0.3;
        const fx = 0.36, fz = 0.22;
        const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.92, flatShading: true });
        for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI * 2) / 6;
            const stn = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), stoneMat);
            stn.position.set(fx + Math.cos(a) * 0.18, -0.33, fz + Math.sin(a) * 0.18);
            g.add(stn);
        }
        const flame = new THREE.Mesh(
            new THREE.ConeGeometry(0.14, 0.30, 6),
            new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 1.95, transparent: true, opacity: 0.9 })
        );
        flame.position.set(fx, -0.20, fz);
        const flameCore = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.075, 0),
            new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 2.15 })
        );
        flameCore.position.y = -0.04;
        flame.add(flameCore);
        flameMesh = flame;
        g.add(tent, entry, bedroll, crate, flame);
    } else if (kind === 'wanderer') {
        const fig = buildWandererGroup(0x0284c7, 0x1e293b);
        fig.position.set(-0.10, -0.37, 0);
        fig.rotation.y = Math.PI;
        fig.scale.setScalar(1.02);
        const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.035, 0.042, 0.72, 6),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.88 })
        );
        post.position.set(0.48, -0.01, -0.10);
        const sign = new THREE.Mesh(
            new THREE.BoxGeometry(0.30, 0.10, 0.04),
            new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 })
        );
        sign.position.set(0.54, 0.24, -0.10);
        sign.rotation.y = -0.3;
        g.add(fig, post, sign);
    } else {
        const box = new THREE.Mesh(
            new THREE.BoxGeometry(0.92, 0.48, 0.62),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.78, flatShading: true })
        );
        box.position.y = -0.12;
        const band = new THREE.Mesh(
            new THREE.BoxGeometry(0.96, 0.08, 0.66),
            new THREE.MeshStandardMaterial({ color: 0xca8a04, metalness: 0.7, roughness: 0.3 })
        );
        band.position.y = 0.05;
        const clasp = new THREE.Mesh(
            new THREE.BoxGeometry(0.16, 0.14, 0.06),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.75, roughness: 0.25 })
        );
        clasp.position.set(0, 0.03, 0.33);
        const lid = new THREE.Mesh(
            new THREE.BoxGeometry(0.94, 0.14, 0.64),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, flatShading: true })
        );
        lid.position.set(0, 0.26, -0.18);
        lid.rotation.x = -0.52;
        const capsStack = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, 0.10, 8),
            new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.5, roughness: 0.35 })
        );
        capsStack.position.set(-0.18, 0.14, 0.06);
        const bottle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.08, 0.22, 8),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0ea5e9, emissiveIntensity: 1.2 })
        );
        bottle.position.set(0.18, 0.18, 0.04);
        bottle.rotation.z = -0.25;
        const glow = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.13, 0),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 2.0 })
        );
        glow.position.y = 0.42;
        g.add(box, band, clasp, lid, capsStack, bottle, glow);
    }

    root.add(g);
    return { kind: `poi_${kind}`, itemMesh: g, scanRing, ...(flameMesh ? { flame: flameMesh } : {}) };
}
