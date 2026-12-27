// [2026-01-17 20:00:00] data_monsters.js - Balanced Low Level Loot (Screws for Backpack)

if(typeof window.GameData === 'undefined') window.GameData = {};

// Bestehende Einträge (z. B. aus data_core.js) erhalten statt komplett zu
// überschreiben (docs/ANALYSE.md, B10).
window.GameData.monsters = Object.assign(window.GameData.monsters || {}, {
    // Lvl 1 - Farmbar für das Rucksack-Gestell
    radRoach: { 
        name: "Rad-Kakerlake", 
        hp: 15, dmg: 3, xp: [10,20], loot: 2, minLvl: 1,
        drops: [ 
            {id:'junk_metal', c: 0.6}, // Häufiger Schrott
            {id:'screws', c: 0.3},     // NEU: Schrauben (30% Chance)
            {id:'meat_roach', c: 0.4} 
        ]
    },
    moleRat: { 
        name: "Maulwurfsratte", 
        hp: 25, dmg: 5, xp: [15,30], loot: 5, minLvl: 1,
        drops: [ 
            {id:'meat_mole', c: 0.5}, 
            {id:'leather', c: 0.3},    // Leder für das nächste Upgrade
            {id:'junk_metal', c: 0.4},
            {id:'screws', c: 0.2}      // NEU: Schrauben (20% Chance)
        ]
    },
    
    // Lvl 2+
    wildDog: { 
        name: "Wilder Hund", 
        hp: 35, dmg: 8, xp: [25,40], loot: 0, minLvl: 2,
        drops: [ 
            {id:'meat_dog', c: 0.6}, 
            {id:'leather', c: 0.5},
            {id:'bone', c: 0.4} // Knochen (falls wir das Item haben/hinzufügen)
        ]
    },
    
    // Humanoid - Droppt Waffen zum Zerlegen (Hauptquelle für Schrauben im Mid-Game)
    raider: { 
        name: "Raider", 
        hp: 60, dmg: 12, xp: [50,80], loot: 15, minLvl: 2,
        drops: [
            {id:'ammo', c: 0.6}, 
            {id:'stimpack', c: 0.2}, 
            {id:'knife', c: 0.2},
            {id:'pipe_pistol', c: 0.3}, // Waffe -> Zerlegen -> Schrauben
            {id:'junk_metal', c: 0.5},
            {id:'cloth', c: 0.3},
            {id:'clipboard', c: 0.35},
            {id:'tin_can', c: 0.35},
            {id:'pistol_10mm', c: 0.12}
        ]
    },

    // Mid/High Level
    bloatfly: {
        name: "Blähfliege", hp: 20, dmg: 15, xp: [20,35], loot: 0, minLvl: 2,
        drops: [ {id:'meat_fly', c: 0.6}, {id:'acid', c: 0.3} ]
    },
    ghoul: {
        name: "Wilder Ghul", hp: 80, dmg: 18, xp: [60,90], loot: 5, minLvl: 3,
        drops: [ {id:'radaway', c: 0.15}, {id:'junk_metal', c: 0.4}, {id:'cloth', c: 0.5}, {id:'tin_can', c: 0.3} ]
    },
    mirelurk: {
        name: "Mirelurk", hp: 95, dmg: 20, xp: [75,115], loot: 8, minLvl: 4,
        drops: [ {id:'meat_lurk', c: 0.8}, {id:'junk_metal', c: 0.4}, {id:'adhesive', c: 0.25}, {id:'tin_can', c: 0.25} ]
    },
    radScorpion: {
        name: "Rad-Skorpion", hp: 120, dmg: 25, xp: [100,150], loot: 0, minLvl: 4,
        drops: [ {id:'meat_scorp', c: 0.8}, {id:'poison_gland', c: 0.5} ]
    },
    yaoGuai: {
        name: "Yao Guai", hp: 180, dmg: 32, xp: [160,240], loot: 15, minLvl: 6,
        drops: [ {id:'meat_yao', c: 0.9}, {id:'hide_yao', c: 0.8}, {id:'bone', c: 0.6} ]
    },
    superMutant: {
        name: "Supermutant", hp: 200, dmg: 30, xp: [150,250], loot: 38, minLvl: 5,
        drops: [ {id:'pipe_rifle', c: 0.4}, {id:'ammo', c: 0.8}, {id:'gunpowder', c: 0.5}, {id:'aluminum', c: 0.35}, {id:'plastic', c: 0.25}, {id:'tin_can', c: 0.25}, {id:'caps', c: 1.0} ]
    },
    deathclaw: {
        name: "Todeskralle", hp: 500, dmg: 80, xp: [500,800], loot: 85, minLvl: 10,
        drops: [ {id:'deathclaw_hand', c: 1.0}, {id:'meat_deathclaw', c: 0.75}, {id:'leather', c: 1.0}, {id:'titanium', c: 0.5}, {id:'ultracite', c: 0.45} ]
    },
    gecko: {
        name: "Feuergecko", hp: 42, dmg: 11, xp: [30,50], loot: 4, minLvl: 2,
        drops: [ {id:'meat_gecko', c: 0.65}, {id:'leather', c: 0.6}, {id:'oil', c: 0.35}, {id:'acid', c: 0.25} ]
    },
    protectron: {
        name: "Protectron", hp: 110, dmg: 18, xp: [90,140], loot: 20, minLvl: 4,
        drops: [ {id:'circuit', c: 0.55}, {id:'gears', c: 0.6}, {id:'screws', c: 0.6}, {id:'copper', c: 0.45}, {id:'aluminum', c: 0.35}, {id:'plastic', c: 0.4}, {id:'ammo_cell', c: 0.45} ]
    },
    cazador: {
        name: "Cazador", hp: 78, dmg: 28, xp: [95,145], loot: 5, minLvl: 5,
        drops: [ {id:'meat_cazador', c: 0.7}, {id:'poison_gland', c: 0.65}, {id:'acid', c: 0.4} ]
    },
    nightstalker: {
        name: "Nachtpirscher", hp: 135, dmg: 28, xp: [140,210], loot: 8, minLvl: 6,
        drops: [ {id:'meat_nightstalker', c: 0.7}, {id:'hide_yao', c: 0.5}, {id:'leather', c: 0.7}, {id:'poison_gland', c: 0.4} ]
    },
    gulper: {
        name: "Schlinger", hp: 160, dmg: 26, xp: [145,210], loot: 12, minLvl: 6,
        drops: [ {id:'meat_gulper', c: 0.75}, {id:'acid', c: 0.55}, {id:'adhesive', c: 0.45}, {id:'tin_can', c: 0.35} ]
    },
    centaur: {
        name: "Zentaur", hp: 175, dmg: 32, xp: [170,250], loot: 25, minLvl: 7,
        drops: [ {id:'nuclear_mat', c: 0.45}, {id:'acid', c: 0.5}, {id:'radaway', c: 0.25} ]
    },
    gunner: {
        name: "Ödland-Söldner", hp: 165, dmg: 34, xp: [180,260], loot: 50, minLvl: 7,
        drops: [ {id:'ammo_308', c: 0.7}, {id:'ammo_10mm', c: 0.6}, {id:'pistol_10mm', c: 0.2}, {id:'springs', c: 0.45}, {id:'ballistic_fiber', c: 0.35}, {id:'ceramic', c: 0.35}, {id:'plastic', c: 0.3}, {id:'gunpowder', c: 0.45}, {id:'clipboard', c: 0.3} ]
    },
    sentryBot: {
        name: "Wachbot", hp: 340, dmg: 52, xp: [360,520], loot: 65, minLvl: 9,
        drops: [ {id:'fusion_core', c: 0.45}, {id:'circuit', c: 0.8}, {id:'gold_circuit', c: 0.4}, {id:'copper', c: 0.5}, {id:'titanium', c: 0.55}, {id:'plastic', c: 0.45}, {id:'ammo_micro', c: 0.65}, {id:'ammo_cell', c: 0.5} ]
    },
    rustMutant: {
        name: "Rost-Mutant", hp: 155, dmg: 27, xp: [145,215], loot: 22, minLvl: 5,
        drops: [ {id:'junk_metal', c: 0.75}, {id:'screws', c: 0.45}, {id:'acid', c: 0.45}, {id:'copper', c: 0.35}, {id:'circuit', c: 0.3}, {id:'nuclear_mat', c: 0.22} ]
    },
    // --- NETZWERK DER VAULTS (EXPANSION-GEGNER) ---
    sporeCarrier: {
        name: "Sporen-Träger", hp: 88, dmg: 18, xp: [85,130], loot: 12, minLvl: 3,
        drops: [ {id:'bio_filter', c: 0.35}, {id:'adhesive', c: 0.55}, {id:'acid', c: 0.4}, {id:'spore_grenade', c: 0.22} ]
    },
    sporeBrute: {
        name: "Pilz-Koloss", hp: 170, dmg: 28, xp: [180,260], loot: 35, minLvl: 4,
        drops: [ {id:'bio_filter', c: 0.5}, {id:'nuclear_mat', c: 0.4}, {id:'spore_grenade', c: 0.3}, {id:'legendary_part', c: 0.15} ]
    },
    chronoDrone: {
        name: "Phasen-Drohne 2077", hp: 130, dmg: 25, xp: [155,220], loot: 32, minLvl: 5,
        drops: [ {id:'circuit', c: 0.75}, {id:'gold_circuit', c: 0.3}, {id:'ammo_cell', c: 0.65}, {id:'chrono_cell', c: 0.3} ]
    },
    phaseGhoul: {
        name: "Riss-Ghul", hp: 145, dmg: 27, xp: [150,215], loot: 20, minLvl: 5,
        drops: [ {id:'radaway', c: 0.35}, {id:'nuclear_mat', c: 0.35}, {id:'chrono_cell', c: 0.28}, {id:'cloth', c: 0.5} ]
    },
    vaultGuard: {
        name: "Vault-51 Sicherheitswache", hp: 160, dmg: 30, xp: [185,260], loot: 45, minLvl: 7,
        drops: [ {id:'ammo_10mm', c: 0.75}, {id:'stimpack', c: 0.4}, {id:'stealth_boy', c: 0.2}, {id:'ballistic_fiber', c: 0.35} ]
    },
    primeAutomaton: {
        name: "Prime-Vollstrecker", hp: 260, dmg: 42, xp: [280,410], loot: 60, minLvl: 8,
        drops: [ {id:'fusion_core', c: 0.45}, {id:'titanium', c: 0.5}, {id:'ammo_micro', c: 0.65}, {id:'gold_circuit', c: 0.45} ]
    }
});

if(typeof Game !== 'undefined') Game.monsters = window.GameData.monsters;
