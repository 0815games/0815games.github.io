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
        if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
            if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
            return;
        }
        const item = Game.state.equip ? Game.state.equip[slot] : null;
        if(item) {
            if(typeof this.showEquippedDialog === 'function') this.showEquippedDialog(slot);
        } else {
            if(typeof this.showInfoDialog === 'function') this.showInfoDialog("SLOT LEER", "Gehe ins Inventar, um Ausrüstung anzulegen.");
        }
    },

    handleHeaderClick: function() {
        if(!Game.state) return;
        if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
            if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
            return;
        }
        const sPoints = Number(Game.state.statPoints || 0);
        const pPoints = Number(Game.state.perkPoints || 0);
        if (sPoints > 0) this.renderStats('special'); 
        else if (pPoints > 0) this.renderStats('perks');    
        else this.renderStats('special'); 
    },

    renderMapScanline: function(container) {
        if (!container) return;
        if (typeof this.mountMapView === 'function') {
            this.mountMapView(container);
        }
        if (typeof this.updateQuickbar === 'function') this.updateQuickbar();
        if (typeof this.bindSectorMapControls === 'function') this.bindSectorMapControls();
        if (typeof this.syncSectorMapZoomLabel === 'function') this.syncSectorMapZoomLabel();
        if (typeof Game !== 'undefined' && Game.initCanvas) Game.initCanvas();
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

    cycleQuickWeapon: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
        const curId = Game.state.equip && Game.state.equip.weapon ? Game.state.equip.weapon.id : 'fists';
        const candidates = [];
        Game.state.inventory.forEach((it, idx) => {
            const def = it && Game.items ? Game.items[it.id] : null;
            if (def && def.type === 'weapon' && it.id !== 'fists') candidates.push({ idx, it, def });
        });
        if (candidates.length === 0) {
            if (typeof UI.showToast === 'function') UI.showToast('⚔️ Keine weitere Waffe im Rucksack.');
            return false;
        }
        const pick = candidates.find(c => c.it.id !== curId) || candidates[0];
        if (typeof Game.useItem === 'function') Game.useItem(pick.idx);
        if (typeof UI.updateQuickbar === 'function') UI.updateQuickbar();
        if (typeof UI.showToast === 'function') UI.showToast(`⚔️ Waffe: ${pick.it.name || pick.def.name}`);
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
        const uvUnlocked = (typeof window !== 'undefined' && window.FlashlightSystem && typeof window.FlashlightSystem.isUvUnlocked === 'function')
            ? window.FlashlightSystem.isUvUnlocked(Game.state) : false;
        const uvOn = uvUnlocked && window.FlashlightSystem.isUvActive(Game.state);
        const hasAltWeapon = inv.some(i => i && Game.items && Game.items[i.id] && Game.items[i.id].type === 'weapon' && i.id !== 'fists');
        const curWpnName = (Game.state.equip && Game.state.equip.weapon && (Game.state.equip.weapon.name || Game.state.equip.weapon.id)) || 'Fäuste';
        const sectorDanger = Game.state.sectorDanger
            || ((typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function' && Game.state.sector)
                ? WorldGen.getSectorDanger(Game.state.sector.x, Game.state.sector.y)
                : { shortLabel: 'LVL 1-2', label: 'NIEDRIG (LVL 1–2)', color: '#39ff14', textClass: 'text-[#39ff14]' });

        const qb = (attr, oc, title, cls, icon, label, dis = false) =>
            `<button type="button" ${attr} ${dis ? 'disabled' : ''} onclick="${oc}" title="${title}" class="hud-quickbar-btn px-2 py-1 text-xs font-mono font-bold border rounded bg-black/85 transition-colors ${cls}"><span class="hud-qb-icon" aria-hidden="true">${icon}</span><span class="hud-qb-label">${label}</span></button>`;
        const offCls = 'border-green-900/50 text-green-800 opacity-50 cursor-not-allowed';

        bar.innerHTML = `<span class="hud-quickbar-badge px-2 py-1 text-xs font-mono font-bold border bg-black/85 rounded ${sectorDanger.textClass || 'text-[#39ff14]'}" style="border-color:${sectorDanger.color || '#39ff14'};" title="Gegner-Level in diesem Sektor: ${sectorDanger.label || sectorDanger.shortLabel}">☠ ${sectorDanger.shortLabel || 'LVL 1-2'}</span>` +
            qb(`data-quickbar-item="${stimId}"`, `UI.quickUseItem('${stimId}')`, `${stimId === 'super_stimpack' ? 'Super-Stimpack' : 'Stimpack'} (${stimCnt})`, stimCnt > 0 ? 'border-green-500 text-[#39ff14] hover:bg-green-950/80' : offCls, '💉', `+${stimId === 'super_stimpack' ? 'S-STIM' : 'STIM'} (${stimCnt})`, stimCnt <= 0) +
            qb('data-quickbar-item="radaway"', `UI.quickUseItem('radaway')`, `RadAway (${radCnt})`, radCnt > 0 ? 'border-yellow-600 text-yellow-300 hover:bg-yellow-950/70' : offCls, '☢️', `RAD-AW (${radCnt})`, radCnt <= 0) +
            qb('data-quickbar-weapon="1"', 'UI.cycleQuickWeapon()', `Waffenwechsel (${curWpnName})`, hasAltWeapon ? 'border-amber-500 text-amber-300 hover:bg-amber-950/70' : offCls, '⚔️', ' WAFFE', !hasAltWeapon) +
            (uvUnlocked ? qb('data-quickbar-uv="1"', 'if(window.FlashlightSystem)window.FlashlightSystem.toggleUvScanner(Game.state,Game)', 'UV-Scanner', uvOn ? 'border-purple-400 text-purple-200 bg-purple-950/70' : 'border-purple-800 text-purple-400 hover:border-purple-400', '🔮', uvOn ? ' UV EIN' : ' UV') : '') +
            qb('data-quickbar-radio="1"', 'if(window.PipAudio){window.PipAudio.toggleRadio();UI.updateQuickbar();}', radioOn ? 'Radio aus' : 'Radio ein', radioOn ? 'border-cyan-400 text-cyan-300' : 'border-green-800 text-green-500 hover:border-green-500', '♪', radioOn ? ' RADIO EIN' : ' RADIO');
        const mapView = bar.closest ? bar.closest('#map-view') : document.getElementById('map-view');
        if (mapView) {
            if (mapView.classList) {
                mapView.classList.toggle('has-quickbar', bar.childElementCount > 0 && !bar.classList.contains('hidden'));
            }
            if (mapView.style) {
                const h = bar.offsetHeight || 0;
                mapView.style.setProperty('--quickbar-clearance', h > 0 ? `${h + 8}px` : '2.45rem');
            }
        }
    },

    renderFullscreenWorldMap: function(container) {
        if (!container) return;
        const cachedTpl = typeof this.getCachedTemplate === 'function' ? this.getCachedTemplate('worldmap') : null;
        container.innerHTML = cachedTpl || `
            <div class="pip-window pip-window--map relative w-full h-full bg-[#020a02] overflow-hidden flex flex-col select-none">
                <div class="worldmap-stage relative flex-1 min-h-0 w-full h-full">
                    <canvas id="world-map-canvas" class="absolute inset-0 w-full h-full block cursor-move bg-[#020a02]"></canvas>

                    <div class="worldmap-hud-tl absolute top-2 left-2 z-20 flex items-center gap-1.5 pointer-events-none">
                        <button id="worldmap-nav-eingabe" type="button" onclick="UI.oeffneNavigation()" class="action-button worldmap-hud-btn worldmap-nav-eingabe pointer-events-auto" title="Sektor-Koordinaten eingeben">🎯 ZIEL</button>
                        <button id="worldmap-poi-btn" type="button" onclick="UI.openWorldPoiWindow()" class="action-button worldmap-hud-btn pointer-events-auto" title="Entdeckte Orte und Wegpunkte">📍 ORTE</button>
                        <button id="worldmap-center-btn" type="button" onclick="UI.centerWorldMapOnPlayer()" class="action-button worldmap-hud-btn pointer-events-auto" title="Auf Spieler zentrieren" aria-label="Auf Spieler zentrieren">⌖</button>
                    </div>

                    <div class="worldmap-hud-tr absolute top-2 right-2 z-20 flex items-center gap-1 pointer-events-none">
                        <button id="worldmap-zoom-in" type="button" onclick="UI.zoomWorldMap(1.25)" class="action-button worldmap-hud-btn pointer-events-auto" title="Hineinzoomen" aria-label="Hineinzoomen">+</button>
                        <button id="worldmap-zoom-out" type="button" onclick="UI.zoomWorldMap(0.8)" class="action-button worldmap-hud-btn pointer-events-auto" title="Herauszoomen" aria-label="Herauszoomen">−</button>
                        <button type="button" onclick="if(typeof UI.showTutorial === 'function') UI.showTutorial('map')" class="action-button worldmap-hud-btn pointer-events-auto" aria-label="Karten-Hilfe">?</button>
                        <button id="worldmap-close-btn" type="button" class="action-button worldmap-hud-btn worldmap-hud-close pip-back-btn pointer-events-auto border-red-600/80 text-red-400" onclick="UI.switchView('map')" aria-label="Zurück zur Sektorkarte">ZURÜCK</button>
                    </div>

                    <div id="worldmap-active-target" class="hidden absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-auto max-w-[calc(100%-1.5rem)]" style="display: none;">
                        <div class="bg-[#021202]/95 border border-[#39ff14] px-2.5 py-0.5 shadow-[0_0_14px_rgba(57,255,20,0.35)] flex items-center gap-2 text-xs font-mono">
                            <span id="worldmap-active-target-text" class="text-[#39ff14] font-bold truncate"></span>
                            <button id="worldmap-active-target-focus" type="button" onclick="UI.focusActiveNavTarget()" class="px-1.5 py-0.5 border border-green-700 text-green-300 hover:bg-green-950 text-[10px] font-bold shrink-0">ZEIGEN</button>
                            <button id="worldmap-active-target-clear" type="button" onclick="UI.loescheNavigation()" class="px-1.5 py-0.5 border border-red-700 text-red-400 hover:bg-red-950 text-[10px] font-bold shrink-0" aria-label="Navigationsziel aufheben" title="Ziel aufheben">✕</button>
                        </div>
                    </div>

                    <div class="worldmap-gps-bar absolute bottom-2 left-0 w-full flex justify-start pointer-events-none z-20 px-2.5">
                        <div class="worldmap-gps-card bg-[#020a02]/94 border border-green-600/80 px-3 py-1 shadow-[0_0_16px_rgba(0,0,0,0.85)] text-left pointer-events-auto max-w-[calc(100%-5.5rem)]">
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
                            <div class="worldmap-confirm-actions flex flex-wrap gap-2 mt-1">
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
        const view = document.getElementById('view-container'); if(!view) return;
        const sameTab = Game.state.view === 'char' && Game.state.charTab === tab;
        const prevWrapper = sameTab ? view.querySelector('.pip-window') : null;
        const prevScrollBox = sameTab ? view.querySelector('#char-scroll-content') : null;
        const savedViewScroll = sameTab ? (view.scrollTop || 0) : 0;
        const savedWrapperScroll = prevWrapper ? (prevWrapper.scrollTop || 0) : 0;
        const savedInnerScroll = prevScrollBox ? (prevScrollBox.scrollTop || 0) : 0;

        Game.state.view = 'char';
        Game.state.charTab = tab;
        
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

        if (sameTab) {
            const restoreScroll = () => {
                if (savedViewScroll) view.scrollTop = savedViewScroll;
                if (savedWrapperScroll) wrapper.scrollTop = savedWrapperScroll;
                if (savedInnerScroll) scrollContainer.scrollTop = savedInnerScroll;
            };
            restoreScroll();
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(restoreScroll);
        } else {
            view.scrollTop = 0;
            wrapper.scrollTop = 0;
        }

        if (tab === 'stats') {
            setTimeout(() => UI.drawVaultBoy('char-silhouette-canvas'), 100);
            const charStage = document.getElementById('char-3d-stage');
            const charCanvas = document.getElementById('char-silhouette-canvas');
            const charHint = document.getElementById('char-3d-hint');
            if (charStage && typeof window.World3D !== 'undefined' && typeof window.World3D.ensureReadyForScene === 'function') {
                window.World3D.ensureReadyForScene(charStage, 'char', { subView: 'biometry' });
                const syncCharStageVis = () => {
                    const active = !charStage.classList.contains('hidden');
                    if (charCanvas) charCanvas.classList.toggle('hidden', active);
                    if (charHint) charHint.classList.toggle('hidden', !active);
                };
                syncCharStageVis();
                setTimeout(syncCharStageVis, 120);
            }
        } else if (typeof window.World3D !== 'undefined' && typeof window.World3D.unmountScene === 'function') {
            window.World3D.unmountScene();
        }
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
                        <div id="char-3d-stage" class="hidden w-[220px] sm:w-[240px] h-[270px] border border-green-800/70 bg-[#020b03] rounded overflow-hidden"></div>
                        <canvas id="char-silhouette-canvas" width="240" height="290" class="block w-[220px] sm:w-[240px] h-auto"></canvas>
                        <div id="char-3d-hint" class="hidden text-[9px] font-mono text-green-500/80 tracking-widest mt-1">⟳ ZIEHEN ZUM 360°-DREHEN</div>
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
                ${(() => {
                    const effStr = (typeof Game.getStat === 'function') ? Game.getStat('STR') : (p.stats?.STR || 5);
                    const effInt = (typeof Game.getStat === 'function') ? Game.getStat('INT') : (p.stats?.INT || 5);
                    const effAgi = (typeof Game.getStat === 'function') ? Game.getStat('AGI') : (p.stats?.AGI || 5);
                    const effEnd = (typeof Game.getStat === 'function') ? Game.getStat('END') : (p.stats?.END || 5);
                    const effCha = (typeof Game.getStat === 'function') ? Game.getStat('CHA') : (p.stats?.CHA || 5);
                    const radProtRaw = (typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('rad_resistant') * 10 : 0)
                        + (effEnd > 5 ? Math.min(20, (effEnd - 5) * 3) : 0)
                        + (typeof Game.equipBonus === 'function' ? Game.equipBonus('RAD_RESIST') + Game.equipBonus('RAD') : 0)
                        + (typeof Game.buffBonus === 'function' ? Game.buffBonus('RAD_RESIST') : 0);
                    const radProtPct = Math.min(90, Math.round(radProtRaw));
                    const chaStep = Math.max(-5, Math.min(25, effCha - 1));
                    const swiftPct = (typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('swift_learner') : 0) * 5;
                    const intXpPct = Math.max(0, effInt - 6) * 2;
                    const hcXpPct = p.hardcoreMode ? 25 : 0;
                    const totalXpPct = swiftPct + intXpPct + hcXpPct;
                    const dodgePct = Math.min(70, Math.max(0, effAgi * 3));
                    return `<div class="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1 w-full text-base bg-[#001100]/60 p-3 border border-green-800 mt-2 z-10">
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">TP</span><span class="text-[#39ff14] font-bold">${Math.round(p.hp)}/${p.maxHp}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">DEF</span><span class="text-[#39ff14] font-bold">${(typeof Game.getStat === 'function') ? Game.getStat('DEF') : 0}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">KRIT</span><span class="text-[#39ff14] font-bold">${p.critChance || 5}%</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">LOAD</span><span class="text-[#39ff14] font-bold">${p.inventory?.length || 0}/${(typeof Game.getMaxSlots === 'function') ? Game.getMaxSlots() : 20}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">RAD</span><span class="${(p.rads || 0) > 0 ? 'text-yellow-400 font-bold' : 'text-[#39ff14] font-bold'}">${Math.round(p.rads || 0)}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">RAD-SCHUTZ</span><span class="text-cyan-300 font-bold">${radProtPct}%</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">NAH-DMG</span><span class="text-[#39ff14] font-bold">+${Math.floor(effStr / 2)}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">AUSWEICH</span><span class="text-[#39ff14] font-bold">${dodgePct}%</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5 sm:col-span-2"><span class="text-green-700 text-sm tracking-wider">HANDEL (CHA)</span><span class="text-amber-300 font-bold">${chaStep >= 0 ? `-${chaStep}% Kauf / +${chaStep}% Verk.` : `+${Math.abs(chaStep)}% Aufschlag`}</span></div>
                        <div class="flex justify-between border-b border-green-900/60 py-0.5 sm:col-span-2"><span class="text-green-700 text-sm tracking-wider">XP-MOD</span><span class="text-yellow-300 font-bold">+${totalXpPct}%</span></div>
                    </div>`;
                })()}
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
        const eff = (k) => (typeof Game.getStat === 'function') ? Game.getStat(k) : (stats[k] || 5);
        const describeStat = (k, baseVal, effVal) => {
            if (k === 'STR') return `+${Math.floor(effVal / 2)} Nahkampf-DMG (Eff.) · +${baseVal} Slots (Basis) · Kraft-Türen`;
            if (k === 'PER') return `+${effVal * 5}% V.A.T.S.-Trefferbasis · Hinterhalt-Schutz · Entschärfen`;
            if (k === 'END') {
                const radRed = effVal > 5 ? Math.min(20, (effVal - 5) * 3) : 0;
                return `+${effVal * 10} Max-HP · -${radRed}% RAD-Dosis · Ausdauer`;
            }
            if (k === 'CHA') {
                const step = Math.max(-5, Math.min(25, effVal - 1));
                const compPct = effVal > 5 ? Math.min(60, (effVal - 5) * 4) : 0;
                return `Preise ${step >= 0 ? `-${step}%/+${step}%` : `+${Math.abs(step)}%`} · +${compPct}% Begleiter-DMG`;
            }
            if (k === 'INT') {
                const xpPct = Math.max(0, effVal - 6) * 2;
                const cookPct = (Math.max(0, effVal - 5) * 0.8).toFixed(1).replace(/\.0$/, '');
                return `+${xpPct}% Bonus-XP (ab INT 7) · -${cookPct}% Koch-Verschmoren · Hacking`;
            }
            if (k === 'AGI') {
                const dodgePct = Math.min(70, Math.max(0, effVal * 3));
                const fleePct = Math.round(Math.max(0.35, Math.min(0.90, 0.50 + (effVal - 5) * 0.03)) * 100);
                return `Feind-Treffer -${dodgePct}% · ${fleePct}% Fluchtchance · Sprint`;
            }
            if (k === 'LUC') return `+${effVal}% Basis-Krit · Würfelspiel & Beute-Chancen`;
            return '';
        };

        let html = `<div class="text-center mb-4 border border-green-800 bg-[#001100]/60 py-3 px-3">
            <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase mb-1">Verfügbare S.P.E.C.I.A.L.-Punkte</div>
            <div class="text-5xl font-bold leading-none ${points > 0 ? 'text-yellow-400' : 'text-green-900'}">${points}</div>
            <div class="text-[11px] font-mono text-green-500/90 mt-1.5">Soft-Cap ab 10 (2 Pkt pro Stufe · Max 20) · Neuverteilung in jeder Klinik</div>
        </div><div class="space-y-2">`;
        for (let key in labels) {
            const val = stats[key] || 1;
            const effVal = eff(key);
            const bonus = effVal - val;
            const cost = (val >= 10) ? 2 : 1;
            const canAfford = points >= cost;
            const isMaxed = val >= 20;
            const canBulk5 = !isMaxed && val <= 5 && points >= 5;
            let btnHtml = '';
            if (canBulk5) {
                btnHtml += `<button type="button" onclick="Game.upgradeStat('${key}', event, 5)" title="+5 Punkte verteilen" class="px-2 h-10 bg-green-950 text-cyan-300 border border-cyan-600 font-bold text-xs rounded hover:bg-cyan-500 hover:text-black">+5</button>`;
            }
            if (!isMaxed && canAfford) {
                 btnHtml += `<button type="button" onclick="Game.upgradeStat('${key}', event)" title="Kosten: ${cost} Punkt${cost > 1 ? 'e' : ''}" class="px-2.5 min-w-[2.5rem] h-10 bg-green-900 text-green-400 border border-green-500 font-bold text-base rounded hover:bg-green-500 hover:text-black">${cost > 1 ? '+1 <span class="text-[10px]">(2)</span>' : '+'}</button>`;
            } else if (!isMaxed && !canAfford && points > 0) {
                 btnHtml += `<div class="px-2 min-w-[2.5rem] h-10 flex items-center justify-center border border-red-900 text-red-700 font-bold bg-black opacity-50 cursor-not-allowed text-xs" title="Benötigt ${cost} Punkte">${cost} Pkt</div>`;
            } else if (isMaxed) {
                 btnHtml += `<span class="text-[10px] font-mono border border-yellow-700 text-yellow-400 px-1.5 py-0.5">MAX</span>`;
            }
            const bonusBadge = bonus !== 0
                ? `<span class="text-xs font-mono ${bonus > 0 ? 'text-cyan-300' : 'text-red-400'}">(${bonus > 0 ? '+' : ''}${bonus} = <b>${effVal}</b>)</span>`
                : '';
            html += `<div class="bg-[#001100]/60 px-3 py-2 border border-green-800 space-y-1">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-baseline gap-2 min-w-0">
                        <span class="text-3xl font-bold text-[#39ff14] leading-none">${key}</span>
                        <span class="text-sm text-green-600 tracking-widest uppercase truncate">${labels[key]}</span>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                        ${bonusBadge}
                        <span class="text-3xl font-bold text-[#39ff14] leading-none">${val}</span>
                        ${btnHtml}
                    </div>
                </div>
                <div class="text-[11px] font-mono text-green-300/85 pl-1 border-l-2 border-green-800/80">${describeStat(key, val, effVal)}</div>
            </div>`;
        }
        container.innerHTML = html + '</div>';
    },

    renderPerksList: function(container) {
        const perks = window.GameData.perks || [];
        const myPerks = Game.state.perks || {};
        const points = Game.state.perkPoints || 0;
        const activeFilter = this._perkFilter || 'all';
        const counts = {
            all: perks.length,
            combat: perks.filter(p => p.cat === 'combat').length,
            survival: perks.filter(p => p.cat === 'survival').length,
            craft: perks.filter(p => p.cat === 'craft').length
        };
        const filterBtns = [
            { id: 'all', label: `ALLE (${counts.all})` },
            { id: 'combat', label: `⚔️ KAMPF (${counts.combat})` },
            { id: 'survival', label: `🛡️ ÜBERLEBEN (${counts.survival})` },
            { id: 'craft', label: `🔧 HANDWERK & BEUTE (${counts.craft})` }
        ];
        const catLabels = { combat: '⚔️ KAMPF', survival: '🛡️ ÜBERLEBEN', craft: '🔧 HANDWERK' };

        let html = `<div class="text-center mb-3 border border-green-800 bg-[#020d02] py-3 px-3">
            <div class="text-[10px] tracking-[0.3em] text-green-600 uppercase mb-1">Verfügbare Perk-Punkte</div>
            <div class="text-5xl font-bold leading-none ${points > 0 ? 'text-yellow-400' : 'text-green-900'}">${points}</div>
            <div class="text-[11px] font-mono text-green-500/90 mt-1.5">1 Perk-Punkt alle 2 Level (Stufe 2, 4, 6, …) · Neuverteilung in jeder Klinik</div>
        </div>
        <div class="flex flex-wrap gap-1.5 mb-3 text-[11px] font-mono">
            ${filterBtns.map(b => `<button type="button" data-perk-filter="${b.id}" class="px-2 py-1 border ${activeFilter === b.id ? 'border-[#39ff14] bg-[#39ff14] text-black font-bold' : 'border-green-800 text-green-400 hover:border-[#39ff14]'}">${b.label}</button>`).join('')}
        </div>
        <div class="space-y-2">`;

        perks.forEach(p => {
            const cur = myPerks[p.id] || 0;
            const maxLvl = p.max || 5;
            const canBuy = points > 0 && cur < maxLvl && Game.state.lvl >= (p.minLvl || 1);
            const hide = activeFilter !== 'all' && p.cat !== activeFilter;
            const catTag = catLabels[p.cat] || '';
            html += `<div data-perk-card="${p.cat || 'all'}" class="p-3 border ${cur > 0 ? 'border-green-600 bg-[#020d02]' : 'border-green-900/50 bg-[#010701]'} ${hide ? 'hidden' : ''}">
                <div class="flex justify-between items-start gap-2">
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-bold text-yellow-400 text-lg">${p.icon || ''} ${p.name}</span>
                            ${catTag ? `<span class="text-[10px] font-mono border border-green-800 px-1.5 py-0.5 text-green-400">${catTag}</span>` : ''}
                        </div>
                        <div class="text-xs ${cur > 0 ? 'text-[#39ff14] font-bold' : 'text-green-600'}">Rang: ${cur}/${maxLvl}</div>
                    </div>
                    <button type="button" class="action-button px-3 py-1 text-xs font-bold shrink-0 ${canBuy ? 'border-yellow-500 text-yellow-400' : 'border-green-900 text-green-800'}" style="min-height: 2rem; margin: 0;" ${canBuy ? `onclick="Game.choosePerk('${p.id}')"` : 'disabled'}>
                        ${cur >= maxLvl ? 'MAX' : 'LERNEN'}
                    </button>
                </div>
                <div class="text-xs text-green-300/85 mt-1">${p.desc}</div>
            </div>`;
        });
        container.innerHTML = html + '</div>';

        container.querySelectorAll('[data-perk-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                this._perkFilter = btn.dataset.perkFilter || 'all';
                this.renderPerksList(container);
            });
        });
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

        const isHeavy = Boolean(eq.body && ['power_armor', 'power_armor_t51', 'combat_armor', 'metal_armor', 'synth_armor'].includes(eq.body.id));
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
        this.charSelectMode = true;
        this.selectedSlot = -1;
        const sourceSaves = saves && typeof saves === 'object' ? saves : {};
        const coopBlocked = Boolean(
            (typeof window !== 'undefined' && window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) ||
            (typeof window !== 'undefined' && window.CoopSaveGuard && window.CoopSaveGuard.isLocked())
        );

        let displaySaves = {};
        if (coopBlocked) {
            for (let i = 0; i < 5; i++) {
                if (sourceSaves[i]) displaySaves[i] = sourceSaves[i];
            }
        } else {
            const alive = [];
            const dead = [];
            for (let i = 0; i < 5; i++) {
                const s = sourceSaves[i];
                if (!s || s._deleted) continue;
                const isDead = (s.hp !== undefined && s.hp <= 0) || s.isGameOver === true;
                if (isDead) dead.push({ from: i, save: s });
                else alive.push({ from: i, save: s });
            }
            const ordered = alive.concat(dead);
            const movedFromSlots = [];
            let hasMoved = false;
            ordered.forEach((entry, targetIdx) => {
                if (targetIdx >= 5) return;
                if (entry.from !== targetIdx) {
                    hasMoved = true;
                    movedFromSlots.push(entry.from);
                }
                entry.save.saveSlot = targetIdx;
                displaySaves[targetIdx] = entry.save;
            });
            if (hasMoved && typeof Network !== 'undefined' && Network.active && Network.myId && Network.sessionId && Network.db && typeof Network.compactSlots === 'function') {
                Network.compactSlots(displaySaves, movedFromSlots).catch(() => {});
            }
        }

        this.currentSaves = displaySaves;
        if(this.els?.loginScreen) this.els.loginScreen.style.display = 'none';
        // Hier ist noch niemand im Spiel - der AFK-Schutz darf nicht laufen,
        // sonst loggt er waehrend der Charakterwahl aus.
        if (typeof UI !== 'undefined' && UI.stoppeAfkSchutz) UI.stoppeAfkSchutz();
        if(this.els?.charSelectScreen) this.els.charSelectScreen.style.display = 'flex';
        if(this.els?.charSlotsList) this.els.charSlotsList.innerHTML = '';
        if(typeof this.syncCharCoopRecoveryBanner === 'function') this.syncCharCoopRecoveryBanner(displaySaves);

        const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

        if (!this.deleteSaveSlot) {
            this.deleteSaveSlot = async function(index) {
                if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
                if (typeof Network !== 'undefined' && Network.active && Network.myId) {
                    try { await Network.deleteSlot(index); }
                    catch (e) { if (this.els?.loginStatus) this.els.loginStatus.textContent = 'LÖSCHEN FEHLGESCHLAGEN: ' + e.message; return; }
                    if (Network.db && Network.myId) {
                        try {
                            const snap = await Network.db.ref('saves/' + Network.myId).once('value');
                            const fresh = snap.val() || {};
                            for (const k of Object.keys(fresh)) if (fresh[k] && fresh[k]._deleted) delete fresh[k];
                            this.selectedSlot = -1;
                            this.renderCharacterSelection(fresh);
                            return;
                        } catch (_err) { /* Fallback unten */ }
                    }
                } else if (typeof Game.deleteSave === 'function') {
                    Game.deleteSave(index);
                } else {
                    localStorage.removeItem('save_' + index);
                    localStorage.removeItem('slot_' + index);
                    localStorage.removeItem('wasteland_save_' + index);
                    localStorage.removeItem('vault_save_' + index);
                }
                const remaining = { ...(this.currentSaves || {}) };
                delete remaining[index];
                this.selectedSlot = -1;
                this.renderCharacterSelection(remaining);
            };
        }

        let activeCount = 0;
        let firstEmptyRendered = false;
        const biomeLabels = {
            wasteland: 'Ödland',
            desert: 'Wüste',
            forest: 'Wald',
            jungle: 'Dschungel',
            swamp: 'Sumpf',
            mountain: 'Gebirge',
            city: 'Ruinenstadt'
        };
        const dungeonLabels = {
            market: 'Supermarkt',
            cave: 'Höhle',
            military: 'Militärbunker',
            raider: 'Raider-Lager',
            tower: 'Funkturm'
        };

        const isSaveLocked = Boolean(typeof window !== 'undefined' && window.CoopSaveGuard && window.CoopSaveGuard.isLocked());

        for (let i = 0; i < 5; i++) {
            const slot = document.createElement('div');
            slot.setAttribute('aria-expanded', 'false');
            const save = displaySaves[i];
            
            if (save) {
                const isDead = (save.hp !== undefined && save.hp <= 0) || save.isGameOver === true;
                if (!isDead) activeCount++;
                
                if (isDead) {
                    slot.className = "char-slot flex flex-col w-full text-left border-2 border-red-800 bg-[#120404] relative";
                    slot.innerHTML = `
                        <div class="flex justify-between items-center w-full gap-2">
                            <div class="flex flex-col z-10 min-w-0">
                                <span class="text-lg text-red-400 font-bold truncate">☠️ ${esc(save.playerName || 'UNBEKANNT')}${save.hardcoreMode ? ' <span class="text-xs text-amber-300 font-mono">[💀 HART]</span>' : ''}</span>
                                <span class="text-xs text-red-300/80 font-mono">VERSTORBEN · Level ${Number(save.lvl || 1)}</span>
                            </div>
                            <button type="button" class="char-slot-toggle" aria-label="Details ein-/ausblenden" onclick="UI.toggleCharSlot(${i}, event)">▸</button>
                        </div>
                        <div class="char-slot-details">
                            <div class="text-[11px] font-mono text-red-300/80">Diese Akte ist gefallen. Platz kann freigegeben werden.</div>
                            <div class="char-slot-actions">
                                <button type="button" onclick="event.stopPropagation(); UI.deleteSaveSlot(${i})" ${isSaveLocked ? 'disabled' : ''} class="action-button flex-1 border-red-500 text-red-400 font-bold px-3 text-xs" style="min-height: 2.1rem;">
                                    LÖSCHEN
                                </button>
                            </div>
                        </div>
                    `;
                    slot.onclick = () => { if(typeof this.selectSlot === 'function') this.selectSlot(i); };
                } else {
                    const lvl = Math.max(1, Number(save.lvl || 1));
                    const xp = Math.max(0, Number(save.xp || 0));
                    const nextXp = (typeof Game !== 'undefined' && typeof Game.expToNextLevel === 'function')
                        ? Game.expToNextLevel(lvl)
                        : (lvl * 100);
                    const xpPct = Math.max(0, Math.min(100, Math.round((xp / Math.max(1, nextXp)) * 100)));
                    const maxHp = Math.max(1, Number(save.maxHp || save.hp || 100));
                    const hp = Math.max(0, Math.min(maxHp, Number(save.hp !== undefined ? save.hp : maxHp)));
                    const hpPct = Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100)));
                    const rads = Math.max(0, Number(save.rads || 0));
                    const hpBarColor = hpPct > 55 ? '#39ff14' : (hpPct > 25 ? '#eab308' : '#ef4444');

                    const hasSector = save.sector && Number.isFinite(Number(save.sector.x)) && Number.isFinite(Number(save.sector.y));
                    const sx = hasSector ? Number(save.sector.x) : null;
                    const sy = hasSector ? Number(save.sector.y) : null;
                    const secTag = hasSector ? `Sektor [${sx},${sy}]` : 'Sektor [?]';
                    const isDungeon = Number(save.dungeonLevel || 0) > 0;
                    let locIcon = '📍';
                    let locLabel = secTag;
                    if (isDungeon) {
                        locIcon = '🕳️';
                        const dName = dungeonLabels[save.dungeonType] || 'Dungeon';
                        locLabel = `${dName} Eb.${Number(save.dungeonLevel)} · ${secTag}`;
                    } else {
                        const zoneName = String(save.zone || '').trim();
                        const biomeName = biomeLabels[save.currentBiome] || 'Ödland';
                        const area = (zoneName && zoneName !== 'Ödland') ? zoneName : biomeName;
                        locLabel = `${area} · ${secTag}`;
                        if (save.camp && save.camp.sector && hasSector &&
                            Number(save.camp.sector.x) === sx && Number(save.camp.sector.y) === sy) {
                            locIcon = '⛺';
                        }
                    }

                    const caps = Math.max(0, Number(save.caps || 0)).toLocaleString('de-DE');
                    const wpnName = (save.equip && save.equip.weapon && ((save.equip.weapon.props && save.equip.weapon.props.name) || save.equip.weapon.name)) || 'Fäuste';
                    const bodyName = (save.equip && save.equip.body && ((save.equip.body.props && save.equip.body.props.name) || save.equip.body.name)) || '';
                    const kills = Math.max(0, Number(save.kills || 0));
                    const openPts = Math.max(0, Number(save.statPoints || 0)) + Math.max(0, Number(save.perkPoints || 0));
                    const compId = save.companion && save.companion.id;
                    const compDef = (compId && typeof window !== 'undefined' && window.CompanionSystem && typeof window.CompanionSystem.getDef === 'function')
                        ? window.CompanionSystem.getDef(compId)
                        : null;

                    slot.className = "char-slot flex flex-col w-full text-left";
                    slot.innerHTML = `
                        <div class="flex items-center justify-between gap-2 w-full">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <div class="char-lvl-badge w-10 h-10 shrink-0 rounded-sm border border-green-500/80 bg-black/80 flex flex-col items-center justify-center leading-none shadow-[inset_0_0_8px_rgba(57,255,20,0.2)]">
                                    <span class="text-[9px] font-mono text-green-400 tracking-wider">LVL</span>
                                    <span class="text-base font-bold text-[#39ff14]">${lvl}</span>
                                </div>
                                <div class="min-w-0">
                                    <div class="flex items-center gap-1.5 flex-wrap">
                                        <span class="text-lg sm:text-xl text-yellow-300 font-bold tracking-wide truncate">${esc(save.playerName || 'BEWOHNER')}</span>
                                        ${save.hardcoreMode ? '<span class="px-1.5 py-0.5 text-[10px] font-mono font-bold border border-amber-500/80 bg-amber-950/60 text-amber-300 rounded-sm">💀 HART</span>' : ''}
                                        ${openPts > 0 ? `<span class="px-1.5 py-0.5 text-[10px] font-mono font-bold border border-yellow-400/80 bg-yellow-950/60 text-yellow-200 rounded-sm animate-pulse">⭐ +${openPts} PKT</span>` : ''}
                                    </div>
                                    <div class="text-xs font-mono text-green-300/90 truncate">${locIcon} ${esc(locLabel)}</div>
                                </div>
                            </div>
                            <button type="button" class="char-slot-toggle" aria-label="Details ein-/ausblenden" onclick="UI.toggleCharSlot(${i}, event)">▸</button>
                        </div>
                        <div class="char-slot-details">
                            <div class="grid grid-cols-2 gap-2 w-full text-[11px] font-mono">
                                <div>
                                    <div class="flex justify-between text-green-300/90 mb-0.5">
                                        <span>TP ${hp}/${maxHp}</span>
                                        ${rads > 0 ? `<span class="text-amber-300">☢️ ${rads}</span>` : `<span class="text-green-500">${hpPct}%</span>`}
                                    </div>
                                    <div class="char-bar-track"><div class="char-bar-fill" style="width:${hpPct}%; background:${hpBarColor};"></div></div>
                                </div>
                                <div>
                                    <div class="flex justify-between text-yellow-200/90 mb-0.5">
                                        <span>EXP ${xp.toLocaleString('de-DE')}/${nextXp.toLocaleString('de-DE')}</span>
                                        <span class="text-yellow-400">${xpPct}%</span>
                                    </div>
                                    <div class="char-bar-track"><div class="char-bar-fill" style="width:${xpPct}%; background:linear-gradient(90deg,#16a34a,#facc15);"></div></div>
                                </div>
                            </div>
                            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono text-green-200/90">
                                <span class="px-1.5 py-0.5 border border-green-800/80 bg-black/70 rounded-sm">🪙 ${caps} KK</span>
                                <span class="px-1.5 py-0.5 border border-green-800/80 bg-black/70 rounded-sm truncate max-w-[12rem]">⚔️ ${esc(wpnName)}</span>
                                ${bodyName ? `<span class="px-1.5 py-0.5 border border-green-800/80 bg-black/70 rounded-sm truncate max-w-[10rem]">🛡️ ${esc(bodyName)}</span>` : ''}
                                ${kills > 0 ? `<span class="px-1.5 py-0.5 border border-green-800/80 bg-black/70 rounded-sm">💀 ${kills}</span>` : ''}
                                ${compDef ? `<span class="px-1.5 py-0.5 border border-cyan-700/70 bg-cyan-950/40 text-cyan-200 rounded-sm">${esc(compDef.icon || '🐾')} ${esc(compDef.name.split(' ')[0])}</span>` : ''}
                            </div>
                            <div class="char-slot-actions">
                                <button type="button" class="action-button flex-1 px-3 text-xs sm:text-sm font-bold border-[#39ff14] text-[#39ff14]" style="min-height: 2.2rem;" onclick="event.stopPropagation(); UI.selectedSlot = ${i}; UI.triggerCharSlot();">START ▶</button>
                                <button type="button" class="action-button px-3 text-xs font-bold border-red-500 text-red-400 shrink-0" style="min-height: 2.2rem;" ${isSaveLocked ? 'disabled' : ''} onclick="event.stopPropagation(); UI.selectedSlot = ${i}; UI.triggerDeleteSlot();">LÖSCHEN</button>
                            </div>
                        </div>
                    `;
                    slot.onclick = () => { if(typeof this.selectSlot === 'function') this.selectSlot(i); };
                }
            } else {
                if (!firstEmptyRendered) {
                    firstEmptyRendered = true;
                    slot.className = "char-slot char-slot-empty-primary flex flex-col w-full text-left group";
                    slot.innerHTML = `
                        <div class="flex items-center justify-between gap-2 w-full">
                            <div class="flex items-center gap-2 min-w-0">
                                <span class="text-sm sm:text-base font-bold text-[#39ff14] group-hover:text-yellow-300 truncate">+ FREIER PLATZ · NEU</span>
                                <span class="text-[11px] font-mono text-green-400/75 shrink-0">SLOT ${i + 1}/5</span>
                            </div>
                            <button type="button" class="char-slot-toggle" aria-label="Erstellen ein-/ausblenden" onclick="UI.toggleCharSlot(${i}, event)">▸</button>
                        </div>
                        <div class="char-slot-details">
                            <span class="text-[11px] font-mono text-green-400/80">Slot ${i + 1} von 5 · Name, S.P.E.C.I.A.L. &amp; Modus wählen</span>
                            <div class="char-slot-actions">
                                <button type="button" class="action-button flex-1 px-3 text-xs sm:text-sm font-bold border-[#39ff14] text-[#39ff14]" style="min-height: 2.2rem;" onclick="event.stopPropagation(); UI.selectedSlot = ${i}; UI.triggerCharSlot();">ERSTELLEN ＋</button>
                            </div>
                        </div>
                    `;
                } else {
                    slot.className = "char-slot char-slot-empty-compact flex flex-col w-full text-left group";
                    slot.innerHTML = `
                        <div class="flex items-center justify-between gap-2 w-full">
                            <span class="text-xs font-mono text-green-500/80 group-hover:text-yellow-300">+ FREIER PLATZ · SLOT ${i + 1}/5</span>
                            <button type="button" class="char-slot-toggle" aria-label="Erstellen ein-/ausblenden" onclick="UI.toggleCharSlot(${i}, event)">▸</button>
                        </div>
                        <div class="char-slot-details">
                            <span class="text-[11px] font-mono text-green-400/80">Slot ${i + 1} von 5 · Name, S.P.E.C.I.A.L. &amp; Modus wählen</span>
                            <div class="char-slot-actions">
                                <button type="button" class="action-button flex-1 px-3 text-xs sm:text-sm font-bold border-[#39ff14] text-[#39ff14]" style="min-height: 2.2rem;" onclick="event.stopPropagation(); UI.selectedSlot = ${i}; UI.triggerCharSlot();">ERSTELLEN ＋</button>
                            </div>
                        </div>
                    `;
                }
                slot.onclick = () => { if(typeof this.selectSlot === 'function') this.selectSlot(i); };
            }
            if(this.els.charSlotsList) this.els.charSlotsList.appendChild(slot);
        }

        const counterEl = typeof document !== 'undefined' ? document.getElementById('char-slot-counter') : null;
        if (counterEl) {
            counterEl.textContent = `${activeCount} / 5 AKTEN`;
        }
        if (this.els?.btnCharDeleteAction) {
            this.els.btnCharDeleteAction.disabled = true;
            this.els.btnCharDeleteAction.classList.add('opacity-50', 'cursor-not-allowed');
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
    }
});
