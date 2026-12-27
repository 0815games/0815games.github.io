// RobCo Unified Field Codex — Interaktives Handbuch-Cockpit, Simulatoren & Live-Referenz (src/wiki/wiki_manual.js)

(() => {
    const esc = (v) => (window.WikiRegistry ? window.WikiRegistry.escHtml(v) : String(v ?? ''));
    const escAttr = (v) => (window.WikiRegistry ? window.WikiRegistry.escAttr(v) : String(v ?? '').replace(/"/g, '&quot;'));

    const BIOME_ATLAS = [
        { id: 'wasteland', name: 'Ödland', clouds: 1, hazard: 'Staubwind · Geringe Strahlung', tip: 'Ideal für den Einstieg & erste Schrott-Touren.', border: 'border-green-700', tag: 'BASIS-SEKTOR' },
        { id: 'forest', name: 'Verstrahlter Wald', clouds: 2, hazard: 'Schauer · Dichter Sichtschutz', tip: 'Sichtlinie durch Bäume begrenzt; viele Tiere & Kräuter.', border: 'border-emerald-700', tag: 'FLORA-ZONE' },
        { id: 'swamp', name: 'Todes-Sümpfe', clouds: 3, hazard: 'Leitfähiges Wasser · Schlinger & Mirelurks', tip: 'EMP/Blitzwaffen erhalten +25 % Schaden am Ufer.', border: 'border-lime-700', tag: 'SUMPF-GEFAHR' },
        { id: 'desert', name: 'Die Glühende See', clouds: 5, hazard: '5 RAD-Wolken · Hitzewelle & Skorpione', tip: 'Gasmaske / Rad-X einpacken; höchste RAD-Dichte der Karte.', border: 'border-amber-600', tag: 'EXTREM-RAD' },
        { id: 'glassed_crater', name: 'Verglaste Krater-Zone', clouds: 4, hazard: '4 RAD-Wolken · Fusionskern-Funde', tip: 'Hohe Strahlung, aber exzellente High-End-Materialchancen.', border: 'border-orange-600', tag: 'KRATER-SEKTOR' },
        { id: 'flooded_valley', name: 'Überflutetes Industrie-Tal', clouds: 2, hazard: 'Wasserflächen · Rost-Mutanten', tip: 'EMP im Regen/Wasser kontert den 40%-Rostpanzer perfekt.', border: 'border-cyan-700', tag: 'INDUSTRIE-FLUT' },
        { id: 'mountain', name: 'Felsengebirge', clouds: 1, hazard: 'Anhöhen (+2 Sicht, +10 % V.A.T.S.)', tip: 'Höhenvorteile nutzen; Heimat starker Bestien & Todeskrallen.', border: 'border-slate-500', tag: 'HOCHLAND' },
        { id: 'city', name: 'Zerfallene Stadt', clouds: 0, hazard: 'Ruinen & Raider · Keine RAD-Wolken', tip: 'Perfekt für Metall/Schaltkreise und Deckungsgefechte.', border: 'border-stone-500', tag: 'URBAN-RUINE' },
        { id: 'jungle', name: 'Überwucherter Dschungel', clouds: 2, hazard: 'Cazadores & Nachtpirscher', tip: 'Flügel im V.A.T.S. zuerst lähmen; sehr hohe Mobilität der Feinde.', border: 'border-teal-600', tag: 'DSCHUNGEL' }
    ];

    const SUBRAIL_VAULTS = [
        { id: 'vault22', name: 'Vault 22 · Sporen-Gewächshaus', lvl: 'LVL 3+', boss: 'Pilz-Koloss', gimmick: 'Biolumen-Sporenwolken; Feuerwaffen & Bio-Luftfilter stark im Vorteil.' },
        { id: 'vault99', name: 'Vault 99 · Chrono-Labor', lvl: 'LVL 5+', boss: 'Phasen-Drohne 2077 & Riss-Ghul', gimmick: 'Umschaltbare Zeit-Phase (Vergangenheit/Gegenwart) öffnet gesperrte Pfade.' },
        { id: 'vault51', name: 'Vault 51 · Sicherheitsbunker', lvl: 'LVL 7+', boss: 'Vault-51 Sicherheitswache', gimmick: 'Taktische Offiziers-Rüstung & schallgedämpfte Kampfpfade.' },
        { id: 'vault00', name: 'Vault 00 · Prime-Kern', lvl: 'LVL 8+', boss: 'Prime-Vollstrecker', gimmick: 'Endgame-Sub-Rail-Zitadelle mit Sub-Rail-Gausskanone ★.' },
        { id: 'vault77', name: 'Vault 77 · Puppen-Kasino (Bonus)', lvl: 'BONUS', boss: 'Glücks-Prüfungen', gimmick: 'Geheime Station voller Kuriositäten, Kronkorken und Spezial-Funde.' }
    ];

    const WikiManual = {
        BIOME_ATLAS,

        getCodexMastery: function(statsArg = null) {
            const stats = statsArg || (window.WikiRegistry ? window.WikiRegistry.getStats() : null);
            if (!stats) return { pct: 0, rank: 'REKRUT' };
            const ratios = [
                stats.monstersCount > 0 ? stats.slainSpecies / stats.monstersCount : 0,
                stats.recipesTotal > 0 ? stats.knownRecipesCount / stats.recipesTotal : 0,
                stats.locsTotal > 0 ? Math.min(1, stats.discoveredCount / stats.locsTotal) : 0,
                stats.perksCount > 0 ? stats.activePerksCount / stats.perksCount : 0,
                stats.questsTotal > 0 ? stats.completedQuestsCount / stats.questsTotal : 0
            ];
            const pct = Math.max(0, Math.min(100, Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100)));
            const rank = pct >= 80 ? 'ÖDLAND-LEGENDE'
                : (pct >= 55 ? 'VETERAN-ARCHIVAR'
                : (pct >= 30 ? 'FELD-SPÄHER'
                : (pct >= 12 ? 'VAULT-KUNDLER' : 'REKRUT')));
            return { pct, rank };
        },

        renderLiveDashboardHtml: function() {
            const stats = window.WikiRegistry ? window.WikiRegistry.getStats() : null;
            if (!stats) return '';
            const mastery = this.getCodexMastery(stats);

            const pctOf = (num, den) => (den > 0 ? Math.max(0, Math.min(100, Math.round((num / den) * 100))) : 0);
            const cards = [
                {
                    cat: 'monsters',
                    icon: '👾',
                    title: 'BESTIARIUM',
                    metric: `${stats.monstersCount} Arten · ${stats.bossesCount + stats.apexCount} Bosse`,
                    sub: `${stats.slainSpecies}/${stats.monstersCount} Arten erlegt`,
                    pct: pctOf(stats.slainSpecies, stats.monstersCount),
                    barColor: 'bg-red-400',
                    accent: 'border-red-700/80 hover:border-red-400 text-red-300'
                },
                {
                    cat: 'items',
                    icon: '🔫',
                    title: 'ARSENAL & ITEMS',
                    metric: `${stats.weaponsCount} Waffen · ${stats.armorCount} Rüstungen`,
                    sub: `${stats.itemsTotal} Einträge · ${stats.modsCount} Mods`,
                    pct: 100,
                    barColor: 'bg-[#39ff14]',
                    accent: 'border-green-700/80 hover:border-[#39ff14] text-[#39ff14]'
                },
                {
                    cat: 'crafting',
                    icon: '🔧',
                    title: 'BAUPLÄNE & KOCHEN',
                    metric: `${stats.workbenchRecipes} Werkbank · ${stats.cookingRecipes} Feuer`,
                    sub: `${stats.knownRecipesCount}/${stats.recipesTotal} Baupläne bekannt`,
                    pct: pctOf(stats.knownRecipesCount, stats.recipesTotal),
                    barColor: 'bg-amber-400',
                    accent: 'border-amber-700/80 hover:border-amber-400 text-amber-300'
                },
                {
                    cat: 'locs',
                    icon: '🗺️',
                    title: 'ORTE & DUNGEONS',
                    metric: `${stats.locsTotal} Landmarken · 9 Biome`,
                    sub: `${stats.discoveredCount} Sektor-Funde erfasst`,
                    pct: pctOf(stats.discoveredCount, Math.max(stats.locsTotal, 1)),
                    barColor: 'bg-cyan-400',
                    accent: 'border-cyan-700/80 hover:border-cyan-400 text-cyan-300'
                },
                {
                    cat: 'perks',
                    icon: '⭐',
                    title: 'S.P.E.C.I.A.L. & PERKS',
                    metric: `${stats.perksCount} Talente · 3 Zweige`,
                    sub: `${stats.activePerksCount}/${stats.perksCount} beim Helden aktiv`,
                    pct: pctOf(stats.activePerksCount, stats.perksCount),
                    barColor: 'bg-yellow-400',
                    accent: 'border-yellow-700/80 hover:border-yellow-400 text-yellow-300'
                },
                {
                    cat: 'quests',
                    icon: '📜',
                    title: 'MISSIONEN & UNIKATE',
                    metric: `${stats.questsTotal} Quests · 6 Akte + NG+`,
                    sub: `${stats.completedQuestsCount}/${stats.questsTotal} erledigt`,
                    pct: pctOf(stats.completedQuestsCount, stats.questsTotal),
                    barColor: 'bg-emerald-400',
                    accent: 'border-emerald-700/80 hover:border-emerald-400 text-emerald-300'
                }
            ];

            return `
                <section class="wiki-live-dashboard rounded-md border border-green-700/80 p-3.5 mb-3">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-green-900/80 pb-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="wiki-status-dot" aria-hidden="true"></span>
                            <span class="text-xs sm:text-sm font-mono font-bold text-[#39ff14] tracking-wider truncate">
                                ROBCO HOLOTAPE-MATRIX · v${esc(stats.version)}
                            </span>
                        </div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-[10px] font-mono text-yellow-300 border border-yellow-700/80 rounded px-2 py-0.5 bg-yellow-950/30">
                                RANG: ${esc(mastery.rank)} (${mastery.pct}%)
                            </span>
                            <span class="text-[10px] font-mono text-green-300 border border-green-800 rounded px-2 py-0.5 bg-black/70">
                                KLICK ZUM BEREICH
                            </span>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        ${cards.map(c => `
                            <button type="button" data-wiki-jump-cat="${c.cat}" class="wiki-hub-card text-left rounded-md border ${c.accent} p-3 transition-all active:scale-[0.99] flex flex-col justify-between gap-2">
                                <div class="flex items-start gap-2.5 w-full">
                                    <span class="wiki-hub-icon" aria-hidden="true">${c.icon}</span>
                                    <span class="min-w-0 flex-1">
                                        <span class="flex items-center justify-between gap-1 text-xs font-mono font-bold tracking-wider">
                                            <span>${c.title}</span>
                                            <span aria-hidden="true">→</span>
                                        </span>
                                        <span class="block text-sm font-bold text-green-100 mt-0.5 truncate">${esc(c.metric)}</span>
                                        <span class="block text-[11px] font-mono text-gray-300/85 mt-0.5">${esc(c.sub)}</span>
                                    </span>
                                </div>
                                <div class="w-full h-1.5 bg-black/80 border border-green-950 rounded-full overflow-hidden" aria-hidden="true">
                                    <div class="h-full ${c.barColor} transition-all" style="width:${c.pct}%"></div>
                                </div>
                            </button>
                        `).join('')}
                    </div>
                </section>
            `;
        },

        renderTacticalDeckHtml: function() {
            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const items = g.items || gd.items || {};
            const monsters = g.monsters || gd.monsters || {};

            const weapons = Object.entries(items)
                .filter(([, it]) => it && it.type === 'weapon')
                .map(([id, it]) => ({ id, ...it }))
                .sort((a, b) => (b.baseDmg || 0) - (a.baseDmg || 0));
            const monsterList = Object.entries(monsters)
                .map(([id, m]) => ({ id, ...m }))
                .sort((a, b) => (a.minLvl || 1) - (b.minLvl || 1));

            const eqWeaponId = g.state?.equip?.weapon?.id;
            const defaultWeaponId = (eqWeaponId && items[eqWeaponId]) ? eqWeaponId : (weapons[Math.min(4, Math.max(0, weapons.length - 1))]?.id || '');

            return `
                <section class="wiki-holotape-deck rounded-md border border-cyan-700/80 p-3.5 mb-3" aria-label="Interaktiver RobCo Feld-Simulator">
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-cyan-900/70">
                        <div>
                            <div class="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">INTERAKTIVES FELD-TERMINAL // LIVE-BERECHNUNG</div>
                            <div class="text-sm sm:text-base font-bold font-mono text-[#39ff14]">🎛️ ROBCO TAKTIK-LABOR &amp; PROGNOSE</div>
                        </div>
                        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                            <button type="button" data-codex-tool="sim" class="px-2.5 py-1 rounded border border-[#39ff14] bg-[#39ff14] text-black font-bold">🎯 V.A.T.S.-RECHNER</button>
                            <button type="button" data-codex-tool="cook" class="px-2.5 py-1 rounded border border-amber-700 text-amber-300 hover:border-amber-400">🔥 KOCH-PROGNOSE</button>
                            <button type="button" data-codex-tool="atlas" class="px-2.5 py-1 rounded border border-cyan-700 text-cyan-300 hover:border-cyan-400">☢️ 9-BIOM- &amp; BOSS-ATLAS</button>
                        </div>
                    </div>

                    <div data-codex-panel="sim" class="space-y-3">
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <label class="block text-[11px] font-mono text-green-300">
                                <span class="block mb-1 text-cyan-300">WAFFE AUS KATALOG</span>
                                <select id="codex-sim-weapon" class="w-full bg-black border border-green-700 rounded px-2 py-1.5 text-xs text-[#39ff14] font-mono">
                                    ${weapons.map(w => `<option value="${escAttr(w.id)}" ${w.id === defaultWeaponId ? 'selected' : ''}>${esc(w.name)} (${w.baseDmg || 0} DMG)</option>`).join('')}
                                </select>
                            </label>
                            <label class="block text-[11px] font-mono text-green-300">
                                <span class="block mb-1 text-cyan-300">GEGNER-ZIEL</span>
                                <select id="codex-sim-monster" class="w-full bg-black border border-green-700 rounded px-2 py-1.5 text-xs text-[#39ff14] font-mono">
                                    ${monsterList.map((m, idx) => `<option value="${escAttr(m.id)}" ${idx === Math.min(5, monsterList.length - 1) ? 'selected' : ''}>${esc(m.name)} (${m.hp} TP)</option>`).join('')}
                                </select>
                            </label>
                            <label class="block text-[11px] font-mono text-green-300">
                                <span class="block mb-1 text-cyan-300">V.A.T.S.-TREFFERZONE</span>
                                <select id="codex-sim-zone" class="w-full bg-black border border-green-700 rounded px-2 py-1.5 text-xs text-[#39ff14] font-mono">
                                    <option value="head">🎯 Kopf / Schwachstelle (×1.95 · -25% Hit)</option>
                                    <option value="torso" selected>🛡️ Torso / Körper (×1.0 · Standard)</option>
                                    <option value="limb">🦵 Arme / Beine (×0.85 · Debuff)</option>
                                </select>
                            </label>
                        </div>
                        <div id="codex-sim-output" class="wiki-sim-grid"></div>
                    </div>

                    <div data-codex-panel="cook" class="hidden space-y-2.5">
                        <div id="codex-cook-output"></div>
                    </div>

                    <div data-codex-panel="atlas" class="hidden space-y-3">
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            ${BIOME_ATLAS.map(b => `
                                <div class="rounded border ${b.border} bg-black/75 p-2.5 flex flex-col justify-between gap-1">
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="font-bold text-xs text-yellow-200">${esc(b.name)}</span>
                                        <span class="text-[9px] font-mono px-1.5 py-0.5 rounded border border-green-800 text-cyan-300">${b.clouds}☁️ RAD</span>
                                    </div>
                                    <div class="text-[11px] font-mono text-green-300/90">${esc(b.hazard)}</div>
                                    <div class="text-[11px] text-gray-300/90 leading-snug">${esc(b.tip)}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="border-t border-cyan-900/60 pt-2.5">
                            <div class="text-xs font-mono font-bold text-amber-300 mb-2">🚇 SUB-RAIL VAULT-NETZWERK (AKT 6 &amp; BONUS-STATION)</div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                ${SUBRAIL_VAULTS.map(v => `
                                    <div class="rounded border border-cyan-800/80 bg-black/70 p-2">
                                        <div class="flex items-center justify-between gap-2 text-xs font-bold text-cyan-200">
                                            <span>${esc(v.name)}</span>
                                            <span class="text-[10px] font-mono text-yellow-300 border border-yellow-800 px-1.5 py-0.5 rounded">${esc(v.lvl)}</span>
                                        </div>
                                        <div class="text-[11px] font-mono text-red-300 mt-0.5">Boss: ${esc(v.boss)}</div>
                                        <div class="text-[11px] text-gray-300 mt-0.5">${esc(v.gimmick)}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </section>
            `;
        },

        bindTacticalDeck: function(root) {
            if (!root) return;
            const deck = root.querySelector('.wiki-holotape-deck');
            if (!deck || deck.dataset.deckBound === '1') return;
            deck.dataset.deckBound = '1';

            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const items = g.items || gd.items || {};
            const monsters = g.monsters || gd.monsters || {};
            const recipes = Array.isArray(g.recipes) ? g.recipes : (Array.isArray(gd.recipes) ? gd.recipes : []);

            const toolBtns = Array.from(deck.querySelectorAll('[data-codex-tool]'));
            const panels = Array.from(deck.querySelectorAll('[data-codex-panel]'));
            toolBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.dataset.codexTool;
                    toolBtns.forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('bg-[#39ff14]', on);
                        b.classList.toggle('text-black', on);
                        b.classList.toggle('font-bold', on);
                        b.classList.toggle('border-[#39ff14]', on);
                    });
                    panels.forEach(p => p.classList.toggle('hidden', p.dataset.codexPanel !== target));
                });
            });

            const simWpn = deck.querySelector('#codex-sim-weapon');
            const simMon = deck.querySelector('#codex-sim-monster');
            const simZone = deck.querySelector('#codex-sim-zone');
            const simOut = deck.querySelector('#codex-sim-output');

            const updateSim = () => {
                if (!simWpn || !simMon || !simZone || !simOut) return;
                const w = items[simWpn.value];
                const m = monsters[simMon.value];
                if (!w || !m) return;

                const st = g.state || {};
                const canGetStat = Boolean(st.stats && st.equip && typeof g.getStat === 'function');
                const per = canGetStat ? (Number(g.getStat('PER')) || 5) : (Number(st.stats?.PER) || 5);
                const str = canGetStat ? (Number(g.getStat('STR')) || 5) : (Number(st.stats?.STR) || 5);
                const isMelee = !w.ammoType;
                const zoneKey = simZone.value;
                const zoneHitMod = zoneKey === 'head' ? -25 : (zoneKey === 'limb' ? -10 : 0);
                const zoneDmgMult = zoneKey === 'head' ? 1.95 : (zoneKey === 'limb' ? 0.85 : 1.0);
                const hitChance = Math.max(15, Math.min(95, Math.round(55 + per * 4 + zoneHitMod)));

                const gunLvl = (st.perks && typeof g.getPerkLevel === 'function') ? g.getPerkLevel('gunslinger') : 0;
                const slugLvl = (st.perks && typeof g.getPerkLevel === 'function') ? g.getPerkLevel('slugger') : 0;
                const sniperLvl = (st.perks && typeof g.getPerkLevel === 'function') ? g.getPerkLevel('sniper') : 0;

                let dmg = Number(w.baseDmg || 2);
                if (isMelee) {
                    dmg += Math.floor(str / 2);
                    if (slugLvl > 0) dmg = Math.floor(dmg * (1 + slugLvl * 0.1));
                } else if (gunLvl > 0) {
                    dmg = Math.floor(dmg * (1 + gunLvl * 0.1));
                }
                let finalDmg = Math.max(1, Math.round(dmg * zoneDmgMult * (zoneKey === 'head' && sniperLvl > 0 ? 1 + sniperLvl * 0.1 : 1)));
                const critDmg = Math.max(2, finalDmg * 2);
                const hitsNeeded = Math.max(1, Math.ceil((m.hp || 10) / finalDmg));
                const expShots = Math.max(hitsNeeded, Math.ceil(hitsNeeded / (hitChance / 100)));
                const ammoObj = w.ammoType ? items[w.ammoType] : null;
                const ammoPerShot = Number(w.ammoCost || (w.ammoType ? 1 : 0));
                const shotCost = ammoObj ? ((Number(ammoObj.cost || 1) / 5) * ammoPerShot) : 0;
                const totalCapCost = Math.round(expShots * shotCost);

                simOut.innerHTML = `
                    <div class="rounded border border-green-800 bg-black/80 p-2.5">
                        <div class="text-[10px] font-mono text-gray-400">TREFFERCHANCE (PER ${per})</div>
                        <div class="text-lg font-bold font-mono text-cyan-300">${hitChance}%</div>
                        <div class="w-full h-1.5 bg-green-950 rounded-full overflow-hidden mt-1"><div class="h-full bg-cyan-400" style="width:${hitChance}%"></div></div>
                    </div>
                    <div class="rounded border border-green-800 bg-black/80 p-2.5">
                        <div class="text-[10px] font-mono text-gray-400">SCHADEN / TREFFER</div>
                        <div class="text-lg font-bold font-mono text-[#39ff14]">~${finalDmg} <span class="text-xs text-yellow-300">(KRIT ${critDmg})</span></div>
                        <div class="text-[10px] font-mono text-green-400 mt-0.5">${isMelee ? 'Nahkampf (+STR)' : `Munition: ${esc(ammoObj?.name || w.ammoType)} (${ammoPerShot}×)`}</div>
                    </div>
                    <div class="rounded border border-green-800 bg-black/80 p-2.5">
                        <div class="text-[10px] font-mono text-gray-400">PROGNOSE BIS KILL (${m.hp} TP)</div>
                        <div class="text-lg font-bold font-mono text-amber-300">${hitsNeeded} Treffer <span class="text-xs text-gray-300">(~${expShots} Züge)</span></div>
                        <div class="text-[10px] font-mono text-yellow-300 mt-0.5">${totalCapCost > 0 ? `Mun.-Aufwand: ~${totalCapCost} KK` : 'Keine Munitionskosten'}</div>
                    </div>
                `;
            };
            if (simWpn && simMon && simZone) {
                simWpn.addEventListener('change', updateSim);
                simMon.addEventListener('change', updateSim);
                simZone.addEventListener('change', updateSim);
                updateSim();
            }

            const cookOut = deck.querySelector('#codex-cook-output');
            if (cookOut) {
                const st = g.state || {};
                const intl = (st.stats && st.equip && typeof g.getStat === 'function') ? (Number(g.getStat('INT')) || 5) : (Number(st.stats?.INT) || 5);
                const campLvl = Number(st.campLevel || 1);
                const chefLvl = (st.perks && typeof g.getPerkLevel === 'function') ? g.getPerkLevel('wasteland_chef') : 0;
                const calcRisk = (base) => Math.max(2, Math.round(base - Math.max(0, campLvl - 1) * 2 - Math.max(0, intl - 5) * 1.2 - chefLvl * 4));
                const invCounts = window.WikiRegistry ? window.WikiRegistry.getInventoryCounts() : {};
                const cookRecipes = recipes.filter(r => r && r.type === 'cooking');
                const readyNow = cookRecipes.filter(r => Object.entries(r.req || {}).every(([id, need]) => (invCounts[id] || 0) >= need));

                cookOut.innerHTML = `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2.5">
                        <div class="rounded border border-orange-700/80 bg-black/80 p-2.5">
                            <div class="text-xs font-mono text-orange-300 font-bold">🔥 BRATEN</div>
                            <div class="text-lg font-mono font-bold text-[#39ff14]">${calcRisk(10)}% Schmor-Risiko</div>
                            <div class="text-[10px] font-mono text-gray-400">Basis 10 % · min. 2 %</div>
                        </div>
                        <div class="rounded border border-amber-700/80 bg-black/80 p-2.5">
                            <div class="text-xs font-mono text-amber-300 font-bold">🍲 EINTOPF / SUPPE</div>
                            <div class="text-lg font-mono font-bold text-yellow-300">${calcRisk(18)}% Schmor-Risiko</div>
                            <div class="text-[10px] font-mono text-gray-400">Basis 18 % · stärkste Heilung</div>
                        </div>
                        <div class="rounded border border-cyan-700/80 bg-black/80 p-2.5">
                            <div class="text-xs font-mono text-cyan-300 font-bold">🧪 AUFGUSS / SUD</div>
                            <div class="text-lg font-mono font-bold text-[#39ff14]">${calcRisk(8)}% Schmor-Risiko</div>
                            <div class="text-[10px] font-mono text-gray-400">Basis 8 % · RAD-Heilung &amp; Buffs</div>
                        </div>
                    </div>
                    <div class="rounded border border-green-800 bg-black/75 p-2.5 text-xs font-mono">
                        <div class="text-green-300 mb-1">DEIN HELD: <b class="text-yellow-300">INT ${intl}</b> · <b class="text-cyan-300">LAGER STUFE ${campLvl}</b> · <b class="text-[#39ff14]">STERNEKOCH ${chefLvl}/3</b></div>
                        <div class="text-gray-200">
                            ${readyNow.length > 0
                                ? `✓ Aus deinem Rucksack sofort kochbar (${readyNow.length}): <span class="text-[#39ff14]">${readyNow.map(r => esc(items[r.out]?.name || r.out)).join(', ')}</span>`
                                : 'Im Moment fehlen Zutaten im Rucksack für ein Lagerfeuer-Gericht — jage Monster oder öffne den Tab BAUPLÄNE.'}
                        </div>
                    </div>
                `;
            }
        },

        buildAutoChaptersHtml: function() {
            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const items = g.items || gd.items || {};
            const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                ? Object.entries(window.DungeonBosses.configs)
                : [];
            const apexBosses = (typeof window !== 'undefined' && window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES))
                ? window.WastelandApex.BOSSES
                : [];
            const stats = window.WikiRegistry ? window.WikiRegistry.getStats() : null;

            const weaponList = Object.values(items).filter(i => i && i.type === 'weapon');
            const ammoList = Object.values(items).filter(i => i && i.type === 'ammo');
            const weaponModList = Object.values(items).filter(i => i && i.type === 'weapon_mod');
            const armorModList = Object.values(items).filter(i => i && i.type === 'armor_mod');
            const topWeapons = [...weaponList]
                .sort((a, b) => (b.baseDmg || 0) - (a.baseDmg || 0))
                .slice(0, 6)
                .map(w => `${esc(w.name)} (${w.baseDmg || 0} DMG)`).join(' · ');

            const biomeRows = BIOME_ATLAS.map(b => `
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed">
                    <span class="text-[#39ff14] shrink-0">▸</span>
                    <span><b class="text-yellow-200">${esc(b.name)} (${b.clouds} RAD-Wolken):</b> ${esc(b.hazard)} · ${esc(b.tip)}</span>
                </div>`).join('');

            const bossRows = [
                ...bossConfigs.map(([type, cfg]) => {
                    const modItem = items[cfg.dropMod];
                    return `<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-red-400 shrink-0">☠️</span><span><b class="text-yellow-200">${esc(cfg.name)}</b> (${esc(type.toUpperCase())} · Ebene 3): droppt garantiert <code class="px-1 bg-green-950 border border-green-800 text-yellow-300 font-mono text-xs">${esc(modItem ? modItem.name : cfg.dropMod)}</code> + Legendäres Modul.</span></div>`;
                }),
                ...apexBosses.map(ab => {
                    const bonus = items[ab.bonusItem];
                    return `<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-amber-300 shrink-0">👑</span><span><b class="text-amber-200">${esc(ab.name)}</b> (${esc(ab.badge || `LVL ${ab.minLvl}+`)}): ${esc(ab.desc || '')}${bonus ? ` · Bonus: <b class="text-yellow-300">${esc(bonus.name)}</b>` : ''}</span></div>`;
                }),
                ...SUBRAIL_VAULTS.map(v => `<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-cyan-300 shrink-0">🚇</span><span><b class="text-cyan-200">${esc(v.name)}</b> (${esc(v.lvl)}): Boss <b class="text-yellow-300">${esc(v.boss)}</b> · ${esc(v.gimmick)}</span></div>`)
            ].join('');

            return `
                <h2 class="handbuch-kapitel-titel text-xl font-bold text-[#39ff14] tracking-wide">📊 11. Live-Referenz: Arsenal, Munition &amp; Mod-System (Auto-Sync)</h2>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Aktive Datenbank:</b> ${stats ? `${stats.weaponsCount} Waffen, ${stats.armorCount} Rüstungen, ${stats.modsCount} Mods, ${stats.recipesTotal} Baupläne &amp; ${stats.questsTotal} Quests.` : 'Alle Kataloge aktiv.'}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Top-Waffen im Katalog:</b> ${topWeapons || '—'}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Munitionsarten (${ammoList.length}):</b> ${ammoList.map(a => esc(a.name)).join(' · ')}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Waffen-Mods (${weaponModList.length}) &amp; Rüstungs-Mods (${armorModList.length}):</b> Bis zu 4 Waffen-Mods und 3 Rüstungs-Mods gleichzeitig installierbar; Set-Synergien (<i>ABGESTIMMT</i>, <i>FEINABGESTIMMT</i>, <i>MEISTERWERK</i>) schalten automatisch Bonus-Effekte frei.</span></div>

                <h2 class="handbuch-kapitel-titel text-xl font-bold text-[#39ff14] tracking-wide">🌦️ 12. Live-Referenz: Alle 9 Biome, Bosse &amp; Sub-Rail-Vaults</h2>
                ${biomeRows}
                ${bossRows}
            `;
        }
    };

    if (typeof window !== 'undefined') window.WikiManual = WikiManual;
})();
