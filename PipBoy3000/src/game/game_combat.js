// [2026-02-21 09:40:00] game_combat.js - Auto-Repair & Bulletproof Combat

window.Combat = {
    enemy: null,
    turn: 'player', 
    ended: false,
    logData: [], 
    selectedPart: 1, 
    
    bodyParts: [
        { name: "KOPF", hitMod: 0.6, dmgMod: 2.0 }, 
        { name: "KÖRPER", hitMod: 1.0, dmgMod: 1.0 }, 
        { name: "BEINE", hitMod: 1.3, dmgMod: 0.8 }
    ],

    // [NEU] REPARATUR-TOOL: Heilt kaputte Spielstände (NaN Errors)
    repairState: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!Game.state) return;
        if (isNaN(Game.state.xp) || Game.state.xp === null) Game.state.xp = 0;
        if (isNaN(Game.state.lvl) || Game.state.lvl === null) Game.state.lvl = 1;
        if (isNaN(Game.state.caps) || Game.state.caps === null) Game.state.caps = 0;
        if (isNaN(Game.state.kills) || Game.state.kills === null) Game.state.kills = 0;
        if (isNaN(Game.state.hp) || Game.state.hp === null) Game.state.hp = Game.state.maxHp || 20;
    },

    start: function(enemyInput) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.repairState(); // Repariert den Spieler VOR dem Kampf

        let enemyData = enemyInput;
        
        if (typeof enemyInput === 'string') {
            if (Game.monsters && Game.monsters[enemyInput]) {
                enemyData = Game.monsters[enemyInput];
                enemyData.id = enemyInput; 
            } else {
                enemyData = { id: enemyInput, name: "Mutierte Kreatur", hp: 20, dmg: 2, xp: 5 };
            }
        }
        
        Game.state.enemy = JSON.parse(JSON.stringify(enemyData || {})); 
        
        Game.state.enemy.name = Game.state.enemy.name || "Unbekanntes Monster";
        Game.state.enemy.hp = Game.state.enemy.hp || 20;
        Game.state.enemy.maxHp = Game.state.enemy.maxHp || Game.state.enemy.hp;
        Game.state.enemy.dmg = Game.state.enemy.dmg || 2;
        Game.state.enemy.xp = Game.state.enemy.xp || 5;

        this.enemy = Game.state.enemy;
        Game.state.view = 'combat';
        
        this.logData = [];
        this.turn = 'player';
        this.ended = false;
        this.selectedPart = 1; 
        
        this.log(`Kampf gestartet gegen: ${this.enemy.name}`, 'text-yellow-400 blink-red');
        UI.switchView('combat').then(() => {
            this.render();
            this.moveSelection(0); 
        });
    },

    log: function(msg, color='text-gray-300') {
        this.logData.unshift({t: msg, c: color});
        if(this.logData.length > 6) this.logData.pop();
        this.renderLogs();
    },

    renderLogs: function() {
        const el = document.getElementById('combat-log');
        if(!el) return;
        el.innerHTML = this.logData.map(l => `<div class="${l.c}">${l.t}</div>`).join('');
    },

    render: function() {
        if(typeof UI.renderCombat === 'function') UI.renderCombat();
        this.renderLogs();
    },

    moveSelection: function(dir) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (typeof this.selectedPart === 'undefined') this.selectedPart = 1;
        this.selectedPart += dir;
        
        if (this.selectedPart < 0) this.selectedPart = 2;
        if (this.selectedPart > 2) this.selectedPart = 0;

        for(let i=0; i<3; i++) {
            const btn = document.getElementById(`btn-vats-${i}`);
            if(btn) {
                btn.classList.remove('border-yellow-400', 'text-yellow-400', 'bg-yellow-900/40');
                if(i === this.selectedPart) {
                    btn.classList.add('border-yellow-400', 'text-yellow-400', 'bg-yellow-900/40');
                }
            }
        }
    },
    
    selectPart: function(index) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.selectedPart = index;
        this.moveSelection(0); 
    },

    confirmSelection: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.ended && this.turn === 'player') {
            this.playerAttack();
        }
    },

    triggerFeedback: function(type, value) {
        if (typeof window !== 'undefined' && window.PipAudio) {
            window.PipAudio.play(type === 'crit' ? 'crit' : (type === 'hit' ? 'hit' : (type === 'damage' ? 'damage' : 'miss')));
        }
        const layer = document.getElementById('combat-feedback-layer');
        if(!layer) return;

        const el = document.createElement('div');
        el.className = "float-text absolute font-bold text-4xl pointer-events-none z-50 text-shadow-black";
        
        const offset = Math.floor(Math.random() * 40) - 20;
        const offsetY = Math.floor(Math.random() * 40) - 20;
        el.style.transform = `translate(${offset}px, ${offsetY}px)`;

        if(type === 'hit') {
            el.innerHTML = `-${value}`;
            el.className += " text-yellow-400 animate-float-up"; 
        } else if(type === 'crit') {
            el.innerHTML = `CRIT! -${value}`;
            el.className += " text-red-500 text-6xl blink-red animate-float-up"; 
        } else if(type === 'miss') {
            el.innerHTML = "MISS";
            el.className += " text-gray-500 text-2xl animate-fade-out";
        } else if(type === 'damage') {
            el.innerHTML = `-${value}`;
            el.className += " text-red-600 animate-shake"; 
            
            const flash = document.getElementById('damage-flash');
            if(flash) {
                flash.classList.remove('hidden');
                flash.style.opacity = 0.5;
                setTimeout(() => { flash.style.opacity = 0; flash.classList.add('hidden'); }, 300);
            }
        } else if(type === 'dodge') {
            el.innerHTML = "AUSGEWICHEN";
            el.className += " text-blue-400 text-2xl animate-fade-out";
        }

        layer.appendChild(el);
        setTimeout(() => { el.remove(); }, 1000);
    },

    getSafeWeapon: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        let wpn = Game.state.equip.weapon;
        if (!wpn) return { id: 'fists', name: 'Fäuste', baseDmg: 2 };

        if (!wpn.id && wpn.name) {
            const foundId = Object.keys(Game.items).find(k => Game.items[k].name === wpn.name);
            if(foundId) wpn.id = foundId; 
            else return { id: 'fists', name: 'Fäuste (Fallback)', baseDmg: 2 };
        }
        
        if (!wpn.id) return { id: 'fists', name: 'Fäuste', baseDmg: 2 };

        return wpn;
    },

    getWeaponStats: function(item) {
        const dbItem = Game.items[item.id] || {};

        // Der Katalog führt Waffen mit `baseDmg`, nicht mit `dmg`. Vorher stand
        // hier `item.baseDmg || dbItem.dmg || 2` - das Inventar-Objekt ist aber
        // nur `{id, count}` und hat kein baseDmg, und dbItem.dmg gibt es nicht.
        // Ergebnis: jede Waffe machte 2 Schaden, ein Alien Blaster (80) so viel
        // wie die Fäuste. Der Katalogwert wurde nur in den Anzeigen gelesen
        // (docs/BEFUNDE.md, 10).
        // Reihenfolge: erst ein am Item festgeschriebener Wert (legendäre
        // Waffen tragen ihren Schaden in `dmg`), dann der Katalogwert, dann
        // der Notnagel 2.
        let dmg;
        if (item.dmg !== undefined && item.dmg !== null) {
            dmg = item.dmg;
        } else {
            dmg = dbItem.baseDmg || dbItem.dmg || item.baseDmg || 2;
            // Nur hier greift der Präfix-Wurf (`props.dmgMult`, z.B. 1.5 für
            // legendär). Ein festgeschriebener Wert hat ihn schon angewandt -
            // sonst würde doppelt multipliziert.
            const dmgMult = (item.props && item.props.dmgMult) || 1;
            dmg = Math.floor(dmg * dmgMult);
        }
        const modDmgMult = (item.props && item.props.modDmgMult) || 1;
        if (modDmgMult !== 1) dmg = Math.floor(dmg * modDmgMult);

        const ammoType = item.ammoType || dbItem.ammoType || null;
        const baseAmmoCost = (item.ammoCost !== undefined) ? item.ammoCost : (dbItem.ammoCost || 1);
        const ammoRed = (item.props && item.props.ammoReduction) || 0;
        const ammoCost = ammoType ? Math.max(1, baseAmmoCost - ammoRed) : baseAmmoCost;

        return { dmg, ammoType, ammoCost };
    },

    calculateHitChance: function(partIndex) {
        const part = this.bodyParts[partIndex];
        const perception = Game.getStat('PER');
        
        let chance = 50 + (perception * 5);
        chance *= part.hitMod;
        
        const wpn = this.getSafeWeapon();
        const wId = wpn.id.toLowerCase();
        
        const rangedKeywords = ['pistol', 'rifle', 'gun', 'shotgun', 'smg', 'minigun', 'blaster', 'sniper', 'cannon', 'gewehr', 'flinte', 'revolver'];
        const isRanged = rangedKeywords.some(k => wId.includes(k));

        if (!isRanged) chance += 20;
        if (wpn.props && wpn.props.hitBonus) chance += wpn.props.hitBonus;

        return Math.min(95, Math.floor(chance));
    },

    playerAttack: function(partIdx) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.ended || !this.enemy || this.enemy.hp <= 0 || this.enemy._defeated || this.turn !== 'player') return;

        if (Number.isInteger(partIdx) && partIdx >= 0 && partIdx < this.bodyParts.length) {
            this.selectedPart = partIdx;
        }
        const partIndex = this.selectedPart;
        const part = this.bodyParts[partIndex];
        const hitChance = this.calculateHitChance(partIndex);
        
        let wpn = this.getSafeWeapon();
        const stats = this.getWeaponStats(wpn);
        const wId = wpn.id.toLowerCase();

        if(stats.ammoType && wId !== 'alien_blaster') { 
             const verfuegbar = (Game.state.inventory || []).reduce((sum, item) => sum + (item.id === stats.ammoType ? (Number(item.count) || 0) : 0), 0);
             const hasAmmo = verfuegbar >= stats.ammoCost && Game.removeFromInventory(stats.ammoType, stats.ammoCost);
             if(!hasAmmo) {
                 if(typeof UI.showCombatEffect === 'function') {
                     UI.showCombatEffect("* KLICK *", "MUNITION LEER!", "red", 2300);
                 }
                 this.log("WAFFE LEER! *KLICK*", "text-red-500 font-bold text-xl");
                 setTimeout(() => {
                     if (typeof Game.switchToBestMelee === 'function') {
                         Game.switchToBestMelee();
                     } else {
                         this.log("Manuell wechseln!", "text-yellow-400");
                     }
                 }, 800);
                 return; 
             }
        }

        const roll = Math.random() * 100;
        
        const screen = document.getElementById('game-screen');
        if(screen) {
            screen.classList.add('shake-anim'); 
            setTimeout(() => screen.classList.remove('shake-anim'), 200);
        }

        if(roll <= hitChance) {
            let dmg = stats.dmg;
            if(wpn.props && wpn.props.dmgMult) dmg *= wpn.props.dmgMult;

            const isRanged = stats.ammoType !== null; 

            if(!isRanged || wpn.id === 'rifle_butt') {
                dmg += Math.floor(Game.getStat('STR') / 2);
                const sluggerLvl = Game.getPerkLevel('slugger');
                if(sluggerLvl > 0) dmg = Math.floor(dmg * (1 + (sluggerLvl * 0.1)));
            } else {
                const gunLvl = Game.getPerkLevel('gunslinger');
                if(gunLvl > 0) dmg = Math.floor(dmg * (1 + (gunLvl * 0.1)));
            }

            dmg *= part.dmgMod;

            let isCrit = false;
            let critChance = (Game.state.critChance || 5) + ((wpn.props && wpn.props.critBonus) || 0); 
            
            if(Math.random() * 100 <= critChance) {
                dmg *= 2;
                isCrit = true;
                this.log(">> KRITISCHER TREFFER! <<", "text-yellow-400 font-bold animate-pulse");
                if(typeof UI.showCombatEffect === 'function') UI.showCombatEffect("CRITICAL!", "DOPPELTER SCHADEN", "yellow", 1500);
                
                if (Game.getPerkLevel('mysterious_stranger') > 0) {
                    this.log("Der Fremde hilft dir...", "text-gray-400 text-xs");
                }
            }

            dmg = Math.floor(dmg);
            this.enemy.hp -= dmg;
            
            if(wpn.effectHeal) {
                Game.state.hp = Math.min(Game.getMaxHp(), Game.state.hp + wpn.effectHeal);
                this.log(`Vampir: +${wpn.effectHeal} HP`, "text-green-400");
            }
            
            this.log(`Treffer: ${part.name} für ${dmg} Schaden!`, 'text-green-400 font-bold');
            this.triggerFeedback(isCrit ? 'crit' : 'hit', dmg);

            const el = document.getElementById('enemy-img'); 
            if(el) {
                el.classList.add('animate-pulse');
                setTimeout(() => el.classList.remove('animate-pulse'), 200);
            }

            if(this.enemy.hp <= 0) {
                this.win();
                return;
            }
        } else {
            this.log("Daneben!", 'text-gray-500');
            this.triggerFeedback('miss');
        }

        this.turn = 'enemy';
        this.render(); 
        setTimeout(() => this.enemyTurn(), 1000);
    },

    enemyTurn: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        // Ein bereits geplanter Gegnerzug darf während einer künftigen
        // Übergangssperre keinen Permadeath und keine Löschung auslösen.
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if(!this.enemy || this.enemy.hp <= 0) return;
        
        const agi = Game.getStat('AGI');
        const enemyHitChance = 85 - (agi * 3); 
        
        const roll = Math.random() * 100;

        if(roll <= enemyHitChance) {
            let dmg = this.enemy.dmg;
            // Rüstungsschutz aus allen fünf Slots. Vorher las dieser Block
            // `equip[slot].def` - ein Feld, das kein Rüstungsteil besaß.
            // Rüstung schützte damit gar nicht (docs/BALANCE_BEFUNDE.md, B1).
            const armor = (typeof Game.equipDef === 'function') ? Game.equipDef() : 0;
            
            let dmgTaken = Math.max(1, dmg - Math.floor(armor / 2));
            Game.state.hp -= dmgTaken;
            this.log(`${this.enemy.name} trifft dich: -${dmgTaken} HP`, 'text-red-500 font-bold');
            this.triggerFeedback('damage', dmgTaken);

            if(Game.state.hp <= 0) {
                Game.state.hp = 0;
                Game.state.isGameOver = true;
                
                console.log("☠️ PERMADEATH: Player died. Initiating deletion...");
                
                const slotToDelete = Game.state.saveSlot;
                
                if(typeof Network !== 'undefined' && Network.active) {
                    Network.registerDeath(Game.state);
                }
                
                if (typeof Network !== 'undefined' && slotToDelete !== undefined && slotToDelete !== null && slotToDelete !== -1) {
                    Network.deleteSlot(slotToDelete)
                        .then(() => console.log(`✅ Slot ${slotToDelete} permanent entfernt.`))
                        .catch(err => console.error("❌ Firebase Delete Error:", err));
                }
                
                if(typeof UI !== 'undefined' && UI.showGameOver) {
                    UI.showGameOver();
                }
                
                Game.state.saveSlot = -1;
                const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
                setTimeout(() => {
                    if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
                    if (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration)) return;
                    Game.state = null;
                    localStorage.removeItem('pipboy_save');
                }, 1000);
                return;
            }
        } else {
            this.log(`${this.enemy.name} verfehlt dich!`, 'text-blue-300');
            this.triggerFeedback('dodge');
        }
        this.turn = 'player';
        UI.update(); 
        this.render();
    },

    // Einmal pro Begegnung würfeln; ein künftiger Koop-Kampf kann denselben
    // Wert allen Teilnehmern geben. Keine Spielstände werden hier verändert.
    wuerfleKampfErfahrung: function(enemy, zufall = Math.random) {
        let xp = 5;
        if (enemy && enemy.xp !== undefined) {
            if (Array.isArray(enemy.xp) && enemy.xp.length >= 2) {
                xp = Number(enemy.xp[0]) + Math.floor(zufall() * (Number(enemy.xp[1]) - Number(enemy.xp[0])));
            } else xp = Number(enemy.xp) || 5;
        }
        return isNaN(xp) ? 5 : xp;
    },

    // Für jeden Teilnehmer separat aufrufen – keine geteilte Beuteliste.
    // Diese Funktion prüft nur einen Eintrag und vergibt noch keine Gegenstände.
    wuerfleGegnerDrop: function(drop, zufall = Math.random) {
        if (!drop || !drop.id) return false;
        const chance = drop.c !== undefined ? Number(drop.c) : 1;
        return !(zufall() >= chance);
    },

    win: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.enemy._defeated) return;
        this.ended = true;
        this.turn = 'ended';
        this.enemy._defeated = true;

        const wasLegendary = Boolean(this.enemy && this.enemy.isLegendary);
        let triggerLegendaryDice = false;

        try {
            this.repairState(); // Sicherheitshalber vor dem Speichern nochmal reparieren

            const enemyName = (this.enemy && this.enemy.name) ? String(this.enemy.name) : "Kreatur";
            this.log(`${enemyName} besiegt!`, 'text-yellow-400 font-bold');
            
            const xpBase = this.wuerfleKampfErfahrung(this.enemy);

            if(typeof Game.gainExp === 'function') Game.gainExp(xpBase);
            
            if(this.enemy && this.enemy.loot !== undefined) {
                let maxLoot = Number(this.enemy.loot);
                if (!isNaN(maxLoot) && maxLoot > 0) {
                    let caps = Math.floor(Math.random() * maxLoot) + 1;
                    if(Game.state) Game.state.caps = (Game.state.caps || 0) + caps;
                    this.log(`Gefunden: ${caps} Kronkorken`, 'text-yellow-200');
                }
            }
            
            if(this.enemy && this.enemy.drops) {
                let dropsArr = Array.isArray(this.enemy.drops) ? this.enemy.drops : [this.enemy.drops];
                dropsArr.forEach(d => {
                    if (!this.wuerfleGegnerDrop(d)) return;
                    // Kronkorken sind kein Item, sondern die Währung. Roh ins
                    // Inventar gelegt landeten sie als unsichtbarer Eintrag ohne
                    // Item-Definition und das Guthaben blieb unverändert
                    // (docs/BEFUNDE.md, 5). safeGiveItem verbucht sie richtig.
                    const give = (typeof Game.safeGiveItem === 'function')
                        ? Game.safeGiveItem.bind(Game)
                        : (id, n) => {
                            if (id === 'caps') Game.state.caps = (Game.state.caps || 0) + n;
                            else Game.addToInventory(id, n);
                        };

                    // Waffen laufen über den Präfix-Würfel. Vorher fiel jede
                    // Waffe nackt aus einem Gegner, obwohl die Tabelle
                    // lootPrefixes bereitstand und generateLoot nie gerufen
                    // wurde (docs/BEFUNDE.md, 9).
                    const def = Game.items && Game.items[d.id];
                    if (def && def.type === 'weapon' && typeof Game.generateLoot === 'function') {
                        const loot = Game.generateLoot(d.id);
                        if (loot && loot.props) {
                            Game.addToInventory(loot);
                            this.log(`Besonderer Fund: ${loot.props.name}`, loot.props.color || 'text-yellow-300');
                            return; // forEach: dieser Drop ist erledigt
                        }
                    }
                    give(d.id, 1);
                });
            }

            let mobId = (this.enemy && this.enemy.id) ? this.enemy.id : null;
            if(!mobId && typeof Game.monsters === 'object' && Game.monsters !== null) {
                const cleanName = enemyName.replace(/Legendäre /g, '').replace(/Legendärer /g, '');
                for(let k in Game.monsters) {
                    if(Game.monsters[k] && Game.monsters[k].name === cleanName) {
                        mobId = k;
                        break;
                    }
                }
            }
            
            if(mobId && typeof Game.updateQuestProgress === 'function') {
                Game.updateQuestProgress('kill', mobId, 1);
            }

            if(Game.state) {
                if(isNaN(Game.state.kills)) Game.state.kills = 0;
                Game.state.kills++;
            }

            if (wasLegendary && typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                const luc = (typeof Game !== 'undefined' && typeof Game.getStat === 'function') ? (Game.getStat('LUC') || 5) : 5;
                const chance = Math.min(0.65, 0.40 + Math.max(0, luc - 5) * 0.03);
                if (Math.random() < chance) {
                    triggerLegendaryDice = true;
                    this.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
                    if (typeof UI.log === 'function') {
                        UI.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
                    }
                }
            }

            if(typeof Game.saveGame === 'function') Game.saveGame();
            if(typeof this.render === 'function') this.render();

        } catch (err) {
            console.error("Combat Win Error gesichert:", err);
            this.log("Systemfehler behoben.", "text-gray-500");
        } finally {
            setTimeout(() => {
                if(Game.state) Game.state.enemy = null;
                this.enemy = null;
                this.ended = false;
                if (triggerLegendaryDice && typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                    UI.startMinigame('dice', () => {
                        if (typeof UI.switchView === 'function') UI.switchView('map');
                    });
                } else if(typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                    UI.switchView('map');
                }
            }, 1500);
        }
    },

    flee: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.turn !== 'player') return;
        this.repairState(); // Auch bei der Flucht aufräumen
        if(Math.random() < 0.5) {
            this.ended = true;
            this.turn = 'ended';
            this.log("Flucht gelungen!", 'text-green-400');
            this.triggerFeedback('dodge'); 
            setTimeout(() => {
                if(Game.state) Game.state.enemy = null;
                this.enemy = null;
                this.ended = false;
                if(typeof UI.switchView === 'function') UI.switchView('map');
            }, 800);
        } else {
            this.log("Flucht fehlgeschlagen!", 'text-red-500');
            this.turn = 'enemy';
            setTimeout(() => this.enemyTurn(), 800);
        }
    }
};
