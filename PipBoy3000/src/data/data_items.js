// [2026-01-17 19:00:00] data_items.js - New Modular Backpack System

if(typeof window.GameData === 'undefined') window.GameData = {};
if(typeof window.GameData.items === 'undefined') window.GameData.items = {}; 

Object.assign(window.GameData.items, {
    // --- BLUEPRINTS ---
    bp_ammo: { name: "Bauplan: Munition", type: "blueprint", recipeId: "craft_ammo", cost: 50, desc: "Lerne Munition herzustellen." },
    bp_stimpack: { name: "Bauplan: Stimpack", type: "blueprint", recipeId: "craft_stimpack", cost: 100, desc: "Medizinische Grundlagen." },
    
    // --- RUCKSÄCKE (MODULAR SYSTEM) ---
    // Tier 0: Das Gestell (Startpunkt)
    backpack_frame: { 
        name: "Rucksack-Gestell", 
        type: "back", slot: "back", cost: 20, 
        bonus: { slots: 2 }, 
        desc: "Ein nackter Aluminiumrahmen. Besser als nichts. (+2 Slots)" 
    },

    // Tier 1: Leder (Standard)
    backpack_leather: { 
        name: "Leder-Rucksack", 
        type: "back", slot: "back", cost: 100, 
        bonus: { slots: 6 }, 
        desc: "Solide Taschen am Gestell. (+6 Slots)" 
    },

    // Tier 2: Metall / Verstärkt (Heavy)
    backpack_metal: { 
        name: "Verstärkter Rucksack", 
        type: "back", slot: "back", cost: 250, 
        bonus: { slots: 10, AGI: -1 }, 
        desc: "Mit Metallplatten verstärkt. Schwer. (+10 Slots, -1 AGI)" 
    },

    // Tier 3a: Militär (Tactical - High End)
    backpack_military: { 
        name: "Taktischer Rucksack", 
        type: "back", slot: "back", cost: 600, 
        bonus: { slots: 14, END: 1 }, 
        desc: "Militärstandard. Ergonomisch & Robust. (+14 Slots, +1 END)" 
    },

    // Tier 3b: Lastesel (Cargo - High Capacity)
    backpack_cargo: { 
        name: "Brahmin-Kiepe", 
        type: "back", slot: "back", cost: 550, 
        bonus: { slots: 22, AGI: -2 }, 
        desc: "Ein gigantischer Aufbau. Du bist ein Packesel. (+22 Slots, -2 AGI)" 
    },

    // Tier 4: Expedition (Endgame)
    backpack_expedition: {
        name: "Expeditions-Rucksack",
        type: "back", slot: "back", cost: 1100,
        bonus: { slots: 20, END: 2, PER: 1, RAD_RESIST: 15 },
        desc: "Gepanzertes Langstrecken-Pack (+20 Slots, +2 END, +1 PER, +15 RAD-Schutz)."
    },

    // --- CAMP & TOOLS ---
    camp_kit: { name: "Zelt-Bausatz", type: "tool", cost: 150, desc: "Errichtet ein Lager im Ödland.", weight: 5 },
    lockpick: { name: "Haarklammer", type: "tool", stackLimit: 20, cost: 5, desc: "Zum Knacken von Schlössern. Stapelbar bis 20." },

    // --- MONSTER DROPS & FOOD ---
    meat_roach: { name: "Kakerlakenfleisch", type: "component", cost: 5, desc: "Ekelhaft, aber roh essbar. Gekocht deutlich bekömmlicher." , raw: { heal: 8, rad: 6 } },
    meat_fly: { name: "Fliegenfleisch", type: "component", cost: 5, desc: "Schleimig." , raw: { heal: 8, rad: 6 } },
    meat_mole: { name: "Rattenfleisch", type: "component", cost: 8, desc: "Zäh." , raw: { heal: 12, rad: 9 } },
    meat_dog: { name: "Hundefleisch", type: "component", cost: 10, desc: "Etwas zäh, aber nahrhaft." , raw: { heal: 15, rad: 10 } },
    meat_scorp: { name: "Skorpiondrüse", type: "component", cost: 20, desc: "Delikatesse." , raw: { heal: 22, rad: 14 } },
    meat_yao: { name: "Yao Guai Rippchen", type: "component", cost: 35, desc: "Sehr nahrhaft - roh aber stark verstrahlt.", raw: { heal: 30, rad: 16 } },
    hide_yao: { name: "Yao Guai Leder", type: "component", cost: 40, desc: "Robustes Fell." },
    meat_lurk: { name: "Mirelurk-Fleisch", type: "component", cost: 15, desc: "Weiches Schalentier-Fleisch." , raw: { heal: 18, rad: 12 } },
    meat_gecko: { name: "Gecko-Filet", type: "component", cost: 12, desc: "Warmes Echsenfleisch – roh leicht reizend.", raw: { heal: 13, rad: 8 } },
    meat_cazador: { name: "Cazador-Flügelstück", type: "component", cost: 18, desc: "Leicht giftiges Insektenfleisch – unbedingt abkochen.", raw: { heal: 14, rad: 12 } },
    meat_nightstalker: { name: "Nachtpirscher-Filet", type: "component", cost: 24, desc: "Zähes Raubtierfleisch – muss lange geschmort werden.", raw: { heal: 18, rad: 13 } },
    meat_gulper: { name: "Schlinger-Fleisch", type: "component", cost: 28, desc: "Säurehaltiges Fleisch aus den Sümpfen – nur geschmort bekömmlich.", raw: { heal: 22, rad: 15 } },
    meat_deathclaw: { name: "Todeskrallen-Lende", type: "component", cost: 55, desc: "Seltene Delikatesse vom Apex-Raubtier.", raw: { heal: 28, rad: 18 } },
    
    // Cooked
    cooked_roach: { name: "Gegrillte Kakerlake", type: "consumable", effect: "heal_rad", val: 15, rad: 2, cost: 10, desc: "+15 HP, +2 RAD" },
    cooked_mole: { name: "Ratten-Steak", type: "consumable", effect: "heal_rad", val: 25, rad: 3, cost: 20, desc: "+25 HP, +3 RAD" },
    cooked_fly: { name: "Gegrillte Fliege", type: "consumable", effect: "heal_rad", val: 15, rad: 2, cost: 10, desc: "+15 HP, +2 RAD" },
    cooked_gecko: { name: "Gecko-Steak", type: "consumable", effect: "heal_rad", val: 24, rad: 2, cost: 24, desc: "Knusprig gegrilltes Echsenfilet. +24 HP, +2 RAD" },
    cooked_scorp: { name: "Skorpion-Überraschung", type: "consumable", effect: "heal_rad", val: 45, rad: 5, cost: 40, desc: "+45 HP, +5 RAD" },
    cooked_lurk: { name: "Mirelurk-Happen", type: "consumable", effect: "heal_rad", val: 35, rad: 4, cost: 30, desc: "+35 HP, +4 RAD" },
    // Hundefleisch und Yao-Guai-Rippchen hatten bisher kein Rezept: roh
    // ungeniessbar, gebraten unerreichbar. Mit dem neuen Rohverzehr faellt
    // das auf - jedes rohe Stueck braucht ein gebratenes Gegenstueck,
    // sonst gibt es keine Wahl zwischen den beiden.
    cooked_dog: { name: "Hunde-Steak", type: "consumable", effect: "heal_rad", val: 28, rad: 3, cost: 22, desc: "+28 HP, +3 RAD" },
    cooked_yao: { name: "Yao Guai Steak", type: "consumable", effect: "heal_rad", val: 50, rad: 6, cost: 55, desc: "+50 HP, +6 RAD" },
    cooked_cazador: { name: "Cazador-Sud", type: "consumable", effect: "heal_rad", val: 38, rad: -8, cost: 42, desc: "Entgiftend aufgekochte Brühe. +38 HP, -8 RAD" },
    cooked_nightstalker: { name: "Pirscher-Schmorragout", type: "consumable", effect: "buff", val: 45, bonus: { PER: 1, AP: 12 }, duration: 45, cost: 52, desc: "Zart geschmortes Ragout. +45 HP, +1 PER & +12 AP (45s)" },
    cooked_gulper: { name: "Schlinger-Schmortopf", type: "consumable", effect: "heal_rad", val: 58, rad: 4, cost: 60, desc: "Säurefrei im Topf geschmort. +58 HP, +4 RAD" },
    cooked_deathclaw: { name: "Todeskrallen-Braten", type: "consumable", effect: "buff", val: 90, bonus: { STR: 2 }, duration: 60, cost: 120, desc: "Legendärer Ödland-Braten. +90 HP & +2 STR (60s)" },
    burnt_meat: { name: "Verschmortes Gericht", type: "consumable", effect: "heal_rad", val: 8, rad: 7, cost: 3, desc: "Am Lagerfeuer angebrannt. Schmeckt nach Asche. +8 HP, +7 RAD" },
    wasteland_stew: { name: "Ödland-Eintopf", type: "consumable", effect: "heal_rad", val: 70, rad: 3, cost: 65, desc: "Herzhafter Eintopf vom Lagerfeuer. +70 HP, +3 RAD" },
    rad_antidote_broth: { name: "Oasen-Kräutertee", type: "consumable", effect: "heal_rad", val: 25, rad: -25, cost: 55, desc: "Reinigt Körper & Blut. +25 HP, -25 RAD" },
    nuka_boost: { name: "Nuka-Boost", type: "consumable", effect: "buff", val: 40, bonus: { AP: 15, STR: 1 }, duration: 45, cost: 75, desc: "Feuriger Nuka-Sud. +40 HP, +15 AP & +1 STR (45s)" },

    stealth_boy: { name: "Stealth Boy", type: "consumable", effect: "buff", bonus: { AGI: 10 }, duration: 60, cost: 200, desc: "Macht kurzzeitig unsichtbar." },

    // --- CONSUMABLES (CHEMIS & MEDS) ---
    stimpack: { name: "Stimpack", type: "consumable", effect: "heal", val: 40, cost: 50, desc: "Sofortige Heilung (+40 HP)." },
    super_stimpack: { name: "Super-Stimpack", type: "consumable", effect: "heal", val: 100, cost: 120, desc: "Starke Heilung (+100 HP)." },
    veteran_stim: { name: "Veteranen-Trauma-Stim", type: "consumable", effect: "heal_rad", val: 160, rad: -40, cost: 240, desc: "Militär-Injektor der Veteranen-Stufe: +160 HP & -40 RAD." },
    radaway: { name: "RadAway", type: "consumable", effect: "rad", val: -50, cost: 40, desc: "Entfernt Strahlung." },
    radx: { name: "Rad-X", type: "consumable", effect: "buff", bonus: { RAD_RESIST: 20 }, cost: 40, desc: "Erhöht Strahlungsresistenz." },
    nuka_cola: { name: "Nuka Cola", type: "consumable", effect: "heal", val: 15, cost: 10, desc: "Koffeinhaltig. +15 HP, +5 RAD" },
    nuka_quantum: { name: "Nuka Quantum", type: "consumable", effect: "heal", val: 100, cost: 100, desc: "Leuchtet blau. +100 HP, +20 RAD, +AP" },
    jet: { name: "Jet", type: "consumable", effect: "buff", bonus: { AP: 20 }, cost: 30, desc: "Zeitlupeneffekt. (Macht süchtig)" },
    buffout: { name: "Buffout", type: "consumable", effect: "buff", bonus: { STR: 2, END: 2 }, cost: 40, desc: "Mehr Muckis." },

    // --- CRAFTING MATS ---
    junk_metal: { name: "Schrottmetall", type: "junk", cost: 2, desc: "Rostiges Metall." },
    screws: { name: "Schrauben", type: "component", cost: 5, desc: "Wichtig für Waffenmods." },
    duct_tape: { name: "Klebeband", type: "component", cost: 8, desc: "Hält die Welt zusammen." },
    gears: { name: "Zahnräder", type: "component", cost: 10, desc: "Mechanische Teile." },
    circuit: { name: "Schaltkreis", type: "component", cost: 25, desc: "Elektronik." },
    cloth: { name: "Stoff", type: "component", cost: 2, desc: "Textilien." },
    leather: { name: "Leder", type: "component", cost: 5, desc: "Gegerbte Haut." },
    adhesive: { name: "Kleber", type: "component", cost: 15, desc: "Wunderkleber." },
    oil: { name: "Öl", type: "component", cost: 8, desc: "Schmiermittel." },
    springs: { name: "Federn", type: "component", cost: 10, desc: "Spannung!" },
    aluminum: { name: "Aluminium", type: "component", cost: 18, desc: "Leichtmetall für moderne Läufe und Rahmen." },
    copper: { name: "Kupfer", type: "component", cost: 16, desc: "Leitfähiges Material für Spulen und Optik." },
    ceramic: { name: "Keramik", type: "component", cost: 22, desc: "Hitzefeste Verbund-Kacheln für Rüstungen." },
    ballistic_fiber: { name: "Ballistikfaser", type: "component", cost: 45, desc: "Hochfestes Gewebe für schwere Panzerungen." },
    gold_circuit: { name: "Goldplatine", type: "rare", cost: 130, desc: "Militärische Mikroelektronik für High-End-Upgrades." },
    ultracite: { name: "Ultracit", type: "rare", cost: 180, desc: "Kristallines Ultradicht-Mineral für Meister-Upgrades." },
    nuclear_mat: { name: "Nukleares Material", type: "rare", cost: 50, desc: "Strahlend." },
    legendary_part: { name: "Legendäres Modul", type: "rare", cost: 500, desc: "Unbekannte Technologie." },

    // ========================
    // === NAHKAMPF (Melee) ===
    // ========================
    fists: { name: "Fäuste", type: "weapon", slot: "weapon", baseDmg: 2, cost: 0, desc: "Immer dabei.", usesAmmo: false },
    knuckles: { name: "Schlagring", type: "weapon", slot: "weapon", baseDmg: 4, cost: 25, desc: "Eisen für die Fäuste.", usesAmmo: false },
    switchblade: { name: "Springmesser", type: "weapon", slot: "weapon", baseDmg: 5, cost: 15, desc: "Schnell.", usesAmmo: false },
    rolling_pin: { name: "Nudelholz", type: "weapon", slot: "weapon", baseDmg: 3, cost: 5, desc: "Omas Waffe.", usesAmmo: false },
    pipe_wrench: { name: "Rohrzange", type: "weapon", slot: "weapon", baseDmg: 6, cost: 30, desc: "Schweres Werkzeug.", usesAmmo: false },
    tire_iron: { name: "Reifenheber", type: "weapon", slot: "weapon", baseDmg: 8, cost: 35, desc: "Gebogener Stahl, bricht Schlösser und Knochen.", usesAmmo: false },
    police_baton: { name: "Schlagstock", type: "weapon", slot: "weapon", baseDmg: 7, cost: 40, desc: "Polizei-Ausgabe.", usesAmmo: false },
    knife: { name: "Kampfmesser", type: "weapon", slot: "weapon", baseDmg: 8, cost: 50, desc: "Scharf und tödlich.", usesAmmo: false },
    machete: { name: "Machete", type: "weapon", slot: "weapon", baseDmg: 12, cost: 80, desc: "Hackt gut.", usesAmmo: false },
    baseball_bat: { name: "Baseballschläger", type: "weapon", slot: "weapon", baseDmg: 10, cost: 60, desc: "Aus Holz.", usesAmmo: false },
    bat_alum: { name: "Alu-Schläger", type: "weapon", slot: "weapon", baseDmg: 13, cost: 120, desc: "Leichter und härter.", usesAmmo: false },
    bat_spiked: { name: "Nagelschläger", type: "weapon", slot: "weapon", baseDmg: 16, cost: 150, desc: "Böse Wunden.", usesAmmo: false },
    combat_axe: { name: "Kampf-Axt", type: "weapon", slot: "weapon", baseDmg: 22, cost: 190, desc: "Schwere Doppelklinge aus gehärtetem Stahl.", usesAmmo: false },
    sledgehammer: { name: "Vorschlaghammer", type: "weapon", slot: "weapon", baseDmg: 25, cost: 180, desc: "Sehr langsam, sehr schwer.", usesAmmo: false },
    power_fist: { name: "Powerfaust", type: "weapon", slot: "weapon", baseDmg: 30, cost: 450, desc: "Pneumatischer Schlag.", usesAmmo: false },
    shishkebab: { name: "Shishkebab", type: "weapon", slot: "weapon", baseDmg: 34, cost: 560, desc: "Brennendes Katana mit Gasbrenner.", usesAmmo: false },
    plasma_blade: { name: "Plasmaklinge", type: "weapon", slot: "weapon", baseDmg: 38, cost: 680, desc: "Superheißes Plasmafeld auf einer Monoklinge.", usesAmmo: false },
    super_sledge: { name: "Superhammer", type: "weapon", slot: "weapon", baseDmg: 45, cost: 700, desc: "Raketengetrieben.", usesAmmo: false },
    chainsaw: { name: "Kettensäge", type: "weapon", slot: "weapon", baseDmg: 48, cost: 860, desc: "Brummende Sägezähne für gnadenlosen Nahkampf.", usesAmmo: false },
    ripper: { name: "Ripper", type: "weapon", slot: "weapon", baseDmg: 18, cost: 420, desc: "Kettensägen-Messer.", usesAmmo: false },
    deathclaw_gauntlet: { name: "Todeskralle", type: "weapon", slot: "weapon", baseDmg: 50, cost: 1000, desc: "Die Klaue einer Bestie.", usesAmmo: false },

    // ==============================
    // === FERNKAMPF (Guns/Ammo) ===
    // ==============================
    // Munition in sechs Arten. `ammo` bleibt die Schrott-Sorte fuer die
    // Pipe-Waffen: bestehende Spielstaende, Haendler-Lager und das Rezept
    // craft_ammo arbeiten weiter damit (docs/BEFUNDE.md, 4).
    ammo:     { name: "Schrott-Munition (.38)", type: "ammo", cost: 1, desc: "Selbstgegossen. Passt in Rohrwaffen.", weight: 0.05 },
    ammo_10mm: { name: "10mm-Munition", type: "ammo", cost: 2, desc: "Standard-Kaliber.", weight: 0.05 },
    ammo_308:  { name: ".308-Munition", type: "ammo", cost: 3, desc: "Gewehrpatronen.", weight: 0.08 },
    ammo_shell: { name: "Schrotpatronen", type: "ammo", cost: 3, desc: "Für Flinten.", weight: 0.1 },
    ammo_micro: { name: "Mikro-Zellen", type: "ammo", cost: 2, desc: "Minigun-Futter.", weight: 0.04 },
    ammo_cell: { name: "Energiezellen", type: "ammo", cost: 4, desc: "Laser und Plasma.", weight: 0.1 },

    // Pipe Weapons (Schrott)
    pipe_pistol: { name: "Rohrpistole", type: "weapon", slot: "weapon", baseDmg: 5, cost: 15, desc: "Selbstgebaut.", usesAmmo: true, ammoType: 'ammo', ammoCost: 1 },
    pipe_rifle: { name: "Rohrgewehr", type: "weapon", slot: "weapon", baseDmg: 7, cost: 30, desc: "Längerer Lauf.", usesAmmo: true, ammoType: 'ammo', ammoCost: 1 },
    pipe_revolver: { name: "Rohrrevolver", type: "weapon", slot: "weapon", baseDmg: 9, cost: 45, desc: "Nutzt selbstgegossene Schrott-Munition (.38).", usesAmmo: true, ammoType: 'ammo', ammoCost: 1 },
    pipe_sniper: { name: "Rohr-Sniper", type: "weapon", slot: "weapon", baseDmg: 12, cost: 60, desc: "Mit Zielfernrohr.", usesAmmo: true, ammoType: 'ammo', ammoCost: 2 },

    // Conventional
    pistol_10mm: { name: "10mm Pistole", type: "weapon", slot: "weapon", baseDmg: 12, cost: 150, desc: "Verlässlich.", usesAmmo: true, ammoType: 'ammo_10mm', ammoCost: 1 },
    carbine_10mm: { name: "10mm Karabiner", type: "weapon", slot: "weapon", baseDmg: 16, cost: 220, desc: "Kompakter Karabiner mit Schulterstütze.", usesAmmo: true, ammoType: 'ammo_10mm', ammoCost: 2 },
    revolver_44: { name: ".44 Revolver", type: "weapon", slot: "weapon", baseDmg: 25, cost: 250, desc: "Dirty Harry Style. Nutzt .308-Munition.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 1 },
    lever_rifle: { name: "Unterhebel-Gewehr", type: "weapon", slot: "weapon", baseDmg: 28, cost: 320, desc: "Klassischer Repetierer für .308-Munition.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 1 },
    smg: { name: "Maschinenpistole", type: "weapon", slot: "weapon", baseDmg: 10, cost: 55, desc: "Schnellfeuer.", usesAmmo: true, ammoType: 'ammo_10mm', ammoCost: 3 },
    hunting_rifle: { name: "Jagdgewehr", type: "weapon", slot: "weapon", baseDmg: 20, cost: 230, desc: "Präzise.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 1 },
    sniper_rifle: { name: "Scharfschützengewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 1150, desc: "Tödlich auf Distanz.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 1 },
    shotgun: { name: "Doppelflinte", type: "weapon", slot: "weapon", baseDmg: 30, cost: 350, desc: "Zwei Läufe.", usesAmmo: true, ammoType: 'ammo_shell', ammoCost: 2 },
    combat_shotgun: { name: "Kampfflinte", type: "weapon", slot: "weapon", baseDmg: 38, cost: 600, desc: "Magazin-geladen.", usesAmmo: true, ammoType: 'ammo_shell', ammoCost: 2 },
    riot_shotgun: { name: "Riot-Schrotflinte", type: "weapon", slot: "weapon", baseDmg: 40, cost: 760, desc: "Schnellfeuer-Trommelmagazin für Schrot.", usesAmmo: true, ammoType: 'ammo_shell', ammoCost: 3 },
    assault_rifle: { name: "Sturmgewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 1150, desc: "Militärstandard.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 2 },
    lmg_308: { name: ".308er LMG", type: "weapon", slot: "weapon", baseDmg: 52, cost: 1850, desc: "Schweres Unterstützungs-MG mit hoher Feuerkraft.", usesAmmo: true, ammoType: 'ammo_308', ammoCost: 3 },
    minigun: { name: "Minigun", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1700, desc: "Extremes Schnellfeuer (Mehrfach-Treffer).", usesAmmo: true, ammoType: 'ammo_micro', ammoCost: 4 },

    // Energy
    laser_pistol: { name: "Laserpistole", type: "weapon", slot: "weapon", baseDmg: 22, cost: 240, desc: "Vorsicht, heiß.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    laser_scatter: { name: "Laser-Streugewehr", type: "weapon", slot: "weapon", baseDmg: 32, cost: 420, desc: "Mehrfach-Prisma verteilt gleißende Laserstrahlen.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    cryo_pistol: { name: "Kryo-Pistole", type: "weapon", slot: "weapon", baseDmg: 36, cost: 540, desc: "Vereist Gegner mit komprimierten Kryozellen.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    laser_rifle: { name: "Lasergewehr", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1250, desc: "Lange Reichweite.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    plasma_pistol: { name: "Plasmapistole", type: "weapon", slot: "weapon", baseDmg: 40, cost: 880, desc: "Grüner Schleim.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    plasma_rifle: { name: "Plasmagewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 900, desc: "Schmilzt Rüstung.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    plasma_caster: { name: "Plasmakanone", type: "weapon", slot: "weapon", baseDmg: 58, cost: 2200, desc: "Schwerer Vor-Kriegs-Plasmabeschleuniger.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 3 },
    gatling_laser: { name: "Gatling-Laser", type: "weapon", slot: "weapon", baseDmg: 62, cost: 2400, desc: "Rotierender Sechsfach-Laserlauf.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 3 },
    gauss_rifle: { name: "Gauss-Gewehr", type: "weapon", slot: "weapon", baseDmg: 68, cost: 2650, desc: "Elektromagnetischer Rail-Beschleuniger.", usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2 },
    alien_blaster: { name: "Alien Blaster", type: "weapon", slot: "weapon", baseDmg: 80, cost: 3000, desc: "Extraterrestrisch.", usesAmmo: false },

    // ======================================
    // === RÜSTUNGEN (Nach Sets sortiert) ===
    // ======================================

    raider_armor: { name: "Raider-Rüstung", type: "body", slot: "body", def: 2, cost: 80, bonus: {END: 1, STR: 1}, desc: "Stachelig." },
    raider_helm: { name: "Sackgassen-Helm", type: "head", slot: "head", def: 1, cost: 40, bonus: {PER: -1, END: 1}, desc: "Furchteinflößend." },
    raider_arm_l: { name: "Raider-Armschiene (L)", type: "arms", slot: "arms", def: 1, cost: 30, bonus: {STR: 1}, desc: "Aus Reifen." },
    raider_leg_r: { name: "Raider-Beinschutz", type: "legs", slot: "legs", def: 1, cost: 35, bonus: {END: 1}, desc: "Rostiges Blech." },

    leather_armor: { name: "Lederrüstung", type: "body", slot: "body", def: 4, cost: 150, bonus: {END: 2, AGI: 2}, desc: "Leicht und leise." },
    leather_helm: { name: "Lederkappe", type: "head", slot: "head", def: 2, cost: 60, bonus: {PER: 1}, desc: "Fliegerbrille inklusive." },
    bracers_leather: { name: "Lederarmschienen", type: "arms", slot: "arms", def: 2, cost: 80, bonus: {STR: 1}, desc: "Klassisch." },
    pants_leather: { name: "Lederhose", type: "legs", slot: "legs", def: 2, cost: 100, bonus: {AGI: 1}, desc: "Eng anliegend." },
    boots_leather: { name: "Lederstiefel", type: "feet", slot: "feet", def: 1, cost: 70, bonus: {AGI: 1}, desc: "Guter Halt." },

    metal_armor: { name: "Metallrüstung", type: "body", slot: "body", def: 7, cost: 300, bonus: {END: 5, AGI: -2}, desc: "Hält Kugeln ab." },
    helmet_metal: { name: "Metallhelm", type: "head", slot: "head", def: 3, cost: 150, bonus: {END: 2, PER: -1}, desc: "Eingeschränkte Sicht." },
    metal_arms: { name: "Metallarme", type: "arms", slot: "arms", def: 3, cost: 120, bonus: {STR: 1, END: 1}, desc: "Schwer." },
    greaves_metal: { name: "Metallbeinschienen", type: "legs", slot: "legs", def: 3, cost: 140, bonus: {END: 2, AGI: -1}, desc: "Klappert laut." },

    combat_armor: { name: "Kampfrüstung", type: "body", slot: "body", def: 12, cost: 600, bonus: {END: 6, STR: 1}, desc: "Polymer-Verbund." },
    helmet_combat: { name: "Kampfhelm", type: "head", slot: "head", def: 5, cost: 300, bonus: {END: 2, PER: 1}, desc: "Taktisch." },
    combat_arms: { name: "Kampfarmschienen", type: "arms", slot: "arms", def: 5, cost: 250, bonus: {STR: 2}, desc: "Verstärkt." },
    combat_legs: { name: "Kampfbeinschützer", type: "legs", slot: "legs", def: 5, cost: 280, bonus: {END: 2, AGI: 1}, desc: "Beweglich." },
    boots_combat: { name: "Kampfstiefel", type: "feet", slot: "feet", def: 3, cost: 150, bonus: {AGI: 1, END: 1}, desc: "Militärstandard." },

    synth_armor: { name: "Synth-Rüstung", type: "body", slot: "body", def: 15, cost: 800, bonus: {END: 5, INT: 2}, desc: "Institut-Technologie." },
    synth_helmet: { name: "Synth-Feldhelm", type: "head", slot: "head", def: 6, cost: 400, bonus: {PER: 2, INT: 1}, desc: "Volle Abdeckung." },
    synth_arms: { name: "Synth-Armschienen", type: "arms", slot: "arms", def: 6, cost: 340, bonus: {INT: 1, PER: 1}, desc: "Leichtes Polymer-Komposit." },
    synth_legs: { name: "Synth-Beinschienen", type: "legs", slot: "legs", def: 6, cost: 360, bonus: {INT: 1, AGI: 1}, desc: "Präzise Gelenkdämpfung." },

    ranger_coat: { name: "Ranger-Staubmantel", type: "body", slot: "body", def: 14, cost: 720, bonus: {PER: 2, AGI: 2, END: 3, CHA: 1}, desc: "Verstärkter Wüsten-Ranger-Mantel mit Ballistik-Einlage." },
    ranger_helmet: { name: "Ranger-Helm", type: "head", slot: "head", def: 6, cost: 360, bonus: {PER: 3, RAD_RESIST: 15}, desc: "Nachtsicht-Visier und Atemfilter." },
    ranger_gloves: { name: "Ranger-Armschienen", type: "arms", slot: "arms", def: 5, cost: 240, bonus: {PER: 1, AGI: 1}, desc: "Gefütterte Scharfschützen-Stulpen." },
    ranger_boots: { name: "Ranger-Stiefel", type: "feet", slot: "feet", def: 4, cost: 210, bonus: {AGI: 2}, desc: "Leise Ödland-Laufstiefel." },

    vault_suit: { name: "Vault-Anzug", type: "body", slot: "body", def: 1, cost: 0, bonus: {END: 1, INT: 1}, desc: "Blau und eng." },
    vault_armored_suit: { name: "Gepanzerter Vault-Anzug", type: "body", slot: "body", def: 6, cost: 220, bonus: {END: 2, INT: 2, RAD_RESIST: 10}, desc: "Vault-Anzug mit vernieteten Leder- & Keramikplatten." },
    power_armor: { name: "Power Rüstung T-45", type: "body", slot: "body", def: 25, cost: 2500, bonus: {END: 12, STR: 4, RAD_RESIST: 100, AGI: -3}, desc: "Ein Panzer zum Anziehen." },
    power_armor_t51: { name: "Power Rüstung T-51b", type: "body", slot: "body", def: 32, cost: 3400, bonus: {END: 14, STR: 5, RAD_RESIST: 140, AGI: -2}, desc: "Vor-Kriegs-Meisterwerk mit Verbundkeramik." },
    power_helm_t51: { name: "T-51b Power-Helm", type: "head", slot: "head", def: 10, cost: 1200, bonus: {END: 3, PER: 2, RAD_RESIST: 40}, desc: "Druckversiegelter Helm mit HUD-Visier." },
    power_arms_t51: { name: "T-51b Servo-Arme", type: "arms", slot: "arms", def: 8, cost: 900, bonus: {STR: 3, END: 2}, desc: "Hydraulisch verstärkte Armpanzerung." },
    power_legs_t51: { name: "T-51b Servo-Beine", type: "legs", slot: "legs", def: 8, cost: 950, bonus: {END: 3, DEF: 2}, desc: "Stoßdämpfende Beinservos." },
    power_boots_t51: { name: "T-51b Stahlschuhe", type: "feet", slot: "feet", def: 6, cost: 650, bonus: {END: 2, RAD_RESIST: 15}, desc: "Schwere Magnetstiefel der T-51b-Reihe." },
    hazmat_suit: { name: "Strahlenschutzanzug", type: "body", slot: "body", def: 2, cost: 400, bonus: {RAD_RESIST: 85, END: -2}, desc: "Perfekt für das Leuchtende Meer." },
    
    cap_baseball: { name: "Baseballkappe", type: "head", slot: "head", def: 1, cost: 20, bonus: {PER: 1, LUC: 1}, desc: "Schützt vor Sonne und bringt Glück." },
    helmet_mining: { name: "Minenhelm", type: "head", slot: "head", def: 2, cost: 50, bonus: {END: 1}, desc: "Mit Lampe." },
    gas_mask: { name: "Gasmaske", type: "head", slot: "head", def: 2, cost: 120, bonus: {RAD_RESIST: 20}, desc: "Filtert die Luft." },
    
    jeans: { name: "Jeans", type: "legs", slot: "legs", def: 1, cost: 30, bonus: {AGI: 1}, desc: "Bequemer Denim." },
    boots_worn: { name: "Alte Stiefel", type: "feet", slot: "feet", def: 1, cost: 20, bonus: {}, desc: "Besser als barfuß." },

    // --- MONSTER-DROPS ---
    // Diese Materialien werden in data_monsters.js gedroppt. Ohne Definition
    // landeten sie als unbekannte IDs im Inventar: ein Slot belegt, aber in der
    // Inventaransicht unsichtbar (ui_view_inv.js überspringt unbekannte IDs).
    bone: { name: "Knochen", type: "component", cost: 4, icon: "🦴", desc: "Zäh und vielseitig." },
    acid: { name: "Säuredrüse", type: "component", cost: 18, icon: "🧪", desc: "Ätzend. Vorsichtig lagern." },
    poison_gland: { name: "Giftdrüse", type: "component", cost: 25, icon: "☠️", desc: "Roh ungenießbar, verarbeitet wertvoll." },
    gunpowder: { name: "Schießpulver", type: "component", cost: 30, icon: "💥", desc: "Grundstoff für Munition." },
    deathclaw_hand: { name: "Todeskrallen-Hand", type: "rare", cost: 400, icon: "🦾", desc: "Kaum zu glauben, dass du das überlebt hast." },
    titanium: { name: "Titanplatte", type: "rare", cost: 350, icon: "⚙️", desc: "Leicht, hart, begehrt." },

    // --- WAFFEN-MODS ---
    mod_heavy_barrel: {
        name: "Mod: Schwerer Lauf", type: "weapon_mod", cost: 140,
        modSlot: "barrel", modCategory: "ranged",
        modBonus: { dmgMult: 0.25, valMult: 0.35 },
        vatsAbility: "STABILISIERT (+10% Treffer & +15% DMG auf Torso/Glieder)",
        desc: "Schwerer Präzisionslauf für Schusswaffen (+25% Schaden, V.A.T.S.-Stabilisierung)."
    },
    mod_scope: {
        name: "Mod: Zielfernrohr", type: "weapon_mod", cost: 180,
        modSlot: "optic", modCategory: "ranged",
        modBonus: { hitBonus: 18, critBonus: 10, valMult: 0.3 },
        vatsAbility: "V.A.T.S.-FOKUS (+12% Präzision & +10% Krit auf Schwachstellen)",
        desc: "Optisches Visier für Schuss- & Energiewaffen (+18% Treffer, +10% Krit, V.A.T.S.-Fokus)."
    },
    mod_ext_mag: {
        name: "Mod: Effizienz-Magazin", type: "weapon_mod", cost: 200,
        modSlot: "mag", modCategory: "ranged",
        modBonus: { dmgMult: 0.10, ammoReduction: 1, valMult: 0.3 },
        vatsAbility: "DOPPELSCHUSS (25% Chance auf Gratis-Nachschuss +50% DMG)",
        desc: "Spart bis zu 1 Munition pro Schuss, +10% Schaden & V.A.T.S.-Doppelschuss-Chance."
    },
    mod_receiver_hardened: {
        name: "Mod: Gehärteter Verschluss", type: "weapon_mod", cost: 260,
        modSlot: "receiver", modCategory: "ballistic",
        modBonus: { dmgMult: 0.35, valMult: 0.45 },
        vatsAbility: "AP-DURCHSCHLAG (Durchschlägt 60% Körperteil-Panzerung)",
        desc: "Verstärkter Verschluss für ballistische Feuerwaffen (+35% Schaden, 60% Panzerbrechend)."
    },
    mod_overcharge_coil: {
        name: "Mod: Überladene Spule", type: "weapon_mod", cost: 320,
        modSlot: "coil", modCategory: "energy",
        modBonus: { dmgMult: 0.40, critBonus: 15, valMult: 0.5 },
        vatsAbility: "EMP-ÜBERLADUNG (+30% Roboter-DMG, 35% AP, +15% Sensor-Krit)",
        desc: "Hochleistungsspule für Energiewaffen (+40% DMG, +15% Krit, EMP-Überladung)."
    },
    mod_suppressor: {
        name: "Mod: Schalldämpfer", type: "weapon_mod", cost: 340,
        modSlot: "barrel", modCategory: "ballistic",
        modBonus: { dmgMult: 0.20, critBonus: 12, hitBonus: 8, valMult: 0.45 },
        vatsAbility: "LAUTLOS (+15% Präzisions-Krit, +20% Nacht-Krit)",
        desc: "Präzisions-Schalldämpfer für ballistische Waffen (+20% DMG, +8% Treffer, +12% Krit, tödlich bei Nacht)."
    },
    mod_cryo_coil: {
        name: "Mod: Kryo-Spule", type: "weapon_mod", cost: 380,
        modSlot: "coil", modCategory: "energy",
        modBonus: { dmgMult: 0.35, hitBonus: 10, critBonus: 10, valMult: 0.55 },
        vatsAbility: "KÄLTE-SCHOCK (25% Betäubungs-Chance & -15% Gegner-Treffer)",
        desc: "Kryo-Emitter für Energiewaffen (+35% DMG, +10% Treffer, +10% Krit, friert Gegner ein)."
    },
    mod_serrated_blade: {
        name: "Mod: Gezahnte Klinge", type: "weapon_mod", cost: 120,
        modSlot: "edge", modCategory: "melee",
        modBonus: { dmgMult: 0.35, critBonus: 10, valMult: 0.35 },
        vatsAbility: "BLUTUNG (Tiefe Wunden an ungeschützten Körperteilen)",
        desc: "Scharfe Zacken für Nahkampfwaffen (+35% DMG, +10% Krit, löst Blutung aus)."
    },
    mod_weighted_grip: {
        name: "Mod: Taktischer Griff", type: "weapon_mod", cost: 160,
        modSlot: "grip", modCategory: "all",
        modBonus: { dmgMult: 0.15, hitBonus: 15, valMult: 0.25 },
        vatsAbility: "KRÜPPEL-SCHLAG (+50% Verkrüppelung & +10% Gliedmaßen-Krit)",
        desc: "Ausbalancierter Griff für jede Waffe (+15% DMG, +15% Treffer, stärkere Verkrüppelung)."
    },
    mod_bayonet: {
        name: "Mod: Kampf-Bajonett", type: "weapon_mod", cost: 175,
        modSlot: "bayonet", modCategory: "all",
        modBonus: { dmgMult: 0.20, critBonus: 8, valMult: 0.30 },
        vatsAbility: "BAJONETT-STOSS (+20% DMG & Blutung bei geringem Rüstungsschutz)",
        desc: "Stahlklinge für Lauf oder Griff (+20% DMG, +8% Krit, löst Blutung aus)."
    },
    mod_hair_trigger: {
        name: "Mod: Feinabzug", type: "weapon_mod", cost: 240,
        modSlot: "trigger", modCategory: "ranged",
        modBonus: { dmgMult: 0.15, hitBonus: 12, critBonus: 8, valMult: 0.35 },
        vatsAbility: "FEINABZUG (+12% Treffer, +8% Krit & +15% Schwachstellen-DMG)",
        desc: "Reaktionsschneller Match-Abzug für Schusswaffen (+15% DMG, +12% Treffer, +8% Krit)."
    },
    mod_ultracite_receiver: {
        name: "Mod: Ultracit-Verschluss", type: "weapon_mod", cost: 980,
        modSlot: "receiver", modCategory: "ballistic",
        modBonus: { dmgMult: 0.48, critBonus: 10, valMult: 0.65 },
        vatsAbility: "ULTRACIT-BRECHER (75% Rüstungsdurchschlag & +35% vs. Mutanten/Ghule)",
        desc: "Ultracit-beschichteter Verschluss (+48% DMG, +10% Krit, +35% gegen verstrahlte Wesen)."
    },
    mod_beam_splitter: {
        name: "Mod: Strahl-Teiler", type: "weapon_mod", cost: 360,
        modSlot: "optic", modCategory: "energy",
        modBonus: { dmgMult: 0.30, hitBonus: 12, critBonus: 6, valMult: 0.50 },
        vatsAbility: "PRISMA-STREUUNG (+15% Torso-/Gliedmaßen-DMG & Blendung)",
        desc: "Optischer Strahlteiler für Energiewaffen (+30% DMG, +12% Treffer, +6% Krit)."
    },
    mod_kinetic_core: {
        name: "Mod: Kinetik-Kern", type: "weapon_mod", cost: 340,
        modSlot: "grip", modCategory: "melee",
        modBonus: { dmgMult: 0.40, critBonus: 15, valMult: 0.50 },
        vatsAbility: "SCHOCKWELLE (+60% Verkrüppelung & 30% Betäubung)",
        desc: "Kinetischer Impulskern für Nahkampfwaffen (+40% DMG, +15% Krit, betäubt Gegner)."
    },
    mod_veteran_core: {
        name: "Mod: Veteranen-Kern", type: "weapon_mod", cost: 1200,
        modSlot: "receiver", modCategory: "all",
        modBonus: { dmgMult: 0.55, hitBonus: 12, critBonus: 14, valMult: 0.70 },
        vatsAbility: "VETERANEN-DURCHSCHLAG (+45% Rüstungsdurchschlag, +55% DMG, +14% Krit)",
        desc: "Meister-Waffenkern für NG+-Veteranen (+55% DMG, +12% Treffer, +14% Krit)."
    },

    // --- RÜSTUNGS-MODS ---
    armor_mod_lead: {
        name: "Mod: Bleiauskleidung", type: "armor_mod", cost: 120,
        modSlot: "lining", modCategory: "all",
        modBonus: { def: 1, RAD_RESIST: 25, valMult: 0.25 },
        desc: "Schirmt Strahlung ab (+25 RAD-Resistenz, +1 DEF — hilft auch in RAD-Stürmen)."
    },
    armor_mod_pockets: {
        name: "Mod: Tiefe Taschen", type: "armor_mod", cost: 140,
        modSlot: "utility", modCategory: "all",
        modBonus: { slots: 4, valMult: 0.25 },
        desc: "Zusätzliche Trageschlaufen (+4 Inventar-Slots auf Rüstung oder Rucksack)."
    },
    armor_mod_titanium: {
        name: "Mod: Titan-Verstärkung", type: "armor_mod", cost: 460,
        modSlot: "plating", modCategory: "armor",
        modBonus: { def: 4, valMult: 0.40 },
        desc: "Aufgeschraubte Titanplatten (+4 DEF auf Kopf, Brust, Arme, Beine oder Stiefel)."
    },
    armor_mod_servo: {
        name: "Mod: Servo-Unterstützung", type: "armor_mod", cost: 280,
        modSlot: "frame", modCategory: "armor",
        modBonus: { def: 2, STR: 1, AGI: 1, valMult: 0.45 },
        desc: "Hydraulische Stützstreben (+2 DEF, +1 STR, +1 AGI)."
    },
    armor_mod_ceramic: {
        name: "Mod: Keramikplatte", type: "armor_mod", cost: 320,
        modSlot: "plating", modCategory: "armor",
        modBonus: { def: 6, RAD_RESIST: 15, valMult: 0.50 },
        desc: "Verbund-Keramikpanzerung für Rüstung (+6 DEF, +15 RAD-Schutz)."
    },
    armor_mod_exo_pack: {
        name: "Mod: Exo-Tragegestell", type: "armor_mod", cost: 300,
        modSlot: "utility", modCategory: "back",
        modBonus: { slots: 8, STR: 1, valMult: 0.45 },
        desc: "Leichtbau-Rucksackgestell (+8 Inventar-Slots, +1 STR nur für Rucksäcke)."
    },
    armor_mod_ballistic: {
        name: "Mod: Ballistik-Gewebe", type: "armor_mod", cost: 340,
        modSlot: "lining", modCategory: "armor",
        modBonus: { def: 5, AGI: 1, valMult: 0.50 },
        desc: "Mehrlagiges Ballistikfaser-Futter (+5 DEF, +1 AGI)."
    },
    armor_mod_rad_scrubber: {
        name: "Mod: RAD-Wäscher", type: "armor_mod", cost: 360,
        modSlot: "core", modCategory: "all",
        modBonus: { def: 2, RAD_RESIST: 45, valMult: 0.50 },
        desc: "Aktiver Strahlungsfilter (+45 RAD-Resistenz, +2 DEF)."
    },
    armor_mod_jet_thruster: {
        name: "Mod: Sprint-Düsen", type: "armor_mod", cost: 420,
        modSlot: "frame", modCategory: "armor",
        modBonus: { def: 3, AGI: 2, PER: 1, valMult: 0.55 },
        desc: "Leichte Schubdüsen für Rüstungen (+3 DEF, +2 AGI, +1 PER)."
    },
    armor_mod_ultracite_plate: {
        name: "Mod: Ultracit-Panzerplatte", type: "armor_mod", cost: 960,
        modSlot: "plating", modCategory: "armor",
        modBonus: { def: 8, RAD_RESIST: 20, valMult: 0.65 },
        desc: "Kristallverstärkte Verbundplatte (+8 DEF, +20 RAD-Schutz)."
    },
    armor_mod_veteran_weave: {
        name: "Mod: Veteranen-Titanwebung", type: "armor_mod", cost: 1050,
        modSlot: "lining", modCategory: "armor",
        modBonus: { def: 10, RAD_RESIST: 35, STR: 1, AGI: 1, valMult: 0.70 },
        desc: "Elitäre Titan-Ultracit-Webung für NG+-Veteranen (+10 DEF, +35 RAD-Schutz, +1 STR, +1 AGI)."
    },

    // --- TAKTIK-GRANATEN (V.A.T.S.-Kampf) ---
    frag_grenade: {
        name: "Splittergranate", type: "grenade", cost: 60,
        dmg: 35, grenadeKind: "frag",
        desc: "Taktik-Granate im V.A.T.S.: 35+ panzerbrechender Schaden & Blutung."
    },
    emp_grenade: {
        name: "Impulsgranate (EMP)", type: "grenade", cost: 85,
        dmg: 25, grenadeKind: "emp",
        desc: "Taktik-Granate im V.A.T.S.: 2.5× DMG gegen Roboter, betäubt & senkt Feind-Treffer (-30%)."
    },
    flash_grenade: {
        name: "Blendgranate", type: "grenade", cost: 50,
        dmg: 10, grenadeKind: "flash",
        desc: "Taktik-Granate im V.A.T.S.: Blendet (-35% Feind-Treffer) & ermöglicht 100% sichere Flucht."
    },

    // --- BENANNTE UNIKATE (NAMED UNIQUES) ---
    unique_reaktor_plasma: {
        name: "Grüner Zorn ★", type: "weapon", slot: "weapon",
        baseDmg: 56, usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2, cost: 2100,
        isUnique: true, isLegendary: true,
        uniqueArmorPierce: 0.25, uniqueCritBonus: 12, effectRad: 8,
        desc: "Unikat-Plasmagewehr des Aufsehers: +25% Rüstungsdurchschlag, +12% Krit & +8 Strahlung."
    },
    unique_rusty_carbine: {
        name: "Staubläufer-Karabiner ★", type: "weapon", slot: "weapon",
        baseDmg: 36, usesAmmo: true, ammoType: "ammo_308", ammoCost: 1, cost: 550,
        isUnique: true, isLegendary: true,
        uniqueHitBonus: 15, uniqueCritBonus: 10,
        desc: "Unikat aus Rusty Springs: +15% V.A.T.S.-Treffer & +10% Kritische Treffer."
    },
    unique_arroyo_coat: {
        name: "Mantel des Oasen-Hüters ★", type: "body", slot: "body",
        def: 11, cost: 980, isUnique: true, isLegendary: true,
        bonus: { RAD_RESIST: 30, END: 1, PER: 1, CHA: 2 },
        desc: "Unikat aus Oase Neu-Arroyo: +11 DEF, +30 RAD-Resistenz, +1 END, +1 PER & +2 CHA."
    },
    unique_citadel_fist: {
        name: "Stahlbrecher ★", type: "weapon", slot: "weapon",
        baseDmg: 42, usesAmmo: false, cost: 1150,
        isUnique: true, isLegendary: true,
        uniqueArmorPierce: 0.35, effectHeal: 4,
        desc: "Unikat der Stahl-Zitadelle: +35% Panzerbrecher & regeneriert 4 TP pro Treffer."
    },
    unique_tundra_helm: {
        name: "Späher-Helm MK-II ★", type: "head", slot: "head",
        def: 7, cost: 760, isUnique: true, isLegendary: true,
        bonus: { PER: 2, RAD_RESIST: 15, LUC: 1 },
        desc: "Unikat-Taktikhelm aus der Geisterstadt: +7 DEF, +2 PER, +15 RAD-Resistenz & +1 LUC."
    },
    unique_overlord_gauss: {
        name: "Overlord-Gaußgewehr ★", type: "weapon", slot: "weapon",
        baseDmg: 68, usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2, cost: 2600,
        isUnique: true, isLegendary: true,
        uniqueArmorPierce: 0.35, uniqueCritBonus: 15, uniqueHitBonus: 10,
        desc: "Endgame-Unikat aus dem Overlord-Bunker: +35% Rüstungsdurchschlag, +15% Krit & +10% V.A.T.S.-Treffer."
    },

    // --- NETZWERK DER VAULTS (SUB-RAIL EXPANSION) ---
    bio_filter: {
        name: "Bio-Luftfilter", type: "consumable", effect: "heal_rad", val: 15, rad: -15, cost: 45,
        vaultO2Restore: 100,
        desc: "Füllt den O₂-Filter in Vault 22-X auf 100%, heilt +15 TP & senkt -15 RAD."
    },
    spore_grenade: {
        name: "Brand-Sporen-Granate", type: "grenade", cost: 65,
        dmg: 42, grenadeKind: "frag",
        desc: "Taktik-Granate im V.A.T.S. (42 Brand-DMG) & vernichtet sofort Sporennester in Vault 22-X."
    },
    chrono_cell: {
        name: "Quanten-Zelle", type: "consumable", effect: "buff", val: 35,
        bonus: { LUC: 3, PER: 2 }, duration: 300, cost: 110,
        desc: "Instabile Vorkriegs-Zelle: +35 TP sowie +3 LUC & +2 PER für 5 Min."
    },
    mod_thermal_injector: {
        name: "Mod: Thermo-Injektor", type: "weapon_mod", cost: 290,
        modSlot: "coil", modCategory: "energy",
        modBonus: { dmgMult: 0.25, critBonus: 12, valMult: 0.45 },
        vatsAbility: "BRANDSCHOCK (+25% DMG gegen Bio-Kreaturen & +12% Krit)",
        desc: "Verbaut überhitzte Brennstoffdüsen in Energiewaffen (+25% DMG, +12% Krit)."
    },
    mod_chrono_capacitor: {
        name: "Mod: Quanten-Kondensator", type: "weapon_mod", cost: 360,
        modSlot: "optic", modCategory: "ranged",
        modBonus: { dmgMult: 0.22, hitBonus: 15, critBonus: 10, valMult: 0.5 },
        vatsAbility: "ZEIT-ECHO (+15% V.A.T.S.-Treffer & +10% Krit durch Phasenfokus)",
        desc: "Synchronisiert Projektile über Mikrorisse (+22% DMG, +15% Treffer, +10% Krit)."
    },
    armor_mod_stealth_weave: {
        name: "Mod: Tarn-Fasergewebe", type: "armor_mod", cost: 340,
        modSlot: "lining",
        modBonus: { def: 3, dodge: 12, valMult: 0.45 },
        desc: "Lichtbrechendes Verbundgewebe für Rüstung (+3 DEF, +12% Ausweichen, senkt Kamera-Alarm)."
    },
    weapon_mycelia_flamer: {
        name: "Sporen-Brenner ★", type: "weapon", slot: "weapon",
        baseDmg: 48, usesAmmo: true, ammoType: "ammo_cell", ammoCost: 1, cost: 1350,
        isUnique: true, isLegendary: true,
        uniqueCritBonus: 12, uniqueHitBonus: 8,
        desc: "Unikat aus Vault 22-X: Versengt Bio-Gegner und Sporennester (+12% Krit, +8% Treffer)."
    },
    weapon_chrono_repeater: {
        name: "Chrono-Repetierer ★", type: "weapon", slot: "weapon",
        baseDmg: 54, usesAmmo: true, ammoType: "ammo_cell", ammoCost: 1, cost: 1950,
        isUnique: true, isLegendary: true,
        uniqueHitBonus: 18, uniqueCritBonus: 16, uniqueArmorPierce: 0.20,
        desc: "Unikat aus Vault 99: Phasen-Pulsgewehr mit +18% V.A.T.S.-Treffer, +16% Krit & +20% AP."
    },
    weapon_warden_silenced: {
        name: "Offiziers-MP „Phantom“ ★", type: "weapon", slot: "weapon",
        baseDmg: 50, usesAmmo: true, ammoType: "ammo_10mm", ammoCost: 1, cost: 1750,
        isUnique: true, isLegendary: true,
        uniqueCritBonus: 22, uniqueHitBonus: 14, uniqueArmorPierce: 0.25,
        desc: "Unikat aus Vault 51: Schallgedämpfte Elite-MP (+22% Krit, +14% Treffer, +25% Durchschlag)."
    },
    weapon_prime_railgun: {
        name: "Sub-Rail-Gausskanone ★", type: "weapon", slot: "weapon",
        baseDmg: 74, usesAmmo: true, ammoType: "ammo_micro", ammoCost: 2, cost: 3100,
        isUnique: true, isLegendary: true,
        uniqueArmorPierce: 0.40, uniqueCritBonus: 18, uniqueHitBonus: 12,
        desc: "Meisterwerk aus Vault 00: Schweres Schienensystem (+40% AP, +18% Krit, +12% Treffer)."
    },
    armor_vault_officer: {
        name: "Vault-51 Offizierspanzer ★", type: "body", slot: "body",
        def: 14, cost: 1450, isUnique: true, isLegendary: true,
        bonus: { AGI: 2, PER: 1, RAD_RESIST: 15 },
        desc: "Unikat aus Vault 51: +14 DEF, +2 AGI, +1 PER & +15 RAD-Resistenz."
    },
    helmet_chrono_visor: {
        name: "Chrono-Phasenvisier ★", type: "head", slot: "head",
        def: 8, cost: 1180, isUnique: true, isLegendary: true,
        bonus: { PER: 2, LUC: 2, RAD_RESIST: 10 },
        desc: "Unikat aus Vault 99: +8 DEF, +2 PER, +2 LUC & +10 RAD-Resistenz."
    }
});

if(typeof Game !== 'undefined') Game.items = window.GameData.items;

// Die ID eines Items ist sein Schluessel im Katalog, nicht ein Feld darin. Wer
// itemDef.id liest, bekam deshalb undefined - im Inventar hat das dazu
// gefuehrt, dass itemSymbol kein Bild fand und nur das Typ-Emoji zeigte.
// Statt jede Aufrufstelle zu heilen, traegt hier jede Definition ihre eigene
// ID. data_items.js laeuft vor data_core.js-Ergaenzungen und vor ui/ - danach
// aendert niemand die Schluessel.
Object.keys(window.GameData.items).forEach(k => {
    const def = window.GameData.items[k];
    if(def && typeof def === 'object' && !def.id) def.id = k;
});
