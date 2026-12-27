// [2026-01-13 18:00:00] ui_render_core.js - Added AFK Check (Fix for Char Select)

(() => {
const _templateCache = new Map();
const _templateInflight = new Map();

Object.assign(UI, {

    clearTemplateCache: function() {
        _templateCache.clear();
        _templateInflight.clear();
    },

    getCachedTemplate: function(name, ver) {
        if (!name) return null;
        if (ver !== undefined && ver !== null) {
            return _templateCache.get(`${name}:${ver}`) || null;
        }
        for (const [k, v] of _templateCache.entries()) {
            if (k.startsWith(`${name}:`)) return v;
        }
        return null;
    },

    mountMapView: function(container) {
        if (!container) return;
        container.innerHTML = `<div id="map-view" class="w-full h-full flex justify-center items-center bg-black relative"><canvas id="game-canvas" class="w-full h-full object-contain" style="image-rendering: pixelated;"></canvas><!-- Navigationspfeil direkt unter dem Radar oben rechts (ohne redundante Weltkugel-/Koordinaten-Pill) --><div class="sector-hud-top no-joystick absolute top-[98px] sm:top-[118px] right-3 flex flex-col items-end gap-1 z-20"><button id="nav-pfeil" onclick="UI.oeffneNavigation()" class="hidden shrink-0 bg-black/85 border border-[#39ff14] rounded px-1.5 py-0.5 sm:py-1 items-center gap-1 shadow-[0_0_8px_rgba(57,255,20,0.45)] cursor-pointer hover:border-yellow-400" title="Navigation" style="display: none;"><canvas width="26" height="26" class="block"></canvas><span data-nav-text class="text-[11px] font-bold text-[#39ff14] tracking-wider leading-none whitespace-nowrap"></span></button><div id="hud-elevation-badge" class="hidden shrink-0 bg-black/90 border border-yellow-500/80 rounded px-1.5 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold text-yellow-300 tracking-wider leading-none shadow-[0_0_8px_rgba(250,204,21,0.3)] whitespace-nowrap pointer-events-none" title="Erhöhte Position: +2 Felder Sichtradius, +10% Fernkampf-V.A.T.S. und -30% bodennahe RAD-Wolken">▲ ANHÖHE</div><div id="hud-anomaly-badge" class="hidden shrink-0 bg-black/90 border border-cyan-500/80 rounded px-1.5 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold text-cyan-300 tracking-wider leading-none shadow-[0_0_8px_rgba(34,211,238,0.3)] whitespace-nowrap pointer-events-none"></div></div><div class="sector-hud-stack absolute inset-3 flex flex-col justify-between items-start gap-2 z-20 pointer-events-none"><div id="city-hub-banner" class="hidden no-joystick pointer-events-auto bg-black/90 border-2 border-cyan-500/80 rounded px-2.5 py-1 shadow-[0_0_14px_rgba(34,211,238,0.35)] flex flex-wrap items-center gap-2 max-w-[78vw]"><span data-city-label class="text-xs sm:text-sm font-vt323 font-bold tracking-wider text-cyan-300 uppercase whitespace-nowrap">STADT</span><button type="button" data-city-menu class="action-button px-2 py-0.5 text-[11px] border-yellow-500/80 text-yellow-300" title="Schnell-Menü dieser Stadt öffnen">📋 MENÜ</button><button type="button" data-city-exit class="action-button px-2 py-0.5 text-[11px] border-red-500/80 text-red-300" title="Stadt verlassen und ins Ödland zurückkehren">🚪 VERLASSEN</button></div><div id="hud-vault-network-bar" class="hidden no-joystick pointer-events-auto bg-black/90 border-2 border-cyan-500 rounded px-2.5 py-1 shadow-lg flex flex-wrap items-center gap-2 max-w-[82vw]"></div><button id="btn-camp-overlay" type="button" class="hidden pointer-events-auto bg-black/90 border-2 border-green-500 text-green-500 px-2.5 py-1.5 hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(57,255,20,0.4)] cursor-pointer flex flex-col items-center"><span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">BAUEN</span></button><div id="hud-mission-tracker" role="button" tabindex="0" class="hidden mt-auto" onclick="UI.toggleView('quests')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();UI.toggleView('quests');}" title="Missionen öffnen"></div></div><button id="city-hub-interact" type="button" class="hidden no-joystick pointer-events-auto absolute bottom-16 sm:bottom-[60px] left-1/2 -translate-x-1/2 z-20 bg-black/95 border-2 border-[#39ff14] text-[#39ff14] px-3.5 py-1.5 rounded font-mono text-xs sm:text-sm font-bold tracking-wider shadow-[0_0_16px_rgba(57,255,20,0.5)] hover:bg-green-950/80 whitespace-nowrap"></button><div id="hud-quickbar" class="no-joystick absolute bottom-3 left-3 sm:left-1/2 sm:-translate-x-1/2 z-20 flex flex-wrap items-center gap-1 pointer-events-auto"></div><div id="map-zoom-hud" class="no-joystick absolute bottom-3 right-3 z-20 flex flex-col items-end gap-1 pointer-events-none"><div id="map-tile-tooltip" class="hidden px-2 py-0.5 bg-black/90 border border-green-700 text-[#39ff14] font-mono text-xs rounded shadow-[0_0_8px_rgba(57,255,20,0.3)] whitespace-nowrap"></div><div class="flex items-center gap-1 pointer-events-auto bg-black/85 border border-green-700/80 rounded px-1 py-0.5 shadow-[0_0_10px_rgba(0,0,0,0.6)]"><button type="button" onclick="UI.zoomSectorMap(-0.15)" class="map-zoom-btn px-1.5 py-0.5 text-sm font-bold text-[#39ff14] hover:bg-green-900/60 rounded" title="Herauszoomen (-)" aria-label="Karte herauszoomen">−</button><button type="button" id="btn-map-zoom-reset" onclick="UI.resetSectorMapZoom()" class="map-zoom-btn px-1 py-0.5 text-xs font-mono font-bold text-green-300 hover:bg-green-900/60 rounded" title="Zoom zurücksetzen (0)" aria-label="Zoom zurücksetzen">1.0×</button><button type="button" onclick="UI.zoomSectorMap(0.15)" class="map-zoom-btn px-1.5 py-0.5 text-sm font-bold text-[#39ff14] hover:bg-green-900/60 rounded" title="Hineinzoomen (+)" aria-label="Karte hineinzoomen">+</button></div></div></div>`;
    },

    updateVaultNetworkHud: function() {
        const bar = document.getElementById('hud-vault-network-bar');
        const st = typeof Game !== 'undefined' ? Game.state : null;
        if (!st) {
            if (bar) bar.classList.add('hidden');
            return;
        }
        const isVnType = st.view === 'map' && (st.dungeonLevel || 0) > 0 && typeof st.dungeonType === 'string' && ['vault22', 'vault99', 'vault51', 'vault00', 'vault77'].includes(st.dungeonType);
        if (isVnType && !window.VaultNetwork && typeof this.loadSocialChunk === 'function' && !this._loadingVnSocial) {
            this._loadingVnSocial = true;
            this.loadSocialChunk().then(() => {
                this._loadingVnSocial = false;
                if (typeof Game !== 'undefined' && Game.renderStaticMap) Game.renderStaticMap();
                this.updateVaultNetworkHud();
            }).catch(() => { this._loadingVnSocial = false; });
        }
        if (!bar) return;
        const hud = (isVnType && window.VaultNetwork && typeof window.VaultNetwork.getHudState === 'function')
            ? window.VaultNetwork.getHudState(st)
            : null;
        if (!hud) {
            bar.classList.add('hidden');
            bar.innerHTML = '';
            return;
        }
        bar.className = `no-joystick pointer-events-auto bg-black/90 border-2 rounded px-2.5 py-1 shadow-lg flex flex-wrap items-center gap-2 max-w-[82vw] ${hud.badgeCls || 'border-cyan-500 text-cyan-300'}`;
        bar.innerHTML = '';
        const span = document.createElement('span');
        span.className = 'text-xs font-mono font-bold tracking-wider whitespace-nowrap';
        span.textContent = hud.primaryText;
        bar.appendChild(span);
        if (hud.phaseBtn) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = hud.phaseBtn.disabled
                ? 'action-button px-2 py-0.5 text-[11px] border-gray-600 text-gray-500 cursor-not-allowed'
                : 'action-button px-2 py-0.5 text-[11px] border-cyan-400 text-cyan-200 hover:bg-cyan-950/60';
            btn.textContent = hud.phaseBtn.label;
            btn.title = hud.phaseBtn.title || '';
            btn.disabled = Boolean(hud.phaseBtn.disabled);
            btn.onclick = () => window.VaultNetwork && window.VaultNetwork.toggleTimePhase(Game);
            bar.appendChild(btn);
        }
        if (hud.actionBtn) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'action-button px-2 py-0.5 text-[11px] border-[#39ff14] text-[#39ff14] hover:bg-green-950/60';
            btn.textContent = hud.actionBtn.label;
            btn.onclick = () => window.VaultNetwork && window.VaultNetwork.performContextAction(Game);
            bar.appendChild(btn);
        }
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

        const qb = (attr, oc, title, cls, icon, label, dis = false) =>`<button type="button" ${attr} ${dis ? 'disabled' : ''} onclick="${oc}" title="${title}" class="hud-quickbar-btn px-2 py-1 text-xs font-mono font-bold border rounded bg-black/85 transition-colors ${cls}"><span class="hud-qb-icon" aria-hidden="true">${icon}</span><span class="hud-qb-label">${label}</span></button>`;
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
    
    update: function(force) {
        // --- AFK-SCHUTZ (muss VOR dem Game.state-Check stehen) ---
        // Die Pruefung sitzt hier und nicht in einem eigenen Timer: update()
        // laeuft ohnehin im Takt, und ein Timer, den ein schlafender Tab
        // anhaelt, wuerde die Zeit nach dem Aufwachen falsch messen.
        //
        // Was hier steht, ist die ganze Logik: nach fuenf Minuten Stille ein
        // Fenster mit Countdown, nach weiteren 60 Sekunden der Logout. Das
        // Frueher-war-es-ein-stiller-Abbruch. Siehe src/ui/ui_afk.js.
        if (typeof AFK !== 'undefined' && AFK.pruefen) AFK.pruefen();
        if (typeof this.syncGhostTownState === 'function') this.syncGhostTownState();
        // -----------------------------------------------------

        if (!Game.state) return;

        const now = Date.now();
        const showDetailedXp = Boolean(this._xpDetailActive && (!this._xpDetailUntil || now < this._xpDetailUntil));
        const buffActive = Boolean(Game.state.buffEndTime && now < Game.state.buffEndTime);
        const onlineCount = (typeof Network !== 'undefined' && Network.active)
            ? Object.keys(Network.otherPlayers || {}).length + 1
            : 0;
        const inv = Array.isArray(Game.state.inventory) ? Game.state.inventory : [];
        let invSum = 0;
        let hasCampKit = false;
        for (let i = 0; i < inv.length; i++) {
            const it = inv[i];
            if (!it) continue;
            invSum += (Number(it.count) || 1);
            if (it.id === 'camp_kit') hasCampKit = true;
        }
        const weapon = Game.state.equip && Game.state.equip.weapon;
        const weaponDef = weapon && Game.items && Game.items[weapon.id];
        const ammoType = weapon && (weapon.ammoType || (weaponDef && weaponDef.ammoType));
        const ammoCount = ammoType ? inv.reduce((sum, item) => sum + (item && item.id === ammoType ? (Number(item.count) || 0) : 0), 0) : 0;
        const navObj = (typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function')
            ? Navigation.stand()
            : (Game.state.nav || null);
        const navSig = navObj ? `${navObj.x},${navObj.y},${navObj.type || ''},${navObj.tileX || ''},${navObj.tileY || ''}` : '';
        const secSig = Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '';
        const posSig = Game.state.player ? `${Game.state.player.x},${Game.state.player.y}` : '';
        const campSig = Game.state.camp && Game.state.camp.sector ? `${Game.state.camp.sector.x},${Game.state.camp.sector.y}` : '';
        const quickSig = Array.isArray(Game.state.quickbar) ? Game.state.quickbar.join(',') : '';
        const aqSig = (Game.state.activeQuests || []).map(q => q ? `${q.id}:${q.progress || 0}` : '').join(',');
        const qUnread = (Game.state.quests || []).filter(q => q && !q.read).length;
        const displayName = Game.state.playerName || (typeof Network !== 'undefined' ? Network.myDisplayName : "SURVIVOR");

        const dunAnomSig = (Game.state.dungeonLevel > 0 && window.DungeonMechanisms && typeof window.DungeonMechanisms.getAnomaly === 'function')
            ? (() => { const a = window.DungeonMechanisms.getAnomaly(Game.state); return a ? `${a.id}:${a.stabilized ? 1 : 0}` : ''; })()
            : '';
        const plasmaSig = Number(Game.state._plasmaOverchargeTurns) || 0;

        const hudSig = [
            Game.state.view || '', displayName, Game.state.lvl, Math.round(Game.state.hp),
            Math.round(Game.state.maxHp), Math.round(Game.state.rads || 0), Math.floor(Game.state.xp || 0),
            Game.state.caps, ammoType || '', ammoCount, Game.state.statPoints || 0, Game.state.perkPoints || 0,
            hasCampKit ? 1 : 0, campSig, navSig, secSig, posSig, Game.state.zone || '',
            Game.state.dungeonLevel || 0, inv.length, invSum, quickSig, aqSig, qUnread,
            showDetailedXp ? 1 : 0, buffActive ? 1 : 0, onlineCount, dunAnomSig, plasmaSig
        ].join('|');

        if (force !== true && this._lastHudSig === hudSig) {
            return;
        }
        this._lastHudSig = hudSig;
        
        if(!this.els.ammo) this.els.ammo = document.getElementById('val-ammo');
        if(!this.els.caps) this.els.caps = document.getElementById('val-caps');
        if(!this.els.hpBar) this.els.hpBar = document.getElementById('bar-hp');
        if(!this.els.headerCharInfo) this.els.headerCharInfo = document.getElementById('header-char-info');

        const hasPoints = (Game.state.statPoints > 0) || (Game.state.perkPoints > 0);
        if (typeof this.aktualisiereCharPunkte === 'function') this.aktualisiereCharPunkte();

        if(this.els.name) this.els.name.textContent = displayName;
        
        if(this.els.headerCharInfo) {
            if(hasPoints) this.els.headerCharInfo.classList.add('lvl-ready-glow');
            else this.els.headerCharInfo.classList.remove('lvl-ready-glow');
        }

        const dtName = document.querySelector('.desktop-name-target');
        if(dtName) dtName.textContent = displayName;

        // Sektor-Anzeige UND Richtungspfeil zeichnet Navigation.aktualisiere().
        // Beides gehoert zusammen: die Anzeige nennt das Ziel, der Pfeil zeigt
        // hin. Zwei Stellen fuer eine Zeile laufen sonst auseinander - hier
        // blieb beim Aufheben das alte Ziel in der Anzeige stehen.
        if (typeof Navigation !== 'undefined' && Navigation.aktualisiere) {
            Navigation.aktualisiere();
        }

        if(this.els.lvl) this.els.lvl.textContent = Game.state.lvl;
        const dtLvl = document.querySelector('.desktop-lvl-target');
        if(dtLvl) dtLvl.textContent = Game.state.lvl;

        // HP Logic
        const maxHp = Game.state.maxHp;
        const hp = Game.state.hp;
        const rads = Game.state.rads || 0;
        const effectiveMax = Math.max(1, maxHp - rads);
        
        const hpPct = Math.min(100, Math.max(0, (hp / maxHp) * 100));
        const radPct = Math.min(100, (rads / maxHp) * 100);
        
        const hpText = `TP ${Math.round(hp)}/${Math.round(effectiveMax)}`;
        
        const valHpEl = document.getElementById('val-hp');
        if(valHpEl) valHpEl.textContent = hpText;

        let barColor = "bg-green-500";
        if(hpPct < 25) barColor = "bg-red-500 animate-pulse";
        else if(hpPct < 50) barColor = "bg-yellow-500";

        if(this.els.hpBar) {
             this.els.hpBar.className = `absolute top-0 left-0 h-full transition-all duration-300 ${barColor}`;
             this.els.hpBar.style.width = `${hpPct}%`;
             this.els.hpBar.setAttribute('aria-valuenow', String(Math.round(hpPct)));
             
             if(this.els.hpBar.parentElement) {
                 const p = this.els.hpBar.parentElement;
                 p.classList.remove('bg-green-900', 'bg-green-800', 'bg-green-700', 'bg-opacity-50');
                 p.style.backgroundColor = 'rgba(10, 10, 10, 0.9)'; 
                 p.style.borderColor = '#14532d'; 
             }
        }
        
        const radBar = document.getElementById('bar-rads');
        if(radBar) {
            radBar.style.width = `${radPct}%`;
            radBar.setAttribute('aria-valuenow', String(Math.round(radPct)));
            radBar.className = "absolute top-0 right-0 h-full bg-red-600 transition-all duration-300 opacity-90";
        }

        // XP
        const nextXp = Game.expToNextLevel(Game.state.lvl);
        const expPct = Math.min(100, Math.floor((Game.state.xp / nextXp) * 100));
        if (this.els.xpTxt) {
            const labelSpan = this.els.xpTxt.parentElement;
            const suffixNode = labelSpan && [...labelSpan.childNodes].find(n => n.nodeType === 3);
            if (showDetailedXp && labelSpan) {
                const curXp = Math.max(0, Math.floor(Game.state.xp || 0));
                const needXp = Math.max(0, nextXp - curXp);
                this.els.xpTxt.textContent = `${curXp}/${nextXp} XP (${expPct}% · noch ${needXp} bis LVL ${Game.state.lvl + 1})`;
                if (suffixNode) suffixNode.textContent = '';
            } else {
                if (this._xpDetailActive) this._xpDetailActive = false;
                this.els.xpTxt.textContent = expPct;
                if (suffixNode) suffixNode.textContent = '% XP';
            }
        }
        if(this.els.expBarTop) {
            this.els.expBarTop.style.width = `${expPct}%`;
            this.els.expBarTop.setAttribute('aria-valuenow', String(expPct));
        }
        
        if(this.els.caps) this.els.caps.textContent = `${Game.state.caps}`;
        const ammoName = ammoType && Game.items && Game.items[ammoType] ? Game.items[ammoType].name : ammoType;
        if(this.els.ammo) {
            this.els.ammo.textContent = ammoType ? String(ammoCount) : '–';
            this.els.ammo.parentElement.title = ammoType ? `Munition: ${ammoName}` : 'Aktuelle Waffe benötigt keine Munition';
            this.els.ammo.setAttribute('aria-label', ammoType ? `${ammoName}: ${ammoCount}` : 'Keine Munition benötigt');
        }

        // Begehbare 3D-Stadt HUD & Interaktions-Button
        const cityBanner = document.getElementById('city-hub-banner');
        const cityInteract = document.getElementById('city-hub-interact');
        const inCityHub = Boolean(window.TownHub && window.TownHub.isActive(Game.state) && Game.state.view === 'map');
        if (cityBanner) {
            if (inCityHub) {
                const cid = Game.state.inCityHub;
                const meta = window.TownHub.getMeta(cid);
                cityBanner.classList.remove('hidden');
                cityBanner.style.borderColor = meta.accent || '#22d3ee';
                const lbl = cityBanner.querySelector('[data-city-label]');
                if (lbl) {
                    const rep = (window.CityReputation && !meta.isGhost && typeof window.CityReputation.getRank === 'function')
                        ? window.CityReputation.getRank(Game.state, cid).label
                        : meta.badge;
                    lbl.textContent = `${meta.isGhost ? '☢️' : '🏛️'} ${meta.name} · ${rep}`;
                }
                const menuBtn = cityBanner.querySelector('[data-city-menu]');
                if (menuBtn) {
                    menuBtn.onclick = () => {
                        if (cid === 'ghost_city') UI.switchView('ghost_city');
                        else UI.switchView('city').then(() => { if (UI.renderCity) UI.renderCity(cid); });
                    };
                }
                const exitBtn = cityBanner.querySelector('[data-city-exit]');
                if (exitBtn) {
                    exitBtn.onclick = () => {
                        if (cid === 'ghost_city' && typeof Game.leaveGhostCity === 'function') Game.leaveGhostCity();
                        else if (typeof Game.leaveCity === 'function') Game.leaveCity();
                    };
                }
            } else {
                cityBanner.classList.add('hidden');
            }
        }
        if (cityInteract) {
            const nearbySt = inCityHub ? window.TownHub.getNearbyStation(Game.state) : null;
            if (nearbySt) {
                cityInteract.classList.remove('hidden');
                cityInteract.textContent = `[E] ${nearbySt.icon} ${nearbySt.label}`;
                cityInteract.style.borderColor = nearbySt.color || '#39ff14';
                cityInteract.onclick = () => window.TownHub.triggerStation(Game, nearbySt);
            } else {
                cityInteract.classList.add('hidden');
                cityInteract.onclick = null;
            }
        }

        // Camp Button: vor dem Bau = BAUEN; danach = reine Schnell-Navigation zum Zelt auf der Karte.
        const campBtn = document.getElementById('btn-camp-overlay');
        if(campBtn) {
            const campDeployed = !inCityHub && !!(Game.state.camp && Game.state.camp.sector);
            const campNavActive = Boolean(
                campDeployed && navObj &&
                Number(navObj.x) === Number(Game.state.camp.sector.x) &&
                Number(navObj.y) === Number(Game.state.camp.sector.y) &&
                navObj.type === 'CAMP'
            );
            const campBlocked = inCityHub || (!campDeployed && window.GameCampRules && window.GameCampRules.blockReason(Game.state));
            const campMode = campDeployed
                ? (campNavActive ? 'nav-on' : 'nav-off')
                : ((hasCampKit && !campBlocked) ? 'build' : 'hidden');
            const campBtnSig = campDeployed
                ? `${campMode}:${Game.state.camp.sector.x},${Game.state.camp.sector.y}`
                : campMode;
            if (this._lastCampBtnSig !== campBtnSig) {
                this._lastCampBtnSig = campBtnSig;
                if (campDeployed) {
                    campBtn.classList.remove('hidden');
                    campBtn.className = campNavActive
                        ? "pointer-events-auto flex flex-col items-center justify-center px-2.5 py-1.5 border-2 z-20 shadow-[0_0_15px_rgba(57,255,20,0.45)] cursor-pointer bg-black/90 border-[#39ff14] text-[#39ff14] hover:bg-green-950 transition-colors"
                        : "pointer-events-auto flex flex-col items-center justify-center px-2.5 py-1.5 border-2 z-20 shadow-[0_0_15px_rgba(250,204,21,0.45)] cursor-pointer bg-black/90 border-yellow-400 text-yellow-400 hover:bg-yellow-950/60 transition-colors";
                    campBtn.innerHTML = campNavActive
                        ? '<span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">NAVI AKTIV</span>'
                        : '<span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">LAGER</span>';
                    campBtn.title = `Schnell-Navigation zum Zelt [${Game.state.camp.sector.x}, ${Game.state.camp.sector.y}] setzen`;
                    campBtn.onclick = () => {
                        if (typeof UI !== 'undefined' && typeof UI.navigateToCamp === 'function') {
                            UI.navigateToCamp();
                        }
                    };
                } else if (hasCampKit && !campBlocked) {
                    campBtn.classList.remove('hidden');
                    campBtn.className = "pointer-events-auto flex flex-col items-center justify-center px-2.5 py-1.5 border-2 z-20 shadow-[0_0_10px_rgba(57,255,20,0.4)] cursor-pointer bg-black/90 border-green-500 text-green-500 hover:bg-green-900 transition-colors";
                    campBtn.innerHTML = '<span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">BAUEN</span>';
                    campBtn.title = 'Lager hier errichten';
                    campBtn.onclick = () => Game.deployCamp();
                } else {
                    campBtn.classList.add('hidden');
                }
            }
        }
        if (typeof this.updateQuestTracker === 'function') this.updateQuestTracker();
        this.updateVaultNetworkHud();

        const elevBadge = document.getElementById('hud-elevation-badge');
        if (elevBadge) {
            const onHighGround = Boolean(
                Game.state.view === 'map' &&
                !(Game.state.dungeonLevel > 0) &&
                typeof window !== 'undefined' &&
                window.TerrainSystem &&
                window.TerrainSystem.getTacticalElevation(Game.state).isHighGround
            );
            elevBadge.classList.toggle('hidden', !onHighGround);
        }
        const anomBadge = document.getElementById('hud-anomaly-badge');
        if (anomBadge) {
            const dunAnom = (Game.state.view === 'map' && (Game.state.dungeonLevel || 0) > 0 && window.DungeonMechanisms && typeof window.DungeonMechanisms.getAnomaly === 'function')
                ? window.DungeonMechanisms.getAnomaly(Game.state)
                : null;
            const plasmaLeft = Number(Game.state._plasmaOverchargeTurns) || 0;
            if (dunAnom) {
                anomBadge.classList.remove('hidden');
                anomBadge.textContent = dunAnom.stabilized ? `${dunAnom.icon} ${dunAnom.title} (STABIL)` : `${dunAnom.icon} ${dunAnom.title}`;
                anomBadge.title = dunAnom.desc || '';
                anomBadge.style.borderColor = dunAnom.stabilized ? '#39ff14' : (dunAnom.colorHex || '#22d3ee');
                anomBadge.style.color = dunAnom.stabilized ? '#39ff14' : (dunAnom.colorHex || '#67e8f9');
            } else if (Game.state.view === 'map' && plasmaLeft > 0) {
                anomBadge.classList.remove('hidden');
                anomBadge.textContent = `⚡ ÜBERLADUNG (${plasmaLeft})`;
                anomBadge.title = '+20% Energie-/EMP-Schaden durch angezapftes Plasma-Relais';
                anomBadge.style.borderColor = '#22d3ee';
                anomBadge.style.color = '#67e8f9';
            } else {
                anomBadge.classList.add('hidden');
            }
        }
        
        let hasAlert = false;
        if(this.els.btnChar) {
            if(hasPoints) { this.els.btnChar.classList.add('alert-glow-yellow'); hasAlert = true; } 
            else { this.els.btnChar.classList.remove('alert-glow-yellow'); }
        } 
        const questsList = Game.state.quests || [];
        const unreadQuests = questsList.some(q => !q.read);
        if(this.els.btnQuests) {
            if(unreadQuests) { this.els.btnQuests.classList.add('alert-glow-cyan'); hasAlert = true; } 
            else { this.els.btnQuests.classList.remove('alert-glow-cyan'); }
        }
        if(this.els.btnMenu) {
            if(hasAlert) this.els.btnMenu.classList.add('alert-glow-yellow');
            else this.els.btnMenu.classList.remove('alert-glow-yellow');
        }

        const lockReason = typeof this.getMenuLockReason === 'function' ? this.getMenuLockReason() : null;
        const menuLocked = Boolean(lockReason);
        const lockSig = `${lockReason || ''}`;
        if (this._lastMenuLockSig !== lockSig) {
            this._lastMenuLockSig = lockSig;
            this._lastCombatLockSig = this.isCombatActive();
            [
                this.els.btnWiki, this.els.btnMap, this.els.btnChar, this.els.btnQuests,
                this.els.btnLogout, this.els.btnInv,
                typeof document !== 'undefined' ? document.getElementById('btn-friends') : null,
                typeof document !== 'undefined' ? document.getElementById('btn-menu-save') : null,
                typeof document !== 'undefined' ? document.getElementById('btn-highscores-game') : null,
                typeof document !== 'undefined' ? document.getElementById('btn-patch-notes') : null,
                typeof document !== 'undefined' ? document.getElementById('btn-settings') : null
            ].forEach(btn => {
                if (!btn) return;
                btn.disabled = menuLocked;
                btn.classList.toggle('combat-locked', menuLocked);
                if (menuLocked) btn.setAttribute('aria-disabled', 'true');
                else btn.removeAttribute('aria-disabled');
            });
            if (this.els.headerCharInfo) {
                this.els.headerCharInfo.classList.toggle('combat-locked', menuLocked);
                if (menuLocked) {
                    this.els.headerCharInfo.setAttribute('aria-disabled', 'true');
                    this.els.headerCharInfo.title = lockReason === 'combat' ? 'Im Kampf gesperrt' : 'Während aktiver Interaktion gesperrt';
                } else {
                    this.els.headerCharInfo.removeAttribute('aria-disabled');
                    this.els.headerCharInfo.title = 'Charakter öffnen';
                }
            }
            const valPlayers = typeof document !== 'undefined' ? document.getElementById('val-players') : null;
            if (valPlayers) {
                valPlayers.classList.toggle('combat-locked', menuLocked);
                if (menuLocked) valPlayers.setAttribute('aria-disabled', 'true');
                else valPlayers.removeAttribute('aria-disabled');
            }
        }
        
        if(this.els.lvl) {
            if(Game.state.buffEndTime && Date.now() < Game.state.buffEndTime) this.els.lvl.classList.add('blink-red');
            else this.els.lvl.classList.remove('blink-red');
        }

        if (typeof this.updateQuickbar === 'function') {
            this.updateQuickbar();
        }
        if (this.DesktopDock && typeof this.DesktopDock.render === 'function') {
            this.DesktopDock.render(false);
        }
    },

    navigateToCamp: async function() {
        if (typeof Game === 'undefined' || !Game.state || !Game.state.camp || !Game.state.camp.sector) return false;
        const camp = Game.state.camp;
        const sx = Number(camp.sector.x);
        const sy = Number(camp.sector.y);
        const tx = Number.isFinite(Number(camp.x)) ? Number(camp.x) : 25;
        const ty = Number.isFinite(Number(camp.y)) ? Number(camp.y) : 25;

        const bereitsAktiv = typeof Navigation !== 'undefined' && typeof Navigation.stand === 'function'
            && (() => {
                const s = Navigation.stand();
                return Boolean(s && Number(s.x) === sx && Number(s.y) === sy && s.type === 'CAMP');
            })();

        if (bereitsAktiv) {
            const loeschen = (typeof window !== 'undefined' && window.PipDialog && typeof window.PipDialog.confirm === 'function')
                ? await window.PipDialog.confirm({
                    titel: 'LAGER-NAVIGATION',
                    text: `Navigation zum Zelt in Sektor [${sx}, ${sy}] (Feld ${tx},${ty}) ist aktiv. Ziel aufheben?`,
                    bestaetigen: 'AUFHEBEN',
                    abbrechen: 'BEHALTEN'
                })
                : true;
            if (loeschen && typeof Navigation !== 'undefined' && typeof Navigation.loeschen === 'function') {
                Navigation.loeschen();
                if (typeof this.update === 'function') this.update();
                if (typeof this.log === 'function') this.log('Lager-Navigation aufgehoben.', 'text-green-700');
            }
            return false;
        }

        const bestaetigt = (typeof window !== 'undefined' && window.PipDialog && typeof window.PipDialog.confirm === 'function')
            ? await window.PipDialog.confirm({
                titel: 'NAVIGATION ZUM ZELT',
                text: `Schnell-Navigation zum Zelt auf der Karte setzen? Sektor [${sx}, ${sy}] · Feld [${tx}, ${ty}]`,
                bestaetigen: 'ZIEL SETZEN',
                abbrechen: 'ABBRECHEN'
            })
            : true;
        if (!bestaetigt) return false;

        if (typeof Navigation !== 'undefined' && typeof Navigation.setzen === 'function') {
            Navigation.setzen(sx, sy, {
                icon: '⛺',
                name: 'Eigenes Lager',
                type: 'CAMP',
                tileX: tx,
                tileY: ty
            });
            if (typeof Navigation.aktualisiere === 'function') Navigation.aktualisiere();
        }
        if (typeof this.update === 'function') this.update();
        if (typeof this.log === 'function') {
            this.log(`🧭 Navigation zum Zelt [${sx}, ${sy}] (Feld ${tx},${ty}) gesetzt!`, 'text-[#39ff14]');
        }
        return true;
    },

    shakeView: function() {
        if(this.els.view) {
            this.els.view.classList.remove('shake');
            void this.els.view.offsetWidth;
            this.els.view.classList.add('shake');
            setTimeout(() => { if(this.els.view) this.els.view.classList.remove('shake'); }, 300);
        }
    },

    isCombatActive: function() {
        if (typeof Game === 'undefined' || !Game.state) return false;
        if (Game.state.view !== 'combat') return false;
        const hasStateEnemy = Boolean(Game.state.enemy && !Game.state.enemy._defeated);
        const hasCombatEnemy = Boolean(typeof Combat !== 'undefined' && Combat && Combat.enemy && !Combat.enemy._defeated);
        return hasStateEnemy || hasCombatEnemy;
    },

    isCombatLocked: function(targetView) {
        if (!this.isCombatActive()) return false;
        if (targetView === 'combat' || targetView === 'dead') return false;
        return true;
    },

    getMenuLockReason: function() {
        if (typeof Game === 'undefined' || !Game.state) return null;
        if (this.isCombatActive()) return 'combat';
        if (typeof document !== 'undefined') {
            if (document.getElementById('vault-anim-layer') || document.getElementById('city-anim-layer')) {
                return 'cinematic';
            }
            const diceOv = document.getElementById('dice-overlay');
            if (diceOv && !diceOv.classList.contains('hidden')) return 'minigame';
        }
        const mgViews = ['hacking', 'lockpicking', 'defusal', 'memory', 'wiring', 'safecracker'];
        if ((typeof MiniGames !== 'undefined' && MiniGames.active) || mgViews.includes(Game.state.view)) {
            return 'minigame';
        }
        if (Game.state.inDialog) {
            const doc = typeof document !== 'undefined' ? document : null;
            const dlg = doc ? doc.getElementById('ui-dialog-overlay') : null;
            const inlineDlg = doc ? doc.getElementById('dialog-overlay') : null;
            const manual = doc ? doc.getElementById('manual-overlay') : null;
            const patch = doc ? doc.getElementById('patch-notes-overlay') : null;
            const bug = doc ? doc.getElementById('bug-report-overlay') : null;
            const navDlg = doc ? doc.getElementById('nav-eingabe') : null;
            const poiDlg = doc ? doc.getElementById('worldmap-poi-overlay') : null;
            const playerDlg = doc ? doc.getElementById('player-list-overlay') : null;
            const sysDlg = doc ? doc.querySelector('.pip-system-dialog-layer, #pip-dialog-overlay') : null;
            const isSystemSubwindow = Boolean(
                (dlg && dlg.style.display !== 'none' && dlg.dataset && dlg.dataset.menuSubwindow === '1') ||
                (manual && !manual.classList.contains('hidden') && manual.style.display !== 'none') ||
                (patch && !patch.classList.contains('hidden') && patch.style.display !== 'none') ||
                bug
            );
            if (!isSystemSubwindow) {
                const hasVisibleDialog = Boolean(
                    !doc ||
                    (dlg && dlg.style.display !== 'none') ||
                    (inlineDlg && inlineDlg.style.display !== 'none' && inlineDlg.innerHTML.trim() !== '') ||
                    (navDlg && !navDlg.classList.contains('hidden') && navDlg.style.display !== 'none') ||
                    (poiDlg && !poiDlg.classList.contains('hidden') && poiDlg.style.display !== 'none') ||
                    (playerDlg && !playerDlg.classList.contains('hidden') && playerDlg.style.display !== 'none') ||
                    sysDlg
                );
                if (hasVisibleDialog) return 'dialog';
            }
        }
        if (Game.state.isGameOver || Game.state.view === 'dead') return 'dead';
        return null;
    },

    isMenuLocked: function(targetView) {
        const reason = this.getMenuLockReason();
        if (!reason) return false;
        if (reason === 'combat' && (targetView === 'combat' || targetView === 'dead')) return false;
        if (reason === 'dead' && targetView === 'dead') return false;
        return true;
    },

    notifyMenuLocked: function() {
        const reason = this.getMenuLockReason();
        if (reason === 'combat') return this.notifyCombatLocked();
        const msg = reason === 'minigame'
            ? '⛔ Während des Minispiels gesperrt — erst beenden oder [ESC]!'
            : (reason === 'cinematic'
                ? '⛔ Während der Szene gesperrt!'
                : '⛔ Während einer Interaktion gesperrt — erst Dialog beenden!');
        if (typeof this.log === 'function') this.log(msg, 'text-yellow-400');
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
    },

    notifyCombatLocked: function() {
        if (typeof Combat !== 'undefined' && typeof Combat.log === 'function') {
            Combat.log('⛔ Im Kampf gesperrt — erst besiegen oder [ESC] Flucht!', 'text-yellow-400');
        }
        if (typeof this.log === 'function') {
            this.log('⛔ Im Kampf gesperrt — erst besiegen oder [ESC] Flucht!', 'text-yellow-400');
        }
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
    },

    toggleView: function(name) {
        const target = (Game.state && Game.state.view === name) ? 'map' : name;
        if (this.isCombatLocked(target)) {
            this.notifyCombatLocked();
            return false;
        }
        if (this.isMenuLocked(target)) {
            this.notifyMenuLocked();
            return false;
        }
        if(Game.state.view === name) {
            return this.switchView('map');
        } else {
            return this.switchView(name);
        }
    },

    preloadTemplate: function(name, verOverride) {
        if (!name || typeof fetch !== 'function') return Promise.resolve(false);
        const verDisplay = typeof document !== 'undefined' ? document.getElementById('version-display') : null;
        const rawVer = verDisplay ? verDisplay.textContent.trim() : '';
        const metaVer = (typeof document !== 'undefined' && document.querySelector)
            ? (document.querySelector('meta[name="pipboy-build"]')?.getAttribute('content') || '')
            : '';
        const ver = verOverride || ((rawVer && rawVer !== '...' && rawVer !== 'UNBEKANNT') ? rawVer : (metaVer || 'local'));
        const cacheKey = `${name}:${ver}`;
        if (_templateCache.has(cacheKey)) return Promise.resolve(true);
        if (_templateInflight.has(cacheKey)) return _templateInflight.get(cacheKey).then(() => true).catch(() => false);
        const path = `templates/${name}.html?v=${encodeURIComponent(ver)}`;
        const pending = fetch(path).then(async (res) => {
            if (!res || !res.ok) throw new Error(`View '${name}' not found`);
            const txt = await res.text();
            if (typeof txt === 'string' && txt.length > 0) {
                _templateCache.set(cacheKey, txt);
            }
            return txt;
        }).finally(() => {
            _templateInflight.delete(cacheKey);
        });
        _templateInflight.set(cacheKey, pending);
        return pending.then(() => true).catch(() => false);
    },

    switchView: async function(name) {
        if (typeof document === 'undefined' || !document) return false;
        if (!this.els || !this.els.view) return false;
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (this.isCombatLocked(name)) {
            const hasRenderedContent = Boolean(
                this.els.view.querySelector('#map-view, [data-vats-root], .pip-window, #enemy-name, canvas, button')
            );
            if (!hasRenderedContent) {
                return this.switchView('combat');
            }
            this.notifyCombatLocked();
            return false;
        }
        const walkGeneration=window.CoopWalkActionGuard?.generation();
        const walkCurrent=()=>!window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation()===walkGeneration;
        const socialPopup = document.getElementById('social-popup');
        if (socialPopup) socialPopup.hidden = true;
        if (name !== 'combat' && typeof Combat !== 'undefined' && Combat && Combat.enemy &&
            (Combat.ended || Combat.enemy._defeated || !Game?.state?.enemy)) {
            Combat.enemy = null;
            Combat.ended = false;
        }
        if (typeof this.stopFriendsRefresh === 'function') this.stopFriendsRefresh();
        if (typeof this.cancelSectorAutoWalk === 'function') this.cancelSectorAutoWalk();
        if (!['shop', 'inventory', 'crafting', 'camp', 'wiki'].includes(name) && typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountPreview === 'function') {
            window.World3D.unmountPreview();
        }
        this.stopJoystick();
        if (name !== 'map' && typeof this.stop3dTouchControls === 'function') this.stop3dTouchControls();
        if (typeof this.sync3dTouchControls === 'function') this.sync3dTouchControls();
        this.focusIndex = -1;

        if (typeof this.schliesseMenueUndUnterfenster === 'function') {
            this.schliesseMenueUndUnterfenster();
        } else {
            if(this.els.navMenu) {
                this.els.navMenu.classList.add('hidden');
                this.els.navMenu.style.display = 'none';
            }
            if(this.els.playerList) this.els.playerList.style.display = 'none';
        }

        const verDisplay = document.getElementById('version-display');
        const rawVer = verDisplay ? verDisplay.textContent.trim() : '';
        const metaVer = (typeof document !== 'undefined' && document.querySelector)
            ? (document.querySelector('meta[name="pipboy-build"]')?.getAttribute('content') || '')
            : '';
        const ver = (rawVer && rawVer !== '...' && rawVer !== 'UNBEKANNT') ? rawVer : (metaVer || 'local');

        if (name === 'map') {
            if (typeof window !== 'undefined' && window.World3D) {
                if (typeof window.World3D.unmountWorldMap === 'function') window.World3D.unmountWorldMap();
                if (typeof window.World3D.unmountVats === 'function') window.World3D.unmountVats();
                if (typeof window.World3D.unmountScene === 'function') window.World3D.unmountScene();
                if (typeof window.World3D.unmountPreview === 'function') window.World3D.unmountPreview();
            }
            this.mountMapView(this.els.view);
            if (typeof Game !== 'undefined' && Game.state) {
                Game.state.view = name;
                Game.state.inDialog = false;
                if (typeof UI !== 'undefined' && UI.starteAfkSchutz) UI.starteAfkSchutz();
                if (typeof Game.initCanvas === 'function') Game.initCanvas();
            }
            if(document.activeElement) document.activeElement.blur();
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.ensureReadyForMapView === 'function') {
                window.World3D.ensureReadyForMapView();
            }
            if (typeof this.bindSectorMapControls === 'function') this.bindSectorMapControls();
            if (typeof this.syncSectorMapZoomLabel === 'function') this.syncSectorMapZoomLabel();
            this.restoreOverlay();
            this.toggleControls(true);
            this.updateButtonStates(name);
            this.update(true);
            if (typeof Tutorial !== 'undefined' && Tutorial.offen && !Tutorial.aktionLaeuft && typeof Tutorial.pruefen === 'function') {
                Tutorial.pruefen();
            }
            if (typeof this.refreshSocialNoticeNow === 'function') this.refreshSocialNoticeNow();
            if (typeof this.flushPendingLevelUp === 'function') this.flushPendingLevelUp();
            if (typeof this.preloadTemplate === 'function' && typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled()) {
                this.preloadTemplate('combat', ver);
            }
            return;
        }
        const unmountInactive3D = () => {
            if (typeof window !== 'undefined' && window.World3D) {
                if (typeof window.World3D.unmount === 'function') window.World3D.unmount();
                if (name !== 'worldmap' && typeof window.World3D.unmountWorldMap === 'function') window.World3D.unmountWorldMap();
                if (name !== 'combat' && typeof window.World3D.unmountVats === 'function') window.World3D.unmountVats();
                const sceneViews = new Set(['camp', 'city', 'shop', 'clinic', 'crafting', 'ghost_city', 'town_square', 'caravan_travel', 'citadel_arena', 'companions', 'bounties']);
                if (!sceneViews.has(name) && typeof window.World3D.unmountScene === 'function') window.World3D.unmountScene();
            }
        };

        if(name === 'hacking') { if (this.renderHacking?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderHacking(); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'lockpicking') { if (this.renderLockpicking?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderLockpicking(true); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'defusal') { if (this.renderDefusal?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderDefusal(); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'memory') { if (this.renderMemory?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderMemory(); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'wiring') { if (this.renderWiring?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderWiring(); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'safecracker') { if (this.renderSafecracker?._isChunkStub && typeof this.loadCombatChunk === 'function') await this.loadCombatChunk().catch(() => false); if (!walkCurrent()) return false; unmountInactive3D(); this.renderSafecracker(); Game.state.view = name; this.updateButtonStates(name); this.update(true); return; }
        if(name === 'ghost_city') {
            if (this.renderGhostCity?._isChunkStub && typeof this.loadTownChunk === 'function') await this.loadTownChunk().catch(() => false);
            if (!walkCurrent()) return false;
            unmountInactive3D();
            if (typeof this.renderGhostCity === 'function') this.renderGhostCity();
            Game.state.view = 'ghost_city';
            this.toggleControls(false);
            this.updateButtonStates(name);
            this.update(true);
            return;
        }

        const cacheKey = `${name}:${ver}`;
        const path = `templates/${name}.html?v=${encodeURIComponent(ver)}`;
        const viewMethodMap = {
            city: 'renderCity', shop: 'renderShop', clinic: 'renderClinic', crafting: 'renderCrafting', camp: 'renderCamp',
            combat: 'renderCombat', worldmap: 'renderFullscreenWorldMap', char: 'renderStats', quests: 'renderQuests', friends: 'renderFriends', wiki: 'renderWiki'
        };
        const targetMethod = viewMethodMap[name];
        const needsChunk = !targetMethod || (typeof this[targetMethod] === 'function' && Boolean(this[targetMethod]._isChunkStub));
        const chunkPromises = [];
        if (name === 'wiki' && typeof this.loadWikiChunk === 'function' && (!window.WikiRenderLoaded || needsChunk)) {
            chunkPromises.push(this.loadWikiChunk().catch(() => false));
        }
        if (['city', 'shop', 'clinic', 'crafting', 'camp'].includes(name) && typeof this.loadTownChunk === 'function' && (!window.TownViewsLoaded && needsChunk)) {
            chunkPromises.push(this.loadTownChunk().catch(() => false));
        }
        if (name === 'combat' && typeof this.loadCombatChunk === 'function' && (!window.CombatViewsLoaded && needsChunk)) {
            chunkPromises.push(this.loadCombatChunk().catch(() => false));
        }
        if (['worldmap', 'char', 'quests', 'friends', 'wiki'].includes(name) && typeof this.loadSocialChunk === 'function' && (!window.SocialViewsLoaded && needsChunk)) {
            chunkPromises.push(this.loadSocialChunk().catch(() => false));
        }
        const viewChunkPromise = chunkPromises.length ? Promise.all(chunkPromises) : null;
        try {
            let html = _templateCache.get(cacheKey);
            if (typeof html !== 'string') {
                let pending = _templateInflight.get(cacheKey);
                if (!pending) {
                    const ac = typeof AbortController === 'function' ? new AbortController() : null;
                    const fetchTimer = ac ? setTimeout(() => { try { ac.abort(); } catch (_) {} }, 20000) : null;
                    pending = fetch(path, ac ? { signal: ac.signal } : undefined).then(async (res) => {
                        if (!res || !res.ok) throw new Error(`View '${name}' not found`);
                        const txt = await res.text();
                        if (typeof txt === 'string' && txt.length > 0) {
                            _templateCache.set(cacheKey, txt);
                        }
                        return txt;
                    }).finally(() => {
                        if (fetchTimer) clearTimeout(fetchTimer);
                        _templateInflight.delete(cacheKey);
                    });
                    _templateInflight.set(cacheKey, pending);
                }
                html = await pending;
            }
            if (viewChunkPromise) await viewChunkPromise;
            if (!walkCurrent()) return false;
            this.els.view.innerHTML = html;
            unmountInactive3D();
            Game.state.view = name;
            
            this.restoreOverlay();

            if (name === 'combat') {
                this.toggleControls(false);
                if(typeof Combat !== 'undefined' && typeof Combat.render === 'function') Combat.render();
                else this.renderCombat();
            } else {
                this.toggleControls(false);
            }
            
            if (name === 'char') this.renderStats();
            if (name === 'inventory') this.renderInventory();
            if (name === 'wiki') this.renderWiki();
            if (name === 'worldmap') this.renderWorldMap();
            if (name === 'city') this.renderCity();
            if (name === 'quests') this.renderQuests();
            if (name === 'friends') this.renderFriends();
            if (name === 'crafting') this.renderCrafting();
            if (name === 'shop') this.renderShop('buy');
            if (name === 'clinic') this.renderClinic();
            
            if (name === 'camp') {
                if(typeof this.renderCamp === 'function') this.renderCamp();
            }
            
            this.updateButtonStates(name);
            this.update(true);
            if (typeof Tutorial !== 'undefined' && Tutorial.offen && !Tutorial.aktionLaeuft && typeof Tutorial.pruefen === 'function') {
                Tutorial.pruefen();
            }
            if (this.DesktopDock && typeof this.DesktopDock.init === 'function') {
                this.DesktopDock.init();
                this.DesktopDock.render(true);
            }
            if (name !== 'combat' && name !== 'dead' && typeof this.refreshSocialNoticeNow === 'function') {
                this.refreshSocialNoticeNow();
            }
            
            if (this._focusRefreshTimer) clearTimeout(this._focusRefreshTimer);
            this._focusRefreshTimer = setTimeout(() => {
                this._focusRefreshTimer = null;
                if (typeof document !== 'undefined' && document && typeof this.refreshFocusables === 'function') {
                    this.refreshFocusables();
                }
            }, 100);
            return true;

        } catch (e) {
            if (walkCurrent()) this.error(`Ladefehler: ${e.message}`);
            return false;
        }
    },

    updateButtonStates: function(activeName) {
        if(this.els.btnWiki) this.els.btnWiki.classList.toggle('active', activeName === 'wiki');
        if(this.els.btnMap) this.els.btnMap.classList.toggle('active', activeName === 'worldmap');
        if(this.els.btnChar) this.els.btnChar.classList.toggle('active', activeName === 'char');
        if(this.els.btnInv) this.els.btnInv.classList.toggle('active', activeName === 'inventory');
        if(this.els.btnQuests) this.els.btnQuests.classList.toggle('active', activeName === 'quests');
        const lockReason = typeof this.getMenuLockReason === 'function' ? this.getMenuLockReason() : null;
        const menuLocked = Boolean(lockReason);
        this._lastMenuLockSig = `${lockReason || ''}`;
        this._lastCombatLockSig = this.isCombatActive();
        [
            this.els.btnWiki, this.els.btnMap, this.els.btnChar, this.els.btnQuests,
            this.els.btnLogout, this.els.btnInv,
            typeof document !== 'undefined' ? document.getElementById('btn-friends') : null,
            typeof document !== 'undefined' ? document.getElementById('btn-menu-save') : null,
            typeof document !== 'undefined' ? document.getElementById('btn-highscores-game') : null,
            typeof document !== 'undefined' ? document.getElementById('btn-patch-notes') : null,
            typeof document !== 'undefined' ? document.getElementById('btn-settings') : null
        ].forEach(btn => {
            if (!btn) return;
            btn.disabled = menuLocked;
            btn.classList.toggle('combat-locked', menuLocked);
            if (menuLocked) btn.setAttribute('aria-disabled', 'true');
            else btn.removeAttribute('aria-disabled');
        });
        if (this.els.headerCharInfo) {
            this.els.headerCharInfo.classList.toggle('combat-locked', menuLocked);
            if (menuLocked) {
                this.els.headerCharInfo.setAttribute('aria-disabled', 'true');
                this.els.headerCharInfo.title = lockReason === 'combat' ? 'Im Kampf gesperrt' : 'Während aktiver Interaktion gesperrt';
            } else {
                this.els.headerCharInfo.removeAttribute('aria-disabled');
                this.els.headerCharInfo.title = 'Charakter öffnen';
            }
        }
        const valPlayers = typeof document !== 'undefined' ? document.getElementById('val-players') : null;
        if (valPlayers) {
            valPlayers.classList.toggle('combat-locked', menuLocked);
            if (menuLocked) valPlayers.setAttribute('aria-disabled', 'true');
            else valPlayers.removeAttribute('aria-disabled');
        }
    },

    toggleControls: function(show) { if (!show && this.els.dialog) this.els.dialog.innerHTML = ''; },

    showMobileControlsHint: function() {
        if(document.getElementById('mobile-hint')) return;
        const is3D = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
        const title = is3D ? '3D TOUCH STEUERUNG' : 'TOUCH STEUERUNG (2D)';
        const desc = is3D
            ? 'Tippe auf ein <strong class="text-[#39ff14]">3D-Feld</strong> zum Hinlaufen · Ziehe über die Karte zum <strong class="text-[#39ff14]">Kamera-Drehen</strong> · Zwei Finger zum <strong class="text-[#39ff14]">Zoomen</strong>.<span class="block text-xs text-green-400/90 mt-2">(Joystick im 3D-Modus: Im Log gedrückt halten · Im 2D-Modus direkt auf der Karte.)</span>'
            : 'Tippe und halte IRGENDWO auf dem Hauptschirm (auch im Log), um den Touch-Joystick zu aktivieren, oder tippe kurz auf ein Feld zum Hinlaufen.';
        const hintHTML = `<div id="mobile-hint" class="absolute inset-0 z-[100] flex flex-col justify-center items-center bg-black/88 pointer-events-auto opacity-0 transition-opacity duration-500" onclick="this.style.pointerEvents='none'; this.style.opacity='0'; setTimeout(() => this.remove(), 500)"><div class="border-2 border-[#39ff14] bg-black p-6 text-center shadow-[0_0_20px_#39ff14] max-w-sm mx-4"><div class="text-5xl mb-4 animate-bounce">👆</div><h2 class="text-2xl font-bold text-[#39ff14] mb-2 tracking-widest border-b border-[#39ff14] pb-2">${title}</h2><p class="text-green-300 mb-6 font-mono leading-relaxed">${desc}</p><div class="text-xs text-[#39ff14] animate-pulse font-bold bg-[#39ff14]/20 py-2 rounded">> TIPPEN ZUM STARTEN <</div></div></div>`;
        const ziel = document.getElementById('main-content') || document.body;
        ziel.insertAdjacentHTML('beforeend', hintHTML);
        setTimeout(() => { const el = document.getElementById('mobile-hint'); if(el) el.classList.remove('opacity-0'); }, 10);
    },

    updatePlayerList: function() {
        if(!this.els.playerListContent || typeof Network === 'undefined') return;
        this.els.playerListContent.innerHTML = '';
        const myName = Network.myDisplayName || "ICH";
        const mySec = (Game.state && Game.state.sector) ? `[${Game.state.sector.x},${Game.state.sector.y}]` : "[?,?]";
        const myEntry = document.createElement('div');
        myEntry.className = "text-green-400 font-bold border-b border-green-900 py-1";
        myEntry.textContent = `> ${myName} ${mySec} · Pip-Boy 3003`;
        this.els.playerListContent.appendChild(myEntry);
        for(let pid in Network.otherPlayers) {
            const p = Network.otherPlayers[pid];
            const div = document.createElement('div');
            div.className = "text-green-200 text-sm py-1";
            const pSec = p.sector ? `[${p.sector.x},${p.sector.y}]` : "[?,?]";
            const pGame = p.game || 'Pip-Boy 3003';
            const pAct = p.activity ? ` · ${p.activity}` : '';
            div.textContent = `${p.name} ${pSec} · ${pGame}${pAct}`;
            this.els.playerListContent.appendChild(div);
        }
    },
    
    togglePlayerList: function() {
        if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
            if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
            return;
        }
        if(!this.els.playerList) return;
        const offen = !this.els.playerList.classList.contains('hidden') && this.els.playerList.style.display === 'flex';
        if (offen) {
            this.els.playerList.classList.add('hidden');
            this.els.playerList.style.display = 'none';
        } else {
            if (typeof this.schliesseMenueUndUnterfenster === 'function') {
                this.schliesseMenueUndUnterfenster('player-list-overlay');
            }
            if (typeof this.haengeFensterEin === 'function') {
                this.haengeFensterEin(this.els.playerList);
            }
            if (typeof this._trapEigeneOverlays === 'function') this._trapEigeneOverlays();
            this.els.playerList.classList.remove('hidden');
            this.els.playerList.style.display = 'flex';
            this.updatePlayerList();
        }
    }
});
})();
