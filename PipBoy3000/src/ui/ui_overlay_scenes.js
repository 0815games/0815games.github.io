// Handbuch, Changelog, Vault-/Stadt-Einzug, Wanderer-Begegnung & Geisterstadt-Effekte
// Ausgelagert aus ui_render_overlays.js fuer klarere Modulgroessen.

Object.assign(UI, {
    // Handbuch, Patch-Notizen, Navigation, Bug-Melden und Signale sind eigene
    // Unterfenster, keine #ui-dialog-overlay-Dialoge. Alle fuenf schliessen
    // verlaesslich ueber ESC.
    _trapEigeneOverlays: function() {
        if (this._eigenerEscHandler) document.removeEventListener('keydown', this._eigenerEscHandler);
        this._eigenerEscHandler = (e) => {
            if (e.key !== 'Escape') return;
            const manual = document.getElementById('manual-overlay');
            const notizen = document.getElementById('patch-notes-overlay');
            const nav = document.getElementById('nav-eingabe');
            const bug = document.getElementById('bug-report-overlay');
            const pl = document.getElementById('player-list-overlay');
            const poi = document.getElementById('worldmap-poi-overlay');
            if (bug) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseBugModal === 'function') UI.schliesseBugModal();
                else bug.remove();
            } else if (poi && !poi.classList.contains('hidden') && poi.style.display !== 'none') {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.closeWorldPoiWindow === 'function') UI.closeWorldPoiWindow();
            } else if (manual && !manual.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseHandbuch === 'function') UI.schliesseHandbuch();
                else { manual.classList.add('hidden'); manual.style.display = 'none'; }
            } else if (notizen && !notizen.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.hidePatchNotes === 'function') UI.hidePatchNotes();
            } else if (nav && !nav.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseNavigation === 'function') UI.schliesseNavigation();
            } else if (pl && !pl.classList.contains('hidden') && pl.style.display === 'flex') {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.togglePlayerList === 'function') UI.togglePlayerList();
            }
        };
        document.addEventListener('keydown', this._eigenerEscHandler);
    },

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

    aktiviereHandbuchInteraktion: function(container) {
        if (!container) return;
        const kapitelTitel = Array.from(container.querySelectorAll('h2.handbuch-kapitel-titel'));
        if (kapitelTitel.length === 0) return;

        const sektionen = [];
        kapitelTitel.forEach((h2, idx) => {
            const details = document.createElement('details');
            details.className = 'handbuch-kapitel border border-green-800/80 bg-black/70 mb-2.5 transition-colors open:border-green-500/80';
            details.open = idx < 2;
            details.dataset.kapitelIndex = String(idx);

            const summary = document.createElement('summary');
            summary.className = 'cursor-pointer list-none flex items-center justify-between gap-2 px-3 py-2 bg-green-950/35 hover:bg-green-900/40 select-none';
            const titelSpan = document.createElement('span');
            titelSpan.className = 'text-base sm:text-lg font-bold text-[#39ff14] tracking-wide';
            titelSpan.textContent = h2.textContent.trim();
            const toggleIcon = document.createElement('span');
            toggleIcon.className = 'text-xs font-mono text-yellow-400 border border-green-800 px-1.5 py-0.5 shrink-0';
            toggleIcon.textContent = details.open ? '−' : '+';
            summary.appendChild(titelSpan);
            summary.appendChild(toggleIcon);
            details.appendChild(summary);

            const body = document.createElement('div');
            body.className = 'px-3 py-2.5 text-sm text-green-100 leading-relaxed border-t border-green-900/70';

            let cursor = h2.nextSibling;
            const knoten = [];
            while (cursor) {
                const next = cursor.nextSibling;
                if (cursor.nodeType === 1 && (cursor.matches('h2.handbuch-kapitel-titel') || cursor.classList.contains('handbuch-footer'))) {
                    break;
                }
                knoten.push(cursor);
                cursor = next;
            }
            knoten.forEach(node => {
                if (node.nodeType === 1 && node.tagName === 'HR' && !node.nextSibling) return;
                body.appendChild(node);
            });
            details.appendChild(body);
            h2.replaceWith(details);

            details.addEventListener('toggle', () => {
                toggleIcon.textContent = details.open ? '−' : '+';
            });

            sektionen.push({
                details,
                title: titelSpan.textContent,
                searchText: (titelSpan.textContent + ' ' + body.textContent).toLowerCase()
            });
        });

        const leitstand = document.createElement('div');
        leitstand.className = 'handbuch-leitstand border border-green-700 bg-black/85 p-3 mb-3 space-y-2.5';

        const kopf = document.createElement('div');
        kopf.className = 'flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between';

        const suchInput = document.createElement('input');
        suchInput.type = 'search';
        suchInput.placeholder = 'HANDBUCH DURCHSUCHEN (Z.B. V.A.T.S., MOD, KARAWANE, KOOP)...';
        suchInput.className = 'w-full sm:flex-1 bg-black border border-green-600 px-2.5 py-1.5 text-xs sm:text-sm text-[#39ff14] placeholder-green-700 font-mono focus:outline-none focus:border-yellow-400';

        const aktionen = document.createElement('div');
        aktionen.className = 'flex items-center gap-1.5 shrink-0 flex-wrap';

        const statusBadge = document.createElement('span');
        statusBadge.className = 'text-[11px] font-mono text-yellow-300 border border-green-800 bg-green-950/40 px-2 py-1';
        statusBadge.textContent = `${sektionen.length} / ${sektionen.length} KAPITEL`;

        const btnAuf = document.createElement('button');
        btnAuf.type = 'button';
        btnAuf.className = 'text-[11px] font-mono border border-green-600 text-green-300 hover:bg-green-900/50 px-2 py-1';
        btnAuf.textContent = 'ALLE AUF';

        const btnZu = document.createElement('button');
        btnZu.type = 'button';
        btnZu.className = 'text-[11px] font-mono border border-green-800 text-green-400 hover:bg-green-900/50 px-2 py-1';
        btnZu.textContent = 'ALLE ZU';

        aktionen.appendChild(statusBadge);
        aktionen.appendChild(btnAuf);
        aktionen.appendChild(btnZu);
        kopf.appendChild(suchInput);
        kopf.appendChild(aktionen);
        leitstand.appendChild(kopf);

        const chips = document.createElement('div');
        chips.className = 'flex flex-wrap gap-1.5';
        sektionen.forEach((sec) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'text-[11px] font-mono border border-green-800 bg-green-950/30 text-green-300 hover:border-yellow-400 hover:text-yellow-300 px-2 py-1 transition-colors text-left';
            const kurz = sec.title.replace(/^[^\wÄÖÜäöüß]*\s*/, '').split('(')[0].trim();
            chip.textContent = kurz.length > 26 ? kurz.slice(0, 25) + '…' : kurz;
            chip.addEventListener('click', () => {
                sec.details.classList.remove('hidden');
                sec.details.open = true;
                if (typeof sec.details.scrollIntoView === 'function') {
                    sec.details.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
            chips.appendChild(chip);
        });
        leitstand.appendChild(chips);

        const leerHinweis = document.createElement('div');
        leerHinweis.className = 'hidden text-center text-yellow-400 border border-yellow-700/70 bg-black/70 p-3 text-sm font-mono';
        leerHinweis.textContent = 'Keine passenden Handbuch-Kapitel gefunden.';

        btnAuf.addEventListener('click', () => {
            sektionen.forEach(s => { if (!s.details.classList.contains('hidden')) s.details.open = true; });
        });
        btnZu.addEventListener('click', () => {
            sektionen.forEach(s => { s.details.open = false; });
        });

        suchInput.addEventListener('input', () => {
            const q = suchInput.value.trim().toLowerCase();
            let treffer = 0;
            sektionen.forEach((sec, i) => {
                const passt = !q || sec.searchText.includes(q);
                sec.details.classList.toggle('hidden', !passt);
                if (passt) {
                    treffer++;
                    if (q) sec.details.open = true;
                    else sec.details.open = i < 2;
                }
            });
            statusBadge.textContent = `${treffer} / ${sektionen.length} KAPITEL`;
            leerHinweis.classList.toggle('hidden', treffer > 0);
        });

        const ersteSektion = sektionen[0]?.details;
        if (ersteSektion) {
            container.insertBefore(leitstand, ersteSektion);
            container.insertBefore(leerHinweis, ersteSektion);
        }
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
                const html = await UI.ladeHandbuch();
                content.innerHTML = html + '<div class="handbuch-footer"><button class="action-button w-full mt-4 border-red-500 text-red-500" onclick="UI.schliesseHandbuch()">SCHLIESSEN (ESC)</button></div>';
                UI.aktiviereHandbuchInteraktion(content);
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
        
        const leaveBtn = document.createElement('button'); 
        leaveBtn.className = "action-button vault-menu-action vault-menu-leave"; 
        leaveBtn.innerHTML = "🚪 ZURÜCK INS ÖDLAND"; 
        leaveBtn.onclick = () => UI.leaveDialog(); 
        
        box.appendChild(msg);
        box.appendChild(restBtn); 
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
    }
});

