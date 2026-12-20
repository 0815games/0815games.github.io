// Pip-Boy 3003 — Phase 1B: 3D-Charakter-Biometrie & Waffen-/Item-Vorschau
import * as THREE from 'three';
import { getArmorColors } from './palette.js';
import { buildPlayerGroup, buildCompanionGroup, buildWandererGroup } from './characters.js';
import { tryAttachOptionalGlb } from './asset_loader.js';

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
    const eq = st.equip || {};
    const armor = getArmorColors(st);
    const ringCol = armor.isPower ? 0x38bdf8 : 0x39ff14;

    const turntable = new THREE.Group();
    root.add(turntable);

    // Biometrie-Podest
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.32, 0.22, 16),
        new THREE.MeshStandardMaterial({ color: 0x0b1f10, roughness: 0.75, metalness: 0.25, flatShading: true })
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

    // Hauptfigur aus buildPlayerGroup (bringt bereits Helm/Gasmaske/Hut & detaillierte Waffe mit)
    const player = buildPlayerGroup(st);
    player.scale.setScalar(1.38);

    // Zusätzliche sichtbare Rüstungs- & Rucksack-Details pro Slot
    if (eq.arms) {
        const armCol = String(eq.arms.id || '').includes('power') ? 0x94a3b8 : 0x78350f;
        const armMat = new THREE.MeshStandardMaterial({ color: armCol, metalness: 0.35, roughness: 0.55, flatShading: true });
        for (const sx of [-0.24, 0.24]) {
            const guard = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.11), armMat);
            guard.position.set(sx, 0.45, 0);
            player.add(guard);
        }
    }

    if (eq.legs || eq.feet) {
        const padMat = new THREE.MeshStandardMaterial({
            color: eq.feet ? 0x334155 : 0x57534e,
            metalness: 0.3,
            roughness: 0.6,
            flatShading: true
        });
        for (const sx of [-0.09, 0.09]) {
            if (eq.legs) {
                const knee = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.14), padMat);
                knee.position.set(sx, 0.20, -0.02);
                player.add(knee);
            }
            if (eq.feet) {
                const boot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.19), padMat);
                boot.position.set(sx, 0.04, -0.03);
                player.add(boot);
            }
        }
    }

    if (eq.back) {
        const bpId = String(eq.back.id || '').toLowerCase();
        const isLarge = bpId.includes('expedition') || bpId.includes('vault') || bpId.includes('military') || bpId.includes('tactical');
        const roll = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.06, isLarge ? 0.34 : 0.24, 8),
            new THREE.MeshStandardMaterial({ color: isLarge ? 0x15803d : 0x92400e, roughness: 0.8, flatShading: true })
        );
        roll.rotation.z = Math.PI / 2;
        roll.position.set(0, 0.63, 0.21);
        player.add(roll);
    }

    turntable.add(player);

    // Aktiver Begleiter leicht versetzt daneben
    let companion = null;
    if (st.companion) {
        companion = buildCompanionGroup(st.companion);
        companion.scale.setScalar(1.15);
        companion.position.set(-0.62, 0, 0.28);
        companion.rotation.y = 0.25;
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

    const metalDark = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35, flatShading: true });
    const metalLight = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.3, flatShading: true });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c3f1c, roughness: 0.8, flatShading: true });
    const isEnergy = id.includes('laser') || id.includes('plasma') || id.includes('gauss') || id.includes('alien') || id.includes('tesla');
    const isHeavy = id.includes('minigun') || id.includes('launcher') || id.includes('flamer') || id.includes('fatman') || id.includes('gatling');
    const isMelee = !itemDef?.ammoType && (id.includes('knife') || id.includes('sword') || id.includes('machete') || id.includes('bat') || id.includes('hammer') || id.includes('sledge') || id.includes('club') || id.includes('blade') || id.includes('fist') || id.includes('ripper') || id.includes('spear') || !id.includes('gun') && !id.includes('pistol') && !id.includes('rifle') && !isEnergy);

    if (isMelee) {
        if (id.includes('hammer') || id.includes('sledge') || name.includes('hammer')) {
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
            const bat = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.035, 1.25, 10), woodMat);
            g.add(bat);
            const band = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 10), metalLight);
            band.position.y = 0.38;
            g.add(band);
        } else {
            const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.32, 8), woodMat);
            grip.position.y = -0.45;
            g.add(grip);
            const guard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.10), metalDark);
            guard.position.y = -0.27;
            g.add(guard);
            const bladeLen = (id.includes('sword') || id.includes('machete')) ? 0.96 : 0.62;
            const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, bladeLen, 0.03), metalLight);
            blade.position.y = -0.22 + bladeLen / 2;
            g.add(blade);
        }
        g.rotation.z = -0.42;
    } else if (isHeavy) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.85), metalDark);
        g.add(body);
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.32, 10), woodMat);
        drum.rotation.z = Math.PI / 2;
        drum.position.set(0, -0.22, 0.1);
        g.add(drum);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.88, 6), metalLight);
            brl.rotation.x = Math.PI / 2;
            brl.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, -0.78);
            g.add(brl);
        }
        g.rotation.y = 0.45;
    } else if (isEnergy) {
        const glowCol = (id.includes('plasma') || id.includes('alien')) ? 0x39ff14 : 0x38bdf8;
        const glowMat = new THREE.MeshStandardMaterial({ color: glowCol, emissive: glowCol, emissiveIntensity: 1.6 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.72), metalDark);
        g.add(body);
        const stock = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.20, 0.38), woodMat);
        stock.position.set(0, -0.05, 0.48);
        g.add(stock);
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
        const isPistol = id.includes('pistol') || id.includes('revolver') || id.includes('10mm') || id.includes('44');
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
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, barrelLen, 8), metalLight);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(0, 0.03, -(bodyLen / 2 + barrelLen / 2 - 0.04));
        g.add(barrel);
        const mag = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.11), metalLight);
        mag.position.set(0, -0.18, -0.08);
        mag.rotation.x = -0.15;
        g.add(mag);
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
    const mainCol = isPower ? 0x94a3b8 : (isCombat ? 0x3f6212 : (id.includes('vault') ? 0x2563eb : 0x78350f));
    const mat = new THREE.MeshStandardMaterial({ color: mainCol, metalness: isPower ? 0.55 : 0.2, roughness: isPower ? 0.4 : 0.72, flatShading: true });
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
        } else {
            const dome = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8), mat);
            g.add(dome);
            const visor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.16), glowMat);
            visor.position.set(0, 0.03, -0.28);
            g.add(visor);
        }
    } else if (type === 'body') {
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.30, 0.68, 8), mat);
        g.add(torso);
        for (const sx of [-0.42, 0.42]) {
            const pad = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 0.28), isPower ? mat : trimMat);
            pad.position.set(sx, 0.22, 0);
            g.add(pad);
        }
        const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), glowMat);
        crest.position.set(0, 0.12, -0.32);
        g.add(crest);
    } else if (type === 'back') {
        const pack = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.62, 0.30), mat);
        g.add(pack);
        const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.12), trimMat);
        pocket.position.set(0, -0.12, -0.18);
        g.add(pocket);
        const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.56, 8), glowMat);
        roll.rotation.z = Math.PI / 2;
        roll.position.set(0, 0.36, 0);
        g.add(roll);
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

    if (id.includes('stimpack') || id.includes('radaway') || id.includes('radx') || (type === 'consumable' && !id.includes('cola') && !id.includes('water') && !itemDef?.raw)) {
        const liqCol = id.includes('rad') ? 0xf59e0b : (id.includes('buff') || id.includes('jet') ? 0x22d3ee : 0xef4444);
        const tube = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.56, 10),
            new THREE.MeshStandardMaterial({ color: liqCol, emissive: liqCol, emissiveIntensity: 0.9, flatShading: true })
        );
        g.add(tube);
        const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.16, 0.10, 10),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.35 })
        );
        cap.position.y = 0.31;
        g.add(cap);
        const needle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.02, 0.34, 6),
            new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
        );
        needle.position.y = -0.42;
        g.add(needle);
        g.rotation.z = -0.35;
        return g;
    }

    if (id.includes('cola') || id.includes('water') || id.includes('quantum')) {
        const col = id.includes('quantum') ? 0x38bdf8 : (id.includes('water') ? 0x60a5fa : 0xdc2626);
        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.22, 0.55, 10),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: id.includes('quantum') ? 1.4 : 0.45, roughness: 0.25 })
        );
        g.add(body);
        const neck = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.16, 0.26, 10),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5, roughness: 0.25 })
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
        const box = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.34, 0.36),
            new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.7, flatShading: true })
        );
        box.position.y = -0.05;
        g.add(box);
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.75, roughness: 0.3 });
        for (const sx of [-0.14, 0, 0.14]) {
            const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.28, 8), brassMat);
            shell.position.set(sx, 0.24, 0.04);
            g.add(shell);
        }
        return g;
    }

    if (type === 'weapon_mod' || type === 'armor_mod') {
        const gear = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.32, 0.14, 8),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.35, flatShading: true })
        );
        gear.rotation.x = Math.PI / 2;
        g.add(gear);
        const core = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 8, 8),
            new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.5 })
        );
        g.add(core);
        return g;
    }

    if (type === 'grenade' || id.includes('grenade') || id.includes('mine')) {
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

    if (itemDef?.raw || id.includes('steak') || id.includes('meat') || id.includes('stew') || id.includes('cake') || id.includes('roast')) {
        const plate = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.36, 0.08, 12),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5, roughness: 0.4 })
        );
        plate.position.y = -0.18;
        g.add(plate);
        const food = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.26, 0),
            new THREE.MeshStandardMaterial({ color: itemDef?.raw ? 0xb91c1c : 0x92400e, roughness: 0.78, flatShading: true })
        );
        food.scale.set(1.25, 0.62, 0.95);
        food.position.y = -0.02;
        g.add(food);
        return g;
    }

    // Bauteil / Fusionskern / Vorratskiste (Fallback)
    const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.44, 0.44),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.55, flatShading: true })
    );
    g.add(crate);
    const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.10, 0.47),
        new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 0.8 })
    );
    g.add(band);
    return g;
}

export function buildItemPreviewContent(root, itemDef, invItem = null) {
    disposeGroup(root);
    const accentCol = resolveRarityColor(itemDef, invItem);

    const turntable = new THREE.Group();
    root.add(turntable);

    const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.88, 0.14, 16),
        new THREE.MeshStandardMaterial({ color: 0x071a0c, roughness: 0.7, metalness: 0.3, flatShading: true })
    );
    plinth.position.y = -0.58;
    turntable.add(plinth);

    const scanRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.022, 8, 24),
        new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 1.6 })
    );
    scanRing.rotation.x = Math.PI / 2;
    scanRing.position.y = -0.49;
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
        new THREE.CylinderGeometry(1.05, 1.2, 0.16, 14),
        new THREE.MeshStandardMaterial({ color: 0x4b3a26, roughness: 0.92, flatShading: true })
    );
    plinth.position.y = -0.45;
    g.add(plinth);

    const cart = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.44, 0.62),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85, flatShading: true })
    );
    cart.position.set(-0.22, -0.02, -0.15);
    g.add(cart);

    const tarp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.34, 0.92, 6, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.9, flatShading: true })
    );
    tarp.rotation.z = Math.PI / 2;
    tarp.position.set(-0.22, 0.20, -0.15);
    g.add(tarp);

    for (const [wx, wz] of [[-0.55, 0.19], [0.12, 0.19], [-0.55, -0.49], [0.12, -0.49]]) {
        const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.06, 10),
            new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.85 })
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, -0.19, wz);
        g.add(wheel);
    }

    const lantern = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.09, 0),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 1.8 })
    );
    lantern.position.set(0.32, 0.25, 0.14);
    g.add(lantern);

    const trader = buildWandererGroup(0xd97706, 0x451a03);
    trader.position.set(0.45, -0.37, 0.22);
    trader.rotation.y = -0.35;
    trader.scale.setScalar(0.75);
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

    if (kind === 'terminal') {
        const stand = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, 0.65, 0.42),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.45, flatShading: true })
        );
        stand.position.y = -0.05;
        const head = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.42, 0.44),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.45, flatShading: true })
        );
        head.position.set(0, 0.46, 0.02);
        const crt = new THREE.Mesh(
            new THREE.BoxGeometry(0.42, 0.28, 0.04),
            new THREE.MeshStandardMaterial({ color: 0x39ff14, emissive: 0x39ff14, emissiveIntensity: 1.8 })
        );
        crt.position.set(0, 0.46, 0.24);
        g.add(stand, head, crt);
    } else if (kind === 'water') {
        const rim = new THREE.Mesh(
            new THREE.TorusGeometry(0.62, 0.14, 8, 16),
            new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true })
        );
        rim.rotation.x = Math.PI / 2;
        rim.position.y = -0.18;
        const pool = new THREE.Mesh(
            new THREE.CylinderGeometry(0.56, 0.56, 0.16, 16),
            new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x38bdf8, emissiveIntensity: 1.1, transparent: true, opacity: 0.88 })
        );
        pool.position.y = -0.22;
        const drop = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.16, 0),
            new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.6 })
        );
        drop.position.y = 0.35;
        g.add(rim, pool, drop);
    } else if (kind === 'camp') {
        const tent = new THREE.Mesh(
            new THREE.ConeGeometry(0.62, 0.72, 4),
            new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88, flatShading: true })
        );
        tent.rotation.y = Math.PI / 4;
        tent.position.set(-0.2, -0.02, -0.1);
        const flame = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.16, 0),
            new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xf97316, emissiveIntensity: 2.0 })
        );
        flame.position.set(0.38, -0.14, 0.28);
        g.add(tent, flame);
    } else if (kind === 'wanderer') {
        const fig = buildWandererGroup(0x0284c7, 0x1e293b);
        fig.position.y = -0.37;
        fig.scale.setScalar(1.05);
        g.add(fig);
    } else {
        // Schatz-/Schrottkiste mit goldenem Glimmen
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
        const lid = new THREE.Mesh(
            new THREE.BoxGeometry(0.94, 0.14, 0.64),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, flatShading: true })
        );
        lid.position.set(0, 0.25, -0.18);
        lid.rotation.x = -0.45;
        const glow = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.14, 0),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 2.0 })
        );
        glow.position.y = 0.35;
        g.add(box, band, lid, glow);
    }

    root.add(g);
    return { kind: `poi_${kind}`, itemMesh: g, scanRing };
}
