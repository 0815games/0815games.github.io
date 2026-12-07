// [TIMESTAMP] 2026-01-18 11:30:00 - ui_view_camp.js - Fixed Upgrade Cost Calculation (Multi-Stack Support)

Object.assign(UI, {

    // Status-Speicher: 'main' oder 'cooking'
    campMode: 'main', 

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
                </div>
            `;
        }

        const content = `
            <div class="flex justify-between text-xs text-yellow-400 font-bold mb-2 px-2 uppercase tracking-wider border-b border-green-800 pb-1">
                <span class="w-12">Stufe</span>
                <span class="w-20 text-center">Heilung</span>
                <span class="flex-1 text-right">Kosten</span>
            </div>
            <div class="flex flex-col gap-1 max-h-[50vh] overflow-y-auto custom-scroll mb-4 border border-green-800 bg-black/70 p-1">
                ${rows}
            </div>
            <div class="text-xs text-green-500/80 text-center italic">
                Höhere Stufen heilen effektiver und vergrößern die Lagertruhe<br>
                (10 Plätze auf Stufe 1, +5 je Stufe). Schlafen verursacht 5 RAD vor Schutz.
            </div>
        `;

        this.showInfoDialog("LAGER INFO", content);
    },

    // Vorschau ist rein lesend; Strahlungsreste werden erst beim Schlafen verbraucht.
    schlafBestaetigen: async function() {
        const state = Game.state;
        const camp = state && state.camp;
        const vorher = Game.campSchlafVorschau();
        if (!vorher || !window.PipDialog) return;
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

        const lvl = camp.level || 1;

        const lvlDisplay = document.getElementById('camp-level-display');
        if(lvlDisplay) lvlDisplay.textContent = `LEVEL ${lvl}`;

        let healPct = 30 + ((lvl - 1) * 8); 
        if(lvl >= 10) healPct = 100;
        if(healPct > 100) healPct = 100;

        const schlafHint = document.getElementById('camp-sleep-hint');
        const schlaf = Game.campSchlafVorschau();
        if (schlafHint && schlaf) schlafHint.textContent = `TP ${Game.state.hp} → ${schlaf.hpDanach} · +${schlaf.dosis} RAD${schlaf.toedlich ? ' · TÖDLICH!' : ''}`;

        const schrankHint = document.getElementById('camp-storage-hint');
        if(schrankHint) schrankHint.textContent = `${Game.getCampStorageUsed()} / ${Game.getCampStorageSlots()} Plätze`;

        // statusBox reference already defined above, reusing it if visible
        if(statusBox) {
            let comfort = (lvl === 1) ? "Basis-Zelt" : (lvl >= 10 ? "Luxus-Bunker" : "Komfort-Zelt");
            statusBox.textContent = `${comfort} (Lvl ${lvl}). Heilung ${Math.floor(healPct)}%.`;
        }

        // upgradeCont reference already defined above
        if(upgradeCont) {
            let upgradeText = "LAGER VERBESSERN";
            let upgradeSub = "Lädt...";
            let upgradeDisabled = false;
            let btnClass = "pip-card border-yellow-500 text-yellow-400";

            if(lvl >= 10) {
                upgradeText = "LAGER MAXIMIERT";
                upgradeSub = "Maximum erreicht (Level 10)";
                upgradeDisabled = true;
                btnClass = "pip-card border-green-500 text-[#39ff14]";
            } else {
                const cost = Game.getCampUpgradeCost(lvl);
                if(cost) {
                    // [FIX] Statt .find() (nur erster Stack) nutzen wir .reduce() um ALLE Stacks zu zählen
                    const count = Game.state.inventory.reduce((sum, i) => {
                        return (i.id === cost.id) ? sum + i.count : sum;
                    }, 0);

                    if(count >= cost.count) {
                        upgradeSub = `Kosten: ${cost.count}x ${cost.name}`;
                    } else {
                        upgradeSub = `Fehlt: ${cost.count}x ${cost.name} (Besitz: ${count})`;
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
                </button>
            `;
        }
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

        const liste = document.getElementById('camp-storage-list');
        const kopf = document.getElementById('camp-storage-head');
        if(!liste) return;

        const belegt = Game.getCampStorageUsed();
        const plaetze = Game.getCampStorageSlots();
        if(kopf) kopf.textContent = `Belegt: ${belegt} / ${plaetze} Plätze · Truhe wächst mit der Lagerstufe`;

        if (typeof Game.heileInventarUndLager === 'function') Game.heileInventarUndLager();
        liste.innerHTML = '';

        // --- Schrank ---
        const lager = Game.getCampStorage();
        if(lager.length === 0) {
            liste.innerHTML = '<div class="text-green-600/80 italic text-center my-4 py-4 border border-green-900/60 bg-[#020d02]">Die Truhe ist leer.</div>';
        } else {
            lager.forEach((eintrag, i) => {
                const def = Game.items[eintrag.id] || {};
                const displayName = (eintrag.props && eintrag.props.name) || eintrag.name || def.name || eintrag.id || 'Unbekanntes Item';
                const div = document.createElement('div');
                div.className = "border border-green-600 bg-[#020d02] p-2.5 mb-2 flex justify-between items-center gap-2";
                div.innerHTML = `
                    <div class="flex items-center gap-2 overflow-hidden">
                        ${UI.itemSymbol(eintrag.id, def.type, 'klein')}
                        <div class="flex flex-col min-w-0">
                            <span class="font-bold text-yellow-400 truncate">${displayName}</span>
                            <span class="text-xs text-green-400">${eintrag.count || 1}x</span>
                        </div>
                    </div>
                    <div class="flex gap-1 shrink-0">
                        <button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück entnehmen">1x</button>
                        <button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">ENTNEHMEN</button>
                    </div>
                `;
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
            const div = document.createElement('div');
            div.className = "border border-green-800 bg-[#020a02] p-2.5 mb-1.5 flex justify-between items-center gap-2";
            div.innerHTML = `
                <div class="flex items-center gap-2 overflow-hidden">
                    ${UI.itemSymbol(item.id, def.type, 'klein')}
                    <div class="flex flex-col min-w-0">
                        <span class="text-green-300 truncate">${displayName}</span>
                        <span class="text-xs text-green-500/80">${item.count || 1}x</span>
                    </div>
                </div>
                <div class="flex gap-1 shrink-0">
                    <button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück einlagern">1x</button>
                    <button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">EINLAGERN</button>
                </div>
            `;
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

        const list = document.getElementById('cooking-list');
        if(!list) return;

        const scrollPos = list.scrollTop;
        list.innerHTML = '';

        const recipes = Game.recipes || [];
        const cookingRecipes = recipes.filter(r => r.type === 'cooking');

        if(cookingRecipes.length === 0) {
            list.innerHTML = '<div class="text-green-600 italic text-center mt-10">Du kennst noch keine Rezepte.</div>';
            return;
        }

        cookingRecipes.forEach(recipe => {
            // --- CRASH FIX: Prüfen ob das Output-Item existiert ---
            const outItem = Game.items[recipe.out];
            if (!outItem) {
                console.warn("Überspringe fehlerhaftes Rezept (Output fehlt):", recipe.out);
                return;
            }

            const div = document.createElement('div');
            div.className = "border border-green-700 bg-[#020d02] p-3 mb-2 flex justify-between items-center relative gap-3";
            div.onclick = (e) => e.stopPropagation();

            let reqHtml = '';
            let canCraft = true;

            for(let reqId in recipe.req) {
                const countNeeded = recipe.req[reqId];

                // [FIX] Auch beim Kochen alle Stacks zählen
                const countHave = Game.state.inventory.reduce((sum, i) => {
                    return (i.id === reqId) ? sum + i.count : sum;
                }, 0);

                let color = "text-green-400";
                if (countHave < countNeeded) {
                    canCraft = false;
                    color = "text-red-400 font-bold";
                }

                // --- CRASH FIX: Prüfen ob Zutat existiert ---
                const ingItem = Game.items[reqId];
                const ingredientName = ingItem ? ingItem.name : `UNKNOWN (${reqId})`;

                reqHtml += `<span class="${color} text-xs mr-2 block">• ${ingredientName}: ${countHave}/${countNeeded}</span>`;
            }

            const hasImg = typeof window !== 'undefined' && Array.isArray(window.GameData?.itemBilder) && window.GameData.itemBilder.includes(recipe.out);
            const iconHtml = hasImg
                ? `<img src="img/items/${recipe.out}.png" alt="" class="w-10 h-10 object-contain shrink-0 border border-green-900/70 bg-black p-0.5">`
                : '';
            const actionLabel = ['wasteland_stew', 'rad_antidote_broth', 'nuka_boost'].includes(recipe.out) ? 'KOCHEN' : 'BRATEN';

            div.innerHTML = `
                <div class="flex items-start gap-2.5 min-w-0">
                    ${iconHtml}
                    <div class="flex flex-col min-w-0">
                        <span class="font-bold text-yellow-400 text-lg truncate">${outItem.name}</span>
                        <span class="text-xs text-green-500/80 italic">${outItem.desc || ''}</span>
                        <div class="mt-1 bg-black/70 border border-green-900/60 p-1.5">${reqHtml}</div>
                    </div>
                </div>
                <button type="button" class="action-button px-4 py-2 font-bold shrink-0"
                    onclick="event.stopPropagation(); Game.craftItem('${recipe.id}'); setTimeout(() => UI.renderCampCooking(false), 50)" ${canCraft ? '' : 'disabled'}>
                    ${actionLabel}
                </button>
            `;
            list.appendChild(div);
        });

        if(scrollPos > 0) list.scrollTop = scrollPos;
    }
});
