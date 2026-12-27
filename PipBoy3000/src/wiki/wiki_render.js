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

        if (typeof document !== 'undefined' && document && !document._wikiSlashBound) {
            document._wikiSlashBound = true;
            document.addEventListener('keydown', (e) => {
                if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
                const active = document.activeElement;
                if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;
                const searchEl = document.getElementById('wiki-global-search');
                const wikiView = document.getElementById('wiki-content');
                if (searchEl && wikiView && searchEl.offsetParent !== null) {
                    e.preventDefault();
                    searchEl.focus();
                    searchEl.select();
                }
            });
        }
    };

    const updateCodexChrome = () => {
        const stats = window.WikiRegistry ? window.WikiRegistry.getStats() : null;
        const mastery = (window.WikiManual && typeof window.WikiManual.getCodexMastery === 'function')
            ? window.WikiManual.getCodexMastery(stats)
            : { pct: 0, rank: 'REKRUT' };
        const pill = document.getElementById('wiki-mastery-pill');
        if (pill) pill.textContent = `KODEX ${mastery.pct}% · ${mastery.rank}`;

        const strip = document.getElementById('wiki-telemetry-strip');
        if (!strip) return;
        const st = (typeof Game !== 'undefined' && Game.state) ? Game.state : null;
        if (!st || !st.stats) {
            strip.innerHTML = `<div class="text-[11px] font-mono text-green-300">STANDBY · RobCo Überlebensdatenbank bereit (${stats ? stats.itemsTotal : 0} Einträge · Taste <kbd class="px-1 border border-green-700 rounded">/</kbd> für Suche)</div>`;
            return;
        }
        const eqWpn = st.equip?.weapon?.name || 'Fäuste / Keine Waffe';
        const sector = (st.pos && Number.isFinite(st.pos.x)) ? `${st.pos.x},${st.pos.y}` : '—';
        strip.innerHTML = `
            <div class="wiki-telemetry-items">
                <span>👤 <b class="text-green-100">${escHtml(st.name || 'Wanderer')}</b></span>
                <span>⭐ LVL <b class="text-yellow-300">${Number(st.lvl || 1)}</b></span>
                <span>🪙 <b class="text-amber-300">${Number(st.caps || 0)} KK</b></span>
                <span>🔫 <b class="text-cyan-300">${escHtml(eqWpn)}</b></span>
                <span>📍 SEKTOR <b class="text-[#39ff14]">[${sector}]</b></span>
            </div>
            <div class="wiki-telemetry-meter" title="Gesamtfortschritt im Feld-Kodex">
                <span class="text-[10px] font-mono text-green-300 shrink-0">KODEX ${mastery.pct}%</span>
                <div class="wiki-telemetry-bar"><div class="wiki-telemetry-bar-fill" style="width:${mastery.pct}%"></div></div>
            </div>
        `;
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
            updateCodexChrome();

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
                const tacticalDeck = (typeof window !== 'undefined' && window.WikiManual && typeof window.WikiManual.renderTacticalDeckHtml === 'function')
                    ? window.WikiManual.renderTacticalDeckHtml()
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
                    ${tacticalDeck}
                    <div id="wiki-handbuch-text" role="status">Lade Handbuch...</div>
                </section>`;

                bindJumpButtons(content);
                if (typeof window !== 'undefined' && window.WikiManual && typeof window.WikiManual.bindTacticalDeck === 'function') {
                    window.WikiManual.bindTacticalDeck(content);
                }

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
                    rustMutant:   { habitat: 'Überflutetes Industrie-Tal · Verglaster Krater', taktik: 'Rostpanzer blockt 40% Schaden – lecken Schulter-Tank anvisieren oder im Regen mit EMP/Blitz überladen.' },
                    sentryBot:    { habitat: 'Militärbunker · Funkturm', taktik: 'Schwere Panzerung! Fusionskern-Schwachstelle oder EMP-Überladung nutzen.' },
                    deathclaw:    { habitat: 'Funkturm · Gebirge · Endzone', taktik: 'Apex-Raubtier! Zuerst Beine verkrüppeln, dann Bauch oder Kopf mit AP-Munition.' },
                    sporeCarrier: { habitat: 'Sub-Rail Vault 22 (Bio-Sektor)', taktik: 'Sporenkapseln auf der Schulter ausschalten; empfindlich gegen Flammenwaffen.' },
                    sporeBrute:   { habitat: 'Sub-Rail Vault 22 (Bio-Tiefsektor)', taktik: 'Myzel-Koloss mit hoher Masse; Sporenherz oder Schwere Risse anvisieren.' },
                    chronoDrone:  { habitat: 'Sub-Rail Vault 99 (Chrono-Sektor)', taktik: 'Phasen-Kern unterbricht Zeit-Schilde; EMP-Waffen wirken verheerend.' },
                    phaseGhoul:   { habitat: 'Sub-Rail Vault 99 (Phasen-Riss)', taktik: 'Extrem flink im Phasenwechsel; Beine früh verkrüppeln oder Kopfschuss setzen.' },
                    vaultGuard:   { habitat: 'Sub-Rail Vault 51 & Vault 00', taktik: 'Gepanzerter Vault-Sicherheitsbeamter; Waffenarm oder Visier anvisieren.' },
                    primeAutomaton:{ habitat: 'Sub-Rail Vault 00 (Prime-Kern)', taktik: 'Elite-Automaton: Overdrive-Kern mit AP/EMP brechen, danach Sensoren blenden.' }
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
                        <div id="wiki-compare-dock" class="hidden wiki-compare-dock rounded-md border-2 border-amber-500/80 bg-[#050d06] p-3 mb-3"></div>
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
                                        <div class="flex items-center gap-1 shrink-0">
                                            ${(['weapon', 'body', 'head', 'arms', 'legs', 'feet', 'back'].includes(item.type)) ? `<button type="button" class="wiki-compare-btn text-[10px] font-mono border border-amber-700/80 text-amber-300 hover:border-amber-400 px-2 py-0.5" data-wiki-compare-id="${escAttr(item.id)}">⚖️ VERGLEICH</button>` : ''}
                                            <button type="button" class="wiki-item-3d-btn hidden text-[10px] font-mono border border-cyan-600/80 text-cyan-300 hover:border-[#39ff14] hover:text-[#39ff14] px-2 py-0.5" data-wiki-item-3d-id="${escAttr(item.id)}">🔮 3D</button>
                                        </div>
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
                    const readyCount = Game.recipes.filter(r => {
                        const isKnown = (Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id)) || r.lvl <= 1 || r.type === 'cooking';
                        return isKnown && Object.entries(r.req || {}).every(([id, need]) => (invCounts[id] || 0) >= need);
                    }).length;
                    html += `
                        <div class="wiki-sticky-bar rounded-md border border-green-700 p-3 mb-3 sticky top-0 z-10 space-y-2">
                            <input id="wiki-crafting-search" type="search" value="${escAttr(options.searchTerm || '')}" placeholder="BAUPLÄNE DURCHSUCHEN (PRODUKT ODER ZUTATEN)..." class="w-full bg-black/90 border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400">
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
                                <button type="button" data-crafting-filter="all" class="px-2 py-0.5 rounded border border-[#39ff14] bg-[#39ff14] text-black font-bold">ALLE (${Game.recipes.length})</button>
                                <button type="button" data-crafting-filter="workbench" class="px-2 py-0.5 rounded border border-green-700 text-green-300 hover:border-[#39ff14]">🔧 WERKBANK (${wbCount})</button>
                                <button type="button" data-crafting-filter="cooking" class="px-2 py-0.5 rounded border border-amber-700 text-amber-300 hover:border-amber-400">🔥 LAGERFEUER (${cookCount})</button>
                                <button type="button" data-crafting-filter="craftable" class="px-2 py-0.5 rounded border border-cyan-700 text-cyan-300 hover:border-[#39ff14]">✓ BEREIT (${readyCount})</button>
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
                            <article data-wiki-recipe="true" data-station="${isCook ? 'cooking' : 'workbench'}" data-known="${isKnown ? '1' : '0'}" data-can-build="${canBuild && isKnown ? '1' : '0'}" data-search="${escAttr(searchStr)}" class="wiki-card rounded-md border ${canBuild && isKnown ? 'border-[#39ff14]/80' : 'border-green-800'} p-3 flex flex-col justify-between gap-2 ${isKnown ? '' : 'opacity-65'}">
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
                                        ${!isKnown ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded border border-amber-700 text-amber-400 font-bold">${r.veteranOnly ? '🎖️ NG+ I+ VETERAN' : 'BAUPLAN / KOPFGELD'}</span>` : ''}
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

                const compareDock = content.querySelector('#wiki-compare-dock');
                const compareBtns = Array.from(content.querySelectorAll('.wiki-compare-btn'));
                let compareIds = [];
                const renderCompareDock = () => {
                    if (!compareDock) return;
                    if (compareIds.length === 0) {
                        compareDock.classList.add('hidden');
                        compareDock.innerHTML = '';
                        return;
                    }
                    compareDock.classList.remove('hidden');
                    const a = Game.items?.[compareIds[0]];
                    const b = compareIds[1] ? Game.items?.[compareIds[1]] : null;
                    const fmtDelta = (v1, v2, unit = '') => {
                        if (!b) return '';
                        const d = Number(v2 || 0) - Number(v1 || 0);
                        if (d === 0) return '<span class="text-gray-400"> (±0)</span>';
                        return d > 0
                            ? `<span class="text-[#39ff14]"> (+${d}${unit})</span>`
                            : `<span class="text-red-400"> (${d}${unit})</span>`;
                    };
                    const cardHtml = (it, other, isSecond) => {
                        if (!it) {
                            return `<div class="border border-dashed border-amber-700/70 rounded p-2.5 flex items-center justify-center text-xs font-mono text-amber-300/80">Wähle ein 2. Ausrüstungs-Item via „⚖️ VERGLEICH“…</div>`;
                        }
                        const bonusTxt = it.bonus ? Object.entries(it.bonus).map(([k, v]) => `${k.toUpperCase()} ${v > 0 ? '+' : ''}${v}`).join(' · ') : 'Kein Spezial-Bonus';
                        return `
                            <div class="border border-green-800 bg-black/80 rounded p-2.5 space-y-1">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="font-bold text-sm text-green-100 truncate">${escHtml(it.name)}</span>
                                    <span class="text-[10px] font-mono text-amber-300">${Number(it.cost || 0)} KK${isSecond && other ? fmtDelta(other.cost, it.cost, ' KK') : ''}</span>
                                </div>
                                <div class="flex flex-wrap gap-2 text-xs font-mono">
                                    ${it.baseDmg || (other && other.baseDmg) ? `<span class="text-red-300">DMG <b>${Number(it.baseDmg || 0)}</b>${isSecond && other ? fmtDelta(other.baseDmg, it.baseDmg) : ''}</span>` : ''}
                                    ${it.def || (other && other.def) ? `<span class="text-green-300">DEF <b>${Number(it.def || 0)}</b>${isSecond && other ? fmtDelta(other.def, it.def) : ''}</span>` : ''}
                                    ${it.slots || (other && other.slots) ? `<span class="text-amber-300">SLOTS <b>+${Number(it.slots || 0)}</b>${isSecond && other ? fmtDelta(other.slots, it.slots) : ''}</span>` : ''}
                                </div>
                                <div class="text-[11px] font-mono text-cyan-300">${escHtml(bonusTxt)}</div>
                            </div>
                        `;
                    };
                    compareDock.innerHTML = `
                        <div class="flex items-center justify-between gap-2 mb-2">
                            <div class="text-xs font-mono text-amber-300 font-bold tracking-wider">⚖️ ROBCO AUSRÜSTUNGS-VERGLEICH (${compareIds.length}/2)</div>
                            <button type="button" id="wiki-compare-clear" class="px-2 py-0.5 text-[11px] font-mono border border-amber-700 text-amber-300 hover:border-amber-400">LEEREN ✕</button>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${cardHtml(a, b, false)}
                            ${cardHtml(b, a, true)}
                        </div>
                    `;
                    compareDock.querySelector('#wiki-compare-clear')?.addEventListener('click', () => {
                        compareIds = [];
                        compareBtns.forEach(x => x.classList.remove('bg-amber-400', 'text-black', 'font-bold'));
                        renderCompareDock();
                    });
                };
                compareBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const id = btn.dataset.wikiCompareId;
                        if (!id) return;
                        if (compareIds.includes(id)) {
                            compareIds = compareIds.filter(x => x !== id);
                        } else {
                            if (compareIds.length >= 2) compareIds.shift();
                            compareIds.push(id);
                        }
                        compareBtns.forEach(x => {
                            const on = compareIds.includes(x.dataset.wikiCompareId);
                            x.classList.toggle('bg-amber-400', on);
                            x.classList.toggle('text-black', on);
                            x.classList.toggle('font-bold', on);
                        });
                        renderCompareDock();
                        if (compareIds.length === 1 && typeof compareDock?.scrollIntoView === 'function') {
                            try { compareDock.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
                        }
                    });
                });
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
                            || (activeStationFilter === 'craftable' && card.dataset.canBuild === '1')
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

            const READ_KEY = 'pipboy_manual_read_v1';
            let readSet = new Set();
            try {
                const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(READ_KEY) : null;
                if (raw) readSet = new Set(JSON.parse(raw));
            } catch (_) {}
            const saveReadSet = () => {
                try {
                    if (typeof localStorage !== 'undefined') localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
                } catch (_) {}
            };

            const classifyTopic = (titleText) => {
                const t = titleText.toLowerCase();
                if (/kampf|v\.a\.t\.s|schleich|rüstung|mods|arsenal|waffe/.test(t)) return 'combat';
                if (/basis|werkbank|lagerfeuer|kochen|begleiter|perks|s\.p\.e\.c\.i\.a\.l|craft/.test(t)) return 'base';
                if (/karte|biom|wetter|stadt|dungeon|boss|sub-rail|new game|endgame|ruinen|quest/.test(t)) return 'world';
                if (/koop|multiplayer|handel|tasten|steuerung|system|archiv/.test(t)) return 'coop';
                return 'base';
            };

            const sektionen = [];
            kapitelTitel.forEach((h2, idx) => {
                const details = document.createElement('details');
                details.className = 'handbuch-kapitel rounded-md border border-green-800/80 bg-black/75 mb-2.5 transition-colors open:border-[#39ff14]/80 overflow-hidden';
                details.open = idx < 2;
                details.dataset.kapitelIndex = String(idx);

                const rawTitle = h2.textContent.trim();
                const topic = classifyTopic(rawTitle);
                details.dataset.kapitelTopic = topic;
                const akteNr = `AKTE ${String(idx + 1).padStart(2, '0')}`;
                const kapitelKey = `akte_${idx + 1}`;
                const isReadInit = readSet.has(kapitelKey);

                const summary = document.createElement('summary');
                summary.className = 'cursor-pointer list-none flex items-center justify-between gap-2 px-3 py-2.5 bg-green-950/35 hover:bg-green-900/40 select-none';
                const leftWrap = document.createElement('span');
                leftWrap.className = 'flex items-center gap-2 min-w-0';
                const akteBadge = document.createElement('span');
                akteBadge.className = 'wiki-dossier-badge text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-cyan-700 text-cyan-300 bg-black/80 shrink-0';
                akteBadge.textContent = akteNr;
                const titelSpan = document.createElement('span');
                titelSpan.className = 'text-sm sm:text-base font-bold text-[#39ff14] tracking-wide truncate';
                titelSpan.textContent = rawTitle;
                leftWrap.appendChild(akteBadge);
                leftWrap.appendChild(titelSpan);

                const rightWrap = document.createElement('span');
                rightWrap.className = 'flex items-center gap-1.5 shrink-0';
                const readBtn = document.createElement('button');
                readBtn.type = 'button';
                readBtn.className = `text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${isReadInit ? 'border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14] font-bold' : 'border-green-800 text-green-400 hover:border-green-500'}`;
                readBtn.textContent = isReadInit ? '✓ STUDIERT' : '○ MERKEN';
                const toggleIcon = document.createElement('span');
                toggleIcon.className = 'text-xs font-mono text-yellow-400 border border-green-800 rounded px-1.5 py-0.5 shrink-0';
                toggleIcon.textContent = details.open ? '−' : '+';
                rightWrap.appendChild(readBtn);
                rightWrap.appendChild(toggleIcon);

                summary.appendChild(leftWrap);
                summary.appendChild(rightWrap);
                details.appendChild(summary);

                const body = document.createElement('div');
                body.className = 'px-3.5 py-3 text-sm text-green-100 leading-relaxed border-t border-green-900/70';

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
                    idx,
                    kapitelKey,
                    topic,
                    details,
                    body,
                    readBtn,
                    title: rawTitle,
                    searchText: (rawTitle + ' ' + body.textContent).toLowerCase()
                });
            });

            sektionen.forEach((sec, i) => {
                if (i < sektionen.length - 1) {
                    const nextSec = sektionen[i + 1];
                    const nextBar = document.createElement('div');
                    nextBar.className = 'mt-3 pt-2 border-t border-green-950/80 flex justify-end';
                    const nextBtn = document.createElement('button');
                    nextBtn.type = 'button';
                    nextBtn.className = 'text-[11px] font-mono border border-cyan-700 text-cyan-300 hover:border-[#39ff14] hover:text-[#39ff14] rounded px-2.5 py-1';
                    nextBtn.textContent = `NÄCHSTE AKTE (${String(i + 2).padStart(2, '0')}) →`;
                    nextBtn.addEventListener('click', () => {
                        nextSec.details.classList.remove('hidden');
                        nextSec.details.open = true;
                        if (typeof nextSec.details.scrollIntoView === 'function') {
                            try { nextSec.details.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
                        }
                    });
                    nextBar.appendChild(nextBtn);
                    sec.body.appendChild(nextBar);
                }
            });

            const leitstand = document.createElement('div');
            leitstand.className = 'handbuch-leitstand rounded-md border border-green-700 bg-black/85 p-3 mb-3 space-y-2.5';
            const kopf = document.createElement('div');
            kopf.className = 'flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between';
            const suchInput = document.createElement('input');
            suchInput.type = 'search';
            suchInput.placeholder = 'AKTEN-ARCHIV DURCHSUCHEN (Z.B. V.A.T.S., MOD, KARAWANE, KOOP)...';
            suchInput.className = 'w-full sm:flex-1 bg-black border border-green-600 rounded px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400';

            const aktionen = document.createElement('div');
            aktionen.className = 'flex items-center gap-1.5 shrink-0 flex-wrap';
            const statusBadge = document.createElement('span');
            statusBadge.className = 'text-[11px] font-mono text-yellow-300 border border-green-800 rounded bg-green-950/40 px-2 py-1';
            statusBadge.textContent = `${sektionen.length} / ${sektionen.length} KAPITEL`;
            const studyBadge = document.createElement('span');
            studyBadge.className = 'text-[11px] font-mono text-cyan-300 border border-cyan-800 rounded bg-cyan-950/30 px-2 py-1';
            const updateStudyBadge = () => {
                const done = sektionen.filter(s => readSet.has(s.kapitelKey)).length;
                studyBadge.textContent = `✓ ${done}/${sektionen.length} STUDIERT`;
            };
            updateStudyBadge();

            sektionen.forEach(sec => {
                sec.readBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (readSet.has(sec.kapitelKey)) readSet.delete(sec.kapitelKey);
                    else readSet.add(sec.kapitelKey);
                    const on = readSet.has(sec.kapitelKey);
                    sec.readBtn.textContent = on ? '✓ STUDIERT' : '○ MERKEN';
                    sec.readBtn.className = `text-[10px] font-mono px-2 py-0.5 rounded border transition-colors ${on ? 'border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14] font-bold' : 'border-green-800 text-green-400 hover:border-green-500'}`;
                    saveReadSet();
                    updateStudyBadge();
                });
            });

            const btnAuf = document.createElement('button');
            btnAuf.type = 'button';
            btnAuf.className = 'text-[11px] font-mono border border-green-600 rounded text-green-300 hover:bg-green-900/50 px-2 py-1';
            btnAuf.textContent = 'ALLE AUF';
            const btnZu = document.createElement('button');
            btnZu.type = 'button';
            btnZu.className = 'text-[11px] font-mono border border-green-800 rounded text-green-400 hover:bg-green-900/50 px-2 py-1';
            btnZu.textContent = 'ALLE ZU';

            aktionen.appendChild(statusBadge);
            aktionen.appendChild(studyBadge);
            aktionen.appendChild(btnAuf);
            aktionen.appendChild(btnZu);
            kopf.appendChild(suchInput);
            kopf.appendChild(aktionen);
            leitstand.appendChild(kopf);

            let activeTopic = 'all';
            const topicBar = document.createElement('div');
            topicBar.className = 'flex flex-wrap gap-1.5 text-[11px] font-mono';
            const topics = [
                { key: 'all', label: `ALLE (${sektionen.length})` },
                { key: 'combat', label: '⚔️ KAMPF & MODS' },
                { key: 'base', label: '🔧 BASIS & CRAFTING' },
                { key: 'world', label: '🌍 WELT & ENDGAME' },
                { key: 'coop', label: '👥 KOOP & SYSTEM' }
            ];
            const topicBtns = [];
            topics.forEach((tp, idx) => {
                const tb = document.createElement('button');
                tb.type = 'button';
                tb.dataset.handbuchTopic = tp.key;
                tb.className = `px-2 py-0.5 rounded border ${idx === 0 ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-800 text-green-300 hover:border-[#39ff14]'}`;
                tb.textContent = tp.label;
                topicBtns.push(tb);
                topicBar.appendChild(tb);
            });
            leitstand.appendChild(topicBar);

            const chips = document.createElement('div');
            chips.className = 'flex flex-wrap gap-1.5';
            sektionen.forEach((sec, idx) => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'text-[11px] font-mono rounded border border-green-800 bg-green-950/30 text-green-300 hover:border-yellow-400 hover:text-yellow-300 px-2 py-1 transition-colors text-left';
                const kurz = sec.title.replace(/^[^\wÄÖÜäöüß]*\s*/, '').split('(')[0].trim();
                chip.textContent = `${String(idx + 1).padStart(2, '0')} · ${kurz.length > 22 ? kurz.slice(0, 21) + '…' : kurz}`;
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
            leerHinweis.className = 'hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 rounded-md p-3 text-sm font-mono';
            leerHinweis.textContent = 'Keine passenden Handbuch-Kapitel gefunden.';

            const applyManualFilter = () => {
                const q = suchInput.value.trim().toLowerCase();
                let treffer = 0;
                sektionen.forEach((sec, i) => {
                    const topicOk = activeTopic === 'all' || sec.topic === activeTopic;
                    const textOk = !q || sec.searchText.includes(q);
                    const passt = topicOk && textOk;
                    sec.details.classList.toggle('hidden', !passt);
                    if (passt) {
                        treffer++;
                        sec.details.open = (q || activeTopic !== 'all') ? true : i < 2;
                    }
                });
                statusBadge.textContent = `${treffer} / ${sektionen.length} KAPITEL`;
                leerHinweis.classList.toggle('hidden', treffer > 0);
            };

            topicBtns.forEach(tb => {
                tb.addEventListener('click', () => {
                    activeTopic = tb.dataset.handbuchTopic || 'all';
                    topicBtns.forEach(b => {
                        const on = b === tb;
                        b.className = `px-2 py-0.5 rounded border ${on ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-800 text-green-300 hover:border-[#39ff14]'}`;
                    });
                    applyManualFilter();
                });
            });

            btnAuf.addEventListener('click', () => {
                sektionen.forEach(s => { if (!s.details.classList.contains('hidden')) s.details.open = true; });
            });
            btnZu.addEventListener('click', () => {
                sektionen.forEach(s => { s.details.open = false; });
            });
            suchInput.addEventListener('input', applyManualFilter);

            const ersteSektion = sektionen[0]?.details;
            if (ersteSektion) {
                container.insertBefore(leitstand, ersteSektion);
                container.insertBefore(leerHinweis, ersteSektion);
            }
        },

        _renderHighscoreBox: function(scores, overlay) {
            scores.sort((a, b) => (b.lvl || 0) - (a.lvl || 0) || (b.xp || 0) - (a.xp || 0));
            const box = document.createElement('div');
            box.className = "pip-modal-box max-w-2xl h-full max-h-full flex flex-col relative pointer-events-auto p-4";
            box.onclick = (e) => e.stopPropagation();

            const closeBtn = document.createElement('button');
            closeBtn.type = "button";
            closeBtn.className = "action-button w-full mt-3 shrink-0";
            closeBtn.textContent = "SCHLIESSEN (ESC)";
            closeBtn.onclick = function() { UI.leaveDialog(); };

            const totalLegends = scores.length;
            const fallenCount = scores.filter(s => s && s.status === 'dead').length;
            const seasonCount = scores.filter(s => s && (s.seasonModifier || s.seasonTrophy)).length;
            const maxLvl = scores.reduce((mx, s) => Math.max(mx, Number((s && s.lvl) || 0)), 0);
            const totalBosses = scores.reduce((sum, s) => sum + Number((s && s.bossesKilled) || 0), 0);

            box.innerHTML = `
                <div class="pip-header"><h2 class="pip-title">VAULT LEGENDS · RUHMESHALLE</h2></div>
                <div id="vault-legends-summary" class="grid grid-cols-4 gap-1.5 text-center text-[11px] font-mono border border-green-900/70 bg-green-950/20 p-1.5 mb-2 shrink-0">
                    <div><div class="text-green-600 text-[9px]">LEGENDEN</div><div class="text-[#39ff14] font-bold">${totalLegends}</div></div>
                    <div><div class="text-green-600 text-[9px]">GEFALLEN</div><div class="text-red-400 font-bold">${fallenCount}</div></div>
                    <div><div class="text-green-600 text-[9px]">MAX LVL</div><div class="text-yellow-300 font-bold">${maxLvl}</div></div>
                    <div><div class="text-green-600 text-[9px]">BOSSE</div><div class="text-amber-300 font-bold">${totalBosses}</div></div>
                </div>
                <div id="vault-legends-filters" class="flex flex-wrap gap-1.5 mb-2 shrink-0 text-[11px] font-mono">
                    <button type="button" data-legend-filter="all" class="legend-filter-btn flex-1 border border-[#39ff14] bg-green-950/40 text-[#39ff14] font-bold py-1">ALLE (${totalLegends})</button>
                    <button type="button" data-legend-filter="alive" class="legend-filter-btn flex-1 border border-green-900 text-green-400 py-1">🟢 LEBEND (${totalLegends - fallenCount})</button>
                    <button type="button" data-legend-filter="dead" class="legend-filter-btn flex-1 border border-green-900 text-red-400 py-1">💀 GEFALLEN (${fallenCount})</button>
                    <button type="button" data-legend-filter="season" class="legend-filter-btn flex-1 border border-green-900 text-cyan-300 py-1">🏅 SEASON (${seasonCount})</button>
                </div>
                <div class="flex justify-between mb-2 text-xs text-green-400 uppercase font-bold px-2 shrink-0">
                    <span class="w-7">#</span>
                    <span class="flex-1 cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('name')">NAME</span>
                    <span class="w-12 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('lvl')">LVL</span>
                    <span class="w-14 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('kills')">KILLS</span>
                    <span class="w-14 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('bosses')">BOSSE</span>
                    <span class="w-20 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList('xp')">EXP</span>
                </div>
                <div id="highscore-list" class="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-0 border-b border-green-900/50 mb-2"></div>
            `;
            box.appendChild(closeBtn);

            const listContainer = box.querySelector('#highscore-list');
            if (listContainer) listContainer.dataset.rawScores = JSON.stringify(scores);
            let activeSort = 'lvl';
            let activeFilter = 'all';

            UI.renderHighscoreList = (sortBy) => {
                if (sortBy) activeSort = sortBy;
                const container = document.getElementById('highscore-list');
                if (!container) return;
                let data = JSON.parse(container.dataset.rawScores || '[]');
                if (activeFilter === 'alive') data = data.filter(e => e && e.status !== 'dead');
                else if (activeFilter === 'dead') data = data.filter(e => e && e.status === 'dead');
                else if (activeFilter === 'season') data = data.filter(e => e && (e.seasonModifier || e.seasonTrophy));

                if (activeSort === 'name') data.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
                else if (activeSort === 'lvl') data.sort((a, b) => (b.lvl || 0) - (a.lvl || 0) || (b.xp || 0) - (a.xp || 0));
                else if (activeSort === 'kills') data.sort((a, b) => (b.kills || 0) - (a.kills || 0) || (b.lvl || 0) - (a.lvl || 0));
                else if (activeSort === 'bosses') data.sort((a, b) => (b.bossesKilled || 0) - (a.bossesKilled || 0) || (b.lvl || 0) - (a.lvl || 0));
                else if (activeSort === 'xp') data.sort((a, b) => (b.xp || 0) - (a.xp || 0));

                container.innerHTML = '';
                if (data.length === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'text-green-700 text-sm font-mono py-4 text-center';
                    empty.textContent = 'Keine Einträge für diesen Filter.';
                    container.appendChild(empty);
                    return;
                }
                data.forEach((entry, idx) => {
                    const isDead = entry.status === 'dead';
                    const isTop3 = idx < 3 && activeFilter === 'all';
                    const row = document.createElement('div');
                    row.className = "py-2 border-b border-green-900/30 " + (isTop3 ? "text-yellow-400 font-bold bg-yellow-900/10 " : (isDead ? "text-gray-400 italic " : "text-green-400 "));
                    const icon = isDead ? '💀' : (isTop3 ? '🏆' : '🟢');
                    const topLine = document.createElement('div');
                    topLine.className = 'flex justify-between items-center text-base px-1';
                    const mk = (cls, txt) => { const s = document.createElement('span'); s.className = cls; s.textContent = String(txt); return s; };
                    topLine.append(
                        mk('w-7 opacity-50', idx + 1),
                        mk('flex-1 truncate pr-2', `${icon} ${entry.name || 'Unknown'}`),
                        mk('w-12 text-right', entry.lvl || 1),
                        mk('w-14 text-right', entry.kills || 0),
                        mk('w-14 text-right text-red-300', entry.bossesKilled || 0),
                        mk('w-20 text-right font-mono text-sm opacity-80', entry.xp || 0)
                    );
                    row.appendChild(topLine);
                    const metaBits = [];
                    if (entry.hardcoreMode) metaBits.push('💀 HARTER MODUS');
                    if (entry.seasonTrophy) {
                        const sKey = entry.seasonKey ? ` (${entry.seasonKey})` : '';
                        metaBits.push(entry.seasonTrophyUnlocked ? `🏅 ${entry.seasonTrophy}${sKey}` : `🎯 ${entry.seasonTrophy}${sKey}`);
                    } else if (entry.seasonModifier) {
                        metaBits.push(`🏅 ${entry.seasonModifier}`);
                    }
                    if (entry.seal) metaBits.push(String(entry.seal));
                    if (Number(entry.daysSurvived) > 0) metaBits.push(`☀️ ${entry.daysSurvived} Tage`);
                    if (Number.isFinite(entry.exploredCount)) metaBits.push(`🗺️ ${entry.exploredCount}/100 Sek.`);
                    if (Number.isFinite(entry.badgesCount)) metaBits.push(`Abzeichen ${entry.badgesCount}/${entry.badgesTotal || 12}`);
                    if (Number(entry.dungeonsCleared) > 0) metaBits.push(`Dungeons ${entry.dungeonsCleared}`);
                    if (isDead && entry.deathCause) metaBits.push(`Ursache: ${entry.deathCause}`);
                    if (metaBits.length > 0) {
                        const subLine = document.createElement('div');
                        subLine.className = `text-[10px] font-mono pl-8 pr-2 truncate ${isDead ? 'text-red-400/85' : 'text-green-500/80'}`;
                        subLine.textContent = metaBits.join(' · ');
                        row.appendChild(subLine);
                    }
                    container.appendChild(row);
                });
            };

            box.querySelectorAll('.legend-filter-btn').forEach(btn => {
                btn.onclick = () => {
                    activeFilter = btn.dataset.legendFilter || 'all';
                    box.querySelectorAll('.legend-filter-btn').forEach(b => {
                        const active = (b.dataset.legendFilter || 'all') === activeFilter;
                        b.className = active
                            ? 'legend-filter-btn flex-1 border border-[#39ff14] bg-green-950/40 text-[#39ff14] font-bold py-1'
                            : 'legend-filter-btn flex-1 border border-green-900 text-green-400 py-1';
                    });
                    UI.renderHighscoreList();
                };
            });

            overlay.innerHTML = '';
            overlay.appendChild(box);
            UI.renderHighscoreList('lvl');
        },

        _drawVaultBoyImpl: function(canvasId) {
            const canvas = document.getElementById(canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const st = (typeof Game !== 'undefined' && Game.state) ? Game.state : {};
            const eq = st.equip || {};
            const cx = w / 2, cy = h / 2 - 4;
            const hpRatio = Math.max(0, Math.min(1, Number(st.hp ?? 100) / Math.max(1, Number(st.maxHp ?? 100))));
            const radRatio = Math.max(0, Math.min(1, Number(st.rads || 0) / Math.max(1, Number(st.maxHp ?? 100))));
            ctx.save();
            const safeStrokeRect = (x, y, rw, rh) => {
                if (typeof ctx.strokeRect === 'function') ctx.strokeRect(x, y, rw, rh);
                else { ctx.beginPath(); ctx.rect(x, y, rw, rh); ctx.stroke(); }
            };
            const bgGrad = typeof ctx.createRadialGradient === 'function' ? ctx.createRadialGradient(cx, cy, 12, cx, cy, 126) : null;
            if (bgGrad) {
                bgGrad.addColorStop(0, 'rgba(57, 255, 20, 0.16)');
                bgGrad.addColorStop(0.65, 'rgba(10, 48, 12, 0.08)');
                bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = bgGrad;
                ctx.fillRect(0, 0, w, h);
            }
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.12)';
            ctx.lineWidth = 1;
            for (let y = 12; y < h; y += 14) { ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(w - 8, y); ctx.stroke(); }
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.28)';
            if (typeof ctx.setLineDash === 'function') ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.arc(cx, cy - 6, 94, 0, Math.PI * 2); ctx.stroke();
            if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.55)';
            ctx.fillStyle = 'rgba(57, 255, 20, 0.1)';
            ctx.beginPath();
            if (typeof ctx.ellipse === 'function') ctx.ellipse(cx, cy + 106, 62, 13, 0, 0, Math.PI * 2);
            else { ctx.save(); ctx.translate(cx, cy + 106); if (typeof ctx.scale === 'function') ctx.scale(1, 0.22); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.restore(); }
            ctx.fill(); ctx.stroke();
            ctx.strokeStyle = hpRatio > 0.35 ? 'rgba(57, 255, 20, 0.55)' : 'rgba(239, 68, 68, 0.75)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(10, cy + 126); ctx.lineTo(cx - 48, cy + 126); ctx.lineTo(cx - 38, cy + 114);
            ctx.lineTo(cx - 30, cy + 134); ctx.lineTo(cx - 20, cy + 106); ctx.lineTo(cx - 10, cy + 136);
            ctx.lineTo(cx, cy + 126); ctx.lineTo(w - 10, cy + 126);
            ctx.stroke();
            const armorGlow = radRatio > 0.25 ? '#eab308' : '#39ff14';
            ctx.strokeStyle = '#39ff14';
            ctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
            ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(57, 255, 20, 0.45)'; ctx.shadowBlur = 8;
            const isHeavy = Boolean(eq.body && ['power_armor', 'power_armor_t51', 'combat_armor', 'metal_armor', 'synth_armor'].includes(eq.body.id));
            const hasBody = Boolean(eq.body && eq.body.id);
            if (eq.back && eq.back.id) {
                ctx.save(); ctx.fillStyle = 'rgba(34, 211, 238, 0.18)'; ctx.strokeStyle = '#22d3ee';
                ctx.beginPath();
                if (typeof ctx.roundRect === 'function') ctx.roundRect(cx - 42, cy - 40, 22, 62, 5);
                else ctx.rect(cx - 42, cy - 40, 22, 62);
                ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(cx - 34, cy - 40); ctx.lineTo(cx - 34, cy - 64); ctx.stroke();
                ctx.restore();
            }
            const drawLeg = (side) => {
                const sx = side < 0 ? -1 : 1;
                ctx.fillStyle = hasBody ? 'rgba(57, 255, 20, 0.18)' : 'rgba(57, 255, 20, 0.11)';
                ctx.beginPath();
                ctx.moveTo(cx + sx * 4, cy + 28); ctx.lineTo(cx + sx * 21, cy + 28); ctx.lineTo(cx + sx * 25, cy + 62);
                ctx.lineTo(cx + sx * 22, cy + 92); ctx.lineTo(cx + sx * 9, cy + 92); ctx.lineTo(cx + sx * 6, cy + 56);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
                ctx.fillRect(cx + sx * 12 - 5, cy + 56, 10, 9);
            };
            drawLeg(-1); drawLeg(1);
            const hasBoots = Boolean(eq.feet && eq.feet.id);
            ctx.fillStyle = hasBoots ? 'rgba(250, 204, 21, 0.3)' : 'rgba(57, 255, 20, 0.25)';
            ctx.strokeStyle = hasBoots ? '#facc15' : '#39ff14';
            ctx.beginPath(); ctx.moveTo(cx - 24, cy + 92); ctx.lineTo(cx - 8, cy + 92); ctx.lineTo(cx - 8, cy + 103); ctx.lineTo(cx - 31, cy + 103); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx + 8, cy + 92); ctx.lineTo(cx + 24, cy + 92); ctx.lineTo(cx + 31, cy + 103); ctx.lineTo(cx + 8, cy + 103); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#39ff14';
            const shW = isHeavy ? 32 : (hasBody ? 27 : 24);
            ctx.fillStyle = isHeavy ? 'rgba(57, 255, 20, 0.24)' : 'rgba(57, 255, 20, 0.14)';
            ctx.beginPath();
            ctx.moveTo(cx - shW, cy - 36); ctx.lineTo(cx - 12, cy - 42); ctx.lineTo(cx + 12, cy - 42);
            ctx.lineTo(cx + shW, cy - 36); ctx.lineTo(cx + 22, cy + 28); ctx.lineTo(cx - 22, cy + 28);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx - 18, cy - 22); ctx.lineTo(cx + 18, cy - 22); ctx.moveTo(cx, cy - 40); ctx.lineTo(cx, cy + 18); ctx.stroke();
            ctx.fillStyle = '#062006'; ctx.fillRect(cx - 23, cy + 18, 46, 9); safeStrokeRect(cx - 23, cy + 18, 46, 9);
            ctx.fillStyle = '#facc15'; ctx.fillRect(cx - 5, cy + 19, 10, 7);
            if (isHeavy) {
                ctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
                ctx.beginPath(); ctx.arc(cx - 32, cy - 32, 11, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(cx + 32, cy - 32, 11, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); ctx.stroke();
            }
            ctx.fillStyle = eq.arms && eq.arms.id ? 'rgba(57, 255, 20, 0.25)' : 'rgba(57, 255, 20, 0.13)';
            ctx.beginPath(); ctx.moveTo(cx - shW, cy - 32); ctx.lineTo(cx - 46, cy - 8); ctx.lineTo(cx - 36, cy + 16);
            ctx.lineTo(cx - 24, cy + 10); ctx.lineTo(cx - 34, cy - 8); ctx.lineTo(cx - 22, cy - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.fillStyle = '#031503'; ctx.strokeStyle = '#facc15'; ctx.fillRect(cx - 48, cy - 4, 15, 11);
            safeStrokeRect(cx - 48, cy - 4, 15, 11); ctx.fillStyle = '#39ff14'; ctx.fillRect(cx - 45, cy - 1, 7, 5); ctx.restore();
            ctx.beginPath(); ctx.moveTo(cx + shW, cy - 32); ctx.lineTo(cx + 48, cy - 12); ctx.lineTo(cx + 56, cy - 34);
            ctx.lineTo(cx + 46, cy - 38); ctx.lineTo(cx + 39, cy - 19); ctx.lineTo(cx + 22, cy - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
            if (eq.weapon && eq.weapon.id && eq.weapon.id !== 'fists') {
                ctx.save(); ctx.strokeStyle = '#facc15'; ctx.fillStyle = 'rgba(250, 204, 21, 0.3)';
                ctx.shadowColor = '#facc15'; ctx.lineWidth = 2.2;
                const wId = String(eq.weapon.id);
                if (wId.includes('rifle') || wId.includes('shotgun') || wId.includes('plasma') || wId.includes('laser') || wId.includes('minigun') || wId.includes('gauss')) {
                    ctx.fillRect(cx + 42, cy - 42, 34, 8); safeStrokeRect(cx + 42, cy - 42, 34, 8);
                    ctx.beginPath(); ctx.moveTo(cx + 76, cy - 38); ctx.lineTo(cx + 92, cy - 38); ctx.stroke();
                    ctx.fillStyle = '#22d3ee';
                    if (wId.includes('plasma') || wId.includes('laser') || wId.includes('gauss')) ctx.fillRect(cx + 56, cy - 40, 10, 4);
                } else if (wId.includes('blade') || wId.includes('sword') || wId.includes('bat') || wId.includes('hammer') || wId.includes('knife') || wId.includes('sledge')) {
                    ctx.beginPath(); ctx.moveTo(cx + 52, cy - 35); ctx.lineTo(cx + 76, cy - 72); ctx.lineWidth = 4; ctx.stroke();
                } else {
                    ctx.fillRect(cx + 49, cy - 44, 20, 7); safeStrokeRect(cx + 49, cy - 44, 20, 7); ctx.fillRect(cx + 49, cy - 37, 6, 8);
                }
                ctx.restore();
            }
            ctx.fillStyle = 'rgba(57, 255, 20, 0.14)'; ctx.fillRect(cx - 7, cy - 48, 14, 8);
            ctx.beginPath(); ctx.arc(cx, cy - 72, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (eq.head && eq.head.id) {
                if (eq.head.id === 'gas_mask') {
                    ctx.fillStyle = '#041a04';
                    ctx.beginPath(); ctx.arc(cx - 8, cy - 74, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.beginPath(); ctx.arc(cx + 8, cy - 74, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
                    ctx.beginPath(); ctx.arc(cx - 8, cy - 74, 4, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(cx + 8, cy - 74, 4, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#39ff14';
                    ctx.beginPath(); ctx.arc(cx, cy - 58, 7, 0, Math.PI * 2); ctx.stroke();
                } else {
                    ctx.strokeStyle = armorGlow; ctx.fillStyle = 'rgba(57, 255, 20, 0.22)';
                    ctx.beginPath(); ctx.arc(cx, cy - 74, 26, Math.PI * 0.98, Math.PI * 2.02); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = 'rgba(250, 204, 21, 0.55)'; ctx.fillRect(cx - 15, cy - 77, 30, 8); safeStrokeRect(cx - 15, cy - 77, 30, 8);
                }
            } else {
                ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
                ctx.beginPath(); ctx.moveTo(cx - 21, cy - 78);
                if (typeof ctx.quadraticCurveTo === 'function') {
                    ctx.quadraticCurveTo(cx - 10, cy - 103, cx + 14, cy - 92);
                    ctx.quadraticCurveTo(cx + 24, cy - 86, cx + 21, cy - 74);
                } else {
                    ctx.lineTo(cx - 10, cy - 98); ctx.lineTo(cx + 14, cy - 92); ctx.lineTo(cx + 21, cy - 74);
                }
                ctx.lineTo(cx + 12, cy - 82); ctx.lineTo(cx - 12, cy - 82); ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#39ff14';
                ctx.beginPath(); ctx.arc(cx - 8, cy - 73, 2.2, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(cx + 8, cy - 73, 2.2, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(cx, cy - 66, 9, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
            }
            const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function')
                ? window.CompanionSystem.getActive(Game.state) : null;
            if (comp) {
                ctx.save(); ctx.strokeStyle = '#22d3ee'; ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
                ctx.shadowColor = '#22d3ee'; ctx.font = 'bold 11px VT323, monospace'; ctx.textAlign = 'center';
                ctx.beginPath(); ctx.arc(cx - 72, cy + 70, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#67e8f9'; ctx.fillText(comp.icon || '★', cx - 72, cy + 74);
                ctx.fillText(comp.id.toUpperCase(), cx - 72, cy + 96); ctx.restore();
            }
            ctx.restore();
        },
    });
    if (typeof window !== 'undefined') window.WikiRenderLoaded = true;
})();
