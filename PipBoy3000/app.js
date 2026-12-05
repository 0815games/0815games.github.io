(() => {
  // src/data/data_core.js
  window.GameData = window.GameData || {};
  window.GameData.perks = [
    { id: "toughness", name: "Zähigkeit", desc: "+10 Max HP pro Stufe.", icon: "🛡️", max: 5 },
    { id: "medic", name: "Sanitäter", desc: "+20% Heilung durch Stimpacks pro Stufe.", icon: "💉", max: 5 },
    { id: "rad_resistant", name: "Rad-Resistenz", desc: "-10% Strahlungsaufnahme pro Stufe.", icon: "☢️", max: 5 },
    { id: "strong_back", name: "Starker Rücken", desc: "+2 Inventar-Slots pro Stufe.", icon: "🎒", max: 5 },
    { id: "fortune_finder", name: "Schatzsucher", desc: "+10% mehr Kronkorken finden pro Stufe.", icon: "💰", max: 5 },
    { id: "scrapper", name: "Wiederverwerter", desc: "Höhere Chance auf seltene Teile beim Zerlegen.", icon: "⚙️", max: 3 },
    { id: "swift_learner", name: "Heller Kopf", desc: "+5% Erfahrungspunkte (XP) pro Stufe.", icon: "🧠", max: 5 },
    { id: "mysterious_stranger", name: "Mysteriöser Fremder", desc: "+2% Krit-Chance im V.A.T.S. pro Stufe.", icon: "🕵️", max: 5 },
    { id: "gunslinger", name: "Revolverheld", desc: "+10% Schaden mit Schusswaffen pro Stufe.", icon: "🔫", max: 5 },
    { id: "slugger", name: "Schläger", desc: "+10% Schaden im Nahkampf pro Stufe.", icon: "🏏", max: 5 }
  ];
  window.GameData.questDefs = [
    // HAUPT-MISSIONEN: AKT 1 (Überleben & Aufbruch)
    {
      id: "q_start",
      title: "Überleben 101",
      desc: "Das Ödland ist unerbittlich. Zeig den Rad-Kakerlaken vor Vault 101, wer der Boss ist.",
      type: "kill",
      target: "radRoach",
      amount: 3,
      minLvl: 1,
      reward: { xp: 50, caps: 25 }
    },
    {
      id: "q_backpack",
      title: "Der Packesel",
      desc: "Sammle Material (5x Schrott, 2x Schrauben) und crafte ein Rucksack-Gestell an der Werkbank in Rusty Springs.",
      type: "collect",
      target: "backpack_frame",
      navTarget: "city",
      amount: 1,
      preReq: "q_start",
      minLvl: 1,
      reward: { xp: 100, items: [{ id: "leather", c: 4 }] }
    },
    {
      id: "q_explore",
      title: "Licht am Horizont",
      desc: "Gerüchten zufolge gibt es eine befestigte Siedlung namens 'Rusty Springs'. Folge deinem Kompass und betritt die Stadt.",
      type: "visit",
      target: "city",
      navTarget: "city",
      amount: 1,
      preReq: "q_backpack",
      minLvl: 1,
      reward: { xp: 150, caps: 50, items: [{ id: "stimpack", c: 2 }] }
    },
    // AKT 2 (Der Funkmast)
    {
      id: "q_radio_silence",
      title: "Funkstille",
      desc: "Beschaffe Schrott und Schrauben, um den Frequenz-Chip für den Funkmast in Rusty Springs zu bauen.",
      type: "collect_multi",
      reqItems: { junk_metal: 5, screws: 3 },
      navTarget: "city",
      preReq: "q_explore",
      minLvl: 3,
      reward: { xp: 250, caps: 100, items: [{ id: "radio_part", c: 1 }] }
    },
    {
      id: "q_ghost_machine",
      title: "Geist in der Maschine",
      desc: "Der Funkmast empfängt Störsignale aus den Tunneln von Maulwurfsratten. Beseitige die Plage.",
      type: "kill",
      target: "moleRat",
      amount: 8,
      preReq: "q_radio_silence",
      minLvl: 4,
      reward: { xp: 400, caps: 150, items: [{ id: "fusion_core", c: 1 }] }
    },
    // AKT 3 (Tiefen & Nebel)
    {
      id: "q_dungeon_dive",
      title: "In die Tiefe",
      desc: "Suche einen Supermarkt, eine Höhle, ein Lager, einen Funkturm oder Militärbunker, kämpfe dich bis Ebene 3 vor und plündere die Boss-Truhe.",
      type: "dungeon_clear",
      target: "any",
      amount: 1,
      preReq: "q_ghost_machine",
      minLvl: 5,
      reward: { xp: 500, caps: 250, items: [{ id: "super_stimpack", c: 2 }] }
    },
    {
      id: "q_ghost_signal",
      title: "Stimmen aus dem Nebel",
      desc: "Dein Frequenz-Chip fängt ein verzerrtes Notsignal aus der Geisterstadt auf. Folge dem Kompass und betritt das Zentrum der Geisterstadt.",
      type: "visit",
      target: "ghostTown",
      navTarget: "ghostTown",
      amount: 1,
      preReq: "q_dungeon_dive",
      minLvl: 6,
      reward: { xp: 650, caps: 300, items: [{ id: "radaway", c: 1 }, { id: "stealth_boy", c: 1 }] }
    },
    // AKT 4 (Finale)
    {
      id: "q_apex_predator",
      title: "Der Schrecken des Ödlands",
      desc: "Eine Todeskralle streift durch die Ruinenstädte und tiefen Dungeons (Ebene 3). Erlege die Bestie und beweise dich als Ödland-Legende.",
      type: "kill",
      target: "deathclaw",
      amount: 1,
      preReq: "q_ghost_signal",
      minLvl: 8,
      reward: { xp: 1200, caps: 600, items: [{ id: "nuka_quantum", c: 1 }, { id: "legendary_part", c: 1 }] }
    },
    // NEBENQUESTS
    {
      id: "q_camp_builder",
      title: "Dach über dem Kopf",
      desc: "Schlage dein Zelt-Lager im freien Ödland auf, um unterwegs zu kochen, Items einzulagern und dich auszuruhen.",
      type: "camp",
      target: "deploy",
      amount: 1,
      minLvl: 1,
      reward: { xp: 100, caps: 75, items: [{ id: "cooked_roach", c: 2 }] }
    },
    {
      id: "q_hunter_bloat",
      title: "Kammerjäger",
      desc: "Blähfliegen sind eine Plage im Ödland und Sumpf. Töte 5 Stück.",
      type: "kill",
      target: "bloatfly",
      amount: 5,
      minLvl: 2,
      reward: { xp: 150, caps: 75 }
    },
    {
      id: "q_collector_rare",
      title: "Seltene Funde",
      desc: "Ein Sammler sucht 3x Klemmbretter für seine Sammlung. Raider und alte Truhen tragen welche bei sich.",
      type: "collect",
      target: "clipboard",
      amount: 3,
      minLvl: 2,
      reward: { xp: 120, caps: 200 }
    },
    {
      id: "q_chef_wasteland",
      title: "Ödland-Gourmet",
      desc: "Brate 3 Mahlzeiten am Lagerfeuer deines Zelts, um Strahlung beim Essen zu sparen.",
      type: "cook",
      target: "any",
      amount: 3,
      minLvl: 2,
      reward: { xp: 160, caps: 100, items: [{ id: "radaway", c: 1 }] }
    },
    {
      id: "q_raider_bounty",
      title: "Kopfgeld: Raider",
      desc: "Raider überfallen Händlerkarawanen. Schalte 5 Raider aus.",
      type: "kill",
      target: "raider",
      amount: 5,
      minLvl: 3,
      reward: { xp: 250, caps: 200, items: [{ id: "ammo_10mm", c: 10 }] }
    },
    {
      id: "q_locksmith",
      title: "Schatzsucher",
      desc: "Knacke oder hacke 3 verschlossene Truhen im Ödland oder in Dungeons.",
      type: "minigame",
      target: "chest",
      amount: 3,
      minLvl: 3,
      reward: { xp: 300, caps: 220, items: [{ id: "lockpick", c: 3 }] }
    },
    {
      id: "q_swamp_cleanup",
      title: "Sumpf-Plage",
      desc: "Gepanzerte Mirelurks vermehren sich in den Todes-Sümpfen und im Dschungel. Erlege 4 Stück.",
      type: "kill",
      target: "mirelurk",
      amount: 4,
      minLvl: 4,
      reward: { xp: 350, caps: 250, items: [{ id: "cooked_lurk", c: 2 }] }
    },
    {
      id: "q_scorpion_venom",
      title: "Giftige Beute",
      desc: "Rad-Skorpione lauern in der Wüste und in Höhlen. Besiege 4 Stück.",
      type: "kill",
      target: "radScorpion",
      amount: 4,
      minLvl: 5,
      reward: { xp: 450, caps: 320, items: [{ id: "stimpack", c: 2 }] }
    },
    {
      id: "q_mutant_threat",
      title: "Grüne Flut",
      desc: "Schwer bewaffnete Supermutanten halten Stadt-Ruinen und Militärbunker besetzt. Besiege 4 Stück.",
      type: "kill",
      target: "superMutant",
      amount: 4,
      minLvl: 6,
      reward: { xp: 600, caps: 450, items: [{ id: "super_stimpack", c: 1 }] }
    },
    {
      id: "q_bear_hunt",
      title: "König der Berge",
      desc: "Gefährliche Yao Guai streifen durch Wälder und das Felsengebirge. Erlege 2 Stück.",
      type: "kill",
      target: "yaoGuai",
      amount: 2,
      minLvl: 7,
      reward: { xp: 650, caps: 500, items: [{ id: "cooked_yao", c: 2 }] }
    }
  ];
  window.GameData.locations = [
    { name: "Vault 101", coord: "[START]", desc: "Dein Startpunkt. Ein sicherer Bunker unter der Erde. Bietet Schutz und kostenlose Heilung." },
    { name: "Rusty Springs", coord: "[KOMPASS]", desc: "Die größte bekannte Siedlung (Position wird pro Welt generiert). Hier findest du Händler, einen Arzt und Werkbänke." },
    { name: "Geisterstadt", coord: "[KOMPASS]", desc: "Eine verlassene Ruinenstadt voller Halluzinationen und unheimlicher Signale." },
    { name: "Dungeons (S/H/A/R/K)", coord: "[WELT]", desc: "Supermärkte, Höhlen, Militärbunker, Raider-Lager und Funktürme mit 3 Ebenen und Boss-Truhe." },
    { name: "Wälder & Dschungel", coord: "[BIOM]", desc: "Verstrahlte Wälder und überwucherte Dschungel – Heimat von wilden Hunden, Yao Guai und Mirelurks." },
    { name: "Die Glühende See & Sümpfe", coord: "[BIOM]", desc: "Stark verstrahlte Wüsten und Todes-Sümpfe mit wandernden RAD-Wolken, Skorpionen und Mirelurks." }
  ];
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
    backpack_frame: { name: "Rucksack-Gestell", type: "quest", cost: 0, icon: "🎒", desc: "Basis für mehr Tragekapazität." },
    radio_part: { name: "Frequenz-Chip", type: "quest", cost: 0, icon: "📟", desc: "Ein modifizierter Chip für den Funkmast." },
    fusion_core: { name: "Fusionskern", type: "valuable", cost: 500, icon: "🔋", desc: "Eine massive Energiequelle." },
    tin_can: { name: "Blechdose", type: "junk", cost: 2, icon: "🥫", desc: "Leere Konserve." },
    wrench: { name: "Schraubenschlüssel", type: "junk", cost: 15, icon: "🔧", desc: "Ein schweres Werkzeug." },
    clipboard: { name: "Klemmbrett", type: "junk", cost: 10, icon: "📋", desc: "Alte Bürokratie." }
    // HIER: Das Item für die Quest
  });
  window.GameData.colors = {
    ".": "#2d241b",
    "_": "#4a4036",
    ",": "#1a261a",
    ";": "#1e1e11",
    "=": "#333333",
    "#": "#555",
    "line_default": "#2a5a2a",
    "line_wall": "#39ff14",
    "V": "#39ff14",
    "C": "#eab308",
    "S": "#ff0000",
    "G": "#00ffff",
    "H": "#888888",
    "^": "#111",
    "v": "#111",
    "<": "#111",
    ">": "#111",
    "M": "#3e2723",
    "W": "#0d47a1",
    "~": "#2f4f2f",
    "t": "#1b5e20",
    "T": "#0a3d0a",
    "x": "#8b4513",
    "o": "#808080",
    "+": "#666666",
    '"': "#3cb371",
    "Y": "#deb887",
    "U": "#212121",
    "A": "#cc0000",
    "K": "#00bfff",
    "$": "#ffd700",
    "&": "#ff8c00",
    "P": "#ff3333",
    "E": "#39ff14",
    "F": "#00bfff",
    "|": "#777",
    "X": "#ff00ff",
    "wasteland": "#5d5345",
    "desert": "#eecfa1",
    "jungle": "#1a3300",
    "city": "#555555",
    "swamp": "#1e1e11"
  };
  window.GameData.statLabels = { "STR": "STÄRKE", "PER": "WAHRNEHMUNG", "END": "AUSDAUER", "INT": "INTELLIGENZ", "AGI": "BEWEGLICHKEIT", "LUC": "GLÜCK" };
  window.GameData.biomes = {
    "wasteland": {
      ground: ".",
      water: 0.02,
      mountain: 0.03,
      features: [{ char: "o", prob: 0.02, solid: true }, { char: "x", prob: 0.03, solid: false }, { char: "t", prob: 0.01, solid: true }]
    },
    "jungle": {
      ground: ",",
      water: 0.08,
      mountain: 0.05,
      features: [{ char: "T", prob: 0.08, solid: true }, { char: "t", prob: 0.15, solid: true }, { char: '"', prob: 0.15, solid: false }]
    },
    "desert": {
      ground: "_",
      water: 0.01,
      mountain: 0.1,
      features: [{ char: "o", prob: 0.02, solid: true }, { char: "Y", prob: 0.02, solid: true }]
    },
    "city": {
      ground: "=",
      water: 0,
      mountain: 0,
      features: [{ char: "#", prob: 0.1, solid: true }, { char: "+", prob: 0.08, solid: false }, { char: "o", prob: 0.02, solid: true }]
    },
    "swamp": {
      ground: ";",
      water: 0.05,
      mountain: 0,
      features: [{ char: "~", prob: 0.1, solid: false }, { char: "x", prob: 0.1, solid: false }, { char: "t", prob: 0.05, solid: true }]
    }
  };
  window.GameData.hackWords = {
    easy: ["PASS", "CODE", "HACK", "DATA", "BIOS", "BOOT", "DISK", "FILE", "LOAD", "SAVE", "EXIT", "USER", "LOCK", "KEYS", "WIFI", "NODE"],
    medium: ["SERVER", "ACCESS", "SYSTEM", "ROUTER", "MEMORY", "CONFIG", "STATUS", "REBOOT", "UPDATE", "KERNEL", "SCRIPT", "SEARCH", "SIGNAL", "TARGET", "MATRIX", "BYPASS"],
    hard: ["FIREWALL", "PROTOCOL", "PASSWORD", "DATABASE", "SECURITY", "DOWNLOAD", "TERMINAL", "MAINFRAME", "OVERRIDE", "HARDWARE", "SOFTWARE", "ENCRYPTION", "NETWORK", "BACKDOOR"]
  };
  console.log("GameData Core & Locations loaded.");

  // src/data/data_items.js
  if (typeof window.GameData === "undefined") window.GameData = {};
  if (typeof window.GameData.items === "undefined") window.GameData.items = {};
  Object.assign(window.GameData.items, {
    // --- BLUEPRINTS ---
    bp_ammo: { name: "Bauplan: Munition", type: "blueprint", recipeId: "craft_ammo", cost: 50, desc: "Lerne Munition herzustellen." },
    bp_stimpack: { name: "Bauplan: Stimpack", type: "blueprint", recipeId: "craft_stimpack", cost: 100, desc: "Medizinische Grundlagen." },
    // --- RUCKSÄCKE (MODULAR SYSTEM) ---
    // Tier 0: Das Gestell (Startpunkt)
    backpack_frame: {
      name: "Rucksack-Gestell",
      type: "back",
      slot: "back",
      cost: 20,
      bonus: { slots: 2 },
      desc: "Ein nackter Aluminiumrahmen. Besser als nichts. (+2 Slots)"
    },
    // Tier 1: Leder (Standard)
    backpack_leather: {
      name: "Leder-Rucksack",
      type: "back",
      slot: "back",
      cost: 100,
      bonus: { slots: 6 },
      desc: "Solide Taschen am Gestell. (+6 Slots)"
    },
    // Tier 2: Metall / Verstärkt (Heavy)
    backpack_metal: {
      name: "Verstärkter Rucksack",
      type: "back",
      slot: "back",
      cost: 250,
      bonus: { slots: 10, AGI: -1 },
      desc: "Mit Metallplatten verstärkt. Schwer. (+10 Slots, -1 AGI)"
    },
    // Tier 3a: Militär (Tactical - High End)
    backpack_military: {
      name: "Taktischer Rucksack",
      type: "back",
      slot: "back",
      cost: 600,
      bonus: { slots: 14, END: 1 },
      desc: "Militärstandard. Ergonomisch & Robust. (+14 Slots, +1 END)"
    },
    // Tier 3b: Lastesel (Cargo - High Capacity)
    backpack_cargo: {
      name: "Brahmin-Kiepe",
      type: "back",
      slot: "back",
      cost: 550,
      bonus: { slots: 22, AGI: -2 },
      desc: "Ein gigantischer Aufbau. Du bist ein Packesel. (+22 Slots, -2 AGI)"
    },
    // --- CAMP & TOOLS ---
    camp_kit: { name: "Zelt-Bausatz", type: "tool", cost: 150, desc: "Errichtet ein Lager im Ödland.", weight: 5 },
    lockpick: { name: "Haarklammer", type: "tool", cost: 5, desc: "Zum Knacken von Schlössern." },
    // --- MONSTER DROPS & FOOD ---
    meat_roach: { name: "Kakerlakenfleisch", type: "component", cost: 5, desc: "Ekelhaft, aber roh essbar. Gekocht deutlich bekömmlicher.", raw: { heal: 8, rad: 6 } },
    meat_fly: { name: "Fliegenfleisch", type: "component", cost: 5, desc: "Schleimig.", raw: { heal: 8, rad: 6 } },
    meat_mole: { name: "Rattenfleisch", type: "component", cost: 8, desc: "Zäh.", raw: { heal: 12, rad: 9 } },
    meat_dog: { name: "Hundefleisch", type: "component", cost: 10, desc: "Etwas zäh, aber nahrhaft.", raw: { heal: 15, rad: 10 } },
    meat_scorp: { name: "Skorpiondrüse", type: "component", cost: 20, desc: "Delikatesse.", raw: { heal: 22, rad: 14 } },
    meat_yao: { name: "Yao Guai Rippchen", type: "component", cost: 35, desc: "Sehr nahrhaft - roh aber stark verstrahlt.", raw: { heal: 30, rad: 16 } },
    hide_yao: { name: "Yao Guai Leder", type: "component", cost: 40, desc: "Robustes Fell." },
    meat_lurk: { name: "Mirelurk-Fleisch", type: "component", cost: 15, desc: "Weiches Schalentier-Fleisch.", raw: { heal: 18, rad: 12 } },
    // Cooked
    cooked_roach: { name: "Gegrillte Kakerlake", type: "consumable", effect: "heal_rad", val: 15, rad: 2, cost: 10, desc: "+15 HP, +2 RAD" },
    cooked_mole: { name: "Ratten-Steak", type: "consumable", effect: "heal_rad", val: 25, rad: 3, cost: 20, desc: "+25 HP, +3 RAD" },
    cooked_fly: { name: "Gegrillte Fliege", type: "consumable", effect: "heal_rad", val: 15, rad: 2, cost: 10, desc: "+15 HP, +2 RAD" },
    cooked_scorp: { name: "Skorpion-Überraschung", type: "consumable", effect: "heal_rad", val: 45, rad: 5, cost: 40, desc: "+45 HP, +5 RAD" },
    cooked_lurk: { name: "Mirelurk-Happen", type: "consumable", effect: "heal_rad", val: 35, rad: 4, cost: 30, desc: "+35 HP, +4 RAD" },
    // Hundefleisch und Yao-Guai-Rippchen hatten bisher kein Rezept: roh
    // ungeniessbar, gebraten unerreichbar. Mit dem neuen Rohverzehr faellt
    // das auf - jedes rohe Stueck braucht ein gebratenes Gegenstueck,
    // sonst gibt es keine Wahl zwischen den beiden.
    cooked_dog: { name: "Hunde-Steak", type: "consumable", effect: "heal_rad", val: 28, rad: 3, cost: 22, desc: "+28 HP, +3 RAD" },
    cooked_yao: { name: "Yao Guai Steak", type: "consumable", effect: "heal_rad", val: 50, rad: 6, cost: 55, desc: "+50 HP, +6 RAD" },
    stealth_boy: { name: "Stealth Boy", type: "consumable", effect: "buff", bonus: { AGI: 10 }, duration: 60, cost: 200, desc: "Macht kurzzeitig unsichtbar." },
    // --- CONSUMABLES (CHEMIS & MEDS) ---
    stimpack: { name: "Stimpack", type: "consumable", effect: "heal", val: 40, cost: 50, desc: "Sofortige Heilung (+40 HP)." },
    super_stimpack: { name: "Super-Stimpack", type: "consumable", effect: "heal", val: 100, cost: 120, desc: "Starke Heilung (+100 HP)." },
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
    police_baton: { name: "Schlagstock", type: "weapon", slot: "weapon", baseDmg: 7, cost: 40, desc: "Polizei-Ausgabe.", usesAmmo: false },
    knife: { name: "Kampfmesser", type: "weapon", slot: "weapon", baseDmg: 8, cost: 50, desc: "Scharf und tödlich.", usesAmmo: false },
    machete: { name: "Machete", type: "weapon", slot: "weapon", baseDmg: 12, cost: 80, desc: "Hackt gut.", usesAmmo: false },
    baseball_bat: { name: "Baseballschläger", type: "weapon", slot: "weapon", baseDmg: 10, cost: 60, desc: "Aus Holz.", usesAmmo: false },
    bat_alum: { name: "Alu-Schläger", type: "weapon", slot: "weapon", baseDmg: 13, cost: 120, desc: "Leichter und härter.", usesAmmo: false },
    bat_spiked: { name: "Nagelschläger", type: "weapon", slot: "weapon", baseDmg: 16, cost: 150, desc: "Böse Wunden.", usesAmmo: false },
    sledgehammer: { name: "Vorschlaghammer", type: "weapon", slot: "weapon", baseDmg: 25, cost: 180, desc: "Sehr langsam, sehr schwer.", usesAmmo: false },
    power_fist: { name: "Powerfaust", type: "weapon", slot: "weapon", baseDmg: 30, cost: 450, desc: "Pneumatischer Schlag.", usesAmmo: false },
    super_sledge: { name: "Superhammer", type: "weapon", slot: "weapon", baseDmg: 45, cost: 700, desc: "Raketengetrieben.", usesAmmo: false },
    ripper: { name: "Ripper", type: "weapon", slot: "weapon", baseDmg: 18, cost: 420, desc: "Kettensägen-Messer.", usesAmmo: false },
    deathclaw_gauntlet: { name: "Todeskralle", type: "weapon", slot: "weapon", baseDmg: 50, cost: 1e3, desc: "Die Klaue einer Bestie.", usesAmmo: false },
    // ==============================
    // === FERNKAMPF (Guns/Ammo) ===
    // ==============================
    // Munition in sechs Arten. `ammo` bleibt die Schrott-Sorte fuer die
    // Pipe-Waffen: bestehende Spielstaende, Haendler-Lager und das Rezept
    // craft_ammo arbeiten weiter damit (docs/BEFUNDE.md, 4).
    ammo: { name: "Schrott-Munition (.38)", type: "ammo", cost: 1, desc: "Selbstgegossen. Passt in Rohrwaffen.", weight: 0.05 },
    ammo_10mm: { name: "10mm-Munition", type: "ammo", cost: 2, desc: "Standard-Kaliber.", weight: 0.05 },
    ammo_308: { name: ".308-Munition", type: "ammo", cost: 3, desc: "Gewehrpatronen.", weight: 0.08 },
    ammo_shell: { name: "Schrotpatronen", type: "ammo", cost: 4, desc: "Für Flinten.", weight: 0.1 },
    ammo_micro: { name: "Mikro-Zellen", type: "ammo", cost: 2, desc: "Minigun-Futter.", weight: 0.04 },
    ammo_cell: { name: "Energiezellen", type: "ammo", cost: 5, desc: "Laser und Plasma.", weight: 0.1 },
    // Pipe Weapons (Schrott)
    pipe_pistol: { name: "Rohrpistole", type: "weapon", slot: "weapon", baseDmg: 5, cost: 15, desc: "Selbstgebaut.", usesAmmo: true, ammoType: "ammo", ammoCost: 1 },
    pipe_rifle: { name: "Rohrgewehr", type: "weapon", slot: "weapon", baseDmg: 7, cost: 30, desc: "Längerer Lauf.", usesAmmo: true, ammoType: "ammo", ammoCost: 1 },
    pipe_revolver: { name: "Rohrrevolver", type: "weapon", slot: "weapon", baseDmg: 9, cost: 45, desc: "Nutzt selbstgegossene Schrott-Munition (.38).", usesAmmo: true, ammoType: "ammo", ammoCost: 1 },
    pipe_sniper: { name: "Rohr-Sniper", type: "weapon", slot: "weapon", baseDmg: 12, cost: 60, desc: "Mit Zielfernrohr.", usesAmmo: true, ammoType: "ammo", ammoCost: 2 },
    // Conventional
    pistol_10mm: { name: "10mm Pistole", type: "weapon", slot: "weapon", baseDmg: 12, cost: 150, desc: "Verlässlich.", usesAmmo: true, ammoType: "ammo_10mm", ammoCost: 1 },
    revolver_44: { name: ".44 Revolver", type: "weapon", slot: "weapon", baseDmg: 25, cost: 250, desc: "Dirty Harry Style. Nutzt .308-Munition.", usesAmmo: true, ammoType: "ammo_308", ammoCost: 1 },
    smg: { name: "Maschinenpistole", type: "weapon", slot: "weapon", baseDmg: 10, cost: 55, desc: "Schnellfeuer.", usesAmmo: true, ammoType: "ammo_10mm", ammoCost: 3 },
    hunting_rifle: { name: "Jagdgewehr", type: "weapon", slot: "weapon", baseDmg: 20, cost: 230, desc: "Präzise.", usesAmmo: true, ammoType: "ammo_308", ammoCost: 1 },
    sniper_rifle: { name: "Scharfschützengewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 1150, desc: "Tödlich auf Distanz.", usesAmmo: true, ammoType: "ammo_308", ammoCost: 1 },
    shotgun: { name: "Doppelflinte", type: "weapon", slot: "weapon", baseDmg: 30, cost: 350, desc: "Zwei Läufe.", usesAmmo: true, ammoType: "ammo_shell", ammoCost: 2 },
    combat_shotgun: { name: "Kampfflinte", type: "weapon", slot: "weapon", baseDmg: 38, cost: 600, desc: "Magazin-geladen.", usesAmmo: true, ammoType: "ammo_shell", ammoCost: 2 },
    assault_rifle: { name: "Sturmgewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 1150, desc: "Militärstandard.", usesAmmo: true, ammoType: "ammo_308", ammoCost: 2 },
    minigun: { name: "Minigun", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1700, desc: "Extremes Schnellfeuer (Mehrfach-Treffer).", usesAmmo: true, ammoType: "ammo_micro", ammoCost: 5 },
    // Energy
    laser_pistol: { name: "Laserpistole", type: "weapon", slot: "weapon", baseDmg: 22, cost: 240, desc: "Vorsicht, heiß.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
    laser_rifle: { name: "Lasergewehr", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1250, desc: "Lange Reichweite.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
    plasma_pistol: { name: "Plasmapistole", type: "weapon", slot: "weapon", baseDmg: 40, cost: 880, desc: "Grüner Schleim.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 3 },
    plasma_rifle: { name: "Plasmagewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 900, desc: "Schmilzt Rüstung.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 3 },
    alien_blaster: { name: "Alien Blaster", type: "weapon", slot: "weapon", baseDmg: 80, cost: 3e3, desc: "Extraterrestrisch.", usesAmmo: false },
    // ======================================
    // === RÜSTUNGEN (Nach Sets sortiert) ===
    // ======================================
    raider_armor: { name: "Raider-Rüstung", type: "body", slot: "body", def: 2, cost: 80, bonus: { END: 1, STR: 1 }, desc: "Stachelig." },
    raider_helm: { name: "Sackgassen-Helm", type: "head", slot: "head", def: 1, cost: 40, bonus: { PER: -1, END: 1 }, desc: "Furchteinflößend." },
    raider_arm_l: { name: "Raider-Armschiene (L)", type: "arms", slot: "arms", def: 1, cost: 30, bonus: { STR: 1 }, desc: "Aus Reifen." },
    raider_leg_r: { name: "Raider-Beinschutz", type: "legs", slot: "legs", def: 1, cost: 35, bonus: { END: 1 }, desc: "Rostiges Blech." },
    leather_armor: { name: "Lederrüstung", type: "body", slot: "body", def: 4, cost: 150, bonus: { END: 2, AGI: 2 }, desc: "Leicht und leise." },
    leather_helm: { name: "Lederkappe", type: "head", slot: "head", def: 2, cost: 60, bonus: { PER: 1 }, desc: "Fliegerbrille inklusive." },
    bracers_leather: { name: "Lederarmschienen", type: "arms", slot: "arms", def: 2, cost: 80, bonus: { STR: 1 }, desc: "Klassisch." },
    pants_leather: { name: "Lederhose", type: "legs", slot: "legs", def: 2, cost: 100, bonus: { AGI: 1 }, desc: "Eng anliegend." },
    boots_leather: { name: "Lederstiefel", type: "feet", slot: "feet", def: 1, cost: 70, bonus: { AGI: 1 }, desc: "Guter Halt." },
    metal_armor: { name: "Metallrüstung", type: "body", slot: "body", def: 7, cost: 300, bonus: { END: 5, AGI: -2 }, desc: "Hält Kugeln ab." },
    helmet_metal: { name: "Metallhelm", type: "head", slot: "head", def: 3, cost: 150, bonus: { END: 2, PER: -1 }, desc: "Eingeschränkte Sicht." },
    metal_arms: { name: "Metallarme", type: "arms", slot: "arms", def: 3, cost: 120, bonus: { STR: 1, END: 1 }, desc: "Schwer." },
    greaves_metal: { name: "Metallbeinschienen", type: "legs", slot: "legs", def: 3, cost: 140, bonus: { END: 2, AGI: -1 }, desc: "Klappert laut." },
    combat_armor: { name: "Kampfrüstung", type: "body", slot: "body", def: 12, cost: 600, bonus: { END: 6, STR: 1 }, desc: "Polymer-Verbund." },
    helmet_combat: { name: "Kampfhelm", type: "head", slot: "head", def: 5, cost: 300, bonus: { END: 2, PER: 1 }, desc: "Taktisch." },
    combat_arms: { name: "Kampfarmschienen", type: "arms", slot: "arms", def: 5, cost: 250, bonus: { STR: 2 }, desc: "Verstärkt." },
    combat_legs: { name: "Kampfbeinschützer", type: "legs", slot: "legs", def: 5, cost: 280, bonus: { END: 2, AGI: 1 }, desc: "Beweglich." },
    boots_combat: { name: "Kampfstiefel", type: "feet", slot: "feet", def: 3, cost: 150, bonus: { AGI: 1, END: 1 }, desc: "Militärstandard." },
    synth_armor: { name: "Synth-Rüstung", type: "body", slot: "body", def: 15, cost: 800, bonus: { END: 5, INT: 2 }, desc: "Institut-Technologie." },
    synth_helmet: { name: "Synth-Feldhelm", type: "head", slot: "head", def: 6, cost: 400, bonus: { PER: 2, INT: 1 }, desc: "Volle Abdeckung." },
    vault_suit: { name: "Vault-Anzug", type: "body", slot: "body", def: 1, cost: 0, bonus: { END: 1, INT: 1 }, desc: "Blau und eng." },
    power_armor: { name: "Power Rüstung T-45", type: "body", slot: "body", def: 25, cost: 2500, bonus: { END: 12, STR: 4, RAD: 100, AGI: -3 }, desc: "Ein Panzer zum Anziehen." },
    hazmat_suit: { name: "Strahlenschutzanzug", type: "body", slot: "body", def: 2, cost: 400, bonus: { RAD: 1e3, END: -2 }, desc: "Perfekt für das Leuchtende Meer." },
    cap_baseball: { name: "Baseballkappe", type: "head", slot: "head", def: 1, cost: 20, bonus: { PER: 1 }, desc: "Schützt vor Sonne." },
    helmet_mining: { name: "Minenhelm", type: "head", slot: "head", def: 2, cost: 50, bonus: { END: 1 }, desc: "Mit Lampe." },
    gas_mask: { name: "Gasmaske", type: "head", slot: "head", def: 2, cost: 120, bonus: { RAD: 20 }, desc: "Filtert die Luft." },
    jeans: { name: "Jeans", type: "legs", slot: "legs", def: 1, cost: 30, bonus: { AGI: 1 }, desc: "Bequemer Denim." },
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
    titanium: { name: "Titanplatte", type: "rare", cost: 350, icon: "⚙️", desc: "Leicht, hart, begehrt." }
  });
  if (typeof Game !== "undefined") Game.items = window.GameData.items;
  Object.keys(window.GameData.items).forEach((k) => {
    const def = window.GameData.items[k];
    if (def && typeof def === "object" && !def.id) def.id = k;
  });

  // src/data/data_item_icons.js
  if (typeof window.GameData === "undefined") window.GameData = {};
  window.GameData.itemBilder = [
    "acid",
    "adhesive",
    "alien_blaster",
    "ammo",
    "ammo_10mm",
    "ammo_308",
    "ammo_cell",
    "ammo_micro",
    "ammo_shell",
    "assault_rifle",
    "backpack_cargo",
    "backpack_frame",
    "backpack_leather",
    "backpack_metal",
    "backpack_military",
    "baseball_bat",
    "bat_alum",
    "bat_spiked",
    "bone",
    "boots_combat",
    "boots_leather",
    "boots_worn",
    "bp_ammo",
    "bp_stimpack",
    "bracers_leather",
    "buffout",
    "camp_kit",
    "cap_baseball",
    "circuit",
    "clipboard",
    "cloth",
    "combat_armor",
    "combat_arms",
    "combat_legs",
    "combat_shotgun",
    "cooked_dog",
    "cooked_fly",
    "cooked_lurk",
    "cooked_mole",
    "cooked_roach",
    "cooked_scorp",
    "cooked_yao",
    "deathclaw_gauntlet",
    "deathclaw_hand",
    "duct_tape",
    "fists",
    "fusion_core",
    "gas_mask",
    "gears",
    "glue",
    "greaves_metal",
    "gunpowder",
    "hazmat_suit",
    "helmet_combat",
    "helmet_metal",
    "helmet_mining",
    "hide_yao",
    "hunting_rifle",
    "jeans",
    "jet",
    "junk_metal",
    "knife",
    "knuckles",
    "laser_pistol",
    "laser_rifle",
    "leather",
    "leather_armor",
    "leather_helm",
    "legendary_part",
    "lockpick",
    "machete",
    "meat_dog",
    "meat_fly",
    "meat_lurk",
    "meat_mole",
    "meat_roach",
    "meat_scorp",
    "meat_yao",
    "metal_armor",
    "metal_arms",
    "minigun",
    "nuclear_mat",
    "nuka_cola",
    "nuka_quantum",
    "oil",
    "pants_leather",
    "pipe_pistol",
    "pipe_revolver",
    "pipe_rifle",
    "pipe_sniper",
    "pipe_wrench",
    "pistol_10mm",
    "plasma_pistol",
    "plasma_rifle",
    "plastic",
    "poison_gland",
    "police_baton",
    "power_armor",
    "power_fist",
    "radaway",
    "radio_part",
    "radx",
    "raider_arm_l",
    "raider_armor",
    "raider_helm",
    "raider_leg_r",
    "revolver_44",
    "ripper",
    "rolling_pin",
    "screws",
    "shotgun",
    "sledgehammer",
    "smg",
    "sniper_rifle",
    "springs",
    "stealth_boy",
    "stimpack",
    "super_sledge",
    "super_stimpack",
    "switchblade",
    "synth_armor",
    "synth_helmet",
    "tin_can",
    "titanium",
    "vault_suit",
    "wrench"
  ];

  // src/data/data_recipes.js
  if (typeof window.GameData === "undefined") window.GameData = {};
  window.GameData.recipes = [
    // --- BASIC SURVIVAL ---
    // Schrott-Munition bleibt das Einstiegsrezept. Die übrigen Sorten brauchen
    // passende Zutaten und etwas mehr Level, damit Munition nicht beliebig ist.
    { id: "craft_ammo", type: "ammo", out: "AMMO", count: 10, req: { "junk_metal": 2 }, lvl: 1 },
    { id: "craft_ammo_10mm", type: "ammo", out: "ammo_10mm", count: 10, req: { "junk_metal": 2, "gunpowder": 1 }, lvl: 2 },
    { id: "craft_ammo_308", type: "ammo", out: "ammo_308", count: 10, req: { "junk_metal": 3, "gunpowder": 2 }, lvl: 3 },
    { id: "craft_ammo_shell", type: "ammo", out: "ammo_shell", count: 10, req: { "junk_metal": 3, "gunpowder": 1, "cloth": 1 }, lvl: 3 },
    { id: "craft_ammo_micro", type: "ammo", out: "ammo_micro", count: 20, req: { "junk_metal": 2, "screws": 2 }, lvl: 4 },
    { id: "craft_ammo_cell", type: "ammo", out: "ammo_cell", count: 10, req: { "circuit": 1, "nuclear_mat": 1 }, lvl: 5 },
    { id: "craft_stimpack_simple", type: "med", out: "stimpack", count: 1, req: { "meat_roach": 2, "junk_metal": 1 }, lvl: 1 },
    { id: "craft_stimpack", type: "med", out: "stimpack", count: 1, req: { "meat_fly": 1, "junk_metal": 1, "adhesive": 1 }, lvl: 2 },
    { id: "craft_radaway", type: "med", out: "radaway", count: 1, req: { "acid": 1, "plastic": 2, "cloth": 2 }, lvl: 2 },
    { id: "craft_gunpowder", type: "ammo", out: "gunpowder", count: 2, req: { "acid": 1, "bone": 2 }, lvl: 2 },
    { id: "craft_super_stimpack", type: "med", out: "super_stimpack", count: 1, req: { "stimpack": 1, "poison_gland": 1, "acid": 1 }, lvl: 4 },
    { id: "craft_stealth_boy", type: "med", out: "stealth_boy", count: 1, req: { "radio_part": 1, "circuit": 2, "adhesive": 2 }, lvl: 5 },
    // --- BACKPACK MODDING (TIER SYSTEM) ---
    // Tier 0: Frame (Basis)
    {
      id: "craft_bp_frame",
      type: "gear",
      out: "backpack_frame",
      count: 1,
      req: { "junk_metal": 5, "screws": 2 },
      lvl: 1
    },
    // Tier 1: Leder (Erfordert Frame)
    {
      id: "craft_bp_leather",
      type: "gear",
      out: "backpack_leather",
      count: 1,
      req: { "backpack_frame": 1, "leather": 4, "cloth": 4, "duct_tape": 2 },
      lvl: 2
    },
    // Tier 2: Metall (Erfordert Leder)
    {
      id: "craft_bp_metal",
      type: "gear",
      out: "backpack_metal",
      count: 1,
      req: { "backpack_leather": 1, "junk_metal": 8, "screws": 4, "gears": 2 },
      lvl: 3
    },
    // Tier 3a: Militär (Erfordert Metall + Rare)
    {
      id: "craft_bp_military",
      type: "gear",
      out: "backpack_military",
      count: 1,
      req: { "backpack_metal": 1, "adhesive": 5, "circuit": 1, "cloth": 10 },
      lvl: 5
    },
    // Tier 3b: Lastesel (Erfordert Metall + Viel Material)
    {
      id: "craft_bp_cargo",
      type: "gear",
      out: "backpack_cargo",
      count: 1,
      req: { "backpack_metal": 1, "leather": 10, "springs": 4, "junk_metal": 20 },
      lvl: 5
    },
    // --- CAMPING ---
    { id: "rcp_camp", type: "tool", out: "camp_kit", count: 1, req: { "cloth": 2, "junk_metal": 2 }, lvl: 1 },
    // --- WEAPONS & ARMOR ---
    { id: "craft_machete", type: "weapon", out: "machete", count: 1, req: { "junk_metal": 10, "leather": 2, "adhesive": 2 }, lvl: 2 },
    { id: "craft_pipe_pistol", type: "weapon", out: "pipe_pistol", count: 1, req: { "junk_metal": 6, "screws": 2, "gears": 1 }, lvl: 1 },
    { id: "craft_leather_from_hide", type: "gear", out: "leather", count: 4, req: { "hide_yao": 1 }, lvl: 4 },
    { id: "craft_combat_armor", type: "gear", out: "combat_armor", count: 1, req: { "titanium": 2, "leather": 4, "adhesive": 4, "cloth": 4 }, lvl: 6 },
    { id: "craft_deathclaw_gauntlet", type: "weapon", out: "deathclaw_gauntlet", count: 1, req: { "deathclaw_hand": 1, "leather": 4, "adhesive": 3, "screws": 4 }, lvl: 7 },
    // --- COOKING ---
    { id: "cook_roach", type: "cooking", out: "cooked_roach", count: 1, req: { "meat_roach": 1 }, lvl: 1 },
    { id: "cook_fly", type: "cooking", out: "cooked_fly", count: 1, req: { "meat_fly": 1 }, lvl: 1 },
    { id: "cook_mole", type: "cooking", out: "cooked_mole", count: 1, req: { "meat_mole": 1 }, lvl: 1 },
    { id: "cook_lurk", type: "cooking", out: "cooked_lurk", count: 1, req: { "meat_lurk": 1 }, lvl: 2 },
    { id: "cook_scorp", type: "cooking", out: "cooked_scorp", count: 1, req: { "meat_scorp": 1 }, lvl: 3 },
    { id: "cook_dog", type: "cooking", out: "cooked_dog", count: 1, req: { "meat_dog": 1 }, lvl: 2 },
    { id: "cook_yao", type: "cooking", out: "cooked_yao", count: 1, req: { "meat_yao": 1 }, lvl: 4 }
  ];
  if (typeof Game !== "undefined") Game.recipes = window.GameData.recipes;

  // src/data/data_monsters.js
  if (typeof window.GameData === "undefined") window.GameData = {};
  window.GameData.monsters = {
    // Lvl 1 - Farmbar für das Rucksack-Gestell
    radRoach: {
      name: "Rad-Kakerlake",
      hp: 15,
      dmg: 3,
      xp: [10, 20],
      loot: 2,
      minLvl: 1,
      drops: [
        { id: "junk_metal", c: 0.6 },
        // Häufiger Schrott
        { id: "screws", c: 0.3 },
        // NEU: Schrauben (30% Chance)
        { id: "meat_roach", c: 0.4 }
      ]
    },
    moleRat: {
      name: "Maulwurfsratte",
      hp: 25,
      dmg: 5,
      xp: [15, 30],
      loot: 5,
      minLvl: 1,
      drops: [
        { id: "meat_mole", c: 0.5 },
        { id: "leather", c: 0.3 },
        // Leder für das nächste Upgrade
        { id: "junk_metal", c: 0.4 },
        { id: "screws", c: 0.2 }
        // NEU: Schrauben (20% Chance)
      ]
    },
    // Lvl 2+
    wildDog: {
      name: "Wilder Hund",
      hp: 35,
      dmg: 8,
      xp: [25, 40],
      loot: 0,
      minLvl: 2,
      drops: [
        { id: "meat_dog", c: 0.6 },
        { id: "leather", c: 0.5 },
        { id: "bone", c: 0.4 }
        // Knochen (falls wir das Item haben/hinzufügen)
      ]
    },
    // Humanoid - Droppt Waffen zum Zerlegen (Hauptquelle für Schrauben im Mid-Game)
    raider: {
      name: "Raider",
      hp: 60,
      dmg: 12,
      xp: [50, 80],
      loot: 15,
      minLvl: 2,
      drops: [
        { id: "ammo", c: 0.6 },
        { id: "stimpack", c: 0.2 },
        { id: "knife", c: 0.2 },
        { id: "pipe_pistol", c: 0.3 },
        // Waffe -> Zerlegen -> Schrauben
        { id: "junk_metal", c: 0.5 },
        { id: "cloth", c: 0.3 },
        { id: "clipboard", c: 0.35 }
      ]
    },
    // Mid/High Level
    bloatfly: {
      name: "Blähfliege",
      hp: 20,
      dmg: 15,
      xp: [20, 35],
      loot: 0,
      minLvl: 2,
      drops: [{ id: "meat_fly", c: 0.6 }, { id: "acid", c: 0.3 }]
    },
    ghoul: {
      name: "Wilder Ghul",
      hp: 80,
      dmg: 18,
      xp: [60, 90],
      loot: 5,
      minLvl: 3,
      drops: [{ id: "radaway", c: 0.15 }, { id: "junk_metal", c: 0.4 }, { id: "cloth", c: 0.5 }]
    },
    mirelurk: {
      name: "Mirelurk",
      hp: 95,
      dmg: 20,
      xp: [75, 115],
      loot: 8,
      minLvl: 4,
      drops: [{ id: "meat_lurk", c: 0.8 }, { id: "junk_metal", c: 0.4 }, { id: "adhesive", c: 0.25 }]
    },
    radScorpion: {
      name: "Rad-Skorpion",
      hp: 120,
      dmg: 25,
      xp: [100, 150],
      loot: 0,
      minLvl: 4,
      drops: [{ id: "meat_scorp", c: 0.8 }, { id: "poison_gland", c: 0.5 }]
    },
    yaoGuai: {
      name: "Yao Guai",
      hp: 180,
      dmg: 32,
      xp: [160, 240],
      loot: 15,
      minLvl: 6,
      drops: [{ id: "meat_yao", c: 0.9 }, { id: "hide_yao", c: 0.8 }, { id: "bone", c: 0.6 }]
    },
    superMutant: {
      name: "Supermutant",
      hp: 200,
      dmg: 30,
      xp: [150, 250],
      loot: 30,
      minLvl: 5,
      drops: [{ id: "pipe_rifle", c: 0.4 }, { id: "ammo", c: 0.8 }, { id: "gunpowder", c: 0.5 }, { id: "caps", c: 1 }]
    },
    deathclaw: {
      name: "Todeskralle",
      hp: 500,
      dmg: 80,
      xp: [500, 800],
      loot: 50,
      minLvl: 10,
      drops: [{ id: "deathclaw_hand", c: 1 }, { id: "leather", c: 1 }, { id: "titanium", c: 0.5 }]
    }
  };
  if (typeof Game !== "undefined") Game.monsters = window.GameData.monsters;

  // src/data/data_minigames.js
  window.MiniGames = {
    active: null,
    // --- HACKING ---
    hacking: {
      words: [],
      password: "",
      attempts: 4,
      logs: [],
      onSuccess: null,
      onFail: null,
      // Wie bei defusal: der Aufrufer (Terminal-Truhe) muss das Ergebnis
      // erfahren. Ohne Rückruf blieb die Truhe zu und inDialog gesperrt.
      init: function(onSuccess, onFail) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.onSuccess = typeof onSuccess === "function" ? onSuccess : null;
        this.onFail = typeof onFail === "function" ? onFail : null;
        const int3 = Game.getStat("INT") || 1;
        const diff = 12 - Math.min(8, int3);
        const wordList = ["PASS", "FAIL", "DATA", "CODE", "HACK", "BIOS", "BOOT", "USER", "ROOT", "WIFI", "LINK", "NODE", "CORE", "DISK", "FILE", "SAVE", "LOAD", "EXIT"];
        this.words = [];
        while (this.words.length < diff) {
          const w = wordList[Math.floor(Math.random() * wordList.length)];
          if (!this.words.includes(w)) {
            this.words.push(w);
          }
        }
        this.password = this.words[Math.floor(Math.random() * this.words.length)];
        this.attempts = 4;
        this.logs = ["> SYSTEM LOCKED", "> ENTER PASSWORD"];
        if (typeof UI.renderHacking === "function") UI.renderHacking();
      },
      checkWord: function(word) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.attempts <= 0) return;
        let likeness = 0;
        for (let i = 0; i < 4; i++) {
          if (word[i] === this.password[i]) likeness++;
        }
        this.logs.unshift(`> ${word}: ${likeness}/4 MATCH`);
        this.attempts--;
        if (word === this.password) {
          this.logs.unshift("> ACCESS GRANTED");
          setTimeout(() => this.end(true), 1e3);
        } else if (this.attempts <= 0) {
          this.logs.unshift("> SYSTEM LOCKOUT");
          setTimeout(() => this.end(false), 1e3);
        }
        if (typeof UI.renderHacking === "function") UI.renderHacking();
      },
      end: function(success) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (success) {
          if (typeof Game.updateQuestProgress === "function") Game.updateQuestProgress("hack", "terminal", 1);
          UI.log("Terminal gehackt!", "text-green-400");
        } else {
          UI.log("Zugriff verweigert.", "text-red-500");
        }
        const rueckruf = success ? this.onSuccess : this.onFail;
        this.onSuccess = null;
        this.onFail = null;
        if (rueckruf) setTimeout(rueckruf, 800);
        else UI.stopMinigame();
      }
    },
    // --- LOCKPICKING ---
    lockpicking: {
      difficulty: "easy",
      lockAngle: 0,
      currentAngle: 0,
      sweetSpot: 0,
      health: 100,
      init: function(diff = "easy") {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.difficulty = diff;
        this.lockAngle = 0;
        this.currentAngle = 0;
        this.health = 100;
        this.sweetSpot = Math.floor(Math.random() * 160) - 80;
        if (typeof UI.renderLockpicking === "function") UI.renderLockpicking(true);
      },
      rotateLock: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        const dist = Math.abs(this.currentAngle - this.sweetSpot);
        const maxRot = Math.max(0, 90 - dist);
        this.lockAngle = maxRot;
        if (dist < 10) {
          this.lockAngle = 90;
          setTimeout(() => this.end(true), 500);
        } else {
          this.health -= 10;
          if (this.health <= 0) {
            Game.removeFromInventory("bobby_pin", 1);
            this.end(false);
          }
        }
        if (typeof UI.renderLockpicking === "function") UI.renderLockpicking();
      },
      releaseLock: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.lockAngle = 0;
        if (typeof UI.renderLockpicking === "function") UI.renderLockpicking();
      },
      end: function(success) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (success) UI.log("Schloss geknackt!", "text-green-400");
        else UI.log("Dietrich abgebrochen!", "text-red-500");
        UI.stopMinigame();
      }
    },
    // --- DICE GAME (3 Dice) ---
    dice: {
      d1: 1,
      d2: 1,
      d3: 1,
      rolling: false,
      onComplete: null,
      init: function(onComplete = null) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.d1 = 1;
        this.d2 = 1;
        this.d3 = 1;
        this.rolling = false;
        this.onComplete = typeof onComplete === "function" ? onComplete : null;
        this.render();
      },
      roll: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.rolling) return;
        this.rolling = true;
        if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("click");
        let rolls = 0;
        const rollInterval = setInterval(() => {
          this.d1 = Math.floor(Math.random() * 6) + 1;
          this.d2 = Math.floor(Math.random() * 6) + 1;
          this.d3 = Math.floor(Math.random() * 6) + 1;
          this.render();
          rolls++;
          if (rolls >= 10) {
            clearInterval(rollInterval);
            this.rolling = false;
            this.finish();
          }
        }, 100);
      },
      finish: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        const sum = this.d1 + this.d2 + this.d3;
        const luck = Game.getStat("LUC") || 1;
        const bonus = Math.floor(luck / 2);
        const total = sum + bonus;
        this.render(total);
        if (typeof Game.gambleLegendaryLoot === "function") {
          Game.gambleLegendaryLoot(total);
        } else {
          UI.log(`Ergebnis: ${total}`, "text-yellow-400");
          Game.state.caps += total * 10;
          Game.saveGame();
        }
        const done = this.onComplete;
        this.onComplete = null;
        setTimeout(() => {
          UI.stopMinigame();
          if (typeof done === "function") done();
        }, 2500);
      },
      render: function(finalResult = null) {
        if (typeof UI.renderDice === "function") UI.renderDice(this, finalResult);
      }
    },
    // --- BOMB DEFUSAL (TIMING) ---
    defusal: {
      round: 1,
      maxRounds: 3,
      cursor: 50,
      direction: 1,
      speed: 1.5,
      zoneStart: 40,
      zoneWidth: 20,
      gameLoop: null,
      isRunning: false,
      onSuccess: null,
      onFail: null,
      // Die Truhe ruft das Minispiel mit ihren Rückrufen auf. Vorher nahm
      // init() keine Argumente - der Aufrufer erfuhr deshalb nie, wie es
      // ausging, und die Truhe blieb für immer zu (docs/BALANCE_BEFUNDE.md,
      // B2). `memory` macht es seit jeher so.
      init: function(onSuccess, onFail) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.onSuccess = typeof onSuccess === "function" ? onSuccess : null;
        this.onFail = typeof onFail === "function" ? onFail : null;
        this.round = 1;
        this.maxRounds = 3;
        this.isRunning = true;
        this.setupRound();
        if (this.gameLoop) clearInterval(this.gameLoop);
        this.gameLoop = setInterval(() => this.update(), 20);
        if (typeof UI.renderDefusal === "function") UI.renderDefusal();
      },
      setupRound: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        const agi = Game.getStat("AGI") || 1;
        const per = Game.getStat("PER") || 1;
        let baseSpeed = 1.5 + this.round * 0.5;
        this.speed = Math.max(0.5, baseSpeed - agi * 0.15);
        let baseWidth = 25 - this.round * 3;
        this.zoneWidth = Math.max(5, baseWidth + per * 2);
        const maxStart = 100 - this.zoneWidth;
        this.zoneStart = Math.floor(Math.random() * maxStart);
        this.cursor = Math.random() < 0.5 ? 0 : 100;
        this.direction = this.cursor === 0 ? 1 : -1;
      },
      update: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.isRunning) return;
        this.cursor += this.speed * this.direction;
        if (this.cursor >= 100) {
          this.cursor = 100;
          this.direction = -1;
        } else if (this.cursor <= 0) {
          this.cursor = 0;
          this.direction = 1;
        }
        if (typeof UI.renderDefusal === "function") UI.renderDefusal();
      },
      cutWire: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.isRunning) return;
        const hit = this.cursor >= this.zoneStart && this.cursor <= this.zoneStart + this.zoneWidth;
        if (hit) {
          if (this.round >= this.maxRounds) {
            this.end(true);
          } else {
            this.round++;
            this.setupRound();
          }
        } else {
          this.end(false);
        }
      },
      end: function(success) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.isRunning = false;
        clearInterval(this.gameLoop);
        if (success) {
          UI.log("Bombe entschärft!", "text-green-400 font-bold");
          Game.gainExp(50);
        } else {
          UI.log("BOOM! Explosion!", "text-red-500 font-bold blink-red");
          if (typeof Game.addRadiation === "function") {
            Game.addRadiation(20);
          } else {
            Game.state.rads = (Game.state.rads || 0) + 20;
          }
          Game.state.hp = Math.max(0, Game.state.hp - 30);
          if (typeof UI.update === "function") UI.update();
        }
        const rueckruf = success ? this.onSuccess : this.onFail;
        this.onSuccess = null;
        this.onFail = null;
        if (rueckruf) setTimeout(rueckruf, 1500);
        else setTimeout(() => UI.stopMinigame(), 1500);
      }
    },
    // --- MEMORY OVERRIDE (CHEST UNLOCK) ---
    memory: {
      sequence: [],
      playerInput: [],
      showing: false,
      activeCell: null,
      onSuccess: null,
      init: function(callback) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.onSuccess = callback;
        this.sequence = [];
        this.playerInput = [];
        this.showing = false;
        this.activeCell = null;
        const int3 = Game.getStat("INT") || 1;
        const len = Math.max(3, 7 - Math.floor(int3 / 3));
        for (let i = 0; i < len; i++) {
          this.sequence.push(Math.floor(Math.random() * 9));
        }
        setTimeout(() => this.playSequence(), 500);
        if (typeof UI.renderMemory === "function") UI.renderMemory();
      },
      playSequence: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.showing = true;
        this.playerInput = [];
        let i = 0;
        const interval = setInterval(() => {
          this.activeCell = this.sequence[i];
          if (typeof UI.renderMemory === "function") UI.renderMemory();
          setTimeout(() => {
            this.activeCell = null;
            if (typeof UI.renderMemory === "function") UI.renderMemory();
          }, 400);
          i++;
          if (i >= this.sequence.length) {
            clearInterval(interval);
            setTimeout(() => {
              this.showing = false;
              if (typeof UI.renderMemory === "function") UI.renderMemory();
              UI.log("Code wiederholen...", "text-blue-400");
            }, 500);
          }
        }, 800);
      },
      input: function(idx) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.showing) return;
        this.playerInput.push(idx);
        this.activeCell = idx;
        if (typeof UI.renderMemory === "function") UI.renderMemory();
        setTimeout(() => {
          this.activeCell = null;
          if (typeof UI.renderMemory === "function") UI.renderMemory();
        }, 150);
        const currentStep = this.playerInput.length - 1;
        if (this.playerInput[currentStep] !== this.sequence[currentStep]) {
          this.end(false);
          return;
        }
        if (this.playerInput.length === this.sequence.length) {
          setTimeout(() => this.end(true), 300);
        }
      },
      end: function(success) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (success) {
          UI.log("Sicherheitssperre deaktiviert!", "text-green-400 font-bold");
          if (this.onSuccess) this.onSuccess();
        } else {
          UI.log("FEHLER! Alarm ausgelöst!", "text-red-500 font-bold");
          UI.shakeView();
          if (Game.state.hp) Game.state.hp = Math.max(1, Game.state.hp - 10);
          UI.update();
        }
        setTimeout(() => UI.stopMinigame(), 1500);
      }
    }
  };

  // src/multiplayer/guest-save.mjs
  var PERSONAL_FIELDS = Object.freeze([
    "inventory",
    "equip",
    "hp",
    "maxHp",
    "xp",
    "lvl",
    "caps",
    "ammo",
    "stats",
    "statPoints",
    "perkPoints",
    "perks",
    "rads",
    "kills",
    "buffs",
    "activeQuests",
    "completedQuests",
    "quests",
    "trackedQuestId",
    "knownRecipes"
  ]);
  function copy(value) {
    return JSON.parse(JSON.stringify(value));
  }
  function checkState(state) {
    if (!state || typeof state !== "object" || Array.isArray(state) || !Number.isInteger(state.saveSlot) || state.saveSlot < 0 || state.saveSlot > 4 || typeof state.playerName !== "string" || !state.playerName || !state.worldSeed || !state.sector || !state.player) {
      throw new Error("Ungültiger Gast-Spielstand; Zusammenführung abgebrochen.");
    }
  }
  function captureHome(state) {
    checkState(state);
    if (state.isGameOver) throw new Error("Ein beendeter Charakter kann nicht beitreten.");
    return copy(state);
  }
  function mergeGuestProgress(home, guest) {
    checkState(home);
    checkState(guest);
    if (home.saveSlot !== guest.saveSlot || home.playerName !== guest.playerName || home.isGameOver || guest.isGameOver) {
      throw new Error("Charakter gewechselt oder beendet; Zusammenführung abgebrochen.");
    }
    const result = copy(home);
    for (const key6 of PERSONAL_FIELDS) {
      if (Object.hasOwn(guest, key6) && guest[key6] !== void 0) result[key6] = copy(guest[key6]);
    }
    return result;
  }

  // src/guest-projection.js
  window.CoopGuestProjection = Object.freeze({ captureHome, mergeGuestProgress });

  // src/coop-input-guard.js
  window.CoopInputGuard = (() => {
    let token = null, overlay = null, previousFocus = null;
    const blocked = [
      "keydown",
      "keyup",
      "keypress",
      "click",
      "dblclick",
      "pointerdown",
      "pointerup",
      "pointermove",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchmove",
      "touchend",
      "touchcancel",
      "submit",
      "contextmenu"
    ];
    const intercept = (event) => {
      if (!token) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
    };
    for (const type of blocked) window.addEventListener(type, intercept, { capture: true, passive: false });
    const hold = (emergency) => {
      if (token) throw new Error("Eingabesicherung bereits aktiv.");
      const state = window.Game && window.Game.state;
      if (!emergency && (!state || state.view !== "map" || !state.player || state.inDialog || state.enemy || state.isGameOver || state.dungeonLevel))
        throw new Error("Weltwechsel nur auf der freien Karte möglich.");
      if (!document.body) throw new Error("Eingabesicherung nicht verfügbar.");
      const ui = window.UI;
      if (ui && ui.touchState && (ui.touchState.active || ui.touchState.timer)) {
        if (typeof ui.stopJoystick !== "function") throw new Error("Touchsteuerung nicht gestoppt.");
        ui.stopJoystick();
        if (ui.touchState.active || ui.touchState.timer) throw new Error("Touchsteuerung nicht gestoppt.");
      }
      previousFocus = document.activeElement;
      overlay = document.createElement("div");
      overlay.className = "coop-transition-lock";
      overlay.tabIndex = -1;
      overlay.setAttribute("role", "status");
      overlay.setAttribute("aria-live", "polite");
      overlay.textContent = emergency ? "GAST-SPEICHERUNG UNTERBROCHEN – SICHERUNG AKTIV" : "VERBINDUNG ZUM TRUPP WIRD VORBEREITET …";
      document.body.appendChild(overlay);
      token = Object.freeze({});
      try {
        overlay.focus();
      } catch (_) {
      }
      return token;
    };
    return Object.freeze({
      isLocked: () => token !== null,
      lock: () => hold(false),
      lockEmergency: () => hold(true),
      unlock: (proof) => {
        if (!token || proof !== token) throw new Error("Ungültige Eingabe-Freigabe.");
        const focus = previousFocus;
        if (overlay) overlay.remove();
        overlay = null;
        previousFocus = null;
        token = null;
        try {
          if (focus && focus.isConnected && typeof focus.focus === "function") focus.focus();
        } catch (_) {
        }
      }
    });
  })();

  // src/coop-walk-action-guard.js
  window.CoopWalkActionGuard = (() => {
    let token = null, canRelease = null, generation = 0;
    return Object.freeze({
      isBlocked: () => token !== null,
      generation: () => generation,
      acquire: (options) => {
        if (token) throw new Error("Trupp-Aktionssperre bereits aktiv.");
        const state = window.Game?.state;
        if (!options || typeof options.canRelease !== "function" || !state || state.view !== "map" || !state.player || state.enemy || state.inDialog || state.dungeonLevel || state.isGameOver || window.MiniGames?.active || window.MiniGames?.dice?.rolling || window.MiniGames?.defusal?.isRunning || window.Tutorial?.offen || window.Tutorial?.aktionLaeuft)
          throw new Error("Trupp-Aktionssperre nicht bereit.");
        canRelease = options.canRelease;
        token = Object.freeze({});
        generation++;
        return token;
      },
      release: (proof) => {
        if (!token || token !== proof) throw new Error("Ungültige Trupp-Aktionsfreigabe.");
        const permitted = canRelease();
        if (permitted && typeof permitted.then === "function") Promise.resolve(permitted).catch(() => {
        });
        if (permitted !== true) throw new Error("Trupp-Aktionsfreigabe nicht bestätigt.");
        token = null;
        canRelease = null;
        generation++;
      }
    });
  })();

  // src/coop-guest-save-bridge.js
  window.CoopGuestSaveBridge = (() => {
    let token = null, transition = null, generation = 0;
    return Object.freeze({
      attach: (candidate) => {
        if (token || !candidate || candidate.phase !== "active" || typeof candidate.checkpoint !== "function" || !window.CoopSaveGuard || !window.CoopSaveGuard.isLocked()) throw new Error("Gast-Savebrücke nicht bereit.");
        transition = candidate;
        token = Object.freeze({});
        generation++;
        return token;
      },
      generation: () => generation,
      isActive: () => !!(token && transition && transition.phase === "active" && window.CoopSaveGuard && window.CoopSaveGuard.isLocked()),
      checkpoint: () => {
        if (!token || !transition || transition.phase !== "active" || !window.CoopSaveGuard || !window.CoopSaveGuard.isLocked())
          throw new Error("Gast-Savebrücke nicht aktiv.");
        const result = transition.checkpoint();
        if (!result || typeof result.then !== "function") throw new Error("Cloud-Bestätigung fehlt.");
        return result;
      },
      detach: (proof) => {
        if (!token || proof !== token) throw new Error("Ungültige Gast-Savebrücke.");
        token = null;
        transition = null;
        generation++;
      }
    });
  })();

  // src/coop-reload-barrier.js
  window.CoopReloadBarrier = Object.freeze({
    isBlocked: () => {
      try {
        return window.localStorage.getItem("pipboy.coop.guest-recovery.v1") !== null;
      } catch (_) {
        return true;
      }
    }
  });

  // src/network.js
  window.CoopSaveGuard = (() => {
    let token = null, generation = 0, binding = null;
    return Object.freeze({
      isLocked: () => token !== null,
      generation: () => generation,
      lock: () => {
        if (token !== null) throw new Error("Speicherschutz bereits aktiv.");
        generation++;
        token = Object.freeze({});
        return token;
      },
      bindHome: (proof) => {
        if (token === null || proof !== token || binding) throw new Error("Ungültige Speicherschutz-Bindung.");
        const network = window.Network, state = window.Game && window.Game.state, projection = window.CoopGuestProjection;
        if (!projection || typeof projection.captureHome !== "function" || typeof projection.mergeGuestProgress !== "function" || !network || !network.active || !network.myId || !network.sessionId || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== network.myId) throw new Error("Gast-Speicherschutz nicht bereit.");
        const home = projection.captureHome(state);
        binding = { uid: network.myId, session: network.sessionId, home, projection, baseRevision: network.saveRevision };
      },
      project: (proof, slot, state) => {
        const network = window.Network, current = window.Game && window.Game.state;
        if (token === null || proof !== token || !binding) throw new Error("Speicherschutz aktiv.");
        if (!network || !network.active || network.myId !== binding.uid || network.sessionId !== binding.session || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== binding.uid || !current || current.saveSlot !== binding.home.saveSlot || current.playerName !== binding.home.playerName || current.isGameOver || slot !== binding.home.saveSlot) throw new Error("Sitzung oder Charakter geändert.");
        return binding.projection.mergeGuestProgress(binding.home, state);
      },
      noteConfirmed: (proof, slot, state, revision) => {
        if (token !== null && proof === token && binding && slot === binding.home.saveSlot && (!binding.confirmed || revision > binding.confirmed.revision))
          binding.confirmed = { revision, state: JSON.parse(JSON.stringify(state)) };
      },
      releaseHome: async (proof) => {
        if (token === null || proof !== token || !binding) throw new Error("Ungültige Speicherschutz-Freigabe.");
        const network = window.Network, captured = binding;
        const stable7 = (value) => JSON.stringify(value, function(key7, item) {
          if (!item || typeof item !== "object" || Array.isArray(item)) return item;
          return Object.fromEntries(Object.keys(item).sort().map((k) => [k, item[k]]));
        });
        const check = () => {
          if (binding !== captured || token !== proof) throw new Error("Speicherschutz geändert.");
          const state = window.Game && window.Game.state;
          const expected = window.CoopSaveGuard.project(proof, captured.home.saveSlot, state);
          if (stable7(state) !== stable7(expected)) throw new Error("Heimatwelt noch nicht wiederhergestellt.");
        };
        check();
        await network.flushSavesForSlot(captured.home.saveSlot);
        check();
        const key6 = JSON.stringify([captured.uid, captured.session, String(captured.home.saveSlot)]);
        const outcome = network.saveOutcomes.get(key6);
        if (!outcome || !(outcome.saved > captured.baseRevision) || !captured.confirmed || captured.confirmed.revision !== outcome.started || captured.confirmed.revision !== outcome.saved || stable7(window.Game.state) !== stable7(captured.confirmed.state))
          throw new Error("Aktueller Heimatstand nicht bestätigt.");
        binding = null;
        token = null;
      },
      // Nur experimenteller Slotjournal-Pfad, nicht im Produktivfluss
      // aktiviert. Ein Callback und ein lokaler Beleg sind kein Beweis für
      // einen vertrauenswürdigen Server oder vollständige Geräteexklusivität.
      // Nach unklarer Serverantwort bleiben lokale Sperren aktiv, auch wenn
      // der Server die Freigabe möglicherweise schon durchgeführt hat.
      releaseJournalHome: async (proof, expected, releaseSlot) => {
        if (token === null || proof !== token || !binding || !expected || typeof releaseSlot !== "function" || !Number.isInteger(expected.slot) || !/^[a-f0-9]{32}$/.test(expected.lockId) || !/^[a-f0-9]{64}$/.test(expected.digest))
          throw new Error("Slotjournal-Freigabe nicht bereit.");
        const network = window.Network, captured = binding;
        const stable7 = (value) => JSON.stringify(value, function(key6, item) {
          return item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map((k) => [k, item[k]])) : item;
        });
        const check = () => {
          if (binding !== captured || token !== proof || !window.CoopInputGuard?.isLocked() || !window.CoopWalkActionGuard?.isBlocked() || !network.active || network.myId !== captured.uid || network.sessionId !== captured.session || network.auth?.currentUser?.uid !== captured.uid || expected.slot !== captured.home.saveSlot) throw new Error("Slotjournal-Freigabe nicht geschützt.");
          const state = window.Game && window.Game.state, projected = window.CoopSaveGuard.project(proof, expected.slot, state);
          if (stable7(state) !== stable7(projected)) throw new Error("Heimatwelt noch nicht wiederhergestellt.");
          return stable7(state);
        };
        const before = check();
        await network.flushSavesForSlot(expected.slot);
        if (check() !== before) throw new Error("Heimatstand vor Freigabe geändert.");
        const result = await releaseSlot();
        if (!result || result.status !== "released" || result.slot !== expected.slot || result.lockId !== expected.lockId || result.digest !== expected.digest)
          throw new Error("Slotfreigabe nicht bestätigt.");
        if (check() !== before) throw new Error("Heimatstand während Freigabe geändert.");
        binding = null;
        token = null;
      },
      unlock: (proof) => {
        if (token === null || proof !== token || binding) throw new Error("Ungültige Speicherschutz-Freigabe.");
        token = null;
      }
    });
  })();
  var Network2 = window.Network = {
    db: null,
    auth: null,
    myId: null,
    myDisplayName: null,
    otherPlayers: {},
    active: false,
    heartbeatInterval: null,
    sessionId: null,
    sessionRef: null,
    sessionListener: null,
    sessionLost: false,
    serverTimeOffset: 0,
    SESSION_STALE_MS: 5 * 60 * 1e3,
    pendingSaves: /* @__PURE__ */ new Set(),
    // Für eine spätere sichere Gastwelt: Abschluss und Fehler jedes Cloud-
    // Saves werden bis zu einem nachfolgenden bestätigten Save gemerkt.
    pendingSaveMeta: /* @__PURE__ */ new Map(),
    saveRevision: 0,
    saveOutcomes: /* @__PURE__ */ new Map(),
    // Nur dieser JS-Kontext: bekannte Aktivitäten desselben Account-Slots
    // bleiben über Loginwechsel hinweg sichtbar. Kein dauerhafter Serverlock.
    saveSlotActivity: /* @__PURE__ */ new Map(),
    config: {
      apiKey: "AIzaSyCgSK4nJ3QOVMBd7m9RSmURflSRWN4ejBY",
      authDomain: "pipboy-rpg.firebaseapp.com",
      databaseURL: "https://pipboy-rpg-default-rtdb.europe-west1.firebasedatabase.app",
      projectId: "pipboy-rpg",
      storageBucket: "pipboy-rpg.firebasestorage.app",
      messagingSenderId: "1023458799306",
      appId: "1:1023458799306:web:2d8c1abc23b02beac14e33",
      measurementId: "G-DYGLZTMWWT"
    },
    init: function() {
      this.active = true;
      if (typeof firebase === "undefined") {
        this.active = false;
        if (typeof window !== "undefined" && typeof window.pruefeNetzwerk === "function") {
          window.pruefeNetzwerk();
        }
        return;
      }
      if (!this.db) {
        try {
          if (!firebase.apps.length) firebase.initializeApp(this.config);
          this.db = firebase.database();
          this.auth = firebase.auth();
          this.auth.onAuthStateChanged((user) => {
            if (!user && this.myId) {
              console.warn("Session expired or logged out.");
              this.disconnect();
              if (typeof UI !== "undefined" && UI.logout) {
                UI.logout("VERBINDUNG GETRENNT");
              }
            }
          });
        } catch (e) {
          console.error("Firebase Init Error:", e);
          this.active = false;
        }
      }
    },
    register: async function(email, password, name) {
      this.init();
      if (!this.active) throw new Error("Netzwerk nicht aktiv (Init Failed)");
      const isFree = await this.checkNameAvailability(name);
      if (!isFree) throw new Error("Dieser Name ist bereits vergeben (Charakter lebt noch).");
      try {
        const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        await user.updateProfile({ displayName: name });
        this.myId = user.uid;
        this.myDisplayName = name;
        await this.acquireSession(user.uid);
        return {};
      } catch (e) {
        throw new Error(this.fehlerText(e));
      }
    },
    // Firebase-Fehlercodes in verständliche Sätze. Bewusst hier gebündelt:
    // der Login zeigt nur noch `error.message`, und die stammte vorher
    // ungefiltert aus dem fremden Skript.
    fehlerText: function(e) {
      const code = e && e.code || "";
      const tabelle = {
        "auth/network-request-failed": "Kein Netz. Bitte Verbindung prüfen.",
        "auth/invalid-email": "Die E-Mail-Adresse ist ungültig.",
        "auth/user-not-found": "Kein Account mit dieser E-Mail.",
        "auth/wrong-password": "Passwort falsch.",
        "auth/invalid-credential": "E-Mail oder Passwort falsch.",
        "auth/too-many-requests": "Zu viele Versuche. Bitte kurz warten.",
        "auth/email-already-in-use": "Diese E-Mail ist schon registriert.",
        "auth/weak-password": "Das Passwort ist zu kurz (min. 6 Zeichen).",
        "auth/operation-not-allowed": "Anmeldung ist für dieses Projekt gesperrt."
      };
      if (tabelle[code]) return tabelle[code];
      const roh = e && e.message || String(e);
      return `Anmeldung fehlgeschlagen (${code || "unbekannt"}).`;
    },
    serverNow: function() {
      return Date.now() + (Number.isFinite(this.serverTimeOffset) ? this.serverTimeOffset : 0);
    },
    refreshServerTimeOffset: async function() {
      if (!this.db || typeof this.db.ref !== "function") return this.serverTimeOffset || 0;
      let timer = null;
      try {
        const snap = await Promise.race([
          this.db.ref(".info/serverTimeOffset").once("value"),
          new Promise((resolve) => {
            timer = setTimeout(() => resolve(null), 1500);
          })
        ]);
        const val = snap && typeof snap.val === "function" ? snap.val() : null;
        if (typeof val === "number" && Number.isFinite(val)) this.serverTimeOffset = val;
      } catch (_) {
      } finally {
        if (timer) clearTimeout(timer);
      }
      return this.serverTimeOffset || 0;
    },
    tabSessionKey: function(uid) {
      return uid ? `pipboy.session.${uid}` : null;
    },
    getTabSessionId: function(uid) {
      try {
        const key6 = this.tabSessionKey(uid);
        return key6 && typeof sessionStorage !== "undefined" ? sessionStorage.getItem(key6) : null;
      } catch (_) {
        return null;
      }
    },
    setTabSessionId: function(uid, id7) {
      try {
        const key6 = this.tabSessionKey(uid);
        if (!key6 || typeof sessionStorage === "undefined") return;
        if (id7) sessionStorage.setItem(key6, id7);
        else sessionStorage.removeItem(key6);
      } catch (_) {
      }
    },
    clearTabSessionId: function(uid, expectedId) {
      try {
        const key6 = this.tabSessionKey(uid);
        if (!key6 || typeof sessionStorage === "undefined") return;
        if (!expectedId || sessionStorage.getItem(key6) === expectedId) sessionStorage.removeItem(key6);
      } catch (_) {
      }
    },
    formatSessionAge: function(ageMs) {
      if (!Number.isFinite(ageMs) || ageMs < 6e4) return "gerade eben";
      const mins = Math.max(1, Math.round(ageMs / 6e4));
      return `vor ca. ${mins} Min.`;
    },
    // Eine Session wird per Transaktion übernommen. Frische Sitzungen eines
    // anderen Tabs/Geräts fragen nach; verwaiste Sitzungen (>= 5 Min ohne
    // Heartbeat) und Reloads desselben Tabs (sessionStorage) übernehmen still.
    acquireSession: async function(uid) {
      const ref = this.db.ref("sessions/" + uid);
      const id7 = this.db.ref().push().key;
      await this.refreshServerTimeOffset();
      const keepCached = () => {
      };
      ref.on("value", keepCached);
      let result;
      try {
        const initial = (await ref.once("value")).val();
        const ownTabSession = this.getTabSessionId(uid);
        const isSameTab = Boolean(initial && initial.id && ownTabSession && initial.id === ownTabSession);
        const lastSeen = initial && typeof initial.lastSeen === "number" && Number.isFinite(initial.lastSeen) ? initial.lastSeen : null;
        const ageMs = lastSeen !== null ? Math.max(0, this.serverNow() - lastSeen) : Infinity;
        const isStale = Boolean(initial && initial.id && ageMs >= this.SESSION_STALE_MS);
        const busy = Boolean(initial && initial.id && !isSameTab && !isStale);
        if (busy && !await window.PipDialog.confirm({
          titel: "SITZUNG AKTIV",
          text: `Dieser Account war ${this.formatSessionAge(ageMs)} bereits auf einem anderen Gerät/Tab verbunden. Möchtest du die bestehende Sitzung ersetzen? Noch nicht gespeicherter Fortschritt kann verloren gehen.`,
          bestaetigen: "SITZUNG ERSETZEN",
          abbrechen: "ABBRECHEN"
        })) {
          throw new Error("Anmeldung abgebrochen. Die bestehende Sitzung bleibt aktiv.");
        }
        const initialId = initial && initial.id || null;
        const now = this.serverNow();
        result = await ref.transaction((current) => {
          if ((current && current.id || null) !== initialId) return;
          return { id: id7, lastSeen: now };
        }, void 0, false);
      } finally {
        ref.off("value", keepCached);
      }
      if (!result.committed) throw new Error("Die Sitzung hat sich geändert. Bitte erneut anmelden.");
      this.sessionId = id7;
      this.sessionRef = ref;
      this.sessionLost = false;
      this.setTabSessionId(uid, id7);
      this.sessionListener = (snap) => {
        if (!this.sessionId || snap.val() && snap.val().id === this.sessionId) return;
        const oldId = this.sessionId;
        this.sessionLost = true;
        this.sessionId = null;
        this.clearTabSessionId(uid, oldId);
        if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
        if (typeof Game !== "undefined" && Game.saveTimer) {
          clearTimeout(Game.saveTimer);
          Game.saveTimer = null;
          if (!window.CoopSaveGuard || !window.CoopSaveGuard.isLocked()) Game.isDirty = false;
        }
        if (typeof UI !== "undefined" && UI.logout) UI.logout("SITZUNG AUF EINEM ANDEREN GERÄT ERSETZT", true);
      };
      ref.on("value", this.sessionListener);
      if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = setInterval(() => this.sendHeartbeat(), 5e3);
    },
    login: async function(email, password) {
      this.init();
      if (!this.active) throw new Error("Verbindung zu Vault-Tec unterbrochen. Spiel ohne Anmeldung möglich.");
      try {
        const user = (await this.auth.signInWithEmailAndPassword(email, password)).user;
        this.myId = user.uid;
        this.myDisplayName = user.displayName || "Unknown";
        await this.acquireSession(user.uid);
        const snapshot = await this.db.ref("saves/" + user.uid).once("value");
        const saves = snapshot.val() || {};
        for (const key6 of Object.keys(saves)) if (saves[key6] && saves[key6]._deleted) delete saves[key6];
        return saves;
      } catch (e) {
        if (this.sessionId) await this.disconnect();
        if (e.code) throw new Error(this.fehlerText(e));
        throw e;
      }
    },
    checkNameAvailability: async function(charName) {
      if (!this.db || !charName) return true;
      const safeName = charName.replace(/[.#$\[\]]/g, "_");
      const ref = this.db.ref(`leaderboard/${safeName}`);
      const snap = await ref.once("value");
      if (snap.exists()) {
        const val = snap.val();
        if (val.status === "alive") return false;
      }
      return true;
    },
    updateHighscore: function(gameState) {
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (!this.active || !this.myId || !gameState || !this.auth.currentUser) return;
      const safeName = (gameState.playerName || "Unknown").replace(/[.#$\[\]]/g, "_");
      const entry = {
        name: gameState.playerName || "Unknown",
        lvl: gameState.lvl,
        kills: gameState.kills || 0,
        xp: gameState.xp + gameState.lvl * 1e3,
        status: "alive",
        owner: this.myId,
        timestamp: Date.now()
      };
      this.db.ref(`leaderboard/${safeName}`).update(entry).catch((e) => {
      });
    },
    // --- NEU: SICHERER TODES-EINTRAG (RIP LOGIK) ---
    registerDeath: function(gameState) {
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (!this.active || !gameState || !this.auth.currentUser) return;
      const safeName = (gameState.playerName || "Unknown").replace(/[.#$\[\]]/g, "_");
      const ts = Date.now();
      const deadSafeName = safeName + "_RIP_" + ts;
      const entry = {
        name: gameState.playerName || "Unknown",
        // Der Anzeigename bleibt sauber!
        lvl: gameState.lvl,
        kills: gameState.kills || 0,
        xp: gameState.xp + gameState.lvl * 1e3,
        status: "dead",
        owner: this.myId,
        deathTime: ts
      };
      this.db.ref(`leaderboard/${deadSafeName}`).set(entry).catch((e) => console.error(e));
      this.db.ref(`leaderboard/${safeName}`).remove().catch((e) => console.error(e));
    },
    getHighscores: async function() {
      if (!this.active) return [];
      const snap = await this.db.ref("leaderboard").once("value");
      const list = [];
      snap.forEach((child) => {
        list.push(child.val());
      });
      return list;
    },
    saveToSlot: function(slotIndex, gameState, protection) {
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() && !(window.CoopSaveGuard && window.CoopSaveGuard.isLocked())) throw new Error("Gast-Wiederherstellung erforderlich.");
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
        gameState = window.CoopSaveGuard.project(protection, slotIndex, gameState);
      } else if (protection !== void 0) throw new Error("Speicherschutz nicht aktiv.");
      if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId) return;
      const uid = this.myId, session = this.sessionId;
      const key6 = JSON.stringify([uid, session, String(slotIndex)]);
      const seq = ++this.saveRevision;
      const slotKey = JSON.stringify([uid, String(slotIndex)]);
      const activity = this.saveSlotActivity.get(slotKey) || { started: 0, sessions: /* @__PURE__ */ new Map(), confirmed: /* @__PURE__ */ new Map() };
      activity.started = seq;
      activity.sessions.set(session, seq);
      this.saveSlotActivity.set(slotKey, activity);
      const slotOverlaps = [...this.pendingSaveMeta.values()].some((meta) => meta.slotKey === slotKey);
      const outcome = this.saveOutcomes.get(key6) || { started: 0, ok: 0, failed: 0 };
      outcome.started = seq;
      this.saveOutcomes.set(key6, outcome);
      const overlapping = [...this.pendingSaveMeta.values()].filter((meta) => meta.key === key6);
      if (overlapping.length) outcome.needsOrderedSaveAfter = seq;
      if (overlapping.some((meta) => meta.kind === "delete")) outcome.needsSaveAfter = seq;
      let saveObj;
      try {
        saveObj = JSON.parse(JSON.stringify(gameState));
        saveObj._userEmail = this.auth.currentUser.email || null;
        saveObj._lastSeen = Date.now();
        saveObj._session = session;
      } catch (e) {
        outcome.failed = Math.max(outcome.failed, seq);
        throw e;
      }
      let operation;
      try {
        operation = this.db.ref(`saves/${uid}/${slotIndex}`).set(saveObj);
      } catch (e) {
        outcome.failed = Math.max(outcome.failed, seq);
        throw e;
      }
      this.pendingSaves.add(operation);
      this.pendingSaveMeta.set(operation, { key: key6, slotKey, session, seq });
      operation.then(() => {
        outcome.ok = Math.max(outcome.ok, seq);
        outcome.saved = Math.max(outcome.saved || 0, seq);
        if (!slotOverlaps) activity.confirmed.set(session, Math.max(activity.confirmed.get(session) || 0, seq));
        if (protection !== void 0 && window.CoopSaveGuard)
          window.CoopSaveGuard.noteConfirmed(protection, slotIndex, gameState, seq);
        const state = window.Game && window.Game.state;
        if (this.active && this.myId === uid && this.sessionId === session && this.auth && this.auth.currentUser && this.auth.currentUser.uid === uid && state && !state.isGameOver && String(state.saveSlot) === String(slotIndex) && state.playerName === saveObj.playerName && window.Social && typeof window.Social.automatischRegistrieren === "function") {
          window.Social.automatischRegistrieren().catch((e) => console.warn("Namensregistrierung:", e));
        }
      }, (e) => {
        outcome.failed = Math.max(outcome.failed, seq);
        console.error("Save Error:", e);
        if (typeof UI !== "undefined" && UI.log) UI.log("CLOUD-SPEICHERN FEHLGESCHLAGEN", "text-red-500");
      }).finally(() => {
        this.pendingSaves.delete(operation);
        this.pendingSaveMeta.delete(operation);
      });
      return operation;
    },
    // Barriere für einen einzelnen Account/Slot und dessen aktuelle Sitzung.
    // Der Aufrufer muss währenddessen Aktionen und neue Saves unterbinden:
    // falls trotzdem ein neuer Schreibvorgang beginnt, schlägt die Barriere fehl.
    // Ein bereits abgeschlossener Fehler bleibt relevant, bis ein späterer Save
    // desselben Slots bestätigt wurde. Ein lokaler Cache zählt nicht als Erfolg.
    flushSavesForSlot: async function(slotIndex) {
      if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId)
        throw new Error("Keine aktive Online-Sitzung.");
      const uid = this.myId, session = this.sessionId;
      const key6 = JSON.stringify([uid, session, String(slotIndex)]);
      const outcome = this.saveOutcomes.get(key6) || { started: 0, ok: 0, failed: 0 };
      const slotKey = JSON.stringify([uid, String(slotIndex)]);
      const activity = this.saveSlotActivity.get(slotKey);
      const slotRevision = activity ? activity.started : 0;
      const revision = outcome.started;
      const pendingEntries = [...this.pendingSaveMeta.entries()].filter(([, meta]) => meta.slotKey === slotKey);
      if (pendingEntries.some(([, meta]) => meta.session !== session))
        throw new Error("Ältere Sitzung hat einen offenen Slotvorgang.");
      const pending = pendingEntries.map(([promise]) => promise);
      await Promise.allSettled(pending);
      if (!this.active || this.myId !== uid || this.sessionId !== session || !this.auth.currentUser || this.auth.currentUser.uid !== uid)
        throw new Error("Sitzung während des Speicherns geändert.");
      if ((this.saveOutcomes.get(key6) || outcome).started !== revision || (this.saveSlotActivity.get(slotKey)?.started || 0) !== slotRevision)
        throw new Error("Während der Speicherprüfung wurde erneut gespeichert.");
      if (activity) {
        const foreign = Math.max(0, ...[...activity.sessions].filter(([id7]) => id7 !== session).map(([, seq]) => seq));
        if (foreign && (activity.confirmed.get(session) || 0) <= foreign)
          throw new Error("Slotvorgang einer anderen Sitzung benötigt einen späteren bestätigten Save.");
      }
      if (outcome.failed > outcome.ok) throw new Error("Cloud-Speicherung nicht bestätigt. Bitte erneut speichern.");
      if ((outcome.needsSaveAfter || 0) >= (outcome.saved || 0) && outcome.needsSaveAfter)
        throw new Error("Slot wurde gelöscht oder die Löschung war gleichzeitig aktiv.");
      if ((outcome.needsOrderedSaveAfter || 0) >= (outcome.saved || 0) && outcome.needsOrderedSaveAfter)
        throw new Error("Überlappende Cloud-Saves: späteren bestätigten Save abwarten.");
    },
    // Auch Löschvorgänge gehören in die Slot-Barriere. Sie beginnen mit einem
    // asynchronen Lesen und könnten sonst nach flushSavesForSlot noch schreiben.
    // Ein Tombstone trägt den ursprünglich erfassten Sitzungsmarker.
    deleteSlot: function(slotIndex) {
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return Promise.reject(new Error("Gast-Wiederherstellung erforderlich."));
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return Promise.reject(new Error("Speicherschutz aktiv."));
      if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId)
        return Promise.reject(new Error("Keine aktive Sitzung"));
      const uid = this.myId, session = this.sessionId;
      const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
      const key6 = JSON.stringify([uid, session, String(slotIndex)]);
      const seq = ++this.saveRevision;
      const slotKey = JSON.stringify([uid, String(slotIndex)]);
      const activity = this.saveSlotActivity.get(slotKey) || { started: 0, sessions: /* @__PURE__ */ new Map(), confirmed: /* @__PURE__ */ new Map() };
      activity.started = seq;
      activity.sessions.set(session, seq);
      this.saveSlotActivity.set(slotKey, activity);
      const outcome = this.saveOutcomes.get(key6) || { started: 0, ok: 0, failed: 0 };
      outcome.started = seq;
      outcome.needsSaveAfter = seq;
      this.saveOutcomes.set(key6, outcome);
      const operation = (async () => {
        const ref = this.db.ref(`saves/${uid}/${slotIndex}`);
        const save = (await ref.once("value")).val();
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() || window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration))
          throw new Error("Speicherschutz aktiv oder zwischenzeitlich geändert.");
        if (!this.active || this.myId !== uid || this.sessionId !== session || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== uid)
          throw new Error("Sitzung während der Löschung geändert.");
        await ref.set({ _deleted: true, _session: session });
        if (save && save.playerName) {
          const safeName = save.playerName.replace(/[.#$\[\]]/g, "_");
          const lbRef = this.db.ref(`leaderboard/${safeName}`);
          const entry = (await lbRef.once("value")).val();
          if (entry && entry.status === "alive") {
            const ts = Date.now();
            await this.db.ref(`leaderboard/${safeName}_RIP_${ts}`).set({ ...entry, status: "dead", deathTime: ts });
            await lbRef.remove();
          }
        }
      })();
      this.pendingSaves.add(operation);
      this.pendingSaveMeta.set(operation, { key: key6, slotKey, session, seq, kind: "delete" });
      operation.then(() => {
        outcome.ok = Math.max(outcome.ok, seq);
      }, () => {
        outcome.failed = Math.max(outcome.failed, seq);
      }).finally(() => {
        this.pendingSaves.delete(operation);
        this.pendingSaveMeta.delete(operation);
      });
      return operation;
    },
    save: function(gameState) {
      if (typeof Game !== "undefined" && Game.state && Game.state.saveSlot !== void 0) {
        return this.saveToSlot(Game.state.saveSlot, gameState);
      } else {
        console.error("No Save Slot defined!");
      }
    },
    deleteSave: function() {
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
      if (!this.active || !this.myId) return;
      if (typeof Game !== "undefined" && Game.state && Game.state.saveSlot !== void 0) {
        this.deleteSlot(Game.state.saveSlot);
      }
    },
    startPresence: function() {
      if (!this.myId || !this.sessionId || !this.auth.currentUser) return;
      this.db.ref("players").on("value", (snapshot) => {
        if (!this.active) return;
        const rawData = snapshot.val() || {}, cleanData = {}, now = this.serverNow();
        for (const pid in rawData) {
          if (pid === this.myId) continue;
          const p = rawData[pid];
          if (!p.lastSeen || now - p.lastSeen > 12e4) continue;
          cleanData[p.name || pid] = p;
        }
        this.otherPlayers = cleanData;
        if (typeof UI !== "undefined") {
          const el = document.getElementById("val-players");
          if (el) el.textContent = `${Object.keys(cleanData).length + 1}`;
          if (UI.els.spawnScreen && UI.els.spawnScreen.style.display !== "none") UI.renderSpawnList(cleanData);
          UI.updatePlayerList();
        }
        if (typeof Game !== "undefined" && Game.state && Game.draw) Game.draw();
      });
      if (typeof UI !== "undefined") UI.setConnectionState("online");
      this.sendHeartbeat();
    },
    disconnect: async function() {
      const ref = this.sessionRef, id7 = this.sessionId, uid = this.myId;
      this.sessionId = null;
      this.clearTabSessionId(uid, id7);
      if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
      const listener = this.sessionListener;
      this.sessionRef = null;
      this.sessionListener = null;
      if (this.db) this.db.ref("players").off();
      if (id7 && ref) {
        await Promise.race([Promise.allSettled([...this.pendingSaves]), new Promise((resolve) => setTimeout(resolve, 3e3))]);
        try {
          await Promise.race([
            ref.transaction((current) => current && current.id === id7 ? null : void 0, void 0, false),
            new Promise((resolve) => setTimeout(resolve, 3e3))
          ]);
        } catch (e) {
          console.error("Sitzung konnte nicht freigegeben werden", e);
        }
      }
      if (ref && listener) ref.off("value", listener);
      this.active = false;
      this.myId = null;
    },
    sendHeartbeat: function() {
      if (!this.active || !this.myId || !this.sessionId || !this.auth.currentUser) return;
      const id7 = this.sessionId;
      const now = this.serverNow();
      this.sessionRef.transaction((current) => current && current.id === id7 ? { ...current, lastSeen: now } : void 0, void 0, false).catch((e) => console.error("Session heartbeat:", e));
      if (typeof Game !== "undefined" && Game.state && !Game.state.isGameOver && Game.state.player && Game.state.sector) {
        this.db.ref("players/" + this.myId).set({
          _session: id7,
          lastSeen: now,
          name: Game.state.playerName || this.myDisplayName,
          x: Game.state.player.x,
          y: Game.state.player.y,
          sector: Game.state.sector,
          lvl: Game.state.lvl
        }).catch((e) => console.error("Presence:", e));
      }
    },
    sendBugReport: async function(reportData) {
      if (!this.db) return false;
      try {
        await this.db.ref("bug_reports").push(reportData);
        return true;
      } catch (e) {
        console.error(e);
        return false;
      }
    }
  };

  // src/multiplayer/name-lookup.mjs
  var INVALID_KEY = /[.#$\[\]/\u0000-\u001f\u007f]/;
  function normalizeCharacterName(name) {
    if (typeof name !== "string" || name !== name.trim() || name.length < 3 || name.length > 80 || INVALID_KEY.test(name))
      throw new Error("Ungültiger Charaktername.");
    const normalized = name.normalize("NFC").toUpperCase().normalize("NFC");
    if (normalized.length < 3 || normalized.length > 80 || INVALID_KEY.test(normalized))
      throw new Error("Charaktername kann nicht sicher gesucht werden.");
    return normalized;
  }
  async function resolveNameClaims(name, claims, verify) {
    const key6 = normalizeCharacterName(name);
    if (!Array.isArray(claims) || typeof verify !== "function" || claims.length > 50)
      throw new Error("Namensverzeichnis nicht sicher prüfbar.");
    const owners = /* @__PURE__ */ new Set();
    for (const claim of claims) {
      if (!claim || typeof claim.uid !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(claim.uid) || !Number.isInteger(claim.slot) || claim.slot < 0 || claim.slot > 4 || normalizeCharacterName(claim.name) !== key6)
        throw new Error("Namensverzeichnis enthält ungültige Einträge.");
      let valid2;
      try {
        valid2 = await verify(claim);
      } catch (_) {
        throw new Error("Namenszuordnung konnte nicht geprüft werden.");
      }
      if (valid2 !== true) throw new Error("Namenszuordnung ist veraltet oder widersprüchlich.");
      owners.add(claim.uid);
    }
    if (owners.size > 1) throw new Error("Name ist mehrdeutig; bitte Identität klären.");
    return owners.size ? [...owners][0] : null;
  }

  // src/social.js
  window.Social = {
    zugang: function() {
      const n = window.Network, state = window.Game && Game.state;
      if (!n || !n.db || !n.active || !n.myId || !n.sessionId || !n.auth || !n.auth.currentUser || n.auth.currentUser.uid !== n.myId || !state || state.isGameOver)
        throw new Error("Freunde benötigen eine aktive Online-Spielsitzung.");
      return { uid: n.myId, session: n.sessionId, state };
    },
    namePruefen: function(name) {
      if (typeof name !== "string" || name !== name.trim() || name.length < 3 || name.length > 80 || /[.#$\[\]/\u0000-\u001f\u007f]/.test(name))
        throw new Error("Name nicht geeignet: 3–80 Zeichen, ohne . # $ / [ ] oder Steuerzeichen.");
      return name;
    },
    paar: function(a, b) {
      if (typeof a !== "string" || typeof b !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(a) || !/^[A-Za-z0-9_-]{1,128}$/.test(b) || a === b)
        throw new Error("Ungültiges Account-Paar.");
      return a < b ? `${a}/${b}` : `${b}/${a}`;
    },
    nochAktiv: function(ctx) {
      if (Network.myId !== ctx.uid || Network.sessionId !== ctx.session || !Network.active || !Network.auth.currentUser || Network.auth.currentUser.uid !== ctx.uid || Game.state !== ctx.state)
        throw new Error("Sitzung geändert. Bitte erneut öffnen.");
    },
    // Neue Regeln sind für bestehende Clients optional: bis zur abgeschlossenen
    // Migration bleibt die bisherige exakte Suche aktiv. Nur der Betreiber darf
    // nach geprüfter vollständiger Migration auf ready schalten.
    caseIndexPhase: async function() {
      try {
        const value = (await Network.db.ref("experimentalSocialCasePhase").once("value")).val();
        if (value === null || value === "disabled") return "disabled";
        if (value === "building" || value === "ready") return value;
        throw new Error("Ungültiger Zustand des Namensverzeichnisses.");
      } catch (error) {
        if (error && (error.code === "PERMISSION_DENIED" || error.code === "permission-denied")) return "disabled";
        throw error;
      }
    },
    caseIndexSchreiben: async function(uid, session, slot, name) {
      const phase = await this.caseIndexPhase();
      if (!Network.active || Network.myId !== uid || Network.sessionId !== session || !Network.auth || !Network.auth.currentUser || Network.auth.currentUser.uid !== uid)
        throw new Error("Sitzung geändert.");
      if (phase === "disabled") return;
      const key6 = normalizeCharacterName(name);
      await Network.db.ref(`experimentalSocialNameBindings/${uid}/${slot}`).set(name);
      if (!Network.active || Network.myId !== uid || Network.sessionId !== session || !Network.auth || !Network.auth.currentUser || Network.auth.currentUser.uid !== uid)
        throw new Error("Sitzung geändert.");
      await Network.db.ref(`experimentalFoldedNames/${key6}/${uid}/${slot}`).set(name);
    },
    aktiviereName: async function() {
      const ctx = this.zugang(), name = this.namePruefen(ctx.state.playerName);
      const slot = String(ctx.state.saveSlot);
      if (!["0", "1", "2", "3", "4"].includes(slot)) throw new Error("Dieser Spielstand kann nicht registriert werden.");
      const save = (await Network.db.ref(`saves/${ctx.uid}/${slot}`).once("value")).val();
      this.nochAktiv(ctx);
      if (ctx.state.playerName !== name || String(ctx.state.saveSlot) !== slot || ctx.state.isGameOver)
        throw new Error("Charakter geändert. Bitte erneut versuchen.");
      if (!save || save._deleted || save.playerName !== name) throw new Error("Bitte den Charakter zuerst online speichern und erneut versuchen.");
      await Network.db.ref(`experimentalSocialNames/${name}`).set({ uid: ctx.uid, slot, session: ctx.session });
      this.nochAktiv(ctx);
      await this.caseIndexSchreiben(ctx.uid, ctx.session, slot, name);
      this.nochAktiv(ctx);
      if (ctx.state.playerName !== name || String(ctx.state.saveSlot) !== slot || ctx.state.isGameOver)
        throw new Error("Charakter geändert. Bitte erneut versuchen.");
      return name;
    },
    // Migration bestehender Charaktere nach Anmeldung: Die Cloud-Regeln prüfen
    // jeden Slot unabhängig und verweigern fremde oder veraltete Einträge.
    // Keine fremden Namen überschreiben; einzelne Konflikte melden und die
    // übrigen Slots weiter verarbeiten. Ein offline gebliebener Account kann
    // erst nach seiner nächsten Anmeldung migriert werden.
    registriereGespeicherteCharaktere: async function(saves) {
      const n = window.Network, uid = n && n.myId, session = n && n.sessionId;
      const aktuell = () => n && n.active && n.myId === uid && n.sessionId === session && n.auth && n.auth.currentUser && n.auth.currentUser.uid === uid;
      if (!uid || !session || !aktuell()) throw new Error("Keine aktive Online-Sitzung.");
      const errors = [];
      for (const slot of ["0", "1", "2", "3", "4"]) {
        if (!aktuell()) throw new Error("Sitzung geändert.");
        const save = saves && saves[slot];
        if (!save || save._deleted || save.isGameOver) continue;
        let name;
        try {
          name = this.namePruefen(save.playerName);
        } catch (error) {
          errors.push({ slot, message: error.message });
          continue;
        }
        try {
          await n.db.ref(`experimentalSocialNames/${name}`).set({ uid, slot, session });
          if (!aktuell()) throw new Error("Sitzung geändert.");
          await this.caseIndexSchreiben(uid, session, slot, name);
        } catch (_) {
          errors.push({ slot, message: "Name konnte nicht registriert werden." });
        }
        if (!aktuell()) throw new Error("Sitzung geändert.");
      }
      return errors;
    },
    // Erneuter Versuch für sämtliche eigenen Slots, nicht nur den aktuell
    // ausgewählten Charakter. Nur die eigenen Saves werden gelesen; die
    // Schreibregeln prüfen jede Namensbindung erneut am Server.
    registriereAlleCharaktere: async function() {
      const ctx = this.zugang();
      const connected = (await Network.db.ref(".info/connected").once("value")).val();
      this.nochAktiv(ctx);
      if (connected !== true) throw new Error("Keine Online-Verbindung.");
      const saves = (await Network.db.ref(`saves/${ctx.uid}`).once("value")).val() || {};
      this.nochAktiv(ctx);
      const errors = await this.registriereGespeicherteCharaktere(saves);
      this.nochAktiv(ctx);
      if (errors.length) throw new Error("Mindestens ein Charakter konnte nicht registriert werden.");
      await this.automatischRegistrieren();
      this.nochAktiv(ctx);
    },
    // Registrierung ist ein Best-Effort-Hinweis, nie Teil des Cloud-Saves.
    // Ein Konflikt darf keinen anderen Account überschreiben. Die Ansicht
    // meldet Fehler und versucht es erneut; Saves bleiben davon unabhängig.
    automatischRegistrieren: async function() {
      const ctx = this.zugang();
      const key6 = JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]);
      if (this._autoNameKey === key6) return;
      if (this._autoNamePending && this._autoNamePending.key === key6) {
        try {
          await this._autoNamePending.promise;
        } catch (_) {
        }
        this.nochAktiv(ctx);
        if (this._autoNameKey === key6) return;
        if (JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]) !== key6) return;
        return this.automatischRegistrieren();
      }
      const promise = this.aktiviereName();
      this._autoNamePending = { key: key6, promise };
      try {
        await promise;
        this.nochAktiv(ctx);
        if (JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]) === key6)
          this._autoNameKey = key6;
      } finally {
        if (this._autoNamePending && this._autoNamePending.promise === promise) this._autoNamePending = null;
      }
    },
    sucheDetail: async function(name) {
      const ctx = this.zugang();
      name = this.namePruefen(name);
      const phase = await this.caseIndexPhase();
      this.nochAktiv(ctx);
      let uid, proof = null;
      if (phase !== "ready") {
        uid = (await Network.db.ref(`experimentalSocialNames/${name}/uid`).once("value")).val();
      } else {
        const key6 = normalizeCharacterName(name);
        const raw = (await Network.db.ref(`experimentalFoldedNames/${key6}`).once("value")).val();
        this.nochAktiv(ctx);
        if (raw !== null && (typeof raw !== "object" || Array.isArray(raw))) throw new Error("Namensverzeichnis enthält ungültige Einträge.");
        const claims = [];
        for (const [owner, slots] of Object.entries(raw || {})) {
          if (!slots || typeof slots !== "object") throw new Error("Namensverzeichnis enthält ungültige Einträge.");
          for (const [slot, original] of Object.entries(slots)) {
            if (!/^[0-4]$/.test(slot)) throw new Error("Namensverzeichnis enthält ungültige Einträge.");
            claims.push({ uid: owner, slot: Number(slot), name: original });
            if (claims.length > 50) throw new Error("Namensverzeichnis nicht sicher prüfbar.");
          }
        }
        uid = await resolveNameClaims(name, claims, async (claim) => {
          const actual = (await Network.db.ref(`experimentalSocialNameBindings/${claim.uid}/${claim.slot}`).once("value")).val();
          this.nochAktiv(ctx);
          return actual === claim.name;
        });
        const selected = claims.find((claim) => claim.uid === uid);
        if (selected) proof = { lookupKey: key6, lookupSlot: String(selected.slot), lookupName: selected.name };
      }
      this.nochAktiv(ctx);
      if (!uid) throw new Error("Kein registrierter Charakter mit diesem Namen gefunden.");
      if (uid === ctx.uid) throw new Error("Du kannst dich nicht selbst als Freund hinzufügen.");
      this.paar(ctx.uid, uid);
      return { uid, proof };
    },
    suche: async function(name) {
      return (await this.sucheDetail(name)).uid;
    },
    ladePaar: async function(a, b) {
      const path = `experimentalFriendPairs/${this.paar(a, b)}`;
      const [sender, status] = await Promise.all(["sender", "status"].map((k) => Network.db.ref(`${path}/${k}`).once("value")));
      return { sender: sender.val(), status: status.val() };
    },
    hinweis: function(owner, other) {
      return Network.db.ref(`experimentalFriendIndex/${owner}/${other}`).set(true);
    },
    sende: async function(name) {
      const ctx = this.zugang(), result = await this.sucheDetail(name), other = result.uid;
      const pair = this.paar(ctx.uid, other);
      const vorhanden = await this.ladePaar(ctx.uid, other);
      this.nochAktiv(ctx);
      if (vorhanden.status === "accepted") throw new Error("Ihr seid bereits befreundet.");
      if (vorhanden.status === "pending") throw new Error(vorhanden.sender === ctx.uid ? "Eine Anfrage an diesen Account ist bereits offen." : "Dieser Account hat dir bereits eine Anfrage gesendet.");
      await this.hinweis(ctx.uid, other);
      this.nochAktiv(ctx);
      await Network.db.ref(`experimentalFriendPairs/${pair}`).set({ sender: ctx.uid, status: "pending", session: ctx.session, ...result.proof || {} });
      this.nochAktiv(ctx);
      try {
        await this.hinweis(other, ctx.uid);
      } catch (e) {
        throw new Error("Anfrage gespeichert, Zustellung offen. Bitte aktualisieren, um erneut zuzustellen.");
      }
    },
    entscheide: async function(other, status) {
      const ctx = this.zugang(), pair = this.paar(ctx.uid, other);
      if (!["accepted", "declined", "cancelled", "removed"].includes(status)) throw new Error("Ungültige Aktion.");
      const record3 = await this.ladePaar(ctx.uid, other);
      this.nochAktiv(ctx);
      if (!record3.sender || !record3.status) throw new Error("Anfrage nicht mehr vorhanden.");
      await Network.db.ref(`experimentalFriendPairs/${pair}`).set({ sender: record3.sender, status, session: ctx.session });
      this.nochAktiv(ctx);
    },
    // Einladungstest: Die Zusage betritt noch keine Welt. Nur Statussignale,
    // die Firebase-Regeln prüfen Freundschaft, Sitzung und Ablauf unabhängig.
    einladungLaden: async function(other) {
      const ctx = this.zugang(), path = `experimentalInvitations/${this.paar(ctx.uid, other)}`;
      const values = await Promise.all(["sender", "status", "expiresAt"].map((k) => Network.db.ref(`${path}/${k}`).once("value")));
      this.nochAktiv(ctx);
      const [sender, status, expiresAt] = values.map((s) => s.val());
      return { sender, status, expiresAt };
    },
    serverZeit: async function(ctx) {
      const offset = (await Network.db.ref(".info/serverTimeOffset").once("value")).val();
      this.nochAktiv(ctx);
      if (typeof offset !== "number" || !Number.isFinite(offset)) throw new Error("Serverzeit nicht verfügbar. Bitte Verbindung prüfen.");
      return Date.now() + offset;
    },
    einladungSenden: async function(other) {
      const ctx = this.zugang(), pair = this.paar(ctx.uid, other);
      const friendship = await this.ladePaar(ctx.uid, other);
      this.nochAktiv(ctx);
      if (friendship.status !== "accepted") throw new Error("Einladungen gehen nur an bestätigte Freunde.");
      const now = await this.serverZeit(ctx);
      const current = await this.einladungLaden(other);
      this.nochAktiv(ctx);
      if ((current.status === "pending" || current.status === "accepted") && current.expiresAt > now)
        throw new Error("Für diesen Freund ist bereits ein Einladungstest offen.");
      await Network.db.ref(`experimentalInvitations/${pair}`).set({ sender: ctx.uid, status: "pending", expiresAt: Math.floor(now + 9e4), session: ctx.session });
      this.nochAktiv(ctx);
    },
    einladungEntscheiden: async function(other, status, expected = null) {
      const ctx = this.zugang(), pair = this.paar(ctx.uid, other);
      if (!["accepted", "declined", "cancelled", "ended"].includes(status)) throw new Error("Ungültige Aktion.");
      const current = await this.einladungLaden(other), now = await this.serverZeit(ctx);
      this.nochAktiv(ctx);
      if (!current.sender || !Number.isFinite(current.expiresAt) || current.expiresAt <= now)
        throw new Error("Einladung abgelaufen. Bitte aktualisieren.");
      if (expected && (current.sender !== expected.sender || current.status !== expected.status || current.expiresAt !== expected.expiresAt))
        throw new Error("Einladung hat sich geändert. Bitte erneut prüfen.");
      await Network.db.ref(`experimentalInvitations/${pair}`).set({ sender: current.sender, status, expiresAt: current.expiresAt, session: ctx.session });
      this.nochAktiv(ctx);
    },
    // Zeitlich begrenzte Trupp-Reservierung. Gegenseitige Reservierungen sind
    // Voraussetzung für "bereit"; sie betreten noch keine gemeinsame Welt.
    truppLease: async function(uid, now) {
      const ctx = this.zugang();
      if (uid !== ctx.uid) this.paar(ctx.uid, uid);
      const path = `experimentalTeamLeases/${uid}`;
      const read = async (key6) => (await Network.db.ref(`${path}/${key6}`).once("value")).val();
      const [state, until] = await Promise.all(["state", "until"].map(read));
      this.nochAktiv(ctx);
      if (state !== "held" || !Number.isFinite(until) || until <= now) return { state: "free" };
      const peer = await read("peer");
      const session = uid === ctx.uid ? await read("session") : null;
      this.nochAktiv(ctx);
      return { state, until, peer, session };
    },
    truppStatus: async function(other, invitation, now) {
      const ctx = this.zugang();
      this.paar(ctx.uid, other);
      if (!invitation || invitation.status !== "accepted" || invitation.expiresAt <= now) return { status: "inactive" };
      const own = await this.truppLease(ctx.uid, now);
      this.nochAktiv(ctx);
      if (own.state === "held" && own.session !== ctx.session) return { status: "old", reserved: true };
      if (own.state === "held") this._teamReservation = { uid: ctx.uid, session: ctx.session, peer: own.peer, until: own.until };
      if (own.state === "held" && (own.peer !== other || own.until !== invitation.expiresAt)) return { status: "own-busy", reserved: true };
      let remote;
      try {
        remote = await this.truppLease(other, now);
      } catch (e) {
        if (e && (e.code === "PERMISSION_DENIED" || e.code === "permission-denied")) return { status: "peer-busy", reserved: own.state === "held" };
        throw e;
      }
      this.nochAktiv(ctx);
      if (remote.state === "held" && (remote.peer !== ctx.uid || remote.until !== invitation.expiresAt)) return { status: "peer-busy", reserved: own.state === "held" };
      if (own.state === "held") {
        this._teamReservation = { uid: ctx.uid, session: ctx.session, peer: other, until: own.until };
        return { status: remote.state === "held" ? "ready" : "waiting" };
      }
      return { status: "available" };
    },
    truppReservieren: async function(other) {
      const ctx = this.zugang(), invitation = await this.einladungLaden(other), now = await this.serverZeit(ctx);
      const current = await this.truppStatus(other, invitation, now);
      this.nochAktiv(ctx);
      if (current.status !== "available") throw new Error(current.status === "inactive" ? "Test-Einladung ist abgelaufen." : "Truppreservierung nicht verfügbar. Bitte aktualisieren.");
      const record3 = { peer: other, state: "held", until: invitation.expiresAt, session: ctx.session };
      await Network.db.ref(`experimentalTeamLeases/${ctx.uid}`).set(record3);
      this.nochAktiv(ctx);
      this._teamReservation = { uid: ctx.uid, session: ctx.session, peer: other, until: record3.until };
    },
    truppVerlassen: async function(expectedPeer) {
      const ctx = this.zugang(), path = `experimentalTeamLeases/${ctx.uid}`;
      const keys = ["peer", "state", "until"];
      const parts2 = await Promise.all(keys.map((k) => Network.db.ref(`${path}/${k}`).once("value")));
      this.nochAktiv(ctx);
      const [peer, state, until] = parts2.map((p) => p.val());
      if (state !== "held") {
        this._teamReservation = null;
        return;
      }
      if (expectedPeer && peer !== expectedPeer) return;
      this.paar(ctx.uid, peer);
      if (!Number.isFinite(until)) throw new Error("Ungültige Truppreservierung.");
      await Network.db.ref(path).set({ peer, state: "released", until, session: ctx.session });
      this.nochAktiv(ctx);
      this._teamReservation = null;
    },
    truppBeimLogoutFreigeben: async function() {
      const ctx = this.zugang(), record3 = this._teamReservation;
      if (!record3 || record3.uid !== ctx.uid || record3.session !== ctx.session) return;
      await Network.db.ref(`experimentalTeamLeases/${ctx.uid}`).set({ peer: record3.peer, state: "released", until: record3.until, session: ctx.session });
      if (this._teamReservation === record3) this._teamReservation = null;
    },
    // Lesende Kartenvorschau: niemals Game.state des Gastes verändern.
    // Nur die vom Gastgeber tatsächlich sichtbaren Felder werden übertragen.
    vorschauSenden: async function(other, invitation, now) {
      const ctx = this.zugang(), state = ctx.state;
      this.paar(ctx.uid, other);
      if (!invitation || invitation.status !== "accepted" || invitation.sender !== ctx.uid || invitation.expiresAt <= now || state.dungeonLevel || !["map", "friends"].includes(state.view)) return false;
      if (!Array.isArray(state.currentMap) || state.currentMap.length !== 50 || !state.player || !state.sector || !Number.isInteger(state.player.x) || !Number.isInteger(state.player.y) || state.player.x < 0 || state.player.x >= 50 || state.player.y < 0 || state.player.y >= 50 || typeof Game.checkLineOfSight !== "function") return false;
      let map = "";
      for (let y = 0; y < 50; y++) {
        if (!Array.isArray(state.currentMap[y]) || state.currentMap[y].length !== 50) return false;
        for (let x = 0; x < 50; x++) {
          const tile = state.currentMap[y][x];
          if (typeof tile !== "string" || tile.length !== 1) return false;
          const visible = Math.hypot(x - state.player.x, y - state.player.y) <= 10 && Game.checkLineOfSight(state.player.x, state.player.y, x, y);
          map += visible ? tile : " ";
        }
      }
      const data = {
        map,
        x: state.player.x,
        y: state.player.y,
        sectorX: state.sector.x,
        sectorY: state.sector.y,
        updatedAt: Math.floor(now),
        expiresAt: invitation.expiresAt,
        session: ctx.session
      };
      this.nochAktiv(ctx);
      await Network.db.ref(`experimentalWorldPreview/${ctx.uid}/${other}`).set(data);
      this.nochAktiv(ctx);
      return true;
    },
    vorschauLaden: async function(host) {
      const ctx = this.zugang();
      this.paar(ctx.uid, host);
      const invitation = await this.einladungLaden(host), now = await this.serverZeit(ctx);
      if (invitation.status !== "accepted" || invitation.sender !== host || invitation.expiresAt <= now)
        throw new Error("Keine bestätigte Test-Einladung für diese Vorschau.");
      const path = `experimentalWorldPreview/${host}/${ctx.uid}`;
      const keys = ["map", "x", "y", "sectorX", "sectorY", "updatedAt", "expiresAt"];
      let values;
      try {
        values = await Promise.all(keys.map((k) => Network.db.ref(`${path}/${k}`).once("value")));
      } catch (_) {
        throw new Error("Noch keine aktuelle Vorschau verfügbar. Bitte in wenigen Sekunden erneut versuchen.");
      }
      this.nochAktiv(ctx);
      const latest = await this.einladungLaden(host), latestNow = await this.serverZeit(ctx);
      this.nochAktiv(ctx);
      if (latest.status !== "accepted" || latest.sender !== host || latest.expiresAt !== invitation.expiresAt || latest.expiresAt <= latestNow)
        throw new Error("Test-Einladung ist nicht mehr aktiv.");
      const result = Object.fromEntries(keys.map((k, i) => [k, values[i].val()]));
      if (typeof result.map !== "string" || result.map.length !== 2500 || result.expiresAt !== invitation.expiresAt || !Number.isFinite(result.updatedAt) || latestNow - result.updatedAt >= 3e4 || result.updatedAt > latestNow + 3e4 || !Number.isInteger(result.x) || !Number.isInteger(result.y) || result.x < 0 || result.x >= 50 || result.y < 0 || result.y >= 50 || !Number.isInteger(result.sectorX) || !Number.isInteger(result.sectorY))
        throw new Error("Noch keine aktuelle Vorschau verfügbar. Bitte in wenigen Sekunden erneut versuchen.");
      result.remainingMs = Math.max(0, Math.min(result.expiresAt - latestNow, result.updatedAt + 3e4 - latestNow));
      return result;
    },
    liste: async function() {
      const ctx = this.zugang();
      const index = (await Network.db.ref(`experimentalFriendIndex/${ctx.uid}`).once("value")).val() || {};
      const result = [];
      for (const other of Object.keys(index)) {
        this.nochAktiv(ctx);
        let pair;
        try {
          pair = await this.ladePaar(ctx.uid, other);
        } catch (_) {
          continue;
        }
        if (!pair.status || !pair.sender || ["removed", "declined", "cancelled"].includes(pair.status)) continue;
        if (pair.status === "pending" && pair.sender === ctx.uid) {
          try {
            await this.hinweis(other, ctx.uid);
          } catch (_) {
          }
        }
        const p = (await Network.db.ref(`players/${other}`).once("value")).val() || {};
        this.nochAktiv(ctx);
        const online = typeof p.lastSeen === "number" && Date.now() - p.lastSeen < 12e4 && Date.now() >= p.lastSeen - 3e4;
        const lvl = Number.isInteger(p.lvl) && p.lvl > 0 ? p.lvl : null;
        const sector = p.sector && Number.isInteger(p.sector.x) && Number.isInteger(p.sector.y) ? { x: p.sector.x, y: p.sector.y } : null;
        result.push({ uid: other, sender: pair.sender, status: pair.status, name: typeof p.name === "string" ? p.name : "Unbekannter Charakter", online, lvl, sector });
      }
      return result;
    }
  };

  // src/multiplayer/shared-combat-engine.mjs
  var obj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var int = (x, min, max) => Number.isSafeInteger(x) && x >= min && x <= max;
  var key = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "prototype", "constructor"].includes(x);
  var copy2 = (x) => JSON.parse(JSON.stringify(x));
  var parts = [{ hit: 0.6, dmg: 2 }, { hit: 1, dmg: 1 }, { hit: 1.3, dmg: 0.8 }];
  var random = (fn) => {
    const value = fn();
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value >= 1) throw Error("Zufallswert ungültig.");
    return value;
  };
  function validatePlayer(p) {
    if (!obj(p) || !key(p.uid) || !int(p.hp, 1, 1e5) || !int(p.maxHp, p.hp, 1e5) || !int(p.str, 0, 100) || !int(p.per, 0, 100) || !int(p.agi, 0, 100) || !int(p.armor, 0, 1e5) || !int(p.damage, 1, 1e5) || typeof p.ranged !== "boolean" || !int(p.ammo, 0, 1e6) || !int(p.ammoCost, 0, 1e3) || !int(p.stimpacks, 0, 1e5) || !int(p.heal, 1, 1e5) || !int(p.crit, 0, 100) || !int(p.weaponPerk, 0, 10)) throw Error("Kampfprofil ungültig.");
    if (p.ranged && p.ammoCost < 1) throw Error("Munitionsprofil ungültig.");
  }
  function validateEnemy(enemy) {
    if (!obj(enemy) || !key(enemy.id) || typeof enemy.name !== "string" || !enemy.name || enemy.name.length > 120 || !int(enemy.hp, 1, 1e6) || !int(enemy.dmg, 0, 1e5) || !(int(enemy.xp, 0, 1e6) || Array.isArray(enemy.xp) && enemy.xp.length === 2 && int(enemy.xp[0], 0, 1e6) && int(enemy.xp[1], enemy.xp[0], 1e6)) || !int(enemy.loot, 0, 1e6) || !Array.isArray(enemy.drops) || enemy.drops.length > 100) throw Error("Gegnerprofil ungültig.");
    for (const d of enemy.drops) if (!obj(d) || !key(d.id) || typeof d.c !== "number" || !Number.isFinite(d.c) || d.c < 0 || d.c > 1) throw Error("Dropliste ungültig.");
  }
  function rewards(enemy, players, rng, lootPolicy) {
    const xp = Array.isArray(enemy.xp) ? enemy.xp[0] + Math.floor(random(rng) * (enemy.xp[1] - enemy.xp[0])) : enemy.xp;
    let caps = enemy.loot ? 1 + Math.floor(random(rng) * enemy.loot) : 0;
    for (const d of enemy.drops) if (d.id === "caps" && random(rng) < d.c) caps++;
    const individual = {};
    for (const p of players) {
      individual[p.uid] = [];
      for (const d of enemy.drops) if (d.id !== "caps" && random(rng) < d.c) individual[p.uid].push(lootPolicy ? lootPolicy.roll(d.id, () => random(rng)) : d.id);
    }
    return { xp, caps, items: individual };
  }
  function startSharedCombat({ id: id7, teamId, sectorX, sectorY, enemy, players }) {
    if (!key(id7) || !key(teamId) || !int(sectorX, 0, 9) || !int(sectorY, 0, 9) || !Array.isArray(players) || players.length !== 2) throw Error("Kampfstart ungültig.");
    validateEnemy(enemy);
    for (const player of players) validatePlayer(player);
    if (players[0].uid === players[1].uid) throw Error("Zwei Accounts erforderlich.");
    return {
      version: 1,
      id: id7,
      teamId,
      sectorX,
      sectorY,
      status: "active",
      revision: 0,
      turn: 0,
      round: 1,
      enemy: { ...copy2(enemy), maxHp: enemy.hp },
      players: copy2(players),
      reward: null,
      lastEvent: { type: "start" }
    };
  }
  function advanceSharedCombat(state, { uid, revision, action, part }, rng, lootPolicy) {
    if (lootPolicy !== void 0 && (!obj(lootPolicy) || typeof lootPolicy.roll !== "function")) throw Error("Beutepolitik ungültig.");
    if (!obj(state) || state.version !== 1 || state.status !== "active" || !Array.isArray(state.players) || state.players.length !== 2 || !int(state.turn, 0, 1) || !int(state.revision, 0, Number.MAX_SAFE_INTEGER - 1) || !int(state.round, 1, 1e6) || !obj(state.enemy) || !key(uid) || typeof rng !== "function" || revision !== state.revision || state.players[state.turn]?.uid !== uid) throw Error("Kampfzug nicht aktuell.");
    if (!["attack", "heal", "flee"].includes(action) || action === "attack" && !int(part, 0, 2) || action !== "attack" && part !== void 0) throw Error("Kampfaktion ungültig.");
    const next = copy2(state), player = next.players[next.turn];
    let event;
    if (action === "flee") {
      if (random(rng) < 0.5) {
        next.status = "fled";
        event = { type: "fled", uid };
      } else event = { type: "flee-failed", uid };
    } else if (action === "heal") {
      if (player.stimpacks < 1 || player.hp >= player.maxHp) throw Error("Heilung nicht möglich.");
      player.stimpacks--;
      const healed = Math.min(player.heal, player.maxHp - player.hp);
      player.hp += healed;
      event = { type: "heal", uid, healed };
    } else {
      if (player.ranged && player.ammo < player.ammoCost) throw Error("Munition fehlt.");
      if (player.ranged) player.ammo -= player.ammoCost;
      const hitChance = Math.min(95, Math.floor((50 + player.per * 5) * parts[part].hit + (player.ranged ? 0 : 20)));
      if (random(rng) * 100 <= hitChance) {
        let damage = player.damage + (player.ranged ? 0 : Math.floor(player.str / 2));
        damage = Math.floor(damage * (1 + player.weaponPerk * 0.1));
        damage *= parts[part].dmg;
        const crit = random(rng) * 100 <= player.crit;
        if (crit) damage *= 2;
        damage = Math.max(0, Math.floor(damage));
        next.enemy.hp = Math.max(0, next.enemy.hp - damage);
        event = { type: "hit", uid, part, damage, crit };
        if (next.enemy.hp === 0) {
          next.status = "won";
          next.reward = rewards(next.enemy, next.players, rng, lootPolicy);
        }
      } else event = { type: "miss", uid, part };
    }
    next.revision++;
    next.lastEvent = event;
    if (next.status === "active") {
      if (next.turn === 0) next.turn = 1;
      else {
        const targetIndex = Math.floor(random(rng) * 2), target = next.players[targetIndex], chance = 85 - target.agi * 3;
        let damage = 0;
        if (random(rng) * 100 <= chance) {
          damage = Math.max(1, next.enemy.dmg - Math.floor(target.armor / 2));
          target.hp = Math.max(0, target.hp - damage);
        }
        next.lastEvent = { type: "enemy", after: event, target: target.uid, damage };
        if (target.hp === 0) next.status = "down";
        else {
          next.turn = 0;
          next.round++;
        }
      }
    }
    return next;
  }

  // src/multiplayer/slot-snapshot-fingerprint.mjs
  var object = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  function canonical(value, depth = 0, stats = { nodes: 0 }) {
    if (++stats.nodes > 1e5 || depth > 64) throw Error("Heimatstand zu komplex.");
    if (value === null || typeof value === "boolean" || typeof value === "string") return JSON.stringify(value);
    if (typeof value === "number" && Number.isFinite(value)) return JSON.stringify(value);
    if (Array.isArray(value)) return "[" + value.map((item) => canonical(item, depth + 1, stats)).join(",") + "]";
    if (!object(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw Error("Heimatstand ungültig.");
    return "{" + Object.keys(value).sort().map((k) => {
      if (!k || /[.#$\[\]\x00-\x1f\x7f]/.test(k) || ["__proto__", "prototype", "constructor"].includes(k)) throw Error("Heimatschlüssel ungültig.");
      return JSON.stringify(k) + ":" + canonical(value[k], depth + 1, stats);
    }).join(",") + "}";
  }
  function canonicalSlotSnapshotJson(save) {
    if (!object(save) || typeof save.playerName !== "string" || !save.playerName || save.playerName.length > 80 || save._deleted === true || save.isGameOver === true)
      throw Error("Heimatcharakter ungültig.");
    return canonical(save);
  }
  async function fingerprintSlotSnapshotWeb(save, crypto = globalThis.crypto) {
    if (!crypto?.subtle || typeof crypto.subtle.digest !== "function" || typeof TextEncoder === "undefined") throw Error("Heimatdigest nicht verfügbar.");
    const bytes = new TextEncoder().encode(canonicalSlotSnapshotJson(save));
    if (bytes.length > 1024 * 1024) throw Error("Heimatstand zu groß.");
    const result = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(result)].map((n) => n.toString(16).padStart(2, "0")).join("");
  }

  // src/multiplayer/shared-combat-loot.mjs
  var obj2 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var key2 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "constructor", "prototype"].includes(x);
  var clone = (x) => JSON.parse(JSON.stringify(x));
  var finite = (n) => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 100;
  function createCombatLootPolicy({ itemDefs, prefixes, chances }) {
    if (!obj2(itemDefs) || !obj2(prefixes) || !Array.isArray(chances) || chances.length > 100) throw Error("Beutetabellen ungültig.");
    const items = clone(itemDefs), defs = clone(prefixes), rolls = clone(chances);
    let last = 0;
    for (const c of rolls) {
      const p = defs[c?.key];
      if (!obj2(c) || !key2(c.key) || !finite(c.bis) || c.bis <= last || c.bis > 1 || !obj2(p) || typeof p.name !== "string" || !p.name || p.name.length > 120 || !finite(p.dmgMult) || !finite(p.valMult) || typeof p.color !== "string" || p.color.length > 120 || p.effect !== void 0 && typeof p.effect !== "string" || p.bonus !== void 0 && (!obj2(p.bonus) || Object.entries(p.bonus).some(([k, v]) => !key2(k) || !finite(v)))) throw Error("Präfixtabelle ungültig.");
      last = c.bis;
    }
    const definition = (id7) => {
      const d = Object.hasOwn(items, id7) ? items[id7] : null;
      if (!key2(id7) || id7 === "caps" || !obj2(d) || typeof d.type !== "string" || typeof d.name !== "string" || !d.name || d.name.length > 120) throw Error("Beute unbekannt.");
      return d;
    };
    const special = (id7, prefix) => {
      const d = definition(id7), p = Object.hasOwn(defs, prefix) ? defs[prefix] : null;
      if (d.type !== "weapon" || !p || !rolls.some((c) => c.key === prefix)) throw Error("Präfix ungültig.");
      return { id: id7, count: 1, props: {
        prefix,
        name: `${p.name} ${d.name}`,
        dmgMult: p.dmgMult || 1,
        valMult: p.valMult || 1,
        bonus: p.bonus || null,
        effect: p.effect || null,
        color: p.color
      } };
    };
    return Object.freeze({
      roll(id7, rng) {
        const d = definition(id7);
        if (d.type !== "weapon") return id7;
        if (typeof rng !== "function") throw Error("Zufall fehlt.");
        const value = rng();
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value >= 1) throw Error("Zufallswert ungültig.");
        const result = rolls.find((c) => value < c.bis);
        return result ? special(id7, result.key) : id7;
      },
      verify(item) {
        if (!obj2(item) || !key2(item.id) || !obj2(item.props) || !key2(item.props.prefix)) throw Error("Besondere Beute ungültig.");
        const expected = special(item.id, item.props.prefix);
        if (JSON.stringify(item) !== JSON.stringify(expected)) throw Error("Besondere Beute ungültig.");
        return clone(expected);
      }
    });
  }

  // src/multiplayer/firebase-coop-client.mjs
  var KEY_RE = /^[A-Za-z0-9_-]{1,128}$/;
  var HEX_ID = /^[a-f0-9]{32}$/;
  var HEX_HASH = /^[a-f0-9]{64}$/;
  var BIOMES = /* @__PURE__ */ new Set(["wasteland", "forest", "swamp", "desert", "mountain", "city", "jungle"]);
  var isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var isKey = (x) => typeof x === "string" && KEY_RE.test(x) && !["__proto__", "prototype", "constructor"].includes(x);
  var copy3 = (x) => x === void 0 || x === null ? null : JSON.parse(JSON.stringify(x));
  var coord = (x, max = 10) => Number.isInteger(x) && x >= 0 && x < max;
  var exact = (x, fields3) => isObj(x) && Object.keys(x).sort().join(",") === fields3.split(",").sort().join(",");
  var TEAM_LEASE_MS = 60 * 60 * 1e3;
  var POS_TTL_MS = 1e4;
  var SECTOR_TTL_MS = 25e3;
  function countItem(inventory, itemId) {
    if (!Array.isArray(inventory)) return 0;
    return inventory.reduce((sum, item) => sum + (item?.id === itemId && Number.isSafeInteger(item.count) && item.count > 0 ? item.count : 0), 0);
  }
  function buildPlayerCombatProfile(uid, save, items = {}) {
    const inv = Array.isArray(save?.inventory) ? save.inventory : [];
    const maxHp = Math.max(1, Math.min(1e5, Number.isSafeInteger(save?.maxHp) ? save.maxHp : 50));
    const hp = Math.max(1, Math.min(maxHp, Number.isSafeInteger(save?.hp) ? save.hp : maxHp));
    const stats = isObj(save?.stats) ? save.stats : {};
    const stat = (k, def2 = 5) => Math.max(0, Math.min(100, Number.isSafeInteger(stats[k]) ? stats[k] : def2));
    const weapon = isObj(save?.equip?.weapon) ? save.equip.weapon : null;
    const def = weapon?.id && Object.hasOwn(items, weapon.id) ? items[weapon.id] : null;
    const str = stat("STR", 5);
    const per = stat("PER", 5);
    const agi = stat("AGI", 5);
    const lck = stat("LUC", 5);
    let damage = weapon && Number.isFinite(weapon.dmg) ? weapon.dmg : weapon && Number.isFinite(weapon.baseDmg) ? weapon.baseDmg : def && Number.isFinite(def.dmg) ? def.dmg : 6;
    const mult = weapon?.props && Number.isFinite(weapon.props.dmgMult) ? weapon.props.dmgMult : 1;
    const ranged = !!(weapon?.ammoType || def?.ammoType);
    const ammoId = weapon?.ammoType || def?.ammoType || "ammo";
    const ammoCost = ranged ? Math.max(1, Math.min(100, Number.isSafeInteger(weapon?.ammoCost || def?.ammoCost) ? weapon?.ammoCost || def?.ammoCost : 1)) : 0;
    if (!ranged) damage += Math.max(0, Math.floor(str / 2));
    damage = Math.max(1, Math.min(1e5, Math.floor(damage * mult)));
    const bodyArmor = Number.isSafeInteger(save?.equip?.body?.armor) ? save.equip.body.armor : 0;
    const headArmor = Number.isSafeInteger(save?.equip?.head?.armor) ? save.equip.head.armor : 0;
    const armor = Math.max(0, Math.min(1e5, bodyArmor + headArmor));
    const stimpacks = Math.min(1e5, countItem(inv, "stimpack"));
    const ammo = ranged ? Math.min(1e6, countItem(inv, ammoId)) : 0;
    const heal = Math.max(1, Math.min(1e5, 15 + stat("END", 5)));
    const crit = Math.max(0, Math.min(100, 5 + lck));
    return { uid, hp, maxHp, str, per, agi, armor, damage, ranged, ammo, ammoCost, stimpacks, heal, crit, weaponPerk: 0 };
  }
  function buildDirectEncounter({ sectorX, sectorY, hostLvl = 1, guestLvl = 1, monsters = {}, items = {}, rng = Math.random }) {
    const sx = coord(sectorX, 10) ? sectorX : 0;
    const sy = coord(sectorY, 10) ? sectorY : 0;
    const avgLvl = Math.max(1, Math.floor(((Number(hostLvl) || 1) + (Number(guestLvl) || 1)) / 2));
    const pool = Object.entries(isObj(monsters) ? monsters : {}).filter(
      ([, m]) => m && typeof m.name === "string" && Number.isSafeInteger(m.hp) && m.hp >= 1 && Number.isSafeInteger(m.dmg) && m.dmg >= 1 && (Number(m.minLvl) || 1) <= avgLvl + 1
    );
    const chosenEntry = pool.length ? pool[Math.floor(rng() * pool.length) % pool.length] : ["radRoach", {
      name: "Rad-Kakerlake",
      hp: 15,
      dmg: 3,
      xp: [10, 20],
      loot: 2,
      drops: [{ id: "junk_metal", c: 0.6 }]
    }];
    const [chosenId, chosen] = chosenEntry;
    const minXp = Array.isArray(chosen.xp) ? Math.max(0, Number(chosen.xp[0]) || 10) : Math.max(0, Number(chosen.xp) || 10);
    const maxXp = Array.isArray(chosen.xp) ? Math.max(minXp, Number(chosen.xp[1]) || minXp) : minXp;
    const loot = Math.max(0, Math.min(1e6, Number.isSafeInteger(chosen.loot) ? chosen.loot : 0));
    const drops = Array.isArray(chosen.drops) ? chosen.drops.filter((d) => d && typeof d.id === "string" && (d.id === "caps" || Object.hasOwn(items, d.id)) && Number(d.c) >= 0).map((d) => ({ id: d.id, c: Math.min(1, Math.max(0, Number(d.c))) })) : [];
    return {
      sectorX: sx,
      sectorY: sy,
      enemy: {
        id: String(chosenId).replace(/[^A-Za-z0-9_-]/g, "_"),
        name: String(chosen.name).slice(0, 120),
        hp: Math.max(1, Math.min(1e6, Math.round(chosen.hp * 1.4))),
        dmg: Math.max(0, Math.min(1e5, chosen.dmg)),
        xp: [minXp, maxXp],
        loot,
        drops
      }
    };
  }
  function createFirebaseCoopClient({
    network,
    identity,
    getGame = () => typeof window !== "undefined" ? window.Game : null,
    getGameData = () => typeof window !== "undefined" ? window.GameData : null,
    now = Date.now,
    crypto = globalThis.crypto,
    rng = Math.random
  } = {}) {
    if (!network || !network.db || typeof network.db.ref !== "function" || !identity || typeof identity.check !== "function") {
      throw new Error("Firebase-Coop-Verbindung unvollständig.");
    }
    if (!crypto || typeof crypto.getRandomValues !== "function") {
      throw new Error("Krypto für Coop fehlt.");
    }
    const opResults = /* @__PURE__ */ new Map();
    const randomHex2 = () => {
      const b = new Uint8Array(16);
      crypto.getRandomValues(b);
      return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    };
    const currentCreds = () => {
      identity.check();
      const uid = network.myId;
      const session = network.sessionId;
      if (!isKey(uid) || !isKey(session) || !network.active || !network.auth?.currentUser || network.auth.currentUser.uid !== uid) {
        throw new Error("Aktive Pip-Boy-Anmeldung erforderlich.");
      }
      return { uid, session };
    };
    const assertSameSession = (uid, session) => {
      const cur = currentCreds();
      if (cur.uid !== uid || cur.session !== session) throw new Error("Sitzung geändert.");
    };
    async function read(path) {
      const snap = await network.db.ref(path).once("value");
      if (!snap) return null;
      if (typeof snap.exists === "function" && !snap.exists()) return null;
      return typeof snap.val === "function" ? snap.val() : null;
    }
    async function write(path, value) {
      const op = network.db.ref(path).set(value === void 0 ? null : value);
      if (op && typeof op.then === "function") await op;
    }
    async function transact(path, updater) {
      const ref = network.db.ref(path);
      if (typeof ref.transaction !== "function") {
        const cur = await read(path);
        const next = updater(cur === void 0 ? null : copy3(cur));
        if (next === void 0) return { committed: false, val: cur };
        await write(path, next);
        return { committed: true, val: next };
      }
      let listener = null;
      try {
        if (typeof ref.on === "function" && typeof ref.off === "function") {
          await new Promise((resolve, reject) => {
            listener = ref.on("value", () => resolve(), reject);
          });
        }
        let cause = null;
        const res = await ref.transaction((current) => {
          cause = null;
          try {
            return updater(current === void 0 ? null : current);
          } catch (err) {
            cause = err;
            return void 0;
          }
        }, void 0, false);
        if (!res?.committed && cause) throw cause;
        return { committed: res?.committed === true, val: res?.snapshot?.val?.() ?? null };
      } finally {
        if (listener && typeof ref.off === "function") {
          ref.off("value", listener);
        }
      }
    }
    function activeItems() {
      const g = getGame();
      const gd = getGameData();
      return g?.items || gd?.items || {};
    }
    function activeMonsters() {
      const g = getGame();
      const gd = getGameData();
      return g?.monsters || gd?.monsters || {};
    }
    function activeLootPolicy() {
      const g = getGame();
      const items = activeItems();
      const prefixes = g?.lootPrefixes || {};
      const chances = g?.lootChances || [];
      if (!Object.keys(prefixes).length || !chances.length) return void 0;
      try {
        return createCombatLootPolicy({ itemDefs: items, prefixes, chances });
      } catch {
        return void 0;
      }
    }
    async function syncCombatProfile(teamId) {
      const { uid, session } = currentCreds();
      if (!HEX_ID.test(teamId)) return;
      const g = getGame();
      if (!g?.state || g.state.isGameOver) return;
      const profile = buildPlayerCombatProfile(uid, g.state, activeItems());
      await write(`coopDirect/teams/${teamId}/profiles/${uid}`, {
        ...profile,
        lvl: Number.isInteger(g.state.lvl) ? g.state.lvl : 1,
        session
      });
    }
    async function readMeta(teamId) {
      if (!HEX_ID.test(teamId)) throw new Error("Trupp-ID ungültig.");
      const meta = await read(`coopDirect/teams/${teamId}/meta`);
      return isObj(meta) ? meta : null;
    }
    async function requireActiveMember(teamId) {
      const { uid, session } = currentCreds();
      const meta = await readMeta(teamId);
      const t = now();
      if (!meta || meta.state !== "active" || meta.host !== uid && meta.guest !== uid || !Number.isSafeInteger(meta.until) || meta.until <= t) {
        throw new Error("Trupp nicht aktiv.");
      }
      assertSameSession(uid, session);
      return { uid, session, meta, partnerUid: meta.host === uid ? meta.guest : meta.host };
    }
    async function findMyTeam() {
      const { uid } = currentCreds();
      const t = now();
      const myRef = await read(`coopDirect/accounts/${uid}/myTeam`);
      if (isObj(myRef) && HEX_ID.test(myRef.id)) {
        const meta = await readMeta(myRef.id).catch(() => null);
        if (meta && ["waiting", "active"].includes(meta.state) && (meta.host === uid || meta.guest === uid) && Number.isSafeInteger(meta.until) && meta.until > t) {
          return { team: copy3(meta) };
        }
        await write(`coopDirect/accounts/${uid}/myTeam`, null).catch(() => {
        });
      }
      const invites = await read(`coopDirect/invites/${uid}`).catch(() => null);
      if (isObj(invites)) {
        const entries = Object.values(invites).filter((v) => isObj(v) && HEX_ID.test(v.id)).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        for (const inv of entries) {
          if (!Number.isSafeInteger(inv.until) || inv.until <= t) {
            await write(`coopDirect/invites/${uid}/${inv.id}`, null).catch(() => {
            });
            continue;
          }
          const meta = await readMeta(inv.id).catch(() => null);
          if (meta && meta.state === "waiting" && meta.guest === uid && Number.isSafeInteger(meta.until) && meta.until > t) {
            return { team: copy3(meta) };
          }
          await write(`coopDirect/invites/${uid}/${inv.id}`, null).catch(() => {
          });
        }
      }
      return { team: null };
    }
    async function send(cmd) {
      if (!isObj(cmd) || !HEX_ID.test(cmd.operationId || "") || typeof cmd.action !== "string") {
        throw new Error("Truppbefehl ungültig.");
      }
      const opKey = `${cmd.action}:${cmd.operationId}`;
      if (opResults.has(opKey)) return copy3(opResults.get(opKey));
      const { uid, session } = currentCreds();
      const t = now();
      if (cmd.action === "create") {
        const guest = cmd.input?.guest;
        const slot = cmd.input?.slot;
        const name = cmd.input?.name;
        if (!isKey(guest) || guest === uid || !Number.isInteger(slot) || slot < 0 || slot > 4 || typeof name !== "string" || !name) {
          throw new Error("Truppeinladung ungültig.");
        }
        const [a, b] = [uid, guest].sort();
        const pairStatus = await read(`experimentalFriendPairs/${a}/${b}/status`);
        assertSameSession(uid, session);
        if (pairStatus !== "accepted") {
          throw new Error("Trupp nur mit akzeptierten Freunden möglich.");
        }
        const existing = await findMyTeam();
        if (existing?.team) {
          throw new Error("Bereits in einem aktiven oder wartenden Trupp.");
        }
        const teamId = randomHex2();
        const until = t + TEAM_LEASE_MS;
        const meta = {
          id: teamId,
          host: uid,
          hostName: name.slice(0, 80),
          guest,
          guestName: "",
          state: "waiting",
          createdAt: t,
          until,
          session
        };
        await transact(`coopDirect/teams/${teamId}/meta`, (cur) => {
          if (cur !== null) throw new Error("Trupp-ID belegt.");
          return meta;
        });
        assertSameSession(uid, session);
        await Promise.all([
          write(`coopDirect/accounts/${uid}/myTeam`, { id: teamId, role: "host", until, session }),
          write(`coopDirect/invites/${guest}/${teamId}`, {
            id: teamId,
            host: uid,
            hostName: meta.hostName,
            guest,
            state: "waiting",
            createdAt: t,
            until,
            session
          })
        ]);
        await syncCombatProfile(teamId).catch(() => {
        });
        opResults.set(opKey, meta);
        return copy3(meta);
      }
      if (cmd.action === "join") {
        const teamId = cmd.input?.id;
        const slot = cmd.input?.slot;
        const name = cmd.input?.name;
        if (!HEX_ID.test(teamId || "") || !Number.isInteger(slot) || slot < 0 || slot > 4 || typeof name !== "string" || !name) {
          throw new Error("Truppbeitritt ungültig.");
        }
        const res = await transact(`coopDirect/teams/${teamId}/meta`, (cur) => {
          if (!cur) throw new Error("Trupp nicht gefunden.");
          if (cur.guest !== uid) throw new Error("Nicht als Gast eingeladen.");
          if (cur.state !== "waiting") {
            if (cur.state === "active") return cur;
            throw new Error("Trupp nicht mehr offen.");
          }
          if (!Number.isSafeInteger(cur.until) || cur.until <= t) throw new Error("Truppeinladung abgelaufen.");
          return {
            ...cur,
            state: "active",
            guestName: name.slice(0, 80),
            joinedAt: t,
            session
          };
        });
        assertSameSession(uid, session);
        const meta = res.val;
        await write(`coopDirect/accounts/${uid}/myTeam`, { id: teamId, role: "guest", until: meta.until, session });
        await write(`coopDirect/invites/${uid}/${teamId}`, null).catch(() => {
        });
        await syncCombatProfile(teamId).catch(() => {
        });
        opResults.set(opKey, meta);
        return copy3(meta);
      }
      if (cmd.action === "leave") {
        const teamId = cmd.input?.id;
        if (!HEX_ID.test(teamId || "")) throw new Error("Trupp-ID ungültig.");
        let res = null;
        try {
          res = await transact(`coopDirect/teams/${teamId}/meta`, (cur) => {
            if (!cur) return void 0;
            if (cur.host !== uid && cur.guest !== uid) throw new Error("Kein Truppmitglied.");
            if (cur.state === "left" || cur.state === "ended") return cur;
            return { ...cur, state: "left", leftBy: uid, leftAt: t, session };
          });
        } finally {
          await write(`coopDirect/accounts/${uid}/myTeam`, null).catch(() => {
          });
          const guestUid = res?.val?.guest;
          if (isKey(guestUid)) {
            await write(`coopDirect/invites/${guestUid}/${teamId}`, null).catch(() => {
            });
          } else {
            await write(`coopDirect/invites/${uid}/${teamId}`, null).catch(() => {
            });
          }
        }
        const out = { id: teamId, state: "left" };
        opResults.set(opKey, out);
        return copy3(out);
      }
      throw new Error(`Unbekannte Truppaktion: ${cmd.action}`);
    }
    async function readActive(teamId) {
      const { meta } = await requireActiveMember(teamId);
      return { ...copy3(meta), status: meta.state };
    }
    async function reservePosition(teamId) {
      await requireActiveMember(teamId);
      let lastErr = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await transact(`coopDirect/teams/${teamId}/positionSeq`, (cur) => {
            const n = Number.isSafeInteger(cur) && cur >= 0 ? cur : 0;
            return n + 1;
          });
          if (res.committed && Number.isSafeInteger(res.val) && res.val >= 1) {
            return res.val;
          }
          lastErr = new Error("Positionsfolge nicht bestätigt.");
        } catch (err) {
          lastErr = err;
        }
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 40 + attempt * 50));
        }
      }
      throw lastErr || new Error("Positionsfolge nicht bestätigt.");
    }
    async function publishPosition(input) {
      if (!isObj(input) || !HEX_ID.test(input.teamId || "") || !Number.isSafeInteger(input.sequence) || input.sequence < 1 || !coord(input.x, 50) || !coord(input.y, 50) || !coord(input.sectorX, 10) || !coord(input.sectorY, 10)) {
        throw new Error("Positionsdaten ungültig.");
      }
      const { uid, session } = await requireActiveMember(input.teamId);
      const t = now();
      await write(`coopDirect/teams/${input.teamId}/positions/${uid}`, {
        teamId: input.teamId,
        uid,
        sequence: input.sequence,
        x: input.x,
        y: input.y,
        sectorX: input.sectorX,
        sectorY: input.sectorY,
        at: t,
        session
      });
      return { teamId: input.teamId, sequence: input.sequence };
    }
    async function readPosition(teamId) {
      const { partnerUid } = await requireActiveMember(teamId);
      const pos = await read(`coopDirect/teams/${teamId}/positions/${partnerUid}`);
      if (!isObj(pos) || pos.teamId !== teamId || !Number.isSafeInteger(pos.sequence) || pos.sequence < 1 || !coord(pos.x, 50) || !coord(pos.y, 50) || !coord(pos.sectorX, 10) || !coord(pos.sectorY, 10)) {
        return null;
      }
      const age = Math.max(0, now() - (Number(pos.at) || 0));
      if (age >= POS_TTL_MS) return null;
      return {
        teamId,
        sequence: pos.sequence,
        x: pos.x,
        y: pos.y,
        sectorX: pos.sectorX,
        sectorY: pos.sectorY,
        validForMs: Math.max(1, Math.min(POS_TTL_MS, POS_TTL_MS - age))
      };
    }
    async function publishSector(input) {
      if (!isObj(input) || !HEX_ID.test(input.teamId || "") || !Number.isSafeInteger(input.sequence) || input.sequence < 1 || !Number.isSafeInteger(input.seed) || input.seed <= 0 || !coord(input.x, 50) || !coord(input.y, 50) || !coord(input.sectorX, 10) || !coord(input.sectorY, 10) || !BIOMES.has(input.biome) || typeof input.map !== "string" || !/^[\x20-\x7e]{2500}$/.test(input.map)) {
        throw new Error("Sektordaten ungültig.");
      }
      const { uid, session, meta } = await requireActiveMember(input.teamId);
      if (meta.host !== uid) throw new Error("Nur der Gastgeber veröffentlicht den Sektor.");
      const t = now();
      await write(`coopDirect/teams/${input.teamId}/sector`, {
        teamId: input.teamId,
        sequence: input.sequence,
        seed: input.seed,
        x: input.x,
        y: input.y,
        sectorX: input.sectorX,
        sectorY: input.sectorY,
        biome: input.biome,
        map: input.map,
        at: t,
        session
      });
      return { teamId: input.teamId, sequence: input.sequence };
    }
    async function readSector(teamId) {
      await requireActiveMember(teamId);
      const sec = await read(`coopDirect/teams/${teamId}/sector`);
      if (!isObj(sec)) throw new Error("Sektorstand des Gastgebers fehlt.");
      const age = Math.max(0, now() - (Number(sec.at) || 0));
      if (age >= SECTOR_TTL_MS) throw new Error("Sektorstand abgelaufen.");
      return {
        teamId: sec.teamId,
        sequence: sec.sequence,
        seed: sec.seed,
        x: sec.x,
        y: sec.y,
        sectorX: sec.sectorX,
        sectorY: sec.sectorY,
        biome: sec.biome,
        map: sec.map,
        validForMs: Math.max(1, Math.min(SECTOR_TTL_MS, SECTOR_TTL_MS - age))
      };
    }
    const slotPath = (uid, slot) => `coopDirect/accounts/${uid}/slots/${slot}`;
    async function readLabSlot(input) {
      if (!isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_ID.test(input.lockId || "")) {
        throw new Error("Slotlesung ungültig.");
      }
      const { uid } = currentCreds();
      const node = await read(slotPath(uid, input.slot));
      if (!isObj(node) || node.state !== "active" || node.lockId !== input.lockId || !isObj(node.save)) {
        return null;
      }
      if (input.expectedDigest && node.digest !== input.expectedDigest) {
        throw new Error("Slot-Digest weicht ab.");
      }
      return { slot: input.slot, lockId: node.lockId, digest: node.digest, save: copy3(node.save) };
    }
    async function acquireLabSlot(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_HASH.test(input.expectedDigest || "")) {
        throw new Error("Slotsperre ungültig.");
      }
      const { uid, session } = currentCreds();
      const existing = await read(slotPath(uid, input.slot));
      if (isObj(existing) && existing.lockId === operationId && existing.state === "active") {
        return { version: 1, operationId, session: existing.session, slot: input.slot, digest: existing.digest };
      }
      const rawHomeSave = await read(`saves/${uid}/${input.slot}`);
      assertSameSession(uid, session);
      if (!isObj(rawHomeSave)) throw new Error("Heimatspeicher nicht gefunden.");
      const homeSave = copy3(rawHomeSave);
      const actualDigest = await fingerprintSlotSnapshotWeb(homeSave, crypto);
      assertSameSession(uid, session);
      if (actualDigest !== input.expectedDigest) {
        throw new Error("Heimatstand weicht vom Cloud-Save ab.");
      }
      const node = {
        version: 1,
        lockId: operationId,
        session,
        slot: input.slot,
        digest: actualDigest,
        state: "active",
        save: copy3(homeSave),
        lastOp: operationId,
        acquiredAt: now()
      };
      await write(slotPath(uid, input.slot), node);
      assertSameSession(uid, session);
      return { version: 1, operationId, session, slot: input.slot, digest: actualDigest };
    }
    async function writeLabSlot(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_ID.test(input.lockId || "") || !HEX_HASH.test(input.expectedDigest || "") || !isObj(input.guest)) {
        throw new Error("Gast-Speicherung ungültig.");
      }
      const { uid, session } = currentCreds();
      const guestSnap = copy3(input.guest);
      const nextDigest = await fingerprintSlotSnapshotWeb(guestSnap, crypto);
      assertSameSession(uid, session);
      const res = await transact(slotPath(uid, input.slot), (cur) => {
        if (!isObj(cur) || cur.state !== "active" || cur.lockId !== input.lockId) {
          throw new Error("Slotsperre nicht aktiv.");
        }
        if (cur.lastOp === operationId) return cur;
        if (cur.digest !== input.expectedDigest) throw new Error("Gast-Save-Digest veraltet.");
        return {
          ...cur,
          session,
          digest: nextDigest,
          save: guestSnap,
          lastOp: operationId,
          updatedAt: now()
        };
      });
      assertSameSession(uid, session);
      return { status: "committed", digest: res.val.digest };
    }
    async function resolveLabSlot(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot)) {
        throw new Error("Slot-Klärung ungültig.");
      }
      const { uid } = currentCreds();
      const cur = await read(slotPath(uid, input.slot));
      if (isObj(cur) && cur.lockId === input.lockId && cur.lastOp === operationId && HEX_HASH.test(cur.digest || "")) {
        return { status: "committed", digest: cur.digest };
      }
      return { status: "cancelled" };
    }
    async function commitOrReleaseLabSlot(operationId, input, { commitHome }) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot) || input.slot < 0 || input.slot > 4 || !HEX_ID.test(input.lockId || "") || !HEX_HASH.test(input.expectedDigest || "")) {
        throw new Error("Slotfreigabe ungültig.");
      }
      const { uid, session } = currentCreds();
      const cur = await read(slotPath(uid, input.slot));
      assertSameSession(uid, session);
      if (!isObj(cur) || cur.lockId !== input.lockId) {
        throw new Error("Slotsperre nicht gefunden.");
      }
      if (cur.state === "released" && cur.lastReleaseOp === operationId) {
        return { status: "released", lockId: input.lockId, digest: input.expectedDigest };
      }
      if (cur.state !== "active" || cur.digest !== input.expectedDigest) {
        throw new Error("Slotzustand nicht freigabefähig.");
      }
      if (commitHome && isObj(cur.save)) {
        const committedSave = { ...copy3(cur.save), _session: session };
        await write(`saves/${uid}/${input.slot}`, committedSave);
        assertSameSession(uid, session);
      }
      await write(slotPath(uid, input.slot), {
        ...cur,
        state: "released",
        lastReleaseOp: operationId,
        releasedAt: now(),
        session
      });
      assertSameSession(uid, session);
      return { status: "released", lockId: input.lockId, digest: input.expectedDigest };
    }
    async function adoptLabSlot(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot) || !HEX_ID.test(input.lockId || "") || !isKey(input.fromSession) || !HEX_HASH.test(input.expectedDigest || "")) {
        throw new Error("Slotübernahme ungültig.");
      }
      const { uid, session } = currentCreds();
      let pendingStatus = "none";
      let pendingDigest;
      let nextDigest = input.expectedDigest;
      let nextSave = null;
      if (input.pending && isObj(input.pending.input) && isObj(input.pending.input.guest)) {
        nextSave = copy3(input.pending.input.guest);
        nextDigest = await fingerprintSlotSnapshotWeb(nextSave, crypto);
        pendingStatus = "committed";
        pendingDigest = nextDigest;
      }
      await transact(slotPath(uid, input.slot), (cur) => {
        if (!isObj(cur) || cur.state !== "active" || cur.lockId !== input.lockId) {
          throw new Error("Slotsperre nicht übernehmbar.");
        }
        if (cur.lastAdoptOp === operationId) return cur;
        return {
          ...cur,
          session,
          digest: nextSave ? nextDigest : cur.digest,
          save: nextSave || cur.save,
          lastAdoptOp: operationId,
          adoptedAt: now()
        };
      });
      assertSameSession(uid, session);
      const out = {
        status: "adopted",
        lockId: input.lockId,
        slot: input.slot,
        fromSession: input.fromSession,
        session,
        digest: nextSave ? nextDigest : input.expectedDigest,
        pendingStatus
      };
      if (pendingStatus === "committed") out.pendingDigest = pendingDigest;
      return out;
    }
    async function recoverLabSlotBoundary(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !Number.isInteger(input.slot) || !HEX_ID.test(input.lockId || "") || !isKey(input.fromSession) || !HEX_HASH.test(input.expectedDigest || "")) {
        throw new Error("Grenz-Recovery ungültig.");
      }
      const { uid, session } = currentCreds();
      const cur = await read(slotPath(uid, input.slot));
      assertSameSession(uid, session);
      if (input.kind === "acquire") {
        const status = isObj(cur) && cur.state === "active" && cur.lockId === input.lockId ? "active" : "cancelled";
        if (status === "active") {
          await write(slotPath(uid, input.slot), { ...cur, session });
        }
        return { status, kind: "acquire", slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest };
      }
      if (isObj(cur) && cur.state === "released") {
        return { status: "released", kind: input.kind, slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest };
      }
      if (isObj(cur) && cur.state === "active" && cur.lockId === input.lockId) {
        await write(slotPath(uid, input.slot), { ...cur, session });
        return { status: "active", kind: input.kind, slot: input.slot, lockId: input.lockId, fromSession: input.fromSession, session, digest: input.expectedDigest };
      }
      throw new Error("Grenz-Recovery nicht auflösbar.");
    }
    async function startLabCombat(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !HEX_ID.test(input.teamId || "") || !HEX_ID.test(input.encounterId || "")) {
        throw new Error("Kampfstart ungültig.");
      }
      const { uid, session, meta, partnerUid } = await requireActiveMember(input.teamId);
      if (meta.host !== uid) throw new Error("Nur der Gastgeber startet einen gemeinsamen Kampf.");
      await syncCombatProfile(input.teamId);
      const [hostProfileRaw, guestProfileRaw, existing] = await Promise.all([
        read(`coopDirect/teams/${input.teamId}/profiles/${uid}`),
        read(`coopDirect/teams/${input.teamId}/profiles/${partnerUid}`),
        read(`coopDirect/teams/${input.teamId}/combat`)
      ]);
      assertSameSession(uid, session);
      if (isObj(existing) && existing.lastOp === operationId && isObj(existing.state)) {
        return { battleId: existing.state.id, revision: existing.state.revision, status: existing.state.status };
      }
      if (isObj(existing) && isObj(existing.state) && existing.state.status === "active") {
        throw new Error("Es läuft bereits ein gemeinsamer Kampf.");
      }
      if (!isObj(hostProfileRaw) || !isObj(guestProfileRaw)) {
        throw new Error("Spielerprofile für Kampf nicht bereit.");
      }
      const stripProfile = (p) => ({
        uid: p.uid,
        hp: p.hp,
        maxHp: p.maxHp,
        str: p.str,
        per: p.per,
        agi: p.agi,
        armor: p.armor,
        damage: p.damage,
        ranged: !!p.ranged,
        ammo: p.ammo,
        ammoCost: p.ammoCost,
        stimpacks: p.stimpacks,
        heal: p.heal,
        crit: p.crit,
        weaponPerk: p.weaponPerk || 0
      });
      const g = getGame();
      const sectorX = coord(g?.state?.sector?.x, 10) ? g.state.sector.x : 0;
      const sectorY = coord(g?.state?.sector?.y, 10) ? g.state.sector.y : 0;
      const encounter = buildDirectEncounter({
        sectorX,
        sectorY,
        hostLvl: hostProfileRaw.lvl || 1,
        guestLvl: guestProfileRaw.lvl || 1,
        monsters: activeMonsters(),
        items: activeItems(),
        rng
      });
      const battle = startSharedCombat({
        id: input.encounterId,
        teamId: input.teamId,
        sectorX: encounter.sectorX,
        sectorY: encounter.sectorY,
        enemy: encounter.enemy,
        players: [stripProfile(hostProfileRaw), stripProfile(guestProfileRaw)]
      });
      const res = await transact(`coopDirect/teams/${input.teamId}/combat`, (cur) => {
        if (isObj(cur) && cur.lastOp === operationId) return cur;
        if (isObj(cur) && isObj(cur.state) && cur.state.status === "active") {
          throw new Error("Es läuft bereits ein gemeinsamer Kampf.");
        }
        return { state: battle, lastOp: operationId, session, updatedAt: now() };
      });
      const saved = res.val.state;
      return { battleId: saved.id, revision: saved.revision, status: saved.status };
    }
    async function actLabCombat(operationId, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !HEX_ID.test(input.teamId || "") || !HEX_ID.test(input.battleId || "") || !Number.isSafeInteger(input.revision) || !["attack", "heal", "flee"].includes(input.action)) {
        throw new Error("Kampfzug ungültig.");
      }
      const { uid, session } = await requireActiveMember(input.teamId);
      const lootPolicy = activeLootPolicy();
      const res = await transact(`coopDirect/teams/${input.teamId}/combat`, (cur) => {
        if (!isObj(cur) || !isObj(cur.state)) throw new Error("Kein aktiver Kampf.");
        if (cur.lastOp === operationId) return cur;
        if (cur.state.id !== input.battleId) throw new Error("Kampfgeneration geändert.");
        const next = advanceSharedCombat(cur.state, {
          uid,
          revision: input.revision,
          action: input.action,
          part: input.part
        }, rng, lootPolicy);
        return { state: next, lastOp: operationId, session, updatedAt: now() };
      });
      const saved = res.val.state;
      return { battleId: saved.id, revision: saved.revision, status: saved.status };
    }
    async function readLabCombat(teamId) {
      await requireActiveMember(teamId);
      const node = await read(`coopDirect/teams/${teamId}/combat`);
      if (!isObj(node) || !isObj(node.state)) throw new Error("Kein Kampf gefunden.");
      return copy3(node.state);
    }
    async function resolveLabCombat(operationId, commandKind, input) {
      if (!HEX_ID.test(operationId || "") || !isObj(input) || !HEX_ID.test(input.teamId || "")) {
        throw new Error("Kampfauflösung ungültig.");
      }
      await requireActiveMember(input.teamId);
      const node = await read(`coopDirect/teams/${input.teamId}/combat`);
      if (isObj(node) && node.lastOp === operationId && isObj(node.state)) {
        return {
          status: "committed",
          result: { battleId: node.state.id, revision: node.state.revision, status: node.state.status }
        };
      }
      return { status: "cancelled" };
    }
    async function settleCombatCore(input, expectedStatus) {
      if (!isObj(input) || !HEX_ID.test(input.teamId || "") || !HEX_ID.test(input.battleId || "")) {
        throw new Error("Kampfabrechnung ungültig.");
      }
      const { uid, session } = await requireActiveMember(input.teamId);
      const node = await read(`coopDirect/teams/${input.teamId}/combat`);
      if (!isObj(node) || !isObj(node.state) || node.state.id !== input.battleId || !expectedStatus.includes(node.state.status)) {
        throw new Error("Kampf nicht abrechenbar.");
      }
      await write(`coopDirect/teams/${input.teamId}/combatSettled/${uid}`, {
        battleId: input.battleId,
        status: "settled",
        at: now(),
        session
      });
      return { status: "settled", battleId: input.battleId };
    }
    function createDirectSectorClients({ teamId, other, host, until, getState, isProtected, serverNow }) {
      if (!HEX_ID.test(teamId) || !isKey(other) || !isKey(host) || !Number.isSafeInteger(until) || typeof getState !== "function" || typeof isProtected !== "function" || typeof serverNow !== "function") {
        throw new Error("Sektorclient unvollständig.");
      }
      const checkState2 = () => {
        const { uid } = currentCreds();
        const st = getState();
        if (!isObj(st) || st.isGameOver) throw new Error("Sitzung oder Charakter geändert.");
        return { uid, st };
      };
      const travelPath = `coopDirect/teams/${teamId}/travel`;
      const readyPath = `coopDirect/teams/${teamId}/travelReady`;
      const targetPath = `coopDirect/teams/${teamId}/travelTarget`;
      const travelValidate = (value) => {
        const fields3 = "id,revision,initiator,fromX,fromY,toX,toY,teamUntil,deadline,status";
        if (!exact(value, fields3) || !HEX_ID.test(value.id) || !Number.isSafeInteger(value.revision) || value.revision < 1 || ![host, other].includes(value.initiator) || !coord(value.fromX, 10) || !coord(value.fromY, 10) || !coord(value.toX, 10) || !coord(value.toY, 10) || Math.abs(value.fromX - value.toX) + Math.abs(value.fromY - value.toY) !== 1 || value.teamUntil !== until || !Number.isSafeInteger(value.deadline) || value.deadline > until || !["pending", "accepted", "declined", "cancelled", "expired"].includes(value.status)) {
          throw new Error("Sektorwechsel-Datensatz ungültig.");
        }
        return value;
      };
      const travelClient = Object.freeze({
        async read() {
          checkState2();
          const payload = await read(`${travelPath}/payload`);
          if (payload === null) return null;
          return copy3(travelValidate(payload));
        },
        async request(toX, toY) {
          const { uid, st } = checkState2();
          const { session } = currentCreds();
          if (st.view !== "map" || st.enemy || st.inDialog || st.dungeonLevel || !coord(st.sector?.x, 10) || !coord(st.sector?.y, 10)) {
            throw new Error("Sektorwechsel nur auf freier Karte.");
          }
          const origin = { x: st.sector.x, y: st.sector.y };
          if (!coord(toX, 10) || !coord(toY, 10) || Math.abs(origin.x - toX) + Math.abs(origin.y - toY) !== 1) {
            throw new Error("Ungültiger Zielsektor.");
          }
          const previous = await travelClient.read();
          const t = await serverNow();
          checkState2();
          if (previous?.status === "pending" && previous.teamUntil === until && previous.deadline > t) {
            throw new Error("Sektorwechsel bereits offen.");
          }
          const next = travelValidate({
            id: randomHex2(),
            revision: (previous?.revision || 0) + 1,
            initiator: uid,
            fromX: origin.x,
            fromY: origin.y,
            toX,
            toY,
            teamUntil: until,
            deadline: Math.min(t + 3e4, until),
            status: "pending"
          });
          await write(travelPath, { session, payload: copy3(next) });
          return Object.freeze(copy3(next));
        },
        async respond(observed, decision) {
          const { uid, st } = checkState2();
          const { session } = currentCreds();
          const proposal = copy3(travelValidate(observed));
          if (proposal.status !== "pending" || !["accepted", "declined", "cancelled", "expired"].includes(decision)) {
            throw new Error("Sektorantwort ungültig.");
          }
          const t = await serverNow();
          if ((decision === "accepted" || decision === "declined") && (proposal.initiator === uid || proposal.deadline <= t)) {
            throw new Error("Sektorantwort nicht erlaubt.");
          }
          if (decision === "cancelled" && proposal.initiator !== uid) {
            throw new Error("Sektorabbruch nicht erlaubt.");
          }
          if (decision === "accepted" && (st.sector?.x !== proposal.fromX || st.sector?.y !== proposal.fromY)) {
            throw new Error("Ausgangssektor geändert.");
          }
          const next = { ...proposal, status: decision };
          await write(travelPath, { session, payload: copy3(next) });
          return Object.freeze(copy3(next));
        }
      });
      const checkReadyRecord = (v) => exact(v, "id,revision,teamUntil,mapDigest,status") && HEX_ID.test(v.id) && Number.isSafeInteger(v.revision) && v.revision > 0 && Number.isSafeInteger(v.teamUntil) && HEX_HASH.test(v.mapDigest) && ["ready", "installed"].includes(v.status);
      const readyRead = async (member) => {
        checkState2();
        const v = await read(`${readyPath}/${member}/payload`);
        if (v === null) return null;
        if (!checkReadyRecord(v)) throw new Error("Sektorvorbereitung beschädigt.");
        return copy3(v);
      };
      const sameReady = (a, b) => a && b && ["id", "revision", "teamUntil", "mapDigest"].every((k) => a[k] === b[k]);
      const readyClient = Object.freeze({
        readOwn: () => readyRead(currentCreds().uid),
        readOther: () => readyRead(other),
        async prepare(travel, mapDigest) {
          const { uid, session } = currentCreds();
          const expected = { id: travel.id, revision: travel.revision, teamUntil: travel.teamUntil, mapDigest, status: "ready" };
          const old = await readyRead(uid);
          if (old?.id === expected.id) {
            if (!sameReady(old, expected)) throw new Error("Vorbereitung widersprüchlich.");
            return Object.freeze(old);
          }
          await write(`${readyPath}/${uid}`, { session, payload: copy3(expected) });
          return Object.freeze(copy3(expected));
        },
        async installed(travel, mapDigest) {
          const { uid, session } = currentCreds();
          const expected = { id: travel.id, revision: travel.revision, teamUntil: travel.teamUntil, mapDigest, status: "installed" };
          const old = await readyRead(uid);
          const otherRec = await readyRead(other);
          if (!sameReady(old, expected) || !sameReady(otherRec, expected)) {
            throw new Error("Beide Sektoren nicht vorbereitet.");
          }
          if (old.status === "installed") return Object.freeze(old);
          await write(`${readyPath}/${uid}`, { session, payload: copy3(expected) });
          return Object.freeze(copy3(expected));
        }
      });
      const checkProtectedTarget = () => {
        if (isProtected() !== true) throw new Error("Zielkartentransport nicht geschützt.");
        return checkState2();
      };
      const acceptedDecision = async () => {
        checkProtectedTarget();
        const proposal = await travelClient.read();
        const t = await serverNow();
        checkProtectedTarget();
        if (!isObj(proposal) || proposal.status !== "accepted" || proposal.teamUntil !== until || t >= proposal.deadline || t >= until) {
          throw new Error("Sektorentscheidung abgelaufen oder geändert.");
        }
        return proposal;
      };
      const targetClient = Object.freeze({
        async publish(target) {
          const { uid } = checkProtectedTarget();
          const { session } = currentCreds();
          if (uid !== host) throw new Error("Nur der Gastgeber veröffentlicht die Zielkarte.");
          const p = await acceptedDecision();
          if (!isObj(target) || target.sector?.x !== p.toX || target.sector?.y !== p.toY || !BIOMES.has(target.biome) || !Array.isArray(target.map) || target.map.length !== 50) {
            throw new Error("Zielkarte ungültig.");
          }
          const payload = {
            id: p.id,
            revision: p.revision,
            teamUntil: until,
            sectorX: p.toX,
            sectorY: p.toY,
            seed: target.seed,
            biome: target.biome,
            map: target.map.map((r) => r.join("")).join("")
          };
          await write(targetPath, { session, payload });
          return copy3(target);
        },
        async load() {
          const p = await acceptedDecision();
          const v = await read(`${targetPath}/payload`);
          if (!isObj(v) || v.id !== p.id || v.revision !== p.revision || v.teamUntil !== until || v.sectorX !== p.toX || v.sectorY !== p.toY || !BIOMES.has(v.biome) || typeof v.map !== "string" || !/^[\x20-\x7e]{2500}$/.test(v.map)) {
            throw new Error("Zielkartendatensatz ungültig.");
          }
          return {
            sector: { x: v.sectorX, y: v.sectorY },
            seed: v.seed,
            biome: v.biome,
            map: Array.from({ length: 50 }, (_, y) => v.map.slice(y * 50, y * 50 + 50).split(""))
          };
        }
      });
      return { travelClient, readyClient, targetClient };
    }
    return Object.freeze({
      findMyTeam,
      send,
      lookup: () => Promise.resolve({ status: "unknown" }),
      resolve: () => Promise.resolve({ status: "cancelled" }),
      readActive,
      reservePosition,
      publishPosition,
      readPosition,
      publishSector,
      readSector,
      readLabSlot,
      acquireLabSlot,
      writeLabSlot,
      resolveLabSlot,
      releaseLabSlot: (operationId, input) => commitOrReleaseLabSlot(operationId, input, { commitHome: true }),
      commitLabSlot: (operationId, input) => commitOrReleaseLabSlot(operationId, input, { commitHome: true }),
      adoptLabSlot,
      recoverLabSlotBoundary,
      startLabCombat,
      actLabCombat,
      readLabCombat,
      resolveLabCombat,
      settleLabCombat: (input) => settleCombatCore(input, ["won"]),
      settleLabCombatOutcome: (input) => settleCombatCore(input, ["won", "fled"]),
      syncCombatProfile,
      createDirectSectorClients
    });
  }

  // src/multiplayer/guest-transition-guards.mjs
  function createGuestTransitionGuards(inputGuard, saveGuard) {
    if (!inputGuard || !saveGuard || ["lock", "unlock"].some((k) => typeof inputGuard[k] !== "function") || ["lock", "bindHome", "releaseHome"].some((k) => typeof saveGuard[k] !== "function"))
      throw new Error("Unvollständige Übergangssperren.");
    let phase = "home", input = null, save = null;
    return {
      getProtection() {
        return save;
      },
      getPhase() {
        return phase;
      },
      // Nach einem fehlgeschlagenen Gast-Checkpoint zunächst Eingaben
      // einfrieren. Kann auf der aktuellen Ansicht nicht sicher gesperrt
      // werden, bleibt die Wiederherstellung gesperrt und der Fehler sichtbar.
      quarantine() {
        if (phase === "leaving" && input) return input;
        if (phase !== "guest" || !save) throw new Error("Gast-Sperre nicht verfügbar.");
        try {
          input = inputGuard.lock();
          if (!input) throw new Error("Eingabesicherung fehlt.");
          phase = "leaving";
          return input;
        } catch (error) {
          if (!input && typeof inputGuard.lockEmergency === "function") {
            try {
              input = inputGuard.lockEmergency();
            } catch (_) {
            }
          }
          phase = "failed";
          throw error;
        }
      },
      async acquire() {
        if (phase !== "home" && phase !== "guest") throw new Error("Übergangssperre nicht verfügbar.");
        const entering = phase === "home";
        phase = "locking";
        try {
          input = inputGuard.lock();
          if (!input) throw new Error("Eingabesicherung fehlt.");
          if (entering) {
            save = saveGuard.lock();
            if (!save) throw new Error("Speicherschutz fehlt.");
            saveGuard.bindHome(save);
          }
          phase = entering ? "entering" : "leaving";
          return input;
        } catch (error) {
          phase = "failed";
          throw error;
        }
      },
      async release(proof, mode, journalRelease) {
        if (!input || proof !== input || !(phase === "entering" && mode === "guest" || phase === "leaving" && mode === "home"))
          throw new Error("Ungültige Übergangsfreigabe.");
        try {
          if (mode === "home") {
            if (journalRelease !== void 0) {
              if (!journalRelease || typeof journalRelease.release !== "function" || typeof saveGuard.releaseJournalHome !== "function") throw Error("Slotfreigabe nicht bereit.");
              await saveGuard.releaseJournalHome(save, journalRelease.expected, journalRelease.release);
            } else await saveGuard.releaseHome(save);
            save = null;
          }
          inputGuard.unlock(input);
          input = null;
          phase = mode === "guest" ? "guest" : "closed";
        } catch (error) {
          phase = "failed";
          throw error;
        }
      }
    };
  }

  // src/multiplayer/guest-slot-boot-fence.mjs
  var MARKER = "pipboy.coop.guest-recovery.v1";
  var SENTINEL = '{"version":1,"kind":"slot-journal-fence","recoveryRequired":true}';
  function createGuestSlotBootFence({ storage, journal }) {
    if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function" || !journal || typeof journal.begin !== "function")
      throw Error("Gast-Bootsicherung unvollständig.");
    let started = false;
    return Object.freeze({
      async begin(slot, digest) {
        if (started) throw Error("Gast-Bootsicherung bereits verwendet.");
        started = true;
        if (storage.getItem(MARKER) !== null) throw Error("Gast-Wiederherstellung erforderlich.");
        storage.setItem(MARKER, SENTINEL);
        if (storage.getItem(MARKER) !== SENTINEL) throw Error("Gast-Bootsicherung nicht bestätigt.");
        return journal.begin(slot, digest);
      }
    });
  }

  // src/multiplayer/guest-slot-exclusive-scope.mjs
  var NAME = "pipboy.coop.guest-saves.v1";
  function createGuestSlotExclusiveScope({ locks, isCurrent }) {
    if (!locks || typeof locks.request !== "function" || typeof isCurrent !== "function") throw Error("Slot-Tabschutz unvollständig.");
    let running = false;
    return Object.freeze({
      async run(operation) {
        if (typeof operation !== "function" || running) throw Error("Slot-Tabschutz nicht bereit.");
        running = true;
        try {
          return await locks.request(NAME, { mode: "exclusive", ifAvailable: true }, async (lock) => {
            if (!lock) throw Error("Charakter in anderem Tab gesperrt.");
            let active = true;
            const isLocked = () => active && isCurrent() === true;
            try {
              if (!isLocked()) throw Error("Sitzung nicht aktuell.");
              const result = await operation(Object.freeze({ isLocked }));
              if (!isLocked()) throw Error("Sitzung während Tab-Schutz geändert.");
              return result;
            } finally {
              active = false;
            }
          });
        } finally {
          running = false;
        }
      }
    });
  }

  // src/multiplayer/guest-slot-journal.mjs
  var DB = "pipboy-coop-slot-journal-v1";
  var STORE = "state";
  var KEY = "origin";
  var obj3 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var key3 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "prototype", "constructor"].includes(x);
  var id = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var hash = (x) => typeof x === "string" && /^[a-f0-9]{64}$/.test(x);
  var fields = (x, n) => obj3(x) && Object.keys(x).sort().join(",") === n.split(",").sort().join(",");
  var copy4 = (x) => JSON.parse(JSON.stringify(x));
  var eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function validJson(x, depth = 0, seen = /* @__PURE__ */ new Set(), count = { n: 0 }) {
    if (++count.n > 1e5 || depth > 64) return false;
    if (x === null || typeof x === "string" || typeof x === "boolean") return true;
    if (typeof x === "number") return Number.isFinite(x) && !Object.is(x, -0);
    if (!x || typeof x !== "object" || seen.has(x) || !Array.isArray(x) && ![Object.prototype, null].includes(Object.getPrototypeOf(x))) return false;
    seen.add(x);
    const ds = Object.getOwnPropertyDescriptors(x), names2 = Reflect.ownKeys(ds);
    if (names2.some((k) => typeof k !== "string")) return false;
    if (Array.isArray(x)) {
      if (names2.length !== x.length + 1 || !names2.includes("length")) return false;
      for (let i = 0; i < x.length; i++) {
        const d = ds[String(i)];
        if (!d || !d.enumerable || !Object.hasOwn(d, "value") || !validJson(d.value, depth + 1, seen, count)) return false;
      }
    } else for (const k of names2) {
      const d = ds[k];
      if (!k || /[.#$\[\]\x00-\x1f\x7f]/.test(k) || ["__proto__", "constructor", "prototype"].includes(k) || !d.enumerable || !Object.hasOwn(d, "value") || !validJson(d.value, depth + 1, seen, count)) return false;
    }
    seen.delete(x);
    return true;
  }
  function validGuest(x, slot) {
    try {
      return obj3(x) && x.saveSlot === slot && typeof x.playerName === "string" && x.playerName.length > 0 && x.playerName.length <= 80 && x.isGameOver !== true && validJson(x) && new TextEncoder().encode(JSON.stringify(x)).length <= 1024 * 1024;
    } catch {
      return false;
    }
  }
  function markerValid(m) {
    return fields(m, "account,session,sessionTag,slot,lockId,digest,phase") && key3(m.account) && key3(m.session) && hash(m.sessionTag) && Number.isInteger(m.slot) && m.slot >= 0 && m.slot <= 4 && id(m.lockId) && hash(m.digest) && ["entering", "active", "released", "aborted"].includes(m.phase);
  }
  function pendingValid(p, m) {
    if (p?.kind === "boundary") {
      if (!fields(p, "kind,operationId,input,targetSession,targetSessionTag") || !id(p.operationId) || !key3(p.targetSession) || !hash(p.targetSessionTag) || p.targetSession === m.session || !fields(p.input, "kind,slot,lockId,fromSession,expectedDigest,oldOperationId") || p.input.slot !== m.slot || p.input.lockId !== m.lockId || p.input.fromSession !== m.session || p.input.expectedDigest !== m.digest || !id(p.input.oldOperationId)) return false;
      return p.input.kind === "acquire" ? m.phase === "entering" && p.input.oldOperationId === m.lockId : ["release", "promote"].includes(p.input.kind) && m.phase === "active";
    }
    if (p?.kind === "adopt") {
      if (!fields(p, "kind,operationId,input,targetSession,targetSessionTag") || !id(p.operationId) || !key3(p.targetSession) || !hash(p.targetSessionTag) || p.targetSession === m.session || m.phase !== "active" || !fields(p.input, "slot,lockId,fromSession,expectedDigest,pending") || p.input.slot !== m.slot || p.input.lockId !== m.lockId || p.input.fromSession !== m.session || p.input.expectedDigest !== m.digest) return false;
      const old = p.input.pending;
      return old === null || fields(old, "operationId,input") && id(old.operationId) && fields(old.input, "slot,lockId,expectedDigest,guest") && old.input.slot === m.slot && old.input.lockId === m.lockId && old.input.expectedDigest === m.digest && validGuest(old.input.guest, m.slot);
    }
    if (!fields(p, "kind,operationId,input") || !id(p.operationId) || !obj3(p.input)) return false;
    if (p.kind === "acquire") return m.phase === "entering" && p.operationId === m.lockId && fields(p.input, "slot,expectedDigest") && p.input.slot === m.slot && p.input.expectedDigest === m.digest;
    if (p.kind === "write") return m.phase === "active" && fields(p.input, "slot,lockId,expectedDigest,guest") && p.input.slot === m.slot && p.input.lockId === m.lockId && p.input.expectedDigest === m.digest && validGuest(p.input.guest, m.slot);
    if (["release", "promote"].includes(p.kind)) return m.phase === "active" && fields(p.input, "slot,lockId,expectedDigest") && p.input.slot === m.slot && p.input.lockId === m.lockId && p.input.expectedDigest === m.digest;
    return false;
  }
  function validRoot(r) {
    return fields(r, "key,version,epoch,marker,pending") && r.key === KEY && r.version === 1 && Number.isSafeInteger(r.epoch) && r.epoch >= 0 && (r.marker === null ? r.pending === null : markerValid(r.marker) && (r.pending === null ? r.marker.phase !== "entering" : pendingValid(r.pending, r.marker)));
  }
  function createGuestSlotJournalStore(indexedDB) {
    if (!indexedDB || typeof indexedDB.open !== "function") throw Error("IndexedDB fehlt.");
    const open = () => new Promise((resolve, reject) => {
      let done = false;
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, { keyPath: "key" });
      };
      r.onerror = () => {
        if (!done) {
          done = true;
          reject(r.error || Error("IndexedDB nicht verfügbar."));
        }
      };
      r.onblocked = () => {
        if (!done) {
          done = true;
          reject(Error("IndexedDB blockiert."));
        }
      };
      r.onsuccess = () => {
        if (done) r.result.close();
        else {
          done = true;
          resolve(r.result);
        }
      };
    });
    async function change(fn) {
      const db = await open();
      try {
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, "readwrite"), store = tx.objectStore(STORE);
          let result, error;
          tx.oncomplete = () => resolve(result);
          tx.onabort = () => reject(error || tx.error || Error("IndexedDB abgebrochen."));
          tx.onerror = () => {
          };
          const get = store.get(KEY);
          get.onsuccess = () => {
            try {
              const root = get.result ?? { key: KEY, version: 1, epoch: 0, marker: null, pending: null };
              if (!validRoot(root)) throw Error("Slotjournal beschädigt.");
              const next = fn(copy4(root));
              if (!validRoot(next)) throw Error("Slotjournal ungültig.");
              result = copy4(next);
              store.put(next);
            } catch (e) {
              error = e;
              tx.abort();
            }
          };
        });
      } finally {
        db.close();
      }
    }
    return Object.freeze({ read: () => change((r) => r), update: (fn) => change((root) => {
      if (root.epoch === Number.MAX_SAFE_INTEGER) throw Error("Slotjournal erschöpft.");
      const next = fn(root);
      next.epoch++;
      return next;
    }) });
  }
  function createGuestSlotJournal({ store, getIdentity, acquire, write, resolveWrite, release, adopt, recoverBoundary, promote, resolvePromote, crypto = globalThis.crypto }) {
    if (!store || typeof store.read !== "function" || typeof store.update !== "function" || [getIdentity, acquire, write, resolveWrite, release].some((f) => typeof f !== "function") || adopt !== void 0 && typeof adopt !== "function" || recoverBoundary !== void 0 && typeof recoverBoundary !== "function" || promote !== void 0 && typeof promote !== "function" || resolvePromote !== void 0 && typeof resolvePromote !== "function" || !crypto || typeof crypto.getRandomValues !== "function") throw Error("Slotjournal unvollständig.");
    const identity = () => {
      const a = getIdentity();
      if (!obj3(a) || !key3(a.account) || !key3(a.session) || !hash(a.sessionTag)) throw Error("Sitzung nicht bestätigt.");
      return { account: a.account, session: a.session, sessionTag: a.sessionTag };
    };
    const current = (a) => {
      if (!eq(identity(), a)) throw Error("Sitzung geändert.");
    };
    const read = async (a) => {
      const r = await store.read();
      current(a);
      if (!validRoot(r)) throw Error("Slotjournal beschädigt.");
      if (r.marker && r.marker.account !== a.account) throw Error("Anderer Account benötigt Wiederherstellung.");
      return r;
    };
    const owner = (a, m) => m && m.account === a.account && m.session === a.session && m.sessionTag === a.sessionTag;
    const random2 = () => {
      const b = new Uint8Array(16);
      crypto.getRandomValues(b);
      return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
    };
    const prepare = async (a, kind, guest) => {
      let snapshot;
      if (kind === "write") {
        if (!obj3(guest) || !Number.isInteger(guest.saveSlot) || !validGuest(guest, guest.saveSlot)) throw Error("Gaststand ungültig.");
        snapshot = copy4(guest);
      }
      const op = random2();
      await store.update((r) => {
        if (!validRoot(r) || !owner(a, r.marker) || r.marker.phase !== "active" || r.pending) throw Error("Slotsitzung nicht bereit.");
        const m = r.marker, input = { slot: m.slot, lockId: m.lockId, expectedDigest: m.digest };
        if (kind === "write") {
          if (!validGuest(snapshot, m.slot)) throw Error("Gaststand ungültig.");
          input.guest = snapshot;
        }
        r.pending = { kind, operationId: op, input };
        return r;
      });
      current(a);
      return op;
    };
    return Object.freeze({
      async state() {
        return copy4(await read(identity()));
      },
      async begin(slot, digest) {
        const a = identity();
        if (!Number.isInteger(slot) || slot < 0 || slot > 4 || !hash(digest)) throw Error("Heimatstand ungültig.");
        const lockId = random2();
        await store.update((r) => {
          if (!validRoot(r) || r.marker || r.pending) throw Error("Slotsitzung benötigt Wiederherstellung.");
          r.marker = { ...a, slot, lockId, digest, phase: "entering" };
          r.pending = { kind: "acquire", operationId: lockId, input: { slot, expectedDigest: digest } };
          return r;
        });
        current(a);
        return lockId;
      },
      // A completed release is only history, not evidence that the slot is
      // currently free. Reacquire with a fresh operation ID and the last digest;
      // admission atomically rejects a newer lock or changed save. The boot
      // marker stays in place and a live lock must still be read afterwards.
      async beginReacquire() {
        const a = identity(), lockId = random2();
        await store.update((r) => {
          if (!validRoot(r) || !r.marker || r.marker.account !== a.account || r.marker.phase !== "released" || r.pending || r.marker.session === a.session && r.marker.sessionTag !== a.sessionTag)
            throw Error("Freigegebener Slotsitzung nicht erneut sperrbar.");
          const m = r.marker;
          r.marker = { account: m.account, session: a.session, sessionTag: a.sessionTag, slot: m.slot, lockId, digest: m.digest, phase: "entering" };
          r.pending = { kind: "acquire", operationId: lockId, input: { slot: m.slot, expectedDigest: m.digest } };
          return r;
        });
        current(a);
        return lockId;
      },
      async beginWrite(guest) {
        return prepare(identity(), "write", guest);
      },
      async beginRelease() {
        return prepare(identity(), "release");
      },
      async beginPromote() {
        if (typeof promote !== "function") throw Error("Slot-Handoff nicht verfügbar.");
        return prepare(identity(), "promote");
      },
      async beginBoundaryRecovery() {
        const a = identity();
        if (typeof recoverBoundary !== "function") throw Error("Grenz-Recovery nicht verfügbar.");
        const op = random2();
        await store.update((r) => {
          const m = r.marker, p = r.pending;
          if (!validRoot(r) || !m || m.account !== a.account || m.session === a.session || !p || !["acquire", "release", "promote"].includes(p.kind))
            throw Error("Grenzvorgang nicht übernehmbar.");
          r.pending = {
            kind: "boundary",
            operationId: op,
            targetSession: a.session,
            targetSessionTag: a.sessionTag,
            input: { kind: p.kind, slot: m.slot, lockId: m.lockId, fromSession: m.session, expectedDigest: m.digest, oldOperationId: p.operationId }
          };
          return r;
        });
        current(a);
        return op;
      },
      async beginAdoption() {
        const a = identity();
        if (typeof adopt !== "function") throw Error("Slotübernahme nicht verfügbar.");
        const op = random2();
        await store.update((r) => {
          const m = r.marker, p = r.pending;
          if (!validRoot(r) || !m || m.account !== a.account || m.session === a.session || m.phase !== "active" || p && p.kind !== "write")
            throw Error("Slotsitzung nicht übernehmbar.");
          const pending = p ? { operationId: p.operationId, input: copy4(p.input) } : null;
          r.pending = {
            kind: "adopt",
            operationId: op,
            targetSession: a.session,
            targetSessionTag: a.sessionTag,
            input: { slot: m.slot, lockId: m.lockId, fromSession: m.session, expectedDigest: m.digest, pending }
          };
          return r;
        });
        current(a);
        return op;
      },
      async retry() {
        return execute(null);
      },
      async resolveWrite() {
        return execute("write");
      },
      async resolvePromote() {
        return execute("promote");
      }
    });
    async function execute(resolveKind) {
      const a = identity(), r = await read(a), m = r.marker, p = r.pending;
      if (!p || !(["adopt", "boundary"].includes(p.kind) ? m && m.account === a.account && p.targetSession === a.session && p.targetSessionTag === a.sessionTag : owner(a, m)))
        throw Error("Kein passender Slotvorgang.");
      if (resolveKind && p.kind !== resolveKind) throw Error("Slotvorgang nicht passend für Klärung.");
      const fn = resolveKind === "write" ? resolveWrite : resolveKind === "promote" ? resolvePromote : p.kind === "acquire" ? acquire : p.kind === "write" ? write : p.kind === "adopt" ? adopt : p.kind === "boundary" ? recoverBoundary : p.kind === "promote" ? promote : release;
      if (typeof fn !== "function") throw Error("Slotübernahme nicht verfügbar.");
      const result = await fn(p.operationId, copy4(p.input));
      current(a);
      let phase = m.phase, digest = m.digest;
      if (p.kind === "acquire") {
        if (!fields(result, "version,operationId,session,slot,digest") || result.version !== 1 || result.operationId !== m.lockId || result.session !== m.session || result.slot !== m.slot || result.digest !== m.digest)
          throw Error("Slotsperrbestätigung ungültig.");
        phase = "active";
      } else if (p.kind === "write") {
        if (fields(result, "status") && result.status === "cancelled" && resolveKind === "write") {
        } else if (fields(result, "status,digest") && result.status === "committed" && hash(result.digest)) digest = result.digest;
        else throw Error("Gast-Savebestätigung ungültig.");
      } else if (p.kind === "boundary") {
        if (!fields(result, "status,kind,slot,lockId,fromSession,session,digest") || result.kind !== p.input.kind || result.lockId !== m.lockId || result.slot !== m.slot || result.fromSession !== m.session || result.session !== a.session || result.digest !== m.digest || (p.input.kind === "acquire" ? !["active", "cancelled"].includes(result.status) : p.input.kind === "promote" ? result.status !== "active" : !["active", "released"].includes(result.status)))
          throw Error("Grenz-Recovery nicht bestätigt.");
        phase = result.status === "active" ? "active" : result.status === "cancelled" ? "aborted" : "released";
      } else if (p.kind === "adopt") {
        const hasPending = !!p.input.pending, committed = result?.pendingStatus === "committed";
        const shape = committed ? "status,lockId,slot,fromSession,session,digest,pendingStatus,pendingDigest" : "status,lockId,slot,fromSession,session,digest,pendingStatus";
        if (!fields(result, shape) || result.status !== "adopted" || result.lockId !== m.lockId || result.slot !== m.slot || result.fromSession !== m.session || result.session !== a.session || !hash(result.digest) || !hasPending && result.pendingStatus !== "none" || hasPending && !["committed", "cancelled"].includes(result.pendingStatus) || (committed ? !hash(result.pendingDigest) || result.pendingDigest !== result.digest : result.digest !== m.digest))
          throw Error("Slotübernahme oder Heimatstand nicht bestätigt.");
        digest = result.digest;
      } else if (p.kind === "promote") {
        if (!(resolveKind === "promote" && fields(result, "status") && result.status === "cancelled") && !(fields(result, "status,lockId,digest") && result.status === "compacted" && result.lockId === m.lockId && result.digest === m.digest)) throw Error("Slot-Handoff nicht bestätigt.");
      } else {
        if (!fields(result, "status,lockId,digest") || result.status !== "released" || result.lockId !== m.lockId || result.digest !== m.digest)
          throw Error("Slotfreigabe ungültig.");
        phase = "released";
      }
      await store.update((root) => {
        if (!validRoot(root) || !eq(root.marker, m) || !eq(root.pending, p)) throw Error("Slotvorgang geändert.");
        root.marker.phase = phase;
        root.marker.digest = digest;
        if (["adopt", "boundary"].includes(p.kind)) {
          root.marker.session = a.session;
          root.marker.sessionTag = a.sessionTag;
        }
        root.pending = null;
        return root;
      });
      current(a);
      return copy4(result);
    }
  }

  // src/multiplayer/guest-slot-recovery-flow.mjs
  var obj4 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var copy5 = (x) => JSON.parse(JSON.stringify(x));
  var stable = (x) => Array.isArray(x) ? "[" + x.map(stable).join(",") + "]" : obj4(x) ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable(x[k])).join(",") + "}" : JSON.stringify(x);
  var exact2 = (a, b) => stable(a) === stable(b);
  function createGuestSlotRecoveryFlow({ journal, getIdentity, isLocked, verifyLock, loadHome, fingerprint, installHome, getState, reacquireReleased = false }) {
    if (!journal || ["state", "retry", "resolveWrite", "beginAdoption", "beginBoundaryRecovery"].some((k) => typeof journal[k] !== "function") || [getIdentity, isLocked, verifyLock, loadHome, fingerprint, installHome, getState].some((x) => typeof x !== "function") || typeof reacquireReleased !== "boolean" || reacquireReleased && typeof journal.beginReacquire !== "function") throw Error("Slot-Recovery unvollständig.");
    let phase = "new";
    return Object.freeze({
      getPhase: () => phase,
      async restore() {
        if (phase !== "new") throw Error("Slot-Recovery bereits gestartet.");
        phase = "checking";
        let actor;
        const check = () => {
          if (isLocked() !== true || !obj4(actor) || !exact2(getIdentity(), actor)) throw Error("Recovery-Sperre oder Sitzung verloren.");
        };
        try {
          const identity = getIdentity();
          if (!obj4(identity) || typeof identity.account !== "string" || typeof identity.session !== "string" || typeof identity.sessionTag !== "string")
            throw Error("Recovery-Sitzung ungültig.");
          actor = copy5(identity);
          check();
          let state = await journal.state();
          check();
          if (!state.marker || state.marker.account !== actor.account) throw Error("Slotmarker fehlt oder Account geändert.");
          if (reacquireReleased && state.marker.phase === "released" && !state.pending) {
            phase = "reacquiring";
            await journal.beginReacquire();
            check();
            state = await journal.state();
            check();
          }
          if (state.marker.session !== actor.session || state.marker.sessionTag !== actor.sessionTag) {
            if (state.marker.session === actor.session) throw Error("Sitzungsbindung geändert.");
            if (state.pending && ["adopt", "boundary"].includes(state.pending.kind)) {
              if (state.pending.targetSession !== actor.session || state.pending.targetSessionTag !== actor.sessionTag)
                throw Error("Offene Übernahme einer anderen Sitzung benötigt Klärung.");
            } else if (state.pending && ["acquire", "release", "promote"].includes(state.pending.kind)) {
              phase = "transferring";
              await journal.beginBoundaryRecovery();
              check();
            } else if (state.marker.phase === "active" && (!state.pending || state.pending.kind === "write")) {
              phase = "transferring";
              await journal.beginAdoption();
              check();
            } else throw Error("Slotzustand nicht übernehmbar.");
            state = await journal.state();
            check();
          }
          if (state.pending) {
            phase = "resolving";
            if (state.pending.kind === "write") await journal.resolveWrite();
            else await journal.retry();
            check();
            state = await journal.state();
            check();
          }
          if (state.pending || !state.marker) throw Error("Slotvorgang nicht geklärt.");
          if (reacquireReleased && state.marker.phase === "released") {
            phase = "reacquiring";
            await journal.beginReacquire();
            check();
            await journal.retry();
            check();
            state = await journal.state();
            check();
          }
          if (["released", "aborted"].includes(state.marker.phase)) {
            phase = "terminal-locked";
            return Object.freeze({ status: state.marker.phase });
          }
          if (state.marker.phase !== "active" || state.marker.account !== actor.account || state.marker.session !== actor.session || state.marker.sessionTag !== actor.sessionTag)
            throw Error("Slot nicht aktiv in der aktuellen Sitzung.");
          const marker = copy5(state.marker);
          const sameMarker = async () => {
            const now = await journal.state();
            check();
            if (now.pending || !exact2(now.marker, marker)) throw Error("Slotjournal während Recovery geändert.");
          };
          const assertLock = async () => {
            if (await verifyLock(copy5(marker)) !== true) throw Error("Serversperre nicht bestätigt.");
            check();
            await sameMarker();
          };
          phase = "loading";
          await assertLock();
          const home = await loadHome(marker.slot);
          check();
          if (!obj4(home)) throw Error("Heimatstand nicht bestätigt.");
          const snapshot = copy5(home), digest = await fingerprint(copy5(snapshot));
          check();
          if (digest !== marker.digest || !exact2(home, snapshot)) throw Error("Heimatstand nicht bestätigt.");
          await sameMarker();
          await assertLock();
          phase = "installing";
          await installHome(copy5(snapshot));
          check();
          if (!exact2(getState(), snapshot)) throw Error("Heimatinstallation nicht bestätigt.");
          await sameMarker();
          await assertLock();
          const again = await loadHome(marker.slot);
          check();
          if (!obj4(again) || !exact2(again, snapshot) || !exact2(getState(), snapshot)) throw Error("Heimatstand während Recovery geändert.");
          const againDigest = await fingerprint(copy5(again));
          check();
          if (againDigest !== marker.digest || !exact2(again, snapshot) || !exact2(getState(), snapshot)) throw Error("Heimatstand während Recovery geändert.");
          await sameMarker();
          await assertLock();
          phase = "home-locked";
          return Object.freeze({ status: "home-locked", slot: marker.slot, digest: marker.digest, save: copy5(snapshot) });
        } catch (error) {
          phase = "failed";
          throw error;
        }
      }
    });
  }

  // src/multiplayer/guest-session.mjs
  var GuestSaveSession = class {
    constructor({ flush, write, isCurrent }) {
      if ([flush, write, isCurrent].some((fn) => typeof fn !== "function")) throw new Error("Unvollständiger Speicheradapter.");
      this.flush = flush;
      this.write = write;
      this.isCurrent = isCurrent;
      this.phase = "new";
      this.home = null;
      this.tail = Promise.resolve();
    }
    checkCurrent() {
      const current = this.isCurrent();
      if (current && typeof current.then === "function") Promise.resolve(current).catch(() => {
      });
      if (current !== true) throw new Error("Sitzung geändert.");
    }
    async confirm(operation) {
      if (!operation || typeof operation.then !== "function")
        throw new Error("Cloud-Bestätigung fehlt.");
      await operation;
    }
    async begin(state) {
      if (this.phase !== "new") throw new Error("Gast-Sitzung bereits gestartet.");
      this.phase = "starting";
      try {
        const snapshot = captureHome(state);
        this.checkCurrent();
        await this.confirm(this.flush());
        this.checkCurrent();
        await this.confirm(this.write(captureHome(snapshot)));
        this.checkCurrent();
        this.home = snapshot;
        this.phase = "active";
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
    }
    enqueue(guest) {
      let projected;
      try {
        this.checkCurrent();
        projected = mergeGuestProgress(this.home, guest);
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
      const next = this.tail.then(async () => {
        if (this.phase === "failed") throw new Error("Gast-Sitzung abgebrochen.");
        this.checkCurrent();
        await this.confirm(this.write(projected));
        this.checkCurrent();
        if (this.phase === "failed") throw new Error("Gast-Sitzung abgebrochen.");
      }).catch((error) => {
        this.phase = "failed";
        throw error;
      });
      this.tail = next;
      return next;
    }
    checkpoint(guest) {
      if (this.phase !== "active") throw new Error("Gast-Sitzung nicht aktiv.");
      return this.enqueue(guest);
    }
    // Ein Timeout storniert keinen Firebase-Write. Die Warteschlange bleibt
    // bestehen und Recovery muss weiter auf dessen tatsächlichen Abschluss warten.
    failPending() {
      if (this.phase === "active" || this.phase === "closing") this.phase = "failed";
    }
    // Ausschließlich nach einem fehlgeschlagenen Checkpoint oder Rückkehr-Save
    // einer gestarteten Sitzung. Der Aufrufer muss Eingaben und fremde Writes sperren.
    // Alle älteren, ggf. gescheiterten Warteschlangeneinträge erst abwarten;
    // danach den aktuellen Fortschritt einmal erneut auf die Heimat projizieren.
    async recover(guest) {
      if (this.phase !== "failed" || !this.home) throw new Error("Gast-Sitzung nicht wiederherstellbar.");
      this.phase = "recovering";
      try {
        this.checkCurrent();
        const restored = mergeGuestProgress(this.home, guest);
        await Promise.allSettled([this.tail]);
        if (this.phase !== "failed" && this.phase !== "recovering") throw new Error("Gast-Sitzung geändert.");
        this.phase = "recovering";
        this.checkCurrent();
        await this.confirm(this.write(restored));
        this.checkCurrent();
        await this.confirm(this.flush());
        this.checkCurrent();
        this.phase = "closed";
        return restored;
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
    }
    async finish(guest) {
      if (this.phase !== "active") throw new Error("Gast-Sitzung nicht aktiv.");
      this.phase = "closing";
      try {
        const restored = mergeGuestProgress(this.home, guest);
        await this.enqueue(guest);
        this.phase = "closed";
        return restored;
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
    }
  };

  // src/multiplayer/guest-transition.mjs
  var stable2 = (x) => Array.isArray(x) ? "[" + x.map(stable2).join(",") + "]" : x && typeof x === "object" ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable2(x[k])).join(",") + "}" : JSON.stringify(x);
  var GuestTransition = class {
    constructor({
      acquire,
      release,
      getState,
      installGuest,
      installHome,
      flush,
      write,
      isCurrent,
      quarantine,
      saveBridge,
      reloadMarker,
      checkpointTimeoutMs = 15e3,
      setTimer = setTimeout,
      clearTimer = clearTimeout
    }) {
      if ([acquire, release, getState, installGuest, installHome, flush, write, isCurrent, setTimer, clearTimer].some((fn) => typeof fn !== "function") || quarantine !== void 0 && typeof quarantine !== "function" || saveBridge !== void 0 && (!saveBridge || typeof saveBridge.attach !== "function" || typeof saveBridge.detach !== "function") || reloadMarker !== void 0 && (!reloadMarker || typeof reloadMarker.begin !== "function" || typeof reloadMarker.clear !== "function") || !Number.isInteger(checkpointTimeoutMs) || checkpointTimeoutMs < 1 || checkpointTimeoutMs > 12e4)
        throw new Error("Unvollständiger Übergangsadapter.");
      Object.assign(this, { acquire, release, getState, installGuest, installHome, quarantine, saveBridge, reloadMarker, checkpointTimeoutMs, setTimer, clearTimer });
      this.session = new GuestSaveSession({ flush, write, isCurrent });
      this.phase = "new";
      this.lock = null;
      this.home = null;
      this.quarantineError = null;
      this.bridgeToken = null;
      this.reloadToken = null;
      this.releasePending = false;
      this.entryRollback = false;
    }
    checkpointFailed() {
      if (this.phase === "recovering" || this.phase === "closed") return;
      this.phase = "failed";
      if (!this.lock && this.quarantine) {
        try {
          this.lock = this.quarantine();
        } catch (error) {
          this.quarantineError = error;
        }
      }
    }
    async enter(host, validateTeam) {
      if (this.phase !== "new") throw new Error("Übergang bereits gestartet.");
      if (validateTeam !== void 0 && typeof validateTeam !== "function") throw new Error("Truppprüfung ungültig.");
      const checkTeam = async () => {
        if (validateTeam && await validateTeam() !== true) throw new Error("Truppprüfung nicht bestätigt.");
        this.session.checkCurrent();
      };
      this.phase = "locking";
      try {
        this.lock = await this.acquire();
        if (!this.lock) throw new Error("Übergangssperre fehlt.");
        this.phase = "entering";
        this.home = captureHome(this.getState());
        this.session.checkCurrent();
        if (this.reloadMarker) {
          this.reloadToken = this.reloadMarker.begin(this.home);
          if (!this.reloadToken || typeof this.reloadToken.then === "function") throw new Error("Absturzmarker nicht bestätigt.");
        }
        await this.session.begin(this.home);
        this.session.checkCurrent();
        this.entryRollback = "home";
        await checkTeam();
        this.entryRollback = false;
        await this.installGuest(host, captureHome(this.home));
        this.entryRollback = "guest";
        this.session.checkCurrent();
        await checkTeam();
        this.entryRollback = false;
        this.phase = "active";
        this.releasePending = true;
        if (this.saveBridge) {
          this.bridgeToken = this.saveBridge.attach(this);
          if (!this.bridgeToken) throw new Error("Gast-Savebrücke fehlt.");
        }
        await this.release(this.lock, "guest");
        this.lock = null;
        this.releasePending = false;
        if (this.phase !== "active") {
          this.checkpointFailed();
          throw new Error("Gast-Speicherung während der Freigabe fehlgeschlagen.");
        }
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
    }
    // Eng begrenzter Labor-Abbruch nach bestätigtem Heimat-Save: vor Beginn
    // oder nach Abschluss der Installation, aber nie während Teilinstallation
    // oder nach Freigabe. Sperren und Marker bleiben bewusst bestehen; Timer,
    // weitere Tabs und eine sichere Entsperrung sind noch nicht gelöst.
    async restoreFailedEntry() {
      if (this.phase !== "failed" || !this.lock || !["home", "guest"].includes(this.entryRollback) || this.session.phase !== "active")
        throw new Error("Eintritt nicht wiederherstellbar.");
      this.phase = "restoring-entry";
      try {
        this.session.checkCurrent();
        if (this.entryRollback === "home") {
          if (JSON.stringify(captureHome(this.getState())) !== JSON.stringify(this.home))
            throw new Error("Heimatstand während Eintritt geändert.");
        } else {
          const expected = captureHome(this.home);
          await this.installHome(captureHome(expected));
          this.session.checkCurrent();
          if (stable2(captureHome(this.getState())) !== stable2(expected)) throw new Error("Heimatinstallation nicht bestätigt.");
        }
        this.entryRollback = false;
        this.session.checkCurrent();
        this.session.phase = "closed";
        this.phase = "home-locked";
      } catch (error) {
        this.phase = "failed";
        throw error;
      }
    }
    checkpoint() {
      if (this.phase !== "active") throw new Error("Gastbetrieb nicht aktiv.");
      try {
        const pending = this.session.checkpoint(this.getState());
        return new Promise((resolve, reject) => {
          let timedOut = false;
          const timer = this.setTimer(() => {
            timedOut = true;
            this.session.failPending();
            this.checkpointFailed();
            reject(new Error("Cloud-Speicherung dauert zu lange."));
          }, this.checkpointTimeoutMs);
          pending.then((result) => {
            this.clearTimer(timer);
            if (!timedOut) resolve(result);
          }, (error) => {
            this.clearTimer(timer);
            if (!timedOut) {
              this.checkpointFailed();
              reject(error);
            }
          });
        });
      } catch (error) {
        this.checkpointFailed();
        throw error;
      }
    }
    // Ein gezielter Wiederholungsversuch nach Checkpoint- oder Rückkehr-Savefehler.
    // Nur mit gehaltener Eingabesicherung; Fehler oder Sitzungswechsel lassen
    // die Sperren bestehen. Einstieg-/Installationsfehler bleiben offen.
    async recover() {
      if (this.phase !== "failed" || !this.lock || !this.quarantine || this.session.phase !== "failed")
        throw new Error("Wiederherstellung nicht verfügbar.");
      this.phase = "recovering";
      try {
        const restored = await this.session.recover(this.getState());
        this.session.checkCurrent();
        const expected = captureHome(restored);
        await this.installHome(captureHome(expected));
        this.session.checkCurrent();
        if (stable2(captureHome(this.getState())) !== stable2(expected)) throw new Error("Heimatinstallation nicht bestätigt.");
        if (this.bridgeToken) {
          this.saveBridge.detach(this.bridgeToken);
          this.bridgeToken = null;
        }
        await this.release(this.lock, "home");
        this.lock = null;
        this.session.checkCurrent();
        if (stable2(captureHome(this.getState())) !== stable2(expected)) throw new Error("Heimatstand während Freigabe geändert.");
        if (this.reloadToken) {
          const cleared = this.reloadMarker.clear(this.reloadToken);
          if (cleared && typeof cleared.then === "function") {
            Promise.resolve(cleared).catch(() => {
            });
            throw new Error("Absturzmarker muss synchron entfernt werden.");
          }
          this.reloadToken = null;
        }
        this.phase = "closed";
      } catch (error) {
        this.phase = "failed";
        this.checkpointFailed();
        throw error;
      }
    }
    async leave() {
      if (this.phase !== "active" || this.releasePending) throw new Error("Gastbetrieb nicht aktiv.");
      this.phase = "locking-exit";
      try {
        this.lock = await this.acquire();
        if (!this.lock) throw new Error("Übergangssperre fehlt.");
        this.phase = "leaving";
        const restored = await this.session.finish(this.getState());
        this.session.checkCurrent();
        const expected = captureHome(restored);
        await this.installHome(captureHome(expected));
        this.session.checkCurrent();
        if (stable2(captureHome(this.getState())) !== stable2(expected)) throw new Error("Heimatinstallation nicht bestätigt.");
        if (this.bridgeToken) {
          this.saveBridge.detach(this.bridgeToken);
          this.bridgeToken = null;
        }
        await this.release(this.lock, "home");
        this.lock = null;
        this.session.checkCurrent();
        if (stable2(captureHome(this.getState())) !== stable2(expected)) throw new Error("Heimatstand während Freigabe geändert.");
        if (this.reloadToken) {
          const cleared = this.reloadMarker.clear(this.reloadToken);
          if (cleared && typeof cleared.then === "function") {
            Promise.resolve(cleared).catch(() => {
            });
            throw new Error("Absturzmarker muss synchron entfernt werden.");
          }
          this.reloadToken = null;
        }
        this.phase = "closed";
      } catch (error) {
        this.checkpointFailed();
        throw error;
      }
    }
  };

  // src/multiplayer/guest-slot-transition-adapter.mjs
  var copy6 = (x) => JSON.parse(JSON.stringify(x));
  var obj5 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var id2 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var hash2 = (x) => typeof x === "string" && /^[a-f0-9]{64}$/.test(x);
  var stable3 = (x) => Array.isArray(x) ? "[" + x.map(stable3).join(",") + "]" : obj5(x) ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable3(x[k])).join(",") + "}" : JSON.stringify(x);
  function createGuestSlotTransitionAdapter({ guards, fence, journal, readSlot, fingerprint, getState, isCurrent, isProtected, flushExisting, installGuest, installHome, saveBridge, experimentalJournalRelease = false }) {
    if (!guards || ["acquire", "release", "quarantine"].some((k) => typeof guards[k] !== "function") || !fence || typeof fence.begin !== "function" || !journal || ["state", "retry", "beginWrite"].some((k) => typeof journal[k] !== "function") || [readSlot, fingerprint, getState, isCurrent, isProtected, flushExisting, installGuest, installHome].some((f) => typeof f !== "function") || typeof experimentalJournalRelease !== "boolean" || experimentalJournalRelease && typeof journal.beginRelease !== "function") throw Error("Slot-Übergang unvollständig.");
    let stage = "new", slot = null, installed = null, releaseContext = null;
    const check = () => {
      if (isCurrent() !== true || isProtected() !== true) throw Error("Slot-Übergang nicht geschützt.");
    };
    const marker = async () => {
      check();
      const state = await journal.state();
      check();
      const m = state?.marker;
      if (state?.pending || !obj5(m) || m.phase !== "active" || m.slot !== slot || !id2(m.lockId) || !hash2(m.digest)) throw Error("Slotjournal nicht aktiv.");
      return copy6(m);
    };
    const read = async () => {
      const m = await marker(), value = await readSlot({ slot: m.slot, lockId: m.lockId, expectedDigest: m.digest });
      check();
      if (!obj5(value) || value.slot !== m.slot || value.lockId !== m.lockId || value.digest !== m.digest || !obj5(value.save)) throw Error("Heimatstand nicht bestätigt.");
      const snapshot = copy6(value.save), digest = await fingerprint(copy6(snapshot));
      check();
      if (digest !== m.digest || stable3(value.save) !== stable3(snapshot)) throw Error("Heimatstand nicht bestätigt.");
      const again = await marker();
      check();
      if (stable3(again) !== stable3(m)) throw Error("Slotjournal geändert.");
      return snapshot;
    };
    const flush = async () => {
      check();
      await flushExisting();
      check();
      if (stage === "new") {
        const home = captureHome(getState());
        slot = home.saveSlot;
        const digest = await fingerprint(copy6(home));
        check();
        if (stable3(captureHome(getState())) !== stable3(home)) throw Error("Heimatstand während Digest geändert.");
        if (!hash2(digest)) throw Error("Heimatdigest ungültig.");
        stage = "locking";
        await fence.begin(slot, digest);
        check();
        await journal.retry();
        check();
        const remote = await read();
        if (stable3(remote) !== stable3(home) || stable3(captureHome(getState())) !== stable3(home)) throw Error("Heimatstand während Eintritt geändert.");
        stage = "active";
      } else if (stage !== "active") throw Error("Slot-Übergang nicht bereit.");
    };
    const write = async (projected) => {
      check();
      if (stage !== "active") throw Error("Slot nicht aktiv.");
      const snapshot = captureHome(projected);
      await journal.beginWrite(snapshot);
      check();
      await journal.retry();
      check();
      const confirmed2 = await read();
      check();
      if (stable3(confirmed2) !== stable3(snapshot)) throw Error("Gastfortschritt nicht vollständig bestätigt.");
    };
    const releaseRequest = () => {
      const context = releaseContext;
      if (!context) throw Error("Slotfreigabe nicht vorbereitet.");
      const expected = { slot: context.slot, lockId: context.lockId, digest: context.digest };
      return { expected, release: async () => {
        check();
        let record3 = await journal.state();
        check();
        if (!record3.marker || record3.marker.slot !== expected.slot || record3.marker.lockId !== expected.lockId || record3.marker.digest !== expected.digest || stable3(captureHome(getState())) !== stable3(context.home)) throw Error("Heimatstand vor Slotfreigabe geändert.");
        if (record3.marker.phase === "active" && !record3.pending) {
          await journal.beginRelease();
          check();
          record3 = await journal.state();
          check();
        }
        if (record3.pending) {
          if (record3.pending.kind !== "release") throw Error("Anderer Slotvorgang offen.");
          await journal.retry();
          check();
          record3 = await journal.state();
          check();
        }
        if (record3.pending || record3.marker?.phase !== "released" || record3.marker.slot !== expected.slot || record3.marker.lockId !== expected.lockId || record3.marker.digest !== expected.digest || stable3(captureHome(getState())) !== stable3(context.home)) throw Error("Slotfreigabe nicht bestätigt.");
        return { status: "released", ...expected };
      } };
    };
    const transition = new GuestTransition({
      acquire: () => guards.acquire(),
      quarantine: () => guards.quarantine(),
      getState,
      isCurrent,
      flush,
      write,
      saveBridge,
      installGuest: async (host, home) => {
        check();
        await installGuest(host, home);
        check();
      },
      installHome: async () => {
        check();
        const home = await read();
        check();
        await installHome(copy6(home));
        check();
        if (stable3(captureHome(getState())) !== stable3(home)) throw Error("Heimatinstallation nicht bestätigt.");
        const again = await read();
        if (stable3(again) !== stable3(home) || stable3(captureHome(getState())) !== stable3(home)) throw Error("Heimatstand während Rückkehr geändert.");
        installed = copy6(home);
      },
      release: async (proof, mode) => {
        check();
        if (mode === "guest") {
          await read();
          check();
          await guards.release(proof, mode);
          return;
        }
        if (mode !== "home" || !installed || stable3(captureHome(getState())) !== stable3(installed)) throw Error("Heimatfreigabe nicht bestätigt.");
        const home = await read();
        if (stable3(home) !== stable3(installed)) throw Error("Heimatstand vor Freigabe geändert.");
        if (experimentalJournalRelease) {
          const m = await marker();
          check();
          const digest = await fingerprint(copy6(home));
          check();
          if (stable3(captureHome(getState())) !== stable3(home) || digest !== m.digest) throw Error("Slotdigest vor Freigabe geändert.");
          releaseContext = { slot: m.slot, lockId: m.lockId, digest: m.digest, home: copy6(home) };
          stage = "releasing";
          await guards.release(proof, "home", releaseRequest());
          stage = "released";
          return;
        }
        stage = "home-locked";
        throw Error("Heimat bestätigt, Freigabe benötigt vollständige Recovery.");
      }
    });
    return Object.freeze({
      transition,
      getStage: () => stage,
      async recoverRelease() {
        throw Error("Freigabebeleg historisch; Slot erneut sperren und Heimat wiederherstellen.");
      }
    });
  }

  // src/multiplayer/guest-world-swap.mjs
  var WORLD_FIELDS = Object.freeze([
    "worldSeed",
    "sector",
    "startSector",
    "worldPOIs",
    "currentMap",
    "explored",
    "visitedSectors",
    "discoveredPOIs",
    "hiddenItems",
    "radClouds",
    "zone",
    "cooldowns",
    "dungeonLevel",
    "dungeonType",
    "savedPosition",
    "sectorExploredCache"
  ]);
  var copy7 = (v) => JSON.parse(JSON.stringify(v));
  var object2 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function createGuestWorldSwap(game, worldGen, isLocked) {
    if (!game || !worldGen || typeof worldGen.setSeed !== "function" || typeof isLocked !== "function" || !Number.isInteger(game.MAP_W) || !Number.isInteger(game.MAP_H) || !Number.isInteger(game.WORLD_W) || !Number.isInteger(game.WORLD_H))
      throw new Error("Weltadapter unvollständig.");
    let homeCache = null, phase = "home";
    const locked = () => {
      if (!isLocked()) throw new Error("Weltwechsel ohne Sperre verweigert.");
    };
    const coord4 = (p, w, h) => object2(p) && Number.isInteger(p.x) && p.x >= 0 && p.x < w && Number.isInteger(p.y) && p.y >= 0 && p.y < h;
    const mapValid = (map) => Array.isArray(map) && map.length === game.MAP_H && map.every((row) => Array.isArray(row) && row.length === game.MAP_W && row.every((tile) => typeof tile === "string" && tile.length === 1));
    const checkCache = (cache) => {
      if (!object2(cache) || Object.keys(cache).length > game.WORLD_W * game.WORLD_H) throw new Error("Ungültiger Kartenspeicher.");
      for (const [key6, value] of Object.entries(cache)) {
        const match = /^(0|[1-9]\d*),(0|[1-9]\d*)$/.exec(key6);
        if (!match || +match[1] >= game.WORLD_W || +match[2] >= game.WORLD_H || !object2(value) || typeof value.biome !== "string" || value.biome.length > 40 || !mapValid(value.layout))
          throw new Error("Ungültiger Kartenspeicher.");
      }
    };
    const validate2 = (state, cache) => {
      if (!object2(state) || !Number.isSafeInteger(state.worldSeed) || state.worldSeed <= 0 || !coord4(state.sector, game.WORLD_W, game.WORLD_H) || !coord4(state.player, game.MAP_W, game.MAP_H) || !mapValid(state.currentMap) || state.view !== "map" || state.dungeonLevel || state.inDialog || state.enemy || state.isGameOver)
        throw new Error("Weltzustand für Wechsel nicht geeignet.");
      checkCache(cache);
      const current = cache[`${state.sector.x},${state.sector.y}`];
      if (!current || JSON.stringify(current.layout) !== JSON.stringify(state.currentMap))
        throw new Error("Sektorkarte stimmt nicht mit Kartenspeicher überein.");
    };
    const redraw = () => {
      worldGen.setSeed(game.state.worldSeed);
      if (typeof game.renderStaticMap === "function") game.renderStaticMap();
      if (typeof game.draw === "function") game.draw();
    };
    return Object.freeze({
      installGuest(host, home) {
        locked();
        if (phase !== "home") throw new Error("Weltwechsel bereits gestartet.");
        validate2(game.state, game.worldData);
        if (!host || !object2(host.state)) throw new Error("Gastgeberwelt fehlt.");
        validate2(host.state, host.worldData);
        const original = captureHome(home);
        if (JSON.stringify(original) !== JSON.stringify(game.state)) throw new Error("Heimatstand hat sich geändert.");
        const cache = copy7(host.worldData), replacement = copy7(original);
        for (const key6 of WORLD_FIELDS) {
          delete replacement[key6];
          if (Object.hasOwn(host.state, key6) && host.state[key6] !== void 0) replacement[key6] = copy7(host.state[key6]);
        }
        replacement.player = copy7(host.state.player);
        replacement.camp = null;
        replacement.savedCampStorage = null;
        replacement.savedCampLevel = null;
        replacement.currentMap = cache[`${replacement.sector.x},${replacement.sector.y}`].layout;
        homeCache = copy7(game.worldData);
        phase = "installing";
        game.worldData = cache;
        game.state = replacement;
        redraw();
        phase = "guest";
      },
      installHome(restored) {
        locked();
        if (!homeCache || !["guest", "installing", "restoring"].includes(phase)) throw new Error("Heimat-Kartenspeicher fehlt.");
        const state = captureHome(restored), cache = copy7(homeCache);
        validate2(state, cache);
        state.currentMap = cache[`${state.sector.x},${state.sector.y}`].layout;
        phase = "restoring";
        game.worldData = cache;
        game.state = state;
        redraw();
        phase = "home";
        homeCache = null;
      },
      getPhase: () => phase
    });
  }

  // src/multiplayer/team-network-identity.mjs
  async function createTeamNetworkIdentity(network, getState, crypto = globalThis.crypto) {
    if (!network || typeof getState !== "function" || !crypto?.subtle || typeof crypto.subtle.digest !== "function")
      throw new Error("Trupp-Identität unvollständig.");
    const uid = network.myId, session = network.sessionId, state = getState(), slot = state?.saveSlot, name = state?.playerName;
    const validUid3 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "constructor", "prototype"].includes(x);
    if (!validUid3(uid) || typeof session !== "string" || !session || session.length > 256 || !state || state.isGameOver || !Number.isInteger(slot) || slot < 0 || slot > 4 || typeof name !== "string" || !name || name.length > 80)
      throw new Error("Ungültige Trupp-Sitzung.");
    const check = () => {
      if (!network.db || !network.active || network.sessionLost || network.myId !== uid || network.sessionId !== session || network.auth?.currentUser?.uid !== uid || getState() !== state || state.isGameOver || state.saveSlot !== slot || state.playerName !== name)
        throw new Error("Sitzung oder Charakter geändert.");
    };
    check();
    const bytes = new TextEncoder().encode(JSON.stringify(["pipboy-team-outbox-v1", uid, session, slot, name]));
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    check();
    if (!(digest instanceof ArrayBuffer) || digest.byteLength !== 32) throw new Error("Sitzungs-Fingerabdruck ungültig.");
    const sessionTag = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("");
    return Object.freeze({ getIdentity() {
      check();
      return Object.freeze({ account: uid, sessionTag });
    }, check });
  }

  // src/multiplayer/team-swap-identity.mjs
  async function createTeamSwapIdentity({ network, getState, isLocked, crypto }) {
    if (!network || typeof getState !== "function" || typeof isLocked !== "function") throw new Error("Weltwechsel-Identität unvollständig.");
    let identity = await createTeamNetworkIdentity(network, getState, crypto), busy = false, invalid = false, generation = 0;
    const check = () => {
      if (busy || invalid) throw new Error("Weltwechsel-Identität nicht verfügbar.");
      identity.check();
    };
    return Object.freeze({
      check,
      capture() {
        check();
        const captured = generation;
        return () => {
          check();
          if (generation !== captured) throw new Error("Weltwechsel während Truppaufruf.");
        };
      },
      getIdentity() {
        check();
        return identity.getIdentity();
      },
      async install(install, ...args) {
        if (typeof install !== "function") throw new Error("Weltinstallation fehlt.");
        check();
        if (isLocked() !== true) throw new Error("Weltwechsel ohne Sperre verweigert.");
        const old = getState(), uid = network.myId, session = network.sessionId, user = network.auth?.currentUser;
        const slot = old?.saveSlot, name = old?.playerName;
        busy = true;
        generation++;
        try {
          await install(...args);
          const next = getState();
          if (isLocked() !== true || !next || next === old || next.saveSlot !== slot || next.playerName !== name || next.isGameOver || network.myId !== uid || network.sessionId !== session || network.auth?.currentUser !== user)
            throw new Error("Identität bei Weltwechsel geändert.");
          const bound = await createTeamNetworkIdentity(network, getState, crypto);
          if (isLocked() !== true || getState() !== next || network.myId !== uid || network.sessionId !== session || network.auth?.currentUser !== user || next.saveSlot !== slot || next.playerName !== name || next.isGameOver) throw new Error("Identität bei Weltwechsel geändert.");
          bound.check();
          identity = bound;
        } catch (error) {
          invalid = true;
          throw error;
        } finally {
          busy = false;
        }
      }
    });
  }

  // src/multiplayer/guest-slot-game-runtime.mjs
  var copy8 = (x) => JSON.parse(JSON.stringify(x));
  var validUid = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "constructor", "prototype"].includes(x);
  async function sessionTagFor(crypto, uid, session, slot, name) {
    if (!crypto?.subtle || typeof crypto.subtle.digest !== "function") throw Error("Sitzungs-Fingerabdruck nicht verfügbar.");
    const bytes = new TextEncoder().encode(JSON.stringify(["pipboy-guest-slot-v1", uid, session, slot, name]));
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    if (!(digest instanceof ArrayBuffer) || digest.byteLength !== 32) throw Error("Sitzungs-Fingerabdruck ungültig.");
    return [...new Uint8Array(digest)].map((n) => n.toString(16).padStart(2, "0")).join("");
  }
  async function createGuestSlotGameRuntime({ window: window2, http, identity: providedIdentity, crypto, indexedDB, experimentalJournalRelease = false } = {}) {
    if (!window2 || !window2.Game || !window2.Network || !window2.CoopInputGuard || !window2.CoopSaveGuard || !window2.CoopGuestSaveBridge || !window2.CoopReloadBarrier || !window2.WorldGen || !window2.localStorage)
      throw Error("Spielkern für Slotübergang unvollständig.");
    if (!http || ["acquireLabSlot", "writeLabSlot", "resolveLabSlot", "releaseLabSlot", "adoptLabSlot", "recoverLabSlotBoundary", "readLabSlot"].some((k) => typeof http[k] !== "function"))
      throw Error("Slot-Transport unvollständig.");
    const network = window2.Network, game = window2.Game;
    const cryptoImpl = crypto || window2.crypto;
    if (!cryptoImpl || typeof cryptoImpl.getRandomValues !== "function") throw Error("Krypto für Slotübergang fehlt.");
    const idb = indexedDB || window2.indexedDB;
    if (!idb || typeof idb.open !== "function") throw Error("IndexedDB für Slotjournal fehlt.");
    const state = game.state;
    if (!network.active || !validUid(network.myId) || typeof network.sessionId !== "string" || !network.sessionId || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== network.myId || !state || state.isGameOver || !Number.isInteger(state.saveSlot) || state.saveSlot < 0 || state.saveSlot > 4 || typeof state.playerName !== "string" || !state.playerName)
      throw Error("Aktive Sitzung für Slotübergang erforderlich.");
    const uid = network.myId, session = network.sessionId, slot = state.saveSlot, name = state.playerName;
    const sessionTag = await sessionTagFor(cryptoImpl, uid, session, slot, name);
    const getIdentity = () => {
      if (!network.active || network.myId !== uid || network.sessionId !== session || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== uid || game.state?.saveSlot !== slot || game.state?.playerName !== name || game.state?.isGameOver)
        throw Error("Sitzung oder Charakter geändert.");
      return { account: uid, session, sessionTag };
    };
    const store = createGuestSlotJournalStore(idb);
    const journal = createGuestSlotJournal({
      store,
      getIdentity,
      crypto: cryptoImpl,
      acquire: http.acquireLabSlot,
      write: http.writeLabSlot,
      resolveWrite: http.resolveLabSlot,
      release: http.releaseLabSlot,
      adopt: http.adoptLabSlot,
      recoverBoundary: http.recoverLabSlotBoundary
    });
    const guards = createGuestTransitionGuards(window2.CoopInputGuard, window2.CoopSaveGuard);
    const fence = createGuestSlotBootFence({ storage: window2.localStorage, journal });
    const isLocked = () => window2.CoopInputGuard.isLocked() && window2.CoopSaveGuard.isLocked();
    const swap = createGuestWorldSwap(game, window2.WorldGen, isLocked);
    const identity = providedIdentity || await createTeamSwapIdentity({ network, getState: () => game.state, isLocked, crypto: cryptoImpl });
    if (!identity || typeof identity.check !== "function" || typeof identity.install !== "function") throw Error("Truppidentität für Slotübergang fehlt.");
    const adapter = createGuestSlotTransitionAdapter({
      guards,
      fence,
      journal,
      experimentalJournalRelease,
      readSlot: http.readLabSlot,
      fingerprint: (save) => fingerprintSlotSnapshotWeb(copy8(save), cryptoImpl),
      getState: () => game.state,
      isCurrent: () => {
        try {
          identity.check();
          return true;
        } catch {
          return false;
        }
      },
      isProtected: () => window2.CoopSaveGuard.isLocked(),
      flushExisting: () => network.flushSavesForSlot(game.state.saveSlot),
      saveBridge: window2.CoopGuestSaveBridge,
      installGuest: (...args) => identity.install(swap.installGuest, ...args),
      installHome: (...args) => identity.install(swap.installHome, ...args)
    });
    return Object.freeze({
      transition: adapter.transition,
      adapter,
      guards,
      fence,
      journal,
      swap,
      identity,
      getStage: adapter.getStage,
      getIdentity
    });
  }
  async function createGuestSlotRecoveryRuntime({ window: window2, http, identity: providedIdentity, crypto, indexedDB, locks, reacquireReleased = false } = {}) {
    if (!window2 || !window2.Game || !window2.Network || !window2.CoopInputGuard || !window2.CoopSaveGuard || !window2.CoopReloadBarrier || !window2.WorldGen || !window2.localStorage)
      throw Error("Spielkern für Slot-Recovery unvollständig.");
    if (!http || ["acquireLabSlot", "writeLabSlot", "resolveLabSlot", "releaseLabSlot", "adoptLabSlot", "recoverLabSlotBoundary", "readLabSlot"].some((k) => typeof http[k] !== "function"))
      throw Error("Slot-Transport unvollständig.");
    const network = window2.Network, game = window2.Game;
    const cryptoImpl = crypto || window2.crypto;
    if (!cryptoImpl || typeof cryptoImpl.getRandomValues !== "function") throw Error("Krypto für Slot-Recovery fehlt.");
    const idb = indexedDB || window2.indexedDB;
    if (!idb || typeof idb.open !== "function") throw Error("IndexedDB für Slot-Recovery fehlt.");
    const state = game.state;
    if (!network.active || !validUid(network.myId) || typeof network.sessionId !== "string" || !network.sessionId || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== network.myId || !state || state.isGameOver || !Number.isInteger(state.saveSlot) || state.saveSlot < 0 || state.saveSlot > 4 || typeof state.playerName !== "string" || !state.playerName)
      throw Error("Aktive Sitzung für Slot-Recovery erforderlich.");
    if (!window2.CoopInputGuard.isLocked()) window2.CoopInputGuard.lock();
    if (!window2.CoopSaveGuard.isLocked()) window2.CoopSaveGuard.lock();
    const uid = network.myId, session = network.sessionId, slot = state.saveSlot, name = state.playerName;
    const sessionTag = await sessionTagFor(cryptoImpl, uid, session, slot, name);
    const getIdentity = () => {
      if (!network.active || network.myId !== uid || network.sessionId !== session || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== uid || game.state?.saveSlot !== slot || game.state?.playerName !== name || game.state?.isGameOver)
        throw Error("Sitzung oder Charakter geändert.");
      return { account: uid, session, sessionTag };
    };
    const isLocalLocked = () => window2.CoopInputGuard.isLocked() && window2.CoopSaveGuard.isLocked();
    const identity = providedIdentity || await createTeamSwapIdentity({ network, getState: () => game.state, isLocked: isLocalLocked, crypto: cryptoImpl });
    if (!identity || typeof identity.check !== "function" || typeof identity.install !== "function") throw Error("Truppidentität für Slot-Recovery fehlt.");
    const store = createGuestSlotJournalStore(idb);
    const journal = createGuestSlotJournal({
      store,
      getIdentity,
      crypto: cryptoImpl,
      acquire: http.acquireLabSlot,
      write: http.writeLabSlot,
      resolveWrite: http.resolveLabSlot,
      release: http.releaseLabSlot,
      adopt: http.adoptLabSlot,
      recoverBoundary: http.recoverLabSlotBoundary
    });
    const runRestore = async (isLocked) => createGuestSlotRecoveryFlow({
      journal,
      getIdentity,
      isLocked,
      reacquireReleased,
      verifyLock: async (m) => {
        const read = await http.readLabSlot({ slot: m.slot, lockId: m.lockId, expectedDigest: m.digest });
        return !!read && read.slot === m.slot && read.lockId === m.lockId && read.digest === m.digest;
      },
      loadHome: async (s) => {
        const m = (await journal.state()).marker;
        const read = await http.readLabSlot({ slot: s, lockId: m.lockId, expectedDigest: m.digest });
        return read.save;
      },
      fingerprint: (save) => fingerprintSlotSnapshotWeb(copy8(save), cryptoImpl),
      installHome: async (home) => identity.install(async (s) => {
        game.state = s;
        window2.WorldGen.setSeed(s.worldSeed);
        if (typeof game.renderStaticMap === "function") game.renderStaticMap();
        if (typeof game.draw === "function") game.draw();
      }, home),
      getState: () => game.state
    }).restore();
    return Object.freeze({
      journal,
      identity,
      getIdentity,
      async restore() {
        if (locks) {
          const scope = createGuestSlotExclusiveScope({ locks, isCurrent: () => {
            try {
              identity.check();
              return isLocalLocked();
            } catch {
              return false;
            }
          } });
          return scope.run((lease) => runRestore(() => lease.isLocked() && isLocalLocked()));
        }
        return runRestore(isLocalLocked);
      }
    });
  }

  // src/multiplayer/team-world-runtime.mjs
  function createTeamWorldRuntime({
    role,
    teamId,
    host,
    until,
    readTeam,
    serverNow,
    publishSector,
    loadSector,
    transition,
    makePositions,
    showPositions,
    clearPositions,
    setIntervalFn = setInterval,
    clearIntervalFn = clearInterval,
    intervalMs = 3e3,
    setTimeoutFn = setTimeout,
    clearTimeoutFn = clearTimeout,
    pulseTimeoutMs = 12e3
  }) {
    if (!["host", "guest"].includes(role) || typeof teamId !== "string" || !/^[a-f0-9]{32}$/.test(teamId) || typeof host !== "string" || !host || !Number.isSafeInteger(until) || [readTeam, serverNow, makePositions, showPositions, clearPositions, setIntervalFn, clearIntervalFn, setTimeoutFn, clearTimeoutFn].some((fn) => typeof fn !== "function") || role === "host" && typeof publishSector !== "function" || role === "guest" && (typeof loadSector !== "function" || !transition || ["enter", "leave", "checkpointFailed"].some((k) => typeof transition[k] !== "function") || typeof transition.session?.failPending !== "function") || !Number.isInteger(intervalMs) || intervalMs < 1e3 || intervalMs > 1e4 || !Number.isInteger(pulseTimeoutMs) || pulseTimeoutMs < 1e3 || pulseTimeoutMs > 6e4)
      throw new Error("Trupp-Weltablauf unvollständig.");
    let phase = "new", timer = null, positions = null, inFlight = null, activePulse = null, generation = 0, failure = null;
    const teamCheck = async () => {
      const team = await readTeam();
      const now = await serverNow();
      if (!team || team.id !== teamId || team.status !== "active" || team.host !== host || team.until !== until || !Number.isFinite(now) || now >= until)
        throw new Error("Trupp nicht mehr aktiv.");
      return true;
    };
    const stopTimer = () => {
      if (timer !== null) {
        clearIntervalFn(timer);
        timer = null;
      }
    };
    const hide = () => {
      if (positions) positions.stop();
      clearPositions();
    };
    const fail = (error) => {
      failure = error;
      generation++;
      stopTimer();
      hide();
      if (role === "guest" && transition.phase === "active") {
        transition.session.failPending();
        transition.checkpointFailed();
      }
      phase = "failed";
    };
    const tick = async (run) => {
      await teamCheck();
      if (run !== generation) return;
      if (role === "host") await publishSector(until, teamId);
      if (run !== generation) return;
      await positions.refresh();
      if (run !== generation) return;
      await teamCheck();
    };
    const pulse = () => {
      if (phase !== "active") return Promise.resolve(false);
      if (activePulse) return activePulse;
      const run = generation, operation = tick(run);
      inFlight = operation;
      operation.then(() => {
        if (inFlight === operation) inFlight = null;
      }, () => {
        if (inFlight === operation) inFlight = null;
      });
      let timeout;
      const deadline = new Promise((_, reject) => {
        timeout = setTimeoutFn(() => reject(new Error("Truppverbindung antwortet nicht.")), pulseTimeoutMs);
      });
      const task = Promise.race([operation, deadline]).then(() => run === generation, (error) => {
        if (run === generation) fail(error);
        throw error;
      }).finally(() => clearTimeoutFn(timeout));
      activePulse = task;
      task.then(() => {
        if (activePulse === task) activePulse = null;
      }, () => {
        if (activePulse === task) activePulse = null;
      });
      return task;
    };
    return Object.freeze({
      getPhase: () => phase,
      getFailure: () => failure,
      async start() {
        if (phase !== "new") throw new Error("Trupp-Weltablauf bereits gestartet.");
        phase = "starting";
        try {
          await teamCheck();
          if (role === "host") await publishSector(until, teamId);
          else {
            const snapshot = await loadSector(until, teamId);
            if (!snapshot || snapshot.teamId !== teamId || !snapshot.world || snapshot.isFresh !== void 0 && typeof snapshot.isFresh !== "function") throw new Error("Sektor gehört zu einer anderen Truppgeneration.");
            const entryCheck = async () => {
              await teamCheck();
              if (snapshot.isFresh && snapshot.isFresh() !== true) throw new Error("Sektorstand vor Eintritt abgelaufen.");
              return true;
            };
            await entryCheck();
            await transition.enter(snapshot.world, entryCheck);
          }
          positions = makePositions(teamId);
          if (!positions || ["start", "stop", "refresh", "isActive", "getVisible"].some((k) => typeof positions[k] !== "function"))
            throw new Error("Positionsanzeige fehlt.");
          positions.start();
          showPositions(positions);
          phase = "active";
          generation++;
          await pulse();
          if (phase !== "active") throw failure || new Error("Truppverbindung unterbrochen.");
          timer = setIntervalFn(() => {
            pulse().catch(() => {
            });
          }, intervalMs);
        } catch (error) {
          if (phase !== "failed") fail(error);
          throw error;
        }
      },
      pulse,
      async recover() {
        if (role !== "guest" || phase !== "failed" || typeof transition.recover !== "function")
          throw new Error("Trupp-Wiederherstellung nicht verfügbar.");
        phase = "recovering";
        stopTimer();
        hide();
        try {
          if (inFlight) await inFlight.catch(() => {
          });
          await transition.recover();
          phase = "closed";
          failure = null;
        } catch (error) {
          phase = "failed";
          failure = error;
          throw error;
        }
      },
      async stop() {
        if (!["active", "failed"].includes(phase)) throw new Error("Trupp-Weltablauf nicht aktiv.");
        const failed = phase === "failed";
        phase = "stopping";
        generation++;
        stopTimer();
        hide();
        if (inFlight) await inFlight.catch(() => {
        });
        if (role === "guest") {
          try {
            if (failed) throw new Error("Gast-Rückkehr benötigt gesonderte Wiederherstellung.");
            await transition.leave();
          } catch (error) {
            phase = "failed";
            failure = error;
            throw error;
          }
        }
        phase = "closed";
      }
    });
  }

  // src/multiplayer/team-walk-runtime.mjs
  function createTeamWalkRuntime({ runtime, makeWalker }) {
    if (!runtime || ["getPhase", "start", "pulse", "stop", "recover"].some((k) => typeof runtime[k] !== "function") || typeof makeWalker !== "function")
      throw new Error("Laufablauf unvollständig.");
    let phase = "new", walker = null;
    const shutWalker = () => {
      if (!walker) return;
      const previous = walker;
      walker = null;
      previous.stop();
    };
    const stillActive = () => phase === "active" && runtime.getPhase() === "active";
    return Object.freeze({
      getPhase() {
        return phase === "active" && runtime.getPhase() !== "active" ? "failed" : phase;
      },
      async start() {
        if (phase !== "new") throw new Error("Laufablauf bereits gestartet.");
        phase = "starting";
        try {
          await runtime.start();
          if (runtime.getPhase() !== "active") throw new Error("Truppverbindung nicht aktiv.");
          walker = makeWalker();
          if (!walker || ["start", "move", "stop"].some((k) => typeof walker[k] !== "function")) {
            walker = null;
            throw new Error("Laufcontroller fehlt.");
          }
          walker.start();
          if (runtime.getPhase() !== "active") throw new Error("Truppverbindung nicht aktiv.");
          phase = "active";
        } catch (error) {
          phase = "failed";
          if (walker) {
            try {
              shutWalker();
            } catch {
            }
          }
          throw error;
        }
      },
      move(dx, dy) {
        if (!stillActive()) {
          if (phase === "active") {
            phase = "failed";
            shutWalker();
          }
          throw new Error("Laufablauf nicht aktiv.");
        }
        try {
          return walker.move(dx, dy);
        } catch (error) {
          phase = "failed";
          try {
            shutWalker();
          } catch {
          }
          throw error;
        }
      },
      async pulse() {
        if (!stillActive()) throw new Error("Laufablauf nicht aktiv.");
        try {
          return await runtime.pulse();
        } catch (error) {
          phase = "failed";
          try {
            shutWalker();
          } catch {
          }
          throw error;
        }
      },
      async stop() {
        if (!["active", "failed"].includes(phase)) throw new Error("Laufablauf nicht aktiv.");
        phase = "stopping";
        try {
          shutWalker();
          await runtime.stop();
          phase = "closed";
        } catch (error) {
          phase = "failed";
          throw error;
        }
      },
      async recover() {
        if (phase !== "failed" && !(phase === "active" && runtime.getPhase() === "failed")) throw new Error("Lauf-Wiederherstellung nicht verfügbar.");
        phase = "recovering";
        try {
          shutWalker();
          await runtime.recover();
          phase = "closed";
        } catch (error) {
          phase = "failed";
          throw error;
        }
      }
    });
  }

  // src/multiplayer/team-walk-only.mjs
  var object3 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var range = (x, max) => Number.isInteger(x) && x >= 0 && x < max;
  var WALKABLE = /* @__PURE__ */ new Set([".", ",", "_", ";", '"', "=", "+"]);
  function createTeamWalkOnly({ game, isCurrent, isInputLocked, onMove, onBoundary }) {
    if (!game || !Number.isInteger(game.MAP_W) || game.MAP_W < 1 || !Number.isInteger(game.MAP_H) || game.MAP_H < 1 || [isCurrent, isInputLocked, onMove].some((fn) => typeof fn !== "function") || onBoundary !== void 0 && typeof onBoundary !== "function") throw new Error("Laufcontroller unvollständig.");
    let phase = "new", state = null, map = null, player = null, sector = null, sectorX = null, sectorY = null, worldSeed = null;
    const valid2 = () => {
      if (isCurrent() !== true || isInputLocked() !== false || game.state !== state || !object3(state) || state.player !== player || state.currentMap !== map || state.sector !== sector || sector.x !== sectorX || sector.y !== sectorY || state.worldSeed !== worldSeed || state.view !== "map" || state.isGameOver || state.inDialog || state.enemy || state.dungeonLevel || !range(player.x, game.MAP_W) || !range(player.y, game.MAP_H)) throw new Error("Laufmodus nicht mehr sicher.");
    };
    return Object.freeze({
      getPhase: () => phase,
      start() {
        if (phase !== "new") throw new Error("Laufmodus bereits gestartet.");
        state = game.state;
        map = state?.currentMap;
        player = state?.player;
        sector = state?.sector;
        try {
          if (!object3(player) || !object3(sector) || !Array.isArray(map) || map.length !== game.MAP_H || !map.every((row) => Array.isArray(row) && row.length === game.MAP_W && row.every((tile) => typeof tile === "string" && tile.length === 1)))
            throw new Error("Ungültige Laufkarte.");
          if (!Number.isInteger(sector.x) || !Number.isInteger(sector.y) || !Number.isSafeInteger(state.worldSeed) || state.worldSeed <= 0)
            throw new Error("Ungültige Laufwelt.");
          sectorX = sector.x;
          sectorY = sector.y;
          worldSeed = state.worldSeed;
          valid2();
          phase = "active";
        } catch (error) {
          phase = "failed";
          throw error;
        }
      },
      move(dx, dy) {
        if (phase !== "active") throw new Error("Laufmodus nicht aktiv.");
        try {
          valid2();
          if (!Number.isInteger(dx) || !Number.isInteger(dy) || Math.abs(dx) + Math.abs(dy) !== 1)
            throw new Error("Ungültige Laufrichtung.");
          const x = player.x + dx, y = player.y + dy;
          if (!range(x, game.MAP_W) || !range(y, game.MAP_H)) {
            if (onBoundary) {
              const notified = onBoundary({ dx, dy, sectorX: sector.x, sectorY: sector.y });
              if (notified && typeof notified.then === "function") {
                Promise.resolve(notified).catch(() => {
                });
                throw Error("Sektoranfrage muss synchron eingeleitet werden.");
              }
            }
            return false;
          }
          if (!Array.isArray(map[y]) || !WALKABLE.has(map[y][x])) return false;
          player.x = x;
          player.y = y;
          player.rot = dx === 1 ? Math.PI / 2 : dx === -1 ? -Math.PI / 2 : dy === 1 ? Math.PI : 0;
          const result = onMove({ x, y, sectorX: sector.x, sectorY: sector.y });
          if (result && typeof result.then === "function") {
            Promise.resolve(result).catch(() => {
            });
            throw new Error("Laufanzeige muss synchron sein.");
          }
          return true;
        } catch (error) {
          phase = "failed";
          throw error;
        }
      },
      stop() {
        if (phase !== "active" && phase !== "failed") throw new Error("Laufmodus nicht aktiv.");
        phase = "closed";
      }
    });
  }

  // src/multiplayer/team-walk-input.mjs
  var directions = Object.freeze({
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    w: [0, -1],
    s: [0, 1],
    a: [-1, 0],
    d: [1, 0]
  });
  function createWalkJoystickStopper(ui) {
    if (!ui || !ui.touchState || typeof ui.stopJoystick !== "function") throw new Error("Joysticksteuerung nicht bereit.");
    return () => {
      const state = ui.touchState;
      if (!state) throw new Error("Joysticksteuerung geändert.");
      if (state.active || state.timer) ui.stopJoystick();
      return ui.touchState === state && !state.active && !state.timer;
    };
  }

  // src/multiplayer/team-authority-position-client.mjs
  var id3 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var coord2 = (x, max) => Number.isInteger(x) && x >= 0 && x < max;
  var record = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  function createAuthorityPositionClient({ teamId, getState, isCurrent, nextSequence, publishPosition, readOther, clock = Date.now }) {
    if (!id3(teamId) || [getState, isCurrent, nextSequence, publishPosition, readOther, clock].some((x) => typeof x !== "function"))
      throw new Error("Positionsadapter unvollständig.");
    const state = getState();
    if (!record(state)) throw new Error("Spielzustand fehlt.");
    let inFlight = false, lastPeer = null;
    const check = () => {
      if (isCurrent() !== true || getState() !== state || state.isGameOver) throw new Error("Sitzung oder Charakter geändert.");
    };
    return Object.freeze({
      isCurrent() {
        try {
          check();
          return true;
        } catch {
          return false;
        }
      },
      async publish() {
        check();
        if (inFlight) throw new Error("Positionsaufruf bereits aktiv.");
        inFlight = true;
        try {
          const sequence = await nextSequence(teamId);
          check();
          if (!Number.isSafeInteger(sequence) || sequence < 1) throw new Error("Positionsfolge nicht bestätigt.");
          if (state.view !== "map" || state.dungeonLevel || state.inDialog || state.enemy) throw new Error("Position nur auf der freien Karte.");
          const input = { teamId, sequence, x: state.player?.x, y: state.player?.y, sectorX: state.sector?.x, sectorY: state.sector?.y };
          if (!coord2(input.x, 50) || !coord2(input.y, 50) || !coord2(input.sectorX, 10) || !coord2(input.sectorY, 10))
            throw new Error("Truppposition ungültig.");
          const result = await publishPosition(input);
          check();
          if (!record(result) || result.teamId !== teamId || result.sequence !== sequence) throw new Error("Positionsbestätigung fehlt.");
        } finally {
          inFlight = false;
        }
      },
      async read() {
        check();
        const start = clock();
        if (!Number.isFinite(start)) throw new Error("Positionsuhr ungültig.");
        const result = await readOther(teamId);
        check();
        const end = clock();
        if (!Number.isFinite(end) || end < start) throw new Error("Positionsuhr ungültig.");
        if (result === null) return null;
        if (!record(result) || result.teamId !== teamId || !coord2(result.x, 50) || !coord2(result.y, 50) || !coord2(result.sectorX, 10) || !coord2(result.sectorY, 10) || !Number.isSafeInteger(result.sequence) || result.sequence < 1 || !Number.isFinite(result.validForMs) || result.validForMs <= 0 || result.validForMs > 15e3)
          throw new Error("Truppposition ungültig.");
        if (lastPeer && (result.sequence < lastPeer.sequence || result.sequence === lastPeer.sequence && (result.x !== lastPeer.x || result.y !== lastPeer.y || result.sectorX !== lastPeer.sectorX || result.sectorY !== lastPeer.sectorY)))
          throw new Error("Veraltete oder widersprüchliche Truppposition.");
        lastPeer = { sequence: result.sequence, x: result.x, y: result.y, sectorX: result.sectorX, sectorY: result.sectorY };
        const validForMs = Math.min(1e4, Math.max(0, result.validForMs - (end - start)));
        if (validForMs === 0) return null;
        return Object.freeze({ x: result.x, y: result.y, sectorX: result.sectorX, sectorY: result.sectorY, validForMs });
      }
    });
  }

  // src/multiplayer/team-position-client.mjs
  function createTeamPositionTracker(client, getState, clock = Date.now) {
    if (!client || typeof client.publish !== "function" || typeof client.read !== "function" || typeof client.isCurrent !== "function" || typeof getState !== "function" || typeof clock !== "function") throw new Error("Positionsanzeige unvollständig.");
    let active = false, generation = 0, busy = false, seen = null, receivedAt = 0;
    return Object.freeze({
      start() {
        if (active) throw new Error("Positionsanzeige bereits aktiv.");
        active = true;
        generation++;
      },
      stop() {
        active = false;
        generation++;
        seen = null;
      },
      isActive() {
        return active;
      },
      async refresh() {
        if (!active || busy) return false;
        busy = true;
        const run = generation;
        try {
          await client.publish();
          const position = await client.read();
          if (!active || generation !== run || !client.isCurrent()) return false;
          seen = position;
          receivedAt = clock();
          return true;
        } catch (error) {
          if (active && generation === run) seen = null;
          throw error;
        } finally {
          busy = false;
        }
      },
      getVisible() {
        if (!active || !seen || !client.isCurrent() || !Number.isFinite(receivedAt)) return null;
        const elapsed = clock() - receivedAt, state = getState();
        if (!Number.isFinite(elapsed) || elapsed < 0 || !Number.isFinite(seen.validForMs) || elapsed >= seen.validForMs || !state || state.view !== "map" || state.dungeonLevel || !state.sector || state.sector.x !== seen.sectorX || state.sector.y !== seen.sectorY) return null;
        return { x: seen.x, y: seen.y };
      }
    });
  }

  // src/multiplayer/team-authority-sector-client.mjs
  var id4 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var object4 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var coord3 = (x, max) => Number.isInteger(x) && x >= 0 && x < max;
  var same = (a, b) => ["sequence", "teamId", "biome", "map", "seed", "x", "y", "sectorX", "sectorY"].every((k) => a[k] === b[k]);
  var valid = (p) => object4(p) && id4(p.teamId) && Number.isSafeInteger(p.sequence) && p.sequence > 0 && Number.isSafeInteger(p.seed) && p.seed > 0 && coord3(p.x, 50) && coord3(p.y, 50) && coord3(p.sectorX, 10) && coord3(p.sectorY, 10) && ["wasteland", "forest", "swamp", "desert", "mountain", "city", "jungle"].includes(p.biome) && typeof p.map === "string" && /^[\x20-\x7e]{2500}$/.test(p.map);
  function createAuthoritySectorClient({ teamId, until, getState, getWorldData, isCurrent, nextSequence, publishSector, readSector, clock = Date.now }) {
    if (!id4(teamId) || !Number.isSafeInteger(until) || [getState, getWorldData, isCurrent, nextSequence, publishSector, readSector, clock].some((f) => typeof f !== "function"))
      throw new Error("Sektoradapter unvollständig.");
    const state = getState();
    if (!object4(state)) throw new Error("Spielzustand fehlt.");
    let last = null, busy = false;
    const check = () => {
      if (isCurrent() !== true || getState() !== state || state.isGameOver) throw new Error("Sitzung oder Charakter geändert.");
    };
    const binding = (limit2, group) => {
      if (limit2 !== until || group !== teamId) throw new Error("Falsche Truppgeneration.");
    };
    return Object.freeze({
      async publish(limit2, group) {
        binding(limit2, group);
        check();
        if (busy) throw new Error("Sektorschreiben bereits aktiv.");
        busy = true;
        try {
          const sequence = await nextSequence(teamId);
          check();
          if (state.view !== "map" || state.inDialog || state.enemy || state.dungeonLevel || !Array.isArray(state.currentMap) || state.currentMap.length !== 50 || state.currentMap.some((row) => !Array.isArray(row) || row.length !== 50 || row.some((t) => typeof t !== "string" || t.length !== 1))) throw new Error("Gastgeber muss auf der freien Karte stehen.");
          const value = {
            teamId,
            sequence,
            seed: state.worldSeed,
            x: state.player?.x,
            y: state.player?.y,
            sectorX: state.sector?.x,
            sectorY: state.sector?.y,
            biome: getWorldData()?.[`${state.sector?.x},${state.sector?.y}`]?.biome,
            map: state.currentMap.map((row) => row.join("")).join("")
          };
          if (!valid(value)) throw new Error("Sektorstand ungültig.");
          const result = await publishSector(value);
          check();
          if (!object4(result) || result.teamId !== teamId || result.sequence !== sequence) throw new Error("Sektorstand nicht bestätigt.");
        } finally {
          busy = false;
        }
      },
      async load(limit2, group) {
        binding(limit2, group);
        check();
        const start = clock();
        if (!Number.isFinite(start)) throw new Error("Sektoruhr ungültig.");
        const result = await readSector(teamId);
        check();
        const end = clock();
        if (!Number.isFinite(end) || end < start) throw new Error("Sektoruhr ungültig.");
        if (!valid(result) || result.teamId !== teamId || !Number.isFinite(result.validForMs) || result.validForMs <= 0 || result.validForMs > 3e4 || end - start >= result.validForMs)
          throw new Error("Sektorstand ungültig oder abgelaufen.");
        if (last && (result.sequence < last.sequence || result.sequence === last.sequence && !same(result, last))) throw new Error("Veralteter oder widersprüchlicher Sektorstand.");
        last = { ...result };
        const map = Array.from({ length: 50 }, (_, y) => result.map.slice(y * 50, (y + 1) * 50).split(""));
        const sector = { x: result.sectorX, y: result.sectorY }, key6 = `${sector.x},${sector.y}`;
        const isFresh = () => {
          try {
            const t = clock();
            return isCurrent() === true && Number.isFinite(t) && t >= end && t - start < result.validForMs;
          } catch {
            return false;
          }
        };
        return { teamId, isFresh, world: { state: {
          worldSeed: result.seed,
          sector,
          player: { x: result.x, y: result.y },
          currentMap: map,
          view: "map",
          explored: {},
          visitedSectors: [key6],
          inDialog: false,
          isGameOver: false
        }, worldData: { [key6]: { layout: map, biome: result.biome } } } };
      }
    });
  }

  // src/multiplayer/team-sector-target-client.mjs
  var object5 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var stable4 = (x) => Array.isArray(x) ? "[" + x.map(stable4).join(",") + "]" : object5(x) ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable4(x[k])).join(",") + "}" : JSON.stringify(x);
  async function fingerprintTeamTarget(target, crypto = globalThis.crypto) {
    if (!crypto?.subtle || typeof TextEncoder === "undefined") throw Error("Sektordigest nicht verfügbar.");
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(stable4(target)));
    return [...new Uint8Array(bytes)].map((n) => n.toString(16).padStart(2, "0")).join("");
  }

  // src/multiplayer/team-sector-projection.mjs
  var obj6 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var copy9 = (x) => JSON.parse(JSON.stringify(x));
  var pois = /* @__PURE__ */ new Set(["V", "C", "G", "S", "H", "A", "R"]);
  var names = { wasteland: "Ödland", forest: "Verstrahlter Wald", swamp: "Todes-Sümpfe", desert: "Die Glühende See", mountain: "Felsengebirge", city: "Zerfallene Stadt", jungle: "Überwucherter Dschungel" };
  function captureSectorProjection(state) {
    if (!obj6(state) || !Array.isArray(state.visitedSectors) || state.visitedSectors.some((k) => typeof k !== "string") || state.explored !== void 0 && !obj6(state.explored) || state.discoveredPOIs !== void 0 && !obj6(state.discoveredPOIs) || state.hiddenItems !== void 0 && !obj6(state.hiddenItems) || state.zone !== void 0 && typeof state.zone !== "string")
      throw Error("Sektorfortschritt ungültig.");
    return {
      visitedSectors: copy9(state.visitedSectors),
      explored: copy9(state.explored || {}),
      discoveredPOIs: copy9(state.discoveredPOIs || {}),
      hiddenItems: copy9(state.hiddenItems || {}),
      zone: state.zone ?? null
    };
  }
  function projectSectorEntry(source, target, spawn) {
    if (!obj6(source) || !obj6(target) || !obj6(target.sector) || !names[target.biome] || !Array.isArray(target.map) || !obj6(spawn) || !Number.isInteger(spawn.x) || !Number.isInteger(spawn.y)) throw Error("Sektorprojektion ungültig.");
    const next = copy9(source), { x: sx, y: sy } = target.sector, key6 = `${sx},${sy}`;
    if (!next.visitedSectors.includes(key6)) next.visitedSectors.push(key6);
    next.zone = `${names[target.biome]} (${sx},${sy})`;
    next.hiddenItems = {};
    const map = target.map;
    for (let y = spawn.y - 3; y <= spawn.y + 3; y++) for (let x = spawn.x - 3; x <= spawn.x + 3; x++) {
      if (y < 0 || y >= map.length || x < 0 || x >= map[y].length) continue;
      const tile = map[y][x], exploredKey = `${key6}_${x},${y}`;
      if (!next.explored[exploredKey]) next.explored[exploredKey] = tile;
      if (pois.has(tile)) {
        const existing = next.discoveredPOIs[key6];
        if (existing !== void 0 && (!Array.isArray(existing) || existing.some((v) => typeof v !== "string"))) throw Error("Entdeckte Orte ungültig.");
        if (!existing) next.discoveredPOIs[key6] = [];
        if (!next.discoveredPOIs[key6].includes(tile)) next.discoveredPOIs[key6].push(tile);
      }
    }
    return next;
  }
  function applySectorProjection(state, p) {
    state.visitedSectors = copy9(p.visitedSectors);
    state.explored = copy9(p.explored);
    state.discoveredPOIs = copy9(p.discoveredPOIs);
    state.hiddenItems = copy9(p.hiddenItems);
    state.zone = p.zone;
  }

  // src/multiplayer/team-sector-game-adapter.mjs
  var obj7 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var copy10 = (x) => JSON.parse(JSON.stringify(x));
  var stable5 = (x) => Array.isArray(x) ? "[" + x.map(stable5).join(",") + "]" : obj7(x) ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable5(x[k])).join(",") + "}" : JSON.stringify(x);
  var integer = (x, max) => Number.isInteger(x) && x >= 0 && x < max;
  var biomes = /* @__PURE__ */ new Set(["wasteland", "forest", "swamp", "desert", "mountain", "city", "jungle"]);
  var walkable = /* @__PURE__ */ new Set([".", ",", "_", ";", '"', "=", "+"]);
  function validate(game, v) {
    if (!obj7(v) || Object.keys(v).sort().join(",") !== "biome,map,sector,seed" || !obj7(v.sector) || Object.keys(v.sector).sort().join(",") !== "x,y" || !integer(v.sector.x, game.WORLD_W) || !integer(v.sector.y, game.WORLD_H) || !Number.isSafeInteger(v.seed) || v.seed <= 0 || !biomes.has(v.biome) || !Array.isArray(v.map) || v.map.length !== game.MAP_H || v.map.some((row) => !Array.isArray(row) || row.length !== game.MAP_W || row.some((t) => typeof t !== "string" || t.length !== 1 || t.charCodeAt(0) < 32 || t.charCodeAt(0) > 126)))
      throw Error("Zielkarte ungültig.");
  }
  function captureTeamTargetSector(game, x, y) {
    if (!game || !obj7(game.state) || !integer(x, game.WORLD_W) || !integer(y, game.WORLD_H) || !obj7(game.worldData)) throw Error("Zielkarte nicht verfügbar.");
    const entry = game.worldData[`${x},${y}`];
    if (!obj7(entry) || !Array.isArray(entry.layout)) throw Error("Zielkarte muss vorbereitet sein.");
    const target = { sector: { x, y }, seed: game.state.worldSeed, biome: entry.biome, map: copy10(entry.layout) };
    validate(game, target);
    return target;
  }
  function prepareTeamTargetSector({ game, worldGen, proposal, isProtected, isCurrent }) {
    if (typeof isProtected !== "function" || typeof isCurrent !== "function" || isProtected() !== true || isCurrent() !== true || !game || !obj7(game.state) || !obj7(game.worldData) || !obj7(proposal) || proposal.status !== "accepted" || !integer(proposal.fromX, game.WORLD_W) || !integer(proposal.fromY, game.WORLD_H) || !integer(proposal.toX, game.WORLD_W) || !integer(proposal.toY, game.WORLD_H) || Math.abs(proposal.toX - proposal.fromX) + Math.abs(proposal.toY - proposal.fromY) !== 1 || game.state.sector?.x !== proposal.fromX || game.state.sector?.y !== proposal.fromY || game.state.view !== "map" || game.state.inDialog || game.state.enemy || game.state.dungeonLevel || game.state.isGameOver || !Number.isSafeInteger(game.state.worldSeed) || game.state.worldSeed <= 0 || game.MAP_W !== 50 || game.MAP_H !== 50)
      throw Error("Zielkartenerzeugung nicht geschützt.");
    const state = game.state, cache = game.worldData, seed = state.worldSeed, key6 = `${proposal.toX},${proposal.toY}`;
    if (Object.hasOwn(cache, key6)) return captureTeamTargetSector(game, proposal.toX, proposal.toY);
    if (!Array.isArray(state.visitedSectors) || state.visitedSectors.includes(key6)) throw Error("Zielsektor war bereits besucht oder Besuchsstand fehlt.");
    if (!worldGen || typeof worldGen.createIsolated !== "function") throw Error("Weltgenerator nicht verfügbar.");
    const generator = worldGen.createIsolated();
    if (!generator || generator === worldGen || ["setSeed", "getSectorBiome", "createSector", "placeWaterSources"].some((k) => typeof generator[k] !== "function"))
      throw Error("Isolierter Weltgenerator nicht verfügbar.");
    generator.setSeed(seed);
    const biome = generator.getSectorBiome(proposal.toX, proposal.toY);
    const map = generator.createSector(game.MAP_W, game.MAP_H, proposal.toX, proposal.toY);
    generator.placeWaterSources(map, proposal.toX, proposal.toY);
    const target = { sector: { x: proposal.toX, y: proposal.toY }, seed, biome, map };
    validate(game, target);
    if (isProtected() !== true || isCurrent() !== true || game.state !== state || game.worldData !== cache || state.worldSeed !== seed || state.sector?.x !== proposal.fromX || state.sector?.y !== proposal.fromY || Object.hasOwn(cache, key6))
      throw Error("Welt während Zielkartenerzeugung geändert.");
    return copy10(target);
  }
  function createTeamSectorGameAdapter({ game, isProtected, isCurrent, redraw }) {
    if (!game || ![game.MAP_W, game.MAP_H, game.WORLD_W, game.WORLD_H].every((n) => Number.isInteger(n) && n > 0) || [isProtected, isCurrent, redraw].some((f) => typeof f !== "function")) throw Error("Sektoradapter unvollständig.");
    const state = game.state, player = state?.player, origin = copy10(state?.sector), seed = state?.worldSeed, cache = game.worldData;
    if (!obj7(state) || !obj7(player) || !obj7(origin) || !obj7(cache) || !integer(origin.x, game.WORLD_W) || !integer(origin.y, game.WORLD_H) || !integer(player.x, game.MAP_W) || !integer(player.y, game.MAP_H) || !Number.isSafeInteger(seed) || seed <= 0) throw Error("Ausgangssektor ungültig.");
    let phase = "new", target = null, spawn = null, originPosition = null, originProgress = null, targetProgress = null;
    const check = () => {
      if (isProtected() !== true || isCurrent() !== true || game.state !== state || state.player !== player || game.worldData !== cache || state.worldSeed !== seed || state.isGameOver || state.view !== "map" || state.inDialog || state.enemy || state.dungeonLevel) throw Error("Sektorwechsel nicht geschützt.");
    };
    const pick = (proposal, map) => {
      const dx = proposal.toX - proposal.fromX, dy = proposal.toY - proposal.fromY;
      const positions = [];
      if (dx) {
        const x = dx > 0 ? 0 : game.MAP_W - 1;
        for (let y = 0; y < game.MAP_H; y++) positions.push({ x, y, delta: Math.abs(y - player.y) });
      } else {
        const y = dy > 0 ? 0 : game.MAP_H - 1;
        for (let x = 0; x < game.MAP_W; x++) positions.push({ x, y, delta: Math.abs(x - player.x) });
      }
      positions.sort((a, b) => a.delta - b.delta || a.y - b.y || a.x - b.x);
      const p = positions.find((v) => walkable.has(map[v.y][v.x]));
      if (!p) throw Error("Kein sicherer Randzugang zum Zielsektor.");
      return { x: p.x, y: p.y };
    };
    return Object.freeze({
      prepare(proposal, snapshot) {
        check();
        if (phase !== "new" || !obj7(proposal) || proposal.status !== "accepted" || proposal.fromX !== origin.x || proposal.fromY !== origin.y || !integer(proposal.toX, game.WORLD_W) || !integer(proposal.toY, game.WORLD_H) || Math.abs(proposal.toX - origin.x) + Math.abs(proposal.toY - origin.y) !== 1 || state.sector?.x !== origin.x || state.sector?.y !== origin.y) throw Error("Ausgangssektor nicht bestätigt.");
        validate(game, snapshot);
        if (snapshot.seed !== seed || snapshot.sector.x !== proposal.toX || snapshot.sector.y !== proposal.toY) throw Error("Zielkarte gehört nicht zur Welt.");
        target = copy10(snapshot);
        const existing = cache[`${target.sector.x},${target.sector.y}`];
        if (existing && (existing.biome !== target.biome || stable5(existing.layout) !== stable5(target.map))) throw Error("Zielkarte widerspricht lokalem Kartenspeicher.");
        spawn = pick(proposal, target.map);
        originPosition = { x: player.x, y: player.y };
        originProgress = captureSectorProjection(state);
        targetProgress = projectSectorEntry(originProgress, target, spawn);
        phase = "prepared";
        return copy10(target);
      },
      install(snapshot) {
        check();
        if (phase !== "prepared" || stable5(snapshot) !== stable5(target) || state.sector?.x !== origin.x || state.sector?.y !== origin.y || player.x !== originPosition.x || player.y !== originPosition.y)
          throw Error("Vorbereiteter Sektor geändert.");
        if (stable5(captureSectorProjection(state)) !== stable5(originProgress)) throw Error("Sektorfortschritt während Wechsel geändert.");
        const key6 = `${target.sector.x},${target.sector.y}`, existing = cache[key6];
        if (existing && (existing.biome !== target.biome || stable5(existing.layout) !== stable5(target.map))) throw Error("Zielkarte während Wechsel geändert.");
        phase = "installing";
        const map = copy10(target.map);
        cache[key6] = { ...existing || {}, biome: target.biome, layout: map };
        state.sector.x = target.sector.x;
        state.sector.y = target.sector.y;
        state.currentMap = map;
        player.x = spawn.x;
        player.y = spawn.y;
        applySectorProjection(state, targetProgress);
        try {
          redraw();
          check();
          phase = "installed";
        } catch (e) {
          phase = "failed";
          throw e;
        }
      },
      getTarget() {
        check();
        if (phase !== "installed" || state.sector?.x !== target.sector.x || state.sector?.y !== target.sector.y || state.currentMap !== cache[`${target.sector.x},${target.sector.y}`]?.layout || player.x !== spawn.x || player.y !== spawn.y || stable5(captureSectorProjection(state)) !== stable5(targetProgress)) return null;
        return { sector: copy10(state.sector), seed: state.worldSeed, biome: cache[`${target.sector.x},${target.sector.y}`].biome, map: copy10(state.currentMap) };
      },
      getPhase: () => phase
    });
  }

  // src/multiplayer/team-sector-handoff.mjs
  var obj8 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var copy11 = (x) => JSON.parse(JSON.stringify(x));
  var stable6 = (x) => Array.isArray(x) ? "[" + x.map(stable6).join(",") + "]" : obj8(x) ? "{" + Object.keys(x).sort().map((k) => JSON.stringify(k) + ":" + stable6(x[k])).join(",") + "}" : JSON.stringify(x);
  var same2 = (a, b) => a && b && ["id", "revision", "teamUntil", "mapDigest"].every((k) => a[k] === b[k]);
  function createTeamSectorHandoff({ travel, ready, isProtected, isCurrent, prepareTarget, fingerprint, installTarget, getTarget }) {
    if (!travel || typeof travel.read !== "function" || !ready || ["prepare", "installed", "readOwn", "readOther"].some((k) => typeof ready[k] !== "function") || [isProtected, isCurrent, prepareTarget, fingerprint, installTarget, getTarget].some((f) => typeof f !== "function")) throw Error("Sektorwechsel unvollständig.");
    let phase = "new", proposal = null, target = null, digest = null;
    const check = () => {
      if (isProtected() !== true || isCurrent() !== true) throw Error("Sektorwechsel nicht geschützt.");
    };
    const decision = async () => {
      check();
      const value = await travel.read();
      check();
      if (!value || value.status !== "accepted" || proposal && stable6(value) !== stable6(proposal)) throw Error("Sektorentscheidung nicht bestätigt.");
      return value;
    };
    const verify = async () => {
      check();
      const current = getTarget();
      if (!obj8(current) || stable6(current) !== stable6(target)) throw Error("Sektorinstallation nicht bestätigt.");
      const actual = await fingerprint(copy11(current));
      check();
      if (stable6(getTarget()) !== stable6(target) || actual !== digest) throw Error("Sektorinstallation nicht bestätigt.");
    };
    return Object.freeze({
      getPhase: () => phase,
      async prepare() {
        if (phase !== "new") throw Error("Sektorwechsel bereits gestartet.");
        phase = "preparing";
        try {
          proposal = copy11(await decision());
          const snapshot = await prepareTarget(copy11(proposal));
          check();
          if (!obj8(snapshot) || snapshot.sector?.x !== proposal.toX || snapshot.sector?.y !== proposal.toY) throw Error("Zielsektor ungültig.");
          target = copy11(snapshot);
          digest = await fingerprint(copy11(target));
          check();
          if (typeof digest !== "string" || !/^[a-f0-9]{64}$/.test(digest)) throw Error("Sektordigest ungültig.");
          await decision();
          const own = await ready.prepare(copy11(proposal), digest);
          check();
          if (!own || own.status !== "ready") throw Error("Frühere Installation benötigt Wiederherstellung.");
          await decision();
          phase = "prepared";
          return Object.freeze({ status: "prepared", id: proposal.id, mapDigest: digest });
        } catch (e) {
          phase = "failed";
          throw e;
        }
      },
      async install() {
        if (phase !== "prepared") throw Error("Sektor noch nicht vorbereitet.");
        phase = "checking";
        try {
          await decision();
          const own = await ready.readOwn();
          check();
          const peer = await ready.readOther();
          check();
          const expected = { id: proposal.id, revision: proposal.revision, teamUntil: proposal.teamUntil, mapDigest: digest };
          if (!same2(own, expected) || !same2(peer, expected) || !["ready", "installed"].includes(own.status) || !["ready", "installed"].includes(peer.status))
            throw Error("Partner hat denselben Sektor noch nicht vorbereitet.");
          await decision();
          phase = "installing";
          await installTarget(copy11(target));
          check();
          await verify();
          await decision();
          await ready.installed(copy11(proposal), digest);
          check();
          await verify();
          await decision();
          phase = "target-locked";
          return Object.freeze({ status: "target-locked", id: proposal.id, mapDigest: digest });
        } catch (e) {
          phase = "failed";
          throw e;
        }
      },
      async confirmPeer() {
        if (phase !== "target-locked") throw Error("Sektorinstallation nicht verfügbar.");
        try {
          await decision();
          await verify();
          const own = await ready.readOwn();
          check();
          const peer = await ready.readOther();
          check();
          await verify();
          await decision();
          const expected = { id: proposal.id, revision: proposal.revision, teamUntil: proposal.teamUntil, mapDigest: digest };
          if (!same2(own, expected) || !same2(peer, expected) || own.status !== "installed" || peer.status !== "installed") return false;
          return true;
        } catch (e) {
          phase = "failed";
          throw e;
        }
      }
    });
  }

  // src/multiplayer/shared-combat-client.mjs
  var DB2 = "pipboy-coop-combat-commands-v1";
  var STORE2 = "state";
  var KEY2 = "origin";
  var obj9 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var id5 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var key4 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "prototype", "constructor"].includes(x);
  var hash3 = (x) => typeof x === "string" && /^[a-f0-9]{64}$/.test(x);
  var copy12 = (x) => JSON.parse(JSON.stringify(x));
  var eq2 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  var fields2 = (x, n) => obj9(x) && Object.keys(x).sort().join(",") === n.split(",").sort().join(",");
  function identityValid(a) {
    return fields2(a, "account,session,sessionTag") && key4(a.account) && key4(a.session) && hash3(a.sessionTag);
  }
  function validInput(kind, x) {
    return kind === "start" ? fields2(x, "teamId,encounterId") && id5(x.teamId) && id5(x.encounterId) : kind === "act" && fields2(x, x.action === "attack" ? "teamId,battleId,revision,action,part" : "teamId,battleId,revision,action") && id5(x.teamId) && id5(x.battleId) && Number.isSafeInteger(x.revision) && x.revision >= 0 && ["attack", "heal", "flee"].includes(x.action) && (x.action !== "attack" || Number.isInteger(x.part) && x.part >= 0 && x.part <= 2);
  }
  function validPending(p) {
    return fields2(p, "key,identity,operationId,kind,input") && p.key === KEY2 && identityValid(p.identity) && id5(p.operationId) && validInput(p.kind, p.input);
  }
  function confirmed(result, pending) {
    return fields2(result, "battleId,revision,status") && id5(result.battleId) && Number.isSafeInteger(result.revision) && ["active", "won", "fled", "down"].includes(result.status) && (pending.kind === "start" ? result.revision === 0 && result.status === "active" : result.battleId === pending.input.battleId && result.revision === pending.input.revision + 1);
  }
  function createSharedCombatCommandStore(indexedDB) {
    if (!indexedDB || typeof indexedDB.open !== "function") throw Error("Kampfspeicher fehlt.");
    const open = () => new Promise((resolve, reject) => {
      let done = false;
      const r = indexedDB.open(DB2, 1);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains(STORE2)) r.result.createObjectStore(STORE2, { keyPath: "key" });
      };
      r.onerror = () => {
        if (!done) {
          done = true;
          reject(r.error || Error("Kampfspeicher nicht verfügbar."));
        }
      };
      r.onblocked = () => {
        if (!done) {
          done = true;
          reject(Error("Kampfspeicher blockiert."));
        }
      };
      r.onsuccess = () => {
        if (done) r.result.close();
        else {
          done = true;
          resolve(r.result);
        }
      };
    });
    async function change(fn) {
      const db = await open();
      try {
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE2, "readwrite"), store = tx.objectStore(STORE2);
          let result, error;
          tx.oncomplete = () => resolve(result);
          tx.onabort = () => reject(error || tx.error || Error("Kampfspeicher abgebrochen."));
          tx.onerror = () => {
          };
          const get = store.get(KEY2);
          get.onsuccess = () => {
            try {
              const current = get.result ?? null;
              if (current !== null && !validPending(current)) throw Error("Kampfspeicher beschädigt.");
              const next = fn(current === null ? null : copy12(current));
              if (next !== null && !validPending(next)) throw Error("Kampfbefehl beschädigt.");
              result = next === null ? null : copy12(next);
              if (next === null) store.delete(KEY2);
              else store.put(next);
            } catch (e) {
              error = e;
              tx.abort();
            }
          };
        });
      } finally {
        db.close();
      }
    }
    return Object.freeze({
      read: () => change((x) => x),
      begin: (p) => change((x) => {
        if (x !== null) throw Error("Kampfvorgang benötigt Klärung.");
        return copy12(p);
      }),
      consume: (p) => change((x) => {
        if (!eq2(x, p)) throw Error("Kampfvorgang geändert.");
        return null;
      })
    });
  }
  function createSharedCombatClient({ store, getIdentity, transport, crypto = globalThis.crypto }) {
    if (!store || ["read", "begin", "consume"].some((k) => typeof store[k] !== "function") || typeof getIdentity !== "function" || !transport || ["startLabCombat", "actLabCombat", "readLabCombat"].some((k) => typeof transport[k] !== "function") || !crypto || typeof crypto.getRandomValues !== "function")
      throw Error("Kampfclient unvollständig.");
    const identity = () => {
      const a = getIdentity();
      if (!identityValid(a)) throw Error("Kampfsitzung ungültig.");
      return copy12(a);
    };
    const current = (a) => {
      if (!eq2(identity(), a)) throw Error("Kampfsitzung geändert.");
    };
    const operationId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, "0")).join("");
    let busy = false;
    const exclusive = async (fn) => {
      if (busy) throw Error("Kampfclient beschäftigt.");
      busy = true;
      try {
        return await fn();
      } finally {
        busy = false;
      }
    };
    async function retry(a) {
      const pending = await store.read();
      current(a);
      if (!validPending(pending) || !eq2(pending.identity, a)) throw Error("Kampfvorgang benötigt Wiederherstellung.");
      const result = await (pending.kind === "start" ? transport.startLabCombat : transport.actLabCombat)(pending.operationId, copy12(pending.input));
      current(a);
      if (!confirmed(result, pending)) throw Error("Kampfantwort nicht bestätigt.");
      await store.consume(pending);
      current(a);
      return copy12(result);
    }
    return Object.freeze({
      pending: () => store.read(),
      async begin(kind, input) {
        return exclusive(async () => {
          const a = identity();
          if (!validInput(kind, input)) throw Error("Kampfbefehl ungültig.");
          const pending = { key: KEY2, identity: a, operationId: operationId(), kind, input: copy12(input) };
          await store.begin(pending);
          current(a);
          return retry(a);
        });
      },
      async retry() {
        return exclusive(() => retry(identity()));
      },
      async resolve() {
        return exclusive(async () => {
          const a = identity(), pending = await store.read();
          current(a);
          if (!validPending(pending) || !eq2(pending.identity, a) || typeof transport.resolveLabCombat !== "function") throw Error("Kampfvorgang benötigt Wiederherstellung.");
          const result = await transport.resolveLabCombat(pending.operationId, pending.kind, copy12(pending.input));
          current(a);
          if (!(fields2(result, "status") && result.status === "cancelled") && !(fields2(result, "status,result") && result.status === "committed" && confirmed(result.result, pending))) throw Error("Kampfauflösung nicht bestätigt.");
          await store.consume(pending);
          current(a);
          return copy12(result);
        });
      },
      async read(teamId) {
        return exclusive(async () => {
          const a = identity();
          if (!id5(teamId)) throw Error("Trupp ungültig.");
          if (await store.read()) throw Error("Kampfvorgang benötigt Klärung.");
          current(a);
          const state = await transport.readLabCombat(teamId);
          current(a);
          if (!obj9(state) || state.teamId !== teamId || !id5(state.id) || !Number.isSafeInteger(state.revision) || state.revision < 0 || !["active", "won", "fled", "down"].includes(state.status) || !Array.isArray(state.players) || state.players.length !== 2 || state.players.filter((p) => p?.uid === a.account).length !== 1 || !obj9(state.enemy)) throw Error("Kampfzustand ungültig.");
          return copy12(state);
        });
      }
    });
  }

  // src/multiplayer/shared-combat-presenter.mjs
  function createSharedCombatPresenter({
    client,
    ui,
    teamId,
    uid,
    isCurrent,
    canClose,
    schedule = setTimeout,
    cancel = clearTimeout,
    pollInterval = 2e3
  }) {
    if (!client || ["pending", "begin", "retry", "read"].some((k) => typeof client[k] !== "function") || !ui || typeof ui.openCoopCombatView !== "function" || typeof teamId !== "string" || !/^[a-f0-9]{32}$/.test(teamId) || typeof uid !== "string" || !uid || typeof isCurrent !== "function" || typeof canClose !== "function" || typeof schedule !== "function" || typeof cancel !== "function" || !Number.isSafeInteger(pollInterval) || pollInterval < 250 || pollInterval > 6e4)
      throw Error("Kampfansicht unvollständig.");
    let view = null, busy = false, polling = false, generation = 0, timer = null, resolved = null;
    const check = () => {
      if (isCurrent() !== true) throw Error("Kampfsitzung geändert.");
    };
    const run = async (fn) => {
      if (busy) throw Error("Kampfansicht beschäftigt.");
      busy = true;
      try {
        check();
        const r = await fn();
        check();
        return r;
      } finally {
        busy = false;
      }
    };
    const load = async () => {
      const state = await client.read(teamId);
      check();
      return state;
    };
    const action = (input) => run(async () => {
      await client.begin("act", input);
      check();
      return load();
    });
    const retry = () => run(async () => {
      if (await client.pending()) {
        check();
        await client.retry();
        check();
      }
      return load();
    });
    const resolve = () => run(async () => {
      if (!resolved) {
        if (!await client.pending()) throw Error("Kein klärbarer Kampfvorgang.");
        check();
        resolved = await client.resolve();
        check();
      }
      const outcome = resolved.status, state = await load();
      check();
      resolved = null;
      return { outcome, state };
    });
    const stop = () => {
      polling = false;
      generation++;
      if (timer !== null) {
        cancel(timer);
        timer = null;
      }
    };
    function queue(g) {
      if (polling && generation === g) timer = schedule(() => {
        timer = null;
        void poll(g);
      }, pollInterval);
    }
    async function poll(g) {
      if (!polling || generation !== g || !view) return;
      if (busy) {
        queue(g);
        return;
      }
      busy = true;
      const target = view;
      try {
        check();
        target.setRefreshing(true);
        const state = await load();
        if (!polling || generation !== g || view !== target) return;
        target.update(state);
        target.setConnection(true);
      } catch (e) {
        if (polling && generation === g && view === target) {
          try {
            check();
            target.setConnection(false);
          } catch {
            stop();
          }
        }
      } finally {
        if (view === target) {
          try {
            if (!polling || generation !== g) target.setConnection(false);
            target.setRefreshing(false);
          } catch {
            stop();
          }
        }
        busy = false;
        queue(g);
      }
    }
    return Object.freeze({
      async recover() {
        return run(async () => {
          if (view) throw Error("Kampfansicht bereits geöffnet.");
          if (await client.pending()) {
            check();
            await client.retry();
            check();
          }
          return load();
        });
      },
      async resolvePending() {
        return run(async () => {
          if (view || typeof client.resolve !== "function") throw Error("Kampfauflösung nicht bereit.");
          check();
          return client.resolve();
        });
      },
      async open() {
        return run(async () => {
          if (view) throw Error("Kampfansicht bereits geöffnet.");
          const state = await load();
          check();
          view = ui.openCoopCombatView({ teamId, uid, state, isCurrent, canClose, onAction: action, onRetry: retry, ...typeof client.resolve === "function" ? { onResolve: resolve } : {}, onClosed: () => {
            stop();
            view = null;
          } });
          return view;
        });
      },
      async refresh() {
        return run(async () => {
          if (!view) throw Error("Kampfansicht nicht geöffnet.");
          const target = view;
          target.setRefreshing(true);
          try {
            const state = await load();
            check();
            target.update(state);
            target.setConnection(true);
            return state;
          } catch (e) {
            try {
              check();
              target.setConnection(false);
            } catch {
            }
            throw e;
          } finally {
            try {
              target.setRefreshing(false);
            } catch {
            }
          }
        });
      },
      startPolling() {
        check();
        if (!view || polling) throw Error("Kampfaktualisierung nicht bereit.");
        polling = true;
        const g = ++generation;
        queue(g);
      },
      stopPolling: stop,
      close() {
        if (busy || !view) throw Error("Kampfansicht nicht bereit.");
        check();
        view.close();
        stop();
        view = null;
      }
    });
  }

  // src/multiplayer/chest-inventory-plan.mjs
  var key5 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "prototype", "constructor"].includes(x);
  var record2 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var copy13 = (x) => JSON.parse(JSON.stringify(x));
  var simple = (item) => record2(item) && key5(item.id) && Number.isSafeInteger(item.count) && item.count > 0 && Object.keys(item).every((k) => ["id", "count", "isNew"].includes(k));
  var limit = (def) => def.type === "ammo" ? 100 : ["component", "rare", "consumable", "junk"].includes(def.type) ? 20 : 1;
  function planChestInventory({ inventory, loot, itemDefs, maxSlots }) {
    if (!Array.isArray(inventory) || inventory.length > 1e3 || !Array.isArray(loot) || !loot.length || loot.length > 100 || !record2(itemDefs) || !Number.isSafeInteger(maxSlots) || maxSlots < 0 || maxSlots > 1e3)
      throw new Error("Inventarplan ungültig.");
    for (const entry of inventory) {
      if (!record2(entry) || !key5(entry.id) || !Number.isSafeInteger(entry.count) || entry.count <= 0 || entry.count > 1e4)
        throw new Error("Inventar ungültig.");
    }
    for (const item of loot) {
      if (!record2(item) || Object.keys(item).sort().join(",") !== "count,id" || !key5(item.id) || item.id === "caps" || !Number.isSafeInteger(item.count) || item.count <= 0 || item.count > 1e4 || !Object.hasOwn(itemDefs, item.id) || !record2(itemDefs[item.id]) || typeof itemDefs[item.id].type !== "string")
        throw new Error("Kisteninhalt nicht unterstützt.");
    }
    const next = copy13(inventory);
    for (const item of loot) {
      if (item.id === "camp_kit" && (item.count !== 1 || next.some((entry) => entry.id === "camp_kit")))
        return Object.freeze({ status: "cannot-add", reason: "camp-kit" });
      const stackLimit = limit(itemDefs[item.id]);
      let remaining = item.count;
      if (stackLimit > 1) for (const entry of next) {
        if (entry.id !== item.id || !simple(entry) || entry.count >= stackLimit) continue;
        const amount = Math.min(stackLimit - entry.count, remaining);
        entry.count += amount;
        remaining -= amount;
        if (remaining === 0) break;
      }
      while (remaining > 0) {
        if (next.length >= maxSlots) return Object.freeze({ status: "cannot-add", reason: "full" });
        const amount = Math.min(stackLimit, remaining);
        next.push({ id: item.id, count: amount, isNew: true });
        remaining -= amount;
      }
    }
    return { status: "ready", inventory: next };
  }

  // src/multiplayer/shared-combat-game-runtime.mjs
  var obj10 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  var id6 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
  var validUid2 = (x) => typeof x === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !["__proto__", "constructor", "prototype"].includes(x);
  var int2 = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
  var copy14 = (x) => JSON.parse(JSON.stringify(x));
  async function sessionTagFor2(crypto, uid, session, slot, name) {
    if (!crypto?.subtle || typeof crypto.subtle.digest !== "function") throw Error("Kampf-Fingerabdruck nicht verfügbar.");
    const bytes = new TextEncoder().encode(JSON.stringify(["pipboy-shared-combat-v1", uid, session, slot, name]));
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    if (!(digest instanceof ArrayBuffer) || digest.byteLength !== 32) throw Error("Kampf-Fingerabdruck ungültig.");
    return [...new Uint8Array(digest)].map((n) => n.toString(16).padStart(2, "0")).join("");
  }
  function countItem2(inventory, itemId) {
    return inventory.reduce((sum, item) => sum + (item?.id === itemId && int2(item.count, 1, 1e4) ? item.count : 0), 0);
  }
  function consumeItem(inventory, itemId, amount) {
    if (amount <= 0) return inventory;
    let remaining = amount;
    const next = [];
    for (const entry of inventory) {
      const item = copy14(entry);
      if (remaining > 0 && item?.id === itemId && int2(item.count, 1, 1e4)) {
        const take = Math.min(item.count, remaining);
        item.count -= take;
        remaining -= take;
        if (item.count > 0) next.push(item);
      } else next.push(item);
    }
    if (remaining !== 0) throw Error("Kampfverbrauch passt nicht zum Inventar.");
    return next;
  }
  function detectAmmoId(game) {
    const weapon = game.state?.equip?.weapon;
    if (weapon && typeof weapon.ammoType === "string" && weapon.ammoType) return weapon.ammoType;
    const def = weapon?.id && game.items ? game.items[weapon.id] : null;
    if (def && typeof def.ammoType === "string" && def.ammoType) return def.ammoType;
    return "ammo";
  }
  function maxInventorySlots(game) {
    if (typeof game.getMaxSlots === "function") {
      const slots = game.getMaxSlots();
      if (int2(slots, 1, 1e3)) return slots;
    }
    return 100;
  }
  async function createSharedCombatGameRuntime({
    window: window2,
    http,
    teamId,
    identity: providedIdentity,
    crypto,
    indexedDB,
    itemDefs,
    lootPolicy,
    onSettled,
    schedule = setTimeout,
    cancel = clearTimeout,
    pollInterval = 2e3
  } = {}) {
    if (!window2 || !window2.Game || !window2.Network || !window2.UI || typeof window2.UI.openCoopCombatView !== "function" || !window2.CoopWalkActionGuard || typeof window2.CoopWalkActionGuard.isBlocked !== "function" || typeof window2.CoopWalkActionGuard.generation !== "function")
      throw Error("Spielkern für gemeinsamen Kampf unvollständig.");
    if (!http || ["startLabCombat", "actLabCombat", "readLabCombat", "resolveLabCombat", "settleLabCombat", "settleLabCombatOutcome"].some((k) => typeof http[k] !== "function"))
      throw Error("Kampftransport unvollständig.");
    if (!id6(teamId)) throw Error("Trupp-ID ungültig.");
    const cryptoImpl = crypto || window2.crypto;
    if (!cryptoImpl || typeof cryptoImpl.getRandomValues !== "function") throw Error("Krypto für gemeinsamen Kampf fehlt.");
    const idb = indexedDB || window2.indexedDB;
    if (!idb || typeof idb.open !== "function") throw Error("IndexedDB für gemeinsamen Kampf fehlt.");
    if (lootPolicy !== void 0 && (!obj10(lootPolicy) || typeof lootPolicy.verify !== "function")) throw Error("Beutepolitik ungültig.");
    if (onSettled !== void 0 && typeof onSettled !== "function") throw Error("Abschluss-Callback ungültig.");
    const network = window2.Network, game = window2.Game, stateRef = game.state;
    const catalog = copy14(itemDefs || game.items || {});
    if (!obj10(catalog)) throw Error("Itemkatalog ungültig.");
    if (!network.active || !validUid2(network.myId) || typeof network.sessionId !== "string" || !network.sessionId || !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== network.myId || !obj10(stateRef) || stateRef.isGameOver || !int2(stateRef.saveSlot, 0, 4) || typeof stateRef.playerName !== "string" || !stateRef.playerName)
      throw Error("Aktive Sitzung für gemeinsamen Kampf erforderlich.");
    if (window2.CoopWalkActionGuard.isBlocked() !== true) throw Error("Trupp-Aktionssperre für gemeinsamen Kampf erforderlich.");
    const uid = network.myId, session = network.sessionId, slot = stateRef.saveSlot, name = stateRef.playerName;
    const guardGeneration = window2.CoopWalkActionGuard.generation();
    const sessionTag = await sessionTagFor2(cryptoImpl, uid, session, slot, name);
    const isCurrent = () => {
      if (providedIdentity) {
        try {
          providedIdentity.check();
        } catch {
          return false;
        }
      }
      return !!(network.active && network.myId === uid && network.sessionId === session && network.auth && network.auth.currentUser && network.auth.currentUser.uid === uid && game.state === stateRef && !stateRef.isGameOver && stateRef.saveSlot === slot && stateRef.playerName === name && window2.CoopWalkActionGuard.isBlocked() === true && window2.CoopWalkActionGuard.generation() === guardGeneration);
    };
    const getIdentity = () => {
      if (!isCurrent()) throw Error("Kampfsitzung oder Charakter geändert.");
      return { account: uid, session, sessionTag };
    };
    const store = createSharedCombatCommandStore(idb);
    const client = createSharedCombatClient({ store, getIdentity, transport: http, crypto: cryptoImpl });
    let activeBattleId = null, settledBattleId = null, settling = false, opened = false;
    const appliedBattles = /* @__PURE__ */ new Set();
    const presenter = createSharedCombatPresenter({
      client,
      ui: window2.UI,
      teamId,
      uid,
      isCurrent,
      canClose: () => !settling && settledBattleId !== null && settledBattleId === activeBattleId,
      schedule,
      cancel,
      pollInterval
    });
    function planStateDelta(battle) {
      if (!obj10(battle) || !id6(battle.id) || battle.teamId !== teamId || !["won", "fled"].includes(battle.status))
        throw Error("Kampfabschluss nicht abrechenbar.");
      const me = Array.isArray(battle.players) ? battle.players.find((p) => p?.uid === uid) : null;
      if (!me || !int2(me.hp, 1, 1e5) || !int2(me.maxHp, me.hp, 1e5) || !int2(me.stimpacks, 0, 1e5) || !int2(me.ammo, 0, 1e6))
        throw Error("Eigene Kampfwerte ungültig.");
      const currentInv = Array.isArray(stateRef.inventory) ? copy14(stateRef.inventory) : [];
      let nextInv = currentInv;
      const currentStimpacks = countItem2(nextInv, "stimpack");
      if (currentStimpacks > me.stimpacks) nextInv = consumeItem(nextInv, "stimpack", currentStimpacks - me.stimpacks);
      const ammoId = detectAmmoId(game);
      if (me.ranged === true) {
        const currentAmmo = countItem2(nextInv, ammoId);
        if (currentAmmo > me.ammo) nextInv = consumeItem(nextInv, ammoId, currentAmmo - me.ammo);
      }
      let xpGain = 0, capsGain = 0, lootItems = [];
      if (battle.status === "won") {
        if (!obj10(battle.reward) || !int2(battle.reward.xp, 0, 1e6) || !int2(battle.reward.caps, 0, 1e6) || !obj10(battle.reward.items))
          throw Error("Kampfbelohnung ungültig.");
        xpGain = battle.reward.xp;
        capsGain = battle.reward.caps;
        const rawItems = battle.reward.items[uid];
        if (!Array.isArray(rawItems) || rawItems.length > 100) throw Error("Kampfbeute ungültig.");
        const maxSlots = maxInventorySlots(game);
        for (const item of rawItems) {
          if (typeof item === "string") {
            const plan = planChestInventory({ inventory: nextInv, loot: [{ id: item, count: 1 }], itemDefs: catalog, maxSlots });
            if (plan.status !== "ready") throw Error("Kampfbeute passt nicht ins Inventar.");
            nextInv = plan.inventory;
            lootItems.push(item);
          } else {
            if (!lootPolicy) throw Error("Besondere Beute ohne Politik nicht zulässig.");
            const special = lootPolicy.verify(item);
            if (!Object.hasOwn(catalog, special.id) || catalog[special.id]?.type !== "weapon" || nextInv.length >= maxSlots)
              throw Error("Besondere Kampfbeute passt nicht ins Inventar.");
            nextInv.push({ ...special, isNew: true });
            lootItems.push(special);
          }
        }
      }
      const maxHp = int2(stateRef.maxHp, 1, 1e5) ? stateRef.maxHp : me.maxHp;
      const nextHp = Math.min(maxHp, me.hp);
      const baseXp = int2(stateRef.xp, 0, Number.MAX_SAFE_INTEGER - xpGain) ? stateRef.xp : 0;
      const baseCaps = int2(stateRef.caps, 0, Number.MAX_SAFE_INTEGER - capsGain) ? stateRef.caps : 0;
      return {
        battleId: battle.id,
        status: battle.status,
        nextHp,
        nextXp: baseXp + xpGain,
        nextCaps: baseCaps + capsGain,
        xpGain,
        capsGain,
        lootItems,
        nextInv,
        ammoId
      };
    }
    return Object.freeze({
      client,
      presenter,
      getIdentity,
      isCurrent,
      getActiveBattleId: () => activeBattleId,
      getSettledBattleId: () => settledBattleId,
      async start(encounterId) {
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        if (opened) throw Error("Kampfansicht bereits geöffnet.");
        const started = await client.begin("start", { teamId, encounterId });
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        activeBattleId = started.battleId;
        const view = await presenter.open();
        opened = true;
        presenter.startPolling();
        return { started, view };
      },
      async openExisting() {
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        if (opened) throw Error("Kampfansicht bereits geöffnet.");
        const recovered = await presenter.recover();
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        activeBattleId = recovered.id;
        const view = await presenter.open();
        opened = true;
        presenter.startPolling();
        return { state: recovered, view };
      },
      async settleAndApply() {
        if (settling) throw Error("Kampfabrechnung läuft bereits.");
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        if (await client.pending()) throw Error("Offener Kampfvorgang muss zuerst geklärt werden.");
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        const battle = await client.read(teamId);
        if (!isCurrent()) throw Error("Kampfsitzung geändert.");
        if (activeBattleId && battle.id !== activeBattleId) throw Error("Kampfgeneration geändert.");
        activeBattleId = battle.id;
        if (appliedBattles.has(battle.id)) {
          settledBattleId = battle.id;
          return { status: "settled", battleId: battle.id, alreadyApplied: true };
        }
        if (!["won", "fled"].includes(battle.status)) throw Error("Kampf kann nicht abgerechnet werden.");
        const planned = planStateDelta(battle);
        settling = true;
        try {
          const settlement = battle.status === "won" ? await http.settleLabCombat({ teamId, battleId: battle.id }) : await http.settleLabCombatOutcome({ teamId, battleId: battle.id });
          if (!isCurrent()) throw Error("Kampfsitzung nach Abrechnung geändert.");
          if (!settlement || settlement.status !== "settled" || settlement.battleId !== battle.id)
            throw Error("Kampfabrechnung nicht bestätigt.");
          stateRef.hp = planned.nextHp;
          stateRef.xp = planned.nextXp;
          stateRef.caps = planned.nextCaps;
          stateRef.inventory = planned.nextInv;
          if (stateRef.ammo !== void 0) stateRef.ammo = countItem2(planned.nextInv, planned.ammoId);
          appliedBattles.add(battle.id);
          settledBattleId = battle.id;
        } finally {
          settling = false;
        }
        if (onSettled) await onSettled(battle, planned);
        if (opened) {
          presenter.stopPolling();
          try {
            presenter.close();
          } finally {
            opened = false;
          }
        }
        return { status: "settled", battleId: battle.id, applied: planned };
      },
      stop() {
        presenter.stopPolling();
        if (opened && settledBattleId !== null && settledBattleId === activeBattleId) {
          presenter.close();
          opened = false;
        }
      }
    });
  }

  // src/coop-session.js
  var HEX_ID2 = /^[a-f0-9]{32}$/;
  var BOOT_FENCE_KEY = "pipboy.coop.guest-recovery.v1";
  function randomHex() {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function sameJson(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  function createServerClockOffset() {
    let offsetMs = 0;
    let lastNow = 0;
    let synced = false;
    const monotonic = () => {
      const next = Date.now() + offsetMs;
      if (next > lastNow) lastNow = next;
      return lastNow;
    };
    return {
      async sync() {
        if (!window.Network?.db) return monotonic();
        try {
          const snap = await window.Network.db.ref(".info/serverTimeOffset").once("value");
          const val = snap.val();
          if (Number.isFinite(val)) {
            if (!synced || Math.abs(val - offsetMs) > 5e3) {
              lastNow = 0;
            }
            offsetMs = val;
            synced = true;
          }
        } catch {
        }
        return monotonic();
      },
      now: monotonic
    };
  }
  function buildLootPolicy() {
    const items = window.Game?.items || window.GameData?.items || {};
    const prefixes = window.Game?.lootPrefixes || {};
    const chances = window.Game?.lootChances || [];
    if (!Object.keys(prefixes).length || !chances.length) return void 0;
    try {
      return createCombatLootPolicy({ itemDefs: items, prefixes, chances });
    } catch {
      return void 0;
    }
  }
  function createCoopInputController({ window: window2, run, stopExistingInput, canRelease, clock = Date.now, minStepMs = 150 }) {
    const blockedEvents = [
      "keydown",
      "keyup",
      "keypress",
      "click",
      "dblclick",
      "pointerdown",
      "pointerup",
      "mousedown",
      "mouseup",
      "submit",
      "contextmenu"
    ];
    const directions2 = Object.freeze({
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      w: [0, -1],
      s: [0, 1],
      a: [-1, 0],
      d: [1, 0]
    });
    let phase = "new";
    let lastStep = null;
    const isAllowedTarget = (target) => {
      if (!target || typeof target.closest !== "function") return false;
      if (target.closest("[data-coop-interactive], .coop-sector-lab, #coop-hud, #coop-combat-overlay, #pip-system-dialog")) {
        return true;
      }
      return false;
    };
    const isMapCanvasTarget = (target) => {
      if (!target || typeof target.closest !== "function") return false;
      if (target.closest("button, a, input, select, textarea, #val-sector-display, #nav-pfeil, #btn-camp-overlay")) return false;
      return Boolean(target.closest("#game-canvas, #map-view"));
    };
    const step = (direction) => {
      if (!direction || run.getPhase() !== "active") return;
      const now = clock();
      if (Number.isFinite(now) && lastStep !== null && now - lastStep < minStepMs) return;
      if (Number.isFinite(now)) lastStep = now;
      try {
        run.move(...direction);
      } catch {
      }
    };
    const intercept = (e) => {
      if (phase !== "active") return;
      const target = e.target;
      if (isAllowedTarget(target)) return;
      if (e.type === "keydown") {
        if (target && typeof target.closest === "function" && target.closest("input, textarea, select")) return;
        if (!e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
          const k = typeof e.key === "string" && e.key.length === 1 ? e.key.toLowerCase() : e.key;
          if (Object.hasOwn(directions2, k) && window2.Game?.state?.view === "map") {
            if (e.cancelable) e.preventDefault();
            e.stopImmediatePropagation();
            step(directions2[k]);
            return;
          }
        }
        if (window2.Game?.state?.view === "map") {
          if (e.cancelable) e.preventDefault();
          e.stopImmediatePropagation();
        }
        return;
      }
      if (window2.Game?.state?.view === "map" && isMapCanvasTarget(target)) {
        return;
      }
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    };
    return Object.freeze({
      getPhase: () => phase,
      start() {
        if (phase !== "new") return;
        const stopped = stopExistingInput();
        if (stopped && typeof stopped.then === "function") Promise.resolve(stopped).catch(() => {
        });
        for (const name of blockedEvents) {
          window2.addEventListener(name, intercept, { capture: true, passive: false });
        }
        phase = "active";
      },
      release({ force = false } = {}) {
        if (phase === "closed") return;
        if (!force && typeof canRelease === "function" && canRelease() !== true) {
          throw new Error("Eingabefreigabe nicht bestätigt.");
        }
        for (const name of blockedEvents) {
          window2.removeEventListener(name, intercept, { capture: true });
        }
        phase = "closed";
      }
    });
  }
  function renderCoopHud(sessionState, actions) {
    let hud = document.getElementById("coop-hud");
    if (!sessionState || !["waiting-guest", "joining", "active", "combat", "error", "recovering"].includes(sessionState.phase)) {
      if (hud) hud.remove();
      return;
    }
    if (!hud) {
      hud = document.createElement("section");
      hud.id = "coop-hud";
      hud.dataset.coopInteractive = "1";
      hud.className = "fixed top-14 left-2 right-2 md:left-auto md:right-4 md:max-w-md z-[3500] bg-black/95 border-2 border-green-500 p-2 font-mono text-xs text-green-300 shadow-lg flex flex-col gap-2";
      document.body.appendChild(hud);
    }
    hud.replaceChildren();
    const header = document.createElement("div");
    header.className = "flex items-center justify-between gap-2";
    const title = document.createElement("strong");
    title.className = "text-yellow-400";
    const roleLabel = sessionState.role === "host" ? "GASTGEBER" : "GAST";
    const partnerLabel = sessionState.partnerName || "Partner";
    title.textContent = sessionState.phase === "waiting-guest" ? `TRUPP WARTET AUF ${partnerLabel.toUpperCase()} …` : sessionState.phase === "joining" ? `VERBINDE MIT ${partnerLabel.toUpperCase()} …` : sessionState.phase === "recovering" ? "HEIMATSPEICHER WIRD WIEDERHERGESTELLT …" : `KOOP (${roleLabel}) · ${partnerLabel}`;
    header.appendChild(title);
    const statusBadge = document.createElement("span");
    statusBadge.className = "text-green-400";
    const pos = sessionState.partnerPos;
    const curSec = window.Game?.state?.sector;
    const secLabel = curSec && Number.isInteger(curSec.x) && Number.isInteger(curSec.y) ? `S[${curSec.x},${curSec.y}] ` : "";
    statusBadge.textContent = pos && Number.isInteger(pos.x) && Number.isInteger(pos.y) ? `${secLabel}PARTNER [${pos.x},${pos.y}]` : sessionState.phase === "combat" ? `${secLabel}IM KAMPF` : `${secLabel}VERBUNDEN`;
    header.appendChild(statusBadge);
    hud.appendChild(header);
    if (sessionState.lastError) {
      const err = document.createElement("p");
      err.className = "text-red-400";
      err.textContent = sessionState.lastError;
      hud.appendChild(err);
    }
    const row = document.createElement("div");
    row.className = "flex flex-wrap gap-2 items-center";
    if (sessionState.phase === "active") {
      if (window.Game?.state?.view === "map" && typeof actions.move === "function") {
        const dpad = document.createElement("div");
        dpad.className = "flex items-center gap-1";
        for (const [label, dx, dy, titleText] of [
          ["◄", -1, 0, "Links"],
          ["▲", 0, -1, "Hoch"],
          ["▼", 0, 1, "Runter"],
          ["►", 1, 0, "Rechts"]
        ]) {
          const stepBtn = document.createElement("button");
          stepBtn.type = "button";
          stepBtn.className = "action-button text-xs px-2 py-1";
          stepBtn.textContent = label;
          stepBtn.setAttribute("aria-label", titleText);
          stepBtn.onclick = () => actions.move(dx, dy);
          dpad.appendChild(stepBtn);
        }
        row.appendChild(dpad);
      }
      if (sessionState.role === "host") {
        const fightBtn = document.createElement("button");
        fightBtn.type = "button";
        fightBtn.className = "action-button text-xs border-yellow-500 text-yellow-300";
        fightBtn.textContent = "GEMEINSAMER KAMPF";
        fightBtn.onclick = () => actions.startCombat();
        row.appendChild(fightBtn);
      }
      if (window.Game?.state?.view !== "map") {
        const mapBtn = document.createElement("button");
        mapBtn.type = "button";
        mapBtn.className = "action-button text-xs";
        mapBtn.textContent = "KARTE";
        mapBtn.onclick = () => window.UI?.switchView?.("map");
        row.appendChild(mapBtn);
      }
    }
    if (sessionState.phase === "error" && sessionState.role === "guest") {
      const recBtn = document.createElement("button");
      recBtn.type = "button";
      recBtn.className = "action-button text-xs border-yellow-400 text-yellow-300";
      recBtn.textContent = "HEIMAT WIEDERHERSTELLEN";
      recBtn.onclick = () => actions.recover();
      row.appendChild(recBtn);
    }
    const leaveBtn = document.createElement("button");
    leaveBtn.type = "button";
    leaveBtn.className = "action-button text-xs border-red-500 text-red-400";
    leaveBtn.textContent = sessionState.phase === "waiting-guest" ? "TRUPP ABBRECHEN" : "TRUPP VERLASSEN";
    leaveBtn.onclick = () => actions.leave();
    row.appendChild(leaveBtn);
    hud.appendChild(row);
  }
  (() => {
    const clock = createServerClockOffset();
    let state = {
      phase: "idle",
      // idle | waiting-guest | joining | active | combat | leaving | recovering | error
      role: null,
      teamId: null,
      partnerUid: null,
      partnerName: null,
      until: null,
      partnerPos: null,
      lastError: null
    };
    let activeRuntime = null;
    let waitTimer = null;
    let combatPollTimer = null;
    let sectorPollTimer = null;
    let movePulseTimer = null;
    let activeCombat = null;
    let recoveryPromise = null;
    let busy = false;
    const notifyUi = () => {
      renderCoopHud(state, {
        move: (dx, dy) => api.move(dx, dy),
        startCombat: () => api.startCombat().catch((err) => {
          state.lastError = err?.message || "Kampfstart fehlgeschlagen.";
          notifyUi();
        }),
        leave: () => api.leave().catch((err) => {
          state.lastError = err?.message || "Verlassen fehlgeschlagen.";
          notifyUi();
        }),
        recover: () => api.recoverIfNeeded().catch((err) => {
          state.lastError = err?.message || "Wiederherstellung fehlgeschlagen.";
          notifyUi();
        })
      });
    };
    const assertLoggedIn = () => {
      const net = window.Network;
      if (!net?.active || !net.myId || !net.sessionId || !net.auth?.currentUser || net.auth.currentUser.uid !== net.myId) {
        throw new Error("Aktive Pip-Boy-Anmeldung erforderlich.");
      }
      return net;
    };
    const createHttp = ({ commitAsRelease = false } = {}) => {
      const net = assertLoggedIn();
      const http = createFirebaseCoopClient({
        network: net,
        identity: {
          check() {
            if (!net.active || !net.myId || !net.sessionId || net.auth?.currentUser?.uid !== net.myId) {
              throw new Error("Sitzung geändert.");
            }
          }
        },
        now: () => clock.now()
      });
      if (!commitAsRelease) return http;
      return Object.freeze({
        ...http,
        releaseLabSlot: http.commitLabSlot
      });
    };
    const clearTimers = () => {
      if (waitTimer) {
        clearInterval(waitTimer);
        waitTimer = null;
      }
      if (combatPollTimer) {
        clearInterval(combatPollTimer);
        combatPollTimer = null;
      }
      if (sectorPollTimer) {
        clearInterval(sectorPollTimer);
        sectorPollTimer = null;
      }
      if (movePulseTimer) {
        clearTimeout(movePulseTimer);
        movePulseTimer = null;
      }
    };
    const releaseAllGuards = ({ force = false } = {}) => {
      if (activeRuntime?.hostSaveToken && window.CoopSaveGuard?.isLocked()) {
        try {
          window.CoopSaveGuard.unlock(activeRuntime.hostSaveToken);
        } catch {
        }
      }
      if (activeRuntime?.walkInput) {
        try {
          activeRuntime.walkInput.release({ force });
        } catch {
          if (force) {
            try {
              activeRuntime.walkInput.release({ force: true });
            } catch {
            }
          }
        }
      }
      if (activeRuntime?.actionProof && window.CoopWalkActionGuard?.isBlocked()) {
        try {
          activeRuntime.actionProof.release?.();
        } catch {
        }
        try {
          window.CoopWalkActionGuard.release(activeRuntime.actionProof);
        } catch {
        }
      }
    };
    const ensureHostSectorInCache = () => {
      const game = window.Game;
      if (!game?.state?.sector || !Array.isArray(game.state.currentMap)) return;
      const key6 = `${game.state.sector.x},${game.state.sector.y}`;
      if (!game.worldData) game.worldData = {};
      const fallbackBiome = window.WorldGen?.getSectorBiome?.(game.state.sector.x, game.state.sector.y) || "wasteland";
      if (!game.worldData[key6] || !Array.isArray(game.worldData[key6].layout)) {
        game.worldData[key6] = { layout: JSON.parse(JSON.stringify(game.state.currentMap)), biome: fallbackBiome };
      } else if (!game.worldData[key6].biome) {
        game.worldData[key6].biome = fallbackBiome;
      }
    };
    const ensureHostIdentityObject = (net, game) => {
      const uid = net.myId;
      const session = net.sessionId;
      const slot = game.state.saveSlot;
      const name = game.state.playerName;
      return {
        check() {
          if (!net.active || net.myId !== uid || net.sessionId !== session || net.auth?.currentUser?.uid !== uid || !game.state || game.state.isGameOver || game.state.saveSlot !== slot || game.state.playerName !== name) {
            throw new Error("Sitzung oder Charakter geändert.");
          }
        }
      };
    };
    async function launchActiveWalk({ role, team }) {
      const net = assertLoggedIn();
      const game = window.Game;
      if (!game?.state || game.state.isGameOver) throw new Error("Kein aktiver Charakter.");
      if (game.state.dungeonLevel) throw new Error("Im Dungeon nicht möglich – bitte zuerst den Dungeon verlassen.");
      if (game.state.view !== "map" || typeof document !== "undefined" && !document.getElementById("game-canvas")) {
        if (typeof window.UI?.switchView === "function") {
          await window.UI.switchView("map");
        } else {
          game.state.view = "map";
        }
      }
      if (typeof window.UI?.stopJoystick === "function") window.UI.stopJoystick();
      if (typeof window.Network?.sendHeartbeat === "function") {
        window.Network.sendHeartbeat().catch(() => {
        });
      }
      await clock.sync();
      const http = createHttp({ commitAsRelease: true });
      const teamId = team.id;
      const hostUid = team.host;
      const guestUid = team.guest;
      const partnerUid = role === "host" ? guestUid : hostUid;
      const partnerName = role === "host" ? team.guestName || "Gast" : team.hostName || "Gastgeber";
      const until = team.until;
      let guestRuntime = null;
      let hostIdentity = null;
      let hostSaveToken = null;
      if (role === "guest") {
        guestRuntime = await createGuestSlotGameRuntime({
          window,
          http,
          experimentalJournalRelease: true
        });
      } else {
        ensureHostSectorInCache();
        hostIdentity = ensureHostIdentityObject(net, game);
        hostSaveToken = window.CoopSaveGuard.lock();
      }
      const isCurrent = () => {
        if (!["joining", "active", "combat"].includes(state.phase) || state.teamId !== teamId) return false;
        try {
          if (guestRuntime) guestRuntime.identity.check();
          else hostIdentity.check();
          return true;
        } catch {
          return false;
        }
      };
      let tracker = null;
      let walkRuntime = null;
      let walkInput = null;
      let worldRuntime = null;
      let actionProof = null;
      let sectorChangeBusy = false;
      const isProtected = () => window.CoopSaveGuard.isLocked() && window.CoopWalkActionGuard.isBlocked();
      let lastPublishedSig = null;
      let lastPublishedAt = 0;
      const cachedPublishSector = async (input) => {
        const sig = `${input.teamId}|${input.seed}|${input.sectorX},${input.sectorY}|${input.biome}|${input.map}`;
        const nowMs = Date.now();
        if (sig === lastPublishedSig && nowMs - lastPublishedAt < 8e3) {
          return { teamId: input.teamId, sequence: input.sequence };
        }
        const res = await http.publishSector(input);
        lastPublishedSig = sig;
        lastPublishedAt = nowMs;
        return res;
      };
      const sectorClient = createAuthoritySectorClient({
        teamId,
        until,
        getState: () => game.state,
        getWorldData: () => game.worldData,
        isCurrent,
        nextSequence: http.reservePosition,
        publishSector: cachedPublishSector,
        readSector: http.readSector,
        clock: () => clock.now()
      });
      const { travelClient, readyClient, targetClient } = http.createDirectSectorClients({
        teamId,
        other: partnerUid,
        host: hostUid,
        until,
        getState: () => game.state,
        isProtected,
        serverNow: () => clock.sync()
      });
      const redraw = () => {
        if (typeof game.renderStaticMap === "function") game.renderStaticMap();
        if (typeof game.draw === "function") game.draw();
        if (typeof window.UI?.update === "function") window.UI.update();
      };
      const loadTargetWithRetry = async () => {
        let lastErr = null;
        for (let attempt = 0; attempt < 12; attempt++) {
          if (!isCurrent() || state.phase !== "active") break;
          try {
            return await targetClient.load();
          } catch (err) {
            lastErr = err;
            if (attempt < 11 && /Zielkartendatensatz|ungültig|fehlt/i.test(err?.message || "")) {
              await new Promise((r) => setTimeout(r, 350));
              continue;
            }
            throw err;
          }
        }
        throw lastErr || new Error("Zielkarte des Gastgebers nicht verfügbar.");
      };
      const runSectorHandoff = async () => {
        if (sectorChangeBusy || state.phase !== "active") return;
        sectorChangeBusy = true;
        try {
          const adapter = createTeamSectorGameAdapter({ game, isProtected, isCurrent, redraw });
          const handoff = createTeamSectorHandoff({
            travel: travelClient,
            ready: readyClient,
            isProtected,
            isCurrent,
            prepareTarget: async (prop) => {
              const prepared = role === "host" ? await (async () => {
                const p = prepareTeamTargetSector({
                  game,
                  worldGen: window.WorldGen,
                  proposal: prop,
                  isProtected,
                  isCurrent
                });
                await targetClient.publish(p);
                return p;
              })() : await loadTargetWithRetry();
              return adapter.prepare(prop, prepared);
            },
            fingerprint: (target) => fingerprintTeamTarget(target),
            installTarget: async (target) => {
              adapter.install(target);
              if (role === "host") {
                lastPublishedSig = null;
                await sectorClient.publish(until, teamId);
              }
            },
            getTarget: () => adapter.getTarget()
          });
          const prep = await handoff.prepare();
          for (let i = 0; i < 32; i++) {
            if (!isCurrent() || state.phase !== "active") break;
            const peerReady = await readyClient.readOther().catch(() => null);
            if (peerReady && peerReady.id === prep.id && peerReady.mapDigest === prep.mapDigest && ["ready", "installed"].includes(peerReady.status)) {
              break;
            }
            await new Promise((r) => setTimeout(r, 250));
          }
          await handoff.install();
          for (let i = 0; i < 16; i++) {
            if (await handoff.confirmPeer()) break;
            if (!isCurrent() || state.phase !== "active") break;
            await new Promise((r) => setTimeout(r, 250));
          }
          window.UI?.log?.(`Trupp wechselte in Sektor [${game.state.sector.x},${game.state.sector.y}].`, "text-blue-400");
        } catch (err) {
          state.lastError = err?.message || "Sektorwechsel abgebrochen.";
        } finally {
          sectorChangeBusy = false;
          notifyUi();
        }
      };
      const proposeBoundary = ({ dx, dy, sectorX, sectorY }) => {
        if (role !== "host" || sectorChangeBusy || state.phase !== "active") return;
        const toX = sectorX + dx;
        const toY = sectorY + dy;
        if (toX < 0 || toX >= game.WORLD_W || toY < 0 || toY >= game.WORLD_H) {
          window.UI?.log?.("Ende der Welt.", "text-red-500");
          return;
        }
        sectorChangeBusy = true;
        Promise.resolve().then(async () => {
          const proposal = await travelClient.request(toX, toY);
          window.UI?.log?.("Sektorwechsel vorgeschlagen – warte auf Zustimmung des Partners …", "text-yellow-400");
          for (let i = 0; i < 50; i++) {
            if (state.phase !== "active") break;
            const latest = await travelClient.read();
            if (latest?.id === proposal.id && latest.status === "accepted") {
              sectorChangeBusy = false;
              await runSectorHandoff();
              return;
            }
            if (latest?.id === proposal.id && latest.status === "declined") {
              window.UI?.log?.("Partner hat den Sektorwechsel abgelehnt – ihr bleibt hier.", "text-yellow-400");
              break;
            }
            await new Promise((r) => setTimeout(r, 400));
          }
        }).catch((err) => {
          window.UI?.log?.(err?.message || "Sektorwechsel fehlgeschlagen.", "text-red-400");
        }).finally(() => {
          sectorChangeBusy = false;
        });
      };
      let initialSectorLoaded = false;
      const loadInitialOrFreshSector = async (limit2, group) => {
        if (initialSectorLoaded) return sectorClient.load(limit2, group);
        let lastErr = null;
        for (let attempt = 0; attempt < 30; attempt++) {
          if (!isCurrent()) break;
          try {
            const loaded = await sectorClient.load(limit2, group);
            initialSectorLoaded = true;
            return loaded;
          } catch (err) {
            lastErr = err;
            if (attempt < 29 && /Sektorstand|verfügbar|fehlt|404/i.test(err?.message || "")) {
              await new Promise((r) => setTimeout(r, 400));
              continue;
            }
            throw err;
          }
        }
        throw lastErr || new Error("Sektorstand des Gastgebers nicht verfügbar.");
      };
      worldRuntime = createTeamWorldRuntime({
        role,
        teamId,
        host: hostUid,
        until,
        readTeam: () => http.readActive(teamId),
        serverNow: () => clock.sync(),
        publishSector: sectorClient.publish,
        loadSector: loadInitialOrFreshSector,
        transition: guestRuntime?.transition,
        makePositions: () => {
          const adapter = createAuthorityPositionClient({
            teamId,
            getState: () => game.state,
            isCurrent,
            nextSequence: http.reservePosition,
            publishPosition: http.publishPosition,
            readOther: http.readPosition,
            clock: () => clock.now()
          });
          tracker = createTeamPositionTracker(adapter, () => game.state, () => clock.now());
          return tracker;
        },
        showPositions: (p) => {
          state.partnerPos = p?.getVisible?.() || null;
          redraw();
        },
        clearPositions: () => {
          state.partnerPos = null;
          redraw();
        },
        intervalMs: 2500,
        pulseTimeoutMs: 2e4
      });
      let lastPulseAt = 0;
      const scheduleMovePulse = () => {
        const nowMs = Date.now();
        if (nowMs - lastPulseAt >= 350) {
          lastPulseAt = nowMs;
          if (movePulseTimer) {
            clearTimeout(movePulseTimer);
            movePulseTimer = null;
          }
          worldRuntime.pulse().catch(() => {
          });
          return;
        }
        if (!movePulseTimer) {
          movePulseTimer = setTimeout(() => {
            movePulseTimer = null;
            if (state.phase === "active" && activeRuntime?.worldRuntime === worldRuntime) {
              lastPulseAt = Date.now();
              worldRuntime.pulse().catch(() => {
              });
            }
          }, Math.max(50, 350 - (nowMs - lastPulseAt)));
        }
      };
      walkRuntime = createTeamWalkRuntime({
        runtime: worldRuntime,
        makeWalker: () => createTeamWalkOnly({
          game,
          isCurrent,
          isInputLocked: () => state.phase === "combat",
          onMove: ({ x, y, sectorX, sectorY }) => {
            if (typeof game.draw === "function") game.draw();
            if (tracker) state.partnerPos = tracker.getVisible();
            if (role === "host" && state.phase === "active" && !activeCombat && Math.random() < 0.04) {
              const tile = game.state?.currentMap?.[y]?.[x];
              if (tile && !["=", "+", "V", "C"].includes(tile)) {
                Promise.resolve().then(() => api.startCombat()).catch(() => {
                });
              }
            }
            if (tracker && sectorX === game.state?.sector?.x && sectorY === game.state?.sector?.y) {
              scheduleMovePulse();
            }
          },
          onBoundary: proposeBoundary
        })
      });
      actionProof = window.CoopWalkActionGuard.acquire({
        canRelease: () => !activeRuntime?.walking && !window.CoopInputGuard.isLocked() && !window.CoopSaveGuard.isLocked()
      });
      let sectorTravelUi = null;
      walkInput = createCoopInputController({
        window,
        run: walkRuntime,
        stopExistingInput: createWalkJoystickStopper(window.UI),
        clock: () => clock.now(),
        canRelease: () => ["closed", "failed"].includes(walkRuntime.getPhase()) && !window.CoopInputGuard.isLocked() && !window.CoopSaveGuard.isLocked()
      });
      activeRuntime = {
        role,
        team,
        http,
        guestRuntime,
        hostIdentity,
        hostSaveToken,
        isCurrent,
        worldRuntime,
        walkRuntime,
        walkInput,
        actionProof,
        setSectorTravelUi: (ui) => {
          sectorTravelUi = ui;
        },
        getSectorTravelUi: () => sectorTravelUi,
        walking: true,
        getTracker: () => tracker
      };
      state = {
        ...state,
        phase: "joining",
        role,
        teamId,
        partnerUid,
        partnerName,
        until,
        lastError: null
      };
      notifyUi();
      try {
        await walkRuntime.start();
        walkInput.start();
        state.phase = "active";
        state.partnerPos = tracker?.getVisible?.() || null;
        redraw();
        notifyUi();
        startBackgroundLoops({ role, teamId, isCurrent, http, travelClient, runSectorHandoff });
      } catch (err) {
        state.lastError = err?.message || "Truppstart fehlgeschlagen.";
        state.phase = "error";
        activeRuntime.walking = false;
        if (role === "host") {
          try {
            await walkRuntime.stop();
          } catch {
          }
          releaseAllGuards();
          await http.send({ operationId: randomHex(), action: "leave", input: { id: teamId } }).catch(() => {
          });
          state = { phase: "idle", role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: err?.message || "Truppstart fehlgeschlagen." };
          activeRuntime = null;
        }
        notifyUi();
        throw err;
      }
    }
    function startBackgroundLoops({ role, teamId, isCurrent, http, travelClient, runSectorHandoff }) {
      clearTimers();
      const game = window.Game;
      let consentOpen = false;
      if (role === "guest") {
        sectorPollTimer = setInterval(async () => {
          if (state.phase !== "active" || consentOpen) return;
          try {
            const proposal = await travelClient.read();
            if (!proposal || proposal.status !== "pending") return;
            if (typeof window.CoopSectorTravelUI?.open !== "function") return;
            consentOpen = true;
            const travelUi = window.CoopSectorTravelUI.open({
              travel: travelClient,
              getState: () => game.state,
              isCurrent: () => state.phase === "active" && isCurrent(),
              uid: window.Network.myId,
              pollIntervalMs: 1e3
            });
            activeRuntime?.setSectorTravelUi?.(travelUi);
            try {
              for (let i = 0; i < 30 && state.phase === "active"; i++) {
                const latest = await travelClient.read().catch(() => null);
                if (!latest || latest.id !== proposal.id || latest.status !== "pending") {
                  if (latest?.id === proposal.id && latest.status === "accepted") {
                    await runSectorHandoff();
                  }
                  break;
                }
                await new Promise((r) => setTimeout(r, 1e3));
              }
            } finally {
              activeRuntime?.setSectorTravelUi?.(null);
              try {
                travelUi.close();
              } catch {
              }
            }
          } catch {
          } finally {
            consentOpen = false;
          }
        }, 2e3);
      }
      let checkingCombat = false;
      combatPollTimer = setInterval(async () => {
        if (!["active", "combat"].includes(state.phase) || checkingCombat) return;
        checkingCombat = true;
        try {
          if (activeRuntime?.worldRuntime?.getPhase?.() === "failed") {
            const reason = activeRuntime.worldRuntime.getFailure?.()?.message || "Truppverbindung beendet.";
            checkingCombat = false;
            await api.leave({ reason });
            return;
          }
          if (activeRuntime?.getTracker?.()) {
            const vis = activeRuntime.getTracker().getVisible();
            if (!sameJson(vis, state.partnerPos)) {
              state.partnerPos = vis;
              if (typeof game.draw === "function") game.draw();
              notifyUi();
            }
          }
          let battle = null;
          try {
            battle = await http.readLabCombat(teamId);
          } catch (err) {
            if (/Trupp nicht aktiv|nicht gefunden/i.test(err?.message || "") && !/Kein Kampf gefunden/i.test(err?.message || "")) {
              checkingCombat = false;
              await api.leave({ reason: "Partner hat den Trupp verlassen." });
              return;
            }
          }
          if (!battle) return;
          if (battle.status === "active" && !activeCombat) {
            await openSharedCombat({ existing: true });
          } else if (activeCombat && ["won", "fled"].includes(battle.status) && activeCombat.getSettledBattleId() !== battle.id) {
            try {
              await settleActiveCombat();
            } catch (err) {
              if (!/Offener Kampfvorgang/i.test(err?.message || "")) {
                state.lastError = err?.message || "Kampfabrechnung fehlgeschlagen.";
                notifyUi();
              }
            }
          } else if (activeCombat && battle.status === "down") {
            state.lastError = "Kampf verloren – bitte Trupp verlassen.";
            notifyUi();
          }
        } catch {
        } finally {
          checkingCombat = false;
        }
      }, 1e3);
    }
    async function openSharedCombat({ existing = false } = {}) {
      if (!activeRuntime || activeCombat || !["active", "combat"].includes(state.phase)) return;
      const { team, http, guestRuntime, hostIdentity, isCurrent } = activeRuntime;
      const identity = guestRuntime ? guestRuntime.identity : hostIdentity;
      const lootPolicy = buildLootPolicy();
      state.phase = "combat";
      notifyUi();
      const runtime = await createSharedCombatGameRuntime({
        window,
        http,
        teamId: team.id,
        identity,
        itemDefs: window.Game?.items || window.GameData?.items || {},
        lootPolicy,
        onSettled: async () => {
          if (typeof http.syncCombatProfile === "function") {
            await http.syncCombatProfile(team.id).catch(() => {
            });
          }
          if (guestRuntime) {
            await guestRuntime.transition.checkpoint();
          }
          if (typeof window.Game?.draw === "function") window.Game.draw();
          if (typeof window.UI?.update === "function") window.UI.update();
        }
      });
      activeCombat = runtime;
      try {
        if (existing) await runtime.openExisting();
        else await runtime.start(randomHex());
      } catch (err) {
        activeCombat = null;
        if (isCurrent()) state.phase = "active";
        state.lastError = err?.message || "Kampf konnte nicht geöffnet werden.";
        notifyUi();
        throw err;
      }
    }
    async function settleActiveCombat() {
      if (!activeCombat) return;
      const res = await activeCombat.settleAndApply();
      activeCombat = null;
      if (state.phase === "combat") state.phase = "active";
      notifyUi();
      return res;
    }
    const normalizeStateAfterLeave = () => {
      const s = window.Game?.state;
      if (!s || typeof s !== "object") return;
      if (!Array.isArray(s.activeQuests)) s.activeQuests = [];
      if (!Array.isArray(s.completedQuests)) s.completedQuests = [];
      if (!Array.isArray(s.knownRecipes)) s.knownRecipes = [];
      if (!Array.isArray(s.visitedSectors)) s.visitedSectors = s.sector ? [`${s.sector.x},${s.sector.y}`] : [];
      if (!s.perks || typeof s.perks !== "object") s.perks = {};
      if (!s.hiddenItems || typeof s.hiddenItems !== "object") s.hiddenItems = {};
      if (!s.explored || typeof s.explored !== "object") s.explored = {};
      if (!s.equip || typeof s.equip !== "object") s.equip = { weapon: null, body: null };
    };
    const api = {
      getState() {
        return { ...state };
      },
      isWalking() {
        return state.phase === "active" && activeRuntime?.walkRuntime?.getPhase() === "active";
      },
      isActive() {
        return state.phase !== "idle";
      },
      getPartnerPosition() {
        if (!["active", "combat"].includes(state.phase) || !state.partnerPos) return null;
        return {
          uid: state.partnerUid,
          name: state.partnerName,
          ...state.partnerPos
        };
      },
      move(dx, dy) {
        if (!api.isWalking() || !activeRuntime?.walkRuntime) return false;
        try {
          return activeRuntime.walkRuntime.move(dx, dy);
        } catch (err) {
          state.lastError = err?.message || "Laufbewegung blockiert.";
          notifyUi();
          return false;
        }
      },
      async findMyTeam() {
        try {
          assertLoggedIn();
          await clock.sync();
          const res = await createHttp().findMyTeam();
          return res?.team || null;
        } catch {
          return null;
        }
      },
      async startAsHost(guestUid, guestName) {
        if (busy || state.phase !== "idle") throw new Error("Es läuft bereits ein Truppvorgang.");
        busy = true;
        try {
          const net = assertLoggedIn();
          const game = window.Game;
          if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
            throw new Error("Aktueller Spielstand kann keinen Trupp starten.");
          }
          if (typeof net.flushSavesForSlot === "function") await net.flushSavesForSlot(game.state.saveSlot);
          if (typeof net.sendHeartbeat === "function") await net.sendHeartbeat();
          await clock.sync();
          const http = createHttp({ commitAsRelease: true });
          const created = await http.send({
            operationId: randomHex(),
            action: "create",
            input: {
              guest: guestUid,
              slot: game.state.saveSlot,
              name: game.state.playerName
            }
          });
          state = {
            phase: "waiting-guest",
            role: "host",
            teamId: created.id,
            partnerUid: guestUid,
            partnerName: guestName || "Freund",
            until: created.until || Date.now() + 9e4,
            partnerPos: null,
            lastError: null
          };
          notifyUi();
          waitTimer = setInterval(async () => {
            if (state.phase !== "waiting-guest") {
              clearInterval(waitTimer);
              waitTimer = null;
              return;
            }
            try {
              const res = await http.findMyTeam();
              const team = res?.team;
              if (!team || team.id !== created.id) {
                clearInterval(waitTimer);
                waitTimer = null;
                state = { phase: "idle", role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: null };
                notifyUi();
                return;
              }
              if (team.state === "active") {
                clearInterval(waitTimer);
                waitTimer = null;
                await launchActiveWalk({ role: "host", team });
              }
            } catch {
            }
          }, 600);
          return created;
        } finally {
          busy = false;
        }
      },
      async resumeAsHost(team) {
        if (busy || state.phase !== "idle") throw new Error("Es läuft bereits ein Truppvorgang.");
        if (!team || !HEX_ID2.test(team.id || "") || team.state !== "active") throw new Error("Trupp nicht aktiv.");
        busy = true;
        try {
          await clock.sync();
          await launchActiveWalk({ role: "host", team });
          return team;
        } finally {
          busy = false;
        }
      },
      async joinAsGuest(team) {
        if (busy || state.phase !== "idle") throw new Error("Es läuft bereits ein Truppvorgang.");
        if (!team || !HEX_ID2.test(team.id || "")) throw new Error("Trupp-Einladung ungültig.");
        busy = true;
        try {
          const net = assertLoggedIn();
          const game = window.Game;
          if (!game?.state || game.state.isGameOver || game.state.dungeonLevel || !Number.isInteger(game.state.saveSlot)) {
            throw new Error("Aktueller Spielstand kann keinem Trupp beitreten.");
          }
          if (typeof net.flushSavesForSlot === "function") {
            await net.flushSavesForSlot(game.state.saveSlot).catch(() => {
            });
          }
          if (game.state.view !== "map") {
            if (typeof window.UI?.switchView === "function") {
              await window.UI.switchView("map");
            } else {
              game.state.view = "map";
            }
          }
          game.state.inDialog = false;
          const saveAndFlush = async () => {
            if (typeof game.saveGame === "function") game.saveGame(true);
            if (typeof net.flushSavesForSlot === "function") await net.flushSavesForSlot(game.state.saveSlot);
          };
          try {
            await saveAndFlush();
          } catch (err) {
            if (/Überlappende Cloud-Saves/i.test(err?.message || "")) {
              await saveAndFlush();
            } else {
              throw err;
            }
          }
          if (typeof net.sendHeartbeat === "function") net.sendHeartbeat().catch(() => {
          });
          await clock.sync();
          if (net.db && typeof net.db.ref === "function") {
            const snap = await net.db.ref(`saves/${net.myId}/${game.state.saveSlot}`).once("value");
            const cloudSave = snap && typeof snap.val === "function" ? snap.val() : null;
            if (cloudSave && cloudSave.playerName === game.state.playerName && Number(cloudSave.worldSeed) === Number(game.state.worldSeed)) {
              game.state = JSON.parse(JSON.stringify(cloudSave));
              game.state.view = "map";
              game.state.inDialog = false;
              const sk = game.state.sector ? `${game.state.sector.x},${game.state.sector.y}` : null;
              if (sk && Array.isArray(game.state.currentMap)) {
                if (!game.worldData) game.worldData = {};
                const biome = game.worldData[sk]?.biome || window.WorldGen?.getSectorBiome?.(game.state.sector.x, game.state.sector.y) || "wasteland";
                game.worldData[sk] = { layout: JSON.parse(JSON.stringify(game.state.currentMap)), biome };
              }
            }
          }
          const http = createHttp({ commitAsRelease: true });
          await http.send({
            operationId: randomHex(),
            action: "join",
            input: { id: team.id, slot: game.state.saveSlot, name: game.state.playerName }
          });
          const refreshed = (await http.findMyTeam())?.team || { ...team, state: "active" };
          await launchActiveWalk({ role: "guest", team: refreshed });
          return refreshed;
        } catch (err) {
          const msg = err?.message || "Truppbeitritt fehlgeschlagen.";
          window.UI?.log?.(msg, "text-red-400");
          if (window.Game?.state?.view !== "friends" && typeof window.PipDialog?.alert === "function") {
            window.PipDialog.alert({ titel: "KOOP-BEITRITT FEHLGESCHLAGEN", text: msg }).catch(() => {
            });
          }
          throw err;
        } finally {
          busy = false;
        }
      },
      async startCombat() {
        if (state.phase !== "active" || state.role !== "host") return;
        return openSharedCombat({ existing: false });
      },
      async leave(explicitTeamIdOrOptions) {
        if (busy) return;
        busy = true;
        clearTimers();
        const opts = typeof explicitTeamIdOrOptions === "string" ? { teamId: explicitTeamIdOrOptions } : explicitTeamIdOrOptions || {};
        const prev = activeRuntime;
        let targetTeamId = state.teamId || opts.teamId || null;
        try {
          if (!targetTeamId && window.Network?.active) {
            const found = await createHttp().findMyTeam().catch(() => null);
            targetTeamId = found?.team?.id || null;
          }
          if (activeCombat) {
            try {
              await settleActiveCombat();
            } catch {
            }
            try {
              activeCombat?.stop?.();
            } catch {
            }
            activeCombat = null;
          }
          if (prev) {
            prev.walking = false;
            try {
              prev.getSectorTravelUi?.()?.close?.();
            } catch {
            }
            if (prev.walkRuntime && ["active", "failed"].includes(prev.walkRuntime.getPhase())) {
              try {
                if (prev.walkRuntime.getPhase() === "failed" && prev.role === "guest") {
                  await prev.walkRuntime.recover();
                } else {
                  await prev.walkRuntime.stop();
                }
              } catch {
                if (prev.role === "guest") {
                  try {
                    if (prev.walkRuntime.getPhase() === "failed") {
                      await prev.walkRuntime.recover();
                    } else if (prev.guestRuntime?.transition?.phase === "failed") {
                      await prev.guestRuntime.transition.recover();
                    }
                  } catch {
                  }
                }
              }
            }
            if (prev.role === "guest" && window.CoopSaveGuard?.isLocked()) {
              await api.recoverIfNeeded().catch(() => {
              });
            }
          }
          if (targetTeamId && window.Network?.active) {
            await createHttp({ commitAsRelease: true }).send({
              operationId: randomHex(),
              action: "leave",
              input: { id: targetTeamId }
            }).catch(() => {
            });
          }
        } finally {
          if (prev) {
            prev.walking = false;
            const canForce = prev.role === "host" || !window.CoopSaveGuard?.isLocked();
            releaseAllGuards({ force: canForce });
          }
          activeRuntime = null;
          normalizeStateAfterLeave();
          state = {
            phase: "idle",
            role: null,
            teamId: null,
            partnerUid: null,
            partnerName: null,
            until: null,
            partnerPos: null,
            lastError: null
          };
          busy = false;
          notifyUi();
          if (opts.reason) {
            window.UI?.log?.(opts.reason, "text-yellow-400");
          }
          if (typeof window.Game?.renderStaticMap === "function") window.Game.renderStaticMap();
          if (typeof window.Game?.draw === "function") window.Game.draw();
          if (typeof window.UI?.update === "function") window.UI.update();
        }
      },
      async recoverIfNeeded() {
        if (recoveryPromise) return recoveryPromise;
        recoveryPromise = (async () => {
          const net = window.Network;
          const game = window.Game;
          if (!net?.active || !net.myId || !net.sessionId || !game?.state || !window.indexedDB) return null;
          const store = createGuestSlotJournalStore(window.indexedDB);
          const journalState = await store.read().catch(() => null);
          const marker = journalState?.marker;
          if (!marker || marker.account !== net.myId || marker.slot !== game.state.saveSlot) return null;
          state.phase = "recovering";
          state.role = "guest";
          notifyUi();
          const inputToken = !window.CoopInputGuard?.isLocked() ? window.CoopInputGuard?.lockEmergency?.() : null;
          const saveToken = !window.CoopSaveGuard?.isLocked() ? window.CoopSaveGuard?.lock?.() : null;
          let res = null;
          try {
            const http = createHttp({ commitAsRelease: true });
            const rec = await createGuestSlotRecoveryRuntime({
              window,
              http,
              locks: window.navigator?.locks,
              reacquireReleased: false
            });
            res = await rec.restore();
            if (res?.status === "home-locked") {
              await rec.journal.beginRelease();
              await rec.journal.retry();
            }
            try {
              window.localStorage.removeItem(BOOT_FENCE_KEY);
            } catch {
            }
            state = { phase: "idle", role: null, teamId: null, partnerUid: null, partnerName: null, until: null, partnerPos: null, lastError: null };
            window.UI?.log?.("Heimatspeicher nach Unterbrechung sicher wiederhergestellt.", "text-green-400");
          } finally {
            if (inputToken && window.CoopInputGuard?.isLocked()) {
              try {
                window.CoopInputGuard.unlock(inputToken);
              } catch {
              }
            }
            if (saveToken && window.CoopSaveGuard?.isLocked()) {
              try {
                window.CoopSaveGuard.unlock(saveToken);
              } catch {
              }
            }
            notifyUi();
            if (typeof window.Game?.renderStaticMap === "function") window.Game.renderStaticMap();
            if (typeof window.Game?.draw === "function") window.Game.draw();
            if (typeof window.UI?.update === "function") window.UI.update();
          }
          return res;
        })();
        try {
          return await recoveryPromise;
        } finally {
          recoveryPromise = null;
        }
      }
    };
    window.CoopSession = Object.freeze(api);
  })();

  // src/ui/ui_core.js
  var UI2 = {
    els: {},
    lastInputTime: Date.now(),
    biomeColors: typeof window.GameData !== "undefined" ? window.GameData.colors : {},
    // States
    loginBusy: false,
    isRegistering: false,
    charSelectMode: false,
    deleteMode: false,
    currentSaves: {},
    selectedSlot: -1,
    isSystemReady: false,
    // Focus System
    focusIndex: -1,
    focusableEls: [],
    inputMethod: "touch",
    // Queue System für Toasts (Max 1)
    toastQueue: [],
    isToastShowing: false,
    // --- NEW LOG SYSTEM (QUEUE BASED) ---
    log: function(message, colorClass = "text-green-500") {
      if (typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("notifications")) return;
      this.toastQueue.push({ message, colorClass });
      this.processToastQueue();
    },
    processToastQueue: function() {
      if (this.isToastShowing || this.toastQueue.length === 0) return;
      const container = this.els.toastContainer || document.getElementById("game-toast-container");
      if (!container) return;
      this.isToastShowing = true;
      const item = this.toastQueue.shift();
      let borderColor = "border-green-500";
      let icon = "ℹ️";
      if (item.colorClass.includes("red")) {
        borderColor = "border-red-600";
        icon = "⚠️";
      } else if (item.colorClass.includes("yellow") || item.colorClass.includes("orange")) {
        borderColor = "border-yellow-500";
        icon = "⚡";
      } else if (item.colorClass.includes("blue") || item.colorClass.includes("cyan")) {
        borderColor = "border-blue-500";
        icon = "💾";
      } else if (item.colorClass.includes("gray")) {
        borderColor = "border-gray-500";
        icon = "📝";
      }
      const el = document.createElement("div");
      el.className = `
            pointer-events-auto bg-black/95 border-l-4 ${borderColor} p-3 
            shadow-[0_0_15px_rgba(0,0,0,0.8)] animate-slide-in 
            flex items-start justify-between gap-4 transition-all duration-300 ease-out 
            mb-1 backdrop-blur-sm w-fit max-w-[90vw] md:max-w-md self-end rounded-l
        `;
      el.innerHTML = `
            <div class="flex items-center gap-3">
                <span class="text-lg opacity-80 select-none">${icon}</span>
                <span class="font-mono text-sm md:text-base font-bold ${item.colorClass} tracking-wide drop-shadow-md whitespace-nowrap md:whitespace-normal">${item.message}</span>
            </div>
            <button class="text-gray-600 hover:text-black font-bold text-xs self-start mt-0.5 px-1 ml-2">✕</button>
        `;
      const closeToast = () => {
        if (el.classList.contains("closing")) return;
        el.classList.add("closing");
        el.classList.add("opacity-0", "translate-x-full");
        setTimeout(() => {
          if (el.parentNode) el.remove();
          this.isToastShowing = false;
          setTimeout(() => this.processToastQueue(), 150);
        }, 300);
      };
      el.querySelector("button").onclick = closeToast;
      container.innerHTML = "";
      container.appendChild(el);
      const duration = item.colorClass.includes("red") ? 4e3 : 2500;
      setTimeout(() => {
        if (document.body.contains(el)) closeToast();
      }, duration);
    },
    error: function(msg) {
      console.error(`ERROR: ${msg}`);
      if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("error");
      this.log(`ERROR: ${msg}`, "text-red-500 blink-red");
      this.openBugModal(msg);
    },
    showLoadingSequence: function() {
      return new Promise((resolve) => {
        const overlay = document.createElement("div");
        overlay.className = "fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center font-vt323 text-green-500 cursor-wait select-none";
        overlay.innerHTML = `
                <div class="w-72 max-w-[90%] relative">
                    <div class="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-20 opacity-20"></div>
                    <div class="text-center text-3xl mb-6 font-bold text-green-400 tracking-widest animate-pulse">PLEASE STAND BY</div>
                    <div class="h-6 border-2 border-green-700 p-1 rounded relative bg-[#001100] shadow-[0_0_15px_#003300]">
                        <div id="load-bar-fill" class="h-full bg-green-500 w-0 shadow-[0_0_10px_#0f0] transition-all duration-300 ease-out"></div>
                    </div>
                    <div class="flex justify-between items-end mt-2 px-1">
                        <div id="load-text" class="text-xs text-green-600 font-mono animate-pulse">INITIALIZING...</div>
                        <div id="load-percent" class="text-xl font-bold text-green-400">0%</div>
                    </div>
                    <div class="mt-8 flex justify-center opacity-50"><span class="animate-spin text-4xl">⚙️</span></div>
                </div>
            `;
        document.body.appendChild(overlay);
        const steps = [
          { t: "LOADING ASSETS...", p: 15 },
          { t: "DECRYPTING SAVE DATA...", p: 30 },
          { t: "SYNCHRONIZING PIP-BOY...", p: 55 },
          { t: "ESTABLISHING UPLINK...", p: 75 },
          { t: "RENDERING WASTELAND...", p: 90 },
          { t: "SYSTEM READY.", p: 100 }
        ];
        let step = 0;
        const bar = overlay.querySelector("#load-bar-fill");
        const txt = overlay.querySelector("#load-text");
        const pct = overlay.querySelector("#load-percent");
        const interval = setInterval(() => {
          if (step >= steps.length) {
            clearInterval(interval);
            setTimeout(() => {
              overlay.classList.add("opacity-0", "duration-500");
              setTimeout(() => {
                overlay.remove();
                resolve();
              }, 500);
            }, 400);
            return;
          }
          const s = steps[step];
          bar.style.width = s.p + "%";
          txt.textContent = s.t;
          pct.textContent = s.p + "%";
          step++;
        }, 250);
      });
    },
    showCombatEffect: function(mainText, subText, color = "red", duration = 1e3) {
      const view = document.getElementById("view-container");
      if (!view) return;
      const el = document.createElement("div");
      el.className = "click-effect-overlay";
      el.style.animation = `clickEffectAnim ${duration / 1e3}s ease-out forwards`;
      el.innerHTML = `<div class="click-effect-text" style="color:${color}; text-shadow: 0 0 20px ${color}">${mainText}</div><div class="click-effect-sub" style="border-color:${color}">${subText}</div>`;
      view.appendChild(el);
      setTimeout(() => {
        if (el) el.remove();
      }, duration);
    },
    triggerInventoryAlert: function() {
      if (this.els.btnInv) this.els.btnInv.classList.add("alert-glow-yellow");
      if (this.els.btnMenu) this.els.btnMenu.classList.add("alert-glow-yellow");
    },
    resetInventoryAlert: function() {
      if (this.els.btnInv) this.els.btnInv.classList.remove("alert-glow-yellow");
      if (this.els.btnMenu) this.els.btnMenu.classList.remove("alert-glow-yellow");
    },
    // Prueft, ob der Spielschirm aktiv ist. Nur dann gibt es oben den Header
    // mit TP/KK/MUN, unter dem sich jedes Burger-Fenster oeffnen muss.
    imSpielSichtbar: function() {
      const gs = document.getElementById("game-screen");
      const mc = document.getElementById("main-content");
      if (!gs || !mc) return false;
      if (gs.classList.contains("hidden")) return false;
      if (gs.style && gs.style.display === "none") return false;
      return true;
    },
    // Zielcontainer fuer Fenster: im Spiel immer #main-content (unter dem
    // Header, quasi im Kartenbereich), auf dem Login-Schirm #pipboy-case.
    spielFensterZiel: function() {
      if (this.imSpielSichtbar()) return document.getElementById("main-content");
      return document.getElementById("pipboy-case") || document.body;
    },
    haengeFensterEin: function(el) {
      if (!el) return;
      const ziel = this.spielFensterZiel();
      if (ziel && el.parentElement !== ziel) ziel.appendChild(el);
    },
    menueSeite: function(system) {
      const main = document.getElementById("menu-main");
      const unter = document.getElementById("menu-system");
      const knopf = document.getElementById("btn-menu-system");
      if (main) main.hidden = !!system;
      if (unter) unter.hidden = !system;
      if (knopf) knopf.setAttribute("aria-expanded", String(!!system));
      if (typeof this.refreshFocusables === "function") this.refreshFocusables();
    },
    schliesseMenue: function() {
      this.menueSeite(false);
      const nav = this.els && this.els.navMenu || document.getElementById("main-nav");
      if (nav) {
        nav.classList.add("hidden");
        nav.style.display = "none";
      }
    },
    schliesseHandbuch: function() {
      const manual = document.getElementById("manual-overlay");
      if (manual) {
        manual.classList.add("hidden");
        manual.style.display = "none";
      }
      if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = false;
    },
    schliesseBugModal: function() {
      const bug = document.getElementById("bug-report-overlay");
      if (bug) bug.remove();
      if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = false;
    },
    // Schliesst offene Burger-Unterfenster, damit beim Wechsel ueber den
    // sichtbar bleibenden Header nie zwei Fenster uebereinander stehen.
    schliesseUnterfenster: function(ausnahmeId) {
      if (ausnahmeId !== "manual-overlay") {
        const manual = document.getElementById("manual-overlay");
        if (manual && !manual.classList.contains("hidden")) this.schliesseHandbuch();
      }
      if (ausnahmeId !== "patch-notes-overlay") {
        const patch = document.getElementById("patch-notes-overlay");
        if (patch && !patch.classList.contains("hidden")) {
          if (typeof this.hidePatchNotes === "function") this.hidePatchNotes();
          else {
            patch.classList.add("hidden");
            patch.style.display = "none";
          }
        }
      }
      if (ausnahmeId !== "nav-eingabe") {
        const nav = document.getElementById("nav-eingabe");
        if (nav && (!nav.classList.contains("hidden") || nav.style.display === "flex")) {
          if (typeof this.schliesseNavigation === "function") this.schliesseNavigation();
          else {
            nav.classList.add("hidden");
            nav.style.display = "none";
          }
        }
      }
      if (ausnahmeId !== "player-list-overlay") {
        const pl = document.getElementById("player-list-overlay");
        if (pl) {
          pl.classList.add("hidden");
          pl.style.display = "none";
        }
      }
      if (ausnahmeId !== "bug-report-overlay") {
        const bug = document.getElementById("bug-report-overlay");
        if (bug) this.schliesseBugModal();
      }
      if (ausnahmeId !== "ui-dialog-overlay") {
        const dlg = document.getElementById("ui-dialog-overlay");
        if (dlg && dlg.style.display && dlg.style.display !== "none") {
          dlg.style.display = "none";
          dlg.innerHTML = "";
          if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = false;
        }
      }
    },
    schliesseMenueUndUnterfenster: function(ausnahmeId) {
      this.schliesseMenue();
      this.schliesseUnterfenster(ausnahmeId);
    },
    openBugModal: function(autoErrorMsg = null) {
      if (document.getElementById("bug-report-overlay")) return;
      this.schliesseMenueUndUnterfenster("bug-report-overlay");
      if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = true;
      if (typeof this._trapEigeneOverlays === "function") this._trapEigeneOverlays();
      const title = autoErrorMsg ? "SYSTEMFEHLER ERKANNT" : "BUG MELDEN";
      const subText = autoErrorMsg ? `CODE: "${autoErrorMsg}"` : "Fehler gefunden? Beschreibe ihn kurz:";
      const overlay = document.createElement("div");
      overlay.id = "bug-report-overlay";
      overlay.className = "unter-header-fenster";
      overlay.onclick = (e) => {
        if (e.target === overlay) this.schliesseBugModal();
      };
      overlay.innerHTML = `
            <div class="bg-[#051105] border-2 border-red-600 p-6 rounded shadow-[0_0_30px_red] max-w-md w-full max-h-full overflow-y-auto relative">
                <h2 class="text-2xl text-red-500 font-bold mb-2 font-vt323 tracking-widest">${title}</h2>
                <div class="text-red-300 text-sm font-mono mb-4 border-b border-red-900 pb-2">${subText}</div>
                <label class="block text-green-500 text-sm mb-1 uppercase tracking-wider">Beschreibung</label>
                <textarea id="bug-desc" class="w-full bg-black border border-green-700 text-green-400 p-2 font-mono text-sm h-24 focus:border-green-400 outline-none mb-4" placeholder="Was ist passiert?"></textarea>
                <div class="flex gap-2">
                    <button id="btn-bug-send" class="action-button flex-1 border-red-500 text-red-400 py-2 font-bold">REPORT SENDEN</button>
                    <button id="btn-bug-close" class="action-button px-4 border-green-800 text-green-600">ABBRECHEN</button>
                </div>
            </div>
        `;
      this.spielFensterZiel().appendChild(overlay);
      const textArea = document.getElementById("bug-desc");
      if (textArea) {
        textArea.focus();
        const stopPropagation = (e) => e.stopPropagation();
        textArea.addEventListener("keydown", stopPropagation);
        textArea.addEventListener("keyup", stopPropagation);
        textArea.addEventListener("keypress", stopPropagation);
      }
      document.getElementById("btn-bug-close").onclick = () => this.schliesseBugModal();
      document.getElementById("btn-bug-send").onclick = () => {
        const desc = document.getElementById("bug-desc").value;
        const errorType = autoErrorMsg || "Manuelle Meldung";
        this.saveBugReport(errorType, desc);
        this.schliesseBugModal();
      };
    },
    saveBugReport: async function(errorMsg, userDesc) {
      const playerName = Game.state && Game.state.playerName ? Game.state.playerName : "Unbekannt/Login";
      const report = {
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        playerName,
        error: errorMsg,
        description: userDesc || "Keine Beschreibung",
        gameState: { view: Game.state ? Game.state.view : "null", sector: Game.state ? `${Game.state.sector.x},${Game.state.sector.y}` : "null", caps: Game.state ? Game.state.caps : 0, lvl: Game.state ? Game.state.lvl : 0 },
        userAgent: navigator.userAgent
      };
      this.log("Sende Fehlerbericht an Vault-Tec...", "text-yellow-400 blink-red");
      let sent = false;
      if (typeof Network !== "undefined" && Network.sendBugReport) sent = await Network.sendBugReport(report);
      if (sent) this.log("✅ Bericht erfolgreich übertragen.", "text-green-400 font-bold");
      else {
        this.log("❌ Bug report aktuell nicht möglich.", "text-red-500 font-bold");
        console.warn("Bug Report Senden fehlgeschlagen.");
      }
    },
    showMobileControlsHint: function() {
      if (document.getElementById("controls-overlay")) return;
      const overlay = document.createElement("div");
      overlay.id = "controls-overlay";
      overlay.className = "fixed inset-0 z-[9000] bg-black/95 flex flex-col items-center justify-center p-6 text-center";
      overlay.innerHTML = `
            <div class="border-2 border-green-500 p-6 max-w-sm w-full shadow-[0_0_20px_#1aff1a] bg-[#001100]">
                <div class="text-4xl mb-4">📱</div>
                <h2 class="text-2xl text-green-400 font-bold mb-4 font-vt323 tracking-widest border-b border-green-800 pb-2">STEUERUNG</h2>
                <div class="text-green-300 font-mono text-sm space-y-4 text-left mb-6">
                    <div class="flex items-start gap-3"><span class="text-xl">👆</span><div><strong class="text-green-100">TIPPEN:</strong><br>Bewegen / Interagieren / Angreifen</div></div>
                    <div class="flex items-start gap-3"><span class="text-xl">📄</span><div><strong class="text-green-100">MENÜ:</strong><br>Burger-Icon (☰) oben rechts für Inventar & Charakter.</div></div>
                </div>
                <div class="border-t border-green-800 pt-4 mt-4">
                    <h3 class="text-red-500 font-bold mb-2 animate-pulse">⚠️ WARNUNG: PERMADEATH</h3>
                    <p class="text-red-400 text-xs font-mono leading-relaxed">In diesem Modus ist der Tod endgültig.<br>Stirbt dein Charakter, wird der Spielstand <span class="underline">automatisch gelöscht</span>.</p>
                </div>
                <button id="btn-close-controls" class="mt-6 w-full border-2 border-green-500 text-green-500 py-3 font-bold hover:bg-green-900 transition-colors uppercase tracking-widest">VERSTANDEN</button>
            </div>
        `;
      document.body.appendChild(overlay);
      document.getElementById("btn-close-controls").onclick = () => overlay.remove();
    },
    setConnectionState: function(status) {
      const v = this.els.version;
      if (!v) return;
      if (status === "online") {
        v.className = "text-[#39ff14] font-bold tracking-widest";
        v.style.textShadow = "0 0 5px #39ff14";
      } else if (status === "offline") {
        v.className = "text-red-500 font-bold tracking-widest";
        v.style.textShadow = "0 0 5px red";
      } else {
        v.className = "text-yellow-400 font-bold tracking-widest animate-pulse";
      }
    },
    update: function() {
    },
    init: function() {
      const toastCont = document.getElementById("game-toast-container");
      if (toastCont) {
        toastCont.classList.remove("w-72", "md:w-96");
        toastCont.classList.add("w-auto", "items-end", "max-w-full", "md:max-w-[400px]");
      }
      if (typeof this.starteUpdatePruefung === "function") {
        try {
          this.starteUpdatePruefung();
        } catch (e) {
          console.warn("Update-Pruefung:", e && e.message);
        }
      }
      this.els = {
        touchArea: document.getElementById("main-content"),
        view: document.getElementById("view-container"),
        toastContainer: toastCont,
        hp: document.getElementById("val-hp"),
        hpBar: document.getElementById("bar-hp"),
        expBarTop: document.getElementById("bar-exp-top"),
        lvl: document.getElementById("val-lvl"),
        xpTxt: document.getElementById("val-xp-txt"),
        caps: document.getElementById("val-caps"),
        name: document.getElementById("val-name"),
        headerCharInfo: document.getElementById("header-char-info"),
        version: document.getElementById("version-display"),
        joyBase: null,
        joyStick: null,
        dialog: document.getElementById("dialog-overlay"),
        btnNew: document.getElementById("btn-new"),
        btnInv: document.getElementById("btn-inv"),
        btnWiki: document.getElementById("btn-wiki"),
        btnMap: document.getElementById("btn-map"),
        btnChar: document.getElementById("btn-char"),
        btnQuests: document.getElementById("btn-quests"),
        btnBugReport: document.getElementById("btn-bug-report"),
        btnMenuSave: document.getElementById("btn-menu-save"),
        btnLogout: document.getElementById("btn-logout"),
        btnReset: document.getElementById("btn-reset"),
        btnMenu: document.getElementById("btn-menu-toggle"),
        navMenu: document.getElementById("main-nav"),
        playerCount: document.getElementById("val-players"),
        playerList: document.getElementById("player-list-overlay"),
        playerListContent: document.getElementById("player-list-content"),
        loginScreen: document.getElementById("login-screen"),
        loginStatus: document.getElementById("login-status"),
        inputEmail: document.getElementById("login-email"),
        inputPass: document.getElementById("login-pass"),
        inputName: document.getElementById("login-name"),
        // Ist null, da entfernt
        btnLogin: document.getElementById("btn-login"),
        btnToggleRegister: document.getElementById("btn-toggle-register"),
        loginTitle: document.getElementById("login-title"),
        charSelectScreen: document.getElementById("char-select-screen"),
        charSlotsList: document.getElementById("char-slots-list"),
        newCharOverlay: document.getElementById("new-char-overlay"),
        inputNewCharName: document.getElementById("new-char-name"),
        btnCreateCharConfirm: document.getElementById("btn-create-char"),
        btnCharDeleteAction: document.getElementById("btn-char-delete-action"),
        btnCharBack: document.getElementById("btn-char-back"),
        deleteOverlay: document.getElementById("delete-confirm-overlay"),
        deleteTargetName: document.getElementById("delete-target-name"),
        deleteInput: document.getElementById("delete-input"),
        btnDeleteConfirm: document.getElementById("btn-delete-confirm"),
        btnDeleteCancel: document.getElementById("btn-delete-cancel"),
        spawnScreen: document.getElementById("spawn-screen"),
        spawnMsg: document.getElementById("spawn-msg"),
        spawnList: document.getElementById("spawn-list"),
        btnSpawnRandom: document.getElementById("btn-spawn-random"),
        resetOverlay: document.getElementById("reset-overlay"),
        btnConfirmReset: document.getElementById("btn-confirm-reset"),
        btnCancelReset: document.getElementById("btn-cancel-reset"),
        gameScreen: document.getElementById("game-screen"),
        gameOver: document.getElementById("game-over-screen")
      };
      if (this.els.btnBugReport) this.els.btnBugReport.addEventListener("click", () => {
        this.openBugModal();
      });
      if (this.els.btnInv) this.els.btnInv.addEventListener("click", () => this.resetInventoryAlert());
      if (this.els.headerCharInfo) this.els.headerCharInfo.addEventListener("click", () => {
        this.switchView("char");
      });
      if (this.els.btnToggleRegister) {
        this.els.btnToggleRegister.onclick = () => {
          this.isRegistering = !this.isRegistering;
          this.els.loginTitle.textContent = this.isRegistering ? "NEUEN ACCOUNT REGISTRIEREN" : "AUTHENTICATION REQUIRED";
          this.els.btnLogin.textContent = this.isRegistering ? "REGISTRIEREN" : "LOGIN";
          this.els.btnToggleRegister.textContent = this.isRegistering ? "Zurück zum Login" : "Noch kein Account? Hier registrieren";
        };
      }
      window.Game = Game;
      window.UI = this;
      if (typeof this.applySettings === "function") this.applySettings();
      if (!this._clickAudioBound && typeof document !== "undefined") {
        this._clickAudioBound = true;
        document.addEventListener("click", (e) => {
          if (!window.PipAudio) return;
          const btn = e.target && e.target.closest && e.target.closest(".action-button, .header-btn, .pip-card, .city-card");
          if (btn) window.PipAudio.play("click");
        }, true);
      }
      if (this.initInput) this.initInput();
      setInterval(() => {
        if (this.update) this.update();
      }, 1e3);
    },
    isMobile: function() {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || navigator.maxTouchPoints && navigator.maxTouchPoints > 0;
    },
    startGame: async function(saveData, slotIndex, newName = null) {
      const guard = window.CoopSaveGuard, guardGeneration = guard && guard.generation();
      if (guard && guard.isLocked() || window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) {
        if (this.els.loginStatus) this.els.loginStatus.textContent = "GAST-WIEDERHERSTELLUNG ERFORDERLICH – SPIELSTART GESPERRT";
        if (typeof this.log === "function") this.log("GAST-WIEDERHERSTELLUNG ERFORDERLICH", "text-red-500");
        return false;
      }
      this.charSelectMode = false;
      this.els.charSelectScreen.style.display = "none";
      await this.showLoadingSequence();
      if (guard && (guard.isLocked() || guard.generation() !== guardGeneration) || window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) {
        if (typeof this.log === "function") this.log("SPIELSTART WEGEN GAST-SPEICHERSCHUTZ ABGEBROCHEN", "text-red-500");
        return false;
      }
      this.els.gameScreen.classList.remove("hidden");
      this.els.gameScreen.classList.remove("opacity-0");
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        for (const id7 of ["manual-overlay", "patch-notes-overlay"]) {
          const fenster = document.getElementById(id7);
          if (fenster && fenster.parentElement !== mainContent) {
            mainContent.appendChild(fenster);
          }
        }
      }
      const isNewGame = !saveData;
      Game.init(saveData, null, slotIndex, newName);
      if (!isNewGame && window.Social && typeof window.Social.automatischRegistrieren === "function") {
        window.Social.automatischRegistrieren().catch(() => {
        });
      }
      if (this.isMobile() && isNewGame) this.showMobileControlsHint();
      if (typeof Network !== "undefined") Network.startPresence();
      if (typeof this.startSocialNotice === "function") this.startSocialNotice();
    },
    // Bei einer geschützten Gastwelt darf weder manueller Logout noch ein
    // erzwungener Sitzungsverlust den einzigen Laufzeitstand verwerfen.
    // Das ist Quarantäne, keine automatische Recovery oder Logout-Freigabe.
    quarantineGuestLogout: function() {
      if (!(window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) && !(window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked())) return false;
      const guard = window.CoopInputGuard;
      if (guard && !guard.isLocked() && typeof guard.lockEmergency === "function") {
        try {
          guard.lockEmergency();
        } catch (error) {
          console.error("Gast-Eingabesicherung fehlgeschlagen:", error);
        }
      }
      if (typeof this.log === "function") this.log("GAST-SITZUNG UNTERBROCHEN – FORTSCHRITT NICHT FREIGEGEBEN", "text-red-500");
      return true;
    },
    logout: async function(msg, skipSave = false) {
      if (this.quarantineGuestLogout()) return false;
      const guard = window.CoopSaveGuard, guardGeneration = guard && guard.generation();
      if (window.CoopSession && typeof window.CoopSession.isActive === "function" && window.CoopSession.isActive() && !skipSave) {
        await Promise.race([window.CoopSession.leave().catch(() => {
        }), new Promise((resolve) => setTimeout(resolve, 1500))]);
      }
      if (typeof this.stopFriendsRefresh === "function") this.stopFriendsRefresh();
      if (typeof this.stopSocialNotice === "function") this.stopSocialNotice();
      if (typeof Social !== "undefined" && Social._teamReservation && !skipSave) {
        await Promise.race([Social.truppBeimLogoutFreigeben().catch(() => {
        }), new Promise((resolve) => setTimeout(resolve, 1e3))]);
      }
      if (this.quarantineGuestLogout()) return false;
      if (guard && guard.generation() !== guardGeneration) {
        if (typeof this.log === "function") this.log("ABMELDUNG WEGEN GASTÜBERGANG ABGEBROCHEN", "text-red-500");
        return false;
      }
      if (typeof this._cancelVaultCinematic === "function") this._cancelVaultCinematic();
      if (typeof this._cancelCityCinematic === "function") this._cancelCityCinematic();
      this.loginBusy = false;
      this.selectedSlot = -1;
      this.charSelectMode = false;
      if (Game.state) {
        if (!skipSave) Game.saveGame(true);
        Game.state = null;
      }
      if (typeof Network !== "undefined") {
        await Network.disconnect();
      }
      this.els.gameScreen.classList.add("hidden");
      if (this.els.charSelectScreen) this.els.charSelectScreen.style.display = "none";
      if (this.els.newCharOverlay) this.els.newCharOverlay.classList.add("hidden");
      if (this.els.deleteOverlay) this.els.deleteOverlay.style.display = "none";
      if (this.els.spawnScreen) this.els.spawnScreen.style.display = "none";
      this.els.loginScreen.style.display = "flex";
      this.els.loginScreen.classList.remove("hidden");
      this.els.loginStatus.textContent = msg || "AUSGELOGGT";
      this.els.loginStatus.className = "mt-4 text-yellow-400";
      this.els.inputPass.value = "";
      this.schliesseMenueUndUnterfenster();
      if (typeof Tutorial !== "undefined" && Tutorial.ausblenden) Tutorial.ausblenden();
      const tutFeld = document.getElementById("tutorial-feld");
      if (tutFeld) tutFeld.hidden = true;
      const tutZeiger = document.getElementById("tutorial-zeiger");
      if (tutZeiger) tutZeiger.remove();
    },
    // Startet das Spiel ohne Firebase.
    //
    // Es gibt genau einen Spielstand im localStorage (`pipboy_save`), und
    // Game.init/saveGame kommen ohne Netz aus. Der Offline-Weg ist damit
    // schon vorhanden - er war nur nicht erreichbar, wenn die drei
    // Firebase-Skripte vom CDN nicht kamen. Dann blieb der Login stehen,
    // weil Network.init() `active` auf false setzt und jeder
    // Anmeldeversuch mit "Verbindung unterbrochen" endet.
    startOffline: async function() {
      this.isSystemReady = true;
      let save = null;
      try {
        const roh = localStorage.getItem("pipboy_save");
        if (roh) save = JSON.parse(roh);
      } catch (e) {
        save = null;
      }
      this.selectedSlot = 0;
      this.loginBusy = false;
      try {
        await this.startGame(save, 0, save ? null : "SURVIVOR");
      } catch (e) {
        console.error("Offline-Start fehlgeschlagen:", e);
        this.isSystemReady = true;
        if (this.els.gameScreen) this.els.gameScreen.classList.add("hidden");
        if (this.els.loginScreen) this.els.loginScreen.style.display = "flex";
        showCrashReport("OFFLINE_START_FAILED", {
          msg: e && e.message || String(e),
          stack: e && e.stack || "N/A"
        });
      }
    },
    attemptLogin: async function() {
      if (!this.isSystemReady) {
        this.els.loginStatus.textContent = "SYSTEM INITIALIZING... PLEASE WAIT";
        this.els.loginStatus.className = "mt-4 text-blue-400 animate-pulse";
        return;
      }
      if (this.loginBusy) return;
      this.loginBusy = true;
      const email = this.els.inputEmail.value.trim();
      const pass = this.els.inputPass.value.trim();
      this.els.loginStatus.textContent = "VERBINDE MIT VAULT-TEC...";
      this.els.loginStatus.className = "mt-4 text-yellow-400 animate-pulse";
      try {
        if (typeof Network === "undefined") throw new Error("Netzwerkfehler");
        Network.init();
        let saves = null;
        if (this.isRegistering) {
          if (email.length < 5 || pass.length < 6) throw new Error("Daten unvollständig (PW min 6)");
          const generatedName = email.split("@")[0].toUpperCase();
          saves = await Network.register(email, pass, generatedName);
        } else {
          if (email.length < 5 || pass.length < 1) throw new Error("Bitte E-Mail und Passwort eingeben");
          saves = await Network.login(email, pass);
        }
        if (window.Social && typeof window.Social.registriereGespeicherteCharaktere === "function") {
          window.Social.registriereGespeicherteCharaktere(saves || {}).then((errors) => {
            if (errors.length) console.warn("Nicht alle Charaktere konnten für die Freundesuche registriert werden.", errors);
          }).catch((e) => console.warn("Namensregistrierung:", e));
        }
        this.selectedSlot = -1;
        if (this.renderCharacterSelection) this.renderCharacterSelection(saves || {});
      } catch (e) {
        let msg = e.message;
        if (msg && (msg.includes("INVALID_LOGIN_CREDENTIALS") || msg.includes("INVALID_EMAIL"))) msg = "E-Mail oder Passwort falsch!";
        else if (e.code === "auth/email-already-in-use") msg = "E-Mail wird bereits verwendet!";
        else if (e.code === "auth/invalid-email") msg = "Ungültige E-Mail-Adresse!";
        else if (e.code === "auth/wrong-password") msg = "Falsches Passwort!";
        else if (e.code === "auth/user-not-found") msg = "Benutzer nicht gefunden!";
        this.els.loginStatus.textContent = "FEHLER: " + msg;
        this.els.loginStatus.className = "mt-4 text-red-500 font-bold blink-red";
      } finally {
        this.loginBusy = false;
      }
    },
    handleSaveClick: function() {
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
        const pending = Game.saveGame(true);
        if (pending && typeof pending.then === "function") {
          pending.then((ok) => {
            if (typeof this.log === "function") this.log(ok ? "GAST-SPEICHERUNG BESTÄTIGT" : "GAST-SPEICHERUNG NICHT BESTÄTIGT", ok ? "text-green-400" : "text-red-500");
          });
        } else if (typeof this.log === "function") this.log("SPEICHERSCHUTZ AKTIV", "text-yellow-400");
        return;
      }
      Game.saveGame(true);
      [this.els.btnSave, this.els.btnMenuSave].forEach((btn) => {
        if (!btn) return;
        const originalText = btn.textContent;
        const originalClass = btn.className;
        btn.textContent = "SAVED!";
        btn.className = "header-btn bg-[#39ff14] text-black border-[#39ff14] w-full text-left";
        setTimeout(() => {
          btn.textContent = originalText;
          btn.className = originalClass;
        }, 1e3);
      });
    },
    handleReset: function() {
      if (this.els.navMenu) {
        this.els.navMenu.classList.add("hidden");
        this.els.navMenu.style.display = "none";
      }
      if (this.els.resetOverlay) this.els.resetOverlay.style.display = "flex";
    },
    confirmReset: function() {
      if (typeof Game !== "undefined") Game.hardReset();
    },
    cancelReset: function() {
      if (this.els.resetOverlay) this.els.resetOverlay.style.display = "none";
    },
    selectSpawn: function(mode) {
      this.els.spawnScreen.style.display = "none";
      if (mode === "random") {
        this.startGame(null, this.selectedSlot, null);
      }
    },
    selectSlot: function(index) {
      if (this.selectedSlot === index) {
        this.triggerCharSlot();
        return;
      }
      this.selectedSlot = index;
      if (this.els.charSlotsList && this.els.charSlotsList.children) {
        const slots = this.els.charSlotsList.children;
        for (let i = 0; i < slots.length; i++) {
          slots[i].classList.remove("active-slot");
        }
        if (slots[index]) slots[index].classList.add("active-slot");
      }
      const save = this.currentSaves ? this.currentSaves[index] : null;
      if (this.els.btnCharDeleteAction) {
        if (save) {
          this.els.btnCharDeleteAction.disabled = false;
          this.els.btnCharDeleteAction.classList.remove("opacity-50", "cursor-not-allowed");
        } else {
          this.els.btnCharDeleteAction.disabled = true;
          this.els.btnCharDeleteAction.classList.add("opacity-50", "cursor-not-allowed");
        }
      }
    },
    navigateCharSlot: function(delta) {
      let newIndex = this.selectedSlot + delta;
      if (newIndex < 0) newIndex = 4;
      if (newIndex > 4) newIndex = 0;
      this.selectSlot(newIndex);
    },
    triggerCharSlot: function() {
      if (this.selectedSlot === -1) return;
      const save = this.currentSaves[this.selectedSlot];
      if (save) {
        this.startGame(save, this.selectedSlot);
      } else {
        this.els.newCharOverlay.classList.remove("hidden");
        this.els.inputNewCharName.value = "";
        this.els.inputNewCharName.focus();
      }
    },
    triggerDeleteSlot: function() {
      if (this.selectedSlot === -1) return;
      const save = this.currentSaves[this.selectedSlot];
      if (!save) return;
      this.deleteMode = true;
      this.els.deleteOverlay.style.display = "flex";
      this.els.deleteTargetName.textContent = save.playerName || "UNBEKANNT";
      this.els.deleteInput.value = "";
      this.els.btnDeleteConfirm.disabled = true;
      this.els.btnDeleteConfirm.classList.add("border-red-500", "text-red-500");
      this.els.btnDeleteConfirm.classList.remove("border-green-500", "text-green-500", "animate-pulse");
      this.els.deleteInput.focus();
    },
    closeDeleteOverlay: function() {
      this.deleteMode = false;
      this.els.deleteOverlay.style.display = "none";
      this.els.charSelectScreen.focus();
    },
    showGameOver: function() {
      if (this.els.gameOver) {
        this.els.gameOver.classList.remove("hidden");
      }
      Game.selectedSlot = -1;
      Game.state = null;
      console.log("GameOver: State vernichtet, Slot entkoppelt.");
    }
  };
  window.UI = UI2;
  console.log("UI Core Loaded.");

  // src/ui/ui_coop_combat.js
  (() => {
    let active = null;
    const object6 = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
    const id7 = (x) => typeof x === "string" && /^[a-f0-9]{32}$/.test(x);
    const integer2 = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
    const snapshot = (s, uid, teamId) => {
      if (!object6(s) || !id7(s.id) || s.teamId !== teamId || !integer2(s.revision, 0, Number.MAX_SAFE_INTEGER) || !integer2(s.turn, 0, 1) || !["active", "won", "fled", "down"].includes(s.status) || !object6(s.enemy) || typeof s.enemy.name !== "string" || s.enemy.name.length > 120 || !integer2(s.enemy.hp, 0, 1e6) || !integer2(s.enemy.maxHp, 1, 1e6) || s.enemy.hp > s.enemy.maxHp || !Array.isArray(s.players) || s.players.length !== 2 || s.players.filter((p) => p?.uid === uid).length !== 1 || !s.players.every((p) => object6(p) && typeof p.uid === "string" && integer2(p.hp, 0, 1e5) && integer2(p.maxHp, 1, 1e5) && p.hp <= p.maxHp))
        throw Error("Kampfzustand ungültig.");
      return JSON.parse(JSON.stringify(s));
    };
    Object.assign(UI, {
      openCoopCombatView: function(options) {
        if (active || !options || !id7(options.teamId) || typeof options.uid !== "string" || !options.uid || ["onAction", "onRetry", "isCurrent", "canClose"].some((k) => typeof options[k] !== "function") || !window.CoopWalkActionGuard?.isBlocked() || typeof window.CoopWalkActionGuard.generation !== "function" || options.isCurrent() !== true || !document.body)
          throw Error("Gemeinsame Kampfansicht nicht bereit.");
        let state = snapshot(options.state, options.uid, options.teamId), busy = false, uncertain = false, connected = true, refreshing = false, error = "", closed = false;
        const overlay = document.createElement("section");
        overlay.className = "fixed inset-0 z-[5000] overflow-y-auto bg-black text-green-400 p-4";
        overlay.dataset.coopInteractive = "1";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", "Gemeinsamer Kampf");
        const token = {}, guardGeneration = window.CoopWalkActionGuard.generation();
        active = token;
        const valid2 = () => !closed && active === token && window.CoopWalkActionGuard?.isBlocked() === true && window.CoopWalkActionGuard.generation() === guardGeneration && options.isCurrent() === true;
        const node = (tag, text, cls) => {
          const el = document.createElement(tag);
          if (cls) el.className = cls;
          el.textContent = text;
          return el;
        };
        const button = (parent, text, action, disabled) => {
          const el = node("button", text, "border border-green-500 px-4 py-3 m-1 text-lg disabled:opacity-40");
          el.type = "button";
          el.disabled = disabled;
          el.onclick = action;
          parent.appendChild(el);
          return el;
        };
        const accept = (candidate, minimum) => {
          const next = snapshot(candidate, options.uid, options.teamId);
          if (next.id !== state.id || next.revision < minimum || next.revision === state.revision && JSON.stringify(next) !== JSON.stringify(state)) throw Error("Kampfstand veraltet.");
          state = next;
        };
        async function perform(action, part, retrying = false) {
          if (busy || refreshing || !valid2() || !retrying && !connected || !retrying && uncertain || !retrying && (state.status !== "active" || state.players[state.turn].uid !== options.uid)) return;
          busy = true;
          error = "";
          render();
          const previous = state.revision;
          try {
            const next = retrying ? await options.onRetry() : await options.onAction({ teamId: state.teamId, battleId: state.id, revision: state.revision, action, ...action === "attack" ? { part } : {} });
            if (!valid2()) throw Error("Kampfsitzung geändert.");
            accept(next, previous + 1);
            uncertain = false;
          } catch (e) {
            uncertain = true;
            error = "KAMPFZUG UNGEKLÄRT – WIEDERHERSTELLUNG ERFORDERLICH";
          } finally {
            busy = false;
            if (!closed) render();
          }
        }
        async function resolve() {
          if (busy || refreshing || !uncertain || !valid2() || typeof options.onResolve !== "function") return;
          busy = true;
          error = "";
          render();
          const previous = state.revision;
          try {
            const answer = await options.onResolve();
            if (!valid2() || !object6(answer) || !["cancelled", "committed"].includes(answer.outcome)) throw Error("Kampfauflösung ungültig.");
            accept(answer.state, previous + (answer.outcome === "committed" ? 1 : 0));
            uncertain = false;
          } catch (e) {
            uncertain = true;
            error = "KAMPFZUG UNGEKLÄRT – WIEDERHERSTELLUNG ERFORDERLICH";
          } finally {
            busy = false;
            if (!closed) render();
          }
        }
        function render() {
          overlay.replaceChildren();
          const box = node("div", "", "max-w-2xl mx-auto border-2 border-green-500 p-4 bg-black");
          overlay.appendChild(box);
          box.appendChild(node("h2", "GEMEINSAMER KAMPF", "text-3xl font-bold mb-3"));
          box.appendChild(node("p", `${state.enemy.name} · ${state.enemy.hp}/${state.enemy.maxHp} TP`, "text-xl mb-3"));
          state.players.forEach((p, i) => box.appendChild(node("p", `${p.uid === options.uid ? "DU" : i === 0 ? "GASTGEBER" : "GAST"} · ${p.hp}/${p.maxHp} TP`, "text-lg")));
          const own = state.status === "active" && state.players[state.turn].uid === options.uid;
          box.appendChild(node("p", state.status === "active" ? own ? "DEIN ZUG" : "PARTNER AM ZUG" : state.status === "won" ? "GEGNER BESIEGT" : state.status === "fled" ? "KAMPF VERLASSEN" : "KAMPF UNTERBROCHEN", "mt-4 text-yellow-400 font-bold"));
          if (state.status === "won" && object6(state.reward) && integer2(state.reward.xp, 0, 1e6) && integer2(state.reward.caps, 0, 1e6)) {
            box.appendChild(node("p", `EP: ${state.reward.xp} · KRONKORKEN: ${state.reward.caps}`, "mt-2"));
            const items = state.reward.items?.[options.uid];
            if (Array.isArray(items)) box.appendChild(node("p", `DEINE BEUTE: ${items.map((item) => typeof item === "string" ? item : item?.props?.name || item?.id || "UNBEKANNT").join(", ") || "KEINE"}`, "mt-1"));
            box.appendChild(node("p", "BELOHNUNG NOCH NICHT GUTGESCHRIEBEN", "text-yellow-400"));
          }
          if (!connected) box.appendChild(node("p", "VERBINDUNG UNBESTÄTIGT – AKTIONEN GESPERRT", "text-red-400 mt-3"));
          if (error) box.appendChild(node("p", error, "text-red-400 mt-3"));
          const controls = node("div", "", "mt-4");
          box.appendChild(controls);
          const disabled = !valid2() || busy || refreshing || uncertain || !connected || !own;
          const player = state.players.find((p) => p.uid === options.uid);
          const noAmmo = player.ranged === true && integer2(player.ammo, 0, 1e6) && integer2(player.ammoCost, 1, 1e3) && player.ammo < player.ammoCost;
          const noHeal = integer2(player.stimpacks, 0, 1e5) && player.stimpacks === 0 || player.hp >= player.maxHp;
          ["KOPF", "KÖRPER", "BEINE"].forEach((label, i) => button(controls, label, () => perform("attack", i), disabled || noAmmo));
          button(controls, "HEILEN", () => perform("heal"), disabled || noHeal);
          button(controls, "FLUCHT", () => perform("flee"), disabled);
          if (uncertain) {
            button(controls, "VORGANG ERNEUT PRÜFEN", () => perform(void 0, void 0, true), !valid2() || busy || refreshing);
            if (typeof options.onResolve === "function") button(controls, "VORGANG SICHER KLÄREN", resolve, !valid2() || busy || refreshing);
          }
          button(controls, "SCHLIESSEN", () => {
            if (!busy && !refreshing && !uncertain && valid2() && options.canClose() === true) handle.close();
          }, busy || refreshing || uncertain || !valid2());
        }
        const handle = Object.freeze({
          update(next) {
            if (!valid2() || busy || uncertain) throw Error("Kampfansicht nicht bereit.");
            accept(next, state.revision);
            render();
          },
          setConnection(value) {
            if (!valid2() || typeof value !== "boolean") throw Error("Kampfansicht nicht bereit.");
            connected = value;
            render();
          },
          setRefreshing(value) {
            if (!valid2() || typeof value !== "boolean" || busy) throw Error("Kampfansicht nicht bereit.");
            refreshing = value;
            render();
          },
          close() {
            if (busy || refreshing || uncertain || !valid2() || options.canClose() !== true) throw Error("Kampfabschluss nicht bestätigt.");
            closed = true;
            overlay.remove();
            active = null;
            if (typeof options.onClosed === "function") options.onClosed();
          }
        });
        document.body.appendChild(overlay);
        render();
        return handle;
      }
    });
  })();

  // src/ui/ui_coop_sector.js
  window.CoopSectorTravelUI = Object.freeze({
    open(options) {
      const guard = window.CoopWalkActionGuard, travel = options?.travel;
      if (!guard?.isBlocked() || !travel || ["read", "request", "respond"].some((k) => typeof travel[k] !== "function") || typeof options.getState !== "function" || typeof options.isCurrent !== "function" || typeof options.uid !== "string" || !document.body)
        throw new Error("Sektorwechselanzeige nicht bereit.");
      const generation = guard.generation(), root = document.createElement("section");
      root.className = "coop-sector-lab";
      root.dataset.coopInteractive = "1";
      root.setAttribute("role", "region");
      root.setAttribute("aria-label", "Gemeinsamer Sektorwechsel");
      const title = document.createElement("strong");
      title.textContent = "GEMEINSAMER SEKTORWECHSEL";
      root.appendChild(title);
      const message = document.createElement("p");
      message.setAttribute("role", "status");
      message.setAttribute("aria-live", "polite");
      root.appendChild(message);
      const actions = document.createElement("div");
      root.appendChild(actions);
      document.body.appendChild(root);
      let closed = false, busy = false, record3 = null, epoch = 0, error = "", loaded = false;
      const callbacks = /* @__PURE__ */ new Map(), directions2 = /* @__PURE__ */ new Map();
      const pollMs = options.pollIntervalMs === void 0 ? 1500 : options.pollIntervalMs;
      if (!Number.isInteger(pollMs) || pollMs < 1e3 || pollMs > 1e4) {
        root.remove();
        throw Error("Sektorintervall ungültig.");
      }
      const valid2 = () => !closed && guard.isBlocked() && guard.generation() === generation && options.isCurrent() === true;
      const button = (text, callback) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "action-button text-xs";
        b.textContent = text;
        callbacks.set(b, callback);
        b.addEventListener("click", () => activate(b));
        actions.appendChild(b);
        return b;
      };
      const render = () => {
        callbacks.clear();
        directions2.clear();
        actions.replaceChildren();
        if (!valid2()) {
          message.textContent = "Sektorverbindung nicht verfügbar.";
          return;
        }
        if (error) {
          message.textContent = error;
          return;
        }
        if (!loaded) {
          message.textContent = "Sektoranfrage wird geladen.";
          return;
        }
        const state = options.getState(), p = record3;
        if (!state?.sector || !Number.isInteger(state.sector.x) || !Number.isInteger(state.sector.y)) {
          message.textContent = "Aktueller Sektor fehlt.";
          return;
        }
        if (p?.status === "pending") {
          message.textContent = `Anfrage: Sektor ${p.toX}, ${p.toY}.`;
          if (p.initiator === options.uid) button("Anfrage abbrechen", () => travel.respond(p, "cancelled"));
          else {
            button("Gemeinsam wechseln", () => travel.respond(p, "accepted"));
            button("Ablehnen", () => travel.respond(p, "declined"));
          }
        } else if (p?.status === "accepted") {
          message.textContent = `Sektor ${p.toX}, ${p.toY} bestätigt. Vorbereitung läuft; beide bleiben gesperrt.`;
        } else {
          message.textContent = p?.status === "declined" ? "Anfrage abgelehnt. Beide bleiben im Sektor." : p?.status === "expired" ? "Anfrage abgelaufen. Beide bleiben im Sektor." : "Ziel für gemeinsame Anfrage wählen.";
          for (const [label, dx, dy] of [["Norden", 0, -1], ["Westen", -1, 0], ["Süden", 0, 1], ["Osten", 1, 0]]) {
            const x = state.sector.x + dx, y = state.sector.y + dy;
            if (x >= 0 && x < 10 && y >= 0 && y < 10) directions2.set(`${dx},${dy}`, button(label, () => travel.request(x, y)));
          }
        }
        for (const b of callbacks.keys()) b.disabled = busy;
      };
      const refresh = async () => {
        if (!valid2() || busy) return false;
        busy = true;
        error = "";
        const run = ++epoch;
        render();
        try {
          const value = await travel.read();
          if (!valid2() || run !== epoch) return false;
          record3 = value;
          loaded = true;
          return true;
        } catch (_) {
          if (valid2() && run === epoch) {
            record3 = null;
            error = "Anfrage konnte nicht geladen werden.";
          }
          return false;
        } finally {
          if (run === epoch) {
            busy = false;
            if (valid2()) render();
          }
        }
      };
      const activate = async (b) => {
        if (!valid2() || busy || !callbacks.has(b)) return false;
        const action = callbacks.get(b);
        busy = true;
        error = "";
        epoch++;
        render();
        try {
          await action();
          if (!valid2()) return false;
          busy = false;
          await refresh();
          return true;
        } catch (_) {
          if (valid2()) {
            busy = false;
            error = "Sektorantwort nicht bestätigt. Verbindung prüfen.";
            render();
          }
          return false;
        }
      };
      render();
      const timer = window.setInterval(() => {
        if (valid2()) refresh();
      }, pollMs);
      refresh();
      return Object.freeze({
        refresh,
        requestDirection(dx, dy) {
          if (!valid2() || busy || error || !loaded) return false;
          const b = directions2.get(`${dx},${dy}`);
          if (!b) return false;
          activate(b);
          return true;
        },
        // Wenn die Laufsteuerung alle DOM-Ereignisse abfängt, darf sie
        // ausschließlich diese Buttons direkt bedienen; das Ereignis wird
        // trotzdem blockiert und nicht an andere Spielfunktionen gereicht.
        handleInput(event) {
          if (!valid2() || busy || !event) return false;
          const target = event.target;
          if (!callbacks.has(target)) return false;
          if (event.type === "pointerdown" || event.type === "keydown" && (event.key === "Enter" || event.key === " ")) {
            activate(target);
            return true;
          }
          return false;
        },
        close() {
          closed = true;
          epoch++;
          window.clearInterval(timer);
          callbacks.clear();
          directions2.clear();
          root.remove();
        },
        element: root
      });
    }
  });

  // src/ui/ui_item_symbol.js
  window.UI = window.UI || {};
  window.UI.itemTypEmoji = function(type) {
    switch (type) {
      case "weapon":
        return "🔫";
      case "body":
        return "🛡️";
      case "head":
        return "🪖";
      case "legs":
        return "👖";
      case "feet":
        return "🥾";
      case "arms":
        return "🦾";
      case "back":
        return "🎒";
      case "consumable":
        return "💉";
      case "junk":
        return "⚙️";
      case "component":
        return "🔩";
      case "ammo":
        return "🧨";
      case "blueprint":
        return "📜";
      case "tool":
        return "⛺";
      default:
        return "📦";
    }
  };
  var ITEM_SYMBOL_KLASSEN = {
    klein: "w-6 h-6",
    // 24 px - enge Listen (Lager, Wiki-Zeilen)
    mittel: "w-8 h-8",
    // 32 px - Shop, Crafting, Charakterseite
    gross: "w-12 h-12",
    // 48 px - Inventargitter
    gross2: "w-14 h-14",
    // 56 px - Detaildialog, wo das Bild die Hauptsache ist
    voll: "w-32 h-32"
    // 128 px - Detaildialog gross (Originalgroesse)
  };
  window.UI.itemSymbol = function(id7, type, groesse) {
    const emoji = this.itemTypEmoji(type);
    const klasse = ITEM_SYMBOL_KLASSEN[groesse] || ITEM_SYMBOL_KLASSEN.mittel;
    const pfad = typeof Game !== "undefined" && typeof Game.itemBildPfad === "function" ? Game.itemBildPfad(id7) : null;
    if (!pfad) return `<span class="${klasse} inline-flex items-center justify-center">${emoji}</span>`;
    return `<img src="${pfad}" alt="" class="${klasse} object-contain inline-block align-middle"
                 onerror="this.replaceWith(document.createTextNode(${JSON.stringify(emoji)}))">`;
  };
  window.UI.itemReihe = function(item, def, farbe, groesse) {
    const d = def || Game.items && Game.items[item.id] || {};
    const name = item.props && item.props.name ? item.props.name : d.name || item.id;
    const typ = item.props && item.props.type ? item.props.type : d.type;
    const ton = farbe || "text-green-300";
    const anzahl = item.count > 1 ? `<span class="text-xs opacity-60 font-normal ml-1">(${item.count}x)</span>` : "";
    return `
        <div class="flex items-center gap-2 overflow-hidden">
            ${this.itemSymbol(item.id, typ, groesse || "mittel")}
            <span class="font-bold ${ton} truncate">${name}${anzahl}</span>
        </div>`;
  };

  // src/game/game_core.js
  window.Game = {
    // Globale Konstanten (Auf 50 erhöht für die neuen Flüsse)
    TILE: 30,
    MAP_W: 50,
    MAP_H: 50,
    WORLD_W: 10,
    WORLD_H: 10,
    // Daten-Container (Fallback falls Data-Files fehlen)
    colors: typeof window.GameData !== "undefined" ? window.GameData.colors : {},
    items: typeof window.GameData !== "undefined" ? window.GameData.items : {},
    monsters: typeof window.GameData !== "undefined" ? window.GameData.monsters : {},
    recipes: typeof window.GameData !== "undefined" ? window.GameData.recipes : [],
    perkDefs: typeof window.GameData !== "undefined" ? window.GameData.perks : [],
    questDefs: typeof window.GameData !== "undefined" ? window.GameData.questDefs : [],
    lootPrefixes: {
      "rusty": { name: "Rostige", dmgMult: 0.8, valMult: 0.5, color: "text-gray-500" },
      "hardened": { name: "Gehärtete", dmgMult: 1.2, valMult: 1.3, color: "text-gray-300" },
      "precise": { name: "Präzise", dmgMult: 1.1, valMult: 1.5, bonus: { PER: 1 }, color: "text-blue-300" },
      "radiated": { name: "Verstrahlte", dmgMult: 1, valMult: 1.2, effect: "rads", color: "text-green-300" },
      "legendary": { name: "Legendäre", dmgMult: 1.5, valMult: 3, bonus: { LUC: 2 }, color: "text-yellow-400 font-bold" }
    },
    state: null,
    worldData: {},
    ctx: null,
    loopId: null,
    camera: { x: 0, y: 0 },
    cacheCanvas: null,
    cacheCtx: null,
    saveTimer: null,
    isDirty: false,
    initCache: function() {
      this.cacheCanvas = document.createElement("canvas");
      this.cacheCanvas.width = this.MAP_W * this.TILE;
      this.cacheCanvas.height = this.MAP_H * this.TILE;
      this.cacheCtx = this.cacheCanvas.getContext("2d");
    },
    initCanvas: function() {
      const cvs = document.getElementById("game-canvas");
      if (!cvs) return;
      const viewContainer = document.getElementById("view-container");
      const dpr = window.devicePixelRatio || 1;
      const rect = viewContainer.getBoundingClientRect();
      cvs.width = rect.width * dpr;
      cvs.height = rect.height * dpr;
      cvs.style.width = `${rect.width}px`;
      cvs.style.height = `${rect.height}px`;
      this.ctx = cvs.getContext("2d");
      this.ctx.scale(dpr, dpr);
      this.ctx.imageSmoothingEnabled = false;
      if (this.loopId) cancelAnimationFrame(this.loopId);
      this.drawLoop();
    },
    drawText: function(ctx, text, x, y, size, color, align = "center", shadow = false) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(x, y);
      const scale = 0.25;
      ctx.scale(scale, scale);
      ctx.font = "bold " + size / scale + "px VT323, monospace";
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.imageSmoothingEnabled = true;
      if (shadow) {
        ctx.shadowColor = "black";
        ctx.shadowBlur = 4 / scale;
      }
      ctx.fillText(text, 0, 0);
      ctx.restore();
    },
    drawLoop: function() {
      if (this.state && this.state.view === "map" && !this.state.isGameOver) {
        this.draw();
        this.loopId = requestAnimationFrame(() => this.drawLoop());
      }
    },
    saveGame: function(force = false) {
      this.isDirty = true;
      this.saveGeneration = (this.saveGeneration || 0) + 1;
      if (force) return this.performSave();
      if (this.saveTimer) return;
      this.saveTimer = setTimeout(() => {
        this.performSave();
      }, 2e3);
    },
    performSave: function() {
      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
        this.saveTimer = null;
      }
      if (!this.isDirty || !this.state) return;
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() && !(window.CoopSaveGuard && window.CoopSaveGuard.isLocked())) return;
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
        const bridge = window.CoopGuestSaveBridge;
        if (!bridge || !bridge.isActive()) return;
        const state = this.state, generation = this.saveGeneration, bridgeGeneration = bridge.generation();
        const attempt = this.coopSaveAttempt = (this.coopSaveAttempt || 0) + 1;
        try {
          const snapshot = JSON.stringify(state);
          const operation = bridge.checkpoint();
          return operation.then(() => {
            let current = false;
            try {
              current = this.state === state && this.saveGeneration === generation && this.coopSaveAttempt === attempt && bridge.isActive() && bridge.generation() === bridgeGeneration && JSON.stringify(this.state) === snapshot;
            } catch (_) {
            }
            if (current) this.isDirty = false;
            return current;
          }, (error) => {
            console.error("Gast-Speichern fehlgeschlagen:", error);
            if (typeof UI !== "undefined" && typeof UI.log === "function") UI.log("GAST-SPEICHERN FEHLGESCHLAGEN", "text-red-500");
            return false;
          });
        } catch (error) {
          console.error("Gast-Speichern fehlgeschlagen:", error);
          if (typeof UI !== "undefined" && typeof UI.log === "function") UI.log("GAST-SPEICHERN FEHLGESCHLAGEN", "text-red-500");
          return;
        }
      }
      if (this.state.isGameOver || this.state.saveSlot === -1) {
        return;
      }
      if (typeof Network !== "undefined") {
        Network.save(this.state);
        if (!this.state.isGameOver) Network.updateHighscore(this.state);
      }
      try {
        localStorage.setItem("pipboy_save", JSON.stringify(this.state));
      } catch (e) {
      }
      this.isDirty = false;
    },
    // Wird von Combat.playerAttack (Vampir-Waffen) aufgerufen. Fehlte bisher,
    // wodurch der Effekt still wirkungslos blieb (docs/ANALYSE.md, B8).
    getMaxHp: function() {
      return this.state && this.state.maxHp || 100;
    },
    // Wird beim Permadeath aufgerufen (ui_render_overlays.js). Fehlte bisher;
    // der dortige Ersatzweg löschte Schlüssel, die das Spiel nie geschrieben hat.
    deleteSave: function(slot) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
      const index = slot === void 0 || slot === null ? this.state ? this.state.saveSlot : 0 : slot;
      if (typeof Network !== "undefined" && typeof Network.deleteSlot === "function") {
        Network.deleteSlot(index).catch(() => {
        });
      }
      try {
        localStorage.removeItem("pipboy_save");
      } catch (e) {
      }
      this.isDirty = false;
      this.state = null;
    },
    hardReset: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (typeof Network !== "undefined") Network.deleteSave();
      this.state = null;
      location.reload();
    },
    getPerkLevel: function(perkId) {
      if (!this.state || !this.state.perks) return 0;
      return this.state.perks[perkId] || 0;
    },
    recalcStats: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      let end = this.getStat("END");
      let baseHp = 50 + end * 10 + this.state.lvl * 5;
      const toughnessLvl = this.getPerkLevel("toughness");
      baseHp += toughnessLvl * 10;
      this.state.maxHp = baseHp;
      if (this.state.hp > this.state.maxHp) this.state.hp = this.state.maxHp;
      let luc = this.getStat("LUC");
      let strangerLvl = this.getPerkLevel("mysterious_stranger");
      this.state.critChance = luc * 1 + strangerLvl * 2;
      if (typeof UI !== "undefined" && UI.update) UI.update();
    },
    // Pfad zum Item-Bild oder null. Die Bilder liegen neben der Seite in
    // img/items/ - relativer Pfad, damit GitHub Pages (/PipBoy3000/) und
    // Vercel denselben Code benutzen koennen.
    itemBildPfad: function(id7) {
      if (!id7) return null;
      const liste = window.GameData && window.GameData.itemBilder || [];
      if (!liste.includes(id7)) return null;
      return `img/items/${id7}.png`;
    },
    getUsedSlots: function() {
      if (!this.state || !this.state.inventory) return 0;
      return this.state.inventory.length;
    },
    getStackLimit: function(itemId) {
      if (itemId === "caps") return 99999;
      if (this.items[itemId] && this.items[itemId].type === "ammo") return 100;
      const i = this.items[itemId];
      if (!i) return 1;
      if (i.type === "component" || i.type === "rare" || i.type === "consumable" || i.type === "junk") return 20;
      if (i.type === "ammo") return 100;
      return 1;
    },
    // Nur eindeutige Standard-Einträge zusammenlegen. Fremde Eigenschaften,
    // UIDs und Mods bleiben unverändert; alte übergroße Stapel werden erhalten.
    istEinfacherStapel: function(item) {
      return !!item && typeof item.id === "string" && Number.isSafeInteger(item.count) && item.count > 0 && Object.keys(item).every((k) => ["id", "count", "isNew"].includes(k));
    },
    ordneInventarStapel: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !Array.isArray(this.state.inventory)) return false;
      const inv = this.state.inventory;
      let geaendert = false;
      for (let i = 0; i < inv.length; i++) {
        const ziel = inv[i];
        if (!this.istEinfacherStapel(ziel)) continue;
        const limit2 = this.getStackLimit(ziel.id);
        if (limit2 <= 1 || ziel.count >= limit2) continue;
        for (let j = i + 1; j < inv.length && ziel.count < limit2; j++) {
          const quelle = inv[j];
          if (!this.istEinfacherStapel(quelle) || quelle.id !== ziel.id) continue;
          const menge = Math.min(limit2 - ziel.count, quelle.count);
          ziel.count += menge;
          quelle.count -= menge;
          if (quelle.isNew) ziel.isNew = true;
          geaendert = true;
          if (quelle.count === 0) {
            inv.splice(j, 1);
            j--;
          }
        }
      }
      return geaendert;
    },
    // Zaehlt alle Munitionsarten zusammen. Vorher nur 'ammo' - mit sechs
    // Sorten waere der HUD-Zaehler sonst still falsch (docs/BEFUNDE.md, 4).
    syncAmmo: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      const t = this.state.inventory.reduce((sum, i) => i && this.items[i.id] && this.items[i.id].type === "ammo" ? sum + i.count : sum, 0);
      this.state.ammo = t;
      if (typeof UI !== "undefined" && UI.update) UI.update();
    },
    // Summiert einen Bonus-Schlüssel aus der angelegten Ausrüstung.
    // getStat() taugt dafür nicht: es liefert für jeden Schlüssel, der nicht
    // in state.stats steht, eine Basis von 5 (die SPECIAL-Vorgabe). Für
    // RAD oder RAD_RESIST hieße das, jeder trüge schon Schutz.
    equipBonus: function(key6) {
      if (!this.state || !this.state.equip) return 0;
      let summe = 0;
      ["weapon", "body", "head", "legs", "feet", "arms", "back"].forEach((slot) => {
        const teil = this.state.equip[slot];
        if (!teil) return;
        const katalog = teil.id && this.items[teil.id] ? this.items[teil.id] : null;
        const quelle = teil.bonus || !katalog ? teil : katalog;
        if (quelle.bonus && typeof quelle.bonus[key6] === "number") summe += quelle.bonus[key6];
        if (teil.props && teil.props.bonus && typeof teil.props.bonus[key6] === "number") {
          summe += teil.props.bonus[key6];
        }
      });
      return summe;
    },
    // Rüstungsschutz aus allen Teilen. Der Kampf rechnet damit gegen den
    // erlittenen Schaden (docs/BALANCE_BEFUNDE.md, B1).
    equipDef: function() {
      if (!this.state || !this.state.equip) return 0;
      let summe = 0;
      ["body", "head", "legs", "feet", "arms"].forEach((slot) => {
        const teil = this.state.equip[slot];
        if (!teil) return;
        if (typeof teil.def === "number") summe += teil.def;
        else if (teil.id && this.items[teil.id] && typeof this.items[teil.id].def === "number") {
          summe += this.items[teil.id].def;
        }
      });
      return summe;
    },
    getStat: function(key6) {
      if (!this.state) return 5;
      let v = this.state.stats[key6] || 5;
      ["weapon", "body", "head", "legs", "feet", "arms", "back"].forEach((s) => {
        const i = this.state.equip[s];
        if (!i) return;
        if (i.bonus && i.bonus[key6]) v += i.bonus[key6];
        if (i.props && i.props.bonus && i.props.bonus[key6]) v += i.props.bonus[key6];
      });
      if (typeof this.buffBonus === "function") v += this.buffBonus(key6);
      return v;
    },
    expToNextLevel: function(l) {
      return Math.floor(100 * Math.pow(l, 1.5));
    },
    gainExp: function(amount) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const perkLvl = this.getPerkLevel("swift_learner");
      let finalAmount = amount;
      if (perkLvl > 0) {
        const multi = 1 + perkLvl * 0.05;
        finalAmount = Math.floor(amount * multi);
      }
      this.state.xp += finalAmount;
      if (perkLvl > 0 && finalAmount > amount) {
        UI.log(`+${finalAmount} XP (Bonus!)`, "text-yellow-400");
      } else {
        UI.log(`+${finalAmount} XP`, "text-yellow-400");
      }
      let next = this.expToNextLevel(this.state.lvl);
      if (this.state.xp >= next) {
        this.state.lvl++;
        this.state.xp -= next;
        this.state.statPoints++;
        if (this.state.lvl % 3 === 0) {
          this.state.perkPoints++;
          UI.log("🌟 NEUER PERK PUNKT VERFÜGBAR! 🌟", "text-yellow-400 font-bold animate-pulse text-lg");
        }
        this.recalcStats();
        this.state.hp = this.state.maxHp;
        if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("levelup");
        UI.log(`LEVEL UP! Du bist jetzt Level ${this.state.lvl}`, "text-yellow-400 font-bold animate-pulse");
        this.checkNewQuests();
        this.saveGame(true);
      } else {
        this.saveGame();
      }
    },
    checkNewQuests: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.questDefs || !this.state) return;
      if (!Array.isArray(this.state.activeQuests)) this.state.activeQuests = [];
      if (!Array.isArray(this.state.completedQuests)) this.state.completedQuests = [];
      const neuErledigt = [];
      this.questDefs.forEach((def) => {
        const lvlMet = this.state.lvl >= def.minLvl;
        const preReqMet = !def.preReq || this.state.completedQuests.includes(def.preReq);
        if (lvlMet && preReqMet) {
          const active = this.state.activeQuests.find((q) => q.id === def.id);
          const completed = this.state.completedQuests.includes(def.id);
          if (!active && !completed) {
            const newQuest = { id: def.id, progress: 0, max: def.amount || 0, type: def.type, target: def.target || null };
            if (def.type === "collect" && def.target && Array.isArray(this.state.inventory)) {
              const inInv = this.state.inventory.filter((i) => i.id === def.target).reduce((s, i) => s + (i.count || 0), 0);
              if (inInv > 0) newQuest.progress = Math.min(inInv, newQuest.max || inInv);
            }
            if (def.type === "collect_multi" && def.reqItems) {
              newQuest.max = Object.values(def.reqItems).reduce((a, b) => a + b, 0);
              let currentTotal = 0;
              for (let id7 in def.reqItems) {
                const inInv = this.state.inventory.filter((i) => i.id === id7).reduce((s, i) => s + i.count, 0);
                currentTotal += Math.min(inInv, def.reqItems[id7]);
              }
              newQuest.progress = currentTotal;
            }
            this.state.activeQuests.push(newQuest);
            UI.log(`QUEST: "${def.title}" erhalten!`, "text-cyan-400 font-bold animate-pulse");
            if (this.state.activeQuests.length === 1 && !this.state.trackedQuestId) {
              this.state.trackedQuestId = newQuest.id;
              if (typeof Navigation !== "undefined" && Navigation.zielAusQuest && !Navigation.stand()) {
                const qz = Navigation.zielAusQuest(newQuest.id);
                if (qz) {
                  Navigation.setzen(qz.x, qz.y);
                  Navigation.aktualisiere();
                }
              }
              if (typeof UI !== "undefined" && UI.updateQuestTracker) UI.updateQuestTracker();
            }
            if (newQuest.progress >= newQuest.max && newQuest.max > 0) {
              neuErledigt.push(newQuest);
            }
          }
        }
      });
      for (const q of neuErledigt) {
        const idx = this.state.activeQuests.indexOf(q);
        if (idx !== -1) this.completeQuest(idx);
      }
    },
    updateQuestProgress: function(type, target, value = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !Array.isArray(this.state.activeQuests)) return;
      let updated = false;
      const snapshot = this.state.activeQuests.slice();
      const zuBeenden = [];
      for (const q of snapshot) {
        if (!q || Array.isArray(this.state.completedQuests) && this.state.completedQuests.includes(q.id)) continue;
        const def = this.questDefs.find((d) => d.id === q.id);
        if (!def) continue;
        let match = false;
        if (q.type === type && (q.target === target || q.target === "any")) match = true;
        if (q.id === "q_explore" && type === "visit" && target === "city") match = true;
        if (q.type === "collect_multi" && type === "collect" && def.reqItems && def.reqItems[target]) {
          let currentTotal = 0;
          for (let itemId in def.reqItems) {
            const countInInv = this.state.inventory.filter((item) => item.id === itemId).reduce((sum, item) => sum + item.count, 0);
            currentTotal += Math.min(countInInv, def.reqItems[itemId]);
          }
          q.progress = currentTotal;
          updated = true;
        }
        if (match) {
          q.progress += value;
          updated = true;
        }
        if (q.max > 0 && q.progress >= q.max) zuBeenden.push(q);
      }
      for (const q of zuBeenden) {
        const idx = this.state.activeQuests.indexOf(q);
        if (idx !== -1) this.completeQuest(idx);
      }
      this.checkNewQuests();
      if (updated && typeof UI !== "undefined") {
        UI.update();
        if (UI.updateQuestTracker) UI.updateQuestTracker();
      }
    },
    completeQuest: function(index) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !Array.isArray(this.state.activeQuests)) return;
      const q = this.state.activeQuests[index];
      if (!q) return;
      if (!Array.isArray(this.state.completedQuests)) this.state.completedQuests = [];
      if (this.state.completedQuests.includes(q.id)) {
        this.state.activeQuests.splice(index, 1);
        return;
      }
      if (!this._completingQuestIds) this._completingQuestIds = /* @__PURE__ */ new Set();
      if (this._completingQuestIds.has(q.id)) return;
      this._completingQuestIds.add(q.id);
      try {
        this.state.activeQuests.splice(index, 1);
        this.state.completedQuests.push(q.id);
        const def = this.questDefs.find((d) => d.id === q.id);
        if (def) {
          if (def.reward) {
            if (def.reward.xp) this.gainExp(def.reward.xp);
            if (def.reward.caps) this.state.caps += def.reward.caps;
            if (def.reward.items) def.reward.items.forEach((item) => {
              if (typeof Game.addItem === "function") Game.addItem(item.id, item.c || 1);
            });
          }
          if (typeof UI !== "undefined" && UI.showQuestComplete) UI.showQuestComplete(def);
        }
        if (this.state.trackedQuestId === q.id) {
          this.state.trackedQuestId = null;
          if (typeof Navigation !== "undefined" && Navigation.zielAusQuest && Navigation.stand) {
            const alt = Navigation.zielAusQuest(q.id);
            const akt = Navigation.stand();
            if (alt && akt && akt.x === alt.x && akt.y === alt.y) Navigation.loeschen();
          }
        }
        if (!this.state.trackedQuestId && this.state.activeQuests.length > 0) {
          this.state.trackedQuestId = this.state.activeQuests[0].id;
          if (typeof Navigation !== "undefined" && Navigation.zielAusQuest && !Navigation.stand()) {
            const neu = Navigation.zielAusQuest(this.state.trackedQuestId);
            if (neu) {
              Navigation.setzen(neu.x, neu.y);
              Navigation.aktualisiere();
            }
          }
        }
        this.saveGame(true);
        this.checkNewQuests();
        if (typeof UI !== "undefined" && UI.updateQuestTracker) UI.updateQuestTracker();
      } finally {
        this._completingQuestIds.delete(q.id);
      }
    },
    checkShopRestock: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const now = Date.now();
      if (!this.state.shop) this.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1e3 };
      if (now >= this.state.shop.nextRestock) {
        const stock2 = {};
        stock2["stimpack"] = 2 + Math.floor(Math.random() * 4);
        stock2["radaway"] = 1 + Math.floor(Math.random() * 3);
        stock2["nuka_cola"] = 3 + Math.floor(Math.random() * 5);
        this.state.shop.ammoStock = 30 + Math.floor(Math.random() * 9) * 10;
        this.state.shop.ammoStockByType = {
          ammo: 30 + Math.floor(Math.random() * 9) * 10,
          ammo_10mm: 20 + Math.floor(Math.random() * 8) * 10,
          ammo_308: 10 + Math.floor(Math.random() * 5) * 10,
          ammo_shell: 10 + Math.floor(Math.random() * 4) * 10,
          ammo_micro: 20 + Math.floor(Math.random() * 8) * 10,
          ammo_cell: 10 + Math.floor(Math.random() * 3) * 10
        };
        stock2["camp_kit"] = 1;
        for (const id7 of ["junk_metal", "cloth", "duct_tape", "screws", "gears", "adhesive", "springs", "circuit", "nuclear_mat"]) stock2[id7] = 10;
        this.state.shop.merchantCaps = 500 + Math.floor(Math.random() * 1e3);
        this.state.shop.stock = stock2;
        this.state.shop.nextRestock = now + 36e5;
        if (typeof UI !== "undefined") UI.log("Händler hat neue Ware.", "text-green-500");
      }
      const stock = this.state.shop.stock || (this.state.shop.stock = {});
      for (const id7 of ["camp_kit", "junk_metal", "cloth", "duct_tape", "screws", "gears", "adhesive", "springs", "circuit", "nuclear_mat"]) {
        if (stock[id7] === void 0) stock[id7] = id7 === "camp_kit" ? 1 : 10;
      }
    },
    // Würfelt beim Fund einer Waffe ein Präfix aus. Die Prozente stehen als
    // Tabelle da und nicht als Kette von else-if, damit sie sich prüfen lassen.
    // Diese Funktion hatte bis eben keinen einzigen Aufrufer: Waffen fielen
    // immer ohne Präfix (docs/BEFUNDE.md, 9).
    lootChances: [
      { key: "legendary", bis: 0.02 },
      { key: "radiated", bis: 0.05 },
      { key: "hardened", bis: 0.15 },
      { key: "precise", bis: 0.3 },
      { key: "rusty", bis: 0.6 }
    ],
    rollLootPrefix: function() {
      const roll = Math.random();
      const treffer = this.lootChances.find((c) => roll < c.bis);
      return treffer ? treffer.key : null;
    },
    generateLoot: function(baseId) {
      const itemDef = this.items[baseId];
      if (!itemDef || itemDef.type !== "weapon") return { id: baseId, count: 1 };
      const prefixKey = this.rollLootPrefix();
      if (!prefixKey) return { id: baseId, count: 1 };
      const p = this.lootPrefixes[prefixKey];
      return {
        id: baseId,
        count: 1,
        props: {
          prefix: prefixKey,
          name: `${p.name} ${itemDef.name}`,
          dmgMult: p.dmgMult || 1,
          valMult: p.valMult || 1,
          bonus: p.bonus || null,
          effect: p.effect || null,
          color: p.color
        }
      };
    },
    // Alte Spielstaende tragen in state.equip die *Definition* aus dem Katalog,
    // nicht den Inventareintrag: kein id-Feld, dafuer type, cost, desc, bonus.
    // Seit v14.0.12 zieht der Ausruestungs-Dialog sein Bild aus item.id - bei
    // einem gespeicherten Stand kam dort undefined an und statt des Bildes
    // stand ein Typ-Emoji (Rueckmeldung: "beim Anklicken am Charakter ist kein
    // Bild erkennbar"). Hier wird die ID ueber den Namen nachgetragen.
    //
    // Der Fehler ist der aus v14.0.10 in neuer Form: Game.items ist nach
    // Schluessel organisiert, die Definition traegt kein id. Damals fehlte es
    // an der Aufrufstelle, jetzt in den gespeicherten Daten.
    heileAusruestung: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.equip || !this.items) return 0;
      let repariert = 0;
      for (const slot of Object.keys(this.state.equip)) {
        const teil = this.state.equip[slot];
        if (!teil || teil.id) continue;
        const treffer = Object.keys(this.items).find((k) => this.items[k].name === teil.name);
        if (treffer) {
          teil.id = treffer;
          repariert++;
        }
      }
      return repariert;
    },
    // Einmalige Nachrüstung auch bei vollem Inventar: nichts wird verdrängt.
    nachruestenZelt: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const state = this.state;
      if (!state || state.zeltStarthilfeErhalten) return false;
      if (!Array.isArray(state.inventory)) state.inventory = [];
      const listen = [state.inventory, state.savedCampStorage, state.camp && state.camp.storage];
      const vorhanden = listen.some((liste) => Array.isArray(liste) && liste.some((item) => item && item.id === "camp_kit" && (item.count === void 0 || item.count > 0)));
      if (!vorhanden) state.inventory.push({ id: "camp_kit", count: 1, isNew: true });
      state.zeltStarthilfeErhalten = true;
      return !vorhanden;
    },
    init: function(saveData, spawnTarget = null, slotIndex = 0, newName = null) {
      if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      this.worldData = {};
      this.initCache();
      if (!this._lifecycleListenersBound) {
        this._lifecycleListenersBound = true;
        const flushOnLeave = () => {
          if (this.isDirty) this.saveGame(true);
        };
        window.addEventListener("beforeunload", flushOnLeave);
        window.addEventListener("pagehide", flushOnLeave);
        if (typeof document !== "undefined" && document.addEventListener) {
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "hidden") {
              flushOnLeave();
            } else if (document.visibilityState === "visible") {
              if (typeof Network !== "undefined" && Network.active && Network.sessionId && typeof Network.sendHeartbeat === "function") {
                Network.sendHeartbeat();
              }
            }
          });
        }
      }
      if (this.items && Object.keys(this.items).length === 0) this.items.ammo = { name: "Munition", type: "ammo", cost: 2, icon: "bullet" };
      try {
        let isNewGame = false;
        const defaultPOIs = [{ type: "V", x: 4, y: 4 }, { type: "C", x: 3, y: 3 }];
        if (saveData) {
          this.state = saveData;
          if (this.ordneInventarStapel()) this.isDirty = true;
          if (!this.state.worldSeed) {
            this.state.worldSeed = Date.now();
          }
          if (typeof WorldGen !== "undefined") WorldGen.setSeed(this.state.worldSeed);
          if (!this.state.explored) this.state.explored = {};
          if (!this.state.view) this.state.view = "map";
          if (typeof this.state.rads === "undefined") this.state.rads = 0;
          if (!this.state.activeQuests) this.state.activeQuests = [];
          if (!this.state.completedQuests) this.state.completedQuests = [];
          if (!this.state.quests) this.state.quests = [];
          if (!this.state.knownRecipes) this.state.knownRecipes = [];
          ["craft_ammo", "craft_ammo_10mm", "craft_ammo_308", "craft_ammo_shell", "craft_ammo_micro", "craft_ammo_cell", "craft_stimpack_simple", "rcp_camp", "craft_bp_frame", "craft_bp_leather", "craft_bp_metal", "craft_bp_military", "craft_bp_cargo"].forEach((r) => {
            if (!this.state.knownRecipes.includes(r)) this.state.knownRecipes.push(r);
          });
          if (!this.state.perks) this.state.perks = {};
          if (!this.state.shop) this.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1e3 };
          if (!this.state.equip) this.state.equip = { weapon: null, body: null };
          this.heileAusruestung();
          this.state.saveSlot = slotIndex;
          const zeltMigration = !this.state.zeltStarthilfeErhalten;
          const zeltErhalten = this.nachruestenZelt();
          this.checkNewQuests();
          this.syncAmmo();
          this.recalcStats();
          if (typeof UI !== "undefined") {
            UI.log(">> Spielstand geladen.", "text-cyan-400");
            if (zeltErhalten) UI.log("Vault-Tec Starthilfe: Zelt-Bausatz erhalten!", "text-green-400 font-bold");
          }
          if (zeltMigration) this.saveGame();
        } else {
          isNewGame = true;
          const seed = Date.now();
          if (typeof WorldGen !== "undefined") WorldGen.setSeed(seed);
          let startSector = { x: 4, y: 4 };
          if (typeof WorldGen !== "undefined" && WorldGen.getStartSector) startSector = WorldGen.getStartSector();
          const startWeapon = this.items["fists"] ? { ...this.items["fists"] } : { id: "fists", name: "Fäuste", baseDmg: 2, type: "weapon" };
          const startBody = this.items["vault_suit"] ? { ...this.items["vault_suit"] } : { id: "vault_suit", name: "Vault-Anzug", def: 1, type: "body" };
          this.state = {
            saveSlot: slotIndex,
            worldSeed: seed,
            playerName: newName || "SURVIVOR",
            sector: startSector,
            startSector,
            worldPOIs: defaultPOIs,
            player: { x: 25, y: 25, rot: 0 },
            stats: { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 },
            equip: { weapon: startWeapon, body: startBody },
            inventory: [],
            hp: 100,
            maxHp: 100,
            xp: 0,
            lvl: 1,
            caps: 50,
            ammo: 0,
            statPoints: 0,
            perkPoints: 0,
            perks: {},
            camp: null,
            zeltStarthilfeErhalten: true,
            rads: 0,
            kills: 0,
            view: "map",
            zone: "Ödland",
            inDialog: false,
            isGameOver: false,
            explored: {},
            visitedSectors: [`${startSector.x},${startSector.y}`],
            activeQuests: [],
            completedQuests: [],
            knownRecipes: ["craft_ammo", "craft_ammo_10mm", "craft_ammo_308", "craft_ammo_shell", "craft_ammo_micro", "craft_ammo_cell", "craft_stimpack_simple", "rcp_camp", "craft_bp_frame", "craft_bp_leather", "craft_bp_metal", "craft_bp_military", "craft_bp_cargo"],
            hiddenItems: {},
            shop: { nextRestock: 0, stock: {}, merchantCaps: 1e3 },
            startTime: Date.now()
          };
          this.state.inventory.push({ id: "camp_kit", count: 1, isNew: true });
          this.state.inventory.push({ id: "stimpack", count: 1, isNew: true });
          this.state.inventory.push({ id: "ammo", count: 10, isNew: true });
          this.syncAmmo();
          this.recalcStats();
          this.state.hp = this.state.maxHp;
          this.checkNewQuests();
          if (typeof UI !== "undefined") UI.log(">> Neuer Charakter erstellt.", "text-green-400");
          this.saveGame(true);
        }
        if (isNewGame) {
          if (typeof this.loadSector === "function") this.loadSector(this.state.sector.x, this.state.sector.y);
        } else {
          if (typeof this.loadSector === "function") this.loadSector(this.state.sector.x, this.state.sector.y);
        }
        if (typeof UI !== "undefined") {
          UI.switchView("map").then(() => {
            if (UI.els.gameOver) UI.els.gameOver.classList.add("hidden");
            if (isNewGame) setTimeout(() => UI.showPermadeathWarning(), 500);
            else if (Game.state && Game.state.tutorial === "laeuft") {
              setTimeout(() => {
                if (UI.tutorialVielleicht) UI.tutorialVielleicht();
              }, 700);
            }
            if (!isNewGame && window.CoopSession && typeof window.CoopSession.recoverIfNeeded === "function") {
              setTimeout(() => window.CoopSession.recoverIfNeeded().catch(() => {
              }), 300);
            }
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  // src/game/game_map.js
  Object.assign(Game, {
    reveal: function(px, py) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      if (!this.state.explored) this.state.explored = {};
      if (!this.state.discoveredPOIs) this.state.discoveredPOIs = {};
      const r = 3;
      const sx = this.state.sector.x;
      const sy = this.state.sector.y;
      const sk = `${sx},${sy}`;
      for (let y = py - r; y <= py + r; y++) {
        for (let x = px - r; x <= px + r; x++) {
          if (x >= 0 && x < this.MAP_W && y >= 0 && y < this.MAP_H) {
            const key6 = `${sk}_${x},${y}`;
            const tile = this.state.currentMap[y][x];
            if (!this.state.explored[key6]) {
              this.state.explored[key6] = tile;
            }
            if (["V", "C", "G", "S", "H", "A", "R"].includes(tile)) {
              if (!this.state.discoveredPOIs[sk]) this.state.discoveredPOIs[sk] = [];
              if (!this.state.discoveredPOIs[sk].includes(tile)) {
                this.state.discoveredPOIs[sk].push(tile);
                if (typeof UI !== "undefined" && UI.log) UI.log("Neuen Ort auf Weltkarte verzeichnet!", "text-yellow-400 font-bold");
                this.saveGame();
              }
            }
          }
        }
      }
    },
    move: function(dx, dy) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
      if (!this.state || this.state.isGameOver || this.state.view !== "map" || this.state.inDialog) return;
      const nx = this.state.player.x + dx;
      const ny = this.state.player.y + dy;
      if (nx < 0 || nx >= this.MAP_W || ny < 0 || ny >= this.MAP_H) {
        this.changeSector(nx, ny);
        return;
      }
      const t = this.state.currentMap[ny][nx];
      const pk = `${nx},${ny}`;
      if (this.state.hiddenItems && this.state.hiddenItems[pk]) {
        this.addToInventory(this.state.hiddenItems[pk], 1);
        if (typeof UI !== "undefined") UI.log(`Gefunden!`, "text-yellow-400 font-bold");
        if (typeof UI !== "undefined" && UI.shakeView) UI.shakeView();
        delete this.state.hiddenItems[pk];
      }
      if (!this.state.dungeonLevel && (t === "b" || t === "p")) {
        if (typeof UI !== "undefined" && UI.showWaterSource) UI.showWaterSource(nx, ny, t);
        return;
      }
      if (t === "X") {
        if (this.state.dungeonLevel >= 3) {
          this.openChest(nx, ny);
        } else {
          this.interactWithChest(nx, ny);
        }
        return;
      }
      if (t === "v") {
        this.descendDungeon();
        return;
      }
      if (t === "?") {
        this.testMinigames();
        return;
      }
      if (["M", "W", "#", "U", "t", "o", "Y", "|", "F", "T", "R", "^", "~"].includes(t) && t !== "R" && t !== "+") {
        if (this.state.hiddenItems && this.state.hiddenItems[pk]) {
          this.addToInventory(this.state.hiddenItems[pk], 1);
          delete this.state.hiddenItems[pk];
          return;
        }
        if (typeof UI !== "undefined" && UI.shakeView) UI.shakeView();
        if (["#", "^", "|"].includes(t) && this.spawnParticle) this.spawnParticle(nx, ny, "rubble", 4);
        if (["M", "W"].includes(t) && this.spawnParticle) this.spawnParticle(nx, ny, "blood", 6);
        return;
      }
      if (this.spawnParticle) this.spawnParticle(this.state.player.x, this.state.player.y, "dust", 3);
      this.state.player.x = nx;
      this.state.player.y = ny;
      if (dx === 1) this.state.player.rot = Math.PI / 2;
      if (dx === -1) this.state.player.rot = -Math.PI / 2;
      if (dy === 1) this.state.player.rot = Math.PI;
      if (dy === -1) this.state.player.rot = 0;
      this.reveal(nx, ny);
      if (typeof this.tickRadWolken === "function") this.tickRadWolken();
      if (typeof Network !== "undefined") Network.sendHeartbeat();
      if (t === "V") {
        if (typeof UI !== "undefined" && typeof UI.enterVault === "function") {
          UI.enterVault();
        } else {
          if (typeof UI !== "undefined") UI.log("Vault 101 erreicht", "text-yellow-400");
        }
        return;
      }
      if (t === "C") {
        this.enterCity();
        return;
      }
      if (t === "G") {
        if (typeof this.updateQuestProgress === "function") this.updateQuestProgress("visit", "ghostTown", 1);
        if (typeof UI !== "undefined" && UI.log && !this._ghostLogged) {
          this._ghostLogged = true;
          UI.log("Geisterstadt erreicht... Das Funksignal bricht im Nebel ab.", "text-purple-400 font-bold");
        }
      }
      if (t === "S" || t === "H" || t === "A" || t === "R" || t === "K") {
        this.tryEnterDungeon(t === "S" ? "market" : t === "H" ? "cave" : t === "A" ? "military" : t === "R" ? "raider" : "tower");
        return;
      }
      if (Math.random() < 0.03 && !["=", "+", "V", "C"].includes(t)) {
        this.startCombat();
        return;
      }
      if (typeof UI !== "undefined" && UI.update) UI.update();
    },
    changeSector: function(px, py) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      let sx = this.state.sector.x, sy = this.state.sector.y;
      let newPx = px, newPy = py;
      if (py < 0) {
        sy--;
        newPy = this.MAP_H - 1;
        newPx = this.state.player.x;
      } else if (py >= this.MAP_H) {
        sy++;
        newPy = 0;
        newPx = this.state.player.x;
      }
      if (px < 0) {
        sx--;
        newPx = this.MAP_W - 1;
        newPy = this.state.player.y;
      } else if (px >= this.MAP_W) {
        sx++;
        newPx = 0;
        newPy = this.state.player.y;
      }
      if (sx < 0 || sx >= this.WORLD_W || sy < 0 || sy >= this.WORLD_H) {
        if (typeof UI !== "undefined") UI.log("Ende der Welt.", "text-red-500");
        return;
      }
      this.state.sector = { x: sx, y: sy };
      this.loadSector(sx, sy);
      this.state.player.x = newPx;
      this.state.player.y = newPy;
      this.ensureWalkableSpawn();
      this.reveal(newPx, newPy);
      this.saveGame();
      if (typeof this.updateQuestProgress === "function") this.updateQuestProgress("visit", `${sx},${sy}`, 1);
      if (typeof UI !== "undefined") {
        UI.log(`Sektor: ${sx},${sy}`, "text-blue-400");
        if (typeof UI.update === "function") UI.update();
        else if (typeof Navigation !== "undefined" && Navigation.aktualisiere) Navigation.aktualisiere();
      } else if (typeof Navigation !== "undefined" && Navigation.aktualisiere) {
        Navigation.aktualisiere();
      }
    },
    ensureWalkableSpawn: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.currentMap) return;
      if (this.state.player.x < 0 || this.state.player.x >= this.MAP_W || this.state.player.y < 0 || this.state.player.y >= this.MAP_H) {
        this.state.player.x = 25;
        this.state.player.y = 25;
      }
      const px = this.state.player.x;
      const py = this.state.player.y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const tx = px + dx, ty = py + dy;
        if (tx >= 0 && tx < this.MAP_W && ty >= 0 && ty < this.MAP_H) {
          const t = this.state.currentMap[ty][tx];
          if (["^", "Y", "t", "~", "#"].includes(t)) this.state.currentMap[ty][tx] = ".";
        }
      }
      const ct = this.state.currentMap[py][px];
      if (ct === "~") this.state.currentMap[py][px] = "+";
    },
    loadSector: function(sx_in, sy_in) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const sx = parseInt(sx_in), sy = parseInt(sy_in);
      const key6 = `${sx},${sy}`;
      if (this.state.worldSeed && typeof WorldGen !== "undefined") WorldGen.setSeed(this.state.worldSeed);
      if (!this.worldData[key6]) {
        let biome = "wasteland", map;
        if (typeof WorldGen !== "undefined") {
          biome = WorldGen.getSectorBiome(sx, sy);
          map = WorldGen.createSector(this.MAP_W, this.MAP_H, sx, sy);
        } else map = Array(this.MAP_H).fill().map(() => Array(this.MAP_W).fill("."));
        this.worldData[key6] = { layout: map, biome };
      }
      this.state.currentMap = this.worldData[key6].layout;
      if (typeof WorldGen !== "undefined" && WorldGen.placeWaterSources) WorldGen.placeWaterSources(this.state.currentMap, sx, sy);
      if (!this.state.visitedSectors.includes(key6)) this.state.visitedSectors.push(key6);
      this.state.hiddenItems = {};
      if (Math.random() < 0.3) {
        let hx = Math.floor(Math.random() * this.MAP_W);
        let hy = Math.floor(Math.random() * this.MAP_H);
        if (["t", "#"].includes(this.state.currentMap[hy][hx])) this.state.hiddenItems[`${hx},${hy}`] = "screws";
      }
      let zn = "Ödland";
      const bd = this.worldData[key6].biome;
      if (bd === "forest") zn = "Verstrahlter Wald";
      if (bd === "swamp") zn = "Todes-Sümpfe";
      if (bd === "desert") zn = "Die Glühende See";
      if (bd === "mountain") zn = "Felsengebirge";
      if (bd === "city") zn = "Zerfallene Stadt";
      if (bd === "jungle") zn = "Überwucherter Dschungel";
      this.state.zone = `${zn} (${sx},${sy})`;
      this.ensureWalkableSpawn();
      if (typeof this.baueRadWolken === "function") this.baueRadWolken(bd);
      if (this.renderStaticMap) this.renderStaticMap();
      this.reveal(this.state.player.x, this.state.player.y);
    },
    tryEnterDungeon: function(t) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const k = `${this.state.sector.x},${this.state.sector.y}_${t}`;
      const c = this.state.cooldowns ? this.state.cooldowns[k] : 0;
      if (c && Date.now() < c) {
        if (typeof UI !== "undefined") UI.showDungeonLocked(Math.ceil((c - Date.now()) / 6e4));
        return;
      }
      if (typeof UI !== "undefined") UI.showDungeonWarning(() => this.enterDungeon(t));
    },
    enterDungeon: function(t, l = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (l === 1) {
        this.state.savedPosition = { x: this.state.player.x, y: this.state.player.y };
        this.state.sectorExploredCache = JSON.parse(JSON.stringify(this.state.explored));
      }
      this.state.dungeonLevel = l;
      this.state.dungeonType = t;
      if (typeof WorldGen !== "undefined") {
        WorldGen.setSeed((this.state.sector.x + 1) * (this.state.sector.y + 1) * Date.now() + l);
        const d = WorldGen.generateDungeonLayout(this.MAP_W, this.MAP_H);
        this.state.currentMap = d.map;
        this.state.player.x = d.startX;
        this.state.player.y = d.startY;
        if (l < 3) {
          for (let y = 0; y < this.MAP_H; y++) for (let x = 0; x < this.MAP_W; x++) if (this.state.currentMap[y][x] === "X") this.state.currentMap[y][x] = "v";
        }
      }
      const dungeonNames = { market: "Supermarkt", cave: "Höhle", military: "Militärbunker", raider: "Raider-Lager", tower: "Funkturm" };
      this.state.zone = `${dungeonNames[t] || "Dungeon"} (Ebene ${l})`;
      this.state.explored = {};
      this.reveal(this.state.player.x, this.state.player.y);
      if (this.renderStaticMap) this.renderStaticMap();
      if (typeof UI !== "undefined") UI.update();
    },
    descendDungeon: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.enterDungeon(this.state.dungeonType, this.state.dungeonLevel + 1);
      if (typeof UI !== "undefined") {
        UI.shakeView();
        UI.log("Tiefer...", "text-purple-400");
      }
    },
    openChest: function(x, y) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.state.dungeonLevel >= 3) {
        if (typeof UI !== "undefined") UI.startMinigame("memory", () => this.forceOpenChest(x, y));
        return;
      }
      this.forceOpenChest(x, y);
    },
    forceOpenChest: function(x, y) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.state.currentMap[y][x] = "B";
      if (this.renderStaticMap) this.renderStaticMap();
      const m = this.state.dungeonLevel || 1;
      this.state.caps += 100 * m;
      this.addToInventory("legendary_part", 1);
      if (Math.random() < 0.5) this.addToInventory("stimpack", 1);
      if (typeof this.updateQuestProgress === "function") {
        this.updateQuestProgress("minigame", "chest", 1);
        if (m >= 3) {
          this.updateQuestProgress("dungeon_clear", "any", 1);
          if (this.state.dungeonType) this.updateQuestProgress("dungeon_clear", this.state.dungeonType, 1);
        }
      }
      if (typeof UI !== "undefined") UI.showDungeonVictory(100 * m, m);
      setTimeout(() => this.leaveCity(), 4e3);
    },
    leaveCity: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.state.view = "map";
      this.state.dungeonLevel = 0;
      if (this.state.savedPosition) {
        this.state.player.x = this.state.savedPosition.x;
        this.state.player.y = this.state.savedPosition.y;
        this.state.savedPosition = null;
      }
      if (typeof UI !== "undefined") UI.switchView("map").then(() => {
        if (this.renderStaticMap) this.renderStaticMap();
      });
    },
    enterCity: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.state.savedPosition = { x: this.state.player.x, y: this.state.player.y };
      if (typeof this.updateQuestProgress === "function") this.updateQuestProgress("visit", "city", 1);
      if (typeof UI !== "undefined" && typeof UI.enterCityCinematic === "function") {
        UI.enterCityCinematic(() => {
          this.state.view = "city";
          this.saveGame();
          UI.switchView("city").then(() => {
            if (UI.renderCity) UI.renderCity();
          });
        });
      } else {
        this.state.view = "city";
        this.saveGame();
        if (typeof UI !== "undefined") UI.switchView("city").then(() => {
          if (UI.renderCity) UI.renderCity();
        });
      }
    },
    testMinigames: function() {
      if (UI.els.dialog) {
        UI.els.dialog.style.display = "flex";
        UI.els.dialog.innerHTML = `<div class="bg-black text-white p-4 border border-green-500"><button onclick="UI.startMinigame('hacking')">HACK</button><button onclick="UI.els.dialog.style.display='none'">X</button></div>`;
      }
    },
    // ==========================================
    // NEU: SCALING CHESTS & MINIGAMES LOGIK
    // ==========================================
    interactWithChest: function(x, y) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.state.inDialog) return;
      this.state.inDialog = true;
      const typWurf = Math.random();
      const istTerminal = (this.state.dungeonLevel || 0) >= 2 && typWurf < 0.25;
      const isBomb = !istTerminal && typWurf >= 0.7;
      const diff = Math.max(1, Math.min(10, Math.floor(this.state.lvl / 5) + 1));
      const onSuccess = () => {
        this.state.inDialog = false;
        this.state.currentMap[y][x] = ".";
        if (this.renderStaticMap) this.renderStaticMap();
        const loot = this.generateScaledLoot(this.state.lvl);
        let lootMsg = "Du hast die Truhe geplündert!<br><br><div class='text-left inline-block mt-2'>";
        loot.forEach((item) => {
          this.safeGiveItem(item.id, item.count);
          const itemName = this.items[item.id] ? this.items[item.id].name : item.id.toUpperCase();
          lootMsg += `<span class="text-yellow-400 font-bold font-mono">> + ${item.count}x ${itemName}</span><br>`;
        });
        lootMsg += "</div>";
        if (typeof UI !== "undefined" && UI.showInfoDialog) {
          UI.showInfoDialog("TRUHE GEÖFFNET", lootMsg);
        }
        if (typeof this.updateQuestProgress === "function") this.updateQuestProgress("minigame", "chest", 1);
        this.saveGame();
        if (this.draw) this.draw();
        if (typeof UI !== "undefined" && UI.update) UI.update();
      };
      const onFail = () => {
        this.state.inDialog = false;
        this.state.currentMap[y][x] = ".";
        if (this.renderStaticMap) this.renderStaticMap();
        if (isBomb) {
          const dmg = 15 + this.state.lvl * 3;
          this.state.hp -= dmg;
          if (typeof UI !== "undefined" && UI.showInfoDialog) {
            UI.showInfoDialog("💥 BOOOM! 💥", `Du hast den Zünder ausgelöst! Die Kiste ist explodiert und der Loot vernichtet.<br><br>Du verlierst <span class="text-red-500 font-bold">${dmg} TP</span>.`);
          }
          if (this.state.hp <= 0 && typeof UI !== "undefined" && UI.showGameOver) UI.showGameOver();
        } else if (istTerminal) {
          if (typeof UI !== "undefined" && UI.showInfoDialog) {
            UI.showInfoDialog("ZUGRIFF VERWEIGERT", "Das Terminal hat sich gesperrt. Die Truhe bleibt zu.");
          }
        } else {
          if (typeof UI !== "undefined" && UI.showInfoDialog) {
            UI.showInfoDialog("VERKLEMMT", "Dein Dietrich ist abgebrochen und das Schloss hat sich für immer verklemmt. Die Truhe lässt sich nicht mehr öffnen.");
          }
        }
        this.saveGame();
        if (this.draw) this.draw();
        if (typeof UI !== "undefined" && UI.update) UI.update();
      };
      const typ = istTerminal ? "hacking" : isBomb ? "defusal" : "lockpicking";
      if (typeof UI !== "undefined" && UI.startMinigame && UI.hasMinigame && UI.hasMinigame(typ)) {
        UI.startMinigame(typ, onSuccess, onFail, diff);
      } else if (typeof UI !== "undefined" && UI.startMinigame && !UI.hasMinigame) {
        UI.startMinigame(typ, onSuccess, onFail, diff);
      } else {
        this.state.inDialog = false;
        onSuccess();
      }
    },
    generateScaledLoot: function(playerLevel) {
      const loot = [];
      const capsAmount = Math.floor(Math.random() * 20 * playerLevel) + 15;
      loot.push({ id: "caps", count: capsAmount });
      if (Math.random() > 0.2) {
        const ammoAmount = Math.floor(Math.random() * 5 * playerLevel) + 5;
        loot.push({ id: "ammo", count: ammoAmount });
      }
      if (Math.random() > 0.5) {
        loot.push({ id: "stimpack", count: Math.random() > 0.8 ? 2 : 1 });
      }
      if (this.items) {
        const possibleEquip = Object.values(this.items).filter(
          (item) => (item.type === "weapon" || item.type === "body" || item.type === "head" || item.type === "legs") && (item.lvlReq || 1) <= playerLevel && (item.lvlReq || 1) >= Math.max(1, playerLevel - 5)
        );
        if (possibleEquip.length > 0 && Math.random() > 0.6) {
          const randomEquip = possibleEquip[Math.floor(Math.random() * possibleEquip.length)];
          loot.push({ id: randomEquip.id, count: 1 });
        } else if (Math.random() < 0.2) {
          loot.push({ id: "clipboard", count: 1 });
        } else if (Math.random() > 0.2) {
          loot.push({ id: "junk_metal", count: Math.floor(Math.random() * 4) + 1 });
        }
      }
      return loot;
    },
    safeGiveItem: function(id7, count) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (id7 === "caps") {
        this.state.caps = (this.state.caps || 0) + count;
        return;
      }
      if (typeof this.addToInventory === "function") {
        this.addToInventory(id7, count);
      } else if (typeof this.giveItem === "function") {
        this.giveItem(id7, count);
      } else {
        if (!this.state.inventory) this.state.inventory = [];
        let item = this.state.inventory.find((i) => i.id === id7);
        if (item) item.count += count;
        else this.state.inventory.push({ id: id7, count });
      }
    }
  });

  // src/game/world_air.js
  Object.assign(Game, {
    // Wie viele Wolken je Sektor, nach Biom. Bewusst sparsam: man sieht nur
    // zehn Felder weit, der Sektor ist 50x50. Zu viele Wolken waeren ein
    // Nebelmeer und kein Hindernis.
    RAD_WOLKEN_JE_BIOM: {
      desert: 5,
      // Die Glühende See - die Heimat der Wolken
      swamp: 3,
      // Todes-Sümpfe
      forest: 2,
      // Verstrahlter Wald
      jungle: 2,
      wasteland: 1,
      mountain: 1,
      city: 0
      // in der Stadt gibt es Strassen, keine Wolken
    },
    // RAD pro Feld, das in der Wolke steht. Ein Sektor ist 50 Felder breit;
    // wer eine Wolke durchquert, kommt mit 6-8 Feldern durch - das sind bei
    // einer dichten Wolke grob 20-30 RAD, also ein knappes RadAway.
    RAD_PRO_FELD: 4,
    // Ein Wolkenzug pro Sekunde waere zu schnell (der Spieler laeuft bei
    // jedem Tastendruck ein Feld). Alle 6 Sekunden ein Feld ist sichtbar,
    // aber umgehbar.
    RAD_WOLKE_ZUG_MS: 6e3,
    // --- Lebenszyklus -------------------------------------------------------
    radWolkenZahlFuerBiom: function(biome) {
      const zahl = this.RAD_WOLKEN_JE_BIOM[biome];
      return typeof zahl === "number" ? zahl : 1;
    },
    // Wird beim Betreten eines Sektors gerufen. Vorhandene Wolken des Sektors
    // werden weiterverwendet, damit ein Wechsel hin und zurueck sie nicht neu
    // auswuerfelt.
    baueRadWolken: function(biome) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return [];
      if (!Array.isArray(this.state.radClouds)) this.state.radClouds = [];
      const sektor = this.state.sector || { x: 0, y: 0 };
      const vorhanden = this.state.radClouds.filter((w) => w.sektor.x === sektor.x && w.sektor.y === sektor.y);
      if (vorhanden.length > 0) return vorhanden;
      const anzahl = this.radWolkenZahlFuerBiom(biome);
      for (let i = 0; i < anzahl; i++) {
        this.state.radClouds.push(this._neueRadWolke(sektor));
      }
      return this.state.radClouds.filter((w) => w.sektor.x === sektor.x && w.sektor.y === sektor.y);
    },
    _neueRadWolke: function(sektor) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      let x, y, versuche = 0;
      const px = this.state.player && this.state.player.x || 0;
      const py = this.state.player && this.state.player.y || 0;
      do {
        x = 3 + Math.floor(Math.random() * (this.MAP_W - 6));
        y = 3 + Math.floor(Math.random() * (this.MAP_H - 6));
        versuche++;
      } while (versuche < 40 && Math.abs(x - px) + Math.abs(y - py) < 8);
      return {
        sektor: { x: sektor.x, y: sektor.y },
        x,
        y,
        radius: 2,
        // Felder um das Zentrum
        dichte: 1,
        // 1 = volle Dichte, sinkt beim Aufloesen
        zug: Date.now()
        // Zeitpunkt des letzten Zugs
      };
    },
    // Alle Wolken des aktuellen Sektors.
    radWolkenImSektor: function() {
      if (!this.state || !Array.isArray(this.state.radClouds)) return [];
      const sektor = this.state.sector || { x: 0, y: 0 };
      return this.state.radClouds.filter((w) => w.sektor.x === sektor.x && w.sektor.y === sektor.y);
    },
    // Steht der Spieler in einer Wolke? Gibt die Wolke zurueck oder null.
    // Der Radius wird euklidisch gemessen, damit die Wolke rund wirkt und
    // nicht wie ein Kreuz.
    radWolkeAufFeld: function(fx, fy) {
      for (const w of this.radWolkenImSektor()) {
        const dx = w.x - fx, dy = w.y - fy;
        if (Math.sqrt(dx * dx + dy * dy) <= w.radius) return w;
      }
      return null;
    },
    // --- Bewegung -----------------------------------------------------------
    // Wird bei jedem Spielerzug gerufen (aus Game.move heraus, nicht aus dem
    // Renderer): die Wolken wandern, wenn ihr Zug faellig ist.
    bewegeRadWolken: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !Array.isArray(this.state.radClouds)) return;
      const jetzt = Date.now();
      const sektor = this.state.sector || { x: 0, y: 0 };
      for (const w of this.state.radClouds) {
        if (w.sektor.x !== sektor.x || w.sektor.y !== sektor.y) continue;
        if (jetzt - (w.zug || 0) < this.RAD_WOLKE_ZUG_MS) continue;
        const richtungen = [[1, 0], [1, 0], [1, 1], [1, -1], [0, 1], [0, -1]];
        const [dx, dy] = richtungen[Math.floor(Math.random() * richtungen.length)];
        let nx = w.x + dx, ny = w.y + dy;
        if (nx < 2 || nx > this.MAP_W - 3) nx = w.x - dx;
        if (ny < 2 || ny > this.MAP_H - 3) ny = w.y - dy;
        const feld = this.state.currentMap && this.state.currentMap[ny] ? this.state.currentMap[ny][nx] : ".";
        if (["#", "^", "Y"].includes(feld)) {
          w.zug = jetzt;
          continue;
        }
        w.x = nx;
        w.y = ny;
        w.zug = jetzt;
      }
    },
    // --- Wirkung ------------------------------------------------------------
    // Ein Zug des Spielers ist zu Ende: Wolken ziehen, Strahlung pruefen.
    // Wird aus Game.move gerufen (dort, wo sich der Spieler wirklich bewegt).
    tickRadWolken: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      this.bewegeRadWolken();
      const w = this.radWolkeAufFeld(this.state.player.x, this.state.player.y);
      if (w) {
        this.addRadiation(this.RAD_PRO_FELD);
        if (typeof UI !== "undefined" && UI.log && !this._radWolkenMeldung) {
          UI.log("Du stehst in einer Strahlungswolke!", "text-green-400 font-bold");
          this._radWolkenMeldung = true;
        }
      } else {
        this._radWolkenMeldung = false;
      }
    },
    // Strahlungswert eines Feldes - fuer Vorschau und Tests.
    radWolkenWertAufFeld: function(fx, fy) {
      const w = this.radWolkeAufFeld(fx, fy);
      if (!w) return 0;
      return Math.ceil(this.RAD_PRO_FELD * (w.dichte || 1));
    }
  });

  // src/game/game_render.js
  Object.assign(Game, {
    particles: [],
    weatherParticles: [],
    initCache: function() {
      this.cacheCanvas = document.createElement("canvas");
      this.cacheCanvas.width = this.MAP_W * this.TILE;
      this.cacheCanvas.height = this.MAP_H * this.TILE;
      this.cacheCtx = this.cacheCanvas.getContext("2d");
    },
    pseudoRand: function(x, y) {
      return Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
    },
    spawnParticle: function(x, y, type, count = 5) {
      if (typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("particles")) return;
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: px + (Math.random() * 10 - 5),
          y: py + (Math.random() * 10 - 5),
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 1,
          type,
          color: type === "blood" ? "#d32f2f" : type === "dust" ? "#a1887f" : "#fff",
          size: Math.random() * 3 + 1,
          decay: 0.05
        });
      }
    },
    updateParticles: function() {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        let p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
    },
    drawParticles: function(ctx) {
      for (let p of this.particles) {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    },
    renderStaticMap: function() {
      if (!this.cacheCtx) this.initCache();
      const ctx = this.cacheCtx;
      const map = this.state.currentMap;
      ctx.fillStyle = "#0d0d0d";
      ctx.fillRect(0, 0, this.cacheCanvas.width, this.cacheCanvas.height);
      if (!map) return;
      for (let y = 0; y < this.MAP_H; y++) {
        for (let x = 0; x < this.MAP_W; x++) {
          const t = map[y][x];
          this.drawFloorDetail(ctx, x, y, t);
          if (t === "#") this.drawConnectedWall(ctx, x, y, map);
          else if (t === "^") this.drawMountain(ctx, x, y);
          else if (t === "Y") this.drawHighMountain(ctx, x, y);
          else if (t === "=") this.drawRoad(ctx, x, y);
          else if (t === "+") this.drawBridge(ctx, x, y);
          else if (t === "b" || t === "p") this.drawWaterSource(ctx, x, y, t);
          else if (t === "~") {
            ctx.fillStyle = "#0d47a1";
            ctx.fillRect(x * this.TILE, y * this.TILE, this.TILE, this.TILE);
          }
        }
      }
    },
    drawFloorDetail: function(ctx, x, y, type) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      const rand = this.pseudoRand(x, y);
      let color = "#1a1a1a";
      if (type === '"') color = "#1b331b";
      if (type === "_") color = "#3b3626";
      if (type === ";") color = "#241f1a";
      if (type === ",") color = "#26211d";
      if (type === "t") color = "#1b331b";
      if (type === "^" || type === "Y") color = "#222";
      if (type === "~") return;
      ctx.fillStyle = color;
      ctx.fillRect(px, py, ts, ts);
      if (type === '"' && rand > 0.6) {
        ctx.fillStyle = "#2e4e2e";
        ctx.fillRect(px + rand * ts, py + (1 - rand) * ts, 2, 2);
      }
      if (type === "_" && rand > 0.8) {
        ctx.fillStyle = "#5e5a4a";
        ctx.fillRect(px + rand * ts, py + (1 - rand) * ts, 2, 2);
      }
      if (type === ",") {
        ctx.fillStyle = "#666";
        if (rand > 0.5) {
          ctx.fillRect(px + ts * 0.2, py + ts * 0.3, ts * 0.4, ts * 0.3);
          ctx.fillStyle = "#888";
          ctx.fillRect(px + ts * 0.25, py + ts * 0.35, ts * 0.1, ts * 0.1);
        } else {
          ctx.fillRect(px + ts * 0.1, py + ts * 0.1, ts * 0.2, ts * 0.2);
          ctx.fillRect(px + ts * 0.6, py + ts * 0.6, ts * 0.25, ts * 0.25);
        }
      }
      if (type === "." && rand > 0.8) {
        ctx.fillStyle = "#333";
        ctx.fillRect(px + rand * ts, py + (1 - rand) * ts, 2, 2);
      }
    },
    drawWaterSource: function(ctx, x, y, type) {
      const ts = this.TILE, px = x * ts, py = y * ts;
      ctx.save();
      if (type === "b") {
        ctx.fillStyle = "#657c6b";
        ctx.fillRect(px + ts * 0.16, py + ts * 0.38, ts * 0.68, ts * 0.42);
        ctx.strokeStyle = "#b6d2a1";
        ctx.lineWidth = 2;
        ctx.strokeRect(px + ts * 0.16, py + ts * 0.38, ts * 0.68, ts * 0.42);
        ctx.fillStyle = "#63c79d";
        ctx.fillRect(px + ts * 0.25, py + ts * 0.46, ts * 0.5, ts * 0.15);
        ctx.fillStyle = "#bdd9b0";
        ctx.fillRect(px + ts * 0.22, py + ts * 0.08, ts * 0.09, ts * 0.34);
        ctx.fillRect(px + ts * 0.69, py + ts * 0.08, ts * 0.09, ts * 0.34);
        ctx.fillRect(px + ts * 0.22, py + ts * 0.08, ts * 0.56, ts * 0.08);
      } else {
        ctx.fillStyle = "#306d59";
        ctx.beginPath();
        ctx.ellipse(px + ts * 0.5, py + ts * 0.6, ts * 0.4, ts * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#85d7a7";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#c1f4cd";
        ctx.fillRect(px + ts * 0.35, py + ts * 0.53, ts * 0.25, ts * 0.05);
      }
      ctx.restore();
    },
    drawRoad: function(ctx, x, y) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      ctx.fillStyle = "#444";
      ctx.fillRect(px, py, ts, ts);
      if (this.pseudoRand(x, y) > 0.5) {
        ctx.fillStyle = "#222";
        ctx.fillRect(px + 4, py + 4, ts - 8, ts - 8);
      }
    },
    drawBridge: function(ctx, x, y) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      ctx.fillStyle = "#0d47a1";
      ctx.fillRect(px, py, ts, ts);
      ctx.fillStyle = "#5d4037";
      ctx.fillRect(px + 4, py, ts - 8, ts);
      ctx.fillStyle = "#3e2723";
      for (let i = 0; i < ts; i += 5) ctx.fillRect(px + 4, py + i, ts - 8, 1);
      ctx.fillStyle = "#8d6e63";
      ctx.fillRect(px + 2, py, 2, ts);
      ctx.fillRect(px + ts - 4, py, 2, ts);
    },
    drawConnectedWall: function(ctx, x, y, map) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      const rand = this.pseudoRand(x, y);
      const n = y > 0 && map[y - 1][x] === "#";
      const shade = Math.floor(70 + rand * 30);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(px, py, ts, ts);
      ctx.fillStyle = "#333";
      ctx.fillRect(px, py + ts - 8, ts, 8);
      ctx.fillStyle = "#666";
      if (!n) ctx.fillRect(px, py, ts, 4);
      if (rand > 0.4) {
        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.moveTo(px + ts * rand, py + ts * 0.2);
        ctx.lineTo(px + ts * rand + 3, py + ts * 0.6);
        ctx.stroke();
      }
    },
    drawHighMountain: function(ctx, x, y) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      ctx.fillStyle = "#2c2c2c";
      ctx.beginPath();
      ctx.moveTo(px, py + ts);
      ctx.lineTo(px + ts / 2, py - ts * 0.2);
      ctx.lineTo(px + ts, py + ts);
      ctx.fill();
      ctx.fillStyle = "#444";
      ctx.beginPath();
      ctx.moveTo(px + ts * 0.2, py + ts);
      ctx.lineTo(px + ts / 2, py - ts * 0.2);
      ctx.lineTo(px + ts / 2, py + ts);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(px + ts * 0.4, py + ts * 0.2);
      ctx.lineTo(px + ts / 2, py - ts * 0.2);
      ctx.lineTo(px + ts * 0.6, py + ts * 0.2);
      ctx.lineTo(px + ts / 2, py + ts * 0.3);
      ctx.fill();
    },
    drawMountain: function(ctx, x, y) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      const rand = this.pseudoRand(x, y);
      ctx.fillStyle = "#333";
      ctx.beginPath();
      ctx.moveTo(px, py + ts);
      ctx.lineTo(px + ts / 2, py + ts * 0.1);
      ctx.lineTo(px + ts, py + ts);
      ctx.fill();
      ctx.fillStyle = "#444";
      ctx.beginPath();
      ctx.moveTo(px + ts * 0.3, py + ts);
      ctx.lineTo(px + ts * 0.5, py + ts * 0.4);
      ctx.lineTo(px + ts * 0.7, py + ts);
      ctx.fill();
      ctx.fillStyle = rand > 0.7 ? "#666" : "#555";
      ctx.beginPath();
      ctx.moveTo(px + ts / 2, py + ts * 0.1);
      ctx.lineTo(px + ts * 0.35, py + ts * 0.4);
      ctx.lineTo(px + ts * 0.65, py + ts * 0.4);
      ctx.fill();
    },
    drawTree: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      const rand = this.pseudoRand(x, y);
      const sway = Math.sin(time / 1e3 + x) * 2;
      ctx.fillStyle = "rgba(0,0,0,0.4)";
      ctx.beginPath();
      ctx.ellipse(px + ts / 2, py + ts - 5, ts / 3, ts / 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#5d4037";
      ctx.fillRect(px + ts / 2 - 3, py + ts / 2, 6, ts / 2);
      const green = rand > 0.5 ? "#388e3c" : "#2e7d32";
      ctx.fillStyle = green;
      ctx.beginPath();
      ctx.arc(px + ts / 2 + sway, py + ts / 2, ts / 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rand > 0.5 ? "#66bb6a" : "#4caf50";
      ctx.beginPath();
      ctx.arc(px + ts / 2 + sway * 1.5, py + ts / 3, ts / 3, 0, Math.PI * 2);
      ctx.fill();
    },
    drawWater: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      ctx.fillStyle = "#0d47a1";
      ctx.fillRect(px, py, ts, ts);
      ctx.strokeStyle = "rgba(100, 220, 255, 0.4)";
      ctx.lineWidth = 1;
      const offset = (time / 100 + x * 10) % ts;
      ctx.beginPath();
      ctx.moveTo(px, py + offset);
      ctx.lineTo(px + ts / 2, py + offset + 2);
      ctx.lineTo(px + ts, py + offset);
      ctx.stroke();
    },
    drawGrass: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts;
      const py = y * ts;
      const rand = this.pseudoRand(x, y);
      if (rand < 0.6) return;
      const sway = Math.sin(time / 500 + x * y) * 3;
      ctx.strokeStyle = rand > 0.8 ? "#7cb342" : "#558b2f";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px + 10, py + ts);
      ctx.lineTo(px + 10 + sway, py + ts - 8);
      ctx.stroke();
    },
    drawCity: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#1a1a1a";
      ctx.beginPath();
      ctx.ellipse(0, 0, ts * 2.5, ts * 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2d2d2d";
      ctx.fillRect(-ts * 1.8, -ts * 1.5, ts * 0.8, ts * 2);
      ctx.fillStyle = "#444";
      ctx.fillRect(-ts * 1.9, -ts * 1.5, ts * 1, ts * 0.3);
      ctx.fillStyle = "#ffeb3b";
      ctx.fillRect(-ts * 1.5, -ts * 1.2, ts * 0.2, ts * 0.2);
      ctx.fillStyle = "#5d4037";
      ctx.fillRect(ts * 0.8, -ts * 0.8, ts * 1.5, ts * 1.2);
      ctx.fillStyle = "#3e2723";
      ctx.fillRect(ts * 0.7, -ts * 0.9, ts * 1.7, ts * 0.3);
      ctx.fillStyle = "#000";
      ctx.fillRect(ts * 1.2, -ts * 0.2, ts * 0.4, ts * 0.6);
      const glow = Math.sin(time / 200) * 0.3 + 0.5;
      ctx.fillStyle = "#1b5e20";
      ctx.fillRect(ts * 1.5, ts * 0.5, ts * 0.4, ts * 0.6);
      ctx.fillStyle = `rgba(57, 255, 20, ${glow})`;
      ctx.beginPath();
      ctx.arc(ts * 1.7, ts * 0.5, ts * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3e2723";
      ctx.fillRect(-ts * 0.8, -ts * 1.2, ts * 0.4, ts * 1.5);
      ctx.fillRect(ts * 0.4, -ts * 1.2, ts * 0.4, ts * 1.5);
      ctx.fillStyle = "#2d1a11";
      ctx.fillRect(-ts * 1, -ts * 1, ts * 2, ts * 0.5);
      const flicker = Math.sin(time / 150) * 0.2 + 0.8;
      ctx.fillStyle = `rgba(0, 255, 255, ${flicker})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#0ff";
      ctx.font = `bold ${ts * 0.25}px VT323, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("RUSTY SPRINGS", 0, -ts * 0.75);
      ctx.shadowBlur = 0;
      ctx.restore();
    },
    drawGhostTown: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#3e3a35";
      ctx.beginPath();
      ctx.ellipse(0, 0, ts * 2.8, ts * 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(-ts * 1.8, -ts * 1.2);
      ctx.strokeStyle = "#2a1e18";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, 25);
      ctx.lineTo(0, -25);
      ctx.lineTo(10, 25);
      ctx.stroke();
      ctx.translate(0, -25);
      ctx.rotate(time / 1e3);
      ctx.fillStyle = "#1a120e";
      ctx.fillRect(-2, -20, 4, 40);
      ctx.fillRect(-20, -2, 40, 4);
      ctx.restore();
      ctx.save();
      ctx.translate(ts * 1.5, -ts * 0.8);
      ctx.fillStyle = "#2d1f18";
      ctx.fillRect(-ts * 0.8, -ts * 0.8, ts * 1.6, ts * 1.2);
      ctx.fillStyle = "#150d09";
      ctx.beginPath();
      ctx.moveTo(-ts, -ts * 0.8);
      ctx.lineTo(-ts * 0.2, -ts * 1.5);
      ctx.lineTo(ts * 0.8, -ts * 0.6);
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.fillRect(-ts * 0.4, -ts * 0.2, ts * 0.4, ts * 0.6);
      ctx.restore();
      ctx.fillStyle = "#2a1e18";
      ctx.fillRect(ts * 1.2, ts * 0.8, 3, 12);
      ctx.fillRect(ts * 1, ts * 1, 7, 3);
      ctx.fillRect(ts * 1.8, ts * 1.2, 3, 10);
      ctx.fillRect(ts * 1.6, ts * 1.4, 7, 3);
      ctx.fillStyle = "#2a1e18";
      ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 1.2);
      ctx.fillStyle = "#1a120e";
      ctx.beginPath();
      ctx.moveTo(-ts * 1.1, -ts * 0.8);
      ctx.lineTo(0, -ts * 1.4);
      ctx.lineTo(ts * 1.1, -ts * 0.8);
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.fillRect(-ts * 0.6, -ts * 0.2, ts * 0.3, ts * 0.4);
      ctx.fillRect(ts * 0.3, -ts * 0.2, ts * 0.3, ts * 0.4);
      ctx.fillRect(-ts * 0.25, ts * 0.1, ts * 0.5, ts * 0.3);
      ctx.save();
      ctx.translate(0, -ts * 0.6);
      ctx.rotate(0.15);
      ctx.fillStyle = "#111";
      ctx.fillRect(-ts * 0.7, -ts * 0.2, ts * 1.4, ts * 0.4);
      ctx.fillStyle = "#555";
      ctx.font = `bold ${ts * 0.25}px VT323, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("HOPELESS", 0, 0);
      ctx.restore();
      const tX = time / 20 % (ts * 8) - ts * 4;
      const bounce = Math.abs(Math.sin(time / 150)) * 10;
      ctx.save();
      ctx.translate(tX, ts * 0.8 - bounce);
      ctx.rotate(time / 80);
      ctx.strokeStyle = "#8b7355";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.ellipse(0, 0, ts * 0.25, ts * 0.18, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    },
    drawVault: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(0, 0, ts * 0.95, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      for (let i = 0; i < 12; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "#eab308" : "#000";
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.85, i * Math.PI / 6, (i + 1) * Math.PI / 6);
        ctx.stroke();
      }
      const rot = Math.sin(time / 2e3) * 0.5;
      ctx.rotate(rot);
      ctx.fillStyle = "#4a5568";
      ctx.beginPath();
      ctx.arc(0, 0, ts * 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4a5568";
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI / 4);
        ctx.fillRect(-ts * 0.15, -ts * 0.85, ts * 0.3, ts * 0.2);
        ctx.restore();
      }
      ctx.fillStyle = "#2d3748";
      ctx.beginPath();
      ctx.arc(0, 0, ts * 0.5, 0, Math.PI * 2);
      ctx.fill();
      const pulse = (Math.sin(time / 300) + 1) / 2;
      ctx.shadowBlur = 10 + pulse * 15;
      ctx.shadowColor = "#eab308";
      ctx.fillStyle = "#facc15";
      ctx.font = `bold ${ts * 0.35}px VT323, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("101", 0, 0);
      ctx.restore();
    },
    drawMarket: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#3b3b3b";
      ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 1.4);
      ctx.fillStyle = "#222";
      ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 0.2);
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(-ts * 0.7, -ts * 0.2, ts * 0.5, ts * 0.6);
      ctx.fillRect(ts * 0.2, -ts * 0.2, ts * 0.5, ts * 0.6);
      ctx.fillStyle = "#111";
      ctx.fillRect(-ts * 0.8, -ts * 0.6, ts * 1.6, ts * 0.3);
      const flicker = Math.sin(time / 120) > 0 ? "#10b981" : "#064e3b";
      ctx.fillStyle = flicker;
      ctx.font = `bold ${ts * 0.2}px VT323, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SUPER DUPER", 0, -ts * 0.45);
      ctx.restore();
    },
    drawCave: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#4a4a4a";
      ctx.beginPath();
      ctx.arc(0, ts * 0.4, ts, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#333";
      ctx.beginPath();
      ctx.arc(ts * 0.2, ts * 0.4, ts * 0.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(0, ts * 0.4, ts * 0.4, Math.PI, 0);
      ctx.fill();
      const glow = Math.sin(time / 300) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(0, 255, 255, ${glow})`;
      ctx.beginPath();
      ctx.arc(-ts * 0.6, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ts * 0.5, ts * 0.2, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    drawMilitary: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#4b5320";
      ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 1.4);
      ctx.fillStyle = "#333";
      ctx.fillRect(-ts * 0.9, -ts * 0.8, ts * 1.8, ts * 0.3);
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(-ts * 0.3, -ts * 0.1, ts * 0.6, ts * 0.7);
      ctx.fillStyle = "#555";
      ctx.fillRect(-ts * 0.25, 0, ts * 0.2, ts * 0.6);
      ctx.fillRect(ts * 0.05, 0, ts * 0.2, ts * 0.6);
      ctx.save();
      ctx.translate(0, -ts * 0.9);
      ctx.rotate(time / 200);
      ctx.fillStyle = "rgba(255, 0, 0, 0.6)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, ts, 0, Math.PI / 4);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, ts, Math.PI, Math.PI + Math.PI / 4);
      ctx.fill();
      ctx.fillStyle = "#f00";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    },
    drawRaider: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = "#3e2723";
      ctx.fillRect(-ts * 0.8, -ts * 0.6, ts * 1.6, ts);
      ctx.fillStyle = "#5d4037";
      ctx.beginPath();
      ctx.moveTo(-ts * 0.8, -ts * 0.6);
      ctx.lineTo(-ts * 0.5, -ts);
      ctx.lineTo(-ts * 0.2, -ts * 0.6);
      ctx.fill();
      ctx.strokeStyle = "#4e342e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-ts * 0.9, ts * 0.4);
      ctx.lineTo(-ts * 1.2, -ts * 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ts * 0.9, ts * 0.4);
      ctx.lineTo(ts * 1.2, -ts * 0.2);
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(0, -ts * 0.2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.fillRect(ts * 0.4, 0, ts * 0.3, ts * 0.4);
      const fireColors = ["#ef4444", "#f59e0b", "#eab308"];
      ctx.fillStyle = fireColors[Math.floor(time / 100 % 3)];
      ctx.beginPath();
      ctx.arc(ts * 0.55, -2 + Math.sin(time / 50) * 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    checkLineOfSight: function(x0, y0, x1, y1) {
      let dx = Math.abs(x1 - x0);
      let dy = Math.abs(y1 - y0);
      let sx = x0 < x1 ? 1 : -1;
      let sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      let dist = 0;
      while (true) {
        if (x0 === x1 && y0 === y1) return true;
        if (dist > 0) {
          if (x0 >= 0 && x0 < this.MAP_W && y0 >= 0 && y0 < this.MAP_H) {
            const t = this.state.currentMap[y0][x0];
            if (["#", "^", "Y", "t"].includes(t)) return false;
          }
        }
        let e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e2 < dx) {
          err += dx;
          y0 += sy;
        }
        dist++;
      }
    },
    // RAD-Wolken zeichnen (world_air.js haelt die Daten). Bewusst hier und
    // nicht in world_air: die Datei bleibt frei von Canvas-Code, damit die
    // Regeln testbar sind.
    drawRadClouds: function(ctx, time) {
      if (typeof this.radWolkenImSektor !== "function") return;
      const wolken = this.radWolkenImSektor();
      if (!wolken.length) return;
      for (const w of wolken) {
        const cx = (w.x + 0.5) * this.TILE;
        const cy = (w.y + 0.5) * this.TILE;
        const r = (w.radius + 0.5) * this.TILE;
        const puls = 1 + Math.sin(time / 700 + w.x) * 0.06;
        const dichte = w.dichte === void 0 ? 1 : w.dichte;
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * puls);
        grad.addColorStop(0, `rgba(120, 255, 80, ${0.3 * dichte})`);
        grad.addColorStop(0.55, `rgba(80, 200, 60, ${0.18 * dichte})`);
        grad.addColorStop(1, "rgba(40, 120, 30, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r * puls, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 3; i++) {
          const phase = time / 1100 + i * 2.1 + w.x * 0.7;
          const dx = Math.cos(phase) * r * 0.45;
          const dy = Math.sin(phase * 1.3) * r * 0.35;
          ctx.fillStyle = `rgba(150, 255, 110, ${0.1 * dichte})`;
          ctx.beginPath();
          ctx.arc(cx + dx, cy + dy, r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    draw: function() {
      if (!this.ctx || !this.cacheCanvas) return;
      if (!this.state.currentMap) return;
      const ctx = this.ctx;
      const cvs = ctx.canvas;
      const time = Date.now();
      if (cvs.clientWidth === 0) return;
      const viewW = cvs.clientWidth;
      const viewH = cvs.clientHeight;
      let targetCamX = this.state.player.x * this.TILE - viewW / 2;
      let targetCamY = this.state.player.y * this.TILE - viewH / 2;
      const maxCamX = this.MAP_W * this.TILE - viewW;
      const maxCamY = this.MAP_H * this.TILE - viewH;
      const lerp = 0.1;
      this.camera.x += (Math.max(0, Math.min(targetCamX, maxCamX)) - this.camera.x) * lerp;
      this.camera.y += (Math.max(0, Math.min(targetCamY, maxCamY)) - this.camera.y) * lerp;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, viewW, viewH);
      ctx.save();
      ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));
      const startX = Math.floor(this.camera.x / this.TILE);
      const startY = Math.floor(this.camera.y / this.TILE);
      const endX = startX + Math.ceil(viewW / this.TILE) + 1;
      const endY = startY + Math.ceil(viewH / this.TILE) + 1;
      const visibleTiles = [];
      for (let y = startY; y < endY; y++) {
        for (let x = startX; x < endX; x++) {
          if (y >= 0 && y < this.MAP_H && x >= 0 && x < this.MAP_W) {
            const dist = Math.sqrt((x - this.state.player.x) ** 2 + (y - this.state.player.y) ** 2);
            if (dist > 10) continue;
            if (!this.checkLineOfSight(this.state.player.x, this.state.player.y, x, y)) continue;
            visibleTiles.push({ x, y, dist, t: this.state.currentMap[y][x] });
            ctx.drawImage(this.cacheCanvas, x * this.TILE, y * this.TILE, this.TILE, this.TILE, x * this.TILE, y * this.TILE, this.TILE, this.TILE);
            const t = this.state.currentMap[y][x];
            if (t === "~") this.drawWater(ctx, x, y, time);
            else if (t === "t") this.drawTree(ctx, x, y, time);
            else if (t === '"') this.drawGrass(ctx, x, y, time);
            else if (t === ".") this.drawGrass(ctx, x, y, time);
          }
        }
      }
      visibleTiles.forEach((tile) => {
        if (tile.t === "V") this.drawVault(ctx, tile.x, tile.y, time);
        if (tile.t === "C") this.drawCity(ctx, tile.x, tile.y, time);
        if (tile.t === "G") this.drawGhostTown(ctx, tile.x, tile.y, time);
        if (tile.t === "S") this.drawMarket(ctx, tile.x, tile.y, time);
        if (tile.t === "H") this.drawCave(ctx, tile.x, tile.y, time);
        if (tile.t === "A") this.drawMilitary(ctx, tile.x, tile.y, time);
        if (tile.t === "R") this.drawRaider(ctx, tile.x, tile.y, time);
        if (["X", "?"].includes(tile.t)) this.drawTile(ctx, tile.x, tile.y, tile.t);
      });
      visibleTiles.forEach((tile) => {
        if (tile.t === "M") this.drawMonster(ctx, tile.x, tile.y, time);
        if (tile.t === "W") this.drawWanderer(ctx, tile.x, tile.y, time);
      });
      const campImSektor = this.state.camp && this.state.camp.sector && this.state.camp.sector.x === this.state.sector.x && this.state.camp.sector.y === this.state.sector.y;
      if (campImSektor) {
        drawCampTile(ctx, this.TILE, this.state.camp.x, this.state.camp.y, time);
      }
      this.drawRadClouds(ctx, time);
      this.drawPlayer(ctx);
      this.drawOtherPlayers(ctx);
      this.updateParticles();
      this.drawParticles(ctx);
      visibleTiles.forEach((tile) => {
        const opacity = Math.max(0, (tile.dist - 4) / (10 - 4));
        if (opacity > 0) {
          ctx.fillStyle = `rgba(0,0,0,${opacity})`;
          ctx.fillRect(tile.x * this.TILE, tile.y * this.TILE, this.TILE, this.TILE);
        }
      });
      if (!this.weatherParticles) this.weatherParticles = [];
      let wType = "ash";
      const zn = this.state.zone || "";
      if (zn.includes("Glühende")) wType = "radstorm";
      else if (zn.includes("Sümpfe")) wType = "rain";
      const particlesOn = !(typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("particles"));
      if (!particlesOn) {
        this.weatherParticles = [];
      } else {
        const spawnRate = wType === "radstorm" ? 3 : wType === "rain" ? 4 : 1;
        for (let i = 0; i < spawnRate; i++) {
          if (Math.random() < 0.6) {
            this.weatherParticles.push({
              x: this.camera.x + Math.random() * viewW,
              y: this.camera.y - 20,
              vx: wType === "radstorm" ? Math.random() * 4 + 4 : Math.random() - 0.5,
              vy: wType === "rain" ? Math.random() * 5 + 10 : wType === "radstorm" ? Math.random() * 2 + 1 : Math.random() * 1.5 + 0.5,
              size: wType === "rain" ? 1.5 : wType === "radstorm" ? 2.5 : 1.5,
              life: 1,
              type: wType
            });
          }
        }
        for (let i = this.weatherParticles.length - 1; i >= 0; i--) {
          let p = this.weatherParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.type === "ash") {
            p.x += Math.sin(time / 1e3 + p.y / 100) * 0.5;
            ctx.fillStyle = `rgba(200, 200, 200, ${p.life * 0.5})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === "radstorm") {
            ctx.fillStyle = `rgba(57, 255, 20, ${p.life * 0.8})`;
            ctx.fillRect(p.x, p.y, p.size * 3, p.size / 2);
          } else if (p.type === "rain") {
            ctx.fillStyle = `rgba(100, 200, 255, ${p.life * 0.6})`;
            ctx.fillRect(p.x, p.y, 1, p.size * 5);
          }
          if (p.y > this.camera.y + viewH || p.x > this.camera.x + viewW || p.x < this.camera.x) {
            this.weatherParticles.splice(i, 1);
          }
        }
      }
      ctx.restore();
      if (wType === "radstorm") {
        const radPulse = (Math.sin(time / 500) + 1) / 2;
        ctx.fillStyle = `rgba(20, 80, 0, ${0.1 + radPulse * 0.15})`;
        ctx.fillRect(0, 0, viewW, viewH);
      }
      const cycleLength = 10 * 60 * 1e3;
      const timePhase = (time + 6e4) % cycleLength / cycleLength;
      const lightingOn = !(typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("dayNightLighting"));
      let darkness = 0;
      if (lightingOn) {
        if (timePhase < 0.25 || timePhase > 0.75) darkness = 0.85;
        else if (timePhase < 0.35) darkness = 0.85 - (timePhase - 0.25) / 0.1 * 0.85;
        else if (timePhase > 0.65) darkness = (timePhase - 0.65) / 0.1 * 0.85;
      }
      if (darkness > 0) {
        ctx.save();
        const screenPx = this.state.player.x * this.TILE + this.TILE / 2 - this.camera.x;
        const screenPy = this.state.player.y * this.TILE + this.TILE / 2 - this.camera.y;
        const ambientGrad = ctx.createRadialGradient(screenPx, screenPy, 30, screenPx, screenPy, 250);
        ambientGrad.addColorStop(0, `rgba(0,0,0,${Math.max(0, darkness - 0.5)})`);
        ambientGrad.addColorStop(1, `rgba(0,0,0,${darkness})`);
        ctx.fillStyle = ambientGrad;
        ctx.fillRect(0, 0, viewW, viewH);
        ctx.translate(screenPx, screenPy);
        const pRot = this.state.player.rot || 0;
        ctx.rotate(pRot);
        const beamGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 300);
        beamGrad.addColorStop(0, `rgba(255, 255, 200, ${darkness * 0.6})`);
        beamGrad.addColorStop(1, "rgba(255, 255, 200, 0)");
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 300, -Math.PI / 2 - Math.PI / 5, -Math.PI / 2 + Math.PI / 5);
        ctx.fill();
        ctx.restore();
      }
      if (typeof Navigation !== "undefined" && typeof Navigation.zeichneSpielerPfeil === "function" && this.state && this.state.player) {
        const navPx = this.state.player.x * this.TILE + this.TILE / 2 - this.camera.x;
        const navPy = this.state.player.y * this.TILE + this.TILE / 2 - this.camera.y;
        Navigation.zeichneSpielerPfeil(ctx, navPx, navPy);
      }
      if (darkness > 0 && window.CoopSession && typeof window.CoopSession.getPartnerPosition === "function") {
        const partner = window.CoopSession.getPartnerPosition();
        if (partner && Number.isInteger(partner.x) && Number.isInteger(partner.y)) {
          const spx = partner.x * this.TILE + this.TILE / 2 - this.camera.x;
          const spy = partner.y * this.TILE + this.TILE / 2 - this.camera.y;
          if (spx >= -20 && spx <= viewW + 20 && spy >= -20 && spy <= viewH + 20) {
            ctx.save();
            ctx.fillStyle = "#00ffff";
            ctx.shadowColor = "#00ffff";
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(spx, spy, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.font = "bold 11px VT323, monospace";
            ctx.textAlign = "center";
            ctx.fillStyle = "#a5f3fc";
            ctx.fillText(partner.name || "PARTNER", spx, spy - 11);
            ctx.restore();
          }
        }
      }
      if (campImSektor && this.state.camp) {
        const scx = this.state.camp.x * this.TILE + this.TILE / 2 - this.camera.x;
        const scy = this.state.camp.y * this.TILE + this.TILE / 2 - this.camera.y;
        if (scx >= -20 && scx <= viewW + 20 && scy >= -20 && scy <= viewH + 20) {
          ctx.save();
          ctx.font = "bold 14px VT323, monospace";
          ctx.textAlign = "center";
          ctx.fillStyle = "#fde047";
          ctx.shadowColor = "#000";
          ctx.shadowBlur = 6;
          ctx.fillText("⛺ LAGER", scx, scy - 16);
          ctx.restore();
        }
      }
      ctx.fillStyle = "rgba(0, 255, 0, 0.02)";
      for (let i = 0; i < viewH; i += 4) {
        ctx.fillRect(0, i, viewW, 1);
      }
      const totalMinutes = Math.floor(timePhase * 24 * 60);
      const hours = Math.floor(totalMinutes / 60).toString().padStart(2, "0");
      const mins = (totalMinutes % 60).toString().padStart(2, "0");
      ctx.fillStyle = "#39ff14";
      ctx.font = "bold 14px VT323, monospace";
      ctx.textAlign = "right";
      ctx.fillText(`LOKALE ZEIT: ${hours}:${mins}`, viewW - 15, 25);
      const domMissionHud = typeof document !== "undefined" ? document.getElementById("hud-mission-tracker") : null;
      if (!domMissionHud && this.state && this.state.trackedQuestId && this.state.view === "map" && !this.state.inDialog) {
        const qId = this.state.trackedQuestId;
        let qData = null;
        if (Array.isArray(this.state.activeQuests)) qData = this.state.activeQuests.find((q) => q.id === qId);
        else if (this.state.activeQuests) qData = this.state.activeQuests[qId];
        let def = null;
        if (this.questDefs) {
          if (Array.isArray(this.questDefs)) def = this.questDefs.find((d) => d.id === qId);
          else def = this.questDefs[qId];
        }
        if (qData || def) {
          let title = def ? def.title : "Unbekannt";
          let prog = "";
          if (def && def.type === "collect_multi") {
            let td = 0;
            let tr = def.reqItems ? Object.keys(def.reqItems).length : 1;
            if (def.reqItems) Object.entries(def.reqItems).forEach(([id7, amt]) => {
              const inInv = this.state.inventory.filter((i) => i.id === id7).reduce((s, i) => s + i.count, 0);
              if (inInv >= amt) td++;
            });
            prog = `[${td}/${tr}]`;
          } else {
            prog = `[${qData ? qData.progress || 0 : 0}/${qData ? qData.max || 1 : 1}]`;
          }
          const txt = `📌 MISSION: ${title.toUpperCase()} ${prog}`;
          ctx.font = "bold 16px VT323, monospace";
          const tw = ctx.measureText(txt).width;
          const bx = 15;
          const by = 104;
          ctx.fillStyle = "rgba(0, 0, 0, 0.88)";
          ctx.fillRect(bx, by, tw + 24, 28);
          ctx.strokeStyle = "#facc15";
          ctx.lineWidth = 2;
          ctx.strokeRect(bx, by, tw + 24, 28);
          ctx.fillStyle = "#facc15";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(txt, bx + 12, by + 14);
        }
      }
    },
    // ALTER KEGEL ENTFERNT - Nur noch das Sprite wird gezeichnet
    drawPlayer: function(ctx) {
      const px = this.state.player.x * this.TILE + this.TILE / 2;
      const py = this.state.player.y * this.TILE + this.TILE / 2;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(this.state.player.rot - Math.PI / 2);
      ctx.fillStyle = "#39ff14";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#39ff14";
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-6, 7);
      ctx.lineTo(-2, 0);
      ctx.lineTo(-6, -7);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    },
    drawOtherPlayers: function(ctx) {
      const team = window.CoopTeamPresence;
      if (team && team.isActive()) {
        const p = team.getVisible();
        if (p) {
          ctx.save();
          ctx.fillStyle = "#00ffff";
          ctx.shadowColor = "#00ffff";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x * this.TILE + this.TILE / 2, p.y * this.TILE + this.TILE / 2, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        return;
      }
      const coopPartner = window.CoopSession && typeof window.CoopSession.getPartnerPosition === "function" ? window.CoopSession.getPartnerPosition() : null;
      if (coopPartner && Number.isInteger(coopPartner.x) && Number.isInteger(coopPartner.y)) {
        const px = coopPartner.x * this.TILE + this.TILE / 2;
        const py = coopPartner.y * this.TILE + this.TILE / 2;
        ctx.save();
        ctx.fillStyle = "#00ffff";
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.font = "bold 11px VT323, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#a5f3fc";
        ctx.fillText(coopPartner.name || "PARTNER", px, py - 11);
        ctx.restore();
        return;
      }
      if (window.CoopSession && typeof window.CoopSession.isActive === "function" && window.CoopSession.isActive()) return;
      if (typeof Network === "undefined" || !Network.otherPlayers) return;
      for (let pid in Network.otherPlayers) {
        const p = Network.otherPlayers[pid];
        if (p.sector && (p.sector.x !== this.state.sector.x || p.sector.y !== this.state.sector.y)) continue;
        const ox = p.x * this.TILE + this.TILE / 2;
        const oy = p.y * this.TILE + this.TILE / 2;
        ctx.fillStyle = "#00ffff";
        ctx.beginPath();
        ctx.arc(ox, oy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    drawMonster: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      const sc = 1 + Math.sin(time / 200) * 0.1;
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(sc, sc);
      ctx.fillStyle = "#d32f2f";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ff5252";
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const a = i / 8 * Math.PI * 2;
        ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.stroke();
      }
      ctx.fillStyle = "#ffeb3b";
      ctx.fillRect(-4, -2, 3, 3);
      ctx.fillRect(2, -2, 3, 3);
      ctx.restore();
    },
    drawWanderer: function(ctx, x, y, time) {
      const ts = this.TILE;
      const px = x * ts + ts / 2;
      const py = y * ts + ts / 2;
      const b = Math.abs(Math.sin(time / 300)) * 3;
      ctx.save();
      ctx.translate(px, py - b);
      ctx.fillStyle = "#4fc3f7";
      ctx.beginPath();
      ctx.arc(0, -6, 5, Math.PI, 0);
      ctx.lineTo(6, 10);
      ctx.lineTo(-6, 10);
      ctx.fill();
      ctx.fillStyle = "#8d6e63";
      ctx.fillRect(-4, 0, 8, 6);
      ctx.restore();
    },
    drawTile: function(ctx, x, y, type) {
      const ts = this.TILE;
      const cx = x * ts + ts / 2;
      const cy = y * ts + ts / 2;
      const dI = (c, cl, s = 20) => {
        ctx.font = `bold ${s}px VT323, monospace`;
        ctx.fillStyle = cl;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = cl;
        ctx.shadowBlur = 5;
        ctx.fillText(c, cx, cy);
        ctx.shadowBlur = 0;
      };
      switch (type) {
        case "R":
          dI("💰", "#ff3333", 22);
          break;
        case "X":
          ctx.fillStyle = "#8B4513";
          ctx.fillRect(cx - 8, cy - 6, 16, 12);
          ctx.strokeStyle = "#ffd700";
          ctx.strokeRect(cx - 8, cy - 6, 16, 12);
          break;
        case "S":
          dI("🏪", "#00ff00", 22);
          break;
        case "H":
          dI("⛰️", "#888", 22);
          break;
        case "E":
          dI("EXIT", "#00ffff", 10);
          break;
        case "P":
          dI("✚", "#ff0000", 18);
          break;
        case "?":
          dI("?", "#ff00ff", 20);
          break;
      }
    }
  });
  function drawCampTile(ctx, ts, x, y, time) {
    const px = x * ts + ts / 2;
    const py = y * ts + ts / 2;
    const glow = 0.65 + Math.sin(time / 220) * 0.25;
    ctx.save();
    ctx.translate(px, py);
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, ts * 0.25, ts * 0.48, ts * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4d7c0f";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.42);
    ctx.lineTo(ts * 0.42, ts * 0.28);
    ctx.lineTo(-ts * 0.42, ts * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#090f05";
    ctx.beginPath();
    ctx.moveTo(0, -ts * 0.08);
    ctx.lineTo(ts * 0.14, ts * 0.28);
    ctx.lineTo(-ts * 0.14, ts * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = `rgba(255, 165, 0, ${glow})`;
    ctx.beginPath();
    ctx.arc(ts * 0.42, ts * 0.26, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // src/game/game_world_gen.js
  var WorldGen2 = window.WorldGen = {
    _seed: 12345,
    locations: { vault: { x: 4, y: 4 }, city: { x: 7, y: 7 }, ghostTown: { x: 2, y: 8 } },
    sectorRoads: {},
    // Separate mutable generator state for a speculative map. The methods are
    // shared but all data are copied; the running world's RNG, locations and
    // roads must not change when a multiplayer target is prepared.
    createIsolated: function() {
      const isolated = {};
      for (const [key6, value] of Object.entries(this)) {
        isolated[key6] = typeof value === "function" ? value : JSON.parse(JSON.stringify(value));
      }
      return isolated;
    },
    setSeed: function(val) {
      this._seed = val % 2147483647;
      if (this._seed <= 0) this._seed += 2147483646;
      this.calculateLocations();
    },
    rand: function() {
      this._seed = this._seed * 16807 % 2147483647;
      return (this._seed - 1) / 2147483646;
    },
    calculateLocations: function() {
      let tempSeed = this._seed;
      const pseudoRand = () => {
        tempSeed = tempSeed * 16807 % 2147483647;
        return (tempSeed - 1) / 2147483646;
      };
      this.locations.vault = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
      do {
        this.locations.city = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
      } while (this.locations.city.x === this.locations.vault.x && this.locations.city.y === this.locations.vault.y);
      do {
        this.locations.ghostTown = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
      } while (this.locations.ghostTown.x === this.locations.vault.x && this.locations.ghostTown.y === this.locations.vault.y || this.locations.ghostTown.x === this.locations.city.x && this.locations.ghostTown.y === this.locations.city.y);
      this.sectorRoads = {};
      this.generateGlobalPath(this.locations.vault, this.locations.city, pseudoRand);
      this.generateGlobalPath(this.locations.city, this.locations.ghostTown, pseudoRand);
      for (let i = 0; i < 1; i++) {
        const start = { x: Math.floor(pseudoRand() * 10), y: Math.floor(pseudoRand() * 10) };
        const end = { x: Math.floor(pseudoRand() * 10), y: Math.floor(pseudoRand() * 10) };
        this.generateGlobalPath(start, end, pseudoRand);
      }
    },
    generateGlobalPath: function(start, end, rng) {
      let curr = { x: start.x, y: start.y };
      const target = { x: end.x, y: end.y };
      let steps = 0;
      while ((curr.x !== target.x || curr.y !== target.y) && steps < 30) {
        let next = { x: curr.x, y: curr.y };
        if (curr.x !== target.x && (curr.y === target.y || rng() > 0.5)) {
          next.x += target.x > curr.x ? 1 : -1;
        } else {
          next.y += target.y > curr.y ? 1 : -1;
        }
        this.addRoadSegment(curr, next);
        curr = next;
        steps++;
      }
    },
    addRoadSegment: function(s1, s2) {
      let dirFromS1 = "";
      if (s2.y < s1.y) dirFromS1 = "N";
      if (s2.y > s1.y) dirFromS1 = "S";
      if (s2.x > s1.x) dirFromS1 = "E";
      if (s2.x < s1.x) dirFromS1 = "W";
      const s1Key = `${s1.x},${s1.y}`;
      const s2Key = `${s2.x},${s2.y}`;
      if (!this.sectorRoads[s1Key]) this.sectorRoads[s1Key] = [];
      if (!this.sectorRoads[s1Key].includes(dirFromS1)) this.sectorRoads[s1Key].push(dirFromS1);
      let dirFromS2 = "";
      if (dirFromS1 === "N") dirFromS2 = "S";
      if (dirFromS1 === "S") dirFromS2 = "N";
      if (dirFromS1 === "E") dirFromS2 = "W";
      if (dirFromS1 === "W") dirFromS2 = "E";
      if (!this.sectorRoads[s2Key]) this.sectorRoads[s2Key] = [];
      if (!this.sectorRoads[s2Key].includes(dirFromS2)) this.sectorRoads[s2Key].push(dirFromS2);
    },
    getStartSector: function() {
      return this.locations.vault;
    },
    noise: function(nx, ny) {
      const val = Math.sin(nx * 12.9898 + ny * 78.233) * 43758.5453;
      return val - Math.floor(val);
    },
    smoothNoise: function(x, y, seed) {
      const corners = (this.noise(x - 1 + seed, y - 1 + seed) + this.noise(x + 1 + seed, y - 1 + seed) + this.noise(x - 1 + seed, y + 1 + seed) + this.noise(x + 1 + seed, y + 1 + seed)) / 16;
      const sides = (this.noise(x - 1 + seed, y + seed) + this.noise(x + 1 + seed, y + seed) + this.noise(x + seed, y - 1 + seed) + this.noise(x + seed, y + 1 + seed)) / 8;
      const center = this.noise(x + seed, y + seed) / 4;
      return Math.abs(corners + sides + center);
    },
    isGlobalRiver: function(gx, gy) {
      const riverWidth = 2.5;
      let r1 = 100 + Math.sin(gy * 0.02) * 40;
      if (Math.abs(gx - r1) < riverWidth) return true;
      let r2 = 380 + Math.sin(gy * 0.03 + 2) * 30;
      if (Math.abs(gx - r2) < riverWidth) return true;
      let r3 = 400 + Math.cos(gx * 0.015) * 50;
      if (Math.abs(gy - r3) < riverWidth + 1) return true;
      let r4 = gx + Math.sin(gx * 0.02) * 40;
      if (Math.abs(gy - r4) < riverWidth) return true;
      return false;
    },
    getSectorBiome: function(sx, sy) {
      const gx = sx * 50 + 25;
      const gy = sy * 50 + 25;
      const moisture = this.smoothNoise(gx * 3e-3, gy * 3e-3, this._seed + 200);
      const heat = this.smoothNoise(gx * 3e-3 + 100, gy * 3e-3 + 100, 888);
      const urban = this.smoothNoise(gx * 4e-3 + 300, gy * 4e-3 + 300, this._seed + 300);
      if (urban > 0.78 && heat < 0.7) return "city";
      if (moisture > 0.6 && heat < 0.5) return "forest";
      if (moisture > 0.65 && heat > 0.62) return "jungle";
      if (moisture > 0.65 && heat > 0.5) return "swamp";
      if (heat > 0.7 && moisture < 0.4) return "desert";
      if (this.smoothNoise(gx * 5e-3, gy * 5e-3, this._seed + 100) > 0.75) return "mountain";
      return "wasteland";
    },
    createSector: function(width, height, sx, sy) {
      let map = Array(height).fill().map(() => Array(width).fill("."));
      const worldSeed = this._seed;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let gx = sx * width + x;
          let gy = sy * height + y;
          let moisture = this.smoothNoise(gx * 3e-3, gy * 3e-3, worldSeed + 200);
          let heat = this.smoothNoise(gx * 3e-3 + 500, gy * 3e-3 + 500, worldSeed + 500);
          let elevation = this.smoothNoise(gx * 6e-3, gy * 6e-3, worldSeed + 100);
          let isRiver = this.isGlobalRiver(gx, gy);
          let ground = ".";
          let treeThresh = 0.15;
          if (heat > 0.7 && moisture < 0.4) {
            ground = "_";
            treeThresh = 0.02;
          } else if (moisture > 0.65 && heat > 0.5) {
            ground = ";";
            treeThresh = 0.35;
          } else if (moisture > 0.6 && heat < 0.5) {
            ground = '"';
            treeThresh = 0.55;
          }
          if (ground === "." || ground === "_") {
            if (this.rand() > 0.92) ground = ",";
          }
          let detail = this.smoothNoise(gx * 0.15, gy * 0.15, worldSeed + 300);
          map[y][x] = ground;
          if (isRiver) map[y][x] = "~";
          else if (elevation > 0.94) map[y][x] = "Y";
          else if (elevation > 0.85) map[y][x] = "^";
          else if (detail < treeThresh) map[y][x] = "t";
          if (x < 2 || x > width - 3 || y < 2 || y > height - 3) {
            if (["^", "Y", "t", "#"].includes(map[y][x])) map[y][x] = ground;
          }
        }
      }
      for (let y = 3; y < height - 3; y += 5) {
        for (let x = 3; x < width - 3; x += 5) {
          let gx = sx * width + x;
          let gy = sy * height + y;
          let ruinVal = this.smoothNoise(gx * 0.04, gy * 0.04, worldSeed + 800);
          if (ruinVal > 0.82) this.placeHouseRuin(map, x, y);
        }
      }
      if (sx === this.locations.vault.x && sy === this.locations.vault.y) {
        this.placePOI(map, 25, 21, "V", 4);
        for (let py = 22; py <= 25; py++) map[py][25] = "=";
      }
      if (sx === this.locations.city.x && sy === this.locations.city.y) {
        this.placePOI(map, 25, 21, "C", 6);
        for (let py = 22; py <= 25; py++) map[py][25] = "=";
        for (let i = 0; i < 15; i++) {
          let rx = 15 + Math.floor(this.rand() * 20);
          let ry = 15 + Math.floor(this.rand() * 20);
          if (map[ry][rx] === ".") this.placeHouseRuin(map, rx, ry);
        }
      }
      if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
        this.placeGhostTown(map, width, height);
      }
      let sectorRNG = (sx * 17 + sy * 23 + this._seed) % 100;
      if (map[21][25] !== "V" && map[21][25] !== "C" && map[21][25] !== "G" && sectorRNG < 15) {
        let type = "S";
        if (sectorRNG < 5) type = "H";
        else if (sectorRNG < 8) type = "A";
        else if (sectorRNG < 12) type = "R";
        let dx = 10 + sectorRNG * 3 % 30;
        let dy = 10 + sectorRNG * 7 % 30;
        this.placePOI(map, dx, dy, type, 3);
        this.buildRoad(map, this.getRandomEdgePoint(width, height), { x: dx, y: dy });
      }
      const connections = this.sectorRoads[`${sx},${sy}`] || [];
      let gates = [];
      connections.forEach((dir) => {
        let seed = 0;
        let gate = { x: 25, y: 25 };
        if (dir === "N") {
          seed = sx * 1e3 + sy;
          gate = { x: Math.floor(this.seededRand(seed) * (width - 4)) + 2, y: 0 };
        }
        if (dir === "S") {
          seed = sx * 1e3 + (sy + 1);
          gate = { x: Math.floor(this.seededRand(seed) * (width - 4)) + 2, y: height - 1 };
        }
        if (dir === "W") {
          seed = sx * 1e3 + sy + 5e3;
          gate = { x: 0, y: Math.floor(this.seededRand(seed) * (height - 4)) + 2 };
        }
        if (dir === "E") {
          seed = (sx + 1) * 1e3 + sy + 5e3;
          gate = { x: width - 1, y: Math.floor(this.seededRand(seed) * (height - 4)) + 2 };
        }
        gates.push(gate);
      });
      if (gates.length > 0) {
        let center = { x: 25, y: 25 };
        gates.forEach((g) => this.buildRoad(map, g, center));
      }
      return map;
    },
    // Deterministisch und ohne bestehende Orte/Wege zu ueberschreiben. Auch
    // bereits erzeugte Sektoren koennen so beim Laden nachgeruestet werden.
    placeWaterSources: function(map, sx, sy) {
      if (!Array.isArray(map) || map.length < 12 || !map[0] || map[0].length < 12) return;
      if (map.some((row) => row && row.some((tile) => tile === "b" || tile === "p"))) return;
      const h = map.length, w = map[0].length;
      const seed = (this._seed || 1) + sx * 7919 + sy * 104729;
      const zufall = (n) => this.noise(seed * 1e-3 + n * 31.73, sx * 19.37 + sy * 47.19 + n);
      if (zufall(1) >= 0.6) return;
      const type = zufall(2) < 0.5 ? "b" : "p";
      const frei = (t) => [".", ",", "_", ";", '"', "=", "+"].includes(t);
      const startX = Math.min(w - 1, 25), startY = Math.min(h - 1, 25);
      const queue = [[startX, startY]], erreichbar = /* @__PURE__ */ new Set([`${startX},${startY}`]);
      for (let j = 0; j < queue.length; j++) {
        const [x, y] = queue[j];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy, key6 = `${nx},${ny}`;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h || erreichbar.has(key6) || !frei(map[ny][nx])) continue;
          erreichbar.add(key6);
          queue.push([nx, ny]);
        }
      }
      for (let i = 0; i < 80; i++) {
        const x = 3 + Math.floor(zufall(3 + i * 2) * (w - 6));
        const y = 3 + Math.floor(zufall(4 + i * 2) * (h - 6));
        if (Math.abs(x - 25) + Math.abs(y - 25) < 5) continue;
        if (![".", ",", "_", ";", '"'].includes(map[y][x])) continue;
        if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => erreichbar.has(`${x + dx},${y + dy}`))) continue;
        map[y][x] = type;
        return;
      }
    },
    placeHouseRuin: function(map, x, y) {
      const w = 3 + Math.floor(this.rand() * 2);
      const h = 3 + Math.floor(this.rand() * 2);
      if (x + w >= map[0].length || y + h >= map.length) return;
      for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) {
        if (["~", "^", "Y", "V", "C", "G"].includes(map[y + dy][x + dx])) return;
      }
      for (let dy = 0; dy < h; dy++) {
        for (let dx = 0; dx < w; dx++) {
          if (dy === 0 || dy === h - 1 || dx === 0 || dx === w - 1) {
            if (this.rand() > 0.2) map[y + dy][x + dx] = "#";
          } else {
            map[y + dy][x + dx] = ".";
          }
        }
      }
      if (this.rand() < 0.3) map[y + Math.floor(h / 2)][x + Math.floor(w / 2)] = "X";
    },
    placeGhostTown: function(map, w, h) {
      this.clearArea(map, 25, 25, 18);
      for (let i = 10; i < 40; i++) {
        map[25][i] = "=";
        map[i][25] = "=";
      }
      const blocks = [{ x: 12, y: 12 }, { x: 30, y: 12 }, { x: 12, y: 30 }, { x: 30, y: 30 }];
      blocks.forEach((b) => {
        this.placeHouseRuin(map, b.x, b.y);
        if (this.rand() < 0.7) this.placeHouseRuin(map, b.x + 5, b.y);
        if (this.rand() < 0.7) this.placeHouseRuin(map, b.x, b.y + 5);
      });
      map[21][25] = "G";
    },
    seededRand: function(seed) {
      let t = seed % 2147483647;
      if (t <= 0) t += 2147483646;
      t = t * 16807 % 2147483647;
      return (t - 1) / 2147483646;
    },
    placePOI: function(map, cx, cy, type, radius) {
      const h = map.length;
      const w = map[0].length;
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        const ny = cy + dy, nx = cx + dx;
        if (ny >= 0 && ny < h && nx >= 0 && nx < w) {
          const t = map[ny][nx];
          if (["^", "Y", "t", "~", "#"].includes(t)) map[ny][nx] = ".";
        }
      }
      map[cy][cx] = type;
    },
    getRandomEdgePoint: function(w, h) {
      const side = Math.floor(this.rand() * 4);
      if (side === 0) return { x: Math.floor(this.rand() * (w - 4)) + 2, y: 0 };
      if (side === 1) return { x: Math.floor(this.rand() * (w - 4)) + 2, y: h - 1 };
      if (side === 2) return { x: 0, y: Math.floor(this.rand() * (h - 4)) + 2 };
      return { x: w - 1, y: Math.floor(this.rand() * (h - 4)) + 2 };
    },
    buildRoad: function(map, start, end) {
      let x = start.x, y = start.y;
      let steps = 0;
      const isWater = (tx, ty) => {
        if (tx < 0 || tx >= map[0].length || ty < 0 || ty >= map.length) return false;
        return map[ty][tx] === "~" || map[ty][tx] === "+";
      };
      while ((x !== end.x || y !== end.y) && steps < 200) {
        steps++;
        let dx = end.x - x;
        let dy = end.y - y;
        let moveX = Math.abs(dx) > Math.abs(dy);
        let nextX = x + (moveX ? dx > 0 ? 1 : -1 : 0);
        let nextY = y + (!moveX ? dy > 0 ? 1 : -1 : 0);
        if (isWater(nextX, nextY)) {
          let altX = x + (!moveX ? dx > 0 ? 1 : -1 : 0);
          let altY = y + (moveX ? dy > 0 ? 1 : -1 : 0);
          if (!isWater(altX, altY) && (moveX ? dy !== 0 : dx !== 0)) {
            moveX = !moveX;
          }
        }
        if (moveX) x += dx > 0 ? 1 : -1;
        else y += dy > 0 ? 1 : -1;
        if (x < 0 || x >= map[0].length || y < 0 || y >= map.length) continue;
        const setRoad = (tx, ty) => {
          if (tx < 0 || tx >= map[0].length || ty < 0 || ty >= map.length) return;
          const t = map[ty][tx];
          if (t === "~" || t === "+") map[ty][tx] = "+";
          else {
            if (["^", "Y", "t", "#"].includes(t)) map[ty][tx] = "=";
            else map[ty][tx] = "=";
            this.clearArea(map, tx, ty, 1);
          }
        };
        setRoad(x, y);
        if (x + 1 < map[0].length && map[y][x + 1] !== "~") setRoad(x + 1, y);
      }
    },
    clearArea: function(map, cx, cy, radius) {
      const h = map.length;
      const w = map[0].length;
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        const ny = cy + dy, nx = cx + dx;
        if (ny >= 0 && ny < h && nx >= 0 && nx < w) {
          if (["^", "Y", "t", "#"].includes(map[ny][nx])) map[ny][nx] = ".";
        }
      }
    },
    generateCityLayout: function(w, h) {
      return this._genBox(w, h, "=");
    },
    generateDungeonLayout: function(w, h) {
      return this._genBox(w, h, "#");
    },
    _genBox: function(w, h, fill) {
      let map = Array(h).fill().map(() => Array(w).fill("."));
      for (let y = 0; y < h; y++) {
        map[y][0] = fill;
        map[y][w - 1] = fill;
      }
      for (let x = 0; x < w; x++) {
        map[0][x] = fill;
        map[h - 1][x] = fill;
      }
      map[h - 1][Math.floor(w / 2)] = "E";
      if (fill === "#") map[Math.floor(h / 2)][Math.floor(w / 2)] = "X";
      return { map, startX: Math.floor(w / 2), startY: h - 2 };
    }
  };

  // src/game/game_inv_logic.js
  Object.assign(Game, {
    getMaxSlots: function() {
      let base = 10;
      if (this.state.stats) base += this.state.stats.STR || 1;
      const strongBack = this.getPerkLevel("strong_back");
      if (strongBack > 0) base += strongBack * 5;
      if (this.state.equip && this.state.equip.back) {
        const pack = this.state.equip.back;
        let packBonus = 0;
        if (pack.bonus && pack.bonus.slots) packBonus = pack.bonus.slots;
        else if (pack.props && pack.props.bonus && pack.props.bonus.slots) packBonus = pack.props.bonus.slots;
        else if (this.items[pack.id] && this.items[pack.id].bonus && this.items[pack.id].bonus.slots) {
          packBonus = this.items[pack.id].bonus.slots;
        }
        base += packBonus;
      }
      return base;
    },
    // [MODIFIED] addToInventory supports custom full item objects (for Legendaries)
    addToInventory: function(idOrItem, count = 1, customData = null) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.inventory) this.state.inventory = [];
      let itemId, props = null, fullItemObj = null;
      if (typeof idOrItem === "object") {
        itemId = idOrItem.id;
        props = idOrItem.props;
        count = idOrItem.count || count || 1;
        fullItemObj = idOrItem;
      } else {
        itemId = idOrItem;
        if (customData) fullItemObj = customData;
      }
      if (itemId === "camp_kit") {
        const hasCamp = this.state.inventory.some((i) => i.id === "camp_kit");
        if (hasCamp) return false;
      }
      const limit2 = this.getStackLimit(itemId);
      let remaining = count;
      let added = false;
      let isActuallyNew = false;
      const incomingSimple = !fullItemObj || this.istEinfacherStapel({ ...fullItemObj, id: itemId, count });
      if (limit2 > 1 && incomingSimple) {
        for (let item of this.state.inventory) {
          if (item.id === itemId && this.istEinfacherStapel(item) && item.count < limit2) {
            const space = limit2 - item.count;
            const take = Math.min(space, remaining);
            item.count += take;
            remaining -= take;
            added = true;
            if (remaining <= 0) break;
          }
        }
      }
      if (remaining > 0) {
        const maxSlots = this.getMaxSlots();
        while (remaining > 0) {
          if (this.getUsedSlots() >= maxSlots) {
            UI.log("INVENTAR VOLL!", "text-red-500 font-bold blink-red");
            if (added && itemId === "ammo") this.syncAmmo();
            return false;
          }
          const take = Math.min(limit2, remaining);
          let newItem;
          if (fullItemObj && !incomingSimple) {
            newItem = JSON.parse(JSON.stringify(fullItemObj));
            newItem.count = take;
            newItem.isNew = true;
            newItem.id = itemId;
          } else {
            newItem = { id: itemId, count: take, isNew: true };
            if (props) newItem.props = props;
          }
          this.state.inventory.push(newItem);
          remaining -= take;
          added = true;
          isActuallyNew = true;
        }
      }
      if (added) {
        const itemDef = this.items[itemId];
        let name = fullItemObj && fullItemObj.name ? fullItemObj.name : props && props.name ? props.name : itemDef ? itemDef.name : itemId;
        const color = props && props.color ? props.color.split(" ")[0] : "text-green-400";
        if (itemId !== "ammo" || count < 10) {
          UI.log(`+ ${name} (${count})`, color);
        } else {
          UI.log(`+ ${count} Munition`, "text-green-400");
        }
        if (itemId === "ammo") this.syncAmmo();
        if (typeof Game.updateQuestProgress === "function") {
          Game.updateQuestProgress("collect", itemId, count);
        }
        if (isActuallyNew && typeof UI !== "undefined" && UI.triggerInventoryAlert) {
          UI.triggerInventoryAlert();
        }
        this.updateWeight();
        return true;
      }
      return false;
    },
    removeFromInventory: function(itemId, amount = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return false;
      let remaining = amount;
      for (let i = 0; i < this.state.inventory.length; i++) {
        const item = this.state.inventory[i];
        if (item.id === itemId) {
          const take = Math.min(item.count, remaining);
          item.count -= take;
          remaining -= take;
          if (item.count <= 0) {
            this.state.inventory.splice(i, 1);
            i--;
          }
          if (remaining <= 0) break;
        }
      }
      if (itemId === "ammo") this.syncAmmo();
      this.updateWeight();
      return remaining === 0;
    },
    destroyItem: function(invIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.inventory || !this.state.inventory[invIndex]) return;
      const item = this.state.inventory[invIndex];
      if (item.id === "fists" || item.id === "vault_suit" || item.id === "camp_kit") {
        UI.log("Das ist ein permanenter Gegenstand.", "text-gray-500");
        return;
      }
      const def = this.items[item.id];
      let name = item.props && item.props.name ? item.props.name : item.name || def.name;
      this.state.inventory.splice(invIndex, 1);
      if (item.id === "ammo") this.syncAmmo();
      UI.log(`${name} weggeworfen.`, "text-red-500 italic");
      this.updateWeight();
      UI.update();
      if (this.state.view === "inventory") UI.renderInventory();
      this.saveGame();
    },
    scrapItem: function(invIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.inventory || !this.state.inventory[invIndex]) return;
      const item = this.state.inventory[invIndex];
      if (item.id === "fists" || item.id === "vault_suit" || item.id === "camp_kit") {
        UI.log("Dieses Objekt kann nicht zerlegt werden!", "text-red-500");
        return;
      }
      if (this.state.view !== "crafting") {
        UI.log("Zerlegen nur an einer Werkbank möglich!", "text-red-500");
        return;
      }
      if (item.id === "junk_metal") {
        UI.log("Das ist bereits Schrott.", "text-orange-500");
        return;
      }
      const def = this.items[item.id];
      if (!def) return;
      let name = item.props && item.props.name ? item.props.name : item.name || def.name;
      let value = def.cost || 5;
      if (item.isLegendary) value *= 2;
      let scrapAmount = Math.max(1, Math.floor(value / 10));
      const perkLvl = this.getPerkLevel("scrapper");
      if (perkLvl > 0) scrapAmount += perkLvl;
      const outputs = [{ id: "junk_metal", count: scrapAmount }];
      const screwChance = 0.3 + perkLvl * 0.15;
      const isComplex = def.type === "weapon" || def.type === "junk" || def.type === "tool";
      if (isComplex && Math.random() < screwChance) {
        let screws = Math.max(1, Math.floor(value / 50));
        if (perkLvl >= 2 && Math.random() < 0.4) screws *= 2;
        outputs.push({ id: "screws", count: screws });
      }
      const plasticChance = 0.2 + perkLvl * 0.15;
      if (value >= 100 && Math.random() < plasticChance) {
        outputs.push({ id: "plastic", count: perkLvl >= 3 ? 2 : 1 });
      }
      const probe = this.state.inventory.map((entry) => ({ ...entry }));
      if (probe[invIndex].count > 1) probe[invIndex].count--;
      else probe.splice(invIndex, 1);
      for (const output of outputs) {
        const limit2 = this.getStackLimit(output.id);
        let rest = output.count;
        for (const entry of probe) {
          if (entry.id !== output.id || !this.istEinfacherStapel(entry)) continue;
          const n = Math.min(rest, Math.max(0, limit2 - entry.count));
          entry.count += n;
          rest -= n;
        }
        while (rest > 0) {
          if (probe.length >= this.getMaxSlots()) {
            UI.log("Nicht genug Platz für die Materialien.", "text-red-500");
            return;
          }
          const n = Math.min(limit2, rest);
          probe.push({ id: output.id, count: n });
          rest -= n;
        }
      }
      if (item.count > 1) item.count--;
      else this.state.inventory.splice(invIndex, 1);
      for (const output of outputs) this.addToInventory(output.id, output.count);
      let msg = `Zerlegt: ${name} -> ${scrapAmount}x Schrott`;
      for (const output of outputs.slice(1)) msg += `, ${output.count}x ${this.items[output.id].name}`;
      UI.log(msg, "text-orange-400 font-bold");
      this.updateWeight();
      UI.update();
      if (typeof UI.renderCrafting === "function") UI.renderCrafting("scrap");
      this.saveGame();
    },
    craftItem: function(recipeId) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const recipe = this.recipes.find((r) => r.id === recipeId);
      if (!recipe) return;
      if (this.state.lvl < recipe.lvl) {
        UI.log(`Benötigt Level ${recipe.lvl}!`, "text-red-500");
        return;
      }
      const danach = this.state.inventory.map((item) => ({ ...item }));
      for (const [reqId, needed] of Object.entries(recipe.req)) {
        let rest = needed;
        for (let i = 0; i < danach.length && rest > 0; i++) {
          const item = danach[i];
          if (item.id !== reqId) continue;
          const take = Math.min(item.count, rest);
          item.count -= take;
          rest -= take;
          if (item.count <= 0) {
            danach.splice(i, 1);
            i--;
          }
        }
        if (rest > 0) {
          UI.log(`Material fehlt: ${(this.items[reqId] || {}).name || reqId}`, "text-red-500");
          return;
        }
      }
      const outputId = recipe.out === "AMMO" ? "ammo" : recipe.out;
      const limit2 = this.getStackLimit(outputId);
      const frei = danach.filter((i) => i.id === outputId && this.istEinfacherStapel(i)).reduce((n, i) => n + Math.max(0, limit2 - i.count), 0);
      const slots = Math.max(0, this.getMaxSlots() - danach.length);
      if (recipe.count > frei + slots * limit2 || outputId === "camp_kit" && danach.some((i) => i.id === "camp_kit")) {
        UI.log("Nicht genug Platz für das hergestellte Item.", "text-red-500");
        return;
      }
      for (const [reqId, needed] of Object.entries(recipe.req)) this.removeFromInventory(reqId, needed);
      this.addToInventory(outputId, recipe.count);
      UI.log(`Hergestellt: ${recipe.count}x ${recipe.out === "AMMO" ? "Munition" : this.items[recipe.out].name}`, "text-green-400 font-bold");
      if (typeof Game.updateQuestProgress === "function" && recipe.out !== "AMMO") {
        Game.updateQuestProgress("collect", recipe.out, recipe.count);
      }
      if (typeof Game.updateQuestProgress === "function" && recipe.type === "cooking") {
        Game.updateQuestProgress("cook", "any", 1);
      }
      this.updateWeight();
      this.saveGame();
      if (typeof UI.update === "function") UI.update();
      if (recipe.type === "cooking") {
        if (typeof UI.renderCampCooking === "function") UI.renderCampCooking();
      } else {
        if (typeof UI !== "undefined") UI.renderCrafting();
      }
    },
    unequipItem: function(slot) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.equip[slot]) return;
      const item = this.state.equip[slot];
      if (item.id === "fists" || item.id === "vault_suit" || item.name === "Fäuste" || item.name === "Vault-Anzug") {
        UI.log("Das gehört zu deiner Grundausstattung.", "text-gray-500");
        return;
      }
      if (this.getUsedSlots() >= this.getMaxSlots()) {
        UI.log("Inventar voll! Ablegen nicht möglich.", "text-red-500");
        return;
      }
      let itemToAdd = item._fromInv || item.id;
      if (item.uid || item.isLegendary) {
        const { _fromInv, ...rest } = item;
        itemToAdd = rest;
        itemToAdd.count = 1;
      } else {
        if (!itemToAdd && item.id) itemToAdd = item.id;
        let objToAdd = itemToAdd;
        if (!item._fromInv && item.props) objToAdd = { id: item.id, count: 1, props: item.props };
        else if (typeof itemToAdd === "string") objToAdd = { id: itemToAdd, count: 1 };
        itemToAdd = objToAdd;
      }
      this.state.inventory.push(itemToAdd);
      if (slot === "weapon") {
        const fists = this.items["fists"] ? { ...this.items["fists"] } : { id: "fists", name: "Fäuste", baseDmg: 2, type: "weapon" };
        this.state.equip.weapon = fists;
        UI.log(`${item.name || "Waffe"} abgelegt. Du nutzt nun deine Fäuste.`, "text-yellow-400");
      } else if (slot === "body") {
        const suit = this.items["vault_suit"] ? { ...this.items["vault_suit"] } : { id: "vault_suit", name: "Vault-Anzug", def: 1, type: "body" };
        this.state.equip.body = suit;
        UI.log(`${item.name || "Rüstung"} abgelegt. Du trägst wieder deinen Vault-Anzug.`, "text-blue-400");
      } else {
        this.state.equip[slot] = null;
        UI.log(`${item.name || "Item"} abgelegt.`, "text-yellow-400");
      }
      this.recalcStats();
      this.updateWeight();
      if (typeof UI !== "undefined") {
        if (this.state.view === "char" && typeof UI.renderStats === "function") UI.renderStats(Game.state.charTab || "stats");
        if (this.state.view === "inventory") UI.renderInventory();
      }
      this.saveGame();
    },
    useItem: function(invIndexOrId, mode = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      let invItem, index;
      if (typeof invIndexOrId === "string") {
        index = this.state.inventory.findIndex((i) => i.id === invIndexOrId);
      } else {
        index = invIndexOrId;
      }
      if (index === -1 || !this.state.inventory[index]) return;
      invItem = this.state.inventory[index];
      const itemDef = this.items[invItem.id];
      if (itemDef.type === "back") {
        const slot = "back";
        let oldEquip = this.state.equip[slot];
        this.state.inventory.splice(index, 1);
        if (oldEquip) {
          if (oldEquip.uid || oldEquip.isLegendary) {
            const { _fromInv, ...rest } = oldEquip;
            const oldItem = { ...rest, count: 1, isNew: true };
            this.state.inventory.push(oldItem);
          } else {
            const oldItem = { id: oldEquip.id, count: 1, props: oldEquip.props, isNew: true };
            this.state.inventory.push(oldItem);
          }
        }
        this.state.equip[slot] = { ...itemDef, ...invItem, count: 1 };
        UI.log(`Rucksack angelegt: ${invItem.name || itemDef.name}`, "text-yellow-400");
        if (this.getUsedSlots() > this.getMaxSlots()) UI.log("WARNUNG: Überladen!", "text-red-500 blink-red");
        this.updateWeight();
        UI.update();
        if (this.state.view === "inventory") UI.renderInventory();
        this.saveGame();
        return;
      }
      if (invItem.id === "camp_kit") {
        this.deployCamp(index);
        return;
      }
      if (itemDef.raw) {
        const healAmt = itemDef.raw.heal || 0;
        const radAmt = itemDef.raw.rad || 0;
        const effectiveMax = this.state.maxHp - (this.state.rads || 0);
        if (this.state.hp >= effectiveMax && radAmt > 0) {
          UI.log("Du bist satt - roh essen wuerde nur verstrahlen.", "text-gray-500");
          return;
        }
        this.state.hp = Math.min(effectiveMax, this.state.hp + healAmt);
        UI.log(`Roh gegessen: ${itemDef.name} (+${healAmt} HP, +${radAmt} RAD)`, "text-orange-300");
        this.removeFromInventory(invItem.id, 1);
        this.addRadiation(radAmt);
        this.updateWeight();
        UI.update();
        if (this.state.view === "inventory") UI.renderInventory();
        this.saveGame();
        return;
      }
      if (invItem.id === "nuka_cola") {
        const effectiveMax = this.state.maxHp - (this.state.rads || 0);
        this.state.hp = Math.min(this.state.hp + itemDef.val, effectiveMax);
        this.state.caps += 1;
        this.addRadiation(5);
        UI.log("Nuka Cola: Erfrischend... und strahlend.", "text-blue-400");
        this.removeFromInventory("nuka_cola", 1);
        UI.update();
        if (this.state.view === "inventory") UI.renderInventory();
        this.saveGame();
        return;
      }
      if (invItem.id === "radaway") {
        this.addRadiation(-50);
        UI.log("RadAway verwendet. Strahlung sinkt.", "text-green-300 font-bold");
        this.removeFromInventory("radaway", 1);
        UI.update();
        return;
      }
      if (itemDef.type === "blueprint") {
        if (!this.state.knownRecipes.includes(itemDef.recipeId)) {
          this.state.knownRecipes.push(itemDef.recipeId);
          UI.log(`Gelernt: ${itemDef.name}`, "text-cyan-400 font-bold");
          invItem.count--;
          if (invItem.count <= 0) this.state.inventory.splice(index, 1);
        } else {
          UI.log("Du kennst diesen Bauplan bereits.", "text-gray-500");
        }
        return;
      } else if (itemDef.type === "consumable") {
        if (itemDef.effect === "heal" || itemDef.effect === "heal_rad" || itemDef.effect === "buff") {
          let healAmt = itemDef.val || 0;
          const medicLvl = this.getPerkLevel("medic");
          if (medicLvl > 0 && healAmt > 0) {
            const bonus = 1 + medicLvl * 0.2;
            healAmt = Math.floor(healAmt * bonus);
          }
          const effectiveMax = this.state.maxHp - (this.state.rads || 0);
          if (itemDef.effect === "heal" && this.state.hp >= effectiveMax) {
            UI.log("Gesundheit voll.", "text-gray-500");
            return;
          }
          let countToUse = 1;
          if (mode === "max" && healAmt > 0) {
            const missing = effectiveMax - this.state.hp;
            if (missing > 0) {
              countToUse = Math.ceil(missing / healAmt);
              if (countToUse > invItem.count) countToUse = invItem.count;
            } else {
              countToUse = 0;
            }
          }
          if (countToUse > 0) {
            const totalHeal = healAmt * countToUse;
            if (totalHeal > 0) this.state.hp = Math.min(effectiveMax, this.state.hp + totalHeal);
            if (itemDef.effect === "heal_rad" && itemDef.rad) {
              this.addRadiation(itemDef.rad * countToUse);
            }
            if (itemDef.effect === "buff") {
              this.applyBuff(itemDef);
            } else {
              UI.log(`Verwendet: ${countToUse}x ${itemDef.name} (+${totalHeal} HP)`, "text-blue-400");
            }
            this.removeFromInventory(invItem.id, countToUse);
          }
        }
      } else {
        const validSlots = ["weapon", "body", "head", "legs", "feet", "arms"];
        if (validSlots.includes(itemDef.type)) {
          const slot = itemDef.slot || itemDef.type;
          let oldEquip = this.state.equip[slot];
          if (oldEquip && oldEquip.id !== "fists" && oldEquip.id !== "vault_suit") {
            if (oldEquip._fromInv) this.state.inventory.push(oldEquip._fromInv);
            else {
              if (oldEquip.uid) {
                const { _fromInv, ...rest } = oldEquip;
                this.state.inventory.push({ ...rest, count: 1, isNew: true });
              } else {
                const oldKey = Object.keys(this.items).find((k) => this.items[k].name === oldEquip.name);
                if (oldKey) this.state.inventory.push({ id: oldKey, count: 1, isNew: true });
              }
            }
          }
          this.state.inventory.splice(index, 1);
          const equipObject = { ...itemDef, ...invItem, _fromInv: invItem, count: 1 };
          this.state.equip[slot] = equipObject;
          const displayName = invItem.name || itemDef.name;
          UI.log(`Ausgerüstet: ${displayName}`, "text-yellow-400");
          this.recalcStats();
          const effectiveMax = this.state.maxHp - (this.state.rads || 0);
          if (this.state.hp > effectiveMax) this.state.hp = effectiveMax;
        }
      }
      this.updateWeight();
      UI.update();
      if (this.state.view === "inventory") UI.renderInventory();
      this.saveGame();
    },
    switchToBestMelee: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const oldWeapon = this.state.equip.weapon;
      const oldName = oldWeapon && oldWeapon.name && oldWeapon.id !== "fists" ? oldWeapon.props?.name || oldWeapon.name : "Fernkampfwaffe";
      if (!this.state.inventory || this.state.inventory.length === 0) {
        const fists = this.items["fists"] ? { ...this.items["fists"] } : { id: "fists", name: "Fäuste", baseDmg: 2, type: "weapon" };
        this.state.equip.weapon = fists;
        UI.log("Waffe abgelegt. Nutze Fäuste.", "text-red-500 font-bold");
        if (typeof UI.update === "function") UI.update();
        return;
      }
      let bestWeapon = null;
      let bestDmg = -1;
      let bestIndex = -1;
      this.state.inventory.forEach((item, idx) => {
        const def = this.items[item.id];
        if (!def) return;
        const type = def.type ? def.type.toLowerCase() : "";
        const isWeaponType = type === "weapon" || type === "melee" || type === "weapon_melee" || type.includes("weapon");
        const needsAmmo = (item.ammoType || def.ammoType) && (item.ammoType || def.ammoType) !== "none";
        if (isWeaponType && !needsAmmo) {
          let dmg = def.baseDmg || def.dmg || item.dmg || 0;
          if (item.props && item.props.dmgMult) dmg *= item.props.dmgMult;
          if (dmg > bestDmg) {
            bestDmg = dmg;
            bestWeapon = item;
            bestIndex = idx;
          }
        }
      });
      if (bestWeapon) {
        this.useItem(bestIndex);
        const newName = bestWeapon.name || bestWeapon.props?.name || this.items[bestWeapon.id].name;
        UI.log(`${newName} wurde statt ${oldName} angelegt (Munition leer)`, "text-yellow-400 blink-red");
      } else {
        const fists = this.items["fists"] ? { ...this.items["fists"] } : { id: "fists", name: "Fäuste", baseDmg: 2, type: "weapon" };
        this.state.equip.weapon = fists;
        UI.log("Keine Nahkampfwaffe gefunden! Du kämpfst mit Fäusten!", "text-red-500");
      }
      if (typeof UI.update === "function") UI.update();
    },
    // Die Belohnung des Glücksspiels liegt in game_char_logic.js (dort mit
    // klaren Stufen und ohne Zufalls-Abbruch). Die frühere Fassung an dieser
    // Stelle war durch die Ladereihenfolge wirkungslos und ist entfernt.
    // Die wiederverwendbare Erzeugung legendärer Waffen steht unten in
    // createLegendaryItem() und wird von beiden Wegen genutzt.
    createLegendaryItem: function(baseId = null) {
      const bases = ["pipe_pistol", "hunting_rifle", "shotgun", "machete", "super_sledge"];
      if (!baseId) baseId = bases[Math.floor(Math.random() * bases.length)];
      const baseItem = this.items[baseId];
      if (!baseItem) return;
      const prefixes = [
        { name: "Brutale", dmgMod: 1.3, desc: "+30% Schaden" },
        { name: "Doppelschuss", dmgMod: 1.5, ammoMod: 2, desc: "Doppelter Schaden, doppelter Verbrauch" },
        { name: "Vampir", hpDrain: 5, desc: "Heilt 5 TP pro Treffer" },
        { name: "Atomare", dmgMod: 1.2, rads: 5, desc: "Verstrahlt den Gegner" },
        { name: "Leichte", weightMod: 0.5, desc: "50% weniger Gewicht" }
      ];
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const legendaryItem = JSON.parse(JSON.stringify(baseItem));
      legendaryItem.id = baseId;
      legendaryItem.uid = "LEGEND_" + Date.now();
      legendaryItem.name = `${prefix.name} ${baseItem.name} ★`;
      legendaryItem.isLegendary = true;
      legendaryItem.desc = prefix.desc;
      const basisSchaden = baseItem.baseDmg || baseItem.dmg || 1;
      const basisWert = baseItem.cost || baseItem.value || 10;
      legendaryItem.value = basisWert * 5;
      if (prefix.dmgMod) legendaryItem.dmg = Math.floor(basisSchaden * prefix.dmgMod);
      else delete legendaryItem.dmg;
      legendaryItem.ammoType = baseItem.ammoType;
      if (prefix.ammoMod) legendaryItem.ammoCost = (baseItem.ammoCost || 1) * prefix.ammoMod;
      else legendaryItem.ammoCost = baseItem.ammoCost || 1;
      if (prefix.hpDrain) legendaryItem.effectHeal = prefix.hpDrain;
      if (prefix.rads) legendaryItem.effectRad = prefix.rads;
      if (prefix.weightMod) legendaryItem.weight = (baseItem.weight || 1) * prefix.weightMod;
      this.addToInventory(legendaryItem, 1);
      return legendaryItem;
    },
    // Legt einen Buff aus einem Verbrauchsgut an. Vorher schrieb useItem nur
    // "(Effekte noch WIP)" ins Log und verbrauchte das Item - Buffout, Jet,
    // Rad-X und Stealth Boy (zusammen 310 KK Ladenwert) hatten keine Wirkung
    // (docs/BALANCE_BEFUNDE.md, B3).
    applyBuff: function(itemDef) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return false;
      if (!this.state.buffs) this.state.buffs = [];
      const bonus = itemDef.bonus || {};
      if (Object.keys(bonus).length === 0) return false;
      const sekunden = itemDef.duration || 1800;
      const vorhanden = this.state.buffs.find((b) => b.id === itemDef.id);
      if (vorhanden) {
        vorhanden.expires = Date.now() + sekunden * 1e3;
      } else {
        this.state.buffs.push({ id: itemDef.id, name: itemDef.name, bonus, expires: Date.now() + sekunden * 1e3 });
      }
      const beschreibung = Object.entries(bonus).map(([k, v]) => `${k}+${v}`).join(", ");
      const minuten = Math.round(sekunden / 60);
      UI.log(`${itemDef.name}: ${beschreibung} für ${minuten} Min.`, "text-pink-400 font-bold");
      this.recalcStats();
      return true;
    },
    // Summe aller noch laufenden Buffs für einen Schlüssel.
    buffBonus: function(key6) {
      if (!this.state || !Array.isArray(this.state.buffs)) return 0;
      const jetzt = Date.now();
      let summe = 0;
      for (const buff of this.state.buffs) {
        if (!buff || !buff.bonus) continue;
        if (buff.expires && buff.expires <= jetzt) continue;
        if (typeof buff.bonus[key6] === "number") summe += buff.bonus[key6];
      }
      return summe;
    },
    // Abgelaufene Buffs entfernen. Wird von getStat und recalcStats gerufen,
    // damit kein Zeitgeber nötig ist.
    pruneBuffs: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !Array.isArray(this.state.buffs)) return false;
      const jetzt = Date.now();
      const vorher = this.state.buffs.length;
      this.state.buffs = this.state.buffs.filter((b) => !b.expires || b.expires > jetzt);
      return this.state.buffs.length !== vorher;
    },
    // Anzeige des zuletzt erzeugten legendären Items
    announceLegendary: function(legendaryItem) {
      UI.log("LEGENDÄRES ITEM ERHALTEN!", "text-yellow-400 font-bold animate-pulse");
      if (typeof UI.showItemOverlay === "function") UI.showItemOverlay(legendaryItem);
    },
    updateWeight: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.player) return;
      let w = 0;
      if (this.state.inventory) {
        this.state.inventory.forEach((i) => {
          const weight = i.weight !== void 0 ? i.weight : this.items[i.id] ? this.items[i.id].weight : 0;
          w += weight * (i.count || 1);
        });
      }
      this.state.player.carryWeight = Math.floor(w * 10) / 10;
    }
  });
  Game.addItem = Game.addToInventory;

  // src/game/game_world_logic.js
  Object.assign(Game, {
    getCampUpgradeCost: function(currentLevel) {
      switch (currentLevel) {
        case 1:
          return { id: "junk_metal", count: 25, name: "Schrott" };
        case 2:
          return { id: "cloth", count: 10, name: "Stoff" };
        case 3:
          return { id: "duct_tape", count: 5, name: "Klebeband" };
        case 4:
          return { id: "screws", count: 10, name: "Schrauben" };
        case 5:
          return { id: "gears", count: 10, name: "Zahnräder" };
        case 6:
          return { id: "adhesive", count: 5, name: "Kleber" };
        case 7:
          return { id: "springs", count: 5, name: "Federn" };
        case 8:
          return { id: "circuit", count: 5, name: "Schaltkreise" };
        case 9:
          return { id: "nuclear_mat", count: 3, name: "Nukleares Material" };
        default:
          return null;
      }
    },
    deployCamp: function(invIndex, confirmed2 = false) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.state.camp) {
        UI.log("Lager existiert bereits!", "text-red-500");
        return;
      }
      if ((this.state.zone || "").includes("Stadt") || this.state.dungeonLevel > 0) {
        UI.log("Hier nicht möglich!", "text-red-500");
        return;
      }
      if (!Array.isArray(this.state.inventory) || !this.state.inventory.some((item) => item.id === "camp_kit" && (item.count || 0) > 0)) {
        UI.log("Du benötigst einen Zelt-Bausatz.", "text-red-500");
        return;
      }
      if (!confirmed2) {
        if (typeof UI !== "undefined" && UI.els.dialog) {
          UI.els.dialog.style.display = "flex";
          UI.els.dialog.innerHTML = `
                    <div class="bg-black/95 border-2 border-yellow-400 p-6 rounded-lg shadow-[0_0_20px_#ffd700] text-center max-w-sm pointer-events-auto relative z-50">
                        <div class="text-4xl mb-4">⛺</div>
                        <h3 class="text-xl font-bold text-yellow-400 mb-2">LAGER ERRICHTEN?</h3>
                        <p class="text-gray-300 text-sm mb-6 leading-relaxed">Der Aufbau ist kostenlos. Der Bausatz bleibt wiederverwendbar im Inventar.</p>
                        <div class="flex gap-4 justify-center">
                            <button onclick="Game.deployCamp(null, true); UI.els.dialog.style.display='none'; UI.els.dialog.innerHTML='';" class="border-2 border-green-500 bg-green-900/40 text-green-400 px-6 py-2 rounded font-bold hover:bg-green-500 hover:text-black transition-all">BAUEN</button>
                            <button onclick="UI.els.dialog.style.display='none'; UI.els.dialog.innerHTML='';" class="border-2 border-red-500 bg-red-900/40 text-red-400 px-6 py-2 rounded font-bold hover:bg-red-500 hover:text-black transition-all">ABBRECHEN</button>
                        </div>
                    </div>
                 `;
        }
        return;
      }
      const startLevel = this.state.savedCampLevel || 1;
      this.state.camp = {
        sector: { x: this.state.sector.x, y: this.state.sector.y },
        x: this.state.player.x,
        y: this.state.player.y,
        level: startLevel,
        storage: this.state.savedCampStorage || []
      };
      this.state.savedCampStorage = null;
      UI.log(`Lager aufgeschlagen! (Stufe ${startLevel})`, "text-green-400 font-bold");
      if (typeof this.updateQuestProgress === "function") this.updateQuestProgress("camp", "deploy", 1);
      UI.switchView("camp");
      this.saveGame();
    },
    packCamp: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.camp) return;
      this.state.savedCampLevel = this.state.camp.level;
      this.state.savedCampStorage = this.state.camp.storage || [];
      this.state.camp = null;
      UI.log(`Lager eingepackt. (Level ${this.state.savedCampLevel} gesichert)`, "text-yellow-400");
      UI.switchView("map");
      this.saveGame();
    },
    upgradeCamp: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state.camp) return;
      const lvl = this.state.camp.level;
      if (lvl >= 10) {
        UI.log("Lager ist bereits auf Maximalstufe (10)!", "text-yellow-400");
        return;
      }
      const cost = this.getCampUpgradeCost(lvl);
      if (!cost) {
        UI.log("Kein weiteres Upgrade verfügbar.", "text-gray-500");
        return;
      }
      const totalOwned = this.state.inventory.reduce((sum, item) => {
        return item.id === cost.id ? sum + item.count : sum;
      }, 0);
      if (totalOwned < cost.count) {
        UI.log(`Upgrade benötigt: ${cost.count}x ${cost.name}`, "text-red-500");
        return;
      }
      let remainingCost = cost.count;
      for (let i = 0; i < this.state.inventory.length; i++) {
        if (remainingCost <= 0) break;
        const item = this.state.inventory[i];
        if (item.id === cost.id) {
          const take = Math.min(item.count, remainingCost);
          item.count -= take;
          remainingCost -= take;
        }
      }
      this.state.inventory = this.state.inventory.filter((i) => i.count > 0);
      this.state.camp.level++;
      UI.log(`Lager verbessert auf Stufe ${this.state.camp.level}!`, "text-green-400 font-bold animate-pulse");
      this.saveGame();
      if (typeof UI.renderCamp === "function") UI.renderCamp();
    },
    // --- Lagerschrank ---
    // Das Lager war eine Basisfunktion: schlafen, kochen, ausbauen. Der
    // Schrank ist der erste echte Ausbau - Stauraum, der mit der Stufe
    // waechst. Er loest das eigentliche Problem des Lagers: das Inventar ist
    // eng (10 + STR + Rucksack), und wer Beute sammelt, muss unterwegs
    // wegwerfen. Bisher half das Lager dabei nicht.
    getCampStorageSlots: function() {
      if (!this.state || !this.state.camp) return 0;
      const lvl = this.state.camp.level || 1;
      return 10 + (lvl - 1) * 5;
    },
    getCampStorage: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.camp) return [];
      if (!Array.isArray(this.state.camp.storage)) this.state.camp.storage = [];
      return this.state.camp.storage;
    },
    getCampStorageUsed: function() {
      return this.getCampStorage().length;
    },
    // Nur ganz einfache Stapel zusammenlegen; Sonderdaten bleiben erhalten.
    campEinfach: function(item) {
      return Object.keys(item).every((k) => ["id", "count", "isNew"].includes(k));
    },
    storeInCamp: function(invIndex, amount) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.camp) return false;
      const item = this.state.inventory[invIndex];
      if (!item) return false;
      if (item.id === "camp_kit") {
        UI.log("Der wiederverwendbare Zelt-Bausatz bleibt im Rucksack.", "text-yellow-400");
        return false;
      }
      const menge = amount === void 0 ? item.count : Math.min(item.count, Math.floor(Number(amount)));
      if (!Number.isFinite(menge) || menge <= 0) return false;
      const lager = this.getCampStorage();
      const vorhanden = this.getStackLimit(item.id) > 1 && this.campEinfach(item) ? lager.find((e) => e.id === item.id && this.campEinfach(e)) : null;
      if (!vorhanden && lager.length >= this.getCampStorageSlots()) {
        UI.log("Lagertruhe ist voll!", "text-red-500 font-bold");
        return false;
      }
      if (vorhanden) vorhanden.count += menge;
      else lager.push(JSON.parse(JSON.stringify({ ...item, count: menge })));
      item.count -= menge;
      if (item.count <= 0) this.state.inventory.splice(invIndex, 1);
      UI.log(`${menge}x ${item.name || this.items[item.id] && this.items[item.id].name || item.id} eingelagert.`, "text-green-300");
      this.updateWeight();
      if (typeof UI.update === "function") UI.update();
      this.saveGame();
      return true;
    },
    takeFromCamp: function(storageIndex, amount) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.camp) return false;
      const lager = this.getCampStorage();
      const item = lager[storageIndex];
      if (!item) return false;
      const menge = amount === void 0 ? item.count : Math.min(item.count, Math.floor(Number(amount)));
      if (!Number.isFinite(menge) || menge <= 0) return false;
      const inventar = this.state.inventory;
      const limit2 = this.getStackLimit(item.id);
      const einfach = this.campEinfach(item);
      const stapel = einfach ? inventar.filter((e) => e.id === item.id && this.campEinfach(e) && e.count < limit2) : [];
      const freiImStapel = stapel.reduce((n, e) => n + Math.max(0, limit2 - e.count), 0);
      const fehlend = Math.max(0, menge - freiImStapel);
      const neuePlaetze = Math.ceil(fehlend / limit2);
      if (inventar.length + neuePlaetze > this.getMaxSlots()) {
        UI.log("Inventar voll! Erst Platz schaffen.", "text-red-500");
        return false;
      }
      let rest = menge;
      for (const e of stapel) {
        const n = Math.min(rest, limit2 - e.count);
        e.count += n;
        rest -= n;
        if (!rest) break;
      }
      while (rest > 0) {
        const n = Math.min(rest, limit2);
        inventar.push(JSON.parse(JSON.stringify({ ...item, count: n })));
        rest -= n;
      }
      item.count -= menge;
      if (item.count <= 0) lager.splice(storageIndex, 1);
      UI.log(`${menge}x ${item.name || this.items[item.id] && this.items[item.id].name || item.id} entnommen.`, "text-green-300");
      this.updateWeight();
      if (typeof UI.update === "function") UI.update();
      this.saveGame();
      return true;
    },
    trinkWasser: function(type) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || this.state.isGameOver || !["b", "p"].includes(type)) return false;
      const dosis = type === "b" ? 5 : 10;
      this.addRadiation(dosis);
      if (!this.state.isGameOver) {
        const max = Math.max(0, this.state.maxHp - (this.state.rads || 0));
        const vorher = this.state.hp;
        this.state.hp = Math.min(max, this.state.hp + 20);
        UI.log(`Getrunken: +${Math.max(0, this.state.hp - vorher)} TP, Wasser ist verstrahlt.`, "text-green-300");
        UI.update();
      }
      this.saveGame();
      return true;
    },
    campSchlafVorschau: function() {
      if (!this.state || !this.state.camp || this.state.isGameOver) return null;
      const state = this.state;
      const dosis = this.strahlungsDosis(5, true);
      const radDanach = Math.min(state.maxHp, Math.max(0, (state.rads || 0) + dosis));
      const maxDanach = Math.max(0, state.maxHp - radDanach);
      const hpDanachRad = Math.min(state.hp, maxDanach);
      const toedlich = dosis > 0 && hpDanachRad <= 0;
      const lvl = state.camp.level || 1;
      const prozent = lvl >= 10 ? 100 : Math.min(100, 30 + (lvl - 1) * 8);
      const hpDanach = toedlich ? 0 : Math.min(maxDanach, hpDanachRad + Math.floor(maxDanach * prozent / 100));
      return { dosis, radDanach, maxDanach, hpDanach, toedlich };
    },
    restInCamp: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || !this.state.camp || this.state.isGameOver) return;
      const lvl = this.state.camp.level || 1;
      const dosis = this.strahlungsDosis(5, true);
      this.addRadiation(5);
      if (this.state.isGameOver) {
        this.saveGame(true);
        return;
      }
      const effectiveMax = this.state.maxHp - (this.state.rads || 0);
      let healPct = 30 + (lvl - 1) * 8;
      if (lvl >= 10) healPct = 100;
      if (healPct > 100) healPct = 100;
      const healAmount = Math.floor(effectiveMax * (healPct / 100));
      const oldHp = this.state.hp;
      this.state.hp = Math.min(effectiveMax, this.state.hp + healAmount);
      const healed = Math.floor(this.state.hp - oldHp);
      UI.log(`Geschlafen (Lager Stufe ${lvl}).`, "text-blue-300");
      UI.log(`Regeneration: ${healPct}% (+${healed} TP) / +${dosis} RADS`, "text-green-400 font-bold");
      UI.update();
      if (typeof UI.renderCamp === "function") UI.renderCamp();
      this.saveGame(true);
    },
    rest: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      const isSafe = this.state.view === "vault" || this.state.view === "city" || this.state.view === "clinic" || this.state.zone && (this.state.zone.includes("Vault") || this.state.zone.includes("Stadt") || this.state.zone.includes("City"));
      if (!isSafe) {
        this.addRadiation(10);
        UI.log("Ungeschützt geschlafen: +10 RADS", "text-red-500 font-bold");
      } else {
        UI.log("Sicher geschlafen. Kein RAD Zuwachs.", "text-green-400");
      }
      const effectiveMax = this.state.maxHp - (this.state.rads || 0);
      this.state.hp = effectiveMax;
      UI.log("Ausgeruht. HP voll (soweit möglich).", "text-blue-400");
      UI.update();
    },
    // Strahlungsdosis eines Feldes, mit Schutz verrechnet.
    //
    // getrennt von addRadiation, weil kleine Dosen sonst still verschwinden:
    // 4 RAD minus 20 Prozent Gasmaske sind 3,2, und Math.ceil macht daraus
    // wieder 4. Der Schutz waere bei jeder kleinen Dosis wirkungslos
    // (docs/BALANCE_BEFUNDE.md, Nachtrag WOLKEN). Deshalb wird der Rest
    // gesammelt und erst ab einem ganzen Punkt ausgezahlt.
    strahlungsDosis: function(amount, vorschau = false) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state || amount <= 0) return amount;
      const perkLvl = this.getPerkLevel("rad_resistant");
      let reduction = perkLvl * 0.1;
      const resistenz = this.equipBonus("RAD_RESIST") + (typeof this.buffBonus === "function" ? this.buffBonus("RAD_RESIST") : 0);
      const schutz = this.equipBonus("RAD");
      reduction += resistenz / 100;
      reduction += schutz / 100;
      reduction = Math.min(0.9, reduction);
      const rest = amount * (1 - reduction);
      const ganz = Math.floor(rest);
      let radRest = (this.state.radRest || 0) + (rest - ganz);
      const extra = Math.floor(radRest);
      radRest -= extra;
      if (!vorschau) this.state.radRest = radRest;
      return ganz + extra;
    },
    addRadiation: function(amount) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      if (typeof this.state.rads === "undefined") this.state.rads = 0;
      let finalAmount = amount;
      if (amount > 0 && typeof this.strahlungsDosis === "function") {
        finalAmount = this.strahlungsDosis(amount);
      }
      this.state.rads = Math.min(this.state.maxHp, Math.max(0, this.state.rads + finalAmount));
      if (finalAmount > 0) UI.log(`+${finalAmount} RADS!`, "text-red-500 font-bold animate-pulse");
      else if (finalAmount < 0) UI.log(`${Math.abs(finalAmount)} RADS entfernt.`, "text-green-300");
      const effectiveMax = this.state.maxHp - this.state.rads;
      if (this.state.hp > effectiveMax) {
        this.state.hp = effectiveMax;
      }
      if (this.state.hp <= 0 && finalAmount > 0) {
        this.state.hp = 0;
        this.state.isGameOver = true;
        if (UI && UI.showGameOver) UI.showGameOver();
      }
      UI.update();
    },
    heal: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.state.caps >= 25) {
        this.state.caps -= 25;
        this.state.rads = 0;
        this.state.hp = this.state.maxHp;
        UI.log("BEHANDLUNG ERFOLGREICH.", "text-green-400 font-bold");
        UI.update();
        setTimeout(() => {
          if (Game.state.view === "clinic") {
            if (typeof UI.renderCity === "function") UI.renderCity();
          }
        }, 1500);
      } else {
        UI.log("Zu wenig Kronkorken.", "text-red-500");
      }
    },
    buyAmmo: function(qty) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.buyItem("ammo", qty);
    },
    // Munition lagert je Sorte. 'ammoStock' bleibt als alter Schluessel
    // bestehen, damit vorhandene Spielstaende nicht leer dastehen.
    ammoStockOf: function(id7) {
      const shop = Game.state && Game.state.shop || {};
      if (shop.ammoStockByType && shop.ammoStockByType[id7] !== void 0) return shop.ammoStockByType[id7];
      if (id7 === "ammo") return shop.ammoStock || 0;
      return 0;
    },
    addAmmoStock: function(id7, amount) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!Game.state.shop) Game.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 1e3 };
      if (!Game.state.shop.ammoStockByType) Game.state.shop.ammoStockByType = {};
      const current = this.ammoStockOf(id7);
      Game.state.shop.ammoStockByType[id7] = current + amount;
      if (id7 === "ammo") Game.state.shop.ammoStock = Game.state.shop.ammoStockByType[id7];
    },
    // Charisma-Rabatt beim Kauf und Aufschlag beim Verkauf. CHA war der
    // einzige SPECIAL-Wert ohne jede Wirkung (docs/BALANCE_BEFUNDE.md, B5).
    // Ein Prozent je Punkt, gedeckelt auf 25 Prozent - sonst wäre CHA 10
    // ein Freifahrtschein.
    charismaFaktor: function(richtung) {
      const cha = typeof this.getStat === "function" ? this.getStat("CHA") : 5;
      const stufe = Math.max(-5, Math.min(25, cha - 1));
      if (richtung === "verkaufen") return 1 + stufe / 100;
      return 1 - stufe / 100;
    },
    buyItem: function(id7, qtyMode = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (id7 === "camp_kit" && this.state.inventory.some((i) => i.id === "camp_kit")) {
        if (typeof UI !== "undefined") UI.error("Du hast bereits einen Zelt-Bausatz.");
        return;
      }
      const item = Game.items[id7];
      if (!item) {
        if (typeof UI !== "undefined") UI.error("Error: " + id7);
        return;
      }
      let stock = 0;
      let pricePerUnit = item.cost;
      let itemsPerUnit = 1;
      if (item.type === "ammo") {
        stock = this.ammoStockOf(id7);
        itemsPerUnit = 10;
        pricePerUnit = (item.cost || 1) * 10;
      } else {
        stock = this.state.shop.stock && this.state.shop.stock[id7] !== void 0 ? this.state.shop.stock[id7] : 0;
      }
      if (pricePerUnit > 0) {
        pricePerUnit = Math.max(1, Math.round(pricePerUnit * this.charismaFaktor("kaufen")));
      }
      if (stock < itemsPerUnit) {
        if (typeof UI !== "undefined") UI.error("Händler hat das nicht mehr.");
        return;
      }
      let packsToBuy = 1;
      if (typeof qtyMode === "number") packsToBuy = qtyMode;
      else if (qtyMode === "max") {
        const maxAffordable = Math.floor(Game.state.caps / pricePerUnit);
        const maxInStock = Math.floor(stock / itemsPerUnit);
        packsToBuy = Math.min(maxAffordable, maxInStock);
        if (packsToBuy > 100) packsToBuy = 100;
        if (packsToBuy < 1) packsToBuy = 1;
      }
      const totalCost = packsToBuy * pricePerUnit;
      const totalItemsReceived = packsToBuy * itemsPerUnit;
      if (totalItemsReceived > stock) {
        if (typeof UI !== "undefined") UI.error("Nicht genug auf Lager.");
        return;
      }
      if (Game.state.caps < totalCost) {
        if (typeof UI !== "undefined") UI.error("Nicht genug Kronkorken!");
        return;
      }
      {
        const limit2 = this.getStackLimit(id7);
        const stapelFrei = this.state.inventory.filter((i) => i.id === id7 && this.istEinfacherStapel(i)).reduce((sum, i) => sum + Math.max(0, limit2 - i.count), 0);
        const slotsFrei = Math.max(0, this.getMaxSlots() - this.getUsedSlots());
        if (totalItemsReceived > stapelFrei + slotsFrei * limit2) {
          if (typeof UI !== "undefined") UI.error("Nicht genug Platz für den Einkauf.");
          return;
        }
      }
      Game.state.caps -= totalCost;
      Game.state.shop.merchantCaps += totalCost;
      if (item.type === "ammo") this.addAmmoStock(id7, -totalItemsReceived);
      else Game.state.shop.stock[id7] -= packsToBuy;
      Game.addToInventory(id7, totalItemsReceived);
      if (typeof UI !== "undefined") {
        UI.log(`Gekauft: ${packsToBuy}x ${itemsPerUnit > 1 ? "Paket " : ""}${item.name} (-${totalCost} KK).`);
        if (Game.state.view === "shop") UI.renderShop("buy");
      }
      Game.saveGame();
    },
    sellItem: function(invIndex, qtyMode = 1) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const entry = Game.state.inventory[invIndex];
      if (!entry) return;
      if (entry.id === "camp_kit") {
        if (typeof UI !== "undefined") UI.error("Das brauchst du noch!");
        return;
      }
      const item = Game.items[entry.id];
      if (!item) return;
      let valMult = entry.props && entry.props.valMult ? entry.props.valMult : 1;
      let unitPrice = Math.floor(item.cost * 0.25 * valMult * this.charismaFaktor("verkaufen"));
      if (unitPrice < 1) unitPrice = 1;
      let amount = 1;
      if (typeof qtyMode === "number") amount = qtyMode;
      else if (qtyMode === "max") {
        amount = entry.count;
        const maxMerchantCanBuy = Math.floor(Game.state.shop.merchantCaps / unitPrice);
        if (amount > maxMerchantCanBuy) amount = maxMerchantCanBuy;
      }
      if (amount > entry.count) amount = entry.count;
      if (amount <= 0) {
        UI.error("Händler pleite!");
        return;
      }
      const totalValue = unitPrice * amount;
      if (Game.state.shop.merchantCaps < totalValue) {
        UI.error("Händler hat nicht genug Kronkorken.");
        return;
      }
      Game.state.caps += totalValue;
      Game.state.shop.merchantCaps -= totalValue;
      entry.count -= amount;
      if (entry.count <= 0) {
        Game.state.inventory.splice(invIndex, 1);
      }
      if (item && item.type === "ammo") {
        this.addAmmoStock(entry.id, amount);
        if (Game.syncAmmo) Game.syncAmmo();
      } else {
        if (!Game.state.shop.stock[entry.id]) Game.state.shop.stock[entry.id] = 0;
        Game.state.shop.stock[entry.id] += amount;
      }
      if (typeof UI !== "undefined") {
        UI.log(`Verkauft: ${amount}x ${item.name} (+${totalValue} KK).`);
        if (Game.state.view === "shop") UI.renderShop("sell");
      }
      Game.saveGame();
    }
  });

  // src/game/game_char_logic.js
  Object.assign(Game, {
    upgradeStat: function(key6, e) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (e) e.stopPropagation();
      const currentVal = this.state.stats[key6] || 1;
      const maxLimit = 20;
      const softCap = 10;
      if (currentVal >= maxLimit) {
        UI.log(`${key6} ist bereits auf dem absoluten Maximum!`, "text-yellow-500");
        return;
      }
      const cost = currentVal >= softCap ? 2 : 1;
      if (this.state.statPoints >= cost) {
        this.state.stats[key6]++;
        this.state.statPoints -= cost;
        this.recalcStats();
        if (typeof UI.renderStats === "function") {
          UI.renderStats(Game.state.charTab || "special");
        }
        UI.log(`${key6} erhöht auf ${this.state.stats[key6]}!`, "text-green-400 font-bold");
        UI.update();
        this.saveGame();
      } else {
        UI.log(`Nicht genügend Punkte! (Benötigt: ${cost} ab Level 10)`, "text-red-500");
      }
    },
    choosePerk: function(perkId) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.state.perkPoints <= 0) {
        UI.log("Keine Perk-Punkte verfügbar!", "text-red-500");
        return;
      }
      const perkDef = this.perkDefs.find((p) => p.id === perkId);
      if (!perkDef) return;
      if (Array.isArray(this.state.perks)) {
        const oldPerks = this.state.perks;
        this.state.perks = {};
        oldPerks.forEach((id7) => this.state.perks[id7] = 1);
      }
      if (!this.state.perks) this.state.perks = {};
      const currentLvl = this.state.perks[perkId] || 0;
      const maxLvl = perkDef.max || 1;
      if (currentLvl >= maxLvl) {
        UI.log(`${perkDef.name} ist bereits auf Max-Level!`, "text-yellow-500");
        return;
      }
      this.state.perkPoints--;
      this.state.perks[perkId] = currentLvl + 1;
      UI.log(`Perk gelernt: ${perkDef.name} (Stufe ${this.state.perks[perkId]})`, "text-green-400 font-bold");
      this.recalcStats();
      this.saveGame();
      if (typeof UI.renderStats === "function") {
        UI.renderStats("perks");
      }
      if (typeof UI.update === "function") UI.update();
    },
    startCombat: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      let pool = [];
      let lvl = this.state.lvl;
      const dLvl = this.state.dungeonLevel || 0;
      let difficultyMult = 1 + dLvl * 0.2;
      let biome = this.worldData[`${this.state.sector.x},${this.state.sector.y}`]?.biome || "wasteland";
      let zone = this.state.zone;
      if (zone.includes("Supermarkt")) {
        pool = [this.monsters.raider, this.monsters.ghoul, this.monsters.wildDog];
        if (lvl >= 4) pool.push(this.monsters.superMutant);
      } else if (zone.includes("Höhle")) {
        pool = [this.monsters.moleRat, this.monsters.radScorpion, this.monsters.bloatfly, this.monsters.mirelurk];
        if (lvl >= 3) pool.push(this.monsters.ghoul);
      } else if (zone.includes("Militärbunker") || zone.includes("Funkturm")) {
        pool = [this.monsters.ghoul, this.monsters.superMutant, this.monsters.raider];
        if (lvl >= 6) pool.push(this.monsters.deathclaw);
      } else if (zone.includes("Raider-Lager")) {
        pool = [this.monsters.raider, this.monsters.wildDog, this.monsters.superMutant];
      } else if (biome === "city") {
        pool = [this.monsters.raider, this.monsters.ghoul, this.monsters.wildDog];
        if (lvl >= 5) pool.push(this.monsters.superMutant);
        if (lvl >= 8) pool.push(this.monsters.deathclaw);
      } else if (biome === "desert") {
        pool = [this.monsters.radScorpion, this.monsters.raider, this.monsters.moleRat];
      } else if (biome === "jungle") {
        pool = [this.monsters.bloatfly, this.monsters.ghoul, this.monsters.wildDog];
        if (lvl >= 4) pool.push(this.monsters.radScorpion, this.monsters.mirelurk);
      } else if (biome === "swamp") {
        pool = [this.monsters.bloatfly, this.monsters.moleRat, this.monsters.mirelurk];
        if (lvl >= 5) pool.push(this.monsters.ghoul);
      } else if (biome === "forest" || biome === "mountain") {
        pool = [this.monsters.wildDog, this.monsters.moleRat, this.monsters.radScorpion];
        if (lvl >= 6) pool.push(this.monsters.yaoGuai);
      } else {
        pool = [this.monsters.moleRat, this.monsters.radRoach, this.monsters.bloatfly];
        if (lvl >= 2) pool.push(this.monsters.raider);
        if (lvl >= 3) pool.push(this.monsters.wildDog);
        if (lvl >= 6) pool.push(this.monsters.yaoGuai);
      }
      if (dLvl >= 3 && lvl >= 6 && Math.random() < 0.35) pool = [this.monsters.deathclaw];
      else if (lvl >= 8 && Math.random() < 0.12) pool = [this.monsters.deathclaw];
      pool = pool.filter((m) => m && m.name);
      if (pool.length === 0) pool = [this.monsters.radRoach];
      const template = pool[Math.floor(Math.random() * pool.length)];
      let enemy = { ...template };
      if (isNaN(difficultyMult)) difficultyMult = 1;
      enemy.hp = Math.floor(enemy.hp * difficultyMult);
      enemy.maxHp = enemy.hp;
      enemy.dmg = Math.floor(enemy.dmg * difficultyMult);
      enemy.loot = Math.floor(enemy.loot * difficultyMult);
      const fortuneLvl = this.getPerkLevel("fortune_finder");
      if (fortuneLvl > 0) {
        enemy.loot = Math.floor(enemy.loot * (1 + fortuneLvl * 0.1));
      }
      const isLegendary = Math.random() < 0.05;
      if (isLegendary) {
        enemy.isLegendary = true;
        enemy.name = "Legendäre " + enemy.name;
        enemy.hp *= 2;
        enemy.maxHp = enemy.hp;
        enemy.dmg = Math.floor(enemy.dmg * 1.5);
        enemy.loot *= 3;
        if (Array.isArray(enemy.xp)) enemy.xp = [enemy.xp[0] * 3, enemy.xp[1] * 3];
      }
      if (typeof Combat !== "undefined") {
        Combat.start(enemy);
      } else {
        console.error("Combat module missing!");
      }
    },
    gambleLegendaryLoot: function(sum) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      UI.log(`🎲 Wasteland Gamble: ${sum}`, "text-yellow-400 font-bold");
      if (sum <= 9) {
        if (Math.random() < 0.5) {
          this.state.caps += 50;
          UI.log("Gewinn: 50 Kronkorken", "text-green-400");
        } else {
          this.addToInventory("ammo", 10);
          UI.log("Gewinn: 10x Munition", "text-green-400");
        }
      } else if (sum <= 14) {
        this.state.caps += 150;
        this.addToInventory("stimpack", 1);
        this.addToInventory("screws", 5);
        UI.log("Gewinn: 150 KK + Stimpack + Schrott", "text-blue-400");
      } else {
        const item = typeof this.createLegendaryItem === "function" ? this.createLegendaryItem("plasma_rifle") : null;
        if (item && typeof this.announceLegendary === "function") {
          this.announceLegendary(item);
        }
        this.state.caps += 300;
        UI.log("JACKPOT! Legendäre Waffe + 300 KK!", "text-yellow-400 font-bold animate-pulse");
      }
      this.saveGame();
    }
  });

  // src/game/game_combat.js
  window.Combat = {
    enemy: null,
    turn: "player",
    ended: false,
    logData: [],
    selectedPart: 1,
    bodyParts: [
      { name: "KOPF", hitMod: 0.6, dmgMod: 2 },
      { name: "KÖRPER", hitMod: 1, dmgMod: 1 },
      { name: "BEINE", hitMod: 1.3, dmgMod: 0.8 }
    ],
    // [NEU] REPARATUR-TOOL: Heilt kaputte Spielstände (NaN Errors)
    repairState: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!Game.state) return;
      if (isNaN(Game.state.xp) || Game.state.xp === null) Game.state.xp = 0;
      if (isNaN(Game.state.lvl) || Game.state.lvl === null) Game.state.lvl = 1;
      if (isNaN(Game.state.caps) || Game.state.caps === null) Game.state.caps = 0;
      if (isNaN(Game.state.kills) || Game.state.kills === null) Game.state.kills = 0;
      if (isNaN(Game.state.hp) || Game.state.hp === null) Game.state.hp = Game.state.maxHp || 20;
    },
    start: function(enemyInput) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.repairState();
      let enemyData = enemyInput;
      if (typeof enemyInput === "string") {
        if (Game.monsters && Game.monsters[enemyInput]) {
          enemyData = Game.monsters[enemyInput];
          enemyData.id = enemyInput;
        } else {
          enemyData = { id: enemyInput, name: "Mutierte Kreatur", hp: 20, dmg: 2, xp: 5 };
        }
      }
      Game.state.enemy = JSON.parse(JSON.stringify(enemyData || {}));
      Game.state.enemy.name = Game.state.enemy.name || "Unbekanntes Monster";
      Game.state.enemy.hp = Game.state.enemy.hp || 20;
      Game.state.enemy.maxHp = Game.state.enemy.maxHp || Game.state.enemy.hp;
      Game.state.enemy.dmg = Game.state.enemy.dmg || 2;
      Game.state.enemy.xp = Game.state.enemy.xp || 5;
      this.enemy = Game.state.enemy;
      Game.state.view = "combat";
      this.logData = [];
      this.turn = "player";
      this.ended = false;
      this.selectedPart = 1;
      this.log(`Kampf gestartet gegen: ${this.enemy.name}`, "text-yellow-400 blink-red");
      UI.switchView("combat").then(() => {
        this.render();
        this.moveSelection(0);
      });
    },
    log: function(msg, color = "text-gray-300") {
      this.logData.unshift({ t: msg, c: color });
      if (this.logData.length > 6) this.logData.pop();
      this.renderLogs();
    },
    renderLogs: function() {
      const el = document.getElementById("combat-log");
      if (!el) return;
      el.innerHTML = this.logData.map((l) => `<div class="${l.c}">${l.t}</div>`).join("");
    },
    render: function() {
      if (typeof UI.renderCombat === "function") UI.renderCombat();
      this.renderLogs();
    },
    moveSelection: function(dir) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (typeof this.selectedPart === "undefined") this.selectedPart = 1;
      this.selectedPart += dir;
      if (this.selectedPart < 0) this.selectedPart = 2;
      if (this.selectedPart > 2) this.selectedPart = 0;
      for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`btn-vats-${i}`);
        if (btn) {
          btn.classList.remove("border-yellow-400", "text-yellow-400", "bg-yellow-900/40");
          if (i === this.selectedPart) {
            btn.classList.add("border-yellow-400", "text-yellow-400", "bg-yellow-900/40");
          }
        }
      }
    },
    selectPart: function(index) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      this.selectedPart = index;
      this.moveSelection(0);
    },
    confirmSelection: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.ended && this.turn === "player") {
        this.playerAttack();
      }
    },
    triggerFeedback: function(type, value) {
      if (typeof window !== "undefined" && window.PipAudio) {
        window.PipAudio.play(type === "crit" ? "crit" : type === "hit" ? "hit" : type === "damage" ? "damage" : "miss");
      }
      const layer = document.getElementById("combat-feedback-layer");
      if (!layer) return;
      const el = document.createElement("div");
      el.className = "float-text absolute font-bold text-4xl pointer-events-none z-50 text-shadow-black";
      const offset = Math.floor(Math.random() * 40) - 20;
      const offsetY = Math.floor(Math.random() * 40) - 20;
      el.style.transform = `translate(${offset}px, ${offsetY}px)`;
      if (type === "hit") {
        el.innerHTML = `-${value}`;
        el.className += " text-yellow-400 animate-float-up";
      } else if (type === "crit") {
        el.innerHTML = `CRIT! -${value}`;
        el.className += " text-red-500 text-6xl blink-red animate-float-up";
      } else if (type === "miss") {
        el.innerHTML = "MISS";
        el.className += " text-gray-500 text-2xl animate-fade-out";
      } else if (type === "damage") {
        el.innerHTML = `-${value}`;
        el.className += " text-red-600 animate-shake";
        const flash = document.getElementById("damage-flash");
        if (flash) {
          flash.classList.remove("hidden");
          flash.style.opacity = 0.5;
          setTimeout(() => {
            flash.style.opacity = 0;
            flash.classList.add("hidden");
          }, 300);
        }
      } else if (type === "dodge") {
        el.innerHTML = "AUSGEWICHEN";
        el.className += " text-blue-400 text-2xl animate-fade-out";
      }
      layer.appendChild(el);
      setTimeout(() => {
        el.remove();
      }, 1e3);
    },
    getSafeWeapon: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      let wpn = Game.state.equip.weapon;
      if (!wpn) return { id: "fists", name: "Fäuste", baseDmg: 2 };
      if (!wpn.id && wpn.name) {
        const foundId = Object.keys(Game.items).find((k) => Game.items[k].name === wpn.name);
        if (foundId) wpn.id = foundId;
        else return { id: "fists", name: "Fäuste (Fallback)", baseDmg: 2 };
      }
      if (!wpn.id) return { id: "fists", name: "Fäuste", baseDmg: 2 };
      return wpn;
    },
    getWeaponStats: function(item) {
      const dbItem = Game.items[item.id] || {};
      let dmg;
      if (item.dmg !== void 0 && item.dmg !== null) {
        dmg = item.dmg;
      } else {
        dmg = dbItem.baseDmg || dbItem.dmg || item.baseDmg || 2;
        const dmgMult = item.props && item.props.dmgMult || 1;
        dmg = Math.floor(dmg * dmgMult);
      }
      const ammoType = item.ammoType || dbItem.ammoType || null;
      const ammoCost = item.ammoCost !== void 0 ? item.ammoCost : dbItem.ammoCost || 1;
      return { dmg, ammoType, ammoCost };
    },
    calculateHitChance: function(partIndex) {
      const part = this.bodyParts[partIndex];
      const perception = Game.getStat("PER");
      let chance = 50 + perception * 5;
      chance *= part.hitMod;
      const wpn = this.getSafeWeapon();
      const wId = wpn.id.toLowerCase();
      const rangedKeywords = ["pistol", "rifle", "gun", "shotgun", "smg", "minigun", "blaster", "sniper", "cannon", "gewehr", "flinte", "revolver"];
      const isRanged = rangedKeywords.some((k) => wId.includes(k));
      if (!isRanged) chance += 20;
      return Math.min(95, Math.floor(chance));
    },
    playerAttack: function(partIdx) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.ended || !this.enemy || this.enemy.hp <= 0 || this.enemy._defeated || this.turn !== "player") return;
      if (Number.isInteger(partIdx) && partIdx >= 0 && partIdx < this.bodyParts.length) {
        this.selectedPart = partIdx;
      }
      const partIndex = this.selectedPart;
      const part = this.bodyParts[partIndex];
      const hitChance = this.calculateHitChance(partIndex);
      let wpn = this.getSafeWeapon();
      const stats = this.getWeaponStats(wpn);
      const wId = wpn.id.toLowerCase();
      if (stats.ammoType && wId !== "alien_blaster") {
        const verfuegbar = (Game.state.inventory || []).reduce((sum, item) => sum + (item.id === stats.ammoType ? Number(item.count) || 0 : 0), 0);
        const hasAmmo = verfuegbar >= stats.ammoCost && Game.removeFromInventory(stats.ammoType, stats.ammoCost);
        if (!hasAmmo) {
          if (typeof UI.showCombatEffect === "function") {
            UI.showCombatEffect("* KLICK *", "MUNITION LEER!", "red", 2300);
          }
          this.log("WAFFE LEER! *KLICK*", "text-red-500 font-bold text-xl");
          setTimeout(() => {
            if (typeof Game.switchToBestMelee === "function") {
              Game.switchToBestMelee();
            } else {
              this.log("Manuell wechseln!", "text-yellow-400");
            }
          }, 800);
          return;
        }
      }
      const roll = Math.random() * 100;
      const screen = document.getElementById("game-screen");
      if (screen) {
        screen.classList.add("shake-anim");
        setTimeout(() => screen.classList.remove("shake-anim"), 200);
      }
      if (roll <= hitChance) {
        let dmg = stats.dmg;
        if (wpn.props && wpn.props.dmgMult) dmg *= wpn.props.dmgMult;
        const isRanged = stats.ammoType !== null;
        if (!isRanged || wpn.id === "rifle_butt") {
          dmg += Math.floor(Game.getStat("STR") / 2);
          const sluggerLvl = Game.getPerkLevel("slugger");
          if (sluggerLvl > 0) dmg = Math.floor(dmg * (1 + sluggerLvl * 0.1));
        } else {
          const gunLvl = Game.getPerkLevel("gunslinger");
          if (gunLvl > 0) dmg = Math.floor(dmg * (1 + gunLvl * 0.1));
        }
        dmg *= part.dmgMod;
        let isCrit = false;
        let critChance = Game.state.critChance || 5;
        if (Math.random() * 100 <= critChance) {
          dmg *= 2;
          isCrit = true;
          this.log(">> KRITISCHER TREFFER! <<", "text-yellow-400 font-bold animate-pulse");
          if (typeof UI.showCombatEffect === "function") UI.showCombatEffect("CRITICAL!", "DOPPELTER SCHADEN", "yellow", 1500);
          if (Game.getPerkLevel("mysterious_stranger") > 0) {
            this.log("Der Fremde hilft dir...", "text-gray-400 text-xs");
          }
        }
        dmg = Math.floor(dmg);
        this.enemy.hp -= dmg;
        if (wpn.effectHeal) {
          Game.state.hp = Math.min(Game.getMaxHp(), Game.state.hp + wpn.effectHeal);
          this.log(`Vampir: +${wpn.effectHeal} HP`, "text-green-400");
        }
        this.log(`Treffer: ${part.name} für ${dmg} Schaden!`, "text-green-400 font-bold");
        this.triggerFeedback(isCrit ? "crit" : "hit", dmg);
        const el = document.getElementById("enemy-img");
        if (el) {
          el.classList.add("animate-pulse");
          setTimeout(() => el.classList.remove("animate-pulse"), 200);
        }
        if (this.enemy.hp <= 0) {
          this.win();
          return;
        }
      } else {
        this.log("Daneben!", "text-gray-500");
        this.triggerFeedback("miss");
      }
      this.turn = "enemy";
      this.render();
      setTimeout(() => this.enemyTurn(), 1e3);
    },
    enemyTurn: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (!this.enemy || this.enemy.hp <= 0) return;
      const agi = Game.getStat("AGI");
      const enemyHitChance = 85 - agi * 3;
      const roll = Math.random() * 100;
      if (roll <= enemyHitChance) {
        let dmg = this.enemy.dmg;
        const armor = typeof Game.equipDef === "function" ? Game.equipDef() : 0;
        let dmgTaken = Math.max(1, dmg - Math.floor(armor / 2));
        Game.state.hp -= dmgTaken;
        this.log(`${this.enemy.name} trifft dich: -${dmgTaken} HP`, "text-red-500 font-bold");
        this.triggerFeedback("damage", dmgTaken);
        if (Game.state.hp <= 0) {
          Game.state.hp = 0;
          Game.state.isGameOver = true;
          console.log("☠️ PERMADEATH: Player died. Initiating deletion...");
          const slotToDelete = Game.state.saveSlot;
          if (typeof Network !== "undefined" && Network.active) {
            Network.registerDeath(Game.state);
          }
          if (typeof Network !== "undefined" && slotToDelete !== void 0 && slotToDelete !== null && slotToDelete !== -1) {
            Network.deleteSlot(slotToDelete).then(() => console.log(`✅ Slot ${slotToDelete} permanent entfernt.`)).catch((err) => console.error("❌ Firebase Delete Error:", err));
          }
          if (typeof UI !== "undefined" && UI.showGameOver) {
            UI.showGameOver();
          }
          Game.state.saveSlot = -1;
          const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
          setTimeout(() => {
            if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
            if (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration)) return;
            Game.state = null;
            localStorage.removeItem("pipboy_save");
          }, 1e3);
          return;
        }
      } else {
        this.log(`${this.enemy.name} verfehlt dich!`, "text-blue-300");
        this.triggerFeedback("dodge");
      }
      this.turn = "player";
      UI.update();
      this.render();
    },
    // Einmal pro Begegnung würfeln; ein künftiger Koop-Kampf kann denselben
    // Wert allen Teilnehmern geben. Keine Spielstände werden hier verändert.
    wuerfleKampfErfahrung: function(enemy, zufall = Math.random) {
      let xp = 5;
      if (enemy && enemy.xp !== void 0) {
        if (Array.isArray(enemy.xp) && enemy.xp.length >= 2) {
          xp = Number(enemy.xp[0]) + Math.floor(zufall() * (Number(enemy.xp[1]) - Number(enemy.xp[0])));
        } else xp = Number(enemy.xp) || 5;
      }
      return isNaN(xp) ? 5 : xp;
    },
    // Für jeden Teilnehmer separat aufrufen – keine geteilte Beuteliste.
    // Diese Funktion prüft nur einen Eintrag und vergibt noch keine Gegenstände.
    wuerfleGegnerDrop: function(drop, zufall = Math.random) {
      if (!drop || !drop.id) return false;
      const chance = drop.c !== void 0 ? Number(drop.c) : 1;
      return !(zufall() >= chance);
    },
    win: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.ended || !this.enemy || this.enemy._defeated) return;
      this.ended = true;
      this.turn = "ended";
      this.enemy._defeated = true;
      const wasLegendary = Boolean(this.enemy && this.enemy.isLegendary);
      let triggerLegendaryDice = false;
      try {
        this.repairState();
        const enemyName = this.enemy && this.enemy.name ? String(this.enemy.name) : "Kreatur";
        this.log(`${enemyName} besiegt!`, "text-yellow-400 font-bold");
        const xpBase = this.wuerfleKampfErfahrung(this.enemy);
        if (typeof Game.gainExp === "function") Game.gainExp(xpBase);
        if (this.enemy && this.enemy.loot !== void 0) {
          let maxLoot = Number(this.enemy.loot);
          if (!isNaN(maxLoot) && maxLoot > 0) {
            let caps = Math.floor(Math.random() * maxLoot) + 1;
            if (Game.state) Game.state.caps = (Game.state.caps || 0) + caps;
            this.log(`Gefunden: ${caps} Kronkorken`, "text-yellow-200");
          }
        }
        if (this.enemy && this.enemy.drops) {
          let dropsArr = Array.isArray(this.enemy.drops) ? this.enemy.drops : [this.enemy.drops];
          dropsArr.forEach((d) => {
            if (!this.wuerfleGegnerDrop(d)) return;
            const give = typeof Game.safeGiveItem === "function" ? Game.safeGiveItem.bind(Game) : (id7, n) => {
              if (id7 === "caps") Game.state.caps = (Game.state.caps || 0) + n;
              else Game.addToInventory(id7, n);
            };
            const def = Game.items && Game.items[d.id];
            if (def && def.type === "weapon" && typeof Game.generateLoot === "function") {
              const loot = Game.generateLoot(d.id);
              if (loot && loot.props) {
                Game.addToInventory(loot);
                this.log(`Besonderer Fund: ${loot.props.name}`, loot.props.color || "text-yellow-300");
                return;
              }
            }
            give(d.id, 1);
          });
        }
        let mobId = this.enemy && this.enemy.id ? this.enemy.id : null;
        if (!mobId && typeof Game.monsters === "object" && Game.monsters !== null) {
          const cleanName = enemyName.replace(/Legendäre /g, "").replace(/Legendärer /g, "");
          for (let k in Game.monsters) {
            if (Game.monsters[k] && Game.monsters[k].name === cleanName) {
              mobId = k;
              break;
            }
          }
        }
        if (mobId && typeof Game.updateQuestProgress === "function") {
          Game.updateQuestProgress("kill", mobId, 1);
        }
        if (Game.state) {
          if (isNaN(Game.state.kills)) Game.state.kills = 0;
          Game.state.kills++;
        }
        if (wasLegendary && typeof UI !== "undefined" && typeof UI.startMinigame === "function") {
          const luc = typeof Game !== "undefined" && typeof Game.getStat === "function" ? Game.getStat("LUC") || 5 : 5;
          const chance = Math.min(0.65, 0.4 + Math.max(0, luc - 5) * 0.03);
          if (Math.random() < chance) {
            triggerLegendaryDice = true;
            this.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
            if (typeof UI.log === "function") {
              UI.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
            }
          }
        }
        if (typeof Game.saveGame === "function") Game.saveGame();
        if (typeof this.render === "function") this.render();
      } catch (err) {
        console.error("Combat Win Error gesichert:", err);
        this.log("Systemfehler behoben.", "text-gray-500");
      } finally {
        setTimeout(() => {
          if (Game.state) Game.state.enemy = null;
          this.enemy = null;
          this.ended = false;
          if (triggerLegendaryDice && typeof UI !== "undefined" && typeof UI.startMinigame === "function") {
            UI.startMinigame("dice", () => {
              if (typeof UI.switchView === "function") UI.switchView("map");
            });
          } else if (typeof UI !== "undefined" && typeof UI.switchView === "function") {
            UI.switchView("map");
          }
        }, 1500);
      }
    },
    flee: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (this.ended || !this.enemy || this.turn !== "player") return;
      this.repairState();
      if (Math.random() < 0.5) {
        this.ended = true;
        this.turn = "ended";
        this.log("Flucht gelungen!", "text-green-400");
        this.triggerFeedback("dodge");
        setTimeout(() => {
          if (Game.state) Game.state.enemy = null;
          this.enemy = null;
          this.ended = false;
          if (typeof UI.switchView === "function") UI.switchView("map");
        }, 800);
      } else {
        this.log("Flucht fehlgeschlagen!", "text-red-500");
        this.turn = "enemy";
        setTimeout(() => this.enemyTurn(), 800);
      }
    }
  };

  // src/ui/ui_combat.js
  Object.assign(UI, {
    // ==========================================
    // === TACTICAL COMBAT HUD ===
    // ==========================================
    renderCombat: function() {
      const socialPopup = document.getElementById("social-popup");
      if (socialPopup) socialPopup.hidden = true;
      Game.state.view = "combat";
      const view = document.getElementById("view-container");
      if (!view) return;
      const questHud = document.getElementById("quest-tracker-hud");
      if (questHud) questHud.style.display = "none";
      if (!Combat.enemy) {
        UI.switchView("map");
        return;
      }
      view.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "w-full h-full flex flex-col bg-black relative overflow-hidden select-none";
      const bgFX = document.createElement("div");
      bgFX.className = "absolute inset-0 pointer-events-none z-0 opacity-20";
      bgFX.style.backgroundImage = `
            linear-gradient(0deg, transparent 24%, rgba(0, 255, 0, .3) 25%, rgba(0, 255, 0, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .3) 75%, rgba(0, 255, 0, .3) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 255, 0, .3) 25%, rgba(0, 255, 0, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .3) 75%, rgba(0, 255, 0, .3) 76%, transparent 77%, transparent)
        `;
      bgFX.style.backgroundSize = "50px 50px";
      wrapper.appendChild(bgFX);
      const feedbackLayer = document.createElement("div");
      feedbackLayer.id = "combat-feedback-layer";
      feedbackLayer.className = "absolute inset-0 pointer-events-none z-50 overflow-hidden";
      wrapper.appendChild(feedbackLayer);
      const flashLayer = document.createElement("div");
      flashLayer.id = "damage-flash";
      flashLayer.className = "absolute inset-0 bg-red-500 pointer-events-none z-40 hidden transition-opacity duration-300 opacity-0";
      wrapper.appendChild(flashLayer);
      const hudContainer = document.createElement("div");
      hudContainer.className = "flex-grow relative flex flex-col items-center justify-center z-10 p-4";
      let hpPercent = Combat.enemy.hp / Combat.enemy.maxHp * 100;
      let isLegendary = Combat.enemy.isLegendary;
      const theme = isLegendary ? {
        border: "border-yellow-500/50",
        title: "text-yellow-500",
        hp: "text-yellow-300",
        bar: "border-yellow-900",
        fill: "bg-yellow-600"
      } : {
        border: "border-red-500/50",
        title: "text-red-500",
        hp: "text-red-300",
        bar: "border-red-900",
        fill: "bg-red-600"
      };
      let enemyLvl = Combat.enemy.level || Combat.enemy.minLvl || 1;
      const topBar = document.createElement("div");
      topBar.className = "w-full max-w-lg flex flex-col items-center mb-4 relative";
      topBar.innerHTML = `
            <div class="flex justify-between w-full border-b-2 ${theme.border} pb-1 mb-1 items-end">
                <div class="flex items-center gap-3">
                    <span class="text-2xl font-bold ${theme.title} font-vt323 tracking-widest uppercase drop-shadow-[0_0_5px_rgba(255,0,0,0.5)] leading-none">
                        ${Combat.enemy.name} ${isLegendary ? "★" : ""}
                    </span>
                    <span class="text-xl font-mono text-yellow-400 font-bold bg-black/80 px-2 py-0.5 border-2 border-yellow-600 rounded shadow-[0_0_10px_orange]">
                        LVL ${enemyLvl}
                    </span>
                </div>
                <span class="text-lg font-mono ${theme.hp}">${Math.ceil(Combat.enemy.hp)}/${Combat.enemy.maxHp} HP</span>
            </div>
            <div class="w-full h-6 bg-black border ${theme.bar} relative skew-x-[-10deg] shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                <div class="h-full ${theme.fill} transition-all duration-300 relative overflow-hidden" style="width: ${hpPercent}%">
                    <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/30"></div>
                </div>
            </div>
        `;
      hudContainer.appendChild(topBar);
      const scopeBox = document.createElement("div");
      scopeBox.className = "relative w-full max-w-md aspect-square border-2 border-green-500/30 rounded-lg flex items-center justify-center bg-green-900/5 shadow-[inset_0_0_50px_rgba(0,255,0,0.1)]";
      scopeBox.innerHTML = `
            <div class="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-green-400"></div>
            <div class="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-green-400"></div>
            <div class="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-green-400"></div>
            <div class="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-green-400"></div>
            
            <div id="enemy-img" class="text-[10rem] filter drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] transition-transform duration-100 z-0 select-none">
                ${Combat.enemy.symbol || "💀"}
            </div>
        `;
      if (Combat.turn === "player") {
        const zones = [
          { id: 0, top: 0, height: 30, label: "KOPF" },
          { id: 1, top: 30, height: 40, label: "KÖRPER" },
          { id: 2, top: 70, height: 30, label: "BEINE" }
        ];
        zones.forEach((z) => {
          const hitChance = Combat.calculateHitChance(z.id);
          const isSelected = Combat.selectedPart === z.id;
          const zoneEl = document.createElement("div");
          zoneEl.className = "absolute left-2 right-2 transition-all duration-150 cursor-pointer z-10 flex items-center justify-between px-4 group border border-transparent hover:bg-green-500/10 hover:border-green-500/30 rounded";
          if (isSelected) {
            zoneEl.className += " bg-yellow-500/10 border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.2)]";
          }
          zoneEl.style.top = z.top + "%";
          zoneEl.style.height = z.height + "%";
          zoneEl.onclick = (e) => {
            e.stopPropagation();
            Combat.selectPart(z.id);
          };
          zoneEl.innerHTML = `
                    <div class="font-bold text-xs tracking-widest ${isSelected ? "text-yellow-400" : "text-green-600 opacity-50 group-hover:opacity-100 group-hover:text-green-400"} transition-all">
                        ${z.label}
                    </div>
                    <div class="font-vt323 text-3xl ${isSelected ? "text-yellow-400 drop-shadow-[0_0_5px_gold]" : "text-green-700 opacity-30 group-hover:opacity-100 group-hover:text-green-400"} transition-all">
                        ${hitChance}%
                    </div>
                `;
          scopeBox.appendChild(zoneEl);
        });
        const currentPart = Combat.bodyParts[Combat.selectedPart];
        const currentChance = Combat.calculateHitChance(Combat.selectedPart);
        const stats = document.createElement("div");
        stats.className = "absolute top-4 right-4 text-right pointer-events-none hidden md:block";
        stats.innerHTML = `
                <div class="text-green-500 text-[10px] animate-pulse">V.A.T.S. ACTIVE</div>
                <div class="text-yellow-400 font-bold text-xl uppercase tracking-widest border-b border-green-500/50 mb-1">${currentPart.name}</div>
                <div class="text-green-300 font-mono text-xs">
                    <div>CHANCE: <span class="text-[#39ff14]">${currentChance}%</span></div>
                    <div>DMG MOD: <span class="text-[#39ff14]">${currentPart.dmgMod}x</span></div>
                    <div>CRIT: <span class="text-[#39ff14]">${Game.state.critChance || 5}%</span></div>
                </div>
            `;
        scopeBox.appendChild(stats);
      } else {
        const warning = document.createElement("div");
        warning.className = "absolute inset-0 flex items-center justify-center z-30 bg-black/60 backdrop-blur-sm rounded-lg";
        warning.innerHTML = `
                <div class="text-center">
                    <div class="text-5xl mb-2 animate-bounce">⚠️</div>
                    <div class="text-red-500 font-bold text-2xl animate-pulse tracking-widest border-2 border-red-500 px-6 py-2 bg-black">
                        FEINDLICHES FEUER
                    </div>
                </div>
            `;
        scopeBox.appendChild(warning);
      }
      hudContainer.appendChild(scopeBox);
      wrapper.appendChild(hudContainer);
      const footerArea = document.createElement("div");
      footerArea.className = "flex-shrink-0 flex flex-col bg-[#050a05] border-t-2 border-green-600 z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.8)]";
      const logArea = document.createElement("div");
      logArea.id = "combat-log";
      logArea.className = "h-20 p-2 font-mono text-xs overflow-hidden flex flex-col justify-end text-green-400 leading-tight opacity-80 border-b border-green-900";
      footerArea.appendChild(logArea);
      const btnRow = document.createElement("div");
      btnRow.className = "flex p-3 gap-3";
      if (Combat.turn === "player" && !Combat.ended) {
        btnRow.innerHTML = `
                <button onclick="Combat.confirmSelection()" class="flex-grow action-button py-4 text-3xl font-bold border-2 border-yellow-500 text-yellow-500 bg-yellow-900/20 hover:bg-yellow-500 hover:text-black shadow-[0_0_15px_rgba(255,200,0,0.2)] tracking-[0.2em] relative overflow-hidden group font-vt323 transition-all">
                    FEUER
                </button>
                <button onclick="Combat.flee()" class="w-1/3 action-button py-4 text-gray-500 border-2 border-gray-600 hover:text-black hover:border-white tracking-widest font-bold text-sm">
                    FLUCHT
                </button>
            `;
      } else {
        btnRow.innerHTML = `<button disabled class="w-full action-button py-4 text-gray-500 border border-gray-800 cursor-wait bg-gray-900/10 tracking-widest italic">TAKTIK-COMPUTER BERECHNET...</button>`;
      }
      footerArea.appendChild(btnRow);
      wrapper.appendChild(footerArea);
      view.appendChild(wrapper);
    }
  });

  // src/ui/ui_input.js
  Object.assign(UI, {
    touchState: {
      active: false,
      id: null,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      moveDir: { x: 0, y: 0 },
      timer: null
    },
    initInput: function() {
      if (this.els.btnLogin) this.els.btnLogin.onclick = () => this.attemptLogin();
      if (this.els.btnToggleRegister) {
        this.els.btnToggleRegister.onclick = () => {
          this.isRegistering = !this.isRegistering;
          const isReg = this.isRegistering;
          this.els.loginTitle.textContent = isReg ? "NEUEN ACCOUNT ERSTELLEN" : "AUTHENTICATION REQUIRED";
          this.els.btnLogin.textContent = isReg ? "REGISTRIEREN" : "LOGIN";
          this.els.btnToggleRegister.textContent = isReg ? "Zurück zum Login" : "Noch kein Account? Hier registrieren";
        };
      }
      [this.els.inputEmail, this.els.inputPass, this.els.inputName].forEach((el) => {
        if (el) {
          el.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.stopPropagation();
              e.preventDefault();
              this.attemptLogin();
            }
          });
        }
      });
      if (this.els.inputNewCharName) {
        this.els.inputNewCharName.addEventListener("keydown", (e) => {
          e.stopPropagation();
          if (e.key === "Enter") {
            e.preventDefault();
            if (this.els.btnCreateCharConfirm) {
              this.els.btnCreateCharConfirm.click();
            }
          }
        });
      }
      if (this.els.btnCreateCharConfirm) {
        this.els.btnCreateCharConfirm.onclick = async () => {
          const name = this.els.inputNewCharName.value.trim().toUpperCase();
          if (name.length < 3) {
            UI.showInfoDialog("NAMEN SPERRE", "Der Name ist zu kurz.<br>Mindestens 3 Zeichen erforderlich.");
            return;
          }
          const btn = this.els.btnCreateCharConfirm;
          const originalText = btn.textContent;
          btn.textContent = "PRÜFE...";
          btn.disabled = true;
          btn.classList.add("opacity-50", "cursor-not-allowed");
          try {
            let isFree = true;
            if (typeof Network !== "undefined" && Network.checkNameAvailability) {
              isFree = await Network.checkNameAvailability(name);
            } else {
              console.warn("Netzwerk-Modul nicht bereit, überspringe Namensprüfung.");
            }
            if (!isFree) {
              UI.showInfoDialog("IDENTITÄT ABGELEHNT", `
                            Der Name <span class="text-[#39ff14] font-bold">'${name}'</span> ist bereits vergeben.<br><br>
                            <span class="text-xs text-red-400 uppercase tracking-widest">>> Ein lebender Bewohner nutzt diesen Namen bereits.</span>
                        `);
              btn.textContent = originalText;
              btn.disabled = false;
              btn.classList.remove("opacity-50", "cursor-not-allowed");
              return;
            }
            this.els.newCharOverlay.classList.add("hidden");
            this.startGame(null, this.selectedSlot, name);
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove("opacity-50", "cursor-not-allowed");
          } catch (e) {
            console.error("Char Create Error:", e);
            UI.showInfoDialog("SYSTEM FEHLER", "Konnte Verfügbarkeit nicht prüfen.<br>Netzwerkfehler.");
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove("opacity-50", "cursor-not-allowed");
          }
        };
      }
      if (this.els.btnCharSelectAction) this.els.btnCharSelectAction.onclick = () => this.triggerCharSlot();
      if (this.els.btnCharDeleteAction) this.els.btnCharDeleteAction.onclick = () => this.triggerDeleteSlot();
      if (this.els.btnCharBack) this.els.btnCharBack.onclick = () => this.logout("ZURÜCK ZUM LOGIN");
      if (this.els.btnDeleteCancel) this.els.btnDeleteCancel.onclick = () => this.closeDeleteOverlay();
      if (this.els.deleteInput) {
        this.els.deleteInput.addEventListener("input", () => {
          const target = this.els.deleteTargetName.textContent;
          const input = this.els.deleteInput.value.toUpperCase();
          const isValid = target === input;
          this.els.btnDeleteConfirm.disabled = !isValid;
          if (isValid) {
            this.els.btnDeleteConfirm.classList.replace("border-red-500", "border-green-500");
            this.els.btnDeleteConfirm.classList.replace("text-red-500", "text-green-500");
            this.els.btnDeleteConfirm.classList.add("animate-pulse");
          } else {
            this.els.btnDeleteConfirm.classList.replace("border-green-500", "border-red-500");
            this.els.btnDeleteConfirm.classList.replace("text-green-500", "text-red-500");
            this.els.btnDeleteConfirm.classList.remove("animate-pulse");
          }
        });
        this.els.deleteInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && !this.els.btnDeleteConfirm.disabled) {
            e.preventDefault();
            this.els.btnDeleteConfirm.click();
          }
        });
      }
      if (this.els.btnDeleteConfirm) {
        this.els.btnDeleteConfirm.onclick = async () => {
          if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
          if (this.selectedSlot === -1) return;
          this.els.deleteTargetName.textContent = "CHAR WIRD GELÖSCHT...";
          this.els.btnDeleteConfirm.disabled = true;
          await Network.deleteSlot(this.selectedSlot);
          this.closeDeleteOverlay();
          const snapshot = await Network.db.ref("saves/" + Network.myId).once("value");
          const saves = snapshot.val() || {};
          for (const key6 of Object.keys(saves)) if (saves[key6] && saves[key6]._deleted) delete saves[key6];
          this.renderCharacterSelection(saves);
        };
      }
      if (this.els.btnSave) this.els.btnSave.onclick = () => this.handleSaveClick();
      if (this.els.btnMenuSave) this.els.btnMenuSave.onclick = () => this.handleSaveClick();
      if (this.els.btnLogout) this.els.btnLogout.onclick = () => this.logout("MANUELL AUSGELOGGT");
      if (this.els.btnReset) this.els.btnReset.onclick = () => this.handleReset();
      if (this.els.btnConfirmReset) this.els.btnConfirmReset.onclick = () => this.confirmReset();
      if (this.els.btnCancelReset) this.els.btnCancelReset.onclick = () => this.cancelReset();
      if (this.els.btnMenu) {
        this.els.btnMenu.onclick = (e) => {
          e.stopPropagation();
          this.toggleMenu();
        };
      }
      const systemKnopf = document.getElementById("btn-menu-system");
      const zurueckKnopf = document.getElementById("btn-menu-back");
      if (systemKnopf) systemKnopf.onclick = () => {
        this.menueSeite(true);
        if (zurueckKnopf) zurueckKnopf.focus();
      };
      if (zurueckKnopf) zurueckKnopf.onclick = () => {
        this.menueSeite(false);
        if (systemKnopf) systemKnopf.focus();
      };
      const btnCharHeader = document.getElementById("header-char-info");
      if (btnCharHeader) {
        btnCharHeader.onclick = () => {
          if (Game.state.statPoints > 0) this.charTab = "stats";
          else if (Game.state.perkPoints > 0) this.charTab = "perks";
          else this.charTab = "status";
          this.switchView("char");
        };
      }
      const navMap = {
        "btn-inv": "inventory",
        "btn-char": "char",
        "btn-map": "map",
        // Das Template heißt views/quests.html; 'journal' hatte keines und
        // lief beim Klick auf AUFGABEN in einen 404 (docs/ANALYSE.md, B8).
        "btn-quests": "quests",
        "btn-wiki": "wiki",
        "btn-friends": "friends"
      };
      for (const [id7, view] of Object.entries(navMap)) {
        const el = document.getElementById(id7);
        if (el) el.onclick = () => {
          if (view === "char") this.charTab = "status";
          this.switchView(view);
        };
      }
      document.addEventListener("click", (e) => {
        if (!e.target || !document.contains(e.target)) return;
        if (e.target && e.target.closest && e.target.closest("#update-banner, #afk-popup, #tutorial-feld, #tutorial-zeiger, #vault-anim-layer")) return;
        if (this.els.navMenu && !this.els.navMenu.classList.contains("hidden")) {
          if (!this.els.navMenu.contains(e.target) && e.target !== this.els.btnMenu) {
            this.toggleMenu();
          }
        }
        if (Game.state && !["map", "combat", "city", "hacking", "lockpicking"].includes(Game.state.view) && !Game.state.view.includes("shop") && !Game.state.view.includes("crafting") && !Game.state.view.includes("clinic") && !Game.state.view.includes("vault")) {
          const inUnterfenster = e.target && e.target.closest && e.target.closest(
            "#game-header, #main-nav, .unter-header-fenster, #ui-dialog-overlay, #manual-overlay, #patch-notes-overlay, #nav-eingabe, #bug-report-overlay, #player-list-overlay"
          );
          const viewContainer = document.getElementById("view-container");
          if (!inUnterfenster && viewContainer && !viewContainer.contains(e.target)) this.switchView("map");
        }
      });
      if (this.els.log && this.els.log.parentElement) {
        this.els.log.parentElement.addEventListener("click", () => {
          if (Game.state && !["map", "combat", "hacking", "lockpicking"].includes(Game.state.view)) {
            if (Game.state.view === "city") {
              Game.leaveCity();
              return;
            }
            this.switchView("map");
          }
        });
      }
      if (this.els.playerCount) this.els.playerCount.onclick = () => this.togglePlayerList();
      if (this.els.btnInv) this.els.btnInv.onclick = () => this.toggleView("inventory");
      if (this.els.btnWiki) this.els.btnWiki.onclick = () => this.toggleView("wiki");
      if (this.els.btnMap) this.els.btnMap.onclick = () => this.toggleView("worldmap");
      if (this.els.btnChar) this.els.btnChar.onclick = () => {
        this.charTab = "status";
        this.toggleView("char");
      };
      if (this.els.btnQuests) this.els.btnQuests.onclick = () => this.toggleView("quests");
      if (this.els.btnSpawnRandom) this.els.btnSpawnRandom.onclick = () => this.selectSpawn(null);
      const btnDpad = document.getElementById("btn-toggle-dpad");
      if (btnDpad) btnDpad.onclick = () => {
        const dpad = document.getElementById("dpad-overlay");
        if (dpad) dpad.classList.toggle("hidden");
      };
      if (this.els.touchArea) {
        this.els.touchArea.addEventListener("touchstart", (e) => this.handleTouchStart(e), { passive: false });
        this.els.touchArea.addEventListener("touchmove", (e) => this.handleTouchMove(e), { passive: false });
        this.els.touchArea.addEventListener("touchend", (e) => this.handleTouchEnd(e));
        this.els.touchArea.addEventListener("touchcancel", (e) => this.handleTouchEnd(e));
      }
      ["mousemove", "mousedown", "touchstart", "wheel"].forEach((evt) => {
        window.addEventListener(evt, (e) => {
          this.lastInputTime = Date.now();
          if (this.inputMethod !== "touch") {
            this.focusIndex = -1;
            this.updateFocusVisuals();
            this.inputMethod = "touch";
          }
          if (Game.state && Game.state.view === "lockpicking" && evt === "mousemove") {
            const center = window.innerWidth / 2;
            let angle = (e.clientX - center) / (window.innerWidth / 3) * 90;
            angle = Math.max(-90, Math.min(90, angle));
            if (MiniGames?.lockpicking) {
              MiniGames.lockpicking.currentAngle = angle;
              UI.renderLockpicking();
            }
          }
        }, { passive: true });
      });
      window.addEventListener("keydown", (e) => {
        this.lastInputTime = Date.now();
        this.inputMethod = "key";
        const preventKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Space", "PageUp", "PageDown", "Home", "End"];
        const zielTag = e.target && typeof e.target.tagName === "string" ? e.target.tagName.toLowerCase() : "";
        if (!["input", "textarea"].includes(zielTag)) {
          if (preventKeys.includes(e.key)) e.preventDefault();
        }
        this.handleKeyDown(e);
      }, { passive: false });
      window.addEventListener("keyup", (e) => {
        if (Game.state?.view === "lockpicking") {
          if ([" ", "ArrowUp", "w", "Enter"].includes(e.key)) MiniGames.lockpicking.releaseLock();
        }
      });
    },
    handleKeyDown: function(e) {
      if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
      if (document.getElementById("vault-anim-layer")) return;
      if (this.deleteMode) return;
      if (!e.__fenster && typeof document !== "undefined" && document.body && document.body.classList.contains("fenster-offen")) {
        const menueOffen = this.els.navMenu && !this.els.navMenu.classList.contains("hidden");
        if (e.key !== "Escape" || !menueOffen) return;
      }
      if (this.charSelectMode) {
        if (e.key === "ArrowUp") this.navigateCharSlot(-1);
        else if (e.key === "ArrowDown") this.navigateCharSlot(1);
        else if (e.key === "Enter") this.triggerCharSlot();
        else if (["Delete", "Backspace"].includes(e.key)) this.triggerDeleteSlot();
        return;
      }
      if (!Game.state || Game.state.isGameOver) {
        if (this.els.gameOver && !this.els.gameOver.classList.contains("hidden") && (e.key === "Enter" || e.key === " ")) location.reload();
        return;
      }
      if (Game.state.view === "lockpicking") {
        if (["ArrowLeft", "a"].includes(e.key)) MiniGames.lockpicking.rotatePin(-5);
        else if (["ArrowRight", "d"].includes(e.key)) MiniGames.lockpicking.rotatePin(5);
        else if ([" ", "ArrowUp", "w", "Enter"].includes(e.key)) MiniGames.lockpicking.rotateLock();
        else if (e.key === "Escape") MiniGames.lockpicking.end();
        return;
      }
      if (Game.state.view === "hacking") {
        if (e.key === "Escape") MiniGames.hacking.end();
        return;
      }
      const navEingabeEl = typeof document !== "undefined" ? document.getElementById("nav-eingabe") : null;
      const navEingabeOffen = Boolean(
        navEingabeEl && !navEingabeEl.classList.contains("hidden") && navEingabeEl.style.display !== "none"
      );
      if (e.key === "Escape") {
        if (navEingabeOffen && typeof this.schliesseNavigation === "function") {
          e.preventDefault();
          this.schliesseNavigation();
          return;
        }
        if (Game.state.inDialog) return;
        if (this.els.playerList?.style.display === "flex") this.togglePlayerList();
        else if (this.els.navMenu && !this.els.navMenu.classList.contains("hidden")) {
          const system = document.getElementById("menu-system");
          if (system && !system.hidden) {
            this.menueSeite(false);
            document.getElementById("btn-menu-system")?.focus();
          } else this.toggleMenu();
        } else if (Game.state.view === "city") Game.leaveCity();
        else if (["shop", "clinic", "crafting"].includes(Game.state.view)) UI.renderCity?.();
        else if (Game.state.view !== "map") this.switchView("map");
        else this.toggleMenu();
        return;
      }
      if (navEingabeOffen) {
        const aktiv = typeof document !== "undefined" ? document.activeElement : null;
        const inZahlenfeld = Boolean(aktiv && navEingabeEl.contains(aktiv) && aktiv.tagName === "INPUT");
        if (inZahlenfeld) {
          if (e.key === "Enter" && typeof this.setzeNavigation === "function") {
            e.preventDefault();
            this.setzeNavigation();
          }
          return;
        }
      }
      if (Game.state.inDialog) {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key)) {
          this.navigateFocus(["ArrowRight", "d", "ArrowDown", "s"].includes(e.key) ? 1 : -1);
        } else if (e.key === "Enter" || e.key === " ") this.triggerFocus();
        return;
      }
      if (Game.state.view === "combat") {
        if (typeof Combat !== "undefined") {
          if (["ArrowUp", "w"].includes(e.key)) Combat.moveSelection(-1);
          else if (["ArrowDown", "s"].includes(e.key)) Combat.moveSelection(1);
          else if ([" ", "Enter"].includes(e.key)) Combat.confirmSelection();
        }
        return;
      }
      const isMenuOpen = this.els.navMenu && !this.els.navMenu.classList.contains("hidden");
      if (Game.state.view !== "map" || isMenuOpen) {
        let isGrid = Game.state.view === "inventory" && !isMenuOpen;
        if (["ArrowUp", "w"].includes(e.key)) this.navigateFocus(isGrid ? -4 : -1);
        else if (["ArrowDown", "s"].includes(e.key)) this.navigateFocus(isGrid ? 4 : 1);
        else if (["ArrowLeft", "a"].includes(e.key)) this.navigateFocus(-1);
        else if (["ArrowRight", "d"].includes(e.key)) this.navigateFocus(1);
        else if (["Enter", " "].includes(e.key)) this.triggerFocus();
        return;
      }
      if (Game.state.view === "map") {
        const coopWalking = window.CoopSession && typeof window.CoopSession.isWalking === "function" && window.CoopSession.isWalking();
        const moveFn = coopWalking ? (dx, dy) => window.CoopSession.move(dx, dy) : (dx, dy) => Game.move(dx, dy);
        if (["w", "ArrowUp"].includes(e.key)) moveFn(0, -1);
        else if (["s", "ArrowDown"].includes(e.key)) moveFn(0, 1);
        else if (["a", "ArrowLeft"].includes(e.key)) moveFn(-1, 0);
        else if (["d", "ArrowRight"].includes(e.key)) moveFn(1, 0);
        if (coopWalking) return;
        const k = e.key.toLowerCase();
        if (k === "i") this.switchView("inventory");
        else if (k === "c") {
          this.charTab = "status";
          this.switchView("char");
        } else if (k === "m") this.switchView("map");
        else if (k === "j") this.switchView("quests");
      }
    },
    // --- TOUCH JOYSTICK ---
    handleTouchStart: function(e) {
      if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
      if (e.target.tagName === "BUTTON" || e.target.closest("button") || e.target.closest(".no-joystick") || e.target.closest("#val-sector-display") || e.target.closest("[data-coop-interactive]") || e.target.closest(".coop-sector-lab")) return;
      if (!Game.state || Game.state.view !== "map" || Game.state.inDialog || this.touchState.active) return;
      const touch = e.changedTouches[0];
      Object.assign(this.touchState, {
        active: true,
        id: touch.identifier,
        startX: touch.clientX,
        startY: touch.clientY,
        currentX: touch.clientX,
        currentY: touch.clientY,
        moveDir: { x: 0, y: 0 }
      });
      this.showJoystick(touch.clientX, touch.clientY);
      if (this.touchState.timer) clearInterval(this.touchState.timer);
      this.touchState.timer = setInterval(() => this.processJoystickMovement(), 150);
    },
    handleTouchMove: function(e) {
      if (!this.touchState.active) return;
      let touch = null;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.touchState.id) {
          touch = e.changedTouches[i];
          break;
        }
      }
      if (!touch) return;
      e.preventDefault();
      this.touchState.currentX = touch.clientX;
      this.touchState.currentY = touch.clientY;
      this.updateJoystickVisuals();
      this.calculateDirection();
    },
    handleTouchEnd: function(e) {
      if (!this.touchState.active) return;
      let found = false;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this.touchState.id) {
          found = true;
          break;
        }
      }
      if (!found) return;
      this.stopJoystick();
    },
    stopJoystick: function() {
      if (this.touchState.timer) {
        clearInterval(this.touchState.timer);
        this.touchState.timer = null;
      }
      this.touchState.active = false;
      this.touchState.id = null;
      this.touchState.moveDir = { x: 0, y: 0 };
      this.hideJoystick();
    },
    calculateDirection: function() {
      const dx = this.touchState.currentX - this.touchState.startX;
      const dy = this.touchState.currentY - this.touchState.startY;
      const threshold = 20;
      if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) {
        this.touchState.moveDir = { x: 0, y: 0 };
        return;
      }
      if (Math.abs(dx) > Math.abs(dy)) {
        this.touchState.moveDir = { x: dx > 0 ? 1 : -1, y: 0 };
      } else {
        this.touchState.moveDir = { x: 0, y: dy > 0 ? 1 : -1 };
      }
    },
    processJoystickMovement: function() {
      if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
      const d = this.touchState.moveDir;
      if (d.x !== 0 || d.y !== 0) {
        if (window.CoopSession && typeof window.CoopSession.isWalking === "function" && window.CoopSession.isWalking()) {
          window.CoopSession.move(d.x, d.y);
        } else {
          Game.move(d.x, d.y);
        }
      }
    },
    showJoystick: function(x, y) {
      if (!this.els.joyBase) this.restoreOverlay();
      if (this.els.joyBase) {
        this.els.joyBase.style.left = x - 50 + "px";
        this.els.joyBase.style.top = y - 50 + "px";
        this.els.joyBase.style.display = "block";
      }
      if (this.els.joyStick) {
        this.els.joyStick.style.left = x - 25 + "px";
        this.els.joyStick.style.top = y - 25 + "px";
        this.els.joyStick.style.display = "block";
      }
    },
    updateJoystickVisuals: function() {
      if (!this.els.joyBase) return;
      const dx = this.touchState.currentX - this.touchState.startX;
      const dy = this.touchState.currentY - this.touchState.startY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 40;
      let visualX = dx;
      let visualY = dy;
      if (dist > maxDist) {
        const ratio = maxDist / dist;
        visualX = dx * ratio;
        visualY = dy * ratio;
      }
      this.els.joyStick.style.transform = `translate(${visualX}px, ${visualY}px)`;
    },
    hideJoystick: function() {
      if (this.els.joyBase) this.els.joyBase.style.display = "none";
      if (this.els.joyStick) {
        this.els.joyStick.style.display = "none";
        this.els.joyStick.style.transform = "translate(0px, 0px)";
      }
    },
    toggleMenu: function() {
      if (!this.els.navMenu) return;
      const isHidden = this.els.navMenu.classList.contains("hidden");
      if (isHidden) {
        this.menueSeite(false);
        this.els.navMenu.classList.remove("hidden");
        this.els.navMenu.style.display = "flex";
      } else {
        this.els.navMenu.classList.add("hidden");
        this.els.navMenu.style.display = "none";
        this.menueSeite(false);
      }
      this.focusIndex = -1;
      this.refreshFocusables();
    },
    refreshFocusables: function() {
      let container = this.els.view;
      const navEingabe = typeof document !== "undefined" ? document.getElementById("nav-eingabe") : null;
      if (navEingabe && !navEingabe.classList.contains("hidden") && navEingabe.style.display !== "none") {
        container = navEingabe;
      } else if (Game.state && Game.state.inDialog && this.els.dialog && this.els.dialog.style.display !== "none") {
        container = this.els.dialog;
      } else if (this.els.navMenu && !this.els.navMenu.classList.contains("hidden")) {
        container = this.els.navMenu;
      } else if (this.els.playerList && this.els.playerList.style.display === "flex") {
        container = this.els.playerList;
      }
      if (!container) return;
      const buttons = Array.from(container.querySelectorAll("button:not([disabled])"));
      this.focusableEls = buttons.filter((b) => b.offsetParent !== null && b.style.display !== "none");
      if (this.inputMethod === "touch") {
        this.focusIndex = -1;
      } else {
        if (this.focusIndex >= this.focusableEls.length) this.focusIndex = 0;
        if (this.focusIndex < 0 && this.focusableEls.length > 0) this.focusIndex = 0;
      }
      this.updateFocusVisuals();
    },
    navigateFocus: function(delta) {
      if (this.focusableEls.length === 0) this.refreshFocusables();
      if (this.focusableEls.length === 0) return;
      if (this.focusIndex === -1) {
        this.focusIndex = delta > 0 ? 0 : this.focusableEls.length - 1;
      } else {
        this.focusIndex += delta;
      }
      if (this.focusIndex < 0) this.focusIndex = this.focusableEls.length - 1;
      if (this.focusIndex >= this.focusableEls.length) this.focusIndex = 0;
      this.updateFocusVisuals();
    },
    updateFocusVisuals: function() {
      document.querySelectorAll(".key-focus").forEach((el) => el.classList.remove("key-focus"));
      if (this.inputMethod === "key" && this.focusIndex !== -1 && this.focusableEls[this.focusIndex]) {
        const el = this.focusableEls[this.focusIndex];
        el.classList.add("key-focus");
        el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      }
    },
    triggerFocus: function() {
      if (this.focusableEls[this.focusIndex]) {
        this.focusableEls[this.focusIndex].click();
      }
    }
  });

  // src/ui/ui_view_inv.js
  Object.assign(UI, {
    // [v0.7.0] VIEW STATE
    charTab: "status",
    // --- INVENTAR ---
    renderInventory: function() {
      const list = document.getElementById("inventory-list");
      const countDisplay = document.getElementById("inv-count");
      const capsDisplay = document.getElementById("inv-caps");
      if (!list) return;
      list.innerHTML = "";
      if (capsDisplay) capsDisplay.textContent = Game.state.caps;
      const usedSlots = Game.getUsedSlots();
      const maxSlots = Game.getMaxSlots();
      if (countDisplay) {
        let backpackName = "";
        let backpackId = null;
        if (Game.state.equip && Game.state.equip.back) {
          const bp = Game.state.equip.back;
          backpackName = bp.props && bp.props.name ? bp.props.name : bp.name;
          backpackId = bp.id || null;
        }
        countDisplay.innerHTML = `
                <div class="flex flex-col items-end leading-tight">
                    <span class="text-sm">${usedSlots} / ${maxSlots}</span>
                    ${backpackName ? `<span class="flex items-center gap-1 text-[10px] text-[#39ff14] font-bold tracking-wider border-t border-green-900 mt-0.5 pt-0.5">${UI.itemSymbol(backpackId, "back", "klein")} ${backpackName}</span>` : '<span class="text-[9px] text-gray-600 border-t border-gray-800 mt-0.5 pt-0.5">KEIN RUCKSACK</span>'}
                </div>
            `;
        countDisplay.className = usedSlots >= maxSlots ? "text-red-500 font-bold animate-pulse" : "text-[#39ff14] font-mono";
      }
      const bildId = (itemDef, entry) => entry && entry.id || itemDef && itemDef.id || null;
      const itemBild = (itemDef, entry) => UI.itemSymbol(bildId(itemDef, entry), itemDef && itemDef.type, "gross");
      const ZELLE_HOEHE = "h-24";
      const createBtn = (itemDef, entry, isEquipped, label, onClick) => {
        const btn = document.createElement("div");
        let cssClass = `relative border border-green-500 bg-green-900/30 w-full ${ZELLE_HOEHE} flex flex-col items-center justify-center transition-colors group`;
        if (onClick) cssClass += " cursor-pointer hover:border-[#39ff14] hover:bg-green-900/60 hover:shadow-[0_0_10px_rgba(57,255,20,0.5)]";
        else cssClass += " cursor-default opacity-80";
        if (entry && entry.isNew && !isEquipped) {
          cssClass += " new-item-glow";
        }
        btn.className = cssClass;
        let displayName = entry.props && entry.props.name ? entry.props.name : itemDef.name;
        let extraClass = entry.props && entry.props.color ? entry.props.color : "";
        const countDisplay2 = entry.count > 1 || itemDef.type === "ammo" ? `<div class="absolute top-0 right-0 bg-green-900 text-[#39ff14] text-[11px] px-1 font-mono border-l border-b border-green-700">${entry.count}</div>` : "";
        btn.innerHTML = `
                <div class="flex items-center justify-center">${itemBild(itemDef, entry)}</div>
                <div class="text-[11px] leading-tight truncate max-w-full px-1 font-bold text-green-300 ${extraClass}">${displayName}</div>
                ${countDisplay2}
            `;
        if (isEquipped) {
          const overlay = document.createElement("div");
          overlay.className = "absolute inset-0 bg-black/60 border-2 border-green-500 flex items-center justify-center text-green-500 font-bold tracking-widest text-[10px] pointer-events-none";
          overlay.textContent = label || "AUSGERÜSTET";
          btn.appendChild(overlay);
          btn.style.borderColor = "#39ff14";
        }
        const markAsRead = () => {
          if (entry && entry.isNew) {
            entry.isNew = false;
            btn.classList.remove("new-item-glow");
          }
        };
        btn.onmouseenter = markAsRead;
        btn.onclick = (e) => {
          e.stopPropagation();
          markAsRead();
          if (onClick) onClick();
        };
        return btn;
      };
      const cats = {
        equip: { label: "AUSRÜSTUNG", items: [] },
        aid: { label: "HILFSMITTEL", items: [] },
        misc: { label: "MATERIAL", items: [] }
      };
      const equippedList = [];
      Game.state.inventory.forEach((entry, index) => {
        if (entry.count <= 0) return;
        const item = Game.items[entry.id];
        if (!item) return;
        if (entry.id === "camp_kit" && Game.state.camp) {
          const btn2 = createBtn(item, entry, true, "AUFGESTELLT", null);
          equippedList.push(btn2);
          return;
        }
        const onClick = () => UI.showItemConfirm(index);
        const btn = createBtn(item, entry, false, null, onClick);
        if (["weapon", "head", "body", "arms", "legs", "feet", "back", "tool"].includes(item.type)) {
          cats.equip.items.push(btn);
        } else if (item.type === "consumable") {
          cats.aid.items.push(btn);
        } else {
          cats.misc.items.push(btn);
        }
      });
      let hasItems = false;
      ["equip", "aid", "misc"].forEach((key6) => {
        if (cats[key6].items.length > 0) {
          hasItems = true;
          const header = document.createElement("div");
          header.className = "col-span-full bg-green-900/40 text-green-300 text-xs font-bold px-2 py-1 mt-2 border-b border-green-700 tracking-wider flex items-center gap-2";
          header.innerHTML = cats[key6].label;
          list.appendChild(header);
          cats[key6].items.forEach((btn) => list.appendChild(btn));
        }
      });
      const slots = ["weapon", "head", "body", "arms", "legs", "feet", "back"];
      slots.forEach((slot) => {
        const equippedItem = Game.state.equip[slot];
        if (!equippedItem) return;
        let baseDef = Game.items[equippedItem.id];
        if (!baseDef) {
          const key6 = Object.keys(Game.items).find((k) => Game.items[k].name === equippedItem.name);
          if (key6) baseDef = Game.items[key6];
        }
        if (!baseDef) baseDef = equippedItem;
        const onClick = () => UI.showEquippedDialog(slot);
        const fakeEntry = {
          id: equippedItem.id,
          count: 1,
          props: equippedItem.props,
          isNew: false
        };
        const btn = createBtn(baseDef, fakeEntry, true, "AUSGERÜSTET", onClick);
        equippedList.push(btn);
      });
      if (equippedList.length > 0) {
        const sep = document.createElement("div");
        sep.className = "col-span-full flex items-center justify-center text-[10px] text-green-900 font-bold tracking-widest my-2 opacity-80 mt-6";
        sep.innerHTML = "<span class='bg-black px-2 border-b border-green-900 w-full text-center'>--- AKTIV AUSGERÜSTET ---</span>";
        list.appendChild(sep);
        equippedList.forEach((b) => list.appendChild(b));
      }
      if (!hasItems && equippedList.length === 0) {
        list.innerHTML = '<div class="col-span-full text-center text-gray-500 italic mt-10">Leerer Rucksack...</div>';
      }
    }
  });

  // src/ui/ui_view_world.js
  Object.assign(UI, {
    mapState: {
      offsetX: 0,
      offsetY: 0,
      scale: 3,
      minScale: 0.5,
      maxScale: 12,
      isDragging: false,
      isPinching: false,
      lastX: 0,
      lastY: 0,
      pinchStartDist: 0,
      pinchStartScale: 3,
      needsRender: true,
      centeredOnce: false,
      worldBuffer: null,
      lastExploredCount: 0
    },
    getTouchDistance: function(t1, t2) {
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    },
    initWorldMapInteraction: function() {
      const cvs = document.getElementById("world-map-canvas");
      if (!cvs) return;
      if (Game.state && Game.state.player && !this.mapState.centeredOnce) {
        const rect = cvs.getBoundingClientRect();
        if (rect.width > 0) {
          this.centerMapOnPlayer(cvs, rect);
          this.mapState.centeredOnce = true;
        }
      }
      this.updateWorldBuffer();
      const karte = this.mapState;
      cvs.onmousedown = (e) => {
        if (e.button !== 0) return;
        if (karte.letzterTouch && Date.now() - karte.letzterTouch < 500) return;
        karte.isDragging = true;
        karte.lastX = e.clientX;
        karte.lastY = e.clientY;
        karte.downX = e.clientX;
        karte.downY = e.clientY;
        karte.maxBewegt = 0;
        cvs.style.cursor = "grabbing";
      };
      cvs.onmousemove = (e) => {
        if (karte.isDragging) {
          const dx = e.clientX - karte.lastX;
          const dy = e.clientY - karte.lastY;
          karte.offsetX += dx;
          karte.offsetY += dy;
          karte.lastX = e.clientX;
          karte.lastY = e.clientY;
          const dist = Math.hypot(e.clientX - (karte.downX ?? e.clientX), e.clientY - (karte.downY ?? e.clientY));
          if (dist > (karte.maxBewegt || 0)) karte.maxBewegt = dist;
          karte.needsRender = true;
        }
      };
      const klickPunkt = (e) => {
        const endDist = Math.hypot(e.clientX - (karte.downX ?? -9999), e.clientY - (karte.downY ?? -9999));
        return Math.max(karte.maxBewegt || 0, endDist) <= 10;
      };
      cvs.onmouseup = (e) => {
        if (karte.letzterTouch && Date.now() - karte.letzterTouch < 500) return;
        const warKlick = karte.isDragging && klickPunkt(e);
        karte.isDragging = false;
        cvs.style.cursor = "move";
        if (!warKlick) return;
        const rect = cvs.getBoundingClientRect();
        if (typeof Navigation !== "undefined" && Navigation.markerSetzen) {
          Navigation.markerSetzen(e.clientX - rect.left, e.clientY - rect.top, karte);
        }
      };
      cvs.onmouseleave = () => {
        karte.isDragging = false;
        cvs.style.cursor = "move";
      };
      cvs.onwheel = (e) => {
        e.preventDefault();
        const zoomFactor = 1.1;
        const dir = e.deltaY < 0 ? 1 : -1;
        let newScale = karte.scale * (dir > 0 ? zoomFactor : 1 / zoomFactor);
        newScale = Math.max(karte.minScale, Math.min(karte.maxScale, newScale));
        const rect = cvs.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        karte.offsetX = mx - (mx - karte.offsetX) / karte.scale * newScale;
        karte.offsetY = my - (my - karte.offsetY) / karte.scale * newScale;
        karte.scale = newScale;
        karte.needsRender = true;
      };
      cvs.ontouchstart = (e) => {
        if (e.cancelable) e.preventDefault();
        karte.letzterTouch = Date.now();
        if (e.touches.length === 1) {
          karte.isDragging = true;
          karte.isPinching = false;
          karte.lastX = e.touches[0].clientX;
          karte.lastY = e.touches[0].clientY;
          karte.downX = e.touches[0].clientX;
          karte.downY = e.touches[0].clientY;
          karte.maxBewegt = 0;
          karte.pinchBeruehrt = false;
        } else if (e.touches.length === 2) {
          karte.pinchBeruehrt = true;
          karte.isDragging = false;
          karte.isPinching = true;
          karte.pinchStartDist = this.getTouchDistance(e.touches[0], e.touches[1]);
          karte.pinchStartScale = karte.scale;
        }
      };
      cvs.ontouchmove = (e) => {
        if (e.cancelable) e.preventDefault();
        karte.letzterTouch = Date.now();
        if (karte.isDragging && e.touches.length === 1) {
          const dx = e.touches[0].clientX - karte.lastX;
          const dy = e.touches[0].clientY - karte.lastY;
          karte.offsetX += dx;
          karte.offsetY += dy;
          karte.lastX = e.touches[0].clientX;
          karte.lastY = e.touches[0].clientY;
          const dist = Math.hypot(
            e.touches[0].clientX - (karte.downX ?? e.touches[0].clientX),
            e.touches[0].clientY - (karte.downY ?? e.touches[0].clientY)
          );
          if (dist > (karte.maxBewegt || 0)) karte.maxBewegt = dist;
          karte.needsRender = true;
        } else if (karte.isPinching && e.touches.length === 2) {
          const newDist = this.getTouchDistance(e.touches[0], e.touches[1]);
          const scaleRatio = newDist / karte.pinchStartDist;
          let newScale = karte.pinchStartScale * scaleRatio;
          newScale = Math.max(karte.minScale, Math.min(karte.maxScale, newScale));
          const rect = cvs.getBoundingClientRect();
          const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
          const my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
          karte.offsetX = mx - (mx - karte.offsetX) / karte.scale * newScale;
          karte.offsetY = my - (my - karte.offsetY) / karte.scale * newScale;
          karte.scale = newScale;
          karte.needsRender = true;
        }
      };
      cvs.ontouchend = (e) => {
        if (e.cancelable) e.preventDefault();
        karte.letzterTouch = Date.now();
        const beruhrung = e.changedTouches && e.changedTouches[0];
        const endDist = beruhrung ? Math.hypot(beruhrung.clientX - (karte.downX ?? -9999), beruhrung.clientY - (karte.downY ?? -9999)) : 9999;
        const warTipp = karte.isDragging && !karte.pinchBeruehrt && beruhrung && Math.max(karte.maxBewegt || 0, endDist) <= 14;
        karte.isDragging = false;
        if (e.touches.length < 2) karte.isPinching = false;
        if (!warTipp) return;
        const rect = cvs.getBoundingClientRect();
        if (typeof Navigation !== "undefined" && Navigation.markerSetzen) {
          Navigation.markerSetzen(beruhrung.clientX - rect.left, beruhrung.clientY - rect.top, karte);
        }
      };
      cvs.ontouchcancel = () => {
        karte.isDragging = false;
        karte.isPinching = false;
      };
    },
    updateWorldBuffer: function() {
      if (!Game.state || !Game.state.explored) return;
      const totalW = Game.WORLD_W * Game.MAP_W;
      const totalH = Game.WORLD_H * Game.MAP_H;
      if (!this.mapState.worldBuffer) {
        this.mapState.worldBuffer = document.createElement("canvas");
        this.mapState.worldBuffer.width = totalW;
        this.mapState.worldBuffer.height = totalH;
        const ctx2 = this.mapState.worldBuffer.getContext("2d");
        ctx2.fillStyle = "#000000";
        ctx2.fillRect(0, 0, totalW, totalH);
        this.mapState.lastExploredCount = 0;
      }
      const ctx = this.mapState.worldBuffer.getContext("2d");
      const keys = Object.keys(Game.state.explored);
      if (keys.length === this.mapState.lastExploredCount) return;
      const colors = {
        ".": "#4a4036",
        ",": "#6e6259",
        "_": "#8b5a2b",
        '"': "#1a3300",
        ";": "#1e1e11",
        "~": "#2244aa",
        "^": "#6b5b45",
        "Y": "#333333",
        "#": "#222222",
        "=": "#555555",
        "+": "#654321",
        "t": "#0f2405",
        "V": "#ffcc00",
        "C": "#ff4400",
        "G": "#cccccc",
        "X": "#8B4513"
      };
      keys.forEach((key6) => {
        const parts2 = key6.split("_");
        if (parts2.length !== 2) return;
        const [sx, sy] = parts2[0].split(",").map(Number);
        const [lx, ly] = parts2[1].split(",").map(Number);
        const tileChar = Game.state.explored[key6];
        const gx = sx * Game.MAP_W + lx;
        const gy = sy * Game.MAP_H + ly;
        ctx.fillStyle = colors[tileChar] || "#4a4036";
        ctx.fillRect(gx, gy, 1, 1);
      });
      this.mapState.lastExploredCount = keys.length;
      this.mapState.needsRender = true;
    },
    centerMapOnPlayer: function(cvs, rect) {
      if (!Game.state) return;
      this.mapState.scale = 3;
      const globalX = Game.state.sector.x * Game.MAP_W + Game.state.player.x;
      const globalY = Game.state.sector.y * Game.MAP_H + Game.state.player.y;
      this.mapState.offsetX = rect.width / 2 - globalX * this.mapState.scale;
      this.mapState.offsetY = rect.height / 2 - globalY * this.mapState.scale;
      this.mapState.needsRender = true;
    },
    renderWorldMap: function() {
      if (!Game || !Game.state) return;
      const cvs = document.getElementById("world-map-canvas");
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      const dpr = window.devicePixelRatio || 1;
      const rect = cvs.parentElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        requestAnimationFrame(() => this.renderWorldMap());
        return;
      }
      const targetWidth = Math.floor(rect.width * dpr);
      const targetHeight = Math.floor(rect.height * dpr);
      if (cvs.width !== targetWidth || cvs.height !== targetHeight) {
        cvs.width = targetWidth;
        cvs.height = targetHeight;
        ctx.scale(dpr, dpr);
        ctx.imageSmoothingEnabled = false;
        this.centerMapOnPlayer(cvs, rect);
        this.mapState.needsRender = true;
      }
      if (!cvs.dataset.init) {
        this.initWorldMapInteraction();
        cvs.dataset.init = "true";
        if (!this.mapState.centeredOnce) {
          this.centerMapOnPlayer(cvs, rect);
          this.mapState.centeredOnce = true;
        }
      }
      this.updateWorldBuffer();
      ctx.fillStyle = "#050a05";
      ctx.fillRect(0, 0, rect.width, rect.height);
      const s = this.mapState.scale;
      const ox = this.mapState.offsetX;
      const oy = this.mapState.offsetY;
      if (this.mapState.worldBuffer) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          this.mapState.worldBuffer,
          ox,
          oy,
          this.mapState.worldBuffer.width * s,
          this.mapState.worldBuffer.height * s
        );
      }
      ctx.strokeStyle = "rgba(0, 255, 0, 0.1)";
      ctx.lineWidth = 1;
      const gridSize = 50 * s;
      const startGridX = Math.floor(-ox / gridSize);
      const endGridX = Math.ceil((rect.width - ox) / gridSize);
      const startGridY = Math.floor(-oy / gridSize);
      const endGridY = Math.ceil((rect.height - oy) / gridSize);
      ctx.beginPath();
      for (let x = startGridX; x <= endGridX; x++) {
        const pos = ox + x * gridSize;
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, rect.height);
      }
      for (let y = startGridY; y <= endGridY; y++) {
        const pos = oy + y * gridSize;
        ctx.moveTo(0, pos);
        ctx.lineTo(rect.width, pos);
      }
      ctx.stroke();
      const currSX = Game.state.sector.x;
      const currSY = Game.state.sector.y;
      const pGlobalX = currSX * Game.MAP_W + Game.state.player.x;
      const pGlobalY = currSY * Game.MAP_H + Game.state.player.y;
      const pDrawX = pGlobalX * s + ox + s / 2;
      const pDrawY = pGlobalY * s + oy + s / 2;
      const pulse = 10 + Math.sin(Date.now() / 200) * 3;
      ctx.fillStyle = "rgba(0, 255, 0, 0.3)";
      ctx.beginPath();
      ctx.arc(pDrawX, pDrawY, Math.max(5, pulse * (s / 3)), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#39ff14";
      ctx.beginPath();
      ctx.arc(pDrawX, pDrawY, Math.max(2, 4 * (s / 3)), 0, Math.PI * 2);
      ctx.fill();
      if (typeof Navigation !== "undefined" && Navigation.zeichnen) {
        Navigation.zeichnen(ctx, this.mapState, Game.MAP_W || 50);
      }
      let activePOIs = [];
      if (typeof WorldGen !== "undefined" && WorldGen.locations) {
        if (WorldGen.locations.vault) activePOIs.push({ x: WorldGen.locations.vault.x, y: WorldGen.locations.vault.y, type: "V" });
        if (WorldGen.locations.city) activePOIs.push({ x: WorldGen.locations.city.x, y: WorldGen.locations.city.y, type: "C" });
        if (WorldGen.locations.ghostTown) activePOIs.push({ x: WorldGen.locations.ghostTown.x, y: WorldGen.locations.ghostTown.y, type: "G" });
      } else if (Game.state.worldPOIs) {
        activePOIs = Game.state.worldPOIs;
      }
      activePOIs.forEach((poi) => {
        const mapW = Game.MAP_W || 50;
        const mapH = Game.MAP_H || 50;
        const px = (poi.x * mapW + mapW / 2) * s + ox;
        const py = (poi.y * mapH + mapH / 2) * s + oy;
        if (px > -50 && px < rect.width + 50 && py > -50 && py < rect.height + 50) {
          ctx.font = `bold ${Math.max(12, 16 * (s / 3))}px VT323, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          let icon = "❓";
          if (poi.type === "V") icon = "⚙️";
          if (poi.type === "C") icon = "🏙️";
          if (poi.type === "G") icon = "👻";
          ctx.shadowColor = "black";
          ctx.shadowBlur = 4;
          ctx.fillStyle = "#fff";
          ctx.fillText(icon, px, py);
          ctx.shadowBlur = 0;
        }
      });
      if (Game.state.camp && Game.state.camp.sector) {
        const mapW = Game.MAP_W || 50;
        const mapH = Game.MAP_H || 50;
        const campX = Number.isFinite(Number(Game.state.camp.x)) ? Number(Game.state.camp.x) : mapW / 2;
        const campY = Number.isFinite(Number(Game.state.camp.y)) ? Number(Game.state.camp.y) : mapH / 2;
        const cx = (Game.state.camp.sector.x * mapW + campX + 0.5) * s + ox;
        const cy = (Game.state.camp.sector.y * mapH + campY + 0.5) * s + oy;
        if (cx > -50 && cx < rect.width + 50 && cy > -50 && cy < rect.height + 50) {
          const campPulse = 8 + Math.sin(Date.now() / 260) * 2.5;
          ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(7, campPulse * (s / 3)), 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#facc15";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.font = `bold ${Math.max(12, 16 * (s / 3))}px VT323, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.shadowColor = "black";
          ctx.shadowBlur = 5;
          ctx.fillStyle = "#fde047";
          ctx.fillText("⛺", cx, cy);
          if (s >= 2) {
            ctx.font = `bold ${Math.max(10, 11 * (s / 3))}px VT323, monospace`;
            ctx.fillText("LAGER", cx, cy + Math.max(12, 14 * (s / 3)));
          }
          ctx.shadowBlur = 0;
        }
      }
      this.drawCompass(ctx, rect.width, rect.height);
      this.updateLocationText();
      if (Game.state.view === "worldmap") requestAnimationFrame(() => this.renderWorldMap());
    },
    drawBackgroundGrid: function(ctx, w, h) {
    },
    drawCompass: function(ctx, w, h) {
      const cx = w - 60;
      const cy = h - 60;
      const r = 30;
      ctx.fillStyle = "rgba(0, 20, 0, 0.8)";
      ctx.strokeStyle = "#00ff00";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#00ff00";
      ctx.font = "bold 12px VT323, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", cx, cy - r + 10);
      ctx.fillText("S", cx, cy + r - 10);
      ctx.fillText("W", cx - r + 10, cy);
      ctx.fillText("O", cx + r - 10, cy);
      ctx.strokeStyle = "rgba(0, 255, 0, 0.3)";
      ctx.beginPath();
      ctx.moveTo(cx, cy - r + 15);
      ctx.lineTo(cx, cy + r - 15);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r + 15, cy);
      ctx.lineTo(cx + r - 15, cy);
      ctx.stroke();
      const navInfo = typeof Navigation !== "undefined" && Navigation.richtung ? Navigation.richtung() : null;
      if (navInfo && !Navigation.angekommen()) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(navInfo.grad * Math.PI / 180);
        ctx.fillStyle = "#39ff14";
        ctx.strokeStyle = "#39ff14";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -(r - 13));
        ctx.lineTo(4.5, 3);
        ctx.lineTo(0, 0);
        ctx.lineTo(-4.5, 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#39ff14";
      ctx.beginPath();
      ctx.arc(cx, cy, 2, 0, Math.PI * 2);
      ctx.fill();
    },
    updateLocationText: function() {
      const el = document.getElementById("world-location-text");
      if (!el) return;
      if (!this._lastLocUpdate || Date.now() - this._lastLocUpdate > 500) {
        let txt = `SEKTOR [${Game.state.sector.x}, ${Game.state.sector.y}]`;
        if (Game.state.zone) {
          let zoneName = Game.state.zone.split("(")[0].trim();
          txt += ` // ${zoneName.toUpperCase()}`;
        } else {
          txt += " // UNBEKANNTES GEBIET";
        }
        if (typeof Navigation !== "undefined" && Navigation.stand && Navigation.stand()) {
          const ziel = Navigation.stand();
          if (Navigation.angekommen && Navigation.angekommen()) {
            txt += ` // ZIEL [${ziel.x}, ${ziel.y}] ERREICHT`;
          } else {
            const info = Navigation.richtung ? Navigation.richtung() : null;
            txt += info ? ` // ZIEL [${ziel.x}, ${ziel.y}] (${info.himmel} · ${info.felder} FELDER)` : ` // ZIEL [${ziel.x}, ${ziel.y}]`;
          }
        }
        if (Game.state.camp && Game.state.camp.sector) {
          txt += ` // ⛺ LAGER [${Game.state.camp.sector.x}, ${Game.state.camp.sector.y}]`;
        }
        el.innerText = txt;
        this._lastLocUpdate = Date.now();
      }
    }
  });

  // src/ui/ui_view_town.js
  Object.assign(UI, {
    // Default Shop Menge & Modus
    shopQty: 1,
    shopMode: "buy",
    // ==========================================
    // === KLINIK (Dr. Zimmermann) ===
    // ==========================================
    renderClinic: function() {
      Game.state.view = "clinic";
      const view = document.getElementById("view-container");
      if (!view) return;
      view.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "pip-window relative";
      wrapper.innerHTML = `
            <div class="pip-header">
                <h2 class="pip-title">DR. ZIMMERMANN</h2>
                <div class="text-xs text-green-500 tracking-widest uppercase">MEDIZINISCHES ZENTRUM</div>
            </div>
            
            <div class="flex-1 flex flex-col items-center justify-center gap-5 text-center overflow-y-auto custom-scroll min-h-0">
                <div class="text-6xl glow-text" aria-hidden="true">⚕️</div>
                
                <div class="pip-subpanel p-4 w-full max-w-md border-2 border-green-700">
                    <div class="text-yellow-400 mb-2 font-bold border-b border-green-800 pb-1 tracking-widest text-sm">PATIENTEN STATUS</div>
                    <div class="flex justify-between text-lg font-mono mb-1">
                        <span class="text-green-400">GESUNDHEIT:</span> 
                        <span class="${Game.state.hp < Game.state.maxHp ? "text-red-400 blink-red font-bold" : "text-[#39ff14] font-bold"}">${Math.floor(Game.state.hp)} / ${Game.state.maxHp}</span>
                    </div>
                    <div class="flex justify-between text-lg font-mono">
                        <span class="text-green-400">STRAHLUNG:</span> 
                        <span class="${Game.state.rads > 0 ? "text-yellow-400 animate-pulse font-bold" : "text-[#39ff14] font-bold"}">${Math.floor(Game.state.rads)} RADS</span>
                    </div>
                </div>

                <div class="text-green-300/85 italic text-sm max-w-md leading-relaxed border-l-2 border-green-700 pl-3 text-left">
                    "Ich kann Sie wieder zusammenflicken. Entfernt Strahlung und heilt alle Verletzungen. Kostet aber ein bisschen was für die... Materialien."
                </div>

                <button type="button" onclick="Game.heal()" class="action-button w-full max-w-md py-3 text-xl border-2 border-[#39ff14] text-[#39ff14] font-bold" ${Game.state.caps < 25 ? "disabled" : ""}>
                    KOMPLETTBEHANDLUNG (25 KK)
                </button>
            </div>

            <button type="button" class="action-button w-full mt-3 shrink-0" onclick="UI.renderCity()">ZURÜCK</button>
        `;
      view.appendChild(wrapper);
    },
    // ==========================================
    // === WERKBANK (Crafting & Scrap) ===
    // ==========================================
    renderCrafting: function(tab = "create") {
      Game.state.view = "crafting";
      const view = document.getElementById("view-container");
      if (!view) return;
      view.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "pip-window relative";
      const header = document.createElement("div");
      header.className = "pip-header";
      header.innerHTML = `
            <h2 class="pip-title">WERKBANK</h2>
            <div class="text-xs text-green-500 tracking-widest uppercase">Zustand: Rostig, aber funktional</div>
        `;
      wrapper.appendChild(header);
      const getTabClass = (t) => tab === t ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold" : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";
      const tabsDiv = document.createElement("div");
      tabsDiv.className = "flex w-full border-b-2 border-green-800 bg-black shrink-0 mb-3";
      tabsDiv.innerHTML = `
            <button type="button" class="flex-1 py-2.5 uppercase font-vt323 text-2xl tracking-widest ${getTabClass("create")}" onclick="UI.renderCrafting('create')">HERSTELLEN</button>
            <button type="button" class="flex-1 py-2.5 uppercase font-vt323 text-2xl tracking-widest ${getTabClass("scrap")}" onclick="UI.renderCrafting('scrap')">ZERLEGEN</button>
        `;
      wrapper.appendChild(tabsDiv);
      const listContent = document.createElement("div");
      listContent.id = "crafting-list";
      listContent.className = "flex-1 overflow-y-auto overflow-x-hidden custom-scroll space-y-2 pr-1 min-h-0";
      wrapper.appendChild(listContent);
      const footerBtn = document.createElement("button");
      footerBtn.type = "button";
      footerBtn.className = "action-button w-full mt-3 shrink-0";
      footerBtn.textContent = "ZURÜCK";
      footerBtn.onclick = () => UI.renderCity();
      wrapper.appendChild(footerBtn);
      view.appendChild(wrapper);
      if (tab === "create") {
        const recipes = Game.recipes || [];
        const known = Game.state.knownRecipes || [];
        let knownCount = 0;
        recipes.forEach((recipe) => {
          if (recipe.type === "cooking") return;
          if (!known.includes(recipe.id) && recipe.lvl > 1) return;
          if (recipe.out === "camp_kit") {
            const hasKit = Game.state.inventory.some((i) => i.id === "camp_kit");
            const hasBuilt = !!Game.state.camp;
            if (hasKit || hasBuilt) return;
          }
          knownCount++;
          const outItem = (recipe.out === "AMMO" ? { name: "10x Munition" } : Game.items[recipe.out]) || { name: "Unbekanntes Item" };
          let reqHtml = "";
          let canCraft = true;
          for (let reqId in recipe.req) {
            const countNeeded = recipe.req[reqId];
            const countHave = Game.state.inventory.reduce((n, i) => n + (i.id === reqId ? i.count : 0), 0);
            const reqDef = Game.items[reqId];
            const reqName = reqDef ? reqDef.name : reqId;
            let color = "text-green-400";
            if (countHave < countNeeded) {
              canCraft = false;
              color = "text-red-400 font-bold";
            }
            reqHtml += `<div class="${color} text-xs uppercase">• ${reqName}: ${countHave}/${countNeeded}</div>`;
          }
          if (Game.state.lvl < recipe.lvl) {
            canCraft = false;
            reqHtml += `<div class="text-red-400 text-xs mt-1 font-bold">Benötigt Level ${recipe.lvl}</div>`;
          }
          const div = document.createElement("div");
          div.className = `border ${canCraft ? "border-green-600 bg-[#020d02]" : "border-green-900/50 bg-[#010601] opacity-60"} p-3 flex justify-between items-center gap-3`;
          div.innerHTML = `
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            ${UI.itemSymbol(recipe.out, outItem.type, "mittel")}
                            <div class="font-bold ${canCraft ? "text-yellow-400" : "text-green-700"} text-lg truncate">${outItem.name}</div>
                        </div>
                        <div class="grid grid-cols-2 gap-x-4 mt-1 border-l-2 border-green-800 pl-2">${reqHtml}</div>
                    </div>
                    <button type="button" class="action-button text-sm px-4 py-2 font-bold shrink-0" onclick="Game.craftItem('${recipe.id}')" ${canCraft ? "" : "disabled"}>FERTIGEN</button>
                `;
          listContent.appendChild(div);
        });
        if (knownCount === 0) listContent.innerHTML = '<div class="text-green-700 italic mt-10 text-center">Keine bekannten Baupläne.</div>';
      } else {
        let scrappables = [];
        Game.state.inventory.forEach((item, idx) => {
          const def = Game.items[item.id];
          if (!def) return;
          if (item.id === "junk_metal" || item.id === "camp_kit") return;
          if (def.type === "blueprint") return;
          if (["weapon", "body", "head", "legs", "feet", "arms", "junk"].includes(def.type)) {
            scrappables.push({ idx, item, def });
          }
        });
        if (scrappables.length === 0) {
          listContent.innerHTML = '<div class="text-center text-green-700 mt-10 p-4 border border-green-900 bg-[#020a02]">Kein zerlegbarer Schrott im Inventar.</div>';
        } else {
          scrappables.forEach((entry) => {
            const div = document.createElement("div");
            div.className = "flex justify-between items-center p-3 border border-green-700 bg-[#020d02] gap-3";
            div.innerHTML = `
                        ${UI.itemReihe(entry.item, entry.def, "text-yellow-400", "mittel")}
                        <button type="button" class="action-button px-3 py-1 text-sm font-bold border-yellow-500 text-yellow-400 shrink-0" onclick="Game.scrapItem(${entry.idx})">ZERLEGEN</button>
                    `;
            listContent.appendChild(div);
          });
        }
      }
    },
    // ==========================================
    // === CITY HUB ===
    // ==========================================
    renderCity: function(cityId = "rusty_springs") {
      const view = document.getElementById("view-container");
      if (!view) return;
      view.innerHTML = "";
      Game.state.view = "city";
      const cityData = {
        "rusty_springs": {
          name: "RUSTY SPRINGS",
          pop: 142,
          sec: "HOCH",
          rad: "NIEDRIG",
          flairs: [
            "Die Luft riecht nach Rost und Ozon.",
            "Ein Generator brummt in der Ferne.",
            "Händler schreien ihre Preise aus.",
            "Der sicherste Ort im Sektor."
          ]
        }
      };
      const data = cityData[cityId] || cityData["rusty_springs"];
      const flair = data.flairs[Math.floor(Math.random() * data.flairs.length)];
      const wrapper = document.createElement("div");
      wrapper.className = "pip-window relative";
      const header = document.createElement("div");
      header.className = "pip-header text-left city-header-art";
      header.innerHTML = `
            <div class="flex justify-between items-start gap-3">
                <div class="min-w-0">
                    <h1 class="pip-title leading-none">${data.name}</h1>
                    <div class="text-green-500 text-sm italic mt-1 font-mono">"${flair}"</div>
                </div>
                <div class="pip-subpanel px-3 py-1.5 flex flex-col items-end shrink-0">
                    <span class="text-[10px] text-green-500 font-bold tracking-widest">VERMÖGEN</span>
                    <span class="text-2xl text-yellow-400 font-bold font-vt323 tracking-wider leading-none">${Game.state.caps} KK</span>
                </div>
            </div>

            <div class="flex flex-wrap gap-2 mt-2 pt-2 border-t border-green-900/60 text-xs font-mono uppercase tracking-widest">
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">POP: <span class="text-[#39ff14] font-bold">${data.pop}</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">SEC: <span class="text-[#39ff14] font-bold">${data.sec}</span></div>
                <div class="bg-[#020d02] px-2 py-1 border border-green-800">RAD: <span class="text-yellow-400 font-bold">${data.rad}</span></div>
            </div>
        `;
      wrapper.appendChild(header);
      const grid = document.createElement("div");
      grid.className = "flex-1 overflow-y-auto custom-scrollbar grid grid-cols-1 md:grid-cols-2 gap-3 content-start pr-1 min-h-0";
      const createCard = (conf) => {
        const card = document.createElement("div");
        card.setAttribute("role", "button");
        card.tabIndex = 0;
        let baseClass = "pip-card cursor-pointer relative overflow-hidden group p-4 flex items-center gap-4 text-left min-h-[104px]";
        if (conf.type === "trader") {
          baseClass += " md:col-span-2 min-h-[116px]";
        }
        card.className = baseClass;
        card.onclick = conf.onClick;
        card.onkeydown = (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (conf.onClick) conf.onClick();
          }
        };
        const iconSize = conf.type === "trader" ? "text-5xl" : "text-4xl";
        card.innerHTML = `
                <div class="icon flex-shrink-0 ${iconSize} z-10 relative">${conf.icon}</div>
                <div class="flex flex-col z-10 relative min-w-0 pr-6">
                    <span class="text-2xl font-bold text-yellow-400 group-hover:text-[#39ff14] tracking-wider font-vt323 uppercase transition-colors">${conf.label}</span>
                    <span class="text-xs text-green-400/80 font-mono uppercase tracking-widest mt-1">${conf.sub}</span>
                </div>
                <div class="absolute right-4 text-2xl text-green-600 group-hover:text-[#39ff14] group-hover:translate-x-1 transition-all">▶</div>
            `;
        return card;
      };
      grid.appendChild(createCard({
        type: "trader",
        icon: "🛒",
        label: "HANDELSPOSTEN",
        sub: "Waffen • Munition • An- & Verkauf",
        onClick: () => {
          if (UI.renderShop) UI.renderShop();
        }
      }));
      grid.appendChild(createCard({
        type: "clinic",
        icon: "⚕️",
        label: "KLINIK",
        sub: "Dr. Zimmermann",
        onClick: () => {
          if (UI.renderClinic) UI.renderClinic();
        }
      }));
      grid.appendChild(createCard({
        type: "craft",
        icon: "🛠️",
        label: "WERKBANK",
        sub: "Zerlegen & Bauen",
        onClick: () => {
          if (UI.renderCrafting) UI.renderCrafting();
        }
      }));
      wrapper.appendChild(grid);
      const footerBtn = document.createElement("button");
      footerBtn.type = "button";
      footerBtn.className = "action-button w-full mt-3 shrink-0";
      footerBtn.textContent = "ZURÜCK";
      footerBtn.onclick = () => Game.leaveCity();
      wrapper.appendChild(footerBtn);
      view.appendChild(wrapper);
    },
    // ==========================================
    // === SHOP LOGIC (FIXED FOOTER) ===
    // ==========================================
    renderShop: function(mode = "buy") {
      const view = document.getElementById("view-container");
      if (!view) return;
      view.innerHTML = "";
      Game.state.view = "shop";
      this.shopMode = mode;
      Game.checkShopRestock();
      const wrapper = document.createElement("div");
      wrapper.className = "pip-window relative";
      wrapper.dataset.shopMode = mode;
      const usedSlots = Game.getUsedSlots();
      const maxSlots = Game.getMaxSlots();
      const isFull = usedSlots >= maxSlots;
      const invColor = isFull ? "text-red-400 animate-pulse" : "text-[#39ff14]";
      const header = document.createElement("div");
      header.className = "pip-header text-left";
      header.innerHTML = `
            <div class="flex justify-between items-end gap-2">
                <div>
                    <h2 class="pip-title leading-none">HANDELSPOSTEN</h2>
                    <div class="text-xs text-green-500 font-mono mt-1">HÄNDLER: <span class="font-bold text-yellow-400">${Game.state.shop.merchantCaps} KK</span></div>
                </div>
                <div class="flex gap-2 shrink-0">
                    <div class="pip-subpanel px-2.5 py-1 flex flex-col items-end">
                         <span class="text-[10px] text-green-500 uppercase tracking-widest">GEWICHT</span>
                         <span class="text-xl ${invColor} font-bold font-vt323 leading-none">${usedSlots} / ${maxSlots}</span>
                    </div>
                    <div class="pip-subpanel px-2.5 py-1 flex flex-col items-end">
                        <span class="text-[10px] text-green-500 uppercase tracking-widest">VERMÖGEN</span>
                        <span class="text-xl text-yellow-400 font-bold font-vt323 leading-none">${Game.state.caps} KK</span>
                    </div>
                </div>
            </div>
        `;
      wrapper.appendChild(header);
      const controlsDiv = document.createElement("div");
      controlsDiv.className = "pip-subpanel mb-3 shrink-0";
      const getBtnClass = (val) => {
        if (UI.shopQty === val) return "bg-[#39ff14] text-black border-[#39ff14] font-bold";
        return "bg-black text-green-400 border-green-700 hover:border-[#39ff14] hover:text-[#39ff14]";
      };
      let inputValue = UI.shopQty === "max" ? "" : UI.shopQty;
      const getShopTabClass = (m) => mode === m ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold" : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";
      controlsDiv.innerHTML = `
            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-xs text-green-400">
                    <span class="uppercase tracking-widest font-bold">MENGENAUSWAHL</span>
                </div>
                <div class="flex gap-2 h-10">
                    <input type="number" id="shop-qty-input" value="${inputValue}" placeholder="Menge"
                        class="w-20 bg-black border border-green-600 text-green-400 text-center font-bold text-xl focus:border-[#39ff14] focus:text-yellow-400 outline-none"
                        oninput="UI.setShopQty(this.value, 'input')">
                    
                    <button type="button" onclick="UI.setShopQty(1)" class="flex-1 border ${getBtnClass(1)} transition-all uppercase tracking-wider">1x</button>
                    <button type="button" onclick="UI.setShopQty(10)" class="flex-1 border ${getBtnClass(10)} transition-all uppercase tracking-wider">10x</button>
                    <button type="button" onclick="UI.setShopQty('max')" class="flex-1 border ${getBtnClass("max")} transition-all uppercase tracking-wider">MAX</button>
                </div>
            </div>
            
            <div class="flex mt-3 border-b-2 border-green-800">
                <button type="button" onclick="UI.renderShop('buy')" class="flex-1 py-2 text-center uppercase font-vt323 text-2xl tracking-widest ${getShopTabClass("buy")}">KAUFEN</button>
                <button type="button" onclick="UI.renderShop('sell')" class="flex-1 py-2 text-center uppercase font-vt323 text-2xl tracking-widest ${getShopTabClass("sell")}">VERKAUFEN</button>
            </div>
        `;
      wrapper.appendChild(controlsDiv);
      const listContent = document.createElement("div");
      listContent.id = "shop-list";
      listContent.className = "flex-1 overflow-y-auto overflow-x-hidden custom-scroll space-y-2 pr-1 min-h-0";
      wrapper.appendChild(listContent);
      const footerBtn = document.createElement("button");
      footerBtn.type = "button";
      footerBtn.className = "action-button w-full mt-3 shrink-0";
      footerBtn.textContent = "ZURÜCK";
      footerBtn.onclick = () => UI.renderCity();
      wrapper.appendChild(footerBtn);
      view.appendChild(wrapper);
      if (mode === "buy") this.renderShopBuy(listContent);
      else this.renderShopSell(listContent);
    },
    renderShopBuy: function(container) {
      if (!container) return;
      container.innerHTML = "";
      const stock = Game.state.shop.stock || {};
      const myCaps = Game.state.caps;
      const ammoRows = Object.keys(Game.items).filter((id7) => Game.items[id7] && Game.items[id7].type === "ammo").map((id7) => ({ id: id7, qty: Game.ammoStockOf ? Game.ammoStockOf(id7) : 0, item: Game.items[id7] })).filter((entry) => entry.qty > 0).sort((a, b) => (a.item.cost || 1) - (b.item.cost || 1));
      const createRow = (symbol, name, qty, price, key6, isAmmo = false) => {
        const canBuy = myCaps >= price;
        let colorText = isAmmo ? "text-yellow-300" : "text-green-300";
        let colorBorder = isAmmo ? "border-yellow-600" : "border-green-700";
        let colorBg = canBuy ? "bg-[#020d02] hover:bg-[#062106] hover:border-[#39ff14]" : "bg-[#120404] border-red-900 opacity-55";
        let colorSub = isAmmo ? "text-yellow-500/80" : "text-green-500/80";
        let colorBtn = canBuy ? "text-[#39ff14]" : "text-red-500";
        if (!canBuy) {
          colorText = "text-red-300";
          colorBorder = "border-red-900";
          colorSub = "text-red-400/75";
        }
        const row = document.createElement("div");
        row.className = `shop-item-row flex justify-between items-center mb-2 border-2 ${colorBorder} ${colorBg} h-16 relative z-10 transition-all select-none`;
        if (canBuy) {
          row.style.cursor = "pointer";
          row.setAttribute("onclick", `Game.buyItem('${key6}', UI.shopQty)`);
        } else {
          row.style.cursor = "not-allowed";
        }
        row.innerHTML = `
                <div class="flex items-center gap-3 p-2 flex-grow overflow-hidden pointer-events-none">
                    <div class="w-12 h-12 flex items-center justify-center bg-black/60 border border-green-900">${symbol}</div>
                    <div class="flex flex-col truncate">
                        <span class="font-bold text-lg font-vt323 truncate leading-none pt-1 ${colorText}">${name}</span>
                        <span class="text-xs ${colorSub} font-mono uppercase">Vorrat: ${qty} | Preis: ${price} KK</span>
                    </div>
                </div>
                <div class="h-full flex flex-col justify-center items-end border-l-2 ${colorBorder} bg-black/40 min-w-[100px]">
                    <button type="button" class="w-full h-full text-sm font-bold uppercase tracking-wider bg-transparent border-none ${colorBtn}" style="pointer-events: none;">
                        KAUFEN
                    </button>
                </div>
            `;
        return row;
      };
      if (ammoRows.length > 0) {
        ammoRows.forEach((entry) => {
          container.appendChild(createRow(
            UI.itemSymbol(entry.id, "ammo", "gross"),
            "10x " + entry.item.name.toUpperCase(),
            entry.qty,
            (entry.item.cost || 1) * 10,
            entry.id,
            true
          ));
        });
        container.innerHTML += `<div class="h-px bg-green-900/60 my-4 mx-2"></div>`;
      }
      const categories = {
        "consumable": { title: `${UI.itemTypEmoji("consumable")} MEDIZIN`, items: [] },
        "weapon": { title: `${UI.itemTypEmoji("weapon")} WAFFEN`, items: [] },
        "body": { title: `${UI.itemTypEmoji("body")} RÜSTUNG`, items: [] },
        "misc": { title: `${UI.itemTypEmoji("junk")} SONSTIGES`, items: [] }
      };
      Object.keys(stock).forEach((key6) => {
        if (key6 === "fists" || key6 === "vault_suit" || key6 === "mele") return;
        if (stock[key6] <= 0) return;
        const item = Game.items[key6];
        if (!item) return;
        const cat = categories[item.type] || categories["misc"];
        cat.items.push({ key: key6, ...item });
      });
      for (let catKey in categories) {
        const cat = categories[catKey];
        if (cat.items.length > 0) {
          const header = document.createElement("h3");
          header.className = "text-yellow-400 font-bold border-b border-green-800 mt-4 mb-2 pl-1 text-xs uppercase tracking-widest font-mono";
          header.textContent = cat.title;
          container.appendChild(header);
          cat.items.forEach((data) => {
            container.appendChild(createRow(
              UI.itemSymbol(data.key, data.type, "gross"),
              data.name,
              stock[data.key],
              data.cost,
              data.key,
              false
            ));
          });
        }
      }
    },
    renderShopSell: function(container) {
      if (!container) return;
      container.innerHTML = "";
      if (Game.state.inventory.length === 0) {
        container.innerHTML = '<div class="text-center text-green-700 mt-10 font-mono border border-green-900 bg-[#020a02] p-6">INVENTAR LEER</div>';
        return;
      }
      Game.state.inventory.forEach((item, idx) => {
        const def = Game.items[item.id];
        if (!def) return;
        if (item.id === "fists" || item.id === "camp_kit") return;
        let valMult = item.props && item.props.valMult ? item.props.valMult : 1;
        let sellPrice = Math.floor(def.cost * 0.25 * valMult);
        if (sellPrice < 1) sellPrice = 1;
        const canSell = Game.state.shop.merchantCaps >= sellPrice;
        const name = item.props ? item.props.name : def.name;
        const div = document.createElement("div");
        div.className = `shop-item-row flex justify-between items-center mb-2 border-2 ${canSell ? "border-green-700 bg-[#020d02] hover:bg-[#062106] hover:border-[#39ff14]" : "border-red-900 bg-[#120404] opacity-55"} h-14 transition-all select-none relative z-10`;
        if (canSell) {
          div.style.cursor = "pointer";
          div.setAttribute("onclick", `Game.sellItem(${idx}, UI.shopQty)`);
        } else {
          div.style.cursor = "not-allowed";
        }
        div.innerHTML = `
                <div class="flex items-center gap-3 p-2 flex-grow overflow-hidden pointer-events-none">
                    <div class="flex items-center gap-2 overflow-hidden">
                        ${UI.itemSymbol(item.id, def.type, "mittel")}
                        <div class="text-green-300 font-bold text-lg font-vt323 truncate">${name} <span class="text-green-600 text-sm">x${item.count}</span></div>
                    </div>
                </div>
                <div class="h-full flex flex-col justify-center items-end border-l-2 border-green-800 bg-black/40 min-w-[100px] pointer-events-none">
                    <div class="font-bold text-yellow-400 text-lg w-full text-center border-b border-green-900 font-vt323">${sellPrice}</div>
                    <button type="button" class="flex-grow w-full h-full text-xs font-bold uppercase tracking-wider bg-transparent text-[#39ff14]">VERKAUFEN</button>
                </div>
            `;
        container.appendChild(div);
      });
    },
    setShopQty: function(val, source) {
      if (source === "input") {
        const parsed = parseInt(val);
        if (!isNaN(parsed) && parsed > 0) {
          this.shopQty = parsed;
        } else {
          this.shopQty = 1;
        }
        this.updateShopQtyVisuals();
      } else {
        this.shopQty = val;
        const inputEl = document.getElementById("shop-qty-input");
        if (inputEl) {
          inputEl.value = val === "max" ? "" : val;
          inputEl.placeholder = val === "max" ? "MAX" : "Menge";
        }
        this.updateShopQtyVisuals();
      }
    },
    updateShopQtyVisuals: function() {
      if (document.activeElement && document.activeElement.id !== "shop-qty-input") {
        const mode = this.shopMode === "sell" ? "sell" : "buy";
        this.renderShop(mode);
      }
    }
  });

  // src/ui/ui_view_journal.js
  if (typeof Game !== "undefined" && !Game.trackQuest) {
    Game.trackQuest = function(qId) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (!this.state) return;
      const navDa = typeof Navigation !== "undefined" && typeof Navigation.zielAusQuest === "function";
      const altesQuestZiel = navDa ? Navigation.zielAusQuest(qId) : null;
      if (this.state.trackedQuestId === qId) {
        this.state.trackedQuestId = null;
        if (navDa && altesQuestZiel && Navigation.stand) {
          const aktuell = Navigation.stand();
          if (aktuell && aktuell.x === altesQuestZiel.x && aktuell.y === altesQuestZiel.y) {
            Navigation.loeschen();
          }
        }
        if (typeof UI !== "undefined" && UI.log) UI.log("Mission nicht mehr verfolgt.", "text-green-700");
      } else {
        this.state.trackedQuestId = qId;
        if (navDa && altesQuestZiel) {
          Navigation.setzen(altesQuestZiel.x, altesQuestZiel.y);
          Navigation.aktualisiere();
        }
        if (typeof UI !== "undefined" && UI.log) UI.log("Mission fixiert!", "text-yellow-400 font-bold");
      }
      if (typeof this.saveGame === "function") this.saveGame();
      if (typeof UI !== "undefined") {
        if (UI.renderQuests) UI.renderQuests();
        if (UI.updateQuestTracker) UI.updateQuestTracker();
        if (UI.update) UI.update();
      }
    };
  }
  Object.assign(UI, {
    renderWiki: function(category = "monsters") {
      const content = document.getElementById("wiki-content");
      if (!content) return;
      const btnContainer = document.querySelector("#wiki-btn-monsters")?.parentElement;
      const ensureButton = (id7, label, catName) => {
        if (btnContainer && !document.getElementById(id7)) {
          const btn = document.createElement("button");
          btn.id = id7;
          btn.className = "border border-green-500 px-3 py-1 text-sm font-bold whitespace-nowrap hover:bg-green-500 hover:text-black transition-colors text-green-500";
          btn.textContent = label;
          btn.onclick = () => UI.renderWiki(catName);
          btnContainer.appendChild(btn);
        }
      };
      ensureButton("wiki-btn-perks", "PERKS", "perks");
      ensureButton("wiki-btn-quests", "QUESTS", "quests");
      const getIcon = (type) => UI.itemTypEmoji(type);
      const categories = ["manual", "monsters", "items", "crafting", "locs", "perks", "quests"];
      categories.forEach((cat) => {
        const btn = document.getElementById(`wiki-btn-${cat}`);
        if (btn) {
          if (cat === category) {
            btn.classList.add("bg-green-500", "text-black");
            btn.classList.remove("text-green-500");
          } else {
            btn.classList.remove("bg-green-500", "text-black");
            btn.classList.add("text-green-500");
          }
        }
      });
      content.dataset.wikiCategory = category;
      if (category === "manual") {
        content.innerHTML = `<section class="wiki-handbuch">
                <div class="wiki-tutorial-box"><div><strong>TUTORIAL</strong><p>Grundlagen lernen oder an deinem gespeicherten Fortschritt weitermachen.</p></div>
                <button type="button" id="wiki-tutorial-start" class="action-button">TUTORIAL STARTEN / FORTSETZEN</button></div>
                <div id="wiki-handbuch-text" role="status">Lade Handbuch...</div></section>`;
        content.querySelector("#wiki-tutorial-start").onclick = () => UI.starteTutorialAusWiki();
        const ziel = content.querySelector("#wiki-handbuch-text");
        UI.ladeHandbuch().then((html2) => {
          if (document.getElementById("wiki-handbuch-text") === ziel && content.dataset.wikiCategory === "manual") ziel.innerHTML = html2;
        }).catch(() => {
          if (document.getElementById("wiki-handbuch-text") === ziel && content.dataset.wikiCategory === "manual") {
            ziel.textContent = "Handbuch konnte nicht geladen werden. Wähle den Reiter erneut, um es noch einmal zu versuchen.";
          }
        });
        return;
      }
      let html = "";
      if (category === "monsters") {
        const list = Object.values(Game.monsters || {}).sort((a, b) => a.minLvl - b.minLvl);
        if (list.length === 0) html = '<div class="text-gray-400 text-center mt-10">Keine Daten verfügbar.</div>';
        list.forEach((m) => {
          const xpText = Array.isArray(m.xp) ? `${m.xp[0]}-${m.xp[1]}` : m.xp;
          let dropsText = "Nichts";
          if (m.drops && m.drops.length > 0) {
            dropsText = m.drops.map((d) => {
              const item = Game.items[d.id];
              return `<span class="text-green-200">${item ? item.name : d.id}</span> <span class="text-gray-400 text-xs">(${Math.round(d.c * 100)}%)</span>`;
            }).join(", ");
          }
          html += `
                    <div class="border border-green-800 bg-black/80 p-3 mb-2 flex flex-col gap-2 relative overflow-hidden group hover:border-green-500 transition-colors">
                        <div class="flex justify-between items-start border-b border-green-900/50 pb-1">
                            <div class="font-bold text-yellow-400 text-lg flex items-center gap-2"><span>👾</span> ${m.name} ${m.isLegendary ? "★" : ""}</div>
                            <div class="text-xs font-mono bg-green-900 text-green-100 px-2 rounded">LVL ${m.minLvl}</div>
                        </div>
                        <div class="grid grid-cols-4 gap-2 text-xs font-mono text-center bg-green-900/20 p-2 rounded">
                            <div class="flex flex-col"><span class="text-gray-400">HP</span><span class="text-[#39ff14] font-bold">${m.hp}</span></div>
                            <div class="flex flex-col"><span class="text-gray-400">DMG</span><span class="text-red-400 font-bold">${m.dmg}</span></div>
                            <div class="flex flex-col"><span class="text-gray-400">XP</span><span class="text-cyan-400 font-bold">${xpText}</span></div>
                            <div class="flex flex-col"><span class="text-gray-400">LOOT</span><span class="text-yellow-400 font-bold">~${m.loot}</span></div>
                        </div>
                        <div class="text-xs text-gray-300 flex gap-2 items-start mt-1">
                            <span class="font-bold shrink-0 text-green-500">DROPS:</span>
                            <div class="flex flex-wrap gap-2 leading-none">${dropsText}</div>
                        </div>
                    </div>`;
        });
      } else if (category === "items") {
        const groups = {};
        if (Game.items) {
          Object.keys(Game.items).forEach((k) => {
            const i = Game.items[k];
            if (!groups[i.type]) groups[i.type] = [];
            groups[i.type].push(i);
          });
          const order = ["weapon", "body", "head", "arms", "legs", "feet", "back", "consumable", "ammo", "tool", "blueprint", "component", "junk", "quest", "valuable"];
          const sortedKeys = Object.keys(groups).sort((a, b) => {
            let ia = order.indexOf(a), ib = order.indexOf(b);
            if (ia === -1) ia = 99;
            if (ib === -1) ib = 99;
            return ia - ib;
          });
          sortedKeys.forEach((type) => {
            html += `<h3 class="text-base font-bold bg-green-900 text-[#39ff14] px-2 py-1 mt-4 mb-2 uppercase tracking-widest flex items-center gap-2 border-l-4 border-green-500 shadow-md">${getIcon(type)} ${type}</h3>`;
            groups[type].sort((a, b) => a.name.localeCompare(b.name)).forEach((item) => {
              let stats = [];
              if (item.cost) stats.push(`<span class="text-yellow-400">${item.cost} KK</span>`);
              if (item.baseDmg) stats.push(`<span class="text-red-400">DMG ${item.baseDmg}</span>`);
              if (item.val && item.effect) stats.push(`<span class="text-blue-300">${item.effect.toUpperCase()} ${item.val > 0 ? "+" : ""}${item.val}</span>`);
              if (item.bonus) stats.push(`<span class="text-cyan-300">${JSON.stringify(item.bonus).replace(/["{}]/g, "").replace(/:/g, "+")}</span>`);
              html += `
                            <div class="flex flex-col border-b border-green-900/50 py-3 hover:bg-green-900/20 px-2">
                                <div class="flex justify-between items-center gap-2">
                                    <div class="flex items-center gap-2 min-w-0">
                                        ${UI.itemSymbol(item.id, item.type, "klein")}
                                        <span class="font-bold text-green-100 text-sm truncate">${item.name}</span>
                                    </div>
                                    <div class="text-xs font-mono flex gap-2 opacity-90 shrink-0">${stats.join(" | ")}</div>
                                </div>
                                <div class="text-sm text-gray-400 italic pl-2 border-l-2 border-green-700/50 mt-1">${item.desc || "Keine Daten."}</div>
                            </div>`;
            });
          });
        }
      } else if (category === "crafting") {
        if (Game.recipes && Game.recipes.length > 0) {
          const list = [...Game.recipes].sort((a, b) => a.lvl - b.lvl);
          list.forEach((r) => {
            const isKnown = Game.state.knownRecipes && Game.state.knownRecipes.includes(r.id) || r.lvl <= 1;
            const item = Game.items[r.out];
            const outName = r.out === "AMMO" ? "Munition x10" : item ? item.name : r.out;
            let reqs = Object.entries(r.req).map(([id7, count]) => {
              const iName = Game.items[id7] ? Game.items[id7].name : id7;
              return `${count}x ${iName}`;
            }).join(", ");
            html += `
                        <div class="border border-green-800 p-3 mb-2 bg-black flex justify-between items-center ${isKnown ? "" : "opacity-50 grayscale"}">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2">
                                    ${r.out === "AMMO" ? UI.itemSymbol("ammo", "ammo", "mittel") : UI.itemSymbol(r.out, item ? item.type : null, "mittel")}
                                    <div class="font-bold text-lg ${isKnown ? "text-yellow-400" : "text-gray-500"}">${outName}</div>
                                </div>
                                <div class="text-xs text-green-400 font-mono italic mt-1">Benötigt: ${reqs}</div>
                            </div>
                            <div class="flex flex-col items-end">
                                <span class="text-xs border border-green-700 px-2 py-0.5 text-green-200">LVL ${r.lvl}</span>
                                ${!isKnown ? '<span class="text-[10px] text-red-400 font-bold mt-1">LOCKED</span>' : ""}
                            </div>
                        </div>`;
          });
        } else {
          html = '<div class="text-center text-gray-400 mt-10">Keine Baupläne in Datenbank.</div>';
        }
      } else if (category === "perks") {
        if (Game.perkDefs) {
          Game.perkDefs.forEach((p) => {
            const lvl = Game.getPerkLevel(p.id);
            const has = lvl > 0;
            html += `
                        <div class="flex gap-3 border ${has ? "border-yellow-500 bg-yellow-900/20" : "border-green-800/50 bg-black"} p-4 mb-2 items-center">
                            <div class="text-4xl filter drop-shadow-[0_0_5px_rgba(0,255,0,0.5)]">${p.icon || "🌟"}</div>
                            <div>
                                <div class="font-bold ${has ? "text-yellow-400" : "text-green-300"} text-lg flex items-center gap-2">
                                    ${p.name} ${has ? `<span class="text-[10px] bg-yellow-500 text-black px-1 rounded font-bold">STUFE ${lvl}</span>` : ""}
                                </div>
                                <div class="text-sm text-green-100 mt-1 leading-snug">${p.desc}</div>
                            </div>
                        </div>`;
          });
        } else {
          html = '<div class="text-center text-gray-400 p-4">Keine Perks gefunden.</div>';
        }
      } else if (category === "locs") {
        const locs = Game.locations || window.GameData.locations || [];
        if (locs.length === 0) {
          html = '<div class="text-center text-gray-400 mt-10">Keine Ortsdaten gefunden.</div>';
        } else {
          locs.forEach((l) => {
            html += `
                        <div class="mb-4 border-l-4 border-green-500 pl-4 py-2 bg-black/60">
                            <div class="flex justify-between items-center mb-1">
                                <span class="font-bold text-cyan-300 text-lg tracking-wider">${l.name}</span>
                                <span class="font-mono text-xs text-yellow-500 bg-black px-1 border border-yellow-800 flex items-center">${l.coord}</span>
                            </div>
                            <div class="text-sm text-green-100 leading-relaxed">${l.desc}</div>
                        </div>`;
          });
        }
      } else if (category === "quests") {
        if (Game.questDefs) {
          Game.questDefs.forEach((q) => {
            const zielLabel = q.target || (q.reqItems ? Object.entries(q.reqItems).map(([id7, n]) => `${n}x ${Game.items?.[id7]?.name || id7}`).join(", ") : "—");
            html += `
                        <div class="border border-green-800 p-3 mb-2 bg-black/60">
                            <div class="flex justify-between items-center mb-1">
                                <span class="font-bold text-yellow-400 text-base">${q.title}</span>
                                <span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded">Min-Lvl: ${q.minLvl}</span>
                            </div>
                            <div class="text-sm text-green-100 italic mb-2">${q.desc}</div>
                            <div class="text-xs text-gray-400 font-mono">
                                Typ: ${q.type.toUpperCase()} | Ziel: ${zielLabel}
                            </div>
                        </div>
                    `;
          });
        } else {
          html = '<div class="text-center text-gray-400 p-4">Keine Quests in Datenbank.</div>';
        }
      }
      content.innerHTML = html;
    },
    starteTutorialAusWiki: async function() {
      const spielstand = Game.state;
      await UI.switchView("map");
      if (Game.state === spielstand && spielstand && spielstand.view === "map") UI.starteTutorial();
    },
    renderQuests: function() {
      const list = document.getElementById("quest-list");
      if (!list) return;
      list.innerHTML = "";
      const tut = typeof Tutorial !== "undefined" && Tutorial.missionsstand ? Tutorial.missionsstand() : null;
      if (tut) {
        const karte = document.createElement("section");
        karte.id = "tutorial-mission";
        karte.className = "border-l-4 border-green-400 bg-black/80 pl-4 py-3 mb-4";
        if (tut.fertig) {
          karte.innerHTML = '<div class="text-green-400 font-bold">✔ TUTORIAL – ABGESCHLOSSEN</div>';
        } else {
          karte.innerHTML = `<div class="text-yellow-400 font-bold">◉ TUTORIAL – ERSTE SCHRITTE</div>
                    <div class="text-green-100 text-sm mt-2">Lerne die Grundlagen im Ödland. Du kannst jederzeit pausieren und hier weitermachen.</div>
                    <div class="text-yellow-200 text-sm mt-2">Fortschritt: ${tut.erledigt} / ${tut.gesamt} · ${tut.titel}</div>
                    <button type="button" class="action-button mt-3" data-tutorial-fortsetzen>TUTORIAL FORTSETZEN</button>`;
          karte.querySelector("[data-tutorial-fortsetzen]").addEventListener("click", () => UI.starteTutorial());
        }
        list.appendChild(karte);
      }
      const chains = [];
      const sideQuests = [];
      const processedIds = /* @__PURE__ */ new Set();
      const allDefs = Game.questDefs || [];
      const findNext = (currentId) => allDefs.find((q) => q.preReq === currentId);
      const roots = allDefs.filter((q) => !q.preReq);
      roots.forEach((root) => {
        const chain = [root];
        processedIds.add(root.id);
        let current = root;
        let next = findNext(current.id);
        while (next) {
          chain.push(next);
          processedIds.add(next.id);
          current = next;
          next = findNext(current.id);
        }
        if (chain.length > 1) chains.push(chain);
        else sideQuests.push(root);
      });
      allDefs.forEach((q) => {
        if (!processedIds.has(q.id)) sideQuests.push(q);
      });
      const renderQuestCard = (def, status, isCompact = false) => {
        const activeData = Game.state.activeQuests.find((q) => q.id === def.id);
        const isDone = status === "done";
        const isLocked = status === "locked";
        const isTracked = Game.state.trackedQuestId === def.id;
        let colorClass = isDone ? "text-gray-400 line-through" : isLocked ? "text-gray-400" : "text-yellow-400";
        let iconColor = isDone ? "text-green-600" : isLocked ? "text-red-500" : "text-yellow-400 animate-pulse";
        let icon = isDone ? "✔" : isLocked ? "🔒" : "◉";
        let pct = 0;
        let detailHtml = "";
        const navZiel = activeData && typeof Navigation !== "undefined" && typeof Navigation.zielAusQuest === "function" ? Navigation.zielAusQuest(def.id) : null;
        if (activeData) {
          pct = Math.min(100, Math.floor(activeData.progress / activeData.max * 100));
          if (def.type === "collect_multi") {
            const details = Object.entries(def.reqItems).map(([id7, amt]) => {
              const inInv = Game.state.inventory.filter((i) => i.id === id7).reduce((s, i) => s + i.count, 0);
              const iName = Game.items[id7]?.name || id7;
              const done = inInv >= amt;
              return `<span class="${done ? "text-green-400" : "text-yellow-100"}">${inInv}/${amt} ${iName}</span>`;
            }).join(", ");
            detailHtml = `<div class="text-xs mt-2 border-t border-gray-700 pt-1 font-mono text-gray-300">${details}</div>`;
          }
        }
        if (isLocked) return `
                <div class="flex items-center gap-3 p-3 border-l-2 border-gray-600 ml-2 bg-black/40">
                    <div class="text-gray-400 font-mono text-lg">???</div>
                    <div class="text-sm text-gray-500 italic">Wird später freigeschaltet</div>
                </div>`;
        if (isCompact && isDone) return `
                <div class="flex items-center gap-2 mb-2 ml-1 bg-black/20 p-1">
                    <span class="text-green-500 text-sm font-bold">✔</span>
                    <span class="text-sm text-gray-400 line-through decoration-gray-600">${def.title}</span>
                </div>`;
        return `
                <div class="border-l-4 ${isDone ? "border-green-700 opacity-50" : "border-yellow-400 bg-black/80"} pl-4 py-3 mb-3 ml-1 relative shadow-lg group">
                    <div class="flex justify-between items-start">
                        <div class="font-bold ${colorClass} text-base flex items-center gap-2">
                            <span class="${iconColor}">${icon}</span> ${def.title}
                        </div>
                        <div class="flex gap-2">
                            ${activeData ? `
                                <button class="text-lg hover:scale-125 transition-transform ${isTracked ? "opacity-100" : "opacity-20 hover:opacity-100"}" 
                                        title="${isTracked ? "Nicht mehr verfolgen" : "Auf HUD anzeigen"}"
                                        onclick="event.stopPropagation(); Game.trackQuest('${def.id}');">
                                    📌
                                </button>
                            ` : ""}
                            ${!isLocked && !isDone ? `<span class="text-[10px] bg-green-900 text-green-100 px-2 py-0.5 rounded border border-green-700">LVL ${def.minLvl}</span>` : ""}
                        </div>
                    </div>
                    
                    ${!isDone && !isLocked ? `<div class="text-sm text-green-100 mt-2 mb-3 leading-relaxed">${def.desc}</div>` : ""}
                    
                    ${activeData ? `
                        <div class="w-full bg-gray-800 border border-gray-600 h-3 mt-1 mb-1 rounded-sm overflow-hidden">
                            <div class="bg-yellow-500 h-full transition-all duration-500" style="width: ${pct}%"></div>
                        </div>
                        <div class="flex justify-between text-xs font-mono text-yellow-200 font-bold px-1">
                            <span>${activeData.progress} / ${activeData.max}</span>
                            <span>${pct}%</span>
                        </div>
                        ${detailHtml}
                        ${navZiel ? `<div class="mt-2 text-xs font-mono text-cyan-300 flex items-center gap-1">🧭 ZIELSETZUNG: [${navZiel.x}, ${navZiel.y}]${def.navTarget === "city" ? " (STADT)" : ""}</div>` : ""}
                        <div class="mt-3 text-xs text-yellow-500 font-bold border-t border-dashed border-gray-700 pt-2 flex items-center gap-2">
                            <span>BELOHNUNG:</span>
                            ${def.reward?.caps ? '<span class="text-yellow-300">' + def.reward.caps + " KK</span>" : ""}
                            ${def.reward?.xp ? '<span class="text-cyan-300">' + def.reward.xp + " XP</span>" : ""}
                        </div>
                    ` : ""}
                </div>
            `;
      };
      if (chains.length > 0) {
        list.insertAdjacentHTML("beforeend", `<h3 class="text-yellow-500 font-bold text-sm tracking-[0.2em] border-b-2 border-yellow-800 mb-4 pb-1 uppercase">Haupt-Missionen</h3>`);
        chains.forEach((chain) => {
          const chainContainer = document.createElement("div");
          chainContainer.className = "mb-8 bg-black/40 p-3 rounded border border-green-900";
          const isComplete = chain.every((q) => Game.state.completedQuests.includes(q.id));
          const isActive = chain.some((q) => Game.state.activeQuests.find((aq) => aq.id === q.id));
          let headerColor = isComplete ? "text-green-600" : isActive ? "text-green-300" : "text-gray-500";
          chainContainer.innerHTML = `<div class="font-bold ${headerColor} mb-4 text-base uppercase tracking-wider flex items-center gap-3 border-b border-gray-800 pb-2"><span class="text-2xl">${isActive ? "📖" : isComplete ? "✅" : "🔒"}</span> <span>GESCHICHTE: ${chain[0].title}</span></div>`;
          let lineHtml = `<div class="flex flex-col gap-1 border-l-2 border-gray-800 ml-3 pl-4">`;
          let lockedFound = false;
          chain.forEach((q) => {
            const isDone = Game.state.completedQuests.includes(q.id);
            const isActiveQ = Game.state.activeQuests.find((aq) => aq.id === q.id);
            if (isDone) lineHtml += renderQuestCard(q, "done", true);
            else if (isActiveQ) lineHtml += renderQuestCard(q, "active");
            else if (!lockedFound) {
              lineHtml += renderQuestCard(q, "locked");
              lockedFound = true;
            }
          });
          lineHtml += `</div>`;
          chainContainer.innerHTML += lineHtml;
          list.appendChild(chainContainer);
        });
      }
      if (sideQuests.length > 0) {
        const visibleSide = sideQuests.filter((q) => Game.state.activeQuests.find((aq) => aq.id === q.id) || Game.state.completedQuests.includes(q.id));
        if (visibleSide.length > 0) {
          const sideContainer = document.createElement("div");
          sideContainer.innerHTML = `<h3 class="text-green-400 font-bold text-sm tracking-[0.2em] border-b-2 border-green-800 mb-4 pb-1 mt-8 uppercase">Neben-Missionen</h3>`;
          visibleSide.forEach((q) => {
            const isDone = Game.state.completedQuests.includes(q.id);
            sideContainer.innerHTML += renderQuestCard(q, isDone ? "done" : "active", isDone);
          });
          list.appendChild(sideContainer);
        }
      }
      if (!tut && chains.length === 0 && sideQuests.length === 0) {
        list.innerHTML = '<div class="text-center text-gray-400 italic mt-10 text-lg">Keine Aufzeichnungen vorhanden.</div>';
      }
    }
  });

  // src/ui/ui_view_camp.js
  Object.assign(UI, {
    // Status-Speicher: 'main' oder 'cooking'
    campMode: "main",
    // Helper für das Info-Popup
    showCampInfo: function() {
      let rows = "";
      for (let l = 1; l <= 10; l++) {
        let healPct = 30 + (l - 1) * 8;
        if (l >= 10) healPct = 100;
        if (healPct > 100) healPct = 100;
        let costStr = '<span class="text-gray-600">-</span>';
        if (l === 1) {
          costStr = '<span class="text-gray-500">Start (kostenlos)</span>';
        } else {
          const cost = Game.getCampUpgradeCost(l - 1);
          if (cost) {
            costStr = `${cost.count}x ${cost.name}`;
          }
        }
        const currentLvl = Game.state.camp && Game.state.camp.level ? Game.state.camp.level : 1;
        const isCurrent = l === currentLvl;
        const bgClass = isCurrent ? "bg-green-950/60 border border-yellow-500" : "border-b border-green-900/50";
        const textClass = isCurrent ? "text-yellow-400 font-bold" : "text-green-400";
        rows += `
                <div class="flex justify-between items-center py-1 px-2 ${bgClass} text-xs">
                    <div class="w-12 ${textClass}">Lvl ${l}</div>
                    <div class="w-20 text-[#39ff14] text-center">${Math.floor(healPct)}% HP</div>
                    <div class="flex-1 text-right text-green-300">${costStr}</div>
                </div>
            `;
      }
      const content = `
            <div class="flex justify-between text-xs text-yellow-400 font-bold mb-2 px-2 uppercase tracking-wider border-b border-green-800 pb-1">
                <span class="w-12">Stufe</span>
                <span class="w-20 text-center">Heilung</span>
                <span class="flex-1 text-right">Kosten</span>
            </div>
            <div class="flex flex-col gap-1 max-h-[50vh] overflow-y-auto custom-scroll mb-4 border border-green-800 bg-black/70 p-1">
                ${rows}
            </div>
            <div class="text-xs text-green-500/80 text-center italic">
                Höhere Stufen heilen effektiver und vergrößern die Lagertruhe<br>
                (10 Plätze auf Stufe 1, +5 je Stufe). Schlafen verursacht 5 RAD vor Schutz.
            </div>
        `;
      this.showInfoDialog("LAGER INFO", content);
    },
    // Vorschau ist rein lesend; Strahlungsreste werden erst beim Schlafen verbraucht.
    schlafBestaetigen: async function() {
      const state = Game.state;
      const camp = state && state.camp;
      const vorher = Game.campSchlafVorschau();
      if (!vorher || !window.PipDialog) return;
      const warnung = vorher.toedlich ? " WARNUNG: Diese Strahlung ist tödlich!" : vorher.maxDanach <= state.maxHp * 0.25 ? " WARNUNG: Deine Strahlung ist gefährlich hoch." : "";
      const dialogVorher = state.inDialog;
      state.inDialog = true;
      let bestaetigt;
      try {
        bestaetigt = await window.PipDialog.confirm({
          titel: "IM LAGER SCHLAFEN?",
          text: `Sofortige Ruhe: TP ${state.hp} → ${vorher.hpDanach}; Strahlung +${vorher.dosis} RAD (danach ${vorher.radDanach}/${state.maxHp}). Maximale TP danach: ${vorher.maxDanach}.${warnung}`,
          bestaetigen: "SCHLAFEN",
          abbrechen: "ABBRECHEN"
        });
      } finally {
        if (Game.state === state) state.inDialog = dialogVorher;
      }
      if (!bestaetigt || Game.state !== state || state.camp !== camp || state.view !== "camp") return;
      const aktuell = Game.campSchlafVorschau();
      if (!aktuell || JSON.stringify(aktuell) !== JSON.stringify(vorher)) {
        UI.log("Dein Zustand hat sich geändert. Bitte Schlafen erneut prüfen.", "text-yellow-400");
        return;
      }
      Game.restInCamp();
    },
    // Haupt-Render Funktion
    renderCamp: function(resetToMain = false) {
      if (resetToMain) {
        this.campMode = "main";
      }
      const cookingView = document.getElementById("camp-cooking-view");
      const mainActions = document.getElementById("camp-main-actions");
      const storageView = document.getElementById("camp-storage-view");
      if (storageView) storageView.classList.add("hidden");
      const statusBox = document.getElementById("camp-status-box");
      const upgradeCont = document.getElementById("camp-upgrade-container");
      if (cookingView && mainActions) {
        if (this.campMode === "cooking") {
          cookingView.classList.remove("hidden");
          cookingView.classList.add("bg-black", "z-50");
          mainActions.classList.add("hidden");
          if (statusBox) statusBox.classList.add("hidden");
          if (upgradeCont) upgradeCont.classList.add("hidden");
          this.renderCampCooking(false);
        } else {
          cookingView.classList.add("hidden");
          cookingView.classList.remove("bg-black", "z-50");
          mainActions.classList.remove("hidden");
          if (statusBox) statusBox.classList.remove("hidden");
          if (upgradeCont) upgradeCont.classList.remove("hidden");
        }
      }
      const camp = Game.state.camp;
      if (!camp) {
        console.warn("Kein Camp gefunden!");
        if (typeof UI.switchView === "function") UI.switchView("map");
        return;
      }
      const lvl = camp.level || 1;
      const lvlDisplay = document.getElementById("camp-level-display");
      if (lvlDisplay) lvlDisplay.textContent = `LEVEL ${lvl}`;
      let healPct = 30 + (lvl - 1) * 8;
      if (lvl >= 10) healPct = 100;
      if (healPct > 100) healPct = 100;
      const schlafHint = document.getElementById("camp-sleep-hint");
      const schlaf = Game.campSchlafVorschau();
      if (schlafHint && schlaf) schlafHint.textContent = `TP ${Game.state.hp} → ${schlaf.hpDanach} · +${schlaf.dosis} RAD${schlaf.toedlich ? " · TÖDLICH!" : ""}`;
      const schrankHint = document.getElementById("camp-storage-hint");
      if (schrankHint) schrankHint.textContent = `${Game.getCampStorageUsed()} / ${Game.getCampStorageSlots()} Plätze`;
      if (statusBox) {
        let comfort = lvl === 1 ? "Basis-Zelt" : lvl >= 10 ? "Luxus-Bunker" : "Komfort-Zelt";
        statusBox.textContent = `${comfort} (Lvl ${lvl}). Heilung ${Math.floor(healPct)}%.`;
      }
      if (upgradeCont) {
        let upgradeText = "LAGER VERBESSERN";
        let upgradeSub = "Lädt...";
        let upgradeDisabled = false;
        let btnClass = "pip-card border-yellow-500 text-yellow-400";
        if (lvl >= 10) {
          upgradeText = "LAGER MAXIMIERT";
          upgradeSub = "Maximum erreicht (Level 10)";
          upgradeDisabled = true;
          btnClass = "pip-card border-green-500 text-[#39ff14]";
        } else {
          const cost = Game.getCampUpgradeCost(lvl);
          if (cost) {
            const count = Game.state.inventory.reduce((sum, i) => {
              return i.id === cost.id ? sum + i.count : sum;
            }, 0);
            if (count >= cost.count) {
              upgradeSub = `Kosten: ${cost.count}x ${cost.name}`;
            } else {
              upgradeSub = `Fehlt: ${cost.count}x ${cost.name} (Besitz: ${count})`;
              upgradeDisabled = true;
              btnClass = "pip-card border-red-800 text-red-400";
            }
          } else {
            upgradeSub = "Keine Daten";
            upgradeDisabled = true;
            btnClass = "pip-card border-red-800 text-red-400";
          }
        }
        upgradeCont.innerHTML = `
                <button type="button" class="flex flex-col items-center justify-center ${btnClass} p-3 w-full"
                    onclick="Game.upgradeCamp()" ${upgradeDisabled ? "disabled" : ""}>
                    <span class="font-bold text-lg tracking-wider">${upgradeText}</span>
                    <span class="text-xs opacity-85">${upgradeSub}</span>
                </button>
            `;
      }
    },
    renderCampStorage: function() {
      this.campMode = "storage";
      const storageView = document.getElementById("camp-storage-view");
      const cookingView = document.getElementById("camp-cooking-view");
      const mainActions = document.getElementById("camp-main-actions");
      const statusBox = document.getElementById("camp-status-box");
      const upgradeCont = document.getElementById("camp-upgrade-container");
      if (storageView) {
        storageView.classList.remove("hidden");
        storageView.classList.add("bg-black", "z-50");
      }
      if (cookingView) cookingView.classList.add("hidden");
      if (mainActions) mainActions.classList.add("hidden");
      if (statusBox) statusBox.classList.add("hidden");
      if (upgradeCont) upgradeCont.classList.add("hidden");
      const liste = document.getElementById("camp-storage-list");
      const kopf = document.getElementById("camp-storage-head");
      if (!liste) return;
      const belegt = Game.getCampStorageUsed();
      const plaetze = Game.getCampStorageSlots();
      if (kopf) kopf.textContent = `Belegt: ${belegt} / ${plaetze} Plätze · Truhe wächst mit der Lagerstufe`;
      liste.innerHTML = "";
      const lager = Game.getCampStorage();
      if (lager.length === 0) {
        liste.innerHTML = '<div class="text-green-600/80 italic text-center my-4 py-4 border border-green-900/60 bg-[#020d02]">Die Truhe ist leer.</div>';
      } else {
        lager.forEach((eintrag, i) => {
          const def = Game.items[eintrag.id] || {};
          const div = document.createElement("div");
          div.className = "border border-green-600 bg-[#020d02] p-2.5 mb-2 flex justify-between items-center gap-2";
          div.innerHTML = `
                    <div class="flex items-center gap-2 overflow-hidden">
                        ${UI.itemSymbol(eintrag.id, def.type, "klein")}
                        <div class="flex flex-col min-w-0">
                            <span class="font-bold text-yellow-400 truncate">${eintrag.name || eintrag.props && eintrag.props.name || def.name || eintrag.id}</span>
                            <span class="text-xs text-green-400">${eintrag.count}x</span>
                        </div>
                    </div>
                    <div class="flex gap-1 shrink-0">
                        <button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück entnehmen">1x</button>
                        <button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">ENTNEHMEN</button>
                    </div>
                `;
          div.querySelector("[data-einzeln]").onclick = () => {
            Game.takeFromCamp(i, 1);
            this.renderCampStorage();
          };
          div.querySelector("[data-alle]").onclick = () => {
            Game.takeFromCamp(i);
            this.renderCampStorage();
          };
          liste.appendChild(div);
        });
      }
      const trenner = document.createElement("div");
      trenner.className = "text-xs text-yellow-400/90 uppercase tracking-widest mt-4 mb-2 border-t border-green-800 pt-2 font-bold";
      trenner.textContent = "Aus dem Rucksack einlagern";
      liste.appendChild(trenner);
      const rucksack = Game.state.inventory || [];
      let etwasDa = false;
      rucksack.forEach((item, i) => {
        const def = Game.items[item.id] || {};
        const div = document.createElement("div");
        div.className = "border border-green-800 bg-[#020a02] p-2.5 mb-1.5 flex justify-between items-center gap-2";
        div.innerHTML = `
                <div class="flex items-center gap-2 overflow-hidden">
                    ${UI.itemSymbol(item.id, def.type, "klein")}
                    <div class="flex flex-col min-w-0">
                        <span class="text-green-300 truncate">${item.name || item.props && item.props.name || def.name || item.id}</span>
                        <span class="text-xs text-green-500/80">${item.count}x</span>
                    </div>
                </div>
                <div class="flex gap-1 shrink-0">
                    <button type="button" data-einzeln class="action-button px-2.5 text-sm" style="min-height: 2.1rem; margin: 0;" aria-label="Ein Stück einlagern">1x</button>
                    <button type="button" data-alle class="action-button px-3 text-sm font-bold" style="min-height: 2.1rem; margin: 0;">EINLAGERN</button>
                </div>
            `;
        div.querySelector("[data-einzeln]").onclick = () => {
          Game.storeInCamp(i, 1);
          this.renderCampStorage();
        };
        div.querySelector("[data-alle]").onclick = () => {
          Game.storeInCamp(i);
          this.renderCampStorage();
        };
        liste.appendChild(div);
        etwasDa = true;
      });
      if (!etwasDa) {
        const leer = document.createElement("div");
        leer.className = "text-green-700 italic text-center text-sm py-3";
        leer.textContent = "Rucksack ist leer.";
        liste.appendChild(leer);
      }
    },
    renderCampCooking: function(switchToCooking = true) {
      if (switchToCooking) {
        this.campMode = "cooking";
        const cookingView = document.getElementById("camp-cooking-view");
        const mainActions = document.getElementById("camp-main-actions");
        const statusBox = document.getElementById("camp-status-box");
        const upgradeCont = document.getElementById("camp-upgrade-container");
        if (cookingView) {
          cookingView.classList.remove("hidden");
          cookingView.classList.add("bg-black", "z-50");
        }
        if (mainActions) mainActions.classList.add("hidden");
        if (statusBox) statusBox.classList.add("hidden");
        if (upgradeCont) upgradeCont.classList.add("hidden");
      }
      const list = document.getElementById("cooking-list");
      if (!list) return;
      const scrollPos = list.scrollTop;
      list.innerHTML = "";
      const recipes = Game.recipes || [];
      const cookingRecipes = recipes.filter((r) => r.type === "cooking");
      if (cookingRecipes.length === 0) {
        list.innerHTML = '<div class="text-green-600 italic text-center mt-10">Du kennst noch keine Rezepte.</div>';
        return;
      }
      cookingRecipes.forEach((recipe) => {
        const outItem = Game.items[recipe.out];
        if (!outItem) {
          console.warn("Überspringe fehlerhaftes Rezept (Output fehlt):", recipe.out);
          return;
        }
        const div = document.createElement("div");
        div.className = "border border-green-700 bg-[#020d02] p-3 mb-2 flex justify-between items-center relative gap-3";
        div.onclick = (e) => e.stopPropagation();
        let reqHtml = "";
        let canCraft = true;
        for (let reqId in recipe.req) {
          const countNeeded = recipe.req[reqId];
          const countHave = Game.state.inventory.reduce((sum, i) => {
            return i.id === reqId ? sum + i.count : sum;
          }, 0);
          let color = "text-green-400";
          if (countHave < countNeeded) {
            canCraft = false;
            color = "text-red-400 font-bold";
          }
          const ingItem = Game.items[reqId];
          const ingredientName = ingItem ? ingItem.name : `UNKNOWN (${reqId})`;
          reqHtml += `<span class="${color} text-xs mr-2 block">• ${ingredientName}: ${countHave}/${countNeeded}</span>`;
        }
        div.innerHTML = `
                <div class="flex flex-col min-w-0">
                    <span class="font-bold text-yellow-400 text-lg truncate">${outItem.name}</span>
                    <span class="text-xs text-green-500/80 italic">${outItem.desc || ""}</span>
                    <div class="mt-1 bg-black/70 border border-green-900/60 p-1.5">${reqHtml}</div>
                </div>
                <button type="button" class="action-button px-4 py-2 font-bold shrink-0"
                    onclick="event.stopPropagation(); Game.craftItem('${recipe.id}'); setTimeout(() => UI.renderCampCooking(false), 50)" ${canCraft ? "" : "disabled"}>
                    BRATEN
                </button>
            `;
        list.appendChild(div);
      });
      if (scrollPos > 0) list.scrollTop = scrollPos;
    }
  });

  // src/ui/ui_friends.js
  Object.assign(UI, {
    socialNoticeAnzeige: function(anzahl, anfragen = 0) {
      const badge = document.getElementById("friend-notice");
      const menu = document.getElementById("friend-notice-menu");
      const toggle = document.getElementById("btn-menu-toggle");
      const parts2 = [];
      if (anfragen) parts2.push(`${anfragen} Freundschaftsanfrage${anfragen === 1 ? "" : "n"}`);
      if (anzahl) parts2.push(`${anzahl} Koop-Einladung${anzahl === 1 ? "" : "en"}`);
      if (badge) badge.hidden = !parts2.length;
      if (menu) {
        menu.hidden = !parts2.length;
        menu.textContent = parts2.join(" · ").toUpperCase();
      }
      if (toggle) {
        const label = parts2.length ? `Menü öffnen – ${parts2.join(" · ")}` : "Menü öffnen";
        toggle.setAttribute("aria-label", label);
        toggle.title = label;
      }
    },
    stopSocialNotice: function() {
      if (this._socialNoticeStop) this._socialNoticeStop();
      this._socialNoticeStop = null;
      this.socialNoticeAnzeige(0);
      const popup = document.getElementById("social-popup");
      if (popup) popup.hidden = true;
    },
    startSocialNotice: function() {
      this.stopSocialNotice();
      let ctx;
      try {
        ctx = Social.zugang();
      } catch (_) {
        return;
      }
      let stopped = false, pending = false, actionBusy = false, dismissed = "";
      const popup = document.getElementById("social-popup");
      const popupText = document.getElementById("social-popup-text");
      const popupError = document.getElementById("social-popup-error");
      const close = document.getElementById("social-popup-close");
      const open = document.getElementById("social-popup-open");
      const accept = document.getElementById("social-popup-accept");
      const reject = document.getElementById("social-popup-reject");
      let currentSignature = "", currentAction = null;
      if (close) close.onclick = () => {
        dismissed = currentSignature;
        if (popup) popup.hidden = true;
      };
      if (open) open.onclick = () => {
        dismissed = currentSignature;
        if (popup) popup.hidden = true;
        if (valid2() && Game.state.view === "map" && !Game.state.inDialog) this.switchView("friends");
      };
      const valid2 = () => {
        if (stopped || !Game.state || Game.state.isGameOver) return false;
        try {
          Social.nochAktiv(ctx);
          return true;
        } catch (_) {
          return false;
        }
      };
      const decide = async (status) => {
        if (actionBusy || !currentAction || !valid2() || !popup || popup.hidden || Game.state.view !== "map" || Game.state.inDialog) return;
        const action = currentAction;
        let success = false;
        actionBusy = true;
        if (accept) accept.disabled = true;
        if (reject) reject.disabled = true;
        if (popupError) popupError.hidden = true;
        try {
          await Social.entscheide(action.uid, status);
          success = true;
          if (valid2()) {
            popup.hidden = true;
            currentAction = null;
          }
        } catch (_) {
          if (valid2() && popupError) {
            popupError.textContent = "Anfrage konnte nicht beantwortet werden. Bitte Verbindung und aktuellen Status prüfen.";
            popupError.hidden = false;
          }
        } finally {
          actionBusy = false;
          if (accept) accept.disabled = false;
          if (reject) reject.disabled = false;
        }
        if (success && valid2()) await check();
      };
      if (accept) accept.onclick = () => decide("accepted");
      if (reject) reject.onclick = () => decide("declined");
      const check = async () => {
        if (!valid2()) {
          if (!stopped) this.stopSocialNotice();
          return;
        }
        if (pending || actionBusy) return;
        pending = true;
        try {
          const connected = (await Network.db.ref(".info/connected").once("value")).val();
          if (!valid2()) return;
          if (connected !== true) {
            this.socialNoticeAnzeige(0);
            if (popup) popup.hidden = true;
            return;
          }
          const friends = await Social.liste();
          if (!valid2() || actionBusy) return;
          const requests = friends.filter((f) => f.status === "pending" && f.sender !== ctx.uid);
          const coopInvite = window.CoopSession && typeof window.CoopSession.findMyTeam === "function" && !window.CoopSession.isActive() ? await window.CoopSession.findMyTeam().catch(() => null) : null;
          if (!valid2() || actionBusy) return;
          const hasCoopInvite = !!(coopInvite && coopInvite.state === "waiting" && coopInvite.guest === ctx.uid);
          const count = hasCoopInvite ? 1 : 0;
          this.socialNoticeAnzeige(count, requests.length);
          const nextSignature = JSON.stringify([requests.map((f) => f.uid).sort(), hasCoopInvite ? coopInvite.id : ""]);
          if (popupError && nextSignature !== currentSignature) popupError.hidden = true;
          currentSignature = nextSignature;
          currentAction = requests.length === 1 && !hasCoopInvite ? { kind: "friend", uid: requests[0].uid } : null;
          if (accept) accept.hidden = !currentAction;
          if (reject) reject.hidden = !currentAction;
          if (!requests.length && !count) {
            dismissed = "";
            if (popup) popup.hidden = true;
          } else if (popup && popupText) {
            const popupsErlaubt = !window.PipSettings || window.PipSettings.get("socialPopups");
            const safe = popupsErlaubt && Game.state.view === "map" && !Game.state.inDialog;
            popup.hidden = !safe || dismissed === currentSignature;
            const parts2 = [];
            if (requests.length) parts2.push(`${requests.length} Freundschaftsanfrage${requests.length === 1 ? "" : "n"}`);
            if (hasCoopInvite) parts2.push(`Koop-Trupp von ${coopInvite.hostName || "Freund"} (siehe FREUNDE)`);
            const friend = currentAction && requests[0];
            popupText.textContent = parts2.join(" · ") + (friend && friend.name ? ` · ${friend.name}` : "");
          }
        } catch (_) {
          if (valid2()) {
            this.socialNoticeAnzeige(0);
            if (popup) popup.hidden = true;
          }
        } finally {
          pending = false;
        }
      };
      const timer = setInterval(check, 1e4);
      this._socialNoticeStop = () => {
        stopped = true;
        clearInterval(timer);
      };
      check();
    },
    stopFriendsRefresh: function() {
      if (this._friendsRefreshStop) this._friendsRefreshStop();
      this._friendsRefreshStop = null;
    },
    renderFriends: function() {
      const message = document.getElementById("friends-message");
      const list = document.getElementById("friends-list");
      const registrationError = document.getElementById("friends-registration-error");
      const form = document.getElementById("friends-search");
      const name = document.getElementById("friends-name");
      if (!message || !list || !form || !name) return;
      this.stopFriendsRefresh();
      const ctxState = Game.state;
      let disposed = false, busy = false, polling = false, revision = 0, lastSignature = null, autoFehler = false;
      const sichtbar2 = () => !disposed && Game.state === ctxState && Game.state && Game.state.view === "friends" && message.isConnected;
      const melden = (text, fehler = false) => {
        if (!sichtbar2()) return;
        message.textContent = text;
        message.className = fehler ? "text-sm text-red-400" : "text-sm text-green-300";
      };
      const running = async (fn, erfolg) => {
        if (busy) return;
        busy = true;
        form.querySelector("button").disabled = true;
        try {
          melden("VERBINDUNG LÄUFT …");
          await fn();
          if (erfolg) melden(erfolg);
        } catch (e) {
          const code = e && e.code;
          melden(code === "PERMISSION_DENIED" || code === "permission-denied" ? "Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Regeln nicht aktiv." : e && e.message || "Verbindung fehlgeschlagen.", true);
        } finally {
          busy = false;
          form.querySelector("button").disabled = false;
        }
      };
      const anzeigen = async (automatic = false) => {
        const callRevision = ++revision;
        const eintraege = await Social.liste();
        const myCoopTeam = window.CoopSession && typeof window.CoopSession.findMyTeam === "function" ? await window.CoopSession.findMyTeam().catch(() => null) : null;
        const coopSessionState = window.CoopSession && typeof window.CoopSession.getState === "function" ? window.CoopSession.getState() : null;
        if (!sichtbar2() || callRevision !== revision || automatic && busy) return;
        const signature = JSON.stringify([eintraege, myCoopTeam, coopSessionState?.phase || "idle"]);
        if (automatic && signature === lastSignature) {
          if (autoFehler) {
            autoFehler = false;
            melden("Verbindung wiederhergestellt.");
          }
          return;
        }
        autoFehler = false;
        lastSignature = signature;
        const focused = list.contains(document.activeElement) ? document.activeElement : null;
        const focusedRow = focused && focused.closest("section");
        const focusedUid = focusedRow && focusedRow.dataset.friendUid;
        const focusedText = focused && focused.textContent;
        list.replaceChildren();
        if (!eintraege.length) {
          if (focused) name.focus();
          melden("Noch keine Freunde oder offenen Anfragen.");
          return;
        }
        for (const eintrag of eintraege) {
          const row = document.createElement("section");
          row.className = "border border-green-800 bg-green-950/30 p-3 flex flex-col gap-2";
          row.dataset.friendUid = eintrag.uid;
          const beschreibung = document.createElement("div");
          beschreibung.className = "w-full";
          const titel = document.createElement("strong");
          titel.className = "block text-green-300";
          const details = [];
          if (Number.isInteger(eintrag.lvl) && eintrag.lvl > 0) details.push(`LEVEL ${eintrag.lvl}`);
          if (eintrag.sector && Number.isInteger(eintrag.sector.x) && Number.isInteger(eintrag.sector.y)) details.push(`SEKTOR [${eintrag.sector.x}, ${eintrag.sector.y}]`);
          titel.textContent = [eintrag.name, ...details].join(" · ");
          const status = document.createElement("span");
          status.className = "block text-xs text-yellow-400 mt-0.5";
          status.textContent = eintrag.status === "accepted" ? eintrag.online ? "ONLINE · aktueller Charakter" : "OFFLINE · zuletzt gespielter Charakter" : eintrag.sender === Network.myId ? "ANFRAGE GESENDET" : "FREUNDSCHAFTSANFRAGE";
          beschreibung.append(titel, status);
          const actionsRow = document.createElement("div");
          actionsRow.className = "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-green-900/50";
          const primaryActions = document.createElement("div");
          primaryActions.className = "flex flex-wrap items-center gap-2";
          const secondaryActions = document.createElement("div");
          secondaryActions.className = "flex flex-wrap items-center gap-2 ml-auto";
          actionsRow.append(primaryActions, secondaryActions);
          row.append(beschreibung, actionsRow);
          const knopf = (label, aktion, target = primaryActions, extraClass = "") => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `action-button text-xs ${extraClass}`.trim();
            button.textContent = label;
            button.onclick = async () => {
              if (aktion === "removed" && !await window.PipDialog.confirm({ titel: "FREUNDSCHAFT ENTFERNEN?", text: `${eintrag.name} aus deiner Freundesliste entfernen?`, bestaetigen: "ENTFERNEN", abbrechen: "ABBRECHEN" })) return;
              if (!sichtbar2()) return;
              running(async () => {
                await Social.entscheide(eintrag.uid, aktion);
                await anzeigen();
              }, "Aktualisiert.");
            };
            target.appendChild(button);
          };
          if (eintrag.status === "pending" && eintrag.sender !== Network.myId) {
            knopf("ANNEHMEN", "accepted");
            knopf("ABLEHNEN", "declined");
          } else if (eintrag.status === "pending") knopf("ZURÜCKZIEHEN", "cancelled");
          else if (eintrag.status === "accepted") {
            if (window.CoopSession) {
              const isCoopPeer = myCoopTeam && (myCoopTeam.host === eintrag.uid || myCoopTeam.guest === eintrag.uid);
              if (isCoopPeer && myCoopTeam.state === "waiting" && myCoopTeam.host === Network.myId) {
                const waitInfo = document.createElement("span");
                waitInfo.className = "block text-xs text-yellow-300 mt-1";
                waitInfo.textContent = `KOOP-TRUPP: Warte auf ${eintrag.name} …`;
                beschreibung.appendChild(waitInfo);
                const cancelBtn = document.createElement("button");
                cancelBtn.type = "button";
                cancelBtn.className = "action-button text-xs border-red-500 text-red-400";
                cancelBtn.textContent = "TRUPP ABBRECHEN";
                cancelBtn.onclick = () => running(async () => {
                  await window.CoopSession.leave(myCoopTeam.id);
                  await anzeigen();
                }, "Trupp abgebrochen.");
                primaryActions.appendChild(cancelBtn);
              } else if (isCoopPeer && myCoopTeam.state === "waiting" && myCoopTeam.guest === Network.myId) {
                const invInfo = document.createElement("span");
                invInfo.className = "block text-xs text-green-300 font-bold mt-1";
                invInfo.textContent = `${eintrag.name} lädt dich in seinen Koop-Trupp ein!`;
                beschreibung.appendChild(invInfo);
                const joinBtn = document.createElement("button");
                joinBtn.type = "button";
                joinBtn.className = "action-button text-xs border-green-400 text-green-300";
                joinBtn.textContent = "TRUPP BEITRETEN";
                joinBtn.onclick = () => running(async () => {
                  await window.CoopSession.joinAsGuest(myCoopTeam);
                }, "Trupp beigetreten.");
                primaryActions.appendChild(joinBtn);
              } else if (isCoopPeer && myCoopTeam.state === "active") {
                const actInfo = document.createElement("span");
                actInfo.className = "block text-xs text-cyan-300 font-bold mt-1";
                actInfo.textContent = "KOOP-TRUPP AKTIV";
                beschreibung.appendChild(actInfo);
                if (!window.CoopSession.isActive() && myCoopTeam.guest === Network.myId) {
                  const joinBtn = document.createElement("button");
                  joinBtn.type = "button";
                  joinBtn.className = "action-button text-xs border-green-400 text-green-300";
                  joinBtn.textContent = "TRUPP BEITRETEN";
                  joinBtn.onclick = () => running(async () => {
                    await window.CoopSession.joinAsGuest(myCoopTeam);
                  }, "Trupp beigetreten.");
                  primaryActions.appendChild(joinBtn);
                } else if (!window.CoopSession.isActive() && myCoopTeam.host === Network.myId && typeof window.CoopSession.resumeAsHost === "function") {
                  const resumeBtn = document.createElement("button");
                  resumeBtn.type = "button";
                  resumeBtn.className = "action-button text-xs border-green-400 text-green-300";
                  resumeBtn.textContent = "TRUPP FORTSETZEN";
                  resumeBtn.onclick = () => running(async () => {
                    await window.CoopSession.resumeAsHost(myCoopTeam);
                  }, "Trupp fortgesetzt.");
                  primaryActions.appendChild(resumeBtn);
                } else {
                  const mapBtn = document.createElement("button");
                  mapBtn.type = "button";
                  mapBtn.className = "action-button text-xs";
                  mapBtn.textContent = "ZUR KARTE";
                  mapBtn.onclick = () => UI.switchView("map");
                  primaryActions.appendChild(mapBtn);
                }
                const leaveBtn = document.createElement("button");
                leaveBtn.type = "button";
                leaveBtn.className = "action-button text-xs border-red-500 text-red-400";
                leaveBtn.textContent = "TRUPP VERLASSEN";
                leaveBtn.onclick = () => running(async () => {
                  await window.CoopSession.leave(myCoopTeam.id);
                  await anzeigen();
                }, "Trupp verlassen.");
                primaryActions.appendChild(leaveBtn);
              } else if (!myCoopTeam && !window.CoopSession.isActive()) {
                const startBtn = document.createElement("button");
                startBtn.type = "button";
                startBtn.className = "action-button text-xs border-green-400 text-green-300";
                startBtn.textContent = "TRUPP STARTEN";
                startBtn.onclick = () => running(async () => {
                  await window.CoopSession.startAsHost(eintrag.uid, eintrag.name);
                  await anzeigen();
                }, `Trupp mit ${eintrag.name} gestartet.`);
                primaryActions.appendChild(startBtn);
              }
            }
            knopf("ENTFERNEN", "removed", secondaryActions, "border-red-500/70 text-red-400");
          }
          list.appendChild(row);
        }
        if (focusedUid) {
          const row = [...list.children].find((el) => el.dataset.friendUid === focusedUid);
          const next = row && [...row.querySelectorAll("button")].find((b) => b.textContent === focusedText);
          (next || name).focus();
        }
        if (!automatic) melden("Stand aktualisiert.");
      };
      let registrationPending = false, registrationComplete = false, nextRegistrationAttempt = 0;
      const checkRegistration = async () => {
        if (!sichtbar2() || registrationComplete || registrationPending || Date.now() < nextRegistrationAttempt || typeof Social.registriereAlleCharaktere !== "function") return;
        registrationPending = true;
        nextRegistrationAttempt = Date.now() + 3e4;
        try {
          await Social.registriereAlleCharaktere();
          registrationComplete = true;
          if (sichtbar2() && registrationError) registrationError.hidden = true;
        } catch (_) {
          if (sichtbar2() && registrationError) {
            registrationError.textContent = "Mindestens ein Charakter ist möglicherweise nicht auffindbar. Bitte Verbindung und Namenskonflikte prüfen; erneuter Versuch läuft automatisch.";
            registrationError.hidden = false;
          }
        } finally {
          registrationPending = false;
        }
      };
      checkRegistration();
      form.onsubmit = (event) => {
        event.preventDefault();
        const wert = name.value.trim();
        running(async () => {
          await Social.sende(wert);
          name.value = "";
          await anzeigen();
        }, "Anfrage gesendet.");
      };
      running(anzeigen);
      const timer = setInterval(async () => {
        if (!sichtbar2()) {
          this.stopFriendsRefresh();
          return;
        }
        checkRegistration();
        if (busy || polling) return;
        polling = true;
        try {
          await anzeigen(true);
        } catch (_) {
          if (sichtbar2() && !busy) {
            autoFehler = true;
            melden("Aktualisierung fehlgeschlagen. Bitte Verbindung prüfen; erneuter Versuch läuft automatisch.", true);
          }
        } finally {
          polling = false;
        }
      }, 1e4);
      this._friendsRefreshStop = () => {
        disposed = true;
        ++revision;
        clearInterval(timer);
      };
    }
  });

  // src/ui/ui_render_core.js
  Object.assign(UI, {
    update: function() {
      if (typeof AFK !== "undefined" && AFK.pruefen) AFK.pruefen();
      if (!Game.state) return;
      if (!this.els.ammo) this.els.ammo = document.getElementById("val-ammo");
      if (!this.els.caps) this.els.caps = document.getElementById("val-caps");
      if (!this.els.hpBar) this.els.hpBar = document.getElementById("bar-hp");
      if (!this.els.headerCharInfo) this.els.headerCharInfo = document.getElementById("header-char-info");
      const hasPoints = Game.state.statPoints > 0 || Game.state.perkPoints > 0;
      if (typeof this.aktualisiereCharPunkte === "function") this.aktualisiereCharPunkte();
      const displayName = Game.state.playerName || (typeof Network !== "undefined" ? Network.myDisplayName : "SURVIVOR");
      if (this.els.name) this.els.name.textContent = displayName;
      if (this.els.headerCharInfo) {
        if (hasPoints) this.els.headerCharInfo.classList.add("lvl-ready-glow");
        else this.els.headerCharInfo.classList.remove("lvl-ready-glow");
      }
      const dtName = document.querySelector(".desktop-name-target");
      if (dtName) dtName.textContent = displayName;
      if (typeof Navigation !== "undefined" && Navigation.aktualisiere) {
        Navigation.aktualisiere();
      }
      if (this.els.lvl) this.els.lvl.textContent = Game.state.lvl;
      const dtLvl = document.querySelector(".desktop-lvl-target");
      if (dtLvl) dtLvl.textContent = Game.state.lvl;
      const maxHp = Game.state.maxHp;
      const hp = Game.state.hp;
      const rads = Game.state.rads || 0;
      const effectiveMax = Math.max(1, maxHp - rads);
      const hpPct = Math.min(100, Math.max(0, hp / maxHp * 100));
      const radPct = Math.min(100, rads / maxHp * 100);
      const hpText = `TP ${Math.round(hp)}/${Math.round(effectiveMax)}`;
      const valHpEl = document.getElementById("val-hp");
      if (valHpEl) valHpEl.textContent = hpText;
      let barColor = "bg-green-500";
      if (hpPct < 25) barColor = "bg-red-500 animate-pulse";
      else if (hpPct < 50) barColor = "bg-yellow-500";
      if (this.els.hpBar) {
        this.els.hpBar.className = `absolute top-0 left-0 h-full transition-all duration-300 ${barColor}`;
        this.els.hpBar.style.width = `${hpPct}%`;
        if (this.els.hpBar.parentElement) {
          const p = this.els.hpBar.parentElement;
          p.classList.remove("bg-green-900", "bg-green-800", "bg-green-700", "bg-opacity-50");
          p.style.backgroundColor = "rgba(10, 10, 10, 0.9)";
          p.style.borderColor = "#14532d";
        }
      }
      const radBar = document.getElementById("bar-rads");
      if (radBar) {
        radBar.style.width = `${radPct}%`;
        radBar.className = "absolute top-0 right-0 h-full bg-red-600 transition-all duration-300 opacity-90";
      }
      const nextXp = Game.expToNextLevel(Game.state.lvl);
      const expPct = Math.min(100, Math.floor(Game.state.xp / nextXp * 100));
      if (this.els.xpTxt) this.els.xpTxt.textContent = expPct;
      if (this.els.expBarTop) this.els.expBarTop.style.width = `${expPct}%`;
      if (this.els.caps) this.els.caps.textContent = `${Game.state.caps}`;
      const weapon = Game.state.equip && Game.state.equip.weapon;
      const weaponDef = weapon && Game.items && Game.items[weapon.id];
      const ammoType = weapon && (weapon.ammoType || weaponDef && weaponDef.ammoType);
      const ammoName = ammoType && Game.items && Game.items[ammoType] ? Game.items[ammoType].name : ammoType;
      const ammoCount = ammoType ? (Game.state.inventory || []).reduce((sum, item) => sum + (item.id === ammoType ? Number(item.count) || 0 : 0), 0) : 0;
      if (this.els.ammo) {
        this.els.ammo.textContent = ammoType ? String(ammoCount) : "–";
        this.els.ammo.parentElement.title = ammoType ? `Munition: ${ammoName}` : "Aktuelle Waffe benötigt keine Munition";
        this.els.ammo.setAttribute("aria-label", ammoType ? `${ammoName}: ${ammoCount}` : "Keine Munition benötigt");
      }
      const campBtn = document.getElementById("btn-camp-overlay");
      if (campBtn) {
        const hasKit = Game.state.inventory && Game.state.inventory.some((i) => i.id === "camp_kit");
        const campDeployed = !!Game.state.camp;
        const inCampSector = campDeployed && Game.state.camp.sector.x === Game.state.sector.x && Game.state.camp.sector.y === Game.state.sector.y;
        if (campDeployed) {
          if (inCampSector) {
            campBtn.classList.remove("hidden");
            campBtn.className = "pointer-events-auto flex flex-col items-center justify-center px-2.5 py-1.5 border-2 z-20 shadow-[0_0_15px_rgba(250,204,21,0.5)] cursor-pointer bg-black/90 animate-pulse border-yellow-400 text-yellow-400";
            campBtn.innerHTML = '<span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">LAGER</span>';
            campBtn.onclick = () => UI.switchView("camp");
          } else {
            campBtn.classList.add("hidden");
          }
        } else {
          if (hasKit) {
            campBtn.classList.remove("hidden");
            campBtn.className = "pointer-events-auto flex flex-col items-center justify-center px-2.5 py-1.5 border-2 z-20 shadow-[0_0_10px_rgba(57,255,20,0.4)] cursor-pointer bg-black/90 border-green-500 text-green-500 hover:bg-green-900 transition-colors";
            campBtn.innerHTML = '<span class="text-xl leading-none">⛺</span><span class="text-xs font-bold leading-tight">BAUEN</span>';
            campBtn.onclick = () => Game.deployCamp();
          } else {
            campBtn.classList.add("hidden");
          }
        }
      }
      if (typeof this.updateQuestTracker === "function") this.updateQuestTracker();
      let hasAlert = false;
      if (this.els.btnChar) {
        if (hasPoints) {
          this.els.btnChar.classList.add("alert-glow-yellow");
          hasAlert = true;
        } else {
          this.els.btnChar.classList.remove("alert-glow-yellow");
        }
      }
      const questsList = Game.state.quests || [];
      const unreadQuests = questsList.some((q) => !q.read);
      if (this.els.btnQuests) {
        if (unreadQuests) {
          this.els.btnQuests.classList.add("alert-glow-cyan");
          hasAlert = true;
        } else {
          this.els.btnQuests.classList.remove("alert-glow-cyan");
        }
      }
      if (this.els.btnMenu) {
        if (hasAlert) this.els.btnMenu.classList.add("alert-glow-yellow");
        else this.els.btnMenu.classList.remove("alert-glow-yellow");
      }
      const inCombat = Game.state.view === "combat";
      [this.els.btnWiki, this.els.btnMap, this.els.btnChar, this.els.btnQuests, this.els.btnLogout, this.els.btnInv].forEach((btn) => {
        if (btn) btn.disabled = inCombat;
      });
      if (this.els.lvl) {
        if (Game.state.buffEndTime && Date.now() < Game.state.buffEndTime) this.els.lvl.classList.add("blink-red");
        else this.els.lvl.classList.remove("blink-red");
      }
      if (typeof Network !== "undefined" && Network.active) {
        const count = Object.keys(Network.otherPlayers).length + 1;
        const onlineBadge = document.getElementById("online-badge");
        if (onlineBadge) {
          onlineBadge.innerHTML = `● ${count} ONLINE`;
          onlineBadge.className = "absolute top-2 right-2 text-[10px] font-mono border border-green-900 bg-black/80 px-1 rounded " + (count > 1 ? "text-green-400" : "text-gray-600");
        }
      }
    },
    shakeView: function() {
      if (this.els.view) {
        this.els.view.classList.remove("shake");
        void this.els.view.offsetWidth;
        this.els.view.classList.add("shake");
        setTimeout(() => {
          if (this.els.view) this.els.view.classList.remove("shake");
        }, 300);
      }
    },
    toggleView: function(name) {
      if (Game.state.view === name) {
        this.switchView("map");
      } else {
        this.switchView(name);
      }
    },
    switchView: async function(name) {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      const walkGeneration = window.CoopWalkActionGuard?.generation();
      const walkCurrent = () => !window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation() === walkGeneration;
      const socialPopup = document.getElementById("social-popup");
      if (socialPopup) socialPopup.hidden = true;
      if (typeof this.stopFriendsRefresh === "function") this.stopFriendsRefresh();
      this.stopJoystick();
      this.focusIndex = -1;
      if (typeof this.schliesseMenueUndUnterfenster === "function") {
        this.schliesseMenueUndUnterfenster();
      } else {
        if (this.els.navMenu) {
          this.els.navMenu.classList.add("hidden");
          this.els.navMenu.style.display = "none";
        }
        if (this.els.playerList) this.els.playerList.style.display = "none";
      }
      const verDisplay = document.getElementById("version-display");
      const ver = verDisplay ? verDisplay.textContent.trim() : Date.now();
      if (name === "map") {
        this.els.view.innerHTML = `
                <div id="map-view" class="w-full h-full flex justify-center items-center bg-black relative">
                    <canvas id="game-canvas" class="w-full h-full object-contain" style="image-rendering: pixelated;"></canvas>
                    <!-- Sektor-Anzeige mit Navigationspfeil. Der Pfeil sitzt
                         rechts daneben, in derselben Zeile: er gehoert zur
                         Sektor-Anzeige, nicht zur Karte. Versteckt, solange
                         kein Ziel gesetzt ist (Navigation.aktualisiere()). -->
                    <div class="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-20">
                        <div id="val-sector-display" onclick="UI.switchView('worldmap')" class="bg-black/80 border border-green-500 text-green-500 px-3 py-1 text-sm font-bold tracking-widest whitespace-nowrap shadow-[0_0_10px_#39ff14] cursor-pointer hover:text-yellow-400 hover:border-yellow-500 transition-all active:scale-95 group rounded">🌍 SEKTOR [?,?]</div>
                        <button id="nav-pfeil" onclick="UI.oeffneNavigation()" class="hidden shrink-0 bg-black/85 border border-[#39ff14] rounded px-1.5 py-1 items-center gap-1 shadow-[0_0_10px_rgba(57,255,20,0.5)] cursor-pointer hover:border-yellow-400" title="Navigation" style="display: none;">
                            <canvas width="26" height="26" class="block"></canvas>
                            <span data-nav-text class="text-[11px] font-bold text-[#39ff14] tracking-wider leading-none whitespace-nowrap"></span>
                        </button>
                    </div>
                    <div class="absolute top-3 left-3 flex flex-col items-start gap-2 z-20 pointer-events-none max-w-[calc(100vw-1.5rem)]">
                        <button id="btn-camp-overlay" type="button" class="hidden pointer-events-auto bg-black/90 border-2 border-green-500 text-green-500 px-2.5 py-1.5 hover:bg-green-900 transition-all shadow-[0_0_15px_rgba(57,255,20,0.4)] cursor-pointer flex flex-col items-center">
                            <span class="text-xl leading-none">⛺</span>
                            <span class="text-xs font-bold leading-tight">BAUEN</span>
                        </button>
                        <button id="hud-mission-tracker" type="button" class="hidden" onclick="UI.toggleView('quests')" title="Missionen öffnen"></button>
                    </div>
                </div>`;
        Game.state.view = name;
        if (Game.state) Game.state.inDialog = false;
        if (document.activeElement) document.activeElement.blur();
        if (typeof UI !== "undefined" && UI.starteAfkSchutz) UI.starteAfkSchutz();
        Game.initCanvas();
        this.restoreOverlay();
        this.toggleControls(true);
        this.updateButtonStates(name);
        this.update();
        return;
      }
      if (name === "hacking") {
        this.renderHacking();
        Game.state.view = name;
        return;
      }
      if (name === "lockpicking") {
        this.renderLockpicking(true);
        Game.state.view = name;
        return;
      }
      const path = `templates/${name}.html?v=${ver}`;
      try {
        const res = await fetch(path);
        if (!walkCurrent()) return;
        if (!res.ok) throw new Error(`View '${name}' not found`);
        const html = await res.text();
        if (!walkCurrent()) return;
        this.els.view.innerHTML = html;
        Game.state.view = name;
        this.restoreOverlay();
        if (name === "combat") {
          this.toggleControls(false);
          if (typeof Combat !== "undefined" && typeof Combat.render === "function") Combat.render();
          else this.renderCombat();
        } else {
          this.toggleControls(false);
        }
        if (name === "char") this.renderStats();
        if (name === "inventory") this.renderInventory();
        if (name === "wiki") this.renderWiki();
        if (name === "worldmap") this.renderWorldMap();
        if (name === "city") this.renderCity();
        if (name === "quests") this.renderQuests();
        if (name === "friends") this.renderFriends();
        if (name === "crafting") this.renderCrafting();
        if (name === "shop") this.renderShop(document.getElementById("shop-list"));
        if (name === "clinic") this.renderClinic();
        if (name === "camp") {
          if (typeof this.renderCamp === "function") this.renderCamp();
        }
        this.updateButtonStates(name);
        this.update();
        setTimeout(() => this.refreshFocusables(), 100);
      } catch (e) {
        if (walkCurrent()) this.error(`Ladefehler: ${e.message}`);
      }
    },
    updateButtonStates: function(activeName) {
      if (this.els.btnWiki) this.els.btnWiki.classList.toggle("active", activeName === "wiki");
      if (this.els.btnMap) this.els.btnMap.classList.toggle("active", activeName === "worldmap");
      if (this.els.btnChar) this.els.btnChar.classList.toggle("active", activeName === "char");
      if (this.els.btnInv) this.els.btnInv.classList.toggle("active", activeName === "inventory");
      if (this.els.btnQuests) this.els.btnQuests.classList.toggle("active", activeName === "quests");
    },
    // Diese Fassung wird von ui_render_overlays.restoreOverlay überschrieben.
    // Sie bleibt als dünner Aufruf erhalten, damit beide Wege dasselbe Ergebnis
    // liefern (vorher legte nur diese Version den Joystick an - siehe ANALYSE.md B2).
    restoreOverlay: function() {
      if (typeof this.ensureJoystick === "function") return this.ensureJoystick();
      if (typeof UI.restoreOverlay === "function" && UI.restoreOverlay !== this.restoreOverlay) {
        return UI.restoreOverlay();
      }
    },
    toggleControls: function(show) {
      if (!show && this.els.dialog) this.els.dialog.innerHTML = "";
    },
    showMobileControlsHint: function() {
      if (document.getElementById("mobile-hint")) return;
      const hintHTML = `
            <div id="mobile-hint" class="absolute inset-0 z-[100] flex flex-col justify-center items-center bg-black/80 pointer-events-auto backdrop-blur-sm opacity-0 transition-opacity duration-500" onclick="this.style.opacity='0'; setTimeout(() => this.remove(), 500)">
                <div class="border-2 border-[#39ff14] bg-black p-6 text-center shadow-[0_0_20px_#39ff14] max-w-sm mx-4">
                    <div class="text-5xl mb-4 animate-bounce">👆</div>
                    <h2 class="text-2xl font-bold text-[#39ff14] mb-2 tracking-widest border-b border-[#39ff14] pb-2">TOUCH STEUERUNG</h2>
                    <p class="text-green-300 mb-6 font-mono leading-relaxed">Tippe und halte IRGENDWO auf dem Hauptschirm (auch im Log), um den Joystick zu aktivieren.</p>
                    <div class="text-xs text-[#39ff14] animate-pulse font-bold bg-[#39ff14]/20 py-2 rounded">> TIPPEN ZUM STARTEN <</div>
                </div>
            </div>`;
      const ziel = document.getElementById("main-content") || document.body;
      ziel.insertAdjacentHTML("beforeend", hintHTML);
      setTimeout(() => {
        const el = document.getElementById("mobile-hint");
        if (el) el.classList.remove("opacity-0");
      }, 10);
    },
    updatePlayerList: function() {
      if (!this.els.playerListContent || typeof Network === "undefined") return;
      this.els.playerListContent.innerHTML = "";
      const myName = Network.myDisplayName || "ICH";
      const mySec = Game.state && Game.state.sector ? `[${Game.state.sector.x},${Game.state.sector.y}]` : "[?,?]";
      const myEntry = document.createElement("div");
      myEntry.className = "text-green-400 font-bold border-b border-green-900 py-1";
      myEntry.textContent = `> ${myName} ${mySec}`;
      this.els.playerListContent.appendChild(myEntry);
      for (let pid in Network.otherPlayers) {
        const p = Network.otherPlayers[pid];
        const div = document.createElement("div");
        div.className = "text-green-200 text-sm py-1";
        const pSec = p.sector ? `[${p.sector.x},${p.sector.y}]` : "[?,?]";
        div.textContent = `${p.name} ${pSec}`;
        this.els.playerListContent.appendChild(div);
      }
    },
    togglePlayerList: function() {
      if (!this.els.playerList) return;
      const offen = !this.els.playerList.classList.contains("hidden") && this.els.playerList.style.display === "flex";
      if (offen) {
        this.els.playerList.classList.add("hidden");
        this.els.playerList.style.display = "none";
      } else {
        if (typeof this.schliesseMenueUndUnterfenster === "function") {
          this.schliesseMenueUndUnterfenster("player-list-overlay");
        }
        if (typeof this.haengeFensterEin === "function") {
          this.haengeFensterEin(this.els.playerList);
        }
        if (typeof this._trapEigeneOverlays === "function") this._trapEigeneOverlays();
        this.els.playerList.classList.remove("hidden");
        this.els.playerList.style.display = "flex";
        this.updatePlayerList();
      }
    }
  });

  // src/ui/ui_render_views.js
  if (!window.vatsObserverInit) {
    window.vatsObserverInit = true;
    setTimeout(() => {
      if (document.body) {
        const observer = new MutationObserver(() => {
          const nameEl = document.getElementById("enemy-name");
          if (nameEl && !nameEl.dataset.vatsApplied) {
            if (typeof UI.applyVatsStyle === "function") UI.applyVatsStyle();
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }, 100);
  }
  Object.assign(UI, {
    openEquipMenu: function(slot) {
      if (!Game.state) return;
      const item = Game.state.equip ? Game.state.equip[slot] : null;
      if (item) {
        if (typeof this.showEquippedDialog === "function") this.showEquippedDialog(slot);
      } else {
        if (typeof this.showInfoDialog === "function") this.showInfoDialog("SLOT LEER", "Gehe ins Inventar, um Ausrüstung anzulegen.");
      }
    },
    handleHeaderClick: function() {
      if (!Game.state) return;
      const sPoints = Number(Game.state.statPoints || 0);
      const pPoints = Number(Game.state.perkPoints || 0);
      if (sPoints > 0) this.renderStats("special");
      else if (pPoints > 0) this.renderStats("perks");
      else this.renderStats("special");
    },
    renderView: function() {
      const container = document.getElementById("view-container");
      if (!container || !Game.state) return;
      container.innerHTML = "";
      document.querySelectorAll(".vats-fx-layer").forEach((e) => e.remove());
      switch (Game.state.view) {
        case "map":
          this.renderMapScanline(container);
          break;
        case "inv":
          if (this.renderInventory) this.renderInventory(container);
          break;
        case "char":
          this.renderStats(Game.state.charTab || "stats");
          break;
        case "journal":
          if (this.renderJournal) this.renderJournal(container);
          break;
        case "camp":
          if (this.renderCamp) this.renderCamp(container);
          break;
        case "city":
          if (this.renderCity) this.renderCity(container);
          break;
        case "worldmap":
          this.renderFullscreenWorldMap(container);
          break;
        default:
          container.innerHTML = `<div class="text-center p-10 text-red-500">ERROR: Unknown View ${Game.state.view}</div>`;
      }
      if (typeof UI.updateQuestTracker === "function") {
        setTimeout(() => UI.updateQuestTracker(), 50);
      }
    },
    renderMapScanline: function(container) {
      container.innerHTML = `
            <div class="relative w-full h-full bg-black overflow-hidden flex flex-col">
                <canvas id="game-canvas" class="block w-full h-full object-cover absolute inset-0"></canvas>
                <div id="scanline" class="pointer-events-none absolute inset-0 bg-repeat-y opacity-10"></div>
                <div id="vignette" class="pointer-events-none absolute inset-0 radial-gradient"></div>

                <div class="absolute bottom-4 left-4 text-green-400 font-mono text-sm bg-black/50 px-2 py-1 border border-green-900 z-40 pointer-events-none">
                    DIAGNOSE: ${Game.state.zone || "Unbekannt"}
                </div>
                <div class="absolute bottom-20 right-4 flex flex-col gap-2 md:hidden z-40">
                    <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(0,-1):Game.move(0, -1)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬆️</button>
                    <div class="flex gap-2">
                        <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(-1,0):Game.move(-1, 0)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬅️</button>
                        <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(1,0):Game.move(1, 0)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">➡️</button>
                    </div>
                    <button data-coop-interactive="1" onclick="(window.CoopSession&&window.CoopSession.isWalking())?window.CoopSession.move(0,1):Game.move(0, 1)" class="p-4 bg-green-900/30 border border-green-500 rounded active:bg-green-500 pointer-events-auto">⬇️</button>
                </div>
            </div>
        `;
      if (Game.initCanvas) Game.initCanvas();
    },
    renderFullscreenWorldMap: function(container) {
      container.innerHTML = `
            <div class="relative w-full h-full bg-[#050a05] overflow-hidden flex flex-col select-none">
                <div class="flex-grow relative overflow-hidden w-full h-full">
                    <canvas id="world-map-canvas" class="absolute inset-0 w-full h-full block cursor-move"></canvas>
                    <div class="pointer-events-none absolute inset-0 border-2 border-green-900/30 m-2 rounded-lg z-10"></div>
                </div>
                
                <div class="absolute top-4 left-0 w-full flex justify-center items-center pointer-events-none z-20">
                    <div class="bg-black/80 border-t-2 border-b-2 border-green-500 worldmap-kopf px-8 py-2 flex items-center gap-4 shadow-[0_0_15px_rgba(0,255,0,0.2)] backdrop-blur-sm pointer-events-auto">
                        <h2 class="text-xl font-bold text-green-400 tracking-[0.2em] uppercase text-shadow-glow">WELTKARTE</h2>
                        <button id="worldmap-nav-eingabe" type="button" onclick="UI.oeffneNavigation()" class="action-button worldmap-nav-eingabe" title="Sektor-Koordinaten eingeben">ZIEL</button>
                        <button onclick="if(typeof UI.showMapLegend === 'function') UI.showMapLegend()" class="border border-green-500 text-green-500 hover:bg-green-900 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all bg-black/80">?</button>
                    </div>
                </div>

                <div class="absolute bottom-6 left-0 w-full flex justify-center pointer-events-none z-20">
                    <div class="bg-black/90 border border-green-600 px-6 py-3 rounded-lg shadow-lg text-center backdrop-blur pointer-events-auto max-w-[90%]">
                        <div class="text-[10px] text-green-700 tracking-widest uppercase mb-1 border-b border-green-900/50 pb-1">PIP-OS V7.1.0 // GPS MODULE</div>
                        <div id="world-location-text" class="text-green-400 font-mono font-bold text-lg animate-pulse">
                            STANDORT WIRD BERECHNET...
                        </div>
                    </div>
                </div>

                <!-- Bestaetigung fuer den Navigations-Marker. Versteckt, bis
                     ein Klick einen Marker setzt (Navigation.bestaetigungZeigen).
                     Kein Ziel ohne diesen Knopf: die Karte wird mit einem
                     Finger gezogen, ein Klick allein waere mehrdeutig. -->
                <div id="nav-bestaetigung" class="hidden absolute bottom-32 left-0 w-full justify-center z-30 px-3" style="display: none;">
                    <div class="bg-black/95 border-2 border-yellow-500 px-4 py-3 shadow-[0_0_20px_rgba(255,215,0,0.4)] flex flex-col gap-2 w-full max-w-sm">
                        <div class="text-[10px] tracking-[0.3em] text-yellow-600 uppercase">Ziel markiert</div>
                        <div class="flex items-baseline justify-between gap-3">
                            <span class="text-2xl font-bold text-yellow-400" id="nav-bestaetigung-ziel">[0, 0]</span>
                            <span class="text-sm text-green-600 text-right" id="nav-bestaetigung-weg">N · 0 Felder</span>
                        </div>
                        <div class="flex gap-2 mt-1">
                            <button id="nav-bestaetigung-ok" onclick="Navigation.bestaetigen()" class="action-button flex-1 border-[#39ff14] text-[#39ff14] py-2 font-bold">ZIEL SETZEN</button>
                            <button onclick="Navigation.verwerfen()" class="action-button px-3 border-green-800 text-green-600 py-2">VERWERFEN</button>
                        </div>
                    </div>
                </div>

                <button onclick="UI.switchView('map')" class="absolute top-4 right-4 z-30 bg-red-900/20 border border-red-500/50 text-red-500 w-10 h-10 flex items-center justify-center hover:bg-red-900 hover:text-black transition-colors text-xl font-bold shadow-lg">✕</button>
            </div>
        `;
      if (UI.mapState) UI.mapState.centeredOnce = false;
      setTimeout(() => {
        if (UI.initWorldMapInteraction) UI.initWorldMapInteraction();
        if (UI.renderWorldMap) UI.renderWorldMap();
      }, 50);
    },
    aktualisiereCharPunkte: function() {
      if (!Game.state) return;
      for (const [name, wert, titel] of [
        ["special", Game.state.statPoints, "S.P.E.C.I.A.L."],
        ["perks", Game.state.perkPoints, "PERKS"]
      ]) {
        const button = document.querySelector(`[data-char-tab="${name}"]`);
        if (!button) continue;
        const anzahl = Number.isFinite(Number(wert)) ? Math.max(0, Math.floor(Number(wert))) : 0;
        const badge = button.querySelector("[data-punkte]");
        button.classList.toggle("char-tab-punkte", anzahl > 0);
        button.setAttribute("aria-label", anzahl > 0 ? `${titel}: ${anzahl} Punkte verfügbar` : titel);
        if (badge) {
          badge.textContent = String(anzahl);
          badge.hidden = anzahl === 0;
        }
      }
    },
    renderStats: function(tab = "stats", event = null) {
      if (event) {
        event.stopPropagation();
        event.preventDefault();
      }
      Game.state.view = "char";
      Game.state.charTab = tab;
      const view = document.getElementById("view-container");
      if (!view) return;
      view.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "pip-window relative";
      wrapper.onclick = (e) => e.stopPropagation();
      const getTabClass = (t) => tab === t ? "bg-[#39ff14] text-black border-b-4 border-green-300 font-bold" : "bg-[#001100] text-green-600 border-b border-green-900 hover:text-green-300";
      const header = document.createElement("div");
      header.className = "flex w-full border-b-2 border-green-800 bg-black shrink-0 mb-3";
      header.innerHTML = `
            <button type="button" onclick="UI.renderStats('stats', event)" class="flex-1 py-2.5 uppercase font-vt323 text-2xl tracking-widest ${getTabClass("stats")}">STATUS</button>
            <button type="button" data-char-tab="special" onclick="UI.renderStats('special', event)" class="char-tab flex-1 py-2.5 uppercase font-vt323 text-2xl tracking-widest ${getTabClass("special")}">S.P.E.C.I.A.L.<span class="char-punkte-badge" data-punkte hidden></span></button>
            <button type="button" data-char-tab="perks" onclick="UI.renderStats('perks', event)" class="char-tab flex-1 py-2.5 uppercase font-vt323 text-2xl tracking-widest ${getTabClass("perks")}">PERKS<span class="char-punkte-badge" data-punkte hidden></span></button>
        `;
      wrapper.appendChild(header);
      const scrollContainer = document.createElement("div");
      scrollContainer.id = "char-scroll-content";
      scrollContainer.className = "flex-1 w-full overflow-y-auto custom-scroll pr-1 min-h-0";
      const content = document.createElement("div");
      content.className = "w-full pb-2";
      if (tab === "stats") UI.renderCharacterVisuals(content);
      else if (tab === "special") UI.renderSpecialStats(content);
      else if (tab === "perks") UI.renderPerksList(content);
      scrollContainer.appendChild(content);
      wrapper.appendChild(scrollContainer);
      const footerBtn = document.createElement("button");
      footerBtn.type = "button";
      footerBtn.className = "action-button w-full mt-3 shrink-0";
      footerBtn.textContent = "ZURÜCK";
      footerBtn.onclick = () => UI.switchView("map");
      wrapper.appendChild(footerBtn);
      view.appendChild(wrapper);
      this.aktualisiereCharPunkte();
      if (tab === "stats") setTimeout(() => UI.drawVaultBoy("char-silhouette-canvas"), 100);
    },
    renderCharacterVisuals: function(container) {
      const p = Game.state;
      const eq3 = p.equip || {};
      const slotBild = (slotName, item) => {
        if (!item) return `<div class="opacity-30">${UI.itemSymbol(null, slotName, "mittel")}</div>`;
        let id7 = item.id;
        if (!id7) {
          const key6 = Object.keys(Game.items).find((k) => Game.items[k].name === item.name);
          id7 = key6 || null;
        }
        const typ = item.props && item.props.type || item.type || slotName;
        return UI.itemSymbol(id7, typ, "mittel");
      };
      const renderSlot = (slotName, item) => {
        const hasItem = !!item;
        const name = hasItem ? item.props?.name || item.name : "LEER";
        return `
                <div class="flex flex-col items-center justify-center p-2 border-2 ${hasItem ? "border-green-500 bg-green-900/20" : "border-green-900/50"} rounded min-h-[80px] z-10 relative cursor-pointer hover:bg-green-900/40 transition-colors" onclick="UI.openEquipMenu('${slotName}')">
                    <div class="text-[8px] uppercase opacity-50 mb-1 pointer-events-none">${slotName}</div>
                    <div class="mb-1 pointer-events-none">${slotBild(slotName, item)}</div>
                    <div class="text-[9px] text-center font-bold truncate w-full pointer-events-none">${name}</div>
                </div>
            `;
      };
      let actionText = '<span class="ml-2 text-xs uppercase border border-green-700 px-1 rounded text-green-500 opacity-50">Details ▶</span>';
      let highlightClass = "";
      if ((p.statPoints || 0) > 0 || (p.perkPoints || 0) > 0) {
        actionText = '<span class="ml-2 text-xs uppercase border border-yellow-500 bg-yellow-900/40 px-1 rounded text-yellow-400 font-bold animate-pulse">LEVEL UP! ▶</span>';
        highlightClass = "border-yellow-500/50 bg-yellow-900/10 shadow-[0_0_15px_rgba(255,255,0,0.1)]";
      }
      container.innerHTML = `
            <div class="flex flex-col items-center gap-4 max-w-md mx-auto">
                <div class="text-center w-full border-b-2 border-green-800 pb-2 cursor-pointer hover:bg-green-900/20 transition-all group rounded p-2 relative z-50 bg-[#001100]/60 ${highlightClass}" onclick="UI.handleHeaderClick(event)">
                    <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase pointer-events-none">VAULT-TEC // BEWOHNERDATEN</div>
                    <div class="text-5xl font-bold text-[#39ff14] glow-text group-hover:text-yellow-400 transition-colors pointer-events-none leading-none mt-1">${p.playerName}</div>
                    <div class="text-sm text-green-600 group-hover:text-green-300 mt-2 pointer-events-none tracking-widest">
                        LVL ${p.lvl} &nbsp;|&nbsp; XP ${p.xp} / ${Game.expToNextLevel(p.lvl)}
                        ${actionText}
                    </div>
                </div>
                <div class="grid grid-cols-3 grid-rows-4 gap-2 w-full relative mt-2 z-10">
                    <div class="col-start-2 row-start-1">${renderSlot("head", eq3.head)}</div>
                    <div class="col-start-1 row-start-2">${renderSlot("weapon", eq3.weapon)}</div>
                    <div class="col-start-2 row-start-2">${renderSlot("body", eq3.body)}</div>
                    <div class="col-start-3 row-start-2">${renderSlot("arms", eq3.arms)}</div>
                    <div class="col-start-2 row-start-3">${renderSlot("legs", eq3.legs)}</div>
                    <div class="col-start-3 row-start-3">${renderSlot("back", eq3.back)}</div>
                    <div class="col-start-2 row-start-4">${renderSlot("feet", eq3.feet)}</div>
                    <div class="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none z-0">
                        <canvas id="char-silhouette-canvas" width="240" height="300"></canvas>
                    </div>
                </div>
                <!-- Datenblock: Beschriftung in Versalien und gedeckt, Wert in
                     Leuchtgruen. Das ist das Pip-Boy-Muster - Vorher standen
                     hier gemischte Groessen ohne System. -->
                <div class="grid grid-cols-2 gap-x-4 gap-y-1 w-full text-base bg-[#001100]/60 p-3 border border-green-800 mt-2 z-10">
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">TP</span><span class="text-[#39ff14] font-bold">${Math.round(p.hp)}/${p.maxHp}</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">DEF</span><span class="text-[#39ff14] font-bold">${typeof Game.getStat === "function" ? Game.getStat("DEF") : 0}</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">KRIT</span><span class="text-[#39ff14] font-bold">${p.critChance || 5}%</span></div>
                    <div class="flex justify-between border-b border-green-900/60 py-0.5"><span class="text-green-700 text-sm tracking-wider">LOAD</span><span class="text-[#39ff14] font-bold">${p.inventory?.length || 0}/${typeof Game.getMaxSlots === "function" ? Game.getMaxSlots() : 20}</span></div>
                </div>
            </div>
        `;
    },
    renderSpecialStats: function(container) {
      const stats = Game.state.stats || { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 };
      const points = Game.state.statPoints || 0;
      const labels = window.GameData.statLabels || { STR: "STÄRKE", PER: "WAHRNEHMUNG", END: "AUSDAUER", INT: "INTELLIGENZ", AGI: "BEWEGLICHKEIT", LUC: "GLÜCK" };
      let html = `<div class="text-center mb-6 border border-green-800 bg-[#001100]/60 py-3">
            <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase mb-1">Verfügbare Punkte</div>
            <div class="text-5xl font-bold leading-none ${points > 0 ? "text-yellow-400" : "text-green-900"}">${points}</div>
        </div><div class="space-y-2">`;
      for (let key6 in labels) {
        const val = stats[key6] || 1;
        const cost = val >= 10 ? 2 : 1;
        const canAfford = points >= cost;
        const isMaxed = val >= 20;
        let btnHtml = "";
        if (!isMaxed && canAfford) {
          btnHtml = `<button onclick="Game.upgradeStat('${key6}', event)" class="w-10 h-10 bg-green-900 text-green-400 border border-green-500 font-bold text-xl rounded hover:bg-green-500 hover:text-black">+</button>`;
        } else if (!isMaxed && !canAfford && points > 0) {
          btnHtml = `<div class="w-10 h-10 flex items-center justify-center border border-red-900 text-red-700 font-bold bg-black opacity-50 cursor-not-allowed" title="Benötigt ${cost} Punkte">+</div>`;
        }
        html += `<div class="flex items-center justify-between bg-[#001100]/60 px-3 py-2 border border-green-800">
                <div class="flex items-baseline gap-2 min-w-0">
                    <span class="text-3xl font-bold text-[#39ff14] leading-none">${key6}</span>
                    <span class="text-sm text-green-700 tracking-widest uppercase truncate">${labels[key6]}</span>
                </div>
                <div class="flex items-center gap-4"><span class="text-3xl font-bold text-[#39ff14] leading-none">${val}</span>${btnHtml}</div>
            </div>`;
      }
      container.innerHTML = html + "</div>";
    },
    renderPerksList: function(container) {
      const perks = window.GameData.perks || [];
      const myPerks = Game.state.perks || {};
      const points = Game.state.perkPoints || 0;
      let html = `<div class="text-center mb-4 border border-green-800 bg-[#020d02] py-3"><div class="text-[10px] tracking-[0.3em] text-green-600 uppercase mb-1">Perk-Punkte</div><div class="text-5xl font-bold leading-none ${points > 0 ? "text-yellow-400" : "text-green-900"}">${points}</div></div><div class="space-y-2">`;
      perks.forEach((p) => {
        const cur = myPerks[p.id] || 0;
        const maxLvl = p.max || 5;
        const canBuy = points > 0 && cur < maxLvl && Game.state.lvl >= (p.minLvl || 1);
        html += `<div class="p-3 border ${cur > 0 ? "border-green-600 bg-[#020d02]" : "border-green-900/50 bg-[#010701]"}">
                <div class="flex justify-between items-start gap-2">
                    <div>
                        <div class="font-bold text-yellow-400 text-lg">${p.icon || ""} ${p.name}</div>
                        <div class="text-xs text-green-500">Rang: ${cur}/${maxLvl}</div>
                    </div>
                    <button type="button" class="action-button px-3 py-1 text-xs font-bold ${canBuy ? "border-yellow-500 text-yellow-400" : "border-green-900 text-green-800"}" style="min-height: 2rem; margin: 0;" ${canBuy ? `onclick="Game.choosePerk('${p.id}')"` : "disabled"}>
                        ${cur >= maxLvl ? "MAX" : "LERNEN"}
                    </button>
                </div>
                <div class="text-xs text-green-300/80 mt-1">${p.desc}</div>
            </div>`;
      });
      container.innerHTML = html + "</div>";
    },
    drawVaultBoy: function(canvasId) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#1aff1a";
      ctx.fillStyle = "#1aff1a";
      ctx.lineWidth = 2.5;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      ctx.beginPath();
      ctx.arc(cx, cy - 60, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 10, cy - 85, 12, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy - 30);
      ctx.lineTo(cx + 18, cy - 30);
      ctx.lineTo(cx + 22, cy + 30);
      ctx.lineTo(cx - 22, cy + 30);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy - 20);
      ctx.lineTo(cx + 50, cy - 40);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy - 20);
      ctx.lineTo(cx - 40, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy + 30);
      ctx.lineTo(cx - 18, cy + 85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 12, cy + 30);
      ctx.lineTo(cx + 18, cy + 85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 10, cy - 65, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 10, cy - 65, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy - 60, 15, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    },
    renderCharacterSelection: function(saves) {
      this.charSelectMode = true;
      this.currentSaves = saves;
      if (this.els.loginScreen) this.els.loginScreen.style.display = "none";
      if (typeof UI !== "undefined" && UI.stoppeAfkSchutz) UI.stoppeAfkSchutz();
      if (this.els.charSelectScreen) this.els.charSelectScreen.style.display = "flex";
      if (this.els.charSlotsList) this.els.charSlotsList.innerHTML = "";
      if (!this.deleteSaveSlot) {
        this.deleteSaveSlot = async function(index) {
          if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
          if (typeof Network !== "undefined" && Network.active && Network.myId) {
            try {
              await Network.deleteSlot(index);
            } catch (e) {
              this.els.loginStatus.textContent = "LÖSCHEN FEHLGESCHLAGEN: " + e.message;
              return;
            }
          } else if (typeof Game.deleteSave === "function") Game.deleteSave(index);
          else {
            localStorage.removeItem("save_" + index);
            localStorage.removeItem("slot_" + index);
            localStorage.removeItem("wasteland_save_" + index);
            localStorage.removeItem("vault_save_" + index);
          }
          window.location.reload();
        };
      }
      for (let i = 0; i < 5; i++) {
        const slot = document.createElement("div");
        slot.className = "char-slot border-2 border-green-800 bg-[#020d02] p-3 relative";
        const save = saves[i];
        if (save) {
          const isDead = save.hp !== void 0 && save.hp <= 0 || save.isGameOver === true;
          if (isDead) {
            slot.className = "char-slot border-2 border-red-800 bg-[#120404] p-3 relative";
            slot.innerHTML = `
                        <div class="flex justify-between items-center w-full gap-2">
                            <div class="flex flex-col z-10 min-w-0">
                                <span class="text-xl text-red-400 font-bold truncate">☠️ ${save.playerName}</span>
                                <span class="text-xs text-red-300/80 font-mono">VERSTORBEN (Level ${save.lvl})</span>
                            </div>
                            <button type="button" onclick="event.stopPropagation(); UI.deleteSaveSlot(${i})" class="action-button border-red-500 text-red-400 font-bold px-3 text-sm shrink-0" style="min-height: 2.2rem;">
                                LÖSCHEN
                            </button>
                        </div>
                    `;
          } else {
            slot.className += " cursor-pointer hover:border-[#39ff14] flex justify-between items-center group gap-2";
            slot.innerHTML = `
                        <div class="flex flex-col z-10 min-w-0">
                            <span class="text-xl text-yellow-400 font-bold truncate">👤 ${save.playerName}</span>
                            <span class="text-xs text-green-400 font-mono">Level ${save.lvl}</span>
                        </div>
                        <button type="button" class="action-button px-3 text-sm font-bold shrink-0" style="min-height: 2.2rem;">START ▶</button>
                    `;
            slot.onclick = () => {
              if (typeof this.selectSlot === "function") this.selectSlot(i);
            };
          }
        } else {
          slot.className += " cursor-pointer hover:border-[#39ff14] flex justify-center items-center group py-4";
          slot.innerHTML = `<div class="text-green-600 font-bold group-hover:text-yellow-400">+ NEUEN CHARAKTER</div>`;
          slot.onclick = () => {
            if (typeof this.selectSlot === "function") this.selectSlot(i);
          };
        }
        if (this.els.charSlotsList) this.els.charSlotsList.appendChild(slot);
      }
      if (typeof this.selectSlot === "function") {
        if (saves[0] && (saves[0].hp !== void 0 && saves[0].hp <= 0 || saves[0].isGameOver)) {
        } else {
          this.selectSlot(0);
        }
      }
    },
    renderSpawnList: function(players) {
      if (!this.els.spawnList) return;
      this.els.spawnList.innerHTML = "";
      for (let pid in players) {
        const p = players[pid];
        const btn = document.createElement("button");
        btn.className = "action-button w-full mb-2 text-left text-xs border-green-800 text-green-400 p-2";
        btn.innerHTML = `SIGNAL: ${p.name}`;
        btn.onclick = () => {
          if (this.els.spawnScreen) this.els.spawnScreen.style.display = "none";
          this.startGame(null, this.selectedSlot, null);
        };
        this.els.spawnList.appendChild(btn);
      }
    },
    renderCombat: function() {
      this.applyVatsStyle();
    },
    // --- ABSOLUTER FIX: VOLLBILD-SKYLINE, KEIN GITTER, LIVE HP ---
    applyVatsStyle: function() {
      const enemy = Game.state ? Game.state.enemy : null;
      if (!enemy) return;
      const nameEl = document.getElementById("enemy-name");
      if (!nameEl) return;
      if (nameEl.dataset.vatsApplied === "true") {
        const hpBar2 = document.getElementById("enemy-hp-bar");
        if (hpBar2) {
          const currentHp = Math.max(0, Math.floor(enemy.hp));
          const pct = Math.max(0, enemy.hp / enemy.maxHp * 100);
          let barColor = pct > 50 ? "#39ff14" : pct > 20 ? "#eab308" : "#ef4444";
          hpBar2.style.width = `${pct}%`;
          hpBar2.style.backgroundColor = barColor;
          hpBar2.style.boxShadow = `0 0 10px ${barColor}`;
          const parent = hpBar2.parentElement;
          if (parent) {
            const num = parent.querySelector(".vats-hp-num");
            if (num) num.innerText = `${currentHp} / ${enemy.maxHp} TP`;
          }
        }
        return;
      }
      nameEl.dataset.vatsApplied = "true";
      let root = nameEl.closest(".fixed") || nameEl.closest(".absolute");
      if (!root) root = nameEl.parentElement.parentElement;
      if (!root) return;
      root.style.backgroundColor = "#020802";
      root.style.backgroundImage = "none";
      root.querySelectorAll(".vats-fx-layer").forEach((e) => e.remove());
      root.querySelectorAll(".bg-black").forEach((el) => {
        el.classList.remove("bg-black");
        el.style.backgroundColor = "transparent";
      });
      const fxBg = document.createElement("div");
      fxBg.className = "vats-fx-layer absolute inset-0 pointer-events-none flex flex-col justify-end overflow-hidden z-[0]";
      fxBg.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="none" class="w-full h-full opacity-40">
                <rect width="1000" height="500" fill="url(#skylineGlow)" />
                <path d="M0,500 L0,300 L50,300 L50,150 L80,150 L80,220 L150,220 L150,100 L200,100 L200,180 L250,180 L250,50 L300,50 L300,190 L380,190 L380,260 L450,260 L450,80 L520,80 L520,230 L600,230 L600,120 L680,120 L680,270 L750,270 L750,160 L850,160 L850,310 L950,310 L950,200 L1000,200 L1000,500 Z" fill="#041204" stroke="#39ff14" stroke-width="2"/>
                <rect x="160" y="150" width="12" height="20" fill="#39ff14" class="animate-pulse" />
                <rect x="260" y="100" width="10" height="15" fill="#39ff14" opacity="0.5" />
                <rect x="470" y="130" width="15" height="25" fill="#eab308" class="animate-pulse" />
                <rect x="700" y="190" width="18" height="12" fill="#39ff14" />
                <defs>
                    <linearGradient id="skylineGlow" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stop-color="transparent"/>
                        <stop offset="100%" stop-color="#0a2a0a" stop-opacity="0.9"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
      root.insertBefore(fxBg, root.firstChild);
      nameEl.innerHTML = `<span class="text-[#39ff14] animate-pulse mr-2">TARGET:</span><span class="text-green-300 font-mono tracking-widest text-shadow-glow">${enemy.name.toUpperCase()}</span>`;
      nameEl.className = "text-xl md:text-3xl font-bold flex items-center justify-center w-full border-b-2 border-green-500 pb-2 pt-2 mb-3 z-[10] relative text-shadow-md";
      const oldHpText = document.getElementById("enemy-hp-text");
      if (oldHpText) oldHpText.style.display = "none";
      const hpBar = document.getElementById("enemy-hp-bar");
      if (hpBar) {
        const currentHp = Math.max(0, Math.floor(enemy.hp));
        const pct = Math.max(0, enemy.hp / enemy.maxHp * 100);
        let barColor = pct > 50 ? "#39ff14" : pct > 20 ? "#eab308" : "#ef4444";
        hpBar.style.width = `${pct}%`;
        hpBar.className = "h-full transition-all duration-500";
        hpBar.style.backgroundColor = barColor;
        hpBar.style.boxShadow = `0 0 10px ${barColor}`;
        const parent = hpBar.parentElement;
        if (parent) {
          parent.className = "w-[90%] mx-auto max-w-sm bg-[#001000]/80 border-2 border-green-600 h-8 relative z-[10] overflow-hidden mb-6 shadow-[0_0_15px_rgba(0,255,0,0.1)]";
          parent.querySelectorAll(".vats-hp-overlay").forEach((e) => e.remove());
          parent.insertAdjacentHTML("beforeend", `
                    <div class="vats-hp-overlay absolute inset-0 flex justify-center items-center pointer-events-none z-30">
                        <span class="vats-hp-num font-bold text-[#39ff14] text-base tracking-widest" style="text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000;">
                            ${currentHp} / ${enemy.maxHp} TP
                        </span>
                    </div>
                    <div class="vats-hp-overlay absolute inset-0 flex justify-between pointer-events-none opacity-50 z-20">
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                        <div class="h-full w-[2px] bg-black ml-[25%]"></div>
                    </div>
                `);
        }
      }
      if (typeof Combat !== "undefined" && Combat.bodyParts) {
        Combat.bodyParts.forEach((part, index) => {
          const btn = document.getElementById(`btn-vats-${index}`);
          if (btn) {
            const chance = typeof Combat.calculateHitChance === "function" ? Combat.calculateHitChance(index) : 0;
            let textColor = chance > 65 ? "text-[#39ff14]" : chance > 35 ? "text-yellow-400" : "text-red-500";
            let barColor = chance > 65 ? "bg-[#39ff14]" : chance > 35 ? "bg-yellow-500" : "bg-red-500";
            let borderColor = chance > 65 ? "border-[#39ff14]" : chance > 35 ? "border-yellow-500" : "border-red-500";
            btn.onclick = (e) => {
              e.preventDefault();
              UI.triggerVatsAttack(index, chance);
            };
            btn.className = `relative w-full max-w-sm mx-auto bg-[#001000]/60 border-2 border-green-900/50 p-3 mb-3 cursor-pointer group hover:bg-[#002000]/80 transition-all z-[10] shadow-[0_0_10px_rgba(0,0,0,0.5)] backdrop-blur-[2px]`;
            btn.innerHTML = `
                        <div class="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${borderColor} opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all -translate-x-1 -translate-y-1"></div>
                        <div class="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 ${borderColor} opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all translate-x-1 -translate-y-1"></div>
                        <div class="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 ${borderColor} opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all -translate-x-1 translate-y-1"></div>
                        <div class="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${borderColor} opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all translate-x-1 translate-y-1"></div>
                        
                        <div class="pointer-events-none w-full h-full flex items-center justify-between px-2 relative z-20">
                            <div class="flex flex-col text-left w-[60%]">
                                <span class="text-2xl md:text-4xl font-bold text-green-600 uppercase tracking-widest group-hover:text-green-300 transition-colors text-shadow-md">${part.name}</span>
                                <div class="w-full h-1 bg-green-900/50 mt-1 border border-green-900/80">
                                    <div class="h-full ${barColor}" style="width: ${chance}%"></div>
                                </div>
                            </div>
                            <div class="font-mono font-bold ${textColor} text-4xl md:text-5xl drop-shadow-[0_0_8px_currentColor] flex items-start">
                                ${chance}<span class="text-xl mt-1 opacity-80">%</span>
                            </div>
                        </div>
                     `;
          }
        });
      }
    },
    triggerVatsAttack: function(index, chance) {
      if (this._isAttacking) return;
      if (typeof Combat !== "undefined" && (Combat.ended || !Combat.enemy || Combat.enemy.hp <= 0 || Combat.turn !== "player")) return;
      this._isAttacking = true;
      const nameEl = document.getElementById("enemy-name");
      const box = nameEl ? nameEl.closest(".bg-black") || nameEl.parentElement : null;
      const btn = document.getElementById(`btn-vats-${index}`);
      const enemyPreHp = Game.state.enemy ? Game.state.enemy.hp : 0;
      const playerPreHp = Game.state.hp;
      if (btn) btn.style.transform = "scale(1.05)";
      if (box) {
        box.style.transform = "translate(2px, 3px) rotate(0.5deg)";
      }
      setTimeout(() => {
        if (box) box.style.transform = "translate(-2px, -1px) rotate(-0.5deg)";
      }, 50);
      setTimeout(() => {
        if (box) box.style.transform = "translate(0px, 0px) rotate(0deg)";
      }, 200);
      setTimeout(() => {
        if (typeof Combat !== "undefined") Combat.playerAttack(index);
        const enemyPostHp = Game.state.enemy ? Game.state.enemy.hp : 0;
        const playerPostHp = Game.state.hp;
        const dmgDealt = enemyPreHp - enemyPostHp;
        const dmgTaken = playerPreHp - playerPostHp;
        if (dmgTaken > 0) {
          this.spawnFloatingText(`-${Math.round(dmgTaken)} HP`, "#ef4444", "bottom-[20%] left-1/2", box);
          const dmgFlash = document.createElement("div");
          dmgFlash.className = "absolute inset-0 z-[4900] bg-red-600/30 pointer-events-none opacity-0 transition-opacity mix-blend-overlay";
          if (box) box.appendChild(dmgFlash);
          requestAnimationFrame(() => dmgFlash.style.opacity = "1");
          setTimeout(() => {
            dmgFlash.style.opacity = "0";
            setTimeout(() => dmgFlash.remove(), 300);
          }, 100);
        }
        if (dmgDealt > 0) {
          this.spawnFloatingText(`-${Math.round(dmgDealt)} HP`, "#39ff14", "top-[20%] right-[10%]", box);
        } else if (Game.state.enemy && dmgDealt === 0) {
          this.spawnFloatingText(`MISSED!`, "#9ca3af", "top-[20%] right-[10%]", box);
        }
        if (btn) btn.style.transform = "scale(1)";
        if (nameEl) nameEl.dataset.vatsApplied = "false";
        this.applyVatsStyle();
        this._isAttacking = false;
      }, 250);
    },
    spawnFloatingText: function(text, color, positionClasses, container) {
      if (!container) container = document.body;
      const floater = document.createElement("div");
      floater.className = `absolute ${positionClasses} z-[6000] font-mono font-bold text-3xl md:text-5xl pointer-events-none drop-shadow-[0_0_5px_#000]`;
      floater.style.color = color;
      floater.style.transform = "translate(-50%, -50%) scale(0.8)";
      floater.style.transition = "all 0.8s ease-out";
      floater.innerText = text;
      container.appendChild(floater);
      const driftX = (Math.random() - 0.5) * 40;
      requestAnimationFrame(() => {
        floater.style.transform = `translate(calc(-50% + ${driftX}px), -80px) scale(1.1)`;
        floater.style.opacity = "0";
      });
      setTimeout(() => floater.remove(), 800);
    }
  });

  // src/ui/ui_render_minigames.js
  Object.assign(UI, {
    getMinigameInfo: function(type) {
      let title = "MINIGAME", text = "";
      if (type === "hacking") {
        title = "TERMINAL HACKING";
        text = "Finde das korrekte Passwort.<br>Likeness = Anzahl korrekter Buchstaben an der richtigen Position.<br><span class='text-yellow-500'>Sperrt das Terminal bei Fehlschlag.</span>";
      } else if (type === "lockpicking") {
        title = "SCHLOSS KNACKEN";
        text = "Bewege die Maus (links/rechts), um den Dietrich zu platzieren.<br>Drücke LEERTASTE oder 'DREHEN', um das Schloss zu testen.<br><span class='text-yellow-500'>Dietrich kann bei zu viel Druck abbrechen!</span>";
      } else if (type === "dice") {
        title = "LEGENDÄRE BEUTE-CHANCE";
        text = "Ein legendäres Monster hat das Würfelspiel freigeschaltet!<br>Würfle eine hohe Augenzahl für starken Loot.<br>Dein Glück (LUC) Attribut gibt einen Bonus auf das Ergebnis.";
      } else if (type === "defusal") {
        title = "BOMBE ENTSCHÄRFEN";
        text = "Reaktionstest: Drücke 'CUT WIRE', genau wenn der weiße Balken über dem grünen Bereich ist.<br>Du musst 3 Kabel trennen.<br><span class='text-red-500 animate-pulse'>WARNUNG: Bei Fehler explodiert die Bombe (Schaden + Strahlung)!</span>";
      } else if (type === "memory") {
        title = "SECURITY OVERRIDE";
        text = "Merk dir die Sequenz! Die Felder leuchten auf. Wiederhole die Reihenfolge danach exakt.<br><span class='text-red-500'>ACHTUNG: Falsche Eingabe löst Abwehrmechanismus aus (Schaden)!</span>";
      }
      return { title, text };
    },
    // Prüft, ob ein Minispiel überhaupt existiert. Aufrufer können damit
    // vorher fragen, statt auf einen stillen Abbruch zu laufen.
    hasMinigame: function(type) {
      return typeof MiniGames !== "undefined" && !!MiniGames[type];
    },
    startMinigame: function(type, ...args) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const walkGeneration = window.CoopWalkActionGuard?.generation();
      const walkCurrent = () => !window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation() === walkGeneration;
      if (!this.hasMinigame(type)) {
        if (typeof console !== "undefined") console.warn(`startMinigame: unbekanntes Minispiel "${type}"`);
        return false;
      }
      const launch = () => {
        if (!walkCurrent()) return;
        MiniGames.active = type;
        if (typeof MiniGames[type].init === "function") {
          try {
            MiniGames[type].init(...args);
          } catch (e) {
            console.error(e);
          }
        }
      };
      if (!Game || !Game.state) {
        launch();
        return;
      }
      if (!Game.state.tutorialsSeen) Game.state.tutorialsSeen = {};
      setTimeout(() => {
        if (!walkCurrent()) return;
        if (!Game.state.tutorialsSeen[type]) {
          this.showMinigameTutorial(type, () => {
            if (!walkCurrent()) return;
            Game.state.tutorialsSeen[type] = true;
            Game.saveGame();
            launch();
          });
        } else {
          launch();
        }
      }, 50);
    },
    showMinigameTutorial: function(type, onConfirm) {
      const info = this.getMinigameInfo(type);
      if (this.els && this.els.dialog) {
        this.els.dialog.style.display = "flex";
        this.els.dialog.innerHTML = `
                <div class="pip-modal-box text-center pointer-events-auto relative z-[3000] mx-4">
                    <h3 class="pip-title text-2xl mb-3 border-b-2 border-green-700 pb-2">${info.title}</h3>
                    <div class="text-green-300 mb-6 font-mono text-sm leading-relaxed min-h-[80px] flex flex-col items-center justify-center gap-2">
                        <p>${info.text}</p>
                    </div>
                    <div class="flex justify-center">
                        <button type="button" id="btn-tutorial-start" class="action-button w-full font-bold">
                            SYSTEM STARTEN
                        </button>
                    </div>
                </div>
            `;
        const btn = document.getElementById("btn-tutorial-start");
        if (btn) {
          btn.onclick = () => {
            this.els.dialog.style.display = "none";
            this.els.dialog.innerHTML = "";
            if (onConfirm) onConfirm();
          };
        }
      } else {
        window.PipDialog.info({ titel: info.title, text: info.text.replace(/<[^>]*>?/gm, "\n"), bestaetigen: "SYSTEM STARTEN" }).then(() => {
          if (onConfirm) onConfirm();
        });
      }
    },
    stopMinigame: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return;
      if (typeof MiniGames !== "undefined" && MiniGames.defusal && MiniGames.defusal.gameLoop) {
        clearInterval(MiniGames.defusal.gameLoop);
      }
      if (typeof MiniGames !== "undefined") MiniGames.active = null;
      const dice = document.getElementById("dice-overlay");
      if (dice) dice.classList.add("hidden");
      if (typeof UI.switchView === "function") {
        UI.switchView("map");
      } else {
        if (Game.state) Game.state.view = "map";
        if (this.els && this.els.view) this.els.view.innerHTML = "";
      }
    },
    renderMinigame: function() {
      if (typeof MiniGames === "undefined" || !MiniGames.active) return;
      if (MiniGames.active === "hacking") UI.renderHacking();
      if (MiniGames.active === "lockpicking") UI.renderLockpicking();
      if (MiniGames.active === "defusal") UI.renderDefusal();
      if (MiniGames.active === "memory") UI.renderMemory();
    },
    // --- HACKING ---
    renderHacking: function() {
      const h = MiniGames.hacking;
      if (!h) return;
      let html = `
            <div class="w-full h-full flex flex-col p-2 font-mono text-green-500 bg-black overflow-hidden relative">
                <div class="flex justify-between border-b border-green-500 mb-2 pb-1">
                    <span class="font-bold">ROBCO TERM-LINK</span>
                    <div class="flex gap-2">
                        <button class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('hacking')">?</button>
                        <span class="animate-pulse">ATTEMPTS: ${"█ ".repeat(h.attempts)}</span>
                    </div>
                </div>
                <div class="flex-grow flex gap-4 overflow-hidden relative">
                    <div id="hack-words" class="flex flex-col flex-wrap h-full content-start gap-x-8 text-sm"></div>
                    <div class="w-1/3 border-l border-green-900 pl-2 text-xs overflow-y-auto flex flex-col-reverse" id="hack-log">
                        ${h.logs.map((l) => `<div>${l}</div>`).join("")}
                    </div>
                </div>
                <button class="absolute bottom-2 right-2 border border-red-500 text-red-500 px-2 text-xs hover:bg-red-900" onclick="MiniGames.hacking.end()">ABORT</button>
            </div>
        `;
      if (this.els.view && !this.els.view.innerHTML.includes("ROBCO")) {
        this.els.view.innerHTML = html;
      } else {
        const log = document.getElementById("hack-log");
        if (log) log.innerHTML = h.logs.map((l) => `<div>${l}</div>`).join("");
        const attempts = document.querySelector(".animate-pulse");
        if (attempts) attempts.textContent = `ATTEMPTS: ${"█ ".repeat(h.attempts)}`;
      }
      const wordContainer = document.getElementById("hack-words");
      if (wordContainer && wordContainer.innerHTML === "") {
        h.words.forEach((word) => {
          const hex = `0x${Math.floor(Math.random() * 65535).toString(16).toUpperCase()}`;
          const btn = document.createElement("div");
          btn.className = "hack-row";
          btn.innerHTML = `<span class="hack-hex">${hex}</span> ${word}`;
          btn.onclick = () => MiniGames.hacking.checkWord(word);
          wordContainer.appendChild(btn);
        });
      }
    },
    // --- LOCKPICKING ---
    renderLockpicking: function(init = false) {
      if (init && this.els.view) {
        this.els.view.innerHTML = `
                <div id="lockpicking-root" class="w-full h-full flex flex-col items-center justify-center bg-black relative select-none">
                    <div class="absolute top-2 left-2 text-xs text-gray-500">LEVEL: ${MiniGames.lockpicking.difficulty.toUpperCase()}</div>
                    <button class="absolute top-2 right-2 border border-green-500 text-green-500 px-2 font-bold hover:bg-green-900 z-50" onclick="UI.showMiniGameHelp('lockpicking')">?</button>
                    
                    <div class="lock-container" id="lock-zone">
                        <div class="lock-inner" id="lock-rotator">
                             <div class="lock-center"></div>
                        </div>
                        <div class="bobby-pin" id="bobby-pin"></div>
                        <div class="screwdriver"></div>
                    </div>

                    <div class="mt-8 text-center text-sm text-green-300 font-mono">
                        <p class="mb-1">MAUS: Dietrich bewegen</p>
                        <p>LEERTASTE / KNOPF: Drehen</p>
                    </div>
                    
                    <button id="btn-turn-lock" class="mt-4 border-2 border-yellow-400 bg-yellow-900/30 text-yellow-400 w-48 h-16 text-xl font-bold tracking-widest active:bg-yellow-400 active:text-black md:hidden">
                        DREHEN
                    </button>
                    
                    <button class="absolute bottom-4 right-4 border border-red-500 text-red-500 px-3 py-1 hover:bg-red-900" onclick="MiniGames.lockpicking.end()">ABBRECHEN</button>
                </div>
            `;
        const root = document.getElementById("lockpicking-root");
        const btn = document.getElementById("btn-turn-lock");
        const tryRotate = (e) => {
          if (e && e.preventDefault) e.preventDefault();
          MiniGames.lockpicking.rotateLock();
        };
        const stopRotate = (e) => {
          if (e && e.preventDefault) e.preventDefault();
          MiniGames.lockpicking.releaseLock();
        };
        if (btn) {
          btn.addEventListener("touchstart", tryRotate);
          btn.addEventListener("touchend", stopRotate);
          btn.addEventListener("mousedown", tryRotate);
          btn.addEventListener("mouseup", stopRotate);
        }
        document.onkeydown = (e) => {
          if (e.code === "Space") MiniGames.lockpicking.rotateLock();
        };
        document.onkeyup = (e) => {
          if (e.code === "Space") MiniGames.lockpicking.releaseLock();
        };
        const updatePinPosition = (clientX) => {
          if (MiniGames.active !== "lockpicking") return;
          const screenWidth = window.innerWidth;
          const percentage = Math.max(0, Math.min(1, clientX / screenWidth));
          const angle = percentage * 180 - 90;
          MiniGames.lockpicking.currentAngle = angle;
          const pin2 = document.getElementById("bobby-pin");
          if (pin2) pin2.style.transform = `rotate(${angle}deg)`;
        };
        if (root) {
          root.addEventListener("mousemove", (e) => updatePinPosition(e.clientX));
          root.addEventListener("touchmove", (e) => {
            if (e.touches[0]) updatePinPosition(e.touches[0].clientX);
          });
        }
      }
      const pin = document.getElementById("bobby-pin");
      const lock = document.getElementById("lock-rotator");
      if (pin && !init) pin.style.transform = `rotate(${MiniGames.lockpicking.currentAngle}deg)`;
      if (lock) lock.style.transform = `rotate(${MiniGames.lockpicking.lockAngle}deg)`;
    },
    // --- DICE ---
    renderDice: function(game, finalResult = null) {
      let container = document.getElementById("dice-overlay");
      if (!container) {
        container = document.createElement("div");
        container.id = "dice-overlay";
        container.className = "hidden fixed inset-0 z-[2000] pointer-events-auto";
        document.body.appendChild(container);
      }
      container.classList.remove("hidden");
      const luck = Game.getStat("LUC") || 1;
      const bonus = Math.floor(luck / 2);
      let resultHtml = "";
      if (finalResult !== null) {
        resultHtml = `<div class="mt-4 text-3xl font-bold text-green-400 animate-pulse border-2 border-green-500 bg-black/80 p-2">ERGEBNIS: ${finalResult}</div>`;
      }
      container.innerHTML = `
            <div class="fixed inset-0 z-[2000] bg-black/90 flex flex-col items-center justify-center p-6">
                <div class="border-4 border-yellow-500 p-8 bg-[#1a1100] shadow-[0_0_50px_#ffd700] text-center w-full max-w-md relative">
                    <h2 class="text-4xl font-bold text-yellow-400 mb-6 font-vt323 tracking-widest animate-pulse">WASTELAND GAMBLE</h2>
                    <div class="flex justify-center gap-4 mb-8">
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d1}
                        </div>
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d2}
                        </div>
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d3 || 1}
                        </div>
                    </div>
                    <div class="text-yellow-200 font-mono text-sm mb-6 bg-black/40 p-2 rounded">
                        Glück (LUC): <span class="text-[#39ff14] font-bold">${luck}</span> 
                        <span class="text-gray-400">|</span> Bonus: <span class="text-[#39ff14] font-bold">+${bonus}</span>
                    </div>
                    ${!game.rolling && finalResult === null ? `<button onclick="MiniGames.dice.roll()" class="w-full py-4 text-2xl font-bold bg-yellow-600 text-black hover:bg-yellow-400 transition-all border-2 border-yellow-400 uppercase tracking-widest shadow-lg cursor-pointer">🎲 WÜRFELN</button>` : `<div class="text-yellow-500 text-xl font-bold h-16 flex items-center justify-center">${finalResult !== null ? "Loot wird berechnet..." : "ROLLING..."}</div>`}
                    ${resultHtml}
                </div>
            </div>
        `;
    },
    // --- DEFUSAL ---
    renderDefusal: function() {
      const game = MiniGames.defusal;
      if (!document.getElementById("defusal-game-root") && this.els.view) {
        this.els.view.innerHTML = `
                <div id="defusal-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-4 select-none relative font-mono text-green-500">
                    <div class="border-2 border-green-500 bg-[#001100] p-6 w-full max-w-lg shadow-[0_0_20px_#0f0] relative">
                        <div class="flex justify-between items-center border-b border-green-700 pb-2 mb-4">
                            <h2 class="text-2xl font-bold tracking-widest animate-pulse text-red-500">BOMB DEFUSAL</h2>
                            <button class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('defusal')">?</button>
                        </div>

                        <div id="defusal-lights" class="flex justify-center gap-4 mb-6"></div>

                        <div class="w-full h-12 border-2 border-green-500 relative bg-black overflow-hidden mb-6">
                            <div id="defusal-zone" class="absolute top-0 bottom-0 bg-green-500/30 border-x border-green-500"></div>
                            <div id="defusal-cursor" class="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_white]"></div>
                        </div>

                        <button onmousedown="MiniGames.defusal.cutWire()" ontouchstart="event.preventDefault(); MiniGames.defusal.cutWire()"
                            class="w-full py-4 text-xl font-bold bg-red-900/30 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-all uppercase tracking-widest active:scale-95">
                            ✂️ CUT WIRE
                        </button>
                    </div>
                    
                    <div class="absolute bottom-4 text-xs text-gray-500 text-center">
                        PER erhöht Breite • AGI senkt Tempo
                    </div>
                </div>
            `;
      }
      const cursor = document.getElementById("defusal-cursor");
      if (cursor) cursor.style.left = game.cursor + "%";
      const zone = document.getElementById("defusal-zone");
      if (zone) {
        zone.style.left = game.zoneStart + "%";
        zone.style.width = game.zoneWidth + "%";
      }
      const lightsContainer = document.getElementById("defusal-lights");
      if (lightsContainer) {
        const lightsHtml = [1, 2, 3].map((i) => {
          let color = "bg-gray-800";
          if (i < game.round) color = "bg-green-500 shadow-[0_0_10px_#0f0]";
          if (i === game.round) color = "bg-red-500 animate-ping";
          return `<div class="w-4 h-4 rounded-full ${color} border border-green-900"></div>`;
        }).join("");
        if (lightsContainer.innerHTML !== lightsHtml) {
          lightsContainer.innerHTML = lightsHtml;
        }
      }
    },
    // --- MEMORY UI ---
    renderMemory: function() {
      const game = MiniGames.memory;
      if (!document.getElementById("memory-game-root") && this.els.view) {
        this.els.view.innerHTML = `
                <div id="memory-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-4 select-none relative font-mono text-green-500">
                    <div class="border-2 border-green-500 bg-[#001100] p-6 shadow-[0_0_25px_#0f0] flex flex-col items-center gap-4">
                        <div class="flex justify-between w-full border-b border-green-700 pb-2">
                            <h2 class="text-xl font-bold tracking-widest animate-pulse">SECURITY OVERRIDE</h2>
                            <button class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('memory')">?</button>
                        </div>
                        
                        <div class="grid grid-cols-3 gap-3 bg-black border border-green-900 p-3">
                            ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `
                                <button id="mem-btn-${i}" onclick="MiniGames.memory.input(${i})" 
                                    class="w-16 h-16 border-2 border-green-800 bg-black hover:border-green-400 active:bg-green-900 transition-all shadow-inner relative">
                                    <div class="absolute inset-2 bg-green-500 opacity-0 transition-opacity duration-100" id="mem-light-${i}"></div>
                                </button>
                            `).join("")}
                        </div>

                        <div class="text-center text-xs h-4">
                            ${game.showing ? '<span class="text-red-400 animate-pulse">DATEN EMPFANG...</span>' : '<span class="text-green-400">BEREIT FÜR EINGABE</span>'}
                        </div>
                    </div>
                </div>
            `;
      }
      for (let i = 0; i < 9; i++) {
        const light = document.getElementById(`mem-light-${i}`);
        if (light) {
          if (game.activeCell === i) {
            light.style.opacity = "1";
            light.classList.add("shadow-[0_0_15px_#0f0]");
          } else {
            light.style.opacity = "0";
            light.classList.remove("shadow-[0_0_15px_#0f0]");
          }
        }
      }
    },
    showMiniGameHelp: function(type) {
      const info = this.getMinigameInfo(type);
      if (typeof this.showInfoDialog === "function") {
        this.showInfoDialog(info.title, info.text);
      } else {
        window.PipDialog.info({ titel: info.title, text: info.text.replace(/<[^>]*>?/gm, "") });
      }
    }
  });

  // src/ui/ui_render_overlays.js
  if (!window.ghostTownObserverInit) {
    window.ghostTownObserverInit = true;
    setInterval(() => {
      if (typeof Game !== "undefined" && Game.state && Game.state.view === "map" && !Game.state.inDialog) {
        let isGhost = false;
        if (Game.state.zone && (Game.state.zone.toLowerCase().includes("ghost") || Game.state.zone.toLowerCase().includes("geister"))) {
          isGhost = true;
        }
        try {
          const t = Game.state.currentMap[Game.state.player.y][Game.state.player.x];
          if (t === "G") isGhost = true;
        } catch (e) {
        }
        if (isGhost) {
          if (!UI._ghostTownActive) UI.startGhostTownEffects();
        } else {
          if (UI._ghostTownActive) UI.stopGhostTownEffects();
        }
      } else {
        if (UI._ghostTownActive) UI.stopGhostTownEffects();
      }
    }, 1e3);
  }
  Object.assign(UI, {
    restoreOverlay: function() {
      let overlay = document.getElementById("ui-dialog-overlay");
      const ziel = document.getElementById("main-content") || document.body;
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "ui-dialog-overlay";
        overlay.className = "unter-header-fenster bg-black/80 backdrop-blur-sm pointer-events-auto";
        overlay.style.display = "none";
        ziel.appendChild(overlay);
        this.els.dialog = overlay;
      } else if (overlay.parentElement !== ziel) {
        ziel.appendChild(overlay);
        this.els.dialog = overlay;
      }
      overlay.onclick = (e) => {
        if (e.target === overlay) {
          e.preventDefault();
          e.stopPropagation();
          UI.leaveDialog();
        }
      };
      this.ensureJoystick();
      return overlay;
    },
    ensureJoystick: function() {
      if (!document.getElementById("joystick-base")) {
        document.body.insertAdjacentHTML("beforeend", `
                <div id="joystick-base" style="position: absolute; width: 100px; height: 100px; border-radius: 50%; border: 2px solid rgba(57, 255, 20, 0.5); background: rgba(0, 0, 0, 0.2); display: none; pointer-events: none; z-index: 9999;"></div>
                <div id="joystick-stick" style="position: absolute; width: 50px; height: 50px; border-radius: 50%; background: rgba(57, 255, 20, 0.8); display: none; pointer-events: none; z-index: 10000; box-shadow: 0 0 10px #39ff14;"></div>
            `);
      }
      this.els.joyBase = document.getElementById("joystick-base");
      this.els.joyStick = document.getElementById("joystick-stick");
    },
    leaveDialog: function() {
      if (typeof this._cancelVaultCinematic === "function") this._cancelVaultCinematic();
      if (Game.state) Game.state.inDialog = false;
      if (this._activeEscHandler) {
        document.removeEventListener("keydown", this._activeEscHandler);
        this._activeEscHandler = null;
      }
      const overlay = this.els.dialog || document.getElementById("ui-dialog-overlay");
      if (overlay) {
        overlay.style.display = "none";
        overlay.innerHTML = "";
      }
      if (typeof this.update === "function") this.update();
      if (document.getElementById("inventory-list")) {
        if (typeof UI.renderInventory === "function") UI.renderInventory();
      }
      if (typeof UI !== "undefined" && UI.tutorialNachWarnung) UI.tutorialNachWarnung();
    },
    _trapEscKey: function() {
      if (this._activeEscHandler) document.removeEventListener("keydown", this._activeEscHandler);
      this._activeEscHandler = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          UI.leaveDialog();
        }
      };
      document.addEventListener("keydown", this._activeEscHandler);
    },
    updateQuestTracker: function() {
      const el = document.getElementById("hud-mission-tracker");
      if (!el) return;
      if (!Game || !Game.state || !Game.state.trackedQuestId || Game.state.view !== "map" || Game.state.inDialog) {
        el.classList.add("hidden");
        el.textContent = "";
        return;
      }
      const qId = Game.state.trackedQuestId;
      let qData = null;
      if (Array.isArray(Game.state.activeQuests)) qData = Game.state.activeQuests.find((q) => q.id === qId);
      else if (Game.state.activeQuests) qData = Game.state.activeQuests[qId];
      let def = null;
      if (Game.questDefs) {
        if (Array.isArray(Game.questDefs)) def = Game.questDefs.find((d) => d.id === qId);
        else def = Game.questDefs[qId];
      }
      if (!qData && !def) {
        el.classList.add("hidden");
        el.textContent = "";
        return;
      }
      const title = def ? def.title : "Unbekannt";
      let prog = "";
      if (def && def.type === "collect_multi") {
        let td = 0;
        const tr = def.reqItems ? Object.keys(def.reqItems).length : 1;
        if (def.reqItems) {
          Object.entries(def.reqItems).forEach(([id7, amt]) => {
            const inInv = (Game.state.inventory || []).filter((i) => i.id === id7).reduce((s, i) => s + i.count, 0);
            if (inInv >= amt) td++;
          });
        }
        prog = `[${td}/${tr}]`;
      } else {
        prog = `[${qData ? qData.progress || 0 : 0}/${qData ? qData.max || 1 : 1}]`;
      }
      el.textContent = `📌 MISSION: ${title.toUpperCase()} ${prog}`;
      el.classList.remove("hidden");
    },
    showConfirm: function(title, htmlContent, onConfirm) {
      if (Game.state) Game.state.inDialog = true;
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      const box = document.createElement("div");
      box.className = "pip-modal-box relative animate-float-in pointer-events-auto mx-4";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <h2 class="pip-title text-2xl mb-3 border-b-2 border-green-700 pb-2">${title}</h2>
            <div class="text-green-300 mb-5 font-mono text-sm leading-relaxed">${htmlContent}</div>
            <div class="flex gap-3">
                <button type="button" id="btn-confirm-yes" class="action-button flex-1 border-[#39ff14] text-[#39ff14] font-bold">BESTÄTIGEN</button>
                <button type="button" id="btn-confirm-no" class="action-button flex-1 border-red-500 text-red-400 font-bold">ABBRUCH</button>
            </div>
        `;
      overlay.appendChild(box);
      document.getElementById("btn-confirm-yes").onclick = () => {
        UI.leaveDialog();
        if (onConfirm) onConfirm();
      };
      document.getElementById("btn-confirm-no").onclick = () => {
        UI.leaveDialog();
      };
    },
    showInfoDialog: function(title, htmlContent) {
      if (Game.state) Game.state.inDialog = true;
      const infoOverlay = document.createElement("div");
      infoOverlay.className = "absolute inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 animate-fadeIn pointer-events-auto";
      const box = document.createElement("div");
      box.className = "pip-modal-box relative animate-float-in pointer-events-auto mx-4";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <h2 class="pip-title text-2xl mb-3 border-b-2 border-green-700 pb-2">${title}</h2>
            <div class="text-green-300 mb-5 font-mono text-sm max-h-[60vh] overflow-y-auto custom-scroll">${htmlContent}</div>
        `;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-button w-full";
      btn.textContent = "VERSTANDEN";
      const closeLayer2 = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        infoOverlay.remove();
        const baseOverlay = document.getElementById("ui-dialog-overlay");
        const isBaseOpen = baseOverlay && baseOverlay.style.display !== "none";
        if (!isBaseOpen) {
          if (Game.state) Game.state.inDialog = false;
        }
      };
      btn.onclick = closeLayer2;
      infoOverlay.onclick = (e) => {
        if (e.target === infoOverlay) closeLayer2(e);
      };
      box.appendChild(btn);
      infoOverlay.appendChild(box);
      (document.getElementById("main-content") || document.body).appendChild(infoOverlay);
    },
    showItemConfirm: function(invIndex) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      if (!Game.state.inventory || !Game.state.inventory[invIndex]) return;
      const invItem = Game.state.inventory[invIndex];
      const item = Game.items[invItem.id];
      if (!item) return;
      if (Game.state) Game.state.inDialog = true;
      const box = document.createElement("div");
      box.className = "bg-black border-2 border-green-500 p-4 shadow-[0_0_15px_green] max-w-sm text-center mb-4 w-full pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      const isStimpack = invItem.id && invItem.id.toLowerCase().includes("stimpack") || item.name && item.name.toLowerCase().includes("stimpack");
      if (isStimpack) {
        box.innerHTML = `
                <div class="flex justify-center mb-3">${UI.itemSymbol(invItem.id, item.type, "voll")}</div>
                <h2 class="text-2xl font-bold text-green-400 mb-2 border-b border-green-500 pb-2 tracking-wider">${item.name}</h2>
                <div class="text-sm mb-4 bg-green-900/20 p-2 border border-green-900">
                    <div class="flex justify-between"><span class="text-green-300">TP AKTUELL:</span> <span class="text-[#39ff14] font-bold">${Math.floor(Game.state.hp)} / ${Game.state.maxHp}</span></div>
                    <div class="flex justify-between"><span class="text-green-300">VERFÜGBAR:</span> <span class="text-yellow-400 font-bold">${invItem.count} STÜCK</span></div>
                </div>

                <div class="flex flex-col gap-3 w-full">
                    <button id="btn-use-one" class="action-button border-green-500 text-green-400 py-3 font-bold flex justify-between px-4">
                        <span>1x BENUTZEN</span>
                        <span class="text-sm text-green-300">+${item.val} HP</span>
                    </button>
                    <button id="btn-use-max" class="action-button border-yellow-500 text-yellow-400 py-3 font-bold flex justify-between px-4">
                        <span>AUTO-HEAL (MAX)</span>
                        <span class="text-sm text-yellow-300">BIS VOLL</span>
                    </button>
                    <button id="btn-cancel" class="action-button border-green-800 text-green-600 py-2 font-bold mt-2">
                        ABBRUCH
                    </button>
                </div>
            `;
        overlay.appendChild(box);
        document.getElementById("btn-use-one").onclick = () => {
          Game.useItem(invIndex, 1);
          setTimeout(() => UI.leaveDialog(), 50);
        };
        document.getElementById("btn-use-max").onclick = () => {
          Game.useItem(invIndex, "max");
          setTimeout(() => UI.leaveDialog(), 50);
        };
        document.getElementById("btn-cancel").onclick = () => {
          UI.leaveDialog();
        };
        return;
      }
      let statsText = "";
      let displayName = item.name;
      if (invItem.props) {
        displayName = invItem.props.name;
        if (invItem.props.dmgMult) statsText = `Schaden: ${Math.floor(item.baseDmg * invItem.props.dmgMult)} (Mod)`;
      } else {
        if (item.raw) statsText = `Roh essbar: +${item.raw.heal} HP, +${item.raw.rad} RAD`;
        else if (item.type === "consumable") statsText = `Effekt: ${item.effect} (${item.val})`;
        else if (item.type === "weapon") statsText = `Schaden: ${item.baseDmg}`;
        else if (item.type === "body") statsText = `Rüstung: +${item.bonus ? item.bonus.END : 0} END`;
        else if (item.type === "junk" || item.type === "component") statsText = "Material / Schrott";
        else statsText = item.desc || "Item";
      }
      const isUsable = !!item.raw || !["junk", "component", "misc", "rare", "ammo"].includes(item.type);
      box.innerHTML = `
            <div class="flex justify-center mb-3">${UI.itemSymbol(invItem.id, item.type, "voll")}</div>
            <h2 class="text-2xl font-bold text-green-400 mb-2 tracking-wider">${displayName}</h2>
            <div class="text-sm text-green-200 mb-4 border-t border-b border-green-900 py-2 uppercase">
                TYP: ${item.type.toUpperCase()}<br>WERT: ${item.cost} KK<br><span class="text-yellow-400">${statsText}</span>
            </div>
            <p class="text-green-300 mb-4 text-sm leading-snug">${isUsable ? "GEGENSTAND BENUTZEN ODER WEGWERFEN?" : "NUR ZUM VERKAUFEN ODER CRAFTEN GEEIGNET."}</p>
        `;
      const btnContainer = document.createElement("div");
      btnContainer.className = "flex flex-col gap-2 w-full mt-2";
      if (isUsable) {
        const btnYes = document.createElement("button");
        btnYes.className = "action-button border-green-500 text-green-400 px-4 py-3 font-bold w-full text-xl";
        btnYes.textContent = "BENUTZEN / AUSRÜSTEN";
        btnYes.onclick = () => {
          Game.useItem(invIndex);
          setTimeout(() => UI.leaveDialog(), 50);
        };
        btnContainer.appendChild(btnYes);
      }
      const row = document.createElement("div");
      row.className = "flex gap-2 w-full";
      const btnTrash = document.createElement("button");
      btnTrash.className = "action-button border-red-500 text-red-400 px-4 py-2 font-bold flex-1 text-base";
      btnTrash.textContent = invItem.count > 1 ? `STAPEL WEGWERFEN (${invItem.count}x)` : "WEGWERFEN";
      btnTrash.onclick = () => {
        Game.destroyItem(invIndex);
        setTimeout(() => UI.leaveDialog(), 50);
      };
      const btnNo = document.createElement("button");
      btnNo.className = "action-button border-green-800 text-green-600 px-4 py-2 font-bold flex-1 text-base";
      btnNo.textContent = "ABBRUCH";
      btnNo.onclick = () => {
        UI.leaveDialog();
      };
      row.appendChild(btnTrash);
      row.appendChild(btnNo);
      btnContainer.appendChild(row);
      box.appendChild(btnContainer);
      overlay.appendChild(box);
    },
    showEquippedDialog: function(slot) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      if (Game.state) Game.state.inDialog = true;
      const item = Game.state.equip[slot];
      const name = item.props ? item.props.name : item.name;
      const def = item.props && item.props.type ? item.props : Game.items && Game.items[item.id] || {};
      let bildId = item.id || null;
      if (!bildId && Game.items) {
        bildId = Object.keys(Game.items).find((k) => Game.items[k].name === item.name) || null;
      }
      const box = document.createElement("div");
      box.className = "bg-black border-2 border-yellow-500 p-4 shadow-[0_0_15px_#aa0] max-w-sm text-center mb-4 w-full pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <div class="text-xs text-yellow-600 font-bold tracking-widest mb-1">SLOT: ${slot.toUpperCase()}</div>
            <div class="flex justify-center mb-3">${UI.itemSymbol(bildId, def.type || item.type, "voll")}</div>
            <h2 class="text-2xl font-bold text-yellow-400 mb-4 border-b border-yellow-500 pb-2 tracking-wider">${name}</h2>
            <div class="flex flex-col gap-2 w-full">
                <button id="btn-unequip" class="action-button w-full border-yellow-500 text-yellow-400 py-3 font-bold text-lg">
                    ABLEGEN (INS INVENTAR)
                </button>
                <button id="btn-cancel-eq" class="action-button border-green-800 text-green-600 py-2 font-bold mt-2">
                    ABBRUCH
                </button>
            </div>
        `;
      overlay.appendChild(box);
      document.getElementById("btn-unequip").onclick = () => {
        Game.unequipItem(slot);
        setTimeout(() => UI.leaveDialog(), 50);
      };
      document.getElementById("btn-cancel-eq").onclick = () => {
        UI.leaveDialog();
      };
    },
    showQuestComplete: function(questDef) {
      if (!questDef) return;
      if (typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("questBanners")) return;
      const qid = questDef.id || questDef.title || "";
      const now = Date.now();
      if (!this._shownQuestBanners) this._shownQuestBanners = /* @__PURE__ */ new Map();
      const lastShown = this._shownQuestBanners.get(qid);
      if (lastShown && now - lastShown < 4e3) return;
      let container = document.getElementById("hud-quest-overlay");
      if (!container) {
        const view = document.getElementById("game-screen");
        if (!view) return;
        container = document.createElement("div");
        container.id = "hud-quest-overlay";
        container.className = "fixed top-24 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-[100] w-full max-w-sm";
        view.appendChild(container);
      }
      if (qid && container.querySelector(`[data-quest-complete="${qid}"]`)) return;
      if (qid) this._shownQuestBanners.set(qid, now);
      if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("quest");
      const msg = document.createElement("div");
      if (qid) msg.setAttribute("data-quest-complete", qid);
      msg.className = "w-full bg-black/95 border-2 border-yellow-400 p-4 shadow-[0_0_30px_rgba(255,215,0,0.6)] mb-4 text-center transform transition-all duration-700 scale-0 opacity-0";
      let rewardItems = "";
      if (questDef.reward?.items) {
        rewardItems = questDef.reward.items.map((it) => `<div>📦 ${it.c || 1}x ${Game.items[it.id]?.name || it.id}</div>`).join("");
      }
      msg.innerHTML = `
            <div class="text-yellow-500 font-bold tracking-[0.2em] text-[10px] mb-1 animate-pulse">QUEST ERFÜLLT</div>
            <div class="text-2xl font-bold text-[#39ff14] mb-3 uppercase tracking-tighter shadow-black text-shadow-lg">${questDef.title}</div>
            <div class="flex flex-col gap-1 py-2 border-t border-yellow-900/50 bg-yellow-900/10 font-mono text-xs">
                ${questDef.reward?.xp ? `<div class="text-cyan-400">⚡ +${questDef.reward.xp} XP</div>` : ""}
                ${questDef.reward?.caps ? `<div class="text-yellow-400">💰 +${questDef.reward.caps} KK</div>` : ""}
                ${rewardItems}
            </div>
            <div class="absolute -inset-1 bg-yellow-400/5 animate-ping rounded-lg pointer-events-none"></div>
        `;
      container.appendChild(msg);
      requestAnimationFrame(() => {
        msg.classList.remove("scale-0", "opacity-0");
        msg.classList.add("scale-100", "opacity-100");
      });
      setTimeout(() => {
        msg.classList.add("translate-y-[-20px]", "opacity-0", "scale-90");
        setTimeout(() => msg.remove(), 700);
      }, 4500);
    },
    showMapLegend: function() {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      const box = document.createElement("div");
      box.className = "bg-black border-4 border-green-500 p-6 shadow-[0_0_30px_green] max-w-sm w-full relative pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      const item = (icon, text, color) => `
            <div class="flex items-center gap-4 mb-3 border-b border-green-900/30 pb-1 last:border-0">
                <span class="text-2xl w-10 text-center filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]" style="color: ${color}">${icon}</span>
                <span class="text-green-300 font-mono text-sm tracking-wide uppercase">${text}</span>
            </div>`;
      box.innerHTML = `
            <h2 class="text-2xl font-bold text-green-500 mb-6 border-b-2 border-green-500 pb-2 tracking-widest text-center">KARTEN LEGENDE</h2>
            <div class="flex flex-col space-y-1">
                ${item("🟢", "DEINE POSITION", "#39ff14")}
                ${item("⚙️", "VAULT 101 (SICHER)", "#ffff00")}
                ${item("🏙️", "RUSTY SPRINGS (STADT)", "#00ffff")}
                ${item("👻", "GHOST TOWN (VERLASSEN)", "#cccccc")}
                ${item("🏰", "MILITÄRBASIS (LVL 10+)", "#ff5555")}
                ${item("☠️", "RAIDER FESTUNG (LVL 5+)", "#ffaa00")}
                ${item("📡", "FUNKTURM (THE PITT)", "#55ff55")}
            </div>
            <button class="action-button w-full mt-6 border-green-500 text-green-500 font-bold hover:bg-green-900" onclick="UI.leaveDialog()">SCHLIESSEN</button>
        `;
      overlay.appendChild(box);
    },
    showHighscoreBoard: async function() {
      if (typeof this.schliesseMenueUndUnterfenster === "function") {
        this.schliesseMenueUndUnterfenster("ui-dialog-overlay");
      }
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      if (Game.state) Game.state.inDialog = true;
      this._trapEscKey();
      overlay.innerHTML = `
            <div class="pip-modal-box flex flex-col items-center justify-center pointer-events-auto mx-4" onclick="event.stopPropagation()">
                <div class="text-[#39ff14] animate-pulse text-2xl mb-6">EMPFANGE DATEN...</div>
                <button type="button" class="action-button border-red-500 text-red-400 w-full" onclick="UI.leaveDialog()">ABBRECHEN</button>
            </div>`;
      try {
        const scores = await Network.getHighscores();
        if (!scores) throw new Error("Keine Daten empfangen.");
        scores.sort((a, b) => b.lvl - a.lvl || b.xp - a.xp);
        const box = document.createElement("div");
        box.className = "pip-modal-box max-w-2xl h-full max-h-full flex flex-col relative pointer-events-auto p-4";
        box.onclick = (e) => e.stopPropagation();
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "action-button w-full mt-3 shrink-0";
        closeBtn.textContent = "SCHLIESSEN (ESC)";
        closeBtn.onclick = function() {
          UI.leaveDialog();
        };
        box.innerHTML = `
                <div class="pip-header">
                    <h2 class="pip-title">VAULT LEGENDS</h2>
                </div>
                <div class="flex justify-between mb-2 text-xs text-green-400 uppercase font-bold px-2 shrink-0">
                    <span class="w-8">#</span>
                    <span class="w-1/3 cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList(this.dataset.scores, 'name')">NAME</span>
                    <span class="w-16 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList(this.dataset.scores, 'lvl')">LVL</span>
                    <span class="w-16 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList(this.dataset.scores, 'kills')">KILLS</span>
                    <span class="w-24 text-right cursor-pointer hover:text-yellow-400" onclick="UI.renderHighscoreList(this.dataset.scores, 'xp')">EXP</span>
                </div>
                <div id="highscore-list" class="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-0 border-b border-green-900/50 mb-2"></div>
            `;
        box.appendChild(closeBtn);
        const listContainer = box.querySelector("#highscore-list");
        if (listContainer) listContainer.dataset.rawScores = JSON.stringify(scores);
        this.renderHighscoreList = (sortBy) => {
          const container = document.getElementById("highscore-list");
          if (!container) return;
          let data = JSON.parse(container.dataset.rawScores);
          if (sortBy === "name") data.sort((a, b) => a.name.localeCompare(b.name));
          else if (sortBy === "lvl") data.sort((a, b) => b.lvl - a.lvl || b.xp - a.xp);
          else if (sortBy === "kills") data.sort((a, b) => b.kills - a.kills || b.lvl - a.lvl);
          else if (sortBy === "xp") data.sort((a, b) => b.xp - a.xp);
          container.innerHTML = "";
          data.forEach((entry, idx) => {
            const isDead = entry.status === "dead";
            const isTop3 = idx < 3;
            let rowClass = "flex justify-between items-center py-2 border-b border-green-900/30 text-lg ";
            if (isTop3) rowClass += "text-yellow-400 font-bold bg-yellow-900/10 ";
            else if (isDead) rowClass += "text-gray-500 italic ";
            else rowClass += "text-green-400 ";
            const icon = isDead ? "❌" : isTop3 ? "🏆" : "";
            const nameDisplay = `${icon} ${entry.name}`;
            const row = document.createElement("div");
            row.className = rowClass;
            row.innerHTML = `
                        <span class="w-8 opacity-50">${idx + 1}</span>
                        <span class="w-1/3 truncate">${nameDisplay}</span>
                        <span class="w-16 text-right">${entry.lvl}</span>
                        <span class="w-16 text-right">${entry.kills}</span>
                        <span class="w-24 text-right font-mono text-sm opacity-80">${entry.xp}</span>
                    `;
            container.appendChild(row);
          });
        };
        overlay.innerHTML = "";
        overlay.appendChild(box);
        this.renderHighscoreList("lvl");
      } catch (e) {
        let msg = e.message;
        if (msg && msg.toLowerCase().includes("permission_denied")) {
          msg = "ZUGRIFF VERWEIGERT: FIREBASE REGELN BLOCKIEREN 'leaderboard'.";
        }
        overlay.innerHTML = `
                <div class="border-2 border-red-500 bg-black p-6 text-center shadow-[0_0_20px_red] pointer-events-auto" onclick="event.stopPropagation()">
                    <div class="text-red-500 font-bold text-2xl mb-4 tracking-widest">NETZWERK FEHLER</div>
                    <div class="text-green-400 font-mono mb-6">${msg}</div>
                    <button class="action-button w-full border-red-500 text-red-500" onclick="UI.leaveDialog()">SCHLIESSEN</button>
                </div>
            `;
      }
    },
    showShopConfirm: function(itemKey) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      const item = Game.items[itemKey];
      if (!item) return;
      if (Game.state) Game.state.inDialog = true;
      let statsText = "";
      let typeLabel = item.type.toUpperCase();
      if (item.type === "consumable") {
        statsText = `Effekt: ${item.effect} (${item.val})`;
        typeLabel = "VERBRAUCHSGEGENSTAND";
      } else if (item.type === "weapon") {
        statsText = `Schaden: ${item.baseDmg}`;
        typeLabel = "WAFFE";
      } else if (item.type === "body") {
        const bonus = item.bonus ? Object.entries(item.bonus).map(([k, v]) => `+${v} ${k}`).join(", ") : "Keine";
        statsText = `Rüstung: ${bonus}`;
        typeLabel = "KLEIDUNG / RÜSTUNG";
      } else if (item.type === "junk" || item.type === "component") {
        statsText = "Material für Handwerk";
        typeLabel = "SCHROTT / MATERIAL";
      } else if (item.type === "tool" || item.type === "blueprint") {
        statsText = "Bauplan / Werkzeug";
        typeLabel = "AUSRÜSTUNG";
      }
      const canAfford = Game.state.caps >= item.cost;
      const costColor = canAfford ? "text-yellow-400" : "text-red-500";
      const box = document.createElement("div");
      box.className = "bg-black border-2 border-green-500 p-4 shadow-[0_0_15px_green] max-w-sm text-center mb-4 w-full pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <div class="border-b border-green-500 pb-2 mb-2">
                <h2 class="text-xl font-bold text-green-400">${item.name}</h2>
                <div class="text-[10px] text-green-600 tracking-widest">${typeLabel}</div>
            </div>
            <div class="text-sm text-green-200 mb-4 bg-green-900/20 p-3 text-left">
                <div class="mb-1 text-xs italic text-green-400">${item.desc || "Standard Ausrüstung."}</div>
                <div class="w-full h-px bg-green-900/50 my-2"></div>
                <div class="font-bold text-yellow-200">${statsText}</div>
            </div>
            <div class="flex justify-between items-center bg-black border border-green-900 p-2 mb-4">
                <span class="text-xs text-gray-400">PREIS:</span>
                <span class="font-mono font-bold text-xl ${costColor}">${item.cost} KK</span>
            </div>
            <div class="flex flex-col gap-2 w-full">
                <button id="btn-buy" class="action-button border-green-500 text-green-500 hover:bg-green-900 py-3 font-bold" ${!canAfford ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ""}>
                    ${canAfford ? "KAUFEN" : "ZU TEUER"}
                </button>
                <button id="btn-cancel" class="action-button border-red-500 text-red-500 hover:bg-red-900 py-2 font-bold">
                    ABBRUCH
                </button>
            </div>
        `;
      overlay.appendChild(box);
      const btnBuy = document.getElementById("btn-buy");
      if (canAfford && btnBuy) {
        btnBuy.onclick = () => {
          Game.buyItem(itemKey);
          UI.leaveDialog();
        };
      }
      document.getElementById("btn-cancel").onclick = () => UI.leaveDialog();
    },
    showWaterSource: function(x, y, type) {
      const state = Game.state;
      if (!state || state.inDialog || state.view !== "map" || state.dungeonLevel) return;
      const name = type === "b" ? "BRUNNEN" : "PFÜTZE";
      const dosis = type === "b" ? 5 : 10;
      const sx = state.sector.x, sy = state.sector.y;
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      state.inDialog = true;
      this._trapEscKey();
      const box = document.createElement("div");
      box.className = "bg-black border-2 border-green-500 p-5 max-w-sm text-center pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `<h2 class="text-3xl text-green-400 font-bold">${name}</h2>
            <p class="text-green-200 my-3">Trinken heilt bis zu 20 TP. Das Wasser ist verstrahlt: +${dosis} RAD pro Schluck (Schutz kann die Dosis senken).</p>
            <div class="flex gap-3 justify-center"><button type="button" data-drink class="action-button">TRINKEN</button><button type="button" data-cancel class="action-button">ABBRECHEN</button></div>`;
      overlay.appendChild(box);
      box.querySelector("[data-cancel]").onclick = () => this.leaveDialog();
      box.querySelector("[data-drink]").onclick = () => {
        if (Game.state !== state || !state.inDialog || state.view !== "map" || state.dungeonLevel || state.sector.x !== sx || state.sector.y !== sy || !state.currentMap[y] || state.currentMap[y][x] !== type || Math.abs(state.player.x - x) + Math.abs(state.player.y - y) !== 1) {
          this.leaveDialog();
          return;
        }
        this.leaveDialog();
        Game.trinkWasser(type);
      };
    },
    showDungeonWarning: function(callback) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      if (Game.state) Game.state.inDialog = true;
      const box = document.createElement("div");
      box.className = "bg-black border-2 border-red-600 p-4 shadow-[0_0_20px_red] max-w-sm text-center animate-pulse mb-4 pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <h2 class="text-3xl font-bold text-red-600 mb-2 tracking-widest">⚠️ WARNING ⚠️</h2>
            <p class="text-red-400 mb-4 font-bold">HOHE GEFAHR!<br>Sicher, dass du eintreten willst?</p>
        `;
      const btnContainer = document.createElement("div");
      btnContainer.className = "flex gap-2 justify-center w-full";
      const btnYes = document.createElement("button");
      btnYes.className = "border border-red-500 text-red-500 hover:bg-red-900 px-4 py-2 font-bold w-full";
      btnYes.textContent = "BETRETEN";
      btnYes.onclick = () => {
        UI.leaveDialog();
        if (callback) callback();
      };
      const btnNo = document.createElement("button");
      btnNo.className = "border border-green-500 text-green-500 hover:bg-green-900 px-4 py-2 font-bold w-full";
      btnNo.textContent = "FLUCHT";
      btnNo.onclick = () => {
        UI.leaveDialog();
      };
      btnContainer.appendChild(btnYes);
      btnContainer.appendChild(btnNo);
      box.appendChild(btnContainer);
      overlay.appendChild(box);
    },
    showWastelandGamble: function(callback) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      if (Game.state) Game.state.inDialog = true;
      overlay.onclick = null;
      const box = document.createElement("div");
      box.className = "bg-black border-4 border-yellow-500 p-6 shadow-[0_0_40px_gold] max-w-sm text-center relative overflow-hidden pointer-events-auto";
      const bg = document.createElement("div");
      bg.className = "absolute inset-0 bg-yellow-900/20 z-0 pointer-events-none";
      box.appendChild(bg);
      box.innerHTML += `
            <h2 class="text-2xl font-bold text-yellow-400 mb-2 tracking-widest relative z-10">WASTELAND GAMBLE</h2>
            <p class="text-green-300 text-xs mb-4 relative z-10">Würfle um dein Schicksal!</p>
            
            <div id="dice-container" class="flex justify-center gap-4 mb-6 relative z-10">
                <div id="die-1" class="w-12 h-12 border-2 border-yellow-400 flex items-center justify-center text-3xl font-bold bg-black text-yellow-400 shadow-lg">?</div>
                <div id="die-2" class="w-12 h-12 border-2 border-yellow-400 flex items-center justify-center text-3xl font-bold bg-black text-yellow-400 shadow-lg">?</div>
                <div id="die-3" class="w-12 h-12 border-2 border-yellow-400 flex items-center justify-center text-3xl font-bold bg-black text-yellow-400 shadow-lg">?</div>
            </div>
            
            <button id="btn-roll" class="action-button w-full border-green-500 text-green-500 font-bold text-xl py-3 hover:bg-green-900 relative z-10">WÜRFELN!</button>
        `;
      overlay.appendChild(box);
      const btnRoll = document.getElementById("btn-roll");
      btnRoll.onclick = () => {
        btnRoll.disabled = true;
        btnRoll.textContent = "ROLLING...";
        let rolls = 0;
        const maxRolls = 20;
        const interval = setInterval(() => {
          const d1 = Math.floor(Math.random() * 6) + 1;
          const d2 = Math.floor(Math.random() * 6) + 1;
          const d3 = Math.floor(Math.random() * 6) + 1;
          document.getElementById("die-1").textContent = d1;
          document.getElementById("die-2").textContent = d2;
          document.getElementById("die-3").textContent = d3;
          rolls++;
          if (rolls >= maxRolls) {
            clearInterval(interval);
            const sum = parseInt(document.getElementById("die-1").textContent) + parseInt(document.getElementById("die-2").textContent) + parseInt(document.getElementById("die-3").textContent);
            btnRoll.textContent = `SUMME: ${sum}`;
            btnRoll.classList.add("animate-pulse");
            setTimeout(() => {
              UI.leaveDialog();
              callback(sum);
            }, 1500);
          }
        }, 50);
      };
    },
    showDungeonLocked: function(minutesLeft) {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      this._trapEscKey();
      if (Game.state) Game.state.inDialog = true;
      const box = document.createElement("div");
      box.className = "pip-modal-box text-center mb-4 pointer-events-auto mx-4";
      box.onclick = (e) => e.stopPropagation();
      box.innerHTML = `
            <h2 class="pip-title mb-2">🔒 VERSIEGELT</h2>
            <p class="text-green-300 mb-5 font-bold">Dieses Gebiet ist versiegelt.<br>Versuche es in ${minutesLeft} Minuten wieder.</p>
        `;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-button w-full";
      btn.textContent = "VERSTANDEN";
      btn.onclick = () => UI.leaveDialog();
      box.appendChild(btn);
      overlay.appendChild(box);
    },
    showDungeonVictory: function(caps, lvl) {
      const overlay = document.createElement("div");
      overlay.id = "victory-overlay";
      overlay.className = "absolute inset-0 z-[90] flex flex-col items-center justify-center bg-black/95 p-4 animate-fadeIn pointer-events-auto";
      overlay.innerHTML = `
            <div class="pip-modal-box text-center mb-4 relative mx-4" onclick="event.stopPropagation()">
                <div class="text-6xl mb-2">👑⚔️</div>
                <h2 class="pip-title text-4xl mb-2">VICTORY!</h2>
                <p class="text-green-300 mb-4 font-bold text-lg">DUNGEON (LVL ${lvl}) GECLEARED!</p>
                <div class="text-2xl text-[#39ff14] font-bold border-t border-b border-green-700 py-2 mb-4 bg-[#020d02]">+${caps} KRONKORKEN</div>
                <p class="text-xs text-green-500 mb-4">Komme in 10 Minuten wieder!</p>
                <button type="button" id="btn-victory-close" class="action-button w-full font-bold">ZURÜCK</button>
            </div>
        `;
      (document.getElementById("main-content") || document.body).appendChild(overlay);
      if (Game.state) Game.state.inDialog = true;
      const btn = document.getElementById("btn-victory-close");
      if (btn) {
        btn.onclick = () => {
          const el = document.getElementById("victory-overlay");
          if (el) el.remove();
          if (Game.state) Game.state.inDialog = false;
          UI.leaveDialog();
        };
        btn.focus();
      }
    },
    showPermadeathWarning: function() {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      if (Game.state) Game.state.inDialog = true;
      overlay.onclick = null;
      const box = document.createElement("div");
      box.className = "pip-modal-box border-red-500 text-center pointer-events-auto mx-4";
      box.style.boxShadow = "0 0 32px rgba(239, 68, 68, 0.35)";
      box.innerHTML = `
            <div class="text-5xl text-red-500 mb-3 font-bold">☠️</div>
            <h1 class="text-3xl font-bold text-red-500 mb-4 tracking-widest border-b-2 border-red-700 pb-2">PERMADEATH AKTIV</h1>
            <p class="text-red-300 font-mono text-base mb-6 leading-relaxed">WARNUNG, BEWOHNER!<br>Das Ödland kennt keine Gnade.<br>Wenn deine HP auf 0 fallen, wird dieser Charakter<br><span class="font-bold text-[#39ff14] bg-red-950 px-1">DAUERHAFT GELÖSCHT</span>.</p>
            <button type="button" class="action-button w-full border-red-500 text-red-400 font-bold py-3 text-xl" onclick="UI.leaveDialog()">ICH HABE VERSTANDEN</button>
        `;
      overlay.appendChild(box);
    },
    showGameOver: function() {
      if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
      if (this.els.gameOver) this.els.gameOver.classList.remove("hidden");
      if (typeof Network !== "undefined" && Game.state) Network.registerDeath(Game.state);
      this.toggleControls(false);
      if (Game && Game.state) {
        Game.state.hp = 0;
        Game.state.isGameOver = true;
        if (typeof Game.deleteSave === "function") {
          Game.deleteSave(UI.selectedSlot || 0);
        } else if (window.localStorage) {
          const slot = UI.selectedSlot !== void 0 ? UI.selectedSlot : 0;
          localStorage.removeItem("save_" + slot);
          localStorage.removeItem("slot_" + slot);
          localStorage.removeItem("wasteland_save_" + slot);
          localStorage.removeItem("vault_save_" + slot);
        }
        if (typeof UI.log === "function") {
          UI.log("☠️ PERMADEATH: Dein Spielstand wurde ausgelöscht.", "text-red-500 font-bold text-xl");
        }
      }
    },
    // Handbuch, Patch-Notizen, Navigation, Bug-Melden und Signale sind eigene
    // Unterfenster, keine #ui-dialog-overlay-Dialoge. Alle fuenf schliessen
    // verlaesslich ueber ESC.
    _trapEigeneOverlays: function() {
      if (this._eigenerEscHandler) document.removeEventListener("keydown", this._eigenerEscHandler);
      this._eigenerEscHandler = (e) => {
        if (e.key !== "Escape") return;
        const manual = document.getElementById("manual-overlay");
        const notizen = document.getElementById("patch-notes-overlay");
        const nav = document.getElementById("nav-eingabe");
        const bug = document.getElementById("bug-report-overlay");
        const pl = document.getElementById("player-list-overlay");
        if (bug) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof UI.schliesseBugModal === "function") UI.schliesseBugModal();
          else bug.remove();
        } else if (manual && !manual.classList.contains("hidden")) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof UI.schliesseHandbuch === "function") UI.schliesseHandbuch();
          else {
            manual.classList.add("hidden");
            manual.style.display = "none";
          }
        } else if (notizen && !notizen.classList.contains("hidden")) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof UI.hidePatchNotes === "function") UI.hidePatchNotes();
        } else if (nav && !nav.classList.contains("hidden")) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof UI.schliesseNavigation === "function") UI.schliesseNavigation();
        } else if (pl && !pl.classList.contains("hidden") && pl.style.display === "flex") {
          e.preventDefault();
          e.stopPropagation();
          if (typeof UI.togglePlayerList === "function") UI.togglePlayerList();
        }
      };
      document.addEventListener("keydown", this._eigenerEscHandler);
    },
    ladeHandbuch: async function() {
      const verDisplay = document.getElementById("version-display");
      const ver = verDisplay ? verDisplay.textContent.trim() : Date.now();
      const res = await fetch(`docs/README.md?v=${ver}`);
      if (!res.ok) throw new Error("Handbuch nicht verfügbar");
      const text = await res.text();
      return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-green-300 mt-2 mb-1">$1</h3>').replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-green-400 mt-4 mb-2">$1</h2>').replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-yellow-400 mb-2 border-b border-yellow-500">$1</h1>').replace(/\*\*(.*?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
    },
    showManualOverlay: async function() {
      const overlay = document.getElementById("manual-overlay");
      const content = document.getElementById("manual-content");
      if (typeof UI.schliesseMenueUndUnterfenster === "function") {
        UI.schliesseMenueUndUnterfenster("manual-overlay");
      } else if (UI.els && UI.els.navMenu) {
        UI.els.navMenu.classList.add("hidden");
        UI.els.navMenu.style.display = "none";
      }
      if (overlay) {
        if (typeof UI.haengeFensterEin === "function") UI.haengeFensterEin(overlay);
        UI._trapEigeneOverlays();
        overlay.onclick = (e) => {
          if (e.target === overlay && typeof UI.schliesseHandbuch === "function") UI.schliesseHandbuch();
        };
      }
      if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = true;
      if (overlay && content) {
        content.innerHTML = '<div class="text-center animate-pulse">Lade Handbuch...</div>';
        overlay.style.display = "flex";
        overlay.classList.remove("hidden");
        try {
          const html = await UI.ladeHandbuch();
          content.innerHTML = html + '<br><button class="action-button w-full mt-4 border-red-500 text-red-500" onclick="UI.schliesseHandbuch()">SCHLIESSEN (ESC)</button>';
        } catch (e) {
          content.textContent = "Fehler beim Laden des Handbuchs. Bitte erneut versuchen.";
        }
      }
    },
    // Die fruehere LOGS-Ansicht (blau, Markdown aus docs/change.log) ist
    // ersetzt: Blau kommt im Entwurf nicht vor, und eine Datei per fetch zu
    // lesen hiess, ohne Netz stand dort eine Fehlermeldung. Die Inhalte
    // stehen jetzt in src/ui/ui_patch_notes.js und werden im Pip-Boy-Stil
    // gezeichnet - mit dem laufenden Build daneben.
    showChangelogOverlay: function() {
      if (typeof UI.showPatchNotes === "function") UI.showPatchNotes();
    },
    // Filmische Szene aus zwei illustrierten Ebenen (kein Videostream). Der
    // Timer ist abbrechbar: Logout/Charakterwechsel darf kein altes Menue
    // wieder oeffnen. Ueberspringen und reduzierte Bewegung fuehren direkt
    // zum gleichen Menue und veraendern keine Spielmechanik.
    _cancelVaultCinematic: function() {
      if (this._vaultTimer) clearTimeout(this._vaultTimer);
      this._vaultTimer = null;
      const layer = document.getElementById("vault-anim-layer");
      if (layer) layer.remove();
    },
    enterVault: function() {
      if (!Game.state || Game.state.inDialog || document.getElementById("vault-anim-layer")) return false;
      const spielstand = Game.state;
      spielstand.inDialog = true;
      if (typeof this.stopJoystick === "function") this.stopJoystick();
      if (typeof UI.log === "function") UI.log("Das schwere Vault-Tor knirscht...", "text-yellow-400");
      if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("gate");
      const animAus = typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("animations");
      const reduziert = animAus || typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduziert) {
        this._showVaultMenuInternal();
        return true;
      }
      const animLayer = document.createElement("div");
      animLayer.id = "vault-anim-layer";
      animLayer.className = "vault-cinematic";
      animLayer.setAttribute("role", "dialog");
      animLayer.setAttribute("aria-label", "Der Eingang zur Vault öffnet sich");
      animLayer.innerHTML = `
            <div class="vault-cinematic-corridor" aria-hidden="true"></div>
            <div class="vault-cinematic-vignette" aria-hidden="true"></div>
            <div class="vault-cinematic-door" aria-hidden="true"></div>
            <div class="vault-cinematic-caption" aria-hidden="true"><span>VAULT 101</span><small>ZUGANG WIRD FREIGEGEBEN</small></div>
            <button type="button" class="vault-cinematic-skip">ÜBERSPRINGEN</button>`;
      document.body.appendChild(animLayer);
      const abschliessen = () => {
        if (document.getElementById("vault-anim-layer") !== animLayer) return;
        this._cancelVaultCinematic();
        if (Game.state === spielstand && spielstand.inDialog && !spielstand.isGameOver) this._showVaultMenuInternal();
      };
      const skip = animLayer.querySelector(".vault-cinematic-skip");
      skip.onclick = abschliessen;
      skip.focus({ preventScroll: true });
      this._vaultTimer = setTimeout(abschliessen, 5e3);
      return true;
    },
    _showVaultMenuInternal: function() {
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      if (Game.state) Game.state.inDialog = true;
      const box = document.createElement("div");
      box.className = "vault-menu-panel";
      box.onclick = (e) => e.stopPropagation();
      const msg = document.createElement("div");
      msg.innerHTML = `
            <div class='vault-menu-kicker'>VAULT-TEC // SICHERHEITSBEREICH</div>
            <h2 class='vault-menu-title'>VAULT <span>101</span></h2>
            <div class='vault-menu-divider'></div>
            <p class='vault-menu-description'>Willkommen zuhause, Bewohner.<br>Hier bist du sicher vor dem Ödland.</p>
        `;
      const restBtn = document.createElement("button");
      restBtn.className = "action-button vault-menu-action vault-menu-rest";
      restBtn.innerHTML = "🛏️ AUSRUHEN (GRATIS)";
      restBtn.onclick = () => {
        if (Game.state) {
          Game.state.hp = Game.state.maxHp || 20;
          if (Game.state.rad !== void 0) Game.state.rad = 0;
          if (Game.state.rads !== void 0) Game.state.rads = 0;
          if (typeof Game.saveGame === "function") Game.saveGame();
          if (typeof UI.update === "function") UI.update();
        }
        this.showInfoDialog("DEKONTAMINIERT & AUSGERUHT", "Du hast sicher in der Vault geschlafen. Deine TP sind vollständig regeneriert und die Dekontaminationsduschen haben jegliche Verstrahlung abgewaschen!");
      };
      const leaveBtn = document.createElement("button");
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
      const layer = document.getElementById("city-anim-layer");
      if (layer) layer.remove();
    },
    enterCityCinematic: function(onComplete) {
      if (!Game || !Game.state || document.getElementById("city-anim-layer")) return false;
      const spielstand = Game.state;
      spielstand.inDialog = true;
      if (typeof this.stopJoystick === "function") this.stopJoystick();
      if (typeof window !== "undefined" && window.PipAudio) window.PipAudio.play("gate");
      const animAus = typeof window !== "undefined" && window.PipSettings && !window.PipSettings.get("animations");
      const reduziert = animAus || typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduziert) {
        if (typeof UI !== "undefined" && UI.log) UI.log("Die rostigen Tore von Rusty Springs öffnen sich...", "text-yellow-400 font-bold");
        spielstand.inDialog = false;
        if (typeof onComplete === "function") onComplete();
        return true;
      }
      const animLayer = document.createElement("div");
      animLayer.id = "city-anim-layer";
      animLayer.className = "city-cinematic";
      animLayer.setAttribute("role", "dialog");
      animLayer.setAttribute("aria-label", "Das Tor von Rusty Springs öffnet sich");
      animLayer.innerHTML = `
            <div class="city-cinematic-street" aria-hidden="true"></div>
            <div class="city-cinematic-vignette" aria-hidden="true"></div>
            <div class="city-cinematic-door-left" aria-hidden="true"></div>
            <div class="city-cinematic-door-right" aria-hidden="true"></div>
            <div class="city-cinematic-caption" aria-hidden="true"><span>RUSTY SPRINGS</span><small>EST. 2077 // HANDELSPOSTEN</small></div>
            <button type="button" class="city-cinematic-skip">ÜBERSPRINGEN</button>
        `;
      document.body.appendChild(animLayer);
      const abschliessen = () => {
        if (document.getElementById("city-anim-layer") !== animLayer) return;
        this._cancelCityCinematic();
        if (Game.state === spielstand && !spielstand.isGameOver) {
          spielstand.inDialog = false;
          if (typeof onComplete === "function") onComplete();
        }
      };
      const skip = animLayer.querySelector(".city-cinematic-skip");
      if (skip) {
        skip.onclick = abschliessen;
        skip.focus({ preventScroll: true });
      }
      this._cityTimer = setTimeout(abschliessen, 5e3);
      return true;
    },
    // ==========================================
    // NEU: GHOST TOWN PSYCHO HORROR EFFEKTE
    // ==========================================
    _ghostTownActive: false,
    _ghostTimeout: null,
    startGhostTownEffects: function() {
      if (this._ghostTownActive) return;
      this._ghostTownActive = true;
      if (typeof UI.log === "function") {
        UI.log("Ein unnatürlicher Schauer läuft dir über den Rücken...", "text-purple-500 italic font-bold");
      }
      this.scheduleNextGhostEffect();
    },
    stopGhostTownEffects: function() {
      if (!this._ghostTownActive) return;
      this._ghostTownActive = false;
      if (this._ghostTimeout) {
        clearTimeout(this._ghostTimeout);
        this._ghostTimeout = null;
      }
      document.body.style.filter = "none";
    },
    scheduleNextGhostEffect: function() {
      if (!this._ghostTownActive) return;
      const delay = 2e3 + Math.random() * 6e3;
      this._ghostTimeout = setTimeout(() => {
        this.triggerGhostEffect();
        this.scheduleNextGhostEffect();
      }, delay);
    },
    triggerGhostEffect: function() {
      if (!this._ghostTownActive || Game.state.inDialog) return;
      const r = Math.random();
      if (r < 0.33) {
        document.body.style.filter = "invert(100%) hue-rotate(90deg) grayscale(50%)";
        setTimeout(() => {
          document.body.style.filter = "none";
        }, 100 + Math.random() * 150);
      } else if (r < 0.66) {
        const flash = document.createElement("div");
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
        const msgs = ["SIEH HINTER DICH...", "LAUF WEG!", "WIR SIND HIER...", "DEIN ENDE NAHT", "KEIN ENTRINNEN", "NICHT UMNDREHEN"];
        const msg = msgs[Math.floor(Math.random() * msgs.length)];
        const txt = document.createElement("div");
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

  // src/ui/ui_settings.js
  (function() {
    const STORAGE_KEY = "pipboy_settings";
    const DEFAULTS = {
      notifications: true,
      questBanners: true,
      socialPopups: true,
      sound: true,
      soundVolume: 0.5,
      particles: true,
      crtEffects: true,
      animations: true,
      dayNightLighting: true
    };
    function sanitize(raw) {
      const out = { ...DEFAULTS };
      if (!raw || typeof raw !== "object") return out;
      for (const key6 of ["notifications", "questBanners", "socialPopups", "sound", "particles", "crtEffects", "animations", "dayNightLighting"]) {
        if (typeof raw[key6] === "boolean") out[key6] = raw[key6];
      }
      if (typeof raw.soundVolume === "number" && Number.isFinite(raw.soundVolume)) {
        out.soundVolume = Math.max(0, Math.min(1, raw.soundVolume));
      }
      return out;
    }
    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULTS };
        return sanitize(JSON.parse(raw));
      } catch (e) {
        return { ...DEFAULTS };
      }
    }
    let current = load();
    function save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      } catch (e) {
      }
    }
    window.PipSettings = {
      DEFAULTS: { ...DEFAULTS },
      getAll: function() {
        return { ...current };
      },
      get: function(key6) {
        return Object.prototype.hasOwnProperty.call(current, key6) ? current[key6] : DEFAULTS[key6];
      },
      set: function(key6, value) {
        if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key6)) return;
        current = sanitize({ ...current, [key6]: value });
        save();
        this.apply();
      },
      reset: function() {
        current = { ...DEFAULTS };
        save();
        this.apply();
        return { ...current };
      },
      apply: function() {
        if (typeof document === "undefined" || !document.body) return;
        document.body.classList.toggle("no-crt", !current.crtEffects);
        document.body.classList.toggle("reduced-fx", !current.animations);
        const socialPopup = document.getElementById("social-popup");
        if (socialPopup && !current.socialPopups) {
          socialPopup.hidden = true;
        }
        if (!current.particles && typeof Game !== "undefined") {
          Game.particles = [];
          Game.weatherParticles = [];
        }
      }
    };
    window.PipAudio = {
      _ctx: null,
      _ensureCtx: function() {
        if (typeof window === "undefined") return null;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!this._ctx) {
          try {
            this._ctx = new Ctx();
          } catch (e) {
            return null;
          }
        }
        if (this._ctx.state === "suspended" && typeof this._ctx.resume === "function") {
          this._ctx.resume().catch(() => {
          });
        }
        return this._ctx;
      },
      _tone: function(freq, duration, type = "square", gainPeak = 0.08, delay = 0, endFreq = null) {
        if (!window.PipSettings || !window.PipSettings.get("sound")) return;
        const vol = window.PipSettings.get("soundVolume");
        if (!vol || vol <= 0) return;
        const ctx = this._ensureCtx();
        if (!ctx) return;
        try {
          const start = ctx.currentTime + delay;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, start);
          if (endFreq !== null) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
          }
          const peak = Math.max(1e-3, gainPeak * vol);
          gain.gain.setValueAtTime(1e-4, start);
          gain.gain.linearRampToValueAtTime(peak, start + 0.01);
          gain.gain.exponentialRampToValueAtTime(1e-4, start + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + duration + 0.02);
        } catch (e) {
        }
      },
      play: function(kind) {
        switch (kind) {
          case "click":
            this._tone(880, 0.045, "square", 0.045, 0, 620);
            break;
          case "open":
            this._tone(520, 0.06, "triangle", 0.06, 0, 780);
            break;
          case "hit":
            this._tone(210, 0.09, "sawtooth", 0.09, 0, 95);
            break;
          case "crit":
            this._tone(340, 0.08, "sawtooth", 0.1, 0, 680);
            this._tone(740, 0.14, "square", 0.09, 0.07, 440);
            break;
          case "miss":
            this._tone(280, 0.1, "sine", 0.05, 0, 140);
            break;
          case "damage":
            this._tone(140, 0.14, "sawtooth", 0.1, 0, 65);
            break;
          case "quest":
            this._tone(523, 0.11, "triangle", 0.08, 0);
            this._tone(659, 0.11, "triangle", 0.08, 0.1);
            this._tone(784, 0.22, "triangle", 0.09, 0.2);
            break;
          case "levelup":
            this._tone(440, 0.1, "square", 0.07, 0);
            this._tone(554, 0.1, "square", 0.07, 0.09);
            this._tone(659, 0.1, "square", 0.07, 0.18);
            this._tone(880, 0.24, "square", 0.08, 0.27);
            break;
          case "gate":
            this._tone(95, 0.45, "sawtooth", 0.08, 0, 58);
            this._tone(160, 0.25, "triangle", 0.05, 0.22, 120);
            break;
          case "error":
            this._tone(190, 0.18, "square", 0.08, 0, 130);
            break;
          default:
            this._tone(660, 0.05, "triangle", 0.05);
        }
      }
    };
  })();
  Object.assign(UI, {
    applySettings: function() {
      if (window.PipSettings) window.PipSettings.apply();
    },
    showSettings: function() {
      if (typeof this.schliesseMenueUndUnterfenster === "function") {
        this.schliesseMenueUndUnterfenster("ui-dialog-overlay");
      }
      const overlay = this.restoreOverlay();
      overlay.style.display = "flex";
      overlay.innerHTML = "";
      if (Game && Game.state) Game.state.inDialog = true;
      if (typeof this._trapEscKey === "function") this._trapEscKey();
      if (window.PipAudio) window.PipAudio.play("open");
      const box = document.createElement("div");
      box.className = "pip-modal-box max-w-lg max-h-[85vh] flex flex-col pointer-events-auto";
      box.onclick = (e) => e.stopPropagation();
      const renderBody = () => {
        const s = window.PipSettings.getAll();
        const volPct = Math.round(s.soundVolume * 100);
        const row = (key6, label, desc, val) => `
                <div class="pip-card flex items-center justify-between gap-3 p-3">
                    <div class="min-w-0">
                        <div class="text-green-300 font-bold text-base tracking-wide">${label}</div>
                        <div class="text-green-600 font-mono text-xs">${desc}</div>
                    </div>
                    <button type="button" data-setting-toggle="${key6}" class="action-button shrink-0 min-w-[74px] text-center text-sm ${val ? "border-green-400 text-[#39ff14] bg-green-950/60" : "border-red-700 text-red-400 bg-black"}">
                        ${val ? "EIN" : "AUS"}
                    </button>
                </div>`;
        box.innerHTML = `
                <div class="pip-header mb-3">
                    <h2 class="pip-title">SYSTEM-EINSTELLUNGEN</h2>
                </div>
                <div class="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-1 text-left">
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Benachrichtigungen</div>
                        <div class="space-y-2">
                            ${row("notifications", "HUD-BENACHRICHTIGUNGEN", "Zeigt Meldungen & Funde als Popup oben rechts.", s.notifications)}
                            ${row("questBanners", "MISSIONS-BANNER", "Große Einblendung beim Abschluss einer Mission.", s.questBanners)}
                            ${row("socialPopups", "FREUNDE-FUNK", "Hinweise bei eingehenden Freundschaftsanfragen.", s.socialPopups)}
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Töne & Audio</div>
                        <div class="space-y-2">
                            ${row("sound", "PIP-BOY TÖNE", "Synthetische Klick-, Kampf- und Signal-Töne.", s.sound)}
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="flex justify-between items-center text-sm">
                                    <span class="text-green-300 font-bold">LAUTSTÄRKE</span>
                                    <span id="settings-vol-label" class="text-yellow-400 font-mono font-bold">${volPct}%</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <input id="settings-vol-range" type="range" min="0" max="100" step="5" value="${volPct}" class="w-full accent-[#39ff14] cursor-pointer" ${s.sound ? "" : "disabled"}>
                                    <button type="button" id="btn-settings-test-sound" class="action-button shrink-0 text-xs px-2 py-1" ${s.sound ? "" : "disabled"}>TEST</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Grafik & Effekte</div>
                        <div class="space-y-2">
                            ${row("particles", "PARTIKEL & WETTER", "Asche, Regen, Rad-Stürme und Treffer-Funken.", s.particles)}
                            ${row("crtEffects", "CRT-BILDSCHIRM-EFFEKT", "Scanlines und leichtes Röhrenmonitor-Flimmern.", s.crtEffects)}
                            ${row("animations", "ANIMATIONEN & ÜBERGÄNGE", "Vault-/Stadt-Sequenzen und Bildschirm-Rütteln.", s.animations)}
                            ${row("dayNightLighting", "TAG-/NACHT-LICHT & LAMPE", "Dynamische Dunkelheit und Taschenlampenkegel.", s.dayNightLighting)}
                        </div>
                    </div>
                </div>
                <div class="flex gap-2 mt-4 pt-3 border-t border-green-900/60 shrink-0">
                    <button type="button" id="btn-settings-reset" class="action-button flex-1 text-yellow-400 border-yellow-600 text-sm">STANDARD</button>
                    <button type="button" id="btn-settings-close" class="action-button flex-1 border-red-500 text-red-400 text-sm">SCHLIESSEN (ESC)</button>
                </div>
            `;
        box.querySelectorAll("[data-setting-toggle]").forEach((btn) => {
          btn.onclick = () => {
            const key6 = btn.getAttribute("data-setting-toggle");
            const next = !window.PipSettings.get(key6);
            window.PipSettings.set(key6, next);
            if (window.PipAudio && next) window.PipAudio.play("click");
            renderBody();
          };
        });
        const range2 = box.querySelector("#settings-vol-range");
        const volLabel = box.querySelector("#settings-vol-label");
        if (range2) {
          range2.oninput = () => {
            const v = Number(range2.value) / 100;
            if (volLabel) volLabel.textContent = `${range2.value}%`;
            window.PipSettings.set("soundVolume", v);
          };
        }
        const testBtn = box.querySelector("#btn-settings-test-sound");
        if (testBtn) {
          testBtn.onclick = () => {
            if (window.PipAudio) window.PipAudio.play("quest");
          };
        }
        const resetBtn = box.querySelector("#btn-settings-reset");
        if (resetBtn) {
          resetBtn.onclick = () => {
            window.PipSettings.reset();
            if (window.PipAudio) window.PipAudio.play("click");
            renderBody();
          };
        }
        const closeBtn = box.querySelector("#btn-settings-close");
        if (closeBtn) {
          closeBtn.onclick = () => this.leaveDialog();
        }
      };
      renderBody();
      overlay.appendChild(box);
    }
  });

  // src/ui/ui_patch_notes.js
  window.GameData = window.GameData || {};
  window.GameData.offenePunkte = [
    "Geräteabnahme: die Ansichten wurden im Browser mit Test-Doubles und als gerenderte Bilder geprüft, nicht auf einem echten Telefon.",
    "Befund 8 aus docs/BEFUNDE.md: *.log in .gitignore trifft auch docs/change.log, der build.json-Hash deckt style.css nicht ab, src/admin.js hat keine Tests."
  ];
  window.GameData.RELEASED_PATCHES = [
    {
      version: "14.0.56",
      datum: "2026-11-24",
      title: "Ausgebaute Quest-Kampagne (Akt 3 & 4), Nebenmissionen, Monster & Rezepte",
      punkte: [
        "Behoben: „Seltene Funde“ (Klemmbretter) ist jetzt durch Raider-Drops und Truhen-Loot abschließbar; „Licht am Horizont“ navigiert immer auf die tatsächlich gewürfelte Stadtposition statt fest auf [3,3].",
        "Neue Haupt-Missionsakte ergänzt: Akt 3 („In die Tiefe“ in Dungeons Ebene 3, „Stimmen aus dem Nebel“ in der Geisterstadt) und Akt 4 („Der Schrecken des Ödlands“ gegen eine Todeskralle).",
        "7 neue Nebenmissionen ergänzt: Zelt-Aufbau, Lagerfeuer-Kochen, Raider-Kopfgeld, Truhen-Knacken, Mirelurk-Jagd, Skorpion-Jagd, Supermutanten & Yao Guai.",
        "Fehlende Monster „Mirelurk“ (Sumpf/Dschungel/Höhle) und „Yao Guai“ (Wald/Gebirge) sowie echte Dungeon-Zonennamen und neue Crafting-Rezepte (Todeskralle, Kampfrüstung, Super-Stimpack, RadAway, Schießpulver, Stealth Boy, Leder aus Fell) aktiviert."
      ]
    },
    {
      version: "14.0.55",
      datum: "2026-11-24",
      title: "Rusty-Springs-Cinematic: Schärfe, Proportionen & Hochformat-Artwork",
      punkte: [
        "Torflügel in der Rusty-Springs-Einzugsanimation nutzen jetzt ein verzerrungsfreies ::before-Cover-Clipping statt 200%×100%-Streckung – auf Hochformat-Smartphones wird das Stadttor nicht mehr vertikal verzogen.",
        "Eigene hochauflösende Hochformat-Artworks (9:16) für Stadttor und Marktstraße auf Smartphones ergänzt sowie den Kamerazoom auf sanfte 1,12x begrenzt, damit beide Szenen gestochen scharf bleiben.",
        "Toast-Überlappung über der „RUSTY SPRINGS“-Überschrift entfernt und Safe-Area-Abstände für Notch/Dynamic Island und Home-Indicator berücksichtigt."
      ]
    },
    {
      version: "14.0.54",
      datum: "2026-11-24",
      title: "Einstellungen, Minimap-Lager, Rusty-Springs-Artwork & Bugfixes",
      punkte: [
        "Neues Einstellungs-Menü unter SYSTEM: Benachrichtigungen, Missions-Banner, Freunde-Funk, synthetische Pip-Boy-Töne samt Lautstärke sowie Partikel, CRT-Effekt, Animationen und Tag-/Nacht-Beleuchtung lassen sich einzeln konfigurieren.",
        "Ein aufgebautes Zelt wird wieder klar auf der Weltkarte/Minimap, im Standorttext und direkt auf der Sektorkarte angezeigt; Zelt-Button und Missions-Anzeige liegen jetzt sauber untereinander und überlappen nicht mehr.",
        "Missionen, die in eine Stadt führen (z. B. Werkbank- oder Funkmast-Aufträge), setzen beim Anpinnen automatisch die Zielsetzung auf Rusty Springs.",
        "Das Würfelspiel wurde aus Rusty Springs entfernt und kann stattdessen nach dem Sieg über ein legendäres Monster als Chance auf starken Loot ausgelöst werden.",
        "Rusty Springs erhält eine neue zweischichtige Einzugsanimation mit eigenem Stadttor- und Straßen-Artwork im Stil von Vault 101.",
        "Doppel-Benachrichtigungen beim Missionsabschluss und mehrfache EXP-Vergabe durch schnelles Klicken beim letzten Schlag im Kampf wurden behoben."
      ]
    },
    {
      version: "14.0.53",
      datum: "2026-11-24",
      title: "Einheitliches Pip-Boy-Design & Zelt-UI-Überarbeitung",
      punkte: [
        "Globaler Button-Reset in style.css ergänzt: Buttons ohne explizite Hintergrundklasse zeigen auf iOS/Safari keine weiß-grauen Systemflächen mehr.",
        "Lager-/Zelt-Ansicht (Hauptmenü, Lagertruhe und Lagerfeuer) komplett in den einheitlichen dunkelgrünen Pip-Boy-Stil ohne bunte Rahmen überführt; das Truhenbild verschmilzt per mix-blend-mode nahtlos mit seiner Kachel.",
        "Boot-Sequenz, Login, Charakterwahl, Spawn, Overlays/Dialoge sowie alle In-Game-Menüs (Lager, Rucksack, Charakter, Aufgaben, Freunde, Survival Guide, Weltkarte, Stadt, Klinik, Werkbank, Handelsposten) auf einheitliche Rahmen, Größen, Farben und identische ZURÜCK-Buttons angeglichen."
      ]
    },
    {
      version: "14.0.52",
      datum: "2026-11-24",
      title: "Verwaiste Sitzungen, Handy-Save & fairer AFK-Schutz",
      punkte: [
        "Verwaiste Sitzungen (über 5 Minuten ohne Heartbeat, per Serverzeit-Offset abgeglichen) und Neuladen im selben Browser-Tab (sessionStorage) übernehmen die Sitzung still ohne den „SITZUNG AKTIV“-Dialog.",
        "Ungespeicherte Änderungen werden auf Mobilgeräten und Desktop beim Wegwechseln (`visibilitychange`, `pagehide`) sofort gesichert; bei Rückkehr in den Tab wird direkt ein Heartbeat gesendet.",
        "AFK-Schutz von 5 auf 15 Minuten erhöht (inkl. Mausrad-Aktivität). Nach längerer Handy- oder Hintergrundpause erscheint beim Aufwachen zuerst das 60-Sekunden-Fenster „BIST DU NOCH DA?“ statt eines sofortigen Logouts."
      ]
    },
    {
      version: "14.0.51",
      datum: "2026-11-24",
      title: "Koop-Kartenbeitritt, Verlassen & Menü-Layout",
      punkte: [
        "Gastbeitritt aus dem Freunde-Menü korrigiert: Die Kartenansicht wird vor dem Cloud-Save und Digest-Abgleich gewechselt, laufende Autosaves werden vorher abgeschlossen und der Kartenspeicher wird konsistent übernommen.",
        "Gemeinsame Karte & Steuerung verbessert: Touch-Joystick, Tastatur und kompaktes Koop-Steuerkreuz funktionieren wieder gemeinsam, das Sektorwechsel-Overlay ist sauber sichtbar und Host/Gast synchronisieren sich vor dem Sektorwechsel.",
        "Trupp verlassen & Verbindung gehärtet: Verlässt ein Partner den Trupp oder bricht die Verbindung ab, erholt sich der Gast automatisch ohne Eingabesperre; auch nach einem Reload lässt sich ein aktiver/wartender Trupp sauber beenden.",
        "Freunde-Karten und die ZURÜCK-Buttons in allen Menüs (Freunde, Rucksack, Aufgaben, Survival Guide, Charakter) wurden vereinheitlicht."
      ]
    },
    {
      version: "14.0.50",
      datum: "2026-11-24",
      title: "Direkter Koop-Trupp ohne Test-UI",
      punkte: [
        "Veraltete Beta-Testknöpfe (Test-Einladung, Trupptest-Reservierung und Kartenvorschau ohne Weltbeitritt) wurden aus dem Freunde-Menü und dem Spiel-Popup entfernt.",
        "Freunde zeigen jetzt direkt den Koop-Trupp-Ablauf (TRUPP STARTEN, TRUPP BEITRETEN, TRUPP ABBRECHEN, ZUR KARTE und TRUPP VERLASSEN)."
      ]
    },
    {
      version: "14.0.49",
      datum: "2026-11-24",
      title: "Vorbereitung auf gemeinsames Spielen",
      punkte: [
        "Die automatische Registrierung gespeicherter Charaktere wird bei Verbindungsproblemen erneut versucht.",
        "Speicher- und Übergangsschutz für den späteren Gastbeitritt wurden vorbereitet und getestet. Die neuen Firebase-Regeln sind noch nicht veröffentlicht.",
        "Gemeinsamer Weltbeitritt, Bewegung und Kampf sind noch nicht verfügbar."
      ]
    },
    {
      version: "14.0.48",
      datum: "2026-11-24",
      title: "Freunde-Funk im Spiel",
      punkte: [
        "Eingehende Freundschaftsanfragen und Test-Einladungen zeigen während des Spiels ein Menüsignal und auf der Karte eine Pip-Boy-Meldung. Einzelne Anfragen können dort angenommen oder abgelehnt werden.",
        "Die Freundesansicht aktualisiert sich automatisch; Registrierung und erneuter Versuch laufen im Hintergrund. Bei Problemen erscheint ein Hinweis.",
        "Test-Einladungen öffnen weiterhin keine gemeinsame Welt. Groß- und Kleinschreibung der Namenssuche sowie der echte Koop-Beitritt bleiben offen."
      ]
    },
    {
      version: "14.0.47",
      datum: "2026-11-24",
      title: "Freunde und Charaktere",
      punkte: [
        "Gespeicherte Charaktere werden beim Anmelden und nach bestätigtem Online-Speichern automatisch für die Freundesuche registriert. Bestehende Accounts müssen sich dafür einmal anmelden; bei Problemen kann die Registrierung erneut versucht werden.",
        "Die Freundesliste zeigt, soweit verfügbar, Level und Sektor des zuletzt gemeldeten Charakters. Freundschaft und Offline-Anfragen gelten dem Account.",
        "Namenskonflikte und Suche unabhängig von Groß- und Kleinschreibung bleiben offen. Ein gemeinsamer Weltbeitritt oder Kampf ist noch nicht enthalten."
      ]
    },
    {
      version: "14.0.46",
      datum: "2026-11-24",
      title: "Zweiertrupp-Reservierung testen",
      punkte: [
        "Nach einer bestätigten Test-Einladung können beide Freunde jeweils eine zeitlich begrenzte Truppreservierung setzen und wieder lösen. Der Test benötigt separat aktualisierte Firebase-Regeln.",
        "Die Anzeige meldet, wenn beide füreinander reserviert haben. Das ist noch kein Weltbeitritt; die Testreservierung endet spätestens mit der Einladung."
      ]
    },
    {
      version: "14.0.45",
      datum: "2026-11-24",
      title: "Gastgeberkarte als Vorschau",
      punkte: [
        "Nach einer bestätigten Test-Einladung kann der Gast im Freundemenü den sichtbaren Kartenausschnitt des Gastgebers ansehen. Die aktualisierten Firebase-Regeln müssen separat veröffentlicht werden.",
        "Nur eine kurzlebige Momentaufnahme: kein Beitritt und keine Bewegung. Der eigene Spielstand und die eigene Position bleiben unverändert."
      ]
    },
    {
      version: "14.0.44",
      datum: "2026-11-24",
      title: "Einladungssignal im Spiel",
      punkte: [
        "Eine eingehende Test-Einladung zeigt ein gelbes Signal am Menü und bei FREUNDE. Die Prüfung läuft während einer aktiven Online-Spielsitzung etwa alle zehn Sekunden.",
        "Das Signal öffnet keinen Dialog und unterbricht keinen Kampf. Test-Einladungen führen noch nicht in eine gemeinsame Welt."
      ]
    },
    {
      version: "14.0.43",
      datum: "2026-11-24",
      title: "Freundemenü aktualisiert sich selbst",
      punkte: [
        "Im geöffneten Freundemenü aktualisieren sich Anfragen und Test-Einladungen alle zehn Sekunden automatisch; AKTUALISIEREN bleibt für eine sofortige Prüfung verfügbar.",
        "Einladungstests öffnen noch keine gemeinsame Welt. Die Onlineanzeige kann weiterhin nachlaufen."
      ]
    },
    {
      version: "14.0.42",
      datum: "2026-11-24",
      title: "Freundemenü repariert",
      punkte: [
        "Der Klick auf FREUNDE und andere Menüansichten löst keinen Fehler durch eine fehlende Menüfunktion mehr aus.",
        "Der Menütest prüft jetzt auch die Freundeansicht und JavaScript-Fehler während der Klicks."
      ]
    },
    {
      version: "14.0.41",
      datum: "2026-11-24",
      title: "Einladungstest für Freunde",
      punkte: [
        "Bestätigte Freunde können Einladungen testweise senden, annehmen, ablehnen und beenden. Die aktualisierten Firebase-Regeln müssen separat veröffentlicht werden.",
        "Der Test öffnet noch keine gemeinsame Welt. Einladungen laufen nach 90 Sekunden ab; die Anzeige wird manuell aktualisiert."
      ]
    },
    {
      version: "14.0.40",
      datum: "2026-11-24",
      title: "Grundlage für den Zweiertrupp",
      punkte: [
        "Die Freunde-Beta bietet Namensregistrierung, Anfragen und eine Freundesliste im Pip-Boy-Stil. Sie benötigt separate Beta-Datenbankregeln; gemeinsames Spielen ist noch nicht verfügbar.",
        "Die bisherigen Einzelspieler-Würfel für Erfahrung und Gegner-Drops sind separat testbar – als Grundlage für spätere gemeinsame Kämpfe.",
        "Der Mehrspieler-Plan hält Einladungen, Weltbeitritt, gemeinsame Kämpfe und die vereinbarte Beuteverteilung fest."
      ]
    },
    {
      version: "14.0.39",
      datum: "2026-11-24",
      title: "Früher ins Lager",
      punkte: [
        "Neue Charaktere starten mit einem wiederverwendbaren Zelt-Bausatz; ältere Spielstände erhalten bei Bedarf einmalig einen. Aufbau und Umzug kosten keine Kronkorken.",
        "Der Händler führt Ausbau-Material. Vor dem Schlafen siehst du Heilung und Strahlung; bei Gefahr erscheint eine Warnung. Schlafen speichert sofort.",
        "Admin-Zugang über das eigene Firebase-Spielkonto und eine festgelegte UID statt hinterlegter Zugangsdaten. Die neuen Firebase-Regeln müssen separat veröffentlicht werden."
      ]
    },
    {
      version: "14.0.38",
      datum: "2026-11-24",
      title: "Materialien richtig stapeln",
      punkte: [
        "Säuredrüsen, Knochen, Schrott und Upgrade-Materialien werden bis zu 20 Stück gestapelt. Einfache getrennte Stapel in alten Spielständen werden beim Laden zusammengeführt.",
        "Waffen, Rüstungen und Gegenstände mit besonderen Eigenschaften bleiben getrennt. Die Werkbank berücksichtigt alle Materialstapel; Zerlegen und Einkaufen schützen vor Materialverlust."
      ]
    },
    {
      version: "14.0.37",
      datum: "2026-11-24",
      title: "Pip-Boy-Systemfenster",
      punkte: [
        "Die Frage zur Sitzungsübernahme erscheint als grünes Pip-Boy-Fenster statt als Browserabfrage. Abbrechen lässt die bestehende Sitzung bestehen.",
        "Auch Fehlerbericht, Minispiel-Hinweise und Verwaltungs-Fallbacks verwenden spielinterne Systemfenster. Tastatur und schmale Bildschirme werden berücksichtigt."
      ]
    },
    {
      version: "14.0.36",
      datum: "2026-11-24",
      title: "Sitzungsübernahme",
      punkte: [
        "Beim Anmelden kann eine bestehende Sitzung nach Bestätigung ersetzt werden.",
        "Die vorherige Sitzung wird beendet; Cloud-Spielstände tragen einen Sitzungsmarker und erfordern passende Firebase-Regeln."
      ]
    },
    {
      version: "14.0.35",
      datum: "2026-11-24",
      title: "Übersichtliches Pip-Boy-Menü",
      punkte: [
        "Inventar, Charakter, Weltkarte, Aufgaben, Wiki und Speichern bleiben direkt erreichbar. Vault Legends, Patch-Notizen, Bug melden und Logout stehen unter SYSTEM.",
        "Das Wiki enthält jetzt das Handbuch und einen Zugang zum Tutorial. Unfertige Tutorials lassen sich weiterhin über Aufgaben fortsetzen.",
        "Die Anleitung auf dem Login-Bildschirm bleibt erhalten; das Systemmenü hat einen Zurück-Knopf und unterstützt ESC."
      ]
    },
    {
      version: "14.0.34",
      datum: "2026-11-24",
      title: "Update-Fenster korrigiert",
      punkte: [
        "Nach erfolgreichem Laden einer neuen Version schließt sich das Update-Fenster automatisch. Ein zweiter Reload ist nicht mehr nötig.",
        "Versteckte Update-Knöpfe bleiben auch optisch ausgeblendet. Wenn die neue Version noch nicht geladen wurde, bleibt das Update weiter verfügbar."
      ]
    },
    {
      version: "14.0.33",
      datum: "2026-11-24",
      title: "Wasser, Munition und Lagertruhe",
      punkte: [
        "Die Munitionsanzeige zählt nur die Sorte der ausgerüsteten Waffe. Munitionsrezepte sind nun verfügbar; bei zu wenig Platz oder Munition geht nichts verloren.",
        "Brunnen und Pfützen im Ödland bieten freiwillige Heilung gegen Strahlung. Das Tutorial erklärt die Wasserstellen.",
        "Der bisherige Lagerschrank ist als Truhe mit eigenem Bild erkennbar. Beim Ein- und Auslagern bleiben auch besondere Gegenstände erhalten.",
        "Nuka Cola heilt wie angegeben 15 TP. Der Zelt-Bausatz bleibt wiederverwendbar und die Truhe reist beim Abbau mit."
      ]
    },
    {
      version: "14.0.32",
      datum: "2026-11-24",
      title: "Punkte auf einen Blick",
      punkte: [
        "S.P.E.C.I.A.L. und PERKS leuchten jeweils, solange dort Punkte vergeben werden können. Eine Zahl zeigt die verfügbaren Punkte.",
        "Der separate Navigationspunkt im Menü entfällt. Koordinaten lassen sich weiterhin über ZIEL auf der Weltkarte eingeben; die Zielführung bleibt unverändert."
      ]
    },
    {
      version: "14.0.31",
      datum: "2026-11-26",
      title: "Aufgeräumte Statusleiste",
      punkte: [
        "Name, Level, Kronkorken, Munition, Leben und Menü sind sauber ausgerichtet. Auf schmalen Displays steht der Lebensbalken darunter.",
        "Der Menüknopf nimmt weniger Platz ein und lange Namen werden passend gekürzt. Farben, Pip-Boy-Stil und Bedienung bleiben erhalten.",
        "Die Lebensanzeige aktualisiert nun den Balken statt versehentlich den Text; Werte und Spielmechanik bleiben unverändert."
      ]
    },
    {
      version: "14.0.30",
      datum: "2026-11-26",
      title: "Neuer Vault-Eingang",
      punkte: [
        "Beim Betreten rollt eine illustrierte Vault-Tür zur Seite und die Kamera fährt in den Gang hinein. Die Szene lässt sich überspringen.",
        "Das Vault-Menü ist optisch neu gestaltet. Kostenloses Ausruhen, Dekontamination und Rückkehr ins Ödland funktionieren unverändert.",
        "Bei aktivierter reduzierter Bewegung öffnet sich das Menü direkt."
      ]
    },
    {
      version: "14.0.29",
      datum: "2026-11-26",
      title: "Tutorial-Steuerung und Ein-Klick-Ablauf",
      punkte: [
        "Die Karte erklärt jetzt WASD und Pfeiltasten am Desktop sowie Halten und Ziehen auf dem Handy.",
        "Menü, Inventar und Aufgaben öffnen sich mit einem Tutorial-Klick; nach erfolgreichem Laden geht es direkt weiter.",
        "Der Aufgaben-Schritt erklärt ESC und SCHLIESSEN für den Rückweg. Der Kampf-Schritt erklärt zufällige Begegnungen beim Laufen und den FEUER-Knopf."
      ]
    },
    {
      version: "14.0.28",
      datum: "2026-11-26",
      title: "Tutorial als Mission",
      punkte: [
        "Unter AUFGABEN steht das Tutorial als eigene Mission mit Fortschritt und einem Knopf zum Fortsetzen.",
        "Das X pausiert nur; der aktuelle Schritt wird pro Spielstand gespeichert und nach erneutem Einloggen fortgesetzt.",
        "Die Mission ist erst abgeschlossen, wenn alle Schritte erledigt sind. Der Kampfschritt wartet auf eine echte Begegnung und kann bis dahin pausiert werden.",
        "Bereits als fertig gespeicherte Tutorials bleiben abgeschlossen; über das Menü kann man sie erneut starten."
      ]
    },
    {
      version: "14.0.27",
      datum: "2026-11-26",
      title: "Update-Bestätigung, Tutorial und Speicher-Meldungen",
      punkte: [
        "Neue Versionen werden nach JETZT LADEN geladen. Die anschließende Bestätigung lädt nach OK die Seite einmal neu, ohne das Popup erneut zu zeigen.",
        "Das Tutorial steht unten mittig innerhalb des Spielfelds statt außerhalb rechts oben.",
        "Automatische Speicherungen laufen weiter, aber die wiederholten Erfolgsmeldungen im Log entfallen."
      ]
    },
    {
      version: "14.0.26",
      datum: "2026-11-26",
      title: "Neues Pip-Boy-App-Icon",
      punkte: [
        "Das gewählte neue App-Icon zeigt ein leuchtend grünes P auf einem Retro-Terminal statt des Roboters.",
        "Für iPhone, Android und Browser gibt es passende Varianten. Bereits installierte Icons können noch zwischengespeichert sein."
      ]
    },
    {
      version: "14.0.25",
      datum: "2026-11-25",
      title: "Neues App-Icon im Retro-Future-Look",
      punkte: [
        "Ein kleiner Ödland-Roboter mit leuchtendem Bildschirmgesicht und Messingdetails ersetzt die Vault-Tür.",
        "Das neue Artwork gibt es für Android, iPhone und den Browser-Tab. Bereits installierte Icons können vom Gerät zwischengespeichert werden."
      ]
    },
    {
      version: "14.0.24",
      datum: "2026-11-24",
      title: 'Patch-Notizen öffnen unter dem Header · Menüpunkt „Nach Update suchen" entfernt',
      punkte: [
        "Patch-Notizen und Handbuch liegen jetzt nativ in #main-content (wie Navigation und Signale) statt direkt unter #pipboy-case: sie öffnen sich unterhalb der Headerleiste, TP/KK/MUN und der Menü-Knopf bleiben frei. Vorher deckte #pipboy-case > .unter-header-fenster (z-index 1000) den gesamten Bildschirm samt Header zu.",
        "Wer die Patch-Notizen auf dem Login-Schirm öffnet und dann einsteigt, sieht sie beim Spielstart weiterhin unter dem Header: UI.startGame() holt beide Fenster aus #pipboy-case zurück nach #main-content.",
        "showPatchNotes und showManualOverlay rufen die Fenster-Logik jetzt direkt über UI auf statt über this - auch ungebundene Aufrufe (Callback-Referenzen) hängen das Fenster korrekt ein.",
        'Der Menüpunkt „NACH UPDATE SUCHEN" ist entfernt. Die Versionsprüfung läuft automatisch: beim Start, alle 60 Sekunden und sofort, wenn der Tab wieder sichtbar wird - das Update-Fenster erscheint von selbst, sobald eine neue Version auf dem Server liegt.'
      ]
    },
    {
      version: "14.0.23",
      datum: "2026-11-24",
      title: "Zielführung repariert: Setzen per Karte, Menü & Aufgaben sowie Richtungspfeil am Spieler",
      punkte: [
        "Weltkarte (WELT): Touch-Gesten brechen nicht mehr durch das Scrollen von #view-container ab (touch-action: none), Ghost-Clicks nach touchend schließen die Bestätigung nicht mehr sofort, und die 500-ms-Sperre beim ruhigen Zielen entfällt (gemessen wird die maximale Ziehstrecke).",
        "Burger-Menü -> NAVIGATION: Zahlenfelder fangen Enter jetzt zum Setzen des Ziels ab (statt einen alten Fokus-Knopf im Hintergrund auszulösen), Pfeiltasten im Eingabefeld werden nicht mehr gekapert, und ESC schließt das Fenster sauber.",
        "Richtungspfeil im Spiel: zusätzlich zum Kompass-Pfeil neben der Sektor-Anzeige zeigt ein leuchtend grüner Pip-Boy-Peilpfeil direkt an der Spielerfigur auf der Sektorkarte die Richtung; auf der Weltkarte dreht der Kompass mit und die GPS-Zeile nennt das aktive Ziel.",
        "Sektorwechsel & Quest-Pin: Überqueren einer Sektorgrenze (changeSector) aktualisiert Richtung und Ankunft sofort; Anpinnen einer Orts-Quest in AUFGABEN setzt automatisch die Zielführung.",
        'Update-Fenster nach Versionssprung: die Bestätigung "NEUE VERSION ... GELADEN" hat jetzt einen OK-Knopf und lässt das Spiel nicht mehr mit gesperrten Klicks stehen.'
      ]
    },
    {
      version: "14.0.22",
      datum: "2026-11-24",
      title: "Burger-Menü: alle Fenster öffnen unter dem Header im Kartenbereich",
      punkte: [
        "Jedes Fenster aus dem Burger-Menü (Handbuch, Patch-Notizen, Navigation, Vault Legends, Bug-Melden, Signale sowie alle Ansichten) öffnet sich jetzt in #main-content unterhalb des oberen Headers - TP, KK, MUN und der Menü-Knopf bleiben frei sichtbar.",
        "Patch-Notizen, Navigation und Signale hatten bisher gar keine CSS-Positionierung und schoben als statische Elemente den gesamten Spielschirm samt Header nach unten. Alle teilen sich jetzt .unter-header-fenster (position: absolute; inset: 0 in #main-content).",
        "Das Burger-Menü selbst hängt direkt an der Unterkante des Headers (top: 0, max-height: 100% in #main-content) und schließt sich zuverlässig bei jedem Menüpunkt - es bleibt nicht mehr mit z-index 999999 über Vault Legends, Navigation, Bug-Melden oder der Update-Suche stehen.",
        "Wechsel zwischen Unterfenstern oder Ansichten räumt das zuvor offene Unterfenster ab (kein Stapeln); ESC schließt Handbuch, Patch-Notizen, Navigation, Bug-Melden und Signale.",
        "Klicks in Unterfenstern, die ihren Inhalt neu zeichnen (z. B. Reiterwechsel in Patch-Notizen), werfen die darunterliegende Ansicht nicht mehr ungewollt auf die Karte zurück.",
        "Auf dem Login-Schirm (ohne Spiel-Header) hängen Anleitung und Patch-Notizen weiterhin in #pipboy-case und bleiben dort voll bedienbar."
      ],
      offen: [
        "Neue Layout-Prüfung (tests/menue-fenster-layout.test.mjs) prüft DOM-Hierarchie und berechnete CSS-Werte gegen das gebaute Bündel; eine echte Sichtprüfung auf physischem Telefon steht weiter aus."
      ]
    },
    {
      version: "14.0.21",
      datum: "2026-11-24",
      title: "Tutorial: die ersten Schritte, interaktiv",
      punkte: [
        "Neuer Charakter, neue Frage: wie ging das noch? Nach der Permadeath-Warnung steht jetzt unten rechts eine Sprechblase und zeigt auf das, was gerade dran ist.",
        "Sieben Schritte: Karte, Bewegung, Menü, Inventar, Aufgaben, Kampf, Schluss. Jeder Schritt will die Handlung sehen, nicht nur ein Weiter.",
        "Solange nichts passiert ist, steht dort WARTE AUF DICH und es gibt keinen Weiter-Knopf. Sonst klickt man sich durch und hat nichts gelernt.",
        "Bei Menü, Inventar und Aufgaben öffnet der Knopf selbst das Ziel. Wer schon im Inventar steht, springt direkt weiter - und das Menü schließt sich dabei.",
        "Der Kampf-Schritt ist weich: dort steht TROTZDEM WEITER. Wer im Tutorial keinem Gegner begegnet, soll nicht festsitzen.",
        "Kein Fenster mit Sperre. Die Blase lässt alles bedienbar, worauf sie zeigt - man soll ja genau das anklicken.",
        "Der Stand liegt im Spielstand. Abgebrochen und neu geladen? Es geht dort weiter, wo du warst, nicht bei Schritt 1.",
        "Nochmal sehen: Menü - TUTORIAL. Oder das X in der Blase, dann ist es für diesen Charakter erledigt.",
        "Das Tutorial hängt am Schließen der Permadeath-Warnung, nicht an einer Uhr. Wer die Warnung lange liest, verliert nichts."
      ],
      offen: [
        "Getestet ist der Ablauf im Browser-Ersatz (jsdom) mit echtem Server für die Templates. Auf einem echten Gerät mit Finger statt Maus steht die Prüfung aus.",
        "Die Sprechblase steht auf schmalen Bildschirmen unten - dort, wo bei manchen Handys die Daumenleiste ist. Wenn sie im Weg ist: das X schließt sie dauerhaft."
      ]
    },
    {
      version: "14.0.20",
      datum: "2026-11-24",
      title: "Zwei Loecher im AFK-Schutz gestopft",
      punkte: [
        "Wer im AFK-Fenster daneben tippte, war damit wieder da - die Uhr wurde zurueckgesetzt. Das Fenster merkte das aber nicht und meldete ihn trotzdem ab. Jetzt geht es zu, sobald eine echte Eingabe kommt.",
        "Bei offenem Fenster reagierte das Spiel dahinter auf Tastendruecke: Escape und die Pfeiltasten bewegten die Ansicht, waehrend das Fenster noch stand. Die Tastatur gehoert jetzt dem Fenster; Escape bleibt fuers offene Menue zustaendig, damit man sich nicht aussperrt.",
        "Beides mit Test und Gegenprobe."
      ],
      offen: [
        "Die Fenster lassen sich hier nicht als Bild ansehen - in der Arbeitsumgebung ist kein Browser installiert. Geprueft sind Aufbau, Texte, CSS und Verhalten; die Optik auf einem echten Geraet steht aus."
      ]
    },
    {
      version: "14.0.19",
      datum: "2026-11-24",
      title: "Durchsicht: Fenster sperren jetzt richtig, und ein Klick wirft nicht mehr raus",
      punkte: [
        'Das AFK- und das Update-Fenster sagen "modal", sperrten aber nichts. Der Hintergrund war nur abgedunkelt: ein Klick auf die Karte bewegte den Spieler unter dem Fenster weg, und ein Screenreader las weiter.',
        "Jetzt ist der Hintergrund gesperrt, solange ein Fenster steht - und danach sofort wieder frei.",
        "Dabei fiel auf: das Update-Fenster lag in der gesperrten Flaeche. Mit der neuen Sperre waeren seine eigenen Knoepfe tot gewesen. Es steht jetzt bei den Overlays, ausserhalb.",
        'Ein Klick auf "SPAETER" oder "JETZT LADEN" warf den Spieler aus dem Inventar zurueck auf die Karte. Derselbe Fehler traf "ICH BIN DA" im AFK-Fenster. Beides ist behoben.',
        'Der AFK-Countdown rechnet jetzt mit einer festen Endzeit. Vorher hat jede Pruefung neu ab "jetzt" gezaehlt - der Balken konnte springen, wenn die Schleife spaeter kam.',
        'Kleine Texte mit Umlauten: "seit fünf Minuten", "AFK: ZEITÜBERSCHREITUNG", "VERFÜGBAR", "SPÄTER". Vorher stand da "fuenf" und "ZEITUEBERSCHREITUNG" - im Login lesbar.',
        "Geprueft am ausgelieferten Spiel: Fenster mittig, Text, Zaehler, Sperre, Knoepfe erreichbar, Ansicht bleibt stehen."
      ],
      offen: [
        "Die ICO-Datei ist 0,9 kB klein. Das ist kein Fehler, sondern Absicht: drei PNG-Eintraege, schlichte Farbflaechen, gut komprimierbar.",
        "Auf einem echten Geraet (Finger, echter Bildschirm) steht die Sichtpruefung der Fenster noch aus."
      ]
    },
    {
      version: "14.0.18",
      datum: "2026-11-24",
      title: "Vault-Tuer als Icon · AFK-Fenster · Update-Fenster mittig",
      punkte: [
        "Das App-Icon ist jetzt die zackige Vault-Tuer: acht Trapez-Zaehne am Rand, dunkler Kranz mit acht Speichen, achteckige Innenplatte, Messingschild mit der 33.",
        "Die 33 traegt nur die grosse Fassung. Bei 16 px waeren das vier Pixel - ein Fleck, keine Ziffer. Die kleine Fassung ist dafuer kraeftiger im Zahnkranz.",
        "AFK: Die Zeit steht bei fuenf Minuten - das war sie vorher auch, aber es passierte ein stiller Logout. Jetzt kommt ein Fenster in der Mitte: BIST DU NOCH DA? mit Countdown und Balken. Ein Klick holt zurueck.",
        "Erst nach weiteren 60 Sekunden ohne Reaktion wird abgemeldet, mit Grund im Login-Text. Man hat also eine Minute, um zurueckzukommen.",
        "Das Update-Fenster war ein Balken unten am Rand, leicht zu uebersehen und auf dem Handy hinter der Daumenleiste. Es ist jetzt mittig, in derselben Form wie der AFK-Schutz.",
        "Beide Fenster rasten ein: zwei Stufen mit kurzem Ueberschwingen wie ein Relais, dann eine Scanlinie darueber. Wer im System Bewegung abbestellt hat, bekommt sie ohne Animation.",
        "Zwei Uhren sind zu einer geworden: die alte stille Abmeldung in ui_core.js und ui_render_core.js ist raus, die Pruefung sitzt in src/ui/ui_afk.js."
      ],
      offen: [
        "Der AFK-Schutz haengt an update(). Steht das Spiel (kein Zug, kein Dialog), laeuft die Schleife trotzdem weiter - geprueft ist der Fall, in dem der Tab im Hintergrund war.",
        'Das Fenster laesst sich nicht mit Escape schliessen; nur der Knopf holt zurueck. Das ist Absicht: Escape wuerde wie "wegklicken" wirken und die Abmeldung trotzdem ausloesen.'
      ]
    },
    {
      version: "14.0.17",
      datum: "2026-11-24",
      title: "App-Icon · der Kreisel vom Ladebildschirm",
      punkte: [
        "Korrektur zu 14.0.16: Der Ladebildschirm bleibt, wie er war. Der Kreisel war richtig und wird nicht angefasst.",
        "Das App-Icon zeigt jetzt genau dieses Motiv: zwei gruene Boegen oben und unten, der gelbe Ring innen, in der Mitte der Reaktor mit Kern.",
        "Zwei Fassungen, weil ein Motiv nicht in jeder Groesse traegt. Ab 64 px mit zwoelf gelben Punkten, darunter mit dickeren Boegen und einem vollen gelben Ring - zwoelf Punkte auf 32 px waeren zwoelf einzelne Pixel und damit ein grauer Ring.",
        "Bei 16 px im Browser-Tab bleibt der Kreisel erkennbar: Kern in der Mitte, gelber Ring, Boegen oben und unten, offen links und rechts. Der Test misst genau diese drei Merkmale am Favicon.",
        "Das Favicon hat jetzt vier Farben statt zwei (Leuchtgruen, Gelb, das dunkle Gruen der Scheibe, Schwarz). Der Test prueft, dass es genau diese vier sind und keine Zwischentoene - Zwischentoene heisst weichgezeichnet."
      ],
      offen: [
        "Bei 16 px kippt der gelbe Ring optisch in ein Kreuz - das ist bei 8x8 Pixeln nicht zu vermeiden. Der Kreisel ist dort trotzdem erkennbar, die Tuer waere es nicht.",
        "Das Icon ist aus denselben Formen nachgebaut wie der CSS-Kreisel, nicht daraus exportiert. Die Maeße stimmen ueberein, ein Pixel-fuer-Pixel-Abzug ist es nicht."
      ]
    },
    {
      version: "14.0.15",
      datum: "2026-11-24",
      title: "Navigation · Marker setzen, Richtung sehen",
      punkte: [
        "Klick oder Tap auf die Weltkarte setzt einen Marker und fragt nach: Sektor, Himmelsrichtung und Entfernung stehen im Feld, ZIEL SETZEN oder VERWERFEN.",
        "Der Marker ist nötig, weil die Karte mit einem Finger gezogen und mit zwei Fingern gezoomt wird. Ein Klick ohne Rückfrage hätte jedes Wischen zu einem Ziel gemacht.",
        'Neben der Sektor-Anzeige sitzt ein kleiner Pfeil. Er dreht sich in die Richtung des Ziels, mit Schwanz, damit man Nord und Süd unterscheiden kann. Der Sektor-Anzeiger nennt das Ziel: "[3,4] ▸ [7,2]".',
        "Im Ziel zeigt der Pfeil einen Ring und den Text ZIEL statt einer Richtung, die es nicht mehr gibt. Ziel erreicht heißt: gleicher Sektor.",
        "Auf der Karte: gelbes Fadenkreuz für den Marker, grünes für das gesetzte Ziel, dazwischen eine gestrichelte Linie.",
        "Navigation im Spielmenü: Sektor eintippen, aufheben, oder von Hand neu prüfen. Für Koordinaten aus einer Quest, ohne den Sektor auf der Karte treffen zu müssen.",
        "Das Ziel liegt im Spielstand und überlebt ein Neuladen.",
        "Dabei gefunden und behoben: die Karten-Ereignisse nahmen `this` als UI an, obwohl `this` dort die Leinwand ist. Nach einem Kartenaufbau arbeiteten sie auf einem alten Zustandsobjekt.",
        "Und: die Sektor-Anzeige wurde an zwei Stellen geschrieben. Beim Aufheben blieb das alte Ziel deshalb stehen. Anzeige und Pfeil kommen jetzt aus einer Funktion."
      ],
      offen: [
        "Die Nadel zeigt nach Norden oben, nicht nach der Blickrichtung. Die Karte selbst ist auch nicht gedreht - die Nadel ist also stimmig zur Karte, aber ein Pfeil, der sich mit der Blickrichtung mitdreht, waere die naheliegendere Anzeige.",
        "Ein Weg von Sektor zu Sektor wird nicht berechnet - die Entfernung ist Luftlinie, nicht die Strecke um Hindernisse.",
        "Die Marke auf der Karte laesst sich nicht verschieben; ein neuer Klick setzt eine neue."
      ]
    },
    {
      version: "14.0.14",
      datum: "2026-11-24",
      title: "Patch-Ablauf · Update-Fenster im Spiel",
      punkte: [
        "Ein Patch-Werkzeug für das ganze Projekt: node tools/patch.mjs check prüft Stempel, Notizen, Geheimnisse und Bündel; bump zählt die Version hoch und schreibt alle Stellen, die sie tragen.",
        "Der Stempel steht jetzt an zehn Stellen und wird gegeneinander geprüft. Vorher liefen shell/Version und build.json auseinander, ohne dass es auffiel.",
        "Neues Fenster PATCH-NOTIZEN im Spielmenü: zeigt genau diese Liste, mit dem laufenden Build oben.",
        "Neues Fenster UPDATE: prüft beim Start und danach alle 60 Sekunden, ob eine neue Version auf dem Server liegt, und lädt die Seite kontrolliert neu - aber nur, wenn kein Dialog offen ist und der Spielstand gespeichert ist."
      ],
      offen: [
        "Zwei Geräte gleichzeitig: das Neuladen fragt vorher, ob noch Speicherungen laufen. Auf einem echten Telefon mit wackligem Netz ist das die Stelle, die Ärger machen kann."
      ]
    },
    {
      version: "14.0.13",
      datum: "2026-11-24",
      title: "Eine Schrift im ganzen Spiel · Item-Bild im Charaktermenü",
      punkte: [
        "font-vt323 war an 22 Stellen im Quellcode benutzt und nirgends definiert - alle fielen auf die Systemschrift zurück. Jetzt ist die Terminal-Schrift der Standard.",
        "Sechs Leucht-Klassen (glow-text, text-shadow-*) existierten nicht; jede Überschrift, die leuchten sollte, leuchtete nicht.",
        "Karte und Kampffeld beschrifteten sich in der Systemschrift; jetzt VT323.",
        "Kein weißer Text mehr: 20 Stellen weiß und 10-mal Aufhellen beim Darüberfahren sind Leuchtgrün.",
        "Das Item-Bild im Charaktermenü: alte Spielstände trugen keine id, deshalb stand dort ein Ersatz-Emoji. Wird beim Laden repariert."
      ],
      offen: [
        "Die Schrift kommt von Google Fonts. Ohne Netz zeigt das Spiel die Ersatzschrift des Geräts."
      ]
    }
  ];
  window.UI = window.UI || {};
  window.UI.showPatchNotes = function(reiter) {
    const overlay = document.getElementById("patch-notes-overlay");
    const inhalt = document.getElementById("patch-notes-content");
    if (!overlay || !inhalt) return;
    if (typeof UI.schliesseMenueUndUnterfenster === "function") {
      UI.schliesseMenueUndUnterfenster("patch-notes-overlay");
    } else if (typeof UI.els === "object" && UI.els && UI.els.navMenu) {
      UI.els.navMenu.classList.add("hidden");
      UI.els.navMenu.style.display = "none";
    }
    if (typeof UI.haengeFensterEin === "function") UI.haengeFensterEin(overlay);
    if (typeof UI._trapEigeneOverlays === "function") UI._trapEigeneOverlays();
    overlay.onclick = (e) => {
      if (e.target === overlay && typeof UI.hidePatchNotes === "function") UI.hidePatchNotes();
    };
    if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = true;
    const tab = reiter === "offen" ? "offen" : "veroeffentlicht";
    const eintraege = window.GameData.RELEASED_PATCHES || [];
    const offen = window.GameData.offenePunkte || [];
    const build = (document.querySelector('meta[name="pipboy-build"]') || {}).content || "?";
    const kopf = `
        <div class="flex items-center justify-between border-b-2 border-green-800 pb-2 mb-3">
            <div>
                <div class="text-[10px] tracking-[0.3em] text-green-700 uppercase">Vault-Tec // Änderungsprotokoll</div>
                <h2 class="text-3xl font-bold text-[#39ff14] glow-text leading-none mt-1">PATCH-NOTIZEN</h2>
            </div>
            <div class="text-right text-sm text-green-600">
                <div>INSTALLIERT</div>
                <div class="text-[#39ff14] font-bold text-lg leading-none">v${build}</div>
            </div>
        </div>
        <div class="flex border-b-2 border-green-800 mb-3">
            <button onclick="UI.showPatchNotes('veroeffentlicht')" class="flex-1 py-2 uppercase tracking-widest text-lg ${tab === "veroeffentlicht" ? "bg-[#39ff14] text-black font-bold" : "bg-[#001100] text-green-600 hover:text-green-300"}">VERÖFFENTLICHT</button>
            <button onclick="UI.showPatchNotes('offen')" class="flex-1 py-2 uppercase tracking-widest text-lg ${tab === "offen" ? "bg-[#39ff14] text-black font-bold" : "bg-[#001100] text-green-600 hover:text-green-300"}">NOCH OFFEN</button>
        </div>
    `;
    let rumpf = "";
    if (tab === "veroeffentlicht") {
      rumpf = eintraege.map((eintrag, index) => {
        const aktuell = index === 0;
        const punkte = (eintrag.punkte || []).map((p) => `<li class="mb-1 leading-snug">${p}</li>`).join("");
        const offenePunkte = (eintrag.offen || []).map((p) => `<li class="mb-1 leading-snug">${p}</li>`).join("");
        return `
                <article class="border border-green-800 bg-[#001100]/60 p-3 mb-3 ${aktuell ? "border-l-4 border-l-[#39ff14]" : ""}">
                    <div class="flex items-baseline justify-between gap-2 mb-1">
                        <span class="text-sm text-green-700 tracking-widest">v${eintrag.version} · ${eintrag.datum}</span>
                        ${aktuell ? '<span class="text-[10px] bg-[#39ff14] text-black px-1 font-bold tracking-widest">NEU</span>' : ""}
                    </div>
                    <h3 class="text-xl font-bold text-[#39ff14] leading-tight mb-2">${eintrag.title}</h3>
                    <ul class="text-base text-green-300 list-none">${punkte}</ul>
                    ${offenePunkte ? `<div class="mt-2 pt-2 border-t border-green-900/60"><div class="text-[10px] tracking-[0.2em] text-yellow-600 uppercase mb-1">Dabei aufgefallen</div><ul class="text-sm text-yellow-200/80 list-none">${offenePunkte}</ul></div>` : ""}
                </article>
            `;
      }).join("");
    } else {
      rumpf = `
            <div class="border border-yellow-800 bg-[#0f0f00]/60 p-3">
                <div class="text-[10px] tracking-[0.3em] text-yellow-600 uppercase mb-2">Bekannt und nicht behoben</div>
                <ul class="text-base text-yellow-200/90 list-none space-y-2">
                    ${offen.map((punkt) => `<li class="flex gap-2"><span class="text-yellow-500">▸</span><span>${punkt}</span></li>`).join("")}
                </ul>
            </div>
        `;
    }
    inhalt.innerHTML = kopf + rumpf;
    overlay.style.display = "flex";
    overlay.classList.remove("hidden");
  };
  window.UI.hidePatchNotes = function() {
    const overlay = document.getElementById("patch-notes-overlay");
    if (overlay) {
      overlay.classList.add("hidden");
      overlay.style.display = "none";
    }
    if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = false;
  };

  // src/ui/ui_update.js
  var BUILD_MUSTER = /^\d+\.\d+\.\d+$/;
  function createProbe({ url, build, fetcher = globalThis.fetch, timeoutMs = 8e3 }) {
    if (!BUILD_MUSTER.test(build) || typeof fetcher !== "function") throw new Error("Ungueltige Versionssonde");
    let zaehler = 0;
    return async function probe() {
      const steuerung = new AbortController();
      const abbruch = setTimeout(() => steuerung.abort(), timeoutMs);
      try {
        const ziel = new URL(url, window.location.href);
        ziel.searchParams.set("probe", `${Date.now()}-${++zaehler}`);
        const antwort = await fetcher(ziel.href, { cache: "no-store", signal: steuerung.signal });
        if (!antwort || !antwort.ok) return { art: "unerreichbar" };
        const text = await antwort.text();
        let daten;
        try {
          daten = JSON.parse(text);
        } catch {
          return { art: "unerreichbar" };
        }
        const veroeffentlicht = daten && typeof daten.version === "string" && BUILD_MUSTER.test(daten.version) ? daten.version : null;
        if (!veroeffentlicht) return { art: "unerreichbar" };
        return veroeffentlicht === build ? { art: "aktuell", build: veroeffentlicht } : { art: "veraltet", build: veroeffentlicht };
      } catch {
        return { art: "unerreichbar" };
      } finally {
        clearTimeout(abbruch);
      }
    };
  }
  function updateBlockers() {
    const gruende = [];
    if (typeof window !== "undefined" && (window.CoopSaveGuard && window.CoopSaveGuard.isLocked() || window.CoopInputGuard && window.CoopInputGuard.isLocked())) gruende.push("trupp");
    if (typeof Game === "undefined" || !Game.state) {
      return gruende;
    }
    if (Game.state.inDialog) gruende.push("dialog");
    if (Game.isDirty) gruende.push("speichert");
    if (Game.saveTimer) gruende.push("speichert");
    if (typeof Combat !== "undefined" && Combat.enemy) gruende.push("kampf");
    return gruende;
  }
  var TEXTE = {
    verfuegbar: "NEUE VERSION {build} VERFÜGBAR",
    wartet: "NEUE VERSION BEREIT - {grund}",
    laedt: "NEUE VERSION WIRD GELADEN...",
    aktuell: "AKTUELLE VERSION",
    unerreichbar: "VERSIONSPRÜFUNG NICHT ERREICHBAR",
    jetzt: "JETZT LADEN",
    spaeter: "SPÄTER"
  };
  var GRUND = {
    dialog: "Dialog offen",
    speichert: "Spielstand wird gespeichert",
    kampf: "Kampf laeuft",
    trupp: "Trupp-Sitzung wird gesichert"
  };
  function createUpdateUI({ document: document2, window: window2, fetcher = window2?.fetch?.bind(window2), replace = (url) => window2.location.replace(url) } = {}) {
    const meta = document2.querySelector('meta[name="pipboy-build"]');
    const build = meta ? meta.getAttribute("content") : null;
    const balken = document2.getElementById("update-banner");
    const text = document2.getElementById("update-banner-text");
    const jetzt = document2.getElementById("update-banner-now");
    const spaeter = document2.getElementById("update-banner-later");
    if (!build || !BUILD_MUSTER.test(build) || !balken || !text) return null;
    const probe = createProbe({ url: "build.json", build, fetcher });
    let zustand = null;
    let pruefungLaeuft = false;
    let timer = null;
    let ziel = null;
    const sagen = (schluessel, werte = {}) => Object.entries(werte).reduce((satz, [name, wert]) => satz.replace(`{${name}}`, String(wert)), TEXTE[schluessel] || "");
    function sperreAktualisieren() {
      if (!document2.body) return;
      const afk = document2.getElementById("afk-popup");
      const offen = !balken.hidden || afk && !afk.hidden;
      document2.body.classList.toggle("fenster-offen", Boolean(offen));
    }
    function zeichnen() {
      const stand = document2.getElementById("update-banner-stand");
      if (stand) stand.textContent = `AKTUELL ${build}`;
      if (!zustand) {
        balken.hidden = true;
        sperreAktualisieren();
        return;
      }
      balken.hidden = false;
      sperreAktualisieren();
      if (zustand.art === "veraltet") {
        const gruende = zustand.blocker || [];
        text.textContent = gruende.length ? sagen("wartet", { grund: gruende.map((g) => GRUND[g] || g).join(", ") }) : sagen("verfuegbar", { build: zustand.build });
        text.className = "popup-text text-yellow-400";
        jetzt.hidden = gruende.length > 0;
      } else if (zustand.art === "laedt") {
        text.textContent = sagen("laedt");
        text.className = "popup-text text-yellow-400 animate-pulse";
        jetzt.hidden = true;
      } else if (zustand.art === "aktuell") {
        balken.hidden = true;
        sperreAktualisieren();
        return;
      } else {
        text.textContent = sagen("unerreichbar");
        text.className = "popup-text text-green-700";
        jetzt.hidden = true;
      }
      if (spaeter) {
        spaeter.hidden = zustand.art !== "veraltet" && zustand.art !== "unerreichbar";
        spaeter.textContent = TEXTE.spaeter;
      }
      if (jetzt) jetzt.textContent = TEXTE.jetzt;
    }
    function neuLaden(zielBuild) {
      if (!BUILD_MUSTER.test(zielBuild)) return false;
      const adresse = new URL(window2.location.href);
      adresse.searchParams.set("_pb_auf", zielBuild);
      adresse.searchParams.set("_pb_von", build);
      adresse.searchParams.set("_pb_nonce", String(Date.now()));
      zustand = { art: "laedt" };
      zeichnen();
      replace(adresse.href);
      return true;
    }
    function geladenPruefen() {
      const adresse = new URL(window2.location.href);
      const auf = adresse.searchParams.get("_pb_auf");
      const von = adresse.searchParams.get("_pb_von");
      const versuch = auf === build && BUILD_MUSTER.test(von || "") && von !== build;
      if (versuch) zustand = null;
      if (auf !== null || von !== null || adresse.searchParams.has("_pb_nonce")) {
        adresse.searchParams.delete("_pb_auf");
        adresse.searchParams.delete("_pb_von");
        adresse.searchParams.delete("_pb_nonce");
        try {
          window2.history.replaceState(window2.history.state, "", adresse.href);
        } catch {
        }
      }
      zeichnen();
      return versuch;
    }
    async function pruefen() {
      if (pruefungLaeuft) return false;
      pruefungLaeuft = true;
      try {
        const ergebnis = await probe();
        if (zustand && zustand.art === "laedt") return false;
        if (ergebnis.art === "aktuell") {
          zustand = null;
          zeichnen();
          return false;
        }
        if (ergebnis.art === "veraltet") {
          const blocker = updateBlockers();
          zustand = { art: "veraltet", build: ergebnis.build, blocker };
          ziel = ergebnis.build;
          zeichnen();
          return true;
        }
        zustand = { art: "unerreichbar" };
        zeichnen();
        return false;
      } finally {
        pruefungLaeuft = false;
      }
    }
    function beiSichtbarkeit() {
      if (document2.visibilityState !== "hidden") void pruefen();
    }
    function beiSeitenRueckkehr(event) {
      if (event.persisted) beiSichtbarkeit();
    }
    function start() {
      if (!geladenPruefen()) void pruefen();
      timer = window2.setInterval(() => void pruefen(), 6e4);
      document2.addEventListener("visibilitychange", beiSichtbarkeit);
      window2.addEventListener("pageshow", beiSeitenRueckkehr);
    }
    function stop() {
      if (timer !== null) window2.clearInterval(timer);
      timer = null;
      document2.removeEventListener("visibilitychange", beiSichtbarkeit);
      window2.removeEventListener("pageshow", beiSeitenRueckkehr);
    }
    if (jetzt) jetzt.onclick = () => {
      if (!ziel || !zustand || zustand.art !== "veraltet") return;
      const blocker = updateBlockers();
      if (blocker.length) {
        zustand = { ...zustand, blocker };
        zeichnen();
        return;
      }
      neuLaden(ziel);
    };
    if (spaeter) spaeter.onclick = () => {
      if (zustand && zustand.art === "laedt") return;
      balken.hidden = true;
      sperreAktualisieren();
    };
    return Object.freeze({ start, stop, pruefen, get build() {
      return build;
    }, get zustand() {
      return zustand;
    } });
  }
  window.UI = window.UI || {};
  window.UI.updateUI = null;
  window.UI.starteUpdatePruefung = function() {
    if (UI.updateUI) return UI.updateUI;
    try {
      UI.updateUI = createUpdateUI({ document, window });
      if (UI.updateUI) UI.updateUI.start();
    } catch (e) {
      console.warn("Update-Pruefung nicht gestartet:", e && e.message);
    }
    return UI.updateUI;
  };
  window.UI.pruefeVersion = function(vonHand) {
    if (vonHand && typeof UI.schliesseMenue === "function") UI.schliesseMenue();
    const ui = UI.starteUpdatePruefung();
    if (!ui) {
      if (typeof UI.toast === "function") UI.toast("Update-Prüfung nicht verfügbar", "text-red-400");
      return;
    }
    if (vonHand && typeof UI.toast === "function") UI.toast("Prüfe Version...", "text-green-400");
    void ui.pruefen().then((veraltet) => {
      if (!vonHand || typeof UI.toast !== "function") return;
      if (veraltet) UI.toast("Neue Version gefunden - siehe Hinweis unten", "text-yellow-400");
      else if (!ui.zustand || ui.zustand.art === "aktuell") UI.toast("Du spielst die aktuelle Version", "text-green-400");
      else UI.toast("Version nicht erreichbar", "text-red-400");
    });
  };

  // src/ui/ui_afk.js
  var AFK_GRENZE = 15 * 60 * 1e3;
  var AFK_NACHLauf = 60 * 1e3;
  var TICK = 500;
  var UI_AFK = {
    // Wird beim Einloggen auf jetzt gesetzt, damit die Zeit nicht aus dem
    // Login-Bildschirm mitzaehlt.
    uhrStart: 0,
    fensterOffen: false,
    ticker: null,
    // Nur im Spiel: nicht auf dem Login-Bildschirm, nicht im Charakter-Menue.
    laeuft: function() {
      if (typeof Game === "undefined" || !Game.state) return false;
      const login = document.getElementById("login-screen");
      const loginWeg = login && (login.style.display === "none" || login.classList.contains("hidden"));
      const auth = typeof Network !== "undefined" && Network.myId;
      return Boolean(loginWeg && auth);
    },
    start: function() {
      this.uhrStart = Date.now();
      if (typeof UI !== "undefined") UI.lastInputTime = this.uhrStart;
      this.fensterSchliessen();
      if (this.ticker) return;
      this.ticker = setInterval(() => this.pruefen(), TICK);
    },
    stopp: function() {
      if (this.ticker) clearInterval(this.ticker);
      this.ticker = null;
      this.fensterSchliessen();
    },
    // Wird beim Zurueckkommen ins Spiel gerufen, nicht bei jedem Zug: sonst
    // zaehlt die AFK-Uhr nie hoch.
    meldeEingabe: function() {
      if (typeof UI !== "undefined") UI.lastInputTime = Date.now();
      if (this.fensterOffen) this.fensterSchliessen();
    },
    // Wie lange ist es her? In Millisekunden, nie negativ (eine Uhr kann
    // springen, wenn das Geraet schlaeft).
    stille: function() {
      const letzte = typeof UI !== "undefined" && UI.lastInputTime || this.uhrStart || Date.now();
      return Math.max(0, Date.now() - letzte);
    },
    // Bricht der Spieler das Fenster angetippt und die Zeit laeuft weiter?
    // Das Fenster rechnet mit einer festen Endzeit, damit Zaehler und Ablauf
    // nicht auseinanderlaufen, wenn die Pruefung mal spaeter kommt.
    pruefen: function() {
      if (typeof document === "undefined") return;
      if (!this.laeuft()) {
        if (this.fensterOffen) this.fensterSchliessen();
        return;
      }
      if (this.fensterOffen) {
        if (this.stille() < AFK_GRENZE) {
          this.fensterSchliessen();
          return;
        }
        this.fensterTick();
        return;
      }
      const stille = this.stille();
      if (stille >= AFK_GRENZE) {
        this.fensterZeigen(AFK_NACHLauf);
      }
    },
    // Ende der Nachfrist, in Millisekunden seit der Epoche. Einmal gesetzt,
    // aendert es sich nicht - sonst wuerde der Balken bei jeder Pruefung
    // springen, weil jede Pruefung die Stille neu misst.
    fensterZeigen: function(restMs) {
      const feld = this.feld();
      if (!feld) return;
      if (!this.fensterOffen) this.fristEnde = Date.now() + Math.max(0, restMs);
      this.fensterOffen = true;
      if (document.body) document.body.classList.add("fenster-offen");
      feld.hidden = false;
      const feldInnen = feld.querySelector(".popup-feld");
      if (feldInnen) {
        feldInnen.style.animation = "none";
        void feldInnen.offsetWidth;
        feldInnen.style.animation = "";
      }
      this.zaehlerZeichnen(restMs);
      const knopf = feld.querySelector("[data-afk-bleiben]");
      if (knopf && document.activeElement !== knopf) knopf.focus();
    },
    // Ein Takt des offenen Fensters: Zaehler und Balken nach der Endzeit.
    fensterTick: function() {
      const rest = Math.max(0, (this.fristEnde || 0) - Date.now());
      this.zaehlerZeichnen(rest);
      if (rest <= 0) this.ausloggen();
    },
    zaehlerZeichnen: function(restMs) {
      const feld = this.feld();
      if (!feld) return;
      const sekunden = Math.max(0, Math.ceil(restMs / 1e3));
      const zaehler = feld.querySelector("[data-afk-zaehler]");
      if (zaehler) zaehler.textContent = `${String(Math.floor(sekunden / 60))}:${String(sekunden % 60).padStart(2, "0")}`;
      const balken = feld.querySelector("[data-afk-balken]");
      if (balken) balken.style.width = `${Math.max(0, Math.min(100, restMs / AFK_NACHLauf * 100))}%`;
    },
    fensterSchliessen: function() {
      const feld = this.feld();
      if (feld) feld.hidden = true;
      this.fensterOffen = false;
      this.fristEnde = null;
      const update = document.getElementById("update-banner");
      if (document.body && !(update && !update.hidden)) {
        document.body.classList.remove("fenster-offen");
      }
    },
    ausloggen: function() {
      this.fensterSchliessen();
      if (this.ticker) clearInterval(this.ticker);
      this.ticker = null;
      if (typeof UI !== "undefined" && typeof UI.logout === "function") {
        UI.logout("AFK: ZEITÜBERSCHREITUNG");
      }
    },
    // Das Fenster entsteht beim ersten Bedarf und bleibt danach im DOM.
    // Kein innerHTML bei jedem Tick: das wuerde die Animation und den Fokus
    // jede halbe Sekunde zerreissen.
    feld: function() {
      let el = document.getElementById("afk-popup");
      if (el || typeof document === "undefined" || !document.body) return el;
      el = document.createElement("div");
      el.id = "afk-popup";
      el.className = "popup-mitte";
      el.hidden = true;
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-labelledby", "afk-popup-titel");
      el.innerHTML = `
            <div class="popup-feld">
                <div class="popup-titel" id="afk-popup-titel">BIST DU NOCH DA?</div>
                <div class="popup-text">Keine Eingabe seit 15 Minuten.</div>
                <div class="popup-text" style="margin-top:.35rem">
                    In <span data-afk-zaehler class="text-yellow-400">1:00</span> wirst du abgemeldet.
                </div>
                <div style="height:6px;background:#0f1f0f;border:1px solid #14532d;margin-top:.7rem">
                    <div data-afk-balken style="height:100%;width:100%;background:#39ff14;transition:width .45s linear"></div>
                </div>
                <div class="popup-knoepfe">
                    <button type="button" data-afk-bleiben class="action-button">ICH BIN DA</button>
                </div>
                <div class="popup-zeile" style="margin-top:.7rem">
                    <span>VAULT-TEC // SITZUNGSSCHUTZ</span><span>15 MIN</span>
                </div>
            </div>`;
      document.body.appendChild(el);
      const bleiben = el.querySelector("[data-afk-bleiben]");
      if (bleiben) {
        bleiben.onclick = (e) => {
          if (e) {
            e.preventDefault();
            e.stopPropagation();
          }
          this.meldeEingabe();
        };
      }
      return el;
    }
  };
  window.UI = window.UI || {};
  window.AFK = UI_AFK;
  window.UI.starteAfkSchutz = function() {
    UI_AFK.start();
  };
  window.UI.stoppeAfkSchutz = function() {
    UI_AFK.stopp();
  };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { UI_AFK, AFK_GRENZE, AFK_NACHLauf };
  }

  // src/ui/ui_tutorial.js
  function sichtbar(id7) {
    const el = document.getElementById(id7);
    if (!el || el.hidden) return false;
    return el.style.display !== "none" && !el.classList.contains("hidden");
  }
  var SCHRITTE = [
    {
      id: "willkommen",
      titel: "VAULT-TEC ORIENTIERUNG",
      text: "Willkommen im Ödland. Ich zeige dir die ersten Griffe - das dauert zwei Minuten.",
      ziel: null,
      weiter: "LOS GEHT'S",
      pruefung: null
    },
    {
      id: "karte",
      titel: "DIE KARTE",
      text: "Bewege dich am Desktop mit WASD oder den Pfeiltasten. Auf dem Handy: Finger auf den Spielbereich legen, halten und in die gewünschte Richtung ziehen. Oben steht dein Sektor.",
      ziel: "#game-canvas",
      weiter: "VERSTANDEN",
      // Wirklich bewegt: die Position hat sich seit dem Start geaendert.
      pruefung: () => {
        if (typeof Game === "undefined" || !Game.state || !Game.state.player) return false;
        const start = Game.state.tutorialStartPlayer;
        if (!start) return true;
        return Math.abs(Game.state.player.x - start.x) + Math.abs(Game.state.player.y - start.y) >= 1;
      }
    },
    {
      id: "menue",
      titel: "DAS MENÜ",
      text: "Oben rechts das Menü (drei Striche). Dahinter liegen Inventar, Charakter, Aufgaben und das Handbuch.",
      ziel: "#btn-menu-toggle",
      weiter: "MENÜ ÖFFNEN",
      oeffnet: "toggleMenu",
      pruefung: () => sichtbar("main-nav")
    },
    {
      id: "inventar",
      titel: "DEIN ZEUG",
      text: "Im Inventar liegen Stimpacks und Munition. Ein Stimpack heilt. In der Welt findest du gelegentlich Brunnen und Pfützen: Bewege dich dagegen und bestätige TRINKEN. Das heilt, verursacht aber bei jedem Schluck RAD.",
      ziel: "#btn-inv",
      weiter: "INVENTAR ÖFFNEN",
      // 'inventory', nicht 'inv': das Template heisst templates/inventory.html.
      oeffnet: "switchView",
      oeffnetArg: "inventory",
      menueZu: true,
      pruefung: () => typeof Game !== "undefined" && Game.state && Game.state.view === "inventory"
    },
    {
      id: "aufgaben",
      titel: "AUFGABEN",
      text: "Hier stehen deine Missionen und dein Tutorial-Fortschritt. Mit ESC kommst du am Desktop zurück zum Spielbild; mobil mit SCHLIESSEN.",
      ziel: "#btn-quests",
      weiter: "AUFGABEN ÖFFNEN",
      oeffnet: "switchView",
      oeffnetArg: "quests",
      menueZu: true,
      pruefung: () => typeof Game !== "undefined" && Game.state && Game.state.view === "quests"
    },
    {
      id: "kampf",
      titel: "GEFAHR",
      text: "Gegner erscheinen zufällig, wenn du dich im Ödland bewegst. Zurück zum Spielbild: ESC oder SCHLIESSEN. Im Kampf wählst du ein Ziel und drückst FEUER.",
      ziel: "#game-canvas",
      weiter: "ALLES KLAR",
      // Die Mission bleibt offen, bis ein Kampf erlebt wurde. Pausieren ist
      // jederzeit moeglich, damit niemand im Tutorial festhaengt.
      pruefung: () => typeof Game !== "undefined" && Game.state && (Game.state.kills > 0 || Game.state.view === "combat")
    },
    {
      id: "fertig",
      titel: "RAUS INS ÖDLAND",
      text: "Dein Zelt-Bausatz liegt im Inventar. Im Ödland baust du ihn kostenlos über das Zelt-Symbol auf; beim Abbau bleibt er erhalten. Im Handbuch steht der Rest.",
      ziel: null,
      weiter: "FERTIG",
      pruefung: null
    }
  ];
  var TUTORIAL = {
    index: 0,
    offen: false,
    beobachter: null,
    zeigerHorcher: null,
    aktionLaeuft: false,
    generation: 0,
    schrittAusSpielstand: function() {
      const n = Game.state.tutorialSchritt;
      return Number.isInteger(n) && n >= 0 && n < SCHRITTE.length ? n : 0;
    },
    missionsstand: function() {
      if (typeof Game === "undefined" || !Game.state) return null;
      const fertig = Game.state.tutorial === "fertig";
      const index = fertig ? SCHRITTE.length : this.schrittAusSpielstand();
      return {
        fertig,
        erledigt: index,
        gesamt: SCHRITTE.length,
        titel: fertig ? "" : SCHRITTE[index].titel
      };
    },
    vielleichtStarten: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (typeof Game === "undefined" || !Game.state || Game.state.tutorial !== "laeuft") return false;
      return this.zeigen(this.schrittAusSpielstand());
    },
    start: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (typeof Game === "undefined" || !Game.state) return false;
      const neuerDurchlauf = !["laeuft", "pausiert"].includes(Game.state.tutorial);
      if (neuerDurchlauf) {
        Game.state.tutorialSchritt = 0;
        Game.state.tutorialStartPlayer = Game.state.player ? { x: Game.state.player.x, y: Game.state.player.y } : null;
      }
      Game.state.tutorial = "laeuft";
      this.zeigen(this.schrittAusSpielstand());
      if (typeof Game.saveGame === "function") Game.saveGame();
      return true;
    },
    ausblenden: function() {
      this.generation++;
      this.aktionLaeuft = false;
      this.offen = false;
      this.beobachterAbstellen();
      const feld = this.feld();
      if (feld) feld.hidden = true;
      const zeiger = document.getElementById("tutorial-zeiger");
      if (zeiger) zeiger.remove();
    },
    pausieren: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      this.ausblenden();
      if (typeof Game !== "undefined" && Game.state && Game.state.tutorial !== "fertig") {
        Game.state.tutorial = "pausiert";
        if (typeof Game.saveGame === "function") Game.saveGame();
        if (typeof UI !== "undefined" && UI.renderQuests) UI.renderQuests();
      }
    },
    beenden: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      this.ausblenden();
      if (typeof Game !== "undefined" && Game.state) {
        Game.state.tutorial = "fertig";
        Game.state.tutorialSchritt = SCHRITTE.length;
        if (typeof Game.saveGame === "function") Game.saveGame();
        if (typeof UI !== "undefined" && UI.renderQuests) UI.renderQuests();
      }
    },
    // Das Feld entsteht beim ersten Bedarf und bleibt. Kein innerHTML pro Tick:
    // das wuerde Fokus und Animation jede Sekunde zerreissen.
    feld: function() {
      let el = document.getElementById("tutorial-feld");
      if (el || typeof document === "undefined" || !document.body) return el;
      el = document.createElement("div");
      el.id = "tutorial-feld";
      el.hidden = true;
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = `
      <div class="tut-kopf">
        <span class="tut-schritt" data-tut-schritt>1/7</span>
        <span class="tut-titel" data-tut-titel></span>
        <button type="button" class="tut-zu" data-tut-ueberspringen title="Tutorial pausieren" aria-label="Tutorial pausieren">✕</button>
      </div>
      <div class="tut-text" data-tut-text></div>
      <div class="tut-fuss">
        <span class="tut-warten" data-tut-warten hidden>WARTE AUF DICH...</span>
        <button type="button" class="action-button tut-weiter" data-tut-weiter></button>
      </div>`;
      (document.getElementById("main-content") || document.body).appendChild(el);
      el.querySelector("[data-tut-weiter]").onclick = () => this.weiter();
      el.querySelector("[data-tut-ueberspringen]").onclick = () => this.pausieren();
      return el;
    },
    zeigen: function(index) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const schritt = SCHRITTE[index];
      if (!schritt) return this.beenden();
      this.generation++;
      this.aktionLaeuft = false;
      this.index = index;
      this.offen = true;
      if (typeof Game !== "undefined" && Game.state && Game.state.tutorialSchritt !== index) {
        Game.state.tutorialSchritt = index;
        if (typeof Game.saveGame === "function") Game.saveGame();
      }
      if (typeof UI !== "undefined" && UI.renderQuests) UI.renderQuests();
      const feld = this.feld();
      if (!feld) return false;
      feld.hidden = false;
      feld.querySelector("[data-tut-schritt]").textContent = `${index + 1}/${SCHRITTE.length}`;
      feld.querySelector("[data-tut-titel]").textContent = schritt.titel;
      feld.querySelector("[data-tut-text]").textContent = schritt.text;
      const weiter = feld.querySelector("[data-tut-weiter]");
      const warten = feld.querySelector("[data-tut-warten]");
      const erledigt = !schritt.pruefung || schritt.pruefung();
      weiter.textContent = schritt.weiter;
      if (schritt.oeffnet || !schritt.pruefung || erledigt) {
        weiter.hidden = false;
        warten.hidden = true;
      } else {
        weiter.hidden = true;
        warten.hidden = false;
      }
      this.zeigerSetzen(schritt.ziel);
      this.beobachterAbstellen();
      if (schritt.pruefung) this.beobachter = setInterval(() => this.pruefen(), 400);
      return true;
    },
    // Laeuft im Takt, solange ein Schritt auf eine Handlung wartet.
    pruefen: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const schritt = SCHRITTE[this.index];
      if (!this.offen || this.aktionLaeuft || !schritt || !schritt.pruefung) return;
      if (!schritt.pruefung()) return;
      this.beobachterAbstellen();
      const feld = this.feld();
      if (!feld) return;
      const weiter = feld.querySelector("[data-tut-weiter]");
      const warten = feld.querySelector("[data-tut-warten]");
      if (weiter) weiter.hidden = false;
      if (warten) warten.hidden = true;
    },
    weiter: function() {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const schritt = SCHRITTE[this.index];
      if (!schritt) return this.beenden();
      if (!this.offen || this.aktionLaeuft) return false;
      if (schritt.oeffnet && typeof UI !== "undefined" && UI[schritt.oeffnet]) {
        const schonDa = schritt.oeffnet === "toggleMenu" ? sichtbar("main-nav") : schritt.pruefung ? schritt.pruefung() : false;
        if (!schonDa) {
          if (schritt.menueZu) {
            const nav = document.getElementById("main-nav");
            if (nav && sichtbar("main-nav")) UI.toggleMenu();
          }
          this.aktionLaeuft = true;
          const generation = this.generation;
          const spielstand = Game.state;
          const walkGeneration = window.CoopWalkActionGuard?.generation();
          const nochAktuell = () => this.offen && this.generation === generation && Game.state === spielstand && !window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation() === walkGeneration;
          const feld = this.feld();
          if (feld) {
            feld.querySelector("[data-tut-weiter]").hidden = true;
            feld.querySelector("[data-tut-warten]").hidden = false;
          }
          this.beobachterAbstellen();
          setTimeout(async () => {
            if (!nochAktuell()) return;
            try {
              const da = schritt.oeffnet === "toggleMenu" ? sichtbar("main-nav") : schritt.pruefung ? schritt.pruefung() : false;
              if (!da) await UI[schritt.oeffnet](schritt.oeffnetArg);
            } catch (e) {
              console.error(e);
            }
            if (!nochAktuell()) return;
            this.aktionLaeuft = false;
            if (!schritt.pruefung || schritt.pruefung()) {
              this.weiter();
            } else {
              feld.querySelector("[data-tut-weiter]").hidden = false;
              feld.querySelector("[data-tut-warten]").hidden = true;
              this.beobachter = setInterval(() => this.pruefen(), 400);
            }
          }, 0);
          return true;
        }
      }
      if (schritt.menueZu && sichtbar("main-nav") && typeof UI !== "undefined" && UI.toggleMenu) {
        UI.toggleMenu();
      }
      if (schritt.pruefung && !schritt.pruefung()) return false;
      const naechster = this.index + 1;
      if (naechster >= SCHRITTE.length) return this.beenden();
      this.beobachterAbstellen();
      return this.zeigen(naechster);
    },
    beobachterAbstellen: function() {
      if (this.beobachter) clearInterval(this.beobachter);
      this.beobachter = null;
    },
    // Der Zeiger: ein Rahmen um das Ziel-Element. Kein Overlay darueber - der
    // Spieler muss klicken koennen (pointer-events: none im CSS).
    //
    // Drei Faelle, in denen es KEINEN Rahmen gibt - und das ist richtig so:
    //   Ziel fehlt      (z.B. Canvas in einer Umgebung ohne 2D-Kontext)
    //   Ziel versteckt  (der Menue-Punkt, solange das Menue zu ist)
    //   Ziel ohne Masse (Breite oder Hoehe 0)
    // Ein Rahmen um nichts ist schlimmer als kein Rahmen.
    zeigerSetzen: function(selektor) {
      let zeiger = document.getElementById("tutorial-zeiger");
      const ziel = selektor && document.querySelector(selektor);
      const r = ziel ? ziel.getBoundingClientRect() : null;
      const passt = r && r.width > 8 && r.height > 8 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
      if (!passt) {
        if (zeiger) zeiger.remove();
        return;
      }
      if (!zeiger) {
        zeiger = document.createElement("div");
        zeiger.id = "tutorial-zeiger";
        document.body.appendChild(zeiger);
      }
      Object.assign(zeiger.style, {
        left: `${r.left - 4}px`,
        top: `${r.top - 4}px`,
        width: `${r.width + 8}px`,
        height: `${r.height + 8}px`
      });
    }
  };
  if (typeof window !== "undefined" && !window.__tutZeigerHorcher) {
    window.__tutZeigerHorcher = true;
    const nachfuehren = () => {
      if (!TUTORIAL.offen) return;
      const s = SCHRITTE[TUTORIAL.index];
      if (s) TUTORIAL.zeigerSetzen(s.ziel);
    };
    window.addEventListener("resize", nachfuehren);
    window.addEventListener("scroll", nachfuehren, true);
  }
  window.UI = window.UI || {};
  window.Tutorial = TUTORIAL;
  window.UI.starteTutorial = function() {
    if (window.CoopWalkActionGuard?.isBlocked()) return false;
    if (typeof UI !== "undefined" && typeof UI.schliesseMenueUndUnterfenster === "function") {
      UI.schliesseMenueUndUnterfenster();
    } else if (typeof UI !== "undefined" && UI.els && UI.els.navMenu) {
      UI.els.navMenu.classList.add("hidden");
      UI.els.navMenu.style.display = "none";
    }
    return TUTORIAL.start();
  };
  window.UI.tutorialVielleicht = function() {
    return TUTORIAL.vielleichtStarten();
  };
  window.UI.tutorialNachWarnung = function() {
    if (typeof Game === "undefined" || !Game.state) return false;
    if (Game.state.tutorial === "fertig") return false;
    if (Game.state.tutorial === "laeuft") return TUTORIAL.vielleichtStarten();
    if (!Game.state.kills && !Game.state.visitedCount && TUTORIAL.start()) return true;
    return false;
  };

  // src/ui/ui_navigation.js
  window.GameData = window.GameData || {};
  var FELDER = 50;
  function peilung(dx, dy) {
    const grad = Math.atan2(dx, -dy) * 180 / Math.PI;
    return (grad + 360) % 360;
  }
  function himmelsrichtung(grad) {
    const richtungen = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
    return richtungen[Math.round(grad / 45) % 8];
  }
  function entfernung(von, nach) {
    const dx = (nach.x - von.x) * FELDER;
    const dy = (nach.y - von.y) * FELDER;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function klickZuSektor(px, py, mapState, mapW, mapH) {
    const s = mapState.scale;
    const globalX = (px - mapState.offsetX) / s;
    const globalY = (py - mapState.offsetY) / s;
    const sektorX = Math.floor(globalX / mapW);
    const sektorY = Math.floor(globalY / mapH);
    const feldX = Math.floor(globalX) - sektorX * mapW;
    const feldY = Math.floor(globalY) - sektorY * mapH;
    return { sektorX, sektorY, feldX, feldY };
  }
  window.Navigation = {
    FELDER,
    peilung,
    himmelsrichtung,
    entfernung,
    klickZuSektor,
    // Der aktuelle Stand. `null`, solange kein Ziel gesetzt ist.
    // Zahlen werden normiert: alte Spielstaende koennen Sektor-Koordinaten als
    // String tragen, und `"4" + 0.5` waere `"40.5"` statt `4.5`.
    stand: function() {
      if (typeof Game === "undefined" || !Game.state || !Game.state.nav) return null;
      const roh = Game.state.nav;
      const x = Number(roh.x);
      const y = Number(roh.y);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      if (roh.x !== x || roh.y !== y) {
        roh.x = x;
        roh.y = y;
      }
      return roh;
    },
    // Setzt das Ziel. Das ist die einzige Stelle, die Game.state.nav schreibt -
    // damit es keinen zweiten Weg gibt, der die Form anders fuellt.
    setzen: function(sektorX, sektorY) {
      if (typeof Game === "undefined" || !Game.state) return null;
      const x = Number(sektorX);
      const y = Number(sektorY);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const ziel = { x, y, gesetzt: Date.now() };
      Game.state.nav = ziel;
      if (typeof Game.saveGame === "function") Game.saveGame();
      return ziel;
    },
    loeschen: function() {
      if (typeof Game === "undefined" || !Game.state) return;
      Game.state.nav = null;
      if (typeof Game.saveGame === "function") Game.saveGame();
      this.aktualisiere();
    },
    // Ermittelt fuer eine Quest (falls sie einen festen Ziel-Sektor hat) die
    // Sektor-Koordinate `{x, y}`. Orts-Quests tragen `target: "3,3"`; Stadt-,
    // Vault- oder Geisterstadt-Ziele koennen auch aus `def.navTarget` oder
    // `WorldGen.locations` stammen (inkl. Bau-/Werkbank-Quests in der Stadt).
    // Sammel-/Jagd-Quests ohne Ortsbezug liefern `null`.
    zielAusQuest: function(qId) {
      if (!qId || typeof Game === "undefined" || !Game.questDefs) return null;
      const liste = Array.isArray(Game.questDefs) ? Game.questDefs : Object.values(Game.questDefs);
      const def = liste.find((d) => d && d.id === qId);
      if (!def) return null;
      const loeseOrt = (ort) => {
        if (typeof ort !== "string") return null;
        if (/^\s*\d+\s*,\s*\d+\s*$/.test(ort)) {
          const [sx, sy] = ort.split(",").map((t) => parseInt(t.trim(), 10));
          if (Number.isFinite(sx) && Number.isFinite(sy)) return { x: sx, y: sy };
        }
        if (typeof WorldGen !== "undefined" && WorldGen.locations) {
          if (ort === "city" && WorldGen.locations.city) {
            return { x: Number(WorldGen.locations.city.x), y: Number(WorldGen.locations.city.y) };
          }
          if (ort === "vault" && WorldGen.locations.vault) {
            return { x: Number(WorldGen.locations.vault.x), y: Number(WorldGen.locations.vault.y) };
          }
          if (ort === "ghostTown" && WorldGen.locations.ghostTown) {
            return { x: Number(WorldGen.locations.ghostTown.x), y: Number(WorldGen.locations.ghostTown.y) };
          }
        }
        if (Game.state && Array.isArray(Game.state.worldPOIs)) {
          const typ = ort === "city" ? "C" : ort === "vault" ? "V" : ort === "ghostTown" ? "G" : null;
          const poi = typ ? Game.state.worldPOIs.find((p) => p && p.type === typ) : null;
          if (poi && Number.isFinite(Number(poi.x)) && Number.isFinite(Number(poi.y))) {
            return { x: Number(poi.x), y: Number(poi.y) };
          }
        }
        return null;
      };
      const direkt = loeseOrt(def.target) || loeseOrt(def.navTarget);
      if (direkt) return direkt;
      const text = `${def.title || ""} ${def.desc || ""}`.toLowerCase();
      if (/(geisterstadt|nebel)/.test(text)) {
        return loeseOrt("ghostTown");
      }
      if (/(werkbank|rusty springs|\bstadt\b|händler|klinik)/.test(text)) {
        return loeseOrt("city");
      }
      return null;
    },
    // Position des Spielers als Sektor-Koordinate. Der Spieler steht in einem
    // Sektor auf einem Feld; fuer die Peilung zaehlt das Feld mit, sonst
    // springt die Nadel in 50er-Schritten.
    _spieler: function() {
      if (typeof Game === "undefined" || !Game.state || !Game.state.sector) return null;
      const sx = Number(Game.state.sector.x) || 0;
      const sy = Number(Game.state.sector.y) || 0;
      const px = Number(Game.state.player && Game.state.player.x) || 0;
      const py = Number(Game.state.player && Game.state.player.y) || 0;
      return { x: sx + px / FELDER, y: sy + py / FELDER };
    },
    // Peilung, Richtung und Entfernung zum Ziel. `null`, wenn kein Ziel oder
    // kein Spieler da ist.
    richtung: function() {
      const ziel = this.stand();
      const spieler = this._spieler();
      if (!ziel || !spieler) return null;
      const zx = ziel.x + 0.5;
      const zy = ziel.y + 0.5;
      const dx = (zx - spieler.x) * FELDER;
      const dy = (zy - spieler.y) * FELDER;
      const grad = peilung(dx, dy);
      return {
        grad,
        himmel: himmelsrichtung(grad),
        felder: Math.round(Math.sqrt(dx * dx + dy * dy)),
        sektoren: Math.round(Math.sqrt((zx - spieler.x) ** 2 + (zy - spieler.y) ** 2) * 10) / 10,
        dx,
        dy,
        ziel
      };
    },
    // Ist das Ziel erreicht? Ein Sektor ist 50 Felder breit, also gilt der
    // gleiche Sektor als angekommen.
    angekommen: function() {
      const ziel = this.stand();
      if (!ziel || typeof Game === "undefined" || !Game.state || !Game.state.sector) return false;
      return Number(Game.state.sector.x) === ziel.x && Number(Game.state.sector.y) === ziel.y;
    },
    // Zeichnet die Nadel in das Element `#nav-pfeil`. Das Ziel ist ein
    // Canvas mit fester Groesse 44x44; gezeichnet wird bei jedem Aufruf neu.
    //
    // Der Aufruf kommt aus UI.update(), also nach jedem Zug - die Nadel dreht
    // sich damit, sobald sich die Richtung aendert.
    // Die Sektor-Anzeige traegt das Ziel mit: "[3,4] ▸ [7,2]". Ohne das
    // muesste man raten, wohin die Nadel daneben zeigt.
    anzeigeAktualisieren: function() {
      const el = document.getElementById("val-sector-display");
      if (!el || typeof Game === "undefined" || !Game.state) return;
      const sx = Game.state.sector ? Game.state.sector.x : 0;
      const sy = Game.state.sector ? Game.state.sector.y : 0;
      const ziel = this.stand();
      const neu = ziel ? `🌍 [${sx},${sy}] <span class="text-[#39ff14]">▸ [${ziel.x},${ziel.y}]</span>` : `🌍 SEKTOR [${sx},${sy}]`;
      if (el.dataset.navStand !== neu) {
        el.dataset.navStand = neu;
        el.innerHTML = neu;
      }
      el.classList.remove("border-yellow-500");
    },
    aktualisiere: function() {
      this.anzeigeAktualisieren();
      const behaelter = document.getElementById("nav-pfeil");
      if (!behaelter) return;
      const info = this.richtung();
      if (!info) {
        behaelter.classList.add("hidden");
        behaelter.style.display = "none";
        const leer = behaelter.querySelector("[data-nav-text]");
        if (leer && leer.textContent) leer.textContent = "";
        return;
      }
      behaelter.classList.remove("hidden");
      behaelter.style.display = "flex";
      const fertig = this.angekommen();
      const cvs = behaelter.querySelector("canvas");
      const ctx = cvs && cvs.getContext ? cvs.getContext("2d") : null;
      if (ctx) {
        const w = cvs.width;
        const h = cvs.height;
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w / 2, h / 2);
        if (fertig) {
          ctx.strokeStyle = "#39ff14";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#39ff14";
          ctx.beginPath();
          ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.rotate(info.grad * Math.PI / 180);
          const r = Math.min(w, h) / 2 - 4;
          ctx.fillStyle = "#39ff14";
          ctx.strokeStyle = "#39ff14";
          ctx.shadowColor = "#39ff14";
          ctx.shadowBlur = 5;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r * 0.55, r * 0.45);
          ctx.lineTo(0, r * 0.15);
          ctx.lineTo(-r * 0.55, r * 0.45);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, r * 0.75);
          ctx.stroke();
          ctx.restore();
        }
      }
      const text = behaelter.querySelector("[data-nav-text]");
      if (text) {
        text.textContent = fertig ? "ZIEL" : `${info.himmel} ${info.sektoren}`;
      }
      behaelter.title = fertig ? "Ziel erreicht" : `Ziel: Sektor [${info.ziel.x}, ${info.ziel.y}] - ${info.himmel}, ${info.felder} Felder`;
      behaelter.classList.toggle("nav-angekommen", fertig);
    },
    // --- Karte: Marker setzen und bestaetigen -----------------------------
    // Der Marker, der auf der Karte gezeichnet wird (noch nicht bestaetigt).
    marker: null,
    // Wird vom Karten-Klick gerufen. Setzt den Marker und oeffnet das
    // Bestaetigungsfeld - aber nur, wenn der Klick kein Ziehen war.
    // `mapState` optional von aussen: die Karte haelt ihr eigenes Objekt fest
    // (Ereignis-Handler duerfen nicht von `UI.mapState` abhaengen, das beim
    // Neuaufbau ersetzt wird). Ohne Parameter wird UI.mapState genommen.
    markerSetzen: function(px, py, mapState) {
      if (typeof UI === "undefined" || typeof Game === "undefined") return null;
      const zustand = mapState || UI.mapState;
      if (!zustand) return null;
      const treffer = klickZuSektor(px, py, zustand, Game.MAP_W || FELDER, Game.MAP_H || FELDER);
      const { sektorX, sektorY } = treffer;
      const maxX = (Game.WORLD_W || 1) - 1;
      const maxY = (Game.WORLD_H || 1) - 1;
      if (sektorX < 0 || sektorX > maxX || sektorY < 0 || sektorY > maxY) {
        if (typeof UI.log === "function") UI.log("Ausserhalb der Karte", "text-green-700");
        return null;
      }
      this.marker = { x: sektorX, y: sektorY };
      if (UI.mapState) UI.mapState.needsRender = true;
      this.bestaetigungZeigen();
      return this.marker;
    },
    markerLoeschen: function() {
      this.marker = null;
      if (typeof UI !== "undefined" && UI.mapState) UI.mapState.needsRender = true;
    },
    bestaetigungZeigen: function() {
      const feld = document.getElementById("nav-bestaetigung");
      if (!feld || !this.marker) return;
      const spieler = this._spieler();
      const dx = (this.marker.x + 0.5 - (spieler ? spieler.x : 0)) * FELDER;
      const dy = (this.marker.y + 0.5 - (spieler ? spieler.y : 0)) * FELDER;
      const grad = peilung(dx, dy);
      const felder = Math.round(Math.sqrt(dx * dx + dy * dy));
      const himmel = himmelsrichtung(grad);
      const ziel = document.getElementById("nav-bestaetigung-ziel");
      const weg = document.getElementById("nav-bestaetigung-weg");
      if (ziel) ziel.textContent = `[${this.marker.x}, ${this.marker.y}]`;
      if (weg) weg.textContent = `${himmel} · ${felder} Felder · ${Math.round(grad)}°`;
      const schonDa = typeof Game !== "undefined" && Game.state && Game.state.sector && Number(Game.state.sector.x) === this.marker.x && Number(Game.state.sector.y) === this.marker.y;
      const knopf = document.getElementById("nav-bestaetigung-ok");
      if (knopf) knopf.textContent = schonDa ? "TROTZDEM SETZEN" : "ZIEL SETZEN";
      feld.classList.remove("hidden");
      feld.style.display = "flex";
    },
    bestaetigungVerstecken: function() {
      const feld = document.getElementById("nav-bestaetigung");
      if (feld) {
        feld.classList.add("hidden");
        feld.style.display = "none";
      }
    },
    // Der Knopf im Bestaetigungsfeld.
    bestaetigen: function() {
      if (!this.marker) return;
      const { x, y } = this.marker;
      this.setzen(x, y);
      this.bestaetigungVerstecken();
      this.marker = null;
      this.aktualisiere();
      if (typeof UI !== "undefined") {
        if (UI.mapState) UI.mapState.needsRender = true;
        if (typeof UI.updateLocationText === "function") {
          UI._lastLocUpdate = 0;
          UI.updateLocationText();
        }
        if (typeof UI.log === "function") UI.log(`Navigation: Sektor [${x}, ${y}]`, "text-[#39ff14]");
      }
    },
    verwerfen: function() {
      this.bestaetigungVerstecken();
      this.markerLoeschen();
    },
    // Zeichnet auf der Sektorkarte (#game-canvas) einen klaren Pip-Boy-
    // Richtungspfeil um die Spielerfigur, solange ein Ziel ausserhalb des
    // aktuellen Sektors aktiv ist. So sieht der Spieler die Richtung direkt am
    // Charakter und nicht nur oben neben der Sektor-Anzeige.
    zeichneSpielerPfeil: function(ctx, screenPx, screenPy) {
      if (!ctx) return;
      const info = this.richtung();
      if (!info || this.angekommen()) return;
      const abstand = 28;
      ctx.save();
      ctx.translate(screenPx, screenPy);
      ctx.rotate(info.grad * Math.PI / 180);
      ctx.strokeStyle = "rgba(57, 255, 20, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, abstand - 4, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx.stroke();
      ctx.fillStyle = "#39ff14";
      ctx.strokeStyle = "#021a02";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#39ff14";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(0, -(abstand + 7));
      ctx.lineTo(6.5, -(abstand - 4));
      ctx.lineTo(0, -(abstand - 1));
      ctx.lineTo(-6.5, -(abstand - 4));
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.stroke();
      ctx.restore();
    },
    // Zeichnet Marker und Ziellinie auf die Karte. Wird aus renderWorldMap
    // gerufen, direkt nach dem Spieler - damit die Linie unter dem Marker
    // liegt und der Marker ueber allem.
    zeichnen: function(ctx, mapState, felder) {
      if (typeof Game === "undefined" || !Game.state) return;
      const s = mapState.scale;
      const ox = mapState.offsetX;
      const oy = mapState.offsetY;
      const punkt = (sektorX, sektorY) => ({
        x: (sektorX * felder + felder / 2) * s + ox,
        y: (sektorY * felder + felder / 2) * s + oy
      });
      const ziel = this.stand();
      if (ziel) {
        const sx = Number(Game.state.sector.x) || 0;
        const sy = Number(Game.state.sector.y) || 0;
        const a = punkt(sx, sy);
        const b = punkt(ziel.x, ziel.y);
        ctx.save();
        ctx.strokeStyle = "rgba(57, 255, 20, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.setLineDash([]);
        this._kreuz(ctx, b.x, b.y, 11, "#39ff14", 2);
        ctx.restore();
      }
      if (this.marker) {
        const m = punkt(this.marker.x, this.marker.y);
        const puls = 1 + Math.sin(Date.now() / 180) * 0.12;
        this._kreuz(ctx, m.x, m.y, 13 * puls, "#ffd700", 2);
        ctx.save();
        ctx.strokeStyle = "rgba(255, 215, 0, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 20 * puls, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    },
    // Fadenkreuz mit Luecke in der Mitte - auf der Karte besser zu sehen als
    // ein gefuellter Punkt, der wie ein POI aussieht.
    _kreuz: function(ctx, x, y, r, farbe, dicke) {
      ctx.save();
      ctx.strokeStyle = farbe;
      ctx.lineWidth = dicke;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x - r * 0.35, y);
      ctx.moveTo(x + r * 0.35, y);
      ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r);
      ctx.lineTo(x, y - r * 0.35);
      ctx.moveTo(x, y + r * 0.35);
      ctx.lineTo(x, y + r);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = farbe;
      ctx.fill();
      ctx.restore();
    }
  };
  window.UI = window.UI || {};
  window.UI.oeffneNavigation = function() {
    const feld = document.getElementById("nav-eingabe");
    if (!feld) return;
    if (typeof this.schliesseMenueUndUnterfenster === "function") {
      this.schliesseMenueUndUnterfenster("nav-eingabe");
    }
    if (typeof this.haengeFensterEin === "function") this.haengeFensterEin(feld);
    if (typeof this._trapEigeneOverlays === "function") this._trapEigeneOverlays();
    if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = true;
    const ziel = Navigation.stand();
    const text = document.getElementById("nav-eingabe-stand");
    const sx = document.getElementById("nav-eingabe-x");
    const sy = document.getElementById("nav-eingabe-y");
    if (text) {
      if (ziel) {
        const info = Navigation.richtung();
        text.innerHTML = `AKTUELL: <span class="text-[#39ff14]">[${ziel.x}, ${ziel.y}]</span>` + (info ? ` · ${info.himmel} · ${info.felder} Felder` : "");
      } else {
        text.innerHTML = "KEIN ZIEL GESETZT";
      }
    }
    const vorlageX = ziel ? ziel.x : typeof Game !== "undefined" && Game.state && Game.state.sector ? Game.state.sector.x : 0;
    const vorlageY = ziel ? ziel.y : typeof Game !== "undefined" && Game.state && Game.state.sector ? Game.state.sector.y : 0;
    if (sx) sx.value = vorlageX;
    if (sy) sy.value = vorlageY;
    feld.classList.remove("hidden");
    feld.style.display = "flex";
    if (typeof this.refreshFocusables === "function") this.refreshFocusables();
    if (sx) {
      sx.focus();
      if (typeof sx.select === "function") sx.select();
    }
  };
  window.UI.schliesseNavigation = function() {
    const feld = document.getElementById("nav-eingabe");
    if (feld) {
      feld.classList.add("hidden");
      feld.style.display = "none";
    }
    if (typeof Game !== "undefined" && Game.state) Game.state.inDialog = false;
    if (typeof this.refreshFocusables === "function") this.refreshFocusables();
  };
  window.UI.setzeNavigation = function() {
    const sx = parseInt((document.getElementById("nav-eingabe-x") || {}).value, 10);
    const sy = parseInt((document.getElementById("nav-eingabe-y") || {}).value, 10);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) {
      if (typeof UI.log === "function") UI.log("Sektor unvollstaendig", "text-red-400");
      return;
    }
    const maxX = (typeof Game !== "undefined" && Game.WORLD_W ? Game.WORLD_W : 1) - 1;
    const maxY = (typeof Game !== "undefined" && Game.WORLD_H ? Game.WORLD_H : 1) - 1;
    if (sx < 0 || sx > maxX || sy < 0 || sy > maxY) {
      if (typeof UI.log === "function") UI.log(`Sektor [${sx}, ${sy}] liegt ausserhalb (0-${maxX} / 0-${maxY})`, "text-red-400");
      return;
    }
    Navigation.setzen(sx, sy);
    Navigation.aktualisiere();
    if (UI.mapState) UI.mapState.needsRender = true;
    if (typeof UI.updateLocationText === "function") {
      UI._lastLocUpdate = 0;
      UI.updateLocationText();
    }
    if (typeof UI.log === "function") UI.log(`Navigation: Sektor [${sx}, ${sy}]`, "text-[#39ff14]");
    UI.schliesseNavigation();
  };
  window.UI.loescheNavigation = function() {
    Navigation.loeschen();
    if (UI.mapState) UI.mapState.needsRender = true;
    if (typeof UI.updateLocationText === "function") {
      UI._lastLocUpdate = 0;
      UI.updateLocationText();
    }
    if (typeof UI.log === "function") UI.log("Navigation aufgehoben", "text-green-700");
    UI.schliesseNavigation();
  };
})();
