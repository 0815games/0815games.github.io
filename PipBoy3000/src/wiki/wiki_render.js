// Redesigntes, modulares Survival-Guide-Rendering (src/wiki/wiki_render.js)
// Nutzt WikiRegistry (Live-Daten & Querverweise) und WikiManual (Dashboard & Auto-Kapitel).

(() => {
    const escAttr = (val) => (window.WikiRegistry ? window.WikiRegistry.escAttr(val) : String(val ?? '').replace(/"/g, '&quot;'));
    const escHtml = (val) => (window.WikiRegistry ? window.WikiRegistry.escHtml(val) : String(val ?? ''));

    const ITEM_FILTER_CHIPS = [
        { key: 'all', label: 'ALLE' },
        { key: 'weapons', label: '⚔️ WAFFEN' },
        { key: 'armor', label: '🛡️ RÜSTUNG' },
        { key: 'mods', label: '⚙️ MODS' },
        { key: 'consumables', label: '💊 MED & NAHRUNG' },
        { key: 'ammo', label: '💥 MUNITION & GRANATEN' },
        { key: 'materials', label: '🧰 MATERIAL & SONSTIGES' }
    ];

    const ITEM_GROUP_TITLES = {
        weapon: 'Waffen',
        weapon_mod: 'Waffen-Mods',
        armor_mod: 'Rüstungs-Mods',
        body: 'Körper-Rüstung',
        head: 'Kopf-Ausrüstung',
        arms: 'Arm-Schutz',
        legs: 'Bein-Schutz',
        feet: 'Schuhwerk',
        back: 'Rucksäcke & Rücken',
        consumable: 'Verbrauchsgüter & Medizin',
        ammo: 'Munition',
        grenade: 'Granaten & Sprengstoff',
        tool: 'Werkzeuge',
        blueprint: 'Baupläne',
        component: 'Werkstoff-Komponenten',
        rare: 'Seltene Funde',
        junk: 'Schrott & Zerlegegut',
        quest: 'Quest-Gegenstände',
        valuable: 'Wertgegenstände'
    };

    const DUNGEON_NAMES = {
        market: 'Supermarkt (S)',
        cave: 'Verstrahlte Höhle (H)',
        military: 'Militärbunker (A)',
        raider: 'Raider-Lager (R)',
        tower: 'Funkturm-Labyrinth (K)'
    };

    const bindGlobalSearch = () => {
        const input = document.getElementById('wiki-global-search');
        const resultsEl = document.getElementById('wiki-global-results');
        const verEl = document.getElementById('wiki-version-badge');
        if (verEl && window.WikiRegistry) {
            verEl.textContent = `v${window.WikiRegistry.getVersion()}`;
        }
        if (!input || !resultsEl || input.dataset.wikiBound === '1') return;
        input.dataset.wikiBound = '1';

        const renderHits = () => {
            const q = input.value.trim();
            if (q.length < 2 || !window.WikiRegistry) {
                resultsEl.innerHTML = '';
                resultsEl.classList.add('hidden');
                return;
            }
            const hits = window.WikiRegistry.searchAll(q, 16);
            resultsEl.classList.remove('hidden');
            if (hits.length === 0) {
                resultsEl.innerHTML = `<div class="p-2 text-xs font-mono text-yellow-400">Keine direkten Treffer für „${escHtml(q)}“ gefunden.</div>`;
                return;
            }
            resultsEl.innerHTML = `
                <div class="flex items-center justify-between text-[10px] font-mono text-green-400 px-2 py-1 border-b border-green-900/80">
                    <span>SCHNELLTREFFER (${hits.length})</span>
                    <button type="button" id="wiki-global-clear" class="text-yellow-400 hover:text-white">✕ SCHLIESSEN</button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-2 max-h-60 overflow-y-auto custom-scroll">
                    ${hits.map(h => `
                        <button type="button" data-wiki-jump-cat="${escAttr(h.category)}" data-wiki-jump-search="${escAttr(h.searchTerm)}"
                            class="text-left border border-green-800/80 hover:border-[#39ff14] bg-black/80 hover:bg-green-950/35 px-2 py-1.5 transition-colors">
                            <div class="flex items-center justify-between gap-2">
                                <span class="font-bold text-xs text-green-100 truncate">${escHtml(h.title)}</span>
                                <span class="text-[9px] font-mono border border-cyan-700 text-cyan-300 px-1 shrink-0">${escHtml(h.badge)}</span>
                            </div>
                            <div class="text-[11px] font-mono text-gray-400 truncate mt-0.5">${escHtml(h.sub)}</div>
                        </button>
                    `).join('')}
                </div>
            `;
            const clr = resultsEl.querySelector('#wiki-global-clear');
            if (clr) {
                clr.addEventListener('click', () => {
                    input.value = '';
                    resultsEl.innerHTML = '';
                    resultsEl.classList.add('hidden');
                });
            }
            resultsEl.querySelectorAll('[data-wiki-jump-cat]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const cat = btn.dataset.wikiJumpCat || 'items';
                    const term = btn.dataset.wikiJumpSearch || '';
                    resultsEl.classList.add('hidden');
                    UI.renderWiki(cat, { searchTerm: term });
                });
            });
        };

        input.addEventListener('input', renderHits);
    };

    const bindJumpButtons = (root) => {
        if (!root) return;
        root.querySelectorAll('[data-wiki-jump-cat]').forEach(btn => {
            if (btn.dataset.jumpBound === '1') return;
            btn.dataset.jumpBound = '1';
            btn.addEventListener('click', () => {
                const cat = btn.dataset.wikiJumpCat;
                const searchTerm = btn.dataset.wikiJumpSearch || '';
                if (cat) UI.renderWiki(cat, { searchTerm });
            });
        });
    };

    Object.assign(UI, {
        renderWiki: function(category = 'manual', options = {}) {
            const content = document.getElementById('wiki-content');
            if (!content) return;

            const btnContainer = document.querySelector('#wiki-btn-monsters')?.parentElement;
            const ensureButton = (id, label, catName) => {
                if (btnContainer && !document.getElementById(id)) {
                    const btn = document.createElement('button');
                    btn.id = id;
                    btn.type = 'button';
                    btn.className = 'wiki-tab-btn text-green-400 shrink-0';
                    btn.textContent = label;
                    btn.onclick = () => UI.renderWiki(catName);
                    btnContainer.appendChild(btn);
                }
            };

            ensureButton('wiki-btn-perks', 'PERKS', 'perks');
            ensureButton('wiki-btn-quests', 'QUESTS', 'quests');

            bindGlobalSearch();

            const getIcon = (type) => (typeof UI.itemTypEmoji === 'function' ? UI.itemTypEmoji(type) : '📦');
            const categories = ['manual', 'monsters', 'items', 'crafting', 'locs', 'perks', 'quests'];
            categories.forEach(cat => {
                const btn = document.getElementById(`wiki-btn-${cat}`);
                if (!btn) return;
                if (cat === category) {
                    btn.classList.add('bg-green-500', 'text-black', 'font-bold', 'wiki-tab-active');
                    btn.classList.remove('text-green-500', 'text-green-400');
                    btn.setAttribute('aria-selected', 'true');
                } else {
                    btn.classList.remove('bg-green-500', 'text-black', 'font-bold', 'wiki-tab-active');
                    btn.classList.add('text-green-400');
                    btn.setAttribute('aria-selected', 'false');
                }
            });

            content.dataset.wikiCategory = category;
            if (category !== 'monsters' && category !== 'items' && typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
                window.World3D.unmountPreview();
            }

            if (category === 'manual') {
                const liveDashboard = (typeof window !== 'undefined' && window.WikiManual)
                    ? window.WikiManual.renderLiveDashboardHtml()
                    : '';
                content.innerHTML = `<section class="wiki-handbuch space-y-3">
                    <div class="wiki-tutorial-box">
                        <div>
                            <strong>TUTORIAL &amp; TRAINING</strong>
                            <p>Alle Spielmechaniken lernen, am gespeicherten Fortschritt weitermachen, Minispiele üben oder das Koop-Zusammenspiel ansehen.</p>
                        </div>
                        <div class="flex flex-wrap gap-2 shrink-0">
                            <button type="button" id="wiki-tutorial-start" class="action-button">TUTORIAL STARTEN / FORTSETZEN</button>
                            <button type="button" id="wiki-minigame-trainer" class="action-button border-cyan-500 text-cyan-300">🎮 MINISPIEL-TRAINING</button>
                            <button type="button" id="wiki-coop-tutorial" class="action-button border-cyan-400 text-cyan-200">🤝 KOOP-TUTORIAL</button>
                        </div>
                    </div>
                    ${liveDashboard}
                    <div id="wiki-handbuch-text" role="status">Lade Handbuch...</div>
                </section>`;

                bindJumpButtons(content);

                content.querySelector('#wiki-tutorial-start').onclick = () => UI.starteTutorialAusWiki();
                content.querySelector('#wiki-minigame-trainer').onclick = () => {
                    if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
                };
                content.querySelector('#wiki-coop-tutorial').onclick = () => {
                    if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
                };

                const ziel = content.querySelector('#wiki-handbuch-text');
                UI.ladeHandbuch().then(html => {
                    if (typeof document !== 'undefined' && document && document.getElementById('wiki-handbuch-text') === ziel && content.dataset.wikiCategory === 'manual') {
                        const autoChapters = (typeof window !== 'undefined' && window.WikiManual && typeof window.WikiManual.buildAutoChaptersHtml === 'function')
                            ? window.WikiManual.buildAutoChaptersHtml()
                            : '';
                        ziel.innerHTML = html + autoChapters;
                        if (typeof UI.aktiviereHandbuchInteraktion === 'function') UI.aktiviereHandbuchInteraktion(ziel);
                    }
                }).catch(() => {
                    if (typeof document !== 'undefined' && document && document.getElementById('wiki-handbuch-text') === ziel && content.dataset.wikiCategory === 'manual') {
                        const autoChapters = (typeof window !== 'undefined' && window.WikiManual && typeof window.WikiManual.buildAutoChaptersHtml === 'function')
                            ? window.WikiManual.buildAutoChaptersHtml()
                            : '';
                        if (autoChapters) {
                            ziel.innerHTML = `<div class="border border-yellow-700 bg-yellow-950/20 text-yellow-300 p-2.5 mb-2 text-xs font-mono">Handbuch konnte nicht geladen werden. Live-Referenz aus den Spieldaten bleibt verfügbar.</div>${autoChapters}`;
                            if (typeof UI.aktiviereHandbuchInteraktion === 'function') UI.aktiviereHandbuchInteraktion(ziel);
                        } else {
                            ziel.textContent = 'Handbuch konnte nicht geladen werden. Wähle den Reiter erneut, um es noch einmal zu versuchen.';
                        }
                    }
                });
                return;
            }

            let html = '';

            if (category === 'monsters') {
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
                    const renderVatsBlock = (enemyId, enemyName, taktikText, dropsArr, killsCount = 0, precomputedParts = null) => {
                        const parts = Array.isArray(precomputedParts)
                            ? precomputedParts
                            : ((typeof window !== 'undefined' && window.VatsSystem && typeof window.VatsSystem.getBodyParts === 'function')
                                ? window.VatsSystem.getBodyParts({ id: enemyId, name: enemyName })
                                : []);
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
                                        <span class="font-bold ${isWeak ? 'text-yellow-300' : 'text-green-200'}">${escHtml(p.name)}</span>
                                        <span class="${isWeak ? 'text-yellow-400 font-bold' : 'text-[#39ff14]'}">DMG ×${dmgMult}</span>
                                    </div>
                                    <div class="flex justify-between items-center text-[10px] text-gray-400 mt-0.5">
                                        <span>TREFFER ×${hitMult}</span>
                                        <span>${armorPct > 0 ? `PANZER ${armorPct}%` : 'UNGEPANZERT'}</span>
                                    </div>
                                    ${p.tag ? `<div class="text-[10px] text-cyan-300 mt-0.5 truncate">${escHtml(p.tag)}</div>` : ''}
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
                                if (isCaps) {
                                    return `<span class="inline-flex items-center gap-1 border border-green-900/80 bg-black/70 px-1.5 py-0.5 text-[11px] text-green-200">${icon}<span>${name}</span><span class="${pctCls} font-mono">${pctText}</span></span>`;
                                }
                                return `<button type="button" data-wiki-jump-cat="items" data-wiki-jump-search="${escAttr(name)}" title="Im Items-Katalog nachschlagen" class="inline-flex items-center gap-1 border border-green-900/80 hover:border-[#39ff14] bg-black/70 px-1.5 py-0.5 text-[11px] text-green-200 transition-colors cursor-pointer">${icon}<span>${escHtml(name)}</span><span class="${pctCls} font-mono">${pctText}</span></button>`;
                            }).join(' ')
                            : '<span class="text-xs text-gray-400">Keine Gegenstands-Drops</span>';

                        return `
                            <details class="bestiary-details border-t border-green-900/70 pt-2 mt-1">
                                <summary class="cursor-pointer list-none flex items-center justify-between text-xs font-mono text-cyan-300 hover:text-yellow-300 select-none">
                                    <span>🎯 V.A.T.S.-ANATOMIE (${parts.length} ZONEN) · BEUTE &amp; TAKTIK</span>
                                    <span class="text-[10px] border border-cyan-800 px-1.5 py-0.5 text-cyan-400">SCAN ▾</span>
                                </summary>
                                <div class="mt-2 space-y-2">
                                    ${taktikText ? `<div class="text-xs text-green-100 bg-green-950/30 border-l-2 border-yellow-500 pl-2 py-1"><span class="text-yellow-400 font-bold">TAKTIK:</span> ${escHtml(taktikText)}</div>` : ''}
                                    ${parts.length > 0 ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${partsHtml}</div>` : ''}
                                    <div class="pt-1">
                                        <div class="text-[10px] font-mono text-green-400 mb-1 uppercase flex items-center justify-between gap-2">
                                            <span>Bekannte Beute (Klick → Item):</span>
                                            ${killsCount === 0 ? '<span class="text-gray-400">Nebel des Krieges: 1. Kill enthüllt %</span>' : ''}
                                        </div>
                                        <div class="flex flex-wrap gap-1.5">${dropsHtml}</div>
                                    </div>
                                </div>
                            </details>`;
                    };

                    html += `
                        <div id="bestiary-controls" class="wiki-sticky-bar border border-green-700 bg-black/90 p-3 mb-3 space-y-2.5 sticky top-0 z-10">
                            <div class="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
                                <input id="bestiary-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="BESTIARIUM DURCHSUCHEN (NAME, BIOM, KÖRPERTEIL, DROP)..." class="w-full sm:flex-1 bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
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
                        <div id="bestiary-3d-dock" class="hidden border border-cyan-500/80 bg-[#021007] p-3 mb-3 rounded-md">
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <div class="text-xs font-mono text-cyan-300 tracking-widest uppercase">🔮 3D-V.A.T.S.-SCANNER: <span id="bestiary-3d-title" class="text-yellow-300 font-bold"></span></div>
                                <button type="button" id="bestiary-3d-close" class="text-xs font-mono border border-red-600 text-red-300 px-2 py-0.5 hover:bg-red-950/60">✕ SCHLIESSEN</button>
                            </div>
                            <div id="bestiary-3d-stage" class="w-full h-44 sm:h-52 border border-green-700/80 bg-[#020c03] rounded overflow-hidden"></div>
                        </div>
                        <div id="bestiary-empty" class="hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 p-4 text-sm font-mono rounded-md">Keine Kreatur passt zu diesem Filter.</div>
                        <div class="grid grid-cols-1 xl:grid-cols-2 gap-3">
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
                            <article data-monster-card="true" data-tier="${tier}" data-search="${escAttr(searchIndex)}" class="wiki-card rounded-md border ${cardBorder} p-3 flex flex-col justify-between gap-2 transition-colors">
                                <div class="flex gap-3 items-start">
                                    <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-green-700 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                        <img src="assets/monsters/${id}.jpg" alt="${escAttr(m.name)}" loading="lazy" class="w-full h-full object-cover opacity-90 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                        <span class="hidden text-3xl">👾</span>
                                        <span class="absolute top-0.5 left-0.5 w-2 h-2 border-t border-l border-[#39ff14]/80 pointer-events-none"></span>
                                        <span class="absolute bottom-0.5 right-0.5 w-2 h-2 border-b border-r border-[#39ff14]/80 pointer-events-none"></span>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-green-900/60 pb-1">
                                            <div class="font-bold text-yellow-400 text-base sm:text-lg leading-tight">${escHtml(m.name)} ${m.isLegendary ? '<span class="text-amber-300">★</span>' : ''}</div>
                                            <div class="flex items-center gap-1.5 flex-wrap">
                                                ${tierBadge}
                                                <button type="button" data-bestiary-3d-id="${escAttr(id)}" data-bestiary-3d-name="${escAttr(m.name)}" class="bestiary-3d-btn hidden text-[10px] font-mono border border-cyan-500 text-cyan-300 hover:bg-cyan-950/60 px-1.5 py-0.5">🔮 3D</button>
                                                <span class="text-xs font-mono bg-green-900 text-green-100 px-2 py-0.5">LVL ${minLvl}</span>
                                            </div>
                                        </div>
                                        <div class="text-[11px] font-mono text-cyan-300/90 mt-1 flex flex-wrap items-center justify-between gap-2">
                                            <span>📍 ${escHtml(meta.habitat)}</span>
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
                                ${renderVatsBlock(id, m.name, meta.taktik, m.drops, kills, parts)}
                            </article>`;
                    });

                    html += `</div>`;
                    if (bossConfigs.length > 0) {
                        html += `<div id="bestiary-boss-header" class="text-sm font-bold text-red-400 border-b border-red-700 pb-1.5 pt-3 mb-2.5 tracking-wider uppercase flex flex-wrap items-center justify-between gap-2">
                            <span>☠️ DUNGEON-ENDBOSSE (EBENE 3 TRESORWÄCHTER)</span>
                            <span class="text-[11px] font-mono text-yellow-400">GARANTIERTER MOD + LEGENDÄRES MODUL</span>
                        </div>
                        <div class="grid grid-cols-1 xl:grid-cols-2 gap-3">`;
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
                            const dLabel = DUNGEON_NAMES[dType] || dType.toUpperCase();
                            const bossSearch = `${cfg.name} ${base.name || cfg.baseId} ${dLabel} boss endboss ${cfg.dropMod}`.toLowerCase();
                            const baseKills = Number(killsMap[cfg.baseId] || 0);

                            html += `
                                <article data-monster-card="true" data-boss-card="true" data-tier="boss" data-search="${escAttr(bossSearch)}" class="wiki-card rounded-md border border-red-600/90 bg-red-950/15 p-3 flex flex-col justify-between gap-2">
                                    <div class="flex gap-3 items-start">
                                        <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-red-500 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                            <img src="assets/monsters/${cfg.baseId}.jpg" alt="${escAttr(cfg.name)}" loading="lazy" class="w-full h-full object-cover opacity-95 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                            <span class="hidden text-3xl">☠️</span>
                                            <span class="absolute top-0.5 right-0.5 bg-red-800 text-yellow-200 text-[9px] font-mono px-1 border border-red-500">BOSS</span>
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-red-900/70 pb-1">
                                                <div class="font-bold text-red-400 text-base sm:text-lg leading-tight">☠️ ${escHtml(cfg.name)}</div>
                                                <div class="flex items-center gap-1.5 flex-wrap">
                                                    <button type="button" data-bestiary-3d-id="${escAttr(cfg.baseId)}" data-bestiary-3d-name="${escAttr(cfg.name)}" data-bestiary-3d-boss="1" class="bestiary-3d-btn hidden text-[10px] font-mono border border-cyan-500 text-cyan-300 hover:bg-cyan-950/60 px-1.5 py-0.5">🔮 3D</button>
                                                    <span class="text-[10px] font-mono border border-red-500 bg-red-950 text-red-200 px-2 py-0.5">EBENE 3 · ${escHtml(dLabel)}</span>
                                                </div>
                                            </div>
                                            <div class="text-[11px] font-mono text-yellow-300 mt-1">Skaliert mit Spieler-Level · Basis-Typ: ${escHtml(base.name || cfg.baseId)}</div>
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
                        html += `</div>`;
                    }

                    if (apexBosses.length > 0) {
                        html += `<div id="bestiary-apex-header" class="text-sm font-bold text-amber-300 border-b border-amber-600 pb-1.5 pt-3 mb-2.5 tracking-wider uppercase flex flex-wrap items-center justify-between gap-2">
                            <span>👑 APEX-WELTBOSSE (ENDGAME · AB LVL 8 IN STAHL-ZITADELLE / BRETT)</span>
                            <span class="text-[11px] font-mono text-yellow-400">2× LEGENDÄRES MODUL + GARANTIE-UNIKAT/MOD</span>
                        </div>
                        <div class="grid grid-cols-1 xl:grid-cols-2 gap-3">`;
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
                                <article data-apex-card="true" data-tier="apex" data-search="${escAttr(apexSearch)}" class="wiki-card rounded-md border border-amber-500/90 bg-amber-950/15 p-3 flex flex-col justify-between gap-2">
                                    <div class="flex gap-3 items-start">
                                        <div class="relative w-24 h-20 sm:w-28 sm:h-24 border border-amber-500 bg-black shrink-0 overflow-hidden flex items-center justify-center">
                                            <img src="assets/monsters/${ab.baseMonsterId}.jpg" alt="${escAttr(ab.name)}" loading="lazy" class="w-full h-full object-cover opacity-95 artwork-soft" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');">
                                            <span class="hidden text-3xl">👑</span>
                                            <span class="absolute top-0.5 right-0.5 bg-amber-800 text-yellow-200 text-[9px] font-mono px-1 border border-amber-400">APEX</span>
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <div class="flex flex-wrap justify-between items-start gap-1.5 border-b border-amber-900/70 pb-1">
                                                <div class="font-bold text-amber-300 text-base sm:text-lg leading-tight">👑 ${escHtml(ab.name)}</div>
                                                <div class="flex items-center gap-1.5 flex-wrap">
                                                    <button type="button" data-bestiary-3d-id="${escAttr(ab.baseMonsterId)}" data-bestiary-3d-name="${escAttr(ab.name)}" data-bestiary-3d-apex="1" class="bestiary-3d-btn hidden text-[10px] font-mono border border-cyan-500 text-cyan-300 hover:bg-cyan-950/60 px-1.5 py-0.5">🔮 3D</button>
                                                    <span class="text-[10px] font-mono border border-amber-500 bg-amber-950 text-amber-200 px-2 py-0.5">${escHtml(ab.badge || `LVL ${ab.minLvl}+`)}</span>
                                                </div>
                                            </div>
                                            <div class="text-[11px] font-mono text-yellow-200/90 mt-1">${escHtml(ab.desc || '')} · Basis-Typ: ${escHtml(base.name || ab.baseMonsterId)}</div>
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
                        html += `</div>`;
                    }
                }
            } else if (category === 'items') {
                const groups = {};
                if (Game.items) {
                    const itemIndex = window.WikiRegistry ? window.WikiRegistry.buildItemIndex() : {};
                    const invCounts = window.WikiRegistry ? window.WikiRegistry.getInventoryCounts() : {};
                    Object.keys(Game.items).forEach(k => {
                        const i = Game.items[k];
                        if (!i) return;
                        if (!groups[i.type]) groups[i.type] = [];
                        groups[i.type].push({ ...i, id: i.id || k });
                    });
                    const order = ['weapon', 'weapon_mod', 'armor_mod', 'body', 'head', 'arms', 'legs', 'feet', 'back', 'consumable', 'ammo', 'grenade', 'tool', 'blueprint', 'component', 'rare', 'junk', 'quest', 'valuable'];
                    const sortedKeys = Object.keys(groups).sort((a, b) => {
                        let ia = order.indexOf(a);
                        let ib = order.indexOf(b);
                        if (ia === -1) ia = 99;
                        if (ib === -1) ib = 99;
                        return ia - ib;
                    });
                    const totalItems = Object.keys(Game.items).length;

                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-3 mb-3 sticky top-0 z-10 space-y-2">
                            <div class="flex flex-col sm:flex-row gap-2 sm:items-center">
                                <input id="wiki-items-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="ITEMS DURCHSUCHEN (NAME, TYP, EFFEKT, BESCHREIBUNG)..." class="w-full sm:flex-1 bg-black/90 border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                                <span id="wiki-items-count" class="text-[11px] font-mono text-yellow-300 border border-green-800 rounded bg-green-950/40 px-2.5 py-1 shrink-0">${totalItems} EINTRÄGE</span>
                            </div>
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                                ${ITEM_FILTER_CHIPS.map((c, idx) => `
                                    <button type="button" data-wiki-item-filter="${c.key}" class="px-2 py-0.5 rounded border ${idx === 0 ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-700 text-green-300 hover:border-[#39ff14]'}">${c.label}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div id="wiki-item-3d-dock" class="hidden rounded-md border-2 border-[#39ff14]/80 bg-[#020c04] p-3 mb-3">
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <div class="text-xs font-mono text-cyan-300 tracking-wider uppercase">🔮 3D-GEGENSTANDS-SCANNER: <span id="wiki-item-3d-title" class="text-yellow-300 font-bold">ITEM</span></div>
                                <button type="button" id="wiki-item-3d-close" class="px-2 py-0.5 text-[11px] font-mono border border-green-700 text-green-300 hover:border-[#39ff14]">SCHLIESSEN ✕</button>
                            </div>
                            <div id="wiki-item-3d-stage" class="w-full h-40 border border-green-800 bg-black rounded overflow-hidden"></div>
                        </div>
                        <div id="wiki-items-empty" class="hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 rounded-md p-4 text-sm font-mono">Keine Items passen zu diesem Filter.</div>`;

                    sortedKeys.forEach(type => {
                        const groupCat = window.WikiRegistry ? window.WikiRegistry.getItemGroupKey(type) : 'materials';
                        const groupLabel = ITEM_GROUP_TITLES[type] || type;
                        html += `<section data-item-group="${escAttr(type)}" data-item-cat="${groupCat}" class="mb-4">
                            <h3 class="wiki-section-header text-sm sm:text-base font-bold text-[#39ff14] px-3 py-1.5 mt-3 mb-2 uppercase tracking-widest flex items-center justify-between gap-2 rounded-r border-l-4 border-[#39ff14] border-y border-r border-green-800/80">
                                <span class="flex items-center gap-2">${getIcon(type)} ${escHtml(groupLabel)}</span>
                                <span class="text-[11px] font-mono text-green-300/80">${groups[type].length}</span>
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">`;

                        groups[type].sort((a, b) => a.name.localeCompare(b.name)).forEach(item => {
                            const stats = [];
                            if (item.cost) stats.push(`<span class="text-yellow-300 border border-yellow-800/70 bg-yellow-950/30 px-1.5 py-0.5">${item.cost} KK</span>`);
                            if (item.baseDmg) stats.push(`<span class="text-red-300 border border-red-800/70 bg-red-950/30 px-1.5 py-0.5">DMG ${item.baseDmg}</span>`);
                            if (item.def) stats.push(`<span class="text-green-300 border border-green-800/70 bg-green-950/30 px-1.5 py-0.5">DEF ${item.def}</span>`);
                            if (item.slots) stats.push(`<span class="text-amber-300 border border-amber-800/70 bg-amber-950/30 px-1.5 py-0.5">+${item.slots} SLOTS</span>`);
                            if (item.val && item.effect) stats.push(`<span class="text-cyan-300 border border-cyan-800/70 bg-cyan-950/30 px-1.5 py-0.5">${escHtml(item.effect.toUpperCase())} ${item.val > 0 ? '+' : ''}${item.val}</span>`);
                            if (item.bonus) stats.push(`<span class="text-cyan-200 border border-cyan-800/60 bg-cyan-950/20 px-1.5 py-0.5">${escHtml(JSON.stringify(item.bonus).replace(/["{}]/g, '').replace(/:/g, '+'))}</span>`);

                            const ownCnt = invCounts[item.id] || 0;
                            const linkInfo = itemIndex[item.id];
                            const crossLinks = [];
                            if (linkInfo && linkInfo.droppedBy.length > 0) {
                                const firstDrop = linkInfo.droppedBy[0];
                                const extra = linkInfo.droppedBy.length > 1 ? ` +${linkInfo.droppedBy.length - 1}` : '';
                                crossLinks.push(`<button type="button" data-wiki-jump-cat="monsters" data-wiki-jump-search="${escAttr(firstDrop.name)}" class="text-[10px] font-mono border border-red-900/80 text-red-300 hover:border-red-400 px-1.5 py-0.5">👾 Drop: ${escHtml(firstDrop.name)}${extra}</button>`);
                            }
                            if (linkInfo && linkInfo.craftedBy.length > 0) {
                                crossLinks.push(`<button type="button" data-wiki-jump-cat="crafting" data-wiki-jump-search="${escAttr(item.name)}" class="text-[10px] font-mono border border-amber-800/80 text-amber-300 hover:border-amber-400 px-1.5 py-0.5">🔧 Herstellbar</button>`);
                            }
                            if (linkInfo && linkInfo.usedIn.length > 0) {
                                crossLinks.push(`<button type="button" data-wiki-jump-cat="crafting" data-wiki-jump-search="${escAttr(item.name)}" class="text-[10px] font-mono border border-green-800 text-green-300 hover:border-[#39ff14] px-1.5 py-0.5">⚙️ Zutat für ${linkInfo.usedIn.length}× Rezept</button>`);
                            }

                            const searchStr = `${item.name} ${item.id} ${item.type} ${groupLabel} ${item.desc || ''}`.toLowerCase();
                            html += `
                                <article data-wiki-item="true" data-item-cat="${groupCat}" data-search="${escAttr(searchStr)}" class="wiki-card rounded-md border border-green-800/80 hover:border-[#39ff14]/80 p-3 flex flex-col justify-between gap-2 transition-colors">
                                    <div>
                                        <div class="flex justify-between items-start gap-2">
                                            <div class="flex items-center gap-2 min-w-0">
                                                ${UI.itemSymbol(item.id, item.type, 'klein')}
                                                <div class="min-w-0">
                                                    <div class="font-bold text-green-100 text-sm truncate">${escHtml(item.name)}</div>
                                                    ${ownCnt > 0 ? `<div class="text-[10px] font-mono text-[#39ff14]">✓ IM RUCKSACK: ${ownCnt}×</div>` : ''}
                                                </div>
                                            </div>
                                            <div class="text-[10px] font-mono flex flex-wrap justify-end gap-1 shrink-0">${stats.join('')}</div>
                                        </div>
                                        <div class="text-xs text-gray-300/90 pl-2 border-l-2 border-green-700/60 mt-1.5 leading-snug">${escHtml(item.desc || 'Keine Daten.')}</div>
                                    </div>
                                    <div class="flex flex-wrap items-center justify-between gap-1 pt-1 border-t border-green-950/80">
                                        <div class="flex flex-wrap gap-1">${crossLinks.join('')}</div>
                                        <button type="button" class="wiki-item-3d-btn hidden text-[10px] font-mono border border-cyan-600/80 text-cyan-300 hover:border-[#39ff14] hover:text-[#39ff14] px-2 py-0.5 shrink-0" data-wiki-item-3d-id="${escAttr(item.id)}">🔮 3D</button>
                                    </div>
                                </article>`;
                        });
                        html += '</div></section>';
                    });
                }
            } else if (category === 'crafting') {
                if (Game.recipes && Game.recipes.length > 0) {
                    const invCounts = window.WikiRegistry ? window.WikiRegistry.getInventoryCounts() : {};
                    const wbCount = Game.recipes.filter(r => r.type !== 'cooking').length;
                    const cookCount = Game.recipes.filter(r => r.type === 'cooking').length;
                    const bpCount = Game.recipes.filter(r => r.type !== 'cooking' && r.lvl > 1 && !(Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id))).length;
                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-3 mb-3 sticky top-0 z-10 space-y-2">
                            <input id="wiki-crafting-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="BAUPLÄNE DURCHSUCHEN (PRODUKT ODER ZUTATEN)..." class="w-full bg-black/90 border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                                <button type="button" data-crafting-filter="all" class="px-2 py-0.5 rounded border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${Game.recipes.length})</button>
                                <button type="button" data-crafting-filter="workbench" class="px-2 py-0.5 rounded border border-green-700 text-green-300 hover:border-[#39ff14]">🔧 WERKBANK (${wbCount})</button>
                                <button type="button" data-crafting-filter="cooking" class="px-2 py-0.5 rounded border border-amber-700 text-amber-300 hover:border-amber-400">🔥 LAGERFEUER (${cookCount})</button>
                                ${bpCount > 0 ? `<button type="button" data-crafting-filter="locked" class="px-2 py-0.5 rounded border border-yellow-700 text-yellow-300 hover:border-yellow-400">📜 UNBEKANNT (${bpCount})</button>` : ''}
                            </div>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">`;
                    const methodMap = { roast: '🔥 BRATEN', stew: '🍲 EINTOPF', boil: '🧪 KOCHEN' };
                    const list = [...Game.recipes].sort((a, b) => a.lvl - b.lvl);
                    list.forEach(r => {
                        const isKnown = (Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id)) || r.lvl <= 1 || r.type === 'cooking';
                        const outId = r.out === 'AMMO' ? 'ammo' : r.out;
                        const item = Game.items && Game.items[outId];
                        const qty = (r.count || 1) > 1 ? `${r.count}× ` : (r.out === 'AMMO' ? '10× ' : '');
                        const outName = r.out === 'AMMO' ? '10× Munition' : `${qty}${item ? item.name : r.out}`;
                        const isCook = r.type === 'cooking';
                        const stationTag = isCook ? 'LAGERFEUER' : 'WERKBANK';
                        const methodLabel = isCook ? (methodMap[r.method] || '🔥 BRATEN') : '';
                        let canBuild = true;
                        const reqChips = Object.entries(r.req || {}).map(([id, need]) => {
                            const iName = (Game.items && Game.items[id]) ? Game.items[id].name : id;
                            const have = invCounts[id] || 0;
                            if (have < need) canBuild = false;
                            const cls = have >= need ? 'border-green-700 text-green-300 bg-green-950/35' : 'border-red-900/70 text-gray-300 bg-black/70';
                            return `<span class="inline-flex items-center gap-1 rounded border ${cls} px-1.5 py-0.5 text-[11px] font-mono">${need}× ${escHtml(iName)} <span class="${have >= need ? 'text-[#39ff14]' : 'text-red-400'}">(${have}/${need})</span></span>`;
                        });
                        const reqPlain = Object.entries(r.req || {}).map(([id, n]) => `${n}× ${(Game.items && Game.items[id]) ? Game.items[id].name : id}`).join(', ');
                        const searchStr = `${outName} ${reqPlain} ${stationTag} ${methodLabel}`.toLowerCase();
                        html += `
                            <article data-wiki-recipe="true" data-station="${isCook ? 'cooking' : 'workbench'}" data-known="${isKnown ? '1' : '0'}" data-search="${escAttr(searchStr)}" class="wiki-card rounded-md border ${canBuild && isKnown ? 'border-[#39ff14]/80' : 'border-green-800'} p-3 flex flex-col justify-between gap-2 ${isKnown ? '' : 'opacity-65'}">
                                <div class="min-w-0">
                                    <div class="flex items-start justify-between gap-2">
                                        <div class="flex items-center gap-2 flex-wrap min-w-0">
                                            ${UI.itemSymbol(outId, item ? item.type : null, 'mittel')}
                                            <div class="font-bold text-base sm:text-lg ${isKnown ? 'text-yellow-400' : 'text-gray-400'}">${escHtml(outName)}</div>
                                        </div>
                                        <span class="text-xs border border-green-700 rounded px-2 py-0.5 text-green-200 font-mono shrink-0">LVL ${r.lvl}</span>
                                    </div>
                                    <div class="flex flex-wrap gap-1.5 mt-1.5">
                                        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded border ${isCook ? 'border-amber-700 text-amber-300' : 'border-green-800 text-green-400'}">${stationTag}</span>
                                        ${methodLabel ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded border border-orange-700 text-orange-300">${methodLabel}</span>` : ''}
                                        ${canBuild && isKnown ? '<span class="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#39ff14] bg-green-950 text-[#39ff14] font-bold">✓ BEREIT</span>' : ''}
                                        ${!isKnown ? '<span class="text-[10px] font-mono px-1.5 py-0.5 rounded border border-amber-700 text-amber-400 font-bold">BAUPLAN / KOPFGELD</span>' : ''}
                                    </div>
                                </div>
                                <div class="flex flex-wrap gap-1.5 pt-2 border-t border-green-950/80">
                                    <span class="text-[11px] font-mono text-green-400 self-center mr-1">Benötigt:</span>
                                    ${reqChips.join('')}
                                </div>
                            </article>`;
                    });
                    html += `</div>`;
                } else {
                    html = '<div class="text-center text-gray-400 mt-10">Keine Baupläne in Datenbank.</div>';
                }
            } else if (category === 'perks') {
                if (Game.perkDefs) {
                    const catNames = { combat: '⚔️ KAMPF', survival: '🛡️ ÜBERLEBEN', craft: '🔧 HANDWERK' };
                    const cntAll = Game.perkDefs.length;
                    const cntCombat = Game.perkDefs.filter(p => p.cat === 'combat').length;
                    const cntSurv = Game.perkDefs.filter(p => p.cat === 'survival').length;
                    const cntCraft = Game.perkDefs.filter(p => p.cat === 'craft').length;
                    const spec = (Game.state && Game.state.special) ? Game.state.special : null;
                    const specRow = spec
                        ? `<div class="grid grid-cols-7 gap-1 text-center font-mono text-[11px] bg-black/70 border border-green-900 p-1.5">
                            ${['S', 'P', 'E', 'C', 'I', 'A', 'L'].map(k => `<div><span class="text-green-400 block">${k}</span><span class="text-yellow-300 font-bold">${spec[k] ?? 5}</span></div>`).join('')}
                           </div>`
                        : '';
                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-3 mb-3 space-y-2">
                            <div class="text-xs font-mono text-green-300 leading-relaxed">
                                <b class="text-[#39ff14]">S.P.E.C.I.A.L. &amp; PERKS:</b> Start-Build mit 5 Presets oder freier <b class="text-yellow-300">35-Punkte</b>-Verteilung (Soft-Cap ab 10 = 2 Pkt/Stufe · Max 20). <b class="text-cyan-300">INT</b> gibt +2 % Bonus-XP ab Wert 7, <b class="text-cyan-300">AGI</b> stärkt Ausweichen &amp; Fluchtchance (35–90 %), <b class="text-cyan-300">Basis-STR</b> erweitert Slots, <b class="text-cyan-300">Effektiv-STR</b> stärkt Nahkampf. Alle <b class="text-yellow-300">2 Level</b> gibt es <b class="text-yellow-300">1 Perk-Punkt</b> für ${cntAll} Talente — jederzeit neu verteilbar per <b class="text-amber-300">🧬 Neural-Respec</b> in jeder Stadt-Klinik.
                            </div>
                            ${specRow}
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                                <button type="button" data-wiki-perk-filter="all" class="px-2 py-0.5 rounded border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${cntAll})</button>
                                <button type="button" data-wiki-perk-filter="combat" class="px-2 py-0.5 rounded border border-red-700 text-red-300 hover:border-red-400">⚔️ KAMPF (${cntCombat})</button>
                                <button type="button" data-wiki-perk-filter="survival" class="px-2 py-0.5 rounded border border-cyan-700 text-cyan-300 hover:border-cyan-400">🛡️ ÜBERLEBEN (${cntSurv})</button>
                                <button type="button" data-wiki-perk-filter="craft" class="px-2 py-0.5 rounded border border-amber-700 text-amber-300 hover:border-amber-400">🔧 HANDWERK (${cntCraft})</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">`;
                    Game.perkDefs.forEach(p => {
                        const lvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel(p.id) : 0;
                        const has = lvl > 0;
                        const cat = p.cat || 'survival';
                        const pips = Array.from({ length: p.max || 1 }, (_, idx) =>
                            `<span class="inline-block w-2.5 h-2 rounded-sm border ${idx < lvl ? 'bg-[#39ff14] border-[#39ff14]' : 'border-green-800 bg-black'}" aria-hidden="true"></span>`
                        ).join('');
                        html += `
                            <article data-wiki-perk="true" data-perk-cat="${cat}" class="wiki-card rounded-md flex gap-3 border ${has ? 'border-yellow-500 bg-yellow-950/20' : 'border-green-800/70'} p-3.5 items-center">
                                <div class="text-3xl sm:text-4xl filter drop-shadow-[0_0_5px_rgba(0,255,0,0.5)] shrink-0">${p.icon || '🌟'}</div>
                                <div class="min-w-0 flex-1">
                                    <div class="font-bold ${has ? 'text-yellow-400' : 'text-green-300'} text-base sm:text-lg flex flex-wrap items-center gap-2">
                                        <span>${escHtml(p.name)}</span>
                                        <span class="text-[10px] font-mono border border-green-800 rounded text-green-400 px-1.5 py-0.5">${catNames[cat] || cat}</span>
                                        <span class="text-[10px] ${has ? 'bg-yellow-500 text-black' : 'border border-green-800 text-green-500'} px-1.5 py-0.5 rounded font-bold font-mono">STUFE ${lvl}/${p.max}</span>
                                        <span class="inline-flex items-center gap-0.5">${pips}</span>
                                    </div>
                                    <div class="text-sm text-green-100 mt-1 leading-snug">${escHtml(p.desc)}</div>
                                </div>
                            </article>`;
                    });
                    html += `</div>`;
                } else {
                    html = '<div class="text-center text-gray-400 p-4">Keine Perks gefunden.</div>';
                }
            } else if (category === 'locs') {
                const locs = Game.locations || (window.GameData && window.GameData.locations) || [];
                const discovered = (Game.state && Game.state.discovered && typeof Game.state.discovered === 'object') ? Game.state.discovered : {};
                const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                    ? window.DungeonBosses.configs
                    : {};
                if (locs.length === 0) {
                    html = '<div class="text-center text-gray-400 mt-10">Keine Ortsdaten gefunden.</div>';
                } else {
                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-2.5 mb-3 sticky top-0 z-10">
                            <input id="wiki-locs-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="ORTE & DUNGEONS DURCHSUCHEN (NAME, KOORDINATEN, BOSS)..." class="w-full bg-black/90 border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                        </div>
                        <div id="wiki-loc-3d-dock" class="hidden rounded-md border-2 border-[#39ff14]/80 bg-[#020c04] p-3 mb-3">
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <div class="text-xs font-mono text-cyan-300 tracking-wider uppercase">🛰️ 3D-ORTS-SCANNER: <span id="wiki-loc-3d-title" class="text-yellow-300 font-bold">ORT</span></div>
                                <button type="button" id="wiki-loc-3d-close" class="px-2 py-0.5 text-[11px] font-mono border border-green-700 text-green-300 hover:border-[#39ff14]">SCHLIESSEN ✕</button>
                            </div>
                            <div id="wiki-loc-3d-stage" class="w-full h-44 border border-green-800 bg-black rounded overflow-hidden"></div>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">`;
                    locs.forEach((l, idx) => {
                        const coordText = l.coord || '';
                        const isFound = Boolean(discovered[l.id] || discovered[l.name]);
                        const bossHint = Object.entries(bossConfigs).find(([k]) => (l.name || '').toLowerCase().includes(k) || (l.desc || '').toLowerCase().includes(DUNGEON_NAMES[k]?.split(' ')[0]?.toLowerCase() || k));
                        const searchStr = `${l.name || ''} ${coordText} ${l.desc || ''} ${bossHint ? bossHint[1].name : ''}`.toLowerCase();
                        html += `
                            <article data-wiki-loc="true" data-search="${escAttr(searchStr)}" class="wiki-card rounded-md border border-green-800/80 border-l-4 border-l-[#39ff14] p-3 flex flex-col justify-between gap-2">
                                <div>
                                    <div class="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                                        <span class="font-bold text-cyan-300 text-base sm:text-lg tracking-wider">${escHtml(l.name)}</span>
                                        <div class="flex items-center gap-1.5 font-mono text-xs">
                                            ${isFound ? '<span class="rounded border border-[#39ff14] text-[#39ff14] px-1.5 py-0.5 text-[10px]">✓ ENTDECKT</span>' : ''}
                                            <span class="text-yellow-400 bg-black/80 rounded px-2 py-0.5 border border-yellow-800">${escHtml(coordText)}</span>
                                            <button type="button" class="wiki-loc-3d-btn hidden text-[10px] font-mono border border-cyan-600/80 text-cyan-300 hover:border-[#39ff14] hover:text-[#39ff14] px-2 py-0.5 shrink-0" data-wiki-loc-3d-idx="${idx}" data-wiki-loc-3d-name="${escAttr(l.name || 'ORT')}">🔮 3D</button>
                                        </div>
                                    </div>
                                    <div class="text-sm text-green-100 leading-relaxed">${escHtml(l.desc)}</div>
                                </div>
                                ${bossHint ? `<div class="text-[11px] font-mono text-red-300 border-t border-green-950 pt-1.5">☠️ Ebene-3-Boss: <b>${escHtml(bossHint[1].name)}</b></div>` : ''}
                            </article>`;
                    });
                    html += `</div>`;
                }
            } else if (category === 'quests') {
                if (Game.questDefs) {
                    const completedSet = new Set((Game.state && Array.isArray(Game.state.completedQuests)) ? Game.state.completedQuests : []);
                    const activeArr = (Game.state && Array.isArray(Game.state.activeQuests)) ? Game.state.activeQuests : [];
                    const activeMap = new Map(activeArr.filter(aq => aq && aq.id).map(aq => [aq.id, aq]));
                    const totalQ = Game.questDefs.length;
                    const activeCount = Game.questDefs.filter(q => activeMap.has(q.id)).length;
                    const doneCount = Game.questDefs.filter(q => completedSet.has(q.id)).length;
                    const uniqueCount = Game.questDefs.filter(q => q.isSpecialUnique || (q.reward && q.reward.uniqueItem)).length;
                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-3 mb-3 sticky top-0 z-10 space-y-2">
                            <input id="wiki-quests-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="QUESTS DURCHSUCHEN (TITEL, ZIEL, BELOHNUNG)..." class="w-full bg-black/90 border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                                <button type="button" data-wiki-quest-filter="all" class="px-2 py-0.5 rounded border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${totalQ})</button>
                                <button type="button" data-wiki-quest-filter="active" class="px-2 py-0.5 rounded border border-cyan-700 text-cyan-300 hover:border-cyan-400">● AKTIV (${activeCount})</button>
                                <button type="button" data-wiki-quest-filter="done" class="px-2 py-0.5 rounded border border-green-700 text-green-300 hover:border-green-400">✓ ERLEDIGT (${doneCount})</button>
                                <button type="button" data-wiki-quest-filter="unique" class="px-2 py-0.5 rounded border border-yellow-700 text-yellow-300 hover:border-yellow-400">★ UNIKATE (${uniqueCount})</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">`;
                    Game.questDefs.forEach(q => {
                        const isDone = completedSet.has(q.id);
                        const activeObj = !isDone ? activeMap.get(q.id) : null;
                        const isActive = Boolean(activeObj);
                        const isUnique = Boolean(q.isSpecialUnique || (q.reward && q.reward.uniqueItem));
                        const zielLabel = q.type === 'multi_trial' && Array.isArray(q.steps)
                            ? q.steps.map(s => `${s.max}× ${s.label}`).join(' · ')
                            : (q.target || (q.reqItems ? Object.entries(q.reqItems).map(([id, n]) => `${n}x ${Game.items?.[id]?.name || id}`).join(', ') : '—'));
                        const uniqueBadge = q.reward?.uniqueItem
                            ? `<span class="text-[10px] bg-yellow-950 text-yellow-300 border border-yellow-600 px-2 py-0.5 rounded font-bold">★ ${escHtml(Game.items?.[q.reward.uniqueItem]?.name || q.reward.uniqueItem)}</span>`
                            : '';
                        const statusBadge = isDone
                            ? '<span class="text-[10px] bg-[#39ff14] text-black px-1.5 py-0.5 rounded font-bold font-mono">✓ ERLEDIGT</span>'
                            : (isActive
                                ? '<span class="text-[10px] border border-cyan-500 text-cyan-300 px-1.5 py-0.5 rounded font-bold font-mono">● AKTIV</span>'
                                : '');
                        const rewParts = [];
                        if (q.reward?.xp) rewParts.push(`${q.reward.xp} XP`);
                        if (q.reward?.caps) rewParts.push(`${q.reward.caps} Kronkorken`);
                        if (Array.isArray(q.reward?.items)) {
                            q.reward.items.forEach(it => rewParts.push(`${it.c || 1}× ${Game.items?.[it.id]?.name || it.id}`));
                        }
                        if (q.unlockCompanion) rewParts.push(`Begleiter: ${q.unlockCompanion.toUpperCase()}`);
                        const rewText = rewParts.length ? rewParts.join(' · ') : '—';
                        const searchStr = `${q.title} ${q.desc} ${zielLabel} ${rewText} ${q.type}`.toLowerCase();
                        const pct = (isActive && activeObj.max > 0) ? Math.min(100, Math.round((Number(activeObj.progress || 0) / activeObj.max) * 100)) : 0;

                        html += `
                            <article data-wiki-quest="true" data-quest-status="${isDone ? 'done' : (isActive ? 'active' : 'open')}" data-quest-unique="${isUnique ? '1' : '0'}" data-search="${escAttr(searchStr)}" class="wiki-card rounded-md border ${isDone ? 'border-green-700/70' : (q.isSpecialUnique ? 'border-yellow-700' : 'border-green-800')} p-3 flex flex-col justify-between gap-2">
                                <div>
                                    <div class="flex flex-wrap justify-between items-center gap-2 mb-1">
                                        <span class="font-bold ${isDone ? 'text-[#39ff14]' : 'text-yellow-400'} text-base">${escHtml(q.title)}</span>
                                        <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                                            ${statusBadge}
                                            ${uniqueBadge}
                                            <span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded font-mono">Min-Lvl: ${q.minLvl}</span>
                                        </div>
                                    </div>
                                    <div class="text-sm text-green-100 italic mb-2">${escHtml(q.desc)}</div>
                                    ${isActive && activeObj.max ? `
                                        <div class="mb-2">
                                            <div class="flex justify-between text-[10px] font-mono text-cyan-300 mb-0.5"><span>FORTSCHRITT</span><span>${activeObj.progress || 0}/${activeObj.max}</span></div>
                                            <div class="w-full h-1.5 bg-green-950 border border-cyan-800 rounded-full overflow-hidden"><div class="h-full bg-cyan-400" style="width:${pct}%"></div></div>
                                        </div>` : ''}
                                </div>
                                <div class="text-xs text-gray-300 font-mono space-y-0.5 pt-2 border-t border-green-950/80">
                                    <div>Typ: ${escHtml(q.type.toUpperCase())} | Ziel: ${escHtml(zielLabel)}</div>
                                    <div class="text-cyan-300/90">Belohnung: ${escHtml(rewText)}</div>
                                </div>
                            </article>`;
                    });
                    html += `</div>`;
                } else {
                    html = '<div class="text-center text-gray-400 p-4">Keine Quests in Datenbank.</div>';
                }
            }

            content.innerHTML = html;
            bindJumpButtons(content);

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

                if (searchEl) {
                    searchEl.addEventListener('input', applyBestiaryFilter);
                    if (options.searchTerm) applyBestiaryFilter();
                }

                if (toggleScansBtn) {
                    let allOpen = false;
                    toggleScansBtn.addEventListener('click', () => {
                        allOpen = !allOpen;
                        content.querySelectorAll('.bestiary-details').forEach(d => { d.open = allOpen; });
                        toggleScansBtn.textContent = allOpen ? 'SCANS ZU' : 'SCANS AUF';
                    });
                }

                const dock3d = content.querySelector('#bestiary-3d-dock');
                const stage3d = content.querySelector('#bestiary-3d-stage');
                const title3d = content.querySelector('#bestiary-3d-title');
                const close3d = content.querySelector('#bestiary-3d-close');
                const btns3d = Array.from(content.querySelectorAll('.bestiary-3d-btn'));
                const is3dOn = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function');
                if (is3dOn) {
                    btns3d.forEach(b => {
                        b.classList.remove('hidden');
                        b.addEventListener('click', () => {
                            if (!dock3d || !stage3d) return;
                            const enemyId = b.getAttribute('data-bestiary-3d-id');
                            const enemyName = b.getAttribute('data-bestiary-3d-name') || enemyId;
                            const isBoss = b.getAttribute('data-bestiary-3d-boss') === '1';
                            const isApex = b.getAttribute('data-bestiary-3d-apex') === '1';
                            dock3d.classList.remove('hidden');
                            if (title3d) title3d.textContent = enemyName;
                            window.World3D.ensureReadyForPreview(stage3d, {
                                __monsterPreview: true,
                                id: `monster_${enemyId}_${isApex ? 'apex' : (isBoss ? 'boss' : 'std')}`,
                                enemyId,
                                name: enemyName,
                                isBoss,
                                isApex
                            }, null);
                            if (typeof dock3d.scrollIntoView === 'function') {
                                try { dock3d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
                            }
                        });
                    });
                }
                if (close3d && dock3d) {
                    close3d.addEventListener('click', () => {
                        dock3d.classList.add('hidden');
                        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
                            window.World3D.unmountPreview();
                        }
                    });
                }
            } else if (category === 'items') {
                const searchEl = content.querySelector('#wiki-items-search');
                const catBtns = Array.from(content.querySelectorAll('[data-wiki-item-filter]'));
                const countEl = content.querySelector('#wiki-items-count');
                const emptyEl = content.querySelector('#wiki-items-empty');
                let activeCat = 'all';

                const applyItemFilter = () => {
                    const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
                    let totalVisible = 0;
                    content.querySelectorAll('[data-item-group]').forEach(group => {
                        let any = false;
                        group.querySelectorAll('[data-wiki-item]').forEach(row => {
                            const catOk = activeCat === 'all' || row.dataset.itemCat === activeCat;
                            const textOk = !q || (row.dataset.search || '').includes(q);
                            const show = catOk && textOk;
                            row.classList.toggle('hidden', !show);
                            if (show) {
                                any = true;
                                totalVisible++;
                            }
                        });
                        group.classList.toggle('hidden', !any);
                    });
                    if (countEl) countEl.textContent = `${totalVisible} EINTRÄGE`;
                    if (emptyEl) emptyEl.classList.toggle('hidden', totalVisible > 0);
                };

                catBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        activeCat = btn.dataset.wikiItemFilter || 'all';
                        catBtns.forEach(b => {
                            const on = b === btn;
                            b.classList.toggle('bg-[#39ff14]', on);
                            b.classList.toggle('text-black', on);
                            b.classList.toggle('font-bold', on);
                        });
                        applyItemFilter();
                    });
                });

                if (searchEl) {
                    searchEl.addEventListener('input', applyItemFilter);
                    if (options.searchTerm) applyItemFilter();
                }

                const itemDock3d = content.querySelector('#wiki-item-3d-dock');
                const itemStage3d = content.querySelector('#wiki-item-3d-stage');
                const itemTitle3d = content.querySelector('#wiki-item-3d-title');
                const itemClose3d = content.querySelector('#wiki-item-3d-close');
                const itemBtns3d = Array.from(content.querySelectorAll('.wiki-item-3d-btn'));
                const isItem3dOn = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && typeof window.World3D.ensureReadyForPreview === 'function');
                if (isItem3dOn) {
                    itemBtns3d.forEach(b => {
                        b.classList.remove('hidden');
                        b.addEventListener('click', () => {
                            if (!itemDock3d || !itemStage3d) return;
                            const itemId = b.getAttribute('data-wiki-item-3d-id');
                            const itemDef = (Game && Game.items && Game.items[itemId]) ? { ...Game.items[itemId], id: itemId } : { id: itemId, name: itemId };
                            itemDock3d.classList.remove('hidden');
                            if (itemTitle3d) itemTitle3d.textContent = itemDef.name || itemId;
                            window.World3D.ensureReadyForPreview(itemStage3d, itemDef, null);
                            if (typeof itemDock3d.scrollIntoView === 'function') {
                                try { itemDock3d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
                            }
                        });
                    });
                }
                if (itemClose3d && itemDock3d) {
                    itemClose3d.addEventListener('click', () => {
                        itemDock3d.classList.add('hidden');
                        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
                            window.World3D.unmountPreview();
                        }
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
                if (searchEl) {
                    searchEl.addEventListener('input', applyCraftingFilter);
                    if (options.searchTerm) applyCraftingFilter();
                }
            } else if (category === 'locs') {
                const searchEl = content.querySelector('#wiki-locs-search');
                if (searchEl) {
                    const applyLocsFilter = () => {
                        const q = searchEl.value.trim().toLowerCase();
                        content.querySelectorAll('[data-wiki-loc]').forEach(card => {
                            card.classList.toggle('hidden', Boolean(q) && !(card.dataset.search || '').includes(q));
                        });
                    };
                    searchEl.addEventListener('input', applyLocsFilter);
                    if (options.searchTerm) applyLocsFilter();
                }

                const locDock3d = content.querySelector('#wiki-loc-3d-dock');
                const locStage3d = content.querySelector('#wiki-loc-3d-stage');
                const locTitle3d = content.querySelector('#wiki-loc-3d-title');
                const locClose3d = content.querySelector('#wiki-loc-3d-close');
                const locBtns3d = Array.from(content.querySelectorAll('.wiki-loc-3d-btn'));
                const isLoc3dOn = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && (typeof window.World3D.ensureReadyForScene === 'function' || typeof window.World3D.ensureReadyForVault === 'function'));
                if (isLoc3dOn) {
                    locBtns3d.forEach(b => {
                        b.classList.remove('hidden');
                        b.addEventListener('click', () => {
                            if (!locDock3d || !locStage3d) return;
                            const locName = String(b.getAttribute('data-wiki-loc-3d-name') || 'ORT');
                            const lc = locName.toLowerCase();
                            locDock3d.classList.remove('hidden');
                            if (locTitle3d) locTitle3d.textContent = locName;
                            if (lc.includes('vault') && typeof window.World3D.ensureReadyForVault === 'function') {
                                window.World3D.ensureReadyForVault(locStage3d, (typeof Game !== 'undefined' && Game.state) ? Game.state : null);
                            } else if (typeof window.World3D.ensureReadyForScene === 'function') {
                                let sceneOpts = { kind: 'camp', biome: 'wasteland', subView: 'rest' };
                                if (lc.includes('rusty')) sceneOpts = { kind: 'town', cityId: 'rusty_springs', subView: 'plaza' };
                                else if (lc.includes('arroyo') || lc.includes('oase')) sceneOpts = { kind: 'town', cityId: 'new_arroyo', subView: 'plaza' };
                                else if (lc.includes('zitadelle') || lc.includes('stahl')) sceneOpts = { kind: 'town', cityId: 'steel_citadel', subView: 'plaza' };
                                else if (lc.includes('geisterstadt')) sceneOpts = { kind: 'town', cityId: 'ghost_city', subView: 'plaza' };
                                else if (lc.includes('karawan') || lc.includes('stadtruf')) sceneOpts = { kind: 'town', cityId: 'rusty_springs', subView: 'caravan' };
                                else if (lc.includes('dungeon')) sceneOpts = { kind: 'camp', biome: 'bunker', subView: 'rest' };
                                else if (lc.includes('brunnen') || lc.includes('pfütze')) sceneOpts = { kind: 'camp', biome: 'oasis', subView: 'cook' };
                                else if (lc.includes('wald') || lc.includes('wälder') || lc.includes('dschungel')) sceneOpts = { kind: 'camp', biome: 'forest', subView: 'rest' };
                                else if (lc.includes('glühend') || lc.includes('sümpfe')) sceneOpts = { kind: 'camp', biome: 'radiation', subView: 'rest' };
                                window.World3D.ensureReadyForScene(locStage3d, sceneOpts, (typeof Game !== 'undefined' && Game.state) ? Game.state : null);
                            }
                            if (typeof locDock3d.scrollIntoView === 'function') {
                                try { locDock3d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
                            }
                        });
                    });
                }
                if (locClose3d && locDock3d) {
                    locClose3d.addEventListener('click', () => {
                        locDock3d.classList.add('hidden');
                        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountScene === 'function') {
                            window.World3D.unmountScene(locStage3d);
                        }
                        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountVault === 'function') {
                            window.World3D.unmountVault(locStage3d);
                        }
                    });
                }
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
                if (searchEl) {
                    searchEl.addEventListener('input', applyQuestFilter);
                    if (options.searchTerm) applyQuestFilter();
                }
            }
        },

        aktiviereHandbuchInteraktion: function(container) {
            if (!container) return;
            const kapitelTitel = Array.from(container.querySelectorAll('h2.handbuch-kapitel-titel'));
            if (kapitelTitel.length === 0) return;

            const sektionen = [];
            kapitelTitel.forEach((h2, idx) => {
                const details = document.createElement('details');
                details.className = 'handbuch-kapitel border border-green-800/80 bg-black/70 mb-2.5 transition-colors open:border-green-500/80';
                details.open = idx < 2;
                details.dataset.kapitelIndex = String(idx);

                const summary = document.createElement('summary');
                summary.className = 'cursor-pointer list-none flex items-center justify-between gap-2 px-3 py-2 bg-green-950/35 hover:bg-green-900/40 select-none';
                const titelSpan = document.createElement('span');
                titelSpan.className = 'text-base sm:text-lg font-bold text-[#39ff14] tracking-wide';
                titelSpan.textContent = h2.textContent.trim();
                const toggleIcon = document.createElement('span');
                toggleIcon.className = 'text-xs font-mono text-yellow-400 border border-green-800 px-1.5 py-0.5 shrink-0';
                toggleIcon.textContent = details.open ? '−' : '+';
                summary.appendChild(titelSpan);
                summary.appendChild(toggleIcon);
                details.appendChild(summary);

                const body = document.createElement('div');
                body.className = 'px-3 py-2.5 text-sm text-green-100 leading-relaxed border-t border-green-900/70';

                let cursor = h2.nextSibling;
                const knoten = [];
                while (cursor) {
                    const next = cursor.nextSibling;
                    if (cursor.nodeType === 1 && (cursor.matches('h2.handbuch-kapitel-titel') || cursor.classList.contains('handbuch-footer'))) {
                        break;
                    }
                    knoten.push(cursor);
                    cursor = next;
                }
                knoten.forEach(node => {
                    if (node.nodeType === 1 && node.tagName === 'HR' && !node.nextSibling) return;
                    body.appendChild(node);
                });
                details.appendChild(body);
                h2.replaceWith(details);

                details.addEventListener('toggle', () => {
                    toggleIcon.textContent = details.open ? '−' : '+';
                });

                sektionen.push({
                    details,
                    title: titelSpan.textContent,
                    searchText: (titelSpan.textContent + ' ' + body.textContent).toLowerCase()
                });
            });

            const leitstand = document.createElement('div');
            leitstand.className = 'handbuch-leitstand border border-green-700 bg-black/85 p-3 mb-3 space-y-2.5';
            const kopf = document.createElement('div');
            kopf.className = 'flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between';
            const suchInput = document.createElement('input');
            suchInput.type = 'search';
            suchInput.placeholder = 'HANDBUCH DURCHSUCHEN (Z.B. V.A.T.S., MOD, KARAWANE, KOOP)...';
            suchInput.className = 'w-full sm:flex-1 bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400';

            const aktionen = document.createElement('div');
            aktionen.className = 'flex items-center gap-1.5 shrink-0 flex-wrap';
            const statusBadge = document.createElement('span');
            statusBadge.className = 'text-[11px] font-mono text-yellow-300 border border-green-800 bg-green-950/40 px-2 py-1';
            statusBadge.textContent = `${sektionen.length} / ${sektionen.length} KAPITEL`;
            const btnAuf = document.createElement('button');
            btnAuf.type = 'button';
            btnAuf.className = 'text-[11px] font-mono border border-green-600 text-green-300 hover:bg-green-900/50 px-2 py-1';
            btnAuf.textContent = 'ALLE AUF';
            const btnZu = document.createElement('button');
            btnZu.type = 'button';
            btnZu.className = 'text-[11px] font-mono border border-green-800 text-green-400 hover:bg-green-900/50 px-2 py-1';
            btnZu.textContent = 'ALLE ZU';

            aktionen.appendChild(statusBadge);
            aktionen.appendChild(btnAuf);
            aktionen.appendChild(btnZu);
            kopf.appendChild(suchInput);
            kopf.appendChild(aktionen);
            leitstand.appendChild(kopf);

            const chips = document.createElement('div');
            chips.className = 'flex flex-wrap gap-1.5';
            sektionen.forEach((sec) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'text-[11px] font-mono border border-green-800 bg-green-950/30 text-green-300 hover:border-yellow-400 hover:text-yellow-300 px-2 py-1 transition-colors text-left';
                const kurz = sec.title.replace(/^[^\wÄÖÜäöüß]*\s*/, '').split('(')[0].trim();
                chip.textContent = kurz.length > 26 ? kurz.slice(0, 25) + '…' : kurz;
                chip.addEventListener('click', () => {
                    sec.details.classList.remove('hidden');
                    sec.details.open = true;
                    if (typeof sec.details.scrollIntoView === 'function') {
                        sec.details.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                });
                chips.appendChild(chip);
            });
            leitstand.appendChild(chips);

            const leerHinweis = document.createElement('div');
            leerHinweis.className = 'hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 p-3 text-sm font-mono';
            leerHinweis.textContent = 'Keine passenden Handbuch-Kapitel gefunden.';

            btnAuf.addEventListener('click', () => {
                sektionen.forEach(s => { if (!s.details.classList.contains('hidden')) s.details.open = true; });
            });
            btnZu.addEventListener('click', () => {
                sektionen.forEach(s => { s.details.open = false; });
            });
            suchInput.addEventListener('input', () => {
                const q = suchInput.value.trim().toLowerCase();
                let treffer = 0;
                sektionen.forEach((sec, i) => {
                    const passt = !q || sec.searchText.includes(q);
                    sec.details.classList.toggle('hidden', !passt);
                    if (passt) {
                        treffer++;
                        sec.details.open = q ? true : i < 2;
                    }
                });
                statusBadge.textContent = `${treffer} / ${sektionen.length} KAPITEL`;
                leerHinweis.classList.toggle('hidden', treffer > 0);
            });

            const ersteSektion = sektionen[0]?.details;
            if (ersteSektion) {
                container.insertBefore(leitstand, ersteSektion);
                container.insertBefore(leerHinweis, ersteSektion);
            }
        },
    });
    if (typeof window !== 'undefined') window.WikiRenderLoaded = true;
})();
