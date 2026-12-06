// [2026-01-17 19:05:00] data_recipes.js - Added Modular Backpack Recipes

if(typeof window.GameData === 'undefined') window.GameData = {};

window.GameData.recipes = [
    // --- BASIC SURVIVAL ---
    // Schrott-Munition bleibt das Einstiegsrezept. Die übrigen Sorten brauchen
    // passende Zutaten und etwas mehr Level, damit Munition nicht beliebig ist.
    { id: 'craft_ammo', type: 'ammo', out: 'AMMO', count: 10, req: { 'junk_metal': 2 }, lvl: 1 },
    { id: 'craft_ammo_10mm', type: 'ammo', out: 'ammo_10mm', count: 10, req: { 'junk_metal': 2, 'gunpowder': 1 }, lvl: 2 },
    { id: 'craft_ammo_308', type: 'ammo', out: 'ammo_308', count: 10, req: { 'junk_metal': 3, 'gunpowder': 2 }, lvl: 3 },
    { id: 'craft_ammo_shell', type: 'ammo', out: 'ammo_shell', count: 10, req: { 'junk_metal': 3, 'gunpowder': 1, 'cloth': 1 }, lvl: 3 },
    { id: 'craft_ammo_micro', type: 'ammo', out: 'ammo_micro', count: 20, req: { 'junk_metal': 2, 'screws': 2 }, lvl: 4 },
    { id: 'craft_ammo_cell', type: 'ammo', out: 'ammo_cell', count: 10, req: { 'circuit': 1, 'nuclear_mat': 1 }, lvl: 5 },
    { id: 'craft_stimpack_simple', type: 'med', out: 'stimpack', count: 1, req: { 'meat_roach': 2, 'junk_metal': 1 }, lvl: 1 },
    { id: 'craft_stimpack', type: 'med', out: 'stimpack', count: 1, req: { 'meat_fly': 1, 'junk_metal': 1, 'adhesive': 1 }, lvl: 2 },
    { id: 'craft_radaway', type: 'med', out: 'radaway', count: 1, req: { 'acid': 1, 'plastic': 2, 'cloth': 2 }, lvl: 2 },
    { id: 'craft_gunpowder', type: 'ammo', out: 'gunpowder', count: 2, req: { 'acid': 1, 'bone': 2 }, lvl: 2 },
    { id: 'craft_super_stimpack', type: 'med', out: 'super_stimpack', count: 1, req: { 'stimpack': 1, 'poison_gland': 1, 'acid': 1 }, lvl: 4 },
    { id: 'craft_stealth_boy', type: 'med', out: 'stealth_boy', count: 1, req: { 'radio_part': 1, 'circuit': 2, 'adhesive': 2 }, lvl: 5 },
    
    // --- BACKPACK MODDING (TIER SYSTEM) ---
    // Tier 0: Frame (Basis)
    { 
        id: 'craft_bp_frame', type: 'gear', out: 'backpack_frame', count: 1, 
        req: { 'junk_metal': 5, 'screws': 2 }, 
        lvl: 1 
    },
    // Tier 1: Leder (Erfordert Frame)
    { 
        id: 'craft_bp_leather', type: 'gear', out: 'backpack_leather', count: 1, 
        req: { 'backpack_frame': 1, 'leather': 4, 'cloth': 4, 'duct_tape': 2 }, 
        lvl: 2 
    },
    // Tier 2: Metall (Erfordert Leder)
    { 
        id: 'craft_bp_metal', type: 'gear', out: 'backpack_metal', count: 1, 
        req: { 'backpack_leather': 1, 'junk_metal': 8, 'screws': 4, 'gears': 2 }, 
        lvl: 3 
    },
    // Tier 3a: Militär (Erfordert Metall + Rare)
    { 
        id: 'craft_bp_military', type: 'gear', out: 'backpack_military', count: 1, 
        req: { 'backpack_metal': 1, 'adhesive': 5, 'circuit': 1, 'cloth': 10 }, 
        lvl: 5 
    },
    // Tier 3b: Lastesel (Erfordert Metall + Viel Material)
    { 
        id: 'craft_bp_cargo', type: 'gear', out: 'backpack_cargo', count: 1, 
        req: { 'backpack_metal': 1, 'leather': 10, 'springs': 4, 'junk_metal': 20 }, 
        lvl: 5 
    },

    // --- CAMPING ---
    { id: 'rcp_camp', type: 'tool', out: 'camp_kit', count: 1, req: { 'cloth': 2, 'junk_metal': 2 }, lvl: 1 },

    // --- WEAPONS & ARMOR ---
    { id: 'craft_machete', type: 'weapon', out: 'machete', count: 1, req: { 'junk_metal': 10, 'leather': 2, 'adhesive': 2 }, lvl: 2 },
    { id: 'craft_pipe_pistol', type: 'weapon', out: 'pipe_pistol', count: 1, req: { 'junk_metal': 6, 'screws': 2, 'gears': 1 }, lvl: 1 },
    { id: 'craft_leather_from_hide', type: 'gear', out: 'leather', count: 4, req: { 'hide_yao': 1 }, lvl: 4 },
    { id: 'craft_combat_armor', type: 'gear', out: 'combat_armor', count: 1, req: { 'titanium': 2, 'leather': 4, 'adhesive': 4, 'cloth': 4 }, lvl: 6 },
    { id: 'craft_deathclaw_gauntlet', type: 'weapon', out: 'deathclaw_gauntlet', count: 1, req: { 'deathclaw_hand': 1, 'leather': 4, 'adhesive': 3, 'screws': 4 }, lvl: 7 },

    // --- WAFFEN-MODS ---
    { id: 'craft_mod_heavy_barrel', type: 'weapon_mod', out: 'mod_heavy_barrel', count: 1, req: { 'junk_metal': 6, 'screws': 4, 'oil': 2 }, lvl: 2 },
    { id: 'craft_mod_serrated_blade', type: 'weapon_mod', out: 'mod_serrated_blade', count: 1, req: { 'junk_metal': 5, 'screws': 3, 'adhesive': 2 }, lvl: 2 },
    { id: 'craft_mod_weighted_grip', type: 'weapon_mod', out: 'mod_weighted_grip', count: 1, req: { 'leather': 3, 'duct_tape': 2, 'screws': 2 }, lvl: 2 },
    { id: 'craft_mod_scope', type: 'weapon_mod', out: 'mod_scope', count: 1, req: { 'circuit': 2, 'screws': 3, 'adhesive': 2 }, lvl: 3 },
    { id: 'craft_mod_ext_mag', type: 'weapon_mod', out: 'mod_ext_mag', count: 1, req: { 'springs': 3, 'gears': 3, 'junk_metal': 4 }, lvl: 4 },
    { id: 'craft_mod_receiver_hardened', type: 'weapon_mod', out: 'mod_receiver_hardened', count: 1, req: { 'titanium': 1, 'gears': 4, 'screws': 5, 'oil': 2 }, lvl: 5 },
    { id: 'craft_mod_overcharge_coil', type: 'weapon_mod', out: 'mod_overcharge_coil', count: 1, req: { 'circuit': 3, 'nuclear_mat': 2, 'springs': 2 }, lvl: 6 },
    { id: 'craft_mod_suppressor', type: 'weapon_mod', out: 'mod_suppressor', count: 1, req: { 'titanium': 1, 'adhesive': 3, 'springs': 3, 'cloth': 2 }, lvl: 5 },
    { id: 'craft_mod_cryo_coil', type: 'weapon_mod', out: 'mod_cryo_coil', count: 1, req: { 'circuit': 3, 'nuclear_mat': 2, 'titanium': 1, 'adhesive': 2 }, lvl: 6 },

    // --- RÜSTUNGS-MODS & TAKTIK-GRANATEN ---
    { id: 'craft_armor_mod_lead', type: 'armor_mod', out: 'armor_mod_lead', count: 1, req: { 'junk_metal': 4, 'adhesive': 1 }, lvl: 1 },
    { id: 'craft_armor_mod_pockets', type: 'armor_mod', out: 'armor_mod_pockets', count: 1, req: { 'leather': 3, 'cloth': 4, 'duct_tape': 2 }, lvl: 1 },
    { id: 'craft_armor_mod_titanium', type: 'armor_mod', out: 'armor_mod_titanium', count: 1, req: { 'titanium': 1, 'screws': 4, 'adhesive': 2 }, lvl: 3 },
    { id: 'craft_armor_mod_servo', type: 'armor_mod', out: 'armor_mod_servo', count: 1, req: { 'circuit': 2, 'springs': 3, 'gears': 3 }, lvl: 4 },
    { id: 'craft_armor_mod_ceramic', type: 'armor_mod', out: 'armor_mod_ceramic', count: 1, req: { 'titanium': 2, 'adhesive': 3, 'plastic': 4 }, lvl: 5 },
    { id: 'craft_armor_mod_exo_pack', type: 'armor_mod', out: 'armor_mod_exo_pack', count: 1, req: { 'titanium': 1, 'springs': 4, 'gears': 3, 'duct_tape': 2 }, lvl: 5 },
    { id: 'craft_frag_grenade', type: 'ammo', out: 'frag_grenade', count: 2, req: { 'junk_metal': 2, 'gunpowder': 2, 'screws': 1 }, lvl: 1 },
    { id: 'craft_flash_grenade', type: 'ammo', out: 'flash_grenade', count: 2, req: { 'junk_metal': 2, 'oil': 1, 'adhesive': 1 }, lvl: 1 },
    { id: 'craft_emp_grenade', type: 'ammo', out: 'emp_grenade', count: 2, req: { 'circuit': 2, 'springs': 1, 'nuclear_mat': 1 }, lvl: 3 },
    
    // --- COOKING ---
    { id: 'cook_roach', type: 'cooking', out: 'cooked_roach', count: 1, req: { 'meat_roach': 1 }, lvl: 1 },
    { id: 'cook_fly', type: 'cooking', out: 'cooked_fly', count: 1, req: { 'meat_fly': 1 }, lvl: 1 },
    { id: 'cook_mole', type: 'cooking', out: 'cooked_mole', count: 1, req: { 'meat_mole': 1 }, lvl: 1 },
    { id: 'cook_lurk', type: 'cooking', out: 'cooked_lurk', count: 1, req: { 'meat_lurk': 1 }, lvl: 2 },
    { id: 'cook_scorp', type: 'cooking', out: 'cooked_scorp', count: 1, req: { 'meat_scorp': 1 }, lvl: 3 },
    { id: 'cook_dog', type: 'cooking', out: 'cooked_dog', count: 1, req: { 'meat_dog': 1 }, lvl: 2 },
    { id: 'cook_yao', type: 'cooking', out: 'cooked_yao', count: 1, req: { 'meat_yao': 1 }, lvl: 4 },
    { id: 'cook_wasteland_stew', type: 'cooking', out: 'wasteland_stew', count: 1, req: { 'meat_mole': 1, 'meat_lurk': 1, 'tin_can': 1 }, lvl: 2 },
    { id: 'cook_rad_antidote_broth', type: 'cooking', out: 'rad_antidote_broth', count: 1, req: { 'meat_fly': 2, 'acid': 1, 'cloth': 1 }, lvl: 2 },
    { id: 'cook_nuka_boost', type: 'cooking', out: 'nuka_boost', count: 1, req: { 'nuka_cola': 1, 'meat_scorp': 1 }, lvl: 3 }
];

if(typeof Game !== 'undefined') Game.recipes = window.GameData.recipes;
