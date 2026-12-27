// [TIMESTAMP] 2026-01-18 11:30:00 - ui_view_camp.js - Fixed Upgrade Cost Calculation (Multi-Stack Support)

Object.assign(UI, {

    // Status-Speicher: 'main' oder 'cooking'
    campMode: 'main',
    cookingMethodFilter: 'all',
    _cookRitualTimer: null,
    _cookRitualActive: false,

    COOKING_METHODS: {
        grill: { label: 'GRILLEN', badge: '🔥 GRILLEN', verb: 'Wird über offenen Flammen gegrillt…', art: 'assets/cook-grill.jpg' },
        stew:  { label: 'SCHMOREN', badge: '🍲 SCHMOREN', verb: 'Schmort langsam im schweren Gusstopf…', art: 'assets/cook-stew.jpg' },
        boil:  { label: 'KOCHEN', badge: '🧪 KOCHEN', verb: 'Kocht & entgiftet im Lagerkessel…', art: 'assets/cook-boil.jpg' }
    },

    // Helper für das Info-Popup
    showCampInfo: function() {
        let rows = '';
        for(let l=1; l<=10; l++) {
            let healPct = 30 + ((l - 1) * 8); 
            if(l >= 10) healPct = 100;
            if(healPct > 100) healPct = 100;

            let costStr = '<span class="text-gray-600">-</span>';
            if (l === 1) {
                costStr = '<span class="text-gray-500">Start (kostenlos)</span>';
            } else {
                const cost = Game.getCampUpgradeCost(l - 1);
                if(cost) {
                    costStr = `${cost.count}x ${cost.name}`;
                }
            }

            const currentLvl = (Game.state.camp && Game.state.camp.level) ? Game.state.camp.level : 1;
            const isCurrent = (l === currentLvl);
            const bgClass = isCurrent ? "bg-green-950/60 border border-yellow-500" : "border-b border-green-900/50";
            const textClass = isCurrent ? "text-yellow-400 font-bold" : "text-green-400";

            rows += `
<div class="flex justify-between items-center py-1 px-2 ${bgClass} text-xs">
<div class="w-12 ${textClass}">Lvl ${l}</div>
<div class="w-20 text-[#39ff14] text-center">${Math.floor(healPct)}% HP</div>
<div class="flex-1 text-right text-green-300">${costStr}</div>
</div>`;
        }

        const content = `
<div class="flex justify-between text-xs text-yellow-400 font-bold mb-2 px-2 uppercase tracking-wider border-b border-green-800 pb-1">
<span class="w-12">Stufe</span>
<span class="w-20 text-center">Heilung</span>
<span class="flex-1 text-right">Kosten</span>
</div>
<div class="flex flex-col gap-1 max-h-[50vh] overflow-y-auto custom-scroll mb-4 border border-green-800 bg-black/70 p-1">${rows}
</div>
<div class="text-xs text-green-500/80 text-center italic">Höhere Stufen heilen effektiver und vergrößern die Lagertruhe<br>(10 Plätze auf Stufe 1, +5 je Stufe). Schlafen verursacht 5 RAD vor Schutz.
</div>`;

        this.showInfoDialog("LAGER INFO", content);
    },

    syncCamp3dStage: function(subView = null, cookingActive = false, cookMethodOverride = null) {
        if (typeof document === 'undefined') return;
        const stageEl = document.getElementById('camp-3d-stage');
        if (!stageEl || typeof window === 'undefined' || !window.World3D || typeof window.World3D.ensureReadyForScene !== 'function') return;
        const method = cookMethodOverride || (this.cookingMethodFilter === 'all' ? 'grill' : this.cookingMethodFilter);
        window.World3D.ensureReadyForScene(stageEl, 'camp', {
            subView: subView || this.campMode || 'main',
            campLevel: Number(Game?.state?.camp?.level || 1),
            cookMethod: method,
            cookingActive: Boolean(cookingActive),
            biome: Game?.state?.currentBiome || 'wasteland'
        });
    },

    // Vorschau ist rein lesend; Strahlungsreste werden erst beim Schlafen verbraucht.
    schlafBestaetigen: async function() {
        const state = Game.state;
        const camp = state && state.camp;
        const vorher = Game.campSchlafVorschau();
        if (!vorher || !window.PipDialog) return;
        this.syncCamp3dStage('sleep', false);
        const warnung = vorher.toedlich
            ? ' WARNUNG: Diese Strahlung ist tödlich!'
            : (vorher.maxDanach <= state.maxHp * 0.25 ? ' WARNUNG: Deine Strahlung ist gefährlich hoch.' : '');
        const dialogVorher = state.inDialog;
        state.inDialog = true;
        let bestaetigt;
        try {
            bestaetigt = await window.PipDialog.confirm({
                titel: 'IM LAGER SCHLAFEN?',
                text: `Sofortige Ruhe: TP ${state.hp} → ${vorher.hpDanach}; Strahlung +${vorher.dosis} RAD (danach ${vorher.radDanach}/${state.maxHp}). Maximale TP danach: ${vorher.maxDanach}.${warnung}`,
                bestaetigen: 'SCHLAFEN', abbrechen: 'ABBRECHEN'
            });
        } finally {
            if (Game.state === state) state.inDialog = dialogVorher;
            if (Game.state === state && state.view === 'camp') this.syncCamp3dStage(this.campMode || 'main', false);
        }
        if (!bestaetigt || Game.state !== state || state.camp !== camp || state.view !== 'camp') return;
        const aktuell = Game.campSchlafVorschau();
        if (!aktuell || JSON.stringify(aktuell) !== JSON.stringify(vorher)) {
            UI.log('Dein Zustand hat sich geändert. Bitte Schlafen erneut prüfen.', 'text-yellow-400');
            return;
        }
        Game.restInCamp();
    },

    // Haupt-Render Funktion
    renderCamp: function(resetToMain = false) {
        if(resetToMain) {
            this.campMode = 'main';
            this._clearCookRitualTimer();
            this._cookRitualActive = false;
            const stage = document.getElementById('camp-cook-stage');
            if (stage) stage.classList.add('hidden');
        }

        const cookingView = document.getElementById('camp-cooking-view');
        const mainActions = document.getElementById('camp-main-actions');
        const storageView = document.getElementById('camp-storage-view');
        if(storageView) storageView.classList.add('hidden');
        
        // FIX: Referenzen auf Elemente holen, die stören könnten
        const statusBox = document.getElementById('camp-status-box');
        const upgradeCont = document.getElementById('camp-upgrade-container');
        
        if(cookingView && mainActions) {
            if(this.campMode === 'cooking') {
                cookingView.classList.remove('hidden');
                cookingView.classList.add('bg-black', 'z-50');

                mainActions.classList.add('hidden');
                if(statusBox) statusBox.classList.add('hidden');
                if(upgradeCont) upgradeCont.classList.add('hidden');

                this.renderCampCooking(false);
            } else {
                cookingView.classList.add('hidden');
                cookingView.classList.remove('bg-black', 'z-50');

                mainActions.classList.remove('hidden');
                if(statusBox) statusBox.classList.remove('hidden');
                if(upgradeCont) upgradeCont.classList.remove('hidden');
            }
        }

        const camp = Game.state.camp;
        if(!camp) { 
            console.warn("Kein Camp gefunden!"); 
            if(typeof UI.switchView === 'function') UI.switchView('map'); 
            return; 
        }

        this.syncCamp3dStage(this.campMode || 'main', this._cookRitualActive);

        const lvl = camp.level || 1;

        const lvlDisplay = document.getElementById('camp-level-display');
        if(lvlDisplay) lvlDisplay.textContent = `LEVEL ${lvl}`;

        let healPct = 30 + ((lvl - 1) * 8); 
        if(lvl >= 10) healPct = 100;
        if(healPct > 100) healPct = 100;

        const tierInfo = (typeof window !== 'undefined' && window.CampModules)
            ? window.CampModules.getTierInfo(lvl)
            : { title: (lvl === 1 ? 'Basis-Zelt' : (lvl >= 10 ? 'Luxus-Bunker' : 'Komfort-Zelt')), healPct, radCleanse: 0 };
        const maxLvl = (typeof window !== 'undefined' && window.CampModules) ? window.CampModules.MAX_LEVEL : 15;

        const schlafHint = document.getElementById('camp-sleep-hint');
        const schlaf = Game.campSchlafVorschau();
        if (schlafHint && schlaf) {
            const cleanseTxt = schlaf.cleanse > 0 ? ` · -${schlaf.cleanse} Wäscher` : '';
            schlafHint.textContent = `TP ${Game.state.hp} → ${schlaf.hpDanach} · +${schlaf.dosis} RAD${cleanseTxt}${schlaf.toedlich ? ' · TÖDLICH!' : ''}`;
        }

        const schrankHint = document.getElementById('camp-storage-hint');
        if(schrankHint) schrankHint.textContent = `${Game.getCampStorageUsed()} / ${Game.getCampStorageSlots()} Plätze`;

        // statusBox reference already defined above, reusing it if visible
        if(statusBox) {
            statusBox.textContent = `${tierInfo.title} (Lvl ${lvl}/${maxLvl}). Heilung ${Math.floor(healPct)}%${tierInfo.radCleanse > 0 ? ` · -${tierInfo.radCleanse} RAD-Wäscher` : ''}.`;
            const actComp = window.CompanionSystem?.getActive ? window.CompanionSystem.getActive(Game.state) : null;
            if (actComp && typeof window.CompanionSystem.talkAtCampfire === 'function') {
                const tb = document.createElement('button');
                tb.type = 'button';
                tb.id = 'camp-companion-talk-btn';
                tb.className = 'action-button text-[11px] px-2 py-0.5 ml-2 border-amber-500 text-amber-300';
                tb.textContent = `💬 Lagerfeuer-Plausch (${actComp.name.split(' ')[0]})`;
                tb.onclick = () => window.CompanionSystem.talkAtCampfire(actComp.id, Game.state);
                statusBox.appendChild(tb);
            }
            if (window.CoopSession?.getState?.()?.phase === 'active' && typeof window.CoopSession.openTrade === 'function') {
                const ctb = document.createElement('button');
                ctb.type = 'button';
                ctb.id = 'btn-camp-coop-trade';
                ctb.className = 'action-button text-[11px] px-2 py-0.5 ml-2 border-cyan-400 text-cyan-300 font-bold';
                ctb.textContent = '🤝 Lagerfeuer-Handel (Koop)';
                ctb.onclick = () => window.CoopSession.openTrade().catch(err => UI.log?.(err?.message || 'Handel fehlgeschlagen.', 'text-red-400'));
                statusBox.appendChild(ctb);
            }
        }

        const modPanel = document.getElementById('camp-modules-panel');
        if (modPanel) {
            if (typeof window !== 'undefined' && window.CampModules && (!this.campMode || this.campMode === 'main')) {
                const mods = window.CampModules.getModulesForLevel(lvl);
                modPanel.classList.remove('hidden');
                modPanel.innerHTML = `
<div class="font-bold text-cyan-300 uppercase tracking-wider mb-1">🏕️ BASTION-MODULE (CAMP 2.0 · BIS LV ${maxLvl})</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${mods.map(m => `
<div class="border px-2 py-1 rounded ${m.unlocked ? 'border-[#39ff14]/70 bg-green-950/30 text-green-200' : 'border-green-900/50 bg-black/50 text-green-600'}">
<div class="font-bold">${m.icon} ${m.name} <span class="text-[10px]">(${m.unlocked ? 'AKTIV' : `ab Lv ${m.minLevel}`})</span></div>
<div class="text-[11px] opacity-85">${m.desc}</div>
</div>`).join('')}
</div>`;
            } else {
                modPanel.classList.add('hidden');
            }
        }

        const expPanel = document.getElementById('camp-expeditions-panel');
        if (expPanel) {
            if (window.CompanionExpeditions && window.CompanionSystem && (!this.campMode || this.campMode === 'main')) {
                const unlocked = window.CompanionSystem.getUnlocked(Game.state);
                if (unlocked.length > 0) {
                    const sum = window.CompanionExpeditions.getSummary(Game.state);
                    const exState = window.CompanionExpeditions.ensureState(Game.state);
                    expPanel.classList.remove('hidden');
                    const rows = unlocked.map(comp => {
                        const cur = exState.active[comp.id];
                        if (cur) {
                            const rt = window.CompanionExpeditions.ROUTES[cur.routeId] || { icon: '🧭', name: cur.routeId };
                            return `<div class="flex flex-wrap items-center justify-between gap-2 border ${cur.done ? 'border-yellow-400 bg-yellow-950/20' : 'border-cyan-800 bg-black/50'} px-2 py-1 rounded">
                                <span>${comp.icon} <b>${comp.name.split(' ')[0]}</b> · ${rt.icon} ${rt.name} (${cur.effectiveSteps || 0}/${cur.stepsReq})</span>
                                ${cur.done ? `<button type="button" data-camp-exp-claim="${comp.id}" class="action-button text-[10px] px-2 py-0.5 border-yellow-400 text-yellow-300 font-bold">🎁 ABHOLEN</button>` : `<span class="text-[10px] text-cyan-300">UNTERWEGS</span>`}
                            </div>`;
                        }
                        return `<div class="flex flex-wrap items-center justify-between gap-2 border border-green-900/60 bg-black/40 px-2 py-1 rounded">
                            <span>${comp.icon} <b>${comp.name.split(' ')[0]}</b> bereit</span>
                            <button type="button" data-camp-exp-send="${comp.id}" class="action-button text-[10px] px-2 py-0.5 border-cyan-500 text-cyan-300">🧭 SCHROTT-LAUF SENDEN</button>
                        </div>`;
                    }).join('');
                    expPanel.innerHTML = `<div class="font-bold text-yellow-300 uppercase tracking-wider mb-1">🧭 BEGLEITER-EXPEDITIONEN (${sum.totalActive} aktiv · ${sum.totalReady} abholbereit)</div><div class="space-y-1">${rows}</div>`;
                    expPanel.querySelectorAll('[data-camp-exp-claim]').forEach(b => {
                        b.onclick = () => { window.CompanionExpeditions.claim(Game, b.getAttribute('data-camp-exp-claim')); UI.renderCamp(false); };
                    });
                    expPanel.querySelectorAll('[data-camp-exp-send]').forEach(b => {
                        b.onclick = () => { window.CompanionExpeditions.start(Game, b.getAttribute('data-camp-exp-send'), 'scrap_run'); UI.renderCamp(false); };
                    });
                } else {
                    expPanel.classList.add('hidden');
                }
            } else {
                expPanel.classList.add('hidden');
            }
        }

        // upgradeCont reference already defined above
        if(upgradeCont) {
            let upgradeText = "LAGER VERBESSERN";
            let upgradeSub = "Lädt...";
            let upgradeDisabled = false;
            let btnClass = "pip-card border-yellow-500 text-yellow-400";

            if(lvl >= maxLvl) {
                upgradeText = "BASTION MAXIMIERT";
                upgradeSub = `Maximum erreicht (Level ${maxLvl})`;
                upgradeDisabled = true;
                btnClass = "pip-card border-green-500 text-[#39ff14]";
            } else {
                const cost = Game.getCampUpgradeCost(lvl);
                if(cost) {
                    const nextMod = (typeof window !== 'undefined' && window.CampModules)
                        ? window.CampModules.MODULE_DEFS.find(m => m.minLevel === lvl + 1)
                        : null;
                    const modHint = nextMod ? ` · Schaltet frei: ${nextMod.name}` : '';
                    // [FIX] Statt .find() (nur erster Stack) nutzen wir .reduce() um ALLE Stacks zu zählen
                    const count = Game.state.inventory.reduce((sum, i) => {
                        return (i.id === cost.id) ? sum + i.count : sum;
                    }, 0);

                    if(count >= cost.count) {
                        upgradeSub = `Kosten: ${cost.count}x ${cost.name}${modHint}`;
                    } else {
                        upgradeSub = `Fehlt: ${cost.count}x ${cost.name} (Besitz: ${count})${modHint}`;
                        upgradeDisabled = true;
                        btnClass = "pip-card border-red-800 text-red-400";
                    }
                } else {
                    upgradeSub = "Keine Daten";
                    upgradeDisabled = true;
                    btnClass = "pip-card border-red-800 text-red-400";
                }
            }

            upgradeCont.innerHTML = `
<button type="button" class="flex flex-col items-center justify-center ${btnClass} p-3 w-full"
                    onclick="Game.upgradeCamp()" ${upgradeDisabled ? 'disabled' : ''}>
<span class="font-bold text-lg tracking-wider">${upgradeText}</span>
<span class="text-xs opacity-85">${upgradeSub}</span>
</button>`;
        }
    },

    previewCampItem3d: function(itemDef, invItem = null, metaText = '') {
        if (typeof document === 'undefined' || !itemDef) return false;
        const stage = document.getElementById('camp-3d-item-stage');
        if (!stage || typeof window === 'undefined' || !window.World3D || !window.World3D.isEnabled?.() || typeof window.World3D.ensureReadyForPreview !== 'function') {
            return false;
        }
        const titleEl = document.getElementById('camp-3d-item-title');
        const metaEl = document.getElementById('camp-3d-item-meta');
        if (titleEl) titleEl.textContent = (invItem?.props?.name) || itemDef.name || itemDef.id || 'VORRAT';
        if (metaEl && metaText) metaEl.textContent = metaText;
        window.World3D.ensureReadyForPreview(stage, itemDef, invItem);
        return true;
    },

    renderCampStorage: function() {
        this.campMode = 'storage';
        const storageView = document.getElementById('camp-storage-view');
        const cookingView = document.getElementById('camp-cooking-view');
        const mainActions = document.getElementById('camp-main-actions');
        const statusBox = document.getElementById('camp-status-box');
        const upgradeCont = document.getElementById('camp-upgrade-container');

        if(storageView) { storageView.classList.remove('hidden'); storageView.classList.add('bg-black', 'z-50'); }
        if(cookingView) cookingView.classList.add('hidden');
        if(mainActions) mainActions.classList.add('hidden');
        if(statusBox) statusBox.classList.add('hidden');
        if(upgradeCont) upgradeCont.classList.add('hidden');
        const modPanel = document.getElementById('camp-modules-panel');
        if(modPanel) modPanel.classList.add('hidden');
        this.syncCamp3dStage('storage', false);

        const liste = document.getElementById('camp-storage-list');
        const kopf = document.getElementById('camp-storage-head');
        if(!liste) return;

        const camp3dOn = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
        let campBar = document.getElementById('camp-3d-item-bar');
        if (camp3dOn && liste.parentElement) {
            if (!campBar) {
                campBar = document.createElement('div');
                campBar.id = 'camp-3d-item-bar';
                campBar.className = 'w-full mb-2 p-2 border border-green-700/80 bg-[#020c03] rounded flex items-center gap-3';
                campBar.innerHTML = `
<div id="camp-3d-item-stage" class="w-24 h-20 shrink-0 border border-green-800/80 bg-black rounded overflow-hidden"></div>
<div class="flex-1 min-w-0">
<div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">🔮 3D-TRUHEN-SCAN</div>
<div id="camp-3d-item-title" class="text-lg font-vt323 font-bold text-[#39ff14] truncate">VORRAT WÄHLEN</div>
<div id="camp-3d-item-meta" class="text-xs font-mono text-green-400/85 truncate">Überfahre einen Gegenstand für Live-3D</div>
</div>`;
                liste.parentElement.insertBefore(campBar, liste);
            }
        } else if (campBar) {
            campBar.remove();
        }

        const belegt = Game.getCampStorageUsed();
        const plaetze = Game.getCampStorageSlots();
        if(kopf) kopf.textContent = `Belegt: ${belegt} / ${plaetze} Plätze · Truhe wächst mit der Lagerstufe`;

        if (typeof Game.heileInventarUndLager === 'function') Game.heileInventarUndLager();
        liste.innerHTML = '';

        // --- Schrank ---
        let firstCampPreview = null;
        const lager = Game.getCampStorage();
        if(lager.length === 0) {
            liste.innerHTML = '<div class="text-green-600/80 italic text-center my-4 py-4 border border-green-900/60 bg-[#020d02]">Die Truhe ist leer.</div>';
        } else {
            lager.forEach((eintrag, i) => {
                const def = Game.items[eintrag.id] || {};
                const displayName = (eintrag.props && eintrag.props.name) || eintrag.name || def.name || eintrag.id || 'Unbekanntes Item';
                const campDef = { ...def, id: eintrag.id, name: displayName };
                const campMeta = `Truhe · x${eintrag.count || 1}`;
                if (!firstCampPreview) firstCampPreview = { campDef, eintrag, campMeta };
                const div = document.createElement('div');
                div.className = "border border-green-600 bg-[#020d02] p-2.5 mb-2 flex justify-between items-center gap-2";
                div.onmouseenter = () => UI.previewCampItem3d(campDef, eintrag, campMeta);
                div.innerHTML = `
<div class="flex items-center gap-2 overflow-hidden">${UI.itemSymbol(eintrag.id, def.type, 'klein')}
<div class="flex flex-col min-w-0">
<span class="font-bold text-yellow-400 truncate">${displayName}</span>
<span class="text-xs text-green-400">${eintrag.count || 1}x</span>
</div>
</div>
<div class="flex gap-1 shrink-0">
<button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück entnehmen">1x</button>
<button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">ENTNEHMEN</button>
</div>`;
                div.querySelector('[data-einzeln]').onclick = () => { Game.takeFromCamp(i, 1); this.renderCampStorage(); };
                div.querySelector('[data-alle]').onclick = () => { Game.takeFromCamp(i); this.renderCampStorage(); };
                liste.appendChild(div);
            });
        }

        // --- Rucksack: was kann rein ---
        const trenner = document.createElement('div');
        trenner.className = "text-xs text-yellow-400/90 uppercase tracking-widest mt-4 mb-2 border-t border-green-800 pt-2 font-bold";
        trenner.textContent = "Aus dem Rucksack einlagern";
        liste.appendChild(trenner);

        const rucksack = Game.state.inventory || [];
        let etwasDa = false;
        rucksack.forEach((item, i) => {
            const def = Game.items[item.id] || {};
            const displayName = (item.props && item.props.name) || item.name || def.name || item.id || 'Unbekanntes Item';
            const rDef = { ...def, id: item.id, name: displayName };
            const rMeta = `Rucksack · x${item.count || 1}`;
            if (!firstCampPreview) firstCampPreview = { campDef: rDef, eintrag: item, campMeta: rMeta };
            const div = document.createElement('div');
            div.className = "border border-green-800 bg-[#020a02] p-2.5 mb-1.5 flex justify-between items-center gap-2";
            div.onmouseenter = () => UI.previewCampItem3d(rDef, item, rMeta);
            div.innerHTML = `
<div class="flex items-center gap-2 overflow-hidden">${UI.itemSymbol(item.id, def.type, 'klein')}
<div class="flex flex-col min-w-0">
<span class="text-green-300 truncate">${displayName}</span>
<span class="text-xs text-green-500/80">${item.count || 1}x</span>
</div>
</div>
<div class="flex gap-1 shrink-0">
<button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück einlagern">1x</button>
<button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">EINLAGERN</button>
</div>`;
            div.querySelector('[data-einzeln]').onclick = () => { Game.storeInCamp(i, 1); this.renderCampStorage(); };
            div.querySelector('[data-alle]').onclick = () => { Game.storeInCamp(i); this.renderCampStorage(); };
            liste.appendChild(div);
            etwasDa = true;
        });
        if(!etwasDa) {
            const leer = document.createElement('div');
            leer.className = "text-green-700 italic text-center text-sm py-3";
            leer.textContent = "Rucksack ist leer.";
            liste.appendChild(leer);
        }
        if (firstCampPreview && typeof UI.previewCampItem3d === 'function') {
            UI.previewCampItem3d(firstCampPreview.campDef, firstCampPreview.eintrag, firstCampPreview.campMeta);
        }
    },

    renderCampCooking: function(switchToCooking = true) {
        if(switchToCooking) {
            this.campMode = 'cooking';
            const cookingView = document.getElementById('camp-cooking-view');
            const mainActions = document.getElementById('camp-main-actions');

            const statusBox = document.getElementById('camp-status-box');
            const upgradeCont = document.getElementById('camp-upgrade-container');

            if(cookingView) {
                cookingView.classList.remove('hidden');
                cookingView.classList.add('bg-black', 'z-50');
            }
            if(mainActions) mainActions.classList.add('hidden');
            if(statusBox) statusBox.classList.add('hidden');
            if(upgradeCont) upgradeCont.classList.add('hidden');
        }
        this.syncCamp3dStage('cooking', this._cookRitualActive);

        const list = document.getElementById('cooking-list');
        if(!list) return;

        const scrollPos = list.scrollTop;
        list.innerHTML = '';

        const campLevel = Math.max(1, Number(Game.state?.camp?.level || 1));
        const masterCraftLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('master_crafter') : 0;
        const playerLvl = Number(Game.state?.lvl || 1);
        const statusBar = document.getElementById('cooking-status-bar');
        if (statusBar) {
            const perkTxt = masterCraftLvl > 0 ? ` · Meister-Tüftler St.${masterCraftLvl} (+${masterCraftLvl} Portion, -${masterCraftLvl * 3}% Risiko)` : '';
            statusBar.innerHTML = `Lager-Stufe <span class="text-yellow-400 font-bold">${campLevel}</span> · Besserer Ausbau & INT senken das Anbrenn-Risiko${perkTxt}`;
        }

        const tabsEl = document.getElementById('cooking-method-tabs');
        if (tabsEl) {
            const tabDefs = [
                { id: 'all', label: 'ALLE' },
                { id: 'grill', label: '🔥 GRILLEN' },
                { id: 'stew', label: '🍲 SCHMOREN' },
                { id: 'boil', label: '🧪 KOCHEN' }
            ];
            tabsEl.innerHTML = tabDefs.map(t => {
                const active = this.cookingMethodFilter === t.id;
                const cls = active
                    ? 'border-yellow-400 bg-green-900/55 text-yellow-300 font-bold'
                    : 'border-green-800 bg-[#020d02] text-green-400/80 hover:border-green-500';
                return `<button type="button" data-cook-filter="${t.id}" onclick="UI.setCookingFilter('${t.id}')" class="flex-1 min-w-[78px] py-1 px-2 border text-xs font-mono tracking-wider ${cls}">${t.label}</button>`;
            }).join('');
        }

        const recipes = Game.recipes || [];
        const allCooking = recipes.filter(r => r.type === 'cooking');
        const cookingRecipes = this.cookingMethodFilter === 'all'
            ? allCooking
            : allCooking.filter(r => (r.method || 'grill') === this.cookingMethodFilter);

        if(cookingRecipes.length === 0) {
            list.innerHTML = '<div class="text-green-600 italic text-center mt-10">Keine passenden Rezepte in dieser Kategorie.</div>';
            return;
        }

        cookingRecipes.forEach(recipe => {
            const outItem = Game.items[recipe.out];
            if (!outItem) {
                console.warn("Überspringe fehlerhaftes Rezept (Output fehlt):", recipe.out);
                return;
            }

            const methodKey = recipe.method || 'grill';
            const methodMeta = this.COOKING_METHODS[methodKey] || this.COOKING_METHODS.grill;
            const reqLvl = recipe.lvl || 1;
            const hasLevel = playerLvl >= reqLvl;

            const div = document.createElement('div');
            div.className = "border border-green-700 bg-[#020d02] p-3 mb-2 flex justify-between items-center relative gap-3";
            div.onclick = (e) => e.stopPropagation();

            let reqHtml = '';
            let canCraft = hasLevel;

            for(let reqId in recipe.req) {
                const countNeeded = recipe.req[reqId];
                const countHave = (Game.state.inventory || []).reduce((sum, i) => {
                    return (i.id === reqId) ? sum + i.count : sum;
                }, 0);

                let color = "text-green-400";
                if (countHave < countNeeded) {
                    canCraft = false;
                    color = "text-red-400 font-bold";
                }

                const ingItem = Game.items[reqId];
                const ingredientName = ingItem ? ingItem.name : `UNKNOWN (${reqId})`;
                reqHtml += `<span class="${color} text-xs mr-2 block">• ${ingredientName}: ${countHave}/${countNeeded}</span>`;
            }

            const burnPct = typeof Game.getCookingBurnChance === 'function'
                ? Math.round(Game.getCookingBurnChance(recipe) * 100)
                : 10;
            const burnColor = burnPct >= 15 ? 'text-amber-400' : (burnPct <= 5 ? 'text-green-400' : 'text-yellow-300/90');
            const lvlBadge = `<span class="text-[10px] px-1.5 py-0.5 border ${hasLevel ? 'border-green-800 text-green-400' : 'border-red-700 text-red-400 font-bold'}">Lvl ${reqLvl}</span>`;
            const methodBadge = `<span class="text-[10px] px-1.5 py-0.5 border border-green-700/80 bg-black/70 text-green-300">${methodMeta.badge}</span>`;

            const hasImg = typeof window !== 'undefined' && Array.isArray(window.GameData?.itemBilder) && window.GameData.itemBilder.includes(recipe.out);
            const iconHtml = hasImg
                ? `<img src="img/items/${recipe.out}.png" alt="" class="w-11 h-11 object-contain shrink-0 border border-green-900/70 bg-black p-0.5">`
                : '';

            div.innerHTML = `
<div class="flex items-start gap-2.5 min-w-0">${iconHtml}
<div class="flex flex-col min-w-0">
<div class="flex items-center gap-1.5 flex-wrap">
<span class="font-bold text-yellow-400 text-lg truncate">${outItem.name}</span>${methodBadge}
                            ${lvlBadge}
</div>
<span class="text-xs text-green-500/80 italic">${outItem.desc || ''}</span>
<span class="text-[11px] font-mono ${burnColor} mt-0.5">🔥 Verschmor-Risiko: ${burnPct}%</span>
<div class="mt-1 bg-black/70 border border-green-900/60 p-1.5">${reqHtml}</div>
</div>
</div>
<button type="button" class="action-button px-4 py-2 font-bold shrink-0" data-cook-recipe="${recipe.id}"
                    onclick="event.stopPropagation(); UI.startCookingRitual('${recipe.id}')" ${canCraft ? '' : 'disabled'}>${methodMeta.label}
</button>`;
            list.appendChild(div);
        });

        if(scrollPos > 0) list.scrollTop = scrollPos;
    },

    setCookingFilter: function(filterId) {
        this.cookingMethodFilter = ['all', 'grill', 'stew', 'boil'].includes(filterId) ? filterId : 'all';
        this.renderCampCooking(false);
    },

    closeCampCooking: function() {
        this._clearCookRitualTimer();
        const stage = document.getElementById('camp-cook-stage');
        if (stage) stage.classList.add('hidden');
        const cook3d = document.getElementById('camp-cook-3d-stage');
        if (cook3d) cook3d.classList.add('hidden');
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
            window.World3D.unmountPreview();
        }
        this._cookRitualActive = false;
        this.renderCamp(true);
    },

    _clearCookRitualTimer: function() {
        if (this._cookRitualTimer) {
            clearTimeout(this._cookRitualTimer);
            this._cookRitualTimer = null;
        }
    },

    _renderCookParticles: function(mode) {
        const host = document.getElementById('camp-cook-particles');
        if (!host) return;
        const count = mode === 'burnt' ? 6 : 7;
        const cls = mode === 'burnt' ? 'pip-cook-ember is-smoke' : 'pip-cook-ember';
        const items = [];
        for (let i = 0; i < count; i++) {
            const left = 22 + Math.round((i / Math.max(1, count - 1)) * 56);
            const delay = (i * 0.14).toFixed(2);
            const dx = ((i % 2 === 0 ? 1 : -1) * (6 + (i % 3) * 5)) + 'px';
            items.push(`<span class="${cls}" style="left:${left}%; animation-delay:${delay}s; --ember-dx:${dx};"></span>`);
        }
        host.innerHTML = items.join('');
    },

    startCookingRitual: function(recipeId, opts = {}) {
        const recipe = (Game.recipes || []).find(r => r.id === recipeId && r.type === 'cooking');
        if (!recipe || typeof Game.cookRecipe !== 'function') return;

        // Vorab pruefen (Level / Zutaten), damit wir bei fehlendem Material sofort Feedback geben
        if ((Game.state?.lvl || 1) < (recipe.lvl || 1)) {
            UI.log(`Benötigt Level ${recipe.lvl}!`, 'text-red-500');
            return;
        }
        for (const [reqId, needed] of Object.entries(recipe.req || {})) {
            const have = (Game.state?.inventory || []).reduce((s, i) => i.id === reqId ? s + i.count : s, 0);
            if (have < needed) {
                UI.log(`Material fehlt: ${(Game.items[reqId] || {}).name || reqId}`, 'text-red-500');
                return;
            }
        }

        const stage = document.getElementById('camp-cook-stage');
        const card = document.getElementById('camp-cook-stage-card');
        const badge = document.getElementById('camp-cook-badge');
        const art = document.getElementById('camp-cook-art');
        const cook3d = document.getElementById('camp-cook-3d-stage');
        const is3d = Boolean(typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled && window.World3D.isEnabled());
        if (art) {
            art.classList.toggle('hidden', is3d);
        }
        const itemIcon = document.getElementById('camp-cook-item-icon');
        const title = document.getElementById('camp-cook-title');
        const subtitle = document.getElementById('camp-cook-subtitle');
        const fill = document.getElementById('camp-cook-progress-fill');
        const actions = document.getElementById('camp-cook-actions');

        const methodKey = recipe.method || 'grill';
        const meta = this.COOKING_METHODS[methodKey] || this.COOKING_METHODS.grill;
        const targetItem = Game.items[recipe.out] || {};
        const burnPct = Math.round(Game.getCookingBurnChance(recipe) * 100);

        if (cook3d) {
            if (is3d && typeof window.World3D.ensureReadyForPreview === 'function') {
                cook3d.classList.remove('hidden');
                window.World3D.ensureReadyForPreview(cook3d, {
                    id: `cooking_${methodKey}`,
                    name: meta.badge,
                    __cookingPreview: true,
                    cookMethod: methodKey === 'stew' ? 'kettle' : (methodKey === 'boil' ? 'kettle' : methodKey)
                });
            } else {
                cook3d.classList.add('hidden');
            }
        }

        const reducedMotion = typeof document !== 'undefined' && (
            document.body?.classList?.contains('reduced-fx') ||
            (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        );
        const durationMs = typeof opts.durationMs === 'number'
            ? opts.durationMs
            : (reducedMotion ? 80 : 1150);

        if (!stage) {
            return Game.cookRecipe(recipeId, opts);
        }

        this._clearCookRitualTimer();
        this._cookRitualActive = true;
        this.syncCamp3dStage('cooking', true, methodKey);

        stage.classList.remove('hidden');
        if (card) card.classList.remove('is-burnt');
        if (badge) badge.textContent = `${meta.badge} · ANBRENN-RISIKO ${burnPct}%`;
        if (art) {
            art.src = meta.art;
            art.className = 'w-40 h-40 object-contain artwork-soft pip-cook-art-active';
        }
        if (itemIcon) itemIcon.classList.add('hidden');
        if (title) {
            title.textContent = targetItem.name || recipe.out;
            title.className = 'font-vt323 text-2xl tracking-wider text-yellow-400';
        }
        if (subtitle) subtitle.textContent = meta.verb;
        this._renderCookParticles('active');

        if (fill) {
            fill.className = 'pip-cook-progress-fill h-full bg-green-400';
            fill.style.width = '0%';
            requestAnimationFrame(() => {
                if (this._cookRitualActive && fill) fill.style.width = '100%';
            });
        }

        if (actions) {
            actions.innerHTML = `<button type="button" id="camp-cook-skip-btn" class="action-button px-4 py-1.5 text-sm">SOFORT FERTIGSTELLEN</button>`;
            const skipBtn = document.getElementById('camp-cook-skip-btn');
            if (skipBtn) skipBtn.onclick = () => this.finishCookingRitual(recipeId, opts);
        }

        if (window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('cook_sizzle');
        }

        this._cookRitualTimer = setTimeout(() => {
            this.finishCookingRitual(recipeId, opts);
        }, durationMs);
    },

    finishCookingRitual: function(recipeId, opts = {}) {
        if (!this._cookRitualActive) return;
        this._clearCookRitualTimer();
        this._cookRitualActive = false;
        this.syncCamp3dStage('cooking', false);

        const res = Game.cookRecipe(recipeId, { ...opts, deferRender: true });
        this.renderCampCooking(false);

        const stage = document.getElementById('camp-cook-stage');
        if (!res || !res.ok) {
            if (stage) stage.classList.add('hidden');
            return res;
        }

        const card = document.getElementById('camp-cook-stage-card');
        const badge = document.getElementById('camp-cook-badge');
        const art = document.getElementById('camp-cook-art');
        const cook3d = document.getElementById('camp-cook-3d-stage');
        const itemIcon = document.getElementById('camp-cook-item-icon');
        const title = document.getElementById('camp-cook-title');
        const subtitle = document.getElementById('camp-cook-subtitle');
        const fill = document.getElementById('camp-cook-progress-fill');
        const actions = document.getElementById('camp-cook-actions');

        const outDef = Game.items[res.outId] || {};
        const is3d = Boolean(typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled && window.World3D.isEnabled());
        const hasImg = typeof window !== 'undefined' && Array.isArray(window.GameData?.itemBilder) && window.GameData.itemBilder.includes(res.outId);

        if (art) art.classList.toggle('hidden', is3d);
        if (cook3d) {
            if (is3d && typeof window.World3D.ensureReadyForPreview === 'function') {
                cook3d.classList.remove('hidden');
                window.World3D.ensureReadyForPreview(cook3d, { ...outDef, id: res.outId });
            } else {
                cook3d.classList.add('hidden');
            }
        }

        if (itemIcon) {
            if (hasImg && !is3d) {
                itemIcon.src = `img/items/${res.outId}.png`;
                itemIcon.classList.remove('hidden');
            } else {
                itemIcon.classList.add('hidden');
            }
        }

        if (res.burnt) {
            if (card) card.classList.add('is-burnt');
            if (badge) {
                badge.textContent = '🔥 ANGEBRANNT · MISSGESCHICK';
                badge.className = 'text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 border border-amber-500/80 bg-amber-950/60 text-amber-300';
            }
            if (art) {
                art.src = 'assets/cook-burnt.jpg';
                art.className = 'w-40 h-40 object-contain artwork-soft pip-cook-art-burnt';
            }
            if (title) {
                title.textContent = `VERSCHMORT: ${outDef.name || 'Verschmortes Gericht'}`;
                title.className = 'font-vt323 text-2xl tracking-wider text-amber-400';
            }
            if (subtitle) {
                subtitle.textContent = `Zu lange auf der Glut! ${outDef.desc || '+8 HP, +7 RAD'} — Lager-Ausbau & Meister-Tüftler senken das Risiko.`;
            }
            if (fill) {
                fill.className = 'pip-cook-progress-fill h-full bg-amber-500';
                fill.style.width = '100%';
            }
            this._renderCookParticles('burnt');
            if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('cook_burnt');
        } else {
            if (card) card.classList.remove('is-burnt');
            const bonusNote = res.bonusCount > 0 ? ` (+${res.bonusCount} Meister-Tüftler)` : '';
            if (badge) {
                badge.textContent = `✅ ZUBEREITUNG GELUNGEN${bonusNote.toUpperCase()}`;
                badge.className = 'text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 border border-green-500/80 bg-green-950/70 text-green-300';
            }
            if (art) {
                art.src = 'assets/cook-success.jpg';
                art.className = 'w-40 h-40 object-contain artwork-soft pip-cook-art-success';
            }
            if (title) {
                title.textContent = `${res.count}x ${outDef.name || res.outId}`;
                title.className = 'font-vt323 text-2xl tracking-wider text-[#39ff14]';
            }
            if (subtitle) {
                subtitle.textContent = outDef.desc || 'Frisch zubereitet und sauber verstaut.';
            }
            if (fill) {
                fill.className = 'pip-cook-progress-fill h-full bg-green-400';
                fill.style.width = '100%';
            }
            const host = document.getElementById('camp-cook-particles');
            if (host) host.innerHTML = '';
            if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('craft');
        }

        if (actions) {
            const recipe = (Game.recipes || []).find(r => r.id === recipeId);
            let canAgain = !!recipe && (Game.state?.lvl || 1) >= (recipe.lvl || 1);
            if (canAgain) {
                for (const [reqId, needed] of Object.entries(recipe.req || {})) {
                    const have = (Game.state?.inventory || []).reduce((s, i) => i.id === reqId ? s + i.count : s, 0);
                    if (have < needed) { canAgain = false; break; }
                }
            }
            actions.innerHTML = `
                ${canAgain ? `<button type="button" id="camp-cook-again-btn" class="action-button px-4 py-1.5 text-sm font-bold">NOCHMAL</button>` : ''}
<button type="button" id="camp-cook-close-btn" class="action-button px-4 py-1.5 text-sm">WEITER KOCHEN</button>`;
            const againBtn = document.getElementById('camp-cook-again-btn');
            if (againBtn) againBtn.onclick = () => this.startCookingRitual(recipeId);
            const closeBtn = document.getElementById('camp-cook-close-btn');
            if (closeBtn) closeBtn.onclick = () => {
                if (stage) stage.classList.add('hidden');
                if (cook3d) cook3d.classList.add('hidden');
                if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
                    window.World3D.unmountPreview();
                }
            };
        }
        return res;
    }
});
if (typeof window !== 'undefined') window.TownViewsLoaded = true;

