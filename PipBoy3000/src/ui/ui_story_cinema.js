// Pip-Boy 3003 — CRT Story-Cutscene-Player, Ken-Burns-Kino, Sprachausgabe & Archiv
window.StoryCinema = {
    SCENES: {
        intro: {
            id: 'intro',
            act: 'AKT 1 · PROLOG',
            title: 'AUSBRUCH AUS VAULT 101',
            image: 'assets/story/act1_vault_break.jpg',
            audio: 'assets/audio/story/intro.mp3',
            accent: 'border-[#39ff14] text-[#39ff14]',
            particleColor: 'rgba(57, 255, 20, 0.55)',
            beats: [
                {
                    kicker: 'SEKTOR [4,4] // SCHLEUSE ÖFFNET SICH',
                    text: 'Die riesige Panzertür von Vault 101 rollt mit metallischem Dröhnen beiseite. Zum ersten Mal blendet dich das ungefilterte Licht des Ödlands.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'PIP-BOY 3003 // KALIBRIERUNG',
                    text: 'Hinter dir schließen sich die sicheren Stahlkammern. Auf deinem Handgelenk flackern erste Notsignale aus den umliegenden Sektoren.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'AUFBRUCH INS UNBEKANNTE',
                    text: 'Draußen warten drei zerstrittene Städte, alte Vorkriegsgeheimnisse – und ein Schicksal, das nur du neu schreiben kannst.',
                    motion: 'story-kb-pan-left'
                }
            ]
        },
        act2_cities: {
            id: 'act2_cities',
            act: 'AKT 2 · FUNKNETZ',
            title: 'DIE DREI STÄDTE DES ÖDLANDS',
            image: 'assets/story/act2_tri_city.jpg',
            audio: 'assets/audio/story/act2.mp3',
            accent: 'border-yellow-400 text-yellow-300',
            particleColor: 'rgba(250, 204, 21, 0.55)',
            beats: [
                {
                    kicker: 'FERNE RELAIS-FREQUENZEN',
                    text: 'Dein Pip-Boy empfängt schwache Trägerwellen aus allen Himmelsrichtungen: Rusty Springs, die grüne Oase Neu-Arroyo und die gepanzerte Stahl-Zitadelle.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'ZERBRECHLICHES GLEICHGEWICHT',
                    text: 'Jede Siedlung kämpft ums Überleben – doch ein seltsames, verschlüsseltes Rauschen überlagert jeden Kanal im zentralen Sektor.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'DIE SPUR VERDICHTET SICH',
                    text: 'Suche die Kontaktpersonen in den Städten auf und folge dem Störsignal in die verbotenen Ruinen.',
                    motion: 'story-kb-pan-left'
                }
            ]
        },
        act3_ghost: {
            id: 'act3_ghost',
            act: 'AKT 3 · NEBELZONE',
            title: 'SCHATTEN DER GEISTERSTADT',
            image: 'assets/story/act3_ghost_echo.jpg',
            audio: 'assets/audio/story/act3.mp3',
            accent: 'border-purple-400 text-purple-300',
            particleColor: 'rgba(192, 132, 252, 0.6)',
            beats: [
                {
                    kicker: 'SPERRZONE // STRAHLUNGSNEBEL',
                    text: 'Dichter smaragdgrüner Nebel kriecht durch die geborstenen Straßenschluchten der Geisterstadt.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'VORKRIEGS-RELAIS „ECHO“',
                    text: 'Zwischen den Trümmern flackert ein uralter Sendeturm. Eine körperlose Stimme ruft über die Notfrequenz nach einem lebenden Pip-Boy.',
                    motion: 'story-kb-pan-left'
                },
                {
                    kicker: 'DAS VERGESSENE NETZ',
                    text: 'Was unter dieser Stadt begraben liegt, verbindet Rusty Springs, Neu-Arroyo und die Zitadelle mit einer geheimen Kommandozentrale.',
                    motion: 'story-kb-pan-right'
                }
            ]
        },
        act4_archive: {
            id: 'act4_archive',
            act: 'AKT 4 · ENTHÜLLUNG',
            title: 'AKTE PROJEKT OVERLORD',
            image: 'assets/story/act4_overseer_pact.jpg',
            audio: 'assets/audio/story/act4.mp3',
            accent: 'border-cyan-400 text-cyan-300',
            particleColor: 'rgba(34, 211, 238, 0.55)',
            beats: [
                {
                    kicker: 'VAULT 101 // AUFSEHER-ARCHIV',
                    text: 'Mit den Codes aus dem Aufseher-Archiv springen die geheimen EVAK-Projektoren auf. Projekt OVERLORD war niemals bloß ein Gerücht.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'DIE DREI ENERGIEKNOTEN',
                    text: 'Alle drei Siedlungen dienten vor den Bomben als Relais und Energiequellen für einen tief vergrabenen Zentralbunker.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'PAKT DER DREI STÄDTE',
                    text: 'Synchronisiere die Signale aller drei Städte mit dem Stimmen-Terminal der Geisterstadt – dann öffnet sich die Schleuse in Sektor [Q].',
                    motion: 'story-kb-pan-left'
                }
            ]
        },
        act5_breach: {
            id: 'act5_breach',
            act: 'AKT 5 · FINALE',
            title: 'EINBRUCH IN DEN OVERLORD-BUNKER',
            image: 'assets/story/act5_kronos_breach.jpg',
            audio: 'assets/audio/story/act5.mp3',
            accent: 'border-amber-400 text-amber-300',
            particleColor: 'rgba(251, 191, 36, 0.65)',
            beats: [
                {
                    kicker: 'SEKTOR [Q] // PANZERTOR GEÖFFNET',
                    text: 'Unter dröhnendem Stahl geben die meterdicken Vorkriegs-Schleusen des Overlord-Bunkers endlich nach.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'EBENE 1 BIS 3 // FUSIONSKERN',
                    text: 'Tief unter der verbrannten Erde pulsiert der goldene Zentralreaktor – bewacht von Geschützen und schweren Wachrobotern.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'WÄCHTER KRONOS',
                    text: 'Auf der untersten Ebene wartet der unerbittliche Kriegsautomat KRONOS. Nur durch dich fällt heute die Entscheidung über das ganze Ödland.',
                    motion: 'story-kb-pan-left'
                }
            ]
        },
        ending_republic: {
            id: 'ending_republic',
            act: 'FINALE A · EPILOG',
            title: 'DIE NEUE REPUBLIK',
            image: 'assets/story/ending_republic.jpg',
            audio: 'assets/audio/story/end_republic.mp3',
            accent: 'border-emerald-400 text-emerald-300',
            particleColor: 'rgba(52, 211, 153, 0.6)',
            beats: [
                {
                    kicker: 'REAKTOR GEDROSSELT // NETZ STABIL',
                    text: 'Du leitest die saubere Fusionsenergie gerecht an Rusty Springs, Oase Neu-Arroyo und die Stahl-Zitadelle weiter.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'DIE GEMEINSAME CHARTA',
                    text: 'Karawanen ziehen wieder sicher unter offenem Himmel durch vereinte Täler, geschützt von allen drei Städten gemeinsam.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'EIN NEUER MORGEN',
                    text: 'Zum ersten Mal seit dem Großen Krieg blickt das Ödland nicht nur aufs Überleben – sondern voller Hoffnung in die Zukunft.',
                    motion: 'story-kb-pan-left'
                }
            ]
        },
        ending_citadel: {
            id: 'ending_citadel',
            act: 'FINALE B · EPILOG',
            title: 'STÄHLERNE KONTROLLE',
            image: 'assets/story/ending_citadel.jpg',
            audio: 'assets/audio/story/end_citadel.mp3',
            accent: 'border-amber-400 text-amber-300',
            particleColor: 'rgba(245, 158, 11, 0.6)',
            beats: [
                {
                    kicker: 'SICHERHEITSPROTOKOLLE ÜBERNOMMEN',
                    text: 'Du koppelst den Overlord-Kern direkt an das Kommando der Stahl-Zitadelle und schmiedest eine unbezwingbare Bastion.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'SUCHSCHEINWERFER ÜBER DEM ÖDLAND',
                    text: 'Gepanzerte Patrouillen sichern die Handelswege mit eiserner Disziplin. Raider und Mutanten weichen in die äußersten Öden zurück.',
                    motion: 'story-kb-pan-left'
                },
                {
                    kicker: 'ORDNUNG DURCH STAHL',
                    text: 'Der Preis der Freiheit war hoch – doch unter deiner Festungs-Doktrin herrscht Sicherheit von Horizont zu Horizont.',
                    motion: 'story-kb-pan-right'
                }
            ]
        },
        ending_chaos: {
            id: 'ending_chaos',
            act: 'FINALE C · EPILOG',
            title: 'ENTFESSELTES ÖDLAND',
            image: 'assets/story/ending_chaos.jpg',
            audio: 'assets/audio/story/end_chaos.mp3',
            accent: 'border-red-500 text-red-300',
            particleColor: 'rgba(248, 113, 113, 0.65)',
            beats: [
                {
                    kicker: 'ZENTRALKERN ÜBERLADEN',
                    text: 'Du reißt die Kontrollstäbe aus dem Overlord-Reaktor und sprengst das Herz der alten Vorkriegskontrolle für immer.',
                    motion: 'story-kb-zoom-in'
                },
                {
                    kicker: 'FLUCHT AUS DER NOTSCHLEUSE',
                    text: 'Eine gewaltige Lichtsäule erhellt den Nachthimmel, während du in letzter Sekunde über den Kraterrand entkommst.',
                    motion: 'story-kb-pan-right'
                },
                {
                    kicker: 'WILDE FREIHEIT',
                    text: 'Keine Maschine und kein geheimer Bunker wird jemals wieder über das Schicksal der Überlebenden bestimmen.',
                    motion: 'story-kb-pan-left'
                }
            ]
        }
    },

    SCENE_ORDER: ['intro', 'act2_cities', 'act3_ghost', 'act4_archive', 'act5_breach', 'ending_republic', 'ending_citadel', 'ending_chaos'],

    ensureSeenMap: function(state) {
        if (!state || typeof state !== 'object') return {};
        if (!state._seenStoryCutscenes || typeof state._seenStoryCutscenes !== 'object') {
            state._seenStoryCutscenes = {};
        }
        return state._seenStoryCutscenes;
    },

    markSeen: function(state, sceneId) {
        if (!state || !this.SCENES[sceneId]) return;
        const map = this.ensureSeenMap(state);
        map[sceneId] = true;
    },

    getUnlockedList: function(state) {
        const seen = (state && state._seenStoryCutscenes) || {};
        const comp = Array.isArray(state?.completedQuests) ? state.completedQuests : [];
        const active = Array.isArray(state?.activeQuests) ? state.activeQuests : [];
        const unlocked = new Set(Object.keys(seen).filter(k => seen[k]));
        unlocked.add('intro');
        if (comp.includes('q_backpack') || active.some(q => q && ['q_visit_arroyo', 'q_visit_citadel', 'q_radio_silence'].includes(q.id))) unlocked.add('act2_cities');
        if (comp.includes('q_ghost_machine') || active.some(q => q && q.id === 'q_ghost_signal')) unlocked.add('act3_ghost');
        if (state?._vaultArchiveRead || comp.includes('q_story_vault_archive')) unlocked.add('act4_archive');
        if (comp.includes('q_story_tri_city_accord') || comp.includes('q_overlord_breach') || (state?.overlordClearedCount || 0) > 0) unlocked.add('act5_breach');
        const ends = state?.unlockedEndings || {};
        if (ends.republic) unlocked.add('ending_republic');
        if (ends.citadel) unlocked.add('ending_citadel');
        if (ends.chaos) unlocked.add('ending_chaos');
        return unlocked;
    },

    _active: null,

    stop: function() {
        const cur = this._active;
        this._active = null;
        if (!cur) return;
        if (cur.typeTimer) clearInterval(cur.typeTimer);
        if (cur.beatTimer) clearTimeout(cur.beatTimer);
        if (cur.rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(cur.rafId);
        if (cur.audioEl) {
            try { cur.audioEl.pause(); cur.audioEl.src = ''; } catch (_) {}
        }
        if (cur.synthStop) {
            try { cur.synthStop(); } catch (_) {}
        }
        if (cur.overlayEl && cur.overlayEl.parentNode) cur.overlayEl.remove();
        if (cur.keyHandler && typeof document !== 'undefined') {
            document.removeEventListener('keydown', cur.keyHandler, true);
        }
    },

    _startAmbientSynth: function(muted) {
        if (muted || typeof window === 'undefined') return () => {};
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return () => {};
        try {
            const ctx = new AC();
            const master = ctx.createGain();
            master.gain.value = 0.045;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 340;
            filter.connect(master);
            master.connect(ctx.destination);
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            osc1.type = 'sawtooth';
            osc2.type = 'triangle';
            osc1.frequency.value = 55;
            osc2.frequency.value = 82.41;
            osc1.connect(filter);
            osc2.connect(filter);
            osc1.start();
            osc2.start();
            return () => {
                try { master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15); } catch (_) {}
                setTimeout(() => {
                    try { osc1.stop(); osc2.stop(); ctx.close(); } catch (_) {}
                }, 180);
            };
        } catch (_) {
            return () => {};
        }
    },

    play: function(sceneId, opts = {}) {
        const scene = this.SCENES[sceneId];
        if (!scene || typeof document === 'undefined' || !document.body) {
            if (typeof opts.onDone === 'function') opts.onDone();
            return false;
        }
        this.stop();

        if (typeof Game !== 'undefined' && Game.state) {
            this.markSeen(Game.state, sceneId);
            Game.state.inDialog = true;
            if (typeof Game.saveGame === 'function') Game.saveGame();
        }
        if (typeof UI !== 'undefined' && typeof UI.schliesseMenue === 'function') UI.schliesseMenue();

        const host = document.body;
        const overlay = document.createElement('div');
        overlay.id = 'story-cutscene-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', `${scene.act}: ${scene.title}`);
        overlay.className = 'fixed inset-0 z-[5000] bg-black/95 flex items-center justify-center p-2 sm:p-4 pointer-events-auto';

        const card = document.createElement('div');
        card.className = `w-full max-w-3xl bg-[#020b03] border-2 ${scene.accent.split(' ')[0]} shadow-[0_0_40px_rgba(57,255,20,0.3)] flex flex-col overflow-hidden`;

        const topBar = document.createElement('div');
        topBar.className = 'flex items-center justify-between gap-2 px-3 py-2 border-b border-green-900/70 bg-black/90 text-xs font-mono';
        topBar.innerHTML = `<div class="flex items-center gap-2 min-w-0"><span class="px-1.5 py-0.5 border ${scene.accent} font-bold text-[10px] tracking-widest shrink-0">🎞️ ${scene.act}</span><span class="font-bold text-[#39ff14] truncate">${scene.title}</span></div><div class="flex items-center gap-1.5 shrink-0"><button type="button" id="btn-cinema-mute" class="action-button px-2 py-0.5 text-[11px] border-cyan-600 text-cyan-300" style="min-height:1.6rem;margin:0">🔊 TON AN</button><button type="button" id="btn-cinema-skip" class="action-button px-2 py-0.5 text-[11px] border-red-600 text-red-300" style="min-height:1.6rem;margin:0">⏭ ÜBERSPRINGEN [ESC]</button></div>`;

        const stage = document.createElement('div');
        stage.className = 'relative w-full aspect-video bg-black overflow-hidden border-b border-green-900/60';
        const img = document.createElement('img');
        img.src = scene.image;
        img.alt = scene.title;
        img.className = 'w-full h-full object-cover select-none';
        const scan = document.createElement('div');
        scan.className = 'story-crt-scanlines absolute inset-0 pointer-events-none';
        const fxCanvas = document.createElement('canvas');
        fxCanvas.width = 640;
        fxCanvas.height = 360;
        fxCanvas.className = 'absolute inset-0 w-full h-full pointer-events-none';
        const kickerBadge = document.createElement('div');
        kickerBadge.id = 'cinema-kicker';
        kickerBadge.className = 'absolute top-2.5 left-2.5 px-2 py-0.5 bg-black/85 border border-green-600/80 text-[10px] sm:text-xs font-mono text-cyan-300 tracking-widest uppercase';
        const progressBadge = document.createElement('div');
        progressBadge.id = 'cinema-beat-counter';
        progressBadge.className = 'absolute top-2.5 right-2.5 px-2 py-0.5 bg-black/85 border border-green-700/80 text-[10px] sm:text-xs font-mono text-yellow-300';
        stage.append(img, fxCanvas, scan, kickerBadge, progressBadge);

        const subPanel = document.createElement('div');
        subPanel.className = 'p-3 sm:p-4 bg-[#030f05] space-y-3';
        const subtitle = document.createElement('p');
        subtitle.id = 'cinema-subtitle';
        subtitle.className = 'text-sm sm:text-base font-mono text-green-100 leading-relaxed min-h-[3.5rem]';
        const controls = document.createElement('div');
        controls.className = 'flex items-center justify-between gap-2 pt-2 border-t border-green-900/50';
        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'flex items-center gap-1.5';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.id = 'btn-cinema-next';
        nextBtn.className = 'action-button px-4 py-1.5 text-xs sm:text-sm font-bold border-[#39ff14] text-[#39ff14]';
        nextBtn.style.margin = '0';
        controls.append(dotsWrap, nextBtn);
        subPanel.append(subtitle, controls);

        card.append(topBar, stage, subPanel);
        overlay.appendChild(card);
        host.appendChild(overlay);

        const reducedMotion = Boolean(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        let muted = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get && window.PipSettings.get('sound') === false);
        let audioEl = null;
        if (typeof Audio === 'function' && scene.audio) {
            try {
                audioEl = new Audio(scene.audio);
                audioEl.muted = muted;
                if (!muted && typeof audioEl.play === 'function') {
                    const p = audioEl.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
            } catch (_) {
                audioEl = null;
            }
        }
        let synthStop = this._startAmbientSynth(muted);

        const ctx2d = typeof fxCanvas.getContext === 'function' ? fxCanvas.getContext('2d') : null;
        const particles = Array.from({ length: 28 }, (_, i) => ({
            x: (i * 73) % 640,
            y: (i * 47) % 360,
            r: 1 + (i % 3),
            vx: 0.25 + (i % 4) * 0.12,
            vy: -0.15 - (i % 3) * 0.1
        }));

        const stateObj = {
            sceneId,
            beatIndex: 0,
            typeTimer: null,
            beatTimer: null,
            rafId: null,
            audioEl,
            synthStop,
            overlayEl: overlay,
            keyHandler: null
        };
        this._active = stateObj;

        const finish = () => {
            if (this._active !== stateObj) return;
            this.stop();
            if (typeof Game !== 'undefined' && Game.state && !opts.keepInDialog) {
                Game.state.inDialog = false;
            }
            if (typeof opts.onDone === 'function') opts.onDone();
        };

        const drawFx = () => {
            if (this._active !== stateObj || !ctx2d || reducedMotion) return;
            ctx2d.clearRect(0, 0, 640, 360);
            ctx2d.fillStyle = scene.particleColor || 'rgba(57,255,20,0.45)';
            for (const p of particles) {
                p.x = (p.x + p.vx + 640) % 640;
                p.y = (p.y + p.vy + 360) % 360;
                ctx2d.beginPath();
                ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx2d.fill();
            }
            if (typeof requestAnimationFrame === 'function') {
                stateObj.rafId = requestAnimationFrame(drawFx);
            }
        };
        if (ctx2d && !reducedMotion && typeof requestAnimationFrame === 'function') {
            stateObj.rafId = requestAnimationFrame(drawFx);
        }

        const renderBeat = (idx) => {
            if (this._active !== stateObj) return;
            if (stateObj.typeTimer) { clearInterval(stateObj.typeTimer); stateObj.typeTimer = null; }
            if (stateObj.beatTimer) { clearTimeout(stateObj.beatTimer); stateObj.beatTimer = null; }
            stateObj.beatIndex = idx;
            const beat = scene.beats[idx] || scene.beats[0];
            kickerBadge.textContent = beat.kicker;
            progressBadge.textContent = `SZENE ${idx + 1} / ${scene.beats.length}`;
            nextBtn.textContent = idx + 1 >= scene.beats.length ? '▶ FORTFAHREN' : '▶ NÄCHSTE SZENE';
            img.className = `w-full h-full object-cover select-none ${reducedMotion ? '' : (beat.motion || 'story-kb-zoom-in')}`;

            dotsWrap.innerHTML = '';
            scene.beats.forEach((_, di) => {
                const dot = document.createElement('span');
                dot.className = `inline-block w-2.5 h-2.5 rounded-full border ${di === idx ? 'bg-[#39ff14] border-[#39ff14]' : (di < idx ? 'bg-green-700 border-green-500' : 'border-green-800')}`;
                dotsWrap.appendChild(dot);
            });

            if (reducedMotion || opts.instantText) {
                subtitle.textContent = beat.text;
            } else {
                subtitle.textContent = '';
                let pos = 0;
                stateObj.typeTimer = setInterval(() => {
                    if (this._active !== stateObj) { clearInterval(stateObj.typeTimer); return; }
                    pos += 2;
                    subtitle.textContent = beat.text.slice(0, pos);
                    if (pos >= beat.text.length) {
                        clearInterval(stateObj.typeTimer);
                        stateObj.typeTimer = null;
                    }
                }, 18);
            }

            if (!opts.noAutoAdvance) {
                stateObj.beatTimer = setTimeout(() => {
                    if (this._active !== stateObj) return;
                    if (idx + 1 < scene.beats.length) renderBeat(idx + 1);
                }, 5200);
            }
        };

        const muteBtn = topBar.querySelector('#btn-cinema-mute');
        const syncMute = () => {
            muteBtn.textContent = muted ? '🔇 STUMM' : '🔊 TON AN';
            if (audioEl) audioEl.muted = muted;
            if (muted && stateObj.synthStop) {
                stateObj.synthStop();
                stateObj.synthStop = () => {};
            } else if (!muted) {
                if (audioEl && typeof audioEl.play === 'function') {
                    const p = audioEl.play();
                    if (p && typeof p.catch === 'function') p.catch(() => {});
                }
            }
        };
        syncMute();
        muteBtn.onclick = () => {
            muted = !muted;
            if (!muted) {
                try { if (stateObj.synthStop) stateObj.synthStop(); } catch (_) {}
                stateObj.synthStop = this._startAmbientSynth(false);
            }
            syncMute();
        };

        topBar.querySelector('#btn-cinema-skip').onclick = finish;
        nextBtn.onclick = () => {
            if (stateObj.beatIndex + 1 < scene.beats.length) {
                renderBeat(stateObj.beatIndex + 1);
            } else {
                finish();
            }
        };

        stateObj.keyHandler = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                finish();
            } else if (e.key === ' ' || e.key === 'Enter') {
                if (document.activeElement !== muteBtn && document.activeElement?.id !== 'btn-cinema-skip') {
                    e.preventDefault();
                    nextBtn.click();
                }
            }
        };
        document.addEventListener('keydown', stateObj.keyHandler, true);

        renderBeat(0);
        return true;
    },

    openArchive: function() {
        if (typeof document === 'undefined') return false;
        const overlay = (typeof UI !== 'undefined' && typeof UI.restoreOverlay === 'function') ? UI.restoreOverlay() : null;
        if (!overlay) return false;
        const st = typeof Game !== 'undefined' ? Game.state : null;
        const unlocked = this.getUnlockedList(st);
        if (st) st.inDialog = true;
        if (typeof UI !== 'undefined' && typeof UI.schliesseMenue === 'function') UI.schliesseMenue();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';

        const box = document.createElement('div');
        box.id = 'story-cinema-archive';
        box.className = 'bg-[#030d05] border-2 border-amber-400 p-4 max-w-2xl w-full space-y-3 shadow-[0_0_28px_rgba(245,158,11,0.3)] pointer-events-auto mx-3 max-h-[88vh] overflow-y-auto custom-scrollbar';
        box.onclick = e => e.stopPropagation();

        box.innerHTML = `<div class="flex items-center justify-between gap-2 border-b border-amber-800/60 pb-2"><div><div class="text-[10px] font-mono text-amber-400 uppercase tracking-widest">PIP-BOY MEDIENARCHIV // VERTONTE SZENEN</div><h2 class="text-2xl font-bold font-vt323 text-[#39ff14] leading-none">🎞️ KAMPAGNEN-KINO (${unlocked.size}/${this.SCENE_ORDER.length})</h2></div><button type="button" id="btn-archive-close" class="action-button px-2.5 py-1 text-xs border-green-600 text-green-300" style="margin:0">✕ SCHLIESSEN</button></div>`;

        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2.5';
        this.SCENE_ORDER.forEach(id => {
            const sc = this.SCENES[id];
            const isOpen = unlocked.has(id);
            const card = document.createElement('div');
            card.className = `border p-2.5 flex flex-col gap-2 ${isOpen ? 'border-green-600 bg-black/80' : 'border-green-950 bg-black/40 opacity-60'}`;
            card.innerHTML = `
<div class="relative aspect-video overflow-hidden border border-green-900 bg-black">
  <img src="${sc.image}" alt="${sc.title}" class="w-full h-full object-cover ${isOpen ? '' : 'grayscale brightness-50'}">
  <span class="absolute top-1 left-1 px-1.5 py-0.5 text-[9px] font-mono bg-black/85 border ${sc.accent}">${sc.act}</span>
</div>
<div class="text-xs font-bold font-mono ${isOpen ? 'text-[#39ff14]' : 'text-green-700'}">${isOpen ? sc.title : '🔒 NOCH NICHT FREIGESCHALTET'}</div>`;
            if (isOpen) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'action-button w-full py-1 text-xs font-bold border-amber-400 text-amber-300';
                btn.style.margin = '0';
                btn.textContent = '▶ SZENE ABSPIELEN';
                btn.onclick = () => {
                    this.play(id, {
                        keepInDialog: true,
                        onDone: () => this.openArchive()
                    });
                };
                card.appendChild(btn);
            }
            grid.appendChild(card);
        });
        box.appendChild(grid);
        overlay.appendChild(box);
        box.querySelector('#btn-archive-close').onclick = () => {
            if (typeof UI !== 'undefined' && typeof UI.leaveDialog === 'function') UI.leaveDialog();
        };
        return true;
    }
};

if (typeof UI !== 'undefined') {
    UI.playStoryCutscene = function(sceneId, opts) {
        return window.StoryCinema.play(sceneId, opts);
    };
    UI.openStoryCinemaArchive = function() {
        return window.StoryCinema.openArchive();
    };
}
