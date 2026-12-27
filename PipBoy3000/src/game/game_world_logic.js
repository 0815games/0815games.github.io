// [TIMESTAMP] 2026-01-18 16:00:00 - game_world_logic.js - Camp Kit Trading Blocked

window.GameCampRules = {
    POI_TILES: ['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K'],
    blockReason: function(state) {
        if (!state) return 'Kein aktiver Spielstand.';
        if ((state.dungeonLevel || 0) > 0) return 'In Dungeons und Innenräumen kannst du kein Zelt aufschlagen!';
        const zone = String(state.zone || '');
        if (zone.includes('Stadt') || zone.includes('Geister') || zone.includes('Rusty Springs') || zone.includes('Arroyo') || zone.includes('Zitadelle')) return 'In Siedlungen und Gefahrenzonen ist kein Zelt erlaubt!';
        if (Array.isArray(state.currentMap)) {
            for (let y = 0; y < state.currentMap.length; y++) {
                const row = state.currentMap[y];
                if (!Array.isArray(row)) continue;
                for (let x = 0; x < row.length; x++) {
                    if (this.POI_TILES.includes(row[x])) {
                        return 'In einem Sektor mit POI-Standort kannst du kein Zelt aufschlagen!';
                    }
                }
            }
        }
        if (state.sector && typeof WorldGen !== 'undefined' && WorldGen.locations) {
            const sx = state.sector.x, sy = state.sector.y;
            for (const key of ['vault', 'city', 'oasis', 'citadel', 'ghostTown']) {
                const loc = WorldGen.locations[key];
                if (loc && loc.x === sx && loc.y === sy) {
                    return 'In einem Sektor mit POI-Standort kannst du kein Zelt aufschlagen!';
                }
            }
        }
        return null;
    }
};

window.CaravanTrader = {
    TRADERS: [
        { name: 'Karawanen-Händlerin Mara', specialty: 'Medizin, Chems & Munition', bias: 'meds' },
        { name: 'Fahrender Händler Doc Carter', specialty: 'Stimpacks, RAD-Schutz & Proviant', bias: 'chems' },
        { name: 'Büchsen-Karawane Vex', specialty: 'Waffen-Mods & Taktik-Granaten', bias: 'weapons' },
        { name: 'Ödland-Kaufmann Barnaby', specialty: 'Seltene Bauteile & Werkzeuge', bias: 'materials' },
        { name: 'Rüstungsschmiedin Kora', specialty: 'Rüstungs-Mods & Schutzausrüstung', bias: 'armor' },
        { name: 'Schrotthändler-Trupp Rusty', specialty: 'Munitionspakete & Feldfunde', bias: 'ammo' }
    ],
    NAMES: [
        'Karawanen-Händlerin Mara',
        'Fahrender Händler Doc Carter',
        'Büchsen-Karawane Vex',
        'Ödland-Kaufmann Barnaby',
        'Rüstungsschmiedin Kora',
        'Schrotthändler-Trupp Rusty'
    ],
    ROTATION_MINUTES: 720, // alle 12 Ingame-Stunden zieht eine neue Karawane weiter
    getRotation: function() {
        const mins = (typeof Game !== 'undefined' && Game.state && Number.isFinite(Game.state.worldMinutes))
            ? Game.state.worldMinutes
            : 0;
        return Math.floor(Math.max(0, mins) / this.ROTATION_MINUTES);
    },
    getSectorKey: function(sector) {
        const sx = (sector && Number.isFinite(sector.x)) ? sector.x : 0;
        const sy = (sector && Number.isFinite(sector.y)) ? sector.y : 0;
        return `${sx},${sy}`;
    },
    getSeedForSector: function(sector, rotation = this.getRotation()) {
        const sx = (sector && Number.isFinite(sector.x)) ? sector.x : 0;
        const sy = (sector && Number.isFinite(sector.y)) ? sector.y : 0;
        const ws = (typeof Game !== 'undefined' && Game.state && Number.isFinite(Game.state.worldSeed))
            ? (Game.state.worldSeed % 100000)
            : 1337;
        const rot = Number.isFinite(rotation) ? rotation : 0;
        return Math.abs(((sx + 7) * 92821) ^ ((sy + 11) * 68917) ^ ((rot + 3) * 31337) ^ ws) || 1;
    },
    _rng: function(seed) {
        let s = (seed >>> 0) || 1;
        return function() {
            s = (Math.imul(1664525, s) + 1013904223) >>> 0;
            return s / 4294967296;
        };
    },
    getTraderInfo: function(sector) {
        const rot = this.getRotation();
        const seed = this.getSeedForSector(sector, rot);
        const idx = seed % this.TRADERS.length;
        const trader = this.TRADERS[idx];
        const stock = this.ensureStock(sector);
        return {
            ...trader,
            rotation: rot,
            remainingCount: stock && Array.isArray(stock.items) ? stock.items.length : 0,
            initialCount: stock && Number.isFinite(stock.initialCount) ? stock.initialCount : 0
        };
    },
    getTraderName: function(sector) {
        return this.getTraderInfo(sector).name;
    },
    _buildInventory: function(sector, rotation) {
        if (typeof Game === 'undefined' || !Game.items) return [];
        const seed = this.getSeedForSector(sector, rotation);
        const rnd = this._rng(seed);
        const trader = this.TRADERS[seed % this.TRADERS.length];
        const pick = (arr) => arr.length ? arr[Math.floor(rnd() * arr.length)] : null;
        const existing = (list) => list.filter(id => !!Game.items[id]);

        const weaponMods = Object.keys(Game.items).filter(k => Game.items[k] && Game.items[k].type === 'weapon_mod');
        const armorMods = Object.keys(Game.items).filter(k => Game.items[k] && Game.items[k].type === 'armor_mod');
        const ammoPool = existing(['ammo_10mm', 'ammo_308', 'ammo_shell', 'ammo_micro', 'ammo_cell']);
        const medPool = existing(['stimpack', 'super_stimpack', 'radaway', 'radx']);
        const chemFoodPool = existing(['jet', 'buffout', 'nuka_cola', 'nuka_quantum', 'stealth_boy']);
        const tacticalPool = existing(['frag_grenade', 'emp_grenade', 'flash_grenade', 'lockpick']);
        const matPool = existing(['screws', 'springs', 'circuit', 'adhesive', 'gears', 'titanium', 'nuclear_mat']);
        const bpPool = existing(['bp_stimpack']).filter(id => {
            const rId = Game.items[id] && Game.items[id].recipeId;
            return !rId || !(Game.state && Array.isArray(Game.state.knownRecipes) && Game.state.knownRecipes.includes(rId));
        });

        const chosen = [];
        const usedIds = new Set();
        const addLot = (id, qty, tag) => {
            if (!id || !Game.items[id] || usedIds.has(id)) return false;
            usedIds.add(id);
            const priceMult = Number((0.92 + rnd() * 0.18).toFixed(2));
            chosen.push({ id, qty, tag, priceMult });
            return true;
        };

        // 1-2 Mods (je nach Händler-Spezialität auch Rüstungs-Mods)
        if (trader.bias === 'armor' && armorMods.length) {
            addLot(pick(armorMods), 1, 'RÜSTUNGS-MOD');
            if (rnd() < 0.75) addLot(pick(armorMods), 1, 'RÜSTUNGS-MOD');
            if (weaponMods.length && rnd() < 0.5) addLot(pick(weaponMods), 1, 'WAFFEN-MOD');
        } else if (trader.bias === 'weapons' && weaponMods.length) {
            addLot(pick(weaponMods), 1, 'WAFFEN-MOD');
            if (rnd() < 0.75) addLot(pick(weaponMods), 1, 'WAFFEN-MOD');
            if (armorMods.length && rnd() < 0.5) addLot(pick(armorMods), 1, 'RÜSTUNGS-MOD');
        } else {
            const mixedMods = [...weaponMods, ...armorMods];
            const firstMod = pick(mixedMods);
            if (firstMod) addLot(firstMod, 1, Game.items[firstMod].type === 'armor_mod' ? 'RÜSTUNGS-MOD' : 'WAFFEN-MOD');
            if (rnd() < 0.65) {
                const secondMod = pick(mixedMods);
                if (secondMod) addLot(secondMod, 1, Game.items[secondMod].type === 'armor_mod' ? 'RÜSTUNGS-MOD' : 'WAFFEN-MOD');
            }
        }

        // 1-2 Taktik-Items / Granaten / Werkzeuge
        const tac1 = pick(tacticalPool);
        if (tac1) addLot(tac1, tac1 === 'lockpick' ? (1 + Math.floor(rnd() * 3)) : (1 + (rnd() < 0.35 ? 1 : 0)), Game.items[tac1].type === 'grenade' ? 'GRANATE' : 'WERKZEUG');
        if (rnd() < 0.65) {
            const tac2 = pick(tacticalPool);
            if (tac2) addLot(tac2, tac2 === 'lockpick' ? 2 : 1, Game.items[tac2].type === 'grenade' ? 'GRANATE' : 'WERKZEUG');
        }

        // 1-2 Munitionspakete
        const ammoQtys = { ammo_10mm: 12, ammo_308: 8, ammo_shell: 8, ammo_micro: 14, ammo_cell: 10 };
        const a1 = pick(ammoPool);
        if (a1) addLot(a1, ammoQtys[a1] || 10, 'MUNITION');
        if ((trader.bias === 'ammo' || rnd() < 0.45) && ammoPool.length > 1) {
            const a2 = pick(ammoPool);
            if (a2) addLot(a2, ammoQtys[a2] || 10, 'MUNITION');
        }

        // 1-2 Medizin / Chems / Proviant
        const m1 = pick(medPool);
        if (m1) addLot(m1, m1 === 'super_stimpack' ? 1 : (1 + (rnd() < 0.4 ? 1 : 0)), 'MED');
        if (trader.bias === 'chems' || trader.bias === 'meds' || rnd() < 0.7) {
            const c1 = pick(chemFoodPool);
            if (c1) addLot(c1, 1, c1 === 'nuka_cola' && rnd() < 0.4 ? 'PROVIANT' : 'CHEM / SPEZIAL');
        }

        // 1-2 Materialien / Raritäten
        const matQty = (id) => (id === 'titanium' || id === 'nuclear_mat') ? 1 : (2 + Math.floor(rnd() * 2));
        const mt1 = pick(matPool);
        if (mt1) addLot(mt1, matQty(mt1), 'MATERIAL');
        if (trader.bias === 'materials' || rnd() < 0.7) {
            const mt2 = pick(matPool);
            if (mt2) addLot(mt2, matQty(mt2), 'MATERIAL');
        }

        // Gelegentlich seltenes Bauteil oder Bauplan
        if (rnd() < 0.22 && Game.items.legendary_part) {
            addLot('legendary_part', 1, 'RARITÄT');
        } else if (rnd() < 0.25 && bpPool.length) {
            const bp = pick(bpPool);
            if (bp) addLot(bp, 1, 'BAUPLAN');
        }

        return chosen;
    },
    ensureStock: function(sector) {
        if (typeof Game === 'undefined' || !Game.state) return null;
        if (!Game.state.caravanStock || typeof Game.state.caravanStock !== 'object') {
            Game.state.caravanStock = {};
        }
        const rot = this.getRotation();
        const key = this.getSectorKey(sector);
        const existing = Game.state.caravanStock[key];
        if (existing && existing.rotation === rot && Array.isArray(existing.items)) {
            return existing;
        }
        const items = this._buildInventory(sector, rot);
        const fresh = {
            rotation: rot,
            initialCount: items.length,
            items
        };
        Game.state.caravanStock[key] = fresh;
        return fresh;
    },
    getOffer: function(sector) {
        if (!Game || !Game.items) return [];
        const stock = Game.state ? this.ensureStock(sector) : { items: this._buildInventory(sector, 0) };
        const rawList = (stock && Array.isArray(stock.items)) ? stock.items : [];
        const factor = typeof Game.charismaFaktor === 'function' ? Game.charismaFaktor('kaufen') : 1;
        const caravanLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('caravan_favorite') : 0;
        const buyFactor = factor * Math.max(0.85, 1 - caravanLvl * 0.05);
        return rawList.map(entry => {
            const def = Game.items[entry.id];
            if (!def) return null;
            const mult = Number.isFinite(entry.priceMult) ? entry.priceMult : 1;
            const basePrice = (def.cost || 10) * entry.qty * mult;
            const price = Math.max(1, Math.round(basePrice * buyFactor));
            return { ...entry, def, price };
        }).filter(Boolean);
    },
    buyOffer: function(offerIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const sector = Game.state.sector;
        const stock = this.ensureStock(sector);
        const offers = this.getOffer(sector);
        const offer = offers[offerIndex];
        if (!offer || !stock || !Array.isArray(stock.items)) return false;
        if (Game.state.caps < offer.price) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Nicht genug Kronkorken für dieses Karawanen-Angebot!', 'text-red-500');
            return false;
        }
        const limit = Game.getStackLimit(offer.id);
        const freeInStacks = (Game.state.inventory || [])
            .filter(i => i.id === offer.id && Game.istEinfacherStapel(i))
            .reduce((s, i) => s + Math.max(0, limit - i.count), 0);
        const freeSlots = Math.max(0, Game.getMaxSlots() - Game.getUsedSlots());
        if (offer.qty > freeInStacks + freeSlots * limit) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Rucksack zu voll!', 'text-red-500');
            return false;
        }
        Game.state.caps -= offer.price;
        Game.addToInventory(offer.id, offer.qty);
        // Gekaufter Posten verschwindet aus dem aktuellen Karawanen-Bestand
        const idxInStock = stock.items.findIndex(it => it && it.id === offer.id && it.qty === offer.qty && it.tag === offer.tag);
        if (idxInStock >= 0) stock.items.splice(idxInStock, 1);
        else if (offerIndex >= 0 && offerIndex < stock.items.length) stock.items.splice(offerIndex, 1);
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('caravan', 'any', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`Bei Karawane gekauft: ${offer.qty}x ${offer.def.name} (-${offer.price} KK) — Posten ausverkauft.`, 'text-[#39ff14]');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    previewJunkSale: function() {
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return { count: 0, caps: 0 };
        const cha = typeof Game.charismaFaktor === 'function' ? Game.charismaFaktor('verkaufen') : 1;
        const caravanSellLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('caravan_favorite') : 0;
        const sellFactor = cha * (1 + caravanSellLvl * 0.10);
        let totalCount = 0;
        let totalCaps = 0;
        for (const item of Game.state.inventory) {
            const def = Game.items && Game.items[item.id];
            if (def && def.type === 'junk') {
                const unitPrice = Math.max(1, Math.floor((def.cost || 2) * 0.40 * sellFactor));
                totalCaps += unitPrice * (item.count || 1);
                totalCount += (item.count || 1);
            }
        }
        return { count: totalCount, caps: totalCaps };
    },
    sellAllJunk: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return { count: 0, caps: 0 };
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return { count: 0, caps: 0 };
        const cha = typeof Game.charismaFaktor === 'function' ? Game.charismaFaktor('verkaufen') : 1;
        const caravanSellLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('caravan_favorite') : 0;
        const sellFactor = cha * (1 + caravanSellLvl * 0.10);
        let totalCount = 0;
        let totalCaps = 0;
        const keep = [];
        for (const item of Game.state.inventory) {
            const def = Game.items && Game.items[item.id];
            if (def && def.type === 'junk') {
                const unitPrice = Math.max(1, Math.floor((def.cost || 2) * 0.40 * sellFactor));
                totalCaps += unitPrice * (item.count || 1);
                totalCount += (item.count || 1);
            } else {
                keep.push(item);
            }
        }
        if (totalCount === 0) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Kein Schrott zum Verkaufen im Rucksack.', 'text-yellow-400');
            return { count: 0, caps: 0 };
        }
        Game.state.inventory = keep;
        Game.state.caps += totalCaps;
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('caravan', 'any', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`Karawanen-Schrottankauf (+40% Bonuspreis): ${totalCount}× Schrott für +${totalCaps} KK verkauft!`, 'text-yellow-400 font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return { count: totalCount, caps: totalCaps };
    },
    tuneEquippedWeapon: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state) return false;
        const w = Game.state.equip && Game.state.equip.weapon;
        if (!w || !w.id || w.id === 'fists') {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Rüste zuerst eine richtige Waffe aus (nicht Fäuste)!', 'text-red-500');
            return false;
        }
        if (w.props && w.props.caravanTuned) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Diese Waffe ist bereits karawanen-justiert!', 'text-yellow-400');
            return false;
        }
        const cost = 45;
        if (Game.state.caps < cost) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Feldjustierung kostet ${cost} KK.`, 'text-red-500');
            return false;
        }
        Game.state.caps -= cost;
        if (!w.props) w.props = {};
        w.props.caravanTuned = true;
        if (window.WeaponMods && typeof window.WeaponMods.recalcProps === 'function') {
            window.WeaponMods.recalcProps(w);
        }
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('caravan', 'any', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log('Karawanen-Büchsenmacher: Waffe feldjustiert (+15% DMG, +10% Trefferchance)!', 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return true;
    },
    sendMaterialsToCamp: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return 0;
        if (!Game || !Game.state || !Game.state.camp) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Kein Zelt-Lager aufgebaut, wohin das Brahmin liefern könnte!', 'text-red-500');
            return 0;
        }
        const fee = 25;
        if (Game.state.caps < fee) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Karawanen-Kurier kostet ${fee} KK.`, 'text-red-500');
            return 0;
        }
        let moved = 0;
        for (let i = Game.state.inventory.length - 1; i >= 0; i--) {
            const entry = Game.state.inventory[i];
            const def = Game.items && Game.items[entry.id];
            if (!def || !['component', 'rare', 'junk'].includes(def.type)) continue;
            if (typeof Game.storeInCamp === 'function' && Game.storeInCamp(i)) {
                moved++;
            }
        }
        if (moved === 0) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Nichts zum Versenden (oder Lagertruhe ist voll).', 'text-yellow-400');
            return 0;
        }
        Game.state.caps -= fee;
        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('caravan', 'any', 1);
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`Karawanen-Kurier: ${moved} Material-Stapel sicher in deine Lagertruhe geliefert (-${fee} KK).`, 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return moved;
    },
    getScoutIntelCost: function() {
        const lvl = (typeof Game !== 'undefined' && typeof Game.getPerkLevel === 'function')
            ? Game.getPerkLevel('caravan_favorite')
            : 0;
        return Math.max(90, Math.round((120 * (1 - lvl * 0.08)) / 5) * 5);
    },
    buyScoutIntel: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        if (!Game || !Game.state) return null;
        const fee = this.getScoutIntelCost();
        if (Game.state.caps < fee) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Späher-Karte kostet ${fee} KK.`, 'text-red-500');
            return null;
        }
        if (!Game.state.discoveredPOIs) Game.state.discoveredPOIs = {};
        const sx = Game.state.sector?.x || 0;
        const sy = Game.state.sector?.y || 0;
        const wgSeed = (typeof WorldGen !== 'undefined' && WorldGen._seed) ? WorldGen._seed : 12345;
        const typeNames = { S: 'Supermarkt', H: 'Höhle', A: 'Militärbunker', R: 'Raider-Lager', K: 'Funkturm' };
        const candidates = [];
        for (let dy = -4; dy <= 4; dy++) {
            for (let dx = -4; dx <= 4; dx++) {
                const tx = sx + dx, ty = sy + dy;
                if (tx < 0 || ty < 0 || tx >= 10 || ty >= 10) continue;
                const rng = Math.abs((tx * 17 + ty * 23 + wgSeed) % 100);
                if (rng < 18) {
                    const t = rng < 4 ? 'H' : (rng < 8 ? 'S' : (rng < 11 ? 'A' : (rng < 15 ? 'R' : 'K')));
                    const sk = `${tx},${ty}`;
                    const known = Array.isArray(Game.state.discoveredPOIs[sk]) && Game.state.discoveredPOIs[sk].includes(t);
                    if (!known) {
                        candidates.push({ tx, ty, t, label: typeNames[t], dist: Math.abs(dx) + Math.abs(dy) });
                    }
                }
            }
        }
        candidates.sort((a, b) => a.dist - b.dist);

        const city = typeof WorldGen !== 'undefined' && WorldGen.locations?.city;
        if (city) {
            const cityKnown = Array.isArray(Game.state.discoveredPOIs[`${city.x},${city.y}`]) && Game.state.discoveredPOIs[`${city.x},${city.y}`].includes('C');
            if (!cityKnown) {
                candidates.push({ tx: city.x, ty: city.y, t: 'C', label: 'Rusty Springs', dist: Math.abs(city.x - sx) + Math.abs(city.y - sy) + 0.5 });
            }
        }

        if (candidates.length === 0) {
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log('Späher-Karte: Alle nahen Orte im Umkreis sind dir bereits bekannt (keine KK berechnet).', 'text-yellow-300');
            }
            return [];
        }

        Game.state.caps -= fee;
        const picks = candidates.slice(0, 2);
        const found = [];
        for (const p of picks) {
            const sk = `${p.tx},${p.ty}`;
            if (!Game.state.discoveredPOIs[sk]) Game.state.discoveredPOIs[sk] = [];
            if (!Game.state.discoveredPOIs[sk].includes(p.t)) Game.state.discoveredPOIs[sk].push(p.t);
            found.push(`${p.label} [${p.tx},${p.ty}]`);
            if (typeof Game.addNotebookNote === 'function') {
                Game.addNotebookNote({
                    id: `scout_${p.t}_${p.tx}_${p.ty}`,
                    title: `Späher-Hinweis: ${p.label}`,
                    text: `Karawanen-Späher haben bei Sektor [${p.tx}, ${p.ty}] den Standort „${p.label}“ verzeichnet.`,
                    sectorX: p.tx, sectorY: p.ty, source: 'Karawanen-Späher', category: 'ort'
                });
            }
        }

        if (typeof Game.updateQuestProgress === 'function') Game.updateQuestProgress('caravan', 'any', 1);
        const msg = `Späher-Karte (-${fee} KK): ${found.join(' • ')}`;
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(msg, 'text-yellow-300 font-bold');
            if (UI.update) UI.update();
        }
        Game.saveGame();
        return found;
    }
};

// Camp 2.0: Ausbaustufen über Level 10 (Bastion-Module bis Level 15)
window.CampModules = {
    MAX_LEVEL: 15,

    MODULE_DEFS: [
        { id: 'workbench', minLevel: 11, name: 'Feldtüftler-Werkbank', icon: '🔧', desc: '+1 Bonus-Portion beim Kochen am Lagerfeuer' },
        { id: 'rad_scrubber', minLevel: 12, name: 'RAD-Wäscher-Pylon', icon: '☢️', desc: 'Reinigt beim Schlafen -4 RAD (ab Lv 14: -8, Lv 15: -10)' },
        { id: 'turret', minLevel: 13, name: 'Automatik-Wachturm', icon: '🔫', desc: 'Feuert Eröffnungssalve & +15% V.A.T.S.-Treffer im Sektor-Lager-Umkreis' },
        { id: 'radio_beacon', minLevel: 15, name: 'Langstrecken-Funkbake', icon: '📡', desc: '+20% Sektor-Loot & sofortiges Bastion-Signal' }
    ],

    getTierInfo: function(level) {
        const lvl = Math.max(1, Math.min(this.MAX_LEVEL, Number(level) || 1));
        const title = lvl >= 15 ? 'Ödland-Zitadelle'
            : (lvl >= 13 ? 'Geschützte Redoute'
            : (lvl >= 12 ? 'Dekontaminations-Posten'
            : (lvl >= 11 ? 'Befestigte Bastion'
            : (lvl >= 10 ? 'Luxus-Bunker'
            : (lvl === 1 ? 'Basis-Zelt' : 'Komfort-Zelt')))));
        const healPct = lvl >= 10 ? 100 : Math.min(100, 30 + (lvl - 1) * 8);
        const radCleanse = lvl >= 15 ? 10 : (lvl >= 14 ? 8 : (lvl >= 12 ? 4 : 0));
        const storageSlots = 10 + (lvl - 1) * 5;
        const craftBonusPct = lvl >= 14 ? 25 : (lvl >= 11 ? 15 : 0);
        const turretSupport = lvl >= 13;
        const beaconLuckPct = lvl >= 15 ? 20 : 0;
        const unlockedModules = this.getModulesForLevel(lvl).filter(m => m.unlocked);
        return { level: lvl, title, healPct, radCleanse, storageSlots, craftBonusPct, turretSupport, beaconLuckPct, unlockedModules };
    },

    getModulesForLevel: function(level) {
        const lvl = Math.max(1, Number(level) || 1);
        return this.MODULE_DEFS.map(m => ({ ...m, unlocked: lvl >= m.minLevel }));
    },

    getCampCraftBonus: function(state) {
        const lvl = Number(state?.camp?.level || 0);
        if (lvl >= 14) return 0.25;
        if (lvl >= 11) return 0.15;
        return 0;
    },

    getCampBeaconLuck: function(state) {
        const lvl = Number(state?.camp?.level || 0);
        return lvl >= 15 ? 0.20 : 0;
    },

    isTurretActiveNearPlayer: function(state) {
        if (!state || !state.camp || !state.player || !state.sector || !state.camp.sector) return false;
        if ((state.dungeonLevel || 0) > 0) return false;
        if (typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(state)) return false;
        if (Number(state.camp.level || 1) < 13) return false;
        if (Number(state.camp.sector.x) !== Number(state.sector.x) || Number(state.camp.sector.y) !== Number(state.sector.y)) return false;
        const dist = Math.max(Math.abs((state.player.x || 0) - (state.camp.x || 0)), Math.abs((state.player.y || 0) - (state.camp.y || 0)));
        return dist <= 7;
    }
};

Object.assign(Game, {

    getCampUpgradeCost: function(currentLevel) {
        switch(currentLevel) {
            case 1: return { id: 'junk_metal', count: 25, name: 'Schrott' };
            case 2: return { id: 'cloth', count: 10, name: 'Stoff' };
            case 3: return { id: 'duct_tape', count: 5, name: 'Klebeband' };
            case 4: return { id: 'screws', count: 10, name: 'Schrauben' };
            case 5: return { id: 'gears', count: 10, name: 'Zahnräder' };
            case 6: return { id: 'adhesive', count: 5, name: 'Kleber' };
            case 7: return { id: 'springs', count: 5, name: 'Federn' };
            case 8: return { id: 'circuit', count: 5, name: 'Schaltkreise' };
            case 9: return { id: 'nuclear_mat', count: 3, name: 'Nukleares Material' };
            case 10: return { id: 'titanium', count: 6, name: 'Titan' };
            case 11: return { id: 'copper', count: 8, name: 'Kupfer' };
            case 12: return { id: 'gold_circuit', count: 5, name: 'Gold-Schaltkreis' };
            case 13: return { id: 'ballistic_fiber', count: 6, name: 'Ballistische Faser' };
            case 14: return { id: 'fusion_core', count: 2, name: 'Fusionskern' };
            default: return null;
        }
    },

    deployCamp: function(invIndex, confirmed=false) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.state.camp) { UI.log("Lager existiert bereits!", "text-red-500"); return; }
        const blockMsg = window.GameCampRules?.blockReason(this.state);
        if(blockMsg) { UI.log(blockMsg, "text-red-500"); return; }
        
        if(!Array.isArray(this.state.inventory) || !this.state.inventory.some(item => item.id === 'camp_kit' && (item.count || 0) > 0)) {
            UI.log("Du benötigst einen Zelt-Bausatz.", "text-red-500"); return;
        }

        if(!confirmed) {
             if(typeof UI !== 'undefined' && UI.els.dialog) {
                 UI.els.dialog.style.display = 'flex';
                 UI.els.dialog.innerHTML = `
                    <div class="bg-black/95 border-2 border-yellow-400 p-6 rounded-lg shadow-[0_0_20px_#ffd700] text-center max-w-sm pointer-events-auto relative z-50">
                        <div class="text-4xl mb-4">⛺</div>
                        <h3 class="text-xl font-bold text-yellow-400 mb-2">LAGER ERRICHTEN?</h3>
                        <p class="text-gray-300 text-sm mb-6 leading-relaxed">Der Aufbau ist kostenlos. Der Bausatz bleibt wiederverwendbar im Inventar.</p>
                        <div class="flex gap-4 justify-center">
                            <button onclick="Game.deployCamp(null, true); UI.els.dialog.style.display='none'; UI.els.dialog.innerHTML='';" class="border-2 border-green-500 bg-green-900/40 text-green-400 px-6 py-2 rounded font-bold hover:bg-green-500 hover:text-black transition-all">BAUEN</button>
                            <button onclick="UI.els.dialog.style.display='none'; UI.els.dialog.innerHTML='';" class="border-2 border-red-500 bg-red-900/40 text-red-400 px-6 py-2 rounded font-bold hover:bg-red-500 hover:text-black transition-all">ABBRECHEN</button>
                        </div>
                    </div>
                 `;
             }
             return;
        }

        const startLevel = this.state.savedCampLevel || 1;

        this.state.camp = { 
            sector: { x: this.state.sector.x, y: this.state.sector.y }, 
            x: this.state.player.x, y: this.state.player.y, 
            level: startLevel,
            storage: this.state.savedCampStorage || []
        };
        this.state.savedCampStorage = null;
        if (Array.isArray(this.state.currentMap)) {
            let removedWater = false;
            for (let ty = 0; ty < this.state.currentMap.length; ty++) {
                const row = this.state.currentMap[ty];
                if (!Array.isArray(row)) continue;
                for (let tx = 0; tx < row.length; tx++) {
                    if (row[tx] === 'b' || row[tx] === 'p') {
                        row[tx] = '.';
                        removedWater = true;
                    }
                }
            }
            if (removedWater && typeof this.renderStaticMap === 'function') this.renderStaticMap();
        }
        
        UI.log(`Lager aufgeschlagen! (Stufe ${startLevel})`, "text-green-400 font-bold");
        if (typeof this.updateQuestProgress === 'function') this.updateQuestProgress('camp', 'deploy', 1);
        UI.switchView('camp');
        this.saveGame();
    },

    packCamp: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.camp) return;
        
        this.state.savedCampLevel = this.state.camp.level;
        // Der Schrank reist mit: sonst waeren eingelagerte Sachen beim
        // Einpacken verloren.
        this.state.savedCampStorage = this.state.camp.storage || [];
        
        this.state.camp = null;
        UI.log(`Lager eingepackt. (Level ${this.state.savedCampLevel} gesichert)`, "text-yellow-400");
        UI.switchView('map');
        this.saveGame();
    },

    upgradeCamp: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state.camp) return;
        const maxLvl = window.CampModules ? window.CampModules.MAX_LEVEL : 15;
        const lvl = this.state.camp.level;
        if(lvl >= maxLvl) { UI.log(`Lager ist bereits auf Maximalstufe (${maxLvl})!`, "text-yellow-400"); return; }

        const cost = this.getCampUpgradeCost(lvl);
        if(!cost) { UI.log("Kein weiteres Upgrade verfügbar.", "text-gray-500"); return; }

        const totalOwned = this.state.inventory.reduce((sum, item) => {
            return (item.id === cost.id) ? sum + item.count : sum;
        }, 0);

        if(totalOwned < cost.count) {
             UI.log(`Upgrade benötigt: ${cost.count}x ${cost.name}`, "text-red-500");
             return;
        }

        let remainingCost = cost.count;
        
        for (let i = 0; i < this.state.inventory.length; i++) {
            if (remainingCost <= 0) break;
            
            const item = this.state.inventory[i];
            if (item.id === cost.id) {
                const take = Math.min(item.count, remainingCost);
                item.count -= take;
                remainingCost -= take;
            }
        }
        
        this.state.inventory = this.state.inventory.filter(i => i.count > 0);

        this.state.camp.level++;
        const unlockedMod = window.CampModules
            ? window.CampModules.MODULE_DEFS.find(m => m.minLevel === this.state.camp.level)
            : null;
        UI.log(`Lager verbessert auf Stufe ${this.state.camp.level}!`, "text-green-400 font-bold animate-pulse");
        if (unlockedMod) {
            UI.log(`${unlockedMod.icon} Neues Bastion-Modul freigeschaltet: ${unlockedMod.name} (${unlockedMod.desc})`, "text-cyan-300 font-bold");
        }
        this.saveGame();
        if(typeof UI.renderCamp === 'function') UI.renderCamp();
    },

    // --- Lagerschrank ---
    // Das Lager war eine Basisfunktion: schlafen, kochen, ausbauen. Der
    // Schrank ist der erste echte Ausbau - Stauraum, der mit der Stufe
    // waechst. Er loest das eigentliche Problem des Lagers: das Inventar ist
    // eng (10 + STR + Rucksack), und wer Beute sammelt, muss unterwegs
    // wegwerfen. Bisher half das Lager dabei nicht.
    getCampStorageSlots: function() {
        if(!this.state || !this.state.camp) return 0;
        const lvl = this.state.camp.level || 1;
        return 10 + (lvl - 1) * 5;      // Stufe 1: 10, Stufe 10: 55
    },

    getCampStorage: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.camp) return [];
        if(!Array.isArray(this.state.camp.storage)) this.state.camp.storage = [];
        return this.state.camp.storage;
    },

    getCampStorageUsed: function() {
        return this.getCampStorage().length;
    },

    // Nur ganz einfache Stapel zusammenlegen; Sonderdaten bleiben erhalten.
    campEinfach: function(item) {
        return Object.keys(item).every(k => ['id', 'count', 'isNew'].includes(k));
    },

    storeInCamp: function(invIndex, amount) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.camp) return false;
        const item = this.state.inventory[invIndex];
        if(!item) return false;
        if(item.id === 'camp_kit') { UI.log("Der wiederverwendbare Zelt-Bausatz bleibt im Rucksack.", "text-yellow-400"); return false; }
        const menge = amount === undefined ? item.count : Math.min(item.count, Math.floor(Number(amount)));
        if(!Number.isFinite(menge) || menge <= 0) return false;
        const lager = this.getCampStorage();
        const vorhanden = this.getStackLimit(item.id) > 1 && this.campEinfach(item) ? lager.find(e => e.id === item.id && this.campEinfach(e)) : null;
        if(!vorhanden && lager.length >= this.getCampStorageSlots()) {
            UI.log("Lagertruhe ist voll!", "text-red-500 font-bold"); return false;
        }
        if(vorhanden) vorhanden.count += menge;
        else lager.push(JSON.parse(JSON.stringify({...item, count: menge})));
        item.count -= menge;
        if(item.count <= 0) this.state.inventory.splice(invIndex, 1);
        UI.log(`${menge}x ${item.name || (this.items[item.id] && this.items[item.id].name) || item.id} eingelagert.`, "text-green-300");
        this.updateWeight();
        if(typeof UI.update === 'function') UI.update();
        this.saveGame();
        return true;
    },

    takeFromCamp: function(storageIndex, amount) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.camp) return false;
        const lager = this.getCampStorage();
        const item = lager[storageIndex];
        if(!item) return false;
        const menge = amount === undefined ? item.count : Math.min(item.count, Math.floor(Number(amount)));
        if(!Number.isFinite(menge) || menge <= 0) return false;
        const inventar = this.state.inventory;
        const limit = this.getStackLimit(item.id);
        const einfach = this.campEinfach(item);
        const stapel = einfach ? inventar.filter(e => e.id === item.id && this.campEinfach(e) && e.count < limit) : [];
        const freiImStapel = stapel.reduce((n, e) => n + Math.max(0, limit - e.count), 0);
        const fehlend = Math.max(0, menge - freiImStapel);
        const neuePlaetze = Math.ceil(fehlend / limit);
        if(inventar.length + neuePlaetze > this.getMaxSlots()) {
            UI.log("Inventar voll! Erst Platz schaffen.", "text-red-500"); return false;
        }
        let rest = menge;
        for(const e of stapel) {
            const n = Math.min(rest, limit - e.count); e.count += n; rest -= n;
            if(!rest) break;
        }
        while(rest > 0) {
            const n = Math.min(rest, limit);
            inventar.push(JSON.parse(JSON.stringify({...item, count: n})));
            rest -= n;
        }
        item.count -= menge;
        if(item.count <= 0) lager.splice(storageIndex, 1);
        UI.log(`${menge}x ${item.name || (this.items[item.id] && this.items[item.id].name) || item.id} entnommen.`, "text-green-300");
        this.updateWeight();
        if(typeof UI.update === 'function') UI.update();
        this.saveGame();
        return true;
    },

    trinkWasser: function(type) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || this.state.isGameOver || !['b', 'p'].includes(type)) return false;
        const baseDosis = type === 'b' ? 5 : 10;
        const ironBellyLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('iron_belly') : 0;
        const dosis = ironBellyLvl > 0
            ? Math.max(1, Math.round(baseDosis * Math.max(0.25, 1 - ironBellyLvl * 0.20)))
            : baseDosis;
        // Erst Strahlung, dann Heilung bis zum neuen effektiven Maximum.
        this.addRadiation(dosis);
        if(!this.state.isGameOver) {
            const max = Math.max(0, this.state.maxHp - (this.state.rads || 0));
            const vorher = this.state.hp;
            this.state.hp = Math.min(max, this.state.hp + 20);
            UI.log(`Getrunken: +${Math.max(0, this.state.hp - vorher)} TP, Wasser ist verstrahlt.`, "text-green-300");
            UI.update();
        }
        this.saveGame();
        return true;
    },

    campSchlafVorschau: function() {
        if (!this.state || !this.state.camp || this.state.isGameOver) return null;
        const state = this.state;
        const lvl = state.camp.level || 1;
        const cleanse = (window.CampModules && lvl >= 12) ? window.CampModules.getTierInfo(lvl).radCleanse : 0;
        const dosis = this.strahlungsDosis(5, true);
        const radAfterDose = Math.min(state.maxHp, Math.max(0, (state.rads || 0) + dosis));
        const maxAfterDose = Math.max(0, state.maxHp - radAfterDose);
        const hpAfterDose = Math.min(state.hp, maxAfterDose);
        const toedlich = dosis > 0 && hpAfterDose <= 0;
        const radDanach = toedlich ? radAfterDose : Math.max(0, radAfterDose - cleanse);
        const maxDanach = Math.max(0, state.maxHp - radDanach);
        const hpDanachRad = Math.min(state.hp, maxDanach);
        const prozent = lvl >= 10 ? 100 : Math.min(100, 30 + (lvl - 1) * 8);
        const hpDanach = toedlich ? 0 : Math.min(maxDanach, hpDanachRad + Math.floor(maxDanach * prozent / 100));
        return {dosis, cleanse, radDanach, maxDanach, hpDanach, toedlich};
    },

    restInCamp: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.camp || this.state.isGameOver) return;
        const lvl = this.state.camp.level || 1;
        const dosis = this.strahlungsDosis(5, true);
        this.addRadiation(5);
        if(this.state.isGameOver) { this.saveGame(true); return; }

        const cleanse = (window.CampModules && lvl >= 12) ? window.CampModules.getTierInfo(lvl).radCleanse : 0;
        let cleansed = 0;
        if (cleanse > 0 && (this.state.rads || 0) > 0) {
            const beforeRad = this.state.rads;
            this.state.rads = Math.max(0, beforeRad - cleanse);
            cleansed = beforeRad - this.state.rads;
        }

        const effectiveMax = this.state.maxHp - (this.state.rads || 0);
        let healPct = 30 + ((lvl - 1) * 8); 
        if(lvl >= 10) healPct = 100;
        if(healPct > 100) healPct = 100;

        const healAmount = Math.floor(effectiveMax * (healPct / 100));
        const oldHp = this.state.hp;
        
        this.state.hp = Math.min(effectiveMax, this.state.hp + healAmount);
        const healed = Math.floor(this.state.hp - oldHp);
        const prevMins = Number(this.state.worldMinutes) || 480;
        const nextTotal = prevMins + 480;
        this.state.worldMinutes = nextTotal % 1440;
        this.state.daysSurvived = Math.max(1, Number(this.state.daysSurvived) || 1) + 1;

        UI.log(`Geschlafen (Lager Stufe ${lvl} · Tag ${this.state.daysSurvived}).`, "text-blue-300");
        const radNote = cleansed > 0 ? `+${dosis} RADS / -${cleansed} RAD-Wäscher` : `+${dosis} RADS`;
        UI.log(`Regeneration: ${healPct}% (+${healed} TP) / ${radNote}`, "text-green-400 font-bold");

        UI.update();
        if(typeof UI.renderCamp === 'function') UI.renderCamp();
        this.saveGame(true);
    },

    rest: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return;
        const isSafe = (this.state.view === 'vault' || this.state.view === 'city' || this.state.view === 'clinic' ||
                        (this.state.zone && (this.state.zone.includes("Vault") || this.state.zone.includes("Stadt") || this.state.zone.includes("City"))));

        if(!isSafe) {
            this.addRadiation(10);
            UI.log("Ungeschützt geschlafen: +10 RADS", "text-red-500 font-bold");
        } else {
            UI.log("Sicher geschlafen. Kein RAD Zuwachs.", "text-green-400");
        }

        const effectiveMax = this.state.maxHp - (this.state.rads || 0);
        this.state.hp = effectiveMax; 
        UI.log("Ausgeruht. HP voll (soweit möglich).", "text-blue-400"); 
        UI.update(); 
    },

    // Strahlungsdosis eines Feldes, mit Schutz verrechnet.
    //
    // getrennt von addRadiation, weil kleine Dosen sonst still verschwinden:
    // 4 RAD minus 20 Prozent Gasmaske sind 3,2, und Math.ceil macht daraus
    // wieder 4. Der Schutz waere bei jeder kleinen Dosis wirkungslos
    // (docs/BALANCE_BEFUNDE.md, Nachtrag WOLKEN). Deshalb wird der Rest
    // gesammelt und erst ab einem ganzen Punkt ausgezahlt.
    strahlungsDosis: function(amount, vorschau = false) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || amount <= 0) return amount;

        const perkLvl = this.getPerkLevel('rad_resistant');
        let reduction = perkLvl * 0.10;
        const end = (typeof this.getStat === 'function') ? this.getStat('END') : 5;
        if (end > 5) reduction += Math.min(0.20, (end - 5) * 0.03);

        // Bewusst ueber equipBonus() und nicht ueber getStat(): getStat setzt
        // fuer jeden unbekannten Schluessel eine Basis von 5 an, ein Spieler
        // ohne Schutz haette damit schon 5 Prozent Resistenz.
        const resistenz = this.equipBonus('RAD_RESIST') +
            ((typeof this.buffBonus === 'function') ? this.buffBonus('RAD_RESIST') : 0);
        const schutz = this.equipBonus('RAD');
        reduction += resistenz / 100;
        reduction += schutz / 100;
        reduction = Math.min(0.90, reduction);

        const hcRadMult = this.state.hardcoreMode ? 1.35 : 1;
        const seasonRadMult = (typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getRadMult(this.state) : 1;
        const vetRadMult = (typeof window !== 'undefined' && window.VeteranPrestige) ? window.VeteranPrestige.getModifiers(this.state).radMult : 1;
        const scaledAmount = amount * hcRadMult * seasonRadMult * vetRadMult;
        const rest = Number((scaledAmount * (1 - reduction)).toFixed(6));
        const ganz = Math.floor(rest);

        // Den angebrochenen Rest aufheben, damit viele kleine Dosen zusammen
        // doch einen Punkt ergeben.
        let radRest = (this.state.radRest || 0) + (rest - ganz);
        const extra = Math.floor(radRest);
        radRest -= extra;
        if (!vorschau) this.state.radRest = radRest;
        return ganz + extra;
    },

    addRadiation: function(amount) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return;
        if(typeof this.state.rads === 'undefined') this.state.rads = 0;
        
        // Schutz rechnet strahlungsDosis() ein: Perk, Ausrüstung und Buffs,
        // gedeckelt bei 90 Prozent (docs/BALANCE_BEFUNDE.md, B4).
        let finalAmount = amount;
        if (amount > 0 && typeof this.strahlungsDosis === 'function') {
            finalAmount = this.strahlungsDosis(amount);
        }
        this.state.rads = Math.min(this.state.maxHp, Math.max(0, this.state.rads + finalAmount));
        
        if(finalAmount > 0) UI.log(`+${finalAmount} RADS!`, "text-red-500 font-bold animate-pulse");
        else if(finalAmount < 0) UI.log(`${Math.abs(finalAmount)} RADS entfernt.`, "text-green-300");
        
        const effectiveMax = this.state.maxHp - this.state.rads;
        if(this.state.hp > effectiveMax) { this.state.hp = effectiveMax; }
        
        if(this.state.hp <= 0 && finalAmount > 0) {
            this.state.hp = 0; this.state.isGameOver = true;
            this.state.deathCause = 'Tödliche Verstrahlung (RAD)';
            if (window.WastelandChronicle) window.WastelandChronicle.record(this.state, '☢️', this.state.deathCause);
            if(UI && UI.showGameOver) UI.showGameOver(this.state.deathCause);
        }
        if (this.state && typeof UI !== 'undefined' && UI.update) UI.update();
    },

    heal: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const clinicCost = (this.state && this.state.hardcoreMode) ? 40 : 25;
        if(this.state.caps >= clinicCost) { 
            this.state.caps -= clinicCost; 
            this.state.rads = 0; 
            this.state.hp = this.state.maxHp; 
            UI.log("BEHANDLUNG ERFOLGREICH.", "text-green-400 font-bold");
            UI.update(); 
            setTimeout(() => {
                if (Game.state.view === 'clinic') {
                    if(typeof UI.renderCity === 'function') UI.renderCity();
                }
            }, 1500); 
        } else { UI.log(`Zu wenig Kronkorken (${clinicCost} KK nötig).`, "text-red-500"); }
    },

    // Munition lagert je Sorte. 'ammoStock' bleibt als alter Schluessel
    // bestehen, damit vorhandene Spielstaende nicht leer dastehen.
    ammoStockOf: function(id) {
        const shop = (Game.state && Game.state.shop) || {};
        if (shop.ammoStockByType && shop.ammoStockByType[id] !== undefined) return shop.ammoStockByType[id];
        if (id === 'ammo') return shop.ammoStock || 0;
        return 0;
    },

    addAmmoStock: function(id, amount) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!Game.state.shop) Game.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1000 };
        if (!Game.state.shop.ammoStockByType) Game.state.shop.ammoStockByType = {};
        const current = this.ammoStockOf(id);
        Game.state.shop.ammoStockByType[id] = current + amount;
        if (id === 'ammo') Game.state.shop.ammoStock = Game.state.shop.ammoStockByType[id];
    },

    // Charisma-Rabatt beim Kauf und Aufschlag beim Verkauf. CHA war der
    // einzige SPECIAL-Wert ohne jede Wirkung (docs/BALANCE_BEFUNDE.md, B5).
    // Ein Prozent je Punkt, gedeckelt auf 25 Prozent - sonst wäre CHA 10
    // ein Freifahrtschein.
    charismaFaktor: function(richtung) {
        const cha = (typeof this.getStat === 'function') ? this.getStat('CHA') : 5;
        // 1 % je Punkt über 1, gedeckelt auf 25 %. CHA 5 (Standard) bringt
        // damit 4 %, CHA 10 die volle Wirkung - und CHA 1 einen Aufschlag.
        const stufe = Math.max(-5, Math.min(25, cha - 1));
        // richtung 'kaufen' senkt den Preis, 'verkaufen' hebt ihn
        if (richtung === 'verkaufen') return 1 + (stufe / 100);
        return 1 - (stufe / 100);
    },

    buyItem: function(id, qtyMode = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (id === 'camp_kit' && this.state.inventory.some(i => i.id === 'camp_kit')) {
            if(typeof UI !== 'undefined') UI.error("Du hast bereits einen Zelt-Bausatz."); return;
        }

        const item = Game.items[id];
        if (!item) { if(typeof UI !== 'undefined') UI.error("Error: " + id); return; }

        let stock = 0;
        let pricePerUnit = item.cost; 
        let itemsPerUnit = 1; 

        if (item.type === 'ammo') {
            // Munition wird in 10er-Paketen verkauft. Der Preis pro Paket
            // richtet sich nach der Sorte (Schrott 10, Energiezellen 50).
            stock = this.ammoStockOf(id);
            itemsPerUnit = 10;
            pricePerUnit = (item.cost || 1) * 10;
        } else {
            stock = (this.state.shop.stock && this.state.shop.stock[id] !== undefined) ? this.state.shop.stock[id] : 0;
        }

        // Charisma + Rusty-Springs-Kopfgeld-Ruf + Stadt-Ruf + Karawanen-Liebling wirken auf den Endpreis.
        const bountiesDone = Number((this.state.bounties && this.state.bounties.completed) || 0);
        const repFactor = bountiesDone >= 15 ? 0.85 : (bountiesDone >= 5 ? 0.90 : 1);
        const cityRepFactor = (window.CityReputation && typeof window.CityReputation.getShopFactor === 'function')
            ? window.CityReputation.getShopFactor(this.state, this.state.currentCityId)
            : 1;
        const caravanLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('caravan_favorite') : 0;
        const caravanBuyFactor = Math.max(0.85, 1 - (caravanLvl * 0.05));
        const hardcorePriceFactor = (this.state && this.state.hardcoreMode) ? 1.10 : 1;
        const combinedRep = Math.max(0.65, Math.min(repFactor, cityRepFactor) * caravanBuyFactor);
        if (pricePerUnit > 0) {
            pricePerUnit = Math.max(1, Math.round(pricePerUnit * this.charismaFaktor('kaufen') * combinedRep * hardcorePriceFactor));
        }

        if (stock < itemsPerUnit) { if(typeof UI !== 'undefined') UI.error("Händler hat das nicht mehr."); return; }

        let packsToBuy = 1; 
        if (typeof qtyMode === 'number') packsToBuy = qtyMode;
        else if (qtyMode === 'max') {
            const maxAffordable = Math.floor(Game.state.caps / pricePerUnit);
            const maxInStock = Math.floor(stock / itemsPerUnit);
            packsToBuy = Math.min(maxAffordable, maxInStock);
            if(packsToBuy > 100) packsToBuy = 100;
            if(packsToBuy < 1) packsToBuy = 1; 
        }

        const totalCost = packsToBuy * pricePerUnit;
        const totalItemsReceived = packsToBuy * itemsPerUnit;

        if (totalItemsReceived > stock) { if(typeof UI !== 'undefined') UI.error("Nicht genug auf Lager."); return; }
        if (Game.state.caps < totalCost) { if(typeof UI !== 'undefined') UI.error("Nicht genug Kronkorken!"); return; }

        // Vor dem Bezahlen die Kapazität für alle Waren prüfen, nicht nur Munition.
        {
            const limit = this.getStackLimit(id);
            const stapelFrei = this.state.inventory.filter(i => i.id === id && this.istEinfacherStapel(i))
                .reduce((sum, i) => sum + Math.max(0, limit - i.count), 0);
            const slotsFrei = Math.max(0, this.getMaxSlots() - this.getUsedSlots());
            if(totalItemsReceived > stapelFrei + slotsFrei * limit) {
                if(typeof UI !== 'undefined') UI.error("Nicht genug Platz für den Einkauf.");
                return;
            }
        }
        Game.state.caps -= totalCost;
        Game.state.shop.merchantCaps += totalCost; 
        
        if (item.type === 'ammo') this.addAmmoStock(id, -totalItemsReceived);
        else Game.state.shop.stock[id] -= packsToBuy;

        Game.addToInventory(id, totalItemsReceived); 

        if(typeof UI !== 'undefined') {
            UI.log(`Gekauft: ${packsToBuy}x ${itemsPerUnit > 1 ? 'Paket ' : ''}${item.name} (-${totalCost} KK).`);
            if (Game.state.view === 'shop') UI.renderShop('buy'); 
        }
        Game.saveGame();
    },

    sellItem: function(invIndex, qtyMode = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const entry = Game.state.inventory[invIndex];
        if (!entry) return;
        
        // [FIX] Camp Kit nicht verkaufbar
        if (entry.id === 'camp_kit') { if(typeof UI !== 'undefined') UI.error("Das brauchst du noch!"); return; }

        const item = Game.items[entry.id];
        if (!item) return;

        let valMult = (entry.props && entry.props.valMult ? entry.props.valMult : 1) + (entry.props && entry.props.modValBonus ? entry.props.modValBonus : 0);
        const caravanSellLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('caravan_favorite') : 0;
        const caravanSellMult = 1 + (caravanSellLvl * 0.10);
        const citySellMult = (typeof window !== 'undefined' && window.CityReputation && typeof window.CityReputation.getSellBonusFactor === 'function')
            ? window.CityReputation.getSellBonusFactor(this.state, this.state.currentCityId)
            : 1;
        // Grundwert 25 % des Katalogpreises, CHA, Karawanen-Liebling & Stadt-Ausbau heben ihn an.
        let unitPrice = Math.floor((item.cost * 0.25) * valMult * this.charismaFaktor('verkaufen') * caravanSellMult * citySellMult);
        if (unitPrice < 1) unitPrice = 1;

        let amount = 1;
        if (typeof qtyMode === 'number') amount = qtyMode;
        else if (qtyMode === 'max') {
            amount = entry.count;
            const maxMerchantCanBuy = Math.floor(Game.state.shop.merchantCaps / unitPrice);
            if (amount > maxMerchantCanBuy) amount = maxMerchantCanBuy;
        }

        if (amount > entry.count) amount = entry.count;
        if (amount <= 0) { UI.error("Händler pleite!"); return; }

        const totalValue = unitPrice * amount;
        if (Game.state.shop.merchantCaps < totalValue) { UI.error("Händler hat nicht genug Kronkorken."); return; }

        Game.state.caps += totalValue;
        Game.state.shop.merchantCaps -= totalValue;

        entry.count -= amount;
        if(entry.count <= 0) {
            Game.state.inventory.splice(invIndex, 1);
        }

        if (item && item.type === 'ammo') {
            this.addAmmoStock(entry.id, amount);
            if(Game.syncAmmo) Game.syncAmmo();
        }
        else {
             if (!Game.state.shop.stock[entry.id]) Game.state.shop.stock[entry.id] = 0;
             Game.state.shop.stock[entry.id] += amount;
        }

        if(typeof UI !== 'undefined') {
            UI.log(`Verkauft: ${amount}x ${item.name} (+${totalValue} KK).`);
            if (Game.state.view === 'shop') UI.renderShop('sell');
        }
        Game.saveGame();
    }
});

// ==========================================
// === SCHWARZES BRETT (KOPFGELD-AUFTRÄGE) ===
// ==========================================
window.BountyBoard = {
    KILL_POOL: [
        { target: 'radRoach', label: 'Rad-Kakerlaken', minLvl: 1, count: [3, 5], caps: 55, xp: 45, ammo: { id: 'ammo_10mm', qty: 10 } },
        { target: 'moleRat', label: 'Maulwurfsratten', minLvl: 1, count: [3, 5], caps: 65, xp: 55, ammo: { id: 'ammo_10mm', qty: 10 } },
        { target: 'wildDog', label: 'Wilde Hunde', minLvl: 2, count: [3, 4], caps: 80, xp: 70, ammo: { id: 'ammo_shell', qty: 8 } },
        { target: 'raider', label: 'Raider', minLvl: 2, count: [3, 5], caps: 110, xp: 90, ammo: { id: 'ammo_10mm', qty: 15 } },
        { target: 'ghoul', label: 'Wilde Ghule', minLvl: 3, count: [3, 5], caps: 120, xp: 100, ammo: { id: 'ammo_shell', qty: 10 } },
        { target: 'radScorpion', label: 'Rad-Skorpione', minLvl: 4, count: [2, 4], caps: 145, xp: 130, ammo: { id: 'ammo_308', qty: 10 } },
        { target: 'mirelurk', label: 'Mirelurks', minLvl: 4, count: [2, 4], caps: 150, xp: 135, ammo: { id: 'ammo_shell', qty: 12 } },
        { target: 'superMutant', label: 'Supermutanten', minLvl: 5, count: [2, 3], caps: 185, xp: 170, ammo: { id: 'ammo_308', qty: 12 } },
        { target: 'protectron', label: 'Protectrons', minLvl: 5, count: [2, 3], caps: 175, xp: 160, ammo: { id: 'ammo_cell', qty: 10 } },
        { target: 'yaoGuai', label: 'Yao Guai', minLvl: 6, count: [2, 3], caps: 210, xp: 200, ammo: { id: 'ammo_308', qty: 15 } },
        { target: 'deathclaw', label: 'Todeskrallen', minLvl: 8, count: [1, 2], caps: 300, xp: 290, ammo: { id: 'ammo_cell', qty: 15 } }
    ],
    COLLECT_POOL: [
        { target: 'screws', label: 'Schrauben', minLvl: 1, count: [4, 7], caps: 70, xp: 50, ammo: { id: 'ammo_10mm', qty: 10 } },
        { target: 'duct_tape', label: 'Klebeband', minLvl: 1, count: [3, 5], caps: 75, xp: 55, ammo: { id: 'ammo_shell', qty: 8 } },
        { target: 'gears', label: 'Zahnräder', minLvl: 2, count: [3, 5], caps: 95, xp: 75, ammo: { id: 'ammo_10mm', qty: 15 } },
        { target: 'adhesive', label: 'Kleber', minLvl: 2, count: [2, 4], caps: 110, xp: 85, ammo: { id: 'ammo_308', qty: 10 } },
        { target: 'springs', label: 'Federn', minLvl: 3, count: [3, 5], caps: 120, xp: 95, ammo: { id: 'ammo_308', qty: 12 } },
        { target: 'circuit', label: 'Schaltkreise', minLvl: 4, count: [2, 3], caps: 150, xp: 120, ammo: { id: 'ammo_cell', qty: 10 } }
    ],
    BOSS_POOL: [
        { target: 'market', label: 'Supermarkt-Boss („Klingenzahn“)', minLvl: 2, caps: 180, xp: 160, recipeId: 'craft_mod_serrated_blade', modFallback: 'mod_serrated_blade' },
        { target: 'cave', label: 'Höhlen-Boss („Königin der Tiefe“)', minLvl: 3, caps: 210, xp: 190, recipeId: 'craft_mod_weighted_grip', modFallback: 'mod_weighted_grip' },
        { target: 'raider', label: 'Raider-Boss („Eisenfaust“)', minLvl: 3, caps: 220, xp: 200, recipeId: 'craft_mod_heavy_barrel', modFallback: 'mod_heavy_barrel' },
        { target: 'military', label: 'Bunker-Boss („Wachbot MK-IX“)', minLvl: 4, caps: 260, xp: 240, recipeId: 'craft_mod_overcharge_coil', modFallback: 'mod_overcharge_coil' },
        { target: 'tower', label: 'Funkturm-Boss („Alpha-Todeskralle“)', minLvl: 5, caps: 320, xp: 300, recipeId: 'craft_mod_receiver_hardened', modFallback: 'mod_receiver_hardened' },
        { target: 'any', label: 'Beliebiger Dungeon-Boss (Ebene 3)', minLvl: 1, caps: 190, xp: 175, recipeId: 'craft_mod_scope', modFallback: 'mod_scope' }
    ],

    _pick: function(pool, lvl, seed) {
        const eligible = pool.filter(e => (e.minLvl || 1) <= Math.max(1, lvl + 1));
        const src = eligible.length > 0 ? eligible : [pool[0]];
        return src[Math.abs(seed) % src.length];
    },

    _buildContracts: function(lvl, seq) {
        const safeLvl = Math.max(1, Number(lvl) || 1);
        const seed = seq * 131 + safeLvl * 17;

        const k = this._pick(this.KILL_POOL, safeLvl, seed);
        const kAmt = k.count[0] + (Math.abs(seed) % (k.count[1] - k.count[0] + 1));
        const c = this._pick(this.COLLECT_POOL, safeLvl, seed + 5);
        const cAmt = c.count[0] + (Math.abs(seed + 3) % (c.count[1] - c.count[0] + 1));
        const b = this._pick(this.BOSS_POOL, safeLvl, seed + 11);

        return [
            {
                id: `bounty_${seq}_kill`,
                kind: 'kill',
                target: k.target,
                title: `JAGD: ${kAmt}× ${k.label}`,
                desc: `Erlege ${kAmt} ${k.label} im Ödland oder in Dungeons.`,
                max: kAmt,
                progress: 0,
                status: 'open',
                reward: { caps: k.caps, xp: k.xp, itemId: k.ammo.id, itemQty: k.ammo.qty }
            },
            {
                id: `bounty_${seq}_collect`,
                kind: 'collect',
                target: c.target,
                title: `LIEFERUNG: ${cAmt}× ${c.label}`,
                desc: `Bringe ${cAmt}× ${c.label} zurück an das Schwarze Brett einer Siedlung.`,
                max: cAmt,
                progress: 0,
                status: 'open',
                reward: { caps: c.caps, xp: c.xp, itemId: c.ammo.id, itemQty: c.ammo.qty }
            },
            {
                id: `bounty_${seq}_boss`,
                kind: 'dungeon_boss',
                target: b.target,
                title: `KOPFGELD: ${b.label}`,
                desc: `Bezwinge den Wächter auf Dungeon-Ebene 3.`,
                max: 1,
                progress: 0,
                status: 'open',
                reward: { caps: b.caps, xp: b.xp, recipeId: b.recipeId, modFallback: b.modFallback }
            }
        ];
    },

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!s.bounties || typeof s.bounties !== 'object') {
            s.bounties = { seq: 1, completed: 0, board: this._buildContracts(s.lvl || 1, 1) };
        }
        if (!Array.isArray(s.bounties.board) || s.bounties.board.length === 0) {
            const nextSeq = (Number(s.bounties.seq) || 0) + 1;
            s.bounties.seq = nextSeq;
            s.bounties.board = this._buildContracts(s.lvl || 1, nextSeq);
        }
        return s.bounties;
    },

    getBoard: function(state) {
        const b = this.ensureState(state);
        return b ? b.board : [];
    },

    getProgress: function(contract, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!contract || !s) return 0;
        if (contract.kind === 'collect') {
            const count = (s.inventory || [])
                .filter(i => i && i.id === contract.target)
                .reduce((sum, i) => sum + (Number(i.count) || 0), 0);
            return Math.min(contract.max, count);
        }
        return Math.min(contract.max, Number(contract.progress) || 0);
    },

    isReady: function(contract, state) {
        if (!contract || contract.status !== 'active') return false;
        return this.getProgress(contract, state) >= contract.max;
    },

    countClaimable: function(state) {
        const board = this.getBoard(state);
        let n = board.filter(c => this.isReady(c, state)).length;
        const dc = (typeof this.getDailyChallenge === 'function') ? this.getDailyChallenge(state) : null;
        if (dc && !dc.claimed && (dc.progress || 0) >= dc.max) n += 1;
        return n;
    },

    accept: function(bountyId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const b = this.ensureState();
        if (!b) return false;
        const c = b.board.find(x => x.id === bountyId);
        if (!c || c.status !== 'open') return false;
        c.status = 'active';
        if (typeof UI !== 'undefined' && UI.log) UI.log(`Kopfgeld angenommen: ${c.title}`, 'text-cyan-400 font-bold');
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    abandon: function(bountyId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const b = this.ensureState();
        if (!b) return false;
        const c = b.board.find(x => x.id === bountyId);
        if (!c || c.status !== 'active') return false;
        c.status = 'open';
        c.progress = 0;
        if (typeof UI !== 'undefined' && UI.log) UI.log(`Auftrag zurückgelegt: ${c.title}`, 'text-yellow-400');
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    onKill: function(mobId, enemy) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        const b = this.ensureState();
        if (!b) return;
        let changed = false;
        for (const c of b.board) {
            if (c.status !== 'active') continue;
            if (c.kind === 'kill' && mobId && (c.target === mobId || c.target === 'any')) {
                if (c.progress < c.max) {
                    c.progress += 1;
                    changed = true;
                    if (c.progress >= c.max && typeof UI !== 'undefined' && UI.log) {
                        UI.log(`📌 Kopfgeld bereit am Schwarzen Brett: ${c.title}`, 'text-yellow-300 font-bold');
                    }
                }
            } else if (c.kind === 'dungeon_boss' && enemy && enemy.isBoss) {
                if (c.target === 'any' || c.target === enemy.bossDungeonType) {
                    if (c.progress < c.max) {
                        c.progress = c.max;
                        changed = true;
                        if (typeof UI !== 'undefined' && UI.log) {
                            UI.log(`📌 Boss-Kopfgeld bereit am Schwarzen Brett: ${c.title}`, 'text-yellow-300 font-bold');
                        }
                    }
                }
            }
        }
        if (changed && typeof Game.saveGame === 'function') Game.saveGame();
    },

    claim: function(bountyId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = Game.state;
        const b = this.ensureState(s);
        if (!s || !b) return false;
        const c = b.board.find(x => x.id === bountyId);
        if (!this.isReady(c, s)) return false;

        if (c.kind === 'collect') {
            if (!Game.removeFromInventory(c.target, c.max)) {
                if (typeof UI !== 'undefined' && UI.error) UI.error('Nicht genug Material im Inventar!');
                return false;
            }
        }

        const r = c.reward || {};
        if (r.caps) s.caps = (s.caps || 0) + r.caps;
        if (r.xp && typeof Game.gainExp === 'function') Game.gainExp(r.xp);
        if (r.itemId && r.itemQty) {
            if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem(r.itemId, r.itemQty);
            else Game.addToInventory(r.itemId, r.itemQty);
        }
        if (r.recipeId) {
            if (!Array.isArray(s.knownRecipes)) s.knownRecipes = [];
            if (!s.knownRecipes.includes(r.recipeId)) {
                s.knownRecipes.push(r.recipeId);
                if (typeof UI !== 'undefined' && UI.log) UI.log(`📜 Neuer Mod-Bauplan freigeschaltet!`, 'text-cyan-300 font-bold');
            } else if (r.modFallback) {
                if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem(r.modFallback, 1);
                else Game.addToInventory(r.modFallback, 1);
            }
        }

        c.status = 'claimed';
        b.completed = (Number(b.completed) || 0) + 1;
        if (window.CityReputation && typeof window.CityReputation.add === 'function') {
            window.CityReputation.add(s, s.currentCityId || 'rusty_springs', 15, 'Kopfgeld-Abschluss');
        }
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`✔ Kopfgeld eingelöst: ${c.title} (+${r.caps || 0} KK, +${r.xp || 0} XP)`, 'text-[#39ff14] font-bold');
            if (typeof UI.update === 'function') UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    refresh: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = Game.state;
        const b = this.ensureState(s);
        if (!s || !b) return false;
        const allDoneOrOpen = b.board.every(c => c.status === 'claimed');
        const cost = allDoneOrOpen ? 0 : 15;
        if (cost > 0 && (s.caps || 0) < cost) {
            if (typeof UI !== 'undefined' && UI.error) UI.error(`Neue Aushänge kosten ${cost} KK.`);
            return false;
        }
        if (cost > 0) s.caps -= cost;
        b.seq = (Number(b.seq) || 1) + 1;
        b.board = this._buildContracts(s.lvl || 1, b.seq);
        if (typeof UI !== 'undefined' && UI.log) UI.log(cost > 0 ? `Neue Kopfgeld-Aushänge angefordert (-${cost} KK).` : 'Frische Kopfgeld-Aushänge ausgehängt!', 'text-cyan-300');
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    DAILY_POOL: [
        { kind: 'kills', title: 'TAGES-HERAUSFORDERUNG: Ödland-Säuberung', desc: 'Besiege 5 beliebige Gegner im Ödland oder in Dungeons.', max: 5, caps: 140, xp: 120, itemId: 'legendary_part', itemQty: 1 },
        { kind: 'vats_headshot', title: 'TAGES-HERAUSFORDERUNG: Präzisionsschütze', desc: 'Erziele 2 finale V.A.T.S.-Kopftreffer (Kopf-Eliminierungen).', max: 2, caps: 160, xp: 140, itemId: 'legendary_part', itemQty: 1 },
        { kind: 'boss_kill', title: 'TAGES-HERAUSFORDERUNG: Wächter-Jäger', desc: 'Besiege 1 Dungeon-, Geisterstadt- oder Apex-Boss.', max: 1, caps: 220, xp: 190, itemId: 'legendary_part', itemQty: 1 }
    ],

    _todayKey: function() {
        return new Date().toISOString().slice(0, 10);
    },

    getDailyChallenge: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        const today = this._todayKey();
        if (!s.dailyChallenge || s.dailyChallenge.date !== today) {
            let hash = 0;
            for (let i = 0; i < today.length; i++) hash = (hash * 31 + today.charCodeAt(i)) >>> 0;
            const tpl = this.DAILY_POOL[hash % this.DAILY_POOL.length];
            s.dailyChallenge = {
                date: today,
                kind: tpl.kind,
                title: tpl.title,
                desc: tpl.desc,
                max: tpl.max,
                progress: 0,
                claimed: false,
                reward: { caps: tpl.caps, xp: tpl.xp, itemId: tpl.itemId, itemQty: tpl.itemQty }
            };
        }
        return s.dailyChallenge;
    },

    onDailyProgress: function(kind, amount = 1) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        const dc = this.getDailyChallenge(s);
        if (!dc || dc.claimed || dc.kind !== kind) return false;
        const prev = dc.progress || 0;
        if (prev >= dc.max) return false;
        dc.progress = Math.min(dc.max, prev + Math.max(1, Number(amount) || 1));
        if (dc.progress >= dc.max && typeof UI !== 'undefined' && UI.log) {
            UI.log(`⭐ ${dc.title} abgeschlossen — Belohnung am Schwarzen Brett abholen!`, 'text-yellow-300 font-bold');
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    claimDailyChallenge: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        const dc = this.getDailyChallenge(s);
        if (!s || !dc || dc.claimed || (dc.progress || 0) < dc.max) return false;
        const r = dc.reward || {};
        if (r.caps) s.caps = (s.caps || 0) + r.caps;
        if (r.xp && typeof Game.gainExp === 'function') Game.gainExp(r.xp);
        if (r.itemId && r.itemQty) {
            if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem(r.itemId, r.itemQty);
            else if (typeof Game.addToInventory === 'function') Game.addToInventory(r.itemId, r.itemQty);
        }
        dc.claimed = true;
        if (window.CityReputation && typeof window.CityReputation.add === 'function') {
            window.CityReputation.add(s, s.currentCityId || 'rusty_springs', 20, 'Tages-Herausforderung');
        }
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('quest');
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`⭐ Tages-Herausforderung eingelöst! +${r.caps || 0} KK, +${r.xp || 0} XP, +1× Legendäres Modul & +20 Stadtruf`, 'text-yellow-300 font-bold');
            if (UI.update) UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    }
};

// ==========================================
// === S.P.E.C.I.A.L.-ZUFALLSBEGEGNUNGEN ===
// ==========================================
window.WastelandEvents = {
    EVENTS: [
        {
            id: 'vault_safe',
            title: 'KLEMMENDER VAULT-TRESOR',
            subtitle: 'VERROSTETER NOTFALLSCHRANK AM STRASSENRAND',
            text: 'Halb im Geröll liegt eine schwere Vault-Tec-Stahlkassette. Das Zahlenschloss ist verschmort, aber die Scharniere wirken morsch.',
            choices: [
                {
                    label: 'Scharnier aufhebeln',
                    stat: 'STR', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            const caps = 35 + Math.floor(Math.random() * 30);
                            s.caps = (s.caps || 0) + caps;
                            Game.safeGiveItem('ammo_10mm', 10);
                            Game.safeGiveItem('screws', 3);
                            Game.gainExp(30);
                            return { title: 'AUFGESTEMMT!', text: `Mit roher Kraft reißt du den Deckel ab: +${caps} KK, 10x 10mm-Munition und 3x Schrauben!`, tone: 'success' };
                        }
                        s.hp = Math.max(1, (s.hp || 20) - 8);
                        return { title: 'ABGERUTSCHT!', text: 'Der Deckel rührt sich kaum und du schrammst dir den Arm auf (-8 TP).', tone: 'warn' };
                    }
                },
                {
                    label: 'Schloss vorsichtig abtasten',
                    stat: 'PER', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 45;
                            Game.safeGiveItem('stimpack', 1);
                            Game.gainExp(25);
                            return { title: 'SAUBER GEKNACKT', text: 'Du ertastest den gelösten Sperrbolzen: +45 KK und ein unversehrtes Stimpack!', tone: 'success' };
                        }
                        return { title: 'NICHTS ZU MACHEN', text: 'Das Schloss ist komplett geschmolzen. Du lässt den Tresor liegen.', tone: 'neutral' };
                    }
                },
                {
                    label: '🔢 Zahlenschloss direkt knacken (Minispiel)',
                    run: (s) => {
                        if (typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                            UI.startMinigame('safecracker', () => {
                                s.caps = (s.caps || 0) + 65;
                                Game.safeGiveItem('stimpack', 1);
                                Game.safeGiveItem('lockpick', 1);
                                Game.gainExp(40);
                                if (UI.log) UI.log('🔓 Vault-Tresor geknackt: +65 KK, +1× Stimpack & +1× Haarklammer!', 'text-[#39ff14] font-bold');
                                if (typeof Game.saveGame === 'function') Game.saveGame();
                            }, () => {
                                if (UI.log) UI.log('🔒 Das Zahlenschloss hat blockiert!', 'text-yellow-400');
                            }, Math.max(1, Math.floor((s.lvl || 1) / 4) + 1));
                            return { handled: true };
                        }
                        return { title: 'KEIN WERKZEUG', text: 'Die Walzen klemmen ohne Interface.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Weiterziehen',
                    run: () => ({ title: 'WEITERGEZOGEN', text: 'Du sparst deine Kräfte und gehst weiter.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'broken_bot',
            title: 'DEFEKTER KARAWANEN-ROBOTER',
            subtitle: 'FUNKENSPRÜHENDER PROTECTRON',
            text: 'Ein umgestürzter Wachbot piept hilflos im Sand. Seine Wartungsklappe steht offen, doch die Kondensatoren stehen noch unter Spannung.',
            choices: [
                {
                    label: 'Platine fachgerecht überbrücken',
                    stat: 'INT', min: 5,
                    run: (s, ok) => {
                        if (ok) {
                            Game.safeGiveItem('circuit', 2);
                            Game.safeGiveItem('ammo_cell', 10);
                            s.caps = (s.caps || 0) + 30;
                            Game.gainExp(35);
                            return { title: 'SYSTEM ENTLADEN', text: 'Du legst den Kern sauber still und bergst 2x Schaltkreis, 10x Energiezellen und +30 KK!', tone: 'success' };
                        }
                        s.hp = Math.max(1, (s.hp || 20) - 10);
                        return { title: 'KURZSCHLUSS!', text: 'Ein Lichtbogen trifft deine Handschuhe (-10 TP). Immerhin hast du etwas Schrott.', tone: 'warn' };
                    }
                },
                {
                    label: '⚡ Platine im Schaltplan überbrücken (Minispiel)',
                    run: (s) => {
                        if (typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                            UI.startMinigame('wiring', () => {
                                Game.safeGiveItem('circuit', 2);
                                Game.safeGiveItem('ammo_cell', 12);
                                s.caps = (s.caps || 0) + 40;
                                Game.gainExp(45);
                                if (UI.log) UI.log('⚡ Roboter-Platine überbrückt: +2× Schaltkreis, +12× Energiezellen & +40 KK!', 'text-[#39ff14] font-bold');
                                if (typeof Game.saveGame === 'function') Game.saveGame();
                            }, () => {
                                s.hp = Math.max(1, (s.hp || 20) - 8);
                                if (UI.log) UI.log('⚡ Kurzschluss am Roboter (-8 TP)!', 'text-red-400');
                            }, Math.max(1, Math.floor((s.lvl || 1) / 4) + 1));
                            return { handled: true };
                        }
                        return { title: 'KEIN ZUGRIFF', text: 'Die Platine bleibt verschlossen.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Grob ausschlachten',
                    run: (s) => {
                        Game.safeGiveItem('junk_metal', 3);
                        Game.safeGiveItem('screws', 2);
                        if (Math.random() < 0.35) {
                            s.hp = Math.max(1, (s.hp || 20) - 6);
                            return { title: 'RESTSTROM!', text: '3x Schrottmetall & 2x Schrauben geborgen, aber ein Funke verletzt dich (-6 TP).', tone: 'warn' };
                        }
                        return { title: 'GEPLÜNDERT', text: 'Du schraubst 3x Schrottmetall und 2x Schrauben heraus.', tone: 'success' };
                    }
                },
                {
                    label: 'Abstand halten',
                    run: () => ({ title: 'SICHERHEIT VOR', text: 'Du machst einen Bogen um die zuckenden Kabel.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'lost_trader',
            title: 'VERIRRTER ÖDLAND-HÄNDLER',
            subtitle: 'ERSCHÖPFTER KUNDENSCHAFTER MIT BRAHMIN',
            text: 'Ein verirrter Händler hat seine Karten im Staub verloren und bietet dir einen Finderlohn, falls du ihm eine sichere Route zurück zeigst.',
            choices: [
                {
                    label: 'Sichere Route durch die Ruinen verhandeln',
                    stat: 'LUC', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 75;
                            Game.safeGiveItem('stimpack', 1);
                            Game.gainExp(40);
                            return { title: 'DANKBARER KAUFMANN', text: 'Deine Wegbeschreibung rettet seine Ladung: +75 KK, 1x Stimpack und +40 XP!', tone: 'success' };
                        }
                        s.caps = (s.caps || 0) + 20;
                        return { title: 'UMWEG', text: 'Die Route war holprig, aber er gibt dir trotzdem +20 KK fürs Geleit.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Kartenmaterial gemeinsam auswerten',
                    stat: 'INT', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 60;
                            Game.safeGiveItem('radaway', 1);
                            Game.gainExp(35);
                            return { title: 'KLUGE NAVIGATION', text: 'Ihr markiert einen alten Highway: +60 KK, 1x RadAway und +35 XP!', tone: 'success' };
                        }
                        return { title: 'KEIN ERGEBNIS', text: 'Die Karte ist zu verwaschen – ihr trennt euch freundlich.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Viel Glück wünschen',
                    run: () => ({ title: 'WEITERGEZOGEN', text: 'Du winkst dem Händler zu und setzt deinen Weg fort.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'rad_storm',
            title: 'AUFZIEHENDER STRAHLUNGSSTURM',
            subtitle: 'GRÜNE BLITZE AM HORIZONT',
            text: 'Ein dichter Sturm aus ionisiertem Staub rollt über das Ödland heran. Die Luft riecht metallisch und dein Geigerzähler knattert.',
            choices: [
                {
                    label: 'Dem Sturm trotzen & Verwehung absuchen',
                    stat: 'END', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.addRadiation(3);
                            s.caps = (s.caps || 0) + 40;
                            Game.safeGiveItem('radx', 1);
                            Game.gainExp(30);
                            return { title: 'HART IM NEHMEN', text: 'Kaum Strahlung (+3 RAD) und du entdeckst im Sturm eine verwehte Tasche: +40 KK & 1x Rad-X!', tone: 'success' };
                        }
                        Game.addRadiation(14);
                        return { title: 'VERSTRAHLT!', text: 'Der Staub brennt in der Lunge (+14 RAD).', tone: 'warn' };
                    }
                },
                {
                    label: 'Schnell in eine Felsspalte sprinten',
                    stat: 'AGI', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.gainExp(20);
                            return { title: 'RECHTZEITIG IN DECKUNG', text: 'Du erreichst die Spalte vor der ersten Böe – 0 RAD!', tone: 'success' };
                        }
                        Game.addRadiation(9);
                        return { title: 'ZU LANGSAM', text: 'Ein Ausläufer erwischt dich noch kurz vor dem Schutz (+9 RAD).', tone: 'warn' };
                    }
                },
                {
                    label: 'Kapuze hochziehen & durchrennen',
                    run: () => {
                        Game.addRadiation(10);
                        return { title: 'STURM ÜBERSTANDEN', text: 'Du schaffst es durch den Sturm, nimmst aber +10 RAD auf.', tone: 'warn' };
                    }
                }
            ]
        },
        {
            id: 'sniper_nest',
            title: 'VERLASSENES SPÄHERNEST',
            subtitle: 'STOLPERDRAHT IN EINER RUINE',
            text: 'Zwischen zerbrochenen Ziegeln siehst du einen verlassenen Munitionskoffer – gesichert durch einen dünnen Draht an einer Granatfalle.',
            choices: [
                {
                    label: 'Stolperdraht behutsam entschärfen',
                    stat: 'PER', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.safeGiveItem('ammo_308', 10);
                            Game.safeGiveItem('screws', 3);
                            Game.gainExp(35);
                            return { title: 'FALLE ENTSCHÄRFT!', text: 'Im Koffer liegen 10x .308-Munition und 3x Schrauben!', tone: 'success' };
                        }
                        s.hp = Math.max(1, (s.hp || 20) - 12);
                        return { title: 'KLICK – BUMM!', text: 'Der Draht schnellt zurück! Eine Splitterladung verletzt dich (-12 TP).', tone: 'warn' };
                    }
                },
                {
                    label: '✂️ Draht per Timing-Test durchtrennen (Minispiel)',
                    run: (s) => {
                        if (typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                            UI.startMinigame('defusal', () => {
                                Game.safeGiveItem('ammo_308', 12);
                                Game.safeGiveItem('frag_grenade', 1);
                                Game.gainExp(45);
                                if (UI.log) UI.log('✂️ Falle sauber entschärft! +12× .308-Munition & +1× Splittergranate!', 'text-[#39ff14] font-bold');
                                if (typeof Game.saveGame === 'function') Game.saveGame();
                            }, () => {
                                s.hp = Math.max(1, (s.hp || 20) - 15);
                                if (UI.log) UI.log('💥 Falle detoniert (-15 TP)!', 'text-red-500 font-bold');
                            });
                            return { handled: true };
                        }
                        return { title: 'FEHLGESCHLAGEN', text: 'Keine Zange zur Hand.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Falle aus der Deckung auslösen',
                    run: () => {
                        Game.safeGiveItem('junk_metal', 2);
                        return { title: 'SICHER AUSGELÖST', text: 'Ein Stein löst die Explosion aus – der Koffer ist hinüber, aber 2x Schrottmetall bleiben.', tone: 'neutral' };
                    }
                }
            ]
        },
        {
            id: 'scavenger_chase',
            title: 'FLIEHENDER PLÜNDERER-SPÄHER',
            subtitle: 'RASCHELN IM GESTRÜPP',
            text: 'Ein schwer bepackter Plünderer erschrickt bei deinem Anblick und stürzt mit seiner Beute davon.',
            choices: [
                {
                    label: 'Hinterhersprinten & stellen',
                    stat: 'AGI', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            const caps = 45 + Math.floor(Math.random() * 25);
                            s.caps = (s.caps || 0) + caps;
                            Game.safeGiveItem('adhesive', 2);
                            Game.gainExp(30);
                            return { title: 'BEUTE ABGENOMMEN', text: `Du holst ihn ein – er wirft seinen Beutel ab und flieht: +${caps} KK und 2x Kleber!`, tone: 'success' };
                        }
                        return { title: 'ENTKOMMEN', text: 'Der Späher verschwindet zwischen den Trümmern.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Mit drohender Haltung stoppen',
                    stat: 'STR', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 50;
                            Game.safeGiveItem('ammo_shell', 6);
                            Game.gainExp(25);
                            return { title: 'EINGESCHÜCHTERT', text: 'Er wirft dir freiwillig +50 KK und 6x Schrotpatronen zu.', tone: 'success' };
                        }
                        return { title: 'KEINE WIRKUNG', text: 'Er lacht nur nervös und rennt noch schneller.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Ziehen lassen',
                    run: () => ({ title: 'FRIEDLICHER WEG', text: 'Du lässt den Späher laufen und sparst deine Energie.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'arroyo_courier',
            title: 'KURIER AUS NEU-ARROYO',
            subtitle: 'GRÜNER SCHUTZANZUG AM WEGESRAND',
            text: 'Ein keuchender Bote der Oase Neu-Arroyo hält eine gekühlte Probentasche fest und sucht Geleitschutz oder sauberes Verbandszeug.',
            choices: [
                {
                    label: 'Mit 1x Stimpack aushelfen',
                    run: (s) => {
                        const idx = (s.inventory || []).findIndex(i => i.id === 'stimpack' && i.count > 0);
                        if (idx === -1) return { title: 'LEERE TASCHEN', text: 'Du hast kein Stimpack dabei – der Kurier nickt verständnisvoll und eilt weiter.', tone: 'neutral' };
                        s.inventory[idx].count--;
                        if (s.inventory[idx].count <= 0) s.inventory.splice(idx, 1);
                        s.caps = (s.caps || 0) + 75;
                        Game.safeGiveItem('radaway', 1);
                        Game.gainExp(45);
                        return { title: 'DANKBARER KURIER', text: '„Die Oase vergisst keine Freunde!“ Du erhältst +75 KK, 1x RadAway und +45 XP.', tone: 'success' };
                    }
                },
                {
                    label: 'Nach dem Weg zur Oase fragen',
                    run: () => {
                        const o = (typeof WorldGen !== 'undefined' && WorldGen.locations && WorldGen.locations.oasis) ? WorldGen.locations.oasis : null;
                        Game.gainExp(20);
                        return {
                            title: 'WEGBESCHREIBUNG',
                            text: o ? `Der Kurier markiert Sektor [${o.x}, ${o.y}] auf deiner Karte: „Dort liegt Oase Neu-Arroyo!“ (+20 XP)` : '„Immer den grünen Schildern Richtung Wasser folgen!“ (+20 XP)',
                            tone: 'success'
                        };
                    }
                }
            ]
        },
        {
            id: 'citadel_patrol',
            title: 'SPÄHTRUPP DER STAHL-ZITADELLE',
            subtitle: 'SCHWERE SCHRITTE IM STAUB',
            text: 'Zwei Späher in verstärkten Metallrüstungen kalibrieren ein Funkgerät und mustern deine Ausrüstung.',
            choices: [
                {
                    label: 'Taktische Daten austauschen',
                    stat: 'INT', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.safeGiveItem('ammo_cell', 8);
                            Game.gainExp(40);
                            return { title: 'FUNK-PROTOKOLL GETEILT', text: 'Die Späher überlassen dir 8x Energiezellen für deinen Pip-Boy-Abgleich (+40 XP)!', tone: 'success' };
                        }
                        return { title: 'ABGEWIESEN', text: '„Erst in der Stahl-Zitadelle melden, Zivilist.“', tone: 'neutral' };
                    }
                },
                {
                    label: 'Nach Munition oder Route fragen',
                    run: () => {
                        const c = (typeof WorldGen !== 'undefined' && WorldGen.locations && WorldGen.locations.citadel) ? WorldGen.locations.citadel : null;
                        const caps = 25;
                        return c
                            ? { title: 'ZITADELLEN-KOORDINATEN', text: `„Die Stahl-Zitadelle steht bei Sektor [${c.x}, ${c.y}]. Unsere Waffenkammer ist für Verbündete offen.“`, tone: 'success' }
                            : { title: 'KURZER GRUSS', text: `Die Patrouille zieht weiter Richtung Horizont (+0 Kosten, ${caps - 25} Risiko).`, tone: 'neutral' };
                    }
                }
            ]
        }
    ],

    triggerRandom: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        if (!s || s.inDialog || s.isGameOver || (s.dungeonLevel || 0) > 0) return null;
        const idx = Math.floor(Math.random() * this.EVENTS.length);
        return this.trigger(this.EVENTS[idx].id);
    },

    trigger: function(eventId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        if (!s) return null;
        const ev = this.EVENTS.find(e => e.id === eventId) || this.EVENTS[0];
        s._eventCooldown = 18;
        if (typeof UI !== 'undefined' && typeof UI.showWastelandEvent === 'function') {
            UI.showWastelandEvent(ev);
        }
        return ev;
    },

    resolve: function(eventId, choiceIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        const ev = this.EVENTS.find(e => e.id === eventId)
            || (typeof window !== 'undefined' && window.SectorEvents && Array.isArray(window.SectorEvents.TYPES)
                ? window.SectorEvents.TYPES.find(e => e.id === eventId)
                : null);
        if (!s || !ev || !ev.choices || !ev.choices[choiceIndex]) return null;
        const choice = ev.choices[choiceIndex];
        let passed = true;
        if (choice.stat && typeof choice.min === 'number') {
            const val = typeof Game.getStat === 'function' ? Game.getStat(choice.stat) : (s.stats?.[choice.stat] || 5);
            passed = val >= choice.min;
        }
        const result = choice.run(s, passed) || { title: ev.title, text: 'Ereignis beendet.', tone: 'neutral' };
        if (typeof UI !== 'undefined' && UI.log) {
            const cls = result.tone === 'success' ? 'text-[#39ff14]' : (result.tone === 'warn' ? 'text-red-400' : 'text-yellow-300');
            UI.log(`${ev.title}: ${result.text}`, cls);
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        if (typeof UI !== 'undefined' && UI.update) UI.update();
        return result;
    }
};

window.CityReputation = {
    get CITIES() {
        return Array.isArray(window.GameData?.cities)
            ? window.GameData.cities.map(c => c.id)
            : ['rusty_springs', 'new_arroyo', 'steel_citadel'];
    },
    get NAMES() {
        if (Array.isArray(window.GameData?.cities)) {
            return Object.fromEntries(window.GameData.cities.map(c => [c.id, c.name]));
        }
        return { rusty_springs: 'Rusty Springs', new_arroyo: 'Oase Neu-Arroyo', steel_citadel: 'Stahl-Zitadelle' };
    },
    get RANKS() {
        return Array.isArray(window.GameData?.reputationRanks)
            ? window.GameData.reputationRanks
            : [
                { min: 100, label: 'EHRENBÜRGER', color: 'text-yellow-300', shopFactor: 0.75, serviceFactor: 0.5, freeTravel: true },
                { min: 60,  label: 'VERBÜNDETER', color: 'text-cyan-300',   shopFactor: 0.82, serviceFactor: 0.5, freeTravel: true },
                { min: 25,  label: 'BEKANNTER',   color: 'text-[#39ff14]',  shopFactor: 0.90, serviceFactor: 0.8, freeTravel: false },
                { min: 0,   label: 'FREMDER',     color: 'text-green-500',  shopFactor: 1.00, serviceFactor: 1.0, freeTravel: false }
            ];
    },

    ensure: function(state) {
        if (!state) return {};
        if (!state.cityRep || typeof state.cityRep !== 'object') state.cityRep = {};
        return state.cityRep;
    },

    get: function(state, cityId) {
        if (!state || !cityId) return 0;
        const map = this.ensure(state);
        return Math.max(0, Number(map[cityId]) || 0);
    },

    getRank: function(state, cityId) {
        const val = this.get(state, cityId);
        return this.RANKS.find(r => val >= r.min) || this.RANKS[this.RANKS.length - 1];
    },

    add: function(state, cityId, delta, reason) {
        if (window.CoopWalkActionGuard?.isBlocked()) return 0;
        if (!state || !cityId || !delta) return 0;
        const map = this.ensure(state);
        const beforeRank = this.getRank(state, cityId);
        const nextVal = Math.max(0, Math.min(200, (Number(map[cityId]) || 0) + Number(delta)));
        map[cityId] = nextVal;
        const afterRank = this.getRank(state, cityId);
        if (afterRank.min > beforeRank.min && typeof UI !== 'undefined' && UI.log) {
            const cname = this.NAMES[cityId] || cityId;
            UI.log(`★ Ruf in ${cname} gestiegen: ${afterRank.label}!`, 'text-yellow-300 font-bold');
        } else if (reason && typeof UI !== 'undefined' && UI.log) {
            const cname = this.NAMES[cityId] || cityId;
            UI.log(`+${delta} Ruf in ${cname} (${reason})`, 'text-cyan-300');
        }
        return nextVal;
    },

    getShopFactor: function(state, cityId) {
        const cid = cityId || (state && state.currentCityId) || 'rusty_springs';
        const base = this.getRank(state, cid).shopFactor;
        const ctrl = this.getControlTier(this.getFactionControl(state, cid));
        return ctrl.extraDiscount < 1 ? Number((base * ctrl.extraDiscount).toFixed(2)) : base;
    },

    getServiceDiscount: function(state, cityId) {
        const cid = cityId || (state && state.currentCityId) || 'rusty_springs';
        return this.getRank(state, cid).serviceFactor;
    },

    isFreeTravel: function(state, cityId) {
        return !!this.getRank(state, cityId).freeTravel;
    },

    FACTIONS: {
        rusty_springs: {
            id: 'caravan_guild',
            name: 'Karawanen-Gilde',
            motto: 'Handelswege offen halten',
            colorHex: '#f59e0b',
            color3d: 0xf59e0b,
            upgrades: [
                { level: 1, title: 'Wachposten & Flutlicht', minRep: 25, caps: 80, itemId: 'junk_metal', itemCount: 8, itemName: 'Schrott', repGain: 15, bonus: '+5% Verkaufserlös & Stadt-Beleuchtung' },
                { level: 2, title: 'Karawanen-Markthalle', minRep: 60, caps: 180, itemId: 'screws', itemCount: 6, itemName: 'Schrauben', repGain: 20, bonus: '+12% Verkaufserlös & Marktpavillon in 3D' },
                { level: 3, title: 'Gilden-Ehrenmonument', minRep: 100, caps: 350, itemId: 'circuit', itemCount: 4, itemName: 'Schaltkreise', repGain: 25, bonus: '+20% Verkaufserlös & goldenes Handels-Monument' }
            ]
        },
        new_arroyo: {
            id: 'oasis_circle',
            name: 'Oasen-Zirkel',
            motto: 'Grünes Leben im Ödland',
            colorHex: '#34d399',
            color3d: 0x34d399,
            upgrades: [
                { level: 1, title: 'Solarmasten & Filterwache', minRep: 25, caps: 80, itemId: 'junk_metal', itemCount: 8, itemName: 'Schrott', repGain: 15, bonus: '+5% Verkaufserlös & Bio-Laternen' },
                { level: 2, title: 'Hydroponik-Gewächskuppel', minRep: 60, caps: 180, itemId: 'adhesive', itemCount: 5, itemName: 'Kleber', repGain: 20, bonus: '+12% Verkaufserlös & Glaskuppel in 3D' },
                { level: 3, title: 'Lebensbaum-Obelisk', minRep: 100, caps: 350, itemId: 'circuit', itemCount: 4, itemName: 'Schaltkreise', repGain: 25, bonus: '+20% Verkaufserlös & Smaragd-Obelisk' }
            ]
        },
        steel_citadel: {
            id: 'steel_brotherhood',
            name: 'Stählerne Bastion',
            motto: 'Disziplin & Vorkriegstech',
            colorHex: '#38bdf8',
            color3d: 0x38bdf8,
            upgrades: [
                { level: 1, title: 'Flutlicht-Türme & Banner', minRep: 25, caps: 80, itemId: 'junk_metal', itemCount: 8, itemName: 'Schrott', repGain: 15, bonus: '+5% Verkaufserlös & Wachbanner' },
                { level: 2, title: 'Rüstungs-Schmiedekran', minRep: 60, caps: 180, itemId: 'gears', itemCount: 6, itemName: 'Zahnräder', repGain: 20, bonus: '+12% Verkaufserlös & Schmiedekran in 3D' },
                { level: 3, title: 'Titan-Ehrensäule', minRep: 100, caps: 350, itemId: 'circuit', itemCount: 4, itemName: 'Schaltkreise', repGain: 25, bonus: '+20% Verkaufserlös & leuchtendes Zitadellen-Monument' }
            ]
        }
    },

    getFactionProfile: function(cityId) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        return this.FACTIONS[cid];
    },

    getUpgradeLevel: function(state, cityId) {
        if (!state || !cityId || !state.cityUpgrades || typeof state.cityUpgrades !== 'object') return 0;
        return Math.max(0, Math.min(3, Number(state.cityUpgrades[cityId]) || 0));
    },

    getUpgradeDef: function(cityId, targetLevel) {
        const prof = this.getFactionProfile(cityId);
        return prof.upgrades.find(u => u.level === Number(targetLevel)) || null;
    },

    getSellBonusFactor: function(state, cityId) {
        const cid = cityId || (state && state.currentCityId) || 'rusty_springs';
        const lvl = this.getUpgradeLevel(state, cid);
        if (lvl >= 3) return 1.20;
        if (lvl === 2) return 1.12;
        if (lvl === 1) return 1.05;
        return 1.0;
    },

    canUpgradeCity: function(state, cityId) {
        if (!state || !cityId) return { ok: false, reason: 'Kein Spielstand' };
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const current = this.getUpgradeLevel(state, cid);
        if (current >= 3) return { ok: false, reason: 'Maximalausbau (3/3) erreicht', targetLevel: 3, current };
        const def = this.getUpgradeDef(cid, current + 1);
        const rep = this.get(state, cid);
        if (rep < def.minRep) {
            return { ok: false, reason: `Benötigt Ruf ${def.minRep} (aktuell ${rep})`, targetLevel: current + 1, current, def };
        }
        if ((state.caps || 0) < def.caps) {
            return { ok: false, reason: `Benötigt ${def.caps} KK`, targetLevel: current + 1, current, def };
        }
        const owned = Array.isArray(state.inventory)
            ? state.inventory.reduce((s, i) => s + (i && i.id === def.itemId ? (i.count || 0) : 0), 0)
            : 0;
        if (owned < def.itemCount) {
            return { ok: false, reason: `Benötigt ${def.itemCount}x ${def.itemName} (Besitz: ${owned})`, targetLevel: current + 1, current, def };
        }
        return { ok: true, targetLevel: current + 1, current, def };
    },

    upgradeCity: function(state, cityId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const check = this.canUpgradeCity(state, cityId);
        if (!check.ok || !check.def) {
            if (typeof UI !== 'undefined' && UI.log && check.reason) UI.log(check.reason, 'text-red-400');
            return false;
        }
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const def = check.def;
        state.caps = Math.max(0, (state.caps || 0) - def.caps);
        let rem = def.itemCount;
        for (let i = 0; i < state.inventory.length && rem > 0; i++) {
            const it = state.inventory[i];
            if (it && it.id === def.itemId) {
                const take = Math.min(it.count, rem);
                it.count -= take;
                rem -= take;
            }
        }
        state.inventory = state.inventory.filter(i => i && i.count > 0);
        if (!state.cityUpgrades || typeof state.cityUpgrades !== 'object') state.cityUpgrades = {};
        state.cityUpgrades[cid] = check.targetLevel;
        this.add(state, cid, def.repGain, `Ausbau Stufe ${check.targetLevel}`);
        if (typeof Game !== 'undefined' && typeof Game.updateQuestProgress === 'function') {
            Game.updateQuestProgress('city_upgrade', cid, 1);
        }
        const cname = this.NAMES[cid] || cid;
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🏙️ ${cname} ausgebaut (Stufe ${check.targetLevel}/3): ${def.title} — ${def.bonus}!`, 'text-[#39ff14] font-bold');
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        if (typeof Game !== 'undefined' && typeof Game.renderStaticMap === 'function' && window.TownHub?.isActive(state)) {
            Game.renderStaticMap();
        }
        return true;
    },

    getFactionQuestIds: function(cityId) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        if (cid === 'rusty_springs') return ['q_faction_guild_1', 'q_faction_guild_2'];
        if (cid === 'new_arroyo') return ['q_faction_oasis_1', 'q_faction_oasis_2'];
        return ['q_faction_steel_1', 'q_faction_steel_2'];
    },

    getFactionTitle: function(state, cityId) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const ids = this.getFactionQuestIds(cid);
        const done = Array.isArray(state?.completedQuests) ? state.completedQuests : [];
        const completedCount = ids.filter(id => done.includes(id)).length;
        if (completedCount < ids.length) return null;
        if (cid === 'rusty_springs') return 'Gilden-Meister';
        if (cid === 'new_arroyo') return 'Oasen-Hüter';
        return 'Bastions-Paladin';
    },

    getFactionProgress: function(state, cityId) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const ids = this.getFactionQuestIds(cid);
        const done = Array.isArray(state?.completedQuests) ? state.completedQuests : [];
        const active = Array.isArray(state?.activeQuests) ? state.activeQuests : [];
        const completedCount = ids.filter(id => done.includes(id)).length;
        const activeQuestRaw = active.find(q => q && ids.includes(q.id) && !done.includes(q.id)) || null;
        let activeQuest = activeQuestRaw;
        if (activeQuestRaw && typeof Game !== 'undefined' && Array.isArray(Game.questDefs)) {
            const def = Game.questDefs.find(d => d && d.id === activeQuestRaw.id);
            if (def && !activeQuestRaw.title) {
                activeQuest = { ...activeQuestRaw, title: def.title || activeQuestRaw.id };
            }
        }
        return {
            cityId: cid,
            faction: this.getFactionProfile(cid),
            questIds: ids,
            completedCount,
            totalCount: ids.length,
            activeQuest,
            title: this.getFactionTitle(state, cid)
        };
    },

    claimHonorGift: function(state, cityId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!state || this.get(state, cityId) < 100) return false;
        if (!state._cityHonorClaimed || typeof state._cityHonorClaimed !== 'object') state._cityHonorClaimed = {};
        if (state._cityHonorClaimed[cityId]) return false;
        state._cityHonorClaimed[cityId] = true;
        state.caps = (state.caps || 0) + 150;
        const gifts = {
            rusty_springs: { id: 'unique_rusty_carbine', count: 1, label: 'Staubläufer-Karabiner ★ & 150 KK' },
            new_arroyo:    { id: 'unique_arroyo_coat',   count: 1, label: 'Mantel des Oasen-Hüters ★ & 150 KK' },
            steel_citadel: { id: 'unique_citadel_fist',  count: 1, label: 'Stahlbrecher ★ & 150 KK' }
        };
        const g = gifts[cityId] || gifts.rusty_springs;
        if (typeof Game !== 'undefined' && typeof Game.safeGiveItem === 'function') Game.safeGiveItem(g.id, g.count);
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🏆 Ehrenbürger-Truhe (${this.NAMES[cityId] || cityId}): ${g.label}!`, 'text-yellow-300 font-bold');
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    DEFAULT_CONTROL: 25,

    FACTION_ELITE_STOCK: {
        rusty_springs: [
            { id: 'carbine_10mm', qty: 1, label: '10mm Karabiner' },
            { id: 'riot_shotgun', qty: 1, label: 'Riot-Schrotflinte' }
        ],
        new_arroyo: [
            { id: 'super_stimpack', qty: 2, label: 'Super-Stimpack' },
            { id: 'combat_armor', qty: 1, label: 'Kampfrüstung' }
        ],
        steel_citadel: [
            { id: 'metal_armor', qty: 1, label: 'Metallrüstung' },
            { id: 'plasma_rifle', qty: 1, label: 'Plasmagewehr' }
        ]
    },

    getFactionControl: function(state, cityId) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const map = state && state.factionControl && typeof state.factionControl === 'object' ? state.factionControl : null;
        if (!map || !Number.isFinite(map[cid])) return this.DEFAULT_CONTROL;
        return Math.max(0, Math.min(100, Math.round(map[cid])));
    },

    getControlTier: function(val) {
        const v = Number(val) || 0;
        if (v >= 75) return { id: 'stronghold', label: 'HOCHBURG', color: 'text-yellow-300', extraDiscount: 0.90, eliteShop: true, safetyPct: 25 };
        if (v >= 50) return { id: 'secured', label: 'GESICHERT', color: 'text-cyan-300', extraDiscount: 0.90, eliteShop: false, safetyPct: 15 };
        return { id: 'contested', label: 'UMKÄMPFT', color: 'text-green-400', extraDiscount: 1.0, eliteShop: false, safetyPct: 0 };
    },

    addControl: function(state, cityId, delta, reason) {
        if (window.CoopWalkActionGuard?.isBlocked()) return 0;
        if (!state || !delta) return 0;
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        if (!state.factionControl || typeof state.factionControl !== 'object') state.factionControl = {};
        const before = this.getFactionControl(state, cid);
        const beforeTier = this.getControlTier(before);
        const nextVal = Math.max(0, Math.min(100, before + Math.round(Number(delta))));
        state.factionControl[cid] = nextVal;
        const afterTier = this.getControlTier(nextVal);
        const fName = this.getFactionProfile(cid).name;
        if (typeof UI !== 'undefined' && UI.log) {
            if (afterTier.id !== beforeTier.id && nextVal > before) {
                UI.log(`⚑ ${fName} erreicht Sektor-Kontrolle „${afterTier.label}“ (${nextVal}%)${afterTier.eliteShop ? ' — Fraktions-Eliteware beim Händler!' : ' — -10% Extra-Rabatt!'}`, 'text-yellow-300 font-bold');
            } else if (reason) {
                UI.log(`⚑ ${fName}: ${delta >= 0 ? '+' : ''}${Math.round(delta)}% Sektor-Kontrolle (${nextVal}% · ${reason})`, 'text-cyan-300');
            }
        }
        return nextVal;
    },

    ensureEliteStock: function(state, cityId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return [];
        const cid = this.FACTIONS[cityId] ? cityId : ((state && state.currentCityId) || 'rusty_springs');
        if (!state || !state.shop || !state.shop.stock) return [];
        if (this.getFactionControl(state, cid) < 75) return [];
        if (!state.shop._eliteUnlocked || typeof state.shop._eliteUnlocked !== 'object') state.shop._eliteUnlocked = {};
        const offers = this.FACTION_ELITE_STOCK[cid] || [];
        if (!state.shop._eliteUnlocked[cid]) {
            offers.forEach(o => {
                state.shop.stock[o.id] = Math.max(Number(state.shop.stock[o.id] || 0), o.qty);
            });
            state.shop._eliteUnlocked[cid] = true;
        }
        return offers;
    },

    _buildFactionOps: function(cityId, seq = 1) {
        const cid = this.FACTIONS[cityId] ? cityId : 'rusty_springs';
        const smuggleMap = {
            rusty_springs: { target: 'nuka_cola', label: 'Nuka-Cola', max: 3 },
            new_arroyo: { target: 'stimpack', label: 'Stimpacks', max: 2 },
            steel_citadel: { target: 'duct_tape', label: 'Klebeband', max: 3 }
        };
        const sm = smuggleMap[cid] || smuggleMap.rusty_springs;
        return [
            {
                id: `fop_${cid}_escort_${seq}`,
                cityId: cid,
                kind: 'escort',
                title: 'ESKORTE: Karawanen-Korridor sichern',
                desc: 'Gewinne 2 Kämpfe oder durchquere Sektoren zur Wegesicherung.',
                max: 2,
                progress: 0,
                status: 'open',
                reward: { caps: 110, xp: 90, rep: 12, control: 18 }
            },
            {
                id: `fop_${cid}_smuggle_${seq}`,
                cityId: cid,
                kind: 'smuggle',
                target: sm.target,
                title: `SCHMUGGEL: ${sm.max}× ${sm.label} liefern`,
                desc: `Bringe diskret ${sm.max}× ${sm.label} zum Fraktions-Umschlagplatz.`,
                max: sm.max,
                progress: 0,
                status: 'open',
                reward: { caps: 125, xp: 95, rep: 15, control: 18 }
            },
            {
                id: `fop_${cid}_sabotage_${seq}`,
                cityId: cid,
                kind: 'sabotage',
                title: 'SABOTAGE: Ödland-Störaktion',
                desc: 'Plündere 2 Kisten/Relais oder schalte 2 Feinde in Umland-Sektoren aus.',
                max: 2,
                progress: 0,
                status: 'open',
                reward: { caps: 135, xp: 110, rep: 15, control: 20 }
            }
        ];
    },

    getFactionOps: function(state, cityId) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const cid = this.FACTIONS[cityId] ? cityId : ((s && s.currentCityId) || 'rusty_springs');
        const map = s && s.factionOps && typeof s.factionOps === 'object' ? s.factionOps : null;
        if (map && Array.isArray(map[cid]) && map[cid].length > 0) return map[cid];
        return this._buildFactionOps(cid, 1);
    },

    ensureFactionOps: function(state, cityId) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return [];
        const cid = this.FACTIONS[cityId] ? cityId : (s.currentCityId || 'rusty_springs');
        if (!s.factionOps || typeof s.factionOps !== 'object') s.factionOps = {};
        if (!Array.isArray(s.factionOps[cid]) || s.factionOps[cid].length === 0) {
            s.factionOps[cid] = this._buildFactionOps(cid, 1);
        }
        return s.factionOps[cid];
    },

    getFactionOpProgress: function(op, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!op || !s) return 0;
        if (op.kind === 'smuggle' && op.target) {
            const count = (s.inventory || []).filter(i => i && i.id === op.target).reduce((sum, i) => sum + (Number(i.count) || 0), 0);
            return Math.min(op.max, count);
        }
        return Math.min(op.max, Number(op.progress) || 0);
    },

    acceptFactionOp: function(cityId, opId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        if (!s) return false;
        const ops = this.ensureFactionOps(s, cityId);
        const op = ops.find(x => x.id === opId);
        if (!op || op.status !== 'open') return false;
        op.status = 'active';
        if (typeof UI !== 'undefined' && UI.log) UI.log(`⚑ Fraktions-Auftrag angenommen: ${op.title}`, 'text-cyan-300 font-bold');
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    onFactionOpProgress: function(kind, amount = 1, state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !s.factionOps || typeof s.factionOps !== 'object') return false;
        let changed = false;
        Object.values(s.factionOps).forEach(list => {
            if (!Array.isArray(list)) return;
            list.forEach(op => {
                if (!op || op.status !== 'active' || op.kind !== kind) return;
                if ((op.progress || 0) < op.max) {
                    op.progress = Math.min(op.max, (Number(op.progress) || 0) + Math.max(1, Number(amount) || 1));
                    changed = true;
                    if (op.progress >= op.max && typeof UI !== 'undefined' && UI.log) {
                        UI.log(`⚑ Fraktions-Auftrag bereit zur Abgabe: ${op.title}`, 'text-yellow-300 font-bold');
                    }
                }
            });
        });
        if (changed && typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return changed;
    },

    claimFactionOp: function(cityId, opId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const s = typeof Game !== 'undefined' ? Game.state : null;
        if (!s) return false;
        const cid = this.FACTIONS[cityId] ? cityId : (s.currentCityId || 'rusty_springs');
        const ops = this.ensureFactionOps(s, cid);
        const idx = ops.findIndex(x => x.id === opId);
        if (idx < 0) return false;
        const op = ops[idx];
        if (op.status !== 'active' || this.getFactionOpProgress(op, s) < op.max) return false;
        if (op.kind === 'smuggle' && op.target) {
            if (typeof Game.removeFromInventory !== 'function' || !Game.removeFromInventory(op.target, op.max)) {
                if (typeof UI !== 'undefined' && UI.error) UI.error('Schmuggelware fehlt im Inventar!');
                return false;
            }
        }
        const r = op.reward || {};
        if (r.caps) s.caps = (s.caps || 0) + r.caps;
        if (r.xp && typeof Game.gainExp === 'function') Game.gainExp(r.xp);
        if (r.rep) this.add(s, cid, r.rep, 'Fraktions-Operation');
        if (r.control) this.addControl(s, cid, r.control, op.kind.toUpperCase());
        const nextSeq = (Number(s._factionOpSeq) || 1) + 1;
        s._factionOpSeq = nextSeq;
        const fresh = this._buildFactionOps(cid, nextSeq).find(x => x.kind === op.kind);
        if (fresh) ops[idx] = fresh;
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`✔ Fraktions-Auftrag abgeschlossen (+${r.caps || 0} KK, +${r.control || 0}% Kontrolle)!`, 'text-[#39ff14] font-bold');
            if (typeof UI.update === 'function') UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    }
};

window.WastelandRadio = {
    broadcast: function(state, force = false) {
        if (!state || state.isGameOver || (state.dungeonLevel || 0) > 0) return null;
        if (!force && (state._radioCooldown || 0) > 0) {
            state._radioCooldown--;
            return null;
        }
        state._radioCooldown = 14;
        const locs = (typeof WorldGen !== 'undefined' && WorldGen.locations) ? WorldGen.locations : {};
        const sx = state.sector ? state.sector.x : 5;
        const sy = state.sector ? state.sector.y : 5;
        const wx = (state.weather && state.weather.type) || 'clear';

        const messages = [
            '📻 [THREE-VOLT]: „Willkommen bei Radio Ödland-Welle! Haltet die Stiefel trocken und die Magazine voll!“',
            wx === 'radstorm'
                ? '📻 [THREE-VOLT]: „Sturmwarnung auf allen Bändern! Zieht eure Gasmaske über oder sucht Schutz in der Oase Neu-Arroyo!“'
                : '📻 [THREE-VOLT]: „Wetterbericht: Klarer Himmel über den Karawanenrouten – beste Zeit zum Erkunden!“',
            locs.oasis ? `📻 [THREE-VOLT]: „Frisches Wasser gefällig? Sektor [${locs.oasis.x}, ${locs.oasis.y}] meldet grüne Kuppeln in Oase Neu-Arroyo!“` : null,
            locs.citadel ? `📻 [THREE-VOLT]: „Stahl-Zitadelle in Sektor [${locs.citadel.x}, ${locs.citadel.y}] sucht fähige Kämpfer für den Stählernen Ring!“` : null,
            '📻 [THREE-VOLT]: „Tipp des Tages: Wer sich in den Städten einen guten Ruf erarbeitet, reist bei den Karawanen gratis!“'
        ].filter(Boolean);

        // 30% Chance auf einen echten Abwurf-Notruf in einem Nachbarsektor!
        if (!state.radioCacheTarget && Math.random() < 0.32) {
            const tx = Math.max(0, Math.min(9, sx + (Math.random() < 0.5 ? 1 : -1)));
            const ty = Math.max(0, Math.min(9, sy + (Math.random() < 0.5 ? 1 : -1)));
            state.radioCacheTarget = { x: tx, y: ty };
            const signalMsg = `📻 [NOTRUF-SIGNAL]: „Schwaches Vorkriegs-Funkfeuer in Sektor [${tx}, ${ty}] geortet! Vorratskiste vermutet!“`;
            if (typeof UI !== 'undefined' && UI.log) UI.log(signalMsg, 'text-cyan-300 font-bold');
            return signalMsg;
        }

        const msg = messages[Math.floor(Math.random() * messages.length)];
        if (typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-cyan-300');
        return msg;
    },

    checkCachePickup: function(state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!state || !state.radioCacheTarget || !state.sector) return false;
        const t = state.radioCacheTarget;
        if (Number(state.sector.x) !== Number(t.x) || Number(state.sector.y) !== Number(t.y)) return false;
        state.radioCacheTarget = null;
        state.caps = (state.caps || 0) + 45;
        if (typeof Game !== 'undefined') {
            if (typeof Game.safeGiveItem === 'function') {
                Game.safeGiveItem('stimpack', 1);
                Game.safeGiveItem('screws', 3);
            }
            if (typeof Game.gainExp === 'function') Game.gainExp(30);
            if (typeof Game.saveGame === 'function') Game.saveGame();
        }
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log('📦 Funkfeuer-Vorratskiste gefunden! (+45 KK, 1× Stimpack, 3× Schrauben, +30 XP)', 'text-yellow-300 font-bold');
        }
        return true;
    },

    triggerCompanionChatter: function(state, context = 'walk', cityId = null) {
        if (!state || !window.CompanionSystem || typeof window.CompanionSystem.getActive !== 'function') return null;
        const comp = window.CompanionSystem.getActive(state);
        if (!comp) return null;
        if (context === 'walk') {
            if ((state._compChatterCooldown || 0) > 0) {
                state._compChatterCooldown--;
                return null;
            }
            state._compChatterCooldown = 22;
        }
        const lines = {
            rex: {
                city: cityId === 'new_arroyo'
                    ? '🐕 Rex wedelt begeistert am klaren Wasserbecken von Neu-Arroyo.'
                    : (cityId === 'steel_citadel' ? '🐕 Rex beschnuppert misstrauisch die schweren Stahlschotten.' : '🐕 Rex schnüffelt nach bekannten Händlern in Rusty Springs.'),
                walk: '🐕 Rex spitzt die Ohren und wittert Verstecke im Staub.'
            },
            ede: {
                city: cityId === 'steel_citadel'
                    ? '🤖 ED-E piept eine Vorkriegs-Militärfanfare zur Begrüßung.'
                    : '🤖 ED-E scannt fröhlich die Marktstände und speichert Frequenzen.',
                walk: '🤖 ED-E summt leise eine alte Radiosendung im Flug.'
            },
            boone: {
                city: cityId === 'steel_citadel'
                    ? '🎯 Boone nickt den Wachen anerkennend zu: „Gute Verteidigungslinie.“'
                    : '🎯 Boone behält trotz ruhiger Straßen stets die Dächer im Blick.',
                walk: '🎯 Boone überprüft sein Zielfernrohr: „Alles ruhig am Horizont.“'
            }
        };
        const set = lines[comp.id];
        const msg = set ? (set[context] || set.walk) : null;
        if (msg && typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-green-300 italic');
        return msg;
    }
};

window.WastelandApex = {
    BOSSES: [
        {
            id: 'apex_deathclaw',
            baseMonsterId: 'deathclaw',
            name: 'Matriarchin der Todeskrallen',
            minLvl: 8,
            hp: 680,
            dmg: 88,
            loot: 350,
            xp: [750, 980],
            bonusItem: 'nuka_quantum',
            badge: 'APEX-BESTIE · LVL 8+',
            desc: 'Uralte Alpha-Todeskralle aus den tiefsten Kratern. Enorme Klauenhiebe.'
        },
        {
            id: 'apex_behemoth',
            baseMonsterId: 'superMutant',
            name: 'Supermutanten-Behemoth',
            minLvl: 8,
            hp: 560,
            dmg: 68,
            loot: 320,
            xp: [680, 900],
            bonusItem: 'fusion_core',
            badge: 'APEX-MUTANT · LVL 8+',
            desc: 'Haushoher Mutant mit Hydranten-Keule und schwerer Stahlpanzerung.'
        },
        {
            id: 'apex_koloss',
            baseMonsterId: 'sentryBot',
            name: 'Wachbot-Koloss OMEGA',
            minLvl: 9,
            hp: 620,
            dmg: 72,
            loot: 340,
            xp: [780, 1050],
            bonusItem: 'mod_overcharge_coil',
            badge: 'APEX-MASCHINE · LVL 9+',
            desc: 'Schwer gepanzerter Vorkriegs-Koloss. Fusionskern im V.A.T.S. anvisieren!'
        }
    ],
    getStatus: function(apexId, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const def = this.BOSSES.find(b => b.id === apexId);
        if (!s || !def) return null;
        const lvl = s.lvl || 1;
        const killedLvl = (s._apexKilledLvl && s._apexKilledLvl[apexId]) || 0;
        const kills = (s._apexKills && s._apexKills[apexId]) || 0;
        return {
            def,
            lvlMet: lvl >= def.minLvl,
            doneThisLvl: killedLvl === lvl,
            canFight: lvl >= def.minLvl && killedLvl !== lvl,
            kills
        };
    },
    startFight: function(apexId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state) return false;
        const st = this.getStatus(apexId, Game.state);
        if (!st) return false;
        if (!st.lvlMet) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`${st.def.name} erst ab Level ${st.def.minLvl} aufspürbar!`, 'text-red-400');
            return false;
        }
        if (st.doneThisLvl) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`${st.def.name} wurde auf Stufe ${Game.state.lvl} bereits erlegt.`, 'text-yellow-300');
            return false;
        }
        const lvl = Game.state.lvl || 8;
        const scale = Math.max(1, 1 + Math.max(0, lvl - st.def.minLvl) * 0.12);
        const base = (Game.monsters && Game.monsters[st.def.baseMonsterId]) || { drops: [] };
        const enemy = {
            ...base,
            id: st.def.baseMonsterId,
            name: st.def.name,
            level: Math.max(st.def.minLvl, lvl + 1),
            hp: Math.floor(st.def.hp * scale),
            dmg: Math.floor(st.def.dmg * scale),
            loot: Math.floor(st.def.loot * scale),
            xp: [Math.floor(st.def.xp[0] * scale), Math.floor(st.def.xp[1] * scale)],
            isBoss: true,
            isApexBoss: true,
            apexId: st.def.id,
            isLegendary: true,
            drops: [...(base.drops || [])]
        };
        enemy.maxHp = enemy.hp;
        if (typeof Combat !== 'undefined' && typeof Combat.start === 'function') {
            Combat.start(enemy);
            return true;
        }
        return false;
    },
    onBossDefeated: function(enemy) {
        if (!enemy || !enemy.apexId || typeof Game === 'undefined' || !Game.state) return false;
        const def = this.BOSSES.find(b => b.id === enemy.apexId);
        if (!Game.state._apexKilledLvl || typeof Game.state._apexKilledLvl !== 'object') Game.state._apexKilledLvl = {};
        if (!Game.state._apexKills || typeof Game.state._apexKills !== 'object') Game.state._apexKills = {};
        Game.state._apexKilledLvl[enemy.apexId] = Game.state.lvl || 1;
        Game.state._apexKills[enemy.apexId] = (Game.state._apexKills[enemy.apexId] || 0) + 1;
        if (typeof Game.safeGiveItem === 'function') {
            Game.safeGiveItem('legendary_part', 1);
            if (def && def.bonusItem && Game.items && Game.items[def.bonusItem]) {
                Game.safeGiveItem(def.bonusItem, 1);
            }
        }
        const bonusName = (def && def.bonusItem && Game.items && Game.items[def.bonusItem]) ? Game.items[def.bonusItem].name : 'Spezial-Beute';
        if (typeof Combat !== 'undefined' && typeof Combat.log === 'function') {
            Combat.log(`👑 APEX-MONARCH ERLEGT: ${enemy.name}! +1× Legendäres Modul & +1× ${bonusName}!`, 'text-yellow-300 font-bold');
        }
        return true;
    }
};

window.SectorEvents = {
    MAX_ACTIVE: 2,
    DURATION_TICKS: 120,
    COOLDOWN_TICKS: 35,
    TYPES: [
        {
            id: 'sector_vertibird',
            icon: '🚁',
            name: 'Abgestürzter Vertibird',
            farbe: '#38bdf8',
            desc: 'Welt-Event · Rauchendes Vorkriegs-Wrack mit Energiezellen & Bauteilen',
            title: 'ABGESTÜRZTER VERTIBIRD',
            subtitle: 'WELT-EVENT · RAUCHENDES WRACK',
            text: 'Ein verrosteter Enklave-Vertibird qualmt zwischen Kratern und Stahlträgern. Das Heckfach flackert noch unter Restspannung.',
            choices: [
                {
                    label: 'Frachtraum mit Scanner knacken',
                    stat: 'INT', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 55;
                            Game.safeGiveItem('ammo_cell', 12);
                            Game.safeGiveItem('circuit', 2);
                            Game.gainExp(60);
                            return { title: 'FRACHTRAUM GEBORGEN', text: 'Du legst das Relais sauber lahm: +55 KK, 12x Energiezellen, 2x Schaltkreis & +60 XP!', tone: 'success' };
                        }
                        s.hp = Math.max(1, (s.hp || 20) - 10);
                        Game.safeGiveItem('junk_metal', 3);
                        return { title: 'LICHTBOGEN!', text: 'Ein Kondensator entlädt sich (-10 TP), aber du rettest 3x Schrottmetall.', tone: 'warn' };
                    }
                },
                {
                    label: 'Pilotenkabine rasch durchsuchen',
                    stat: 'PER', min: 5,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 35;
                            Game.safeGiveItem('stimpack', 1);
                            Game.safeGiveItem('radx', 1);
                            Game.gainExp(45);
                            return { title: 'NOTFALLKIT GEFUNDEN', text: 'Du bergst +35 KK, 1x Stimpack, 1x Rad-X und +45 XP!', tone: 'success' };
                        }
                        Game.safeGiveItem('stimpack', 1);
                        Game.gainExp(20);
                        return { title: 'KLEINER FUND', text: 'Die Konsole ist zerstört, aber ein Stimpack bleibt übrig (+20 XP).', tone: 'neutral' };
                    }
                },
                {
                    label: 'Wrack meiden',
                    run: () => ({ title: 'WEITERGEZOGEN', text: 'Du lässt das rauchende Wrack hinter dir.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'sector_caravan',
            icon: '🐪',
            name: 'Karawanen-Hilferuf',
            farbe: '#facc15',
            desc: 'Welt-Event · Festgefahrener Händler sucht Eskorte & Hilfe',
            title: 'KARAWANEN-HILFERUF',
            subtitle: 'WELT-EVENT · BLOCKIERTE HANDELSROUTE',
            text: 'Ein schwer beladener Brahmin-Karren steckt mit gebrochener Achse fest. Der Händler winkt dir erleichtert entgegen.',
            choices: [
                {
                    label: 'Achse richten & Geleitschutz geben',
                    stat: 'STR', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 75;
                            if (window.CityReputation) window.CityReputation.add(s, 'rusty_springs', 15, 'Karawanen-Hilfe');
                            Game.safeGiveItem('wasteland_stew', 1);
                            Game.gainExp(55);
                            return { title: 'KARAWANE GERETTET', text: 'Der Händler zahlt +75 KK, +15 Ruf in Rusty Springs und spendiert 1x Ödland-Eintopf (+55 XP)!', tone: 'success' };
                        }
                        s.caps = (s.caps || 0) + 25;
                        Game.gainExp(25);
                        return { title: 'PROVISORISCH GERICHTET', text: 'Es dauert etwas, aber der Wagen rollt wieder: +25 KK & +25 XP.', tone: 'neutral' };
                    }
                },
                {
                    label: 'Verletzten Kutscher verarzten',
                    stat: 'INT', min: 5,
                    run: (s, ok) => {
                        if (ok) {
                            s.caps = (s.caps || 0) + 50;
                            if (window.CityReputation) window.CityReputation.add(s, 'new_arroyo', 15, 'Karawanen-Arzt');
                            Game.safeGiveItem('rad_antidote_broth', 1);
                            Game.gainExp(50);
                            return { title: 'WUNDE VERSORGT', text: 'Dankbare Oasen-Händler! +50 KK, +15 Ruf in Neu-Arroyo, 1x Oasen-Kräutertee & +50 XP!', tone: 'success' };
                        }
                        s.caps = (s.caps || 0) + 20;
                        Game.gainExp(20);
                        return { title: 'KURZE HILFE', text: 'Der Kutscher dankt für das Wasser (+20 KK, +20 XP).', tone: 'neutral' };
                    }
                },
                {
                    label: 'Weiterziehen',
                    run: () => ({ title: 'WEITERGEZOGEN', text: 'Du wünschst dem Händler eine sichere Weiterfahrt.', tone: 'neutral' })
                }
            ]
        },
        {
            id: 'sector_emp',
            icon: '⚡',
            name: 'EMP-Anomalie',
            farbe: '#c084fc',
            desc: 'Welt-Event · Knisternde Vorkriegs-Relais mit Elektronik-Beute',
            title: 'EMP-ANOMALIE',
            subtitle: 'WELT-EVENT · ELEKTROMAGNETISCHES FELD',
            text: 'Bläuliche Funken tanzen über einem alten Sendemast. Im Zentrum schimmern unversehrte Vorkriegs-Kondensatoren.',
            choices: [
                {
                    label: 'Kondensatoren sicher entladen',
                    stat: 'LUC', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.safeGiveItem('circuit', 3);
                            Game.safeGiveItem('nuclear_mat', 2);
                            Game.safeGiveItem('emp_grenade', 1);
                            Game.gainExp(65);
                            return { title: 'RELAIS GEBORGEN', text: 'Perfektes Timing! 3x Schaltkreis, 2x Nuklear-Material, 1x EMP-Granate & +65 XP!', tone: 'success' };
                        }
                        s.hp = Math.max(1, (s.hp || 20) - 12);
                        Game.safeGiveItem('circuit', 1);
                        Game.gainExp(20);
                        return { title: 'ÜBERSPANNUNG!', text: 'Ein Blitz streift dich (-12 TP), immerhin 1x Schaltkreis gerettet.', tone: 'warn' };
                    }
                },
                {
                    label: 'Schutzanzug testen & Kern bergen',
                    stat: 'END', min: 6,
                    run: (s, ok) => {
                        if (ok) {
                            Game.safeGiveItem('circuit', 2);
                            Game.safeGiveItem('ammo_cell', 10);
                            Game.safeGiveItem('nuka_boost', 1);
                            Game.gainExp(55);
                            return { title: 'STABILER ZUGRIFF', text: 'Du trotzt dem Feld: 2x Schaltkreis, 10x Energiezellen, 1x Nuka-Boost & +55 XP!', tone: 'success' };
                        }
                        if (typeof Game.addRadiation === 'function') Game.addRadiation(8);
                        Game.safeGiveItem('circuit', 1);
                        Game.gainExp(25);
                        return { title: 'STRAHLUNGSSTOSS', text: '+8 RAD aufgenommen, aber 1x Schaltkreis geborgen (+25 XP).', tone: 'warn' };
                    }
                },
                {
                    label: 'Feld umgehen',
                    run: () => ({ title: 'SICHERER ABSTAND', text: 'Du umgehst das knisternde Feld weiträumig.', tone: 'neutral' })
                }
            ]
        }
    ],

    getActive: function(state) {
        if (!state) return [];
        if (!Array.isArray(state.sectorEvents)) state.sectorEvents = [];
        const tick = state._sectorEventTick || 0;
        state.sectorEvents = state.sectorEvents.filter(ev =>
            ev && !ev.resolved && Number.isFinite(Number(ev.x)) && Number.isFinite(Number(ev.y)) &&
            (!Number.isFinite(ev.expiresAtTick) || tick < ev.expiresAtTick)
        );
        return state.sectorEvents;
    },

    spawnOne: function(state, { announce = true } = {}) {
        if (!state) return null;
        const active = this.getActive(state);
        if (active.length >= this.MAX_ACTIVE) return null;
        const w = (typeof Game !== 'undefined' && Game.WORLD_W) ? Game.WORLD_W : 10;
        const h = (typeof Game !== 'undefined' && Game.WORLD_H) ? Game.WORLD_H : 10;
        const curX = state.sector ? Number(state.sector.x) : 5;
        const curY = state.sector ? Number(state.sector.y) : 5;
        const usedKeys = new Set(active.map(e => `${e.x},${e.y}`));
        usedKeys.add(`${curX},${curY}`);
        const wg = (typeof window !== 'undefined' && window.WorldGen) ? window.WorldGen : (typeof WorldGen !== 'undefined' ? WorldGen : null);
        if (wg && wg.locations) {
            Object.values(wg.locations).forEach(loc => {
                if (loc && Number.isFinite(Number(loc.x)) && Number.isFinite(Number(loc.y))) {
                    usedKeys.add(`${loc.x},${loc.y}`);
                }
            });
        }

        let tx = null, ty = null;
        for (let tries = 0; tries < 25; tries++) {
            const cx = Math.floor(Math.random() * w);
            const cy = Math.floor(Math.random() * h);
            if (!usedKeys.has(`${cx},${cy}`)) { tx = cx; ty = cy; break; }
        }
        if (tx === null) return null;

        const usedTypes = new Set(active.map(e => e.type));
        const pool = this.TYPES.filter(t => !usedTypes.has(t.id));
        const def = (pool.length > 0 ? pool : this.TYPES)[Math.floor(Math.random() * (pool.length > 0 ? pool.length : this.TYPES.length))];
        const tick = state._sectorEventTick || 0;
        const entry = {
            id: def.id,
            type: def.id,
            x: tx,
            y: ty,
            createdTick: tick,
            expiresAtTick: tick + this.DURATION_TICKS,
            resolved: false
        };
        active.push(entry);
        if (announce && typeof UI !== 'undefined' && UI.log) {
            UI.log(`📻 [THREE-VOLT]: „${def.icon} ${def.name} in Sektor [${tx}, ${ty}] gemeldet!“`, 'text-cyan-300 font-bold');
        }
        return entry;
    },

    ensureActive: function(state, targetCount = 1) {
        if (!state) return [];
        const cap = Math.min(this.MAX_ACTIVE, Math.max(0, targetCount));
        while (this.getActive(state).length < cap) {
            if (!this.spawnOne(state, { announce: false })) break;
        }
        return this.getActive(state);
    },

    tick: function(state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        if (!state || state.isGameOver || (state.dungeonLevel || 0) > 0) return null;
        state._sectorEventTick = (state._sectorEventTick || 0) + 1;
        const active = this.getActive(state);
        if ((state._sectorEventCooldown || 0) > 0) state._sectorEventCooldown--;
        if (active.length < this.MAX_ACTIVE && (state._sectorEventCooldown || 0) <= 0) {
            const spawned = this.spawnOne(state, { announce: true });
            state._sectorEventCooldown = this.COOLDOWN_TICKS;
            return spawned;
        }
        return null;
    },

    checkEntry: function(state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        if (!state || state.inDialog || state.isGameOver || (state.dungeonLevel || 0) > 0 || !state.sector) return null;
        const active = this.getActive(state);
        const idx = active.findIndex(e => Number(e.x) === Number(state.sector.x) && Number(e.y) === Number(state.sector.y));
        if (idx === -1) return null;
        const ev = active[idx];
        active.splice(idx, 1);
        const def = this.TYPES.find(t => t.id === ev.type) || this.TYPES[0];
        if (typeof UI !== 'undefined' && typeof UI.showWastelandEvent === 'function') {
            UI.showWastelandEvent(def);
        } else if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`${def.icon} Sektor-Event entdeckt: ${def.name}`, 'text-yellow-300 font-bold');
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return def;
    }
};

window.StoryCampaign = {
    CHAPTERS: [
        { id: 'act1', num: 1, label: '1·Vault', title: 'Akt 1: Aufbruch aus Vault 101', quests: ['q_start', 'q_explore', 'q_backpack'] },
        { id: 'act2', num: 2, label: '2·Städte', title: 'Akt 2: Funk & Drei Städte', quests: ['q_visit_arroyo', 'q_visit_citadel', 'q_radio_silence', 'q_ghost_machine'] },
        { id: 'act3', num: 3, label: '3·Nebel', title: 'Akt 3: Tiefen & Geisterstadt', quests: ['q_dungeon_dive', 'q_ghost_signal'] },
        { id: 'act4', num: 4, label: '4·Pakt', title: 'Akt 4: Akte Vault 101 & Drei-Städte-Pakt', quests: ['q_story_vault_archive', 'q_story_tri_city_accord'] },
        { id: 'act5', num: 5, label: '5·Overlord', title: 'Akt 5: Finale im Overlord-Bunker', quests: ['q_overlord_breach'] }
    ],
    ENDINGS: {
        republic: {
            id: 'republic',
            icon: '🕊️',
            title: 'ENDE A · DIE NEUE REPUBLIK',
            subtitle: 'Energie für alle drei Siedlungen',
            summary: 'Du drosselst den Overlord-Reaktor und speist Rusty Springs, Oase Neu-Arroyo und die Stahl-Zitadelle mit sauberer Energie. Karawanen verbinden das Ödland unter einer gemeinsamen Charta.',
            rewardText: '+500 KK · +1× Nuka-Cola Quantum · +25 Ruf in allen 3 Städten'
        },
        citadel: {
            id: 'citadel',
            icon: '⚙️',
            title: 'ENDE B · STÄHLERNE KONTROLLE',
            subtitle: 'Unbezwingbare Bastion-Doktrin',
            summary: 'Du übernimmst die Sicherheitsprotokolle des Overlord-Kerns und schmiedest mit der Stahl-Zitadelle eine gepanzerte Schutzmacht über dem Ödland.',
            rewardText: '+1× Exoskelett-Modul · +1× Kryo-Spule · +1× Legendäres Modul'
        },
        chaos: {
            id: 'chaos',
            icon: '☢️',
            title: 'ENDE C · ENTFESSELTES ÖDLAND',
            subtitle: 'Zentralkern überladen & zerstört',
            summary: 'Du sprengst die Vorkriegskontrolle für immer, entkommst im letzten Moment aus der Notschleuse und schenkst dem Ödland seine wilde Freiheit zurück.',
            rewardText: '+1000 KK · +2× Legendäres Modul · +1× Stealth Boy'
        }
    },
    getProgress: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const done = (s && Array.isArray(s.completedQuests)) ? s.completedQuests : [];
        const active = (s && Array.isArray(s.activeQuests)) ? s.activeQuests : [];
        const chapters = this.CHAPTERS.map(ch => {
            const total = ch.quests.length;
            const completedCount = ch.quests.filter(qid => done.includes(qid)).length;
            const hasActive = ch.quests.some(qid => active.some(aq => aq && aq.id === qid));
            return {
                ...ch,
                total,
                completedCount,
                done: completedCount >= total,
                active: completedCount < total && hasActive
            };
        });
        const storyOrder = this.CHAPTERS.flatMap(c => c.quests);
        const activeStoryId = storyOrder.find(qid => active.some(aq => aq && aq.id === qid)) || null;
        return {
            chapters,
            doneChapters: chapters.filter(c => c.done).length,
            totalChapters: chapters.length,
            activeStoryId,
            isOverlordUnlocked: this.isOverlordUnlocked(s),
            campaignCompleted: Boolean(s && s.campaignCompleted),
            ending: (s && s.campaignEnding && this.ENDINGS[s.campaignEnding]) ? this.ENDINGS[s.campaignEnding] : null
        };
    },
    isOverlordUnlocked: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return false;
        const done = Array.isArray(s.completedQuests) ? s.completedQuests : [];
        const active = Array.isArray(s.activeQuests) ? s.activeQuests : [];
        return done.includes('q_story_tri_city_accord')
            || active.some(q => q && q.id === 'q_overlord_breach')
            || done.includes('q_overlord_breach')
            || Boolean(s.campaignCompleted)
            || Number(s.lvl || 1) >= 10;
    },
    accessVaultStoryArchive: function(game) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return false;
        const firstTime = !g.state._vaultArchiveRead;
        g.state._vaultArchiveRead = true;
        const ov = (typeof WorldGen !== 'undefined' && WorldGen.locations && WorldGen.locations.overlord) ? WorldGen.locations.overlord : { x: 8, y: 8 };
        if (typeof g.addNotebookNote === 'function') {
            g.addNotebookNote({
                id: 'story_vault_dossier',
                title: 'EVAK-Akte: Projekt OVERLORD',
                text: `Aufseher-Protokoll entschlüsselt: Rusty Springs, Oase Neu-Arroyo, die Stahl-Zitadelle und das Geisterstadt-Relais bildeten das Vorkriegs-Versorgungsnetz für den geheimen Overlord-Bunker in Sektor [${ov.x}, ${ov.y}].`,
                sectorX: ov.x,
                sectorY: ov.y,
                source: 'Vault 101 Aufseher-Archiv',
                category: 'story'
            });
        }
        if (typeof g.updateQuestProgress === 'function') {
            g.updateQuestProgress('story_step', 'vault_archive', 1);
        }
        if (typeof g.saveGame === 'function') g.saveGame(true);
        if (typeof UI !== 'undefined' && typeof UI.showInfoDialog === 'function') {
            UI.showInfoDialog(
                'AUFSEHER-ARCHIV: PROJEKT OVERLORD',
                `${firstTime ? '🔓 EVAK-Protokoll entschlüsselt! ' : ''}Rusty Springs, Oase Neu-Arroyo, die Stahl-Zitadelle und die Geisterstadt waren einst Relaisknoten für den zentralen Overlord-Bunker (Sektor [${ov.x}, ${ov.y}]). Verbinde ihre Signale, um die Bunker-Schleuse zu öffnen!`
            );
        }
        return true;
    },
    onEnterOverlordTile: function(game) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return false;
        if (!this.isOverlordUnlocked(g.state)) {
            const prog = this.getProgress(g.state);
            const activeDef = prog.activeStoryId && Array.isArray(g.questDefs)
                ? g.questDefs.find(q => q && q.id === prog.activeStoryId)
                : null;
            const hint = activeDef ? `Aktuelle Hauptmission: „${activeDef.title}“.` : 'Schließe zuerst den „Pakt der Drei Städte“ ab (oder erreiche Stufe 10).';
            if (typeof UI !== 'undefined' && typeof UI.showInfoDialog === 'function') {
                UI.showInfoDialog('OVERLORD-BUNKER VERSIEGELT', `Die meterdicke Vorkriegs-Panzertür verweigert den Zutritt. ${hint}`);
            } else if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🔒 Overlord-Bunker versiegelt! ${hint}`, 'text-yellow-300');
            }
            return false;
        }
        if (typeof UI !== 'undefined' && typeof UI.showOverlordEntrance === 'function') {
            UI.showOverlordEntrance();
            return true;
        }
        if (typeof g.enterDungeon === 'function') {
            g.enterDungeon('overlord', 1, 1);
            return true;
        }
        return false;
    },
    onOverlordVaultOpened: function(game, capsReward = 300) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return false;
        g.state._overlordVaultPending = true;
        g.state._overlordLastCaps = capsReward;
        if (typeof g.saveGame === 'function') g.saveGame(true);
        if (typeof UI !== 'undefined' && typeof UI.showOverlordEndingChoice === 'function' && typeof document !== 'undefined' && document.body) {
            UI.showOverlordEndingChoice();
            return true;
        }
        return this.chooseEnding(g, 'republic');
    },
    chooseEnding: function(game, endingId = 'republic') {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return null;
        const ed = this.ENDINGS[endingId] || this.ENDINGS.republic;
        const s = g.state;
        s._overlordVaultPending = false;
        s.campaignCompleted = true;
        s.campaignEnding = ed.id;
        s.overlordClearedCount = (Number(s.overlordClearedCount) || 0) + 1;
        if (!s.unlockedEndings || typeof s.unlockedEndings !== 'object') s.unlockedEndings = {};
        s.unlockedEndings[ed.id] = true;

        if (ed.id === 'republic') {
            s.caps = (Number(s.caps) || 0) + 500;
            if (typeof g.addToInventory === 'function') g.addToInventory('nuka_quantum', 1);
            if (window.CityReputation && typeof window.CityReputation.add === 'function') {
                ['rusty_springs', 'new_arroyo', 'steel_citadel'].forEach(cid => window.CityReputation.add(s, cid, 25, 'Neue Republik'));
            }
        } else if (ed.id === 'citadel') {
            if (typeof g.addToInventory === 'function') {
                g.addToInventory('armor_mod_exo_pack', 1);
                g.addToInventory('mod_cryo_coil', 1);
                g.addToInventory('legendary_part', 1);
            }
        } else {
            s.caps = (Number(s.caps) || 0) + 1000;
            if (typeof g.addToInventory === 'function') {
                g.addToInventory('legendary_part', 2);
                g.addToInventory('stealth_boy', 1);
            }
        }

        if (window.WastelandChronicle) {
            window.WastelandChronicle.record(s, ed.icon, `Kampagnen-Finale: ${ed.title}`);
        }
        if (typeof g.updateQuestProgress === 'function') {
            g.updateQuestProgress('overlord_clear', 'overlord', 1);
        }
        if (typeof g.saveGame === 'function') g.saveGame(true);
        if (typeof UI !== 'undefined' && typeof UI.showOverlordEpilogue === 'function' && typeof document !== 'undefined' && document.body) {
            UI.showOverlordEpilogue(ed);
        } else if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`${ed.icon} ${ed.title} abgeschlossen!`, 'text-yellow-300 font-bold');
        }
        return ed;
    }
};

window.VeteranPrestige = {
    MAX_TIER: 5,
    ROMAN: ['', 'I', 'II', 'III', 'IV', 'V'],
    VETERAN_RECIPES: ['craft_veteran_stim', 'craft_mod_veteran_core', 'craft_armor_mod_veteran_weave'],
    getRoman: function(tier) {
        const t = Math.max(0, Math.floor(Number(tier || 0)));
        if (!t) return '';
        return this.ROMAN[t] || (t > 5 ? `V+${t - 5}` : String(t));
    },
    getTier: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return Math.max(0, Math.floor(Number((s && s.veteranTier) || 0)));
    },
    isEligible: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || s.isGameOver) return false;
        const done = Array.isArray(s.completedQuests) ? s.completedQuests : [];
        return Boolean(
            s.campaignCompleted
            || Number(s.overlordClearedCount || 0) > 0
            || done.includes('q_overlord_breach')
            || Number(s.lvl || 1) >= 10
        );
    },
    getModifiers: function(stateOrTier) {
        const tier = (typeof stateOrTier === 'number')
            ? Math.max(0, Math.floor(stateOrTier))
            : this.getTier(stateOrTier);
        if (tier <= 0) {
            return {
                tier: 0, active: false, roman: '', label: '',
                enemyHpMult: 1, enemyDmgMult: 1, bossMult: 1,
                radMult: 1, xpMult: 1, lootMult: 1, traderBonusPct: 0
            };
        }
        const roman = this.getRoman(tier);
        return {
            tier,
            active: true,
            roman,
            label: `🎖️ NG+ ${roman}`,
            enemyHpMult: Number((1 + tier * 0.35).toFixed(2)),
            enemyDmgMult: Number((1 + tier * 0.25).toFixed(2)),
            bossMult: Number((1 + tier * 0.20).toFixed(2)),
            radMult: Number((1 + tier * 0.15).toFixed(2)),
            xpMult: Number((1 + tier * 0.30).toFixed(2)),
            lootMult: Number((1 + tier * 0.25).toFixed(2)),
            traderBonusPct: tier * 10
        };
    },
    getSeal: function(state) {
        const mod = this.getModifiers(state);
        if (!mod.active) return null;
        return {
            id: `veteran_ng_${mod.tier}`,
            active: true,
            tier: mod.tier,
            label: `🎖️ VETERAN NG+ ${mod.roman}`,
            cls: 'border-amber-400 text-amber-300 bg-amber-950/45',
            hint: `Gegner ×${mod.enemyHpMult} HP / ×${mod.enemyDmgMult} DMG · +${Math.round((mod.xpMult - 1) * 100)}% XP · +${Math.round((mod.lootMult - 1) * 100)}% KK · +${Math.round((mod.radMult - 1) * 100)}% RAD`
        };
    },
    unlockRecipes: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || this.getTier(s) <= 0) return;
        if (!Array.isArray(s.knownRecipes)) s.knownRecipes = [];
        for (const rid of this.VETERAN_RECIPES) {
            if (!s.knownRecipes.includes(rid)) s.knownRecipes.push(rid);
        }
    },
    startNewGamePlus: function(game) {
        if (window.CoopWalkActionGuard?.isBlocked()) return { ok: false, reason: 'Im Koop-Gastmodus nicht verfügbar.' };
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return { ok: false, reason: 'Kein aktiver Spielstand.' };
        const s = g.state;
        if (!this.isEligible(s)) {
            return { ok: false, reason: 'Schließe zuerst den Overlord-Bunker ab oder erreiche Stufe 10.' };
        }
        const nextTier = this.getTier(s) + 1;
        const nextRoman = this.getRoman(nextTier);
        const mod = this.getModifiers(nextTier);
        const newSeed = Date.now() + nextTier * 7919;
        if (typeof WorldGen !== 'undefined' && typeof WorldGen.setSeed === 'function') {
            WorldGen.setSeed(newSeed);
        }
        const startSector = (typeof WorldGen !== 'undefined' && typeof WorldGen.getStartSector === 'function')
            ? WorldGen.getStartSector()
            : { x: 4, y: 4 };
        const defaultPOIs = { vault: { ...startSector }, city: { x: 4, y: 5 }, oasis: { x: 1, y: 1 }, citadel: { x: 8, y: 2 }, ghostTown: { x: 7, y: 7 }, overlord: { x: 8, y: 8 } };
        const keepInv = Array.isArray(s.inventory)
            ? JSON.parse(JSON.stringify(s.inventory)).filter(it => {
                const def = g.items && it && g.items[it.id];
                return it && it.id && (!def || def.type !== 'quest');
            })
            : [];
        if (!keepInv.some(it => it && it.id === 'camp_kit')) {
            keepInv.push({ id: 'camp_kit', count: 1, isNew: true });
        }
        const prevHist = Array.isArray(s.veteranHistory) ? [...s.veteranHistory] : [];
        prevHist.push({
            tier: nextTier,
            lvl: Number(s.lvl || 1),
            ending: s.campaignEnding || null,
            ts: Date.now()
        });
        const knownRecipes = Array.isArray(s.knownRecipes) ? [...s.knownRecipes] : [];
        for (const rid of this.VETERAN_RECIPES) {
            if (!knownRecipes.includes(rid)) knownRecipes.push(rid);
        }

        Object.assign(s, {
            worldSeed: newSeed,
            sector: startSector,
            startSector: startSector,
            worldPOIs: defaultPOIs,
            player: { x: 25, y: 25, rot: 0 },
            inventory: keepInv,
            camp: null,
            zeltStarthilfeErhalten: true,
            rads: 0,
            radRest: 0,
            view: 'map',
            zone: 'Ödland',
            inDialog: false,
            isGameOver: false,
            dungeonLevel: 0,
            dungeonType: null,
            inCityHub: null,
            enemy: null,
            explored: {},
            visitedSectors: [`${startSector.x},${startSector.y}`],
            discoveredPOIs: {},
            notebook: [],
            triggeredEvents: {},
            hiddenItems: {},
            activeQuests: [],
            completedQuests: [],
            _vaultArchiveRead: false,
            _overlordVaultPending: false,
            _kronosConfronted: false,
            storyFlags: {},
            campaignCompleted: false,
            campaignEnding: null,
            apexDefeated: [],
            veteranTier: nextTier,
            veteranHistory: prevHist,
            knownRecipes
        });

        if (typeof g.addToInventory === 'function' && g.items && g.items.veteran_stim) {
            g.addToInventory('veteran_stim', 1);
        }
        if (window.WastelandChronicle) {
            window.WastelandChronicle.record(s, '🎖️', `Ödland-Veteran NG+ ${nextRoman} gestartet`);
        }
        if (typeof g.syncAmmo === 'function') g.syncAmmo();
        if (typeof g.recalcStats === 'function') g.recalcStats();
        s.hp = s.maxHp;
        if (typeof g.checkNewQuests === 'function') g.checkNewQuests();
        if (typeof g.loadSector === 'function') g.loadSector(startSector.x, startSector.y);
        if (typeof g.saveGame === 'function') g.saveGame(true);
        if (typeof UI !== 'undefined') {
            if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
            if (typeof UI.log === 'function') {
                UI.log(`🎖️ ÖDLAND-VETERAN NG+ ${nextRoman} GESTARTET! Gegner ×${mod.enemyHpMult} HP · +${Math.round((mod.xpMult - 1) * 100)}% XP · +${Math.round((mod.lootMult - 1) * 100)}% KK!`, 'text-amber-300 font-bold');
            }
            if (typeof UI.update === 'function') UI.update();
        }
        return { ok: true, tier: nextTier, roman: nextRoman, modifiers: mod };
    }
};

// Zentrale Funktion für das Quest-Tracking (PIN-System 2.0)
if (typeof Game !== 'undefined' && !Game.trackQuest) {
    Game.trackQuest = function(qId, mode = 'toggle') {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        const navDa = typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function';
        if (!Array.isArray(this.state.pinnedQuestIds)) {
            this.state.pinnedQuestIds = this.state.trackedQuestId ? [this.state.trackedQuestId] : [];
        }
        const activeIds = new Set(Array.isArray(this.state.activeQuests) ? this.state.activeQuests.map(q => q && q.id).filter(Boolean) : []);
        this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => !activeIds.size || activeIds.has(id));
        if (this.state.trackedQuestId && !this.state.pinnedQuestIds.includes(this.state.trackedQuestId)) {
            this.state.pinnedQuestIds.unshift(this.state.trackedQuestId);
            if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
        }

        const applyNavForQuest = (targetId, clearOldId = null) => {
            if (!navDa) return;
            if (targetId) {
                const neu = Navigation.zielAusQuest(targetId);
                if (neu) {
                    Navigation.setzen(neu.x, neu.y);
                    Navigation.aktualisiere();
                    return;
                }
            }
            if (clearOldId && Navigation.stand) {
                const alt = Navigation.zielAusQuest(clearOldId);
                const akt = Navigation.stand();
                if (alt && akt && akt.x === alt.x && akt.y === alt.y) {
                    Navigation.loeschen();
                }
            }
        };

        if (mode === 'cycle') {
            if (this.state.pinnedQuestIds.length === 0) return;
            const curIdx = this.state.pinnedQuestIds.indexOf(this.state.trackedQuestId);
            const nextId = this.state.pinnedQuestIds[(curIdx + 1) % this.state.pinnedQuestIds.length];
            const prevId = this.state.trackedQuestId;
            this.state.trackedQuestId = nextId;
            applyNavForQuest(nextId, prevId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Fokus-Pin gewechselt.", "text-cyan-300");
        } else if (mode === 'focus') {
            if (!this.state.pinnedQuestIds.includes(qId)) {
                this.state.pinnedQuestIds.unshift(qId);
                if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
            }
            this.state.trackedQuestId = qId;
            applyNavForQuest(qId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Mission im Fokus angepinnt!", "text-yellow-400 font-bold");
        } else {
            // Standard 'toggle': Focus-Pin lösen (und ggf. zum nächsten Pin wechseln) oder neu anpinnen
            if (this.state.trackedQuestId === qId) {
                this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => id !== qId);
                const nextPinned = this.state.pinnedQuestIds[0] || null;
                this.state.trackedQuestId = nextPinned;
                applyNavForQuest(nextPinned, qId);
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log(nextPinned ? "Pin gelöst — nächster Pin im Fokus." : "Mission nicht mehr verfolgt.", "text-green-700");
                }
            } else {
                if (!this.state.pinnedQuestIds.includes(qId)) {
                    this.state.pinnedQuestIds.unshift(qId);
                    if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
                }
                this.state.trackedQuestId = qId;
                applyNavForQuest(qId);
                if (typeof UI !== 'undefined' && UI.log) UI.log("Mission angepinnt!", "text-yellow-400 font-bold");
            }
        }

        if (typeof this.saveGame === 'function') this.saveGame();

        if (typeof UI !== 'undefined') {
            if (UI.renderQuests && !UI.renderQuests._isChunkStub && this.state.view === 'quests') UI.renderQuests(UI._questsTab);
            if (UI.updateQuestTracker && !UI.updateQuestTracker._isChunkStub) UI.updateQuestTracker();
            if (UI.update) UI.update();
        }
    };
}




