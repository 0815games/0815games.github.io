// [2026-12-26] ui_vault_network.js - Sub-Rail Monorail Hub, Heist-Board, Phasen-FX & Entscheidungs-Szenen
// Läuft im Lazy-Chunk views_social.js

window.UI = window.UI || {};

window.UI.VaultNetwork = {
    _selectedId: 'vault22',

    _esc: function(s) {
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },

    openHub: function(preselectId = null) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!window.VaultNetwork || typeof Game === 'undefined' || !Game.state) return false;
        const vn = window.VaultNetwork;
        const st = Game.state;
        const summary = vn.getProgressSummary(st);

        if (preselectId && vn.STATIONS[preselectId]) {
            this._selectedId = preselectId;
        } else {
            const nextOpen = vn.TYPES.find(id => !summary.completedVaults[id] && vn.isStationUnlocked(id, st));
            if (nextOpen) this._selectedId = nextOpen;
        }
        const activeStation = vn.STATIONS[this._selectedId] || vn.STATIONS.vault22;

        const overlay = typeof UI.restoreOverlay === 'function' ? UI.restoreOverlay() : UI.els?.dialog;
        if (!overlay) return false;
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        st.inDialog = true;
        if (typeof UI._trapEscKey === 'function') UI._trapEscKey();

        const box = document.createElement('div');
        box.id = 'vault-network-hub';
        box.className = 'bg-[#020b05] border-2 border-[#39ff14] p-4 sm:p-5 max-w-3xl w-full max-h-[88vh] overflow-y-auto custom-scrollbar space-y-4 shadow-[0_0_32px_rgba(57,255,20,0.35)] pointer-events-auto font-mono';
        box.onclick = (e) => e.stopPropagation();

        // SVG Monorail-Netzwerkkarte
        const nodes = [
            { id: 'v101', label: 'V-101', name: 'Zentrale', x: 55, y: 45, done: true, unlocked: true, accent: '#39ff14' },
            { id: 'vault22', label: 'V-22X', name: 'Grüner Schlund', x: 165, y: 28, done: !!summary.completedVaults.vault22, unlocked: vn.isStationUnlocked('vault22', st), accent: '#34d399' },
            { id: 'vault99', label: 'V-99', name: 'Zeitriss', x: 280, y: 52, done: !!summary.completedVaults.vault99, unlocked: vn.isStationUnlocked('vault99', st), accent: '#38bdf8' },
            { id: 'vault51', label: 'V-51', name: 'Tarn-Trakt', x: 395, y: 28, done: !!summary.completedVaults.vault51, unlocked: vn.isStationUnlocked('vault51', st), accent: '#fbbf24' },
            { id: 'vault00', label: 'V-00', name: 'Zitadelle', x: 505, y: 45, done: !!summary.completedVaults.vault00, unlocked: vn.isStationUnlocked('vault00', st), accent: '#facc15' },
            { id: 'vault77', label: 'V-77', name: 'Syndikat ★', x: 165, y: 88, done: !!summary.completedVaults.vault77, unlocked: vn.isStationUnlocked('vault77', st), accent: '#f472b6', branchFrom: 1 }
        ];
        const mainNodes = nodes.filter(n => !n.branchFrom);
        const svgEdges = mainNodes.slice(0, -1).map((n, i) => {
            const nxt = mainNodes[i + 1];
            const lit = n.done && nxt.unlocked;
            return `<line x1="${n.x}" y1="${n.y}" x2="${nxt.x}" y2="${nxt.y}" stroke="${lit ? nxt.accent : '#1f3a25'}" stroke-width="${lit ? 4 : 2}" stroke-dasharray="${lit ? '' : '5,4'}" />`;
        }).concat(nodes.filter(n => n.branchFrom).map(bn => {
            const src = nodes[bn.branchFrom];
            const lit = bn.unlocked;
            return `<line x1="${src.x}" y1="${src.y}" x2="${bn.x}" y2="${bn.y}" stroke="${lit ? bn.accent : '#1f3a25'}" stroke-width="2.5" stroke-dasharray="4,3" />`;
        })).join('');
        const svgNodes = nodes.map(n => {
            const isSel = n.id === activeStation.id;
            const stroke = isSel ? '#ffffff' : (n.done ? n.accent : (n.unlocked ? n.accent : '#374151'));
            const fill = n.done ? n.accent : (n.unlocked ? '#061a0e' : '#0b0f0d');
            return `<g data-vn-node="${n.id}" class="${n.id === 'v101' ? '' : 'cursor-pointer'}">
                ${isSel ? `<circle cx="${n.x}" cy="${n.y}" r="20" fill="none" stroke="${n.accent}" stroke-width="1.5" stroke-dasharray="3,2"/>` : ''}
                <circle cx="${n.x}" cy="${n.y}" r="14" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 3 : 2}"/>
                <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="9" font-weight="bold" fill="${n.done ? '#020b05' : '#e5e7eb'}">${n.label}</text>
                <text x="${n.x}" y="${n.y + 27}" text-anchor="middle" font-size="9" fill="${n.unlocked ? '#bbf7d0' : '#6b7280'}">${this._esc(n.name)}</text>
            </g>`;
        }).join('');

        const stationIds = (vn.ALL_TYPES || vn.TYPES);
        const stationButtons = stationIds.map(id => {
            const s = vn.STATIONS[id];
            const unlocked = vn.isStationUnlocked(id, st);
            const done = Boolean(summary.completedVaults[id]);
            const sel = id === activeStation.id;
            const cls = sel
                ? 'border-[#39ff14] bg-green-950/60 text-yellow-200'
                : (unlocked ? 'border-green-800 bg-black/70 text-green-300 hover:border-green-500' : 'border-gray-800 bg-black/50 text-gray-500');
            return `<button type="button" data-vn-select="${id}" class="text-left p-2.5 border ${cls} transition">
                <div class="flex items-center justify-between gap-1 text-xs font-bold">
                    <span>${s.icon} ${s.code}</span>
                    <span class="text-[10px]">${done ? '✔ KLAR' : (unlocked ? (s.isBonus ? `★ LVL ${s.minLvl}+` : `LVL ${s.minLvl}+`) : '🔒')}</span>
                </div>
                <div class="text-[11px] truncate mt-0.5">${this._esc(s.shortName)}</div>
            </button>`;
        }).join('');

        const isSelUnlocked = vn.isStationUnlocked(activeStation.id, st);
        const isSelDone = Boolean(summary.completedVaults[activeStation.id]);
        const lvlOk = (st.lvl || 1) >= activeStation.minLvl;
        const chosenId = summary.choices[activeStation.id];
        const chosenDef = chosenId ? (activeStation.choices || []).find(c => c.id === chosenId) : null;

        box.innerHTML = `
<div class="flex flex-wrap items-center justify-between gap-2 border-b border-green-800 pb-2.5">
  <div>
    <div class="text-[10px] tracking-[0.28em] text-cyan-400 uppercase">VAULT-TEC SUB-RAIL // NETZWERK DER VAULTS</div>
    <h2 class="text-2xl font-bold text-[#39ff14] tracking-wider">🚇 MONORAIL-EXPEDITION (${summary.done}/${summary.total})</h2>
  </div>
  <div class="flex items-center gap-2">
    <button type="button" id="btn-vn-arena" class="action-button px-2.5 py-1 text-xs border-yellow-500 text-yellow-300 font-bold">🏆 DONNERKUPPEL</button>
    <button type="button" id="btn-vn-supply" class="action-button px-2.5 py-1 text-xs border-cyan-500 text-cyan-300 font-bold">🛒 BAHNHOF-AUTOMAT</button>
    ${summary.subRailUnlocked ? '<button type="button" id="btn-vn-fasttravel" class="action-button px-2.5 py-1 text-xs border-yellow-400 text-yellow-300 font-bold">🚅 SCHNELLREISE</button>' : ''}
  </div>
</div>

<div class="border border-green-900 bg-black/85 p-2 rounded">
  <svg viewBox="0 0 560 125" class="w-full h-auto block" role="img" aria-label="Sub-Rail Streckennetz">
    ${svgEdges}
    ${svgNodes}
  </svg>
</div>

<div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
  ${stationButtons}
</div>

<div class="border ${activeStation.borderCls} bg-black/80 p-3.5 space-y-2.5">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <div class="text-lg font-bold ${activeStation.textCls}">${activeStation.icon} ${this._esc(activeStation.name)}</div>
    <span class="text-[10px] px-2 py-0.5 border ${activeStation.borderCls} ${activeStation.textCls} font-bold">${this._esc(activeStation.mechanicTag)}</span>
  </div>
  <div class="text-xs text-green-300/90">${this._esc(activeStation.subtitle)} · Empfohlen ab <b class="text-yellow-300">Level ${activeStation.minLvl}</b></div>
  <p class="text-sm text-green-100 leading-relaxed">${this._esc(activeStation.summary)}</p>
  <div class="text-xs font-mono text-amber-300 border-t border-green-900/70 pt-2">
    ☠️ Endboss: <b>${this._esc(activeStation.boss.name)}</b> · 🎁 Unikat: <b>${this._esc(Game.items?.[activeStation.boss.uniqueReward]?.name || activeStation.boss.uniqueReward)}</b>
  </div>
  ${chosenDef ? `<div class="text-xs font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-800 px-2.5 py-1.5">✔ Getroffene Wahl: <b>${this._esc(chosenDef.title)}</b></div>` : ''}
  ${!isSelUnlocked ? `<div class="text-xs text-red-400 font-bold">🔒 Station noch versiegelt — schließe zuerst die vorherige Sub-Rail-Station ab!</div>` : (!lvlOk ? `<div class="text-xs text-yellow-400">⚠ Warnung: Dein Level (${st.lvl || 1}) liegt unter der Empfehlung (${activeStation.minLvl}). Gute Ausrüstung & Bio-Filter empfohlen!</div>` : '')}
</div>

<div class="flex flex-wrap gap-2">
  <button type="button" id="btn-vn-launch" ${!isSelUnlocked ? 'disabled' : ''} class="action-button flex-1 py-2.5 text-sm font-bold ${isSelUnlocked ? 'border-[#39ff14] text-[#39ff14]' : 'border-gray-800 text-gray-600 opacity-50'}">
    ${activeStation.id === 'vault00' ? '👑 HEIST-EINSATZBOARD ÖFFNEN' : (isSelDone ? '🔁 STATION ERNEUT BEFAHREN' : '🚇 MONORAIL BESTEIGEN & STARTEN')}
  </button>
  <button type="button" id="btn-vn-close" class="action-button px-4 py-2.5 text-sm border-red-700 text-red-400 font-bold">SCHLIESSEN (ESC)</button>
</div>`;

        overlay.appendChild(box);

        box.querySelectorAll('[data-vn-select]').forEach(btn => {
            btn.onclick = () => this.openHub(btn.getAttribute('data-vn-select'));
        });
        box.querySelectorAll('[data-vn-node]').forEach(node => {
            const id = node.getAttribute('data-vn-node');
            if (id && id !== 'v101') node.onclick = () => this.openHub(id);
        });
        const arenaBtn = box.querySelector('#btn-vn-arena');
        if (arenaBtn) arenaBtn.onclick = () => {
            if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
            if (typeof UI.openWastelandArena === 'function') UI.openWastelandArena();
        };
        const supBtn = box.querySelector('#btn-vn-supply');
        if (supBtn) supBtn.onclick = () => this.openSupplyTerminal();
        const ftBtn = box.querySelector('#btn-vn-fasttravel');
        if (ftBtn) ftBtn.onclick = () => this.openFastTravel();
        const closeBtn = box.querySelector('#btn-vn-close');
        if (closeBtn) closeBtn.onclick = () => {
            if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
            else { overlay.style.display = 'none'; st.inDialog = false; }
        };
        const launchBtn = box.querySelector('#btn-vn-launch');
        if (launchBtn && isSelUnlocked) {
            launchBtn.onclick = () => {
                if (activeStation.id === 'vault00') {
                    this.openHeistBoard();
                } else {
                    this.launchStation(activeStation.id);
                }
            };
        }
        return true;
    },

    openSupplyTerminal: function() {
        const overlay = typeof UI.restoreOverlay === 'function' ? UI.restoreOverlay() : UI.els?.dialog;
        if (!overlay || typeof Game === 'undefined' || !Game.state) return false;
        const st = Game.state;
        const stock = [
            { id: 'bio_filter', price: 40, tag: 'Vault 22-X O₂ +100%' },
            { id: 'spore_grenade', price: 55, tag: 'Brand-Granate / Nester' },
            { id: 'chrono_cell', price: 95, tag: '+35 TP & +3 LUC/+2 PER' },
            { id: 'stimpack', price: 45, tag: 'Heilung im Gefecht' },
            { id: 'radaway', price: 40, tag: 'Strahlungs-Reinigung' }
        ];
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'bg-[#020b05] border-2 border-cyan-400 p-4 max-w-lg w-full space-y-3 font-mono pointer-events-auto';
        box.onclick = e => e.stopPropagation();

        const rows = stock.map(it => {
            const def = Game.items?.[it.id] || { name: it.id };
            const own = (st.inventory || []).filter(x => x && x.id === it.id).reduce((a, b) => a + (b.count || 1), 0);
            const canBuy = (st.caps || 0) >= it.price;
            return `<div class="flex items-center justify-between gap-2 border border-cyan-900 bg-black/80 p-2">
                <div class="min-w-0">
                    <div class="text-sm font-bold text-cyan-200">${this._esc(def.name)} <span class="text-xs text-green-400">(Im Rucksack: ${own})</span></div>
                    <div class="text-[11px] text-green-400/80">${this._esc(it.tag)}</div>
                </div>
                <button type="button" data-buy-vn="${it.id}" data-price="${it.price}" ${!canBuy ? 'disabled' : ''} class="action-button px-3 py-1 text-xs font-bold ${canBuy ? 'border-yellow-400 text-yellow-300' : 'border-gray-800 text-gray-600'}">${it.price} KK</button>
            </div>`;
        }).join('');

        box.innerHTML = `
<div class="flex items-center justify-between border-b border-cyan-800 pb-2">
  <h3 class="text-xl font-bold text-cyan-300">🛒 SUB-RAIL VERSORGUNGSAUTOMAT</h3>
  <span class="text-sm font-bold text-yellow-300">💰 ${st.caps || 0} KK</span>
</div>
<div class="space-y-2">${rows}</div>
<button type="button" id="btn-vn-sup-back" class="action-button w-full py-2 font-bold border-green-600 text-green-300">‹ ZURÜCK ZUM BAHNHOF</button>`;

        overlay.appendChild(box);
        box.querySelectorAll('[data-buy-vn]').forEach(btn => {
            btn.onclick = () => {
                const id = btn.getAttribute('data-buy-vn');
                const price = Number(btn.getAttribute('data-price')) || 50;
                if ((st.caps || 0) < price) return;
                st.caps -= price;
                if (typeof Game.addToInventory === 'function') Game.addToInventory(id, 1);
                if (typeof Game.saveGame === 'function') Game.saveGame();
                if (typeof UI.log === 'function') UI.log(`🛒 Gekauft: ${Game.items?.[id]?.name || id} (-${price} KK)`, 'text-cyan-300');
                this.openSupplyTerminal();
            };
        });
        box.querySelector('#btn-vn-sup-back').onclick = () => this.openHub();
        return true;
    },

    openHeistBoard: function() {
        const vn = window.VaultNetwork;
        const st = Game?.state;
        const overlay = typeof UI.restoreOverlay === 'function' ? UI.restoreOverlay() : UI.els?.dialog;
        if (!vn || !st || !overlay) return false;

        const roster = vn.getAvailableCrew(st);
        const plan = this._heistDraft || {
            breach: (roster.find(r => r.specialty === 'breach') || roster[0])?.id,
            flank: (roster.find(r => r.specialty === 'flank') || roster[1] || roster[0])?.id,
            strike: (roster.find(r => r.specialty === 'strike') || roster[2] || roster[0])?.id
        };
        this._heistDraft = { ...plan };

        const rolesHtml = vn.CREW_ROLES.map(role => {
            const opts = roster.filter(r => r.specialty === role.key);
            const cur = opts.find(o => o.id === plan[role.key]) || opts[0] || roster[0];
            plan[role.key] = cur.id;
            const btns = opts.map(o => {
                const active = o.id === cur.id;
                return `<button type="button" data-heist-role="${role.key}" data-heist-crew="${o.id}" class="text-left p-2 border ${active ? 'border-yellow-400 bg-yellow-950/40 text-yellow-200' : 'border-green-900 bg-black/70 text-green-300'} text-xs">
                    <div class="font-bold">${this._esc(o.name)}</div>
                    <div class="text-[10px] text-cyan-300">${this._esc(o.bonusLabel)}</div>
                    <div class="text-[10px] text-green-400/80 mt-0.5">${this._esc(o.effectDesc)}</div>
                </button>`;
            }).join('');
            return `<div class="border border-yellow-700/60 bg-black/75 p-2.5 space-y-1.5">
                <div class="text-xs font-bold text-yellow-300">${this._esc(role.title)}</div>
                <div class="text-[11px] text-green-400/80">${this._esc(role.desc)}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${btns}</div>
            </div>`;
        }).join('');

        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        const box = document.createElement('div');
        box.id = 'vault00-heist-board';
        box.className = 'bg-[#090802] border-2 border-yellow-400 p-4 max-w-2xl w-full max-h-[88vh] overflow-y-auto custom-scrollbar space-y-3 font-mono pointer-events-auto shadow-[0_0_28px_rgba(250,204,21,0.3)]';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `
<div class="border-b border-yellow-800 pb-2">
  <div class="text-[10px] tracking-widest text-yellow-400 uppercase">VAULT 00 // EINSATZPLANUNG</div>
  <h3 class="text-2xl font-bold text-yellow-300">👑 HEIST-BOARD: SCHICKSALS-ZITADELLE</h3>
  <p class="text-xs text-green-200 mt-1">Wähle dein 3-Phasen-Team. Deine Begleiter, Stadtruf und Entscheidungen aus Vault 22-X, 99 &amp; 51 schalten stärkere Spezialisten frei!</p>
</div>
<div class="space-y-2.5">${rolesHtml}</div>
<div class="flex gap-2 pt-1">
  <button type="button" id="btn-heist-start" class="action-button flex-1 py-2.5 font-bold border-yellow-400 text-yellow-300">🚇 HEIST STARTEN (VAULT 00)</button>
  <button type="button" id="btn-heist-back" class="action-button px-4 py-2.5 border-green-700 text-green-300">‹ ZURÜCK</button>
</div>`;
        overlay.appendChild(box);

        box.querySelectorAll('[data-heist-role]').forEach(btn => {
            btn.onclick = () => {
                this._heistDraft[btn.getAttribute('data-heist-role')] = btn.getAttribute('data-heist-crew');
                this.openHeistBoard();
            };
        });
        box.querySelector('#btn-heist-back').onclick = () => this.openHub('vault00');
        box.querySelector('#btn-heist-start').onclick = () => this.launchStation('vault00', { ...this._heistDraft });
        return true;
    },

    launchStation: function(stationId, heistPlan = null) {
        const vn = window.VaultNetwork;
        const station = vn?.STATIONS?.[stationId];
        if (!vn || !station || typeof Game === 'undefined') return false;

        if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
        this.playTransition(stationId, () => {
            vn.enterVault(Game, stationId, 1, heistPlan);
        });
        return true;
    },

    playTransition: function(stationId, onDone) {
        const station = window.VaultNetwork?.STATIONS?.[stationId];
        const animOff = typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations');
        const reduced = animOff || (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (reduced || !station || typeof document === 'undefined' || !document.body) {
            if (typeof onDone === 'function') onDone();
            return;
        }
        const layer = document.createElement('div');
        layer.id = 'subrail-transition-layer';
        layer.className = 'fixed inset-0 z-[9500] bg-black flex flex-col items-center justify-center p-6 font-mono text-center';
        layer.innerHTML = `
<div class="text-xs tracking-[0.35em] text-cyan-400 uppercase mb-2 animate-pulse">VAULT-TEC SUB-RAIL EXPRESS</div>
<div class="text-3xl sm:text-4xl font-bold text-[#39ff14] mb-3">${station.icon} ${this._esc(station.name)}</div>
<div class="w-full max-w-md h-2 bg-green-950 border border-green-700 overflow-hidden mb-3">
  <div class="h-full bg-[#39ff14] animate-pulse" style="width:100%"></div>
</div>
<div class="text-xs text-green-300 max-w-md mb-5">${this._esc(station.subtitle)}</div>
<button type="button" id="btn-subrail-skip" class="action-button px-4 py-1.5 text-xs border-green-600 text-green-300">ÜBERSPRINGEN</button>`;
        document.body.appendChild(layer);
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            try { layer.remove(); } catch (_) {}
            if (typeof onDone === 'function') onDone();
        };
        const timer = setTimeout(finish, 1400);
        const skip = layer.querySelector('#btn-subrail-skip');
        if (skip) skip.onclick = finish;
    },

    triggerPhaseFlash: function(phase) {
        if (typeof document === 'undefined' || !document.body) return;
        const animOff = typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations');
        if (animOff) return;
        const fl = document.createElement('div');
        fl.className = `fixed inset-0 z-[8500] pointer-events-none ${phase === 'past' ? 'bg-cyan-400/25' : 'bg-purple-500/25'}`;
        document.body.appendChild(fl);
        setTimeout(() => { try { fl.remove(); } catch (_) {} }, 180);
    },

    showChoiceDialog: function(vaultType) {
        const vn = window.VaultNetwork;
        const station = vn?.STATIONS?.[vaultType];
        const overlay = typeof UI.restoreOverlay === 'function' ? UI.restoreOverlay() : UI.els?.dialog;
        if (!vn || !station || !overlay || typeof Game === 'undefined' || !Game.state) return false;

        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        Game.state.inDialog = true;
        if (typeof UI._trapEscKey === 'function') UI._trapEscKey();

        const box = document.createElement('div');
        box.id = 'vault-network-choice-modal';
        box.className = `bg-[#020c05] border-2 ${station.borderCls} p-5 max-w-xl w-full space-y-3 font-mono pointer-events-auto shadow-[0_0_28px_rgba(57,255,20,0.3)]`;
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `
<div class="text-[11px] tracking-widest ${station.textCls} uppercase">KAMPAGNEN-ENTSCHEIDUNG // ${this._esc(station.code)}</div>
<h2 class="text-2xl font-bold text-[#39ff14]">${station.icon} ${this._esc(station.shortName)} BEZWUNGEN</h2>
<p class="text-xs text-green-200 leading-relaxed">Der Boss ist gefallen und das zentrale Terminal steht offen. Wie schließt du dieses Kapitel ab?</p>`;

        (station.choices || []).forEach(ch => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'w-full text-left border border-green-700 hover:border-[#39ff14] bg-black/80 p-3 space-y-1 transition';
            btn.innerHTML = `<div class="text-sm font-bold text-yellow-300">${this._esc(ch.title)}</div><div class="text-xs text-green-100">${this._esc(ch.desc)}</div>`;
            btn.onclick = () => {
                const res = vn.applyChoice(Game, vaultType, ch.id);
                if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
                Game.leaveCity();
                if (typeof UI.log === 'function' && res) {
                    UI.log(`${station.icon} ${station.shortName} abgeschlossen: ${ch.title}!`, 'text-[#39ff14] font-bold');
                }
            };
            box.appendChild(btn);
        });
        overlay.appendChild(box);
        return true;
    },

    openFastTravel: function() {
        const vn = window.VaultNetwork;
        const st = Game?.state;
        const overlay = typeof UI.restoreOverlay === 'function' ? UI.restoreOverlay() : UI.els?.dialog;
        if (!vn || !st || !overlay) return false;
        const summary = vn.getProgressSummary(st);
        if (!summary.subRailUnlocked) return false;

        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        st.inDialog = true;
        const box = document.createElement('div');
        box.className = 'bg-[#020c05] border-2 border-yellow-400 p-4 max-w-md w-full space-y-2.5 font-mono pointer-events-auto';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `
<div class="text-[10px] tracking-widest text-yellow-400 uppercase">SUB-RAIL SCHNELLREISENETZ</div>
<h3 class="text-xl font-bold text-[#39ff14]">🚅 ZUR ZIELSTADT REISEN (GRATIS)</h3>
<p class="text-xs text-green-200">Dank deiner Eroberung von Vault 00 verbindet die Monorail alle Siedlungen sicher unter der Erde.</p>`;

        [
            { id: 'rusty_springs', key: 'city', name: '🤠 Rusty Springs (C)' },
            { id: 'new_arroyo', key: 'oasis', name: '🌿 Oase Neu-Arroyo (O)' },
            { id: 'steel_citadel', key: 'citadel', name: '⚙️ Stahl-Zitadelle (Z)' }
        ].forEach(dest => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'action-button w-full py-2 text-sm font-bold border-cyan-500 text-cyan-200';
            btn.textContent = dest.name;
            btn.onclick = () => {
                const loc = typeof WorldGen !== 'undefined' && WorldGen.locations ? WorldGen.locations[dest.key] : null;
                if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
                if (loc && typeof Game.loadSector === 'function') {
                    st.sector = { x: loc.x, y: loc.y };
                    st.player.x = 25; st.player.y = 26;
                    Game.loadSector(loc.x, loc.y);
                }
                if (typeof Game.enterCity === 'function') Game.enterCity(dest.id);
            };
            box.appendChild(btn);
        });

        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'action-button w-full py-2 text-xs border-green-700 text-green-300';
        back.textContent = '‹ ZURÜCK';
        back.onclick = () => this.openHub();
        box.appendChild(back);
        overlay.appendChild(box);
        return true;
    }
};
