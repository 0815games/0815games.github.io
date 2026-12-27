// [2026-01-28 12:00:00] data_core.js - Wiki Automation & Quest Fixes

window.GameData = window.GameData || {};

// --- WELT-ORTE, STÄDTE & RUF-RÄNGE (Single Source of Truth für Spiel & Admin) ---
window.GameData.worldPois = {
    vault:     { label: 'Vault 101' },
    city:      { label: 'Rusty Springs' },
    oasis:     { label: 'Oase Neu-Arroyo' },
    citadel:   { label: 'Stahl-Zitadelle' },
    ghostTown: { label: 'Geisterstadt' }
};

window.GameData.cities = [
    { id: 'rusty_springs', name: 'Rusty Springs', poiKey: 'city' },
    { id: 'new_arroyo',    name: 'Oase Neu-Arroyo', poiKey: 'oasis' },
    { id: 'steel_citadel', name: 'Stahl-Zitadelle', poiKey: 'citadel' }
];

window.GameData.reputationRanks = [
    { min: 100, label: 'EHRENBÜRGER', color: 'text-yellow-300', shopFactor: 0.75, serviceFactor: 0.5, freeTravel: true },
    { min: 60,  label: 'VERBÜNDETER', color: 'text-cyan-300',   shopFactor: 0.82, serviceFactor: 0.5, freeTravel: true },
    { min: 25,  label: 'BEKANNTER',   color: 'text-[#39ff14]',  shopFactor: 0.90, serviceFactor: 0.8, freeTravel: false },
    { min: 0,   label: 'FREMDER',     color: 'text-green-500',  shopFactor: 1.00, serviceFactor: 1.0, freeTravel: false }
];

window.GameData.companions = {
    rex: {
        id: 'rex',
        name: 'Rex (Ödland-Hund)',
        icon: '🐕',
        role: 'Fährtenleser & Kampfhund',
        slotsBonus: 4,
        radWarnRadius: 4,
        hitBonus: 0,
        critBonus: 0,
        minDmg: 6,
        maxDmg: 12,
        crippleChance: 0.30,
        questId: 'q_companion_dog',
        masteryQuestId: 'q_loyalty_rex',
        stage3Perk: 'Spürnase (+20% Chance auf Bonus-Beute nach Kampf)',
        masteryPerk: 'Meister-Instinkt (+10% Bonus-Beute & +4% Krit)',
        desc: '+4 Inventar-Slots, warnt früh vor RAD-Wolken (4 Felder), 6–12 Biss-Folgeangriff (30% Verkrüppeln).'
    },
    ede: {
        id: 'ede',
        name: 'ED-E (Augenbot)',
        icon: '🛸',
        role: 'Sensor-Drohne',
        slotsBonus: 4,
        radWarnRadius: 6,
        hitBonus: 6,
        critBonus: 0,
        minDmg: 8,
        maxDmg: 15,
        crippleChance: 0,
        questId: 'q_companion_ed',
        masteryQuestId: 'q_loyalty_ede',
        stage3Perk: 'RobCo-Override (+1 Rateversuch beim Terminal-Hacking)',
        masteryPerk: 'Energiefeld (+15 RAD-Resistenz & +10% Energiewaffen-DMG)',
        desc: '+4 Inventar-Slots, Weitbereichs-RAD-Warnung (6 Felder), +6% V.A.T.S.-Treffer, 8–15 Laser-Folgeangriff.'
    },
    boone: {
        id: 'boone',
        name: 'Boone (Scharfschütze)',
        icon: '🎯',
        role: 'Veteran-Schütze',
        slotsBonus: 3,
        radWarnRadius: 4,
        hitBonus: 3,
        critBonus: 5,
        minDmg: 12,
        maxDmg: 22,
        crippleChance: 0,
        critFollowChance: 0.25,
        questId: 'q_companion_boone',
        masteryQuestId: 'q_loyalty_boone',
        stage3Perk: 'Scharfschützen-Auge (+8% V.A.T.S.-Kopftrefferchance)',
        masteryPerk: 'Veteran-Auge (+8% Krit-Chance & +15% Kopftreffer-DMG)',
        desc: '+3 Inventar-Slots, RAD-Warnung, +5% Spieler-Krit, 12–22 Gewehr-Folgeangriff (25% Krit).'
    }
};

// --- PERKS ---
window.GameData.perks = [
    { id: 'toughness', name: 'Zähigkeit', cat: 'survival', desc: '+10 Max HP pro Stufe.', icon: '🛡️', max: 5 },
    { id: 'medic', name: 'Sanitäter', cat: 'survival', desc: '+20% Heilung durch Stimpacks pro Stufe.', icon: '💉', max: 5 },
    { id: 'rad_resistant', name: 'Rad-Resistenz', cat: 'survival', desc: '-10% Strahlungsaufnahme pro Stufe.', icon: '☢️', max: 5 },
    { id: 'strong_back', name: 'Starker Rücken', cat: 'survival', desc: '+5 Inventar-Slots pro Stufe.', icon: '🎒', max: 5 },
    { id: 'iron_belly', name: 'Eiserner Magen', cat: 'survival', desc: '-20% Strahlung durch rohe Nahrung, Getränke & Wasserstellen pro Stufe.', icon: '🥣', max: 3 },
    { id: 'fortune_finder', name: 'Schatzsucher', cat: 'craft', desc: '+10% mehr Kronkorken finden pro Stufe.', icon: '💰', max: 5 },
    { id: 'scrapper', name: 'Wiederverwerter', cat: 'craft', desc: 'Höhere Chance auf seltene Teile beim Zerlegen.', icon: '⚙️', max: 3 },
    { id: 'swift_learner', name: 'Heller Kopf', cat: 'survival', desc: '+5% Erfahrungspunkte (XP) pro Stufe.', icon: '🧠', max: 5 },
    { id: 'mysterious_stranger', name: 'Mysteriöser Fremder', cat: 'combat', desc: '+2% Krit-Chance im V.A.T.S. pro Stufe.', icon: '🕵️', max: 5 },
    { id: 'gunslinger', name: 'Revolverheld', cat: 'combat', desc: '+10% Schaden mit Schusswaffen pro Stufe.', icon: '🔫', max: 5 },
    { id: 'slugger', name: 'Schläger', cat: 'combat', desc: '+10% Schaden im Nahkampf pro Stufe.', icon: '🏏', max: 5 },
    { id: 'sniper', name: 'Präzisionsschütze', cat: 'combat', desc: '+10% Kopfschuss-Schaden & +4% Kopfschuss-Trefferchance im V.A.T.S. pro Stufe.', icon: '🎯', max: 3 },
    { id: 'master_crafter', name: 'Meister-Tüftler', cat: 'craft', desc: '+1 Bonus-Ausbeute beim Munitions-, Chem- & Koch-Craften sowie +1 Schrott (und ab Stufe 2 +1 Schraube) beim Zerlegen pro Stufe.', icon: '🔧', max: 3 },
    { id: 'master_chef', name: 'Ödland-Sternekoch', cat: 'craft', desc: '-4% Verschmor-Risiko beim Kochen & +20% Heilung durch gekochte Gerichte pro Stufe.', icon: '🍳', max: 3 },
    { id: 'demolition_expert', name: 'Sprengmeister', cat: 'combat', desc: '+25% Granatenschaden (Splitter, EMP, Blend) pro Stufe im V.A.T.S.', icon: '💣', max: 3 },
    { id: 'night_stalker', name: 'Nachtpirscher', cat: 'combat', desc: '+10% V.A.T.S.-Schaden & +4% Krit-Chance bei Nacht (20:00–06:00) pro Stufe.', icon: '🌙', max: 3 },
    { id: 'caravan_favorite', name: 'Karawanen-Liebling', cat: 'craft', desc: '-5% Einkaufspreise & +10% Verkaufspreise bei Händlern pro Stufe.', icon: '🐪', max: 3 }
];

// --- QUESTS ---
window.GameData.questDefs = [
    // HAUPT-MISSIONEN: AKT 1 (Überleben & Aufbruch)
    { 
        id: "q_start", title: "Überleben 101", desc: "Das Ödland ist unerbittlich. Besiege 3 Rad-Kakerlaken in der Nähe von Vault 101.", 
        type: "kill", target: "radRoach", amount: 3, minLvl: 1, reward: { xp: 50, caps: 25 } 
    },
    { 
        id: "q_explore", title: "Licht am Horizont", desc: "Dein Pip-Boy empfängt ein Handelssignal aus 'Rusty Springs'. Folge der Peilung und betritt die Stadt für Waffen, Handel & Werkbank.", 
        type: "visit", target: "city", navTarget: "city", amount: 1, preReq: "q_start", minLvl: 1, reward: { xp: 150, caps: 50, items: [{id:'stimpack', c:2}] } 
    },
    { 
        id: "q_backpack", title: "Der Packesel", desc: "Sammle Material (5× Schrottmetall, 2× Schrauben) und baue ein Rucksack-Gestell an der Werkbank in Rusty Springs.", 
        type: "collect", target: "backpack_frame", navTarget: "city", amount: 1, preReq: "q_explore", minLvl: 1, reward: { xp: 100, items: [{id:'leather', c:4}] }
    },
    {
        id: "q_visit_arroyo", title: "Die grüne Oase", desc: "Karawanen berichten von 'Oase Neu-Arroyo' – einer blühenden Hydroponik-Siedlung im Ödland. Entdecke und betritt die Oase.",
        type: "visit", target: "new_arroyo", navTarget: "oasis", amount: 1, preReq: "q_explore", minLvl: 2, reward: { xp: 240, caps: 120, items: [{id:'stimpack', c:2}, {id:'radaway', c:1}] }
    },
    {
        id: "q_visit_citadel", title: "Bastion aus Stahl", desc: "Hoch im Sektor-Netz liegt die schwer befestigte 'Stahl-Zitadelle' voller Technik und Waffenmeister. Finde und betritt die Zitadelle.",
        type: "visit", target: "steel_citadel", navTarget: "citadel", amount: 1, preReq: "q_explore", minLvl: 4, reward: { xp: 380, caps: 200, items: [{id:'mod_receiver_hardened', c:1}, {id:'ammo_cell', c:15}] }
    },
    // AKT 2 (Der Funkmast)
    {
        id: "q_radio_silence", title: "Funkstille", desc: "Beschaffe Schrott und Schrauben, um den Frequenz-Chip für den Funkmast in Rusty Springs zu bauen.",
        type: "collect_multi", reqItems: { junk_metal: 5, screws: 3 }, navTarget: "city", preReq: "q_explore", minLvl: 3, reward: { xp: 250, caps: 100, items: [{id:'radio_part', c:1}] }
    },
    {
        id: "q_ghost_machine", title: "Geist in der Maschine", desc: "Der Funkmast empfängt Störsignale aus den Tunneln von Maulwurfsratten. Beseitige die Plage.",
        type: "kill", target: "moleRat", amount: 8, preReq: "q_radio_silence", minLvl: 4, reward: { xp: 400, caps: 150, items: [{id:'fusion_core', c:1}] }
    },
    // AKT 3 (Tiefen & Nebel)
    {
        id: "q_dungeon_dive", title: "In die Tiefe", desc: "Suche einen Supermarkt, eine Höhle, ein Lager, einen Funkturm oder Militärbunker, kämpfe dich bis Ebene 3 vor und plündere die Boss-Truhe.",
        type: "dungeon_clear", target: "any", amount: 1, preReq: "q_ghost_machine", minLvl: 5, reward: { xp: 500, caps: 250, items: [{id:'super_stimpack', c:2}] }
    },
    {
        id: "q_ghost_signal", title: "Stimmen aus dem Nebel", desc: "Dein Frequenz-Chip fängt ein verzerrtes Notsignal aus der Geisterstadt auf. Folge dem Kompass und betritt das Zentrum der Geisterstadt.",
        type: "visit", target: "ghostTown", navTarget: "ghostTown", amount: 1, preReq: "q_dungeon_dive", minLvl: 6, reward: { xp: 650, caps: 300, items: [{id:'radaway', c:1}, {id:'stealth_boy', c:1}] }
    },
    // AKT 4 (Finale)
    {
        id: "q_apex_predator", title: "Der Schrecken des Ödlands", desc: "Eine Todeskralle streift durch die Ruinenstädte und tiefen Dungeons (Ebene 3). Erlege die Bestie und beweise dich als Ödland-Legende.",
        type: "kill", target: "deathclaw", amount: 1, preReq: "q_ghost_signal", minLvl: 8, reward: { xp: 1200, caps: 600, items: [{id:'nuka_quantum', c:1}, {id:'legendary_part', c:1}] }
    },
    // AKT 5 (Große Story-Kampagne & Overlord-Bunker)
    {
        id: "q_story_vault_archive", title: "Akte Vault 101", desc: "Die Signale aus der Geisterstadt verweisen auf ein geheimes EVAK-Protokoll in Vault 101. Kehre zu Vault 101 (V) zurück und öffne das Aufseher-Archiv.",
        type: "story_step", target: "vault_archive", navTarget: "vault", amount: 1, preReq: "q_ghost_signal", minLvl: 7, isMainStory: true,
        reward: { xp: 500, caps: 250, items: [{id:'stimpack', c:1}, {id:'radaway', c:1}] }
    },
    {
        id: "q_story_tri_city_accord", title: "Pakt der Drei Städte", desc: "Verknüpfe die Signale aller drei Siedlungen (Rusty Springs, Oase Neu-Arroyo, Stahl-Zitadelle) mit dem Stimmen-Terminal der Geisterstadt, um den Overlord-Bunker zu entschlüsseln.",
        type: "multi_trial", preReq: "q_story_vault_archive", minLvl: 8, isMainStory: true,
        steps: [
            { id: "accord_rusty", label: "Rusty Springs (C) betreten & Code bestätigt", type: "city_visited", target: "rusty_springs", max: 1 },
            { id: "accord_arroyo", label: "Oase Neu-Arroyo (O) betreten & Schlüssel bestätigt", type: "city_visited", target: "new_arroyo", max: 1 },
            { id: "accord_citadel", label: "Stahl-Zitadelle (Z) betreten & Vektor bestätigt", type: "city_visited", target: "steel_citadel", max: 1 },
            { id: "accord_ghost", label: "Geisterstadt-Stimmen-Terminal gehackt", type: "ghost_action", target: "terminal", max: 1 }
        ],
        reward: { xp: 900, caps: 500, items: [{id:'super_stimpack', c:2}, {id:'fusion_core', c:1}] }
    },
    {
        id: "q_overlord_breach", title: "Finale: Der Overlord-Bunker", desc: "Dringe über Sektor [Q] in den 3-stufigen Overlord-Bunker vor, bezwinge Wächter KRONOS auf Ebene 3 und bestimme an der Zentralkonsole das Schicksal des Ödlands.",
        type: "overlord_clear", target: "overlord", navTarget: "overlord", amount: 1, preReq: "q_story_tri_city_accord", minLvl: 9, isMainStory: true,
        reward: { xp: 2500, caps: 1500, items: [{id:'legendary_part', c:2}, {id:'nuka_quantum', c:2}], uniqueItem: "unique_overlord_gauss" }
    },
    // NEBENQUESTS
    {
        id: "q_camp_builder", title: "Dach über dem Kopf", desc: "Schlage dein Zelt-Lager im freien Ödland auf, um unterwegs zu kochen, Items einzulagern und dich auszuruhen.",
        type: "camp", target: "deploy", amount: 1, minLvl: 1, reward: { xp: 100, caps: 75, items: [{id:'cooked_roach', c:2}] }
    },
    { 
        id: "q_hunter_bloat", title: "Kammerjäger", desc: "Blähfliegen sind eine Plage im Ödland und Sumpf. Töte 5 Stück.", 
        type: "kill", target: "bloatfly", amount: 5, minLvl: 2, reward: { xp: 150, caps: 75 } 
    },
    { 
        id: "q_collector_rare", title: "Seltene Funde", desc: "Ein Sammler sucht 3x Klemmbretter für seine Sammlung. Raider und alte Truhen tragen welche bei sich.", 
        type: "collect", target: "clipboard", amount: 3, minLvl: 2, reward: { xp: 120, caps: 200 } 
    },
    {
        id: "q_chef_wasteland", title: "Ödland-Gourmet", desc: "Brate 3 Mahlzeiten am Lagerfeuer deines Zelts, um Strahlung beim Essen zu sparen.",
        type: "cook", target: "any", amount: 3, minLvl: 2, reward: { xp: 160, caps: 100, items: [{id:'radaway', c:1}] }
    },
    {
        id: "q_raider_bounty", title: "Kopfgeld: Raider", desc: "Raider überfallen Händlerkarawanen. Schalte 5 Raider aus.",
        type: "kill", target: "raider", amount: 5, minLvl: 3, reward: { xp: 250, caps: 200, items: [{id:'ammo_10mm', c:10}] }
    },
    {
        id: "q_locksmith", title: "Schatzsucher", desc: "Knacke oder hacke 3 verschlossene Truhen im Ödland oder in Dungeons.",
        type: "minigame", target: "chest", amount: 3, minLvl: 3, reward: { xp: 300, caps: 220, items: [{id:'lockpick', c:3}] }
    },
    {
        id: "q_swamp_cleanup", title: "Sumpf-Plage", desc: "Gepanzerte Mirelurks vermehren sich in den Todes-Sümpfen und im Dschungel. Erlege 4 Stück.",
        type: "kill", target: "mirelurk", amount: 4, minLvl: 4, reward: { xp: 350, caps: 250, items: [{id:'cooked_lurk', c:2}] }
    },
    {
        id: "q_scorpion_venom", title: "Giftige Beute", desc: "Rad-Skorpione lauern in der Wüste und in Höhlen. Besiege 4 Stück.",
        type: "kill", target: "radScorpion", amount: 4, minLvl: 5, reward: { xp: 450, caps: 320, items: [{id:'stimpack', c:2}] }
    },
    {
        id: "q_mutant_threat", title: "Grüne Flut", desc: "Schwer bewaffnete Supermutanten halten Stadt-Ruinen und Militärbunker besetzt. Besiege 4 Stück.",
        type: "kill", target: "superMutant", amount: 4, minLvl: 6, reward: { xp: 600, caps: 450, items: [{id:'super_stimpack', c:1}] }
    },
    {
        id: "q_bear_hunt", title: "König der Berge", desc: "Gefährliche Yao Guai streifen durch Wälder und das Felsengebirge. Erlege 2 Stück.",
        type: "kill", target: "yaoGuai", amount: 2, minLvl: 7, reward: { xp: 650, caps: 500, items: [{id:'cooked_yao', c:2}] }
    },
    {
        id: "q_supermart_raid", title: "Super-Duper-Plünderer", desc: "Durchsuche einen verfallenen Supermarkt (S), stelle dich den Gegnern in den Regalgängen, erreiche Ebene 3 und öffne die Tresor-Truhe.",
        type: "dungeon_clear", target: "market", amount: 1, minLvl: 2, reward: { xp: 320, caps: 180, items: [{id:'stimpack', c:2}, {id:'ammo_10mm', c:15}] }
    },
    {
        id: "q_cave_crawler", title: "Schrecken der Tiefe", desc: "Erforsche die dunklen Felstunnel einer Höhle (H), wehre Skorpione und Mirelurks ab und plündere die Boss-Truhe auf Ebene 3.",
        type: "dungeon_clear", target: "cave", amount: 1, minLvl: 4, reward: { xp: 420, caps: 260, items: [{id:'radaway', c:2}] }
    },
    {
        id: "q_tower_labyrinth", title: "Signal im Labyrinth", desc: "Dringe in das dunkle Wartungs-Labyrinth eines Funkturms (K) ein, finde den Weg durch die Gänge bis Ebene 3 und berge die Boss-Truhe.",
        type: "dungeon_clear", target: "tower", amount: 1, minLvl: 4, reward: { xp: 480, caps: 300, items: [{id:'stealth_boy', c:1}, {id:'fusion_core', c:1}] }
    },
    {
        id: "q_bunker_breach", title: "Sturm auf den Militärbunker", desc: "Infiltriere einen schwer bewachten Militärbunker (A), schalte die Wachposten aus und räume auf Ebene 3 die Waffenkammer.",
        type: "dungeon_clear", target: "military", amount: 1, minLvl: 6, reward: { xp: 700, caps: 420, items: [{id:'super_stimpack', c:2}, {id:'titanium', c:2}] }
    },
    {
        id: "q_weapon_mod", title: "Meisterbüchsenmacher", desc: "Rüste eine deiner Waffen an der Werkbank in Rusty Springs (Tab MODDEN) mit einem Waffen-Mod auf.",
        type: "weapon_mod", target: "any", navTarget: "city", amount: 1, minLvl: 2, reward: { xp: 220, caps: 150, items: [{id:'screws', c:4}, {id:'mod_weighted_grip', c:1}] }
    },
    {
        id: "q_caravan_deal", title: "Geschäfte auf der Straße", desc: "Triff einen fahrenden Karawanen-Händler (N) im Ödland und handle mit ihm oder nutze seine Karawanen-Dienste.",
        type: "caravan", target: "any", amount: 1, minLvl: 2, reward: { xp: 180, caps: 140, items: [{id:'stimpack', c:1}, {id:'lockpick', c:2}] }
    },
    {
        id: "q_protectron_scrap", title: "Altmetall unter Strom", desc: "Schalte 4 Protectrons in Supermärkten, Funktürmen oder Militärbunkern aus.",
        type: "kill", target: "protectron", amount: 4, minLvl: 4, reward: { xp: 380, caps: 240, items: [{id:'circuit', c:3}, {id:'mod_scope', c:1}] }
    },
    {
        id: "q_cazador_sting", title: "Stich ins Wespennest", desc: "Erlege 4 giftige Cazadore in Wüste, Dschungel oder Sumpf.",
        type: "kill", target: "cazador", amount: 4, minLvl: 5, reward: { xp: 450, caps: 260, items: [{id:'radaway', c:2}, {id:'super_stimpack', c:1}] }
    },
    // ANFÄNGER-, TUTORIAL-, MODDING- & BOSS-QUESTKETTE
    {
        id: "q_first_aid", title: "Erste Jagd", desc: "Besorge 2× Kakerlakenfleisch (von Rad-Kakerlaken) für deine ersten Vorräte im Ödland.",
        type: "collect", target: "meat_roach", amount: 2, minLvl: 1, reward: { xp: 40, caps: 25, items: [{id:'stimpack', c:1}, {id:'ammo_10mm', c:10}] }
    },
    {
        id: "q_tutorial_gear", title: "Überlebenstraining: Feuer & Zelt", desc: "Schlage deinen Zelt-Bausatz im freien Ödland auf (Zelt-Symbol auf der Karte) und brate 1 Mahlzeit am Lagerfeuer.",
        type: "cook", target: "any", preReq: "q_first_aid", amount: 1, minLvl: 1, reward: { xp: 70, caps: 40, items: [{id:'screws', c:2}, {id:'adhesive', c:1}] }
    },
    {
        id: "q_mod_craft", title: "Präzisionsoptik", desc: "Baue an der Werkbank ein Zielfernrohr oder erhandle eines bei einer fahrenden Karawane (N).",
        type: "collect", target: "mod_scope", navTarget: "city", preReq: "q_weapon_mod", amount: 1, minLvl: 2, reward: { xp: 260, caps: 180, items: [{id:'mod_ext_mag', c:1}] }
    },
    {
        id: "q_mod_master", title: "Voll ausgestattetes Arsenal", desc: "Rüste eine Waffe gleichzeitig mit mindestens 2 Mods aus, um die Mod-Synergie freizuschalten.",
        type: "weapon_mod_multi", target: "2", navTarget: "city", preReq: "q_mod_craft", amount: 1, minLvl: 4, reward: { xp: 420, caps: 300, items: [{id:'mod_receiver_hardened', c:1}] }
    },
    {
        id: "q_boss_hunter", title: "Wächter der Tiefe", desc: "Stelle dich auf Ebene 3 eines beliebigen Dungeons dem benannten Endboss und besiege ihn vor dem Öffnen der Tresor-Truhe.",
        type: "dungeon_boss", target: "any", preReq: "q_dungeon_dive", amount: 1, minLvl: 5, reward: { xp: 750, caps: 450, items: [{id:'legendary_part', c:1}, {id:'super_stimpack', c:1}] }
    },
    // ÖDLAND-BEGLEITER (Rekrutierung über Quests)
    {
        id: "q_companion_dog", title: "Ein treuer Streuner", desc: "Ein verletzter Ödland-Hund streift bei Rusty Springs umher. Besorge 2× Hundefleisch (oder zeige dich gegen Wilde Hunde) und gewinne 'Rex' als Begleiter.",
        type: "kill", target: "wildDog", amount: 3, minLvl: 2, unlockCompanion: "rex", reward: { xp: 180, caps: 100, items: [{id:'stimpack', c:1}] }
    },
    {
        id: "q_companion_ed", title: "Blechkumpel ED-E", desc: "Aktiviere eine abgestürzte Augenbot-Drohne mit 2× Schaltkreis und 1× Fusionskern, um 'ED-E' als Späher zu rekrutieren.",
        type: "collect_multi", reqItems: { circuit: 2, fusion_core: 1 }, preReq: "q_companion_dog", minLvl: 4, unlockCompanion: "ede", reward: { xp: 340, caps: 180, items: [{id:'ammo_cell', c:10}] }
    },
    {
        id: "q_companion_boone", title: "Der stille Schütze", desc: "Bezwinge die Raider-Plage (6 Raider), damit sich dir der Ex-Scharfschütze 'Boone' im Kampf anschließt.",
        type: "kill", target: "raider", amount: 6, preReq: "q_companion_dog", minLvl: 5, unlockCompanion: "boone", reward: { xp: 460, caps: 260, items: [{id:'ammo_308', c:15}] }
    },
    // GEISTERSTADT (Mutanten, Relais & Boss)
    {
        id: "q_ghost_ghouls", title: "Schatten im Nebel", desc: "Leuchtende Nebel-Ghule streifen durch die Ruinen der Geisterstadt (G). Besiege 4 Ghule.",
        type: "kill", target: "ghoul", navTarget: "ghostTown", amount: 4, minLvl: 5, reward: { xp: 450, caps: 240, items: [{id:'radaway', c:2}] }
    },
    {
        id: "q_ghost_mutants", title: "Mutanten der Ruinen", desc: "Verstrahlte Geister-Zentauren bewachen die Kreuzungen der Geisterstadt. Besiege 3 Zentauren.",
        type: "kill", target: "centaur", navTarget: "ghostTown", preReq: "q_ghost_ghouls", amount: 3, minLvl: 6, reward: { xp: 620, caps: 350, items: [{id:'super_stimpack', c:1}, {id:'nuclear_mat', c:2}] }
    },
    {
        id: "q_ghost_beacon", title: "Relais im Sperrgebiet", desc: "Betritt das Zentrum der Geisterstadt (G) und hacke das Stimmen-Terminal, um die alten Notsignale zu entschlüsseln.",
        type: "ghost_action", target: "terminal", navTarget: "ghostTown", amount: 1, minLvl: 5, reward: { xp: 480, caps: 260, items: [{id:'stealth_boy', c:1}, {id:'circuit', c:2}] }
    },
    {
        id: "q_ghost_overseer", title: "Der Leuchtende Aufseher", desc: "Stelle dich am Reaktor-Herz der Geisterstadt (G) dem Leuchtenden Aufseher und versiegele den verstrahlten Kern.",
        type: "ghost_action", target: "boss", navTarget: "ghostTown", preReq: "q_ghost_beacon", amount: 1, minLvl: 6, reward: { xp: 900, caps: 500, items: [{id:'fusion_core', c:1}, {id:'legendary_part', c:1}] }
    },
    // ENDGAME: LEGENDÄRE VEREDELUNG, BEGLEITER-MEISTERQUESTS & APEX-WELTBOSSE
    {
        id: "q_legendary_forge", title: "Meisterschmied des Ödlands", desc: "Nutze an der Werkbank im Tab MODDEN 1× Legendäres Modul, um eine Waffe oder Rüstung dauerhaft zu veredeln.",
        type: "legendary_forge", target: "any", navTarget: "city", amount: 1, minLvl: 5, reward: { xp: 450, caps: 250, items: [{id:'super_stimpack', c:1}] }
    },
    {
        id: "q_bond_rex", title: "Rex: Verlorenes Rudel", desc: "Erlege 3 Wilde Hunde mit Rex an deiner Seite, um sein Vertrauen und ein Kampfmesser-Geschirr zu gewinnen.",
        type: "kill_with_companion", companionId: "rex", target: "wildDog", preReq: "q_companion_dog", amount: 3, minLvl: 3, bondCompanion: "rex", reward: { xp: 160, caps: 100, items: [{id:'knife', c:1}] }
    },
    {
        id: "q_bond_ede", title: "ED-E: Alte Frequenzen", desc: "Zerstöre 2 Protectrons mit ED-E als Begleiter, um sein altes Schutz-Modul auszulesen.",
        type: "kill_with_companion", companionId: "ede", target: "protectron", preReq: "q_companion_ed", amount: 2, minLvl: 5, bondCompanion: "ede", reward: { xp: 220, caps: 140, items: [{id:'laser_pistol', c:1}] }
    },
    {
        id: "q_bond_boone", title: "Boone: Schattenspuren", desc: "Schalte 4 Raider mit Boone aus, um eine präzise Jagdausrüstung aus seinem Versteck zu bergen.",
        type: "kill_with_companion", companionId: "boone", target: "raider", preReq: "q_companion_boone", amount: 4, minLvl: 6, bondCompanion: "boone", reward: { xp: 260, caps: 180, items: [{id:'hunting_rifle', c:1}] }
    },
    {
        id: "q_loyalty_rex", title: "Rex: Blutspur der Alphabestien", desc: "Erlege 2 Yao Guai mit Rex als aktivem Begleiter, um seinen Meister-Instinkt zu wecken.",
        type: "kill_with_companion", companionId: "rex", target: "yaoGuai", preReq: "q_companion_dog", amount: 2, minLvl: 6, masteryCompanion: "rex", reward: { xp: 500, caps: 300, items: [{id:'legendary_part', c:1}] }
    },
    {
        id: "q_loyalty_ede", title: "ED-E: Frequenzen der alten Welt", desc: "Knacke oder hacke 3 Truhen bzw. Terminals mit ED-E als aktivem Begleiter, um sein Energiefeld zu kalibrieren.",
        type: "minigame_with_companion", companionId: "ede", target: "chest", preReq: "q_companion_ed", amount: 3, minLvl: 6, masteryCompanion: "ede", reward: { xp: 550, caps: 320, items: [{id:'fusion_core', c:1}] }
    },
    {
        id: "q_loyalty_boone", title: "Boone: Letzte Rechnung", desc: "Besiege 3 Supermutanten mit Boone als aktivem Begleiter, um sein Veteran-Auge freizuschalten.",
        type: "kill_with_companion", companionId: "boone", target: "superMutant", preReq: "q_companion_boone", amount: 3, minLvl: 7, masteryCompanion: "boone", reward: { xp: 650, caps: 400, items: [{id:'super_stimpack', c:1}, {id:'ammo_308', c:20}] }
    },
    {
        id: "q_wasteland_legend", title: "Ödland-Legende", desc: "Besiege 3 legendäre Apex-Monarchen (über das Schwarze Brett oder die Stahl-Zitadelle ab Lvl 8 aufspürbar).",
        type: "apex_kill", target: "any", navTarget: "citadel", preReq: "q_apex_predator", amount: 3, minLvl: 9, reward: { xp: 1800, caps: 1000, items: [{id:'legendary_part', c:2}, {id:'nuka_quantum', c:1}] }
    },
    // SPEZIAL-AUFTRÄGE FÜR BENANNTE UNIKATE (ANSPRUCHSVOLLE MEHRSTUFIGE PRÜFUNGEN)
    {
        id: "q_unique_rusty_carbine",
        title: "Prüfung der Staubläufer ★",
        desc: "Die Waffenschmiede von Rusty Springs verleihen den Staubläufer-Karabiner nur an bewährte Schützen: Schalte 8 Raider aus, räume ein komplettes Raider-Lager (R) bis Ebene 3 und bringe Ballistik-Faser sowie Gold-Schaltkreise.",
        type: "multi_trial",
        isSpecialUnique: true,
        navTarget: "city",
        preReq: "q_explore",
        minLvl: 6,
        steps: [
            { id: "raider_kills", label: "Raider besiegen", type: "kill", target: "raider", max: 8 },
            { id: "raider_camp", label: "Raider-Lager (R) Ebene 3 räumen", type: "dungeon_clear", target: "raider", max: 1 },
            { id: "mat_fiber", label: "Ballistik-Faser im Inventar", type: "collect", target: "ballistic_fiber", max: 2 },
            { id: "mat_gold", label: "Gold-Schaltkreise im Inventar", type: "collect", target: "gold_circuit", max: 2 }
        ],
        reward: { xp: 750, caps: 400, uniqueItem: "unique_rusty_carbine", items: [{ id: "ammo_308", c: 25 }] }
    },
    {
        id: "q_unique_arroyo_coat",
        title: "Schwur des Oasen-Hüters ★",
        desc: "Zum Schutz von Oase Neu-Arroyo verlangt der Rat eine eiserne Bewährungsprobe: Bezwinge 5 Cazadore und 5 Rad-Skorpione, säubere eine Verstrahlte Höhle (H) bis Ebene 3 und beschaffe 3× Ultrazit-Kristall.",
        type: "multi_trial",
        isSpecialUnique: true,
        navTarget: "oasis",
        preReq: "q_visit_arroyo",
        minLvl: 7,
        steps: [
            { id: "cazador_kills", label: "Cazadore besiegen", type: "kill", target: "cazador", max: 5 },
            { id: "scorp_kills", label: "Rad-Skorpione besiegen", type: "kill", target: "radScorpion", max: 5 },
            { id: "cave_clear", label: "Verstrahlte Höhle (H) Ebene 3 säubern", type: "dungeon_clear", target: "cave", max: 1 },
            { id: "mat_ultra", label: "Ultrazit-Kristalle im Inventar", type: "collect", target: "ultracite", max: 3 }
        ],
        reward: { xp: 900, caps: 500, uniqueItem: "unique_arroyo_coat", items: [{ id: "radaway", c: 3 }] }
    },
    {
        id: "q_unique_tundra_helm",
        title: "Auge im radioaktiven Nebel ★",
        desc: "Entschlüssele die verlorene Späher-Frequenz der Geisterstadt: Besiege 6 Nebel-Ghule und 4 Geister-Zentauren, knacke 3 Sicherheits-Schlösser/Terminals und beschaffe 3× Gold-Schaltkreis.",
        type: "multi_trial",
        isSpecialUnique: true,
        navTarget: "ghostTown",
        preReq: "q_ghost_beacon",
        minLvl: 7,
        steps: [
            { id: "ghoul_kills", label: "Nebel-Ghule besiegen", type: "kill", target: "ghoul", max: 6 },
            { id: "centaur_kills", label: "Geister-Zentauren besiegen", type: "kill", target: "centaur", max: 4 },
            { id: "locks", label: "Truhen/Terminals knacken", type: "minigame", target: "chest", max: 3 },
            { id: "mat_gold", label: "Gold-Schaltkreise im Inventar", type: "collect", target: "gold_circuit", max: 3 }
        ],
        reward: { xp: 950, caps: 550, uniqueItem: "unique_tundra_helm", items: [{ id: "stealth_boy", c: 1 }] }
    },
    {
        id: "q_unique_citadel_fist",
        title: "Prüfung des Stählernen Rings ★",
        desc: "Die Meister der Stahl-Zitadelle übergeben den Stahlbrecher nur nach härtestem Einsatz: Erlege 6 Supermutanten, stürme einen Militärbunker (A) bis Ebene 3 und bringe 4× Titanplatte sowie 3× Ultrazit-Kristall.",
        type: "multi_trial",
        isSpecialUnique: true,
        navTarget: "citadel",
        preReq: "q_visit_citadel",
        minLvl: 8,
        steps: [
            { id: "mutant_kills", label: "Supermutanten besiegen", type: "kill", target: "superMutant", max: 6 },
            { id: "bunker_clear", label: "Militärbunker (A) Ebene 3 stürmen", type: "dungeon_clear", target: "military", max: 1 },
            { id: "mat_titan", label: "Titanplatten im Inventar", type: "collect", target: "titanium", max: 4 },
            { id: "mat_ultra", label: "Ultrazit-Kristalle im Inventar", type: "collect", target: "ultracite", max: 3 }
        ],
        reward: { xp: 1200, caps: 650, uniqueItem: "unique_citadel_fist", items: [{ id: "super_stimpack", c: 2 }] }
    },
    {
        id: "q_unique_reaktor_plasma",
        title: "Herz aus grünem Feuer ★",
        desc: "Die ultimative Unikat-Prüfung des Ödlands: Erlege 2 Todeskrallen, bezwinge 1 Apex-Weltboss und 2 Dungeon-Endbosse und halte 4× Ultrazit-Kristall sowie 3× Nukleares Material bereit.",
        type: "multi_trial",
        isSpecialUnique: true,
        navTarget: "ghostTown",
        preReq: "q_ghost_overseer",
        minLvl: 9,
        steps: [
            { id: "dc_kills", label: "Todeskrallen erlegen", type: "kill", target: "deathclaw", max: 2 },
            { id: "apex_boss", label: "Apex-Weltboss bezwingen", type: "apex_kill", target: "any", max: 1 },
            { id: "dungeon_bosses", label: "Dungeon-Endbosse besiegen", type: "dungeon_boss", target: "any", max: 2 },
            { id: "mat_ultra", label: "Ultrazit-Kristalle im Inventar", type: "collect", target: "ultracite", max: 4 },
            { id: "mat_nuke", label: "Nukleares Material im Inventar", type: "collect", target: "nuclear_mat", max: 3 }
        ],
        reward: { xp: 1800, caps: 1000, uniqueItem: "unique_reaktor_plasma", items: [{ id: "ammo_cell", c: 30 }, { id: "legendary_part", c: 1 }] }
    },
    // FRAKTIONS-ENDGAME-QUESTKETTEN (KARAWANEN-GILDE, OASEN-ZIRKEL, STÄHLERNE BASTION)
    {
        id: "q_faction_guild_1",
        title: "Karawanen-Gilde: Route 9 sichern",
        desc: "Schwer bewaffnete Ödland-Söldner bedrohen die Handelsstraßen vor Rusty Springs. Schalte 4 Ödland-Söldner aus und stärke das Ansehen der Karawanen-Gilde.",
        type: "kill",
        target: "gunner",
        amount: 4,
        navTarget: "city",
        factionCityId: "rusty_springs",
        factionRep: 20,
        preReq: "q_visit_arroyo",
        minLvl: 5,
        reward: { xp: 380, caps: 260, items: [{ id: "ballistic_fiber", c: 2 }] }
    },
    {
        id: "q_faction_guild_2",
        title: "Karawanen-Gilde: Gilden-Schatzkammer",
        desc: "Errichte mindestens Stadt-Ausbaustufe 2 in Rusty Springs, räume einen verfallenen Supermarkt (S) bis Ebene 3 und bringe 2× Goldplatine für die Handelskammer.",
        type: "multi_trial",
        navTarget: "city",
        factionCityId: "rusty_springs",
        factionRep: 35,
        preReq: "q_faction_guild_1",
        minLvl: 7,
        steps: [
            { id: "city_upg_guild", label: "Rusty Springs auf Ausbaustufe 2+", type: "city_upgrade", target: "rusty_springs", minUpgrade: 2, max: 1 },
            { id: "guild_market", label: "Supermarkt (S) Ebene 3 räumen", type: "dungeon_clear", target: "market", max: 1 },
            { id: "guild_gold", label: "Goldplatinen im Inventar", type: "collect", target: "gold_circuit", max: 2 }
        ],
        reward: { xp: 850, caps: 500, items: [{ id: "legendary_part", c: 1 }, { id: "mod_suppressor", c: 1 }] }
    },
    {
        id: "q_faction_oasis_1",
        title: "Oasen-Zirkel: Gift im Grundwasser",
        desc: "Gefräßige Schlinger verseuchen die äußeren Zisternen von Oase Neu-Arroyo. Besiege 4 Schlinger, um die Wasserfilter zu retten.",
        type: "kill",
        target: "gulper",
        amount: 4,
        navTarget: "oasis",
        factionCityId: "new_arroyo",
        factionRep: 20,
        preReq: "q_visit_arroyo",
        minLvl: 6,
        reward: { xp: 440, caps: 240, items: [{ id: "radaway", c: 2 }, { id: "rad_antidote_broth", c: 2 }] }
    },
    {
        id: "q_faction_oasis_2",
        title: "Oasen-Zirkel: Herz der Grünen Kuppel",
        desc: "Errichte die Hydroponik-Gewächskuppel (Ausbaustufe 2+) in Neu-Arroyo, bezwinge 5 Cazadore und beschaffe 3× Nukleares Material für die Bio-Batterien.",
        type: "multi_trial",
        navTarget: "oasis",
        factionCityId: "new_arroyo",
        factionRep: 35,
        preReq: "q_faction_oasis_1",
        minLvl: 8,
        steps: [
            { id: "city_upg_oasis", label: "Neu-Arroyo auf Ausbaustufe 2+", type: "city_upgrade", target: "new_arroyo", minUpgrade: 2, max: 1 },
            { id: "oasis_cazador", label: "Cazadore besiegen", type: "kill", target: "cazador", max: 5 },
            { id: "oasis_nuke", label: "Nukleares Material im Inventar", type: "collect", target: "nuclear_mat", max: 3 }
        ],
        reward: { xp: 980, caps: 520, items: [{ id: "legendary_part", c: 1 }, { id: "mod_cryo_coil", c: 1 }] }
    },
    {
        id: "q_faction_steel_1",
        title: "Stählerne Bastion: Relais-Sicherung",
        desc: "Abtrünnige Vorkriegs-Wachbots patrouillieren vor der Stahl-Zitadelle. Zerstöre 3 Wachbots im Auftrag der Stählernen Bastion.",
        type: "kill",
        target: "sentryBot",
        amount: 3,
        navTarget: "citadel",
        factionCityId: "steel_citadel",
        factionRep: 20,
        preReq: "q_visit_citadel",
        minLvl: 7,
        reward: { xp: 620, caps: 360, items: [{ id: "fusion_core", c: 2 }] }
    },
    {
        id: "q_faction_steel_2",
        title: "Stählerne Bastion: Direktive OMEGA",
        desc: "Vollende den Schmiedekran (Ausbaustufe 2+) in der Stahl-Zitadelle, erlege 1 Apex-Weltboss und besiege 1 Dungeon-Endboss.",
        type: "multi_trial",
        navTarget: "citadel",
        factionCityId: "steel_citadel",
        factionRep: 35,
        preReq: "q_faction_steel_1",
        minLvl: 9,
        steps: [
            { id: "city_upg_steel", label: "Stahl-Zitadelle auf Ausbaustufe 2+", type: "city_upgrade", target: "steel_citadel", minUpgrade: 2, max: 1 },
            { id: "steel_apex", label: "Apex-Weltboss erlegen", type: "apex_kill", target: "any", max: 1 },
            { id: "steel_boss", label: "Dungeon-Endboss besiegen", type: "dungeon_boss", target: "any", max: 1 }
        ],
        reward: { xp: 1450, caps: 750, items: [{ id: "legendary_part", c: 2 }, { id: "nuka_quantum", c: 1 }] }
    },
    // AKT 6: NETZWERK DER VAULTS (SUB-RAIL KAMPAGNE)
    {
        id: "q_vn_22", title: "Sub-Rail I: Vault 22-X",
        desc: "Steige in Vault 101 (V) in das Sub-Rail-Netzwerk und bezwinge den überwucherten Vault 22-X (O₂-Filter & Sporennester!).",
        type: "vn_clear", target: "vault22", navTarget: "vault", amount: 1, minLvl: 3, isVaultNetwork: true,
        reward: { xp: 450, caps: 250, items: [{ id: "bio_filter", c: 2 }, { id: "spore_grenade", c: 2 }] }
    },
    {
        id: "q_vn_99", title: "Sub-Rail II: Vault 99 (Zeitriss)",
        desc: "Reise zur Quanten-Station Vault 99, nutze den Live-Phasenwechsel (Taste T: 2077 ⇄ 2277) und überwinde den Chronos-Kern.",
        type: "vn_clear", target: "vault99", navTarget: "vault", amount: 1, preReq: "q_vn_22", minLvl: 5, isVaultNetwork: true,
        reward: { xp: 700, caps: 400, items: [{ id: "mod_chrono_capacitor", c: 1 }, { id: "chrono_cell", c: 2 }] }
    },
    {
        id: "q_vn_51", title: "Sub-Rail III: Vault 51 (Infiltration)",
        desc: "Befreie dich als Aufklärungs-Drohne in Vault 51, infiltriere im Offiziers-Look zwischen Kameras und bezwinge Warden-51.",
        type: "vn_clear", target: "vault51", navTarget: "vault", amount: 1, preReq: "q_vn_99", minLvl: 7, isVaultNetwork: true,
        reward: { xp: 950, caps: 550, items: [{ id: "armor_mod_stealth_weave", c: 1 }, { id: "stealth_boy", c: 2 }] }
    },
    {
        id: "q_vn_00", title: "Sub-Rail Finale: Vault 00",
        desc: "Plane am Heist-Board dein Einsatzteam, schlage Overseer Prime in Vault 00 und entkomme vor dem Monorail-Kollaps!",
        type: "vn_clear", target: "vault00", navTarget: "vault", amount: 1, preReq: "q_vn_51", minLvl: 8, isVaultNetwork: true,
        reward: { xp: 2000, caps: 1200, items: [{ id: "legendary_part", c: 2 }, { id: "nuka_quantum", c: 2 }], uniqueItem: "weapon_prime_railgun" }
    }
];

// --- LOCATIONS (NEU FÜR WIKI) ---
window.GameData.locations = [
    { name: "Vault 101", coord: "[START]", desc: "Dein Startpunkt. Ein sicherer Bunker unter der Erde. Bietet Schutz und kostenlose, strahlungsfreie Heilung." },
    { name: "Rusty Springs (C)", coord: "[KOMPASS / KARAWANE]", desc: "Das zentrale Handelskreuz des Ödlands: Moiras Handelsposten, Karawanen-Fundbörse, Dr. Zimmermanns Klinik, Werkbank (Herstellen, Modden & Legendäre Veredelung, Zerlegen), Stadtplatz, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor." },
    { name: "Oase Neu-Arroyo (O)", coord: "[KOMPASS / KARAWANE]", desc: "Grüne, strahlungsfreie Hydroponik-Siedlung: Botanik-Basar für Medizin & Proviant, günstige Heilquelle (+35 TP & -35 RAD), Hydroponik-Ernte, Werkbank, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor." },
    { name: "Stahl-Zitadelle (Z)", coord: "[KOMPASS / KARAWANE]", desc: "Schwer befestigte Bastion: Rüstungs- & Waffenkammer, Taktik-Simulator, Stählerner Ring (Best-of-3-Arena), Panzer-Werkbank (inkl. Modding & Veredelung), Schwarzes Brett & Apex-Weltboss-Koordinaten ab Lvl 8." },
    { name: "Stadtruf & Karawanen-Tor", coord: "[STÄDTE]", desc: "Jede Stadt hat eigenen Ruf (Fremder → Bekannter → Verbündeter → Ehrenbürger): bis zu −25 % Händlerpreise, ab Verbündeter kostenlose Schnellreise am Karawanen-Tor und ab 100 Ruf ein Ehrenbürger-Unikat (★)." },
    { name: "Geisterstadt (G)", coord: "[KOMPASS]", desc: "Eine verlassene, schwer verstrahlte Ruinenstadt voller Leuchtender Nebel-Ghule, Mutanten, verschlossener Schließfächer, Stimmen-Terminal und dem Leuchtenden Aufseher." },
    { name: "Overlord-Bunker (Q)", coord: "[FINALE]", desc: "Geheimer Vorkriegs-Zentralbunker mit 3 Ebenen, Wächter KRONOS und der Schicksals-Konsole für das Kampagnen-Finale (3 Enden)." },
    { name: "Sub-Rail-Netzwerk (V-22X/99/51/00)", coord: "[VAULT 101 · AKT 6]", desc: "Unterirdisches Monorail-Netzwerk unter Vault 101 zu den vier Spezial-Vaults: Vault 22-X (O₂/Sporen), Vault 99 (Zeitriss 2077⇄2277), Vault 51 (Drohne & Offiziers-Infiltration) und Vault 00 (Heist-Finale gegen OVERSEER PRIME)." },
    { name: "Fahrende Karawanen (N)", coord: "[STRASSEN]", desc: "Wandernde Händler entlang von Handelsstraßen: verkaufen seltene Waffen-Mods, zahlen +40 % mehr für Schrott und bieten Feldjustierung, Truhen-Kurier und Späher-Karten." },
    { name: "Dungeons (S/H/A/R/K)", coord: "[WELT]", desc: "Supermärkte, verstrahlte Höhlen, Militärbunker, Raider-Lager und Funkturm-Labyrinthe mit 3 Ebenen, Minispiel-Truhen und benannten Ebene-3-Endbossen (garantierter Mod + Legendäres Modul)." },
    { name: "Brunnen & Pfützen (b/p)", coord: "[ÖDLAND]", desc: "Gelegentliche Wasserquellen am Kartenrand: freiwilliges Trinken heilt bis zu 20 TP, verursacht aber Strahlung (Brunnen 5 RAD, Pfütze 10 RAD)." },
    { name: "Wälder & Dschungel", coord: "[BIOM]", desc: "Verstrahlte Wälder und überwucherte Dschungel – Heimat von wilden Hunden, Blähfliegen, Yao Guai und Nachtpirschern." },
    { name: "Die Glühende See & Sümpfe", coord: "[BIOM]", desc: "Stark verstrahlte Wüsten und Todes-Sümpfe mit wandernden RAD-Wolken, Skorpionen, Schlingern und Mirelurks." }
];

// --- ITEMS ---
window.GameData.items = Object.assign(window.GameData.items || {}, {
    junk_metal: { name: "Schrottmetall", type: "junk", cost: 5, icon: "⚙️", desc: "Verrostet, aber brauchbar." },
    cloth: { name: "Stofffetzen", type: "component", cost: 3, icon: "🧶", desc: "Alte Kleidungsteile." },
    screws: { name: "Schrauben", type: "component", cost: 15, icon: "🔩", desc: "Immer Mangelware." },
    duct_tape: { name: "Klebeband", type: "component", cost: 20, icon: "🩹", desc: "Das Allheilmittel." },
    glue: { name: "Wunderkleber", type: "component", cost: 25, icon: "💧", desc: "Extrem stark." },
    gears: { name: "Zahnräder", type: "component", cost: 30, icon: "⚙️", desc: "Präzisionsteile." },
    springs: { name: "Federn", type: "component", cost: 30, icon: "🌀", desc: "Für Mechanik-Upgrades." },
    plastic: { name: "Plastik", type: "component", cost: 10, icon: "🧴", desc: "Wiederverwertete Flaschen." },
    leather: { name: "Leder", type: "component", cost: 12, icon: "🐄", desc: "Gegerbte Haut." },
    
    radio_part: { name: "Frequenz-Chip", type: "quest", cost: 0, icon: "📟", desc: "Ein modifizierter Chip für den Funkmast." },
    fusion_core: { name: "Fusionskern", type: "valuable", cost: 500, icon: "🔋", desc: "Eine massive Energiequelle." },
    
    tin_can: { name: "Blechdose", type: "junk", cost: 2, icon: "🥫", desc: "Leere Konserve." },
    wrench: { name: "Schraubenschlüssel", type: "junk", cost: 15, icon: "🔧", desc: "Ein schweres Werkzeug." },
    clipboard: { name: "Klemmbrett", type: "junk", cost: 10, icon: "📋", desc: "Alte Bürokratie." } // HIER: Das Item für die Quest
});

// Monster-Definitionen folgen in src/data/data_monsters.js.

// --- VISUALS & BIOMES ---
window.GameData.colors = { 
    '.':'#2d241b', '_':'#4a4036', ',':'#1a261a', ';':'#1e1e11', '=':'#333333', 
    '#':'#555', 
    'line_default': '#2a5a2a', 'line_wall': '#39ff14', 
    'V': '#39ff14', 'C': '#eab308', 'O': '#22d3ee', 'Z': '#facc15', 'S': '#ff0000', 'G': '#00ffff', 'H': '#888888', 
    '^': '#111', 'v':'#111', '<':'#111', '>':'#111',
    'M': '#3e2723', 'W': '#0d47a1', '~': '#2f4f2f', 
    't': '#1b5e20', 'T': '#0a3d0a', 'x': '#8b4513', 'o': '#808080',
    '+': '#666666', '"': '#3cb371', 'Y': '#deb887', 'U': '#212121',
    'A': '#cc0000', 'K': '#00bfff',
    '$': '#ffd700', '&': '#ff8c00', 'P': '#ff3333', 'E': '#39ff14', 'F': '#00bfff', '|': '#777',
    'X': '#ff00ff', 
    'wasteland': '#5d5345', 'desert': '#eecfa1', 'jungle': '#1a3300', 'city': '#555555', 'swamp': '#1e1e11'
};

window.GameData.statLabels = { 'STR': 'STÄRKE', 'PER': 'WAHRNEHMUNG', 'END': 'AUSDAUER', 'CHA': 'CHARISMA', 'INT': 'INTELLIGENZ', 'AGI': 'BEWEGLICHKEIT', 'LUC': 'GLÜCK' };

window.GameData.hackWords = {
    easy: ["PASS", "CODE", "HACK", "DATA", "BIOS", "BOOT", "DISK", "FILE", "LOAD", "SAVE", "EXIT", "USER", "LOCK", "KEYS", "WIFI", "NODE"],
    medium: ["SERVER", "ACCESS", "SYSTEM", "ROUTER", "MEMORY", "CONFIG", "STATUS", "REBOOT", "UPDATE", "KERNEL", "SCRIPT", "SEARCH", "SIGNAL", "TARGET", "MATRIX", "BYPASS"],
    hard: ["FIREWALL", "PROTOCOL", "PASSWORD", "DATABASE", "SECURITY", "DOWNLOAD", "TERMINAL", "MAINFRAME", "OVERRIDE", "HARDWARE", "SOFTWARE", "ENCRYPTION", "NETWORK", "BACKDOOR"]
};

console.log("GameData Core & Locations loaded.");
