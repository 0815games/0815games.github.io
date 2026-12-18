// Selbst-aktualisierende Handbuch-Kacheln & Live-Feldreferenz (src/wiki/wiki_manual.js)
// Hält Handbuch-Zahlen, Biome, Waffen/Munition, Mod-Synergien und Endbosse
// automatisch mit den laufenden Spieldaten aktuell.

(() => {
    const esc = (v) => (window.WikiRegistry ? window.WikiRegistry.escHtml(v) : String(v ?? ''));

    const WikiManual = {
        renderLiveDashboardHtml: function() {
            const stats = window.WikiRegistry ? window.WikiRegistry.getStats() : null;
            if (!stats) return '';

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
                    metric: `${stats.locsTotal} Landmarken · 10×10 Welt`,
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
                    metric: `${stats.questsTotal} Quests im Katalog`,
                    sub: `${stats.completedQuestsCount}/${stats.questsTotal} erledigt`,
                    pct: pctOf(stats.completedQuestsCount, stats.questsTotal),
                    barColor: 'bg-emerald-400',
                    accent: 'border-emerald-700/80 hover:border-emerald-400 text-emerald-300'
                }
            ];

            return `
                <section class="wiki-live-dashboard rounded-md border border-green-700/80 p-3.5 mb-3">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-green-900/80 pb-2">
                        <div class="flex items-center gap-2">
                            <span class="wiki-status-dot" aria-hidden="true"></span>
                            <span class="text-xs sm:text-sm font-mono font-bold text-[#39ff14] tracking-wider">
                                LIVE-ENZYKLOPÄDIE · VAULT-TEC STAND v${esc(stats.version)}
                            </span>
                        </div>
                        <span class="text-[10px] font-mono text-green-300 border border-green-800 rounded px-2 py-0.5 bg-black/70">
                            AUTO-SYNC · KLICK ZUR KATEGORIE
                        </span>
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
            const biomeMeta = (typeof window !== 'undefined' && window.WorldWeather && window.WorldWeather.BIOME_META)
                ? Object.entries(window.WorldWeather.BIOME_META)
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

            const biomeRows = biomeMeta.length > 0
                ? biomeMeta.map(([key, b]) => `
                    <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed">
                        <span class="text-[#39ff14] shrink-0">▸</span>
                        <span><b class="text-yellow-200">${esc(b.name || key)}:</b> ${esc(b.tag || 'Ödland-Zone')} · Wetter/Effekt: ${esc(b.weatherLabel || b.weather || 'Klar')}</span>
                    </div>`).join('')
                : '<div class="pl-2 flex items-start gap-2 my-1">▸ <span>7 Biome von Sektor [0,0] bis [9,9] mit dynamischen Wetter- &amp; RAD-Wolken.</span></div>';

            const bossRows = [
                ...bossConfigs.map(([type, cfg]) => {
                    const modItem = items[cfg.dropMod];
                    return `<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-red-400 shrink-0">☠️</span><span><b class="text-yellow-200">${esc(cfg.name)}</b> (${esc(type.toUpperCase())} · Ebene 3): droppt garantiert <code class="px-1 bg-green-950 border border-green-800 text-yellow-300 font-mono text-xs">${esc(modItem ? modItem.name : cfg.dropMod)}</code> + Legendäres Modul.</span></div>`;
                }),
                ...apexBosses.map(ab => {
                    const bonus = items[ab.bonusItem];
                    return `<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-amber-300 shrink-0">👑</span><span><b class="text-amber-200">${esc(ab.name)}</b> (${esc(ab.badge || `LVL ${ab.minLvl}+`)}): ${esc(ab.desc || '')}${bonus ? ` · Bonus: <b class="text-yellow-300">${esc(bonus.name)}</b>` : ''}</span></div>`;
                })
            ].join('');

            return `
                <h2 class="handbuch-kapitel-titel text-xl font-bold text-[#39ff14] tracking-wide">📊 11. Live-Referenz: Arsenal, Munition &amp; Mod-System (Auto-Sync)</h2>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Aktive Datenbank:</b> ${stats ? `${stats.weaponsCount} Waffen, ${stats.armorCount} Rüstungen, ${stats.modsCount} Mods, ${stats.recipesTotal} Baupläne &amp; ${stats.questsTotal} Quests.` : 'Alle Kataloge aktiv.'}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Top-Waffen im Katalog:</b> ${topWeapons || '—'}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Munitionsarten (${ammoList.length}):</b> ${ammoList.map(a => esc(a.name)).join(' · ')}</span></div>
                <div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span><b class="text-yellow-200">Waffen-Mods (${weaponModList.length}) &amp; Rüstungs-Mods (${armorModList.length}):</b> Bis zu 4 Waffen-Mods und 3 Rüstungs-Mods gleichzeitig installierbar; Set-Synergien (z. B. <i>Scharfschütze</i>, <i>Energiekern</i>, <i>Juggernaut</i>, <i>Schatten</i>) schalten automatisch Bonus-Effekte frei.</span></div>

                <h2 class="handbuch-kapitel-titel text-xl font-bold text-[#39ff14] tracking-wide">🌦️ 12. Live-Referenz: Biome, Wetter &amp; Ebene-3-/Apex-Bosse</h2>
                ${biomeRows}
                ${bossRows}
            `;
        }
    };

    if (typeof window !== 'undefined') window.WikiManual = WikiManual;
})();
