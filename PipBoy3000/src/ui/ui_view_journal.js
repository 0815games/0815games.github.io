// [2026-02-21 21:00:00] ui_view_journal.js - Complete (Wiki + Tracking Fix)

// SICHERHEIT: Zentrale Funktion für das Quest-Tracking (PIN-System 2.0)
if (typeof Game !== 'undefined' && !Game.trackQuest) {
    Game.trackQuest = function(qId, mode = 'toggle') {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        const navDa = typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function';
        if (!Array.isArray(this.state.pinnedQuestIds)) {
            this.state.pinnedQuestIds = this.state.trackedQuestId ? [this.state.trackedQuestId] : [];
        }
        const activeIds = new Set(Array.isArray(this.state.activeQuests) ? this.state.activeQuests.map(q => q && q.id).filter(Boolean) : []);
        this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => !activeIds.size || activeIds.has(id));
        if (this.state.trackedQuestId && !this.state.pinnedQuestIds.includes(this.state.trackedQuestId)) {
            this.state.pinnedQuestIds.unshift(this.state.trackedQuestId);
            if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
        }

        const applyNavForQuest = (targetId, clearOldId = null) => {
            if (!navDa) return;
            if (targetId) {
                const neu = Navigation.zielAusQuest(targetId);
                if (neu) {
                    Navigation.setzen(neu.x, neu.y);
                    Navigation.aktualisiere();
                    return;
                }
            }
            if (clearOldId && Navigation.stand) {
                const alt = Navigation.zielAusQuest(clearOldId);
                const akt = Navigation.stand();
                if (alt && akt && akt.x === alt.x && akt.y === alt.y) {
                    Navigation.loeschen();
                }
            }
        };

        if (mode === 'cycle') {
            if (this.state.pinnedQuestIds.length === 0) return;
            const curIdx = this.state.pinnedQuestIds.indexOf(this.state.trackedQuestId);
            const nextId = this.state.pinnedQuestIds[(curIdx + 1) % this.state.pinnedQuestIds.length];
            const prevId = this.state.trackedQuestId;
            this.state.trackedQuestId = nextId;
            applyNavForQuest(nextId, prevId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Fokus-Pin gewechselt.", "text-cyan-300");
        } else if (mode === 'focus') {
            if (!this.state.pinnedQuestIds.includes(qId)) {
                this.state.pinnedQuestIds.unshift(qId);
                if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
            }
            this.state.trackedQuestId = qId;
            applyNavForQuest(qId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Mission im Fokus angepinnt!", "text-yellow-400 font-bold");
        } else {
            // Standard 'toggle': Focus-Pin lösen (und ggf. zum nächsten Pin wechseln) oder neu anpinnen
            if (this.state.trackedQuestId === qId) {
                this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => id !== qId);
                const nextPinned = this.state.pinnedQuestIds[0] || null;
                this.state.trackedQuestId = nextPinned;
                applyNavForQuest(nextPinned, qId);
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log(nextPinned ? "Pin gelöst — nächster Pin im Fokus." : "Mission nicht mehr verfolgt.", "text-green-700");
                }
            } else {
                if (!this.state.pinnedQuestIds.includes(qId)) {
                    this.state.pinnedQuestIds.unshift(qId);
                    if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
                }
                this.state.trackedQuestId = qId;
                applyNavForQuest(qId);
                if (typeof UI !== 'undefined' && UI.log) UI.log("Mission angepinnt!", "text-yellow-400 font-bold");
            }
        }

        if (typeof this.saveGame === 'function') this.saveGame();

        if (typeof UI !== 'undefined') {
            if (UI.renderQuests && this.state.view === 'quests') UI.renderQuests(UI._questsTab);
            if (UI.updateQuestTracker) UI.updateQuestTracker();
            if (UI.update) UI.update();
        }
    };
}

Object.assign(UI, {

    renderWiki: function(category = 'monsters') {
        const content = document.getElementById('wiki-content');
        if(!content) return;

        const btnContainer = document.querySelector('#wiki-btn-monsters')?.parentElement;
        const ensureButton = (id, label, catName) => {
            if(btnContainer && !document.getElementById(id)) {
                const btn = document.createElement('button');
                btn.id = id;
                btn.className = "border border-green-500 px-2.5 py-0.5 text-xs font-bold whitespace-nowrap hover:bg-green-500 hover:text-black transition-colors text-green-500 shrink-0";
                btn.textContent = label;
                btn.onclick = () => UI.renderWiki(catName);
                btnContainer.appendChild(btn);
            }
        };
        
        ensureButton('wiki-btn-perks', 'PERKS', 'perks');
        ensureButton('wiki-btn-quests', 'QUESTS', 'quests');

        // Kategorie-Symbol kommt aus der zentralen Tabelle (ui_item_symbol.js).
        // Die Item-Zeilen selbst zeigen das Item-Bild, damit Wiki und Inventar
        // dasselbe Bild benutzen.
        const getIcon = (type) => UI.itemTypEmoji(type);

        const categories = ['manual', 'monsters', 'items', 'crafting', 'locs', 'perks', 'quests'];
        categories.forEach(cat => {
            const btn = document.getElementById(`wiki-btn-${cat}`);
            if(btn) {
                if(cat === category) {
                    btn.classList.add('bg-green-500', 'text-black');
                    btn.classList.remove('text-green-500');
                } else {
                    btn.classList.remove('bg-green-500', 'text-black');
                    btn.classList.add('text-green-500');
                }
            }
        });

        content.dataset.wikiCategory = category;
        if(category === 'manual') {
            content.innerHTML = `<section class="wiki-handbuch">
                <div class="wiki-tutorial-box"><div><strong>TUTORIAL &amp; TRAINING</strong><p>Alle Spielmechaniken lernen, am gespeicherten Fortschritt weitermachen, Minispiele üben oder das Koop-Zusammenspiel ansehen.</p></div>
                <div class="flex flex-wrap gap-2 shrink-0">
                    <button type="button" id="wiki-tutorial-start" class="action-button">TUTORIAL STARTEN / FORTSETZEN</button>
                    <button type="button" id="wiki-minigame-trainer" class="action-button border-cyan-500 text-cyan-300">🎮 MINISPIEL-TRAINING</button>
                    <button type="button" id="wiki-coop-tutorial" class="action-button border-cyan-400 text-cyan-200">🤝 KOOP-TUTORIAL</button>
                </div></div>
                <div id="wiki-handbuch-text" role="status">Lade Handbuch...</div></section>`;
            content.querySelector('#wiki-tutorial-start').onclick = () => UI.starteTutorialAusWiki();
            content.querySelector('#wiki-minigame-trainer').onclick = () => {
                if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
            };
            content.querySelector('#wiki-coop-tutorial').onclick = () => {
                if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
            };
            const ziel = content.querySelector('#wiki-handbuch-text');
            UI.ladeHandbuch().then(html => {
                if(document.getElementById('wiki-handbuch-text') === ziel && content.dataset.wikiCategory === 'manual') {
                    ziel.innerHTML = html;
                    if (typeof UI.aktiviereHandbuchInteraktion === 'function') UI.aktiviereHandbuchInteraktion(ziel);
                }
            }).catch(() => {
                if(document.getElementById('wiki-handbuch-text') === ziel && content.dataset.wikiCategory === 'manual') {
                    ziel.textContent = 'Handbuch konnte nicht geladen werden. Wähle den Reiter erneut, um es noch einmal zu versuchen.';
                }
            });
            return;
        }

        let html = '';

        if(category === 'monsters') {
            const metaMap = {
                radRoach:     { habitat: 'Ödland · Supermarkt · Ruinen', taktik: 'Fühler & weichen Bauch anvisieren; leichtes Einstiegsziel für Schrauben-Loot.' },
                moleRat:      { habitat: 'Ödland · Höhle · Straßenrand', taktik: 'Großer Schädel bietet ×2.0 Schaden bei guter Trefferchance.' },
                wildDog:      { habitat: 'Wälder · Ödland · Straßen', taktik: 'Beisskraft über Fangzähne stoppen oder Beine verkrüppeln.' },
                raider:       { habitat: 'Raider-Lager · Supermarkt · Stadt', taktik: 'Waffenarm verkrüppeln senkt Gegnerschaden; droppt Waffen zum Zerlegen.' },
                gecko:        { habitat: 'Wüste · Verstrahlter Wald', taktik: 'Flinkes Reptil; Rückenschuppen meiden und Kopf oder Bauch treffen.' },
                bloatfly:     { habitat: 'Sümpfe · Wald · Dschungel', taktik: 'Flügel bremsen Ausweichen massiv; niedriger HP-Pool, aber hoher Stichschaden.' },
                ghoul:        { habitat: 'Stadt · Supermarkt · Verstrahlte Zone', taktik: 'Beine früh verkrüppeln, sonst stürmt der wilde Ghul schnell heran.' },
                mirelurk:     { habitat: 'Sümpfe · Wasser · Dschungel', taktik: 'Panzer-Schale blockt Frontschaden! Gesichtsspalte oder AP-Durchschlag nutzen.' },
                protectron:   { habitat: 'Militärbunker · Supermarkt · Ruinen', taktik: 'Sensoren blenden oder mit EMP-Überladung (+30% Roboter-DMG) zerlegen.' },
                radScorpion:  { habitat: 'Die Glühende See · Höhle', taktik: 'Giftstachel früh entschärfen; Chitinpanzer erfordert präzise V.A.T.S.-Treffer.' },
                cazador:      { habitat: 'Dschungel · Gebirge · Wüste', taktik: 'Flügel sofort im V.A.T.S. anvisieren – ungebremst extrem tödlich!' },
                superMutant:  { habitat: 'Militärbunker · Raider-Lager · Stadt', taktik: 'Schwere Waffen durch Armtreffer bremsen; Kopfschüsse für ×2.0 Krit.' },
                nightstalker: { habitat: 'Höhle · Dschungel · Gebirge', taktik: 'Schneller Jäger: Beine verkrüppeln oder Kopfschuss mit Stabilisiert-Optik.' },
                gulper:       { habitat: 'Todes-Sümpfe · Dschungel', taktik: 'Rachen-Schwachstelle liefert hohen Bonus-Schaden und Säure-/Kleber-Loot.' },
                centaur:      { habitat: 'Glühende See · Höhle · RAD-Zone', taktik: 'Spuck-Tentakel ausschalten; droppt Nukleares Material und RadAway.' },
                gunner:       { habitat: 'Militärbunker · Funkturm · Stadt', taktik: 'Gut ausgerüsteter Schütze – Waffenarm oder Kopf priorisieren.' },
                yaoGuai:      { habitat: 'Verstrahlter Wald · Gebirge', taktik: 'Enorme Nahkampfwucht; Pranken verkrüppeln und Stimpacks bereithalten.' },
                sentryBot:    { habitat: 'Militärbunker · Funkturm', taktik: 'Schwere Panzerung! Fusionskern-Schwachstelle oder EMP-Überladung nutzen.' },
                deathclaw:    { habitat: 'Funkturm · Gebirge · Endzone', taktik: 'Apex-Raubtier! Zuerst Beine verkrüppeln, dann Bauch oder Kopf mit AP-Munition.' }
            };
            const dungeonNamen = {
                market: 'Supermarkt (S)',
                cave: 'Verstrahlte Höhle (H)',
                military: 'Militärbunker (A)',
                raider: 'Raider-Lager (R)',
                tower: 'Funkturm-Labyrinth (K)'
            };

            const entries = Object.entries(Game.monsters || {}).sort((a, b) => (a[1].minLvl || 1) - (b[1].minLvl || 1));
            const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                ? Object.entries(window.DungeonBosses.configs)
                : [];
            const apexBosses = (typeof window !== 'undefined' && window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES))
                ? window.WastelandApex.BOSSES
                : [];
            const totalBossCount = bossConfigs.length + apexBosses.length;

            if (entries.length === 0) {
                html = '<div class="text-gray-400 text-center mt-10">Keine Bestiarium-Daten verfügbar.</div>';
            } else {
                const killsMap = (Game.state && Game.state.bestiary && typeof Game.state.bestiary === 'object') ? Game.state.bestiary : {};
                const renderVatsBlock = (enemyId, enemyName, taktikText, dropsArr, killsCount = 0) => {
                    const parts = (typeof window !== 'undefined' && window.VatsSystem && typeof window.VatsSystem.getBodyParts === 'function')
                        ? window.VatsSystem.getBodyParts({ id: enemyId, name: enemyName })
                        : [];
                    const partsHtml = parts.map(p => {
                        const armorPct = Math.round((p.armor || 0) * 100);
                        const dmgMult = Number(p.dmgMod || p.dmgMult || 1).toFixed(2).replace(/\.00$/, '.0');
                        const hitMult = Number(p.hitMod || 1).toFixed(2).replace(/\.00$/, '.0');
                        const isWeak = Number(p.dmgMod || p.dmgMult || 1) >= 1.5;
                        const partCls = isWeak
                            ? 'border-yellow-600/80 bg-yellow-950/20'
                            : (armorPct >= 30 ? 'border-cyan-800/80 bg-cyan-950/20' : 'border-green-900/70 bg-black/60');
                        return `
                            <div class="border ${partCls} px-2 py-1.5 text-[11px] font-mono">
                                <div class="flex justify-between items-center gap-1">
                                    <span class="font-bold ${isWeak ? 'text-yellow-300' : 'text-green-200'}">${p.name}</span>
                                    <span class="${isWeak ? 'text-yellow-400 font-bold' : 'text-[#39ff14]'}">DMG ×${dmgMult}</span>
                                </div>
                                <div class="flex justify-between items-center text-[10px] text-gray-400 mt-0.5">
                                    <span>TREFFER ×${hitMult}</span>
                                    <span>${armorPct > 0 ? `PANZER ${armorPct}%` : 'UNGEPANZERT'}</span>
                                </div>
                                ${p.tag ? `<div class="text-[10px] text-cyan-300 mt-0.5 truncate">${p.tag}</div>` : ''}
                            </div>`;
                    }).join('');

                    const dropsHtml = (dropsArr && dropsArr.length > 0)
                        ? dropsArr.map(d => {
                            const isCaps = d.id === 'caps';
                            const item = Game.items && Game.items[d.id];
                            const name = isCaps ? 'Kronkorken' : (item ? item.name : d.id);
                            const icon = isCaps
                                ? '<span aria-hidden="true">💰</span>'
                                : (typeof UI.itemSymbol === 'function' ? UI.itemSymbol(d.id, item ? item.type : null, 'klein') : '');
                            const pctText = killsCount > 0 ? `${Math.round((d.c || 0) * 100)}%` : '??%';
                            const pctCls = killsCount > 0 ? 'text-yellow-400' : 'text-gray-400';
                            return `<span class="inline-flex items-center gap-1 border border-green-900/80 bg-black/70 px-1.5 py-0.5 text-[11px] text-green-200">${icon}<span>${name}</span><span class="${pctCls} font-mono">${pctText}</span></span>`;
                        }).join(' ')
                        : '<span class="text-xs text-gray-400">Keine Gegenstands-Drops</span>';

                    return `
                        <details class="bestiary-details border-t border-green-900/70 pt-2 mt-1">
                            <summary class="cursor-pointer list-none flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-yellow-300 select-none">
                                <span>🎯 V.A.T.S.-ANATOMIE (${parts.length} ZONEN) · BEUTE &amp; TAKTIK</span>
                                <span class="text-[10px] border border-cyan-800 px-1.5 py-0.5 text-cyan-400">SCAN ▾</span>
                            </summary>
                            <div class="mt-2 space-y-2">
                                ${taktikText ? `<div class="text-xs text-green-100 bg-green-950/30 border-l-2 border-yellow-500 pl-2 py-1"><span class="text-yellow-400 font-bold">TAKTIK:</span> ${taktikText}</div>` : ''}
                                ${parts.length > 0 ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${partsHtml}</div>` : ''}
                                <div class="pt-1">
                                    <div class="text-[10px] font-mono text-green-400 mb-1 uppercase flex items-center justify-between gap-2">
                                        <span>Bekannte Beute:</span>
                                        ${killsCount === 0 ? '<span class="text-gray-400">Nebel des Krieges: 1. Kill enthüllt %</span>' : ''}
                                    </div>
                                    <div class="flex flex-wrap gap-1.5">${dropsHtml}</div>
                                </div>
                            </div>
                        </details>`;
                };

                html += `
                    <div id="bestiary-controls" class="border border-green-700 bg-black/85 p-3 mb-3 space-y-2.5 sticky top-0 z-10">
                        <div class="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
                            <input id="bestiary-search" type="search" placeholder="BESTIARIUM DURCHSUCHEN (NAME, BIOM, KÖRPERTEIL, DROP)..." class="w-full sm:flex-1 bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                            <div class="flex items-center gap-1.5 shrink-0">
                                <span id="bestiary-count" class="text-[11px] font-mono text-yellow-300 border border-green-800 bg-green-950/40 px-2 py-1">${entries.length} KREATUREN · ${totalBossCount} BOSSE</span>
                                <button type="button" id="bestiary-toggle-scans" class="text-[11px] font-mono border border-cyan-700 text-cyan-300 hover:bg-cyan-950/50 px-2 py-1">SCANS AUF</button>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            <button type="button" data-bestiary-filter="all" class="bestiary-filter-btn text-[11px] font-mono border border-green-500 bg-green-500 text-black font-bold px-2 py-1">ALLE (${entries.length + totalBossCount})</button>
                            <button type="button" data-bestiary-filter="low" class="bestiary-filter-btn text-[11px] font-mono border border-green-700 text-green-300 hover:bg-green-900/40 px-2 py-1">LEICHT (LVL 1–3)</button>
                            <button type="button" data-bestiary-filter="mid" class="bestiary-filter-btn text-[11px] font-mono border border-yellow-700 text-yellow-300 hover:bg-yellow-900/30 px-2 py-1">MITTEL (LVL 4–6)</button>
                            <button type="button" data-bestiary-filter="high" class="bestiary-filter-btn text-[11px] font-mono border border-red-700 text-red-300 hover:bg-red-900/30 px-2 py-1">TÖDLICH (LVL 7+)</button>
                            <button type="button" data-bestiary-filter="boss" class="bestiary-filter-btn text-[11px] font-mono border border-red-500 text-red-300 hover:bg-red-900/40 px-2 py-1">☠️ DUNGEON-BOSSE (${bossConfigs.length})</button>
                            ${apexBosses.length > 0 ? `<button type="button" data-bestiary-filter="apex" class="bestiary-filter-btn text-[11px] font-mono border border-amber-500 text-amber-300 hover:bg-amber-900/40 px-2 py-1">👑 APEX-BOSSE (${apexBosses.length})</button>` : ''}
                        </div>
                    </div>
                    <div id="bestiary-empty" class="hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 p-4 text-sm font-mono">Keine Kreatur passt zu diesem Filter.</div>
                `;

                entries.forEach(([id, m]) => {
                    const meta = metaMap[id] || { habitat: 'Ödland', taktik: 'Im V.A.T.S. Schwachstellen suchen.' };
                    const minLvl = Number(m.minLvl || 1);
                    const tier = minLvl <= 3 ? 'low' : (minLvl <= 6 ? 'mid' : 'high');
                    const tierBadge = tier === 'low'
                        ? '<span class="text-[10px] font-mono border border-green-700 bg-green-950/60 text-green-300 px-1.5 py-0.5">GEFAHR: NIEDRIG</span>'
                        : (tier === 'mid'
                            ? '<span class="text-[10px] font-mono border border-yellow-700 bg-yellow-950/50 text-yellow-300 px-1.5 py-0.5">GEFAHR: MITTEL</span>'
                            : '<span class="text-[10px] font-mono border border-red-700 bg-red-950/60 text-red-300 px-1.5 py-0.5">GEFAHR: TÖDLICH</span>');
                    const cardBorder = tier === 'low'
                        ? 'border-green-800 hover:border-green-500'
                        : (tier === 'mid' ? 'border-yellow-800/80 hover:border-yellow-500' : 'border-red-800/80 hover:border-red-500');
                    const xpText = Array.isArray(m.xp) ? `${m.xp[0]}–${m.xp[1]}` : m.xp;
                    const kills = Number(killsMap[id] || 0);
                    const mastery = (typeof window !== 'undefined' && window.BestiaryMastery)
                        ? window.BestiaryMastery.getBonus(id, Game.state)
                        : { kills, tier: null, dmgPct: 0, critPct: 0, nextThreshold: 5 };
                    const masteryBadge = mastery.tier
                        ? `<span class="text-[10px] font-mono border border-cyan-500 bg-cyan-950/40 text-cyan-300 px-1.5 py-0.5">🏆 ${mastery.tier}: +${mastery.dmgPct}% DMG${mastery.critPct ? ` / +${mastery.critPct}% KRIT` : ''}</span>`
                        : (mastery.nextThreshold ? `<span class="text-[10px] font-mono text-gray-400">Bonus ab ${mastery.nextThreshold} Kills</span>` : '');
                    const parts = (typeof window !== 'undefined' && window.VatsSystem && typeof window.VatsSystem.getBodyParts === 'function')
                        ? window.VatsSystem.getBodyParts({ id, name: m.name })
                        : [];
                    const dropNames = (m.drops || []).map(d => (Game.items && Game.items[d.id] ? Game.items[d.id].name : d.id)).join(' ');
                    const searchIndex = `${m.name} ${id} ${meta.habitat} ${meta.taktik} ${parts.map(p => p.name + ' ' + (p.tag || '')).join(' ')} ${dropNames}`.toLowerCase();

                    html += `
                        <article data-monster-card="true" data-tier="${tier}" data-search="${searchIndex.replace(/"/g, '&quot;')}" class="border ${cardBorder} bg-black/85 p-3 mb-2.5 flex flex-col gap-2 transition-colors">
                            <div class="flex gap-3 items-start">
                                <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-green-700 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                    <img src="assets/monsters/${id}.jpg" alt="${m.name}" loading="lazy" class="w-full h-full object-cover opacity-90 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                    <span class="hidden text-3xl">👾</span>
                                    <span class="absolute top-0.5 left-0.5 w-2 h-2 border-t border-l border-[#39ff14]/80 pointer-events-none"></span>
                                    <span class="absolute bottom-0.5 right-0.5 w-2 h-2 border-b border-r border-[#39ff14]/80 pointer-events-none"></span>
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-green-900/60 pb-1">
                                        <div class="font-bold text-yellow-400 text-base sm:text-lg leading-tight">${m.name} ${m.isLegendary ? '<span class="text-amber-300">★</span>' : ''}</div>
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            ${tierBadge}
                                            <span class="text-xs font-mono bg-green-900 text-green-100 px-2 py-0.5">LVL ${minLvl}</span>
                                        </div>
                                    </div>
                                    <div class="text-[11px] font-mono text-cyan-300/90 mt-1 flex flex-wrap items-center justify-between gap-2">
                                        <span>📍 ${meta.habitat}</span>
                                        <span class="flex items-center gap-1.5 flex-wrap">
                                            ${kills > 0 ? `<span class="text-green-400">✔ ERLEGT: ${kills}</span>` : '<span class="text-gray-500">ERLEGT: 0</span>'}
                                            ${masteryBadge}
                                        </span>
                                    </div>
                                    <div class="grid grid-cols-4 gap-1.5 text-xs font-mono text-center bg-green-950/35 border border-green-900/50 p-1.5 mt-2">
                                        <div class="flex flex-col"><span class="text-[10px] text-gray-400">HP</span><span class="text-[#39ff14] font-bold">${m.hp}</span></div>
                                        <div class="flex flex-col"><span class="text-[10px] text-gray-400">DMG</span><span class="text-red-400 font-bold">${m.dmg}</span></div>
                                        <div class="flex flex-col"><span class="text-[10px] text-gray-400">XP</span><span class="text-cyan-400 font-bold">${xpText}</span></div>
                                        <div class="flex flex-col"><span class="text-[10px] text-gray-400">LOOT</span><span class="text-yellow-400 font-bold">~${m.loot}</span></div>
                                    </div>
                                </div>
                            </div>
                            ${renderVatsBlock(id, m.name, meta.taktik, m.drops, kills)}
                        </article>`;
                });

                if (bossConfigs.length > 0) {
                    html += `<div id="bestiary-boss-header" class="text-sm font-bold text-red-400 border-b border-red-700 pb-1 pt-2 mb-2 tracking-wider uppercase flex items-center justify-between">
                        <span>☠️ DUNGEON-ENDBOSSE (EBENE 3 TRESORWÄCHTER)</span>
                        <span class="text-[11px] font-mono text-yellow-400">GARANTIERTER MOD + LEGENDÄRES MODUL</span>
                    </div>`;
                    bossConfigs.forEach(([dType, cfg]) => {
                        const base = (Game.monsters && Game.monsters[cfg.baseId]) || { hp: 80, dmg: 15, xp: [40, 60], loot: 30, minLvl: 3, drops: [] };
                        const baseHp = Math.max(40, Math.floor(base.hp * cfg.hpMult));
                        const baseDmg = Math.max(6, Math.floor(base.dmg * cfg.dmgMult));
                        const bossXp = Array.isArray(base.xp)
                            ? `${Math.floor(base.xp[0] * cfg.xpMult)}–${Math.floor(base.xp[1] * cfg.xpMult)}`
                            : Math.floor((base.xp || 50) * cfg.xpMult);
                        const bossDrops = [
                            { id: cfg.dropMod, c: 1.0 },
                            { id: 'legendary_part', c: 1.0 },
                            ...(base.drops || [])
                        ];
                        const dLabel = dungeonNamen[dType] || dType.toUpperCase();
                        const bossSearch = `${cfg.name} ${base.name || cfg.baseId} ${dLabel} boss endboss ${cfg.dropMod}`.toLowerCase();
                        const baseKills = Number(killsMap[cfg.baseId] || 0);

                        html += `
                            <article data-monster-card="true" data-boss-card="true" data-tier="boss" data-search="${bossSearch.replace(/"/g, '&quot;')}" class="border border-red-600 bg-red-950/15 p-3 mb-2.5 flex flex-col gap-2">
                                <div class="flex gap-3 items-start">
                                    <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-red-500 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                        <img src="assets/monsters/${cfg.baseId}.jpg" alt="${cfg.name}" loading="lazy" class="w-full h-full object-cover opacity-95 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                        <span class="hidden text-3xl">☠️</span>
                                        <span class="absolute top-0.5 right-0.5 bg-red-800 text-yellow-200 text-[9px] font-mono px-1 border border-red-500">BOSS</span>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-red-900/70 pb-1">
                                            <div class="font-bold text-red-400 text-base sm:text-lg leading-tight">☠️ ${cfg.name}</div>
                                            <span class="text-[10px] font-mono border border-red-500 bg-red-950 text-red-200 px-2 py-0.5">EBENE 3 · ${dLabel}</span>
                                        </div>
                                        <div class="text-[11px] font-mono text-yellow-300 mt-1">Skaliert mit Spieler-Level · Basis-Typ: ${base.name || cfg.baseId}</div>
                                        <div class="grid grid-cols-4 gap-1.5 text-xs font-mono text-center bg-black/60 border border-red-900/50 p-1.5 mt-2">
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">BASIS-HP</span><span class="text-[#39ff14] font-bold">${baseHp}+</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">BASIS-DMG</span><span class="text-red-400 font-bold">${baseDmg}+</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">XP</span><span class="text-cyan-400 font-bold">${bossXp}</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">LOOT</span><span class="text-yellow-400 font-bold">×${cfg.lootMult}</span></div>
                                        </div>
                                    </div>
                                </div>
                                ${renderVatsBlock(cfg.baseId, cfg.name, `Bewacht die Tresor-Truhe im ${dLabel}. Erst nach dem Sieg öffnet sich die Truhe!`, bossDrops, Math.max(1, baseKills))}
                            </article>`;
                    });
                }

                if (apexBosses.length > 0) {
                    html += `<div id="bestiary-apex-header" class="text-sm font-bold text-amber-300 border-b border-amber-600 pb-1 pt-2 mb-2 tracking-wider uppercase flex items-center justify-between">
                        <span>👑 APEX-WELTBOSSE (ENDGAME · AB LVL 8 IN STAHL-ZITADELLE / BRETT)</span>
                        <span class="text-[11px] font-mono text-yellow-400">2× LEGENDÄRES MODUL + GARANTIE-UNIKAT/MOD</span>
                    </div>`;
                    apexBosses.forEach(ab => {
                        const base = (Game.monsters && Game.monsters[ab.baseMonsterId]) || { name: ab.baseMonsterId, drops: [] };
                        const apexXp = Array.isArray(ab.xp) ? `${ab.xp[0]}–${ab.xp[1]}` : ab.xp;
                        const apexDrops = [
                            { id: 'legendary_part', c: 1.0 },
                            ...(ab.bonusItem ? [{ id: ab.bonusItem, c: 1.0 }] : []),
                            ...(base.drops || [])
                        ];
                        const apexSearch = `${ab.name} ${ab.badge || ''} ${ab.desc || ''} ${base.name || ab.baseMonsterId} apex weltboss stahl-zitadelle`.toLowerCase();
                        const baseKills = Number(killsMap[ab.baseMonsterId] || 0);
                        html += `
                            <article data-apex-card="true" data-tier="apex" data-search="${apexSearch.replace(/"/g, '&quot;')}" class="border border-amber-500 bg-amber-950/15 p-3 mb-2.5 flex flex-col gap-2">
                                <div class="flex gap-3 items-start">
                                    <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-amber-500 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                        <img src="assets/monsters/${ab.baseMonsterId}.jpg" alt="${ab.name}" loading="lazy" class="w-full h-full object-cover opacity-95 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                        <span class="hidden text-3xl">👑</span>
                                        <span class="absolute top-0.5 right-0.5 bg-amber-800 text-yellow-200 text-[9px] font-mono px-1 border border-amber-400">APEX</span>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-amber-900/70 pb-1">
                                            <div class="font-bold text-amber-300 text-base sm:text-lg leading-tight">👑 ${ab.name}</div>
                                            <span class="text-[10px] font-mono border border-amber-500 bg-amber-950 text-amber-200 px-2 py-0.5">${ab.badge || `LVL ${ab.minLvl}+`}</span>
                                        </div>
                                        <div class="text-[11px] font-mono text-yellow-200/90 mt-1">${ab.desc || ''} · Basis-Typ: ${base.name || ab.baseMonsterId}</div>
                                        <div class="grid grid-cols-4 gap-1.5 text-xs font-mono text-center bg-black/60 border border-amber-900/50 p-1.5 mt-2">
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">HP</span><span class="text-[#39ff14] font-bold">${ab.hp}</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">DMG</span><span class="text-red-400 font-bold">${ab.dmg}</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">XP</span><span class="text-cyan-400 font-bold">${apexXp}</span></div>
                                            <div class="flex flex-col"><span class="text-[10px] text-gray-400">LOOT</span><span class="text-yellow-400 font-bold">~${ab.loot}</span></div>
                                        </div>
                                    </div>
                                </div>
                                ${renderVatsBlock(ab.baseMonsterId, ab.name, `${ab.desc} Aufspürbar über das Schwarze Brett oder die Stahl-Zitadelle ab Level ${ab.minLvl}.`, apexDrops, Math.max(1, baseKills))}
                            </article>`;
                    });
                }
            }
        } 
        else if (category === 'items') {
            const groups = {};
            if (Game.items) {
                html += `
                    <div class="border border-green-700 bg-black/85 p-2.5 mb-3 sticky top-0 z-10">
                        <input id="wiki-items-search" type="search" placeholder="ITEMS DURCHSUCHEN (NAME, TYP, EFFEKT, BESCHREIBUNG)..." class="w-full bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                    </div>`;
                Object.keys(Game.items).forEach(k => {
                    const i = Game.items[k];
                    if(!groups[i.type]) groups[i.type] = [];
                    groups[i.type].push({ ...i, id: i.id || k });
                });
                const order = ['weapon', 'weapon_mod', 'armor_mod', 'body', 'head', 'arms', 'legs', 'feet', 'back', 'consumable', 'ammo', 'grenade', 'tool', 'blueprint', 'component', 'rare', 'junk', 'quest', 'valuable'];
                const sortedKeys = Object.keys(groups).sort((a,b) => {
                    let ia = order.indexOf(a), ib = order.indexOf(b);
                    if(ia === -1) ia = 99; if(ib === -1) ib = 99;
                    return ia - ib;
                });
                sortedKeys.forEach(type => {
                    html += `<section data-item-group="${type}"><h3 class="text-base font-bold bg-green-900 text-[#39ff14] px-2 py-1 mt-4 mb-2 uppercase tracking-widest flex items-center gap-2 border-l-4 border-green-500 shadow-md">${getIcon(type)} ${type}</h3>`;
                    groups[type].sort((a,b) => a.name.localeCompare(b.name)).forEach(item => {
                        let stats = [];
                        if(item.cost) stats.push(`<span class="text-yellow-400">${item.cost} KK</span>`);
                        if(item.baseDmg) stats.push(`<span class="text-red-400">DMG ${item.baseDmg}</span>`);
                        if(item.def) stats.push(`<span class="text-green-400">DEF ${item.def}</span>`);
                        if(item.slots) stats.push(`<span class="text-amber-300">+${item.slots} SLOTS</span>`);
                        if(item.val && item.effect) stats.push(`<span class="text-blue-300">${item.effect.toUpperCase()} ${item.val > 0 ? '+' : ''}${item.val}</span>`);
                        if(item.bonus) stats.push(`<span class="text-cyan-300">${JSON.stringify(item.bonus).replace(/["{}]/g, '').replace(/:/g, '+')}</span>`);
                        const searchStr = `${item.name} ${item.type} ${item.desc || ''}`.toLowerCase().replace(/"/g, '&quot;');
                        html += `
                            <div data-wiki-item="true" data-search="${searchStr}" class="flex flex-col border-b border-green-900/50 py-3 hover:bg-green-900/20 px-2">
                                <div class="flex justify-between items-center gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        ${UI.itemSymbol(item.id, item.type, 'klein')}
                                        <span class="font-bold text-green-100 text-sm truncate">${item.name}</span>
                                    </div>
                                    <div class="text-xs font-mono flex gap-2 opacity-90 shrink-0">${stats.join(' | ')}</div>
                                </div>
                                <div class="text-sm text-gray-400 italic pl-2 border-l-2 border-green-700/50 mt-1">${item.desc || "Keine Daten."}</div>
                            </div>`;
                    });
                    html += `</section>`;
                });
            }
        } 
        else if (category === 'crafting') {
            if (Game.recipes && Game.recipes.length > 0) {
                const wbCount = Game.recipes.filter(r => r.type !== 'cooking').length;
                const cookCount = Game.recipes.filter(r => r.type === 'cooking').length;
                const bpCount = Game.recipes.filter(r => r.type !== 'cooking' && r.lvl > 1 && !(Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id))).length;
                html += `
                    <div class="border border-green-700 bg-black/85 p-2.5 mb-3 sticky top-0 z-10 space-y-2">
                        <input id="wiki-crafting-search" type="search" placeholder="BAUPLÄNE DURCHSUCHEN (PRODUKT ODER ZUTATEN)..." class="w-full bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                            <button type="button" data-crafting-filter="all" class="px-2 py-0.5 border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${Game.recipes.length})</button>
                            <button type="button" data-crafting-filter="workbench" class="px-2 py-0.5 border border-green-700 text-green-300 hover:border-[#39ff14]">🔧 WERKBANK (${wbCount})</button>
                            <button type="button" data-crafting-filter="cooking" class="px-2 py-0.5 border border-amber-700 text-amber-300 hover:border-amber-400">🔥 LAGERFEUER (${cookCount})</button>
                            ${bpCount > 0 ? `<button type="button" data-crafting-filter="locked" class="px-2 py-0.5 border border-yellow-700 text-yellow-300 hover:border-yellow-400">📜 UNBEKANNT (${bpCount})</button>` : ''}
                        </div>
                    </div>`;
                const methodMap = { roast: '🔥 BRATEN', stew: '🍲 EINTOPF', boil: '🧪 KOCHEN' };
                const list = [...Game.recipes].sort((a,b) => a.lvl - b.lvl);
                list.forEach(r => {
                    const isKnown = (Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id)) || r.lvl <= 1 || r.type === 'cooking';
                    const outId = r.out === 'AMMO' ? 'ammo' : r.out;
                    const item = Game.items[outId];
                    const qty = (r.count || 1) > 1 ? `${r.count}× ` : (r.out === 'AMMO' ? '10× ' : '');
                    const outName = r.out === "AMMO" ? "10× Munition" : `${qty}${item ? item.name : r.out}`;
                    const isCook = r.type === 'cooking';
                    const stationTag = isCook ? 'LAGERFEUER' : 'WERKBANK';
                    const methodLabel = isCook ? (methodMap[r.method] || '🔥 BRATEN') : '';
                    let reqs = Object.entries(r.req).map(([id, count]) => {
                        const iName = Game.items[id] ? Game.items[id].name : id;
                        return `${count}× ${iName}`;
                    }).join(', ');
                    const searchStr = `${outName} ${reqs} ${stationTag} ${methodLabel}`.toLowerCase().replace(/"/g, '&quot;');
                    html += `
                        <div data-wiki-recipe="true" data-station="${isCook ? 'cooking' : 'workbench'}" data-known="${isKnown ? '1' : '0'}" data-search="${searchStr}" class="border border-green-800 p-3 mb-2 bg-black flex justify-between items-center ${isKnown ? '' : 'opacity-50 grayscale'}">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 flex-wrap">
                                    ${UI.itemSymbol(outId, item ? item.type : null, 'mittel')}
                                    <div class="font-bold text-lg ${isKnown ? 'text-yellow-400' : 'text-gray-500'}">${outName}</div>
                                    <span class="text-[10px] font-mono px-1.5 py-0.5 border ${isCook ? 'border-amber-700 text-amber-300' : 'border-green-800 text-green-400'}">${stationTag}</span>
                                    ${methodLabel ? `<span class="text-[10px] font-mono px-1.5 py-0.5 border border-orange-700 text-orange-300">${methodLabel}</span>` : ''}
                                </div>
                                <div class="text-xs text-green-400 font-mono italic mt-1">Benötigt: ${reqs}</div>
                            </div>
                            <div class="flex flex-col items-end shrink-0 ml-2">
                                <span class="text-xs border border-green-700 px-2 py-0.5 text-green-200">LVL ${r.lvl}</span>
                                ${!isKnown ? '<span class="text-[10px] text-amber-400 font-bold mt-1">BAUPLAN / KOPFGELD</span>' : ''}
                            </div>
                        </div>`;
                });
            } else {
                html = '<div class="text-center text-gray-400 mt-10">Keine Baupläne in Datenbank.</div>';
            }
        } 
        else if (category === 'perks') {
            if(Game.perkDefs) {
                const catNames = { combat: '⚔️ KAMPF', survival: '🛡️ ÜBERLEBEN', craft: '🔧 HANDWERK' };
                const cntAll = Game.perkDefs.length;
                const cntCombat = Game.perkDefs.filter(p => p.cat === 'combat').length;
                const cntSurv = Game.perkDefs.filter(p => p.cat === 'survival').length;
                const cntCraft = Game.perkDefs.filter(p => p.cat === 'craft').length;
                html += `
                    <div class="border border-green-700 bg-black/85 p-3 mb-3 space-y-2">
                        <div class="text-xs font-mono text-green-300 leading-relaxed">
                            <b class="text-[#39ff14]">S.P.E.C.I.A.L. &amp; PERKS:</b> Start-Build mit 5 Presets oder freier <b class="text-yellow-300">35-Punkte</b>-Verteilung (Soft-Cap ab 10 = 2 Pkt/Stufe · Max 20). <b class="text-cyan-300">INT</b> gibt +2 % Bonus-XP ab Wert 7, <b class="text-cyan-300">AGI</b> stärkt Ausweichen &amp; Fluchtchance (35–90 %), <b class="text-cyan-300">Basis-STR</b> erweitert Slots, <b class="text-cyan-300">Effektiv-STR</b> stärkt Nahkampf. Alle <b class="text-yellow-300">2 Level</b> gibt es <b class="text-yellow-300">1 Perk-Punkt</b> für 17 Talente — jederzeit neu verteilbar per <b class="text-amber-300">🧬 Neural-Respec</b> in jeder Stadt-Klinik.
                        </div>
                        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                            <button type="button" data-wiki-perk-filter="all" class="px-2 py-0.5 border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${cntAll})</button>
                            <button type="button" data-wiki-perk-filter="combat" class="px-2 py-0.5 border border-red-700 text-red-300 hover:border-red-400">⚔️ KAMPF (${cntCombat})</button>
                            <button type="button" data-wiki-perk-filter="survival" class="px-2 py-0.5 border border-cyan-700 text-cyan-300 hover:border-cyan-400">🛡️ ÜBERLEBEN (${cntSurv})</button>
                            <button type="button" data-wiki-perk-filter="craft" class="px-2 py-0.5 border border-amber-700 text-amber-300 hover:border-amber-400">🔧 HANDWERK (${cntCraft})</button>
                        </div>
                    </div>`;
                Game.perkDefs.forEach(p => {
                    const lvl = Game.getPerkLevel(p.id);
                    const has = lvl > 0;
                    const cat = p.cat || 'survival';
                    html += `
                        <div data-wiki-perk="true" data-perk-cat="${cat}" class="flex gap-3 border ${has ? 'border-yellow-500 bg-yellow-900/20' : 'border-green-800/50 bg-black'} p-4 mb-2 items-center">
                            <div class="text-4xl filter drop-shadow-[0_0_5px_rgba(0,255,0,0.5)]">${p.icon || '🌟'}</div>
                            <div class="min-w-0 flex-1">
                                <div class="font-bold ${has ? 'text-yellow-400' : 'text-green-300'} text-lg flex flex-wrap items-center gap-2">
                                    <span>${p.name}</span>
                                    <span class="text-[10px] font-mono border border-green-800 text-green-400 px-1.5 py-0.5">${catNames[cat] || cat}</span>
                                    <span class="text-[10px] ${has ? 'bg-yellow-500 text-black' : 'border border-green-800 text-green-500'} px-1.5 py-0.5 rounded font-bold font-mono">STUFE ${lvl}/${p.max}</span>
                                </div>
                                <div class="text-sm text-green-100 mt-1 leading-snug">${p.desc}</div>
                            </div>
                        </div>`;
                });
            } else {
                html = '<div class="text-center text-gray-400 p-4">Keine Perks gefunden.</div>';
            }
        } 
        else if (category === 'locs') {
             const locs = Game.locations || window.GameData.locations || [];
             if(locs.length === 0) {
                 html = '<div class="text-center text-gray-400 mt-10">Keine Ortsdaten gefunden.</div>';
             } else {
                locs.forEach(l => {
                    html += `
                        <div class="mb-4 border-l-4 border-green-500 pl-4 py-2 bg-black/60">
                            <div class="flex justify-between items-center mb-1">
                                <span class="font-bold text-cyan-300 text-lg tracking-wider">${l.name}</span>
                                <span class="font-mono text-xs text-yellow-500 bg-black px-1 border border-yellow-800 flex items-center">${l.coord}</span>
                            </div>
                            <div class="text-sm text-green-100 leading-relaxed">${l.desc}</div>
                        </div>`;
                });
             }
        }
        else if (category === 'quests') {
            if(Game.questDefs) {
                const completedSet = new Set((Game.state && Array.isArray(Game.state.completedQuests)) ? Game.state.completedQuests : []);
                const activeSet = new Set((Game.state && Array.isArray(Game.state.activeQuests)) ? Game.state.activeQuests.map(aq => aq && aq.id).filter(Boolean) : []);
                const totalQ = Game.questDefs.length;
                const activeCount = Game.questDefs.filter(q => activeSet.has(q.id)).length;
                const doneCount = Game.questDefs.filter(q => completedSet.has(q.id)).length;
                const uniqueCount = Game.questDefs.filter(q => q.isSpecialUnique || (q.reward && q.reward.uniqueItem)).length;
                html += `
                    <div class="border border-green-700 bg-black/85 p-2.5 mb-3 sticky top-0 z-10 space-y-2">
                        <input id="wiki-quests-search" type="search" placeholder="QUESTS DURCHSUCHEN (TITEL, ZIEL, BELOHNUNG)..." class="w-full bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                            <button type="button" data-wiki-quest-filter="all" class="px-2 py-0.5 border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${totalQ})</button>
                            <button type="button" data-wiki-quest-filter="active" class="px-2 py-0.5 border border-cyan-700 text-cyan-300 hover:border-cyan-400">● AKTIV (${activeCount})</button>
                            <button type="button" data-wiki-quest-filter="done" class="px-2 py-0.5 border border-green-700 text-green-300 hover:border-green-400">✓ ERLEDIGT (${doneCount})</button>
                            <button type="button" data-wiki-quest-filter="unique" class="px-2 py-0.5 border border-yellow-700 text-yellow-300 hover:border-yellow-400">★ UNIKATE (${uniqueCount})</button>
                        </div>
                    </div>`;
                Game.questDefs.forEach(q => {
                    const isDone = completedSet.has(q.id);
                    const isActive = !isDone && activeSet.has(q.id);
                    const isUnique = Boolean(q.isSpecialUnique || (q.reward && q.reward.uniqueItem));
                    const zielLabel = q.type === 'multi_trial' && Array.isArray(q.steps)
                        ? q.steps.map(s => `${s.max}× ${s.label}`).join(' · ')
                        : (q.target || (q.reqItems ? Object.entries(q.reqItems).map(([id, n]) => `${n}x ${Game.items?.[id]?.name || id}`).join(', ') : '—'));
                    const uniqueBadge = q.reward?.uniqueItem
                        ? `<span class="text-[10px] bg-yellow-950 text-yellow-300 border border-yellow-600 px-2 py-0.5 rounded font-bold">★ ${Game.items?.[q.reward.uniqueItem]?.name || q.reward.uniqueItem}</span>`
                        : '';
                    const statusBadge = isDone
                        ? '<span class="text-[10px] bg-[#39ff14] text-black px-1.5 py-0.5 rounded font-bold font-mono">✓ ERLEDIGT</span>'
                        : (isActive
                            ? '<span class="text-[10px] border border-cyan-500 text-cyan-300 px-1.5 py-0.5 rounded font-bold font-mono">● AKTIV</span>'
                            : '');
                    const rewParts = [];
                    if (q.reward?.xp) rewParts.push(`${q.reward.xp} XP`);
                    if (q.reward?.caps) rewParts.push(`${q.reward.caps} KK`);
                    if (Array.isArray(q.reward?.items)) {
                        q.reward.items.forEach(it => rewParts.push(`${it.c || 1}× ${Game.items?.[it.id]?.name || it.id}`));
                    }
                    if (q.unlockCompanion) rewParts.push(`Begleiter: ${q.unlockCompanion.toUpperCase()}`);
                    const rewText = rewParts.length ? rewParts.join(' · ') : '—';
                    const searchStr = `${q.title} ${q.desc} ${zielLabel} ${rewText} ${q.type}`.toLowerCase().replace(/"/g, '&quot;');
                    html += `
                        <div data-wiki-quest="true" data-quest-status="${isDone ? 'done' : (isActive ? 'active' : 'open')}" data-quest-unique="${isUnique ? '1' : '0'}" data-search="${searchStr}" class="border ${isDone ? 'border-green-700/70 bg-green-950/15' : (q.isSpecialUnique ? 'border-yellow-700 bg-black/60' : 'border-green-800 bg-black/60')} p-3 mb-2">
                            <div class="flex flex-wrap justify-between items-center gap-2 mb-1">
                                <span class="font-bold ${isDone ? 'text-[#39ff14]' : 'text-yellow-400'} text-base">${q.title}</span>
                                <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                                    ${statusBadge}
                                    ${uniqueBadge}
                                    <span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded font-mono">Min-Lvl: ${q.minLvl}</span>
                                </div>
                            </div>
                            <div class="text-sm text-green-100 italic mb-2">${q.desc}</div>
                            <div class="text-xs text-gray-400 font-mono space-y-0.5">
                                <div>Typ: ${q.type.toUpperCase()} | Ziel: ${zielLabel}</div>
                                <div class="text-cyan-300/90">Belohnung: ${rewText}</div>
                            </div>
                        </div>
                    `;
                });
            } else {
                html = '<div class="text-center text-gray-400 p-4">Keine Quests in Datenbank.</div>';
            }
        }

        content.innerHTML = html;

        if (category === 'monsters') {
            const searchEl = content.querySelector('#bestiary-search');
            const filterBtns = Array.from(content.querySelectorAll('.bestiary-filter-btn'));
            const cards = Array.from(content.querySelectorAll('[data-monster-card], [data-apex-card]'));
            const countEl = content.querySelector('#bestiary-count');
            const emptyEl = content.querySelector('#bestiary-empty');
                const bossHeader = content.querySelector('#bestiary-boss-header');
                const apexHeader = content.querySelector('#bestiary-apex-header');
                const toggleScansBtn = content.querySelector('#bestiary-toggle-scans');
                let activeTier = 'all';

                const applyBestiaryFilter = () => {
                    const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
                    let visibleMonsters = 0;
                    let visibleDungeonBosses = 0;
                    let visibleApexBosses = 0;
                    cards.forEach(card => {
                        const tier = card.dataset.tier;
                        const txt = card.dataset.search || '';
                        const tierOk = activeTier === 'all' || tier === activeTier;
                        const textOk = !q || txt.includes(q);
                        const show = tierOk && textOk;
                        card.classList.toggle('hidden', !show);
                        if (show) {
                            if (card.dataset.apexCard === 'true') visibleApexBosses++;
                            else if (card.dataset.bossCard === 'true') visibleDungeonBosses++;
                            else visibleMonsters++;
                        }
                    });
                    const visibleBosses = visibleDungeonBosses + visibleApexBosses;
                    if (bossHeader) bossHeader.classList.toggle('hidden', visibleDungeonBosses === 0);
                    if (apexHeader) apexHeader.classList.toggle('hidden', visibleApexBosses === 0);
                    if (emptyEl) emptyEl.classList.toggle('hidden', (visibleMonsters + visibleBosses) > 0);
                    if (countEl) countEl.textContent = `${visibleMonsters} KREATUREN · ${visibleBosses} BOSSE`;
                };

            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    activeTier = btn.dataset.bestiaryFilter || 'all';
                    filterBtns.forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('bg-green-500', on);
                        b.classList.toggle('text-black', on);
                        b.classList.toggle('font-bold', on);
                    });
                    applyBestiaryFilter();
                });
            });

            if (searchEl) searchEl.addEventListener('input', applyBestiaryFilter);

            if (toggleScansBtn) {
                let allOpen = false;
                toggleScansBtn.addEventListener('click', () => {
                    allOpen = !allOpen;
                    content.querySelectorAll('.bestiary-details').forEach(d => { d.open = allOpen; });
                    toggleScansBtn.textContent = allOpen ? 'SCANS ZU' : 'SCANS AUF';
                });
            }
        } else if (category === 'items') {
            const searchEl = content.querySelector('#wiki-items-search');
            if (searchEl) {
                searchEl.addEventListener('input', () => {
                    const q = searchEl.value.trim().toLowerCase();
                    content.querySelectorAll('[data-item-group]').forEach(group => {
                        let any = false;
                        group.querySelectorAll('[data-wiki-item]').forEach(row => {
                            const show = !q || (row.dataset.search || '').includes(q);
                            row.classList.toggle('hidden', !show);
                            if (show) any = true;
                        });
                        group.classList.toggle('hidden', !any);
                    });
                });
            }
        } else if (category === 'crafting') {
            const searchEl = content.querySelector('#wiki-crafting-search');
            const filterBtns = content.querySelectorAll('[data-crafting-filter]');
            let activeStationFilter = 'all';
            const applyCraftingFilter = () => {
                const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
                content.querySelectorAll('[data-wiki-recipe]').forEach(card => {
                    const matchSearch = !q || (card.dataset.search || '').includes(q);
                    const matchFilter = activeStationFilter === 'all'
                        || (activeStationFilter === 'locked' && card.dataset.known === '0')
                        || card.dataset.station === activeStationFilter;
                    card.classList.toggle('hidden', !(matchSearch && matchFilter));
                });
            };
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    activeStationFilter = btn.dataset.craftingFilter || 'all';
                    filterBtns.forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('bg-[#39ff14]', on);
                        b.classList.toggle('text-black', on);
                        b.classList.toggle('font-bold', on);
                    });
                    applyCraftingFilter();
                });
            });
            if (searchEl) searchEl.addEventListener('input', applyCraftingFilter);
        } else if (category === 'perks') {
            const perkBtns = content.querySelectorAll('[data-wiki-perk-filter]');
            perkBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const f = btn.dataset.wikiPerkFilter || 'all';
                    perkBtns.forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('bg-[#39ff14]', on);
                        b.classList.toggle('text-black', on);
                        b.classList.toggle('font-bold', on);
                    });
                    content.querySelectorAll('[data-wiki-perk]').forEach(card => {
                        card.classList.toggle('hidden', f !== 'all' && card.dataset.perkCat !== f);
                    });
                });
            });
        } else if (category === 'quests') {
            const searchEl = content.querySelector('#wiki-quests-search');
            const filterBtns = content.querySelectorAll('[data-wiki-quest-filter]');
            let activeQFilter = 'all';
            const applyQuestFilter = () => {
                const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
                content.querySelectorAll('[data-wiki-quest]').forEach(card => {
                    const matchSearch = !q || (card.dataset.search || '').includes(q);
                    const matchFilter = activeQFilter === 'all'
                        || (activeQFilter === 'unique' && card.dataset.questUnique === '1')
                        || card.dataset.questStatus === activeQFilter;
                    card.classList.toggle('hidden', !(matchSearch && matchFilter));
                });
            };
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    activeQFilter = btn.dataset.wikiQuestFilter || 'all';
                    filterBtns.forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('bg-[#39ff14]', on);
                        b.classList.toggle('text-black', on);
                        b.classList.toggle('font-bold', on);
                    });
                    applyQuestFilter();
                });
            });
            if (searchEl) searchEl.addEventListener('input', applyQuestFilter);
        }
    },

    starteTutorialAusWiki: async function() {
        const spielstand = Game.state;
        await UI.switchView('map');
        if(Game.state === spielstand && spielstand && spielstand.view === 'map') UI.starteTutorial();
    },

    renderNotebook: function(container) {
        const list = container || document.getElementById('quest-list');
        if (!list || !Game || !Game.state) return;
        if (!Array.isArray(Game.state.notebook)) Game.state.notebook = [];
        list.innerHTML = '';

        const form = document.createElement('div');
        form.className = 'border border-green-800 bg-black/70 p-2.5 flex flex-col sm:flex-row gap-2';
        form.innerHTML = `
            <input type="text" id="notebook-custom-input" maxlength="140" placeholder="Eigene Notiz ins Pip-Boy-Notizbuch schreiben..." class="flex-1 bg-[#021202] border border-green-700 text-green-200 px-2.5 py-1.5 text-sm font-mono focus:outline-none focus:border-[#39ff14]">
            <button type="button" id="notebook-custom-add" class="action-button px-3 py-1 text-xs font-bold border-[#39ff14] text-[#39ff14] shrink-0">+ NOTIEREN</button>
        `;
        form.querySelector('#notebook-custom-add').onclick = () => {
            const inp = form.querySelector('#notebook-custom-input');
            const val = inp ? inp.value.trim() : '';
            if (!val) return;
            if (typeof Game.addNotebookNote === 'function') {
                Game.addNotebookNote({
                    id: `custom_${Date.now()}`,
                    title: 'Eigene Notiz',
                    text: val,
                    sectorX: Game.state.sector ? Game.state.sector.x : null,
                    sectorY: Game.state.sector ? Game.state.sector.y : null,
                    source: 'Eigener Eintrag',
                    category: 'notiz'
                });
                if (typeof Game.saveGame === 'function') Game.saveGame();
            }
            this.renderQuests('notebook');
        };
        list.appendChild(form);

        const notes = Game.state.notebook;
        if (notes.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'border border-green-900 bg-black/60 p-4 text-center text-sm text-green-500 italic';
            empty.textContent = 'Noch keine Notizen vorhanden. Frage Ödland-Wanderer, Siedler oder Karawanen-Späher nach Gerüchten!';
            list.appendChild(empty);
            return;
        }

        notes.forEach((note, idx) => {
            if (!note) return;
            const hasCoords = Number.isInteger(note.sectorX) && Number.isInteger(note.sectorY);
            const sk = hasCoords ? `${note.sectorX},${note.sectorY}` : null;
            const discovered = !!(sk && Game.state.discoveredPOIs && Array.isArray(Game.state.discoveredPOIs[sk]) && Game.state.discoveredPOIs[sk].length > 0);
            const card = document.createElement('div');
            card.className = 'border border-green-700 bg-[#020d02] p-3 space-y-1.5';
            const esc = (s) => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
            card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">${esc(note.source)}</div>
                        <div class="text-lg font-vt323 text-yellow-300 leading-tight">${esc(note.title)}</div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${hasCoords ? `<span class="text-xs font-mono px-1.5 py-0.5 border ${discovered ? 'border-green-500 text-[#39ff14]' : 'border-yellow-600 text-yellow-300'}">${discovered ? '✓ ENTDECKT' : `[${note.sectorX},${note.sectorY}]`}</span>` : ''}
                        <button type="button" data-note-del="${idx}" class="action-button px-2 py-0.5 text-[11px] border-red-800 text-red-400" style="min-height: 1.6rem; margin: 0;" title="Eintrag löschen">✕</button>
                    </div>
                </div>
                <div class="text-sm text-green-200/90 leading-snug">${esc(note.text)}</div>
                ${hasCoords ? `<div class="flex justify-end pt-1"><button type="button" data-note-nav="${idx}" class="action-button px-2.5 py-1 text-xs border-[#39ff14] text-[#39ff14]" style="min-height: 1.75rem; margin: 0;">🎯 ANPEILEN [${note.sectorX},${note.sectorY}]</button></div>` : ''}
            `;
            card.querySelector(`[data-note-del="${idx}"]`).onclick = () => {
                Game.state.notebook.splice(idx, 1);
                if (typeof Game.saveGame === 'function') Game.saveGame();
                this.renderQuests('notebook');
            };
            const navBtn = card.querySelector(`[data-note-nav="${idx}"]`);
            if (navBtn) {
                navBtn.onclick = () => {
                    if (typeof Navigation !== 'undefined' && typeof Navigation.setzen === 'function') {
                        Navigation.setzen(note.sectorX, note.sectorY);
                        Navigation.aktualisiere();
                    }
                    if (typeof UI.log === 'function') UI.log(`Notizbuch-Ziel gesetzt: [${note.sectorX}, ${note.sectorY}]`, 'text-[#39ff14]');
                    UI.switchView('worldmap');
                };
            }
            list.appendChild(card);
        });
    },

    renderQuests: function(tab) {
        const list = document.getElementById('quest-list');
        if(!list) return;
        const activeTab = tab === 'notebook' ? 'notebook' : 'quests';
        this._questsTab = activeTab;
        const qBtn = document.getElementById('quests-tab-btn');
        const nBtn = document.getElementById('notebook-tab-btn');
        const titleEl = document.getElementById('quests-view-title');
        if (titleEl) titleEl.textContent = activeTab === 'notebook' ? 'NOTIZBUCH' : 'AKTIVE AUFGABEN';
        if (qBtn) {
            qBtn.setAttribute('aria-selected', String(activeTab === 'quests'));
            qBtn.className = activeTab === 'quests'
                ? 'action-button px-3 py-1 text-sm font-bold bg-[#39ff14] text-black border-[#39ff14]'
                : 'action-button px-3 py-1 text-sm font-bold border-green-800 text-green-400';
        }
        if (nBtn) {
            const noteCount = Array.isArray(Game?.state?.notebook) ? Game.state.notebook.length : 0;
            nBtn.textContent = noteCount > 0 ? `📓 NOTIZBUCH (${noteCount})` : '📓 NOTIZBUCH';
            nBtn.setAttribute('aria-selected', String(activeTab === 'notebook'));
            nBtn.className = activeTab === 'notebook'
                ? 'action-button px-3 py-1 text-sm font-bold bg-[#39ff14] text-black border-[#39ff14]'
                : 'action-button px-3 py-1 text-sm font-bold border-green-800 text-green-400';
        }
        list.innerHTML = '';
        if (activeTab === 'notebook') {
            this.renderNotebook(list);
            return;
        }

        // PIN-System 2.0 Übersicht für bis zu 3 angepinnte Missionen
        const activeQuestsArr = Array.isArray(Game.state.activeQuests) ? Game.state.activeQuests : [];
        const rawPins = Array.isArray(Game.state.pinnedQuestIds)
            ? Game.state.pinnedQuestIds
            : (Game.state.trackedQuestId ? [Game.state.trackedQuestId] : []);
        const pinnedIds = rawPins.filter(id => activeQuestsArr.some(aq => aq && aq.id === id));
        if (Game.state.trackedQuestId && !pinnedIds.includes(Game.state.trackedQuestId) && activeQuestsArr.some(aq => aq && aq.id === Game.state.trackedQuestId)) {
            pinnedIds.unshift(Game.state.trackedQuestId);
        }
        if (pinnedIds.length > 0) {
            const focusId = Game.state.trackedQuestId && pinnedIds.includes(Game.state.trackedQuestId)
                ? Game.state.trackedQuestId
                : pinnedIds[0];
            const focusDef = (Game.questDefs || []).find(d => d.id === focusId);
            const focusActive = activeQuestsArr.find(q => q && q.id === focusId);
            const focusPct = focusActive && focusActive.max > 0 ? Math.min(100, Math.round((focusActive.progress / focusActive.max) * 100)) : 0;
            const focusNav = (typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function')
                ? Navigation.zielAusQuest(focusId)
                : null;
            const pinChips = pinnedIds.map(id => {
                const d = (Game.questDefs || []).find(x => x.id === id);
                const isFocus = id === focusId;
                return `<button type="button" onclick="Game.trackQuest('${id}', 'focus')" class="px-2 py-0.5 text-[11px] font-mono border ${isFocus ? 'border-yellow-400 bg-yellow-950/50 text-yellow-300 font-bold' : 'border-green-800 text-green-400 hover:border-green-500'} truncate max-w-[180px]">${isFocus ? '★' : '📌'} ${(d && d.title) || id}</button>`;
            }).join('');

            const pinBar = document.createElement('section');
            pinBar.id = 'quests-pin-bar';
            pinBar.className = 'border border-yellow-500/80 bg-[#051405] p-3 mb-4 shadow-[0_0_12px_rgba(250,204,21,0.18)] flex flex-col gap-2';
            pinBar.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-bold tracking-widest text-yellow-400 uppercase">📌 ANGEPINNTE MISSIONEN (${pinnedIds.length}/3)</span>
                    <div class="flex flex-wrap gap-1.5">${pinChips}</div>
                </div>
                ${focusDef ? `
                <div class="flex flex-wrap items-center justify-between gap-2 border-t border-green-900/70 pt-2">
                    <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-[#39ff14] truncate">${focusDef.title} (${focusActive ? `${focusActive.progress}/${focusActive.max}` : '0/1'})</div>
                        <div class="w-full h-1.5 bg-green-950 mt-1 overflow-hidden"><div class="h-full bg-yellow-400" style="width:${focusPct}%"></div></div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${focusNav ? `<button type="button" onclick="Game.trackQuest('${focusId}', 'focus'); UI.switchView('worldmap');" class="action-button px-2.5 py-1 text-xs border-cyan-500 text-cyan-300 font-bold">🧭 KARTE [${focusNav.x},${focusNav.y}]</button>` : ''}
                        <button type="button" onclick="Game.trackQuest('${focusId}')" class="action-button px-2.5 py-1 text-xs border-red-700 text-red-400 font-bold">✕ LÖSEN</button>
                    </div>
                </div>` : ''}
            `;
            list.appendChild(pinBar);
        }

        // Das Tutorial ist eine besondere Mission: ihr Fortschritt kommt aus
        // dem Tutorial-Spielstand, nicht aus den Kampagnen-Questzaehlern.
        const tut = typeof Tutorial !== 'undefined' && Tutorial.missionsstand
            ? Tutorial.missionsstand() : null;
        if (tut) {
            const karte = document.createElement('section');
            karte.id = 'tutorial-mission';
            karte.className = 'border-l-4 border-green-400 bg-black/80 pl-4 pr-3 py-3 mb-4';
            const tutPct = tut.gesamt > 0 ? Math.min(100, Math.round((tut.erledigt / tut.gesamt) * 100)) : 100;
            if (tut.fertig) {
                karte.innerHTML = `<div class="flex flex-wrap justify-between items-center gap-2">
                        <div class="text-green-400 font-bold">✔ TUTORIAL – ABGESCHLOSSEN</div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" class="action-button text-xs px-2.5 py-1 border-cyan-500 text-cyan-300" data-tutorial-minispiele>🎮 MINISPIEL-TRAINING</button>
                            <button type="button" class="action-button text-xs px-2.5 py-1 border-cyan-400 text-cyan-200" data-tutorial-coop>🤝 KOOP-TUTORIAL</button>
                            <button type="button" class="action-button text-xs px-2.5 py-1" data-tutorial-wiederholen>WIEDERHOLEN</button>
                        </div>
                    </div>`;
                karte.querySelector('[data-tutorial-wiederholen]').addEventListener('click', () => {
                    if (typeof Game !== 'undefined' && Game.state) {
                        Game.state.tutorial = null;
                        Game.state.tutorialSchritt = 0;
                    }
                    UI.starteTutorial();
                });
                karte.querySelector('[data-tutorial-minispiele]').addEventListener('click', () => {
                    if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
                });
                karte.querySelector('[data-tutorial-coop]').addEventListener('click', () => {
                    if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
                });
            } else {
                karte.innerHTML = `<div class="text-yellow-400 font-bold">◉ TUTORIAL – KOMPLETT-EINWEISUNG</div>
                    <div class="text-green-100 text-sm mt-2">Lerne Steuerung, Quickbar, Inventar &amp; Basisausrüstung, Aufgaben &amp; Notizbuch, alle 7 Minispiele, Charakter &amp; Loadouts, Weltkarte, Zelt-Lager, V.A.T.S. 2.0, alle 3 Städte, Werkbank-Modding, Dungeons, Einstellungen &amp; Koop.</div>
                    <div class="w-full bg-gray-800 border border-gray-600 h-2.5 mt-2 rounded-sm overflow-hidden">
                        <div class="bg-[#39ff14] h-full transition-all duration-300" style="width: ${tutPct}%"></div>
                    </div>
                    <div class="text-yellow-200 text-sm mt-1.5 font-mono">Fortschritt: ${tut.erledigt} / ${tut.gesamt} · ${tut.titel}</div>
                    <div class="flex flex-wrap gap-2 mt-3">
                        <button type="button" class="action-button" data-tutorial-fortsetzen>TUTORIAL FORTSETZEN</button>
                        <button type="button" class="action-button text-xs border-cyan-500 text-cyan-300" data-tutorial-minispiele>🎮 MINISPIEL-TRAINING</button>
                        <button type="button" class="action-button text-xs border-cyan-400 text-cyan-200" data-tutorial-coop>🤝 KOOP-TUTORIAL</button>
                        <button type="button" class="action-button text-xs border-green-700 text-green-400" data-tutorial-abschliessen>ALS ERLEDIGT MARKIEREN</button>
                    </div>`;
                karte.querySelector('[data-tutorial-fortsetzen]').addEventListener('click', () => UI.starteTutorial());
                karte.querySelector('[data-tutorial-minispiele]').addEventListener('click', () => {
                    if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
                });
                karte.querySelector('[data-tutorial-coop]').addEventListener('click', () => {
                    if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
                });
                karte.querySelector('[data-tutorial-abschliessen]').addEventListener('click', () => {
                    if (typeof Tutorial !== 'undefined' && Tutorial.beenden) Tutorial.beenden();
                });
            }
            list.appendChild(karte);
        }

        const chains = []; 
        const sideQuests = [];
        const specialUniqueQuests = [];
        const processedIds = new Set();
        const allDefs = Game.questDefs || [];
        allDefs.forEach(q => {
            if (q && q.isSpecialUnique) {
                specialUniqueQuests.push(q);
                processedIds.add(q.id);
            }
        });
        const findNext = (currentId) => allDefs.find(q => !processedIds.has(q.id) && q.preReq === currentId);
        const roots = allDefs.filter(q => !processedIds.has(q.id) && !q.preReq);

        roots.forEach(root => {
            const chain = [root];
            processedIds.add(root.id);
            let current = root;
            let next = findNext(current.id);
            while(next) {
                chain.push(next);
                processedIds.add(next.id);
                current = next;
                next = findNext(current.id);
            }
            if(chain.length > 1) chains.push(chain);
            else sideQuests.push(root);
        });

        allDefs.forEach(q => {
            if(!processedIds.has(q.id)) sideQuests.push(q);
        });

        const renderQuestCard = (def, status, isCompact = false) => {
            const activeData = Game.state.activeQuests.find(q => q.id === def.id);
            const isDone = status === 'done';
            const isLocked = status === 'locked';
            const isTracked = Game.state.trackedQuestId === def.id;
            const isSecondaryPin = !isTracked && Array.isArray(Game.state.pinnedQuestIds) && Game.state.pinnedQuestIds.includes(def.id);
            
            let colorClass = isDone ? "text-gray-400 line-through" : (isLocked ? "text-gray-400" : "text-yellow-400");
            let iconColor = isDone ? "text-green-600" : (isLocked ? "text-red-500" : "text-yellow-400 animate-pulse");
            let icon = isDone ? "✔" : (isLocked ? "🔒" : "◉");

            let pct = 0;
            let detailHtml = "";
            const navZiel = (activeData && typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function')
                ? Navigation.zielAusQuest(def.id)
                : null;
            if(activeData) {
                pct = activeData.max > 0 ? Math.min(100, Math.floor((activeData.progress / activeData.max) * 100)) : 0;
                
                if(def.type === 'collect_multi') {
                     const details = Object.entries(def.reqItems).map(([id, amt]) => {
                        const inInv = Game.state.inventory.filter(i => i.id === id).reduce((s, i) => s + i.count, 0);
                        const iName = Game.items[id]?.name || id;
                        const done = inInv >= amt;
                        return `<span class="${done ? 'text-green-400' : 'text-yellow-100'}">${inInv}/${amt} ${iName}</span>`;
                    }).join(', ');
                    detailHtml = `<div class="text-xs mt-2 border-t border-gray-700 pt-1 font-mono text-gray-300">${details}</div>`;
                } else if (def.type === 'multi_trial' && Array.isArray(activeData.steps)) {
                    const stepRows = activeData.steps.map(st => {
                        const done = st.progress >= st.max;
                        return `<div class="flex justify-between items-center text-xs font-mono py-0.5 ${done ? 'text-green-400' : 'text-yellow-100'}">
                            <span>${done ? '✔' : '○'} ${st.label}</span>
                            <span class="font-bold">${st.progress} / ${st.max}</span>
                        </div>`;
                    }).join('');
                    detailHtml = `<div class="mt-2 border-t border-yellow-900/60 pt-1.5 flex flex-col gap-0.5">${stepRows}</div>`;
                }
            }

            if(isLocked) {
                if (def.isSpecialUnique) {
                    const preDef = def.preReq ? allDefs.find(d => d.id === def.preReq) : null;
                    const uDef = def.reward?.uniqueItem && Game.items ? Game.items[def.reward.uniqueItem] : null;
                    return `
                        <div class="border-l-4 border-yellow-900/70 pl-4 py-2.5 mb-3 ml-1 bg-black/50 opacity-85">
                            <div class="flex justify-between items-center gap-2">
                                <div class="font-bold text-yellow-500/80 text-sm flex items-center gap-2">
                                    <span>🔒</span> ${def.title}
                                </div>
                                <span class="text-[10px] bg-yellow-950/70 text-yellow-300 px-2 py-0.5 rounded border border-yellow-800">AB LVL ${def.minLvl}</span>
                            </div>
                            <div class="text-xs text-gray-400 mt-1 font-mono">
                                ${preDef ? `Voraussetzung: „${preDef.title}“ · ` : ''}Unikat-Ziel: <span class="text-yellow-300">${uDef ? uDef.name : 'Unikat ★'}</span>
                            </div>
                        </div>`;
                }
                return `
                    <div class="flex items-center gap-3 p-3 border-l-2 border-gray-600 ml-2 bg-black/40">
                        <div class="text-gray-400 font-mono text-lg">???</div>
                        <div class="text-sm text-gray-500 italic">Wird später freigeschaltet</div>
                    </div>`;
            }

            if(isCompact && isDone) return `
                <div class="flex items-center gap-2 mb-2 ml-1 bg-black/20 p-1">
                    <span class="text-green-500 text-sm font-bold">✔</span>
                    <span class="text-sm text-gray-400 line-through decoration-gray-600">${def.title}</span>
                </div>`;

            const uniqueRewardHtml = (def.reward?.uniqueItem && Game.items && Game.items[def.reward.uniqueItem])
                ? `<span class="text-amber-300 font-bold border border-amber-600/70 bg-amber-950/40 px-1.5 py-0.5 rounded">🌟 ${Game.items[def.reward.uniqueItem].name}</span>`
                : '';

            return `
                <div class="border-l-4 ${isDone ? 'border-green-700 opacity-50' : (def.isSpecialUnique ? 'border-amber-400 bg-black/85' : 'border-yellow-400 bg-black/80')} pl-4 py-3 mb-3 ml-1 relative shadow-lg group">
                    <div class="flex justify-between items-start">
                        <div class="font-bold ${colorClass} text-base flex items-center gap-2">
                            <span class="${iconColor}">${icon}</span> ${def.title}
                        </div>
                        <div class="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                            ${activeData ? `
                                <button type="button" class="px-2 py-0.5 text-[11px] font-mono font-bold border transition-colors ${isTracked ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300 shadow-[0_0_8px_rgba(250,204,21,0.35)]' : (isSecondaryPin ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300' : 'border-green-700 text-green-300 hover:border-[#39ff14] hover:text-[#39ff14] bg-black/70')}" 
                                        title="${isTracked ? 'Pin lösen' : (isSecondaryPin ? 'Als Fokus-Pin setzen' : 'Auf HUD anpinnen')}"
                                        onclick="event.stopPropagation(); Game.trackQuest('${def.id}');">
                                    ${isTracked ? '📌 FOKUS-PIN' : (isSecondaryPin ? '📌 GEPINNT' : '☆ ANPINNEN')}
                                </button>
                            ` : ''}
                            ${activeData && navZiel ? `
                                <button type="button" class="px-2 py-0.5 text-[11px] font-mono font-bold border border-cyan-600/80 text-cyan-300 hover:bg-cyan-950/40 bg-black/70"
                                        title="Navigationsziel auf Weltkarte öffnen"
                                        onclick="event.stopPropagation(); Game.trackQuest('${def.id}', 'focus'); UI.switchView('worldmap');">
                                    🧭 ZIEL
                                </button>
                            ` : ''}
                            ${!isLocked && !isDone ? `<span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded border border-green-700">LVL ${def.minLvl}</span>` : ''}
                        </div>
                    </div>
                    
                    ${!isDone && !isLocked ? `<div class="text-sm text-green-100 mt-2 mb-3 leading-relaxed">${def.desc}</div>` : ''}
                    
                    ${activeData ? `
                        <div class="w-full bg-gray-800 border border-gray-600 h-3 mt-1 mb-1 rounded-sm overflow-hidden">
                            <div class="bg-yellow-500 h-full transition-all duration-500" style="width: ${pct}%"></div>
                        </div>
                        <div class="flex justify-between text-xs font-mono text-yellow-200 font-bold px-1">
                            <span>${activeData.progress} / ${activeData.max}</span>
                            <span>${pct}%</span>
                        </div>
                        ${detailHtml}
                        ${navZiel ? `<div class="mt-2 text-xs font-mono text-cyan-300 flex items-center gap-1">🧭 ZIELSETZUNG: [${navZiel.x}, ${navZiel.y}]${def.navTarget === 'city' ? ' (STADT)' : ''}</div>` : ''}
                        <div class="mt-3 text-xs text-yellow-500 font-bold border-t border-dashed border-gray-700 pt-2 flex flex-wrap items-center gap-2">
                            <span>BELOHNUNG:</span>
                            ${uniqueRewardHtml}
                            ${def.reward?.caps ? '<span class="text-yellow-300">'+def.reward.caps + ' KK</span>' : ''}
                            ${def.reward?.xp ? '<span class="text-cyan-300">'+def.reward.xp + ' XP</span>' : ''}
                            ${Array.isArray(def.reward?.items) ? def.reward.items.map(it => {
                                const nm = (Game.items && Game.items[it.id] && Game.items[it.id].name) || it.id;
                                return `<span class="text-green-300">${it.c > 1 ? it.c + '× ' : ''}${nm}</span>`;
                            }).join('') : ''}
                            ${def.unlockCompanion ? `<span class="text-cyan-300">🐕 Begleiter (${def.unlockCompanion.toUpperCase()})</span>` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        };

        if(chains.length > 0) {
            list.insertAdjacentHTML('beforeend', `<h3 class="text-yellow-500 font-bold text-sm tracking-[0.2em] border-b-2 border-yellow-800 mb-4 pb-1 uppercase">Missionsketten &amp; Geschichte</h3>`);
            const chainLabels = {
                q_start: 'HAUPT-GESCHICHTE',
                q_first_aid: 'EINSTIEG & ÜBERLEBEN',
                q_weapon_mod: 'WAFFEN-WERKSTATT',
                q_companion_dog: 'BEGLEITER-PFAD'
            };
            chains.forEach((chain) => {
                const chainContainer = document.createElement('div');
                chainContainer.className = "mb-8 bg-black/40 p-3 rounded border border-green-900"; 
                const isComplete = chain.every(q => Game.state.completedQuests.includes(q.id));
                const isActive = chain.some(q => Game.state.activeQuests.find(aq => aq.id === q.id));
                let headerColor = isComplete ? "text-green-600" : (isActive ? "text-green-300" : "text-gray-500");
                const prefix = chainLabels[chain[0].id] || 'GESCHICHTE';
                chainContainer.innerHTML = `<div class="font-bold ${headerColor} mb-4 text-base uppercase tracking-wider flex items-center gap-3 border-b border-gray-800 pb-2"><span class="text-2xl">${isActive ? '📖' : (isComplete ? '✅' : '🔒')}</span> <span>${prefix}: ${chain[0].title}</span></div>`;
                let lineHtml = `<div class="flex flex-col gap-1 border-l-2 border-gray-800 ml-3 pl-4">`;
                let lockedFound = false;
                chain.forEach(q => {
                    const isDone = Game.state.completedQuests.includes(q.id);
                    const isActiveQ = Game.state.activeQuests.find(aq => aq.id === q.id);
                    if(isDone) lineHtml += renderQuestCard(q, 'done', true); 
                    else if (isActiveQ) lineHtml += renderQuestCard(q, 'active');
                    else if(!lockedFound) { lineHtml += renderQuestCard(q, 'locked'); lockedFound = true; }
                });
                lineHtml += `</div>`;
                chainContainer.innerHTML += lineHtml;
                list.appendChild(chainContainer);
            });
        }

        if(specialUniqueQuests.length > 0) {
            const specContainer = document.createElement('div');
            specContainer.className = "mb-8";
            specContainer.innerHTML = `<h3 class="text-amber-300 font-bold text-sm tracking-[0.2em] border-b-2 border-amber-700 mb-4 pb-1 uppercase">Spezial-Aufträge: Unikat-Prüfungen (★)</h3>`;
            specialUniqueQuests.forEach(q => {
                const isDone = Game.state.completedQuests.includes(q.id);
                const isActive = Game.state.activeQuests.find(aq => aq.id === q.id);
                specContainer.innerHTML += renderQuestCard(q, isDone ? 'done' : (isActive ? 'active' : 'locked'), isDone);
            });
            list.appendChild(specContainer);
        }

        if(sideQuests.length > 0) {
            const visibleSide = sideQuests.filter(q => Game.state.activeQuests.find(aq => aq.id === q.id) || Game.state.completedQuests.includes(q.id));
            if(visibleSide.length > 0) {
                const sideContainer = document.createElement('div');
                sideContainer.innerHTML = `<h3 class="text-green-400 font-bold text-sm tracking-[0.2em] border-b-2 border-green-800 mb-4 pb-1 mt-8 uppercase">Neben-Missionen</h3>`;
                visibleSide.forEach(q => {
                    const isDone = Game.state.completedQuests.includes(q.id);
                    sideContainer.innerHTML += renderQuestCard(q, isDone ? 'done' : 'active', isDone);
                });
                list.appendChild(sideContainer);
            }
        }
        if(!tut && chains.length === 0 && sideQuests.length === 0) { list.innerHTML = '<div class="text-center text-gray-400 italic mt-10 text-lg">Keine Aufzeichnungen vorhanden.</div>'; }
    }
});
