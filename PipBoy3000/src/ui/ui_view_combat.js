// Pip-Boy 3003: V.A.T.S.-Kampfansicht & Treffer-VFX (aus ui_render_views.js entflochten)
Object.assign(UI, {
    monsterArtworkPath: function(enemy) {
        if (!enemy) return null;
        const known = [
            'radRoach','moleRat','wildDog','raider','bloatfly','ghoul','mirelurk','radScorpion','yaoGuai','superMutant','deathclaw',
            'gecko','protectron','cazador','nightstalker','gulper','centaur','gunner','sentryBot'
        ];
        if (enemy.id && known.includes(enemy.id)) return `assets/monsters/${enemy.id}.jpg`;
        const name = String(enemy.name || '').toLowerCase();
        if (!name) return null;
        const map = [
            ['todeskralle', 'deathclaw'],
            ['deathclaw', 'deathclaw'],
            ['wachbot', 'sentryBot'],
            ['sentry', 'sentryBot'],
            ['protectron', 'protectron'],
            ['söldner', 'gunner'],
            ['gunner', 'gunner'],
            ['zentaur', 'centaur'],
            ['centaur', 'centaur'],
            ['schlinger', 'gulper'],
            ['gulper', 'gulper'],
            ['nachtpirscher', 'nightstalker'],
            ['nightstalker', 'nightstalker'],
            ['cazador', 'cazador'],
            ['gecko', 'gecko'],
            ['supermutant', 'superMutant'],
            ['yao guai', 'yaoGuai'],
            ['skorpion', 'radScorpion'],
            ['mirelurk', 'mirelurk'],
            ['ghul', 'ghoul'],
            ['blähfliege', 'bloatfly'],
            ['raider', 'raider'],
            ['hund', 'wildDog'],
            ['maulwurfsratte', 'moleRat'],
            ['kakerlake', 'radRoach']
        ];
        for (const [needle, id] of map) {
            if (name.includes(needle)) return `assets/monsters/${id}.jpg`;
        }
        return null;
    },

    renderCombat: function() {
        if (typeof Combat === 'undefined' || Combat.turn !== 'enemy') {
            this._isAttacking = false;
        }
        if (typeof Game !== 'undefined' && Game.state) {
            if (!Game.state.enemy && typeof Combat !== 'undefined' && Combat.enemy && !Combat.ended) {
                Game.state.enemy = Combat.enemy;
            } else if (Game.state.enemy && typeof Combat !== 'undefined' && !Combat.enemy) {
                Combat.enemy = Game.state.enemy;
                Combat.ended = false;
                if (!Combat.turn || Combat.turn === 'ended') Combat.turn = 'player';
                if (!Combat.bodyParts || !Combat.bodyParts.length) {
                    Combat.bodyParts = window.VatsSystem ? window.VatsSystem.getBodyParts(Combat.enemy) : [];
                }
            }
            if (!Game.state.enemy && (typeof Combat === 'undefined' || !Combat.enemy)) {
                if (Game.state.view === 'combat' && typeof this.switchView === 'function') {
                    this.switchView('map');
                }
                return;
            }
        }
        this.applyVatsStyle();
    },

    // --- ABSOLUTER FIX: VOLLBILD-SKYLINE, KEIN GITTER, LIVE HP ---
    applyVatsStyle: function() {
        const enemy = (typeof Game !== 'undefined' && Game.state && Game.state.enemy)
            ? Game.state.enemy
            : (typeof Combat !== 'undefined' ? Combat.enemy : null);
        if(!enemy) return;
        
        const nameEl = document.getElementById('enemy-name'); 
        if(!nameEl) return;

        const perEl = document.getElementById('combat-per-val');
        if (perEl && typeof Game !== 'undefined' && typeof Game.getStat === 'function') {
            perEl.textContent = String(Game.getStat('PER'));
        }
        const turnEl = document.getElementById('vats-turn-status');
        if (turnEl) {
            const isEnemyTurn = typeof Combat !== 'undefined' && Combat.turn === 'enemy';
            const isEnded = typeof Combat !== 'undefined' && Combat.ended;
            if (isEnded) {
                turnEl.textContent = '✓ KAMPF BEENDET';
                turnEl.className = 'text-[11px] font-mono font-bold text-yellow-300 tracking-wider mt-0.5';
            } else if (isEnemyTurn) {
                turnEl.textContent = '⏳ GEGNER AM ZUG …';
                turnEl.className = 'text-[11px] font-mono font-bold text-yellow-400 animate-pulse tracking-wider mt-0.5';
            } else {
                turnEl.textContent = '🎯 DEIN ZUG — ZIEL WÄHLEN';
                turnEl.className = 'text-[11px] font-mono font-bold text-[#39ff14] tracking-wider mt-0.5';
            }
        }

        // VERHINDERT ENDLOS-SCHLEIFE
        if (nameEl.dataset.vatsApplied === "true") {
            // HP, Gegner-Status und Ziel-Chancen live aktualisieren
            const hpBar = document.getElementById('enemy-hp-bar'); 
            if(hpBar) {
                const currentHp = Math.max(0, Math.floor(enemy.hp));
                const pct = Math.max(0, (enemy.hp/enemy.maxHp)*100);
                let barColor = pct > 50 ? '#39ff14' : (pct > 20 ? '#eab308' : '#ef4444');
                
                hpBar.style.width = `${pct}%`;
                hpBar.style.backgroundColor = barColor;
                hpBar.style.boxShadow = `0 0 10px ${barColor}`;
                
                const parent = hpBar.parentElement;
                if(parent) {
                    const num = parent.querySelector('.vats-hp-num');
                    if(num) num.innerText = `${currentHp} / ${enemy.maxHp} TP`;
                }
            }
            if (typeof this.updateVatsStatusBars === 'function') this.updateVatsStatusBars(enemy);
            if (typeof this.renderVatsTargets === 'function') this.renderVatsTargets(null, enemy);
            if (typeof this.syncCombatLogVisibility === 'function') this.syncCombatLogVisibility();
            return; 
        }
        
        nameEl.dataset.vatsApplied = "true";
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('vats_open');
        }

        // 1. FINDE DEN ROOT-CONTAINER (Für den Vollbild-Hintergrund)
        let root = nameEl.closest('[data-vats-root]') || nameEl.closest('.fixed') || nameEl.closest('.absolute');
        if (!root) root = nameEl.parentElement && nameEl.parentElement.parentElement; 
        if(!root) return;

        // 2. TÖTE DAS GLOBALE GITTER
        root.style.backgroundColor = "#020802"; 
        root.style.backgroundImage = "none"; 
        
        // Aufräumen alter Skyline-Layer
        root.querySelectorAll('.vats-fx-layer').forEach(e => e.remove());

        // 3. MACH ALLE BOXEN TRANSPARENT (Damit man den Hintergrund sieht)
        root.querySelectorAll('.bg-black').forEach(el => {
            el.classList.remove('bg-black');
            el.style.backgroundColor = "transparent";
        });

        // 4. DIE NEUE, SAUBERE ECHTBILD-SKYLINE (SVG) EINBAUEN
        const fxBg = document.createElement('div');
        fxBg.className = "vats-fx-layer absolute inset-0 pointer-events-none flex flex-col justify-end overflow-hidden z-[0]";
        fxBg.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" class="w-full h-full opacity-40">
                <rect width="1000" height="500" fill="url(#skylineGlow)" />
                <path d="M0,500 L0,300 L50,300 L50,150 L80,150 L80,220 L150,220 L150,100 L200,100 L200,180 L250,180 L250,50 L300,50 L300,190 L380,190 L380,260 L450,260 L450,80 L520,80 L520,230 L600,230 L600,120 L680,120 L680,270 L750,270 L750,160 L850,160 L850,310 L950,310 L950,200 L1000,200 L1000,500 Z" fill="#041204" stroke="#39ff14" stroke-width="2"/>
                <rect x="160" y="150" width="12" height="20" fill="#39ff14" class="animate-pulse" />
                <rect x="260" y="100" width="10" height="15" fill="#39ff14" opacity="0.5" />
                <rect x="470" y="130" width="15" height="25" fill="#eab308" class="animate-pulse" />
                <rect x="700" y="190" width="18" height="12" fill="#39ff14" />
                <defs>
                    <linearGradient id="skylineGlow" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stop-color="transparent"/>
                        <stop offset="100%" stop-color="#0a2a0a" stop-opacity="0.9"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
        root.insertBefore(fxBg, root.firstChild);

        // 5. ZIELNAME DESIGN
        const bossTag = enemy.isBoss ? '<span class="mr-2 px-1.5 py-0.5 text-xs bg-red-900/80 border border-red-500 text-red-200 rounded">☠️ BOSS</span>' : '';
        const legendTag = enemy.isLegendary ? '<span class="ml-2 text-yellow-400">★</span>' : '';
        const lvlTag = enemy.level ? `<span class="ml-2 px-1.5 py-0.5 text-xs md:text-sm border border-green-600/70 bg-black/70 text-green-300 rounded">LVL ${enemy.level}</span>` : '';
        nameEl.innerHTML = `${bossTag}<span class="text-[#39ff14] animate-pulse mr-2">TARGET:</span><span class="${enemy.isBoss ? 'text-red-300' : (enemy.isLegendary ? 'text-yellow-300' : 'text-green-300')} font-mono tracking-widest text-shadow-glow">${String(enemy.name || 'GEGNER').toUpperCase()}${legendTag}</span>${lvlTag}`;
        nameEl.className = "text-lg sm:text-xl md:text-2xl font-bold flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center w-full border-b-2 border-green-500 pb-1 pt-1 mb-1 z-[10] relative text-shadow-md";

        // 5b. V.A.T.S. GEGNER-SCANNERBILD + WAFFEN-/MOD-LEISTE
        const monsterImgPath = this.monsterArtworkPath(enemy);
        root.querySelectorAll('.vats-monster-frame, #vats-weapon-mods-bar, #vats-debuffs-bar, #vats-boss-telegraph').forEach(e => e.remove());
        const scannerSlot = root.querySelector('.vats-scanner-slot');
        const infoSlot = root.querySelector('.vats-info-slot');
        const headerWrap = nameEl.parentElement;
        if (scannerSlot || infoSlot || (headerWrap && headerWrap.parentElement)) {
            let insertAnchor = headerWrap;
            const appendScanner = el => {
                if (scannerSlot) scannerSlot.appendChild(el);
                else {
                    headerWrap.parentElement.insertBefore(el, insertAnchor.nextSibling);
                    insertAnchor = el;
                }
            };
            const appendInfo = el => {
                if (infoSlot) infoSlot.appendChild(el);
                else appendScanner(el);
            };
            if (monsterImgPath) {
                const frame = document.createElement('div');
                frame.className = `vats-monster-frame relative mx-auto mb-1 w-full max-w-[120px] sm:max-w-[165px] md:max-w-[235px] aspect-square bg-transparent overflow-hidden z-[10] flex items-center justify-center shrink-0`;
                frame.innerHTML = `
                    <svg viewBox="0 0 160 160" aria-hidden="true" class="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-30">
                        <circle cx="80" cy="80" r="62" fill="none" stroke="#39ff14" stroke-width="0.8" stroke-dasharray="4 3"/>
                        <circle cx="80" cy="80" r="36" fill="none" stroke="#39ff14" stroke-width="0.6"/>
                        <line x1="12" y1="80" x2="148" y2="80" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.5"/>
                        <line x1="80" y1="12" x2="80" y2="148" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.5"/>
                    </svg>
                    <div class="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="vats-scope-scan z-20" aria-hidden="true"></div>
                    <img id="enemy-img" src="${monsterImgPath}" alt="${enemy.name}" class="w-full h-full object-contain transition-transform duration-150 artwork-soft relative z-10" onerror="this.closest('.vats-monster-frame')?.remove()">
                    <div id="vats-status-overlay" class="absolute inset-0 z-20 pointer-events-none"></div>
                    <div id="vats-reticle-overlay" class="absolute inset-0 z-20 pointer-events-none"></div>
                    <div id="vats-vfx-layer" class="absolute inset-0 z-30 pointer-events-none overflow-hidden"></div>
                `;
                appendScanner(frame);
            }

            const modsBar = document.createElement('div');
            modsBar.id = 'vats-weapon-mods-bar';
            modsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1 z-[10] relative';
            appendInfo(modsBar);

            const debuffsBar = document.createElement('div');
            debuffsBar.id = 'vats-debuffs-bar';
            debuffsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1 z-[10] relative empty:hidden';
            appendInfo(debuffsBar);

            const telegraphBar = document.createElement('div');
            telegraphBar.id = 'vats-boss-telegraph';
            telegraphBar.className = 'w-full px-1 z-[10] relative empty:hidden';
            appendInfo(telegraphBar);
        }

        // 6. HP BAR MIT INTEGRIERTEN ZAHLEN
        const oldHpText = document.getElementById('enemy-hp-text');
        if (oldHpText) oldHpText.style.display = 'none';

        const hpBar = document.getElementById('enemy-hp-bar'); 
        if(hpBar) {
            const currentHp = Math.max(0, Math.floor(enemy.hp));
            const pct = Math.max(0, (enemy.hp/enemy.maxHp)*100);
            let barColor = pct > 50 ? '#39ff14' : (pct > 20 ? '#eab308' : '#ef4444');
            
            hpBar.style.width = `${pct}%`;
            hpBar.className = "h-full transition-all duration-500";
            hpBar.style.backgroundColor = barColor;
            hpBar.style.boxShadow = `0 0 10px ${barColor}`;
            
            const parent = hpBar.parentElement;
            if(parent) {
                parent.className = "vats-hp-wrap w-[90%] mx-auto max-w-sm bg-[#001000]/80 border-2 border-green-600 h-7 relative z-[10] overflow-hidden mb-2 shadow-[0_0_15px_rgba(0,255,0,0.1)]";
                
                parent.querySelectorAll('.vats-hp-overlay').forEach(e => e.remove());
                
                parent.insertAdjacentHTML('beforeend', `
                    <div class="vats-hp-overlay absolute inset-0 flex justify-center items-center pointer-events-none z-30">
                        <span class="vats-hp-num font-bold text-[#39ff14] text-base tracking-widest" style="text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;">
                            ${currentHp} / ${enemy.maxHp} TP
                        </span>
                    </div>
                    <div class="vats-hp-overlay absolute inset-0 flex justify-between pointer-events-none opacity-50 z-20">
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                    </div>
                `);
            }
        }

        // 7. DYNAMISCHE ZIEL-BUTTONS IN V.A.T.S. OPTIK (4-5 Körperteile je Monster)
        this.renderVatsTargets(root, enemy);
        this.updateVatsStatusBars(enemy);
        this.syncCombatLogVisibility();
    },

    syncCombatLogVisibility: function() {
        const logEl = document.getElementById('combat-log');
        const btn = document.getElementById('btn-combat-log-toggle');
        const defaultOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
        const isOpen = (typeof this._combatLogOpen === 'boolean') ? this._combatLogOpen : defaultOpen;
        if (logEl) {
            logEl.classList.toggle('hidden', !isOpen);
        }
        if (btn) {
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            btn.textContent = isOpen ? '📋 LOG: EIN' : '📋 LOG';
            btn.classList.toggle('border-[#39ff14]', isOpen);
            btn.classList.toggle('text-[#39ff14]', isOpen);
            btn.classList.toggle('bg-green-950/70', isOpen);
            btn.classList.toggle('border-green-700', !isOpen);
            btn.classList.toggle('text-green-400', !isOpen);
        }
    },

    toggleCombatLog: function(force) {
        const defaultOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
        const current = (typeof this._combatLogOpen === 'boolean') ? this._combatLogOpen : defaultOpen;
        this._combatLogOpen = (typeof force === 'boolean') ? force : !current;
        this.syncCombatLogVisibility();
    },

    updateVatsStatusBars: function(enemy) {
        const modsBar = document.getElementById('vats-weapon-mods-bar');
        if (modsBar && typeof Combat !== 'undefined' && Combat.getSafeWeapon) {
            const wpn = Combat.getSafeWeapon() || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
            const wName = (wpn.props && wpn.props.name) || wpn.name || wpn.id;
            const badges = (window.VatsSystem && window.VatsSystem.getWeaponBadges(wpn)) || [];
            const synBadge = (wpn.props && wpn.props.modSynergy)
                ? `<span class="text-[10px] border border-cyan-500/70 text-cyan-300 bg-cyan-950/30 px-1.5 py-0.5 font-mono">★ ${wpn.props.modSynergy}</span>`
                : '';
            const mastery = (window.BestiaryMastery && enemy) ? window.BestiaryMastery.getBonus(enemy, Game.state) : null;
            const masteryBadge = (mastery && mastery.tier)
                ? `<span class="text-[10px] border border-cyan-500/70 text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 font-mono">🏆 ${mastery.tier} (+${mastery.dmgPct}% DMG)</span>`
                : '';
            const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') ? window.CompanionSystem.getActive(Game.state) : null;
            const compLoy = comp ? window.CompanionSystem.getLoyaltyInfo(comp.id, Game.state) : null;
            const compBadge = comp
                ? `<span class="text-[10px] border border-green-600 text-green-300 bg-black/80 px-1.5 py-0.5 font-mono">${comp.icon} ${comp.name.split(' ')[0]} St.${compLoy ? compLoy.level : 1}</span>`
                : '';
            let ammoBadge = '';
            if (typeof Combat.getWeaponStats === 'function') {
                const wStats = Combat.getWeaponStats(wpn);
                if (wStats && wStats.ammoType && String(wpn.id || '').toLowerCase() !== 'alien_blaster') {
                    const inv = Array.isArray(Game?.state?.inventory) ? Game.state.inventory : [];
                    const ammoLeft = inv.filter(i => i && i.id === wStats.ammoType).reduce((s, i) => s + (Number(i.count) || 0), 0);
                    const low = ammoLeft <= (wStats.ammoCost || 1) * 2;
                    ammoBadge = `<span class="text-[10px] border ${low ? 'border-red-500 text-red-300 bg-red-950/40' : 'border-green-700 text-green-300 bg-black/80'} px-1.5 py-0.5 font-mono">🔸 ${ammoLeft} (-${wStats.ammoCost || 1})</span>`;
                } else if (String(wpn.id || '').toLowerCase() === 'alien_blaster') {
                    ammoBadge = `<span class="text-[10px] border border-cyan-500/70 text-cyan-300 bg-cyan-950/30 px-1.5 py-0.5 font-mono">∞ ENERGIE</span>`;
                }
            }
            modsBar.innerHTML = `<span class="text-[10px] border border-green-700 bg-black/80 text-[#39ff14] px-1.5 py-0.5 font-bold truncate max-w-[160px]">${wName}</span>` +
                ammoBadge +
                badges.map(b => `<span title="${b.desc || ''}" class="text-[10px] border ${b.desc ? 'border-yellow-500/70 text-yellow-300 bg-yellow-950/30' : 'border-green-800 text-green-400 bg-black/70'} px-1.5 py-0.5 font-mono">${b.badge}</span>`).join('') +
                synBadge + masteryBadge + compBadge;
        }
        const debuffsBar = document.getElementById('vats-debuffs-bar');
        if (debuffsBar && enemy) {
            const d = enemy._vatsDebuffs || {};
            const tags = [];
            if (d.hitPenalty > 0) tags.push(`<span class="text-[10px] border border-yellow-600 bg-black/80 text-yellow-300 px-1.5 py-0.5">👁️ FEIND-TREFFER -${d.hitPenalty}%</span>`);
            if (d.dmgMult && d.dmgMult < 1) tags.push(`<span class="text-[10px] border border-yellow-600 bg-black/80 text-yellow-300 px-1.5 py-0.5">💥 FEIND-DMG ${Math.round(d.dmgMult * 100)}%</span>`);
            if (d.bleedTurns > 0) tags.push(`<span class="text-[10px] border border-red-600 bg-red-950/40 text-red-300 px-1.5 py-0.5">🩸 BLUTET (-${d.bleedDmg} TP ×${d.bleedTurns})</span>`);
            if ((d.stunnedTurns || 0) > 0) tags.push(`<span class="text-[10px] border border-cyan-500 bg-cyan-950/40 text-cyan-300 px-1.5 py-0.5">⚡ BETÄUBT</span>`);
            if (d.guaranteedFlee) tags.push(`<span class="text-[10px] border border-green-500 bg-black/80 text-[#39ff14] px-1.5 py-0.5">💨 FLUCHT 100%</span>`);
            if (d.stealthCrit) tags.push(`<span class="text-[10px] border border-cyan-400 bg-black/80 text-cyan-300 px-1.5 py-0.5">👻 +25% KRIT</span>`);
            debuffsBar.innerHTML = tags.join('');
        }
        const telegraphBar = document.getElementById('vats-boss-telegraph');
        if (telegraphBar) {
            const tg = enemy && enemy._bossTelegraph;
            if (tg) {
                telegraphBar.innerHTML = `<div class="border border-red-500 bg-red-950/70 px-2 py-1 text-[11px] font-mono text-amber-200 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.35)]">
                    <div class="font-bold text-red-300">⚠️ ${tg.icon} ${tg.title} (${tg.mult}× DMG nächster Zug!)</div>
                    <div class="text-[10px] text-cyan-300">🛡️ ${tg.counterHint}</div>
                </div>`;
            } else {
                telegraphBar.innerHTML = '';
            }
        }
        const scopeFrame = document.querySelector('.vats-monster-frame');
        if (scopeFrame && enemy) {
            const d = enemy._vatsDebuffs || {};
            const lowHp = enemy.maxHp > 0 && (enemy.hp / enemy.maxHp) <= 0.25;
            scopeFrame.classList.toggle('vats-status-bleed', (d.bleedTurns || 0) > 0);
            scopeFrame.classList.toggle('vats-status-stun', (d.stunnedTurns || 0) > 0);
            scopeFrame.classList.toggle('vats-status-crippled', (d.hitPenalty || 0) >= 15 || (Array.isArray(d.crippledParts) && d.crippledParts.length > 0));
            scopeFrame.classList.toggle('vats-status-lowhp', lowHp);
            const statusOverlay = document.getElementById('vats-status-overlay');
            if (statusOverlay) {
                const chips = [];
                if ((d.stunnedTurns || 0) > 0) chips.push('<span class="px-1 py-0.5 bg-cyan-950/85 border border-cyan-400 text-cyan-200 text-[9px] font-mono">⚡ EMP/KRYO</span>');
                if ((d.bleedTurns || 0) > 0) chips.push('<span class="px-1 py-0.5 bg-red-950/85 border border-red-500 text-red-200 text-[9px] font-mono">🩸 BLUTET</span>');
                if (lowHp) chips.push('<span class="px-1 py-0.5 bg-red-900/85 border border-yellow-400 text-yellow-200 text-[9px] font-mono animate-pulse">☠ KRITISCH</span>');
                statusOverlay.innerHTML = chips.length
                    ? `<div class="absolute bottom-1 left-1 right-1 flex flex-wrap justify-center gap-1">${chips.join('')}</div>`
                    : '';
            }
        }
        const statusMeta = document.querySelector('.vats-status-meta');
        if (statusMeta && Game && Game.state) {
            const hpPct = (Game.state.maxHp || 100) > 0 ? (Game.state.hp / (Game.state.maxHp || 100)) : 1;
            const rads = Number(Game.state.rads || 0);
            const badgeEl = statusMeta.querySelector('.blink-red, [data-vats-player-status]');
            if (badgeEl) {
                badgeEl.setAttribute('data-vats-player-status', '1');
                if (hpPct <= 0.30) {
                    badgeEl.textContent = 'KRITISCH!';
                    badgeEl.className = 'text-red-500 font-bold blink-red';
                } else if (rads >= 150) {
                    badgeEl.textContent = 'VERSTRAHLT';
                    badgeEl.className = 'text-yellow-400 font-bold animate-pulse';
                } else if (hpPct <= 0.65) {
                    badgeEl.textContent = 'VERLETZT';
                    badgeEl.className = 'text-yellow-300 font-bold';
                } else {
                    badgeEl.textContent = 'DANGER';
                    badgeEl.className = 'text-red-500 font-bold blink-red';
                }
            }
        }
        const tacBar = document.getElementById('vats-tactical-bar');
        if (tacBar && Game && Game.state && Array.isArray(Game.state.inventory)) {
            const tacticalIds = [
                { id: 'frag_grenade', icon: '💣', label: 'SPLITTER', cls: 'border-yellow-500 text-yellow-300' },
                { id: 'emp_grenade', icon: '⚡', label: 'EMP', cls: 'border-cyan-500 text-cyan-300' },
                { id: 'flash_grenade', icon: '💥', label: 'BLITZ', cls: 'border-yellow-400 text-yellow-200' },
                { id: 'stimpack', icon: '💉', label: 'STIM', cls: 'border-green-500 text-[#39ff14]' },
                { id: 'super_stimpack', icon: '💉', label: 'S-STIM', cls: 'border-green-400 text-[#39ff14]' },
                { id: 'radaway', icon: '☢️', label: 'RAD-AW', cls: 'border-green-600 text-green-300' },
                { id: 'stealth_boy', icon: '👻', label: 'STEALTH', cls: 'border-cyan-500 text-cyan-300' },
                { id: 'jet', icon: '💊', label: 'JET', cls: 'border-pink-500 text-pink-300' },
                { id: 'buffout', icon: '💪', label: 'BUFF', cls: 'border-pink-500 text-pink-300' }
            ];
            const disabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
            const btns = [];
            for (const t of tacticalIds) {
                const count = Game.state.inventory.filter(i => i && i.id === t.id).reduce((s, i) => s + (Number(i.count) || 0), 0);
                if (count <= 0) continue;
                btns.push(`<button type="button" data-tactical-item="${t.id}" ${disabled} onclick="Combat.useCombatItem('${t.id}')" class="px-2 py-1 text-xs font-bold border ${t.cls} bg-black/80 hover:bg-green-950/70 transition-colors shrink-0">${t.icon} ${t.label} (${count})</button>`);
            }
            tacBar.innerHTML = btns.join('');
        }
        const stanceBar = document.getElementById('combat-companion-stance');
        if (stanceBar && window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') {
            const activeComp = window.CompanionSystem.getActive(Game.state);
            if (activeComp && window.CompanionSystem.STANCES) {
                const curStance = window.CompanionSystem.getStance(Game.state);
                const disabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
                const stanceBtns = Object.values(window.CompanionSystem.STANCES).map(st => {
                    const on = curStance === st.id;
                    return `<button type="button" ${disabled} onclick="window.CompanionSystem.setStance('${st.id}'); if(typeof Combat!=='undefined') Combat.render();" title="${st.desc}" class="px-2 py-0.5 text-[11px] font-mono border ${on ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold' : 'border-green-900 bg-black/75 text-green-500 hover:border-green-600'}">${st.icon} ${st.label}</button>`;
                }).join('');
                stanceBar.innerHTML = `<span class="text-[11px] font-mono text-green-400">${activeComp.icon} ${activeComp.name.split(' ')[0]}:</span>${stanceBtns}`;
            } else {
                stanceBar.innerHTML = '';
            }
        }
    },

    renderVatsTargets: function(root, enemy) {
        if (typeof Combat === 'undefined' || !Combat.bodyParts) return;
        const container = document.getElementById('vats-targets-container') || (document.getElementById('btn-vats-0')?.parentElement);
        if (!container) return;

        const wpn = (typeof Combat.getSafeWeapon === 'function' ? Combat.getSafeWeapon() : null) || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        const turnLocked = Boolean(Combat.ended || Combat.turn !== 'player' || !enemy || enemy.hp <= 0);
        container.innerHTML = '';

        Combat.bodyParts.forEach((part, index) => {
            const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(index) : 0;
            const pMod = window.VatsSystem ? window.VatsSystem.getPartModifiers(wpn, part, enemy) : { effectiveDmgMult: part.dmgMod || 1, effectiveArmor: part.armor || 0, armorPierce: 0 };
            const isCrippled = Boolean(enemy && enemy._vatsDebuffs && Array.isArray(enemy._vatsDebuffs.crippledParts) && enemy._vatsDebuffs.crippledParts.includes(part.key));
            const isCounterPart = Boolean(enemy && enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isPartCounter(enemy._bossTelegraph, part.key));

            let textColor = chance > 65 ? 'text-[#39ff14]' : (chance > 35 ? 'text-yellow-400' : 'text-red-500');
            let barColor = chance > 65 ? 'bg-[#39ff14]' : (chance > 35 ? 'bg-yellow-500' : 'bg-red-500');
            let borderColor = chance > 65 ? 'border-[#39ff14]' : (chance > 35 ? 'border-yellow-500' : 'border-red-500');

            const armorPct = Math.round((part.armor || 0) * 100);
            const effArmorPct = Math.round((pMod.effectiveArmor || 0) * 100);
            let armorNote = '';
            if (armorPct > 0) {
                armorNote = (pMod.armorPierce > 0 && effArmorPct < armorPct)
                    ? `<span class="text-cyan-300">PANZER ${armorPct}%→${effArmorPct}% (AP)</span>`
                    : `<span class="text-orange-400">PANZER ${armorPct}%</span>`;
            }

            const btn = document.createElement('button');
            btn.id = `btn-vats-${index}`;
            btn.type = 'button';
            btn.disabled = turnLocked;
            btn.onclick = (e) => {
                e.preventDefault();
                UI.triggerVatsAttack(index, chance);
            };
            const highlightTarget = () => {
                document.querySelectorAll('#vats-reticle-overlay [data-vats-node]').forEach(n => {
                    const on = Number(n.getAttribute('data-vats-node')) === index;
                    n.classList.toggle('border-yellow-400', on);
                    n.classList.toggle('text-yellow-300', on);
                    n.classList.toggle('bg-yellow-950/80', on);
                });
                const nowMs = Date.now();
                if (this._vatsLockIdx !== index && (!this._vatsLockAt || nowMs - this._vatsLockAt > 85)) {
                    this._vatsLockIdx = index;
                    this._vatsLockAt = nowMs;
                    if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                        window.PipAudio.play('vats_lock');
                    }
                }
            };
            btn.onmouseenter = highlightTarget;
            btn.onfocus = highlightTarget;
            btn.className = `vats-target-btn relative w-full max-w-lg md:max-w-none mx-auto bg-[#001000]/70 border-2 border-green-900/60 px-3 py-1.5 group transition-all z-[10] shadow-[0_0_10px_rgba(0,0,0,0.5)] backdrop-blur-[2px] shrink-0 ${turnLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-[#002000]/85'}`;

            btn.innerHTML = `
                <div class="vats-target-corner absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 -translate-y-0.5"></div>
                <div class="vats-target-corner absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 -translate-y-0.5"></div>
                <div class="vats-target-corner absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 translate-y-0.5"></div>
                <div class="vats-target-corner absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 translate-y-0.5"></div>
                <div class="pointer-events-none w-full flex items-center justify-between gap-2 relative z-20">
                    <div class="flex flex-col text-left min-w-0 flex-1">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="vats-part-name text-base sm:text-lg md:text-xl font-bold text-green-400 uppercase tracking-wider group-hover:text-[#39ff14] transition-colors truncate">${part.name}</span>
                            ${isCounterPart ? '<span class="text-[10px] border border-cyan-400 bg-cyan-950/75 text-cyan-200 px-1 shrink-0 animate-pulse">🛡️ KONTER!</span>' : ''}
                            ${isCrippled ? '<span class="text-[10px] border border-yellow-500 text-yellow-300 px-1 shrink-0">GETROFFEN</span>' : ''}
                        </div>
                        <div class="vats-part-meta flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono text-green-500/90">
                            <span class="text-yellow-300 font-bold">${pMod.effectiveDmgMult}x DMG</span>
                            ${armorNote}
                            ${part.tag ? `<span class="opacity-80 truncate">${part.tag}</span>` : ''}
                        </div>
                        <div class="w-full h-1 bg-green-900/50 mt-1 border border-green-900/80">
                            <div class="h-full ${barColor}" style="width: ${chance}%"></div>
                        </div>
                    </div>
                    <div class="vats-part-chance font-mono font-bold ${textColor} text-2xl md:text-3xl drop-shadow-[0_0_8px_currentColor] flex items-start shrink-0">
                        ${chance}<span class="text-sm mt-1 opacity-80">%</span>
                    </div>
                </div>
            `;
            container.appendChild(btn);
        });

        const reticleLayer = document.getElementById('vats-reticle-overlay');
        if (reticleLayer) {
            const coords = [
                { top: '18%', left: '50%' },
                { top: '50%', left: '50%' },
                { top: '76%', left: '34%' },
                { top: '76%', left: '66%' },
                { top: '34%', left: '72%' }
            ];
            reticleLayer.innerHTML = Combat.bodyParts.slice(0, 5).map((part, idx) => {
                const pos = coords[idx] || coords[1];
                const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(idx) : 0;
                const active = Combat.selectedPart === idx;
                return `<button type="button" data-vats-node="${idx}" ${turnLocked ? 'disabled' : ''} onclick="UI.triggerVatsAttack(${idx}, ${chance})"
                    style="top:${pos.top};left:${pos.left};transform:translate(-50%,-50%)"
                    class="vats-reticle-node pointer-events-auto absolute px-1.5 py-0.5 text-[10px] font-mono font-bold border rounded-sm transition-all ${turnLocked ? 'opacity-50 cursor-not-allowed' : 'hover:border-yellow-400'} ${active ? 'border-yellow-400 bg-yellow-950/80 text-yellow-300 shadow-[0_0_8px_rgba(250,204,21,0.7)]' : 'border-green-500/70 bg-black/75 text-[#39ff14]'}">
                    ◎ ${chance}%
                </button>`;
            }).join('');
        }
        if (typeof Combat.moveSelection === 'function') Combat.moveSelection(0);
    },

    triggerVatsAttack: function(index, chance) {
        if (this._isAttacking) return;
        if (typeof Combat !== 'undefined' && (Combat.ended || !Combat.enemy || Combat.enemy.hp <= 0 || Combat.turn !== 'player')) return;
        this._isAttacking = true;

        const nameEl = document.getElementById('enemy-name'); 
        const box = nameEl ? (nameEl.closest('[data-vats-root]') || nameEl.closest('.bg-black') || nameEl.parentElement) : null;
        const btn = document.getElementById(`btn-vats-${index}`);
        const enemyImg = document.getElementById('enemy-img');
        const animOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
        
        const enemyPreHp = (typeof Game !== 'undefined' && Game.state && Game.state.enemy) ? Game.state.enemy.hp : (typeof Combat !== 'undefined' && Combat.enemy ? Combat.enemy.hp : 0);
        const playerPreHp = (typeof Game !== 'undefined' && Game.state) ? Game.state.hp : 0;

        if(btn) btn.style.transform = "scale(1.03)";

        if (animOn && box && box !== nameEl?.closest('[data-vats-root]')) {
            box.style.transform = "translate(2px, 3px) rotate(0.5deg)";
            setTimeout(() => { if(box) box.style.transform = "translate(-2px, -1px) rotate(-0.5deg)"; }, 50);
            setTimeout(() => { if(box) box.style.transform = "translate(0px, 0px) rotate(0deg)"; }, 200);
        }

        setTimeout(() => {
            try {
                // Echte Engine auslösen -> Die Engine rechnet Schaden aus
                if(typeof Combat !== 'undefined') Combat.playerAttack(index);

                const enemyNow = (typeof Game !== 'undefined' && Game.state && Game.state.enemy) ? Game.state.enemy : (typeof Combat !== 'undefined' ? Combat.enemy : null);
                const enemyPostHp = enemyNow ? enemyNow.hp : 0;
                const playerPostHp = (typeof Game !== 'undefined' && Game.state) ? Game.state.hp : playerPreHp;

                const dmgDealt = enemyPreHp - enemyPostHp;
                const dmgTaken = playerPreHp - playerPostHp;

                if (dmgTaken > 0) {
                    this.spawnFloatingText(`-${Math.round(dmgTaken)} TP`, '#ef4444', 'bottom-[20%] left-1/2', box); 
                    const dmgFlash = document.createElement('div');
                    dmgFlash.className = "absolute inset-0 z-[4900] bg-red-600/30 pointer-events-none opacity-0 transition-opacity mix-blend-overlay";
                    if(box) box.appendChild(dmgFlash);
                    requestAnimationFrame(() => dmgFlash.style.opacity = "1");
                    setTimeout(() => { dmgFlash.style.opacity = "0"; setTimeout(() => dmgFlash.remove(), 300); }, 100);
                }

                if (dmgDealt > 0) {
                    const isBig = dmgDealt >= Math.max(18, Math.round(enemyPreHp * 0.35));
                    this.spawnFloatingText(isBig ? `KRIT! -${Math.round(dmgDealt)}` : `-${Math.round(dmgDealt)} TP`, isBig ? '#facc15' : '#39ff14', 'top-[22%] left-1/2', box);
                    if (enemyImg && animOn) {
                        enemyImg.style.filter = 'brightness(2) drop-shadow(0 0 12px #39ff14)';
                        enemyImg.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            if (enemyImg) { enemyImg.style.filter = ''; enemyImg.style.transform = ''; }
                        }, 160);
                    }
                } else if (enemyNow && dmgDealt === 0) {
                    this.spawnFloatingText(`VERFEHLT!`, '#9ca3af', 'top-[22%] left-1/2', box); 
                }

                if(btn) btn.style.transform = "scale(1)";
                
                this.applyVatsStyle();
            } finally {
                this._isAttacking = false;
            }
        }, 250);
    },

    spawnFloatingText: function(text, color, positionClasses, container) {
        if(!container) container = document.body;
        const floater = document.createElement('div');
        floater.className = `absolute ${positionClasses} z-[6000] font-mono font-bold text-3xl md:text-5xl pointer-events-none drop-shadow-[0_0_5px_#000]`;
        floater.style.color = color;
        floater.style.transform = "translate(-50%, -50%) scale(0.8)";
        floater.style.transition = "all 0.8s ease-out";
        floater.innerText = text;
        container.appendChild(floater);
        const driftX = (Math.random() - 0.5) * 40; 
        requestAnimationFrame(() => { floater.style.transform = `translate(calc(-50% + ${driftX}px), -80px) scale(1.1)`; floater.style.opacity = "0"; });
        setTimeout(() => floater.remove(), 800);
    },

    resolveWeaponVfxKind: function(weapon) {
        if (!weapon) return 'melee';
        const id = String(weapon.id || '').toLowerCase();
        if (id.includes('emp')) return 'emp';
        if (id.includes('frag') || id.includes('flash') || id.includes('grenade')) return 'blast';
        if (id.includes('plasma') || id === 'alien_blaster' || id === 'unique_reaktor_plasma') return 'plasma';
        const stats = (typeof Combat !== 'undefined' && typeof Combat.getWeaponStats === 'function')
            ? Combat.getWeaponStats(weapon)
            : { ammoType: weapon.ammoType || null };
        if (id.includes('laser') || id.includes('gauss') || stats.ammoType === 'ammo_micro') return 'laser';
        if (!stats.ammoType || id === 'rifle_butt') return 'melee';
        return 'gun';
    },

    spawnVatsWeaponVfx: function(kind, outcome = 'hit', partIndex = 1) {
        if (typeof document === 'undefined' || !document) return;
        const animOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
        const vatsRoot = document.querySelector('[data-vats-root]');

        if (outcome === 'damage') {
            if (vatsRoot && animOn) {
                vatsRoot.classList.remove('vats-player-hit-vignette');
                void vatsRoot.offsetWidth;
                vatsRoot.classList.add('vats-player-hit-vignette');
                setTimeout(() => vatsRoot.classList.remove('vats-player-hit-vignette'), 360);
            }
            return;
        }

        const scopeFrame = document.querySelector('.vats-monster-frame');
        const vfxLayer = document.getElementById('vats-vfx-layer') || scopeFrame;
        if (!vfxLayer) return;

        const targetCoords = [
            { x: 50, y: 20 },
            { x: 50, y: 50 },
            { x: 34, y: 74 },
            { x: 66, y: 74 },
            { x: 72, y: 34 }
        ];
        const tc = targetCoords[Math.max(0, Math.min(targetCoords.length - 1, Number(partIndex) || 0))];
        const tx = outcome === 'miss' ? Math.min(88, tc.x + 18) : tc.x;
        const ty = outcome === 'miss' ? Math.max(12, tc.y - 12) : tc.y;

        if (animOn && scopeFrame) {
            const cls = outcome === 'crit' ? 'vats-frame-recoil-crit' : (outcome === 'miss' ? 'vats-frame-miss' : 'vats-frame-recoil');
            scopeFrame.classList.remove('vats-frame-recoil', 'vats-frame-recoil-crit', 'vats-frame-miss');
            void scopeFrame.offsetWidth;
            scopeFrame.classList.add(cls);
            setTimeout(() => scopeFrame.classList.remove(cls), 320);
        }

        const fx = document.createElement('div');
        fx.className = `vats-vfx vats-vfx-${kind || 'gun'} vats-vfx-${outcome}`;
        fx.style.setProperty('--vats-tx', `${tx}%`);
        fx.style.setProperty('--vats-ty', `${ty}%`);
        fx.innerHTML = `
            <span class="vats-vfx-beam"></span>
            <span class="vats-vfx-burst" style="left:${tx}%;top:${ty}%;"></span>
        `;
        vfxLayer.appendChild(fx);
        setTimeout(() => fx.remove(), 380);
    }
});
