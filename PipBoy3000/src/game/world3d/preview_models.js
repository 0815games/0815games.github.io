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
        // Platine mit Goldkontakten
        const pcb = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.42, 0.06),
            new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.45, flatShading: true })
        );
        const chip = new THREE.Mesh(
            new THREE.BoxGeometry(0.20, 0.20, 0.10),
            new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
        );
        const led = new THREE.Mesh(
            new THREE.SphereGeometry(0.05, 8, 8),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 1.8 })
        );
        led.position.set(0.18, 0.12, 0.05);
        g.add(pcb, chip, led);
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

    // Holzscheite + Glut
    const logMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.92, flatShading: true });
    for (let i = 0; i < 4; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.62, 6), logMat);
        log.rotation.z = Math.PI / 2;
        log.rotation.y = (i * Math.PI) / 4;
        log.position.y = -0.36;
        g.add(log);
    }

    const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.44, 6),
        new THREE.MeshStandardMaterial({ color: flameCol, emissive: flameCol, emissiveIntensity: 1.8, transparent: true, opacity: 0.9 })
    );
    flame.position.y = -0.12;
    g.add(flame);

    if (method === 'chemistry') {
        const stand = new THREE.Mesh(
            new THREE.CylinderGeometry(0.26, 0.30, 0.08, 12),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
        );
        stand.position.y = 0.08;
        g.add(stand);
        const flask = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 12, 10),
            new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.1, roughness: 0.2 })
        );
        flask.position.y = 0.32;
        g.add(flask);
    } else if (method === 'kettle' || method === 'smoker') {
        const pot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.28, 0.36, 12),
            new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4, flatShading: true })
        );
        pot.position.y = 0.22;
        g.add(pot);
        const lid = new THREE.Mesh(
            new THREE.CylinderGeometry(0.24, 0.37, 0.12, 12),
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35 })
        );
        lid.position.y = 0.44;
        g.add(lid);
    } else {
        // Grillrost + Steak
        const grate = new THREE.Mesh(
            new THREE.CylinderGeometry(0.46, 0.46, 0.04, 14),
            new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
        );
        grate.position.y = 0.08;
        g.add(grate);
        const steak = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.22, 0),
            new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.72, flatShading: true })
        );
        steak.scale.set(1.25, 0.52, 0.92);
        steak.position.y = 0.18;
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
