(() => {
  // src/data/data_core.js
  window.GameData = window.GameData || {};
  window.GameData.worldPois = {
    vault: { label: "Vault 101" },
    city: { label: "Rusty Springs" },
    oasis: { label: "Oase Neu-Arroyo" },
    citadel: { label: "Stahl-Zitadelle" },
    ghostTown: { label: "Geisterstadt" }
  };
  window.GameData.cities = [
    { id: "rusty_springs", name: "Rusty Springs", poiKey: "city" },
    { id: "new_arroyo", name: "Oase Neu-Arroyo", poiKey: "oasis" },
    { id: "steel_citadel", name: "Stahl-Zitadelle", poiKey: "citadel" }
  ];
  window.GameData.reputationRanks = [
    { min: 100, label: "EHRENBÜRGER", color: "text-yellow-300", shopFactor: 0.75, serviceFactor: 0.5, freeTravel: true },
    { min: 60, label: "VERBÜNDETER", color: "text-cyan-300", shopFactor: 0.82, serviceFactor: 0.5, freeTravel: true },
    { min: 25, label: "BEKANNTER", color: "text-[#39ff14]", shopFactor: 0.9, serviceFactor: 0.8, freeTravel: false },
    { min: 0, label: "FREMDER", color: "text-green-500", shopFactor: 1, serviceFactor: 1, freeTravel: false }
  ];
  window.GameData.companions = {
    rex: {
      id: "rex",
      name: "Rex (Ödland-Hund)",
      icon: "🐕",
      role: "Fährtenleser & Kampfhund",
      slotsBonus: 4,
      radWarnRadius: 4,
      hitBonus: 0,
      critBonus: 0,
      minDmg: 6,
      maxDmg: 12,
      crippleChance: 0.3,
      questId: "q_companion_dog",
      masteryQuestId: "q_loyalty_rex",
      stage3Perk: "Spürnase (+20% Chance auf Bonus-Beute nach Kampf)",
      masteryPerk: "Meister-Instinkt (+10% Bonus-Beute & +4% Krit)",
      desc: "+4 Inventar-Slots, warnt früh vor RAD-Wolken (4 Felder), 6–12 Biss-Folgeangriff (30% Verkrüppeln)."
    },
    ede: {
      id: "ede",
      name: "ED-E (Augenbot)",
      icon: "🛸",
      role: "Sensor-Drohne",
      slotsBonus: 4,
      radWarnRadius: 6,
      hitBonus: 6,
      critBonus: 0,
      minDmg: 8,
      maxDmg: 15,
      crippleChance: 0,
      questId: "q_companion_ed",
      masteryQuestId: "q_loyalty_ede",
      stage3Perk: "RobCo-Override (+1 Rateversuch beim Terminal-Hacking)",
      masteryPerk: "Energiefeld (+15 RAD-Resistenz & +10% Energiewaffen-DMG)",
      desc: "+4 Inventar-Slots, Weitbereichs-RAD-Warnung (6 Felder), +6% V.A.T.S.-Treffer, 8–15 Laser-Folgeangriff."
    },
    boone: {
      id: "boone",
      name: "Boone (Scharfschütze)",
      icon: "🎯",
      role: "Veteran-Schütze",
      slotsBonus: 3,
      radWarnRadius: 4,
      hitBonus: 3,
      critBonus: 5,
      minDmg: 12,
      maxDmg: 22,
      crippleChance: 0,
      critFollowChance: 0.25,
      questId: "q_companion_boone",
      masteryQuestId: "q_loyalty_boone",
      stage3Perk: "Scharfschützen-Auge (+8% V.A.T.S.-Kopftrefferchance)",
      masteryPerk: "Veteran-Auge (+8% Krit-Chance & +15% Kopftreffer-DMG)",
      desc: "+3 Inventar-Slots, RAD-Warnung, +5% Spieler-Krit, 12–22 Gewehr-Folgeangriff (25% Krit)."
    }
  };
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
    { id: "slugger", name: "Schläger", desc: "+10% Schaden im Nahkampf pro Stufe.", icon: "🏏", max: 5 },
    { id: "master_crafter", name: "Meister-Tüftler", desc: "+1 Bonus-Ausbeute beim Munitions-, Chem- & Koch-Craften sowie +1 Schrott (und ab Stufe 2 +1 Schraube) beim Zerlegen pro Stufe.", icon: "🔧", max: 3 },
    { id: "demolition_expert", name: "Sprengmeister", desc: "+25% Granatenschaden (Splitter, EMP, Blend) pro Stufe im V.A.T.S.", icon: "💣", max: 3 },
    { id: "night_stalker", name: "Nachtpirscher", desc: "+10% V.A.T.S.-Schaden & +4% Krit-Chance bei Nacht (20:00–06:00) pro Stufe.", icon: "🌙", max: 3 },
    { id: "caravan_favorite", name: "Karawanen-Liebling", desc: "-5% Einkaufspreise & +10% Verkaufspreise bei Händlern pro Stufe.", icon: "🐪", max: 3 }
  ];
  window.GameData.questDefs = [
    // HAUPT-MISSIONEN: AKT 1 (Überleben & Aufbruch)
    {
      id: "q_start",
      title: "Überleben 101",
      desc: "Das Ödland ist unerbittlich. Besiege 3 Rad-Kakerlaken in der Nähe von Vault 101.",
      type: "kill",
      target: "radRoach",
      amount: 3,
      minLvl: 1,
      reward: { xp: 50, caps: 25 }
    },
    {
      id: "q_backpack",
      title: "Der Packesel",
      desc: "Sammle Material (5× Schrottmetall, 2× Schrauben) und baue ein Rucksack-Gestell an der Werkbank in Rusty Springs.",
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
      desc: "Gerüchten zufolge gibt es eine befestigte Siedlung namens 'Rusty Springs'. Folge dem Kompass und betritt die Stadt.",
      type: "visit",
      target: "city",
      navTarget: "city",
      amount: 1,
      preReq: "q_backpack",
      minLvl: 1,
      reward: { xp: 150, caps: 50, items: [{ id: "stimpack", c: 2 }] }
    },
    {
      id: "q_visit_arroyo",
      title: "Die grüne Oase",
      desc: "Karawanen berichten von 'Oase Neu-Arroyo' – einer blühenden Hydroponik-Siedlung im Ödland. Entdecke und betritt die Oase.",
      type: "visit",
      target: "new_arroyo",
      navTarget: "oasis",
      amount: 1,
      preReq: "q_explore",
      minLvl: 2,
      reward: { xp: 240, caps: 120, items: [{ id: "stimpack", c: 2 }, { id: "radaway", c: 1 }] }
    },
    {
      id: "q_visit_citadel",
      title: "Bastion aus Stahl",
      desc: "Hoch im Sektor-Netz liegt die schwer befestigte 'Stahl-Zitadelle' voller Technik und Waffenmeister. Finde und betritt die Zitadelle.",
      type: "visit",
      target: "steel_citadel",
      navTarget: "citadel",
      amount: 1,
      preReq: "q_explore",
      minLvl: 4,
      reward: { xp: 380, caps: 200, items: [{ id: "mod_receiver_hardened", c: 1 }, { id: "ammo_cell", c: 15 }] }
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
    },
    {
      id: "q_supermart_raid",
      title: "Super-Duper-Plünderer",
      desc: "Durchsuche einen verfallenen Supermarkt (S), stelle dich den Gegnern in den Regalgängen, erreiche Ebene 3 und öffne die Tresor-Truhe.",
      type: "dungeon_clear",
      target: "market",
      amount: 1,
      minLvl: 2,
      reward: { xp: 320, caps: 180, items: [{ id: "stimpack", c: 2 }, { id: "ammo_10mm", c: 15 }] }
    },
    {
      id: "q_cave_crawler",
      title: "Schrecken der Tiefe",
      desc: "Erforsche die dunklen Felstunnel einer Höhle (H), wehre Skorpione und Mirelurks ab und plündere die Boss-Truhe auf Ebene 3.",
      type: "dungeon_clear",
      target: "cave",
      amount: 1,
      minLvl: 4,
      reward: { xp: 420, caps: 260, items: [{ id: "radaway", c: 2 }] }
    },
    {
      id: "q_tower_labyrinth",
      title: "Signal im Labyrinth",
      desc: "Dringe in das dunkle Wartungs-Labyrinth eines Funkturms (K) ein, finde den Weg durch die Gänge bis Ebene 3 und berge die Boss-Truhe.",
      type: "dungeon_clear",
      target: "tower",
      amount: 1,
      minLvl: 4,
      reward: { xp: 480, caps: 300, items: [{ id: "stealth_boy", c: 1 }, { id: "fusion_core", c: 1 }] }
    },
    {
      id: "q_bunker_breach",
      title: "Sturm auf den Militärbunker",
      desc: "Infiltriere einen schwer bewachten Militärbunker (A), schalte die Wachposten aus und räume auf Ebene 3 die Waffenkammer.",
      type: "dungeon_clear",
      target: "military",
      amount: 1,
      minLvl: 6,
      reward: { xp: 700, caps: 420, items: [{ id: "super_stimpack", c: 2 }, { id: "titanium", c: 2 }] }
    },
    {
      id: "q_weapon_mod",
      title: "Meisterbüchsenmacher",
      desc: "Rüste eine deiner Waffen an der Werkbank in Rusty Springs (Tab MODDEN) mit einem Waffen-Mod auf.",
      type: "weapon_mod",
      target: "any",
      navTarget: "city",
      amount: 1,
      minLvl: 2,
      reward: { xp: 220, caps: 150, items: [{ id: "screws", c: 4 }, { id: "mod_weighted_grip", c: 1 }] }
    },
    {
      id: "q_caravan_deal",
      title: "Geschäfte auf der Straße",
      desc: "Triff einen fahrenden Karawanen-Händler (N) im Ödland und handle mit ihm oder nutze seine Karawanen-Dienste.",
      type: "caravan",
      target: "any",
      amount: 1,
      minLvl: 2,
      reward: { xp: 180, caps: 140, items: [{ id: "stimpack", c: 1 }, { id: "lockpick", c: 2 }] }
    },
    {
      id: "q_protectron_scrap",
      title: "Altmetall unter Strom",
      desc: "Schalte 4 Protectrons in Supermärkten, Funktürmen oder Militärbunkern aus.",
      type: "kill",
      target: "protectron",
      amount: 4,
      minLvl: 4,
      reward: { xp: 380, caps: 240, items: [{ id: "circuit", c: 3 }, { id: "mod_scope", c: 1 }] }
    },
    {
      id: "q_cazador_sting",
      title: "Stich ins Wespennest",
      desc: "Erlege 4 giftige Cazadore in Wüste, Dschungel oder Sumpf.",
      type: "kill",
      target: "cazador",
      amount: 4,
      minLvl: 5,
      reward: { xp: 450, caps: 260, items: [{ id: "radaway", c: 2 }, { id: "super_stimpack", c: 1 }] }
    },
    // ANFÄNGER-, TUTORIAL-, MODDING- & BOSS-QUESTKETTE
    {
      id: "q_first_aid",
      title: "Erste Jagd",
      desc: "Besorge 2× Kakerlakenfleisch (von Rad-Kakerlaken) für deine ersten Vorräte im Ödland.",
      type: "collect",
      target: "meat_roach",
      amount: 2,
      minLvl: 1,
      reward: { xp: 40, caps: 25, items: [{ id: "stimpack", c: 1 }, { id: "ammo_10mm", c: 10 }] }
    },
    {
      id: "q_tutorial_gear",
      title: "Überlebenstraining: Feuer & Zelt",
      desc: "Schlage deinen Zelt-Bausatz im freien Ödland auf (Zelt-Symbol auf der Karte) und brate 1 Mahlzeit am Lagerfeuer.",
      type: "cook",
      target: "any",
      preReq: "q_first_aid",
      amount: 1,
      minLvl: 1,
      reward: { xp: 70, caps: 40, items: [{ id: "screws", c: 2 }, { id: "adhesive", c: 1 }] }
    },
    {
      id: "q_mod_craft",
      title: "Präzisionsoptik",
      desc: "Baue an der Werkbank ein Zielfernrohr oder erhandle eines bei einer fahrenden Karawane (N).",
      type: "collect",
      target: "mod_scope",
      navTarget: "city",
      preReq: "q_weapon_mod",
      amount: 1,
      minLvl: 2,
      reward: { xp: 260, caps: 180, items: [{ id: "mod_ext_mag", c: 1 }] }
    },
    {
      id: "q_mod_master",
      title: "Voll ausgestattetes Arsenal",
      desc: "Rüste eine Waffe gleichzeitig mit mindestens 2 Mods aus, um die Mod-Synergie freizuschalten.",
      type: "weapon_mod_multi",
      target: "2",
      navTarget: "city",
      preReq: "q_mod_craft",
      amount: 1,
      minLvl: 4,
      reward: { xp: 420, caps: 300, items: [{ id: "mod_receiver_hardened", c: 1 }] }
    },
    {
      id: "q_boss_hunter",
      title: "Wächter der Tiefe",
      desc: "Stelle dich auf Ebene 3 eines beliebigen Dungeons dem benannten Endboss und besiege ihn vor dem Öffnen der Tresor-Truhe.",
      type: "dungeon_boss",
      target: "any",
      preReq: "q_dungeon_dive",
      amount: 1,
      minLvl: 5,
      reward: { xp: 750, caps: 450, items: [{ id: "legendary_part", c: 1 }, { id: "super_stimpack", c: 1 }] }
    },
    // ÖDLAND-BEGLEITER (Rekrutierung über Quests)
    {
      id: "q_companion_dog",
      title: "Ein treuer Streuner",
      desc: "Ein verletzter Ödland-Hund streift bei Rusty Springs umher. Besorge 2× Hundefleisch (oder zeige dich gegen Wilde Hunde) und gewinne 'Rex' als Begleiter.",
      type: "kill",
      target: "wildDog",
      amount: 3,
      minLvl: 2,
      unlockCompanion: "rex",
      reward: { xp: 180, caps: 100, items: [{ id: "stimpack", c: 1 }] }
    },
    {
      id: "q_companion_ed",
      title: "Blechkumpel ED-E",
      desc: "Aktiviere eine abgestürzte Augenbot-Drohne mit 2× Schaltkreis und 1× Fusionskern, um 'ED-E' als Späher zu rekrutieren.",
      type: "collect_multi",
      reqItems: { circuit: 2, fusion_core: 1 },
      preReq: "q_companion_dog",
      minLvl: 4,
      unlockCompanion: "ede",
      reward: { xp: 340, caps: 180, items: [{ id: "ammo_cell", c: 10 }] }
    },
    {
      id: "q_companion_boone",
      title: "Der stille Schütze",
      desc: "Bezwinge die Raider-Plage (6 Raider), damit sich dir der Ex-Scharfschütze 'Boone' im Kampf anschließt.",
      type: "kill",
      target: "raider",
      amount: 6,
      preReq: "q_companion_dog",
      minLvl: 5,
      unlockCompanion: "boone",
      reward: { xp: 460, caps: 260, items: [{ id: "ammo_308", c: 15 }] }
    },
    // GEISTERSTADT (Mutanten, Relais & Boss)
    {
      id: "q_ghost_ghouls",
      title: "Schatten im Nebel",
      desc: "Leuchtende Nebel-Ghule streifen durch die Ruinen der Geisterstadt (G). Besiege 4 Ghule.",
      type: "kill",
      target: "ghoul",
      navTarget: "ghostTown",
      amount: 4,
      minLvl: 5,
      reward: { xp: 450, caps: 240, items: [{ id: "radaway", c: 2 }] }
    },
    {
      id: "q_ghost_mutants",
      title: "Mutanten der Ruinen",
      desc: "Verstrahlte Geister-Zentauren bewachen die Kreuzungen der Geisterstadt. Besiege 3 Zentauren.",
      type: "kill",
      target: "centaur",
      navTarget: "ghostTown",
      preReq: "q_ghost_ghouls",
      amount: 3,
      minLvl: 6,
      reward: { xp: 620, caps: 350, items: [{ id: "super_stimpack", c: 1 }, { id: "nuclear_mat", c: 2 }] }
    },
    {
      id: "q_ghost_beacon",
      title: "Relais im Sperrgebiet",
      desc: "Betritt das Zentrum der Geisterstadt (G) und hacke das Stimmen-Terminal, um die alten Notsignale zu entschlüsseln.",
      type: "ghost_action",
      target: "terminal",
      navTarget: "ghostTown",
      amount: 1,
      minLvl: 5,
      reward: { xp: 480, caps: 260, items: [{ id: "stealth_boy", c: 1 }, { id: "circuit", c: 2 }] }
    },
    {
      id: "q_ghost_overseer",
      title: "Der Leuchtende Aufseher",
      desc: "Stelle dich am Reaktor-Herz der Geisterstadt (G) dem Leuchtenden Aufseher und versiegele den verstrahlten Kern.",
      type: "ghost_action",
      target: "boss",
      navTarget: "ghostTown",
      preReq: "q_ghost_beacon",
      amount: 1,
      minLvl: 6,
      reward: { xp: 900, caps: 500, items: [{ id: "fusion_core", c: 1 }, { id: "legendary_part", c: 1 }] }
    },
    // ENDGAME: LEGENDÄRE VEREDELUNG, BEGLEITER-MEISTERQUESTS & APEX-WELTBOSSE
    {
      id: "q_legendary_forge",
      title: "Meisterschmied des Ödlands",
      desc: "Nutze an der Werkbank im Tab MODDEN 1× Legendäres Modul, um eine Waffe oder Rüstung dauerhaft zu veredeln.",
      type: "legendary_forge",
      target: "any",
      navTarget: "city",
      amount: 1,
      minLvl: 5,
      reward: { xp: 450, caps: 250, items: [{ id: "super_stimpack", c: 1 }] }
    },
    {
      id: "q_loyalty_rex",
      title: "Rex: Blutspur der Alphabestien",
      desc: "Erlege 2 Yao Guai mit Rex als aktivem Begleiter, um seinen Meister-Instinkt zu wecken.",
      type: "kill_with_companion",
      companionId: "rex",
      target: "yaoGuai",
      preReq: "q_companion_dog",
      amount: 2,
      minLvl: 6,
      masteryCompanion: "rex",
      reward: { xp: 500, caps: 300, items: [{ id: "legendary_part", c: 1 }] }
    },
    {
      id: "q_loyalty_ede",
      title: "ED-E: Frequenzen der alten Welt",
      desc: "Knacke oder hacke 3 Truhen bzw. Terminals mit ED-E als aktivem Begleiter, um sein Energiefeld zu kalibrieren.",
      type: "minigame_with_companion",
      companionId: "ede",
      target: "chest",
      preReq: "q_companion_ed",
      amount: 3,
      minLvl: 6,
      masteryCompanion: "ede",
      reward: { xp: 550, caps: 320, items: [{ id: "fusion_core", c: 1 }] }
    },
    {
      id: "q_loyalty_boone",
      title: "Boone: Letzte Rechnung",
      desc: "Besiege 3 Supermutanten mit Boone als aktivem Begleiter, um sein Veteran-Auge freizuschalten.",
      type: "kill_with_companion",
      companionId: "boone",
      target: "superMutant",
      preReq: "q_companion_boone",
      amount: 3,
      minLvl: 7,
      masteryCompanion: "boone",
      reward: { xp: 650, caps: 400, items: [{ id: "super_stimpack", c: 1 }, { id: "ammo_308", c: 20 }] }
    },
    {
      id: "q_wasteland_legend",
      title: "Ödland-Legende",
      desc: "Besiege 3 legendäre Apex-Monarchen (über das Schwarze Brett oder die Stahl-Zitadelle ab Lvl 8 aufspürbar).",
      type: "apex_kill",
      target: "any",
      navTarget: "citadel",
      preReq: "q_apex_predator",
      amount: 3,
      minLvl: 9,
      reward: { xp: 1800, caps: 1e3, items: [{ id: "legendary_part", c: 2 }, { id: "nuka_quantum", c: 1 }] }
    }
  ];
  window.GameData.locations = [
    { name: "Vault 101", coord: "[START]", desc: "Dein Startpunkt. Ein sicherer Bunker unter der Erde. Bietet Schutz und kostenlose, strahlungsfreie Heilung." },
    { name: "Rusty Springs (C)", coord: "[KOMPASS / KARAWANE]", desc: "Das zentrale Handelskreuz des Ödlands: Moiras Handelsposten, Karawanen-Fundbörse, Dr. Zimmermanns Klinik, Werkbank (Herstellen, Modden & Legendäre Veredelung, Zerlegen), Stadtplatz, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor." },
    { name: "Oase Neu-Arroyo (O)", coord: "[KOMPASS / KARAWANE]", desc: "Grüne, strahlungsfreie Hydroponik-Siedlung: Botanik-Basar für Medizin & Proviant, günstige Heilquelle (+35 TP & -35 RAD), Hydroponik-Ernte, Werkbank, Schwarzes Brett, Begleiter-Treff & Karawanen-Tor." },
    { name: "Stahl-Zitadelle (Z)", coord: "[KOMPASS / KARAWANE]", desc: "Schwer befestigte Bastion: Rüstungs- & Waffenkammer, Taktik-Simulator, Stählerner Ring (Best-of-3-Arena), Panzer-Werkbank (inkl. Modding & Veredelung), Schwarzes Brett & Apex-Weltboss-Koordinaten ab Lvl 8." },
    { name: "Stadtruf & Karawanen-Tor", coord: "[STÄDTE]", desc: "Jede Stadt hat eigenen Ruf (Fremder → Bekannter → Verbündeter → Ehrenbürger): bis zu −25 % Händlerpreise, ab Verbündeter kostenlose Schnellreise am Karawanen-Tor und ab 100 Ruf ein Ehrenbürger-Unikat (★)." },
    { name: "Geisterstadt (G)", coord: "[KOMPASS]", desc: "Eine verlassene, schwer verstrahlte Ruinenstadt voller Leuchtender Nebel-Ghule, Mutanten, verschlossener Schließfächer, Stimmen-Terminal und dem Leuchtenden Aufseher." },
    { name: "Fahrende Karawanen (N)", coord: "[STRASSEN]", desc: "Wandernde Händler entlang von Handelsstraßen: verkaufen seltene Waffen-Mods, zahlen +40 % mehr für Schrott und bieten Feldjustierung, Truhen-Kurier und Späher-Karten." },
    { name: "Dungeons (S/H/A/R/K)", coord: "[WELT]", desc: "Supermärkte, verstrahlte Höhlen, Militärbunker, Raider-Lager und Funkturm-Labyrinthe mit 3 Ebenen, Minispiel-Truhen und benannten Ebene-3-Endbossen (garantierter Mod + Legendäres Modul)." },
    { name: "Brunnen & Pfützen (b/p)", coord: "[ÖDLAND]", desc: "Gelegentliche Wasserquellen am Kartenrand: freiwilliges Trinken heilt bis zu 20 TP, verursacht aber Strahlung (Brunnen 5 RAD, Pfütze 10 RAD)." },
    { name: "Wälder & Dschungel", coord: "[BIOM]", desc: "Verstrahlte Wälder und überwucherte Dschungel – Heimat von wilden Hunden, Blähfliegen, Yao Guai und Nachtpirschern." },
    { name: "Die Glühende See & Sümpfe", coord: "[BIOM]", desc: "Stark verstrahlte Wüsten und Todes-Sümpfe mit wandernden RAD-Wolken, Skorpionen, Schlingern und Mirelurks." }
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
    "O": "#22d3ee",
    "Z": "#facc15",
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
    wasteland_stew: { name: "Ödland-Eintopf", type: "consumable", effect: "heal_rad", val: 70, rad: 3, cost: 65, desc: "Herzhafter Eintopf vom Lagerfeuer. +70 HP, +3 RAD" },
    rad_antidote_broth: { name: "Oasen-Kräutertee", type: "consumable", effect: "heal_rad", val: 25, rad: -25, cost: 55, desc: "Reinigt Körper & Blut. +25 HP, -25 RAD" },
    nuka_boost: { name: "Nuka-Boost", type: "consumable", effect: "buff", val: 40, bonus: { AP: 15, STR: 1 }, duration: 45, cost: 75, desc: "Feuriger Nuka-Sud. +40 HP, +15 AP & +1 STR (45s)" },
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
    ammo_shell: { name: "Schrotpatronen", type: "ammo", cost: 3, desc: "Für Flinten.", weight: 0.1 },
    ammo_micro: { name: "Mikro-Zellen", type: "ammo", cost: 2, desc: "Minigun-Futter.", weight: 0.04 },
    ammo_cell: { name: "Energiezellen", type: "ammo", cost: 4, desc: "Laser und Plasma.", weight: 0.1 },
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
    minigun: { name: "Minigun", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1700, desc: "Extremes Schnellfeuer (Mehrfach-Treffer).", usesAmmo: true, ammoType: "ammo_micro", ammoCost: 4 },
    // Energy
    laser_pistol: { name: "Laserpistole", type: "weapon", slot: "weapon", baseDmg: 22, cost: 240, desc: "Vorsicht, heiß.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
    laser_rifle: { name: "Lasergewehr", type: "weapon", slot: "weapon", baseDmg: 48, cost: 1250, desc: "Lange Reichweite.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
    plasma_pistol: { name: "Plasmapistole", type: "weapon", slot: "weapon", baseDmg: 40, cost: 880, desc: "Grüner Schleim.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
    plasma_rifle: { name: "Plasmagewehr", type: "weapon", slot: "weapon", baseDmg: 45, cost: 900, desc: "Schmilzt Rüstung.", usesAmmo: true, ammoType: "ammo_cell", ammoCost: 2 },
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
    titanium: { name: "Titanplatte", type: "rare", cost: 350, icon: "⚙️", desc: "Leicht, hart, begehrt." },
    // --- WAFFEN-MODS ---
    mod_heavy_barrel: {
      name: "Mod: Schwerer Lauf",
      type: "weapon_mod",
      cost: 140,
      modSlot: "barrel",
      modCategory: "ranged",
      modBonus: { dmgMult: 0.25, valMult: 0.35 },
      vatsAbility: "STABILISIERT (+10% Treffer & +15% DMG auf Torso/Glieder)",
      desc: "Schwerer Präzisionslauf für Schusswaffen (+25% Schaden, V.A.T.S.-Stabilisierung)."
    },
    mod_scope: {
      name: "Mod: Zielfernrohr",
      type: "weapon_mod",
      cost: 180,
      modSlot: "optic",
      modCategory: "ranged",
      modBonus: { hitBonus: 18, critBonus: 10, valMult: 0.3 },
      vatsAbility: "V.A.T.S.-FOKUS (+12% Präzision & +10% Krit auf Schwachstellen)",
      desc: "Optisches Visier für Schuss- & Energiewaffen (+18% Treffer, +10% Krit, V.A.T.S.-Fokus)."
    },
    mod_ext_mag: {
      name: "Mod: Effizienz-Magazin",
      type: "weapon_mod",
      cost: 200,
      modSlot: "mag",
      modCategory: "ranged",
      modBonus: { dmgMult: 0.1, ammoReduction: 1, valMult: 0.3 },
      vatsAbility: "DOPPELSCHUSS (25% Chance auf Gratis-Nachschuss +50% DMG)",
      desc: "Spart bis zu 1 Munition pro Schuss, +10% Schaden & V.A.T.S.-Doppelschuss-Chance."
    },
    mod_receiver_hardened: {
      name: "Mod: Gehärteter Verschluss",
      type: "weapon_mod",
      cost: 260,
      modSlot: "receiver",
      modCategory: "ballistic",
      modBonus: { dmgMult: 0.35, valMult: 0.45 },
      vatsAbility: "AP-DURCHSCHLAG (Durchschlägt 60% Körperteil-Panzerung)",
      desc: "Verstärkter Verschluss für ballistische Feuerwaffen (+35% Schaden, 60% Panzerbrechend)."
    },
    mod_overcharge_coil: {
      name: "Mod: Überladene Spule",
      type: "weapon_mod",
      cost: 320,
      modSlot: "coil",
      modCategory: "energy",
      modBonus: { dmgMult: 0.4, critBonus: 15, valMult: 0.5 },
      vatsAbility: "EMP-ÜBERLADUNG (+30% Roboter-DMG, 35% AP, +15% Sensor-Krit)",
      desc: "Hochleistungsspule für Energiewaffen (+40% DMG, +15% Krit, EMP-Überladung)."
    },
    mod_suppressor: {
      name: "Mod: Schalldämpfer",
      type: "weapon_mod",
      cost: 340,
      modSlot: "barrel",
      modCategory: "ballistic",
      modBonus: { dmgMult: 0.2, critBonus: 12, hitBonus: 8, valMult: 0.45 },
      vatsAbility: "LAUTLOS (+15% Präzisions-Krit, +20% Nacht-Krit)",
      desc: "Präzisions-Schalldämpfer für ballistische Waffen (+20% DMG, +8% Treffer, +12% Krit, tödlich bei Nacht)."
    },
    mod_cryo_coil: {
      name: "Mod: Kryo-Spule",
      type: "weapon_mod",
      cost: 380,
      modSlot: "coil",
      modCategory: "energy",
      modBonus: { dmgMult: 0.35, hitBonus: 10, critBonus: 10, valMult: 0.55 },
      vatsAbility: "KÄLTE-SCHOCK (25% Betäubungs-Chance & -15% Gegner-Treffer)",
      desc: "Kryo-Emitter für Energiewaffen (+35% DMG, +10% Treffer, +10% Krit, friert Gegner ein)."
    },
    mod_serrated_blade: {
      name: "Mod: Gezahnte Klinge",
      type: "weapon_mod",
      cost: 120,
      modSlot: "edge",
      modCategory: "melee",
      modBonus: { dmgMult: 0.35, critBonus: 10, valMult: 0.35 },
      vatsAbility: "BLUTUNG (Tiefe Wunden an ungeschützten Körperteilen)",
      desc: "Scharfe Zacken für Nahkampfwaffen (+35% DMG, +10% Krit, löst Blutung aus)."
    },
    mod_weighted_grip: {
      name: "Mod: Taktischer Griff",
      type: "weapon_mod",
      cost: 160,
      modSlot: "grip",
      modCategory: "all",
      modBonus: { dmgMult: 0.15, hitBonus: 15, valMult: 0.25 },
      vatsAbility: "KRÜPPEL-SCHLAG (+50% Verkrüppelung & +10% Gliedmaßen-Krit)",
      desc: "Ausbalancierter Griff für jede Waffe (+15% DMG, +15% Treffer, stärkere Verkrüppelung)."
    },
    // --- RÜSTUNGS-MODS ---
    armor_mod_lead: {
      name: "Mod: Bleiauskleidung",
      type: "armor_mod",
      cost: 120,
      modSlot: "lining",
      modCategory: "all",
      modBonus: { def: 1, RAD_RESIST: 25, valMult: 0.25 },
      desc: "Schirmt Strahlung ab (+25 RAD-Resistenz, +1 DEF — hilft auch in RAD-Stürmen)."
    },
    armor_mod_pockets: {
      name: "Mod: Tiefe Taschen",
      type: "armor_mod",
      cost: 140,
      modSlot: "utility",
      modCategory: "all",
      modBonus: { slots: 4, valMult: 0.25 },
      desc: "Zusätzliche Trageschlaufen (+4 Inventar-Slots auf Rüstung oder Rucksack)."
    },
    armor_mod_titanium: {
      name: "Mod: Titan-Verstärkung",
      type: "armor_mod",
      cost: 220,
      modSlot: "plating",
      modCategory: "armor",
      modBonus: { def: 4, valMult: 0.4 },
      desc: "Aufgeschraubte Titanplatten (+4 DEF auf Kopf, Brust, Arme, Beine oder Stiefel)."
    },
    armor_mod_servo: {
      name: "Mod: Servo-Unterstützung",
      type: "armor_mod",
      cost: 280,
      modSlot: "frame",
      modCategory: "armor",
      modBonus: { def: 2, STR: 1, AGI: 1, valMult: 0.45 },
      desc: "Hydraulische Stützstreben (+2 DEF, +1 STR, +1 AGI)."
    },
    armor_mod_ceramic: {
      name: "Mod: Keramikplatte",
      type: "armor_mod",
      cost: 320,
      modSlot: "plating",
      modCategory: "armor",
      modBonus: { def: 6, RAD_RESIST: 15, valMult: 0.5 },
      desc: "Verbund-Keramikpanzerung für Rüstung (+6 DEF, +15 RAD-Schutz)."
    },
    armor_mod_exo_pack: {
      name: "Mod: Exo-Tragegestell",
      type: "armor_mod",
      cost: 300,
      modSlot: "utility",
      modCategory: "back",
      modBonus: { slots: 8, STR: 1, valMult: 0.45 },
      desc: "Leichtbau-Rucksackgestell (+8 Inventar-Slots, +1 STR nur für Rucksäcke)."
    },
    // --- TAKTIK-GRANATEN (V.A.T.S.-Kampf) ---
    frag_grenade: {
      name: "Splittergranate",
      type: "grenade",
      cost: 60,
      dmg: 35,
      grenadeKind: "frag",
      desc: "Taktik-Granate im V.A.T.S.: 35+ panzerbrechender Schaden & Blutung."
    },
    emp_grenade: {
      name: "Impulsgranate (EMP)",
      type: "grenade",
      cost: 85,
      dmg: 25,
      grenadeKind: "emp",
      desc: "Taktik-Granate im V.A.T.S.: 2.5× DMG gegen Roboter, betäubt & senkt Feind-Treffer (-30%)."
    },
    flash_grenade: {
      name: "Blendgranate",
      type: "grenade",
      cost: 50,
      dmg: 10,
      grenadeKind: "flash",
      desc: "Taktik-Granate im V.A.T.S.: Blendet (-35% Feind-Treffer) & ermöglicht 100% sichere Flucht."
    },
    // --- BENANNTE UNIKATE (NAMED UNIQUES) ---
    unique_reaktor_plasma: {
      name: "Grüner Zorn ★",
      type: "weapon",
      slot: "weapon",
      baseDmg: 56,
      usesAmmo: true,
      ammoType: "ammo_cell",
      ammoCost: 2,
      cost: 2100,
      iconId: "plasma_rifle",
      isUnique: true,
      isLegendary: true,
      uniqueArmorPierce: 0.25,
      uniqueCritBonus: 12,
      effectRad: 8,
      desc: "Unikat-Plasmagewehr des Aufsehers: +25% Rüstungsdurchschlag, +12% Krit & +8 Strahlung."
    },
    unique_rusty_carbine: {
      name: "Staubläufer-Karabiner ★",
      type: "weapon",
      slot: "weapon",
      baseDmg: 36,
      usesAmmo: true,
      ammoType: "ammo_308",
      ammoCost: 1,
      cost: 550,
      iconId: "hunting_rifle",
      isUnique: true,
      isLegendary: true,
      uniqueHitBonus: 15,
      uniqueCritBonus: 10,
      desc: "Unikat aus Rusty Springs: +15% V.A.T.S.-Treffer & +10% Kritische Treffer."
    },
    unique_arroyo_coat: {
      name: "Mantel des Oasen-Hüters ★",
      type: "body",
      slot: "body",
      def: 11,
      cost: 980,
      iconId: "combat_armor",
      isUnique: true,
      isLegendary: true,
      bonus: { RAD_RESIST: 30, END: 1, PER: 1 },
      desc: "Unikat aus Oase Neu-Arroyo: +11 DEF, +30 RAD-Resistenz, +1 END & +1 PER."
    },
    unique_citadel_fist: {
      name: "Stahlbrecher ★",
      type: "weapon",
      slot: "weapon",
      baseDmg: 42,
      usesAmmo: false,
      cost: 1150,
      iconId: "power_fist",
      isUnique: true,
      isLegendary: true,
      uniqueArmorPierce: 0.35,
      effectHeal: 4,
      desc: "Unikat der Stahl-Zitadelle: +35% Panzerbrecher & regeneriert 4 TP pro Treffer."
    },
    unique_tundra_helm: {
      name: "Späher-Helm MK-II ★",
      type: "head",
      slot: "head",
      def: 7,
      cost: 760,
      iconId: "helmet_combat",
      isUnique: true,
      isLegendary: true,
      bonus: { PER: 2, RAD_RESIST: 15 },
      desc: "Unikat-Taktikhelm aus der Geisterstadt: +7 DEF, +2 PER & +15 RAD-Resistenz."
    }
  });
  if (typeof Game !== "undefined") Game.items = window.GameData.items;
  Object.keys(window.GameData.items).forEach((k) => {
    const def = window.GameData.items[k];
    if (def && typeof def === "object" && !def.id) def.id = k;
  });

  // src/data/data_monsters.js
  if (typeof window.GameData === "undefined") window.GameData = {};
  window.GameData.monsters = Object.assign(window.GameData.monsters || {}, {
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
      loot: 38,
      minLvl: 5,
      drops: [{ id: "pipe_rifle", c: 0.4 }, { id: "ammo", c: 0.8 }, { id: "gunpowder", c: 0.5 }, { id: "caps", c: 1 }]
    },
    deathclaw: {
      name: "Todeskralle",
      hp: 500,
      dmg: 80,
      xp: [500, 800],
      loot: 85,
      minLvl: 10,
      drops: [{ id: "deathclaw_hand", c: 1 }, { id: "leather", c: 1 }, { id: "titanium", c: 0.5 }]
    },
    gecko: {
      name: "Feuergecko",
      hp: 42,
      dmg: 11,
      xp: [30, 50],
      loot: 4,
      minLvl: 2,
      drops: [{ id: "leather", c: 0.6 }, { id: "oil", c: 0.35 }, { id: "acid", c: 0.25 }]
    },
    protectron: {
      name: "Protectron",
      hp: 110,
      dmg: 18,
      xp: [90, 140],
      loot: 20,
      minLvl: 4,
      drops: [{ id: "circuit", c: 0.55 }, { id: "gears", c: 0.6 }, { id: "screws", c: 0.6 }, { id: "ammo_cell", c: 0.45 }]
    },
    cazador: {
      name: "Cazador",
      hp: 78,
      dmg: 28,
      xp: [95, 145],
      loot: 5,
      minLvl: 5,
      drops: [{ id: "poison_gland", c: 0.65 }, { id: "acid", c: 0.4 }, { id: "meat_fly", c: 0.5 }]
    },
    nightstalker: {
      name: "Nachtpirscher",
      hp: 135,
      dmg: 28,
      xp: [140, 210],
      loot: 8,
      minLvl: 6,
      drops: [{ id: "hide_yao", c: 0.5 }, { id: "leather", c: 0.7 }, { id: "poison_gland", c: 0.4 }]
    },
    gulper: {
      name: "Schlinger",
      hp: 160,
      dmg: 26,
      xp: [145, 210],
      loot: 12,
      minLvl: 6,
      drops: [{ id: "meat_lurk", c: 0.75 }, { id: "acid", c: 0.55 }, { id: "adhesive", c: 0.45 }]
    },
    centaur: {
      name: "Zentaur",
      hp: 175,
      dmg: 32,
      xp: [170, 250],
      loot: 25,
      minLvl: 7,
      drops: [{ id: "nuclear_mat", c: 0.45 }, { id: "acid", c: 0.5 }, { id: "radaway", c: 0.25 }]
    },
    gunner: {
      name: "Ödland-Söldner",
      hp: 165,
      dmg: 34,
      xp: [180, 260],
      loot: 50,
      minLvl: 7,
      drops: [{ id: "ammo_308", c: 0.7 }, { id: "ammo_10mm", c: 0.6 }, { id: "springs", c: 0.45 }, { id: "gunpowder", c: 0.45 }, { id: "clipboard", c: 0.3 }]
    },
    sentryBot: {
      name: "Wachbot",
      hp: 340,
      dmg: 52,
      xp: [360, 520],
      loot: 65,
      minLvl: 9,
      drops: [{ id: "fusion_core", c: 0.45 }, { id: "circuit", c: 0.8 }, { id: "titanium", c: 0.55 }, { id: "ammo_micro", c: 0.65 }, { id: "ammo_cell", c: 0.5 }]
    }
  });
  if (typeof Game !== "undefined") Game.monsters = window.GameData.monsters;

  // src/game/game_world_gen.js
  var WorldGen = window.WorldGen = {
    _seed: 12345,
    locations: { vault: { x: 4, y: 4 }, city: { x: 7, y: 7 }, ghostTown: { x: 2, y: 8 }, oasis: { x: 2, y: 3 }, citadel: { x: 8, y: 2 } },
    sectorRoads: {},
    // Separate mutable generator state for a speculative map. The methods are
    // shared but all data are copied; the running world's RNG, locations and
    // roads must not change when a multiplayer target is prepared.
    createIsolated: function() {
      const isolated = {};
      for (const [key, value] of Object.entries(this)) {
        isolated[key] = typeof value === "function" ? value : JSON.parse(JSON.stringify(value));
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
      const isTaken = (x, y, list) => list.some((l) => l && l.x === x && l.y === y);
      const taken = [this.locations.vault, this.locations.city, this.locations.ghostTown];
      let guard = 0;
      do {
        this.locations.oasis = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
        guard++;
      } while (isTaken(this.locations.oasis.x, this.locations.oasis.y, taken) && guard < 100);
      taken.push(this.locations.oasis);
      guard = 0;
      do {
        this.locations.citadel = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
        guard++;
      } while (isTaken(this.locations.citadel.x, this.locations.citadel.y, taken) && guard < 100);
      this.generateGlobalPath(this.locations.city, this.locations.oasis, pseudoRand);
      this.generateGlobalPath(this.locations.city, this.locations.citadel, pseudoRand);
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
      if (this.locations) {
        if (this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y || this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y || this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
          return "city";
        }
      }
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
    getSectorDanger: function(sx, sy) {
      const vx = this.locations && this.locations.vault ? Number(this.locations.vault.x) : 4;
      const vy = this.locations && this.locations.vault ? Number(this.locations.vault.y) : 4;
      const dist = Math.abs((Number(sx) || 0) - vx) + Math.abs((Number(sy) || 0) - vy);
      if (this.locations) {
        if (this.locations.ghostTown && sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
          return { minLvl: 6, maxLvl: 10, tier: "EXTREM", shortLabel: "LVL 6-10", label: "EXTREM (LVL 6–10)", color: "#ef4444", textClass: "text-red-400" };
        }
        if (this.locations.vault && sx === this.locations.vault.x && sy === this.locations.vault.y || this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y || this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) {
          return { minLvl: 1, maxLvl: 2, tier: "SICHER", shortLabel: "LVL 1-2", label: "SICHER (LVL 1–2)", color: "#39ff14", textClass: "text-[#39ff14]" };
        }
        if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
          return { minLvl: 1, maxLvl: 3, tier: "SICHER", shortLabel: "LVL 1-3", label: "BEFESTIGT (LVL 1–3)", color: "#39ff14", textClass: "text-[#39ff14]" };
        }
      }
      const biome = this.getSectorBiome(sx, sy);
      let score = dist;
      if (biome === "desert") score += 2;
      else if (biome === "swamp" || biome === "mountain" || biome === "city" || biome === "jungle") score += 1;
      if (score <= 2) {
        return { minLvl: 1, maxLvl: 2, tier: "NIEDRIG", shortLabel: "LVL 1-2", label: "NIEDRIG (LVL 1–2)", color: "#39ff14", textClass: "text-[#39ff14]" };
      }
      if (score <= 4) {
        return { minLvl: 2, maxLvl: 4, tier: "MITTEL", shortLabel: "LVL 2-4", label: "MITTEL (LVL 2–4)", color: "#facc15", textClass: "text-yellow-300" };
      }
      if (score <= 6) {
        return { minLvl: 4, maxLvl: 6, tier: "HOCH", shortLabel: "LVL 4-6", label: "HOCH (LVL 4–6)", color: "#fb923c", textClass: "text-orange-400" };
      }
      return { minLvl: 6, maxLvl: 10, tier: "EXTREM", shortLabel: "LVL 6-10", label: "EXTREM (LVL 6–10)", color: "#ef4444", textClass: "text-red-400" };
    },
    createSector: function(width, height, sx, sy) {
      let map2 = Array(height).fill().map(() => Array(width).fill("."));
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
          map2[y][x] = ground;
          if (isRiver) map2[y][x] = "~";
          else if (elevation > 0.94) map2[y][x] = "Y";
          else if (elevation > 0.85) map2[y][x] = "^";
          else if (detail < treeThresh) map2[y][x] = "t";
          if (x < 2 || x > width - 3 || y < 2 || y > height - 3) {
            if (["^", "Y", "t", "#"].includes(map2[y][x])) map2[y][x] = ground;
          }
        }
      }
      for (let y = 3; y < height - 3; y += 5) {
        for (let x = 3; x < width - 3; x += 5) {
          let gx = sx * width + x;
          let gy = sy * height + y;
          let ruinVal = this.smoothNoise(gx * 0.04, gy * 0.04, worldSeed + 800);
          if (ruinVal > 0.82) this.placeHouseRuin(map2, x, y);
        }
      }
      if (sx === this.locations.vault.x && sy === this.locations.vault.y) {
        this.placePOI(map2, 25, 21, "V", 4);
        for (let py = 22; py <= 25; py++) map2[py][25] = "=";
      }
      if (sx === this.locations.city.x && sy === this.locations.city.y) {
        this.placePOI(map2, 25, 21, "C", 6);
        for (let py = 22; py <= 25; py++) map2[py][25] = "=";
        for (let i = 0; i < 15; i++) {
          let rx = 15 + Math.floor(this.rand() * 20);
          let ry = 15 + Math.floor(this.rand() * 20);
          if (map2[ry][rx] === ".") this.placeHouseRuin(map2, rx, ry);
        }
      }
      if (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) {
        this.placePOI(map2, 25, 21, "O", 7);
        for (let dy = -6; dy <= 6; dy++) {
          for (let dx = -6; dx <= 6; dx++) {
            const ny = 21 + dy, nx = 25 + dx;
            if (ny < 0 || ny >= height || nx < 0 || nx >= width) continue;
            if (dx === 0 && dy === 0) continue;
            if (Math.abs(dx) <= 3 && Math.abs(dy) <= 3) map2[ny][nx] = '"';
            if (Math.abs(dx) === 5 && Math.abs(dy) <= 2) map2[ny][nx] = "~";
            if (Math.abs(dx) === 4 && Math.abs(dy) === 4) map2[ny][nx] = "t";
          }
        }
        for (let py = 22; py <= 25; py++) map2[py][25] = "=";
      }
      if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
        this.placePOI(map2, 25, 21, "Z", 8);
        for (let dy = -6; dy <= 6; dy++) {
          for (let dx = -6; dx <= 6; dx++) {
            const ny = 21 + dy, nx = 25 + dx;
            if (ny < 0 || ny >= height || nx < 0 || nx >= width) continue;
            if (dx === 0 && dy === 0) continue;
            const border = Math.abs(dx) === 6 || Math.abs(dy) === 6;
            if (border) {
              if (!(dy === 6 && Math.abs(dx) <= 1)) map2[ny][nx] = "#";
            } else if (Math.abs(dx) <= 2 || Math.abs(dy) <= 2) {
              map2[ny][nx] = "=";
            }
          }
        }
        for (let py = 22; py <= 27; py++) map2[py][25] = "=";
      }
      if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
        this.placeGhostTown(map2, width, height);
      }
      let sectorRNG = (sx * 17 + sy * 23 + this._seed) % 100;
      if (!["V", "C", "G", "O", "Z"].includes(map2[21][25]) && sectorRNG < 18) {
        let type = "S";
        if (sectorRNG < 4) type = "H";
        else if (sectorRNG < 8) type = "S";
        else if (sectorRNG < 11) type = "A";
        else if (sectorRNG < 15) type = "R";
        else type = "K";
        let dx = 10 + sectorRNG * 3 % 30;
        let dy = 10 + sectorRNG * 7 % 30;
        this.placePOI(map2, dx, dy, type, 3);
        this.buildRoad(map2, this.getRandomEdgePoint(width, height), { x: dx, y: dy });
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
        gates.forEach((g) => this.buildRoad(map2, g, center));
      }
      this.placeCaravanTrader(map2, sx, sy, gates);
      this.placeWastelandWanderer(map2, sx, sy, gates);
      return map2;
    },
    placeCaravanTrader: function(map2, sx, sy, gates) {
      if (!Array.isArray(map2) || map2.length < 30 || !map2[0] || map2[0].length < 30) return null;
      if (sx === this.locations.vault.x && sy === this.locations.vault.y) return null;
      if (sx === this.locations.city.x && sy === this.locations.city.y) return null;
      if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) return null;
      if (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) return null;
      if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) return null;
      const seed = Math.abs((sx + 13) * 73856093 ^ (sy + 29) * 19349663 ^ (this._seed || 12345));
      const hasRoad = Array.isArray(gates) && gates.length > 0;
      if (!hasRoad && seed % 10 >= 3) return null;
      const walkable = [".", '"', "_", ";", ",", "="];
      const candidates = [];
      for (let y = 10; y <= 40; y++) {
        for (let x = 10; x <= 40; x++) {
          if (x === 25 && y === 25) continue;
          const ch = map2[y] && map2[y][x];
          if (!walkable.includes(ch)) continue;
          if (hasRoad && ch === "=") candidates.push([x, y]);
        }
      }
      const pool = candidates.length > 0 ? candidates : [];
      if (pool.length === 0) {
        for (let y = 14; y <= 36; y++) {
          for (let x = 14; x <= 36; x++) {
            if (x === 25 && y === 25) continue;
            if (walkable.includes(map2[y]?.[x])) pool.push([x, y]);
          }
        }
      }
      if (pool.length === 0) return null;
      const pick = pool[seed % pool.length];
      map2[pick[1]][pick[0]] = "N";
      return { x: pick[0], y: pick[1] };
    },
    placeWastelandWanderer: function(map2, sx, sy, gates) {
      if (!Array.isArray(map2) || map2.length < 30 || !map2[0] || map2[0].length < 30) return [];
      if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) return [];
      const isSettlement = this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y || this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y || this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y;
      const seed = Math.abs((sx + 31) * 48271 ^ (sy + 17) * 97531 ^ (this._seed || 12345));
      const hasRoad = Array.isArray(gates) && gates.length > 0;
      if (!isSettlement && !hasRoad && seed % 10 >= 5) return [];
      const targetCount = isSettlement ? 2 : 1;
      const walkable = [".", '"', "_", ";", ",", "="];
      const placed = [];
      for (let n = 0; n < targetCount; n++) {
        const subSeed = Math.abs(seed + (n + 1) * 7919);
        const pool = [];
        const minC = isSettlement ? 18 : 11;
        const maxC = isSettlement ? 32 : 39;
        for (let y = minC; y <= maxC; y++) {
          for (let x = minC; x <= maxC; x++) {
            if (x === 25 && y === 25 || x === 25 && y === 21) continue;
            if (!walkable.includes(map2[y]?.[x])) continue;
            if (!isSettlement && hasRoad && map2[y][x] === "=") pool.push([x, y]);
            else if (isSettlement || !hasRoad) pool.push([x, y]);
          }
        }
        if (pool.length === 0) {
          for (let y = 12; y <= 38; y++) {
            for (let x = 12; x <= 38; x++) {
              if (x === 25 && y === 25 || x === 25 && y === 21) continue;
              if (walkable.includes(map2[y]?.[x])) pool.push([x, y]);
            }
          }
        }
        if (pool.length > 0) {
          const pick = pool[subSeed % pool.length];
          map2[pick[1]][pick[0]] = "W";
          placed.push({ x: pick[0], y: pick[1] });
        }
      }
      return placed;
    },
    // Deterministisch und ohne bestehende Orte/Wege zu ueberschreiben. Auch
    // bereits erzeugte Sektoren koennen so beim Laden nachgeruestet werden.
    placeWaterSources: function(map2, sx, sy) {
      if (!Array.isArray(map2) || map2.length < 12 || !map2[0] || map2[0].length < 12) return;
      if (map2.some((row) => row && row.some((tile) => tile === "b" || tile === "p"))) return;
      const h = map2.length, w = map2[0].length;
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
          const nx = x + dx, ny = y + dy, key = `${nx},${ny}`;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h || erreichbar.has(key) || !frei(map2[ny][nx])) continue;
          erreichbar.add(key);
          queue.push([nx, ny]);
        }
      }
      for (let i = 0; i < 80; i++) {
        const x = 3 + Math.floor(zufall(3 + i * 2) * (w - 6));
        const y = 3 + Math.floor(zufall(4 + i * 2) * (h - 6));
        if (Math.abs(x - 25) + Math.abs(y - 25) < 5) continue;
        if (![".", ",", "_", ";", '"'].includes(map2[y][x])) continue;
        if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => erreichbar.has(`${x + dx},${y + dy}`))) continue;
        map2[y][x] = type;
        return;
      }
    },
    placeHouseRuin: function(map2, x, y) {
      const w = 3 + Math.floor(this.rand() * 2);
      const h = 3 + Math.floor(this.rand() * 2);
      if (x + w >= map2[0].length || y + h >= map2.length) return;
      for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) {
        if (["~", "^", "Y", "V", "C", "G", "O", "Z"].includes(map2[y + dy][x + dx])) return;
      }
      for (let dy = 0; dy < h; dy++) {
        for (let dx = 0; dx < w; dx++) {
          if (dy === 0 || dy === h - 1 || dx === 0 || dx === w - 1) {
            if (this.rand() > 0.2) map2[y + dy][x + dx] = "#";
          } else {
            map2[y + dy][x + dx] = ".";
          }
        }
      }
      if (this.rand() < 0.3) map2[y + Math.floor(h / 2)][x + Math.floor(w / 2)] = "X";
    },
    placeGhostTown: function(map2, w, h) {
      this.clearArea(map2, 25, 25, 19);
      for (let i = 9; i < 41; i++) {
        map2[25][i] = "=";
        map2[i][25] = "=";
      }
      const blocks = [{ x: 12, y: 12 }, { x: 30, y: 12 }, { x: 12, y: 30 }, { x: 30, y: 30 }];
      blocks.forEach((b, idx) => {
        this.placeHouseRuin(map2, b.x, b.y);
        if (this.rand() < 0.7) this.placeHouseRuin(map2, b.x + 5, b.y);
        if (this.rand() < 0.7) this.placeHouseRuin(map2, b.x, b.y + 5);
        const cx = Math.min(w - 2, b.x + 2);
        const cy = Math.min(h - 2, b.y + 2);
        map2[cy][cx] = "X";
        const rx = idx % 2 === 0 ? cx + 4 : cx - 4;
        const ry = idx < 2 ? cy + 4 : cy - 4;
        if (rx > 1 && rx < w - 1 && ry > 1 && ry < h - 1 && map2[ry][rx] !== "=") {
          map2[ry][rx] = "r";
        }
      });
      for (let y = 21; y <= 25; y++) map2[y][25] = "=";
      map2[21][24] = ".";
      map2[21][26] = ".";
      map2[20][25] = ".";
      map2[21][25] = "G";
    },
    seededRand: function(seed) {
      let t = seed % 2147483647;
      if (t <= 0) t += 2147483646;
      t = t * 16807 % 2147483647;
      return (t - 1) / 2147483646;
    },
    placePOI: function(map2, cx, cy, type, radius) {
      const h = map2.length;
      const w = map2[0].length;
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        const ny = cy + dy, nx = cx + dx;
        if (ny >= 0 && ny < h && nx >= 0 && nx < w) {
          const t = map2[ny][nx];
          if (["^", "Y", "t", "~", "#"].includes(t)) map2[ny][nx] = ".";
        }
      }
      map2[cy][cx] = type;
    },
    getRandomEdgePoint: function(w, h) {
      const side = Math.floor(this.rand() * 4);
      if (side === 0) return { x: Math.floor(this.rand() * (w - 4)) + 2, y: 0 };
      if (side === 1) return { x: Math.floor(this.rand() * (w - 4)) + 2, y: h - 1 };
      if (side === 2) return { x: 0, y: Math.floor(this.rand() * (h - 4)) + 2 };
      return { x: w - 1, y: Math.floor(this.rand() * (h - 4)) + 2 };
    },
    buildRoad: function(map2, start, end) {
      let x = start.x, y = start.y;
      let steps = 0;
      const isWater = (tx, ty) => {
        if (tx < 0 || tx >= map2[0].length || ty < 0 || ty >= map2.length) return false;
        return map2[ty][tx] === "~" || map2[ty][tx] === "+";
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
        if (x < 0 || x >= map2[0].length || y < 0 || y >= map2.length) continue;
        const setRoad = (tx, ty) => {
          if (tx < 0 || tx >= map2[0].length || ty < 0 || ty >= map2.length) return;
          const t = map2[ty][tx];
          if (t === "~" || t === "+") map2[ty][tx] = "+";
          else {
            if (["^", "Y", "t", "#"].includes(t)) map2[ty][tx] = "=";
            else map2[ty][tx] = "=";
            this.clearArea(map2, tx, ty, 1);
          }
        };
        setRoad(x, y);
        if (x + 1 < map2[0].length && map2[y][x + 1] !== "~") setRoad(x + 1, y);
      }
    },
    clearArea: function(map2, cx, cy, radius) {
      const h = map2.length;
      const w = map2[0].length;
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        const ny = cy + dy, nx = cx + dx;
        if (ny >= 0 && ny < h && nx >= 0 && nx < w) {
          if (["^", "Y", "t", "#"].includes(map2[ny][nx])) map2[ny][nx] = ".";
        }
      }
    },
    generateCityLayout: function(w, h) {
      return this._genBox(w, h, "=");
    },
    generateDungeonLayout: function(w, h, type = "cave", level = 1, seed = null, maxLevel = 3) {
      const wallChar = type === "cave" ? "^" : "#";
      let s = Math.abs(Math.floor(seed !== null ? seed : (this._seed || 1) + level * 7919)) % 2147483647;
      if (s <= 0) s = 12345;
      const rng = () => {
        s = s * 16807 % 2147483647;
        return (s - 1) / 2147483646;
      };
      const map2 = Array(h).fill().map(() => Array(w).fill(wallChar));
      const inBounds = (x, y) => x >= 1 && x < w - 1 && y >= 1 && y < h - 1;
      const carve = (x, y, ch = ".") => {
        if (inBounds(x, y)) map2[y][x] = ch;
      };
      const carveRect = (x0, y0, rw, rh) => {
        for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) carve(x, y, ".");
      };
      const carveCorridor = (x0, y0, x1, y1, radius = 0) => {
        let cx = x0, cy = y0;
        while (cx !== x1 || cy !== y1) {
          for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) carve(cx + dx, cy + dy, ".");
          if (cx !== x1 && (cy === y1 || rng() < 0.5)) cx += x1 > cx ? 1 : -1;
          else if (cy !== y1) cy += y1 > cy ? 1 : -1;
        }
        for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) carve(x1 + dx, y1 + dy, ".");
      };
      const startX = Math.floor(w / 2);
      const startY = h - 2;
      let goal = { x: startX, y: 4 };
      const sideChestCandidates = [];
      const monsterCandidates = [];
      if (type === "market") {
        carveRect(3, h - 10, w - 6, 8);
        carveRect(3, 2, w - 6, 6);
        for (let x = 8; x < w - 8; x += 7) {
          map2[h - 6][x] = "#";
          map2[h - 6][x + 1] = "#";
        }
        for (let x = 3; x < w - 3; x++) {
          const isAisle = x % 5 === 0 || x % 5 === 1 || x <= 5 || x >= w - 6;
          for (let y = 8; y < h - 10; y++) {
            if (isAisle || y === 17 || y === 28) map2[y][x] = ".";
          }
        }
        for (let x = 7; x < w - 7; x += 5) {
          const gap1 = 10 + Math.floor(rng() * 5);
          const gap2 = 20 + Math.floor(rng() * 6);
          const gap3 = 31 + Math.floor(rng() * 6);
          for (const gy of [gap1, gap2, gap3]) {
            map2[gy][x] = ".";
            map2[gy][x + 1] = ".";
            map2[gy][x + 2] = ".";
          }
          monsterCandidates.push({ x: x - 2, y: 14 }, { x: x - 2, y: 24 }, { x: x - 2, y: 34 });
        }
        goal = { x: rng() < 0.5 ? 6 : w - 7, y: 4 };
        sideChestCandidates.push({ x: 5, y: 17 }, { x: w - 6, y: 28 }, { x: startX, y: 17 });
      } else if (type === "tower") {
        const cellOdd = (v) => v % 2 === 1 ? v : v - 1;
        const sx = cellOdd(startX), sy = cellOdd(h - 4);
        const stack = [[sx, sy]];
        carve(sx, sy, ".");
        while (stack.length > 0) {
          const [cx, cy] = stack[stack.length - 1];
          const dirs = [[0, -2], [2, 0], [0, 2], [-2, 0]];
          for (let i = dirs.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
          }
          let moved = false;
          for (const [dx, dy] of dirs) {
            const nx = cx + dx, ny = cy + dy;
            if (nx >= 3 && nx <= w - 4 && ny >= 3 && ny <= h - 4 && map2[ny][nx] !== ".") {
              carve(cx + dx / 2, cy + dy / 2, ".");
              carve(nx, ny, ".");
              stack.push([nx, ny]);
              moved = true;
              break;
            }
          }
          if (!moved) {
            if (rng() < 0.12 && cy < h - 10) sideChestCandidates.push({ x: cx, y: cy });
            stack.pop();
          }
        }
        for (let y = 5; y < h - 7; y += 2) {
          for (let x = 5; x < w - 5; x += 2) {
            if (map2[y][x] === "." && rng() < 0.08) {
              const [ox, oy] = rng() < 0.5 ? [1, 0] : [0, 1];
              carve(x + ox, y + oy, ".");
            }
          }
        }
        carveRect(startX - 2, h - 5, 5, 4);
        const distMap = /* @__PURE__ */ new Map([[`${startX},${startY}`, 0]]);
        const q = [[startX, startY]];
        let farthest = { x: sx, y: 5, d: 0 };
        for (let i = 0; i < q.length; i++) {
          const [qx, qy] = q[i];
          const d = distMap.get(`${qx},${qy}`);
          if (d > farthest.d && qy < h - 12) farthest = { x: qx, y: qy, d };
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = qx + dx, ny = qy + dy, key = `${nx},${ny}`;
            if (inBounds(nx, ny) && map2[ny][nx] === "." && !distMap.has(key)) {
              distMap.set(key, d + 1);
              q.push([nx, ny]);
            }
          }
        }
        goal = { x: farthest.x, y: farthest.y };
        carveRect(Math.max(2, goal.x - 1), Math.max(2, goal.y - 1), 3, 3);
        for (let y = 6; y < h - 10; y += 6) {
          for (let x = 6; x < w - 6; x += 6) {
            if (map2[y][x] === ".") monsterCandidates.push({ x, y });
          }
        }
      } else if (type === "military") {
        carveRect(startX - 2, 3, 5, h - 5);
        const rooms = [
          { x: 4, y: 5, rw: 14, rh: 8 },
          { x: w - 18, y: 5, rw: 14, rh: 8 },
          { x: 4, y: 17, rw: 14, rh: 10 },
          { x: w - 18, y: 17, rw: 14, rh: 10 },
          { x: 4, y: 31, rw: 14, rh: 10 },
          { x: w - 18, y: 31, rw: 14, rh: 10 }
        ];
        rooms.forEach((r, idx) => {
          carveRect(r.x, r.y, r.rw, r.rh);
          const doorY = r.y + Math.floor(r.rh / 2);
          const doorStart = idx % 2 === 0 ? r.x + r.rw : startX + 2;
          const doorEnd = idx % 2 === 0 ? startX - 2 : r.x;
          carveCorridor(doorStart, doorY, doorEnd, doorY, 1);
          monsterCandidates.push({ x: r.x + Math.floor(r.rw / 2), y: r.y + Math.floor(r.rh / 2) });
          sideChestCandidates.push({ x: r.x + 2, y: r.y + 2 });
        });
        for (let y = 12; y <= 36; y += 12) {
          map2[y][startX - 2] = "#";
          map2[y][startX + 2] = "#";
          monsterCandidates.push({ x: startX, y: y - 4 });
        }
        carveRect(startX - 4, 3, 9, 6);
        goal = { x: startX, y: 5 };
      } else if (type === "raider") {
        carveRect(4, 4, w - 8, h - 6);
        for (let i = 0; i < 24; i++) {
          const bx = 5 + Math.floor(rng() * (w - 14));
          const by = 6 + Math.floor(rng() * (h - 16));
          const horiz = rng() < 0.5;
          const len = 5 + Math.floor(rng() * 8);
          for (let k = 0; k < len; k++) {
            const wx = horiz ? bx + k : bx, wy = horiz ? by : by + k;
            if (inBounds(wx, wy) && Math.abs(wx - startX) + Math.abs(wy - startY) > 5) map2[wy][wx] = "#";
          }
        }
        for (let i = 0; i < 14; i++) {
          monsterCandidates.push({ x: 6 + Math.floor(rng() * (w - 12)), y: 6 + Math.floor(rng() * (h - 14)) });
        }
        goal = { x: rng() < 0.5 ? 7 : w - 8, y: 6 };
        sideChestCandidates.push({ x: w - goal.x - 1, y: 8 }, { x: 8, y: Math.floor(h / 2) }, { x: w - 9, y: Math.floor(h / 2) });
      } else {
        const hubs = [
          { x: startX, y: startY - 3, r: 3 },
          { x: 10 + Math.floor(rng() * 10), y: 34, r: 4 },
          { x: w - 12 - Math.floor(rng() * 8), y: 28, r: 4 },
          { x: 12 + Math.floor(rng() * 24), y: 18, r: 5 },
          { x: 8 + Math.floor(rng() * 10), y: 9, r: 4 },
          { x: w - 10 - Math.floor(rng() * 8), y: 8, r: 4 }
        ];
        hubs.forEach((hb) => {
          for (let dy = -hb.r; dy <= hb.r; dy++) for (let dx = -hb.r; dx <= hb.r; dx++) {
            if (dx * dx + dy * dy <= hb.r * hb.r + rng() * 2) carve(hb.x + dx, hb.y + dy, ".");
          }
        });
        for (let i = 0; i < hubs.length - 1; i++) {
          carveCorridor(hubs[i].x, hubs[i].y, hubs[i + 1].x, hubs[i + 1].y, 1);
        }
        carveCorridor(hubs[1].x, hubs[1].y, hubs[3].x, hubs[3].y, 1);
        carveCorridor(hubs[2].x, hubs[2].y, hubs[4].x, hubs[4].y, 1);
        goal = { x: hubs[hubs.length - 1].x, y: hubs[hubs.length - 1].y };
        hubs.slice(1).forEach((hb) => {
          monsterCandidates.push({ x: hb.x, y: hb.y }, { x: hb.x - 1, y: hb.y + 1 });
        });
        sideChestCandidates.push({ x: hubs[1].x, y: hubs[1].y }, { x: hubs[4].x, y: hubs[4].y });
      }
      carveRect(startX - 1, startY - 2, 3, 3);
      map2[h - 1][startX] = "E";
      carve(goal.x, goal.y, ".");
      const bfsReachable = () => {
        const seen = /* @__PURE__ */ new Set([`${startX},${startY}`]);
        const q = [[startX, startY]];
        for (let i = 0; i < q.length; i++) {
          const [cx, cy] = q[i];
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
            if (inBounds(nx, ny) && map2[ny][nx] !== "#" && map2[ny][nx] !== "^" && !seen.has(k)) {
              seen.add(k);
              q.push([nx, ny]);
            }
          }
        }
        return seen;
      };
      let reachable = bfsReachable();
      if (!reachable.has(`${goal.x},${goal.y}`)) {
        carveCorridor(startX, startY, goal.x, goal.y, 1);
        reachable = bfsReachable();
      }
      const effectiveMax = Math.max(3, Number(maxLevel) || 3);
      const goalTile = level >= effectiveMax ? "X" : "v";
      map2[goal.y][goal.x] = goalTile;
      if (level < effectiveMax) {
        let chestsPlaced = 0;
        for (const c of sideChestCandidates) {
          if (chestsPlaced >= 3) break;
          if (inBounds(c.x, c.y) && reachable.has(`${c.x},${c.y}`) && (c.x !== goal.x || c.y !== goal.y) && Math.abs(c.x - startX) + Math.abs(c.y - startY) > 6 && map2[c.y][c.x] === ".") {
            map2[c.y][c.x] = "X";
            chestsPlaced++;
          }
        }
      }
      const targetMonsters = 6 + Math.min(4, level * 2);
      let placedMonsters = 0;
      for (const m of monsterCandidates) {
        if (placedMonsters >= targetMonsters) break;
        if (inBounds(m.x, m.y) && reachable.has(`${m.x},${m.y}`) && map2[m.y][m.x] === "." && Math.abs(m.x - startX) + Math.abs(m.y - startY) >= 5 && Math.abs(m.x - goal.x) + Math.abs(m.y - goal.y) >= 2) {
          map2[m.y][m.x] = "M";
          placedMonsters++;
        }
      }
      if (placedMonsters < 5) {
        const freeCells = [...reachable].map((k) => k.split(",").map(Number)).filter(
          ([fx, fy]) => map2[fy][fx] === "." && Math.abs(fx - startX) + Math.abs(fy - startY) >= 6 && Math.abs(fx - goal.x) + Math.abs(fy - goal.y) >= 2
        );
        for (let i = 0; i < freeCells.length && placedMonsters < 6; i += Math.max(1, Math.floor(freeCells.length / 8))) {
          const [fx, fy] = freeCells[i];
          map2[fy][fx] = "M";
          placedMonsters++;
        }
      }
      return { map: map2, startX, startY };
    },
    _genBox: function(w, h, fill) {
      let map2 = Array(h).fill().map(() => Array(w).fill("."));
      for (let y = 0; y < h; y++) {
        map2[y][0] = fill;
        map2[y][w - 1] = fill;
      }
      for (let x = 0; x < w; x++) {
        map2[0][x] = fill;
        map2[h - 1][x] = fill;
      }
      map2[h - 1][Math.floor(w / 2)] = "E";
      if (fill === "#") map2[Math.floor(h / 2)][Math.floor(w / 2)] = "X";
      return { map: map2, startX: Math.floor(w / 2), startY: h - 2 };
    }
  };

  // src/game/game_inv_logic.js
  window.WeaponMods = {
    MAX_MODS: 3,
    SLOT_LABELS: {
      barrel: "Lauf",
      optic: "Visier",
      mag: "Magazin",
      receiver: "Verschluss",
      coil: "Spule",
      edge: "Klinge",
      grip: "Griff"
    },
    getWeaponCategory: function(weaponId) {
      if (!weaponId || weaponId === "fists") return null;
      if (["laser_pistol", "laser_rifle", "plasma_pistol", "plasma_rifle", "alien_blaster", "unique_reaktor_plasma"].includes(weaponId)) {
        return "energy";
      }
      const def = typeof Game !== "undefined" && Game.items ? Game.items[weaponId] : null;
      if (!def || def.type !== "weapon") return null;
      return def.usesAmmo || def.ammoType ? "ballistic" : "melee";
    },
    isCompatible: function(weaponItem, modDef) {
      if (!weaponItem || !modDef || modDef.type !== "weapon_mod") return false;
      const cat = this.getWeaponCategory(weaponItem.id);
      if (!cat) return false;
      const mCat = modDef.modCategory || "all";
      if (mCat === "all") return true;
      if (mCat === "ranged") return cat === "ballistic" || cat === "energy";
      return mCat === cat;
    },
    recalcProps: function(weaponItem) {
      if (!weaponItem) return;
      const def = typeof Game !== "undefined" && Game.items ? Game.items[weaponItem.id] : null;
      const baseName = weaponItem._baseName || (weaponItem.isLegendary ? weaponItem.name : null) || def && def.name || weaponItem.name || weaponItem.id;
      if (!weaponItem._baseName) weaponItem._baseName = baseName;
      const mods = weaponItem.mods && typeof weaponItem.mods === "object" ? weaponItem.mods : {};
      const modIds = Object.values(mods).filter(Boolean);
      if (!weaponItem.props) weaponItem.props = {};
      const isCaravanTuned = !!weaponItem.props.caravanTuned;
      if (modIds.length === 0 && !isCaravanTuned) {
        delete weaponItem.props.modDmgMult;
        delete weaponItem.props.hitBonus;
        delete weaponItem.props.critBonus;
        delete weaponItem.props.ammoReduction;
        delete weaponItem.props.modCount;
        delete weaponItem.props.modValBonus;
        if (weaponItem._preModName !== void 0) {
          weaponItem.props.name = weaponItem._preModName;
          if (!weaponItem.props.name) delete weaponItem.props.name;
        }
        if (weaponItem.isLegendary) weaponItem.name = baseName;
        return;
      }
      let dmgBonus = isCaravanTuned ? 0.15 : 0;
      let hitBonus = isCaravanTuned ? 10 : 0;
      let critBonus = 0;
      let ammoReduction = 0;
      let valBonus = isCaravanTuned ? 0.15 : 0;
      for (const mId of modIds) {
        const mDef = Game.items && Game.items[mId];
        const b = mDef && mDef.modBonus;
        if (!b) continue;
        if (b.dmgMult) dmgBonus += b.dmgMult;
        if (b.hitBonus) hitBonus += b.hitBonus;
        if (b.critBonus) critBonus += b.critBonus;
        if (b.ammoReduction) ammoReduction += b.ammoReduction;
        if (b.valMult) valBonus += b.valMult;
      }
      if (weaponItem._preModName === void 0) {
        weaponItem._preModName = weaponItem.props.name || "";
      }
      const synergyDmg = modIds.length >= 2 ? 0.05 * (modIds.length - 1) : 0;
      const synergyHit = modIds.length >= 2 ? 5 : 0;
      weaponItem.props.modDmgMult = Number((1 + dmgBonus + synergyDmg).toFixed(2));
      weaponItem.props.hitBonus = hitBonus + synergyHit;
      weaponItem.props.critBonus = critBonus;
      weaponItem.props.ammoReduction = ammoReduction;
      weaponItem.props.modCount = modIds.length;
      weaponItem.props.modValBonus = valBonus;
      weaponItem.props.modSynergy = modIds.length >= 3 ? "MEISTERWERK (3/3: +10% DMG, +5% TREFFER)" : modIds.length === 2 ? "ABGESTIMMT (2/3: +5% DMG, +5% TREFFER)" : null;
      const cleanBase = weaponItem._preModName || baseName;
      const tag = modIds.length > 0 ? `[MODx${modIds.length}${isCaravanTuned ? "+" : ""}] ` : "[JUSTIERT] ";
      const modName = `${tag}${cleanBase}`;
      weaponItem.props.name = modName;
      if (weaponItem.isLegendary) weaponItem.name = modName;
    },
    getTargetWeapon: function(targetType, targetIndex) {
      if (!Game || !Game.state) return null;
      if (targetType === "equip") {
        const w = Game.state.equip && Game.state.equip.weapon;
        return w && w.id && w.id !== "fists" ? w : null;
      }
      if (targetType === "inv") {
        const item = Game.state.inventory && Game.state.inventory[targetIndex];
        const def = item && Game.items && Game.items[item.id];
        return item && def && def.type === "weapon" && item.id !== "fists" ? item : null;
      }
      return null;
    },
    installMod: function(targetType, targetIndex, modInvIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state) return false;
      const modEntry = Game.state.inventory && Game.state.inventory[modInvIndex];
      const modDef = modEntry && Game.items && Game.items[modEntry.id];
      let weapon = this.getTargetWeapon(targetType, targetIndex);
      if (!weapon || !modDef) return false;
      if (!this.isCompatible(weapon, modDef)) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`${modDef.name} passt nicht auf diese Waffe.`, "text-red-500");
        return false;
      }
      const slot = modDef.modSlot || "misc";
      if (!weapon.mods) weapon.mods = {};
      const existingModId = weapon.mods[slot];
      if (!existingModId && Object.keys(weapon.mods).length >= this.MAX_MODS) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`Maximal ${this.MAX_MODS} Mods pro Waffe möglich.`, "text-red-500");
        return false;
      }
      if (targetType === "inv" && (weapon.count || 1) > 1) {
        if (Game.getUsedSlots() >= Game.getMaxSlots()) {
          if (typeof UI !== "undefined" && UI.log) UI.log("Inventar voll — kein Platz für modifizierte Waffe!", "text-red-500");
          return false;
        }
        weapon.count -= 1;
        const singleCopy = JSON.parse(JSON.stringify(weapon));
        singleCopy.count = 1;
        Game.state.inventory.push(singleCopy);
        weapon = singleCopy;
      }
      const installedModId = modEntry.id;
      modEntry.count -= 1;
      if (modEntry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
      if (existingModId) {
        Game.addToInventory(existingModId, 1);
      }
      weapon.mods[slot] = installedModId;
      this.recalcProps(weapon);
      if (typeof Game.updateQuestProgress === "function") {
        Game.updateQuestProgress("weapon_mod", "any", 1);
        const count = Object.keys(weapon.mods).filter((k) => !!weapon.mods[k]).length;
        if (count >= 2) {
          Game.updateQuestProgress("weapon_mod_multi", "2", 1);
          Game.updateQuestProgress("weapon_mod_multi", "any", 1);
        }
      }
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${modDef.name} eingebaut!`, "text-[#39ff14] font-bold");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    },
    scrapMod: function(modInvIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
      const entry = Game.state.inventory[modInvIndex];
      const def = entry && Game.items && Game.items[entry.id];
      if (!entry || !def || def.type !== "weapon_mod" || (entry.count || 0) <= 0) return false;
      entry.count -= 1;
      if (entry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
      Game.addToInventory("screws", 2);
      Game.addToInventory("springs", 1);
      Game.addToInventory("circuit", 1);
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${def.name} zerlegt: +2 Schrauben, +1 Feder, +1 Schaltkreis.`, "text-yellow-300");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    },
    removeMod: function(targetType, targetIndex, slot) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state) return false;
      const weapon = this.getTargetWeapon(targetType, targetIndex);
      if (!weapon || !weapon.mods || !weapon.mods[slot]) return false;
      const modId = weapon.mods[slot];
      if (!Game.addToInventory(modId, 1)) return false;
      delete weapon.mods[slot];
      this.recalcProps(weapon);
      const modDef = Game.items && Game.items[modId];
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${modDef ? modDef.name : modId} ausgebaut.`, "text-yellow-400");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    }
  };
  window.ArmorMods = {
    MAX_MODS: 2,
    ARMOR_SLOTS: ["body", "head", "arms", "legs", "feet", "back"],
    SLOT_LABELS: {
      lining: "Futter",
      utility: "Taschen",
      plating: "Panzerung",
      frame: "Servo"
    },
    getArmorCategory: function(item) {
      if (!item) return null;
      const def = typeof Game !== "undefined" && Game.items ? Game.items[item.id] : null;
      const t = item.type || def && def.type || "";
      if (t === "back") return "back";
      if (["body", "head", "arms", "legs", "feet"].includes(t)) return "armor";
      return null;
    },
    isCompatible: function(armorItem, modDef) {
      if (!armorItem || !modDef || modDef.type !== "armor_mod") return false;
      const cat = this.getArmorCategory(armorItem);
      if (!cat) return false;
      const mCat = modDef.modCategory || "all";
      if (mCat === "all") return true;
      return mCat === cat;
    },
    recalcProps: function(armorItem) {
      if (!armorItem) return;
      const def = typeof Game !== "undefined" && Game.items ? Game.items[armorItem.id] : null;
      const baseName = armorItem._baseName || (armorItem.isLegendary ? armorItem.name : null) || def && def.name || armorItem.name || armorItem.id;
      if (!armorItem._baseName) armorItem._baseName = baseName;
      const mods = armorItem.mods && typeof armorItem.mods === "object" ? armorItem.mods : {};
      const modIds = Object.values(mods).filter(Boolean);
      if (!armorItem.props) armorItem.props = {};
      if (modIds.length === 0) {
        delete armorItem.props.modDef;
        delete armorItem.props.modCount;
        delete armorItem.props.modValBonus;
        if (armorItem._preModBonus !== void 0) {
          if (armorItem._preModBonus) armorItem.props.bonus = { ...armorItem._preModBonus };
          else delete armorItem.props.bonus;
        } else {
          delete armorItem.props.bonus;
        }
        if (armorItem._preModName !== void 0) {
          armorItem.props.name = armorItem._preModName;
          if (!armorItem.props.name) delete armorItem.props.name;
        }
        if (armorItem.isLegendary) armorItem.name = baseName;
        return;
      }
      if (armorItem._preModName === void 0) {
        armorItem._preModName = armorItem.props.name || "";
      }
      if (armorItem._preModBonus === void 0) {
        armorItem._preModBonus = armorItem.props.bonus ? { ...armorItem.props.bonus } : null;
      }
      let modDef = 0;
      let valBonus = 0;
      const modBonus = armorItem._preModBonus ? { ...armorItem._preModBonus } : {};
      for (const mId of modIds) {
        const mDef = Game.items && Game.items[mId];
        const b = mDef && mDef.modBonus;
        if (!b) continue;
        if (b.def) modDef += b.def;
        if (b.valMult) valBonus += b.valMult;
        for (const [k, v] of Object.entries(b)) {
          if (k === "def" || k === "valMult" || typeof v !== "number") continue;
          modBonus[k] = (modBonus[k] || 0) + v;
        }
      }
      armorItem.props.modDef = modDef;
      armorItem.props.modCount = modIds.length;
      armorItem.props.modValBonus = valBonus;
      if (Object.keys(modBonus).length > 0) armorItem.props.bonus = modBonus;
      else delete armorItem.props.bonus;
      const cleanBase = armorItem._preModName || baseName;
      const modName = `[AMODx${modIds.length}] ${cleanBase}`;
      armorItem.props.name = modName;
      if (armorItem.isLegendary) armorItem.name = modName;
      if (armorItem._fromInv) {
        armorItem._fromInv.mods = { ...armorItem.mods };
        armorItem._fromInv.props = JSON.parse(JSON.stringify(armorItem.props));
        armorItem._fromInv._baseName = armorItem._baseName;
        armorItem._fromInv._preModName = armorItem._preModName;
        armorItem._fromInv._preModBonus = armorItem._preModBonus ? { ...armorItem._preModBonus } : null;
      }
    },
    getTargetArmor: function(targetType, targetIndexOrSlot) {
      if (!Game || !Game.state) return null;
      if (targetType === "equip") {
        const slot = String(targetIndexOrSlot || "");
        if (!this.ARMOR_SLOTS.includes(slot)) return null;
        const eq = Game.state.equip && Game.state.equip[slot];
        return eq && eq.id ? eq : null;
      }
      if (targetType === "inv") {
        const item = Game.state.inventory && Game.state.inventory[targetIndexOrSlot];
        return item && this.getArmorCategory(item) ? item : null;
      }
      return null;
    },
    installMod: function(targetType, targetIndexOrSlot, modInvIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state) return false;
      const modEntry = Game.state.inventory && Game.state.inventory[modInvIndex];
      const modDef = modEntry && Game.items && Game.items[modEntry.id];
      let armor = this.getTargetArmor(targetType, targetIndexOrSlot);
      if (!armor || !modDef) return false;
      if (!this.isCompatible(armor, modDef)) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`${modDef.name} passt nicht auf dieses Teil.`, "text-red-500");
        return false;
      }
      const slot = modDef.modSlot || "lining";
      if (!armor.mods) armor.mods = {};
      const existingModId = armor.mods[slot];
      if (!existingModId && Object.keys(armor.mods).filter((k) => !!armor.mods[k]).length >= this.MAX_MODS) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`Maximal ${this.MAX_MODS} Rüstungs-Mods pro Teil.`, "text-red-500");
        return false;
      }
      if (targetType === "inv" && (armor.count || 1) > 1) {
        if (Game.getUsedSlots() >= Game.getMaxSlots()) {
          if (typeof UI !== "undefined" && UI.log) UI.log("Inventar voll — kein Platz für modifizierte Rüstung!", "text-red-500");
          return false;
        }
        armor.count -= 1;
        const singleCopy = JSON.parse(JSON.stringify(armor));
        singleCopy.count = 1;
        Game.state.inventory.push(singleCopy);
        armor = singleCopy;
      }
      const installedModId = modEntry.id;
      modEntry.count -= 1;
      if (modEntry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
      if (existingModId) Game.addToInventory(existingModId, 1);
      armor.mods[slot] = installedModId;
      this.recalcProps(armor);
      if (typeof Game.recalcStats === "function") Game.recalcStats();
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${modDef.name} montiert!`, "text-[#39ff14] font-bold");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    },
    removeMod: function(targetType, targetIndexOrSlot, slot) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state) return false;
      const armor = this.getTargetArmor(targetType, targetIndexOrSlot);
      if (!armor || !armor.mods || !armor.mods[slot]) return false;
      const modId = armor.mods[slot];
      if (!Game.addToInventory(modId, 1)) return false;
      delete armor.mods[slot];
      this.recalcProps(armor);
      if (typeof Game.recalcStats === "function") Game.recalcStats();
      const modDef = Game.items && Game.items[modId];
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${modDef ? modDef.name : modId} ausgebaut.`, "text-yellow-400");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    },
    scrapMod: function(modInvIndex) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
      const entry = Game.state.inventory[modInvIndex];
      const def = entry && Game.items && Game.items[entry.id];
      if (!entry || !def || def.type !== "armor_mod" || (entry.count || 0) <= 0) return false;
      entry.count -= 1;
      if (entry.count <= 0) Game.state.inventory.splice(modInvIndex, 1);
      Game.addToInventory("junk_metal", 2);
      Game.addToInventory("screws", 2);
      Game.addToInventory("adhesive", 1);
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`${def.name} zerlegt: +2 Schrott, +2 Schrauben, +1 Kleber.`, "text-yellow-300");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return true;
    }
  };
  window.LegendaryForge = {
    CAPS_COST: 200,
    PART_ID: "legendary_part",
    WEAPON_AFFIXES: [
      { id: "brutal", label: "Brutale Veredelung", dmgMult: 1.25, desc: "+25% Waffenschaden" },
      { id: "vampire", label: "Vampirische Veredelung", effectHeal: 6, desc: "+6 TP Heilung pro Treffer" },
      { id: "ap", label: "Panzerbrechende Veredelung", armorPierce: 0.25, desc: "+25% Rüstungsdurchschlag" },
      { id: "precision", label: "Scharfäugige Veredelung", hitBonus: 12, critBonus: 10, desc: "+12% Treffer & +10% Krit" },
      { id: "atomic", label: "Atomare Veredelung", dmgMult: 1.15, effectRad: 10, desc: "+15% DMG & +10 Strahlung" }
    ],
    ARMOR_AFFIXES: [
      { id: "bastion", label: "Bastions-Panzerung", def: 3, desc: "+3 DEF" },
      { id: "leadcore", label: "Strahlenschild-Kern", bonus: { RAD_RESIST: 20 }, desc: "+20 RAD-Resistenz" },
      { id: "cargo", label: "Raumwunder-Futter", bonus: { slots: 2 }, desc: "+2 Inventar-Slots" },
      { id: "tactical", label: "Taktische Servonaht", bonus: { PER: 1, AGI: 1 }, desc: "+1 PER & +1 AGI" }
    ],
    _pickAffix: function(pool, currentId) {
      if (!Array.isArray(pool) || pool.length === 0) return null;
      const choices = currentId && pool.length > 1 ? pool.filter((a) => a.id !== currentId) : pool;
      return choices[Math.floor(Math.random() * choices.length)];
    },
    getModuleCount: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s || !Array.isArray(s.inventory)) return 0;
      return s.inventory.filter((i) => i && i.id === this.PART_ID).reduce((sum, i) => sum + (Number(i.count) || 0), 0);
    },
    _consumeCost: function() {
      if (!Game || !Game.state) return false;
      if ((Game.state.caps || 0) < this.CAPS_COST) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`Zu wenig Kronkorken (${this.CAPS_COST} KK benötigt).`, "text-red-500");
        return false;
      }
      if (this.getModuleCount(Game.state) < 1) {
        if (typeof UI !== "undefined" && UI.log) UI.log("1× Legendäres Modul benötigt!", "text-red-500");
        return false;
      }
      if (!Game.removeFromInventory(this.PART_ID, 1)) return false;
      Game.state.caps -= this.CAPS_COST;
      return true;
    },
    forgeWeapon: function(targetType, targetIndex, forcedAffixId) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state || !window.WeaponMods) return false;
      let weapon = window.WeaponMods.getTargetWeapon(targetType, targetIndex);
      if (!weapon) return false;
      if ((Game.state.caps || 0) < this.CAPS_COST || this.getModuleCount(Game.state) < 1) {
        this._consumeCost();
        return false;
      }
      if (targetType === "inv" && (weapon.count || 1) > 1) {
        if (Game.getUsedSlots() >= Game.getMaxSlots()) {
          if (typeof UI !== "undefined" && UI.log) UI.log("Inventar voll — kein Platz für veredelte Waffe!", "text-red-500");
          return false;
        }
        weapon.count -= 1;
        const singleCopy = JSON.parse(JSON.stringify(weapon));
        singleCopy.count = 1;
        Game.state.inventory.push(singleCopy);
        weapon = singleCopy;
      }
      if (!this._consumeCost()) return false;
      if (!weapon.props) weapon.props = {};
      const currentId = weapon.props.legendaryAffix || null;
      const affix = forcedAffixId && this.WEAPON_AFFIXES.find((a) => a.id === forcedAffixId) || this._pickAffix(this.WEAPON_AFFIXES, currentId);
      delete weapon.props.legendaryDmgMult;
      delete weapon.props.legendaryHitBonus;
      delete weapon.props.legendaryCritBonus;
      delete weapon.props.legendaryArmorPierce;
      delete weapon.props.legendaryEffectHeal;
      delete weapon.props.legendaryEffectRad;
      weapon.props.legendaryAffix = affix.id;
      weapon.props.legendaryLabel = affix.label;
      weapon.props.legendaryDesc = affix.desc;
      if (affix.dmgMult) weapon.props.legendaryDmgMult = affix.dmgMult;
      if (affix.hitBonus) weapon.props.legendaryHitBonus = affix.hitBonus;
      if (affix.critBonus) weapon.props.legendaryCritBonus = affix.critBonus;
      if (affix.armorPierce) weapon.props.legendaryArmorPierce = affix.armorPierce;
      if (affix.effectHeal) weapon.props.legendaryEffectHeal = affix.effectHeal;
      if (affix.effectRad) weapon.props.legendaryEffectRad = affix.effectRad;
      weapon.isLegendary = true;
      if (!weapon.uid) weapon.uid = "FORGE_" + Date.now();
      const def = Game.items && Game.items[weapon.id];
      const baseName = weapon._baseName || weapon.name || def && def.name || weapon.id;
      const starBase = baseName.includes("★") ? baseName : `${baseName} ★`;
      weapon._baseName = starBase;
      if (weapon._preModName !== void 0) weapon._preModName = starBase;
      if (!weapon.mods || Object.keys(weapon.mods).length === 0) {
        weapon.name = starBase;
        weapon.props.name = starBase;
      } else {
        window.WeaponMods.recalcProps(weapon);
      }
      if (typeof Game.recalcStats === "function") Game.recalcStats();
      if (typeof Game.updateQuestProgress === "function") Game.updateQuestProgress("legendary_forge", "any", 1);
      if (Game.state) {
        if (!Game.state.statsLog) Game.state.statsLog = {};
        Game.state.statsLog.forgedCount = (Number(Game.state.statsLog.forgedCount) || 0) + 1;
        if (window.WastelandChronicle) {
          window.WastelandChronicle.record(Game.state, "★", `Waffe veredelt: ${weapon.props.name || weapon.name}`);
        }
      }
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`🌟 LEGENDÄRE VEREDELUNG: ${weapon.props.name || weapon.name} (${affix.label}: ${affix.desc})!`, "text-yellow-300 font-bold");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return affix;
    },
    forgeArmor: function(targetType, targetIndexOrSlot, forcedAffixId) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      if (!Game || !Game.state || !window.ArmorMods) return false;
      let armor = window.ArmorMods.getTargetArmor(targetType, targetIndexOrSlot);
      if (!armor) return false;
      if ((Game.state.caps || 0) < this.CAPS_COST || this.getModuleCount(Game.state) < 1) {
        this._consumeCost();
        return false;
      }
      if (targetType === "inv" && (armor.count || 1) > 1) {
        if (Game.getUsedSlots() >= Game.getMaxSlots()) {
          if (typeof UI !== "undefined" && UI.log) UI.log("Inventar voll — kein Platz für veredelte Rüstung!", "text-red-500");
          return false;
        }
        armor.count -= 1;
        const singleCopy = JSON.parse(JSON.stringify(armor));
        singleCopy.count = 1;
        Game.state.inventory.push(singleCopy);
        armor = singleCopy;
      }
      if (!this._consumeCost()) return false;
      if (!armor.props) armor.props = {};
      const currentId = armor.props.legendaryAffix || null;
      const affix = forcedAffixId && this.ARMOR_AFFIXES.find((a) => a.id === forcedAffixId) || this._pickAffix(this.ARMOR_AFFIXES, currentId);
      delete armor.props.legendaryDef;
      delete armor.props.legendaryBonus;
      armor.props.legendaryAffix = affix.id;
      armor.props.legendaryLabel = affix.label;
      armor.props.legendaryDesc = affix.desc;
      if (typeof affix.def === "number") armor.props.legendaryDef = affix.def;
      if (affix.bonus) armor.props.legendaryBonus = { ...affix.bonus };
      armor.isLegendary = true;
      if (!armor.uid) armor.uid = "FORGE_" + Date.now();
      const def = Game.items && Game.items[armor.id];
      const baseName = armor._baseName || armor.name || def && def.name || armor.id;
      const starBase = baseName.includes("★") ? baseName : `${baseName} ★`;
      armor._baseName = starBase;
      if (armor._preModName !== void 0) armor._preModName = starBase;
      if (!armor.mods || Object.keys(armor.mods).length === 0) {
        armor.name = starBase;
        armor.props.name = starBase;
      } else {
        window.ArmorMods.recalcProps(armor);
      }
      if (armor._fromInv) {
        armor._fromInv.isLegendary = true;
        armor._fromInv.uid = armor.uid;
        armor._fromInv.name = armor.name;
        armor._fromInv._baseName = armor._baseName;
        armor._fromInv.props = JSON.parse(JSON.stringify(armor.props));
      }
      if (typeof Game.recalcStats === "function") Game.recalcStats();
      if (typeof Game.updateQuestProgress === "function") Game.updateQuestProgress("legendary_forge", "any", 1);
      if (Game.state) {
        if (!Game.state.statsLog) Game.state.statsLog = {};
        Game.state.statsLog.forgedCount = (Number(Game.state.statsLog.forgedCount) || 0) + 1;
        if (window.WastelandChronicle) {
          window.WastelandChronicle.record(Game.state, "★", `Rüstung veredelt: ${armor.props.name || armor.name}`);
        }
      }
      if (typeof UI !== "undefined") {
        if (UI.log) UI.log(`🌟 LEGENDÄRE VEREDELUNG: ${armor.props.name || armor.name} (${affix.label}: ${affix.desc})!`, "text-yellow-300 font-bold");
        if (UI.update) UI.update();
      }
      Game.saveGame();
      return affix;
    }
  };
  window.ArmorSets = {
    SETS: [
      {
        id: "raider",
        name: "Raider-Set",
        pieces: ["raider_armor", "raider_helm", "raider_arm_l", "raider_leg_r"],
        tiers: [
          { count: 2, label: "2/4", bonus: { DEF: 2, STR: 1 }, desc: "+2 DEF, +1 STR" },
          { count: 4, label: "4/4", bonus: { DEF: 5, STR: 2, END: 1 }, desc: "+5 DEF, +2 STR, +1 END" }
        ]
      },
      {
        id: "leather",
        name: "Leder-Set",
        pieces: ["leather_armor", "leather_helm", "bracers_leather", "pants_leather", "boots_leather"],
        tiers: [
          { count: 2, label: "2/5", bonus: { DEF: 2, AGI: 1 }, desc: "+2 DEF, +1 AGI" },
          { count: 4, label: "4/5", bonus: { DEF: 5, AGI: 2, PER: 1 }, desc: "+5 DEF, +2 AGI, +1 PER" }
        ]
      },
      {
        id: "metal",
        name: "Metall-Set",
        pieces: ["metal_armor", "helmet_metal", "metal_arms", "greaves_metal"],
        tiers: [
          { count: 2, label: "2/4", bonus: { DEF: 3, END: 2 }, desc: "+3 DEF, +2 END" },
          { count: 4, label: "4/4", bonus: { DEF: 7, END: 3, RAD_RESIST: 10 }, desc: "+7 DEF, +3 END, +10 RAD-Schutz" }
        ]
      },
      {
        id: "combat",
        name: "Kampf-Set",
        pieces: ["combat_armor", "helmet_combat", "combat_arms", "combat_legs", "boots_combat"],
        tiers: [
          { count: 2, label: "2/5", bonus: { DEF: 4, STR: 1, END: 1 }, desc: "+4 DEF, +1 STR, +1 END" },
          { count: 4, label: "4/5", bonus: { DEF: 8, STR: 2, END: 2, CRIT: 5 }, desc: "+8 DEF, +2 STR, +2 END, +5% Krit" }
        ]
      },
      {
        id: "synth",
        name: "Synth-Set",
        pieces: ["synth_armor", "synth_helmet"],
        tiers: [
          { count: 2, label: "2/2", bonus: { DEF: 5, INT: 2, PER: 2, RAD_RESIST: 15 }, desc: "+5 DEF, +2 INT, +2 PER, +15 RAD-Schutz" }
        ]
      },
      {
        id: "hazmat",
        name: "Strahlenläufer-Set",
        pieces: ["hazmat_suit", "gas_mask"],
        tiers: [
          { count: 2, label: "2/2", bonus: { DEF: 3, PER: 1, RAD_RESIST: 25 }, desc: "+3 DEF, +1 PER, +25 RAD-Schutz" }
        ]
      },
      {
        id: "drifter",
        name: "Ödland-Streuner-Set",
        pieces: ["cap_baseball", "jeans", "boots_worn"],
        tiers: [
          { count: 2, label: "2/3", bonus: { DEF: 2, AGI: 1 }, desc: "+2 DEF, +1 AGI" },
          { count: 3, label: "3/3", bonus: { DEF: 4, AGI: 2, LUC: 1 }, desc: "+4 DEF, +2 AGI, +1 LUC" }
        ]
      }
    ],
    getActiveSets: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s || !s.equip) return [];
      const equippedIds = /* @__PURE__ */ new Set();
      for (const slot of ["body", "head", "arms", "legs", "feet"]) {
        const item = s.equip[slot];
        if (item && item.id) equippedIds.add(item.id);
      }
      const active = [];
      for (const setDef of this.SETS) {
        const count = setDef.pieces.filter((id) => equippedIds.has(id)).length;
        if (count === 0) continue;
        let bestTier = null;
        for (const tier of setDef.tiers) {
          if (count >= tier.count) bestTier = tier;
        }
        if (bestTier) {
          active.push({
            id: setDef.id,
            name: setDef.name,
            count,
            total: setDef.pieces.length,
            tier: bestTier,
            bonus: bestTier.bonus,
            desc: bestTier.desc
          });
        }
      }
      return active;
    },
    getTotalBonus: function(key, state) {
      let sum = 0;
      for (const entry of this.getActiveSets(state)) {
        if (entry.bonus && typeof entry.bonus[key] === "number") sum += entry.bonus[key];
      }
      return sum;
    }
  };
  Object.assign(Game, {
    getMaxSlots: function() {
      let base = 10;
      if (this.state.stats) base += this.state.stats.STR || 1;
      const strongBack = this.getPerkLevel("strong_back");
      if (strongBack > 0) base += strongBack * 5;
      if (this.state.equip) {
        const pack = this.state.equip.back;
        if (pack) {
          let packBonus = 0;
          if (pack.bonus && pack.bonus.slots) packBonus += pack.bonus.slots;
          else if (this.items[pack.id] && this.items[pack.id].bonus && this.items[pack.id].bonus.slots) {
            packBonus += this.items[pack.id].bonus.slots;
          }
          if (pack.props && pack.props.bonus && pack.props.bonus.slots) packBonus += pack.props.bonus.slots;
          if (pack.props && pack.props.legendaryBonus && pack.props.legendaryBonus.slots) packBonus += pack.props.legendaryBonus.slots;
          base += packBonus;
        }
        for (const slot of ["body", "head", "arms", "legs", "feet"]) {
          const piece = this.state.equip[slot];
          if (piece && piece.props && piece.props.bonus && piece.props.bonus.slots) {
            base += piece.props.bonus.slots;
          }
          if (piece && piece.props && piece.props.legendaryBonus && piece.props.legendaryBonus.slots) {
            base += piece.props.legendaryBonus.slots;
          }
        }
      }
      if (window.CompanionSystem && typeof window.CompanionSystem.getSlotBonus === "function") {
        base += window.CompanionSystem.getSlotBonus(this.state);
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
      if (typeof itemId === "string" && this.LEGACY_ITEM_MAP && this.LEGACY_ITEM_MAP[itemId]) {
        itemId = this.LEGACY_ITEM_MAP[itemId];
      }
      if (!itemId || typeof itemId !== "string" || itemId === "undefined" || !this.items[itemId] && itemId !== "ammo") {
        return false;
      }
      if (itemId === "camp_kit") {
        const hasCamp = this.state.inventory.some((i) => i.id === "camp_kit");
        if (hasCamp) return false;
      }
      const limit = this.getStackLimit(itemId);
      let remaining = count;
      let added = false;
      let isActuallyNew = false;
      const incomingSimple = !fullItemObj || this.istEinfacherStapel({ ...fullItemObj, id: itemId, count });
      if (limit > 1 && incomingSimple) {
        for (let item of this.state.inventory) {
          if (item.id === itemId && this.istEinfacherStapel(item) && item.count < limit) {
            const space = limit - item.count;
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
          const take = Math.min(limit, remaining);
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
        let name5 = fullItemObj && fullItemObj.name ? fullItemObj.name : props && props.name ? props.name : itemDef ? itemDef.name : itemId;
        const color = props && props.color ? props.color.split(" ")[0] : "text-green-400";
        if (itemId !== "ammo" || count < 10) {
          UI.log(`+ ${name5} (${count})`, color);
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
      let name5 = item.props && item.props.name ? item.props.name : item.name || def.name;
      this.state.inventory.splice(invIndex, 1);
      if (item.id === "ammo") this.syncAmmo();
      UI.log(`${name5} weggeworfen.`, "text-red-500 italic");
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
      let name5 = item.props && item.props.name ? item.props.name : item.name || def.name;
      let value = def.cost || 5;
      const isLegendaryItem = Boolean(item.isLegendary || item.props && item.props.legendaryAffix);
      if (isLegendaryItem) value *= 2;
      let scrapAmount = Math.max(1, Math.floor(value / 10));
      const perkLvl = this.getPerkLevel("scrapper");
      const masterCraftLvl = this.getPerkLevel("master_crafter");
      if (perkLvl > 0) scrapAmount += perkLvl;
      if (masterCraftLvl > 0) scrapAmount += masterCraftLvl;
      const outputs = [{ id: "junk_metal", count: scrapAmount }];
      if (isLegendaryItem && this.items && this.items.legendary_part) {
        outputs.push({ id: "legendary_part", count: 1 });
      }
      if (item.mods && typeof item.mods === "object") {
        for (const modId of Object.values(item.mods)) {
          if (modId && this.items && this.items[modId]) {
            outputs.push({ id: modId, count: 1 });
          }
        }
      }
      const screwChance = 0.3 + perkLvl * 0.15;
      const isComplex = def.type === "weapon" || def.type === "junk" || def.type === "tool";
      if (isComplex && Math.random() < screwChance) {
        let screws = Math.max(1, Math.floor(value / 50));
        if (perkLvl >= 2 && Math.random() < 0.4) screws *= 2;
        outputs.push({ id: "screws", count: screws });
      }
      if (isComplex && masterCraftLvl >= 2 && !outputs.some((o) => o.id === "screws")) {
        outputs.push({ id: "screws", count: 1 });
      }
      const plasticChance = 0.2 + perkLvl * 0.15;
      if (value >= 100 && Math.random() < plasticChance) {
        outputs.push({ id: "plastic", count: perkLvl >= 3 ? 2 : 1 });
      }
      const probe = this.state.inventory.map((entry) => ({ ...entry }));
      if (probe[invIndex].count > 1) probe[invIndex].count--;
      else probe.splice(invIndex, 1);
      for (const output of outputs) {
        const limit = this.getStackLimit(output.id);
        let rest = output.count;
        for (const entry of probe) {
          if (entry.id !== output.id || !this.istEinfacherStapel(entry)) continue;
          const n = Math.min(rest, Math.max(0, limit - entry.count));
          entry.count += n;
          rest -= n;
        }
        while (rest > 0) {
          if (probe.length >= this.getMaxSlots()) {
            UI.log("Nicht genug Platz für die Materialien.", "text-red-500");
            return;
          }
          const n = Math.min(limit, rest);
          probe.push({ id: output.id, count: n });
          rest -= n;
        }
      }
      if (item.count > 1) item.count--;
      else this.state.inventory.splice(invIndex, 1);
      for (const output of outputs) this.addToInventory(output.id, output.count);
      let msg = `Zerlegt: ${name5} -> ${scrapAmount}x Schrott`;
      for (const output of outputs.slice(1)) {
        const oName = this.items[output.id] && this.items[output.id].name || output.id;
        msg += `, ${output.count}x ${oName}`;
      }
      if (this.state.statsLog) {
        this.state.statsLog.scrapped = (Number(this.state.statsLog.scrapped) || 0) + 1;
      }
      if (window.PipAudio && typeof window.PipAudio.play === "function") window.PipAudio.play("craft");
      UI.log(msg, isLegendaryItem ? "text-yellow-300 font-bold" : "text-orange-400 font-bold");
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
      const masterCraftLvl = typeof this.getPerkLevel === "function" ? this.getPerkLevel("master_crafter") : 0;
      const bonusCount = masterCraftLvl > 0 && ["ammo", "med", "cooking"].includes(recipe.type) ? masterCraftLvl : 0;
      const outCount = (recipe.count || 1) + bonusCount;
      const limit = this.getStackLimit(outputId);
      const frei = danach.filter((i) => i.id === outputId && this.istEinfacherStapel(i)).reduce((n, i) => n + Math.max(0, limit - i.count), 0);
      const slots = Math.max(0, this.getMaxSlots() - danach.length);
      if (outCount > frei + slots * limit || outputId === "camp_kit" && danach.some((i) => i.id === "camp_kit")) {
        UI.log("Nicht genug Platz für das hergestellte Item.", "text-red-500");
        return;
      }
      for (const [reqId, needed] of Object.entries(recipe.req)) this.removeFromInventory(reqId, needed);
      this.addToInventory(outputId, outCount);
      const bonusText = bonusCount > 0 ? ` (+${bonusCount} Meister-Tüftler)` : "";
      UI.log(`Hergestellt: ${outCount}x ${recipe.out === "AMMO" ? "Munition" : this.items[recipe.out].name}${bonusText}`, "text-green-400 font-bold");
      if (typeof Game.updateQuestProgress === "function" && recipe.out !== "AMMO") {
        Game.updateQuestProgress("collect", recipe.out, outCount);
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
      if (item.uid || item.isLegendary || item.mods || item.props) {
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
          if (oldEquip.uid || oldEquip.isLegendary || oldEquip.mods || oldEquip.props) {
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
        let healAmt = itemDef.raw.heal || 0;
        if (this.state && this.state.hardcoreMode && healAmt > 0) healAmt = Math.max(1, Math.floor(healAmt * 0.75));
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
        let colaHeal = itemDef.val || 15;
        if (this.state && this.state.hardcoreMode) colaHeal = Math.max(1, Math.floor(colaHeal * 0.75));
        this.state.hp = Math.min(this.state.hp + colaHeal, effectiveMax);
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
          if (this.state && this.state.hardcoreMode && healAmt > 0) {
            healAmt = Math.max(1, Math.floor(healAmt * 0.75));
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
              if (totalHeal > 0) UI.log(`Verwendet: ${countToUse}x ${itemDef.name} (+${totalHeal} HP)`, "text-blue-400");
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
            if (oldEquip._fromInv && oldEquip._fromInv.id) this.state.inventory.push(oldEquip._fromInv);
            else {
              const fallbackId = oldEquip.id || Object.keys(this.items).find((k) => this.items[k].name === oldEquip.name);
              if (oldEquip.uid || oldEquip.mods || oldEquip.props) {
                const { _fromInv, ...rest } = oldEquip;
                if (fallbackId) this.state.inventory.push({ ...rest, id: fallbackId, count: 1, isNew: true });
              } else if (fallbackId) {
                this.state.inventory.push({ id: fallbackId, count: 1, isNew: true });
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
    buffBonus: function(key) {
      if (!this.state || !Array.isArray(this.state.buffs)) return 0;
      const jetzt = Date.now();
      let summe = 0;
      for (const buff of this.state.buffs) {
        if (!buff || !buff.bonus) continue;
        if (buff.expires && buff.expires <= jetzt) continue;
        if (typeof buff.bonus[key] === "number") summe += buff.bonus[key];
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
  window.EquipLoadouts = {
    SLOTS: ["back", "weapon", "body", "head", "arms", "legs", "feet"],
    DEFAULT_NAMES: { 1: "⚔️ KAMPF", 2: "☢️ ÖDLAND" },
    ensureState: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s) return null;
      if (!s.loadouts || typeof s.loadouts !== "object") {
        s.loadouts = {
          1: { name: this.DEFAULT_NAMES[1], slots: null },
          2: { name: this.DEFAULT_NAMES[2], slots: null }
        };
      }
      for (const k of [1, 2]) {
        if (!s.loadouts[k] || typeof s.loadouts[k] !== "object") {
          s.loadouts[k] = { name: this.DEFAULT_NAMES[k], slots: null };
        }
        if (!s.loadouts[k].name) s.loadouts[k].name = this.DEFAULT_NAMES[k];
      }
      return s.loadouts;
    },
    _sig: function(item) {
      if (!item || !item.id) return null;
      return {
        id: item.id,
        uid: item.uid || null,
        name: item.props && item.props.name || item.name || null,
        isLegendary: Boolean(item.isLegendary || item.props && item.props.legendaryAffix),
        modsKey: item.mods ? JSON.stringify(item.mods) : null
      };
    },
    _matches: function(item, sig, strict = true) {
      if (!item || !sig) return false;
      if (item.id !== sig.id) return false;
      if (!strict) return true;
      if (sig.uid && item.uid && item.uid !== sig.uid) return false;
      if (sig.isLegendary !== Boolean(item.isLegendary || item.props && item.props.legendaryAffix)) return false;
      const mKey = item.mods ? JSON.stringify(item.mods) : null;
      if (sig.modsKey && mKey !== sig.modsKey) return false;
      return true;
    },
    save: function(slotNum) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const s = Game.state;
      const loadouts = this.ensureState(s);
      if (!s || !loadouts || !loadouts[slotNum] || !s.equip) return false;
      const snap = {};
      for (const slot of this.SLOTS) {
        snap[slot] = this._sig(s.equip[slot]);
      }
      loadouts[slotNum].slots = snap;
      if (window.PipAudio && typeof window.PipAudio.play === "function") window.PipAudio.play("open");
      if (typeof UI !== "undefined" && UI.log) {
        UI.log(`⚡ Loadout ${slotNum} (${loadouts[slotNum].name}) gespeichert.`, "text-cyan-300 font-bold");
      }
      if (typeof Game.saveGame === "function") Game.saveGame();
      return true;
    },
    apply: function(slotNum) {
      if (window.CoopWalkActionGuard?.isBlocked()) return false;
      const s = Game.state;
      const loadouts = this.ensureState(s);
      const entry = loadouts && loadouts[slotNum];
      if (!s || !entry || !entry.slots || !s.equip) {
        if (typeof UI !== "undefined" && UI.log) UI.log(`Loadout ${slotNum} ist noch leer — zuerst speichern.`, "text-yellow-400");
        return false;
      }
      let changed = 0;
      const missing = [];
      for (const slot of this.SLOTS) {
        const sig = entry.slots[slot];
        const cur = s.equip[slot];
        if (!sig) {
          if (cur && cur.id && cur.id !== "fists" && cur.id !== "vault_suit" && typeof Game.unequipItem === "function") {
            if (Game.getUsedSlots() < Game.getMaxSlots()) {
              Game.unequipItem(slot);
              changed++;
            }
          }
          continue;
        }
        if (this._matches(cur, sig, true)) continue;
        if ((sig.id === "fists" || sig.id === "vault_suit") && Game.items && Game.items[sig.id]) {
          if (cur && cur.id !== "fists" && cur.id !== "vault_suit" && typeof Game.unequipItem === "function") {
            Game.unequipItem(slot);
          }
          if (!s.equip[slot] || s.equip[slot].id !== sig.id) {
            s.equip[slot] = { ...Game.items[sig.id], id: sig.id };
            changed++;
          }
          continue;
        }
        const inv = Array.isArray(s.inventory) ? s.inventory : [];
        let idx = inv.findIndex((it) => this._matches(it, sig, true));
        if (idx === -1) idx = inv.findIndex((it) => this._matches(it, sig, false));
        if (idx !== -1 && typeof Game.useItem === "function") {
          Game.useItem(idx);
          changed++;
        } else {
          const label = sig.name || Game.items && Game.items[sig.id]?.name || sig.id;
          missing.push(label);
        }
      }
      if (typeof Game.recalcStats === "function") Game.recalcStats();
      if (typeof Game.updateWeight === "function") Game.updateWeight();
      if (window.PipAudio && typeof window.PipAudio.play === "function") window.PipAudio.play("open");
      if (typeof UI !== "undefined") {
        if (UI.log) {
          const missText = missing.length ? ` (fehlt im Rucksack: ${missing.join(", ")})` : "";
          UI.log(`⚡ Loadout ${slotNum} (${entry.name}) geladen${changed ? ` — ${changed} Slot(s) gewechselt` : ""}${missText}.`, missing.length ? "text-yellow-300" : "text-[#39ff14] font-bold");
        }
        if (UI.update) UI.update();
        if (s.view === "char" && UI.renderCharacterTab) UI.renderCharacterTab("stats");
        if (s.view === "inventory" && UI.renderInventory) UI.renderInventory();
      }
      if (typeof Game.saveGame === "function") Game.saveGame();
      return true;
    },
    getSummary: function(slotNum, state) {
      const loadouts = this.ensureState(state);
      const entry = loadouts && loadouts[slotNum];
      if (!entry || !entry.slots) return "Leer";
      const w = entry.slots.weapon;
      const b = entry.slots.body;
      const wName = w ? w.name || typeof Game !== "undefined" && Game.items?.[w.id]?.name || w.id : "Fäuste";
      const bName = b ? b.name || typeof Game !== "undefined" && Game.items?.[b.id]?.name || b.id : "Keine Rüstung";
      return `${wName} · ${bName}`;
    }
  };
  window.WastelandChronicle = {
    MAX_ENTRIES: 24,
    ensureStatsLog: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s) return null;
      if (!s.statsLog || typeof s.statsLog !== "object") s.statsLog = {};
      if (!Array.isArray(s.statsLog.chronicle)) s.statsLog.chronicle = [];
      return s.statsLog;
    },
    record: function(state, icon, text) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      const log2 = this.ensureStatsLog(s);
      if (!log2 || !text) return null;
      const cleanText = String(text).trim().slice(0, 96);
      if (!cleanText) return null;
      const entry = {
        ts: Date.now(),
        lvl: Number(s.lvl || 1),
        icon: String(icon || "📜"),
        text: cleanText
      };
      const latest = log2.chronicle[0];
      if (latest && latest.text === entry.text && latest.lvl === entry.lvl) return latest;
      log2.chronicle.unshift(entry);
      if (log2.chronicle.length > this.MAX_ENTRIES) {
        log2.chronicle.length = this.MAX_ENTRIES;
      }
      return entry;
    },
    getBadges: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s) return [];
      const eq = s.equip || {};
      const stats = s.statsLog || {};
      const kills = Number(s.kills || 0);
      const bountiesDone = Number(s.bounties && s.bounties.completed || 0);
      const compCount = window.CompanionSystem && typeof window.CompanionSystem.getUnlocked === "function" ? window.CompanionSystem.getUnlocked(s).length : s.companions && Array.isArray(s.companions.unlocked) ? s.companions.unlocked.length : 0;
      const modded = !!(eq.weapon && eq.weapon.mods && Object.values(eq.weapon.mods).some(Boolean));
      const campLvl = s.camp && s.camp.level || 0;
      const bestiaryKeys = s.bestiary ? Object.keys(s.bestiary).filter((k) => (s.bestiary[k]?.kills || 0) > 0).length : 0;
      const bossesKilled = Number(stats.bossesKilled || 0);
      const apexKilled = Number(stats.apexKilled || 0) + (s.apexDefeated && Array.isArray(s.apexDefeated) ? s.apexDefeated.length : 0);
      const forged = Number(stats.forgedCount || 0) > 0 || Boolean(eq.weapon && (eq.weapon.isLegendary || eq.weapon.props && eq.weapon.props.legendaryAffix)) || Boolean(eq.body && (eq.body.isLegendary || eq.body.props && eq.body.props.legendaryAffix));
      const dungeonsCleared = Number(stats.dungeonsCleared || 0);
      const exploredCount = s.explored ? Object.keys(s.explored).length : 0;
      const completed = Array.isArray(s.completedQuests) ? s.completedQuests : [];
      const legendDone = Number(s.lvl || 1) >= 10 && kills >= 25 || completed.includes("q_wasteland_legend");
      return [
        { id: "slayer", ok: kills >= 15, label: "KAMMERJÄGER", hint: "15+ Gegner besiegt" },
        { id: "bounty", ok: bountiesDone >= 5, label: "KOPFGELDJÄGER", hint: "5+ Kopfgelder" },
        { id: "pack", ok: compCount >= 2, label: "RUDELFÜHRER", hint: "2+ Begleiter" },
        { id: "tinker", ok: modded, label: "TÜFTLER", hint: "Modifizierte Waffe" },
        { id: "pioneer", ok: campLvl >= 2, label: "PIONIER", hint: "Lager Stufe 2+" },
        { id: "scholar", ok: bestiaryKeys >= 6, label: "FORSCHER", hint: "6+ Monsterarten" },
        { id: "boss_hunter", ok: bossesKilled >= 3, label: "BOSSJÄGER", hint: "3+ Bosse besiegt" },
        { id: "apex_slayer", ok: apexKilled >= 1, label: "APEX-BEZWINGER", hint: "1+ Apex-Weltboss" },
        { id: "master_smith", ok: forged, label: "MEISTERSCHMIED", hint: "Legendäre Veredelung ★" },
        { id: "vault_cracker", ok: dungeonsCleared >= 3, label: "TRESOR-KNACKER", hint: "3+ Dungeons gecleared" },
        { id: "globetrotter", ok: exploredCount >= 25, label: "WELTUMSEGLER", hint: "25+ Sektoren erkundet" },
        { id: "wasteland_legend", ok: legendDone, label: "ÖDLAND-LEGENDE", hint: "Lvl 10+ & 25 Kills / Endgame" }
      ];
    },
    getHardcoreSeal: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      if (!s) return { id: "SURVIVOR", label: "☢️ ÖDLAND", cls: "border-green-700 text-[#39ff14]" };
      const lvl = Number(s.lvl || 1);
      const kills = Number(s.kills || 0);
      const stats = s.statsLog || {};
      const bosses = Number(stats.bossesKilled || 0);
      const apex = Number(stats.apexKilled || 0);
      const done = Array.isArray(s.completedQuests) ? s.completedQuests : [];
      if (lvl >= 10 && (bosses >= 3 || apex >= 1 || done.includes("q_wasteland_legend"))) {
        return { id: "LEGEND", label: "🏆 LEGENDE", cls: "border-yellow-400 text-yellow-300 bg-yellow-950/40" };
      }
      if (lvl >= 5 && kills >= 15) {
        return { id: "VETERAN", label: "🛡️ VETERAN", cls: "border-cyan-400 text-cyan-300 bg-cyan-950/30" };
      }
      return { id: "SURVIVOR", label: "☢️ ÖDLAND", cls: "border-green-700 text-[#39ff14] bg-green-950/25" };
    },
    getHardcoreBadge: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      const active = Boolean(s && s.hardcoreMode);
      const lvl = Number(s && s.lvl || 1);
      if (!active) {
        return {
          id: "standard",
          active: false,
          label: "STANDARD-ÖDLAND",
          cls: "border-green-900/60 text-green-600 bg-green-950/15",
          hint: "Reguläre Ödland-Bedingungen"
        };
      }
      return {
        id: "hardcore_wasteland",
        active: true,
        label: lvl >= 10 ? "💀 ÖDLAND-EISENMANN" : "💀 HARTER ÖDLAND-MODUS",
        cls: "border-amber-400 text-amber-300 bg-amber-950/45",
        hint: "+25 % XP · +35 % RAD · -25 % Heilung · knappere Beute"
      };
    },
    getSummary: function(state) {
      const s = state || (typeof Game !== "undefined" ? Game.state : null);
      const log2 = s && s.statsLog ? s.statsLog : {};
      const badges = this.getBadges(s);
      const seal = this.getHardcoreSeal(s);
      const hardcoreBadge = this.getHardcoreBadge(s);
      return {
        badges,
        badgesUnlocked: badges.filter((b) => b.ok).length,
        badgesTotal: badges.length,
        seal,
        hardcoreMode: Boolean(s && s.hardcoreMode),
        hardcoreBadge,
        kills: Number(s && s.kills || 0),
        bossesKilled: Number(log2.bossesKilled || 0),
        apexKilled: Number(log2.apexKilled || 0),
        dungeonsCleared: Number(log2.dungeonsCleared || 0),
        exploredCount: s && s.explored ? Object.keys(s.explored).length : 0,
        vatsCrits: Number(log2.vatsCrits || 0),
        scrapped: Number(log2.scrapped || 0),
        chronicle: Array.isArray(log2.chronicle) ? log2.chronicle : [],
        deathCause: s && s.deathCause ? String(s.deathCause) : ""
      };
    }
  };

  // node_modules/@firebase/util/dist/index.esm2017.js
  var CONSTANTS = {
    /**
     * @define {boolean} Whether this is the client Node.js SDK.
     */
    NODE_CLIENT: false,
    /**
     * @define {boolean} Whether this is the Admin Node.js SDK.
     */
    NODE_ADMIN: false,
    /**
     * Firebase SDK Version
     */
    SDK_VERSION: "${JSCORE_VERSION}"
  };
  var assert = function(assertion, message) {
    if (!assertion) {
      throw assertionError(message);
    }
  };
  var assertionError = function(message) {
    return new Error("Firebase Database (" + CONSTANTS.SDK_VERSION + ") INTERNAL ASSERT FAILED: " + message);
  };
  var stringToByteArray$1 = function(str) {
    const out = [];
    let p = 0;
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 128) {
        out[p++] = c;
      } else if (c < 2048) {
        out[p++] = c >> 6 | 192;
        out[p++] = c & 63 | 128;
      } else if ((c & 64512) === 55296 && i + 1 < str.length && (str.charCodeAt(i + 1) & 64512) === 56320) {
        c = 65536 + ((c & 1023) << 10) + (str.charCodeAt(++i) & 1023);
        out[p++] = c >> 18 | 240;
        out[p++] = c >> 12 & 63 | 128;
        out[p++] = c >> 6 & 63 | 128;
        out[p++] = c & 63 | 128;
      } else {
        out[p++] = c >> 12 | 224;
        out[p++] = c >> 6 & 63 | 128;
        out[p++] = c & 63 | 128;
      }
    }
    return out;
  };
  var byteArrayToString = function(bytes) {
    const out = [];
    let pos = 0, c = 0;
    while (pos < bytes.length) {
      const c1 = bytes[pos++];
      if (c1 < 128) {
        out[c++] = String.fromCharCode(c1);
      } else if (c1 > 191 && c1 < 224) {
        const c2 = bytes[pos++];
        out[c++] = String.fromCharCode((c1 & 31) << 6 | c2 & 63);
      } else if (c1 > 239 && c1 < 365) {
        const c2 = bytes[pos++];
        const c3 = bytes[pos++];
        const c4 = bytes[pos++];
        const u = ((c1 & 7) << 18 | (c2 & 63) << 12 | (c3 & 63) << 6 | c4 & 63) - 65536;
        out[c++] = String.fromCharCode(55296 + (u >> 10));
        out[c++] = String.fromCharCode(56320 + (u & 1023));
      } else {
        const c2 = bytes[pos++];
        const c3 = bytes[pos++];
        out[c++] = String.fromCharCode((c1 & 15) << 12 | (c2 & 63) << 6 | c3 & 63);
      }
    }
    return out.join("");
  };
  var base64 = {
    /**
     * Maps bytes to characters.
     */
    byteToCharMap_: null,
    /**
     * Maps characters to bytes.
     */
    charToByteMap_: null,
    /**
     * Maps bytes to websafe characters.
     * @private
     */
    byteToCharMapWebSafe_: null,
    /**
     * Maps websafe characters to bytes.
     * @private
     */
    charToByteMapWebSafe_: null,
    /**
     * Our default alphabet, shared between
     * ENCODED_VALS and ENCODED_VALS_WEBSAFE
     */
    ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    /**
     * Our default alphabet. Value 64 (=) is special; it means "nothing."
     */
    get ENCODED_VALS() {
      return this.ENCODED_VALS_BASE + "+/=";
    },
    /**
     * Our websafe alphabet.
     */
    get ENCODED_VALS_WEBSAFE() {
      return this.ENCODED_VALS_BASE + "-_.";
    },
    /**
     * Whether this browser supports the atob and btoa functions. This extension
     * started at Mozilla but is now implemented by many browsers. We use the
     * ASSUME_* variables to avoid pulling in the full useragent detection library
     * but still allowing the standard per-browser compilations.
     *
     */
    HAS_NATIVE_SUPPORT: typeof atob === "function",
    /**
     * Base64-encode an array of bytes.
     *
     * @param input An array of bytes (numbers with
     *     value in [0, 255]) to encode.
     * @param webSafe Boolean indicating we should use the
     *     alternative alphabet.
     * @return The base64 encoded string.
     */
    encodeByteArray(input, webSafe) {
      if (!Array.isArray(input)) {
        throw Error("encodeByteArray takes an array as a parameter");
      }
      this.init_();
      const byteToCharMap = webSafe ? this.byteToCharMapWebSafe_ : this.byteToCharMap_;
      const output = [];
      for (let i = 0; i < input.length; i += 3) {
        const byte1 = input[i];
        const haveByte2 = i + 1 < input.length;
        const byte2 = haveByte2 ? input[i + 1] : 0;
        const haveByte3 = i + 2 < input.length;
        const byte3 = haveByte3 ? input[i + 2] : 0;
        const outByte1 = byte1 >> 2;
        const outByte2 = (byte1 & 3) << 4 | byte2 >> 4;
        let outByte3 = (byte2 & 15) << 2 | byte3 >> 6;
        let outByte4 = byte3 & 63;
        if (!haveByte3) {
          outByte4 = 64;
          if (!haveByte2) {
            outByte3 = 64;
          }
        }
        output.push(byteToCharMap[outByte1], byteToCharMap[outByte2], byteToCharMap[outByte3], byteToCharMap[outByte4]);
      }
      return output.join("");
    },
    /**
     * Base64-encode a string.
     *
     * @param input A string to encode.
     * @param webSafe If true, we should use the
     *     alternative alphabet.
     * @return The base64 encoded string.
     */
    encodeString(input, webSafe) {
      if (this.HAS_NATIVE_SUPPORT && !webSafe) {
        return btoa(input);
      }
      return this.encodeByteArray(stringToByteArray$1(input), webSafe);
    },
    /**
     * Base64-decode a string.
     *
     * @param input to decode.
     * @param webSafe True if we should use the
     *     alternative alphabet.
     * @return string representing the decoded value.
     */
    decodeString(input, webSafe) {
      if (this.HAS_NATIVE_SUPPORT && !webSafe) {
        return atob(input);
      }
      return byteArrayToString(this.decodeStringToByteArray(input, webSafe));
    },
    /**
     * Base64-decode a string.
     *
     * In base-64 decoding, groups of four characters are converted into three
     * bytes.  If the encoder did not apply padding, the input length may not
     * be a multiple of 4.
     *
     * In this case, the last group will have fewer than 4 characters, and
     * padding will be inferred.  If the group has one or two characters, it decodes
     * to one byte.  If the group has three characters, it decodes to two bytes.
     *
     * @param input Input to decode.
     * @param webSafe True if we should use the web-safe alphabet.
     * @return bytes representing the decoded value.
     */
    decodeStringToByteArray(input, webSafe) {
      this.init_();
      const charToByteMap = webSafe ? this.charToByteMapWebSafe_ : this.charToByteMap_;
      const output = [];
      for (let i = 0; i < input.length; ) {
        const byte1 = charToByteMap[input.charAt(i++)];
        const haveByte2 = i < input.length;
        const byte2 = haveByte2 ? charToByteMap[input.charAt(i)] : 0;
        ++i;
        const haveByte3 = i < input.length;
        const byte3 = haveByte3 ? charToByteMap[input.charAt(i)] : 64;
        ++i;
        const haveByte4 = i < input.length;
        const byte4 = haveByte4 ? charToByteMap[input.charAt(i)] : 64;
        ++i;
        if (byte1 == null || byte2 == null || byte3 == null || byte4 == null) {
          throw new DecodeBase64StringError();
        }
        const outByte1 = byte1 << 2 | byte2 >> 4;
        output.push(outByte1);
        if (byte3 !== 64) {
          const outByte2 = byte2 << 4 & 240 | byte3 >> 2;
          output.push(outByte2);
          if (byte4 !== 64) {
            const outByte3 = byte3 << 6 & 192 | byte4;
            output.push(outByte3);
          }
        }
      }
      return output;
    },
    /**
     * Lazy static initialization function. Called before
     * accessing any of the static map variables.
     * @private
     */
    init_() {
      if (!this.byteToCharMap_) {
        this.byteToCharMap_ = {};
        this.charToByteMap_ = {};
        this.byteToCharMapWebSafe_ = {};
        this.charToByteMapWebSafe_ = {};
        for (let i = 0; i < this.ENCODED_VALS.length; i++) {
          this.byteToCharMap_[i] = this.ENCODED_VALS.charAt(i);
          this.charToByteMap_[this.byteToCharMap_[i]] = i;
          this.byteToCharMapWebSafe_[i] = this.ENCODED_VALS_WEBSAFE.charAt(i);
          this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]] = i;
          if (i >= this.ENCODED_VALS_BASE.length) {
            this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)] = i;
            this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)] = i;
          }
        }
      }
    }
  };
  var DecodeBase64StringError = class extends Error {
    constructor() {
      super(...arguments);
      this.name = "DecodeBase64StringError";
    }
  };
  var base64Encode = function(str) {
    const utf8Bytes = stringToByteArray$1(str);
    return base64.encodeByteArray(utf8Bytes, true);
  };
  var base64urlEncodeWithoutPadding = function(str) {
    return base64Encode(str).replace(/\./g, "");
  };
  var base64Decode = function(str) {
    try {
      return base64.decodeString(str, true);
    } catch (e) {
      console.error("base64Decode failed: ", e);
    }
    return null;
  };
  function deepCopy(value) {
    return deepExtend(void 0, value);
  }
  function deepExtend(target, source) {
    if (!(source instanceof Object)) {
      return source;
    }
    switch (source.constructor) {
      case Date:
        const dateValue = source;
        return new Date(dateValue.getTime());
      case Object:
        if (target === void 0) {
          target = {};
        }
        break;
      case Array:
        target = [];
        break;
      default:
        return source;
    }
    for (const prop in source) {
      if (!source.hasOwnProperty(prop) || !isValidKey(prop)) {
        continue;
      }
      target[prop] = deepExtend(target[prop], source[prop]);
    }
    return target;
  }
  function isValidKey(key) {
    return key !== "__proto__";
  }
  function getGlobal() {
    if (typeof self !== "undefined") {
      return self;
    }
    if (typeof window !== "undefined") {
      return window;
    }
    if (typeof global !== "undefined") {
      return global;
    }
    throw new Error("Unable to locate global object.");
  }
  var getDefaultsFromGlobal = () => getGlobal().__FIREBASE_DEFAULTS__;
  var getDefaultsFromEnvVariable = () => {
    if (typeof process === "undefined" || typeof process.env === "undefined") {
      return;
    }
    const defaultsJsonString = process.env.__FIREBASE_DEFAULTS__;
    if (defaultsJsonString) {
      return JSON.parse(defaultsJsonString);
    }
  };
  var getDefaultsFromCookie = () => {
    if (typeof document === "undefined") {
      return;
    }
    let match;
    try {
      match = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
    } catch (e) {
      return;
    }
    const decoded = match && base64Decode(match[1]);
    return decoded && JSON.parse(decoded);
  };
  var getDefaults = () => {
    try {
      return getDefaultsFromGlobal() || getDefaultsFromEnvVariable() || getDefaultsFromCookie();
    } catch (e) {
      console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
      return;
    }
  };
  var getDefaultEmulatorHost = (productName) => {
    var _a, _b;
    return (_b = (_a = getDefaults()) === null || _a === void 0 ? void 0 : _a.emulatorHosts) === null || _b === void 0 ? void 0 : _b[productName];
  };
  var getDefaultEmulatorHostnameAndPort = (productName) => {
    const host = getDefaultEmulatorHost(productName);
    if (!host) {
      return void 0;
    }
    const separatorIndex = host.lastIndexOf(":");
    if (separatorIndex <= 0 || separatorIndex + 1 === host.length) {
      throw new Error(`Invalid host ${host} with no separate hostname and port!`);
    }
    const port = parseInt(host.substring(separatorIndex + 1), 10);
    if (host[0] === "[") {
      return [host.substring(1, separatorIndex - 1), port];
    } else {
      return [host.substring(0, separatorIndex), port];
    }
  };
  var getDefaultAppConfig = () => {
    var _a;
    return (_a = getDefaults()) === null || _a === void 0 ? void 0 : _a.config;
  };
  var getExperimentalSetting = (name5) => {
    var _a;
    return (_a = getDefaults()) === null || _a === void 0 ? void 0 : _a[`_${name5}`];
  };
  var Deferred = class {
    constructor() {
      this.reject = () => {
      };
      this.resolve = () => {
      };
      this.promise = new Promise((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
      });
    }
    /**
     * Our API internals are not promisified and cannot because our callback APIs have subtle expectations around
     * invoking promises inline, which Promises are forbidden to do. This method accepts an optional node-style callback
     * and returns a node-style callback which will resolve or reject the Deferred's promise.
     */
    wrapCallback(callback) {
      return (error2, value) => {
        if (error2) {
          this.reject(error2);
        } else {
          this.resolve(value);
        }
        if (typeof callback === "function") {
          this.promise.catch(() => {
          });
          if (callback.length === 1) {
            callback(error2);
          } else {
            callback(error2, value);
          }
        }
      };
    }
  };
  function createMockUserToken(token, projectId) {
    if (token.uid) {
      throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
    }
    const header = {
      alg: "none",
      type: "JWT"
    };
    const project = projectId || "demo-project";
    const iat = token.iat || 0;
    const sub = token.sub || token.user_id;
    if (!sub) {
      throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
    }
    const payload = Object.assign({
      // Set all required fields to decent defaults
      iss: `https://securetoken.google.com/${project}`,
      aud: project,
      iat,
      exp: iat + 3600,
      auth_time: iat,
      sub,
      user_id: sub,
      firebase: {
        sign_in_provider: "custom",
        identities: {}
      }
    }, token);
    const signature = "";
    return [
      base64urlEncodeWithoutPadding(JSON.stringify(header)),
      base64urlEncodeWithoutPadding(JSON.stringify(payload)),
      signature
    ].join(".");
  }
  function getUA() {
    if (typeof navigator !== "undefined" && typeof navigator["userAgent"] === "string") {
      return navigator["userAgent"];
    } else {
      return "";
    }
  }
  function isMobileCordova() {
    return typeof window !== "undefined" && // @ts-ignore Setting up an broadly applicable index signature for Window
    // just to deal with this case would probably be a bad idea.
    !!(window["cordova"] || window["phonegap"] || window["PhoneGap"]) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(getUA());
  }
  function isCloudflareWorker() {
    return typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
  }
  function isBrowserExtension() {
    const runtime = typeof chrome === "object" ? chrome.runtime : typeof browser === "object" ? browser.runtime : void 0;
    return typeof runtime === "object" && runtime.id !== void 0;
  }
  function isReactNative() {
    return typeof navigator === "object" && navigator["product"] === "ReactNative";
  }
  function isIE() {
    const ua = getUA();
    return ua.indexOf("MSIE ") >= 0 || ua.indexOf("Trident/") >= 0;
  }
  function isNodeSdk() {
    return CONSTANTS.NODE_CLIENT === true || CONSTANTS.NODE_ADMIN === true;
  }
  function isIndexedDBAvailable() {
    try {
      return typeof indexedDB === "object";
    } catch (e) {
      return false;
    }
  }
  function validateIndexedDBOpenable() {
    return new Promise((resolve, reject) => {
      try {
        let preExist = true;
        const DB_CHECK_NAME = "validate-browser-context-for-indexeddb-analytics-module";
        const request = self.indexedDB.open(DB_CHECK_NAME);
        request.onsuccess = () => {
          request.result.close();
          if (!preExist) {
            self.indexedDB.deleteDatabase(DB_CHECK_NAME);
          }
          resolve(true);
        };
        request.onupgradeneeded = () => {
          preExist = false;
        };
        request.onerror = () => {
          var _a;
          reject(((_a = request.error) === null || _a === void 0 ? void 0 : _a.message) || "");
        };
      } catch (error2) {
        reject(error2);
      }
    });
  }
  var ERROR_NAME = "FirebaseError";
  var FirebaseError = class _FirebaseError extends Error {
    constructor(code, message, customData) {
      super(message);
      this.code = code;
      this.customData = customData;
      this.name = ERROR_NAME;
      Object.setPrototypeOf(this, _FirebaseError.prototype);
      if (Error.captureStackTrace) {
        Error.captureStackTrace(this, ErrorFactory.prototype.create);
      }
    }
  };
  var ErrorFactory = class {
    constructor(service, serviceName, errors) {
      this.service = service;
      this.serviceName = serviceName;
      this.errors = errors;
    }
    create(code, ...data) {
      const customData = data[0] || {};
      const fullCode = `${this.service}/${code}`;
      const template = this.errors[code];
      const message = template ? replaceTemplate(template, customData) : "Error";
      const fullMessage = `${this.serviceName}: ${message} (${fullCode}).`;
      const error2 = new FirebaseError(fullCode, fullMessage, customData);
      return error2;
    }
  };
  function replaceTemplate(template, data) {
    return template.replace(PATTERN, (_, key) => {
      const value = data[key];
      return value != null ? String(value) : `<${key}?>`;
    });
  }
  var PATTERN = /\{\$([^}]+)}/g;
  function jsonEval(str) {
    return JSON.parse(str);
  }
  function stringify(data) {
    return JSON.stringify(data);
  }
  var decode = function(token) {
    let header = {}, claims = {}, data = {}, signature = "";
    try {
      const parts = token.split(".");
      header = jsonEval(base64Decode(parts[0]) || "");
      claims = jsonEval(base64Decode(parts[1]) || "");
      signature = parts[2];
      data = claims["d"] || {};
      delete claims["d"];
    } catch (e) {
    }
    return {
      header,
      claims,
      data,
      signature
    };
  };
  var isValidFormat = function(token) {
    const decoded = decode(token), claims = decoded.claims;
    return !!claims && typeof claims === "object" && claims.hasOwnProperty("iat");
  };
  var isAdmin = function(token) {
    const claims = decode(token).claims;
    return typeof claims === "object" && claims["admin"] === true;
  };
  function contains(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }
  function safeGet(obj, key) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      return obj[key];
    } else {
      return void 0;
    }
  }
  function isEmpty(obj) {
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        return false;
      }
    }
    return true;
  }
  function map(obj, fn, contextObj) {
    const res = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        res[key] = fn.call(contextObj, obj[key], key, obj);
      }
    }
    return res;
  }
  function deepEqual(a, b) {
    if (a === b) {
      return true;
    }
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    for (const k of aKeys) {
      if (!bKeys.includes(k)) {
        return false;
      }
      const aProp = a[k];
      const bProp = b[k];
      if (isObject(aProp) && isObject(bProp)) {
        if (!deepEqual(aProp, bProp)) {
          return false;
        }
      } else if (aProp !== bProp) {
        return false;
      }
    }
    for (const k of bKeys) {
      if (!aKeys.includes(k)) {
        return false;
      }
    }
    return true;
  }
  function isObject(thing) {
    return thing !== null && typeof thing === "object";
  }
  function querystring(querystringParams) {
    const params = [];
    for (const [key, value] of Object.entries(querystringParams)) {
      if (Array.isArray(value)) {
        value.forEach((arrayVal) => {
          params.push(encodeURIComponent(key) + "=" + encodeURIComponent(arrayVal));
        });
      } else {
        params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
      }
    }
    return params.length ? "&" + params.join("&") : "";
  }
  function querystringDecode(querystring2) {
    const obj = {};
    const tokens = querystring2.replace(/^\?/, "").split("&");
    tokens.forEach((token) => {
      if (token) {
        const [key, value] = token.split("=");
        obj[decodeURIComponent(key)] = decodeURIComponent(value);
      }
    });
    return obj;
  }
  function extractQuerystring(url) {
    const queryStart = url.indexOf("?");
    if (!queryStart) {
      return "";
    }
    const fragmentStart = url.indexOf("#", queryStart);
    return url.substring(queryStart, fragmentStart > 0 ? fragmentStart : void 0);
  }
  var Sha1 = class {
    constructor() {
      this.chain_ = [];
      this.buf_ = [];
      this.W_ = [];
      this.pad_ = [];
      this.inbuf_ = 0;
      this.total_ = 0;
      this.blockSize = 512 / 8;
      this.pad_[0] = 128;
      for (let i = 1; i < this.blockSize; ++i) {
        this.pad_[i] = 0;
      }
      this.reset();
    }
    reset() {
      this.chain_[0] = 1732584193;
      this.chain_[1] = 4023233417;
      this.chain_[2] = 2562383102;
      this.chain_[3] = 271733878;
      this.chain_[4] = 3285377520;
      this.inbuf_ = 0;
      this.total_ = 0;
    }
    /**
     * Internal compress helper function.
     * @param buf Block to compress.
     * @param offset Offset of the block in the buffer.
     * @private
     */
    compress_(buf, offset) {
      if (!offset) {
        offset = 0;
      }
      const W = this.W_;
      if (typeof buf === "string") {
        for (let i = 0; i < 16; i++) {
          W[i] = buf.charCodeAt(offset) << 24 | buf.charCodeAt(offset + 1) << 16 | buf.charCodeAt(offset + 2) << 8 | buf.charCodeAt(offset + 3);
          offset += 4;
        }
      } else {
        for (let i = 0; i < 16; i++) {
          W[i] = buf[offset] << 24 | buf[offset + 1] << 16 | buf[offset + 2] << 8 | buf[offset + 3];
          offset += 4;
        }
      }
      for (let i = 16; i < 80; i++) {
        const t = W[i - 3] ^ W[i - 8] ^ W[i - 14] ^ W[i - 16];
        W[i] = (t << 1 | t >>> 31) & 4294967295;
      }
      let a = this.chain_[0];
      let b = this.chain_[1];
      let c = this.chain_[2];
      let d = this.chain_[3];
      let e = this.chain_[4];
      let f, k;
      for (let i = 0; i < 80; i++) {
        if (i < 40) {
          if (i < 20) {
            f = d ^ b & (c ^ d);
            k = 1518500249;
          } else {
            f = b ^ c ^ d;
            k = 1859775393;
          }
        } else {
          if (i < 60) {
            f = b & c | d & (b | c);
            k = 2400959708;
          } else {
            f = b ^ c ^ d;
            k = 3395469782;
          }
        }
        const t = (a << 5 | a >>> 27) + f + e + k + W[i] & 4294967295;
        e = d;
        d = c;
        c = (b << 30 | b >>> 2) & 4294967295;
        b = a;
        a = t;
      }
      this.chain_[0] = this.chain_[0] + a & 4294967295;
      this.chain_[1] = this.chain_[1] + b & 4294967295;
      this.chain_[2] = this.chain_[2] + c & 4294967295;
      this.chain_[3] = this.chain_[3] + d & 4294967295;
      this.chain_[4] = this.chain_[4] + e & 4294967295;
    }
    update(bytes, length) {
      if (bytes == null) {
        return;
      }
      if (length === void 0) {
        length = bytes.length;
      }
      const lengthMinusBlock = length - this.blockSize;
      let n = 0;
      const buf = this.buf_;
      let inbuf = this.inbuf_;
      while (n < length) {
        if (inbuf === 0) {
          while (n <= lengthMinusBlock) {
            this.compress_(bytes, n);
            n += this.blockSize;
          }
        }
        if (typeof bytes === "string") {
          while (n < length) {
            buf[inbuf] = bytes.charCodeAt(n);
            ++inbuf;
            ++n;
            if (inbuf === this.blockSize) {
              this.compress_(buf);
              inbuf = 0;
              break;
            }
          }
        } else {
          while (n < length) {
            buf[inbuf] = bytes[n];
            ++inbuf;
            ++n;
            if (inbuf === this.blockSize) {
              this.compress_(buf);
              inbuf = 0;
              break;
            }
          }
        }
      }
      this.inbuf_ = inbuf;
      this.total_ += length;
    }
    /** @override */
    digest() {
      const digest = [];
      let totalBits = this.total_ * 8;
      if (this.inbuf_ < 56) {
        this.update(this.pad_, 56 - this.inbuf_);
      } else {
        this.update(this.pad_, this.blockSize - (this.inbuf_ - 56));
      }
      for (let i = this.blockSize - 1; i >= 56; i--) {
        this.buf_[i] = totalBits & 255;
        totalBits /= 256;
      }
      this.compress_(this.buf_);
      let n = 0;
      for (let i = 0; i < 5; i++) {
        for (let j = 24; j >= 0; j -= 8) {
          digest[n] = this.chain_[i] >> j & 255;
          ++n;
        }
      }
      return digest;
    }
  };
  function createSubscribe(executor, onNoObservers) {
    const proxy = new ObserverProxy(executor, onNoObservers);
    return proxy.subscribe.bind(proxy);
  }
  var ObserverProxy = class {
    /**
     * @param executor Function which can make calls to a single Observer
     *     as a proxy.
     * @param onNoObservers Callback when count of Observers goes to zero.
     */
    constructor(executor, onNoObservers) {
      this.observers = [];
      this.unsubscribes = [];
      this.observerCount = 0;
      this.task = Promise.resolve();
      this.finalized = false;
      this.onNoObservers = onNoObservers;
      this.task.then(() => {
        executor(this);
      }).catch((e) => {
        this.error(e);
      });
    }
    next(value) {
      this.forEachObserver((observer) => {
        observer.next(value);
      });
    }
    error(error2) {
      this.forEachObserver((observer) => {
        observer.error(error2);
      });
      this.close(error2);
    }
    complete() {
      this.forEachObserver((observer) => {
        observer.complete();
      });
      this.close();
    }
    /**
     * Subscribe function that can be used to add an Observer to the fan-out list.
     *
     * - We require that no event is sent to a subscriber synchronously to their
     *   call to subscribe().
     */
    subscribe(nextOrObserver, error2, complete) {
      let observer;
      if (nextOrObserver === void 0 && error2 === void 0 && complete === void 0) {
        throw new Error("Missing Observer.");
      }
      if (implementsAnyMethods(nextOrObserver, [
        "next",
        "error",
        "complete"
      ])) {
        observer = nextOrObserver;
      } else {
        observer = {
          next: nextOrObserver,
          error: error2,
          complete
        };
      }
      if (observer.next === void 0) {
        observer.next = noop;
      }
      if (observer.error === void 0) {
        observer.error = noop;
      }
      if (observer.complete === void 0) {
        observer.complete = noop;
      }
      const unsub = this.unsubscribeOne.bind(this, this.observers.length);
      if (this.finalized) {
        this.task.then(() => {
          try {
            if (this.finalError) {
              observer.error(this.finalError);
            } else {
              observer.complete();
            }
          } catch (e) {
          }
          return;
        });
      }
      this.observers.push(observer);
      return unsub;
    }
    // Unsubscribe is synchronous - we guarantee that no events are sent to
    // any unsubscribed Observer.
    unsubscribeOne(i) {
      if (this.observers === void 0 || this.observers[i] === void 0) {
        return;
      }
      delete this.observers[i];
      this.observerCount -= 1;
      if (this.observerCount === 0 && this.onNoObservers !== void 0) {
        this.onNoObservers(this);
      }
    }
    forEachObserver(fn) {
      if (this.finalized) {
        return;
      }
      for (let i = 0; i < this.observers.length; i++) {
        this.sendOne(i, fn);
      }
    }
    // Call the Observer via one of it's callback function. We are careful to
    // confirm that the observe has not been unsubscribed since this asynchronous
    // function had been queued.
    sendOne(i, fn) {
      this.task.then(() => {
        if (this.observers !== void 0 && this.observers[i] !== void 0) {
          try {
            fn(this.observers[i]);
          } catch (e) {
            if (typeof console !== "undefined" && console.error) {
              console.error(e);
            }
          }
        }
      });
    }
    close(err) {
      if (this.finalized) {
        return;
      }
      this.finalized = true;
      if (err !== void 0) {
        this.finalError = err;
      }
      this.task.then(() => {
        this.observers = void 0;
        this.onNoObservers = void 0;
      });
    }
  };
  function implementsAnyMethods(obj, methods) {
    if (typeof obj !== "object" || obj === null) {
      return false;
    }
    for (const method of methods) {
      if (method in obj && typeof obj[method] === "function") {
        return true;
      }
    }
    return false;
  }
  function noop() {
  }
  function errorPrefix(fnName, argName) {
    return `${fnName} failed: ${argName} argument `;
  }
  var stringToByteArray = function(str) {
    const out = [];
    let p = 0;
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c >= 55296 && c <= 56319) {
        const high = c - 55296;
        i++;
        assert(i < str.length, "Surrogate pair missing trail surrogate.");
        const low = str.charCodeAt(i) - 56320;
        c = 65536 + (high << 10) + low;
      }
      if (c < 128) {
        out[p++] = c;
      } else if (c < 2048) {
        out[p++] = c >> 6 | 192;
        out[p++] = c & 63 | 128;
      } else if (c < 65536) {
        out[p++] = c >> 12 | 224;
        out[p++] = c >> 6 & 63 | 128;
        out[p++] = c & 63 | 128;
      } else {
        out[p++] = c >> 18 | 240;
        out[p++] = c >> 12 & 63 | 128;
        out[p++] = c >> 6 & 63 | 128;
        out[p++] = c & 63 | 128;
      }
    }
    return out;
  };
  var stringLength = function(str) {
    let p = 0;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 128) {
        p++;
      } else if (c < 2048) {
        p += 2;
      } else if (c >= 55296 && c <= 56319) {
        p += 4;
        i++;
      } else {
        p += 3;
      }
    }
    return p;
  };
  var MAX_VALUE_MILLIS = 4 * 60 * 60 * 1e3;
  function getModularInstance(service) {
    if (service && service._delegate) {
      return service._delegate;
    } else {
      return service;
    }
  }

  // node_modules/@firebase/component/dist/esm/index.esm2017.js
  var Component = class {
    /**
     *
     * @param name The public service name, e.g. app, auth, firestore, database
     * @param instanceFactory Service factory responsible for creating the public interface
     * @param type whether the service provided by the component is public or private
     */
    constructor(name5, instanceFactory, type) {
      this.name = name5;
      this.instanceFactory = instanceFactory;
      this.type = type;
      this.multipleInstances = false;
      this.serviceProps = {};
      this.instantiationMode = "LAZY";
      this.onInstanceCreated = null;
    }
    setInstantiationMode(mode) {
      this.instantiationMode = mode;
      return this;
    }
    setMultipleInstances(multipleInstances) {
      this.multipleInstances = multipleInstances;
      return this;
    }
    setServiceProps(props) {
      this.serviceProps = props;
      return this;
    }
    setInstanceCreatedCallback(callback) {
      this.onInstanceCreated = callback;
      return this;
    }
  };
  var DEFAULT_ENTRY_NAME = "[DEFAULT]";
  var Provider = class {
    constructor(name5, container) {
      this.name = name5;
      this.container = container;
      this.component = null;
      this.instances = /* @__PURE__ */ new Map();
      this.instancesDeferred = /* @__PURE__ */ new Map();
      this.instancesOptions = /* @__PURE__ */ new Map();
      this.onInitCallbacks = /* @__PURE__ */ new Map();
    }
    /**
     * @param identifier A provider can provide multiple instances of a service
     * if this.component.multipleInstances is true.
     */
    get(identifier) {
      const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
      if (!this.instancesDeferred.has(normalizedIdentifier)) {
        const deferred = new Deferred();
        this.instancesDeferred.set(normalizedIdentifier, deferred);
        if (this.isInitialized(normalizedIdentifier) || this.shouldAutoInitialize()) {
          try {
            const instance = this.getOrInitializeService({
              instanceIdentifier: normalizedIdentifier
            });
            if (instance) {
              deferred.resolve(instance);
            }
          } catch (e) {
          }
        }
      }
      return this.instancesDeferred.get(normalizedIdentifier).promise;
    }
    getImmediate(options) {
      var _a;
      const normalizedIdentifier = this.normalizeInstanceIdentifier(options === null || options === void 0 ? void 0 : options.identifier);
      const optional = (_a = options === null || options === void 0 ? void 0 : options.optional) !== null && _a !== void 0 ? _a : false;
      if (this.isInitialized(normalizedIdentifier) || this.shouldAutoInitialize()) {
        try {
          return this.getOrInitializeService({
            instanceIdentifier: normalizedIdentifier
          });
        } catch (e) {
          if (optional) {
            return null;
          } else {
            throw e;
          }
        }
      } else {
        if (optional) {
          return null;
        } else {
          throw Error(`Service ${this.name} is not available`);
        }
      }
    }
    getComponent() {
      return this.component;
    }
    setComponent(component) {
      if (component.name !== this.name) {
        throw Error(`Mismatching Component ${component.name} for Provider ${this.name}.`);
      }
      if (this.component) {
        throw Error(`Component for ${this.name} has already been provided`);
      }
      this.component = component;
      if (!this.shouldAutoInitialize()) {
        return;
      }
      if (isComponentEager(component)) {
        try {
          this.getOrInitializeService({ instanceIdentifier: DEFAULT_ENTRY_NAME });
        } catch (e) {
        }
      }
      for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
        const normalizedIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
        try {
          const instance = this.getOrInitializeService({
            instanceIdentifier: normalizedIdentifier
          });
          instanceDeferred.resolve(instance);
        } catch (e) {
        }
      }
    }
    clearInstance(identifier = DEFAULT_ENTRY_NAME) {
      this.instancesDeferred.delete(identifier);
      this.instancesOptions.delete(identifier);
      this.instances.delete(identifier);
    }
    // app.delete() will call this method on every provider to delete the services
    // TODO: should we mark the provider as deleted?
    async delete() {
      const services = Array.from(this.instances.values());
      await Promise.all([
        ...services.filter((service) => "INTERNAL" in service).map((service) => service.INTERNAL.delete()),
        ...services.filter((service) => "_delete" in service).map((service) => service._delete())
      ]);
    }
    isComponentSet() {
      return this.component != null;
    }
    isInitialized(identifier = DEFAULT_ENTRY_NAME) {
      return this.instances.has(identifier);
    }
    getOptions(identifier = DEFAULT_ENTRY_NAME) {
      return this.instancesOptions.get(identifier) || {};
    }
    initialize(opts = {}) {
      const { options = {} } = opts;
      const normalizedIdentifier = this.normalizeInstanceIdentifier(opts.instanceIdentifier);
      if (this.isInitialized(normalizedIdentifier)) {
        throw Error(`${this.name}(${normalizedIdentifier}) has already been initialized`);
      }
      if (!this.isComponentSet()) {
        throw Error(`Component ${this.name} has not been registered yet`);
      }
      const instance = this.getOrInitializeService({
        instanceIdentifier: normalizedIdentifier,
        options
      });
      for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
        const normalizedDeferredIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
        if (normalizedIdentifier === normalizedDeferredIdentifier) {
          instanceDeferred.resolve(instance);
        }
      }
      return instance;
    }
    /**
     *
     * @param callback - a function that will be invoked  after the provider has been initialized by calling provider.initialize().
     * The function is invoked SYNCHRONOUSLY, so it should not execute any longrunning tasks in order to not block the program.
     *
     * @param identifier An optional instance identifier
     * @returns a function to unregister the callback
     */
    onInit(callback, identifier) {
      var _a;
      const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
      const existingCallbacks = (_a = this.onInitCallbacks.get(normalizedIdentifier)) !== null && _a !== void 0 ? _a : /* @__PURE__ */ new Set();
      existingCallbacks.add(callback);
      this.onInitCallbacks.set(normalizedIdentifier, existingCallbacks);
      const existingInstance = this.instances.get(normalizedIdentifier);
      if (existingInstance) {
        callback(existingInstance, normalizedIdentifier);
      }
      return () => {
        existingCallbacks.delete(callback);
      };
    }
    /**
     * Invoke onInit callbacks synchronously
     * @param instance the service instance`
     */
    invokeOnInitCallbacks(instance, identifier) {
      const callbacks = this.onInitCallbacks.get(identifier);
      if (!callbacks) {
        return;
      }
      for (const callback of callbacks) {
        try {
          callback(instance, identifier);
        } catch (_a) {
        }
      }
    }
    getOrInitializeService({ instanceIdentifier, options = {} }) {
      let instance = this.instances.get(instanceIdentifier);
      if (!instance && this.component) {
        instance = this.component.instanceFactory(this.container, {
          instanceIdentifier: normalizeIdentifierForFactory(instanceIdentifier),
          options
        });
        this.instances.set(instanceIdentifier, instance);
        this.instancesOptions.set(instanceIdentifier, options);
        this.invokeOnInitCallbacks(instance, instanceIdentifier);
        if (this.component.onInstanceCreated) {
          try {
            this.component.onInstanceCreated(this.container, instanceIdentifier, instance);
          } catch (_a) {
          }
        }
      }
      return instance || null;
    }
    normalizeInstanceIdentifier(identifier = DEFAULT_ENTRY_NAME) {
      if (this.component) {
        return this.component.multipleInstances ? identifier : DEFAULT_ENTRY_NAME;
      } else {
        return identifier;
      }
    }
    shouldAutoInitialize() {
      return !!this.component && this.component.instantiationMode !== "EXPLICIT";
    }
  };
  function normalizeIdentifierForFactory(identifier) {
    return identifier === DEFAULT_ENTRY_NAME ? void 0 : identifier;
  }
  function isComponentEager(component) {
    return component.instantiationMode === "EAGER";
  }
  var ComponentContainer = class {
    constructor(name5) {
      this.name = name5;
      this.providers = /* @__PURE__ */ new Map();
    }
    /**
     *
     * @param component Component being added
     * @param overwrite When a component with the same name has already been registered,
     * if overwrite is true: overwrite the existing component with the new component and create a new
     * provider with the new component. It can be useful in tests where you want to use different mocks
     * for different tests.
     * if overwrite is false: throw an exception
     */
    addComponent(component) {
      const provider = this.getProvider(component.name);
      if (provider.isComponentSet()) {
        throw new Error(`Component ${component.name} has already been registered with ${this.name}`);
      }
      provider.setComponent(component);
    }
    addOrOverwriteComponent(component) {
      const provider = this.getProvider(component.name);
      if (provider.isComponentSet()) {
        this.providers.delete(component.name);
      }
      this.addComponent(component);
    }
    /**
     * getProvider provides a type safe interface where it can only be called with a field name
     * present in NameServiceMapping interface.
     *
     * Firebase SDKs providing services should extend NameServiceMapping interface to register
     * themselves.
     */
    getProvider(name5) {
      if (this.providers.has(name5)) {
        return this.providers.get(name5);
      }
      const provider = new Provider(name5, this);
      this.providers.set(name5, provider);
      return provider;
    }
    getProviders() {
      return Array.from(this.providers.values());
    }
  };

  // node_modules/@firebase/logger/dist/esm/index.esm2017.js
  var instances = [];
  var LogLevel;
  (function(LogLevel2) {
    LogLevel2[LogLevel2["DEBUG"] = 0] = "DEBUG";
    LogLevel2[LogLevel2["VERBOSE"] = 1] = "VERBOSE";
    LogLevel2[LogLevel2["INFO"] = 2] = "INFO";
    LogLevel2[LogLevel2["WARN"] = 3] = "WARN";
    LogLevel2[LogLevel2["ERROR"] = 4] = "ERROR";
    LogLevel2[LogLevel2["SILENT"] = 5] = "SILENT";
  })(LogLevel || (LogLevel = {}));
  var levelStringToEnum = {
    "debug": LogLevel.DEBUG,
    "verbose": LogLevel.VERBOSE,
    "info": LogLevel.INFO,
    "warn": LogLevel.WARN,
    "error": LogLevel.ERROR,
    "silent": LogLevel.SILENT
  };
  var defaultLogLevel = LogLevel.INFO;
  var ConsoleMethod = {
    [LogLevel.DEBUG]: "log",
    [LogLevel.VERBOSE]: "log",
    [LogLevel.INFO]: "info",
    [LogLevel.WARN]: "warn",
    [LogLevel.ERROR]: "error"
  };
  var defaultLogHandler = (instance, logType, ...args) => {
    if (logType < instance.logLevel) {
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const method = ConsoleMethod[logType];
    if (method) {
      console[method](`[${now}]  ${instance.name}:`, ...args);
    } else {
      throw new Error(`Attempted to log a message with an invalid logType (value: ${logType})`);
    }
  };
  var Logger = class {
    /**
     * Gives you an instance of a Logger to capture messages according to
     * Firebase's logging scheme.
     *
     * @param name The name that the logs will be associated with
     */
    constructor(name5) {
      this.name = name5;
      this._logLevel = defaultLogLevel;
      this._logHandler = defaultLogHandler;
      this._userLogHandler = null;
      instances.push(this);
    }
    get logLevel() {
      return this._logLevel;
    }
    set logLevel(val) {
      if (!(val in LogLevel)) {
        throw new TypeError(`Invalid value "${val}" assigned to \`logLevel\``);
      }
      this._logLevel = val;
    }
    // Workaround for setter/getter having to be the same type.
    setLogLevel(val) {
      this._logLevel = typeof val === "string" ? levelStringToEnum[val] : val;
    }
    get logHandler() {
      return this._logHandler;
    }
    set logHandler(val) {
      if (typeof val !== "function") {
        throw new TypeError("Value assigned to `logHandler` must be a function");
      }
      this._logHandler = val;
    }
    get userLogHandler() {
      return this._userLogHandler;
    }
    set userLogHandler(val) {
      this._userLogHandler = val;
    }
    /**
     * The functions below are all based on the `console` interface
     */
    debug(...args) {
      this._userLogHandler && this._userLogHandler(this, LogLevel.DEBUG, ...args);
      this._logHandler(this, LogLevel.DEBUG, ...args);
    }
    log(...args) {
      this._userLogHandler && this._userLogHandler(this, LogLevel.VERBOSE, ...args);
      this._logHandler(this, LogLevel.VERBOSE, ...args);
    }
    info(...args) {
      this._userLogHandler && this._userLogHandler(this, LogLevel.INFO, ...args);
      this._logHandler(this, LogLevel.INFO, ...args);
    }
    warn(...args) {
      this._userLogHandler && this._userLogHandler(this, LogLevel.WARN, ...args);
      this._logHandler(this, LogLevel.WARN, ...args);
    }
    error(...args) {
      this._userLogHandler && this._userLogHandler(this, LogLevel.ERROR, ...args);
      this._logHandler(this, LogLevel.ERROR, ...args);
    }
  };

  // node_modules/idb/build/wrap-idb-value.js
  var instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);
  var idbProxyableTypes;
  var cursorAdvanceMethods;
  function getIdbProxyableTypes() {
    return idbProxyableTypes || (idbProxyableTypes = [
      IDBDatabase,
      IDBObjectStore,
      IDBIndex,
      IDBCursor,
      IDBTransaction
    ]);
  }
  function getCursorAdvanceMethods() {
    return cursorAdvanceMethods || (cursorAdvanceMethods = [
      IDBCursor.prototype.advance,
      IDBCursor.prototype.continue,
      IDBCursor.prototype.continuePrimaryKey
    ]);
  }
  var cursorRequestMap = /* @__PURE__ */ new WeakMap();
  var transactionDoneMap = /* @__PURE__ */ new WeakMap();
  var transactionStoreNamesMap = /* @__PURE__ */ new WeakMap();
  var transformCache = /* @__PURE__ */ new WeakMap();
  var reverseTransformCache = /* @__PURE__ */ new WeakMap();
  function promisifyRequest(request) {
    const promise = new Promise((resolve, reject) => {
      const unlisten = () => {
        request.removeEventListener("success", success);
        request.removeEventListener("error", error2);
      };
      const success = () => {
        resolve(wrap(request.result));
        unlisten();
      };
      const error2 = () => {
        reject(request.error);
        unlisten();
      };
      request.addEventListener("success", success);
      request.addEventListener("error", error2);
    });
    promise.then((value) => {
      if (value instanceof IDBCursor) {
        cursorRequestMap.set(value, request);
      }
    }).catch(() => {
    });
    reverseTransformCache.set(promise, request);
    return promise;
  }
  function cacheDonePromiseForTransaction(tx) {
    if (transactionDoneMap.has(tx))
      return;
    const done = new Promise((resolve, reject) => {
      const unlisten = () => {
        tx.removeEventListener("complete", complete);
        tx.removeEventListener("error", error2);
        tx.removeEventListener("abort", error2);
      };
      const complete = () => {
        resolve();
        unlisten();
      };
      const error2 = () => {
        reject(tx.error || new DOMException("AbortError", "AbortError"));
        unlisten();
      };
      tx.addEventListener("complete", complete);
      tx.addEventListener("error", error2);
      tx.addEventListener("abort", error2);
    });
    transactionDoneMap.set(tx, done);
  }
  var idbProxyTraps = {
    get(target, prop, receiver) {
      if (target instanceof IDBTransaction) {
        if (prop === "done")
          return transactionDoneMap.get(target);
        if (prop === "objectStoreNames") {
          return target.objectStoreNames || transactionStoreNamesMap.get(target);
        }
        if (prop === "store") {
          return receiver.objectStoreNames[1] ? void 0 : receiver.objectStore(receiver.objectStoreNames[0]);
        }
      }
      return wrap(target[prop]);
    },
    set(target, prop, value) {
      target[prop] = value;
      return true;
    },
    has(target, prop) {
      if (target instanceof IDBTransaction && (prop === "done" || prop === "store")) {
        return true;
      }
      return prop in target;
    }
  };
  function replaceTraps(callback) {
    idbProxyTraps = callback(idbProxyTraps);
  }
  function wrapFunction(func) {
    if (func === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype)) {
      return function(storeNames, ...args) {
        const tx = func.call(unwrap(this), storeNames, ...args);
        transactionStoreNamesMap.set(tx, storeNames.sort ? storeNames.sort() : [storeNames]);
        return wrap(tx);
      };
    }
    if (getCursorAdvanceMethods().includes(func)) {
      return function(...args) {
        func.apply(unwrap(this), args);
        return wrap(cursorRequestMap.get(this));
      };
    }
    return function(...args) {
      return wrap(func.apply(unwrap(this), args));
    };
  }
  function transformCachableValue(value) {
    if (typeof value === "function")
      return wrapFunction(value);
    if (value instanceof IDBTransaction)
      cacheDonePromiseForTransaction(value);
    if (instanceOfAny(value, getIdbProxyableTypes()))
      return new Proxy(value, idbProxyTraps);
    return value;
  }
  function wrap(value) {
    if (value instanceof IDBRequest)
      return promisifyRequest(value);
    if (transformCache.has(value))
      return transformCache.get(value);
    const newValue = transformCachableValue(value);
    if (newValue !== value) {
      transformCache.set(value, newValue);
      reverseTransformCache.set(newValue, value);
    }
    return newValue;
  }
  var unwrap = (value) => reverseTransformCache.get(value);

  // node_modules/idb/build/index.js
  function openDB(name5, version5, { blocked, upgrade, blocking, terminated } = {}) {
    const request = indexedDB.open(name5, version5);
    const openPromise = wrap(request);
    if (upgrade) {
      request.addEventListener("upgradeneeded", (event) => {
        upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
      });
    }
    if (blocked) {
      request.addEventListener("blocked", (event) => blocked(
        // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
        event.oldVersion,
        event.newVersion,
        event
      ));
    }
    openPromise.then((db) => {
      if (terminated)
        db.addEventListener("close", () => terminated());
      if (blocking) {
        db.addEventListener("versionchange", (event) => blocking(event.oldVersion, event.newVersion, event));
      }
    }).catch(() => {
    });
    return openPromise;
  }
  var readMethods = ["get", "getKey", "getAll", "getAllKeys", "count"];
  var writeMethods = ["put", "add", "delete", "clear"];
  var cachedMethods = /* @__PURE__ */ new Map();
  function getMethod(target, prop) {
    if (!(target instanceof IDBDatabase && !(prop in target) && typeof prop === "string")) {
      return;
    }
    if (cachedMethods.get(prop))
      return cachedMethods.get(prop);
    const targetFuncName = prop.replace(/FromIndex$/, "");
    const useIndex = prop !== targetFuncName;
    const isWrite = writeMethods.includes(targetFuncName);
    if (
      // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
      !(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) || !(isWrite || readMethods.includes(targetFuncName))
    ) {
      return;
    }
    const method = async function(storeName, ...args) {
      const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
      let target2 = tx.store;
      if (useIndex)
        target2 = target2.index(args.shift());
      return (await Promise.all([
        target2[targetFuncName](...args),
        isWrite && tx.done
      ]))[0];
    };
    cachedMethods.set(prop, method);
    return method;
  }
  replaceTraps((oldTraps) => ({
    ...oldTraps,
    get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
    has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop)
  }));

  // node_modules/@firebase/app/dist/esm/index.esm2017.js
  var PlatformLoggerServiceImpl = class {
    constructor(container) {
      this.container = container;
    }
    // In initial implementation, this will be called by installations on
    // auth token refresh, and installations will send this string.
    getPlatformInfoString() {
      const providers = this.container.getProviders();
      return providers.map((provider) => {
        if (isVersionServiceProvider(provider)) {
          const service = provider.getImmediate();
          return `${service.library}/${service.version}`;
        } else {
          return null;
        }
      }).filter((logString) => logString).join(" ");
    }
  };
  function isVersionServiceProvider(provider) {
    const component = provider.getComponent();
    return (component === null || component === void 0 ? void 0 : component.type) === "VERSION";
  }
  var name$q = "@firebase/app";
  var version$1 = "0.10.13";
  var logger = new Logger("@firebase/app");
  var name$p = "@firebase/app-compat";
  var name$o = "@firebase/analytics-compat";
  var name$n = "@firebase/analytics";
  var name$m = "@firebase/app-check-compat";
  var name$l = "@firebase/app-check";
  var name$k = "@firebase/auth";
  var name$j = "@firebase/auth-compat";
  var name$i = "@firebase/database";
  var name$h = "@firebase/data-connect";
  var name$g = "@firebase/database-compat";
  var name$f = "@firebase/functions";
  var name$e = "@firebase/functions-compat";
  var name$d = "@firebase/installations";
  var name$c = "@firebase/installations-compat";
  var name$b = "@firebase/messaging";
  var name$a = "@firebase/messaging-compat";
  var name$9 = "@firebase/performance";
  var name$8 = "@firebase/performance-compat";
  var name$7 = "@firebase/remote-config";
  var name$6 = "@firebase/remote-config-compat";
  var name$5 = "@firebase/storage";
  var name$4 = "@firebase/storage-compat";
  var name$3 = "@firebase/firestore";
  var name$2 = "@firebase/vertexai-preview";
  var name$1 = "@firebase/firestore-compat";
  var name = "firebase";
  var version = "10.14.1";
  var DEFAULT_ENTRY_NAME2 = "[DEFAULT]";
  var PLATFORM_LOG_STRING = {
    [name$q]: "fire-core",
    [name$p]: "fire-core-compat",
    [name$n]: "fire-analytics",
    [name$o]: "fire-analytics-compat",
    [name$l]: "fire-app-check",
    [name$m]: "fire-app-check-compat",
    [name$k]: "fire-auth",
    [name$j]: "fire-auth-compat",
    [name$i]: "fire-rtdb",
    [name$h]: "fire-data-connect",
    [name$g]: "fire-rtdb-compat",
    [name$f]: "fire-fn",
    [name$e]: "fire-fn-compat",
    [name$d]: "fire-iid",
    [name$c]: "fire-iid-compat",
    [name$b]: "fire-fcm",
    [name$a]: "fire-fcm-compat",
    [name$9]: "fire-perf",
    [name$8]: "fire-perf-compat",
    [name$7]: "fire-rc",
    [name$6]: "fire-rc-compat",
    [name$5]: "fire-gcs",
    [name$4]: "fire-gcs-compat",
    [name$3]: "fire-fst",
    [name$1]: "fire-fst-compat",
    [name$2]: "fire-vertex",
    "fire-js": "fire-js",
    [name]: "fire-js-all"
  };
  var _apps = /* @__PURE__ */ new Map();
  var _serverApps = /* @__PURE__ */ new Map();
  var _components = /* @__PURE__ */ new Map();
  function _addComponent(app, component) {
    try {
      app.container.addComponent(component);
    } catch (e) {
      logger.debug(`Component ${component.name} failed to register with FirebaseApp ${app.name}`, e);
    }
  }
  function _registerComponent(component) {
    const componentName = component.name;
    if (_components.has(componentName)) {
      logger.debug(`There were multiple attempts to register component ${componentName}.`);
      return false;
    }
    _components.set(componentName, component);
    for (const app of _apps.values()) {
      _addComponent(app, component);
    }
    for (const serverApp of _serverApps.values()) {
      _addComponent(serverApp, component);
    }
    return true;
  }
  function _getProvider(app, name5) {
    const heartbeatController = app.container.getProvider("heartbeat").getImmediate({ optional: true });
    if (heartbeatController) {
      void heartbeatController.triggerHeartbeat();
    }
    return app.container.getProvider(name5);
  }
  function _isFirebaseServerApp(obj) {
    return obj.settings !== void 0;
  }
  var ERRORS = {
    [
      "no-app"
      /* AppError.NO_APP */
    ]: "No Firebase App '{$appName}' has been created - call initializeApp() first",
    [
      "bad-app-name"
      /* AppError.BAD_APP_NAME */
    ]: "Illegal App name: '{$appName}'",
    [
      "duplicate-app"
      /* AppError.DUPLICATE_APP */
    ]: "Firebase App named '{$appName}' already exists with different options or config",
    [
      "app-deleted"
      /* AppError.APP_DELETED */
    ]: "Firebase App named '{$appName}' already deleted",
    [
      "server-app-deleted"
      /* AppError.SERVER_APP_DELETED */
    ]: "Firebase Server App has been deleted",
    [
      "no-options"
      /* AppError.NO_OPTIONS */
    ]: "Need to provide options, when not being deployed to hosting via source.",
    [
      "invalid-app-argument"
      /* AppError.INVALID_APP_ARGUMENT */
    ]: "firebase.{$appName}() takes either no argument or a Firebase App instance.",
    [
      "invalid-log-argument"
      /* AppError.INVALID_LOG_ARGUMENT */
    ]: "First argument to `onLog` must be null or a function.",
    [
      "idb-open"
      /* AppError.IDB_OPEN */
    ]: "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
    [
      "idb-get"
      /* AppError.IDB_GET */
    ]: "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
    [
      "idb-set"
      /* AppError.IDB_WRITE */
    ]: "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
    [
      "idb-delete"
      /* AppError.IDB_DELETE */
    ]: "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
    [
      "finalization-registry-not-supported"
      /* AppError.FINALIZATION_REGISTRY_NOT_SUPPORTED */
    ]: "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
    [
      "invalid-server-app-environment"
      /* AppError.INVALID_SERVER_APP_ENVIRONMENT */
    ]: "FirebaseServerApp is not for use in browser environments."
  };
  var ERROR_FACTORY = new ErrorFactory("app", "Firebase", ERRORS);
  var FirebaseAppImpl = class {
    constructor(options, config, container) {
      this._isDeleted = false;
      this._options = Object.assign({}, options);
      this._config = Object.assign({}, config);
      this._name = config.name;
      this._automaticDataCollectionEnabled = config.automaticDataCollectionEnabled;
      this._container = container;
      this.container.addComponent(new Component(
        "app",
        () => this,
        "PUBLIC"
        /* ComponentType.PUBLIC */
      ));
    }
    get automaticDataCollectionEnabled() {
      this.checkDestroyed();
      return this._automaticDataCollectionEnabled;
    }
    set automaticDataCollectionEnabled(val) {
      this.checkDestroyed();
      this._automaticDataCollectionEnabled = val;
    }
    get name() {
      this.checkDestroyed();
      return this._name;
    }
    get options() {
      this.checkDestroyed();
      return this._options;
    }
    get config() {
      this.checkDestroyed();
      return this._config;
    }
    get container() {
      return this._container;
    }
    get isDeleted() {
      return this._isDeleted;
    }
    set isDeleted(val) {
      this._isDeleted = val;
    }
    /**
     * This function will throw an Error if the App has already been deleted -
     * use before performing API actions on the App.
     */
    checkDestroyed() {
      if (this.isDeleted) {
        throw ERROR_FACTORY.create("app-deleted", { appName: this._name });
      }
    }
  };
  var SDK_VERSION = version;
  function initializeApp(_options, rawConfig = {}) {
    let options = _options;
    if (typeof rawConfig !== "object") {
      const name6 = rawConfig;
      rawConfig = { name: name6 };
    }
    const config = Object.assign({ name: DEFAULT_ENTRY_NAME2, automaticDataCollectionEnabled: false }, rawConfig);
    const name5 = config.name;
    if (typeof name5 !== "string" || !name5) {
      throw ERROR_FACTORY.create("bad-app-name", {
        appName: String(name5)
      });
    }
    options || (options = getDefaultAppConfig());
    if (!options) {
      throw ERROR_FACTORY.create(
        "no-options"
        /* AppError.NO_OPTIONS */
      );
    }
    const existingApp = _apps.get(name5);
    if (existingApp) {
      if (deepEqual(options, existingApp.options) && deepEqual(config, existingApp.config)) {
        return existingApp;
      } else {
        throw ERROR_FACTORY.create("duplicate-app", { appName: name5 });
      }
    }
    const container = new ComponentContainer(name5);
    for (const component of _components.values()) {
      container.addComponent(component);
    }
    const newApp = new FirebaseAppImpl(options, config, container);
    _apps.set(name5, newApp);
    return newApp;
  }
  function getApp(name5 = DEFAULT_ENTRY_NAME2) {
    const app = _apps.get(name5);
    if (!app && name5 === DEFAULT_ENTRY_NAME2 && getDefaultAppConfig()) {
      return initializeApp();
    }
    if (!app) {
      throw ERROR_FACTORY.create("no-app", { appName: name5 });
    }
    return app;
  }
  function getApps() {
    return Array.from(_apps.values());
  }
  function registerVersion(libraryKeyOrName, version5, variant) {
    var _a;
    let library = (_a = PLATFORM_LOG_STRING[libraryKeyOrName]) !== null && _a !== void 0 ? _a : libraryKeyOrName;
    if (variant) {
      library += `-${variant}`;
    }
    const libraryMismatch = library.match(/\s|\//);
    const versionMismatch = version5.match(/\s|\//);
    if (libraryMismatch || versionMismatch) {
      const warning = [
        `Unable to register library "${library}" with version "${version5}":`
      ];
      if (libraryMismatch) {
        warning.push(`library name "${library}" contains illegal characters (whitespace or "/")`);
      }
      if (libraryMismatch && versionMismatch) {
        warning.push("and");
      }
      if (versionMismatch) {
        warning.push(`version name "${version5}" contains illegal characters (whitespace or "/")`);
      }
      logger.warn(warning.join(" "));
      return;
    }
    _registerComponent(new Component(
      `${library}-version`,
      () => ({ library, version: version5 }),
      "VERSION"
      /* ComponentType.VERSION */
    ));
  }
  var DB_NAME = "firebase-heartbeat-database";
  var DB_VERSION = 1;
  var STORE_NAME = "firebase-heartbeat-store";
  var dbPromise = null;
  function getDbPromise() {
    if (!dbPromise) {
      dbPromise = openDB(DB_NAME, DB_VERSION, {
        upgrade: (db, oldVersion) => {
          switch (oldVersion) {
            case 0:
              try {
                db.createObjectStore(STORE_NAME);
              } catch (e) {
                console.warn(e);
              }
          }
        }
      }).catch((e) => {
        throw ERROR_FACTORY.create("idb-open", {
          originalErrorMessage: e.message
        });
      });
    }
    return dbPromise;
  }
  async function readHeartbeatsFromIndexedDB(app) {
    try {
      const db = await getDbPromise();
      const tx = db.transaction(STORE_NAME);
      const result = await tx.objectStore(STORE_NAME).get(computeKey(app));
      await tx.done;
      return result;
    } catch (e) {
      if (e instanceof FirebaseError) {
        logger.warn(e.message);
      } else {
        const idbGetError = ERROR_FACTORY.create("idb-get", {
          originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
        });
        logger.warn(idbGetError.message);
      }
    }
  }
  async function writeHeartbeatsToIndexedDB(app, heartbeatObject) {
    try {
      const db = await getDbPromise();
      const tx = db.transaction(STORE_NAME, "readwrite");
      const objectStore = tx.objectStore(STORE_NAME);
      await objectStore.put(heartbeatObject, computeKey(app));
      await tx.done;
    } catch (e) {
      if (e instanceof FirebaseError) {
        logger.warn(e.message);
      } else {
        const idbGetError = ERROR_FACTORY.create("idb-set", {
          originalErrorMessage: e === null || e === void 0 ? void 0 : e.message
        });
        logger.warn(idbGetError.message);
      }
    }
  }
  function computeKey(app) {
    return `${app.name}!${app.options.appId}`;
  }
  var MAX_HEADER_BYTES = 1024;
  var STORED_HEARTBEAT_RETENTION_MAX_MILLIS = 30 * 24 * 60 * 60 * 1e3;
  var HeartbeatServiceImpl = class {
    constructor(container) {
      this.container = container;
      this._heartbeatsCache = null;
      const app = this.container.getProvider("app").getImmediate();
      this._storage = new HeartbeatStorageImpl(app);
      this._heartbeatsCachePromise = this._storage.read().then((result) => {
        this._heartbeatsCache = result;
        return result;
      });
    }
    /**
     * Called to report a heartbeat. The function will generate
     * a HeartbeatsByUserAgent object, update heartbeatsCache, and persist it
     * to IndexedDB.
     * Note that we only store one heartbeat per day. So if a heartbeat for today is
     * already logged, subsequent calls to this function in the same day will be ignored.
     */
    async triggerHeartbeat() {
      var _a, _b;
      try {
        const platformLogger = this.container.getProvider("platform-logger").getImmediate();
        const agent = platformLogger.getPlatformInfoString();
        const date = getUTCDateString();
        if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null) {
          this._heartbeatsCache = await this._heartbeatsCachePromise;
          if (((_b = this._heartbeatsCache) === null || _b === void 0 ? void 0 : _b.heartbeats) == null) {
            return;
          }
        }
        if (this._heartbeatsCache.lastSentHeartbeatDate === date || this._heartbeatsCache.heartbeats.some((singleDateHeartbeat) => singleDateHeartbeat.date === date)) {
          return;
        } else {
          this._heartbeatsCache.heartbeats.push({ date, agent });
        }
        this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((singleDateHeartbeat) => {
          const hbTimestamp = new Date(singleDateHeartbeat.date).valueOf();
          const now = Date.now();
          return now - hbTimestamp <= STORED_HEARTBEAT_RETENTION_MAX_MILLIS;
        });
        return this._storage.overwrite(this._heartbeatsCache);
      } catch (e) {
        logger.warn(e);
      }
    }
    /**
     * Returns a base64 encoded string which can be attached to the heartbeat-specific header directly.
     * It also clears all heartbeats from memory as well as in IndexedDB.
     *
     * NOTE: Consuming product SDKs should not send the header if this method
     * returns an empty string.
     */
    async getHeartbeatsHeader() {
      var _a;
      try {
        if (this._heartbeatsCache === null) {
          await this._heartbeatsCachePromise;
        }
        if (((_a = this._heartbeatsCache) === null || _a === void 0 ? void 0 : _a.heartbeats) == null || this._heartbeatsCache.heartbeats.length === 0) {
          return "";
        }
        const date = getUTCDateString();
        const { heartbeatsToSend, unsentEntries } = extractHeartbeatsForHeader(this._heartbeatsCache.heartbeats);
        const headerString = base64urlEncodeWithoutPadding(JSON.stringify({ version: 2, heartbeats: heartbeatsToSend }));
        this._heartbeatsCache.lastSentHeartbeatDate = date;
        if (unsentEntries.length > 0) {
          this._heartbeatsCache.heartbeats = unsentEntries;
          await this._storage.overwrite(this._heartbeatsCache);
        } else {
          this._heartbeatsCache.heartbeats = [];
          void this._storage.overwrite(this._heartbeatsCache);
        }
        return headerString;
      } catch (e) {
        logger.warn(e);
        return "";
      }
    }
  };
  function getUTCDateString() {
    const today = /* @__PURE__ */ new Date();
    return today.toISOString().substring(0, 10);
  }
  function extractHeartbeatsForHeader(heartbeatsCache, maxSize = MAX_HEADER_BYTES) {
    const heartbeatsToSend = [];
    let unsentEntries = heartbeatsCache.slice();
    for (const singleDateHeartbeat of heartbeatsCache) {
      const heartbeatEntry = heartbeatsToSend.find((hb) => hb.agent === singleDateHeartbeat.agent);
      if (!heartbeatEntry) {
        heartbeatsToSend.push({
          agent: singleDateHeartbeat.agent,
          dates: [singleDateHeartbeat.date]
        });
        if (countBytes(heartbeatsToSend) > maxSize) {
          heartbeatsToSend.pop();
          break;
        }
      } else {
        heartbeatEntry.dates.push(singleDateHeartbeat.date);
        if (countBytes(heartbeatsToSend) > maxSize) {
          heartbeatEntry.dates.pop();
          break;
        }
      }
      unsentEntries = unsentEntries.slice(1);
    }
    return {
      heartbeatsToSend,
      unsentEntries
    };
  }
  var HeartbeatStorageImpl = class {
    constructor(app) {
      this.app = app;
      this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
    }
    async runIndexedDBEnvironmentCheck() {
      if (!isIndexedDBAvailable()) {
        return false;
      } else {
        return validateIndexedDBOpenable().then(() => true).catch(() => false);
      }
    }
    /**
     * Read all heartbeats.
     */
    async read() {
      const canUseIndexedDB = await this._canUseIndexedDBPromise;
      if (!canUseIndexedDB) {
        return { heartbeats: [] };
      } else {
        const idbHeartbeatObject = await readHeartbeatsFromIndexedDB(this.app);
        if (idbHeartbeatObject === null || idbHeartbeatObject === void 0 ? void 0 : idbHeartbeatObject.heartbeats) {
          return idbHeartbeatObject;
        } else {
          return { heartbeats: [] };
        }
      }
    }
    // overwrite the storage with the provided heartbeats
    async overwrite(heartbeatsObject) {
      var _a;
      const canUseIndexedDB = await this._canUseIndexedDBPromise;
      if (!canUseIndexedDB) {
        return;
      } else {
        const existingHeartbeatsObject = await this.read();
        return writeHeartbeatsToIndexedDB(this.app, {
          lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
          heartbeats: heartbeatsObject.heartbeats
        });
      }
    }
    // add heartbeats
    async add(heartbeatsObject) {
      var _a;
      const canUseIndexedDB = await this._canUseIndexedDBPromise;
      if (!canUseIndexedDB) {
        return;
      } else {
        const existingHeartbeatsObject = await this.read();
        return writeHeartbeatsToIndexedDB(this.app, {
          lastSentHeartbeatDate: (_a = heartbeatsObject.lastSentHeartbeatDate) !== null && _a !== void 0 ? _a : existingHeartbeatsObject.lastSentHeartbeatDate,
          heartbeats: [
            ...existingHeartbeatsObject.heartbeats,
            ...heartbeatsObject.heartbeats
          ]
        });
      }
    }
  };
  function countBytes(heartbeatsCache) {
    return base64urlEncodeWithoutPadding(
      // heartbeatsCache wrapper properties
      JSON.stringify({ version: 2, heartbeats: heartbeatsCache })
    ).length;
  }
  function registerCoreComponents(variant) {
    _registerComponent(new Component(
      "platform-logger",
      (container) => new PlatformLoggerServiceImpl(container),
      "PRIVATE"
      /* ComponentType.PRIVATE */
    ));
    _registerComponent(new Component(
      "heartbeat",
      (container) => new HeartbeatServiceImpl(container),
      "PRIVATE"
      /* ComponentType.PRIVATE */
    ));
    registerVersion(name$q, version$1, variant);
    registerVersion(name$q, version$1, "esm2017");
    registerVersion("fire-js", "");
  }
  registerCoreComponents("");

  // node_modules/firebase/app/dist/esm/index.esm.js
  var name2 = "firebase";
  var version2 = "10.14.1";
  registerVersion(name2, version2, "app");

  // node_modules/tslib/tslib.es6.mjs
  function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }

  // node_modules/@firebase/auth/dist/esm2017/index-68602d24.js
  function _prodErrorMap() {
    return {
      [
        "dependent-sdk-initialized-before-auth"
        /* AuthErrorCode.DEPENDENT_SDK_INIT_BEFORE_AUTH */
      ]: "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
    };
  }
  var prodErrorMap = _prodErrorMap;
  var _DEFAULT_AUTH_ERROR_FACTORY = new ErrorFactory("auth", "Firebase", _prodErrorMap());
  var logClient = new Logger("@firebase/auth");
  function _logWarn(msg, ...args) {
    if (logClient.logLevel <= LogLevel.WARN) {
      logClient.warn(`Auth (${SDK_VERSION}): ${msg}`, ...args);
    }
  }
  function _logError(msg, ...args) {
    if (logClient.logLevel <= LogLevel.ERROR) {
      logClient.error(`Auth (${SDK_VERSION}): ${msg}`, ...args);
    }
  }
  function _fail(authOrCode, ...rest) {
    throw createErrorInternal(authOrCode, ...rest);
  }
  function _createError(authOrCode, ...rest) {
    return createErrorInternal(authOrCode, ...rest);
  }
  function _errorWithCustomMessage(auth, code, message) {
    const errorMap = Object.assign(Object.assign({}, prodErrorMap()), { [code]: message });
    const factory = new ErrorFactory("auth", "Firebase", errorMap);
    return factory.create(code, {
      appName: auth.name
    });
  }
  function _serverAppCurrentUserOperationNotSupportedError(auth) {
    return _errorWithCustomMessage(auth, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
  }
  function createErrorInternal(authOrCode, ...rest) {
    if (typeof authOrCode !== "string") {
      const code = rest[0];
      const fullParams = [...rest.slice(1)];
      if (fullParams[0]) {
        fullParams[0].appName = authOrCode.name;
      }
      return authOrCode._errorFactory.create(code, ...fullParams);
    }
    return _DEFAULT_AUTH_ERROR_FACTORY.create(authOrCode, ...rest);
  }
  function _assert(assertion, authOrCode, ...rest) {
    if (!assertion) {
      throw createErrorInternal(authOrCode, ...rest);
    }
  }
  function debugFail(failure) {
    const message = `INTERNAL ASSERTION FAILED: ` + failure;
    _logError(message);
    throw new Error(message);
  }
  function debugAssert(assertion, message) {
    if (!assertion) {
      debugFail(message);
    }
  }
  function _getCurrentUrl() {
    var _a;
    return typeof self !== "undefined" && ((_a = self.location) === null || _a === void 0 ? void 0 : _a.href) || "";
  }
  function _isHttpOrHttps() {
    return _getCurrentScheme() === "http:" || _getCurrentScheme() === "https:";
  }
  function _getCurrentScheme() {
    var _a;
    return typeof self !== "undefined" && ((_a = self.location) === null || _a === void 0 ? void 0 : _a.protocol) || null;
  }
  function _isOnline() {
    if (typeof navigator !== "undefined" && navigator && "onLine" in navigator && typeof navigator.onLine === "boolean" && // Apply only for traditional web apps and Chrome extensions.
    // This is especially true for Cordova apps which have unreliable
    // navigator.onLine behavior unless cordova-plugin-network-information is
    // installed which overwrites the native navigator.onLine value and
    // defines navigator.connection.
    (_isHttpOrHttps() || isBrowserExtension() || "connection" in navigator)) {
      return navigator.onLine;
    }
    return true;
  }
  function _getUserLanguage() {
    if (typeof navigator === "undefined") {
      return null;
    }
    const navigatorLanguage = navigator;
    return (
      // Most reliable, but only supported in Chrome/Firefox.
      navigatorLanguage.languages && navigatorLanguage.languages[0] || // Supported in most browsers, but returns the language of the browser
      // UI, not the language set in browser settings.
      navigatorLanguage.language || // Couldn't determine language.
      null
    );
  }
  var Delay = class {
    constructor(shortDelay, longDelay) {
      this.shortDelay = shortDelay;
      this.longDelay = longDelay;
      debugAssert(longDelay > shortDelay, "Short delay should be less than long delay!");
      this.isMobile = isMobileCordova() || isReactNative();
    }
    get() {
      if (!_isOnline()) {
        return Math.min(5e3, this.shortDelay);
      }
      return this.isMobile ? this.longDelay : this.shortDelay;
    }
  };
  function _emulatorUrl(config, path) {
    debugAssert(config.emulator, "Emulator should always be set here");
    const { url } = config.emulator;
    if (!path) {
      return url;
    }
    return `${url}${path.startsWith("/") ? path.slice(1) : path}`;
  }
  var FetchProvider = class {
    static initialize(fetchImpl, headersImpl, responseImpl) {
      this.fetchImpl = fetchImpl;
      if (headersImpl) {
        this.headersImpl = headersImpl;
      }
      if (responseImpl) {
        this.responseImpl = responseImpl;
      }
    }
    static fetch() {
      if (this.fetchImpl) {
        return this.fetchImpl;
      }
      if (typeof self !== "undefined" && "fetch" in self) {
        return self.fetch;
      }
      if (typeof globalThis !== "undefined" && globalThis.fetch) {
        return globalThis.fetch;
      }
      if (typeof fetch !== "undefined") {
        return fetch;
      }
      debugFail("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
    static headers() {
      if (this.headersImpl) {
        return this.headersImpl;
      }
      if (typeof self !== "undefined" && "Headers" in self) {
        return self.Headers;
      }
      if (typeof globalThis !== "undefined" && globalThis.Headers) {
        return globalThis.Headers;
      }
      if (typeof Headers !== "undefined") {
        return Headers;
      }
      debugFail("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
    static response() {
      if (this.responseImpl) {
        return this.responseImpl;
      }
      if (typeof self !== "undefined" && "Response" in self) {
        return self.Response;
      }
      if (typeof globalThis !== "undefined" && globalThis.Response) {
        return globalThis.Response;
      }
      if (typeof Response !== "undefined") {
        return Response;
      }
      debugFail("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
  };
  var SERVER_ERROR_MAP = {
    // Custom token errors.
    [
      "CREDENTIAL_MISMATCH"
      /* ServerError.CREDENTIAL_MISMATCH */
    ]: "custom-token-mismatch",
    // This can only happen if the SDK sends a bad request.
    [
      "MISSING_CUSTOM_TOKEN"
      /* ServerError.MISSING_CUSTOM_TOKEN */
    ]: "internal-error",
    // Create Auth URI errors.
    [
      "INVALID_IDENTIFIER"
      /* ServerError.INVALID_IDENTIFIER */
    ]: "invalid-email",
    // This can only happen if the SDK sends a bad request.
    [
      "MISSING_CONTINUE_URI"
      /* ServerError.MISSING_CONTINUE_URI */
    ]: "internal-error",
    // Sign in with email and password errors (some apply to sign up too).
    [
      "INVALID_PASSWORD"
      /* ServerError.INVALID_PASSWORD */
    ]: "wrong-password",
    // This can only happen if the SDK sends a bad request.
    [
      "MISSING_PASSWORD"
      /* ServerError.MISSING_PASSWORD */
    ]: "missing-password",
    // Thrown if Email Enumeration Protection is enabled in the project and the email or password is
    // invalid.
    [
      "INVALID_LOGIN_CREDENTIALS"
      /* ServerError.INVALID_LOGIN_CREDENTIALS */
    ]: "invalid-credential",
    // Sign up with email and password errors.
    [
      "EMAIL_EXISTS"
      /* ServerError.EMAIL_EXISTS */
    ]: "email-already-in-use",
    [
      "PASSWORD_LOGIN_DISABLED"
      /* ServerError.PASSWORD_LOGIN_DISABLED */
    ]: "operation-not-allowed",
    // Verify assertion for sign in with credential errors:
    [
      "INVALID_IDP_RESPONSE"
      /* ServerError.INVALID_IDP_RESPONSE */
    ]: "invalid-credential",
    [
      "INVALID_PENDING_TOKEN"
      /* ServerError.INVALID_PENDING_TOKEN */
    ]: "invalid-credential",
    [
      "FEDERATED_USER_ID_ALREADY_LINKED"
      /* ServerError.FEDERATED_USER_ID_ALREADY_LINKED */
    ]: "credential-already-in-use",
    // This can only happen if the SDK sends a bad request.
    [
      "MISSING_REQ_TYPE"
      /* ServerError.MISSING_REQ_TYPE */
    ]: "internal-error",
    // Send Password reset email errors:
    [
      "EMAIL_NOT_FOUND"
      /* ServerError.EMAIL_NOT_FOUND */
    ]: "user-not-found",
    [
      "RESET_PASSWORD_EXCEED_LIMIT"
      /* ServerError.RESET_PASSWORD_EXCEED_LIMIT */
    ]: "too-many-requests",
    [
      "EXPIRED_OOB_CODE"
      /* ServerError.EXPIRED_OOB_CODE */
    ]: "expired-action-code",
    [
      "INVALID_OOB_CODE"
      /* ServerError.INVALID_OOB_CODE */
    ]: "invalid-action-code",
    // This can only happen if the SDK sends a bad request.
    [
      "MISSING_OOB_CODE"
      /* ServerError.MISSING_OOB_CODE */
    ]: "internal-error",
    // Operations that require ID token in request:
    [
      "CREDENTIAL_TOO_OLD_LOGIN_AGAIN"
      /* ServerError.CREDENTIAL_TOO_OLD_LOGIN_AGAIN */
    ]: "requires-recent-login",
    [
      "INVALID_ID_TOKEN"
      /* ServerError.INVALID_ID_TOKEN */
    ]: "invalid-user-token",
    [
      "TOKEN_EXPIRED"
      /* ServerError.TOKEN_EXPIRED */
    ]: "user-token-expired",
    [
      "USER_NOT_FOUND"
      /* ServerError.USER_NOT_FOUND */
    ]: "user-token-expired",
    // Other errors.
    [
      "TOO_MANY_ATTEMPTS_TRY_LATER"
      /* ServerError.TOO_MANY_ATTEMPTS_TRY_LATER */
    ]: "too-many-requests",
    [
      "PASSWORD_DOES_NOT_MEET_REQUIREMENTS"
      /* ServerError.PASSWORD_DOES_NOT_MEET_REQUIREMENTS */
    ]: "password-does-not-meet-requirements",
    // Phone Auth related errors.
    [
      "INVALID_CODE"
      /* ServerError.INVALID_CODE */
    ]: "invalid-verification-code",
    [
      "INVALID_SESSION_INFO"
      /* ServerError.INVALID_SESSION_INFO */
    ]: "invalid-verification-id",
    [
      "INVALID_TEMPORARY_PROOF"
      /* ServerError.INVALID_TEMPORARY_PROOF */
    ]: "invalid-credential",
    [
      "MISSING_SESSION_INFO"
      /* ServerError.MISSING_SESSION_INFO */
    ]: "missing-verification-id",
    [
      "SESSION_EXPIRED"
      /* ServerError.SESSION_EXPIRED */
    ]: "code-expired",
    // Other action code errors when additional settings passed.
    // MISSING_CONTINUE_URI is getting mapped to INTERNAL_ERROR above.
    // This is OK as this error will be caught by client side validation.
    [
      "MISSING_ANDROID_PACKAGE_NAME"
      /* ServerError.MISSING_ANDROID_PACKAGE_NAME */
    ]: "missing-android-pkg-name",
    [
      "UNAUTHORIZED_DOMAIN"
      /* ServerError.UNAUTHORIZED_DOMAIN */
    ]: "unauthorized-continue-uri",
    // getProjectConfig errors when clientId is passed.
    [
      "INVALID_OAUTH_CLIENT_ID"
      /* ServerError.INVALID_OAUTH_CLIENT_ID */
    ]: "invalid-oauth-client-id",
    // User actions (sign-up or deletion) disabled errors.
    [
      "ADMIN_ONLY_OPERATION"
      /* ServerError.ADMIN_ONLY_OPERATION */
    ]: "admin-restricted-operation",
    // Multi factor related errors.
    [
      "INVALID_MFA_PENDING_CREDENTIAL"
      /* ServerError.INVALID_MFA_PENDING_CREDENTIAL */
    ]: "invalid-multi-factor-session",
    [
      "MFA_ENROLLMENT_NOT_FOUND"
      /* ServerError.MFA_ENROLLMENT_NOT_FOUND */
    ]: "multi-factor-info-not-found",
    [
      "MISSING_MFA_ENROLLMENT_ID"
      /* ServerError.MISSING_MFA_ENROLLMENT_ID */
    ]: "missing-multi-factor-info",
    [
      "MISSING_MFA_PENDING_CREDENTIAL"
      /* ServerError.MISSING_MFA_PENDING_CREDENTIAL */
    ]: "missing-multi-factor-session",
    [
      "SECOND_FACTOR_EXISTS"
      /* ServerError.SECOND_FACTOR_EXISTS */
    ]: "second-factor-already-in-use",
    [
      "SECOND_FACTOR_LIMIT_EXCEEDED"
      /* ServerError.SECOND_FACTOR_LIMIT_EXCEEDED */
    ]: "maximum-second-factor-count-exceeded",
    // Blocking functions related errors.
    [
      "BLOCKING_FUNCTION_ERROR_RESPONSE"
      /* ServerError.BLOCKING_FUNCTION_ERROR_RESPONSE */
    ]: "internal-error",
    // Recaptcha related errors.
    [
      "RECAPTCHA_NOT_ENABLED"
      /* ServerError.RECAPTCHA_NOT_ENABLED */
    ]: "recaptcha-not-enabled",
    [
      "MISSING_RECAPTCHA_TOKEN"
      /* ServerError.MISSING_RECAPTCHA_TOKEN */
    ]: "missing-recaptcha-token",
    [
      "INVALID_RECAPTCHA_TOKEN"
      /* ServerError.INVALID_RECAPTCHA_TOKEN */
    ]: "invalid-recaptcha-token",
    [
      "INVALID_RECAPTCHA_ACTION"
      /* ServerError.INVALID_RECAPTCHA_ACTION */
    ]: "invalid-recaptcha-action",
    [
      "MISSING_CLIENT_TYPE"
      /* ServerError.MISSING_CLIENT_TYPE */
    ]: "missing-client-type",
    [
      "MISSING_RECAPTCHA_VERSION"
      /* ServerError.MISSING_RECAPTCHA_VERSION */
    ]: "missing-recaptcha-version",
    [
      "INVALID_RECAPTCHA_VERSION"
      /* ServerError.INVALID_RECAPTCHA_VERSION */
    ]: "invalid-recaptcha-version",
    [
      "INVALID_REQ_TYPE"
      /* ServerError.INVALID_REQ_TYPE */
    ]: "invalid-req-type"
    /* AuthErrorCode.INVALID_REQ_TYPE */
  };
  var DEFAULT_API_TIMEOUT_MS = new Delay(3e4, 6e4);
  function _addTidIfNecessary(auth, request) {
    if (auth.tenantId && !request.tenantId) {
      return Object.assign(Object.assign({}, request), { tenantId: auth.tenantId });
    }
    return request;
  }
  async function _performApiRequest(auth, method, path, request, customErrorMap = {}) {
    return _performFetchWithErrorHandling(auth, customErrorMap, async () => {
      let body = {};
      let params = {};
      if (request) {
        if (method === "GET") {
          params = request;
        } else {
          body = {
            body: JSON.stringify(request)
          };
        }
      }
      const query2 = querystring(Object.assign({ key: auth.config.apiKey }, params)).slice(1);
      const headers = await auth._getAdditionalHeaders();
      headers[
        "Content-Type"
        /* HttpHeader.CONTENT_TYPE */
      ] = "application/json";
      if (auth.languageCode) {
        headers[
          "X-Firebase-Locale"
          /* HttpHeader.X_FIREBASE_LOCALE */
        ] = auth.languageCode;
      }
      const fetchArgs = Object.assign({
        method,
        headers
      }, body);
      if (!isCloudflareWorker()) {
        fetchArgs.referrerPolicy = "no-referrer";
      }
      return FetchProvider.fetch()(_getFinalTarget(auth, auth.config.apiHost, path, query2), fetchArgs);
    });
  }
  async function _performFetchWithErrorHandling(auth, customErrorMap, fetchFn) {
    auth._canInitEmulator = false;
    const errorMap = Object.assign(Object.assign({}, SERVER_ERROR_MAP), customErrorMap);
    try {
      const networkTimeout = new NetworkTimeout(auth);
      const response = await Promise.race([
        fetchFn(),
        networkTimeout.promise
      ]);
      networkTimeout.clearNetworkTimeout();
      const json = await response.json();
      if ("needConfirmation" in json) {
        throw _makeTaggedError(auth, "account-exists-with-different-credential", json);
      }
      if (response.ok && !("errorMessage" in json)) {
        return json;
      } else {
        const errorMessage = response.ok ? json.errorMessage : json.error.message;
        const [serverErrorCode, serverErrorMessage] = errorMessage.split(" : ");
        if (serverErrorCode === "FEDERATED_USER_ID_ALREADY_LINKED") {
          throw _makeTaggedError(auth, "credential-already-in-use", json);
        } else if (serverErrorCode === "EMAIL_EXISTS") {
          throw _makeTaggedError(auth, "email-already-in-use", json);
        } else if (serverErrorCode === "USER_DISABLED") {
          throw _makeTaggedError(auth, "user-disabled", json);
        }
        const authError = errorMap[serverErrorCode] || serverErrorCode.toLowerCase().replace(/[_\s]+/g, "-");
        if (serverErrorMessage) {
          throw _errorWithCustomMessage(auth, authError, serverErrorMessage);
        } else {
          _fail(auth, authError);
        }
      }
    } catch (e) {
      if (e instanceof FirebaseError) {
        throw e;
      }
      _fail(auth, "network-request-failed", { "message": String(e) });
    }
  }
  async function _performSignInRequest(auth, method, path, request, customErrorMap = {}) {
    const serverResponse = await _performApiRequest(auth, method, path, request, customErrorMap);
    if ("mfaPendingCredential" in serverResponse) {
      _fail(auth, "multi-factor-auth-required", {
        _serverResponse: serverResponse
      });
    }
    return serverResponse;
  }
  function _getFinalTarget(auth, host, path, query2) {
    const base = `${host}${path}?${query2}`;
    if (!auth.config.emulator) {
      return `${auth.config.apiScheme}://${base}`;
    }
    return _emulatorUrl(auth.config, base);
  }
  function _parseEnforcementState(enforcementStateStr) {
    switch (enforcementStateStr) {
      case "ENFORCE":
        return "ENFORCE";
      case "AUDIT":
        return "AUDIT";
      case "OFF":
        return "OFF";
      default:
        return "ENFORCEMENT_STATE_UNSPECIFIED";
    }
  }
  var NetworkTimeout = class {
    constructor(auth) {
      this.auth = auth;
      this.timer = null;
      this.promise = new Promise((_, reject) => {
        this.timer = setTimeout(() => {
          return reject(_createError(
            this.auth,
            "network-request-failed"
            /* AuthErrorCode.NETWORK_REQUEST_FAILED */
          ));
        }, DEFAULT_API_TIMEOUT_MS.get());
      });
    }
    clearNetworkTimeout() {
      clearTimeout(this.timer);
    }
  };
  function _makeTaggedError(auth, code, response) {
    const errorParams = {
      appName: auth.name
    };
    if (response.email) {
      errorParams.email = response.email;
    }
    if (response.phoneNumber) {
      errorParams.phoneNumber = response.phoneNumber;
    }
    const error2 = _createError(auth, code, errorParams);
    error2.customData._tokenResponse = response;
    return error2;
  }
  function isEnterprise(grecaptcha) {
    return grecaptcha !== void 0 && grecaptcha.enterprise !== void 0;
  }
  var RecaptchaConfig = class {
    constructor(response) {
      this.siteKey = "";
      this.recaptchaEnforcementState = [];
      if (response.recaptchaKey === void 0) {
        throw new Error("recaptchaKey undefined");
      }
      this.siteKey = response.recaptchaKey.split("/")[3];
      this.recaptchaEnforcementState = response.recaptchaEnforcementState;
    }
    /**
     * Returns the reCAPTCHA Enterprise enforcement state for the given provider.
     *
     * @param providerStr - The provider whose enforcement state is to be returned.
     * @returns The reCAPTCHA Enterprise enforcement state for the given provider.
     */
    getProviderEnforcementState(providerStr) {
      if (!this.recaptchaEnforcementState || this.recaptchaEnforcementState.length === 0) {
        return null;
      }
      for (const recaptchaEnforcementState of this.recaptchaEnforcementState) {
        if (recaptchaEnforcementState.provider && recaptchaEnforcementState.provider === providerStr) {
          return _parseEnforcementState(recaptchaEnforcementState.enforcementState);
        }
      }
      return null;
    }
    /**
     * Returns true if the reCAPTCHA Enterprise enforcement state for the provider is set to ENFORCE or AUDIT.
     *
     * @param providerStr - The provider whose enablement state is to be returned.
     * @returns Whether or not reCAPTCHA Enterprise protection is enabled for the given provider.
     */
    isProviderEnabled(providerStr) {
      return this.getProviderEnforcementState(providerStr) === "ENFORCE" || this.getProviderEnforcementState(providerStr) === "AUDIT";
    }
  };
  async function getRecaptchaConfig(auth, request) {
    return _performApiRequest(auth, "GET", "/v2/recaptchaConfig", _addTidIfNecessary(auth, request));
  }
  async function deleteAccount(auth, request) {
    return _performApiRequest(auth, "POST", "/v1/accounts:delete", request);
  }
  async function getAccountInfo(auth, request) {
    return _performApiRequest(auth, "POST", "/v1/accounts:lookup", request);
  }
  function utcTimestampToDateString(utcTimestamp) {
    if (!utcTimestamp) {
      return void 0;
    }
    try {
      const date = new Date(Number(utcTimestamp));
      if (!isNaN(date.getTime())) {
        return date.toUTCString();
      }
    } catch (e) {
    }
    return void 0;
  }
  async function getIdTokenResult(user, forceRefresh = false) {
    const userInternal = getModularInstance(user);
    const token = await userInternal.getIdToken(forceRefresh);
    const claims = _parseToken(token);
    _assert(
      claims && claims.exp && claims.auth_time && claims.iat,
      userInternal.auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const firebase2 = typeof claims.firebase === "object" ? claims.firebase : void 0;
    const signInProvider = firebase2 === null || firebase2 === void 0 ? void 0 : firebase2["sign_in_provider"];
    return {
      claims,
      token,
      authTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.auth_time)),
      issuedAtTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.iat)),
      expirationTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.exp)),
      signInProvider: signInProvider || null,
      signInSecondFactor: (firebase2 === null || firebase2 === void 0 ? void 0 : firebase2["sign_in_second_factor"]) || null
    };
  }
  function secondsStringToMilliseconds(seconds) {
    return Number(seconds) * 1e3;
  }
  function _parseToken(token) {
    const [algorithm, payload, signature] = token.split(".");
    if (algorithm === void 0 || payload === void 0 || signature === void 0) {
      _logError("JWT malformed, contained fewer than 3 sections");
      return null;
    }
    try {
      const decoded = base64Decode(payload);
      if (!decoded) {
        _logError("Failed to decode base64 JWT payload");
        return null;
      }
      return JSON.parse(decoded);
    } catch (e) {
      _logError("Caught error parsing JWT payload as JSON", e === null || e === void 0 ? void 0 : e.toString());
      return null;
    }
  }
  function _tokenExpiresIn(token) {
    const parsedToken = _parseToken(token);
    _assert(
      parsedToken,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    _assert(
      typeof parsedToken.exp !== "undefined",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    _assert(
      typeof parsedToken.iat !== "undefined",
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    return Number(parsedToken.exp) - Number(parsedToken.iat);
  }
  async function _logoutIfInvalidated(user, promise, bypassAuthState = false) {
    if (bypassAuthState) {
      return promise;
    }
    try {
      return await promise;
    } catch (e) {
      if (e instanceof FirebaseError && isUserInvalidated(e)) {
        if (user.auth.currentUser === user) {
          await user.auth.signOut();
        }
      }
      throw e;
    }
  }
  function isUserInvalidated({ code }) {
    return code === `auth/${"user-disabled"}` || code === `auth/${"user-token-expired"}`;
  }
  var ProactiveRefresh = class {
    constructor(user) {
      this.user = user;
      this.isRunning = false;
      this.timerId = null;
      this.errorBackoff = 3e4;
    }
    _start() {
      if (this.isRunning) {
        return;
      }
      this.isRunning = true;
      this.schedule();
    }
    _stop() {
      if (!this.isRunning) {
        return;
      }
      this.isRunning = false;
      if (this.timerId !== null) {
        clearTimeout(this.timerId);
      }
    }
    getInterval(wasError) {
      var _a;
      if (wasError) {
        const interval = this.errorBackoff;
        this.errorBackoff = Math.min(
          this.errorBackoff * 2,
          96e4
          /* Duration.RETRY_BACKOFF_MAX */
        );
        return interval;
      } else {
        this.errorBackoff = 3e4;
        const expTime = (_a = this.user.stsTokenManager.expirationTime) !== null && _a !== void 0 ? _a : 0;
        const interval = expTime - Date.now() - 3e5;
        return Math.max(0, interval);
      }
    }
    schedule(wasError = false) {
      if (!this.isRunning) {
        return;
      }
      const interval = this.getInterval(wasError);
      this.timerId = setTimeout(async () => {
        await this.iteration();
      }, interval);
    }
    async iteration() {
      try {
        await this.user.getIdToken(true);
      } catch (e) {
        if ((e === null || e === void 0 ? void 0 : e.code) === `auth/${"network-request-failed"}`) {
          this.schedule(
            /* wasError */
            true
          );
        }
        return;
      }
      this.schedule();
    }
  };
  var UserMetadata = class {
    constructor(createdAt, lastLoginAt) {
      this.createdAt = createdAt;
      this.lastLoginAt = lastLoginAt;
      this._initializeTime();
    }
    _initializeTime() {
      this.lastSignInTime = utcTimestampToDateString(this.lastLoginAt);
      this.creationTime = utcTimestampToDateString(this.createdAt);
    }
    _copy(metadata) {
      this.createdAt = metadata.createdAt;
      this.lastLoginAt = metadata.lastLoginAt;
      this._initializeTime();
    }
    toJSON() {
      return {
        createdAt: this.createdAt,
        lastLoginAt: this.lastLoginAt
      };
    }
  };
  async function _reloadWithoutSaving(user) {
    var _a;
    const auth = user.auth;
    const idToken = await user.getIdToken();
    const response = await _logoutIfInvalidated(user, getAccountInfo(auth, { idToken }));
    _assert(
      response === null || response === void 0 ? void 0 : response.users.length,
      auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    const coreAccount = response.users[0];
    user._notifyReloadListener(coreAccount);
    const newProviderData = ((_a = coreAccount.providerUserInfo) === null || _a === void 0 ? void 0 : _a.length) ? extractProviderData(coreAccount.providerUserInfo) : [];
    const providerData = mergeProviderData(user.providerData, newProviderData);
    const oldIsAnonymous = user.isAnonymous;
    const newIsAnonymous = !(user.email && coreAccount.passwordHash) && !(providerData === null || providerData === void 0 ? void 0 : providerData.length);
    const isAnonymous = !oldIsAnonymous ? false : newIsAnonymous;
    const updates = {
      uid: coreAccount.localId,
      displayName: coreAccount.displayName || null,
      photoURL: coreAccount.photoUrl || null,
      email: coreAccount.email || null,
      emailVerified: coreAccount.emailVerified || false,
      phoneNumber: coreAccount.phoneNumber || null,
      tenantId: coreAccount.tenantId || null,
      providerData,
      metadata: new UserMetadata(coreAccount.createdAt, coreAccount.lastLoginAt),
      isAnonymous
    };
    Object.assign(user, updates);
  }
  async function reload(user) {
    const userInternal = getModularInstance(user);
    await _reloadWithoutSaving(userInternal);
    await userInternal.auth._persistUserIfCurrent(userInternal);
    userInternal.auth._notifyListenersIfCurrent(userInternal);
  }
  function mergeProviderData(original, newData) {
    const deduped = original.filter((o) => !newData.some((n) => n.providerId === o.providerId));
    return [...deduped, ...newData];
  }
  function extractProviderData(providers) {
    return providers.map((_a) => {
      var { providerId } = _a, provider = __rest(_a, ["providerId"]);
      return {
        providerId,
        uid: provider.rawId || "",
        displayName: provider.displayName || null,
        email: provider.email || null,
        phoneNumber: provider.phoneNumber || null,
        photoURL: provider.photoUrl || null
      };
    });
  }
  async function requestStsToken(auth, refreshToken) {
    const response = await _performFetchWithErrorHandling(auth, {}, async () => {
      const body = querystring({
        "grant_type": "refresh_token",
        "refresh_token": refreshToken
      }).slice(1);
      const { tokenApiHost, apiKey } = auth.config;
      const url = _getFinalTarget(auth, tokenApiHost, "/v1/token", `key=${apiKey}`);
      const headers = await auth._getAdditionalHeaders();
      headers[
        "Content-Type"
        /* HttpHeader.CONTENT_TYPE */
      ] = "application/x-www-form-urlencoded";
      return FetchProvider.fetch()(url, {
        method: "POST",
        headers,
        body
      });
    });
    return {
      accessToken: response.access_token,
      expiresIn: response.expires_in,
      refreshToken: response.refresh_token
    };
  }
  async function revokeToken(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts:revokeToken", _addTidIfNecessary(auth, request));
  }
  var StsTokenManager = class _StsTokenManager {
    constructor() {
      this.refreshToken = null;
      this.accessToken = null;
      this.expirationTime = null;
    }
    get isExpired() {
      return !this.expirationTime || Date.now() > this.expirationTime - 3e4;
    }
    updateFromServerResponse(response) {
      _assert(
        response.idToken,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      _assert(
        typeof response.idToken !== "undefined",
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      _assert(
        typeof response.refreshToken !== "undefined",
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const expiresIn = "expiresIn" in response && typeof response.expiresIn !== "undefined" ? Number(response.expiresIn) : _tokenExpiresIn(response.idToken);
      this.updateTokensAndExpiration(response.idToken, response.refreshToken, expiresIn);
    }
    updateFromIdToken(idToken) {
      _assert(
        idToken.length !== 0,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const expiresIn = _tokenExpiresIn(idToken);
      this.updateTokensAndExpiration(idToken, null, expiresIn);
    }
    async getToken(auth, forceRefresh = false) {
      if (!forceRefresh && this.accessToken && !this.isExpired) {
        return this.accessToken;
      }
      _assert(
        this.refreshToken,
        auth,
        "user-token-expired"
        /* AuthErrorCode.TOKEN_EXPIRED */
      );
      if (this.refreshToken) {
        await this.refresh(auth, this.refreshToken);
        return this.accessToken;
      }
      return null;
    }
    clearRefreshToken() {
      this.refreshToken = null;
    }
    async refresh(auth, oldToken) {
      const { accessToken, refreshToken, expiresIn } = await requestStsToken(auth, oldToken);
      this.updateTokensAndExpiration(accessToken, refreshToken, Number(expiresIn));
    }
    updateTokensAndExpiration(accessToken, refreshToken, expiresInSec) {
      this.refreshToken = refreshToken || null;
      this.accessToken = accessToken || null;
      this.expirationTime = Date.now() + expiresInSec * 1e3;
    }
    static fromJSON(appName, object) {
      const { refreshToken, accessToken, expirationTime } = object;
      const manager = new _StsTokenManager();
      if (refreshToken) {
        _assert(typeof refreshToken === "string", "internal-error", {
          appName
        });
        manager.refreshToken = refreshToken;
      }
      if (accessToken) {
        _assert(typeof accessToken === "string", "internal-error", {
          appName
        });
        manager.accessToken = accessToken;
      }
      if (expirationTime) {
        _assert(typeof expirationTime === "number", "internal-error", {
          appName
        });
        manager.expirationTime = expirationTime;
      }
      return manager;
    }
    toJSON() {
      return {
        refreshToken: this.refreshToken,
        accessToken: this.accessToken,
        expirationTime: this.expirationTime
      };
    }
    _assign(stsTokenManager) {
      this.accessToken = stsTokenManager.accessToken;
      this.refreshToken = stsTokenManager.refreshToken;
      this.expirationTime = stsTokenManager.expirationTime;
    }
    _clone() {
      return Object.assign(new _StsTokenManager(), this.toJSON());
    }
    _performRefresh() {
      return debugFail("not implemented");
    }
  };
  function assertStringOrUndefined(assertion, appName) {
    _assert(typeof assertion === "string" || typeof assertion === "undefined", "internal-error", { appName });
  }
  var UserImpl = class _UserImpl {
    constructor(_a) {
      var { uid, auth, stsTokenManager } = _a, opt = __rest(_a, ["uid", "auth", "stsTokenManager"]);
      this.providerId = "firebase";
      this.proactiveRefresh = new ProactiveRefresh(this);
      this.reloadUserInfo = null;
      this.reloadListener = null;
      this.uid = uid;
      this.auth = auth;
      this.stsTokenManager = stsTokenManager;
      this.accessToken = stsTokenManager.accessToken;
      this.displayName = opt.displayName || null;
      this.email = opt.email || null;
      this.emailVerified = opt.emailVerified || false;
      this.phoneNumber = opt.phoneNumber || null;
      this.photoURL = opt.photoURL || null;
      this.isAnonymous = opt.isAnonymous || false;
      this.tenantId = opt.tenantId || null;
      this.providerData = opt.providerData ? [...opt.providerData] : [];
      this.metadata = new UserMetadata(opt.createdAt || void 0, opt.lastLoginAt || void 0);
    }
    async getIdToken(forceRefresh) {
      const accessToken = await _logoutIfInvalidated(this, this.stsTokenManager.getToken(this.auth, forceRefresh));
      _assert(
        accessToken,
        this.auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      if (this.accessToken !== accessToken) {
        this.accessToken = accessToken;
        await this.auth._persistUserIfCurrent(this);
        this.auth._notifyListenersIfCurrent(this);
      }
      return accessToken;
    }
    getIdTokenResult(forceRefresh) {
      return getIdTokenResult(this, forceRefresh);
    }
    reload() {
      return reload(this);
    }
    _assign(user) {
      if (this === user) {
        return;
      }
      _assert(
        this.uid === user.uid,
        this.auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      this.displayName = user.displayName;
      this.photoURL = user.photoURL;
      this.email = user.email;
      this.emailVerified = user.emailVerified;
      this.phoneNumber = user.phoneNumber;
      this.isAnonymous = user.isAnonymous;
      this.tenantId = user.tenantId;
      this.providerData = user.providerData.map((userInfo) => Object.assign({}, userInfo));
      this.metadata._copy(user.metadata);
      this.stsTokenManager._assign(user.stsTokenManager);
    }
    _clone(auth) {
      const newUser = new _UserImpl(Object.assign(Object.assign({}, this), { auth, stsTokenManager: this.stsTokenManager._clone() }));
      newUser.metadata._copy(this.metadata);
      return newUser;
    }
    _onReload(callback) {
      _assert(
        !this.reloadListener,
        this.auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      this.reloadListener = callback;
      if (this.reloadUserInfo) {
        this._notifyReloadListener(this.reloadUserInfo);
        this.reloadUserInfo = null;
      }
    }
    _notifyReloadListener(userInfo) {
      if (this.reloadListener) {
        this.reloadListener(userInfo);
      } else {
        this.reloadUserInfo = userInfo;
      }
    }
    _startProactiveRefresh() {
      this.proactiveRefresh._start();
    }
    _stopProactiveRefresh() {
      this.proactiveRefresh._stop();
    }
    async _updateTokensIfNecessary(response, reload2 = false) {
      let tokensRefreshed = false;
      if (response.idToken && response.idToken !== this.stsTokenManager.accessToken) {
        this.stsTokenManager.updateFromServerResponse(response);
        tokensRefreshed = true;
      }
      if (reload2) {
        await _reloadWithoutSaving(this);
      }
      await this.auth._persistUserIfCurrent(this);
      if (tokensRefreshed) {
        this.auth._notifyListenersIfCurrent(this);
      }
    }
    async delete() {
      if (_isFirebaseServerApp(this.auth.app)) {
        return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this.auth));
      }
      const idToken = await this.getIdToken();
      await _logoutIfInvalidated(this, deleteAccount(this.auth, { idToken }));
      this.stsTokenManager.clearRefreshToken();
      return this.auth.signOut();
    }
    toJSON() {
      return Object.assign(Object.assign({
        uid: this.uid,
        email: this.email || void 0,
        emailVerified: this.emailVerified,
        displayName: this.displayName || void 0,
        isAnonymous: this.isAnonymous,
        photoURL: this.photoURL || void 0,
        phoneNumber: this.phoneNumber || void 0,
        tenantId: this.tenantId || void 0,
        providerData: this.providerData.map((userInfo) => Object.assign({}, userInfo)),
        stsTokenManager: this.stsTokenManager.toJSON(),
        // Redirect event ID must be maintained in case there is a pending
        // redirect event.
        _redirectEventId: this._redirectEventId
      }, this.metadata.toJSON()), {
        // Required for compatibility with the legacy SDK (go/firebase-auth-sdk-persistence-parsing):
        apiKey: this.auth.config.apiKey,
        appName: this.auth.name
      });
    }
    get refreshToken() {
      return this.stsTokenManager.refreshToken || "";
    }
    static _fromJSON(auth, object) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const displayName = (_a = object.displayName) !== null && _a !== void 0 ? _a : void 0;
      const email = (_b = object.email) !== null && _b !== void 0 ? _b : void 0;
      const phoneNumber = (_c = object.phoneNumber) !== null && _c !== void 0 ? _c : void 0;
      const photoURL = (_d = object.photoURL) !== null && _d !== void 0 ? _d : void 0;
      const tenantId = (_e = object.tenantId) !== null && _e !== void 0 ? _e : void 0;
      const _redirectEventId = (_f = object._redirectEventId) !== null && _f !== void 0 ? _f : void 0;
      const createdAt = (_g = object.createdAt) !== null && _g !== void 0 ? _g : void 0;
      const lastLoginAt = (_h = object.lastLoginAt) !== null && _h !== void 0 ? _h : void 0;
      const { uid, emailVerified, isAnonymous, providerData, stsTokenManager: plainObjectTokenManager } = object;
      _assert(
        uid && plainObjectTokenManager,
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const stsTokenManager = StsTokenManager.fromJSON(this.name, plainObjectTokenManager);
      _assert(
        typeof uid === "string",
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      assertStringOrUndefined(displayName, auth.name);
      assertStringOrUndefined(email, auth.name);
      _assert(
        typeof emailVerified === "boolean",
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      _assert(
        typeof isAnonymous === "boolean",
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      assertStringOrUndefined(phoneNumber, auth.name);
      assertStringOrUndefined(photoURL, auth.name);
      assertStringOrUndefined(tenantId, auth.name);
      assertStringOrUndefined(_redirectEventId, auth.name);
      assertStringOrUndefined(createdAt, auth.name);
      assertStringOrUndefined(lastLoginAt, auth.name);
      const user = new _UserImpl({
        uid,
        auth,
        email,
        emailVerified,
        displayName,
        isAnonymous,
        photoURL,
        phoneNumber,
        tenantId,
        stsTokenManager,
        createdAt,
        lastLoginAt
      });
      if (providerData && Array.isArray(providerData)) {
        user.providerData = providerData.map((userInfo) => Object.assign({}, userInfo));
      }
      if (_redirectEventId) {
        user._redirectEventId = _redirectEventId;
      }
      return user;
    }
    /**
     * Initialize a User from an idToken server response
     * @param auth
     * @param idTokenResponse
     */
    static async _fromIdTokenResponse(auth, idTokenResponse, isAnonymous = false) {
      const stsTokenManager = new StsTokenManager();
      stsTokenManager.updateFromServerResponse(idTokenResponse);
      const user = new _UserImpl({
        uid: idTokenResponse.localId,
        auth,
        stsTokenManager,
        isAnonymous
      });
      await _reloadWithoutSaving(user);
      return user;
    }
    /**
     * Initialize a User from an idToken server response
     * @param auth
     * @param idTokenResponse
     */
    static async _fromGetAccountInfoResponse(auth, response, idToken) {
      const coreAccount = response.users[0];
      _assert(
        coreAccount.localId !== void 0,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const providerData = coreAccount.providerUserInfo !== void 0 ? extractProviderData(coreAccount.providerUserInfo) : [];
      const isAnonymous = !(coreAccount.email && coreAccount.passwordHash) && !(providerData === null || providerData === void 0 ? void 0 : providerData.length);
      const stsTokenManager = new StsTokenManager();
      stsTokenManager.updateFromIdToken(idToken);
      const user = new _UserImpl({
        uid: coreAccount.localId,
        auth,
        stsTokenManager,
        isAnonymous
      });
      const updates = {
        uid: coreAccount.localId,
        displayName: coreAccount.displayName || null,
        photoURL: coreAccount.photoUrl || null,
        email: coreAccount.email || null,
        emailVerified: coreAccount.emailVerified || false,
        phoneNumber: coreAccount.phoneNumber || null,
        tenantId: coreAccount.tenantId || null,
        providerData,
        metadata: new UserMetadata(coreAccount.createdAt, coreAccount.lastLoginAt),
        isAnonymous: !(coreAccount.email && coreAccount.passwordHash) && !(providerData === null || providerData === void 0 ? void 0 : providerData.length)
      };
      Object.assign(user, updates);
      return user;
    }
  };
  var instanceCache = /* @__PURE__ */ new Map();
  function _getInstance(cls) {
    debugAssert(cls instanceof Function, "Expected a class definition");
    let instance = instanceCache.get(cls);
    if (instance) {
      debugAssert(instance instanceof cls, "Instance stored in cache mismatched with class");
      return instance;
    }
    instance = new cls();
    instanceCache.set(cls, instance);
    return instance;
  }
  var InMemoryPersistence = class {
    constructor() {
      this.type = "NONE";
      this.storage = {};
    }
    async _isAvailable() {
      return true;
    }
    async _set(key, value) {
      this.storage[key] = value;
    }
    async _get(key) {
      const value = this.storage[key];
      return value === void 0 ? null : value;
    }
    async _remove(key) {
      delete this.storage[key];
    }
    _addListener(_key, _listener) {
      return;
    }
    _removeListener(_key, _listener) {
      return;
    }
  };
  InMemoryPersistence.type = "NONE";
  var inMemoryPersistence = InMemoryPersistence;
  function _persistenceKeyName(key, apiKey, appName) {
    return `${"firebase"}:${key}:${apiKey}:${appName}`;
  }
  var PersistenceUserManager = class _PersistenceUserManager {
    constructor(persistence, auth, userKey) {
      this.persistence = persistence;
      this.auth = auth;
      this.userKey = userKey;
      const { config, name: name5 } = this.auth;
      this.fullUserKey = _persistenceKeyName(this.userKey, config.apiKey, name5);
      this.fullPersistenceKey = _persistenceKeyName("persistence", config.apiKey, name5);
      this.boundEventHandler = auth._onStorageEvent.bind(auth);
      this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
    }
    setCurrentUser(user) {
      return this.persistence._set(this.fullUserKey, user.toJSON());
    }
    async getCurrentUser() {
      const blob = await this.persistence._get(this.fullUserKey);
      return blob ? UserImpl._fromJSON(this.auth, blob) : null;
    }
    removeCurrentUser() {
      return this.persistence._remove(this.fullUserKey);
    }
    savePersistenceForRedirect() {
      return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
    }
    async setPersistence(newPersistence) {
      if (this.persistence === newPersistence) {
        return;
      }
      const currentUser = await this.getCurrentUser();
      await this.removeCurrentUser();
      this.persistence = newPersistence;
      if (currentUser) {
        return this.setCurrentUser(currentUser);
      }
    }
    delete() {
      this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
    }
    static async create(auth, persistenceHierarchy, userKey = "authUser") {
      if (!persistenceHierarchy.length) {
        return new _PersistenceUserManager(_getInstance(inMemoryPersistence), auth, userKey);
      }
      const availablePersistences = (await Promise.all(persistenceHierarchy.map(async (persistence) => {
        if (await persistence._isAvailable()) {
          return persistence;
        }
        return void 0;
      }))).filter((persistence) => persistence);
      let selectedPersistence = availablePersistences[0] || _getInstance(inMemoryPersistence);
      const key = _persistenceKeyName(userKey, auth.config.apiKey, auth.name);
      let userToMigrate = null;
      for (const persistence of persistenceHierarchy) {
        try {
          const blob = await persistence._get(key);
          if (blob) {
            const user = UserImpl._fromJSON(auth, blob);
            if (persistence !== selectedPersistence) {
              userToMigrate = user;
            }
            selectedPersistence = persistence;
            break;
          }
        } catch (_a) {
        }
      }
      const migrationHierarchy = availablePersistences.filter((p) => p._shouldAllowMigration);
      if (!selectedPersistence._shouldAllowMigration || !migrationHierarchy.length) {
        return new _PersistenceUserManager(selectedPersistence, auth, userKey);
      }
      selectedPersistence = migrationHierarchy[0];
      if (userToMigrate) {
        await selectedPersistence._set(key, userToMigrate.toJSON());
      }
      await Promise.all(persistenceHierarchy.map(async (persistence) => {
        if (persistence !== selectedPersistence) {
          try {
            await persistence._remove(key);
          } catch (_a) {
          }
        }
      }));
      return new _PersistenceUserManager(selectedPersistence, auth, userKey);
    }
  };
  function _getBrowserName(userAgent) {
    const ua = userAgent.toLowerCase();
    if (ua.includes("opera/") || ua.includes("opr/") || ua.includes("opios/")) {
      return "Opera";
    } else if (_isIEMobile(ua)) {
      return "IEMobile";
    } else if (ua.includes("msie") || ua.includes("trident/")) {
      return "IE";
    } else if (ua.includes("edge/")) {
      return "Edge";
    } else if (_isFirefox(ua)) {
      return "Firefox";
    } else if (ua.includes("silk/")) {
      return "Silk";
    } else if (_isBlackBerry(ua)) {
      return "Blackberry";
    } else if (_isWebOS(ua)) {
      return "Webos";
    } else if (_isSafari(ua)) {
      return "Safari";
    } else if ((ua.includes("chrome/") || _isChromeIOS(ua)) && !ua.includes("edge/")) {
      return "Chrome";
    } else if (_isAndroid(ua)) {
      return "Android";
    } else {
      const re = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/;
      const matches = userAgent.match(re);
      if ((matches === null || matches === void 0 ? void 0 : matches.length) === 2) {
        return matches[1];
      }
    }
    return "Other";
  }
  function _isFirefox(ua = getUA()) {
    return /firefox\//i.test(ua);
  }
  function _isSafari(userAgent = getUA()) {
    const ua = userAgent.toLowerCase();
    return ua.includes("safari/") && !ua.includes("chrome/") && !ua.includes("crios/") && !ua.includes("android");
  }
  function _isChromeIOS(ua = getUA()) {
    return /crios\//i.test(ua);
  }
  function _isIEMobile(ua = getUA()) {
    return /iemobile/i.test(ua);
  }
  function _isAndroid(ua = getUA()) {
    return /android/i.test(ua);
  }
  function _isBlackBerry(ua = getUA()) {
    return /blackberry/i.test(ua);
  }
  function _isWebOS(ua = getUA()) {
    return /webos/i.test(ua);
  }
  function _isIOS(ua = getUA()) {
    return /iphone|ipad|ipod/i.test(ua) || /macintosh/i.test(ua) && /mobile/i.test(ua);
  }
  function _isIOSStandalone(ua = getUA()) {
    var _a;
    return _isIOS(ua) && !!((_a = window.navigator) === null || _a === void 0 ? void 0 : _a.standalone);
  }
  function _isIE10() {
    return isIE() && document.documentMode === 10;
  }
  function _isMobileBrowser(ua = getUA()) {
    return _isIOS(ua) || _isAndroid(ua) || _isWebOS(ua) || _isBlackBerry(ua) || /windows phone/i.test(ua) || _isIEMobile(ua);
  }
  function _getClientVersion(clientPlatform, frameworks = []) {
    let reportedPlatform;
    switch (clientPlatform) {
      case "Browser":
        reportedPlatform = _getBrowserName(getUA());
        break;
      case "Worker":
        reportedPlatform = `${_getBrowserName(getUA())}-${clientPlatform}`;
        break;
      default:
        reportedPlatform = clientPlatform;
    }
    const reportedFrameworks = frameworks.length ? frameworks.join(",") : "FirebaseCore-web";
    return `${reportedPlatform}/${"JsCore"}/${SDK_VERSION}/${reportedFrameworks}`;
  }
  var AuthMiddlewareQueue = class {
    constructor(auth) {
      this.auth = auth;
      this.queue = [];
    }
    pushCallback(callback, onAbort) {
      const wrappedCallback = (user) => new Promise((resolve, reject) => {
        try {
          const result = callback(user);
          resolve(result);
        } catch (e) {
          reject(e);
        }
      });
      wrappedCallback.onAbort = onAbort;
      this.queue.push(wrappedCallback);
      const index = this.queue.length - 1;
      return () => {
        this.queue[index] = () => Promise.resolve();
      };
    }
    async runMiddleware(nextUser) {
      if (this.auth.currentUser === nextUser) {
        return;
      }
      const onAbortStack = [];
      try {
        for (const beforeStateCallback of this.queue) {
          await beforeStateCallback(nextUser);
          if (beforeStateCallback.onAbort) {
            onAbortStack.push(beforeStateCallback.onAbort);
          }
        }
      } catch (e) {
        onAbortStack.reverse();
        for (const onAbort of onAbortStack) {
          try {
            onAbort();
          } catch (_) {
          }
        }
        throw this.auth._errorFactory.create("login-blocked", {
          originalMessage: e === null || e === void 0 ? void 0 : e.message
        });
      }
    }
  };
  async function _getPasswordPolicy(auth, request = {}) {
    return _performApiRequest(auth, "GET", "/v2/passwordPolicy", _addTidIfNecessary(auth, request));
  }
  var MINIMUM_MIN_PASSWORD_LENGTH = 6;
  var PasswordPolicyImpl = class {
    constructor(response) {
      var _a, _b, _c, _d;
      const responseOptions = response.customStrengthOptions;
      this.customStrengthOptions = {};
      this.customStrengthOptions.minPasswordLength = (_a = responseOptions.minPasswordLength) !== null && _a !== void 0 ? _a : MINIMUM_MIN_PASSWORD_LENGTH;
      if (responseOptions.maxPasswordLength) {
        this.customStrengthOptions.maxPasswordLength = responseOptions.maxPasswordLength;
      }
      if (responseOptions.containsLowercaseCharacter !== void 0) {
        this.customStrengthOptions.containsLowercaseLetter = responseOptions.containsLowercaseCharacter;
      }
      if (responseOptions.containsUppercaseCharacter !== void 0) {
        this.customStrengthOptions.containsUppercaseLetter = responseOptions.containsUppercaseCharacter;
      }
      if (responseOptions.containsNumericCharacter !== void 0) {
        this.customStrengthOptions.containsNumericCharacter = responseOptions.containsNumericCharacter;
      }
      if (responseOptions.containsNonAlphanumericCharacter !== void 0) {
        this.customStrengthOptions.containsNonAlphanumericCharacter = responseOptions.containsNonAlphanumericCharacter;
      }
      this.enforcementState = response.enforcementState;
      if (this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED") {
        this.enforcementState = "OFF";
      }
      this.allowedNonAlphanumericCharacters = (_c = (_b = response.allowedNonAlphanumericCharacters) === null || _b === void 0 ? void 0 : _b.join("")) !== null && _c !== void 0 ? _c : "";
      this.forceUpgradeOnSignin = (_d = response.forceUpgradeOnSignin) !== null && _d !== void 0 ? _d : false;
      this.schemaVersion = response.schemaVersion;
    }
    validatePassword(password) {
      var _a, _b, _c, _d, _e, _f;
      const status = {
        isValid: true,
        passwordPolicy: this
      };
      this.validatePasswordLengthOptions(password, status);
      this.validatePasswordCharacterOptions(password, status);
      status.isValid && (status.isValid = (_a = status.meetsMinPasswordLength) !== null && _a !== void 0 ? _a : true);
      status.isValid && (status.isValid = (_b = status.meetsMaxPasswordLength) !== null && _b !== void 0 ? _b : true);
      status.isValid && (status.isValid = (_c = status.containsLowercaseLetter) !== null && _c !== void 0 ? _c : true);
      status.isValid && (status.isValid = (_d = status.containsUppercaseLetter) !== null && _d !== void 0 ? _d : true);
      status.isValid && (status.isValid = (_e = status.containsNumericCharacter) !== null && _e !== void 0 ? _e : true);
      status.isValid && (status.isValid = (_f = status.containsNonAlphanumericCharacter) !== null && _f !== void 0 ? _f : true);
      return status;
    }
    /**
     * Validates that the password meets the length options for the policy.
     *
     * @param password Password to validate.
     * @param status Validation status.
     */
    validatePasswordLengthOptions(password, status) {
      const minPasswordLength = this.customStrengthOptions.minPasswordLength;
      const maxPasswordLength = this.customStrengthOptions.maxPasswordLength;
      if (minPasswordLength) {
        status.meetsMinPasswordLength = password.length >= minPasswordLength;
      }
      if (maxPasswordLength) {
        status.meetsMaxPasswordLength = password.length <= maxPasswordLength;
      }
    }
    /**
     * Validates that the password meets the character options for the policy.
     *
     * @param password Password to validate.
     * @param status Validation status.
     */
    validatePasswordCharacterOptions(password, status) {
      this.updatePasswordCharacterOptionsStatuses(
        status,
        /* containsLowercaseCharacter= */
        false,
        /* containsUppercaseCharacter= */
        false,
        /* containsNumericCharacter= */
        false,
        /* containsNonAlphanumericCharacter= */
        false
      );
      let passwordChar;
      for (let i = 0; i < password.length; i++) {
        passwordChar = password.charAt(i);
        this.updatePasswordCharacterOptionsStatuses(
          status,
          /* containsLowercaseCharacter= */
          passwordChar >= "a" && passwordChar <= "z",
          /* containsUppercaseCharacter= */
          passwordChar >= "A" && passwordChar <= "Z",
          /* containsNumericCharacter= */
          passwordChar >= "0" && passwordChar <= "9",
          /* containsNonAlphanumericCharacter= */
          this.allowedNonAlphanumericCharacters.includes(passwordChar)
        );
      }
    }
    /**
     * Updates the running validation status with the statuses for the character options.
     * Expected to be called each time a character is processed to update each option status
     * based on the current character.
     *
     * @param status Validation status.
     * @param containsLowercaseCharacter Whether the character is a lowercase letter.
     * @param containsUppercaseCharacter Whether the character is an uppercase letter.
     * @param containsNumericCharacter Whether the character is a numeric character.
     * @param containsNonAlphanumericCharacter Whether the character is a non-alphanumeric character.
     */
    updatePasswordCharacterOptionsStatuses(status, containsLowercaseCharacter, containsUppercaseCharacter, containsNumericCharacter, containsNonAlphanumericCharacter) {
      if (this.customStrengthOptions.containsLowercaseLetter) {
        status.containsLowercaseLetter || (status.containsLowercaseLetter = containsLowercaseCharacter);
      }
      if (this.customStrengthOptions.containsUppercaseLetter) {
        status.containsUppercaseLetter || (status.containsUppercaseLetter = containsUppercaseCharacter);
      }
      if (this.customStrengthOptions.containsNumericCharacter) {
        status.containsNumericCharacter || (status.containsNumericCharacter = containsNumericCharacter);
      }
      if (this.customStrengthOptions.containsNonAlphanumericCharacter) {
        status.containsNonAlphanumericCharacter || (status.containsNonAlphanumericCharacter = containsNonAlphanumericCharacter);
      }
    }
  };
  var AuthImpl = class {
    constructor(app, heartbeatServiceProvider, appCheckServiceProvider, config) {
      this.app = app;
      this.heartbeatServiceProvider = heartbeatServiceProvider;
      this.appCheckServiceProvider = appCheckServiceProvider;
      this.config = config;
      this.currentUser = null;
      this.emulatorConfig = null;
      this.operations = Promise.resolve();
      this.authStateSubscription = new Subscription(this);
      this.idTokenSubscription = new Subscription(this);
      this.beforeStateQueue = new AuthMiddlewareQueue(this);
      this.redirectUser = null;
      this.isProactiveRefreshEnabled = false;
      this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1;
      this._canInitEmulator = true;
      this._isInitialized = false;
      this._deleted = false;
      this._initializationPromise = null;
      this._popupRedirectResolver = null;
      this._errorFactory = _DEFAULT_AUTH_ERROR_FACTORY;
      this._agentRecaptchaConfig = null;
      this._tenantRecaptchaConfigs = {};
      this._projectPasswordPolicy = null;
      this._tenantPasswordPolicies = {};
      this.lastNotifiedUid = void 0;
      this.languageCode = null;
      this.tenantId = null;
      this.settings = { appVerificationDisabledForTesting: false };
      this.frameworks = [];
      this.name = app.name;
      this.clientVersion = config.sdkClientVersion;
    }
    _initializeWithPersistence(persistenceHierarchy, popupRedirectResolver) {
      if (popupRedirectResolver) {
        this._popupRedirectResolver = _getInstance(popupRedirectResolver);
      }
      this._initializationPromise = this.queue(async () => {
        var _a, _b;
        if (this._deleted) {
          return;
        }
        this.persistenceManager = await PersistenceUserManager.create(this, persistenceHierarchy);
        if (this._deleted) {
          return;
        }
        if ((_a = this._popupRedirectResolver) === null || _a === void 0 ? void 0 : _a._shouldInitProactively) {
          try {
            await this._popupRedirectResolver._initialize(this);
          } catch (e) {
          }
        }
        await this.initializeCurrentUser(popupRedirectResolver);
        this.lastNotifiedUid = ((_b = this.currentUser) === null || _b === void 0 ? void 0 : _b.uid) || null;
        if (this._deleted) {
          return;
        }
        this._isInitialized = true;
      });
      return this._initializationPromise;
    }
    /**
     * If the persistence is changed in another window, the user manager will let us know
     */
    async _onStorageEvent() {
      if (this._deleted) {
        return;
      }
      const user = await this.assertedPersistence.getCurrentUser();
      if (!this.currentUser && !user) {
        return;
      }
      if (this.currentUser && user && this.currentUser.uid === user.uid) {
        this._currentUser._assign(user);
        await this.currentUser.getIdToken();
        return;
      }
      await this._updateCurrentUser(
        user,
        /* skipBeforeStateCallbacks */
        true
      );
    }
    async initializeCurrentUserFromIdToken(idToken) {
      try {
        const response = await getAccountInfo(this, { idToken });
        const user = await UserImpl._fromGetAccountInfoResponse(this, response, idToken);
        await this.directlySetCurrentUser(user);
      } catch (err) {
        console.warn("FirebaseServerApp could not login user with provided authIdToken: ", err);
        await this.directlySetCurrentUser(null);
      }
    }
    async initializeCurrentUser(popupRedirectResolver) {
      var _a;
      if (_isFirebaseServerApp(this.app)) {
        const idToken = this.app.settings.authIdToken;
        if (idToken) {
          return new Promise((resolve) => {
            setTimeout(() => this.initializeCurrentUserFromIdToken(idToken).then(resolve, resolve));
          });
        } else {
          return this.directlySetCurrentUser(null);
        }
      }
      const previouslyStoredUser = await this.assertedPersistence.getCurrentUser();
      let futureCurrentUser = previouslyStoredUser;
      let needsTocheckMiddleware = false;
      if (popupRedirectResolver && this.config.authDomain) {
        await this.getOrInitRedirectPersistenceManager();
        const redirectUserEventId = (_a = this.redirectUser) === null || _a === void 0 ? void 0 : _a._redirectEventId;
        const storedUserEventId = futureCurrentUser === null || futureCurrentUser === void 0 ? void 0 : futureCurrentUser._redirectEventId;
        const result = await this.tryRedirectSignIn(popupRedirectResolver);
        if ((!redirectUserEventId || redirectUserEventId === storedUserEventId) && (result === null || result === void 0 ? void 0 : result.user)) {
          futureCurrentUser = result.user;
          needsTocheckMiddleware = true;
        }
      }
      if (!futureCurrentUser) {
        return this.directlySetCurrentUser(null);
      }
      if (!futureCurrentUser._redirectEventId) {
        if (needsTocheckMiddleware) {
          try {
            await this.beforeStateQueue.runMiddleware(futureCurrentUser);
          } catch (e) {
            futureCurrentUser = previouslyStoredUser;
            this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e));
          }
        }
        if (futureCurrentUser) {
          return this.reloadAndSetCurrentUserOrClear(futureCurrentUser);
        } else {
          return this.directlySetCurrentUser(null);
        }
      }
      _assert(
        this._popupRedirectResolver,
        this,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      await this.getOrInitRedirectPersistenceManager();
      if (this.redirectUser && this.redirectUser._redirectEventId === futureCurrentUser._redirectEventId) {
        return this.directlySetCurrentUser(futureCurrentUser);
      }
      return this.reloadAndSetCurrentUserOrClear(futureCurrentUser);
    }
    async tryRedirectSignIn(redirectResolver) {
      let result = null;
      try {
        result = await this._popupRedirectResolver._completeRedirectFn(this, redirectResolver, true);
      } catch (e) {
        await this._setRedirectUser(null);
      }
      return result;
    }
    async reloadAndSetCurrentUserOrClear(user) {
      try {
        await _reloadWithoutSaving(user);
      } catch (e) {
        if ((e === null || e === void 0 ? void 0 : e.code) !== `auth/${"network-request-failed"}`) {
          return this.directlySetCurrentUser(null);
        }
      }
      return this.directlySetCurrentUser(user);
    }
    useDeviceLanguage() {
      this.languageCode = _getUserLanguage();
    }
    async _delete() {
      this._deleted = true;
    }
    async updateCurrentUser(userExtern) {
      if (_isFirebaseServerApp(this.app)) {
        return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
      }
      const user = userExtern ? getModularInstance(userExtern) : null;
      if (user) {
        _assert(
          user.auth.config.apiKey === this.config.apiKey,
          this,
          "invalid-user-token"
          /* AuthErrorCode.INVALID_AUTH */
        );
      }
      return this._updateCurrentUser(user && user._clone(this));
    }
    async _updateCurrentUser(user, skipBeforeStateCallbacks = false) {
      if (this._deleted) {
        return;
      }
      if (user) {
        _assert(
          this.tenantId === user.tenantId,
          this,
          "tenant-id-mismatch"
          /* AuthErrorCode.TENANT_ID_MISMATCH */
        );
      }
      if (!skipBeforeStateCallbacks) {
        await this.beforeStateQueue.runMiddleware(user);
      }
      return this.queue(async () => {
        await this.directlySetCurrentUser(user);
        this.notifyAuthListeners();
      });
    }
    async signOut() {
      if (_isFirebaseServerApp(this.app)) {
        return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
      }
      await this.beforeStateQueue.runMiddleware(null);
      if (this.redirectPersistenceManager || this._popupRedirectResolver) {
        await this._setRedirectUser(null);
      }
      return this._updateCurrentUser(
        null,
        /* skipBeforeStateCallbacks */
        true
      );
    }
    setPersistence(persistence) {
      if (_isFirebaseServerApp(this.app)) {
        return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
      }
      return this.queue(async () => {
        await this.assertedPersistence.setPersistence(_getInstance(persistence));
      });
    }
    _getRecaptchaConfig() {
      if (this.tenantId == null) {
        return this._agentRecaptchaConfig;
      } else {
        return this._tenantRecaptchaConfigs[this.tenantId];
      }
    }
    async validatePassword(password) {
      if (!this._getPasswordPolicyInternal()) {
        await this._updatePasswordPolicy();
      }
      const passwordPolicy = this._getPasswordPolicyInternal();
      if (passwordPolicy.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION) {
        return Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {}));
      }
      return passwordPolicy.validatePassword(password);
    }
    _getPasswordPolicyInternal() {
      if (this.tenantId === null) {
        return this._projectPasswordPolicy;
      } else {
        return this._tenantPasswordPolicies[this.tenantId];
      }
    }
    async _updatePasswordPolicy() {
      const response = await _getPasswordPolicy(this);
      const passwordPolicy = new PasswordPolicyImpl(response);
      if (this.tenantId === null) {
        this._projectPasswordPolicy = passwordPolicy;
      } else {
        this._tenantPasswordPolicies[this.tenantId] = passwordPolicy;
      }
    }
    _getPersistence() {
      return this.assertedPersistence.persistence.type;
    }
    _updateErrorMap(errorMap) {
      this._errorFactory = new ErrorFactory("auth", "Firebase", errorMap());
    }
    onAuthStateChanged(nextOrObserver, error2, completed) {
      return this.registerStateListener(this.authStateSubscription, nextOrObserver, error2, completed);
    }
    beforeAuthStateChanged(callback, onAbort) {
      return this.beforeStateQueue.pushCallback(callback, onAbort);
    }
    onIdTokenChanged(nextOrObserver, error2, completed) {
      return this.registerStateListener(this.idTokenSubscription, nextOrObserver, error2, completed);
    }
    authStateReady() {
      return new Promise((resolve, reject) => {
        if (this.currentUser) {
          resolve();
        } else {
          const unsubscribe = this.onAuthStateChanged(() => {
            unsubscribe();
            resolve();
          }, reject);
        }
      });
    }
    /**
     * Revokes the given access token. Currently only supports Apple OAuth access tokens.
     */
    async revokeAccessToken(token) {
      if (this.currentUser) {
        const idToken = await this.currentUser.getIdToken();
        const request = {
          providerId: "apple.com",
          tokenType: "ACCESS_TOKEN",
          token,
          idToken
        };
        if (this.tenantId != null) {
          request.tenantId = this.tenantId;
        }
        await revokeToken(this, request);
      }
    }
    toJSON() {
      var _a;
      return {
        apiKey: this.config.apiKey,
        authDomain: this.config.authDomain,
        appName: this.name,
        currentUser: (_a = this._currentUser) === null || _a === void 0 ? void 0 : _a.toJSON()
      };
    }
    async _setRedirectUser(user, popupRedirectResolver) {
      const redirectManager = await this.getOrInitRedirectPersistenceManager(popupRedirectResolver);
      return user === null ? redirectManager.removeCurrentUser() : redirectManager.setCurrentUser(user);
    }
    async getOrInitRedirectPersistenceManager(popupRedirectResolver) {
      if (!this.redirectPersistenceManager) {
        const resolver = popupRedirectResolver && _getInstance(popupRedirectResolver) || this._popupRedirectResolver;
        _assert(
          resolver,
          this,
          "argument-error"
          /* AuthErrorCode.ARGUMENT_ERROR */
        );
        this.redirectPersistenceManager = await PersistenceUserManager.create(
          this,
          [_getInstance(resolver._redirectPersistence)],
          "redirectUser"
          /* KeyName.REDIRECT_USER */
        );
        this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
      }
      return this.redirectPersistenceManager;
    }
    async _redirectUserForId(id) {
      var _a, _b;
      if (this._isInitialized) {
        await this.queue(async () => {
        });
      }
      if (((_a = this._currentUser) === null || _a === void 0 ? void 0 : _a._redirectEventId) === id) {
        return this._currentUser;
      }
      if (((_b = this.redirectUser) === null || _b === void 0 ? void 0 : _b._redirectEventId) === id) {
        return this.redirectUser;
      }
      return null;
    }
    async _persistUserIfCurrent(user) {
      if (user === this.currentUser) {
        return this.queue(async () => this.directlySetCurrentUser(user));
      }
    }
    /** Notifies listeners only if the user is current */
    _notifyListenersIfCurrent(user) {
      if (user === this.currentUser) {
        this.notifyAuthListeners();
      }
    }
    _key() {
      return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
    }
    _startProactiveRefresh() {
      this.isProactiveRefreshEnabled = true;
      if (this.currentUser) {
        this._currentUser._startProactiveRefresh();
      }
    }
    _stopProactiveRefresh() {
      this.isProactiveRefreshEnabled = false;
      if (this.currentUser) {
        this._currentUser._stopProactiveRefresh();
      }
    }
    /** Returns the current user cast as the internal type */
    get _currentUser() {
      return this.currentUser;
    }
    notifyAuthListeners() {
      var _a, _b;
      if (!this._isInitialized) {
        return;
      }
      this.idTokenSubscription.next(this.currentUser);
      const currentUid = (_b = (_a = this.currentUser) === null || _a === void 0 ? void 0 : _a.uid) !== null && _b !== void 0 ? _b : null;
      if (this.lastNotifiedUid !== currentUid) {
        this.lastNotifiedUid = currentUid;
        this.authStateSubscription.next(this.currentUser);
      }
    }
    registerStateListener(subscription, nextOrObserver, error2, completed) {
      if (this._deleted) {
        return () => {
        };
      }
      const cb = typeof nextOrObserver === "function" ? nextOrObserver : nextOrObserver.next.bind(nextOrObserver);
      let isUnsubscribed = false;
      const promise = this._isInitialized ? Promise.resolve() : this._initializationPromise;
      _assert(
        promise,
        this,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      promise.then(() => {
        if (isUnsubscribed) {
          return;
        }
        cb(this.currentUser);
      });
      if (typeof nextOrObserver === "function") {
        const unsubscribe = subscription.addObserver(nextOrObserver, error2, completed);
        return () => {
          isUnsubscribed = true;
          unsubscribe();
        };
      } else {
        const unsubscribe = subscription.addObserver(nextOrObserver);
        return () => {
          isUnsubscribed = true;
          unsubscribe();
        };
      }
    }
    /**
     * Unprotected (from race conditions) method to set the current user. This
     * should only be called from within a queued callback. This is necessary
     * because the queue shouldn't rely on another queued callback.
     */
    async directlySetCurrentUser(user) {
      if (this.currentUser && this.currentUser !== user) {
        this._currentUser._stopProactiveRefresh();
      }
      if (user && this.isProactiveRefreshEnabled) {
        user._startProactiveRefresh();
      }
      this.currentUser = user;
      if (user) {
        await this.assertedPersistence.setCurrentUser(user);
      } else {
        await this.assertedPersistence.removeCurrentUser();
      }
    }
    queue(action) {
      this.operations = this.operations.then(action, action);
      return this.operations;
    }
    get assertedPersistence() {
      _assert(
        this.persistenceManager,
        this,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      return this.persistenceManager;
    }
    _logFramework(framework) {
      if (!framework || this.frameworks.includes(framework)) {
        return;
      }
      this.frameworks.push(framework);
      this.frameworks.sort();
      this.clientVersion = _getClientVersion(this.config.clientPlatform, this._getFrameworks());
    }
    _getFrameworks() {
      return this.frameworks;
    }
    async _getAdditionalHeaders() {
      var _a;
      const headers = {
        [
          "X-Client-Version"
          /* HttpHeader.X_CLIENT_VERSION */
        ]: this.clientVersion
      };
      if (this.app.options.appId) {
        headers[
          "X-Firebase-gmpid"
          /* HttpHeader.X_FIREBASE_GMPID */
        ] = this.app.options.appId;
      }
      const heartbeatsHeader = await ((_a = this.heartbeatServiceProvider.getImmediate({
        optional: true
      })) === null || _a === void 0 ? void 0 : _a.getHeartbeatsHeader());
      if (heartbeatsHeader) {
        headers[
          "X-Firebase-Client"
          /* HttpHeader.X_FIREBASE_CLIENT */
        ] = heartbeatsHeader;
      }
      const appCheckToken = await this._getAppCheckToken();
      if (appCheckToken) {
        headers[
          "X-Firebase-AppCheck"
          /* HttpHeader.X_FIREBASE_APP_CHECK */
        ] = appCheckToken;
      }
      return headers;
    }
    async _getAppCheckToken() {
      var _a;
      const appCheckTokenResult = await ((_a = this.appCheckServiceProvider.getImmediate({ optional: true })) === null || _a === void 0 ? void 0 : _a.getToken());
      if (appCheckTokenResult === null || appCheckTokenResult === void 0 ? void 0 : appCheckTokenResult.error) {
        _logWarn(`Error while retrieving App Check token: ${appCheckTokenResult.error}`);
      }
      return appCheckTokenResult === null || appCheckTokenResult === void 0 ? void 0 : appCheckTokenResult.token;
    }
  };
  function _castAuth(auth) {
    return getModularInstance(auth);
  }
  var Subscription = class {
    constructor(auth) {
      this.auth = auth;
      this.observer = null;
      this.addObserver = createSubscribe((observer) => this.observer = observer);
    }
    get next() {
      _assert(
        this.observer,
        this.auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      return this.observer.next.bind(this.observer);
    }
  };
  var externalJSProvider = {
    async loadJS() {
      throw new Error("Unable to load external scripts");
    },
    recaptchaV2Script: "",
    recaptchaEnterpriseScript: "",
    gapiScript: ""
  };
  function _setExternalJSProvider(p) {
    externalJSProvider = p;
  }
  function _loadJS(url) {
    return externalJSProvider.loadJS(url);
  }
  function _recaptchaEnterpriseScriptUrl() {
    return externalJSProvider.recaptchaEnterpriseScript;
  }
  function _gapiScriptUrl() {
    return externalJSProvider.gapiScript;
  }
  function _generateCallbackName(prefix) {
    return `__${prefix}${Math.floor(Math.random() * 1e6)}`;
  }
  var RECAPTCHA_ENTERPRISE_VERIFIER_TYPE = "recaptcha-enterprise";
  var FAKE_TOKEN = "NO_RECAPTCHA";
  var RecaptchaEnterpriseVerifier = class {
    /**
     *
     * @param authExtern - The corresponding Firebase {@link Auth} instance.
     *
     */
    constructor(authExtern) {
      this.type = RECAPTCHA_ENTERPRISE_VERIFIER_TYPE;
      this.auth = _castAuth(authExtern);
    }
    /**
     * Executes the verification process.
     *
     * @returns A Promise for a token that can be used to assert the validity of a request.
     */
    async verify(action = "verify", forceRefresh = false) {
      async function retrieveSiteKey(auth) {
        if (!forceRefresh) {
          if (auth.tenantId == null && auth._agentRecaptchaConfig != null) {
            return auth._agentRecaptchaConfig.siteKey;
          }
          if (auth.tenantId != null && auth._tenantRecaptchaConfigs[auth.tenantId] !== void 0) {
            return auth._tenantRecaptchaConfigs[auth.tenantId].siteKey;
          }
        }
        return new Promise(async (resolve, reject) => {
          getRecaptchaConfig(auth, {
            clientType: "CLIENT_TYPE_WEB",
            version: "RECAPTCHA_ENTERPRISE"
            /* RecaptchaVersion.ENTERPRISE */
          }).then((response) => {
            if (response.recaptchaKey === void 0) {
              reject(new Error("recaptcha Enterprise site key undefined"));
            } else {
              const config = new RecaptchaConfig(response);
              if (auth.tenantId == null) {
                auth._agentRecaptchaConfig = config;
              } else {
                auth._tenantRecaptchaConfigs[auth.tenantId] = config;
              }
              return resolve(config.siteKey);
            }
          }).catch((error2) => {
            reject(error2);
          });
        });
      }
      function retrieveRecaptchaToken(siteKey, resolve, reject) {
        const grecaptcha = window.grecaptcha;
        if (isEnterprise(grecaptcha)) {
          grecaptcha.enterprise.ready(() => {
            grecaptcha.enterprise.execute(siteKey, { action }).then((token) => {
              resolve(token);
            }).catch(() => {
              resolve(FAKE_TOKEN);
            });
          });
        } else {
          reject(Error("No reCAPTCHA enterprise script loaded."));
        }
      }
      return new Promise((resolve, reject) => {
        retrieveSiteKey(this.auth).then((siteKey) => {
          if (!forceRefresh && isEnterprise(window.grecaptcha)) {
            retrieveRecaptchaToken(siteKey, resolve, reject);
          } else {
            if (typeof window === "undefined") {
              reject(new Error("RecaptchaVerifier is only supported in browser"));
              return;
            }
            let url = _recaptchaEnterpriseScriptUrl();
            if (url.length !== 0) {
              url += siteKey;
            }
            _loadJS(url).then(() => {
              retrieveRecaptchaToken(siteKey, resolve, reject);
            }).catch((error2) => {
              reject(error2);
            });
          }
        }).catch((error2) => {
          reject(error2);
        });
      });
    }
  };
  async function injectRecaptchaFields(auth, request, action, captchaResp = false) {
    const verifier = new RecaptchaEnterpriseVerifier(auth);
    let captchaResponse;
    try {
      captchaResponse = await verifier.verify(action);
    } catch (error2) {
      captchaResponse = await verifier.verify(action, true);
    }
    const newRequest = Object.assign({}, request);
    if (!captchaResp) {
      Object.assign(newRequest, { captchaResponse });
    } else {
      Object.assign(newRequest, { "captchaResp": captchaResponse });
    }
    Object.assign(newRequest, {
      "clientType": "CLIENT_TYPE_WEB"
      /* RecaptchaClientType.WEB */
    });
    Object.assign(newRequest, {
      "recaptchaVersion": "RECAPTCHA_ENTERPRISE"
      /* RecaptchaVersion.ENTERPRISE */
    });
    return newRequest;
  }
  async function handleRecaptchaFlow(authInstance, request, actionName, actionMethod) {
    var _a;
    if ((_a = authInstance._getRecaptchaConfig()) === null || _a === void 0 ? void 0 : _a.isProviderEnabled(
      "EMAIL_PASSWORD_PROVIDER"
      /* RecaptchaProvider.EMAIL_PASSWORD_PROVIDER */
    )) {
      const requestWithRecaptcha = await injectRecaptchaFields(
        authInstance,
        request,
        actionName,
        actionName === "getOobCode"
        /* RecaptchaActionName.GET_OOB_CODE */
      );
      return actionMethod(authInstance, requestWithRecaptcha);
    } else {
      return actionMethod(authInstance, request).catch(async (error2) => {
        if (error2.code === `auth/${"missing-recaptcha-token"}`) {
          console.log(`${actionName} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
          const requestWithRecaptcha = await injectRecaptchaFields(
            authInstance,
            request,
            actionName,
            actionName === "getOobCode"
            /* RecaptchaActionName.GET_OOB_CODE */
          );
          return actionMethod(authInstance, requestWithRecaptcha);
        } else {
          return Promise.reject(error2);
        }
      });
    }
  }
  function initializeAuth(app, deps) {
    const provider = _getProvider(app, "auth");
    if (provider.isInitialized()) {
      const auth2 = provider.getImmediate();
      const initialOptions = provider.getOptions();
      if (deepEqual(initialOptions, deps !== null && deps !== void 0 ? deps : {})) {
        return auth2;
      } else {
        _fail(
          auth2,
          "already-initialized"
          /* AuthErrorCode.ALREADY_INITIALIZED */
        );
      }
    }
    const auth = provider.initialize({ options: deps });
    return auth;
  }
  function _initializeAuthInstance(auth, deps) {
    const persistence = (deps === null || deps === void 0 ? void 0 : deps.persistence) || [];
    const hierarchy = (Array.isArray(persistence) ? persistence : [persistence]).map(_getInstance);
    if (deps === null || deps === void 0 ? void 0 : deps.errorMap) {
      auth._updateErrorMap(deps.errorMap);
    }
    auth._initializeWithPersistence(hierarchy, deps === null || deps === void 0 ? void 0 : deps.popupRedirectResolver);
  }
  function connectAuthEmulator(auth, url, options) {
    const authInternal = _castAuth(auth);
    _assert(
      authInternal._canInitEmulator,
      authInternal,
      "emulator-config-failed"
      /* AuthErrorCode.EMULATOR_CONFIG_FAILED */
    );
    _assert(
      /^https?:\/\//.test(url),
      authInternal,
      "invalid-emulator-scheme"
      /* AuthErrorCode.INVALID_EMULATOR_SCHEME */
    );
    const disableWarnings = !!(options === null || options === void 0 ? void 0 : options.disableWarnings);
    const protocol = extractProtocol(url);
    const { host, port } = extractHostAndPort(url);
    const portStr = port === null ? "" : `:${port}`;
    authInternal.config.emulator = { url: `${protocol}//${host}${portStr}/` };
    authInternal.settings.appVerificationDisabledForTesting = true;
    authInternal.emulatorConfig = Object.freeze({
      host,
      port,
      protocol: protocol.replace(":", ""),
      options: Object.freeze({ disableWarnings })
    });
    if (!disableWarnings) {
      emitEmulatorWarning();
    }
  }
  function extractProtocol(url) {
    const protocolEnd = url.indexOf(":");
    return protocolEnd < 0 ? "" : url.substr(0, protocolEnd + 1);
  }
  function extractHostAndPort(url) {
    const protocol = extractProtocol(url);
    const authority = /(\/\/)?([^?#/]+)/.exec(url.substr(protocol.length));
    if (!authority) {
      return { host: "", port: null };
    }
    const hostAndPort = authority[2].split("@").pop() || "";
    const bracketedIPv6 = /^(\[[^\]]+\])(:|$)/.exec(hostAndPort);
    if (bracketedIPv6) {
      const host = bracketedIPv6[1];
      return { host, port: parsePort(hostAndPort.substr(host.length + 1)) };
    } else {
      const [host, port] = hostAndPort.split(":");
      return { host, port: parsePort(port) };
    }
  }
  function parsePort(portStr) {
    if (!portStr) {
      return null;
    }
    const port = Number(portStr);
    if (isNaN(port)) {
      return null;
    }
    return port;
  }
  function emitEmulatorWarning() {
    function attachBanner() {
      const el = document.createElement("p");
      const sty = el.style;
      el.innerText = "Running in emulator mode. Do not use with production credentials.";
      sty.position = "fixed";
      sty.width = "100%";
      sty.backgroundColor = "#ffffff";
      sty.border = ".1em solid #000000";
      sty.color = "#b50000";
      sty.bottom = "0px";
      sty.left = "0px";
      sty.margin = "0px";
      sty.zIndex = "10000";
      sty.textAlign = "center";
      el.classList.add("firebase-emulator-warning");
      document.body.appendChild(el);
    }
    if (typeof console !== "undefined" && typeof console.info === "function") {
      console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
    }
    if (typeof window !== "undefined" && typeof document !== "undefined") {
      if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", attachBanner);
      } else {
        attachBanner();
      }
    }
  }
  var AuthCredential = class {
    /** @internal */
    constructor(providerId, signInMethod) {
      this.providerId = providerId;
      this.signInMethod = signInMethod;
    }
    /**
     * Returns a JSON-serializable representation of this object.
     *
     * @returns a JSON-serializable representation of this object.
     */
    toJSON() {
      return debugFail("not implemented");
    }
    /** @internal */
    _getIdTokenResponse(_auth) {
      return debugFail("not implemented");
    }
    /** @internal */
    _linkToIdToken(_auth, _idToken) {
      return debugFail("not implemented");
    }
    /** @internal */
    _getReauthenticationResolver(_auth) {
      return debugFail("not implemented");
    }
  };
  async function linkEmailPassword(auth, request) {
    return _performApiRequest(auth, "POST", "/v1/accounts:signUp", request);
  }
  async function signInWithPassword(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPassword", _addTidIfNecessary(auth, request));
  }
  async function signInWithEmailLink$1(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(auth, request));
  }
  async function signInWithEmailLinkForLinking(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(auth, request));
  }
  var EmailAuthCredential = class _EmailAuthCredential extends AuthCredential {
    /** @internal */
    constructor(_email, _password, signInMethod, _tenantId = null) {
      super("password", signInMethod);
      this._email = _email;
      this._password = _password;
      this._tenantId = _tenantId;
    }
    /** @internal */
    static _fromEmailAndPassword(email, password) {
      return new _EmailAuthCredential(
        email,
        password,
        "password"
        /* SignInMethod.EMAIL_PASSWORD */
      );
    }
    /** @internal */
    static _fromEmailAndCode(email, oobCode, tenantId = null) {
      return new _EmailAuthCredential(email, oobCode, "emailLink", tenantId);
    }
    /** {@inheritdoc AuthCredential.toJSON} */
    toJSON() {
      return {
        email: this._email,
        password: this._password,
        signInMethod: this.signInMethod,
        tenantId: this._tenantId
      };
    }
    /**
     * Static method to deserialize a JSON representation of an object into an {@link  AuthCredential}.
     *
     * @param json - Either `object` or the stringified representation of the object. When string is
     * provided, `JSON.parse` would be called first.
     *
     * @returns If the JSON input does not represent an {@link AuthCredential}, null is returned.
     */
    static fromJSON(json) {
      const obj = typeof json === "string" ? JSON.parse(json) : json;
      if ((obj === null || obj === void 0 ? void 0 : obj.email) && (obj === null || obj === void 0 ? void 0 : obj.password)) {
        if (obj.signInMethod === "password") {
          return this._fromEmailAndPassword(obj.email, obj.password);
        } else if (obj.signInMethod === "emailLink") {
          return this._fromEmailAndCode(obj.email, obj.password, obj.tenantId);
        }
      }
      return null;
    }
    /** @internal */
    async _getIdTokenResponse(auth) {
      switch (this.signInMethod) {
        case "password":
          const request = {
            returnSecureToken: true,
            email: this._email,
            password: this._password,
            clientType: "CLIENT_TYPE_WEB"
            /* RecaptchaClientType.WEB */
          };
          return handleRecaptchaFlow(auth, request, "signInWithPassword", signInWithPassword);
        case "emailLink":
          return signInWithEmailLink$1(auth, {
            email: this._email,
            oobCode: this._password
          });
        default:
          _fail(
            auth,
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
      }
    }
    /** @internal */
    async _linkToIdToken(auth, idToken) {
      switch (this.signInMethod) {
        case "password":
          const request = {
            idToken,
            returnSecureToken: true,
            email: this._email,
            password: this._password,
            clientType: "CLIENT_TYPE_WEB"
            /* RecaptchaClientType.WEB */
          };
          return handleRecaptchaFlow(auth, request, "signUpPassword", linkEmailPassword);
        case "emailLink":
          return signInWithEmailLinkForLinking(auth, {
            idToken,
            email: this._email,
            oobCode: this._password
          });
        default:
          _fail(
            auth,
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
      }
    }
    /** @internal */
    _getReauthenticationResolver(auth) {
      return this._getIdTokenResponse(auth);
    }
  };
  async function signInWithIdp(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithIdp", _addTidIfNecessary(auth, request));
  }
  var IDP_REQUEST_URI$1 = "http://localhost";
  var OAuthCredential = class _OAuthCredential extends AuthCredential {
    constructor() {
      super(...arguments);
      this.pendingToken = null;
    }
    /** @internal */
    static _fromParams(params) {
      const cred = new _OAuthCredential(params.providerId, params.signInMethod);
      if (params.idToken || params.accessToken) {
        if (params.idToken) {
          cred.idToken = params.idToken;
        }
        if (params.accessToken) {
          cred.accessToken = params.accessToken;
        }
        if (params.nonce && !params.pendingToken) {
          cred.nonce = params.nonce;
        }
        if (params.pendingToken) {
          cred.pendingToken = params.pendingToken;
        }
      } else if (params.oauthToken && params.oauthTokenSecret) {
        cred.accessToken = params.oauthToken;
        cred.secret = params.oauthTokenSecret;
      } else {
        _fail(
          "argument-error"
          /* AuthErrorCode.ARGUMENT_ERROR */
        );
      }
      return cred;
    }
    /** {@inheritdoc AuthCredential.toJSON}  */
    toJSON() {
      return {
        idToken: this.idToken,
        accessToken: this.accessToken,
        secret: this.secret,
        nonce: this.nonce,
        pendingToken: this.pendingToken,
        providerId: this.providerId,
        signInMethod: this.signInMethod
      };
    }
    /**
     * Static method to deserialize a JSON representation of an object into an
     * {@link  AuthCredential}.
     *
     * @param json - Input can be either Object or the stringified representation of the object.
     * When string is provided, JSON.parse would be called first.
     *
     * @returns If the JSON input does not represent an {@link  AuthCredential}, null is returned.
     */
    static fromJSON(json) {
      const obj = typeof json === "string" ? JSON.parse(json) : json;
      const { providerId, signInMethod } = obj, rest = __rest(obj, ["providerId", "signInMethod"]);
      if (!providerId || !signInMethod) {
        return null;
      }
      const cred = new _OAuthCredential(providerId, signInMethod);
      cred.idToken = rest.idToken || void 0;
      cred.accessToken = rest.accessToken || void 0;
      cred.secret = rest.secret;
      cred.nonce = rest.nonce;
      cred.pendingToken = rest.pendingToken || null;
      return cred;
    }
    /** @internal */
    _getIdTokenResponse(auth) {
      const request = this.buildRequest();
      return signInWithIdp(auth, request);
    }
    /** @internal */
    _linkToIdToken(auth, idToken) {
      const request = this.buildRequest();
      request.idToken = idToken;
      return signInWithIdp(auth, request);
    }
    /** @internal */
    _getReauthenticationResolver(auth) {
      const request = this.buildRequest();
      request.autoCreate = false;
      return signInWithIdp(auth, request);
    }
    buildRequest() {
      const request = {
        requestUri: IDP_REQUEST_URI$1,
        returnSecureToken: true
      };
      if (this.pendingToken) {
        request.pendingToken = this.pendingToken;
      } else {
        const postBody = {};
        if (this.idToken) {
          postBody["id_token"] = this.idToken;
        }
        if (this.accessToken) {
          postBody["access_token"] = this.accessToken;
        }
        if (this.secret) {
          postBody["oauth_token_secret"] = this.secret;
        }
        postBody["providerId"] = this.providerId;
        if (this.nonce && !this.pendingToken) {
          postBody["nonce"] = this.nonce;
        }
        request.postBody = querystring(postBody);
      }
      return request;
    }
  };
  async function sendPhoneVerificationCode(auth, request) {
    return _performApiRequest(auth, "POST", "/v1/accounts:sendVerificationCode", _addTidIfNecessary(auth, request));
  }
  async function signInWithPhoneNumber$1(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, request));
  }
  async function linkWithPhoneNumber$1(auth, request) {
    const response = await _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, request));
    if (response.temporaryProof) {
      throw _makeTaggedError(auth, "account-exists-with-different-credential", response);
    }
    return response;
  }
  var VERIFY_PHONE_NUMBER_FOR_EXISTING_ERROR_MAP_ = {
    [
      "USER_NOT_FOUND"
      /* ServerError.USER_NOT_FOUND */
    ]: "user-not-found"
    /* AuthErrorCode.USER_DELETED */
  };
  async function verifyPhoneNumberForExisting(auth, request) {
    const apiRequest = Object.assign(Object.assign({}, request), { operation: "REAUTH" });
    return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, apiRequest), VERIFY_PHONE_NUMBER_FOR_EXISTING_ERROR_MAP_);
  }
  var PhoneAuthCredential = class _PhoneAuthCredential extends AuthCredential {
    constructor(params) {
      super(
        "phone",
        "phone"
        /* SignInMethod.PHONE */
      );
      this.params = params;
    }
    /** @internal */
    static _fromVerification(verificationId, verificationCode) {
      return new _PhoneAuthCredential({ verificationId, verificationCode });
    }
    /** @internal */
    static _fromTokenResponse(phoneNumber, temporaryProof) {
      return new _PhoneAuthCredential({ phoneNumber, temporaryProof });
    }
    /** @internal */
    _getIdTokenResponse(auth) {
      return signInWithPhoneNumber$1(auth, this._makeVerificationRequest());
    }
    /** @internal */
    _linkToIdToken(auth, idToken) {
      return linkWithPhoneNumber$1(auth, Object.assign({ idToken }, this._makeVerificationRequest()));
    }
    /** @internal */
    _getReauthenticationResolver(auth) {
      return verifyPhoneNumberForExisting(auth, this._makeVerificationRequest());
    }
    /** @internal */
    _makeVerificationRequest() {
      const { temporaryProof, phoneNumber, verificationId, verificationCode } = this.params;
      if (temporaryProof && phoneNumber) {
        return { temporaryProof, phoneNumber };
      }
      return {
        sessionInfo: verificationId,
        code: verificationCode
      };
    }
    /** {@inheritdoc AuthCredential.toJSON} */
    toJSON() {
      const obj = {
        providerId: this.providerId
      };
      if (this.params.phoneNumber) {
        obj.phoneNumber = this.params.phoneNumber;
      }
      if (this.params.temporaryProof) {
        obj.temporaryProof = this.params.temporaryProof;
      }
      if (this.params.verificationCode) {
        obj.verificationCode = this.params.verificationCode;
      }
      if (this.params.verificationId) {
        obj.verificationId = this.params.verificationId;
      }
      return obj;
    }
    /** Generates a phone credential based on a plain object or a JSON string. */
    static fromJSON(json) {
      if (typeof json === "string") {
        json = JSON.parse(json);
      }
      const { verificationId, verificationCode, phoneNumber, temporaryProof } = json;
      if (!verificationCode && !verificationId && !phoneNumber && !temporaryProof) {
        return null;
      }
      return new _PhoneAuthCredential({
        verificationId,
        verificationCode,
        phoneNumber,
        temporaryProof
      });
    }
  };
  function parseMode(mode) {
    switch (mode) {
      case "recoverEmail":
        return "RECOVER_EMAIL";
      case "resetPassword":
        return "PASSWORD_RESET";
      case "signIn":
        return "EMAIL_SIGNIN";
      case "verifyEmail":
        return "VERIFY_EMAIL";
      case "verifyAndChangeEmail":
        return "VERIFY_AND_CHANGE_EMAIL";
      case "revertSecondFactorAddition":
        return "REVERT_SECOND_FACTOR_ADDITION";
      default:
        return null;
    }
  }
  function parseDeepLink(url) {
    const link = querystringDecode(extractQuerystring(url))["link"];
    const doubleDeepLink = link ? querystringDecode(extractQuerystring(link))["deep_link_id"] : null;
    const iOSDeepLink = querystringDecode(extractQuerystring(url))["deep_link_id"];
    const iOSDoubleDeepLink = iOSDeepLink ? querystringDecode(extractQuerystring(iOSDeepLink))["link"] : null;
    return iOSDoubleDeepLink || iOSDeepLink || doubleDeepLink || link || url;
  }
  var ActionCodeURL = class _ActionCodeURL {
    /**
     * @param actionLink - The link from which to extract the URL.
     * @returns The {@link ActionCodeURL} object, or null if the link is invalid.
     *
     * @internal
     */
    constructor(actionLink) {
      var _a, _b, _c, _d, _e, _f;
      const searchParams = querystringDecode(extractQuerystring(actionLink));
      const apiKey = (_a = searchParams[
        "apiKey"
        /* QueryField.API_KEY */
      ]) !== null && _a !== void 0 ? _a : null;
      const code = (_b = searchParams[
        "oobCode"
        /* QueryField.CODE */
      ]) !== null && _b !== void 0 ? _b : null;
      const operation = parseMode((_c = searchParams[
        "mode"
        /* QueryField.MODE */
      ]) !== null && _c !== void 0 ? _c : null);
      _assert(
        apiKey && code && operation,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      this.apiKey = apiKey;
      this.operation = operation;
      this.code = code;
      this.continueUrl = (_d = searchParams[
        "continueUrl"
        /* QueryField.CONTINUE_URL */
      ]) !== null && _d !== void 0 ? _d : null;
      this.languageCode = (_e = searchParams[
        "languageCode"
        /* QueryField.LANGUAGE_CODE */
      ]) !== null && _e !== void 0 ? _e : null;
      this.tenantId = (_f = searchParams[
        "tenantId"
        /* QueryField.TENANT_ID */
      ]) !== null && _f !== void 0 ? _f : null;
    }
    /**
     * Parses the email action link string and returns an {@link ActionCodeURL} if the link is valid,
     * otherwise returns null.
     *
     * @param link  - The email action link string.
     * @returns The {@link ActionCodeURL} object, or null if the link is invalid.
     *
     * @public
     */
    static parseLink(link) {
      const actionLink = parseDeepLink(link);
      try {
        return new _ActionCodeURL(actionLink);
      } catch (_a) {
        return null;
      }
    }
  };
  var EmailAuthProvider = class _EmailAuthProvider {
    constructor() {
      this.providerId = _EmailAuthProvider.PROVIDER_ID;
    }
    /**
     * Initialize an {@link AuthCredential} using an email and password.
     *
     * @example
     * ```javascript
     * const authCredential = EmailAuthProvider.credential(email, password);
     * const userCredential = await signInWithCredential(auth, authCredential);
     * ```
     *
     * @example
     * ```javascript
     * const userCredential = await signInWithEmailAndPassword(auth, email, password);
     * ```
     *
     * @param email - Email address.
     * @param password - User account password.
     * @returns The auth provider credential.
     */
    static credential(email, password) {
      return EmailAuthCredential._fromEmailAndPassword(email, password);
    }
    /**
     * Initialize an {@link AuthCredential} using an email and an email link after a sign in with
     * email link operation.
     *
     * @example
     * ```javascript
     * const authCredential = EmailAuthProvider.credentialWithLink(auth, email, emailLink);
     * const userCredential = await signInWithCredential(auth, authCredential);
     * ```
     *
     * @example
     * ```javascript
     * await sendSignInLinkToEmail(auth, email);
     * // Obtain emailLink from user.
     * const userCredential = await signInWithEmailLink(auth, email, emailLink);
     * ```
     *
     * @param auth - The {@link Auth} instance used to verify the link.
     * @param email - Email address.
     * @param emailLink - Sign-in email link.
     * @returns - The auth provider credential.
     */
    static credentialWithLink(email, emailLink) {
      const actionCodeUrl = ActionCodeURL.parseLink(emailLink);
      _assert(
        actionCodeUrl,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      return EmailAuthCredential._fromEmailAndCode(email, actionCodeUrl.code, actionCodeUrl.tenantId);
    }
  };
  EmailAuthProvider.PROVIDER_ID = "password";
  EmailAuthProvider.EMAIL_PASSWORD_SIGN_IN_METHOD = "password";
  EmailAuthProvider.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
  var FederatedAuthProvider = class {
    /**
     * Constructor for generic OAuth providers.
     *
     * @param providerId - Provider for which credentials should be generated.
     */
    constructor(providerId) {
      this.providerId = providerId;
      this.defaultLanguageCode = null;
      this.customParameters = {};
    }
    /**
     * Set the language gode.
     *
     * @param languageCode - language code
     */
    setDefaultLanguage(languageCode) {
      this.defaultLanguageCode = languageCode;
    }
    /**
     * Sets the OAuth custom parameters to pass in an OAuth request for popup and redirect sign-in
     * operations.
     *
     * @remarks
     * For a detailed list, check the reserved required OAuth 2.0 parameters such as `client_id`,
     * `redirect_uri`, `scope`, `response_type`, and `state` are not allowed and will be ignored.
     *
     * @param customOAuthParameters - The custom OAuth parameters to pass in the OAuth request.
     */
    setCustomParameters(customOAuthParameters) {
      this.customParameters = customOAuthParameters;
      return this;
    }
    /**
     * Retrieve the current list of {@link CustomParameters}.
     */
    getCustomParameters() {
      return this.customParameters;
    }
  };
  var BaseOAuthProvider = class extends FederatedAuthProvider {
    constructor() {
      super(...arguments);
      this.scopes = [];
    }
    /**
     * Add an OAuth scope to the credential.
     *
     * @param scope - Provider OAuth scope to add.
     */
    addScope(scope) {
      if (!this.scopes.includes(scope)) {
        this.scopes.push(scope);
      }
      return this;
    }
    /**
     * Retrieve the current list of OAuth scopes.
     */
    getScopes() {
      return [...this.scopes];
    }
  };
  var FacebookAuthProvider = class _FacebookAuthProvider extends BaseOAuthProvider {
    constructor() {
      super(
        "facebook.com"
        /* ProviderId.FACEBOOK */
      );
    }
    /**
     * Creates a credential for Facebook.
     *
     * @example
     * ```javascript
     * // `event` from the Facebook auth.authResponseChange callback.
     * const credential = FacebookAuthProvider.credential(event.authResponse.accessToken);
     * const result = await signInWithCredential(credential);
     * ```
     *
     * @param accessToken - Facebook access token.
     */
    static credential(accessToken) {
      return OAuthCredential._fromParams({
        providerId: _FacebookAuthProvider.PROVIDER_ID,
        signInMethod: _FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD,
        accessToken
      });
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromResult(userCredential) {
      return _FacebookAuthProvider.credentialFromTaggedObject(userCredential);
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
     * thrown during a sign-in, link, or reauthenticate operation.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromError(error2) {
      return _FacebookAuthProvider.credentialFromTaggedObject(error2.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
      if (!tokenResponse || !("oauthAccessToken" in tokenResponse)) {
        return null;
      }
      if (!tokenResponse.oauthAccessToken) {
        return null;
      }
      try {
        return _FacebookAuthProvider.credential(tokenResponse.oauthAccessToken);
      } catch (_a) {
        return null;
      }
    }
  };
  FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
  FacebookAuthProvider.PROVIDER_ID = "facebook.com";
  var GoogleAuthProvider = class _GoogleAuthProvider extends BaseOAuthProvider {
    constructor() {
      super(
        "google.com"
        /* ProviderId.GOOGLE */
      );
      this.addScope("profile");
    }
    /**
     * Creates a credential for Google. At least one of ID token and access token is required.
     *
     * @example
     * ```javascript
     * // \`googleUser\` from the onsuccess Google Sign In callback.
     * const credential = GoogleAuthProvider.credential(googleUser.getAuthResponse().id_token);
     * const result = await signInWithCredential(credential);
     * ```
     *
     * @param idToken - Google ID token.
     * @param accessToken - Google access token.
     */
    static credential(idToken, accessToken) {
      return OAuthCredential._fromParams({
        providerId: _GoogleAuthProvider.PROVIDER_ID,
        signInMethod: _GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD,
        idToken,
        accessToken
      });
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromResult(userCredential) {
      return _GoogleAuthProvider.credentialFromTaggedObject(userCredential);
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
     * thrown during a sign-in, link, or reauthenticate operation.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromError(error2) {
      return _GoogleAuthProvider.credentialFromTaggedObject(error2.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
      if (!tokenResponse) {
        return null;
      }
      const { oauthIdToken, oauthAccessToken } = tokenResponse;
      if (!oauthIdToken && !oauthAccessToken) {
        return null;
      }
      try {
        return _GoogleAuthProvider.credential(oauthIdToken, oauthAccessToken);
      } catch (_a) {
        return null;
      }
    }
  };
  GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD = "google.com";
  GoogleAuthProvider.PROVIDER_ID = "google.com";
  var GithubAuthProvider = class _GithubAuthProvider extends BaseOAuthProvider {
    constructor() {
      super(
        "github.com"
        /* ProviderId.GITHUB */
      );
    }
    /**
     * Creates a credential for GitHub.
     *
     * @param accessToken - GitHub access token.
     */
    static credential(accessToken) {
      return OAuthCredential._fromParams({
        providerId: _GithubAuthProvider.PROVIDER_ID,
        signInMethod: _GithubAuthProvider.GITHUB_SIGN_IN_METHOD,
        accessToken
      });
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromResult(userCredential) {
      return _GithubAuthProvider.credentialFromTaggedObject(userCredential);
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
     * thrown during a sign-in, link, or reauthenticate operation.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromError(error2) {
      return _GithubAuthProvider.credentialFromTaggedObject(error2.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
      if (!tokenResponse || !("oauthAccessToken" in tokenResponse)) {
        return null;
      }
      if (!tokenResponse.oauthAccessToken) {
        return null;
      }
      try {
        return _GithubAuthProvider.credential(tokenResponse.oauthAccessToken);
      } catch (_a) {
        return null;
      }
    }
  };
  GithubAuthProvider.GITHUB_SIGN_IN_METHOD = "github.com";
  GithubAuthProvider.PROVIDER_ID = "github.com";
  var TwitterAuthProvider = class _TwitterAuthProvider extends BaseOAuthProvider {
    constructor() {
      super(
        "twitter.com"
        /* ProviderId.TWITTER */
      );
    }
    /**
     * Creates a credential for Twitter.
     *
     * @param token - Twitter access token.
     * @param secret - Twitter secret.
     */
    static credential(token, secret) {
      return OAuthCredential._fromParams({
        providerId: _TwitterAuthProvider.PROVIDER_ID,
        signInMethod: _TwitterAuthProvider.TWITTER_SIGN_IN_METHOD,
        oauthToken: token,
        oauthTokenSecret: secret
      });
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link UserCredential}.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromResult(userCredential) {
      return _TwitterAuthProvider.credentialFromTaggedObject(userCredential);
    }
    /**
     * Used to extract the underlying {@link OAuthCredential} from a {@link AuthError} which was
     * thrown during a sign-in, link, or reauthenticate operation.
     *
     * @param userCredential - The user credential.
     */
    static credentialFromError(error2) {
      return _TwitterAuthProvider.credentialFromTaggedObject(error2.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
      if (!tokenResponse) {
        return null;
      }
      const { oauthAccessToken, oauthTokenSecret } = tokenResponse;
      if (!oauthAccessToken || !oauthTokenSecret) {
        return null;
      }
      try {
        return _TwitterAuthProvider.credential(oauthAccessToken, oauthTokenSecret);
      } catch (_a) {
        return null;
      }
    }
  };
  TwitterAuthProvider.TWITTER_SIGN_IN_METHOD = "twitter.com";
  TwitterAuthProvider.PROVIDER_ID = "twitter.com";
  async function signUp(auth, request) {
    return _performSignInRequest(auth, "POST", "/v1/accounts:signUp", _addTidIfNecessary(auth, request));
  }
  var UserCredentialImpl = class _UserCredentialImpl {
    constructor(params) {
      this.user = params.user;
      this.providerId = params.providerId;
      this._tokenResponse = params._tokenResponse;
      this.operationType = params.operationType;
    }
    static async _fromIdTokenResponse(auth, operationType, idTokenResponse, isAnonymous = false) {
      const user = await UserImpl._fromIdTokenResponse(auth, idTokenResponse, isAnonymous);
      const providerId = providerIdForResponse(idTokenResponse);
      const userCred = new _UserCredentialImpl({
        user,
        providerId,
        _tokenResponse: idTokenResponse,
        operationType
      });
      return userCred;
    }
    static async _forOperation(user, operationType, response) {
      await user._updateTokensIfNecessary(
        response,
        /* reload */
        true
      );
      const providerId = providerIdForResponse(response);
      return new _UserCredentialImpl({
        user,
        providerId,
        _tokenResponse: response,
        operationType
      });
    }
  };
  function providerIdForResponse(response) {
    if (response.providerId) {
      return response.providerId;
    }
    if ("phoneNumber" in response) {
      return "phone";
    }
    return null;
  }
  var MultiFactorError = class _MultiFactorError extends FirebaseError {
    constructor(auth, error2, operationType, user) {
      var _a;
      super(error2.code, error2.message);
      this.operationType = operationType;
      this.user = user;
      Object.setPrototypeOf(this, _MultiFactorError.prototype);
      this.customData = {
        appName: auth.name,
        tenantId: (_a = auth.tenantId) !== null && _a !== void 0 ? _a : void 0,
        _serverResponse: error2.customData._serverResponse,
        operationType
      };
    }
    static _fromErrorAndOperation(auth, error2, operationType, user) {
      return new _MultiFactorError(auth, error2, operationType, user);
    }
  };
  function _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential, user) {
    const idTokenProvider = operationType === "reauthenticate" ? credential._getReauthenticationResolver(auth) : credential._getIdTokenResponse(auth);
    return idTokenProvider.catch((error2) => {
      if (error2.code === `auth/${"multi-factor-auth-required"}`) {
        throw MultiFactorError._fromErrorAndOperation(auth, error2, operationType, user);
      }
      throw error2;
    });
  }
  async function _link$1(user, credential, bypassAuthState = false) {
    const response = await _logoutIfInvalidated(user, credential._linkToIdToken(user.auth, await user.getIdToken()), bypassAuthState);
    return UserCredentialImpl._forOperation(user, "link", response);
  }
  async function _reauthenticate(user, credential, bypassAuthState = false) {
    const { auth } = user;
    if (_isFirebaseServerApp(auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
    }
    const operationType = "reauthenticate";
    try {
      const response = await _logoutIfInvalidated(user, _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential, user), bypassAuthState);
      _assert(
        response.idToken,
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const parsed = _parseToken(response.idToken);
      _assert(
        parsed,
        auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const { sub: localId } = parsed;
      _assert(
        user.uid === localId,
        auth,
        "user-mismatch"
        /* AuthErrorCode.USER_MISMATCH */
      );
      return UserCredentialImpl._forOperation(user, operationType, response);
    } catch (e) {
      if ((e === null || e === void 0 ? void 0 : e.code) === `auth/${"user-not-found"}`) {
        _fail(
          auth,
          "user-mismatch"
          /* AuthErrorCode.USER_MISMATCH */
        );
      }
      throw e;
    }
  }
  async function _signInWithCredential(auth, credential, bypassAuthState = false) {
    if (_isFirebaseServerApp(auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
    }
    const operationType = "signIn";
    const response = await _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential);
    const userCredential = await UserCredentialImpl._fromIdTokenResponse(auth, operationType, response);
    if (!bypassAuthState) {
      await auth._updateCurrentUser(userCredential.user);
    }
    return userCredential;
  }
  async function signInWithCredential(auth, credential) {
    return _signInWithCredential(_castAuth(auth), credential);
  }
  async function recachePasswordPolicy(auth) {
    const authInternal = _castAuth(auth);
    if (authInternal._getPasswordPolicyInternal()) {
      await authInternal._updatePasswordPolicy();
    }
  }
  async function createUserWithEmailAndPassword(auth, email, password) {
    if (_isFirebaseServerApp(auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
    }
    const authInternal = _castAuth(auth);
    const request = {
      returnSecureToken: true,
      email,
      password,
      clientType: "CLIENT_TYPE_WEB"
      /* RecaptchaClientType.WEB */
    };
    const signUpResponse = handleRecaptchaFlow(authInternal, request, "signUpPassword", signUp);
    const response = await signUpResponse.catch((error2) => {
      if (error2.code === `auth/${"password-does-not-meet-requirements"}`) {
        void recachePasswordPolicy(auth);
      }
      throw error2;
    });
    const userCredential = await UserCredentialImpl._fromIdTokenResponse(authInternal, "signIn", response);
    await authInternal._updateCurrentUser(userCredential.user);
    return userCredential;
  }
  function signInWithEmailAndPassword(auth, email, password) {
    if (_isFirebaseServerApp(auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
    }
    return signInWithCredential(getModularInstance(auth), EmailAuthProvider.credential(email, password)).catch(async (error2) => {
      if (error2.code === `auth/${"password-does-not-meet-requirements"}`) {
        void recachePasswordPolicy(auth);
      }
      throw error2;
    });
  }
  async function updateProfile$1(auth, request) {
    return _performApiRequest(auth, "POST", "/v1/accounts:update", request);
  }
  async function updateProfile(user, { displayName, photoURL: photoUrl }) {
    if (displayName === void 0 && photoUrl === void 0) {
      return;
    }
    const userInternal = getModularInstance(user);
    const idToken = await userInternal.getIdToken();
    const profileRequest = {
      idToken,
      displayName,
      photoUrl,
      returnSecureToken: true
    };
    const response = await _logoutIfInvalidated(userInternal, updateProfile$1(userInternal.auth, profileRequest));
    userInternal.displayName = response.displayName || null;
    userInternal.photoURL = response.photoUrl || null;
    const passwordProvider = userInternal.providerData.find(
      ({ providerId }) => providerId === "password"
      /* ProviderId.PASSWORD */
    );
    if (passwordProvider) {
      passwordProvider.displayName = userInternal.displayName;
      passwordProvider.photoURL = userInternal.photoURL;
    }
    await userInternal._updateTokensIfNecessary(response);
  }
  function onIdTokenChanged(auth, nextOrObserver, error2, completed) {
    return getModularInstance(auth).onIdTokenChanged(nextOrObserver, error2, completed);
  }
  function beforeAuthStateChanged(auth, callback, onAbort) {
    return getModularInstance(auth).beforeAuthStateChanged(callback, onAbort);
  }
  function onAuthStateChanged(auth, nextOrObserver, error2, completed) {
    return getModularInstance(auth).onAuthStateChanged(nextOrObserver, error2, completed);
  }
  function signOut(auth) {
    return getModularInstance(auth).signOut();
  }
  function startEnrollPhoneMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(auth, request));
  }
  function finalizeEnrollPhoneMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(auth, request));
  }
  function startEnrollTotpMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(auth, request));
  }
  function finalizeEnrollTotpMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(auth, request));
  }
  var STORAGE_AVAILABLE_KEY = "__sak";
  var BrowserPersistenceClass = class {
    constructor(storageRetriever, type) {
      this.storageRetriever = storageRetriever;
      this.type = type;
    }
    _isAvailable() {
      try {
        if (!this.storage) {
          return Promise.resolve(false);
        }
        this.storage.setItem(STORAGE_AVAILABLE_KEY, "1");
        this.storage.removeItem(STORAGE_AVAILABLE_KEY);
        return Promise.resolve(true);
      } catch (_a) {
        return Promise.resolve(false);
      }
    }
    _set(key, value) {
      this.storage.setItem(key, JSON.stringify(value));
      return Promise.resolve();
    }
    _get(key) {
      const json = this.storage.getItem(key);
      return Promise.resolve(json ? JSON.parse(json) : null);
    }
    _remove(key) {
      this.storage.removeItem(key);
      return Promise.resolve();
    }
    get storage() {
      return this.storageRetriever();
    }
  };
  var _POLLING_INTERVAL_MS$1 = 1e3;
  var IE10_LOCAL_STORAGE_SYNC_DELAY = 10;
  var BrowserLocalPersistence = class extends BrowserPersistenceClass {
    constructor() {
      super(
        () => window.localStorage,
        "LOCAL"
        /* PersistenceType.LOCAL */
      );
      this.boundEventHandler = (event, poll) => this.onStorageEvent(event, poll);
      this.listeners = {};
      this.localCache = {};
      this.pollTimer = null;
      this.fallbackToPolling = _isMobileBrowser();
      this._shouldAllowMigration = true;
    }
    forAllChangedKeys(cb) {
      for (const key of Object.keys(this.listeners)) {
        const newValue = this.storage.getItem(key);
        const oldValue = this.localCache[key];
        if (newValue !== oldValue) {
          cb(key, oldValue, newValue);
        }
      }
    }
    onStorageEvent(event, poll = false) {
      if (!event.key) {
        this.forAllChangedKeys((key2, _oldValue, newValue) => {
          this.notifyListeners(key2, newValue);
        });
        return;
      }
      const key = event.key;
      if (poll) {
        this.detachListener();
      } else {
        this.stopPolling();
      }
      const triggerListeners = () => {
        const storedValue2 = this.storage.getItem(key);
        if (!poll && this.localCache[key] === storedValue2) {
          return;
        }
        this.notifyListeners(key, storedValue2);
      };
      const storedValue = this.storage.getItem(key);
      if (_isIE10() && storedValue !== event.newValue && event.newValue !== event.oldValue) {
        setTimeout(triggerListeners, IE10_LOCAL_STORAGE_SYNC_DELAY);
      } else {
        triggerListeners();
      }
    }
    notifyListeners(key, value) {
      this.localCache[key] = value;
      const listeners = this.listeners[key];
      if (listeners) {
        for (const listener of Array.from(listeners)) {
          listener(value ? JSON.parse(value) : value);
        }
      }
    }
    startPolling() {
      this.stopPolling();
      this.pollTimer = setInterval(() => {
        this.forAllChangedKeys((key, oldValue, newValue) => {
          this.onStorageEvent(
            new StorageEvent("storage", {
              key,
              oldValue,
              newValue
            }),
            /* poll */
            true
          );
        });
      }, _POLLING_INTERVAL_MS$1);
    }
    stopPolling() {
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    }
    attachListener() {
      window.addEventListener("storage", this.boundEventHandler);
    }
    detachListener() {
      window.removeEventListener("storage", this.boundEventHandler);
    }
    _addListener(key, listener) {
      if (Object.keys(this.listeners).length === 0) {
        if (this.fallbackToPolling) {
          this.startPolling();
        } else {
          this.attachListener();
        }
      }
      if (!this.listeners[key]) {
        this.listeners[key] = /* @__PURE__ */ new Set();
        this.localCache[key] = this.storage.getItem(key);
      }
      this.listeners[key].add(listener);
    }
    _removeListener(key, listener) {
      if (this.listeners[key]) {
        this.listeners[key].delete(listener);
        if (this.listeners[key].size === 0) {
          delete this.listeners[key];
        }
      }
      if (Object.keys(this.listeners).length === 0) {
        this.detachListener();
        this.stopPolling();
      }
    }
    // Update local cache on base operations:
    async _set(key, value) {
      await super._set(key, value);
      this.localCache[key] = JSON.stringify(value);
    }
    async _get(key) {
      const value = await super._get(key);
      this.localCache[key] = JSON.stringify(value);
      return value;
    }
    async _remove(key) {
      await super._remove(key);
      delete this.localCache[key];
    }
  };
  BrowserLocalPersistence.type = "LOCAL";
  var browserLocalPersistence = BrowserLocalPersistence;
  var BrowserSessionPersistence = class extends BrowserPersistenceClass {
    constructor() {
      super(
        () => window.sessionStorage,
        "SESSION"
        /* PersistenceType.SESSION */
      );
    }
    _addListener(_key, _listener) {
      return;
    }
    _removeListener(_key, _listener) {
      return;
    }
  };
  BrowserSessionPersistence.type = "SESSION";
  var browserSessionPersistence = BrowserSessionPersistence;
  function _allSettled(promises) {
    return Promise.all(promises.map(async (promise) => {
      try {
        const value = await promise;
        return {
          fulfilled: true,
          value
        };
      } catch (reason) {
        return {
          fulfilled: false,
          reason
        };
      }
    }));
  }
  var Receiver = class _Receiver {
    constructor(eventTarget) {
      this.eventTarget = eventTarget;
      this.handlersMap = {};
      this.boundEventHandler = this.handleEvent.bind(this);
    }
    /**
     * Obtain an instance of a Receiver for a given event target, if none exists it will be created.
     *
     * @param eventTarget - An event target (such as window or self) through which the underlying
     * messages will be received.
     */
    static _getInstance(eventTarget) {
      const existingInstance = this.receivers.find((receiver) => receiver.isListeningto(eventTarget));
      if (existingInstance) {
        return existingInstance;
      }
      const newInstance = new _Receiver(eventTarget);
      this.receivers.push(newInstance);
      return newInstance;
    }
    isListeningto(eventTarget) {
      return this.eventTarget === eventTarget;
    }
    /**
     * Fans out a MessageEvent to the appropriate listeners.
     *
     * @remarks
     * Sends an {@link Status.ACK} upon receipt and a {@link Status.DONE} once all handlers have
     * finished processing.
     *
     * @param event - The MessageEvent.
     *
     */
    async handleEvent(event) {
      const messageEvent = event;
      const { eventId, eventType, data } = messageEvent.data;
      const handlers = this.handlersMap[eventType];
      if (!(handlers === null || handlers === void 0 ? void 0 : handlers.size)) {
        return;
      }
      messageEvent.ports[0].postMessage({
        status: "ack",
        eventId,
        eventType
      });
      const promises = Array.from(handlers).map(async (handler) => handler(messageEvent.origin, data));
      const response = await _allSettled(promises);
      messageEvent.ports[0].postMessage({
        status: "done",
        eventId,
        eventType,
        response
      });
    }
    /**
     * Subscribe an event handler for a particular event.
     *
     * @param eventType - Event name to subscribe to.
     * @param eventHandler - The event handler which should receive the events.
     *
     */
    _subscribe(eventType, eventHandler) {
      if (Object.keys(this.handlersMap).length === 0) {
        this.eventTarget.addEventListener("message", this.boundEventHandler);
      }
      if (!this.handlersMap[eventType]) {
        this.handlersMap[eventType] = /* @__PURE__ */ new Set();
      }
      this.handlersMap[eventType].add(eventHandler);
    }
    /**
     * Unsubscribe an event handler from a particular event.
     *
     * @param eventType - Event name to unsubscribe from.
     * @param eventHandler - Optional event handler, if none provided, unsubscribe all handlers on this event.
     *
     */
    _unsubscribe(eventType, eventHandler) {
      if (this.handlersMap[eventType] && eventHandler) {
        this.handlersMap[eventType].delete(eventHandler);
      }
      if (!eventHandler || this.handlersMap[eventType].size === 0) {
        delete this.handlersMap[eventType];
      }
      if (Object.keys(this.handlersMap).length === 0) {
        this.eventTarget.removeEventListener("message", this.boundEventHandler);
      }
    }
  };
  Receiver.receivers = [];
  function _generateEventId(prefix = "", digits = 10) {
    let random = "";
    for (let i = 0; i < digits; i++) {
      random += Math.floor(Math.random() * 10);
    }
    return prefix + random;
  }
  var Sender = class {
    constructor(target) {
      this.target = target;
      this.handlers = /* @__PURE__ */ new Set();
    }
    /**
     * Unsubscribe the handler and remove it from our tracking Set.
     *
     * @param handler - The handler to unsubscribe.
     */
    removeMessageHandler(handler) {
      if (handler.messageChannel) {
        handler.messageChannel.port1.removeEventListener("message", handler.onMessage);
        handler.messageChannel.port1.close();
      }
      this.handlers.delete(handler);
    }
    /**
     * Send a message to the Receiver located at {@link target}.
     *
     * @remarks
     * We'll first wait a bit for an ACK , if we get one we will wait significantly longer until the
     * receiver has had a chance to fully process the event.
     *
     * @param eventType - Type of event to send.
     * @param data - The payload of the event.
     * @param timeout - Timeout for waiting on an ACK from the receiver.
     *
     * @returns An array of settled promises from all the handlers that were listening on the receiver.
     */
    async _send(eventType, data, timeout = 50) {
      const messageChannel = typeof MessageChannel !== "undefined" ? new MessageChannel() : null;
      if (!messageChannel) {
        throw new Error(
          "connection_unavailable"
          /* _MessageError.CONNECTION_UNAVAILABLE */
        );
      }
      let completionTimer;
      let handler;
      return new Promise((resolve, reject) => {
        const eventId = _generateEventId("", 20);
        messageChannel.port1.start();
        const ackTimer = setTimeout(() => {
          reject(new Error(
            "unsupported_event"
            /* _MessageError.UNSUPPORTED_EVENT */
          ));
        }, timeout);
        handler = {
          messageChannel,
          onMessage(event) {
            const messageEvent = event;
            if (messageEvent.data.eventId !== eventId) {
              return;
            }
            switch (messageEvent.data.status) {
              case "ack":
                clearTimeout(ackTimer);
                completionTimer = setTimeout(
                  () => {
                    reject(new Error(
                      "timeout"
                      /* _MessageError.TIMEOUT */
                    ));
                  },
                  3e3
                  /* _TimeoutDuration.COMPLETION */
                );
                break;
              case "done":
                clearTimeout(completionTimer);
                resolve(messageEvent.data.response);
                break;
              default:
                clearTimeout(ackTimer);
                clearTimeout(completionTimer);
                reject(new Error(
                  "invalid_response"
                  /* _MessageError.INVALID_RESPONSE */
                ));
                break;
            }
          }
        };
        this.handlers.add(handler);
        messageChannel.port1.addEventListener("message", handler.onMessage);
        this.target.postMessage({
          eventType,
          eventId,
          data
        }, [messageChannel.port2]);
      }).finally(() => {
        if (handler) {
          this.removeMessageHandler(handler);
        }
      });
    }
  };
  function _window() {
    return window;
  }
  function _setWindowLocation(url) {
    _window().location.href = url;
  }
  function _isWorker() {
    return typeof _window()["WorkerGlobalScope"] !== "undefined" && typeof _window()["importScripts"] === "function";
  }
  async function _getActiveServiceWorker() {
    if (!(navigator === null || navigator === void 0 ? void 0 : navigator.serviceWorker)) {
      return null;
    }
    try {
      const registration = await navigator.serviceWorker.ready;
      return registration.active;
    } catch (_a) {
      return null;
    }
  }
  function _getServiceWorkerController() {
    var _a;
    return ((_a = navigator === null || navigator === void 0 ? void 0 : navigator.serviceWorker) === null || _a === void 0 ? void 0 : _a.controller) || null;
  }
  function _getWorkerGlobalScope() {
    return _isWorker() ? self : null;
  }
  var DB_NAME2 = "firebaseLocalStorageDb";
  var DB_VERSION2 = 1;
  var DB_OBJECTSTORE_NAME = "firebaseLocalStorage";
  var DB_DATA_KEYPATH = "fbase_key";
  var DBPromise = class {
    constructor(request) {
      this.request = request;
    }
    toPromise() {
      return new Promise((resolve, reject) => {
        this.request.addEventListener("success", () => {
          resolve(this.request.result);
        });
        this.request.addEventListener("error", () => {
          reject(this.request.error);
        });
      });
    }
  };
  function getObjectStore(db, isReadWrite) {
    return db.transaction([DB_OBJECTSTORE_NAME], isReadWrite ? "readwrite" : "readonly").objectStore(DB_OBJECTSTORE_NAME);
  }
  function _deleteDatabase() {
    const request = indexedDB.deleteDatabase(DB_NAME2);
    return new DBPromise(request).toPromise();
  }
  function _openDatabase() {
    const request = indexedDB.open(DB_NAME2, DB_VERSION2);
    return new Promise((resolve, reject) => {
      request.addEventListener("error", () => {
        reject(request.error);
      });
      request.addEventListener("upgradeneeded", () => {
        const db = request.result;
        try {
          db.createObjectStore(DB_OBJECTSTORE_NAME, { keyPath: DB_DATA_KEYPATH });
        } catch (e) {
          reject(e);
        }
      });
      request.addEventListener("success", async () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(DB_OBJECTSTORE_NAME)) {
          db.close();
          await _deleteDatabase();
          resolve(await _openDatabase());
        } else {
          resolve(db);
        }
      });
    });
  }
  async function _putObject(db, key, value) {
    const request = getObjectStore(db, true).put({
      [DB_DATA_KEYPATH]: key,
      value
    });
    return new DBPromise(request).toPromise();
  }
  async function getObject(db, key) {
    const request = getObjectStore(db, false).get(key);
    const data = await new DBPromise(request).toPromise();
    return data === void 0 ? null : data.value;
  }
  function _deleteObject(db, key) {
    const request = getObjectStore(db, true).delete(key);
    return new DBPromise(request).toPromise();
  }
  var _POLLING_INTERVAL_MS = 800;
  var _TRANSACTION_RETRY_COUNT = 3;
  var IndexedDBLocalPersistence = class {
    constructor() {
      this.type = "LOCAL";
      this._shouldAllowMigration = true;
      this.listeners = {};
      this.localCache = {};
      this.pollTimer = null;
      this.pendingWrites = 0;
      this.receiver = null;
      this.sender = null;
      this.serviceWorkerReceiverAvailable = false;
      this.activeServiceWorker = null;
      this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {
      }, () => {
      });
    }
    async _openDb() {
      if (this.db) {
        return this.db;
      }
      this.db = await _openDatabase();
      return this.db;
    }
    async _withRetries(op) {
      let numAttempts = 0;
      while (true) {
        try {
          const db = await this._openDb();
          return await op(db);
        } catch (e) {
          if (numAttempts++ > _TRANSACTION_RETRY_COUNT) {
            throw e;
          }
          if (this.db) {
            this.db.close();
            this.db = void 0;
          }
        }
      }
    }
    /**
     * IndexedDB events do not propagate from the main window to the worker context.  We rely on a
     * postMessage interface to send these events to the worker ourselves.
     */
    async initializeServiceWorkerMessaging() {
      return _isWorker() ? this.initializeReceiver() : this.initializeSender();
    }
    /**
     * As the worker we should listen to events from the main window.
     */
    async initializeReceiver() {
      this.receiver = Receiver._getInstance(_getWorkerGlobalScope());
      this.receiver._subscribe("keyChanged", async (_origin, data) => {
        const keys = await this._poll();
        return {
          keyProcessed: keys.includes(data.key)
        };
      });
      this.receiver._subscribe("ping", async (_origin, _data) => {
        return [
          "keyChanged"
          /* _EventType.KEY_CHANGED */
        ];
      });
    }
    /**
     * As the main window, we should let the worker know when keys change (set and remove).
     *
     * @remarks
     * {@link https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/ready | ServiceWorkerContainer.ready}
     * may not resolve.
     */
    async initializeSender() {
      var _a, _b;
      this.activeServiceWorker = await _getActiveServiceWorker();
      if (!this.activeServiceWorker) {
        return;
      }
      this.sender = new Sender(this.activeServiceWorker);
      const results = await this.sender._send(
        "ping",
        {},
        800
        /* _TimeoutDuration.LONG_ACK */
      );
      if (!results) {
        return;
      }
      if (((_a = results[0]) === null || _a === void 0 ? void 0 : _a.fulfilled) && ((_b = results[0]) === null || _b === void 0 ? void 0 : _b.value.includes(
        "keyChanged"
        /* _EventType.KEY_CHANGED */
      ))) {
        this.serviceWorkerReceiverAvailable = true;
      }
    }
    /**
     * Let the worker know about a changed key, the exact key doesn't technically matter since the
     * worker will just trigger a full sync anyway.
     *
     * @remarks
     * For now, we only support one service worker per page.
     *
     * @param key - Storage key which changed.
     */
    async notifyServiceWorker(key) {
      if (!this.sender || !this.activeServiceWorker || _getServiceWorkerController() !== this.activeServiceWorker) {
        return;
      }
      try {
        await this.sender._send(
          "keyChanged",
          { key },
          // Use long timeout if receiver has previously responded to a ping from us.
          this.serviceWorkerReceiverAvailable ? 800 : 50
          /* _TimeoutDuration.ACK */
        );
      } catch (_a) {
      }
    }
    async _isAvailable() {
      try {
        if (!indexedDB) {
          return false;
        }
        const db = await _openDatabase();
        await _putObject(db, STORAGE_AVAILABLE_KEY, "1");
        await _deleteObject(db, STORAGE_AVAILABLE_KEY);
        return true;
      } catch (_a) {
      }
      return false;
    }
    async _withPendingWrite(write) {
      this.pendingWrites++;
      try {
        await write();
      } finally {
        this.pendingWrites--;
      }
    }
    async _set(key, value) {
      return this._withPendingWrite(async () => {
        await this._withRetries((db) => _putObject(db, key, value));
        this.localCache[key] = value;
        return this.notifyServiceWorker(key);
      });
    }
    async _get(key) {
      const obj = await this._withRetries((db) => getObject(db, key));
      this.localCache[key] = obj;
      return obj;
    }
    async _remove(key) {
      return this._withPendingWrite(async () => {
        await this._withRetries((db) => _deleteObject(db, key));
        delete this.localCache[key];
        return this.notifyServiceWorker(key);
      });
    }
    async _poll() {
      const result = await this._withRetries((db) => {
        const getAllRequest = getObjectStore(db, false).getAll();
        return new DBPromise(getAllRequest).toPromise();
      });
      if (!result) {
        return [];
      }
      if (this.pendingWrites !== 0) {
        return [];
      }
      const keys = [];
      const keysInResult = /* @__PURE__ */ new Set();
      if (result.length !== 0) {
        for (const { fbase_key: key, value } of result) {
          keysInResult.add(key);
          if (JSON.stringify(this.localCache[key]) !== JSON.stringify(value)) {
            this.notifyListeners(key, value);
            keys.push(key);
          }
        }
      }
      for (const localKey of Object.keys(this.localCache)) {
        if (this.localCache[localKey] && !keysInResult.has(localKey)) {
          this.notifyListeners(localKey, null);
          keys.push(localKey);
        }
      }
      return keys;
    }
    notifyListeners(key, newValue) {
      this.localCache[key] = newValue;
      const listeners = this.listeners[key];
      if (listeners) {
        for (const listener of Array.from(listeners)) {
          listener(newValue);
        }
      }
    }
    startPolling() {
      this.stopPolling();
      this.pollTimer = setInterval(async () => this._poll(), _POLLING_INTERVAL_MS);
    }
    stopPolling() {
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    }
    _addListener(key, listener) {
      if (Object.keys(this.listeners).length === 0) {
        this.startPolling();
      }
      if (!this.listeners[key]) {
        this.listeners[key] = /* @__PURE__ */ new Set();
        void this._get(key);
      }
      this.listeners[key].add(listener);
    }
    _removeListener(key, listener) {
      if (this.listeners[key]) {
        this.listeners[key].delete(listener);
        if (this.listeners[key].size === 0) {
          delete this.listeners[key];
        }
      }
      if (Object.keys(this.listeners).length === 0) {
        this.stopPolling();
      }
    }
  };
  IndexedDBLocalPersistence.type = "LOCAL";
  var indexedDBLocalPersistence = IndexedDBLocalPersistence;
  function startSignInPhoneMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:start", _addTidIfNecessary(auth, request));
  }
  function finalizeSignInPhoneMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(auth, request));
  }
  function finalizeSignInTotpMfa(auth, request) {
    return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(auth, request));
  }
  var _JSLOAD_CALLBACK = _generateCallbackName("rcb");
  var NETWORK_TIMEOUT_DELAY = new Delay(3e4, 6e4);
  var RECAPTCHA_VERIFIER_TYPE = "recaptcha";
  async function _verifyPhoneNumber(auth, options, verifier) {
    var _a;
    const recaptchaToken = await verifier.verify();
    try {
      _assert(
        typeof recaptchaToken === "string",
        auth,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      _assert(
        verifier.type === RECAPTCHA_VERIFIER_TYPE,
        auth,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      let phoneInfoOptions;
      if (typeof options === "string") {
        phoneInfoOptions = {
          phoneNumber: options
        };
      } else {
        phoneInfoOptions = options;
      }
      if ("session" in phoneInfoOptions) {
        const session = phoneInfoOptions.session;
        if ("phoneNumber" in phoneInfoOptions) {
          _assert(
            session.type === "enroll",
            auth,
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
          const response = await startEnrollPhoneMfa(auth, {
            idToken: session.credential,
            phoneEnrollmentInfo: {
              phoneNumber: phoneInfoOptions.phoneNumber,
              recaptchaToken
            }
          });
          return response.phoneSessionInfo.sessionInfo;
        } else {
          _assert(
            session.type === "signin",
            auth,
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
          const mfaEnrollmentId = ((_a = phoneInfoOptions.multiFactorHint) === null || _a === void 0 ? void 0 : _a.uid) || phoneInfoOptions.multiFactorUid;
          _assert(
            mfaEnrollmentId,
            auth,
            "missing-multi-factor-info"
            /* AuthErrorCode.MISSING_MFA_INFO */
          );
          const response = await startSignInPhoneMfa(auth, {
            mfaPendingCredential: session.credential,
            mfaEnrollmentId,
            phoneSignInInfo: {
              recaptchaToken
            }
          });
          return response.phoneResponseInfo.sessionInfo;
        }
      } else {
        const { sessionInfo } = await sendPhoneVerificationCode(auth, {
          phoneNumber: phoneInfoOptions.phoneNumber,
          recaptchaToken
        });
        return sessionInfo;
      }
    } finally {
      verifier._reset();
    }
  }
  var PhoneAuthProvider = class _PhoneAuthProvider {
    /**
     * @param auth - The Firebase {@link Auth} instance in which sign-ins should occur.
     *
     */
    constructor(auth) {
      this.providerId = _PhoneAuthProvider.PROVIDER_ID;
      this.auth = _castAuth(auth);
    }
    /**
     *
     * Starts a phone number authentication flow by sending a verification code to the given phone
     * number.
     *
     * @example
     * ```javascript
     * const provider = new PhoneAuthProvider(auth);
     * const verificationId = await provider.verifyPhoneNumber(phoneNumber, applicationVerifier);
     * // Obtain verificationCode from the user.
     * const authCredential = PhoneAuthProvider.credential(verificationId, verificationCode);
     * const userCredential = await signInWithCredential(auth, authCredential);
     * ```
     *
     * @example
     * An alternative flow is provided using the `signInWithPhoneNumber` method.
     * ```javascript
     * const confirmationResult = signInWithPhoneNumber(auth, phoneNumber, applicationVerifier);
     * // Obtain verificationCode from the user.
     * const userCredential = confirmationResult.confirm(verificationCode);
     * ```
     *
     * @param phoneInfoOptions - The user's {@link PhoneInfoOptions}. The phone number should be in
     * E.164 format (e.g. +16505550101).
     * @param applicationVerifier - For abuse prevention, this method also requires a
     * {@link ApplicationVerifier}. This SDK includes a reCAPTCHA-based implementation,
     * {@link RecaptchaVerifier}.
     *
     * @returns A Promise for a verification ID that can be passed to
     * {@link PhoneAuthProvider.credential} to identify this flow..
     */
    verifyPhoneNumber(phoneOptions, applicationVerifier) {
      return _verifyPhoneNumber(this.auth, phoneOptions, getModularInstance(applicationVerifier));
    }
    /**
     * Creates a phone auth credential, given the verification ID from
     * {@link PhoneAuthProvider.verifyPhoneNumber} and the code that was sent to the user's
     * mobile device.
     *
     * @example
     * ```javascript
     * const provider = new PhoneAuthProvider(auth);
     * const verificationId = provider.verifyPhoneNumber(phoneNumber, applicationVerifier);
     * // Obtain verificationCode from the user.
     * const authCredential = PhoneAuthProvider.credential(verificationId, verificationCode);
     * const userCredential = signInWithCredential(auth, authCredential);
     * ```
     *
     * @example
     * An alternative flow is provided using the `signInWithPhoneNumber` method.
     * ```javascript
     * const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, applicationVerifier);
     * // Obtain verificationCode from the user.
     * const userCredential = await confirmationResult.confirm(verificationCode);
     * ```
     *
     * @param verificationId - The verification ID returned from {@link PhoneAuthProvider.verifyPhoneNumber}.
     * @param verificationCode - The verification code sent to the user's mobile device.
     *
     * @returns The auth provider credential.
     */
    static credential(verificationId, verificationCode) {
      return PhoneAuthCredential._fromVerification(verificationId, verificationCode);
    }
    /**
     * Generates an {@link AuthCredential} from a {@link UserCredential}.
     * @param userCredential - The user credential.
     */
    static credentialFromResult(userCredential) {
      const credential = userCredential;
      return _PhoneAuthProvider.credentialFromTaggedObject(credential);
    }
    /**
     * Returns an {@link AuthCredential} when passed an error.
     *
     * @remarks
     *
     * This method works for errors like
     * `auth/account-exists-with-different-credentials`. This is useful for
     * recovering when attempting to set a user's phone number but the number
     * in question is already tied to another account. For example, the following
     * code tries to update the current user's phone number, and if that
     * fails, links the user with the account associated with that number:
     *
     * ```js
     * const provider = new PhoneAuthProvider(auth);
     * const verificationId = await provider.verifyPhoneNumber(number, verifier);
     * try {
     *   const code = ''; // Prompt the user for the verification code
     *   await updatePhoneNumber(
     *       auth.currentUser,
     *       PhoneAuthProvider.credential(verificationId, code));
     * } catch (e) {
     *   if ((e as FirebaseError)?.code === 'auth/account-exists-with-different-credential') {
     *     const cred = PhoneAuthProvider.credentialFromError(e);
     *     await linkWithCredential(auth.currentUser, cred);
     *   }
     * }
     *
     * // At this point, auth.currentUser.phoneNumber === number.
     * ```
     *
     * @param error - The error to generate a credential from.
     */
    static credentialFromError(error2) {
      return _PhoneAuthProvider.credentialFromTaggedObject(error2.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
      if (!tokenResponse) {
        return null;
      }
      const { phoneNumber, temporaryProof } = tokenResponse;
      if (phoneNumber && temporaryProof) {
        return PhoneAuthCredential._fromTokenResponse(phoneNumber, temporaryProof);
      }
      return null;
    }
  };
  PhoneAuthProvider.PROVIDER_ID = "phone";
  PhoneAuthProvider.PHONE_SIGN_IN_METHOD = "phone";
  function _withDefaultResolver(auth, resolverOverride) {
    if (resolverOverride) {
      return _getInstance(resolverOverride);
    }
    _assert(
      auth._popupRedirectResolver,
      auth,
      "argument-error"
      /* AuthErrorCode.ARGUMENT_ERROR */
    );
    return auth._popupRedirectResolver;
  }
  var IdpCredential = class extends AuthCredential {
    constructor(params) {
      super(
        "custom",
        "custom"
        /* ProviderId.CUSTOM */
      );
      this.params = params;
    }
    _getIdTokenResponse(auth) {
      return signInWithIdp(auth, this._buildIdpRequest());
    }
    _linkToIdToken(auth, idToken) {
      return signInWithIdp(auth, this._buildIdpRequest(idToken));
    }
    _getReauthenticationResolver(auth) {
      return signInWithIdp(auth, this._buildIdpRequest());
    }
    _buildIdpRequest(idToken) {
      const request = {
        requestUri: this.params.requestUri,
        sessionId: this.params.sessionId,
        postBody: this.params.postBody,
        tenantId: this.params.tenantId,
        pendingToken: this.params.pendingToken,
        returnSecureToken: true,
        returnIdpCredential: true
      };
      if (idToken) {
        request.idToken = idToken;
      }
      return request;
    }
  };
  function _signIn(params) {
    return _signInWithCredential(params.auth, new IdpCredential(params), params.bypassAuthState);
  }
  function _reauth(params) {
    const { auth, user } = params;
    _assert(
      user,
      auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    return _reauthenticate(user, new IdpCredential(params), params.bypassAuthState);
  }
  async function _link(params) {
    const { auth, user } = params;
    _assert(
      user,
      auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    return _link$1(user, new IdpCredential(params), params.bypassAuthState);
  }
  var AbstractPopupRedirectOperation = class {
    constructor(auth, filter, resolver, user, bypassAuthState = false) {
      this.auth = auth;
      this.resolver = resolver;
      this.user = user;
      this.bypassAuthState = bypassAuthState;
      this.pendingPromise = null;
      this.eventManager = null;
      this.filter = Array.isArray(filter) ? filter : [filter];
    }
    execute() {
      return new Promise(async (resolve, reject) => {
        this.pendingPromise = { resolve, reject };
        try {
          this.eventManager = await this.resolver._initialize(this.auth);
          await this.onExecution();
          this.eventManager.registerConsumer(this);
        } catch (e) {
          this.reject(e);
        }
      });
    }
    async onAuthEvent(event) {
      const { urlResponse, sessionId, postBody, tenantId, error: error2, type } = event;
      if (error2) {
        this.reject(error2);
        return;
      }
      const params = {
        auth: this.auth,
        requestUri: urlResponse,
        sessionId,
        tenantId: tenantId || void 0,
        postBody: postBody || void 0,
        user: this.user,
        bypassAuthState: this.bypassAuthState
      };
      try {
        this.resolve(await this.getIdpTask(type)(params));
      } catch (e) {
        this.reject(e);
      }
    }
    onError(error2) {
      this.reject(error2);
    }
    getIdpTask(type) {
      switch (type) {
        case "signInViaPopup":
        case "signInViaRedirect":
          return _signIn;
        case "linkViaPopup":
        case "linkViaRedirect":
          return _link;
        case "reauthViaPopup":
        case "reauthViaRedirect":
          return _reauth;
        default:
          _fail(
            this.auth,
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
      }
    }
    resolve(cred) {
      debugAssert(this.pendingPromise, "Pending promise was never set");
      this.pendingPromise.resolve(cred);
      this.unregisterAndCleanUp();
    }
    reject(error2) {
      debugAssert(this.pendingPromise, "Pending promise was never set");
      this.pendingPromise.reject(error2);
      this.unregisterAndCleanUp();
    }
    unregisterAndCleanUp() {
      if (this.eventManager) {
        this.eventManager.unregisterConsumer(this);
      }
      this.pendingPromise = null;
      this.cleanUp();
    }
  };
  var _POLL_WINDOW_CLOSE_TIMEOUT = new Delay(2e3, 1e4);
  var PopupOperation = class _PopupOperation extends AbstractPopupRedirectOperation {
    constructor(auth, filter, provider, resolver, user) {
      super(auth, filter, resolver, user);
      this.provider = provider;
      this.authWindow = null;
      this.pollId = null;
      if (_PopupOperation.currentPopupAction) {
        _PopupOperation.currentPopupAction.cancel();
      }
      _PopupOperation.currentPopupAction = this;
    }
    async executeNotNull() {
      const result = await this.execute();
      _assert(
        result,
        this.auth,
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      return result;
    }
    async onExecution() {
      debugAssert(this.filter.length === 1, "Popup operations only handle one event");
      const eventId = _generateEventId();
      this.authWindow = await this.resolver._openPopup(
        this.auth,
        this.provider,
        this.filter[0],
        // There's always one, see constructor
        eventId
      );
      this.authWindow.associatedEvent = eventId;
      this.resolver._originValidation(this.auth).catch((e) => {
        this.reject(e);
      });
      this.resolver._isIframeWebStorageSupported(this.auth, (isSupported) => {
        if (!isSupported) {
          this.reject(_createError(
            this.auth,
            "web-storage-unsupported"
            /* AuthErrorCode.WEB_STORAGE_UNSUPPORTED */
          ));
        }
      });
      this.pollUserCancellation();
    }
    get eventId() {
      var _a;
      return ((_a = this.authWindow) === null || _a === void 0 ? void 0 : _a.associatedEvent) || null;
    }
    cancel() {
      this.reject(_createError(
        this.auth,
        "cancelled-popup-request"
        /* AuthErrorCode.EXPIRED_POPUP_REQUEST */
      ));
    }
    cleanUp() {
      if (this.authWindow) {
        this.authWindow.close();
      }
      if (this.pollId) {
        window.clearTimeout(this.pollId);
      }
      this.authWindow = null;
      this.pollId = null;
      _PopupOperation.currentPopupAction = null;
    }
    pollUserCancellation() {
      const poll = () => {
        var _a, _b;
        if ((_b = (_a = this.authWindow) === null || _a === void 0 ? void 0 : _a.window) === null || _b === void 0 ? void 0 : _b.closed) {
          this.pollId = window.setTimeout(
            () => {
              this.pollId = null;
              this.reject(_createError(
                this.auth,
                "popup-closed-by-user"
                /* AuthErrorCode.POPUP_CLOSED_BY_USER */
              ));
            },
            8e3
            /* _Timeout.AUTH_EVENT */
          );
          return;
        }
        this.pollId = window.setTimeout(poll, _POLL_WINDOW_CLOSE_TIMEOUT.get());
      };
      poll();
    }
  };
  PopupOperation.currentPopupAction = null;
  var PENDING_REDIRECT_KEY = "pendingRedirect";
  var redirectOutcomeMap = /* @__PURE__ */ new Map();
  var RedirectAction = class extends AbstractPopupRedirectOperation {
    constructor(auth, resolver, bypassAuthState = false) {
      super(auth, [
        "signInViaRedirect",
        "linkViaRedirect",
        "reauthViaRedirect",
        "unknown"
        /* AuthEventType.UNKNOWN */
      ], resolver, void 0, bypassAuthState);
      this.eventId = null;
    }
    /**
     * Override the execute function; if we already have a redirect result, then
     * just return it.
     */
    async execute() {
      let readyOutcome = redirectOutcomeMap.get(this.auth._key());
      if (!readyOutcome) {
        try {
          const hasPendingRedirect = await _getAndClearPendingRedirectStatus(this.resolver, this.auth);
          const result = hasPendingRedirect ? await super.execute() : null;
          readyOutcome = () => Promise.resolve(result);
        } catch (e) {
          readyOutcome = () => Promise.reject(e);
        }
        redirectOutcomeMap.set(this.auth._key(), readyOutcome);
      }
      if (!this.bypassAuthState) {
        redirectOutcomeMap.set(this.auth._key(), () => Promise.resolve(null));
      }
      return readyOutcome();
    }
    async onAuthEvent(event) {
      if (event.type === "signInViaRedirect") {
        return super.onAuthEvent(event);
      } else if (event.type === "unknown") {
        this.resolve(null);
        return;
      }
      if (event.eventId) {
        const user = await this.auth._redirectUserForId(event.eventId);
        if (user) {
          this.user = user;
          return super.onAuthEvent(event);
        } else {
          this.resolve(null);
        }
      }
    }
    async onExecution() {
    }
    cleanUp() {
    }
  };
  async function _getAndClearPendingRedirectStatus(resolver, auth) {
    const key = pendingRedirectKey(auth);
    const persistence = resolverPersistence(resolver);
    if (!await persistence._isAvailable()) {
      return false;
    }
    const hasPendingRedirect = await persistence._get(key) === "true";
    await persistence._remove(key);
    return hasPendingRedirect;
  }
  function _overrideRedirectResult(auth, result) {
    redirectOutcomeMap.set(auth._key(), result);
  }
  function resolverPersistence(resolver) {
    return _getInstance(resolver._redirectPersistence);
  }
  function pendingRedirectKey(auth) {
    return _persistenceKeyName(PENDING_REDIRECT_KEY, auth.config.apiKey, auth.name);
  }
  async function _getRedirectResult(auth, resolverExtern, bypassAuthState = false) {
    if (_isFirebaseServerApp(auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
    }
    const authInternal = _castAuth(auth);
    const resolver = _withDefaultResolver(authInternal, resolverExtern);
    const action = new RedirectAction(authInternal, resolver, bypassAuthState);
    const result = await action.execute();
    if (result && !bypassAuthState) {
      delete result.user._redirectEventId;
      await authInternal._persistUserIfCurrent(result.user);
      await authInternal._setRedirectUser(null, resolverExtern);
    }
    return result;
  }
  var EVENT_DUPLICATION_CACHE_DURATION_MS = 10 * 60 * 1e3;
  var AuthEventManager = class {
    constructor(auth) {
      this.auth = auth;
      this.cachedEventUids = /* @__PURE__ */ new Set();
      this.consumers = /* @__PURE__ */ new Set();
      this.queuedRedirectEvent = null;
      this.hasHandledPotentialRedirect = false;
      this.lastProcessedEventTime = Date.now();
    }
    registerConsumer(authEventConsumer) {
      this.consumers.add(authEventConsumer);
      if (this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, authEventConsumer)) {
        this.sendToConsumer(this.queuedRedirectEvent, authEventConsumer);
        this.saveEventToCache(this.queuedRedirectEvent);
        this.queuedRedirectEvent = null;
      }
    }
    unregisterConsumer(authEventConsumer) {
      this.consumers.delete(authEventConsumer);
    }
    onEvent(event) {
      if (this.hasEventBeenHandled(event)) {
        return false;
      }
      let handled = false;
      this.consumers.forEach((consumer) => {
        if (this.isEventForConsumer(event, consumer)) {
          handled = true;
          this.sendToConsumer(event, consumer);
          this.saveEventToCache(event);
        }
      });
      if (this.hasHandledPotentialRedirect || !isRedirectEvent(event)) {
        return handled;
      }
      this.hasHandledPotentialRedirect = true;
      if (!handled) {
        this.queuedRedirectEvent = event;
        handled = true;
      }
      return handled;
    }
    sendToConsumer(event, consumer) {
      var _a;
      if (event.error && !isNullRedirectEvent(event)) {
        const code = ((_a = event.error.code) === null || _a === void 0 ? void 0 : _a.split("auth/")[1]) || "internal-error";
        consumer.onError(_createError(this.auth, code));
      } else {
        consumer.onAuthEvent(event);
      }
    }
    isEventForConsumer(event, consumer) {
      const eventIdMatches = consumer.eventId === null || !!event.eventId && event.eventId === consumer.eventId;
      return consumer.filter.includes(event.type) && eventIdMatches;
    }
    hasEventBeenHandled(event) {
      if (Date.now() - this.lastProcessedEventTime >= EVENT_DUPLICATION_CACHE_DURATION_MS) {
        this.cachedEventUids.clear();
      }
      return this.cachedEventUids.has(eventUid(event));
    }
    saveEventToCache(event) {
      this.cachedEventUids.add(eventUid(event));
      this.lastProcessedEventTime = Date.now();
    }
  };
  function eventUid(e) {
    return [e.type, e.eventId, e.sessionId, e.tenantId].filter((v) => v).join("-");
  }
  function isNullRedirectEvent({ type, error: error2 }) {
    return type === "unknown" && (error2 === null || error2 === void 0 ? void 0 : error2.code) === `auth/${"no-auth-event"}`;
  }
  function isRedirectEvent(event) {
    switch (event.type) {
      case "signInViaRedirect":
      case "linkViaRedirect":
      case "reauthViaRedirect":
        return true;
      case "unknown":
        return isNullRedirectEvent(event);
      default:
        return false;
    }
  }
  async function _getProjectConfig(auth, request = {}) {
    return _performApiRequest(auth, "GET", "/v1/projects", request);
  }
  var IP_ADDRESS_REGEX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
  var HTTP_REGEX = /^https?/;
  async function _validateOrigin(auth) {
    if (auth.config.emulator) {
      return;
    }
    const { authorizedDomains } = await _getProjectConfig(auth);
    for (const domain of authorizedDomains) {
      try {
        if (matchDomain(domain)) {
          return;
        }
      } catch (_a) {
      }
    }
    _fail(
      auth,
      "unauthorized-domain"
      /* AuthErrorCode.INVALID_ORIGIN */
    );
  }
  function matchDomain(expected) {
    const currentUrl = _getCurrentUrl();
    const { protocol, hostname } = new URL(currentUrl);
    if (expected.startsWith("chrome-extension://")) {
      const ceUrl = new URL(expected);
      if (ceUrl.hostname === "" && hostname === "") {
        return protocol === "chrome-extension:" && expected.replace("chrome-extension://", "") === currentUrl.replace("chrome-extension://", "");
      }
      return protocol === "chrome-extension:" && ceUrl.hostname === hostname;
    }
    if (!HTTP_REGEX.test(protocol)) {
      return false;
    }
    if (IP_ADDRESS_REGEX.test(expected)) {
      return hostname === expected;
    }
    const escapedDomainPattern = expected.replace(/\./g, "\\.");
    const re = new RegExp("^(.+\\." + escapedDomainPattern + "|" + escapedDomainPattern + ")$", "i");
    return re.test(hostname);
  }
  var NETWORK_TIMEOUT = new Delay(3e4, 6e4);
  function resetUnloadedGapiModules() {
    const beacon = _window().___jsl;
    if (beacon === null || beacon === void 0 ? void 0 : beacon.H) {
      for (const hint of Object.keys(beacon.H)) {
        beacon.H[hint].r = beacon.H[hint].r || [];
        beacon.H[hint].L = beacon.H[hint].L || [];
        beacon.H[hint].r = [...beacon.H[hint].L];
        if (beacon.CP) {
          for (let i = 0; i < beacon.CP.length; i++) {
            beacon.CP[i] = null;
          }
        }
      }
    }
  }
  function loadGapi(auth) {
    return new Promise((resolve, reject) => {
      var _a, _b, _c;
      function loadGapiIframe() {
        resetUnloadedGapiModules();
        gapi.load("gapi.iframes", {
          callback: () => {
            resolve(gapi.iframes.getContext());
          },
          ontimeout: () => {
            resetUnloadedGapiModules();
            reject(_createError(
              auth,
              "network-request-failed"
              /* AuthErrorCode.NETWORK_REQUEST_FAILED */
            ));
          },
          timeout: NETWORK_TIMEOUT.get()
        });
      }
      if ((_b = (_a = _window().gapi) === null || _a === void 0 ? void 0 : _a.iframes) === null || _b === void 0 ? void 0 : _b.Iframe) {
        resolve(gapi.iframes.getContext());
      } else if (!!((_c = _window().gapi) === null || _c === void 0 ? void 0 : _c.load)) {
        loadGapiIframe();
      } else {
        const cbName = _generateCallbackName("iframefcb");
        _window()[cbName] = () => {
          if (!!gapi.load) {
            loadGapiIframe();
          } else {
            reject(_createError(
              auth,
              "network-request-failed"
              /* AuthErrorCode.NETWORK_REQUEST_FAILED */
            ));
          }
        };
        return _loadJS(`${_gapiScriptUrl()}?onload=${cbName}`).catch((e) => reject(e));
      }
    }).catch((error2) => {
      cachedGApiLoader = null;
      throw error2;
    });
  }
  var cachedGApiLoader = null;
  function _loadGapi(auth) {
    cachedGApiLoader = cachedGApiLoader || loadGapi(auth);
    return cachedGApiLoader;
  }
  var PING_TIMEOUT = new Delay(5e3, 15e3);
  var IFRAME_PATH = "__/auth/iframe";
  var EMULATED_IFRAME_PATH = "emulator/auth/iframe";
  var IFRAME_ATTRIBUTES = {
    style: {
      position: "absolute",
      top: "-100px",
      width: "1px",
      height: "1px"
    },
    "aria-hidden": "true",
    tabindex: "-1"
  };
  var EID_FROM_APIHOST = /* @__PURE__ */ new Map([
    ["identitytoolkit.googleapis.com", "p"],
    ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
    ["test-identitytoolkit.sandbox.googleapis.com", "t"]
    // test
  ]);
  function getIframeUrl(auth) {
    const config = auth.config;
    _assert(
      config.authDomain,
      auth,
      "auth-domain-config-required"
      /* AuthErrorCode.MISSING_AUTH_DOMAIN */
    );
    const url = config.emulator ? _emulatorUrl(config, EMULATED_IFRAME_PATH) : `https://${auth.config.authDomain}/${IFRAME_PATH}`;
    const params = {
      apiKey: config.apiKey,
      appName: auth.name,
      v: SDK_VERSION
    };
    const eid = EID_FROM_APIHOST.get(auth.config.apiHost);
    if (eid) {
      params.eid = eid;
    }
    const frameworks = auth._getFrameworks();
    if (frameworks.length) {
      params.fw = frameworks.join(",");
    }
    return `${url}?${querystring(params).slice(1)}`;
  }
  async function _openIframe(auth) {
    const context = await _loadGapi(auth);
    const gapi2 = _window().gapi;
    _assert(
      gapi2,
      auth,
      "internal-error"
      /* AuthErrorCode.INTERNAL_ERROR */
    );
    return context.open({
      where: document.body,
      url: getIframeUrl(auth),
      messageHandlersFilter: gapi2.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
      attributes: IFRAME_ATTRIBUTES,
      dontclear: true
    }, (iframe) => new Promise(async (resolve, reject) => {
      await iframe.restyle({
        // Prevent iframe from closing on mouse out.
        setHideOnLeave: false
      });
      const networkError = _createError(
        auth,
        "network-request-failed"
        /* AuthErrorCode.NETWORK_REQUEST_FAILED */
      );
      const networkErrorTimer = _window().setTimeout(() => {
        reject(networkError);
      }, PING_TIMEOUT.get());
      function clearTimerAndResolve() {
        _window().clearTimeout(networkErrorTimer);
        resolve(iframe);
      }
      iframe.ping(clearTimerAndResolve).then(clearTimerAndResolve, () => {
        reject(networkError);
      });
    }));
  }
  var BASE_POPUP_OPTIONS = {
    location: "yes",
    resizable: "yes",
    statusbar: "yes",
    toolbar: "no"
  };
  var DEFAULT_WIDTH = 500;
  var DEFAULT_HEIGHT = 600;
  var TARGET_BLANK = "_blank";
  var FIREFOX_EMPTY_URL = "http://localhost";
  var AuthPopup = class {
    constructor(window2) {
      this.window = window2;
      this.associatedEvent = null;
    }
    close() {
      if (this.window) {
        try {
          this.window.close();
        } catch (e) {
        }
      }
    }
  };
  function _open(auth, url, name5, width = DEFAULT_WIDTH, height = DEFAULT_HEIGHT) {
    const top = Math.max((window.screen.availHeight - height) / 2, 0).toString();
    const left = Math.max((window.screen.availWidth - width) / 2, 0).toString();
    let target = "";
    const options = Object.assign(Object.assign({}, BASE_POPUP_OPTIONS), {
      width: width.toString(),
      height: height.toString(),
      top,
      left
    });
    const ua = getUA().toLowerCase();
    if (name5) {
      target = _isChromeIOS(ua) ? TARGET_BLANK : name5;
    }
    if (_isFirefox(ua)) {
      url = url || FIREFOX_EMPTY_URL;
      options.scrollbars = "yes";
    }
    const optionsString = Object.entries(options).reduce((accum, [key, value]) => `${accum}${key}=${value},`, "");
    if (_isIOSStandalone(ua) && target !== "_self") {
      openAsNewWindowIOS(url || "", target);
      return new AuthPopup(null);
    }
    const newWin = window.open(url || "", target, optionsString);
    _assert(
      newWin,
      auth,
      "popup-blocked"
      /* AuthErrorCode.POPUP_BLOCKED */
    );
    try {
      newWin.focus();
    } catch (e) {
    }
    return new AuthPopup(newWin);
  }
  function openAsNewWindowIOS(url, target) {
    const el = document.createElement("a");
    el.href = url;
    el.target = target;
    const click = document.createEvent("MouseEvent");
    click.initMouseEvent("click", true, true, window, 1, 0, 0, 0, 0, false, false, false, false, 1, null);
    el.dispatchEvent(click);
  }
  var WIDGET_PATH = "__/auth/handler";
  var EMULATOR_WIDGET_PATH = "emulator/auth/handler";
  var FIREBASE_APP_CHECK_FRAGMENT_ID = encodeURIComponent("fac");
  async function _getRedirectUrl(auth, provider, authType, redirectUrl, eventId, additionalParams) {
    _assert(
      auth.config.authDomain,
      auth,
      "auth-domain-config-required"
      /* AuthErrorCode.MISSING_AUTH_DOMAIN */
    );
    _assert(
      auth.config.apiKey,
      auth,
      "invalid-api-key"
      /* AuthErrorCode.INVALID_API_KEY */
    );
    const params = {
      apiKey: auth.config.apiKey,
      appName: auth.name,
      authType,
      redirectUrl,
      v: SDK_VERSION,
      eventId
    };
    if (provider instanceof FederatedAuthProvider) {
      provider.setDefaultLanguage(auth.languageCode);
      params.providerId = provider.providerId || "";
      if (!isEmpty(provider.getCustomParameters())) {
        params.customParameters = JSON.stringify(provider.getCustomParameters());
      }
      for (const [key, value] of Object.entries(additionalParams || {})) {
        params[key] = value;
      }
    }
    if (provider instanceof BaseOAuthProvider) {
      const scopes = provider.getScopes().filter((scope) => scope !== "");
      if (scopes.length > 0) {
        params.scopes = scopes.join(",");
      }
    }
    if (auth.tenantId) {
      params.tid = auth.tenantId;
    }
    const paramsDict = params;
    for (const key of Object.keys(paramsDict)) {
      if (paramsDict[key] === void 0) {
        delete paramsDict[key];
      }
    }
    const appCheckToken = await auth._getAppCheckToken();
    const appCheckTokenFragment = appCheckToken ? `#${FIREBASE_APP_CHECK_FRAGMENT_ID}=${encodeURIComponent(appCheckToken)}` : "";
    return `${getHandlerBase(auth)}?${querystring(paramsDict).slice(1)}${appCheckTokenFragment}`;
  }
  function getHandlerBase({ config }) {
    if (!config.emulator) {
      return `https://${config.authDomain}/${WIDGET_PATH}`;
    }
    return _emulatorUrl(config, EMULATOR_WIDGET_PATH);
  }
  var WEB_STORAGE_SUPPORT_KEY = "webStorageSupport";
  var BrowserPopupRedirectResolver = class {
    constructor() {
      this.eventManagers = {};
      this.iframes = {};
      this.originValidationPromises = {};
      this._redirectPersistence = browserSessionPersistence;
      this._completeRedirectFn = _getRedirectResult;
      this._overrideRedirectResult = _overrideRedirectResult;
    }
    // Wrapping in async even though we don't await anywhere in order
    // to make sure errors are raised as promise rejections
    async _openPopup(auth, provider, authType, eventId) {
      var _a;
      debugAssert((_a = this.eventManagers[auth._key()]) === null || _a === void 0 ? void 0 : _a.manager, "_initialize() not called before _openPopup()");
      const url = await _getRedirectUrl(auth, provider, authType, _getCurrentUrl(), eventId);
      return _open(auth, url, _generateEventId());
    }
    async _openRedirect(auth, provider, authType, eventId) {
      await this._originValidation(auth);
      const url = await _getRedirectUrl(auth, provider, authType, _getCurrentUrl(), eventId);
      _setWindowLocation(url);
      return new Promise(() => {
      });
    }
    _initialize(auth) {
      const key = auth._key();
      if (this.eventManagers[key]) {
        const { manager, promise: promise2 } = this.eventManagers[key];
        if (manager) {
          return Promise.resolve(manager);
        } else {
          debugAssert(promise2, "If manager is not set, promise should be");
          return promise2;
        }
      }
      const promise = this.initAndGetManager(auth);
      this.eventManagers[key] = { promise };
      promise.catch(() => {
        delete this.eventManagers[key];
      });
      return promise;
    }
    async initAndGetManager(auth) {
      const iframe = await _openIframe(auth);
      const manager = new AuthEventManager(auth);
      iframe.register("authEvent", (iframeEvent) => {
        _assert(
          iframeEvent === null || iframeEvent === void 0 ? void 0 : iframeEvent.authEvent,
          auth,
          "invalid-auth-event"
          /* AuthErrorCode.INVALID_AUTH_EVENT */
        );
        const handled = manager.onEvent(iframeEvent.authEvent);
        return {
          status: handled ? "ACK" : "ERROR"
          /* GapiOutcome.ERROR */
        };
      }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
      this.eventManagers[auth._key()] = { manager };
      this.iframes[auth._key()] = iframe;
      return manager;
    }
    _isIframeWebStorageSupported(auth, cb) {
      const iframe = this.iframes[auth._key()];
      iframe.send(WEB_STORAGE_SUPPORT_KEY, { type: WEB_STORAGE_SUPPORT_KEY }, (result) => {
        var _a;
        const isSupported = (_a = result === null || result === void 0 ? void 0 : result[0]) === null || _a === void 0 ? void 0 : _a[WEB_STORAGE_SUPPORT_KEY];
        if (isSupported !== void 0) {
          cb(!!isSupported);
        }
        _fail(
          auth,
          "internal-error"
          /* AuthErrorCode.INTERNAL_ERROR */
        );
      }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
    }
    _originValidation(auth) {
      const key = auth._key();
      if (!this.originValidationPromises[key]) {
        this.originValidationPromises[key] = _validateOrigin(auth);
      }
      return this.originValidationPromises[key];
    }
    get _shouldInitProactively() {
      return _isMobileBrowser() || _isSafari() || _isIOS();
    }
  };
  var browserPopupRedirectResolver = BrowserPopupRedirectResolver;
  var MultiFactorAssertionImpl = class {
    constructor(factorId) {
      this.factorId = factorId;
    }
    _process(auth, session, displayName) {
      switch (session.type) {
        case "enroll":
          return this._finalizeEnroll(auth, session.credential, displayName);
        case "signin":
          return this._finalizeSignIn(auth, session.credential);
        default:
          return debugFail("unexpected MultiFactorSessionType");
      }
    }
  };
  var PhoneMultiFactorAssertionImpl = class _PhoneMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
    constructor(credential) {
      super(
        "phone"
        /* FactorId.PHONE */
      );
      this.credential = credential;
    }
    /** @internal */
    static _fromCredential(credential) {
      return new _PhoneMultiFactorAssertionImpl(credential);
    }
    /** @internal */
    _finalizeEnroll(auth, idToken, displayName) {
      return finalizeEnrollPhoneMfa(auth, {
        idToken,
        displayName,
        phoneVerificationInfo: this.credential._makeVerificationRequest()
      });
    }
    /** @internal */
    _finalizeSignIn(auth, mfaPendingCredential) {
      return finalizeSignInPhoneMfa(auth, {
        mfaPendingCredential,
        phoneVerificationInfo: this.credential._makeVerificationRequest()
      });
    }
  };
  var PhoneMultiFactorGenerator = class {
    constructor() {
    }
    /**
     * Provides a {@link PhoneMultiFactorAssertion} to confirm ownership of the phone second factor.
     *
     * @remarks
     * This method does not work in a Node.js environment.
     *
     * @param phoneAuthCredential - A credential provided by {@link PhoneAuthProvider.credential}.
     * @returns A {@link PhoneMultiFactorAssertion} which can be used with
     * {@link MultiFactorResolver.resolveSignIn}
     */
    static assertion(credential) {
      return PhoneMultiFactorAssertionImpl._fromCredential(credential);
    }
  };
  PhoneMultiFactorGenerator.FACTOR_ID = "phone";
  var TotpMultiFactorGenerator = class {
    /**
     * Provides a {@link TotpMultiFactorAssertion} to confirm ownership of
     * the TOTP (time-based one-time password) second factor.
     * This assertion is used to complete enrollment in TOTP second factor.
     *
     * @param secret A {@link TotpSecret} containing the shared secret key and other TOTP parameters.
     * @param oneTimePassword One-time password from TOTP App.
     * @returns A {@link TotpMultiFactorAssertion} which can be used with
     * {@link MultiFactorUser.enroll}.
     */
    static assertionForEnrollment(secret, oneTimePassword) {
      return TotpMultiFactorAssertionImpl._fromSecret(secret, oneTimePassword);
    }
    /**
     * Provides a {@link TotpMultiFactorAssertion} to confirm ownership of the TOTP second factor.
     * This assertion is used to complete signIn with TOTP as the second factor.
     *
     * @param enrollmentId identifies the enrolled TOTP second factor.
     * @param oneTimePassword One-time password from TOTP App.
     * @returns A {@link TotpMultiFactorAssertion} which can be used with
     * {@link MultiFactorResolver.resolveSignIn}.
     */
    static assertionForSignIn(enrollmentId, oneTimePassword) {
      return TotpMultiFactorAssertionImpl._fromEnrollmentId(enrollmentId, oneTimePassword);
    }
    /**
     * Returns a promise to {@link TotpSecret} which contains the TOTP shared secret key and other parameters.
     * Creates a TOTP secret as part of enrolling a TOTP second factor.
     * Used for generating a QR code URL or inputting into a TOTP app.
     * This method uses the auth instance corresponding to the user in the multiFactorSession.
     *
     * @param session The {@link MultiFactorSession} that the user is part of.
     * @returns A promise to {@link TotpSecret}.
     */
    static async generateSecret(session) {
      var _a;
      const mfaSession = session;
      _assert(
        typeof ((_a = mfaSession.user) === null || _a === void 0 ? void 0 : _a.auth) !== "undefined",
        "internal-error"
        /* AuthErrorCode.INTERNAL_ERROR */
      );
      const response = await startEnrollTotpMfa(mfaSession.user.auth, {
        idToken: mfaSession.credential,
        totpEnrollmentInfo: {}
      });
      return TotpSecret._fromStartTotpMfaEnrollmentResponse(response, mfaSession.user.auth);
    }
  };
  TotpMultiFactorGenerator.FACTOR_ID = "totp";
  var TotpMultiFactorAssertionImpl = class _TotpMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
    constructor(otp, enrollmentId, secret) {
      super(
        "totp"
        /* FactorId.TOTP */
      );
      this.otp = otp;
      this.enrollmentId = enrollmentId;
      this.secret = secret;
    }
    /** @internal */
    static _fromSecret(secret, otp) {
      return new _TotpMultiFactorAssertionImpl(otp, void 0, secret);
    }
    /** @internal */
    static _fromEnrollmentId(enrollmentId, otp) {
      return new _TotpMultiFactorAssertionImpl(otp, enrollmentId);
    }
    /** @internal */
    async _finalizeEnroll(auth, idToken, displayName) {
      _assert(
        typeof this.secret !== "undefined",
        auth,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      return finalizeEnrollTotpMfa(auth, {
        idToken,
        displayName,
        totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
      });
    }
    /** @internal */
    async _finalizeSignIn(auth, mfaPendingCredential) {
      _assert(
        this.enrollmentId !== void 0 && this.otp !== void 0,
        auth,
        "argument-error"
        /* AuthErrorCode.ARGUMENT_ERROR */
      );
      const totpVerificationInfo = { verificationCode: this.otp };
      return finalizeSignInTotpMfa(auth, {
        mfaPendingCredential,
        mfaEnrollmentId: this.enrollmentId,
        totpVerificationInfo
      });
    }
  };
  var TotpSecret = class _TotpSecret {
    // The public members are declared outside the constructor so the docs can be generated.
    constructor(secretKey, hashingAlgorithm, codeLength, codeIntervalSeconds, enrollmentCompletionDeadline, sessionInfo, auth) {
      this.sessionInfo = sessionInfo;
      this.auth = auth;
      this.secretKey = secretKey;
      this.hashingAlgorithm = hashingAlgorithm;
      this.codeLength = codeLength;
      this.codeIntervalSeconds = codeIntervalSeconds;
      this.enrollmentCompletionDeadline = enrollmentCompletionDeadline;
    }
    /** @internal */
    static _fromStartTotpMfaEnrollmentResponse(response, auth) {
      return new _TotpSecret(response.totpSessionInfo.sharedSecretKey, response.totpSessionInfo.hashingAlgorithm, response.totpSessionInfo.verificationCodeLength, response.totpSessionInfo.periodSec, new Date(response.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), response.totpSessionInfo.sessionInfo, auth);
    }
    /** @internal */
    _makeTotpVerificationInfo(otp) {
      return { sessionInfo: this.sessionInfo, verificationCode: otp };
    }
    /**
     * Returns a QR code URL as described in
     * https://github.com/google/google-authenticator/wiki/Key-Uri-Format
     * This can be displayed to the user as a QR code to be scanned into a TOTP app like Google Authenticator.
     * If the optional parameters are unspecified, an accountName of <userEmail> and issuer of <firebaseAppName> are used.
     *
     * @param accountName the name of the account/app along with a user identifier.
     * @param issuer issuer of the TOTP (likely the app name).
     * @returns A QR code URL string.
     */
    generateQrCodeUrl(accountName, issuer) {
      var _a;
      let useDefaults = false;
      if (_isEmptyString(accountName) || _isEmptyString(issuer)) {
        useDefaults = true;
      }
      if (useDefaults) {
        if (_isEmptyString(accountName)) {
          accountName = ((_a = this.auth.currentUser) === null || _a === void 0 ? void 0 : _a.email) || "unknownuser";
        }
        if (_isEmptyString(issuer)) {
          issuer = this.auth.name;
        }
      }
      return `otpauth://totp/${issuer}:${accountName}?secret=${this.secretKey}&issuer=${issuer}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`;
    }
  };
  function _isEmptyString(input) {
    return typeof input === "undefined" || (input === null || input === void 0 ? void 0 : input.length) === 0;
  }
  var name3 = "@firebase/auth";
  var version3 = "1.7.9";
  var AuthInterop = class {
    constructor(auth) {
      this.auth = auth;
      this.internalListeners = /* @__PURE__ */ new Map();
    }
    getUid() {
      var _a;
      this.assertAuthConfigured();
      return ((_a = this.auth.currentUser) === null || _a === void 0 ? void 0 : _a.uid) || null;
    }
    async getToken(forceRefresh) {
      this.assertAuthConfigured();
      await this.auth._initializationPromise;
      if (!this.auth.currentUser) {
        return null;
      }
      const accessToken = await this.auth.currentUser.getIdToken(forceRefresh);
      return { accessToken };
    }
    addAuthTokenListener(listener) {
      this.assertAuthConfigured();
      if (this.internalListeners.has(listener)) {
        return;
      }
      const unsubscribe = this.auth.onIdTokenChanged((user) => {
        listener((user === null || user === void 0 ? void 0 : user.stsTokenManager.accessToken) || null);
      });
      this.internalListeners.set(listener, unsubscribe);
      this.updateProactiveRefresh();
    }
    removeAuthTokenListener(listener) {
      this.assertAuthConfigured();
      const unsubscribe = this.internalListeners.get(listener);
      if (!unsubscribe) {
        return;
      }
      this.internalListeners.delete(listener);
      unsubscribe();
      this.updateProactiveRefresh();
    }
    assertAuthConfigured() {
      _assert(
        this.auth._initializationPromise,
        "dependent-sdk-initialized-before-auth"
        /* AuthErrorCode.DEPENDENT_SDK_INIT_BEFORE_AUTH */
      );
    }
    updateProactiveRefresh() {
      if (this.internalListeners.size > 0) {
        this.auth._startProactiveRefresh();
      } else {
        this.auth._stopProactiveRefresh();
      }
    }
  };
  function getVersionForPlatform(clientPlatform) {
    switch (clientPlatform) {
      case "Node":
        return "node";
      case "ReactNative":
        return "rn";
      case "Worker":
        return "webworker";
      case "Cordova":
        return "cordova";
      case "WebExtension":
        return "web-extension";
      default:
        return void 0;
    }
  }
  function registerAuth(clientPlatform) {
    _registerComponent(new Component(
      "auth",
      (container, { options: deps }) => {
        const app = container.getProvider("app").getImmediate();
        const heartbeatServiceProvider = container.getProvider("heartbeat");
        const appCheckServiceProvider = container.getProvider("app-check-internal");
        const { apiKey, authDomain } = app.options;
        _assert(apiKey && !apiKey.includes(":"), "invalid-api-key", { appName: app.name });
        const config = {
          apiKey,
          authDomain,
          clientPlatform,
          apiHost: "identitytoolkit.googleapis.com",
          tokenApiHost: "securetoken.googleapis.com",
          apiScheme: "https",
          sdkClientVersion: _getClientVersion(clientPlatform)
        };
        const authInstance = new AuthImpl(app, heartbeatServiceProvider, appCheckServiceProvider, config);
        _initializeAuthInstance(authInstance, deps);
        return authInstance;
      },
      "PUBLIC"
      /* ComponentType.PUBLIC */
    ).setInstantiationMode(
      "EXPLICIT"
      /* InstantiationMode.EXPLICIT */
    ).setInstanceCreatedCallback((container, _instanceIdentifier, _instance) => {
      const authInternalProvider = container.getProvider(
        "auth-internal"
        /* _ComponentName.AUTH_INTERNAL */
      );
      authInternalProvider.initialize();
    }));
    _registerComponent(new Component(
      "auth-internal",
      (container) => {
        const auth = _castAuth(container.getProvider(
          "auth"
          /* _ComponentName.AUTH */
        ).getImmediate());
        return ((auth2) => new AuthInterop(auth2))(auth);
      },
      "PRIVATE"
      /* ComponentType.PRIVATE */
    ).setInstantiationMode(
      "EXPLICIT"
      /* InstantiationMode.EXPLICIT */
    ));
    registerVersion(name3, version3, getVersionForPlatform(clientPlatform));
    registerVersion(name3, version3, "esm2017");
  }
  var DEFAULT_ID_TOKEN_MAX_AGE = 5 * 60;
  var authIdTokenMaxAge = getExperimentalSetting("authIdTokenMaxAge") || DEFAULT_ID_TOKEN_MAX_AGE;
  var lastPostedIdToken = null;
  var mintCookieFactory = (url) => async (user) => {
    const idTokenResult = user && await user.getIdTokenResult();
    const idTokenAge = idTokenResult && ((/* @__PURE__ */ new Date()).getTime() - Date.parse(idTokenResult.issuedAtTime)) / 1e3;
    if (idTokenAge && idTokenAge > authIdTokenMaxAge) {
      return;
    }
    const idToken = idTokenResult === null || idTokenResult === void 0 ? void 0 : idTokenResult.token;
    if (lastPostedIdToken === idToken) {
      return;
    }
    lastPostedIdToken = idToken;
    await fetch(url, {
      method: idToken ? "POST" : "DELETE",
      headers: idToken ? {
        "Authorization": `Bearer ${idToken}`
      } : {}
    });
  };
  function getAuth(app = getApp()) {
    const provider = _getProvider(app, "auth");
    if (provider.isInitialized()) {
      return provider.getImmediate();
    }
    const auth = initializeAuth(app, {
      popupRedirectResolver: browserPopupRedirectResolver,
      persistence: [
        indexedDBLocalPersistence,
        browserLocalPersistence,
        browserSessionPersistence
      ]
    });
    const authTokenSyncPath = getExperimentalSetting("authTokenSyncURL");
    if (authTokenSyncPath && typeof isSecureContext === "boolean" && isSecureContext) {
      const authTokenSyncUrl = new URL(authTokenSyncPath, location.origin);
      if (location.origin === authTokenSyncUrl.origin) {
        const mintCookie = mintCookieFactory(authTokenSyncUrl.toString());
        beforeAuthStateChanged(auth, mintCookie, () => mintCookie(auth.currentUser));
        onIdTokenChanged(auth, (user) => mintCookie(user));
      }
    }
    const authEmulatorHost = getDefaultEmulatorHost("auth");
    if (authEmulatorHost) {
      connectAuthEmulator(auth, `http://${authEmulatorHost}`);
    }
    return auth;
  }
  function getScriptParentElement() {
    var _a, _b;
    return (_b = (_a = document.getElementsByTagName("head")) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : document;
  }
  _setExternalJSProvider({
    loadJS(url) {
      return new Promise((resolve, reject) => {
        const el = document.createElement("script");
        el.setAttribute("src", url);
        el.onload = resolve;
        el.onerror = (e) => {
          const error2 = _createError(
            "internal-error"
            /* AuthErrorCode.INTERNAL_ERROR */
          );
          error2.customData = e;
          reject(error2);
        };
        el.type = "text/javascript";
        el.charset = "UTF-8";
        getScriptParentElement().appendChild(el);
      });
    },
    gapiScript: "https://apis.google.com/js/api.js",
    recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
    recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
  });
  registerAuth(
    "Browser"
    /* ClientPlatform.BROWSER */
  );

  // node_modules/@firebase/database/dist/index.esm2017.js
  var name4 = "@firebase/database";
  var version4 = "1.0.8";
  var SDK_VERSION2 = "";
  function setSDKVersion(version5) {
    SDK_VERSION2 = version5;
  }
  var DOMStorageWrapper = class {
    /**
     * @param domStorage_ - The underlying storage object (e.g. localStorage or sessionStorage)
     */
    constructor(domStorage_) {
      this.domStorage_ = domStorage_;
      this.prefix_ = "firebase:";
    }
    /**
     * @param key - The key to save the value under
     * @param value - The value being stored, or null to remove the key.
     */
    set(key, value) {
      if (value == null) {
        this.domStorage_.removeItem(this.prefixedName_(key));
      } else {
        this.domStorage_.setItem(this.prefixedName_(key), stringify(value));
      }
    }
    /**
     * @returns The value that was stored under this key, or null
     */
    get(key) {
      const storedVal = this.domStorage_.getItem(this.prefixedName_(key));
      if (storedVal == null) {
        return null;
      } else {
        return jsonEval(storedVal);
      }
    }
    remove(key) {
      this.domStorage_.removeItem(this.prefixedName_(key));
    }
    prefixedName_(name5) {
      return this.prefix_ + name5;
    }
    toString() {
      return this.domStorage_.toString();
    }
  };
  var MemoryStorage = class {
    constructor() {
      this.cache_ = {};
      this.isInMemoryStorage = true;
    }
    set(key, value) {
      if (value == null) {
        delete this.cache_[key];
      } else {
        this.cache_[key] = value;
      }
    }
    get(key) {
      if (contains(this.cache_, key)) {
        return this.cache_[key];
      }
      return null;
    }
    remove(key) {
      delete this.cache_[key];
    }
  };
  var createStoragefor = function(domStorageName) {
    try {
      if (typeof window !== "undefined" && typeof window[domStorageName] !== "undefined") {
        const domStorage = window[domStorageName];
        domStorage.setItem("firebase:sentinel", "cache");
        domStorage.removeItem("firebase:sentinel");
        return new DOMStorageWrapper(domStorage);
      }
    } catch (e) {
    }
    return new MemoryStorage();
  };
  var PersistentStorage = createStoragefor("localStorage");
  var SessionStorage = createStoragefor("sessionStorage");
  var logClient2 = new Logger("@firebase/database");
  var LUIDGenerator = /* @__PURE__ */ function() {
    let id = 1;
    return function() {
      return id++;
    };
  }();
  var sha1 = function(str) {
    const utf8Bytes = stringToByteArray(str);
    const sha12 = new Sha1();
    sha12.update(utf8Bytes);
    const sha1Bytes = sha12.digest();
    return base64.encodeByteArray(sha1Bytes);
  };
  var buildLogMessage_ = function(...varArgs) {
    let message = "";
    for (let i = 0; i < varArgs.length; i++) {
      const arg = varArgs[i];
      if (Array.isArray(arg) || arg && typeof arg === "object" && // eslint-disable-next-line @typescript-eslint/no-explicit-any
      typeof arg.length === "number") {
        message += buildLogMessage_.apply(null, arg);
      } else if (typeof arg === "object") {
        message += stringify(arg);
      } else {
        message += arg;
      }
      message += " ";
    }
    return message;
  };
  var logger2 = null;
  var firstLog_ = true;
  var enableLogging$1 = function(logger_, persistent) {
    assert(!persistent || logger_ === true || logger_ === false, "Can't turn on custom loggers persistently.");
    if (logger_ === true) {
      logClient2.logLevel = LogLevel.VERBOSE;
      logger2 = logClient2.log.bind(logClient2);
      if (persistent) {
        SessionStorage.set("logging_enabled", true);
      }
    } else if (typeof logger_ === "function") {
      logger2 = logger_;
    } else {
      logger2 = null;
      SessionStorage.remove("logging_enabled");
    }
  };
  var log = function(...varArgs) {
    if (firstLog_ === true) {
      firstLog_ = false;
      if (logger2 === null && SessionStorage.get("logging_enabled") === true) {
        enableLogging$1(true);
      }
    }
    if (logger2) {
      const message = buildLogMessage_.apply(null, varArgs);
      logger2(message);
    }
  };
  var logWrapper = function(prefix) {
    return function(...varArgs) {
      log(prefix, ...varArgs);
    };
  };
  var error = function(...varArgs) {
    const message = "FIREBASE INTERNAL ERROR: " + buildLogMessage_(...varArgs);
    logClient2.error(message);
  };
  var fatal = function(...varArgs) {
    const message = `FIREBASE FATAL ERROR: ${buildLogMessage_(...varArgs)}`;
    logClient2.error(message);
    throw new Error(message);
  };
  var warn = function(...varArgs) {
    const message = "FIREBASE WARNING: " + buildLogMessage_(...varArgs);
    logClient2.warn(message);
  };
  var warnIfPageIsSecure = function() {
    if (typeof window !== "undefined" && window.location && window.location.protocol && window.location.protocol.indexOf("https:") !== -1) {
      warn("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");
    }
  };
  var isInvalidJSONNumber = function(data) {
    return typeof data === "number" && (data !== data || // NaN
    data === Number.POSITIVE_INFINITY || data === Number.NEGATIVE_INFINITY);
  };
  var executeWhenDOMReady = function(fn) {
    if (isNodeSdk() || document.readyState === "complete") {
      fn();
    } else {
      let called = false;
      const wrappedFn = function() {
        if (!document.body) {
          setTimeout(wrappedFn, Math.floor(10));
          return;
        }
        if (!called) {
          called = true;
          fn();
        }
      };
      if (document.addEventListener) {
        document.addEventListener("DOMContentLoaded", wrappedFn, false);
        window.addEventListener("load", wrappedFn, false);
      } else if (document.attachEvent) {
        document.attachEvent("onreadystatechange", () => {
          if (document.readyState === "complete") {
            wrappedFn();
          }
        });
        window.attachEvent("onload", wrappedFn);
      }
    }
  };
  var MIN_NAME = "[MIN_NAME]";
  var MAX_NAME = "[MAX_NAME]";
  var nameCompare = function(a, b) {
    if (a === b) {
      return 0;
    } else if (a === MIN_NAME || b === MAX_NAME) {
      return -1;
    } else if (b === MIN_NAME || a === MAX_NAME) {
      return 1;
    } else {
      const aAsInt = tryParseInt(a), bAsInt = tryParseInt(b);
      if (aAsInt !== null) {
        if (bAsInt !== null) {
          return aAsInt - bAsInt === 0 ? a.length - b.length : aAsInt - bAsInt;
        } else {
          return -1;
        }
      } else if (bAsInt !== null) {
        return 1;
      } else {
        return a < b ? -1 : 1;
      }
    }
  };
  var stringCompare = function(a, b) {
    if (a === b) {
      return 0;
    } else if (a < b) {
      return -1;
    } else {
      return 1;
    }
  };
  var requireKey = function(key, obj) {
    if (obj && key in obj) {
      return obj[key];
    } else {
      throw new Error("Missing required key (" + key + ") in object: " + stringify(obj));
    }
  };
  var ObjectToUniqueKey = function(obj) {
    if (typeof obj !== "object" || obj === null) {
      return stringify(obj);
    }
    const keys = [];
    for (const k in obj) {
      keys.push(k);
    }
    keys.sort();
    let key = "{";
    for (let i = 0; i < keys.length; i++) {
      if (i !== 0) {
        key += ",";
      }
      key += stringify(keys[i]);
      key += ":";
      key += ObjectToUniqueKey(obj[keys[i]]);
    }
    key += "}";
    return key;
  };
  var splitStringBySize = function(str, segsize) {
    const len = str.length;
    if (len <= segsize) {
      return [str];
    }
    const dataSegs = [];
    for (let c = 0; c < len; c += segsize) {
      if (c + segsize > len) {
        dataSegs.push(str.substring(c, len));
      } else {
        dataSegs.push(str.substring(c, c + segsize));
      }
    }
    return dataSegs;
  };
  function each(obj, fn) {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        fn(key, obj[key]);
      }
    }
  }
  var doubleToIEEE754String = function(v) {
    assert(!isInvalidJSONNumber(v), "Invalid JSON number");
    const ebits = 11, fbits = 52;
    const bias = (1 << ebits - 1) - 1;
    let s, e, f, ln, i;
    if (v === 0) {
      e = 0;
      f = 0;
      s = 1 / v === -Infinity ? 1 : 0;
    } else {
      s = v < 0;
      v = Math.abs(v);
      if (v >= Math.pow(2, 1 - bias)) {
        ln = Math.min(Math.floor(Math.log(v) / Math.LN2), bias);
        e = ln + bias;
        f = Math.round(v * Math.pow(2, fbits - ln) - Math.pow(2, fbits));
      } else {
        e = 0;
        f = Math.round(v / Math.pow(2, 1 - bias - fbits));
      }
    }
    const bits = [];
    for (i = fbits; i; i -= 1) {
      bits.push(f % 2 ? 1 : 0);
      f = Math.floor(f / 2);
    }
    for (i = ebits; i; i -= 1) {
      bits.push(e % 2 ? 1 : 0);
      e = Math.floor(e / 2);
    }
    bits.push(s ? 1 : 0);
    bits.reverse();
    const str = bits.join("");
    let hexByteString = "";
    for (i = 0; i < 64; i += 8) {
      let hexByte = parseInt(str.substr(i, 8), 2).toString(16);
      if (hexByte.length === 1) {
        hexByte = "0" + hexByte;
      }
      hexByteString = hexByteString + hexByte;
    }
    return hexByteString.toLowerCase();
  };
  var isChromeExtensionContentScript = function() {
    return !!(typeof window === "object" && window["chrome"] && window["chrome"]["extension"] && !/^chrome/.test(window.location.href));
  };
  var isWindowsStoreApp = function() {
    return typeof Windows === "object" && typeof Windows.UI === "object";
  };
  function errorForServerCode(code, query2) {
    let reason = "Unknown Error";
    if (code === "too_big") {
      reason = "The data requested exceeds the maximum size that can be accessed with a single request.";
    } else if (code === "permission_denied") {
      reason = "Client doesn't have permission to access the desired data.";
    } else if (code === "unavailable") {
      reason = "The service is unavailable";
    }
    const error2 = new Error(code + " at " + query2._path.toString() + ": " + reason);
    error2.code = code.toUpperCase();
    return error2;
  }
  var INTEGER_REGEXP_ = new RegExp("^-?(0*)\\d{1,10}$");
  var INTEGER_32_MIN = -2147483648;
  var INTEGER_32_MAX = 2147483647;
  var tryParseInt = function(str) {
    if (INTEGER_REGEXP_.test(str)) {
      const intVal = Number(str);
      if (intVal >= INTEGER_32_MIN && intVal <= INTEGER_32_MAX) {
        return intVal;
      }
    }
    return null;
  };
  var exceptionGuard = function(fn) {
    try {
      fn();
    } catch (e) {
      setTimeout(() => {
        const stack = e.stack || "";
        warn("Exception was thrown by user callback.", stack);
        throw e;
      }, Math.floor(0));
    }
  };
  var beingCrawled = function() {
    const userAgent = typeof window === "object" && window["navigator"] && window["navigator"]["userAgent"] || "";
    return userAgent.search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i) >= 0;
  };
  var setTimeoutNonBlocking = function(fn, time) {
    const timeout = setTimeout(fn, time);
    if (typeof timeout === "number" && // @ts-ignore Is only defined in Deno environments.
    typeof Deno !== "undefined" && // @ts-ignore Deno and unrefTimer are only defined in Deno environments.
    Deno["unrefTimer"]) {
      Deno.unrefTimer(timeout);
    } else if (typeof timeout === "object" && timeout["unref"]) {
      timeout["unref"]();
    }
    return timeout;
  };
  var AppCheckTokenProvider = class {
    constructor(appName_, appCheckProvider) {
      this.appName_ = appName_;
      this.appCheckProvider = appCheckProvider;
      this.appCheck = appCheckProvider === null || appCheckProvider === void 0 ? void 0 : appCheckProvider.getImmediate({ optional: true });
      if (!this.appCheck) {
        appCheckProvider === null || appCheckProvider === void 0 ? void 0 : appCheckProvider.get().then((appCheck) => this.appCheck = appCheck);
      }
    }
    getToken(forceRefresh) {
      if (!this.appCheck) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            if (this.appCheck) {
              this.getToken(forceRefresh).then(resolve, reject);
            } else {
              resolve(null);
            }
          }, 0);
        });
      }
      return this.appCheck.getToken(forceRefresh);
    }
    addTokenChangeListener(listener) {
      var _a;
      (_a = this.appCheckProvider) === null || _a === void 0 ? void 0 : _a.get().then((appCheck) => appCheck.addTokenListener(listener));
    }
    notifyForInvalidToken() {
      warn(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`);
    }
  };
  var FirebaseAuthTokenProvider = class {
    constructor(appName_, firebaseOptions_, authProvider_) {
      this.appName_ = appName_;
      this.firebaseOptions_ = firebaseOptions_;
      this.authProvider_ = authProvider_;
      this.auth_ = null;
      this.auth_ = authProvider_.getImmediate({ optional: true });
      if (!this.auth_) {
        authProvider_.onInit((auth) => this.auth_ = auth);
      }
    }
    getToken(forceRefresh) {
      if (!this.auth_) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            if (this.auth_) {
              this.getToken(forceRefresh).then(resolve, reject);
            } else {
              resolve(null);
            }
          }, 0);
        });
      }
      return this.auth_.getToken(forceRefresh).catch((error2) => {
        if (error2 && error2.code === "auth/token-not-initialized") {
          log("Got auth/token-not-initialized error.  Treating as null token.");
          return null;
        } else {
          return Promise.reject(error2);
        }
      });
    }
    addTokenChangeListener(listener) {
      if (this.auth_) {
        this.auth_.addAuthTokenListener(listener);
      } else {
        this.authProvider_.get().then((auth) => auth.addAuthTokenListener(listener));
      }
    }
    removeTokenChangeListener(listener) {
      this.authProvider_.get().then((auth) => auth.removeAuthTokenListener(listener));
    }
    notifyForInvalidToken() {
      let errorMessage = 'Provided authentication credentials for the app named "' + this.appName_ + '" are invalid. This usually indicates your app was not initialized correctly. ';
      if ("credential" in this.firebaseOptions_) {
        errorMessage += 'Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.';
      } else if ("serviceAccount" in this.firebaseOptions_) {
        errorMessage += 'Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.';
      } else {
        errorMessage += 'Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.';
      }
      warn(errorMessage);
    }
  };
  var EmulatorTokenProvider = class {
    constructor(accessToken) {
      this.accessToken = accessToken;
    }
    getToken(forceRefresh) {
      return Promise.resolve({
        accessToken: this.accessToken
      });
    }
    addTokenChangeListener(listener) {
      listener(this.accessToken);
    }
    removeTokenChangeListener(listener) {
    }
    notifyForInvalidToken() {
    }
  };
  EmulatorTokenProvider.OWNER = "owner";
  var PROTOCOL_VERSION = "5";
  var VERSION_PARAM = "v";
  var TRANSPORT_SESSION_PARAM = "s";
  var REFERER_PARAM = "r";
  var FORGE_REF = "f";
  var FORGE_DOMAIN_RE = /(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/;
  var LAST_SESSION_PARAM = "ls";
  var APPLICATION_ID_PARAM = "p";
  var APP_CHECK_TOKEN_PARAM = "ac";
  var WEBSOCKET = "websocket";
  var LONG_POLLING = "long_polling";
  var RepoInfo = class {
    /**
     * @param host - Hostname portion of the url for the repo
     * @param secure - Whether or not this repo is accessed over ssl
     * @param namespace - The namespace represented by the repo
     * @param webSocketOnly - Whether to prefer websockets over all other transports (used by Nest).
     * @param nodeAdmin - Whether this instance uses Admin SDK credentials
     * @param persistenceKey - Override the default session persistence storage key
     */
    constructor(host, secure, namespace, webSocketOnly, nodeAdmin = false, persistenceKey = "", includeNamespaceInQueryParams = false, isUsingEmulator = false) {
      this.secure = secure;
      this.namespace = namespace;
      this.webSocketOnly = webSocketOnly;
      this.nodeAdmin = nodeAdmin;
      this.persistenceKey = persistenceKey;
      this.includeNamespaceInQueryParams = includeNamespaceInQueryParams;
      this.isUsingEmulator = isUsingEmulator;
      this._host = host.toLowerCase();
      this._domain = this._host.substr(this._host.indexOf(".") + 1);
      this.internalHost = PersistentStorage.get("host:" + host) || this._host;
    }
    isCacheableHost() {
      return this.internalHost.substr(0, 2) === "s-";
    }
    isCustomHost() {
      return this._domain !== "firebaseio.com" && this._domain !== "firebaseio-demo.com";
    }
    get host() {
      return this._host;
    }
    set host(newHost) {
      if (newHost !== this.internalHost) {
        this.internalHost = newHost;
        if (this.isCacheableHost()) {
          PersistentStorage.set("host:" + this._host, this.internalHost);
        }
      }
    }
    toString() {
      let str = this.toURLString();
      if (this.persistenceKey) {
        str += "<" + this.persistenceKey + ">";
      }
      return str;
    }
    toURLString() {
      const protocol = this.secure ? "https://" : "http://";
      const query2 = this.includeNamespaceInQueryParams ? `?ns=${this.namespace}` : "";
      return `${protocol}${this.host}/${query2}`;
    }
  };
  function repoInfoNeedsQueryParam(repoInfo) {
    return repoInfo.host !== repoInfo.internalHost || repoInfo.isCustomHost() || repoInfo.includeNamespaceInQueryParams;
  }
  function repoInfoConnectionURL(repoInfo, type, params) {
    assert(typeof type === "string", "typeof type must == string");
    assert(typeof params === "object", "typeof params must == object");
    let connURL;
    if (type === WEBSOCKET) {
      connURL = (repoInfo.secure ? "wss://" : "ws://") + repoInfo.internalHost + "/.ws?";
    } else if (type === LONG_POLLING) {
      connURL = (repoInfo.secure ? "https://" : "http://") + repoInfo.internalHost + "/.lp?";
    } else {
      throw new Error("Unknown connection type: " + type);
    }
    if (repoInfoNeedsQueryParam(repoInfo)) {
      params["ns"] = repoInfo.namespace;
    }
    const pairs = [];
    each(params, (key, value) => {
      pairs.push(key + "=" + value);
    });
    return connURL + pairs.join("&");
  }
  var StatsCollection = class {
    constructor() {
      this.counters_ = {};
    }
    incrementCounter(name5, amount = 1) {
      if (!contains(this.counters_, name5)) {
        this.counters_[name5] = 0;
      }
      this.counters_[name5] += amount;
    }
    get() {
      return deepCopy(this.counters_);
    }
  };
  var collections = {};
  var reporters = {};
  function statsManagerGetCollection(repoInfo) {
    const hashString = repoInfo.toString();
    if (!collections[hashString]) {
      collections[hashString] = new StatsCollection();
    }
    return collections[hashString];
  }
  function statsManagerGetOrCreateReporter(repoInfo, creatorFunction) {
    const hashString = repoInfo.toString();
    if (!reporters[hashString]) {
      reporters[hashString] = creatorFunction();
    }
    return reporters[hashString];
  }
  var PacketReceiver = class {
    /**
     * @param onMessage_
     */
    constructor(onMessage_) {
      this.onMessage_ = onMessage_;
      this.pendingResponses = [];
      this.currentResponseNum = 0;
      this.closeAfterResponse = -1;
      this.onClose = null;
    }
    closeAfter(responseNum, callback) {
      this.closeAfterResponse = responseNum;
      this.onClose = callback;
      if (this.closeAfterResponse < this.currentResponseNum) {
        this.onClose();
        this.onClose = null;
      }
    }
    /**
     * Each message from the server comes with a response number, and an array of data. The responseNumber
     * allows us to ensure that we process them in the right order, since we can't be guaranteed that all
     * browsers will respond in the same order as the requests we sent
     */
    handleResponse(requestNum, data) {
      this.pendingResponses[requestNum] = data;
      while (this.pendingResponses[this.currentResponseNum]) {
        const toProcess = this.pendingResponses[this.currentResponseNum];
        delete this.pendingResponses[this.currentResponseNum];
        for (let i = 0; i < toProcess.length; ++i) {
          if (toProcess[i]) {
            exceptionGuard(() => {
              this.onMessage_(toProcess[i]);
            });
          }
        }
        if (this.currentResponseNum === this.closeAfterResponse) {
          if (this.onClose) {
            this.onClose();
            this.onClose = null;
          }
          break;
        }
        this.currentResponseNum++;
      }
    }
  };
  var FIREBASE_LONGPOLL_START_PARAM = "start";
  var FIREBASE_LONGPOLL_CLOSE_COMMAND = "close";
  var FIREBASE_LONGPOLL_COMMAND_CB_NAME = "pLPCommand";
  var FIREBASE_LONGPOLL_DATA_CB_NAME = "pRTLPCB";
  var FIREBASE_LONGPOLL_ID_PARAM = "id";
  var FIREBASE_LONGPOLL_PW_PARAM = "pw";
  var FIREBASE_LONGPOLL_SERIAL_PARAM = "ser";
  var FIREBASE_LONGPOLL_CALLBACK_ID_PARAM = "cb";
  var FIREBASE_LONGPOLL_SEGMENT_NUM_PARAM = "seg";
  var FIREBASE_LONGPOLL_SEGMENTS_IN_PACKET = "ts";
  var FIREBASE_LONGPOLL_DATA_PARAM = "d";
  var FIREBASE_LONGPOLL_DISCONN_FRAME_REQUEST_PARAM = "dframe";
  var MAX_URL_DATA_SIZE = 1870;
  var SEG_HEADER_SIZE = 30;
  var MAX_PAYLOAD_SIZE = MAX_URL_DATA_SIZE - SEG_HEADER_SIZE;
  var KEEPALIVE_REQUEST_INTERVAL = 25e3;
  var LP_CONNECT_TIMEOUT = 3e4;
  var BrowserPollConnection = class _BrowserPollConnection {
    /**
     * @param connId An identifier for this connection, used for logging
     * @param repoInfo The info for the endpoint to send data to.
     * @param applicationId The Firebase App ID for this project.
     * @param appCheckToken The AppCheck token for this client.
     * @param authToken The AuthToken to use for this connection.
     * @param transportSessionId Optional transportSessionid if we are
     * reconnecting for an existing transport session
     * @param lastSessionId Optional lastSessionId if the PersistentConnection has
     * already created a connection previously
     */
    constructor(connId, repoInfo, applicationId, appCheckToken, authToken, transportSessionId, lastSessionId) {
      this.connId = connId;
      this.repoInfo = repoInfo;
      this.applicationId = applicationId;
      this.appCheckToken = appCheckToken;
      this.authToken = authToken;
      this.transportSessionId = transportSessionId;
      this.lastSessionId = lastSessionId;
      this.bytesSent = 0;
      this.bytesReceived = 0;
      this.everConnected_ = false;
      this.log_ = logWrapper(connId);
      this.stats_ = statsManagerGetCollection(repoInfo);
      this.urlFn = (params) => {
        if (this.appCheckToken) {
          params[APP_CHECK_TOKEN_PARAM] = this.appCheckToken;
        }
        return repoInfoConnectionURL(repoInfo, LONG_POLLING, params);
      };
    }
    /**
     * @param onMessage - Callback when messages arrive
     * @param onDisconnect - Callback with connection lost.
     */
    open(onMessage, onDisconnect2) {
      this.curSegmentNum = 0;
      this.onDisconnect_ = onDisconnect2;
      this.myPacketOrderer = new PacketReceiver(onMessage);
      this.isClosed_ = false;
      this.connectTimeoutTimer_ = setTimeout(() => {
        this.log_("Timed out trying to connect.");
        this.onClosed_();
        this.connectTimeoutTimer_ = null;
      }, Math.floor(LP_CONNECT_TIMEOUT));
      executeWhenDOMReady(() => {
        if (this.isClosed_) {
          return;
        }
        this.scriptTagHolder = new FirebaseIFrameScriptHolder((...args) => {
          const [command, arg1, arg2, arg3, arg4] = args;
          this.incrementIncomingBytes_(args);
          if (!this.scriptTagHolder) {
            return;
          }
          if (this.connectTimeoutTimer_) {
            clearTimeout(this.connectTimeoutTimer_);
            this.connectTimeoutTimer_ = null;
          }
          this.everConnected_ = true;
          if (command === FIREBASE_LONGPOLL_START_PARAM) {
            this.id = arg1;
            this.password = arg2;
          } else if (command === FIREBASE_LONGPOLL_CLOSE_COMMAND) {
            if (arg1) {
              this.scriptTagHolder.sendNewPolls = false;
              this.myPacketOrderer.closeAfter(arg1, () => {
                this.onClosed_();
              });
            } else {
              this.onClosed_();
            }
          } else {
            throw new Error("Unrecognized command received: " + command);
          }
        }, (...args) => {
          const [pN, data] = args;
          this.incrementIncomingBytes_(args);
          this.myPacketOrderer.handleResponse(pN, data);
        }, () => {
          this.onClosed_();
        }, this.urlFn);
        const urlParams = {};
        urlParams[FIREBASE_LONGPOLL_START_PARAM] = "t";
        urlParams[FIREBASE_LONGPOLL_SERIAL_PARAM] = Math.floor(Math.random() * 1e8);
        if (this.scriptTagHolder.uniqueCallbackIdentifier) {
          urlParams[FIREBASE_LONGPOLL_CALLBACK_ID_PARAM] = this.scriptTagHolder.uniqueCallbackIdentifier;
        }
        urlParams[VERSION_PARAM] = PROTOCOL_VERSION;
        if (this.transportSessionId) {
          urlParams[TRANSPORT_SESSION_PARAM] = this.transportSessionId;
        }
        if (this.lastSessionId) {
          urlParams[LAST_SESSION_PARAM] = this.lastSessionId;
        }
        if (this.applicationId) {
          urlParams[APPLICATION_ID_PARAM] = this.applicationId;
        }
        if (this.appCheckToken) {
          urlParams[APP_CHECK_TOKEN_PARAM] = this.appCheckToken;
        }
        if (typeof location !== "undefined" && location.hostname && FORGE_DOMAIN_RE.test(location.hostname)) {
          urlParams[REFERER_PARAM] = FORGE_REF;
        }
        const connectURL = this.urlFn(urlParams);
        this.log_("Connecting via long-poll to " + connectURL);
        this.scriptTagHolder.addTag(connectURL, () => {
        });
      });
    }
    /**
     * Call this when a handshake has completed successfully and we want to consider the connection established
     */
    start() {
      this.scriptTagHolder.startLongPoll(this.id, this.password);
      this.addDisconnectPingFrame(this.id, this.password);
    }
    /**
     * Forces long polling to be considered as a potential transport
     */
    static forceAllow() {
      _BrowserPollConnection.forceAllow_ = true;
    }
    /**
     * Forces longpolling to not be considered as a potential transport
     */
    static forceDisallow() {
      _BrowserPollConnection.forceDisallow_ = true;
    }
    // Static method, use string literal so it can be accessed in a generic way
    static isAvailable() {
      if (isNodeSdk()) {
        return false;
      } else if (_BrowserPollConnection.forceAllow_) {
        return true;
      } else {
        return !_BrowserPollConnection.forceDisallow_ && typeof document !== "undefined" && document.createElement != null && !isChromeExtensionContentScript() && !isWindowsStoreApp();
      }
    }
    /**
     * No-op for polling
     */
    markConnectionHealthy() {
    }
    /**
     * Stops polling and cleans up the iframe
     */
    shutdown_() {
      this.isClosed_ = true;
      if (this.scriptTagHolder) {
        this.scriptTagHolder.close();
        this.scriptTagHolder = null;
      }
      if (this.myDisconnFrame) {
        document.body.removeChild(this.myDisconnFrame);
        this.myDisconnFrame = null;
      }
      if (this.connectTimeoutTimer_) {
        clearTimeout(this.connectTimeoutTimer_);
        this.connectTimeoutTimer_ = null;
      }
    }
    /**
     * Triggered when this transport is closed
     */
    onClosed_() {
      if (!this.isClosed_) {
        this.log_("Longpoll is closing itself");
        this.shutdown_();
        if (this.onDisconnect_) {
          this.onDisconnect_(this.everConnected_);
          this.onDisconnect_ = null;
        }
      }
    }
    /**
     * External-facing close handler. RealTime has requested we shut down. Kill our connection and tell the server
     * that we've left.
     */
    close() {
      if (!this.isClosed_) {
        this.log_("Longpoll is being closed.");
        this.shutdown_();
      }
    }
    /**
     * Send the JSON object down to the server. It will need to be stringified, base64 encoded, and then
     * broken into chunks (since URLs have a small maximum length).
     * @param data - The JSON data to transmit.
     */
    send(data) {
      const dataStr = stringify(data);
      this.bytesSent += dataStr.length;
      this.stats_.incrementCounter("bytes_sent", dataStr.length);
      const base64data = base64Encode(dataStr);
      const dataSegs = splitStringBySize(base64data, MAX_PAYLOAD_SIZE);
      for (let i = 0; i < dataSegs.length; i++) {
        this.scriptTagHolder.enqueueSegment(this.curSegmentNum, dataSegs.length, dataSegs[i]);
        this.curSegmentNum++;
      }
    }
    /**
     * This is how we notify the server that we're leaving.
     * We aren't able to send requests with DHTML on a window close event, but we can
     * trigger XHR requests in some browsers (everything but Opera basically).
     */
    addDisconnectPingFrame(id, pw) {
      if (isNodeSdk()) {
        return;
      }
      this.myDisconnFrame = document.createElement("iframe");
      const urlParams = {};
      urlParams[FIREBASE_LONGPOLL_DISCONN_FRAME_REQUEST_PARAM] = "t";
      urlParams[FIREBASE_LONGPOLL_ID_PARAM] = id;
      urlParams[FIREBASE_LONGPOLL_PW_PARAM] = pw;
      this.myDisconnFrame.src = this.urlFn(urlParams);
      this.myDisconnFrame.style.display = "none";
      document.body.appendChild(this.myDisconnFrame);
    }
    /**
     * Used to track the bytes received by this client
     */
    incrementIncomingBytes_(args) {
      const bytesReceived = stringify(args).length;
      this.bytesReceived += bytesReceived;
      this.stats_.incrementCounter("bytes_received", bytesReceived);
    }
  };
  var FirebaseIFrameScriptHolder = class _FirebaseIFrameScriptHolder {
    /**
     * @param commandCB - The callback to be called when control commands are received from the server.
     * @param onMessageCB - The callback to be triggered when responses arrive from the server.
     * @param onDisconnect - The callback to be triggered when this tag holder is closed
     * @param urlFn - A function that provides the URL of the endpoint to send data to.
     */
    constructor(commandCB, onMessageCB, onDisconnect2, urlFn) {
      this.onDisconnect = onDisconnect2;
      this.urlFn = urlFn;
      this.outstandingRequests = /* @__PURE__ */ new Set();
      this.pendingSegs = [];
      this.currentSerial = Math.floor(Math.random() * 1e8);
      this.sendNewPolls = true;
      if (!isNodeSdk()) {
        this.uniqueCallbackIdentifier = LUIDGenerator();
        window[FIREBASE_LONGPOLL_COMMAND_CB_NAME + this.uniqueCallbackIdentifier] = commandCB;
        window[FIREBASE_LONGPOLL_DATA_CB_NAME + this.uniqueCallbackIdentifier] = onMessageCB;
        this.myIFrame = _FirebaseIFrameScriptHolder.createIFrame_();
        let script = "";
        if (this.myIFrame.src && this.myIFrame.src.substr(0, "javascript:".length) === "javascript:") {
          const currentDomain = document.domain;
          script = '<script>document.domain="' + currentDomain + '";<\/script>';
        }
        const iframeContents = "<html><body>" + script + "</body></html>";
        try {
          this.myIFrame.doc.open();
          this.myIFrame.doc.write(iframeContents);
          this.myIFrame.doc.close();
        } catch (e) {
          log("frame writing exception");
          if (e.stack) {
            log(e.stack);
          }
          log(e);
        }
      } else {
        this.commandCB = commandCB;
        this.onMessageCB = onMessageCB;
      }
    }
    /**
     * Each browser has its own funny way to handle iframes. Here we mush them all together into one object that I can
     * actually use.
     */
    static createIFrame_() {
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      if (document.body) {
        document.body.appendChild(iframe);
        try {
          const a = iframe.contentWindow.document;
          if (!a) {
            log("No IE domain setting required");
          }
        } catch (e) {
          const domain = document.domain;
          iframe.src = "javascript:void((function(){document.open();document.domain='" + domain + "';document.close();})())";
        }
      } else {
        throw "Document body has not initialized. Wait to initialize Firebase until after the document is ready.";
      }
      if (iframe.contentDocument) {
        iframe.doc = iframe.contentDocument;
      } else if (iframe.contentWindow) {
        iframe.doc = iframe.contentWindow.document;
      } else if (iframe.document) {
        iframe.doc = iframe.document;
      }
      return iframe;
    }
    /**
     * Cancel all outstanding queries and remove the frame.
     */
    close() {
      this.alive = false;
      if (this.myIFrame) {
        this.myIFrame.doc.body.textContent = "";
        setTimeout(() => {
          if (this.myIFrame !== null) {
            document.body.removeChild(this.myIFrame);
            this.myIFrame = null;
          }
        }, Math.floor(0));
      }
      const onDisconnect2 = this.onDisconnect;
      if (onDisconnect2) {
        this.onDisconnect = null;
        onDisconnect2();
      }
    }
    /**
     * Actually start the long-polling session by adding the first script tag(s) to the iframe.
     * @param id - The ID of this connection
     * @param pw - The password for this connection
     */
    startLongPoll(id, pw) {
      this.myID = id;
      this.myPW = pw;
      this.alive = true;
      while (this.newRequest_()) {
      }
    }
    /**
     * This is called any time someone might want a script tag to be added. It adds a script tag when there aren't
     * too many outstanding requests and we are still alive.
     *
     * If there are outstanding packet segments to send, it sends one. If there aren't, it sends a long-poll anyways if
     * needed.
     */
    newRequest_() {
      if (this.alive && this.sendNewPolls && this.outstandingRequests.size < (this.pendingSegs.length > 0 ? 2 : 1)) {
        this.currentSerial++;
        const urlParams = {};
        urlParams[FIREBASE_LONGPOLL_ID_PARAM] = this.myID;
        urlParams[FIREBASE_LONGPOLL_PW_PARAM] = this.myPW;
        urlParams[FIREBASE_LONGPOLL_SERIAL_PARAM] = this.currentSerial;
        let theURL = this.urlFn(urlParams);
        let curDataString = "";
        let i = 0;
        while (this.pendingSegs.length > 0) {
          const nextSeg = this.pendingSegs[0];
          if (nextSeg.d.length + SEG_HEADER_SIZE + curDataString.length <= MAX_URL_DATA_SIZE) {
            const theSeg = this.pendingSegs.shift();
            curDataString = curDataString + "&" + FIREBASE_LONGPOLL_SEGMENT_NUM_PARAM + i + "=" + theSeg.seg + "&" + FIREBASE_LONGPOLL_SEGMENTS_IN_PACKET + i + "=" + theSeg.ts + "&" + FIREBASE_LONGPOLL_DATA_PARAM + i + "=" + theSeg.d;
            i++;
          } else {
            break;
          }
        }
        theURL = theURL + curDataString;
        this.addLongPollTag_(theURL, this.currentSerial);
        return true;
      } else {
        return false;
      }
    }
    /**
     * Queue a packet for transmission to the server.
     * @param segnum - A sequential id for this packet segment used for reassembly
     * @param totalsegs - The total number of segments in this packet
     * @param data - The data for this segment.
     */
    enqueueSegment(segnum, totalsegs, data) {
      this.pendingSegs.push({ seg: segnum, ts: totalsegs, d: data });
      if (this.alive) {
        this.newRequest_();
      }
    }
    /**
     * Add a script tag for a regular long-poll request.
     * @param url - The URL of the script tag.
     * @param serial - The serial number of the request.
     */
    addLongPollTag_(url, serial) {
      this.outstandingRequests.add(serial);
      const doNewRequest = () => {
        this.outstandingRequests.delete(serial);
        this.newRequest_();
      };
      const keepaliveTimeout = setTimeout(doNewRequest, Math.floor(KEEPALIVE_REQUEST_INTERVAL));
      const readyStateCB = () => {
        clearTimeout(keepaliveTimeout);
        doNewRequest();
      };
      this.addTag(url, readyStateCB);
    }
    /**
     * Add an arbitrary script tag to the iframe.
     * @param url - The URL for the script tag source.
     * @param loadCB - A callback to be triggered once the script has loaded.
     */
    addTag(url, loadCB) {
      if (isNodeSdk()) {
        this.doNodeLongPoll(url, loadCB);
      } else {
        setTimeout(() => {
          try {
            if (!this.sendNewPolls) {
              return;
            }
            const newScript = this.myIFrame.doc.createElement("script");
            newScript.type = "text/javascript";
            newScript.async = true;
            newScript.src = url;
            newScript.onload = newScript.onreadystatechange = function() {
              const rstate = newScript.readyState;
              if (!rstate || rstate === "loaded" || rstate === "complete") {
                newScript.onload = newScript.onreadystatechange = null;
                if (newScript.parentNode) {
                  newScript.parentNode.removeChild(newScript);
                }
                loadCB();
              }
            };
            newScript.onerror = () => {
              log("Long-poll script failed to load: " + url);
              this.sendNewPolls = false;
              this.close();
            };
            this.myIFrame.doc.body.appendChild(newScript);
          } catch (e) {
          }
        }, Math.floor(1));
      }
    }
  };
  var WEBSOCKET_MAX_FRAME_SIZE = 16384;
  var WEBSOCKET_KEEPALIVE_INTERVAL = 45e3;
  var WebSocketImpl = null;
  if (typeof MozWebSocket !== "undefined") {
    WebSocketImpl = MozWebSocket;
  } else if (typeof WebSocket !== "undefined") {
    WebSocketImpl = WebSocket;
  }
  var WebSocketConnection = class _WebSocketConnection {
    /**
     * @param connId identifier for this transport
     * @param repoInfo The info for the websocket endpoint.
     * @param applicationId The Firebase App ID for this project.
     * @param appCheckToken The App Check Token for this client.
     * @param authToken The Auth Token for this client.
     * @param transportSessionId Optional transportSessionId if this is connecting
     * to an existing transport session
     * @param lastSessionId Optional lastSessionId if there was a previous
     * connection
     */
    constructor(connId, repoInfo, applicationId, appCheckToken, authToken, transportSessionId, lastSessionId) {
      this.connId = connId;
      this.applicationId = applicationId;
      this.appCheckToken = appCheckToken;
      this.authToken = authToken;
      this.keepaliveTimer = null;
      this.frames = null;
      this.totalFrames = 0;
      this.bytesSent = 0;
      this.bytesReceived = 0;
      this.log_ = logWrapper(this.connId);
      this.stats_ = statsManagerGetCollection(repoInfo);
      this.connURL = _WebSocketConnection.connectionURL_(repoInfo, transportSessionId, lastSessionId, appCheckToken, applicationId);
      this.nodeAdmin = repoInfo.nodeAdmin;
    }
    /**
     * @param repoInfo - The info for the websocket endpoint.
     * @param transportSessionId - Optional transportSessionId if this is connecting to an existing transport
     *                                         session
     * @param lastSessionId - Optional lastSessionId if there was a previous connection
     * @returns connection url
     */
    static connectionURL_(repoInfo, transportSessionId, lastSessionId, appCheckToken, applicationId) {
      const urlParams = {};
      urlParams[VERSION_PARAM] = PROTOCOL_VERSION;
      if (!isNodeSdk() && typeof location !== "undefined" && location.hostname && FORGE_DOMAIN_RE.test(location.hostname)) {
        urlParams[REFERER_PARAM] = FORGE_REF;
      }
      if (transportSessionId) {
        urlParams[TRANSPORT_SESSION_PARAM] = transportSessionId;
      }
      if (lastSessionId) {
        urlParams[LAST_SESSION_PARAM] = lastSessionId;
      }
      if (appCheckToken) {
        urlParams[APP_CHECK_TOKEN_PARAM] = appCheckToken;
      }
      if (applicationId) {
        urlParams[APPLICATION_ID_PARAM] = applicationId;
      }
      return repoInfoConnectionURL(repoInfo, WEBSOCKET, urlParams);
    }
    /**
     * @param onMessage - Callback when messages arrive
     * @param onDisconnect - Callback with connection lost.
     */
    open(onMessage, onDisconnect2) {
      this.onDisconnect = onDisconnect2;
      this.onMessage = onMessage;
      this.log_("Websocket connecting to " + this.connURL);
      this.everConnected_ = false;
      PersistentStorage.set("previous_websocket_failure", true);
      try {
        let options;
        if (isNodeSdk()) {
          const device = this.nodeAdmin ? "AdminNode" : "Node";
          options = {
            headers: {
              "User-Agent": `Firebase/${PROTOCOL_VERSION}/${SDK_VERSION2}/${process.platform}/${device}`,
              "X-Firebase-GMPID": this.applicationId || ""
            }
          };
          if (this.authToken) {
            options.headers["Authorization"] = `Bearer ${this.authToken}`;
          }
          if (this.appCheckToken) {
            options.headers["X-Firebase-AppCheck"] = this.appCheckToken;
          }
          const env = process["env"];
          const proxy = this.connURL.indexOf("wss://") === 0 ? env["HTTPS_PROXY"] || env["https_proxy"] : env["HTTP_PROXY"] || env["http_proxy"];
          if (proxy) {
            options["proxy"] = { origin: proxy };
          }
        }
        this.mySock = new WebSocketImpl(this.connURL, [], options);
      } catch (e) {
        this.log_("Error instantiating WebSocket.");
        const error2 = e.message || e.data;
        if (error2) {
          this.log_(error2);
        }
        this.onClosed_();
        return;
      }
      this.mySock.onopen = () => {
        this.log_("Websocket connected.");
        this.everConnected_ = true;
      };
      this.mySock.onclose = () => {
        this.log_("Websocket connection was disconnected.");
        this.mySock = null;
        this.onClosed_();
      };
      this.mySock.onmessage = (m) => {
        this.handleIncomingFrame(m);
      };
      this.mySock.onerror = (e) => {
        this.log_("WebSocket error.  Closing connection.");
        const error2 = e.message || e.data;
        if (error2) {
          this.log_(error2);
        }
        this.onClosed_();
      };
    }
    /**
     * No-op for websockets, we don't need to do anything once the connection is confirmed as open
     */
    start() {
    }
    static forceDisallow() {
      _WebSocketConnection.forceDisallow_ = true;
    }
    static isAvailable() {
      let isOldAndroid = false;
      if (typeof navigator !== "undefined" && navigator.userAgent) {
        const oldAndroidRegex = /Android ([0-9]{0,}\.[0-9]{0,})/;
        const oldAndroidMatch = navigator.userAgent.match(oldAndroidRegex);
        if (oldAndroidMatch && oldAndroidMatch.length > 1) {
          if (parseFloat(oldAndroidMatch[1]) < 4.4) {
            isOldAndroid = true;
          }
        }
      }
      return !isOldAndroid && WebSocketImpl !== null && !_WebSocketConnection.forceDisallow_;
    }
    /**
     * Returns true if we previously failed to connect with this transport.
     */
    static previouslyFailed() {
      return PersistentStorage.isInMemoryStorage || PersistentStorage.get("previous_websocket_failure") === true;
    }
    markConnectionHealthy() {
      PersistentStorage.remove("previous_websocket_failure");
    }
    appendFrame_(data) {
      this.frames.push(data);
      if (this.frames.length === this.totalFrames) {
        const fullMess = this.frames.join("");
        this.frames = null;
        const jsonMess = jsonEval(fullMess);
        this.onMessage(jsonMess);
      }
    }
    /**
     * @param frameCount - The number of frames we are expecting from the server
     */
    handleNewFrameCount_(frameCount) {
      this.totalFrames = frameCount;
      this.frames = [];
    }
    /**
     * Attempts to parse a frame count out of some text. If it can't, assumes a value of 1
     * @returns Any remaining data to be process, or null if there is none
     */
    extractFrameCount_(data) {
      assert(this.frames === null, "We already have a frame buffer");
      if (data.length <= 6) {
        const frameCount = Number(data);
        if (!isNaN(frameCount)) {
          this.handleNewFrameCount_(frameCount);
          return null;
        }
      }
      this.handleNewFrameCount_(1);
      return data;
    }
    /**
     * Process a websocket frame that has arrived from the server.
     * @param mess - The frame data
     */
    handleIncomingFrame(mess) {
      if (this.mySock === null) {
        return;
      }
      const data = mess["data"];
      this.bytesReceived += data.length;
      this.stats_.incrementCounter("bytes_received", data.length);
      this.resetKeepAlive();
      if (this.frames !== null) {
        this.appendFrame_(data);
      } else {
        const remainingData = this.extractFrameCount_(data);
        if (remainingData !== null) {
          this.appendFrame_(remainingData);
        }
      }
    }
    /**
     * Send a message to the server
     * @param data - The JSON object to transmit
     */
    send(data) {
      this.resetKeepAlive();
      const dataStr = stringify(data);
      this.bytesSent += dataStr.length;
      this.stats_.incrementCounter("bytes_sent", dataStr.length);
      const dataSegs = splitStringBySize(dataStr, WEBSOCKET_MAX_FRAME_SIZE);
      if (dataSegs.length > 1) {
        this.sendString_(String(dataSegs.length));
      }
      for (let i = 0; i < dataSegs.length; i++) {
        this.sendString_(dataSegs[i]);
      }
    }
    shutdown_() {
      this.isClosed_ = true;
      if (this.keepaliveTimer) {
        clearInterval(this.keepaliveTimer);
        this.keepaliveTimer = null;
      }
      if (this.mySock) {
        this.mySock.close();
        this.mySock = null;
      }
    }
    onClosed_() {
      if (!this.isClosed_) {
        this.log_("WebSocket is closing itself");
        this.shutdown_();
        if (this.onDisconnect) {
          this.onDisconnect(this.everConnected_);
          this.onDisconnect = null;
        }
      }
    }
    /**
     * External-facing close handler.
     * Close the websocket and kill the connection.
     */
    close() {
      if (!this.isClosed_) {
        this.log_("WebSocket is being closed");
        this.shutdown_();
      }
    }
    /**
     * Kill the current keepalive timer and start a new one, to ensure that it always fires N seconds after
     * the last activity.
     */
    resetKeepAlive() {
      clearInterval(this.keepaliveTimer);
      this.keepaliveTimer = setInterval(() => {
        if (this.mySock) {
          this.sendString_("0");
        }
        this.resetKeepAlive();
      }, Math.floor(WEBSOCKET_KEEPALIVE_INTERVAL));
    }
    /**
     * Send a string over the websocket.
     *
     * @param str - String to send.
     */
    sendString_(str) {
      try {
        this.mySock.send(str);
      } catch (e) {
        this.log_("Exception thrown from WebSocket.send():", e.message || e.data, "Closing connection.");
        setTimeout(this.onClosed_.bind(this), 0);
      }
    }
  };
  WebSocketConnection.responsesRequiredToBeHealthy = 2;
  WebSocketConnection.healthyTimeout = 3e4;
  var TransportManager = class _TransportManager {
    /**
     * @param repoInfo - Metadata around the namespace we're connecting to
     */
    constructor(repoInfo) {
      this.initTransports_(repoInfo);
    }
    static get ALL_TRANSPORTS() {
      return [BrowserPollConnection, WebSocketConnection];
    }
    /**
     * Returns whether transport has been selected to ensure WebSocketConnection or BrowserPollConnection are not called after
     * TransportManager has already set up transports_
     */
    static get IS_TRANSPORT_INITIALIZED() {
      return this.globalTransportInitialized_;
    }
    initTransports_(repoInfo) {
      const isWebSocketsAvailable = WebSocketConnection && WebSocketConnection["isAvailable"]();
      let isSkipPollConnection = isWebSocketsAvailable && !WebSocketConnection.previouslyFailed();
      if (repoInfo.webSocketOnly) {
        if (!isWebSocketsAvailable) {
          warn("wss:// URL used, but browser isn't known to support websockets.  Trying anyway.");
        }
        isSkipPollConnection = true;
      }
      if (isSkipPollConnection) {
        this.transports_ = [WebSocketConnection];
      } else {
        const transports = this.transports_ = [];
        for (const transport of _TransportManager.ALL_TRANSPORTS) {
          if (transport && transport["isAvailable"]()) {
            transports.push(transport);
          }
        }
        _TransportManager.globalTransportInitialized_ = true;
      }
    }
    /**
     * @returns The constructor for the initial transport to use
     */
    initialTransport() {
      if (this.transports_.length > 0) {
        return this.transports_[0];
      } else {
        throw new Error("No transports available");
      }
    }
    /**
     * @returns The constructor for the next transport, or null
     */
    upgradeTransport() {
      if (this.transports_.length > 1) {
        return this.transports_[1];
      } else {
        return null;
      }
    }
  };
  TransportManager.globalTransportInitialized_ = false;
  var UPGRADE_TIMEOUT = 6e4;
  var DELAY_BEFORE_SENDING_EXTRA_REQUESTS = 5e3;
  var BYTES_SENT_HEALTHY_OVERRIDE = 10 * 1024;
  var BYTES_RECEIVED_HEALTHY_OVERRIDE = 100 * 1024;
  var MESSAGE_TYPE = "t";
  var MESSAGE_DATA = "d";
  var CONTROL_SHUTDOWN = "s";
  var CONTROL_RESET = "r";
  var CONTROL_ERROR = "e";
  var CONTROL_PONG = "o";
  var SWITCH_ACK = "a";
  var END_TRANSMISSION = "n";
  var PING = "p";
  var SERVER_HELLO = "h";
  var Connection = class {
    /**
     * @param id - an id for this connection
     * @param repoInfo_ - the info for the endpoint to connect to
     * @param applicationId_ - the Firebase App ID for this project
     * @param appCheckToken_ - The App Check Token for this device.
     * @param authToken_ - The auth token for this session.
     * @param onMessage_ - the callback to be triggered when a server-push message arrives
     * @param onReady_ - the callback to be triggered when this connection is ready to send messages.
     * @param onDisconnect_ - the callback to be triggered when a connection was lost
     * @param onKill_ - the callback to be triggered when this connection has permanently shut down.
     * @param lastSessionId - last session id in persistent connection. is used to clean up old session in real-time server
     */
    constructor(id, repoInfo_, applicationId_, appCheckToken_, authToken_, onMessage_, onReady_, onDisconnect_, onKill_, lastSessionId) {
      this.id = id;
      this.repoInfo_ = repoInfo_;
      this.applicationId_ = applicationId_;
      this.appCheckToken_ = appCheckToken_;
      this.authToken_ = authToken_;
      this.onMessage_ = onMessage_;
      this.onReady_ = onReady_;
      this.onDisconnect_ = onDisconnect_;
      this.onKill_ = onKill_;
      this.lastSessionId = lastSessionId;
      this.connectionCount = 0;
      this.pendingDataMessages = [];
      this.state_ = 0;
      this.log_ = logWrapper("c:" + this.id + ":");
      this.transportManager_ = new TransportManager(repoInfo_);
      this.log_("Connection created");
      this.start_();
    }
    /**
     * Starts a connection attempt
     */
    start_() {
      const conn = this.transportManager_.initialTransport();
      this.conn_ = new conn(this.nextTransportId_(), this.repoInfo_, this.applicationId_, this.appCheckToken_, this.authToken_, null, this.lastSessionId);
      this.primaryResponsesRequired_ = conn["responsesRequiredToBeHealthy"] || 0;
      const onMessageReceived = this.connReceiver_(this.conn_);
      const onConnectionLost = this.disconnReceiver_(this.conn_);
      this.tx_ = this.conn_;
      this.rx_ = this.conn_;
      this.secondaryConn_ = null;
      this.isHealthy_ = false;
      setTimeout(() => {
        this.conn_ && this.conn_.open(onMessageReceived, onConnectionLost);
      }, Math.floor(0));
      const healthyTimeoutMS = conn["healthyTimeout"] || 0;
      if (healthyTimeoutMS > 0) {
        this.healthyTimeout_ = setTimeoutNonBlocking(() => {
          this.healthyTimeout_ = null;
          if (!this.isHealthy_) {
            if (this.conn_ && this.conn_.bytesReceived > BYTES_RECEIVED_HEALTHY_OVERRIDE) {
              this.log_("Connection exceeded healthy timeout but has received " + this.conn_.bytesReceived + " bytes.  Marking connection healthy.");
              this.isHealthy_ = true;
              this.conn_.markConnectionHealthy();
            } else if (this.conn_ && this.conn_.bytesSent > BYTES_SENT_HEALTHY_OVERRIDE) {
              this.log_("Connection exceeded healthy timeout but has sent " + this.conn_.bytesSent + " bytes.  Leaving connection alive.");
            } else {
              this.log_("Closing unhealthy connection after timeout.");
              this.close();
            }
          }
        }, Math.floor(healthyTimeoutMS));
      }
    }
    nextTransportId_() {
      return "c:" + this.id + ":" + this.connectionCount++;
    }
    disconnReceiver_(conn) {
      return (everConnected) => {
        if (conn === this.conn_) {
          this.onConnectionLost_(everConnected);
        } else if (conn === this.secondaryConn_) {
          this.log_("Secondary connection lost.");
          this.onSecondaryConnectionLost_();
        } else {
          this.log_("closing an old connection");
        }
      };
    }
    connReceiver_(conn) {
      return (message) => {
        if (this.state_ !== 2) {
          if (conn === this.rx_) {
            this.onPrimaryMessageReceived_(message);
          } else if (conn === this.secondaryConn_) {
            this.onSecondaryMessageReceived_(message);
          } else {
            this.log_("message on old connection");
          }
        }
      };
    }
    /**
     * @param dataMsg - An arbitrary data message to be sent to the server
     */
    sendRequest(dataMsg) {
      const msg = { t: "d", d: dataMsg };
      this.sendData_(msg);
    }
    tryCleanupConnection() {
      if (this.tx_ === this.secondaryConn_ && this.rx_ === this.secondaryConn_) {
        this.log_("cleaning up and promoting a connection: " + this.secondaryConn_.connId);
        this.conn_ = this.secondaryConn_;
        this.secondaryConn_ = null;
      }
    }
    onSecondaryControl_(controlData) {
      if (MESSAGE_TYPE in controlData) {
        const cmd = controlData[MESSAGE_TYPE];
        if (cmd === SWITCH_ACK) {
          this.upgradeIfSecondaryHealthy_();
        } else if (cmd === CONTROL_RESET) {
          this.log_("Got a reset on secondary, closing it");
          this.secondaryConn_.close();
          if (this.tx_ === this.secondaryConn_ || this.rx_ === this.secondaryConn_) {
            this.close();
          }
        } else if (cmd === CONTROL_PONG) {
          this.log_("got pong on secondary.");
          this.secondaryResponsesRequired_--;
          this.upgradeIfSecondaryHealthy_();
        }
      }
    }
    onSecondaryMessageReceived_(parsedData) {
      const layer = requireKey("t", parsedData);
      const data = requireKey("d", parsedData);
      if (layer === "c") {
        this.onSecondaryControl_(data);
      } else if (layer === "d") {
        this.pendingDataMessages.push(data);
      } else {
        throw new Error("Unknown protocol layer: " + layer);
      }
    }
    upgradeIfSecondaryHealthy_() {
      if (this.secondaryResponsesRequired_ <= 0) {
        this.log_("Secondary connection is healthy.");
        this.isHealthy_ = true;
        this.secondaryConn_.markConnectionHealthy();
        this.proceedWithUpgrade_();
      } else {
        this.log_("sending ping on secondary.");
        this.secondaryConn_.send({ t: "c", d: { t: PING, d: {} } });
      }
    }
    proceedWithUpgrade_() {
      this.secondaryConn_.start();
      this.log_("sending client ack on secondary");
      this.secondaryConn_.send({ t: "c", d: { t: SWITCH_ACK, d: {} } });
      this.log_("Ending transmission on primary");
      this.conn_.send({ t: "c", d: { t: END_TRANSMISSION, d: {} } });
      this.tx_ = this.secondaryConn_;
      this.tryCleanupConnection();
    }
    onPrimaryMessageReceived_(parsedData) {
      const layer = requireKey("t", parsedData);
      const data = requireKey("d", parsedData);
      if (layer === "c") {
        this.onControl_(data);
      } else if (layer === "d") {
        this.onDataMessage_(data);
      }
    }
    onDataMessage_(message) {
      this.onPrimaryResponse_();
      this.onMessage_(message);
    }
    onPrimaryResponse_() {
      if (!this.isHealthy_) {
        this.primaryResponsesRequired_--;
        if (this.primaryResponsesRequired_ <= 0) {
          this.log_("Primary connection is healthy.");
          this.isHealthy_ = true;
          this.conn_.markConnectionHealthy();
        }
      }
    }
    onControl_(controlData) {
      const cmd = requireKey(MESSAGE_TYPE, controlData);
      if (MESSAGE_DATA in controlData) {
        const payload = controlData[MESSAGE_DATA];
        if (cmd === SERVER_HELLO) {
          const handshakePayload = Object.assign({}, payload);
          if (this.repoInfo_.isUsingEmulator) {
            handshakePayload.h = this.repoInfo_.host;
          }
          this.onHandshake_(handshakePayload);
        } else if (cmd === END_TRANSMISSION) {
          this.log_("recvd end transmission on primary");
          this.rx_ = this.secondaryConn_;
          for (let i = 0; i < this.pendingDataMessages.length; ++i) {
            this.onDataMessage_(this.pendingDataMessages[i]);
          }
          this.pendingDataMessages = [];
          this.tryCleanupConnection();
        } else if (cmd === CONTROL_SHUTDOWN) {
          this.onConnectionShutdown_(payload);
        } else if (cmd === CONTROL_RESET) {
          this.onReset_(payload);
        } else if (cmd === CONTROL_ERROR) {
          error("Server Error: " + payload);
        } else if (cmd === CONTROL_PONG) {
          this.log_("got pong on primary.");
          this.onPrimaryResponse_();
          this.sendPingOnPrimaryIfNecessary_();
        } else {
          error("Unknown control packet command: " + cmd);
        }
      }
    }
    /**
     * @param handshake - The handshake data returned from the server
     */
    onHandshake_(handshake) {
      const timestamp = handshake.ts;
      const version5 = handshake.v;
      const host = handshake.h;
      this.sessionId = handshake.s;
      this.repoInfo_.host = host;
      if (this.state_ === 0) {
        this.conn_.start();
        this.onConnectionEstablished_(this.conn_, timestamp);
        if (PROTOCOL_VERSION !== version5) {
          warn("Protocol version mismatch detected");
        }
        this.tryStartUpgrade_();
      }
    }
    tryStartUpgrade_() {
      const conn = this.transportManager_.upgradeTransport();
      if (conn) {
        this.startUpgrade_(conn);
      }
    }
    startUpgrade_(conn) {
      this.secondaryConn_ = new conn(this.nextTransportId_(), this.repoInfo_, this.applicationId_, this.appCheckToken_, this.authToken_, this.sessionId);
      this.secondaryResponsesRequired_ = conn["responsesRequiredToBeHealthy"] || 0;
      const onMessage = this.connReceiver_(this.secondaryConn_);
      const onDisconnect2 = this.disconnReceiver_(this.secondaryConn_);
      this.secondaryConn_.open(onMessage, onDisconnect2);
      setTimeoutNonBlocking(() => {
        if (this.secondaryConn_) {
          this.log_("Timed out trying to upgrade.");
          this.secondaryConn_.close();
        }
      }, Math.floor(UPGRADE_TIMEOUT));
    }
    onReset_(host) {
      this.log_("Reset packet received.  New host: " + host);
      this.repoInfo_.host = host;
      if (this.state_ === 1) {
        this.close();
      } else {
        this.closeConnections_();
        this.start_();
      }
    }
    onConnectionEstablished_(conn, timestamp) {
      this.log_("Realtime connection established.");
      this.conn_ = conn;
      this.state_ = 1;
      if (this.onReady_) {
        this.onReady_(timestamp, this.sessionId);
        this.onReady_ = null;
      }
      if (this.primaryResponsesRequired_ === 0) {
        this.log_("Primary connection is healthy.");
        this.isHealthy_ = true;
      } else {
        setTimeoutNonBlocking(() => {
          this.sendPingOnPrimaryIfNecessary_();
        }, Math.floor(DELAY_BEFORE_SENDING_EXTRA_REQUESTS));
      }
    }
    sendPingOnPrimaryIfNecessary_() {
      if (!this.isHealthy_ && this.state_ === 1) {
        this.log_("sending ping on primary.");
        this.sendData_({ t: "c", d: { t: PING, d: {} } });
      }
    }
    onSecondaryConnectionLost_() {
      const conn = this.secondaryConn_;
      this.secondaryConn_ = null;
      if (this.tx_ === conn || this.rx_ === conn) {
        this.close();
      }
    }
    /**
     * @param everConnected - Whether or not the connection ever reached a server. Used to determine if
     * we should flush the host cache
     */
    onConnectionLost_(everConnected) {
      this.conn_ = null;
      if (!everConnected && this.state_ === 0) {
        this.log_("Realtime connection failed.");
        if (this.repoInfo_.isCacheableHost()) {
          PersistentStorage.remove("host:" + this.repoInfo_.host);
          this.repoInfo_.internalHost = this.repoInfo_.host;
        }
      } else if (this.state_ === 1) {
        this.log_("Realtime connection lost.");
      }
      this.close();
    }
    onConnectionShutdown_(reason) {
      this.log_("Connection shutdown command received. Shutting down...");
      if (this.onKill_) {
        this.onKill_(reason);
        this.onKill_ = null;
      }
      this.onDisconnect_ = null;
      this.close();
    }
    sendData_(data) {
      if (this.state_ !== 1) {
        throw "Connection is not connected";
      } else {
        this.tx_.send(data);
      }
    }
    /**
     * Cleans up this connection, calling the appropriate callbacks
     */
    close() {
      if (this.state_ !== 2) {
        this.log_("Closing realtime connection.");
        this.state_ = 2;
        this.closeConnections_();
        if (this.onDisconnect_) {
          this.onDisconnect_();
          this.onDisconnect_ = null;
        }
      }
    }
    closeConnections_() {
      this.log_("Shutting down all connections");
      if (this.conn_) {
        this.conn_.close();
        this.conn_ = null;
      }
      if (this.secondaryConn_) {
        this.secondaryConn_.close();
        this.secondaryConn_ = null;
      }
      if (this.healthyTimeout_) {
        clearTimeout(this.healthyTimeout_);
        this.healthyTimeout_ = null;
      }
    }
  };
  var ServerActions = class {
    put(pathString, data, onComplete, hash) {
    }
    merge(pathString, data, onComplete, hash) {
    }
    /**
     * Refreshes the auth token for the current connection.
     * @param token - The authentication token
     */
    refreshAuthToken(token) {
    }
    /**
     * Refreshes the app check token for the current connection.
     * @param token The app check token
     */
    refreshAppCheckToken(token) {
    }
    onDisconnectPut(pathString, data, onComplete) {
    }
    onDisconnectMerge(pathString, data, onComplete) {
    }
    onDisconnectCancel(pathString, onComplete) {
    }
    reportStats(stats) {
    }
  };
  var EventEmitter = class {
    constructor(allowedEvents_) {
      this.allowedEvents_ = allowedEvents_;
      this.listeners_ = {};
      assert(Array.isArray(allowedEvents_) && allowedEvents_.length > 0, "Requires a non-empty array");
    }
    /**
     * To be called by derived classes to trigger events.
     */
    trigger(eventType, ...varArgs) {
      if (Array.isArray(this.listeners_[eventType])) {
        const listeners = [...this.listeners_[eventType]];
        for (let i = 0; i < listeners.length; i++) {
          listeners[i].callback.apply(listeners[i].context, varArgs);
        }
      }
    }
    on(eventType, callback, context) {
      this.validateEventType_(eventType);
      this.listeners_[eventType] = this.listeners_[eventType] || [];
      this.listeners_[eventType].push({ callback, context });
      const eventData = this.getInitialEvent(eventType);
      if (eventData) {
        callback.apply(context, eventData);
      }
    }
    off(eventType, callback, context) {
      this.validateEventType_(eventType);
      const listeners = this.listeners_[eventType] || [];
      for (let i = 0; i < listeners.length; i++) {
        if (listeners[i].callback === callback && (!context || context === listeners[i].context)) {
          listeners.splice(i, 1);
          return;
        }
      }
    }
    validateEventType_(eventType) {
      assert(this.allowedEvents_.find((et) => {
        return et === eventType;
      }), "Unknown event: " + eventType);
    }
  };
  var OnlineMonitor = class _OnlineMonitor extends EventEmitter {
    constructor() {
      super(["online"]);
      this.online_ = true;
      if (typeof window !== "undefined" && typeof window.addEventListener !== "undefined" && !isMobileCordova()) {
        window.addEventListener("online", () => {
          if (!this.online_) {
            this.online_ = true;
            this.trigger("online", true);
          }
        }, false);
        window.addEventListener("offline", () => {
          if (this.online_) {
            this.online_ = false;
            this.trigger("online", false);
          }
        }, false);
      }
    }
    static getInstance() {
      return new _OnlineMonitor();
    }
    getInitialEvent(eventType) {
      assert(eventType === "online", "Unknown event type: " + eventType);
      return [this.online_];
    }
    currentlyOnline() {
      return this.online_;
    }
  };
  var MAX_PATH_DEPTH = 32;
  var MAX_PATH_LENGTH_BYTES = 768;
  var Path = class {
    /**
     * @param pathOrString - Path string to parse, or another path, or the raw
     * tokens array
     */
    constructor(pathOrString, pieceNum) {
      if (pieceNum === void 0) {
        this.pieces_ = pathOrString.split("/");
        let copyTo = 0;
        for (let i = 0; i < this.pieces_.length; i++) {
          if (this.pieces_[i].length > 0) {
            this.pieces_[copyTo] = this.pieces_[i];
            copyTo++;
          }
        }
        this.pieces_.length = copyTo;
        this.pieceNum_ = 0;
      } else {
        this.pieces_ = pathOrString;
        this.pieceNum_ = pieceNum;
      }
    }
    toString() {
      let pathString = "";
      for (let i = this.pieceNum_; i < this.pieces_.length; i++) {
        if (this.pieces_[i] !== "") {
          pathString += "/" + this.pieces_[i];
        }
      }
      return pathString || "/";
    }
  };
  function newEmptyPath() {
    return new Path("");
  }
  function pathGetFront(path) {
    if (path.pieceNum_ >= path.pieces_.length) {
      return null;
    }
    return path.pieces_[path.pieceNum_];
  }
  function pathGetLength(path) {
    return path.pieces_.length - path.pieceNum_;
  }
  function pathPopFront(path) {
    let pieceNum = path.pieceNum_;
    if (pieceNum < path.pieces_.length) {
      pieceNum++;
    }
    return new Path(path.pieces_, pieceNum);
  }
  function pathGetBack(path) {
    if (path.pieceNum_ < path.pieces_.length) {
      return path.pieces_[path.pieces_.length - 1];
    }
    return null;
  }
  function pathToUrlEncodedString(path) {
    let pathString = "";
    for (let i = path.pieceNum_; i < path.pieces_.length; i++) {
      if (path.pieces_[i] !== "") {
        pathString += "/" + encodeURIComponent(String(path.pieces_[i]));
      }
    }
    return pathString || "/";
  }
  function pathSlice(path, begin = 0) {
    return path.pieces_.slice(path.pieceNum_ + begin);
  }
  function pathParent(path) {
    if (path.pieceNum_ >= path.pieces_.length) {
      return null;
    }
    const pieces = [];
    for (let i = path.pieceNum_; i < path.pieces_.length - 1; i++) {
      pieces.push(path.pieces_[i]);
    }
    return new Path(pieces, 0);
  }
  function pathChild(path, childPathObj) {
    const pieces = [];
    for (let i = path.pieceNum_; i < path.pieces_.length; i++) {
      pieces.push(path.pieces_[i]);
    }
    if (childPathObj instanceof Path) {
      for (let i = childPathObj.pieceNum_; i < childPathObj.pieces_.length; i++) {
        pieces.push(childPathObj.pieces_[i]);
      }
    } else {
      const childPieces = childPathObj.split("/");
      for (let i = 0; i < childPieces.length; i++) {
        if (childPieces[i].length > 0) {
          pieces.push(childPieces[i]);
        }
      }
    }
    return new Path(pieces, 0);
  }
  function pathIsEmpty(path) {
    return path.pieceNum_ >= path.pieces_.length;
  }
  function newRelativePath(outerPath, innerPath) {
    const outer = pathGetFront(outerPath), inner = pathGetFront(innerPath);
    if (outer === null) {
      return innerPath;
    } else if (outer === inner) {
      return newRelativePath(pathPopFront(outerPath), pathPopFront(innerPath));
    } else {
      throw new Error("INTERNAL ERROR: innerPath (" + innerPath + ") is not within outerPath (" + outerPath + ")");
    }
  }
  function pathCompare(left, right) {
    const leftKeys = pathSlice(left, 0);
    const rightKeys = pathSlice(right, 0);
    for (let i = 0; i < leftKeys.length && i < rightKeys.length; i++) {
      const cmp = nameCompare(leftKeys[i], rightKeys[i]);
      if (cmp !== 0) {
        return cmp;
      }
    }
    if (leftKeys.length === rightKeys.length) {
      return 0;
    }
    return leftKeys.length < rightKeys.length ? -1 : 1;
  }
  function pathEquals(path, other) {
    if (pathGetLength(path) !== pathGetLength(other)) {
      return false;
    }
    for (let i = path.pieceNum_, j = other.pieceNum_; i <= path.pieces_.length; i++, j++) {
      if (path.pieces_[i] !== other.pieces_[j]) {
        return false;
      }
    }
    return true;
  }
  function pathContains(path, other) {
    let i = path.pieceNum_;
    let j = other.pieceNum_;
    if (pathGetLength(path) > pathGetLength(other)) {
      return false;
    }
    while (i < path.pieces_.length) {
      if (path.pieces_[i] !== other.pieces_[j]) {
        return false;
      }
      ++i;
      ++j;
    }
    return true;
  }
  var ValidationPath = class {
    /**
     * @param path - Initial Path.
     * @param errorPrefix_ - Prefix for any error messages.
     */
    constructor(path, errorPrefix_) {
      this.errorPrefix_ = errorPrefix_;
      this.parts_ = pathSlice(path, 0);
      this.byteLength_ = Math.max(1, this.parts_.length);
      for (let i = 0; i < this.parts_.length; i++) {
        this.byteLength_ += stringLength(this.parts_[i]);
      }
      validationPathCheckValid(this);
    }
  };
  function validationPathPush(validationPath, child2) {
    if (validationPath.parts_.length > 0) {
      validationPath.byteLength_ += 1;
    }
    validationPath.parts_.push(child2);
    validationPath.byteLength_ += stringLength(child2);
    validationPathCheckValid(validationPath);
  }
  function validationPathPop(validationPath) {
    const last = validationPath.parts_.pop();
    validationPath.byteLength_ -= stringLength(last);
    if (validationPath.parts_.length > 0) {
      validationPath.byteLength_ -= 1;
    }
  }
  function validationPathCheckValid(validationPath) {
    if (validationPath.byteLength_ > MAX_PATH_LENGTH_BYTES) {
      throw new Error(validationPath.errorPrefix_ + "has a key path longer than " + MAX_PATH_LENGTH_BYTES + " bytes (" + validationPath.byteLength_ + ").");
    }
    if (validationPath.parts_.length > MAX_PATH_DEPTH) {
      throw new Error(validationPath.errorPrefix_ + "path specified exceeds the maximum depth that can be written (" + MAX_PATH_DEPTH + ") or object contains a cycle " + validationPathToErrorString(validationPath));
    }
  }
  function validationPathToErrorString(validationPath) {
    if (validationPath.parts_.length === 0) {
      return "";
    }
    return "in property '" + validationPath.parts_.join(".") + "'";
  }
  var VisibilityMonitor = class _VisibilityMonitor extends EventEmitter {
    constructor() {
      super(["visible"]);
      let hidden;
      let visibilityChange;
      if (typeof document !== "undefined" && typeof document.addEventListener !== "undefined") {
        if (typeof document["hidden"] !== "undefined") {
          visibilityChange = "visibilitychange";
          hidden = "hidden";
        } else if (typeof document["mozHidden"] !== "undefined") {
          visibilityChange = "mozvisibilitychange";
          hidden = "mozHidden";
        } else if (typeof document["msHidden"] !== "undefined") {
          visibilityChange = "msvisibilitychange";
          hidden = "msHidden";
        } else if (typeof document["webkitHidden"] !== "undefined") {
          visibilityChange = "webkitvisibilitychange";
          hidden = "webkitHidden";
        }
      }
      this.visible_ = true;
      if (visibilityChange) {
        document.addEventListener(visibilityChange, () => {
          const visible = !document[hidden];
          if (visible !== this.visible_) {
            this.visible_ = visible;
            this.trigger("visible", visible);
          }
        }, false);
      }
    }
    static getInstance() {
      return new _VisibilityMonitor();
    }
    getInitialEvent(eventType) {
      assert(eventType === "visible", "Unknown event type: " + eventType);
      return [this.visible_];
    }
  };
  var RECONNECT_MIN_DELAY = 1e3;
  var RECONNECT_MAX_DELAY_DEFAULT = 60 * 5 * 1e3;
  var RECONNECT_MAX_DELAY_FOR_ADMINS = 30 * 1e3;
  var RECONNECT_DELAY_MULTIPLIER = 1.3;
  var RECONNECT_DELAY_RESET_TIMEOUT = 3e4;
  var SERVER_KILL_INTERRUPT_REASON = "server_kill";
  var INVALID_TOKEN_THRESHOLD = 3;
  var PersistentConnection = class _PersistentConnection extends ServerActions {
    /**
     * @param repoInfo_ - Data about the namespace we are connecting to
     * @param applicationId_ - The Firebase App ID for this project
     * @param onDataUpdate_ - A callback for new data from the server
     */
    constructor(repoInfo_, applicationId_, onDataUpdate_, onConnectStatus_, onServerInfoUpdate_, authTokenProvider_, appCheckTokenProvider_, authOverride_) {
      super();
      this.repoInfo_ = repoInfo_;
      this.applicationId_ = applicationId_;
      this.onDataUpdate_ = onDataUpdate_;
      this.onConnectStatus_ = onConnectStatus_;
      this.onServerInfoUpdate_ = onServerInfoUpdate_;
      this.authTokenProvider_ = authTokenProvider_;
      this.appCheckTokenProvider_ = appCheckTokenProvider_;
      this.authOverride_ = authOverride_;
      this.id = _PersistentConnection.nextPersistentConnectionId_++;
      this.log_ = logWrapper("p:" + this.id + ":");
      this.interruptReasons_ = {};
      this.listens = /* @__PURE__ */ new Map();
      this.outstandingPuts_ = [];
      this.outstandingGets_ = [];
      this.outstandingPutCount_ = 0;
      this.outstandingGetCount_ = 0;
      this.onDisconnectRequestQueue_ = [];
      this.connected_ = false;
      this.reconnectDelay_ = RECONNECT_MIN_DELAY;
      this.maxReconnectDelay_ = RECONNECT_MAX_DELAY_DEFAULT;
      this.securityDebugCallback_ = null;
      this.lastSessionId = null;
      this.establishConnectionTimer_ = null;
      this.visible_ = false;
      this.requestCBHash_ = {};
      this.requestNumber_ = 0;
      this.realtime_ = null;
      this.authToken_ = null;
      this.appCheckToken_ = null;
      this.forceTokenRefresh_ = false;
      this.invalidAuthTokenCount_ = 0;
      this.invalidAppCheckTokenCount_ = 0;
      this.firstConnection_ = true;
      this.lastConnectionAttemptTime_ = null;
      this.lastConnectionEstablishedTime_ = null;
      if (authOverride_ && !isNodeSdk()) {
        throw new Error("Auth override specified in options, but not supported on non Node.js platforms");
      }
      VisibilityMonitor.getInstance().on("visible", this.onVisible_, this);
      if (repoInfo_.host.indexOf("fblocal") === -1) {
        OnlineMonitor.getInstance().on("online", this.onOnline_, this);
      }
    }
    sendRequest(action, body, onResponse) {
      const curReqNum = ++this.requestNumber_;
      const msg = { r: curReqNum, a: action, b: body };
      this.log_(stringify(msg));
      assert(this.connected_, "sendRequest call when we're not connected not allowed.");
      this.realtime_.sendRequest(msg);
      if (onResponse) {
        this.requestCBHash_[curReqNum] = onResponse;
      }
    }
    get(query2) {
      this.initConnection_();
      const deferred = new Deferred();
      const request = {
        p: query2._path.toString(),
        q: query2._queryObject
      };
      const outstandingGet = {
        action: "g",
        request,
        onComplete: (message) => {
          const payload = message["d"];
          if (message["s"] === "ok") {
            deferred.resolve(payload);
          } else {
            deferred.reject(payload);
          }
        }
      };
      this.outstandingGets_.push(outstandingGet);
      this.outstandingGetCount_++;
      const index = this.outstandingGets_.length - 1;
      if (this.connected_) {
        this.sendGet_(index);
      }
      return deferred.promise;
    }
    listen(query2, currentHashFn, tag, onComplete) {
      this.initConnection_();
      const queryId = query2._queryIdentifier;
      const pathString = query2._path.toString();
      this.log_("Listen called for " + pathString + " " + queryId);
      if (!this.listens.has(pathString)) {
        this.listens.set(pathString, /* @__PURE__ */ new Map());
      }
      assert(query2._queryParams.isDefault() || !query2._queryParams.loadsAllData(), "listen() called for non-default but complete query");
      assert(!this.listens.get(pathString).has(queryId), `listen() called twice for same path/queryId.`);
      const listenSpec = {
        onComplete,
        hashFn: currentHashFn,
        query: query2,
        tag
      };
      this.listens.get(pathString).set(queryId, listenSpec);
      if (this.connected_) {
        this.sendListen_(listenSpec);
      }
    }
    sendGet_(index) {
      const get2 = this.outstandingGets_[index];
      this.sendRequest("g", get2.request, (message) => {
        delete this.outstandingGets_[index];
        this.outstandingGetCount_--;
        if (this.outstandingGetCount_ === 0) {
          this.outstandingGets_ = [];
        }
        if (get2.onComplete) {
          get2.onComplete(message);
        }
      });
    }
    sendListen_(listenSpec) {
      const query2 = listenSpec.query;
      const pathString = query2._path.toString();
      const queryId = query2._queryIdentifier;
      this.log_("Listen on " + pathString + " for " + queryId);
      const req = {
        /*path*/
        p: pathString
      };
      const action = "q";
      if (listenSpec.tag) {
        req["q"] = query2._queryObject;
        req["t"] = listenSpec.tag;
      }
      req[
        /*hash*/
        "h"
      ] = listenSpec.hashFn();
      this.sendRequest(action, req, (message) => {
        const payload = message[
          /*data*/
          "d"
        ];
        const status = message[
          /*status*/
          "s"
        ];
        _PersistentConnection.warnOnListenWarnings_(payload, query2);
        const currentListenSpec = this.listens.get(pathString) && this.listens.get(pathString).get(queryId);
        if (currentListenSpec === listenSpec) {
          this.log_("listen response", message);
          if (status !== "ok") {
            this.removeListen_(pathString, queryId);
          }
          if (listenSpec.onComplete) {
            listenSpec.onComplete(status, payload);
          }
        }
      });
    }
    static warnOnListenWarnings_(payload, query2) {
      if (payload && typeof payload === "object" && contains(payload, "w")) {
        const warnings = safeGet(payload, "w");
        if (Array.isArray(warnings) && ~warnings.indexOf("no_index")) {
          const indexSpec = '".indexOn": "' + query2._queryParams.getIndex().toString() + '"';
          const indexPath = query2._path.toString();
          warn(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${indexSpec} at ${indexPath} to your security rules for better performance.`);
        }
      }
    }
    refreshAuthToken(token) {
      this.authToken_ = token;
      this.log_("Auth token refreshed");
      if (this.authToken_) {
        this.tryAuth();
      } else {
        if (this.connected_) {
          this.sendRequest("unauth", {}, () => {
          });
        }
      }
      this.reduceReconnectDelayIfAdminCredential_(token);
    }
    reduceReconnectDelayIfAdminCredential_(credential) {
      const isFirebaseSecret = credential && credential.length === 40;
      if (isFirebaseSecret || isAdmin(credential)) {
        this.log_("Admin auth credential detected.  Reducing max reconnect time.");
        this.maxReconnectDelay_ = RECONNECT_MAX_DELAY_FOR_ADMINS;
      }
    }
    refreshAppCheckToken(token) {
      this.appCheckToken_ = token;
      this.log_("App check token refreshed");
      if (this.appCheckToken_) {
        this.tryAppCheck();
      } else {
        if (this.connected_) {
          this.sendRequest("unappeck", {}, () => {
          });
        }
      }
    }
    /**
     * Attempts to authenticate with the given credentials. If the authentication attempt fails, it's triggered like
     * a auth revoked (the connection is closed).
     */
    tryAuth() {
      if (this.connected_ && this.authToken_) {
        const token = this.authToken_;
        const authMethod = isValidFormat(token) ? "auth" : "gauth";
        const requestData = { cred: token };
        if (this.authOverride_ === null) {
          requestData["noauth"] = true;
        } else if (typeof this.authOverride_ === "object") {
          requestData["authvar"] = this.authOverride_;
        }
        this.sendRequest(authMethod, requestData, (res) => {
          const status = res[
            /*status*/
            "s"
          ];
          const data = res[
            /*data*/
            "d"
          ] || "error";
          if (this.authToken_ === token) {
            if (status === "ok") {
              this.invalidAuthTokenCount_ = 0;
            } else {
              this.onAuthRevoked_(status, data);
            }
          }
        });
      }
    }
    /**
     * Attempts to authenticate with the given token. If the authentication
     * attempt fails, it's triggered like the token was revoked (the connection is
     * closed).
     */
    tryAppCheck() {
      if (this.connected_ && this.appCheckToken_) {
        this.sendRequest("appcheck", { "token": this.appCheckToken_ }, (res) => {
          const status = res[
            /*status*/
            "s"
          ];
          const data = res[
            /*data*/
            "d"
          ] || "error";
          if (status === "ok") {
            this.invalidAppCheckTokenCount_ = 0;
          } else {
            this.onAppCheckRevoked_(status, data);
          }
        });
      }
    }
    /**
     * @inheritDoc
     */
    unlisten(query2, tag) {
      const pathString = query2._path.toString();
      const queryId = query2._queryIdentifier;
      this.log_("Unlisten called for " + pathString + " " + queryId);
      assert(query2._queryParams.isDefault() || !query2._queryParams.loadsAllData(), "unlisten() called for non-default but complete query");
      const listen = this.removeListen_(pathString, queryId);
      if (listen && this.connected_) {
        this.sendUnlisten_(pathString, queryId, query2._queryObject, tag);
      }
    }
    sendUnlisten_(pathString, queryId, queryObj, tag) {
      this.log_("Unlisten on " + pathString + " for " + queryId);
      const req = {
        /*path*/
        p: pathString
      };
      const action = "n";
      if (tag) {
        req["q"] = queryObj;
        req["t"] = tag;
      }
      this.sendRequest(action, req);
    }
    onDisconnectPut(pathString, data, onComplete) {
      this.initConnection_();
      if (this.connected_) {
        this.sendOnDisconnect_("o", pathString, data, onComplete);
      } else {
        this.onDisconnectRequestQueue_.push({
          pathString,
          action: "o",
          data,
          onComplete
        });
      }
    }
    onDisconnectMerge(pathString, data, onComplete) {
      this.initConnection_();
      if (this.connected_) {
        this.sendOnDisconnect_("om", pathString, data, onComplete);
      } else {
        this.onDisconnectRequestQueue_.push({
          pathString,
          action: "om",
          data,
          onComplete
        });
      }
    }
    onDisconnectCancel(pathString, onComplete) {
      this.initConnection_();
      if (this.connected_) {
        this.sendOnDisconnect_("oc", pathString, null, onComplete);
      } else {
        this.onDisconnectRequestQueue_.push({
          pathString,
          action: "oc",
          data: null,
          onComplete
        });
      }
    }
    sendOnDisconnect_(action, pathString, data, onComplete) {
      const request = {
        /*path*/
        p: pathString,
        /*data*/
        d: data
      };
      this.log_("onDisconnect " + action, request);
      this.sendRequest(action, request, (response) => {
        if (onComplete) {
          setTimeout(() => {
            onComplete(response[
              /*status*/
              "s"
            ], response[
              /* data */
              "d"
            ]);
          }, Math.floor(0));
        }
      });
    }
    put(pathString, data, onComplete, hash) {
      this.putInternal("p", pathString, data, onComplete, hash);
    }
    merge(pathString, data, onComplete, hash) {
      this.putInternal("m", pathString, data, onComplete, hash);
    }
    putInternal(action, pathString, data, onComplete, hash) {
      this.initConnection_();
      const request = {
        /*path*/
        p: pathString,
        /*data*/
        d: data
      };
      if (hash !== void 0) {
        request[
          /*hash*/
          "h"
        ] = hash;
      }
      this.outstandingPuts_.push({
        action,
        request,
        onComplete
      });
      this.outstandingPutCount_++;
      const index = this.outstandingPuts_.length - 1;
      if (this.connected_) {
        this.sendPut_(index);
      } else {
        this.log_("Buffering put: " + pathString);
      }
    }
    sendPut_(index) {
      const action = this.outstandingPuts_[index].action;
      const request = this.outstandingPuts_[index].request;
      const onComplete = this.outstandingPuts_[index].onComplete;
      this.outstandingPuts_[index].queued = this.connected_;
      this.sendRequest(action, request, (message) => {
        this.log_(action + " response", message);
        delete this.outstandingPuts_[index];
        this.outstandingPutCount_--;
        if (this.outstandingPutCount_ === 0) {
          this.outstandingPuts_ = [];
        }
        if (onComplete) {
          onComplete(message[
            /*status*/
            "s"
          ], message[
            /* data */
            "d"
          ]);
        }
      });
    }
    reportStats(stats) {
      if (this.connected_) {
        const request = {
          /*counters*/
          c: stats
        };
        this.log_("reportStats", request);
        this.sendRequest(
          /*stats*/
          "s",
          request,
          (result) => {
            const status = result[
              /*status*/
              "s"
            ];
            if (status !== "ok") {
              const errorReason = result[
                /* data */
                "d"
              ];
              this.log_("reportStats", "Error sending stats: " + errorReason);
            }
          }
        );
      }
    }
    onDataMessage_(message) {
      if ("r" in message) {
        this.log_("from server: " + stringify(message));
        const reqNum = message["r"];
        const onResponse = this.requestCBHash_[reqNum];
        if (onResponse) {
          delete this.requestCBHash_[reqNum];
          onResponse(message[
            /*body*/
            "b"
          ]);
        }
      } else if ("error" in message) {
        throw "A server-side error has occurred: " + message["error"];
      } else if ("a" in message) {
        this.onDataPush_(message["a"], message["b"]);
      }
    }
    onDataPush_(action, body) {
      this.log_("handleServerMessage", action, body);
      if (action === "d") {
        this.onDataUpdate_(
          body[
            /*path*/
            "p"
          ],
          body[
            /*data*/
            "d"
          ],
          /*isMerge*/
          false,
          body["t"]
        );
      } else if (action === "m") {
        this.onDataUpdate_(
          body[
            /*path*/
            "p"
          ],
          body[
            /*data*/
            "d"
          ],
          /*isMerge=*/
          true,
          body["t"]
        );
      } else if (action === "c") {
        this.onListenRevoked_(body[
          /*path*/
          "p"
        ], body[
          /*query*/
          "q"
        ]);
      } else if (action === "ac") {
        this.onAuthRevoked_(body[
          /*status code*/
          "s"
        ], body[
          /* explanation */
          "d"
        ]);
      } else if (action === "apc") {
        this.onAppCheckRevoked_(body[
          /*status code*/
          "s"
        ], body[
          /* explanation */
          "d"
        ]);
      } else if (action === "sd") {
        this.onSecurityDebugPacket_(body);
      } else {
        error("Unrecognized action received from server: " + stringify(action) + "\nAre you using the latest client?");
      }
    }
    onReady_(timestamp, sessionId) {
      this.log_("connection ready");
      this.connected_ = true;
      this.lastConnectionEstablishedTime_ = (/* @__PURE__ */ new Date()).getTime();
      this.handleTimestamp_(timestamp);
      this.lastSessionId = sessionId;
      if (this.firstConnection_) {
        this.sendConnectStats_();
      }
      this.restoreState_();
      this.firstConnection_ = false;
      this.onConnectStatus_(true);
    }
    scheduleConnect_(timeout) {
      assert(!this.realtime_, "Scheduling a connect when we're already connected/ing?");
      if (this.establishConnectionTimer_) {
        clearTimeout(this.establishConnectionTimer_);
      }
      this.establishConnectionTimer_ = setTimeout(() => {
        this.establishConnectionTimer_ = null;
        this.establishConnection_();
      }, Math.floor(timeout));
    }
    initConnection_() {
      if (!this.realtime_ && this.firstConnection_) {
        this.scheduleConnect_(0);
      }
    }
    onVisible_(visible) {
      if (visible && !this.visible_ && this.reconnectDelay_ === this.maxReconnectDelay_) {
        this.log_("Window became visible.  Reducing delay.");
        this.reconnectDelay_ = RECONNECT_MIN_DELAY;
        if (!this.realtime_) {
          this.scheduleConnect_(0);
        }
      }
      this.visible_ = visible;
    }
    onOnline_(online) {
      if (online) {
        this.log_("Browser went online.");
        this.reconnectDelay_ = RECONNECT_MIN_DELAY;
        if (!this.realtime_) {
          this.scheduleConnect_(0);
        }
      } else {
        this.log_("Browser went offline.  Killing connection.");
        if (this.realtime_) {
          this.realtime_.close();
        }
      }
    }
    onRealtimeDisconnect_() {
      this.log_("data client disconnected");
      this.connected_ = false;
      this.realtime_ = null;
      this.cancelSentTransactions_();
      this.requestCBHash_ = {};
      if (this.shouldReconnect_()) {
        if (!this.visible_) {
          this.log_("Window isn't visible.  Delaying reconnect.");
          this.reconnectDelay_ = this.maxReconnectDelay_;
          this.lastConnectionAttemptTime_ = (/* @__PURE__ */ new Date()).getTime();
        } else if (this.lastConnectionEstablishedTime_) {
          const timeSinceLastConnectSucceeded = (/* @__PURE__ */ new Date()).getTime() - this.lastConnectionEstablishedTime_;
          if (timeSinceLastConnectSucceeded > RECONNECT_DELAY_RESET_TIMEOUT) {
            this.reconnectDelay_ = RECONNECT_MIN_DELAY;
          }
          this.lastConnectionEstablishedTime_ = null;
        }
        const timeSinceLastConnectAttempt = (/* @__PURE__ */ new Date()).getTime() - this.lastConnectionAttemptTime_;
        let reconnectDelay = Math.max(0, this.reconnectDelay_ - timeSinceLastConnectAttempt);
        reconnectDelay = Math.random() * reconnectDelay;
        this.log_("Trying to reconnect in " + reconnectDelay + "ms");
        this.scheduleConnect_(reconnectDelay);
        this.reconnectDelay_ = Math.min(this.maxReconnectDelay_, this.reconnectDelay_ * RECONNECT_DELAY_MULTIPLIER);
      }
      this.onConnectStatus_(false);
    }
    async establishConnection_() {
      if (this.shouldReconnect_()) {
        this.log_("Making a connection attempt");
        this.lastConnectionAttemptTime_ = (/* @__PURE__ */ new Date()).getTime();
        this.lastConnectionEstablishedTime_ = null;
        const onDataMessage = this.onDataMessage_.bind(this);
        const onReady = this.onReady_.bind(this);
        const onDisconnect2 = this.onRealtimeDisconnect_.bind(this);
        const connId = this.id + ":" + _PersistentConnection.nextConnectionId_++;
        const lastSessionId = this.lastSessionId;
        let canceled = false;
        let connection = null;
        const closeFn = function() {
          if (connection) {
            connection.close();
          } else {
            canceled = true;
            onDisconnect2();
          }
        };
        const sendRequestFn = function(msg) {
          assert(connection, "sendRequest call when we're not connected not allowed.");
          connection.sendRequest(msg);
        };
        this.realtime_ = {
          close: closeFn,
          sendRequest: sendRequestFn
        };
        const forceRefresh = this.forceTokenRefresh_;
        this.forceTokenRefresh_ = false;
        try {
          const [authToken, appCheckToken] = await Promise.all([
            this.authTokenProvider_.getToken(forceRefresh),
            this.appCheckTokenProvider_.getToken(forceRefresh)
          ]);
          if (!canceled) {
            log("getToken() completed. Creating connection.");
            this.authToken_ = authToken && authToken.accessToken;
            this.appCheckToken_ = appCheckToken && appCheckToken.token;
            connection = new Connection(
              connId,
              this.repoInfo_,
              this.applicationId_,
              this.appCheckToken_,
              this.authToken_,
              onDataMessage,
              onReady,
              onDisconnect2,
              /* onKill= */
              (reason) => {
                warn(reason + " (" + this.repoInfo_.toString() + ")");
                this.interrupt(SERVER_KILL_INTERRUPT_REASON);
              },
              lastSessionId
            );
          } else {
            log("getToken() completed but was canceled");
          }
        } catch (error2) {
          this.log_("Failed to get token: " + error2);
          if (!canceled) {
            if (this.repoInfo_.nodeAdmin) {
              warn(error2);
            }
            closeFn();
          }
        }
      }
    }
    interrupt(reason) {
      log("Interrupting connection for reason: " + reason);
      this.interruptReasons_[reason] = true;
      if (this.realtime_) {
        this.realtime_.close();
      } else {
        if (this.establishConnectionTimer_) {
          clearTimeout(this.establishConnectionTimer_);
          this.establishConnectionTimer_ = null;
        }
        if (this.connected_) {
          this.onRealtimeDisconnect_();
        }
      }
    }
    resume(reason) {
      log("Resuming connection for reason: " + reason);
      delete this.interruptReasons_[reason];
      if (isEmpty(this.interruptReasons_)) {
        this.reconnectDelay_ = RECONNECT_MIN_DELAY;
        if (!this.realtime_) {
          this.scheduleConnect_(0);
        }
      }
    }
    handleTimestamp_(timestamp) {
      const delta = timestamp - (/* @__PURE__ */ new Date()).getTime();
      this.onServerInfoUpdate_({ serverTimeOffset: delta });
    }
    cancelSentTransactions_() {
      for (let i = 0; i < this.outstandingPuts_.length; i++) {
        const put = this.outstandingPuts_[i];
        if (put && /*hash*/
        "h" in put.request && put.queued) {
          if (put.onComplete) {
            put.onComplete("disconnect");
          }
          delete this.outstandingPuts_[i];
          this.outstandingPutCount_--;
        }
      }
      if (this.outstandingPutCount_ === 0) {
        this.outstandingPuts_ = [];
      }
    }
    onListenRevoked_(pathString, query2) {
      let queryId;
      if (!query2) {
        queryId = "default";
      } else {
        queryId = query2.map((q) => ObjectToUniqueKey(q)).join("$");
      }
      const listen = this.removeListen_(pathString, queryId);
      if (listen && listen.onComplete) {
        listen.onComplete("permission_denied");
      }
    }
    removeListen_(pathString, queryId) {
      const normalizedPathString = new Path(pathString).toString();
      let listen;
      if (this.listens.has(normalizedPathString)) {
        const map2 = this.listens.get(normalizedPathString);
        listen = map2.get(queryId);
        map2.delete(queryId);
        if (map2.size === 0) {
          this.listens.delete(normalizedPathString);
        }
      } else {
        listen = void 0;
      }
      return listen;
    }
    onAuthRevoked_(statusCode, explanation) {
      log("Auth token revoked: " + statusCode + "/" + explanation);
      this.authToken_ = null;
      this.forceTokenRefresh_ = true;
      this.realtime_.close();
      if (statusCode === "invalid_token" || statusCode === "permission_denied") {
        this.invalidAuthTokenCount_++;
        if (this.invalidAuthTokenCount_ >= INVALID_TOKEN_THRESHOLD) {
          this.reconnectDelay_ = RECONNECT_MAX_DELAY_FOR_ADMINS;
          this.authTokenProvider_.notifyForInvalidToken();
        }
      }
    }
    onAppCheckRevoked_(statusCode, explanation) {
      log("App check token revoked: " + statusCode + "/" + explanation);
      this.appCheckToken_ = null;
      this.forceTokenRefresh_ = true;
      if (statusCode === "invalid_token" || statusCode === "permission_denied") {
        this.invalidAppCheckTokenCount_++;
        if (this.invalidAppCheckTokenCount_ >= INVALID_TOKEN_THRESHOLD) {
          this.appCheckTokenProvider_.notifyForInvalidToken();
        }
      }
    }
    onSecurityDebugPacket_(body) {
      if (this.securityDebugCallback_) {
        this.securityDebugCallback_(body);
      } else {
        if ("msg" in body) {
          console.log("FIREBASE: " + body["msg"].replace("\n", "\nFIREBASE: "));
        }
      }
    }
    restoreState_() {
      this.tryAuth();
      this.tryAppCheck();
      for (const queries of this.listens.values()) {
        for (const listenSpec of queries.values()) {
          this.sendListen_(listenSpec);
        }
      }
      for (let i = 0; i < this.outstandingPuts_.length; i++) {
        if (this.outstandingPuts_[i]) {
          this.sendPut_(i);
        }
      }
      while (this.onDisconnectRequestQueue_.length) {
        const request = this.onDisconnectRequestQueue_.shift();
        this.sendOnDisconnect_(request.action, request.pathString, request.data, request.onComplete);
      }
      for (let i = 0; i < this.outstandingGets_.length; i++) {
        if (this.outstandingGets_[i]) {
          this.sendGet_(i);
        }
      }
    }
    /**
     * Sends client stats for first connection
     */
    sendConnectStats_() {
      const stats = {};
      let clientName = "js";
      if (isNodeSdk()) {
        if (this.repoInfo_.nodeAdmin) {
          clientName = "admin_node";
        } else {
          clientName = "node";
        }
      }
      stats["sdk." + clientName + "." + SDK_VERSION2.replace(/\./g, "-")] = 1;
      if (isMobileCordova()) {
        stats["framework.cordova"] = 1;
      } else if (isReactNative()) {
        stats["framework.reactnative"] = 1;
      }
      this.reportStats(stats);
    }
    shouldReconnect_() {
      const online = OnlineMonitor.getInstance().currentlyOnline();
      return isEmpty(this.interruptReasons_) && online;
    }
  };
  PersistentConnection.nextPersistentConnectionId_ = 0;
  PersistentConnection.nextConnectionId_ = 0;
  var NamedNode = class _NamedNode {
    constructor(name5, node) {
      this.name = name5;
      this.node = node;
    }
    static Wrap(name5, node) {
      return new _NamedNode(name5, node);
    }
  };
  var Index = class {
    /**
     * @returns A standalone comparison function for
     * this index
     */
    getCompare() {
      return this.compare.bind(this);
    }
    /**
     * Given a before and after value for a node, determine if the indexed value has changed. Even if they are different,
     * it's possible that the changes are isolated to parts of the snapshot that are not indexed.
     *
     *
     * @returns True if the portion of the snapshot being indexed changed between oldNode and newNode
     */
    indexedValueChanged(oldNode, newNode) {
      const oldWrapped = new NamedNode(MIN_NAME, oldNode);
      const newWrapped = new NamedNode(MIN_NAME, newNode);
      return this.compare(oldWrapped, newWrapped) !== 0;
    }
    /**
     * @returns a node wrapper that will sort equal to or less than
     * any other node wrapper, using this index
     */
    minPost() {
      return NamedNode.MIN;
    }
  };
  var __EMPTY_NODE;
  var KeyIndex = class extends Index {
    static get __EMPTY_NODE() {
      return __EMPTY_NODE;
    }
    static set __EMPTY_NODE(val) {
      __EMPTY_NODE = val;
    }
    compare(a, b) {
      return nameCompare(a.name, b.name);
    }
    isDefinedOn(node) {
      throw assertionError("KeyIndex.isDefinedOn not expected to be called.");
    }
    indexedValueChanged(oldNode, newNode) {
      return false;
    }
    minPost() {
      return NamedNode.MIN;
    }
    maxPost() {
      return new NamedNode(MAX_NAME, __EMPTY_NODE);
    }
    makePost(indexValue, name5) {
      assert(typeof indexValue === "string", "KeyIndex indexValue must always be a string.");
      return new NamedNode(indexValue, __EMPTY_NODE);
    }
    /**
     * @returns String representation for inclusion in a query spec
     */
    toString() {
      return ".key";
    }
  };
  var KEY_INDEX = new KeyIndex();
  var SortedMapIterator = class {
    /**
     * @param node - Node to iterate.
     * @param isReverse_ - Whether or not to iterate in reverse
     */
    constructor(node, startKey, comparator, isReverse_, resultGenerator_ = null) {
      this.isReverse_ = isReverse_;
      this.resultGenerator_ = resultGenerator_;
      this.nodeStack_ = [];
      let cmp = 1;
      while (!node.isEmpty()) {
        node = node;
        cmp = startKey ? comparator(node.key, startKey) : 1;
        if (isReverse_) {
          cmp *= -1;
        }
        if (cmp < 0) {
          if (this.isReverse_) {
            node = node.left;
          } else {
            node = node.right;
          }
        } else if (cmp === 0) {
          this.nodeStack_.push(node);
          break;
        } else {
          this.nodeStack_.push(node);
          if (this.isReverse_) {
            node = node.right;
          } else {
            node = node.left;
          }
        }
      }
    }
    getNext() {
      if (this.nodeStack_.length === 0) {
        return null;
      }
      let node = this.nodeStack_.pop();
      let result;
      if (this.resultGenerator_) {
        result = this.resultGenerator_(node.key, node.value);
      } else {
        result = { key: node.key, value: node.value };
      }
      if (this.isReverse_) {
        node = node.left;
        while (!node.isEmpty()) {
          this.nodeStack_.push(node);
          node = node.right;
        }
      } else {
        node = node.right;
        while (!node.isEmpty()) {
          this.nodeStack_.push(node);
          node = node.left;
        }
      }
      return result;
    }
    hasNext() {
      return this.nodeStack_.length > 0;
    }
    peek() {
      if (this.nodeStack_.length === 0) {
        return null;
      }
      const node = this.nodeStack_[this.nodeStack_.length - 1];
      if (this.resultGenerator_) {
        return this.resultGenerator_(node.key, node.value);
      } else {
        return { key: node.key, value: node.value };
      }
    }
  };
  var LLRBNode = class _LLRBNode {
    /**
     * @param key - Key associated with this node.
     * @param value - Value associated with this node.
     * @param color - Whether this node is red.
     * @param left - Left child.
     * @param right - Right child.
     */
    constructor(key, value, color, left, right) {
      this.key = key;
      this.value = value;
      this.color = color != null ? color : _LLRBNode.RED;
      this.left = left != null ? left : SortedMap.EMPTY_NODE;
      this.right = right != null ? right : SortedMap.EMPTY_NODE;
    }
    /**
     * Returns a copy of the current node, optionally replacing pieces of it.
     *
     * @param key - New key for the node, or null.
     * @param value - New value for the node, or null.
     * @param color - New color for the node, or null.
     * @param left - New left child for the node, or null.
     * @param right - New right child for the node, or null.
     * @returns The node copy.
     */
    copy(key, value, color, left, right) {
      return new _LLRBNode(key != null ? key : this.key, value != null ? value : this.value, color != null ? color : this.color, left != null ? left : this.left, right != null ? right : this.right);
    }
    /**
     * @returns The total number of nodes in the tree.
     */
    count() {
      return this.left.count() + 1 + this.right.count();
    }
    /**
     * @returns True if the tree is empty.
     */
    isEmpty() {
      return false;
    }
    /**
     * Traverses the tree in key order and calls the specified action function
     * for each node.
     *
     * @param action - Callback function to be called for each
     *   node.  If it returns true, traversal is aborted.
     * @returns The first truthy value returned by action, or the last falsey
     *   value returned by action
     */
    inorderTraversal(action) {
      return this.left.inorderTraversal(action) || !!action(this.key, this.value) || this.right.inorderTraversal(action);
    }
    /**
     * Traverses the tree in reverse key order and calls the specified action function
     * for each node.
     *
     * @param action - Callback function to be called for each
     * node.  If it returns true, traversal is aborted.
     * @returns True if traversal was aborted.
     */
    reverseTraversal(action) {
      return this.right.reverseTraversal(action) || action(this.key, this.value) || this.left.reverseTraversal(action);
    }
    /**
     * @returns The minimum node in the tree.
     */
    min_() {
      if (this.left.isEmpty()) {
        return this;
      } else {
        return this.left.min_();
      }
    }
    /**
     * @returns The maximum key in the tree.
     */
    minKey() {
      return this.min_().key;
    }
    /**
     * @returns The maximum key in the tree.
     */
    maxKey() {
      if (this.right.isEmpty()) {
        return this.key;
      } else {
        return this.right.maxKey();
      }
    }
    /**
     * @param key - Key to insert.
     * @param value - Value to insert.
     * @param comparator - Comparator.
     * @returns New tree, with the key/value added.
     */
    insert(key, value, comparator) {
      let n = this;
      const cmp = comparator(key, n.key);
      if (cmp < 0) {
        n = n.copy(null, null, null, n.left.insert(key, value, comparator), null);
      } else if (cmp === 0) {
        n = n.copy(null, value, null, null, null);
      } else {
        n = n.copy(null, null, null, null, n.right.insert(key, value, comparator));
      }
      return n.fixUp_();
    }
    /**
     * @returns New tree, with the minimum key removed.
     */
    removeMin_() {
      if (this.left.isEmpty()) {
        return SortedMap.EMPTY_NODE;
      }
      let n = this;
      if (!n.left.isRed_() && !n.left.left.isRed_()) {
        n = n.moveRedLeft_();
      }
      n = n.copy(null, null, null, n.left.removeMin_(), null);
      return n.fixUp_();
    }
    /**
     * @param key - The key of the item to remove.
     * @param comparator - Comparator.
     * @returns New tree, with the specified item removed.
     */
    remove(key, comparator) {
      let n, smallest;
      n = this;
      if (comparator(key, n.key) < 0) {
        if (!n.left.isEmpty() && !n.left.isRed_() && !n.left.left.isRed_()) {
          n = n.moveRedLeft_();
        }
        n = n.copy(null, null, null, n.left.remove(key, comparator), null);
      } else {
        if (n.left.isRed_()) {
          n = n.rotateRight_();
        }
        if (!n.right.isEmpty() && !n.right.isRed_() && !n.right.left.isRed_()) {
          n = n.moveRedRight_();
        }
        if (comparator(key, n.key) === 0) {
          if (n.right.isEmpty()) {
            return SortedMap.EMPTY_NODE;
          } else {
            smallest = n.right.min_();
            n = n.copy(smallest.key, smallest.value, null, null, n.right.removeMin_());
          }
        }
        n = n.copy(null, null, null, null, n.right.remove(key, comparator));
      }
      return n.fixUp_();
    }
    /**
     * @returns Whether this is a RED node.
     */
    isRed_() {
      return this.color;
    }
    /**
     * @returns New tree after performing any needed rotations.
     */
    fixUp_() {
      let n = this;
      if (n.right.isRed_() && !n.left.isRed_()) {
        n = n.rotateLeft_();
      }
      if (n.left.isRed_() && n.left.left.isRed_()) {
        n = n.rotateRight_();
      }
      if (n.left.isRed_() && n.right.isRed_()) {
        n = n.colorFlip_();
      }
      return n;
    }
    /**
     * @returns New tree, after moveRedLeft.
     */
    moveRedLeft_() {
      let n = this.colorFlip_();
      if (n.right.left.isRed_()) {
        n = n.copy(null, null, null, null, n.right.rotateRight_());
        n = n.rotateLeft_();
        n = n.colorFlip_();
      }
      return n;
    }
    /**
     * @returns New tree, after moveRedRight.
     */
    moveRedRight_() {
      let n = this.colorFlip_();
      if (n.left.left.isRed_()) {
        n = n.rotateRight_();
        n = n.colorFlip_();
      }
      return n;
    }
    /**
     * @returns New tree, after rotateLeft.
     */
    rotateLeft_() {
      const nl = this.copy(null, null, _LLRBNode.RED, null, this.right.left);
      return this.right.copy(null, null, this.color, nl, null);
    }
    /**
     * @returns New tree, after rotateRight.
     */
    rotateRight_() {
      const nr = this.copy(null, null, _LLRBNode.RED, this.left.right, null);
      return this.left.copy(null, null, this.color, null, nr);
    }
    /**
     * @returns Newt ree, after colorFlip.
     */
    colorFlip_() {
      const left = this.left.copy(null, null, !this.left.color, null, null);
      const right = this.right.copy(null, null, !this.right.color, null, null);
      return this.copy(null, null, !this.color, left, right);
    }
    /**
     * For testing.
     *
     * @returns True if all is well.
     */
    checkMaxDepth_() {
      const blackDepth = this.check_();
      return Math.pow(2, blackDepth) <= this.count() + 1;
    }
    check_() {
      if (this.isRed_() && this.left.isRed_()) {
        throw new Error("Red node has red child(" + this.key + "," + this.value + ")");
      }
      if (this.right.isRed_()) {
        throw new Error("Right child of (" + this.key + "," + this.value + ") is red");
      }
      const blackDepth = this.left.check_();
      if (blackDepth !== this.right.check_()) {
        throw new Error("Black depths differ");
      } else {
        return blackDepth + (this.isRed_() ? 0 : 1);
      }
    }
  };
  LLRBNode.RED = true;
  LLRBNode.BLACK = false;
  var LLRBEmptyNode = class {
    /**
     * Returns a copy of the current node.
     *
     * @returns The node copy.
     */
    copy(key, value, color, left, right) {
      return this;
    }
    /**
     * Returns a copy of the tree, with the specified key/value added.
     *
     * @param key - Key to be added.
     * @param value - Value to be added.
     * @param comparator - Comparator.
     * @returns New tree, with item added.
     */
    insert(key, value, comparator) {
      return new LLRBNode(key, value, null);
    }
    /**
     * Returns a copy of the tree, with the specified key removed.
     *
     * @param key - The key to remove.
     * @param comparator - Comparator.
     * @returns New tree, with item removed.
     */
    remove(key, comparator) {
      return this;
    }
    /**
     * @returns The total number of nodes in the tree.
     */
    count() {
      return 0;
    }
    /**
     * @returns True if the tree is empty.
     */
    isEmpty() {
      return true;
    }
    /**
     * Traverses the tree in key order and calls the specified action function
     * for each node.
     *
     * @param action - Callback function to be called for each
     * node.  If it returns true, traversal is aborted.
     * @returns True if traversal was aborted.
     */
    inorderTraversal(action) {
      return false;
    }
    /**
     * Traverses the tree in reverse key order and calls the specified action function
     * for each node.
     *
     * @param action - Callback function to be called for each
     * node.  If it returns true, traversal is aborted.
     * @returns True if traversal was aborted.
     */
    reverseTraversal(action) {
      return false;
    }
    minKey() {
      return null;
    }
    maxKey() {
      return null;
    }
    check_() {
      return 0;
    }
    /**
     * @returns Whether this node is red.
     */
    isRed_() {
      return false;
    }
  };
  var SortedMap = class _SortedMap {
    /**
     * @param comparator_ - Key comparator.
     * @param root_ - Optional root node for the map.
     */
    constructor(comparator_, root_ = _SortedMap.EMPTY_NODE) {
      this.comparator_ = comparator_;
      this.root_ = root_;
    }
    /**
     * Returns a copy of the map, with the specified key/value added or replaced.
     * (TODO: We should perhaps rename this method to 'put')
     *
     * @param key - Key to be added.
     * @param value - Value to be added.
     * @returns New map, with item added.
     */
    insert(key, value) {
      return new _SortedMap(this.comparator_, this.root_.insert(key, value, this.comparator_).copy(null, null, LLRBNode.BLACK, null, null));
    }
    /**
     * Returns a copy of the map, with the specified key removed.
     *
     * @param key - The key to remove.
     * @returns New map, with item removed.
     */
    remove(key) {
      return new _SortedMap(this.comparator_, this.root_.remove(key, this.comparator_).copy(null, null, LLRBNode.BLACK, null, null));
    }
    /**
     * Returns the value of the node with the given key, or null.
     *
     * @param key - The key to look up.
     * @returns The value of the node with the given key, or null if the
     * key doesn't exist.
     */
    get(key) {
      let cmp;
      let node = this.root_;
      while (!node.isEmpty()) {
        cmp = this.comparator_(key, node.key);
        if (cmp === 0) {
          return node.value;
        } else if (cmp < 0) {
          node = node.left;
        } else if (cmp > 0) {
          node = node.right;
        }
      }
      return null;
    }
    /**
     * Returns the key of the item *before* the specified key, or null if key is the first item.
     * @param key - The key to find the predecessor of
     * @returns The predecessor key.
     */
    getPredecessorKey(key) {
      let cmp, node = this.root_, rightParent = null;
      while (!node.isEmpty()) {
        cmp = this.comparator_(key, node.key);
        if (cmp === 0) {
          if (!node.left.isEmpty()) {
            node = node.left;
            while (!node.right.isEmpty()) {
              node = node.right;
            }
            return node.key;
          } else if (rightParent) {
            return rightParent.key;
          } else {
            return null;
          }
        } else if (cmp < 0) {
          node = node.left;
        } else if (cmp > 0) {
          rightParent = node;
          node = node.right;
        }
      }
      throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?");
    }
    /**
     * @returns True if the map is empty.
     */
    isEmpty() {
      return this.root_.isEmpty();
    }
    /**
     * @returns The total number of nodes in the map.
     */
    count() {
      return this.root_.count();
    }
    /**
     * @returns The minimum key in the map.
     */
    minKey() {
      return this.root_.minKey();
    }
    /**
     * @returns The maximum key in the map.
     */
    maxKey() {
      return this.root_.maxKey();
    }
    /**
     * Traverses the map in key order and calls the specified action function
     * for each key/value pair.
     *
     * @param action - Callback function to be called
     * for each key/value pair.  If action returns true, traversal is aborted.
     * @returns The first truthy value returned by action, or the last falsey
     *   value returned by action
     */
    inorderTraversal(action) {
      return this.root_.inorderTraversal(action);
    }
    /**
     * Traverses the map in reverse key order and calls the specified action function
     * for each key/value pair.
     *
     * @param action - Callback function to be called
     * for each key/value pair.  If action returns true, traversal is aborted.
     * @returns True if the traversal was aborted.
     */
    reverseTraversal(action) {
      return this.root_.reverseTraversal(action);
    }
    /**
     * Returns an iterator over the SortedMap.
     * @returns The iterator.
     */
    getIterator(resultGenerator) {
      return new SortedMapIterator(this.root_, null, this.comparator_, false, resultGenerator);
    }
    getIteratorFrom(key, resultGenerator) {
      return new SortedMapIterator(this.root_, key, this.comparator_, false, resultGenerator);
    }
    getReverseIteratorFrom(key, resultGenerator) {
      return new SortedMapIterator(this.root_, key, this.comparator_, true, resultGenerator);
    }
    getReverseIterator(resultGenerator) {
      return new SortedMapIterator(this.root_, null, this.comparator_, true, resultGenerator);
    }
  };
  SortedMap.EMPTY_NODE = new LLRBEmptyNode();
  function NAME_ONLY_COMPARATOR(left, right) {
    return nameCompare(left.name, right.name);
  }
  function NAME_COMPARATOR(left, right) {
    return nameCompare(left, right);
  }
  var MAX_NODE$2;
  function setMaxNode$1(val) {
    MAX_NODE$2 = val;
  }
  var priorityHashText = function(priority) {
    if (typeof priority === "number") {
      return "number:" + doubleToIEEE754String(priority);
    } else {
      return "string:" + priority;
    }
  };
  var validatePriorityNode = function(priorityNode) {
    if (priorityNode.isLeafNode()) {
      const val = priorityNode.val();
      assert(typeof val === "string" || typeof val === "number" || typeof val === "object" && contains(val, ".sv"), "Priority must be a string or number.");
    } else {
      assert(priorityNode === MAX_NODE$2 || priorityNode.isEmpty(), "priority of unexpected type.");
    }
    assert(priorityNode === MAX_NODE$2 || priorityNode.getPriority().isEmpty(), "Priority nodes can't have a priority of their own.");
  };
  var __childrenNodeConstructor;
  var LeafNode = class _LeafNode {
    /**
     * @param value_ - The value to store in this leaf node. The object type is
     * possible in the event of a deferred value
     * @param priorityNode_ - The priority of this node.
     */
    constructor(value_, priorityNode_ = _LeafNode.__childrenNodeConstructor.EMPTY_NODE) {
      this.value_ = value_;
      this.priorityNode_ = priorityNode_;
      this.lazyHash_ = null;
      assert(this.value_ !== void 0 && this.value_ !== null, "LeafNode shouldn't be created with null/undefined value.");
      validatePriorityNode(this.priorityNode_);
    }
    static set __childrenNodeConstructor(val) {
      __childrenNodeConstructor = val;
    }
    static get __childrenNodeConstructor() {
      return __childrenNodeConstructor;
    }
    /** @inheritDoc */
    isLeafNode() {
      return true;
    }
    /** @inheritDoc */
    getPriority() {
      return this.priorityNode_;
    }
    /** @inheritDoc */
    updatePriority(newPriorityNode) {
      return new _LeafNode(this.value_, newPriorityNode);
    }
    /** @inheritDoc */
    getImmediateChild(childName) {
      if (childName === ".priority") {
        return this.priorityNode_;
      } else {
        return _LeafNode.__childrenNodeConstructor.EMPTY_NODE;
      }
    }
    /** @inheritDoc */
    getChild(path) {
      if (pathIsEmpty(path)) {
        return this;
      } else if (pathGetFront(path) === ".priority") {
        return this.priorityNode_;
      } else {
        return _LeafNode.__childrenNodeConstructor.EMPTY_NODE;
      }
    }
    hasChild() {
      return false;
    }
    /** @inheritDoc */
    getPredecessorChildName(childName, childNode) {
      return null;
    }
    /** @inheritDoc */
    updateImmediateChild(childName, newChildNode) {
      if (childName === ".priority") {
        return this.updatePriority(newChildNode);
      } else if (newChildNode.isEmpty() && childName !== ".priority") {
        return this;
      } else {
        return _LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(childName, newChildNode).updatePriority(this.priorityNode_);
      }
    }
    /** @inheritDoc */
    updateChild(path, newChildNode) {
      const front = pathGetFront(path);
      if (front === null) {
        return newChildNode;
      } else if (newChildNode.isEmpty() && front !== ".priority") {
        return this;
      } else {
        assert(front !== ".priority" || pathGetLength(path) === 1, ".priority must be the last token in a path");
        return this.updateImmediateChild(front, _LeafNode.__childrenNodeConstructor.EMPTY_NODE.updateChild(pathPopFront(path), newChildNode));
      }
    }
    /** @inheritDoc */
    isEmpty() {
      return false;
    }
    /** @inheritDoc */
    numChildren() {
      return 0;
    }
    /** @inheritDoc */
    forEachChild(index, action) {
      return false;
    }
    val(exportFormat) {
      if (exportFormat && !this.getPriority().isEmpty()) {
        return {
          ".value": this.getValue(),
          ".priority": this.getPriority().val()
        };
      } else {
        return this.getValue();
      }
    }
    /** @inheritDoc */
    hash() {
      if (this.lazyHash_ === null) {
        let toHash = "";
        if (!this.priorityNode_.isEmpty()) {
          toHash += "priority:" + priorityHashText(this.priorityNode_.val()) + ":";
        }
        const type = typeof this.value_;
        toHash += type + ":";
        if (type === "number") {
          toHash += doubleToIEEE754String(this.value_);
        } else {
          toHash += this.value_;
        }
        this.lazyHash_ = sha1(toHash);
      }
      return this.lazyHash_;
    }
    /**
     * Returns the value of the leaf node.
     * @returns The value of the node.
     */
    getValue() {
      return this.value_;
    }
    compareTo(other) {
      if (other === _LeafNode.__childrenNodeConstructor.EMPTY_NODE) {
        return 1;
      } else if (other instanceof _LeafNode.__childrenNodeConstructor) {
        return -1;
      } else {
        assert(other.isLeafNode(), "Unknown node type");
        return this.compareToLeafNode_(other);
      }
    }
    /**
     * Comparison specifically for two leaf nodes
     */
    compareToLeafNode_(otherLeaf) {
      const otherLeafType = typeof otherLeaf.value_;
      const thisLeafType = typeof this.value_;
      const otherIndex = _LeafNode.VALUE_TYPE_ORDER.indexOf(otherLeafType);
      const thisIndex = _LeafNode.VALUE_TYPE_ORDER.indexOf(thisLeafType);
      assert(otherIndex >= 0, "Unknown leaf type: " + otherLeafType);
      assert(thisIndex >= 0, "Unknown leaf type: " + thisLeafType);
      if (otherIndex === thisIndex) {
        if (thisLeafType === "object") {
          return 0;
        } else {
          if (this.value_ < otherLeaf.value_) {
            return -1;
          } else if (this.value_ === otherLeaf.value_) {
            return 0;
          } else {
            return 1;
          }
        }
      } else {
        return thisIndex - otherIndex;
      }
    }
    withIndex() {
      return this;
    }
    isIndexed() {
      return true;
    }
    equals(other) {
      if (other === this) {
        return true;
      } else if (other.isLeafNode()) {
        const otherLeaf = other;
        return this.value_ === otherLeaf.value_ && this.priorityNode_.equals(otherLeaf.priorityNode_);
      } else {
        return false;
      }
    }
  };
  LeafNode.VALUE_TYPE_ORDER = ["object", "boolean", "number", "string"];
  var nodeFromJSON$1;
  var MAX_NODE$1;
  function setNodeFromJSON(val) {
    nodeFromJSON$1 = val;
  }
  function setMaxNode(val) {
    MAX_NODE$1 = val;
  }
  var PriorityIndex = class extends Index {
    compare(a, b) {
      const aPriority = a.node.getPriority();
      const bPriority = b.node.getPriority();
      const indexCmp = aPriority.compareTo(bPriority);
      if (indexCmp === 0) {
        return nameCompare(a.name, b.name);
      } else {
        return indexCmp;
      }
    }
    isDefinedOn(node) {
      return !node.getPriority().isEmpty();
    }
    indexedValueChanged(oldNode, newNode) {
      return !oldNode.getPriority().equals(newNode.getPriority());
    }
    minPost() {
      return NamedNode.MIN;
    }
    maxPost() {
      return new NamedNode(MAX_NAME, new LeafNode("[PRIORITY-POST]", MAX_NODE$1));
    }
    makePost(indexValue, name5) {
      const priorityNode = nodeFromJSON$1(indexValue);
      return new NamedNode(name5, new LeafNode("[PRIORITY-POST]", priorityNode));
    }
    /**
     * @returns String representation for inclusion in a query spec
     */
    toString() {
      return ".priority";
    }
  };
  var PRIORITY_INDEX = new PriorityIndex();
  var LOG_2 = Math.log(2);
  var Base12Num = class {
    constructor(length) {
      const logBase2 = (num) => (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        parseInt(Math.log(num) / LOG_2, 10)
      );
      const bitMask = (bits) => parseInt(Array(bits + 1).join("1"), 2);
      this.count = logBase2(length + 1);
      this.current_ = this.count - 1;
      const mask = bitMask(this.count);
      this.bits_ = length + 1 & mask;
    }
    nextBitIsOne() {
      const result = !(this.bits_ & 1 << this.current_);
      this.current_--;
      return result;
    }
  };
  var buildChildSet = function(childList, cmp, keyFn, mapSortFn) {
    childList.sort(cmp);
    const buildBalancedTree = function(low, high) {
      const length = high - low;
      let namedNode;
      let key;
      if (length === 0) {
        return null;
      } else if (length === 1) {
        namedNode = childList[low];
        key = keyFn ? keyFn(namedNode) : namedNode;
        return new LLRBNode(key, namedNode.node, LLRBNode.BLACK, null, null);
      } else {
        const middle = parseInt(length / 2, 10) + low;
        const left = buildBalancedTree(low, middle);
        const right = buildBalancedTree(middle + 1, high);
        namedNode = childList[middle];
        key = keyFn ? keyFn(namedNode) : namedNode;
        return new LLRBNode(key, namedNode.node, LLRBNode.BLACK, left, right);
      }
    };
    const buildFrom12Array = function(base122) {
      let node = null;
      let root2 = null;
      let index = childList.length;
      const buildPennant = function(chunkSize, color) {
        const low = index - chunkSize;
        const high = index;
        index -= chunkSize;
        const childTree = buildBalancedTree(low + 1, high);
        const namedNode = childList[low];
        const key = keyFn ? keyFn(namedNode) : namedNode;
        attachPennant(new LLRBNode(key, namedNode.node, color, null, childTree));
      };
      const attachPennant = function(pennant) {
        if (node) {
          node.left = pennant;
          node = pennant;
        } else {
          root2 = pennant;
          node = pennant;
        }
      };
      for (let i = 0; i < base122.count; ++i) {
        const isOne = base122.nextBitIsOne();
        const chunkSize = Math.pow(2, base122.count - (i + 1));
        if (isOne) {
          buildPennant(chunkSize, LLRBNode.BLACK);
        } else {
          buildPennant(chunkSize, LLRBNode.BLACK);
          buildPennant(chunkSize, LLRBNode.RED);
        }
      }
      return root2;
    };
    const base12 = new Base12Num(childList.length);
    const root = buildFrom12Array(base12);
    return new SortedMap(mapSortFn || cmp, root);
  };
  var _defaultIndexMap;
  var fallbackObject = {};
  var IndexMap = class _IndexMap {
    constructor(indexes_, indexSet_) {
      this.indexes_ = indexes_;
      this.indexSet_ = indexSet_;
    }
    /**
     * The default IndexMap for nodes without a priority
     */
    static get Default() {
      assert(fallbackObject && PRIORITY_INDEX, "ChildrenNode.ts has not been loaded");
      _defaultIndexMap = _defaultIndexMap || new _IndexMap({ ".priority": fallbackObject }, { ".priority": PRIORITY_INDEX });
      return _defaultIndexMap;
    }
    get(indexKey) {
      const sortedMap = safeGet(this.indexes_, indexKey);
      if (!sortedMap) {
        throw new Error("No index defined for " + indexKey);
      }
      if (sortedMap instanceof SortedMap) {
        return sortedMap;
      } else {
        return null;
      }
    }
    hasIndex(indexDefinition) {
      return contains(this.indexSet_, indexDefinition.toString());
    }
    addIndex(indexDefinition, existingChildren) {
      assert(indexDefinition !== KEY_INDEX, "KeyIndex always exists and isn't meant to be added to the IndexMap.");
      const childList = [];
      let sawIndexedValue = false;
      const iter = existingChildren.getIterator(NamedNode.Wrap);
      let next = iter.getNext();
      while (next) {
        sawIndexedValue = sawIndexedValue || indexDefinition.isDefinedOn(next.node);
        childList.push(next);
        next = iter.getNext();
      }
      let newIndex;
      if (sawIndexedValue) {
        newIndex = buildChildSet(childList, indexDefinition.getCompare());
      } else {
        newIndex = fallbackObject;
      }
      const indexName = indexDefinition.toString();
      const newIndexSet = Object.assign({}, this.indexSet_);
      newIndexSet[indexName] = indexDefinition;
      const newIndexes = Object.assign({}, this.indexes_);
      newIndexes[indexName] = newIndex;
      return new _IndexMap(newIndexes, newIndexSet);
    }
    /**
     * Ensure that this node is properly tracked in any indexes that we're maintaining
     */
    addToIndexes(namedNode, existingChildren) {
      const newIndexes = map(this.indexes_, (indexedChildren, indexName) => {
        const index = safeGet(this.indexSet_, indexName);
        assert(index, "Missing index implementation for " + indexName);
        if (indexedChildren === fallbackObject) {
          if (index.isDefinedOn(namedNode.node)) {
            const childList = [];
            const iter = existingChildren.getIterator(NamedNode.Wrap);
            let next = iter.getNext();
            while (next) {
              if (next.name !== namedNode.name) {
                childList.push(next);
              }
              next = iter.getNext();
            }
            childList.push(namedNode);
            return buildChildSet(childList, index.getCompare());
          } else {
            return fallbackObject;
          }
        } else {
          const existingSnap = existingChildren.get(namedNode.name);
          let newChildren = indexedChildren;
          if (existingSnap) {
            newChildren = newChildren.remove(new NamedNode(namedNode.name, existingSnap));
          }
          return newChildren.insert(namedNode, namedNode.node);
        }
      });
      return new _IndexMap(newIndexes, this.indexSet_);
    }
    /**
     * Create a new IndexMap instance with the given value removed
     */
    removeFromIndexes(namedNode, existingChildren) {
      const newIndexes = map(this.indexes_, (indexedChildren) => {
        if (indexedChildren === fallbackObject) {
          return indexedChildren;
        } else {
          const existingSnap = existingChildren.get(namedNode.name);
          if (existingSnap) {
            return indexedChildren.remove(new NamedNode(namedNode.name, existingSnap));
          } else {
            return indexedChildren;
          }
        }
      });
      return new _IndexMap(newIndexes, this.indexSet_);
    }
  };
  var EMPTY_NODE;
  var ChildrenNode = class _ChildrenNode {
    /**
     * @param children_ - List of children of this node..
     * @param priorityNode_ - The priority of this node (as a snapshot node).
     */
    constructor(children_, priorityNode_, indexMap_) {
      this.children_ = children_;
      this.priorityNode_ = priorityNode_;
      this.indexMap_ = indexMap_;
      this.lazyHash_ = null;
      if (this.priorityNode_) {
        validatePriorityNode(this.priorityNode_);
      }
      if (this.children_.isEmpty()) {
        assert(!this.priorityNode_ || this.priorityNode_.isEmpty(), "An empty node cannot have a priority");
      }
    }
    static get EMPTY_NODE() {
      return EMPTY_NODE || (EMPTY_NODE = new _ChildrenNode(new SortedMap(NAME_COMPARATOR), null, IndexMap.Default));
    }
    /** @inheritDoc */
    isLeafNode() {
      return false;
    }
    /** @inheritDoc */
    getPriority() {
      return this.priorityNode_ || EMPTY_NODE;
    }
    /** @inheritDoc */
    updatePriority(newPriorityNode) {
      if (this.children_.isEmpty()) {
        return this;
      } else {
        return new _ChildrenNode(this.children_, newPriorityNode, this.indexMap_);
      }
    }
    /** @inheritDoc */
    getImmediateChild(childName) {
      if (childName === ".priority") {
        return this.getPriority();
      } else {
        const child2 = this.children_.get(childName);
        return child2 === null ? EMPTY_NODE : child2;
      }
    }
    /** @inheritDoc */
    getChild(path) {
      const front = pathGetFront(path);
      if (front === null) {
        return this;
      }
      return this.getImmediateChild(front).getChild(pathPopFront(path));
    }
    /** @inheritDoc */
    hasChild(childName) {
      return this.children_.get(childName) !== null;
    }
    /** @inheritDoc */
    updateImmediateChild(childName, newChildNode) {
      assert(newChildNode, "We should always be passing snapshot nodes");
      if (childName === ".priority") {
        return this.updatePriority(newChildNode);
      } else {
        const namedNode = new NamedNode(childName, newChildNode);
        let newChildren, newIndexMap;
        if (newChildNode.isEmpty()) {
          newChildren = this.children_.remove(childName);
          newIndexMap = this.indexMap_.removeFromIndexes(namedNode, this.children_);
        } else {
          newChildren = this.children_.insert(childName, newChildNode);
          newIndexMap = this.indexMap_.addToIndexes(namedNode, this.children_);
        }
        const newPriority = newChildren.isEmpty() ? EMPTY_NODE : this.priorityNode_;
        return new _ChildrenNode(newChildren, newPriority, newIndexMap);
      }
    }
    /** @inheritDoc */
    updateChild(path, newChildNode) {
      const front = pathGetFront(path);
      if (front === null) {
        return newChildNode;
      } else {
        assert(pathGetFront(path) !== ".priority" || pathGetLength(path) === 1, ".priority must be the last token in a path");
        const newImmediateChild = this.getImmediateChild(front).updateChild(pathPopFront(path), newChildNode);
        return this.updateImmediateChild(front, newImmediateChild);
      }
    }
    /** @inheritDoc */
    isEmpty() {
      return this.children_.isEmpty();
    }
    /** @inheritDoc */
    numChildren() {
      return this.children_.count();
    }
    /** @inheritDoc */
    val(exportFormat) {
      if (this.isEmpty()) {
        return null;
      }
      const obj = {};
      let numKeys = 0, maxKey = 0, allIntegerKeys = true;
      this.forEachChild(PRIORITY_INDEX, (key, childNode) => {
        obj[key] = childNode.val(exportFormat);
        numKeys++;
        if (allIntegerKeys && _ChildrenNode.INTEGER_REGEXP_.test(key)) {
          maxKey = Math.max(maxKey, Number(key));
        } else {
          allIntegerKeys = false;
        }
      });
      if (!exportFormat && allIntegerKeys && maxKey < 2 * numKeys) {
        const array = [];
        for (const key in obj) {
          array[key] = obj[key];
        }
        return array;
      } else {
        if (exportFormat && !this.getPriority().isEmpty()) {
          obj[".priority"] = this.getPriority().val();
        }
        return obj;
      }
    }
    /** @inheritDoc */
    hash() {
      if (this.lazyHash_ === null) {
        let toHash = "";
        if (!this.getPriority().isEmpty()) {
          toHash += "priority:" + priorityHashText(this.getPriority().val()) + ":";
        }
        this.forEachChild(PRIORITY_INDEX, (key, childNode) => {
          const childHash = childNode.hash();
          if (childHash !== "") {
            toHash += ":" + key + ":" + childHash;
          }
        });
        this.lazyHash_ = toHash === "" ? "" : sha1(toHash);
      }
      return this.lazyHash_;
    }
    /** @inheritDoc */
    getPredecessorChildName(childName, childNode, index) {
      const idx = this.resolveIndex_(index);
      if (idx) {
        const predecessor = idx.getPredecessorKey(new NamedNode(childName, childNode));
        return predecessor ? predecessor.name : null;
      } else {
        return this.children_.getPredecessorKey(childName);
      }
    }
    getFirstChildName(indexDefinition) {
      const idx = this.resolveIndex_(indexDefinition);
      if (idx) {
        const minKey = idx.minKey();
        return minKey && minKey.name;
      } else {
        return this.children_.minKey();
      }
    }
    getFirstChild(indexDefinition) {
      const minKey = this.getFirstChildName(indexDefinition);
      if (minKey) {
        return new NamedNode(minKey, this.children_.get(minKey));
      } else {
        return null;
      }
    }
    /**
     * Given an index, return the key name of the largest value we have, according to that index
     */
    getLastChildName(indexDefinition) {
      const idx = this.resolveIndex_(indexDefinition);
      if (idx) {
        const maxKey = idx.maxKey();
        return maxKey && maxKey.name;
      } else {
        return this.children_.maxKey();
      }
    }
    getLastChild(indexDefinition) {
      const maxKey = this.getLastChildName(indexDefinition);
      if (maxKey) {
        return new NamedNode(maxKey, this.children_.get(maxKey));
      } else {
        return null;
      }
    }
    forEachChild(index, action) {
      const idx = this.resolveIndex_(index);
      if (idx) {
        return idx.inorderTraversal((wrappedNode) => {
          return action(wrappedNode.name, wrappedNode.node);
        });
      } else {
        return this.children_.inorderTraversal(action);
      }
    }
    getIterator(indexDefinition) {
      return this.getIteratorFrom(indexDefinition.minPost(), indexDefinition);
    }
    getIteratorFrom(startPost, indexDefinition) {
      const idx = this.resolveIndex_(indexDefinition);
      if (idx) {
        return idx.getIteratorFrom(startPost, (key) => key);
      } else {
        const iterator = this.children_.getIteratorFrom(startPost.name, NamedNode.Wrap);
        let next = iterator.peek();
        while (next != null && indexDefinition.compare(next, startPost) < 0) {
          iterator.getNext();
          next = iterator.peek();
        }
        return iterator;
      }
    }
    getReverseIterator(indexDefinition) {
      return this.getReverseIteratorFrom(indexDefinition.maxPost(), indexDefinition);
    }
    getReverseIteratorFrom(endPost, indexDefinition) {
      const idx = this.resolveIndex_(indexDefinition);
      if (idx) {
        return idx.getReverseIteratorFrom(endPost, (key) => {
          return key;
        });
      } else {
        const iterator = this.children_.getReverseIteratorFrom(endPost.name, NamedNode.Wrap);
        let next = iterator.peek();
        while (next != null && indexDefinition.compare(next, endPost) > 0) {
          iterator.getNext();
          next = iterator.peek();
        }
        return iterator;
      }
    }
    compareTo(other) {
      if (this.isEmpty()) {
        if (other.isEmpty()) {
          return 0;
        } else {
          return -1;
        }
      } else if (other.isLeafNode() || other.isEmpty()) {
        return 1;
      } else if (other === MAX_NODE) {
        return -1;
      } else {
        return 0;
      }
    }
    withIndex(indexDefinition) {
      if (indexDefinition === KEY_INDEX || this.indexMap_.hasIndex(indexDefinition)) {
        return this;
      } else {
        const newIndexMap = this.indexMap_.addIndex(indexDefinition, this.children_);
        return new _ChildrenNode(this.children_, this.priorityNode_, newIndexMap);
      }
    }
    isIndexed(index) {
      return index === KEY_INDEX || this.indexMap_.hasIndex(index);
    }
    equals(other) {
      if (other === this) {
        return true;
      } else if (other.isLeafNode()) {
        return false;
      } else {
        const otherChildrenNode = other;
        if (!this.getPriority().equals(otherChildrenNode.getPriority())) {
          return false;
        } else if (this.children_.count() === otherChildrenNode.children_.count()) {
          const thisIter = this.getIterator(PRIORITY_INDEX);
          const otherIter = otherChildrenNode.getIterator(PRIORITY_INDEX);
          let thisCurrent = thisIter.getNext();
          let otherCurrent = otherIter.getNext();
          while (thisCurrent && otherCurrent) {
            if (thisCurrent.name !== otherCurrent.name || !thisCurrent.node.equals(otherCurrent.node)) {
              return false;
            }
            thisCurrent = thisIter.getNext();
            otherCurrent = otherIter.getNext();
          }
          return thisCurrent === null && otherCurrent === null;
        } else {
          return false;
        }
      }
    }
    /**
     * Returns a SortedMap ordered by index, or null if the default (by-key) ordering can be used
     * instead.
     *
     */
    resolveIndex_(indexDefinition) {
      if (indexDefinition === KEY_INDEX) {
        return null;
      } else {
        return this.indexMap_.get(indexDefinition.toString());
      }
    }
  };
  ChildrenNode.INTEGER_REGEXP_ = /^(0|[1-9]\d*)$/;
  var MaxNode = class extends ChildrenNode {
    constructor() {
      super(new SortedMap(NAME_COMPARATOR), ChildrenNode.EMPTY_NODE, IndexMap.Default);
    }
    compareTo(other) {
      if (other === this) {
        return 0;
      } else {
        return 1;
      }
    }
    equals(other) {
      return other === this;
    }
    getPriority() {
      return this;
    }
    getImmediateChild(childName) {
      return ChildrenNode.EMPTY_NODE;
    }
    isEmpty() {
      return false;
    }
  };
  var MAX_NODE = new MaxNode();
  Object.defineProperties(NamedNode, {
    MIN: {
      value: new NamedNode(MIN_NAME, ChildrenNode.EMPTY_NODE)
    },
    MAX: {
      value: new NamedNode(MAX_NAME, MAX_NODE)
    }
  });
  KeyIndex.__EMPTY_NODE = ChildrenNode.EMPTY_NODE;
  LeafNode.__childrenNodeConstructor = ChildrenNode;
  setMaxNode$1(MAX_NODE);
  setMaxNode(MAX_NODE);
  var USE_HINZE = true;
  function nodeFromJSON(json, priority = null) {
    if (json === null) {
      return ChildrenNode.EMPTY_NODE;
    }
    if (typeof json === "object" && ".priority" in json) {
      priority = json[".priority"];
    }
    assert(priority === null || typeof priority === "string" || typeof priority === "number" || typeof priority === "object" && ".sv" in priority, "Invalid priority type found: " + typeof priority);
    if (typeof json === "object" && ".value" in json && json[".value"] !== null) {
      json = json[".value"];
    }
    if (typeof json !== "object" || ".sv" in json) {
      const jsonLeaf = json;
      return new LeafNode(jsonLeaf, nodeFromJSON(priority));
    }
    if (!(json instanceof Array) && USE_HINZE) {
      const children = [];
      let childrenHavePriority = false;
      const hinzeJsonObj = json;
      each(hinzeJsonObj, (key, child2) => {
        if (key.substring(0, 1) !== ".") {
          const childNode = nodeFromJSON(child2);
          if (!childNode.isEmpty()) {
            childrenHavePriority = childrenHavePriority || !childNode.getPriority().isEmpty();
            children.push(new NamedNode(key, childNode));
          }
        }
      });
      if (children.length === 0) {
        return ChildrenNode.EMPTY_NODE;
      }
      const childSet = buildChildSet(children, NAME_ONLY_COMPARATOR, (namedNode) => namedNode.name, NAME_COMPARATOR);
      if (childrenHavePriority) {
        const sortedChildSet = buildChildSet(children, PRIORITY_INDEX.getCompare());
        return new ChildrenNode(childSet, nodeFromJSON(priority), new IndexMap({ ".priority": sortedChildSet }, { ".priority": PRIORITY_INDEX }));
      } else {
        return new ChildrenNode(childSet, nodeFromJSON(priority), IndexMap.Default);
      }
    } else {
      let node = ChildrenNode.EMPTY_NODE;
      each(json, (key, childData) => {
        if (contains(json, key)) {
          if (key.substring(0, 1) !== ".") {
            const childNode = nodeFromJSON(childData);
            if (childNode.isLeafNode() || !childNode.isEmpty()) {
              node = node.updateImmediateChild(key, childNode);
            }
          }
        }
      });
      return node.updatePriority(nodeFromJSON(priority));
    }
  }
  setNodeFromJSON(nodeFromJSON);
  var PathIndex = class extends Index {
    constructor(indexPath_) {
      super();
      this.indexPath_ = indexPath_;
      assert(!pathIsEmpty(indexPath_) && pathGetFront(indexPath_) !== ".priority", "Can't create PathIndex with empty path or .priority key");
    }
    extractChild(snap) {
      return snap.getChild(this.indexPath_);
    }
    isDefinedOn(node) {
      return !node.getChild(this.indexPath_).isEmpty();
    }
    compare(a, b) {
      const aChild = this.extractChild(a.node);
      const bChild = this.extractChild(b.node);
      const indexCmp = aChild.compareTo(bChild);
      if (indexCmp === 0) {
        return nameCompare(a.name, b.name);
      } else {
        return indexCmp;
      }
    }
    makePost(indexValue, name5) {
      const valueNode = nodeFromJSON(indexValue);
      const node = ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_, valueNode);
      return new NamedNode(name5, node);
    }
    maxPost() {
      const node = ChildrenNode.EMPTY_NODE.updateChild(this.indexPath_, MAX_NODE);
      return new NamedNode(MAX_NAME, node);
    }
    toString() {
      return pathSlice(this.indexPath_, 0).join("/");
    }
  };
  var ValueIndex = class extends Index {
    compare(a, b) {
      const indexCmp = a.node.compareTo(b.node);
      if (indexCmp === 0) {
        return nameCompare(a.name, b.name);
      } else {
        return indexCmp;
      }
    }
    isDefinedOn(node) {
      return true;
    }
    indexedValueChanged(oldNode, newNode) {
      return !oldNode.equals(newNode);
    }
    minPost() {
      return NamedNode.MIN;
    }
    maxPost() {
      return NamedNode.MAX;
    }
    makePost(indexValue, name5) {
      const valueNode = nodeFromJSON(indexValue);
      return new NamedNode(name5, valueNode);
    }
    /**
     * @returns String representation for inclusion in a query spec
     */
    toString() {
      return ".value";
    }
  };
  var VALUE_INDEX = new ValueIndex();
  function changeValue(snapshotNode) {
    return { type: "value", snapshotNode };
  }
  function changeChildAdded(childName, snapshotNode) {
    return { type: "child_added", snapshotNode, childName };
  }
  function changeChildRemoved(childName, snapshotNode) {
    return { type: "child_removed", snapshotNode, childName };
  }
  function changeChildChanged(childName, snapshotNode, oldSnap) {
    return {
      type: "child_changed",
      snapshotNode,
      childName,
      oldSnap
    };
  }
  function changeChildMoved(childName, snapshotNode) {
    return { type: "child_moved", snapshotNode, childName };
  }
  var IndexedFilter = class {
    constructor(index_) {
      this.index_ = index_;
    }
    updateChild(snap, key, newChild, affectedPath, source, optChangeAccumulator) {
      assert(snap.isIndexed(this.index_), "A node must be indexed if only a child is updated");
      const oldChild = snap.getImmediateChild(key);
      if (oldChild.getChild(affectedPath).equals(newChild.getChild(affectedPath))) {
        if (oldChild.isEmpty() === newChild.isEmpty()) {
          return snap;
        }
      }
      if (optChangeAccumulator != null) {
        if (newChild.isEmpty()) {
          if (snap.hasChild(key)) {
            optChangeAccumulator.trackChildChange(changeChildRemoved(key, oldChild));
          } else {
            assert(snap.isLeafNode(), "A child remove without an old child only makes sense on a leaf node");
          }
        } else if (oldChild.isEmpty()) {
          optChangeAccumulator.trackChildChange(changeChildAdded(key, newChild));
        } else {
          optChangeAccumulator.trackChildChange(changeChildChanged(key, newChild, oldChild));
        }
      }
      if (snap.isLeafNode() && newChild.isEmpty()) {
        return snap;
      } else {
        return snap.updateImmediateChild(key, newChild).withIndex(this.index_);
      }
    }
    updateFullNode(oldSnap, newSnap, optChangeAccumulator) {
      if (optChangeAccumulator != null) {
        if (!oldSnap.isLeafNode()) {
          oldSnap.forEachChild(PRIORITY_INDEX, (key, childNode) => {
            if (!newSnap.hasChild(key)) {
              optChangeAccumulator.trackChildChange(changeChildRemoved(key, childNode));
            }
          });
        }
        if (!newSnap.isLeafNode()) {
          newSnap.forEachChild(PRIORITY_INDEX, (key, childNode) => {
            if (oldSnap.hasChild(key)) {
              const oldChild = oldSnap.getImmediateChild(key);
              if (!oldChild.equals(childNode)) {
                optChangeAccumulator.trackChildChange(changeChildChanged(key, childNode, oldChild));
              }
            } else {
              optChangeAccumulator.trackChildChange(changeChildAdded(key, childNode));
            }
          });
        }
      }
      return newSnap.withIndex(this.index_);
    }
    updatePriority(oldSnap, newPriority) {
      if (oldSnap.isEmpty()) {
        return ChildrenNode.EMPTY_NODE;
      } else {
        return oldSnap.updatePriority(newPriority);
      }
    }
    filtersNodes() {
      return false;
    }
    getIndexedFilter() {
      return this;
    }
    getIndex() {
      return this.index_;
    }
  };
  var RangedFilter = class _RangedFilter {
    constructor(params) {
      this.indexedFilter_ = new IndexedFilter(params.getIndex());
      this.index_ = params.getIndex();
      this.startPost_ = _RangedFilter.getStartPost_(params);
      this.endPost_ = _RangedFilter.getEndPost_(params);
      this.startIsInclusive_ = !params.startAfterSet_;
      this.endIsInclusive_ = !params.endBeforeSet_;
    }
    getStartPost() {
      return this.startPost_;
    }
    getEndPost() {
      return this.endPost_;
    }
    matches(node) {
      const isWithinStart = this.startIsInclusive_ ? this.index_.compare(this.getStartPost(), node) <= 0 : this.index_.compare(this.getStartPost(), node) < 0;
      const isWithinEnd = this.endIsInclusive_ ? this.index_.compare(node, this.getEndPost()) <= 0 : this.index_.compare(node, this.getEndPost()) < 0;
      return isWithinStart && isWithinEnd;
    }
    updateChild(snap, key, newChild, affectedPath, source, optChangeAccumulator) {
      if (!this.matches(new NamedNode(key, newChild))) {
        newChild = ChildrenNode.EMPTY_NODE;
      }
      return this.indexedFilter_.updateChild(snap, key, newChild, affectedPath, source, optChangeAccumulator);
    }
    updateFullNode(oldSnap, newSnap, optChangeAccumulator) {
      if (newSnap.isLeafNode()) {
        newSnap = ChildrenNode.EMPTY_NODE;
      }
      let filtered = newSnap.withIndex(this.index_);
      filtered = filtered.updatePriority(ChildrenNode.EMPTY_NODE);
      const self2 = this;
      newSnap.forEachChild(PRIORITY_INDEX, (key, childNode) => {
        if (!self2.matches(new NamedNode(key, childNode))) {
          filtered = filtered.updateImmediateChild(key, ChildrenNode.EMPTY_NODE);
        }
      });
      return this.indexedFilter_.updateFullNode(oldSnap, filtered, optChangeAccumulator);
    }
    updatePriority(oldSnap, newPriority) {
      return oldSnap;
    }
    filtersNodes() {
      return true;
    }
    getIndexedFilter() {
      return this.indexedFilter_;
    }
    getIndex() {
      return this.index_;
    }
    static getStartPost_(params) {
      if (params.hasStart()) {
        const startName = params.getIndexStartName();
        return params.getIndex().makePost(params.getIndexStartValue(), startName);
      } else {
        return params.getIndex().minPost();
      }
    }
    static getEndPost_(params) {
      if (params.hasEnd()) {
        const endName = params.getIndexEndName();
        return params.getIndex().makePost(params.getIndexEndValue(), endName);
      } else {
        return params.getIndex().maxPost();
      }
    }
  };
  var LimitedFilter = class {
    constructor(params) {
      this.withinDirectionalStart = (node) => this.reverse_ ? this.withinEndPost(node) : this.withinStartPost(node);
      this.withinDirectionalEnd = (node) => this.reverse_ ? this.withinStartPost(node) : this.withinEndPost(node);
      this.withinStartPost = (node) => {
        const compareRes = this.index_.compare(this.rangedFilter_.getStartPost(), node);
        return this.startIsInclusive_ ? compareRes <= 0 : compareRes < 0;
      };
      this.withinEndPost = (node) => {
        const compareRes = this.index_.compare(node, this.rangedFilter_.getEndPost());
        return this.endIsInclusive_ ? compareRes <= 0 : compareRes < 0;
      };
      this.rangedFilter_ = new RangedFilter(params);
      this.index_ = params.getIndex();
      this.limit_ = params.getLimit();
      this.reverse_ = !params.isViewFromLeft();
      this.startIsInclusive_ = !params.startAfterSet_;
      this.endIsInclusive_ = !params.endBeforeSet_;
    }
    updateChild(snap, key, newChild, affectedPath, source, optChangeAccumulator) {
      if (!this.rangedFilter_.matches(new NamedNode(key, newChild))) {
        newChild = ChildrenNode.EMPTY_NODE;
      }
      if (snap.getImmediateChild(key).equals(newChild)) {
        return snap;
      } else if (snap.numChildren() < this.limit_) {
        return this.rangedFilter_.getIndexedFilter().updateChild(snap, key, newChild, affectedPath, source, optChangeAccumulator);
      } else {
        return this.fullLimitUpdateChild_(snap, key, newChild, source, optChangeAccumulator);
      }
    }
    updateFullNode(oldSnap, newSnap, optChangeAccumulator) {
      let filtered;
      if (newSnap.isLeafNode() || newSnap.isEmpty()) {
        filtered = ChildrenNode.EMPTY_NODE.withIndex(this.index_);
      } else {
        if (this.limit_ * 2 < newSnap.numChildren() && newSnap.isIndexed(this.index_)) {
          filtered = ChildrenNode.EMPTY_NODE.withIndex(this.index_);
          let iterator;
          if (this.reverse_) {
            iterator = newSnap.getReverseIteratorFrom(this.rangedFilter_.getEndPost(), this.index_);
          } else {
            iterator = newSnap.getIteratorFrom(this.rangedFilter_.getStartPost(), this.index_);
          }
          let count = 0;
          while (iterator.hasNext() && count < this.limit_) {
            const next = iterator.getNext();
            if (!this.withinDirectionalStart(next)) {
              continue;
            } else if (!this.withinDirectionalEnd(next)) {
              break;
            } else {
              filtered = filtered.updateImmediateChild(next.name, next.node);
              count++;
            }
          }
        } else {
          filtered = newSnap.withIndex(this.index_);
          filtered = filtered.updatePriority(ChildrenNode.EMPTY_NODE);
          let iterator;
          if (this.reverse_) {
            iterator = filtered.getReverseIterator(this.index_);
          } else {
            iterator = filtered.getIterator(this.index_);
          }
          let count = 0;
          while (iterator.hasNext()) {
            const next = iterator.getNext();
            const inRange = count < this.limit_ && this.withinDirectionalStart(next) && this.withinDirectionalEnd(next);
            if (inRange) {
              count++;
            } else {
              filtered = filtered.updateImmediateChild(next.name, ChildrenNode.EMPTY_NODE);
            }
          }
        }
      }
      return this.rangedFilter_.getIndexedFilter().updateFullNode(oldSnap, filtered, optChangeAccumulator);
    }
    updatePriority(oldSnap, newPriority) {
      return oldSnap;
    }
    filtersNodes() {
      return true;
    }
    getIndexedFilter() {
      return this.rangedFilter_.getIndexedFilter();
    }
    getIndex() {
      return this.index_;
    }
    fullLimitUpdateChild_(snap, childKey, childSnap, source, changeAccumulator) {
      let cmp;
      if (this.reverse_) {
        const indexCmp = this.index_.getCompare();
        cmp = (a, b) => indexCmp(b, a);
      } else {
        cmp = this.index_.getCompare();
      }
      const oldEventCache = snap;
      assert(oldEventCache.numChildren() === this.limit_, "");
      const newChildNamedNode = new NamedNode(childKey, childSnap);
      const windowBoundary = this.reverse_ ? oldEventCache.getFirstChild(this.index_) : oldEventCache.getLastChild(this.index_);
      const inRange = this.rangedFilter_.matches(newChildNamedNode);
      if (oldEventCache.hasChild(childKey)) {
        const oldChildSnap = oldEventCache.getImmediateChild(childKey);
        let nextChild = source.getChildAfterChild(this.index_, windowBoundary, this.reverse_);
        while (nextChild != null && (nextChild.name === childKey || oldEventCache.hasChild(nextChild.name))) {
          nextChild = source.getChildAfterChild(this.index_, nextChild, this.reverse_);
        }
        const compareNext = nextChild == null ? 1 : cmp(nextChild, newChildNamedNode);
        const remainsInWindow = inRange && !childSnap.isEmpty() && compareNext >= 0;
        if (remainsInWindow) {
          if (changeAccumulator != null) {
            changeAccumulator.trackChildChange(changeChildChanged(childKey, childSnap, oldChildSnap));
          }
          return oldEventCache.updateImmediateChild(childKey, childSnap);
        } else {
          if (changeAccumulator != null) {
            changeAccumulator.trackChildChange(changeChildRemoved(childKey, oldChildSnap));
          }
          const newEventCache = oldEventCache.updateImmediateChild(childKey, ChildrenNode.EMPTY_NODE);
          const nextChildInRange = nextChild != null && this.rangedFilter_.matches(nextChild);
          if (nextChildInRange) {
            if (changeAccumulator != null) {
              changeAccumulator.trackChildChange(changeChildAdded(nextChild.name, nextChild.node));
            }
            return newEventCache.updateImmediateChild(nextChild.name, nextChild.node);
          } else {
            return newEventCache;
          }
        }
      } else if (childSnap.isEmpty()) {
        return snap;
      } else if (inRange) {
        if (cmp(windowBoundary, newChildNamedNode) >= 0) {
          if (changeAccumulator != null) {
            changeAccumulator.trackChildChange(changeChildRemoved(windowBoundary.name, windowBoundary.node));
            changeAccumulator.trackChildChange(changeChildAdded(childKey, childSnap));
          }
          return oldEventCache.updateImmediateChild(childKey, childSnap).updateImmediateChild(windowBoundary.name, ChildrenNode.EMPTY_NODE);
        } else {
          return snap;
        }
      } else {
        return snap;
      }
    }
  };
  var QueryParams = class _QueryParams {
    constructor() {
      this.limitSet_ = false;
      this.startSet_ = false;
      this.startNameSet_ = false;
      this.startAfterSet_ = false;
      this.endSet_ = false;
      this.endNameSet_ = false;
      this.endBeforeSet_ = false;
      this.limit_ = 0;
      this.viewFrom_ = "";
      this.indexStartValue_ = null;
      this.indexStartName_ = "";
      this.indexEndValue_ = null;
      this.indexEndName_ = "";
      this.index_ = PRIORITY_INDEX;
    }
    hasStart() {
      return this.startSet_;
    }
    /**
     * @returns True if it would return from left.
     */
    isViewFromLeft() {
      if (this.viewFrom_ === "") {
        return this.startSet_;
      } else {
        return this.viewFrom_ === "l";
      }
    }
    /**
     * Only valid to call if hasStart() returns true
     */
    getIndexStartValue() {
      assert(this.startSet_, "Only valid if start has been set");
      return this.indexStartValue_;
    }
    /**
     * Only valid to call if hasStart() returns true.
     * Returns the starting key name for the range defined by these query parameters
     */
    getIndexStartName() {
      assert(this.startSet_, "Only valid if start has been set");
      if (this.startNameSet_) {
        return this.indexStartName_;
      } else {
        return MIN_NAME;
      }
    }
    hasEnd() {
      return this.endSet_;
    }
    /**
     * Only valid to call if hasEnd() returns true.
     */
    getIndexEndValue() {
      assert(this.endSet_, "Only valid if end has been set");
      return this.indexEndValue_;
    }
    /**
     * Only valid to call if hasEnd() returns true.
     * Returns the end key name for the range defined by these query parameters
     */
    getIndexEndName() {
      assert(this.endSet_, "Only valid if end has been set");
      if (this.endNameSet_) {
        return this.indexEndName_;
      } else {
        return MAX_NAME;
      }
    }
    hasLimit() {
      return this.limitSet_;
    }
    /**
     * @returns True if a limit has been set and it has been explicitly anchored
     */
    hasAnchoredLimit() {
      return this.limitSet_ && this.viewFrom_ !== "";
    }
    /**
     * Only valid to call if hasLimit() returns true
     */
    getLimit() {
      assert(this.limitSet_, "Only valid if limit has been set");
      return this.limit_;
    }
    getIndex() {
      return this.index_;
    }
    loadsAllData() {
      return !(this.startSet_ || this.endSet_ || this.limitSet_);
    }
    isDefault() {
      return this.loadsAllData() && this.index_ === PRIORITY_INDEX;
    }
    copy() {
      const copy = new _QueryParams();
      copy.limitSet_ = this.limitSet_;
      copy.limit_ = this.limit_;
      copy.startSet_ = this.startSet_;
      copy.startAfterSet_ = this.startAfterSet_;
      copy.indexStartValue_ = this.indexStartValue_;
      copy.startNameSet_ = this.startNameSet_;
      copy.indexStartName_ = this.indexStartName_;
      copy.endSet_ = this.endSet_;
      copy.endBeforeSet_ = this.endBeforeSet_;
      copy.indexEndValue_ = this.indexEndValue_;
      copy.endNameSet_ = this.endNameSet_;
      copy.indexEndName_ = this.indexEndName_;
      copy.index_ = this.index_;
      copy.viewFrom_ = this.viewFrom_;
      return copy;
    }
  };
  function queryParamsGetNodeFilter(queryParams) {
    if (queryParams.loadsAllData()) {
      return new IndexedFilter(queryParams.getIndex());
    } else if (queryParams.hasLimit()) {
      return new LimitedFilter(queryParams);
    } else {
      return new RangedFilter(queryParams);
    }
  }
  function queryParamsLimitToLast(queryParams, newLimit) {
    const newParams = queryParams.copy();
    newParams.limitSet_ = true;
    newParams.limit_ = newLimit;
    newParams.viewFrom_ = "r";
    return newParams;
  }
  function queryParamsOrderBy(queryParams, index) {
    const newParams = queryParams.copy();
    newParams.index_ = index;
    return newParams;
  }
  function queryParamsToRestQueryStringParameters(queryParams) {
    const qs = {};
    if (queryParams.isDefault()) {
      return qs;
    }
    let orderBy;
    if (queryParams.index_ === PRIORITY_INDEX) {
      orderBy = "$priority";
    } else if (queryParams.index_ === VALUE_INDEX) {
      orderBy = "$value";
    } else if (queryParams.index_ === KEY_INDEX) {
      orderBy = "$key";
    } else {
      assert(queryParams.index_ instanceof PathIndex, "Unrecognized index type!");
      orderBy = queryParams.index_.toString();
    }
    qs[
      "orderBy"
      /* REST_QUERY_CONSTANTS.ORDER_BY */
    ] = stringify(orderBy);
    if (queryParams.startSet_) {
      const startParam = queryParams.startAfterSet_ ? "startAfter" : "startAt";
      qs[startParam] = stringify(queryParams.indexStartValue_);
      if (queryParams.startNameSet_) {
        qs[startParam] += "," + stringify(queryParams.indexStartName_);
      }
    }
    if (queryParams.endSet_) {
      const endParam = queryParams.endBeforeSet_ ? "endBefore" : "endAt";
      qs[endParam] = stringify(queryParams.indexEndValue_);
      if (queryParams.endNameSet_) {
        qs[endParam] += "," + stringify(queryParams.indexEndName_);
      }
    }
    if (queryParams.limitSet_) {
      if (queryParams.isViewFromLeft()) {
        qs[
          "limitToFirst"
          /* REST_QUERY_CONSTANTS.LIMIT_TO_FIRST */
        ] = queryParams.limit_;
      } else {
        qs[
          "limitToLast"
          /* REST_QUERY_CONSTANTS.LIMIT_TO_LAST */
        ] = queryParams.limit_;
      }
    }
    return qs;
  }
  function queryParamsGetQueryObject(queryParams) {
    const obj = {};
    if (queryParams.startSet_) {
      obj[
        "sp"
        /* WIRE_PROTOCOL_CONSTANTS.INDEX_START_VALUE */
      ] = queryParams.indexStartValue_;
      if (queryParams.startNameSet_) {
        obj[
          "sn"
          /* WIRE_PROTOCOL_CONSTANTS.INDEX_START_NAME */
        ] = queryParams.indexStartName_;
      }
      obj[
        "sin"
        /* WIRE_PROTOCOL_CONSTANTS.INDEX_START_IS_INCLUSIVE */
      ] = !queryParams.startAfterSet_;
    }
    if (queryParams.endSet_) {
      obj[
        "ep"
        /* WIRE_PROTOCOL_CONSTANTS.INDEX_END_VALUE */
      ] = queryParams.indexEndValue_;
      if (queryParams.endNameSet_) {
        obj[
          "en"
          /* WIRE_PROTOCOL_CONSTANTS.INDEX_END_NAME */
        ] = queryParams.indexEndName_;
      }
      obj[
        "ein"
        /* WIRE_PROTOCOL_CONSTANTS.INDEX_END_IS_INCLUSIVE */
      ] = !queryParams.endBeforeSet_;
    }
    if (queryParams.limitSet_) {
      obj[
        "l"
        /* WIRE_PROTOCOL_CONSTANTS.LIMIT */
      ] = queryParams.limit_;
      let viewFrom = queryParams.viewFrom_;
      if (viewFrom === "") {
        if (queryParams.isViewFromLeft()) {
          viewFrom = "l";
        } else {
          viewFrom = "r";
        }
      }
      obj[
        "vf"
        /* WIRE_PROTOCOL_CONSTANTS.VIEW_FROM */
      ] = viewFrom;
    }
    if (queryParams.index_ !== PRIORITY_INDEX) {
      obj[
        "i"
        /* WIRE_PROTOCOL_CONSTANTS.INDEX */
      ] = queryParams.index_.toString();
    }
    return obj;
  }
  var ReadonlyRestClient = class _ReadonlyRestClient extends ServerActions {
    /**
     * @param repoInfo_ - Data about the namespace we are connecting to
     * @param onDataUpdate_ - A callback for new data from the server
     */
    constructor(repoInfo_, onDataUpdate_, authTokenProvider_, appCheckTokenProvider_) {
      super();
      this.repoInfo_ = repoInfo_;
      this.onDataUpdate_ = onDataUpdate_;
      this.authTokenProvider_ = authTokenProvider_;
      this.appCheckTokenProvider_ = appCheckTokenProvider_;
      this.log_ = logWrapper("p:rest:");
      this.listens_ = {};
    }
    reportStats(stats) {
      throw new Error("Method not implemented.");
    }
    static getListenId_(query2, tag) {
      if (tag !== void 0) {
        return "tag$" + tag;
      } else {
        assert(query2._queryParams.isDefault(), "should have a tag if it's not a default query.");
        return query2._path.toString();
      }
    }
    /** @inheritDoc */
    listen(query2, currentHashFn, tag, onComplete) {
      const pathString = query2._path.toString();
      this.log_("Listen called for " + pathString + " " + query2._queryIdentifier);
      const listenId = _ReadonlyRestClient.getListenId_(query2, tag);
      const thisListen = {};
      this.listens_[listenId] = thisListen;
      const queryStringParameters = queryParamsToRestQueryStringParameters(query2._queryParams);
      this.restRequest_(pathString + ".json", queryStringParameters, (error2, result) => {
        let data = result;
        if (error2 === 404) {
          data = null;
          error2 = null;
        }
        if (error2 === null) {
          this.onDataUpdate_(
            pathString,
            data,
            /*isMerge=*/
            false,
            tag
          );
        }
        if (safeGet(this.listens_, listenId) === thisListen) {
          let status;
          if (!error2) {
            status = "ok";
          } else if (error2 === 401) {
            status = "permission_denied";
          } else {
            status = "rest_error:" + error2;
          }
          onComplete(status, null);
        }
      });
    }
    /** @inheritDoc */
    unlisten(query2, tag) {
      const listenId = _ReadonlyRestClient.getListenId_(query2, tag);
      delete this.listens_[listenId];
    }
    get(query2) {
      const queryStringParameters = queryParamsToRestQueryStringParameters(query2._queryParams);
      const pathString = query2._path.toString();
      const deferred = new Deferred();
      this.restRequest_(pathString + ".json", queryStringParameters, (error2, result) => {
        let data = result;
        if (error2 === 404) {
          data = null;
          error2 = null;
        }
        if (error2 === null) {
          this.onDataUpdate_(
            pathString,
            data,
            /*isMerge=*/
            false,
            /*tag=*/
            null
          );
          deferred.resolve(data);
        } else {
          deferred.reject(new Error(data));
        }
      });
      return deferred.promise;
    }
    /** @inheritDoc */
    refreshAuthToken(token) {
    }
    /**
     * Performs a REST request to the given path, with the provided query string parameters,
     * and any auth credentials we have.
     */
    restRequest_(pathString, queryStringParameters = {}, callback) {
      queryStringParameters["format"] = "export";
      return Promise.all([
        this.authTokenProvider_.getToken(
          /*forceRefresh=*/
          false
        ),
        this.appCheckTokenProvider_.getToken(
          /*forceRefresh=*/
          false
        )
      ]).then(([authToken, appCheckToken]) => {
        if (authToken && authToken.accessToken) {
          queryStringParameters["auth"] = authToken.accessToken;
        }
        if (appCheckToken && appCheckToken.token) {
          queryStringParameters["ac"] = appCheckToken.token;
        }
        const url = (this.repoInfo_.secure ? "https://" : "http://") + this.repoInfo_.host + pathString + "?ns=" + this.repoInfo_.namespace + querystring(queryStringParameters);
        this.log_("Sending REST request for " + url);
        const xhr = new XMLHttpRequest();
        xhr.onreadystatechange = () => {
          if (callback && xhr.readyState === 4) {
            this.log_("REST Response for " + url + " received. status:", xhr.status, "response:", xhr.responseText);
            let res = null;
            if (xhr.status >= 200 && xhr.status < 300) {
              try {
                res = jsonEval(xhr.responseText);
              } catch (e) {
                warn("Failed to parse JSON response for " + url + ": " + xhr.responseText);
              }
              callback(null, res);
            } else {
              if (xhr.status !== 401 && xhr.status !== 404) {
                warn("Got unsuccessful REST response for " + url + " Status: " + xhr.status);
              }
              callback(xhr.status);
            }
            callback = null;
          }
        };
        xhr.open(
          "GET",
          url,
          /*asynchronous=*/
          true
        );
        xhr.send();
      });
    }
  };
  var SnapshotHolder = class {
    constructor() {
      this.rootNode_ = ChildrenNode.EMPTY_NODE;
    }
    getNode(path) {
      return this.rootNode_.getChild(path);
    }
    updateSnapshot(path, newSnapshotNode) {
      this.rootNode_ = this.rootNode_.updateChild(path, newSnapshotNode);
    }
  };
  function newSparseSnapshotTree() {
    return {
      value: null,
      children: /* @__PURE__ */ new Map()
    };
  }
  function sparseSnapshotTreeRemember(sparseSnapshotTree, path, data) {
    if (pathIsEmpty(path)) {
      sparseSnapshotTree.value = data;
      sparseSnapshotTree.children.clear();
    } else if (sparseSnapshotTree.value !== null) {
      sparseSnapshotTree.value = sparseSnapshotTree.value.updateChild(path, data);
    } else {
      const childKey = pathGetFront(path);
      if (!sparseSnapshotTree.children.has(childKey)) {
        sparseSnapshotTree.children.set(childKey, newSparseSnapshotTree());
      }
      const child2 = sparseSnapshotTree.children.get(childKey);
      path = pathPopFront(path);
      sparseSnapshotTreeRemember(child2, path, data);
    }
  }
  function sparseSnapshotTreeForget(sparseSnapshotTree, path) {
    if (pathIsEmpty(path)) {
      sparseSnapshotTree.value = null;
      sparseSnapshotTree.children.clear();
      return true;
    } else {
      if (sparseSnapshotTree.value !== null) {
        if (sparseSnapshotTree.value.isLeafNode()) {
          return false;
        } else {
          const value = sparseSnapshotTree.value;
          sparseSnapshotTree.value = null;
          value.forEachChild(PRIORITY_INDEX, (key, tree) => {
            sparseSnapshotTreeRemember(sparseSnapshotTree, new Path(key), tree);
          });
          return sparseSnapshotTreeForget(sparseSnapshotTree, path);
        }
      } else if (sparseSnapshotTree.children.size > 0) {
        const childKey = pathGetFront(path);
        path = pathPopFront(path);
        if (sparseSnapshotTree.children.has(childKey)) {
          const safeToRemove = sparseSnapshotTreeForget(sparseSnapshotTree.children.get(childKey), path);
          if (safeToRemove) {
            sparseSnapshotTree.children.delete(childKey);
          }
        }
        return sparseSnapshotTree.children.size === 0;
      } else {
        return true;
      }
    }
  }
  function sparseSnapshotTreeForEachTree(sparseSnapshotTree, prefixPath, func) {
    if (sparseSnapshotTree.value !== null) {
      func(prefixPath, sparseSnapshotTree.value);
    } else {
      sparseSnapshotTreeForEachChild(sparseSnapshotTree, (key, tree) => {
        const path = new Path(prefixPath.toString() + "/" + key);
        sparseSnapshotTreeForEachTree(tree, path, func);
      });
    }
  }
  function sparseSnapshotTreeForEachChild(sparseSnapshotTree, func) {
    sparseSnapshotTree.children.forEach((tree, key) => {
      func(key, tree);
    });
  }
  var StatsListener = class {
    constructor(collection_) {
      this.collection_ = collection_;
      this.last_ = null;
    }
    get() {
      const newStats = this.collection_.get();
      const delta = Object.assign({}, newStats);
      if (this.last_) {
        each(this.last_, (stat, value) => {
          delta[stat] = delta[stat] - value;
        });
      }
      this.last_ = newStats;
      return delta;
    }
  };
  var FIRST_STATS_MIN_TIME = 10 * 1e3;
  var FIRST_STATS_MAX_TIME = 30 * 1e3;
  var REPORT_STATS_INTERVAL = 5 * 60 * 1e3;
  var StatsReporter = class {
    constructor(collection, server_) {
      this.server_ = server_;
      this.statsToReport_ = {};
      this.statsListener_ = new StatsListener(collection);
      const timeout = FIRST_STATS_MIN_TIME + (FIRST_STATS_MAX_TIME - FIRST_STATS_MIN_TIME) * Math.random();
      setTimeoutNonBlocking(this.reportStats_.bind(this), Math.floor(timeout));
    }
    reportStats_() {
      const stats = this.statsListener_.get();
      const reportedStats = {};
      let haveStatsToReport = false;
      each(stats, (stat, value) => {
        if (value > 0 && contains(this.statsToReport_, stat)) {
          reportedStats[stat] = value;
          haveStatsToReport = true;
        }
      });
      if (haveStatsToReport) {
        this.server_.reportStats(reportedStats);
      }
      setTimeoutNonBlocking(this.reportStats_.bind(this), Math.floor(Math.random() * 2 * REPORT_STATS_INTERVAL));
    }
  };
  var OperationType2;
  (function(OperationType3) {
    OperationType3[OperationType3["OVERWRITE"] = 0] = "OVERWRITE";
    OperationType3[OperationType3["MERGE"] = 1] = "MERGE";
    OperationType3[OperationType3["ACK_USER_WRITE"] = 2] = "ACK_USER_WRITE";
    OperationType3[OperationType3["LISTEN_COMPLETE"] = 3] = "LISTEN_COMPLETE";
  })(OperationType2 || (OperationType2 = {}));
  function newOperationSourceUser() {
    return {
      fromUser: true,
      fromServer: false,
      queryId: null,
      tagged: false
    };
  }
  function newOperationSourceServer() {
    return {
      fromUser: false,
      fromServer: true,
      queryId: null,
      tagged: false
    };
  }
  function newOperationSourceServerTaggedQuery(queryId) {
    return {
      fromUser: false,
      fromServer: true,
      queryId,
      tagged: true
    };
  }
  var AckUserWrite = class _AckUserWrite {
    /**
     * @param affectedTree - A tree containing true for each affected path. Affected paths can't overlap.
     */
    constructor(path, affectedTree, revert) {
      this.path = path;
      this.affectedTree = affectedTree;
      this.revert = revert;
      this.type = OperationType2.ACK_USER_WRITE;
      this.source = newOperationSourceUser();
    }
    operationForChild(childName) {
      if (!pathIsEmpty(this.path)) {
        assert(pathGetFront(this.path) === childName, "operationForChild called for unrelated child.");
        return new _AckUserWrite(pathPopFront(this.path), this.affectedTree, this.revert);
      } else if (this.affectedTree.value != null) {
        assert(this.affectedTree.children.isEmpty(), "affectedTree should not have overlapping affected paths.");
        return this;
      } else {
        const childTree = this.affectedTree.subtree(new Path(childName));
        return new _AckUserWrite(newEmptyPath(), childTree, this.revert);
      }
    }
  };
  var ListenComplete = class _ListenComplete {
    constructor(source, path) {
      this.source = source;
      this.path = path;
      this.type = OperationType2.LISTEN_COMPLETE;
    }
    operationForChild(childName) {
      if (pathIsEmpty(this.path)) {
        return new _ListenComplete(this.source, newEmptyPath());
      } else {
        return new _ListenComplete(this.source, pathPopFront(this.path));
      }
    }
  };
  var Overwrite = class _Overwrite {
    constructor(source, path, snap) {
      this.source = source;
      this.path = path;
      this.snap = snap;
      this.type = OperationType2.OVERWRITE;
    }
    operationForChild(childName) {
      if (pathIsEmpty(this.path)) {
        return new _Overwrite(this.source, newEmptyPath(), this.snap.getImmediateChild(childName));
      } else {
        return new _Overwrite(this.source, pathPopFront(this.path), this.snap);
      }
    }
  };
  var Merge = class _Merge {
    constructor(source, path, children) {
      this.source = source;
      this.path = path;
      this.children = children;
      this.type = OperationType2.MERGE;
    }
    operationForChild(childName) {
      if (pathIsEmpty(this.path)) {
        const childTree = this.children.subtree(new Path(childName));
        if (childTree.isEmpty()) {
          return null;
        } else if (childTree.value) {
          return new Overwrite(this.source, newEmptyPath(), childTree.value);
        } else {
          return new _Merge(this.source, newEmptyPath(), childTree);
        }
      } else {
        assert(pathGetFront(this.path) === childName, "Can't get a merge for a child not on the path of the operation");
        return new _Merge(this.source, pathPopFront(this.path), this.children);
      }
    }
    toString() {
      return "Operation(" + this.path + ": " + this.source.toString() + " merge: " + this.children.toString() + ")";
    }
  };
  var CacheNode = class {
    constructor(node_, fullyInitialized_, filtered_) {
      this.node_ = node_;
      this.fullyInitialized_ = fullyInitialized_;
      this.filtered_ = filtered_;
    }
    /**
     * Returns whether this node was fully initialized with either server data or a complete overwrite by the client
     */
    isFullyInitialized() {
      return this.fullyInitialized_;
    }
    /**
     * Returns whether this node is potentially missing children due to a filter applied to the node
     */
    isFiltered() {
      return this.filtered_;
    }
    isCompleteForPath(path) {
      if (pathIsEmpty(path)) {
        return this.isFullyInitialized() && !this.filtered_;
      }
      const childKey = pathGetFront(path);
      return this.isCompleteForChild(childKey);
    }
    isCompleteForChild(key) {
      return this.isFullyInitialized() && !this.filtered_ || this.node_.hasChild(key);
    }
    getNode() {
      return this.node_;
    }
  };
  var EventGenerator = class {
    constructor(query_) {
      this.query_ = query_;
      this.index_ = this.query_._queryParams.getIndex();
    }
  };
  function eventGeneratorGenerateEventsForChanges(eventGenerator, changes, eventCache, eventRegistrations) {
    const events = [];
    const moves = [];
    changes.forEach((change) => {
      if (change.type === "child_changed" && eventGenerator.index_.indexedValueChanged(change.oldSnap, change.snapshotNode)) {
        moves.push(changeChildMoved(change.childName, change.snapshotNode));
      }
    });
    eventGeneratorGenerateEventsForType(eventGenerator, events, "child_removed", changes, eventRegistrations, eventCache);
    eventGeneratorGenerateEventsForType(eventGenerator, events, "child_added", changes, eventRegistrations, eventCache);
    eventGeneratorGenerateEventsForType(eventGenerator, events, "child_moved", moves, eventRegistrations, eventCache);
    eventGeneratorGenerateEventsForType(eventGenerator, events, "child_changed", changes, eventRegistrations, eventCache);
    eventGeneratorGenerateEventsForType(eventGenerator, events, "value", changes, eventRegistrations, eventCache);
    return events;
  }
  function eventGeneratorGenerateEventsForType(eventGenerator, events, eventType, changes, registrations, eventCache) {
    const filteredChanges = changes.filter((change) => change.type === eventType);
    filteredChanges.sort((a, b) => eventGeneratorCompareChanges(eventGenerator, a, b));
    filteredChanges.forEach((change) => {
      const materializedChange = eventGeneratorMaterializeSingleChange(eventGenerator, change, eventCache);
      registrations.forEach((registration) => {
        if (registration.respondsTo(change.type)) {
          events.push(registration.createEvent(materializedChange, eventGenerator.query_));
        }
      });
    });
  }
  function eventGeneratorMaterializeSingleChange(eventGenerator, change, eventCache) {
    if (change.type === "value" || change.type === "child_removed") {
      return change;
    } else {
      change.prevName = eventCache.getPredecessorChildName(change.childName, change.snapshotNode, eventGenerator.index_);
      return change;
    }
  }
  function eventGeneratorCompareChanges(eventGenerator, a, b) {
    if (a.childName == null || b.childName == null) {
      throw assertionError("Should only compare child_ events.");
    }
    const aWrapped = new NamedNode(a.childName, a.snapshotNode);
    const bWrapped = new NamedNode(b.childName, b.snapshotNode);
    return eventGenerator.index_.compare(aWrapped, bWrapped);
  }
  function newViewCache(eventCache, serverCache) {
    return { eventCache, serverCache };
  }
  function viewCacheUpdateEventSnap(viewCache, eventSnap, complete, filtered) {
    return newViewCache(new CacheNode(eventSnap, complete, filtered), viewCache.serverCache);
  }
  function viewCacheUpdateServerSnap(viewCache, serverSnap, complete, filtered) {
    return newViewCache(viewCache.eventCache, new CacheNode(serverSnap, complete, filtered));
  }
  function viewCacheGetCompleteEventSnap(viewCache) {
    return viewCache.eventCache.isFullyInitialized() ? viewCache.eventCache.getNode() : null;
  }
  function viewCacheGetCompleteServerSnap(viewCache) {
    return viewCache.serverCache.isFullyInitialized() ? viewCache.serverCache.getNode() : null;
  }
  var emptyChildrenSingleton;
  var EmptyChildren = () => {
    if (!emptyChildrenSingleton) {
      emptyChildrenSingleton = new SortedMap(stringCompare);
    }
    return emptyChildrenSingleton;
  };
  var ImmutableTree = class _ImmutableTree {
    constructor(value, children = EmptyChildren()) {
      this.value = value;
      this.children = children;
    }
    static fromObject(obj) {
      let tree = new _ImmutableTree(null);
      each(obj, (childPath, childSnap) => {
        tree = tree.set(new Path(childPath), childSnap);
      });
      return tree;
    }
    /**
     * True if the value is empty and there are no children
     */
    isEmpty() {
      return this.value === null && this.children.isEmpty();
    }
    /**
     * Given a path and predicate, return the first node and the path to that node
     * where the predicate returns true.
     *
     * TODO Do a perf test -- If we're creating a bunch of `{path: value:}`
     * objects on the way back out, it may be better to pass down a pathSoFar obj.
     *
     * @param relativePath - The remainder of the path
     * @param predicate - The predicate to satisfy to return a node
     */
    findRootMostMatchingPathAndValue(relativePath, predicate) {
      if (this.value != null && predicate(this.value)) {
        return { path: newEmptyPath(), value: this.value };
      } else {
        if (pathIsEmpty(relativePath)) {
          return null;
        } else {
          const front = pathGetFront(relativePath);
          const child2 = this.children.get(front);
          if (child2 !== null) {
            const childExistingPathAndValue = child2.findRootMostMatchingPathAndValue(pathPopFront(relativePath), predicate);
            if (childExistingPathAndValue != null) {
              const fullPath = pathChild(new Path(front), childExistingPathAndValue.path);
              return { path: fullPath, value: childExistingPathAndValue.value };
            } else {
              return null;
            }
          } else {
            return null;
          }
        }
      }
    }
    /**
     * Find, if it exists, the shortest subpath of the given path that points a defined
     * value in the tree
     */
    findRootMostValueAndPath(relativePath) {
      return this.findRootMostMatchingPathAndValue(relativePath, () => true);
    }
    /**
     * @returns The subtree at the given path
     */
    subtree(relativePath) {
      if (pathIsEmpty(relativePath)) {
        return this;
      } else {
        const front = pathGetFront(relativePath);
        const childTree = this.children.get(front);
        if (childTree !== null) {
          return childTree.subtree(pathPopFront(relativePath));
        } else {
          return new _ImmutableTree(null);
        }
      }
    }
    /**
     * Sets a value at the specified path.
     *
     * @param relativePath - Path to set value at.
     * @param toSet - Value to set.
     * @returns Resulting tree.
     */
    set(relativePath, toSet) {
      if (pathIsEmpty(relativePath)) {
        return new _ImmutableTree(toSet, this.children);
      } else {
        const front = pathGetFront(relativePath);
        const child2 = this.children.get(front) || new _ImmutableTree(null);
        const newChild = child2.set(pathPopFront(relativePath), toSet);
        const newChildren = this.children.insert(front, newChild);
        return new _ImmutableTree(this.value, newChildren);
      }
    }
    /**
     * Removes the value at the specified path.
     *
     * @param relativePath - Path to value to remove.
     * @returns Resulting tree.
     */
    remove(relativePath) {
      if (pathIsEmpty(relativePath)) {
        if (this.children.isEmpty()) {
          return new _ImmutableTree(null);
        } else {
          return new _ImmutableTree(null, this.children);
        }
      } else {
        const front = pathGetFront(relativePath);
        const child2 = this.children.get(front);
        if (child2) {
          const newChild = child2.remove(pathPopFront(relativePath));
          let newChildren;
          if (newChild.isEmpty()) {
            newChildren = this.children.remove(front);
          } else {
            newChildren = this.children.insert(front, newChild);
          }
          if (this.value === null && newChildren.isEmpty()) {
            return new _ImmutableTree(null);
          } else {
            return new _ImmutableTree(this.value, newChildren);
          }
        } else {
          return this;
        }
      }
    }
    /**
     * Gets a value from the tree.
     *
     * @param relativePath - Path to get value for.
     * @returns Value at path, or null.
     */
    get(relativePath) {
      if (pathIsEmpty(relativePath)) {
        return this.value;
      } else {
        const front = pathGetFront(relativePath);
        const child2 = this.children.get(front);
        if (child2) {
          return child2.get(pathPopFront(relativePath));
        } else {
          return null;
        }
      }
    }
    /**
     * Replace the subtree at the specified path with the given new tree.
     *
     * @param relativePath - Path to replace subtree for.
     * @param newTree - New tree.
     * @returns Resulting tree.
     */
    setTree(relativePath, newTree) {
      if (pathIsEmpty(relativePath)) {
        return newTree;
      } else {
        const front = pathGetFront(relativePath);
        const child2 = this.children.get(front) || new _ImmutableTree(null);
        const newChild = child2.setTree(pathPopFront(relativePath), newTree);
        let newChildren;
        if (newChild.isEmpty()) {
          newChildren = this.children.remove(front);
        } else {
          newChildren = this.children.insert(front, newChild);
        }
        return new _ImmutableTree(this.value, newChildren);
      }
    }
    /**
     * Performs a depth first fold on this tree. Transforms a tree into a single
     * value, given a function that operates on the path to a node, an optional
     * current value, and a map of child names to folded subtrees
     */
    fold(fn) {
      return this.fold_(newEmptyPath(), fn);
    }
    /**
     * Recursive helper for public-facing fold() method
     */
    fold_(pathSoFar, fn) {
      const accum = {};
      this.children.inorderTraversal((childKey, childTree) => {
        accum[childKey] = childTree.fold_(pathChild(pathSoFar, childKey), fn);
      });
      return fn(pathSoFar, this.value, accum);
    }
    /**
     * Find the first matching value on the given path. Return the result of applying f to it.
     */
    findOnPath(path, f) {
      return this.findOnPath_(path, newEmptyPath(), f);
    }
    findOnPath_(pathToFollow, pathSoFar, f) {
      const result = this.value ? f(pathSoFar, this.value) : false;
      if (result) {
        return result;
      } else {
        if (pathIsEmpty(pathToFollow)) {
          return null;
        } else {
          const front = pathGetFront(pathToFollow);
          const nextChild = this.children.get(front);
          if (nextChild) {
            return nextChild.findOnPath_(pathPopFront(pathToFollow), pathChild(pathSoFar, front), f);
          } else {
            return null;
          }
        }
      }
    }
    foreachOnPath(path, f) {
      return this.foreachOnPath_(path, newEmptyPath(), f);
    }
    foreachOnPath_(pathToFollow, currentRelativePath, f) {
      if (pathIsEmpty(pathToFollow)) {
        return this;
      } else {
        if (this.value) {
          f(currentRelativePath, this.value);
        }
        const front = pathGetFront(pathToFollow);
        const nextChild = this.children.get(front);
        if (nextChild) {
          return nextChild.foreachOnPath_(pathPopFront(pathToFollow), pathChild(currentRelativePath, front), f);
        } else {
          return new _ImmutableTree(null);
        }
      }
    }
    /**
     * Calls the given function for each node in the tree that has a value.
     *
     * @param f - A function to be called with the path from the root of the tree to
     * a node, and the value at that node. Called in depth-first order.
     */
    foreach(f) {
      this.foreach_(newEmptyPath(), f);
    }
    foreach_(currentRelativePath, f) {
      this.children.inorderTraversal((childName, childTree) => {
        childTree.foreach_(pathChild(currentRelativePath, childName), f);
      });
      if (this.value) {
        f(currentRelativePath, this.value);
      }
    }
    foreachChild(f) {
      this.children.inorderTraversal((childName, childTree) => {
        if (childTree.value) {
          f(childName, childTree.value);
        }
      });
    }
  };
  var CompoundWrite = class _CompoundWrite {
    constructor(writeTree_) {
      this.writeTree_ = writeTree_;
    }
    static empty() {
      return new _CompoundWrite(new ImmutableTree(null));
    }
  };
  function compoundWriteAddWrite(compoundWrite, path, node) {
    if (pathIsEmpty(path)) {
      return new CompoundWrite(new ImmutableTree(node));
    } else {
      const rootmost = compoundWrite.writeTree_.findRootMostValueAndPath(path);
      if (rootmost != null) {
        const rootMostPath = rootmost.path;
        let value = rootmost.value;
        const relativePath = newRelativePath(rootMostPath, path);
        value = value.updateChild(relativePath, node);
        return new CompoundWrite(compoundWrite.writeTree_.set(rootMostPath, value));
      } else {
        const subtree = new ImmutableTree(node);
        const newWriteTree2 = compoundWrite.writeTree_.setTree(path, subtree);
        return new CompoundWrite(newWriteTree2);
      }
    }
  }
  function compoundWriteAddWrites(compoundWrite, path, updates) {
    let newWrite = compoundWrite;
    each(updates, (childKey, node) => {
      newWrite = compoundWriteAddWrite(newWrite, pathChild(path, childKey), node);
    });
    return newWrite;
  }
  function compoundWriteRemoveWrite(compoundWrite, path) {
    if (pathIsEmpty(path)) {
      return CompoundWrite.empty();
    } else {
      const newWriteTree2 = compoundWrite.writeTree_.setTree(path, new ImmutableTree(null));
      return new CompoundWrite(newWriteTree2);
    }
  }
  function compoundWriteHasCompleteWrite(compoundWrite, path) {
    return compoundWriteGetCompleteNode(compoundWrite, path) != null;
  }
  function compoundWriteGetCompleteNode(compoundWrite, path) {
    const rootmost = compoundWrite.writeTree_.findRootMostValueAndPath(path);
    if (rootmost != null) {
      return compoundWrite.writeTree_.get(rootmost.path).getChild(newRelativePath(rootmost.path, path));
    } else {
      return null;
    }
  }
  function compoundWriteGetCompleteChildren(compoundWrite) {
    const children = [];
    const node = compoundWrite.writeTree_.value;
    if (node != null) {
      if (!node.isLeafNode()) {
        node.forEachChild(PRIORITY_INDEX, (childName, childNode) => {
          children.push(new NamedNode(childName, childNode));
        });
      }
    } else {
      compoundWrite.writeTree_.children.inorderTraversal((childName, childTree) => {
        if (childTree.value != null) {
          children.push(new NamedNode(childName, childTree.value));
        }
      });
    }
    return children;
  }
  function compoundWriteChildCompoundWrite(compoundWrite, path) {
    if (pathIsEmpty(path)) {
      return compoundWrite;
    } else {
      const shadowingNode = compoundWriteGetCompleteNode(compoundWrite, path);
      if (shadowingNode != null) {
        return new CompoundWrite(new ImmutableTree(shadowingNode));
      } else {
        return new CompoundWrite(compoundWrite.writeTree_.subtree(path));
      }
    }
  }
  function compoundWriteIsEmpty(compoundWrite) {
    return compoundWrite.writeTree_.isEmpty();
  }
  function compoundWriteApply(compoundWrite, node) {
    return applySubtreeWrite(newEmptyPath(), compoundWrite.writeTree_, node);
  }
  function applySubtreeWrite(relativePath, writeTree, node) {
    if (writeTree.value != null) {
      return node.updateChild(relativePath, writeTree.value);
    } else {
      let priorityWrite = null;
      writeTree.children.inorderTraversal((childKey, childTree) => {
        if (childKey === ".priority") {
          assert(childTree.value !== null, "Priority writes must always be leaf nodes");
          priorityWrite = childTree.value;
        } else {
          node = applySubtreeWrite(pathChild(relativePath, childKey), childTree, node);
        }
      });
      if (!node.getChild(relativePath).isEmpty() && priorityWrite !== null) {
        node = node.updateChild(pathChild(relativePath, ".priority"), priorityWrite);
      }
      return node;
    }
  }
  function writeTreeChildWrites(writeTree, path) {
    return newWriteTreeRef(path, writeTree);
  }
  function writeTreeAddOverwrite(writeTree, path, snap, writeId, visible) {
    assert(writeId > writeTree.lastWriteId, "Stacking an older write on top of newer ones");
    if (visible === void 0) {
      visible = true;
    }
    writeTree.allWrites.push({
      path,
      snap,
      writeId,
      visible
    });
    if (visible) {
      writeTree.visibleWrites = compoundWriteAddWrite(writeTree.visibleWrites, path, snap);
    }
    writeTree.lastWriteId = writeId;
  }
  function writeTreeAddMerge(writeTree, path, changedChildren, writeId) {
    assert(writeId > writeTree.lastWriteId, "Stacking an older merge on top of newer ones");
    writeTree.allWrites.push({
      path,
      children: changedChildren,
      writeId,
      visible: true
    });
    writeTree.visibleWrites = compoundWriteAddWrites(writeTree.visibleWrites, path, changedChildren);
    writeTree.lastWriteId = writeId;
  }
  function writeTreeGetWrite(writeTree, writeId) {
    for (let i = 0; i < writeTree.allWrites.length; i++) {
      const record = writeTree.allWrites[i];
      if (record.writeId === writeId) {
        return record;
      }
    }
    return null;
  }
  function writeTreeRemoveWrite(writeTree, writeId) {
    const idx = writeTree.allWrites.findIndex((s) => {
      return s.writeId === writeId;
    });
    assert(idx >= 0, "removeWrite called with nonexistent writeId.");
    const writeToRemove = writeTree.allWrites[idx];
    writeTree.allWrites.splice(idx, 1);
    let removedWriteWasVisible = writeToRemove.visible;
    let removedWriteOverlapsWithOtherWrites = false;
    let i = writeTree.allWrites.length - 1;
    while (removedWriteWasVisible && i >= 0) {
      const currentWrite = writeTree.allWrites[i];
      if (currentWrite.visible) {
        if (i >= idx && writeTreeRecordContainsPath_(currentWrite, writeToRemove.path)) {
          removedWriteWasVisible = false;
        } else if (pathContains(writeToRemove.path, currentWrite.path)) {
          removedWriteOverlapsWithOtherWrites = true;
        }
      }
      i--;
    }
    if (!removedWriteWasVisible) {
      return false;
    } else if (removedWriteOverlapsWithOtherWrites) {
      writeTreeResetTree_(writeTree);
      return true;
    } else {
      if (writeToRemove.snap) {
        writeTree.visibleWrites = compoundWriteRemoveWrite(writeTree.visibleWrites, writeToRemove.path);
      } else {
        const children = writeToRemove.children;
        each(children, (childName) => {
          writeTree.visibleWrites = compoundWriteRemoveWrite(writeTree.visibleWrites, pathChild(writeToRemove.path, childName));
        });
      }
      return true;
    }
  }
  function writeTreeRecordContainsPath_(writeRecord, path) {
    if (writeRecord.snap) {
      return pathContains(writeRecord.path, path);
    } else {
      for (const childName in writeRecord.children) {
        if (writeRecord.children.hasOwnProperty(childName) && pathContains(pathChild(writeRecord.path, childName), path)) {
          return true;
        }
      }
      return false;
    }
  }
  function writeTreeResetTree_(writeTree) {
    writeTree.visibleWrites = writeTreeLayerTree_(writeTree.allWrites, writeTreeDefaultFilter_, newEmptyPath());
    if (writeTree.allWrites.length > 0) {
      writeTree.lastWriteId = writeTree.allWrites[writeTree.allWrites.length - 1].writeId;
    } else {
      writeTree.lastWriteId = -1;
    }
  }
  function writeTreeDefaultFilter_(write) {
    return write.visible;
  }
  function writeTreeLayerTree_(writes, filter, treeRoot) {
    let compoundWrite = CompoundWrite.empty();
    for (let i = 0; i < writes.length; ++i) {
      const write = writes[i];
      if (filter(write)) {
        const writePath = write.path;
        let relativePath;
        if (write.snap) {
          if (pathContains(treeRoot, writePath)) {
            relativePath = newRelativePath(treeRoot, writePath);
            compoundWrite = compoundWriteAddWrite(compoundWrite, relativePath, write.snap);
          } else if (pathContains(writePath, treeRoot)) {
            relativePath = newRelativePath(writePath, treeRoot);
            compoundWrite = compoundWriteAddWrite(compoundWrite, newEmptyPath(), write.snap.getChild(relativePath));
          } else ;
        } else if (write.children) {
          if (pathContains(treeRoot, writePath)) {
            relativePath = newRelativePath(treeRoot, writePath);
            compoundWrite = compoundWriteAddWrites(compoundWrite, relativePath, write.children);
          } else if (pathContains(writePath, treeRoot)) {
            relativePath = newRelativePath(writePath, treeRoot);
            if (pathIsEmpty(relativePath)) {
              compoundWrite = compoundWriteAddWrites(compoundWrite, newEmptyPath(), write.children);
            } else {
              const child2 = safeGet(write.children, pathGetFront(relativePath));
              if (child2) {
                const deepNode = child2.getChild(pathPopFront(relativePath));
                compoundWrite = compoundWriteAddWrite(compoundWrite, newEmptyPath(), deepNode);
              }
            }
          } else ;
        } else {
          throw assertionError("WriteRecord should have .snap or .children");
        }
      }
    }
    return compoundWrite;
  }
  function writeTreeCalcCompleteEventCache(writeTree, treePath, completeServerCache, writeIdsToExclude, includeHiddenWrites) {
    if (!writeIdsToExclude && !includeHiddenWrites) {
      const shadowingNode = compoundWriteGetCompleteNode(writeTree.visibleWrites, treePath);
      if (shadowingNode != null) {
        return shadowingNode;
      } else {
        const subMerge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, treePath);
        if (compoundWriteIsEmpty(subMerge)) {
          return completeServerCache;
        } else if (completeServerCache == null && !compoundWriteHasCompleteWrite(subMerge, newEmptyPath())) {
          return null;
        } else {
          const layeredCache = completeServerCache || ChildrenNode.EMPTY_NODE;
          return compoundWriteApply(subMerge, layeredCache);
        }
      }
    } else {
      const merge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, treePath);
      if (!includeHiddenWrites && compoundWriteIsEmpty(merge)) {
        return completeServerCache;
      } else {
        if (!includeHiddenWrites && completeServerCache == null && !compoundWriteHasCompleteWrite(merge, newEmptyPath())) {
          return null;
        } else {
          const filter = function(write) {
            return (write.visible || includeHiddenWrites) && (!writeIdsToExclude || !~writeIdsToExclude.indexOf(write.writeId)) && (pathContains(write.path, treePath) || pathContains(treePath, write.path));
          };
          const mergeAtPath = writeTreeLayerTree_(writeTree.allWrites, filter, treePath);
          const layeredCache = completeServerCache || ChildrenNode.EMPTY_NODE;
          return compoundWriteApply(mergeAtPath, layeredCache);
        }
      }
    }
  }
  function writeTreeCalcCompleteEventChildren(writeTree, treePath, completeServerChildren) {
    let completeChildren = ChildrenNode.EMPTY_NODE;
    const topLevelSet = compoundWriteGetCompleteNode(writeTree.visibleWrites, treePath);
    if (topLevelSet) {
      if (!topLevelSet.isLeafNode()) {
        topLevelSet.forEachChild(PRIORITY_INDEX, (childName, childSnap) => {
          completeChildren = completeChildren.updateImmediateChild(childName, childSnap);
        });
      }
      return completeChildren;
    } else if (completeServerChildren) {
      const merge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, treePath);
      completeServerChildren.forEachChild(PRIORITY_INDEX, (childName, childNode) => {
        const node = compoundWriteApply(compoundWriteChildCompoundWrite(merge, new Path(childName)), childNode);
        completeChildren = completeChildren.updateImmediateChild(childName, node);
      });
      compoundWriteGetCompleteChildren(merge).forEach((namedNode) => {
        completeChildren = completeChildren.updateImmediateChild(namedNode.name, namedNode.node);
      });
      return completeChildren;
    } else {
      const merge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, treePath);
      compoundWriteGetCompleteChildren(merge).forEach((namedNode) => {
        completeChildren = completeChildren.updateImmediateChild(namedNode.name, namedNode.node);
      });
      return completeChildren;
    }
  }
  function writeTreeCalcEventCacheAfterServerOverwrite(writeTree, treePath, childPath, existingEventSnap, existingServerSnap) {
    assert(existingEventSnap || existingServerSnap, "Either existingEventSnap or existingServerSnap must exist");
    const path = pathChild(treePath, childPath);
    if (compoundWriteHasCompleteWrite(writeTree.visibleWrites, path)) {
      return null;
    } else {
      const childMerge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, path);
      if (compoundWriteIsEmpty(childMerge)) {
        return existingServerSnap.getChild(childPath);
      } else {
        return compoundWriteApply(childMerge, existingServerSnap.getChild(childPath));
      }
    }
  }
  function writeTreeCalcCompleteChild(writeTree, treePath, childKey, existingServerSnap) {
    const path = pathChild(treePath, childKey);
    const shadowingNode = compoundWriteGetCompleteNode(writeTree.visibleWrites, path);
    if (shadowingNode != null) {
      return shadowingNode;
    } else {
      if (existingServerSnap.isCompleteForChild(childKey)) {
        const childMerge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, path);
        return compoundWriteApply(childMerge, existingServerSnap.getNode().getImmediateChild(childKey));
      } else {
        return null;
      }
    }
  }
  function writeTreeShadowingWrite(writeTree, path) {
    return compoundWriteGetCompleteNode(writeTree.visibleWrites, path);
  }
  function writeTreeCalcIndexedSlice(writeTree, treePath, completeServerData, startPost, count, reverse, index) {
    let toIterate;
    const merge = compoundWriteChildCompoundWrite(writeTree.visibleWrites, treePath);
    const shadowingNode = compoundWriteGetCompleteNode(merge, newEmptyPath());
    if (shadowingNode != null) {
      toIterate = shadowingNode;
    } else if (completeServerData != null) {
      toIterate = compoundWriteApply(merge, completeServerData);
    } else {
      return [];
    }
    toIterate = toIterate.withIndex(index);
    if (!toIterate.isEmpty() && !toIterate.isLeafNode()) {
      const nodes = [];
      const cmp = index.getCompare();
      const iter = reverse ? toIterate.getReverseIteratorFrom(startPost, index) : toIterate.getIteratorFrom(startPost, index);
      let next = iter.getNext();
      while (next && nodes.length < count) {
        if (cmp(next, startPost) !== 0) {
          nodes.push(next);
        }
        next = iter.getNext();
      }
      return nodes;
    } else {
      return [];
    }
  }
  function newWriteTree() {
    return {
      visibleWrites: CompoundWrite.empty(),
      allWrites: [],
      lastWriteId: -1
    };
  }
  function writeTreeRefCalcCompleteEventCache(writeTreeRef, completeServerCache, writeIdsToExclude, includeHiddenWrites) {
    return writeTreeCalcCompleteEventCache(writeTreeRef.writeTree, writeTreeRef.treePath, completeServerCache, writeIdsToExclude, includeHiddenWrites);
  }
  function writeTreeRefCalcCompleteEventChildren(writeTreeRef, completeServerChildren) {
    return writeTreeCalcCompleteEventChildren(writeTreeRef.writeTree, writeTreeRef.treePath, completeServerChildren);
  }
  function writeTreeRefCalcEventCacheAfterServerOverwrite(writeTreeRef, path, existingEventSnap, existingServerSnap) {
    return writeTreeCalcEventCacheAfterServerOverwrite(writeTreeRef.writeTree, writeTreeRef.treePath, path, existingEventSnap, existingServerSnap);
  }
  function writeTreeRefShadowingWrite(writeTreeRef, path) {
    return writeTreeShadowingWrite(writeTreeRef.writeTree, pathChild(writeTreeRef.treePath, path));
  }
  function writeTreeRefCalcIndexedSlice(writeTreeRef, completeServerData, startPost, count, reverse, index) {
    return writeTreeCalcIndexedSlice(writeTreeRef.writeTree, writeTreeRef.treePath, completeServerData, startPost, count, reverse, index);
  }
  function writeTreeRefCalcCompleteChild(writeTreeRef, childKey, existingServerCache) {
    return writeTreeCalcCompleteChild(writeTreeRef.writeTree, writeTreeRef.treePath, childKey, existingServerCache);
  }
  function writeTreeRefChild(writeTreeRef, childName) {
    return newWriteTreeRef(pathChild(writeTreeRef.treePath, childName), writeTreeRef.writeTree);
  }
  function newWriteTreeRef(path, writeTree) {
    return {
      treePath: path,
      writeTree
    };
  }
  var ChildChangeAccumulator = class {
    constructor() {
      this.changeMap = /* @__PURE__ */ new Map();
    }
    trackChildChange(change) {
      const type = change.type;
      const childKey = change.childName;
      assert(type === "child_added" || type === "child_changed" || type === "child_removed", "Only child changes supported for tracking");
      assert(childKey !== ".priority", "Only non-priority child changes can be tracked.");
      const oldChange = this.changeMap.get(childKey);
      if (oldChange) {
        const oldType = oldChange.type;
        if (type === "child_added" && oldType === "child_removed") {
          this.changeMap.set(childKey, changeChildChanged(childKey, change.snapshotNode, oldChange.snapshotNode));
        } else if (type === "child_removed" && oldType === "child_added") {
          this.changeMap.delete(childKey);
        } else if (type === "child_removed" && oldType === "child_changed") {
          this.changeMap.set(childKey, changeChildRemoved(childKey, oldChange.oldSnap));
        } else if (type === "child_changed" && oldType === "child_added") {
          this.changeMap.set(childKey, changeChildAdded(childKey, change.snapshotNode));
        } else if (type === "child_changed" && oldType === "child_changed") {
          this.changeMap.set(childKey, changeChildChanged(childKey, change.snapshotNode, oldChange.oldSnap));
        } else {
          throw assertionError("Illegal combination of changes: " + change + " occurred after " + oldChange);
        }
      } else {
        this.changeMap.set(childKey, change);
      }
    }
    getChanges() {
      return Array.from(this.changeMap.values());
    }
  };
  var NoCompleteChildSource_ = class {
    getCompleteChild(childKey) {
      return null;
    }
    getChildAfterChild(index, child2, reverse) {
      return null;
    }
  };
  var NO_COMPLETE_CHILD_SOURCE = new NoCompleteChildSource_();
  var WriteTreeCompleteChildSource = class {
    constructor(writes_, viewCache_, optCompleteServerCache_ = null) {
      this.writes_ = writes_;
      this.viewCache_ = viewCache_;
      this.optCompleteServerCache_ = optCompleteServerCache_;
    }
    getCompleteChild(childKey) {
      const node = this.viewCache_.eventCache;
      if (node.isCompleteForChild(childKey)) {
        return node.getNode().getImmediateChild(childKey);
      } else {
        const serverNode = this.optCompleteServerCache_ != null ? new CacheNode(this.optCompleteServerCache_, true, false) : this.viewCache_.serverCache;
        return writeTreeRefCalcCompleteChild(this.writes_, childKey, serverNode);
      }
    }
    getChildAfterChild(index, child2, reverse) {
      const completeServerData = this.optCompleteServerCache_ != null ? this.optCompleteServerCache_ : viewCacheGetCompleteServerSnap(this.viewCache_);
      const nodes = writeTreeRefCalcIndexedSlice(this.writes_, completeServerData, child2, 1, reverse, index);
      if (nodes.length === 0) {
        return null;
      } else {
        return nodes[0];
      }
    }
  };
  function newViewProcessor(filter) {
    return { filter };
  }
  function viewProcessorAssertIndexed(viewProcessor, viewCache) {
    assert(viewCache.eventCache.getNode().isIndexed(viewProcessor.filter.getIndex()), "Event snap not indexed");
    assert(viewCache.serverCache.getNode().isIndexed(viewProcessor.filter.getIndex()), "Server snap not indexed");
  }
  function viewProcessorApplyOperation(viewProcessor, oldViewCache, operation, writesCache, completeCache) {
    const accumulator = new ChildChangeAccumulator();
    let newViewCache2, filterServerNode;
    if (operation.type === OperationType2.OVERWRITE) {
      const overwrite = operation;
      if (overwrite.source.fromUser) {
        newViewCache2 = viewProcessorApplyUserOverwrite(viewProcessor, oldViewCache, overwrite.path, overwrite.snap, writesCache, completeCache, accumulator);
      } else {
        assert(overwrite.source.fromServer, "Unknown source.");
        filterServerNode = overwrite.source.tagged || oldViewCache.serverCache.isFiltered() && !pathIsEmpty(overwrite.path);
        newViewCache2 = viewProcessorApplyServerOverwrite(viewProcessor, oldViewCache, overwrite.path, overwrite.snap, writesCache, completeCache, filterServerNode, accumulator);
      }
    } else if (operation.type === OperationType2.MERGE) {
      const merge = operation;
      if (merge.source.fromUser) {
        newViewCache2 = viewProcessorApplyUserMerge(viewProcessor, oldViewCache, merge.path, merge.children, writesCache, completeCache, accumulator);
      } else {
        assert(merge.source.fromServer, "Unknown source.");
        filterServerNode = merge.source.tagged || oldViewCache.serverCache.isFiltered();
        newViewCache2 = viewProcessorApplyServerMerge(viewProcessor, oldViewCache, merge.path, merge.children, writesCache, completeCache, filterServerNode, accumulator);
      }
    } else if (operation.type === OperationType2.ACK_USER_WRITE) {
      const ackUserWrite = operation;
      if (!ackUserWrite.revert) {
        newViewCache2 = viewProcessorAckUserWrite(viewProcessor, oldViewCache, ackUserWrite.path, ackUserWrite.affectedTree, writesCache, completeCache, accumulator);
      } else {
        newViewCache2 = viewProcessorRevertUserWrite(viewProcessor, oldViewCache, ackUserWrite.path, writesCache, completeCache, accumulator);
      }
    } else if (operation.type === OperationType2.LISTEN_COMPLETE) {
      newViewCache2 = viewProcessorListenComplete(viewProcessor, oldViewCache, operation.path, writesCache, accumulator);
    } else {
      throw assertionError("Unknown operation type: " + operation.type);
    }
    const changes = accumulator.getChanges();
    viewProcessorMaybeAddValueEvent(oldViewCache, newViewCache2, changes);
    return { viewCache: newViewCache2, changes };
  }
  function viewProcessorMaybeAddValueEvent(oldViewCache, newViewCache2, accumulator) {
    const eventSnap = newViewCache2.eventCache;
    if (eventSnap.isFullyInitialized()) {
      const isLeafOrEmpty = eventSnap.getNode().isLeafNode() || eventSnap.getNode().isEmpty();
      const oldCompleteSnap = viewCacheGetCompleteEventSnap(oldViewCache);
      if (accumulator.length > 0 || !oldViewCache.eventCache.isFullyInitialized() || isLeafOrEmpty && !eventSnap.getNode().equals(oldCompleteSnap) || !eventSnap.getNode().getPriority().equals(oldCompleteSnap.getPriority())) {
        accumulator.push(changeValue(viewCacheGetCompleteEventSnap(newViewCache2)));
      }
    }
  }
  function viewProcessorGenerateEventCacheAfterServerEvent(viewProcessor, viewCache, changePath, writesCache, source, accumulator) {
    const oldEventSnap = viewCache.eventCache;
    if (writeTreeRefShadowingWrite(writesCache, changePath) != null) {
      return viewCache;
    } else {
      let newEventCache, serverNode;
      if (pathIsEmpty(changePath)) {
        assert(viewCache.serverCache.isFullyInitialized(), "If change path is empty, we must have complete server data");
        if (viewCache.serverCache.isFiltered()) {
          const serverCache = viewCacheGetCompleteServerSnap(viewCache);
          const completeChildren = serverCache instanceof ChildrenNode ? serverCache : ChildrenNode.EMPTY_NODE;
          const completeEventChildren = writeTreeRefCalcCompleteEventChildren(writesCache, completeChildren);
          newEventCache = viewProcessor.filter.updateFullNode(viewCache.eventCache.getNode(), completeEventChildren, accumulator);
        } else {
          const completeNode = writeTreeRefCalcCompleteEventCache(writesCache, viewCacheGetCompleteServerSnap(viewCache));
          newEventCache = viewProcessor.filter.updateFullNode(viewCache.eventCache.getNode(), completeNode, accumulator);
        }
      } else {
        const childKey = pathGetFront(changePath);
        if (childKey === ".priority") {
          assert(pathGetLength(changePath) === 1, "Can't have a priority with additional path components");
          const oldEventNode = oldEventSnap.getNode();
          serverNode = viewCache.serverCache.getNode();
          const updatedPriority = writeTreeRefCalcEventCacheAfterServerOverwrite(writesCache, changePath, oldEventNode, serverNode);
          if (updatedPriority != null) {
            newEventCache = viewProcessor.filter.updatePriority(oldEventNode, updatedPriority);
          } else {
            newEventCache = oldEventSnap.getNode();
          }
        } else {
          const childChangePath = pathPopFront(changePath);
          let newEventChild;
          if (oldEventSnap.isCompleteForChild(childKey)) {
            serverNode = viewCache.serverCache.getNode();
            const eventChildUpdate = writeTreeRefCalcEventCacheAfterServerOverwrite(writesCache, changePath, oldEventSnap.getNode(), serverNode);
            if (eventChildUpdate != null) {
              newEventChild = oldEventSnap.getNode().getImmediateChild(childKey).updateChild(childChangePath, eventChildUpdate);
            } else {
              newEventChild = oldEventSnap.getNode().getImmediateChild(childKey);
            }
          } else {
            newEventChild = writeTreeRefCalcCompleteChild(writesCache, childKey, viewCache.serverCache);
          }
          if (newEventChild != null) {
            newEventCache = viewProcessor.filter.updateChild(oldEventSnap.getNode(), childKey, newEventChild, childChangePath, source, accumulator);
          } else {
            newEventCache = oldEventSnap.getNode();
          }
        }
      }
      return viewCacheUpdateEventSnap(viewCache, newEventCache, oldEventSnap.isFullyInitialized() || pathIsEmpty(changePath), viewProcessor.filter.filtersNodes());
    }
  }
  function viewProcessorApplyServerOverwrite(viewProcessor, oldViewCache, changePath, changedSnap, writesCache, completeCache, filterServerNode, accumulator) {
    const oldServerSnap = oldViewCache.serverCache;
    let newServerCache;
    const serverFilter = filterServerNode ? viewProcessor.filter : viewProcessor.filter.getIndexedFilter();
    if (pathIsEmpty(changePath)) {
      newServerCache = serverFilter.updateFullNode(oldServerSnap.getNode(), changedSnap, null);
    } else if (serverFilter.filtersNodes() && !oldServerSnap.isFiltered()) {
      const newServerNode = oldServerSnap.getNode().updateChild(changePath, changedSnap);
      newServerCache = serverFilter.updateFullNode(oldServerSnap.getNode(), newServerNode, null);
    } else {
      const childKey = pathGetFront(changePath);
      if (!oldServerSnap.isCompleteForPath(changePath) && pathGetLength(changePath) > 1) {
        return oldViewCache;
      }
      const childChangePath = pathPopFront(changePath);
      const childNode = oldServerSnap.getNode().getImmediateChild(childKey);
      const newChildNode = childNode.updateChild(childChangePath, changedSnap);
      if (childKey === ".priority") {
        newServerCache = serverFilter.updatePriority(oldServerSnap.getNode(), newChildNode);
      } else {
        newServerCache = serverFilter.updateChild(oldServerSnap.getNode(), childKey, newChildNode, childChangePath, NO_COMPLETE_CHILD_SOURCE, null);
      }
    }
    const newViewCache2 = viewCacheUpdateServerSnap(oldViewCache, newServerCache, oldServerSnap.isFullyInitialized() || pathIsEmpty(changePath), serverFilter.filtersNodes());
    const source = new WriteTreeCompleteChildSource(writesCache, newViewCache2, completeCache);
    return viewProcessorGenerateEventCacheAfterServerEvent(viewProcessor, newViewCache2, changePath, writesCache, source, accumulator);
  }
  function viewProcessorApplyUserOverwrite(viewProcessor, oldViewCache, changePath, changedSnap, writesCache, completeCache, accumulator) {
    const oldEventSnap = oldViewCache.eventCache;
    let newViewCache2, newEventCache;
    const source = new WriteTreeCompleteChildSource(writesCache, oldViewCache, completeCache);
    if (pathIsEmpty(changePath)) {
      newEventCache = viewProcessor.filter.updateFullNode(oldViewCache.eventCache.getNode(), changedSnap, accumulator);
      newViewCache2 = viewCacheUpdateEventSnap(oldViewCache, newEventCache, true, viewProcessor.filter.filtersNodes());
    } else {
      const childKey = pathGetFront(changePath);
      if (childKey === ".priority") {
        newEventCache = viewProcessor.filter.updatePriority(oldViewCache.eventCache.getNode(), changedSnap);
        newViewCache2 = viewCacheUpdateEventSnap(oldViewCache, newEventCache, oldEventSnap.isFullyInitialized(), oldEventSnap.isFiltered());
      } else {
        const childChangePath = pathPopFront(changePath);
        const oldChild = oldEventSnap.getNode().getImmediateChild(childKey);
        let newChild;
        if (pathIsEmpty(childChangePath)) {
          newChild = changedSnap;
        } else {
          const childNode = source.getCompleteChild(childKey);
          if (childNode != null) {
            if (pathGetBack(childChangePath) === ".priority" && childNode.getChild(pathParent(childChangePath)).isEmpty()) {
              newChild = childNode;
            } else {
              newChild = childNode.updateChild(childChangePath, changedSnap);
            }
          } else {
            newChild = ChildrenNode.EMPTY_NODE;
          }
        }
        if (!oldChild.equals(newChild)) {
          const newEventSnap = viewProcessor.filter.updateChild(oldEventSnap.getNode(), childKey, newChild, childChangePath, source, accumulator);
          newViewCache2 = viewCacheUpdateEventSnap(oldViewCache, newEventSnap, oldEventSnap.isFullyInitialized(), viewProcessor.filter.filtersNodes());
        } else {
          newViewCache2 = oldViewCache;
        }
      }
    }
    return newViewCache2;
  }
  function viewProcessorCacheHasChild(viewCache, childKey) {
    return viewCache.eventCache.isCompleteForChild(childKey);
  }
  function viewProcessorApplyUserMerge(viewProcessor, viewCache, path, changedChildren, writesCache, serverCache, accumulator) {
    let curViewCache = viewCache;
    changedChildren.foreach((relativePath, childNode) => {
      const writePath = pathChild(path, relativePath);
      if (viewProcessorCacheHasChild(viewCache, pathGetFront(writePath))) {
        curViewCache = viewProcessorApplyUserOverwrite(viewProcessor, curViewCache, writePath, childNode, writesCache, serverCache, accumulator);
      }
    });
    changedChildren.foreach((relativePath, childNode) => {
      const writePath = pathChild(path, relativePath);
      if (!viewProcessorCacheHasChild(viewCache, pathGetFront(writePath))) {
        curViewCache = viewProcessorApplyUserOverwrite(viewProcessor, curViewCache, writePath, childNode, writesCache, serverCache, accumulator);
      }
    });
    return curViewCache;
  }
  function viewProcessorApplyMerge(viewProcessor, node, merge) {
    merge.foreach((relativePath, childNode) => {
      node = node.updateChild(relativePath, childNode);
    });
    return node;
  }
  function viewProcessorApplyServerMerge(viewProcessor, viewCache, path, changedChildren, writesCache, serverCache, filterServerNode, accumulator) {
    if (viewCache.serverCache.getNode().isEmpty() && !viewCache.serverCache.isFullyInitialized()) {
      return viewCache;
    }
    let curViewCache = viewCache;
    let viewMergeTree;
    if (pathIsEmpty(path)) {
      viewMergeTree = changedChildren;
    } else {
      viewMergeTree = new ImmutableTree(null).setTree(path, changedChildren);
    }
    const serverNode = viewCache.serverCache.getNode();
    viewMergeTree.children.inorderTraversal((childKey, childTree) => {
      if (serverNode.hasChild(childKey)) {
        const serverChild = viewCache.serverCache.getNode().getImmediateChild(childKey);
        const newChild = viewProcessorApplyMerge(viewProcessor, serverChild, childTree);
        curViewCache = viewProcessorApplyServerOverwrite(viewProcessor, curViewCache, new Path(childKey), newChild, writesCache, serverCache, filterServerNode, accumulator);
      }
    });
    viewMergeTree.children.inorderTraversal((childKey, childMergeTree) => {
      const isUnknownDeepMerge = !viewCache.serverCache.isCompleteForChild(childKey) && childMergeTree.value === null;
      if (!serverNode.hasChild(childKey) && !isUnknownDeepMerge) {
        const serverChild = viewCache.serverCache.getNode().getImmediateChild(childKey);
        const newChild = viewProcessorApplyMerge(viewProcessor, serverChild, childMergeTree);
        curViewCache = viewProcessorApplyServerOverwrite(viewProcessor, curViewCache, new Path(childKey), newChild, writesCache, serverCache, filterServerNode, accumulator);
      }
    });
    return curViewCache;
  }
  function viewProcessorAckUserWrite(viewProcessor, viewCache, ackPath, affectedTree, writesCache, completeCache, accumulator) {
    if (writeTreeRefShadowingWrite(writesCache, ackPath) != null) {
      return viewCache;
    }
    const filterServerNode = viewCache.serverCache.isFiltered();
    const serverCache = viewCache.serverCache;
    if (affectedTree.value != null) {
      if (pathIsEmpty(ackPath) && serverCache.isFullyInitialized() || serverCache.isCompleteForPath(ackPath)) {
        return viewProcessorApplyServerOverwrite(viewProcessor, viewCache, ackPath, serverCache.getNode().getChild(ackPath), writesCache, completeCache, filterServerNode, accumulator);
      } else if (pathIsEmpty(ackPath)) {
        let changedChildren = new ImmutableTree(null);
        serverCache.getNode().forEachChild(KEY_INDEX, (name5, node) => {
          changedChildren = changedChildren.set(new Path(name5), node);
        });
        return viewProcessorApplyServerMerge(viewProcessor, viewCache, ackPath, changedChildren, writesCache, completeCache, filterServerNode, accumulator);
      } else {
        return viewCache;
      }
    } else {
      let changedChildren = new ImmutableTree(null);
      affectedTree.foreach((mergePath, value) => {
        const serverCachePath = pathChild(ackPath, mergePath);
        if (serverCache.isCompleteForPath(serverCachePath)) {
          changedChildren = changedChildren.set(mergePath, serverCache.getNode().getChild(serverCachePath));
        }
      });
      return viewProcessorApplyServerMerge(viewProcessor, viewCache, ackPath, changedChildren, writesCache, completeCache, filterServerNode, accumulator);
    }
  }
  function viewProcessorListenComplete(viewProcessor, viewCache, path, writesCache, accumulator) {
    const oldServerNode = viewCache.serverCache;
    const newViewCache2 = viewCacheUpdateServerSnap(viewCache, oldServerNode.getNode(), oldServerNode.isFullyInitialized() || pathIsEmpty(path), oldServerNode.isFiltered());
    return viewProcessorGenerateEventCacheAfterServerEvent(viewProcessor, newViewCache2, path, writesCache, NO_COMPLETE_CHILD_SOURCE, accumulator);
  }
  function viewProcessorRevertUserWrite(viewProcessor, viewCache, path, writesCache, completeServerCache, accumulator) {
    let complete;
    if (writeTreeRefShadowingWrite(writesCache, path) != null) {
      return viewCache;
    } else {
      const source = new WriteTreeCompleteChildSource(writesCache, viewCache, completeServerCache);
      const oldEventCache = viewCache.eventCache.getNode();
      let newEventCache;
      if (pathIsEmpty(path) || pathGetFront(path) === ".priority") {
        let newNode;
        if (viewCache.serverCache.isFullyInitialized()) {
          newNode = writeTreeRefCalcCompleteEventCache(writesCache, viewCacheGetCompleteServerSnap(viewCache));
        } else {
          const serverChildren = viewCache.serverCache.getNode();
          assert(serverChildren instanceof ChildrenNode, "serverChildren would be complete if leaf node");
          newNode = writeTreeRefCalcCompleteEventChildren(writesCache, serverChildren);
        }
        newNode = newNode;
        newEventCache = viewProcessor.filter.updateFullNode(oldEventCache, newNode, accumulator);
      } else {
        const childKey = pathGetFront(path);
        let newChild = writeTreeRefCalcCompleteChild(writesCache, childKey, viewCache.serverCache);
        if (newChild == null && viewCache.serverCache.isCompleteForChild(childKey)) {
          newChild = oldEventCache.getImmediateChild(childKey);
        }
        if (newChild != null) {
          newEventCache = viewProcessor.filter.updateChild(oldEventCache, childKey, newChild, pathPopFront(path), source, accumulator);
        } else if (viewCache.eventCache.getNode().hasChild(childKey)) {
          newEventCache = viewProcessor.filter.updateChild(oldEventCache, childKey, ChildrenNode.EMPTY_NODE, pathPopFront(path), source, accumulator);
        } else {
          newEventCache = oldEventCache;
        }
        if (newEventCache.isEmpty() && viewCache.serverCache.isFullyInitialized()) {
          complete = writeTreeRefCalcCompleteEventCache(writesCache, viewCacheGetCompleteServerSnap(viewCache));
          if (complete.isLeafNode()) {
            newEventCache = viewProcessor.filter.updateFullNode(newEventCache, complete, accumulator);
          }
        }
      }
      complete = viewCache.serverCache.isFullyInitialized() || writeTreeRefShadowingWrite(writesCache, newEmptyPath()) != null;
      return viewCacheUpdateEventSnap(viewCache, newEventCache, complete, viewProcessor.filter.filtersNodes());
    }
  }
  var View = class {
    constructor(query_, initialViewCache) {
      this.query_ = query_;
      this.eventRegistrations_ = [];
      const params = this.query_._queryParams;
      const indexFilter = new IndexedFilter(params.getIndex());
      const filter = queryParamsGetNodeFilter(params);
      this.processor_ = newViewProcessor(filter);
      const initialServerCache = initialViewCache.serverCache;
      const initialEventCache = initialViewCache.eventCache;
      const serverSnap = indexFilter.updateFullNode(ChildrenNode.EMPTY_NODE, initialServerCache.getNode(), null);
      const eventSnap = filter.updateFullNode(ChildrenNode.EMPTY_NODE, initialEventCache.getNode(), null);
      const newServerCache = new CacheNode(serverSnap, initialServerCache.isFullyInitialized(), indexFilter.filtersNodes());
      const newEventCache = new CacheNode(eventSnap, initialEventCache.isFullyInitialized(), filter.filtersNodes());
      this.viewCache_ = newViewCache(newEventCache, newServerCache);
      this.eventGenerator_ = new EventGenerator(this.query_);
    }
    get query() {
      return this.query_;
    }
  };
  function viewGetServerCache(view) {
    return view.viewCache_.serverCache.getNode();
  }
  function viewGetCompleteNode(view) {
    return viewCacheGetCompleteEventSnap(view.viewCache_);
  }
  function viewGetCompleteServerCache(view, path) {
    const cache = viewCacheGetCompleteServerSnap(view.viewCache_);
    if (cache) {
      if (view.query._queryParams.loadsAllData() || !pathIsEmpty(path) && !cache.getImmediateChild(pathGetFront(path)).isEmpty()) {
        return cache.getChild(path);
      }
    }
    return null;
  }
  function viewIsEmpty(view) {
    return view.eventRegistrations_.length === 0;
  }
  function viewAddEventRegistration(view, eventRegistration) {
    view.eventRegistrations_.push(eventRegistration);
  }
  function viewRemoveEventRegistration(view, eventRegistration, cancelError) {
    const cancelEvents = [];
    if (cancelError) {
      assert(eventRegistration == null, "A cancel should cancel all event registrations.");
      const path = view.query._path;
      view.eventRegistrations_.forEach((registration) => {
        const maybeEvent = registration.createCancelEvent(cancelError, path);
        if (maybeEvent) {
          cancelEvents.push(maybeEvent);
        }
      });
    }
    if (eventRegistration) {
      let remaining = [];
      for (let i = 0; i < view.eventRegistrations_.length; ++i) {
        const existing = view.eventRegistrations_[i];
        if (!existing.matches(eventRegistration)) {
          remaining.push(existing);
        } else if (eventRegistration.hasAnyCallback()) {
          remaining = remaining.concat(view.eventRegistrations_.slice(i + 1));
          break;
        }
      }
      view.eventRegistrations_ = remaining;
    } else {
      view.eventRegistrations_ = [];
    }
    return cancelEvents;
  }
  function viewApplyOperation(view, operation, writesCache, completeServerCache) {
    if (operation.type === OperationType2.MERGE && operation.source.queryId !== null) {
      assert(viewCacheGetCompleteServerSnap(view.viewCache_), "We should always have a full cache before handling merges");
      assert(viewCacheGetCompleteEventSnap(view.viewCache_), "Missing event cache, even though we have a server cache");
    }
    const oldViewCache = view.viewCache_;
    const result = viewProcessorApplyOperation(view.processor_, oldViewCache, operation, writesCache, completeServerCache);
    viewProcessorAssertIndexed(view.processor_, result.viewCache);
    assert(result.viewCache.serverCache.isFullyInitialized() || !oldViewCache.serverCache.isFullyInitialized(), "Once a server snap is complete, it should never go back");
    view.viewCache_ = result.viewCache;
    return viewGenerateEventsForChanges_(view, result.changes, result.viewCache.eventCache.getNode(), null);
  }
  function viewGetInitialEvents(view, registration) {
    const eventSnap = view.viewCache_.eventCache;
    const initialChanges = [];
    if (!eventSnap.getNode().isLeafNode()) {
      const eventNode = eventSnap.getNode();
      eventNode.forEachChild(PRIORITY_INDEX, (key, childNode) => {
        initialChanges.push(changeChildAdded(key, childNode));
      });
    }
    if (eventSnap.isFullyInitialized()) {
      initialChanges.push(changeValue(eventSnap.getNode()));
    }
    return viewGenerateEventsForChanges_(view, initialChanges, eventSnap.getNode(), registration);
  }
  function viewGenerateEventsForChanges_(view, changes, eventCache, eventRegistration) {
    const registrations = eventRegistration ? [eventRegistration] : view.eventRegistrations_;
    return eventGeneratorGenerateEventsForChanges(view.eventGenerator_, changes, eventCache, registrations);
  }
  var referenceConstructor$1;
  var SyncPoint = class {
    constructor() {
      this.views = /* @__PURE__ */ new Map();
    }
  };
  function syncPointSetReferenceConstructor(val) {
    assert(!referenceConstructor$1, "__referenceConstructor has already been defined");
    referenceConstructor$1 = val;
  }
  function syncPointGetReferenceConstructor() {
    assert(referenceConstructor$1, "Reference.ts has not been loaded");
    return referenceConstructor$1;
  }
  function syncPointIsEmpty(syncPoint) {
    return syncPoint.views.size === 0;
  }
  function syncPointApplyOperation(syncPoint, operation, writesCache, optCompleteServerCache) {
    const queryId = operation.source.queryId;
    if (queryId !== null) {
      const view = syncPoint.views.get(queryId);
      assert(view != null, "SyncTree gave us an op for an invalid query.");
      return viewApplyOperation(view, operation, writesCache, optCompleteServerCache);
    } else {
      let events = [];
      for (const view of syncPoint.views.values()) {
        events = events.concat(viewApplyOperation(view, operation, writesCache, optCompleteServerCache));
      }
      return events;
    }
  }
  function syncPointGetView(syncPoint, query2, writesCache, serverCache, serverCacheComplete) {
    const queryId = query2._queryIdentifier;
    const view = syncPoint.views.get(queryId);
    if (!view) {
      let eventCache = writeTreeRefCalcCompleteEventCache(writesCache, serverCacheComplete ? serverCache : null);
      let eventCacheComplete = false;
      if (eventCache) {
        eventCacheComplete = true;
      } else if (serverCache instanceof ChildrenNode) {
        eventCache = writeTreeRefCalcCompleteEventChildren(writesCache, serverCache);
        eventCacheComplete = false;
      } else {
        eventCache = ChildrenNode.EMPTY_NODE;
        eventCacheComplete = false;
      }
      const viewCache = newViewCache(new CacheNode(eventCache, eventCacheComplete, false), new CacheNode(serverCache, serverCacheComplete, false));
      return new View(query2, viewCache);
    }
    return view;
  }
  function syncPointAddEventRegistration(syncPoint, query2, eventRegistration, writesCache, serverCache, serverCacheComplete) {
    const view = syncPointGetView(syncPoint, query2, writesCache, serverCache, serverCacheComplete);
    if (!syncPoint.views.has(query2._queryIdentifier)) {
      syncPoint.views.set(query2._queryIdentifier, view);
    }
    viewAddEventRegistration(view, eventRegistration);
    return viewGetInitialEvents(view, eventRegistration);
  }
  function syncPointRemoveEventRegistration(syncPoint, query2, eventRegistration, cancelError) {
    const queryId = query2._queryIdentifier;
    const removed = [];
    let cancelEvents = [];
    const hadCompleteView = syncPointHasCompleteView(syncPoint);
    if (queryId === "default") {
      for (const [viewQueryId, view] of syncPoint.views.entries()) {
        cancelEvents = cancelEvents.concat(viewRemoveEventRegistration(view, eventRegistration, cancelError));
        if (viewIsEmpty(view)) {
          syncPoint.views.delete(viewQueryId);
          if (!view.query._queryParams.loadsAllData()) {
            removed.push(view.query);
          }
        }
      }
    } else {
      const view = syncPoint.views.get(queryId);
      if (view) {
        cancelEvents = cancelEvents.concat(viewRemoveEventRegistration(view, eventRegistration, cancelError));
        if (viewIsEmpty(view)) {
          syncPoint.views.delete(queryId);
          if (!view.query._queryParams.loadsAllData()) {
            removed.push(view.query);
          }
        }
      }
    }
    if (hadCompleteView && !syncPointHasCompleteView(syncPoint)) {
      removed.push(new (syncPointGetReferenceConstructor())(query2._repo, query2._path));
    }
    return { removed, events: cancelEvents };
  }
  function syncPointGetQueryViews(syncPoint) {
    const result = [];
    for (const view of syncPoint.views.values()) {
      if (!view.query._queryParams.loadsAllData()) {
        result.push(view);
      }
    }
    return result;
  }
  function syncPointGetCompleteServerCache(syncPoint, path) {
    let serverCache = null;
    for (const view of syncPoint.views.values()) {
      serverCache = serverCache || viewGetCompleteServerCache(view, path);
    }
    return serverCache;
  }
  function syncPointViewForQuery(syncPoint, query2) {
    const params = query2._queryParams;
    if (params.loadsAllData()) {
      return syncPointGetCompleteView(syncPoint);
    } else {
      const queryId = query2._queryIdentifier;
      return syncPoint.views.get(queryId);
    }
  }
  function syncPointViewExistsForQuery(syncPoint, query2) {
    return syncPointViewForQuery(syncPoint, query2) != null;
  }
  function syncPointHasCompleteView(syncPoint) {
    return syncPointGetCompleteView(syncPoint) != null;
  }
  function syncPointGetCompleteView(syncPoint) {
    for (const view of syncPoint.views.values()) {
      if (view.query._queryParams.loadsAllData()) {
        return view;
      }
    }
    return null;
  }
  var referenceConstructor;
  function syncTreeSetReferenceConstructor(val) {
    assert(!referenceConstructor, "__referenceConstructor has already been defined");
    referenceConstructor = val;
  }
  function syncTreeGetReferenceConstructor() {
    assert(referenceConstructor, "Reference.ts has not been loaded");
    return referenceConstructor;
  }
  var syncTreeNextQueryTag_ = 1;
  var SyncTree = class {
    /**
     * @param listenProvider_ - Used by SyncTree to start / stop listening
     *   to server data.
     */
    constructor(listenProvider_) {
      this.listenProvider_ = listenProvider_;
      this.syncPointTree_ = new ImmutableTree(null);
      this.pendingWriteTree_ = newWriteTree();
      this.tagToQueryMap = /* @__PURE__ */ new Map();
      this.queryToTagMap = /* @__PURE__ */ new Map();
    }
  };
  function syncTreeApplyUserOverwrite(syncTree, path, newData, writeId, visible) {
    writeTreeAddOverwrite(syncTree.pendingWriteTree_, path, newData, writeId, visible);
    if (!visible) {
      return [];
    } else {
      return syncTreeApplyOperationToSyncPoints_(syncTree, new Overwrite(newOperationSourceUser(), path, newData));
    }
  }
  function syncTreeApplyUserMerge(syncTree, path, changedChildren, writeId) {
    writeTreeAddMerge(syncTree.pendingWriteTree_, path, changedChildren, writeId);
    const changeTree = ImmutableTree.fromObject(changedChildren);
    return syncTreeApplyOperationToSyncPoints_(syncTree, new Merge(newOperationSourceUser(), path, changeTree));
  }
  function syncTreeAckUserWrite(syncTree, writeId, revert = false) {
    const write = writeTreeGetWrite(syncTree.pendingWriteTree_, writeId);
    const needToReevaluate = writeTreeRemoveWrite(syncTree.pendingWriteTree_, writeId);
    if (!needToReevaluate) {
      return [];
    } else {
      let affectedTree = new ImmutableTree(null);
      if (write.snap != null) {
        affectedTree = affectedTree.set(newEmptyPath(), true);
      } else {
        each(write.children, (pathString) => {
          affectedTree = affectedTree.set(new Path(pathString), true);
        });
      }
      return syncTreeApplyOperationToSyncPoints_(syncTree, new AckUserWrite(write.path, affectedTree, revert));
    }
  }
  function syncTreeApplyServerOverwrite(syncTree, path, newData) {
    return syncTreeApplyOperationToSyncPoints_(syncTree, new Overwrite(newOperationSourceServer(), path, newData));
  }
  function syncTreeApplyServerMerge(syncTree, path, changedChildren) {
    const changeTree = ImmutableTree.fromObject(changedChildren);
    return syncTreeApplyOperationToSyncPoints_(syncTree, new Merge(newOperationSourceServer(), path, changeTree));
  }
  function syncTreeApplyListenComplete(syncTree, path) {
    return syncTreeApplyOperationToSyncPoints_(syncTree, new ListenComplete(newOperationSourceServer(), path));
  }
  function syncTreeApplyTaggedListenComplete(syncTree, path, tag) {
    const queryKey = syncTreeQueryKeyForTag_(syncTree, tag);
    if (queryKey) {
      const r = syncTreeParseQueryKey_(queryKey);
      const queryPath = r.path, queryId = r.queryId;
      const relativePath = newRelativePath(queryPath, path);
      const op = new ListenComplete(newOperationSourceServerTaggedQuery(queryId), relativePath);
      return syncTreeApplyTaggedOperation_(syncTree, queryPath, op);
    } else {
      return [];
    }
  }
  function syncTreeRemoveEventRegistration(syncTree, query2, eventRegistration, cancelError, skipListenerDedup = false) {
    const path = query2._path;
    const maybeSyncPoint = syncTree.syncPointTree_.get(path);
    let cancelEvents = [];
    if (maybeSyncPoint && (query2._queryIdentifier === "default" || syncPointViewExistsForQuery(maybeSyncPoint, query2))) {
      const removedAndEvents = syncPointRemoveEventRegistration(maybeSyncPoint, query2, eventRegistration, cancelError);
      if (syncPointIsEmpty(maybeSyncPoint)) {
        syncTree.syncPointTree_ = syncTree.syncPointTree_.remove(path);
      }
      const removed = removedAndEvents.removed;
      cancelEvents = removedAndEvents.events;
      if (!skipListenerDedup) {
        const removingDefault = -1 !== removed.findIndex((query3) => {
          return query3._queryParams.loadsAllData();
        });
        const covered = syncTree.syncPointTree_.findOnPath(path, (relativePath, parentSyncPoint) => syncPointHasCompleteView(parentSyncPoint));
        if (removingDefault && !covered) {
          const subtree = syncTree.syncPointTree_.subtree(path);
          if (!subtree.isEmpty()) {
            const newViews = syncTreeCollectDistinctViewsForSubTree_(subtree);
            for (let i = 0; i < newViews.length; ++i) {
              const view = newViews[i], newQuery = view.query;
              const listener = syncTreeCreateListenerForView_(syncTree, view);
              syncTree.listenProvider_.startListening(syncTreeQueryForListening_(newQuery), syncTreeTagForQuery(syncTree, newQuery), listener.hashFn, listener.onComplete);
            }
          }
        }
        if (!covered && removed.length > 0 && !cancelError) {
          if (removingDefault) {
            const defaultTag = null;
            syncTree.listenProvider_.stopListening(syncTreeQueryForListening_(query2), defaultTag);
          } else {
            removed.forEach((queryToRemove) => {
              const tagToRemove = syncTree.queryToTagMap.get(syncTreeMakeQueryKey_(queryToRemove));
              syncTree.listenProvider_.stopListening(syncTreeQueryForListening_(queryToRemove), tagToRemove);
            });
          }
        }
      }
      syncTreeRemoveTags_(syncTree, removed);
    }
    return cancelEvents;
  }
  function syncTreeApplyTaggedQueryOverwrite(syncTree, path, snap, tag) {
    const queryKey = syncTreeQueryKeyForTag_(syncTree, tag);
    if (queryKey != null) {
      const r = syncTreeParseQueryKey_(queryKey);
      const queryPath = r.path, queryId = r.queryId;
      const relativePath = newRelativePath(queryPath, path);
      const op = new Overwrite(newOperationSourceServerTaggedQuery(queryId), relativePath, snap);
      return syncTreeApplyTaggedOperation_(syncTree, queryPath, op);
    } else {
      return [];
    }
  }
  function syncTreeApplyTaggedQueryMerge(syncTree, path, changedChildren, tag) {
    const queryKey = syncTreeQueryKeyForTag_(syncTree, tag);
    if (queryKey) {
      const r = syncTreeParseQueryKey_(queryKey);
      const queryPath = r.path, queryId = r.queryId;
      const relativePath = newRelativePath(queryPath, path);
      const changeTree = ImmutableTree.fromObject(changedChildren);
      const op = new Merge(newOperationSourceServerTaggedQuery(queryId), relativePath, changeTree);
      return syncTreeApplyTaggedOperation_(syncTree, queryPath, op);
    } else {
      return [];
    }
  }
  function syncTreeAddEventRegistration(syncTree, query2, eventRegistration, skipSetupListener = false) {
    const path = query2._path;
    let serverCache = null;
    let foundAncestorDefaultView = false;
    syncTree.syncPointTree_.foreachOnPath(path, (pathToSyncPoint, sp) => {
      const relativePath = newRelativePath(pathToSyncPoint, path);
      serverCache = serverCache || syncPointGetCompleteServerCache(sp, relativePath);
      foundAncestorDefaultView = foundAncestorDefaultView || syncPointHasCompleteView(sp);
    });
    let syncPoint = syncTree.syncPointTree_.get(path);
    if (!syncPoint) {
      syncPoint = new SyncPoint();
      syncTree.syncPointTree_ = syncTree.syncPointTree_.set(path, syncPoint);
    } else {
      foundAncestorDefaultView = foundAncestorDefaultView || syncPointHasCompleteView(syncPoint);
      serverCache = serverCache || syncPointGetCompleteServerCache(syncPoint, newEmptyPath());
    }
    let serverCacheComplete;
    if (serverCache != null) {
      serverCacheComplete = true;
    } else {
      serverCacheComplete = false;
      serverCache = ChildrenNode.EMPTY_NODE;
      const subtree = syncTree.syncPointTree_.subtree(path);
      subtree.foreachChild((childName, childSyncPoint) => {
        const completeCache = syncPointGetCompleteServerCache(childSyncPoint, newEmptyPath());
        if (completeCache) {
          serverCache = serverCache.updateImmediateChild(childName, completeCache);
        }
      });
    }
    const viewAlreadyExists = syncPointViewExistsForQuery(syncPoint, query2);
    if (!viewAlreadyExists && !query2._queryParams.loadsAllData()) {
      const queryKey = syncTreeMakeQueryKey_(query2);
      assert(!syncTree.queryToTagMap.has(queryKey), "View does not exist, but we have a tag");
      const tag = syncTreeGetNextQueryTag_();
      syncTree.queryToTagMap.set(queryKey, tag);
      syncTree.tagToQueryMap.set(tag, queryKey);
    }
    const writesCache = writeTreeChildWrites(syncTree.pendingWriteTree_, path);
    let events = syncPointAddEventRegistration(syncPoint, query2, eventRegistration, writesCache, serverCache, serverCacheComplete);
    if (!viewAlreadyExists && !foundAncestorDefaultView && !skipSetupListener) {
      const view = syncPointViewForQuery(syncPoint, query2);
      events = events.concat(syncTreeSetupListener_(syncTree, query2, view));
    }
    return events;
  }
  function syncTreeCalcCompleteEventCache(syncTree, path, writeIdsToExclude) {
    const includeHiddenSets = true;
    const writeTree = syncTree.pendingWriteTree_;
    const serverCache = syncTree.syncPointTree_.findOnPath(path, (pathSoFar, syncPoint) => {
      const relativePath = newRelativePath(pathSoFar, path);
      const serverCache2 = syncPointGetCompleteServerCache(syncPoint, relativePath);
      if (serverCache2) {
        return serverCache2;
      }
    });
    return writeTreeCalcCompleteEventCache(writeTree, path, serverCache, writeIdsToExclude, includeHiddenSets);
  }
  function syncTreeGetServerValue(syncTree, query2) {
    const path = query2._path;
    let serverCache = null;
    syncTree.syncPointTree_.foreachOnPath(path, (pathToSyncPoint, sp) => {
      const relativePath = newRelativePath(pathToSyncPoint, path);
      serverCache = serverCache || syncPointGetCompleteServerCache(sp, relativePath);
    });
    let syncPoint = syncTree.syncPointTree_.get(path);
    if (!syncPoint) {
      syncPoint = new SyncPoint();
      syncTree.syncPointTree_ = syncTree.syncPointTree_.set(path, syncPoint);
    } else {
      serverCache = serverCache || syncPointGetCompleteServerCache(syncPoint, newEmptyPath());
    }
    const serverCacheComplete = serverCache != null;
    const serverCacheNode = serverCacheComplete ? new CacheNode(serverCache, true, false) : null;
    const writesCache = writeTreeChildWrites(syncTree.pendingWriteTree_, query2._path);
    const view = syncPointGetView(syncPoint, query2, writesCache, serverCacheComplete ? serverCacheNode.getNode() : ChildrenNode.EMPTY_NODE, serverCacheComplete);
    return viewGetCompleteNode(view);
  }
  function syncTreeApplyOperationToSyncPoints_(syncTree, operation) {
    return syncTreeApplyOperationHelper_(
      operation,
      syncTree.syncPointTree_,
      /*serverCache=*/
      null,
      writeTreeChildWrites(syncTree.pendingWriteTree_, newEmptyPath())
    );
  }
  function syncTreeApplyOperationHelper_(operation, syncPointTree, serverCache, writesCache) {
    if (pathIsEmpty(operation.path)) {
      return syncTreeApplyOperationDescendantsHelper_(operation, syncPointTree, serverCache, writesCache);
    } else {
      const syncPoint = syncPointTree.get(newEmptyPath());
      if (serverCache == null && syncPoint != null) {
        serverCache = syncPointGetCompleteServerCache(syncPoint, newEmptyPath());
      }
      let events = [];
      const childName = pathGetFront(operation.path);
      const childOperation = operation.operationForChild(childName);
      const childTree = syncPointTree.children.get(childName);
      if (childTree && childOperation) {
        const childServerCache = serverCache ? serverCache.getImmediateChild(childName) : null;
        const childWritesCache = writeTreeRefChild(writesCache, childName);
        events = events.concat(syncTreeApplyOperationHelper_(childOperation, childTree, childServerCache, childWritesCache));
      }
      if (syncPoint) {
        events = events.concat(syncPointApplyOperation(syncPoint, operation, writesCache, serverCache));
      }
      return events;
    }
  }
  function syncTreeApplyOperationDescendantsHelper_(operation, syncPointTree, serverCache, writesCache) {
    const syncPoint = syncPointTree.get(newEmptyPath());
    if (serverCache == null && syncPoint != null) {
      serverCache = syncPointGetCompleteServerCache(syncPoint, newEmptyPath());
    }
    let events = [];
    syncPointTree.children.inorderTraversal((childName, childTree) => {
      const childServerCache = serverCache ? serverCache.getImmediateChild(childName) : null;
      const childWritesCache = writeTreeRefChild(writesCache, childName);
      const childOperation = operation.operationForChild(childName);
      if (childOperation) {
        events = events.concat(syncTreeApplyOperationDescendantsHelper_(childOperation, childTree, childServerCache, childWritesCache));
      }
    });
    if (syncPoint) {
      events = events.concat(syncPointApplyOperation(syncPoint, operation, writesCache, serverCache));
    }
    return events;
  }
  function syncTreeCreateListenerForView_(syncTree, view) {
    const query2 = view.query;
    const tag = syncTreeTagForQuery(syncTree, query2);
    return {
      hashFn: () => {
        const cache = viewGetServerCache(view) || ChildrenNode.EMPTY_NODE;
        return cache.hash();
      },
      onComplete: (status) => {
        if (status === "ok") {
          if (tag) {
            return syncTreeApplyTaggedListenComplete(syncTree, query2._path, tag);
          } else {
            return syncTreeApplyListenComplete(syncTree, query2._path);
          }
        } else {
          const error2 = errorForServerCode(status, query2);
          return syncTreeRemoveEventRegistration(
            syncTree,
            query2,
            /*eventRegistration*/
            null,
            error2
          );
        }
      }
    };
  }
  function syncTreeTagForQuery(syncTree, query2) {
    const queryKey = syncTreeMakeQueryKey_(query2);
    return syncTree.queryToTagMap.get(queryKey);
  }
  function syncTreeMakeQueryKey_(query2) {
    return query2._path.toString() + "$" + query2._queryIdentifier;
  }
  function syncTreeQueryKeyForTag_(syncTree, tag) {
    return syncTree.tagToQueryMap.get(tag);
  }
  function syncTreeParseQueryKey_(queryKey) {
    const splitIndex = queryKey.indexOf("$");
    assert(splitIndex !== -1 && splitIndex < queryKey.length - 1, "Bad queryKey.");
    return {
      queryId: queryKey.substr(splitIndex + 1),
      path: new Path(queryKey.substr(0, splitIndex))
    };
  }
  function syncTreeApplyTaggedOperation_(syncTree, queryPath, operation) {
    const syncPoint = syncTree.syncPointTree_.get(queryPath);
    assert(syncPoint, "Missing sync point for query tag that we're tracking");
    const writesCache = writeTreeChildWrites(syncTree.pendingWriteTree_, queryPath);
    return syncPointApplyOperation(syncPoint, operation, writesCache, null);
  }
  function syncTreeCollectDistinctViewsForSubTree_(subtree) {
    return subtree.fold((relativePath, maybeChildSyncPoint, childMap) => {
      if (maybeChildSyncPoint && syncPointHasCompleteView(maybeChildSyncPoint)) {
        const completeView = syncPointGetCompleteView(maybeChildSyncPoint);
        return [completeView];
      } else {
        let views = [];
        if (maybeChildSyncPoint) {
          views = syncPointGetQueryViews(maybeChildSyncPoint);
        }
        each(childMap, (_key, childViews) => {
          views = views.concat(childViews);
        });
        return views;
      }
    });
  }
  function syncTreeQueryForListening_(query2) {
    if (query2._queryParams.loadsAllData() && !query2._queryParams.isDefault()) {
      return new (syncTreeGetReferenceConstructor())(query2._repo, query2._path);
    } else {
      return query2;
    }
  }
  function syncTreeRemoveTags_(syncTree, queries) {
    for (let j = 0; j < queries.length; ++j) {
      const removedQuery = queries[j];
      if (!removedQuery._queryParams.loadsAllData()) {
        const removedQueryKey = syncTreeMakeQueryKey_(removedQuery);
        const removedQueryTag = syncTree.queryToTagMap.get(removedQueryKey);
        syncTree.queryToTagMap.delete(removedQueryKey);
        syncTree.tagToQueryMap.delete(removedQueryTag);
      }
    }
  }
  function syncTreeGetNextQueryTag_() {
    return syncTreeNextQueryTag_++;
  }
  function syncTreeSetupListener_(syncTree, query2, view) {
    const path = query2._path;
    const tag = syncTreeTagForQuery(syncTree, query2);
    const listener = syncTreeCreateListenerForView_(syncTree, view);
    const events = syncTree.listenProvider_.startListening(syncTreeQueryForListening_(query2), tag, listener.hashFn, listener.onComplete);
    const subtree = syncTree.syncPointTree_.subtree(path);
    if (tag) {
      assert(!syncPointHasCompleteView(subtree.value), "If we're adding a query, it shouldn't be shadowed");
    } else {
      const queriesToStop = subtree.fold((relativePath, maybeChildSyncPoint, childMap) => {
        if (!pathIsEmpty(relativePath) && maybeChildSyncPoint && syncPointHasCompleteView(maybeChildSyncPoint)) {
          return [syncPointGetCompleteView(maybeChildSyncPoint).query];
        } else {
          let queries = [];
          if (maybeChildSyncPoint) {
            queries = queries.concat(syncPointGetQueryViews(maybeChildSyncPoint).map((view2) => view2.query));
          }
          each(childMap, (_key, childQueries) => {
            queries = queries.concat(childQueries);
          });
          return queries;
        }
      });
      for (let i = 0; i < queriesToStop.length; ++i) {
        const queryToStop = queriesToStop[i];
        syncTree.listenProvider_.stopListening(syncTreeQueryForListening_(queryToStop), syncTreeTagForQuery(syncTree, queryToStop));
      }
    }
    return events;
  }
  var ExistingValueProvider = class _ExistingValueProvider {
    constructor(node_) {
      this.node_ = node_;
    }
    getImmediateChild(childName) {
      const child2 = this.node_.getImmediateChild(childName);
      return new _ExistingValueProvider(child2);
    }
    node() {
      return this.node_;
    }
  };
  var DeferredValueProvider = class _DeferredValueProvider {
    constructor(syncTree, path) {
      this.syncTree_ = syncTree;
      this.path_ = path;
    }
    getImmediateChild(childName) {
      const childPath = pathChild(this.path_, childName);
      return new _DeferredValueProvider(this.syncTree_, childPath);
    }
    node() {
      return syncTreeCalcCompleteEventCache(this.syncTree_, this.path_);
    }
  };
  var generateWithValues = function(values) {
    values = values || {};
    values["timestamp"] = values["timestamp"] || (/* @__PURE__ */ new Date()).getTime();
    return values;
  };
  var resolveDeferredLeafValue = function(value, existingVal, serverValues) {
    if (!value || typeof value !== "object") {
      return value;
    }
    assert(".sv" in value, "Unexpected leaf node or priority contents");
    if (typeof value[".sv"] === "string") {
      return resolveScalarDeferredValue(value[".sv"], existingVal, serverValues);
    } else if (typeof value[".sv"] === "object") {
      return resolveComplexDeferredValue(value[".sv"], existingVal);
    } else {
      assert(false, "Unexpected server value: " + JSON.stringify(value, null, 2));
    }
  };
  var resolveScalarDeferredValue = function(op, existing, serverValues) {
    switch (op) {
      case "timestamp":
        return serverValues["timestamp"];
      default:
        assert(false, "Unexpected server value: " + op);
    }
  };
  var resolveComplexDeferredValue = function(op, existing, unused) {
    if (!op.hasOwnProperty("increment")) {
      assert(false, "Unexpected server value: " + JSON.stringify(op, null, 2));
    }
    const delta = op["increment"];
    if (typeof delta !== "number") {
      assert(false, "Unexpected increment value: " + delta);
    }
    const existingNode = existing.node();
    assert(existingNode !== null && typeof existingNode !== "undefined", "Expected ChildrenNode.EMPTY_NODE for nulls");
    if (!existingNode.isLeafNode()) {
      return delta;
    }
    const leaf = existingNode;
    const existingVal = leaf.getValue();
    if (typeof existingVal !== "number") {
      return delta;
    }
    return existingVal + delta;
  };
  var resolveDeferredValueTree = function(path, node, syncTree, serverValues) {
    return resolveDeferredValue(node, new DeferredValueProvider(syncTree, path), serverValues);
  };
  var resolveDeferredValueSnapshot = function(node, existing, serverValues) {
    return resolveDeferredValue(node, new ExistingValueProvider(existing), serverValues);
  };
  function resolveDeferredValue(node, existingVal, serverValues) {
    const rawPri = node.getPriority().val();
    const priority = resolveDeferredLeafValue(rawPri, existingVal.getImmediateChild(".priority"), serverValues);
    let newNode;
    if (node.isLeafNode()) {
      const leafNode = node;
      const value = resolveDeferredLeafValue(leafNode.getValue(), existingVal, serverValues);
      if (value !== leafNode.getValue() || priority !== leafNode.getPriority().val()) {
        return new LeafNode(value, nodeFromJSON(priority));
      } else {
        return node;
      }
    } else {
      const childrenNode = node;
      newNode = childrenNode;
      if (priority !== childrenNode.getPriority().val()) {
        newNode = newNode.updatePriority(new LeafNode(priority));
      }
      childrenNode.forEachChild(PRIORITY_INDEX, (childName, childNode) => {
        const newChildNode = resolveDeferredValue(childNode, existingVal.getImmediateChild(childName), serverValues);
        if (newChildNode !== childNode) {
          newNode = newNode.updateImmediateChild(childName, newChildNode);
        }
      });
      return newNode;
    }
  }
  var Tree = class {
    /**
     * @param name - Optional name of the node.
     * @param parent - Optional parent node.
     * @param node - Optional node to wrap.
     */
    constructor(name5 = "", parent = null, node = { children: {}, childCount: 0 }) {
      this.name = name5;
      this.parent = parent;
      this.node = node;
    }
  };
  function treeSubTree(tree, pathObj) {
    let path = pathObj instanceof Path ? pathObj : new Path(pathObj);
    let child2 = tree, next = pathGetFront(path);
    while (next !== null) {
      const childNode = safeGet(child2.node.children, next) || {
        children: {},
        childCount: 0
      };
      child2 = new Tree(next, child2, childNode);
      path = pathPopFront(path);
      next = pathGetFront(path);
    }
    return child2;
  }
  function treeGetValue(tree) {
    return tree.node.value;
  }
  function treeSetValue(tree, value) {
    tree.node.value = value;
    treeUpdateParents(tree);
  }
  function treeHasChildren(tree) {
    return tree.node.childCount > 0;
  }
  function treeIsEmpty(tree) {
    return treeGetValue(tree) === void 0 && !treeHasChildren(tree);
  }
  function treeForEachChild(tree, action) {
    each(tree.node.children, (child2, childTree) => {
      action(new Tree(child2, tree, childTree));
    });
  }
  function treeForEachDescendant(tree, action, includeSelf, childrenFirst) {
    if (includeSelf && !childrenFirst) {
      action(tree);
    }
    treeForEachChild(tree, (child2) => {
      treeForEachDescendant(child2, action, true, childrenFirst);
    });
    if (includeSelf && childrenFirst) {
      action(tree);
    }
  }
  function treeForEachAncestor(tree, action, includeSelf) {
    let node = includeSelf ? tree : tree.parent;
    while (node !== null) {
      if (action(node)) {
        return true;
      }
      node = node.parent;
    }
    return false;
  }
  function treeGetPath(tree) {
    return new Path(tree.parent === null ? tree.name : treeGetPath(tree.parent) + "/" + tree.name);
  }
  function treeUpdateParents(tree) {
    if (tree.parent !== null) {
      treeUpdateChild(tree.parent, tree.name, tree);
    }
  }
  function treeUpdateChild(tree, childName, child2) {
    const childEmpty = treeIsEmpty(child2);
    const childExists = contains(tree.node.children, childName);
    if (childEmpty && childExists) {
      delete tree.node.children[childName];
      tree.node.childCount--;
      treeUpdateParents(tree);
    } else if (!childEmpty && !childExists) {
      tree.node.children[childName] = child2.node;
      tree.node.childCount++;
      treeUpdateParents(tree);
    }
  }
  var INVALID_KEY_REGEX_ = /[\[\].#$\/\u0000-\u001F\u007F]/;
  var INVALID_PATH_REGEX_ = /[\[\].#$\u0000-\u001F\u007F]/;
  var MAX_LEAF_SIZE_ = 10 * 1024 * 1024;
  var isValidKey2 = function(key) {
    return typeof key === "string" && key.length !== 0 && !INVALID_KEY_REGEX_.test(key);
  };
  var isValidPathString = function(pathString) {
    return typeof pathString === "string" && pathString.length !== 0 && !INVALID_PATH_REGEX_.test(pathString);
  };
  var isValidRootPathString = function(pathString) {
    if (pathString) {
      pathString = pathString.replace(/^\/*\.info(\/|$)/, "/");
    }
    return isValidPathString(pathString);
  };
  var isValidPriority = function(priority) {
    return priority === null || typeof priority === "string" || typeof priority === "number" && !isInvalidJSONNumber(priority) || priority && typeof priority === "object" && // eslint-disable-next-line @typescript-eslint/no-explicit-any
    contains(priority, ".sv");
  };
  var validateFirebaseDataArg = function(fnName, value, path, optional) {
    if (optional && value === void 0) {
      return;
    }
    validateFirebaseData(errorPrefix(fnName, "value"), value, path);
  };
  var validateFirebaseData = function(errorPrefix2, data, path_) {
    const path = path_ instanceof Path ? new ValidationPath(path_, errorPrefix2) : path_;
    if (data === void 0) {
      throw new Error(errorPrefix2 + "contains undefined " + validationPathToErrorString(path));
    }
    if (typeof data === "function") {
      throw new Error(errorPrefix2 + "contains a function " + validationPathToErrorString(path) + " with contents = " + data.toString());
    }
    if (isInvalidJSONNumber(data)) {
      throw new Error(errorPrefix2 + "contains " + data.toString() + " " + validationPathToErrorString(path));
    }
    if (typeof data === "string" && data.length > MAX_LEAF_SIZE_ / 3 && stringLength(data) > MAX_LEAF_SIZE_) {
      throw new Error(errorPrefix2 + "contains a string greater than " + MAX_LEAF_SIZE_ + " utf8 bytes " + validationPathToErrorString(path) + " ('" + data.substring(0, 50) + "...')");
    }
    if (data && typeof data === "object") {
      let hasDotValue = false;
      let hasActualChild = false;
      each(data, (key, value) => {
        if (key === ".value") {
          hasDotValue = true;
        } else if (key !== ".priority" && key !== ".sv") {
          hasActualChild = true;
          if (!isValidKey2(key)) {
            throw new Error(errorPrefix2 + " contains an invalid key (" + key + ") " + validationPathToErrorString(path) + `.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);
          }
        }
        validationPathPush(path, key);
        validateFirebaseData(errorPrefix2, value, path);
        validationPathPop(path);
      });
      if (hasDotValue && hasActualChild) {
        throw new Error(errorPrefix2 + ' contains ".value" child ' + validationPathToErrorString(path) + " in addition to actual children.");
      }
    }
  };
  var validateFirebaseMergePaths = function(errorPrefix2, mergePaths) {
    let i, curPath;
    for (i = 0; i < mergePaths.length; i++) {
      curPath = mergePaths[i];
      const keys = pathSlice(curPath);
      for (let j = 0; j < keys.length; j++) {
        if (keys[j] === ".priority" && j === keys.length - 1) ;
        else if (!isValidKey2(keys[j])) {
          throw new Error(errorPrefix2 + "contains an invalid key (" + keys[j] + ") in path " + curPath.toString() + `. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);
        }
      }
    }
    mergePaths.sort(pathCompare);
    let prevPath = null;
    for (i = 0; i < mergePaths.length; i++) {
      curPath = mergePaths[i];
      if (prevPath !== null && pathContains(prevPath, curPath)) {
        throw new Error(errorPrefix2 + "contains a path " + prevPath.toString() + " that is ancestor of another path " + curPath.toString());
      }
      prevPath = curPath;
    }
  };
  var validateFirebaseMergeDataArg = function(fnName, data, path, optional) {
    if (optional && data === void 0) {
      return;
    }
    const errorPrefix$1 = errorPrefix(fnName, "values");
    if (!(data && typeof data === "object") || Array.isArray(data)) {
      throw new Error(errorPrefix$1 + " must be an object containing the children to replace.");
    }
    const mergePaths = [];
    each(data, (key, value) => {
      const curPath = new Path(key);
      validateFirebaseData(errorPrefix$1, value, pathChild(path, curPath));
      if (pathGetBack(curPath) === ".priority") {
        if (!isValidPriority(value)) {
          throw new Error(errorPrefix$1 + "contains an invalid value for '" + curPath.toString() + "', which must be a valid Firebase priority (a string, finite number, server value, or null).");
        }
      }
      mergePaths.push(curPath);
    });
    validateFirebaseMergePaths(errorPrefix$1, mergePaths);
  };
  var validatePriority = function(fnName, priority, optional) {
    if (optional && priority === void 0) {
      return;
    }
    if (isInvalidJSONNumber(priority)) {
      throw new Error(errorPrefix(fnName, "priority") + "is " + priority.toString() + ", but must be a valid Firebase priority (a string, finite number, server value, or null).");
    }
    if (!isValidPriority(priority)) {
      throw new Error(errorPrefix(fnName, "priority") + "must be a valid Firebase priority (a string, finite number, server value, or null).");
    }
  };
  var validatePathString = function(fnName, argumentName, pathString, optional) {
    if (optional && pathString === void 0) {
      return;
    }
    if (!isValidPathString(pathString)) {
      throw new Error(errorPrefix(fnName, argumentName) + 'was an invalid path = "' + pathString + `". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`);
    }
  };
  var validateRootPathString = function(fnName, argumentName, pathString, optional) {
    if (pathString) {
      pathString = pathString.replace(/^\/*\.info(\/|$)/, "/");
    }
    validatePathString(fnName, argumentName, pathString, optional);
  };
  var validateWritablePath = function(fnName, path) {
    if (pathGetFront(path) === ".info") {
      throw new Error(fnName + " failed = Can't modify data under /.info/");
    }
  };
  var validateUrl = function(fnName, parsedUrl) {
    const pathString = parsedUrl.path.toString();
    if (!(typeof parsedUrl.repoInfo.host === "string") || parsedUrl.repoInfo.host.length === 0 || !isValidKey2(parsedUrl.repoInfo.namespace) && parsedUrl.repoInfo.host.split(":")[0] !== "localhost" || pathString.length !== 0 && !isValidRootPathString(pathString)) {
      throw new Error(errorPrefix(fnName, "url") + `must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`);
    }
  };
  var EventQueue = class {
    constructor() {
      this.eventLists_ = [];
      this.recursionDepth_ = 0;
    }
  };
  function eventQueueQueueEvents(eventQueue, eventDataList) {
    let currList = null;
    for (let i = 0; i < eventDataList.length; i++) {
      const data = eventDataList[i];
      const path = data.getPath();
      if (currList !== null && !pathEquals(path, currList.path)) {
        eventQueue.eventLists_.push(currList);
        currList = null;
      }
      if (currList === null) {
        currList = { events: [], path };
      }
      currList.events.push(data);
    }
    if (currList) {
      eventQueue.eventLists_.push(currList);
    }
  }
  function eventQueueRaiseEventsAtPath(eventQueue, path, eventDataList) {
    eventQueueQueueEvents(eventQueue, eventDataList);
    eventQueueRaiseQueuedEventsMatchingPredicate(eventQueue, (eventPath) => pathEquals(eventPath, path));
  }
  function eventQueueRaiseEventsForChangedPath(eventQueue, changedPath, eventDataList) {
    eventQueueQueueEvents(eventQueue, eventDataList);
    eventQueueRaiseQueuedEventsMatchingPredicate(eventQueue, (eventPath) => pathContains(eventPath, changedPath) || pathContains(changedPath, eventPath));
  }
  function eventQueueRaiseQueuedEventsMatchingPredicate(eventQueue, predicate) {
    eventQueue.recursionDepth_++;
    let sentAll = true;
    for (let i = 0; i < eventQueue.eventLists_.length; i++) {
      const eventList = eventQueue.eventLists_[i];
      if (eventList) {
        const eventPath = eventList.path;
        if (predicate(eventPath)) {
          eventListRaise(eventQueue.eventLists_[i]);
          eventQueue.eventLists_[i] = null;
        } else {
          sentAll = false;
        }
      }
    }
    if (sentAll) {
      eventQueue.eventLists_ = [];
    }
    eventQueue.recursionDepth_--;
  }
  function eventListRaise(eventList) {
    for (let i = 0; i < eventList.events.length; i++) {
      const eventData = eventList.events[i];
      if (eventData !== null) {
        eventList.events[i] = null;
        const eventFn = eventData.getEventRunner();
        if (logger2) {
          log("event: " + eventData.toString());
        }
        exceptionGuard(eventFn);
      }
    }
  }
  var INTERRUPT_REASON = "repo_interrupt";
  var MAX_TRANSACTION_RETRIES = 25;
  var Repo = class {
    constructor(repoInfo_, forceRestClient_, authTokenProvider_, appCheckProvider_) {
      this.repoInfo_ = repoInfo_;
      this.forceRestClient_ = forceRestClient_;
      this.authTokenProvider_ = authTokenProvider_;
      this.appCheckProvider_ = appCheckProvider_;
      this.dataUpdateCount = 0;
      this.statsListener_ = null;
      this.eventQueue_ = new EventQueue();
      this.nextWriteId_ = 1;
      this.interceptServerDataCallback_ = null;
      this.onDisconnect_ = newSparseSnapshotTree();
      this.transactionQueueTree_ = new Tree();
      this.persistentConnection_ = null;
      this.key = this.repoInfo_.toURLString();
    }
    /**
     * @returns The URL corresponding to the root of this Firebase.
     */
    toString() {
      return (this.repoInfo_.secure ? "https://" : "http://") + this.repoInfo_.host;
    }
  };
  function repoStart(repo, appId, authOverride) {
    repo.stats_ = statsManagerGetCollection(repo.repoInfo_);
    if (repo.forceRestClient_ || beingCrawled()) {
      repo.server_ = new ReadonlyRestClient(repo.repoInfo_, (pathString, data, isMerge, tag) => {
        repoOnDataUpdate(repo, pathString, data, isMerge, tag);
      }, repo.authTokenProvider_, repo.appCheckProvider_);
      setTimeout(() => repoOnConnectStatus(
        repo,
        /* connectStatus= */
        true
      ), 0);
    } else {
      if (typeof authOverride !== "undefined" && authOverride !== null) {
        if (typeof authOverride !== "object") {
          throw new Error("Only objects are supported for option databaseAuthVariableOverride");
        }
        try {
          stringify(authOverride);
        } catch (e) {
          throw new Error("Invalid authOverride provided: " + e);
        }
      }
      repo.persistentConnection_ = new PersistentConnection(repo.repoInfo_, appId, (pathString, data, isMerge, tag) => {
        repoOnDataUpdate(repo, pathString, data, isMerge, tag);
      }, (connectStatus) => {
        repoOnConnectStatus(repo, connectStatus);
      }, (updates) => {
        repoOnServerInfoUpdate(repo, updates);
      }, repo.authTokenProvider_, repo.appCheckProvider_, authOverride);
      repo.server_ = repo.persistentConnection_;
    }
    repo.authTokenProvider_.addTokenChangeListener((token) => {
      repo.server_.refreshAuthToken(token);
    });
    repo.appCheckProvider_.addTokenChangeListener((result) => {
      repo.server_.refreshAppCheckToken(result.token);
    });
    repo.statsReporter_ = statsManagerGetOrCreateReporter(repo.repoInfo_, () => new StatsReporter(repo.stats_, repo.server_));
    repo.infoData_ = new SnapshotHolder();
    repo.infoSyncTree_ = new SyncTree({
      startListening: (query2, tag, currentHashFn, onComplete) => {
        let infoEvents = [];
        const node = repo.infoData_.getNode(query2._path);
        if (!node.isEmpty()) {
          infoEvents = syncTreeApplyServerOverwrite(repo.infoSyncTree_, query2._path, node);
          setTimeout(() => {
            onComplete("ok");
          }, 0);
        }
        return infoEvents;
      },
      stopListening: () => {
      }
    });
    repoUpdateInfo(repo, "connected", false);
    repo.serverSyncTree_ = new SyncTree({
      startListening: (query2, tag, currentHashFn, onComplete) => {
        repo.server_.listen(query2, currentHashFn, tag, (status, data) => {
          const events = onComplete(status, data);
          eventQueueRaiseEventsForChangedPath(repo.eventQueue_, query2._path, events);
        });
        return [];
      },
      stopListening: (query2, tag) => {
        repo.server_.unlisten(query2, tag);
      }
    });
  }
  function repoServerTime(repo) {
    const offsetNode = repo.infoData_.getNode(new Path(".info/serverTimeOffset"));
    const offset = offsetNode.val() || 0;
    return (/* @__PURE__ */ new Date()).getTime() + offset;
  }
  function repoGenerateServerValues(repo) {
    return generateWithValues({
      timestamp: repoServerTime(repo)
    });
  }
  function repoOnDataUpdate(repo, pathString, data, isMerge, tag) {
    repo.dataUpdateCount++;
    const path = new Path(pathString);
    data = repo.interceptServerDataCallback_ ? repo.interceptServerDataCallback_(pathString, data) : data;
    let events = [];
    if (tag) {
      if (isMerge) {
        const taggedChildren = map(data, (raw) => nodeFromJSON(raw));
        events = syncTreeApplyTaggedQueryMerge(repo.serverSyncTree_, path, taggedChildren, tag);
      } else {
        const taggedSnap = nodeFromJSON(data);
        events = syncTreeApplyTaggedQueryOverwrite(repo.serverSyncTree_, path, taggedSnap, tag);
      }
    } else if (isMerge) {
      const changedChildren = map(data, (raw) => nodeFromJSON(raw));
      events = syncTreeApplyServerMerge(repo.serverSyncTree_, path, changedChildren);
    } else {
      const snap = nodeFromJSON(data);
      events = syncTreeApplyServerOverwrite(repo.serverSyncTree_, path, snap);
    }
    let affectedPath = path;
    if (events.length > 0) {
      affectedPath = repoRerunTransactions(repo, path);
    }
    eventQueueRaiseEventsForChangedPath(repo.eventQueue_, affectedPath, events);
  }
  function repoOnConnectStatus(repo, connectStatus) {
    repoUpdateInfo(repo, "connected", connectStatus);
    if (connectStatus === false) {
      repoRunOnDisconnectEvents(repo);
    }
  }
  function repoOnServerInfoUpdate(repo, updates) {
    each(updates, (key, value) => {
      repoUpdateInfo(repo, key, value);
    });
  }
  function repoUpdateInfo(repo, pathString, value) {
    const path = new Path("/.info/" + pathString);
    const newNode = nodeFromJSON(value);
    repo.infoData_.updateSnapshot(path, newNode);
    const events = syncTreeApplyServerOverwrite(repo.infoSyncTree_, path, newNode);
    eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, events);
  }
  function repoGetNextWriteId(repo) {
    return repo.nextWriteId_++;
  }
  function repoGetValue(repo, query2, eventRegistration) {
    const cached = syncTreeGetServerValue(repo.serverSyncTree_, query2);
    if (cached != null) {
      return Promise.resolve(cached);
    }
    return repo.server_.get(query2).then((payload) => {
      const node = nodeFromJSON(payload).withIndex(query2._queryParams.getIndex());
      syncTreeAddEventRegistration(repo.serverSyncTree_, query2, eventRegistration, true);
      let events;
      if (query2._queryParams.loadsAllData()) {
        events = syncTreeApplyServerOverwrite(repo.serverSyncTree_, query2._path, node);
      } else {
        const tag = syncTreeTagForQuery(repo.serverSyncTree_, query2);
        events = syncTreeApplyTaggedQueryOverwrite(repo.serverSyncTree_, query2._path, node, tag);
      }
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, query2._path, events);
      syncTreeRemoveEventRegistration(repo.serverSyncTree_, query2, eventRegistration, null, true);
      return node;
    }, (err) => {
      repoLog(repo, "get for query " + stringify(query2) + " failed: " + err);
      return Promise.reject(new Error(err));
    });
  }
  function repoSetWithPriority(repo, path, newVal, newPriority, onComplete) {
    repoLog(repo, "set", {
      path: path.toString(),
      value: newVal,
      priority: newPriority
    });
    const serverValues = repoGenerateServerValues(repo);
    const newNodeUnresolved = nodeFromJSON(newVal, newPriority);
    const existing = syncTreeCalcCompleteEventCache(repo.serverSyncTree_, path);
    const newNode = resolveDeferredValueSnapshot(newNodeUnresolved, existing, serverValues);
    const writeId = repoGetNextWriteId(repo);
    const events = syncTreeApplyUserOverwrite(repo.serverSyncTree_, path, newNode, writeId, true);
    eventQueueQueueEvents(repo.eventQueue_, events);
    repo.server_.put(path.toString(), newNodeUnresolved.val(
      /*export=*/
      true
    ), (status, errorReason) => {
      const success = status === "ok";
      if (!success) {
        warn("set at " + path + " failed: " + status);
      }
      const clearEvents = syncTreeAckUserWrite(repo.serverSyncTree_, writeId, !success);
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, clearEvents);
      repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
    });
    const affectedPath = repoAbortTransactions(repo, path);
    repoRerunTransactions(repo, affectedPath);
    eventQueueRaiseEventsForChangedPath(repo.eventQueue_, affectedPath, []);
  }
  function repoUpdate(repo, path, childrenToMerge, onComplete) {
    repoLog(repo, "update", { path: path.toString(), value: childrenToMerge });
    let empty = true;
    const serverValues = repoGenerateServerValues(repo);
    const changedChildren = {};
    each(childrenToMerge, (changedKey, changedValue) => {
      empty = false;
      changedChildren[changedKey] = resolveDeferredValueTree(pathChild(path, changedKey), nodeFromJSON(changedValue), repo.serverSyncTree_, serverValues);
    });
    if (!empty) {
      const writeId = repoGetNextWriteId(repo);
      const events = syncTreeApplyUserMerge(repo.serverSyncTree_, path, changedChildren, writeId);
      eventQueueQueueEvents(repo.eventQueue_, events);
      repo.server_.merge(path.toString(), childrenToMerge, (status, errorReason) => {
        const success = status === "ok";
        if (!success) {
          warn("update at " + path + " failed: " + status);
        }
        const clearEvents = syncTreeAckUserWrite(repo.serverSyncTree_, writeId, !success);
        const affectedPath = clearEvents.length > 0 ? repoRerunTransactions(repo, path) : path;
        eventQueueRaiseEventsForChangedPath(repo.eventQueue_, affectedPath, clearEvents);
        repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
      });
      each(childrenToMerge, (changedPath) => {
        const affectedPath = repoAbortTransactions(repo, pathChild(path, changedPath));
        repoRerunTransactions(repo, affectedPath);
      });
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, []);
    } else {
      log("update() called with empty data.  Don't do anything.");
      repoCallOnCompleteCallback(repo, onComplete, "ok", void 0);
    }
  }
  function repoRunOnDisconnectEvents(repo) {
    repoLog(repo, "onDisconnectEvents");
    const serverValues = repoGenerateServerValues(repo);
    const resolvedOnDisconnectTree = newSparseSnapshotTree();
    sparseSnapshotTreeForEachTree(repo.onDisconnect_, newEmptyPath(), (path, node) => {
      const resolved = resolveDeferredValueTree(path, node, repo.serverSyncTree_, serverValues);
      sparseSnapshotTreeRemember(resolvedOnDisconnectTree, path, resolved);
    });
    let events = [];
    sparseSnapshotTreeForEachTree(resolvedOnDisconnectTree, newEmptyPath(), (path, snap) => {
      events = events.concat(syncTreeApplyServerOverwrite(repo.serverSyncTree_, path, snap));
      const affectedPath = repoAbortTransactions(repo, path);
      repoRerunTransactions(repo, affectedPath);
    });
    repo.onDisconnect_ = newSparseSnapshotTree();
    eventQueueRaiseEventsForChangedPath(repo.eventQueue_, newEmptyPath(), events);
  }
  function repoOnDisconnectCancel(repo, path, onComplete) {
    repo.server_.onDisconnectCancel(path.toString(), (status, errorReason) => {
      if (status === "ok") {
        sparseSnapshotTreeForget(repo.onDisconnect_, path);
      }
      repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
    });
  }
  function repoOnDisconnectSet(repo, path, value, onComplete) {
    const newNode = nodeFromJSON(value);
    repo.server_.onDisconnectPut(path.toString(), newNode.val(
      /*export=*/
      true
    ), (status, errorReason) => {
      if (status === "ok") {
        sparseSnapshotTreeRemember(repo.onDisconnect_, path, newNode);
      }
      repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
    });
  }
  function repoOnDisconnectSetWithPriority(repo, path, value, priority, onComplete) {
    const newNode = nodeFromJSON(value, priority);
    repo.server_.onDisconnectPut(path.toString(), newNode.val(
      /*export=*/
      true
    ), (status, errorReason) => {
      if (status === "ok") {
        sparseSnapshotTreeRemember(repo.onDisconnect_, path, newNode);
      }
      repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
    });
  }
  function repoOnDisconnectUpdate(repo, path, childrenToMerge, onComplete) {
    if (isEmpty(childrenToMerge)) {
      log("onDisconnect().update() called with empty data.  Don't do anything.");
      repoCallOnCompleteCallback(repo, onComplete, "ok", void 0);
      return;
    }
    repo.server_.onDisconnectMerge(path.toString(), childrenToMerge, (status, errorReason) => {
      if (status === "ok") {
        each(childrenToMerge, (childName, childNode) => {
          const newChildNode = nodeFromJSON(childNode);
          sparseSnapshotTreeRemember(repo.onDisconnect_, pathChild(path, childName), newChildNode);
        });
      }
      repoCallOnCompleteCallback(repo, onComplete, status, errorReason);
    });
  }
  function repoAddEventCallbackForQuery(repo, query2, eventRegistration) {
    let events;
    if (pathGetFront(query2._path) === ".info") {
      events = syncTreeAddEventRegistration(repo.infoSyncTree_, query2, eventRegistration);
    } else {
      events = syncTreeAddEventRegistration(repo.serverSyncTree_, query2, eventRegistration);
    }
    eventQueueRaiseEventsAtPath(repo.eventQueue_, query2._path, events);
  }
  function repoRemoveEventCallbackForQuery(repo, query2, eventRegistration) {
    let events;
    if (pathGetFront(query2._path) === ".info") {
      events = syncTreeRemoveEventRegistration(repo.infoSyncTree_, query2, eventRegistration);
    } else {
      events = syncTreeRemoveEventRegistration(repo.serverSyncTree_, query2, eventRegistration);
    }
    eventQueueRaiseEventsAtPath(repo.eventQueue_, query2._path, events);
  }
  function repoInterrupt(repo) {
    if (repo.persistentConnection_) {
      repo.persistentConnection_.interrupt(INTERRUPT_REASON);
    }
  }
  function repoLog(repo, ...varArgs) {
    let prefix = "";
    if (repo.persistentConnection_) {
      prefix = repo.persistentConnection_.id + ":";
    }
    log(prefix, ...varArgs);
  }
  function repoCallOnCompleteCallback(repo, callback, status, errorReason) {
    if (callback) {
      exceptionGuard(() => {
        if (status === "ok") {
          callback(null);
        } else {
          const code = (status || "error").toUpperCase();
          let message = code;
          if (errorReason) {
            message += ": " + errorReason;
          }
          const error2 = new Error(message);
          error2.code = code;
          callback(error2);
        }
      });
    }
  }
  function repoStartTransaction(repo, path, transactionUpdate, onComplete, unwatcher, applyLocally) {
    repoLog(repo, "transaction on " + path);
    const transaction = {
      path,
      update: transactionUpdate,
      onComplete,
      // One of TransactionStatus enums.
      status: null,
      // Used when combining transactions at different locations to figure out
      // which one goes first.
      order: LUIDGenerator(),
      // Whether to raise local events for this transaction.
      applyLocally,
      // Count of how many times we've retried the transaction.
      retryCount: 0,
      // Function to call to clean up our .on() listener.
      unwatcher,
      // Stores why a transaction was aborted.
      abortReason: null,
      currentWriteId: null,
      currentInputSnapshot: null,
      currentOutputSnapshotRaw: null,
      currentOutputSnapshotResolved: null
    };
    const currentState = repoGetLatestState(repo, path, void 0);
    transaction.currentInputSnapshot = currentState;
    const newVal = transaction.update(currentState.val());
    if (newVal === void 0) {
      transaction.unwatcher();
      transaction.currentOutputSnapshotRaw = null;
      transaction.currentOutputSnapshotResolved = null;
      if (transaction.onComplete) {
        transaction.onComplete(null, false, transaction.currentInputSnapshot);
      }
    } else {
      validateFirebaseData("transaction failed: Data returned ", newVal, transaction.path);
      transaction.status = 0;
      const queueNode = treeSubTree(repo.transactionQueueTree_, path);
      const nodeQueue = treeGetValue(queueNode) || [];
      nodeQueue.push(transaction);
      treeSetValue(queueNode, nodeQueue);
      let priorityForNode;
      if (typeof newVal === "object" && newVal !== null && contains(newVal, ".priority")) {
        priorityForNode = safeGet(newVal, ".priority");
        assert(isValidPriority(priorityForNode), "Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.");
      } else {
        const currentNode = syncTreeCalcCompleteEventCache(repo.serverSyncTree_, path) || ChildrenNode.EMPTY_NODE;
        priorityForNode = currentNode.getPriority().val();
      }
      const serverValues = repoGenerateServerValues(repo);
      const newNodeUnresolved = nodeFromJSON(newVal, priorityForNode);
      const newNode = resolveDeferredValueSnapshot(newNodeUnresolved, currentState, serverValues);
      transaction.currentOutputSnapshotRaw = newNodeUnresolved;
      transaction.currentOutputSnapshotResolved = newNode;
      transaction.currentWriteId = repoGetNextWriteId(repo);
      const events = syncTreeApplyUserOverwrite(repo.serverSyncTree_, path, newNode, transaction.currentWriteId, transaction.applyLocally);
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, events);
      repoSendReadyTransactions(repo, repo.transactionQueueTree_);
    }
  }
  function repoGetLatestState(repo, path, excludeSets) {
    return syncTreeCalcCompleteEventCache(repo.serverSyncTree_, path, excludeSets) || ChildrenNode.EMPTY_NODE;
  }
  function repoSendReadyTransactions(repo, node = repo.transactionQueueTree_) {
    if (!node) {
      repoPruneCompletedTransactionsBelowNode(repo, node);
    }
    if (treeGetValue(node)) {
      const queue = repoBuildTransactionQueue(repo, node);
      assert(queue.length > 0, "Sending zero length transaction queue");
      const allRun = queue.every(
        (transaction) => transaction.status === 0
        /* TransactionStatus.RUN */
      );
      if (allRun) {
        repoSendTransactionQueue(repo, treeGetPath(node), queue);
      }
    } else if (treeHasChildren(node)) {
      treeForEachChild(node, (childNode) => {
        repoSendReadyTransactions(repo, childNode);
      });
    }
  }
  function repoSendTransactionQueue(repo, path, queue) {
    const setsToIgnore = queue.map((txn) => {
      return txn.currentWriteId;
    });
    const latestState = repoGetLatestState(repo, path, setsToIgnore);
    let snapToSend = latestState;
    const latestHash = latestState.hash();
    for (let i = 0; i < queue.length; i++) {
      const txn = queue[i];
      assert(txn.status === 0, "tryToSendTransactionQueue_: items in queue should all be run.");
      txn.status = 1;
      txn.retryCount++;
      const relativePath = newRelativePath(path, txn.path);
      snapToSend = snapToSend.updateChild(relativePath, txn.currentOutputSnapshotRaw);
    }
    const dataToSend = snapToSend.val(true);
    const pathToSend = path;
    repo.server_.put(pathToSend.toString(), dataToSend, (status) => {
      repoLog(repo, "transaction put response", {
        path: pathToSend.toString(),
        status
      });
      let events = [];
      if (status === "ok") {
        const callbacks = [];
        for (let i = 0; i < queue.length; i++) {
          queue[i].status = 2;
          events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, queue[i].currentWriteId));
          if (queue[i].onComplete) {
            callbacks.push(() => queue[i].onComplete(null, true, queue[i].currentOutputSnapshotResolved));
          }
          queue[i].unwatcher();
        }
        repoPruneCompletedTransactionsBelowNode(repo, treeSubTree(repo.transactionQueueTree_, path));
        repoSendReadyTransactions(repo, repo.transactionQueueTree_);
        eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, events);
        for (let i = 0; i < callbacks.length; i++) {
          exceptionGuard(callbacks[i]);
        }
      } else {
        if (status === "datastale") {
          for (let i = 0; i < queue.length; i++) {
            if (queue[i].status === 3) {
              queue[i].status = 4;
            } else {
              queue[i].status = 0;
            }
          }
        } else {
          warn("transaction at " + pathToSend.toString() + " failed: " + status);
          for (let i = 0; i < queue.length; i++) {
            queue[i].status = 4;
            queue[i].abortReason = status;
          }
        }
        repoRerunTransactions(repo, path);
      }
    }, latestHash);
  }
  function repoRerunTransactions(repo, changedPath) {
    const rootMostTransactionNode = repoGetAncestorTransactionNode(repo, changedPath);
    const path = treeGetPath(rootMostTransactionNode);
    const queue = repoBuildTransactionQueue(repo, rootMostTransactionNode);
    repoRerunTransactionQueue(repo, queue, path);
    return path;
  }
  function repoRerunTransactionQueue(repo, queue, path) {
    if (queue.length === 0) {
      return;
    }
    const callbacks = [];
    let events = [];
    const txnsToRerun = queue.filter((q) => {
      return q.status === 0;
    });
    const setsToIgnore = txnsToRerun.map((q) => {
      return q.currentWriteId;
    });
    for (let i = 0; i < queue.length; i++) {
      const transaction = queue[i];
      const relativePath = newRelativePath(path, transaction.path);
      let abortTransaction = false, abortReason;
      assert(relativePath !== null, "rerunTransactionsUnderNode_: relativePath should not be null.");
      if (transaction.status === 4) {
        abortTransaction = true;
        abortReason = transaction.abortReason;
        events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, transaction.currentWriteId, true));
      } else if (transaction.status === 0) {
        if (transaction.retryCount >= MAX_TRANSACTION_RETRIES) {
          abortTransaction = true;
          abortReason = "maxretry";
          events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, transaction.currentWriteId, true));
        } else {
          const currentNode = repoGetLatestState(repo, transaction.path, setsToIgnore);
          transaction.currentInputSnapshot = currentNode;
          const newData = queue[i].update(currentNode.val());
          if (newData !== void 0) {
            validateFirebaseData("transaction failed: Data returned ", newData, transaction.path);
            let newDataNode = nodeFromJSON(newData);
            const hasExplicitPriority = typeof newData === "object" && newData != null && contains(newData, ".priority");
            if (!hasExplicitPriority) {
              newDataNode = newDataNode.updatePriority(currentNode.getPriority());
            }
            const oldWriteId = transaction.currentWriteId;
            const serverValues = repoGenerateServerValues(repo);
            const newNodeResolved = resolveDeferredValueSnapshot(newDataNode, currentNode, serverValues);
            transaction.currentOutputSnapshotRaw = newDataNode;
            transaction.currentOutputSnapshotResolved = newNodeResolved;
            transaction.currentWriteId = repoGetNextWriteId(repo);
            setsToIgnore.splice(setsToIgnore.indexOf(oldWriteId), 1);
            events = events.concat(syncTreeApplyUserOverwrite(repo.serverSyncTree_, transaction.path, newNodeResolved, transaction.currentWriteId, transaction.applyLocally));
            events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, oldWriteId, true));
          } else {
            abortTransaction = true;
            abortReason = "nodata";
            events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, transaction.currentWriteId, true));
          }
        }
      }
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, path, events);
      events = [];
      if (abortTransaction) {
        queue[i].status = 2;
        (function(unwatcher) {
          setTimeout(unwatcher, Math.floor(0));
        })(queue[i].unwatcher);
        if (queue[i].onComplete) {
          if (abortReason === "nodata") {
            callbacks.push(() => queue[i].onComplete(null, false, queue[i].currentInputSnapshot));
          } else {
            callbacks.push(() => queue[i].onComplete(new Error(abortReason), false, null));
          }
        }
      }
    }
    repoPruneCompletedTransactionsBelowNode(repo, repo.transactionQueueTree_);
    for (let i = 0; i < callbacks.length; i++) {
      exceptionGuard(callbacks[i]);
    }
    repoSendReadyTransactions(repo, repo.transactionQueueTree_);
  }
  function repoGetAncestorTransactionNode(repo, path) {
    let front;
    let transactionNode = repo.transactionQueueTree_;
    front = pathGetFront(path);
    while (front !== null && treeGetValue(transactionNode) === void 0) {
      transactionNode = treeSubTree(transactionNode, front);
      path = pathPopFront(path);
      front = pathGetFront(path);
    }
    return transactionNode;
  }
  function repoBuildTransactionQueue(repo, transactionNode) {
    const transactionQueue = [];
    repoAggregateTransactionQueuesForNode(repo, transactionNode, transactionQueue);
    transactionQueue.sort((a, b) => a.order - b.order);
    return transactionQueue;
  }
  function repoAggregateTransactionQueuesForNode(repo, node, queue) {
    const nodeQueue = treeGetValue(node);
    if (nodeQueue) {
      for (let i = 0; i < nodeQueue.length; i++) {
        queue.push(nodeQueue[i]);
      }
    }
    treeForEachChild(node, (child2) => {
      repoAggregateTransactionQueuesForNode(repo, child2, queue);
    });
  }
  function repoPruneCompletedTransactionsBelowNode(repo, node) {
    const queue = treeGetValue(node);
    if (queue) {
      let to = 0;
      for (let from = 0; from < queue.length; from++) {
        if (queue[from].status !== 2) {
          queue[to] = queue[from];
          to++;
        }
      }
      queue.length = to;
      treeSetValue(node, queue.length > 0 ? queue : void 0);
    }
    treeForEachChild(node, (childNode) => {
      repoPruneCompletedTransactionsBelowNode(repo, childNode);
    });
  }
  function repoAbortTransactions(repo, path) {
    const affectedPath = treeGetPath(repoGetAncestorTransactionNode(repo, path));
    const transactionNode = treeSubTree(repo.transactionQueueTree_, path);
    treeForEachAncestor(transactionNode, (node) => {
      repoAbortTransactionsOnNode(repo, node);
    });
    repoAbortTransactionsOnNode(repo, transactionNode);
    treeForEachDescendant(transactionNode, (node) => {
      repoAbortTransactionsOnNode(repo, node);
    });
    return affectedPath;
  }
  function repoAbortTransactionsOnNode(repo, node) {
    const queue = treeGetValue(node);
    if (queue) {
      const callbacks = [];
      let events = [];
      let lastSent = -1;
      for (let i = 0; i < queue.length; i++) {
        if (queue[i].status === 3) ;
        else if (queue[i].status === 1) {
          assert(lastSent === i - 1, "All SENT items should be at beginning of queue.");
          lastSent = i;
          queue[i].status = 3;
          queue[i].abortReason = "set";
        } else {
          assert(queue[i].status === 0, "Unexpected transaction status in abort");
          queue[i].unwatcher();
          events = events.concat(syncTreeAckUserWrite(repo.serverSyncTree_, queue[i].currentWriteId, true));
          if (queue[i].onComplete) {
            callbacks.push(queue[i].onComplete.bind(null, new Error("set"), false, null));
          }
        }
      }
      if (lastSent === -1) {
        treeSetValue(node, void 0);
      } else {
        queue.length = lastSent + 1;
      }
      eventQueueRaiseEventsForChangedPath(repo.eventQueue_, treeGetPath(node), events);
      for (let i = 0; i < callbacks.length; i++) {
        exceptionGuard(callbacks[i]);
      }
    }
  }
  function decodePath(pathString) {
    let pathStringDecoded = "";
    const pieces = pathString.split("/");
    for (let i = 0; i < pieces.length; i++) {
      if (pieces[i].length > 0) {
        let piece = pieces[i];
        try {
          piece = decodeURIComponent(piece.replace(/\+/g, " "));
        } catch (e) {
        }
        pathStringDecoded += "/" + piece;
      }
    }
    return pathStringDecoded;
  }
  function decodeQuery(queryString) {
    const results = {};
    if (queryString.charAt(0) === "?") {
      queryString = queryString.substring(1);
    }
    for (const segment of queryString.split("&")) {
      if (segment.length === 0) {
        continue;
      }
      const kv = segment.split("=");
      if (kv.length === 2) {
        results[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1]);
      } else {
        warn(`Invalid query segment '${segment}' in query '${queryString}'`);
      }
    }
    return results;
  }
  var parseRepoInfo = function(dataURL, nodeAdmin) {
    const parsedUrl = parseDatabaseURL(dataURL), namespace = parsedUrl.namespace;
    if (parsedUrl.domain === "firebase.com") {
      fatal(parsedUrl.host + " is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead");
    }
    if ((!namespace || namespace === "undefined") && parsedUrl.domain !== "localhost") {
      fatal("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com");
    }
    if (!parsedUrl.secure) {
      warnIfPageIsSecure();
    }
    const webSocketOnly = parsedUrl.scheme === "ws" || parsedUrl.scheme === "wss";
    return {
      repoInfo: new RepoInfo(
        parsedUrl.host,
        parsedUrl.secure,
        namespace,
        webSocketOnly,
        nodeAdmin,
        /*persistenceKey=*/
        "",
        /*includeNamespaceInQueryParams=*/
        namespace !== parsedUrl.subdomain
      ),
      path: new Path(parsedUrl.pathString)
    };
  };
  var parseDatabaseURL = function(dataURL) {
    let host = "", domain = "", subdomain = "", pathString = "", namespace = "";
    let secure = true, scheme = "https", port = 443;
    if (typeof dataURL === "string") {
      let colonInd = dataURL.indexOf("//");
      if (colonInd >= 0) {
        scheme = dataURL.substring(0, colonInd - 1);
        dataURL = dataURL.substring(colonInd + 2);
      }
      let slashInd = dataURL.indexOf("/");
      if (slashInd === -1) {
        slashInd = dataURL.length;
      }
      let questionMarkInd = dataURL.indexOf("?");
      if (questionMarkInd === -1) {
        questionMarkInd = dataURL.length;
      }
      host = dataURL.substring(0, Math.min(slashInd, questionMarkInd));
      if (slashInd < questionMarkInd) {
        pathString = decodePath(dataURL.substring(slashInd, questionMarkInd));
      }
      const queryParams = decodeQuery(dataURL.substring(Math.min(dataURL.length, questionMarkInd)));
      colonInd = host.indexOf(":");
      if (colonInd >= 0) {
        secure = scheme === "https" || scheme === "wss";
        port = parseInt(host.substring(colonInd + 1), 10);
      } else {
        colonInd = host.length;
      }
      const hostWithoutPort = host.slice(0, colonInd);
      if (hostWithoutPort.toLowerCase() === "localhost") {
        domain = "localhost";
      } else if (hostWithoutPort.split(".").length <= 2) {
        domain = hostWithoutPort;
      } else {
        const dotInd = host.indexOf(".");
        subdomain = host.substring(0, dotInd).toLowerCase();
        domain = host.substring(dotInd + 1);
        namespace = subdomain;
      }
      if ("ns" in queryParams) {
        namespace = queryParams["ns"];
      }
    }
    return {
      host,
      port,
      domain,
      subdomain,
      secure,
      scheme,
      pathString,
      namespace
    };
  };
  var PUSH_CHARS = "-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz";
  var nextPushId = /* @__PURE__ */ function() {
    let lastPushTime = 0;
    const lastRandChars = [];
    return function(now) {
      const duplicateTime = now === lastPushTime;
      lastPushTime = now;
      let i;
      const timeStampChars = new Array(8);
      for (i = 7; i >= 0; i--) {
        timeStampChars[i] = PUSH_CHARS.charAt(now % 64);
        now = Math.floor(now / 64);
      }
      assert(now === 0, "Cannot push at time == 0");
      let id = timeStampChars.join("");
      if (!duplicateTime) {
        for (i = 0; i < 12; i++) {
          lastRandChars[i] = Math.floor(Math.random() * 64);
        }
      } else {
        for (i = 11; i >= 0 && lastRandChars[i] === 63; i--) {
          lastRandChars[i] = 0;
        }
        lastRandChars[i]++;
      }
      for (i = 0; i < 12; i++) {
        id += PUSH_CHARS.charAt(lastRandChars[i]);
      }
      assert(id.length === 20, "nextPushId: Length should be 20.");
      return id;
    };
  }();
  var DataEvent = class {
    /**
     * @param eventType - One of: value, child_added, child_changed, child_moved, child_removed
     * @param eventRegistration - The function to call to with the event data. User provided
     * @param snapshot - The data backing the event
     * @param prevName - Optional, the name of the previous child for child_* events.
     */
    constructor(eventType, eventRegistration, snapshot, prevName) {
      this.eventType = eventType;
      this.eventRegistration = eventRegistration;
      this.snapshot = snapshot;
      this.prevName = prevName;
    }
    getPath() {
      const ref2 = this.snapshot.ref;
      if (this.eventType === "value") {
        return ref2._path;
      } else {
        return ref2.parent._path;
      }
    }
    getEventType() {
      return this.eventType;
    }
    getEventRunner() {
      return this.eventRegistration.getEventRunner(this);
    }
    toString() {
      return this.getPath().toString() + ":" + this.eventType + ":" + stringify(this.snapshot.exportVal());
    }
  };
  var CancelEvent = class {
    constructor(eventRegistration, error2, path) {
      this.eventRegistration = eventRegistration;
      this.error = error2;
      this.path = path;
    }
    getPath() {
      return this.path;
    }
    getEventType() {
      return "cancel";
    }
    getEventRunner() {
      return this.eventRegistration.getEventRunner(this);
    }
    toString() {
      return this.path.toString() + ":cancel";
    }
  };
  var CallbackContext = class {
    constructor(snapshotCallback, cancelCallback) {
      this.snapshotCallback = snapshotCallback;
      this.cancelCallback = cancelCallback;
    }
    onValue(expDataSnapshot, previousChildName) {
      this.snapshotCallback.call(null, expDataSnapshot, previousChildName);
    }
    onCancel(error2) {
      assert(this.hasCancelCallback, "Raising a cancel event on a listener with no cancel callback");
      return this.cancelCallback.call(null, error2);
    }
    get hasCancelCallback() {
      return !!this.cancelCallback;
    }
    matches(other) {
      return this.snapshotCallback === other.snapshotCallback || this.snapshotCallback.userCallback !== void 0 && this.snapshotCallback.userCallback === other.snapshotCallback.userCallback && this.snapshotCallback.context === other.snapshotCallback.context;
    }
  };
  var OnDisconnect = class {
    /** @hideconstructor */
    constructor(_repo, _path) {
      this._repo = _repo;
      this._path = _path;
    }
    /**
     * Cancels all previously queued `onDisconnect()` set or update events for this
     * location and all children.
     *
     * If a write has been queued for this location via a `set()` or `update()` at a
     * parent location, the write at this location will be canceled, though writes
     * to sibling locations will still occur.
     *
     * @returns Resolves when synchronization to the server is complete.
     */
    cancel() {
      const deferred = new Deferred();
      repoOnDisconnectCancel(this._repo, this._path, deferred.wrapCallback(() => {
      }));
      return deferred.promise;
    }
    /**
     * Ensures the data at this location is deleted when the client is disconnected
     * (due to closing the browser, navigating to a new page, or network issues).
     *
     * @returns Resolves when synchronization to the server is complete.
     */
    remove() {
      validateWritablePath("OnDisconnect.remove", this._path);
      const deferred = new Deferred();
      repoOnDisconnectSet(this._repo, this._path, null, deferred.wrapCallback(() => {
      }));
      return deferred.promise;
    }
    /**
     * Ensures the data at this location is set to the specified value when the
     * client is disconnected (due to closing the browser, navigating to a new page,
     * or network issues).
     *
     * `set()` is especially useful for implementing "presence" systems, where a
     * value should be changed or cleared when a user disconnects so that they
     * appear "offline" to other users. See
     * {@link https://firebase.google.com/docs/database/web/offline-capabilities | Enabling Offline Capabilities in JavaScript}
     * for more information.
     *
     * Note that `onDisconnect` operations are only triggered once. If you want an
     * operation to occur each time a disconnect occurs, you'll need to re-establish
     * the `onDisconnect` operations each time.
     *
     * @param value - The value to be written to this location on disconnect (can
     * be an object, array, string, number, boolean, or null).
     * @returns Resolves when synchronization to the Database is complete.
     */
    set(value) {
      validateWritablePath("OnDisconnect.set", this._path);
      validateFirebaseDataArg("OnDisconnect.set", value, this._path, false);
      const deferred = new Deferred();
      repoOnDisconnectSet(this._repo, this._path, value, deferred.wrapCallback(() => {
      }));
      return deferred.promise;
    }
    /**
     * Ensures the data at this location is set to the specified value and priority
     * when the client is disconnected (due to closing the browser, navigating to a
     * new page, or network issues).
     *
     * @param value - The value to be written to this location on disconnect (can
     * be an object, array, string, number, boolean, or null).
     * @param priority - The priority to be written (string, number, or null).
     * @returns Resolves when synchronization to the Database is complete.
     */
    setWithPriority(value, priority) {
      validateWritablePath("OnDisconnect.setWithPriority", this._path);
      validateFirebaseDataArg("OnDisconnect.setWithPriority", value, this._path, false);
      validatePriority("OnDisconnect.setWithPriority", priority, false);
      const deferred = new Deferred();
      repoOnDisconnectSetWithPriority(this._repo, this._path, value, priority, deferred.wrapCallback(() => {
      }));
      return deferred.promise;
    }
    /**
     * Writes multiple values at this location when the client is disconnected (due
     * to closing the browser, navigating to a new page, or network issues).
     *
     * The `values` argument contains multiple property-value pairs that will be
     * written to the Database together. Each child property can either be a simple
     * property (for example, "name") or a relative path (for example, "name/first")
     * from the current location to the data to update.
     *
     * As opposed to the `set()` method, `update()` can be use to selectively update
     * only the referenced properties at the current location (instead of replacing
     * all the child properties at the current location).
     *
     * @param values - Object containing multiple values.
     * @returns Resolves when synchronization to the Database is complete.
     */
    update(values) {
      validateWritablePath("OnDisconnect.update", this._path);
      validateFirebaseMergeDataArg("OnDisconnect.update", values, this._path, false);
      const deferred = new Deferred();
      repoOnDisconnectUpdate(this._repo, this._path, values, deferred.wrapCallback(() => {
      }));
      return deferred.promise;
    }
  };
  var QueryImpl = class _QueryImpl {
    /**
     * @hideconstructor
     */
    constructor(_repo, _path, _queryParams, _orderByCalled) {
      this._repo = _repo;
      this._path = _path;
      this._queryParams = _queryParams;
      this._orderByCalled = _orderByCalled;
    }
    get key() {
      if (pathIsEmpty(this._path)) {
        return null;
      } else {
        return pathGetBack(this._path);
      }
    }
    get ref() {
      return new ReferenceImpl(this._repo, this._path);
    }
    get _queryIdentifier() {
      const obj = queryParamsGetQueryObject(this._queryParams);
      const id = ObjectToUniqueKey(obj);
      return id === "{}" ? "default" : id;
    }
    /**
     * An object representation of the query parameters used by this Query.
     */
    get _queryObject() {
      return queryParamsGetQueryObject(this._queryParams);
    }
    isEqual(other) {
      other = getModularInstance(other);
      if (!(other instanceof _QueryImpl)) {
        return false;
      }
      const sameRepo = this._repo === other._repo;
      const samePath = pathEquals(this._path, other._path);
      const sameQueryIdentifier = this._queryIdentifier === other._queryIdentifier;
      return sameRepo && samePath && sameQueryIdentifier;
    }
    toJSON() {
      return this.toString();
    }
    toString() {
      return this._repo.toString() + pathToUrlEncodedString(this._path);
    }
  };
  function validateNoPreviousOrderByCall(query2, fnName) {
    if (query2._orderByCalled === true) {
      throw new Error(fnName + ": You can't combine multiple orderBy calls.");
    }
  }
  function validateQueryEndpoints(params) {
    let startNode = null;
    let endNode = null;
    if (params.hasStart()) {
      startNode = params.getIndexStartValue();
    }
    if (params.hasEnd()) {
      endNode = params.getIndexEndValue();
    }
    if (params.getIndex() === KEY_INDEX) {
      const tooManyArgsError = "Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().";
      const wrongArgTypeError = "Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";
      if (params.hasStart()) {
        const startName = params.getIndexStartName();
        if (startName !== MIN_NAME) {
          throw new Error(tooManyArgsError);
        } else if (typeof startNode !== "string") {
          throw new Error(wrongArgTypeError);
        }
      }
      if (params.hasEnd()) {
        const endName = params.getIndexEndName();
        if (endName !== MAX_NAME) {
          throw new Error(tooManyArgsError);
        } else if (typeof endNode !== "string") {
          throw new Error(wrongArgTypeError);
        }
      }
    } else if (params.getIndex() === PRIORITY_INDEX) {
      if (startNode != null && !isValidPriority(startNode) || endNode != null && !isValidPriority(endNode)) {
        throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).");
      }
    } else {
      assert(params.getIndex() instanceof PathIndex || params.getIndex() === VALUE_INDEX, "unknown index type.");
      if (startNode != null && typeof startNode === "object" || endNode != null && typeof endNode === "object") {
        throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.");
      }
    }
  }
  var ReferenceImpl = class _ReferenceImpl extends QueryImpl {
    /** @hideconstructor */
    constructor(repo, path) {
      super(repo, path, new QueryParams(), false);
    }
    get parent() {
      const parentPath = pathParent(this._path);
      return parentPath === null ? null : new _ReferenceImpl(this._repo, parentPath);
    }
    get root() {
      let ref2 = this;
      while (ref2.parent !== null) {
        ref2 = ref2.parent;
      }
      return ref2;
    }
  };
  var DataSnapshot = class _DataSnapshot {
    /**
     * @param _node - A SnapshotNode to wrap.
     * @param ref - The location this snapshot came from.
     * @param _index - The iteration order for this snapshot
     * @hideconstructor
     */
    constructor(_node, ref2, _index) {
      this._node = _node;
      this.ref = ref2;
      this._index = _index;
    }
    /**
     * Gets the priority value of the data in this `DataSnapshot`.
     *
     * Applications need not use priority but can order collections by
     * ordinary properties (see
     * {@link https://firebase.google.com/docs/database/web/lists-of-data#sorting_and_filtering_data |Sorting and filtering data}
     * ).
     */
    get priority() {
      return this._node.getPriority().val();
    }
    /**
     * The key (last part of the path) of the location of this `DataSnapshot`.
     *
     * The last token in a Database location is considered its key. For example,
     * "ada" is the key for the /users/ada/ node. Accessing the key on any
     * `DataSnapshot` will return the key for the location that generated it.
     * However, accessing the key on the root URL of a Database will return
     * `null`.
     */
    get key() {
      return this.ref.key;
    }
    /** Returns the number of child properties of this `DataSnapshot`. */
    get size() {
      return this._node.numChildren();
    }
    /**
     * Gets another `DataSnapshot` for the location at the specified relative path.
     *
     * Passing a relative path to the `child()` method of a DataSnapshot returns
     * another `DataSnapshot` for the location at the specified relative path. The
     * relative path can either be a simple child name (for example, "ada") or a
     * deeper, slash-separated path (for example, "ada/name/first"). If the child
     * location has no data, an empty `DataSnapshot` (that is, a `DataSnapshot`
     * whose value is `null`) is returned.
     *
     * @param path - A relative path to the location of child data.
     */
    child(path) {
      const childPath = new Path(path);
      const childRef = child(this.ref, path);
      return new _DataSnapshot(this._node.getChild(childPath), childRef, PRIORITY_INDEX);
    }
    /**
     * Returns true if this `DataSnapshot` contains any data. It is slightly more
     * efficient than using `snapshot.val() !== null`.
     */
    exists() {
      return !this._node.isEmpty();
    }
    /**
     * Exports the entire contents of the DataSnapshot as a JavaScript object.
     *
     * The `exportVal()` method is similar to `val()`, except priority information
     * is included (if available), making it suitable for backing up your data.
     *
     * @returns The DataSnapshot's contents as a JavaScript value (Object,
     *   Array, string, number, boolean, or `null`).
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    exportVal() {
      return this._node.val(true);
    }
    /**
     * Enumerates the top-level children in the `IteratedDataSnapshot`.
     *
     * Because of the way JavaScript objects work, the ordering of data in the
     * JavaScript object returned by `val()` is not guaranteed to match the
     * ordering on the server nor the ordering of `onChildAdded()` events. That is
     * where `forEach()` comes in handy. It guarantees the children of a
     * `DataSnapshot` will be iterated in their query order.
     *
     * If no explicit `orderBy*()` method is used, results are returned
     * ordered by key (unless priorities are used, in which case, results are
     * returned by priority).
     *
     * @param action - A function that will be called for each child DataSnapshot.
     * The callback can return true to cancel further enumeration.
     * @returns true if enumeration was canceled due to your callback returning
     * true.
     */
    forEach(action) {
      if (this._node.isLeafNode()) {
        return false;
      }
      const childrenNode = this._node;
      return !!childrenNode.forEachChild(this._index, (key, node) => {
        return action(new _DataSnapshot(node, child(this.ref, key), PRIORITY_INDEX));
      });
    }
    /**
     * Returns true if the specified child path has (non-null) data.
     *
     * @param path - A relative path to the location of a potential child.
     * @returns `true` if data exists at the specified child path; else
     *  `false`.
     */
    hasChild(path) {
      const childPath = new Path(path);
      return !this._node.getChild(childPath).isEmpty();
    }
    /**
     * Returns whether or not the `DataSnapshot` has any non-`null` child
     * properties.
     *
     * You can use `hasChildren()` to determine if a `DataSnapshot` has any
     * children. If it does, you can enumerate them using `forEach()`. If it
     * doesn't, then either this snapshot contains a primitive value (which can be
     * retrieved with `val()`) or it is empty (in which case, `val()` will return
     * `null`).
     *
     * @returns true if this snapshot has any children; else false.
     */
    hasChildren() {
      if (this._node.isLeafNode()) {
        return false;
      } else {
        return !this._node.isEmpty();
      }
    }
    /**
     * Returns a JSON-serializable representation of this object.
     */
    toJSON() {
      return this.exportVal();
    }
    /**
     * Extracts a JavaScript value from a `DataSnapshot`.
     *
     * Depending on the data in a `DataSnapshot`, the `val()` method may return a
     * scalar type (string, number, or boolean), an array, or an object. It may
     * also return null, indicating that the `DataSnapshot` is empty (contains no
     * data).
     *
     * @returns The DataSnapshot's contents as a JavaScript value (Object,
     *   Array, string, number, boolean, or `null`).
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    val() {
      return this._node.val();
    }
  };
  function ref(db, path) {
    db = getModularInstance(db);
    db._checkNotDeleted("ref");
    return path !== void 0 ? child(db._root, path) : db._root;
  }
  function child(parent, path) {
    parent = getModularInstance(parent);
    if (pathGetFront(parent._path) === null) {
      validateRootPathString("child", "path", path, false);
    } else {
      validatePathString("child", "path", path, false);
    }
    return new ReferenceImpl(parent._repo, pathChild(parent._path, path));
  }
  function onDisconnect(ref2) {
    ref2 = getModularInstance(ref2);
    return new OnDisconnect(ref2._repo, ref2._path);
  }
  function push(parent, value) {
    parent = getModularInstance(parent);
    validateWritablePath("push", parent._path);
    validateFirebaseDataArg("push", value, parent._path, true);
    const now = repoServerTime(parent._repo);
    const name5 = nextPushId(now);
    const thenablePushRef = child(parent, name5);
    const pushRef = child(parent, name5);
    let promise;
    if (value != null) {
      promise = set(pushRef, value).then(() => pushRef);
    } else {
      promise = Promise.resolve(pushRef);
    }
    thenablePushRef.then = promise.then.bind(promise);
    thenablePushRef.catch = promise.then.bind(promise, void 0);
    return thenablePushRef;
  }
  function remove(ref2) {
    validateWritablePath("remove", ref2._path);
    return set(ref2, null);
  }
  function set(ref2, value) {
    ref2 = getModularInstance(ref2);
    validateWritablePath("set", ref2._path);
    validateFirebaseDataArg("set", value, ref2._path, false);
    const deferred = new Deferred();
    repoSetWithPriority(
      ref2._repo,
      ref2._path,
      value,
      /*priority=*/
      null,
      deferred.wrapCallback(() => {
      })
    );
    return deferred.promise;
  }
  function update(ref2, values) {
    validateFirebaseMergeDataArg("update", values, ref2._path, false);
    const deferred = new Deferred();
    repoUpdate(ref2._repo, ref2._path, values, deferred.wrapCallback(() => {
    }));
    return deferred.promise;
  }
  function get(query2) {
    query2 = getModularInstance(query2);
    const callbackContext = new CallbackContext(() => {
    });
    const container = new ValueEventRegistration(callbackContext);
    return repoGetValue(query2._repo, query2, container).then((node) => {
      return new DataSnapshot(node, new ReferenceImpl(query2._repo, query2._path), query2._queryParams.getIndex());
    });
  }
  var ValueEventRegistration = class _ValueEventRegistration {
    constructor(callbackContext) {
      this.callbackContext = callbackContext;
    }
    respondsTo(eventType) {
      return eventType === "value";
    }
    createEvent(change, query2) {
      const index = query2._queryParams.getIndex();
      return new DataEvent("value", this, new DataSnapshot(change.snapshotNode, new ReferenceImpl(query2._repo, query2._path), index));
    }
    getEventRunner(eventData) {
      if (eventData.getEventType() === "cancel") {
        return () => this.callbackContext.onCancel(eventData.error);
      } else {
        return () => this.callbackContext.onValue(eventData.snapshot, null);
      }
    }
    createCancelEvent(error2, path) {
      if (this.callbackContext.hasCancelCallback) {
        return new CancelEvent(this, error2, path);
      } else {
        return null;
      }
    }
    matches(other) {
      if (!(other instanceof _ValueEventRegistration)) {
        return false;
      } else if (!other.callbackContext || !this.callbackContext) {
        return true;
      } else {
        return other.callbackContext.matches(this.callbackContext);
      }
    }
    hasAnyCallback() {
      return this.callbackContext !== null;
    }
  };
  var ChildEventRegistration = class _ChildEventRegistration {
    constructor(eventType, callbackContext) {
      this.eventType = eventType;
      this.callbackContext = callbackContext;
    }
    respondsTo(eventType) {
      let eventToCheck = eventType === "children_added" ? "child_added" : eventType;
      eventToCheck = eventToCheck === "children_removed" ? "child_removed" : eventToCheck;
      return this.eventType === eventToCheck;
    }
    createCancelEvent(error2, path) {
      if (this.callbackContext.hasCancelCallback) {
        return new CancelEvent(this, error2, path);
      } else {
        return null;
      }
    }
    createEvent(change, query2) {
      assert(change.childName != null, "Child events should have a childName.");
      const childRef = child(new ReferenceImpl(query2._repo, query2._path), change.childName);
      const index = query2._queryParams.getIndex();
      return new DataEvent(change.type, this, new DataSnapshot(change.snapshotNode, childRef, index), change.prevName);
    }
    getEventRunner(eventData) {
      if (eventData.getEventType() === "cancel") {
        return () => this.callbackContext.onCancel(eventData.error);
      } else {
        return () => this.callbackContext.onValue(eventData.snapshot, eventData.prevName);
      }
    }
    matches(other) {
      if (other instanceof _ChildEventRegistration) {
        return this.eventType === other.eventType && (!this.callbackContext || !other.callbackContext || this.callbackContext.matches(other.callbackContext));
      }
      return false;
    }
    hasAnyCallback() {
      return !!this.callbackContext;
    }
  };
  function addEventListener(query2, eventType, callback, cancelCallbackOrListenOptions, options) {
    let cancelCallback;
    if (typeof cancelCallbackOrListenOptions === "object") {
      cancelCallback = void 0;
      options = cancelCallbackOrListenOptions;
    }
    if (typeof cancelCallbackOrListenOptions === "function") {
      cancelCallback = cancelCallbackOrListenOptions;
    }
    if (options && options.onlyOnce) {
      const userCallback = callback;
      const onceCallback = (dataSnapshot, previousChildName) => {
        repoRemoveEventCallbackForQuery(query2._repo, query2, container);
        userCallback(dataSnapshot, previousChildName);
      };
      onceCallback.userCallback = callback.userCallback;
      onceCallback.context = callback.context;
      callback = onceCallback;
    }
    const callbackContext = new CallbackContext(callback, cancelCallback || void 0);
    const container = eventType === "value" ? new ValueEventRegistration(callbackContext) : new ChildEventRegistration(eventType, callbackContext);
    repoAddEventCallbackForQuery(query2._repo, query2, container);
    return () => repoRemoveEventCallbackForQuery(query2._repo, query2, container);
  }
  function onValue(query2, callback, cancelCallbackOrListenOptions, options) {
    return addEventListener(query2, "value", callback, cancelCallbackOrListenOptions, options);
  }
  var QueryConstraint = class {
  };
  var QueryLimitToLastConstraint = class extends QueryConstraint {
    constructor(_limit) {
      super();
      this._limit = _limit;
      this.type = "limitToLast";
    }
    _apply(query2) {
      if (query2._queryParams.hasLimit()) {
        throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");
      }
      return new QueryImpl(query2._repo, query2._path, queryParamsLimitToLast(query2._queryParams, this._limit), query2._orderByCalled);
    }
  };
  function limitToLast(limit) {
    if (typeof limit !== "number" || Math.floor(limit) !== limit || limit <= 0) {
      throw new Error("limitToLast: First argument must be a positive integer.");
    }
    return new QueryLimitToLastConstraint(limit);
  }
  var QueryOrderByChildConstraint = class extends QueryConstraint {
    constructor(_path) {
      super();
      this._path = _path;
      this.type = "orderByChild";
    }
    _apply(query2) {
      validateNoPreviousOrderByCall(query2, "orderByChild");
      const parsedPath = new Path(this._path);
      if (pathIsEmpty(parsedPath)) {
        throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");
      }
      const index = new PathIndex(parsedPath);
      const newParams = queryParamsOrderBy(query2._queryParams, index);
      validateQueryEndpoints(newParams);
      return new QueryImpl(
        query2._repo,
        query2._path,
        newParams,
        /*orderByCalled=*/
        true
      );
    }
  };
  function orderByChild(path) {
    if (path === "$key") {
      throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');
    } else if (path === "$priority") {
      throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');
    } else if (path === "$value") {
      throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');
    }
    validatePathString("orderByChild", "path", path, false);
    return new QueryOrderByChildConstraint(path);
  }
  function query(query2, ...queryConstraints) {
    let queryImpl = getModularInstance(query2);
    for (const constraint of queryConstraints) {
      queryImpl = constraint._apply(queryImpl);
    }
    return queryImpl;
  }
  syncPointSetReferenceConstructor(ReferenceImpl);
  syncTreeSetReferenceConstructor(ReferenceImpl);
  var FIREBASE_DATABASE_EMULATOR_HOST_VAR = "FIREBASE_DATABASE_EMULATOR_HOST";
  var repos = {};
  var useRestClient = false;
  function repoManagerApplyEmulatorSettings(repo, host, port, tokenProvider) {
    repo.repoInfo_ = new RepoInfo(
      `${host}:${port}`,
      /* secure= */
      false,
      repo.repoInfo_.namespace,
      repo.repoInfo_.webSocketOnly,
      repo.repoInfo_.nodeAdmin,
      repo.repoInfo_.persistenceKey,
      repo.repoInfo_.includeNamespaceInQueryParams,
      /*isUsingEmulator=*/
      true
    );
    if (tokenProvider) {
      repo.authTokenProvider_ = tokenProvider;
    }
  }
  function repoManagerDatabaseFromApp(app, authProvider, appCheckProvider, url, nodeAdmin) {
    let dbUrl = url || app.options.databaseURL;
    if (dbUrl === void 0) {
      if (!app.options.projectId) {
        fatal("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp().");
      }
      log("Using default host for project ", app.options.projectId);
      dbUrl = `${app.options.projectId}-default-rtdb.firebaseio.com`;
    }
    let parsedUrl = parseRepoInfo(dbUrl, nodeAdmin);
    let repoInfo = parsedUrl.repoInfo;
    let isEmulator;
    let dbEmulatorHost = void 0;
    if (typeof process !== "undefined" && process.env) {
      dbEmulatorHost = process.env[FIREBASE_DATABASE_EMULATOR_HOST_VAR];
    }
    if (dbEmulatorHost) {
      isEmulator = true;
      dbUrl = `http://${dbEmulatorHost}?ns=${repoInfo.namespace}`;
      parsedUrl = parseRepoInfo(dbUrl, nodeAdmin);
      repoInfo = parsedUrl.repoInfo;
    } else {
      isEmulator = !parsedUrl.repoInfo.secure;
    }
    const authTokenProvider = nodeAdmin && isEmulator ? new EmulatorTokenProvider(EmulatorTokenProvider.OWNER) : new FirebaseAuthTokenProvider(app.name, app.options, authProvider);
    validateUrl("Invalid Firebase Database URL", parsedUrl);
    if (!pathIsEmpty(parsedUrl.path)) {
      fatal("Database URL must point to the root of a Firebase Database (not including a child path).");
    }
    const repo = repoManagerCreateRepo(repoInfo, app, authTokenProvider, new AppCheckTokenProvider(app.name, appCheckProvider));
    return new Database(repo, app);
  }
  function repoManagerDeleteRepo(repo, appName) {
    const appRepos = repos[appName];
    if (!appRepos || appRepos[repo.key] !== repo) {
      fatal(`Database ${appName}(${repo.repoInfo_}) has already been deleted.`);
    }
    repoInterrupt(repo);
    delete appRepos[repo.key];
  }
  function repoManagerCreateRepo(repoInfo, app, authTokenProvider, appCheckProvider) {
    let appRepos = repos[app.name];
    if (!appRepos) {
      appRepos = {};
      repos[app.name] = appRepos;
    }
    let repo = appRepos[repoInfo.toURLString()];
    if (repo) {
      fatal("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.");
    }
    repo = new Repo(repoInfo, useRestClient, authTokenProvider, appCheckProvider);
    appRepos[repoInfo.toURLString()] = repo;
    return repo;
  }
  var Database = class {
    /** @hideconstructor */
    constructor(_repoInternal, app) {
      this._repoInternal = _repoInternal;
      this.app = app;
      this["type"] = "database";
      this._instanceStarted = false;
    }
    get _repo() {
      if (!this._instanceStarted) {
        repoStart(this._repoInternal, this.app.options.appId, this.app.options["databaseAuthVariableOverride"]);
        this._instanceStarted = true;
      }
      return this._repoInternal;
    }
    get _root() {
      if (!this._rootInternal) {
        this._rootInternal = new ReferenceImpl(this._repo, newEmptyPath());
      }
      return this._rootInternal;
    }
    _delete() {
      if (this._rootInternal !== null) {
        repoManagerDeleteRepo(this._repo, this.app.name);
        this._repoInternal = null;
        this._rootInternal = null;
      }
      return Promise.resolve();
    }
    _checkNotDeleted(apiName) {
      if (this._rootInternal === null) {
        fatal("Cannot call " + apiName + " on a deleted database.");
      }
    }
  };
  function getDatabase(app = getApp(), url) {
    const db = _getProvider(app, "database").getImmediate({
      identifier: url
    });
    if (!db._instanceStarted) {
      const emulator = getDefaultEmulatorHostnameAndPort("database");
      if (emulator) {
        connectDatabaseEmulator(db, ...emulator);
      }
    }
    return db;
  }
  function connectDatabaseEmulator(db, host, port, options = {}) {
    db = getModularInstance(db);
    db._checkNotDeleted("useEmulator");
    if (db._instanceStarted) {
      fatal("Cannot call useEmulator() after instance has already been initialized.");
    }
    const repo = db._repoInternal;
    let tokenProvider = void 0;
    if (repo.repoInfo_.nodeAdmin) {
      if (options.mockUserToken) {
        fatal('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".');
      }
      tokenProvider = new EmulatorTokenProvider(EmulatorTokenProvider.OWNER);
    } else if (options.mockUserToken) {
      const token = typeof options.mockUserToken === "string" ? options.mockUserToken : createMockUserToken(options.mockUserToken, db.app.options.projectId);
      tokenProvider = new EmulatorTokenProvider(token);
    }
    repoManagerApplyEmulatorSettings(repo, host, port, tokenProvider);
  }
  function registerDatabase(variant) {
    setSDKVersion(SDK_VERSION);
    _registerComponent(new Component(
      "database",
      (container, { instanceIdentifier: url }) => {
        const app = container.getProvider("app").getImmediate();
        const authProvider = container.getProvider("auth-internal");
        const appCheckProvider = container.getProvider("app-check-internal");
        return repoManagerDatabaseFromApp(app, authProvider, appCheckProvider, url);
      },
      "PUBLIC"
      /* ComponentType.PUBLIC */
    ).setMultipleInstances(true));
    registerVersion(name4, version4, variant);
    registerVersion(name4, version4, "esm2017");
  }
  var TransactionResult = class {
    /** @hideconstructor */
    constructor(committed, snapshot) {
      this.committed = committed;
      this.snapshot = snapshot;
    }
    /** Returns a JSON-serializable representation of this object. */
    toJSON() {
      return { committed: this.committed, snapshot: this.snapshot.toJSON() };
    }
  };
  function runTransaction(ref2, transactionUpdate, options) {
    var _a;
    ref2 = getModularInstance(ref2);
    validateWritablePath("Reference.transaction", ref2._path);
    if (ref2.key === ".length" || ref2.key === ".keys") {
      throw "Reference.transaction failed: " + ref2.key + " is a read-only object.";
    }
    const applyLocally = (_a = options === null || options === void 0 ? void 0 : options.applyLocally) !== null && _a !== void 0 ? _a : true;
    const deferred = new Deferred();
    const promiseComplete = (error2, committed, node) => {
      let dataSnapshot = null;
      if (error2) {
        deferred.reject(error2);
      } else {
        dataSnapshot = new DataSnapshot(node, new ReferenceImpl(ref2._repo, ref2._path), PRIORITY_INDEX);
        deferred.resolve(new TransactionResult(committed, dataSnapshot));
      }
    };
    const unwatcher = onValue(ref2, () => {
    });
    repoStartTransaction(ref2._repo, ref2._path, transactionUpdate, promiseComplete, unwatcher, applyLocally);
    return deferred.promise;
  }
  PersistentConnection.prototype.simpleListen = function(pathString, onComplete) {
    this.sendRequest("q", { p: pathString }, onComplete);
  };
  PersistentConnection.prototype.echo = function(data, onEcho) {
    this.sendRequest("echo", { d: data }, onEcho);
  };
  registerDatabase();

  // src/firebase-sdk.js
  function wrapUser(user) {
    if (!user) return null;
    return {
      uid: user.uid,
      email: user.email || null,
      displayName: user.displayName || null,
      updateProfile(profile) {
        return updateProfile(user, profile);
      }
    };
  }
  function makeDbWrapper(modDb) {
    const activeListeners = /* @__PURE__ */ new Map();
    function trackListener(pathKey, cb, unsub) {
      let list = activeListeners.get(pathKey);
      if (!list) {
        list = [];
        activeListeners.set(pathKey, list);
      }
      list.push({ cb, unsub });
    }
    function clearListeners(pathKey, cb) {
      const list = activeListeners.get(pathKey);
      if (!list || !list.length) return;
      if (typeof cb === "function") {
        const keep = [];
        for (const entry of list) {
          if (entry.cb === cb) {
            try {
              entry.unsub();
            } catch (_) {
            }
          } else {
            keep.push(entry);
          }
        }
        if (keep.length) activeListeners.set(pathKey, keep);
        else activeListeners.delete(pathKey);
        return;
      }
      for (const entry of list) {
        try {
          entry.unsub();
        } catch (_) {
        }
      }
      activeListeners.delete(pathKey);
    }
    function makeRef(baseRef, pathKey, constraints = []) {
      const target = () => constraints.length ? query(baseRef, ...constraints) : baseRef;
      return {
        get key() {
          return baseRef.key;
        },
        once(eventType = "value") {
          if (eventType !== "value") {
            return Promise.reject(new Error(`Unsupported event type: ${eventType}`));
          }
          return get(target());
        },
        set(value) {
          return set(baseRef, value === void 0 ? null : value);
        },
        update(value) {
          return update(baseRef, value);
        },
        remove() {
          return remove(baseRef);
        },
        push(value) {
          if (value === void 0) {
            const pushed = push(baseRef);
            return makeRef(pushed, `${pathKey}/${pushed.key}`);
          }
          return push(baseRef, value);
        },
        on(eventType, callback, cancelCallback) {
          if (eventType !== "value") return callback;
          const unsub = onValue(target(), callback, cancelCallback);
          trackListener(pathKey, callback, unsub);
          return callback;
        },
        off(_eventType, callback) {
          clearListeners(pathKey, callback);
        },
        transaction(updateFn, onComplete, applyLocally = true) {
          const p = runTransaction(baseRef, updateFn, { applyLocally: applyLocally !== false });
          if (typeof onComplete === "function") {
            p.then(
              (res) => onComplete(null, res.committed, res.snapshot),
              (err) => onComplete(err, false, null)
            );
          }
          return p;
        },
        orderByChild(field) {
          return makeRef(baseRef, pathKey, [...constraints, orderByChild(field)]);
        },
        limitToLast(limit) {
          return makeRef(baseRef, pathKey, [...constraints, limitToLast(limit)]);
        },
        onDisconnect() {
          const od = onDisconnect(baseRef);
          return {
            remove: () => od.remove(),
            set: (v) => od.set(v === void 0 ? null : v),
            cancel: () => od.cancel()
          };
        }
      };
    }
    return {
      ref(path = "") {
        const norm = String(path || "").replace(/^\/+/, "");
        const dbRef = norm ? ref(modDb, norm) : ref(modDb);
        return makeRef(dbRef, norm);
      }
    };
  }
  function makeAuthWrapper(modAuth) {
    return {
      get currentUser() {
        return wrapUser(modAuth.currentUser);
      },
      onAuthStateChanged(nextOrObserver, errorCb) {
        return onAuthStateChanged(modAuth, (user) => nextOrObserver(wrapUser(user)), errorCb);
      },
      async signInWithEmailAndPassword(email, password) {
        const cred = await signInWithEmailAndPassword(modAuth, email, password);
        return { ...cred, user: wrapUser(cred.user) };
      },
      async createUserWithEmailAndPassword(email, password) {
        const cred = await createUserWithEmailAndPassword(modAuth, email, password);
        return { ...cred, user: wrapUser(cred.user) };
      },
      signOut() {
        return signOut(modAuth);
      }
    };
  }
  if (typeof window !== "undefined") {
    window.FirebaseModular = {
      sdkVersion: "10.14.1",
      createClient(config) {
        const app = getApps().length ? getApp() : initializeApp(config);
        const modAuth = getAuth(app);
        const modDb = getDatabase(app);
        return {
          app,
          auth: makeAuthWrapper(modAuth),
          db: makeDbWrapper(modDb)
        };
      }
    };
  }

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
        const stable = (value) => JSON.stringify(value, function(key2, item) {
          if (!item || typeof item !== "object" || Array.isArray(item)) return item;
          return Object.fromEntries(Object.keys(item).sort().map((k) => [k, item[k]]));
        });
        const check = () => {
          if (binding !== captured || token !== proof) throw new Error("Speicherschutz geändert.");
          const state = window.Game && window.Game.state;
          const expected = window.CoopSaveGuard.project(proof, captured.home.saveSlot, state);
          if (stable(state) !== stable(expected)) throw new Error("Heimatwelt noch nicht wiederhergestellt.");
        };
        check();
        await network.flushSavesForSlot(captured.home.saveSlot);
        check();
        const key = JSON.stringify([captured.uid, captured.session, String(captured.home.saveSlot)]);
        const outcome = network.saveOutcomes.get(key);
        if (!outcome || !(outcome.saved > captured.baseRevision) || !captured.confirmed || captured.confirmed.revision !== outcome.started || captured.confirmed.revision !== outcome.saved || stable(window.Game.state) !== stable(captured.confirmed.state))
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
        const stable = (value) => JSON.stringify(value, function(key, item) {
          return item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map((k) => [k, item[k]])) : item;
        });
        const check = () => {
          if (binding !== captured || token !== proof || !window.CoopInputGuard?.isLocked() || !window.CoopWalkActionGuard?.isBlocked() || !network.active || network.myId !== captured.uid || network.sessionId !== captured.session || network.auth?.currentUser?.uid !== captured.uid || expected.slot !== captured.home.saveSlot) throw new Error("Slotjournal-Freigabe nicht geschützt.");
          const state = window.Game && window.Game.state, projected = window.CoopSaveGuard.project(proof, expected.slot, state);
          if (stable(state) !== stable(projected)) throw new Error("Heimatwelt noch nicht wiederhergestellt.");
          return stable(state);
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
      const hasModular = typeof window !== "undefined" && window.FirebaseModular && typeof window.FirebaseModular.createClient === "function";
      const hasLegacy = typeof firebase !== "undefined";
      if (!hasModular && !hasLegacy) {
        this.active = false;
        if (typeof window !== "undefined" && typeof window.pruefeNetzwerk === "function") {
          window.pruefeNetzwerk();
        }
        return;
      }
      if (!this.db) {
        try {
          if (hasModular) {
            const client = window.FirebaseModular.createClient(this.config);
            this.app = client.app;
            this.db = client.db;
            this.auth = client.auth;
          } else {
            if (!firebase.apps.length) firebase.initializeApp(this.config);
            this.db = firebase.database();
            this.auth = firebase.auth();
          }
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
          if (typeof window !== "undefined" && typeof window.pruefeNetzwerk === "function") {
            window.pruefeNetzwerk();
          }
        }
      }
    },
    register: async function(email, password, name5) {
      this.init();
      if (!this.active) throw new Error("Netzwerk nicht aktiv (Init Failed)");
      const isFree = await this.checkNameAvailability(name5);
      if (!isFree) throw new Error("Dieser Name ist bereits vergeben (Charakter lebt noch).");
      try {
        const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        await user.updateProfile({ displayName: name5 });
        this.myId = user.uid;
        this.myDisplayName = name5;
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
        const key = this.tabSessionKey(uid);
        return key && typeof sessionStorage !== "undefined" ? sessionStorage.getItem(key) : null;
      } catch (_) {
        return null;
      }
    },
    setTabSessionId: function(uid, id) {
      try {
        const key = this.tabSessionKey(uid);
        if (!key || typeof sessionStorage === "undefined") return;
        if (id) sessionStorage.setItem(key, id);
        else sessionStorage.removeItem(key);
      } catch (_) {
      }
    },
    clearTabSessionId: function(uid, expectedId) {
      try {
        const key = this.tabSessionKey(uid);
        if (!key || typeof sessionStorage === "undefined") return;
        if (!expectedId || sessionStorage.getItem(key) === expectedId) sessionStorage.removeItem(key);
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
      const ref2 = this.db.ref("sessions/" + uid);
      const id = this.db.ref().push().key;
      await this.refreshServerTimeOffset();
      const keepCached = () => {
      };
      ref2.on("value", keepCached);
      let result;
      try {
        const initial = (await ref2.once("value")).val();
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
        result = await ref2.transaction((current) => {
          if ((current && current.id || null) !== initialId) return;
          return { id, lastSeen: now };
        }, void 0, false);
      } finally {
        ref2.off("value", keepCached);
      }
      if (!result.committed) throw new Error("Die Sitzung hat sich geändert. Bitte erneut anmelden.");
      this.sessionId = id;
      this.sessionRef = ref2;
      this.sessionLost = false;
      this.setTabSessionId(uid, id);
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
      ref2.on("value", this.sessionListener);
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
        for (const key of Object.keys(saves)) if (saves[key] && saves[key]._deleted) delete saves[key];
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
      const ref2 = this.db.ref(`leaderboard/${safeName}`);
      const snap = await ref2.once("value");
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
      const chron = typeof window !== "undefined" && window.WastelandChronicle ? window.WastelandChronicle.getSummary(gameState) : null;
      const entry = {
        name: gameState.playerName || "Unknown",
        lvl: gameState.lvl,
        kills: gameState.kills || 0,
        xp: gameState.xp + gameState.lvl * 1e3,
        bossesKilled: chron ? chron.bossesKilled : Number(gameState.statsLog && gameState.statsLog.bossesKilled || 0),
        dungeonsCleared: chron ? chron.dungeonsCleared : Number(gameState.statsLog && gameState.statsLog.dungeonsCleared || 0),
        badgesCount: chron ? chron.badgesUnlocked : 0,
        badgesTotal: chron ? chron.badgesTotal : 12,
        seal: chron ? chron.seal.label : "☢️ ÖDLAND",
        hardcoreMode: Boolean(gameState.hardcoreMode),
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
      if (gameState._deathRegistered) return;
      gameState._deathRegistered = true;
      const safeName = (gameState.playerName || "Unknown").replace(/[.#$\[\]]/g, "_");
      const ts = Date.now();
      const deadSafeName = safeName + "_RIP_" + ts;
      const chron = typeof window !== "undefined" && window.WastelandChronicle ? window.WastelandChronicle.getSummary(gameState) : null;
      const entry = {
        name: gameState.playerName || "Unknown",
        // Der Anzeigename bleibt sauber!
        lvl: gameState.lvl,
        kills: gameState.kills || 0,
        xp: gameState.xp + gameState.lvl * 1e3,
        bossesKilled: chron ? chron.bossesKilled : Number(gameState.statsLog && gameState.statsLog.bossesKilled || 0),
        dungeonsCleared: chron ? chron.dungeonsCleared : Number(gameState.statsLog && gameState.statsLog.dungeonsCleared || 0),
        badgesCount: chron ? chron.badgesUnlocked : 0,
        badgesTotal: chron ? chron.badgesTotal : 12,
        seal: chron ? chron.seal.label : "☢️ ÖDLAND",
        hardcoreMode: Boolean(gameState.hardcoreMode),
        deathCause: String(gameState.deathCause || "Ödland-Tod").slice(0, 80),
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
      snap.forEach((child2) => {
        list.push(child2.val());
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
      const key = JSON.stringify([uid, session, String(slotIndex)]);
      const seq = ++this.saveRevision;
      const slotKey = JSON.stringify([uid, String(slotIndex)]);
      const activity = this.saveSlotActivity.get(slotKey) || { started: 0, sessions: /* @__PURE__ */ new Map(), confirmed: /* @__PURE__ */ new Map() };
      activity.started = seq;
      activity.sessions.set(session, seq);
      this.saveSlotActivity.set(slotKey, activity);
      const slotOverlaps = [...this.pendingSaveMeta.values()].some((meta) => meta.slotKey === slotKey);
      const outcome = this.saveOutcomes.get(key) || { started: 0, ok: 0, failed: 0 };
      outcome.started = seq;
      this.saveOutcomes.set(key, outcome);
      const overlapping = [...this.pendingSaveMeta.values()].filter((meta) => meta.key === key);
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
      this.pendingSaveMeta.set(operation, { key, slotKey, session, seq });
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
      const key = JSON.stringify([uid, session, String(slotIndex)]);
      const outcome = this.saveOutcomes.get(key) || { started: 0, ok: 0, failed: 0 };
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
      if ((this.saveOutcomes.get(key) || outcome).started !== revision || (this.saveSlotActivity.get(slotKey)?.started || 0) !== slotRevision)
        throw new Error("Während der Speicherprüfung wurde erneut gespeichert.");
      if (activity) {
        const foreign = Math.max(0, ...[...activity.sessions].filter(([id]) => id !== session).map(([, seq]) => seq));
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
      const key = JSON.stringify([uid, session, String(slotIndex)]);
      const seq = ++this.saveRevision;
      const slotKey = JSON.stringify([uid, String(slotIndex)]);
      const activity = this.saveSlotActivity.get(slotKey) || { started: 0, sessions: /* @__PURE__ */ new Map(), confirmed: /* @__PURE__ */ new Map() };
      activity.started = seq;
      activity.sessions.set(session, seq);
      this.saveSlotActivity.set(slotKey, activity);
      const outcome = this.saveOutcomes.get(key) || { started: 0, ok: 0, failed: 0 };
      outcome.started = seq;
      outcome.needsSaveAfter = seq;
      this.saveOutcomes.set(key, outcome);
      const operation = (async () => {
        const ref2 = this.db.ref(`saves/${uid}/${slotIndex}`);
        const save = (await ref2.once("value")).val();
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() || window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration))
          throw new Error("Speicherschutz aktiv oder zwischenzeitlich geändert.");
        if (!this.active || this.myId !== uid || this.sessionId !== session || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== uid)
          throw new Error("Sitzung während der Löschung geändert.");
        await ref2.set({ _deleted: true, _session: session });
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
      this.pendingSaveMeta.set(operation, { key, slotKey, session, seq, kind: "delete" });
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
      const ref2 = this.sessionRef, id = this.sessionId, uid = this.myId;
      this.sessionId = null;
      this.clearTabSessionId(uid, id);
      if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
      const listener = this.sessionListener;
      this.sessionRef = null;
      this.sessionListener = null;
      if (this.db) this.db.ref("players").off();
      if (id && ref2) {
        await Promise.race([Promise.allSettled([...this.pendingSaves]), new Promise((resolve) => setTimeout(resolve, 3e3))]);
        try {
          await Promise.race([
            ref2.transaction((current) => current && current.id === id ? null : void 0, void 0, false),
            new Promise((resolve) => setTimeout(resolve, 3e3))
          ]);
        } catch (e) {
          console.error("Sitzung konnte nicht freigegeben werden", e);
        }
      }
      if (ref2 && listener) ref2.off("value", listener);
      this.active = false;
      this.myId = null;
    },
    sendHeartbeat: function() {
      if (!this.active || !this.myId || !this.sessionId || !this.auth?.currentUser) return Promise.resolve();
      const id = this.sessionId;
      const now = this.serverNow();
      const ops = [];
      if (this.sessionRef && typeof this.sessionRef.transaction === "function") {
        ops.push(
          Promise.resolve(
            this.sessionRef.transaction((current) => current && current.id === id ? { ...current, lastSeen: now } : void 0, void 0, false)
          ).catch((e) => console.error("Session heartbeat:", e))
        );
      }
      if (this.db && typeof this.db.ref === "function" && typeof Game !== "undefined" && Game.state && !Game.state.isGameOver && Game.state.player && Game.state.sector) {
        let activity = "Ödland";
        if (Game.state.view === "combat") activity = "Im Kampf";
        else if (Game.state.dungeonLevel) activity = `Dungeon E${Game.state.dungeonLevel}`;
        else if (window.CoopSession && typeof window.CoopSession.isActive === "function" && window.CoopSession.isActive()) activity = "Koop-Trupp";
        else if (Game.state.view === "city") activity = "In der Stadt";
        else if (Game.state.view === "friends") activity = "Freunde-Menü";
        ops.push(
          Promise.resolve(
            this.db.ref("players/" + this.myId).set({
              _session: id,
              lastSeen: now,
              name: Game.state.playerName || this.myDisplayName,
              x: Game.state.player.x,
              y: Game.state.player.y,
              sector: Game.state.sector,
              lvl: Game.state.lvl,
              game: "Pip-Boy 3003",
              activity
            })
          ).catch((e) => console.error("Presence:", e))
        );
      }
      return Promise.all(ops).then(() => void 0);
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

  // src/admin.js
  var Admin = window.Admin = {
    // UID ist öffentlich und keine Zugangsdaten. Die Firebase-Regeln setzen
    // die tatsächliche Berechtigung unabhängig von dieser Anzeige durch.
    adminUid: "y7leFkzBmqN05Dj5M2f49fP3v0a2",
    dbData: {},
    bugData: {},
    lbData: {},
    currentPath: null,
    currentUserData: null,
    itemsList: [],
    isLoaded: false,
    authStarted: false,
    generation: 0,
    refs: [],
    invFilter: { search: "", category: "ALL" },
    escape: function(value) {
      return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
    },
    resetAdmin: function() {
      this.generation++;
      this.refs.forEach((ref2) => ref2.off("value"));
      this.refs = [];
      this.dbData = {};
      this.bugData = {};
      this.lbData = {};
      this.currentPath = null;
      this.currentUserData = null;
      this.isLoaded = false;
      document.getElementById("app-ui").classList.add("hidden");
      document.getElementById("admin-loader").classList.add("hidden");
      document.getElementById("gate-screen").classList.remove("hidden");
      document.getElementById("editor-content").classList.add("hidden");
      document.getElementById("no-selection").classList.remove("hidden");
      for (const id of ["user-list", "bug-list", "lb-list"]) {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      }
      for (const id of ["bug-overlay", "lb-overlay", "admin-confirm-overlay", "admin-item-editor-overlay"]) {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      }
    },
    startAuth: function() {
      if (this.authStarted) return;
      try {
        Network.init();
        if (!Network.auth || !Network.db) throw new Error("Firebase nicht erreichbar");
        this.authStarted = true;
        Network.auth.onAuthStateChanged((user) => {
          this.resetAdmin();
          const msg = document.getElementById("gate-msg");
          if (!user) {
            msg.textContent = "Bitte mit deinem Spielkonto anmelden.";
            return;
          }
          if (user.uid !== this.adminUid) {
            msg.textContent = "Dieses Konto hat keinen Admin-Zugriff. Anmeldung mit anderem Spielkonto möglich.";
            return;
          }
          document.getElementById("gate-screen").classList.add("hidden");
          document.getElementById("admin-loader").classList.remove("hidden");
          this.updateLoader(30, "BERECHTIGUNG WIRD GEPRÜFT...");
          this.initData();
        }, () => {
          this.authStarted = false;
          this.resetAdmin();
          document.getElementById("gate-msg").textContent = "Anmeldung konnte nicht geprüft werden. Bitte erneut versuchen.";
        });
      } catch (e) {
        this.authStarted = false;
        document.getElementById("gate-msg").textContent = "Firebase nicht erreichbar. Bitte Verbindung prüfen und erneut versuchen.";
      }
    },
    unlock: async function() {
      this.startAuth();
      if (!this.authStarted) return;
      const email = document.getElementById("gate-email").value.trim();
      const pass = document.getElementById("gate-pass");
      const msg = document.getElementById("gate-msg");
      try {
        msg.textContent = "Anmeldung läuft...";
        await Network.auth.signInWithEmailAndPassword(email, pass.value);
      } catch (e) {
        msg.textContent = Network.fehlerText && Network.fehlerText(e) || "Anmeldung fehlgeschlagen.";
      } finally {
        pass.value = "";
      }
    },
    updateLoader: function(percent, text) {
      const bar = document.getElementById("loader-bar");
      const status = document.getElementById("loader-status");
      if (bar) bar.style.width = percent + "%";
      if (status) status.textContent = text;
    },
    listen: function(path, callback, generation) {
      if (generation !== this.generation) return;
      const ref2 = Network.db.ref(path);
      this.refs.push(ref2);
      ref2.on("value", (snap) => {
        if (generation === this.generation) callback(snap);
      }, () => {
        if (generation !== this.generation) return;
        this.resetAdmin();
        document.getElementById("gate-msg").textContent = "Zugriff verweigert oder Datenbank nicht erreichbar. Firebase-Regeln prüfen.";
      });
    },
    initData: function() {
      const items = window.GameData && window.GameData.items ? window.GameData.items : typeof Game !== "undefined" && Game.items ? Game.items : {};
      if (typeof Game !== "undefined" && window.GameData && window.GameData.items) {
        Game.items = window.GameData.items;
      }
      this.itemsList = Object.entries(items).map(([k, v]) => ({ id: k, ...v }));
      this.updateLoader(50, "LISTENING TO VAULT-TEC FREQUENCIES...");
      const generation = this.generation;
      this.listen("saves", (snap) => {
        this.dbData = snap.val() || {};
        this.renderUserList();
        if (this.currentPath) {
          const parts = this.currentPath.split("/");
          if (this.dbData[parts[1]] && this.dbData[parts[1]][parts[2]]) {
            this.selectUser(this.currentPath, true);
          }
        }
        if (!this.isLoaded) {
          this.isLoaded = true;
          this.updateLoader(100, "SYSTEM READY.");
          document.getElementById("admin-loader").classList.add("hidden");
          const app = document.getElementById("app-ui");
          app.classList.remove("hidden", "opacity-0");
        }
      }, generation);
      this.listen("bug_reports", (snap) => {
        this.bugData = snap.val() || {};
        const count = Object.keys(this.bugData).length;
        const counter = document.getElementById("bug-count");
        const badge = document.getElementById("menu-bug-badge");
        if (counter) counter.textContent = count;
        if (badge) {
          if (count > 0) badge.classList.remove("hidden");
          else badge.classList.add("hidden");
        }
        if (!document.getElementById("bug-overlay").classList.contains("hidden")) {
          this.renderBugs();
        }
      }, generation);
      this.listen("leaderboard", (snap) => {
        this.lbData = snap.val() || {};
        if (document.getElementById("lb-overlay") && !document.getElementById("lb-overlay").classList.contains("hidden")) {
          this.renderLeaderboard();
        }
      }, generation);
    },
    toggleSystemMenu: function() {
      const menu = document.getElementById("system-menu");
      if (menu) menu.classList.toggle("hidden");
    },
    setupMenuClose: function() {
      document.addEventListener("click", (e) => {
        const menu = document.getElementById("system-menu");
        const btn = document.querySelector('button[onclick="Admin.toggleSystemMenu()"]');
        if (menu && !menu.classList.contains("hidden") && !menu.contains(e.target) && (!btn || !btn.contains(e.target))) {
          menu.classList.add("hidden");
        }
      });
    },
    showToast: function(msg, type = "info") {
      const container = document.getElementById("toast-container");
      if (!container) return;
      const el = document.createElement("div");
      let colors = "border-green-500 text-green-400 bg-black";
      if (type === "warning") colors = "border-yellow-500 text-yellow-400 bg-black";
      if (type === "error") colors = "border-red-500 text-red-400 bg-black";
      el.className = `flex items-center justify-between p-3 border-l-4 ${colors} shadow-[0_0_15px_rgba(0,0,0,0.8)] min-w-[250px] animate-slide-in pointer-events-auto bg-opacity-90 transition-all duration-300 transform translate-x-0 mb-2`;
      el.innerHTML = `
            <div class="font-mono text-xs font-bold mr-4 uppercase tracking-widest flex items-center gap-2">
                <span>${type === "warning" ? "⚠️" : type === "error" ? "❌" : "ℹ️"}</span>
                ${this.escape(msg)}
            </div>
            <button class="text-xs opacity-50 hover:opacity-100 font-bold px-1">X</button>
        `;
      el.querySelector("button").onclick = () => el.remove();
      container.appendChild(el);
      setTimeout(() => {
        el.classList.add("opacity-0", "translate-x-10");
        setTimeout(() => el.remove(), 300);
      }, 4e3);
    },
    confirm: function(title, text, callback) {
      const overlay = document.getElementById("admin-confirm-overlay");
      const elTitle = document.getElementById("admin-confirm-title");
      const elText = document.getElementById("admin-confirm-text");
      const btnYes = document.getElementById("admin-confirm-yes");
      const btnNo = document.getElementById("admin-confirm-no");
      if (!overlay) {
        window.PipDialog.confirm({ titel: title, text: text.replace(/<[^>]*>/g, "") }).then((yes) => {
          if (yes) callback();
        });
        return;
      }
      elTitle.textContent = title;
      elText.innerHTML = text;
      btnYes.onclick = null;
      btnNo.onclick = null;
      btnYes.onclick = () => {
        overlay.classList.add("hidden");
        callback();
      };
      btnNo.onclick = () => {
        overlay.classList.add("hidden");
      };
      overlay.classList.remove("hidden");
    },
    showLeaderboard: function() {
      let overlay = document.getElementById("lb-overlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "lb-overlay";
        overlay.className = "fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 admin-font";
        overlay.innerHTML = `
                <div class="panel-box w-full max-w-4xl h-[80vh] flex flex-col shadow-[0_0_30px_#aa0] border-2 border-yellow-500">
                    <div class="p-4 border-b border-yellow-900 flex justify-between items-center bg-yellow-900/20 shrink-0">
                        <h2 class="text-xl font-bold text-yellow-400 tracking-widest">VAULT LEGENDS MANAGER</h2>
                        <button onclick="document.getElementById('lb-overlay').classList.add('hidden')" class="text-red-500 font-bold border border-red-500 px-3 py-1 hover:bg-red-900">CLOSE</button>
                    </div>
                    <div class="p-2 bg-black border-b border-gray-800 text-[10px] text-gray-400 font-mono shrink-0">
                        INFO: 'DEAD' Status means the name is free to take. 'ALIVE' locks the name. DELETE removes the entry entirely.
                    </div>
                    <div class="flex-1 overflow-hidden relative flex flex-col">
                        <div class="bg-black border-b border-yellow-900 text-yellow-600 text-xs font-bold grid grid-cols-12 p-2 shrink-0 z-10">
                            <div class="col-span-3">NAME</div>
                            <div class="col-span-1">LVL</div>
                            <div class="col-span-2">XP</div>
                            <div class="col-span-2">STATUS</div>
                            <div class="col-span-4 text-right">ACTIONS</div>
                        </div>
                        <div class="flex-1 custom-scroll p-2 bg-black/50">
                            <div id="lb-list" class="flex flex-col gap-1"></div>
                        </div>
                    </div>
                </div>
            `;
        document.body.appendChild(overlay);
      }
      overlay.classList.remove("hidden");
      this.renderLeaderboard();
      document.getElementById("system-menu")?.classList.add("hidden");
    },
    renderLeaderboard: function() {
      const list = document.getElementById("lb-list");
      if (!list) return;
      list.innerHTML = "";
      const entries = Object.entries(this.lbData).map(([key, val]) => ({ ...val, key }));
      entries.sort((a, b) => b.lvl - a.lvl || b.xp - a.xp);
      entries.forEach((entry) => {
        const isDead = entry.status === "dead";
        const div = document.createElement("div");
        div.className = "grid grid-cols-12 gap-2 items-center p-2 border-b border-gray-900 hover:bg-[#002200] transition-colors text-sm font-mono";
        const statusColor = isDead ? "text-red-500" : "text-green-500";
        const statusIcon = isDead ? "❌ DEAD" : "💚 ALIVE";
        div.innerHTML = `
                <div class="col-span-3 text-white font-bold truncate" title="${this.escape(entry.name)}">${this.escape(entry.name)}</div>
                <div class="col-span-1 text-gray-300">${this.escape(entry.lvl)}</div>
                <div class="col-span-2 text-gray-500 text-xs">${this.escape(entry.xp)}</div>
                <div class="col-span-2 ${statusColor} font-bold text-xs">${statusIcon}</div>
                <div class="col-span-4 text-right flex gap-1 justify-end">
                    ${!isDead ? `<button data-action="kill" class="bg-red-900/30 text-red-400 border border-red-900 px-2 py-1 text-[10px] hover:bg-red-500 hover:text-black">☠️ KILL</button>` : `<button data-action="revive" class="bg-green-900/30 text-green-400 border border-green-900 px-2 py-1 text-[10px] hover:bg-green-500 hover:text-black">❤️ REVIVE</button>`}
                    <button data-action="delete" class="bg-gray-800 text-gray-400 border border-gray-600 px-2 py-1 text-[10px] hover:bg-gray-200 hover:text-black">🗑️ DEL</button>
                </div>
            `;
        div.querySelectorAll("[data-action]").forEach((button) => {
          button.onclick = () => this.lbAction(entry.key, button.dataset.action);
        });
        list.appendChild(div);
      });
    },
    lbAction: function(key, action) {
      const ref2 = Network.db.ref("leaderboard/" + key);
      if (action === "kill") {
        this.confirm("MARK AS DEAD", `Mark <b>${this.escape(key)}</b> as DEAD?<br>This frees the name for new players.`, () => {
          ref2.update({ status: "dead", deathTime: Date.now() });
          this.showToast("LEGEND MARKED DEAD", "warning");
        });
      } else if (action === "revive") {
        ref2.update({ status: "alive" });
        this.showToast("LEGEND REVIVED");
      } else if (action === "delete") {
        this.confirm("DELETE LEGEND", `PERMANENTLY DELETE <b>${this.escape(key)}</b> from highscores?<br>This cannot be undone.`, () => {
          ref2.remove();
          this.showToast("LEGEND DELETED", "error");
        });
      }
    },
    // --- BUGS (UPDATED) ---
    showBugs: function() {
      document.getElementById("bug-overlay").classList.remove("hidden");
      document.getElementById("system-menu")?.classList.add("hidden");
      this.renderBugs();
    },
    renderBugs: function() {
      const list = document.getElementById("bug-list");
      list.innerHTML = "";
      const reports = [];
      for (let key in this.bugData) {
        reports.push({ ...this.bugData[key], id: key });
      }
      reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      if (reports.length === 0) {
        list.innerHTML = '<div class="text-center text-green-500 italic mt-10">NO BUGS REPORTED. SYSTEM CLEAN.</div>';
        return;
      }
      reports.forEach((bug) => {
        const date = new Date(bug.timestamp).toLocaleString();
        const div = document.createElement("div");
        div.className = "border border-red-500 bg-red-900/20 p-4 relative mb-4 shadow-[0_0_15px_rgba(255,0,0,0.2)]";
        const copyData = JSON.stringify(bug, null, 2);
        div.innerHTML = `
                <div class="flex justify-between items-start mb-2 border-b border-red-800 pb-2">
                    <div>
                        <span class="text-red-400 font-bold text-lg block">${this.escape(bug.error || "UNKNOWN ERROR")}</span>
                        <div class="text-xs text-gray-400">${date} | Player: <span class="text-white font-bold">${this.escape(bug.playerName)}</span></div>
                    </div>
                    <div class="flex gap-2">
                        <button data-action="copy" class="btn border-cyan-500 text-cyan-500 text-xs px-2 py-1 hover:bg-cyan-900">COPY JSON</button>
                        <button data-action="delete" class="btn btn-danger text-xs px-2 py-1">DELETE</button>
                    </div>
                </div>
                <div class="text-sm text-gray-300 font-mono mb-2 bg-black/50 p-2 border border-red-900/50">
                    <span class="text-red-600 font-bold">DESC:</span> ${this.escape(bug.description)}
                </div>
                <div class="text-[10px] text-gray-500 font-mono bg-black p-2 border border-gray-800">
                    LOC: ${this.escape(bug.gameState?.sector || "Unknown")} | VIEW: ${this.escape(bug.gameState?.view)} | CAPS: ${this.escape(bug.gameState?.caps || 0)} | AGENT: ${this.escape(bug.userAgent)}
                </div>
            `;
        const copyButton = div.querySelector('[data-action="copy"]');
        copyButton.setAttribute("data-bug", copyData);
        copyButton.onclick = () => this.copyBugReport(copyButton);
        div.querySelector('[data-action="delete"]').onclick = () => this.deleteBug(bug.id);
        list.appendChild(div);
      });
    },
    copyBugReport: function(btn) {
      const data = btn.getAttribute("data-bug");
      navigator.clipboard.writeText(data).then(() => {
        this.showToast("REPORT COPIED TO CLIPBOARD", "info");
      }).catch((err) => {
        this.showToast("COPY FAILED", "error");
        console.error(err);
      });
    },
    deleteBug: function(id) {
      this.confirm("DELETE BUG REPORT", "Diesen Bug Report wirklich löschen?", () => {
        Network.db.ref("bug_reports/" + id).remove();
        this.showToast("BUG DELETED");
      });
    },
    refresh: function() {
      location.reload();
    },
    toggleSidebar: function() {
      const sb = document.getElementById("sidebar");
      const overlay = document.getElementById("sidebar-overlay");
      if (sb.classList.contains("-translate-x-full")) {
        sb.classList.remove("-translate-x-full");
        overlay.classList.remove("hidden");
      } else {
        sb.classList.add("-translate-x-full");
        overlay.classList.add("hidden");
      }
    },
    renderUserList: function() {
      const list = document.getElementById("user-list");
      const filter = document.getElementById("search-player").value.toLowerCase();
      list.innerHTML = "";
      let count = 0;
      for (let uid in this.dbData) {
        const slots = this.dbData[uid];
        for (let slotIdx in slots) {
          const save = slots[slotIdx];
          if (!save || save._deleted) continue;
          const name5 = (save.playerName || "Unknown").toLowerCase();
          const path = `saves/${uid}/${slotIdx}`;
          if (filter && !name5.includes(filter) && !uid.includes(filter)) continue;
          const div = document.createElement("div");
          const isSelected = this.currentPath === path;
          const isDead = save.hp <= 0;
          div.className = `p-2 cursor-pointer border-b border-[#1a331a] flex justify-between items-center hover:bg-[#39ff14] hover:text-black transition-colors ${isSelected ? "bg-[#39ff14] text-black font-bold" : "text-[#39ff14]"}`;
          div.onclick = () => {
            this.selectUser(path);
            const sb = document.getElementById("sidebar");
            if (!sb.classList.contains("-translate-x-full")) {
              this.toggleSidebar();
            }
          };
          div.innerHTML = `
                    <div class="flex flex-col overflow-hidden">
                        <span class="truncate uppercase">${isDead ? "💀 " : ""}${this.escape(save.playerName || "NO_NAME")}</span>
                        <span class="text-[10px] opacity-60 font-mono">${this.escape(save._userEmail || uid.substr(0, 8))}</span>
                    </div>
                    <div class="text-right text-xs">
                        <div>LVL ${this.escape(save.lvl || 1)}</div>
                        <div>SEC ${save.sector ? `${this.escape(save.sector.x)},${this.escape(save.sector.y)}` : "?,?"}</div>
                    </div>
                `;
          list.appendChild(div);
          count++;
        }
      }
      document.getElementById("user-count").textContent = count;
    },
    selectUser: function(path, silent = false) {
      if (path.split("/")[1] === this.adminUid) {
        if (!silent) this.showToast("Eigener Spielstand: Bearbeitung nur im Spiel.", "warning");
        return;
      }
      try {
        this.currentPath = path;
        const parts = path.split("/");
        const uid = parts[1];
        const slot = parts[2];
        this.currentUserData = this.dbData[uid][slot];
        const d = this.currentUserData;
        if (!silent) this.tab("general");
        document.getElementById("no-selection").classList.add("hidden");
        document.getElementById("editor-content").classList.remove("hidden");
        document.getElementById("editor-error").classList.add("hidden");
        document.getElementById("edit-name").textContent = d.playerName || "Unknown";
        document.getElementById("edit-uid").textContent = uid;
        document.getElementById("edit-slot").textContent = slot;
        document.getElementById("edit-email").textContent = d._userEmail || "No Email";
        document.getElementById("quick-lvl").value = d.lvl || 1;
        document.getElementById("quick-xp").value = d.xp || 0;
        this.fillGeneral(d);
        this.fillStats(d);
        this.fillInv(d);
        this.fillWorld(d);
        this.fillCamp(d);
        this.fillRaw(d);
        if (!silent) this.renderUserList();
      } catch (e) {
        console.error(e);
        const errBox = document.getElementById("editor-error");
        errBox.textContent = "RENDER ERROR: " + e.message;
        errBox.classList.remove("hidden");
      }
    },
    fillGeneral: function(d) {
      document.getElementById("inp-hp").value = Math.round(d.hp || 0);
      document.getElementById("inp-maxhp").value = d.maxHp || 10;
      document.getElementById("inp-rads").value = d.rads || 0;
      document.getElementById("inp-caps").value = d.caps || 0;
    },
    fillStats: function(d) {
      const container = document.getElementById("special-container");
      container.innerHTML = "";
      const stats = d.stats || { STR: 1, PER: 1, END: 1, CHA: 1, INT: 1, AGI: 1, LUC: 1 };
      for (let key of ["STR", "PER", "END", "CHA", "INT", "AGI", "LUC"]) {
        const val = Number(stats[key]) || 1;
        const div = document.createElement("div");
        div.className = "panel-box p-2 flex justify-between items-center";
        div.innerHTML = `
                <span class="font-bold text-xl w-12">${key}</span>
                <input type="range" min="1" max="20" value="${val}" class="flex-grow mx-2 accent-[#39ff14]" 
                    oninput="document.getElementById('val-${key}').textContent=this.value"
                    onchange="Admin.saveStat('${key}', this.value)">
                <span id="val-${key}" class="font-bold text-xl w-6 text-right">${val}</span>
            `;
        container.appendChild(div);
      }
      document.getElementById("inp-statPoints").value = d.statPoints || 0;
      document.getElementById("inp-perkPoints").value = d.perkPoints || 0;
      const perkContainer = document.getElementById("perk-list-container");
      if (perkContainer) {
        perkContainer.innerHTML = "";
        const allPerks = window.GameData && window.GameData.perks ? window.GameData.perks : [];
        const userPerks = d.perks || {};
        if (allPerks.length === 0) {
          perkContainer.innerHTML = '<div class="col-span-2 text-gray-500">No Perk Definitions found via GameData.</div>';
        } else {
          allPerks.forEach((p) => {
            let lvl = Number(userPerks[p.id]) || 0;
            if (Array.isArray(userPerks)) lvl = userPerks.includes(p.id) ? 1 : 0;
            const maxLvl = p.max || 1;
            const div = document.createElement("div");
            div.className = "panel-box p-2 flex justify-between items-center";
            div.innerHTML = `
                        <span class="font-bold text-sm w-32 truncate text-[#39ff14]" title="${p.name}">${p.name}</span>
                        <input type="range" min="0" max="${maxLvl}" value="${lvl}" class="flex-grow mx-2 accent-[#39ff14]"
                            oninput="document.getElementById('perk-val-${p.id}').textContent=this.value"
                            onchange="Admin.savePerk('${p.id}', this.value)">
                        <span id="perk-val-${p.id}" class="font-bold text-xl w-6 text-right">${lvl}</span>
                    `;
            perkContainer.appendChild(div);
          });
        }
      }
    },
    saveStat: function(stat, val) {
      if (!this.currentPath) return;
      Network.db.ref(this.currentPath + "/stats/" + stat).set(Number(val));
      this.showToast(`UPDATED ${stat}. SYNC REQUIRED!`, "warning");
    },
    savePerk: function(perkId, val) {
      if (!this.currentPath) return;
      const valNum = Number(val);
      Network.db.ref(this.currentPath + "/perks/" + perkId).set(valNum);
      this.showToast(`PERK ${perkId} UPDATED. SYNC!`, "warning");
    },
    fillInv: function(d) {
      const invTab = document.getElementById("tab-inv");
      const str = d.stats && d.stats.STR ? d.stats.STR : 5;
      let sbLvl = 0;
      if (d.perks) {
        if (Array.isArray(d.perks)) {
          if (d.perks.includes("strong_back")) sbLvl = 1;
        } else {
          sbLvl = d.perks["strong_back"] || 0;
        }
      }
      let packBonus = 0;
      if (d.equip && d.equip.back) {
        if (d.equip.back.bonus && d.equip.back.bonus.slots) packBonus = d.equip.back.bonus.slots;
        else if (d.equip.back.props && d.equip.back.props.bonus && d.equip.back.props.bonus.slots) packBonus = d.equip.back.props.bonus.slots;
      }
      const maxSlots = 10 + str + sbLvl * 5 + packBonus;
      const usedSlots = d.inventory ? d.inventory.length : 0;
      const loadColor = usedSlots > maxSlots ? "text-red-500 animate-pulse" : "text-gray-400";
      invTab.innerHTML = `
            <div class="flex flex-col h-full gap-2">
                <div class="flex justify-between items-center px-2 py-1 bg-[#001100] border border-[#1a551a]">
                    <span class="text-[10px] text-green-600">INVENTORY LOAD (CALC)</span>
                    <span class="text-xs font-bold ${loadColor}">${usedSlots} / ${this.escape(maxSlots)}</span>
                </div>
                <div class="panel-box p-2 shrink-0">
                    <div class="flex justify-between items-center border-b border-[#1a551a] mb-1 pb-1">
                        <h3 class="text-yellow-400 font-bold text-xs">EQUIPPED (KLICK EDIT/MOD)</h3>
                        <button type="button" onclick="Admin.giveLegendaryWeapon()" class="btn text-[10px] px-2 py-0.5 border-yellow-500 text-yellow-300">✨ LEGENDÄRE WAFFE</button>
                    </div>
                    <div id="equip-list" class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px]"></div>
                </div>
                <div class="panel-box flex flex-col flex-1 min-h-0 overflow-hidden relative">
                    <div class="bg-[#002200] p-2 border-b border-[#1a551a] shrink-0 z-10">
                        <div class="flex gap-2 mb-1">
                            <input type="text" id="admin-item-search" 
                                class="w-full bg-black border border-green-500 text-green-300 text-xs p-1 uppercase font-mono"
                                placeholder="SEARCH..." 
                                value="${this.escape(this.invFilter.search)}"
                                onkeyup="Admin.updateItemFilter(this.value)">
                        </div>
                        <div class="flex flex-wrap gap-1 justify-center" id="filter-btns"></div>
                    </div>
                    <div class="flex-1 custom-scroll bg-black relative">
                        <table class="w-full text-left border-collapse">
                            <thead class="bg-[#001100] text-gray-500 text-[9px] sticky top-0 z-20 border-b border-[#1a551a]">
                                <tr>
                                    <th class="p-1 pl-2">ITEM NAME</th>
                                    <th class="p-1 w-24 hidden md:table-cell">ID</th>
                                    <th class="p-1 w-20 text-right pr-2">ADD</th>
                                </tr>
                            </thead>
                            <tbody id="admin-item-table-body" class="text-xs font-mono"></tbody>
                        </table>
                    </div>
                </div>
                <div class="panel-box p-2 h-1/3 shrink-0 flex flex-col">
                    <h3 class="text-gray-400 font-bold text-[10px] mb-1">PLAYER INVENTORY (EDIT / MOD / EQUIP)</h3>
                    <div class="flex-1 custom-scroll bg-black border border-[#1a551a]">
                        <table class="w-full text-left border-collapse">
                            <thead class="text-[9px] text-gray-400 bg-[#001100] sticky top-0">
                                <tr><th class="p-1">ITEM</th><th class="p-1 text-center">QTY</th><th class="p-1 text-right">ACT</th></tr>
                            </thead>
                            <tbody id="inv-table-body" class="text-[10px] font-mono"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
      const equipList = document.getElementById("equip-list");
      const itemsMap = window.GameData && window.GameData.items ? window.GameData.items : {};
      if (d.equip) {
        for (let slot in d.equip) {
          const item = d.equip[slot];
          if (item) {
            const modCount = item.mods ? Object.values(item.mods).filter(Boolean).length : 0;
            const dispName = item.props && item.props.name || item.name || itemsMap[item.id] && itemsMap[item.id].name || item.id;
            const div = document.createElement("div");
            div.className = "flex justify-between items-center bg-black/50 p-1 border border-[#1a551a] gap-1";
            div.innerHTML = `
                        <div class="truncate"><span class="text-gray-500 mr-1">${this.escape(slot.toUpperCase())}:</span><span class="text-green-300">${this.escape(dispName)}</span>${modCount ? ` <span class="text-cyan-400">[M${modCount}]</span>` : ""}</div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button data-action="edit" class="text-cyan-300 border border-cyan-800 px-1 hover:bg-cyan-900 text-[9px]">MOD/EDIT</button>
                            <button data-action="unequip" class="text-red-500 hover:text-white px-1 font-bold">×</button>
                        </div>
                    `;
            div.querySelector('[data-action="edit"]').onclick = () => this.openItemEditor("equip", slot);
            div.querySelector('[data-action="unequip"]').onclick = () => this.forceUnequip(slot);
            equipList.appendChild(div);
          }
        }
      }
      const tbody = document.getElementById("inv-table-body");
      const inv = d.inventory || [];
      const items = itemsMap;
      const equipTypes = /* @__PURE__ */ new Set(["weapon", "body", "head", "arms", "legs", "feet", "back"]);
      inv.forEach((item, idx) => {
        const tr = document.createElement("tr");
        tr.className = "border-b border-[#1a331a] hover:bg-[#002200]";
        const def = items[item.id];
        let name5 = item.id;
        if (def) name5 = def.name;
        if (item.name) name5 = item.name;
        if (item.props && item.props.name) name5 = item.props.name;
        const modCount = item.mods ? Object.values(item.mods).filter(Boolean).length : 0;
        const itemType = item.type || def && def.type || "";
        const canEquip = equipTypes.has(itemType) && item.id !== "fists";
        tr.innerHTML = `
                <td class="p-1 truncate max-w-[160px]" title="${this.escape(name5)}">${this.escape(name5)}${item.isLegendary ? ' <span class="text-yellow-400">★</span>' : ""}${modCount ? ` <span class="text-cyan-400">[M${modCount}]</span>` : ""}</td>
                <td class="p-1 text-center text-yellow-500">${this.escape(item.count)}</td>
                <td class="p-1 text-right whitespace-nowrap">
                    ${canEquip ? `<button data-action="equip" class="text-green-400 border border-green-800 px-1 hover:bg-green-900 mr-1">EQ</button>` : ""}
                    <button data-action="edit" class="text-cyan-300 border border-cyan-800 px-1 hover:bg-cyan-900 mr-1">EDIT</button>
                    <button data-action="del" class="text-red-500 hover:text-white font-bold px-1">DEL</button>
                </td>
            `;
        if (canEquip) tr.querySelector('[data-action="equip"]').onclick = () => this.adminEquipFromInv(idx);
        tr.querySelector('[data-action="edit"]').onclick = () => this.openItemEditor("inv", idx);
        tr.querySelector('[data-action="del"]').onclick = () => this.invDelete(idx);
        tbody.appendChild(tr);
      });
      const baseCats = ["ALL", "WEAPON", "APPAREL", "MODS", "AID", "JUNK", "NOTES"];
      const extraCats = [...new Set(this.itemsList.map((i) => this.getItemCategory(i.type)))].filter((c) => !baseCats.includes(c));
      const cats = [...baseCats, ...extraCats];
      const btnContainer = document.getElementById("filter-btns");
      cats.forEach((c) => {
        const btn = document.createElement("button");
        const active = this.invFilter.category === c;
        btn.className = `px-2 py-0.5 text-[9px] border ${active ? "bg-green-500 text-black border-green-500 font-bold" : "bg-black text-green-500 border-green-800 hover:border-green-500"}`;
        btn.textContent = c;
        btn.onclick = () => {
          this.invFilter.category = c;
          this.refreshItemBrowser();
        };
        btnContainer.appendChild(btn);
      });
      this.refreshItemBrowser();
    },
    updateItemFilter: function(val) {
      this.invFilter.search = val.toLowerCase();
      this.refreshItemBrowser();
    },
    getItemCategory: function(type) {
      if (!type) return "MISC";
      if (type === "weapon" || type === "ammo" || type === "combat" || type === "grenade") return "WEAPON";
      if (type === "weapon_mod" || type === "armor_mod") return "MODS";
      if (["body", "head", "legs", "feet", "arms", "back"].includes(type)) return "APPAREL";
      if (type === "consumable") return "AID";
      if (type === "blueprint") return "NOTES";
      if (["junk", "component", "rare", "tool"].includes(type)) return "JUNK";
      return "MISC";
    },
    refreshItemBrowser: function() {
      const tbody = document.getElementById("admin-item-table-body");
      if (!tbody) return;
      tbody.innerHTML = "";
      const allItems = [...this.itemsList];
      let count = 0;
      allItems.sort((a, b) => a.name.localeCompare(b.name));
      allItems.forEach((item) => {
        const cat = this.getItemCategory(item.type);
        if (this.invFilter.category !== "ALL" && cat !== this.invFilter.category) return;
        if (this.invFilter.search) {
          const searchStr = (item.name + " " + item.id).toLowerCase();
          if (!searchStr.includes(this.invFilter.search)) return;
        }
        const tr = document.createElement("tr");
        tr.className = "border-b border-[#1a331a] hover:bg-[#003300] transition-colors group";
        let icon = "📦";
        if (item.type === "weapon") icon = "🔫";
        if (item.type === "ammo") icon = "🧨";
        if (item.type === "combat" || item.type === "grenade") icon = "💣";
        if (item.type === "weapon_mod" || item.type === "armor_mod") icon = "🔧";
        if (item.type === "consumable") icon = "💉";
        if (item.type === "back") icon = "🎒";
        if (["body", "head", "arms", "legs", "feet"].includes(item.type)) icon = "🛡️";
        tr.innerHTML = `
                <td class="p-1 pl-2 flex items-center gap-2 overflow-hidden">
                    <span class="opacity-50 text-[10px]">${icon}</span>
                    <div class="flex flex-col min-w-0">
                        <span class="text-green-300 font-bold truncate group-hover:text-white">${item.name}</span>
                        <span class="text-[8px] text-gray-500 md:hidden">${item.id}</span>
                    </div>
                </td>
                <td class="p-1 hidden md:table-cell text-[9px] text-gray-500 font-mono">${item.id}</td>
                <td class="p-1 pr-2 text-right whitespace-nowrap">
                    <button onclick="Admin.invAddDirect('${item.id}', 1)" class="bg-[#1a331a] text-green-400 text-[9px] px-1.5 py-0.5 border border-green-900 hover:bg-green-500 hover:text-black transition">+1</button>
                    <button onclick="Admin.invAddDirect('${item.id}', 10)" class="bg-[#1a331a] text-green-400 text-[9px] px-1.5 py-0.5 border border-green-900 hover:bg-green-500 hover:text-black transition ml-1">+10</button>
                </td>
            `;
        tbody.appendChild(tr);
        count++;
      });
      if (count === 0) {
        tbody.innerHTML = `<tr><td colspan="3" class="text-center text-gray-500 text-xs py-4 italic">- NO ITEMS FOUND -</td></tr>`;
      }
    },
    invAddDirect: function(id, count) {
      if (!this.currentPath || !this.currentUserData) return;
      const inv = [...this.currentUserData.inventory || []];
      let found = false;
      for (let item of inv) {
        if (item.id === id && !item.props) {
          item.count += count;
          found = true;
          break;
        }
      }
      if (!found) {
        inv.push({ id, count, isNew: true });
      }
      Network.db.ref(this.currentPath + "/inventory").set(inv);
      this.showToast(`ADDED ${count}x ${id}. PLEASE SYNC.`, "warning");
    },
    fillCamp: function(d) {
      const container = document.getElementById("camp-data-content");
      let html = "";
      if (!d.camp) {
        html += `<div class="mb-4 text-gray-500 italic">No camp deployed.</div>`;
        const savedLvl = d.savedCampLevel || 1;
        const savedStore = Array.isArray(d.savedCampStorage) ? d.savedCampStorage : [];
        html += `
                <div class="panel-box p-3 border border-gray-700 mb-4">
                    <label class="block text-xs text-gray-500 mb-1">STORED CAMP LEVEL</label>
                    <div class="flex items-center gap-2">
                         <input type="number" value="${this.escape(savedLvl)}" class="text-xl font-bold w-16 text-center bg-black border border-gray-600 text-gray-300" onchange="Admin.saveVal('savedCampLevel', this.value)">
                         <span class="text-[10px] text-gray-600">Persisted Level (${savedStore.length} eingelagerte Items)</span>
                    </div>
                </div>
            `;
        html += `<button onclick="Admin.action('force-camp')" class="btn border-yellow-500 text-yellow-500 w-full text-sm">FORCE DEPLOY (Using Stored Lvl)</button>`;
      } else {
        const cLvl = d.camp.level || 1;
        const maxSlots = 10 + (cLvl - 1) * 5;
        const storage = Array.isArray(d.camp.storage) ? d.camp.storage : [];
        const itemsMap = window.GameData && window.GameData.items ? window.GameData.items : {};
        const storageList = storage.length ? storage.map((s) => `<div class="flex justify-between border-b border-green-900/40 py-0.5 text-xs"><span>${this.escape(itemsMap[s.id]?.name || s.id)}</span><span class="text-yellow-400">×${this.escape(s.count || 1)}</span></div>`).join("") : '<div class="text-gray-500 italic text-xs">Lagerschrank leer</div>';
        html += `
                <div class="grid grid-cols-2 gap-4">
                    <div><label class="block text-xs text-green-600 mb-1">LEVEL</label><input type="number" value="${this.escape(cLvl)}" class="text-2xl font-bold w-20 text-center" onchange="Admin.saveVal('camp/level', this.value)"></div>
                    <div><label class="block text-xs text-green-600 mb-1">LOCATION</label><div class="text-xs text-gray-400">Sektor: ${this.escape(d.camp.sector?.x ?? "?")},${this.escape(d.camp.sector?.y ?? "?")} · Tile: ${this.escape(d.camp.x ?? "?")},${this.escape(d.camp.y ?? "?")}</div></div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#1a551a]">
                    <div class="text-xs text-yellow-400 font-bold mb-1">LAGERSCHRANK (${storage.length} / ${maxSlots})</div>
                    <div class="max-h-36 overflow-y-auto custom-scroll bg-black/50 p-2 border border-[#1a331a]">${storageList}</div>
                </div>
                <button onclick="Admin.action('destroy-camp')" class="btn btn-danger w-full mt-4">DESTROY CAMP</button>`;
      }
      container.innerHTML = html;
    },
    getPlayerLocations: function(d) {
      const fallback = { vault: { x: 4, y: 4 }, city: { x: 7, y: 7 }, oasis: { x: 2, y: 3 }, citadel: { x: 8, y: 2 }, ghostTown: { x: 2, y: 8 } };
      if (typeof window !== "undefined" && window.WorldGen && typeof window.WorldGen.createIsolated === "function") {
        try {
          const wg = window.WorldGen.createIsolated();
          wg.setSeed(Number(d && d.worldSeed) || 12345);
          return wg.locations || fallback;
        } catch (e) {
        }
      }
      return fallback;
    },
    fillWorld: function(d) {
      const sx = d.sector ? d.sector.x : 0;
      const sy = d.sector ? d.sector.y : 0;
      document.getElementById("view-sector").textContent = `${sx},${sy}`;
      document.getElementById("tele-x").value = sx;
      document.getElementById("tele-y").value = sy;
      const locs = this.getPlayerLocations(d);
      const poiMeta = window.GameData && window.GameData.worldPois ? window.GameData.worldPois : {};
      const warpBox = document.getElementById("world-quick-warps");
      if (warpBox) {
        warpBox.innerHTML = "";
        Object.entries(locs).forEach(([key, pos]) => {
          if (!pos || pos.x === void 0 || pos.y === void 0) return;
          const label = poiMeta[key] && poiMeta[key].label ? poiMeta[key].label : key;
          const b = document.createElement("button");
          b.type = "button";
          b.className = "btn text-[10px] px-2 py-1 border-cyan-700 text-cyan-300";
          b.textContent = `${label} [${pos.x},${pos.y}]`;
          b.onclick = () => this.teleportTo(pos.x, pos.y);
          warpBox.appendChild(b);
        });
      }
      const repBox = document.getElementById("admin-city-rep");
      if (repBox) {
        const rep = d.cityRep || {};
        const baseCities = window.GameData && Array.isArray(window.GameData.cities) ? window.GameData.cities : [];
        const knownIds = new Set(baseCities.map((c) => c.id));
        const dbExtraCities = Object.keys(rep).filter((id) => !knownIds.has(id)).map((id) => ({ id, name: id }));
        const cities = [...baseCities, ...dbExtraCities];
        const ranks = window.GameData && Array.isArray(window.GameData.reputationRanks) ? window.GameData.reputationRanks : [{ min: 0, label: "FREMDER" }];
        repBox.innerHTML = "";
        cities.forEach((c) => {
          const pts = Number(rep[c.id]) || 0;
          const rankObj = ranks.find((r) => pts >= r.min) || ranks[ranks.length - 1];
          const rank = rankObj ? rankObj.label : "FREMDER";
          const row = document.createElement("div");
          row.className = "flex items-center justify-between gap-2 border-b border-[#1a331a] pb-1";
          row.innerHTML = `
                    <span class="text-green-300">${this.escape(c.name)} <span class="text-cyan-400">(${this.escape(rank)})</span></span>
                    <input type="number" min="0" max="200" value="${pts}" class="w-16 text-right">
                `;
          row.querySelector("input").onchange = (e) => this.saveVal(`cityRep/${c.id}`, e.target.value);
          repBox.appendChild(row);
        });
      }
      const compBox = document.getElementById("admin-companions-info");
      if (compBox) {
        const comp = d.companions || { unlocked: [], active: null, xp: {} };
        const unlocked = Array.isArray(comp.unlocked) ? comp.unlocked : [];
        const active2 = comp.active || null;
        const xpMap = comp.xp || {};
        const catalog = window.GameData && window.GameData.companions ? window.GameData.companions : {};
        const allCompIds = [.../* @__PURE__ */ new Set([...Object.keys(catalog), ...unlocked])];
        const killed = Number(d.kills) || 0;
        const visited = Array.isArray(d.visitedSectors) ? d.visitedSectors.length : 0;
        compBox.innerHTML = `
                <div class="text-[11px] text-gray-400 mb-2">Besiegte Gegner: <span class="text-green-300">${this.escape(killed)}</span> · Sektoren: <span class="text-green-300">${this.escape(visited)}</span> · Zone: <span class="text-purple-300">${this.escape(d.zone || "Unbekannt")}</span></div>
                <div id="admin-comp-rows" class="space-y-1.5"></div>
            `;
        const rowsEl = compBox.querySelector("#admin-comp-rows");
        allCompIds.forEach((cid) => {
          const cDef = catalog[cid] || { id: cid, name: cid, icon: "🐾" };
          const isUnlocked = unlocked.includes(cid);
          const isActive = active2 === cid;
          const assists = Number(xpMap[cid]) || 0;
          const row = document.createElement("div");
          row.className = "flex flex-wrap items-center justify-between gap-1 border-b border-[#1a331a] pb-1";
          row.innerHTML = `
                    <span class="font-bold ${isActive ? "text-yellow-300" : isUnlocked ? "text-green-300" : "text-gray-500"}">${this.escape(cDef.icon || "")} ${this.escape(cDef.name || cid)}</span>
                    <div class="flex items-center gap-1">
                        <input type="number" min="0" max="999" value="${assists}" title="Einsätze/Loyalität" class="w-12 text-right text-[10px]">
                        <button data-act="toggle-unlock" class="btn text-[10px] px-1.5 py-0.5 ${isUnlocked ? "border-green-500 text-green-300" : "border-gray-600 text-gray-400"}">${isUnlocked ? "FREI" : "GESP."}</button>
                        <button data-act="toggle-active" class="btn text-[10px] px-1.5 py-0.5 ${isActive ? "border-yellow-400 text-yellow-300 font-bold" : "border-cyan-700 text-cyan-300"}">${isActive ? "AKTIV" : "WÄHLEN"}</button>
                    </div>
                `;
          row.querySelector("input").onchange = (e) => this.saveVal(`companions/xp/${cid}`, Math.max(0, Number(e.target.value) || 0));
          row.querySelector('[data-act="toggle-unlock"]').onclick = () => this.toggleCompanionUnlock(cid);
          row.querySelector('[data-act="toggle-active"]').onclick = () => this.toggleCompanionActive(cid);
          rowsEl.appendChild(row);
        });
      }
      const qList = document.getElementById("quest-list");
      qList.innerHTML = "";
      const active = Array.isArray(d.activeQuests) ? d.activeQuests : Array.isArray(d.quests) ? d.quests : [];
      const completed = Array.isArray(d.completedQuests) ? d.completedQuests : [];
      const questDefs = window.GameData && Array.isArray(window.GameData.questDefs) ? window.GameData.questDefs : [];
      if (questDefs.length > 0) {
        const addBar = document.createElement("div");
        addBar.className = "flex gap-2 mb-2 pb-2 border-b border-[#1a551a]";
        const sel = document.createElement("select");
        sel.className = "flex-1 bg-black border border-green-700 text-green-300 text-xs p-1 font-mono";
        questDefs.forEach((qd) => {
          const opt = document.createElement("option");
          opt.value = qd.id;
          opt.textContent = `${qd.title} (${qd.id})`;
          sel.appendChild(opt);
        });
        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "btn text-xs px-2 py-1 border-green-500 text-green-300";
        addBtn.textContent = "+ QUEST STARTEN";
        addBtn.onclick = () => this.adminAddQuest(sel.value);
        addBar.appendChild(sel);
        addBar.appendChild(addBtn);
        qList.appendChild(addBar);
      }
      if (active.length === 0 && completed.length === 0) {
        const empty = document.createElement("div");
        empty.className = "text-gray-500 italic text-xs";
        empty.textContent = "No quest data found.";
        qList.appendChild(empty);
      }
      active.forEach((q, idx) => {
        const id = q.id || q;
        const def = questDefs.find((x) => x.id === id);
        const targetMax = q.amount ?? def?.amount ?? q.max ?? 1;
        const progressVal = Number(q.progress) || 0;
        const div = document.createElement("div");
        div.className = "flex justify-between items-center gap-2 border-b border-[#1a331a] p-2 text-sm bg-yellow-900/20";
        div.innerHTML = `
                <div class="min-w-0">
                    <span class="font-bold text-yellow-400">${this.escape(def ? def.title : id)}</span> <span class="text-[10px] text-gray-500">(${this.escape(id)})</span>
                    <div class="text-xs opacity-70">Progress: ${this.escape(progressVal)}/${this.escape(targetMax)}</div>
                </div>
                <div class="flex gap-1 shrink-0">
                    <button data-act="step" class="btn text-[10px] px-1.5 py-0.5 border-cyan-600 text-cyan-300">+1</button>
                    <button data-act="done" class="btn text-[10px] px-1.5 py-0.5 border-green-500 text-green-300">FERTIG</button>
                    <button data-act="del" class="btn btn-danger text-[10px] px-1.5 py-0.5">DEL</button>
                </div>
            `;
        div.querySelector('[data-act="step"]').onclick = () => this.adminQuestAction("step", idx);
        div.querySelector('[data-act="done"]').onclick = () => this.adminQuestAction("done", idx);
        div.querySelector('[data-act="del"]').onclick = () => this.adminQuestAction("del-active", idx);
        qList.appendChild(div);
      });
      completed.forEach((qid, idx) => {
        const def = questDefs.find((x) => x.id === qid);
        const div = document.createElement("div");
        div.className = "flex justify-between items-center gap-2 border-b border-[#1a331a] p-2 text-sm opacity-75";
        div.innerHTML = `
                <span class="text-gray-400">${this.escape(def ? def.title : qid)} <span class="text-[10px]">(${this.escape(qid)})</span></span>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-green-500 text-xs mr-1">DONE</span>
                    <button data-act="del" class="btn btn-danger text-[10px] px-1.5 py-0.5">DEL</button>
                </div>
            `;
        div.querySelector('[data-act="del"]').onclick = () => this.adminQuestAction("del-done", idx);
        qList.appendChild(div);
      });
    },
    fillRaw: function(d) {
      document.getElementById("raw-json").value = JSON.stringify(d, null, 2);
    },
    tab: function(id) {
      document.querySelectorAll('[id^="tab-btn-"]').forEach((b) => {
        b.classList.replace("active-tab", "inactive-tab");
      });
      const btn = document.getElementById("tab-btn-" + id);
      if (btn) btn.classList.replace("inactive-tab", "active-tab");
      ["general", "stats", "inv", "camp", "world", "raw"].forEach((t) => {
        const el = document.getElementById("tab-" + t);
        if (el) el.classList.add("hidden");
      });
      const target = document.getElementById("tab-" + id);
      if (target) target.classList.remove("hidden");
    },
    // Save Logic with Reminder
    saveVal: function(key, val) {
      if (!this.currentPath) return;
      if (!isNaN(val) && val !== "") val = Number(val);
      Network.db.ref(this.currentPath + "/" + key).set(val);
      this.showToast("VALUE SAVED. SYNC LATER.", "warning");
    },
    modVal: function(key, amount) {
      if (!this.currentUserData) return;
      let current = this.currentUserData[key] || 0;
      this.saveVal(key, current + amount);
    },
    action: function(type) {
      if (!this.currentPath) return;
      const updates = {};
      const p = this.currentPath;
      const performUpdate = () => {
        Network.db.ref(p).update(updates);
        this.showToast("ACTION PERFORMED. PLEASE SYNC.", "warning");
      };
      if (type === "heal") {
        updates["hp"] = this.currentUserData.maxHp || 100;
        updates["rads"] = 0;
        updates["isGameOver"] = false;
        performUpdate();
      } else if (type === "de-rad") {
        updates["rads"] = 0;
        performUpdate();
      } else if (type === "kill") {
        this.confirm("KILL PLAYER", "Dies setzt HP auf 0...", () => {
          updates["hp"] = 0;
          updates["isGameOver"] = true;
          performUpdate();
        });
      } else if (type === "revive") {
        updates["hp"] = 10;
        updates["isGameOver"] = false;
        performUpdate();
      } else if (type === "delete") {
        this.confirm("DELETE SAVE", "Permanent löschen?", () => {
          Network.db.ref(p).remove();
          this.currentPath = null;
          document.getElementById("editor-content").classList.add("hidden");
          document.getElementById("no-selection").classList.remove("hidden");
          this.showToast("SAVE DELETED.");
        });
      } else if (type === "reset-vault") {
        const locs = this.getPlayerLocations(this.currentUserData);
        const vLoc = locs.vault || { x: 4, y: 4 };
        this.confirm("RESET TO VAULT", `Zurück zu Vault 101 (${vLoc.x},${vLoc.y})?`, () => {
          updates["sector"] = { x: vLoc.x, y: vLoc.y };
          updates["player"] = { x: 25, y: 25 };
          updates["view"] = "map";
          performUpdate();
        });
      } else if (type === "destroy-camp") {
        this.confirm("DESTROY CAMP", "Camp löschen?", () => {
          Network.db.ref(p + "/camp").remove();
          this.showToast("CAMP DESTROYED. SYNC!", "warning");
        });
      } else if (type === "force-camp") {
        const sec = this.currentUserData.sector || { x: 4, y: 4 };
        const pos = this.currentUserData.player || { x: 25, y: 25 };
        const lvl = this.currentUserData.savedCampLevel || 1;
        updates["camp"] = { sector: sec, x: pos.x, y: pos.y, level: lvl };
        performUpdate();
      }
    },
    teleportTo: function(x, y) {
      if (!this.currentPath) return;
      const nx = Math.max(0, Math.min(9, Number(x) || 0));
      const ny = Math.max(0, Math.min(9, Number(y) || 0));
      Network.db.ref(this.currentPath + "/sector").set({ x: nx, y: ny });
      Network.db.ref(this.currentPath + "/player").set({ x: 25, y: 25 });
      const tx = document.getElementById("tele-x");
      const ty = document.getElementById("tele-y");
      if (tx) tx.value = nx;
      if (ty) ty.value = ny;
      this.showToast(`WARPED TO [${nx},${ny}]. SYNC!`, "warning");
    },
    teleport: function() {
      const x = Number(document.getElementById("tele-x").value);
      const y = Number(document.getElementById("tele-y").value);
      Network.db.ref(this.currentPath + "/sector").set({ x, y });
      Network.db.ref(this.currentPath + "/player").set({ x: 25, y: 25 });
      this.showToast("PLAYER TELEPORTED. SYNC!", "warning");
    },
    invUpdate: function(idx, val) {
      val = Number(val);
      if (val <= 0) {
        this.invDelete(idx);
      } else {
        Network.db.ref(`${this.currentPath}/inventory/${idx}/count`).set(val);
        this.showToast("INV UPDATED. SYNC!", "warning");
      }
    },
    invDelete: function(idx) {
      this.confirm("DELETE ITEM", "Item wirklich löschen?", () => {
        const inv = [...this.currentUserData.inventory || []];
        inv.splice(idx, 1);
        Network.db.ref(this.currentPath + "/inventory").set(inv);
        this.showToast("ITEM DELETED. SYNC!", "warning");
      });
    },
    forceUnequip: function(slot) {
      this.confirm("UNEQUIP", `${this.escape(slot)} ablegen?`, () => {
        const item = this.currentUserData.equip[slot];
        if (!item) return;
        const inv = [...this.currentUserData.inventory || []];
        const copy = JSON.parse(JSON.stringify(item));
        copy.count = 1;
        inv.push(copy);
        Network.db.ref(this.currentPath + "/inventory").set(inv);
        Network.db.ref(this.currentPath + "/equip/" + slot).remove();
        this.showToast("FORCED UNEQUIP. SYNC!", "warning");
      });
    },
    adminEquipFromInv: function(idx) {
      if (!this.currentPath || !this.currentUserData) return;
      const inv = JSON.parse(JSON.stringify(this.currentUserData.inventory || []));
      const item = inv[idx];
      if (!item) return;
      const itemsMap = window.GameData && window.GameData.items ? window.GameData.items : {};
      const def = itemsMap[item.id] || {};
      const slot = item.type || def.type;
      if (!["weapon", "body", "head", "arms", "legs", "feet", "back"].includes(slot)) return;
      const equip = JSON.parse(JSON.stringify(this.currentUserData.equip || {}));
      const prev = equip[slot];
      if ((item.count || 1) > 1) {
        item.count -= 1;
      } else {
        inv.splice(idx, 1);
      }
      if (prev && prev.id && prev.id !== "fists") {
        const prevCopy = JSON.parse(JSON.stringify(prev));
        prevCopy.count = 1;
        inv.push(prevCopy);
      }
      const eqItem = JSON.parse(JSON.stringify(item));
      eqItem.count = 1;
      eqItem.name = eqItem.name || def.name || eqItem.id;
      eqItem.type = eqItem.type || def.type;
      equip[slot] = eqItem;
      Network.db.ref(this.currentPath).update({ inventory: inv, equip });
      this.showToast(`EQUIPPED ${eqItem.name} -> ${slot.toUpperCase()}.`, "warning");
    },
    giveLegendaryWeapon: function() {
      if (!this.currentPath || !this.currentUserData) return;
      if (typeof Game !== "undefined" && window.GameData?.items) Game.items = window.GameData.items;
      const itemsMap = window.GameData && window.GameData.items ? window.GameData.items : {};
      const weapons = Object.entries(itemsMap).filter(([id, d]) => d && d.type === "weapon" && id !== "fists");
      if (weapons.length === 0) return;
      const [baseId, baseItem] = weapons[Math.floor(Math.random() * weapons.length)];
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
      legendaryItem.count = 1;
      const basisSchaden = baseItem.baseDmg || baseItem.dmg || 1;
      const basisWert = baseItem.cost || baseItem.value || 10;
      legendaryItem.value = basisWert * 5;
      if (prefix.dmgMod) legendaryItem.dmg = Math.floor(basisSchaden * prefix.dmgMod);
      else delete legendaryItem.dmg;
      legendaryItem.ammoType = baseItem.ammoType;
      legendaryItem.ammoCost = prefix.ammoMod ? (baseItem.ammoCost || 1) * prefix.ammoMod : baseItem.ammoCost || 1;
      if (prefix.hpDrain) legendaryItem.effectHeal = prefix.hpDrain;
      if (prefix.rads) legendaryItem.effectRad = prefix.rads;
      if (prefix.weightMod) legendaryItem.weight = (baseItem.weight || 1) * prefix.weightMod;
      const inv = [...this.currentUserData.inventory || [], legendaryItem];
      Network.db.ref(this.currentPath + "/inventory").set(inv);
      this.showToast(`LEGENDÄR HINZUGEFÜGT: ${legendaryItem.name}`, "warning");
    },
    openItemEditor: function(targetType, targetKey) {
      if (!this.currentPath || !this.currentUserData) return;
      if (typeof Game !== "undefined" && window.GameData?.items) Game.items = window.GameData.items;
      const itemsMap = window.GameData && window.GameData.items ? window.GameData.items : {};
      const rawItem = targetType === "equip" ? this.currentUserData.equip && this.currentUserData.equip[targetKey] : this.currentUserData.inventory && this.currentUserData.inventory[targetKey];
      if (!rawItem) return;
      const workingItem = JSON.parse(JSON.stringify(rawItem));
      const def = itemsMap[workingItem.id] || {};
      const isWeapon = (workingItem.type || def.type) === "weapon" && workingItem.id !== "fists";
      const isArmor = !!(window.ArmorMods && window.ArmorMods.getArmorCategory(workingItem));
      let overlay = document.getElementById("admin-item-editor-overlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "admin-item-editor-overlay";
        overlay.className = "fixed inset-0 bg-black/90 z-[2100] flex items-center justify-center p-4 admin-font";
        document.body.appendChild(overlay);
      }
      const modEngine = isWeapon ? window.WeaponMods : isArmor ? window.ArmorMods : null;
      const compatibleMods = modEngine ? Object.entries(itemsMap).map(([id, m]) => ({ id, ...m })).filter((m) => modEngine.isCompatible(workingItem, m)) : [];
      const slotsMap = /* @__PURE__ */ new Map();
      compatibleMods.forEach((m) => {
        const slot = m.modSlot || (isWeapon ? "barrel" : "lining");
        if (!slotsMap.has(slot)) slotsMap.set(slot, []);
        slotsMap.get(slot).push(m);
      });
      const currentMods = workingItem.mods && typeof workingItem.mods === "object" ? workingItem.mods : {};
      const modSectionHtml = modEngine ? `
            <div class="border border-cyan-800 bg-cyan-950/20 p-3 space-y-2">
                <div class="text-xs font-bold text-cyan-300 tracking-wider">MODIFIKATIONEN (${isWeapon ? `MAX ${modEngine.MAX_MODS} WAFFEN-MODS` : `MAX ${modEngine.MAX_MODS} RÜSTUNGS-MODS`})</div>
                <div id="edit-mod-slots" class="grid grid-cols-1 md:grid-cols-2 gap-2"></div>
                ${isWeapon ? `
                    <label class="flex items-center gap-2 text-xs text-yellow-300 pt-1 cursor-pointer">
                        <input type="checkbox" id="edit-caravan-tuned" ${workingItem.props?.caravanTuned ? "checked" : ""}>
                        Karawanen-Feinjustierung (+15% DMG, +10% Treffer)
                    </label>
                ` : ""}
            </div>
        ` : "";
      const curName = workingItem.props && workingItem.props.name || workingItem.name || def.name || workingItem.id;
      const curDmg = workingItem.dmg ?? def.baseDmg ?? def.dmg ?? "";
      const curDef = workingItem.def ?? def.def ?? "";
      const curWeight = workingItem.weight ?? def.weight ?? "";
      const curMaxDur = workingItem.maxDurability ?? workingItem.props?.maxDurability ?? def.maxDurability ?? "";
      const curDur = workingItem.durability ?? workingItem.props?.durability ?? curMaxDur;
      overlay.innerHTML = `
            <div class="panel-box w-full max-w-2xl max-h-[90vh] flex flex-col border-2 border-cyan-500 shadow-[0_0_25px_#0aa]">
                <div class="p-3 border-b border-cyan-900 flex justify-between items-center bg-cyan-950/30 shrink-0">
                    <div>
                        <h3 class="text-lg font-bold text-cyan-300">ITEM &amp; MOD EDITOR</h3>
                        <div class="text-[11px] text-gray-400 font-mono">${this.escape(targetType.toUpperCase())}:${this.escape(targetKey)} · ID: ${this.escape(workingItem.id)}</div>
                    </div>
                    <button id="edit-item-close" class="btn btn-danger text-xs px-3 py-1">SCHLIESSEN</button>
                </div>
                <div class="p-4 overflow-y-auto custom-scroll space-y-3 text-xs">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-green-500 mb-1">ANZEIGENAME</label>
                            <input id="edit-item-name" type="text" value="${this.escape(curName)}" class="w-full p-1.5">
                        </div>
                        ${targetType === "inv" ? `
                        <div>
                            <label class="block text-green-500 mb-1">MENGE (COUNT)</label>
                            <input id="edit-item-count" type="number" min="1" value="${this.escape(workingItem.count || 1)}" class="w-full p-1.5">
                        </div>` : `<div>
                            <label class="block text-green-500 mb-1">SLOT</label>
                            <div class="p-1.5 border border-green-900 text-yellow-300 font-bold">${this.escape(targetKey.toUpperCase())}</div>
                        </div>`}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <div>
                            <label class="block text-green-500 mb-1">SCHADEN (DMG)</label>
                            <input id="edit-item-dmg" type="number" placeholder="-" value="${this.escape(curDmg)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">RÜSTUNG (DEF)</label>
                            <input id="edit-item-def" type="number" placeholder="-" value="${this.escape(curDef)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">GEWICHT</label>
                            <input id="edit-item-weight" type="number" step="0.1" placeholder="-" value="${this.escape(curWeight)}" class="w-full p-1">
                        </div>
                        <div class="flex items-end pb-1">
                            <label class="flex items-center gap-2 text-yellow-300 cursor-pointer">
                                <input type="checkbox" id="edit-item-legendary" ${workingItem.isLegendary ? "checked" : ""}>
                                Legendär ★
                            </label>
                        </div>
                    </div>
                    <div class="grid grid-cols-3 gap-2 items-end">
                        <div>
                            <label class="block text-green-500 mb-1">HALTBARKEIT</label>
                            <input id="edit-item-dur" type="number" min="0" placeholder="-" value="${this.escape(curDur)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">MAX HALTBARKEIT</label>
                            <input id="edit-item-maxdur" type="number" min="1" placeholder="-" value="${this.escape(curMaxDur)}" class="w-full p-1">
                        </div>
                        <button type="button" id="edit-item-repair" class="btn border-green-500 text-green-300 py-1">🔧 100% REPARIEREN</button>
                    </div>
                    ${modSectionHtml}
                </div>
                <div class="p-3 border-t border-cyan-900 flex justify-end gap-2 bg-black shrink-0">
                    <button id="edit-item-save" class="btn border-green-500 text-green-300 px-4 py-1.5 font-bold">💾 ÄNDERUNGEN SPEICHERN</button>
                </div>
            </div>
        `;
      const modSlotsBox = overlay.querySelector("#edit-mod-slots");
      if (modSlotsBox && modEngine) {
        if (slotsMap.size === 0) {
          modSlotsBox.innerHTML = '<div class="text-gray-500 italic">Keine kompatiblen Mods im Katalog.</div>';
        } else {
          slotsMap.forEach((modsForSlot, slot) => {
            const wrap2 = document.createElement("div");
            const slotLabel = modEngine.SLOT_LABELS && modEngine.SLOT_LABELS[slot] || slot;
            const sel = document.createElement("select");
            sel.dataset.modSlot = slot;
            sel.className = "w-full bg-black border border-cyan-800 text-cyan-200 p-1 font-mono text-xs";
            const noneOpt = document.createElement("option");
            noneOpt.value = "";
            noneOpt.textContent = `— ${slotLabel}: Kein Mod —`;
            sel.appendChild(noneOpt);
            modsForSlot.forEach((m) => {
              const opt = document.createElement("option");
              opt.value = m.id;
              opt.textContent = `${m.name}`;
              if (currentMods[slot] === m.id) opt.selected = true;
              sel.appendChild(opt);
            });
            wrap2.innerHTML = `<label class="block text-[10px] text-cyan-400 mb-0.5">${this.escape(slotLabel.toUpperCase())}</label>`;
            wrap2.appendChild(sel);
            modSlotsBox.appendChild(wrap2);
          });
        }
      }
      overlay.classList.remove("hidden");
      overlay.querySelector("#edit-item-close").onclick = () => overlay.classList.add("hidden");
      overlay.querySelector("#edit-item-repair").onclick = () => {
        const maxVal = Number(overlay.querySelector("#edit-item-maxdur").value) || 100;
        overlay.querySelector("#edit-item-maxdur").value = maxVal;
        overlay.querySelector("#edit-item-dur").value = maxVal;
      };
      overlay.querySelector("#edit-item-save").onclick = () => {
        const newName = overlay.querySelector("#edit-item-name").value.trim();
        const dmgRaw = overlay.querySelector("#edit-item-dmg").value;
        const defRaw = overlay.querySelector("#edit-item-def").value;
        const weightRaw = overlay.querySelector("#edit-item-weight").value;
        const durRaw = overlay.querySelector("#edit-item-dur").value;
        const maxDurRaw = overlay.querySelector("#edit-item-maxdur").value;
        const isLeg = overlay.querySelector("#edit-item-legendary").checked;
        if (targetType === "inv") {
          workingItem.count = Math.max(1, Number(overlay.querySelector("#edit-item-count").value) || 1);
        }
        if (dmgRaw !== "") workingItem.dmg = Number(dmgRaw);
        else delete workingItem.dmg;
        if (defRaw !== "") workingItem.def = Number(defRaw);
        else delete workingItem.def;
        if (weightRaw !== "") workingItem.weight = Number(weightRaw);
        else delete workingItem.weight;
        if (maxDurRaw !== "") workingItem.maxDurability = Number(maxDurRaw);
        if (durRaw !== "") workingItem.durability = Number(durRaw);
        workingItem.isLegendary = isLeg;
        if (!workingItem.props) workingItem.props = {};
        if (newName) {
          workingItem.name = newName;
          workingItem._baseName = newName;
          workingItem._preModName = newName;
          workingItem.props.name = newName;
        }
        if (modEngine) {
          const nextMods = {};
          let selectedCount = 0;
          overlay.querySelectorAll("#edit-mod-slots select[data-mod-slot]").forEach((sel) => {
            if (sel.value && selectedCount < modEngine.MAX_MODS) {
              nextMods[sel.dataset.modSlot] = sel.value;
              selectedCount++;
            }
          });
          workingItem.mods = nextMods;
          if (isWeapon) {
            const tuned = !!overlay.querySelector("#edit-caravan-tuned")?.checked;
            if (tuned) workingItem.props.caravanTuned = true;
            else delete workingItem.props.caravanTuned;
          }
          modEngine.recalcProps(workingItem);
        }
        const dbPath = targetType === "equip" ? `${this.currentPath}/equip/${targetKey}` : `${this.currentPath}/inventory/${targetKey}`;
        Network.db.ref(dbPath).set(workingItem);
        overlay.classList.add("hidden");
        this.showToast(`ITEM AKTUALISIERT (${workingItem.props?.name || workingItem.name || workingItem.id})!`, "warning");
      };
    },
    toggleCompanionUnlock: function(cid) {
      if (!this.currentPath || !this.currentUserData) return;
      const comp = JSON.parse(JSON.stringify(this.currentUserData.companions || { unlocked: [], active: null, xp: {} }));
      if (!Array.isArray(comp.unlocked)) comp.unlocked = [];
      if (comp.unlocked.includes(cid)) {
        comp.unlocked = comp.unlocked.filter((x) => x !== cid);
        if (comp.active === cid) comp.active = null;
      } else {
        comp.unlocked.push(cid);
      }
      Network.db.ref(this.currentPath + "/companions").set(comp);
      this.showToast(`BEGLEITER ${cid.toUpperCase()} AKTUALISIERT.`, "warning");
    },
    toggleCompanionActive: function(cid) {
      if (!this.currentPath || !this.currentUserData) return;
      const comp = JSON.parse(JSON.stringify(this.currentUserData.companions || { unlocked: [], active: null, xp: {} }));
      if (!Array.isArray(comp.unlocked)) comp.unlocked = [];
      if (comp.active === cid) {
        comp.active = null;
      } else {
        if (!comp.unlocked.includes(cid)) comp.unlocked.push(cid);
        comp.active = cid;
      }
      Network.db.ref(this.currentPath + "/companions").set(comp);
      this.showToast(`AKTIVER BEGLEITER: ${comp.active || "KEINER"}.`, "warning");
    },
    adminAddQuest: function(questId) {
      if (!this.currentPath || !this.currentUserData || !questId) return;
      const questDefs = window.GameData && Array.isArray(window.GameData.questDefs) ? window.GameData.questDefs : [];
      const def = questDefs.find((x) => x.id === questId);
      const active = JSON.parse(JSON.stringify(this.currentUserData.activeQuests || this.currentUserData.quests || []));
      if (active.some((q) => (q.id || q) === questId)) {
        this.showToast(`QUEST ${questId} BEREITS AKTIV.`, "warning");
        return;
      }
      active.push({ id: questId, progress: 0, amount: def && def.amount || 1 });
      Network.db.ref(this.currentPath + "/activeQuests").set(active);
      this.showToast(`QUEST GESTARTET: ${def ? def.title : questId}.`, "warning");
    },
    adminQuestAction: function(action, idx) {
      if (!this.currentPath || !this.currentUserData) return;
      const questDefs = window.GameData && Array.isArray(window.GameData.questDefs) ? window.GameData.questDefs : [];
      const activeKey = Array.isArray(this.currentUserData.activeQuests) ? "activeQuests" : Array.isArray(this.currentUserData.quests) ? "quests" : "activeQuests";
      const active = JSON.parse(JSON.stringify(this.currentUserData[activeKey] || []));
      const completed = JSON.parse(JSON.stringify(this.currentUserData.completedQuests || []));
      if (action === "step" && active[idx]) {
        const q = active[idx];
        const def = questDefs.find((x) => x.id === (q.id || q));
        const max = q.amount ?? def?.amount ?? 1;
        q.progress = Math.min(max, (Number(q.progress) || 0) + 1);
        Network.db.ref(`${this.currentPath}/${activeKey}`).set(active);
      } else if (action === "done" && active[idx]) {
        const q = active.splice(idx, 1)[0];
        const qid = q.id || q;
        if (!completed.includes(qid)) completed.push(qid);
        Network.db.ref(this.currentPath).update({ [activeKey]: active, completedQuests: completed });
      } else if (action === "del-active") {
        active.splice(idx, 1);
        Network.db.ref(`${this.currentPath}/${activeKey}`).set(active);
      } else if (action === "del-done") {
        completed.splice(idx, 1);
        Network.db.ref(`${this.currentPath}/completedQuests`).set(completed);
      }
      this.showToast("QUEST LOG AKTUALISIERT.", "warning");
    },
    saveRaw: function() {
      try {
        const data = JSON.parse(document.getElementById("raw-json").value);
        this.confirm("RAW OVERWRITE", "WARNUNG: Datenbank wird direkt überschrieben. Dies ist destruktiv!", () => {
          Network.db.ref(this.currentPath).set(data);
          this.showToast("RAW DATA WRITTEN. SYNC NOW!", "error");
        });
      } catch (e) {
        window.PipDialog.info({ titel: "UNGÜLTIGES JSON", text: e.message });
      }
    }
  };
  Admin.startAuth();
  setTimeout(() => Admin.setupMenuClose(), 1e3);
})();
