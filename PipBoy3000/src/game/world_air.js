// RAD-Wolken - wandernde Strahlungsfelder in der Spielwelt.
//
// Idee: RAD gab es bisher nur als Getränkewert (gebratenes Fleisch, RadAway,
// Schlafen). Keine Zone und kein Wetter hat gestrahlt - die Glühende See war
// reine Optik. Die Wolke macht RAD zu einem Ortsphänomen: man sieht sie
// kommen, kann sie umgehen oder durchlaufen, und mit Gasmaske, Anzug oder
// Rad-X kostet der Weg weniger.
//
// Aufbau bewusst getrennt:
//   - diese Datei: Daten und Regeln (wo, wie viele, wie schnell, wie viel RAD)
//   - drawRadClouds() in game_render.js: nur Darstellung
//
// Die Wolken leben im Spielstand (state.radClouds), damit sie beim Speichern
// nicht springen. Sie bewegen sich langsam - deutlich langsamer als der
// Spieler. Eine gleich schnelle Wolke kann man nicht umgehen, nur erleiden.

Object.assign(Game, {

    // Wie viele Wolken je Sektor, nach Biom. Bewusst sparsam: man sieht nur
    // zehn Felder weit, der Sektor ist 50x50. Zu viele Wolken waeren ein
    // Nebelmeer und kein Hindernis.
    RAD_WOLKEN_JE_BIOM: {
        desert: 5,      // Die Glühende See - die Heimat der Wolken
        glassed_crater: 4, // Verglaste Krater-Zone
        swamp: 3,       // Todes-Sümpfe
        flooded_valley: 2, // Überflutetes Industrie-Tal
        forest: 2,      // Verstrahlter Wald
        jungle: 2,
        wasteland: 1,
        mountain: 1,
        city: 0         // in der Stadt gibt es Strassen, keine Wolken
    },

    // RAD pro Feld, das in der Wolke steht. Ein Sektor ist 50 Felder breit;
    // wer eine Wolke durchquert, kommt mit 6-8 Feldern durch - das sind bei
    // einer dichten Wolke grob 20-30 RAD, also ein knappes RadAway.
    RAD_PRO_FELD: 4,

    // Ein Wolkenzug pro Sekunde waere zu schnell (der Spieler laeuft bei
    // jedem Tastendruck ein Feld). Alle 6 Sekunden ein Feld ist sichtbar,
    // aber umgehbar.
    RAD_WOLKE_ZUG_MS: 6000,

    // --- Lebenszyklus -------------------------------------------------------

    radWolkenZahlFuerBiom: function(biome) {
        const zahl = this.RAD_WOLKEN_JE_BIOM[biome];
        return (typeof zahl === 'number') ? zahl : 1;
    },

    // Wird beim Betreten eines Sektors gerufen. Vorhandene Wolken des Sektors
    // werden weiterverwendet, damit ein Wechsel hin und zurueck sie nicht neu
    // auswuerfelt.
    baueRadWolken: function(biome) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return [];
        if(!Array.isArray(this.state.radClouds)) this.state.radClouds = [];

        const sektor = this.state.sector || {x: 0, y: 0};
        const vorhanden = this.state.radClouds.filter(w =>
            w.sektor.x === sektor.x && w.sektor.y === sektor.y);
        if(vorhanden.length > 0) return vorhanden;

        const anzahl = this.radWolkenZahlFuerBiom(biome);
        for(let i = 0; i < anzahl; i++) {
            this.state.radClouds.push(this._neueRadWolke(sektor));
        }
        return this.state.radClouds.filter(w =>
            w.sektor.x === sektor.x && w.sektor.y === sektor.y);
    },

    _neueRadWolke: function(sektor) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        // Nicht auf dem Startfeld des Spielers ablegen: ein Treffer direkt
        // beim Betreten waere kein Hindernis, sondern eine Strafe.
        let x, y, versuche = 0;
        const px = (this.state.player && this.state.player.x) || 0;
        const py = (this.state.player && this.state.player.y) || 0;
        do {
            x = 3 + Math.floor(Math.random() * (this.MAP_W - 6));
            y = 3 + Math.floor(Math.random() * (this.MAP_H - 6));
            versuche++;
        } while(versuche < 40 && Math.abs(x - px) + Math.abs(y - py) < 8);

        return {
            sektor: {x: sektor.x, y: sektor.y},
            x: x,
            y: y,
            radius: 2,          // Felder um das Zentrum
            dichte: 1,          // 1 = volle Dichte, sinkt beim Aufloesen
            zug: Date.now()     // Zeitpunkt des letzten Zugs
        };
    },

    // Alle Wolken des aktuellen Sektors.
    radWolkenImSektor: function() {
        if(!this.state || !Array.isArray(this.state.radClouds)) return [];
        const sektor = this.state.sector || {x: 0, y: 0};
        return this.state.radClouds.filter(w =>
            w.sektor.x === sektor.x && w.sektor.y === sektor.y);
    },

    // Steht der Spieler in einer Wolke? Gibt die Wolke zurueck oder null.
    // Der Radius wird euklidisch gemessen, damit die Wolke rund wirkt und
    // nicht wie ein Kreuz.
    radWolkeAufFeld: function(fx, fy) {
        for(const w of this.radWolkenImSektor()) {
            const dx = w.x - fx, dy = w.y - fy;
            if(Math.sqrt(dx * dx + dy * dy) <= w.radius) return w;
        }
        return null;
    },

    // --- Bewegung -----------------------------------------------------------

    // Wird bei jedem Spielerzug gerufen (aus Game.move heraus, nicht aus dem
    // Renderer): die Wolken wandern, wenn ihr Zug faellig ist.
    bewegeRadWolken: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state || !Array.isArray(this.state.radClouds)) return;
        const jetzt = Date.now();
        const sektor = this.state.sector || {x: 0, y: 0};

        for(const w of this.state.radClouds) {
            if(w.sektor.x !== sektor.x || w.sektor.y !== sektor.y) continue;
            if(jetzt - (w.zug || 0) < this.RAD_WOLKE_ZUG_MS) continue;

            // Wanderrichtung: leichte Grunddrift nach Osten (der Wind), plus
            // Zufall. Der Wind macht die Bewegung vorhersagbar genug, dass man
            // ausweichen kann.
            const richtungen = [[1, 0], [1, 0], [1, 1], [1, -1], [0, 1], [0, -1]];
            const [dx, dy] = richtungen[Math.floor(Math.random() * richtungen.length)];

            let nx = w.x + dx, ny = w.y + dy;
            // Am Sektorrand umkehren, nicht anstossen: sonst sitzt die Wolke
            // dauerhaft in der Ecke.
            if(nx < 2 || nx > this.MAP_W - 3) nx = w.x - dx;
            if(ny < 2 || ny > this.MAP_H - 3) ny = w.y - dy;

            // Nicht in Waende wandern - eine Wolke im Berg sieht falsch aus.
            const feld = this.state.currentMap && this.state.currentMap[ny]
                ? this.state.currentMap[ny][nx] : '.';
            if(['#', '^', 'Y'].includes(feld)) { w.zug = jetzt; continue; }

            w.x = nx;
            w.y = ny;
            w.zug = jetzt;
        }
    },

    // --- Wirkung ------------------------------------------------------------

    // Ein Zug des Spielers ist zu Ende: Wolken ziehen, Strahlung pruefen.
    // Wird aus Game.move gerufen (dort, wo sich der Spieler wirklich bewegt).
    tickRadWolken: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return;
        this.bewegeRadWolken();

        const w = this.radWolkeAufFeld(this.state.player.x, this.state.player.y);
        if(w) {
            // addRadiation rechnet Ruestung, Perk und Buffs ein und deckelt bei
            // 90 Prozent - dieselbe Mechanik wie beim Schlafen und beim Essen.
            const wxEffects = (window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
                ? window.WorldWeather.getTacticalEffects(this.state)
                : { radCloudDampen: 1 };
            const elevFx = (typeof window !== 'undefined' && window.TerrainSystem)
                ? window.TerrainSystem.getTacticalElevation(this.state)
                : { isHighGround: false, radCloudDampen: 1 };
            const dosis = Math.max(1, Math.round(this.RAD_PRO_FELD * (wxEffects.radCloudDampen || 1) * (elevFx.radCloudDampen || 1)));
            this.addRadiation(dosis);
            const nowMs = Date.now();
            if (typeof window !== 'undefined' && window.PipAudio && (!this._lastGeigerMs || nowMs - this._lastGeigerMs > 1800)) {
                this._lastGeigerMs = nowMs;
                if (typeof window.PipAudio.playGeigerPulse === 'function') {
                    window.PipAudio.playGeigerPulse(Math.min(1, 0.35 + dosis * 0.12));
                } else {
                    window.PipAudio.play('geiger');
                }
            }
            if(typeof UI !== 'undefined' && UI.log && !this._radWolkenMeldung) {
                let radMsg = "Du stehst in einer Strahlungswolke!";
                if (elevFx.isHighGround && wxEffects.radCloudDampen && wxEffects.radCloudDampen < 1) {
                    radMsg = "Du stehst in einer Strahlungswolke (Anhöhe & Schauer dämpfen RAD-Dosis)!";
                } else if (elevFx.isHighGround) {
                    radMsg = "Du stehst in einer Strahlungswolke (Anhöhe dämpft RAD-Dosis)!";
                } else if (wxEffects.radCloudDampen && wxEffects.radCloudDampen < 1) {
                    radMsg = "Du stehst in einer Strahlungswolke (Schauer dämpft RAD-Dosis)!";
                }
                UI.log(radMsg, "text-green-400 font-bold");
                this._radWolkenMeldung = true;
            }
        } else {
            this._radWolkenMeldung = false;
            if (window.CompanionSystem && typeof window.CompanionSystem.checkRadWarning === 'function') {
                window.CompanionSystem.checkRadWarning(this.state);
            }
        }
    },

    // Strahlungswert eines Feldes - fuer Vorschau und Tests.
    radWolkenWertAufFeld: function(fx, fy) {
        const w = this.radWolkeAufFeld(fx, fy);
        if(!w) return 0;
        const wxEffects = (window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
            ? window.WorldWeather.getTacticalEffects(this.state)
            : { radCloudDampen: 1 };
        const elevFx = (typeof window !== 'undefined' && window.TerrainSystem)
            ? window.TerrainSystem.getTacticalElevation(this.state, fx, fy)
            : { radCloudDampen: 1 };
        return Math.ceil(this.RAD_PRO_FELD * (w.dichte || 1) * (wxEffects.radCloudDampen || 1) * (elevFx.radCloudDampen || 1));
    }
});

// ============================================================================
// B3: Ödland-Begleiter (CompanionSystem)
// ============================================================================
window.CompanionSystem = {
    STANCES: {
        offensive: { id: 'offensive', label: 'OFFENSIV', icon: '⚔️', dmgMult: 1.4, hitBonus: 0, critBonus: 0, dmgReduction: 0, desc: '+40% Begleiter-Schaden' },
        defensive: { id: 'defensive', label: 'DEFENSIV', icon: '🛡️', dmgMult: 0.75, hitBonus: 0, critBonus: 0, dmgReduction: 0.12, desc: 'Fängt 12–18% Feindschaden ab' },
        scout:     { id: 'scout',     label: 'SPÄHER',   icon: '🎯', dmgMult: 0.9, hitBonus: 6, critBonus: 4, dmgReduction: 0, desc: '+6% V.A.T.S.-Treffer & +4% Krit' }
    },

    get ROSTER() {
        return (window.GameData && window.GameData.companions) ? window.GameData.companions : {};
    },

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!s.companions || typeof s.companions !== 'object') {
            s.companions = { unlocked: [], active: null, xp: {}, stance: 'offensive', equip: {}, talkDone: {} };
        }
        if (!Array.isArray(s.companions.unlocked)) s.companions.unlocked = [];
        if (!s.companions.xp || typeof s.companions.xp !== 'object') s.companions.xp = {};
        if (!Array.isArray(s.companions.mastery)) s.companions.mastery = [];
        if (!s.companions.equip || typeof s.companions.equip !== 'object') s.companions.equip = {};
        if (!s.companions.talkDone || typeof s.companions.talkDone !== 'object') s.companions.talkDone = {};
        if (!s.companions.stance || !this.STANCES[s.companions.stance]) s.companions.stance = 'offensive';
        return s.companions;
    },

    _readState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return (s && s.companions && typeof s.companions === 'object') ? s.companions : null;
    },

    getEquip: function(compId, state) {
        const c = this._readState(state);
        const raw = (c && c.equip && c.equip[compId]) ? c.equip[compId] : null;
        return {
            weapon: raw && raw.weapon ? raw.weapon : null,
            armor: raw && raw.armor ? raw.armor : null
        };
    },

    canEquipToCompanion: function(itemDef) {
        if (!itemDef || !itemDef.type) return null;
        if (itemDef.type === 'weapon' && itemDef.id !== 'fists') return 'weapon';
        if (['body', 'head', 'arms', 'legs', 'feet'].includes(itemDef.type)) return 'armor';
        return null;
    },

    getEquipBonus: function(compId, state) {
        const eq = this.getEquip(compId, state);
        const items = (typeof Game !== 'undefined' && Game.items) ? Game.items : (window.GameData?.items || {});
        let dmgBonus = 0;
        let defReduction = 0;
        let slotBonus = 0;
        if (eq.weapon && items[eq.weapon.id]) {
            const wDef = items[eq.weapon.id];
            const mult = (eq.weapon.props && Number.isFinite(eq.weapon.props.dmgMult)) ? eq.weapon.props.dmgMult : 1;
            const modDmg = (eq.weapon.props && Number.isFinite(eq.weapon.props.modDmg)) ? eq.weapon.props.modDmg : 0;
            const rawDmg = ((Number(wDef.baseDmg) || 5) + modDmg) * mult;
            dmgBonus = Math.max(1, Math.round(rawDmg * 0.35));
        }
        if (eq.armor && items[eq.armor.id]) {
            const aDef = items[eq.armor.id];
            const rawDef = Math.max(2, Number(aDef.def) || 2);
            defReduction = Math.min(0.10, Number((rawDef * 0.005).toFixed(3)));
            slotBonus = 1;
        }
        return { dmgBonus, defReduction, slotBonus };
    },

    equipItem: function(compId, invIndex) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state) return false;
        const c = this.ensureState(Game.state);
        const comp = this.ROSTER[compId];
        if (!c || !comp || !c.unlocked.includes(compId)) return false;
        const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
        const entry = inv[invIndex];
        const def = entry && Game.items ? Game.items[entry.id] : null;
        const slot = this.canEquipToCompanion(def);
        if (!entry || !def || !slot) return false;

        if (!c.equip[compId] || typeof c.equip[compId] !== 'object') c.equip[compId] = { weapon: null, armor: null };
        const prev = c.equip[compId][slot];
        const nextItem = { id: entry.id, count: 1 };
        if (entry.props && typeof entry.props === 'object') nextItem.props = { ...entry.props };

        if ((entry.count || 1) > 1) {
            entry.count -= 1;
        } else {
            inv.splice(invIndex, 1);
        }
        if (prev && prev.id) {
            if (prev.props && typeof Game.addToInventory === 'function') {
                inv.push({ id: prev.id, count: 1, props: { ...prev.props } });
            } else if (typeof Game.safeGiveItem === 'function') {
                Game.safeGiveItem(prev.id, 1);
            } else {
                inv.push({ id: prev.id, count: 1 });
            }
        }
        c.equip[compId][slot] = nextItem;
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof UI !== 'undefined' && UI.log) {
            const iName = (nextItem.props && nextItem.props.name) || def.name;
            UI.log(`${comp.icon} ${comp.name.split(' ')[0]} rüstet aus: ${iName}!`, 'text-cyan-300 font-bold');
            if (typeof UI.update === 'function') UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    unequipItem: function(compId, slot) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state) return false;
        const c = this.ensureState(Game.state);
        if (!c || !c.equip[compId] || !c.equip[compId][slot]) return false;
        const prev = c.equip[compId][slot];
        c.equip[compId][slot] = null;
        if (prev.props) {
            Game.state.inventory.push({ id: prev.id, count: 1, props: { ...prev.props } });
        } else if (typeof Game.safeGiveItem === 'function') {
            Game.safeGiveItem(prev.id, 1);
        } else {
            Game.state.inventory.push({ id: prev.id, count: 1 });
        }
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof UI !== 'undefined' && UI.log) {
            const nm = (prev.props && prev.props.name) || (Game.items?.[prev.id]?.name) || prev.id;
            UI.log(`Begleiter-Ausrüstung verstaut: ${nm}`, 'text-yellow-300');
            if (typeof UI.update === 'function') UI.update();
        }
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    addBondXp: function(compId, amount = 1, reason = '') {
        if (window.CoopWalkActionGuard?.isBlocked()) return 0;
        const c = this.ensureState();
        const def = this.ROSTER[compId];
        if (!c || !def || !amount) return 0;
        const before = this.getLoyaltyInfo(compId);
        c.xp[compId] = (Number(c.xp[compId]) || 0) + Number(amount);
        const after = this.getLoyaltyInfo(compId);
        if (typeof UI !== 'undefined' && UI.log) {
            if (after.level > before.level) {
                UI.log(`★ ${def.name} ist jetzt ${after.title} (Loyalitätsstufe ${after.level})!`, 'text-yellow-300 font-bold');
            } else if (reason) {
                UI.log(`${def.icon} +${amount} Loyalität mit ${def.name.split(' ')[0]} (${reason})`, 'text-cyan-300');
            }
        }
        if (typeof Game !== 'undefined' && typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return c.xp[compId];
    },

    CAMPFIRE_DIALOGS: {
        rex: [
            'Rex schnüffelt am Glutbett, stupst deine Hand an und legt seinen Kyber-Schädel wachsam auf dein Knie.',
            'Rex spitzt die Ohren in den Nachtwind — ein tiefes Knurren warnt dich, doch beim ersten Funken knisternder Ruhe wedelt er.',
            '„Braver Junge.“ Rex bringt dir eine verbeulte Blechdose als Trophäe und wacht über den Sektor, solange das Feuer brennt.'
        ],
        ede: [
            'ED-E summt eine alte Vorkriegs-Radiowerbung und projiziert kurz den Bauplan einer Karawanenroute in den Staub.',
            'Aus ED-Es Lautsprecher knackt eine leise Stimme: „Kalibrierung stabil. Schilde, Sensoren und Begleitprotokoll bereit.“',
            'ED-E schwebt dicht ans Lagerfeuer, wärmt seine Energiezellen auf und piept fröhlich im Takt der Funken.'
        ],
        boone: [
            'Boone putzt stumm sein Zielfernrohr im Feuerschein: „Bleib in Deckung, wenn’s knallt. Ich halte dir den Rücken frei.“',
            '„Im Ödland zählt nur, wem du deine letzte Patrone anvertraust“, murmelt Boone und nickt dir respektvoll zu.',
            'Boone prüft den Horizont über Kimme und Korn: „Ruhige Nacht. Genieß das Feuer — morgen ziehen wir weiter.“'
        ]
    },

    talkAtCampfire: function(compId, state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const c = this.ensureState(s);
        const id = compId || (c && c.active);
        const def = this.ROSTER[id];
        if (!s || !c || !def || !c.unlocked.includes(id)) return null;
        const lines = this.CAMPFIRE_DIALOGS[id] || ['Dein Begleiter teilt eine ruhige Minute am Feuer mit dir.'];
        const count = Number(c.talkDone[id]?.count || 0);
        const line = lines[count % lines.length];
        const loy = this.getLoyaltyInfo(id, s);
        const gainedXp = Number(c.talkDone[id]?.lvl || 0) < loy.level;
        c.talkDone[id] = { count: count + 1, lvl: Math.max(loy.level, Number(c.talkDone[id]?.lvl || 0)) };
        if (gainedXp) this.addBondXp(id, 1, 'Lagerfeuer-Gespräch');
        const nearCamp = Boolean(s.camp && s.camp.deployed) || s.view === 'camp';
        let healed = 0;
        if (nearCamp && s.hp < s.maxHp) {
            healed = Math.min(4, s.maxHp - s.hp);
            s.hp += healed;
        }
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🔥 ${def.icon} ${line}${healed > 0 ? ` (+${healed} TP Moral)` : ''}`, 'text-amber-300');
            if (typeof UI.update === 'function') UI.update();
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return { line, gainedXp, healed };
    },

    getStance: function(state) {
        const c = this._readState(state);
        return (c && this.STANCES[c.stance]) ? c.stance : 'offensive';
    },

    getStanceDef: function(state) {
        return this.STANCES[this.getStance(state)] || this.STANCES.offensive;
    },

    setStance: function(stanceId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const def = this.STANCES[stanceId];
        const c = this.ensureState();
        if (!def || !c) return false;
        c.stance = stanceId;
        if (typeof Game !== 'undefined' && typeof Game.recalcStats === 'function') Game.recalcStats();
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('click');
        const active = this.getActive();
        if (typeof UI !== 'undefined' && UI.log && active) {
            UI.log(`${def.icon} ${active.name.split(' ')[0]} wechselt auf Haltung „${def.label}“ (${def.desc}).`, 'text-cyan-300 font-bold');
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    getDefenseReduction: function(state) {
        const active = this.getActive(state);
        if (!active) return 0;
        const eqDef = this.getEquipBonus(active.id, state).defReduction || 0;
        const stance = this.getStanceDef(state);
        const loy = this.getLoyaltyInfo(active.id, state);
        const stanceRed = stance.dmgReduction ? (loy.level >= 3 ? 0.18 : stance.dmgReduction) : 0;
        return Math.min(0.28, Number((stanceRed + eqDef).toFixed(3)));
    },

    hasMastery: function(compId, state) {
        const c = this._readState(state);
        return Boolean(c && Array.isArray(c.mastery) && c.mastery.includes(compId));
    },

    unlockMastery: function(compId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const c = this.ensureState();
        const def = this.ROSTER[compId];
        if (!c || !def) return false;
        if (!c.unlocked.includes(compId)) c.unlocked.push(compId);
        if (!c.mastery.includes(compId)) {
            c.mastery.push(compId);
            if (typeof Game !== 'undefined' && typeof Game.recalcStats === 'function') Game.recalcStats();
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🌟 MEISTER-PERK FREIGESCHALTET: ${def.name} — ${def.masteryPerk || 'Meisterschaft'}!`, 'text-yellow-300 font-bold');
            }
            if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
            return true;
        }
        return false;
    },

    getMasteryBonus: function(kind, state) {
        const active = this.getActive(state);
        if (!active || !this.hasMastery(active.id, state)) return 0;
        if (kind === 'extra_loot' && active.id === 'rex') return 0.10;
        if (kind === 'crit_bonus' && active.id === 'rex') return 4;
        if (kind === 'crit_bonus' && active.id === 'boone') return 8;
        if (kind === 'rad_resist' && active.id === 'ede') return 15;
        if (kind === 'energy_dmg_mult' && active.id === 'ede') return 0.10;
        if (kind === 'headshot_dmg_mult' && active.id === 'boone') return 0.15;
        return 0;
    },

    getLoyaltyInfo: function(compId, state) {
        const c = this._readState(state);
        const assists = (c && c.xp && Number.isFinite(c.xp[compId])) ? c.xp[compId] : 0;
        if (assists >= 25) return { level: 3, title: 'Treuer Kamerad', assists, nextAt: null, bonusDmg: 4, bonusSlots: 2, bonusHit: 2 };
        if (assists >= 10) return { level: 2, title: 'Gefährte', assists, nextAt: 25, bonusDmg: 2, bonusSlots: 1, bonusHit: 0 };
        return { level: 1, title: 'Rekrut', assists, nextAt: 10, bonusDmg: 0, bonusSlots: 0, bonusHit: 0 };
    },

    getStage3PerkBonus: function(kind, state) {
        const active = this.getActive(state);
        if (!active) return 0;
        const loy = this.getLoyaltyInfo(active.id, state);
        if (loy.level < 3) return 0;
        if (kind === 'hack_attempts' && active.id === 'ede') return 1;
        if (kind === 'headshot_hit' && active.id === 'boone') return 8;
        if (kind === 'extra_loot' && active.id === 'rex') return 0.20;
        return 0;
    },

    recruitRexWithMeat: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state) return false;
        const c = this.ensureState(Game.state);
        if (c && c.unlocked.includes('rex')) return false;
        const meatCount = (Game.state.inventory || [])
            .filter(i => i && i.id === 'meat_dog')
            .reduce((s, i) => s + (Number(i.count) || 0), 0);
        if (meatCount < 2) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Du brauchst 2× Hundefleisch, um Rex anzulocken!', 'text-red-400');
            return false;
        }
        if (typeof Game.removeFromInventory === 'function' && !Game.removeFromInventory('meat_dog', 2)) return false;
        const qIdx = Array.isArray(Game.state.activeQuests)
            ? Game.state.activeQuests.findIndex(q => q && q.id === 'q_companion_dog')
            : -1;
        if (qIdx >= 0 && typeof Game.completeQuest === 'function') {
            Game.completeQuest(qIdx);
        } else {
            this.unlock('rex', true);
            if (Array.isArray(Game.state.completedQuests) && !Game.state.completedQuests.includes('q_companion_dog')) {
                Game.state.completedQuests.push('q_companion_dog');
            }
            if (typeof Game.checkNewQuests === 'function') Game.checkNewQuests();
        }
        return true;
    },

    getActive: function(state) {
        const c = this._readState(state);
        if (!c || !c.active) return null;
        return this.ROSTER[c.active] || null;
    },

    getUnlocked: function(state) {
        const c = this._readState(state);
        if (!c || !Array.isArray(c.unlocked)) return [];
        return c.unlocked.map(id => this.ROSTER[id]).filter(Boolean);
    },

    unlock: function(compId, activateIfEmpty = true) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const def = this.ROSTER[compId];
        const c = this.ensureState();
        if (!def || !c) return false;
        const already = c.unlocked.includes(compId);
        if (!already) c.unlocked.push(compId);
        if (activateIfEmpty && !c.active) c.active = compId;
        if (typeof Game !== 'undefined' && typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof UI !== 'undefined' && UI.log && !already) {
            UI.log(`${def.icon} BEGLEITER REKRUTIERT: ${def.name}!`, 'text-cyan-300 font-bold');
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    setActive: function(compId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const c = this.ensureState();
        if (!c) return false;
        if (!compId) {
            c.active = null;
            if (typeof Game.recalcStats === 'function') Game.recalcStats();
            if (typeof UI !== 'undefined' && UI.log) UI.log('Begleiter wartet nun im Lager.', 'text-yellow-300');
            if (typeof Game.saveGame === 'function') Game.saveGame();
            return true;
        }
        if (!c.unlocked.includes(compId) || !this.ROSTER[compId]) return false;
        c.active = compId;
        const def = this.ROSTER[compId];
        if (typeof Game.recalcStats === 'function') Game.recalcStats();
        if (typeof UI !== 'undefined' && UI.log) UI.log(`${def.icon} ${def.name} begleitet dich jetzt!`, 'text-cyan-300 font-bold');
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    getSlotBonus: function(state) {
        const active = this.getActive(state);
        if (!active) return 0;
        const loy = this.getLoyaltyInfo(active.id, state);
        const eqBonus = this.getEquipBonus(active.id, state).slotBonus || 0;
        return (active.slotsBonus || 0) + (loy.bonusSlots || 0) + eqBonus;
    },

    getHitBonus: function(state) {
        const active = this.getActive(state);
        if (!active) return 0;
        const loy = this.getLoyaltyInfo(active.id, state);
        const stance = this.getStanceDef(state);
        return (active.hitBonus || 0) + (loy.bonusHit || 0) + (stance.hitBonus || 0);
    },

    getCritBonus: function(state) {
        const active = this.getActive(state);
        const base = active ? (active.critBonus || 0) : 0;
        const stance = active ? (this.getStanceDef(state).critBonus || 0) : 0;
        return base + stance + this.getMasteryBonus('crit_bonus', state);
    },

    checkRadWarning: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const active = this.getActive(s);
        if (!s || !active || !s.player || typeof Game.radWolkenImSektor !== 'function') return null;
        const clouds = Game.radWolkenImSektor();
        const px = s.player.x, py = s.player.y;
        const elevBonus = (typeof window !== 'undefined' && window.TerrainSystem && window.TerrainSystem.getTacticalElevation(s).isHighGround) ? 2 : 0;
        const warnRadius = (active.radWarnRadius || 4) + 2 + elevBonus;
        let nearest = null;
        let minDist = Infinity;
        for (const w of clouds) {
            const dx = w.x - px;
            const dy = w.y - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > w.radius && dist <= warnRadius && dist < minDist) {
                minDist = dist;
                nearest = { w, dx, dy, dist };
            }
        }
        if (!nearest) {
            this._lastWarnKey = null;
            return null;
        }
        const dirV = nearest.dy < -1 ? 'Norden' : (nearest.dy > 1 ? 'Süden' : '');
        const dirH = nearest.dx > 1 ? 'Osten' : (nearest.dx < -1 ? 'Westen' : '');
        const dir = [dirV, dirH].filter(Boolean).join('-') || 'der Nähe';
        const key = `${s.sector?.x},${s.sector?.y}:${nearest.w.x},${nearest.w.y}`;
        if (this._lastWarnKey !== key) {
            this._lastWarnKey = key;
            const stepsAway = Math.max(1, Math.round(nearest.dist - nearest.w.radius));
            const msg = `${active.icon} ${active.name.split(' ')[0]} warnt: RAD-Wolke ca. ${stepsAway} Felder im ${dir}!`;
            if (typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-lime-300 font-bold');
            return msg;
        }
        return null;
    },

    performFollowUp: function(enemy, combatRef) {
        if (!enemy || enemy.hp <= 0 || enemy._defeated) return null;
        const state = typeof Game !== 'undefined' ? Game.state : null;
        const active = this.getActive(state);
        if (!active) return null;

        const cState = this.ensureState(state);
        const loy = this.getLoyaltyInfo(active.id, state);
        const stance = this.getStanceDef(state);
        const cha = (typeof Game !== 'undefined' && typeof Game.getStat === 'function') ? Game.getStat('CHA') : 5;
        const chaMult = 1 + Math.max(0, cha - 5) * 0.04;
        const eqDmg = this.getEquipBonus(active.id, state).dmgBonus || 0;
        let dmg = active.minDmg + Math.floor(Math.random() * (active.maxDmg - active.minDmg + 1)) + (loy.bonusDmg || 0) + eqDmg;
        dmg = Math.floor(dmg * (stance.dmgMult || 1) * chaMult);
        let isCrit = false;
        if (active.critFollowChance && Math.random() < active.critFollowChance) {
            dmg = Math.floor(dmg * 1.75);
            isCrit = true;
        }
        dmg = Math.max(1, dmg);
        enemy.hp -= dmg;
        if (cState && cState.xp) {
            cState.xp[active.id] = (Number(cState.xp[active.id]) || 0) + 1;
        }

        if (!enemy._vatsDebuffs) {
            enemy._vatsDebuffs = { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] };
        }
        let extraNote = '';
        if (active.crippleChance && Math.random() < active.crippleChance) {
            enemy._vatsDebuffs.hitPenalty = Math.min(45, (enemy._vatsDebuffs.hitPenalty || 0) + 12);
            extraNote = ' (Feind -12% Treffer)';
        }
        if (combatRef && typeof combatRef.log === 'function') {
            combatRef.log(
                `${active.icon} ${active.name.split(' ')[0]} setzt nach: -${dmg} TP${isCrit ? ' [KRIT!]' : ''}${extraNote}`,
                'text-cyan-300 text-xs font-bold'
            );
        }
        return { dmg, isCrit };
    }
};

// ============================================================================
// B4: Wetter- & Tag/Nacht-Zyklus inkl. RAD-Stürme (WorldWeather)
// ============================================================================
window.WorldWeather = {
    KINDS: {
        clear: { id: 'clear', label: 'KLAR', icon: '☀️', color: 'text-[#39ff14]' },
        dust: { id: 'dust', label: 'STAUBWIND', icon: '🌬️', color: 'text-yellow-300' },
        rain: { id: 'rain', label: 'SCHAUER', icon: '🌧️', color: 'text-cyan-300' },
        radstorm: { id: 'radstorm', label: 'RAD-STURM', icon: '☢️', color: 'text-lime-400' },
        heatwave: { id: 'heatwave', label: 'HITZEWELLE', icon: '🔥', color: 'text-orange-400' }
    },
    NIGHT_START_MIN: 20 * 60, // 20:00
    NIGHT_END_MIN: 6 * 60,    // 06:00
    STORM_RAD_BASE: 6,

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!Number.isFinite(s.worldMinutes)) s.worldMinutes = 8 * 60; // Start 08:00
        if (!s.weather || typeof s.weather !== 'object') {
            s.weather = { kind: 'clear', turnsLeft: 18 };
        }
        if (!this.KINDS[s.weather.kind]) s.weather.kind = 'clear';
        if (!Number.isFinite(s.weather.turnsLeft)) s.weather.turnsLeft = 12;
        return s.weather;
    },

    getClock: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const raw = (s && Number.isFinite(s.worldMinutes)) ? s.worldMinutes : 480;
        const mins = ((Math.floor(raw) % 1440) + 1440) % 1440;
        const hh = String(Math.floor(mins / 60)).padStart(2, '0');
        const mm = String(mins % 60).padStart(2, '0');
        return { minutes: mins, formatted: `${hh}:${mm}`, phase: mins / 1440 };
    },

    isNight: function(state) {
        const { minutes } = this.getClock(state);
        return minutes >= this.NIGHT_START_MIN || minutes < this.NIGHT_END_MIN;
    },

    getStatus: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const w = (s && s.weather && typeof s.weather === 'object') ? s.weather : null;
        const clock = this.getClock(s);
        const night = this.isNight(s);
        const meta = (w && this.KINDS[w.kind]) || this.KINDS.clear;
        return {
            kind: meta.id,
            label: meta.label,
            icon: meta.icon,
            color: meta.color,
            turnsLeft: (w && Number.isFinite(w.turnsLeft)) ? w.turnsLeft : 0,
            isNight: night,
            timeText: clock.formatted,
            phase: clock.phase
        };
    },

    getTacticalEffects: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const status = this.getStatus(s);
        const nearWater = Boolean(
            s && !(s.dungeonLevel > 0) &&
            typeof window !== 'undefined' && window.TerrainSystem &&
            typeof window.TerrainSystem.hasConductiveWaterNear === 'function' &&
            window.TerrainSystem.hasConductiveWaterNear(s, s.player?.x, s.player?.y, 1)
        );
        const waterBonus = nearWater ? 0.25 : 0;
        const isRadWinter = Boolean(s && s.seasonModifier === 'rad_winter');
        const winterLosMod = isRadWinter ? -1 : 0;
        const winterTag = isRadWinter ? ' · ❄️ Radioaktiver Winter (-1 Sicht, +40% RAD)' : '';

        if (!s || (s.dungeonLevel || 0) > 0 || this._isSheltered(s)) {
            return {
                kind: status.kind,
                losRadiusMod: 0,
                hitMod: 0,
                radCloudDampen: 1,
                enemySightMult: 1,
                flashlightRangeMult: 1,
                nearWater,
                lightningEmpMult: 1,
                label: null
            };
        }
        if (status.kind === 'dust') {
            return {
                kind: 'dust',
                losRadiusMod: -2 + winterLosMod,
                hitMod: -5,
                radCloudDampen: 1,
                enemySightMult: 0.65,
                flashlightRangeMult: 0.68,
                nearWater,
                lightningEmpMult: Number((1 + waterBonus).toFixed(2)),
                label: `Staubwind (-2 Sicht, -5% Treffer, -35% Gegner-Sicht)${winterTag}`
            };
        }
        if (status.kind === 'rain') {
            return {
                kind: 'rain',
                losRadiusMod: -1 + winterLosMod,
                hitMod: 0,
                radCloudDampen: 0.65,
                enemySightMult: 0.85,
                flashlightRangeMult: 0.85,
                nearWater,
                lightningEmpMult: Number((1.35 + waterBonus).toFixed(2)),
                label: (nearWater
                    ? 'Schauer + Wasser (-1 Sicht, -35% RAD-Wolken, +60% EMP/Blitz)'
                    : 'Schauer (-1 Sicht, -35% RAD-Wolken, +35% EMP/Blitz)') + winterTag
            };
        }
        if (status.kind === 'radstorm') {
            return {
                kind: 'radstorm',
                losRadiusMod: -3 + winterLosMod,
                hitMod: -5,
                radCloudDampen: 1,
                enemySightMult: 0.55,
                flashlightRangeMult: 0.58,
                nearWater,
                lightningEmpMult: Number((1.15 + waterBonus).toFixed(2)),
                label: `RAD-Sturm (-3 Sicht, -5% Treffer, -45% Gegner-Sicht)${winterTag}`
            };
        }
        if (status.kind === 'heatwave') {
            return {
                kind: 'heatwave',
                losRadiusMod: -1 + winterLosMod,
                hitMod: -3,
                radCloudDampen: 1,
                enemySightMult: 0.90,
                flashlightRangeMult: 1,
                energyDmgMult: 1.15,
                nearWater,
                lightningEmpMult: Number((1 + waterBonus).toFixed(2)),
                label: `Hitzewelle (-1 Sicht, -3% Treffer, +15% Energie-DMG)${winterTag}`
            };
        }
        return {
            kind: 'clear',
            losRadiusMod: 0 + winterLosMod,
            hitMod: 0,
            radCloudDampen: 1,
            enemySightMult: 1,
            flashlightRangeMult: 1,
            nearWater,
            lightningEmpMult: Number((1 + waterBonus).toFixed(2)),
            label: isRadWinter
                ? (nearWater ? 'Wassernähe (+25% EMP/Blitz) · ❄️ Radioaktiver Winter (-1 Sicht, +40% RAD)' : '❄️ Radioaktiver Winter (-1 Sicht, +40% RAD)')
                : (nearWater ? 'Wassernähe (+25% EMP/Blitz)' : null)
        };
    },

    _isSheltered: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return true;
        if ((s.dungeonLevel || 0) > 0) return true;
        if (s.inCity) return true;
        if (['city', 'clinic', 'shop', 'crafting', 'bounties', 'vault', 'companions', 'townsquare'].includes(s.view)) return true;
        const zone = String(s.zone || '');
        if (zone.includes('Vault') || zone.includes('Rusty') || zone.includes('Arroyo') || zone.includes('Zitadelle') || zone.includes('C.A.M.P')) return true;
        // Aufgeschlagenes Zelt im aktuellen Sektor innerhalb von 2 Feldern schützt
        if (s.camp && s.camp.sector && s.sector && s.player &&
            s.camp.sector.x === s.sector.x && s.camp.sector.y === s.sector.y) {
            const dist = Math.abs(s.player.x - s.camp.x) + Math.abs(s.player.y - s.camp.y);
            if (dist <= 2) return true;
        }
        return false;
    },

    getStormProtection: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { protected: true, reason: 'Unbekannt', reduction: 1 };
        if (this._isSheltered(s)) return { protected: true, reason: 'Unterschlupf (Zelt/Stadt/Vault/Dungeon)', reduction: 1 };
        const eq = s.equip || {};
        if (eq.body && (eq.body.id === 'hazmat_suit' || eq.body.id === 'power_armor' || eq.body.id === 'power_armor_t51')) {
            return { protected: true, reason: eq.body.name || 'Schutzanzug', reduction: 1 };
        }
        const hasMask = eq.head && eq.head.id === 'gas_mask';
        const radResist = (typeof Game !== 'undefined' && typeof Game.equipBonus === 'function')
            ? (Game.equipBonus('RAD_RESIST') + Game.equipBonus('RAD')) : 0;
        if (radResist >= 80) {
            return { protected: true, reason: 'Hoher Strahlenschutz', reduction: 1 };
        }
        if (hasMask && radResist >= 50) {
            return { protected: true, reason: 'Gasmaske + Strahlenschutz', reduction: 0.9 };
        }
        return { protected: false, reason: hasMask ? 'Gasmaske (Teilschutz)' : 'Ungeschützt', reduction: 0 };
    },

    _rollNextWeather: function(biome, state) {
        const r = Math.random();
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (s && s.seasonModifier === 'rad_winter') {
            if (r < 0.38) return { kind: 'radstorm', turnsLeft: 10 + Math.floor(Math.random() * 6) };
            if (r < 0.78) return { kind: 'rain', turnsLeft: 12 + Math.floor(Math.random() * 7) };
            return { kind: 'clear', turnsLeft: 10 + Math.floor(Math.random() * 6) };
        }
        if (biome === 'glassed_crater') {
            if (r < 0.42) return { kind: 'heatwave', turnsLeft: 12 + Math.floor(Math.random() * 8) };
            if (r < 0.68) return { kind: 'radstorm', turnsLeft: 10 + Math.floor(Math.random() * 6) };
            if (r < 0.86) return { kind: 'dust', turnsLeft: 10 + Math.floor(Math.random() * 6) };
            return { kind: 'clear', turnsLeft: 10 + Math.floor(Math.random() * 6) };
        }
        if (biome === 'flooded_valley') {
            if (r < 0.48) return { kind: 'rain', turnsLeft: 12 + Math.floor(Math.random() * 8) };
            if (r < 0.66) return { kind: 'radstorm', turnsLeft: 9 + Math.floor(Math.random() * 5) };
            return { kind: 'clear', turnsLeft: 14 + Math.floor(Math.random() * 8) };
        }
        if (biome === 'desert') {
            if (r < 0.22) return { kind: 'heatwave', turnsLeft: 11 + Math.floor(Math.random() * 7) };
            if (r < 0.42) return { kind: 'radstorm', turnsLeft: 10 + Math.floor(Math.random() * 6) };
            if (r < 0.74) return { kind: 'dust', turnsLeft: 12 + Math.floor(Math.random() * 8) };
            return { kind: 'clear', turnsLeft: 14 + Math.floor(Math.random() * 8) };
        }
        if (biome === 'swamp' || biome === 'jungle') {
            if (r < 0.12) return { kind: 'radstorm', turnsLeft: 9 + Math.floor(Math.random() * 5) };
            if (r < 0.55) return { kind: 'rain', turnsLeft: 12 + Math.floor(Math.random() * 8) };
            return { kind: 'clear', turnsLeft: 14 + Math.floor(Math.random() * 8) };
        }
        if (r < 0.10) return { kind: 'radstorm', turnsLeft: 9 + Math.floor(Math.random() * 5) };
        if (r < 0.30) return { kind: 'dust', turnsLeft: 12 + Math.floor(Math.random() * 7) };
        if (r < 0.48) return { kind: 'rain', turnsLeft: 10 + Math.floor(Math.random() * 6) };
        return { kind: 'clear', turnsLeft: 16 + Math.floor(Math.random() * 10) };
    },

    tickStep: function(state) {
        if (window.CoopWalkActionGuard?.isBlocked()) return null;
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        const w = this.ensureState(s);
        const wasNight = this.isNight(s);
        const nextTotalMins = Number(s.worldMinutes || 0) + 15;
        if (nextTotalMins >= 1440) {
            s.daysSurvived = Math.max(1, Number(s.daysSurvived) || 1) + 1;
        }
        s.worldMinutes = nextTotalMins % 1440;
        const nowNight = this.isNight(s);

        if (wasNight !== nowNight && typeof UI !== 'undefined' && UI.log) {
            UI.log(
                nowNight ? '🌙 Die Nacht bricht herein (+25% XP & KK-Beute, gefährlichere Kreaturen).' : '☀️ Die Sonne geht über dem Ödland auf.',
                nowNight ? 'text-cyan-300 font-bold' : 'text-yellow-300'
            );
        }

        if ((s.dungeonLevel || 0) <= 0) {
            w.turnsLeft -= 1;
            if (w.turnsLeft <= 0) {
                const secKey = s.sector ? `${s.sector.x},${s.sector.y}` : '0,0';
                const biome = (typeof Game !== 'undefined' && Game.worldData && Game.worldData[secKey]?.biome) || 'wasteland';
                const next = this._rollNextWeather(biome, s);
                const prevKind = w.kind;
                w.kind = next.kind;
                w.turnsLeft = next.turnsLeft;
                if (prevKind !== w.kind && typeof UI !== 'undefined' && UI.log) {
                    const info = this.KINDS[w.kind];
                    if (w.kind === 'radstorm') {
                        if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('weather_radstorm');
                        UI.log('☢️ WARNUNG: EIN RAD-STURM ZIEHT AUF! Suche Schutz (Zelt/Stadt/Vault) oder nutze Gasmaske/Bleischutz!', 'text-lime-400 font-bold animate-pulse');
                    } else {
                        if (w.kind === 'rain' && typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('weather_rain');
                        UI.log(`${info.icon} Wetterumschwung: ${info.label}.`, info.color);
                    }
                }
            }

            if (w.kind === 'radstorm') {
                const prot = this.getStormProtection(s);
                if (!prot.protected) {
                    if (typeof Game !== 'undefined' && typeof Game.addRadiation === 'function') {
                        Game.addRadiation(this.STORM_RAD_BASE);
                    }
                    if (!this._stormWarned && typeof UI !== 'undefined' && UI.log) {
                        this._stormWarned = true;
                        UI.log(`☢️ RAD-Sturm trifft dich! (${prot.reason})`, 'text-lime-400 font-bold');
                    }
                } else {
                    this._stormWarned = false;
                }
            } else {
                this._stormWarned = false;
            }
        }
        return this.getStatus(s);
    }
};

