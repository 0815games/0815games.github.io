// ui_view_inv.js - 10-Sektionen-Inventar, Filter-Tabs, Sortierung & Upgrade-Badges

Object.assign(UI, {

    charTab: 'status',
    invFilter: 'all',
    invSort: 'category',

    INV_FILTERS: [
        { id: 'all',       label: 'ALLE' },
        { id: 'weapons',   label: 'WAFFEN' },
        { id: 'armor',     label: 'RÜSTUNG' },
        { id: 'ammo',      label: 'MUNITION' },
        { id: 'mods',      label: 'MODS' },
        { id: 'materials', label: 'MATERIAL' },
        { id: 'meds',      label: 'MEDS' },
        { id: 'food',      label: 'NAHRUNG' },
        { id: 'misc',      label: 'SONSTIGES' }
    ],

    INV_SECTIONS: [
        { key: 'weapons',   label: '⚔️ WAFFEN',               filter: 'weapons' },
        { key: 'armor',     label: '🛡️ RÜSTUNG',              filter: 'armor' },
        { key: 'backpacks', label: '🎒 RUCKSÄCKE',            filter: 'armor' },
        { key: 'ammo',      label: '🔫 MUNITION',             filter: 'ammo' },
        { key: 'mods',      label: '🔧 MODIFIKATIONEN',       filter: 'mods' },
        { key: 'materials', label: '🔩 MATERIALIEN',          filter: 'materials' },
        { key: 'meds',      label: '💉 MEDIZIN & CHEMS',      filter: 'meds' },
        { key: 'food',      label: '🍖 NAHRUNG & GETRÄNKE',   filter: 'food' },
        { key: 'tools',     label: '💣 WERKZEUG & GRANATEN',  filter: 'misc' },
        { key: 'misc',      label: '📦 SCHROTT & SONSTIGES',  filter: 'misc' }
    ],

    FOOD_IDS: new Set([
        'nuka_cola', 'nuka_quantum', 'nuka_boost', 'purified_water', 'dirty_water',
        'brahmin_steak', 'rad_meat_cooked', 'mirelurk_cake', 'wasteland_stew',
        'deathclaw_roast', 'glowing_skewer', 'rad_antidote_broth', 'dog_food',
        'burnt_meat'
    ]),

    getInvCategory: function(itemDef, itemId) {
        if (!itemDef) return 'misc';
        const id = itemId || itemDef.id || '';
        const t = itemDef.type || '';
        if (t === 'weapon') return 'weapons';
        if (['head', 'body', 'arms', 'legs', 'feet'].includes(t)) return 'armor';
        if (t === 'back') return 'backpacks';
        if (t === 'ammo') return 'ammo';
        if (t === 'weapon_mod' || t === 'armor_mod') return 'mods';
        if (itemDef.raw) return 'food';
        if (t === 'component' || t === 'rare') return 'materials';
        if (t === 'consumable') {
            if (this.FOOD_IDS.has(id) || id.startsWith('cooked_') || id.startsWith('burnt_')) return 'food';
            return 'meds';
        }
        if (t === 'tool' || t === 'blueprint' || t === 'grenade') return 'tools';
        return 'misc';
    },

    setInvFilter: function(filterId) {
        this.invFilter = this.INV_FILTERS.some(f => f.id === filterId) ? filterId : 'all';
        this.renderInventory();
    },

    setInvSort: function(sortId) {
        this.invSort = ['category', 'name', 'value', 'weight'].includes(sortId) ? sortId : 'category';
        this.renderInventory();
    },

    // --- INVENTAR ---
    previewInvItem3d: function(itemDef, invItem = null) {
        if (typeof document === 'undefined' || !itemDef) return false;
        const stage = document.getElementById('inv-3d-preview-stage');
        if (!stage || typeof window === 'undefined' || !window.World3D || !window.World3D.isEnabled?.() || typeof window.World3D.ensureReadyForPreview !== 'function') {
            return false;
        }
        const titleEl = document.getElementById('inv-3d-preview-title');
        const metaEl = document.getElementById('inv-3d-preview-meta');
        if (titleEl) titleEl.textContent = (invItem?.props?.name) || itemDef.name || itemDef.id || 'GEGENSTAND';
        if (metaEl) metaEl.textContent = `${String(itemDef.type || 'misc').toUpperCase()} · ${invItem?.count > 1 ? `x${invItem.count}` : 'Klick für Details'}`;
        window.World3D.ensureReadyForPreview(stage, itemDef, invItem);
        return true;
    },

    renderInventory: function() {
        const list = document.getElementById('inventory-list');
        const countDisplay = document.getElementById('inv-count');
        const capsDisplay = document.getElementById('inv-caps');
        const filterBar = document.getElementById('inv-filter-bar');
        const sortSelect = document.getElementById('inv-sort-select');

        if (!list) return;

        list.innerHTML = '';
        const inv3dOn = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
        let invBar = document.getElementById('inv-3d-preview-bar');
        if (inv3dOn && list.parentElement) {
            if (!invBar) {
                invBar = document.createElement('div');
                invBar.id = 'inv-3d-preview-bar';
                invBar.className = 'w-full mb-2 p-2 border border-green-700/80 bg-[#020c03] rounded flex items-center gap-3';
                invBar.innerHTML = `
                    <div id="inv-3d-preview-stage" class="w-28 h-24 shrink-0 border border-green-800/80 bg-black rounded overflow-hidden"></div>
                    <div class="flex-1 min-w-0">
                        <div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">🔮 3D-RUCKSACK-SCANNER</div>
                        <div id="inv-3d-preview-title" class="text-lg font-vt323 font-bold text-[#39ff14] truncate">GEGENSTAND WÄHLEN</div>
                        <div id="inv-3d-preview-meta" class="text-xs font-mono text-green-400/85 truncate">Überfahre ein Item für Live-3D</div>
                    </div>
                `;
                list.parentElement.insertBefore(invBar, list);
            }
        } else if (invBar) {
            invBar.remove();
        }
        if (capsDisplay) capsDisplay.textContent = Game.state.caps;
        if (sortSelect) sortSelect.value = this.invSort || 'category';

        const usedSlots = Game.getUsedSlots();
        const maxSlots = Game.getMaxSlots();

        if (countDisplay) {
            let backpackName = "";
            let backpackId = null;
            if (Game.state.equip && Game.state.equip.back) {
                const bp = Game.state.equip.back;
                backpackName = bp.props && bp.props.name ? bp.props.name : bp.name;
                backpackId = bp.id || null;
            }

            countDisplay.innerHTML = `
                <span class="inline-flex items-center gap-1.5 flex-wrap">
                    <span class="text-xs font-bold">${usedSlots} / ${maxSlots}</span>
                    ${backpackName
                        ? `<button type="button" id="btn-backpack-manager" onclick="UI.openBackpackManager()" class="inline-flex items-center gap-1 text-[11px] text-[#39ff14] font-bold tracking-wider border border-green-700/80 bg-green-950/35 hover:border-[#39ff14] px-1.5 py-0.5 rounded">${UI.itemSymbol(backpackId, 'back', 'klein')} ${backpackName} <span class="text-cyan-300">⚙</span></button>`
                        : `<button type="button" id="btn-backpack-manager" onclick="UI.openBackpackManager()" class="text-[11px] text-yellow-300 border border-yellow-700/80 bg-yellow-950/30 hover:border-yellow-400 px-1.5 py-0.5 rounded font-bold">🎒 RUCKSACK BAUEN</button>`}
                </span>
            `;
            countDisplay.className = usedSlots >= maxSlots ? "text-red-500 font-bold animate-pulse" : "text-[#39ff14] font-mono";
        }

        const bildId = (itemDef, entry) => (entry && entry.id) || (itemDef && itemDef.id) || null;
        const itemBild = (itemDef, entry) => UI.itemSymbol(bildId(itemDef, entry), itemDef && itemDef.type, 'gross');
        const ZELLE_HOEHE = 'h-24';

        let firstInvPreview = null;
        const createBtn = (itemDef, entry, isEquipped, label, onClick) => {
            if (!firstInvPreview && itemDef) firstInvPreview = { itemDef, entry };
            const btn = document.createElement('div');
            const rarityCol = String(entry?.props?.color || '');
            const borderCol = rarityCol.includes('yellow') || rarityCol.includes('amber')
                ? 'border-yellow-500/80 bg-yellow-950/20'
                : (rarityCol.includes('cyan') || rarityCol.includes('purple')
                    ? 'border-cyan-500/75 bg-cyan-950/20'
                    : 'border-green-600/80 bg-[#031404]');
            let cssClass = `relative border ${borderCol} w-full ${ZELLE_HOEHE} flex flex-col items-center justify-center transition-all group shadow-[inset_0_1px_0_rgba(57,255,20,0.12)]`;

            if (onClick) cssClass += " cursor-pointer hover:border-[#39ff14] hover:bg-green-900/50 hover:shadow-[0_0_12px_rgba(57,255,20,0.45)]";
            else cssClass += " cursor-default opacity-80";

            const knowKey = (typeof Game !== 'undefined' && typeof Game._getItemKnowKey === 'function')
                ? Game._getItemKnowKey(entry)
                : (entry && entry.id);
            const unreadMap = (typeof Game !== 'undefined' && Game.state && Game.state.unreadNewItems && typeof Game.state.unreadNewItems === 'object')
                ? Game.state.unreadNewItems
                : null;
            const isNewItem = Boolean(entry && !isEquipped && (unreadMap ? Boolean(knowKey && unreadMap[knowKey]) : Boolean(entry.isNew)));
            if (isNewItem) {
                cssClass += " new-item-glow";
            }

            btn.className = cssClass;

            const displayName = entry.props && entry.props.name ? entry.props.name : itemDef.name;
            const extraClass = entry.props && entry.props.color ? entry.props.color : "";
            const upgLvl = Number(entry.upgradeLevel || (entry.props && entry.props.upgradeLevel) || 0);

            const newBadge = isNewItem
                ? `<div class="new-item-badge">NEU</div>`
                : '';

            const countBadge = (entry.count > 1 || itemDef.type === 'ammo')
                ? `<div class="absolute top-0 right-0 bg-green-900 text-[#39ff14] text-[11px] px-1 font-mono border-l border-b border-green-700">${entry.count}</div>`
                : (upgLvl > 0
                    ? `<div class="absolute top-0 right-0 bg-cyan-950 text-cyan-300 text-[10px] px-1 font-mono font-bold border-l border-b border-cyan-600">+${upgLvl}</div>`
                    : '');

            let upgradeBadge = '';
            if (!isEquipped && Game.state && Game.state.equip) {
                const eq = Game.state.equip;
                if (itemDef.type === 'weapon') {
                    const nDmg = Math.floor((itemDef.baseDmg || 2) * ((entry.props && entry.props.dmgMult) || 1) * ((entry.props && entry.props.modDmgMult) || 1) * ((entry.props && entry.props.upgradeDmgMult) || 1));
                    const cW = eq.weapon;
                    const cDef = cW ? (Game.items[cW.id] || cW) : null;
                    const cDmg = cW ? Math.floor((cDef.baseDmg || 2) * ((cW.props && cW.props.dmgMult) || 1) * ((cW.props && cW.props.modDmgMult) || 1) * ((cW.props && cW.props.upgradeDmgMult) || 1)) : 2;
                    if (nDmg > cDmg) upgradeBadge = '<div class="absolute top-0 left-0 bg-green-950 text-[#39ff14] text-[10px] px-1 font-bold border-r border-b border-green-600" title="Stärker als aktuelle Waffe">▲</div>';
                } else if (['head', 'body', 'arms', 'legs', 'feet'].includes(itemDef.type)) {
                    const nDef = (itemDef.def || 0) + ((itemDef.bonus && itemDef.bonus.DEF) || 0) + ((entry.props && entry.props.modDef) || 0) + ((entry.props && entry.props.upgradeDef) || 0);
                    const cA = eq[itemDef.type];
                    const cADef = cA ? (Game.items[cA.id] || cA) : null;
                    const cDefVal = cADef ? ((cADef.def || 0) + ((cADef.bonus && cADef.bonus.DEF) || 0) + ((cA.props && cA.props.modDef) || 0) + ((cA.props && cA.props.upgradeDef) || 0)) : 0;
                    if (nDef > cDefVal) upgradeBadge = '<div class="absolute top-0 left-0 bg-green-950 text-[#39ff14] text-[10px] px-1 font-bold border-r border-b border-green-600" title="Mehr Schutz als aktuell ausgerüstet">▲</div>';
                } else if (itemDef.type === 'back') {
                    const nSl = ((itemDef.bonus && itemDef.bonus.slots) || 0) + ((entry.props && entry.props.bonus && entry.props.bonus.slots) || 0) + ((entry.props && entry.props.upgradeBonus && entry.props.upgradeBonus.slots) || 0);
                    const cB = eq.back;
                    const cBDef = cB ? (Game.items[cB.id] || cB) : null;
                    const cSl = cBDef ? (((cBDef.bonus && cBDef.bonus.slots) || 0) + ((cB.props && cB.props.bonus && cB.props.bonus.slots) || 0) + ((cB.props && cB.props.upgradeBonus && cB.props.upgradeBonus.slots) || 0)) : 0;
                    if (nSl > cSl) upgradeBadge = '<div class="absolute top-0 left-0 bg-green-950 text-[#39ff14] text-[10px] px-1 font-bold border-r border-b border-green-600" title="Mehr Plätze als aktueller Rucksack">▲</div>';
                }
            }

            btn.innerHTML = `
                ${upgradeBadge}
                ${newBadge}
                <div class="flex items-center justify-center">${itemBild(itemDef, entry)}</div>
                <div class="text-[11px] leading-tight truncate max-w-full px-1 font-bold text-green-300 ${extraClass}">${displayName}</div>
                ${countBadge}
            `;

            if (isEquipped) {
                const overlay = document.createElement('div');
                overlay.className = "absolute inset-0 bg-black/60 border-2 border-green-500 flex items-center justify-center text-green-500 font-bold tracking-widest text-[10px] pointer-events-none";
                overlay.textContent = label || "AUSGERÜSTET";
                btn.appendChild(overlay);
                btn.style.borderColor = "#39ff14";
            }

            const markAsRead = () => {
                let changed = false;
                if (entry && entry.isNew) {
                    delete entry.isNew;
                    changed = true;
                }
                if (knowKey && typeof Game !== 'undefined' && Game.state && Game.state.unreadNewItems && Game.state.unreadNewItems[knowKey]) {
                    delete Game.state.unreadNewItems[knowKey];
                    changed = true;
                }
                if (changed) {
                    btn.classList.remove('new-item-glow');
                    const badge = btn.querySelector('.new-item-badge');
                    if (badge) badge.remove();
                    if (typeof UI.syncInventoryAlert === 'function') UI.syncInventoryAlert();
                }
            };

            btn.onmouseenter = () => {
                if (inv3dOn) UI.previewInvItem3d(itemDef, entry);
            };
            btn.onclick = (e) => {
                e.stopPropagation();
                markAsRead();
                if (onClick) onClick();
            };

            return btn;
        };

        const sectionBuckets = {};
        const filterCounts = { all: 0 };
        this.INV_FILTERS.forEach(f => { filterCounts[f.id] = 0; });
        this.INV_SECTIONS.forEach(s => { sectionBuckets[s.key] = []; });

        const equippedList = [];
        const rawEntries = [];

        (Game.state.inventory || []).forEach((entry, index) => {
            if (!entry || entry.count <= 0) return;
            const item = Game.items[entry.id];
            if (!item) return;

            if (entry.id === 'camp_kit' && Game.state.camp) {
                const btn = createBtn(item, entry, true, "AUFGESTELLT", null);
                equippedList.push(btn);
                return;
            }

            const catKey = this.getInvCategory(item, entry.id);
            const sec = this.INV_SECTIONS.find(s => s.key === catKey) || this.INV_SECTIONS[this.INV_SECTIONS.length - 1];
            filterCounts.all++;
            if (filterCounts[sec.filter] !== undefined) filterCounts[sec.filter]++;
            const displayName = (entry.props && entry.props.name) ? entry.props.name : item.name;
            const itemCost = (item.cost || 0) * ((entry.props && entry.props.valMult) || 1);
            const itemWeight = (entry.weight !== undefined ? entry.weight : (item.weight || 0)) * (entry.count || 1);

            rawEntries.push({ entry, item, index, catKey, sec, displayName, itemCost, itemWeight });
        });

        // Filter-Tabs rendern
        if (filterBar) {
            const activeFilter = this.invFilter || 'all';
            filterBar.innerHTML = this.INV_FILTERS.map(f => {
                const active = f.id === activeFilter;
                const cnt = filterCounts[f.id] || 0;
                return `<button type="button" data-inv-filter="${f.id}" role="tab" aria-selected="${active ? 'true' : 'false'}"
                    onclick="UI.setInvFilter('${f.id}')"
                    class="px-2 py-1 text-[10px] font-mono border rounded transition-colors ${active
                        ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold'
                        : 'border-green-900 bg-black/60 text-green-400 hover:border-green-500'}">${f.label} <span class="${active ? 'text-black/80' : 'text-green-600'}">(${cnt})</span></button>`;
            }).join('');
        }

        const sortComparator = (a, b) => {
            if (this.invSort === 'name') return a.displayName.localeCompare(b.displayName, 'de');
            if (this.invSort === 'value') return (b.itemCost - a.itemCost) || a.displayName.localeCompare(b.displayName, 'de');
            if (this.invSort === 'weight') return (a.itemWeight - b.itemWeight) || a.displayName.localeCompare(b.displayName, 'de');
            return (b.itemCost - a.itemCost) || a.displayName.localeCompare(b.displayName, 'de');
        };

        const activeFilter = this.invFilter || 'all';
        const visibleEntries = rawEntries.filter(r => activeFilter === 'all' || r.sec.filter === activeFilter);

        let hasItems = false;
        if (this.invSort && this.invSort !== 'category' && activeFilter !== 'all') {
            // Flache Sortierung im aktiven Filtertab
            visibleEntries.sort(sortComparator);
            if (visibleEntries.length > 0) {
                hasItems = true;
                visibleEntries.forEach(r => {
                    const btn = createBtn(r.item, r.entry, false, null, () => UI.showItemConfirm(r.index));
                    list.appendChild(btn);
                });
            }
        } else {
            visibleEntries.forEach(r => {
                if (sectionBuckets[r.catKey]) sectionBuckets[r.catKey].push(r);
            });
            this.INV_SECTIONS.forEach(sec => {
                const bucket = sectionBuckets[sec.key];
                if (!bucket || bucket.length === 0) return;
                bucket.sort(sortComparator);
                hasItems = true;
                const header = document.createElement('div');
                header.dataset.invSection = sec.key;
                header.className = "col-span-full bg-green-900/40 text-green-300 text-xs font-bold px-2 py-1 mt-2 border-b border-green-700 tracking-wider flex items-center justify-between gap-2";
                header.innerHTML = `<span>${sec.label}</span><span class="text-[10px] font-mono text-green-500">${bucket.length}</span>`;
                list.appendChild(header);
                bucket.forEach(r => {
                    const btn = createBtn(r.item, r.entry, false, null, () => UI.showItemConfirm(r.index));
                    list.appendChild(btn);
                });
            });
        }

        const slots = ['weapon', 'head', 'body', 'arms', 'legs', 'feet', 'back'];
        slots.forEach(slot => {
            const equippedItem = Game.state.equip[slot];
            if (!equippedItem) return;

            let baseDef = Game.items[equippedItem.id];
            if (!baseDef) {
                const key = Object.keys(Game.items).find(k => Game.items[k].name === equippedItem.name);
                if (key) baseDef = Game.items[key];
            }
            if (!baseDef) baseDef = equippedItem;

            const onClick = () => UI.showEquippedDialog(slot);
            const fakeEntry = {
                id: equippedItem.id,
                count: 1,
                props: equippedItem.props,
                upgradeLevel: equippedItem.upgradeLevel,
                isNew: false
            };

            const btn = createBtn(baseDef, fakeEntry, true, "AUSGERÜSTET", onClick);
            equippedList.push(btn);
        });

        if (equippedList.length > 0) {
            const sep = document.createElement('div');
            sep.className = "col-span-full flex items-center justify-center text-[10px] text-green-900 font-bold tracking-widest my-2 opacity-80 mt-6";
            sep.innerHTML = "<span class='bg-black px-2 border-b border-green-900 w-full text-center'>--- AKTIV AUSGERÜSTET ---</span>";
            list.appendChild(sep);
            equippedList.forEach(b => list.appendChild(b));
        }

        if (!hasItems && equippedList.length === 0) {
            list.innerHTML = `<div class="col-span-full text-center text-gray-500 italic mt-10">${activeFilter === 'all' ? 'Leerer Rucksack...' : 'Keine Gegenstände in dieser Kategorie.'}</div>`;
        } else if (inv3dOn && firstInvPreview) {
            UI.previewInvItem3d(firstInvPreview.itemDef, firstInvPreview.entry);
        }
        if (typeof this.syncInventoryAlert === 'function') this.syncInventoryAlert();
    }
});
