// [2026-02-17 12:30:00] game_core.js - Safe Definition Fix

// WICHTIG: Wir definieren Game hier neu, falls es noch nicht existiert.
// Modul-lokaler Render-Timing-Status (haelt Object.keys(Game) fuer den Coop-Guard unveraendert).
let _drawPx = null;
let _drawPy = null;
let _drawCamX = null;
let _drawCamY = null;
let _drawActivityAt = 0;

window.Game = {
    // Globale Konstanten (Auf 50 erhöht für die neuen Flüsse)
    TILE: 30, 
    MAP_W: 50, 
    MAP_H: 50,
    WORLD_W: 10, 
    WORLD_H: 10, 
    
    // Daten-Container (Fallback falls Data-Files fehlen)
    colors: (typeof window.GameData !== 'undefined') ? window.GameData.colors : {},
    items: (typeof window.GameData !== 'undefined') ? window.GameData.items : {},
    monsters: (typeof window.GameData !== 'undefined') ? window.GameData.monsters : {},
    recipes: (typeof window.GameData !== 'undefined') ? window.GameData.recipes : [],
    perkDefs: (typeof window.GameData !== 'undefined') ? window.GameData.perks : [],
    questDefs: (typeof window.GameData !== 'undefined') ? window.GameData.questDefs : [],

    lootPrefixes: {
        'rusty': { name: 'Rostige', dmgMult: 0.8, valMult: 0.5, color: 'text-gray-500' },
        'hardened': { name: 'Gehärtete', dmgMult: 1.2, valMult: 1.3, color: 'text-gray-300' },
        'precise': { name: 'Präzise', dmgMult: 1.1, valMult: 1.5, bonus: {PER: 1}, color: 'text-blue-300' },
        'radiated': { name: 'Verstrahlte', dmgMult: 1.0, valMult: 1.2, effect: 'rads', color: 'text-green-300' },
        'legendary': { name: 'Legendäre', dmgMult: 1.5, valMult: 3.0, bonus: {LUC: 2}, color: 'text-yellow-400 font-bold' }
    },

    state: null, 
    worldData: {}, 
    ctx: null, 
    loopId: null, 
    camera: { x: 0, y: 0 }, 
    cacheCanvas: null, 
    cacheCtx: null,
    saveTimer: null, 
    isDirty: false,

    initCanvas: function(keepLoop) { 
        const cvs = document.getElementById('game-canvas'); 
        if(!cvs) return; 
        const viewContainer = document.getElementById('view-container'); 
        if(!viewContainer) return;
        
        const rawDpr = window.devicePixelRatio || 1;
        const dpr = Math.min(rawDpr, 2);
        const rect = typeof viewContainer.getBoundingClientRect === 'function'
            ? viewContainer.getBoundingClientRect()
            : { width: 0, height: 0 };

        if (rect && rect.width > 0 && rect.height > 0) {
            const targetW = Math.round(rect.width * dpr);
            const targetH = Math.round(rect.height * dpr);
            if (cvs.width !== targetW) cvs.width = targetW;
            if (cvs.height !== targetH) cvs.height = targetH;

            cvs.style.width = `${rect.width}px`;
            cvs.style.height = `${rect.height}px`;
        }

        this.ctx = cvs.getContext('2d'); 
        if (this.ctx) {
            if (typeof this.ctx.setTransform === 'function') this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            else if (typeof this.ctx.scale === 'function') this.ctx.scale(dpr, dpr);
            this.ctx.imageSmoothingEnabled = false; 
        }

        if (!this._canvasResizeBound) {
            this._canvasResizeBound = true;
            const scheduleResize = () => {
                if (!this.state || this.state.view !== 'map') {
                    if (this._resizeRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._resizeRaf);
                    this._resizeRaf = null;
                    return;
                }
                if (this._resizeRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._resizeRaf);
                const run = () => {
                    this._resizeRaf = null;
                    if (this.state && this.state.view === 'map') {
                        this.initCanvas(true);
                        if (typeof this.draw === 'function') this.draw();
                    }
                };
                if (typeof requestAnimationFrame === 'function') this._resizeRaf = requestAnimationFrame(run);
                else {
                    if (this._resizeTimer) clearTimeout(this._resizeTimer);
                    this._resizeTimer = setTimeout(() => { this._resizeTimer = null; run(); }, 16);
                }
            };
            if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
                window.addEventListener('resize', scheduleResize);
            }
            if (typeof ResizeObserver === 'function' && viewContainer) {
                this._viewResizeObserver = new ResizeObserver(scheduleResize);
                this._viewResizeObserver.observe(viewContainer);
            }
        }
        
        if (keepLoop && (this.loopId || this._drawYieldTimer)) {
            this._lastDrawAt = 0;
            this._lastDrawDurationMs = 0;
            return;
        }
        if(this.loopId) cancelAnimationFrame(this.loopId); 
        if(this._drawYieldTimer) { clearTimeout(this._drawYieldTimer); this._drawYieldTimer = null; }
        this._lastDrawAt = 0;
        this._lastDrawDurationMs = 0;
        this.drawLoop(); 
    },

    drawLoop: function() { 
        if(this.state && this.state.view === 'map' && !this.state.isGameOver) {
            const isHidden = typeof document !== 'undefined' && document.hidden;
            if (!isHidden) {
                const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
                const inCoop = Boolean(window.CoopSession && typeof window.CoopSession.isActive === 'function' && window.CoopSession.isActive());
                const px = this.state.player ? this.state.player.x : 0;
                const py = this.state.player ? this.state.player.y : 0;
                const camX = this.camera ? Math.round(this.camera.x) : 0;
                const camY = this.camera ? Math.round(this.camera.y) : 0;
                const hasTween = typeof window !== 'undefined' && (
                    (window.__pipMapAnimUntil && Date.now() < window.__pipMapAnimUntil) ||
                    (Array.isArray(window.__pipMapPath) && window.__pipMapPath.length > 0) ||
                    Boolean(window.UI && (window.UI._autoWalkTimer || window.UI._keyHoldTimer))
                );
                if (typeof window !== 'undefined' && window.SectorCreatures && typeof window.SectorCreatures.tickLive === 'function') {
                    window.SectorCreatures.tickLive(this);
                }
                const hasDynamic = hasTween ||
                    (typeof this._creatureAnimUntil === 'number' && Date.now() < this._creatureAnimUntil) ||
                    (Array.isArray(this.particles) && this.particles.length > 0) ||
                    (Array.isArray(this.state._departingNPCs) && this.state._departingNPCs.length > 0) ||
                    _drawPx !== px || _drawPy !== py ||
                    _drawCamX !== camX || _drawCamY !== camY;
                if (hasDynamic) {
                    _drawPx = px;
                    _drawPy = py;
                    _drawCamX = camX;
                    _drawCamY = camY;
                    _drawActivityAt = now;
                }
                const idleMs = now - _drawActivityAt;
                const particlesEnabled = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('particles'));
                const animationsEnabled = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));

                const is3dActive = Boolean(typeof window !== 'undefined' && window.World3D && window.World3D.isActive());
                const is3dInteracting = Boolean(is3dActive && typeof window.World3D.isInteracting === 'function' && window.World3D.isInteracting());
                let minInterval = inCoop ? 24 : 16;
                if (is3dActive) {
                    minInterval = (hasDynamic || is3dInteracting) ? 16 : (idleMs > 1500 && !inCoop ? 90 : 32);
                } else if (!hasDynamic && !inCoop) {
                    if (this.state.inDialog) minInterval = 280;
                    else if (idleMs > 1800) {
                        minInterval = (!particlesEnabled && !animationsEnabled) ? 350 : 160;
                    }
                }
                if (this._lastDrawDurationMs > (is3dActive && hasDynamic ? 65 : 22)) {
                    minInterval = Math.max(minInterval, Math.min(is3dActive && hasDynamic ? 95 : 450, Math.round(this._lastDrawDurationMs * 1.25)));
                }
                if (!this._lastDrawAt || now - this._lastDrawAt >= minInterval) {
                    const drawStart = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                    this._lastDrawAt = drawStart;
                    this.draw();
                    const drawEnd = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                    this._lastDrawAt = drawEnd;
                    this._lastDrawDurationMs = Math.max(0, drawEnd - drawStart);
                }
            }
            const yieldThreshold = (typeof window !== 'undefined' && window.World3D && window.World3D.isActive()) ? 95 : 50;
            if (this._lastDrawDurationMs > yieldThreshold && typeof setTimeout === 'function') {
                const yieldMs = Math.min(180, Math.max(24, Math.round(this._lastDrawDurationMs * 0.6)));
                this.loopId = null;
                this._drawYieldTimer = setTimeout(() => {
                    this._drawYieldTimer = null;
                    if (this.state && this.state.view === 'map' && !this.state.isGameOver) {
                        this.loopId = requestAnimationFrame(() => this.drawLoop());
                    }
                }, yieldMs);
            } else {
                this.loopId = requestAnimationFrame(() => this.drawLoop());
            }
        } else {
            this.loopId = null;
            if (this._drawYieldTimer) { clearTimeout(this._drawYieldTimer); this._drawYieldTimer = null; }
        }
    },

    saveGame: function(force = false) {
        if (window.CoopSession && typeof window.CoopSession._isJoinSaveBlocked === 'function' &&
            window.CoopSession._isJoinSaveBlocked(Boolean(force))) {
            return;
        }
        this.isDirty = true;
        this.saveGeneration = (this.saveGeneration || 0) + 1;
        if (force) return this.performSave();
        if (this.saveTimer) return;
        this.saveTimer = setTimeout(() => { this.performSave(); }, 2000);
    },

    performSave: function() {
        if (window.CoopSession && typeof window.CoopSession._isJoinSaveBlocked === 'function' &&
            window.CoopSession._isJoinSaveBlocked(true)) {
            return;
        }
        if(this.saveTimer) { clearTimeout(this.saveTimer); this.saveTimer = null; }
        if(!this.isDirty || !this.state) return;
        // Nach Reload verhindert der lokale Gastmarker einen normalen Save.
        // Ein aktiver Gastpfad nutzt weiterhin ausschließlich die Projektion.
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() &&
            !(window.CoopSaveGuard && window.CoopSaveGuard.isLocked())) return;
        // Ein aktiver Gast darf nur über die gebundene, projizierte Cloud-
        // Warteschlange speichern; niemals direkt lokal oder in die Bestenliste.
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
            const bridge=window.CoopGuestSaveBridge;
            if (!bridge || !bridge.isActive()) return;
            const state=this.state, generation=this.saveGeneration, bridgeGeneration=bridge.generation();
            const attempt=this.coopSaveAttempt=(this.coopSaveAttempt || 0)+1;
            try {
                const snapshot=JSON.stringify(state);
                const operation=bridge.checkpoint();
                return operation.then(() => {
                    let current=false;
                    try {
                        current=this.state===state && this.saveGeneration===generation && this.coopSaveAttempt===attempt && bridge.isActive() &&
                            bridge.generation()===bridgeGeneration && JSON.stringify(this.state)===snapshot;
                    } catch (_) { /* Nicht serialisierbar bleibt ungespeichert. */ }
                    if (current) this.isDirty=false;
                    return current;
                }, error => {
                    console.error('Gast-Speichern fehlgeschlagen:',error);
                    if (typeof UI !== 'undefined' && typeof UI.log==='function') UI.log('GAST-SPEICHERN FEHLGESCHLAGEN', 'text-red-500');
                    return false;
                });
            } catch (error) {
                console.error('Gast-Speichern fehlgeschlagen:',error);
                if (typeof UI !== 'undefined' && typeof UI.log==='function') UI.log('GAST-SPEICHERN FEHLGESCHLAGEN', 'text-red-500');
                return;
            }
        }

        if(this.state.isGameOver || this.state.saveSlot === -1) {
            return;
        }

        if(typeof Network !== 'undefined') { 
            Network.save(this.state); 
            if(!this.state.isGameOver) Network.updateHighscore(this.state); 
        }
        try { localStorage.setItem('pipboy_save', JSON.stringify(this.state)); } catch(e){}
        this.isDirty = false;
    },

    // Wird von Combat.playerAttack (Vampir-Waffen) aufgerufen. Fehlte bisher,
    // wodurch der Effekt still wirkungslos blieb (docs/ANALYSE.md, B8).
    getMaxHp: function() { return (this.state && this.state.maxHp) || 100; },

    // Wird beim Permadeath aufgerufen (ui_render_overlays.js). Fehlte bisher;
    // der dortige Ersatzweg löschte Schlüssel, die das Spiel nie geschrieben hat.
    deleteSave: function(slot) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
        const index = (slot === undefined || slot === null) ? (this.state ? this.state.saveSlot : 0) : slot;
        if (typeof Network !== 'undefined' && typeof Network.deleteSlot === 'function') {
            Network.deleteSlot(index).catch(() => {});
        }
        try { localStorage.removeItem('pipboy_save'); } catch (e) {}
        this.isDirty = false;
        this.state = null;
    },

    getPerkLevel: function(perkId) {
        if (!this.state || !this.state.perks) return 0;
        return this.state.perks[perkId] || 0;
    },

    recalcStats: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return;
        if (typeof this.pruneBuffs === 'function') this.pruneBuffs();
        let end = this.getStat('END');
        let baseHp = 50 + (end * 10) + (this.state.lvl * 5);
        const toughnessLvl = this.getPerkLevel('toughness');
        baseHp += (toughnessLvl * 10);
        this.state.maxHp = baseHp;
        if(this.state.hp > this.state.maxHp) this.state.hp = this.state.maxHp;
        let luc = this.getStat('LUC');
        let strangerLvl = this.getPerkLevel('mysterious_stranger');
        const setCrit = (window.ArmorSets && typeof window.ArmorSets.getTotalBonus === 'function')
            ? window.ArmorSets.getTotalBonus('CRIT', this.state) : 0;
        const compCrit = (window.CompanionSystem && typeof window.CompanionSystem.getCritBonus === 'function')
            ? window.CompanionSystem.getCritBonus(this.state) : 0;
        this.state.critChance = (luc * 1) + (strangerLvl * 2) + setCrit + compCrit;
        if(typeof UI !== 'undefined' && UI.update) UI.update();
    },

    // Pfad zum Item-Bild oder null. Die Bilder liegen neben der Seite in
    // img/items/ - relativer Pfad, damit GitHub Pages (/PipBoy3000/) und
    // Vercel denselben Code benutzen koennen.
    itemBildPfad: function(id) {
        if(!id) return null;
        const def = (this.items && this.items[id]) || (window.GameData && window.GameData.items && window.GameData.items[id]);
        const key = (def && def.iconId) ? def.iconId : id;
        const liste = (window.GameData && window.GameData.itemBilder) || [];
        if(!liste.includes(key)) return null;
        return `img/items/${key}.png`;
    },

    getUsedSlots: function() { if(!this.state || !this.state.inventory) return 0; return this.state.inventory.length; },
    getStackLimit: function(itemId) { if(itemId==='caps')return 99999; const i=this.items[itemId]; if(!i)return 1; if(typeof i.stackLimit==='number'&&i.stackLimit>0)return i.stackLimit; if(i.type==='ammo')return 100; if(i.type==='component'||i.type==='rare'||i.type==='consumable'||i.type==='junk')return 20; if(i.type==='weapon_mod'||i.type==='armor_mod'||i.type==='grenade')return 10; return 1; },
    // Nur eindeutige Standard-Einträge zusammenlegen. Fremde Eigenschaften,
    // UIDs und Mods bleiben unverändert; alte übergroße Stapel werden erhalten.
    istEinfacherStapel: function(item) {
        return !!item && typeof item.id === 'string' && Number.isSafeInteger(item.count) && item.count > 0 &&
            Object.keys(item).every(k => ['id', 'count', 'isNew'].includes(k));
    },

    ordneInventarStapel: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !Array.isArray(this.state.inventory)) return false;
        const inv = this.state.inventory;
        let geaendert = false;
        for (let i = 0; i < inv.length; i++) {
            const ziel = inv[i];
            if (!this.istEinfacherStapel(ziel)) continue;
            const limit = this.getStackLimit(ziel.id);
            if (limit <= 1 || ziel.count >= limit) continue;
            for (let j = i + 1; j < inv.length && ziel.count < limit; j++) {
                const quelle = inv[j];
                if (!this.istEinfacherStapel(quelle) || quelle.id !== ziel.id) continue;
                const menge = Math.min(limit - ziel.count, quelle.count);
                ziel.count += menge;
                quelle.count -= menge;
                if (quelle.isNew) ziel.isNew = true;
                geaendert = true;
                if (quelle.count === 0) { inv.splice(j, 1); j--; }
            }
        }
        return geaendert;
    },

    // Zaehlt alle Munitionsarten zusammen. Vorher nur 'ammo' - mit sechs
    // Sorten waere der HUD-Zaehler sonst still falsch (docs/BEFUNDE.md, 4).
    syncAmmo: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return;
        const t = this.state.inventory.reduce((sum, i) => (i && this.items[i.id] && this.items[i.id].type === 'ammo') ? sum + i.count : sum, 0);
        this.state.ammo = t;
        if(typeof UI !== 'undefined' && UI.update) UI.update();
    },
    // Summiert einen Bonus-Schlüssel aus der angelegten Ausrüstung.
    // getStat() taugt dafür nicht: es liefert für jeden Schlüssel, der nicht
    // in state.stats steht, eine Basis von 5 (die SPECIAL-Vorgabe). Für
    // RAD oder RAD_RESIST hieße das, jeder trüge schon Schutz.
    equipBonus: function(key) {
        if (!this.state || !this.state.equip) return 0;
        let summe = 0;
        ['weapon', 'body', 'head', 'legs', 'feet', 'arms', 'back'].forEach(slot => {
            const teil = this.state.equip[slot];
            if (!teil) return;

            // Manche Spielstände führen im Slot nur `{id}`. Dann zählt der
            // Katalogwert - sonst hätte ein alter Spielstand seine Rüstung
            // behalten, aber keinen Schutz.
            const katalog = (teil.id && this.items[teil.id]) ? this.items[teil.id] : null;
            const quelle = (teil.bonus || !katalog) ? teil : katalog;

            if (quelle.bonus && typeof quelle.bonus[key] === 'number') summe += quelle.bonus[key];
            if (teil.props && teil.props.bonus && typeof teil.props.bonus[key] === 'number') {
                summe += teil.props.bonus[key];
            }
            if (teil.props && teil.props.upgradeBonus && typeof teil.props.upgradeBonus[key] === 'number') {
                summe += teil.props.upgradeBonus[key];
            }
            if (teil.props && teil.props.legendaryBonus && typeof teil.props.legendaryBonus[key] === 'number') {
                summe += teil.props.legendaryBonus[key];
            }
        });
        if (window.ArmorSets && typeof window.ArmorSets.getTotalBonus === 'function') {
            summe += window.ArmorSets.getTotalBonus(key, this.state);
        }
        if (key === 'RAD_RESIST' && window.CompanionSystem && typeof window.CompanionSystem.getMasteryBonus === 'function') {
            summe += window.CompanionSystem.getMasteryBonus('rad_resist', this.state);
        }
        return summe;
    },

    // Rüstungsschutz aus allen Teilen. Der Kampf rechnet damit gegen den
    // erlittenen Schaden (docs/BALANCE_BEFUNDE.md, B1).
    equipDef: function() {
        if (!this.state || !this.state.equip) return 0;
        let summe = 0;
        ['body', 'head', 'legs', 'feet', 'arms'].forEach(slot => {
            const teil = this.state.equip[slot];
            if (!teil) return;
            if (typeof teil.def === 'number') summe += teil.def;
            // Schutz aus dem Katalog nachziehen, falls das angelegte Objekt
            // nur eine ID ist (alte Spielstände).
            else if (teil.id && this.items[teil.id] && typeof this.items[teil.id].def === 'number') {
                summe += this.items[teil.id].def;
            }
            if (teil.props && typeof teil.props.modDef === 'number') {
                summe += teil.props.modDef;
            }
            if (teil.props && typeof teil.props.upgradeDef === 'number') {
                summe += teil.props.upgradeDef;
            }
            if (teil.props && typeof teil.props.legendaryDef === 'number') {
                summe += teil.props.legendaryDef;
            }
        });
        if (window.ArmorSets && typeof window.ArmorSets.getTotalBonus === 'function') {
            summe += window.ArmorSets.getTotalBonus('DEF', this.state);
        }
        return summe;
    },

    getStat: function(key) {
        if(!this.state)return 5;
        if (key === 'DEF') return this.equipDef();
        let v = this.state.stats[key] || 5;
        ['weapon','body','head','legs','feet','arms','back'].forEach(s => {
            const i = this.state.equip[s];
            if (!i) return;
            const katalog = (i.id && this.items && this.items[i.id]) ? this.items[i.id] : null;
            const quelle = (i.bonus || !(katalog && katalog.isUnique)) ? i : katalog;
            if (quelle.bonus && quelle.bonus[key]) v += quelle.bonus[key];
            if (i.props && i.props.bonus && i.props.bonus[key]) v += i.props.bonus[key];
            if (i.props && i.props.upgradeBonus && i.props.upgradeBonus[key]) v += i.props.upgradeBonus[key];
            if (i.props && i.props.legendaryBonus && i.props.legendaryBonus[key]) v += i.props.legendaryBonus[key];
        });
        if (window.ArmorSets && typeof window.ArmorSets.getTotalBonus === 'function') {
            v += window.ArmorSets.getTotalBonus(key, this.state);
        }
        if (key === 'RAD_RESIST' && window.CompanionSystem && typeof window.CompanionSystem.getMasteryBonus === 'function') {
            v += window.CompanionSystem.getMasteryBonus('rad_resist', this.state);
        }
        // Laufende Buffs (Buffout, Jet, Stealth Boy). Vorher gab es sie nicht
        // (docs/BALANCE_BEFUNDE.md, B3).
        if (!window.CoopWalkActionGuard?.isBlocked() && typeof this.pruneBuffs === 'function') {
            this.pruneBuffs();
        }
        if (typeof this.buffBonus === 'function') v += this.buffBonus(key);
        return v;
    },
    addNotebookNote: function(note) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        if (!this.state || !note || typeof note.text !== 'string') return null;
        if (!Array.isArray(this.state.notebook)) this.state.notebook = [];
        const sx = Number.isInteger(Number(note.sectorX)) ? Number(note.sectorX) : null;
        const sy = Number.isInteger(Number(note.sectorY)) ? Number(note.sectorY) : null;
        const keyId = note.id || `${note.title || 'note'}@${sx},${sy}:${note.text.slice(0, 40)}`;
        const existing = this.state.notebook.find(n => n && n.id === keyId);
        if (existing) return existing;
        const entry = {
            id: keyId,
            title: String(note.title || 'Ödland-Hinweis'),
            text: String(note.text),
            sectorX: sx,
            sectorY: sy,
            source: String(note.source || 'Unbekannt'),
            category: String(note.category || 'hinweis'),
            at: Date.now()
        };
        this.state.notebook.unshift(entry);
        if (this.state.notebook.length > 60) this.state.notebook.length = 60;
        return entry;
    },

    expToNextLevel: function(l) { return Math.floor(100 * Math.pow(l, 1.5)); },
    
    gainExp: function(amount) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const perkLvl = this.getPerkLevel('swift_learner');
        const intStat = typeof this.getStat === 'function' ? this.getStat('INT') : Number(this.state?.stats?.INT || 5);
        const intBonus = Math.max(0, intStat - 6) * 0.02;
        const hardcoreMult = (this.state && this.state.hardcoreMode) ? 1.25 : 1;
        const seasonMult = (typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getXpBonusMult(this.state) : 1;
        const vetMod = (typeof window !== 'undefined' && window.VeteranPrestige) ? window.VeteranPrestige.getModifiers(this.state) : null;
        const vetXpMult = (vetMod && vetMod.active) ? vetMod.xpMult : 1;
        const multi = 1 + (perkLvl * 0.05) + intBonus;
        const finalAmount = Math.floor(amount * multi * hardcoreMult * seasonMult * vetXpMult);
        this.state.xp += finalAmount;
        if(finalAmount > amount) {
            const hcTag = (this.state && this.state.hardcoreMode) ? ' · Harter Modus' : '';
            const seasonObj = (seasonMult > 1 && typeof window !== 'undefined' && window.SeasonModifiers) ? window.SeasonModifiers.getModifier(this.state) : null;
            const sTag = seasonObj ? ` · ${seasonObj.icon} ${seasonObj.label}` : '';
            const vTag = (vetMod && vetMod.active) ? ` · ${vetMod.label}` : '';
            UI.log(`+${finalAmount} XP (Bonus!${hcTag}${sTag}${vTag})`, "text-yellow-400");
        } else {
            UI.log(`+${finalAmount} XP`, "text-yellow-400");
        }

        let next = this.expToNextLevel(this.state.lvl);
        let levelsGained = 0;
        let statPointsGained = 0;
        let perkPointsGained = 0;
        while(this.state.xp >= next) {
            this.state.lvl++;
            this.state.xp -= next;
            this.state.statPoints = (this.state.statPoints || 0) + 1;
            levelsGained++;
            statPointsGained++;
            if(this.state.lvl % 2 === 0) {
                this.state.perkPoints = (this.state.perkPoints || 0) + 1;
                perkPointsGained++;
                UI.log("🌟 NEUER PERK PUNKT VERFÜGBAR! 🌟", "text-yellow-400 font-bold animate-pulse text-lg");
            }
            this.recalcStats(); 
            this.state.hp = this.state.maxHp; 
            UI.log(`LEVEL UP! Du bist jetzt Level ${this.state.lvl}`, "text-yellow-400 font-bold animate-pulse");
            if (window.WastelandChronicle && (this.state.lvl === 2 || this.state.lvl % 5 === 0)) {
                window.WastelandChronicle.record(this.state, '⬆️', `Stufe ${this.state.lvl} erreicht`);
            }
            next = this.expToNextLevel(this.state.lvl);
        }
        if (levelsGained > 0) {
            if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('levelup');
            if (typeof UI !== 'undefined' && typeof UI.showLevelUp === 'function') {
                UI.showLevelUp({
                    lvl: this.state.lvl,
                    levelsGained,
                    statPointsGained,
                    perkPointsGained,
                    maxHp: this.state.maxHp
                });
            }
            this.checkNewQuests(); 
            this.saveGame(true);
        } else {
            this.saveGame();
        }
    },

    checkNewQuests: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.questDefs || !this.state) return;
        if(!Array.isArray(this.state.activeQuests)) this.state.activeQuests = [];
        if(!Array.isArray(this.state.completedQuests)) this.state.completedQuests = [];
        const neuErledigt = [];
        this.questDefs.forEach(def => {
            const lvlMet = this.state.lvl >= def.minLvl;
            const preReqMet = !def.preReq || this.state.completedQuests.includes(def.preReq);
            if(lvlMet && preReqMet) {
                const active = this.state.activeQuests.find(q => q.id === def.id);
                const completed = this.state.completedQuests.includes(def.id);
                if(!active && !completed) {
                    const newQuest = { id: def.id, progress: 0, max: def.amount || 0, type: def.type, target: def.target || null };
                    if(def.type === 'collect' && def.target && Array.isArray(this.state.inventory)) {
                        const inInv = this.state.inventory.filter(i => i.id === def.target).reduce((s, i) => s + (i.count || 0), 0);
                        if (inInv > 0) newQuest.progress = Math.min(inInv, newQuest.max || inInv);
                    }
                    if(def.id === 'q_backpack') {
                        const bpIds = ['backpack_frame', 'backpack_leather', 'backpack_metal', 'backpack_military', 'backpack_cargo', 'backpack_expedition'];
                        const hasBp = (this.state.equip && this.state.equip.back && bpIds.includes(this.state.equip.back.id))
                            || (Array.isArray(this.state.inventory) && this.state.inventory.some(i => i && bpIds.includes(i.id)));
                        if (hasBp) newQuest.progress = newQuest.max || 1;
                    }
                    if((def.unlockCompanion || def.id === 'q_start') && def.type === 'kill' && def.target && this.state.bestiary && this.state.bestiary[def.target]) {
                        const prevKills = Number(this.state.bestiary[def.target].kills) || 0;
                        if (prevKills > 0) newQuest.progress = Math.min(prevKills, newQuest.max || prevKills);
                    }
                    if(def.type === 'collect_multi' && def.reqItems) {
                        newQuest.max = Object.values(def.reqItems).reduce((a, b) => a + b, 0);
                        let currentTotal = 0;
                        for(let id in def.reqItems) {
                            const inInv = this.state.inventory.filter(i => i.id === id).reduce((s, i) => s + i.count, 0);
                            currentTotal += Math.min(inInv, def.reqItems[id]);
                        }
                        newQuest.progress = currentTotal;
                    }
                    if(def.type === 'multi_trial' && Array.isArray(def.steps)) {
                        newQuest.steps = def.steps.map(s => {
                            let p = 0;
                            if (s.type === 'collect' && s.target && Array.isArray(this.state.inventory)) {
                                const inInv = this.state.inventory.filter(i => i && i.id === s.target).reduce((sum, i) => sum + (i.count || 0), 0);
                                p = Math.min(inInv, s.max || 1);
                            } else if (s.type === 'city_upgrade' && s.target && window.CityReputation && typeof window.CityReputation.getUpgradeLevel === 'function') {
                                const reqLvl = s.minUpgrade || 2;
                                if (window.CityReputation.getUpgradeLevel(this.state, s.target) >= reqLvl) {
                                    p = s.max || 1;
                                }
                            } else if (s.type === 'city_visited' && s.target && this.state.visitedCities && this.state.visitedCities[s.target]) {
                                p = s.max || 1;
                            } else if (s.type === 'ghost_action' && s.target === 'terminal' && Number(this.state._ghostTerminalLvl) > 0) {
                                p = s.max || 1;
                            }
                            return { id: s.id, label: s.label, type: s.type, target: s.target, minUpgrade: s.minUpgrade, progress: p, max: s.max || 1 };
                        });
                        newQuest.max = newQuest.steps.length;
                        newQuest.progress = newQuest.steps.filter(s => s.progress >= s.max).length;
                    }
                    if (def.type === 'story_step' && def.target === 'vault_archive' && this.state._vaultArchiveRead) {
                        newQuest.progress = newQuest.max || 1;
                    }
                    this.state.activeQuests.push(newQuest);
                    UI.log(`QUEST: "${def.title}" erhalten!`, "text-cyan-400 font-bold animate-pulse");
                    if(this.state.activeQuests.length === 1 && !this.state.trackedQuestId) {
                        this.state.trackedQuestId = newQuest.id;
                        if (typeof Navigation !== 'undefined' && Navigation.zielAusQuest && !Navigation.stand()) {
                            const qz = Navigation.zielAusQuest(newQuest.id);
                            if (qz) { Navigation.setzen(qz.x, qz.y); Navigation.aktualisiere(); }
                        }
                        if(typeof UI !== 'undefined' && UI.updateQuestTracker) UI.updateQuestTracker();
                    }
                    if(newQuest.progress >= newQuest.max && newQuest.max > 0) {
                        neuErledigt.push(newQuest);
                    }
                }
            }
        });
        for (const q of neuErledigt) {
            const idx = this.state.activeQuests.indexOf(q);
            if (idx !== -1) this.completeQuest(idx);
        }
    },

    syncMultiTrialCollectSteps: function() { if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!this.state || !Array.isArray(this.state.activeQuests) || !Array.isArray(this.questDefs)) return false;
        let changed = false;
        const inv = Array.isArray(this.state.inventory) ? this.state.inventory : [];
        for (const q of this.state.activeQuests) {
            if (!q || q.type !== 'multi_trial') continue;
            const def = this.questDefs.find(d => d.id === q.id);
            if (!def || !Array.isArray(def.steps)) continue;
            if (!Array.isArray(q.steps) || q.steps.length !== def.steps.length) {
                q.steps = def.steps.map((s, idx) => {
                    const prev = Array.isArray(q.steps) && q.steps[idx] ? q.steps[idx] : null;
                    return { id: s.id, label: s.label, type: s.type, target: s.target, progress: prev ? (prev.progress || 0) : 0, max: s.max || 1 };
                });
                changed = true;
            }
            for (let si = 0; si < q.steps.length; si++) {
                const step = q.steps[si];
                const defStep = def.steps[si];
                if (step.type === 'collect' && step.target) {
                    const inInv = inv.filter(i => i && i.id === step.target).reduce((sum, i) => sum + (i.count || 0), 0);
                    const nextP = Math.min(step.max || 1, inInv);
                    if (step.progress !== nextP) {
                        step.progress = nextP;
                        changed = true;
                    }
                } else if (step.type === 'city_upgrade' && step.target && window.CityReputation && typeof window.CityReputation.getUpgradeLevel === 'function') {
                    const reqLvl = (defStep && defStep.minUpgrade) || step.minUpgrade || 2;
                    const nextP = window.CityReputation.getUpgradeLevel(this.state, step.target) >= reqLvl ? (step.max || 1) : 0;
                    if (step.progress !== nextP) {
                        step.progress = nextP;
                        changed = true;
                    }
                } else if (step.type === 'city_visited' && step.target) {
                    const nextP = (this.state.visitedCities && this.state.visitedCities[step.target]) ? (step.max || 1) : 0;
                    if (step.progress !== nextP) {
                        step.progress = nextP;
                        changed = true;
                    }
                } else if (step.type === 'ghost_action' && step.target === 'terminal') {
                    const nextP = Number(this.state._ghostTerminalLvl) > 0 ? (step.max || 1) : step.progress;
                    if (step.progress !== nextP) {
                        step.progress = nextP;
                        changed = true;
                    }
                }
            }
            const totalMax = q.steps.length;
            const doneCount = q.steps.filter(s => s.progress >= s.max).length;
            if (q.max !== totalMax || q.progress !== doneCount) {
                q.max = totalMax;
                q.progress = doneCount;
                changed = true;
            }
        }
        return changed;
    },

    grantUniqueQuestReward: function(itemId) { if (window.CoopWalkActionGuard?.isBlocked()) return null;
        if (!itemId || !this.state) return null;
        const inv = Array.isArray(this.state.inventory) ? this.state.inventory : [];
        const equip = this.state.equip && typeof this.state.equip === 'object' ? Object.values(this.state.equip) : [];
        const existing = inv.find(i => i && i.id === itemId) || equip.find(i => i && i.id === itemId) || null;
        const def = this.items && this.items[itemId] ? this.items[itemId] : null;
        const label = def ? def.name : itemId;

        if (!existing) {
            if (typeof this.addItem === 'function') this.addItem(itemId, 1);
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🌟 SPEZIAL-UNIKAT ERHALTEN: ${label}!`, 'text-yellow-300 font-bold');
            }
            return { action: 'granted', itemId, label };
        }

        if (window.EquipmentUpgrade && typeof window.EquipmentUpgrade.getLevel === 'function') {
            const curLvl = window.EquipmentUpgrade.getLevel(existing);
            if (curLvl < window.EquipmentUpgrade.MAX_LEVEL) {
                existing.upgradeLevel = curLvl + 1;
                window.EquipmentUpgrade.syncUpgradeProps(existing);
                // Auch wenn existing in equip liegt und _fromInv referenziert (oder umgekehrt), beide synchron halten
                const invTwin = inv.find(i => i && i.id === itemId && i !== existing);
                if (invTwin) {
                    invTwin.upgradeLevel = existing.upgradeLevel;
                    window.EquipmentUpgrade.syncUpgradeProps(invTwin);
                }
                if (typeof this.updateWeight === 'function') this.updateWeight();
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log(`🌟 UNIKAT VEREDELT: ${label} auf Stufe +${existing.upgradeLevel} aufgewertet!`, 'text-yellow-300 font-bold');
                }
                return { action: 'upgraded', itemId, label, level: existing.upgradeLevel };
            }
        }

        if (typeof this.addItem === 'function') {
            this.addItem('legendary_part', 1);
            this.addItem('ultracite', 2);
        }
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🌟 ${label} bereits auf +5: +1× Legendäres Modul & +2× Ultrazit-Kristall erhalten!`, 'text-amber-300 font-bold');
        }
        return { action: 'compensated', itemId, label };
    },

    updateQuestProgress: function(type, target, value=1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !Array.isArray(this.state.activeQuests)) return;
        let updated = false;
        const snapshot = this.state.activeQuests.slice();
        const zuBeenden = [];
        for(const q of snapshot) {
            if (!q || (Array.isArray(this.state.completedQuests) && this.state.completedQuests.includes(q.id))) continue;
            const def = this.questDefs.find(d => d.id === q.id);
            if(!def) continue;
            if (def.companionId) {
                const activeComp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function')
                    ? window.CompanionSystem.getActive(this.state)
                    : null;
                if (!activeComp || activeComp.id !== def.companionId) continue;
            }
            let match = false;
            if(q.type === type && (q.target === target || q.target === 'any')) match = true;
            if(q.id === 'q_explore' && type === 'visit' && target === 'city') match = true;
            if(q.type === 'collect_multi' && type === 'collect' && def.reqItems && def.reqItems[target]) {
                let currentTotal = 0;
                for(let itemId in def.reqItems) {
                    const countInInv = this.state.inventory.filter(item => item.id === itemId).reduce((sum, item) => sum + item.count, 0);
                    currentTotal += Math.min(countInInv, def.reqItems[itemId]);
                }
                q.progress = currentTotal; updated = true;
            }
            if(def.type === 'multi_trial' && Array.isArray(def.steps)) {
                if (!Array.isArray(q.steps) || q.steps.length !== def.steps.length) {
                    this.syncMultiTrialCollectSteps();
                }
                for (const step of q.steps) {
                    if (step.type === 'collect' || step.type === 'city_upgrade') continue;
                    if (step.type === type && (step.target === target || step.target === 'any') && step.progress < step.max) {
                        step.progress = Math.min(step.max, step.progress + value);
                        updated = true;
                    }
                }
                if (this.syncMultiTrialCollectSteps()) updated = true;
            }
            if(match) { q.progress += value; updated = true; }
            if(q.max > 0 && q.progress >= q.max) zuBeenden.push(q);
        }
        for (const q of zuBeenden) {
            const idx = this.state.activeQuests.indexOf(q);
            if (idx !== -1) this.completeQuest(idx);
        }
        this.checkNewQuests();
        if(updated && typeof UI !== 'undefined') { UI.update(); if(UI.updateQuestTracker) UI.updateQuestTracker(); }
    },

    completeQuest: function(index) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !Array.isArray(this.state.activeQuests)) return;
        const q = this.state.activeQuests[index];
        if (!q) return;
        if (!Array.isArray(this.state.completedQuests)) this.state.completedQuests = [];
        if (this.state.completedQuests.includes(q.id)) {
            this.state.activeQuests.splice(index, 1);
            return;
        }
        if (!this._completingQuestIds) this._completingQuestIds = new Set();
        if (this._completingQuestIds.has(q.id)) return;
        this._completingQuestIds.add(q.id);

        try {
            // Sofort aus aktiven Quests entfernen & als abgeschlossen markieren,
            // BEVOR Reward-Items/XP erneut updateQuestProgress/checkNewQuests ausloesen!
            this.state.activeQuests.splice(index, 1);
            this.state.completedQuests.push(q.id);

            const def = this.questDefs.find(d => d.id === q.id);
            if(def) {
                if(def.reward) {
                    if(def.reward.xp) this.gainExp(def.reward.xp);
                    if(def.reward.caps) this.state.caps += def.reward.caps;
                    if(def.reward.items) def.reward.items.forEach(item => { if(typeof Game.addItem === 'function') Game.addItem(item.id, item.c || 1); });
                    if(def.reward.uniqueItem && typeof this.grantUniqueQuestReward === 'function') {
                        this.grantUniqueQuestReward(def.reward.uniqueItem);
                    }
                }
                if (def.factionCityId && def.factionRep && window.CityReputation && typeof window.CityReputation.add === 'function') {
                    window.CityReputation.add(this.state, def.factionCityId, def.factionRep, 'Fraktions-Auftrag');
                }
                if (def.unlockCompanion && window.CompanionSystem && typeof window.CompanionSystem.unlock === 'function') {
                    window.CompanionSystem.unlock(def.unlockCompanion);
                }
                if (def.masteryCompanion && window.CompanionSystem && typeof window.CompanionSystem.unlockMastery === 'function') {
                    window.CompanionSystem.unlockMastery(def.masteryCompanion);
                }
                if (def.bondCompanion && window.CompanionSystem && typeof window.CompanionSystem.addBondXp === 'function') {
                    window.CompanionSystem.addBondXp(def.bondCompanion, 3, 'Begleiter-Quest');
                }
                if(typeof UI !== 'undefined' && UI.showQuestComplete) UI.showQuestComplete(def);
            }
            if (Array.isArray(this.state.pinnedQuestIds)) {
                this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => id !== q.id);
            }
            if(this.state.trackedQuestId === q.id) {
                this.state.trackedQuestId = null;
                if (typeof Navigation !== 'undefined' && Navigation.zielAusQuest && Navigation.stand) {
                    const alt = Navigation.zielAusQuest(q.id);
                    const akt = Navigation.stand();
                    if (alt && akt && akt.x === alt.x && akt.y === alt.y) Navigation.loeschen();
                }
            }
            if(!this.state.trackedQuestId && Array.isArray(this.state.pinnedQuestIds) && this.state.pinnedQuestIds.length > 0) {
                const nextPinned = this.state.pinnedQuestIds.find(id => this.state.activeQuests.some(aq => aq && aq.id === id));
                if (nextPinned) {
                    this.state.trackedQuestId = nextPinned;
                    if (typeof Navigation !== 'undefined' && Navigation.zielAusQuest && !Navigation.stand()) {
                        const neu = Navigation.zielAusQuest(nextPinned);
                        if (neu) { Navigation.setzen(neu.x, neu.y); Navigation.aktualisiere(); }
                    }
                }
            }
            if(!this.state.trackedQuestId && this.state.activeQuests.length > 0) {
                this.state.trackedQuestId = this.state.activeQuests[0].id;
                if (typeof Navigation !== 'undefined' && Navigation.zielAusQuest && !Navigation.stand()) {
                    const neu = Navigation.zielAusQuest(this.state.trackedQuestId);
                    if (neu) { Navigation.setzen(neu.x, neu.y); Navigation.aktualisiere(); }
                }
            }
            if (q.id === 'q_start' && typeof WorldGen !== 'undefined' && WorldGen.locations?.city && typeof this.addNotebookNote === 'function') {
                const c = WorldGen.locations.city;
                this.addNotebookNote({
                    id: 'signal_rusty_springs',
                    title: 'Funkpeilung: Rusty Springs',
                    text: `Ein verstärktes Handelssignal führt nach Rusty Springs in Sektor [${c.x}, ${c.y}]. Dort findest du Waffenhändler, Klinik und Werkbank.`,
                    sectorX: c.x,
                    sectorY: c.y,
                    source: 'Pip-Boy Notfunk',
                    category: 'ort'
                });
            }
            this.saveGame(true);
            this.checkNewQuests();
            if (q.id === 'q_start' && !this.state.trackedQuestId) {
                const explore = this.state.activeQuests.find(aq => aq && aq.id === 'q_explore');
                if (explore) {
                    this.state.trackedQuestId = 'q_explore';
                    if (typeof Navigation !== 'undefined' && Navigation.zielAusQuest) {
                        const qz = Navigation.zielAusQuest('q_explore');
                        if (qz) { Navigation.setzen(qz.x, qz.y); Navigation.aktualisiere(); }
                    }
                }
            }
            if(typeof UI !== 'undefined' && UI.updateQuestTracker) UI.updateQuestTracker();
        } finally {
            this._completingQuestIds.delete(q.id);
        }
    },
    
    checkShopRestock: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const now = Date.now(); if(!this.state.shop) this.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1000 };
        if(now >= this.state.shop.nextRestock) {
            const lvl = Math.max(1, Number((this.state && this.state.lvl) || 1));
            const tierBonus = Math.min(8, Math.floor((lvl - 1) / 2));
            const stock = {}; stock['stimpack'] = 2+Math.floor(Math.random()*4); stock['radaway']=1+Math.floor(Math.random()*3); stock['nuka_cola']=3+Math.floor(Math.random()*5);
            // Munitionslager je Sorte. Im Lategame steigt das Angebot behutsam mit.
            this.state.shop.ammoStock = 40 + (Math.floor(Math.random() * 8) * 10);
            this.state.shop.ammoStockByType = {
                ammo: 40 + (Math.floor(Math.random() * 8) * 10),
                ammo_10mm: 30 + (Math.floor(Math.random() * 7) * 10),
                ammo_308: 20 + (tierBonus * 10) + (Math.floor(Math.random() * 5) * 10),
                ammo_shell: 20 + (tierBonus * 10) + (Math.floor(Math.random() * 4) * 10),
                ammo_micro: 30 + (tierBonus * 10) + (Math.floor(Math.random() * 8) * 10),
                ammo_cell: 20 + (tierBonus * 10) + (Math.floor(Math.random() * 4) * 10)
            };
            stock['camp_kit'] = 1;
            // Ausbau- und Werkbankmaterial: verlaessliche Alternative zu Zufallsbeute.
            for (const id of ['junk_metal', 'cloth', 'duct_tape', 'screws', 'gears', 'adhesive', 'springs', 'circuit', 'nuclear_mat', 'aluminum', 'copper', 'ceramic', 'ballistic_fiber', 'plastic', 'tin_can']) stock[id] = 10;
            stock['pistol_10mm'] = 1;
            // Waffen- & Rüstungs-Mods im Laden (zufällige Auswahl je Restock)
            const allMods = Object.keys(this.items || {}).filter(k => this.items[k] && this.items[k].type === 'weapon_mod');
            allMods.sort(() => Math.random() - 0.5).slice(0, 4).forEach(mId => { stock[mId] = 1; });
            const armorMods = Object.keys(this.items || {}).filter(k => this.items[k] && this.items[k].type === 'armor_mod');
            armorMods.sort(() => Math.random() - 0.5).slice(0, 3).forEach(mId => { stock[mId] = 1; });
            stock['frag_grenade'] = 2 + Math.floor(Math.random() * 3);
            stock['flash_grenade'] = 2 + Math.floor(Math.random() * 2);
            stock['emp_grenade'] = 1 + Math.floor(Math.random() * 2);
            stock['stealth_boy'] = 1;
            this.state.shop.merchantCaps = (700 + tierBonus * 250) + Math.floor(Math.random() * (800 + tierBonus * 200));
            this.state.shop.stock = stock; this.state.shop._eliteUnlocked = {}; this.state.shop.nextRestock = now + 3600000;
            if(typeof UI !== 'undefined') UI.log("Händler hat neue Ware.", "text-green-500");
        }
        // Alte Händlerbestände einmalig um die neuen Waren ergänzen, ohne ausverkaufte Ware aufzufüllen.
        const stock = this.state.shop.stock || (this.state.shop.stock = {});
        for (const id of ['camp_kit', 'junk_metal', 'cloth', 'duct_tape', 'screws', 'gears', 'adhesive', 'springs', 'circuit', 'nuclear_mat', 'aluminum', 'copper', 'ceramic', 'ballistic_fiber', 'plastic', 'tin_can']) {
            if (stock[id] === undefined) stock[id] = id === 'camp_kit' ? 1 : 10;
        }
        if (window.CityReputation && typeof window.CityReputation.ensureEliteStock === 'function') {
            window.CityReputation.ensureEliteStock(this.state, this.state.currentCityId);
        }
    },

    // Würfelt beim Fund einer Waffe ein Präfix aus. Die Prozente stehen als
    // Tabelle da und nicht als Kette von else-if, damit sie sich prüfen lassen.
    // Diese Funktion hatte bis eben keinen einzigen Aufrufer: Waffen fielen
    // immer ohne Präfix (docs/BEFUNDE.md, 9).
    lootChances: [
        { key: 'legendary', bis: 0.020 },
        { key: 'radiated',  bis: 0.050 },
        { key: 'hardened',  bis: 0.150 },
        { key: 'precise',   bis: 0.300 },
        { key: 'rusty',     bis: 0.600 }
    ],

    rollLootPrefix: function() {
        const roll = Math.random();
        const treffer = this.lootChances.find(c => roll < c.bis);
        return treffer ? treffer.key : null;
    },

    generateLoot: function(baseId) {
        const itemDef = this.items[baseId];
        if(!itemDef || itemDef.type !== 'weapon') return { id: baseId, count: 1 };

        const prefixKey = this.rollLootPrefix();
        if(!prefixKey) return { id: baseId, count: 1 };

        const p = this.lootPrefixes[prefixKey];
        return {
            id: baseId,
            count: 1,
            props: {
                prefix: prefixKey,
                name: `${p.name} ${itemDef.name}`,
                dmgMult: p.dmgMult || 1,
                valMult: p.valMult || 1,
                bonus: p.bonus || null,
                effect: p.effect || null,
                color: p.color
            }
        };
    },

    // Repariert veraltete Item-IDs (z.B. scrap_metal, alte Mod-IDs) sowie kaputte
    // Eintraege ohne gueltige ID ("undefined") in Rucksack, Lagertruhe und
    // Ausruestung, und fasst einfache Stapel wieder sauber zusammen.
    LEGACY_ITEM_MAP: {
        scrap_metal: 'junk_metal',
        metal_scrap: 'junk_metal',
        scrap: 'junk_metal',
        bp_machete: 'mod_serrated_blade',
        mod_shotgun_rec_auto: 'mod_receiver_hardened',
        mod_10mm_rec_hard: 'mod_receiver_hardened',
        mod_machete_blade_serrated: 'mod_serrated_blade',
        mod_10mm_grip_comfort: 'mod_weighted_grip',
        mod_10mm_grip_comf: 'mod_weighted_grip',
        mod_rifle_bar_long: 'mod_heavy_barrel'
    },

    heileInventarUndLager: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || !this.items) return 0;
        let geaendert = 0;

        const repariereListe = (liste) => {
            if (!Array.isArray(liste)) return false;
            let localChanged = false;
            for (let i = liste.length - 1; i >= 0; i--) {
                const eintrag = liste[i];
                if (!eintrag || typeof eintrag !== 'object') {
                    liste.splice(i, 1);
                    localChanged = true;
                    continue;
                }
                if (typeof eintrag.id === 'string' && this.LEGACY_ITEM_MAP[eintrag.id]) {
                    const zielId = this.LEGACY_ITEM_MAP[eintrag.id];
                    if (this.items[zielId]) {
                        if (eintrag.name === eintrag.id) delete eintrag.name;
                        eintrag.id = zielId;
                        localChanged = true;
                    }
                }
                if (!eintrag.id || typeof eintrag.id !== 'string' || eintrag.id === 'undefined') {
                    const suchName = (eintrag.props && eintrag.props.name) || eintrag.name;
                    const treffer = suchName ? Object.keys(this.items).find(k => this.items[k].name === suchName) : null;
                    if (treffer) {
                        eintrag.id = treffer;
                        localChanged = true;
                    } else {
                        liste.splice(i, 1);
                        localChanged = true;
                        continue;
                    }
                }
                if (!Number.isSafeInteger(eintrag.count) || eintrag.count <= 0) {
                    eintrag.count = Math.max(1, Math.floor(Number(eintrag.count) || 1));
                    localChanged = true;
                }
            }
            // Doppelte einfache Stapel in derselben Liste zusammenfuehren (z.B. migriertes Schrottmetall)
            for (let i = 0; i < liste.length; i++) {
                const ziel = liste[i];
                if (!this.istEinfacherStapel(ziel)) continue;
                const limit = this.getStackLimit(ziel.id);
                if (limit <= 1 || ziel.count >= limit) continue;
                for (let j = i + 1; j < liste.length && ziel.count < limit; j++) {
                    const quelle = liste[j];
                    if (!this.istEinfacherStapel(quelle) || quelle.id !== ziel.id) continue;
                    const menge = Math.min(limit - ziel.count, quelle.count);
                    ziel.count += menge;
                    quelle.count -= menge;
                    localChanged = true;
                    if (quelle.count <= 0) { liste.splice(j, 1); j--; }
                }
            }
            return localChanged;
        };

        if (repariereListe(this.state.inventory)) geaendert++;
        if (this.state.camp && repariereListe(this.state.camp.storage)) geaendert++;
        if (repariereListe(this.state.savedCampStorage)) geaendert++;

        if (this.state.equip && typeof this.state.equip === 'object') {
            for (const slot of Object.keys(this.state.equip)) {
                const teil = this.state.equip[slot];
                if (!teil) continue;
                if (typeof teil.id === 'string' && this.LEGACY_ITEM_MAP[teil.id]) {
                    const zielId = this.LEGACY_ITEM_MAP[teil.id];
                    if (this.items[zielId]) { teil.id = zielId; geaendert++; }
                }
            }
        }
        return geaendert;
    },

    // Alte Spielstaende tragen in state.equip die *Definition* aus dem Katalog,
    // nicht den Inventareintrag: kein id-Feld, dafuer type, cost, desc, bonus.
    // Seit v14.0.12 zieht der Ausruestungs-Dialog sein Bild aus item.id - bei
    // einem gespeicherten Stand kam dort undefined an und statt des Bildes
    // stand ein Typ-Emoji (Rueckmeldung: "beim Anklicken am Charakter ist kein
    // Bild erkennbar"). Hier wird die ID ueber den Namen nachgetragen.
    //
    // Der Fehler ist der aus v14.0.10 in neuer Form: Game.items ist nach
    // Schluessel organisiert, die Definition traegt kein id. Damals fehlte es
    // an der Aufrufstelle, jetzt in den gespeicherten Daten.
    heileAusruestung: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !this.state.equip || !this.items) return 0;
        let repariert = 0;
        for(const slot of Object.keys(this.state.equip)) {
            const teil = this.state.equip[slot];
            if(!teil || teil.id) continue;
            const treffer = Object.keys(this.items).find(k => this.items[k].name === teil.name);
            if(treffer) { teil.id = treffer; repariert++; }
        }
        return repariert;
    },

    // Einmalige Nachrüstung auch bei vollem Inventar: nichts wird verdrängt.
    nachruestenZelt: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const state = this.state;
        if (!state || state.zeltStarthilfeErhalten) return false;
        if (!Array.isArray(state.inventory)) state.inventory = [];
        const listen = [state.inventory, state.savedCampStorage, state.camp && state.camp.storage];
        const vorhanden = listen.some(liste => Array.isArray(liste) && liste.some(item => item && item.id === 'camp_kit' && (item.count === undefined || item.count > 0)));
        if (!vorhanden) state.inventory.push({id: 'camp_kit', count: 1, isNew: true});
        state.zeltStarthilfeErhalten = true;
        return !vorhanden;
    },

    init: function(saveData, spawnTarget=null, slotIndex=0, newName=null, options=null) { if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return; if (window.CoopWalkActionGuard?.isBlocked()) return; if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        this.worldData = {}; this.initCache();
        if (!this._lifecycleListenersBound) {
            this._lifecycleListenersBound = true;
            const flushOnLeave = () => { if (this.isDirty) this.saveGame(true); };
            window.addEventListener('beforeunload', flushOnLeave);
            window.addEventListener('pagehide', flushOnLeave);
            if (typeof document !== 'undefined' && document.addEventListener) {
                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState === 'hidden') {
                        flushOnLeave();
                    } else if (document.visibilityState === 'visible') {
                        if (typeof Network !== 'undefined' && Network.active && Network.sessionId && typeof Network.sendHeartbeat === 'function') {
                            Network.sendHeartbeat();
                        }
                    }
                });
            }
        }
        if(this.items && Object.keys(this.items).length === 0) this.items.ammo = { name: "Munition", type: "ammo", cost: 2, icon: "bullet" };

        try {
            let isNewGame = false;
            const defaultPOIs = [ {type: 'V', x: 4, y: 4}, {type: 'C', x: 3, y: 3} ];

            if (saveData) {
                this.state = saveData;
                if (typeof this.state.hardcoreMode !== 'boolean') this.state.hardcoreMode = false;
                if (!Number.isFinite(this.state.daysSurvived) || this.state.daysSurvived < 1) this.state.daysSurvived = 1;
                if (this.state.seasonModifier && typeof window !== 'undefined' && window.SeasonModifiers) {
                    this.state.seasonModifier = window.SeasonModifiers.normalizeId(this.state.seasonModifier);
                } else if (!this.state.seasonModifier) {
                    this.state.seasonModifier = null;
                }
                // Bestehende einfache Materialstapel ohne Verlust zusammenführen.
                if (this.ordneInventarStapel()) this.isDirty = true;
                // FIX: Seed Sicherheit für alte Spielstände
                if (!this.state.worldSeed) { this.state.worldSeed = Date.now(); }
                if (typeof WorldGen !== 'undefined') WorldGen.setSeed(this.state.worldSeed);
                
                if(!this.state.explored) this.state.explored = {};
                if (this.state.dungeonLevel > 0) {
                    this.state.dungeonLevel = 0;
                    this.state.dungeonTier = 1;
                    this.state.dungeonMaxLevel = 3;
                    if (this.state.sectorExploredCache) {
                        this.state.explored = this.state.sectorExploredCache;
                        delete this.state.sectorExploredCache;
                        if (window.ExploredCodec) window.ExploredCodec.rev++;
                    }
                    if (this.state.savedPosition && typeof this.state.savedPosition.x === 'number' && typeof this.state.savedPosition.y === 'number') {
                        this.state.player = this.state.player || { x: 25, y: 25, rot: 0 };
                        this.state.player.x = this.state.savedPosition.x;
                        this.state.player.y = this.state.savedPosition.y;
                        this.state.savedPosition = null;
                    }
                }
                if(window.ExploredCodec) window.ExploredCodec.compact(this);
                if(!this.state.view) this.state.view = 'map';
                if(typeof this.state.rads === 'undefined') this.state.rads = 0;
                if(!this.state.activeQuests) this.state.activeQuests = [];
                if(!this.state.completedQuests) this.state.completedQuests = [];
                if(!this.state.quests) this.state.quests = [];
                if(!this.state.stats) this.state.stats = { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 };
                if(typeof this.state.stats.CHA !== 'number') this.state.stats.CHA = 5;
                if(!this.state.knownRecipes) this.state.knownRecipes = [];
                [
                    'craft_ammo', 'craft_ammo_10mm', 'craft_ammo_308', 'craft_ammo_shell', 'craft_ammo_micro', 'craft_ammo_cell',
                    'craft_stimpack_simple', 'craft_radaway', 'craft_gunpowder', 'craft_super_stimpack', 'craft_stealth_boy', 'craft_emp_grenade',
                    'rcp_camp', 'craft_bp_frame', 'craft_bp_leather', 'craft_bp_metal', 'craft_bp_military', 'craft_bp_cargo', 'craft_bp_expedition',
                    'craft_aluminum', 'craft_ballistic_fiber', 'craft_gold_circuit', 'craft_leather_from_hide',
                    'craft_machete', 'craft_combat_axe', 'craft_carbine_10mm', 'craft_shishkebab', 'craft_plasma_blade', 'craft_gauss_rifle', 'craft_deathclaw_gauntlet',
                    'craft_vault_armored_suit', 'craft_combat_armor', 'craft_ranger_coat', 'craft_power_armor_t51',
                    'craft_mod_bayonet', 'craft_mod_hair_trigger', 'craft_mod_ext_mag', 'craft_mod_suppressor', 'craft_mod_cryo_coil', 'craft_mod_beam_splitter', 'craft_mod_kinetic_core', 'craft_mod_ultracite_receiver',
                    'craft_armor_mod_titanium', 'craft_armor_mod_servo', 'craft_armor_mod_ceramic', 'craft_armor_mod_exo_pack', 'craft_armor_mod_ballistic', 'craft_armor_mod_rad_scrubber', 'craft_armor_mod_jet_thruster', 'craft_armor_mod_ultracite_plate'
                ].forEach(r=>{if(!this.state.knownRecipes.includes(r))this.state.knownRecipes.push(r)});
                if(!this.state.perks) this.state.perks = {}; 
                if (!this.state._perkCadenceV2) {
                    const curLvl = Math.max(1, Number(this.state.lvl) || 1);
                    const extraPerks = Math.max(0, Math.floor(curLvl / 2) - Math.floor(curLvl / 3));
                    if (extraPerks > 0) {
                        this.state.perkPoints = (this.state.perkPoints || 0) + extraPerks;
                    }
                    this.state._perkCadenceV2 = true;
                }
                if(!this.state.minigameTrained) this.state.minigameTrained = {};
                if(!this.state.shop) this.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1000 };
                if(!this.state.equip) this.state.equip = { weapon: null, body: null };
                const heilungen = this.heileInventarUndLager();
                this.heileAusruestung();
                
                this.state.saveSlot = slotIndex;
                const zeltMigration = !this.state.zeltStarthilfeErhalten;
                const zeltErhalten = this.nachruestenZelt();
                if (window.VeteranPrestige) window.VeteranPrestige.unlockRecipes(this.state);
                this.checkNewQuests();
                this.syncAmmo(); this.recalcStats();
                if(typeof UI !== 'undefined') {
                    UI.log(">> Spielstand geladen.", "text-cyan-400");
                    if(heilungen > 0) UI.log("Pip-Boy Datenbank-Sync: Veraltete/defekte Inventar-Einträge repariert & gestapelt.", "text-yellow-300");
                    if(zeltErhalten) UI.log("Vault-Tec Starthilfe: Zelt-Bausatz erhalten!", "text-green-400 font-bold");
                }
                if(zeltMigration || heilungen > 0) this.saveGame();
            } else {
                isNewGame = true;
                const seed = Date.now();
                if(typeof WorldGen !== 'undefined') WorldGen.setSeed(seed);
                let startSector = {x: 4, y: 4};
                if(typeof WorldGen !== 'undefined' && WorldGen.getStartSector) startSector = WorldGen.getStartSector();

                const startWeapon = this.items['fists'] ? { ...this.items['fists'] } : { id: 'fists', name: 'Fäuste', baseDmg: 2, type: 'weapon' };
                const startBody = this.items['vault_suit'] ? { ...this.items['vault_suit'] } : { id: 'vault_suit', name: 'Vault-Anzug', def: 1, type: 'body' };

                const hardcoreMode = Boolean(options && options.hardcoreMode);
                const seasonModifier = (typeof window !== 'undefined' && window.SeasonModifiers)
                    ? window.SeasonModifiers.normalizeId(options && options.seasonModifier)
                    : null;
                const seasonKey = (typeof window !== 'undefined' && window.SeasonModifiers)
                    ? window.SeasonModifiers.getCurrentSeasonKey()
                    : '';
                const specialKeys = ['STR', 'PER', 'END', 'CHA', 'INT', 'AGI', 'LUC'];
                const defaultStats = { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 };
                let initialStats = { ...defaultStats };
                if (options && options.stats && typeof options.stats === 'object') {
                    const cand = {};
                    let sum = 0;
                    let valid = true;
                    for (const k of specialKeys) {
                        const val = Number(options.stats[k]);
                        if (!Number.isInteger(val) || val < 1 || val > 10) { valid = false; break; }
                        cand[k] = val;
                        sum += val;
                    }
                    if (valid && sum === 35) initialStats = cand;
                }
                this.state = {
                    saveSlot: slotIndex, worldSeed: seed, playerName: newName || "SURVIVOR",
                    hardcoreMode: hardcoreMode,
                    seasonModifier: seasonModifier,
                    seasonKey: seasonKey,
                    daysSurvived: 1,
                    sector: startSector, startSector: startSector, worldPOIs: defaultPOIs,
                    player: {x: 25, y: 25, rot: 0},
                    stats: { ...initialStats },
                    initialStats: { ...initialStats },
                    equip: { weapon: startWeapon, body: startBody }, 
                    inventory: [], hp: 100, maxHp: 100, xp: 0, lvl: 1, caps: hardcoreMode ? 25 : 50, ammo: 0, statPoints: 0, perkPoints: 0, perks: {}, _perkCadenceV2: true,
                    camp: null, zeltStarthilfeErhalten: true, rads: 0, kills: 0, view: 'map', zone: 'Ödland', inDialog: false, isGameOver: false,
                    explored: {}, visitedSectors: [`${startSector.x},${startSector.y}`], discoveredPOIs: {}, notebook: [], triggeredEvents: {},
                    activeQuests: [], completedQuests: [], knownRecipes: [
                        'craft_ammo', 'craft_ammo_10mm', 'craft_ammo_308', 'craft_ammo_shell', 'craft_ammo_micro', 'craft_ammo_cell',
                        'craft_stimpack_simple', 'craft_radaway', 'craft_gunpowder', 'craft_super_stimpack', 'craft_stealth_boy', 'craft_emp_grenade',
                        'rcp_camp', 'craft_bp_frame', 'craft_bp_leather', 'craft_bp_metal', 'craft_bp_military', 'craft_bp_cargo', 'craft_bp_expedition',
                        'craft_aluminum', 'craft_ballistic_fiber', 'craft_gold_circuit', 'craft_leather_from_hide',
                        'craft_machete', 'craft_combat_axe', 'craft_carbine_10mm', 'craft_shishkebab', 'craft_plasma_blade', 'craft_gauss_rifle', 'craft_deathclaw_gauntlet',
                        'craft_vault_armored_suit', 'craft_combat_armor', 'craft_ranger_coat', 'craft_power_armor_t51',
                        'craft_mod_bayonet', 'craft_mod_hair_trigger', 'craft_mod_ext_mag', 'craft_mod_suppressor', 'craft_mod_cryo_coil', 'craft_mod_beam_splitter', 'craft_mod_kinetic_core', 'craft_mod_ultracite_receiver',
                        'craft_armor_mod_titanium', 'craft_armor_mod_servo', 'craft_armor_mod_ceramic', 'craft_armor_mod_exo_pack', 'craft_armor_mod_ballistic', 'craft_armor_mod_rad_scrubber', 'craft_armor_mod_jet_thruster', 'craft_armor_mod_ultracite_plate'
                    ],
                    hiddenItems: {}, shop: { nextRestock: 0, stock: {}, merchantCaps: 1000 }, minigameTrained: {}, startTime: Date.now(),
                    flashlightLevel: 1,
                    knownItems: { fists: true, vault_suit: true, camp_kit: true, stimpack: true, ammo: true, pipe_pistol: true, switchblade: true, boots_worn: true, lockpick: true },
                    unreadNewItems: { camp_kit: true, stimpack: true, ammo: true, pipe_pistol: true, switchblade: true, boots_worn: true, lockpick: true }
                };
                this.state.inventory.push({id: 'camp_kit', count: 1, isNew: true});
                this.state.inventory.push({id: 'stimpack', count: 1, isNew: true});
                this.state.inventory.push({id: 'ammo', count: hardcoreMode ? 6 : 10, isNew: true});
                this.state.inventory.push({id: 'pipe_pistol', count: 1, isNew: true});
                this.state.inventory.push({id: seasonModifier === 'pipe_only' ? 'pipe_wrench' : 'switchblade', count: 1, isNew: true});
                this.state.inventory.push({id: 'boots_worn', count: 1, isNew: true});
                this.state.inventory.push({id: 'lockpick', count: hardcoreMode ? 1 : 2, isNew: true});
                if (hardcoreMode && window.WastelandChronicle) {
                    window.WastelandChronicle.record(this.state, '💀', 'Gestartet im Harten Ödland-Modus (+25% XP)');
                }
                if (seasonModifier && window.WastelandChronicle && window.SeasonModifiers) {
                    const sm = window.SeasonModifiers.getModifier(seasonModifier);
                    if (sm) window.WastelandChronicle.record(this.state, sm.icon, `Saison-Modifikator: ${sm.label} (+${sm.xpBonusPct}% XP)`);
                }
                this.syncAmmo(); this.recalcStats(); this.state.hp = this.state.maxHp;
                this.checkNewQuests();
                if(typeof UI !== 'undefined') UI.log(hardcoreMode ? ">> Neuer Charakter erstellt (💀 HARTER ÖDLAND-MODUS)." : ">> Neuer Charakter erstellt.", hardcoreMode ? "text-amber-300 font-bold" : "text-green-400");
                this.saveGame(true); 
            }

            if (isNewGame) { if(typeof this.loadSector === 'function') this.loadSector(this.state.sector.x, this.state.sector.y); } 
            else { 
                if(typeof this.loadSector === 'function') this.loadSector(this.state.sector.x, this.state.sector.y); 
                if (this.state && this.state.inCityHub && window.TownHub) {
                    const has3d = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
                    if (has3d) {
                        window.TownHub.enterHub(this, this.state.inCityHub, { keepSectorCache: true, keepSavedPos: true, keepPlayerPos: true });
                    } else {
                        window.TownHub.leaveHub(this);
                    }
                }
            }
            const hasResumableCombat = Boolean(
                !isNewGame &&
                this.state &&
                this.state.view === 'combat' &&
                this.state.enemy &&
                !this.state.enemy._defeated &&
                Number(this.state.enemy.hp) > 0 &&
                !this.state.isGameOver &&
                typeof Combat !== 'undefined'
            );
            if (hasResumableCombat) {
                if (typeof Combat.repairState === 'function') Combat.repairState();
                Combat.enemy = this.state.enemy;
                Combat.ended = false;
                if (!Combat.turn || Combat.turn === 'ended') Combat.turn = 'player';
                if (window.VatsSystem && typeof window.VatsSystem.getBodyParts === 'function') {
                    Combat.bodyParts = window.VatsSystem.getBodyParts(Combat.enemy);
                }
                const partLen = (Combat.bodyParts && Combat.bodyParts.length) ? Combat.bodyParts.length : 3;
                Combat.selectedPart = Math.min(1, Math.max(0, partLen - 1));
                if (typeof UI !== 'undefined') UI._isAttacking = false;
            } else if (this.state) {
                // Verhindert, dass ein veraltetes view='combat' (ohne lebenden Gegner)
                // oder eine andere Unteransicht beim Laden durch isCombatLocked('map')
                // zu einem komplett schwarzen #view-container fuehrt.
                this.state.view = 'map';
                this.state.enemy = null;
                if (typeof Combat !== 'undefined' && Combat) {
                    Combat.enemy = null;
                    Combat.ended = false;
                }
            }
            if(typeof UI !== 'undefined') {
                const startView = hasResumableCombat ? 'combat' : 'map';
                UI.switchView(startView).then((switched) => {
                    if (hasResumableCombat && switched === false) {
                        const hasCombatDom = typeof document !== 'undefined' && document && Boolean(document.getElementById('enemy-name'));
                        if (!hasCombatDom && this.state) {
                            this.state.view = 'map';
                            this.state.enemy = null;
                            if (typeof Combat !== 'undefined' && Combat) {
                                Combat.enemy = null;
                                Combat.ended = false;
                            }
                            UI.switchView('map');
                            return;
                        }
                    }
                    if(UI.els && UI.els.gameOver) UI.els.gameOver.classList.add('hidden');
                    if (hasResumableCombat) {
                        if (typeof Combat !== 'undefined' && typeof Combat.render === 'function') Combat.render();
                        if (typeof Combat !== 'undefined' && typeof Combat.moveSelection === 'function') Combat.moveSelection(0);
                    } else {
                        // Neuer Charakter: erst die Permadeath-Warnung. Das Tutorial
                        // startet danach - leaveDialog() in ui_render_overlays.js
                        // gibt es frei. Gleichzeitig waeren es zwei Fenster, und
                        // die Warnung ist die wichtigere Information.
                        if(isNewGame) setTimeout(() => UI.showPermadeathWarning(), 500);
                        else if (Game.state && Game.state.tutorial === 'laeuft') {
                            // Mitten im Tutorial abgebrochen: dort weitermachen.
                            setTimeout(() => { if (UI.tutorialVielleicht) UI.tutorialVielleicht(); }, 700);
                        }
                    }
                    if (!isNewGame && window.CoopSession && typeof window.CoopSession.recoverIfNeeded === 'function') {
                        setTimeout(() => window.CoopSession.recoverIfNeeded().catch(() => {}), 300);
                    }
                });
            }
        } catch(e) { console.error(e); }
    }
};
