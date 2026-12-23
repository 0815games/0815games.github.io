// [2026-02-21 21:00:00] ui_view_journal.js - Complete (Wiki + Tracking Fix)

// SICHERHEIT: Zentrale Funktion für das Quest-Tracking (PIN-System 2.0)
if (typeof Game !== 'undefined' && !Game.trackQuest) {
    Game.trackQuest = function(qId, mode = 'toggle') {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        const navDa = typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function';
        if (!Array.isArray(this.state.pinnedQuestIds)) {
            this.state.pinnedQuestIds = this.state.trackedQuestId ? [this.state.trackedQuestId] : [];
        }
        const activeIds = new Set(Array.isArray(this.state.activeQuests) ? this.state.activeQuests.map(q => q && q.id).filter(Boolean) : []);
        this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => !activeIds.size || activeIds.has(id));
        if (this.state.trackedQuestId && !this.state.pinnedQuestIds.includes(this.state.trackedQuestId)) {
            this.state.pinnedQuestIds.unshift(this.state.trackedQuestId);
            if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
        }

        const applyNavForQuest = (targetId, clearOldId = null) => {
            if (!navDa) return;
            if (targetId) {
                const neu = Navigation.zielAusQuest(targetId);
                if (neu) {
                    Navigation.setzen(neu.x, neu.y);
                    Navigation.aktualisiere();
                    return;
                }
            }
            if (clearOldId && Navigation.stand) {
                const alt = Navigation.zielAusQuest(clearOldId);
                const akt = Navigation.stand();
                if (alt && akt && akt.x === alt.x && akt.y === alt.y) {
                    Navigation.loeschen();
                }
            }
        };

        if (mode === 'cycle') {
            if (this.state.pinnedQuestIds.length === 0) return;
            const curIdx = this.state.pinnedQuestIds.indexOf(this.state.trackedQuestId);
            const nextId = this.state.pinnedQuestIds[(curIdx + 1) % this.state.pinnedQuestIds.length];
            const prevId = this.state.trackedQuestId;
            this.state.trackedQuestId = nextId;
            applyNavForQuest(nextId, prevId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Fokus-Pin gewechselt.", "text-cyan-300");
        } else if (mode === 'focus') {
            if (!this.state.pinnedQuestIds.includes(qId)) {
                this.state.pinnedQuestIds.unshift(qId);
                if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
            }
            this.state.trackedQuestId = qId;
            applyNavForQuest(qId);
            if (typeof UI !== 'undefined' && UI.log) UI.log("Mission im Fokus angepinnt!", "text-yellow-400 font-bold");
        } else {
            // Standard 'toggle': Focus-Pin lösen (und ggf. zum nächsten Pin wechseln) oder neu anpinnen
            if (this.state.trackedQuestId === qId) {
                this.state.pinnedQuestIds = this.state.pinnedQuestIds.filter(id => id !== qId);
                const nextPinned = this.state.pinnedQuestIds[0] || null;
                this.state.trackedQuestId = nextPinned;
                applyNavForQuest(nextPinned, qId);
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log(nextPinned ? "Pin gelöst — nächster Pin im Fokus." : "Mission nicht mehr verfolgt.", "text-green-700");
                }
            } else {
                if (!this.state.pinnedQuestIds.includes(qId)) {
                    this.state.pinnedQuestIds.unshift(qId);
                    if (this.state.pinnedQuestIds.length > 3) this.state.pinnedQuestIds.length = 3;
                }
                this.state.trackedQuestId = qId;
                applyNavForQuest(qId);
                if (typeof UI !== 'undefined' && UI.log) UI.log("Mission angepinnt!", "text-yellow-400 font-bold");
            }
        }

        if (typeof this.saveGame === 'function') this.saveGame();

        if (typeof UI !== 'undefined') {
            if (UI.renderQuests && this.state.view === 'quests') UI.renderQuests(UI._questsTab);
            if (UI.updateQuestTracker) UI.updateQuestTracker();
            if (UI.update) UI.update();
        }
    };
}

Object.assign(UI, {

    // Lazy-Loader für den ausgelagerten Wiki-Chunk (wiki.js = wiki_registry + wiki_manual + wiki_render)
    loadWikiChunk: function() {
        if (typeof window !== 'undefined' && window.WikiRenderLoaded && window.WikiRegistry) {
            return Promise.resolve(true);
        }
        if (typeof window !== 'undefined' && window._wikiChunkPromise) {
            return window._wikiChunkPromise;
        }
        if (typeof document === 'undefined' || !document.head) {
            return Promise.resolve(false);
        }
        const build = (document.querySelector('meta[name="pipboy-build"]') || {}).content || '';
        const src = 'wiki.js' + (build ? '?v=' + encodeURIComponent(build) : '');
        const promise = new Promise((resolve) => {
            const s = document.createElement('script');
            s.src = src;
            s.async = true;
            let settled = false;
            const finish = (ok) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (!ok) {
                    try { s.remove(); } catch (_) {}
                    if (typeof window !== 'undefined') window._wikiChunkPromise = null;
                }
                resolve(ok);
            };
            const timer = setTimeout(() => finish(false), 15000);
            s.onload = () => finish(Boolean(typeof window !== 'undefined' && window.WikiRenderLoaded));
            s.onerror = () => finish(false);
            document.head.appendChild(s);
        });
        if (typeof window !== 'undefined') window._wikiChunkPromise = promise;
        return promise;
    },

    renderWiki: function(category = 'manual', options = {}) {
        if (typeof window !== 'undefined' && window.WikiRenderLoaded && window.WikiRegistry) {
            return false;
        }
        const content = document.getElementById('wiki-content');
        if (content) {
            content.innerHTML = '<div class="p-4 text-center text-[#39ff14] font-mono text-sm animate-pulse">LADE ÖDLAND-HANDBUCH…</div>';
        }
        return this.loadWikiChunk().then((ok) => {
            if (ok && typeof window !== 'undefined' && window.WikiRenderLoaded && typeof UI.renderWiki === 'function') {
                return UI.renderWiki(category, options);
            }
            if (content) {
                content.innerHTML = '<div class="p-4 text-center text-red-400 font-mono text-sm">Handbuch-Modul konnte nicht geladen werden.</div>';
            }
            return false;
        });
    },

    // renderWiki wird bei Bedarf dynamisch aus wiki.js (src/wiki/) nachgeladen.
    starteTutorialAusWiki: async function() {
        const spielstand = Game.state;
        await UI.switchView('map');
        if(Game.state === spielstand && spielstand && spielstand.view === 'map') UI.starteTutorial();
    },

    renderNotebook: function(container) {
        const list = container || document.getElementById('quest-list');
        if (!list || !Game || !Game.state) return;
        if (!Array.isArray(Game.state.notebook)) Game.state.notebook = [];
        list.innerHTML = '';

        const form = document.createElement('div');
        form.className = 'border border-green-800 bg-black/70 p-2.5 flex flex-col sm:flex-row gap-2';
        form.innerHTML = `
            <input type="text" id="notebook-custom-input" maxlength="140" placeholder="Eigene Notiz ins Pip-Boy-Notizbuch schreiben..." class="flex-1 bg-[#021202] border border-green-700 text-green-200 px-2.5 py-1.5 text-sm font-mono focus:outline-none focus:border-[#39ff14]">
            <button type="button" id="notebook-custom-add" class="action-button px-3 py-1 text-xs font-bold border-[#39ff14] text-[#39ff14] shrink-0">+ NOTIEREN</button>
        `;
        form.querySelector('#notebook-custom-add').onclick = () => {
            const inp = form.querySelector('#notebook-custom-input');
            const val = inp ? inp.value.trim() : '';
            if (!val) return;
            if (typeof Game.addNotebookNote === 'function') {
                Game.addNotebookNote({
                    id: `custom_${Date.now()}`,
                    title: 'Eigene Notiz',
                    text: val,
                    sectorX: Game.state.sector ? Game.state.sector.x : null,
                    sectorY: Game.state.sector ? Game.state.sector.y : null,
                    source: 'Eigener Eintrag',
                    category: 'notiz'
                });
                if (typeof Game.saveGame === 'function') Game.saveGame();
            }
            this.renderQuests('notebook');
        };
        list.appendChild(form);

        const notes = Game.state.notebook;
        if (notes.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'border border-green-900 bg-black/60 p-4 text-center text-sm text-green-500 italic';
            empty.textContent = 'Noch keine Notizen vorhanden. Frage Ödland-Wanderer, Siedler oder Karawanen-Späher nach Gerüchten!';
            list.appendChild(empty);
            return;
        }

        notes.forEach((note, idx) => {
            if (!note) return;
            const hasCoords = Number.isInteger(note.sectorX) && Number.isInteger(note.sectorY);
            const sk = hasCoords ? `${note.sectorX},${note.sectorY}` : null;
            const discovered = !!(sk && Game.state.discoveredPOIs && Array.isArray(Game.state.discoveredPOIs[sk]) && Game.state.discoveredPOIs[sk].length > 0);
            const card = document.createElement('div');
            card.className = 'border border-green-700 bg-[#020d02] p-3 space-y-1.5';
            const esc = (s) => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
            card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                        <div class="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">${esc(note.source)}</div>
                        <div class="text-lg font-vt323 text-yellow-300 leading-tight">${esc(note.title)}</div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${hasCoords ? `<span class="text-xs font-mono px-1.5 py-0.5 border ${discovered ? 'border-green-500 text-[#39ff14]' : 'border-yellow-600 text-yellow-300'}">${discovered ? '✓ ENTDECKT' : `[${note.sectorX},${note.sectorY}]`}</span>` : ''}
                        <button type="button" data-note-del="${idx}" class="action-button px-2 py-0.5 text-[11px] border-red-800 text-red-400" style="min-height: 1.6rem; margin: 0;" title="Eintrag löschen">✕</button>
                    </div>
                </div>
                <div class="text-sm text-green-200/90 leading-snug">${esc(note.text)}</div>
                ${hasCoords ? `<div class="flex justify-end pt-1"><button type="button" data-note-nav="${idx}" class="action-button px-2.5 py-1 text-xs border-[#39ff14] text-[#39ff14]" style="min-height: 1.75rem; margin: 0;">🎯 ANPEILEN [${note.sectorX},${note.sectorY}]</button></div>` : ''}
            `;
            card.querySelector(`[data-note-del="${idx}"]`).onclick = () => {
                Game.state.notebook.splice(idx, 1);
                if (typeof Game.saveGame === 'function') Game.saveGame();
                this.renderQuests('notebook');
            };
            const navBtn = card.querySelector(`[data-note-nav="${idx}"]`);
            if (navBtn) {
                navBtn.onclick = () => {
                    if (typeof Navigation !== 'undefined' && typeof Navigation.setzen === 'function') {
                        Navigation.setzen(note.sectorX, note.sectorY);
                        Navigation.aktualisiere();
                    }
                    if (typeof UI.log === 'function') UI.log(`Notizbuch-Ziel gesetzt: [${note.sectorX}, ${note.sectorY}]`, 'text-[#39ff14]');
                    UI.switchView('worldmap');
                };
            }
            list.appendChild(card);
        });
    },

    renderQuests: function(tab) {
        const list = document.getElementById('quest-list');
        if(!list) return;
        const activeTab = tab === 'notebook' ? 'notebook' : 'quests';
        this._questsTab = activeTab;
        const qBtn = document.getElementById('quests-tab-btn');
        const nBtn = document.getElementById('notebook-tab-btn');
        const titleEl = document.getElementById('quests-view-title');
        if (titleEl) titleEl.textContent = activeTab === 'notebook' ? 'NOTIZBUCH' : 'AKTIVE AUFGABEN';
        if (qBtn) {
            qBtn.setAttribute('aria-selected', String(activeTab === 'quests'));
            qBtn.className = activeTab === 'quests'
                ? 'action-button px-3 py-1 text-sm font-bold bg-[#39ff14] text-black border-[#39ff14]'
                : 'action-button px-3 py-1 text-sm font-bold border-green-800 text-green-400';
        }
        if (nBtn) {
            const noteCount = Array.isArray(Game?.state?.notebook) ? Game.state.notebook.length : 0;
            nBtn.textContent = noteCount > 0 ? `📓 NOTIZBUCH (${noteCount})` : '📓 NOTIZBUCH';
            nBtn.setAttribute('aria-selected', String(activeTab === 'notebook'));
            nBtn.className = activeTab === 'notebook'
                ? 'action-button px-3 py-1 text-sm font-bold bg-[#39ff14] text-black border-[#39ff14]'
                : 'action-button px-3 py-1 text-sm font-bold border-green-800 text-green-400';
        }
        list.innerHTML = '';
        if (activeTab === 'notebook') {
            this.renderNotebook(list);
            return;
        }

        // PIN-System 2.0 Übersicht für bis zu 3 angepinnte Missionen
        const activeQuestsArr = Array.isArray(Game.state.activeQuests) ? Game.state.activeQuests : [];
        const rawPins = Array.isArray(Game.state.pinnedQuestIds)
            ? Game.state.pinnedQuestIds
            : (Game.state.trackedQuestId ? [Game.state.trackedQuestId] : []);
        const pinnedIds = rawPins.filter(id => activeQuestsArr.some(aq => aq && aq.id === id));
        if (Game.state.trackedQuestId && !pinnedIds.includes(Game.state.trackedQuestId) && activeQuestsArr.some(aq => aq && aq.id === Game.state.trackedQuestId)) {
            pinnedIds.unshift(Game.state.trackedQuestId);
        }
        if (pinnedIds.length > 0) {
            const focusId = Game.state.trackedQuestId && pinnedIds.includes(Game.state.trackedQuestId)
                ? Game.state.trackedQuestId
                : pinnedIds[0];
            const focusDef = (Game.questDefs || []).find(d => d.id === focusId);
            const focusActive = activeQuestsArr.find(q => q && q.id === focusId);
            const focusPct = focusActive && focusActive.max > 0 ? Math.min(100, Math.round((focusActive.progress / focusActive.max) * 100)) : 0;
            const focusNav = (typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function')
                ? Navigation.zielAusQuest(focusId)
                : null;
            const pinChips = pinnedIds.map(id => {
                const d = (Game.questDefs || []).find(x => x.id === id);
                const isFocus = id === focusId;
                return `<button type="button" onclick="Game.trackQuest('${id}', 'focus')" class="px-2 py-0.5 text-[11px] font-mono border ${isFocus ? 'border-yellow-400 bg-yellow-950/50 text-yellow-300 font-bold' : 'border-green-800 text-green-400 hover:border-green-500'} truncate max-w-[180px]">${isFocus ? '★' : '📌'} ${(d && d.title) || id}</button>`;
            }).join('');

            const pinBar = document.createElement('section');
            pinBar.id = 'quests-pin-bar';
            pinBar.className = 'border border-yellow-500/80 bg-[#051405] p-3 mb-4 shadow-[0_0_12px_rgba(250,204,21,0.18)] flex flex-col gap-2';
            pinBar.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-bold tracking-widest text-yellow-400 uppercase">📌 ANGEPINNTE MISSIONEN (${pinnedIds.length}/3)</span>
                    <div class="flex flex-wrap gap-1.5">${pinChips}</div>
                </div>
                ${focusDef ? `
                <div class="flex flex-wrap items-center justify-between gap-2 border-t border-green-900/70 pt-2">
                    <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-[#39ff14] truncate">${focusDef.title} (${focusActive ? `${focusActive.progress}/${focusActive.max}` : '0/1'})</div>
                        <div class="w-full h-1.5 bg-green-950 mt-1 overflow-hidden"><div class="h-full bg-yellow-400" style="width:${focusPct}%"></div></div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        ${focusNav ? `<button type="button" onclick="Game.trackQuest('${focusId}', 'focus'); UI.switchView('worldmap');" class="action-button px-2.5 py-1 text-xs border-cyan-500 text-cyan-300 font-bold">🧭 KARTE [${focusNav.x},${focusNav.y}]</button>` : ''}
                        <button type="button" onclick="Game.trackQuest('${focusId}')" class="action-button px-2.5 py-1 text-xs border-red-700 text-red-400 font-bold">✕ LÖSEN</button>
                    </div>
                </div>` : ''}
            `;
            list.appendChild(pinBar);
        }

        // Das Tutorial ist eine besondere Mission: ihr Fortschritt kommt aus
        // dem Tutorial-Spielstand, nicht aus den Kampagnen-Questzaehlern.
        const tut = typeof Tutorial !== 'undefined' && Tutorial.missionsstand
            ? Tutorial.missionsstand() : null;
        if (tut) {
            const karte = document.createElement('section');
            karte.id = 'tutorial-mission';
            karte.className = 'border-l-4 border-green-400 bg-black/80 pl-4 pr-3 py-3 mb-4';
            const tutPct = tut.gesamt > 0 ? Math.min(100, Math.round((tut.erledigt / tut.gesamt) * 100)) : 100;
            if (tut.fertig) {
                karte.innerHTML = `<div class="flex flex-wrap justify-between items-center gap-2">
                        <div class="text-green-400 font-bold">✔ TUTORIAL – ABGESCHLOSSEN</div>
                        <div class="flex flex-wrap gap-2">
                            <button type="button" class="action-button text-xs px-2.5 py-1 border-cyan-500 text-cyan-300" data-tutorial-minispiele>🎮 MINISPIEL-TRAINING</button>
                            <button type="button" class="action-button text-xs px-2.5 py-1 border-cyan-400 text-cyan-200" data-tutorial-coop>🤝 KOOP-TUTORIAL</button>
                            <button type="button" class="action-button text-xs px-2.5 py-1" data-tutorial-wiederholen>WIEDERHOLEN</button>
                        </div>
                    </div>`;
                karte.querySelector('[data-tutorial-wiederholen]').addEventListener('click', () => {
                    if (typeof Game !== 'undefined' && Game.state) {
                        Game.state.tutorial = null;
                        Game.state.tutorialSchritt = 0;
                    }
                    UI.starteTutorial();
                });
                karte.querySelector('[data-tutorial-minispiele]').addEventListener('click', () => {
                    if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
                });
                karte.querySelector('[data-tutorial-coop]').addEventListener('click', () => {
                    if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
                });
            } else {
                karte.innerHTML = `<div class="text-yellow-400 font-bold">◉ TUTORIAL – KOMPLETT-EINWEISUNG</div>
                    <div class="text-green-100 text-sm mt-2">Lerne Steuerung, Quickbar, Inventar &amp; Basisausrüstung, Aufgaben &amp; Notizbuch, alle 7 Minispiele, Charakter &amp; Loadouts, Weltkarte, Zelt-Lager, V.A.T.S. 2.0, alle 3 Städte, Werkbank-Modding, Dungeons, Einstellungen &amp; Koop.</div>
                    <div class="w-full bg-gray-800 border border-gray-600 h-2.5 mt-2 rounded-sm overflow-hidden">
                        <div class="bg-[#39ff14] h-full transition-all duration-300" style="width: ${tutPct}%"></div>
                    </div>
                    <div class="text-yellow-200 text-sm mt-1.5 font-mono">Fortschritt: ${tut.erledigt} / ${tut.gesamt} · ${tut.titel}</div>
                    <div class="flex flex-wrap gap-2 mt-3">
                        <button type="button" class="action-button" data-tutorial-fortsetzen>TUTORIAL FORTSETZEN</button>
                        <button type="button" class="action-button text-xs border-cyan-500 text-cyan-300" data-tutorial-minispiele>🎮 MINISPIEL-TRAINING</button>
                        <button type="button" class="action-button text-xs border-cyan-400 text-cyan-200" data-tutorial-coop>🤝 KOOP-TUTORIAL</button>
                        <button type="button" class="action-button text-xs border-green-700 text-green-400" data-tutorial-abschliessen>ALS ERLEDIGT MARKIEREN</button>
                    </div>`;
                karte.querySelector('[data-tutorial-fortsetzen]').addEventListener('click', () => UI.starteTutorial());
                karte.querySelector('[data-tutorial-minispiele]').addEventListener('click', () => {
                    if (typeof UI.openMinigameTrainer === 'function') UI.openMinigameTrainer();
                });
                karte.querySelector('[data-tutorial-coop]').addEventListener('click', () => {
                    if (typeof UI.openCoopTutorial === 'function') UI.openCoopTutorial();
                });
                karte.querySelector('[data-tutorial-abschliessen]').addEventListener('click', () => {
                    if (typeof Tutorial !== 'undefined' && Tutorial.beenden) Tutorial.beenden();
                });
            }
            list.appendChild(karte);
        }

        const chains = []; 
        const sideQuests = [];
        const specialUniqueQuests = [];
        const processedIds = new Set();
        const allDefs = Game.questDefs || [];
        allDefs.forEach(q => {
            if (q && q.isSpecialUnique) {
                specialUniqueQuests.push(q);
                processedIds.add(q.id);
            }
        });
        const findNext = (currentId) => allDefs.find(q => !processedIds.has(q.id) && q.preReq === currentId);
        const roots = allDefs.filter(q => !processedIds.has(q.id) && !q.preReq);

        roots.forEach(root => {
            const chain = [root];
            processedIds.add(root.id);
            let current = root;
            let next = findNext(current.id);
            while(next) {
                chain.push(next);
                processedIds.add(next.id);
                current = next;
                next = findNext(current.id);
            }
            if(chain.length > 1) chains.push(chain);
            else sideQuests.push(root);
        });

        allDefs.forEach(q => {
            if(!processedIds.has(q.id)) sideQuests.push(q);
        });

        const renderQuestCard = (def, status, isCompact = false) => {
            const activeData = Game.state.activeQuests.find(q => q.id === def.id);
            const isDone = status === 'done';
            const isLocked = status === 'locked';
            const isTracked = Game.state.trackedQuestId === def.id;
            const isSecondaryPin = !isTracked && Array.isArray(Game.state.pinnedQuestIds) && Game.state.pinnedQuestIds.includes(def.id);
            
            let colorClass = isDone ? "text-gray-400 line-through" : (isLocked ? "text-gray-400" : "text-yellow-400");
            let iconColor = isDone ? "text-green-600" : (isLocked ? "text-red-500" : "text-yellow-400 animate-pulse");
            let icon = isDone ? "✔" : (isLocked ? "🔒" : "◉");

            let pct = 0;
            let detailHtml = "";
            const navZiel = (activeData && typeof Navigation !== 'undefined' && typeof Navigation.zielAusQuest === 'function')
                ? Navigation.zielAusQuest(def.id)
                : null;
            if(activeData) {
                pct = activeData.max > 0 ? Math.min(100, Math.floor((activeData.progress / activeData.max) * 100)) : 0;
                
                if(def.type === 'collect_multi') {
                     const details = Object.entries(def.reqItems).map(([id, amt]) => {
                        const inInv = Game.state.inventory.filter(i => i.id === id).reduce((s, i) => s + i.count, 0);
                        const iName = Game.items[id]?.name || id;
                        const done = inInv >= amt;
                        return `<span class="${done ? 'text-green-400' : 'text-yellow-100'}">${inInv}/${amt} ${iName}</span>`;
                    }).join(', ');
                    detailHtml = `<div class="text-xs mt-2 border-t border-gray-700 pt-1 font-mono text-gray-300">${details}</div>`;
                } else if (def.type === 'multi_trial' && Array.isArray(activeData.steps)) {
                    const stepRows = activeData.steps.map(st => {
                        const done = st.progress >= st.max;
                        return `<div class="flex justify-between items-center text-xs font-mono py-0.5 ${done ? 'text-green-400' : 'text-yellow-100'}">
                            <span>${done ? '✔' : '○'} ${st.label}</span>
                            <span class="font-bold">${st.progress} / ${st.max}</span>
                        </div>`;
                    }).join('');
                    detailHtml = `<div class="mt-2 border-t border-yellow-900/60 pt-1.5 flex flex-col gap-0.5">${stepRows}</div>`;
                }
            }

            if(isLocked) {
                if (def.isSpecialUnique) {
                    const preDef = def.preReq ? allDefs.find(d => d.id === def.preReq) : null;
                    const uDef = def.reward?.uniqueItem && Game.items ? Game.items[def.reward.uniqueItem] : null;
                    return `
                        <div class="border-l-4 border-yellow-900/70 pl-4 py-2.5 mb-3 ml-1 bg-black/50 opacity-85">
                            <div class="flex justify-between items-center gap-2">
                                <div class="font-bold text-yellow-500/80 text-sm flex items-center gap-2">
                                    <span>🔒</span> ${def.title}
                                </div>
                                <span class="text-[10px] bg-yellow-950/70 text-yellow-300 px-2 py-0.5 rounded border border-yellow-800">AB LVL ${def.minLvl}</span>
                            </div>
                            <div class="text-xs text-gray-400 mt-1 font-mono">
                                ${preDef ? `Voraussetzung: „${preDef.title}“ · ` : ''}Unikat-Ziel: <span class="text-yellow-300">${uDef ? uDef.name : 'Unikat ★'}</span>
                            </div>
                        </div>`;
                }
                return `
                    <div class="flex items-center gap-3 p-3 border-l-2 border-gray-600 ml-2 bg-black/40">
                        <div class="text-gray-400 font-mono text-lg">???</div>
                        <div class="text-sm text-gray-500 italic">Wird später freigeschaltet</div>
                    </div>`;
            }

            if(isCompact && isDone) return `
                <div class="flex items-center gap-2 mb-2 ml-1 bg-black/20 p-1">
                    <span class="text-green-500 text-sm font-bold">✔</span>
                    <span class="text-sm text-gray-400 line-through decoration-gray-600">${def.title}</span>
                </div>`;

            const uniqueRewardHtml = (def.reward?.uniqueItem && Game.items && Game.items[def.reward.uniqueItem])
                ? `<span class="text-amber-300 font-bold border border-amber-600/70 bg-amber-950/40 px-1.5 py-0.5 rounded">🌟 ${Game.items[def.reward.uniqueItem].name}</span>`
                : '';

            return `
                <div class="border-l-4 ${isDone ? 'border-green-700 opacity-50' : (def.isSpecialUnique ? 'border-amber-400 bg-black/85' : 'border-yellow-400 bg-black/80')} pl-4 py-3 mb-3 ml-1 relative shadow-lg group">
                    <div class="flex justify-between items-start">
                        <div class="font-bold ${colorClass} text-base flex items-center gap-2">
                            <span class="${iconColor}">${icon}</span> ${def.title}
                        </div>
                        <div class="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                            ${activeData ? `
                                <button type="button" class="px-2 py-0.5 text-[11px] font-mono font-bold border transition-colors ${isTracked ? 'border-yellow-400 bg-yellow-950/60 text-yellow-300 shadow-[0_0_8px_rgba(250,204,21,0.35)]' : (isSecondaryPin ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300' : 'border-green-700 text-green-300 hover:border-[#39ff14] hover:text-[#39ff14] bg-black/70')}" 
                                        title="${isTracked ? 'Pin lösen' : (isSecondaryPin ? 'Als Fokus-Pin setzen' : 'Auf HUD anpinnen')}"
                                        onclick="event.stopPropagation(); Game.trackQuest('${def.id}');">
                                    ${isTracked ? '📌 FOKUS-PIN' : (isSecondaryPin ? '📌 GEPINNT' : '☆ ANPINNEN')}
                                </button>
                            ` : ''}
                            ${activeData && navZiel ? `
                                <button type="button" class="px-2 py-0.5 text-[11px] font-mono font-bold border border-cyan-600/80 text-cyan-300 hover:bg-cyan-950/40 bg-black/70"
                                        title="Navigationsziel auf Weltkarte öffnen"
                                        onclick="event.stopPropagation(); Game.trackQuest('${def.id}', 'focus'); UI.switchView('worldmap');">
                                    🧭 ZIEL
                                </button>
                            ` : ''}
                            ${!isLocked && !isDone ? `<span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded border border-green-700">LVL ${def.minLvl}</span>` : ''}
                        </div>
                    </div>
                    
                    ${!isDone && !isLocked ? `<div class="text-sm text-green-100 mt-2 mb-3 leading-relaxed">${def.desc}</div>` : ''}
                    
                    ${activeData ? `
                        <div class="w-full bg-gray-800 border border-gray-600 h-3 mt-1 mb-1 rounded-sm overflow-hidden">
                            <div class="bg-yellow-500 h-full transition-all duration-500" style="width: ${pct}%"></div>
                        </div>
                        <div class="flex justify-between text-xs font-mono text-yellow-200 font-bold px-1">
                            <span>${activeData.progress} / ${activeData.max}</span>
                            <span>${pct}%</span>
                        </div>
                        ${detailHtml}
                        ${navZiel ? `<div class="mt-2 text-xs font-mono text-cyan-300 flex items-center gap-1">🧭 ZIELSETZUNG: [${navZiel.x}, ${navZiel.y}]${def.navTarget === 'city' ? ' (STADT)' : ''}</div>` : ''}
                        <div class="mt-3 text-xs text-yellow-500 font-bold border-t border-dashed border-gray-700 pt-2 flex flex-wrap items-center gap-2">
                            <span>BELOHNUNG:</span>
                            ${uniqueRewardHtml}
                            ${def.reward?.caps ? '<span class="text-yellow-300">'+def.reward.caps + ' KK</span>' : ''}
                            ${def.reward?.xp ? '<span class="text-cyan-300">'+def.reward.xp + ' XP</span>' : ''}
                            ${Array.isArray(def.reward?.items) ? def.reward.items.map(it => {
                                const nm = (Game.items && Game.items[it.id] && Game.items[it.id].name) || it.id;
                                return `<span class="text-green-300">${it.c > 1 ? it.c + '× ' : ''}${nm}</span>`;
                            }).join('') : ''}
                            ${def.unlockCompanion ? `<span class="text-cyan-300">🐕 Begleiter (${def.unlockCompanion.toUpperCase()})</span>` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        };

        const activeIdSet = new Set((Game.state.activeQuests || []).map(q => q && q.id).filter(Boolean));
        const completedIdSet = new Set(Array.isArray(Game.state.completedQuests) ? Game.state.completedQuests : []);

        if(chains.length > 0) {
            const activeChains = chains.filter(chain => chain.some(q => activeIdSet.has(q.id)));
            if (activeChains.length > 0) {
                list.insertAdjacentHTML('beforeend', `<h3 class="text-yellow-500 font-bold text-sm tracking-[0.2em] border-b-2 border-yellow-800 mb-4 pb-1 uppercase">Missionsketten &amp; Geschichte</h3>`);
                const chainLabels = {
                    q_start: 'HAUPT-GESCHICHTE',
                    q_first_aid: 'EINSTIEG & ÜBERLEBEN',
                    q_weapon_mod: 'WAFFEN-WERKSTATT',
                    q_companion_dog: 'BEGLEITER-PFAD'
                };
                activeChains.forEach((chain) => {
                    const activeInChain = chain.filter(q => activeIdSet.has(q.id));
                    const chainContainer = document.createElement('div');
                    chainContainer.className = "mb-6 bg-black/40 p-3 rounded border border-green-900";
                    const prefix = chainLabels[chain[0].id] || 'GESCHICHTE';
                    chainContainer.innerHTML = `<div class="font-bold text-green-300 mb-3 text-base uppercase tracking-wider flex items-center gap-3 border-b border-gray-800 pb-2"><span class="text-2xl">📖</span> <span>${prefix}: ${chain[0].title}</span></div>`;
                    let lineHtml = `<div class="flex flex-col gap-1 border-l-2 border-gray-800 ml-3 pl-4">`;
                    activeInChain.forEach(q => {
                        lineHtml += renderQuestCard(q, 'active');
                    });
                    lineHtml += `</div>`;
                    chainContainer.innerHTML += lineHtml;
                    list.appendChild(chainContainer);
                });
            }
        }

        if(specialUniqueQuests.length > 0) {
            const activeSpecial = specialUniqueQuests.filter(q => activeIdSet.has(q.id));
            if (activeSpecial.length > 0) {
                const specContainer = document.createElement('div');
                specContainer.className = "mb-6";
                specContainer.innerHTML = `<h3 class="text-amber-300 font-bold text-sm tracking-[0.2em] border-b-2 border-amber-700 mb-4 pb-1 uppercase">Spezial-Aufträge: Unikat-Prüfungen (★)</h3>`;
                activeSpecial.forEach(q => {
                    specContainer.innerHTML += renderQuestCard(q, 'active', false);
                });
                list.appendChild(specContainer);
            }
        }

        if(sideQuests.length > 0) {
            const activeSide = sideQuests.filter(q => activeIdSet.has(q.id));
            if(activeSide.length > 0) {
                const sideContainer = document.createElement('div');
                sideContainer.className = "mb-6";
                sideContainer.innerHTML = `<h3 class="text-green-400 font-bold text-sm tracking-[0.2em] border-b-2 border-green-800 mb-4 pb-1 uppercase">Neben-Missionen</h3>`;
                activeSide.forEach(q => {
                    sideContainer.innerHTML += renderQuestCard(q, 'active', false);
                });
                list.appendChild(sideContainer);
            }
        }

        const totalActiveVisible = allDefs.filter(q => q && activeIdSet.has(q.id)).length;
        if (totalActiveVisible === 0) {
            list.insertAdjacentHTML('beforeend', '<div class="border border-green-900/70 bg-black/50 p-4 text-center text-green-300/90 text-sm font-mono mb-4">Aktuell keine offenen Aufträge. Erkunde das Ödland oder steige im Level auf, um neue Aufträge freizuschalten.</div>');
        }

        const completedDefs = allDefs.filter(q => q && completedIdSet.has(q.id));
        if (completedDefs.length > 0) {
            const doneDetails = document.createElement('details');
            doneDetails.id = 'quests-completed-section';
            doneDetails.className = 'mt-4 border border-green-900/80 bg-black/50 p-3';
            doneDetails.innerHTML = `
                <summary class="cursor-pointer select-none text-xs font-bold tracking-[0.16em] text-green-400 uppercase flex items-center justify-between">
                    <span>✔ ABGESCHLOSSENE AUFGABEN (${completedDefs.length})</span>
                    <span class="text-[11px] font-mono text-green-600">ANZEIGEN ▾</span>
                </summary>
                <div class="mt-3 pt-2 border-t border-green-900/60 flex flex-col gap-1">${completedDefs.map(q => renderQuestCard(q, 'done', true)).join('')}</div>
            `;
            list.appendChild(doneDetails);
        }
    }
});
