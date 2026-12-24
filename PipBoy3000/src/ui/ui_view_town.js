// [TIMESTAMP] 2026-01-18 16:00:00 - ui_view_town.js - Camp Kit is now permanent (No Buy/Sell/Scrap)

Object.assign(UI, {
    
    // Default Shop Menge & Modus
    shopQty: 1,
    shopMode: 'buy',

    mountTown3dStage: function(wrapper, subView = 'city', cityId = null) {
        if (!wrapper || typeof document === 'undefined') return null;
        if (typeof window === 'undefined' || !window.World3D || typeof window.World3D.ensureReadyForScene !== 'function' || !window.World3D.isEnabled()) {
            return null;
        }
        const cid = cityId || (Game?.state && Game.state.currentCityId) || 'rusty_springs';
        const stageEl = document.createElement('div');
        stageEl.id = 'town-3d-stage';
        stageEl.className = 'hidden relative w-full h-32 sm:h-40 border border-green-700/80 bg-[#020a02] rounded overflow-hidden shrink-0 mb-2';
        const header = wrapper.querySelector('.pip-header');
        if (header && header.nextSibling) wrapper.insertBefore(stageEl, header.nextSibling);
        else wrapper.appendChild(stageEl);
        const kind = subView === 'ghost_city' ? 'ghost_city' : 'town';
        window.World3D.ensureReadyForScene(stageEl, kind, { cityId: cid, subView });
        return stageEl;
    },

    openTownBuildingAction: function(action, cityId = null) {
        if (!action || typeof Game === 'undefined' || !Game.state) return false;
        const cid = cityId || Game.state.currentCityId || 'rusty_springs';
        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('click');
        switch (action) {
            case 'shop':
                if (typeof this.renderShop === 'function') { this.renderShop(); return true; }
                break;
            case 'clinic':
                if (typeof this.renderClinic === 'function') { this.renderClinic(); return true; }
                break;
            case 'crafting':
                if (typeof this.renderCrafting === 'function') { this.renderCrafting(); return true; }
                break;
            case 'bounties':
                if (typeof this.renderBountyBoard === 'function') { this.renderBountyBoard(); return true; }
                break;
            case 'companions':
                if (typeof this.renderCompanions === 'function') { this.renderCompanions(); return true; }
                break;
            case 'caravan_travel':
                if (typeof this.renderCaravanTravel === 'function') { this.renderCaravanTravel(cid); return true; }
                break;
            case 'citadel_arena':
                if (typeof this.renderCitadelArena === 'function') { this.renderCitadelArena(); return true; }
                break;
            case 'town_square':
                if (typeof this.renderTownSquare === 'function') { this.renderTownSquare(cid); return true; }
                break;
            case 'ghost_boss':
                if (typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled?.() && typeof window.World3D.syncScene === 'function') {
                    window.World3D.syncScene('town', { cityId: 'ghost_city', subView: 'ghost_boss' });
                }
                if (typeof Game.startGhostCityBoss === 'function') { Game.startGhostCityBoss(); return true; }
                break;
            case 'ghost_scavenge':
                if (typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled?.() && typeof window.World3D.syncScene === 'function') {
                    window.World3D.syncScene('town', { cityId: 'ghost_city', subView: 'ghost_scavenge' });
                }
                if (typeof Game.lootGhostCityLocker === 'function') { Game.lootGhostCityLocker(); return true; }
                break;
        }
        return false;
    },

    backFromCityService: function(cityId = null) {
        if (typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game && Game.state) && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled()) {
            window.TownHub.returnToHub(Game);
            return;
        }
        this.renderCity(cityId);
    },

    // ==========================================
    // === KLINIK (Dr. Zimmermann) ===
    // ==========================================
    renderClinic: function() {
        Game.state.view = 'clinic';
        const view = document.getElementById('view-container');
        if(!view) return;
        view.innerHTML = '';

        const cid = Game.state.currentCityId || 'rusty_springs';
        const clinicCost = Game.state.hardcoreMode ? 40 : 25;
        const respecCost = typeof Game.getRespecCost === 'function' ? Game.getRespecCost() : 100;
        const clinicMeta = cid === 'new_arroyo'
            ? { title: 'KRÄUTER-KLINIK', sub: 'OASE NEU-ARROYO · DR. ZIMMERMANN & FELDMEDIZIN' }
            : (cid === 'steel_citadel'
                ? { title: 'ZITADELLEN-MEDBAY', sub: 'STAHL-ZITADELLE · TRAUMA- & STRAHLUNGSSTATION' }
                : { title: 'DR. ZIMMERMANN', sub: 'RUSTY SPRINGS · MEDIZINISCHES ZENTRUM' });

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";

        wrapper.innerHTML = `
            <div class="pip-header flex items-center justify-between gap-2">
                <div class="min-w-0">
                    <h2 class="pip-title truncate">${clinicMeta.title}</h2>
                    <div class="text-[11px] text-green-500 tracking-widest uppercase truncate">${clinicMeta.sub}</div>
                </div>
                <button type="button" class="action-button pip-back-btn" onclick="UI.backFromCityService()">ZURÜCK</button>
            </div>
            
            <div class="flex-1 overflow-y-auto custom-scroll flex flex-col items-center justify-center gap-3.5 text-center pb-4">
                <img id="clinic-2d-art" src="assets/town-clinic.jpg" alt="Klinik" class="w-24 h-24 object-contain artwork-soft">
                
                <div class="pip-subpanel p-4 w-full max-w-md border-2 border-green-700">
                    <div class="text-yellow-400 mb-2 font-bold border-b border-green-800 pb-1 tracking-widest text-sm">PATIENTEN STATUS</div>
                    <div class="flex justify-between text-lg font-mono mb-1">
                        <span class="text-green-400">GESUNDHEIT:</span> 
                        <span class="${Game.state.hp < Game.state.maxHp ? 'text-red-400 blink-red font-bold' : 'text-[#39ff14] font-bold'}">${Math.floor(Game.state.hp)} / ${Game.state.maxHp}</span>
                    </div>
                    <div class="flex justify-between text-lg font-mono">
                        <span class="text-green-400">STRAHLUNG:</span> 
                        <span class="${Game.state.rads > 0 ? 'text-yellow-400 animate-pulse font-bold' : 'text-[#39ff14] font-bold'}">${Math.floor(Game.state.rads)} RADS</span>
                    </div>
                </div>

                <div class="text-green-300/85 italic text-sm max-w-md leading-relaxed border-l-2 border-green-700 pl-3 text-left">
                    "Ich kann Sie wieder zusammenflicken. Entfernt Strahlung und heilt alle Verletzungen. Kostet aber ein bisschen was für die... Materialien."
                </div>

                <button type="button" onclick="Game.heal()" class="action-button w-full max-w-md py-3 text-xl border-2 border-[#39ff14] text-[#39ff14] font-bold" ${Game.state.caps < clinicCost ? 'disabled' : ''}>
                    KOMPLETTBEHANDLUNG (${clinicCost} KK${Game.state.hardcoreMode ? ' · HARTER MODUS' : ''})
                </button>

                <div class="w-full max-w-md border border-cyan-800/80 bg-[#021010]/80 p-3 text-left space-y-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold text-cyan-300 tracking-widest uppercase">🧬 NEURAL-RESPEC (NEUVERTEILUNG)</span>
                        <span class="text-xs font-mono text-yellow-300">${respecCost} KK</span>
                    </div>
                    <div class="text-[11px] font-mono text-green-300/85 leading-snug">
                        Setzt alle vergebenen <b class="text-[#39ff14]">S.P.E.C.I.A.L.-Attribute</b> &amp; <b class="text-yellow-300">Perks</b> komplett zurück, damit du deinen Build neu ausrichten kannst.
                    </div>
                    <button type="button" id="btn-clinic-respec-open" class="action-button w-full py-2 text-sm border-cyan-500 text-cyan-300 font-bold" ${Game.state.caps < respecCost ? 'disabled' : ''}>
                        🧬 S.P.E.C.I.A.L. &amp; PERKS NEU VERTEILEN (${respecCost} KK)
                    </button>
                    <div id="clinic-respec-confirm" class="hidden border border-yellow-500/80 bg-black/80 p-2.5 space-y-2">
                        <div class="text-xs font-mono text-yellow-300">Alle S.P.E.C.I.A.L.-Punkte (Basis auf 1) &amp; Perks für <b>${respecCost} KK</b> zurücksetzen?</div>
                        <div class="flex gap-2">
                            <button type="button" id="btn-clinic-respec-confirm" class="action-button flex-1 py-1.5 text-xs border-yellow-400 text-yellow-300 font-bold">✓ BESTÄTIGEN</button>
                            <button type="button" id="btn-clinic-respec-cancel" class="action-button flex-1 py-1.5 text-xs border-green-800 text-green-400">ABBRECHEN</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        view.appendChild(wrapper);
        const clinicStage = this.mountTown3dStage(wrapper, 'clinic', cid);
        if (clinicStage) {
            const art2d = wrapper.querySelector('#clinic-2d-art');
            if (art2d) art2d.classList.add('hidden');
        }

        const openBtn = wrapper.querySelector('#btn-clinic-respec-open');
        const confirmBox = wrapper.querySelector('#clinic-respec-confirm');
        const confirmBtn = wrapper.querySelector('#btn-clinic-respec-confirm');
        const cancelBtn = wrapper.querySelector('#btn-clinic-respec-cancel');
        if (openBtn && confirmBox) {
            openBtn.onclick = () => {
                confirmBox.classList.remove('hidden');
                openBtn.classList.add('hidden');
            };
        }
        if (cancelBtn && confirmBox && openBtn) {
            cancelBtn.onclick = () => {
                confirmBox.classList.add('hidden');
                openBtn.classList.remove('hidden');
            };
        }
        if (confirmBtn) {
            confirmBtn.onclick = () => {
                if (typeof Game.respecCharacter === 'function' && Game.respecCharacter()) {
                    if (typeof UI.renderStats === 'function') UI.renderStats('special');
                }
            };
        }
    },

  // ==========================================
    // === WERKBANK (Crafting & Scrap) ===
    // ==========================================
    previewCraftingItem3d: function(itemDef, invItem = null, metaText = '') {
        if (typeof document === 'undefined' || !itemDef) return false;
        const stage = document.getElementById('crafting-3d-item-stage');
        if (!stage || typeof window === 'undefined' || !window.World3D || !window.World3D.isEnabled?.() || typeof window.World3D.ensureReadyForPreview !== 'function') {
            return false;
        }
        const titleEl = document.getElementById('crafting-3d-item-title');
        const metaEl = document.getElementById('crafting-3d-item-meta');
        if (titleEl) titleEl.textContent = (invItem?.props?.name) || itemDef.name || itemDef.id || 'BAUPLAN';
        if (metaEl && metaText) metaEl.textContent = metaText;
        window.World3D.ensureReadyForPreview(stage, itemDef, invItem);
        return true;
    },

    renderCrafting: function(tab = 'create') {
        Game.state.view = 'crafting';
        const view = document.getElementById('view-container');
        if(!view) return;
        view.innerHTML = '';

        const manualTut = Game.state ? Game.state._workbenchTutManual : undefined;
        const showTutorial = typeof manualTut === 'boolean'
            ? manualTut
            : (tab === 'mod' && !(Game.state && Game.state._workbenchTutDismissed));

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";

        const headerSub = tab === 'mod'
            ? 'Waffen-, Rüstungs-Mods & Legendäre Veredelung'
            : (tab === 'scrap' ? 'Alte Ausrüstung & Schrott wiederverwerten' : 'Ausrüstung, Mods & Munition fertigen');

        const header = document.createElement('div');
        header.className = "pip-header flex items-center justify-between gap-2";
        header.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0">
                <img src="${tab === 'mod' ? 'assets/town-modbench.jpg' : 'assets/town-workbench.jpg'}" alt="" class="w-9 h-9 object-contain shrink-0 artwork-soft">
                <div class="min-w-0">
                    <h2 class="pip-title truncate">${tab === 'mod' ? 'WAFFEN-WERKBANK' : 'WERKBANK'}</h2>
                    <div class="text-[11px] text-green-500 tracking-widest uppercase truncate">${headerSub}</div>
                </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" id="workbench-tutorial-toggle" class="action-button pip-header-btn text-xs font-bold ${showTutorial ? 'border-yellow-400 text-yellow-300 bg-yellow-950/30' : 'border-cyan-700 text-cyan-300'}">
                    ${showTutorial ? '✕ ANLEITUNG' : '❓ TUTORIAL'}
                </button>
                <button type="button" class="action-button pip-back-btn" onclick="UI.backFromCityService()">ZURÜCK</button>
            </div>
        `;
        wrapper.appendChild(header);
        header.querySelector('#workbench-tutorial-toggle').onclick = () => {
            if (!Game.state) return;
            const next = !showTutorial;
            Game.state._workbenchTutManual = next;
            if (!next && tab === 'mod') Game.state._workbenchTutDismissed = true;
            UI.renderCrafting(tab);
        };
        
        const getTabClass = (t) => (tab === t)
            ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold"
            : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";

        const tabsDiv = document.createElement('div');
        tabsDiv.className = "flex w-full border-b-2 border-green-800 bg-black shrink-0 mb-2";
        tabsDiv.innerHTML = `
            <button type="button" data-craft-tab="create" class="flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('create')}">HERSTELLEN</button>
            <button type="button" data-craft-tab="mod" class="flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('mod')}">MODDEN</button>
            <button type="button" data-craft-tab="scrap" class="flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('scrap')}">ZERLEGEN</button>
        `;
        tabsDiv.querySelectorAll('[data-craft-tab]').forEach(btn => {
            btn.onclick = () => {
                if (Game.state) Game.state._workbenchTutManual = undefined;
                UI.renderCrafting(btn.dataset.craftTab);
            };
        });
        wrapper.appendChild(tabsDiv);

        const listContent = document.createElement('div');
        listContent.id = "crafting-list";
        listContent.className = "w-full space-y-2 pb-4";
        wrapper.appendChild(listContent);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'crafting');

        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled()) {
            const cBar = document.createElement('div');
            cBar.id = 'crafting-3d-item-bar';
            cBar.className = 'w-full mb-3 p-2 border border-green-700/80 bg-[#020c03] rounded flex items-center gap-3';
            cBar.innerHTML = `
                <div id="crafting-3d-item-stage" class="w-28 h-24 shrink-0 border border-green-800/80 bg-black rounded overflow-hidden"></div>
                <div class="flex-1 min-w-0">
                    <div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">🔮 3D-WERKBANK-MODELL</div>
                    <div id="crafting-3d-item-title" class="text-lg font-vt323 font-bold text-[#39ff14] truncate">BAUPLAN / AUSSTATTUNG WÄHLEN</div>
                    <div id="crafting-3d-item-meta" class="text-xs font-mono text-green-400/85 truncate">Überfahre ein Rezept oder Objekt für Live-3D</div>
                </div>
            `;
            wrapper.insertBefore(cBar, listContent);
        }

        // Werkbank- & Modding-Bestand für Live-Tutorial erfassen
        const armorSlotsAll = ['body', 'head', 'arms', 'legs', 'feet', 'back'];
        const moddableWeaponsCount = (Game.state.equip?.weapon && Game.state.equip.weapon.id && Game.state.equip.weapon.id !== 'fists' ? 1 : 0)
            + (Game.state.inventory || []).filter(i => Game.items?.[i.id]?.type === 'weapon' && i.id !== 'fists').length;
        const moddableArmorsCount = armorSlotsAll.filter(s => Game.state.equip?.[s]?.id).length
            + (Game.state.inventory || []).filter(i => armorSlotsAll.includes(Game.items?.[i.id]?.type)).length;
        const modsAvailableCount = (Game.state.inventory || []).filter(i => {
            const t = Game.items?.[i.id]?.type;
            return (t === 'weapon_mod' || t === 'armor_mod') && (i.count || 0) > 0;
        }).length;
        let installedModsTotal = 0;
        let hasForgedItem = false;
        const inspectItem = (it) => {
            if (!it) return;
            if (it.mods && typeof it.mods === 'object') {
                installedModsTotal += Object.values(it.mods).filter(Boolean).length;
            }
            if (it.props && it.props.legendaryAffix) hasForgedItem = true;
        };
        inspectItem(Game.state.equip?.weapon);
        armorSlotsAll.forEach(s => inspectItem(Game.state.equip?.[s]));
        (Game.state.inventory || []).forEach(inspectItem);
        const legModCount = window.LegendaryForge ? window.LegendaryForge.getModuleCount(Game.state) : 0;

        if (showTutorial) {
            const step1Done = (moddableWeaponsCount + moddableArmorsCount) > 0;
            const step2Done = (modsAvailableCount + installedModsTotal) > 0;
            const step3Done = installedModsTotal > 0;
            const step4Done = hasForgedItem;
            const doneTotal = [step1Done, step2Done, step3Done, step4Done].filter(Boolean).length;
            const tutCard = document.createElement('section');
            tutCard.id = 'workbench-tutorial-panel';
            tutCard.className = 'border-2 border-cyan-500/80 bg-[#01100e] p-3 mb-2 space-y-2 text-xs font-mono';
            tutCard.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-900 pb-1.5">
                    <div class="font-bold text-cyan-300 text-sm tracking-wider uppercase">🔧 WERKBANK- &amp; MODDING-TUTORIAL</div>
                    <span class="text-[11px] bg-cyan-950 border border-cyan-700 text-yellow-300 px-2 py-0.5">${doneTotal}/4 SCHRITTE</span>
                </div>
                <div class="space-y-1.5 leading-relaxed text-green-200/90">
                    <div class="flex items-start gap-2 border border-green-900/70 bg-black/50 p-2">
                        <span class="${step1Done ? 'text-[#39ff14]' : 'text-yellow-400'} font-bold shrink-0">${step1Done ? '✔' : '○'}</span>
                        <div><span class="text-yellow-300 font-bold">1. Ausrüstung bereitlegen:</span> Rüste eine Waffe (keine Fäuste) oder Rüstung/Rucksack aus bzw. trage sie im Rucksack. Jede Karte zeigt ihre Kategorie (<span class="text-cyan-300">BALLISTIK / ENERGIE / NAHKAMPF / RÜSTUNG / RUCKSACK</span>).</div>
                    </div>
                    <div class="flex items-start justify-between gap-2 border border-green-900/70 bg-black/50 p-2">
                        <div class="flex items-start gap-2">
                            <span class="${step2Done ? 'text-[#39ff14]' : 'text-yellow-400'} font-bold shrink-0">${step2Done ? '✔' : '○'}</span>
                            <div><span class="text-yellow-300 font-bold">2. Mod-Teile beschaffen:</span> Stelle Mods im Reiter <span class="text-[#39ff14] font-bold">HERSTELLEN</span> selbst her, kaufe sie bei <span class="text-cyan-300">Fahrenden Karawanen (N)</span> oder plündere sie von <span class="text-red-300">Dungeon-Ebene-3-Bossen</span>.</div>
                        </div>
                        ${tab !== 'create' ? `<button type="button" class="action-button text-[11px] px-2 py-1 shrink-0" onclick="if(Game.state)Game.state._workbenchTutManual=undefined; UI.renderCrafting('create')">→ HERSTELLEN</button>` : ''}
                    </div>
                    <div class="flex items-start gap-2 border border-green-900/70 bg-black/50 p-2">
                        <span class="${step3Done ? 'text-[#39ff14]' : 'text-yellow-400'} font-bold shrink-0">${step3Done ? '✔' : '○'}</span>
                        <div><span class="text-yellow-300 font-bold">3. Einbauen, Aufrüsten &amp; Set-Synergie:</span> Waffen tragen bis zu <span class="text-[#39ff14]">4 Mods</span> (je 1× pro Slot: Lauf, Visier, Magazin, Verschluss/Spule, Klinge, Griff). Ab <span class="text-cyan-300">2 Mods = ABGESTIMMT</span>, ab <span class="text-cyan-300">3 Mods = FEINABGESTIMMT</span>, ab <span class="text-cyan-300">4 Mods = MEISTERWERK (+15% DMG, +5% Treffer)</span>. Rüstung &amp; Rucksäcke tragen <span class="text-cyan-300">3 Mods</span>. Zusätzlich kannst du jede Waffe, Rüstung &amp; jeden Rucksack von <span class="text-yellow-300">+0 bis +5</span> aufrüsten! <span class="text-yellow-200">Mod-Ausbau ist 100 % verlustfrei!</span></div>
                    </div>
                    <div class="flex items-start gap-2 border border-yellow-900/70 bg-black/50 p-2">
                        <span class="${step4Done ? 'text-[#39ff14]' : 'text-yellow-400'} font-bold shrink-0">${step4Done ? '✔' : '○'}</span>
                        <div><span class="text-yellow-300 font-bold">4. Legendäre Veredelung (★):</span> Mit <span class="text-yellow-300">1× Legendäres Modul</span> (vorhanden: ${legModCount}) + <span class="text-yellow-300">200 KK</span> prägst du im Abschnitt unten einen dauerhaften Legendär-Affix auf — vorhandene Mods bleiben erhalten!</div>
                    </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-cyan-900/70">
                    ${tab !== 'mod' ? `<button type="button" class="action-button text-[11px] px-2.5 py-1 border-cyan-500 text-cyan-300" onclick="if(Game.state)Game.state._workbenchTutManual=true; UI.renderCrafting('mod')">→ ZUM MODDEN-REITER</button>` : '<span class="text-[11px] text-cyan-400/90">Tipp: Über ❓ TUTORIAL im Kopf jederzeit wieder aufrufbar.</span>'}
                    <button type="button" id="workbench-tutorial-dismiss" class="action-button text-[11px] px-2.5 py-1 border-green-600 text-green-300">VERSTANDEN / AUSBLENDEN</button>
                </div>
            `;
            listContent.appendChild(tutCard);
            tutCard.querySelector('#workbench-tutorial-dismiss').onclick = () => {
                if (Game.state) {
                    Game.state._workbenchTutDismissed = true;
                    Game.state._workbenchTutManual = false;
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                }
                UI.renderCrafting(tab);
            };
        } else if (tab !== 'mod') {
            const tipBar = document.createElement('div');
            tipBar.className = 'flex items-center justify-between gap-2 border border-cyan-900/60 bg-[#010b0a] px-2.5 py-1.5 text-[11px] font-mono text-cyan-300/90';
            tipBar.innerHTML = `<span>💡 Neu beim Waffen- &amp; Rüstungs-Modding?</span><button type="button" class="underline text-yellow-300 hover:text-yellow-200 font-bold shrink-0">MODDING-TUTORIAL ÖFFNEN</button>`;
            tipBar.querySelector('button').onclick = () => {
                if (Game.state) Game.state._workbenchTutManual = true;
                UI.renderCrafting('mod');
            };
            listContent.appendChild(tipBar);
        }

        // LOGIK ZUM BEFÜLLEN
        if (tab === 'create') {
            if (typeof window !== 'undefined' && window.FlashlightSystem && Game && Game.state) {
                const flSpec = window.FlashlightSystem.getSpec(Game.state);
                const flNext = window.FlashlightSystem.getNextSpec(Game.state);
                const flCheck = window.FlashlightSystem.canUpgrade(Game.state, Game);
                const flCard = document.createElement('div');
                flCard.id = 'workbench-flashlight-card';
                flCard.className = 'border-2 border-yellow-500/75 bg-[#090d03] p-3 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2.5';
                const reqBadges = flNext && flNext.req
                    ? Object.entries(flNext.req).map(([rId, need]) => {
                        const have = (Game.state.inventory || []).filter(it => it && it.id === rId).reduce((s, it) => s + (Number(it.count) || 0), 0);
                        const label = (Game.items && Game.items[rId] && Game.items[rId].name) || rId;
                        const ok = have >= need;
                        return `<span class="px-1.5 py-0.5 text-[11px] font-mono border ${ok ? 'border-green-600 text-[#39ff14] bg-green-950/40' : 'border-red-700 text-red-300 bg-red-950/40'}">${label}: ${have}/${need}</span>`;
                    }).join(' ')
                    : '';
                flCard.innerHTML = `
                    <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="font-bold text-yellow-300 text-base tracking-wider">🔦 PIP-BOY LAMPE · STUFE ${flSpec.level}/4</span>
                            <span class="text-[11px] font-mono px-1.5 py-0.5 border border-yellow-600/70 bg-black/70 text-yellow-200">${flSpec.name}</span>
                            <span class="text-[11px] font-mono text-cyan-300">🌙 Nacht &amp; Dungeon: ${Math.round(flSpec.beamDist)} Felder</span>
                        </div>
                        <div class="text-xs text-green-300/90 font-mono">${flNext ? `Nächste Stufe (${flNext.level}/4 · <b>${flNext.name}</b>): ${Math.round(flNext.beamDist)} Felder Nacht-/Dungeon-Lichtkegel${flNext.minLvl > 1 ? ` · ab Lvl ${flNext.minLvl}` : ''}` : '✨ Maximalstufe erreicht — voller Nacht- & Dungeon-Lichtkegel!'}</div>
                        ${reqBadges ? `<div class="flex flex-wrap gap-1 pt-0.5">${reqBadges}</div>` : ''}
                    </div>
                    <div class="shrink-0">
                        ${flNext
                            ? `<button type="button" id="btn-upgrade-flashlight" ${flCheck.ok ? '' : 'disabled'} onclick="Game.upgradeFlashlight()" class="action-button px-3 py-1.5 text-xs font-bold border-2 ${flCheck.ok ? 'border-yellow-400 text-yellow-200 bg-yellow-950/60 hover:bg-yellow-400 hover:text-black' : 'border-green-900 text-green-700 opacity-60 cursor-not-allowed'}">🔦 AUFRÜSTEN (${flSpec.level}→${flNext.level})</button>`
                            : `<span class="px-2.5 py-1 text-xs font-mono font-bold border border-[#39ff14] text-[#39ff14] bg-green-950/50">✓ MAX</span>`}
                    </div>
                `;
                listContent.appendChild(flCard);
            }

            const recipes = Game.recipes || [];
            const known = Game.state.knownRecipes || [];
            const activeFilter = UI.craftFilter || 'all';
            const filterDefs = [
                { id: 'all', label: 'ALLE' },
                { id: 'ammo', label: 'MUNITION & GRANATEN' },
                { id: 'med', label: 'MED & TAKTIK' },
                { id: 'gear', label: 'GEAR & WAFFEN' },
                { id: 'mods', label: 'MODS' }
            ];
            const filterBar = document.createElement('div');
            filterBar.className = 'flex flex-wrap gap-1.5 pb-1';
            filterBar.innerHTML = filterDefs.map(f => {
                const isActive = activeFilter === f.id;
                return `<button type="button" data-craft-filter="${f.id}" class="text-[11px] font-mono px-2.5 py-1 border ${isActive ? 'border-[#39ff14] bg-green-900/50 text-[#39ff14] font-bold' : 'border-green-900/70 bg-black/60 text-green-500 hover:border-green-600'}">${f.label}</button>`;
            }).join('');
            filterBar.querySelectorAll('button[data-craft-filter]').forEach(btn => {
                btn.onclick = () => {
                    UI.craftFilter = btn.getAttribute('data-craft-filter');
                    UI.renderCrafting('create');
                };
            });
            listContent.appendChild(filterBar);

            const matchFilter = (r) => {
                if (activeFilter === 'all') return true;
                if (activeFilter === 'ammo') return r.type === 'ammo';
                if (activeFilter === 'med') return r.type === 'med' || r.type === 'tool';
                if (activeFilter === 'gear') return r.type === 'gear' || r.type === 'weapon';
                if (activeFilter === 'mods') return r.type === 'weapon_mod' || r.type === 'armor_mod';
                return true;
            };

            const entries = [];
            let lockedBlueprintCount = 0;
            recipes.forEach(recipe => {
                if(recipe.type === 'cooking') return; 
                if(!known.includes(recipe.id) && recipe.lvl > 1) {
                    lockedBlueprintCount++;
                    return;
                }
                if(!matchFilter(recipe)) return;

                // Zelt-Rezept ausblenden, wenn schon vorhanden (da permanent)
                if (recipe.out === 'camp_kit') {
                    const hasKit = Game.state.inventory.some(i => i.id === 'camp_kit');
                    const hasBuilt = !!Game.state.camp;
                    if (hasKit || hasBuilt) return;
                }

                const outId = recipe.out === 'AMMO' ? 'ammo' : recipe.out;
                const outItem = (recipe.out === 'AMMO' ? (Game.items['ammo'] || {name: "Munition"}) : Game.items[recipe.out]) || {name: "Unbekanntes Item"};
                let reqHtml = '';
                let canCraft = true;
                
                for(let reqId in recipe.req) {
                    const countNeeded = recipe.req[reqId];
                    const invHave = Game.state.inventory.reduce((n, i) => n + (i.id === reqId ? i.count : 0), 0);
                    const reqDef = Game.items[reqId];
                    const fromEquippedBp = Boolean(outItem.type === 'back' && reqDef && reqDef.type === 'back' && invHave < countNeeded && Game.state.equip && Game.state.equip.back && Game.state.equip.back.id === reqId);
                    const eqSlot = reqDef && (reqDef.type === 'weapon' ? 'weapon' : (reqDef.type === 'body' ? 'body' : null));
                    const fromEquippedGear = Boolean(!fromEquippedBp && eqSlot && countNeeded === 1 && invHave === 0 && outItem.type === reqDef.type && Game.state.equip && Game.state.equip[eqSlot] && Game.state.equip[eqSlot].id === reqId);
                    const countHave = (fromEquippedBp || fromEquippedGear) ? countNeeded : invHave;
                    const reqName = reqDef ? reqDef.name : reqId;
                    let color = "text-green-400";
                    if (countHave < countNeeded) { canCraft = false; color = "text-red-400 font-bold"; }
                    reqHtml += `<div class="${color} text-xs uppercase">• ${reqName}: ${countHave}/${countNeeded}${(fromEquippedBp || fromEquippedGear) ? ' (ANGELEGT)' : ''}</div>`;
                }
                
                const lvlOk = (Game.state.lvl || 1) >= recipe.lvl;
                if(!lvlOk) { canCraft = false; reqHtml += `<div class="text-amber-400 text-xs mt-1 font-bold">🔒 Ab Level ${recipe.lvl}</div>`; }
                entries.push({ recipe, outId, outItem, reqHtml, canCraft, lvlOk });
            });

            entries.sort((a, b) => {
                if (a.canCraft !== b.canCraft) return a.canCraft ? -1 : 1;
                if (a.lvlOk !== b.lvlOk) return a.lvlOk ? -1 : 1;
                return (a.recipe.lvl || 1) - (b.recipe.lvl || 1);
            });

            let firstCraftPreview = null;
            entries.forEach(({ recipe, outId, outItem, reqHtml, canCraft }) => {
                const countLabel = (recipe.count || 1) > 1 ? `${recipe.count}× ` : (recipe.out === 'AMMO' ? '10× ' : '');
                const statBits = [];
                if (outItem.baseDmg) statBits.push(`${outItem.baseDmg} DMG`);
                if (outItem.def) statBits.push(`${outItem.def} DEF`);
                if (outItem.slots) statBits.push(`+${outItem.slots} Slots`);
                if (outItem.cost) statBits.push(`${outItem.cost * (recipe.count || 1)} KK`);
                const metaHtml = statBits.length ? `<span class="text-[11px] font-mono text-green-400/80 ml-1">(${statBits.join(' · ')})</span>` : '';
                const craftDef = { ...outItem, id: outId };
                const craftMeta = statBits.length ? statBits.join(' · ') : `Bauplan Lv.${recipe.lvl || 1}`;
                if (!firstCraftPreview) firstCraftPreview = { craftDef, craftMeta };

                const div = document.createElement('div');
                div.className = `border ${canCraft ? 'border-green-600 bg-[#020d02]' : 'border-green-900/50 bg-[#010601] opacity-60'} p-3 flex justify-between items-center gap-3`;
                div.onmouseenter = () => UI.previewCraftingItem3d(craftDef, null, craftMeta);
                div.innerHTML = `
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            ${UI.itemSymbol(outId, outItem.type, 'mittel')}
                            <div class="font-bold ${canCraft ? 'text-yellow-400' : 'text-green-700'} text-lg truncate">${countLabel}${outItem.name}${metaHtml}</div>
                        </div>
                        <div class="grid grid-cols-2 gap-x-4 mt-1 border-l-2 border-green-800 pl-2">${reqHtml}</div>
                    </div>
                    <button type="button" class="action-button text-sm px-4 py-2 font-bold shrink-0" onclick="Game.craftItem('${recipe.id}')" ${canCraft ? '' : 'disabled'}>FERTIGEN</button>
                `;
                listContent.appendChild(div);
            });
            if (firstCraftPreview && typeof UI.previewCraftingItem3d === 'function') {
                UI.previewCraftingItem3d(firstCraftPreview.craftDef, null, firstCraftPreview.craftMeta);
            }
            if(entries.length === 0) listContent.innerHTML += '<div class="text-green-700 italic mt-10 text-center">Keine passenden Baupläne in dieser Kategorie.</div>';
            if (lockedBlueprintCount > 0) {
                const lockHint = document.createElement('div');
                lockHint.className = 'text-[11px] font-mono text-amber-300/85 border border-amber-900/60 bg-[#0b0800] px-3 py-2 mt-2';
                lockHint.textContent = `🔒 ${lockedBlueprintCount} weitere Spezial-Baupläne lassen sich über das Schwarze Brett (Boss-Kopfgelder) & Bauplan-Funde freischalten.`;
                listContent.appendChild(lockHint);
            }
        } else if (tab === 'mod') {
            const modsInInv = [];
            const armorModsInInv = [];
            (Game.state.inventory || []).forEach((item, idx) => {
                const def = Game.items && Game.items[item.id];
                if (def && def.type === 'weapon_mod' && item.count > 0) modsInInv.push({ idx, item, def });
                if (def && def.type === 'armor_mod' && item.count > 0) armorModsInInv.push({ idx, item, def });
            });

            const weapons = [];
            const eq = Game.state.equip && Game.state.equip.weapon;
            if (eq && eq.id && eq.id !== 'fists') weapons.push({ targetType: 'equip', targetIndex: 0, item: eq, equipped: true });
            (Game.state.inventory || []).forEach((item, idx) => {
                const def = Game.items && Game.items[item.id];
                if (def && def.type === 'weapon' && item.id !== 'fists') weapons.push({ targetType: 'inv', targetIndex: idx, item, equipped: false });
            });

            const armors = [];
            const armorSlots = ['body', 'head', 'arms', 'legs', 'feet', 'back'];
            armorSlots.forEach(slot => {
                const a = Game.state.equip && Game.state.equip[slot];
                if (a && a.id) armors.push({ targetType: 'equip', targetIndex: slot, item: a, equipped: true, slot });
            });
            (Game.state.inventory || []).forEach((item, idx) => {
                const def = Game.items && Game.items[item.id];
                if (def && armorSlots.includes(def.type)) armors.push({ targetType: 'inv', targetIndex: idx, item, equipped: false, slot: def.type });
            });

            const buildUpgradeBox = (item, targetType, targetArg) => {
                if (!window.EquipmentUpgrade || !window.EquipmentUpgrade.getCategory(item)) return '';
                const lvl = window.EquipmentUpgrade.getLevel(item);
                const maxLvl = window.EquipmentUpgrade.MAX_LEVEL;
                const curSummary = lvl > 0 ? window.EquipmentUpgrade.getBonusSummary(item, lvl) : 'Basisstufe +0';
                if (lvl >= maxLvl) {
                    return `<div class="border border-yellow-600/70 bg-yellow-950/20 px-2 py-1.5 text-xs flex items-center justify-between gap-2">
                        <span class="text-yellow-300 font-bold">⬆️ UPGRADE +5/${maxLvl} (MAX) · ${curSummary}</span>
                    </div>`;
                }
                const check = window.EquipmentUpgrade.canAfford(item, Game.state);
                const tier = check.tier || window.EquipmentUpgrade.getCost(lvl + 1);
                const reqText = tier ? [
                    `${tier.caps} KK`,
                    ...Object.entries(tier.req).map(([mId, qty]) => {
                        const have = (Game.state.inventory || []).reduce((s, e) => s + (e && e.id === mId ? (Number(e.count) || 0) : 0), 0);
                        const nm = (Game.items && Game.items[mId] && Game.items[mId].name) || mId;
                        return `<span class="${have >= qty ? 'text-green-300' : 'text-red-400'}">${qty}× ${nm} (${have}/${qty})</span>`;
                    })
                ].join(' · ') : '';
                const nextSummary = window.EquipmentUpgrade.getBonusSummary(item, lvl + 1);
                return `<div class="border border-cyan-800/70 bg-[#021210] px-2 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-cyan-300 font-bold">⬆️ UPGRADE +${lvl} → +${lvl + 1} <span class="text-[#39ff14] font-normal">(${nextSummary})</span></div>
                        <div class="text-[10px] font-mono text-green-400/90">${reqText}</div>
                    </div>
                    <button type="button" class="action-button px-2.5 py-1 text-xs font-bold border-cyan-400 text-cyan-300 shrink-0" ${check.ok ? '' : 'disabled'}
                        onclick="window.EquipmentUpgrade.upgrade('${targetType}', ${targetArg}); UI.renderCrafting('mod');">AUFRÜSTEN +${lvl + 1}</button>
                </div>`;
            };

            const wMaxMods = (window.WeaponMods && window.WeaponMods.MAX_MODS) || 4;
            const wSecTitle = document.createElement('div');
            wSecTitle.className = 'text-xs text-yellow-400 font-bold tracking-widest uppercase border-b border-green-900 pb-1';
            wSecTitle.textContent = `🔫 WAFFEN-MODDING & UPGRADES (bis ${wMaxMods} Mods · +0..+5)`;
            listContent.appendChild(wSecTitle);

            let firstModPreview = null;
            if (weapons.length === 0) {
                const emptyW = document.createElement('div');
                emptyW.className = 'text-center text-green-700 p-3 border border-green-900 bg-[#020a02] text-xs';
                emptyW.textContent = 'Keine moddbare Waffe ausgerüstet oder im Rucksack (Fäuste sind nicht moddbar).';
                listContent.appendChild(emptyW);
            } else {
                weapons.forEach(entry => {
                    const w = entry.item;
                    const def = Game.items[w.id] || {};
                    const stats = (typeof Combat !== 'undefined' && Combat.getWeaponStats) ? Combat.getWeaponStats(w) : { dmg: def.baseDmg || 2 };
                    const wName = (w.props && w.props.name) || w.name || def.name || w.id;
                    const upgLvl = window.EquipmentUpgrade ? window.EquipmentUpgrade.getLevel(w) : 0;
                    const installed = w.mods && typeof w.mods === 'object' ? Object.entries(w.mods).filter(([, v]) => !!v) : [];

                    const card = document.createElement('div');
                    card.className = "border-2 border-green-700 bg-[#020d02] p-3 space-y-2";
                    const wMeta = `DMG ${stats.dmg || def.baseDmg || 2} · Mods ${installed.length}/${wMaxMods}`;
                    if (!firstModPreview) firstModPreview = { def: { ...def, id: w.id }, item: w, meta: wMeta };
                    card.onmouseenter = () => UI.previewCraftingItem3d({ ...def, id: w.id }, w, wMeta);

                    const installedHtml = installed.length === 0
                        ? `<div class="text-xs text-green-700 italic">Noch keine Mods verbaut (0/${wMaxMods} Slots belegt)</div>`
                        : installed.map(([slot, mId]) => {
                            const mDef = Game.items[mId] || { name: mId };
                            const slotName = (window.WeaponMods && window.WeaponMods.SLOT_LABELS[slot]) || slot;
                            return `<div class="flex items-center justify-between gap-2 bg-black/60 border border-green-800 px-2 py-1 text-xs">
                                <div class="min-w-0">
                                    <div class="text-[#39ff14] font-bold truncate">[${slotName}] ${mDef.name}</div>
                                    ${mDef.vatsAbility ? `<div class="text-[10px] text-yellow-400/90 truncate">V.A.T.S.: ${mDef.vatsAbility}</div>` : ''}
                                </div>
                                <button type="button" class="text-red-400 hover:text-red-300 border border-red-800 px-2 py-0.5 shrink-0 font-bold"
                                    onclick="window.WeaponMods.removeMod('${entry.targetType}', ${entry.targetIndex}, '${slot}'); UI.renderCrafting('mod');">AUSBAUEN</button>
                            </div>`;
                        }).join('');

                    const wCatRaw = (window.WeaponMods && window.WeaponMods.getWeaponCategory) ? window.WeaponMods.getWeaponCategory(w.id) : null;
                    const wCatLabel = wCatRaw === 'energy' ? 'ENERGIE' : (wCatRaw === 'melee' ? 'NAHKAMPF' : 'BALLISTIK');
                    const compatibleMods = modsInInv.filter(m => window.WeaponMods && window.WeaponMods.isCompatible(w, m.def));
                    const availHtml = compatibleMods.length === 0
                        ? `<div class="text-xs text-green-700">${modsInInv.length === 0
                            ? 'Keine Waffen-Mods im Rucksack — fertige welche unter HERSTELLEN oder kaufe sie bei Karawanen (N).'
                            : `Kein Mod im Rucksack passt zu ${wCatLabel} (z. B. Klinge = Nahkampf, Spule = Energie, Verschluss = Ballistik).`}</div>`
                        : compatibleMods.map(m => {
                            const hasInSlot = w.mods && w.mods[m.def.modSlot];
                            const fullSlots = !hasInSlot && installed.length >= wMaxMods;
                            const label = hasInSlot ? 'ERSETZEN' : 'EINBAUEN';
                            return `<div class="flex items-center justify-between gap-2 bg-[#011401] border border-green-700/70 px-2 py-1.5 text-xs">
                                <div class="flex items-center gap-2 min-w-0">
                                    ${UI.itemSymbol(m.item.id, 'weapon_mod', 'klein')}
                                    <div class="min-w-0">
                                        <div class="text-yellow-300 font-bold truncate">${m.def.name} (x${m.item.count})</div>
                                        <div class="text-[10px] text-green-400/80 truncate">${m.def.vatsAbility ? 'V.A.T.S.: ' + m.def.vatsAbility : m.def.desc}</div>
                                    </div>
                                </div>
                                <button type="button" class="action-button px-2.5 py-1 text-xs font-bold shrink-0" ${fullSlots ? 'disabled' : ''}
                                    onclick="window.WeaponMods.installMod('${entry.targetType}', ${entry.targetIndex}, ${m.idx}); UI.renderCrafting('mod');">${label}</button>
                            </div>`;
                        }).join('');

                    card.innerHTML = `
                        <div class="flex items-center justify-between gap-2 border-b border-green-900 pb-2">
                            <div class="flex items-center gap-2 min-w-0">
                                ${UI.itemSymbol(w.id, 'weapon', 'mittel')}
                                <div class="min-w-0">
                                    <div class="font-bold text-lg text-yellow-400 truncate">${wName} ${entry.equipped ? '<span class="text-xs text-[#39ff14]">[AUSGERÜSTET]</span>' : ''}</div>
                                    <div class="text-xs text-green-400 font-mono">DMG: <span class="text-[#39ff14] font-bold">${stats.dmg}</span> | STUFE: <span class="text-cyan-300">+${upgLvl}</span> | MODS: ${installed.length}/${wMaxMods} | <span class="text-cyan-300">${wCatLabel}</span></div>
                                    ${w.props && w.props.modSynergy ? `<div class="text-[10px] text-cyan-300 font-mono">★ SYNERGIE: ${w.props.modSynergy}</div>` : ''}
                                    ${w.props && w.props.legendaryLabel ? `<div class="text-[10px] text-yellow-300 font-mono">🌟 ${w.props.legendaryLabel}: ${w.props.legendaryDesc || ''}</div>` : ''}
                                </div>
                            </div>
                        </div>
                        ${buildUpgradeBox(w, entry.targetType, entry.targetIndex)}
                        <div class="space-y-1">${installedHtml}</div>
                        <div class="pt-1 border-t border-green-900/60 space-y-1">${availHtml}</div>
                    `;
                    listContent.appendChild(card);
                });
            }

            const aMaxMods = (window.ArmorMods && window.ArmorMods.MAX_MODS) || 3;
            const aSecTitle = document.createElement('div');
            aSecTitle.className = 'text-xs text-cyan-300 font-bold tracking-widest uppercase border-b border-green-900 pt-3 pb-1';
            aSecTitle.textContent = `🛡️ RÜSTUNGS- & RUCKSACK-MODDING & UPGRADES (bis ${aMaxMods} Mods · +0..+5)`;
            listContent.appendChild(aSecTitle);

            if (armors.length === 0) {
                const emptyA = document.createElement('div');
                emptyA.className = 'text-center text-green-700 p-3 border border-green-900 bg-[#020a02] text-xs';
                emptyA.textContent = 'Keine Rüstung oder Rucksack vorhanden.';
                listContent.appendChild(emptyA);
            } else {
                armors.forEach(entry => {
                    const a = entry.item;
                    const def = Game.items[a.id] || {};
                    const aName = (a.props && a.props.name) || a.name || def.name || a.id;
                    const upgLvl = window.EquipmentUpgrade ? window.EquipmentUpgrade.getLevel(a) : 0;
                    const installed = a.mods && typeof a.mods === 'object' ? Object.entries(a.mods).filter(([, v]) => !!v) : [];
                    const totalDef = (typeof a.def === 'number' ? a.def : (def.def || 0)) + ((a.props && a.props.modDef) || 0) + ((a.props && a.props.upgradeDef) || 0) + ((a.props && a.props.legendaryDef) || 0);
                    const targetArg = entry.targetType === 'equip' ? `'${entry.targetIndex}'` : entry.targetIndex;

                    const card = document.createElement('div');
                    card.className = 'border-2 border-cyan-800/80 bg-[#020d02] p-3 space-y-2';
                    const aMeta = `DEF ${totalDef} · Mods ${installed.length}/${aMaxMods}`;
                    if (!firstModPreview) firstModPreview = { def: { ...def, id: a.id }, item: a, meta: aMeta };
                    card.onmouseenter = () => UI.previewCraftingItem3d({ ...def, id: a.id }, a, aMeta);

                    const installedHtml = installed.length === 0
                        ? `<div class="text-xs text-green-700 italic">Noch keine Rüstungs-Mods verbaut (0/${aMaxMods})</div>`
                        : installed.map(([slot, mId]) => {
                            const mDef = Game.items[mId] || { name: mId };
                            const slotName = (window.ArmorMods && window.ArmorMods.SLOT_LABELS[slot]) || slot;
                            return `<div class="flex items-center justify-between gap-2 bg-black/60 border border-cyan-900 px-2 py-1 text-xs">
                                <div class="min-w-0">
                                    <div class="text-[#39ff14] font-bold truncate">[${slotName}] ${mDef.name}</div>
                                    <div class="text-[10px] text-cyan-300/90 truncate">${mDef.desc || ''}</div>
                                </div>
                                <button type="button" class="text-red-400 hover:text-red-300 border border-red-800 px-2 py-0.5 shrink-0 font-bold"
                                    onclick="window.ArmorMods.removeMod('${entry.targetType}', ${targetArg}, '${slot}'); UI.renderCrafting('mod');">AUSBAUEN</button>
                            </div>`;
                        }).join('');

                    const compatibleAMods = armorModsInInv.filter(m => window.ArmorMods && window.ArmorMods.isCompatible(a, m.def));
                    const availAHtml = compatibleAMods.length === 0
                        ? '<div class="text-xs text-green-800">Keine passenden Rüstungs-Mods im Rucksack (Tab HERSTELLEN).</div>'
                        : compatibleAMods.map(m => {
                            const hasInSlot = a.mods && a.mods[m.def.modSlot];
                            const fullSlots = !hasInSlot && installed.length >= aMaxMods;
                            const label = hasInSlot ? 'ERSETZEN' : 'MONTIEREN';
                            return `<div class="flex items-center justify-between gap-2 bg-[#011401] border border-cyan-700/70 px-2 py-1.5 text-xs">
                                <div class="flex items-center gap-2 min-w-0">
                                    ${UI.itemSymbol(m.item.id, 'armor_mod', 'klein')}
                                    <div class="min-w-0">
                                        <div class="text-yellow-300 font-bold truncate">${m.def.name} (x${m.item.count})</div>
                                        <div class="text-[10px] text-green-400/80 truncate">${m.def.desc}</div>
                                    </div>
                                </div>
                                <button type="button" class="action-button px-2.5 py-1 text-xs font-bold shrink-0" ${fullSlots ? 'disabled' : ''}
                                    onclick="window.ArmorMods.installMod('${entry.targetType}', ${targetArg}, ${m.idx}); UI.renderCrafting('mod');">${label}</button>
                            </div>`;
                        }).join('');

                    const aCatLabel = entry.slot === 'back' ? 'RUCKSACK' : 'RÜSTUNG';
                    card.innerHTML = `
                        <div class="flex items-center justify-between gap-2 border-b border-green-900 pb-2">
                            <div class="flex items-center gap-2 min-w-0">
                                ${UI.itemSymbol(a.id, entry.slot, 'mittel')}
                                <div class="min-w-0">
                                    <div class="font-bold text-lg text-cyan-300 truncate">${aName} ${entry.equipped ? '<span class="text-xs text-[#39ff14]">[AUSGERÜSTET]</span>' : ''}</div>
                                    <div class="text-xs text-green-400 font-mono">DEF: <span class="text-[#39ff14] font-bold">${totalDef}</span> | STUFE: <span class="text-cyan-300">+${upgLvl}</span> | MODS: ${installed.length}/${aMaxMods} | <span class="text-cyan-300">${aCatLabel}</span></div>
                                    ${a.props && a.props.legendaryLabel ? `<div class="text-[10px] text-yellow-300 font-mono">🌟 ${a.props.legendaryLabel}: ${a.props.legendaryDesc || ''}</div>` : ''}
                                </div>
                            </div>
                        </div>
                        ${buildUpgradeBox(a, entry.targetType, targetArg)}
                        <div class="space-y-1">${installedHtml}</div>
                        <div class="pt-1 border-t border-green-900/60 space-y-1">${availAHtml}</div>
                    `;
                    listContent.appendChild(card);
                });
            }

            if (window.LegendaryForge) {
                const modCount = window.LegendaryForge.getModuleCount(Game.state);
                const canAffordForge = modCount >= 1 && (Game.state.caps || 0) >= window.LegendaryForge.CAPS_COST;
                const fTitle = document.createElement('div');
                fTitle.className = 'text-xs text-yellow-300 font-bold tracking-widest uppercase border-b border-yellow-800 pt-3 pb-1';
                fTitle.textContent = `🌟 LEGENDÄRE VEREDELUNG (1× Legendäres Modul [vorhanden: ${modCount}] + ${window.LegendaryForge.CAPS_COST} KK)`;
                listContent.appendChild(fTitle);

                const forgeBox = document.createElement('div');
                forgeBox.id = 'legendary-forge-panel';
                forgeBox.className = 'border border-yellow-700/80 bg-[#0d0901] p-3 space-y-1.5';
                const forgeRows = [
                    ...weapons.map(entry => {
                        const w = entry.item;
                        const def = Game.items[w.id] || {};
                        const nm = (w.props && w.props.name) || w.name || def.name || w.id;
                        const hasAffix = Boolean(w.props && w.props.legendaryAffix);
                        return `<div class="flex items-center justify-between gap-2 text-xs bg-black/60 border border-yellow-900/60 px-2 py-1.5">
                            <div class="min-w-0">
                                <div class="text-yellow-300 font-bold truncate">⚔️ ${nm}</div>
                                <div class="text-[10px] text-green-400/80 truncate">${hasAffix ? `${w.props.legendaryLabel} (${w.props.legendaryDesc})` : 'Noch nicht veredelt — verleiht zufälligen Legendär-Affix'}</div>
                            </div>
                            <button type="button" class="action-button px-2.5 py-1 text-xs font-bold border-yellow-500 text-yellow-300 shrink-0" ${canAffordForge ? '' : 'disabled'}
                                onclick="window.LegendaryForge.forgeWeapon('${entry.targetType}', ${entry.targetIndex}); UI.renderCrafting('mod');">${hasAffix ? 'NEU ROLLEN ★' : 'VEREDELN ★'}</button>
                        </div>`;
                    }),
                    ...armors.map(entry => {
                        const a = entry.item;
                        const def = Game.items[a.id] || {};
                        const nm = (a.props && a.props.name) || a.name || def.name || a.id;
                        const hasAffix = Boolean(a.props && a.props.legendaryAffix);
                        const targetArg = entry.targetType === 'equip' ? `'${entry.targetIndex}'` : entry.targetIndex;
                        return `<div class="flex items-center justify-between gap-2 text-xs bg-black/60 border border-yellow-900/60 px-2 py-1.5">
                            <div class="min-w-0">
                                <div class="text-cyan-300 font-bold truncate">🛡️ ${nm}</div>
                                <div class="text-[10px] text-green-400/80 truncate">${hasAffix ? `${a.props.legendaryLabel} (${a.props.legendaryDesc})` : 'Noch nicht veredelt — verleiht Legendär-Schutzbonus'}</div>
                            </div>
                            <button type="button" class="action-button px-2.5 py-1 text-xs font-bold border-yellow-500 text-yellow-300 shrink-0" ${canAffordForge ? '' : 'disabled'}
                                onclick="window.LegendaryForge.forgeArmor('${entry.targetType}', ${targetArg}); UI.renderCrafting('mod');">${hasAffix ? 'NEU ROLLEN ★' : 'VEREDELN ★'}</button>
                        </div>`;
                    })
                ];
                forgeBox.innerHTML = forgeRows.length > 0
                    ? forgeRows.join('')
                    : '<div class="text-xs text-yellow-600">Keine veredelbare Waffe oder Rüstung vorhanden.</div>';
                listContent.appendChild(forgeBox);
            }

            if (modsInInv.length > 0 || armorModsInInv.length > 0) {
                const spareBox = document.createElement('div');
                spareBox.className = 'border border-green-900 bg-[#010901] p-3 mt-3 space-y-1.5';
                spareBox.innerHTML = `<div class="text-xs text-yellow-400 font-bold uppercase tracking-wider">Übrige Mods im Rucksack zerlegen</div>` +
                    modsInInv.map(m => `<div class="flex items-center justify-between gap-2 text-xs bg-black/50 border border-green-900/60 px-2 py-1">
                        <span class="text-green-300 truncate">${m.def.name} (x${m.item.count})</span>
                        <button type="button" class="text-yellow-400 border border-yellow-700 px-2 py-0.5 shrink-0 font-bold" onclick="window.WeaponMods.scrapMod(${m.idx}); UI.renderCrafting('mod');">ZERLEGEN</button>
                    </div>`).join('') +
                    armorModsInInv.map(m => `<div class="flex items-center justify-between gap-2 text-xs bg-black/50 border border-cyan-900/60 px-2 py-1">
                        <span class="text-cyan-300 truncate">${m.def.name} (x${m.item.count})</span>
                        <button type="button" class="text-yellow-400 border border-yellow-700 px-2 py-0.5 shrink-0 font-bold" onclick="window.ArmorMods.scrapMod(${m.idx}); UI.renderCrafting('mod');">ZERLEGEN</button>
                    </div>`).join('');
                listContent.appendChild(spareBox);
            }
            if (firstModPreview && typeof UI.previewCraftingItem3d === 'function') {
                UI.previewCraftingItem3d(firstModPreview.def, firstModPreview.item, firstModPreview.meta);
            }
        } else {
            // SCRAP LIST
            let scrappables = [];
            Game.state.inventory.forEach((item, idx) => {
                const def = Game.items[item.id];
                if(!def) return;
                
                // [FIX] Camp Kit nicht zerlegbar machen
                if (item.id === 'junk_metal' || item.id === 'camp_kit') return;
                if (def.type === 'blueprint') return;

                if (['weapon','body','head','legs','feet','arms','junk'].includes(def.type)) {
                    scrappables.push({idx, item, def});
                }
            });

            if(scrappables.length === 0) {
                listContent.innerHTML = '<div class="text-center text-green-700 mt-10 p-4 border border-green-900 bg-[#020a02]">Kein zerlegbarer Schrott im Inventar.</div>';
            } else {
                scrappables.forEach(entry => {
                    const isLeg = Boolean(entry.item.isLegendary || (entry.item.props && entry.item.props.legendaryAffix));
                    const hasMods = Boolean(entry.item.mods && Object.values(entry.item.mods).some(Boolean));
                    let estValue = entry.def.cost || 10;
                    if (isLeg) estValue *= 2;
                    const perkLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('scrapper') : 0;
                    const mcLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('master_crafter') : 0;
                    const estScrap = Math.max(1, Math.floor(estValue / 10)) + perkLvl + mcLvl;
                    const isComplex = ['weapon', 'junk', 'tool'].includes(entry.def.type);
                    const yieldParts = [`~${estScrap}× Schrottmetall`];
                    if (isComplex) yieldParts.push(mcLvl >= 2 ? '1+ Schrauben' : 'Chance auf Schrauben');
                    if (estValue >= 100) yieldParts.push('Chance auf Plastik');
                    const bonusBadges = [
                        `<span class="text-[10px] font-mono px-1.5 py-0.5 border border-green-800 text-green-300 bg-black/50">Ertrag: ${yieldParts.join(' · ')}</span>`,
                        isLeg ? '<span class="text-[10px] font-mono px-1.5 py-0.5 border border-yellow-500 text-yellow-300 bg-yellow-950/30">★ +1× LEGENDÄRES MODUL</span>' : '',
                        hasMods ? '<span class="text-[10px] font-mono px-1.5 py-0.5 border border-cyan-600 text-cyan-300 bg-cyan-950/30">🔧 RETTET VERBAUTE MODS</span>' : ''
                    ].filter(Boolean).join(' ');
                    const div = document.createElement('div');
                    div.className = `flex justify-between items-center p-3 border ${isLeg ? 'border-yellow-500 bg-yellow-950/15' : 'border-green-700 bg-[#020d02]'} gap-3`;
                    div.innerHTML = `
                        <div class="min-w-0 flex-1">
                            ${UI.itemReihe(entry.item, entry.def, isLeg ? 'text-yellow-300' : 'text-yellow-400', 'mittel')}
                            <div class="flex flex-wrap gap-1 mt-1">${bonusBadges}</div>
                        </div>
                        <button type="button" class="action-button px-3 py-1 text-sm font-bold border-yellow-500 text-yellow-400 shrink-0" onclick="Game.scrapItem(${entry.idx})">ZERLEGEN</button>
                    `;
                    listContent.appendChild(div);
                });
            }
        }
    },

    // ==========================================
    // === CITY HUB ===
    // ==========================================
    renderCity: function(cityId) {
        const view = document.getElementById('view-container');
        if(!view) return;
        view.innerHTML = ''; 
        
        const cid = cityId || (Game.state && Game.state.currentCityId) || 'rusty_springs';
        Game.state.view = 'city';
        Game.state.currentCityId = cid;

        const cityData = {
            'rusty_springs': {
                name: "RUSTY SPRINGS",
                badge: "HANDELSZENTRUM",
                pop: 142, sec: "HOCH", rad: "NIEDRIG",
                traderName: "MOIRAS HANDELSPOSTEN",
                traderSub: "Waffen • Munition • An- & Verkauf",
                specialty: "Größtes Handelskreuz des Ödlands: breites Waffen-, Munitions- & Schrott-Sortiment plus exklusive Karawanen-Fundbörse (Material-Kiste 1× pro Level).",
                activities: [
                    "Moiras Handelsposten: Waffen, Munition & Werkzeuge an-/verkaufen (Ruf senkt Preise um bis zu 25%).",
                    "Karawanen-Fundbörse: 1× pro Stufe Materialpaket (4× Schrottmetall, 3× Schrauben, 2× Kleber, +25 XP, +8 Ruf) für 30 KK.",
                    "Klinik, Werkbank (Fertigen/Modden/Zerlegen), Stadtplatz, Schwarzes Brett (+15 Ruf/Auftrag), Begleiter-Treff & Karawanen-Tor."
                ],
                flairs: [
                    "Die Luft riecht nach Rost, Schweiß und Ozon.",
                    "Ein alter Generator brummt im Takt der Marktrufe.",
                    "Karawanen-Treiber feilschen lautstark über Munition.",
                    "Der sicherste Handelsplatz im zentralen Ödland.",
                    "Metallplatten scheppern, als Schmiede Schrott einschmelzen."
                ]
            },
            'new_arroyo': {
                name: "OASE NEU-ARROYO",
                badge: "HYDROPONIK-ZUFLUCHT",
                pop: 96, sec: "MITTEL", rad: "NULL",
                traderName: "BOTANIK-BASAR",
                traderSub: "Medizin • Proviant • Vorräte & Tausch",
                specialty: "Strahlungsfreie Medizin- & Proviant-Oase: günstige Heilquelle (+35 TP & -35 RAD) und Hydroponik-Ernte (gratis Stimpack/RadAway + XP +12 Ruf je Stufe).",
                activities: [
                    "Botanik-Basar: Spezialisiert auf Heilmittel, RadAway, Nahrung & saubere Vorräte.",
                    "Oasen-Heilquelle: Günstige Sofort-Erholung (+35 TP & -35 RAD, Basis 10 KK – halbiert ab Ruf Verbündeter).",
                    "Hydroponik-Ernte: 1× pro Stufe kostenlos mitarbeiten für +1× Stimpack/RadAway, +25 XP & +12 Ruf.",
                    "Kräuter-Klinik, Werkbank, Stadtplatz, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor."
                ],
                flairs: [
                    "Kühler Sprühnebel steigt aus den Gewächshaus-Kuppeln.",
                    "Plätscherndes Wasser übertönt das Heulen des Ödlandwinds.",
                    "Grüne Farne und saubere Luft geben neue Kraft.",
                    "Kinder lachen am Brunnen, während Händler Körbe tragen.",
                    "Ein ruhiges Refugium voller gereinigter Quellen."
                ]
            },
            'steel_citadel': {
                name: "STAHL-ZITADELLE",
                badge: "GEPANZERTE BASTION",
                pop: 215, sec: "SEHR HOCH", rad: "NIEDRIG",
                traderName: "ZITADELLEN-WAFFENKAMMER",
                traderSub: "Rüstung • Energie-Munition • Mods & Handel",
                specialty: "Militärische Hightech-Bastion: Energie-Waffen, Rüstungs-Mods, Taktik-Simulator (+45 XP/Stufe) und Stählerner Ring (Sparring: +65 KK, +45 XP, +15 Ruf).",
                activities: [
                    "Zitadellen-Waffenkammer: Fokus auf schwere Rüstung, Energie-Munition & Waffen-/Rüstungs-Mods.",
                    "Taktik-Simulator: 1× pro Stufe Gefechtsübung für +45 XP & +6 Ruf (Basis 20 KK – mit Ruf rabattiert).",
                    "Stählerner Ring: 1× pro Stufe 3-Runden-Übungsturnier um +65 KK, +45 XP & +15 Ruf.",
                    "Zitadellen-Medbay, Panzer-Werkbank, Stadtplatz, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor."
                ],
                flairs: [
                    "Schwere Stiefel hallen über die Stahlstege der Bastion.",
                    "Eine Radarschüssel surrt über dem Kommandoturm.",
                    "Funkgeräte knistern mit Meldungen aus allen Sektoren.",
                    "Techniker schrauben funkensprühend an alten Kampfanzügen.",
                    "Unter den Panzertoren herrscht eiserne Ordnung."
                ]
            }
        };

        const data = cityData[cid] || cityData['rusty_springs'];
        const flair = data.flairs[Math.floor(Math.random() * data.flairs.length)];
        const hour = Math.floor((Game.state.worldTime || 480) / 60) % 24;
        const timeMood = (hour >= 21 || hour < 5)
            ? "🌙 Nachtwachen prüfen Laternen & Torverriegelung"
            : (hour >= 17 ? "🌆 Abendbetrieb – Arbeiter strömen zum Stadtplatz" : "☀️ Reger Tagesbetrieb auf den Straßen");
        const weatherType = (Game.state.weather && Game.state.weather.type) || 'clear';
        const weatherMood = weatherType === 'radstorm' ? ' · ☢️ Schutzschilde gegen Staubsturm aktiv'
            : (weatherType === 'rain' ? ' · 🌧️ Leichter Regen auf Blechdächern' : '');

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";

        const repPts = (window.CityReputation && typeof window.CityReputation.get === 'function') ? window.CityReputation.get(Game.state, cid) : 0;
        const repRank = (window.CityReputation && typeof window.CityReputation.getRank === 'function') ? window.CityReputation.getRank(Game.state, cid) : { label: 'FREMDER', color: 'text-green-500', shopFactor: 1, serviceFactor: 1, freeTravel: false };
        const faction = (window.CityReputation && typeof window.CityReputation.getFactionProfile === 'function') ? window.CityReputation.getFactionProfile(cid) : { name: 'Stadt-Fraktion', motto: '' };
        const factionProg = (window.CityReputation && typeof window.CityReputation.getFactionProgress === 'function')
            ? window.CityReputation.getFactionProgress(Game.state, cid)
            : { completedCount: 0, totalCount: 2, activeQuest: null, title: null };
        const cityUpgLvl = (window.CityReputation && typeof window.CityReputation.getUpgradeLevel === 'function') ? window.CityReputation.getUpgradeLevel(Game.state, cid) : 0;
        const cityUpgCheck = (window.CityReputation && typeof window.CityReputation.canUpgradeCity === 'function') ? window.CityReputation.canUpgradeCity(Game.state, cid) : { ok: false, reason: '' };
        const sellBonusPct = Math.round(((window.CityReputation && typeof window.CityReputation.getSellBonusFactor === 'function') ? window.CityReputation.getSellBonusFactor(Game.state, cid) - 1 : 0) * 100);
        const svcFactor = repRank.serviceFactor || 1;
        const shopDiscountPct = Math.round((1 - (repRank.shopFactor || 1)) * 100);
        const svcDiscountPct = Math.round((1 - svcFactor) * 100);
        const nextThreshold = repPts < 25 ? { need: 25, label: 'BEKANNTER (10% Handel / -20% Dienste)' }
            : (repPts < 60 ? { need: 60, label: 'VERBÜNDETER (18% Handel / -50% Dienste / Gratis-Karawane)' }
            : (repPts < 100 ? { need: 100, label: 'EHRENBÜRGER (25% Handel / -50% Dienste / Gratis-Karawane)' } : null));
        if (!Game.state._seenCityBriefing || typeof Game.state._seenCityBriefing !== 'object') Game.state._seenCityBriefing = {};
        const openBriefingByDefault = !Game.state._seenCityBriefing[cid];
        Game.state._seenCityBriefing[cid] = true;

        const header = document.createElement('div');
        header.className = "pip-header text-left city-header-art";
        
        const cityImg = cid === 'steel_citadel'
            ? 'assets/town-citadel.jpg'
            : (cid === 'new_arroyo' ? 'assets/town-oasis.jpg' : 'assets/town-rusty.jpg');
        header.innerHTML = `
            <div class="flex justify-between items-start gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                    <img src="${cityImg}" alt="${data.name}" class="w-12 h-12 object-cover rounded shrink-0 artwork-soft">
                    <div class="min-w-0">
                        <div class="text-[10px] font-mono text-cyan-300 tracking-widest uppercase">${data.badge}</div>
                        <h1 class="pip-title leading-none">${data.name}</h1>
                        <div class="text-green-500 text-xs italic mt-0.5 font-mono truncate">"${flair}"</div>
                        <div class="text-[11px] font-mono text-green-300/80 mt-0.5">${timeMood}${weatherMood}</div>
                    </div>
                </div>
                <div class="flex items-start gap-2 shrink-0">
                    <div class="pip-subpanel px-2.5 py-1 flex flex-col items-end">
                        <span class="text-[10px] text-green-500 font-bold tracking-widest">VERMÖGEN</span>
                        <span class="text-xl text-yellow-400 font-bold font-vt323 tracking-wider leading-none">${Game.state.caps} KK</span>
                    </div>
                    <button type="button" class="action-button pip-back-btn" onclick="Game.leaveCity()">ZURÜCK</button>
                </div>
            </div>

            <div class="flex flex-wrap gap-2 mt-2 pt-2 border-t border-green-900/60 text-xs font-mono uppercase tracking-widest">
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">POP: <span class="text-[#39ff14] font-bold">${data.pop}</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">SEC: <span class="text-[#39ff14] font-bold">${data.sec}</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">RAD: <span class="text-yellow-400 font-bold">${data.rad}</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-cyan-800">RUF: <span class="${repRank.color} font-bold">${repRank.label} (${repPts})</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-yellow-700/80">FRAKTION: <span class="text-yellow-300 font-bold">${faction.name} · AUSBAU ${cityUpgLvl}/3</span></div>
                ${(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && window.TownHub) ? `<button type="button" id="btn-enter-3d-town-walk" class="ml-auto action-button px-2.5 py-0.5 text-xs border-[#39ff14] text-[#39ff14] font-bold">🚶 IN 3D-STADT HERUMLAUFEN</button>` : ''}
            </div>

            <div id="city-faction-upgrade-bar" class="mt-2 border border-yellow-700/60 bg-[#0b0902] rounded px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div>
                    <span class="text-yellow-300 font-bold">🏙️ STADT-AUSBAU (${faction.name} · Stufe ${cityUpgLvl}/3${factionProg.title ? ` · ★ ${factionProg.title.toUpperCase()}` : ''})</span>
                    <div class="text-green-300/85 text-[11px]">
                        Verkaufserlös: <span class="text-[#39ff14] font-bold">+${sellBonusPct}%</span> · 3D-Stadtplatz wächst mit jeder Ausbaustufe.
                    </div>
                    <div id="city-faction-quest-status" class="text-[11px] mt-0.5 ${factionProg.title ? 'text-yellow-300 font-bold' : 'text-cyan-300'}">
                        ${factionProg.activeQuest
                            ? `📌 Fraktions-Auftrag: ${factionProg.activeQuest.title} (${factionProg.activeQuest.progress || 0}/${factionProg.activeQuest.max || 1})`
                            : (factionProg.completedCount >= factionProg.totalCount
                                ? `✓ Alle ${factionProg.totalCount} Fraktions-Aufträge erfüllt — Ehrentitel: ${factionProg.title}`
                                : `⚑ Fraktions-Kette: ${factionProg.completedCount}/${factionProg.totalCount} abgeschlossen (ab Level 5–9 im Quest-Log)`)
                        }
                    </div>
                </div>
                ${cityUpgLvl >= 3
                    ? `<span class="px-2.5 py-1 border border-[#39ff14]/70 text-[#39ff14] font-bold">★ VOLL AUSGEBAUT</span>`
                    : `<button type="button" id="btn-city-upgrade" class="action-button px-3 py-1 text-xs font-bold ${cityUpgCheck.ok ? 'border-yellow-400 text-yellow-300' : 'border-red-900 text-red-400 opacity-80'}">
                        ${cityUpgCheck.def ? `AUSBAUEN STUFE ${cityUpgCheck.targetLevel}: ${cityUpgCheck.def.title} (${cityUpgCheck.def.caps} KK + ${cityUpgCheck.def.itemCount}× ${cityUpgCheck.def.itemName})` : 'AUSBAUEN'}
                    </button>`
                }
            </div>

            <details id="city-briefing-panel" class="mt-2 border border-cyan-800/70 bg-[#010d0a] rounded px-3 py-2 text-left" ${openBriefingByDefault ? 'open' : ''}>
                <summary class="cursor-pointer select-none flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
                    <span>ⓘ STADT-BRIEFING, BONI & RUF-VORTEILE (${repRank.label}: -${shopDiscountPct}% HANDEL${repRank.freeTravel ? ' · GRATIS-KARAWANE' : ''})</span>
                    <span class="text-[10px] text-green-500">[AUF-/ZUKLAPPEN]</span>
                </summary>
                <div class="mt-2 pt-2 border-t border-cyan-900/50 space-y-2 text-xs font-mono leading-relaxed text-green-200/90">
                    <div><span class="text-yellow-300 font-bold">★ STADT-SPEZIALITÄT:</span> ${data.specialty}</div>
                    <div>
                        <span class="text-cyan-300 font-bold">★ DEIN RUF (${repPts} PKT · ${repRank.label}):</span>
                        Handelsrabatt <span class="text-[#39ff14] font-bold">-${shopDiscountPct}%</span> · Stadt-Dienste <span class="text-[#39ff14] font-bold">-${svcDiscountPct}%</span> · Karawanen-Schnellreise: <span class="${repRank.freeTravel ? 'text-[#39ff14] font-bold' : 'text-yellow-300'}">${repRank.freeTravel ? 'GRATIS (0 KK)' : 'ab 120 KK je Distanz (gratis ab Verbündeter)'}</span>.
                        ${nextThreshold ? `<div class="text-green-400/80 mt-0.5">Nächste Stufe bei ${nextThreshold.need} Pkt (noch ${nextThreshold.need - repPts}): ${nextThreshold.label}. Ruf steigt durch Erstbesuch (+10), Kopfgeld-Aufträge (+15) & Stadt-Aktionen.</div>` : '<div class="text-yellow-300 mt-0.5">Maximaler Ruf in dieser Stadt erreicht!</div>'}
                    </div>
                    <div>
                        <span class="text-[#39ff14] font-bold">★ VERFÜGBARE ORTE & AKTIVITÄTEN:</span>
                        <ul class="list-disc pl-4 mt-0.5 space-y-0.5 text-green-300/85">
                            ${(data.activities || []).map(a => `<li>${a}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </details>
        `;
        const walk3dBtn = header.querySelector('#btn-enter-3d-town-walk');
        if (walk3dBtn) {
            walk3dBtn.onclick = () => {
                if (window.TownHub) {
                    const keepPos = window.TownHub.isActive(Game.state);
                    window.TownHub.enterHub(Game, cid, { keepSavedPos: true, keepSectorCache: keepPos, keepPlayerPos: keepPos });
                }
            };
        }
        const cityUpgBtn = header.querySelector('#btn-city-upgrade');
        if (cityUpgBtn) {
            cityUpgBtn.onclick = () => {
                if (window.CityReputation && window.CityReputation.upgradeCity(Game.state, cid)) {
                    UI.renderCity(cid);
                    if (typeof UI.update === 'function') UI.update();
                    if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.syncScene === 'function') {
                        window.World3D.syncScene('town', { cityId: cid, subView: 'city', cityUpgradeLvl: window.CityReputation.getUpgradeLevel(Game.state, cid) });
                    }
                }
            };
        }
        wrapper.appendChild(header);

        const grid = document.createElement('div');
        grid.className = "grid grid-cols-1 md:grid-cols-2 gap-3 content-start pb-4";

        const createCard = (conf) => {
            const card = document.createElement('div');
            card.setAttribute('role', 'button');
            card.tabIndex = 0;
            let baseClass = "pip-card cursor-pointer relative overflow-hidden group p-4 flex items-center gap-4 text-left min-h-[104px]";
            if (conf.type === 'trader') {
                baseClass += " md:col-span-2 min-h-[116px]";
            }

            card.className = baseClass;
            card.onclick = conf.onClick;
            card.onkeydown = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (conf.onClick) conf.onClick();
                }
            };

            const iconSize = conf.type === 'trader' ? 'w-16 h-16' : 'w-14 h-14';
            const iconHtml = conf.img
                ? `<img src="${conf.img}" alt="" class="${iconSize} object-contain flex-shrink-0 z-10 relative artwork-soft">`
                : `<div class="icon flex-shrink-0 text-4xl z-10 relative">${conf.icon}</div>`;

            card.innerHTML = `
                ${iconHtml}
                <div class="flex flex-col z-10 relative min-w-0 pr-6">
                    <span class="text-2xl font-bold text-yellow-400 group-hover:text-[#39ff14] tracking-wider font-vt323 uppercase transition-colors">${conf.label}</span>
                    <span class="text-xs text-green-400/80 font-mono uppercase tracking-widest mt-1">${conf.sub}</span>
                </div>
                <div class="absolute right-4 text-2xl text-green-600 group-hover:text-[#39ff14] group-hover:translate-x-1 transition-all">▶</div>
            `;
            return card;
        };

        grid.appendChild(createCard({
            type: 'trader', img: "assets/town-trader.jpg", label: data.traderName, sub: data.traderSub,
            onClick: () => { if(UI.renderShop) UI.renderShop(); }
        }));

        if (cid === 'rusty_springs') {
            const crateDone = Game.state._rustyCrateLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'salvage_exchange', img: "assets/town-crate.jpg", label: "KARAWANEN-FUNDBÖRSE", sub: crateDone ? "Fracht für diese Stufe gesichert" : "Überraschungskiste: Material & +8 Ruf (30 KK)",
                onClick: () => {
                    if (Game.state._rustyCrateLvl === Game.state.lvl) {
                        if (UI.log) UI.log('Die nächste Karawanen-Fracht trifft erst ab der nächsten Stufe ein.', 'text-yellow-300');
                        return;
                    }
                    if ((Game.state.caps || 0) < 30) {
                        if (UI.log) UI.log('Eine Karawanen-Fundkiste kostet 30 KK.', 'text-red-400');
                        return;
                    }
                    Game.state.caps -= 30;
                    Game.state._rustyCrateLvl = Game.state.lvl;
                    if (typeof Game.safeGiveItem === 'function') {
                        Game.safeGiveItem('junk_metal', 4);
                        Game.safeGiveItem('screws', 3);
                        Game.safeGiveItem('adhesive', 2);
                    }
                    if (typeof Game.gainExp === 'function') Game.gainExp(25);
                    if (window.CityReputation) window.CityReputation.add(Game.state, 'rusty_springs', 8, 'Karawanen-Börse');
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    if (UI.log) UI.log('📦 Karawanen-Fundkiste gesichert: 4× Schrottmetall, 3× Schrauben, 2× Kleber & +25 XP!', 'text-[#39ff14] font-bold');
                    UI.renderCity('rusty_springs');
                    if (typeof UI.update === 'function') UI.update();
                }
            }));
        } else if (cid === 'new_arroyo') {
            const springCost = Math.max(1, Math.round(10 * svcFactor));
            grid.appendChild(createCard({
                type: 'spring', img: "assets/town-spring.jpg", label: "OASEN-HEILQUELLE", sub: `Gereinigtes Wasser: +35 TP & -35 RAD (${springCost} KK)`,
                onClick: () => {
                    if ((Game.state.caps || 0) < springCost) {
                        if (UI.log) UI.log(`Die Pflege der Oasen-Filter kostet ${springCost} KK.`, 'text-red-400');
                        return;
                    }
                    Game.state.caps -= springCost;
                    Game.state.hp = Math.min(Game.state.maxHp || 100, (Game.state.hp || 0) + 35);
                    Game.state.rads = Math.max(0, (Game.state.rads || 0) - 35);
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    if (UI.log) UI.log('Klares Oasen-Wasser erfrischt dich (+35 TP, -35 RAD).', 'text-cyan-300 font-bold');
                    UI.renderCity(cid);
                    if (typeof UI.update === 'function') UI.update();
                }
            }));
            const harvested = Game.state._arroyoHarvestLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'harvest', img: "assets/town-harvest.jpg", label: "HYDROPONIK-ERNTE", sub: harvested ? "Ernte für diese Stufe erledigt" : "Botanikern helfen: +1 Stimpack/RadAway, +25 XP & +12 Ruf",
                onClick: () => {
                    if (Game.state._arroyoHarvestLvl === Game.state.lvl) {
                        if (UI.log) UI.log('Die Beete wachsen nach – ab nächster Stufe gibt es neue Arbeit.', 'text-yellow-300');
                        return;
                    }
                    Game.state._arroyoHarvestLvl = Game.state.lvl;
                    const item = Math.random() < 0.5 ? 'stimpack' : 'radaway';
                    if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem(item, 1);
                    if (typeof Game.gainExp === 'function') Game.gainExp(25);
                    if (window.CityReputation) window.CityReputation.add(Game.state, 'new_arroyo', 12, 'Ernte-Hilfe');
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    if (UI.log) UI.log(`Hydroponik-Ernte abgeschlossen: +1× ${item === 'stimpack' ? 'Stimpack' : 'RadAway'}, +25 XP!`, 'text-[#39ff14] font-bold');
                    UI.renderCity(cid);
                    if (typeof UI.update === 'function') UI.update();
                }
            }));
            const valveDone = Game.state._arroyoValveLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'valve', img: "assets/town-valve.jpg", label: "SCHLEUSEN-VENTIL",
                sub: valveDone ? "Filterdruck für diese Stufe kalibriert" : "Druck-Timing (Defusal): +30 XP, +12 Ruf & +1× RadAway",
                onClick: () => {
                    if (Game.state._arroyoValveLvl === Game.state.lvl) {
                        if (UI.log) UI.log('Die Wasserfilter laufen bereits im grünen Bereich.', 'text-cyan-300');
                        return;
                    }
                    if (typeof UI.startMinigame === 'function') {
                        UI.startMinigame('defusal', () => {
                            Game.state._arroyoValveLvl = Game.state.lvl;
                            if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('radaway', 1);
                            if (typeof Game.gainExp === 'function') Game.gainExp(30);
                            if (window.CityReputation) window.CityReputation.add(Game.state, 'new_arroyo', 12, 'Schleusenwartung');
                            if (typeof Game.saveGame === 'function') Game.saveGame();
                            if (UI.log) UI.log('💧 Schleusenventil kalibriert! +1× RadAway, +30 XP & +12 Ruf!', 'text-cyan-300 font-bold');
                            if (typeof UI.switchView === 'function') UI.switchView('city').then(() => { if (UI.renderCity) UI.renderCity('new_arroyo'); });
                        }, () => {
                            if (UI.log) UI.log('💥 Überdruck im Filter! Versuche es später erneut.', 'text-red-400');
                            if (typeof UI.switchView === 'function') UI.switchView('city').then(() => { if (UI.renderCity) UI.renderCity('new_arroyo'); });
                        });
                    }
                }
            }));
        } else if (cid === 'steel_citadel') {
            const simCost = Math.max(1, Math.round(20 * svcFactor));
            const lvlTrained = Game.state._citadelTrainedLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'sim', img: "assets/town-simulator.jpg", label: "TAKTIK-SIMULATOR", sub: lvlTrained ? "Übung für diese Stufe absolviert" : `Gefechtstraining: +45 XP (${simCost} KK)`,
                onClick: () => {
                    if (Game.state._citadelTrainedLvl === Game.state.lvl) {
                        if (UI.log) UI.log('Der Simulator bietet erst auf der nächsten Stufe neue Daten.', 'text-yellow-300');
                        return;
                    }
                    if ((Game.state.caps || 0) < simCost) {
                        if (UI.log) UI.log(`Simulator-Nutzung kostet ${simCost} KK Energiegebühr.`, 'text-red-400');
                        return;
                    }
                    Game.state.caps -= simCost;
                    Game.state._citadelTrainedLvl = Game.state.lvl;
                    if (typeof Game.gainExp === 'function') Game.gainExp(45);
                    if (window.CityReputation) window.CityReputation.add(Game.state, 'steel_citadel', 6, 'Taktik-Übung');
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    if (UI.log) UI.log('Zitadellen-Simulation abgeschlossen! (+45 XP)', 'text-[#39ff14] font-bold');
                    UI.renderCity(cid);
                    if (typeof UI.update === 'function') UI.update();
                }
            }));
            const arenaDone = Game.state._citadelArenaLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'arena', img: "assets/town-arena.jpg", label: "STÄHLERNER RING", sub: arenaDone ? "Sparring für diese Stufe absolviert" : "Übungsturnier: +65 KK, +45 XP & +15 Ruf",
                onClick: () => { if (UI.renderCitadelArena) UI.renderCitadelArena(); }
            }));
            const relayDone = Game.state._citadelRelayLvl === Game.state.lvl;
            grid.appendChild(createCard({
                type: 'relay', img: "assets/town-relay.jpg", label: "RELAIS-VERKABELUNG",
                sub: relayDone ? "Verteiler für diese Stufe überbrückt" : "Schaltkreis-Puzzle: +45 KK, +35 XP, +10 Ruf & +1× Schaltkreis",
                onClick: () => {
                    if (Game.state._citadelRelayLvl === Game.state.lvl) {
                        if (UI.log) UI.log('Der Energie-Verteiler der Zitadelle steht bereits voll unter Strom.', 'text-yellow-300');
                        return;
                    }
                    if (typeof UI.startMinigame === 'function') {
                        UI.startMinigame('wiring', () => {
                            Game.state._citadelRelayLvl = Game.state.lvl;
                            Game.state.caps = (Game.state.caps || 0) + 45;
                            if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('circuit', 1);
                            if (typeof Game.gainExp === 'function') Game.gainExp(35);
                            if (window.CityReputation) window.CityReputation.add(Game.state, 'steel_citadel', 10, 'Relais-Wartung');
                            if (typeof Game.saveGame === 'function') Game.saveGame();
                            if (UI.log) UI.log('⚡ Zitadellen-Relais überbrückt! +45 KK, +1× Schaltkreis, +35 XP & +10 Ruf!', 'text-[#39ff14] font-bold');
                            if (typeof UI.switchView === 'function') UI.switchView('city').then(() => { if (UI.renderCity) UI.renderCity('steel_citadel'); });
                        }, () => {
                            if (UI.log) UI.log('⚡ Kurzschluss beim Relais-Test! Versuche es erneut.', 'text-red-400');
                            if (typeof UI.switchView === 'function') UI.switchView('city').then(() => { if (UI.renderCity) UI.renderCity('steel_citadel'); });
                        }, Math.max(1, Math.min(8, Math.floor((Game.state.lvl || 1) / 3) + 2)));
                    }
                }
            }));
        }

        grid.appendChild(createCard({
            type: 'clinic', img: "assets/town-clinic.jpg", label: cid === 'steel_citadel' ? "ZITADELLEN-MEDBAY" : (cid === 'new_arroyo' ? "KRÄUTER-KLINIK" : "KLINIK"), sub: "Dr. Zimmermann · Vollheilung",
            onClick: () => { if(UI.renderClinic) UI.renderClinic(); }
        }));

        grid.appendChild(createCard({
            type: 'craft', img: "assets/town-workbench.jpg", label: cid === 'steel_citadel' ? "PANZER-WERKBANK" : "WERKBANK", sub: "Fertigen • Modden & Veredeln • Zerlegen",
            onClick: () => { if(UI.renderCrafting) UI.renderCrafting(); }
        }));

        grid.appendChild(createCard({
            type: 'square', img: "assets/town-square.jpg", label: "STADTPLATZ & BEWOHNER", sub: "Mit Siedlern reden • Gerüchte & Tipps",
            onClick: () => { if(UI.renderTownSquare) UI.renderTownSquare(cid); }
        }));

        if (window.BountyBoard) {
            const readyCount = window.BountyBoard.countClaimable(Game.state);
            const activeCount = window.BountyBoard.getBoard(Game.state).filter(c => c.status === 'active').length;
            const subText = readyCount > 0
                ? `★ ${readyCount} BELOHNUNG${readyCount > 1 ? 'EN' : ''} ABHOLBEREIT!`
                : (activeCount > 0 ? `${activeCount} aktive Aufträge · 3 Aushänge` : '3 wechselnde Kopfgeld-Aufträge');
            grid.appendChild(createCard({
                type: 'bounty', img: "assets/town-bounty.jpg", label: "SCHWARZES BRETT", sub: subText,
                onClick: () => { if(UI.renderBountyBoard) UI.renderBountyBoard(); }
            }));
        }

        if (window.CompanionSystem) {
            const activeComp = window.CompanionSystem.getActive(Game.state);
            const unlockedCount = window.CompanionSystem.getUnlocked(Game.state).length;
            const compSub = activeComp
                ? `${activeComp.icon} Aktiv: ${activeComp.name}`
                : (unlockedCount > 0 ? `${unlockedCount} Gefährte(n) bereit` : 'Ödland-Begleiter rekrutieren');
            grid.appendChild(createCard({
                type: 'companion', img: "assets/town-companion.jpg", label: "BEGLEITER-TREFF", sub: compSub,
                onClick: () => { if (UI.renderCompanions) UI.renderCompanions(); }
            }));
        }

        grid.appendChild(createCard({
            type: 'caravan_gate', img: "assets/town-caravan.jpg", label: "KARAWANEN-TOR", sub: "Schnellreise zwischen besuchten Siedlungen (ab 120 KK · Verbündete gratis)",
            onClick: () => { if (UI.renderCaravanTravel) UI.renderCaravanTravel(cid); }
        }));

        wrapper.appendChild(grid);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'city', cid);
    },

    renderGhostCity: function() {
        const view = document.getElementById('view-container');
        if (!view || !Game || !Game.state) return;
        view.innerHTML = '';
        Game.state.view = 'ghost_city';

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";

        const bossDone = Game.state._ghostBossLvl === Game.state.lvl;
        const termDone = Game.state._ghostTerminalLvl === Game.state.lvl;
        const lockDone = Game.state._ghostLockerLvl === Game.state.lvl;

        const ghostQuestIds = ['q_ghost_signal', 'q_ghost_ghouls', 'q_ghost_mutants', 'q_ghost_beacon', 'q_ghost_overseer'];
        const activeQuests = (Game.state.activeQuests || []).filter(q => ghostQuestIds.includes(q.id));
        const completedIds = new Set(Game.state.completedQuests || []);
        const questLines = (Game.questDefs || [])
            .filter(def => ghostQuestIds.includes(def.id))
            .map(def => {
                const act = activeQuests.find(q => q.id === def.id);
                if (completedIds.has(def.id)) return `<li class="text-green-500/80">✔ ${def.title} (Abgeschlossen)</li>`;
                if (act) return `<li class="text-purple-200 font-bold">▶ ${def.title}: ${act.progress || 0}/${def.amount || 1}</li>`;
                return `<li class="text-gray-400">○ ${def.title} (Ab Lvl ${def.minLvl || 5})</li>`;
            }).join('');

        const header = document.createElement('div');
        header.className = "pip-header text-left border-purple-500/70";
        header.innerHTML = `
            <div class="flex justify-between items-start gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <img src="assets/ghost-town.jpg" alt="Geisterstadt" class="w-16 h-16 object-cover rounded shrink-0 artwork-soft">
                    <div class="min-w-0">
                        <div class="text-[10px] font-mono text-purple-300 tracking-widest uppercase">VERSTRAHLTE SPERRZONE // LVL 6–10</div>
                        <h1 class="pip-title text-purple-300 leading-none">GEISTERSTADT</h1>
                        <div class="text-green-400/85 text-xs italic mt-1 font-mono">"Grüner Nebel kriecht durch verfallene Banken. Leuchtende Ghule und Mutanten patrouillieren."</div>
                    </div>
                </div>
                <div class="pip-subpanel px-3 py-1.5 flex flex-col items-end shrink-0 border-purple-600/70">
                    <span class="text-[10px] text-purple-300 font-bold tracking-widest">STRAHLUNG</span>
                    <span class="text-xl text-red-400 font-bold font-vt323 tracking-wider leading-none">${Math.floor(Game.state.rads || 0)} RAD</span>
                </div>
            </div>
            <details id="ghost-briefing-panel" class="mt-2 border border-purple-600/60 bg-[#0d0414] rounded px-3 py-2 text-left" open>
                <summary class="cursor-pointer select-none flex items-center justify-between text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                    <span>☢ GEISTERSTADT-LAGEBERICHT &amp; MISSIONEN</span>
                    <span class="text-[10px] text-purple-400">[AUF-/ZUKLAPPEN]</span>
                </summary>
                <div class="mt-2 pt-2 border-t border-purple-800/50 text-xs font-mono space-y-1.5 text-green-200/90">
                    <div><span class="text-yellow-300 font-bold">★ GEFAHREN &amp; MONSTER:</span> Leuchtende Nebel-Ghule, Verstrahlte Geister-Zentauren, Nebel-Supermutanten, Phantom-Nachtpirscher &amp; Katakomben-Schlinger.</div>
                    <div><span class="text-purple-300 font-bold">★ GEISTERSTADT-MISSIONEN:</span>
                        <ul class="list-none pl-1 mt-0.5 space-y-0.5">${questLines}</ul>
                    </div>
                </div>
            </details>
        `;
        wrapper.appendChild(header);

        const grid = document.createElement('div');
        grid.className = "flex-1 overflow-y-auto custom-scrollbar grid grid-cols-1 md:grid-cols-2 gap-3 content-start pr-1 min-h-0 mt-2";

        const makeGhostCard = (conf) => {
            const card = document.createElement('div');
            card.setAttribute('role', 'button');
            card.tabIndex = 0;
            card.className = `pip-card cursor-pointer relative overflow-hidden group p-4 flex items-center gap-4 text-left min-h-[104px] border-purple-700/70 hover:border-purple-400 ${conf.full ? 'md:col-span-2' : ''}`;
            card.onclick = conf.onClick;
            card.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); conf.onClick(); } };
            const iconHtml = conf.img
                ? `<img src="${conf.img}" alt="" class="w-14 h-14 object-contain flex-shrink-0 z-10 relative artwork-soft">`
                : `<div class="icon flex-shrink-0 text-4xl z-10 relative">${conf.icon}</div>`;
            card.innerHTML = `
                ${iconHtml}
                <div class="flex flex-col z-10 relative min-w-0 pr-6">
                    <span class="text-2xl font-bold text-purple-300 group-hover:text-[#39ff14] tracking-wider font-vt323 uppercase transition-colors">${conf.label}</span>
                    <span class="text-xs text-green-400/85 font-mono uppercase tracking-widest mt-1">${conf.sub}</span>
                </div>
                <div class="absolute right-4 text-2xl text-purple-500 group-hover:text-[#39ff14] group-hover:translate-x-1 transition-all">▶</div>
            `;
            return card;
        };

        grid.appendChild(makeGhostCard({
            full: true, img: "assets/ghost-patrol.jpg", label: "NEBEL-PATROUILLE JAGEN",
            sub: "Mutanten & Leuchtende Ghule im Ruinennebel stellen (+Nukleares Material & XP)",
            onClick: () => { if (Game.startGhostCityPatrol) Game.startGhostCityPatrol(); }
        }));

        grid.appendChild(makeGhostCard({
            img: "assets/ghost-reactor.jpg", label: "LEUCHTENDES REAKTOR-HERZ",
            sub: bossDone ? "Aufseher für diese Stufe besiegt" : "Bosskampf: Der Leuchtende Aufseher (+180 KK, Fusionskern & +350 XP)",
            onClick: () => { if (Game.startGhostCityBoss) Game.startGhostCityBoss(); }
        }));

        grid.appendChild(makeGhostCard({
            img: "assets/ghost-terminal.jpg", label: "STIMMEN-TERMINAL HACKEN",
            sub: termDone ? "Relais für diese Stufe entschlüsselt" : "Hacking-Minispiel: +95 KK, +120 XP, Schaltkreise & Stealth Boy",
            onClick: () => { if (Game.runGhostCityTerminal) Game.runGhostCityTerminal(); }
        }));

        grid.appendChild(makeGhostCard({
            img: "assets/ghost-lockers.jpg", label: "VERGESSENE SCHLIESSFÄCHER",
            sub: lockDone ? "Schließfächer für diese Stufe geplündert" : "Schlossknacken: +60 KK, RadAway, Nukleares Material & Munition",
            onClick: () => { if (Game.lootGhostCityLocker) Game.lootGhostCityLocker(); }
        }));

        grid.appendChild(makeGhostCard({
            img: "assets/ghost-meds.jpg", label: "RAD-NOTVERSORGUNG",
            sub: "Schnell-Menü öffnen (RadAway / Stimpacks im Inventar nutzen)",
            onClick: () => { if (UI.switchView) UI.switchView('inventory'); }
        }));

        wrapper.appendChild(grid);

        const footerActions = document.createElement('div');
        footerActions.className = "flex flex-wrap gap-2 mt-3 shrink-0";
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && window.TownHub) {
            const walkGhostBtn = document.createElement('button');
            walkGhostBtn.type = "button";
            walkGhostBtn.id = "btn-enter-3d-ghost-walk";
            walkGhostBtn.className = "action-button flex-1 border-[#39ff14] text-[#39ff14] font-bold";
            walkGhostBtn.textContent = "🚶 IN 3D-RUINEN HERUMLAUFEN";
            walkGhostBtn.onclick = () => {
                const keepPos = window.TownHub.isActive(Game.state);
                window.TownHub.enterHub(Game, 'ghost_city', { keepSavedPos: true, keepSectorCache: keepPos, keepPlayerPos: keepPos });
            };
            footerActions.appendChild(walkGhostBtn);
        }
        const footerBtn = document.createElement('button');
        footerBtn.type = "button";
        footerBtn.className = "action-button flex-1 border-purple-500 text-purple-300";
        footerBtn.textContent = "RUINENZENTRUM VERLASSEN";
        footerBtn.onclick = () => { if (Game.leaveGhostCity) Game.leaveGhostCity(); else Game.leaveCity(); };
        footerActions.appendChild(footerBtn);
        wrapper.appendChild(footerActions);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'ghost_city', 'ghost_city');
    },

    renderTownSquare: function(cityId) {
        const view = document.getElementById('view-container');
        if (!view || !Game.state) return;
        const cid = cityId || Game.state.currentCityId || 'rusty_springs';
        Game.state.view = 'town_square';

        const comp = window.CompanionSystem ? window.CompanionSystem.getActive(Game.state) : null;
        const bounties = Number((Game.state.bounties && Game.state.bounties.completed) || 0);
        const locs = (typeof WorldGen !== 'undefined' && WorldGen.locations) ? WorldGen.locations : {};

        const npcsByCity = {
            rusty_springs: [
                {
                    id: 'pete', icon: '🤠', name: 'Old Pete', role: 'TORWÄCHTER',
                    line: comp
                        ? `„${comp.name} an deiner Seite? Gute Wahl – hier draußen überlebt man nicht gern allein.“`
                        : '„Halte die Augen auf nach Oase Neu-Arroyo und der Stahl-Zitadelle. Alle drei Siedlungen treiben inzwischen Handel!“',
                    tip: locs.oasis ? `Karawanen-Route nach Oase Neu-Arroyo: Sektor [${locs.oasis.x}, ${locs.oasis.y}].` : 'Karawanen ziehen täglich nach Norden.',
                    gift: { caps: 15, label: '15 KK Finderlohn' }
                },
                {
                    id: 'moira', icon: '🔧', name: 'Tüftlerin Moira', role: 'SCHROTT-EXPERTIN',
                    line: bounties >= 5
                        ? `„${bounties} Kopfgelder schon erledigt? Mein Laden gibt dir inzwischen einen saftigen Ruf-Rabatt!“`
                        : '„Bring mir alte Rüstungen oder Waffen-Mods an die Werkbank – dort hilft dir auch unser Modding-Tutorial weiter.“',
                    tip: 'Ab 2 Mods greifen Set-Synergien, und mit einem Legendären Modul veredelst du Ausrüstung dauerhaft (★)!',
                    gift: { item: 'screws', count: 2, label: '2× Schrauben' }
                },
                {
                    id: 'doc_talk', icon: '🩺', name: 'Schwester Mira', role: 'FELDMEDIZINERIN',
                    line: (Game.state.rads || 0) > 25
                        ? '„Du glühst ja fast im Dunkeln! Ab in die Klinik oder nach Neu-Arroyo an die Heilquelle!“'
                        : '„Vergiss im Ödland nicht das Rad-X, wenn grüne Wolken über die Karte ziehen.“',
                    tip: locs.citadel ? `Stahl-Zitadelle gemeldet bei Sektor [${locs.citadel.x}, ${locs.citadel.y}].` : 'Die Zitadelle liegt hinter den alten Straßen.',
                    gift: null
                }
            ],
            new_arroyo: [
                {
                    id: 'lin', icon: '🌿', name: 'Botanikerin Lin', role: 'HYDROPONIK-LEITERIN',
                    line: '„Unsere Kuppeln filtern selbst die schlimmsten Strahlungsstürme heraus. Hier atmet das Ödland wieder.“',
                    tip: 'Die Oasen-Heilquelle heilt Verletzungen UND spült Strahlung für nur 10 KK fort.',
                    gift: { item: 'stimpack', count: 1, label: '1× Stimpack' }
                },
                {
                    id: 'toma', icon: '💧', name: 'Wassermeister Toma', role: 'QUELLENWÄCHTER',
                    line: comp && comp.id === 'rex'
                        ? '„Dein Cyber-Hund Rex schnüffelt hier besonders gern an den Bewässerungskanälen!“'
                        : '„Wir schicken frische Vorräte bis nach Rusty Springs – über das Karawanen-Tor reist du mit!“',
                    tip: locs.city ? `Rusty Springs liegt bei Sektor [${locs.city.x}, ${locs.city.y}].` : 'Rusty Springs liegt entlang der Hauptstraße.',
                    gift: { caps: 15, label: '15 KK Wegzehrung' }
                },
                {
                    id: 'soren', icon: '🔭', name: 'Späher Soren', role: 'KARTOGRAPH',
                    line: '„Vom Dach der Kuppel sieht man abends die Scheinwerfer der Stahl-Zitadelle am Horizont blinken.“',
                    tip: locs.citadel ? `Stahl-Zitadelle gesichtet bei Sektor [${locs.citadel.x}, ${locs.citadel.y}].` : 'Die Zitadelle liegt fern der Oase.',
                    gift: null
                }
            ],
            steel_citadel: [
                {
                    id: 'vance', icon: '🛡️', name: 'Paladin Vance', role: 'BASTIONS-KOMMANDANT',
                    line: (Game.state.lvl || 1) >= 6
                        ? '„Solide Kampferfahrung, Ödland-Wanderer. Unsere Taktik-Simulationen stehen dir offen.“'
                        : '„Disziplin hält diese Mauern aufrecht. Trainiere im Simulator, bevor du tiefe Bunker betrittst.“',
                    tip: locs.ghostTown ? `Hohe RAD-Signatur aus der Geisterstadt bei Sektor [${locs.ghostTown.x}, ${locs.ghostTown.y}].` : 'Die Geisterstadt strahlt stark.',
                    gift: { item: 'ammo_cell', count: 6, label: '6× Energiezellen' }
                },
                {
                    id: 'tark', icon: '⚒️', name: 'Meisterschmied Tark', role: 'WAFFENMEISTER',
                    line: comp && comp.id === 'ede'
                        ? '„Ein echter Enklave-Augenbot?! ED-E summt ja wie am ersten Tag!“'
                        : '„An unserer Panzer-Werkbank kombinierst du bis zu 4 Waffen-Mods, 3 Rüstungs-Mods, +0 bis +5 Upgrades und Legendäre Veredelung (★).“',
                    tip: 'Seltene Mods & Legendäre Module findest du in Dungeons (Ebene 3) oder über das Modding-Tutorial (❓) an der Werkbank.',
                    gift: { item: 'junk_metal', count: 3, label: '3× Schrottmetall' }
                },
                {
                    id: 'kay', icon: '📡', name: 'Funker Kay', role: 'SIGNALKORPS',
                    line: '„Unsere Relais empfangen inzwischen Karawanen-Signale aus Rusty Springs und Oase Neu-Arroyo.“',
                    tip: locs.oasis ? `Oase Neu-Arroyo empfangen bei Sektor [${locs.oasis.x}, ${locs.oasis.y}].` : 'Neu-Arroyo sendet auf Kanal 4.',
                    gift: null
                }
            ]
        };

        const residents = npcsByCity[cid] || npcsByCity.rusty_springs;
        if (!Game.state._townGifts) Game.state._townGifts = {};

        const repPts = window.CityReputation ? window.CityReputation.get(Game.state, cid) : 0;
        const repRank = window.CityReputation ? window.CityReputation.getRank(Game.state, cid) : { label: 'FREMDER', color: 'text-green-500', shopFactor: 1 };
        const honorClaimed = !!(Game.state._cityHonorClaimed && Game.state._cityHonorClaimed[cid]);
        const repPct = Math.min(100, Math.floor((repPts / 100) * 100));
        const shopDisc = Math.round((1 - (repRank.shopFactor || 1)) * 100);

        view.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.innerHTML = `
            <div class="pip-header">
                <h2 class="pip-title">STADTPLATZ & BEWOHNER</h2>
                <div class="text-xs text-cyan-300 font-mono uppercase tracking-widest">Gespräche • Siedlungs-Ruf • Ortskoordinaten</div>
            </div>
        `;

        const list = document.createElement('div');
        list.className = "flex-1 overflow-y-auto custom-scroll space-y-3 pr-1 min-h-0";

        const repBox = document.createElement('div');
        repBox.className = "border-2 border-cyan-700 bg-[#021010] p-3 space-y-2";
        repBox.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">SIEDLUNGS-ANSEHEN</div>
                    <div class="text-xl font-vt323 ${repRank.color} font-bold leading-none">${repRank.label} · ${repPts} / 100 RUF</div>
                </div>
                <div class="text-[11px] font-mono text-yellow-300">
                    ${shopDisc > 0 ? `✓ -${shopDisc}% Shop-Rabatt` : 'Ab 25 Ruf: Shop-Rabatt'}
                    ${repRank.freeTravel ? ' · ✓ Gratis-Karawane' : ''}
                </div>
            </div>
            <div class="w-full h-2 bg-black border border-cyan-900 overflow-hidden">
                <div class="h-full bg-cyan-400 transition-all" style="width:${repPct}%"></div>
            </div>
            <div class="flex flex-wrap gap-2">
                <button type="button" id="btn-town-donate" class="action-button text-xs px-3 py-1.5 border-yellow-400 text-yellow-300" ${(Game.state.caps || 0) < 20 ? 'disabled' : ''}>
                    🤝 VORRÄTE SPENDEN (20 KK → +12 RUF)
                </button>
                ${repPts >= 100 ? `<button type="button" id="btn-town-honor" class="action-button text-xs px-3 py-1.5 border-[#39ff14] text-[#39ff14] font-bold" ${honorClaimed ? 'disabled' : ''}>${honorClaimed ? '✓ EHREN-TRUHE ABGEHOLT' : '🏆 EHRENBÜRGER-TRUHE ÖFFNEN'}</button>` : ''}
            </div>
        `;
        const donateBtn = repBox.querySelector('#btn-town-donate');
        if (donateBtn) {
            donateBtn.onclick = () => {
                if ((Game.state.caps || 0) < 20) return;
                Game.state.caps -= 20;
                if (window.CityReputation) window.CityReputation.add(Game.state, cid, 12, 'Vorrats-Spende');
                if (typeof Game.saveGame === 'function') Game.saveGame();
                UI.renderTownSquare(cid);
                if (typeof UI.update === 'function') UI.update();
            };
        }
        const honorBtn = repBox.querySelector('#btn-town-honor');
        if (honorBtn) {
            honorBtn.onclick = () => {
                if (window.CityReputation && window.CityReputation.claimHonorGift(Game.state, cid)) {
                    UI.renderTownSquare(cid);
                    if (typeof UI.update === 'function') UI.update();
                }
            };
        }
        list.appendChild(repBox);

        residents.forEach(npc => {
            const giftKey = `${cid}:${npc.id}`;
            const claimed = !!Game.state._townGifts[giftKey];
            const card = document.createElement('div');
            card.className = "border-2 border-green-700 bg-[#020d02] p-3 space-y-2";
            card.innerHTML = `
                <div class="flex items-start justify-between gap-2 border-b border-green-900 pb-1.5">
                    <div class="flex items-center gap-2">
                        <span class="text-2xl">${npc.icon}</span>
                        <div>
                            <div class="font-bold text-lg font-vt323 text-yellow-300 leading-none">${npc.name}</div>
                            <div class="text-[10px] font-mono text-cyan-400 tracking-widest">${npc.role}</div>
                        </div>
                    </div>
                    <button type="button" data-town-note="${npc.id}" class="action-button text-[11px] px-2 py-0.5 border-cyan-600 text-cyan-300" style="min-height: 1.5rem; margin: 0;">📓 NOTIEREN</button>
                </div>
                <div class="text-sm italic text-green-200/90">${npc.line}</div>
                <div class="text-xs font-mono text-green-400 bg-black/50 border border-green-900 px-2 py-1">💡 ${npc.tip}</div>
                ${npc.gift ? `<div class="flex justify-end"><button type="button" data-gift="${npc.id}" class="action-button text-xs px-3 py-1 font-bold ${claimed ? 'opacity-50' : 'border-yellow-400 text-yellow-300'}" ${claimed ? 'disabled' : ''}>${claimed ? '✓ BEREITS ERHALTEN' : `🎁 ANNEHMEN: ${npc.gift.label}`}</button></div>` : ''}
            `;
            const noteBtn = card.querySelector(`[data-town-note="${npc.id}"]`);
            if (noteBtn) {
                noteBtn.onclick = () => {
                    const m = String(npc.tip || '').match(/\[(\d+)\s*,\s*(\d+)\]/);
                    if (typeof Game.addNotebookNote === 'function') {
                        Game.addNotebookNote({
                            id: `town_${cid}_${npc.id}`,
                            title: `Hinweis von ${npc.name}`,
                            text: npc.tip,
                            sectorX: m ? Number(m[1]) : null,
                            sectorY: m ? Number(m[2]) : null,
                            source: `${npc.name} (Stadtplatz)`,
                            category: 'geruecht'
                        });
                        if (typeof Game.saveGame === 'function') Game.saveGame();
                    }
                    noteBtn.disabled = true;
                    noteBtn.classList.add('opacity-50');
                    noteBtn.textContent = '✓ NOTIERT';
                    if (UI.log) UI.log(`Notizbuch-Eintrag von ${npc.name} gespeichert.`, 'text-cyan-300');
                };
            }
            const giftBtn = card.querySelector(`[data-gift="${npc.id}"]`);
            if (giftBtn && npc.gift) {
                giftBtn.onclick = () => {
                    if (Game.state._townGifts[giftKey]) return;
                    Game.state._townGifts[giftKey] = true;
                    if (npc.gift.caps) Game.state.caps = (Game.state.caps || 0) + npc.gift.caps;
                    if (npc.gift.item && typeof Game.safeGiveItem === 'function') Game.safeGiveItem(npc.gift.item, npc.gift.count || 1);
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    if (UI.log) UI.log(`${npc.name} überlässt dir: ${npc.gift.label}`, 'text-[#39ff14]');
                    UI.renderTownSquare(cid);
                    if (typeof UI.update === 'function') UI.update();
                };
            }
            list.appendChild(card);
        });

        wrapper.appendChild(list);

        const backBtn = document.createElement('button');
        backBtn.type = "button";
        backBtn.className = "action-button w-full mt-3 shrink-0";
        backBtn.textContent = "ZURÜCK";
        backBtn.onclick = () => UI.backFromCityService(cid);
        wrapper.appendChild(backBtn);
        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'town_square', cid);
    },

    renderCaravanTravel: function(cityId) {
        const view = document.getElementById('view-container');
        if (!view || !Game.state) return;
        const cid = cityId || Game.state.currentCityId || 'rusty_springs';
        Game.state.view = 'caravan_travel';

        const locs = (typeof WorldGen !== 'undefined' && WorldGen.locations) ? WorldGen.locations : {};

        const cities = [
            { id: 'rusty_springs', poi: 'C', loc: locs.city, img: 'assets/town-rusty.jpg', name: 'Rusty Springs', desc: 'Zentraler Handelsposten & Werkstätten' },
            { id: 'new_arroyo', poi: 'O', loc: locs.oasis, img: 'assets/town-oasis.jpg', name: 'Oase Neu-Arroyo', desc: 'Hydroponik-Kuppeln & reine Heilquelle' },
            { id: 'steel_citadel', poi: 'Z', loc: locs.citadel, img: 'assets/town-citadel.jpg', name: 'Stahl-Zitadelle', desc: 'Schwere Bastion, Waffenkammer & Simulator' }
        ];

        view.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.innerHTML = `
            <div class="pip-header flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <img src="assets/town-caravan.jpg" alt="" class="w-12 h-12 object-contain shrink-0 artwork-soft">
                    <div class="min-w-0 text-left">
                        <h2 class="pip-title leading-none">KARAWANEN-TOR</h2>
                        <div class="text-xs text-yellow-300 font-mono uppercase tracking-widest mt-1">Schnellreise nur zu besuchten Siedlungen · Preis nach Distanz (Verbündete gratis)</div>
                    </div>
                </div>
                <div class="pip-subpanel px-2.5 py-1 flex flex-col items-end shrink-0">
                    <span class="text-[10px] text-green-500">KRONKORKEN</span>
                    <span class="text-xl font-bold text-yellow-400 font-vt323 leading-none">${Game.state.caps || 0} KK</span>
                </div>
            </div>
        `;

        const list = document.createElement('div');
        list.className = "flex-1 overflow-y-auto custom-scroll space-y-3 pr-1 min-h-0";

        cities.forEach(c => {
            const here = c.id === cid;
            const known = here || (typeof Game.isCaravanRouteUnlocked === 'function' ? Game.isCaravanRouteUnlocked(c.id) : false);
            const free = window.CityReputation && typeof window.CityReputation.isFreeTravel === 'function'
                ? window.CityReputation.isFreeTravel(Game.state, c.id) : false;
            const cost = here ? 0 : (typeof Game.getCaravanTravelCost === 'function' ? Game.getCaravanTravelCost(c.id, cid) : (free ? 0 : 150));
            const canAffordTravel = (Game.state.caps || 0) >= cost;
            const card = document.createElement('div');
            card.className = `border-2 p-3 flex items-center justify-between gap-3 ${here ? 'border-cyan-400 bg-cyan-950/20' : (known ? 'border-green-600 bg-[#020d02]' : 'border-yellow-700/70 bg-[#080902] opacity-85')}`;
            const btnLabel = here
                ? 'HIER'
                : (known
                    ? (free ? 'REISEN (GRATIS ★)' : (canAffordTravel ? `REISEN (${cost} KK)` : `ZU WENIG KK (${cost} KK)`))
                    : 'NOCH NICHT BESUCHT');
            const btnDisabled = here || !known || !canAffordTravel;
            const statusLine = here
                ? `Sektor [${c.loc ? `${c.loc.x}, ${c.loc.y}` : '—'}] · Dein aktueller Standort`
                : (known
                    ? `Sektor [${c.loc ? `${c.loc.x}, ${c.loc.y}` : '—'}] · Route freigeschaltet (${free ? 'Verbündeten-Bonus: Gratis' : `Passage ${cost} KK · gratis ab Ruf Verbündeter`})`
                    : `Sektor [${c.loc ? `${c.loc.x}, ${c.loc.y}` : '—'}] · Route gesperrt — besuche die Stadt zuerst persönlich im Ödland!`);
            card.innerHTML = `
                <div class="flex items-center gap-3 min-w-0">
                    <img src="${c.img}" alt="${c.name}" class="w-12 h-12 object-cover rounded shrink-0 artwork-soft ${known ? '' : 'grayscale opacity-65'}">
                    <div class="min-w-0">
                        <div class="font-bold text-xl font-vt323 text-yellow-300 leading-none">${c.name}</div>
                        <div class="text-xs text-green-400/85 mt-1">${c.desc}</div>
                        <div class="text-[11px] font-mono ${known ? 'text-cyan-300' : 'text-yellow-400/90'} mt-0.5">${statusLine}</div>
                    </div>
                </div>
                <button type="button" class="action-button text-xs px-3 py-2 font-bold shrink-0" ${btnDisabled ? 'disabled' : ''}>
                    ${btnLabel}
                </button>
            `;
            const btn = card.querySelector('button');
            if (btn && !btnDisabled) {
                btn.onclick = () => {
                    if (typeof Game.travelBetweenCities === 'function') Game.travelBetweenCities(c.id);
                };
            }
            list.appendChild(card);
        });

        wrapper.appendChild(list);

        const backBtn = document.createElement('button');
        backBtn.type = "button";
        backBtn.className = "action-button w-full mt-3 shrink-0";
        backBtn.textContent = "ZURÜCK";
        backBtn.onclick = () => UI.backFromCityService(cid);
        wrapper.appendChild(backBtn);
        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'caravan_travel', cid);
    },

    renderCitadelArena: function(round = 1, playerScore = 0, foeScore = 0, lastNote = 'Wähle deine Kampfhaltung für Runde 1!') {
        const view = document.getElementById('view-container');
        if (!view || !Game.state) return;
        Game.state.view = 'citadel_arena';

        if (Game.state._citadelArenaLvl === Game.state.lvl && round === 1 && playerScore === 0 && foeScore === 0) {
            if (UI.log) UI.log('Das Sparring-Turnier der Zitadelle ist erst ab der nächsten Stufe wieder frei.', 'text-yellow-300');
            UI.backFromCityService('steel_citadel');
            return;
        }

        const done = round > 3 || playerScore >= 2 || foeScore >= 2;
        const won = playerScore > foeScore;

        if (done && Game.state._citadelArenaLvl !== Game.state.lvl) {
            Game.state._citadelArenaLvl = Game.state.lvl;
            if (won) {
                Game.state.caps = (Game.state.caps || 0) + 65;
                if (typeof Game.gainExp === 'function') Game.gainExp(45);
                if (window.CityReputation) window.CityReputation.add(Game.state, 'steel_citadel', 15, 'Arena-Sieg');
                if (UI.log) UI.log('⚔️ Sieg im Stählernen Ring! (+65 KK, +45 XP, +15 Ruf)', 'text-yellow-300 font-bold');
            } else {
                if (typeof Game.gainExp === 'function') Game.gainExp(15);
                if (window.CityReputation) window.CityReputation.add(Game.state, 'steel_citadel', 5, 'Arena-Teilnahme');
                if (UI.log) UI.log('⚔️ Knappes Sparring im Stählernen Ring (+15 XP, +5 Ruf).', 'text-cyan-300');
            }
            if (typeof Game.saveGame === 'function') Game.saveGame();
            if (typeof UI.update === 'function') UI.update();
        }

        view.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.innerHTML = `
            <div class="pip-header">
                <h2 class="pip-title">STÄHLERNER RING</h2>
                <div class="text-xs text-yellow-300 font-mono uppercase tracking-widest">Zitadellen-Sparring • Best of 3 (Kein TP-Risiko)</div>
            </div>
            <div class="flex-1 flex flex-col items-center justify-center gap-4 text-center p-2">
                <div class="border-2 border-yellow-500/70 bg-[#020d02] p-4 w-full max-w-md space-y-2">
                    <div class="text-xs font-mono text-cyan-300 tracking-widest">${done ? 'TURNIER ENDE' : `RUNDE ${round} / 3`}</div>
                    <div class="text-3xl font-vt323 text-[#39ff14] font-bold">DU ${playerScore} : ${foeScore} PALADIN-INITIAND</div>
                    <div class="text-sm text-green-200/90 italic border-t border-green-900 pt-2">${lastNote}</div>
                </div>
                ${done ? `
                    <div class="text-lg font-vt323 ${won ? 'text-yellow-300' : 'text-cyan-300'} font-bold">
                        ${won ? '🏆 SIEGER-PRÄMIE: +65 KK, +45 XP & +15 ZITADELLEN-RUF!' : '🛡 GUTE ÜBUNG: +15 XP & +5 ZITADELLEN-RUF!'}
                    </div>
                ` : `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full max-w-md">
                        <button type="button" data-move="heavy" class="action-button py-3 border-red-500 text-red-300 font-bold">💥 WUCHT<br><small class="text-[10px] font-normal">schlägt Konter</small></button>
                        <button type="button" data-move="feint" class="action-button py-3 border-cyan-500 text-cyan-300 font-bold">⚡ FINTE<br><small class="text-[10px] font-normal">schlägt Wucht</small></button>
                        <button type="button" data-move="guard" class="action-button py-3 border-yellow-500 text-yellow-300 font-bold">🛡️ KONTER<br><small class="text-[10px] font-normal">schlägt Finte</small></button>
                    </div>
                `}
            </div>
            <button type="button" id="btn-arena-back" class="action-button w-full mt-3 shrink-0">ZURÜCK ZUR ZITADELLE</button>
        `;

        if (!done) {
            const beats = { heavy: 'guard', feint: 'heavy', guard: 'feint' };
            const labels = { heavy: 'Wuchtstoß', feint: 'Finte', guard: 'Schildkonter' };
            const moves = ['heavy', 'feint', 'guard'];
            wrapper.querySelectorAll('[data-move]').forEach(btn => {
                btn.onclick = () => {
                    const pMove = btn.getAttribute('data-move');
                    const fMove = moves[Math.floor(Math.random() * moves.length)];
                    let ps = playerScore, fs = foeScore, msg = '';
                    if (pMove === fMove) {
                        const str = typeof Game.getStat === 'function' ? Game.getStat('STR') : 5;
                        const agi = typeof Game.getStat === 'function' ? Game.getStat('AGI') : 5;
                        if (str + agi >= 11) {
                            ps++;
                            msg = `Gleichstand bei ${labels[pMove]} – deine Technik setzt sich knapp durch! (+1 Punkt)`;
                        } else {
                            fs++;
                            msg = `Gleichstand bei ${labels[pMove]} – der Initiand drängt dich zurück!`;
                        }
                    } else if (beats[pMove] === fMove) {
                        ps++;
                        msg = `Volltreffer! Dein ${labels[pMove]} durchbricht ${labels[fMove]}! (+1 Punkt)`;
                    } else {
                        fs++;
                        msg = `Abfangen! Gegner kontert deinen ${labels[pMove]} mit ${labels[fMove]}.`;
                    }
                    UI.renderCitadelArena(round + 1, ps, fs, msg);
                };
            });
        }

        wrapper.querySelector('#btn-arena-back').onclick = () => UI.backFromCityService('steel_citadel');
        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'citadel_arena', 'steel_citadel');
    },

    // ==========================================
    // === BEGLEITER-TREFF (Gefährten-Menü) ===
    // ==========================================
    renderCompanions: function() {
        const view = document.getElementById('view-container');
        if (!view || !window.CompanionSystem || !Game.state) return;
        Game.state.view = 'companions';
        if (typeof Game.checkNewQuests === 'function') Game.checkNewQuests();
        view.innerHTML = '';

        const cState = window.CompanionSystem.ensureState(Game.state);
        const activeId = cState ? cState.active : null;
        const activeComp = window.CompanionSystem.getActive(Game.state);
        const activeLoy = activeComp ? window.CompanionSystem.getLoyaltyInfo(activeComp.id, Game.state) : null;

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.innerHTML = `
            <div class="pip-header flex items-center justify-between gap-3">
                <div>
                    <h2 class="pip-title leading-none">🐕 BEGLEITER-TREFF</h2>
                    <div class="text-xs text-green-500 tracking-widest uppercase mt-1">TREUE GEFÄHRTEN FÜR KAMPF, SPÄHUNG &amp; TRAGELAST</div>
                </div>
            </div>
            <div id="companion-active-banner" class="border border-green-700 bg-[#020e02] p-2.5 mb-2.5 text-xs flex flex-col gap-2 shrink-0">
                ${activeComp
                    ? `<div class="flex flex-wrap justify-between items-center gap-2">
                           <div><span class="text-green-500 uppercase">AKTIVER GEFÄHRTE:</span> <span class="text-cyan-300 font-bold">${activeComp.icon} ${activeComp.name}</span> <span class="text-yellow-300 font-mono">(${activeLoy.title} • Stufe ${activeLoy.level})</span></div>
                           <div class="text-[#39ff14] font-mono">+${window.CompanionSystem.getSlotBonus(Game.state)} Slots • +${window.CompanionSystem.getHitBonus(Game.state)}% V.A.T.S.${window.CompanionSystem.getCritBonus(Game.state) ? ` • +${window.CompanionSystem.getCritBonus(Game.state)}% Krit` : ''}</div>
                       </div>
                       <div class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-green-900/60">
                           <span class="text-green-400 uppercase font-mono">KAMPFHALTUNG:</span>
                           <div class="flex flex-wrap gap-1.5">
                               ${Object.values(window.CompanionSystem.STANCES).map(st => {
                                   const on = window.CompanionSystem.getStance(Game.state) === st.id;
                                   return `<button type="button" onclick="window.CompanionSystem.setStance('${st.id}'); UI.renderCompanions();" title="${st.desc}" class="action-button text-[11px] px-2 py-0.5 ${on ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold' : 'border-green-800 text-green-400'}">${st.icon} ${st.label} (${st.desc})</button>`;
                               }).join('')}
                           </div>
                       </div>`
                    : `<div class="text-yellow-300">Kein Begleiter aktiv — rekrutiere einen Gefährten oder aktiviere einen freigeschalteten Begleiter.</div>`
                }
            </div>
        `;

        const list = document.createElement('div');
        list.id = 'companion-list';
        list.className = "flex-1 overflow-y-auto overflow-x-hidden custom-scroll space-y-2.5 pr-1 min-h-0";

        const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
        const dogMeatCount = inv.filter(i => i && i.id === 'meat_dog').reduce((s, i) => s + (Number(i.count) || 0), 0);

        Object.values(window.CompanionSystem.ROSTER).forEach(comp => {
            const isUnlocked = cState && cState.unlocked.includes(comp.id);
            const isActive = activeId === comp.id;
            const loy = window.CompanionSystem.getLoyaltyInfo(comp.id, Game.state);
            const qDef = (Game.questDefs || []).find(q => q.id === comp.questId);
            const activeQuest = (Game.state.activeQuests || []).find(q => q && q.id === comp.questId);
            const completedQuest = Array.isArray(Game.state.completedQuests) && Game.state.completedQuests.includes(comp.questId);

            let questInfoHtml = '';
            if (isUnlocked) {
                questInfoHtml = `Stufe ${loy.level} (${loy.title}) • ${loy.assists}${loy.nextAt ? '/' + loy.nextAt : ''} Kampfeinsätze`;
            } else if (activeQuest && qDef) {
                if (qDef.type === 'collect_multi' && qDef.reqItems) {
                    const parts = Object.entries(qDef.reqItems).map(([id, req]) => {
                        const have = inv.filter(i => i && i.id === id).reduce((s, i) => s + (Number(i.count) || 0), 0);
                        const nm = (Game.items && Game.items[id] && Game.items[id].name) || id;
                        return `${nm}: ${Math.min(have, req)}/${req}`;
                    });
                    questInfoHtml = `${qDef.title}: ${parts.join(' • ')}`;
                } else {
                    const cur = Math.min(activeQuest.progress || 0, activeQuest.max || qDef.amount || 1);
                    const max = activeQuest.max || qDef.amount || 1;
                    questInfoHtml = `${qDef.title}: ${cur}/${max}${comp.id === 'rex' ? ` (oder 2× Hundefleisch: ${Math.min(dogMeatCount, 2)}/2)` : ''}`;
                }
            } else if (qDef) {
                const preDef = qDef.preReq ? (Game.questDefs || []).find(q => q.id === qDef.preReq) : null;
                const preMissing = qDef.preReq && !(Game.state.completedQuests || []).includes(qDef.preReq);
                const lvlMissing = (Game.state.lvl || 1) < (qDef.minLvl || 1);
                questInfoHtml = preMissing
                    ? `Voraussetzung: Erst „${preDef ? preDef.title : qDef.preReq}“ abschließen`
                    : (lvlMissing ? `Verfügbar ab Level ${qDef.minLvl}` : `Quest: ${qDef.title}`);
            }

            const masteryUnlocked = window.CompanionSystem.hasMastery(comp.id, Game.state);
            const mQDef = comp.masteryQuestId ? (Game.questDefs || []).find(q => q.id === comp.masteryQuestId) : null;
            const mActive = comp.masteryQuestId ? (Game.state.activeQuests || []).find(q => q && q.id === comp.masteryQuestId) : null;
            let masteryHtml = '';
            if (comp.masteryPerk) {
                if (masteryUnlocked) {
                    masteryHtml = `<div class="text-[11px] font-mono text-yellow-300">🌟 MEISTER-PERK AKTIV: ${comp.masteryPerk}</div>`;
                } else if (mActive && mQDef) {
                    masteryHtml = `<div class="text-[11px] font-mono text-cyan-300">◇ MEISTERQUEST (${mQDef.title}): ${mActive.progress || 0}/${mActive.max || mQDef.amount || 1} → ${comp.masteryPerk}</div>`;
                } else if (mQDef && isUnlocked) {
                    masteryHtml = `<div class="text-[11px] font-mono text-green-600">◇ MEISTERQUEST (ab Lvl ${mQDef.minLvl}): ${mQDef.title} → ${comp.masteryPerk}</div>`;
                }
            }

            const card = document.createElement('div');
            card.className = `border-2 p-3 flex flex-col gap-2 ${isActive ? 'border-cyan-400 bg-cyan-950/20' : (isUnlocked ? 'border-green-600 bg-[#020d02]' : 'border-green-900/60 bg-[#010601] opacity-85')}`;
            card.innerHTML = `
                <div class="flex justify-between items-start gap-2">
                    <div>
                        <div class="font-bold text-lg font-vt323 ${isActive ? 'text-cyan-300' : 'text-[#39ff14]'}">${comp.icon} ${comp.name}</div>
                        <div class="text-[11px] text-yellow-300 font-mono">${comp.role}${isUnlocked && loy.level > 1 ? ` • +${loy.bonusDmg} DMG, +${loy.bonusSlots} Slots${loy.bonusHit ? `, +${loy.bonusHit}% Treffer` : ''}` : ''}</div>
                    </div>
                    <span class="text-[10px] font-mono px-2 py-0.5 border ${isActive ? 'border-cyan-400 text-cyan-300' : (isUnlocked ? 'border-green-600 text-green-300' : 'border-green-900 text-green-500')}">
                        ${isActive ? 'AKTIV' : (isUnlocked ? 'BEREIT' : 'GESPERRT')}
                    </span>
                </div>
                <div class="text-xs text-green-300/90">${comp.desc}</div>
                ${comp.stage3Perk ? `<div class="text-[11px] font-mono ${loy.level >= 3 ? 'text-[#39ff14]' : 'text-green-700'}">${loy.level >= 3 ? '★ STUFE-3-PERK AKTIV:' : '○ AB STUFE 3:'} ${comp.stage3Perk}</div>` : ''}
                ${masteryHtml}
                <div class="flex flex-wrap justify-between items-center pt-1.5 border-t border-green-900/50 gap-2">
                    <div class="text-[11px] ${isUnlocked ? 'text-cyan-300' : 'text-yellow-300/90'} font-mono">${questInfoHtml}</div>
                    <div class="flex flex-wrap gap-1.5" data-comp-btn="${comp.id}"></div>
                </div>
            `;
            const btnBox = card.querySelector(`[data-comp-btn="${comp.id}"]`);
            if (isUnlocked) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `action-button text-xs px-3 py-1 font-bold ${isActive ? 'border-yellow-500 text-yellow-300' : ''}`;
                btn.textContent = isActive ? 'PAUSIEREN' : 'MITNEHMEN';
                btn.onclick = () => {
                    window.CompanionSystem.setActive(isActive ? null : comp.id);
                    UI.renderCompanions();
                };
                btnBox.appendChild(btn);
            } else {
                if (comp.id === 'rex' && !completedQuest && dogMeatCount >= 2) {
                    const meatBtn = document.createElement('button');
                    meatBtn.type = 'button';
                    meatBtn.className = 'action-button text-xs px-2.5 py-1 font-bold border-yellow-500 text-yellow-300';
                    meatBtn.textContent = '2× HUNDEFLEISCH GEBEN';
                    meatBtn.onclick = () => {
                        if (window.CompanionSystem.recruitRexWithMeat()) UI.renderCompanions();
                    };
                    btnBox.appendChild(meatBtn);
                }
                if (activeQuest) {
                    const isTracked = Game.state.trackedQuestId === comp.questId;
                    const trkBtn = document.createElement('button');
                    trkBtn.type = 'button';
                    trkBtn.className = `action-button text-xs px-2.5 py-1 ${isTracked ? 'border-cyan-400 text-cyan-300' : ''}`;
                    trkBtn.textContent = isTracked ? 'IM FOKUS ✓' : 'VERFOLGEN';
                    trkBtn.onclick = () => {
                        if (typeof Game.trackQuest === 'function') Game.trackQuest(comp.questId);
                        else Game.state.trackedQuestId = comp.questId;
                        UI.renderCompanions();
                    };
                    btnBox.appendChild(trkBtn);
                }
            }
            list.appendChild(card);
        });

        wrapper.appendChild(list);

        const footerBtn = document.createElement('button');
        footerBtn.type = "button";
        footerBtn.className = "action-button w-full mt-3 shrink-0";
        footerBtn.textContent = "ZURÜCK";
        footerBtn.onclick = () => UI.backFromCityService();
        wrapper.appendChild(footerBtn);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'companions');
    },

    // ==========================================
    // === SCHWARZES BRETT (Kopfgeld-Aufträge) ===
    // ==========================================
    renderBountyBoard: function() {
        const view = document.getElementById('view-container');
        if (!view || !window.BountyBoard || !Game.state) return;
        Game.state.view = 'bounties';
        view.innerHTML = '';

        const board = window.BountyBoard.getBoard(Game.state);
        const allClaimed = board.every(c => c.status === 'claimed');
        const refreshCost = allClaimed ? 0 : 15;
        const completedTotal = Number(Game.state.bounties?.completed || 0);

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";

        const cid = (Game.state && Game.state.currentCityId) || 'rusty_springs';
        const cityBoardLabel = cid === 'new_arroyo' ? 'OASE NEU-ARROYO' : (cid === 'steel_citadel' ? 'STAHL-ZITADELLE' : 'RUSTY SPRINGS');

        wrapper.innerHTML = `
            <div class="pip-header flex items-center justify-between gap-3">
                <div>
                    <h2 class="pip-title leading-none">📌 SCHWARZES BRETT</h2>
                    <div class="text-xs text-green-500 tracking-widest uppercase mt-1">${cityBoardLabel} KOPFGELDER · ERLEDIGT: ${completedTotal}</div>
                </div>
                <div class="pip-subpanel px-3 py-1.5 flex flex-col items-end shrink-0">
                    <span class="text-[10px] text-green-500 font-bold tracking-widest">VERMÖGEN</span>
                    <span class="text-xl text-yellow-400 font-bold font-vt323 leading-none">${Game.state.caps} KK</span>
                </div>
            </div>
        `;

        const list = document.createElement('div');
        list.id = 'bounty-board-list';
        list.className = "flex-1 overflow-y-auto overflow-x-hidden custom-scroll space-y-2.5 pr-1 min-h-0";

        if (typeof window.BountyBoard.getDailyChallenge === 'function') {
            const dc = window.BountyBoard.getDailyChallenge(Game.state);
            if (dc) {
                const dcProg = Math.min(dc.max, Number(dc.progress) || 0);
                const dcReady = !dc.claimed && dcProg >= dc.max;
                const dcPct = Math.min(100, Math.floor((dcProg / Math.max(1, dc.max)) * 100));
                const dcCard = document.createElement('div');
                dcCard.id = 'daily-challenge-card';
                dcCard.className = `border-2 p-3 flex flex-col gap-1.5 ${dc.claimed ? 'border-green-900/50 bg-[#010601] opacity-60' : (dcReady ? 'border-yellow-400 bg-yellow-950/25' : 'border-cyan-500 bg-cyan-950/15')}`;
                dcCard.innerHTML = `
                    <div class="flex justify-between items-start gap-2">
                        <div>
                            <div class="font-bold text-lg font-vt323 ${dc.claimed ? 'text-green-600 line-through' : 'text-yellow-300'}">⭐ ${dc.title}</div>
                            <div class="text-xs text-green-300/90">${dc.desc}</div>
                        </div>
                        <span class="text-[10px] font-mono px-2 py-0.5 border ${dc.claimed ? 'border-green-800 text-green-500' : (dcReady ? 'border-yellow-400 text-yellow-300' : 'border-cyan-500 text-cyan-300')}">${dc.claimed ? 'EINGELÖST' : `${dcProg}/${dc.max}`}</span>
                    </div>
                    <div class="w-full bg-black border border-green-900 h-2 overflow-hidden">
                        <div class="${dcReady ? 'bg-yellow-400' : 'bg-cyan-400'} h-full transition-all" style="width:${dcPct}%"></div>
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-mono">
                        <span class="text-yellow-300">BONUS (${dc.date}): ${dc.reward.caps} KK · ${dc.reward.xp} XP · 1× Legendäres Modul · +20 Ruf</span>
                        ${dcReady ? `<button type="button" onclick="window.BountyBoard.claimDailyChallenge(); UI.renderBountyBoard();" class="action-button text-xs px-3 py-1 font-bold border-yellow-400 text-yellow-300">EINLÖSEN ★</button>` : ''}
                    </div>
                `;
                list.appendChild(dcCard);
            }
        }

        board.forEach(c => {
            const prog = window.BountyBoard.getProgress(c, Game.state);
            const ready = window.BountyBoard.isReady(c, Game.state);
            const claimed = c.status === 'claimed';
            const active = c.status === 'active';
            const pct = Math.min(100, Math.floor((prog / Math.max(1, c.max)) * 100));

            const r = c.reward || {};
            const rewardParts = [];
            if (r.caps) rewardParts.push(`${r.caps} KK`);
            if (r.xp) rewardParts.push(`${r.xp} XP`);
            if (r.itemId && r.itemQty) {
                const iName = (Game.items && Game.items[r.itemId]?.name) || r.itemId;
                rewardParts.push(`${r.itemQty}× ${iName}`);
            }
            if (r.recipeId) {
                const known = Array.isArray(Game.state.knownRecipes) && Game.state.knownRecipes.includes(r.recipeId);
                const modName = (Game.items && r.modFallback && Game.items[r.modFallback]?.name) || 'Mod-Bauplan';
                rewardParts.push(known ? `1× ${modName}` : `Bauplan: ${modName}`);
            }

            const borderCls = claimed
                ? 'border-green-900/50 bg-[#010601] opacity-55'
                : (ready ? 'border-yellow-400 bg-yellow-950/20' : (active ? 'border-cyan-600 bg-[#020d02]' : 'border-green-700 bg-[#020d02]'));

            const card = document.createElement('div');
            card.className = `border-2 ${borderCls} p-3 flex flex-col gap-2`;
            card.innerHTML = `
                <div class="flex justify-between items-start gap-2">
                    <div class="min-w-0">
                        <div class="font-bold text-lg font-vt323 tracking-wider ${claimed ? 'text-green-600 line-through' : (ready ? 'text-yellow-300' : 'text-[#39ff14]')}">${c.title}</div>
                        <div class="text-xs text-green-300/85 mt-0.5">${c.desc}</div>
                    </div>
                    <span class="text-[10px] font-mono px-2 py-0.5 border shrink-0 ${claimed ? 'border-green-800 text-green-500' : (ready ? 'border-yellow-400 text-yellow-300' : (active ? 'border-cyan-500 text-cyan-300' : 'border-green-700 text-green-400'))}">
                        ${claimed ? 'ERLEDIGT' : (ready ? 'ABHOLBEREIT' : (active ? 'AKTIV' : 'OFFEN'))}
                    </span>
                </div>
                ${active ? `
                    <div class="w-full bg-black border border-green-900 h-2.5 overflow-hidden">
                        <div class="${ready ? 'bg-yellow-400' : 'bg-[#39ff14]'} h-full transition-all" style="width:${pct}%"></div>
                    </div>
                    <div class="flex justify-between text-[11px] font-mono text-yellow-200">
                        <span>FORTSCHRITT: ${prog} / ${c.max}</span>
                        <span>${pct}%</span>
                    </div>
                ` : ''}
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-green-900/60">
                    <div class="text-xs font-mono text-yellow-300">BELOHNUNG: ${rewardParts.join(' · ')}</div>
                    <div class="flex gap-2" data-bounty-actions="${c.id}"></div>
                </div>
            `;

            const actBox = card.querySelector(`[data-bounty-actions="${c.id}"]`);
            if (!claimed) {
                if (!active) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'action-button text-xs px-3 py-1 font-bold';
                    btn.textContent = 'ANNEHMEN';
                    btn.onclick = () => { window.BountyBoard.accept(c.id); UI.renderBountyBoard(); };
                    actBox.appendChild(btn);
                } else {
                    if (ready) {
                        const claimBtn = document.createElement('button');
                        claimBtn.type = 'button';
                        claimBtn.className = 'action-button text-xs px-3 py-1 font-bold border-yellow-400 text-yellow-300';
                        claimBtn.textContent = 'BELOHNUNG ABHOLEN';
                        claimBtn.onclick = () => { window.BountyBoard.claim(c.id); UI.renderBountyBoard(); };
                        actBox.appendChild(claimBtn);
                    }
                    const dropBtn = document.createElement('button');
                    dropBtn.type = 'button';
                    dropBtn.className = 'action-button text-xs px-2 py-1 border-red-700 text-red-400';
                    dropBtn.textContent = 'AUFGEBEN';
                    dropBtn.onclick = () => { window.BountyBoard.abandon(c.id); UI.renderBountyBoard(); };
                    actBox.appendChild(dropBtn);
                }
            }
            list.appendChild(card);
        });

        if (window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES)) {
            const apexHead = document.createElement('div');
            apexHead.className = 'text-xs text-red-400 font-bold tracking-widest uppercase border-b border-red-900 pt-3 pb-1';
            apexHead.textContent = '☠️ APEX-WELTBOSSE (ENDGAME AB LVL 8 · 1× JE STUFE)';
            list.appendChild(apexHead);

            window.WastelandApex.BOSSES.forEach(b => {
                const st = window.WastelandApex.getStatus(b.id, Game.state);
                const card = document.createElement('div');
                card.className = `border-2 p-3 flex flex-col gap-1.5 ${st && st.canFight ? 'border-red-600 bg-[#140303]' : 'border-red-900/50 bg-[#090202] opacity-85'}`;
                card.innerHTML = `
                    <div class="flex justify-between items-start gap-2">
                        <div>
                            <div class="font-bold text-lg font-vt323 text-red-300">${b.name}</div>
                            <div class="text-[11px] font-mono text-yellow-300">${b.badge} · Erlegt: ${st ? st.kills : 0}×</div>
                        </div>
                        <div class="text-xs font-mono text-yellow-400 font-bold">+${b.loot} KK · Legendäres Modul</div>
                    </div>
                    <div class="text-xs text-green-300/85">${b.desc}</div>
                    <div class="flex justify-end pt-1" data-apex-btn="${b.id}"></div>
                `;
                const btnBox = card.querySelector(`[data-apex-btn="${b.id}"]`);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'action-button text-xs px-3 py-1 font-bold border-red-500 text-red-300';
                if (!st || !st.lvlMet) {
                    btn.textContent = `AB LEVEL ${b.minLvl}`;
                    btn.disabled = true;
                } else if (st.doneThisLvl) {
                    btn.textContent = `ERLEGT (STUFE ${Game.state.lvl})`;
                    btn.disabled = true;
                } else {
                    btn.textContent = 'AUFSPÜREN & KÄMPFEN ▶';
                    btn.onclick = () => window.WastelandApex.startFight(b.id);
                }
                btnBox.appendChild(btn);
                list.appendChild(card);
            });
        }

        wrapper.appendChild(list);

        const footer = document.createElement('div');
        footer.className = "grid grid-cols-2 gap-2 mt-3 shrink-0";
        const refBtn = document.createElement('button');
        refBtn.type = "button";
        refBtn.className = "action-button text-sm border-cyan-600 text-cyan-300";
        refBtn.textContent = refreshCost === 0 ? "NEUE AUSHÄNGE (GRATIS)" : `NEUE AUSHÄNGE (${refreshCost} KK)`;
        refBtn.disabled = refreshCost > 0 && Game.state.caps < refreshCost;
        refBtn.onclick = () => { window.BountyBoard.refresh(); UI.renderBountyBoard(); };
        footer.appendChild(refBtn);

        const backBtn = document.createElement('button');
        backBtn.type = "button";
        backBtn.className = "action-button text-sm";
        backBtn.textContent = "ZURÜCK";
        backBtn.onclick = () => UI.backFromCityService();
        footer.appendChild(backBtn);
        wrapper.appendChild(footer);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'bounties', cid);
    },

    // ==========================================
    // === SHOP LOGIC (FIXED FOOTER) ===
    // ==========================================
    renderShop: function(mode = 'buy') {
        const view = document.getElementById('view-container');
        if(!view) return;
        view.innerHTML = ''; 

        Game.state.view = 'shop';
        this.shopMode = mode;
        Game.checkShopRestock(); 

        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.dataset.shopMode = mode;

        const usedSlots = Game.getUsedSlots();
        const maxSlots = Game.getMaxSlots();
        const isFull = usedSlots >= maxSlots;
        const invColor = isFull ? "text-red-400 animate-pulse" : "text-[#39ff14]";

        const bountiesDone = Number((Game.state.bounties && Game.state.bounties.completed) || 0);
        const bountyPct = bountiesDone >= 15 ? 15 : (bountiesDone >= 5 ? 10 : 0);
        const cityFactor = (window.CityReputation && typeof window.CityReputation.getShopFactor === 'function')
            ? window.CityReputation.getShopFactor(Game.state, Game.state.currentCityId)
            : 1;
        const cityPct = Math.round((1 - cityFactor) * 100);
        const repDiscPct = Math.max(bountyPct, cityPct);
        const caravanPerkLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('caravan_favorite') : 0;
        const caravanPerkPct = caravanPerkLvl * 5;
        const shopTitle = Game.state.currentCityId === 'new_arroyo'
            ? 'BOTANIK-BASAR'
            : (Game.state.currentCityId === 'steel_citadel' ? 'ZITADELLEN-WAFFENKAMMER' : 'HANDELSPOSTEN');

        const header = document.createElement('div');
        header.className = "pip-header text-left";
        header.innerHTML = `
            <div class="flex justify-between items-start gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                    <img src="assets/town-trader.jpg" alt="" class="w-10 h-10 object-contain shrink-0 hidden sm:block artwork-soft">
                    <div class="min-w-0">
                        <h2 class="pip-title leading-none">${shopTitle}</h2>
                        <div class="text-xs text-green-500 font-mono mt-0.5">HÄNDLER: <span class="font-bold text-yellow-400">${Game.state.shop.merchantCaps} KK</span>${repDiscPct > 0 ? ` · <span class="text-cyan-300">RUF-RABATT -${repDiscPct}%</span>` : ''}${caravanPerkPct > 0 ? ` · <span class="text-amber-300">KARAWANEN-PERK -${caravanPerkPct}%/+${caravanPerkLvl * 10}%</span>` : ''}${Game.state.hardcoreMode ? ' · <span class="text-amber-400">💀 HARTER MODUS +10%</span>' : ''}</div>
                    </div>
                </div>
                <div class="flex items-start gap-1.5 shrink-0">
                    <div class="pip-subpanel px-2 py-0.5 flex flex-col items-end">
                         <span class="text-[10px] text-green-500 uppercase tracking-widest">GEWICHT</span>
                         <span class="text-lg ${invColor} font-bold font-vt323 leading-none">${usedSlots} / ${maxSlots}</span>
                    </div>
                    <div class="pip-subpanel px-2 py-0.5 flex flex-col items-end">
                        <span class="text-[10px] text-green-500 uppercase tracking-widest">VERMÖGEN</span>
                        <span class="text-lg text-yellow-400 font-bold font-vt323 leading-none">${Game.state.caps} KK</span>
                    </div>
                    <button type="button" class="action-button pip-back-btn" onclick="UI.backFromCityService()">ZURÜCK</button>
                </div>
            </div>
        `;
        wrapper.appendChild(header);

        // CONTROLS
        const controlsDiv = document.createElement('div');
        controlsDiv.className = "pip-subpanel mb-2 shrink-0";
        
        const getBtnClass = (val) => {
            if (UI.shopQty === val) return "bg-[#39ff14] text-black border-[#39ff14] font-bold"; 
            return "bg-black text-green-400 border-green-700 hover:border-[#39ff14] hover:text-[#39ff14]"; 
        };

        let inputValue = (UI.shopQty === 'max') ? '' : UI.shopQty;

        const getShopTabClass = (m) => (mode === m)
            ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold"
            : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";

        controlsDiv.innerHTML = `
            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-xs text-green-400">
                    <span class="uppercase tracking-widest font-bold">MENGENAUSWAHL</span>
                </div>
                <div class="flex gap-2 h-10">
                    <input type="number" id="shop-qty-input" value="${inputValue}" placeholder="Menge"
                        class="w-20 bg-black border border-green-600 text-green-400 text-center font-bold text-xl focus:border-[#39ff14] focus:text-yellow-400 outline-none"
                        oninput="UI.setShopQty(this.value, 'input')">
                    
                    <button type="button" onclick="UI.setShopQty(1)" class="flex-1 border ${getBtnClass(1)} transition-all uppercase tracking-wider">1x</button>
                    <button type="button" onclick="UI.setShopQty(10)" class="flex-1 border ${getBtnClass(10)} transition-all uppercase tracking-wider">10x</button>
                    <button type="button" onclick="UI.setShopQty('max')" class="flex-1 border ${getBtnClass('max')} transition-all uppercase tracking-wider">MAX</button>
                </div>
            </div>
            
            <div class="flex mt-3 border-b-2 border-green-800">
                <button type="button" onclick="UI.renderShop('buy')" class="flex-1 py-2 text-center uppercase font-vt323 text-2xl tracking-widest ${getShopTabClass('buy')}">KAUFEN</button>
                <button type="button" onclick="UI.renderShop('sell')" class="flex-1 py-2 text-center uppercase font-vt323 text-2xl tracking-widest ${getShopTabClass('sell')}">VERKAUFEN</button>
            </div>
        `;
        wrapper.appendChild(controlsDiv);

        // ITEM LIST CONTAINER
        const listContent = document.createElement('div');
        listContent.id = "shop-list";
        listContent.className = "w-full space-y-2 pb-4";
        wrapper.appendChild(listContent);

        view.appendChild(wrapper);
        this.mountTown3dStage(wrapper, 'shop');

        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled()) {
            const pBar = document.createElement('div');
            pBar.id = 'shop-3d-item-bar';
            pBar.className = 'w-full mb-3 p-2 border border-green-700/80 bg-[#020c03] rounded flex items-center gap-3';
            pBar.innerHTML = `
                <div id="shop-3d-item-stage" class="w-28 h-24 shrink-0 border border-green-800/80 bg-black rounded overflow-hidden"></div>
                <div class="flex-1 min-w-0">
                    <div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">🔮 3D-WARENSCHAU</div>
                    <div id="shop-3d-item-title" class="text-lg font-vt323 font-bold text-[#39ff14] truncate">WÄHLE EINE WARE</div>
                    <div id="shop-3d-item-meta" class="text-xs font-mono text-green-400/85 truncate">Überfahre ein Angebot für Live-3D</div>
                </div>
            `;
            wrapper.insertBefore(pBar, listContent);
        }

        if(mode === 'buy') this.renderShopBuy(listContent);
        else this.renderShopSell(listContent);
    },

    previewShopItem3d: function(itemDef, invItem = null, metaText = '') {
        if (typeof document === 'undefined' || !itemDef) return false;
        const stage = document.getElementById('shop-3d-item-stage');
        if (!stage || typeof window === 'undefined' || !window.World3D || !window.World3D.isEnabled?.() || typeof window.World3D.ensureReadyForPreview !== 'function') {
            return false;
        }
        const titleEl = document.getElementById('shop-3d-item-title');
        const metaEl = document.getElementById('shop-3d-item-meta');
        if (titleEl) titleEl.textContent = (invItem?.props?.name) || itemDef.name || itemDef.id || 'WARE';
        if (metaEl && metaText) metaEl.textContent = metaText;
        window.World3D.ensureReadyForPreview(stage, itemDef, invItem);
        return true;
    },

    renderShopBuy: function(container) {
        if(!container) return;
        container.innerHTML = '';

        const stock = Game.state.shop.stock || {};
        const myCaps = Game.state.caps;

        const ammoRows = Object.keys(Game.items)
            .filter(id => Game.items[id] && Game.items[id].type === 'ammo')
            .map(id => ({ id, qty: Game.ammoStockOf ? Game.ammoStockOf(id) : 0, item: Game.items[id] }))
            .filter(entry => entry.qty > 0)
            .sort((a, b) => (a.item.cost || 1) - (b.item.cost || 1));

        let firstShopPreview = null;
        const createRow = (symbol, name, qty, price, key, isAmmo = false) => {
            const canBuy = myCaps >= price;
            
            let colorText = isAmmo ? 'text-yellow-300' : 'text-green-300';
            let colorBorder = isAmmo ? 'border-yellow-600' : 'border-green-700';
            let colorBg = canBuy ? 'bg-[#020d02] hover:bg-[#062106] hover:border-[#39ff14]' : 'bg-[#120404] border-red-900 opacity-55';
            let colorSub = isAmmo ? 'text-yellow-500/80' : 'text-green-500/80';
            let colorBtn = canBuy ? 'text-[#39ff14]' : 'text-red-500';

            if (!canBuy) {
                colorText = 'text-red-300';
                colorBorder = 'border-red-900';
                colorSub = 'text-red-400/75';
            }

            const row = document.createElement('div');
            row.className = `shop-item-row flex justify-between items-center mb-2 border-2 ${colorBorder} ${colorBg} h-16 relative z-10 transition-all select-none`;
            const itemDef = Game.items && Game.items[key];
            const metaLine = `${price} KK · Vorrat ${qty}`;
            if (itemDef) {
                if (!firstShopPreview) firstShopPreview = { itemDef, metaLine };
                row.onmouseenter = () => UI.previewShopItem3d(itemDef, null, metaLine);
            }
            
            if (canBuy) {
                row.style.cursor = 'pointer';
                row.setAttribute('onclick', `Game.buyItem('${key}', UI.shopQty)`);
            } else {
                row.style.cursor = 'not-allowed';
            }

            row.innerHTML = `
                <div class="flex items-center gap-3 p-2 flex-grow overflow-hidden pointer-events-none">
                    <div class="w-12 h-12 flex items-center justify-center bg-black/60 border border-green-900">${symbol}</div>
                    <div class="flex flex-col truncate">
                        <span class="font-bold text-lg font-vt323 truncate leading-none pt-1 ${colorText}">${name}</span>
                        <span class="text-xs ${colorSub} font-mono uppercase">Vorrat: ${qty} | Preis: ${price} KK</span>
                    </div>
                </div>
                <div class="h-full flex flex-col justify-center items-end border-l-2 ${colorBorder} bg-black/40 min-w-[100px]">
                    <button type="button" class="w-full h-full text-sm font-bold uppercase tracking-wider bg-transparent border-none ${colorBtn}" style="pointer-events: none;">
                        KAUFEN
                    </button>
                </div>
            `;
            return row;
        };

        if(ammoRows.length > 0) {
            const eqWpn = Game.state && Game.state.equip && Game.state.equip.weapon;
            const eqWpnDef = eqWpn && Game.items && Game.items[eqWpn.id];
            const activeAmmoId = eqWpn && (eqWpn.ammoType || (eqWpnDef && eqWpnDef.ammoType));
            const activeAmmoEntry = activeAmmoId ? ammoRows.find(a => a.id === activeAmmoId) : null;
            if (activeAmmoEntry && activeAmmoEntry.qty >= 10) {
                const refillPrice = Math.max(1, Math.round((activeAmmoEntry.item.cost || 1) * 10 * (typeof Game.charismaFaktor === 'function' ? Game.charismaFaktor('kaufen') : 1)));
                const canRefill = myCaps >= refillPrice;
                const refillBtn = document.createElement('button');
                refillBtn.type = 'button';
                refillBtn.id = 'btn-shop-refill-ammo';
                refillBtn.disabled = !canRefill;
                refillBtn.className = `action-button w-full mb-2 text-xs font-bold ${canRefill ? 'border-cyan-400 text-cyan-300' : 'opacity-50 cursor-not-allowed'}`;
                refillBtn.textContent = `SCHNELLKAUF: 10× ${activeAmmoEntry.item.name.toUpperCase()} FÜR AKTIVE WAFFE (${refillPrice} KK)`;
                refillBtn.onclick = () => Game.buyItem(activeAmmoEntry.id, 1);
                container.appendChild(refillBtn);
            }
            ammoRows.forEach(entry => {
                container.appendChild(createRow(UI.itemSymbol(entry.id, 'ammo', 'gross'),
                    "10x " + entry.item.name.toUpperCase(),
                    entry.qty, (entry.item.cost || 1) * 10, entry.id, true));
            });
            container.innerHTML += `<div class="h-px bg-green-900/60 my-4 mx-2"></div>`;
        }

        const categories = {
            'consumable': { icon: 'consumable', label: 'MEDIZIN', items: [] },
            'weapon': { icon: 'weapon', label: 'WAFFEN', items: [] },
            'weapon_mod': { icon: 'weapon_mod', label: 'WAFFEN-MODS', items: [] },
            'armor_mod': { icon: 'armor_mod', label: 'RÜSTUNGS-MODS', items: [] },
            'body': { icon: 'body', label: 'RÜSTUNG', items: [] },
            'component': { icon: 'component', label: 'MATERIAL', items: [] },
            'misc': { icon: 'junk', label: 'SONSTIGES', items: [] }
        };

        Object.keys(stock).forEach(key => {
            if (key === 'fists' || key === 'vault_suit' || key === 'mele') return;
            if(stock[key] <= 0) return;
            
            const item = Game.items[key];
            if(!item) return;
            const catKey = ['head', 'body', 'arms', 'legs', 'feet', 'back'].includes(item.type)
                ? 'body'
                : (item.type === 'rare' ? 'component' : item.type);
            const cat = categories[catKey] || categories['misc'];
            cat.items.push({key, ...item});
        });

        for(let catKey in categories) {
            const cat = categories[catKey];
            if(cat.items.length > 0) {
                const header = document.createElement('h3');
                header.className = "text-yellow-400 font-bold border-b border-green-800 mt-4 mb-2 pl-1 text-xs uppercase tracking-widest font-mono flex items-center gap-1.5";
                header.innerHTML = `${typeof UI.pipIcon === 'function' ? UI.pipIcon(cat.icon, 'w-4 h-4') : ''}<span>${cat.label}</span>`;
                container.appendChild(header);

                cat.items.forEach(data => {
                    container.appendChild(createRow(UI.itemSymbol(data.key, data.type, 'gross'),
                        data.name, stock[data.key], data.cost, data.key, false));
                });
            }
        }
        if (firstShopPreview && typeof UI.previewShopItem3d === 'function') {
            UI.previewShopItem3d(firstShopPreview.itemDef, null, firstShopPreview.metaLine);
        }
    },

    renderShopSell: function(container) {
        if(!container) return;
        container.innerHTML = '';

        if(Game.state.inventory.length === 0) {
            container.innerHTML = '<div class="text-center text-green-700 mt-10 font-mono border border-green-900 bg-[#020a02] p-6">INVENTAR LEER</div>';
            return;
        }

        let firstSellPreview = null;
        Game.state.inventory.forEach((item, idx) => {
            const def = Game.items[item.id];
            if(!def) return;
            
            // [FIX] Fäuste & Camp Kit können nicht verkauft werden
            if (item.id === 'fists' || item.id === 'camp_kit') return;

            let valMult = (item.props && item.props.valMult ? item.props.valMult : 1) + (item.props && item.props.modValBonus ? item.props.modValBonus : 0);
            const chaSell = typeof Game.charismaFaktor === 'function' ? Game.charismaFaktor('verkaufen') : 1;
            const caravanSellLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('caravan_favorite') : 0;
            let sellPrice = Math.floor((def.cost * 0.25) * valMult * chaSell * (1 + caravanSellLvl * 0.10));
            if(sellPrice < 1) sellPrice = 1;
            const canSell = Game.state.shop.merchantCaps >= sellPrice;
            const name = (item.props && item.props.name) ? item.props.name : def.name;

            const div = document.createElement('div');
            div.className = `shop-item-row flex justify-between items-center mb-2 border-2 ${canSell ? 'border-green-700 bg-[#020d02] hover:bg-[#062106] hover:border-[#39ff14]' : 'border-red-900 bg-[#120404] opacity-55'} h-14 transition-all select-none relative z-10`;
            const metaLine = `Verkauf ${sellPrice} KK · x${item.count}`;
            if (!firstSellPreview) firstSellPreview = { def, item, metaLine };
            div.onmouseenter = () => UI.previewShopItem3d(def, item, metaLine);
            
            if(canSell) {
                div.style.cursor = 'pointer';
                div.setAttribute('onclick', `Game.sellItem(${idx}, UI.shopQty)`);
            } else {
                div.style.cursor = 'not-allowed';
            }

            div.innerHTML = `
                <div class="flex items-center gap-3 p-2 flex-grow overflow-hidden pointer-events-none">
                    <div class="flex items-center gap-2 overflow-hidden">
                        ${UI.itemSymbol(item.id, def.type, 'mittel')}
                        <div class="text-green-300 font-bold text-lg font-vt323 truncate">${name} <span class="text-green-600 text-sm">x${item.count}</span></div>
                    </div>
                </div>
                <div class="h-full flex flex-col justify-center items-end border-l-2 border-green-800 bg-black/40 min-w-[100px] pointer-events-none">
                    <div class="font-bold text-yellow-400 text-lg w-full text-center border-b border-green-900 font-vt323">${sellPrice}</div>
                    <button type="button" class="flex-grow w-full h-full text-xs font-bold uppercase tracking-wider bg-transparent text-[#39ff14]">VERKAUFEN</button>
                </div>
            `;
            container.appendChild(div);
        });
        if (firstSellPreview && typeof UI.previewShopItem3d === 'function') {
            UI.previewShopItem3d(firstSellPreview.def, firstSellPreview.item, firstSellPreview.metaLine);
        }
    },

    setShopQty: function(val, source) {
        if (source === 'input') {
            const parsed = parseInt(val);
            if (!isNaN(parsed) && parsed > 0) {
                this.shopQty = parsed;
            } else {
                this.shopQty = 1; 
            }
            this.updateShopQtyVisuals();
        } else {
            this.shopQty = val;
            const inputEl = document.getElementById('shop-qty-input');
            if (inputEl) {
                inputEl.value = (val === 'max') ? '' : val;
                inputEl.placeholder = (val === 'max') ? 'MAX' : 'Menge';
            }
            this.updateShopQtyVisuals();
        }
    },

    updateShopQtyVisuals: function() {
        if (document.activeElement && document.activeElement.id !== 'shop-qty-input') {
            const mode = this.shopMode === 'sell' ? 'sell' : 'buy';
            this.renderShop(mode);
        }
    }
});
