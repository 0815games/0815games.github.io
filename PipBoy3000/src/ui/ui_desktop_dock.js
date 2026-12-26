// Desktop-Seiten-Dock: ein-/ausblendbare Schnell-Ansicht rechts neben #main-panel
// auf Desktop-Bildschirmen (>= 1024px), ueber die volle Hoehe unter #game-header.

(function() {
    const STORAGE_OPEN_KEY = 'pipboy_desktop_dock_open';
    const STORAGE_TAB_KEY = 'pipboy_desktop_dock_tab';

    const readPref = (key, fallback) => {
        try {
            if (typeof localStorage === 'undefined') return fallback;
            const v = localStorage.getItem(key);
            return v === null ? fallback : v;
        } catch (_) {
            return fallback;
        }
    };
    const writePref = (key, val) => {
        try {
            if (typeof localStorage !== 'undefined') localStorage.setItem(key, String(val));
        } catch (_) {}
    };

    const escapeHtml = (s) => String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const DesktopDock = {
        activeTab: ['quests', 'char', 'inv'].includes(readPref(STORAGE_TAB_KEY, 'quests'))
            ? readPref(STORAGE_TAB_KEY, 'quests')
            : 'quests',
        invFilter: 'all',
        invSearch: '',
        isOpen: readPref(STORAGE_OPEN_KEY, '1') !== '0',
        _lastRenderAt: 0,
        _lastSignature: '',

        init: function() {
            const dock = document.getElementById('desktop-side-dock');
            if (!dock || dock.dataset.bound === '1') return;
            dock.dataset.bound = '1';

            const btnToggle = document.getElementById('btn-dock-toggle');
            if (btnToggle) {
                btnToggle.addEventListener('click', () => this.toggle());
            }

            const tabButtons = [...dock.querySelectorAll('[data-dock-tab]')];
            tabButtons.forEach((btn, idx) => {
                btn.addEventListener('click', () => {
                    const tab = btn.getAttribute('data-dock-tab');
                    if (!this.isOpen) this.setOpen(true);
                    this.setTab(tab);
                });
                btn.addEventListener('keydown', (e) => {
                    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                    e.preventDefault();
                    const dir = e.key === 'ArrowRight' ? 1 : -1;
                    const next = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
                    if (next) {
                        const tab = next.getAttribute('data-dock-tab');
                        if (!this.isOpen) this.setOpen(true);
                        this.setTab(tab);
                        next.focus();
                    }
                });
            });

            this.applyState();
            this.render(true);
        },

        applyState: function() {
            const dock = document.getElementById('desktop-side-dock');
            if (!dock) return;
            dock.classList.toggle('dock-collapsed', !this.isOpen);
            dock.setAttribute('aria-expanded', this.isOpen ? 'true' : 'false');

            const toggleBtn = document.getElementById('btn-dock-toggle');
            if (toggleBtn) {
                toggleBtn.textContent = this.isOpen ? '»' : '«';
                toggleBtn.title = this.isOpen ? 'Seitenleiste einklappen' : 'Seitenleiste ausklappen';
                toggleBtn.setAttribute('aria-label', toggleBtn.title);
            }

            dock.querySelectorAll('[data-dock-tab]').forEach((btn) => {
                const isActive = btn.getAttribute('data-dock-tab') === this.activeTab;
                btn.classList.toggle('dock-tab-active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        },

        toggle: function(forceOpen) {
            this.setOpen(typeof forceOpen === 'boolean' ? forceOpen : !this.isOpen);
        },

        setOpen: function(open) {
            this.isOpen = Boolean(open);
            writePref(STORAGE_OPEN_KEY, this.isOpen ? '1' : '0');
            this.applyState();
            if (this.isOpen) this.render(true);
            this._syncMapCanvas();
        },

        setTab: function(tab) {
            if (!['quests', 'char', 'inv'].includes(tab)) return;
            this.activeTab = tab;
            writePref(STORAGE_TAB_KEY, tab);
            this.applyState();
            this.render(true);
        },

        setInvFilter: function(filter) {
            this.invFilter = filter || 'all';
            this.render(true);
        },

        setInvSearch: function(query) {
            this.invSearch = String(query || '');
            this.render(true);
        },

        clearInvSearch: function() {
            this.invSearch = '';
            this.render(true);
            const inp = typeof document !== 'undefined' ? document.getElementById('dock-inv-search') : null;
            if (inp && typeof inp.focus === 'function') inp.focus();
        },

        stackItems: function() {
            if (typeof UI !== 'undefined' && typeof UI.stackInventoryItems === 'function') {
                UI.stackInventoryItems();
            } else if (typeof Game !== 'undefined' && typeof Game.ordneInventarStapel === 'function') {
                if (Game.ordneInventarStapel()) {
                    Game.isDirty = true;
                    if (typeof Game.syncAmmo === 'function') Game.syncAmmo();
                }
            }
            this.render(true);
        },

        _syncMapCanvas: function() {
            if (typeof Game === 'undefined' || !Game.state || Game.state.view !== 'map') return;
            const refresh = () => {
                if (typeof Game.initCanvas === 'function') Game.initCanvas(true);
                if (typeof Game.draw === 'function') Game.draw();
            };
            if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(() => requestAnimationFrame(refresh));
            } else {
                setTimeout(refresh, 30);
            }
        },

        _isVisible: function() {
            const dock = document.getElementById('desktop-side-dock');
            if (!dock || !this.isOpen) return false;
            if (typeof window !== 'undefined' && window.innerWidth && window.innerWidth < 1024) return false;
            return true;
        },

        _buildSignature: function(st) {
            if (!st) return 'no-state';
            const activeArr = Array.isArray(st.activeQuests) && st.activeQuests.length ? st.activeQuests : (Array.isArray(st.quests) ? st.quests : []);
            const qSig = activeArr.map(q => `${q.id}:${q.progress}:${q.max || q.reqCount || 1}:${q.completed ? 1 : 0}`).join(',');
            const pSig = Array.isArray(st.pinnedQuestIds) ? st.pinnedQuestIds.join(',') : '';
            const iSig = (st.inventory || []).map(it => `${it.uid || it.id}:${it.count || 1}`).join(',');
            const eq = st.equip || {};
            const eSig = ['head', 'body', 'weapon', 'arms', 'legs', 'feet', 'back']
                .map(s => `${s}=${eq[s]?.uid || eq[s]?.id || '-'}`).join(';');
            return [
                this.activeTab,
                this.invFilter,
                st.view,
                st.inDialog ? 1 : 0,
                st.hp, st.maxHp, st.rads, st.caps, st.lvl, st.xp,
                st.statPoints, st.perkPoints,
                st.trackedQuestId || '',
                pSig,
                (st.completedQuests || []).length,
                qSig, iSig, eSig
            ].join('|');
        },

        render: function(force) {
            const dock = document.getElementById('desktop-side-dock');
            if (!dock) return;
            if (!this._isVisible() && !force) return;
            if (typeof Game === 'undefined' || !Game.state) return;

            const now = Date.now();
            if (!force && now - this._lastRenderAt < 250) return;

            const sig = this._buildSignature(Game.state);
            if (!force && sig === this._lastSignature) return;
            this._lastSignature = sig;
            this._lastRenderAt = now;

            const body = document.getElementById('dock-body');
            if (!body) return;

            const inCombat = typeof UI !== 'undefined' && typeof UI.isCombatActive === 'function' && UI.isCombatActive();
            const menuLocked = typeof UI !== 'undefined' && typeof UI.isMenuLocked === 'function' && UI.isMenuLocked();
            const isLocked = inCombat || menuLocked;
            const combatBanner = inCombat
                ? `<div class="border border-yellow-500/80 bg-yellow-950/50 text-yellow-300 text-sm font-mono font-bold px-2.5 py-1.5 rounded mb-2 text-center">⚔️ KAMPF AKTIV — Aktionen gesperrt</div>`
                : (menuLocked
                    ? `<div class="border border-yellow-500/70 bg-yellow-950/40 text-yellow-300 text-sm font-mono font-bold px-2.5 py-1.5 rounded mb-2 text-center">🔒 INTERAKTION AKTIV — Menüs gesperrt</div>`
                    : '');

            const activeSearchFocused = typeof document !== 'undefined' && document.activeElement && document.activeElement.id === 'dock-inv-search';
            const selStart = activeSearchFocused ? document.activeElement.selectionStart : null;
            const selEnd = activeSearchFocused ? document.activeElement.selectionEnd : null;

            if (this.activeTab === 'quests') body.innerHTML = combatBanner + this._renderQuestsHtml(isLocked);
            else if (this.activeTab === 'char') body.innerHTML = combatBanner + this._renderCharHtml(isLocked);
            else body.innerHTML = combatBanner + this._renderInvHtml(isLocked);

            if (activeSearchFocused && this.activeTab === 'inv') {
                const inp = document.getElementById('dock-inv-search');
                if (inp && typeof inp.focus === 'function') {
                    inp.focus();
                    if (typeof selStart === 'number' && typeof inp.setSelectionRange === 'function') {
                        try { inp.setSelectionRange(selStart, selEnd ?? selStart); } catch (_) {}
                    }
                }
            }
        },

        _renderQuestsHtml: function(inCombat = false) {
            const st = Game.state;
            const hasRealActive = Array.isArray(st.activeQuests) && st.activeQuests.length > 0;
            const legacyList = Array.isArray(st.quests) ? st.quests : [];
            const active = hasRealActive ? st.activeQuests : legacyList.filter(q => !q.completed);
            const doneCount = hasRealActive
                ? (Array.isArray(st.completedQuests) ? st.completedQuests.length : 0)
                : Math.max(Array.isArray(st.completedQuests) ? st.completedQuests.length : 0, legacyList.filter(q => q.completed).length);
            const defs = Array.isArray(Game.questDefs) ? Game.questDefs : [];
            const trackedId = st.trackedQuestId || null;
            const pinnedIds = Array.isArray(st.pinnedQuestIds) ? st.pinnedQuestIds : (trackedId ? [trackedId] : []);
            const disAttr = inCombat ? 'disabled aria-disabled="true"' : '';
            const disCls = inCombat ? 'opacity-50 cursor-not-allowed' : '';

            const cards = active.length ? active.map((q) => {
                const def = defs.find(d => d && d.id === q.id) || {};
                const title = def.title || q.title || q.id;
                const desc = def.desc || q.desc || '';
                const max = Math.max(1, Number(q.max || q.reqCount || def.amount || 1));
                const cur = Number(q.progress || 0);
                const pct = Math.min(100, Math.round((cur / max) * 100));
                const isTracked = q.id === trackedId;
                const isPinned = pinnedIds.includes(q.id);
                const rCaps = (def.reward && def.reward.caps) || q.rewardCaps || 0;
                const rXp = (def.reward && def.reward.xp) || q.rewardXp || 0;
                return `<div class="border ${isTracked ? 'border-[#39ff14] bg-green-950/35' : (isPinned ? 'border-cyan-500/70 bg-cyan-950/20' : 'border-green-900/80 bg-black/60')} rounded p-2 flex flex-col gap-1"><div class="flex items-start justify-between gap-1.5"><div class="text-sm font-bold ${isTracked ? 'text-[#39ff14]' : 'text-green-200'} leading-snug">${escapeHtml(title)}</div><button type="button" ${disAttr} onclick="UI.DesktopDock.toggleTrack('${escapeHtml(q.id)}')" class="text-xs px-1.5 py-0.5 border rounded shrink-0 ${disCls} ${isTracked ? 'border-yellow-400 text-yellow-300 bg-yellow-950/40' : (isPinned ? 'border-cyan-400 text-cyan-300 bg-cyan-950/30' : 'border-green-700 text-green-300 hover:border-green-400')}" title="Im HUD anpinnen">${isTracked ? '📌 FOKUS' : (isPinned ? '📌 PIN' : '☆ PIN')}</button></div>${desc ? `<div class="text-xs text-green-300/90 leading-snug">${escapeHtml(desc)}</div>` : ''}<div class="flex items-center justify-between text-xs font-mono text-yellow-300 mt-0.5"><span>${cur} / ${max}</span><span>${rCaps} KK · ${rXp} XP</span></div><div class="w-full h-1.5 bg-green-950 rounded overflow-hidden"><div class="h-full bg-[#39ff14]" style="width:${pct}%"></div></div></div>`;
            }).join('') : `<div class="text-sm text-green-400 font-mono border border-green-900/60 bg-black/40 p-3 rounded text-center">Keine aktiven Aufträge. Rede in Städten mit NPCs oder schau am Auftragsbrett vorbei.</div>`;

            return `<div class="flex flex-col gap-2"><div class="flex items-center justify-between text-xs font-mono text-green-300 border-b border-green-900/80 pb-1.5"><span>AKTIV: <strong class="text-[#39ff14]">${active.length}</strong> · ERLEDIGT: <strong>${doneCount}</strong></span><button type="button" ${disAttr} onclick="UI.switchView('quests')" class="text-xs border border-green-700 text-green-300 px-2 py-0.5 rounded hover:border-[#39ff14] ${disCls}">AUFGABEN ▶</button></div>${cards}</div>`;
        },

        toggleTrack: function(questId) {
            if (!Game.state) return;
            if (typeof UI !== 'undefined' && typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
                if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
                return;
            }
            if (typeof UI !== 'undefined' && typeof UI.isMenuLocked === 'function' && UI.isMenuLocked()) {
                if (typeof UI.notifyMenuLocked === 'function') UI.notifyMenuLocked();
                return;
            }
            if (typeof Game.trackQuest === 'function') {
                Game.trackQuest(questId);
            } else {
                Game.state.trackedQuestId = (Game.state.trackedQuestId === questId) ? null : questId;
                if (typeof Game.saveGame === 'function') Game.saveGame();
                if (typeof UI.updateQuestTracker === 'function') UI.updateQuestTracker();
            }
            this.render(true);
        },

        openCharTab: function(tab) {
            if (typeof UI !== 'undefined' && typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
                if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
                return;
            }
            const target = ['stats', 'special', 'perks'].includes(tab) ? tab : 'stats';
            if (typeof Game !== 'undefined' && Game.state) {
                Game.state.charTab = target;
            }
            if (typeof UI === 'undefined') return;
            if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'char' && typeof UI.renderStats === 'function') {
                UI.renderStats(target);
                return;
            }
            if (typeof UI.switchView === 'function') {
                return Promise.resolve(UI.switchView('char')).then(() => {
                    if (typeof UI.renderStats === 'function') UI.renderStats(target);
                }).catch(() => {});
            } else if (typeof UI.renderStats === 'function') {
                UI.renderStats(target);
            }
        },

        _getCombatSummary: function(st) {
            const eq = (st && st.equip) || {};
            const wpn = eq.weapon || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
            let dmg = 2;
            if (typeof Combat !== 'undefined' && typeof Combat.getWeaponStats === 'function') {
                const ws = Combat.getWeaponStats(wpn);
                dmg = Number(ws && ws.dmg) || 2;
                const isRanged = Boolean(
                    (window.VatsSystem && typeof window.VatsSystem.getWeaponClass === 'function' && window.VatsSystem.getWeaponClass(wpn).isRanged) ||
                    (ws && ws.ammoType)
                );
                if (!isRanged && typeof Game !== 'undefined' && typeof Game.getStat === 'function') {
                    dmg += Math.floor((Game.getStat('STR') || 5) / 2);
                }
            } else {
                const def = (typeof Game !== 'undefined' && Game.items && wpn.id && Game.items[wpn.id]) || {};
                dmg = Number(wpn.dmg ?? wpn.props?.dmg ?? def.baseDmg ?? wpn.baseDmg ?? 2) || 2;
            }
            const defVal = (typeof Game !== 'undefined' && typeof Game.getStat === 'function') ? Number(Game.getStat('DEF') || 0) : 0;
            const crit = Number((st && st.critChance) ?? 5);
            return { dmg, def: defVal, crit };
        },

        _getCapacitySummary: function(st) {
            const inv = Array.isArray(st && st.inventory) ? st.inventory : [];
            const used = (typeof Game !== 'undefined' && typeof Game.getUsedSlots === 'function')
                ? Number(Game.getUsedSlots() || 0)
                : inv.length;
            const max = (typeof Game !== 'undefined' && typeof Game.getMaxSlots === 'function')
                ? Number(Game.getMaxSlots() || 20)
                : 20;
            return { used, max };
        },

        _renderCharHtml: function(inCombat = false) {
            const st = Game.state;
            const eq = st.equip || {};
            const stats = this._getCombatSummary(st);
            const disAttr = inCombat ? 'disabled aria-disabled="true"' : '';
            const disCls = inCombat ? 'opacity-50 cursor-not-allowed' : '';
            const slots = [
                ['head', 'KOPF'], ['weapon', 'WAFFE'], ['body', 'RÜSTUNG'],
                ['arms', 'ARME'], ['legs', 'BEINE'], ['feet', 'STIEFEL'], ['back', 'RUCKSACK']
            ];
            const slotHtml = slots.map(([k, lbl]) => {
                const it = eq[k];
                const name = it ? (it.props?.name || it.name) : '— LEER —';
                return `<button type="button" ${disAttr} onclick="UI.openEquipMenu('${k}')" class="w-full flex items-center justify-between px-2 py-1.5 border ${it ? 'border-green-700/80 bg-green-950/25 text-green-200' : 'border-green-900/50 bg-black/50 text-green-500'} rounded text-left ${disCls} ${inCombat ? '' : 'hover:border-[#39ff14]'} transition-colors"><span class="text-xs font-mono tracking-wider text-green-400">${lbl}</span><span class="text-sm font-bold truncate max-w-[175px]">${escapeHtml(name)}</span></button>`;
            }).join('');

            const ptsBanner = ((st.statPoints || 0) > 0 || (st.perkPoints || 0) > 0) ? `<div class="flex gap-1.5">${(st.statPoints || 0) > 0 ? `<button type="button" ${disAttr} onclick="UI.DesktopDock.openCharTab('special')" class="flex-1 text-xs font-bold border border-yellow-400 bg-yellow-950/50 text-yellow-300 py-1 rounded ${disCls} ${inCombat ? '' : 'animate-pulse'}">+${st.statPoints} S.P.E.C.I.A.L.</button>` : ''}
                    ${(st.perkPoints || 0) > 0 ? `<button type="button" ${disAttr} onclick="UI.DesktopDock.openCharTab('perks')" class="flex-1 text-xs font-bold border border-cyan-400 bg-cyan-950/50 text-cyan-300 py-1 rounded ${disCls} ${inCombat ? '' : 'animate-pulse'}">+${st.perkPoints} PERK</button>` : ''}</div>` : '';

            return `<div class="flex flex-col gap-2.5"><div class="flex items-center justify-between text-xs font-mono text-green-300 border-b border-green-900/80 pb-1.5"><span>${escapeHtml(st.playerName || 'SURVIVOR')} · LVL <strong class="text-yellow-400">${st.lvl}</strong></span><button type="button" ${disAttr} onclick="UI.switchView('char')" class="text-xs border border-green-700 text-green-300 px-2 py-0.5 rounded hover:border-[#39ff14] ${disCls}">VOLLANSICHT ▶</button></div>${ptsBanner}<div class="grid grid-cols-3 gap-1.5 text-center font-mono"><div class="border border-green-900/80 bg-black/60 rounded p-1.5"><div class="text-xs text-green-400">SCHADEN</div><div class="text-base font-bold text-yellow-400">${stats.dmg || 0}</div></div><div class="border border-green-900/80 bg-black/60 rounded p-1.5"><div class="text-xs text-green-400">RÜSTUNG</div><div class="text-base font-bold text-[#39ff14]">${stats.def || 0}</div></div><div class="border border-green-900/80 bg-black/60 rounded p-1.5"><div class="text-xs text-green-400">KRIT</div><div class="text-base font-bold text-cyan-300">${stats.crit || 0}%</div></div></div><div class="text-xs font-mono tracking-widest text-green-400 uppercase mt-0.5">AUSRÜSTUNG (${inCombat ? 'IM KAMPF GESPERRT' : 'KLICK ZUM WECHSELN'})</div><div class="flex flex-col gap-1.5">${slotHtml}</div></div>`;
        },

        _renderInvHtml: function(inCombat = false) {
            const st = Game.state;
            const inv = Array.isArray(st.inventory) ? st.inventory : [];
            const { used: usedSlots, max: maxSlots } = this._getCapacitySummary(st);
            const disAttr = inCombat ? 'disabled aria-disabled="true"' : '';
            const disCls = inCombat ? 'opacity-50 cursor-not-allowed' : '';

            const filters = [
                ['all', 'ALLE'],
                ['weapon', 'WAFFEN'],
                ['armor', 'RÜST.'],
                ['ammo', 'MUNI'],
                ['mods', 'MODS'],
                ['materials', 'MAT.'],
                ['aid', 'MEDS'],
                ['food', 'ESSEN'],
                ['misc', 'SONST.']
            ];

            const filterMatch = (it) => {
                const def = (Game.items && Game.items[it.id]) || {};
                if (typeof UI !== 'undefined' && typeof UI.getInvCategory === 'function') {
                    const cat = UI.getInvCategory(def, it.id);
                    if (this.invFilter === 'all') return true;
                    if (this.invFilter === 'weapon') return cat === 'weapons';
                    if (this.invFilter === 'armor') return cat === 'armor' || cat === 'backpacks';
                    if (this.invFilter === 'ammo') return cat === 'ammo';
                    if (this.invFilter === 'mods') return cat === 'mods';
                    if (this.invFilter === 'materials') return cat === 'materials';
                    if (this.invFilter === 'aid') return cat === 'meds';
                    if (this.invFilter === 'food') return cat === 'food';
                    return cat === 'tools' || cat === 'misc';
                }
                const t = it.type || def.type || 'misc';
                if (this.invFilter === 'all') return true;
                if (this.invFilter === 'weapon') return t === 'weapon';
                if (this.invFilter === 'aid') return t === 'consumable' && def.effect !== 'food';
                if (this.invFilter === 'food') return t === 'consumable' && def.effect === 'food';
                if (this.invFilter === 'armor') return ['head', 'body', 'arms', 'legs', 'feet', 'back'].includes(t);
                if (this.invFilter === 'ammo') return t === 'ammo';
                if (this.invFilter === 'mods') return t === 'weapon_mod' || t === 'armor_mod';
                if (this.invFilter === 'materials') return t === 'component' || t === 'rare';
                return !['weapon', 'consumable', 'head', 'body', 'arms', 'legs', 'feet', 'back', 'ammo', 'weapon_mod', 'armor_mod', 'component', 'rare'].includes(t);
            };

            const eqUids = new Set(Object.values(st.equip || {}).filter(Boolean).map(e => e.uid || e.id));
            const searchLow = String(this.invSearch || '').trim().toLowerCase();
            const searchMatch = (it) => {
                if (!searchLow) return true;
                const def = (Game.items && Game.items[it.id]) || {};
                const hay = `${it.props?.name || it.name || def.name || ''} ${it.id || ''} ${it.type || def.type || ''}`.toLowerCase();
                return hay.includes(searchLow);
            };
            const filtered = inv.filter((it) => filterMatch(it) && searchMatch(it)).slice(0, 45);

            const rows = filtered.length ? filtered.map((it) => {
                const def = (Game.items && Game.items[it.id]) || {};
                const name = it.props?.name || it.name || def.name || it.id;
                const t = it.type || def.type || 'misc';
                const cnt = Number(it.count || 1);
                const isEquipped = eqUids.has(it.uid || it.id);
                const canUse = ['consumable', 'blueprint', 'tool'].includes(t);
                const canEquip = ['weapon', 'head', 'body', 'arms', 'legs', 'feet', 'back'].includes(t);
                const actionLabel = isEquipped ? 'ANGELEGT' : (canEquip ? 'ANLEGEN' : (canUse ? 'NUTZEN' : ''));
                const uidArg = escapeHtml(String(it.uid || it.id || ''));
                const upg = (!isEquipped && typeof UI !== 'undefined' && typeof UI.getEquipUpgradeDelta === 'function')
                    ? UI.getEquipUpgradeDelta(def, it)
                    : null;
                const upgHtml = upg ? `<span class="text-xs font-mono font-bold text-[#39ff14] bg-green-950/90 border border-green-600 px-1 rounded shrink-0" title="${escapeHtml(upg.title)}">${escapeHtml(upg.label)}</span>` : '';

                return `<div class="flex items-center justify-between gap-1.5 px-2 py-1.5 border ${isEquipped ? 'border-yellow-500/80 bg-yellow-950/20' : 'border-green-900/70 bg-black/55'} rounded"><div class="min-w-0 flex-1"><div class="flex items-center gap-1 min-w-0"><span class="text-sm font-bold ${isEquipped ? 'text-yellow-300' : 'text-green-200'} truncate">${escapeHtml(name)}</span>${cnt > 1 ? `<span class="text-green-400 font-mono text-xs shrink-0">×${cnt}</span>` : ''}${upgHtml}</div><div class="text-xs font-mono text-green-400 uppercase">${escapeHtml(t)}</div></div>${actionLabel && !isEquipped ? `<button type="button" ${disAttr} onclick="UI.DesktopDock.actItem('${uidArg}')" class="text-xs px-2 py-0.5 border border-green-600 text-[#39ff14] ${inCombat ? disCls : 'hover:bg-[#39ff14] hover:text-black'} rounded shrink-0 font-bold">${actionLabel}</button>` : (isEquipped ? `<span class="text-xs text-yellow-400 font-mono shrink-0">AKTIV</span>` : '')}</div>`;
            }).join('') : `<div class="text-sm text-green-400 font-mono text-center p-3 border border-green-900/50 rounded">${searchLow ? 'Keine Suchtreffer.' : 'Keine Gegenstände in dieser Kategorie.'}</div>`;

            const searchBarHtml = `<div class="flex items-center gap-1"><div class="relative flex-1 min-w-0"><input id="dock-inv-search" type="search" value="${escapeHtml(this.invSearch || '')}" placeholder="Suchen..." aria-label="Dock-Inventar durchsuchen" oninput="UI.DesktopDock.setInvSearch(this.value)" class="w-full bg-black border border-green-800 text-[#39ff14] placeholder-green-700 text-xs font-mono px-2 py-1 pr-5 rounded outline-none focus:border-[#39ff14]">${searchLow ? `<button type="button" onclick="UI.DesktopDock.clearInvSearch()" aria-label="Dock-Suche leeren" class="absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-green-500 hover:text-[#39ff14] font-bold">✕</button>` : ''}</div><button id="dock-inv-stack" type="button" ${disAttr} onclick="UI.DesktopDock.stackItems()" title="Stapel ordnen" aria-label="Stapel ordnen" class="text-xs px-2 py-1 border border-green-800 text-green-300 hover:border-[#39ff14] hover:text-[#39ff14] rounded shrink-0 ${disCls}">⚡</button></div>`;

            return `<div class="flex flex-col gap-2"><div class="flex items-center justify-between text-xs font-mono text-green-300 border-b border-green-900/80 pb-1.5"><span>PLÄTZE: <strong class="${usedSlots > maxSlots ? 'text-red-400' : 'text-[#39ff14]'}">${usedSlots}</strong>/${maxSlots}</span><button type="button" ${disAttr} onclick="UI.switchView('inventory')" class="text-xs border border-green-700 text-green-300 px-2 py-0.5 rounded hover:border-[#39ff14] ${disCls}">VOLLANSICHT ▶</button></div>${searchBarHtml}<div class="flex flex-wrap gap-1">${filters.map(([k, lbl]) => `<button type="button" onclick="UI.DesktopDock.setInvFilter('${k}')" class="text-xs px-1.5 py-0.5 border rounded ${this.invFilter === k ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-800 text-green-300 hover:border-green-500'}">${lbl}</button>`).join('')}</div><div class="flex flex-col gap-1.5">${rows}</div></div>`;
        },

        actItem: function(uidOrId) {
            if (typeof Game === 'undefined' || !Game.state) return;
            if (typeof UI !== 'undefined' && typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
                if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
                return;
            }
            if (typeof UI !== 'undefined' && typeof UI.isMenuLocked === 'function' && UI.isMenuLocked()) {
                if (typeof UI.notifyMenuLocked === 'function') UI.notifyMenuLocked();
                return;
            }
            const idx = (Game.state.inventory || []).findIndex(it => String(it.uid || it.id) === String(uidOrId));
            if (idx === -1) return;
            if (typeof Game.useItem === 'function') {
                Game.useItem(idx);
            }
            if (typeof UI.update === 'function') UI.update();
            if (Game.state.view === 'inventory' && typeof UI.renderInventory === 'function') UI.renderInventory();
            if (Game.state.view === 'char' && typeof UI.renderStats === 'function') {
                UI.renderStats(Game.state.charTab || 'stats');
            }
            this.render(true);
        }
    };

    if (typeof window !== 'undefined') {
        window.UI = window.UI || {};
        window.UI.DesktopDock = DesktopDock;
        if (typeof document !== 'undefined') {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => DesktopDock.init());
            } else {
                setTimeout(() => DesktopDock.init(), 0);
            }
        }
    }
})();
