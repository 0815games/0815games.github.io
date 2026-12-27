// [2026-11-24] ui_arena.js - Ödland-Donnerkuppel: Ligen-Lobby, Roguelite-Draft & Marken-Börse
// Läuft im Lazy-Chunk views_town.js

window.UI = window.UI || {};

window.UI.WastelandArena = {
    _esc: function(s) {
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },

    _returnBack: function(cityId) {
        const cid = cityId || Game?.state?.currentCityId;
        if (cid && typeof UI.backFromCityService === 'function') {
            UI.backFromCityService(cid);
        } else if (typeof UI.switchView === 'function') {
            UI.switchView('map');
        }
    },

    renderLobby: function(cityId = null) {
        const view = document.getElementById('view-container');
        const wa = window.WastelandArena;
        if (!view || !wa || !Game?.state) return false;
        const st = Game.state;
        const ar = wa.ensureState(st);
        const returnCid = cityId || st.currentCityId || null;
        st.view = 'wasteland_arena';

        // Falls ein unterbrochener Draft offen ist, direkt fortsetzen
        if (ar.active && Array.isArray(ar.active.draftOptions) && ar.active.draftOptions.length > 0) {
            return this.renderDraft();
        }

        const endlessOk = wa.isEndlessUnlocked(st);
        const leagueCards = Object.values(wa.LEAGUES).map(lg => {
            const wins = ar.wins[lg.id] || 0;
            const locked = Boolean(lg.requiresRustPit && !endlessOk);
            const lvlWarn = (st.lvl || 1) < lg.minLvl;
            return `<div class="border-2 ${locked ? 'border-gray-800 bg-black/50 opacity-65' : 'border-yellow-500/70 bg-[#040d04]'} p-3 flex flex-col justify-between gap-2">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <div class="text-lg font-vt323 font-bold ${locked ? 'text-gray-400' : 'text-yellow-300'}">${lg.icon} ${this._esc(lg.name)}</div>
                        <span class="text-[10px] font-mono px-2 py-0.5 border ${locked ? 'border-gray-700 text-gray-500' : 'border-green-700 text-green-300'}">${lg.waves === Infinity ? 'ENDLOS' : `${lg.waves} WELLEN`} · LVL ${lg.minLvl}+</span>
                    </div>
                    <p class="text-xs text-green-200/90 mt-1">${this._esc(lg.desc)}</p>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-green-900/70 text-[11px] font-mono">
                    <span class="text-cyan-300">${lg.waves === Infinity ? `Rekord: Welle ${ar.bestWave} · ${ar.bestScore} Pkt` : `Sieg: +${lg.rewardTokens} Marken, +${lg.rewardCaps} KK${lg.rewardItem ? ', +1★ Modul' : ''} · Siege: ${wins}`}</span>
                    <button type="button" data-arena-start="${lg.id}" ${locked ? 'disabled' : ''} class="action-button px-3 py-1 text-xs font-bold ${locked ? 'border-gray-800 text-gray-600' : (lvlWarn ? 'border-amber-400 text-amber-300' : 'border-[#39ff14] text-[#39ff14]')}">
                        ${locked ? '🔒 ROST-GRUBE NÖTIG' : '⚔️ ANTRETEN'}
                    </button>
                </div>
            </div>`;
        }).join('');

        view.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.id = 'wasteland-arena-lobby';
        wrapper.className = 'pip-window relative flex flex-col';
        wrapper.innerHTML = `
<div class="pip-header flex flex-wrap items-center justify-between gap-2 shrink-0">
    <div>
        <div class="text-[10px] font-mono text-yellow-400 tracking-widest uppercase">V.A.T.S. KAMPF-ARENA // ROGUELITE-TURNIERE</div>
        <h2 class="pip-title leading-none">🏆 ÖDLAND-DONNERKUPPEL</h2>
    </div>
    <div class="flex items-center gap-2">
        <span class="text-xs font-mono border border-yellow-500 bg-yellow-950/30 text-yellow-300 px-2.5 py-1 font-bold">🏅 ${ar.tokens} MARKEN</span>
        <button type="button" id="btn-arena-shop" class="action-button px-3 py-1 text-xs border-cyan-400 text-cyan-300 font-bold">🛒 BÖRSE</button>
        <button type="button" id="btn-arena-back" class="action-button pip-back-btn">ZURÜCK</button>
    </div>
</div>
<div class="pip-subpanel text-xs text-green-200 flex flex-wrap items-center justify-between gap-2 mb-2 shrink-0">
    <span>Kämpfe Welle um Welle im V.A.T.S. und wähle nach jedem Sieg einen von 3 taktischen Arena-Segen.</span>
    <span class="text-yellow-300 font-mono">Beste Serie: Welle ${ar.bestWave} · Highscore ${ar.bestScore}</span>
</div>
<div class="flex-1 overflow-y-auto custom-scrollbar grid grid-cols-1 md:grid-cols-2 gap-2.5 pr-1">
    ${leagueCards}
</div>`;

        view.appendChild(wrapper);
        wrapper.querySelectorAll('[data-arena-start]').forEach(btn => {
            btn.onclick = () => {
                const lid = btn.getAttribute('data-arena-start');
                wa.startLeague(Game, lid, returnCid);
            };
        });
        wrapper.querySelector('#btn-arena-shop').onclick = () => this.renderShop(returnCid);
        wrapper.querySelector('#btn-arena-back').onclick = () => this._returnBack(returnCid);
        return true;
    },

    renderDraft: function() {
        const view = document.getElementById('view-container');
        const wa = window.WastelandArena;
        const st = Game?.state;
        const act = st?.wastelandArena?.active;
        if (!view || !wa || !act) return false;
        st.view = 'arena_draft';
        const league = wa.LEAGUES[act.leagueId];
        const options = (act.draftOptions || []).map(id => wa.BLESSINGS.find(b => b.id === id)).filter(Boolean);
        const cards = options.map(b => `
<button type="button" data-arena-pick="${b.id}" class="border-2 border-[#39ff14]/80 hover:border-yellow-300 bg-[#031205] p-3.5 text-left flex flex-col gap-1.5 transition">
    <div class="text-lg font-vt323 font-bold text-yellow-300">${b.icon} ${this._esc(b.title)}</div>
    <div class="text-xs text-green-100 leading-relaxed">${this._esc(b.desc)}</div>
    <div class="text-[10px] font-mono text-[#39ff14] pt-1 uppercase">▸ WÄHLEN &amp; WELLE ${act.wave + 1} STARTEN</div>
</button>`).join('');

        view.innerHTML = '';
        const box = document.createElement('div');
        box.id = 'arena-draft-modal';
        box.className = 'pip-window relative flex flex-col justify-between gap-3';
        box.innerHTML = `
<div class="pip-header shrink-0">
    <div class="text-[10px] font-mono text-cyan-300 tracking-widest uppercase">${this._esc(league?.name || 'ARENA')} // WELLE ${act.wave} GESCHAFFT</div>
    <h2 class="pip-title leading-none">⚡ TAKTIK-DRAFT WÄHLEN</h2>
</div>
<div class="pip-subpanel text-xs font-mono flex flex-wrap justify-between gap-2 text-green-200 shrink-0">
    <span>❤️ TP: <b>${Math.round(st.hp)}/${Math.round(st.maxHp)}</b> · ☢️ RAD: <b>${Math.round(st.rad || 0)}</b></span>
    <span class="text-yellow-300">Punkte: <b>${act.score}</b>${league?.waves === Infinity ? ` · Gesammelte Marken: <b>${act.tokensEarned}</b>` : ''}</span>
</div>
<div class="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-3 gap-2.5 content-start">
    ${cards}
</div>
${league?.waves === Infinity ? `
<div class="pt-2 border-t border-green-900 flex justify-end shrink-0">
    <button type="button" id="btn-arena-cashout" class="action-button px-4 py-2 text-xs border-yellow-400 text-yellow-300 font-bold">💰 BEUTE SICHERN &amp; BEENDEN (+${act.tokensEarned} Marken)</button>
</div>` : ''}`;

        view.appendChild(box);
        box.querySelectorAll('[data-arena-pick]').forEach(btn => {
            btn.onclick = () => wa.pickBlessing(Game, btn.getAttribute('data-arena-pick'), true);
        });
        const cashBtn = box.querySelector('#btn-arena-cashout');
        if (cashBtn) cashBtn.onclick = () => wa.cashOutEndless(Game);
        return true;
    },

    renderSummary: function(summary) {
        const view = document.getElementById('view-container');
        if (!view || !summary || !Game?.state) return false;
        Game.state.view = 'arena_summary';
        view.innerHTML = '';
        const box = document.createElement('div');
        box.id = 'arena-summary-panel';
        box.className = 'pip-window relative flex flex-col justify-between gap-4 text-center';
        box.innerHTML = `
<div class="pip-header shrink-0">
    <div class="text-[10px] font-mono text-yellow-300 tracking-widest uppercase">DONNERKUPPEL // ERGEBNIS</div>
    <h2 class="pip-title leading-none">🏆 TURNIER-SIEG!</h2>
</div>
<div class="flex-1 flex flex-col items-center justify-center gap-3 p-2">
    <div class="text-2xl font-vt323 text-[#39ff14] font-bold">${this._esc(summary.leagueName)}</div>
    <div class="border-2 border-yellow-500/80 bg-[#030d04] p-4 w-full max-w-md space-y-1.5 font-mono text-sm">
        <div class="text-cyan-300">Erreichte Welle: <b>${summary.wave}</b> · Punkte: <b>${summary.score}</b></div>
        <div class="text-yellow-300 font-bold">+${summary.tokens} Arena-Marken 🏅</div>
        <div class="text-green-300">+${summary.caps} Kronkorken · +${summary.xp} XP</div>
    </div>
</div>
<div class="flex flex-wrap gap-2 shrink-0">
    <button type="button" id="btn-arena-again" class="action-button flex-1 py-2.5 border-[#39ff14] text-[#39ff14] font-bold">🏆 ZUR DONNERKUPPEL</button>
    <button type="button" id="btn-arena-exit" class="action-button px-4 py-2.5 border-green-700 text-green-300">VERLASSEN</button>
</div>`;
        view.appendChild(box);
        box.querySelector('#btn-arena-again').onclick = () => this.renderLobby(summary.returnCityId);
        box.querySelector('#btn-arena-exit').onclick = () => this._returnBack(summary.returnCityId);
        return true;
    },

    renderShop: function(cityId = null) {
        const view = document.getElementById('view-container');
        const wa = window.WastelandArena;
        if (!view || !wa || !Game?.state) return false;
        const ar = wa.ensureState(Game.state);
        Game.state.view = 'arena_shop';

        const rows = wa.SHOP_OFFERS.map(of => {
            const ok = ar.tokens >= of.tokens;
            return `<div class="flex items-center justify-between gap-2 border border-green-800 bg-[#020c03] p-2.5">
                <div class="text-xs font-mono text-green-100">${this._esc(of.label)}</div>
                <button type="button" data-arena-buy="${of.id}" ${!ok ? 'disabled' : ''} class="action-button px-3 py-1 text-xs font-bold ${ok ? 'border-yellow-400 text-yellow-300' : 'border-gray-800 text-gray-600'}">${of.tokens} 🏅</button>
            </div>`;
        }).join('');

        view.innerHTML = '';
        const box = document.createElement('div');
        box.id = 'wasteland-arena-shop';
        box.className = 'pip-window relative flex flex-col gap-3';
        box.innerHTML = `
<div class="pip-header flex items-center justify-between gap-2 shrink-0">
    <div>
        <div class="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">DONNERKUPPEL // PRÄMIEN</div>
        <h2 class="pip-title leading-none">🛒 ARENA-MARKEN-BÖRSE</h2>
    </div>
    <span class="text-xs font-mono border border-yellow-500 text-yellow-300 px-2.5 py-1 font-bold">🏅 ${ar.tokens} MARKEN</span>
</div>
<div class="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">${rows}</div>
<button type="button" id="btn-arena-shop-back" class="action-button w-full py-2 font-bold border-green-600 text-green-300 shrink-0">‹ ZURÜCK ZUR ARENA</button>`;
        view.appendChild(box);
        box.querySelectorAll('[data-arena-buy]').forEach(btn => {
            btn.onclick = () => {
                if (wa.buyOffer(Game, btn.getAttribute('data-arena-buy'))) {
                    this.renderShop(cityId);
                }
            };
        });
        box.querySelector('#btn-arena-shop-back').onclick = () => this.renderLobby(cityId);
        return true;
    }
};

window.UI.openWastelandArena = function(cityId = null) {
    return window.UI.WastelandArena.renderLobby(cityId);
};
