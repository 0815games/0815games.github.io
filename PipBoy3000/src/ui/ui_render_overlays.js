// [2026-02-22 11:45:00] ui_render_overlays.js - Complete File + Ghost Town Psycho Horror

// Event-getriggerter Geisterstadt-Status (ersetzt permanentes 1-Sekunden-Polling)
Object.assign(UI, {
    syncGhostTownState: function() {
        if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && !Game.state.inDialog) {
            let isGhost = false;
            if (Game.state.zone && (Game.state.zone.toLowerCase().includes('ghost') || Game.state.zone.toLowerCase().includes('geister'))) {
                isGhost = true;
            }
            if (!isGhost) {
                try {
                    const t = Game.state.currentMap[Game.state.player.y][Game.state.player.x];
                    if (t === 'G') isGhost = true;
                } catch(e) {}
            }
            if (isGhost) {
                if (!this._ghostTownActive) this.startGhostTownEffects();
            } else {
                if (this._ghostTownActive) this.stopGhostTownEffects();
            }
        } else {
            if (this._ghostTownActive) this.stopGhostTownEffects();
        }
    }
});

Object.assign(UI, {
    
    restoreOverlay: function() {
        let overlay = document.getElementById('ui-dialog-overlay');
        const ziel = document.getElementById('main-content') || document.body;
        if(!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'ui-dialog-overlay';
            overlay.className = "unter-header-fenster bg-black/88 pointer-events-auto";
            overlay.style.display = 'none';
            ziel.appendChild(overlay);
            this.els.dialog = overlay;
        } else if (overlay.parentElement !== ziel) {
            ziel.appendChild(overlay);
            this.els.dialog = overlay;
        }
        
        overlay.onclick = (e) => {
            if(e.target === overlay) {
                e.preventDefault();
                e.stopPropagation();
                UI.leaveDialog();
            }
        };
        delete overlay.dataset.menuSubwindow;

        // Der Touch-Joystick gehörte bisher nur zur gleichnamigen Funktion in
        // ui_render_core.js - und die wird von dieser Fassung überschrieben.
        // Ergebnis: els.joyBase blieb null und der Joystick erschien nie
        // (docs/ANALYSE.md, B2). Hier mit angelegt, damit beide Fassungen
        // denselben Zustand herstellen.
        this.ensureJoystick();
        
        return overlay;
    },

    ensureJoystick: function() {
        if(!document.getElementById('joystick-base')) {
            document.body.insertAdjacentHTML('beforeend', `
                <div id="joystick-base" style="position: absolute; width: 100px; height: 100px; border-radius: 50%; border: 2px solid rgba(57, 255, 20, 0.5); background: rgba(0, 0, 0, 0.2); display: none; pointer-events: none; z-index: 9999;"></div>
                <div id="joystick-stick" style="position: absolute; width: 50px; height: 50px; border-radius: 50%; background: rgba(57, 255, 20, 0.8); display: none; pointer-events: none; z-index: 10000; box-shadow: 0 0 10px #39ff14;"></div>
            `);
        }
        this.els.joyBase = document.getElementById('joystick-base');
        this.els.joyStick = document.getElementById('joystick-stick');
    },

    leaveDialog: function() {
        if (typeof this._cancelVaultCinematic === 'function') this._cancelVaultCinematic();
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.unmountPreview === 'function') {
            window.World3D.unmountPreview();
        }
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.clearEncounterFocus === 'function') {
            window.World3D.clearEncounterFocus();
        }
        if(Game.state) {
            Game.state.inDialog = false;
            delete Game.state._encounterTarget;
        }
        
        if(this._activeEscHandler) {
            document.removeEventListener('keydown', this._activeEscHandler);
            this._activeEscHandler = null;
        }
        
        const overlay = this.els.dialog || document.getElementById('ui-dialog-overlay');
        if(overlay) {
            delete overlay.dataset.menuSubwindow;
            overlay.style.display = 'none';
            overlay.innerHTML = ''; 
        }
        
        if(typeof this.update === 'function') this.update();
        
        if(document.getElementById('inventory-list')) {
            if(typeof UI.renderInventory === 'function') UI.renderInventory();
        }

        // Das Tutorial haengt an diesem Punkt, nicht an einer Uhr: nach dem
        // Schliessen der Permadeath-Warnung ist der Spieler zum ersten Mal
        // wirklich im Spiel. Alles andere waere geraten.
        if (typeof UI !== 'undefined' && UI.tutorialNachWarnung) UI.tutorialNachWarnung();
    },

    _trapEscKey: function() {
        if(this._activeEscHandler) document.removeEventListener('keydown', this._activeEscHandler);
        
        this._activeEscHandler = (e) => {
            if(e.key === "Escape") {
                e.preventDefault();
                e.stopPropagation();
                UI.leaveDialog();
            }
        };
        document.addEventListener('keydown', this._activeEscHandler);
    },

    updateQuestTracker: function() { 
        const el = document.getElementById('hud-mission-tracker');
        if (!el) return;
        const mapView = el.closest ? el.closest('#map-view') : document.getElementById('map-view');
        if (!Game || !Game.state || !Game.state.trackedQuestId || Game.state.view !== 'map' || Game.state.inDialog) {
            el.classList.add('hidden');
            el.textContent = '';
            if (mapView && mapView.classList) mapView.classList.remove('has-mission-tracker');
            return;
        }
        const qId = Game.state.trackedQuestId;
        let qData = null;
        if (Array.isArray(Game.state.activeQuests)) qData = Game.state.activeQuests.find(q => q.id === qId);
        else if (Game.state.activeQuests) qData = Game.state.activeQuests[qId];

        let def = null;
        if (Game.questDefs) {
            if (Array.isArray(Game.questDefs)) def = Game.questDefs.find(d => d.id === qId);
            else def = Game.questDefs[qId];
        }
        if (!qData && !def) {
            el.classList.add('hidden');
            el.textContent = '';
            if (mapView && mapView.classList) mapView.classList.remove('has-mission-tracker');
            return;
        }
        const title = def ? def.title : 'Unbekannt';
        let prog = '';
        let pct = 0;
        let subLine = '';
        if (def && def.type === 'collect_multi') {
            let td = 0;
            const entries = def.reqItems ? Object.entries(def.reqItems) : [];
            const tr = entries.length || 1;
            const pending = [];
            entries.forEach(([id, amt]) => {
                const inInv = (Game.state.inventory || []).filter(i => i.id === id).reduce((s, i) => s + i.count, 0);
                if (inInv >= amt) td++;
                else {
                    const nm = (Game.items && Game.items[id] && Game.items[id].name) || id;
                    pending.push(`${inInv}/${amt} ${nm}`);
                }
            });
            prog = `[${td}/${tr}]`;
            pct = Math.min(100, Math.round((td / tr) * 100));
            if (pending.length) subLine = `▸ ${pending[0]}`;
        } else if (def && def.type === 'multi_trial' && qData && Array.isArray(qData.steps)) {
            const td = qData.steps.filter(s => s.progress >= s.max).length;
            const tot = Math.max(1, qData.steps.length);
            prog = `[${td}/${tot}]`;
            pct = Math.min(100, Math.round((td / tot) * 100));
            const nextStep = qData.steps.find(s => s.progress < s.max);
            if (nextStep) subLine = `▸ ${nextStep.progress}/${nextStep.max} ${nextStep.label}`;
        } else {
            const cur = qData ? (qData.progress || 0) : 0;
            const max = qData ? (qData.max || 1) : 1;
            prog = `[${cur}/${max}]`;
            pct = Math.min(100, Math.round((cur / Math.max(1, max)) * 100));
        }
        if (!subLine && typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function') {
            const navZiel = Navigation.zielAusQuest(qId);
            if (navZiel) subLine = `🧭 Ziel [${navZiel.x}, ${navZiel.y}]`;
        }
        const pinnedIds = Array.isArray(Game.state.pinnedQuestIds) ? Game.state.pinnedQuestIds.filter(id => Array.isArray(Game.state.activeQuests) && Game.state.activeQuests.some(aq => aq && aq.id === id)) : [];
        const hasMulti = pinnedIds.length > 1;
        const safeTitle = String(title).toUpperCase().replace(/[<>&]/g, '');
        const safeSub = String(subLine).replace(/[<>&]/g, '');

        el.innerHTML = `
            <div class="flex items-center justify-between gap-2">
                <span class="truncate font-bold">📌 MISSION: ${safeTitle} ${prog}</span>
                <span class="inline-flex items-center gap-1 shrink-0">
                    ${hasMulti ? `<button type="button" data-pin-cycle onclick="event.stopPropagation(); Game.trackQuest('${qId}', 'cycle');" class="px-1 border border-cyan-600/80 text-cyan-300 hover:bg-cyan-950 text-[11px] leading-tight" title="Nächste angepinnte Mission (${pinnedIds.length})">↻${pinnedIds.length}</button>` : ''}
                    <button type="button" data-pin-unpin onclick="event.stopPropagation(); Game.trackQuest('${qId}');" class="px-1 border border-red-800/80 text-red-400 hover:bg-red-950 text-[11px] leading-tight" title="Pin lösen" aria-label="Mission lösen">✕</button>
                </span>
            </div>
            <div class="w-full h-1 bg-green-950/90 mt-1 overflow-hidden">
                <div class="h-full bg-yellow-400 transition-all duration-300" style="width:${pct}%"></div>
            </div>
            ${safeSub ? `<div class="text-[11px] text-green-300/90 truncate mt-0.5">${safeSub}</div>` : ''}
        `;
        el.classList.remove('hidden');
        if (mapView && mapView.classList) mapView.classList.add('has-mission-tracker');
    },

    showInfoDialog: function(title, htmlContent) {
        if(Game.state) Game.state.inDialog = true;

        const infoOverlay = document.createElement('div');
        infoOverlay.className = "absolute inset-0 z-[90] flex items-center justify-center bg-black/88 p-2 animate-fadeIn pointer-events-auto";
        
        const box = document.createElement('div');
        box.className = "pip-modal-box relative animate-float-in pointer-events-auto mx-4";
        box.onclick = (e) => e.stopPropagation();

        box.innerHTML = `
            <h2 class="pip-title text-2xl mb-3 border-b-2 border-green-700 pb-2">${title}</h2>
            <div class="text-green-300 mb-5 font-mono text-sm max-h-[60vh] overflow-y-auto custom-scroll">${htmlContent}</div>
        `;

        const btn = document.createElement('button');
        btn.type = "button";
        btn.className = "action-button w-full";
        btn.textContent = "VERSTANDEN";
        
        const closeLayer2 = (e) => {
            if(e) { e.preventDefault(); e.stopPropagation(); }
            infoOverlay.remove();
            
            const baseOverlay = document.getElementById('ui-dialog-overlay');
            const isBaseOpen = baseOverlay && baseOverlay.style.display !== 'none';
            
            if(!isBaseOpen) {
                if(Game.state) Game.state.inDialog = false;
            }
        };

        btn.onclick = closeLayer2;
        infoOverlay.onclick = (e) => { if(e.target === infoOverlay) closeLayer2(e); };

        box.appendChild(btn);
        infoOverlay.appendChild(box);
        (document.getElementById('main-content') || document.body).appendChild(infoOverlay);
    },

    showItemConfirm: function(invIndex) {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();
        
        if(!Game.state.inventory || !Game.state.inventory[invIndex]) return;
        const invItem = Game.state.inventory[invIndex];
        const item = Game.items[invItem.id];
        
        if(!item) return;
        if(Game.state) Game.state.inDialog = true;
        
        const box = document.createElement('div');
        box.className = "bg-black border-2 border-green-500 p-4 shadow-[0_0_15px_green] max-w-sm text-center mb-4 w-full pointer-events-auto";
        box.onclick = (e) => e.stopPropagation();

        const isStimpack = (invItem.id && invItem.id.toLowerCase().includes('stimpack')) || (item.name && item.name.toLowerCase().includes('stimpack'));

        if (isStimpack) {
             box.innerHTML = `
                <div id="item-3d-stage" class="hidden w-full h-36 border border-green-700/80 bg-[#020c03] rounded overflow-hidden mb-1"></div>
                <div id="item-2d-fallback" class="flex justify-center mb-3">${UI.itemSymbol(invItem.id, item.type, 'voll')}</div>
                <h2 class="text-2xl font-bold text-green-400 mb-2 border-b border-green-500 pb-2 tracking-wider">${item.name}</h2>
                <div class="text-sm mb-4 bg-green-900/20 p-2 border border-green-900">
                    <div class="flex justify-between"><span class="text-green-300">TP AKTUELL:</span> <span class="text-[#39ff14] font-bold">${Math.floor(Game.state.hp)} / ${Game.state.maxHp}</span></div>
                    <div class="flex justify-between"><span class="text-green-300">VERFÜGBAR:</span> <span class="text-yellow-400 font-bold">${invItem.count} STÜCK</span></div>
                </div>

                <div class="flex flex-col gap-3 w-full">
                    <button id="btn-use-one" class="action-button border-green-500 text-green-400 py-3 font-bold flex justify-between px-4">
                        <span>1x BENUTZEN</span>
                        <span class="text-sm text-green-300">+${item.val} HP</span>
                    </button>
                    <button id="btn-use-max" class="action-button border-yellow-500 text-yellow-400 py-3 font-bold flex justify-between px-4">
                        <span>AUTO-HEAL (MAX)</span>
                        <span class="text-sm text-yellow-300">BIS VOLL</span>
                    </button>
                    <button id="btn-cancel" class="action-button border-green-800 text-green-600 py-2 font-bold mt-2">
                        ABBRUCH
                    </button>
                </div>
            `;
            overlay.appendChild(box);
            if (typeof window.World3D !== 'undefined' && typeof window.World3D.ensureReadyForPreview === 'function') {
                window.World3D.ensureReadyForPreview(
                    document.getElementById('item-3d-stage'),
                    Object.assign({ id: invItem.id }, item),
                    invItem,
                    { fallbackEl: document.getElementById('item-2d-fallback') }
                );
            }
            
            document.getElementById('btn-use-one').onclick = () => { Game.useItem(invIndex, 1); setTimeout(() => UI.leaveDialog(), 50); };
            document.getElementById('btn-use-max').onclick = () => { Game.useItem(invIndex, 'max'); setTimeout(() => UI.leaveDialog(), 50); };
            document.getElementById('btn-cancel').onclick = () => { UI.leaveDialog(); };
            return;
        }

        let statsText = "";
        let displayName = (invItem.props && invItem.props.name) ? invItem.props.name : item.name;
        const upgLvl = Number(invItem.upgradeLevel || (invItem.props && invItem.props.upgradeLevel) || 0);
        const upgSummary = (window.EquipmentUpgrade && upgLvl > 0) ? window.EquipmentUpgrade.getBonusSummary(invItem, upgLvl) : '';

        if (invItem.props && (invItem.props.modDmgMult || invItem.props.upgradeDmgMult || invItem.props.dmgMult)) {
            if (item.type === 'weapon') {
                const base = item.dmg || item.baseDmg || 2;
                const dmgVal = Math.floor(base * (invItem.props.dmgMult || 1) * (invItem.props.modDmgMult || 1) * (invItem.props.upgradeDmgMult || 1));
                const tags = [];
                if (invItem.props.modCount) tags.push(`${invItem.props.modCount} Mod(s)`);
                if (upgLvl > 0) tags.push(`Stufe +${upgLvl}`);
                statsText = `Schaden: ${dmgVal}${tags.length ? ` (${tags.join(', ')})` : ''}`;
            } else if (['head', 'body', 'arms', 'legs', 'feet', 'back'].includes(item.type)) {
                const totalDef = (item.def || 0) + ((invItem.props && invItem.props.modDef) || 0) + ((invItem.props && invItem.props.upgradeDef) || 0);
                statsText = item.type === 'back'
                    ? `Plätze: +${((item.bonus && item.bonus.slots) || 0) + ((invItem.props && invItem.props.bonus && invItem.props.bonus.slots) || 0) + ((invItem.props && invItem.props.upgradeBonus && invItem.props.upgradeBonus.slots) || 0)}${upgSummary ? ` · ${upgSummary}` : ''}`
                    : `DEF: ${totalDef}${upgSummary ? ` · ${upgSummary}` : ''}`;
            }
        } else {
            if(item.raw) statsText = `Roh essbar: +${item.raw.heal} HP, +${item.raw.rad} RAD`;
            else if(item.type === 'consumable') statsText = `Effekt: ${item.effect} (${item.val})`;
            else if(item.type === 'weapon') statsText = `Schaden: ${item.baseDmg}`;
            else if(['head', 'body', 'arms', 'legs', 'feet'].includes(item.type)) statsText = `Schutz: +${item.def || 0} DEF${item.bonus ? ' (' + Object.entries(item.bonus).map(([k, v]) => `${k}+${v}`).join(', ') + ')' : ''}`;
            else if(item.type === 'back') statsText = `Trageplätze: +${(item.bonus && item.bonus.slots) || 0}`;
            else if(item.type === 'weapon_mod') statsText = item.desc || "Waffen-Modifikation";
            else if(item.type === 'armor_mod') statsText = item.desc || "Rüstungs-Modifikation";
            else if(item.type === 'junk' || item.type === 'component' || item.type === 'rare') statsText = item.desc || "Material / Schrott";
            else statsText = item.desc || "Item";
        }
        if (upgLvl > 0 && upgSummary && !statsText.includes(upgSummary)) {
            statsText += ` · Stufe +${upgLvl} (${upgSummary})`;
        }

        // Rohfleisch ist ein Bauteil, aber essbar - sonst waere das neue
        // raw-Feld im Inventar unsichtbar.
        const isUsable = !!item.raw || !['junk', 'component', 'misc', 'rare', 'ammo', 'weapon_mod', 'armor_mod'].includes(item.type);

        // Das Bild ist hier die Hauptsache: der Dialog ist die einzige Ansicht,
        // in der man das Motiv in Ruhe ansieht. 128 px sind die Originalgroesse,
        // also scharf - vorher standen hier 32 px (v14.0.12).
        let compareHtml = '';
        const armorSlotTypes = ['head', 'body', 'arms', 'legs', 'feet'];
        if (Game.state && Game.state.equip) {
            if (item.type === 'weapon') {
                const eqW = Game.state.equip.weapon;
                const newDmg = Math.floor((item.baseDmg || 2) * ((invItem.props && invItem.props.dmgMult) || 1) * ((invItem.props && invItem.props.modDmgMult) || 1) * ((invItem.props && invItem.props.upgradeDmgMult) || 1));
                const curDef = eqW ? (Game.items[eqW.id] || eqW) : null;
                const curDmg = eqW ? Math.floor((curDef.baseDmg || 2) * ((eqW.props && eqW.props.dmgMult) || 1) * ((eqW.props && eqW.props.modDmgMult) || 1) * ((eqW.props && eqW.props.upgradeDmgMult) || 1)) : 2;
                const diff = newDmg - curDmg;
                const cls = diff > 0 ? 'text-[#39ff14]' : (diff < 0 ? 'text-red-400' : 'text-gray-400');
                const arrow = diff > 0 ? '▲' : (diff < 0 ? '▼' : '=');
                compareHtml = `<div class="text-xs font-mono ${cls} mt-1">VERGLEICH VS. AKTIV: ${diff >= 0 ? '+' : ''}${diff} DMG ${arrow}</div>`;
            } else if (armorSlotTypes.includes(item.type)) {
                const eqA = Game.state.equip[item.type];
                const newDef = (item.def || 0) + ((item.bonus && item.bonus.DEF) || 0) + ((invItem.props && invItem.props.modDef) || 0) + ((invItem.props && invItem.props.upgradeDef) || 0);
                const eqDefObj = eqA ? (Game.items[eqA.id] || eqA) : null;
                const curDef = eqDefObj ? ((eqDefObj.def || 0) + ((eqDefObj.bonus && eqDefObj.bonus.DEF) || 0) + ((eqA.props && eqA.props.modDef) || 0) + ((eqA.props && eqA.props.upgradeDef) || 0)) : 0;
                const diff = newDef - curDef;
                const cls = diff > 0 ? 'text-[#39ff14]' : (diff < 0 ? 'text-red-400' : 'text-gray-400');
                const arrow = diff > 0 ? '▲' : (diff < 0 ? '▼' : '=');
                compareHtml = `<div class="text-xs font-mono ${cls} mt-1">VERGLEICH VS. AKTIV: ${diff >= 0 ? '+' : ''}${diff} DEF ${arrow}</div>`;
            } else if (item.type === 'back') {
                const eqB = Game.state.equip.back;
                const newSlots = ((item.bonus && item.bonus.slots) || 0) + ((invItem.props && invItem.props.bonus && invItem.props.bonus.slots) || 0) + ((invItem.props && invItem.props.upgradeBonus && invItem.props.upgradeBonus.slots) || 0);
                const eqBDef = eqB ? (Game.items[eqB.id] || eqB) : null;
                const curSlots = eqBDef ? (((eqBDef.bonus && eqBDef.bonus.slots) || 0) + ((eqB.props && eqB.props.bonus && eqB.props.bonus.slots) || 0) + ((eqB.props && eqB.props.upgradeBonus && eqB.props.upgradeBonus.slots) || 0)) : 0;
                const diff = newSlots - curSlots;
                const cls = diff > 0 ? 'text-[#39ff14]' : (diff < 0 ? 'text-red-400' : 'text-gray-400');
                const arrow = diff > 0 ? '▲' : (diff < 0 ? '▼' : '=');
                compareHtml = `<div class="text-xs font-mono ${cls} mt-1">VERGLEICH VS. AKTIV: ${diff >= 0 ? '+' : ''}${diff} SLOTS ${arrow}</div>`;
            }
        }

        const modHint = item.type === 'weapon_mod'
            ? "AN DER WAFFEN-WERKBANK (STADT -> WERKBANK -> MODDEN) EINBAUBAR."
            : (item.type === 'armor_mod'
                ? "AN DER WERKBANK (STADT -> WERKBANK -> MODDEN) AN RÜSTUNG/RUCKSACK MONTIERBAR."
                : (isUsable ? "GEGENSTAND BENUTZEN ODER WEGWERFEN?" : "NUR ZUM VERKAUFEN, AUFRÜSTEN ODER CRAFTEN GEEIGNET."));

        box.innerHTML = `
            <div id="item-3d-stage" class="hidden w-full h-40 border border-green-700/80 bg-[#020c03] rounded overflow-hidden mb-1"></div>
            <div id="item-2d-fallback" class="flex justify-center mb-3">${UI.itemSymbol(invItem.id, item.type, 'voll')}</div>
            <h2 class="text-2xl font-bold text-green-400 mb-2 tracking-wider">${displayName}</h2>
            <div class="text-sm text-green-200 mb-4 border-t border-b border-green-900 py-2 uppercase">
                TYP: ${item.type.toUpperCase()}<br>WERT: ${item.cost} KK<br><span class="text-yellow-400">${statsText}</span>${compareHtml}
            </div>
            <p class="text-green-300 mb-4 text-sm leading-snug">${modHint}</p>
        `;
        
        const btnContainer = document.createElement('div');
        btnContainer.className = "flex flex-col gap-2 w-full mt-2";
        
        if (isUsable) {
            const btnYes = document.createElement('button');
            btnYes.className = "action-button border-green-500 text-green-400 px-4 py-3 font-bold w-full text-xl";
            btnYes.textContent = "BENUTZEN / AUSRÜSTEN";
            btnYes.onclick = () => { Game.useItem(invIndex); setTimeout(() => UI.leaveDialog(), 50); };
            btnContainer.appendChild(btnYes);
        }

        if (item.type === 'back' && typeof UI.openBackpackManager === 'function') {
            const btnBpSys = document.createElement('button');
            btnBpSys.type = 'button';
            btnBpSys.className = "action-button border-cyan-500 text-cyan-300 px-4 py-2 font-bold w-full text-sm";
            btnBpSys.textContent = "🎒 RUCKSACK-SYSTEM & AUSBAU";
            btnBpSys.onclick = () => { UI.openBackpackManager(); };
            btnContainer.appendChild(btnBpSys);
        }
        
        const row = document.createElement('div');
        row.className = "flex gap-2 w-full";
        
        // Kein 🗑️ mehr: das Inventar ist bildgefuehrt, ein Emoji im Button
        // faellt aus dem Entwurf. Die Farbe (Rot) traegt die Bedeutung.
        const btnTrash = document.createElement('button');
        btnTrash.className = "action-button border-red-500 text-red-400 px-4 py-2 font-bold flex-1 text-base";
        btnTrash.textContent = invItem.count > 1 ? `STAPEL WEGWERFEN (${invItem.count}x)` : "WEGWERFEN";
        btnTrash.onclick = () => { Game.destroyItem(invIndex); setTimeout(() => UI.leaveDialog(), 50); };

        const btnNo = document.createElement('button');
        btnNo.className = "action-button border-green-800 text-green-600 px-4 py-2 font-bold flex-1 text-base";
        btnNo.textContent = "ABBRUCH";
        btnNo.onclick = () => { UI.leaveDialog(); };
        
        row.appendChild(btnTrash);
        row.appendChild(btnNo);
        btnContainer.appendChild(row);
        
        box.appendChild(btnContainer); 
        overlay.appendChild(box);
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.ensureReadyForPreview === 'function') {
            window.World3D.ensureReadyForPreview(
                document.getElementById('item-3d-stage'),
                Object.assign({ id: invItem.id }, item),
                invItem,
                { fallbackEl: document.getElementById('item-2d-fallback') }
            );
        }
    },

    showEquippedDialog: function(slot) {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();
        
        if(Game.state) Game.state.inDialog = true;

        const item = Game.state.equip[slot];
        const name = item.props ? item.props.name : item.name;
        const def = (item.props && item.props.type) ? item.props : ((Game.items && Game.items[item.id]) || {});

        // Die ID kann in alten Spielstaenden fehlen (dort steht die
        // Katalogdefinition im Slot, und die traegt kein id-Feld). Ohne ID
        // zeigte itemSymbol nur das Typ-Emoji. Game.heileAusruestung()
        // repariert den Stand beim Laden; hier wird zusaetzlich ueber den
        // Namen gesucht, falls der Dialog vorher aufgeht.
        let bildId = item.id || null;
        if(!bildId && Game.items) {
            bildId = Object.keys(Game.items).find(k => Game.items[k].name === item.name) || null;
        }

        const box = document.createElement('div');
        box.className = "bg-black border-2 border-yellow-500 p-4 shadow-[0_0_15px_#aa0] max-w-sm text-center mb-4 w-full pointer-events-auto";
        box.onclick = (e) => e.stopPropagation();

        const upgLvl = Number(item.upgradeLevel || (item.props && item.props.upgradeLevel) || 0);
        const upgInfo = (window.EquipmentUpgrade && upgLvl > 0)
            ? `<div class="text-xs font-mono text-cyan-300 mb-3">STUFEN-UPGRADE: +${upgLvl} (${window.EquipmentUpgrade.getBonusSummary(item, upgLvl)})</div>`
            : '';

        // Wie im Item-Dialog: das Bild in Originalgroesse, Buttons ueber
        // .action-button (Schrift und Rahmen kommen aus dem Stylesheet).
        box.innerHTML = `
            <div class="text-xs text-yellow-600 font-bold tracking-widest mb-1">SLOT: ${slot.toUpperCase()}</div>
            <div id="item-3d-stage" class="hidden w-full h-40 border border-yellow-600/70 bg-[#020c03] rounded overflow-hidden mb-1"></div>
            <div id="item-2d-fallback" class="flex justify-center mb-3">${UI.itemSymbol(bildId, def.type || item.type, 'voll')}</div>
            <h2 class="text-2xl font-bold text-yellow-400 mb-2 border-b border-yellow-500 pb-2 tracking-wider">${name}</h2>
            ${upgInfo}
            <div class="flex flex-col gap-2 w-full">
                ${slot === 'back' && typeof UI.openBackpackManager === 'function' ? `<button id="btn-eq-bp-mgr" type="button" class="action-button w-full border-cyan-400 text-cyan-300 py-2.5 font-bold text-base">🎒 RUCKSACK-SYSTEM &amp; AUSBAU</button>` : ''}
                <button id="btn-unequip" class="action-button w-full border-yellow-500 text-yellow-400 py-3 font-bold text-lg">
                    ABLEGEN (INS INVENTAR)
                </button>
                <button id="btn-cancel-eq" class="action-button border-green-800 text-green-600 py-2 font-bold mt-2">
                    ABBRUCH
                </button>
            </div>
        `;
        overlay.appendChild(box);
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.ensureReadyForPreview === 'function') {
            window.World3D.ensureReadyForPreview(
                document.getElementById('item-3d-stage'),
                Object.assign({ id: bildId, type: def.type || item.type || slot, name }, def),
                item,
                { fallbackEl: document.getElementById('item-2d-fallback') }
            );
        }

        const bpBtn = document.getElementById('btn-eq-bp-mgr');
        if (bpBtn) bpBtn.onclick = () => { UI.openBackpackManager(); };
        document.getElementById('btn-unequip').onclick = () => { Game.unequipItem(slot); setTimeout(() => UI.leaveDialog(), 50); };
        document.getElementById('btn-cancel-eq').onclick = () => { UI.leaveDialog(); };
    },

    openBackpackManager: function() {
        if (!Game || !Game.state || !window.BackpackSystem) return;
        if (Game.state) Game.state.inDialog = true;

        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();

        const cap = window.BackpackSystem.getCapacityBreakdown(Game.state);
        const tiers = window.BackpackSystem.getTierStatusList(Game.state);
        const eqBp = Game.state.equip && Game.state.equip.back;
        const eqName = eqBp ? ((eqBp.props && eqBp.props.name) || eqBp.name || (Game.items[eqBp.id]?.name) || eqBp.id) : null;
        const upgLvl = (eqBp && window.EquipmentUpgrade) ? window.EquipmentUpgrade.getLevel(eqBp) : 0;
        const upgMax = window.EquipmentUpgrade ? window.EquipmentUpgrade.MAX_LEVEL : 5;
        const upgCheck = (eqBp && window.EquipmentUpgrade) ? window.EquipmentUpgrade.canAfford(eqBp, Game.state) : { ok: false };
        const eqMods = (eqBp && eqBp.mods) ? Object.values(eqBp.mods).filter(Boolean).map(mId => Game.items[mId]?.name || mId) : [];

        const box = document.createElement('div');
        box.id = 'backpack-manager-modal';
        box.className = 'pip-modal-box max-w-xl w-full max-h-[88vh] flex flex-col gap-2.5 pointer-events-auto mx-2';
        box.onclick = (e) => e.stopPropagation();

        const breakdownChips = [
            `Basis: +${cap.base}`,
            `STR: +${cap.str}`,
            cap.strongBack ? `Starker Rücken: +${cap.strongBack}` : null,
            cap.backpackBase ? `Rucksack: +${cap.backpackBase}` : null,
            cap.backpackUpg ? `Upgrade +${upgLvl}: +${cap.backpackUpg}` : null,
            cap.backpackMods ? `Taschen-Mods: +${cap.backpackMods}` : null,
            cap.armorBonus ? `Rüstung: +${cap.armorBonus}` : null,
            cap.companion ? `Begleiter: +${cap.companion}` : null
        ].filter(Boolean).map(t => `<span class="px-1.5 py-0.5 border border-green-900/80 bg-black/60 text-green-300">${t}</span>`).join('');

        let activeBpHtml = '';
        if (eqBp) {
            let upgActionHtml = '';
            if (upgLvl >= upgMax) {
                upgActionHtml = `<span class="text-xs font-bold text-yellow-300 border border-yellow-600/70 px-2 py-1">★ MAX +${upgMax}</span>`;
            } else if (upgCheck && upgCheck.tier) {
                const reqText = `${upgCheck.tier.caps} KK · ` + Object.entries(upgCheck.tier.req).map(([id, n]) => {
                    const have = (Game.state.inventory || []).reduce((s, it) => s + (it && it.id === id ? (Number(it.count) || 0) : 0), 0);
                    const nm = (Game.items[id] && Game.items[id].name) || id;
                    return `<span class="${have >= n ? 'text-green-300' : 'text-red-400'}">${nm} ${have}/${n}</span>`;
                }).join(', ');
                upgActionHtml = `
                    <div class="flex flex-wrap items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-green-900/60">
                        <div class="text-[11px] font-mono text-green-400">Nächstes Upgrade (+${upgLvl + 1}: +2 Slots, +2 RAD): ${reqText}</div>
                        <button type="button" data-bp-upgrade class="action-button px-3 py-1 text-xs font-bold ${upgCheck.ok ? 'border-yellow-400 text-yellow-300' : 'border-green-900 text-green-700 opacity-60'}" ${upgCheck.ok ? '' : 'disabled'}>⬆️ AUFRÜSTEN +${upgLvl + 1}</button>
                    </div>
                `;
            }
            activeBpHtml = `
                <div class="border border-cyan-600/80 bg-cyan-950/20 p-2.5 flex flex-col gap-1">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            ${UI.itemSymbol(eqBp.id, 'back', 'mittel')}
                            <div class="min-w-0">
                                <div class="text-sm font-bold text-[#39ff14] truncate">${eqName}</div>
                                <div class="text-[11px] font-mono text-cyan-300">Stufe +${upgLvl}/${upgMax} · Mods: ${eqMods.length ? eqMods.join(', ') : 'Keine (Werkbank → Modden)'}</div>
                            </div>
                        </div>
                    </div>
                    ${upgActionHtml}
                </div>
            `;
        } else {
            activeBpHtml = `<div class="border border-yellow-700/70 bg-yellow-950/20 p-2.5 text-xs font-mono text-yellow-300">Kein Rucksack angelegt. Baue unten das Rucksack-Gestell (Tier 0) oder rüste einen Rucksack aus deinem Inventar aus.</div>`;
        }

        const tierRows = tiers.map(t => {
            const reqChips = t.reqList.map(r => `<span class="${r.ok ? 'text-green-300' : 'text-red-400'}">${r.name} ${r.have}/${r.needed}${r.fromEquipped ? ' (angelegt)' : ''}</span>`).join(' · ');
            let actionHtml = '';
            if (t.isEquipped) {
                actionHtml = `<span class="text-[11px] font-bold text-[#39ff14] border border-[#39ff14] px-2 py-0.5 shrink-0">✔ ANGELEGT</span>`;
            } else if (t.inInventory) {
                actionHtml = `<button type="button" data-bp-equip="${t.id}" class="action-button px-2.5 py-1 text-xs border-cyan-400 text-cyan-300 font-bold shrink-0">AUSRÜSTEN</button>`;
            } else if (t.canBuild) {
                actionHtml = `<button type="button" data-bp-evolve="${t.recipeId}" class="action-button px-2.5 py-1 text-xs border-[#39ff14] text-[#39ff14] font-bold shrink-0">${t.fromId ? 'AUSBAUEN' : 'BAUEN'}</button>`;
            } else {
                actionHtml = `<span class="text-[10px] font-mono text-green-700 border border-green-900/60 px-2 py-0.5 shrink-0">${t.hasLvl ? 'MATERIAL FEHLT' : `AB LVL ${t.reqLvl}`}</span>`;
            }
            return `
                <div data-bp-preview="${t.id}" class="border ${t.isEquipped ? 'border-[#39ff14] bg-green-950/30' : (t.canBuild ? 'border-cyan-600/80 bg-black/70' : 'border-green-900/60 bg-black/45 opacity-85')} p-2 flex flex-col gap-1">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            ${UI.itemSymbol(t.id, 'back', 'klein')}
                            <div class="min-w-0">
                                <div class="text-xs font-bold text-yellow-300 truncate">T${t.tier} (${t.branch}) · ${t.name} <span class="text-[#39ff14]">(+${t.slots} Plätze)</span></div>
                                <div class="text-[10px] text-green-500 truncate">${t.desc}</div>
                            </div>
                        </div>
                        ${actionHtml}
                    </div>
                    <div class="text-[10px] font-mono border-t border-green-900/50 pt-1 text-green-400">
                        Lvl ${t.reqLvl} · Rezept: ${reqChips}
                    </div>
                </div>
            `;
        }).join('');

        const bp3dOn = Boolean(typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled && window.World3D.isEnabled());
        box.innerHTML = `
            <div class="flex items-center justify-between border-b border-green-800 pb-2">
                <div>
                    <div class="text-[10px] tracking-[0.25em] text-cyan-400 uppercase">Tragekapazität &amp; Evolution</div>
                    <h2 class="text-xl font-bold text-[#39ff14] tracking-wider leading-none">🎒 RUCKSACK-SYSTEM (${cap.used}/${cap.total} PLÄTZE)</h2>
                </div>
                <button type="button" onclick="UI.leaveDialog()" class="action-button pip-header-btn border-red-700 text-red-400" aria-label="Rucksack-System schließen">✕</button>
            </div>
            ${bp3dOn ? `
            <div class="border border-green-700/80 bg-[#020c03] rounded p-2 flex items-center gap-3 shrink-0">
                <div id="backpack-3d-stage" class="w-24 h-20 shrink-0 border border-green-800/80 bg-black rounded overflow-hidden"></div>
                <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">🔮 3D-RUCKSACK-SCANNER</div>
                    <div id="backpack-3d-label" class="text-base font-vt323 font-bold text-[#39ff14] truncate">${eqName || tiers[0]?.name || 'Rucksack-Gestell'}</div>
                    <div id="backpack-3d-sub" class="text-[11px] font-mono text-green-400/85 truncate">Überfahre eine Ausbaustufe für 3D-Vergleich</div>
                </div>
            </div>` : ''}
            <div class="flex flex-wrap gap-1 text-[10px] font-mono">${breakdownChips}</div>
            ${activeBpHtml}
            <div class="text-[10px] font-mono text-cyan-300/90">💡 Direkter Ausbau übernimmt +1..+5 Upgrades und eingebaute Mods automatisch vom angelegten Rucksack!</div>
            <div class="flex-1 overflow-y-auto custom-scroll flex flex-col gap-1.5 pr-1 min-h-0">
                ${tierRows}
            </div>
            <button type="button" onclick="UI.leaveDialog()" class="action-button w-full border-green-700 text-green-400 py-1.5 text-sm shrink-0">SCHLIESSEN (ESC)</button>
        `;

        overlay.appendChild(box);

        if (bp3dOn && typeof window.World3D.ensureReadyForPreview === 'function') {
            const bpStage = document.getElementById('backpack-3d-stage');
            const bpLabel = document.getElementById('backpack-3d-label');
            const bpSub = document.getElementById('backpack-3d-sub');
            const showBp3d = (bpId, invObj = null, tierMeta = null) => {
                if (!bpStage || !bpId) return;
                const def = (Game.items && Game.items[bpId]) || { id: bpId, type: 'back', name: tierMeta?.name || bpId };
                if (bpLabel) bpLabel.textContent = (invObj?.props?.name) || def.name || bpId;
                if (bpSub) bpSub.textContent = tierMeta ? `Tier ${tierMeta.tier} (${tierMeta.branch}) · +${tierMeta.slots} Plätze` : `Angelegter Rucksack (+${upgLvl})`;
                window.World3D.ensureReadyForPreview(bpStage, { ...def, id: bpId, type: 'back' }, invObj);
            };
            if (eqBp && eqBp.id) {
                showBp3d(eqBp.id, eqBp, tiers.find(t => t.id === eqBp.id) || null);
            } else if (tiers[0]) {
                showBp3d(tiers[0].id, null, tiers[0]);
            }
            box.querySelectorAll('[data-bp-preview]').forEach(row => {
                const bpId = row.getAttribute('data-bp-preview');
                const tMeta = tiers.find(t => t.id === bpId);
                row.addEventListener('mouseenter', () => {
                    showBp3d(bpId, eqBp && eqBp.id === bpId ? eqBp : null, tMeta);
                });
            });
        }

        const upgBtn = box.querySelector('[data-bp-upgrade]');
        if (upgBtn) {
            upgBtn.onclick = () => {
                if (window.EquipmentUpgrade && window.EquipmentUpgrade.upgrade('equip', 'back')) {
                    UI.openBackpackManager();
                }
            };
        }
        box.querySelectorAll('[data-bp-evolve]').forEach(btn => {
            btn.onclick = () => {
                const rId = btn.getAttribute('data-bp-evolve');
                if (window.BackpackSystem.evolveEquipped(rId)) {
                    UI.openBackpackManager();
                }
            };
        });
        box.querySelectorAll('[data-bp-equip]').forEach(btn => {
            btn.onclick = () => {
                const bpId = btn.getAttribute('data-bp-equip');
                const idx = (Game.state.inventory || []).findIndex(it => it && it.id === bpId);
                if (idx !== -1 && typeof Game.useItem === 'function') {
                    Game.useItem(idx);
                    UI.openBackpackManager();
                }
            };
        });
    },

    showQuestComplete: function(questDef) {
        if (!questDef) return;
        if (typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('questBanners')) return;
        const qid = questDef.id || questDef.title || '';
        const now = Date.now();
        if (!this._shownQuestBanners) this._shownQuestBanners = new Map();
        const lastShown = this._shownQuestBanners.get(qid);
        if (lastShown && (now - lastShown) < 4000) return;

        let container = document.getElementById('hud-quest-overlay');
        if(!container) {
             const main = document.getElementById('main-content');
             const view = main || document.getElementById('game-screen');
             if(!view) return;
             container = document.createElement('div');
             container.id = 'hud-quest-overlay';
             container.className = main
                 ? "absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-[1200] w-[calc(100%-1.5rem)] max-w-sm"
                 : "fixed top-32 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-[4600] w-[calc(100%-1.5rem)] max-w-sm";
             view.appendChild(container);
        }

        if (qid && container.querySelector(`[data-quest-complete="${qid}"]`)) return;
        if (qid) this._shownQuestBanners.set(qid, now);
        if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('quest');

        const msg = document.createElement('div');
        if (qid) msg.setAttribute('data-quest-complete', qid);
        msg.className = "w-full bg-black/95 border-2 border-yellow-400 p-4 shadow-[0_0_30px_rgba(255,215,0,0.6)] mb-4 text-center transform transition-all duration-700 scale-0 opacity-0";
        
        let rewardItems = "";
        if(questDef.reward?.uniqueItem) {
            rewardItems += `<div class="text-amber-300 font-bold">🌟 UNIKAT: ${Game.items[questDef.reward.uniqueItem]?.name || questDef.reward.uniqueItem}</div>`;
        }
        if(questDef.reward?.items) {
            rewardItems += questDef.reward.items.map(it => `<div>📦 ${it.c || 1}x ${Game.items[it.id]?.name || it.id}</div>`).join("");
        }

        msg.innerHTML = `
            <div class="text-yellow-500 font-bold tracking-[0.2em] text-[10px] mb-1 animate-pulse">QUEST ERFÜLLT</div>
            <div class="text-2xl font-bold text-[#39ff14] mb-3 uppercase tracking-tighter shadow-black text-shadow-lg">${questDef.title}</div>
            <div class="flex flex-col gap-1 py-2 border-t border-yellow-900/50 bg-yellow-900/10 font-mono text-xs">
                ${questDef.reward?.xp ? `<div class="text-cyan-400">⚡ +${questDef.reward.xp} XP</div>` : ""}
                ${questDef.reward?.caps ? `<div class="text-yellow-400">💰 +${questDef.reward.caps} KK</div>` : ""}
                ${rewardItems}
            </div>
            <div class="absolute -inset-1 bg-yellow-400/5 animate-ping rounded-lg pointer-events-none"></div>
        `;

        container.appendChild(msg);

        requestAnimationFrame(() => {
            msg.classList.remove('scale-0', 'opacity-0');
            msg.classList.add('scale-100', 'opacity-100');
        });

        setTimeout(() => {
            msg.classList.add('translate-y-[-20px]', 'opacity-0', 'scale-90');
            setTimeout(() => msg.remove(), 700);
        }, 4500);
    },

    showLevelUp: function(info) {
        const data = (typeof info === 'number')
            ? { lvl: info, levelsGained: 1, statPointsGained: 1, perkPointsGained: (info % 3 === 0 ? 1 : 0) }
            : (info || {});
        const lvl = Number(data.lvl || (typeof Game !== 'undefined' && Game.state ? Game.state.lvl : 2)) || 2;
        const levelsGained = Math.max(1, Number(data.levelsGained || 1));
        const statPts = Math.max(1, Number(data.statPointsGained || levelsGained));
        const perkPts = Math.max(0, Number(data.perkPointsGained || 0));
        const maxHp = Number(data.maxHp || (typeof Game !== 'undefined' && Game.state ? Game.state.maxHp : 0)) || 0;

        // Während eines noch laufenden Kampf-Übergangs oder Minispiels kurz vormerken,
        // damit das Banner prunkvoll mittig auf der Karte erscheint.
        const currentView = (typeof Game !== 'undefined' && Game.state) ? Game.state.view : null;
        if (currentView === 'combat') {
            const prev = this._pendingLevelUp;
            this._pendingLevelUp = prev ? {
                lvl,
                levelsGained: prev.levelsGained + levelsGained,
                statPointsGained: prev.statPointsGained + statPts,
                perkPointsGained: prev.perkPointsGained + perkPts,
                maxHp
            } : { lvl, levelsGained, statPointsGained: statPts, perkPointsGained: perkPts, maxHp };
            if (this._pendingLevelUpFallback) clearTimeout(this._pendingLevelUpFallback);
            this._pendingLevelUpFallback = setTimeout(() => {
                this._pendingLevelUpFallback = null;
                if (this._pendingLevelUp && typeof this.flushPendingLevelUp === 'function') {
                    this.flushPendingLevelUp();
                }
            }, 2200);
            return;
        }

        const main = document.getElementById('main-content');
        const view = main || document.getElementById('game-screen') || document.body;
        if (!view) return;

        let container = document.getElementById('hud-levelup-overlay');
        if (!container) {
            container = document.createElement('div');
            container.id = 'hud-levelup-overlay';
            container.className = main
                ? "absolute inset-0 flex items-center justify-center p-4 pointer-events-none z-[1250]"
                : "fixed inset-0 flex items-center justify-center p-4 pointer-events-none z-[4650]";
            view.appendChild(container);
        }

        if (this._levelUpDismissTimer) {
            clearTimeout(this._levelUpDismissTimer);
            this._levelUpDismissTimer = null;
        }
        container.innerHTML = '';

        const animOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
        const card = document.createElement('div');
        card.setAttribute('data-levelup-banner', String(lvl));
        card.className = "levelup-banner-card relative overflow-hidden w-full max-w-sm bg-black/95 border-2 border-yellow-400 p-5 text-center transition-all duration-500";
        card.innerHTML = `
            <div class="levelup-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-yellow-300/25 to-transparent"></div>
            <div class="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-yellow-300 pointer-events-none"></div>
            <div class="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-yellow-300 pointer-events-none"></div>
            <div class="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-yellow-300 pointer-events-none"></div>
            <div class="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-yellow-300 pointer-events-none"></div>
            <div class="text-yellow-500 font-bold tracking-[0.28em] text-[10px] uppercase mb-1 ${animOn ? 'animate-pulse' : ''}">★ VAULT-TEC BEFÖRDERUNG ★</div>
            <div class="text-3xl sm:text-4xl font-bold text-yellow-300 tracking-[0.18em] uppercase drop-shadow-[0_0_14px_rgba(250,204,21,0.85)]">LEVEL UP!</div>
            <div class="text-2xl font-bold text-[#39ff14] tracking-widest mt-1 mb-2.5 drop-shadow-[0_0_10px_rgba(57,255,20,0.7)]">STUFE ${lvl} ERREICHT</div>
            <div id="levelup-3d-stage" class="hidden w-full h-28 mb-2.5 border border-yellow-600/70 bg-black/90 rounded overflow-hidden"></div>
            <div class="flex flex-col gap-1.5 py-2.5 px-3 border-y border-yellow-700/60 bg-yellow-950/20 font-mono text-xs">
                <div class="text-yellow-300 font-bold">✨ +${statPts} S.P.E.C.I.A.L.-PUNKT${statPts > 1 ? 'E' : ''}</div>
                ${perkPts > 0 ? `<div class="text-cyan-300 font-bold">🌟 +${perkPts} PERK-PUNKT${perkPts > 1 ? 'E' : ''} FREIGESCHALTET!</div>` : ''}
                ${maxHp > 0 ? `<div class="text-[#39ff14]">❤️ TP VOLL AUFGEFÜLLT (${Math.round(maxHp)} TP)</div>` : ''}
            </div>
            <div class="text-[10px] font-mono text-yellow-400/80 uppercase tracking-wider mt-2.5">Tippe oben auf deinen Namen zum Verteilen</div>
        `;
        container.appendChild(card);

        const lvlStage = card.querySelector('#levelup-3d-stage');
        if (lvlStage && typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForScene === 'function') {
            lvlStage.classList.remove('hidden');
            window.World3D.ensureReadyForScene(lvlStage, { kind: 'char', subView: 'levelup' }, (typeof Game !== 'undefined' && Game.state) ? Game.state : null);
        }

        this._levelUpDismissTimer = setTimeout(() => {
            card.classList.add('opacity-0', 'scale-95', '-translate-y-2');
            setTimeout(() => {
                if (lvlStage && !lvlStage.classList.contains('hidden') && typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountScene === 'function') {
                    window.World3D.unmountScene(lvlStage);
                }
                if (card.parentElement) card.remove();
                if (container && container.childElementCount === 0) container.remove();
            }, 500);
        }, 4800);
    },

    flushPendingLevelUp: function() {
        if (!this._pendingLevelUp) return;
        if (this._pendingLevelUpFallback) {
            clearTimeout(this._pendingLevelUpFallback);
            this._pendingLevelUpFallback = null;
        }
        const pending = this._pendingLevelUp;
        this._pendingLevelUp = null;
        if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'combat') {
            this._pendingLevelUp = pending;
            return;
        }
        this.showLevelUp(pending);
    },

    showHighscoreBoard: async function() {
        if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
            if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
            return;
        }
        if (typeof this.schliesseMenueUndUnterfenster === 'function') {
            this.schliesseMenueUndUnterfenster('ui-dialog-overlay');
        }
        const overlay = this.restoreOverlay();
        overlay.dataset.menuSubwindow = '1';
        overlay.style.display = 'flex';
        if(Game.state) Game.state.inDialog = true;
        this._trapEscKey();

        overlay.innerHTML = `
            <div class="pip-modal-box flex flex-col items-center justify-center pointer-events-auto mx-4" onclick="event.stopPropagation()">
                <div class="text-[#39ff14] animate-pulse text-2xl mb-6">EMPFANGE DATEN...</div>
                <button type="button" class="action-button border-red-500 text-red-400 w-full" onclick="UI.leaveDialog()">ABBRECHEN</button>
            </div>`;

        try {
            const scores = await Network.getHighscores();
            if(!scores) throw new Error("Keine Daten empfangen.");

            scores.sort((a,b) => b.lvl - a.lvl || b.xp - a.xp);

            const box = document.createElement('div');
            box.className = "pip-modal-box max-w-2xl h-full max-h-full flex flex-col relative pointer-events-auto p-4";
            box.onclick = (e) => e.stopPropagation();

            const closeBtn = document.createElement('button');
            closeBtn.type = "button";
            closeBtn.className = "action-button w-full mt-3 shrink-0";
            closeBtn.textContent = "SCHLIESSEN (ESC)";
            closeBtn.onclick = function() { UI.leaveDialog(); }; 

            const totalLegends = scores.length;
            const fallenCount = scores.filter(s => s && s.status === 'dead').length;
            const maxLvl = scores.reduce((mx, s) => Math.max(mx, Number((s && s.lvl) || 0)), 0);
            const totalBosses = scores.reduce((sum, s) => sum + Number((s && s.bossesKilled) || 0), 0);
            
            box.innerHTML = `
                <div class="pip-header">
                    <h2 class="pip-title">VAULT LEGENDS · RUHMESHALLE</h2>
                </div>
                <div id="vault-legends-summary" class="grid grid-cols-4 gap-1.5 text-center text-[11px] font-mono border border-green-900/70 bg-green-950/20 p-1.5 mb-2 shrink-0">
                    <div><div class="text-green-600 text-[9px]">LEGENDEN</div><div class="text-[#39ff14] font-bold">${totalLegends}</div></div>
                    <div><div class="text-green-600 text-[9px]">GEFALLEN</div><div class="text-red-400 font-bold">${fallenCount}</div></div>
                    <div><div class="text-green-600 text-[9px]">MAX LVL</div><div class="text-yellow-300 font-bold">${maxLvl}</div></div>
                    <div><div class="text-green-600 text-[9px]">BOSSE</div><div class="text-amber-300 font-bold">${totalBosses}</div></div>
                </div>
                <div id="vault-legends-filters" class="flex gap-1.5 mb-2 shrink-0 text-[11px] font-mono">
                    <button type="button" data-legend-filter="all" class="legend-filter-btn flex-1 border border-[#39ff14] bg-green-950/40 text-[#39ff14] font-bold py-1">ALLE (${totalLegends})</button>
                    <button type="button" data-legend-filter="alive" class="legend-filter-btn flex-1 border border-green-900 text-green-400 py-1">🟢 LEBEND (${totalLegends - fallenCount})</button>
                    <button type="button" data-legend-filter="dead" class="legend-filter-btn flex-1 border border-green-900 text-red-400 py-1">💀 GEFALLEN (${fallenCount})</button>
                </div>
                <div class="flex justify-between mb-2 text-xs text-green-400 uppercase font-bold px-2 shrink-0">
                    <span class="w-7">#</span>
                    <span class="flex-1 cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('name')">NAME</span>
                    <span class="w-12 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('lvl')">LVL</span>
                    <span class="w-14 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('kills')">KILLS</span>
                    <span class="w-14 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('bosses')">BOSSE</span>
                    <span class="w-20 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('xp')">EXP</span>
                </div>
                <div id="highscore-list" class="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-0 border-b border-green-900/50 mb-2"></div>
            `;
            box.appendChild(closeBtn);

            const listContainer = box.querySelector('#highscore-list');
            if(listContainer) listContainer.dataset.rawScores = JSON.stringify(scores);
            let activeSort = 'lvl';
            let activeFilter = 'all';
            
            this.renderHighscoreList = (sortBy) => {
                if (sortBy) activeSort = sortBy;
                const container = document.getElementById('highscore-list');
                if(!container) return;
                let data = JSON.parse(container.dataset.rawScores || '[]');
                if (activeFilter === 'alive') data = data.filter(e => e && e.status !== 'dead');
                else if (activeFilter === 'dead') data = data.filter(e => e && e.status === 'dead');
                
                if(activeSort === 'name') data.sort((a,b) => String(a.name || '').localeCompare(String(b.name || '')));
                else if(activeSort === 'lvl') data.sort((a,b) => (b.lvl || 0) - (a.lvl || 0) || (b.xp || 0) - (a.xp || 0));
                else if(activeSort === 'kills') data.sort((a,b) => (b.kills || 0) - (a.kills || 0) || (b.lvl || 0) - (a.lvl || 0));
                else if(activeSort === 'bosses') data.sort((a,b) => (b.bossesKilled || 0) - (a.bossesKilled || 0) || (b.lvl || 0) - (a.lvl || 0));
                else if(activeSort === 'xp') data.sort((a,b) => (b.xp || 0) - (a.xp || 0));

                container.innerHTML = '';
                if (data.length === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'text-green-700 text-sm font-mono py-4 text-center';
                    empty.textContent = 'Keine Einträge für diesen Filter.';
                    container.appendChild(empty);
                    return;
                }
                data.forEach((entry, idx) => {
                    const isDead = entry.status === 'dead';
                    const isTop3 = idx < 3 && activeFilter === 'all';
                    
                    let rowClass = "py-2 border-b border-green-900/30 ";
                    if(isTop3) rowClass += "text-yellow-400 font-bold bg-yellow-900/10 ";
                    else if(isDead) rowClass += "text-gray-400 italic ";
                    else rowClass += "text-green-400 ";

                    const icon = isDead ? '💀' : (isTop3 ? '🏆' : '🟢');
                    const row = document.createElement('div');
                    row.className = rowClass;

                    const topLine = document.createElement('div');
                    topLine.className = 'flex justify-between items-center text-base px-1';

                    const rankSpan = document.createElement('span');
                    rankSpan.className = 'w-7 opacity-50';
                    rankSpan.textContent = String(idx + 1);

                    const nameSpan = document.createElement('span');
                    nameSpan.className = 'flex-1 truncate pr-2';
                    nameSpan.textContent = `${icon} ${entry.name || 'Unknown'}`;

                    const lvlSpan = document.createElement('span');
                    lvlSpan.className = 'w-12 text-right';
                    lvlSpan.textContent = String(entry.lvl || 1);

                    const killsSpan = document.createElement('span');
                    killsSpan.className = 'w-14 text-right';
                    killsSpan.textContent = String(entry.kills || 0);

                    const bossesSpan = document.createElement('span');
                    bossesSpan.className = 'w-14 text-right text-red-300';
                    bossesSpan.textContent = String(entry.bossesKilled || 0);

                    const xpSpan = document.createElement('span');
                    xpSpan.className = 'w-20 text-right font-mono text-sm opacity-80';
                    xpSpan.textContent = String(entry.xp || 0);

                    topLine.append(rankSpan, nameSpan, lvlSpan, killsSpan, bossesSpan, xpSpan);
                    row.appendChild(topLine);

                    const metaBits = [];
                    if (entry.hardcoreMode) metaBits.push('💀 HARTER MODUS');
                    if (entry.seal) metaBits.push(String(entry.seal));
                    if (Number.isFinite(entry.badgesCount)) metaBits.push(`Abzeichen ${entry.badgesCount}/${entry.badgesTotal || 12}`);
                    if (Number(entry.dungeonsCleared) > 0) metaBits.push(`Dungeons ${entry.dungeonsCleared}`);
                    if (isDead && entry.deathCause) metaBits.push(`Ursache: ${entry.deathCause}`);
                    if (metaBits.length > 0) {
                        const subLine = document.createElement('div');
                        subLine.className = `text-[10px] font-mono pl-8 pr-2 truncate ${isDead ? 'text-red-400/85' : 'text-green-500/80'}`;
                        subLine.textContent = metaBits.join(' · ');
                        row.appendChild(subLine);
                    }

                    container.appendChild(row);
                });
            };

            box.querySelectorAll('.legend-filter-btn').forEach(btn => {
                btn.onclick = () => {
                    activeFilter = btn.dataset.legendFilter || 'all';
                    box.querySelectorAll('.legend-filter-btn').forEach(b => {
                        const active = (b.dataset.legendFilter || 'all') === activeFilter;
                        b.className = active
                            ? 'legend-filter-btn flex-1 border border-[#39ff14] bg-green-950/40 text-[#39ff14] font-bold py-1'
                            : 'legend-filter-btn flex-1 border border-green-900 text-green-400 py-1';
                    });
                    this.renderHighscoreList();
                };
            });

            overlay.innerHTML = '';
            overlay.appendChild(box);
            this.renderHighscoreList('lvl');

        } catch(e) {
            let msg = e.message;
            if(msg && msg.toLowerCase().includes("permission_denied")) {
                msg = "ZUGRIFF VERWEIGERT: FIREBASE REGELN BLOCKIEREN 'leaderboard'.";
            }
            overlay.innerHTML = `
                <div class="border-2 border-red-500 bg-black p-6 text-center shadow-[0_0_20px_red] pointer-events-auto" onclick="event.stopPropagation()">
                    <div class="text-red-500 font-bold text-2xl mb-4 tracking-widest">NETZWERK FEHLER</div>
                    <div class="text-green-400 font-mono mb-6">${msg}</div>
                    <button class="action-button w-full border-red-500 text-red-500" onclick="UI.leaveDialog()">SCHLIESSEN</button>
                </div>
            `;
        }
    },

    showWaterSource: function(x, y, type) {
        const state = Game.state;
        if(!state || state.inDialog || state.view !== 'map' || state.dungeonLevel) return;
        const name = type === 'b' ? 'BRUNNEN' : 'PFÜTZE';
        const dosis = type === 'b' ? 5 : 10;
        const sx = state.sector.x, sy = state.sector.y;
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        state.inDialog = true;
        this._trapEscKey();
        const box = document.createElement('div');
        box.className = 'bg-black border-2 border-green-500 p-5 max-w-sm text-center pointer-events-auto';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `<h2 class="text-3xl text-green-400 font-bold">${name}</h2>
            <div id="poi-water-3d-stage" class="hidden w-full h-28 border border-cyan-700/80 bg-[#020a0d] rounded overflow-hidden my-2"></div>
            <p class="text-green-200 my-3">Trinken heilt bis zu 20 TP. Das Wasser ist verstrahlt: +${dosis} RAD pro Schluck (Schutz kann die Dosis senken).</p>
            <div class="flex gap-3 justify-center"><button type="button" data-drink class="action-button">TRINKEN</button><button type="button" data-cancel class="action-button">ABBRECHEN</button></div>`;
        overlay.appendChild(box);
        const wStage = box.querySelector('#poi-water-3d-stage');
        if (wStage && typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function') {
            wStage.classList.remove('hidden');
            window.World3D.ensureReadyForPreview(wStage, { __worldPoi: true, id: 'poi_water', poiKind: 'water' }, null);
        }
        box.querySelector('[data-cancel]').onclick = () => this.leaveDialog();
        box.querySelector('[data-drink]').onclick = () => {
            // Ein alter Dialog darf nie auf einen anderen Spielstand/Sektor wirken.
            if(Game.state !== state || !state.inDialog || state.view !== 'map' || state.dungeonLevel || state.sector.x !== sx || state.sector.y !== sy ||
                !state.currentMap[y] || state.currentMap[y][x] !== type ||
                Math.abs(state.player.x-x) + Math.abs(state.player.y-y) !== 1) { this.leaveDialog(); return; }
            this.leaveDialog();
            Game.trinkWasser(type);
        };
    },

    showDungeonWarning: function(callback, dungeonType = 'cave') {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();

        if(Game.state) Game.state.inDialog = true;
        
        const info = {
            market: {
                title: 'SUPER-DUPER-MART',
                img: 'assets/dungeon-supermarket.jpg',
                desc: 'Enge Regalreihen voller Raider, Ghule & Plünder-Truhen. Kein Zelt möglich!'
            },
            tower: {
                title: 'FUNKTURM-LABYRINTH',
                img: 'assets/dungeon-tower.jpg',
                desc: 'Dunkles Wartungs-Labyrinth mit Sackgassen, Truhen & Mutanten. Kein Zelt möglich!'
            },
            military: {
                title: 'MILITÄRBUNKER',
                img: 'assets/dungeon-bunker.jpg',
                desc: 'Schwer bewachte Waffenkammern auf 3 Ebenen. Kein Zelt möglich!'
            },
            raider: {
                title: 'RAIDER-LAGER',
                img: 'assets/dungeon-raider.jpg',
                desc: 'Verwinkelte Barrikaden & Hinterhalte. Kein Zelt möglich!'
            },
            cave: {
                title: 'VERSTRAHLTE HÖHLE',
                img: 'assets/dungeon-cave.jpg',
                desc: 'Dunkle Felstunnel voller Skorpione & Mirelurks. Kein Zelt möglich!'
            }
        }[dungeonType] || {
            title: 'GEFAHRENZONE',
            img: 'assets/dungeon-bunker.jpg',
            desc: 'HOHE GEFAHR! Kämpfe dich bis Ebene 3 vor. Kein Zelt möglich!'
        };

        const box = document.createElement('div');
        box.className = "bg-black border-2 border-red-600 p-4 shadow-[0_0_25px_rgba(220,38,38,0.55)] max-w-md w-full max-h-[90dvh] overflow-y-auto text-center mb-4 pointer-events-auto mx-4";
        box.onclick = (e) => e.stopPropagation();

        box.innerHTML = `
            <div id="dungeon-3d-stage" class="hidden w-full aspect-[16/9] border border-red-700/80 bg-[#020803] rounded overflow-hidden mb-3"></div>
            <div id="dungeon-2d-banner" class="w-full aspect-[16/9] overflow-hidden mb-3 bg-black">
                <img src="${info.img}" alt="${info.title}" class="w-full h-full object-cover artwork-soft-banner">
            </div>
            <h2 class="text-2xl font-bold text-red-500 mb-1 tracking-widest">⚠️ ${info.title} ⚠️</h2>
            <p class="text-green-300/90 text-sm mb-3 leading-snug">${info.desc}</p>
        `;
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function') {
            const stage3d = box.querySelector('#dungeon-3d-stage');
            const banner2d = box.querySelector('#dungeon-2d-banner');
            if (stage3d) {
                stage3d.classList.remove('hidden');
                if (banner2d) banner2d.classList.add('hidden');
                window.World3D.ensureReadyForPreview(stage3d, { __dungeonPortal: true, id: `dungeon_${dungeonType}`, dungeonType }, null);
            }
        }

        let selectedTier = 1;
        const supportsTier = dungeonType === 'military' || dungeonType === 'tower';
        const unlocked = (window.DungeonTiers && typeof window.DungeonTiers.isUnlocked === 'function')
            ? window.DungeonTiers.isUnlocked(Game.state)
            : (Array.isArray(Game.state?.completedQuests) && (Game.state.completedQuests.includes('q_wasteland_legend') || Game.state.completedQuests.includes('q_apex_predator')));
        if (supportsTier) {
            const tierWrap = document.createElement('div');
            tierWrap.id = 'dungeon-tier-selector';
            tierWrap.className = 'mb-3 text-left border border-amber-700/70 bg-amber-950/20 p-2';
            const tierTitle = document.createElement('div');
            tierTitle.className = 'text-[10px] font-mono text-amber-300 uppercase tracking-wider mb-1.5';
            tierTitle.textContent = unlocked
                ? '☠️ GEFAHRENSTUFE WÄHLEN (ENDGAME FREIGESCHALTET):'
                : '🔒 GEFAHRENSTUFE II–III (EBENE 4–5):';
            tierWrap.appendChild(tierTitle);

            const tierGrid = document.createElement('div');
            tierGrid.className = 'grid grid-cols-3 gap-1.5';
            const tiers = [
                { id: 1, label: 'STUFE I', sub: 'Ebene 3' },
                { id: 2, label: 'STUFE II', sub: 'Ebene 4 · +35%' },
                { id: 3, label: 'STUFE III', sub: 'Ebene 5 · +70%' }
            ];
            const buttons = [];
            const updateTierButtons = () => {
                buttons.forEach(({ btn, tId, locked }) => {
                    if (locked) {
                        btn.className = 'border border-gray-700 bg-black/50 text-gray-500 p-1.5 text-[10px] font-mono cursor-not-allowed opacity-60';
                    } else if (selectedTier === tId) {
                        btn.className = 'border-2 border-amber-400 bg-amber-900/40 text-amber-200 p-1.5 text-[10px] font-mono font-bold';
                    } else {
                        btn.className = 'border border-green-800 bg-black/70 text-green-400 hover:border-amber-400 p-1.5 text-[10px] font-mono';
                    }
                });
            };
            tiers.forEach(t => {
                const locked = t.id > 1 && !unlocked;
                const b = document.createElement('button');
                b.type = 'button';
                b.dataset.tier = String(t.id);
                b.disabled = locked;
                b.innerHTML = `<div>${locked ? '🔒 ' : ''}${t.label}</div><div class="text-[9px] opacity-80">${t.sub}</div>`;
                if (!locked) {
                    b.onclick = () => { selectedTier = t.id; updateTierButtons(); };
                }
                buttons.push({ btn: b, tId: t.id, locked });
                tierGrid.appendChild(b);
            });
            updateTierButtons();
            tierWrap.appendChild(tierGrid);
            if (!unlocked) {
                const hint = document.createElement('div');
                hint.className = 'text-[10px] text-amber-400/80 font-mono mt-1.5';
                hint.textContent = "Schließe 'Der Schrecken des Ödlands' ab, um Ebene 4–5 & seltene Mod-Drops freizuschalten.";
                tierWrap.appendChild(hint);
            }
            box.appendChild(tierWrap);
        }

        const doorSec = window.DoorSecurity;
        const doorCfg = doorSec ? doorSec.getConfig(dungeonType) : null;
        const doorUnlocked = !doorSec || !doorCfg || doorSec.isUnlocked(Game.state, dungeonType);

        if (doorCfg) {
            const secPanel = document.createElement('div');
            secPanel.id = 'door-security-panel';
            if (doorUnlocked) {
                secPanel.className = 'mb-3 text-left border border-green-700/70 bg-green-950/20 px-2.5 py-2 text-xs font-mono text-[#39ff14]';
                secPanel.innerHTML = `<div class="font-bold">🔓 ZUGANG GEÖFFNET</div><div class="text-[11px] text-green-300/80">${doorCfg.title} wurde in diesem Sektor bereits überwunden.</div>`;
            } else {
                const statVal = typeof Game.getStat === 'function' ? (Game.getStat(doorCfg.bypassStat) || 5) : 5;
                const freeBypass = statVal >= doorCfg.bypassMin;
                secPanel.className = 'mb-3 text-left border border-yellow-600/80 bg-yellow-950/20 px-2.5 py-2 text-xs font-mono';
                secPanel.innerHTML = `
                    <div class="text-yellow-300 font-bold">🔒 ${doorCfg.title}</div>
                    <div class="text-[11px] text-green-200/90 mt-0.5 leading-snug">${doorCfg.desc}</div>
                    <div class="text-[10px] text-cyan-300 mt-1">Sauber knacken: ${doorCfg.bonusHint} · Not-Zugang: ${freeBypass ? `${doorCfg.bypassStat} ${statVal} ≥ ${doorCfg.bypassMin} (0 TP)` : `-${doorCfg.bypassDmg} TP`}</div>
                `;
            }
            box.appendChild(secPanel);
        }

        const btnContainer = document.createElement('div');
        btnContainer.className = "flex flex-col gap-2 justify-center w-full";
        if (doorCfg && !doorUnlocked) {
            const rowTop = document.createElement('div');
            rowTop.className = 'flex gap-2 w-full';
            const btnCrack = document.createElement('button');
            btnCrack.type = 'button';
            btnCrack.id = 'btn-door-crack';
            btnCrack.className = "action-button border-yellow-400 text-yellow-300 font-bold flex-1";
            btnCrack.textContent = doorCfg.actionLabel;
            btnCrack.onclick = () => {
                const tierChoice = selectedTier;
                UI.leaveDialog();
                const diff = Math.max(1, Math.min(10, Math.floor((Game.state?.lvl || 1) / 4) + 2));
                if (typeof UI.startMinigame === 'function') {
                    UI.startMinigame(
                        doorCfg.minigame,
                        () => {
                            doorSec.markUnlocked(Game.state, dungeonType, true);
                            if (callback) callback(tierChoice);
                        },
                        () => {
                            if (UI.log) UI.log(`🔒 ${doorCfg.title} bleibt verriegelt. Neuer Versuch oder Not-Zugang möglich.`, 'text-yellow-400');
                        },
                        diff
                    );
                } else {
                    doorSec.markUnlocked(Game.state, dungeonType, true);
                    if (callback) callback(tierChoice);
                }
            };
            const btnBypass = document.createElement('button');
            btnBypass.type = 'button';
            btnBypass.id = 'btn-door-bypass';
            btnBypass.className = "action-button border-red-500 text-red-400 font-bold flex-1";
            btnBypass.textContent = doorCfg.bypassLabel;
            btnBypass.onclick = () => {
                const tierChoice = selectedTier;
                UI.leaveDialog();
                doorSec.bypass(Game.state, dungeonType);
                if (callback) callback(tierChoice);
            };
            rowTop.appendChild(btnCrack);
            rowTop.appendChild(btnBypass);
            const btnNo = document.createElement('button');
            btnNo.type = 'button';
            btnNo.className = "action-button border-green-500 text-green-400 font-bold w-full";
            btnNo.textContent = "FLUCHT";
            btnNo.onclick = () => { UI.leaveDialog(); };
            btnContainer.appendChild(rowTop);
            btnContainer.appendChild(btnNo);
        } else {
            const row = document.createElement('div');
            row.className = 'flex gap-2 justify-center w-full';
            const btnYes = document.createElement('button');
            btnYes.type = 'button';
            btnYes.className = "action-button border-red-500 text-red-400 font-bold flex-1";
            btnYes.textContent = "BETRETEN";
            btnYes.onclick = () => { UI.leaveDialog(); if(callback) callback(selectedTier); };
            const btnNo = document.createElement('button');
            btnNo.type = 'button';
            btnNo.className = "action-button border-green-500 text-green-400 font-bold flex-1";
            btnNo.textContent = "FLUCHT";
            btnNo.onclick = () => { UI.leaveDialog(); };
            row.appendChild(btnYes); row.appendChild(btnNo);
            btnContainer.appendChild(row);
        }
        box.appendChild(btnContainer); overlay.appendChild(box);
    },

    openCaravanTrader: function(nx, ny, opts = {}) {
        if (!window.CaravanTrader || !Game || !Game.state) return;
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();
        Game.state.inDialog = true;
        Game.state._encounterTarget = { x: nx, y: ny };
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.focusEncounter === 'function') {
            window.World3D.focusEncounter(nx, ny);
        }

        let showIntro = !!opts.showIntro;
        if (!Game.state.seenCaravanIntro && !opts.dismissIntro) {
            Game.state.seenCaravanIntro = true;
            showIntro = true;
            if (typeof UI.log === 'function') {
                UI.log('Erste Karawanen-Begegnung! Tipp: Jede Karawane führt ein wechselndes, begrenztes Sortiment — gekaufte Posten verschwinden.', 'text-yellow-300 font-bold');
            }
            if (typeof Game.saveGame === 'function') Game.saveGame();
        }

        const info = typeof window.CaravanTrader.getTraderInfo === 'function'
            ? window.CaravanTrader.getTraderInfo(Game.state.sector)
            : { name: window.CaravanTrader.getTraderName(Game.state.sector), specialty: 'Ödland-Waren' };
        const traderName = info.name;
        const offers = window.CaravanTrader.getOffer(Game.state.sector);
        const eq = Game.state.equip && Game.state.equip.weapon;
        const alreadyTuned = !!(eq && eq.props && eq.props.caravanTuned);
        const canTune = !!(eq && eq.id && eq.id !== 'fists' && !alreadyTuned && Game.state.caps >= 45);
        const hasCamp = !!Game.state.camp;
        const junkPreview = typeof window.CaravanTrader.previewJunkSale === 'function'
            ? window.CaravanTrader.previewJunkSale()
            : { count: 0, caps: 0 };
        const hasJunk = junkPreview.count > 0;
        const scoutCost = typeof window.CaravanTrader.getScoutIntelCost === 'function'
            ? window.CaravanTrader.getScoutIntelCost()
            : 120;

        const box = document.createElement('div');
        box.className = "pip-modal-box max-w-xl w-full max-h-[90dvh] flex flex-col p-4 mx-3 pointer-events-auto text-left overflow-hidden";
        box.onclick = (e) => e.stopPropagation();

        const introHtml = showIntro ? `
            <div id="caravan-first-meet-info" class="border border-yellow-500/80 bg-[#0d1202] p-2.5 text-xs text-green-300 space-y-1">
                <div class="flex justify-between items-center gap-2">
                    <span class="font-bold text-yellow-300 tracking-wide">ℹ️ ERSTE KARAWANEN-BEGEGNUNG</span>
                    <button type="button" id="caravan-intro-dismiss" class="text-[11px] px-2 py-0.5 border border-yellow-500/70 text-yellow-300">VERSTANDEN ✓</button>
                </div>
                <p class="leading-snug text-green-300">• <strong>Wechselndes Sortiment:</strong> Diese reisende Karawane zieht zwischen den Städten umher und tauscht alle 12 Spielstunden ihr begrenztes Angebot.</p>
                <p class="leading-snug text-green-300">• <strong>Begrenzter Vorrat:</strong> Was du kaufst, ist sofort ausverkauft. Ist alles leer, zieht die Karawane weiter.</p>
                <p class="leading-snug text-green-300">• <strong>Karawanen-Dienste:</strong> +40 % Bonus auf Schrottverkauf, einmalige Waffen-Justierung, Material-Kurier ins Zelt und Späher-Infos.</p>
            </div>
        ` : '';

        const offersHtml = offers.length > 0 ? offers.map((o, idx) => {
            const affordable = Game.state.caps >= o.price;
            return `<div class="flex items-center justify-between gap-2 border border-green-800 bg-[#020e02] px-2.5 py-2">
                <div class="flex items-center gap-2 min-w-0">
                    ${UI.itemSymbol(o.id, o.def.type, 'mittel')}
                    <div class="min-w-0">
                        <div class="text-sm font-bold text-yellow-300 truncate">${o.qty > 1 ? o.qty + 'x ' : ''}${o.def.name}</div>
                        <div class="text-[11px] text-green-400/80 truncate">${o.tag ? '[' + o.tag + '] ' : ''}${o.def.desc || ''}</div>
                    </div>
                </div>
                <button type="button" data-caravan-buy="${idx}" class="action-button px-3 py-1 text-xs font-bold shrink-0 ${affordable ? '' : 'opacity-45'}" ${affordable ? '' : 'disabled'}>${o.price} KK</button>
            </div>`;
        }).join('') : `
            <div id="caravan-sold-out" class="border border-green-800 bg-[#020e02] p-3 text-center text-xs text-yellow-300">
                Alles ausverkauft! Diese Karawane hat keine Waren mehr übrig und zieht beim Verabschieden weiter.
            </div>
        `;

        box.innerHTML = `
            <div class="flex justify-between items-center border-b border-green-800 pb-2 mb-3 shrink-0">
                <div class="min-w-0 pr-2">
                    <div class="text-xs text-yellow-400 tracking-widest uppercase">FAHRENDER HÄNDLER</div>
                    <h2 class="text-2xl font-bold text-[#39ff14] font-vt323 leading-none truncate">${traderName.toUpperCase()}</h2>
                    <div class="text-[11px] text-green-400/90 mt-0.5 truncate">${info.specialty || 'Ödland-Handel'} • ${offers.length}/${info.initialCount || offers.length} Posten</div>
                </div>
                <div class="text-right shrink-0">
                    <div class="text-[10px] text-green-500">DEIN GUTHABEN</div>
                    <div class="text-xl font-bold text-yellow-400 font-vt323">${Game.state.caps} KK</div>
                </div>
            </div>
            <div id="caravan-scroll-body" class="flex-1 min-h-0 overflow-y-auto custom-scroll pr-1 space-y-3">
                ${introHtml}
                <div id="caravan-3d-stage" class="hidden w-full h-28 sm:h-32 overflow-hidden bg-[#020c03] border border-green-700/80 rounded"></div>
                <div id="caravan-2d-banner" class="w-full h-24 sm:h-28 overflow-hidden bg-black border border-green-900/70">
                    <img src="assets/caravan-trader.jpg" alt="Karawanen-Händler" class="w-full h-full object-cover artwork-soft-banner">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button type="button" id="caravan-btn-junk" class="action-button text-left px-2.5 py-2 border-yellow-600 text-yellow-300 ${hasJunk ? '' : 'opacity-45'}" ${hasJunk ? '' : 'disabled'}>
                        <div class="text-xs font-bold">${hasJunk ? `SCHROTT VERKAUFEN (+${junkPreview.caps} KK)` : 'KEIN SCHROTT IM RUCKSACK'}</div>
                        <div class="text-[10px] text-green-300/85 font-normal leading-tight mt-0.5">${hasJunk ? `${junkPreview.count}× Schrott für +40% Ankaufspreis (statt 25% im Laden) abgeben` : 'Karawanen zahlen +40% Bonuspreis beim Schrott-Ankauf'}</div>
                    </button>
                    <button type="button" id="caravan-btn-tune" class="action-button text-left px-2.5 py-2 ${canTune ? '' : 'opacity-45'}" ${canTune ? '' : 'disabled'}>
                        <div class="text-xs font-bold">${alreadyTuned ? 'WAFFE BEREITS JUSTIERT ✓' : 'WAFFE JUSTIEREN (45 KK)'}</div>
                        <div class="text-[10px] text-green-300/85 font-normal leading-tight mt-0.5">Ausgerüstete Waffe dauerhaft +15% DMG &amp; +10% Treffer</div>
                    </button>
                    <button type="button" id="caravan-btn-courier" class="action-button text-left px-2.5 py-2 ${hasCamp && Game.state.caps >= 25 ? '' : 'opacity-45'}" ${hasCamp && Game.state.caps >= 25 ? '' : 'disabled'}>
                        <div class="text-xs font-bold">KURIER ZUR TRUHE (25 KK)</div>
                        <div class="text-[10px] text-green-300/85 font-normal leading-tight mt-0.5">${hasCamp ? 'Schickt alle Bauteile &amp; Schrott direkt ins Zelt-Lager' : 'Benötigt ein aufgebautes Zelt-Lager'}</div>
                    </button>
                    <button type="button" id="caravan-btn-scout" class="action-button text-left px-2.5 py-2 ${Game.state.caps >= scoutCost ? '' : 'opacity-45'}" ${Game.state.caps >= scoutCost ? '' : 'disabled'}>
                        <div class="text-xs font-bold">SPÄHER-KARTE (${scoutCost} KK)</div>
                        <div class="text-[10px] text-green-300/85 font-normal leading-tight mt-0.5">Deckt bis zu 2 nahe, noch unbekannte Orte auf der Weltkarte auf</div>
                    </button>
                </div>
                <div>
                    <div class="text-xs text-yellow-400 font-bold tracking-widest uppercase mb-1.5">KARAWANEN-SORTIMENT</div>
                    <div id="caravan-offers" class="space-y-1.5">${offersHtml}</div>
                </div>
            </div>
            <button type="button" id="caravan-btn-close" class="action-button w-full mt-3 shrink-0">WEITERZIEHEN</button>
        `;
        overlay.appendChild(box);
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function') {
            const c3d = document.getElementById('caravan-3d-stage');
            const c2d = document.getElementById('caravan-2d-banner');
            if (c3d) {
                c3d.classList.remove('hidden');
                if (c2d) c2d.classList.add('hidden');
                window.World3D.ensureReadyForPreview(c3d, { __caravanPreview: true, id: 'caravan_trader' }, null);
            }
        }

        const dismissBtn = document.getElementById('caravan-intro-dismiss');
        if (dismissBtn) {
            dismissBtn.onclick = () => { this.openCaravanTrader(nx, ny, { dismissIntro: true }); };
        }
        box.querySelectorAll('[data-caravan-buy]').forEach(btn => {
            btn.onclick = () => {
                if (window.CaravanTrader.buyOffer(Number(btn.dataset.caravanBuy))) {
                    this.openCaravanTrader(nx, ny, { showIntro });
                }
            };
        });
        document.getElementById('caravan-btn-junk').onclick = () => {
            window.CaravanTrader.sellAllJunk();
            this.openCaravanTrader(nx, ny, { showIntro });
        };
        document.getElementById('caravan-btn-tune').onclick = () => {
            window.CaravanTrader.tuneEquippedWeapon();
            this.openCaravanTrader(nx, ny, { showIntro });
        };
        document.getElementById('caravan-btn-courier').onclick = () => {
            window.CaravanTrader.sendMaterialsToCamp();
            this.openCaravanTrader(nx, ny, { showIntro });
        };
        document.getElementById('caravan-btn-scout').onclick = () => {
            const res = window.CaravanTrader.buyScoutIntel();
            this.openCaravanTrader(nx, ny, { showIntro });
            if (res && res.length > 0 && typeof UI.log === 'function') UI.log(`Späher: ${res.length} neue(r) Ort(e) verzeichnet.`, 'text-[#39ff14]');
        };
        document.getElementById('caravan-btn-close').onclick = () => {
            const leftOffers = window.CaravanTrader.getOffer(Game.state.sector);
            UI.leaveDialog();
            if (leftOffers.length === 0 && window.NpcDeparture && typeof window.NpcDeparture.start === 'function') {
                window.NpcDeparture.start(nx, ny, 'N');
            }
        };
    },

    showWastelandEvent: function(ev) {
        if (!ev || !window.WastelandEvents || !Game || !Game.state) return;
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();
        Game.state.inDialog = true;
        if (typeof this.stopJoystick === 'function') this.stopJoystick();

        const box = document.createElement('div');
        box.className = "pip-modal-box max-w-lg w-full max-h-[90dvh] overflow-y-auto flex flex-col p-4 mx-3 pointer-events-auto text-left";
        box.onclick = (e) => e.stopPropagation();

        const renderChoices = () => {
            const choicesHtml = (ev.choices || []).map((c, idx) => {
                let badge = '';
                if (c.stat && typeof c.min === 'number') {
                    const cur = typeof Game.getStat === 'function' ? Game.getStat(c.stat) : (Game.state.stats?.[c.stat] || 5);
                    const ok = cur >= c.min;
                    badge = `<span class="text-[11px] font-mono px-1.5 py-0.5 border ${ok ? 'border-[#39ff14] text-[#39ff14]' : 'border-yellow-700 text-yellow-400'}">[${c.stat} ${c.min}] ${ok ? `✔ (${cur})` : `✖ (${cur})`}</span>`;
                }
                return `<button type="button" data-event-choice="${idx}" class="action-button w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 text-sm">
                    <span>▶ ${c.label}</span>
                    ${badge}
                </button>`;
            }).join('');

            box.innerHTML = `
                <div class="border-b border-green-800 pb-2 mb-3">
                    <div class="text-[11px] text-yellow-400 font-mono tracking-widest uppercase">${ev.subtitle || 'ÖDLAND-BEGEGNUNG'}</div>
                    <h2 class="text-2xl font-bold text-[#39ff14] font-vt323 leading-tight">${ev.title}</h2>
                </div>
                <div id="poi-event-3d-stage" class="hidden w-full h-28 border border-green-700/80 bg-[#020a03] rounded overflow-hidden mb-3 shrink-0"></div>
                <p class="text-sm text-green-200 leading-relaxed border-l-2 border-green-700 pl-3 mb-4">${ev.text}</p>
                <div class="space-y-2">${choicesHtml}</div>
            `;
            const evStage = box.querySelector('#poi-event-3d-stage');
            if (evStage && typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function') {
                const rawEv = `${ev.id || ''} ${ev.title || ''}`.toLowerCase();
                const poiKind = rawEv.includes('terminal') || rawEv.includes('funk') || rawEv.includes('rob') ? 'terminal'
                    : (rawEv.includes('wasser') || rawEv.includes('quelle') || rawEv.includes('oase') ? 'water'
                    : (rawEv.includes('lager') || rawEv.includes('feuer') || rawEv.includes('camp') ? 'camp'
                    : (rawEv.includes('wander') || rawEv.includes('siedler') || rawEv.includes('händler') ? 'wanderer' : 'chest')));
                evStage.classList.remove('hidden');
                window.World3D.ensureReadyForPreview(evStage, { __worldPoi: true, id: `poi_${poiKind}`, poiKind }, null);
            }

            box.querySelectorAll('[data-event-choice]').forEach(btn => {
                btn.onclick = () => {
                    const res = window.WastelandEvents.resolve(ev.id, Number(btn.dataset.eventChoice));
                    if (!res) { UI.leaveDialog(); return; }
                    if (res.handled) { UI.leaveDialog(); return; }
                    const toneCls = res.tone === 'success' ? 'text-[#39ff14]' : (res.tone === 'warn' ? 'text-red-400' : 'text-yellow-300');
                    box.innerHTML = `
                        <div class="border-b border-green-800 pb-2 mb-3">
                            <div class="text-[11px] text-yellow-400 font-mono tracking-widest uppercase">${ev.title}</div>
                            <h2 class="text-2xl font-bold ${toneCls} font-vt323 leading-tight">${res.title}</h2>
                        </div>
                        <p class="text-sm text-green-100 leading-relaxed mb-4">${res.text}</p>
                        <button type="button" id="wasteland-event-done" class="action-button w-full py-2.5 font-bold">WEITERZIEHEN (ESC)</button>
                    `;
                    document.getElementById('wasteland-event-done').onclick = () => UI.leaveDialog();
                };
            });
        };

        renderChoices();
        overlay.appendChild(box);
    },

    showDungeonLocked: function(minutesLeft) {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        this._trapEscKey();
        
        if(Game.state) Game.state.inDialog = true;

        const box = document.createElement('div');
        box.className = "pip-modal-box text-center mb-4 pointer-events-auto mx-4";
        box.onclick = (e) => e.stopPropagation();

        box.innerHTML = `
            <h2 class="pip-title mb-2">🔒 VERSIEGELT</h2>
            <p class="text-green-300 mb-5 font-bold">Dieses Gebiet ist versiegelt.<br>Versuche es in ${minutesLeft} Minuten wieder.</p>
        `;
        const btn = document.createElement('button');
        btn.type = "button";
        btn.className = "action-button w-full";
        btn.textContent = "VERSTANDEN";
        btn.onclick = () => UI.leaveDialog();
        box.appendChild(btn); overlay.appendChild(box);
    },

    showDungeonVictory: function(caps, lvl, tier = 1) {
        const overlay = document.createElement('div');
        overlay.id = "victory-overlay";
        overlay.className = "absolute inset-0 z-[90] flex flex-col items-center justify-center bg-black/95 p-4 animate-fadeIn pointer-events-auto";
        const tierTxt = tier >= 3 ? ' · STUFE III' : (tier === 2 ? ' · STUFE II' : '');
        
        overlay.innerHTML = `
            <div class="pip-modal-box text-center mb-4 relative mx-4" onclick="event.stopPropagation()">
                <div class="text-6xl mb-2">👑⚔️</div>
                <h2 class="pip-title text-4xl mb-2">VICTORY!</h2>
                <p class="text-green-300 mb-4 font-bold text-lg">DUNGEON (EBENE ${lvl}${tierTxt}) GECLEARED!</p>
                <div class="text-2xl text-[#39ff14] font-bold border-t border-b border-green-700 py-2 mb-4 bg-[#020d02]">+${caps} KRONKORKEN</div>
                <p class="text-xs text-green-500 mb-4">Komme in 10 Minuten wieder!</p>
                <button type="button" id="btn-victory-close" class="action-button w-full font-bold">ZURÜCK</button>
            </div>
        `;
        
        (document.getElementById('main-content') || document.body).appendChild(overlay);
        
        if(Game.state) Game.state.inDialog = true;
        
        const btn = document.getElementById('btn-victory-close');
        if(btn) {
            btn.onclick = () => {
                const el = document.getElementById('victory-overlay');
                if(el) el.remove();
                if(Game.state) Game.state.inDialog = false;
                UI.leaveDialog(); 
            };
            btn.focus();
        }
    },
    
    showPermadeathWarning: function() {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        
        if(Game.state) Game.state.inDialog = true;
        
        overlay.onclick = null; 

        const isHardcore = Boolean(typeof Game !== 'undefined' && Game.state && Game.state.hardcoreMode);
        const box = document.createElement('div');
        box.className = "pip-modal-box border-red-500 text-center pointer-events-auto mx-4";
        box.style.boxShadow = "0 0 32px rgba(239, 68, 68, 0.35)";
        box.innerHTML = `
            <div class="text-5xl text-red-500 mb-3 font-bold">☠️</div>
            <h1 class="text-3xl font-bold text-red-500 mb-4 tracking-widest border-b-2 border-red-700 pb-2">${isHardcore ? 'HARTER ÖDLAND-MODUS · PERMADEATH' : 'PERMADEATH AKTIV'}</h1>
            <p class="text-red-300 font-mono text-base mb-4 leading-relaxed">WARNUNG, BEWOHNER!<br>Das Ödland kennt keine Gnade.<br>Wenn deine HP auf 0 fallen, wird dieser Charakter<br><span class="font-bold text-[#39ff14] bg-red-950 px-1">DAUERHAFT GELÖSCHT</span>.</p>
            ${isHardcore ? '<p class="text-amber-300 font-mono text-xs mb-5 border border-amber-700/80 bg-amber-950/30 p-2">💀 HARTER MODUS AKTIV: +25 % XP, +35 % Strahlung, -25 % Heilung, knappere Beute &amp; teurere Klinik/Händler.</p>' : ''}
            <button type="button" class="action-button w-full border-red-500 text-red-400 font-bold py-3 text-xl" onclick="UI.leaveDialog()">ICH HABE VERSTANDEN</button>
        `;
        overlay.appendChild(box);
    },

    showGameOver: function(cause) {
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if (typeof this.cancelSectorAutoWalk === 'function') this.cancelSectorAutoWalk();
        if (typeof this.stopJoystick === 'function') this.stopJoystick();
        const goEl = (this.els && this.els.gameOver) || document.getElementById('game-over-screen');
        if(goEl) {
            goEl.classList.remove('hidden');
            goEl.style.display = 'flex';
            const box = goEl.querySelector('.login-box');
            if (box && Game && Game.state) {
                if (cause && !Game.state.deathCause) Game.state.deathCause = String(cause);
                const finalCause = Game.state.deathCause || 'Ödland-Tod';
                const chron = (window.WastelandChronicle && typeof window.WastelandChronicle.getSummary === 'function')
                    ? window.WastelandChronicle.getSummary(Game.state)
                    : null;
                let chronBox = box.querySelector('#game-over-chronicle');
                if (!chronBox) {
                    chronBox = document.createElement('div');
                    chronBox.id = 'game-over-chronicle';
                    chronBox.className = 'border border-red-800/80 bg-red-950/30 p-3 mb-5 text-left text-xs font-mono text-red-200 space-y-1 w-full';
                    const btnRestart = box.querySelector('#btn-restart');
                    if (btnRestart) box.insertBefore(chronBox, btnRestart);
                    else box.appendChild(chronBox);
                }
                chronBox.innerHTML = '';
                const cLine = document.createElement('div');
                cLine.className = 'text-red-300 font-bold';
                cLine.textContent = `💀 TODESURSACHE: ${finalCause}`;
                const sLine = document.createElement('div');
                sLine.className = 'text-yellow-300';
                const hcTag = Game.state.hardcoreMode ? ' · 💀 HARTER MODUS' : '';
                sLine.textContent = chron
                    ? `Stufe ${Game.state.lvl || 1} · ${chron.kills} Kills · ${chron.bossesKilled} Bosse · ${chron.badgesUnlocked}/${chron.badgesTotal} Abzeichen · ${chron.seal.label}${hcTag}`
                    : `Stufe ${Game.state.lvl || 1} · ${Game.state.kills || 0} Kills${hcTag}`;
                chronBox.append(cLine, sLine);

                let goStage = box.querySelector('#gameover-3d-stage');
                if (!goStage) {
                    goStage = document.createElement('div');
                    goStage.id = 'gameover-3d-stage';
                    goStage.className = 'hidden w-full h-36 mb-4 border border-red-700/80 bg-black/90 rounded overflow-hidden';
                    box.insertBefore(goStage, chronBox);
                }
                const has3dWebgl = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.supportsWebGL === 'function' && window.World3D.supportsWebGL() && typeof window.World3D.ensureReadyForScene === 'function');
                if (has3dWebgl) {
                    const snapshotState = {
                        lvl: Game.state.lvl,
                        equip: Game.state.equip ? JSON.parse(JSON.stringify(Game.state.equip)) : {},
                        companion: Game.state.companion ? { ...Game.state.companion } : null
                    };
                    window.World3D.ensureReadyForScene(goStage, 'char', { subView: 'gameover', previewState: snapshotState });
                } else {
                    goStage.classList.add('hidden');
                }
                const btnRestart = box.querySelector('#btn-restart');
                if (btnRestart) {
                    btnRestart.onclick = (e) => {
                        if (e && typeof e.preventDefault === 'function') e.preventDefault();
                        if (typeof UI !== 'undefined' && typeof UI.logout === 'function') {
                            UI.logout('PERMADEATH: CHARAKTER GELÖSCHT', true);
                        }
                    };
                }
            }
        }
        if(typeof Network !== 'undefined' && Game && Game.state) Network.registerDeath(Game.state);
        if (typeof this.toggleControls === 'function') this.toggleControls(false);

        if (Game && Game.state) {
            Game.state.hp = 0;
            Game.state.isGameOver = true;

            const slotToDelete = (typeof Game.state.saveSlot === 'number')
                ? Game.state.saveSlot
                : (typeof UI.selectedSlot === 'number' ? UI.selectedSlot : -1);

            if (slotToDelete !== -1) {
                if (typeof Game.deleteSave === 'function') {
                    Game.deleteSave(slotToDelete);
                } else if (window.localStorage) {
                    localStorage.removeItem('save_' + slotToDelete);
                    localStorage.removeItem('slot_' + slotToDelete);
                    localStorage.removeItem('wasteland_save_' + slotToDelete);
                    localStorage.removeItem('vault_save_' + slotToDelete);
                }
            }
            
            if(typeof UI.log === 'function') {
                UI.log("☠️ PERMADEATH: Dein Spielstand wurde ausgelöscht.", "text-red-500 font-bold text-xl");
            }
        }
    }
});
