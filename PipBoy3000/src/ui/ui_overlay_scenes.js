// Handbuch, Changelog, Vault-/Stadt-Einzug, Wanderer-Begegnung & Geisterstadt-Effekte
// Ausgelagert aus ui_render_overlays.js fuer klarere Modulgroessen.

Object.assign(UI, {
    ladeHandbuch: async function() {
        const verDisplay = document.getElementById('version-display');
        const ver = verDisplay ? verDisplay.textContent.trim() : Date.now();
        const res = await fetch(`docs/README.md?v=${ver}`);
        if (!res.ok) throw new Error('Handbuch nicht verfügbar');
        const text = await res.text();
        // Der Text stammt aus einer Datei, nicht aus HTML. Vor dem Formatieren
        // escapen, damit weder Markdown noch ein Fehlertext Skripte einschleusen.
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/^---$/gim, '<hr class="border-green-800 my-3">')
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-green-300 mt-3 mb-1">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="handbuch-kapitel-titel text-xl font-bold text-[#39ff14] tracking-wide">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl sm:text-3xl font-bold text-yellow-400 mb-2 border-b border-yellow-500 pb-1">$1</h1>')
            .replace(/`([^`]+)`/g, '<code class="px-1 bg-green-950 border border-green-800 text-yellow-300 font-mono text-xs">$1</code>')
            .replace(/\*\*(.*?)\*\*/g, '<b class="text-yellow-200">$1</b>')
            .replace(/^- (.*$)/gim, '<div class="pl-2 flex items-start gap-2 my-1 leading-relaxed"><span class="text-[#39ff14] shrink-0">▸</span><span>$1</span></div>')
            .replace(/\n/g, '<br>')
            .replace(/(<\/(?:h1|h2|h3|div)>|<hr[^>]*>)<br>/g, '$1');
    },

    showManualOverlay: async function() {
        if (typeof UI.isCombatActive === 'function' && UI.isCombatActive()) {
            if (typeof UI.notifyCombatLocked === 'function') UI.notifyCombatLocked();
            return;
        }
        const overlay = document.getElementById('manual-overlay');
        const content = document.getElementById('manual-content');
        // UI. statt this.: auch ungebundene Aufrufe muessen das Fenster
        // korrekt nach #main-content (unter dem Header) haengen.
        if (typeof UI.schliesseMenueUndUnterfenster === 'function') {
            UI.schliesseMenueUndUnterfenster('manual-overlay');
        } else if(UI.els && UI.els.navMenu) {
            UI.els.navMenu.classList.add('hidden');
            UI.els.navMenu.style.display = 'none';
        }
        if (overlay) {
            if (typeof UI.haengeFensterEin === 'function') UI.haengeFensterEin(overlay);
            UI._trapEigeneOverlays();
            overlay.onclick = (e) => { if (e.target === overlay && typeof UI.schliesseHandbuch === 'function') UI.schliesseHandbuch(); };
        }
        if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = true;
        if(overlay && content) {
            content.innerHTML = '<div class="text-center animate-pulse">Lade Handbuch...</div>';
            overlay.style.display = 'flex'; overlay.classList.remove('hidden');
            try {
                if (typeof UI.aktiviereHandbuchInteraktion !== 'function' && typeof UI.loadWikiChunk === 'function') {
                    await UI.loadWikiChunk();
                }
                const html = await UI.ladeHandbuch();
                content.innerHTML = html + '<div class="handbuch-footer"><button class="action-button w-full mt-4 border-red-500 text-red-500" onclick="UI.schliesseHandbuch()">SCHLIESSEN (ESC)</button></div>';
                if (typeof UI.aktiviereHandbuchInteraktion === 'function') UI.aktiviereHandbuchInteraktion(content);
            } catch(e) { content.textContent = 'Fehler beim Laden des Handbuchs. Bitte erneut versuchen.'; }
        }
    },

    // Die fruehere LOGS-Ansicht (blau, Markdown aus docs/change.log) ist
    // ersetzt: Blau kommt im Entwurf nicht vor, und eine Datei per fetch zu
    // lesen hiess, ohne Netz stand dort eine Fehlermeldung. Die Inhalte
    // stehen jetzt in src/ui/ui_patch_notes.js und werden im Pip-Boy-Stil
    // gezeichnet - mit dem laufenden Build daneben.
    showChangelogOverlay: function() {
        if (typeof UI.showPatchNotes === 'function') UI.showPatchNotes();
    },

    // Filmische Szene aus zwei illustrierten Ebenen (kein Videostream). Der
    // Timer ist abbrechbar: Logout/Charakterwechsel darf kein altes Menue
    // wieder oeffnen. Ueberspringen und reduzierte Bewegung fuehren direkt
    // zum gleichen Menue und veraendern keine Spielmechanik.
    _cancelVaultCinematic: function() {
        if (this._vaultTimer) clearTimeout(this._vaultTimer);
        this._vaultTimer = null;
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountVault === 'function') {
            window.World3D.unmountVault();
        }
        const layer = document.getElementById('vault-anim-layer');
        if (layer) layer.remove();
    },

    enterVault: function() {
        if (!Game.state || Game.state.inDialog || document.getElementById('vault-anim-layer')) return false;
        const spielstand = Game.state;
        spielstand.inDialog = true;
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
        if (typeof this.stopJoystick === 'function') this.stopJoystick();
        if (typeof this.update === 'function') this.update(true);
        if (typeof UI.log === 'function') UI.log('Das schwere Vault-Tor knirscht...', 'text-yellow-400');
        if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('gate');
        const animAus = typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations');
        const reduziert = animAus || (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (reduziert) { this._showVaultMenuInternal(); return true; }

        const animLayer = document.createElement('div');
        animLayer.id = 'vault-anim-layer';
        animLayer.className = 'vault-cinematic';
        animLayer.setAttribute('role', 'dialog');
        animLayer.setAttribute('aria-label', 'Der Eingang zur Vault öffnet sich');
        animLayer.innerHTML = `
<div class="vault-cinematic-corridor" aria-hidden="true"></div>
<div class="vault-cinematic-vignette" aria-hidden="true"></div>
<div class="vault-cinematic-door" aria-hidden="true"></div>
<div class="vault-cinematic-caption" aria-hidden="true"><span>VAULT 101</span><small>ZUGANG WIRD FREIGEGEBEN</small></div>
<button type="button" class="vault-cinematic-skip">ÜBERSPRINGEN</button>`;
        document.body.appendChild(animLayer);
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.ensureReadyForVault === 'function') {
            window.World3D.ensureReadyForVault(animLayer);
        }
        const abschliessen = () => {
            if (document.getElementById('vault-anim-layer') !== animLayer) return;
            this._cancelVaultCinematic();
            if (Game.state === spielstand && spielstand.inDialog && !spielstand.isGameOver) this._showVaultMenuInternal();
        };
        const skip = animLayer.querySelector('.vault-cinematic-skip');
        skip.onclick = abschliessen;
        skip.focus({preventScroll: true});
        this._vaultTimer = setTimeout(abschliessen, 5000);
        return true;
    },

    _showVaultMenuInternal: function() {
        const overlay = this.restoreOverlay(); 
        overlay.style.display = 'flex';
        overlay.innerHTML = ''; 

        if(Game.state) Game.state.inDialog = true;
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
        if (typeof this.update === 'function') this.update(true); 
        
        const box = document.createElement('div');
        box.className = "vault-menu-panel";
        box.onclick = (e) => e.stopPropagation();

        const msg = document.createElement('div');
        msg.innerHTML = `
<div class='vault-menu-kicker'>VAULT-TEC // SICHERHEITSBEREICH</div>
<h2 class='vault-menu-title'>VAULT <span>101</span></h2>
<div class='vault-menu-divider'></div>
<p class='vault-menu-description'>Willkommen zuhause, Bewohner.<br>Hier bist du sicher vor dem Ödland.</p>
        `;
        
        const restBtn = document.createElement('button'); 
        restBtn.className = "action-button vault-menu-action vault-menu-rest"; 
        restBtn.innerHTML = "🛏️ AUSRUHEN (GRATIS)"; 
        restBtn.onclick = () => { 
            if(Game.state) {
                Game.state.hp = Game.state.maxHp || 20; 
                if(Game.state.rad !== undefined) Game.state.rad = 0; 
                if(Game.state.rads !== undefined) Game.state.rads = 0; 
                if(typeof Game.saveGame === 'function') Game.saveGame();
                if(typeof UI.update === 'function') UI.update();
            }
            this.showInfoDialog("DEKONTAMINIERT & AUSGERUHT", "Du hast sicher in der Vault geschlafen. Deine TP sind vollständig regeneriert und die Dekontaminationsduschen haben jegliche Verstrahlung abgewaschen!");
        }; 
        
        const archiveBtn = document.createElement('button');
        const archiveActive = Boolean(Game?.state?.activeQuests?.some(q => q && q.id === 'q_story_vault_archive'));
        archiveBtn.className = `action-button vault-menu-action ${archiveActive ? 'border-cyan-400 text-cyan-200 animate-pulse' : 'border-green-700 text-green-300'}`;
        archiveBtn.innerHTML = archiveActive ? "🖥️ AUFSEHER-ARCHIV (HAUPTQUEST!)" : "🖥️ AUFSEHER-ARCHIV (STORY)";
        archiveBtn.onclick = () => {
            window.StoryCampaign?.accessVaultStoryArchive(Game);
            if (typeof this.playStoryCutscene === 'function') {
                this.playStoryCutscene('act4_archive');
            }
        };

        const vanceBtn = document.createElement('button');
        vanceBtn.id = 'btn-vault-vance';
        vanceBtn.className = 'action-button vault-menu-action border-emerald-400 text-emerald-200 font-bold';
        vanceBtn.innerHTML = '🎭 MIT AUFSEHER VANCE SPRECHEN';
        vanceBtn.onclick = () => this.openStoryDialogue?.('vance');

        const vnSummary = window.VaultNetwork?.getProgressSummary(Game?.state) || { done: 0, total: 4, subRailUnlocked: false };
        const subRailBtn = document.createElement('button');
        subRailBtn.id = 'btn-vault-subrail';
        subRailBtn.className = 'action-button vault-menu-action border-cyan-400 text-cyan-200 font-bold';
        subRailBtn.innerHTML = `🚇 SUB-RAIL NETZWERK (${vnSummary.done}/${vnSummary.total} VAULTS)`;
        subRailBtn.onclick = () => UI.VaultNetwork?.openHub();

        const leaveBtn = document.createElement('button'); 
        leaveBtn.className = "action-button vault-menu-action vault-menu-leave"; 
        leaveBtn.innerHTML = "🚪 ZURÜCK INS ÖDLAND"; 
        leaveBtn.onclick = () => UI.leaveDialog(); 
        
        box.appendChild(msg);
        box.appendChild(restBtn); 
        box.appendChild(vanceBtn);
        box.appendChild(archiveBtn);
        box.appendChild(subRailBtn);
        if (vnSummary.subRailUnlocked) {
            const ftBtn = document.createElement('button');
            ftBtn.id = 'btn-vault-fasttravel';
            ftBtn.className = 'action-button vault-menu-action border-yellow-400 text-yellow-300 font-bold';
            ftBtn.innerHTML = '🚅 SUB-RAIL SCHNELLREISE (STÄDTE)';
            ftBtn.onclick = () => UI.VaultNetwork?.openFastTravel();
            box.appendChild(ftBtn);
        }
        box.appendChild(leaveBtn);
        overlay.appendChild(box);
    },

    _cancelCityCinematic: function() {
        if (this._cityTimer) clearTimeout(this._cityTimer);
        this._cityTimer = null;
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountScene === 'function') {
            window.World3D.unmountScene();
        }
        const layer = document.getElementById('city-anim-layer');
        if (layer) layer.remove();
    },

    enterCityCinematic: function(onComplete, cityId = 'rusty_springs') {
        if (!Game || !Game.state || document.getElementById('city-anim-layer')) return false;
        const spielstand = Game.state;
        spielstand.inDialog = true;
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
        if (typeof this.stopJoystick === 'function') this.stopJoystick();
        if (typeof this.update === 'function') this.update(true);
        if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('gate');

        const gateMeta = {
            rusty_springs: {
                title: 'RUSTY SPRINGS',
                sub: 'EST. 2077 // HANDELSPOSTEN',
                log: 'Die rostigen Tore von Rusty Springs öffnen sich...',
                aria: 'Das Tor von Rusty Springs öffnet sich'
            },
            new_arroyo: {
                title: 'OASE NEU-ARROYO',
                sub: 'HYDROPONIK-ZUFLUCHT // REINES WASSER',
                log: 'Die grünen Schleusen der Oase Neu-Arroyo öffnen sich...',
                aria: 'Die Schleuse von Oase Neu-Arroyo öffnet sich'
            },
            steel_citadel: {
                title: 'STAHL-ZITADELLE',
                sub: 'GEPANZERTE BASTION // WAFFENKAMMER',
                log: 'Die schweren Panzertore der Stahl-Zitadelle fahren auf...',
                aria: 'Das Panzertor der Stahl-Zitadelle öffnet sich'
            }
        }[cityId || 'rusty_springs'] || {
            title: 'RUSTY SPRINGS',
            sub: 'EST. 2077 // HANDELSPOSTEN',
            log: 'Die rostigen Tore von Rusty Springs öffnen sich...',
            aria: 'Das Tor von Rusty Springs öffnet sich'
        };

        const animAus = typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations');
        const reduziert = animAus || (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (reduziert) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(gateMeta.log, "text-yellow-400 font-bold");
            spielstand.inDialog = false;
            if (typeof onComplete === 'function') onComplete();
            return true;
        }

        const animLayer = document.createElement('div');
        animLayer.id = 'city-anim-layer';
        animLayer.className = 'city-cinematic';
        animLayer.setAttribute('role', 'dialog');
        animLayer.setAttribute('aria-label', gateMeta.aria);
        animLayer.innerHTML = `
<div class="city-cinematic-street" aria-hidden="true"></div>
<div id="city-3d-backdrop" class="city-cinematic-3d hidden" aria-hidden="true"></div>
<div class="city-cinematic-vignette" aria-hidden="true"></div>
<div class="city-cinematic-door-left" aria-hidden="true"></div>
<div class="city-cinematic-door-right" aria-hidden="true"></div>
<div class="city-cinematic-caption" aria-hidden="true"><span>${gateMeta.title}</span><small>${gateMeta.sub}</small></div>
<button type="button" class="city-cinematic-skip">ÜBERSPRINGEN</button>
        `;

        document.body.appendChild(animLayer);

        if (typeof window !== 'undefined' && window.World3D && window.World3D.isEnabled?.() && typeof window.World3D.ensureReadyForScene === 'function') {
            const backdrop = document.getElementById('city-3d-backdrop');
            if (backdrop) {
                backdrop.classList.remove('hidden');
                window.World3D.ensureReadyForScene(backdrop, 'town', { cityId: cityId || 'rusty_springs', subView: 'city' });
            }
        }

        const abschliessen = () => {
            if (document.getElementById('city-anim-layer') !== animLayer) return;
            this._cancelCityCinematic();
            if (Game.state === spielstand && !spielstand.isGameOver) {
                spielstand.inDialog = false;
                if (typeof onComplete === 'function') onComplete();
            }
        };

        const skip = animLayer.querySelector('.city-cinematic-skip');
        if (skip) {
            skip.onclick = abschliessen;
            skip.focus({ preventScroll: true });
        }
        this._cityTimer = setTimeout(abschliessen, 5000);
        return true;
    },

    showWandererEncounter: function(tx, ty) {
        if (!Game || !Game.state) return;
        const overlay = this.els && this.els.dialog ? this.els.dialog : document.getElementById('dialog-overlay');
        if (!overlay) return;

        const biome = Game.state.currentBiome || (typeof WorldGen !== 'undefined' && WorldGen.getSectorBiome ? WorldGen.getSectorBiome(Game.state.sector?.x || 0, Game.state.sector?.y || 0) : 'wasteland');
        const biomePersonas = {
            desert: [
                { name: 'Wüsten-Prospektor Cole', role: 'GLÜHENDE SEE · SUCHTRUPP', icon: '🏜️', quote: '„Der Sand hier schluckt ganze Konvois. Wer überleben will, hält Vorrat und Wasser zusammen.“' },
                { name: 'Dünen-Sammlerin Asha', role: 'GLÜHENDE SEE · PLÜNDERIN', icon: '🦂', quote: '„Unter den Dünen liegen noch Vorkriegs-Schaltungen – wenn dich die Skorpione vorher nicht erwischen.“' }
            ],
            forest: [
                { name: 'Botanik-Botin Nora', role: 'WALDLÄUFERIN · NEU-ARROYO', icon: '🌲', quote: '„Zwischen diesen alten Kiefern wachsen noch reine Heilkräuter. Schön, ein freundliches Gesicht zu sehen!“' },
                { name: 'Späher-Jäger Lian', role: 'WALD-KUNDSCHAFTER', icon: '🏹', quote: '„Auf den Waldwegen ist heute nur eine fahrende Karawane unterwegs — halt die Augen nach ihren Laternen offen.“' }
            ],
            jungle: [
                { name: 'Dschungel-Fährtenleser Taro', role: 'DSCHUNGEL-SCOUT', icon: '🌿', quote: '„Die Ranken wuchern jede Ruine zu. Ohne Machete oder Kompass verliert man hier schnell die Orientierung.“' },
                { name: 'Kräuterkundige Mara', role: 'ARROYO-SAMMLERIN', icon: '🍃', quote: '„Feuchte Hitze, aber die besten Heilmittel weit und breit. Brauchst du ein Stimpack?“' }
            ],
            swamp: [
                { name: 'Sumpf-Fährfrau Mara', role: 'TODES-SÜMPFE · LOTSE', icon: '🌫️', quote: '„Tritt nicht neben die Stege. Im trüben Wasser lauern Mirelurks — und manches Wrack aus alter Zeit.“' },
                { name: 'Moor-Sammler Pike', role: 'SUMPF-SCHROTTSUCHER', icon: '🐊', quote: '„Habe gerade einen versunkenen Konvoi geplündert – brauche Platz im Rucksack, bevor der Nebel dichter wird.“' }
            ],
            mountain: [
                { name: 'Berg-Veteran Gus', role: 'FELSENGEBIRGE · WÄCHTER', icon: '⛰️', quote: '„Von den Graten aus sieht man meilenweit über die drei Siedlungen. Kalt hier oben, aber klarer Blick.“' },
                { name: 'Erz-Sucherin Kira', role: 'HOCHLAND-MINERIN', icon: '⛏️', quote: '„In den alten Bunkern steckt mehr Technik, als wir tragen können. Lass uns handeln, bevor ich weiterziehe.“' }
            ],
            city: [
                { name: 'Zitadellen-Kundschafter Rourke', role: 'STADTPATROUILLE', icon: '🏙️', quote: '„In den Straßenschluchten der Stadt trifft man noch echte Karawanen – die letzte ist Richtung Tor weitergezogen.“' },
                { name: 'Relikt-Sammlerin Vex', role: 'RUINEN-SAMMLERIN', icon: '🔦', quote: '„Hinter jeder eingestürzten Ladenfront wartet noch ein Safe oder Terminal – oder ein Raider.“' }
            ],
            wasteland: [
                { name: 'Ödland-Sammler Ben', role: 'SCHROTT-SUCHER', icon: '🧭', quote: '„Habe gerade einen alten Konvoi geplündert – brauche Platz im Rucksack, bevor es dunkel wird.“' },
                { name: 'Späherin Kai', role: 'KARAWANEN-SCOUT', icon: '🥾', quote: '„Halte die Augen offen nach den Kuppeln von Neu-Arroyo, den Türmen der Stahl-Zitadelle und der einen großen Karawane!“' }
            ]
        };
        const personas = biomePersonas[biome] || biomePersonas.wasteland;
        const seed = Math.abs((tx || 1) * 31 + (ty || 1) * 17 + ((Game.state.sector?.x || 0) * 7));
        const npc = personas[seed % personas.length];
        const wKey = `${Game.state.sector?.x || 0},${Game.state.sector?.y || 0}:${tx},${ty}`;
        if (!Game.state._talkedWanderers) Game.state._talkedWanderers = {};
        const isExhausted = () => !!(Game.state._talkedWanderers[wKey] && Game.state._talkedWanderers[wKey + '_rumor'] && Game.state._talkedWanderers[wKey + '_trade']);
        const alreadyGifted = !!Game.state._talkedWanderers[wKey];
        const alreadyRumor = !!Game.state._talkedWanderers[wKey + '_rumor'];
        const alreadyTraded = !!Game.state._talkedWanderers[wKey + '_trade'];

        Game.state.inDialog = true;
        Game.state._encounterTarget = { x: tx, y: ty };
        if (typeof window.World3D !== 'undefined' && window.World3D.focusEncounter) {
            window.World3D.focusEncounter(tx, ty);
        }
        const is3dActive = Boolean(typeof window.World3D !== 'undefined' && window.World3D.isEnabled && window.World3D.isEnabled());
        overlay.style.display = 'flex';
        if (is3dActive) overlay.style.background = 'rgba(0, 0, 0, 0.38)';

        const box = document.createElement('div');
        box.className = 'pip-modal-box w-full max-w-md border-2 border-cyan-400 bg-[#021010]/95 p-5 text-green-300 shadow-2xl space-y-4';

        const close = () => {
            overlay.style.display = 'none';
            overlay.style.background = '';
            overlay.innerHTML = '';
            if (typeof window.World3D !== 'undefined' && typeof window.World3D.unmountPreview === 'function') {
                window.World3D.unmountPreview();
            }
            if (typeof window.World3D !== 'undefined' && window.World3D.clearEncounterFocus) {
                window.World3D.clearEncounterFocus();
            }
            if (Game.state) {
                Game.state.inDialog = false;
                delete Game.state._encounterTarget;
            }
            if (isExhausted() && window.NpcDeparture && typeof window.NpcDeparture.start === 'function') {
                window.NpcDeparture.start(tx, ty, 'W', { name: npc.name });
            }
            if (typeof UI.update === 'function') UI.update();
        };

        const pickRumorTarget = () => {
            const locs = (typeof WorldGen !== 'undefined' && WorldGen.locations) ? WorldGen.locations : {};
            const candidates = [
                locs.oasis ? { name: 'Oase Neu-Arroyo', x: locs.oasis.x, y: locs.oasis.y } : null,
                locs.citadel ? { name: 'Stahl-Zitadelle', x: locs.citadel.x, y: locs.citadel.y } : null,
                locs.city ? { name: 'Rusty Springs', x: locs.city.x, y: locs.city.y } : null,
                locs.ghostTown ? { name: 'Geisterstadt', x: locs.ghostTown.x, y: locs.ghostTown.y } : null
            ].filter(Boolean);
            const pick = candidates[seed % Math.max(1, candidates.length)];
            return pick || null;
        };

        box.innerHTML = `
<div class="flex items-start justify-between gap-2 border-b border-cyan-800 pb-2">
<div>
<div class="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">${npc.role}</div>
<h3 class="text-2xl font-vt323 text-yellow-300 tracking-wider leading-none">${npc.name}</h3>
</div>
<span class="text-2xl">${npc.icon || '🧭'}</span>
</div>
<div id="poi-wanderer-3d-stage" class="hidden w-full h-24 border border-cyan-700/80 bg-[#020a0d] rounded overflow-hidden"></div>
<p class="text-sm italic text-green-200/90 leading-relaxed">${npc.quote}</p>
<div id="wanderer-feedback" class="hidden text-xs font-mono p-2 border border-green-700 bg-black/60 text-[#39ff14]"></div>
<div class="flex flex-col gap-2">
<button type="button" id="w-btn-rumor" class="action-button text-sm py-2 border-cyan-500 text-cyan-300 text-left px-3 ${alreadyRumor ? 'opacity-50' : ''}" ${alreadyRumor ? 'disabled' : ''}>🗺️ ${alreadyRumor ? '✓ BEREITS GEFRAGT (+10 XP)' : 'NACH ORTEN & GERÜCHTEN FRAGEN (+10 XP)'}</button>
<button type="button" id="w-btn-trade" class="action-button text-sm py-2 border-yellow-500 text-yellow-300 text-left px-3 ${alreadyTraded ? 'opacity-50' : ''}" ${alreadyTraded ? 'disabled' : ''}>💊 ${alreadyTraded ? '✓ VORRAT BEREITS GETAUSCHT' : 'VORRAT TAUSCHEN: 1× STIMPACK (35 KK)'}</button>
<button type="button" id="w-btn-gift" class="action-button text-sm py-2 border-green-500 text-[#39ff14] text-left px-3 ${alreadyGifted ? 'opacity-50' : ''}" ${alreadyGifted ? 'disabled' : ''}>🎁 ${alreadyGifted ? 'BEREITS GRUSS GETAUSCHT' : 'FREUNDLICH GRÜSSEN & WEITERZIEHEN (+12 KK)'}</button>
<button type="button" id="w-btn-close" class="action-button text-sm py-2 border-green-800 text-green-400">VERABSCHIEDEN</button>
</div>
        `;

        overlay.innerHTML = '';
        overlay.appendChild(box);
        const wandStage = box.querySelector('#poi-wanderer-3d-stage');
        if (wandStage && is3dActive && typeof window.World3D.ensureReadyForPreview === 'function') {
            wandStage.classList.remove('hidden');
            window.World3D.ensureReadyForPreview(wandStage, { __worldPoi: true, id: 'poi_wanderer', poiKind: 'wanderer' }, null);
        }

        const fb = box.querySelector('#wanderer-feedback');
        const showFb = (msg) => {
            if (!fb) return;
            fb.classList.remove('hidden');
            fb.textContent = msg;
        };
        const checkAllUsedNotice = () => {
            if (isExhausted()) {
                const closeBtn = box.querySelector('#w-btn-close');
                if (closeBtn) closeBtn.textContent = 'VERABSCHIEDEN (ZIEHT WEITER →)';
            }
        };

        box.querySelector('#w-btn-rumor').onclick = (ev) => {
            if (Game.state._talkedWanderers[wKey + '_rumor']) return;
            Game.state._talkedWanderers[wKey + '_rumor'] = true;
            if (!Game.state._talkedWanderers[wKey + '_xp']) {
                Game.state._talkedWanderers[wKey + '_xp'] = true;
                if (typeof Game.gainExp === 'function') Game.gainExp(10);
            }
            const pick = pickRumorTarget();
            const msg = pick ? `${pick.name} liegt in Sektor [${pick.x}, ${pick.y}].` : 'Im Zentrum des Ödlands kreuzen sich alle Karawanenrouten.';
            if (typeof Game.addNotebookNote === 'function') {
                Game.addNotebookNote({
                    id: `wanderer_${wKey}`,
                    title: pick ? `Gerücht: ${pick.name}` : `Gerücht von ${npc.name}`,
                    text: msg,
                    sectorX: pick ? pick.x : null,
                    sectorY: pick ? pick.y : null,
                    source: npc.name,
                    category: 'geruecht'
                });
            }
            ev.currentTarget.disabled = true;
            ev.currentTarget.classList.add('opacity-50');
            ev.currentTarget.textContent = '🗺️ ✓ BEREITS GEFRAGT (+10 XP)';
            showFb(`💡 ${msg} (📓 Im Notizbuch unter Aufgaben gespeichert)`);
            checkAllUsedNotice();
            if (typeof UI.log === 'function') UI.log(`${npc.name}: ${msg} (Notizbuch)`, 'text-cyan-300');
            if (typeof Game.saveGame === 'function') Game.saveGame();
        };

        box.querySelector('#w-btn-trade').onclick = (ev) => {
            if (Game.state._talkedWanderers[wKey + '_trade']) return;
            if ((Game.state.caps || 0) < 35) {
                showFb('Nicht genug Kronkorken (35 KK benötigt).');
                return;
            }
            Game.state._talkedWanderers[wKey + '_trade'] = true;
            Game.state.caps -= 35;
            if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('stimpack', 1);
            ev.currentTarget.disabled = true;
            ev.currentTarget.classList.add('opacity-50');
            ev.currentTarget.textContent = '💊 ✓ VORRAT BEREITS GETAUSCHT';
            showFb('✓ 1× Stimpack gegen 35 KK getauscht!');
            checkAllUsedNotice();
            if (typeof UI.log === 'function') UI.log(`Tausch mit ${npc.name}: +1 Stimpack (-35 KK).`, 'text-yellow-300');
            if (typeof Game.saveGame === 'function') Game.saveGame();
        };

        box.querySelector('#w-btn-gift').onclick = (ev) => {
            if (Game.state._talkedWanderers[wKey]) return;
            Game.state._talkedWanderers[wKey] = true;
            Game.state.caps = (Game.state.caps || 0) + 12;
            ev.currentTarget.disabled = true;
            showFb('✓ „Hier, nimm 12 KK für den Weg!“');
            checkAllUsedNotice();
            if (typeof UI.log === 'function') UI.log(`${npc.name} schenkt dir +12 KK für die Reise.`, 'text-[#39ff14]');
            if (typeof Game.saveGame === 'function') Game.saveGame();
        };

        checkAllUsedNotice();
        box.querySelector('#w-btn-close').onclick = close;
    },

    // ==========================================
    // NEU: GHOST TOWN PSYCHO HORROR EFFEKTE
    // ==========================================

    _ghostTownActive: false,
    _ghostTimeout: null,

    startGhostTownEffects: function() {
        if(this._ghostTownActive) return;
        this._ghostTownActive = true;
        
        if(typeof UI.log === 'function') {
            UI.log("Ein unnatürlicher Schauer läuft dir über den Rücken...", "text-purple-500 italic font-bold");
        }
        
        this.scheduleNextGhostEffect();
    },

    stopGhostTownEffects: function() {
        if(!this._ghostTownActive) return;
        this._ghostTownActive = false;
        
        if(this._ghostTimeout) {
            clearTimeout(this._ghostTimeout);
            this._ghostTimeout = null;
        }
        // Bildschirm normalisieren, falls gerade ein Glitch war
        document.body.style.filter = "none";
    },

    scheduleNextGhostEffect: function() {
        if(!this._ghostTownActive) return;
        
        // Zufälliges Delay zwischen 2 und 8 Sekunden
        const delay = 2000 + Math.random() * 6000; 
        
        this._ghostTimeout = setTimeout(() => {
            this.triggerGhostEffect();
            this.scheduleNextGhostEffect();
        }, delay);
    },

    triggerGhostEffect: function() {
        if(!this._ghostTownActive || Game.state.inDialog) return; // Nicht im Kampf oder Dialogen nerven
        
        const r = Math.random();
        
        if(r < 0.33) {
            // EFFEKT 1: Bildschirm Tearing & Farben invertieren
            document.body.style.filter = "invert(100%) hue-rotate(90deg) grayscale(50%)";
            setTimeout(() => { 
                document.body.style.filter = "none"; 
            }, 100 + Math.random() * 150);
            
        } else if(r < 0.66) {
            // EFFEKT 2: Fake V.A.T.S. Flash (Jumpscare)
            const flash = document.createElement('div');
            flash.className = "fixed inset-0 z-[9000] pointer-events-none flex flex-col items-center justify-center bg-[#1a0000] overflow-hidden";
            flash.innerHTML = `
<div class="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] mix-blend-overlay"></div>
<div class="text-red-600 font-mono text-5xl md:text-7xl font-bold tracking-[1em] animate-pulse opacity-90 text-shadow-md">TARGET: ???</div>
<div class="mt-10 w-full max-w-md border-2 border-red-900 p-4 bg-red-950/50">
<div class="text-red-500 font-mono text-4xl flex justify-between"><span>SOUL</span><span>0%</span></div>
</div>
            `;
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 100 + Math.random() * 100);
            
        } else {
            // EFFEKT 3: Paranoia Text auf dem Bildschirm
            const msgs = ["SIEH HINTER DICH...", "LAUF WEG!", "WIR SIND HIER...", "DEIN ENDE NAHT", "KEIN ENTRINNEN", "NICHT UMNDREHEN"];
            const msg = msgs[Math.floor(Math.random()*msgs.length)];
            
            const txt = document.createElement('div');
            // Zufällige Position
            const top = 20 + Math.random() * 60;
            const left = 20 + Math.random() * 60;
            
            txt.className = `fixed z-[8000] text-red-600 font-mono font-bold text-3xl md:text-5xl pointer-events-none opacity-0 drop-shadow-[0_0_10px_red]`;
            txt.style.top = `${top}%`;
            txt.style.left = `${left}%`;
            txt.style.transform = "translate(-50%, -50%)";
            txt.innerText = msg;
            
            document.body.appendChild(txt);
            
            requestAnimationFrame(() => {
                txt.style.transition = "opacity 0.1s";
                txt.style.opacity = "0.8";
            });
            
            setTimeout(() => {
                txt.style.opacity = "0";
                setTimeout(() => txt.remove(), 200);
            }, 500 + Math.random() * 500);
        }
    },

    showOverlordEntrance: function() {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (Game.state) Game.state.inDialog = true;
        if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
        const cleared = Number(Game?.state?.overlordClearedCount || 0);
        const box = document.createElement('div');
        box.className = 'vault-menu-panel border-amber-500';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `<div class="vault-menu-kicker text-amber-400">VORKRIEGS-KOMMANDOKOMPLEX // FINALE</div><h2 class="vault-menu-title text-amber-300">OVERLORD-<span>BUNKER</span></h2><div class="vault-menu-divider"></div><p class="vault-menu-description">3 tief gestaffelte Ebenen voller Sicherheits-Roboter, Geschütze und Wächter <b>KRONOS</b>.<br>${cleared > 0 ? `<span class="text-cyan-300">Bereits ${cleared}× bezwungen — du kannst erneut ein anderes Ende wählen!</span>` : 'Auf Ebene 3 wartet die Schicksals-Konsole des Ödlands.'}</p>`;
        const enterBtn = document.createElement('button');
        enterBtn.className = 'action-button vault-menu-action border-amber-400 text-amber-200 font-bold';
        enterBtn.innerHTML = '☢️ OVERLORD-BUNKER BETRETEN (3 EBENEN)';
        enterBtn.onclick = () => {
            this.leaveDialog();
            if (typeof this.playStoryCutscene === 'function' && !Game?.state?._seenStoryCutscenes?.act5_breach) {
                this.playStoryCutscene('act5_breach', { onDone: () => Game.enterDungeon('overlord', 1, 1) });
            } else {
                Game.enterDungeon('overlord', 1, 1);
            }
        };
        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'action-button vault-menu-action vault-menu-leave';
        cancelBtn.innerHTML = '🚪 SPÄTER ZURÜCKKEHREN';
        cancelBtn.onclick = () => this.leaveDialog();
        box.appendChild(enterBtn);
        box.appendChild(cancelBtn);
        overlay.appendChild(box);
    },

    showOverlordEndingChoice: function() {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (Game.state) Game.state.inDialog = true;
        const endings = window.StoryCampaign?.ENDINGS || {};
        const unlocked = Game?.state?.unlockedEndings || {};
        const box = document.createElement('div');
        box.className = 'bg-[#030d05] border-2 border-amber-400 p-4 max-w-xl w-full space-y-3 shadow-[0_0_25px_rgba(245,158,11,0.3)]';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `<div class="text-[11px] font-mono text-amber-400 uppercase tracking-widest">OVERLORD-ZENTRALKERN // SCHICKSALS-KONSOLE</div><h2 class="text-2xl font-bold text-[#39ff14]">WÄHLE DAS SCHICKSAL DES ÖDLANDS</h2><p class="text-xs text-green-200 font-mono">Wächter KRONOS ist gefallen. Der Zentralreaktor wartet auf deinen letzten Befehl:</p>`;
        ['republic', 'citadel', 'chaos'].forEach(id => {
            const ed = endings[id];
            if (!ed) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'w-full text-left border border-amber-600/80 hover:border-amber-300 bg-black/80 p-3 space-y-1 transition';
            btn.innerHTML = `<div class="flex items-center justify-between gap-2"><span class="font-bold text-amber-300 text-sm">${ed.icon} ${ed.title}</span>${unlocked[id] ? '<span class="text-[10px] text-cyan-300 font-mono">✔ BEREITS ERLEBT</span>' : ''}</div><div class="text-xs text-green-100">${ed.summary}</div><div class="text-[11px] text-yellow-300 font-mono">${ed.rewardText}</div>`;
            btn.onclick = () => {
                if (typeof this.playStoryCutscene === 'function') {
                    this.playStoryCutscene(`ending_${id}`, {
                        keepInDialog: true,
                        onDone: () => window.StoryCampaign?.chooseEnding(Game, id)
                    });
                } else {
                    window.StoryCampaign?.chooseEnding(Game, id);
                }
            };
            box.appendChild(btn);
        });
        overlay.appendChild(box);
    },

    showOverlordEpilogue: function(ed) {
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (Game.state) Game.state.inDialog = true;
        const sum = window.WastelandChronicle?.getSummary(Game.state) || {};
        const card = window.WastelandChronicle?.formatRunCard(Game.state) || {};
        const endCount = Object.keys(Game?.state?.unlockedEndings || {}).length;
        const box = document.createElement('div');
        box.className = 'bg-[#021004] border-2 border-[#39ff14] p-5 max-w-xl w-full space-y-3 shadow-[0_0_30px_rgba(57,255,20,0.3)]';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `<div class="text-[11px] font-mono text-yellow-400 uppercase tracking-widest">KAMPAGNEN-EPILOG · ${endCount}/3 ENDEN FREIGESCHALTET</div><h2 class="text-2xl font-bold text-[#39ff14]">${ed.icon} ${ed.title}</h2><p class="text-sm text-green-100 leading-relaxed">${ed.summary}</p><div class="border border-green-800 bg-black/70 p-2.5 text-xs font-mono text-cyan-200 space-y-1"><div>🏛️ <b>Vault 101 &amp; Drei Städte:</b> Deine Taten prägen das gesamte Ödland-Netzwerk.</div><div>🎁 <b>Finale-Belohnung:</b> ${ed.rewardText} · <span class="text-yellow-300">Overlord-Gaußgewehr ★</span></div><div>📊 <b>Lauf-Bilanz:</b> Lvl ${Game?.state?.lvl || 1} · ${sum.bossesKilled || 0} Bosse · ${sum.daysSurvived || 1} Tage · ${sum.exploredCount || 0}/100 Sektoren</div>${card.summaryLine ? `<div class="text-[11px] text-green-400 pt-1 border-t border-green-900">${card.summaryLine}</div>` : ''}</div>`;
        if (typeof this.playStoryCutscene === 'function') {
            const filmBtn = document.createElement('button');
            filmBtn.type = 'button';
            filmBtn.id = 'btn-epilogue-cutscene';
            filmBtn.className = 'action-button w-full py-2 font-bold border-cyan-400 text-cyan-200';
            filmBtn.textContent = '🎞️ FINALE-CUTSCENE ANSEHEN';
            filmBtn.onclick = () => this.playStoryCutscene(`ending_${ed.id}`, {
                keepInDialog: true,
                onDone: () => this.showOverlordEpilogue(ed)
            });
            box.appendChild(filmBtn);
        }
        if (window.VeteranPrestige && window.VeteranPrestige.isEligible(Game?.state)) {
            const nextRoman = window.VeteranPrestige.getRoman(window.VeteranPrestige.getTier(Game?.state) + 1);
            const ngBtn = document.createElement('button');
            ngBtn.type = 'button';
            ngBtn.id = 'btn-epilogue-ngplus';
            ngBtn.className = 'action-button w-full py-2 font-bold border-amber-400 text-amber-300';
            ngBtn.textContent = `🎖️ NEUES SPIEL+ (ÖDLAND-VETERAN NG+ ${nextRoman})`;
            ngBtn.onclick = () => this.showVeteranNewGamePlusModal();
            box.appendChild(ngBtn);
        }
        const contBtn = document.createElement('button');
        contBtn.type = 'button';
        contBtn.className = 'action-button w-full py-2 font-bold border-[#39ff14] text-[#39ff14]';
        contBtn.innerHTML = '▶ WEITER IM ÖDLAND (ENDLOS-MODUS)';
        contBtn.onclick = () => {
            this.leaveDialog();
            if (typeof Game.leaveCity === 'function') Game.leaveCity();
        };
        box.appendChild(contBtn);
        overlay.appendChild(box);
    },

    showVeteranNewGamePlusModal: function() {
        const vp = window.VeteranPrestige;
        if (!vp || typeof Game === 'undefined' || !Game.state) return;
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        Game.state.inDialog = true;
        const curTier = vp.getTier(Game.state);
        const nextTier = curTier + 1;
        const nextRoman = vp.getRoman(nextTier);
        const mod = vp.getModifiers(nextTier);
        const box = document.createElement('div');
        box.id = 'veteran-ngplus-modal';
        box.className = 'bg-[#021004] border-2 border-amber-400 p-4 max-w-lg w-full space-y-3 shadow-[0_0_25px_rgba(251,191,36,0.28)]';
        box.onclick = e => e.stopPropagation();
        box.innerHTML = `<div class="text-[11px] font-mono text-amber-400 uppercase tracking-widest">PRESTIGE-MODUS · STUFE ${nextRoman}</div><h2 class="text-xl font-bold text-amber-300">🎖️ ÖDLAND-VETERAN (NG+ ${nextRoman})</h2><div class="border border-amber-700/70 bg-black/70 p-2.5 text-xs font-mono space-y-1 text-green-100"><div><b>Skalierung:</b> Gegner ×${mod.enemyHpMult} HP / ×${mod.enemyDmgMult} DMG · Bosse ×${mod.bossMult} Zähigkeit · +${Math.round((mod.radMult - 1) * 100)}% RAD</div><div><b>Belohnung:</b> +${Math.round((mod.xpMult - 1) * 100)}% XP · +${Math.round((mod.lootMult - 1) * 100)}% KK-Beute · 3 Veteranen-Baupläne + 1× Trauma-Stim</div><div><b>Behalten:</b> Level, S.P.E.C.I.A.L., Perks, Ausrüstung, Inventar, Kronkorken, Bestiarium &amp; Begleiter.</div><div><b>Zurückgesetzt:</b> Neue Welt-Seed, Sektoren, Quests, Story-Kampagne &amp; Camp (Zelt-Bausatz bleibt).</div></div>`;
        const row = document.createElement('div');
        row.className = 'flex gap-2';
        const startBtn = document.createElement('button');
        startBtn.type = 'button';
        startBtn.id = 'btn-confirm-ngplus';
        startBtn.className = 'action-button flex-1 py-2 font-bold border-amber-400 text-amber-300';
        startBtn.textContent = `🎖️ NG+ ${nextRoman} STARTEN`;
        startBtn.onclick = () => vp.startNewGamePlus(Game);
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'action-button px-4 py-2 border-green-700 text-green-300';
        cancelBtn.textContent = 'ABBRECHEN';
        cancelBtn.onclick = () => this.leaveDialog();
        row.appendChild(startBtn);
        row.appendChild(cancelBtn);
        box.appendChild(row);
        overlay.appendChild(box);
    }
});
if (typeof window !== 'undefined') window.SocialViewsLoaded = true;


