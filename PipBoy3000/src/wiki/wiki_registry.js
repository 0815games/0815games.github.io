// Selbst-aktualisierende Wiki-Datenbank & Querverweis-Index (src/wiki/wiki_registry.js)
// Liest alle Spielkataloge (Items, Monster, Bosse, Rezepte, Perks, Quests, Orte, Biome)
// direkt aus den laufenden Modul-Objekten statt statischer Listen.

(() => {
    const escAttr = (val) => String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const escHtml = (val) => String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const ITEM_CATEGORY_MAP = {
        weapon: 'weapons',
        body: 'armor',
        head: 'armor',
        arms: 'armor',
        legs: 'armor',
        feet: 'armor',
        back: 'armor',
        weapon_mod: 'mods',
        armor_mod: 'mods',
        consumable: 'consumables',
        ammo: 'ammo',
        grenade: 'ammo',
        tool: 'materials',
        blueprint: 'materials',
        component: 'materials',
        rare: 'materials',
        junk: 'materials',
        quest: 'materials',
        valuable: 'materials'
    };

    const WikiRegistry = {
        escAttr,
        escHtml,

        getItemGroupKey: function(type) {
            return ITEM_CATEGORY_MAP[type] || 'materials';
        },

        getVersion: function() {
            if (typeof document !== 'undefined') {
                const el = document.getElementById('version-display');
                if (el && el.textContent && el.textContent.trim()) {
                    return el.textContent.trim().replace(/^v/i, '');
                }
                const meta = document.querySelector('meta[name="pipboy-build"]');
                if (meta && meta.content && meta.content.trim()) {
                    return meta.content.trim().replace(/^v/i, '');
                }
            }
            if (typeof window !== 'undefined' && window.GAME_VERSION) {
                return String(window.GAME_VERSION).replace(/^v/i, '');
            }
            return 'LIVE';
        },

        getInventoryCounts: function() {
            const counts = {};
            const inv = (typeof Game !== 'undefined' && Game.state && Array.isArray(Game.state.inventory))
                ? Game.state.inventory
                : [];
            for (const entry of inv) {
                if (!entry || !entry.id) continue;
                counts[entry.id] = (counts[entry.id] || 0) + (Number(entry.count) || 0);
            }
            return counts;
        },

        getStats: function() {
            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const state = g.state || {};
            const items = g.items || gd.items || {};
            const recipes = Array.isArray(g.recipes) ? g.recipes : (Array.isArray(gd.recipes) ? gd.recipes : []);
            const monsters = g.monsters || gd.monsters || {};
            const perkDefs = Array.isArray(g.perkDefs) ? g.perkDefs : (Array.isArray(gd.perkDefs) ? gd.perkDefs : []);
            const questDefs = Array.isArray(g.questDefs) ? g.questDefs : (Array.isArray(gd.questDefs) ? gd.questDefs : []);
            const locs = Array.isArray(g.locations) ? g.locations : (Array.isArray(gd.locations) ? gd.locations : []);
            const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                ? Object.entries(window.DungeonBosses.configs)
                : [];
            const apexBosses = (typeof window !== 'undefined' && window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES))
                ? window.WastelandApex.BOSSES
                : [];

            const itemEntries = Object.values(items);
            const weapons = itemEntries.filter(i => i && i.type === 'weapon');
            const armor = itemEntries.filter(i => i && ['body', 'head', 'arms', 'legs', 'feet', 'back'].includes(i.type));
            const mods = itemEntries.filter(i => i && (i.type === 'weapon_mod' || i.type === 'armor_mod'));
            const consumables = itemEntries.filter(i => i && i.type === 'consumable');
            const ammoAndGrenades = itemEntries.filter(i => i && (i.type === 'ammo' || i.type === 'grenade'));

            const killsMap = (state.bestiary && typeof state.bestiary === 'object') ? state.bestiary : {};
            const monsterKeys = Object.keys(monsters);
            const slainSpecies = monsterKeys.filter(id => Number(killsMap[id] || 0) > 0).length;

            const knownSet = new Set(Array.isArray(state.knownRecipes) ? state.knownRecipes : []);
            const knownRecipesCount = recipes.filter(r => r && (knownSet.has(r.id) || r.lvl <= 1 || r.type === 'cooking')).length;

            const completedSet = new Set(Array.isArray(state.completedQuests) ? state.completedQuests : []);
            const discoveredObj = (state.discovered && typeof state.discovered === 'object') ? state.discovered : {};
            const discoveredCount = Object.values(discoveredObj).filter(Boolean).length;

            const activePerksCount = perkDefs.filter(p => typeof g.getPerkLevel === 'function' ? g.getPerkLevel(p.id) > 0 : Number((state.perks && state.perks[p.id]) || 0) > 0).length;

            return {
                version: this.getVersion(),
                itemsTotal: itemEntries.length,
                weaponsCount: weapons.length,
                armorCount: armor.length,
                modsCount: mods.length,
                consumablesCount: consumables.length,
                ammoCount: ammoAndGrenades.length,
                recipesTotal: recipes.length,
                workbenchRecipes: recipes.filter(r => r && r.type !== 'cooking').length,
                cookingRecipes: recipes.filter(r => r && r.type === 'cooking').length,
                knownRecipesCount,
                monstersCount: monsterKeys.length,
                slainSpecies,
                bossesCount: bossConfigs.length,
                apexCount: apexBosses.length,
                perksCount: perkDefs.length,
                activePerksCount,
                questsTotal: questDefs.length,
                completedQuestsCount: questDefs.filter(q => completedSet.has(q.id)).length,
                locsTotal: locs.length,
                discoveredCount
            };
        },

        buildItemIndex: function() {
            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const items = g.items || gd.items || {};
            const recipes = Array.isArray(g.recipes) ? g.recipes : (Array.isArray(gd.recipes) ? gd.recipes : []);
            const monsters = g.monsters || gd.monsters || {};
            const killsMap = (g.state && g.state.bestiary && typeof g.state.bestiary === 'object') ? g.state.bestiary : {};
            const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                ? Object.entries(window.DungeonBosses.configs)
                : [];
            const apexBosses = (typeof window !== 'undefined' && window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES))
                ? window.WastelandApex.BOSSES
                : [];

            const index = {};
            const ensure = (id) => {
                if (!index[id]) index[id] = { droppedBy: [], craftedBy: [], usedIn: [] };
                return index[id];
            };

            for (const [mId, m] of Object.entries(monsters)) {
                if (!m || !Array.isArray(m.drops)) continue;
                const kills = Number(killsMap[mId] || 0);
                for (const d of m.drops) {
                    if (!d || !d.id) continue;
                    ensure(d.id).droppedBy.push({
                        id: mId,
                        name: m.name || mId,
                        chance: Number(d.c || 0),
                        kills,
                        isBoss: false
                    });
                }
            }

            for (const [dType, cfg] of bossConfigs) {
                if (!cfg || !cfg.dropMod) continue;
                ensure(cfg.dropMod).droppedBy.push({
                    id: cfg.baseId || dType,
                    name: cfg.name,
                    chance: 1,
                    kills: 1,
                    isBoss: true
                });
            }

            for (const ab of apexBosses) {
                if (!ab || !ab.bonusItem) continue;
                ensure(ab.bonusItem).droppedBy.push({
                    id: ab.baseMonsterId || ab.id,
                    name: ab.name,
                    chance: 1,
                    kills: 1,
                    isBoss: true
                });
            }

            for (const r of recipes) {
                if (!r) continue;
                const outId = r.out === 'AMMO' ? 'ammo' : r.out;
                const outName = r.out === 'AMMO'
                    ? '10× Munition'
                    : ((items[outId] && items[outId].name) || outId);
                ensure(outId).craftedBy.push({
                    id: r.id,
                    count: r.count || (r.out === 'AMMO' ? 10 : 1),
                    station: r.type === 'cooking' ? 'LAGERFEUER' : 'WERKBANK',
                    lvl: r.lvl || 1
                });
                if (r.req && typeof r.req === 'object') {
                    for (const [matId, need] of Object.entries(r.req)) {
                        ensure(matId).usedIn.push({
                            id: r.id,
                            outId,
                            outName,
                            need,
                            station: r.type === 'cooking' ? 'LAGERFEUER' : 'WERKBANK',
                            lvl: r.lvl || 1
                        });
                    }
                }
            }

            return index;
        },

        searchAll: function(rawQuery, limit = 18) {
            const q = String(rawQuery || '').trim().toLowerCase();
            if (q.length < 2) return [];
            const g = (typeof Game !== 'undefined') ? Game : {};
            const gd = (typeof window !== 'undefined' && window.GameData) ? window.GameData : {};
            const items = g.items || gd.items || {};
            const recipes = Array.isArray(g.recipes) ? g.recipes : (Array.isArray(gd.recipes) ? gd.recipes : []);
            const monsters = g.monsters || gd.monsters || {};
            const perkDefs = Array.isArray(g.perkDefs) ? g.perkDefs : (Array.isArray(gd.perkDefs) ? gd.perkDefs : []);
            const questDefs = Array.isArray(g.questDefs) ? g.questDefs : (Array.isArray(gd.questDefs) ? gd.questDefs : []);
            const locs = Array.isArray(g.locations) ? g.locations : (Array.isArray(gd.locations) ? gd.locations : []);
            const bossConfigs = (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs)
                ? Object.entries(window.DungeonBosses.configs)
                : [];
            const apexBosses = (typeof window !== 'undefined' && window.WastelandApex && Array.isArray(window.WastelandApex.BOSSES))
                ? window.WastelandApex.BOSSES
                : [];

            const hits = [];

            for (const [id, m] of Object.entries(monsters)) {
                const hay = `${m.name || ''} ${id}`.toLowerCase();
                if (hay.includes(q)) {
                    hits.push({
                        category: 'monsters',
                        badge: 'BESTIARIUM',
                        title: m.name || id,
                        sub: `LVL ${m.minLvl || 1} · HP ${m.hp} · DMG ${m.dmg}`,
                        searchTerm: m.name || id
                    });
                }
            }

            for (const [, cfg] of bossConfigs) {
                if ((cfg.name || '').toLowerCase().includes(q)) {
                    hits.push({
                        category: 'monsters',
                        badge: 'BOSS',
                        title: cfg.name,
                        sub: `Ebene-3-Tresorwächter`,
                        searchTerm: cfg.name
                    });
                }
            }

            for (const ab of apexBosses) {
                if (`${ab.name || ''} ${ab.desc || ''}`.toLowerCase().includes(q)) {
                    hits.push({
                        category: 'monsters',
                        badge: 'APEX',
                        title: ab.name,
                        sub: ab.badge || `Ab LVL ${ab.minLvl}`,
                        searchTerm: ab.name
                    });
                }
            }

            for (const [id, it] of Object.entries(items)) {
                if (!it) continue;
                const hay = `${it.name || ''} ${id} ${it.type || ''} ${it.desc || ''}`.toLowerCase();
                if (hay.includes(q)) {
                    hits.push({
                        category: 'items',
                        badge: String(it.type || 'ITEM').toUpperCase(),
                        title: it.name || id,
                        sub: it.desc ? it.desc.slice(0, 72) : 'Ausrüstung / Gegenstand',
                        searchTerm: it.name || id
                    });
                }
            }

            for (const r of recipes) {
                if (!r) continue;
                const outId = r.out === 'AMMO' ? 'ammo' : r.out;
                const outName = r.out === 'AMMO' ? '10× Munition' : ((items[outId] && items[outId].name) || outId);
                const reqText = Object.entries(r.req || {}).map(([id, n]) => `${n}× ${(items[id] && items[id].name) || id}`).join(', ');
                if (`${outName} ${reqText}`.toLowerCase().includes(q)) {
                    hits.push({
                        category: 'crafting',
                        badge: r.type === 'cooking' ? 'LAGERFEUER' : 'BAUPLAN',
                        title: outName,
                        sub: `LVL ${r.lvl || 1} · ${reqText}`,
                        searchTerm: outName
                    });
                }
            }

            for (const l of locs) {
                if (`${l.name || ''} ${l.coord || ''} ${l.desc || ''}`.toLowerCase().includes(q)) {
                    hits.push({
                        category: 'locs',
                        badge: 'ORT',
                        title: l.name,
                        sub: `${l.coord || ''} · ${(l.desc || '').slice(0, 64)}`,
                        searchTerm: l.name
                    });
                }
            }

            for (const p of perkDefs) {
                if (`${p.name || ''} ${p.desc || ''}`.toLowerCase().includes(q)) {
                    hits.push({
                        category: 'perks',
                        badge: 'PERK',
                        title: p.name,
                        sub: `Max Stufe ${p.max} · ${(p.desc || '').slice(0, 64)}`,
                        searchTerm: p.name
                    });
                }
            }

            for (const qs of questDefs) {
                if (`${qs.title || ''} ${qs.desc || ''}`.toLowerCase().includes(q)) {
                    hits.push({
                        category: 'quests',
                        badge: 'QUEST',
                        title: qs.title,
                        sub: `Min-Lvl ${qs.minLvl || 1} · ${(qs.desc || '').slice(0, 64)}`,
                        searchTerm: qs.title
                    });
                }
            }

            return hits.slice(0, limit);
        }
    };

    if (typeof window !== 'undefined') window.WikiRegistry = WikiRegistry;
})();
