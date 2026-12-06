// [TIMESTAMP] 2026-01-29 13:00:00 - ui_combat.js - Fixed HUD Visibility & Big Level Display

Object.assign(UI, {

    // ==========================================
    // === TACTICAL COMBAT HUD ===
    // ==========================================
    renderCombat: function() {
        const socialPopup = document.getElementById('social-popup');
        if (socialPopup) socialPopup.hidden = true;
        Game.state.view = 'combat';
        const view = document.getElementById('view-container');
        if(!view) return;
        
        // [FIX] Quest HUD im Kampf zwingend ausblenden
        const questHud = document.getElementById('quest-tracker-hud');
        if(questHud) questHud.style.display = 'none';
        
        // Sicherheitscheck: Kein Gegner? Zurück zur Map.
        if(!Combat.enemy) { UI.switchView('map'); return; }

        view.innerHTML = ''; 

        // --- BASIS LAYOUT ---
        const wrapper = document.createElement('div');
        wrapper.className = "w-full h-full flex flex-col bg-black relative overflow-hidden select-none";

        // 1. BACKGROUND FX (Scanlines & Grid)
        const bgFX = document.createElement('div');
        bgFX.className = "absolute inset-0 pointer-events-none z-0 opacity-20";
        bgFX.style.backgroundImage = `
            linear-gradient(0deg, transparent 24%, rgba(0, 255, 0, .3) 25%, rgba(0, 255, 0, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .3) 75%, rgba(0, 255, 0, .3) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 255, 0, .3) 25%, rgba(0, 255, 0, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .3) 75%, rgba(0, 255, 0, .3) 76%, transparent 77%, transparent)
        `;
        bgFX.style.backgroundSize = "50px 50px";
        wrapper.appendChild(bgFX);

        // Feedback & Flash Layer
        const feedbackLayer = document.createElement('div');
        feedbackLayer.id = "combat-feedback-layer";
        feedbackLayer.className = "absolute inset-0 pointer-events-none z-50 overflow-hidden";
        wrapper.appendChild(feedbackLayer);

        const flashLayer = document.createElement('div');
        flashLayer.id = "damage-flash";
        flashLayer.className = "absolute inset-0 bg-red-500 pointer-events-none z-40 hidden transition-opacity duration-300 opacity-0";
        wrapper.appendChild(flashLayer);

        // --- HUD CONTAINER ---
        const hudContainer = document.createElement('div');
        hudContainer.className = "flex-grow relative flex flex-col items-center justify-center z-10 p-4";

        // 2. TOP BAR (Gegner Status & LEVEL)
        let hpPercent = (Combat.enemy.hp / Combat.enemy.maxHp) * 100;
        let isLegendary = Combat.enemy.isLegendary;
        // Vollständige Klassennamen statt zusammengesetzter: Tailwind liest
        // statisch und erzeugt sonst keine Regel (docs/BEFUNDE.md, 6).
        // Eine neue Farbe hier als vollständiges Paar ergänzen.
        const theme = isLegendary
            ? { border: "border-yellow-500/50", title: "text-yellow-500",
                hp: "text-yellow-300", bar: "border-yellow-900", fill: "bg-yellow-600" }
            : { border: "border-red-500/50", title: "text-red-500",
                hp: "text-red-300", bar: "border-red-900", fill: "bg-red-600" };
        
        // [FIX] Level sicher ermitteln
        let enemyLvl = Combat.enemy.level || Combat.enemy.minLvl || 1;
        
        const topBar = document.createElement('div');
        topBar.className = "w-full max-w-lg flex flex-col items-center mb-4 relative";
        topBar.innerHTML = `
            <div class="flex justify-between w-full border-b-2 ${theme.border} pb-1 mb-1 items-end">
                <div class="flex items-center gap-3">
                    <span class="text-2xl font-bold ${theme.title} font-vt323 tracking-widest uppercase drop-shadow-[0_0_5px_rgba(255,0,0,0.5)] leading-none">
                        ${Combat.enemy.name} ${isLegendary ? '★' : ''}
                    </span>
                    <span class="text-xl font-mono text-yellow-400 font-bold bg-black/80 px-2 py-0.5 border-2 border-yellow-600 rounded shadow-[0_0_10px_orange]">
                        LVL ${enemyLvl}
                    </span>
                </div>
                <span class="text-lg font-mono ${theme.hp}">${Math.ceil(Combat.enemy.hp)}/${Combat.enemy.maxHp} HP</span>
            </div>
            <div class="w-full h-6 bg-black border ${theme.bar} relative skew-x-[-10deg] shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                <div class="h-full ${theme.fill} transition-all duration-300 relative overflow-hidden" style="width: ${hpPercent}%">
                    <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/30"></div>
                </div>
            </div>
        `;
        hudContainer.appendChild(topBar);

        // 3. TARGETING SCOPE
        const scopeBox = document.createElement('div');
        scopeBox.className = "relative w-full max-w-md aspect-square border-2 border-green-500/30 rounded-lg flex items-center justify-center bg-green-900/5 shadow-[inset_0_0_50px_rgba(0,255,0,0.1)]";
        
        const monsterImg = (typeof UI.monsterArtworkPath === 'function') ? UI.monsterArtworkPath(Combat.enemy) : null;
        scopeBox.innerHTML = `
            <div class="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-green-400"></div>
            <div class="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-green-400"></div>
            <div class="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-green-400"></div>
            <div class="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-green-400"></div>
            
            ${monsterImg
                ? `<img id="enemy-img" src="${monsterImg}" alt="${Combat.enemy.name}" class="w-full h-full object-contain p-4 z-0 select-none transition-transform duration-100" style="mix-blend-mode: screen;">`
                : `<div id="enemy-img" class="text-[10rem] filter drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] transition-transform duration-100 z-0 select-none">${Combat.enemy.symbol || "💀"}</div>`}
        `;

        if(Combat.turn === 'player') {
            const parts = Array.isArray(Combat.bodyParts) && Combat.bodyParts.length ? Combat.bodyParts : [
                { name: "KOPF" }, { name: "KÖRPER" }, { name: "BEINE" }
            ];
            const step = 100 / parts.length;
            parts.forEach((part, id) => {
                const hitChance = Combat.calculateHitChance(id);
                const isSelected = (Combat.selectedPart === id);
                
                const zoneEl = document.createElement('div');
                zoneEl.className = "absolute left-2 right-2 transition-all duration-150 cursor-pointer z-10 flex items-center justify-between px-4 group border border-transparent hover:bg-green-500/10 hover:border-green-500/30 rounded";
                
                if(isSelected) {
                    zoneEl.className += " bg-yellow-500/10 border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.2)]";
                }

                zoneEl.style.top = (id * step) + "%";
                zoneEl.style.height = step + "%";

                zoneEl.onclick = (e) => {
                    e.stopPropagation();
                    Combat.selectPart(id);
                };

                zoneEl.innerHTML = `
                    <div class="font-bold text-xs tracking-widest ${isSelected ? 'text-yellow-400' : 'text-green-600 opacity-50 group-hover:opacity-100 group-hover:text-green-400'} transition-all">
                        ${part.name}
                    </div>
                    <div class="font-vt323 text-3xl ${isSelected ? 'text-yellow-400 drop-shadow-[0_0_5px_gold]' : 'text-green-700 opacity-30 group-hover:opacity-100 group-hover:text-green-400'} transition-all">
                        ${hitChance}%
                    </div>
                `;
                scopeBox.appendChild(zoneEl);
            });

            // 4. STATS PANEL
            const currentPart = Combat.bodyParts[Combat.selectedPart];
            const currentChance = Combat.calculateHitChance(Combat.selectedPart);
            
            const stats = document.createElement('div');
            stats.className = "absolute top-4 right-4 text-right pointer-events-none hidden md:block";
            stats.innerHTML = `
                <div class="text-green-500 text-[10px] animate-pulse">V.A.T.S. ACTIVE</div>
                <div class="text-yellow-400 font-bold text-xl uppercase tracking-widest border-b border-green-500/50 mb-1">${currentPart.name}</div>
                <div class="text-green-300 font-mono text-xs">
                    <div>CHANCE: <span class="text-[#39ff14]">${currentChance}%</span></div>
                    <div>DMG MOD: <span class="text-[#39ff14]">${currentPart.dmgMod}x</span></div>
                    <div>CRIT: <span class="text-[#39ff14]">${Game.state.critChance || 5}%</span></div>
                </div>
            `;
            scopeBox.appendChild(stats);

        } else {
            const warning = document.createElement('div');
            warning.className = "absolute inset-0 flex items-center justify-center z-30 bg-black/60 backdrop-blur-sm rounded-lg";
            warning.innerHTML = `
                <div class="text-center">
                    <div class="text-5xl mb-2 animate-bounce">⚠️</div>
                    <div class="text-red-500 font-bold text-2xl animate-pulse tracking-widest border-2 border-red-500 px-6 py-2 bg-black">
                        FEINDLICHES FEUER
                    </div>
                </div>
            `;
            scopeBox.appendChild(warning);
        }

        hudContainer.appendChild(scopeBox);
        wrapper.appendChild(hudContainer);

        // --- FOOTER CONTROLS ---
        const footerArea = document.createElement('div');
        footerArea.className = "flex-shrink-0 flex flex-col bg-[#050a05] border-t-2 border-green-600 z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.8)]";

        // Combat Log
        const logArea = document.createElement('div');
        logArea.id = "combat-log";
        logArea.className = "h-20 p-2 font-mono text-xs overflow-hidden flex flex-col justify-end text-green-400 leading-tight opacity-80 border-b border-green-900";
        footerArea.appendChild(logArea);

        // Begleiter-Kampfhaltung (wenn aktiver Begleiter vorhanden)
        const activeComp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') ? window.CompanionSystem.getActive(Game.state) : null;
        if (activeComp && Combat.turn === 'player' && !Combat.ended) {
            const curStance = window.CompanionSystem.getStance(Game.state);
            const stanceBar = document.createElement('div');
            stanceBar.id = 'combat-companion-stance';
            stanceBar.className = "flex items-center justify-between gap-2 px-3 py-1.5 border-b border-green-900/70 bg-[#020b02] text-[11px] font-mono";
            const stanceBtns = Object.values(window.CompanionSystem.STANCES).map(st => {
                const on = curStance === st.id;
                return `<button type="button" onclick="window.CompanionSystem.setStance('${st.id}'); Combat.render();" title="${st.desc}" class="px-2 py-0.5 border ${on ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold' : 'border-green-900 text-green-500 hover:border-green-600'}">${st.icon} ${st.label}</button>`;
            }).join('');
            stanceBar.innerHTML = `<span class="text-green-400 truncate">${activeComp.icon} ${activeComp.name.split(' ')[0]}:</span><div class="flex gap-1.5 shrink-0">${stanceBtns}</div>`;
            footerArea.appendChild(stanceBar);
        }

        // Action Buttons
        const btnRow = document.createElement('div');
        btnRow.className = "flex p-3 gap-3";
        
        if(Combat.turn === 'player' && !Combat.ended) {
            btnRow.innerHTML = `
                <button onclick="Combat.confirmSelection()" class="flex-grow action-button py-4 text-3xl font-bold border-2 border-yellow-500 text-yellow-500 bg-yellow-900/20 hover:bg-yellow-500 hover:text-black shadow-[0_0_15px_rgba(255,200,0,0.2)] tracking-[0.2em] relative overflow-hidden group font-vt323 transition-all">
                    FEUER
                </button>
                <button onclick="Combat.flee()" class="w-1/3 action-button py-4 text-gray-500 border-2 border-gray-600 hover:text-black hover:border-white tracking-widest font-bold text-sm">
                    FLUCHT
                </button>
            `;
        } else {
            btnRow.innerHTML = `<button disabled class="w-full action-button py-4 text-gray-500 border border-gray-800 cursor-wait bg-gray-900/10 tracking-widest italic">TAKTIK-COMPUTER BERECHNET...</button>`;
        }
        footerArea.appendChild(btnRow);

        wrapper.appendChild(footerArea);
        view.appendChild(wrapper);
    }
});
