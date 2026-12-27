// [2026-12-26] game_vault_network.js - Kampagnenerweiterung "NETZWERK DER VAULTS" (Sub-Rail Core & Mechaniken)
// Läuft im Lazy-Chunk views_social.js (wird beim Öffnen von Vault 101 / Sub-Rail garantiert geladen)

window.VaultNetwork = {
    TYPES: ['vault22', 'vault99', 'vault51', 'vault00'],
    BONUS_TYPES: ['vault77'],
    ALL_TYPES: ['vault22', 'vault99', 'vault51', 'vault00', 'vault77'],

    STATIONS: {
        vault22: {
            id: 'vault22',
            code: 'V-22X',
            num: 1,
            name: 'Vault 22-X: Der Grüne Schlund',
            shortName: 'Vault 22-X',
            subtitle: 'Bio-Katastrophe · O₂-Filter & Sporennester',
            icon: '🌿',
            minLvl: 3,
            questId: 'q_vn_22',
            accent: '#34d399',
            borderCls: 'border-emerald-400',
            textCls: 'text-emerald-300',
            mechanicTag: 'O₂-FILTER & FEUER',
            summary: 'Ein überwucherter Botanik-Vault. Dein O₂-Filter sinkt mit jedem Schritt! Lade ihn an Luftschleusen auf und brenne blockierende Sporennester nieder.',
            boss: { baseId: 'sporeBrute', name: 'Sporen-Mutter MYCELIA', hpMult: 2.35, dmgMult: 1.35, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_thermal_injector', uniqueReward: 'weapon_mycelia_flamer' },
            choices: [
                {
                    id: 'save_researchers',
                    title: '🌱 FORSCHER EVAKUIEREN (OASE-PFAD)',
                    desc: 'Rette die überlebenden Botaniker nach Oase Neu-Arroyo (+30 Oasen-Ruf, +2× Bio-Filter, Oasen-Sanitäter für Vault 00).',
                    rewardItems: [{ id: 'bio_filter', c: 2 }, { id: 'weapon_mycelia_flamer', c: 1 }],
                    cityRep: { id: 'new_arroyo', pts: 30 }
                },
                {
                    id: 'sterilize_trakt',
                    title: '🔥 TRAKT STERILISIEREN (ZITADELLE)',
                    desc: 'Sichere reine Thermo-Daten für die Stahl-Zitadelle und brenne alles aus (+25 Zitadellen-Ruf, +1× Thermo-Injektor, +1× Legendäres Modul).',
                    rewardItems: [{ id: 'mod_thermal_injector', c: 1 }, { id: 'legendary_part', c: 1 }, { id: 'weapon_mycelia_flamer', c: 1 }],
                    cityRep: { id: 'steel_citadel', pts: 25 }
                }
            ]
        },
        vault99: {
            id: 'vault99',
            code: 'V-99',
            num: 2,
            name: 'Vault 99: Der Riss in der Zeit',
            shortName: 'Vault 99',
            subtitle: 'Quanten-Anomalie · Live-Phasenwechsel (Taste T)',
            icon: '⏳',
            minLvl: 5,
            questId: 'q_vn_99',
            accent: '#38bdf8',
            borderCls: 'border-cyan-400',
            textCls: 'text-cyan-300',
            mechanicTag: 'ZEITRISS 2077 ⇄ 2277',
            summary: 'Schalte mitten auf der Karte per Taste [T] oder HUD-Button zwischen dem intakten Vorkriegs-Vault (2077) und der verfallenen Ruine (2277) um, um Brücken & Kraftfelder zu überlisten!',
            boss: { baseId: 'chronoDrone', name: 'CHRONOS-KERN MK-0', hpMult: 2.55, dmgMult: 1.4, xpMult: 3.2, lootMult: 3.2, dropMod: 'mod_chrono_capacitor', uniqueReward: 'weapon_chrono_repeater' },
            choices: [
                {
                    id: 'stabilize_core',
                    title: '⏳ ZEITKERN STABILISIEREN',
                    desc: 'Versiegle den Quanten-Riss geordnet (+1× Chrono-Phasenvisier ★, +2× Quanten-Zelle, Zeit-Navigator für Vault 00).',
                    rewardItems: [{ id: 'helmet_chrono_visor', c: 1 }, { id: 'chrono_cell', c: 2 }, { id: 'weapon_chrono_repeater', c: 1 }]
                },
                {
                    id: 'overload_core',
                    title: '⚡ PHASEN-ENERGIE ABSCHÖPFEN',
                    desc: 'Leite die gesamte Quanten-Spannung in deine Ausrüstung (+1× Quanten-Kondensator, +2× Legendäres Modul, +300 KK).',
                    rewardItems: [{ id: 'mod_chrono_capacitor', c: 1 }, { id: 'legendary_part', c: 2 }, { id: 'weapon_chrono_repeater', c: 1 }],
                    caps: 300
                }
            ]
        },
        vault51: {
            id: 'vault51',
            code: 'V-51',
            num: 3,
            name: 'Vault 51: Unter falscher Flagge',
            shortName: 'Vault 51',
            subtitle: 'Perspektivwechsel · Drohne & Schleich-Infiltration',
            icon: '🕵️',
            minLvl: 7,
            questId: 'q_vn_51',
            accent: '#fbbf24',
            borderCls: 'border-amber-400',
            textCls: 'text-amber-300',
            mechanicTag: 'DROHNE & TARNUNG',
            summary: 'Ebene 1: Du steuerst eine Aufklärungs-Drohne durch Lüftungsschächte und weichst Kameras aus, um dich selbst zu befreien! Ebenen 2–3: Infiltriere als Vault-Offizier und halte den Alarm unter 100%.',
            boss: { baseId: 'vaultGuard', name: 'Aufseher-Klon WARDEN-51', hpMult: 2.75, dmgMult: 1.45, xpMult: 3.4, lootMult: 3.5, dropMod: 'armor_mod_stealth_weave', uniqueReward: 'weapon_warden_silenced' },
            choices: [
                {
                    id: 'spare_clones',
                    title: '🎭 KLON-NETZWERK ÜBERNEHMEN',
                    desc: 'Befreie die Sicherheits-Einheiten von Wardens Kontrolle (+Vault-51 Offizierspanzer ★, Infiltrator-Trupp für Vault 00).',
                    rewardItems: [{ id: 'armor_vault_officer', c: 1 }, { id: 'weapon_warden_silenced', c: 1 }, { id: 'stealth_boy', c: 2 }]
                },
                {
                    id: 'purge_protocol',
                    title: '💣 VOLLSTÄNDIGE LÖSCHUNG',
                    desc: 'Plündere das geheime Waffenlager und lösche alle Klon-Daten (+1× Tarn-Fasergewebe, +2× Legendäres Modul, +450 KK).',
                    rewardItems: [{ id: 'armor_mod_stealth_weave', c: 1 }, { id: 'legendary_part', c: 2 }, { id: 'weapon_warden_silenced', c: 1 }],
                    caps: 450
                }
            ]
        },
        vault00: {
            id: 'vault00',
            code: 'V-00',
            num: 4,
            name: 'Vault 00: Die Schicksals-Zitadelle',
            shortName: 'Vault 00',
            subtitle: 'Heist-Finale · Einsatzteam & Monorail-Flucht',
            icon: '👑',
            minLvl: 8,
            questId: 'q_vn_00',
            accent: '#facc15',
            borderCls: 'border-yellow-400',
            textCls: 'text-yellow-300',
            mechanicTag: 'HEIST & FLUCHT',
            summary: 'Stelle dein 3-Phasen-Einsatzteam zusammen, durchbrich die Sicherheitsringe von OVERSEER PRIME und entkomme vor dem Reaktor-Kollaps zurück zur Monorail!',
            boss: { baseId: 'primeAutomaton', name: 'OVERSEER PRIME', hpMult: 3.1, dmgMult: 1.55, xpMult: 4.5, lootMult: 4.5, dropMod: 'mod_chrono_capacitor', uniqueReward: 'weapon_prime_railgun' },
            choices: [
                {
                    id: 'open_rail_republic',
                    title: '🚅 SUB-RAIL FÜR ALLE STÄDTE ÖFFNEN',
                    desc: 'Verbinde Vault 101 dauerhaft mit Rusty Springs, Oase Neu-Arroyo & Stahl-Zitadelle (+Sub-Rail Schnellreise, +35 Ruf überall, +Sub-Rail-Gausskanone ★).',
                    rewardItems: [{ id: 'weapon_prime_railgun', c: 1 }, { id: 'legendary_part', c: 2 }, { id: 'nuka_quantum', c: 2 }],
                    allCityRep: 35
                },
                {
                    id: 'claim_rail_command',
                    title: '👑 GEHEIMES MONORAIL-MONOPOL',
                    desc: 'Sichere die Vault-00-Tresore exklusiv für dich (+Sub-Rail Schnellreise, +1200 KK, +3× Legendäres Modul, +Sub-Rail-Gausskanone ★).',
                    rewardItems: [{ id: 'weapon_prime_railgun', c: 1 }, { id: 'legendary_part', c: 3 }, { id: 'fusion_core', c: 2 }],
                    caps: 1200
                }
            ]
        },
        vault77: {
            id: 'vault77',
            code: 'V-77',
            num: 5,
            isBonus: true,
            name: 'Vault 77: Das Verlorene Syndikat',
            shortName: 'Vault 77',
            subtitle: 'Bonus-Linie · High-Roller Tresore & Syndikat-Heat',
            icon: '🎰',
            minLvl: 4,
            questId: null,
            accent: '#f472b6',
            borderCls: 'border-pink-400',
            textCls: 'text-pink-300',
            mechanicTag: 'HIGH-ROLLER & HEAT',
            summary: 'Ein geheimer Vorkriegs-Kasino-Vault unter der Monorail! Drehe an den High-Roller-Terminals (Taste F) für Jackpot-Beute & Krit-Boost — aber hoher Heat stärkt den Boss JACKPOT-7!',
            boss: { baseId: 'primeAutomaton', name: 'JACKPOT-7 (Syndikats-Automaton)', hpMult: 2.35, dmgMult: 1.38, xpMult: 3.3, lootMult: 4.0, dropMod: 'mod_chrono_capacitor', uniqueReward: 'weapon_chrono_repeater' },
            choices: [
                {
                    id: 'open_vault77_charity',
                    title: '🏛️ SYNDIKATS-BANK FÜR DAS ÖDLAND ÖFFNEN',
                    desc: 'Verteile die Vorkriegs-Reserven (+30 Ruf Rusty Springs & Neu-Arroyo, +250 KK, +1× Legendäres Modul).',
                    rewardItems: [{ id: 'legendary_part', c: 1 }, { id: 'chrono_cell', c: 1 }],
                    caps: 250,
                    multiCityRep: [
                        { id: 'rusty_springs', pts: 30 },
                        { id: 'new_arroyo', pts: 30 }
                    ]
                },
                {
                    id: 'rig_vault77_jackpot',
                    title: '💎 TRESOR-ALGORITHMUS KNACKEN',
                    desc: 'Sichere die gesamten High-Roller-Reserven für dich (+600 KK, +2× Legendäres Modul, +2× Quanten-Zelle).',
                    rewardItems: [{ id: 'legendary_part', c: 2 }, { id: 'chrono_cell', c: 2 }],
                    caps: 600
                }
            ]
        }
    },

    CREW_ROLES: [
        { key: 'breach', title: 'Phase 1 · Schleusen-Hack (Ebene 1)', desc: 'Öffnet geheime Zugänge & schaltet Abwehr-Geschütze ab.' },
        { key: 'flank', title: 'Phase 2 · Flankenschutz (Ebene 2)', desc: 'Reduziert Gegnerpatrouillen & legt Notvorräte bereit.' },
        { key: 'strike', title: 'Phase 3 · Kern-Schlag (Bosskampf)', desc: 'Unterstützt dich direkt im Gefecht gegen OVERSEER PRIME.' }
    ],

    getAvailableCrew: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const vn = this.ensureState(s);
        const compId = s?.companion?.id || null;
        const unlocked = Array.isArray(s?.unlockedCompanions) ? s.unlockedCompanions : [];
        const hasComp = (id) => compId === id || unlocked.includes(id);
        const rep = (cid) => (window.CityReputation && typeof window.CityReputation.get === 'function') ? window.CityReputation.get(s, cid) : 0;

        const roster = [
            {
                id: 'ede_unit',
                name: 'ED-E Sensor-Sonde',
                specialty: 'breach',
                bonusLabel: hasComp('ede') ? '95% Hack-Erfolg (Rekrutiert!)' : '80% Hack-Erfolg (Sub-Rail Relais)',
                score: hasComp('ede') ? 95 : 80,
                effectDesc: 'Knackt Sicherheitsschleusen auf Ebene 1 & senkt Geschützschaden.'
            },
            {
                id: 'boone_sniper',
                name: 'Craig Boone (Scharfschütze)',
                specialty: 'flank',
                bonusLabel: hasComp('boone') ? '95% Flankenschutz (Rekrutiert!)' : '78% Flankenschutz',
                score: hasComp('boone') ? 95 : 78,
                effectDesc: 'Dezimiert Prime-Patrouillen auf Ebene 2 & markiert Schwachstellen.'
            },
            {
                id: 'rex_hound',
                name: 'Rex (Cyber-Hund)',
                specialty: 'strike',
                bonusLabel: hasComp('rex') ? '95% Sturm-Biss (Rekrutiert!)' : '78% Sturm-Biss',
                score: hasComp('rex') ? 95 : 78,
                effectDesc: 'Verursacht zum Start gegen OVERSEER PRIME 15% Rüstungsriss-DMG.'
            }
        ];

        if (vn.choices.vault22 === 'save_researchers' || rep('new_arroyo') >= 25) {
            roster.push({
                id: 'oasis_medics',
                name: 'Oasen-Sanitäter & Botaniker',
                specialty: 'flank',
                bonusLabel: '92% Feldversorgung',
                score: 92,
                effectDesc: 'Deponiert Bio-Filter & Super-Stimpacks auf Ebene 2 + 25 TP Heilung vor Boss.'
            });
        }
        if (rep('steel_citadel') >= 25 || vn.choices.vault22 === 'sterilize_trakt') {
            roster.push({
                id: 'citadel_sappers',
                name: 'Zitadellen-Pioniere',
                specialty: 'strike',
                bonusLabel: '94% Schwerer Beschuss',
                score: 94,
                effectDesc: 'Feuert Rail-Mörser auf OVERSEER PRIME (-18% Boss-HP zum Kampfstart!).'
            });
        }
        if (vn.completedVaults.vault99) {
            roster.push({
                id: 'chrono_nav',
                name: 'Vault-99 Quanten-Navigator',
                specialty: 'breach',
                bonusLabel: '96% Phasen-Bypass',
                score: 96,
                effectDesc: 'Phasen-Teleport öffnet Ebene-1-Abkürzung & liefert +1× Quanten-Zelle.'
            });
        }
        if (vn.completedVaults.vault51) {
            roster.push({
                id: 'warden_infiltrator',
                name: 'Vault-51 Ghost-Infiltrator',
                specialty: 'breach',
                bonusLabel: '96% Tarn-Sabotage',
                score: 96,
                effectDesc: 'Legt Laser-Gitter lahm & senkt Schaden feindlicher Vollstrecker.'
            });
        }
        return roster;
    },

    isNetworkType: function(t) {
        return this.ALL_TYPES.includes(String(t || ''));
    },

    isNetworkVault: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return Boolean(s && (s.dungeonLevel || 0) > 0 && this.isNetworkType(s.dungeonType));
    },

    getStation: function(t) {
        return this.STATIONS[t] || null;
    },

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { completedVaults: {}, choices: {}, active: null, subRailUnlocked: false, evacBestSteps: null };
        if (!s.vaultNetwork || typeof s.vaultNetwork !== 'object') {
            s.vaultNetwork = {
                completedVaults: {},
                choices: {},
                subRailUnlocked: false,
                evacBestSteps: null,
                active: null
            };
        }
        if (!s.vaultNetwork.completedVaults) s.vaultNetwork.completedVaults = {};
        if (!s.vaultNetwork.choices) s.vaultNetwork.choices = {};
        return s.vaultNetwork;
    },

    isStationUnlocked: function(id, state) {
        const vn = this.ensureState(state);
        if (id === 'vault22') return true;
        if (id === 'vault99') return Boolean(vn.completedVaults.vault22);
        if (id === 'vault51') return Boolean(vn.completedVaults.vault99);
        if (id === 'vault00') return Boolean(vn.completedVaults.vault51);
        if (id === 'vault77') return Boolean((state && (state.lvl || 1) >= 4) || vn.completedVaults.vault22);
        return false;
    },

    getProgressSummary: function(state) {
        const vn = this.ensureState(state);
        const done = this.TYPES.filter(id => Boolean(vn.completedVaults[id])).length;
        return {
            done,
            total: this.TYPES.length,
            subRailUnlocked: Boolean(vn.subRailUnlocked),
            completedVaults: vn.completedVaults,
            choices: vn.choices
        };
    },

    // --- KARTEN-GENERATOR FÜR ALLE 4 NETZWERK-VAULTS ---
    _makeRng: function(seed) {
        let s = Math.abs(Math.floor(Number(seed) || 918273)) % 2147483647;
        if (s <= 0) s = 424242;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    },

    generateLayout: function(w, h, type, level = 1, seed = 4242) {
        const rng = this._makeRng((seed || 4242) + level * 7919 + type.charCodeAt(4) * 131);
        const wall = '#';
        const makeGrid = (fill = wall) => Array(h).fill().map(() => Array(w).fill(fill));
        const inB = (x, y) => x >= 1 && x < w - 1 && y >= 1 && y < h - 1;
        const carve = (grid, x, y, ch = '.') => { if (inB(x, y)) grid[y][x] = ch; };
        const carveRect = (grid, x0, y0, rw, rh, ch = '.') => {
            for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) carve(grid, x, y, ch);
        };
        const carveCorr = (grid, x0, y0, x1, y1, r = 0, ch = '.') => {
            let cx = x0, cy = y0;
            while (cx !== x1 || cy !== y1) {
                for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) carve(grid, cx + dx, cy + dy, ch);
                if (cx !== x1 && (cy === y1 || rng() < 0.5)) cx += (x1 > cx ? 1 : -1);
                else if (cy !== y1) cy += (y1 > cy ? 1 : -1);
            }
            for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) carve(grid, x1 + dx, y1 + dy, ch);
        };

        const startX = Math.floor(w / 2);
        const startY = h - 3;
        let goal = { x: startX, y: 5 };
        const map = makeGrid(wall);
        const extra = {
            type,
            level,
            spores: [],
            airlocks: [],
            sporeZones: [],
            pastMap: null,
            presentMap: null,
            phaseHints: [],
            cameras: [],
            nodes: [],
            vents: [],
            sabotagePos: null,
            heistCrates: [],
            tables: []
        };
        const monsterCandidates = [];
        const chestCandidates = [];

        if (type === 'vault22') {
            // Bio-Gewölbe mit überwucherten Labor-Kuppeln & Sporen-Kammern
            carveRect(map, startX - 3, h - 7, 7, 5);
            const domes = [
                { x: 10, y: 34, r: 4 },
                { x: w - 11, y: 34, r: 4 },
                { x: startX, y: 26, r: 5 },
                { x: 11, y: 15, r: 4 },
                { x: w - 12, y: 15, r: 4 },
                { x: startX, y: 7, r: 4 }
            ];
            domes.forEach((d, idx) => {
                for (let dy = -d.r; dy <= d.r; dy++) {
                    for (let dx = -d.r; dx <= d.r; dx++) {
                        if (dx * dx + dy * dy <= d.r * d.r + (rng() < 0.35 ? 2 : 0)) {
                            carve(map, d.x + dx, d.y + dy, '.');
                        }
                    }
                }
                if (idx > 0 && idx < 5) {
                    monsterCandidates.push({ x: d.x, y: d.y }, { x: d.x + 1, y: d.y - 1 });
                }
            });
            carveCorr(map, startX, startY, domes[0].x, domes[0].y, 1);
            carveCorr(map, startX, startY, domes[1].x, domes[1].y, 1);
            carveCorr(map, domes[0].x, domes[0].y, domes[2].x, domes[2].y, 1);
            carveCorr(map, domes[1].x, domes[1].y, domes[2].x, domes[2].y, 1);
            carveCorr(map, domes[2].x, domes[2].y, domes[3].x, domes[3].y, 1);
            carveCorr(map, domes[2].x, domes[2].y, domes[4].x, domes[4].y, 1);
            carveCorr(map, domes[3].x, domes[3].y, domes[5].x, domes[5].y, 1);
            carveCorr(map, domes[4].x, domes[4].y, domes[5].x, domes[5].y, 1);
            goal = { x: domes[5].x, y: domes[5].y };

            // Luftschleusen (O2-Nachladung) & Sporennester
            extra.airlocks.push(
                { id: `air_1_${level}`, x: domes[0].x, y: domes[0].y, used: false },
                { id: `air_2_${level}`, x: domes[4].x, y: domes[4].y, used: false }
            );
            extra.spores.push(
                { id: `sp_1_${level}`, x: domes[2].x - 2, y: domes[2].y, cleared: false },
                { id: `sp_2_${level}`, x: domes[2].x + 2, y: domes[2].y - 1, cleared: false },
                { id: `sp_3_${level}`, x: domes[3].x, y: domes[3].y + 1, cleared: false }
            );
            extra.sporeZones.push(
                { x: domes[2].x, y: domes[2].y, r: 4 },
                { x: domes[3].x, y: domes[3].y, r: 3 }
            );
            chestCandidates.push({ x: domes[1].x, y: domes[1].y }, { x: domes[3].x - 1, y: domes[3].y - 1 });
        } else if (type === 'vault99') {
            // DUAL-TIMELINE VAULT: presentMap (2277 Ruine) & pastMap (2077 Intakt)
            const present = makeGrid(wall);
            const past = makeGrid(wall);

            // Gemeinsame Hauptkammern in beiden Zeitlinien
            const hubs = [
                { x: startX, y: startY, w: 7, h: 5 },
                { x: startX, y: 34, w: 9, h: 6 },
                { x: 11, y: 24, w: 8, h: 6 },
                { x: w - 12, y: 24, w: 8, h: 6 },
                { x: startX, y: 14, w: 9, h: 6 },
                { x: startX, y: 6, w: 9, h: 5 }
            ];
            hubs.forEach(hb => {
                const x0 = hb.x - Math.floor(hb.w / 2), y0 = hb.y - Math.floor(hb.h / 2);
                carveRect(present, x0, y0, hb.w, hb.h, '.');
                carveRect(past, x0, y0, hb.w, hb.h, '.');
            });

            // 1) Abgrund in der Gegenwart (2277): '~' zwischen Start-Hub und Hub 1 -> in 2077 intakte Brücke '+'!
            for (let x = startX - 6; x <= startX + 6; x++) {
                present[40][x] = '~';
                present[41][x] = '~';
                past[40][x] = (Math.abs(x - startX) <= 1) ? '+' : '~';
                past[41][x] = (Math.abs(x - startX) <= 1) ? '+' : '~';
            }
            carveCorr(present, startX, startY, startX, 42, 1, '.');
            carveCorr(past, startX, startY, startX, 42, 1, '.');
            carveCorr(present, startX, 39, startX, 34, 1, '.');
            carveCorr(past, startX, 39, startX, 34, 1, '.');
            extra.phaseHints.push({ x: startX, y: 40, kind: 'bridge_past', label: '2077 Energiebrücke' });

            // 2) Linker Zweig (Hub 1 -> Hub 2 -> Hub 4): In 2077 Laser-Barriere '#', in 2277 zerfallen ('.')!
            carveCorr(present, startX, 34, 11, 24, 1, '.');
            carveCorr(past, startX, 34, 11, 24, 1, '.');
            // 2077 Barriere quer ueber Linkszweig bei y=29
            for (let x = 6; x < 23; x++) {
                if (past[29][x] === '.') past[29][x] = '#';
            }
            extra.phaseHints.push({ x: 14, y: 29, kind: 'barrier_past', label: '2077 Kraftfeld (2277 aus)' });

            // 3) Rechter Zweig (Hub 1 -> Hub 3 -> Hub 4): Alternative über 2077-Korridor
            carveCorr(present, startX, 34, w - 12, 24, 1, '.');
            carveCorr(past, startX, 34, w - 12, 24, 1, '.');
            // Einsturz in 2277 bei y=29 rechts, frei in 2077
            for (let x = w - 22; x < w - 5; x++) {
                if (present[29][x] === '.') present[29][x] = '#';
            }
            extra.phaseHints.push({ x: w - 14, y: 29, kind: 'rubble_present', label: '2277 Einsturz (2077 offen)' });

            // Verbindung Hub 2 & 3 -> Hub 4
            carveCorr(present, 11, 24, startX, 14, 1, '.');
            carveCorr(past, 11, 24, startX, 14, 1, '.');
            carveCorr(present, w - 12, 24, startX, 14, 1, '.');
            carveCorr(past, w - 12, 24, startX, 14, 1, '.');

            // 4) Finale Brücke vor dem Ziel-Hub (y=10): Abgrund in 2277, intakte Glasbrücke in 2077!
            carveCorr(present, startX, 14, startX, 6, 1, '.');
            carveCorr(past, startX, 14, startX, 6, 1, '.');
            for (let x = startX - 5; x <= startX + 5; x++) {
                present[10][x] = '~';
                past[10][x] = (Math.abs(x - startX) <= 1) ? '+' : '~';
            }
            extra.phaseHints.push({ x: startX, y: 10, kind: 'bridge_past', label: '2077 Chrono-Brücke' });

            goal = { x: startX, y: 6 };

            // Dual-Layer BFS-Garantie über (x, y, phase)
            const canWalk = (g, x, y) => inB(x, y) && g[y][x] !== '#' && g[y][x] !== '^' && g[y][x] !== '~';
            const seen = new Set([`${startX},${startY},present`]);
            const q = [[startX, startY, 'present']];
            let goalReached = false;
            for (let i = 0; i < q.length; i++) {
                const [cx, cy, ph] = q[i];
                if (cx === goal.x && cy === goal.y) { goalReached = true; break; }
                const curG = ph === 'past' ? past : present;
                const othPh = ph === 'past' ? 'present' : 'past';
                const othG = othPh === 'past' ? past : present;
                if (canWalk(othG, cx, cy) && !seen.has(`${cx},${cy},${othPh}`)) {
                    seen.add(`${cx},${cy},${othPh}`);
                    q.push([cx, cy, othPh]);
                }
                for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nx = cx + dx, ny = cy + dy;
                    if (canWalk(curG, nx, ny) && !seen.has(`${nx},${ny},${ph}`)) {
                        seen.add(`${nx},${ny},${ph}`);
                        q.push([nx, ny, ph]);
                    }
                }
            }
            if (!goalReached) {
                carveCorr(present, startX, startY, goal.x, goal.y, 0, '.');
                carveCorr(past, startX, startY, goal.x, goal.y, 0, '.');
            }

            // present -> aktive Start-Map kopieren
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) map[y][x] = present[y][x];
            extra.presentMap = present;
            extra.pastMap = past;
            monsterCandidates.push({ x: startX, y: 34 }, { x: 11, y: 24 }, { x: w - 12, y: 24 }, { x: startX, y: 14 });
            chestCandidates.push({ x: 10, y: 23 }, { x: w - 11, y: 23 });
        } else if (type === 'vault51') {
            // INFILTRATION & DROHNE: Symmetrischer Sicherheits-Trakt mit Schächten, Kameras & Terminals
            carveRect(map, startX - 3, h - 7, 7, 5);
            carveRect(map, 6, 26, 12, 10);
            carveRect(map, w - 18, 26, 12, 10);
            carveRect(map, startX - 6, 16, 13, 8);
            carveRect(map, startX - 5, 4, 11, 7);

            // Hauptflure
            carveCorr(map, startX, startY, startX, 20, 1);
            carveCorr(map, startX, 31, 12, 31, 1);
            carveCorr(map, startX, 31, w - 12, 31, 1);
            carveCorr(map, 12, 26, startX - 4, 20, 1);
            carveCorr(map, w - 12, 26, startX + 4, 20, 1);
            carveCorr(map, startX, 16, startX, 8, 1);
            goal = { x: startX, y: 6 };

            if (level === 1) {
                // Ebene 1: Drohnen-Lüftungsschächte (Abkürzungen) + 2 Pflicht-Sicherheitsknoten + 4 Kameras
                extra.vents.push(
                    { x: startX - 4, y: 38, tx: 12, ty: 34, label: 'Lüftung West' },
                    { x: startX + 4, y: 38, tx: w - 12, ty: 34, label: 'Lüftung Ost' }
                );
                carve(map, startX - 4, 38, '.');
                carve(map, startX + 4, 38, '.');
                extra.nodes.push(
                    { id: 'v51_n1', x: 10, y: 30, hacked: false, kind: 'node', label: 'Sicherheits-Knoten A' },
                    { id: 'v51_n2', x: w - 11, y: 30, hacked: false, kind: 'node', label: 'Sicherheits-Knoten B' }
                );
                extra.cameras.push(
                    { id: 'cam1', x: startX, y: 36, dir: 0, range: 4, disabled: false },
                    { id: 'cam2', x: 14, y: 28, dir: 1, range: 4, disabled: false },
                    { id: 'cam3', x: w - 15, y: 28, dir: 3, range: 4, disabled: false },
                    { id: 'cam4', x: startX, y: 19, dir: 2, range: 4, disabled: false }
                );
            } else {
                // Ebene 2 & 3: Offiziers-Tarnung, Tarn-Terminals & Sabotage-Konsole vor Warden-51
                extra.nodes.push(
                    { id: `v51_t1_${level}`, x: 9, y: 29, hacked: false, kind: 'jammer', label: 'Kamera-Terminal West' },
                    { id: `v51_t2_${level}`, x: w - 10, y: 29, hacked: false, kind: 'jammer', label: 'Kamera-Terminal Ost' }
                );
                if (level >= 3) {
                    extra.sabotagePos = { x: startX - 3, y: 18, done: false };
                }
                extra.cameras.push(
                    { id: `cam_a_${level}`, x: startX, y: 35, dir: 0, range: 4, disabled: false },
                    { id: `cam_b_${level}`, x: 12, y: 31, dir: 2, range: 4, disabled: false },
                    { id: `cam_c_${level}`, x: w - 13, y: 31, dir: 2, range: 4, disabled: false },
                    { id: `cam_d_${level}`, x: startX, y: 20, dir: 1, range: 4, disabled: false },
                    { id: `cam_e_${level}`, x: startX, y: 12, dir: 2, range: 4, disabled: false }
                );
                monsterCandidates.push({ x: 12, y: 28 }, { x: w - 13, y: 28 }, { x: startX, y: 19 }, { x: startX, y: 12 });
            }
            chestCandidates.push({ x: 8, y: 27 }, { x: w - 9, y: 27 });
        } else if (type === 'vault77') {
            // VAULT 77: Das Verlorene Syndikat (Goldene Kasino-Säle & High-Roller Risiko-Terminals)
            carveRect(map, startX - 5, 4, 11, h - 6);
            const halls = [
                { x: 6, y: 31, rw: 12, rh: 9 },
                { x: w - 18, y: 31, rw: 12, rh: 9 },
                { x: 6, y: 16, rw: 12, rh: 9 },
                { x: w - 18, y: 16, rw: 12, rh: 9 }
            ];
            halls.forEach((hl, idx) => {
                carveRect(map, hl.x, hl.y, hl.rw, hl.rh);
                const dy = hl.y + Math.floor(hl.rh / 2);
                carveCorr(map, idx % 2 === 0 ? hl.x + hl.rw : startX + 5, dy, idx % 2 === 0 ? startX - 5 : hl.x, dy, 1);
                const tx = hl.x + Math.floor(hl.rw / 2);
                extra.tables.push({ id: `v77_tbl_${level}_${idx}`, x: tx, y: dy, used: false, label: `Syndikat-Terminal ${idx + 1}` });
                monsterCandidates.push({ x: tx + 2, y: dy - 2 });
                chestCandidates.push({ x: hl.x + 2, y: hl.y + 2 });
            });
            carveRect(map, startX - 6, 4, 13, 7);
            goal = { x: startX, y: 6 };
            monsterCandidates.push({ x: startX, y: 32 }, { x: startX, y: 21 }, { x: startX, y: 13 });
        } else {
            // vault00: Die Schicksals-Zitadelle (Gold-Obsidian Kommando-Komplex + Heist-Korridore)
            carveRect(map, startX - 4, 4, 9, h - 6);
            const wings = [
                { x: 5, y: 31, rw: 13, rh: 9 },
                { x: w - 18, y: 31, rw: 13, rh: 9 },
                { x: 5, y: 16, rw: 13, rh: 10 },
                { x: w - 18, y: 16, rw: 13, rh: 10 }
            ];
            wings.forEach((wg, idx) => {
                carveRect(map, wg.x, wg.y, wg.rw, wg.rh);
                const dy = wg.y + Math.floor(wg.rh / 2);
                carveCorr(map, idx % 2 === 0 ? wg.x + wg.rw : startX + 4, dy, idx % 2 === 0 ? startX - 4 : wg.x, dy, 1);
                monsterCandidates.push({ x: wg.x + Math.floor(wg.rw / 2), y: dy });
                chestCandidates.push({ x: wg.x + 2, y: wg.y + 2 });
            });
            // Zusätzliche Rückweg-Verbindungen für die Monorail-Flucht
            carveCorr(map, 10, 35, 10, 20, 1);
            carveCorr(map, w - 11, 35, w - 11, 20, 1);
            carveRect(map, startX - 6, 3, 13, 8);
            goal = { x: startX, y: 5 };
            monsterCandidates.push({ x: startX, y: 32 }, { x: startX, y: 22 }, { x: startX, y: 13 });
            extra.heistCrates.push({ x: startX - 2, y: 25, taken: false }, { x: startX + 2, y: 15, taken: false });
        }

        // Start & Ausgang (Monorail-Bahnsteig 'E') freihalten
        carveRect(map, startX - 2, startY - 1, 5, 3);
        map[h - 1][startX] = 'E';
        if (extra.presentMap) {
            carveRect(extra.presentMap, startX - 2, startY - 1, 5, 3);
            carveRect(extra.pastMap, startX - 2, startY - 1, 5, 3);
            extra.presentMap[h - 1][startX] = 'E';
            extra.pastMap[h - 1][startX] = 'E';
            extra.presentMap[goal.y][goal.x] = level >= 3 ? 'X' : 'v';
            extra.pastMap[goal.y][goal.x] = level >= 3 ? 'X' : 'v';
        }
        map[goal.y][goal.x] = level >= 3 ? 'X' : 'v';

        // Neben-Truhen vor Endebene
        if (level < 3) {
            for (const c of chestCandidates.slice(0, 2)) {
                if (inB(c.x, c.y) && map[c.y][c.x] === '.') map[c.y][c.x] = 'X';
            }
        }

        // Gegner auf validen Bodenfeldern platzieren
        const pool = type === 'vault22'
            ? ['sporeCarrier', 'sporeBrute']
            : (type === 'vault99' ? ['chronoDrone', 'phaseGhoul']
            : (type === 'vault51' ? ['vaultGuard', 'protectron']
            : (type === 'vault77' ? ['vaultGuard', 'chronoDrone'] : ['primeAutomaton', 'sentryBot'])));
        if (!(type === 'vault51' && level === 1)) {
            const placed = [];
            for (const mc of monsterCandidates) {
                if (placed.length >= 6) break;
                if (!inB(mc.x, mc.y) || map[mc.y][mc.x] !== '.') continue;
                if (Math.abs(mc.x - startX) + Math.abs(mc.y - startY) < 5) continue;
                if (placed.some(p => Math.abs(p.x - mc.x) + Math.abs(p.y - mc.y) < 3)) continue;
                placed.push({ x: mc.x, y: mc.y, kind: pool[placed.length % pool.length] });
            }
            extra.monsters = placed;
        } else {
            extra.monsters = [];
        }

        return {
            map,
            startX,
            startY,
            goal,
            extra
        };
    },

    // --- BETRETEN EINES NETZWERK-VAULTS ---
    enterVault: function(game, type, level = 1, heistPlan = null) {
        if (!game || !game.state) return false;
        const st = game.state;
        const vn = this.ensureState(st);
        const station = this.STATIONS[type];
        if (!station) return false;

        if (level === 1) {
            if (!st.savedPosition || !this.isNetworkType(st.dungeonType)) {
                st.savedPosition = { x: st.player.x, y: st.player.y };
            }
            if (!st.sectorExploredCache) {
                st.sectorExploredCache = JSON.parse(JSON.stringify(st.explored || {}));
            }
            st.dungeonTier = 1;
            st.dungeonMaxLevel = 3;
            vn.active = {
                type,
                level: 1,
                o2: 100,
                phase: 'present',
                mode: type === 'vault51' ? 'drone' : (type === 'vault00' ? 'heist' : 'standard'),
                alarm: 0,
                sabotaged: false,
                evacActive: false,
                evacSteps: 0,
                heistPlan: heistPlan || vn.lastHeistPlan || { breach: 'ede_unit', flank: 'boone_sniper', strike: 'rex_hound' },
                heistLogs: [],
                shieldBreaks: 0,
                turnCount: 0,
                heat: 0,
                jackpotMult: 1,
                tablesWon: 0
            };
            if (heistPlan) vn.lastHeistPlan = { ...heistPlan };
        } else if (!vn.active || vn.active.type !== type) {
            vn.active = {
                type,
                level,
                o2: 100,
                phase: 'present',
                mode: (type === 'vault51' && level === 1) ? 'drone' : (type === 'vault51' ? 'infiltrator' : 'standard'),
                alarm: 0,
                sabotaged: false,
                evacActive: false,
                evacSteps: 0,
                heistPlan: vn.lastHeistPlan || { breach: 'ede_unit', flank: 'boone_sniper', strike: 'rex_hound' },
                heistLogs: [],
                shieldBreaks: 0,
                turnCount: 0,
                heat: 0,
                jackpotMult: 1,
                tablesWon: 0
            };
        } else {
            vn.active.level = level;
            if (type === 'vault51') {
                vn.active.mode = level === 1 ? 'drone' : 'infiltrator';
                if (level === 2) {
                    vn.active.alarm = 0;
                    if (typeof UI !== 'undefined' && UI.log) {
                        UI.log('🎭 TARNUNG AKTIV: Du trägst jetzt die Vault-51 Offiziers-Uniform. Halte den Alarm unter 100%!', 'text-amber-300 font-bold');
                    }
                }
            }
        }

        st.dungeonType = type;
        st.dungeonLevel = level;
        st.dungeonBossDefeated = false;
        st.zone = `${station.shortName} (Ebene ${level}/3)`;
        st.view = 'map';

        const dSeed = (Number(st.worldSeed) || 4242) + level * 1993 + type.charCodeAt(4) * 97;
        const gen = this.generateLayout(game.MAP_W || 50, game.MAP_H || 50, type, level, dSeed);
        st.currentMap = gen.map;
        st.player.x = gen.startX;
        st.player.y = gen.startY;
        vn.active.startX = gen.startX;
        vn.active.startY = gen.startY;
        vn.active.goal = gen.goal;
        vn.active.spores = gen.extra.spores || [];
        vn.active.airlocks = gen.extra.airlocks || [];
        vn.active.sporeZones = gen.extra.sporeZones || [];
        vn.active.presentMap = gen.extra.presentMap || null;
        vn.active.pastMap = gen.extra.pastMap || null;
        vn.active.phaseHints = gen.extra.phaseHints || [];
        vn.active.cameras = gen.extra.cameras || [];
        vn.active.nodes = gen.extra.nodes || [];
        vn.active.vents = gen.extra.vents || [];
        vn.active.sabotagePos = gen.extra.sabotagePos || null;
        vn.active.heistCrates = gen.extra.heistCrates || [];
        vn.active.tables = gen.extra.tables || [];

        // Vault 00 Heist-Boni auf Ebene 1 & 2 anwenden
        if (type === 'vault00') {
            this._applyHeistFloorEffects(game, level, vn.active);
        }

        // Gegner spawnen
        st.monsters = [];
        for (const mSpec of (gen.extra.monsters || [])) {
            const tpl = (game.monsters && game.monsters[mSpec.kind]) || game.monsters?.raider;
            if (!tpl) continue;
            const scale = 1 + Math.max(0, (st.lvl || 1) - 1) * 0.06 + (level - 1) * 0.14;
            const mon = {
                ...tpl,
                id: mSpec.kind,
                x: mSpec.x,
                y: mSpec.y,
                hp: Math.max(25, Math.floor((tpl.hp || 50) * scale)),
                dmg: Math.max(5, Math.floor((tpl.dmg || 10) * (1 + (level - 1) * 0.12))),
                underTile: '.'
            };
            mon.maxHp = mon.hp;
            if (st.currentMap[mon.y] && st.currentMap[mon.y][mon.x] === '.') {
                st.currentMap[mon.y][mon.x] = 'M';
                st.monsters.push(mon);
            }
        }

        // Vault 00 Phase 2 Flankenschutz: reduziert Monsterzahl auf Ebene 2
        if (type === 'vault00' && level === 2 && st.monsters.length > 2) {
            const removeCnt = Math.min(2, st.monsters.length - 2);
            for (let i = 0; i < removeCnt; i++) {
                const rem = st.monsters.pop();
                if (rem && st.currentMap[rem.y]) st.currentMap[rem.y][rem.x] = '.';
            }
        }

        st.explored = {};
        if (typeof game.reveal === 'function') game.reveal(st.player.x, st.player.y, type === 'vault51' && level === 1 ? 8 : 6);
        if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
        if (typeof UI !== 'undefined') {
            if (typeof UI.switchView === 'function') {
                Promise.resolve(UI.switchView('map')).then(() => {
                    if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                    if (typeof UI.update === 'function') UI.update(true);
                });
            }
            if (UI.log && level === 1) {
                UI.log(`${station.icon} ${station.name}: ${station.summary}`, 'text-cyan-300 font-bold');
            }
        }
        return true;
    },

    _applyHeistFloorEffects: function(game, level, active) {
        const plan = active.heistPlan || {};
        if (level === 1 && plan.breach) {
            const msg = plan.breach === 'chrono_nav'
                ? '⏳ HEIST PHASE 1 (Chrono-Navigator): Quanten-Schleichweg geräumt & +1× Quanten-Zelle bereit!'
                : (plan.breach === 'warden_infiltrator'
                    ? '🕵️ HEIST PHASE 1 (Ghost-Infiltrator): Laser-Schranken von Ebene 1 deaktiviert!'
                    : '🤖 HEIST PHASE 1 (ED-E): Sicherheits-Schleusen von Ebene 1 umgangen!');
            if (plan.breach === 'chrono_nav' && typeof game.addToInventory === 'function') game.addToInventory('chrono_cell', 1);
            active.heistLogs.push(msg);
            if (typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-yellow-300 font-bold');
        }
        if (level === 2 && plan.flank) {
            const msg = plan.flank === 'oasis_medics'
                ? '🌿 HEIST PHASE 2 (Oasen-Sanitäter): Vorräte gesichert (+1× Super-Stimpack, +25 TP) & Flanke gedeckt!'
                : '🎯 HEIST PHASE 2 (Boone): Scharfschützen-Feuer schaltet 2 Prime-Patrouillen auf Ebene 2 aus!';
            if (plan.flank === 'oasis_medics') {
                if (typeof game.addToInventory === 'function') game.addToInventory('super_stimpack', 1);
                game.state.hp = Math.min(game.state.maxHp || 100, (game.state.hp || 1) + 25);
            }
            active.heistLogs.push(msg);
            if (typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-yellow-300 font-bold');
        }
    },

    // --- LIVE-PHASENWECHSEL IN VAULT 99 (TASTE T / HUD-BUTTON) ---
    canSwitchPhase: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!this.isNetworkVault(s) || s.dungeonType !== 'vault99') return { ok: false, reason: 'Nur in Vault 99' };
        const act = s.vaultNetwork?.active;
        if (!act || !act.pastMap || !act.presentMap) return { ok: false, reason: 'Keine Zeitriss-Daten' };
        const targetPhase = act.phase === 'past' ? 'present' : 'past';
        const targetMap = targetPhase === 'past' ? act.pastMap : act.presentMap;
        const px = Number(s.player?.x), py = Number(s.player?.y);
        const tile = targetMap[py] && targetMap[py][px];
        if (!tile || ['#', '^', '~'].includes(tile)) {
            return { ok: false, reason: `In ${targetPhase === 'past' ? '2077' : '2277'} ist hier eine Wand/Abgrund!`, targetPhase };
        }
        return { ok: true, targetPhase };
    },

    toggleTimePhase: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state || g.state.dungeonType !== 'vault99') return false;
        const chk = this.canSwitchPhase(g.state);
        if (!chk.ok) {
            if (typeof UI !== 'undefined') {
                if (UI.shakeView) UI.shakeView();
                if (UI.log) UI.log(`⚠ PHASEN-BLOCKADE: ${chk.reason}`, 'text-red-400 font-bold');
            }
            return false;
        }
        const act = g.state.vaultNetwork.active;
        // Monsterpositionen auf aktueller Karte zurücksetzen, bevor Karte getauscht wird
        if (Array.isArray(g.state.monsters) && Array.isArray(g.state.currentMap)) {
            for (const m of g.state.monsters) {
                if (m && g.state.currentMap[m.y] && g.state.currentMap[m.y][m.x] === 'M') {
                    g.state.currentMap[m.y][m.x] = m.underTile || '.';
                }
            }
        }
        act.phase = chk.targetPhase;
        const srcMap = act.phase === 'past' ? act.pastMap : act.presentMap;
        g.state.currentMap = srcMap.map(row => row.slice());
        // Überlebende Monster auf die neue Karte setzen, sofern Feld begehbar
        if (Array.isArray(g.state.monsters)) {
            for (const m of g.state.monsters) {
                if (!m) continue;
                const t = g.state.currentMap[m.y]?.[m.x];
                if (t && !['#', '^', '~', 'X', 'v', 'E'].includes(t)) {
                    m.underTile = t;
                    g.state.currentMap[m.y][m.x] = 'M';
                }
            }
        }
        if (typeof g.renderStaticMap === 'function') g.renderStaticMap();
        if (typeof UI !== 'undefined') {
            if (UI.VaultNetwork?.triggerPhaseFlash) UI.VaultNetwork.triggerPhaseFlash(act.phase);
            if (UI.update) UI.update(true);
            if (UI.log) {
                UI.log(
                    act.phase === 'past'
                        ? '⏳ ZEITLINIE 2077 (VORKRIEG): Intakte Energiebrücken aktiv — Kraftfelder scharf!'
                        : '⏳ ZEITLINIE 2277 (RUINE): Kraftfelder ausgefallen — alte Brücken eingestürzt!',
                    act.phase === 'past' ? 'text-cyan-300 font-bold' : 'text-purple-300 font-bold'
                );
            }
        }
        return true;
    },

    // --- KAMERA-SICHTKEGEL (VAULT 51) ---
    getCameraConeTiles: function(cam, map) {
        if (!cam || cam.disabled || !Array.isArray(map)) return [];
        const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        const [dx, dy] = dirs[((cam.dir % 4) + 4) % 4];
        const [px, py] = [-dy, dx]; // seitlich für schmalen 3-breiten Kegel ab Abstand 2
        const out = [];
        for (let dist = 1; dist <= (cam.range || 4); dist++) {
            const cx = cam.x + dx * dist;
            const cy = cam.y + dy * dist;
            if (!map[cy] || !map[cy][cx] || map[cy][cx] === '#' || map[cy][cx] === '^') break;
            out.push({ x: cx, y: cy });
            if (dist >= 2) {
                for (const s of [-1, 1]) {
                    const sx = cx + px * s, sy = cy + py * s;
                    if (map[sy] && map[sy][sx] && map[sy][sx] !== '#' && map[sy][sx] !== '^') {
                        out.push({ x: sx, y: sy });
                    }
                }
            }
        }
        return out;
    },

    // --- PRO-SCHRITT MECHANIKEN IN NETZWERK-VAULTS ---
    stepPlayer: function(game, nx, ny) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state || !this.isNetworkVault(g.state)) return;
        const st = g.state;
        const act = st.vaultNetwork?.active;
        if (!act) return;
        act.turnCount = (Number(act.turnCount) || 0) + 1;

        // 1) VAULT 22-X: O2-Filter & Luftschleusen
        if (act.type === 'vault22') {
            const inSpore = (act.sporeZones || []).some(z => Math.hypot(nx - z.x, ny - z.y) <= z.r);
            const hasMask = st.equip?.head?.id === 'gas_mask' || st.equip?.head?.id === 'helmet_chrono_visor';
            const drain = (inSpore ? 4.2 : 1.7) * (hasMask ? 0.65 : 1.0);
            act.o2 = Math.max(0, Math.round((Number(act.o2 ?? 100) - drain) * 10) / 10);

            const airlock = (act.airlocks || []).find(a => a.x === nx && a.y === ny);
            if (airlock) {
                act.o2 = 100;
                if (!airlock.used) {
                    airlock.used = true;
                    if (typeof UI !== 'undefined' && UI.log) UI.log('💨 LUFTSCHLEUSE AKTIVIERT: O₂-Filter auf 100% aufgefüllt!', 'text-emerald-300 font-bold');
                }
            }
            if (act.o2 <= 0) {
                const dmg = Math.max(2, Math.round((st.maxHp || 100) * 0.04));
                st.hp = Math.max(1, (st.hp || 10) - dmg);
                if (typeof g.addRadiation === 'function') g.addRadiation(4);
                if (typeof UI !== 'undefined' && UI.log) UI.log(`🫁 O₂-FILTER LEER! Sporenlunge (-${dmg} TP, +4 RAD) — Luftschleuse oder Bio-Filter nutzen!`, 'text-red-400 font-bold');
            }
        }

        // 2) VAULT 51: Kameras drehen, Drohnen-Schächte & Tarnungs-Alarm
        if (act.type === 'vault51') {
            if (act.turnCount % 2 === 0) {
                for (const cam of (act.cameras || [])) {
                    if (cam && !cam.disabled) cam.dir = (cam.dir + 1) % 4;
                }
            }
            // Lüftungsschacht-Teleport auf Ebene 1 (nur Drohne!)
            if (act.mode === 'drone') {
                const vent = (act.vents || []).find(v => v.x === nx && v.y === ny);
                if (vent) {
                    st.player.x = vent.tx;
                    st.player.y = vent.ty;
                    if (typeof g.reveal === 'function') g.reveal(vent.tx, vent.ty, 8);
                    if (typeof UI !== 'undefined' && UI.log) UI.log(`🌀 SCHACHT-DURCHFLUG (${vent.label}): Drohne hinter den Sicherheitslinien positioniert!`, 'text-cyan-300 font-bold');
                }
            }
            // Knoten/Terminal direkt beim Betreten auslösen
            const node = (act.nodes || []).find(n => !n.hacked && n.x === st.player.x && n.y === st.player.y);
            if (node) {
                this._activateVault51Node(g, act, node);
            }
            if (act.sabotagePos && !act.sabotagePos.done && act.sabotagePos.x === st.player.x && act.sabotagePos.y === st.player.y) {
                act.sabotagePos.done = true;
                act.sabotaged = true;
                if (typeof UI !== 'undefined' && UI.log) UI.log('🔧 SABOTAGE ERFOLGREICH: WARDEN-51 verliert 30% Kampfpanzerung & 25% Angriffskraft!', 'text-[#39ff14] font-bold');
            }

            // Kamera-Erkennung prüfen
            const pxNow = st.player.x, pyNow = st.player.y;
            let spotted = false;
            for (const cam of (act.cameras || [])) {
                const cone = this.getCameraConeTiles(cam, st.currentMap);
                if (cone.some(c => c.x === pxNow && c.y === pyNow)) {
                    spotted = true;
                    break;
                }
            }
            if (spotted) {
                if (act.mode === 'drone') {
                    act.shieldBreaks = (act.shieldBreaks || 0) + 1;
                    st.player.x = act.startX;
                    st.player.y = act.startY;
                    if (typeof UI !== 'undefined') {
                        if (UI.shakeView) UI.shakeView();
                        if (UI.log) UI.log('🚨 KAMERA-ERFASSUNG! Drohne zum Startschacht zurückgesetzt (kein TP-Verlust).', 'text-amber-300 font-bold');
                    }
                } else {
                    const stealthMod = st.equip?.body?.mods?.some(m => m === 'armor_mod_stealth_weave');
                    const delta = stealthMod ? 15 : 25;
                    act.alarm = Math.min(100, (Number(act.alarm) || 0) + delta);
                    if (typeof UI !== 'undefined' && UI.log) {
                        UI.log(`🚨 ÜBERWACHUNG! Alarm steigt auf ${act.alarm}% (+${delta}%).`, act.alarm >= 100 ? 'text-red-500 font-bold' : 'text-amber-300');
                    }
                }
            }
        }

        // 3) VAULT 00: Heist-Vorratskisten & Monorail-Evakuierung
        if (act.type === 'vault00') {
            const crate = (act.heistCrates || []).find(c => !c.taken && c.x === nx && c.y === ny);
            if (crate) {
                crate.taken = true;
                if (typeof g.addToInventory === 'function') g.addToInventory('stimpack', 1);
                st.caps = (Number(st.caps) || 0) + 80;
                if (typeof UI !== 'undefined' && UI.log) UI.log('📦 HEIST-VORRATSKISTE: +1× Stimpack & +80 KK geborgen!', 'text-yellow-300 font-bold');
            }
            if (act.evacActive) {
                act.evacSteps = Math.max(0, (Number(act.evacSteps) || 1) - 1);
                // Alle 5 Schritte stürzen kleine Trümmer hinter dem Spieler ein (ohne ihn einzumauern)
                if (act.evacSteps > 0 && act.evacSteps % 5 === 0 && typeof UI !== 'undefined') {
                    if (UI.shakeView) UI.shakeView();
                    if (UI.log) UI.log(`💥 REAKTOR-BEBEN! Noch ${act.evacSteps} Schritte bis zur Monorail-Schleuse [E]!`, 'text-red-400 font-bold');
                }
                if (act.evacSteps === 0) {
                    const dmg = Math.max(5, Math.round((st.maxHp || 100) * 0.15));
                    st.hp = Math.max(1, (st.hp || 10) - dmg);
                    if (typeof UI !== 'undefined' && UI.log) UI.log(`⚠ NOTFALL-TELEPORT ZUR MONORAIL! Du wurdest von Trümmern gestreift (-${dmg} TP).`, 'text-red-400 font-bold');
                    this.completeVault00Escape(g, false);
                    return;
                }
            }
        }
    },

    _activateVault51Node: function(game, act, node) {
        node.hacked = true;
        if (node.kind === 'node') {
            const done = (act.nodes || []).filter(n => n.kind === 'node' && n.hacked).length;
            const total = (act.nodes || []).filter(n => n.kind === 'node').length;
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`💻 KNOTEN GEHACKT (${done}/${total}): ${done >= total ? 'Quarantäne-Schleuse ▼ entriegelt!' : 'Weiter zum nächsten Knoten!'}`, 'text-[#39ff14] font-bold');
            }
        } else if (node.kind === 'jammer') {
            act.alarm = Math.max(0, (Number(act.alarm) || 0) - 35);
            for (const cam of (act.cameras || [])) {
                if (Math.hypot(cam.x - node.x, cam.y - node.y) <= 14) cam.disabled = true;
            }
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🔇 TARN-TERMINAL: Nahe Kameras abgeschaltet & Alarm auf ${act.alarm}% gesenkt!`, 'text-cyan-300 font-bold');
            }
        }
    },

    // --- KONTEXT-AKTION (TASTE F / HUD-BUTTON) ---
    getNearbyInteraction: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!this.isNetworkVault(s)) return null;
        const act = s.vaultNetwork?.active;
        if (!act) return null;
        const px = Number(s.player?.x), py = Number(s.player?.y);

        if (act.type === 'vault22') {
            const sp = (act.spores || []).find(x => !x.cleared && Math.hypot(x.x - px, x.y - py) <= 2.2);
            if (sp) return { kind: 'burn_spore', label: '🔥 SPORENNEST ABFACKELN (F)', target: sp };
            const air = (act.airlocks || []).find(x => Math.hypot(x.x - px, x.y - py) <= 2.2);
            if (air) return { kind: 'airlock', label: '💨 O₂-SCHLEUSE (F)', target: air };
            const hasFilter = (s.inventory || []).some(i => i && i.id === 'bio_filter' && (i.count || 0) > 0);
            if (hasFilter && (act.o2 || 100) < 85) return { kind: 'use_filter', label: '🧪 BIO-FILTER NUTZEN (F)' };
        } else if (act.type === 'vault51') {
            const node = (act.nodes || []).find(n => !n.hacked && Math.hypot(n.x - px, n.y - py) <= 2.2);
            if (node) return { kind: 'hack_node', label: '💻 TERMINAL HACKEN (F)', target: node };
            if (act.sabotagePos && !act.sabotagePos.done && Math.hypot(act.sabotagePos.x - px, act.sabotagePos.y - py) <= 2.2) {
                return { kind: 'sabotage', label: '🔧 WARDEN SABOTIEREN (F)', target: act.sabotagePos };
            }
        } else if (act.type === 'vault77') {
            const tbl = (act.tables || []).find(t => !t.used && Math.hypot(t.x - px, t.y - py) <= 2.2);
            if (tbl) {
                const stake = (s.caps || 0) >= 40 ? '40 KK' : 'CHANCE';
                return { kind: 'syndicate_table', label: `🎰 HIGH-ROLLER (${stake}) (F)`, target: tbl };
            }
        }
        return null;
    },

    playSyndicateTable: function(game, table, forcedRoll = null) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const act = st?.vaultNetwork?.active;
        if (!g || !st || !act || !table || table.used) return null;
        table.used = true;
        const stake = (st.caps || 0) >= 40 ? 40 : 0;
        if (stake > 0) st.caps -= stake;

        const roll = typeof forcedRoll === 'number' ? forcedRoll : Math.random();
        let outcome = 'win';
        if (roll >= 0.65) {
            outcome = 'jackpot';
            const prize = 140 + (stake > 0 ? 40 : 0);
            st.caps = (st.caps || 0) + prize;
            act.jackpotMult = Number(((act.jackpotMult || 1) + 0.15).toFixed(2));
            act.tablesWon = (act.tablesWon || 0) + 1;
            if (typeof g.safeGiveItem === 'function') g.safeGiveItem('chrono_cell', 1);
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🎰 JACKPOT! +${prize} KK, +1× Quanten-Zelle & +15% Krit-Multiplikator!`, 'text-pink-300 font-bold');
            }
        } else if (roll >= 0.25) {
            outcome = 'win';
            const prize = 75 + (stake > 0 ? 25 : 0);
            st.caps = (st.caps || 0) + prize;
            act.tablesWon = (act.tablesWon || 0) + 1;
            if (typeof g.safeGiveItem === 'function') g.safeGiveItem('stimpack', 1);
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🎲 SYNDIKAT-GEWINN! +${prize} KK & +1× Stimpack!`, 'text-yellow-300 font-bold');
            }
        } else {
            outcome = 'heat';
            act.heat = Math.min(100, (Number(act.heat) || 0) + 25);
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🔥 TERMINAL ÜBERHITZT! Syndikat-Heat steigt auf ${act.heat}% (JACKPOT-7 wird aggressiver)!`, 'text-red-400 font-bold');
            }
        }
        return outcome;
    },

    performContextAction: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state || !this.isNetworkVault(g.state)) return false;
        const inter = this.getNearbyInteraction(g.state);
        const act = g.state.vaultNetwork?.active;
        if (!inter || !act) return false;

        if (inter.kind === 'burn_spore') {
            inter.target.cleared = true;
            const hasGran = (g.state.inventory || []).some(i => i && i.id === 'spore_grenade' && i.count > 0);
            if (hasGran && typeof g.removeFromInventory === 'function') g.removeFromInventory('spore_grenade', 1);
            if (typeof g.addToInventory === 'function') g.addToInventory('bio_filter', 1);
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log('🔥 SPORENNEST VERNICHTET! Die Luft klärt auf (+1× Bio-Luftfilter geborgen).', 'text-emerald-300 font-bold');
            }
        } else if (inter.kind === 'airlock') {
            act.o2 = 100;
            if (typeof UI !== 'undefined' && UI.log) UI.log('💨 O₂-FILTER AUF 100% AUFGELADEN!', 'text-emerald-300 font-bold');
        } else if (inter.kind === 'use_filter') {
            if (typeof g.useItem === 'function') g.useItem('bio_filter');
        } else if (inter.kind === 'hack_node') {
            this._activateVault51Node(g, act, inter.target);
        } else if (inter.kind === 'sabotage') {
            act.sabotagePos.done = true;
            act.sabotaged = true;
            if (typeof UI !== 'undefined' && UI.log) UI.log('🔧 SABOTAGE AKTIVIERT: Boss WARDEN-51 geschwächt!', 'text-[#39ff14] font-bold');
        } else if (inter.kind === 'syndicate_table') {
            this.playSyndicateTable(g, inter.target);
        }
        if (typeof UI !== 'undefined' && UI.update) UI.update(true);
        return true;
    },

    restoreO2: function(state, amount = 100) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s?.vaultNetwork?.active) return false;
        s.vaultNetwork.active.o2 = Math.min(100, Math.max(Number(s.vaultNetwork.active.o2) || 0, amount));
        if (typeof UI !== 'undefined' && UI.log) UI.log(`🫁 O₂-Filter auf ${s.vaultNetwork.active.o2}% regeneriert!`, 'text-emerald-300 font-bold');
        return true;
    },

    // --- EBENE WECHSELN / BOSS / TRUHEN / EVAKUIERUNG ---
    canDescend: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const act = s?.vaultNetwork?.active;
        if (!act) return true;
        if (act.type === 'vault51' && act.level === 1) {
            const nodes = (act.nodes || []).filter(n => n.kind === 'node');
            if (nodes.some(n => !n.hacked)) {
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log('🔒 QUARANTÄNE VERRIEGELT! Hacke zuerst beide Sicherheits-Knoten (A & B) mit der Drohne.', 'text-amber-300 font-bold');
                }
                return false;
            }
        }
        return true;
    },

    onExitTile: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state || !this.isNetworkVault(g.state)) return false;
        const act = g.state.vaultNetwork?.active;
        if (act && act.type === 'vault00' && act.evacActive) {
            this.completeVault00Escape(g, true);
            return true;
        }
        if (typeof UI !== 'undefined' && UI.log) UI.log('🚇 Zurück zum Sub-Rail-Bahnsteig gefahren.', 'text-cyan-300');
        g.leaveCity();
        return true;
    },

    onChestInteract: function(game, x, y) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state || !this.isNetworkVault(g.state)) return false;
        const st = g.state;
        const level = st.dungeonLevel || 1;
        if (level < 3) {
            if (st.currentMap[y]) st.currentMap[y][x] = 'B';
            st.caps = (Number(st.caps) || 0) + 120 * level;
            if (typeof g.addToInventory === 'function') {
                g.addToInventory(st.dungeonType === 'vault22' ? 'bio_filter' : (st.dungeonType === 'vault99' ? 'chrono_cell' : 'stimpack'), 1);
            }
            if (typeof g.renderStaticMap === 'function') g.renderStaticMap();
            if (typeof UI !== 'undefined' && UI.log) UI.log(`📦 VAULT-VORRATSTRUHE: +${120 * level} KK & Versorgungs-Item!`, 'text-yellow-300 font-bold');
            return true;
        }
        // Ebene 3 Bosskampf!
        if (!st.dungeonBossDefeated) {
            this.startVaultBoss(g);
            return true;
        }
        // Boss besiegt -> Truhe öffnet Finale/Wahl!
        if (st.currentMap[y]) st.currentMap[y][x] = 'B';
        if (typeof g.renderStaticMap === 'function') g.renderStaticMap();
        if (st.dungeonType === 'vault00') {
            this.startVault00Evacuation(g);
            return true;
        }
        if (UI.VaultNetwork?.showChoiceDialog) {
            UI.VaultNetwork.showChoiceDialog(st.dungeonType);
        }
        return true;
    },

    startVaultBoss: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return false;
        const st = g.state;
        const station = this.STATIONS[st.dungeonType];
        const act = st.vaultNetwork?.active;
        if (!station || !station.boss) return false;

        const cfg = station.boss;
        const tpl = (g.monsters && g.monsters[cfg.baseId]) || g.monsters?.sentryBot || { name: 'Wächter', hp: 160, dmg: 25, xp: [150, 220], loot: 40, drops: [] };
        const lvl = st.lvl || 1;
        let hp = Math.max(120, Math.floor(tpl.hp * cfg.hpMult * (1 + Math.max(0, lvl - 1) * 0.08)));
        let dmg = Math.max(18, Math.floor(tpl.dmg * cfg.dmgMult * (1 + Math.max(0, lvl - 1) * 0.05)));

        // Vault 51 Sabotage senkt Warden-51!
        if (st.dungeonType === 'vault51' && act?.sabotaged) {
            hp = Math.floor(hp * 0.70);
            dmg = Math.floor(dmg * 0.75);
        }
        // Vault 77 Heat erhöht Einsatz & Beute bei JACKPOT-7!
        if (st.dungeonType === 'vault77' && act && (act.heat || 0) > 0) {
            const hMult = 1 + (act.heat || 0) / 250;
            hp = Math.floor(hp * hMult);
            dmg = Math.floor(dmg * (1 + (act.heat || 0) / 400));
        }
        // Vault 00 Phase 3 Heist Crew Strike!
        if (st.dungeonType === 'vault00' && act?.heistPlan?.strike) {
            const pct = act.heistPlan.strike === 'citadel_sappers' ? 0.18 : 0.15;
            hp = Math.floor(hp * (1 - pct));
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`💥 HEIST PHASE 3: Dein Einsatzteam schwächt OVERSEER PRIME zum Kampfstart um -${Math.round(pct * 100)}% HP!`, 'text-yellow-300 font-bold');
            }
        }

        const enemy = {
            ...tpl,
            id: cfg.baseId,
            name: cfg.name,
            isBoss: true,
            bossDungeonType: st.dungeonType,
            hp,
            maxHp: hp,
            dmg,
            loot: Math.floor((tpl.loot || 40) * cfg.lootMult),
            xp: Array.isArray(tpl.xp) ? [Math.floor(tpl.xp[0] * cfg.xpMult), Math.floor(tpl.xp[1] * cfg.xpMult)] : Math.floor((tpl.xp || 100) * cfg.xpMult),
            drops: [
                ...(Array.isArray(tpl.drops) ? tpl.drops : []),
                { id: cfg.dropMod, c: 1.0 },
                { id: 'legendary_part', c: 1.0 }
            ]
        };
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`${station.icon} VAULT-ENDBOSS: ${enemy.name} greift an!`, 'text-red-400 font-bold animate-pulse');
        }
        if (typeof Combat !== 'undefined') Combat.start(enemy);
        return true;
    },

    startVault00Evacuation: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const act = g?.state?.vaultNetwork?.active;
        if (!act) return;
        act.evacActive = true;
        act.evacSteps = 28;
        if (typeof UI !== 'undefined') {
            if (UI.shakeView) UI.shakeView();
            if (UI.update) UI.update(true);
            if (UI.log) {
                UI.log('🚨 REAKTOR-KOLLAPS! Laufe in 28 Schritten zurück zur Monorail [E] unten am Eingang!', 'text-red-500 font-bold animate-pulse');
            }
        }
    },

    completeVault00Escape: function(game, perfect = true) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return;
        const act = g.state.vaultNetwork?.active;
        if (act) {
            act.evacActive = false;
            act.perfectEscape = Boolean(perfect);
        }
        if (perfect) {
            if (typeof g.safeGiveItem === 'function') g.safeGiveItem('legendary_part', 1);
            else if (typeof g.addToInventory === 'function') g.addToInventory('legendary_part', 1);
            g.state.caps = (Number(g.state.caps) || 0) + 300;
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log('🚅 PERFEKTE MONORAIL-FLUCHT! +300 KK & +1× Legendäres Modul Bonus!', 'text-yellow-300 font-bold');
            }
        }
        if (UI.VaultNetwork?.showChoiceDialog) {
            UI.VaultNetwork.showChoiceDialog('vault00');
        }
    },

    // --- KAMPF-MODIFIKATOREN ---
    getCombatModifiers: function(state, enemy) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!this.isNetworkVault(s)) return { playerDmgMult: 1, enemyDmgMult: 1, critBonus: 0, note: '' };
        const act = s.vaultNetwork?.active;
        if (!act) return { playerDmgMult: 1, enemyDmgMult: 1, critBonus: 0, note: '' };

        if (act.type === 'vault22') {
            const activeSpores = (act.spores || []).filter(sp => !sp.cleared).length;
            const wpnId = s.equip?.weapon?.id || '';
            const hasThermal = wpnId === 'weapon_mycelia_flamer' || wpnId === 'shishkebab' || (s.equip?.weapon?.mods || []).includes('mod_thermal_injector');
            return {
                playerDmgMult: hasThermal ? 1.25 : 1.0,
                enemyDmgMult: 1 + activeSpores * 0.06,
                critBonus: hasThermal ? 8 : 0,
                note: hasThermal ? '🔥 Thermo-Bonus (+25% DMG vs. Sporen)' : (activeSpores > 0 ? `🌿 ${activeSpores} Sporennester (+${activeSpores * 6}% Feind-DMG)` : '')
            };
        }
        if (act.type === 'vault99') {
            const isPast = act.phase === 'past';
            return {
                playerDmgMult: isPast ? 1.15 : 1.0,
                enemyDmgMult: isPast ? 1.10 : 1.0,
                critBonus: isPast ? 10 : 5,
                note: isPast ? '⏳ Phase 2077: +15% DMG / +10% Krit' : '⏳ Phase 2277: Stabil (+5% Krit)'
            };
        }
        if (act.type === 'vault51') {
            const stealthBonus = (act.alarm || 0) < 50 ? 15 : 0;
            return {
                playerDmgMult: stealthBonus > 0 ? 1.18 : 1.0,
                enemyDmgMult: (act.alarm || 0) >= 100 ? 1.20 : 1.0,
                critBonus: stealthBonus,
                note: stealthBonus > 0 ? '🎭 Tarnungs-Vorteil (+18% DMG, +15% Krit)' : ((act.alarm || 0) >= 100 ? '🚨 VOLLALARM (+20% Feind-DMG)' : '')
            };
        }
        if (act.type === 'vault77') {
            const jMult = Number(act.jackpotMult || 1);
            const heat = Number(act.heat || 0);
            const critB = Math.round((jMult - 1) * 100);
            return {
                playerDmgMult: jMult > 1 ? Number((1 + (jMult - 1) * 0.6).toFixed(2)) : 1.0,
                enemyDmgMult: heat > 0 ? Number((1 + heat / 500).toFixed(2)) : 1.0,
                critBonus: critB,
                note: critB > 0 ? `🎰 Jackpot-Rausch (+${critB}% Krit)` : (heat > 0 ? `🔥 Syndikat-Heat ${heat}%` : '')
            };
        }
        return { playerDmgMult: 1, enemyDmgMult: 1, critBonus: 0, note: '' };
    },

    // --- ENTSCHEIDUNG & BELOHNUNG VERGEBEN ---
    applyChoice: function(game, vaultType, choiceId) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const station = this.STATIONS[vaultType];
        if (!g || !st || !station) return null;
        const choice = (station.choices || []).find(c => c.id === choiceId) || station.choices[0];
        const vn = this.ensureState(st);
        const firstTime = !vn.completedVaults[vaultType];

        vn.completedVaults[vaultType] = true;
        vn.choices[vaultType] = choice.id;
        if (vaultType === 'vault00') vn.subRailUnlocked = true;

        if (firstTime) {
            for (const it of (choice.rewardItems || [])) {
                if (g.items && g.items[it.id]) {
                    const before = Array.isArray(st.inventory) ? st.inventory.filter(s => s && s.id === it.id).length : 0;
                    if (typeof g.addToInventory === 'function') g.addToInventory(it.id, it.c || 1);
                    const after = Array.isArray(st.inventory) ? st.inventory.filter(s => s && s.id === it.id).length : 0;
                    if (after <= before && g.items[it.id].isUnique) {
                        st.inventory = st.inventory || [];
                        st.inventory.push({ id: it.id, count: it.c || 1, isNew: true });
                    }
                }
            }
            if (choice.caps) st.caps = (Number(st.caps) || 0) + choice.caps;
            if (choice.cityRep && window.CityReputation?.add) {
                window.CityReputation.add(st, choice.cityRep.id, choice.cityRep.pts, station.shortName);
            }
            if (Array.isArray(choice.multiCityRep) && window.CityReputation?.add) {
                for (const mr of choice.multiCityRep) {
                    window.CityReputation.add(st, mr.id, mr.pts, station.shortName);
                }
            }
            if (choice.allCityRep && window.CityReputation?.add) {
                for (const cid of ['rusty_springs', 'new_arroyo', 'steel_citadel']) {
                    window.CityReputation.add(st, cid, choice.allCityRep, 'Sub-Rail Pakt');
                }
            }
            if (typeof g.updateQuestProgress === 'function') {
                g.updateQuestProgress('vn_clear', vaultType, 1);
            }
            if (window.WastelandChronicle?.record) {
                window.WastelandChronicle.record(st, station.icon, `${station.shortName} abgeschlossen: ${choice.title}`);
            }
        } else {
            st.caps = (Number(st.caps) || 0) + 200;
        }

        if (typeof g.saveGame === 'function') g.saveGame();
        return { station, choice, firstTime };
    },

    // --- 2.5D RENDERING & HUD ---
    getTheme: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!this.isNetworkVault(s)) return null;
        const act = s.vaultNetwork?.active;
        const t = s.dungeonType;
        if (t === 'vault22') {
            return { floorA: '#0a2216', floorB: '#0f2b1c', wall: '#133d24', wallTop: '#1c5935', accent: '#34d399' };
        }
        if (t === 'vault99') {
            if (act && act.phase === 'past') {
                return { floorA: '#0e2838', floorB: '#123246', wall: '#164e63', wallTop: '#06b6d4', accent: '#38bdf8' };
            }
            return { floorA: '#171123', floorB: '#1e162e', wall: '#2e1d42', wallTop: '#5b21b6', accent: '#c084fc' };
        }
        if (t === 'vault51') {
            return { floorA: '#18130d', floorB: '#211910', wall: '#3b2612', wallTop: '#92400e', accent: '#fbbf24' };
        }
        if (t === 'vault77') {
            return { floorA: '#1d0d1a', floorB: '#281123', wall: '#4a193d', wallTop: '#db2777', accent: '#f472b6' };
        }
        return { floorA: '#121521', floorB: '#181c2b', wall: '#242b42', wallTop: '#ca8a04', accent: '#facc15' };
    },

    drawMapOverlay: function(ctx, game, vp) {
        const g = game;
        const st = g?.state;
        if (!ctx || !this.isNetworkVault(st)) return;
        const act = st.vaultNetwork?.active;
        if (!act) return;
        const ts = g.TILE || 32;
        const { startX = 0, endX = 50, startY = 0, endY = 50, time = Date.now() } = vp || {};
        const inVp = (x, y) => x >= startX && x < endX && y >= startY && y < endY;

        ctx.save();
        if (act.type === 'vault22') {
            for (const air of (act.airlocks || [])) {
                if (!inVp(air.x, air.y)) continue;
                const cx = air.x * ts + ts / 2, cy = air.y * ts + ts / 2;
                ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
                ctx.fillRect(air.x * ts + 2, air.y * ts + 2, ts - 4, ts - 4);
                ctx.strokeStyle = '#34d399';
                ctx.lineWidth = 2;
                ctx.strokeRect(air.x * ts + 3, air.y * ts + 3, ts - 6, ts - 6);
                ctx.fillStyle = '#a7f3d0';
                ctx.font = 'bold 10px monospace';
                ctx.textAlign = 'center';
                ctx.fillText('O₂', cx, cy + 3);
            }
            for (const sp of (act.spores || [])) {
                if (sp.cleared || !inVp(sp.x, sp.y)) continue;
                const cx = sp.x * ts + ts / 2, cy = sp.y * ts + ts / 2;
                const r = (ts * 0.36) + Math.sin(time / 240) * 2;
                ctx.fillStyle = 'rgba(132, 204, 22, 0.35)';
                ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#a3e635';
                ctx.beginPath(); ctx.arc(cx, cy, r * 0.65, 0, Math.PI * 2); ctx.fill();
            }
        } else if (act.type === 'vault99') {
            const otherMap = act.phase === 'past' ? act.presentMap : act.pastMap;
            if (Array.isArray(otherMap)) {
                for (let y = startY; y < endY; y++) {
                    for (let x = startX; x < endX; x++) {
                        const cur = st.currentMap?.[y]?.[x];
                        const oth = otherMap?.[y]?.[x];
                        if (!cur || !oth || cur === oth) continue;
                        if (oth === '+' || (cur === '~' && oth === '.') || (cur === '#' && oth === '.')) {
                            ctx.strokeStyle = act.phase === 'past' ? 'rgba(192, 132, 252, 0.55)' : 'rgba(56, 189, 248, 0.65)';
                            ctx.lineWidth = 1.4;
                            ctx.setLineDash([3, 3]);
                            ctx.strokeRect(x * ts + 4, y * ts + 4, ts - 8, ts - 8);
                        }
                    }
                }
                ctx.setLineDash([]);
            }
        } else if (act.type === 'vault51') {
            // Lüftungsschächte
            for (const v of (act.vents || [])) {
                if (!inVp(v.x, v.y)) continue;
                ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
                ctx.fillRect(v.x * ts + 4, v.y * ts + 4, ts - 8, ts - 8);
                ctx.strokeStyle = '#22d3ee';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(v.x * ts + 4, v.y * ts + 4, ts - 8, ts - 8);
            }
            // Kamera-Sichtkegel
            for (const cam of (act.cameras || [])) {
                if (cam.disabled) continue;
                const cone = this.getCameraConeTiles(cam, st.currentMap);
                ctx.fillStyle = act.alarm >= 75 ? 'rgba(239, 68, 68, 0.32)' : 'rgba(245, 158, 11, 0.24)';
                for (const c of cone) {
                    if (inVp(c.x, c.y)) ctx.fillRect(c.x * ts + 2, c.y * ts + 2, ts - 4, ts - 4);
                }
                if (inVp(cam.x, cam.y)) {
                    ctx.fillStyle = '#ef4444';
                    ctx.beginPath(); ctx.arc(cam.x * ts + ts / 2, cam.y * ts + ts / 2, 5, 0, Math.PI * 2); ctx.fill();
                }
            }
            // Sicherheits-Knoten / Terminals
            for (const n of (act.nodes || [])) {
                if (!inVp(n.x, n.y)) continue;
                ctx.fillStyle = n.hacked ? 'rgba(57, 255, 20, 0.25)' : 'rgba(251, 191, 36, 0.35)';
                ctx.fillRect(n.x * ts + 5, n.y * ts + 5, ts - 10, ts - 10);
                ctx.strokeStyle = n.hacked ? '#39ff14' : '#fbbf24';
                ctx.lineWidth = 2;
                ctx.strokeRect(n.x * ts + 5, n.y * ts + 5, ts - 10, ts - 10);
            }
            if (act.sabotagePos && !act.sabotagePos.done && inVp(act.sabotagePos.x, act.sabotagePos.y)) {
                const sb = act.sabotagePos;
                ctx.strokeStyle = '#f43f5e';
                ctx.lineWidth = 2;
                ctx.strokeRect(sb.x * ts + 4, sb.y * ts + 4, ts - 8, ts - 8);
            }
        } else if (act.type === 'vault77') {
            for (const tbl of (act.tables || [])) {
                if (!inVp(tbl.x, tbl.y)) continue;
                ctx.fillStyle = tbl.used ? 'rgba(107, 114, 128, 0.25)' : 'rgba(244, 114, 182, 0.35)';
                ctx.fillRect(tbl.x * ts + 4, tbl.y * ts + 4, ts - 8, ts - 8);
                ctx.strokeStyle = tbl.used ? '#6b7280' : '#f472b6';
                ctx.lineWidth = 2;
                ctx.strokeRect(tbl.x * ts + 4, tbl.y * ts + 4, ts - 8, ts - 8);
            }
        } else if (act.type === 'vault00') {
            for (const cr of (act.heistCrates || [])) {
                if (cr.taken || !inVp(cr.x, cr.y)) continue;
                ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
                ctx.fillRect(cr.x * ts + 5, cr.y * ts + 5, ts - 10, ts - 10);
                ctx.strokeStyle = '#facc15';
                ctx.strokeRect(cr.x * ts + 5, cr.y * ts + 5, ts - 10, ts - 10);
            }
            if (act.evacActive) {
                const pulse = 0.08 + Math.abs(Math.sin(time / 180)) * 0.10;
                ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
                ctx.fillRect(startX * ts, startY * ts, (endX - startX) * ts, (endY - startY) * ts);
            }
        }
        ctx.restore();
    },

    getHudState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!this.isNetworkVault(s)) return null;
        const act = s.vaultNetwork?.active;
        if (!act) return null;
        const near = this.getNearbyInteraction(s);

        if (act.type === 'vault22') {
            const o2 = Math.round(Number(act.o2 ?? 100));
            const cleared = (act.spores || []).filter(x => x.cleared).length;
            const total = (act.spores || []).length;
            const o2Cls = o2 <= 25 ? 'border-red-500 text-red-300 animate-pulse' : (o2 <= 55 ? 'border-yellow-500 text-yellow-300' : 'border-emerald-500 text-emerald-300');
            return {
                badgeCls: o2Cls,
                primaryText: `🫁 O₂-FILTER: ${o2}% · 🔥 SPOREN ${cleared}/${total}`,
                actionBtn: near ? { label: near.label, onClick: 'VaultNetwork.performContextAction(Game)' } : null,
                phaseBtn: null
            };
        }
        if (act.type === 'vault99') {
            const isPast = act.phase === 'past';
            const canSw = this.canSwitchPhase(s);
            return {
                badgeCls: isPast ? 'border-cyan-400 text-cyan-200' : 'border-purple-400 text-purple-200',
                primaryText: isPast ? '⏳ ZEITLINIE: 2077 (VORKRIEG)' : '⏳ ZEITLINIE: 2277 (RUINE)',
                phaseBtn: {
                    label: isPast ? '⏳ RISS → 2277 (T)' : '⏳ RISS → 2077 (T)',
                    disabled: !canSw.ok,
                    title: canSw.ok ? 'Zwischen 2077 und 2277 wechseln (Taste T)' : canSw.reason,
                    onClick: 'VaultNetwork.toggleTimePhase(Game)'
                },
                actionBtn: null
            };
        }
        if (act.type === 'vault51') {
            if (act.mode === 'drone') {
                const done = (act.nodes || []).filter(n => n.hacked).length;
                const total = (act.nodes || []).filter(n => n.kind === 'node').length;
                return {
                    badgeCls: 'border-cyan-400 text-cyan-300',
                    primaryText: `🤖 DROHNEN-MODUS · 💻 KNOTEN ${done}/${total}`,
                    actionBtn: near ? { label: near.label, onClick: 'VaultNetwork.performContextAction(Game)' } : null,
                    phaseBtn: null
                };
            }
            const alarm = Math.round(Number(act.alarm || 0));
            return {
                badgeCls: alarm >= 100 ? 'border-red-500 text-red-300 animate-pulse' : (alarm >= 50 ? 'border-amber-400 text-amber-300' : 'border-green-500 text-[#39ff14]'),
                primaryText: `🎭 TARNUNG · 🚨 ALARM ${alarm}%${act.sabotaged ? ' · ✔ SABOTIERT' : ''}`,
                actionBtn: near ? { label: near.label, onClick: 'VaultNetwork.performContextAction(Game)' } : null,
                phaseBtn: null
            };
        }
        if (act.type === 'vault77') {
            const heat = Math.round(Number(act.heat || 0));
            const critPct = Math.round(((act.jackpotMult || 1) - 1) * 100);
            return {
                badgeCls: heat >= 50 ? 'border-pink-400 text-pink-200 animate-pulse' : 'border-pink-500 text-pink-300',
                primaryText: `🎰 SYNDIKAT-HEAT: ${heat}% · ★ JACKPOT-KRIT +${critPct}%`,
                actionBtn: near ? { label: near.label, onClick: 'VaultNetwork.performContextAction(Game)' } : null,
                phaseBtn: null
            };
        }
        if (act.type === 'vault00') {
            if (act.evacActive) {
                return {
                    badgeCls: 'border-red-500 text-red-200 animate-pulse',
                    primaryText: `🚨 MONORAIL-FLUCHT [E]: ${act.evacSteps} SCHRITTE VERBLEIBEND`,
                    actionBtn: null,
                    phaseBtn: null
                };
            }
            return {
                badgeCls: 'border-yellow-400 text-yellow-200',
                primaryText: '👑 VAULT 00 HEIST · EINSATZTEAM AKTIV',
                actionBtn: null,
                phaseBtn: null
            };
        }
        return null;
    }
};
