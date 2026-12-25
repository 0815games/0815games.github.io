// =========================================================================
// BEGEHBARE STADT-HUBS (Phase 1A+):
// Voll begehbare 50x50-Städte für Rusty Springs, Oase Neu-Arroyo,
// Stahl-Zitadelle & die Geisterstadt mit anlaufbaren 3D-Stationen & NPCs.
// =========================================================================

(() => {
    const CITY_META = {
        rusty_springs: {
            id: 'rusty_springs',
            name: 'RUSTY SPRINGS',
            badge: 'HANDELSZENTRUM',
            biome: 'desert',
            isGhost: false,
            accent: '#facc15'
        },
        new_arroyo: {
            id: 'new_arroyo',
            name: 'OASE NEU-ARROYO',
            badge: 'HYDROPONIK-ZUFLUCHT',
            biome: 'jungle',
            isGhost: false,
            accent: '#22d3ee'
        },
        steel_citadel: {
            id: 'steel_citadel',
            name: 'STAHL-ZITADELLE',
            badge: 'GEPANZERTE BASTION',
            biome: 'city',
            isGhost: false,
            accent: '#60a5fa'
        },
        ghost_city: {
            id: 'ghost_city',
            name: 'GEISTERSTADT',
            badge: 'VERSTRAHLTE SPERRZONE',
            biome: 'swamp',
            isGhost: true,
            accent: '#c084fc'
        }
    };

    function createGrid(w, h, fillChar) {
        return Array.from({ length: h }, () => Array(w).fill(fillChar));
    }

    function fillRect(map, x0, y0, x1, y1, ch) {
        const h = map.length;
        const w = map[0] ? map[0].length : 0;
        for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) {
            for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) {
                map[y][x] = ch;
            }
        }
    }

    function addStation(stations, map, spec) {
        const footprint = [];
        const bx0 = spec.bx0;
        const by0 = spec.by0;
        const bx1 = spec.bx1;
        const by1 = spec.by1;
        for (let y = by0; y <= by1; y++) {
            for (let x = bx0; x <= bx1; x++) {
                if (map[y] && x >= 0 && x < map[y].length) {
                    map[y][x] = spec.padOnly ? (spec.padTile || '=') : '#';
                    footprint.push({ x, y });
                }
            }
        }
        if (map[spec.y] && map[spec.y][spec.x] !== undefined) {
            map[spec.y][spec.x] = spec.padTile || '=';
        }
        const entry = {
            id: spec.id,
            kind: spec.kind || spec.id,
            x: spec.x,
            y: spec.y,
            returnX: spec.returnX !== undefined ? spec.returnX : spec.x,
            returnY: spec.returnY !== undefined ? spec.returnY : spec.y,
            bx: (bx0 + bx1) / 2,
            by: (by0 + by1) / 2,
            footprint,
            icon: spec.icon,
            label: spec.label,
            sub: spec.sub || '',
            color: spec.color || '#39ff14'
        };
        stations.push(entry);
        return entry;
    }

    function decorateOuterRim(map, w, h, cityId) {
        const outerFeature = (x, y) => {
            const v = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
            if (cityId === 'new_arroyo') {
                if (v < 0.08) return 't';
                if (v > 0.94) return '^';
                return '.';
            }
            if (cityId === 'steel_citadel') {
                if (v < 0.05) return '^';
                if (v > 0.95) return 'Y';
                return '.';
            }
            if (cityId === 'ghost_city') {
                if (v < 0.09) return '#';
                if (v > 0.92) return '^';
                if (v > 0.45 && v < 0.49) return 't';
                return '.';
            }
            if (v < 0.06) return '^';
            if (v > 0.95) return 't';
            return '.';
        };
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                if (x < 9 || x > 40 || y < 9 || y > 40) {
                    map[y][x] = outerFeature(x, y);
                }
            }
        }
        // Zufahrtsstraße vom südlichen Stadttor (x=25, y=39..49)
        fillRect(map, 24, 39, 26, h - 1, '=');
    }

    function buildWallsAndGate(map, exitStations) {
        // Stadtmauer Ring 9..40
        for (let x = 9; x <= 40; x++) {
            map[9][x] = '#';
            map[40][x] = '#';
        }
        for (let y = 9; y <= 40; y++) {
            map[y][9] = '#';
            map[y][40] = '#';
        }
        // Breites Südtor bei x=24..26, y=40 (Durchgang auf 25,40)
        map[40][24] = '#';
        map[40][25] = 'E';
        map[40][26] = '#';
        map[39][24] = '=';
        map[39][25] = '=';
        map[39][26] = '=';

        exitStations.push({
            id: 'exit',
            kind: 'gate',
            x: 25,
            y: 40,
            returnX: 25,
            returnY: 38,
            bx: 25,
            by: 40,
            footprint: [{ x: 24, y: 40 }, { x: 25, y: 40 }, { x: 26, y: 40 }],
            icon: '🚪',
            label: 'STADTTOR · INS ÖDLAND',
            sub: 'Stadt verlassen & auf die Weltkarte zurückkehren',
            color: '#22d3ee'
        });
    }

    function buildLayout(cityId, mw = 50, mh = 50) {
        const cid = CITY_META[cityId] ? cityId : 'rusty_springs';
        const map = createGrid(mw, mh, '.');
        const stations = [];
        const npcs = [];
        const props = [];

        decorateOuterRim(map, mw, mh, cid);
        fillRect(map, 10, 10, 39, 39, '.');

        // Hauptstraßenkreuz
        fillRect(map, 24, 12, 26, 39, '=');
        fillRect(map, 13, 23, 36, 25, '=');
        // Zentraler Stadtplatz
        fillRect(map, 21, 20, 29, 28, '=');

        buildWallsAndGate(map, stations);

        if (cid === 'rusty_springs') {
            // Zentraler Wasserturm-Sockel
            fillRect(map, 24, 23, 26, 25, '#');
            props.push({ kind: 'watertower', x: 25, y: 24 });

            // Ringweg für die Eck-Stationen
            fillRect(map, 16, 15, 34, 16, '=');
            fillRect(map, 16, 32, 34, 33, '=');
            fillRect(map, 15, 16, 16, 33, '=');
            fillRect(map, 33, 16, 34, 33, '=');

            addStation(stations, map, {
                id: 'shop', kind: 'shop',
                bx0: 11, by0: 22, bx1: 13, by1: 25,
                x: 14, y: 24, returnX: 15, returnY: 24,
                icon: '🛒', label: 'MOIRAS HANDELSPOSTEN',
                sub: 'Waffen, Munition & An-/Verkauf', color: '#facc15'
            });
            addStation(stations, map, {
                id: 'supply_exchange', kind: 'supply_crate',
                bx0: 12, by0: 27, bx1: 13, by1: 28,
                x: 14, y: 28, returnX: 15, returnY: 28,
                icon: '📦', label: 'KARAWANEN-FUNDBÖRSE',
                sub: 'Materialpaket (1× pro Level · 30 KK)', color: '#fbbf24'
            });
            addStation(stations, map, {
                id: 'clinic', kind: 'clinic',
                bx0: 36, by0: 22, bx1: 38, by1: 25,
                x: 35, y: 24, returnX: 34, returnY: 24,
                icon: '⚕️', label: 'DR. ZIMMERMANN (KLINIK)',
                sub: 'Heilung, RAD-Entfernung & Neural-Respec', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'town_square', kind: 'town_hall',
                bx0: 23, by0: 10, bx1: 27, by1: 12,
                x: 25, y: 13, returnX: 25, returnY: 14,
                icon: '🏛️', label: 'STADTPLATZ & RATHAUS',
                sub: 'Bürger-Berichte, Gerüchte & Ruf-Status', color: '#39ff14'
            });
            addStation(stations, map, {
                id: 'crafting', kind: 'crafting',
                bx0: 15, by0: 11, bx1: 17, by1: 13,
                x: 16, y: 14, returnX: 16, returnY: 15,
                icon: '🔧', label: 'SCHROTT-WERKBANK',
                sub: 'Ausrüstung fertigen, modden & zerlegen', color: '#fb923c'
            });
            addStation(stations, map, {
                id: 'bounties', kind: 'bounties',
                bx0: 33, by0: 11, bx1: 35, by1: 13,
                x: 34, y: 14, returnX: 34, returnY: 15,
                icon: '🎯', label: 'SCHWARZES BRETT',
                sub: 'Kopfgeld-Aufträge & tägliche Jagden', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'companions', kind: 'companions',
                bx0: 34, by0: 34, bx1: 36, by1: 36,
                x: 33, y: 34, returnX: 32, returnY: 33,
                icon: '🤝', label: 'BEGLEITER-TREFF',
                sub: 'Gefährten anheuern, wechseln & trainieren', color: '#a855f7'
            });
            addStation(stations, map, {
                id: 'caravan', kind: 'caravan',
                bx0: 13, by0: 34, bx1: 15, by1: 36,
                x: 16, y: 34, returnX: 17, returnY: 33,
                icon: '🐪', label: 'KARAWANEN-TOR',
                sub: 'Schnellreise zwischen entdeckten Städten', color: '#22d3ee'
            });

            // Laternen & Grünpflanzen
            props.push({ kind: 'lamp', x: 22, y: 36 }, { kind: 'lamp', x: 28, y: 36 });
            props.push({ kind: 'lamp', x: 20, y: 20 }, { kind: 'lamp', x: 30, y: 20 });
            props.push({ kind: 'lamp', x: 20, y: 28 }, { kind: 'lamp', x: 30, y: 28 });
            map[19][19] = 't'; map[19][31] = 't'; map[30][19] = 't'; map[30][31] = 't';

            npcs.push(
                { x: 23, y: 38, homeX: 23, homeY: 38, role: 'guard', patrol: true, rot: 0, name: 'Torwache Kora', lines: ['„Halte den Finger vom Abzug, Ödländer – hier drinnen regiert Moiras Marktgesetz.“', '„Läufst du westlich am Brunnen vorbei, findest du direkt Moiras Waffenladen.“'] },
                { x: 22, y: 26, homeX: 22, homeY: 26, role: 'trader', patrol: true, rot: 0, name: 'Schrotthändler Ben', lines: ['„Der große Wasserturm in der Mitte hält Rusty Springs seit 40 Jahren am Leben.“', '„Kopfgelder hängen nordöstlich am Schwarzen Brett!“'] },
                { x: 31, y: 21, homeX: 31, homeY: 21, role: 'trader', patrol: true, rot: 0, name: 'Karawanen-Späherin', lines: ['„Südwestlich steht die Karawane nach Neu-Arroyo und zur Stahl-Zitadelle abfahrbereit.“'] },
                { x: 18, y: 16, homeX: 18, homeY: 16, role: 'guard', patrol: true, rot: 0, name: 'Miliz-Patrouille Briggs', lines: ['„Nachts halten wir die Tore dicht. Unsere Laternen weisen Karawanen den Weg.“'] }
            );
        } else if (cid === 'new_arroyo') {
            // Großer Oasen-Teich im Zentrum + begehbare Holzstege '+'
            fillRect(map, 20, 19, 30, 29, '~');
            fillRect(map, 24, 19, 26, 29, '+');
            fillRect(map, 20, 23, 30, 25, '+');
            fillRect(map, 23, 22, 27, 26, '='); // Mittelinsel
            props.push({ kind: 'greenhouse', x: 25, y: 12 });
            props.push({ kind: 'spring_fountain', x: 25, y: 24 });

            fillRect(map, 15, 15, 35, 16, '=');
            fillRect(map, 15, 32, 35, 33, '=');
            fillRect(map, 15, 16, 16, 33, '=');
            fillRect(map, 34, 16, 35, 33, '=');

            addStation(stations, map, {
                id: 'shop', kind: 'shop',
                bx0: 11, by0: 22, bx1: 13, by1: 25,
                x: 14, y: 24, returnX: 15, returnY: 24,
                icon: '🌿', label: 'BOTANIK-BASAR',
                sub: 'Heilmittel, RadAway, Proviant & Vorräte', color: '#4ade80'
            });
            addStation(stations, map, {
                id: 'clinic', kind: 'clinic',
                bx0: 37, by0: 22, bx1: 39, by1: 25,
                x: 36, y: 24, returnX: 35, returnY: 24,
                icon: '⚕️', label: 'KRÄUTER-KLINIK',
                sub: 'Strahlungsfreie Behandlung & Respec', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'oasis_spring', kind: 'spring', padOnly: true, padTile: '=',
                bx0: 25, by0: 24, bx1: 25, by1: 24,
                x: 25, y: 24, returnX: 25, returnY: 26,
                icon: '💧', label: 'OASEN-HEILQUELLE',
                sub: 'Sofort-Erholung (+35 TP & -35 RAD)', color: '#22d3ee'
            });
            addStation(stations, map, {
                id: 'town_square', kind: 'town_hall',
                bx0: 23, by0: 10, bx1: 27, by1: 12,
                x: 25, y: 13, returnX: 25, returnY: 14,
                icon: '🌱', label: 'HYDROPONIK-KUPPEL & RAT',
                sub: 'Oasen-Ernte, Dorfplatz & Ruf-Status', color: '#39ff14'
            });
            addStation(stations, map, {
                id: 'crafting', kind: 'crafting',
                bx0: 14, by0: 11, bx1: 16, by1: 13,
                x: 15, y: 14, returnX: 15, returnY: 15,
                icon: '🔧', label: 'OASE-WERKBANK',
                sub: 'Fertigen, modden & zerlegen', color: '#fb923c'
            });
            addStation(stations, map, {
                id: 'bounties', kind: 'bounties',
                bx0: 34, by0: 11, bx1: 36, by1: 13,
                x: 35, y: 14, returnX: 35, returnY: 15,
                icon: '🎯', label: 'SCHWARZES BRETT',
                sub: 'Kopfgelder & Schutzaufträge', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'companions', kind: 'companions',
                bx0: 35, by0: 34, bx1: 37, by1: 36,
                x: 34, y: 34, returnX: 33, returnY: 33,
                icon: '🤝', label: 'BEGLEITER-GARTEN',
                sub: 'Gefährten & Vertrauen', color: '#a855f7'
            });
            addStation(stations, map, {
                id: 'caravan', kind: 'caravan',
                bx0: 13, by0: 34, bx1: 15, by1: 36,
                x: 16, y: 34, returnX: 17, returnY: 33,
                icon: '🐪', label: 'KARAWANEN-STEG',
                sub: 'Schnellreise ins Ödland', color: '#22d3ee'
            });

            // Palmen um die Oase
            const palms = [[18, 18], [32, 18], [18, 30], [32, 30], [21, 16], [29, 16], [21, 35], [29, 35]];
            for (const [px, py] of palms) map[py][px] = 't';
            props.push({ kind: 'lamp', x: 22, y: 37 }, { kind: 'lamp', x: 28, y: 37 });

            npcs.push(
                { x: 23, y: 37, homeX: 23, homeY: 37, role: 'citizen', patrol: true, rot: 0, name: 'Gärtnerin Mila', lines: ['„In der Mitte über die Holzstege wartet die heilige Oasen-Quelle.“', '„Nördlich steht unsere große Hydroponik-Kuppel – pack gern bei der Ernte an!“'] },
                { x: 27, y: 21, homeX: 27, homeY: 21, role: 'citizen', patrol: true, rot: 0, name: 'Ältester Hakon', lines: ['„Null RAD in der Luft. Atme tief durch, Wanderer.“'] },
                { x: 16, y: 29, homeX: 16, homeY: 29, role: 'guard', patrol: true, rot: 0, name: 'Oasen-Wächterin Sira', lines: ['„Unsere Stege sind Tag und Nacht bewacht – Karawanen bringen frische Samen aus Rusty Springs.“'] }
            );
        } else if (cid === 'steel_citadel') {
            // Symmetrische Festungsstraßen + zentraler Stählerner Ring (Arena)!
            fillRect(map, 15, 15, 35, 16, '=');
            fillRect(map, 15, 32, 35, 33, '=');
            fillRect(map, 15, 16, 16, 33, '=');
            fillRect(map, 34, 16, 35, 33, '=');
            props.push({ kind: 'radar_tower', x: 25, y: 11 });

            addStation(stations, map, {
                id: 'arena', kind: 'arena',
                bx0: 23, by0: 21, bx1: 27, by1: 24,
                x: 25, y: 25, returnX: 25, returnY: 27,
                icon: '⚔️', label: 'STÄHLERNER RING (ARENA)',
                sub: '3-Runden-Übungsturnier (+65 KK · +45 XP · +15 Ruf)', color: '#ef4444'
            });
            addStation(stations, map, {
                id: 'shop', kind: 'shop',
                bx0: 11, by0: 22, bx1: 13, by1: 25,
                x: 14, y: 24, returnX: 15, returnY: 24,
                icon: '🛡️', label: 'ZITADELLEN-WAFFENKAMMER',
                sub: 'Schwere Rüstung, Energiezellen & Mods', color: '#60a5fa'
            });
            addStation(stations, map, {
                id: 'clinic', kind: 'clinic',
                bx0: 37, by0: 22, bx1: 39, by1: 25,
                x: 36, y: 24, returnX: 35, returnY: 24,
                icon: '⚕️', label: 'ZITADELLEN-MEDBAY',
                sub: 'Trauma-Station, Dekontamination & Respec', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'town_square', kind: 'town_hall',
                bx0: 23, by0: 10, bx1: 27, by1: 12,
                x: 25, y: 13, returnX: 25, returnY: 14,
                icon: '📡', label: 'KOMMANDOTURM & TAKTIK',
                sub: 'Taktik-Simulator, Lagezentrum & Ruf-Status', color: '#39ff14'
            });
            addStation(stations, map, {
                id: 'crafting', kind: 'crafting',
                bx0: 14, by0: 11, bx1: 16, by1: 13,
                x: 15, y: 14, returnX: 15, returnY: 15,
                icon: '🔧', label: 'PANZER-WERKBANK',
                sub: 'Waffen- & Rüstungs-Modding', color: '#fb923c'
            });
            addStation(stations, map, {
                id: 'bounties', kind: 'bounties',
                bx0: 34, by0: 11, bx1: 36, by1: 13,
                x: 35, y: 14, returnX: 35, returnY: 15,
                icon: '🎯', label: 'KOPFGELD-TERMINAL',
                sub: 'Hochwertige Zitadellen-Aufträge', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'companions', kind: 'companions',
                bx0: 35, by0: 34, bx1: 37, by1: 36,
                x: 34, y: 34, returnX: 33, returnY: 33,
                icon: '🤝', label: 'BEGLEITER-KASERNE',
                sub: 'Einsatzbereite Gefährten verwalten', color: '#a855f7'
            });
            addStation(stations, map, {
                id: 'caravan', kind: 'caravan',
                bx0: 13, by0: 34, bx1: 15, by1: 36,
                x: 16, y: 34, returnX: 17, returnY: 33,
                icon: '🐪', label: 'KARAWANEN-SCHLEUSE',
                sub: 'Gepanzerter Konvoi-Transit', color: '#22d3ee'
            });

            props.push({ kind: 'lamp', x: 22, y: 36 }, { kind: 'lamp', x: 28, y: 36 });
            props.push({ kind: 'lamp', x: 20, y: 20 }, { kind: 'lamp', x: 30, y: 20 });

            npcs.push(
                { x: 23, y: 38, homeX: 23, homeY: 38, role: 'guard', patrol: true, rot: 0, name: 'Paladin Varn', lines: ['„Stahl-Zitadelle gesichert. Die Arena in der Mitte prüft deine Reflexe.“', '„Energie-Waffen und schwere Mods liefert unsere Waffenkammer im Westen.“'] },
                { x: 28, y: 26, homeX: 28, homeY: 26, role: 'guard', patrol: true, rot: 0, name: 'Ausbilderin Rhea', lines: ['„Tritt in den Stählernen Ring, Rekrut! Drei Runden, Ruhm und 65 Kronkorken.“'] },
                { x: 16, y: 18, homeX: 16, homeY: 18, role: 'guard', patrol: true, rot: 0, name: 'Ritter-Patrouille Thorne', lines: ['„Gepanzerter Konvoi aus Rusty Springs ist planmäßig eingetroffen.“'] }
            );
        } else {
            // GEISTERSTADT (Begehbare verstrahlte Ruinen-Sperrzone)
            fillRect(map, 15, 15, 35, 16, '=');
            fillRect(map, 15, 32, 35, 33, '=');
            fillRect(map, 15, 16, 16, 33, '=');
            fillRect(map, 34, 16, 35, 33, '=');

            // Ruinenblöcke & Sporen
            fillRect(map, 19, 18, 20, 20, '#');
            fillRect(map, 30, 18, 31, 20, '#');
            fillRect(map, 19, 29, 20, 31, '#');
            fillRect(map, 30, 29, 31, 31, '#');
            props.push({ kind: 'ghost_ruin', x: 20, y: 19 }, { kind: 'ghost_ruin', x: 31, y: 19 });
            props.push({ kind: 'ghost_ruin', x: 20, y: 30 }, { kind: 'ghost_ruin', x: 31, y: 30 });
            props.push({ kind: 'beacon', x: 25, y: 24 });

            addStation(stations, map, {
                id: 'ghost_boss', kind: 'ghost_reactor',
                bx0: 23, by0: 10, bx1: 27, by1: 12,
                x: 25, y: 13, returnX: 25, returnY: 14,
                icon: '☢️', label: 'LEUCHTENDES REAKTOR-HERZ',
                sub: 'Bosskampf: Der Leuchtende Aufseher', color: '#a855f7'
            });
            addStation(stations, map, {
                id: 'ghost_terminal', kind: 'ghost_terminal',
                bx0: 11, by0: 22, bx1: 13, by1: 25,
                x: 14, y: 24, returnX: 15, returnY: 24,
                icon: '💻', label: 'STIMMEN-TERMINAL',
                sub: 'Hacking-Minispiel (+95 KK · +120 XP)', color: '#c084fc'
            });
            addStation(stations, map, {
                id: 'ghost_locker', kind: 'ghost_locker',
                bx0: 37, by0: 22, bx1: 39, by1: 25,
                x: 36, y: 24, returnX: 35, returnY: 24,
                icon: '🔓', label: 'VERGESSENE SCHLIESSFÄCHER',
                sub: 'Schlossknacken (+60 KK · RadAway · Munition)', color: '#facc15'
            });
            addStation(stations, map, {
                id: 'ghost_patrol', kind: 'ghost_patrol', padOnly: true, padTile: '=',
                bx0: 33, by0: 14, bx1: 35, by1: 15,
                x: 34, y: 15, returnX: 33, returnY: 16,
                icon: '👁️', label: 'NEBEL-PATROUILLE JAGEN',
                sub: 'Ghule & Mutanten im Ruinennebel stellen', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'ghost_patrol_west', kind: 'ghost_patrol', padOnly: true, padTile: '=',
                bx0: 15, by0: 14, bx1: 17, by1: 15,
                x: 16, y: 15, returnX: 17, returnY: 16,
                icon: '👁️', label: 'NEBEL-PATROUILLE (WEST)',
                sub: 'Verstrahlte Späher abfangen', color: '#f87171'
            });
            addStation(stations, map, {
                id: 'ghost_meds', kind: 'ghost_meds',
                bx0: 13, by0: 34, bx1: 15, by1: 36,
                x: 16, y: 34, returnX: 17, returnY: 33,
                icon: '💊', label: 'RAD-NOTVERSORGUNG',
                sub: 'Inventar öffnen (RadAway / Stimpacks)', color: '#4ade80'
            });
        }

        // NPC-Kartenfelder als 'W' markieren
        for (const npc of npcs) {
            if (map[npc.y] && map[npc.y][npc.x] !== undefined) {
                map[npc.y][npc.x] = 'W';
            }
        }

        const stationMap = {};
        for (const st of stations) {
            stationMap[`${st.x},${st.y}`] = st;
        }

        return {
            meta: CITY_META[cid],
            map,
            stations,
            stationMap,
            npcs,
            props,
            spawn: { x: 25, y: 38, rot: 0 }
        };
    }

    function ensureCompleteReveal(state, cid, map, mw, mh) {
        if (!state.explored || typeof state.explored !== 'object') state.explored = {};
        const key = `city:${cid}`;
        const flat = [];
        for (let y = 0; y < mh; y++) {
            const row = map[y] || [];
            for (let x = 0; x < mw; x++) {
                flat.push(row[x] || '.');
            }
        }
        if (window.ExploredCodec && typeof window.ExploredCodec.encodeGrid === 'function') {
            state.explored[key] = window.ExploredCodec.encodeGrid(flat);
            window.ExploredCodec.rev = (window.ExploredCodec.rev || 0) + 1;
        } else {
            state.explored[key] = flat.join('');
        }
    }

    const TownHub = {
        isActive(state) {
            return Boolean(state && state.inCityHub && CITY_META[state.inCityHub]);
        },

        getMeta(cityId) {
            return CITY_META[cityId] || CITY_META.rusty_springs;
        },

        buildLayout,

        enterHub(game, cityId = 'rusty_springs', opts = {}) {
            if (!game || !game.state) return false;
            const st = game.state;
            const cid = CITY_META[cityId] ? cityId : 'rusty_springs';
            const mw = game.MAP_W || 50;
            const mh = game.MAP_H || 50;

            if (!opts.keepSectorCache && !st.sectorExploredCache) {
                st.sectorExploredCache = JSON.parse(JSON.stringify(st.explored || {}));
            }
            if (!opts.keepSavedPos && !st.savedPosition && st.player) {
                st.savedPosition = { x: st.player.x, y: st.player.y };
            }

            const built = buildLayout(cid, mw, mh);
            st.inCityHub = cid;
            if (!built.meta.isGhost) st.currentCityId = cid;
            st.currentBiome = built.meta.biome;
            st.zone = `${built.meta.name} (STADT)`;
            st.currentMap = built.map;
            st.townStations = built.stationMap;
            st.townNpcs = built.npcs;
            st.townProps = built.props;
            delete st._cityPadCooldownKey;

            if (!opts.keepPlayerPos) {
                st.player.x = built.spawn.x;
                st.player.y = built.spawn.y;
                st.player.rot = built.spawn.rot;
            } else {
                const px = Math.max(10, Math.min(39, Number(st.player?.x) || built.spawn.x));
                const py = Math.max(10, Math.min(39, Number(st.player?.y) || built.spawn.y));
                st.player.x = px;
                st.player.y = py;
            }

            if (!built.meta.isGhost) {
                ensureCompleteReveal(st, cid, built.map, mw, mh);
            } else if (typeof game.reveal === 'function') {
                if (!st.explored || typeof st.explored !== 'object') st.explored = {};
                st.explored[`city:${cid}`] = st.explored[`city:${cid}`] || '';
                game.reveal(st.player.x, st.player.y, 6);
            }

            st.view = 'map';
            if (typeof game.saveGame === 'function') game.saveGame();
            if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                Promise.resolve(UI.switchView('map')).then(() => {
                    if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                    if (typeof UI.update === 'function') UI.update(true);
                }).catch(() => {});
            } else if (typeof game.renderStaticMap === 'function') {
                game.renderStaticMap();
            }
            return true;
        },

        returnToHub(game) {
            if (!game || !game.state) return false;
            const st = game.state;
            const cid = st.inCityHub || st.currentCityId || 'rusty_springs';
            const last = st._lastCityStation;
            this.enterHub(game, cid, { keepSectorCache: true, keepSavedPos: true, keepPlayerPos: false });
            if (last && Number.isInteger(last.returnX) && Number.isInteger(last.returnY)) {
                st.player.x = last.returnX;
                st.player.y = last.returnY;
                st._cityPadCooldownKey = `${last.x},${last.y}`;
            }
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update(true);
            return true;
        },

        leaveHub(game) {
            if (!game || !game.state) return false;
            const st = game.state;
            const wasGhost = st.inCityHub === 'ghost_city';
            delete st.inCityHub;
            delete st.townStations;
            delete st.townNpcs;
            delete st.townProps;
            delete st._cityPadCooldownKey;
            delete st._lastCityStation;
            if (st.sectorExploredCache) {
                st.explored = st.sectorExploredCache;
                delete st.sectorExploredCache;
                if (window.ExploredCodec) window.ExploredCodec.rev = (window.ExploredCodec.rev || 0) + 1;
            }
            if (st.savedPosition) {
                st.player.x = st.savedPosition.x;
                st.player.y = st.savedPosition.y;
                delete st.savedPosition;
            }
            if (st.sector && game.worldData && game.worldData[`${st.sector.x},${st.sector.y}`] && typeof game.loadSector === 'function') {
                game.loadSector(st.sector.x, st.sector.y);
            }
            st.view = 'map';
            if (typeof game.saveGame === 'function') game.saveGame();
            if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                Promise.resolve(UI.switchView('map')).then(() => {
                    if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                    if (typeof UI.log === 'function') {
                        UI.log(wasGhost ? 'Du verlässt die verstrahlte Geisterstadt.' : 'Du trittst zurück ins Ödland.', 'text-green-400');
                    }
                }).catch(() => {});
            }
            return true;
        },

        getPadStationAt(state, x, y) {
            if (!this.isActive(state) || !state.townStations) return null;
            return state.townStations[`${x},${y}`] || null;
        },

        getStationAt(state, x, y) {
            if (!this.isActive(state) || !state.townStations) return null;
            const exact = state.townStations[`${x},${y}`];
            if (exact) return exact;
            for (const st of Object.values(state.townStations)) {
                if (!st || !Array.isArray(st.footprint)) continue;
                if (st.footprint.some(fp => fp.x === x && fp.y === y)) return st;
            }
            return null;
        },

        getNearbyStation(state, px, py) {
            if (!this.isActive(state) || !state.townStations) return null;
            const x = Number.isFinite(px) ? px : (state.player ? state.player.x : -1);
            const y = Number.isFinite(py) ? py : (state.player ? state.player.y : -1);
            let best = null;
            let bestDist = Infinity;
            for (const st of Object.values(state.townStations)) {
                if (!st) continue;
                const d = Math.abs(st.x - x) + Math.abs(st.y - y);
                if (d <= 1 && d < bestDist) {
                    best = st;
                    bestDist = d;
                }
            }
            return best;
        },

        triggerStation(game, station) {
            if (!game || !game.state || !station) return false;
            const st = game.state;
            const cid = st.inCityHub || st.currentCityId || 'rusty_springs';
            st._lastCityStation = {
                id: station.id,
                x: station.x,
                y: station.y,
                returnX: station.returnX !== undefined ? station.returnX : station.x,
                returnY: station.returnY !== undefined ? station.returnY : station.y
            };
            if (typeof UI !== 'undefined' && typeof UI.cancelSectorAutoWalk === 'function') {
                UI.cancelSectorAutoWalk();
            }

            switch (station.id) {
                case 'exit':
                    if (cid === 'ghost_city' && typeof game.leaveGhostCity === 'function') game.leaveGhostCity();
                    else if (typeof game.leaveCity === 'function') game.leaveCity();
                    return true;
                case 'shop':
                    if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                        UI.switchView('shop').then(() => { if (UI.renderShop) UI.renderShop('buy'); });
                    }
                    return true;
                case 'clinic':
                    if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') UI.switchView('clinic');
                    return true;
                case 'crafting':
                    if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') UI.switchView('crafting');
                    return true;
                case 'town_square':
                    if (typeof UI !== 'undefined' && typeof UI.renderTownSquare === 'function') UI.renderTownSquare(cid);
                    return true;
                case 'bounties':
                    if (typeof UI !== 'undefined' && typeof UI.renderBountyBoard === 'function') UI.renderBountyBoard();
                    return true;
                case 'companions':
                    if (typeof UI !== 'undefined' && typeof UI.renderCompanions === 'function') UI.renderCompanions();
                    return true;
                case 'caravan':
                    if (typeof UI !== 'undefined' && typeof UI.renderCaravanTravel === 'function') UI.renderCaravanTravel(cid);
                    return true;
                case 'arena':
                    if (typeof UI !== 'undefined' && typeof UI.renderCitadelArena === 'function') UI.renderCitadelArena();
                    return true;
                case 'supply_exchange': {
                    if (st._rustyCrateLvl === st.lvl) {
                        if (typeof UI !== 'undefined' && UI.log) UI.log('Die nächste Karawanen-Fracht trifft erst ab der nächsten Stufe ein.', 'text-yellow-300');
                        return true;
                    }
                    if ((st.caps || 0) < 30) {
                        if (typeof UI !== 'undefined' && UI.log) UI.log('Eine Karawanen-Fundkiste kostet 30 KK.', 'text-red-400');
                        return true;
                    }
                    st.caps -= 30;
                    st._rustyCrateLvl = st.lvl;
                    if (typeof game.safeGiveItem === 'function') {
                        game.safeGiveItem('junk_metal', 4);
                        game.safeGiveItem('screws', 3);
                        game.safeGiveItem('adhesive', 2);
                    }
                    if (typeof game.gainExp === 'function') game.gainExp(25);
                    if (window.CityReputation) window.CityReputation.add(st, 'rusty_springs', 8, 'Karawanen-Börse');
                    if (typeof game.saveGame === 'function') game.saveGame();
                    if (typeof UI !== 'undefined') {
                        if (UI.log) UI.log('📦 Karawanen-Fundkiste gesichert: 4× Schrottmetall, 3× Schrauben, 2× Kleber & +25 XP!', 'text-[#39ff14] font-bold');
                        if (typeof UI.update === 'function') UI.update(true);
                    }
                    return true;
                }
                case 'oasis_spring': {
                    const rank = window.CityReputation && typeof window.CityReputation.getRank === 'function'
                        ? window.CityReputation.getRank(st, 'new_arroyo')
                        : { serviceFactor: 1 };
                    const springCost = Math.max(1, Math.round(10 * (rank.serviceFactor || 1)));
                    if ((st.caps || 0) < springCost) {
                        if (typeof UI !== 'undefined' && UI.log) UI.log(`Die Pflege der Oasen-Filter kostet ${springCost} KK.`, 'text-red-400');
                        return true;
                    }
                    st.caps -= springCost;
                    st.hp = Math.min(st.maxHp || 100, (st.hp || 0) + 35);
                    st.rads = Math.max(0, (st.rads || 0) - 35);
                    if (typeof game.saveGame === 'function') game.saveGame();
                    if (typeof UI !== 'undefined') {
                        if (UI.log) UI.log(`💧 Klares Oasen-Wasser erfrischt dich (+35 TP, -35 RAD · ${springCost} KK).`, 'text-cyan-300 font-bold');
                        if (typeof UI.update === 'function') UI.update(true);
                    }
                    return true;
                }
                case 'ghost_patrol':
                case 'ghost_patrol_west':
                    st._cityPadCooldownKey = `${station.x},${station.y}`;
                    if (typeof game.startGhostCityPatrol === 'function') game.startGhostCityPatrol();
                    return true;
                case 'ghost_boss':
                    st._cityPadCooldownKey = `${station.x},${station.y}`;
                    if (typeof game.startGhostCityBoss === 'function') game.startGhostCityBoss();
                    return true;
                case 'ghost_terminal':
                    if (typeof game.runGhostCityTerminal === 'function') game.runGhostCityTerminal();
                    return true;
                case 'ghost_locker':
                    if (typeof game.lootGhostCityLocker === 'function') game.lootGhostCityLocker();
                    return true;
                case 'ghost_meds':
                    if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') UI.switchView('inventory');
                    return true;
                default:
                    if (typeof UI !== 'undefined' && typeof UI.renderCity === 'function') UI.renderCity(cid);
                    return true;
            }
        },

        interactNearby(game) {
            if (!game || !game.state || !this.isActive(game.state)) return false;
            const st = this.getNearbyStation(game.state);
            if (!st) return false;
            return this.triggerStation(game, st);
        },

        talkToCitizen(game, x, y) {
            if (!game || !game.state || !Array.isArray(game.state.townNpcs)) return false;
            const npc = game.state.townNpcs.find(n => n && n.x === x && n.y === y);
            if (!npc) return false;
            const idx = Number(npc._lineIdx) || 0;
            const line = npc.lines[idx % npc.lines.length] || '„Willkommen in der Siedlung!“';
            npc._lineIdx = idx + 1;
            if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log(`💬 ${npc.name}: ${line}`, 'text-cyan-300');
            }
            return true;
        },

        stepPatrols(game) {
            const st = game && game.state;
            if (!st || !this.isActive(st) || !Array.isArray(st.townNpcs) || !Array.isArray(st.currentMap) || !st.player) return false;
            const map = st.currentMap;
            const mh = map.length;
            const mw = map[0] ? map[0].length : 50;
            const px = Number(st.player.x);
            const py = Number(st.player.y);
            const walkable = new Set(['=', '.', '"', '+']);
            const dirs = [
                { dx: 0, dy: -1, rot: 0 },
                { dx: 1, dy: 0, rot: Math.PI / 2 },
                { dx: 0, dy: 1, rot: Math.PI },
                { dx: -1, dy: 0, rot: -Math.PI / 2 }
            ];
            let moved = false;
            const occupied = new Set([`${px},${py}`]);
            for (const n of st.townNpcs) {
                if (n) occupied.add(`${n.x},${n.y}`);
            }
            for (let i = 0; i < st.townNpcs.length; i++) {
                const npc = st.townNpcs[i];
                if (!npc || !npc.patrol) continue;
                const distToPlayer = Math.abs(npc.x - px) + Math.abs(npc.y - py);
                if (distToPlayer <= 1) continue;
                const hx = Number.isInteger(npc.homeX) ? npc.homeX : npc.x;
                const hy = Number.isInteger(npc.homeY) ? npc.homeY : npc.y;
                const candidates = dirs.filter(d => {
                    const nx = npc.x + d.dx;
                    const ny = npc.y + d.dy;
                    if (nx < 10 || nx >= mw - 10 || ny < 10 || ny >= mh - 10) return false;
                    if (occupied.has(`${nx},${ny}`)) return false;
                    if (Math.abs(nx - hx) + Math.abs(ny - hy) > 6) return false;
                    if (st.townStations && st.townStations[`${nx},${ny}`]) return false;
                    return map[ny] && walkable.has(map[ny][nx]);
                });
                if (!candidates.length) continue;
                const tickSeed = Math.abs(((st._livingTick || 0) * 13 + i * 7 + npc.x * 3 + npc.y * 5)) % candidates.length;
                const pick = candidates[tickSeed];
                occupied.delete(`${npc.x},${npc.y}`);
                npc.x += pick.dx;
                npc.y += pick.dy;
                npc.rot = pick.rot;
                occupied.add(`${npc.x},${npc.y}`);
                moved = true;
            }
            return moved;
        }
    };

    if (typeof window !== 'undefined') {
        window.TownHub = TownHub;
    }
})();
