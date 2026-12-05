// [TIMESTAMP] 2026-01-18 16:00:00 - game_world_logic.js - Camp Kit Trading Blocked

window.GameCampRules = {
    POI_TILES: ['V', 'C', 'G', 'S', 'H', 'A', 'R', 'K'],
    blockReason: function(state) {
        if (!state) return 'Kein aktiver Spielstand.';
        if ((state.dungeonLevel || 0) > 0) return 'In Dungeons und Innenräumen kannst du kein Zelt aufschlagen!';
        const zone = String(state.zone || '');
        if (zone.includes('Stadt') || zone.includes('Geister')) return 'In Siedlungen und Gefahrenzonen ist kein Zelt erlaubt!';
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
            for (const key of ['vault', 'city', 'ghostTown']) {
                const loc = WorldGen.locations[key];
                if (loc && loc.x === sx && loc.y === sy) {
                    return 'In einem Sektor mit POI-Standort kannst du kein Zelt aufschlagen!';
                }
            }
        }
        return null;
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
        const lvl = this.state.camp.level;
        if(lvl >= 10) { UI.log("Lager ist bereits auf Maximalstufe (10)!", "text-yellow-400"); return; }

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
        UI.log(`Lager verbessert auf Stufe ${this.state.camp.level}!`, "text-green-400 font-bold animate-pulse");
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
        const dosis = type === 'b' ? 5 : 10;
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
        const dosis = this.strahlungsDosis(5, true);
        const radDanach = Math.min(state.maxHp, Math.max(0, (state.rads || 0) + dosis));
        const maxDanach = Math.max(0, state.maxHp - radDanach);
        const hpDanachRad = Math.min(state.hp, maxDanach);
        const toedlich = dosis > 0 && hpDanachRad <= 0;
        const lvl = state.camp.level || 1;
        const prozent = lvl >= 10 ? 100 : Math.min(100, 30 + (lvl - 1) * 8);
        const hpDanach = toedlich ? 0 : Math.min(maxDanach, hpDanachRad + Math.floor(maxDanach * prozent / 100));
        return {dosis, radDanach, maxDanach, hpDanach, toedlich};
    },

    restInCamp: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.camp || this.state.isGameOver) return;
        const lvl = this.state.camp.level || 1;
        const dosis = this.strahlungsDosis(5, true);
        this.addRadiation(5);
        if(this.state.isGameOver) { this.saveGame(true); return; }

        const effectiveMax = this.state.maxHp - (this.state.rads || 0);
        let healPct = 30 + ((lvl - 1) * 8); 
        if(lvl >= 10) healPct = 100;
        if(healPct > 100) healPct = 100;

        const healAmount = Math.floor(effectiveMax * (healPct / 100));
        const oldHp = this.state.hp;
        
        this.state.hp = Math.min(effectiveMax, this.state.hp + healAmount);
        const healed = Math.floor(this.state.hp - oldHp);

        UI.log(`Geschlafen (Lager Stufe ${lvl}).`, "text-blue-300");
        UI.log(`Regeneration: ${healPct}% (+${healed} TP) / +${dosis} RADS`, "text-green-400 font-bold");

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

        // Bewusst ueber equipBonus() und nicht ueber getStat(): getStat setzt
        // fuer jeden unbekannten Schluessel eine Basis von 5 an, ein Spieler
        // ohne Schutz haette damit schon 5 Prozent Resistenz.
        const resistenz = this.equipBonus('RAD_RESIST') +
            ((typeof this.buffBonus === 'function') ? this.buffBonus('RAD_RESIST') : 0);
        const schutz = this.equipBonus('RAD');
        reduction += resistenz / 100;
        reduction += schutz / 100;
        reduction = Math.min(0.90, reduction);

        const rest = amount * (1 - reduction);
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
            if(UI && UI.showGameOver) UI.showGameOver();
        }
        UI.update();
    },

    heal: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.state.caps >= 25) { 
            this.state.caps -= 25; 
            this.state.rads = 0; 
            this.state.hp = this.state.maxHp; 
            UI.log("BEHANDLUNG ERFOLGREICH.", "text-green-400 font-bold");
            UI.update(); 
            setTimeout(() => {
                if (Game.state.view === 'clinic') {
                    if(typeof UI.renderCity === 'function') UI.renderCity();
                }
            }, 1500); 
        } else { UI.log("Zu wenig Kronkorken.", "text-red-500"); }
    },

    buyAmmo: function(qty) { if (window.CoopWalkActionGuard?.isBlocked()) return; this.buyItem('ammo', qty); },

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

        // Charisma wirkt auf den Endpreis, nachdem die Paketgröße feststeht.
        if (pricePerUnit > 0) {
            pricePerUnit = Math.max(1, Math.round(pricePerUnit * this.charismaFaktor('kaufen')));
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

        let valMult = entry.props && entry.props.valMult ? entry.props.valMult : 1;
        // Grundwert 25 % des Katalogpreises, CHA hebt ihn an.
        let unitPrice = Math.floor((item.cost * 0.25) * valMult * this.charismaFaktor('verkaufen'));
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
