// [2026-02-22 10:45:00] ui_render_views.js - Fullscreen Skyline & Live HP Fix

// WACHHUND: Überwacht das Spiel permanent. Wenn die Engine das V.A.T.S. resettet, 
// krallt er sich den Root-Container und erzwingt das Vollbild-Design!
if (!window.vatsObserverInit) {
    window.vatsObserverInit = true;
    setTimeout(() => {
        if(typeof document !== 'undefined' && document && document.body) {
            const target = document.getElementById('view-container') || document.body;
            const observer = new MutationObserver(() => {
                if (typeof document === 'undefined' || !document) return;
                const nameEl = document.getElementById('enemy-name');
                if (nameEl && !nameEl.dataset.vatsApplied) {
                    if (typeof UI.applyVatsStyle === 'function') UI.applyVatsStyle();
                }
            });
            observer.observe(target, { childList: true, subtree: true });
        }
    }, 100);
}

Object.assign(UI, {

    openEquipMenu: function(slot) {
        if(!Game.state) return;
        const item = Game.state.equip ? Game.state.equip[slot] : null;
        if(item) {
            if(typeof this.showEquippedDialog === 'function') this.showEquippedDialog(slot);
        } else {
            if(typeof this.showInfoDialog === 'function') this.showInfoDialog("SLOT LEER", "Gehe ins Inventar, um Ausrüstung anzulegen.");
        }
    },

    handleHeaderClick: function() {
        if(!Game.state) return;
        const sPoints = Number(Game.state.statPoints || 0);
        const pPoints = Number(Game.state.perkPoints || 0);
        if (sPoints > 0) this.renderStats('special'); 
        else if (pPoints > 0) this.renderStats('perks');    
        else this.renderStats('special'); 
    },

    renderView: function() {
        const container = document.getElementById('view-container');
        if(!container || !Game.state) return;

        container.innerHTML = '';
        
        // Alte Effekte beim Menü-Wechsel restlos löschen
        document.querySelectorAll('.vats-fx-layer').forEach(e => e.remove());

        switch(Game.state.view) {
            case 'map':
                this.renderMapScanline(container);
                break;
            case 'inv':
                if(this.renderInventory) this.renderInventory(container);
                break;
            case 'char':
                this.renderStats(Game.state.charTab || 'stats');
                break;
            case 'journal':
                if(this.renderJournal) this.renderJournal(container);
                break;
            case 'camp':
                if(this.renderCamp) this.renderCamp(container);
                break;
            case 'city':
                if(this.renderCity) this.renderCity(container);
                break;
            case 'worldmap':
                this.renderFullscreenWorldMap(container);
                break;
            default:
                container.innerHTML = `<div class="text-center p-10 text-red-500">ERROR: Unknown View ${Game.state.view}</div>`;
        }

        if(typeof UI.updateQuestTracker === 'function') {
            if (this._questTrackerTimer) clearTimeout(this._questTrackerTimer);
            this._questTrackerTimer = setTimeout(() => {
                this._questTrackerTimer = null;
                if (typeof UI.updateQuestTracker === 'function') UI.updateQuestTracker();
            }, 50);
        }
    },

    renderMapScanline: function(container) {
        container.innerHTML = `
            <div class="relative w-full h-full bg-black overflow-hidden flex flex-col">
                <canvas id="game-canvas" class="block w-full h-full object-cover absolute inset-0"></canvas>
                <div id="scanline" class="pointer-events-none absolute inset-0 bg-repeat-y opacity-10"></div>
                <div id="vignette" class="pointer-events-none absolute inset-0 radial-gradient"></div>

                <div class="hidden sm:block absolute bottom-4 left-4 text-green-400 font-mono text-sm bg-black/50 px-2 py-1 border border-green-900 z-40 pointer-events-none">
                    DIAGNOSE: ${Game.state.zone || 'Unbekannt'}
                </div>
                <div id="hud-quickbar" class="absolute bottom-3 left-3 sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-1.5 z-40 pointer-events-auto"></div>
                <div class="absolute bottom-20 right-4 flex flex-col gap-2 md:hidden z-40">
                    <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(0,-1):Game.move(0, -1)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬆️</button>
                    <div class="flex gap-2">
                        <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(-1,0):Game.move(-1, 0)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬅️</button>
                        <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(1,0):Game.move(1, 0)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">➡️</button>
                    </div>
                    <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(0,1):Game.move(0, 1)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬇️</button>
                </div>
            </div>
        `;
        if (typeof this.updateQuickbar === 'function') this.updateQuickbar();
        if(Game.initCanvas) Game.initCanvas();
    },

    quickUseItem: function(itemId) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
        if (Game.state.view === 'combat' || Game.state.inDialog) return false;
        const idx = Game.state.inventory.findIndex(i => i && i.id === itemId && i.count > 0);
        if (idx < 0) return false;
        if (typeof Game.useItem === 'function') Game.useItem(idx, 1);
        if (window.PipAudio) window.PipAudio.play('open');
        if (typeof UI.update === 'function') UI.update();
        return true;
    },

    updateQuickbar: function() {
        const bar = document.getElementById('hud-quickbar');
        if (!bar || !Game || !Game.state) return;
        const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
        const countOf = (id) => inv.filter(i => i && i.id === id).reduce((s, i) => s + (Number(i.count) || 0), 0);
        const stimId = countOf('super_stimpack') > 0 && Game.state.hp < (Game.state.maxHp * 0.5) ? 'super_stimpack' : 'stimpack';
        const stimCnt = countOf(stimId);
        const radCnt = countOf('radaway');
        const radioOn = (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.isRadioOn === 'function')
            ? window.PipAudio.isRadioOn() : false;
        const sectorDanger = Game.state.sectorDanger
            || ((typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function' && Game.state.sector)
                ? WorldGen.getSectorDanger(Game.state.sector.x, Game.state.sector.y)
                : { shortLabel: 'LVL 1-2', label: 'NIEDRIG (LVL 1–2)', color: '#39ff14', textClass: 'text-[#39ff14]' });

        bar.innerHTML = `
            <span class="px-2 py-1 text-xs font-mono font-bold border bg-black/90 ${sectorDanger.textClass || 'text-[#39ff14]'}" style="border-color:${sectorDanger.color || '#39ff14'};" title="Gegner-Level in diesem Sektor: ${sectorDanger.label || sectorDanger.shortLabel}">
                ☠ ${sectorDanger.shortLabel || 'LVL 1-2'}
            </span>
            <button type="button" data-quickbar-item="${stimId}" ${stimCnt > 0 ? '' : 'disabled'}
                onclick="UI.quickUseItem('${stimId}')"
                class="px-2 py-1 text-xs font-mono font-bold border bg-black/85 transition-colors ${stimCnt > 0 ? 'border-green-500 text-[#39ff14] hover:bg-green-950/80' : 'border-green-900/50 text-green-800 opacity-50 cursor-not-allowed'}">
                +${stimId === 'super_stimpack' ? 'S-STIM' : 'STIM'} (${stimCnt})
            </button>
            <button type="button" data-quickbar-item="radaway" ${radCnt > 0 ? '' : 'disabled'}
                onclick="UI.quickUseItem('radaway')"
                class="px-2 py-1 text-xs font-mono font-bold border bg-black/85 transition-colors ${radCnt > 0 ? 'border-yellow-600 text-yellow-300 hover:bg-yellow-950/70' : 'border-green-900/50 text-green-800 opacity-50 cursor-not-allowed'}">
                RAD-AW (${radCnt})
            </button>
            <button type="button" data-quickbar-radio="1"
                onclick="if(window.PipAudio){window.PipAudio.toggleRadio(); UI.updateQuickbar();}"
                class="px-2 py-1 text-xs font-mono font-bold border bg-black/85 transition-colors ${radioOn ? 'border-cyan-400 text-cyan-300' : 'border-green-800 text-green-500 hover:border-green-500'}">
                ${radioOn ? '♪ RADIO EIN' : '♪ RADIO'}
            </button>
        `;
    },

    renderFullscreenWorldMap: function(container) {
        container.innerHTML = `
            <div class="pip-window pip-window--map relative w-full h-full bg-[#020a02] overflow-hidden flex flex-col select-none">
                <div class="worldmap-stage relative flex-1 min-h-0 w-full h-full">
                    <canvas id="world-map-canvas" class="absolute inset-0 w-full h-full block cursor-move bg-[#020a02]"></canvas>

                    <div class="worldmap-hud-tl absolute top-2 left-2 z-20 flex items-center gap-1.5 pointer-events-none">
                        <button id="worldmap-nav-eingabe" type="button" onclick="UI.oeffneNavigation()" class="action-button worldmap-hud-btn worldmap-nav-eingabe pointer-events-auto" title="Sektor-Koordinaten eingeben">🎯 ZIEL</button>
                        <button id="worldmap-poi-btn" type="button" onclick="UI.openWorldPoiWindow()" class="action-button worldmap-hud-btn pointer-events-auto" title="Entdeckte Orte und Wegpunkte">📍 ORTE</button>
                        <button id="worldmap-center-btn" type="button" onclick="UI.centerWorldMapOnPlayer()" class="action-button worldmap-hud-btn pointer-events-auto" title="Auf Spieler zentrieren" aria-label="Auf Spieler zentrieren">⌖</button>
                    </div>

                    <div class="worldmap-hud-tr absolute top-2 right-2 z-20 flex items-center gap-1 pointer-events-none">
                        <button type="button" onclick="UI.zoomWorldMap(1.25)" class="action-button worldmap-hud-btn pointer-events-auto" title="Hineinzoomen" aria-label="Hineinzoomen">+</button>
                        <button type="button" onclick="UI.zoomWorldMap(0.8)" class="action-button worldmap-hud-btn pointer-events-auto" title="Herauszoomen" aria-label="Herauszoomen">−</button>
                        <button type="button" onclick="if(typeof UI.showTutorial === 'function') UI.showTutorial('map')" class="action-button worldmap-hud-btn pointer-events-auto" aria-label="Karten-Hilfe">?</button>
                        <button type="button" class="action-button worldmap-hud-btn worldmap-hud-close pip-back-btn pointer-events-auto border-red-600/80 text-red-400" onclick="UI.switchView('map')" aria-label="Zurück zur Sektorkarte">ZURÜCK</button>
                    </div>

                    <div id="worldmap-active-target" class="hidden absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto max-w-[calc(100%-1.5rem)]" style="display: none;">
                        <div class="bg-[#021202]/95 border border-[#39ff14] px-2.5 py-0.5 shadow-[0_0_14px_rgba(57,255,20,0.35)] flex items-center gap-2 text-xs font-mono backdrop-blur-sm">
                            <span id="worldmap-active-target-text" class="text-[#39ff14] font-bold truncate"></span>
                            <button id="worldmap-active-target-focus" type="button" onclick="UI.focusActiveNavTarget()" class="px-1.5 py-0.5 border border-green-700 text-green-300 hover:bg-green-950 text-[10px] font-bold shrink-0">ZEIGEN</button>
                            <button id="worldmap-active-target-clear" type="button" onclick="UI.loescheNavigation()" class="px-1.5 py-0.5 border border-red-700 text-red-400 hover:bg-red-950 text-[10px] font-bold shrink-0" aria-label="Navigationsziel aufheben" title="Ziel aufheben">✕</button>
                        </div>
                    </div>

                    <div class="worldmap-gps-bar absolute bottom-2 left-0 w-full flex justify-start pointer-events-none z-20 px-2.5">
                        <div class="worldmap-gps-card bg-[#020a02]/88 border border-green-600/80 px-3 py-1 shadow-[0_0_16px_rgba(0,0,0,0.85)] text-left pointer-events-auto max-w-[calc(100%-5.5rem)] backdrop-blur-sm">
                            <div class="worldmap-gps-title text-[10px] text-green-500 tracking-widest uppercase border-b border-green-900 pb-0.5 mb-0.5">PIP-OS V7.1.0 // GPS MODULE</div>
                            <div id="world-location-text" class="text-[#39ff14] font-mono font-bold text-sm animate-pulse truncate">
                                STANDORT WIRD BERECHNET...
                            </div>
                        </div>
                    </div>

                    <div id="nav-bestaetigung" class="hidden absolute bottom-16 left-0 w-full justify-center z-30 px-3" style="display: none;">
                        <div class="pip-modal-box max-w-sm flex flex-col gap-2">
                            <div id="nav-bestaetigung-title" class="text-[10px] tracking-[0.3em] text-yellow-500 uppercase">Ziel markiert</div>
                            <div id="nav-bestaetigung-poi" class="hidden text-sm font-bold text-[#39ff14] items-center gap-1.5 leading-tight"></div>
                            <div class="flex items-baseline justify-between gap-3">
                                <span class="text-2xl font-bold text-yellow-400" id="nav-bestaetigung-ziel">[0, 0]</span>
                                <span class="text-sm text-green-400 text-right" id="nav-bestaetigung-weg">N · 0 Felder</span>
                            </div>
                            <div class="flex gap-2 mt-1">
                                <button id="nav-bestaetigung-ok" type="button" onclick="Navigation.bestaetigen()" class="action-button flex-1 border-[#39ff14] text-[#39ff14] py-2 font-bold">ZIEL SETZEN</button>
                                <button id="nav-bestaetigung-clear" type="button" onclick="UI.clearWorldNavFromPrompt()" class="hidden action-button px-3 border-red-600 text-red-400 py-2 font-bold">AUFHEBEN</button>
                                <button id="nav-bestaetigung-cancel" type="button" onclick="Navigation.verwerfen()" class="action-button px-3 border-green-800 text-green-500 py-2">VERWERFEN</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="worldmap-poi-overlay" class="hidden absolute inset-0 bg-black/85 z-40 items-center justify-center p-3" style="display: none;" onclick="if(event.target===this && typeof UI.closeWorldPoiWindow==='function') UI.closeWorldPoiWindow()">
                    <div class="pip-modal-box max-w-md w-full max-h-full flex flex-col gap-2">
                        <div class="flex items-center justify-between border-b border-green-800 pb-2">
                            <div>
                                <div class="text-[10px] tracking-[0.25em] text-green-600 uppercase">GPS-Wegpunkte</div>
                                <h3 class="text-xl font-bold text-[#39ff14] tracking-wider leading-none">BEKANNTE ORTE</h3>
                            </div>
                            <button id="worldmap-poi-close" type="button" onclick="UI.closeWorldPoiWindow()" class="action-button pip-header-btn border-red-700 text-red-400" aria-label="Ortsfenster schließen">✕</button>
                        </div>
                        <div id="worldmap-poi-list" class="flex-1 overflow-y-auto custom-scroll flex flex-col gap-2 pr-1 min-h-0"></div>
                        <button type="button" onclick="UI.closeWorldPoiWindow()" class="action-button w-full border-green-700 text-green-400 py-1.5 text-sm shrink-0">SCHLIESSEN (ESC)</button>
                    </div>
                </div>
            </div>
        `;
        
        if(UI.mapState) UI.mapState.centeredOnce = false;

        setTimeout(() => {
            if(UI.initWorldMapInteraction) UI.initWorldMapInteraction();
            if(UI.renderWorldMap) UI.renderWorldMap();
        }, 50);
    },

    aktualisiereCharPunkte: function() {
        if (!Game.state) return;
        for (const [name, wert, titel] of [
            ['special', Game.state.statPoints, 'S.P.E.C.I.A.L.'],
            ['perks', Game.state.perkPoints, 'PERKS']
        ]) {
            const button = document.querySelector(`[data-char-tab="${name}"]`);
            if (!button) continue;
            const anzahl = Number.isFinite(Number(wert)) ? Math.max(0, Math.floor(Number(wert))) : 0;
            const badge = button.querySelector('[data-punkte]');
            button.classList.toggle('char-tab-punkte', anzahl > 0);
            button.setAttribute('aria-label', anzahl > 0 ? `${titel}: ${anzahl} Punkte verfügbar` : titel);
            if (badge) { badge.textContent = String(anzahl); badge.hidden = anzahl === 0; }
        }
    },

    renderStats: function(tab = 'stats', event = null) {
        if (event) { event.stopPropagation(); event.preventDefault(); }
        Game.state.view = 'char';
        Game.state.charTab = tab;
        const view = document.getElementById('view-container'); if(!view) return;
        
        view.innerHTML = ''; 
        const wrapper = document.createElement('div');
        wrapper.className = "pip-window relative";
        wrapper.onclick = (e) => e.stopPropagation();

        const topBar = document.createElement('div');
        topBar.className = "pip-header flex items-center justify-between gap-2";
        topBar.innerHTML = `
            <h1 class="pip-title">CHARAKTER</h1>
            <button type="button" class="action-button pip-back-btn">ZURÜCK</button>
        `;
        topBar.querySelector('button').onclick = () => UI.switchView('map');
        wrapper.appendChild(topBar);

        // Aktiver Reiter: gruen gefuellt, schwarze Schrift. Inaktiv: gedeckt.
        const getTabClass = (t) => (tab === t)
            ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold"
            : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";
        const header = document.createElement('div');
        header.className = "flex w-full border-b-2 border-green-800 bg-black shrink-0 mb-2";
        header.innerHTML = `
            <button type="button" onclick="UI.renderStats('stats', event)" class="flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('stats')}">STATUS</button>
            <button type="button" data-char-tab="special" onclick="UI.renderStats('special', event)" class="char-tab flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('special')}">S.P.E.C.I.A.L.<span class="char-punkte-badge" data-punkte hidden></span></button>
            <button type="button" data-char-tab="perks" onclick="UI.renderStats('perks', event)" class="char-tab flex-1 py-1.5 uppercase font-vt323 text-xl tracking-widest ${getTabClass('perks')}">PERKS<span class="char-punkte-badge" data-punkte hidden></span></button>
        `;
        wrapper.appendChild(header);

        const scrollContainer = document.createElement('div');
        scrollContainer.id = 'char-scroll-content';
        scrollContainer.className = "w-full pb-4";

        const content = document.createElement('div');
        content.className = "w-full pb-2";
        
        if (tab === 'stats') UI.renderCharacterVisuals(content);
        else if (tab === 'special') UI.renderSpecialStats(content);
        else if (tab === 'perks') UI.renderPerksList(content);

        scrollContainer.appendChild(content);
        wrapper.appendChild(scrollContainer);

        view.appendChild(wrapper);
        this.aktualisiereCharPunkte();

        if (tab === 'stats') setTimeout(() => UI.drawVaultBoy('char-silhouette-canvas'), 100);
    },

    renderCharacterVisuals: function(container) {
        const p = Game.state; const eq = p.equip || {};
        // Symbol kommt aus UI.itemSymbol: frueher stand hier ein Emoji pro Slot
        // (🧢/👊/👕) und das angelegte Item brachte sein eigenes icon-Feld mit.
        // Damit sah dieselbe Rohrpistole auf der Charakterseite anders aus als
        // im Rucksack. Die ID steht im Ausruestungsobjekt, notfalls wird sie
        // ueber den Namen im Katalog gesucht.
        const slotBild = (slotName, item) => {
            if (!item) return `<div class="opacity-30">${UI.itemSymbol(null, slotName, 'mittel')}</div>`;
            let id = item.id;
            if (!id) {
                const key = Object.keys(Game.items).find(k => Game.items[k].name === item.name);
                id = key || null;
            }
            const typ = (item.props && item.props.type) || item.type || slotName;
            return UI.itemSymbol(id, typ, 'mittel');
        };
        const slotLabels = {
            head: 'KOPF',
            weapon: 'WAFFE',
            body: 'RÜSTUNG',
            arms: 'ARME',
            legs: 'BEINE',
            back: 'RUCKSACK',
            feet: 'STIEFEL'
        };
        const renderSlot = (slotName, item) => {
            const hasItem = !!item;
            const name = hasItem ? (item.props?.name || item.name) : "LEER";
            const col = String(item?.props?.color || '');
            const isLegend = col.includes('yellow') || col.includes('amber');
            const isRare = col.includes('cyan') || col.includes('purple');
            const boxStyle = !hasItem
                ? 'border-green-900/55 bg-black/65 opacity-80'
                : (isLegend
                    ? 'border-yellow-500/90 bg-yellow-950/25 shadow-[0_0_12px_rgba(234,179,8,0.22)]'
                    : (isRare
                        ? 'border-cyan-500/80 bg-cyan-950/25 shadow-[0_0_12px_rgba(34,211,238,0.18)]'
                        : 'border-green-500/85 bg-[#041805]/90 shadow-[0_0_10px_rgba(57,255,20,0.15)]'));
            return `
                <button type="button" data-equip-slot="${slotName}" class="w-full flex flex-col items-center justify-center p-1.5 sm:p-2 border-2 ${boxStyle} rounded min-h-[76px] z-10 relative cursor-pointer hover:border-[#39ff14] hover:bg-green-900/40 transition-all" onclick="UI.openEquipMenu('${slotName}')">
                    <div class="text-[9px] tracking-widest uppercase ${hasItem ? 'text-green-400/85' : 'text-green-800'} mb-0.5 pointer-events-none">${slotLabels[slotName] || slotName}</div>
                    <div class="mb-0.5 pointer-events-none">${slotBild(slotName, item)}</div>
                    <div class="text-[10px] text-center font-bold truncate w-full pointer-events-none ${col || (hasItem ? 'text-[#39ff14]' : 'text-green-800')}">${name}</div>
                </button>
            `;
        };
        
        let actionText = '<span class="ml-2 text-xs uppercase border border-green-700 px-1 rounded text-green-500 opacity-70">Details ▶</span>';
        let highlightClass = "";
        if ((p.statPoints || 0) > 0 || (p.perkPoints || 0) > 0) {
            actionText = '<span class="ml-2 text-xs uppercase border border-yellow-500 bg-yellow-900/40 px-1 rounded text-yellow-400 font-bold animate-pulse">LEVEL UP! ▶</span>';
            highlightClass = "border-yellow-500/50 bg-yellow-900/10 shadow-[0_0_15px_rgba(255,255,0,0.1)]"; 
        }

        container.innerHTML = `
            <div class="flex flex-col items-center gap-3.5 max-w-3xl mx-auto">
                <button type="button" class="text-center w-full border-b-2 border-green-800 pb-2 cursor-pointer hover:bg-green-900/20 transition-all group rounded p-2 relative z-20 bg-[#001100]/70 ${highlightClass}" onclick="UI.handleHeaderClick(event)">
                    <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase pointer-events-none">VAULT-TEC // BEWOHNERDATEN</div>
                    <div class="text-4xl sm:text-5xl font-bold text-[#39ff14] glow-text group-hover:text-yellow-400 transition-colors pointer-events-none leading-none mt-1">${p.playerName}</div>
                    <div class="text-sm text-green-600 group-hover:text-green-300 mt-1.5 pointer-events-none tracking-widest">
                        LVL ${p.lvl} &nbsp;|&nbsp; XP ${p.xp} / ${Game.expToNextLevel(p.lvl)}
                        ${actionText}
                    </div>
                </button>
                <div class="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] gap-3 w-full items-center z-10">
                    <div class="grid grid-cols-2 md:grid-cols-1 gap-2 order-2 md:order-1">
                        ${renderSlot('head', eq.head)}
                        ${renderSlot('weapon', eq.weapon)}
                        ${renderSlot('arms', eq.arms)}
                        ${renderSlot('back', eq.back)}
                    </div>
                    <div class="order-1 md:order-2 flex flex-col items-center justify-center relative border border-green-700/70 bg-[#021003]/90 rounded p-2 shadow-[inset_0_0_24px_rgba(57,255,20,0.12)] mx-auto w-full max-w-[260px]">
                        <div class="w-full flex justify-between items-center text-[9px] font-mono tracking-widest text-green-500/80 mb-1 px-1">
                            <span>BIOMETRIE</span>
                            <span>${Math.round((Number(p.hp || 0) / Math.max(1, Number(p.maxHp || 100))) * 100)}% VITAL</span>
                        </div>
                        <canvas id="char-silhouette-canvas" width="240" height="290" class="block w-[220px] sm:w-[240px] h-auto"></canvas>
                    </div>
                    <div class="grid grid-cols-3 md:grid-cols-1 gap-2 order-3">
                        ${renderSlot('body', eq.body)}
                        ${renderSlot('legs', eq.legs)}
                        ${renderSlot('feet', eq.feet)}
                    </div>
                </div>
                <!-- Datenblock: Beschriftung in Versalien und gedeckt, Wert in
                     Leuchtgruen. Das ist das Pip-Boy-Muster - Vorher standen
                     hier gemischte Groessen ohne System. -->
                <div class="grid grid-cols-2 gap-x-4 gap-y-1 w-full text-base bg-[#001100]/60 p-3 border border-green-800 mt-2 z-10">
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">TP</span><span class="text-[#39ff14] font-bold">${Math.round(p.hp)}/${p.maxHp}</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">DEF</span><span class="text-[#39ff14] font-bold">${(typeof Game.getStat === 'function') ? Game.getStat('DEF') : 0}</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">KRIT</span><span class="text-[#39ff14] font-bold">${p.critChance || 5}%</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">LOAD</span><span class="text-[#39ff14] font-bold">${p.inventory?.length || 0}/${(typeof Game.getMaxSlots === 'function') ? Game.getMaxSlots() : 20}</span></div>
                </div>
                ${(() => {
                    if (!window.EquipLoadouts) return '';
                    const loadouts = window.EquipLoadouts.ensureState(p);
                    return `<div id="char-loadouts" class="w-full bg-[#001100]/70 border border-green-800 p-2.5 text-xs space-y-1.5 z-10">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-cyan-300 font-bold tracking-widest uppercase">⚡ AUSRÜSTUNGS-LOADOUTS</span>
                            <span class="text-[10px] text-green-600 font-mono">Aktuelle Ausrüstung speichern &amp; per Tipp wechseln</span>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${[1, 2].map(num => {
                                const entry = loadouts[num];
                                const hasSaved = Boolean(entry && entry.slots);
                                const summary = window.EquipLoadouts.getSummary(num, p);
                                return `<div class="border ${hasSaved ? 'border-cyan-800/80 bg-black/60' : 'border-green-900 bg-black/50'} p-2 flex flex-col gap-1.5">
                                    <div class="flex justify-between items-center gap-2">
                                        <span class="font-bold text-[#39ff14] shrink-0">${entry.name}</span>
                                        <span class="text-[11px] ${hasSaved ? 'text-green-300' : 'text-green-700 italic'} font-mono truncate">${summary}</span>
                                    </div>
                                    <div class="flex gap-1.5">
                                        <button type="button" onclick="window.EquipLoadouts.save(${num}); if(UI.renderStats) UI.renderStats('stats');" class="action-button flex-1 text-[11px] py-1 border-green-700 text-green-300 font-bold">SPEICHERN</button>
                                        <button type="button" onclick="window.EquipLoadouts.apply(${num});" ${hasSaved ? '' : 'disabled'} class="action-button flex-1 text-[11px] py-1 ${hasSaved ? 'border-cyan-400 text-cyan-200 font-bold bg-cyan-950/30' : 'border-green-900 text-green-800 opacity-50 cursor-not-allowed'}">LADEN</button>
                                        ${hasSaved ? `<button type="button" onclick="window.EquipLoadouts.clear(${num});" title="Loadout leeren" aria-label="Loadout ${num} leeren" class="action-button px-2 text-[11px] py-1 border-red-800/80 text-red-400">✕</button>` : ''}
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>`;
                })()}
                ${(() => {
                    const sets = (window.ArmorSets && typeof window.ArmorSets.getActiveSets === 'function') ? window.ArmorSets.getActiveSets(p) : [];
                    const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') ? window.CompanionSystem.getActive(p) : null;
                    const weather = (window.WorldWeather && typeof window.WorldWeather.getStatus === 'function') ? window.WorldWeather.getStatus(p) : null;
                    const blocks = [];
                    if (sets.length > 0) {
                        blocks.push(`<div class="w-full bg-[#001100]/70 border border-cyan-700/80 p-2.5 text-xs space-y-1">
                            <div class="text-cyan-300 font-bold tracking-widest uppercase">★ RÜSTUNGS-SET-BONI</div>
                            ${sets.map(s => `<div class="flex justify-between gap-2"><span class="text-yellow-300 font-bold">${s.name} (${s.count}/${s.total})</span><span class="text-[#39ff14] font-mono">${s.desc}</span></div>`).join('')}
                        </div>`);
                    }
                    if (window.CompanionSystem) {
                        const unlockedComps = window.CompanionSystem.getUnlocked(p);
                        const loy = comp ? window.CompanionSystem.getLoyaltyInfo(comp.id, p) : null;
                        blocks.push(`<div class="w-full bg-[#001100]/70 border border-green-800 p-2.5 text-xs flex justify-between items-center gap-2">
                            <div><span class="text-green-600 uppercase tracking-wider">BEGLEITER: </span><span class="text-cyan-300 font-bold">${comp ? `${comp.icon} ${comp.name} (Stufe ${loy.level})` : (unlockedComps.length > 0 ? 'Keiner aktiv' : 'Noch keiner (Rusty Springs → Begleiter)')}</span></div>
                            <span class="text-[11px] text-green-400 font-mono">${comp ? `+${window.CompanionSystem.getSlotBonus(p)} Slots` : (unlockedComps.length > 0 ? `${unlockedComps.length} bereit` : 'Ab Lvl 2')}</span>
                        </div>`);
                    }
                    if (weather) {
                        blocks.push(`<div class="w-full bg-[#001100]/70 border border-green-900 p-2 text-xs flex justify-between items-center">
                            <span class="text-green-600 uppercase tracking-wider">UMGEBUNG: <span class="text-[#39ff14] font-bold">${weather.isNight ? '🌙 NACHT' : '☀️ TAG'} (${weather.timeText})</span></span>
                            <span class="${weather.color} font-bold">${weather.icon} ${weather.label}</span>
                        </div>`);
                    }
                    const chronSummary = (window.WastelandChronicle && typeof window.WastelandChronicle.getSummary === 'function')
                        ? window.WastelandChronicle.getSummary(p)
                        : null;
                    const kills = Number(p.kills || 0);
                    const badges = chronSummary ? chronSummary.badges : [];
                    const badgesUnlocked = chronSummary ? chronSummary.badgesUnlocked : badges.filter(b => b.ok).length;
                    const seal = chronSummary ? chronSummary.seal : { label: '☢️ ÖDLAND', cls: 'border-green-700 text-[#39ff14]' };
                    const modeBadge = chronSummary && chronSummary.hardcoreBadge ? chronSummary.hardcoreBadge : null;
                    blocks.push(`<div id="char-milestones" class="w-full bg-[#001100]/70 border border-green-900 p-2.5 text-xs">
                        <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
                            <span class="text-yellow-400 font-bold tracking-widest uppercase">★ ÖDLAND-ABZEICHEN (${badgesUnlocked}/${badges.length})</span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                ${modeBadge && modeBadge.active ? `<span id="char-hardcore-mode-badge" title="${modeBadge.hint}" class="px-2 py-0.5 border text-[10px] font-mono font-bold ${modeBadge.cls}">${modeBadge.label}</span>` : ''}
                                <span id="char-hardcore-seal" class="px-2 py-0.5 border text-[10px] font-mono font-bold ${seal.cls}">${seal.label}</span>
                                <button id="btn-badges-guide" type="button" onclick="UI.showBadgesGuide()" class="px-2 py-0.5 border border-yellow-600/80 text-yellow-300 hover:bg-yellow-950/40 text-[10px] font-mono font-bold">❓ ERKLÄRUNG</button>
                            </div>
                        </div>
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                            ${badges.map(b => `<button type="button" data-badge-id="${b.id}" onclick="UI.showBadgesGuide('${b.id}')" class="text-left px-2 py-1.5 border transition-colors ${b.ok ? 'border-[#39ff14] text-[#39ff14] bg-green-950/40 font-bold' : 'border-green-900/60 text-green-400/80 bg-black/40 hover:border-green-600'}">
                                <div class="flex items-center justify-between gap-1 text-[11px] leading-tight">
                                    <span class="truncate">${b.ok ? '✔' : '○'} ${b.label}</span>
                                    ${b.progressText ? `<span class="text-[10px] font-mono shrink-0 ${b.ok ? 'text-yellow-300' : 'text-green-600'}">${b.progressText}</span>` : ''}
                                </div>
                                <div class="text-[10px] font-mono truncate mt-0.5 ${b.ok ? 'text-green-200/90' : 'text-green-600'}">${b.hint}</div>
                            </button>`).join('')}
                        </div>
                    </div>`);
                    const exploredCount = chronSummary ? chronSummary.exploredCount : (p.explored ? Object.keys(p.explored).length : 0);
                    const vatsCrits = chronSummary ? chronSummary.vatsCrits : Number((p.statsLog && p.statsLog.vatsCrits) || 0);
                    const scrapped = chronSummary ? chronSummary.scrapped : Number((p.statsLog && p.statsLog.scrapped) || 0);
                    const bossesKilled = chronSummary ? chronSummary.bossesKilled : Number((p.statsLog && p.statsLog.bossesKilled) || 0);
                    const dungeonsCleared = chronSummary ? chronSummary.dungeonsCleared : Number((p.statsLog && p.statsLog.dungeonsCleared) || 0);
                    const doorsUnlocked = Number((p.statsLog && p.statsLog.doorsUnlocked) || 0);
                    const chronicleList = chronSummary ? chronSummary.chronicle : [];
                    blocks.push(`<div id="char-survival-stats" class="w-full bg-[#001100]/70 border border-green-900 p-2.5 text-xs space-y-2">
                        <div class="flex justify-between items-center gap-2">
                            <span class="text-green-400 font-bold tracking-widest uppercase">📊 ÖDLAND-CHRONIK &amp; STATISTIK</span>
                            <button type="button" onclick="UI.showHighscoreBoard()" class="px-2 py-0.5 border border-yellow-600/80 text-yellow-300 hover:bg-yellow-950/40 text-[10px] font-mono">🏆 VAULT LEGENDS</button>
                        </div>
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">SEKTOREN:</span><span class="text-[#39ff14] font-bold">${exploredCount}/100</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">GEGNER:</span><span class="text-[#39ff14] font-bold">${kills}</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">BOSSE:</span><span class="text-red-400 font-bold">${bossesKilled}</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">DUNGEONS:</span><span class="text-amber-300 font-bold">${dungeonsCleared}</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">TÜREN:</span><span class="text-yellow-300 font-bold">${doorsUnlocked}</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">KRITS:</span><span class="text-yellow-300 font-bold">${vatsCrits}</span></div>
                            <div class="flex justify-between border-b border-green-900/50 pb-0.5"><span class="text-green-600">ZERLEGT:</span><span class="text-cyan-300 font-bold">${scrapped}</span></div>
                        </div>
                        <div id="char-chronicle" class="pt-1 border-t border-green-900/40 text-[11px] font-mono space-y-0.5">
                            ${chronicleList.length > 0
                                ? chronicleList.slice(0, 5).map(ev => `<div class="text-green-300/90 truncate">${ev.icon || '📜'} <span class="text-green-600">[Lvl ${ev.lvl || 1}]</span> ${(ev.text || '').replace(/[<>&]/g, '')}</div>`).join('')
                                : '<div class="text-green-700 italic">Noch keine besonderen Chronik-Meilensteine erfasst.</div>'}
                        </div>
                    </div>`);
                    return blocks.join('');
                })()}
            </div>
        `;
    },

    showBadgesGuide: function(focusBadgeId = null) {
        if (!Game || !Game.state || !window.WastelandChronicle) return;
        const summary = window.WastelandChronicle.getSummary(Game.state);
        const badges = summary.badges || [];
        const seal = summary.seal || { id: 'SURVIVOR', label: '☢️ ÖDLAND' };

        if (Game.state) Game.state.inDialog = true;
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (typeof this._trapEscKey === 'function') this._trapEscKey();

        const box = document.createElement('div');
        box.id = 'badges-guide-modal';
        box.className = 'pip-modal-box max-w-lg w-full max-h-[85vh] flex flex-col gap-2.5 pointer-events-auto mx-2';
        box.onclick = (e) => e.stopPropagation();

        const badgeRows = badges.map(b => {
            const focused = focusBadgeId && b.id === focusBadgeId;
            return `<div class="border p-2 flex flex-col gap-0.5 ${focused ? 'border-yellow-400 bg-yellow-950/30 shadow-[0_0_10px_rgba(250,204,21,0.3)]' : (b.ok ? 'border-[#39ff14]/80 bg-green-950/30' : 'border-green-900/70 bg-black/55')}">
                <div class="flex items-center justify-between gap-2 text-xs font-bold">
                    <span class="${b.ok ? 'text-[#39ff14]' : 'text-green-300'}">${b.ok ? '✔' : '○'} ${b.label}</span>
                    <span class="font-mono text-[11px] ${b.ok ? 'text-yellow-300' : 'text-green-500'}">${b.progressText || (b.ok ? 'ERHALTEN' : 'OFFEN')}</span>
                </div>
                <div class="text-[11px] font-mono text-green-200/90 leading-snug">${b.howTo || b.hint}</div>
            </div>`;
        }).join('');

        box.innerHTML = `
            <div class="flex items-center justify-between border-b border-green-800 pb-2">
                <div>
                    <div class="text-[10px] tracking-[0.25em] text-yellow-500 uppercase">Chronik &amp; Meilensteine</div>
                    <h2 class="text-xl font-bold text-[#39ff14] tracking-wider leading-none">★ ÖDLAND-ABZEICHEN (${summary.badgesUnlocked}/${summary.badgesTotal})</h2>
                </div>
                <button type="button" onclick="UI.leaveDialog()" class="action-button pip-header-btn border-red-700 text-red-400" aria-label="Abzeichen-Hilfe schließen">✕</button>
            </div>
            <div class="border border-cyan-800/80 bg-cyan-950/20 p-2 text-[11px] font-mono space-y-1">
                <div class="text-cyan-300 font-bold uppercase tracking-wider">RANG-SIEGEL (AKTUELL: ${seal.label})</div>
                <div class="text-green-300">• <span class="text-[#39ff14] font-bold">☢️ ÖDLAND</span>: Startrang für alle Ödländer.</div>
                <div class="text-green-300">• <span class="text-cyan-300 font-bold">🛡️ VETERAN</span>: Erreiche Level 5+ und besiege 15+ Gegner.</div>
                <div class="text-green-300">• <span class="text-yellow-300 font-bold">🏆 LEGENDE</span>: Erreiche Level 10+ mit 3+ Bossen, 1+ Apex-Weltboss oder Endgame-Quest.</div>
            </div>
            <div class="flex-1 overflow-y-auto custom-scroll flex flex-col gap-1.5 pr-1 min-h-0">
                ${badgeRows}
            </div>
            <button type="button" onclick="UI.leaveDialog()" class="action-button w-full border-[#39ff14] text-[#39ff14] py-1.5 text-sm font-bold shrink-0">SCHLIESSEN (ESC)</button>
        `;
        overlay.appendChild(box);
    },

    renderSpecialStats: function(container) {
        const stats = Game.state.stats || { STR:5, PER:5, END:5, CHA:5, INT:5, AGI:5, LUC:5 };
        const points = Game.state.statPoints || 0;
        const labels = window.GameData.statLabels || { STR: "STÄRKE", PER: "WAHRNEHMUNG", END: "AUSDAUER", CHA: "CHARISMA", INT: "INTELLIGENZ", AGI: "BEWEGLICHKEIT", LUC: "GLÜCK" };
        let html = `<div class="text-center mb-6 border border-green-800 bg-[#001100]/60 py-3">
            <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase mb-1">Verfügbare Punkte</div>
            <div class="text-5xl font-bold leading-none ${points > 0 ? 'text-yellow-400' : 'text-green-900'}">${points}</div>
        </div><div class="space-y-2">`;
        for (let key in labels) {
            const val = stats[key] || 1;
            const cost = (val >= 10) ? 2 : 1;
            const canAfford = points >= cost;
            const isMaxed = val >= 20;
            let btnHtml = '';
            if (!isMaxed && canAfford) {
                 btnHtml = `<button onclick="Game.upgradeStat('${key}', event)" class="w-10 h-10 bg-green-900 text-green-400 border border-green-500 font-bold text-xl rounded hover:bg-green-500 hover:text-black">+</button>`;
            } else if (!isMaxed && !canAfford && points > 0) {
                 btnHtml = `<div class="w-10 h-10 flex items-center justify-center border border-red-900 text-red-700 font-bold bg-black opacity-50 cursor-not-allowed" title="Benötigt ${cost} Punkte">+</div>`;
            }
            // Wert in Leuchtgruen statt weiss: weiss kommt im Entwurf nicht vor
            // (Rueckmeldung: "aktuell falsche Schrift und weiss?").
            html += `<div class="flex items-center justify-between bg-[#001100]/60 px-3 py-2 border border-green-800">
                <div class="flex items-baseline gap-2 min-w-0">
                    <span class="text-3xl font-bold text-[#39ff14] leading-none">${key}</span>
                    <span class="text-sm text-green-700 tracking-widest uppercase truncate">${labels[key]}</span>
                </div>
                <div class="flex items-center gap-4"><span class="text-3xl font-bold text-[#39ff14] leading-none">${val}</span>${btnHtml}</div>
            </div>`;
        }
        container.innerHTML = html + '</div>';
    },

    renderPerksList: function(container) {
        const perks = window.GameData.perks || [];
        const myPerks = Game.state.perks || {};
        const points = Game.state.perkPoints || 0;
        let html = `<div class="text-center mb-4 border border-green-800 bg-[#020d02] py-3"><div class="text-[10px] tracking-[0.3em] text-green-600 uppercase mb-1">Perk-Punkte</div><div class="text-5xl font-bold leading-none ${points > 0 ? 'text-yellow-400' : 'text-green-900'}">${points}</div></div><div class="space-y-2">`;
        perks.forEach(p => {
            const cur = myPerks[p.id] || 0;
            const maxLvl = p.max || 5;
            const canBuy = points > 0 && cur < maxLvl && Game.state.lvl >= (p.minLvl || 1);
            html += `<div class="p-3 border ${cur > 0 ? 'border-green-600 bg-[#020d02]' : 'border-green-900/50 bg-[#010701]'}">
                <div class="flex justify-between items-start gap-2">
                    <div>
                        <div class="font-bold text-yellow-400 text-lg">${p.icon || ''} ${p.name}</div>
                        <div class="text-xs text-green-500">Rang: ${cur}/${maxLvl}</div>
                    </div>
                    <button type="button" class="action-button px-3 py-1 text-xs font-bold ${canBuy ? 'border-yellow-500 text-yellow-400' : 'border-green-900 text-green-800'}" style="min-height: 2rem; margin: 0;" ${canBuy ? `onclick="Game.choosePerk('${p.id}')"` : 'disabled'}>
                        ${cur >= maxLvl ? 'MAX' : 'LERNEN'}
                    </button>
                </div>
                <div class="text-xs text-green-300/80 mt-1">${p.desc}</div>
            </div>`;
        });
        container.innerHTML = html + '</div>';
    },

    drawVaultBoy: function(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const st = (typeof Game !== 'undefined' && Game.state) ? Game.state : {};
        const eq = st.equip || {};
        const cx = w / 2;
        const cy = h / 2 - 4;
        const hpRatio = Math.max(0, Math.min(1, Number(st.hp ?? 100) / Math.max(1, Number(st.maxHp ?? 100))));
        const radRatio = Math.max(0, Math.min(1, Number(st.rads || 0) / Math.max(1, Number(st.maxHp ?? 100))));

        ctx.save();
        const safeStrokeRect = (x, y, rw, rh) => {
            if (typeof ctx.strokeRect === 'function') ctx.strokeRect(x, y, rw, rh);
            else { ctx.beginPath(); ctx.rect(x, y, rw, rh); ctx.stroke(); }
        };

        // Hologramm-Hintergrund: feine Radar-Linien, Kalibrierungs-Ecken & Scan-Ring
        const bgGrad = typeof ctx.createRadialGradient === 'function'
            ? ctx.createRadialGradient(cx, cy, 12, cx, cy, 126)
            : null;
        if (bgGrad) {
            bgGrad.addColorStop(0, 'rgba(57, 255, 20, 0.16)');
            bgGrad.addColorStop(0.65, 'rgba(10, 48, 12, 0.08)');
            bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);
        }

        ctx.strokeStyle = 'rgba(57, 255, 20, 0.12)';
        ctx.lineWidth = 1;
        for (let y = 12; y < h; y += 14) {
            ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(w - 8, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.28)';
        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(cx, cy - 6, 94, 0, Math.PI * 2); ctx.stroke();
        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);

        // Boden-Podest (Hologramm-Projektorscheibe)
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.55)';
        ctx.fillStyle = 'rgba(57, 255, 20, 0.1)';
        ctx.beginPath();
        if (typeof ctx.ellipse === 'function') {
            ctx.ellipse(cx, cy + 106, 62, 13, 0, 0, Math.PI * 2);
        } else {
            ctx.save();
            ctx.translate(cx, cy + 106);
            if (typeof ctx.scale === 'function') ctx.scale(1, 0.22);
            ctx.arc(0, 0, 62, 0, Math.PI * 2);
            ctx.restore();
        }
        ctx.fill();
        ctx.stroke();

        // EKG-Vitalkurve im unteren Bereich
        ctx.strokeStyle = hpRatio > 0.35 ? 'rgba(57, 255, 20, 0.55)' : 'rgba(239, 68, 68, 0.75)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(10, cy + 126);
        ctx.lineTo(cx - 48, cy + 126);
        ctx.lineTo(cx - 38, cy + 114);
        ctx.lineTo(cx - 30, cy + 134);
        ctx.lineTo(cx - 20, cy + 106);
        ctx.lineTo(cx - 10, cy + 136);
        ctx.lineTo(cx, cy + 126);
        ctx.lineTo(w - 10, cy + 126);
        ctx.stroke();

        const armorGlow = radRatio > 0.25 ? '#eab308' : '#39ff14';
        ctx.strokeStyle = '#39ff14';
        ctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
        ctx.lineWidth = 2.1;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(57, 255, 20, 0.45)';
        ctx.shadowBlur = 8;

        const isHeavy = Boolean(eq.body && (eq.body.id === 'power_armor' || eq.body.id === 'combat_armor' || eq.body.id === 'metal_armor'));
        const hasBody = Boolean(eq.body && eq.body.id);

        // 1. Rucksack / Versorgungs-Pack hinter dem Oberkörper
        if (eq.back && eq.back.id) {
            ctx.save();
            ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
            ctx.strokeStyle = '#22d3ee';
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') ctx.roundRect(cx - 42, cy - 40, 22, 62, 5);
            else ctx.rect(cx - 42, cy - 40, 22, 62);
            ctx.fill();
            ctx.stroke();
            // Antenne / Riemen
            ctx.beginPath();
            ctx.moveTo(cx - 34, cy - 40); ctx.lineTo(cx - 34, cy - 64);
            ctx.stroke();
            ctx.restore();
        }

        // 2. Beine & Hüftgurt (anatomische Kontur statt dünne Linien)
        const drawLeg = (side) => {
            const sx = side < 0 ? -1 : 1;
            ctx.fillStyle = hasBody ? 'rgba(57, 255, 20, 0.18)' : 'rgba(57, 255, 20, 0.11)';
            ctx.beginPath();
            ctx.moveTo(cx + sx * 4, cy + 28);
            ctx.lineTo(cx + sx * 21, cy + 28);
            ctx.lineTo(cx + sx * 25, cy + 62);
            ctx.lineTo(cx + sx * 22, cy + 92);
            ctx.lineTo(cx + sx * 9, cy + 92);
            ctx.lineTo(cx + sx * 6, cy + 56);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Kniepanzer
            ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
            ctx.fillRect(cx + sx * 12 - 5, cy + 56, 10, 9);
        };
        drawLeg(-1);
        drawLeg(1);

        // Stiefel / Schuhe
        const hasBoots = Boolean(eq.feet && eq.feet.id);
        ctx.fillStyle = hasBoots ? 'rgba(250, 204, 21, 0.3)' : 'rgba(57, 255, 20, 0.25)';
        ctx.strokeStyle = hasBoots ? '#facc15' : '#39ff14';
        ctx.beginPath();
        ctx.moveTo(cx - 24, cy + 92); ctx.lineTo(cx - 8, cy + 92); ctx.lineTo(cx - 8, cy + 103); ctx.lineTo(cx - 31, cy + 103); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 8, cy + 92); ctx.lineTo(cx + 24, cy + 92); ctx.lineTo(cx + 31, cy + 103); ctx.lineTo(cx + 8, cy + 103); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#39ff14';

        // 3. Taktischer Torso & Schulterpanzer
        const shW = isHeavy ? 32 : (hasBody ? 27 : 24);
        ctx.fillStyle = isHeavy ? 'rgba(57, 255, 20, 0.24)' : 'rgba(57, 255, 20, 0.14)';
        ctx.beginPath();
        ctx.moveTo(cx - shW, cy - 36);
        ctx.lineTo(cx - 12, cy - 42);
        ctx.lineTo(cx + 12, cy - 42);
        ctx.lineTo(cx + shW, cy - 36);
        ctx.lineTo(cx + 22, cy + 28);
        ctx.lineTo(cx - 22, cy + 28);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Brustpanzer-Details, Vault-Gürtel & Reaktorlinie
        ctx.beginPath();
        ctx.moveTo(cx - 18, cy - 22); ctx.lineTo(cx + 18, cy - 22);
        ctx.moveTo(cx, cy - 40); ctx.lineTo(cx, cy + 18);
        ctx.stroke();
        // Taktischer Gürtel mit Taschen
        ctx.fillStyle = '#062006';
        ctx.fillRect(cx - 23, cy + 18, 46, 9);
        safeStrokeRect(cx - 23, cy + 18, 46, 9);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(cx - 5, cy + 19, 10, 7);

        if (isHeavy) {
            ctx.fillStyle = 'rgba(57, 255, 20, 0.25)';
            ctx.beginPath();
            ctx.arc(cx - 32, cy - 32, 11, Math.PI * 0.9, Math.PI * 2.1);
            ctx.fill(); ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + 32, cy - 32, 11, Math.PI * 0.9, Math.PI * 2.1);
            ctx.fill(); ctx.stroke();
        }

        // 4. Linker Arm (mit leuchtendem Pip-Boy 3003!) & Rechter Arm (mit Waffe)
        ctx.fillStyle = eq.arms && eq.arms.id ? 'rgba(57, 255, 20, 0.25)' : 'rgba(57, 255, 20, 0.13)';
        // Linker Arm (angewinkelt zur Konsole)
        ctx.beginPath();
        ctx.moveTo(cx - shW, cy - 32);
        ctx.lineTo(cx - 46, cy - 8);
        ctx.lineTo(cx - 36, cy + 16);
        ctx.lineTo(cx - 24, cy + 10);
        ctx.lineTo(cx - 34, cy - 8);
        ctx.lineTo(cx - 22, cy - 22);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Leuchtender Pip-Boy am linken Unterarm
        ctx.save();
        ctx.fillStyle = '#031503';
        ctx.strokeStyle = '#facc15';
        ctx.fillRect(cx - 48, cy - 4, 15, 11);
        safeStrokeRect(cx - 48, cy - 4, 15, 11);
        ctx.fillStyle = '#39ff14';
        ctx.fillRect(cx - 45, cy - 1, 7, 5);
        ctx.restore();

        // Rechter Arm (Kampfhaltung)
        ctx.beginPath();
        ctx.moveTo(cx + shW, cy - 32);
        ctx.lineTo(cx + 48, cy - 12);
        ctx.lineTo(cx + 56, cy - 34);
        ctx.lineTo(cx + 46, cy - 38);
        ctx.lineTo(cx + 39, cy - 19);
        ctx.lineTo(cx + 22, cy - 22);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // 5. Detaillierte Waffe in der rechten Hand
        if (eq.weapon && eq.weapon.id && eq.weapon.id !== 'fists') {
            ctx.save();
            ctx.strokeStyle = '#facc15';
            ctx.fillStyle = 'rgba(250, 204, 21, 0.3)';
            ctx.shadowColor = '#facc15';
            ctx.lineWidth = 2.2;
            const wId = String(eq.weapon.id);
            if (wId.includes('rifle') || wId.includes('shotgun') || wId.includes('plasma') || wId.includes('laser') || wId.includes('minigun') || wId.includes('gauss')) {
                ctx.fillRect(cx + 42, cy - 42, 34, 8);
                safeStrokeRect(cx + 42, cy - 42, 34, 8);
                ctx.beginPath(); ctx.moveTo(cx + 76, cy - 38); ctx.lineTo(cx + 92, cy - 38); ctx.stroke();
                ctx.fillStyle = '#22d3ee';
                if (wId.includes('plasma') || wId.includes('laser') || wId.includes('gauss')) {
                    ctx.fillRect(cx + 56, cy - 40, 10, 4);
                }
            } else if (wId.includes('blade') || wId.includes('sword') || wId.includes('bat') || wId.includes('hammer') || wId.includes('knife') || wId.includes('sledge')) {
                ctx.beginPath();
                ctx.moveTo(cx + 52, cy - 35);
                ctx.lineTo(cx + 76, cy - 72);
                ctx.lineWidth = 4;
                ctx.stroke();
            } else {
                // Pistole
                ctx.fillRect(cx + 49, cy - 44, 20, 7);
                safeStrokeRect(cx + 49, cy - 44, 20, 7);
                ctx.fillRect(cx + 49, cy - 37, 6, 8);
            }
            ctx.restore();
        }

        // 6. Hals & Kopf + Helm/Gasmaske/Vault-Frisur
        ctx.fillStyle = 'rgba(57, 255, 20, 0.14)';
        ctx.fillRect(cx - 7, cy - 48, 14, 8);
        ctx.beginPath();
        ctx.arc(cx, cy - 72, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (eq.head && eq.head.id) {
            if (eq.head.id === 'gas_mask') {
                // Taktische Gasmaske mit 2 Okularen + Filterpatrone
                ctx.fillStyle = '#041a04';
                ctx.beginPath(); ctx.arc(cx - 8, cy - 74, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(cx + 8, cy - 74, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = 'rgba(34, 211, 238, 0.45)';
                ctx.beginPath(); ctx.arc(cx - 8, cy - 74, 4, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(cx + 8, cy - 74, 4, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#39ff14';
                ctx.beginPath(); ctx.arc(cx, cy - 58, 7, 0, Math.PI * 2); ctx.stroke();
            } else {
                // Kampf- / Power-Helm mit leuchtendem Visier
                ctx.strokeStyle = armorGlow;
                ctx.fillStyle = 'rgba(57, 255, 20, 0.22)';
                ctx.beginPath();
                ctx.arc(cx, cy - 74, 26, Math.PI * 0.98, Math.PI * 2.02);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
                ctx.fillRect(cx - 15, cy - 77, 30, 8);
                safeStrokeRect(cx - 15, cy - 77, 30, 8);
            }
        } else {
            // Klassische Vault-Bewohner-Frisur & Gesicht
            ctx.fillStyle = 'rgba(57, 255, 20, 0.35)';
            ctx.beginPath();
            ctx.moveTo(cx - 21, cy - 78);
            if (typeof ctx.quadraticCurveTo === 'function') {
                ctx.quadraticCurveTo(cx - 10, cy - 103, cx + 14, cy - 92);
                ctx.quadraticCurveTo(cx + 24, cy - 86, cx + 21, cy - 74);
            } else {
                ctx.lineTo(cx - 10, cy - 98);
                ctx.lineTo(cx + 14, cy - 92);
                ctx.lineTo(cx + 21, cy - 74);
            }
            ctx.lineTo(cx + 12, cy - 82);
            ctx.lineTo(cx - 12, cy - 82);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#39ff14';
            ctx.beginPath(); ctx.arc(cx - 8, cy - 73, 2.2, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(cx + 8, cy - 73, 2.2, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(cx, cy - 66, 9, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
        }

        // 7. Aktiver Begleiter als Mini-Hologramm neben dem Bewohner
        const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function')
            ? window.CompanionSystem.getActive(Game.state) : null;
        if (comp) {
            ctx.save();
            ctx.strokeStyle = '#22d3ee';
            ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
            ctx.shadowColor = '#22d3ee';
            ctx.font = 'bold 11px VT323, monospace';
            ctx.textAlign = 'center';
            ctx.beginPath(); ctx.arc(cx - 72, cy + 70, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#67e8f9';
            ctx.fillText(comp.icon || '★', cx - 72, cy + 74);
            ctx.fillText(comp.id.toUpperCase(), cx - 72, cy + 96);
            ctx.restore();
        }
        ctx.restore();
    },

    syncCharCoopRecoveryBanner: function(saves) {
        if (typeof document === 'undefined') return;
        const banner = document.getElementById('char-coop-recovery-banner');
        const textEl = document.getElementById('char-coop-recovery-text');
        const btn = document.getElementById('btn-char-coop-recover');
        const isBlocked = Boolean(
            (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) ||
            (window.CoopSaveGuard && window.CoopSaveGuard.isLocked())
        );
        if (!isBlocked) {
            if (banner) banner.classList.add('hidden');
            return;
        }
        if (banner) banner.classList.remove('hidden');
        if (textEl) {
            textEl.textContent = 'Unterbrochene Koop-Gastsitzung erkannt — prüfe Speicherstand …';
        }
        if (btn) {
            btn.disabled = true;
            btn.onclick = async () => {
                if (!window.CoopSession || typeof window.CoopSession.forceClearCharSelectLock !== 'function') return;
                btn.disabled = true;
                if (textEl) textEl.textContent = 'Löse Gast-Sperre …';
                try {
                    await window.CoopSession.forceClearCharSelectLock();
                    if (banner) banner.classList.add('hidden');
                    if (this.els?.loginStatus) this.els.loginStatus.textContent = '';
                } catch (err) {
                    btn.disabled = false;
                    if (textEl) textEl.textContent = (err && err.message) || 'Sperre konnte nicht gelöst werden.';
                }
            };
        }
        if (window.CoopSession && typeof window.CoopSession.recoverFromCharSelect === 'function' && !this._charRecoveryBusy) {
            this._charRecoveryBusy = true;
            window.CoopSession.recoverFromCharSelect(saves).then(res => {
                this._charRecoveryBusy = false;
                if (!res || res.status === 'clean' || res.status === 'recovered') {
                    if (banner) banner.classList.add('hidden');
                    if (this.els?.loginStatus) this.els.loginStatus.textContent = '';
                    if (res && Number.isInteger(res.slot) && res.updatedSave && this.currentSaves) {
                        this.currentSaves[res.slot] = res.updatedSave;
                        if (this.charSelectMode) this.renderCharacterSelection(this.currentSaves);
                    }
                } else {
                    if (banner) banner.classList.remove('hidden');
                    if (btn) btn.disabled = false;
                    if (textEl) {
                        textEl.textContent = res.reason || 'Automatische Wiederherstellung nicht möglich. Tippe auf den Button, um die Gast-Sperre manuell zu lösen.';
                    }
                }
            }).catch(err => {
                this._charRecoveryBusy = false;
                if (banner) banner.classList.remove('hidden');
                if (btn) btn.disabled = false;
                if (textEl) textEl.textContent = (err && err.message) || 'Wiederherstellung fehlgeschlagen. Nutze den Button zum Entsperren.';
            });
        } else if (btn) {
            btn.disabled = false;
        }
    },

    renderCharacterSelection: function(saves) {
        this.charSelectMode = true; this.currentSaves = saves;
        if(this.els?.loginScreen) this.els.loginScreen.style.display = 'none';
        // Hier ist noch niemand im Spiel - der AFK-Schutz darf nicht laufen,
        // sonst loggt er waehrend der Charakterwahl aus.
        if (typeof UI !== 'undefined' && UI.stoppeAfkSchutz) UI.stoppeAfkSchutz();
        if(this.els?.charSelectScreen) this.els.charSelectScreen.style.display = 'flex';
        if(this.els?.charSlotsList) this.els.charSlotsList.innerHTML = '';
        if(typeof this.syncCharCoopRecoveryBanner === 'function') this.syncCharCoopRecoveryBanner(saves);
        
        if (!this.deleteSaveSlot) {
            this.deleteSaveSlot = async function(index) {
                if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
                if (typeof Network !== 'undefined' && Network.active && Network.myId) {
                    try { await Network.deleteSlot(index); }
                    catch (e) { this.els.loginStatus.textContent = 'LÖSCHEN FEHLGESCHLAGEN: ' + e.message; return; }
                } else if (typeof Game.deleteSave === 'function') Game.deleteSave(index);
                else {
                    localStorage.removeItem('save_' + index);
                    localStorage.removeItem('slot_' + index);
                    localStorage.removeItem('wasteland_save_' + index);
                    localStorage.removeItem('vault_save_' + index);
                }
                window.location.reload(); 
            };
        }

        for (let i = 0; i < 5; i++) {
            const slot = document.createElement('div');
            slot.className = "char-slot border-2 border-green-800 bg-[#020d02] p-3 relative";
            const save = saves[i];
            
            if (save) {
                const isDead = (save.hp !== undefined && save.hp <= 0) || save.isGameOver === true;
                
                if (isDead) {
                    slot.className = "char-slot border-2 border-red-800 bg-[#120404] p-3 relative";
                    slot.innerHTML = `
                        <div class="flex justify-between items-center w-full gap-2">
                            <div class="flex flex-col z-10 min-w-0">
                                <span class="text-xl text-red-400 font-bold truncate">☠️ ${save.playerName}${save.hardcoreMode ? ' <span class="text-xs text-amber-300 font-mono">[💀 HART]</span>' : ''}</span>
                                <span class="text-xs text-red-300/80 font-mono">VERSTORBEN (Level ${save.lvl})</span>
                            </div>
                            <button type="button" onclick="event.stopPropagation(); UI.deleteSaveSlot(${i})" class="action-button border-red-500 text-red-400 font-bold px-3 text-sm shrink-0" style="min-height: 2.2rem;">
                                LÖSCHEN
                            </button>
                        </div>
                    `;
                } else {
                    slot.className += " cursor-pointer hover:border-[#39ff14] flex justify-between items-center group gap-2";
                    slot.innerHTML = `
                        <div class="flex flex-col z-10 min-w-0">
                            <span class="text-xl text-yellow-400 font-bold truncate">👤 ${save.playerName}${save.hardcoreMode ? ' <span class="text-xs text-amber-300 font-mono">[💀 HART]</span>' : ''}</span>
                            <span class="text-xs text-green-400 font-mono">Level ${save.lvl}${save.hardcoreMode ? ' · +25% XP' : ''}</span>
                        </div>
                        <button type="button" class="action-button px-3 text-sm font-bold shrink-0" style="min-height: 2.2rem;">START ▶</button>
                    `;
                    slot.onclick = () => { if(typeof this.selectSlot === 'function') this.selectSlot(i); };
                }
            } else {
                slot.className += " cursor-pointer hover:border-[#39ff14] flex justify-center items-center group py-4";
                slot.innerHTML = `<div class="text-green-600 font-bold group-hover:text-yellow-400">+ NEUEN CHARAKTER</div>`;
                slot.onclick = () => { if(typeof this.selectSlot === 'function') this.selectSlot(i); };
            }
            if(this.els.charSlotsList) this.els.charSlotsList.appendChild(slot);
        }
        
        if(typeof this.selectSlot === 'function') {
            if (saves[0] && ((saves[0].hp !== undefined && saves[0].hp <= 0) || saves[0].isGameOver)) {
                // Do nothing
            } else {
                this.selectSlot(0);
            }
        }
    },

    renderSpawnList: function(players) {
        if(!this.els.spawnList) return;
        this.els.spawnList.innerHTML = '';
        for(let pid in players) {
            const p = players[pid];
            const btn = document.createElement('button');
            btn.className = "action-button w-full mb-2 text-left text-xs border-green-800 text-green-400 p-2";
            btn.innerHTML = `SIGNAL: ${p.name}`;
            btn.onclick = () => { if(this.els.spawnScreen) this.els.spawnScreen.style.display = 'none'; this.startGame(null, this.selectedSlot, null); };
            this.els.spawnList.appendChild(btn);
        }
    },

    monsterArtworkPath: function(enemy) {
        if (!enemy) return null;
        const known = [
            'radRoach','moleRat','wildDog','raider','bloatfly','ghoul','mirelurk','radScorpion','yaoGuai','superMutant','deathclaw',
            'gecko','protectron','cazador','nightstalker','gulper','centaur','gunner','sentryBot'
        ];
        if (enemy.id && known.includes(enemy.id)) return `assets/monsters/${enemy.id}.jpg`;
        const name = String(enemy.name || '').toLowerCase();
        if (!name) return null;
        const map = [
            ['todeskralle', 'deathclaw'],
            ['deathclaw', 'deathclaw'],
            ['wachbot', 'sentryBot'],
            ['sentry', 'sentryBot'],
            ['protectron', 'protectron'],
            ['söldner', 'gunner'],
            ['gunner', 'gunner'],
            ['zentaur', 'centaur'],
            ['centaur', 'centaur'],
            ['schlinger', 'gulper'],
            ['gulper', 'gulper'],
            ['nachtpirscher', 'nightstalker'],
            ['nightstalker', 'nightstalker'],
            ['cazador', 'cazador'],
            ['gecko', 'gecko'],
            ['supermutant', 'superMutant'],
            ['yao guai', 'yaoGuai'],
            ['skorpion', 'radScorpion'],
            ['mirelurk', 'mirelurk'],
            ['ghul', 'ghoul'],
            ['blähfliege', 'bloatfly'],
            ['raider', 'raider'],
            ['hund', 'wildDog'],
            ['maulwurfsratte', 'moleRat'],
            ['kakerlake', 'radRoach']
        ];
        for (const [needle, id] of map) {
            if (name.includes(needle)) return `assets/monsters/${id}.jpg`;
        }
        return null;
    },

    renderCombat: function() {
        if (typeof Combat === 'undefined' || Combat.turn !== 'enemy') {
            this._isAttacking = false;
        }
        if (typeof Game !== 'undefined' && Game.state) {
            if (!Game.state.enemy && typeof Combat !== 'undefined' && Combat.enemy && !Combat.ended) {
                Game.state.enemy = Combat.enemy;
            } else if (Game.state.enemy && typeof Combat !== 'undefined' && !Combat.enemy) {
                Combat.enemy = Game.state.enemy;
                Combat.ended = false;
                if (!Combat.turn || Combat.turn === 'ended') Combat.turn = 'player';
                if (!Combat.bodyParts || !Combat.bodyParts.length) {
                    Combat.bodyParts = window.VatsSystem ? window.VatsSystem.getBodyParts(Combat.enemy) : [];
                }
            }
            if (!Game.state.enemy && (typeof Combat === 'undefined' || !Combat.enemy)) {
                if (Game.state.view === 'combat' && typeof this.switchView === 'function') {
                    this.switchView('map');
                }
                return;
            }
        }
        this.applyVatsStyle();
    },

    // --- ABSOLUTER FIX: VOLLBILD-SKYLINE, KEIN GITTER, LIVE HP ---
    applyVatsStyle: function() {
        const enemy = (typeof Game !== 'undefined' && Game.state && Game.state.enemy)
            ? Game.state.enemy
            : (typeof Combat !== 'undefined' ? Combat.enemy : null);
        if(!enemy) return;
        
        const nameEl = document.getElementById('enemy-name'); 
        if(!nameEl) return;

        const perEl = document.getElementById('combat-per-val');
        if (perEl && typeof Game !== 'undefined' && typeof Game.getStat === 'function') {
            perEl.textContent = String(Game.getStat('PER'));
        }
        const turnEl = document.getElementById('vats-turn-status');
        if (turnEl) {
            const isEnemyTurn = typeof Combat !== 'undefined' && Combat.turn === 'enemy';
            const isEnded = typeof Combat !== 'undefined' && Combat.ended;
            if (isEnded) {
                turnEl.textContent = '✓ KAMPF BEENDET';
                turnEl.className = 'text-[11px] font-mono font-bold text-yellow-300 tracking-wider mt-0.5';
            } else if (isEnemyTurn) {
                turnEl.textContent = '⏳ GEGNER AM ZUG …';
                turnEl.className = 'text-[11px] font-mono font-bold text-yellow-400 animate-pulse tracking-wider mt-0.5';
            } else {
                turnEl.textContent = '🎯 DEIN ZUG — ZIEL WÄHLEN';
                turnEl.className = 'text-[11px] font-mono font-bold text-[#39ff14] tracking-wider mt-0.5';
            }
        }

        // VERHINDERT ENDLOS-SCHLEIFE
        if (nameEl.dataset.vatsApplied === "true") {
            // HP, Gegner-Status und Ziel-Chancen live aktualisieren
            const hpBar = document.getElementById('enemy-hp-bar'); 
            if(hpBar) {
                const currentHp = Math.max(0, Math.floor(enemy.hp));
                const pct = Math.max(0, (enemy.hp/enemy.maxHp)*100);
                let barColor = pct > 50 ? '#39ff14' : (pct > 20 ? '#eab308' : '#ef4444');
                
                hpBar.style.width = `${pct}%`;
                hpBar.style.backgroundColor = barColor;
                hpBar.style.boxShadow = `0 0 10px ${barColor}`;
                
                const parent = hpBar.parentElement;
                if(parent) {
                    const num = parent.querySelector('.vats-hp-num');
                    if(num) num.innerText = `${currentHp} / ${enemy.maxHp} TP`;
                }
            }
            if (typeof this.updateVatsStatusBars === 'function') this.updateVatsStatusBars(enemy);
            if (typeof this.renderVatsTargets === 'function') this.renderVatsTargets(null, enemy);
            if (typeof this.syncCombatLogVisibility === 'function') this.syncCombatLogVisibility();
            return; 
        }
        
        nameEl.dataset.vatsApplied = "true";
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('vats_open');
        }

        // 1. FINDE DEN ROOT-CONTAINER (Für den Vollbild-Hintergrund)
        let root = nameEl.closest('[data-vats-root]') || nameEl.closest('.fixed') || nameEl.closest('.absolute');
        if (!root) root = nameEl.parentElement && nameEl.parentElement.parentElement; 
        if(!root) return;

        // 2. TÖTE DAS GLOBALE GITTER
        root.style.backgroundColor = "#020802"; 
        root.style.backgroundImage = "none"; 
        
        // Aufräumen alter Skyline-Layer
        root.querySelectorAll('.vats-fx-layer').forEach(e => e.remove());

        // 3. MACH ALLE BOXEN TRANSPARENT (Damit man den Hintergrund sieht)
        root.querySelectorAll('.bg-black').forEach(el => {
            el.classList.remove('bg-black');
            el.style.backgroundColor = "transparent";
        });

        // 4. DIE NEUE, SAUBERE ECHTBILD-SKYLINE (SVG) EINBAUEN
        const fxBg = document.createElement('div');
        fxBg.className = "vats-fx-layer absolute inset-0 pointer-events-none flex flex-col justify-end overflow-hidden z-[0]";
        fxBg.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax slice" class="w-full h-full opacity-40">
                <rect width="1000" height="500" fill="url(#skylineGlow)" />
                <path d="M0,500 L0,300 L50,300 L50,150 L80,150 L80,220 L150,220 L150,100 L200,100 L200,180 L250,180 L250,50 L300,50 L300,190 L380,190 L380,260 L450,260 L450,80 L520,80 L520,230 L600,230 L600,120 L680,120 L680,270 L750,270 L750,160 L850,160 L850,310 L950,310 L950,200 L1000,200 L1000,500 Z" fill="#041204" stroke="#39ff14" stroke-width="2"/>
                <rect x="160" y="150" width="12" height="20" fill="#39ff14" class="animate-pulse" />
                <rect x="260" y="100" width="10" height="15" fill="#39ff14" opacity="0.5" />
                <rect x="470" y="130" width="15" height="25" fill="#eab308" class="animate-pulse" />
                <rect x="700" y="190" width="18" height="12" fill="#39ff14" />
                <defs>
                    <linearGradient id="skylineGlow" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stop-color="transparent"/>
                        <stop offset="100%" stop-color="#0a2a0a" stop-opacity="0.9"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
        root.insertBefore(fxBg, root.firstChild);

        // 5. ZIELNAME DESIGN
        const bossTag = enemy.isBoss ? '<span class="mr-2 px-1.5 py-0.5 text-xs bg-red-900/80 border border-red-500 text-red-200 rounded">☠️ BOSS</span>' : '';
        const legendTag = enemy.isLegendary ? '<span class="ml-2 text-yellow-400">★</span>' : '';
        const lvlTag = enemy.level ? `<span class="ml-2 px-1.5 py-0.5 text-xs md:text-sm border border-green-600/70 bg-black/70 text-green-300 rounded">LVL ${enemy.level}</span>` : '';
        nameEl.innerHTML = `${bossTag}<span class="text-[#39ff14] animate-pulse mr-2">TARGET:</span><span class="${enemy.isBoss ? 'text-red-300' : (enemy.isLegendary ? 'text-yellow-300' : 'text-green-300')} font-mono tracking-widest text-shadow-glow">${String(enemy.name || 'GEGNER').toUpperCase()}${legendTag}</span>${lvlTag}`;
        nameEl.className = "text-lg sm:text-xl md:text-2xl font-bold flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center w-full border-b-2 border-green-500 pb-1 pt-1 mb-1 z-[10] relative text-shadow-md";

        // 5b. V.A.T.S. GEGNER-SCANNERBILD + WAFFEN-/MOD-LEISTE
        const monsterImgPath = this.monsterArtworkPath(enemy);
        root.querySelectorAll('.vats-monster-frame, #vats-weapon-mods-bar, #vats-debuffs-bar').forEach(e => e.remove());
        const scannerSlot = root.querySelector('.vats-scanner-slot');
        const infoSlot = root.querySelector('.vats-info-slot');
        const headerWrap = nameEl.parentElement;
        if (scannerSlot || infoSlot || (headerWrap && headerWrap.parentElement)) {
            let insertAnchor = headerWrap;
            const appendScanner = el => {
                if (scannerSlot) scannerSlot.appendChild(el);
                else {
                    headerWrap.parentElement.insertBefore(el, insertAnchor.nextSibling);
                    insertAnchor = el;
                }
            };
            const appendInfo = el => {
                if (infoSlot) infoSlot.appendChild(el);
                else appendScanner(el);
            };
            if (monsterImgPath) {
                const frame = document.createElement('div');
                frame.className = `vats-monster-frame relative mx-auto mb-1 w-full max-w-[120px] sm:max-w-[165px] md:max-w-[235px] aspect-square bg-transparent overflow-hidden z-[10] flex items-center justify-center shrink-0`;
                frame.innerHTML = `
                    <svg viewBox="0 0 160 160" aria-hidden="true" class="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-30">
                        <circle cx="80" cy="80" r="62" fill="none" stroke="#39ff14" stroke-width="0.8" stroke-dasharray="4 3"/>
                        <circle cx="80" cy="80" r="36" fill="none" stroke="#39ff14" stroke-width="0.6"/>
                        <line x1="12" y1="80" x2="148" y2="80" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.5"/>
                        <line x1="80" y1="12" x2="80" y2="148" stroke="#39ff14" stroke-width="0.5" stroke-opacity="0.5"/>
                    </svg>
                    <div class="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 ${enemy.isLegendary ? 'border-yellow-400' : 'border-[#39ff14]'} pointer-events-none z-20 opacity-75"></div>
                    <div class="vats-scope-scan z-20" aria-hidden="true"></div>
                    <img id="enemy-img" src="${monsterImgPath}" alt="${enemy.name}" class="w-full h-full object-contain transition-transform duration-150 artwork-soft relative z-10" onerror="this.closest('.vats-monster-frame')?.remove()">
                    <div id="vats-reticle-overlay" class="absolute inset-0 z-20 pointer-events-none"></div>
                `;
                appendScanner(frame);
            }

            const modsBar = document.createElement('div');
            modsBar.id = 'vats-weapon-mods-bar';
            modsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1 z-[10] relative';
            appendInfo(modsBar);

            const debuffsBar = document.createElement('div');
            debuffsBar.id = 'vats-debuffs-bar';
            debuffsBar.className = 'w-full px-1 flex flex-wrap items-center justify-center md:justify-start gap-1 z-[10] relative empty:hidden';
            appendInfo(debuffsBar);
        }

        // 6. HP BAR MIT INTEGRIERTEN ZAHLEN
        const oldHpText = document.getElementById('enemy-hp-text');
        if (oldHpText) oldHpText.style.display = 'none';

        const hpBar = document.getElementById('enemy-hp-bar'); 
        if(hpBar) {
            const currentHp = Math.max(0, Math.floor(enemy.hp));
            const pct = Math.max(0, (enemy.hp/enemy.maxHp)*100);
            let barColor = pct > 50 ? '#39ff14' : (pct > 20 ? '#eab308' : '#ef4444');
            
            hpBar.style.width = `${pct}%`;
            hpBar.className = "h-full transition-all duration-500";
            hpBar.style.backgroundColor = barColor;
            hpBar.style.boxShadow = `0 0 10px ${barColor}`;
            
            const parent = hpBar.parentElement;
            if(parent) {
                parent.className = "vats-hp-wrap w-[90%] mx-auto max-w-sm bg-[#001000]/80 border-2 border-green-600 h-7 relative z-[10] overflow-hidden mb-2 shadow-[0_0_15px_rgba(0,255,0,0.1)]";
                
                parent.querySelectorAll('.vats-hp-overlay').forEach(e => e.remove());
                
                parent.insertAdjacentHTML('beforeend', `
                    <div class="vats-hp-overlay absolute inset-0 flex justify-center items-center pointer-events-none z-30">
                        <span class="vats-hp-num font-bold text-[#39ff14] text-base tracking-widest" style="text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;">
                            ${currentHp} / ${enemy.maxHp} TP
                        </span>
                    </div>
                    <div class="vats-hp-overlay absolute inset-0 flex justify-between pointer-events-none opacity-50 z-20">
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                    </div>
                `);
            }
        }

        // 7. DYNAMISCHE ZIEL-BUTTONS IN V.A.T.S. OPTIK (4-5 Körperteile je Monster)
        this.renderVatsTargets(root, enemy);
        this.updateVatsStatusBars(enemy);
        this.syncCombatLogVisibility();
    },

    syncCombatLogVisibility: function() {
        const logEl = document.getElementById('combat-log');
        const btn = document.getElementById('btn-combat-log-toggle');
        const defaultOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
        const isOpen = (typeof this._combatLogOpen === 'boolean') ? this._combatLogOpen : defaultOpen;
        if (logEl) {
            logEl.classList.toggle('hidden', !isOpen);
        }
        if (btn) {
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            btn.textContent = isOpen ? '📋 LOG: EIN' : '📋 LOG';
            btn.classList.toggle('border-[#39ff14]', isOpen);
            btn.classList.toggle('text-[#39ff14]', isOpen);
            btn.classList.toggle('bg-green-950/70', isOpen);
            btn.classList.toggle('border-green-700', !isOpen);
            btn.classList.toggle('text-green-400', !isOpen);
        }
    },

    toggleCombatLog: function(force) {
        const defaultOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
        const current = (typeof this._combatLogOpen === 'boolean') ? this._combatLogOpen : defaultOpen;
        this._combatLogOpen = (typeof force === 'boolean') ? force : !current;
        this.syncCombatLogVisibility();
    },

    updateVatsStatusBars: function(enemy) {
        const modsBar = document.getElementById('vats-weapon-mods-bar');
        if (modsBar && typeof Combat !== 'undefined' && Combat.getSafeWeapon) {
            const wpn = Combat.getSafeWeapon() || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
            const wName = (wpn.props && wpn.props.name) || wpn.name || wpn.id;
            const badges = (window.VatsSystem && window.VatsSystem.getWeaponBadges(wpn)) || [];
            const synBadge = (wpn.props && wpn.props.modSynergy)
                ? `<span class="text-[10px] border border-cyan-500/70 text-cyan-300 bg-cyan-950/30 px-1.5 py-0.5 font-mono">★ ${wpn.props.modSynergy}</span>`
                : '';
            const mastery = (window.BestiaryMastery && enemy) ? window.BestiaryMastery.getBonus(enemy, Game.state) : null;
            const masteryBadge = (mastery && mastery.tier)
                ? `<span class="text-[10px] border border-cyan-500/70 text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 font-mono">🏆 ${mastery.tier} (+${mastery.dmgPct}% DMG)</span>`
                : '';
            const comp = (window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') ? window.CompanionSystem.getActive(Game.state) : null;
            const compLoy = comp ? window.CompanionSystem.getLoyaltyInfo(comp.id, Game.state) : null;
            const compBadge = comp
                ? `<span class="text-[10px] border border-green-600 text-green-300 bg-black/80 px-1.5 py-0.5 font-mono">${comp.icon} ${comp.name.split(' ')[0]} St.${compLoy ? compLoy.level : 1}</span>`
                : '';
            modsBar.innerHTML = `<span class="text-[10px] border border-green-700 bg-black/80 text-[#39ff14] px-1.5 py-0.5 font-bold truncate max-w-[160px]">${wName}</span>` +
                badges.map(b => `<span title="${b.desc || ''}" class="text-[10px] border ${b.desc ? 'border-yellow-500/70 text-yellow-300 bg-yellow-950/30' : 'border-green-800 text-green-400 bg-black/70'} px-1.5 py-0.5 font-mono">${b.badge}</span>`).join('') +
                synBadge + masteryBadge + compBadge;
        }
        const debuffsBar = document.getElementById('vats-debuffs-bar');
        if (debuffsBar && enemy) {
            const d = enemy._vatsDebuffs || {};
            const tags = [];
            if (d.hitPenalty > 0) tags.push(`<span class="text-[10px] border border-yellow-600 bg-black/80 text-yellow-300 px-1.5 py-0.5">👁️ FEIND-TREFFER -${d.hitPenalty}%</span>`);
            if (d.dmgMult && d.dmgMult < 1) tags.push(`<span class="text-[10px] border border-yellow-600 bg-black/80 text-yellow-300 px-1.5 py-0.5">💥 FEIND-DMG ${Math.round(d.dmgMult * 100)}%</span>`);
            if (d.bleedTurns > 0) tags.push(`<span class="text-[10px] border border-red-600 bg-red-950/40 text-red-300 px-1.5 py-0.5">🩸 BLUTET (-${d.bleedDmg} TP ×${d.bleedTurns})</span>`);
            if ((d.stunnedTurns || 0) > 0) tags.push(`<span class="text-[10px] border border-cyan-500 bg-cyan-950/40 text-cyan-300 px-1.5 py-0.5">⚡ BETÄUBT</span>`);
            if (d.guaranteedFlee) tags.push(`<span class="text-[10px] border border-green-500 bg-black/80 text-[#39ff14] px-1.5 py-0.5">💨 FLUCHT 100%</span>`);
            if (d.stealthCrit) tags.push(`<span class="text-[10px] border border-cyan-400 bg-black/80 text-cyan-300 px-1.5 py-0.5">👻 +25% KRIT</span>`);
            debuffsBar.innerHTML = tags.join('');
        }
        const tacBar = document.getElementById('vats-tactical-bar');
        if (tacBar && Game && Game.state && Array.isArray(Game.state.inventory)) {
            const tacticalIds = [
                { id: 'frag_grenade', icon: '💣', label: 'SPLITTER', cls: 'border-yellow-500 text-yellow-300' },
                { id: 'emp_grenade', icon: '⚡', label: 'EMP', cls: 'border-cyan-500 text-cyan-300' },
                { id: 'flash_grenade', icon: '💥', label: 'BLITZ', cls: 'border-yellow-400 text-yellow-200' },
                { id: 'stimpack', icon: '💉', label: 'STIM', cls: 'border-green-500 text-[#39ff14]' },
                { id: 'super_stimpack', icon: '💉', label: 'S-STIM', cls: 'border-green-400 text-[#39ff14]' },
                { id: 'radaway', icon: '☢️', label: 'RAD-AW', cls: 'border-green-600 text-green-300' },
                { id: 'stealth_boy', icon: '👻', label: 'STEALTH', cls: 'border-cyan-500 text-cyan-300' },
                { id: 'jet', icon: '💊', label: 'JET', cls: 'border-pink-500 text-pink-300' },
                { id: 'buffout', icon: '💪', label: 'BUFF', cls: 'border-pink-500 text-pink-300' }
            ];
            const disabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
            const btns = [];
            for (const t of tacticalIds) {
                const count = Game.state.inventory.filter(i => i && i.id === t.id).reduce((s, i) => s + (Number(i.count) || 0), 0);
                if (count <= 0) continue;
                btns.push(`<button type="button" data-tactical-item="${t.id}" ${disabled} onclick="Combat.useCombatItem('${t.id}')" class="px-2 py-1 text-xs font-bold border ${t.cls} bg-black/80 hover:bg-green-950/70 transition-colors shrink-0">${t.icon} ${t.label} (${count})</button>`);
            }
            tacBar.innerHTML = btns.join('');
        }
        const stanceBar = document.getElementById('combat-companion-stance');
        if (stanceBar && window.CompanionSystem && typeof window.CompanionSystem.getActive === 'function') {
            const activeComp = window.CompanionSystem.getActive(Game.state);
            if (activeComp && window.CompanionSystem.STANCES) {
                const curStance = window.CompanionSystem.getStance(Game.state);
                const disabled = (typeof Combat !== 'undefined' && (Combat.ended || Combat.turn !== 'player')) ? 'disabled' : '';
                const stanceBtns = Object.values(window.CompanionSystem.STANCES).map(st => {
                    const on = curStance === st.id;
                    return `<button type="button" ${disabled} onclick="window.CompanionSystem.setStance('${st.id}'); if(typeof Combat!=='undefined') Combat.render();" title="${st.desc}" class="px-2 py-0.5 text-[11px] font-mono border ${on ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300 font-bold' : 'border-green-900 bg-black/75 text-green-500 hover:border-green-600'}">${st.icon} ${st.label}</button>`;
                }).join('');
                stanceBar.innerHTML = `<span class="text-[11px] font-mono text-green-400">${activeComp.icon} ${activeComp.name.split(' ')[0]}:</span>${stanceBtns}`;
            } else {
                stanceBar.innerHTML = '';
            }
        }
    },

    renderVatsTargets: function(root, enemy) {
        if (typeof Combat === 'undefined' || !Combat.bodyParts) return;
        const container = document.getElementById('vats-targets-container') || (document.getElementById('btn-vats-0')?.parentElement);
        if (!container) return;

        const wpn = (typeof Combat.getSafeWeapon === 'function' ? Combat.getSafeWeapon() : null) || { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        const turnLocked = Boolean(Combat.ended || Combat.turn !== 'player' || !enemy || enemy.hp <= 0);
        container.innerHTML = '';

        Combat.bodyParts.forEach((part, index) => {
            const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(index) : 0;
            const pMod = window.VatsSystem ? window.VatsSystem.getPartModifiers(wpn, part, enemy) : { effectiveDmgMult: part.dmgMod || 1, effectiveArmor: part.armor || 0, armorPierce: 0 };
            const isCrippled = Boolean(enemy && enemy._vatsDebuffs && Array.isArray(enemy._vatsDebuffs.crippledParts) && enemy._vatsDebuffs.crippledParts.includes(part.key));

            let textColor = chance > 65 ? 'text-[#39ff14]' : (chance > 35 ? 'text-yellow-400' : 'text-red-500');
            let barColor = chance > 65 ? 'bg-[#39ff14]' : (chance > 35 ? 'bg-yellow-500' : 'bg-red-500');
            let borderColor = chance > 65 ? 'border-[#39ff14]' : (chance > 35 ? 'border-yellow-500' : 'border-red-500');

            const armorPct = Math.round((part.armor || 0) * 100);
            const effArmorPct = Math.round((pMod.effectiveArmor || 0) * 100);
            let armorNote = '';
            if (armorPct > 0) {
                armorNote = (pMod.armorPierce > 0 && effArmorPct < armorPct)
                    ? `<span class="text-cyan-300">PANZER ${armorPct}%→${effArmorPct}% (AP)</span>`
                    : `<span class="text-orange-400">PANZER ${armorPct}%</span>`;
            }

            const btn = document.createElement('button');
            btn.id = `btn-vats-${index}`;
            btn.type = 'button';
            btn.disabled = turnLocked;
            btn.onclick = (e) => {
                e.preventDefault();
                UI.triggerVatsAttack(index, chance);
            };
            const highlightTarget = () => {
                document.querySelectorAll('#vats-reticle-overlay [data-vats-node]').forEach(n => {
                    const on = Number(n.getAttribute('data-vats-node')) === index;
                    n.classList.toggle('border-yellow-400', on);
                    n.classList.toggle('text-yellow-300', on);
                    n.classList.toggle('bg-yellow-950/80', on);
                });
                const nowMs = Date.now();
                if (this._vatsLockIdx !== index && (!this._vatsLockAt || nowMs - this._vatsLockAt > 85)) {
                    this._vatsLockIdx = index;
                    this._vatsLockAt = nowMs;
                    if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                        window.PipAudio.play('vats_lock');
                    }
                }
            };
            btn.onmouseenter = highlightTarget;
            btn.onfocus = highlightTarget;
            btn.className = `vats-target-btn relative w-full max-w-lg md:max-w-none mx-auto bg-[#001000]/70 border-2 border-green-900/60 px-3 py-1.5 group transition-all z-[10] shadow-[0_0_10px_rgba(0,0,0,0.5)] backdrop-blur-[2px] shrink-0 ${turnLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-[#002000]/85'}`;

            btn.innerHTML = `
                <div class="vats-target-corner absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 -translate-y-0.5"></div>
                <div class="vats-target-corner absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 -translate-y-0.5"></div>
                <div class="vats-target-corner absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all -translate-x-0.5 translate-y-0.5"></div>
                <div class="vats-target-corner absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 ${borderColor} opacity-60 group-hover:opacity-100 transition-all translate-x-0.5 translate-y-0.5"></div>
                <div class="pointer-events-none w-full flex items-center justify-between gap-2 relative z-20">
                    <div class="flex flex-col text-left min-w-0 flex-1">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="vats-part-name text-base sm:text-lg md:text-xl font-bold text-green-400 uppercase tracking-wider group-hover:text-[#39ff14] transition-colors truncate">${part.name}</span>
                            ${isCrippled ? '<span class="text-[10px] border border-yellow-500 text-yellow-300 px-1 shrink-0">GETROFFEN</span>' : ''}
                        </div>
                        <div class="vats-part-meta flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] font-mono text-green-500/90">
                            <span class="text-yellow-300 font-bold">${pMod.effectiveDmgMult}x DMG</span>
                            ${armorNote}
                            ${part.tag ? `<span class="opacity-80 truncate">${part.tag}</span>` : ''}
                        </div>
                        <div class="w-full h-1 bg-green-900/50 mt-1 border border-green-900/80">
                            <div class="h-full ${barColor}" style="width: ${chance}%"></div>
                        </div>
                    </div>
                    <div class="vats-part-chance font-mono font-bold ${textColor} text-2xl md:text-3xl drop-shadow-[0_0_8px_currentColor] flex items-start shrink-0">
                        ${chance}<span class="text-sm mt-1 opacity-80">%</span>
                    </div>
                </div>
            `;
            container.appendChild(btn);
        });

        const reticleLayer = document.getElementById('vats-reticle-overlay');
        if (reticleLayer) {
            const coords = [
                { top: '18%', left: '50%' },
                { top: '50%', left: '50%' },
                { top: '76%', left: '34%' },
                { top: '76%', left: '66%' },
                { top: '34%', left: '72%' }
            ];
            reticleLayer.innerHTML = Combat.bodyParts.slice(0, 5).map((part, idx) => {
                const pos = coords[idx] || coords[1];
                const chance = (typeof Combat.calculateHitChance === 'function') ? Combat.calculateHitChance(idx) : 0;
                const active = Combat.selectedPart === idx;
                return `<button type="button" data-vats-node="${idx}" ${turnLocked ? 'disabled' : ''} onclick="UI.triggerVatsAttack(${idx}, ${chance})"
                    style="top:${pos.top};left:${pos.left};transform:translate(-50%,-50%)"
                    class="vats-reticle-node pointer-events-auto absolute px-1.5 py-0.5 text-[10px] font-mono font-bold border rounded-sm transition-all ${turnLocked ? 'opacity-50 cursor-not-allowed' : 'hover:border-yellow-400'} ${active ? 'border-yellow-400 bg-yellow-950/80 text-yellow-300 shadow-[0_0_8px_rgba(250,204,21,0.7)]' : 'border-green-500/70 bg-black/75 text-[#39ff14]'}">
                    ◎ ${chance}%
                </button>`;
            }).join('');
        }
        if (typeof Combat.moveSelection === 'function') Combat.moveSelection(0);
    },

    triggerVatsAttack: function(index, chance) {
        if (this._isAttacking) return;
        if (typeof Combat !== 'undefined' && (Combat.ended || !Combat.enemy || Combat.enemy.hp <= 0 || Combat.turn !== 'player')) return;
        this._isAttacking = true;

        const nameEl = document.getElementById('enemy-name'); 
        const box = nameEl ? (nameEl.closest('[data-vats-root]') || nameEl.closest('.bg-black') || nameEl.parentElement) : null;
        const btn = document.getElementById(`btn-vats-${index}`);
        const enemyImg = document.getElementById('enemy-img');
        const animOn = !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'));
        
        const enemyPreHp = (typeof Game !== 'undefined' && Game.state && Game.state.enemy) ? Game.state.enemy.hp : (typeof Combat !== 'undefined' && Combat.enemy ? Combat.enemy.hp : 0);
        const playerPreHp = (typeof Game !== 'undefined' && Game.state) ? Game.state.hp : 0;

        if(btn) btn.style.transform = "scale(1.03)";

        if (animOn && box && box !== nameEl?.closest('[data-vats-root]')) {
            box.style.transform = "translate(2px, 3px) rotate(0.5deg)";
            setTimeout(() => { if(box) box.style.transform = "translate(-2px, -1px) rotate(-0.5deg)"; }, 50);
            setTimeout(() => { if(box) box.style.transform = "translate(0px, 0px) rotate(0deg)"; }, 200);
        }

        setTimeout(() => {
            try {
                // Echte Engine auslösen -> Die Engine rechnet Schaden aus
                if(typeof Combat !== 'undefined') Combat.playerAttack(index);

                const enemyNow = (typeof Game !== 'undefined' && Game.state && Game.state.enemy) ? Game.state.enemy : (typeof Combat !== 'undefined' ? Combat.enemy : null);
                const enemyPostHp = enemyNow ? enemyNow.hp : 0;
                const playerPostHp = (typeof Game !== 'undefined' && Game.state) ? Game.state.hp : playerPreHp;

                const dmgDealt = enemyPreHp - enemyPostHp;
                const dmgTaken = playerPreHp - playerPostHp;

                if (dmgTaken > 0) {
                    this.spawnFloatingText(`-${Math.round(dmgTaken)} TP`, '#ef4444', 'bottom-[20%] left-1/2', box); 
                    const dmgFlash = document.createElement('div');
                    dmgFlash.className = "absolute inset-0 z-[4900] bg-red-600/30 pointer-events-none opacity-0 transition-opacity mix-blend-overlay";
                    if(box) box.appendChild(dmgFlash);
                    requestAnimationFrame(() => dmgFlash.style.opacity = "1");
                    setTimeout(() => { dmgFlash.style.opacity = "0"; setTimeout(() => dmgFlash.remove(), 300); }, 100);
                }

                if (dmgDealt > 0) {
                    const isBig = dmgDealt >= Math.max(18, Math.round(enemyPreHp * 0.35));
                    this.spawnFloatingText(isBig ? `KRIT! -${Math.round(dmgDealt)}` : `-${Math.round(dmgDealt)} TP`, isBig ? '#facc15' : '#39ff14', 'top-[22%] left-1/2', box);
                    if (enemyImg && animOn) {
                        enemyImg.style.filter = 'brightness(2) drop-shadow(0 0 12px #39ff14)';
                        enemyImg.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            if (enemyImg) { enemyImg.style.filter = ''; enemyImg.style.transform = ''; }
                        }, 160);
                    }
                } else if (enemyNow && dmgDealt === 0) {
                    this.spawnFloatingText(`VERFEHLT!`, '#9ca3af', 'top-[22%] left-1/2', box); 
                }

                if(btn) btn.style.transform = "scale(1)";
                
                this.applyVatsStyle();
            } finally {
                this._isAttacking = false;
            }
        }, 250);
    },

    spawnFloatingText: function(text, color, positionClasses, container) {
        if(!container) container = document.body;
        const floater = document.createElement('div');
        floater.className = `absolute ${positionClasses} z-[6000] font-mono font-bold text-3xl md:text-5xl pointer-events-none drop-shadow-[0_0_5px_#000]`;
        floater.style.color = color;
        floater.style.transform = "translate(-50%, -50%) scale(0.8)";
        floater.style.transition = "all 0.8s ease-out";
        floater.innerText = text;
        container.appendChild(floater);
        const driftX = (Math.random() - 0.5) * 40; 
        requestAnimationFrame(() => { floater.style.transform = `translate(calc(-50% + ${driftX}px), -80px) scale(1.1)`; floater.style.opacity = "0"; });
        setTimeout(() => floater.remove(), 800);
    }
});
