// [2026-01-19 12:30:00] game_inv_logic.js - Legendary Loot & Full Item Support

// Taschenlampen-System: Stufe 1 (Start) bis 4, exklusiv an der Werkbank herstellbar/aufrüstbar.
// Wirkt ausschließlich bei Nacht (Dunkelheit) und in Dungeons (3D-SpotLight, 2D-Lichtkegel & Nachtsicht-Radius).
window.FlashlightSystem = {
    LEVELS: [
        {
            level: 1,
            name: 'Pip-Boy Lampe (Standard)',
            desc: 'Schwache Grundleuchte nach Verlassen der Vault. Reicht bei Nacht und in Dungeons nur wenige Schritte weit.',
            spotDistance: 9.5,
            spotAngle: Math.PI / 4.4,
            coneLengthScale: 0.68,
            coneWidthScale: 0.78,
            beamDist: 7.5,
            beamCos: Math.cos(Math.PI / 4.2),
            twoDRangePx: 225,
            twoDSpread: Math.PI / 4.1,
            nightRevealRadius: 5,
            minLvl: 1,
            req: null
        },
        {
            level: 2,
            name: 'Fokus-Strahler',
            desc: 'Reflektorlinse verstärkt Reichweite und Ausleuchtung bei Nacht und in Dungeons.',
            spotDistance: 14.0,
            spotAngle: Math.PI / 3.6,
            coneLengthScale: 0.94,
            coneWidthScale: 0.96,
            beamDist: 10.5,
            beamCos: Math.cos(Math.PI / 3.5),
            twoDRangePx: 300,
            twoDSpread: Math.PI / 3.3,
            nightRevealRadius: 7,
            minLvl: 1,
            req: { junk_metal: 3, plastic: 2, screws: 1 }
        },
        {
            level: 3,
            name: 'Halogen-Werfer',
            desc: 'Breiter Hochleistungs-Lichtkegel enttarnt Gegner im Dunkeln deutlich früher.',
            spotDistance: 18.5,
            spotAngle: Math.PI / 3.0,
            coneLengthScale: 1.24,
            coneWidthScale: 1.18,
            beamDist: 14.0,
            beamCos: Math.cos(Math.PI / 2.9),
            twoDRangePx: 380,
            twoDSpread: Math.PI / 2.8,
            nightRevealRadius: 10,
            minLvl: 3,
            req: { copper: 2, circuit: 2, adhesive: 2 }
        },
        {
            level: 4,
            name: 'Fusions-Flutlicht',
            desc: 'Maximales Nacht- & Dungeon-Flutlicht mit enormer Reichweite und weitem Streuwinkel.',
            spotDistance: 24.0,
            spotAngle: Math.PI / 2.55,
            coneLengthScale: 1.56,
            coneWidthScale: 1.40,
            beamDist: 18.0,
            beamCos: Math.cos(Math.PI / 2.5),
            twoDRangePx: 465,
            twoDSpread: Math.PI / 2.4,
            nightRevealRadius: 13,
            minLvl: 6,
            req: { nuclear_mat: 2, circuit: 2, aluminum: 2 }
        }
    ],
    getLevel: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const raw = s ? Number(s.flashlightLevel || 1) : 1;
        return Math.max(1, Math.min(4, Math.floor(Number.isFinite(raw) ? raw : 1)));
    },
    getSpec: function(state) {
        const lvl = this.getLevel(state);
        return this.LEVELS[lvl - 1] || this.LEVELS[0];
    },
    getNextSpec: function(state) {
        const lvl = this.getLevel(state);
        return lvl < this.LEVELS.length ? this.LEVELS[lvl] : null;
    },
    canUpgrade: function(state, gameObj) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const g = gameObj || (typeof Game !== 'undefined' ? Game : null);
        const next = this.getNextSpec(s);
        if (!s || !next || !next.req) return { ok: false, reason: 'max', next: null, missing: [] };
        const playerLvl = Number(s.lvl || 1);
        const inv = Array.isArray(s.inventory) ? s.inventory : [];
        const missing = [];
        for (const [itemId, need] of Object.entries(next.req)) {
            const have = inv.filter(it => it && it.id === itemId).reduce((acc, it) => acc + (Number(it.count) || 0), 0);
            if (have < need) {
                const label = (g && g.items && g.items[itemId] && g.items[itemId].name) || itemId;
                missing.push({ id: itemId, name: label, have, need });
            }
        }
        if (playerLvl < (next.minLvl || 1)) {
            return { ok: false, reason: 'level', next, missing, minLvl: next.minLvl || 1 };
        }
        return { ok: missing.length === 0, reason: missing.length === 0 ? 'ready' : 'materials', next, missing };
    },
    upgrade: function(state, gameObj) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const g = gameObj || (typeof Game !== 'undefined' ? Game : null);
        const check = this.canUpgrade(s, g);
        if (!check.ok || !check.next) {
            if (typeof UI !== 'undefined' && UI.log) {
                if (check.reason === 'max') UI.log('🔦 Taschenlampe ist bereits auf Maximalstufe 4/4.', 'text-yellow-300');
                else if (check.reason === 'level') UI.log(`🔦 Benötigt Charakterstufe ${check.minLvl}!`, 'text-red-400');
                else if (check.missing && check.missing.length) {
                    UI.log(`🔦 Material fehlt: ${check.missing.map(m => `${m.name} (${m.have}/${m.need})`).join(', ')}`, 'text-red-400');
                }
            }
            return false;
        }
        for (const [itemId, need] of Object.entries(check.next.req)) {
            if (g && typeof g.removeFromInventory === 'function') {
                g.removeFromInventory(itemId, need);
            }
        }
        s.flashlightLevel = check.next.level;
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🔦 Taschenlampe auf Stufe ${check.next.level}/4 aufgerüstet: ${check.next.name}!`, 'text-[#39ff14] font-bold');
            if (check.next.level === 3) {
                UI.log('🔮 UV-/Scanner-Modus freigeschaltet! Deckt Verstecke & Fallen in der Schnellleiste auf.', 'text-purple-300 font-bold');
            }
        }
        if (typeof UI !== 'undefined' && typeof UI.updateQuickbar === 'function') UI.updateQuickbar();
        if (g && typeof g.saveGame === 'function') g.saveGame();
        return true;
    },
    isUvUnlocked: function(state) {
        return this.getLevel(state) >= 3;
    },
    isUvActive: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return this.isUvUnlocked(s) && Boolean(s && s.uvScannerOn);
    },
    getUvRadius: function(state) {
        const lvl = this.getLevel(state);
        return lvl >= 4 ? 7 : (lvl >= 3 ? 5 : 0);
    },
    scanHiddenNear: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const radius = this.getUvRadius(s);
        const res = { radius, hiddenItems: [], caches: [], traps: [], puzzles: [] };
        if (!s || !s.player || radius <= 0) return res;
        const px = Number(s.player.x) || 0;
        const py = Number(s.player.y) || 0;
        if (s.hiddenItems && typeof s.hiddenItems === 'object') {
            for (const [key, itemId] of Object.entries(s.hiddenItems)) {
                const parts = key.split(',');
                const x = Number(parts[0]), y = Number(parts[1]);
                if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
                if (Math.hypot(x - px, y - py) <= radius) res.hiddenItems.push({ x, y, itemId, key });
            }
        }
        const evs = (typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getSectorEvents === 'function')
            ? window.TerrainSystem.getSectorEvents(s)
            : (Array.isArray(s.sectorEvents) ? s.sectorEvents : []);
        for (const ev of evs) {
            if (!ev || ev.triggered) continue;
            if (Math.hypot((ev.x || 0) - px, (ev.y || 0) - py) > radius) continue;
            if (ev.type === 'buried_cache') res.caches.push({ x: ev.x, y: ev.y, type: ev.type });
            else if (ev.type === 'toxic_barrel') res.traps.push({ x: ev.x, y: ev.y, type: ev.type });
            else if (['power_generator','energy_cache','sluice_valve','sluice_depot','signal_relay','signal_cache'].includes(ev.type)) {
                if (ev.type === 'signal_cache' && s.uvScannerOn) { ev.hidden = false; ev.revealedByUv = true; }
                res.puzzles.push({ x: ev.x, y: ev.y, type: ev.type });
            }
        }
        return res;
    },
    toggleUvScanner: function(state, gameObj) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const g = gameObj || (typeof Game !== 'undefined' ? Game : null);
        if (!s) return false;
        if (!this.isUvUnlocked(s)) {
            if (typeof UI !== 'undefined' && UI.showToast) UI.showToast('🔮 UV-Scanner ab Lampe Stufe 3!');
            return false;
        }
        s.uvScannerOn = !Boolean(s.uvScannerOn);
        const scan = s.uvScannerOn ? this.scanHiddenNear(s) : null;
        if (typeof UI !== 'undefined') {
            const n = scan ? (scan.hiddenItems.length + scan.caches.length + scan.traps.length + scan.puzzles.length) : 0;
            const msg = s.uvScannerOn ? `🔮 UV-Scanner EIN (${scan.radius}F${n > 0 ? ` · ${n} Funde` : ''})` : '🔦 UV-Scanner AUS';
            if (UI.log) UI.log(msg, s.uvScannerOn ? 'text-purple-300 font-bold' : 'text-green-400');
            if (UI.showToast) UI.showToast(msg);
            if (typeof UI.updateQuickbar === 'function') UI.updateQuickbar();
        }
        if (g && g.draw) g.draw();
        if (g && g.saveGame) g.saveGame();
        return s.uvScannerOn;
    }
};

window.SpecialAmmo = {
    TYPES: {
        ap: { id: 'ap', name: 'Panzerbrechend (AP)', shortLabel: 'AP', icon: '🔩', batch: 10, minLvl: 2, unlockedByDefault: true, req: { junk_metal: 2, gunpowder: 1, screws: 1 }, armorBypass: 0.65, dmgMult: 1.15, desc: 'Ignoriert 65 % Rüstung (+15 % DMG).' },
        emp: { id: 'emp', name: 'EMP-Ladung', shortLabel: 'EMP', icon: '⚡', batch: 8, minLvl: 3, unlockedByDefault: false, req: { circuit: 1, copper: 1, ammo_cell: 4 }, robotMult: 1.50, stunChance: 0.45, desc: '+50 % vs Robotik & 45 % Betäubung.' },
        incendiary: { id: 'incendiary', name: 'Brand-Geschosse', shortLabel: 'BRAND', icon: '🔥', batch: 8, minLvl: 3, unlockedByDefault: false, req: { gunpowder: 2, oil: 1, adhesive: 1 }, dmgMult: 1.18, burnDmg: 10, burnTurns: 2, desc: '+18 % DMG & 2×10 Brandschaden.' }
    },
    isUnlocked: function(s, k) {
        const sp = this.TYPES[k];
        if (!sp) return false;
        if (sp.unlockedByDefault) return true;
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        return Boolean(s && Array.isArray(s.unlockedSpecialAmmo) && s.unlockedSpecialAmmo.includes(k));
    },
    unlockBlueprint: function(s, k, src = 'Welt-Fund') {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        const sp = this.TYPES[k];
        if (!s || !sp) return { unlockedNow: false, spec: null };
        if (!Array.isArray(s.unlockedSpecialAmmo)) s.unlockedSpecialAmmo = [];
        if (sp.unlockedByDefault || s.unlockedSpecialAmmo.includes(k)) return { unlockedNow: false, spec: sp };
        s.unlockedSpecialAmmo.push(k);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`📜 BAUPLAN (${src}): ${sp.icon} ${sp.name} freigeschaltet!`, 'text-amber-300 font-bold');
            if (UI.showToast) UI.showToast(`📜 Bauplan: ${sp.name}`);
        }
        return { unlockedNow: true, spec: sp };
    },
    getNextLocked: function(s) { return ['emp', 'incendiary'].find(k => !this.isUnlocked(s, k)) || null; },
    getCount: function(s, k) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        return (s && s.specialAmmo) ? Math.max(0, Math.floor(Number(s.specialAmmo[k]) || 0)) : 0;
    },
    getActive: function(s) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        return (s && s.activeSpecialAmmo && this.TYPES[s.activeSpecialAmmo] && this.getCount(s, s.activeSpecialAmmo) > 0) ? s.activeSpecialAmmo : null;
    },
    setActive: function(s, k) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        s.activeSpecialAmmo = (k && this.TYPES[k] && this.getCount(s, k) > 0) ? k : null;
        return s.activeSpecialAmmo;
    },
    canCraft: function(s, k, g) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        g = g || (typeof Game !== 'undefined' ? Game : null);
        const sp = this.TYPES[k];
        if (!s || !sp) return { ok: false, reason: 'invalid', missing: [] };
        if (!this.isUnlocked(s, k)) return { ok: false, reason: 'blueprint', spec: sp, missing: [] };
        if (Number(s.lvl || 1) < (sp.minLvl || 1)) return { ok: false, reason: 'level', spec: sp, minLvl: sp.minLvl, missing: [] };
        const inv = Array.isArray(s.inventory) ? s.inventory : [];
        const missing = Object.entries(sp.req || {}).reduce((acc, [id, need]) => {
            const have = inv.filter(it => it && it.id === id).reduce((a, it) => a + (Number(it.count) || 0), 0);
            if (have < need) acc.push({ id, name: g?.items?.[id]?.name || id, have, need });
            return acc;
        }, []);
        return { ok: missing.length === 0, reason: missing.length ? 'materials' : 'ready', spec: sp, missing };
    },
    craft: function(s, k, g) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        g = g || (typeof Game !== 'undefined' ? Game : null);
        const chk = this.canCraft(s, k, g);
        if (!chk.ok || !chk.spec) return false;
        for (const [id, n] of Object.entries(chk.spec.req || {})) if (g && g.removeFromInventory) g.removeFromInventory(id, n);
        if (!s.specialAmmo || typeof s.specialAmmo !== 'object') s.specialAmmo = {};
        s.specialAmmo[k] = this.getCount(s, k) + chk.spec.batch;
        if (!s.activeSpecialAmmo) s.activeSpecialAmmo = k;
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${chk.spec.icon} +${chk.spec.batch}× ${chk.spec.name} (${s.specialAmmo[k]})`, 'text-[#39ff14] font-bold');
            if (UI.showToast) UI.showToast(`${chk.spec.icon} +${chk.spec.batch}× ${chk.spec.shortLabel}`);
        }
        if (g && g.saveGame) g.saveGame();
        return true;
    },
    consume: function(s, k) {
        s = s || (typeof Game !== 'undefined' ? Game.state : null);
        const cur = this.getCount(s, k);
        if (!s || !k || !this.TYPES[k] || cur <= 0) { if (s && s.activeSpecialAmmo === k) s.activeSpecialAmmo = null; return false; }
        s.specialAmmo[k] = cur - 1;
        if (s.specialAmmo[k] <= 0 && s.activeSpecialAmmo === k) s.activeSpecialAmmo = null;
        return true;
    }
};

window.WeaponMods = {
    MAX_MODS: 4,
    SLOT_LABELS: {
        barrel: 'Lauf', optic: 'Visier', mag: 'Magazin',
        receiver: 'Verschluss', coil: 'Spule', edge: 'Klinge', grip: 'Griff'
    },
    getWeaponCategory: function(weaponId) {
        if (!weaponId || weaponId === 'fists') return null;
        if ([
            'laser_pistol', 'laser_rifle', 'plasma_pistol', 'plasma_rifle',
            'alien_blaster', 'unique_reaktor_plasma',
            'laser_scatter', 'cryo_pistol', 'plasma_caster', 'gatling_laser', 'gauss_rifle', 'unique_overlord_gauss',
            'weapon_mycelia_flamer', 'weapon_chrono_repeater', 'weapon_prime_railgun'
        ].includes(weaponId)) {
            return 'energy';
        }
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[weaponId] : null;
        if (!def || def.type !== 'weapon') return null;
        return (def.usesAmmo || def.ammoType) ? 'ballistic' : 'melee';
    },
    isCompatible: function(weaponItem, modDef) {
        if (!weaponItem || !modDef || modDef.type !== 'weapon_mod') return false;
        const cat = this.getWeaponCategory(weaponItem.id);
        if (!cat) return false;
        const mCat = modDef.modCategory || 'all';
        if (mCat === 'all') return true;
        if (mCat === 'ranged') return cat === 'ballistic' || cat === 'energy';
        return mCat === cat;
    },
    recalcProps: function(weaponItem) {
        if (!weaponItem) return;
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[weaponItem.id] : null;
        const baseName = weaponItem._baseName || (weaponItem.isLegendary ? weaponItem.name : null) || (def && def.name) || weaponItem.name || weaponItem.id;
        if (!weaponItem._baseName) weaponItem._baseName = baseName;

        const mods = weaponItem.mods && typeof weaponItem.mods === 'object' ? weaponItem.mods : {};
        const modIds = Object.values(mods).filter(Boolean);
        if (!weaponItem.props) weaponItem.props = {};
        const isCaravanTuned = !!weaponItem.props.caravanTuned;

        if (modIds.length === 0 && !isCaravanTuned) {
            delete weaponItem.props.modDmgMult;
            delete weaponItem.props.hitBonus;
            delete weaponItem.props.critBonus;
            delete weaponItem.props.ammoReduction;
            delete weaponItem.props.modCount;
            delete weaponItem.props.modValBonus;
            delete weaponItem.props.modSynergy;
            if (weaponItem._preModName !== undefined) {
                weaponItem.props.name = weaponItem._preModName;
                if (!weaponItem.props.name) delete weaponItem.props.name;
            }
            if (weaponItem.isLegendary) weaponItem.name = baseName;
            if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.syncUpgradeProps === 'function') {
                window.EquipmentUpgrade.syncUpgradeProps(weaponItem);
            }
            return;
        }

        let dmgBonus = isCaravanTuned ? 0.15 : 0;
        let hitBonus = isCaravanTuned ? 10 : 0;
        let critBonus = 0;
        let ammoReduction = 0;
        let valBonus = isCaravanTuned ? 0.15 : 0;
        for (const mId of modIds) {
            const mDef = Game.items && Game.items[mId];
            const b = mDef && mDef.modBonus;
            if (!b) continue;
            if (b.dmgMult) dmgBonus += b.dmgMult;
            if (b.hitBonus) hitBonus += b.hitBonus;
            if (b.critBonus) critBonus += b.critBonus;
            if (b.ammoReduction) ammoReduction += b.ammoReduction;
            if (b.valMult) valBonus += b.valMult;
        }
        if (weaponItem._preModName === undefined) {
            weaponItem._preModName = weaponItem.props.name || '';
        }
        // Mod-Set-Synergie: ab 2 verbauten Mods greift ein Feinabstimmungs-Bonus (+5% je zusätzlichem Mod, +5% Treffer)
        const synergyDmg = modIds.length >= 2 ? (0.05 * (modIds.length - 1)) : 0;
        const synergyHit = modIds.length >= 2 ? 5 : 0;
        weaponItem.props.modDmgMult = Number((1 + dmgBonus + synergyDmg).toFixed(2));
        weaponItem.props.hitBonus = hitBonus + synergyHit;
        weaponItem.props.critBonus = critBonus;
        weaponItem.props.ammoReduction = ammoReduction;
        weaponItem.props.modCount = modIds.length;
        weaponItem.props.modValBonus = valBonus;
        weaponItem.props.modSynergy = modIds.length >= 4
            ? 'MEISTERWERK (4/4: +15% DMG, +5% TREFFER)'
            : (modIds.length === 3
                ? 'FEINABGESTIMMT (3/4: +10% DMG, +5% TREFFER)'
                : (modIds.length === 2 ? 'ABGESTIMMT (2/4: +5% DMG, +5% TREFFER)' : null));
        const cleanBase = weaponItem._preModName || baseName;
        const upgLvl = Number(weaponItem.upgradeLevel || weaponItem.props.upgradeLevel || 0);
        const upgTag = upgLvl > 0 ? `+${upgLvl} ` : '';
        const tag = modIds.length > 0 ? `[${upgTag}MODx${modIds.length}${isCaravanTuned ? '+' : ''}] ` : (upgLvl > 0 ? `[+${upgLvl}${isCaravanTuned ? '+' : ''}] ` : '[JUSTIERT] ');
        const modName = `${tag}${cleanBase}`;
        weaponItem.props.name = modName;
        if (weaponItem.isLegendary) weaponItem.name = modName;
        if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.syncUpgradeProps === 'function') {
            window.EquipmentUpgrade.syncUpgradeProps(weaponItem);
        }
    },
    getTargetWeapon: function(targetType, targetIndex) {
        if (!Game || !Game.state) return null;
        if (targetType === 'equip') {
            const w = Game.state.equip && Game.state.equip.weapon;
            return (w && w.id && w.id !== 'fists') ? w : null;
        }
        if (targetType === 'inv') {
            const item = Game.state.inventory && Game.state.inventory[targetIndex];
            const def = item && Game.items && Game.items[item.id];
            return (item && def && def.type === 'weapon' && item.id !== 'fists') ? item : null;
        }
        return null;
    },
    installMod: function(targetType, targetIndex, modInvIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const modEntry = Game.state.inventory && Game.state.inventory[modInvIndex];
        const modDef = modEntry && Game.items && Game.items[modEntry.id];
        let weapon = this.getTargetWeapon(targetType, targetIndex);
        if (!weapon || !modDef) return false;
        if (!this.isCompatible(weapon, modDef)) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`${modDef.name} passt nicht auf diese Waffe.`, 'text-red-500');
            return false;
        }
        const slot = modDef.modSlot || 'misc';
        if (!weapon.mods) weapon.mods = {};
        const existingModId = weapon.mods[slot];
        if (!existingModId && Object.keys(weapon.mods).length >= this.MAX_MODS) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Maximal ${this.MAX_MODS} Mods pro Waffe möglich.`, 'text-red-500');
            return false;
        }

        // Wenn im Inventar ein Waffenstapel > 1 modifiziert wird, genau 1 Exemplar abspalten
        if (targetType === 'inv' && (weapon.count || 1) > 1) {
            if (Game.getUsedSlots() >= Game.getMaxSlots()) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Inventar voll — kein Platz für modifizierte Waffe!', 'text-red-500');
                return false;
            }
            weapon.count -= 1;
            const singleCopy = JSON.parse(JSON.stringify(weapon));
            singleCopy.count = 1;
            Game.state.inventory.push(singleCopy);
            weapon = singleCopy;
        }

        // 1x Mod verbrauchen (vor evtl. Rückgabe des alten Mods)
        const installedModId = modEntry.id;
        modEntry.count -= 1;
        if (modEntry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);

        if (existingModId) {
            Game.addToInventory(existingModId, 1);
        }
        weapon.mods[slot] = installedModId;
        this.recalcProps(weapon);

        if (typeof Game.updateQuestProgress === 'function') {
            Game.updateQuestProgress('weapon_mod', 'any', 1);
            const count = Object.keys(weapon.mods).filter(k => !!weapon.mods[k]).length;
            if (count >= 2) {
                Game.updateQuestProgress('weapon_mod_multi', '2', 1);
                Game.updateQuestProgress('weapon_mod_multi', 'any', 1);
            }
        }
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${modDef.name} eingebaut!`, 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    scrapMod: function(modInvIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
        const entry = Game.state.inventory[modInvIndex];
        const def = entry && Game.items && Game.items[entry.id];
        if (!entry || !def || def.type !== 'weapon_mod' || (entry.count || 0) <= 0) return false;
        entry.count -= 1;
        if (entry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
        Game.addToInventory('screws', 2);
        Game.addToInventory('springs', 1);
        Game.addToInventory('circuit', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${def.name} zerlegt: +2 Schrauben, +1 Feder, +1 Schaltkreis.`, 'text-yellow-300');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    removeMod: function(targetType, targetIndex, slot) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const weapon = this.getTargetWeapon(targetType, targetIndex);
        if (!weapon || !weapon.mods || !weapon.mods[slot]) return false;
        const modId = weapon.mods[slot];
        if (!Game.addToInventory(modId, 1)) return false;
        delete weapon.mods[slot];
        this.recalcProps(weapon);
        const modDef = Game.items && Game.items[modId];
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${modDef ? modDef.name : modId} ausgebaut.`, 'text-yellow-400');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    }
};

window.ArmorMods = {
    MAX_MODS: 3,
    ARMOR_SLOTS: ['body', 'head', 'arms', 'legs', 'feet', 'back'],
    SLOT_LABELS: {
        lining: 'Futter', utility: 'Taschen', plating: 'Panzerung', frame: 'Servo'
    },
    getArmorCategory: function(item) {
        if (!item) return null;
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[item.id] : null;
        const t = (item.type || (def && def.type) || '');
        if (t === 'back') return 'back';
        if (['body', 'head', 'arms', 'legs', 'feet'].includes(t)) return 'armor';
        return null;
    },
    isCompatible: function(armorItem, modDef) {
        if (!armorItem || !modDef || modDef.type !== 'armor_mod') return false;
        const cat = this.getArmorCategory(armorItem);
        if (!cat) return false;
        const mCat = modDef.modCategory || 'all';
        if (mCat === 'all') return true;
        return mCat === cat;
    },
    recalcProps: function(armorItem) {
        if (!armorItem) return;
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[armorItem.id] : null;
        const baseName = armorItem._baseName || (armorItem.isLegendary ? armorItem.name : null) || (def && def.name) || armorItem.name || armorItem.id;
        if (!armorItem._baseName) armorItem._baseName = baseName;

        const mods = armorItem.mods && typeof armorItem.mods === 'object' ? armorItem.mods : {};
        const modIds = Object.values(mods).filter(Boolean);
        if (!armorItem.props) armorItem.props = {};

        if (modIds.length === 0) {
            delete armorItem.props.modDef;
            delete armorItem.props.modCount;
            delete armorItem.props.modValBonus;
            if (armorItem._preModBonus !== undefined) {
                if (armorItem._preModBonus) armorItem.props.bonus = { ...armorItem._preModBonus };
                else delete armorItem.props.bonus;
            } else {
                delete armorItem.props.bonus;
            }
            if (armorItem._preModName !== undefined) {
                armorItem.props.name = armorItem._preModName;
                if (!armorItem.props.name) delete armorItem.props.name;
            }
            if (armorItem.isLegendary) armorItem.name = baseName;
            if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.syncUpgradeProps === 'function') {
                window.EquipmentUpgrade.syncUpgradeProps(armorItem);
            }
            if (armorItem._fromInv) {
                armorItem._fromInv.mods = armorItem.mods ? { ...armorItem.mods } : {};
                armorItem._fromInv.props = JSON.parse(JSON.stringify(armorItem.props));
            }
            return;
        }

        if (armorItem._preModName === undefined) {
            armorItem._preModName = armorItem.props.name || '';
        }
        if (armorItem._preModBonus === undefined) {
            armorItem._preModBonus = armorItem.props.bonus ? { ...armorItem.props.bonus } : null;
        }

        let modDef = 0;
        let valBonus = 0;
        const modBonus = armorItem._preModBonus ? { ...armorItem._preModBonus } : {};
        for (const mId of modIds) {
            const mDef = Game.items && Game.items[mId];
            const b = mDef && mDef.modBonus;
            if (!b) continue;
            if (b.def) modDef += b.def;
            if (b.valMult) valBonus += b.valMult;
            for (const [k, v] of Object.entries(b)) {
                if (k === 'def' || k === 'valMult' || typeof v !== 'number') continue;
                modBonus[k] = (modBonus[k] || 0) + v;
            }
        }
        armorItem.props.modDef = modDef;
        armorItem.props.modCount = modIds.length;
        armorItem.props.modValBonus = valBonus;
        if (Object.keys(modBonus).length > 0) armorItem.props.bonus = modBonus;
        else delete armorItem.props.bonus;

        const cleanBase = armorItem._preModName || baseName;
        const upgLvl = Number(armorItem.upgradeLevel || armorItem.props.upgradeLevel || 0);
        const upgTag = upgLvl > 0 ? `+${upgLvl} ` : '';
        const modName = `[${upgTag}AMODx${modIds.length}] ${cleanBase}`;
        armorItem.props.name = modName;
        if (armorItem.isLegendary) armorItem.name = modName;
        if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.syncUpgradeProps === 'function') {
            window.EquipmentUpgrade.syncUpgradeProps(armorItem);
        }
        if (armorItem._fromInv) {
            armorItem._fromInv.mods = { ...armorItem.mods };
            armorItem._fromInv.props = JSON.parse(JSON.stringify(armorItem.props));
            armorItem._fromInv._baseName = armorItem._baseName;
            armorItem._fromInv._preModName = armorItem._preModName;
            armorItem._fromInv._preModBonus = armorItem._preModBonus ? { ...armorItem._preModBonus } : null;
        }
    },
    getTargetArmor: function(targetType, targetIndexOrSlot) {
        if (!Game || !Game.state) return null;
        if (targetType === 'equip') {
            const slot = String(targetIndexOrSlot || '');
            if (!this.ARMOR_SLOTS.includes(slot)) return null;
            const eq = Game.state.equip && Game.state.equip[slot];
            return (eq && eq.id) ? eq : null;
        }
        if (targetType === 'inv') {
            const item = Game.state.inventory && Game.state.inventory[targetIndexOrSlot];
            return (item && this.getArmorCategory(item)) ? item : null;
        }
        return null;
    },
    installMod: function(targetType, targetIndexOrSlot, modInvIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const modEntry = Game.state.inventory && Game.state.inventory[modInvIndex];
        const modDef = modEntry && Game.items && Game.items[modEntry.id];
        let armor = this.getTargetArmor(targetType, targetIndexOrSlot);
        if (!armor || !modDef) return false;
        if (!this.isCompatible(armor, modDef)) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`${modDef.name} passt nicht auf dieses Teil.`, 'text-red-500');
            return false;
        }
        const slot = modDef.modSlot || 'lining';
        if (!armor.mods) armor.mods = {};
        const existingModId = armor.mods[slot];
        if (!existingModId && Object.keys(armor.mods).filter(k => !!armor.mods[k]).length >= this.MAX_MODS) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Maximal ${this.MAX_MODS} Rüstungs-Mods pro Teil.`, 'text-red-500');
            return false;
        }

        if (targetType === 'inv' && (armor.count || 1) > 1) {
            if (Game.getUsedSlots() >= Game.getMaxSlots()) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Inventar voll — kein Platz für modifizierte Rüstung!', 'text-red-500');
                return false;
            }
            armor.count -= 1;
            const singleCopy = JSON.parse(JSON.stringify(armor));
            singleCopy.count = 1;
            Game.state.inventory.push(singleCopy);
            armor = singleCopy;
        }

        const installedModId = modEntry.id;
        modEntry.count -= 1;
        if (modEntry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
        if (existingModId) Game.addToInventory(existingModId, 1);

        armor.mods[slot] = installedModId;
        this.recalcProps(armor);
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${modDef.name} montiert!`, 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    removeMod: function(targetType, targetIndexOrSlot, slot) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const armor = this.getTargetArmor(targetType, targetIndexOrSlot);
        if (!armor || !armor.mods || !armor.mods[slot]) return false;
        const modId = armor.mods[slot];
        if (!Game.addToInventory(modId, 1)) return false;
        delete armor.mods[slot];
        this.recalcProps(armor);
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        const modDef = Game.items && Game.items[modId];
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${modDef ? modDef.name : modId} ausgebaut.`, 'text-yellow-400');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    scrapMod: function(modInvIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
        const entry = Game.state.inventory[modInvIndex];
        const def = entry && Game.items && Game.items[entry.id];
        if (!entry || !def || def.type !== 'armor_mod' || (entry.count || 0) <= 0) return false;
        entry.count -= 1;
        if (entry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
        Game.addToInventory('junk_metal', 2);
        Game.addToInventory('screws', 2);
        Game.addToInventory('adhesive', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`${def.name} zerlegt: +2 Schrott, +2 Schrauben, +1 Kleber.`, 'text-yellow-300');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    }
};

window.LegendaryForge = {
    CAPS_COST: 200,
    PART_ID: 'legendary_part',
    WEAPON_AFFIXES: [
        { id: 'brutal',    label: 'Brutale Veredelung',         dmgMult: 1.25, desc: '+25% Waffenschaden' },
        { id: 'vampire',   label: 'Vampirische Veredelung',     effectHeal: 6, desc: '+6 TP Heilung pro Treffer' },
        { id: 'ap',        label: 'Panzerbrechende Veredelung', armorPierce: 0.25, desc: '+25% Rüstungsdurchschlag' },
        { id: 'precision', label: 'Scharfäugige Veredelung',    hitBonus: 12, critBonus: 10, desc: '+12% Treffer & +10% Krit' },
        { id: 'atomic',    label: 'Atomare Veredelung',         dmgMult: 1.15, effectRad: 10, desc: '+15% DMG & +10 Strahlung' }
    ],
    ARMOR_AFFIXES: [
        { id: 'bastion',   label: 'Bastions-Panzerung',   def: 3, desc: '+3 DEF' },
        { id: 'leadcore',  label: 'Strahlenschild-Kern',  bonus: { RAD_RESIST: 20 }, desc: '+20 RAD-Resistenz' },
        { id: 'cargo',     label: 'Raumwunder-Futter',    bonus: { slots: 2 }, desc: '+2 Inventar-Slots' },
        { id: 'tactical',  label: 'Taktische Servonaht',  bonus: { PER: 1, AGI: 1 }, desc: '+1 PER & +1 AGI' }
    ],
    _pickAffix: function(pool, currentId) {
        if (!Array.isArray(pool) || pool.length === 0) return null;
        const choices = (currentId && pool.length > 1) ? pool.filter(a => a.id !== currentId) : pool;
        return choices[Math.floor(Math.random() * choices.length)];
    },
    getModuleCount: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !Array.isArray(s.inventory)) return 0;
        return s.inventory.filter(i => i && i.id === this.PART_ID).reduce((sum, i) => sum + (Number(i.count) || 0), 0);
    },
    _consumeCost: function() {
        if (!Game || !Game.state) return false;
        if ((Game.state.caps || 0) < this.CAPS_COST) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Zu wenig Kronkorken (${this.CAPS_COST} KK benötigt).`, 'text-red-500');
            return false;
        }
        if (this.getModuleCount(Game.state) < 1) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('1× Legendäres Modul benötigt!', 'text-red-500');
            return false;
        }
        if (!Game.removeFromInventory(this.PART_ID, 1)) return false;
        Game.state.caps -= this.CAPS_COST;
        return true;
    },
    forgeWeapon: function(targetType, targetIndex, forcedAffixId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !window.WeaponMods) return false;
        let weapon = window.WeaponMods.getTargetWeapon(targetType, targetIndex);
        if (!weapon) return false;
        if ((Game.state.caps || 0) < this.CAPS_COST || this.getModuleCount(Game.state) < 1) {
            this._consumeCost();
            return false;
        }
        if (targetType === 'inv' && (weapon.count || 1) > 1) {
            if (Game.getUsedSlots() >= Game.getMaxSlots()) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Inventar voll — kein Platz für veredelte Waffe!', 'text-red-500');
                return false;
            }
            weapon.count -= 1;
            const singleCopy = JSON.parse(JSON.stringify(weapon));
            singleCopy.count = 1;
            Game.state.inventory.push(singleCopy);
            weapon = singleCopy;
        }
        if (!this._consumeCost()) return false;
        if (!weapon.props) weapon.props = {};
        const currentId = weapon.props.legendaryAffix || null;
        const affix = (forcedAffixId && this.WEAPON_AFFIXES.find(a => a.id === forcedAffixId))
            || this._pickAffix(this.WEAPON_AFFIXES, currentId);

        delete weapon.props.legendaryDmgMult;
        delete weapon.props.legendaryHitBonus;
        delete weapon.props.legendaryCritBonus;
        delete weapon.props.legendaryArmorPierce;
        delete weapon.props.legendaryEffectHeal;
        delete weapon.props.legendaryEffectRad;

        weapon.props.legendaryAffix = affix.id;
        weapon.props.legendaryLabel = affix.label;
        weapon.props.legendaryDesc = affix.desc;
        if (affix.dmgMult) weapon.props.legendaryDmgMult = affix.dmgMult;
        if (affix.hitBonus) weapon.props.legendaryHitBonus = affix.hitBonus;
        if (affix.critBonus) weapon.props.legendaryCritBonus = affix.critBonus;
        if (affix.armorPierce) weapon.props.legendaryArmorPierce = affix.armorPierce;
        if (affix.effectHeal) weapon.props.legendaryEffectHeal = affix.effectHeal;
        if (affix.effectRad) weapon.props.legendaryEffectRad = affix.effectRad;
        weapon.isLegendary = true;
        if (!weapon.uid) weapon.uid = 'FORGE_' + Date.now();

        const def = Game.items && Game.items[weapon.id];
        const baseName = weapon._baseName || weapon.name || (def && def.name) || weapon.id;
        const starBase = baseName.includes('★') ? baseName : `${baseName} ★`;
        weapon._baseName = starBase;
        if (weapon._preModName !== undefined) weapon._preModName = starBase;
        if (!weapon.mods || Object.keys(weapon.mods).length === 0) {
            weapon.name = starBase;
            weapon.props.name = starBase;
        } else {
            window.WeaponMods.recalcProps(weapon);
        }

        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('legendary_forge', 'any', 1);
        if (Game.state) {
            if (!Game.state.statsLog) Game.state.statsLog = {};
            Game.state.statsLog.forgedCount = (Number(Game.state.statsLog.forgedCount) || 0) + 1;
            if (window.WastelandChronicle) {
                window.WastelandChronicle.record(Game.state, '★', `Waffe veredelt: ${weapon.props.name || weapon.name}`);
            }
        }
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`🌟 LEGENDÄRE VEREDELUNG: ${weapon.props.name || weapon.name} (${affix.label}: ${affix.desc})!`, 'text-yellow-300 font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return affix;
    },
    forgeArmor: function(targetType, targetIndexOrSlot, forcedAffixId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !window.ArmorMods) return false;
        let armor = window.ArmorMods.getTargetArmor(targetType, targetIndexOrSlot);
        if (!armor) return false;
        if ((Game.state.caps || 0) < this.CAPS_COST || this.getModuleCount(Game.state) < 1) {
            this._consumeCost();
            return false;
        }
        if (targetType === 'inv' && (armor.count || 1) > 1) {
            if (Game.getUsedSlots() >= Game.getMaxSlots()) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Inventar voll — kein Platz für veredelte Rüstung!', 'text-red-500');
                return false;
            }
            armor.count -= 1;
            const singleCopy = JSON.parse(JSON.stringify(armor));
            singleCopy.count = 1;
            Game.state.inventory.push(singleCopy);
            armor = singleCopy;
        }
        if (!this._consumeCost()) return false;
        if (!armor.props) armor.props = {};
        const currentId = armor.props.legendaryAffix || null;
        const affix = (forcedAffixId && this.ARMOR_AFFIXES.find(a => a.id === forcedAffixId))
            || this._pickAffix(this.ARMOR_AFFIXES, currentId);

        delete armor.props.legendaryDef;
        delete armor.props.legendaryBonus;
        armor.props.legendaryAffix = affix.id;
        armor.props.legendaryLabel = affix.label;
        armor.props.legendaryDesc = affix.desc;
        if (typeof affix.def === 'number') armor.props.legendaryDef = affix.def;
        if (affix.bonus) armor.props.legendaryBonus = { ...affix.bonus };
        armor.isLegendary = true;
        if (!armor.uid) armor.uid = 'FORGE_' + Date.now();

        const def = Game.items && Game.items[armor.id];
        const baseName = armor._baseName || armor.name || (def && def.name) || armor.id;
        const starBase = baseName.includes('★') ? baseName : `${baseName} ★`;
        armor._baseName = starBase;
        if (armor._preModName !== undefined) armor._preModName = starBase;
        if (!armor.mods || Object.keys(armor.mods).length === 0) {
            armor.name = starBase;
            armor.props.name = starBase;
        } else {
            window.ArmorMods.recalcProps(armor);
        }
        if (armor._fromInv) {
            armor._fromInv.isLegendary = true;
            armor._fromInv.uid = armor.uid;
            armor._fromInv.name = armor.name;
            armor._fromInv._baseName = armor._baseName;
            armor._fromInv.props = JSON.parse(JSON.stringify(armor.props));
        }

        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('legendary_forge', 'any', 1);
        if (Game.state) {
            if (!Game.state.statsLog) Game.state.statsLog = {};
            Game.state.statsLog.forgedCount = (Number(Game.state.statsLog.forgedCount) || 0) + 1;
            if (window.WastelandChronicle) {
                window.WastelandChronicle.record(Game.state, '★', `Rüstung veredelt: ${armor.props.name || armor.name}`);
            }
        }
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`🌟 LEGENDÄRE VEREDELUNG: ${armor.props.name || armor.name} (${affix.label}: ${affix.desc})!`, 'text-yellow-300 font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return affix;
    }
};

window.EquipmentUpgrade = {
    MAX_LEVEL: 5,
    UPGRADE_TIERS: [
        null,
        { level: 1, caps: 40,  req: { junk_metal: 4, screws: 2 }, label: 'Stufe +1 (Basis-Härtung)' },
        { level: 2, caps: 80,  req: { aluminum: 3, screws: 3, adhesive: 2 }, label: 'Stufe +2 (Aluminium-Verstärkung)' },
        { level: 3, caps: 140, req: { titanium: 2, copper: 3, circuit: 2 }, label: 'Stufe +3 (Titan-Kupfer-Kern)' },
        { level: 4, caps: 220, req: { ballistic_fiber: 2, ceramic: 3, gold_circuit: 1 }, label: 'Stufe +4 (Ballistik-Keramik)' },
        { level: 5, caps: 340, req: { ultracite: 2, gold_circuit: 2, titanium: 3 }, label: 'Stufe +5 (Ultrazit-Meisterwerk)' }
    ],
    getLevel: function(item) {
        if (!item) return 0;
        const lvl = Number(item.upgradeLevel || (item.props && item.props.upgradeLevel) || 0);
        return Number.isFinite(lvl) ? Math.max(0, Math.min(this.MAX_LEVEL, Math.floor(lvl))) : 0;
    },
    getCategory: function(item) {
        if (!item || !item.id || item.id === 'fists') return null;
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[item.id] : null;
        const t = item.type || (def && def.type) || '';
        if (t === 'weapon') return 'weapon';
        if (t === 'back') return 'back';
        if (['body', 'head', 'arms', 'legs', 'feet'].includes(t)) return 'armor';
        return null;
    },
    getTarget: function(targetType, targetIndexOrSlot) {
        if (typeof Game === 'undefined' || !Game.state) return null;
        if (targetType === 'equip') {
            const slot = String(targetIndexOrSlot || '');
            const eq = Game.state.equip && Game.state.equip[slot];
            return (eq && this.getCategory(eq)) ? eq : null;
        }
        if (targetType === 'inv') {
            const it = Game.state.inventory && Game.state.inventory[targetIndexOrSlot];
            return (it && this.getCategory(it)) ? it : null;
        }
        return null;
    },
    getCost: function(nextLevel) {
        const lvl = Math.floor(Number(nextLevel) || 0);
        if (lvl < 1 || lvl > this.MAX_LEVEL) return null;
        return this.UPGRADE_TIERS[lvl];
    },
    canAfford: function(item, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !item || !this.getCategory(item)) return { ok: false, reason: 'Nicht aufrüstbar' };
        const cur = this.getLevel(item);
        if (cur >= this.MAX_LEVEL) return { ok: false, reason: 'Maximalstufe (+5) erreicht' };
        const tier = this.getCost(cur + 1);
        if (!tier) return { ok: false, reason: 'Keine Stufe' };
        if ((s.caps || 0) < tier.caps) return { ok: false, reason: `Zu wenig Kronkorken (${tier.caps} KK)`, tier };
        const inv = Array.isArray(s.inventory) ? s.inventory : [];
        for (const [matId, needed] of Object.entries(tier.req)) {
            const have = inv.reduce((sum, entry) => sum + (entry && entry.id === matId ? (Number(entry.count) || 0) : 0), 0);
            if (have < needed) {
                const matName = (typeof Game !== 'undefined' && Game.items && Game.items[matId] && Game.items[matId].name) || matId;
                return { ok: false, reason: `${matName} fehlt (${have}/${needed})`, tier };
            }
        }
        return { ok: true, tier };
    },
    getBonusSummary: function(item, level) {
        const cat = this.getCategory(item);
        const lvl = Math.max(0, Math.min(this.MAX_LEVEL, Math.floor(Number(level) || 0)));
        if (!cat || lvl <= 0) return '';
        if (cat === 'weapon') return `+${lvl * 12}% DMG · +${lvl * 2}% Treffer · +${lvl}% Krit`;
        if (cat === 'back') return `+${lvl * 2} Trageplätze · +${lvl * 2} RAD-Schutz`;
        return `+${lvl * 2} DEF · +${lvl * 3} RAD-Schutz`;
    },
    syncUpgradeProps: function(item) {
        if (!item) return;
        const cat = this.getCategory(item);
        const lvl = this.getLevel(item);
        if (!item.props) item.props = {};
        if (!cat || lvl <= 0) {
            delete item.upgradeLevel;
            delete item.props.upgradeLevel;
            delete item.props.upgradeDmgMult;
            delete item.props.upgradeHitBonus;
            delete item.props.upgradeCritBonus;
            delete item.props.upgradeDef;
            delete item.props.upgradeBonus;
            return;
        }
        item.upgradeLevel = lvl;
        item.props.upgradeLevel = lvl;
        if (cat === 'weapon') {
            item.props.upgradeDmgMult = Number((1 + lvl * 0.12).toFixed(2));
            item.props.upgradeHitBonus = lvl * 2;
            item.props.upgradeCritBonus = lvl;
        } else if (cat === 'back') {
            item.props.upgradeDef = 0;
            item.props.upgradeBonus = { slots: lvl * 2, RAD_RESIST: lvl * 2 };
        } else {
            item.props.upgradeDef = lvl * 2;
            item.props.upgradeBonus = { RAD_RESIST: lvl * 3 };
        }
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[item.id] : null;
        const cleanBase = item._preModName || item._baseName || item.name || (def && def.name) || item.id;
        const modsCount = item.mods ? Object.values(item.mods).filter(Boolean).length : 0;
        if (modsCount === 0 && !item.props.caravanTuned) {
            const nameWithUpg = `[+${lvl}] ${cleanBase}`;
            item.props.name = nameWithUpg;
            if (item.isLegendary) item.name = nameWithUpg;
        }
        if (item._fromInv) {
            item._fromInv.upgradeLevel = item.upgradeLevel;
            item._fromInv.props = JSON.parse(JSON.stringify(item.props));
            if (item._baseName) item._fromInv._baseName = item._baseName;
            if (item._preModName !== undefined) item._fromInv._preModName = item._preModName;
        }
    },
    upgrade: function(targetType, targetIndexOrSlot) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state) return false;
        let item = this.getTarget(targetType, targetIndexOrSlot);
        if (!item) return false;
        const check = this.canAfford(item, Game.state);
        if (!check.ok || !check.tier) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(check.reason || 'Upgrade nicht möglich.', 'text-red-500');
            return false;
        }
        if (targetType === 'inv' && (item.count || 1) > 1) {
            if (Game.getUsedSlots() >= Game.getMaxSlots()) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Inventar voll — kein Platz für aufgerüsteten Gegenstand!', 'text-red-500');
                return false;
            }
            item.count -= 1;
            const singleCopy = JSON.parse(JSON.stringify(item));
            singleCopy.count = 1;
            Game.state.inventory.push(singleCopy);
            item = singleCopy;
        }
        for (const [matId, needed] of Object.entries(check.tier.req)) {
            Game.removeFromInventory(matId, needed);
        }
        Game.state.caps -= check.tier.caps;
        const nextLvl = this.getLevel(item) + 1;
        item.upgradeLevel = nextLvl;
        const cat = this.getCategory(item);
        if (cat === 'weapon' && window.WeaponMods && typeof window.WeaponMods.recalcProps === 'function') {
            window.WeaponMods.recalcProps(item);
        } else if ((cat === 'armor' || cat === 'back') && window.ArmorMods && typeof window.ArmorMods.recalcProps === 'function') {
            window.ArmorMods.recalcProps(item);
        } else {
            this.syncUpgradeProps(item);
        }
        this.syncUpgradeProps(item);
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game.updateWeight === 'function') Game.updateWeight();
        if (typeof UI !== 'undefined') {
            const nm = (item.props && item.props.name) || item.name || item.id;
            if (UI.log) UI.log(`⬆️ ${nm} auf Stufe +${nextLvl} aufgerüstet (${this.getBonusSummary(item, nextLvl)})!`, 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    }
};

window.ArmorSets = {
    SETS: [
        {
            id: 'raider', name: 'Raider-Set',
            pieces: ['raider_armor', 'raider_helm', 'raider_arm_l', 'raider_leg_r'],
            tiers: [
                { count: 2, label: '2/4', bonus: { DEF: 2, STR: 1 }, desc: '+2 DEF, +1 STR' },
                { count: 4, label: '4/4', bonus: { DEF: 5, STR: 2, END: 1 }, desc: '+5 DEF, +2 STR, +1 END' }
            ]
        },
        {
            id: 'leather', name: 'Leder-Set',
            pieces: ['leather_armor', 'leather_helm', 'bracers_leather', 'pants_leather', 'boots_leather'],
            tiers: [
                { count: 2, label: '2/5', bonus: { DEF: 2, AGI: 1 }, desc: '+2 DEF, +1 AGI' },
                { count: 4, label: '4/5', bonus: { DEF: 5, AGI: 2, PER: 1 }, desc: '+5 DEF, +2 AGI, +1 PER' }
            ]
        },
        {
            id: 'metal', name: 'Metall-Set',
            pieces: ['metal_armor', 'helmet_metal', 'metal_arms', 'greaves_metal'],
            tiers: [
                { count: 2, label: '2/4', bonus: { DEF: 3, END: 2 }, desc: '+3 DEF, +2 END' },
                { count: 4, label: '4/4', bonus: { DEF: 7, END: 3, RAD_RESIST: 10 }, desc: '+7 DEF, +3 END, +10 RAD-Schutz' }
            ]
        },
        {
            id: 'combat', name: 'Kampf-Set',
            pieces: ['combat_armor', 'helmet_combat', 'combat_arms', 'combat_legs', 'boots_combat'],
            tiers: [
                { count: 2, label: '2/5', bonus: { DEF: 4, STR: 1, END: 1 }, desc: '+4 DEF, +1 STR, +1 END' },
                { count: 4, label: '4/5', bonus: { DEF: 8, STR: 2, END: 2, CRIT: 5 }, desc: '+8 DEF, +2 STR, +2 END, +5% Krit' }
            ]
        },
        {
            id: 'ranger', name: 'Ödland-Ranger-Set',
            pieces: ['ranger_coat', 'ranger_helmet', 'ranger_gloves', 'ranger_boots'],
            tiers: [
                { count: 2, label: '2/4', bonus: { DEF: 4, PER: 2, AGI: 1 }, desc: '+4 DEF, +2 PER, +1 AGI' },
                { count: 4, label: '4/4', bonus: { DEF: 9, PER: 3, AGI: 2, CRIT: 8 }, desc: '+9 DEF, +3 PER, +2 AGI, +8% Krit' }
            ]
        },
        {
            id: 'synth', name: 'Synth-Set',
            pieces: ['synth_armor', 'synth_helmet', 'synth_arms', 'synth_legs'],
            tiers: [
                { count: 2, label: '2/4', bonus: { DEF: 5, INT: 2, PER: 2, RAD_RESIST: 15 }, desc: '+5 DEF, +2 INT, +2 PER, +15 RAD-Schutz' },
                { count: 4, label: '4/4', bonus: { DEF: 10, INT: 3, PER: 3, RAD_RESIST: 30, CRIT: 6 }, desc: '+10 DEF, +3 INT, +3 PER, +30 RAD-Schutz, +6% Krit' }
            ]
        },
        {
            id: 't51_power', name: 'T-51b Powerrüstungs-Set',
            pieces: ['power_armor_t51', 'power_helm_t51', 'power_arms_t51', 'power_legs_t51', 'power_boots_t51'],
            tiers: [
                { count: 2, label: '2/5', bonus: { DEF: 8, STR: 2, END: 2, RAD_RESIST: 20 }, desc: '+8 DEF, +2 STR, +2 END, +20 RAD-Schutz' },
                { count: 4, label: '4/5', bonus: { DEF: 16, STR: 3, END: 3, RAD_RESIST: 45 }, desc: '+16 DEF, +3 STR, +3 END, +45 RAD-Schutz' },
                { count: 5, label: '5/5', bonus: { DEF: 22, STR: 4, END: 4, RAD_RESIST: 65, CRIT: 8 }, desc: '+22 DEF, +4 STR, +4 END, +65 RAD-Schutz, +8% Krit' }
            ]
        },
        {
            id: 'hazmat', name: 'Strahlenläufer-Set',
            pieces: ['hazmat_suit', 'gas_mask'],
            tiers: [
                { count: 2, label: '2/2', bonus: { DEF: 3, PER: 1, RAD_RESIST: 25 }, desc: '+3 DEF, +1 PER, +25 RAD-Schutz' }
            ]
        },
        {
            id: 'drifter', name: 'Ödland-Streuner-Set',
            pieces: ['cap_baseball', 'jeans', 'boots_worn'],
            tiers: [
                { count: 2, label: '2/3', bonus: { DEF: 2, AGI: 1 }, desc: '+2 DEF, +1 AGI' },
                { count: 3, label: '3/3', bonus: { DEF: 4, AGI: 2, LUC: 1 }, desc: '+4 DEF, +2 AGI, +1 LUC' }
            ]
        }
    ],
    getActiveSets: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !s.equip) return [];
        const equippedIds = new Set();
        for (const slot of ['body', 'head', 'arms', 'legs', 'feet']) {
            const item = s.equip[slot];
            if (item && item.id) equippedIds.add(item.id);
        }
        const active = [];
        for (const setDef of this.SETS) {
            const count = setDef.pieces.filter(id => equippedIds.has(id)).length;
            if (count === 0) continue;
            let bestTier = null;
            for (const tier of setDef.tiers) {
                if (count >= tier.count) bestTier = tier;
            }
            if (bestTier) {
                active.push({
                    id: setDef.id,
                    name: setDef.name,
                    count,
                    total: setDef.pieces.length,
                    tier: bestTier,
                    bonus: bestTier.bonus,
                    desc: bestTier.desc
                });
            }
        }
        return active;
    },
    getTotalBonus: function(key, state) {
        let sum = 0;
        for (const entry of this.getActiveSets(state)) {
            if (entry.bonus && typeof entry.bonus[key] === 'number') sum += entry.bonus[key];
        }
        return sum;
    }
};

Object.assign(Game, {

    getMaxSlots: function() {
        let base = 10;
        if (this.state.stats) base += (this.state.stats.STR || 1);
        
        const strongBack = this.getPerkLevel('strong_back');
        if (strongBack > 0) base += (strongBack * 5);

        if (this.state.equip) {
            const pack = this.state.equip.back;
            if (pack) {
                let packBonus = 0;
                if (pack.bonus && pack.bonus.slots) packBonus += pack.bonus.slots;
                else if (this.items[pack.id] && this.items[pack.id].bonus && this.items[pack.id].bonus.slots) {
                    packBonus += this.items[pack.id].bonus.slots;
                }
                if (pack.props && pack.props.bonus && pack.props.bonus.slots) packBonus += pack.props.bonus.slots;
                if (pack.props && pack.props.upgradeBonus && pack.props.upgradeBonus.slots) packBonus += pack.props.upgradeBonus.slots;
                if (pack.props && pack.props.legendaryBonus && pack.props.legendaryBonus.slots) packBonus += pack.props.legendaryBonus.slots;
                base += packBonus;
            }
            for (const slot of ['body', 'head', 'arms', 'legs', 'feet']) {
                const piece = this.state.equip[slot];
                if (piece && piece.props && piece.props.bonus && piece.props.bonus.slots) {
                    base += piece.props.bonus.slots;
                }
                if (piece && piece.props && piece.props.upgradeBonus && piece.props.upgradeBonus.slots) {
                    base += piece.props.upgradeBonus.slots;
                }
                if (piece && piece.props && piece.props.legendaryBonus && piece.props.legendaryBonus.slots) {
                    base += piece.props.legendaryBonus.slots;
                }
            }
        }
        if (window.CompanionSystem && typeof window.CompanionSystem.getSlotBonus === 'function') {
            base += window.CompanionSystem.getSlotBonus(this.state);
        }
        return base;
    },

    upgradeFlashlight: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !window.FlashlightSystem) return false;
        const ok = window.FlashlightSystem.upgrade(this.state, this);
        if (ok && typeof UI !== 'undefined' && typeof UI.renderCrafting === 'function' && this.state.view === 'crafting') {
            UI.renderCrafting('create');
        }
        return ok;
    },

    craftSpecialAmmo: function(kind) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !window.SpecialAmmo) return false;
        const ok = window.SpecialAmmo.craft(this.state, kind, this);
        if (ok && typeof UI !== 'undefined' && typeof UI.renderCrafting === 'function' && this.state.view === 'crafting') {
            UI.renderCrafting('create');
        }
        return ok;
    },

    toggleUvScanner: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !window.FlashlightSystem) return false;
        return window.FlashlightSystem.toggleUvScanner(this.state, this);
    },

    _getItemKnowKey: function(itemOrId, propsArg) {
        if (!itemOrId) return '';
        const id = typeof itemOrId === 'string' ? itemOrId : itemOrId.id;
        if (!id) return '';
        const props = (typeof itemOrId === 'object' && itemOrId.props) ? itemOrId.props : propsArg;
        if (props && (props.isLegendary || props.isUnique)) {
            const label = (typeof itemOrId === 'object' && itemOrId.name) ? itemOrId.name : (props.name || '');
            return `${id}:${label}`;
        }
        return id;
    },

    _ensureKnownItemsSeeded: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        if (!this.state.unreadNewItems || typeof this.state.unreadNewItems !== 'object') {
            this.state.unreadNewItems = {};
        }
        if (this.state.knownItems && typeof this.state.knownItems === 'object') return;
        const known = {};
        for (const it of (this.state.inventory || [])) {
            if (it && it.id) known[this._getItemKnowKey(it)] = true;
        }
        if (this.state.equip && typeof this.state.equip === 'object') {
            for (const eq of Object.values(this.state.equip)) {
                if (eq && eq.id) known[this._getItemKnowKey(eq)] = true;
            }
        }
        const stashList = (this.state.camp && Array.isArray(this.state.camp.stash)) ? this.state.camp.stash : (Array.isArray(this.state.stash) ? this.state.stash : []);
        for (const stItem of stashList) {
            if (stItem && stItem.id) known[this._getItemKnowKey(stItem)] = true;
        }
        this.state.knownItems = known;
    },

    // [MODIFIED] addToInventory supports custom full item objects (for Legendaries)
    addToInventory: function(idOrItem, count=1, customData=null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.inventory) this.state.inventory = []; 
        this._ensureKnownItemsSeeded();
        let itemId, props = null, fullItemObj = null;

        // Fall 1: idOrItem ist ein Objekt (alter Code) oder das neue Legendary Object
        if(typeof idOrItem === 'object') {
            itemId = idOrItem.id;
            props = idOrItem.props;
            count = idOrItem.count || count || 1; // Count kann im Objekt oder als Parameter sein
            fullItemObj = idOrItem; // Speichere das ganze Objekt für später
        } else { 
            // Fall 2: ID String + optional customData
            itemId = idOrItem; 
            if(customData) fullItemObj = customData;
        }

        if (typeof itemId === 'string' && this.LEGACY_ITEM_MAP && this.LEGACY_ITEM_MAP[itemId]) {
            itemId = this.LEGACY_ITEM_MAP[itemId];
        }
        if (!itemId || typeof itemId !== 'string' || itemId === 'undefined' || (!this.items[itemId] && itemId !== 'ammo')) {
            return false;
        }

        if (itemId === 'camp_kit') {
            const hasCamp = this.state.inventory.some(i => i.id === 'camp_kit');
            if (hasCamp) return false; 
        }

        const isUniqueOrLegendary = Boolean(fullItemObj && fullItemObj.props && (fullItemObj.props.isLegendary || fullItemObj.props.isUnique));
        const knowKey = isUniqueOrLegendary
            ? `${itemId}:${fullItemObj.name || (props && props.name) || ''}`
            : itemId;
        const alreadyKnown = Boolean(this.state.knownItems && this.state.knownItems[knowKey]);
        const alreadyOwned = !isUniqueOrLegendary && (
            this.state.inventory.some(i => i && i.id === itemId)
            || (this.state.equip && Object.values(this.state.equip).some(e => e && e.id === itemId))
        );
        const brandNewForPlayer = !alreadyKnown && !alreadyOwned;
        if (brandNewForPlayer && this.state.knownItems) {
            this.state.knownItems[knowKey] = true;
            if (this.state.unreadNewItems) this.state.unreadNewItems[knowKey] = true;
        }

        const limit = this.getStackLimit(itemId);
        let remaining = count;
        let added = false;
        let isActuallyNew = false; 

        // 1. Stacken (nur wenn es keine einzigartigen Eigenschaften hat)
        // Legendaries mit UID sollten NICHT gestapelt werden
        const incomingSimple = !fullItemObj || this.istEinfacherStapel({...fullItemObj, id: itemId, count});
        if (limit > 1 && incomingSimple) {
            for (let item of this.state.inventory) {
                if (item.id === itemId && this.istEinfacherStapel(item) && item.count < limit) {
                    const space = limit - item.count;
                    const take = Math.min(space, remaining);
                    item.count += take;
                    if (brandNewForPlayer) isActuallyNew = true;
                    remaining -= take;
                    added = true;
                    if (remaining <= 0) break;
                }
            }
        }

        // 2. Neuer Slot
        if (remaining > 0) {
            const maxSlots = this.getMaxSlots();
            while (remaining > 0) {
                if (this.getUsedSlots() >= maxSlots) {
                    UI.log("INVENTAR VOLL!", "text-red-500 font-bold blink-red");
                    if (added && itemId === 'ammo') this.syncAmmo(); 
                    return false; 
                }
                const take = Math.min(limit, remaining);
                
                let newItem;
                if(fullItemObj && !incomingSimple) {
                    // [NEU] Wenn es ein Legendary/Custom Item ist, kopiere ALLES
                    newItem = JSON.parse(JSON.stringify(fullItemObj));
                    newItem.count = take;
                    newItem.isNew = true;
                    // Sicherstellen, dass ID gesetzt ist
                    newItem.id = itemId;
                } else {
                    // Standard Item (behaelt isNew: true fuer Stapelkompatibilitaet; UI prueft unreadNewItems)
                    newItem = { id: itemId, count: take, isNew: true };
                    if (props) newItem.props = props;
                }

                this.state.inventory.push(newItem);
                remaining -= take;
                added = true;
                if (brandNewForPlayer) isActuallyNew = true; 
            }
        }

        if (added) {
            const itemDef = this.items[itemId];
            // Name kann vom Custom Object kommen
            let name = (fullItemObj && fullItemObj.name) ? fullItemObj.name : ((props && props.name) ? props.name : (itemDef ? itemDef.name : itemId));
            const color = (props && props.color) ? props.color.split(' ')[0] : "text-green-400";
            
            if(itemId !== 'ammo' || count < 10) {
                UI.log(`+ ${name} (${count})`, color);
            } else {
                UI.log(`+ ${count} Munition`, "text-green-400");
            }
            
            if (itemId === 'ammo') this.syncAmmo();
            
            if(typeof Game.updateQuestProgress === 'function') {
                Game.updateQuestProgress('collect', itemId, count);
            }
            
            if(isActuallyNew && typeof UI !== 'undefined' && UI.triggerInventoryAlert) {
                UI.triggerInventoryAlert();
            }
            this.updateWeight(); // Gewicht neu berechnen
            return true;
        }
        return false;
    }, 

    removeFromInventory: function(itemId, amount=1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return false;
        let remaining = amount;
        
        for (let i = 0; i < this.state.inventory.length; i++) {
            const item = this.state.inventory[i];
            if (item.id === itemId) {
                const take = Math.min(item.count, remaining);
                item.count -= take;
                remaining -= take;
                if (item.count <= 0) {
                    this.state.inventory.splice(i, 1);
                    i--;
                }
                if (remaining <= 0) break;
            }
        }
        if(itemId === 'ammo') this.syncAmmo();
        if(typeof Game !== 'undefined' && typeof Game.syncMultiTrialCollectSteps === 'function') Game.syncMultiTrialCollectSteps();
        this.updateWeight();
        return remaining === 0;
    },

    destroyItem: function(invIndex) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.inventory || !this.state.inventory[invIndex]) return;
        const item = this.state.inventory[invIndex];
        
        if (item.id === 'fists' || item.id === 'vault_suit' || item.id === 'camp_kit') {
            UI.log("Das ist ein permanenter Gegenstand.", "text-gray-500");
            return;
        }

        const def = this.items[item.id];
        let name = (item.props && item.props.name) ? item.props.name : (item.name || def.name);

        this.state.inventory.splice(invIndex, 1);
        if(item.id === 'ammo') this.syncAmmo();
        if(typeof Game !== 'undefined' && typeof Game.syncMultiTrialCollectSteps === 'function') Game.syncMultiTrialCollectSteps();
        
        UI.log(`${name} weggeworfen.`, "text-red-500 italic");
        this.updateWeight();
        UI.update();
        if(this.state.view === 'inventory') UI.renderInventory();
        this.saveGame();
    },

    scrapItem: function(invIndex) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.inventory || !this.state.inventory[invIndex]) return;
        const item = this.state.inventory[invIndex];

        if (item.id === 'fists' || item.id === 'vault_suit' || item.id === 'camp_kit') {
            UI.log("Dieses Objekt kann nicht zerlegt werden!", "text-red-500");
            return;
        }

        if (this.state.view !== 'crafting') {
            UI.log("Zerlegen nur an einer Werkbank möglich!", "text-red-500");
            return;
        }

        if (item.id === 'junk_metal') {
            UI.log("Das ist bereits Schrott.", "text-orange-500");
            return;
        }
        
        const def = this.items[item.id];
        if(!def) return;
        
        let name = (item.props && item.props.name) ? item.props.name : (item.name || def.name);
        let value = def.cost || 5;
        const isLegendaryItem = Boolean(item.isLegendary || (item.props && item.props.legendaryAffix));
        // Legendaries geben mehr Schrott + 1x Legendäres Modul
        if (isLegendaryItem) value *= 2;
        
        let scrapAmount = Math.max(1, Math.floor(value / 10));
        const perkLvl = this.getPerkLevel('scrapper');
        const masterCraftLvl = this.getPerkLevel('master_crafter');
        if (perkLvl > 0) scrapAmount += perkLvl;
        if (masterCraftLvl > 0) scrapAmount += masterCraftLvl;
        const outputs = [{id: 'junk_metal', count: scrapAmount}];
        if (isLegendaryItem && this.items && this.items.legendary_part) {
            outputs.push({ id: 'legendary_part', count: 1 });
        }
        // Verbaute Waffen- und Rüstungs-Mods beim Zerlegen retten
        if (item.mods && typeof item.mods === 'object') {
            for (const modId of Object.values(item.mods)) {
                if (modId && this.items && this.items[modId]) {
                    outputs.push({ id: modId, count: 1 });
                }
            }
        }
        const screwChance = 0.3 + (perkLvl * 0.15);
        const isComplex = def.type === 'weapon' || def.type === 'junk' || def.type === 'tool';
        if (isComplex && Math.random() < screwChance) {
            let screws = Math.max(1, Math.floor(value / 50));
            if (perkLvl >= 2 && Math.random() < 0.4) screws *= 2;
            outputs.push({id: 'screws', count: screws});
        }
        if (isComplex && masterCraftLvl >= 2 && !outputs.some(o => o.id === 'screws')) {
            outputs.push({id: 'screws', count: 1});
        }
        const plasticChance = 0.2 + (perkLvl * 0.15);
        if (value >= 100 && Math.random() < plasticChance) {
            outputs.push({id: 'plastic', count: perkLvl >= 3 ? 2 : 1});
        }
        // Platz vor dem Zerlegen vollständig prüfen; auch ein verbleibender
        // Teil des ursprünglichen Stapels belegt weiterhin seinen Platz.
        const probe = this.state.inventory.map(entry => ({...entry}));
        if (probe[invIndex].count > 1) probe[invIndex].count--;
        else probe.splice(invIndex, 1);
        for (const output of outputs) {
            const limit = this.getStackLimit(output.id);
            let rest = output.count;
            for (const entry of probe) {
                if (entry.id !== output.id || !this.istEinfacherStapel(entry)) continue;
                const n = Math.min(rest, Math.max(0, limit - entry.count));
                entry.count += n; rest -= n;
            }
            while (rest > 0) {
                if (probe.length >= this.getMaxSlots()) {
                    UI.log('Nicht genug Platz für die Materialien.', 'text-red-500'); return;
                }
                const n = Math.min(limit, rest);
                probe.push({id: output.id, count: n}); rest -= n;
            }
        }
        if (item.count > 1) item.count--;
        else this.state.inventory.splice(invIndex, 1);
        for (const output of outputs) this.addToInventory(output.id, output.count);
        let msg = `Zerlegt: ${name} -> ${scrapAmount}x Schrott`;
        for (const output of outputs.slice(1)) {
            const oName = (this.items[output.id] && this.items[output.id].name) || output.id;
            msg += `, ${output.count}x ${oName}`;
        }

        if (this.state.statsLog) {
            this.state.statsLog.scrapped = (Number(this.state.statsLog.scrapped) || 0) + 1;
        }
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('craft');
        UI.log(msg, isLegendaryItem ? "text-yellow-300 font-bold" : "text-orange-400 font-bold");
        this.updateWeight();
        UI.update();
        if(typeof UI.renderCrafting === 'function') UI.renderCrafting('scrap');
        this.saveGame();
    },

    craftItem: function(recipeId) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const recipe = this.recipes.find(r => r.id === recipeId);
        if(!recipe) return;
        if(this.state.lvl < recipe.lvl) { UI.log(`Benötigt Level ${recipe.lvl}!`, "text-red-500"); return; }

        const outputId = recipe.out === 'AMMO' ? 'ammo' : recipe.out;
        const outDef = this.items[outputId];
        // Rucksack-Ausbau: Ist das Basis-Gestell/-Pack angelegt statt im Rucksack,
        // direkt auf dem Rücken aufrüsten und Upgrades (+1..+5) sowie Mods übernehmen.
        let carrySourceBp = null;
        if (outDef && outDef.type === 'back' && window.BackpackSystem) {
            const baseBpReqId = Object.keys(recipe.req || {}).find(id => this.items[id] && this.items[id].type === 'back');
            if (baseBpReqId) {
                const invMatches = (this.state.inventory || []).filter(i => i && i.id === baseBpReqId);
                const eqBp = this.state.equip && this.state.equip.back;
                if (invMatches.length === 0 && eqBp && eqBp.id === baseBpReqId) {
                    return window.BackpackSystem.evolveEquipped(recipeId);
                }
                if (invMatches.length > 0) {
                    invMatches.sort((a, b) => {
                        const scoreA = (Number(a.upgradeLevel || 0) * 10) + (a.mods ? Object.values(a.mods).filter(Boolean).length : 0);
                        const scoreB = (Number(b.upgradeLevel || 0) * 10) + (b.mods ? Object.values(b.mods).filter(Boolean).length : 0);
                        return scoreB - scoreA;
                    });
                    carrySourceBp = JSON.parse(JSON.stringify(invMatches[0]));
                }
            }
        }
        
        // Zuerst virtuell verbrauchen: Zutaten können über mehrere Stapel
        // verteilt sein. Gleichzeitig den Platz für das gesamte Ergebnis prüfen.
        let equippedUpgradeSlot = null;
        let equippedUpgradeReqId = null;
        const danach = this.state.inventory.map(item => ({...item}));
        for (const [reqId, needed] of Object.entries(recipe.req)) {
            let rest = needed;
            for (let i = 0; i < danach.length && rest > 0; i++) {
                const item = danach[i];
                if (item.id !== reqId) continue;
                const take = Math.min(item.count, rest);
                item.count -= take; rest -= take;
                if (item.count <= 0) { danach.splice(i, 1); i--; }
            }
            const reqDef = this.items[reqId];
            if (rest === 1 && !equippedUpgradeSlot && outDef && reqDef && (outDef.type === 'weapon' || outDef.type === 'body') && outDef.type === reqDef.type) {
                const slot = outDef.type === 'weapon' ? 'weapon' : 'body';
                const eqItem = this.state.equip && this.state.equip[slot];
                if (eqItem && eqItem.id === reqId) {
                    equippedUpgradeSlot = slot;
                    equippedUpgradeReqId = reqId;
                    rest = 0;
                }
            }
            if (rest > 0) {
                UI.log(`Material fehlt: ${(this.items[reqId] || {}).name || reqId}`, 'text-red-500'); return;
            }
        }
        const masterCraftLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('master_crafter') : 0;
        const bonusCount = (masterCraftLvl > 0 && ['ammo', 'med', 'cooking'].includes(recipe.type)) ? masterCraftLvl : 0;
        const outCount = (recipe.count || 1) + bonusCount;
        const limit = this.getStackLimit(outputId);
        const frei = danach.filter(i => i.id === outputId && this.istEinfacherStapel(i))
            .reduce((n, i) => n + Math.max(0, limit - i.count), 0);
        const slots = Math.max(0, this.getMaxSlots() - danach.length);
        const directEquipOut = Boolean(equippedUpgradeSlot && outCount === 1);
        if (!directEquipOut && (outCount > frei + slots * limit ||
            (outputId === 'camp_kit' && danach.some(i => i.id === 'camp_kit')))) {
            UI.log('Nicht genug Platz für das hergestellte Item.', 'text-red-500'); return;
        }
        for (const [reqId, needed] of Object.entries(recipe.req)) {
            const takeInv = (reqId === equippedUpgradeReqId) ? needed - 1 : needed;
            if (takeInv > 0) this.removeFromInventory(reqId, takeInv);
        }
        if (directEquipOut) {
            if (typeof this._ensureKnownItemsSeeded === 'function') this._ensureKnownItemsSeeded();
            if (this.state.knownItems) this.state.knownItems[outputId] = true;
            this.state.equip[equippedUpgradeSlot] = { ...outDef, id: outputId, count: 1 };
            if (typeof this.recalcStats === 'function') this.recalcStats();
            if (typeof this.syncAmmo === 'function') this.syncAmmo();
        } else if (carrySourceBp && outDef && outDef.type === 'back' && window.BackpackSystem && outCount === 1) {
            const evolved = window.BackpackSystem.buildTargetBackpack(outputId, carrySourceBp);
            this.addToInventory(evolved, 1);
        } else {
            this.addToInventory(outputId, outCount);
        }

        const bonusText = bonusCount > 0 ? ` (+${bonusCount} Meister-Tüftler)` : '';
        const carryText = carrySourceBp && (carrySourceBp.upgradeLevel || (carrySourceBp.mods && Object.values(carrySourceBp.mods).some(Boolean)))
            ? ' (Upgrades & Mods übernommen!)'
            : (directEquipOut ? ' (direkt ausgerüstet!)' : '');
        UI.log(`Hergestellt: ${outCount}x ${recipe.out === "AMMO" ? "Munition" : this.items[recipe.out].name}${bonusText}${carryText}`, "text-green-400 font-bold");

        if(typeof Game.updateQuestProgress === 'function' && recipe.out !== "AMMO") {
            Game.updateQuestProgress('collect', recipe.out, outCount);
        }
        if(typeof Game.updateQuestProgress === 'function' && recipe.type === 'cooking') {
            Game.updateQuestProgress('cook', 'any', 1);
        }

        this.updateWeight();
        this.saveGame();
        if(typeof UI.update === 'function') UI.update();

        if(recipe.type === 'cooking') {
            if(typeof UI.renderCampCooking === 'function') UI.renderCampCooking();
        } else {
            if(typeof UI !== 'undefined') UI.renderCrafting(); 
        }
    },

    getCookingBurnChance: function(recipe) {
        if (!recipe || recipe.type !== 'cooking') return 0;
        const method = recipe.method || 'grill';
        const baseByMethod = { grill: 0.10, stew: 0.18, boil: 0.08 };
        const base = baseByMethod[method] ?? 0.10;
        const campLevel = Math.max(1, Number(this.state?.camp?.level || 1));
        const masterCraftLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('master_crafter') : 0;
        const masterChefLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('master_chef') : 0;
        const intStat = typeof this.getStat === 'function' ? this.getStat('INT') : Number(this.state?.stats?.INT || 5);
        const reduction = ((campLevel - 1) * 0.012) + (masterCraftLvl * 0.03) + (masterChefLvl * 0.04) + (Math.max(0, intStat - 5) * 0.008);
        return Math.max(0.02, Math.min(0.25, Math.round((base - reduction) * 1000) / 1000));
    },

    cookRecipe: function(recipeId, opts = {}) {
        if (window.CoopWalkActionGuard?.isBlocked()) return { ok: false, reason: 'blocked' };
        const recipe = (this.recipes || []).find(r => r.id === recipeId && r.type === 'cooking');
        if (!recipe) return { ok: false, reason: 'missing_recipe' };
        if ((this.state?.lvl || 1) < (recipe.lvl || 1)) {
            UI.log(`Benötigt Level ${recipe.lvl}!`, "text-red-500");
            return { ok: false, reason: 'level' };
        }

        const danach = (this.state.inventory || []).map(item => ({ ...item }));
        for (const [reqId, needed] of Object.entries(recipe.req || {})) {
            let rest = needed;
            for (let i = 0; i < danach.length && rest > 0; i++) {
                const item = danach[i];
                if (item.id !== reqId) continue;
                const take = Math.min(item.count, rest);
                item.count -= take;
                rest -= take;
                if (item.count <= 0) { danach.splice(i, 1); i--; }
            }
            if (rest > 0) {
                UI.log(`Material fehlt: ${(this.items[reqId] || {}).name || reqId}`, 'text-red-500');
                return { ok: false, reason: 'ingredients' };
            }
        }

        const burnChance = opts.safe ? 0 : this.getCookingBurnChance(recipe);
        const roll = typeof opts.roll === 'number' ? opts.roll : Math.random();
        const burnt = roll < burnChance && !!(this.items && this.items.burnt_meat);
        const masterCraftLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('master_crafter') : 0;
        const campCraftBonus = (!burnt && typeof window !== 'undefined' && window.CampModules && window.CampModules.getCampCraftBonus(this.state) > 0) ? 1 : 0;
        const bonusCount = (!burnt && masterCraftLvl > 0) ? masterCraftLvl : 0;
        const outId = burnt ? 'burnt_meat' : recipe.out;
        const outCount = burnt ? 1 : ((recipe.count || 1) + bonusCount + campCraftBonus);

        const limit = this.getStackLimit(outId);
        const frei = danach.filter(i => i.id === outId && this.istEinfacherStapel(i))
            .reduce((n, i) => n + Math.max(0, limit - i.count), 0);
        const slots = Math.max(0, this.getMaxSlots() - danach.length);
        if (outCount > frei + slots * limit) {
            UI.log('Nicht genug Platz für das zubereitete Gericht.', 'text-red-500');
            return { ok: false, reason: 'space' };
        }

        for (const [reqId, needed] of Object.entries(recipe.req || {})) this.removeFromInventory(reqId, needed);
        this.addToInventory(outId, outCount);

        const outDef = this.items[outId] || {};
        if (burnt) {
            UI.log(`🔥 Mist! ${this.items[recipe.out]?.name || recipe.out} ist am Lagerfeuer verschmort → ${outDef.name || 'Verschmortes Gericht'}`, 'text-amber-400 font-bold');
        } else {
            const bonusText = bonusCount > 0 ? ` (+${bonusCount} Meister-Tüftler)` : '';
            UI.log(`Zubereitet: ${outCount}x ${outDef.name || outId}${bonusText}`, 'text-green-400 font-bold');
            if (typeof Game.updateQuestProgress === 'function') {
                Game.updateQuestProgress('collect', outId, outCount);
            }
        }
        if (typeof Game.updateQuestProgress === 'function') {
            Game.updateQuestProgress('cook', 'any', 1);
        }

        this.updateWeight();
        this.saveGame();
        if (typeof UI.update === 'function') UI.update();
        if (!opts.deferRender && typeof UI.renderCampCooking === 'function') {
            UI.renderCampCooking(false);
        }

        return {
            ok: true,
            burnt,
            recipeId,
            method: recipe.method || 'grill',
            outId,
            targetId: recipe.out,
            count: outCount,
            bonusCount,
            burnChance
        };
    },

    unequipItem: function(slot) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.equip[slot]) return;
        const item = this.state.equip[slot];

        if(item.id === 'fists' || item.id === 'vault_suit' || item.name === "Fäuste" || item.name === "Vault-Anzug") {
             UI.log("Das gehört zu deiner Grundausstattung.", "text-gray-500");
             return;
        }

        if(this.getUsedSlots() >= this.getMaxSlots()) {
             UI.log("Inventar voll! Ablegen nicht möglich.", "text-red-500");
             return;
        }

        // Ins Inventar legen
        let itemToAdd = item._fromInv || item.id;
        
        // [FIX] Wenn es ein Legendary oder bearbeitetes Item ist, als Objekt speichern
        if (item.uid || item.isLegendary || item.mods || item.props) {
            // Kopiere alle Eigenschaften außer _fromInv
            const { _fromInv, ...rest } = item;
            itemToAdd = rest;
            itemToAdd.count = 1;
        } else {
            // Standard Item Fallback
            if (!itemToAdd && item.id) itemToAdd = item.id;
            let objToAdd = itemToAdd;
            if (!item._fromInv && item.props) objToAdd = { id: item.id, count: 1, props: item.props };
            else if (typeof itemToAdd === 'string') objToAdd = { id: itemToAdd, count: 1 };
            itemToAdd = objToAdd;
        }

        this.state.inventory.push(itemToAdd);
        
        if(slot === 'weapon') {
            const fists = this.items['fists'] ? { ...this.items['fists'] } : { id: 'fists', name: 'Fäuste', baseDmg: 2, type: 'weapon' };
            this.state.equip.weapon = fists;
            UI.log(`${item.name || 'Waffe'} abgelegt. Du nutzt nun deine Fäuste.`, "text-yellow-400");
        } else if(slot === 'body') {
            const suit = this.items['vault_suit'] ? { ...this.items['vault_suit'] } : { id: 'vault_suit', name: 'Vault-Anzug', def: 1, type: 'body' };
            this.state.equip.body = suit;
            UI.log(`${item.name || 'Rüstung'} abgelegt. Du trägst wieder deinen Vault-Anzug.`, "text-blue-400");
        } else {
            this.state.equip[slot] = null; 
            UI.log(`${item.name || 'Item'} abgelegt.`, "text-yellow-400");
        }

        this.recalcStats();
        this.updateWeight();
        if(typeof UI !== 'undefined') {
            // Der sichtbare Char-Screen ist renderStats (ui_render_views.js).
            // renderChar() aus ui_view_inv.js war seit dem Redesign tot: es
            // suchte Elemente, die kein Template liefert (BEFUNDE.md, 3).
            if(this.state.view === 'char' && typeof UI.renderStats === 'function') UI.renderStats(Game.state.charTab || 'stats');
            if(this.state.view === 'inventory') UI.renderInventory(); 
        }
        this.saveGame();
    },

    useItem: function(invIndexOrId, mode = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        let invItem, index;
        if(typeof invIndexOrId === 'string') {
            index = this.state.inventory.findIndex(i => i.id === invIndexOrId);
        } else { index = invIndexOrId; }

        if(index === -1 || !this.state.inventory[index]) return;
        invItem = this.state.inventory[index];
        const itemDef = this.items[invItem.id];
        
        if (itemDef.type === 'back') {
            const slot = 'back';
            let oldEquip = this.state.equip[slot];
            
            this.state.inventory.splice(index, 1);
            
            if(oldEquip) {
                // [FIX] Wenn alt Item custom war, als solches zurückgeben
                if(oldEquip.uid || oldEquip.isLegendary || oldEquip.mods || oldEquip.props) {
                     const { _fromInv, ...rest } = oldEquip;
                     const oldItem = { ...rest, count: 1, isNew: true };
                     this.state.inventory.push(oldItem);
                } else {
                     const oldItem = { id: oldEquip.id, count: 1, props: oldEquip.props, isNew: true };
                     this.state.inventory.push(oldItem);
                }
            }
            
            // Neues Item ausrüsten (merge props/custom stats)
            this.state.equip[slot] = { ...itemDef, ...invItem, count: 1 };
            
            UI.log(`Rucksack angelegt: ${invItem.name || itemDef.name}`, "text-yellow-400");
            
            if(this.getUsedSlots() > this.getMaxSlots()) UI.log("WARNUNG: Überladen!", "text-red-500 blink-red");
            
            this.updateWeight();
            UI.update();
            if(this.state.view === 'inventory') UI.renderInventory();
            this.saveGame();
            return;
        }

        if(invItem.id === 'camp_kit') { this.deployCamp(index); return; }

        // Rohfleisch ist ein Bauteil, aber essbar. Der Unterschied zum
        // gebratenen Stueck ist der Punkt: roh heilt weniger und verstrahlt
        // deutlich mehr. Damit gibt es zum ersten Mal eine Entscheidung
        // zwischen "jetzt essen" und "erst am Lagerfeuer braten"
        // (docs/BALANCE_BEFUNDE.md, Nachtrag ROHE NAHRUNG).
        if(itemDef.raw) {
            let healAmt = itemDef.raw.heal || 0;
            if (this.state && this.state.hardcoreMode && healAmt > 0) healAmt = Math.max(1, Math.floor(healAmt * 0.75));
            const seasonHealMult = (typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getHealMult(this.state) : 1;
            if (seasonHealMult !== 1 && healAmt > 0) healAmt = Math.max(1, Math.floor(healAmt * seasonHealMult));
            const ironBellyLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('iron_belly') : 0;
            const rawRadAmt = itemDef.raw.rad || 0;
            const radAmt = (rawRadAmt > 0 && ironBellyLvl > 0)
                ? Math.max(1, Math.round(rawRadAmt * Math.max(0.25, 1 - ironBellyLvl * 0.20)))
                : rawRadAmt;
            const effectiveMax = this.state.maxHp - (this.state.rads || 0);

            if(this.state.hp >= effectiveMax && radAmt > 0) {
                UI.log("Du bist satt - roh essen wuerde nur verstrahlen.", "text-gray-500");
                return;
            }

            this.state.hp = Math.min(effectiveMax, this.state.hp + healAmt);
            UI.log(`Roh gegessen: ${itemDef.name} (+${healAmt} HP, +${radAmt} RAD)`, "text-orange-300");
            this.removeFromInventory(invItem.id, 1);
            this.addRadiation(radAmt);
            this.updateWeight();
            UI.update();
            if(this.state.view === 'inventory') UI.renderInventory();
            this.saveGame();
            return;
        }

        if(invItem.id === 'nuka_cola') {
            const effectiveMax = this.state.maxHp - (this.state.rads || 0);
            let colaHeal = itemDef.val || 15;
            if (this.state && this.state.hardcoreMode) colaHeal = Math.max(1, Math.floor(colaHeal * 0.75));
            const seasonHealMult = (typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getHealMult(this.state) : 1;
            if (seasonHealMult !== 1 && colaHeal > 0) colaHeal = Math.max(1, Math.floor(colaHeal * seasonHealMult));
            this.state.hp = Math.min(this.state.hp + colaHeal, effectiveMax);
            this.state.caps += 1;
            const ironBellyLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('iron_belly') : 0;
            const colaRad = ironBellyLvl > 0 ? Math.max(1, Math.round(5 * Math.max(0.25, 1 - ironBellyLvl * 0.20))) : 5;
            this.addRadiation(colaRad);
            UI.log("Nuka Cola: Erfrischend... und strahlend.", "text-blue-400");
            this.removeFromInventory('nuka_cola', 1);
            UI.update();
            if(this.state.view === 'inventory') UI.renderInventory();
            this.saveGame();
            return;
        }

        if(invItem.id === 'radaway') {
            this.addRadiation(-50); 
            UI.log("RadAway verwendet. Strahlung sinkt.", "text-green-300 font-bold");
            this.removeFromInventory('radaway', 1);
            UI.update();
            return;
        }

        if(itemDef.type === 'blueprint') {
            if(!this.state.knownRecipes.includes(itemDef.recipeId)) {
                this.state.knownRecipes.push(itemDef.recipeId);
                UI.log(`Gelernt: ${itemDef.name}`, "text-cyan-400 font-bold");
                invItem.count--;
                if(invItem.count <= 0) this.state.inventory.splice(index, 1);
            } else { UI.log("Du kennst diesen Bauplan bereits.", "text-gray-500"); }
            return;
        }
        else if(itemDef.type === 'consumable') { 
            if(itemDef.effect === 'heal' || itemDef.effect === 'heal_rad' || itemDef.effect === 'buff') { 
                let healAmt = itemDef.val || 0; 
                
                const medicLvl = this.getPerkLevel('medic');
                if(medicLvl > 0 && healAmt > 0) {
                    const bonus = 1 + (medicLvl * 0.2); 
                    healAmt = Math.floor(healAmt * bonus);
                }
                const isCookedDish = String(invItem.id || '').startsWith('cooked_')
                    || (Array.isArray(this.recipes) && this.recipes.some(r => r && r.type === 'cooking' && r.out === invItem.id));
                const masterChefLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('master_chef') : 0;
                if (isCookedDish && masterChefLvl > 0 && healAmt > 0) {
                    healAmt = Math.floor(healAmt * (1 + masterChefLvl * 0.20));
                }
                if (this.state && this.state.hardcoreMode && healAmt > 0) {
                    healAmt = Math.max(1, Math.floor(healAmt * 0.75));
                }
                const seasonHealMult = (typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getHealMult(this.state) : 1;
                if (seasonHealMult !== 1 && healAmt > 0) {
                    healAmt = Math.max(1, Math.floor(healAmt * seasonHealMult));
                }

                const effectiveMax = this.state.maxHp - (this.state.rads || 0);
                
                if(itemDef.effect === 'heal' && this.state.hp >= effectiveMax) { 
                    UI.log("Gesundheit voll.", "text-gray-500"); return; 
                } 
                
                let countToUse = 1;
                if (mode === 'max' && healAmt > 0) {
                    const missing = effectiveMax - this.state.hp;
                    if (missing > 0) {
                        countToUse = Math.ceil(missing / healAmt);
                        if (countToUse > invItem.count) countToUse = invItem.count;
                    } else { countToUse = 0; }
                }

                if (countToUse > 0) {
                    const totalHeal = healAmt * countToUse;
                    if(totalHeal > 0) this.state.hp = Math.min(effectiveMax, this.state.hp + totalHeal); 
                    
                    if(itemDef.effect === 'heal_rad' && itemDef.rad) {
                        let perUnitRad = itemDef.rad;
                        const ironBellyLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('iron_belly') : 0;
                        if (perUnitRad > 0 && ironBellyLvl > 0) {
                            perUnitRad = Math.max(1, Math.round(perUnitRad * Math.max(0.25, 1 - ironBellyLvl * 0.20)));
                        }
                        this.addRadiation(perUnitRad * countToUse);
                    }
                    if(itemDef.effect === 'buff') {
                        this.applyBuff(itemDef);
                        if (totalHeal > 0) UI.log(`Verwendet: ${countToUse}x ${itemDef.name} (+${totalHeal} HP)`, "text-blue-400");
                    } else {
                         UI.log(`Verwendet: ${countToUse}x ${itemDef.name} (+${totalHeal} HP)`, "text-blue-400"); 
                    }
                    if (itemDef.vaultO2Restore && window.VaultNetwork && typeof window.VaultNetwork.restoreO2 === 'function') {
                        window.VaultNetwork.restoreO2(this.state, itemDef.vaultO2Restore);
                    }
                    this.removeFromInventory(invItem.id, countToUse);
                }
            } 
        } 
        else {
            const validSlots = ['weapon', 'body', 'head', 'legs', 'feet', 'arms'];
            if(validSlots.includes(itemDef.type)) {
                const slot = itemDef.slot || itemDef.type;
                if (slot === 'weapon' && typeof window !== 'undefined' && window.SeasonModifiers && !window.SeasonModifiers.isWeaponAllowed(this.state, invItem.id)) {
                    if (typeof UI !== 'undefined' && UI.log) {
                        UI.log('🔧 Modifikator „Nur Rohrwaffen“ aktiv: Nur Fäuste & Rohrwaffen erlaubt!', 'text-amber-400 font-bold');
                    }
                    return;
                }
                let oldEquip = this.state.equip[slot];
                
                if(oldEquip && oldEquip.id !== "fists" && oldEquip.id !== "vault_suit") {
                    if(oldEquip._fromInv && oldEquip._fromInv.id) this.state.inventory.push(oldEquip._fromInv);
                    else {
                        const fallbackId = oldEquip.id || Object.keys(this.items).find(k => this.items[k].name === oldEquip.name);
                        if(oldEquip.uid || oldEquip.mods || oldEquip.props) {
                             const { _fromInv, ...rest } = oldEquip;
                             if (fallbackId) this.state.inventory.push({ ...rest, id: fallbackId, count: 1, isNew: true });
                        } else if (fallbackId) {
                             this.state.inventory.push({id: fallbackId, count: 1, isNew: true});
                        }
                    }
                } 
                
                this.state.inventory.splice(index, 1);
                
                // [FIX] Speichere das ganze Inventar-Item im Slot (enthält Stats)
                const equipObject = { ...itemDef, ...invItem, _fromInv: invItem, count: 1 }; 
                this.state.equip[slot] = equipObject;
                
                const displayName = invItem.name || itemDef.name; // Nimm Custom Namen zuerst
                UI.log(`Ausgerüstet: ${displayName}`, "text-yellow-400"); 
                
                this.recalcStats();
                const effectiveMax = this.state.maxHp - (this.state.rads || 0);
                if(this.state.hp > effectiveMax) this.state.hp = effectiveMax;
            }
        } 
        
        this.updateWeight();
        UI.update(); 
        if(this.state.view === 'inventory') UI.renderInventory(); 
        this.saveGame(); 
    },

    switchToBestMelee: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const oldWeapon = this.state.equip.weapon;
        const oldName = (oldWeapon && oldWeapon.name && oldWeapon.id !== 'fists') 
            ? (oldWeapon.props?.name || oldWeapon.name) 
            : "Fernkampfwaffe";

        if(!this.state.inventory || this.state.inventory.length === 0) {
            const fists = this.items['fists'] ? { ...this.items['fists'] } : { id: 'fists', name: 'Fäuste', baseDmg: 2, type: 'weapon' };
            this.state.equip.weapon = fists;
            UI.log("Waffe abgelegt. Nutze Fäuste.", "text-red-500 font-bold");
            if(typeof UI.update === 'function') UI.update();
            return;
        }

        let bestWeapon = null;
        let bestDmg = -1;
        let bestIndex = -1;

        this.state.inventory.forEach((item, idx) => {
            const def = this.items[item.id];
            if (!def) return;
            if (typeof window !== 'undefined' && window.SeasonModifiers && !window.SeasonModifiers.isWeaponAllowed(this.state, item.id)) return;

            const type = def.type ? def.type.toLowerCase() : '';
            const isWeaponType = type === 'weapon' || type === 'melee' || type === 'weapon_melee' || type.includes('weapon');
            const needsAmmo = (item.ammoType || def.ammoType) && (item.ammoType || def.ammoType) !== 'none';

            if (isWeaponType && !needsAmmo) {
                // [FIX] Nutze echte Item Stats - der Katalog führt baseDmg,
                // nicht dmg. Ohne diesen Zweig lag jede Nahkampfwaffe bei 0 und
                // switchToBestMelee nahm irgendeine statt der besten.
                let dmg = def.baseDmg || def.dmg || item.dmg || 0;
                if (item.props && item.props.dmgMult) dmg *= item.props.dmgMult;
                
                if (dmg > bestDmg) {
                    bestDmg = dmg;
                    bestWeapon = item;
                    bestIndex = idx;
                }
            }
        });

        if (bestWeapon) {
            this.useItem(bestIndex); 
            const newName = bestWeapon.name || bestWeapon.props?.name || this.items[bestWeapon.id].name;
            UI.log(`${newName} wurde statt ${oldName} angelegt (Munition leer)`, "text-yellow-400 blink-red");
        } else {
            const fists = this.items['fists'] ? { ...this.items['fists'] } : { id: 'fists', name: 'Fäuste', baseDmg: 2, type: 'weapon' };
            this.state.equip.weapon = fists;
            UI.log("Keine Nahkampfwaffe gefunden! Du kämpfst mit Fäusten!", "text-red-500");
        }
        if(typeof UI.update === 'function') UI.update();
    },

    // Die Belohnung des Glücksspiels liegt in game_char_logic.js (dort mit
    // klaren Stufen und ohne Zufalls-Abbruch). Die frühere Fassung an dieser
    // Stelle war durch die Ladereihenfolge wirkungslos und ist entfernt.
    // Die wiederverwendbare Erzeugung legendärer Waffen steht unten in
    // createLegendaryItem() und wird von beiden Wegen genutzt.

    createLegendaryItem: function(baseId = null) {
        // Ohne Vorgabe zufällig eine Basiswaffe wählen. Nur IDs verwenden, die
        // im Katalog existieren - 'pistol' und 'rifle' gibt es dort nicht.
        const bases = ['pipe_pistol', 'hunting_rifle', 'shotgun', 'machete', 'super_sledge'];
        if (!baseId) baseId = bases[Math.floor(Math.random() * bases.length)];
        const baseItem = this.items[baseId];

        if(!baseItem) return;

        const prefixes = [
            { name: "Brutale", dmgMod: 1.3, desc: "+30% Schaden" },
            { name: "Doppelschuss", dmgMod: 1.5, ammoMod: 2, desc: "Doppelter Schaden, doppelter Verbrauch" },
            { name: "Vampir", hpDrain: 5, desc: "Heilt 5 TP pro Treffer" },
            { name: "Atomare", dmgMod: 1.2, rads: 5, desc: "Verstrahlt den Gegner" },
            { name: "Leichte", weightMod: 0.5, desc: "50% weniger Gewicht" }
        ];

        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        
        // [WICHTIG] Das Legendäre Item bauen und Werte festschreiben
        const legendaryItem = JSON.parse(JSON.stringify(baseItem));
        
        legendaryItem.id = baseId; 
        legendaryItem.uid = 'LEGEND_' + Date.now(); 
        legendaryItem.name = `${prefix.name} ${baseItem.name} ★`;
        legendaryItem.isLegendary = true;
        legendaryItem.desc = prefix.desc;
        // Der Katalog führt Waffen mit `baseDmg` und `cost`, nicht mit `dmg`
        // und `value`. Vorher wurde `baseItem.dmg || 1` gerechnet - bei einem
        // Plasmagewehr (baseDmg 45) kam so Schaden 1 heraus, ein legendäres
        // Item war schwächer als eine Rohrpistole. `value` statt `cost` machte
        // ein 900-KK-Gewehr zum 50-KK-Item (docs/BEFUNDE.md, 9).
        const basisSchaden = baseItem.baseDmg || baseItem.dmg || 1;
        const basisWert = baseItem.cost || baseItem.value || 10;
        legendaryItem.value = basisWert * 5;

        // `dmg` wird nur gesetzt, wenn das Präfix den Schaden verändert. Sonst
        // bleibt das Feld weg, damit getWeaponStats den Katalogwert nimmt -
        // ein gesetztes `dmg: 1` würde ihn überschreiben.
        if(prefix.dmgMod) legendaryItem.dmg = Math.floor(basisSchaden * prefix.dmgMod);
        else delete legendaryItem.dmg;

        legendaryItem.ammoType = baseItem.ammoType; 
        if(prefix.ammoMod) legendaryItem.ammoCost = (baseItem.ammoCost || 1) * prefix.ammoMod;
        else legendaryItem.ammoCost = baseItem.ammoCost || 1;

        if(prefix.hpDrain) legendaryItem.effectHeal = prefix.hpDrain;
        if(prefix.rads) legendaryItem.effectRad = prefix.rads;
        if(prefix.weightMod) legendaryItem.weight = (baseItem.weight || 1) * prefix.weightMod;

        // Custom Item hinzufügen
        this.addToInventory(legendaryItem, 1);
        return legendaryItem;
    },

    // Legt einen Buff aus einem Verbrauchsgut an. Vorher schrieb useItem nur
    // "(Effekte noch WIP)" ins Log und verbrauchte das Item - Buffout, Jet,
    // Rad-X und Stealth Boy (zusammen 310 KK Ladenwert) hatten keine Wirkung
    // (docs/BALANCE_BEFUNDE.md, B3).
    applyBuff: function(itemDef) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return false;
        if (!this.state.buffs) this.state.buffs = [];

        const bonus = itemDef.bonus || {};
        if (Object.keys(bonus).length === 0) return false;

        // Halbe Stunde, wenn die Daten keine Dauer nennen. Ohne Ablauf wäre
        // ein 40-KK-Getränk eine dauerhafte Attributserhöhung.
        const sekunden = itemDef.duration || 1800;
        const vorhanden = this.state.buffs.find(b => b.id === itemDef.id);

        if (vorhanden) {
            // Nochmal genommen: die Zeit läuft weiter, der Wert bleibt.
            vorhanden.expires = Date.now() + sekunden * 1000;
        } else {
            this.state.buffs.push({ id: itemDef.id, name: itemDef.name, bonus, expires: Date.now() + sekunden * 1000 });
        }

        const beschreibung = Object.entries(bonus).map(([k, v]) => `${k}+${v}`).join(', ');
        const minuten = Math.round(sekunden / 60);
        UI.log(`${itemDef.name}: ${beschreibung} für ${minuten} Min.`, "text-pink-400 font-bold");
        this.recalcStats();
        return true;
    },

    // Summe aller noch laufenden Buffs für einen Schlüssel.
    buffBonus: function(key) {
        if (!this.state || !Array.isArray(this.state.buffs)) return 0;
        const jetzt = Date.now();
        let summe = 0;
        for (const buff of this.state.buffs) {
            if (!buff || !buff.bonus) continue;
            if (buff.expires && buff.expires <= jetzt) continue;
            if (typeof buff.bonus[key] === 'number') summe += buff.bonus[key];
        }
        return summe;
    },

    // Abgelaufene Buffs entfernen. Wird von getStat und recalcStats gerufen,
    // damit kein Zeitgeber nötig ist.
    pruneBuffs: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !Array.isArray(this.state.buffs)) return false;
        const jetzt = Date.now();
        const vorher = this.state.buffs.length;
        this.state.buffs = this.state.buffs.filter(b => !b.expires || b.expires > jetzt);
        return this.state.buffs.length !== vorher;
    },

    // Anzeige des zuletzt erzeugten legendären Items
    announceLegendary: function(legendaryItem) {
        UI.log("LEGENDÄRES ITEM ERHALTEN!", "text-yellow-400 font-bold animate-pulse");
        if(typeof UI.showItemOverlay === 'function') UI.showItemOverlay(legendaryItem);
    },
    
    updateWeight: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.player) return;
        let w = 0;
        if(this.state.inventory) {
            this.state.inventory.forEach(i => {
                const weight = (i.weight !== undefined) ? i.weight : (this.items[i.id] ? this.items[i.id].weight : 0);
                w += weight * (i.count || 1);
            });
        }
        this.state.player.carryWeight = Math.floor(w * 10) / 10;
    }
});

// Alias für Kompatibilität
Game.addItem = Game.addToInventory;

// ============================================================================
// Welle 1: 2 Ausrüstungs-Loadouts (EquipLoadouts)
// ============================================================================
window.EquipLoadouts = {
    SLOTS: ['back', 'weapon', 'body', 'head', 'arms', 'legs', 'feet'],
    DEFAULT_NAMES: { 1: '⚔️ KAMPF', 2: '☢️ ÖDLAND' },

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!s.loadouts || typeof s.loadouts !== 'object') {
            s.loadouts = {
                1: { name: this.DEFAULT_NAMES[1], slots: null },
                2: { name: this.DEFAULT_NAMES[2], slots: null }
            };
        }
        for (const k of [1, 2]) {
            if (!s.loadouts[k] || typeof s.loadouts[k] !== 'object') {
                s.loadouts[k] = { name: this.DEFAULT_NAMES[k], slots: null };
            }
            if (!s.loadouts[k].name) s.loadouts[k].name = this.DEFAULT_NAMES[k];
        }
        return s.loadouts;
    },

    _sig: function(item) {
        if (!item || !item.id) return null;
        return {
            id: item.id,
            uid: item.uid || null,
            name: (item.props && item.props.name) || item.name || null,
            isLegendary: Boolean(item.isLegendary || (item.props && item.props.legendaryAffix)),
            modsKey: item.mods ? JSON.stringify(item.mods) : null
        };
    },

    _matches: function(item, sig, strict = true) {
        if (!item || !sig) return false;
        if (item.id !== sig.id) return false;
        if (!strict) return true;
        if (sig.uid && item.uid && item.uid !== sig.uid) return false;
        if (sig.isLegendary !== Boolean(item.isLegendary || (item.props && item.props.legendaryAffix))) return false;
        const mKey = item.mods ? JSON.stringify(item.mods) : null;
        if (sig.modsKey && mKey !== sig.modsKey) return false;
        return true;
    },

    save: function(slotNum) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = Game.state;
        const loadouts = this.ensureState(s);
        if (!s || !loadouts || !loadouts[slotNum] || !s.equip) return false;
        const snap = {};
        for (const slot of this.SLOTS) {
            snap[slot] = this._sig(s.equip[slot]);
        }
        loadouts[slotNum].slots = snap;
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('open');
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`⚡ Loadout ${slotNum} (${loadouts[slotNum].name}) gespeichert.`, 'text-cyan-300 font-bold');
            if (UI.showToast) UI.showToast(`⚡ ${loadouts[slotNum].name} gespeichert`, 'text-cyan-300');
            if (s.view === 'char' && UI.renderStats) UI.renderStats('stats');
            if (UI.DesktopDock && typeof UI.DesktopDock.render === 'function') UI.DesktopDock.render(true);
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    clear: function(slotNum) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = Game.state;
        const loadouts = this.ensureState(s);
        if (!s || !loadouts || !loadouts[slotNum]) return false;
        loadouts[slotNum].slots = null;
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`Loadout ${slotNum} (${loadouts[slotNum].name}) geleert.`, 'text-green-600');
            if (s.view === 'char' && UI.renderStats) UI.renderStats('stats');
            if (UI.DesktopDock && typeof UI.DesktopDock.render === 'function') UI.DesktopDock.render(true);
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    apply: function(slotNum) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = Game.state;
        const loadouts = this.ensureState(s);
        const entry = loadouts && loadouts[slotNum];
        if (!s || !entry || !entry.slots || !s.equip) {
            if (typeof UI !== 'undefined') {
                if (UI.log) UI.log(`Loadout ${slotNum} ist noch leer — zuerst speichern.`, 'text-yellow-400');
                if (UI.showToast) UI.showToast(`Loadout ${slotNum} ist leer`, 'text-yellow-400');
            }
            return false;
        }
        let changed = 0;
        const missing = [];
        // Pass 1: Auszurüstende Slots (back zuerst, damit maximale Trageplätze direkt aktiv sind)
        for (const slot of this.SLOTS) {
            const sig = entry.slots[slot];
            if (!sig) continue;
            const cur = s.equip[slot];
            if (this._matches(cur, sig, true)) continue;
            // Permanente Basisgegenstände (fists / vault_suit) falls aktuell nicht angelegt
            if ((sig.id === 'fists' || sig.id === 'vault_suit') && Game.items && Game.items[sig.id]) {
                if (cur && cur.id !== 'fists' && cur.id !== 'vault_suit' && typeof Game.unequipItem === 'function') {
                    Game.unequipItem(slot);
                }
                if (!s.equip[slot] || s.equip[slot].id !== sig.id) {
                    s.equip[slot] = { ...Game.items[sig.id], id: sig.id };
                    changed++;
                }
                continue;
            }
            const inv = Array.isArray(s.inventory) ? s.inventory : [];
            let idx = inv.findIndex(it => this._matches(it, sig, true));
            if (idx === -1) idx = inv.findIndex(it => this._matches(it, sig, false));
            if (idx !== -1 && typeof Game.useItem === 'function') {
                Game.useItem(idx);
                changed++;
            } else {
                const label = sig.name || (Game.items && Game.items[sig.id]?.name) || sig.id;
                missing.push(label);
            }
        }
        // Pass 2: Im Loadout leere Slots ablegen (back zuletzt, damit Inventarplätze nicht vorher schrumpfen)
        const unequipOrder = [...this.SLOTS].reverse();
        for (const slot of unequipOrder) {
            if (entry.slots[slot]) continue;
            const cur = s.equip[slot];
            if (cur && cur.id && cur.id !== 'fists' && cur.id !== 'vault_suit' && typeof Game.unequipItem === 'function') {
                if (Game.getUsedSlots() < Game.getMaxSlots()) {
                    Game.unequipItem(slot);
                    changed++;
                }
            }
        }
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game.updateWeight === 'function') Game.updateWeight();
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('open');
        if (typeof UI !== 'undefined') {
            const missText = missing.length ? ` (fehlt: ${missing.join(', ')})` : '';
            const statusMsg = changed
                ? `⚡ ${entry.name} geladen (${changed} Slot(s))${missText}`
                : (missing.length ? `⚠ ${entry.name}: ${missing.join(', ')} nicht im Rucksack` : `⚡ ${entry.name} bereits aktiv`);
            if (UI.log) UI.log(statusMsg, missing.length ? 'text-yellow-300' : 'text-[#39ff14] font-bold');
            if (UI.showToast) UI.showToast(statusMsg, missing.length ? 'text-yellow-300' : 'text-[#39ff14]');
            if (UI.update) UI.update();
            if (s.view === 'char' && UI.renderStats) UI.renderStats('stats');
            if (s.view === 'inventory' && UI.renderInventory) UI.renderInventory();
            if (UI.DesktopDock && typeof UI.DesktopDock.render === 'function') UI.DesktopDock.render(true);
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    getSummary: function(slotNum, state) {
        const loadouts = this.ensureState(state);
        const entry = loadouts && loadouts[slotNum];
        if (!entry || !entry.slots) return 'Leer';
        const w = entry.slots.weapon;
        const b = entry.slots.body;
        const bp = entry.slots.back;
        const wName = w ? (w.name || (typeof Game !== 'undefined' && Game.items?.[w.id]?.name) || w.id) : 'Fäuste';
        const bName = b ? (b.name || (typeof Game !== 'undefined' && Game.items?.[b.id]?.name) || b.id) : 'Keine Rüstung';
        const bpName = bp ? (bp.name || (typeof Game !== 'undefined' && Game.items?.[bp.id]?.name) || bp.id) : '';
        return bpName ? `${wName} · ${bName} · ${bpName}` : `${wName} · ${bName}`;
    }
};

// ============================================================================
// Monat 9: Seasons & Freiwillige Ödland-Modifikatoren
// ============================================================================
window.SeasonModifiers = {
    PIPE_WEAPON_IDS: new Set(['fists', 'pipe_pistol', 'pipe_rifle', 'pipe_revolver', 'pipe_sniper', 'pipe_wrench']),
    MODIFIERS: {
        rad_winter: {
            id: 'rad_winter',
            icon: '❄️',
            label: 'Radioaktiver Winter',
            shortDesc: '+30% XP · häufigere RAD-Stürme · +40% RAD · -1 Sicht im Freien',
            xpBonusPct: 30,
            radMult: 1.4,
            losMod: -1,
            trophyLabel: '❄️ WINTER-TROPHÄE',
            cls: 'border-cyan-400 text-cyan-200 bg-cyan-950/45'
        },
        pipe_only: {
            id: 'pipe_only',
            icon: '🔧',
            label: 'Nur Rohrwaffen',
            shortDesc: '+25% XP · +25% Rohrwaffen-DMG · nur Fäuste & Rohrwaffen erlaubt',
            xpBonusPct: 25,
            pipeDmgMult: 1.25,
            pipeOnly: true,
            trophyLabel: '🔧 ROHR-MEISTER',
            cls: 'border-amber-400 text-amber-200 bg-amber-950/45'
        },
        iron_scavenger: {
            id: 'iron_scavenger',
            icon: '🦴',
            label: 'Eiserner Plünderer',
            shortDesc: '+20% XP · +15% Plünder-Beute · -20% Heilung durch Nahrung/Chems',
            xpBonusPct: 20,
            healMult: 0.8,
            lootMult: 1.15,
            trophyLabel: '🦴 PLÜNDERER-KRONE',
            cls: 'border-lime-400 text-lime-200 bg-lime-950/45'
        }
    },

    getCurrentSeasonKey: function(date) {
        const d = date instanceof Date ? date : new Date();
        const yyyy = d.getUTCFullYear();
        const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
        return `${yyyy}-${mm}`;
    },

    normalizeId: function(id) {
        const key = String(id || '').trim();
        return this.MODIFIERS[key] ? key : null;
    },

    getModifier: function(idOrState) {
        const raw = (idOrState && typeof idOrState === 'object') ? idOrState.seasonModifier : idOrState;
        const key = this.normalizeId(raw);
        return key ? this.MODIFIERS[key] : null;
    },

    isWeaponAllowed: function(state, itemId) {
        const mod = this.getModifier(state);
        if (!mod || !mod.pipeOnly) return true;
        const id = String(itemId || '').trim().toLowerCase();
        if (!id) return true;
        return this.PIPE_WEAPON_IDS.has(id);
    },

    getXpBonusMult: function(state) {
        const mod = this.getModifier(state);
        return mod ? (1 + (Number(mod.xpBonusPct || 0) / 100)) : 1;
    },

    getRadMult: function(state) {
        const mod = this.getModifier(state);
        return (mod && Number.isFinite(mod.radMult)) ? mod.radMult : 1;
    },

    getHealMult: function(state) {
        const mod = this.getModifier(state);
        return (mod && Number.isFinite(mod.healMult)) ? mod.healMult : 1;
    },

    getLootMult: function(state) {
        const mod = this.getModifier(state);
        return (mod && Number.isFinite(mod.lootMult)) ? mod.lootMult : 1;
    },

    getPipeDmgMult: function(state, weaponId) {
        const mod = this.getModifier(state);
        if (!mod || !mod.pipeOnly) return 1;
        const id = String(weaponId || '').trim().toLowerCase();
        return this.PIPE_WEAPON_IDS.has(id) ? (mod.pipeDmgMult || 1.25) : 1;
    },

    getSeasonSummary: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const mod = this.getModifier(s);
        const seasonKey = (s && s.seasonKey) ? String(s.seasonKey) : this.getCurrentSeasonKey();
        if (!mod) {
            return {
                active: false,
                seasonKey,
                modifierId: null,
                icon: '',
                label: 'Kein Modifikator',
                shortDesc: 'Standard-Ödland-Regeln',
                xpBonusPct: 0,
                trophyLabel: '',
                trophyUnlocked: false,
                cls: 'border-green-900/60 text-green-600 bg-green-950/15'
            };
        }
        const lvl = Number((s && s.lvl) || 1);
        const bossesKilled = Number((s && s.statsLog && s.statsLog.bossesKilled) || 0);
        const trophyUnlocked = lvl >= 5 || bossesKilled >= 1;
        return {
            active: true,
            seasonKey,
            modifierId: mod.id,
            icon: mod.icon,
            label: `${mod.icon} ${mod.label}`,
            shortDesc: mod.shortDesc,
            xpBonusPct: mod.xpBonusPct || 0,
            trophyLabel: mod.trophyLabel,
            trophyUnlocked,
            cls: mod.cls
        };
    }
};

// ============================================================================
// Welle 5: Ödland-Chronik, 12 Langzeit-Abzeichen & Hardcore-Siegel
// ============================================================================
window.WastelandChronicle = {
    MAX_ENTRIES: 24,

    ensureStatsLog: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!s.statsLog || typeof s.statsLog !== 'object') s.statsLog = {};
        if (!Array.isArray(s.statsLog.chronicle)) s.statsLog.chronicle = [];
        return s.statsLog;
    },

    record: function(state, icon, text) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const log = this.ensureStatsLog(s);
        if (!log || !text) return null;
        const cleanText = String(text).trim().slice(0, 96);
        if (!cleanText) return null;
        const entry = {
            ts: Date.now(),
            lvl: Number(s.lvl || 1),
            icon: String(icon || '📜'),
            text: cleanText
        };
        const latest = log.chronicle[0];
        if (latest && latest.text === entry.text && latest.lvl === entry.lvl) return latest;
        log.chronicle.unshift(entry);
        if (log.chronicle.length > this.MAX_ENTRIES) {
            log.chronicle.length = this.MAX_ENTRIES;
        }
        return entry;
    },

    getBadges: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return [];
        const eq = s.equip || {};
        const stats = s.statsLog || {};
        const kills = Number(s.kills || 0);
        const bountiesDone = Number((s.bounties && s.bounties.completed) || 0);
        const compCount = (window.CompanionSystem && typeof window.CompanionSystem.getUnlocked === 'function')
            ? window.CompanionSystem.getUnlocked(s).length
            : (s.companions && Array.isArray(s.companions.unlocked) ? s.companions.unlocked.length : 0);
        const modded = !!(eq.weapon && eq.weapon.mods && Object.values(eq.weapon.mods).some(Boolean));
        const campLvl = (s.camp && s.camp.level) || 0;
        const bestiaryKeys = s.bestiary ? Object.keys(s.bestiary).filter(k => (s.bestiary[k]?.kills || 0) > 0).length : 0;
        const bossesKilled = Number(stats.bossesKilled || 0);
        const apexKilled = Number(stats.apexKilled || 0)
            + ((s.apexDefeated && Array.isArray(s.apexDefeated)) ? s.apexDefeated.length : 0);
        const forged = Number(stats.forgedCount || 0) > 0
            || Boolean(eq.weapon && (eq.weapon.isLegendary || (eq.weapon.props && eq.weapon.props.legendaryAffix)))
            || Boolean(eq.body && (eq.body.isLegendary || (eq.body.props && eq.body.props.legendaryAffix)));
        const dungeonsCleared = Number(stats.dungeonsCleared || 0);
        const exploredCount = s.explored ? Object.keys(s.explored).length : 0;
        const completed = Array.isArray(s.completedQuests) ? s.completedQuests : [];
        const legendDone = (Number(s.lvl || 1) >= 10 && kills >= 25) || completed.includes('q_wasteland_legend');

        return [
            { id: 'slayer', ok: kills >= 15, label: 'KAMMERJÄGER', hint: '15+ Gegner besiegt', progressText: `${Math.min(kills, 15)}/15`, howTo: 'Besiege insgesamt 15 Gegner im Ödland oder in Dungeons.' },
            { id: 'bounty', ok: bountiesDone >= 5, label: 'KOPFGELDJÄGER', hint: '5+ Kopfgelder', progressText: `${Math.min(bountiesDone, 5)}/5`, howTo: 'Nimm am Schwarzen Brett in Städten Kopfgeld-Aufträge an und schließe 5 davon ab.' },
            { id: 'pack', ok: compCount >= 2, label: 'RUDELFÜHRER', hint: '2+ Begleiter', progressText: `${Math.min(compCount, 2)}/2`, howTo: 'Schalte mindestens 2 Begleiter frei (z. B. Rex, ED-E oder Boone über Quests/Städte).' },
            { id: 'tinker', ok: modded, label: 'TÜFTLER', hint: 'Modifizierte Waffe', progressText: `${modded ? 1 : 0}/1`, howTo: 'Baue an der Werkbank in einer Stadt mindestens 1 Waffen-Mod an deiner aktiven Waffe ein.' },
            { id: 'pioneer', ok: campLvl >= 2, label: 'PIONIER', hint: 'Lager Stufe 2+', progressText: `Stufe ${campLvl}/2`, howTo: 'Errichte ein Zelt-Lager im Ödland und baue es auf Stufe 2 oder höher aus.' },
            { id: 'scholar', ok: bestiaryKeys >= 6, label: 'FORSCHER', hint: '6+ Monsterarten', progressText: `${Math.min(bestiaryKeys, 6)}/6`, howTo: 'Besiege mindestens 6 verschiedene Gegnertypen für dein Bestiarium.' },
            { id: 'boss_hunter', ok: bossesKilled >= 3, label: 'BOSSJÄGER', hint: '3+ Bosse besiegt', progressText: `${Math.min(bossesKilled, 3)}/3`, howTo: 'Besiege 3 Dungeon-Bosse auf Ebene 3+ (Supermarkt, Höhle, Militärbunker, Raider-Lager, Turm).' },
            { id: 'apex_slayer', ok: apexKilled >= 1, label: 'APEX-BEZWINGER', hint: '1+ Apex-Weltboss', progressText: `${Math.min(apexKilled, 1)}/1`, howTo: 'Bezwinge mindestens 1 Apex-Weltboss in den äußeren Gefahrensektoren.' },
            { id: 'master_smith', ok: forged, label: 'MEISTERSCHMIED', hint: 'Legendäre Veredelung ★', progressText: `${forged ? 1 : 0}/1`, howTo: 'Veredle an der Werkbank eine Waffe oder Rüstung mit einem Legendären Modul (★).' },
            { id: 'vault_cracker', ok: dungeonsCleared >= 3, label: 'TRESOR-KNACKER', hint: '3+ Dungeons gecleared', progressText: `${Math.min(dungeonsCleared, 3)}/3`, howTo: 'Schließe 3 komplette Dungeons bis zum Endboss vollständig ab.' },
            { id: 'globetrotter', ok: exploredCount >= 25, label: 'WELTUMSEGLER', hint: '25+ Sektoren erkundet', progressText: `${Math.min(exploredCount, 25)}/25`, howTo: 'Bereise und erkunde mindestens 25 verschiedene Sektoren auf der Weltkarte.' },
            { id: 'wasteland_legend', ok: legendDone, label: 'ÖDLAND-LEGENDE', hint: 'Lvl 10+ & 25 Kills / Endgame', progressText: `Lvl ${Math.min(Number(s.lvl || 1), 10)}/10 · ${Math.min(kills, 25)}/25`, howTo: 'Erreiche Level 10+ und 25 besiegte Gegner oder schließe die Endgame-Quest „Der Schrecken des Ödlands“ ab.' }
        ];
    },

    getHardcoreSeal: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { id: 'SURVIVOR', label: '☢️ ÖDLAND', cls: 'border-green-700 text-[#39ff14]' };
        const lvl = Number(s.lvl || 1);
        const kills = Number(s.kills || 0);
        const stats = s.statsLog || {};
        const bosses = Number(stats.bossesKilled || 0);
        const apex = Number(stats.apexKilled || 0);
        const done = Array.isArray(s.completedQuests) ? s.completedQuests : [];
        if (lvl >= 10 && (bosses >= 3 || apex >= 1 || done.includes('q_wasteland_legend'))) {
            return { id: 'LEGEND', label: '🏆 LEGENDE', cls: 'border-yellow-400 text-yellow-300 bg-yellow-950/40' };
        }
        if (lvl >= 5 && kills >= 15) {
            return { id: 'VETERAN', label: '🛡️ VETERAN', cls: 'border-cyan-400 text-cyan-300 bg-cyan-950/30' };
        }
        return { id: 'SURVIVOR', label: '☢️ ÖDLAND', cls: 'border-green-700 text-[#39ff14] bg-green-950/25' };
    },

    getHardcoreBadge: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const active = Boolean(s && s.hardcoreMode);
        const lvl = Number((s && s.lvl) || 1);
        if (!active) {
            return {
                id: 'standard',
                active: false,
                label: 'STANDARD-ÖDLAND',
                cls: 'border-green-900/60 text-green-600 bg-green-950/15',
                hint: 'Reguläre Ödland-Bedingungen'
            };
        }
        return {
            id: 'hardcore_wasteland',
            active: true,
            label: lvl >= 10 ? '💀 ÖDLAND-EISENMANN' : '💀 HARTER ÖDLAND-MODUS',
            cls: 'border-amber-400 text-amber-300 bg-amber-950/45',
            hint: '+25 % XP · +35 % RAD · -25 % Heilung · knappere Beute'
        };
    },

    getDaysSurvived: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return Math.max(1, Math.floor(Number((s && s.daysSurvived) || 1)));
    },

    formatRunCard: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const sum = this.getSummary(s);
        const name = String((s && s.playerName) || 'SURVIVOR').trim() || 'SURVIVOR';
        const lvl = Math.max(1, Number((s && s.lvl) || 1));
        const seasonPart = sum.season && sum.season.active
            ? ` · ${sum.season.trophyUnlocked ? `🏅 ${sum.season.trophyLabel}` : sum.season.label} (${sum.season.seasonKey})`
            : '';
        const hcPart = sum.hardcoreMode ? ' · 💀 HART' : '';
        const vetPart = sum.veteranBadge && sum.veteranBadge.active ? ` · 🎖️ NG+ ${window.VeteranPrestige.getRoman(sum.veteranTier)}` : '';
        const endingPart = sum.campaignEndingLabel ? ` · ${sum.campaignEndingLabel}` : '';
        const summaryLine = `📜 ${name} (Lvl ${lvl}${hcPart}${vetPart}) — 👹 ${sum.bossesKilled} Bosse · 🗺️ ${sum.exploredCount}/100 Sek. · ☀️ ${sum.daysSurvived} Tage${seasonPart}${endingPart}`;
        return {
            playerName: name,
            lvl,
            veteranTier: sum.veteranTier || 0,
            bossesKilled: sum.bossesKilled,
            exploredCount: sum.exploredCount,
            daysSurvived: sum.daysSurvived,
            dungeonsCleared: sum.dungeonsCleared,
            kills: sum.kills,
            sealLabel: sum.seal ? sum.seal.label : '☢️ ÖDLAND',
            season: sum.season,
            campaignEnding: sum.campaignEnding,
            campaignEndingLabel: sum.campaignEndingLabel,
            summaryLine
        };
    },

    getSummary: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const log = (s && s.statsLog) ? s.statsLog : {};
        const badges = this.getBadges(s);
        const seal = this.getHardcoreSeal(s);
        const hardcoreBadge = this.getHardcoreBadge(s);
        const daysSurvived = this.getDaysSurvived(s);
        const season = (typeof window !== 'undefined' && window.SeasonModifiers)
            ? window.SeasonModifiers.getSeasonSummary(s)
            : { active: false, seasonKey: '', modifierId: null, trophyLabel: '', trophyUnlocked: false };
        const endMap = { republic: '🕊️ NEUE REPUBLIK', citadel: '⚙️ STAHL-DOKTRIN', chaos: '☢️ ENTFESSELTES ÖDLAND' };
        const campaignEnding = (s && s.campaignEnding) ? String(s.campaignEnding) : '';
        const campaignEndingLabel = campaignEnding ? (endMap[campaignEnding] || '👑 FINALE') : '';
        const veteranTier = (typeof window !== 'undefined' && window.VeteranPrestige) ? window.VeteranPrestige.getTier(s) : Math.max(0, Number((s && s.veteranTier) || 0));
        const veteranBadge = (typeof window !== 'undefined' && window.VeteranPrestige) ? window.VeteranPrestige.getSeal(s) : null;
        return {
            badges,
            badgesUnlocked: badges.filter(b => b.ok).length,
            badgesTotal: badges.length,
            seal,
            hardcoreMode: Boolean(s && s.hardcoreMode),
            hardcoreBadge,
            veteranTier,
            veteranBadge,
            daysSurvived,
            season,
            campaignCompleted: Boolean(s && s.campaignCompleted),
            campaignEnding,
            campaignEndingLabel,
            kills: Number((s && s.kills) || 0),
            bossesKilled: Number(log.bossesKilled || 0),
            apexKilled: Number(log.apexKilled || 0),
            dungeonsCleared: Number(log.dungeonsCleared || 0),
            exploredCount: (s && s.explored) ? Object.keys(s.explored).length : 0,
            vatsCrits: Number(log.vatsCrits || 0),
            scrapped: Number(log.scrapped || 0),
            chronicle: Array.isArray(log.chronicle) ? log.chronicle : [],
            deathCause: (s && s.deathCause) ? String(s.deathCause) : ''
        };
    }
};

// ============================================================================
// Einheitliches Rucksack-System: Kapazitäts-Aufschlüsselung, In-Place-Ausbau
// & verlustfreie Übernahme von +1..+5 Upgrades sowie Rüstungs-Mods
// ============================================================================
window.BackpackSystem = {
    TIERS: [
        { id: 'backpack_frame',      tier: 0, recipeId: 'craft_bp_frame',      fromId: null,                branch: 'Basis' },
        { id: 'backpack_leather',    tier: 1, recipeId: 'craft_bp_leather',    fromId: 'backpack_frame',    branch: 'Standard' },
        { id: 'backpack_metal',      tier: 2, recipeId: 'craft_bp_metal',      fromId: 'backpack_leather',  branch: 'Verstärkt' },
        { id: 'backpack_military',   tier: 3, recipeId: 'craft_bp_military',   fromId: 'backpack_metal',    branch: 'Taktik' },
        { id: 'backpack_cargo',      tier: 3, recipeId: 'craft_bp_cargo',      fromId: 'backpack_metal',    branch: 'Lastesel' },
        { id: 'backpack_expedition', tier: 4, recipeId: 'craft_bp_expedition', fromId: 'backpack_military', branch: 'Endgame' }
    ],

    transferCustomData: function(fromBp, toBp) {
        if (!toBp) return toBp;
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[toBp.id] : null;
        const targetBaseName = (def && def.name) || toBp.name || toBp.id;
        toBp._baseName = targetBaseName;
        if (!fromBp) return toBp;

        if (!toBp.props) toBp.props = {};
        const upgLvl = Number(fromBp.upgradeLevel || (fromBp.props && fromBp.props.upgradeLevel) || 0);
        if (upgLvl > 0) toBp.upgradeLevel = upgLvl;
        if (fromBp.mods && typeof fromBp.mods === 'object' && Object.values(fromBp.mods).some(Boolean)) {
            toBp.mods = { ...fromBp.mods };
        }
        if (fromBp.isLegendary || (fromBp.props && fromBp.props.legendaryAffix)) {
            toBp.isLegendary = true;
            if (fromBp.uid) toBp.uid = fromBp.uid;
            if (fromBp.props) {
                for (const k of ['legendaryAffix', 'legendaryLabel', 'legendaryDesc', 'legendaryDef']) {
                    if (fromBp.props[k] !== undefined) toBp.props[k] = fromBp.props[k];
                }
                if (fromBp.props.legendaryBonus) toBp.props.legendaryBonus = { ...fromBp.props.legendaryBonus };
            }
            const starName = targetBaseName.includes('★') ? targetBaseName : `${targetBaseName} ★`;
            toBp._baseName = starName;
            toBp.name = starName;
        }
        delete toBp._preModName;
        delete toBp._preModBonus;
        if (window.ArmorMods && typeof window.ArmorMods.recalcProps === 'function') {
            window.ArmorMods.recalcProps(toBp);
        }
        if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.syncUpgradeProps === 'function') {
            window.EquipmentUpgrade.syncUpgradeProps(toBp);
        }
        return toBp;
    },

    buildTargetBackpack: function(targetId, sourceBp) {
        const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[targetId] : null;
        if (!def) return null;
        const obj = { ...def, id: targetId, count: 1, isNew: true };
        return this.transferCustomData(sourceBp, obj);
    },

    evolveEquipped: function(recipeId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state || !Array.isArray(Game.recipes)) return false;
        const recipe = Game.recipes.find(r => r.id === recipeId);
        if (!recipe) return false;
        if (Number(Game.state.lvl || 1) < Number(recipe.lvl || 1)) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Benötigt Level ${recipe.lvl}!`, 'text-red-500');
            return false;
        }
        const outDef = Game.items && Game.items[recipe.out];
        if (!outDef || outDef.type !== 'back') return false;

        const eqBp = Game.state.equip && Game.state.equip.back;
        const baseBpReqId = Object.keys(recipe.req || {}).find(id => Game.items[id] && Game.items[id].type === 'back');
        const usesEquippedBase = Boolean(baseBpReqId && eqBp && eqBp.id === baseBpReqId);
        if (baseBpReqId && !usesEquippedBase) {
            return Game.craftItem(recipeId);
        }

        const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
        for (const [reqId, needed] of Object.entries(recipe.req || {})) {
            if (usesEquippedBase && reqId === baseBpReqId) continue;
            const have = inv.reduce((sum, it) => sum + (it && it.id === reqId ? (Number(it.count) || 0) : 0), 0);
            if (have < needed) {
                const matName = (Game.items[reqId] && Game.items[reqId].name) || reqId;
                if (typeof UI !== 'undefined' && UI.log) UI.log(`Material fehlt: ${matName} (${have}/${needed})`, 'text-red-500');
                return false;
            }
        }

        for (const [reqId, needed] of Object.entries(recipe.req || {})) {
            if (usesEquippedBase && reqId === baseBpReqId) continue;
            Game.removeFromInventory(reqId, needed);
        }

        const evolved = this.buildTargetBackpack(recipe.out, usesEquippedBase ? eqBp : null);
        if (!evolved) return false;

        // Falls vorher ein anderer Rucksack angelegt war (z. B. beim direkten Bau von Tier 0), ablegen sofern Platz ist
        if (!usesEquippedBase && eqBp) {
            const { _fromInv, ...rest } = eqBp;
            Game.state.inventory.push({ ...rest, count: 1, isNew: true });
        }
        Game.state.equip.back = evolved;

        const hadCarryover = Boolean(usesEquippedBase && (evolved.upgradeLevel || (evolved.mods && Object.values(evolved.mods).some(Boolean))));
        if (typeof Game.updateQuestProgress === 'function') {
            Game.updateQuestProgress('collect', recipe.out, 1);
        }
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game.updateWeight === 'function') Game.updateWeight();
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('craft');
        if (typeof UI !== 'undefined') {
            const nm = (evolved.props && evolved.props.name) || evolved.name || outDef.name;
            const msg = `🎒 Rucksack direkt ausgebaut: ${nm}${hadCarryover ? ' (Upgrades & Mods übernommen!)' : ''}!`;
            if (UI.log) UI.log(msg, 'text-[#39ff14] font-bold');
            if (UI.showToast) UI.showToast(msg, 'text-[#39ff14]');
            if (UI.update) UI.update();
            if (Game.state.view === 'crafting' && UI.renderCrafting) UI.renderCrafting();
            if (Game.state.view === 'inventory' && UI.renderInventory) UI.renderInventory();
            if (Game.state.view === 'char' && UI.renderStats) UI.renderStats(Game.state.charTab || 'stats');
            if (UI.DesktopDock && typeof UI.DesktopDock.render === 'function') UI.DesktopDock.render(true);
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    getCapacityBreakdown: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { used: 0, total: 10, base: 10, str: 0, strongBack: 0, backpackBase: 0, backpackUpg: 0, backpackMods: 0, armorBonus: 0, companion: 0 };
        const str = Number((s.stats && s.stats.STR) || 1);
        const strongBack = (typeof Game !== 'undefined' && typeof Game.getPerkLevel === 'function')
            ? Game.getPerkLevel('strong_back') * 5
            : Number((s.perks && s.perks.strong_back) || 0) * 5;
        let backpackBase = 0;
        let backpackUpg = 0;
        let backpackMods = 0;
        const pack = s.equip && s.equip.back;
        if (pack) {
            const def = (typeof Game !== 'undefined' && Game.items) ? Game.items[pack.id] : null;
            backpackBase = Number((pack.bonus && pack.bonus.slots) || (def && def.bonus && def.bonus.slots) || 0);
            backpackUpg = Number((pack.props && pack.props.upgradeBonus && pack.props.upgradeBonus.slots) || 0);
            backpackMods = Number((pack.props && pack.props.bonus && pack.props.bonus.slots) || 0)
                + Number((pack.props && pack.props.legendaryBonus && pack.props.legendaryBonus.slots) || 0);
        }
        let armorBonus = 0;
        if (s.equip) {
            for (const slot of ['body', 'head', 'arms', 'legs', 'feet']) {
                const piece = s.equip[slot];
                if (!piece || !piece.props) continue;
                armorBonus += Number((piece.props.bonus && piece.props.bonus.slots) || 0);
                armorBonus += Number((piece.props.upgradeBonus && piece.props.upgradeBonus.slots) || 0);
                armorBonus += Number((piece.props.legendaryBonus && piece.props.legendaryBonus.slots) || 0);
            }
        }
        const companion = (window.CompanionSystem && typeof window.CompanionSystem.getSlotBonus === 'function')
            ? window.CompanionSystem.getSlotBonus(s)
            : 0;
        const total = 10 + str + strongBack + backpackBase + backpackUpg + backpackMods + armorBonus + companion;
        const used = Array.isArray(s.inventory) ? s.inventory.length : 0;
        return { used, total, base: 10, str, strongBack, backpackBase, backpackUpg, backpackMods, armorBonus, companion };
    },

    getTierStatusList: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || typeof Game === 'undefined') return [];
        const eqBp = s.equip && s.equip.back;
        const inv = Array.isArray(s.inventory) ? s.inventory : [];
        const recipes = Array.isArray(Game.recipes) ? Game.recipes : [];
        const known = Array.isArray(s.knownRecipes) ? s.knownRecipes : [];

        return this.TIERS.map(t => {
            const def = Game.items && Game.items[t.id];
            const recipe = recipes.find(r => r.id === t.recipeId) || null;
            const isEquipped = Boolean(eqBp && eqBp.id === t.id);
            const inInventory = inv.some(it => it && it.id === t.id);
            const req = (recipe && recipe.req) ? recipe.req : {};
            const reqList = Object.entries(req).map(([matId, needed]) => {
                const matDef = Game.items && Game.items[matId];
                const isBaseBp = Boolean(matDef && matDef.type === 'back');
                const invHave = inv.reduce((sum, it) => sum + (it && it.id === matId ? (Number(it.count) || 0) : 0), 0);
                const eqMatches = Boolean(isBaseBp && eqBp && eqBp.id === matId);
                return {
                    id: matId,
                    name: (matDef && matDef.name) || matId,
                    needed,
                    have: eqMatches ? Math.max(invHave, 1) : invHave,
                    fromEquipped: eqMatches && invHave === 0,
                    ok: (eqMatches || invHave >= needed)
                };
            });
            const reqLvl = Number((recipe && recipe.lvl) || 1);
            const hasLvl = Number(s.lvl || 1) >= reqLvl;
            const isKnown = !recipe || known.includes(recipe.id) || (recipe.lvl <= 5);
            const matsOk = reqList.every(r => r.ok);
            const canDirectEvolve = Boolean(recipe && hasLvl && matsOk && !isEquipped && (!t.fromId || (eqBp && eqBp.id === t.fromId) || inv.some(it => it && it.id === t.fromId)));
            return {
                ...t,
                name: (def && def.name) || t.id,
                desc: (def && def.desc) || '',
                slots: Number((def && def.bonus && def.bonus.slots) || 0),
                reqLvl,
                hasLvl,
                isKnown,
                isEquipped,
                inInventory,
                reqList,
                matsOk,
                canBuild: Boolean(recipe && hasLvl && matsOk && !isEquipped)
            };
        });
    }
};

