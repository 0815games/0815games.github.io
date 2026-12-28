// Pip-Boy 3003: V.A.T.S. 3.0 Kampfansicht, Anatomie-Hotspots & Treffer-VFX
Object.assign(UI, {
    monsterArtworkPath: function(enemy) {
        if (!enemy) return null;
        const known = [
            'radRoach','moleRat','wildDog','raider','bloatfly','ghoul','mirelurk','radScorpion','yaoGuai','superMutant','deathclaw',
            'gecko','protectron','cazador','nightstalker','gulper','centaur','gunner','sentryBot','rustMutant',
            'sporeCarrier','sporeBrute','chronoDrone','phaseGhoul','vaultGuard','primeAutomaton'
        ];
        if (enemy.id && known.includes(enemy.id)) return `assets/monsters/${enemy.id}.jpg`;
        const name = String(enemy.name || '').toLowerCase();
        if (!name) return null;
        const map = [
            ['sporen-mutter', 'sporeBrute'], ['pilz-koloss', 'sporeBrute'], ['sporen-träger', 'sporeCarrier'],
            ['chronos', 'chronoDrone'], ['phasen-drohne', 'chronoDrone'], ['riss-ghul', 'phaseGhoul'],
            ['warden', 'vaultGuard'], ['sicherheitswache', 'vaultGuard'],
            ['overseer prime', 'primeAutomaton'], ['prime-vollstrecker', 'primeAutomaton'],
            ['todeskralle', 'deathclaw'],
            ['deathclaw', 'deathclaw'],
            ['wachbot', 'sentryBot'],
            ['sentry', 'sentryBot'],
            ['rost-mutant', 'rustMutant'],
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

    _shortPartLabel: function(part) {
        const raw = String((part && part.name) || 'ZIEL').trim().toUpperCase();
        const key = (part && part.key) || '';
        const overrides = {
            'FÜHLER & KOPF': 'KOPF',
            'CHITIN-SCHILD': 'PANZER',
            'CHITIN-PANZER': 'PANZER',
            'BEINPAARE': 'BEINE',
            'GROSSER SCHÄDEL': 'SCHÄDEL',
            'GRABKRALLEN': 'KRALLEN',
            'HINTERLÄUFE': 'BEINE',
            'TORSO (WESTE)': 'TORSO',
            'WAFFENARM': 'ARM',
            'MUNITIONSGURT': 'GURT',
            'FACETTENAUGEN': 'AUGEN',
            'BLÄH-BAUCH': 'BAUCH',
            'SÄURE-STACHEL': 'STACHEL',
            'KLAUENARM': 'KLAUE',
            'GESICHTSSCHLITZE': 'GESICHT',
            'RÜCKENPANZER': 'PANZER',
            'KOPF & AUGEN': 'KOPF',
            'GIFTSTACHEL': 'STACHEL',
            'BÄRENSCHÄDEL': 'SCHÄDEL',
            'SCHULTERPANZER': 'SCHULTER',
            'RIESEN-SCHÄDEL': 'SCHÄDEL',
            'BRUSTPANZER': 'BRUST',
            'KOPF & HÖRNER': 'KOPF',
            'RÜCKENSCHUPPEN': 'SCHUPPEN',
            'WEICHER BAUCH': 'BAUCH',
            'TODESKLAUEN': 'KLAUEN',
            'SCHUPPENRÜCKEN': 'PANZER',
            'FEUERDRÜSE': 'DRÜSE',
            'SCHWANZ & BEINE': 'BEINE',
            'KUPPEL-SENSOR': 'SENSOR',
            'PANZER-TORSO': 'TORSO',
            'LASER-ARM': 'ARM',
            'HYDRAULIK-BEINE': 'BEINE',
            'KOPF & FÜHLER': 'KOPF',
            'KOPF & REISSZÄHNE': 'KOPF',
            'SCHUPPENFELL': 'KÖRPER',
            'SCHWANZ-STACHEL': 'STACHEL',
            'BREITMAUL-KOPF': 'KOPF',
            'SCHUPPENHAUT': 'PANZER',
            'SÄURE-BAUCH': 'BAUCH',
            'BEINE & SCHWANZ': 'BEINE',
            'MUTANTEN-KOPF': 'KOPF',
            'FLEISCHKÖRPER': 'KÖRPER',
            'KOPF (HELM)': 'KOPF',
            'KAMPFWESTE': 'TORSO',
            'FUNKGERÄT / PACK': 'FUNK',
            'OPTIK-SENSOR': 'SENSOR',
            'SCHWER-CHASSIS': 'CHASSIS',
            'WAFFENLAFETTE': 'LAFETTE',
            'FUSIONSKERN': 'KERN',
            'ANTRIEBSRÄDER': 'ANTRIEB'
        };
        if (overrides[raw]) return overrides[raw];
        if (raw.length <= 10) return raw;
        if (key === 'head') return 'KOPF';
        if (key === 'torso') return 'TORSO';
        if (key === 'legs') return 'BEINE';
        if (key === 'arms') return 'ARME';
        return raw.slice(0, 9);
    },

    resolveVatsNodeLayout: function(enemy, parts) {
        const enemyId = (window.VatsSystem && typeof window.VatsSystem.resolveEnemyId === 'function')
            ? window.VatsSystem.resolveEnemyId(enemy)
            : (enemy && enemy.id);

        const defaultByKey = {
            head:    { ax: 50, ay: 22, bx: 50, by: 12 },
            sensor:  { ax: 50, ay: 20, bx: 50, by: 11 },
            torso:   { ax: 50, ay: 47, bx: 24, by: 44 },
            shell:   { ax: 54, ay: 43, bx: 78, by: 38 },
            belly:   { ax: 50, ay: 58, bx: 50, by: 62 },
            arms:    { ax: 30, ay: 48, bx: 20, by: 54 },
            claws:   { ax: 28, ay: 50, bx: 19, by: 55 },
            legs:    { ax: 44, ay: 78, bx: 34, by: 86 },
            wings:   { ax: 72, ay: 34, bx: 80, by: 26 },
            stinger: { ax: 72, ay: 26, bx: 80, by: 20 },
            weak:    { ax: 66, ay: 38, bx: 79, by: 32 },
            core:    { ax: 52, ay: 38, bx: 78, by: 32 }
        };

        const overrides = {
            radRoach: {
                head: { ax: 35, ay: 38, bx: 24, by: 20 },
                shell: { ax: 56, ay: 45, bx: 77, by: 36 },
                belly: { ax: 50, ay: 58, bx: 74, by: 64 },
                legs: { ax: 42, ay: 74, bx: 26, by: 82 }
            },
            moleRat: {
                head: { ax: 34, ay: 38, bx: 24, by: 20 },
                torso: { ax: 56, ay: 46, bx: 77, by: 40 },
                arms: { ax: 36, ay: 68, bx: 21, by: 76 },
                legs: { ax: 64, ay: 74, bx: 76, by: 82 }
            },
            wildDog: {
                head: { ax: 34, ay: 32, bx: 24, by: 16 },
                torso: { ax: 58, ay: 46, bx: 78, by: 40 },
                arms: { ax: 28, ay: 44, bx: 20, by: 52 },
                legs: { ax: 50, ay: 76, bx: 48, by: 86 }
            },
            bloatfly: {
                sensor: { ax: 62, ay: 44, bx: 78, by: 20 },
                belly: { ax: 38, ay: 58, bx: 24, by: 62 },
                wings: { ax: 31, ay: 36, bx: 23, by: 20 },
                stinger: { ax: 35, ay: 68, bx: 76, by: 76 }
            },
            cazador: {
                head: { ax: 42, ay: 44, bx: 23, by: 20 },
                wings: { ax: 68, ay: 36, bx: 79, by: 20 },
                torso: { ax: 50, ay: 50, bx: 22, by: 60 },
                stinger: { ax: 45, ay: 68, bx: 78, by: 76 }
            },
            radScorpion: {
                head: { ax: 42, ay: 54, bx: 22, by: 36 },
                shell: { ax: 54, ay: 58, bx: 50, by: 82 },
                claws: { ax: 30, ay: 66, bx: 21, by: 76 },
                stinger: { ax: 66, ay: 22, bx: 78, by: 16 }
            },
            mirelurk: {
                weak: { ax: 50, ay: 44, bx: 50, by: 16 },
                shell: { ax: 54, ay: 30, bx: 78, by: 30 },
                claws: { ax: 28, ay: 58, bx: 20, by: 60 },
                legs: { ax: 60, ay: 78, bx: 74, by: 84 }
            },
            sentryBot: {
                sensor: { ax: 50, ay: 24, bx: 50, by: 12 },
                shell: { ax: 50, ay: 46, bx: 21, by: 38 },
                arms: { ax: 26, ay: 50, bx: 19, by: 64 },
                core: { ax: 62, ay: 38, bx: 80, by: 32 },
                legs: { ax: 52, ay: 78, bx: 74, by: 84 }
            },
            deathclaw: {
                head: { ax: 50, ay: 20, bx: 50, by: 11 },
                shell: { ax: 62, ay: 34, bx: 80, by: 28 },
                belly: { ax: 50, ay: 52, bx: 78, by: 56 },
                claws: { ax: 28, ay: 48, bx: 20, by: 44 },
                legs: { ax: 46, ay: 78, bx: 36, by: 86 }
            },
            sporeCarrier: {
                head: { ax: 50, ay: 24, bx: 50, by: 12 },
                weak: { ax: 64, ay: 34, bx: 80, by: 26 },
                torso: { ax: 48, ay: 50, bx: 22, by: 46 },
                legs: { ax: 48, ay: 78, bx: 36, by: 86 }
            },
            sporeBrute: {
                head: { ax: 50, ay: 20, bx: 50, by: 11 },
                shell: { ax: 64, ay: 32, bx: 80, by: 24 },
                arms: { ax: 26, ay: 48, bx: 19, by: 54 },
                weak: { ax: 52, ay: 48, bx: 78, by: 54 }
            },
            chronoDrone: {
                sensor: { ax: 50, ay: 28, bx: 50, by: 14 },
                shell: { ax: 32, ay: 46, bx: 20, by: 44 },
                core: { ax: 52, ay: 48, bx: 79, by: 40 },
                arms: { ax: 68, ay: 58, bx: 78, by: 68 }
            },
            phaseGhoul: {
                head: { ax: 50, ay: 22, bx: 50, by: 12 },
                torso: { ax: 50, ay: 46, bx: 78, by: 40 },
                arms: { ax: 28, ay: 48, bx: 20, by: 54 },
                legs: { ax: 48, ay: 78, bx: 36, by: 86 }
            },
            vaultGuard: {
                head: { ax: 50, ay: 20, bx: 50, by: 11 },
                torso: { ax: 50, ay: 46, bx: 22, by: 44 },
                arms: { ax: 28, ay: 48, bx: 20, by: 62 },
                weak: { ax: 64, ay: 36, bx: 80, by: 28 }
            },
            primeAutomaton: {
                sensor: { ax: 50, ay: 22, bx: 50, by: 11 },
                shell: { ax: 50, ay: 44, bx: 21, by: 36 },
                core: { ax: 58, ay: 40, bx: 80, by: 30 },
                arms: { ax: 26, ay: 50, bx: 19, by: 64 }
            }
        };

        const enemyMap = (enemyId && overrides[enemyId]) || {};
        const fallbackSlots = [
            { ax: 50, ay: 20, bx: 50, by: 12 },
            { ax: 50, ay: 48, bx: 22, by: 44 },
            { ax: 30, ay: 54, bx: 22, by: 68 },
            { ax: 56, ay: 76, bx: 72, by: 82 },
            { ax: 70, ay: 36, bx: 79, by: 28 }
        ];

        const nodes = (parts || []).map((part, idx) => {
            const base = (part && part.key && (enemyMap[part.key] || defaultByKey[part.key])) || fallbackSlots[idx % fallbackSlots.length];
            return {
                idx,
                ax: base.ax,
                ay: base.ay,
                bx: base.bx,
                by: base.by
            };
        });

        // Kollisionsvermeidung damit keine zwei Badges übereinander liegen (besonders auf schmalen Handy-Frames)
        for (let pass = 0; pass < 4; pass++) {
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i];
                    const b = nodes[j];
                    const zoneA = a.bx <= 32 ? 'L' : (a.bx >= 68 ? 'R' : 'C');
                    const zoneB = b.bx <= 32 ? 'L' : (b.bx >= 68 ? 'R' : 'C');
                    const sameZone = zoneA === zoneB;
                    const dx = Math.abs(b.bx - a.bx);
                    const dy = b.by - a.by;
                    if ((sameZone || dx < 28) && Math.abs(dy) < 17) {
                        const pushY = (dy >= 0 ? 1 : -1) * 9;
                        a.by = Math.max(11, Math.min(89, a.by - pushY));
                        b.by = Math.max(11, Math.min(89, b.by + pushY));
                    }
                }
            }
        }
        return nodes;
    },

    renderCombat: function() {
        if (typeof Game === 'undefined' || !Game.state || Game.state.isGameOver) {
            this._isAttacking = false;
            return;
        }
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

    // --- V.A.T.S. 3.0: GROSSES GEGNER-DIORAMA MIT DIREKT ANKLICKBAREN KÖRPERTEILEN ---
    applyVatsStyle: function() {
        if (typeof document === 'undefined' || !document) return;
        if (typeof Game === 'undefined' || !Game.state || Game.state.isGameOver) return;
        const enemy = (Game.state && Game.state.enemy)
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
                turnEl.className = 'text-xs sm:text-sm md:text-base font-mono font-bold text-yellow-300 tracking-wider mt-0.5';
            } else if (isEnemyTurn) {
                turnEl.textContent = '⏳ GEGNER AM ZUG …';
                turnEl.className = 'text-xs sm:text-sm md:text-base font-mono font-bold text-yellow-400 animate-pulse tracking-wider mt-0.5';
            } else {
                turnEl.textContent = '🎯 DEIN ZUG — KÖRPERTEIL DIREKT ANKLICKEN';
                turnEl.className = 'text-xs sm:text-sm md:text-base font-mono font-bold text-[#39ff14] tracking-wider mt-0.5';
            }
        }

        // VERHINDERT ENDLOS-SCHLEIFE
        if (nameEl.dataset.vatsApplied === "true") {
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

        let root = nameEl.closest('[data-vats-root]') || nameEl.closest('.fixed') || nameEl.closest('.absolute');
        if (!root) root = nameEl.parentElement && nameEl.parentElement.parentElement; 
        if(!root) return;

        root.style.backgroundColor = "#020802"; 
        root.style.backgroundImage = "none"; 
        
        root.querySelectorAll('.vats-fx-layer').forEach(e => e.remove());

        root.querySelectorAll('.bg-black').forEach(el => {
            el.classList.remove('bg-black');
            el.style.backgroundColor = "transparent";
        });

        const horizonSpec = (typeof window !== 'undefined' && window.TerrainSystem && typeof Game !== 'undefined' && Game.state)
            ? window.TerrainSystem.getVatsHorizonSpec(Game.state)
            : {
                badge: 'ÖDLAND',
                accent: '#39ff14',
                pathD: 'M0,500 L0,300 L50,300 L50,150 L80,150 L80,220 L150,220 L150,100 L200,100 L200,180 L250,180 L250,50 L300,50 L300,190 L380,190 L380,260 L450,260 L450,80 L520,80 L520,230 L600,230 L600,120 L680,120 L680,270 L750,270 L750,160 L850,160 L850,310 L950,310 L950,200 L1000,200 L1000,500 Z'
            };

        const fxBg = document.createElement('div');
        fxBg.className = "vats-fx-layer absolute inset-0 pointer-events-none flex flex-col justify-end overflow-hidden z-[0]";
        fxBg.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" class="w-full h-full opacity-35">
<rect width="1000" height="500" fill="url(#skylineGlow)" />
<path d="${horizonSpec.pathD}" fill="#041204" stroke="${horizonSpec.accent}" stroke-width="2"/>
<rect x="160" y="150" width="12" height="20" fill="${horizonSpec.accent}" class="animate-pulse" />
<rect x="260" y="100" width="10" height="15" fill="${horizonSpec.accent}" opacity="0.5" />
<rect x="470" y="130" width="15" height="25" fill="#eab308" class="animate-pulse" />
<rect x="700" y="190" width="18" height="12" fill="${horizonSpec.accent}" />
<defs>
<linearGradient id="skylineGlow" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="transparent"/>
<stop offset="100%" stop-color="#0a2a0a" stop-opacity="0.9"/>
</linearGradient>
</defs>
</svg>`;
        root.insertBefore(fxBg, root.firstChild);

        const bossTag = enemy.isBoss ? '<span class="mr-2 px-1.5 py-0.5 text-xs sm:text-sm bg-red-900/80 border border-red-500 text-red-200 rounded">☠️ BOSS</span>' : '';
        const legendTag = enemy.isLegendary ? '<span class="ml-2 text-yellow-400">★</span>' : '';
        const lvlTag = enemy.level ? `<span class="ml-2 px-1.5 py-0.5 text-xs sm:text-sm border border-green-500/80 bg-black/80 text-green-300 rounded">LVL ${enemy.level}</span>` : '';
        nameEl.innerHTML = `${bossTag}<span class="text-[#39ff14] animate-pulse mr-2">TARGET:</span><span class="${enemy.isBoss ? 'text-red-300' : (enemy.isLegendary ? 'text-yellow-300' : 'text-green-200')} font-mono tracking-widest text-shadow-glow">${String(enemy.name || 'GEGNER').toUpperCase()}${legendTag}</span>${lvlTag}`;
        nameEl.className = "text-xl sm:text-2xl md:text-3xl font-bold flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center w-full border-b-2 border-green-500 pb-1 pt-0.5 mb-1 z-[10] relative text-shadow-md";

        // 5b. V.A.T.S. 3.0 GROSSE GEGNER-BÜHNE + WAFFEN-/MOD-LEISTE
        const monsterImgPath = this.monsterArtworkPath(enemy);
        root.querySelectorAll('.vats-monster-frame, #vats-weapon-mods-bar, #vats-debuffs-bar, #vats-boss-telegraph, #vats-terrain-badge').forEach(e => e.remove());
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
                const vats3dOn = typeof window !== 'undefined' && window.World3D && typeof window.World3D.isVats3dEnabled === 'function' && window.World3D.isVats3dEnabled();
                const frame = document.createElement('div');
                frame.className = `vats-monster-frame relative mx-auto mb-1 w-full max-w-[min(86vw,340px)] sm:max-w-[360px] md:max-w-[420px] aspect-square bg-[#020c02]/70 border border-green-600/60 rounded overflow-hidden z-[10] flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(57,255,20,0.14)]`;
                frame.innerHTML = `
<svg viewBox="0 0 160 160" aria-hidden="true" class="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-25">
<circle cx="80" cy="80" r="68" fill="none" stroke="#39ff14" stroke-width="0.7" stroke-dasharray="4 3"/>
<circle cx="80" cy="80" r="42" fill="none" stroke="#39ff14" stroke-width="0.5"/>
<line x1="8" y1="80" x2="152" y2="80" stroke="#39ff14" stroke-width="0.45" stroke-opacity="0.45"/>
<line x1="80" y1="8" x2="80" y2="152" stroke="#39ff14" stroke-width="0.45" stroke-opacity="0.45"/>
</svg>
<div class="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-85"></div>
<div class="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-85"></div>
<div class="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-85"></div>
<div class="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-85"></div>
<div class="vats-scope-scan z-20" aria-hidden="true"></div>
<img id="enemy-img" src="${monsterImgPath}" alt="${enemy.name}" class="${vats3dOn ? 'opacity-0 ' : ''}w-full h-full object-contain transition-transform duration-150 artwork-soft relative z-10 p-2" onerror="const f=this.closest('.vats-monster-frame');if(f){f.remove();if(typeof UI!=='undefined'&&UI.renderVatsTargets)UI.renderVatsTargets(null);}">
<div id="vats-status-overlay" class="absolute inset-0 z-20 pointer-events-none"></div>
<div id="vats-reticle-overlay" class="absolute inset-0 z-30 pointer-events-none"></div>
<div id="vats-vfx-layer" class="absolute inset-0 z-40 pointer-events-none overflow-hidden"></div>
<button type="button" id="btn-vats-duel-cam" class="${vats3dOn ? '' : 'hidden '}absolute bottom-2 right-2 z-[45] px-2 py-0.5 text-[10px] font-mono font-bold bg-black/85 border border-cyan-400/80 text-cyan-200 rounded hover:border-yellow-400 hover:text-yellow-300 shadow-[0_0_8px_rgba(34,211,238,0.3)]" title="Kamera zwischen 3D-Duell und V.A.T.S.-Fokus umschalten">🎥 DUELL</button>`;
                appendScanner(frame);
                const camBtn = frame.querySelector('#btn-vats-duel-cam');
                if (camBtn) {
                    camBtn.onclick = (e) => {
                        e.stopPropagation();
                        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.toggleVatsCameraMode === 'function') {
                            window.World3D.toggleVatsCameraMode();
                        }
                    };
                }
                if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.ensureReadyForVats === 'function') {
                    window.World3D.ensureReadyForVats(enemy);
                }
            }

            const terrainBar = document.createElement('div');
            terrainBar.id = 'vats-terrain-badge';
            terrainBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1.5 z-[10] relative';
            const highGroundOn = Boolean(horizonSpec.elev && horizonSpec.elev.isHighGround);
            const coverInfo = (typeof Combat !== 'undefined' && Combat.playerCover)
                || ((typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getCombatCover === 'function' && typeof Game !== 'undefined' && Game.state)
                    ? window.TerrainSystem.getCombatCover(Game.state)
                    : null);
            const coverTag = (coverInfo && coverInfo.coverPct > 0)
                ? `<span class="px-2 py-0.5 text-[11px] sm:text-xs font-mono border border-cyan-400/80 bg-cyan-950/55 text-cyan-200 font-bold rounded">${coverInfo.icon} ${coverInfo.label}</span>`
                : '';
            terrainBar.innerHTML = `<span class="px-2 py-0.5 text-[11px] sm:text-xs font-mono border rounded ${highGroundOn ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300 font-bold' : 'border-green-700/80 bg-black/80 text-green-300'}">${horizonSpec.badge}</span>${coverTag}`;
            appendInfo(terrainBar);

            const modsBar = document.createElement('div');
            modsBar.id = 'vats-weapon-mods-bar';
            modsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1.5 z-[10] relative';
            appendInfo(modsBar);

            const debuffsBar = document.createElement('div');
            debuffsBar.id = 'vats-debuffs-bar';
            debuffsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1.5 z-[10] relative empty:hidden';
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
                parent.className = "vats-hp-wrap w-[90%] mx-auto max-w-sm bg-[#001000]/85 border-2 border-green-500 h-7 relative z-[10] overflow-hidden mb-1 shadow-[0_0_15px_rgba(0,255,0,0.12)]";
                
                parent.querySelectorAll('.vats-hp-overlay').forEach(e => e.remove());
                
                parent.insertAdjacentHTML('beforeend', `
<div class="vats-hp-overlay absolute inset-0 flex justify-center items-center pointer-events-none z-30">
<span class="vats-hp-num font-bold text-[#39ff14] text-base sm:text-lg tracking-widest" style="text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;">${currentHp} / ${enemy.maxHp} TP
</span>
</div>
<div class="vats-hp-overlay absolute inset-0 flex justify-between pointer-events-none opacity-50 z-20">
<div class="h-full w-[2px] bg-black ml-[25%]"></div>
<div class="h-full w-[2px] bg-black ml-[25%]"></div>
<div class="h-full w-[2px] bg-black ml-[25%]"></div>
</div>`);
            }
        }

        // 7. V.A.T.S. 3.0 HOTSPOTS AUF DEM GEGNER + TELEMETRIE-INSPEKTOR
        this.renderVatsTargets(root, enemy);
        this.updateVatsStatusBars(enemy);
        this.syncCombatLogVisibility();
        this.syncVatsInfoDrawer();
    },

    syncVatsInfoDrawer: function() {
        if (typeof document === 'undefined' || !document) return;
        const root = document.querySelector('[data-vats-root="1"]');
        const btn = document.getElementById('btn-vats-info-toggle');
        const isOpen = Boolean(this._vatsInfoOpen);
        if (root) {
            root.classList.toggle('vats-info-collapsed', !isOpen);
        }
        if (btn) {
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            btn.textContent = isOpen ? 'ⓘ WENIGER' : 'ⓘ';
            btn.classList.toggle('border-[#39ff14]', isOpen);
            btn.classList.toggle('text-[#39ff14]', isOpen);
            btn.classList.toggle('bg-green-950/75', isOpen);
        }
    },

    toggleVatsInfo: function(force) {
        this._vatsInfoOpen = (typeof force === 'boolean') ? force : !Boolean(this._vatsInfoOpen);
        this.syncVatsInfoDrawer();
    },

    syncCombatLogVisibility: function() {
        if (typeof document === 'undefined' || !document) return;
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
            btn.classList.toggle('border-green-600', !isOpen);
            btn.classList.toggle('text-green-300', !isOpen);
        }
    },

    toggleCombatLog: function(force) {
        const defaultOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
        const current = (typeof this._combatLogOpen === 'boolean') ? this._combatLogOpen : defaultOpen;
        this._combatLogOpen = (typeof force === 'boolean') ? force : !current;
        this.syncCombatLogVisibility();
    },

    updateVatsStatusBars: function(enemy) {
        if (typeof document === 'undefined' || !document) return;
        if (typeof Game === 'undefined' || !Game.state || Game.state.isGameOver) return;
        const modsBar = document.getElementById('vats-weapon-mods-bar');
        if (typeof this.syncVatsInfoDrawer === 'function') this.syncVatsInfoDrawer();
        const compactSummary = document.getElementById('vats-compact-summary');
        const advBtn = document.getElementById('btn-vats-advance');
        const curDist = (typeof Combat !== 'undefined') ? Math.max(1, Number(Combat.distance || 1)) : 1;
        if (advBtn) {
            const turnLocked = typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player');
            advBtn.classList.toggle('hidden', curDist <= 1);
            advBtn.disabled = Boolean(turnLocked);
        }
        if (compactSummary && typeof Combat !== 'undefined' && Combat.getSafeWeapon) {
            const wpn = Combat.getSafeWeapon() || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
            const wName = (wpn.props && wpn.props.name) || wpn.name || wpn.id;
            const wStats = typeof Combat.getWeaponStats === 'function' ? Combat.getWeaponStats(wpn) : null;
            let ammoTxt = '';
            if (wStats && wStats.ammoType && String(wpn.id || '').toLowerCase() !== 'alien_blaster') {
                const inv = Array.isArray(Game?.state?.inventory) ? Game.state.inventory : [];
                const ammoLeft = inv.filter(i => i && i.id === wStats.ammoType).reduce((s, i) => s + (Number(i.count) || 0), 0);
                ammoTxt = `<span class="px-1.5 py-0.5 border ${ammoLeft <= (wStats.ammoCost || 1) * 2 ? 'border-red-500 text-red-200' : 'border-green-700 text-green-200'} bg-black/80 rounded-sm">🔸 ${ammoLeft}</span>`;
            } else if (String(wpn.id || '').toLowerCase() === 'alien_blaster') {
                ammoTxt = `<span class="px-1.5 py-0.5 border border-cyan-500/80 text-cyan-200 bg-black/80 rounded-sm">∞</span>`;
            }
            const distTag = curDist > 1
                ? `<span class="px-1.5 py-0.5 border border-cyan-400/80 text-cyan-200 bg-cyan-950/60 font-bold rounded-sm">📏 ${curDist} FELDER</span>`
                : `<span class="px-1.5 py-0.5 border border-green-700 text-green-300 bg-black/80 rounded-sm">⚔️ NAH (1)</span>`;
            compactSummary.innerHTML = `<span class="font-bold text-[#39ff14] truncate max-w-[130px] sm:max-w-[200px]">${wName}</span>${ammoTxt}${distTag}`;
        }
        if (modsBar && typeof Combat !== 'undefined' && Combat.getSafeWeapon) {
            const wpn = Combat.getSafeWeapon() || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
            const wName = (wpn.props && wpn.props.name) || wpn.name || wpn.id;
            const badges = (window.VatsSystem && window.VatsSystem.getWeaponBadges(wpn)) || [];
            const synBadge = (wpn.props && wpn.props.modSynergy)
                ? `<span class="vats-chip-badge border border-cyan-400/80 text-cyan-200 bg-cyan-950/45 px-2 py-0.5 font-mono">★ ${wpn.props.modSynergy}</span>`
                : '';
            const mastery = (window.BestiaryMastery && enemy) ? window.BestiaryMastery.getBonus(enemy, Game.state) : null;
            const masteryBadge = (mastery && mastery.tier)
                ? `<span class="vats-chip-badge border border-cyan-400/80 text-cyan-200 bg-cyan-950/50 px-2 py-0.5 font-mono">🏆 ${mastery.tier} (+${mastery.dmgPct}% DMG)</span>`
                : '';
            const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') ? window.CompanionSystem.getActive(Game.state) : null;
            const compLoy = comp ? window.CompanionSystem.getLoyaltyInfo(comp.id, Game.state) : null;
            const compBadge = comp
                ? `<span class="vats-chip-badge border border-green-500 text-green-200 bg-black/85 px-2 py-0.5 font-mono">${comp.icon} ${comp.name.split(' ')[0]} St.${compLoy ? compLoy.level : 1}</span>`
                : '';
            let ammoBadge = '';
            if (typeof Combat.getWeaponStats === 'function') {
                const wStats = Combat.getWeaponStats(wpn);
                if (wStats && wStats.ammoType && String(wpn.id || '').toLowerCase() !== 'alien_blaster') {
                    const inv = Array.isArray(Game?.state?.inventory) ? Game.state.inventory : [];
                    const ammoLeft = inv.filter(i => i && i.id === wStats.ammoType).reduce((s, i) => s + (Number(i.count) || 0), 0);
                    const low = ammoLeft <= (wStats.ammoCost || 1) * 2;
                    ammoBadge = `<span class="vats-chip-badge border ${low ? 'border-red-500 text-red-200 bg-red-950/55' : 'border-green-600 text-green-200 bg-black/85'} px-2 py-0.5 font-mono">🔸 ${ammoLeft} (-${wStats.ammoCost || 1})</span>`;
                } else if (String(wpn.id || '').toLowerCase() === 'alien_blaster') {
                    ammoBadge = `<span class="vats-chip-badge border border-cyan-400/80 text-cyan-200 bg-cyan-950/40 px-2 py-0.5 font-mono">∞ ENERGIE</span>`;
                }
            }
            modsBar.innerHTML = `<span class="vats-chip-badge border border-green-500 bg-black/90 text-[#39ff14] px-2 py-0.5 font-bold truncate max-w-[200px]">${wName}</span>` +
                ammoBadge +
                (() => {
                    const rm = (window.VatsSystem && typeof window.VatsSystem.getRangeModifiers === 'function')
                        ? window.VatsSystem.getRangeModifiers(wpn, curDist)
                        : null;
                    if (!rm || !rm.tag) return '';
                    const cls = rm.status === 'optimal'
                        ? 'border-[#39ff14]/80 text-[#39ff14] bg-green-950/50'
                        : (rm.status === 'far' || rm.status === 'close' ? 'border-yellow-500/80 text-yellow-200 bg-yellow-950/45' : 'border-green-700 text-green-200 bg-black/85');
                    return `<span class="vats-chip-badge border ${cls} px-2 py-0.5 font-mono">${rm.tag}</span>`;
                })() +
                badges.map(b => `<span title="${b.desc || ''}" class="vats-chip-badge border ${b.desc ? 'border-yellow-500/80 text-yellow-200 bg-yellow-950/40' : 'border-green-700 text-green-200 bg-black/85'} px-2 py-0.5 font-mono">${b.badge}</span>`).join('') +
                synBadge + masteryBadge + compBadge;
        }
        const debuffsBar = document.getElementById('vats-debuffs-bar');
        if (debuffsBar && enemy) {
            const d = enemy._vatsDebuffs || {};
            const tags = [];
            if (d.hitPenalty > 0) tags.push(`<span class="vats-chip-badge border border-yellow-500 bg-black/85 text-yellow-200 px-2 py-0.5">👁️ FEIND-TREFFER -${d.hitPenalty}%</span>`);
            if (d.dmgMult && d.dmgMult < 1) tags.push(`<span class="vats-chip-badge border border-yellow-500 bg-black/85 text-yellow-200 px-2 py-0.5">💥 FEIND-DMG ${Math.round(d.dmgMult * 100)}%</span>`);
            if (d.bleedTurns > 0) tags.push(`<span class="vats-chip-badge border border-red-500 bg-red-950/55 text-red-200 px-2 py-0.5">🩸 BLUTET (-${d.bleedDmg} TP ×${d.bleedTurns})</span>`);
            if ((d.burnTurns || 0) > 0) tags.push(`<span class="vats-chip-badge border border-orange-500 bg-orange-950/55 text-orange-200 px-2 py-0.5">🔥 BRENNT (-${d.burnDmg} TP ×${d.burnTurns})</span>`);
            if ((d.stunnedTurns || 0) > 0) tags.push(`<span class="vats-chip-badge border border-cyan-400 bg-cyan-950/55 text-cyan-200 px-2 py-0.5">⚡ BETÄUBT</span>`);
            if ((d.enemyCoverTurns || 0) > 0) tags.push(`<span class="vats-chip-badge border border-amber-400 bg-amber-950/55 text-amber-200 px-2 py-0.5">🛡️ GEGNER IN DECKUNG (-12%)</span>`);
            if (d.guaranteedFlee) tags.push(`<span class="vats-chip-badge border border-green-400 bg-black/85 text-[#39ff14] px-2 py-0.5">💨 FLUCHT 100%</span>`);
            if (d.stealthCrit) tags.push(`<span class="vats-chip-badge border border-cyan-400 bg-black/85 text-cyan-200 px-2 py-0.5">👻 +25% KRIT</span>`);
            debuffsBar.innerHTML = tags.join('');
        }
        const telegraphBar = document.getElementById('vats-boss-telegraph');
        if (typeof Combat !== 'undefined' && Combat.bodyParts && window.BossTelegraph && typeof window.BossTelegraph.syncChargeWeakPart === 'function') {
            window.BossTelegraph.syncChargeWeakPart(enemy, Combat.bodyParts);
            if (Number.isInteger(Combat.selectedPart)) {
                Combat.selectedPart = Math.max(0, Math.min(Combat.bodyParts.length - 1, Combat.selectedPart));
            }
        }
        if (telegraphBar) {
            const tg = enemy && enemy._bossTelegraph;
            if (tg) {
                const phaseTag = enemy.isBoss ? ` · PHASE ${tg.phase || enemy._bossPhase || 1}/3` : '';
                const aoeTag = tg.isAoe ? `<span class="ml-1.5 px-1.5 py-0.5 bg-red-800/90 border border-amber-400 text-amber-200 text-xs font-bold">AoE-WARNZONE</span>` : '';
                const evadeDisabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
                const evadeBtn = `<button type="button" id="btn-combat-evade" ${evadeDisabled} onclick="if(typeof Combat!=='undefined') Combat.evadeTelegraph()" class="px-2.5 py-1 text-xs sm:text-sm font-mono font-bold border-2 border-cyan-400 bg-cyan-950/85 text-cyan-200 hover:bg-cyan-900 shrink-0 rounded-sm">💨 AUSWEICHEN (-75%)</button>`;
                telegraphBar.innerHTML = `<div class="border-2 border-red-500 bg-red-950/85 px-2.5 py-1.5 text-xs sm:text-sm md:text-base font-mono text-amber-200 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.4)] flex flex-wrap items-center justify-between gap-2">
<div class="min-w-0 flex-1">
<div class="font-bold text-red-200">⚠️ ${tg.icon} ${tg.isAoe && tg.aoeLabel ? tg.aoeLabel : tg.title} (${tg.mult}× DMG!)${phaseTag}${aoeTag}</div>
<div class="text-xs sm:text-sm text-cyan-200">🛡️ ${tg.counterHint}</div>
</div>${evadeBtn}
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
                if ((d.stunnedTurns || 0) > 0) chips.push('<span class="px-1.5 py-0.5 bg-cyan-950/90 border border-cyan-400 text-cyan-200 text-xs font-mono">⚡ EMP/KRYO</span>');
                if ((d.bleedTurns || 0) > 0) chips.push('<span class="px-1.5 py-0.5 bg-red-950/90 border border-red-500 text-red-200 text-xs font-mono">🩸 BLUTET</span>');
                if (lowHp) chips.push('<span class="px-1.5 py-0.5 bg-red-900/90 border border-yellow-400 text-yellow-200 text-xs font-mono animate-pulse">☠ KRITISCH</span>');
                statusOverlay.innerHTML = chips.length
                    ? `<div class="absolute top-1.5 left-1.5 right-1.5 flex flex-wrap justify-center gap-1">${chips.join('')}</div>`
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
                    badgeEl.className = 'text-red-400 font-bold blink-red';
                } else if (rads >= 150) {
                    badgeEl.textContent = 'VERSTRAHLT';
                    badgeEl.className = 'text-yellow-300 font-bold animate-pulse';
                } else if (hpPct <= 0.65) {
                    badgeEl.textContent = 'VERLETZT';
                    badgeEl.className = 'text-yellow-300 font-bold';
                } else {
                    badgeEl.textContent = 'DANGER';
                    badgeEl.className = 'text-red-400 font-bold blink-red';
                }
            }
        }
        const tacBar = document.getElementById('vats-tactical-bar');
        if (tacBar && Game && Game.state && Array.isArray(Game.state.inventory)) {
            const tacticalIds = [
                { id: 'frag_grenade', icon: '💣', label: 'SPLITTER', cls: 'border-yellow-500 text-yellow-300' },
                { id: 'emp_grenade', icon: '⚡', label: 'EMP', cls: 'border-cyan-400 text-cyan-200' },
                { id: 'flash_grenade', icon: '💥', label: 'BLITZ', cls: 'border-yellow-400 text-yellow-200' },
                { id: 'stimpack', icon: '💉', label: 'STIMPAK', cls: 'border-green-400 text-[#39ff14]' },
                { id: 'super_stimpack', icon: '💉+', label: 'SUPER-STIM', cls: 'border-emerald-300 text-emerald-200' },
                { id: 'radaway', icon: '☢️', label: 'RADAWAY', cls: 'border-amber-400 text-amber-200' },
                { id: 'stealth_boy', icon: '👻', label: 'STEALTH', cls: 'border-cyan-400 text-cyan-200' },
                { id: 'jet', icon: '💊', label: 'JET', cls: 'border-pink-400 text-pink-200' },
                { id: 'buffout', icon: '💪', label: 'BUFFOUT', cls: 'border-pink-400 text-pink-200' }
            ];
            const disabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
            const btns = [];
            if (window.SpecialAmmo && typeof Combat !== 'undefined' && Combat.getSafeWeapon && Combat.getWeaponStats) {
                const cWpn = Combat.getSafeWeapon();
                const cStats = cWpn ? Combat.getWeaponStats(cWpn) : null;
                if (cStats && cStats.ammoType) {
                    const activeSa = window.SpecialAmmo.getActive(Game.state);
                    const availSa = ['ap', 'emp', 'incendiary'].filter(k => window.SpecialAmmo.getCount(Game.state, k) > 0);
                    if (availSa.length > 0) {
                        btns.push(`<button type="button" data-special-ammo="" ${disabled} onclick="Combat.setSpecialAmmo(null)" class="vats-tac-btn border ${!activeSa ? 'border-[#39ff14] text-[#39ff14] bg-green-950/70 font-bold' : 'border-green-800 text-green-400 bg-black/90'} shrink-0">STD</button>`);
                        for (const k of availSa) {
                            const sp = window.SpecialAmmo.TYPES[k];
                            const cnt = window.SpecialAmmo.getCount(Game.state, k);
                            const on = activeSa === k;
                            btns.push(`<button type="button" data-special-ammo="${k}" ${disabled} onclick="Combat.setSpecialAmmo('${k}')" title="${sp.name}: ${sp.desc}" class="vats-tac-btn border-2 ${on ? 'border-amber-300 text-amber-200 bg-amber-950/70 font-bold' : 'border-amber-700/70 text-amber-300 bg-black/90'} shrink-0">${sp.icon} ${sp.shortLabel} (${cnt})</button>`);
                        }
                    }
                }
            }
            for (const t of tacticalIds) {
                const count = Game.state.inventory.filter(i => i && i.id === t.id).reduce((s, i) => s + (Number(i.count) || 0), 0);
                if (count <= 0) continue;
                const itemDef = Game.items && Game.items[t.id];
                const gp = (itemDef && itemDef.type === 'grenade' && window.VatsSystem && typeof window.VatsSystem.getGrenadePreview === 'function')
                    ? window.VatsSystem.getGrenadePreview(itemDef, curDist, enemy)
                    : null;
                const tip = gp ? `${t.label} (${count}) · ~${gp.dmg} DMG + ${gp.splashDmg} AoE` : `${t.label} (${count})`;
                btns.push(`<button type="button" data-tactical-item="${t.id}" ${disabled} onclick="Combat.useCombatItem('${t.id}')" title="${tip}" aria-label="${tip}" class="vats-tac-btn border-2 ${t.cls} bg-black/90 hover:bg-green-950/80 transition-colors shrink-0"><span class="vats-tac-icon" aria-hidden="true">${t.icon}</span><span class="vats-tac-label">${t.label}</span><span class="vats-tac-count">(${count})</span></button>`);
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
                    return `<button type="button" ${disabled} onclick="window.CompanionSystem.setStance('${st.id}'); if(typeof Combat!=='undefined') Combat.render();" title="${st.desc}" class="vats-stance-btn px-2.5 py-0.5 text-xs sm:text-sm font-mono border ${on ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200 font-bold' : 'border-green-700 bg-black/85 text-green-300 hover:border-green-400'}">${st.icon} ${st.label}</button>`;
                }).join('');
                stanceBar.innerHTML = `<span class="text-xs sm:text-sm font-mono text-green-300 font-bold">${activeComp.icon} ${activeComp.name.split(' ')[0]}:</span>${stanceBtns}`;
            } else {
                stanceBar.innerHTML = '';
            }
        }
    },

    focusVatsPart: function(index) {
        if (typeof document === 'undefined' || !document) return;
        if (typeof Combat === 'undefined' || !Combat.bodyParts || !Combat.bodyParts.length) return;
        const idx = Math.max(0, Math.min(Combat.bodyParts.length - 1, Number(index) || 0));
        Combat.selectedPart = idx;
        if (typeof UI !== 'undefined') UI._combatFocusEl = null;
        document.querySelectorAll('.key-focus').forEach(el => el.classList.remove('key-focus'));
        document.querySelectorAll('#vats-reticle-overlay [data-vats-node]').forEach(n => {
            const on = Number(n.getAttribute('data-vats-node')) === idx;
            n.classList.toggle('vats-node-selected', on);
            n.classList.toggle('border-yellow-400', on);
            n.classList.toggle('text-yellow-300', on);
        });
        document.querySelectorAll('#vats-reticle-overlay [data-vats-anchor]').forEach(a => {
            const on = Number(a.getAttribute('data-vats-anchor')) === idx;
            a.classList.toggle('vats-anchor-selected', on);
        });
        document.querySelectorAll('#vats-targets-container [data-vats-chip]').forEach(c => {
            const on = Number(c.getAttribute('data-vats-chip')) === idx;
            c.classList.toggle('vats-chip-selected', on);
        });
        const nowMs = Date.now();
        if (this._vatsLockIdx !== idx && (!this._vatsLockAt || nowMs - this._vatsLockAt > 85)) {
            this._vatsLockIdx = idx;
            this._vatsLockAt = nowMs;
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('vats_lock');
            }
        }
        this.updateVatsTargetInspector();
        const focusedPart = Combat.bodyParts[idx];
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setVatsPartFocus === 'function') {
            window.World3D.setVatsPartFocus(focusedPart ? focusedPart.key : 'torso');
        }
    },

    updateVats3dAnchors: function(anchors) {
        if (typeof document === 'undefined' || !document || !Array.isArray(anchors)) return;
        const reticle = document.getElementById('vats-reticle-overlay');
        if (!reticle) return;
        for (const a of anchors) {
            if (!a || !Number.isFinite(a.ax) || !Number.isFinite(a.ay)) continue;
            const line = reticle.querySelector(`[data-vats-line="${a.idx}"]`);
            if (line) {
                line.setAttribute('x1', String(a.ax));
                line.setAttribute('y1', String(a.ay));
            }
            const dot = reticle.querySelector(`[data-vats-anchor="${a.idx}"]`);
            if (dot) {
                dot.setAttribute('cx', String(a.ax));
                dot.setAttribute('cy', String(a.ay));
            }
        }
    },

    _estimateVatsPartPreview: function(partIndex, enemyArg) {
        if (typeof Combat === 'undefined') return null;
        const parts = (Combat.bodyParts && Combat.bodyParts.length) ? Combat.bodyParts : [{ key: 'torso', dmgMod: 1, armor: 0 }];
        const idx = Math.max(0, Math.min(parts.length - 1, Number(partIndex) || 0));
        const part = parts[idx];
        const enemy = enemyArg || (typeof Game !== 'undefined' && Game.state && Game.state.enemy) || Combat.enemy;
        const wpn = (typeof Combat.getSafeWeapon === 'function' ? Combat.getSafeWeapon() : null) || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        const wStats = (typeof Combat.getWeaponStats === 'function' ? Combat.getWeaponStats(wpn) : null) || { dmg: 2, ammoCost: 0 };
        const wCls = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn) : { isRanged: true };
        let base = Number(wStats.dmg) || 2;
        if (typeof Game !== 'undefined' && Game.state) {
            if (!wCls.isRanged || wpn.id === 'rifle_butt') {
                const str = typeof Game.getStat === 'function' ? (Game.getStat('STR') || 5) : 5;
                base += Math.floor(str / 2);
                const sluggerLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('slugger') : 0;
                if (sluggerLvl > 0) base = Math.floor(base * (1 + sluggerLvl * 0.10));
            } else {
                const gunLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('gunslinger') : 0;
                if (gunLvl > 0) base = Math.floor(base * (1 + gunLvl * 0.10));
            }
        }
        const pMod = window.VatsSystem
            ? window.VatsSystem.getPartModifiers(wpn, part, enemy)
            : { critBonus: 0, effectiveArmor: 0, dmgMultExtra: 1, vsRobotMult: 1, armorPierce: 0, followUpChance: 0, bleedOnHit: false };
        const zoneMult = Number(part.dmgMod || 1);
        const rangeMod = (wCls.isRanged && window.VatsSystem && typeof window.VatsSystem.getRangeModifiers === 'function')
            ? window.VatsSystem.getRangeModifiers(wpn, Math.max(1, Number(Combat.distance || 1)))
            : { dmgMult: 1 };
        let mult = zoneMult * (1 - (pMod.effectiveArmor || 0)) * (pMod.dmgMultExtra || 1) * (pMod.vsRobotMult || 1) * (rangeMod.dmgMult || 1);
        if (part.key === 'head' && typeof Game !== 'undefined' && typeof Game.getPerkLevel === 'function') {
            const sniperLvl = Game.getPerkLevel('sniper');
            if (sniperLvl > 0) mult *= (1 + sniperLvl * 0.10);
        }
        const mastery = (typeof Game !== 'undefined' && Game.state && window.BestiaryMastery && enemy)
            ? window.BestiaryMastery.getBonus(enemy, Game.state) : null;
        if (mastery && mastery.dmgMult > 1) mult *= mastery.dmgMult;
        const isNightCombat = (typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.isNight === 'function' && window.WorldWeather.isNight(Game.state))
            || Boolean(enemy && enemy.isNocturnal);
        const nightStalkerLvl = (typeof Game !== 'undefined' && typeof Game.getPerkLevel === 'function') ? Game.getPerkLevel('night_stalker') : 0;
        if (nightStalkerLvl > 0 && isNightCombat) mult *= (1 + nightStalkerLvl * 0.10);
        const estMin = Math.max(1, Math.floor(base * mult * 0.90));
        const estMax = Math.max(estMin, Math.floor(base * mult * 1.10));
        const critMin = Math.max(2, Math.floor(base * mult * 2 * 0.90));
        const critMax = Math.max(critMin, Math.floor(base * mult * 2 * 1.10));
        const stealthCrit = (enemy && enemy._vatsDebuffs && enemy._vatsDebuffs.stealthCrit) ? 25 : 0;
        const nightCrit = (nightStalkerLvl > 0 && isNightCombat) ? (nightStalkerLvl * 4) : 0;
        const critChance = Math.min(95, Math.max(0, Math.round(
            ((Game?.state?.critChance) || 5)
            + ((wpn.props && wpn.props.critBonus) || 0)
            + ((wpn.props && wpn.props.upgradeCritBonus) || 0)
            + (pMod.critBonus || 0)
            + (mastery ? mastery.critBonus : 0)
            + stealthCrit
            + nightCrit
        )));
        return {
            baseDmg: base,
            zoneMult: Math.round(zoneMult * 100) / 100,
            effMult: Math.round(mult * 100) / 100,
            min: estMin,
            max: estMax,
            avg: Math.round((estMin + estMax) / 2),
            critMin,
            critMax,
            critChance,
            ammoCost: Number(wStats.ammoCost) || 0,
            armorPct: Math.round((part.armor || 0) * 100),
            effArmorPct: Math.round((pMod.effectiveArmor || 0) * 100),
            armorPierce: Number(pMod.armorPierce) || 0,
            followUpChance: Math.round((pMod.followUpChance || 0) * 100),
            bleedOnHit: Boolean(pMod.bleedOnHit),
            vsRobotMult: Number(pMod.vsRobotMult || 1)
        };
    },

    updateVatsTargetInspector: function(enemyArg) {
        if (typeof document === 'undefined' || !document) return;
        const container = document.getElementById('vats-targets-container');
        if (!container || typeof Combat === 'undefined' || !Combat.bodyParts || !Combat.bodyParts.length) return;
        const inspector = container.querySelector('[data-vats-inspector="1"]');
        if (!inspector) return;

        const enemy = enemyArg
            || (typeof Game !== 'undefined' && Game.state && Game.state.enemy)
            || Combat.enemy;
        const wpn = (typeof Combat.getSafeWeapon === 'function' ? Combat.getSafeWeapon() : null) || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        const turnLocked = Boolean(Combat.ended || Combat.turn !== 'player' || !enemy || enemy.hp <= 0);
        const selIdx = Math.max(0, Math.min(Combat.bodyParts.length - 1, Number.isInteger(Combat.selectedPart) ? Combat.selectedPart : 0));
        const part = Combat.bodyParts[selIdx];
        const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(selIdx) : 0;
        const pMod = window.VatsSystem ? window.VatsSystem.getPartModifiers(wpn, part, enemy) : { effectiveDmgMult: part.dmgMod || 1, effectiveArmor: part.armor || 0, armorPierce: 0 };
        const preview = this._estimateVatsPartPreview(selIdx, enemy);
        const isCrippled = Boolean(enemy && enemy._vatsDebuffs && Array.isArray(enemy._vatsDebuffs.crippledParts) && enemy._vatsDebuffs.crippledParts.includes(part.key));
        const isCounterPart = Boolean(enemy && enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isPartCounter(enemy._bossTelegraph, part.key));

        const textColor = chance > 65 ? 'text-[#39ff14]' : (chance > 35 ? 'text-yellow-300' : 'text-red-400');
        const barColor = chance > 65 ? 'bg-[#39ff14]' : (chance > 35 ? 'bg-yellow-400' : 'bg-red-500');
        const armorPct = preview ? preview.armorPct : Math.round((part.armor || 0) * 100);
        const effArmorPct = preview ? preview.effArmorPct : Math.round((pMod.effectiveArmor || 0) * 100);
        let armorNote = '';
        if (armorPct > 0) {
            armorNote = (pMod.armorPierce > 0 && effArmorPct < armorPct)
                ? `<span class="text-cyan-300 font-bold">🛡️ PANZER ${armorPct}%→${effArmorPct}% (AP)</span>`
                : `<span class="text-amber-300 font-bold">🛡️ PANZER -${effArmorPct}%</span>`;
        }
        const dmgEstTxt = preview
            ? (preview.min === preview.max ? `~${preview.min} DMG` : `~${preview.min}–${preview.max} DMG`)
            : `${pMod.effectiveDmgMult}× DMG`;
        const critDmgTxt = preview
            ? (preview.critMin === preview.critMax ? `~${preview.critMin}` : `~${preview.critMin}–${preview.critMax}`)
            : '';
        const critEstTxt = preview ? `${preview.critChance}% KRIT (2×${critDmgTxt ? ` = ${critDmgTxt}` : ''})` : '';
        const multTxt = preview ? `${preview.effMult}×` : `${pMod.effectiveDmgMult}×`;
        const multTone = (preview ? preview.effMult : pMod.effectiveDmgMult) >= 1.4
            ? 'text-yellow-300'
            : ((preview ? preview.effMult : pMod.effectiveDmgMult) < 0.9 ? 'text-amber-300' : 'text-[#39ff14]');
        const formulaBits = preview
            ? `Basis ${preview.baseDmg} × Zone ${preview.zoneMult}×${preview.vsRobotMult > 1 ? ` × Robo ${preview.vsRobotMult}×` : ''}${preview.ammoCost > 1 ? ` · ${preview.ammoCost}× Mun/Schuss` : ''}`
            : '';
        const bonusBadges = [
            preview && preview.followUpChance > 0 ? `<span class="text-cyan-300 whitespace-nowrap">⚡ ${preview.followUpChance}% Doppeltreffer</span>` : '',
            preview && preview.bleedOnHit ? '<span class="text-red-300 whitespace-nowrap">🩸 Blutung</span>' : ''
        ].filter(Boolean).join('');

        inspector.innerHTML = `
<div class="flex items-center justify-between gap-2 border-b border-green-700/80 pb-1 sm:pb-1.5">
<div class="flex items-center gap-1.5 min-w-0">
<button type="button" ${turnLocked ? 'disabled' : ''} onclick="Combat.moveSelection(-1)" class="vats-cycle-btn px-2 py-0.5 border border-green-600 text-green-200 hover:border-[#39ff14] rounded font-bold" aria-label="Vorheriges Körperteil">◀</button>
<div class="min-w-0">
<div class="hidden sm:block text-xs font-mono text-green-300 uppercase tracking-wider">ZIEL-TELEMETRIE</div>
<div class="text-base sm:text-xl font-bold text-[#39ff14] uppercase tracking-wider truncate leading-tight">${part.name}</div>
</div>
</div>
<div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
<div class="font-mono font-bold ${textColor} text-xl sm:text-3xl leading-none">${chance}%</div>
<button type="button" ${turnLocked ? 'disabled' : ''} onclick="Combat.moveSelection(1)" class="vats-cycle-btn px-2 py-0.5 border border-green-600 text-green-200 hover:border-[#39ff14] rounded font-bold" aria-label="Nächstes Körperteil">▶</button>
</div>
</div>
<div class="w-full h-1.5 sm:h-2 bg-green-950/90 border border-green-700/80 rounded-sm overflow-hidden my-1 sm:my-1.5">
<div class="h-full ${barColor} transition-all duration-200" style="width: ${chance}%"></div>
</div>
<div class="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-0.5 text-xs sm:text-base font-mono text-green-200 min-h-[1.6rem]">
<span class="${multTone} font-bold whitespace-nowrap">💥 ${multTxt} (${dmgEstTxt})</span>${critEstTxt ? `<span class="text-cyan-300 font-bold whitespace-nowrap">✦ ${critEstTxt}</span>` : ''}
                ${armorNote}
                ${bonusBadges}
                ${isCounterPart ? '<span class="border border-cyan-400 bg-cyan-950/80 text-cyan-200 px-1.5 py-0.5 text-xs sm:text-sm font-bold animate-pulse whitespace-nowrap">🛡️ KONTER! +15% DMG</span>' : ''}
                ${isCrippled ? '<span class="border border-yellow-400 bg-yellow-950/60 text-yellow-200 px-1.5 py-0.5 text-xs sm:text-sm font-bold whitespace-nowrap">GETROFFEN</span>' : ''}
</div>${formulaBits ? `<div class="text-[11px] sm:text-xs font-mono text-green-300/90 mt-0.5 truncate">${formulaBits}</div>` : ''}
<div class="text-xs sm:text-sm font-mono text-green-300 mt-0.5 min-h-[1.25rem] truncate">${part.tag ? part.tag : '\u00a0'}</div>${(() => {
                const curDist = Math.max(1, Number(Combat.distance || 1));
                const wCls = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn) : { isRanged: true };
                if (curDist > 1 && (!wCls.isRanged || wpn.id === 'fists' || wpn.id === 'rifle_butt')) {
                    return `<button type="button" ${turnLocked ? 'disabled' : ''} onclick="Combat.advanceDistance()" class="vats-fire-btn mt-1.5 sm:mt-2 w-full py-1.5 px-3 border-2 ${turnLocked ? 'border-green-900 text-green-700 opacity-55 cursor-not-allowed' : 'border-cyan-400 bg-cyan-950/70 text-cyan-200 hover:bg-cyan-400 hover:text-black'} font-bold text-base sm:text-lg tracking-wider uppercase transition-colors rounded-sm whitespace-nowrap truncate">🏃 VORRÜCKEN (${curDist} → ${Math.max(1, curDist - 2)} FELDER)</button>`;
                }
                return `<button type="button" ${turnLocked ? 'disabled' : ''} onclick="UI.triggerVatsAttack(${selIdx}, ${chance})" class="vats-fire-btn mt-1.5 sm:mt-2 w-full py-1.5 px-3 border-2 ${turnLocked ? 'border-green-900 text-green-700 opacity-55 cursor-not-allowed' : 'border-[#39ff14] bg-green-950/65 text-[#39ff14] hover:bg-[#39ff14] hover:text-black'} font-bold text-base sm:text-lg tracking-wider uppercase transition-colors rounded-sm whitespace-nowrap truncate">🎯 FEUERN: ${this._shortPartLabel(part)} (${chance}% · ${dmgEstTxt})</button>`;
            })()}
        `;
    },

    renderVatsTargets: function(root, enemyArg) {
        if (typeof document === 'undefined' || !document) return;
        if (typeof Combat === 'undefined' || !Combat.bodyParts) return;
        const container = document.getElementById('vats-targets-container') || (document.getElementById('btn-vats-0')?.parentElement);
        if (!container) return;

        const enemy = enemyArg
            || (typeof Game !== 'undefined' && Game.state && Game.state.enemy)
            || Combat.enemy;
        const wpn = (typeof Combat.getSafeWeapon === 'function' ? Combat.getSafeWeapon() : null) || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        const turnLocked = Boolean(Combat.ended || Combat.turn !== 'player' || !enemy || enemy.hp <= 0);
        const reticleLayer = document.getElementById('vats-reticle-overlay');
        const hasStageHotspots = Boolean(reticleLayer);

        if (hasStageHotspots) {
            const layout = this.resolveVatsNodeLayout(enemy, Combat.bodyParts);
            const projected3d = (typeof window !== 'undefined' && window.World3D && typeof window.World3D.getVatsProjectedAnchors === 'function')
                ? window.World3D.getVatsProjectedAnchors(Combat.bodyParts)
                : null;
            const selectedIdx = Number.isInteger(Combat.selectedPart)
                ? Math.max(0, Math.min(Combat.bodyParts.length - 1, Combat.selectedPart))
                : 0;

            const svgLines = layout.map((pos, idx) => {
                const isSelected = idx === selectedIdx;
                const p3d = projected3d && projected3d[idx];
                const ax = (p3d && Number.isFinite(p3d.ax)) ? p3d.ax : pos.ax;
                const ay = (p3d && Number.isFinite(p3d.ay)) ? p3d.ay : pos.ay;
                const lineX = pos.bx <= 32 ? 12 : (pos.bx >= 68 ? 88 : pos.bx);
                return `
<line data-vats-line="${idx}" x1="${ax}" y1="${ay}" x2="${lineX}" y2="${pos.by}" stroke="${isSelected ? '#facc15' : '#39ff14'}" stroke-opacity="${isSelected ? '0.92' : '0.55'}" stroke-width="${isSelected ? '1.1' : '0.7'}" stroke-dasharray="${isSelected ? '0' : '2 1.5'}"/>
<circle data-vats-anchor="${idx}" cx="${ax}" cy="${ay}" r="${isSelected ? '2.4' : '1.7'}" fill="${isSelected ? '#facc15' : '#39ff14'}" stroke="#020802" stroke-width="0.6" class="${isSelected ? 'vats-anchor-selected' : ''}"/>`;
            }).join('');

            reticleLayer.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" class="vats-reticle-svg absolute inset-0 w-full h-full pointer-events-none">${svgLines}</svg>`;

            Combat.bodyParts.forEach((part, index) => {
                const pos = layout[index] || { ax: 50, ay: 50, bx: 50, by: 50 };
                const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(index) : 0;
                const pMod = window.VatsSystem ? window.VatsSystem.getPartModifiers(wpn, part, enemy) : { effectiveDmgMult: part.dmgMod || 1, effectiveArmor: part.armor || 0, armorPierce: 0 };
                const preview = this._estimateVatsPartPreview(index, enemy);
                const effMult = preview ? preview.effMult : Number(pMod.effectiveDmgMult || 1);
                const estAvg = preview ? preview.avg : '';
                const isCrippled = Boolean(enemy && enemy._vatsDebuffs && Array.isArray(enemy._vatsDebuffs.crippledParts) && enemy._vatsDebuffs.crippledParts.includes(part.key));
                const isCounterPart = Boolean(enemy && enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isPartCounter(enemy._bossTelegraph, part.key));
                const isSelected = index === selectedIdx;

                const chanceColor = chance > 65 ? 'text-[#39ff14]' : (chance > 35 ? 'text-yellow-300' : 'text-red-400');
                const multColor = effMult >= 1.4 ? 'text-yellow-300' : (effMult < 0.9 ? 'text-amber-300' : 'text-green-300');
                const baseBorder = isCounterPart
                    ? 'border-cyan-400'
                    : (chance > 65 ? 'border-[#39ff14]/85' : (chance > 35 ? 'border-yellow-500/85' : 'border-red-500/85'));

                const btn = document.createElement('button');
                btn.id = `btn-vats-${index}`;
                btn.type = 'button';
                btn.disabled = turnLocked;
                if (index < 5) btn.setAttribute('aria-keyshortcuts', String(index + 1));
                btn.setAttribute('data-vats-node', String(index));
                btn.style.top = `${pos.by}%`;
                if (pos.bx <= 32) {
                    btn.style.left = '2.5%';
                    btn.style.right = 'auto';
                    btn.style.transform = 'translate(0, -50%)';
                    btn.setAttribute('data-vats-align', 'left');
                } else if (pos.bx >= 68) {
                    btn.style.left = 'auto';
                    btn.style.right = '2.5%';
                    btn.style.transform = 'translate(0, -50%)';
                    btn.setAttribute('data-vats-align', 'right');
                } else {
                    btn.style.left = `${pos.bx}%`;
                    btn.style.right = 'auto';
                    btn.style.transform = 'translate(-50%, -50%)';
                    btn.setAttribute('data-vats-align', 'center');
                }
                btn.title = `${part.name} · ${chance}% · ${effMult}× (${preview ? `~${preview.min}–${preview.max} DMG` : 'DMG'})`;
                btn.setAttribute('aria-label', `${part.name}: ${chance}% Trefferchance, ${effMult}x Schaden`);
                btn.onclick = (e) => {
                    e.preventDefault();
                    UI.triggerVatsAttack(index, chance);
                };
                btn.onmouseenter = () => this.focusVatsPart(index);
                btn.onfocus = () => this.focusVatsPart(index);
                btn.className = `vats-target-btn vats-node-callout pointer-events-auto absolute px-2 py-0.5 font-mono font-bold border-2 rounded-sm bg-black/90 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${baseBorder} ${isSelected ? 'vats-node-selected border-yellow-400 text-yellow-300' : 'text-green-200'} ${turnLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:border-yellow-400'}`;

                const badgeTag = isCounterPart
                    ? '<span aria-hidden="true">🛡️</span>'
                    : (effMult >= 1.7 ? '<span class="text-yellow-300" aria-hidden="true">⚡</span>' : '');
                const crippleTag = isCrippled ? '<span class="text-amber-300" aria-hidden="true">✕</span>' : '';

                btn.innerHTML = `<span class="vats-node-label">${badgeTag}${crippleTag}${this._shortPartLabel(part)}</span> <span class="vats-node-pct ${chanceColor}">${chance}%</span> <span class="${multColor} text-[10px] sm:text-xs">${effMult}×${estAvg !== '' ? ` · ~${estAvg}` : ''}</span>`;
                reticleLayer.appendChild(btn);
            });

            // Kompakte Quick-Select-Leiste + Ziel-Telemetrie-Inspektor in #vats-targets-container
            const chipsHtml = Combat.bodyParts.map((part, idx) => {
                const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(idx) : 0;
                const preview = this._estimateVatsPartPreview(idx, enemy);
                const effMult = preview ? preview.effMult : Number(part.dmgMod || 1);
                const estTxt = preview ? `~${preview.avg}` : `${effMult}×`;
                const on = idx === selectedIdx;
                const isCounterPart = Boolean(enemy && enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isPartCounter(enemy._bossTelegraph, part.key));
                const multTagColor = effMult >= 1.4 ? 'text-yellow-300' : (effMult < 0.9 ? 'text-amber-300' : 'text-green-300');
                return `<button type="button" data-vats-chip="${idx}" ${turnLocked ? 'disabled' : ''} onclick="UI.focusVatsPart(${idx})" class="vats-part-chip px-2 py-0.5 text-xs sm:text-sm font-mono font-bold border rounded-sm transition-colors ${on ? 'vats-chip-selected border-yellow-400 bg-yellow-950/50 text-yellow-200' : (isCounterPart ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200 animate-pulse' : 'border-green-800 bg-black/80 text-green-300 hover:border-[#39ff14]')}">${isCounterPart ? '🛡️ KONTER! ' : ''}${this._shortPartLabel(part)} ${chance}% <span class="${multTagColor}">${effMult}× (${estTxt})</span></button>`;
            }).join('');

            container.innerHTML = `
<div class="vats-chip-strip flex flex-wrap gap-1.5 justify-center md:justify-start">${chipsHtml}</div>
<div data-vats-inspector="1" class="vats-inspector-card border-2 border-green-600/85 bg-[#020e02]/90 p-2.5 sm:p-3 rounded-sm shadow-[0_0_16px_rgba(0,0,0,0.65)]"></div>`;
            this.updateVatsTargetInspector(enemy);
            if (typeof Combat.moveSelection === 'function') Combat.moveSelection(0);
            return;
        }

        // Fallback (wenn kein Monster-Frame / Bild vorhanden ist)
        container.innerHTML = '';
        Combat.bodyParts.forEach((part, index) => {
            const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(index) : 0;
            const pMod = window.VatsSystem ? window.VatsSystem.getPartModifiers(wpn, part, enemy) : { effectiveDmgMult: part.dmgMod || 1, effectiveArmor: part.armor || 0, armorPierce: 0 };
            const preview = this._estimateVatsPartPreview(index, enemy);
            const effMult = preview ? preview.effMult : Number(pMod.effectiveDmgMult || 1);
            const dmgEstTxt = preview
                ? (preview.min === preview.max ? `~${preview.min} DMG` : `~${preview.min}–${preview.max} DMG`)
                : `${effMult}× DMG`;
            const isCrippled = Boolean(enemy && enemy._vatsDebuffs && Array.isArray(enemy._vatsDebuffs.crippledParts) && enemy._vatsDebuffs.crippledParts.includes(part.key));
            const isCounterPart = Boolean(enemy && enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isPartCounter(enemy._bossTelegraph, part.key));

            let textColor = chance > 65 ? 'text-[#39ff14]' : (chance > 35 ? 'text-yellow-300' : 'text-red-400');
            let barColor = chance > 65 ? 'bg-[#39ff14]' : (chance > 35 ? 'bg-yellow-400' : 'bg-red-500');
            let borderColor = chance > 65 ? 'border-[#39ff14]' : (chance > 35 ? 'border-yellow-500' : 'border-red-500');

            const armorPct = preview ? preview.armorPct : Math.round((part.armor || 0) * 100);
            const effArmorPct = preview ? preview.effArmorPct : Math.round((pMod.effectiveArmor || 0) * 100);
            let armorNote = '';
            if (armorPct > 0) {
                armorNote = (pMod.armorPierce > 0 && effArmorPct < armorPct)
                    ? `<span class="text-cyan-300">PANZER ${armorPct}%→${effArmorPct}% (AP)</span>`
                    : `<span class="text-orange-400">PANZER -${effArmorPct}%</span>`;
            }

            const btn = document.createElement('button');
            btn.id = `btn-vats-${index}`;
            btn.type = 'button';
            btn.disabled = turnLocked;
            if (index < 5) btn.setAttribute('aria-keyshortcuts', String(index + 1));
            btn.onclick = (e) => {
                e.preventDefault();
                UI.triggerVatsAttack(index, chance);
            };
            const highlightTarget = () => {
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
            btn.className = `vats-target-btn relative w-full max-w-lg md:max-w-none mx-auto bg-[#001000]/85 border-2 border-green-800/80 px-3 py-1.5 group transition-all z-[10] shadow-[0_0_10px_rgba(0,0,0,0.5)] shrink-0 ${turnLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-[#002000]/90'}`;

            btn.innerHTML = `
<div class="vats-target-corner absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 -translate-y-0.5"></div>
<div class="vats-target-corner absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 -translate-y-0.5"></div>
<div class="vats-target-corner absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 translate-y-0.5"></div>
<div class="vats-target-corner absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 translate-y-0.5"></div>
<div class="pointer-events-none w-full flex items-center justify-between gap-2 relative z-20">
<div class="flex flex-col text-left min-w-0 flex-1">
<div class="flex items-center gap-2 min-w-0">
${index < 5 ? `<span class="hidden sm:inline text-[10px] font-mono text-green-500 border border-green-800/80 px-1 rounded shrink-0">${index + 1}</span>` : ''}<span class="vats-part-name text-base sm:text-lg md:text-xl font-bold text-green-300 uppercase tracking-wider group-hover:text-[#39ff14] transition-colors truncate">${part.name}</span>${isCounterPart ? '<span class="text-xs border border-cyan-400 bg-cyan-950/75 text-cyan-200 px-1.5 shrink-0 animate-pulse">🛡️ KONTER!</span>' : ''}
                            ${isCrippled ? '<span class="text-xs border border-yellow-500 text-yellow-300 px-1.5 shrink-0">GETROFFEN</span>' : ''}
</div>
<div class="vats-part-meta flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-mono text-green-200">
<span class="text-yellow-300 font-bold">💥 ${effMult}× (${dmgEstTxt})</span>${preview ? `<span class="text-cyan-300 font-bold">${preview.critChance}% KRIT (2×)</span>` : ''}
                            ${armorNote}
                            ${part.tag ? `<span class="opacity-90 truncate">${part.tag}</span>` : ''}
</div>
<div class="w-full h-1.5 bg-green-900/50 mt-1 border border-green-900/80">
<div class="h-full ${barColor}" style="width: ${chance}%"></div>
</div>
</div>
<div class="vats-part-chance font-mono font-bold ${textColor} text-2xl md:text-3xl drop-shadow-[0_0_8px_currentColor] flex items-start shrink-0">${chance}<span class="text-sm mt-1 opacity-85">%</span>
</div>
</div>`;
            container.appendChild(btn);
        });
        if (typeof Combat.moveSelection === 'function') Combat.moveSelection(0);
    },

    triggerVatsAttack: function(index, chance) {
        if (typeof document === 'undefined' || !document) return;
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

        if(btn && !btn.classList.contains('vats-node-callout')) btn.style.transform = "scale(1.03)";

        if (animOn && box && box !== nameEl?.closest('[data-vats-root]')) {
            box.style.transform = "translate(2px, 3px) rotate(0.5deg)";
            setTimeout(() => { if(box) box.style.transform = "translate(-2px, -1px) rotate(-0.5deg)"; }, 50);
            setTimeout(() => { if(box) box.style.transform = "translate(0px, 0px) rotate(0deg)"; }, 200);
        }

        setTimeout(() => {
            try {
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

                if(btn && !btn.classList.contains('vats-node-callout')) btn.style.transform = "scale(1)";
                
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

    _emitVatsCanvasBurst: function(kind, outcome, oxPct, oyPct, txPct, tyPct) {
        if (typeof document === 'undefined' || !document) return;
        if (typeof navigator !== 'undefined' && /jsdom/i.test(String(navigator.userAgent || ''))) return;
        const vfxLayer = document.getElementById('vats-vfx-layer');
        if (!vfxLayer) return;

        let cvs = document.getElementById('vats-vfx-canvas');
        if (!cvs) {
            cvs = document.createElement('canvas');
            cvs.id = 'vats-vfx-canvas';
            cvs.className = 'absolute inset-0 w-full h-full pointer-events-none z-10';
            vfxLayer.appendChild(cvs);
        }
        const ctx = cvs.getContext ? cvs.getContext('2d') : null;
        if (!ctx) return;

        const w = Math.max(120, vfxLayer.clientWidth || 320);
        const h = Math.max(120, vfxLayer.clientHeight || 320);
        const dpr = Math.min(1.5, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
        if (cvs.width !== Math.round(w * dpr) || cvs.height !== Math.round(h * dpr)) {
            cvs.width = Math.round(w * dpr);
            cvs.height = Math.round(h * dpr);
        }

        if (!this._vfxState) {
            this._vfxState = { beams: [], rings: [], sparks: [], shells: [], raf: 0 };
        }
        const st = this._vfxState;
        if (!st.shells) st.shells = [];
        const ox = (oxPct / 100) * w;
        const oy = (oyPct / 100) * h;
        const tx = (txPct / 100) * w;
        const ty = (tyPct / 100) * h;
        const isCrit = outcome === 'crit';
        const isMiss = outcome === 'miss';
        const palette = {
            laser:  { main: '#f43f5e', core: '#ffe4e6', spark: '#fb7185' },
            plasma: { main: '#39ff14', core: '#ecfccb', spark: '#84cc16' },
            emp:    { main: '#22d3ee', core: '#e0f2fe', spark: '#38bdf8' },
            blast:  { main: '#f97316', core: '#fef08a', spark: '#facc15' },
            melee:  { main: '#39ff14', core: '#ffffff', spark: '#facc15' },
            gun:    { main: '#facc15', core: '#ffffff', spark: '#fb923c' },
            damage: { main: '#ef4444', core: '#fecaca', spark: '#f97316' }
        };
        const pal = palette[kind] || palette.gun;

        if (kind === 'damage') {
            st.rings.push({ x: w * 0.5, y: h * 0.5, r: 10, maxR: w * 0.52, life: 1, col: '#ef4444', lw: 4 });
            for (let i = 0; i < 14; i++) {
                const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
                const sp = 2.5 + Math.random() * 4.5;
                st.sparks.push({ x: w * 0.5, y: h * 0.5, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col: i % 2 ? '#ef4444' : '#f97316', size: 2.6 });
            }
        } else {
            st.beams.push({ ox, oy, tx, ty, kind, life: 1, col: pal.main, core: pal.core, isCrit });
            if (kind === 'gun' || kind === 'blast') {
                const shellCnt = isCrit ? 3 : 2;
                for (let s = 0; s < shellCnt; s++) {
                    st.shells.push({
                        x: ox + 8,
                        y: oy - 6,
                        vx: 1.4 + Math.random() * 2.2,
                        vy: -2.8 - Math.random() * 1.8,
                        ang: Math.random() * Math.PI,
                        spin: (Math.random() > 0.5 ? 1 : -1) * (0.25 + Math.random() * 0.2),
                        life: 1,
                        col: '#eab308'
                    });
                }
            }
            if (!isMiss) {
                st.rings.push({ x: tx, y: ty, r: 4, maxR: isCrit ? 64 : 38, life: 1, col: isCrit ? '#facc15' : pal.main, lw: isCrit ? 3.5 : 2.2 });
                if (isCrit) {
                    st.rings.push({ x: tx, y: ty, r: 2, maxR: 44, life: 1, col: '#ffffff', lw: 1.8 });
                }
            }
            const sparkCnt = Math.min(34, (isCrit ? 28 : (isMiss ? 6 : 16)));
            for (let i = 0; i < sparkCnt; i++) {
                const a = Math.random() * Math.PI * 2;
                const spd = (isCrit ? 2.8 : 1.8) + Math.random() * (isCrit ? 5.6 : 3.8);
                st.sparks.push({
                    x: tx,
                    y: ty,
                    vx: Math.cos(a) * spd,
                    vy: Math.sin(a) * spd - 0.6,
                    life: 1,
                    col: (isCrit && i % 2 === 0) ? '#fef08a' : pal.spark,
                    size: isCrit ? (2.2 + Math.random() * 2.2) : (1.5 + Math.random() * 1.8)
                });
            }
        }

        if (st.raf || typeof requestAnimationFrame !== 'function') return;
        const step = () => {
            const curCvs = document.getElementById('vats-vfx-canvas');
            const c = curCvs && curCvs.getContext ? curCvs.getContext('2d') : null;
            if (!c || (st.beams.length === 0 && st.rings.length === 0 && st.sparks.length === 0 && st.shells.length === 0)) {
                if (c && curCvs) c.clearRect(0, 0, curCvs.width, curCvs.height);
                st.raf = 0;
                return;
            }
            c.save();
            c.setTransform(dpr, 0, 0, dpr, 0, 0);
            c.clearRect(0, 0, w, h);
            c.globalCompositeOperation = 'lighter';

            for (let i = st.beams.length - 1; i >= 0; i--) {
                const b = st.beams[i];
                c.globalAlpha = Math.max(0, b.life);
                if (b.kind === 'emp') {
                    for (let arcIdx = 0; arcIdx < 2; arcIdx++) {
                        c.strokeStyle = arcIdx === 0 ? b.col : b.core;
                        c.lineWidth = arcIdx === 0 ? (b.isCrit ? 3.4 : 2.4) : 1.2;
                        c.beginPath();
                        c.moveTo(b.ox, b.oy);
                        for (let s = 1; s < 6; s++) {
                            const t = s / 6;
                            const spread = arcIdx === 0 ? 24 : 14;
                            const jx = b.ox + (b.tx - b.ox) * t + (Math.random() - 0.5) * spread;
                            const jy = b.oy + (b.ty - b.oy) * t + (Math.random() - 0.5) * spread;
                            c.lineTo(jx, jy);
                        }
                        c.lineTo(b.tx, b.ty);
                        c.stroke();
                    }
                } else if (b.kind === 'melee') {
                    c.strokeStyle = b.core;
                    c.lineWidth = b.isCrit ? 4.5 : 3;
                    c.beginPath();
                    c.arc(b.tx, b.ty, 26, -0.9, 0.9);
                    c.stroke();
                } else {
                    c.strokeStyle = b.col;
                    c.lineWidth = (b.kind === 'laser' || b.kind === 'plasma') ? (b.isCrit ? 6 : 4) : 2.5;
                    c.beginPath();
                    c.moveTo(b.ox, b.oy);
                    c.lineTo(b.tx, b.ty);
                    c.stroke();
                    c.strokeStyle = b.core;
                    c.lineWidth = 1.4;
                    c.stroke();
                    // Einschlag-Strahlenstern am Zielpunkt
                    const rayN = b.isCrit ? 8 : 5;
                    const rayLen = b.isCrit ? 18 : 11;
                    c.strokeStyle = b.core;
                    c.lineWidth = 1.3;
                    for (let r = 0; r < rayN; r++) {
                        const ra = (Math.PI * 2 * r) / rayN + b.life * 1.2;
                        c.beginPath();
                        c.moveTo(b.tx, b.ty);
                        c.lineTo(b.tx + Math.cos(ra) * rayLen * b.life, b.ty + Math.sin(ra) * rayLen * b.life);
                        c.stroke();
                    }
                }
                b.life -= 0.14;
                if (b.life <= 0) st.beams.splice(i, 1);
            }

            for (let i = st.shells.length - 1; i >= 0; i--) {
                const sh = st.shells[i];
                sh.x += sh.vx;
                sh.y += sh.vy;
                sh.vy += 0.24;
                sh.ang += sh.spin;
                c.globalAlpha = Math.max(0, sh.life);
                c.strokeStyle = sh.col;
                c.lineWidth = 2.4;
                c.beginPath();
                c.moveTo(sh.x - Math.cos(sh.ang) * 4, sh.y - Math.sin(sh.ang) * 4);
                c.lineTo(sh.x + Math.cos(sh.ang) * 4, sh.y + Math.sin(sh.ang) * 4);
                c.stroke();
                sh.life -= 0.045;
                if (sh.life <= 0) st.shells.splice(i, 1);
            }

            for (let i = st.rings.length - 1; i >= 0; i--) {
                const rg = st.rings[i];
                rg.r += (rg.maxR - rg.r) * 0.24;
                c.globalAlpha = Math.max(0, rg.life * 0.88);
                c.strokeStyle = rg.col;
                c.lineWidth = rg.lw;
                c.beginPath();
                c.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
                c.stroke();
                rg.life -= 0.08;
                if (rg.life <= 0) st.rings.splice(i, 1);
            }

            for (let i = st.sparks.length - 1; i >= 0; i--) {
                const sp = st.sparks[i];
                sp.x += sp.vx;
                sp.y += sp.vy;
                sp.vy += 0.14;
                sp.vx *= 0.96;
                c.globalAlpha = Math.max(0, sp.life);
                c.fillStyle = sp.col;
                c.beginPath();
                c.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
                c.fill();
                sp.life -= 0.055;
                if (sp.life <= 0) st.sparks.splice(i, 1);
            }

            c.restore();
            st.raf = requestAnimationFrame(step);
        };
        st.raf = requestAnimationFrame(step);
    },

    spawnVatsWeaponVfx: function(kind, outcome = 'hit', partIndex = 1) {
        if (typeof document === 'undefined' || !document) return;
        const animOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
        const vatsRoot = document.querySelector('[data-vats-root]');

        if (outcome === 'damage') {
            if (animOn) this._emitVatsCanvasBurst('damage', 'hit', 50, 50, 50, 50);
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

        const targetAnchor = document.querySelector(`#vats-reticle-overlay [data-vats-anchor="${Number(partIndex) || 0}"]`);
        const tx = targetAnchor ? Number(targetAnchor.getAttribute('cx')) : 50;
        const ty = targetAnchor ? Number(targetAnchor.getAttribute('cy')) : 50;
        const fxX = outcome === 'miss' ? Math.min(88, tx + 18) : tx;
        const fxY = outcome === 'miss' ? Math.max(12, ty - 12) : ty;

        if (animOn && scopeFrame) {
            const cls = outcome === 'crit' ? 'vats-frame-recoil-crit' : (outcome === 'miss' ? 'vats-frame-miss' : 'vats-frame-recoil');
            scopeFrame.classList.remove('vats-frame-recoil', 'vats-frame-recoil-crit', 'vats-frame-miss');
            void scopeFrame.offsetWidth;
            scopeFrame.classList.add(cls);
            setTimeout(() => scopeFrame.classList.remove(cls), 320);
        }

        const isArc = kind === 'blast_arc' || kind === 'emp_arc';
        const baseKind = kind === 'blast_arc' ? 'blast' : (kind === 'emp_arc' ? 'emp' : (kind || 'gun'));
        const ox = 12, oy = 84;
        if (animOn) this._emitVatsCanvasBurst(baseKind, outcome, ox, oy, fxX, fxY);
        const dx = fxX - ox, dy = fxY - oy;
        const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);
        const beamLen = Math.max(24, Math.min(115, Math.hypot(dx, dy)));

        const fx = document.createElement('div');
        fx.className = `vats-vfx vats-vfx-${baseKind}${isArc ? ' vats-vfx-arc' : ''} vats-vfx-${outcome}`;
        fx.style.setProperty('--vats-tx', `${fxX}%`);
        fx.style.setProperty('--vats-ty', `${fxY}%`);
        if (isArc) {
            const arcColor = baseKind === 'emp' ? '#22d3ee' : '#facc15';
            const ctrlY = Math.max(4, Math.min(oy, fxY) - 42);
            fx.innerHTML = `
<svg class="vats-vfx-arc-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
<path class="vats-vfx-arc-path" d="M ${ox} ${oy} Q ${(ox + fxX) * 0.5} ${ctrlY} ${fxX} ${fxY}" fill="none" stroke="${arcColor}" stroke-width="1.6" stroke-dasharray="3 2" />
</svg>
<span class="vats-vfx-burst" style="left:${fxX}%;top:${fxY}%;"></span>`;
        } else {
            const beamStyle = baseKind === 'melee'
                ? ''
                : ` style="left:${ox}%;top:${oy}%;width:${beamLen.toFixed(1)}%;--vats-ang:${angleDeg.toFixed(1)}deg;"`;
            fx.innerHTML = `
<span class="vats-vfx-beam"${beamStyle}></span>
<span class="vats-vfx-burst" style="left:${fxX}%;top:${fxY}%;"></span>`;
        }
        vfxLayer.appendChild(fx);
        setTimeout(() => fx.remove(), isArc ? 480 : 380);
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerVatsHit === 'function') {
            const p = (typeof Combat !== 'undefined' && Combat.bodyParts) ? Combat.bodyParts[Number(partIndex) || 0] : null;
            window.World3D.triggerVatsHit(baseKind, outcome, p ? p.key : 'torso');
        }
    }
});
