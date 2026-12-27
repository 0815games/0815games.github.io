// [2026-02-21 09:40:00] game_combat.js - Auto-Repair, Bulletproof Combat & V.A.T.S. 2.0

window.VatsSystem = {
    ROBOT_IDS: new Set(['protectron', 'sentryBot']),
    PRECISION_KEYS: new Set(['head', 'sensor', 'weak', 'core', 'stinger']),
    BROAD_KEYS: new Set(['torso', 'shell', 'belly', 'wings', 'legs']),
    LIMB_KEYS: new Set(['arms', 'legs', 'claws', 'wings']),

    MOD_ABILITIES: {
        mod_scope: {
            badge: '🎯 V.A.T.S.-FOKUS',
            short: '+12% Präzision & +10% Krit auf Schwachstellen'
        },
        mod_heavy_barrel: {
            badge: '⚖️ STABILISIERT',
            short: '+10% Treffer & +15% DMG auf Torso/Glieder'
        },
        mod_receiver_hardened: {
            badge: '🔩 AP-DURCHSCHLAG',
            short: 'Durchschlägt 60% Körperteil-Panzerung'
        },
        mod_overcharge_coil: {
            badge: '⚡ EMP-ÜBERLADUNG',
            short: '+30% Roboter-DMG, 35% AP, +15% Sensor-Krit'
        },
        mod_serrated_blade: {
            badge: '🩸 BLUTUNG',
            short: 'Löst Blutung an ungeschützten Teilen aus'
        },
        mod_weighted_grip: {
            badge: '💥 KRÜPPEL-SCHLAG',
            short: '+50% Debuff-Wirkung & +10% Gliedmaßen-Krit'
        },
        mod_ext_mag: {
            badge: '🔁 DOPPELSCHUSS',
            short: '25% Chance auf Gratis-Nachschuss (+50% DMG)'
        },
        mod_bayonet: {
            badge: '🗡️ BAJONETT',
            short: '+10% DMG, +6% Gliedmaßen-Krit'
        },
        mod_hair_trigger: {
            badge: '⚡ SCHNELLABZUG',
            short: '+12% Treffer & +10% Krit'
        },
        mod_ultracite_receiver: {
            badge: '💎 ULTRAZIT-AP',
            short: '+25% DMG, +45% Rüstungsdurchschlag'
        },
        mod_beam_splitter: {
            badge: '✴️ STRAHLTEILER',
            short: '+20% DMG, +8% Breite-Treffer'
        },
        mod_kinetic_core: {
            badge: '🔨 KINETIK-KERN',
            short: '+22% DMG & +35% Krüppel-Wirkung'
        }
    },

    DEFAULT_PARTS: [
        { key: 'head', name: 'KOPF', hitMod: 0.65, dmgMod: 2.0, armor: 0, critBonus: 8, tag: 'SCHWACHSTELLE · +KRIT' },
        { key: 'torso', name: 'KÖRPER', hitMod: 1.0, dmgMod: 1.0, armor: 0, critBonus: 0, tag: 'STANDARD-ZIEL' },
        { key: 'arms', name: 'ARME', hitMod: 0.8, dmgMod: 0.9, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'VERKRÜPPELN (-FEIND-DMG)' },
        { key: 'legs', name: 'BEINE', hitMod: 1.15, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
    ],

    ANATOMIES: {
        radRoach: [
            { key: 'head', name: 'FÜHLER & KOPF', hitMod: 0.68, dmgMod: 1.9, armor: 0, critBonus: 5, tag: 'KLEINES ZIEL · +KRIT' },
            { key: 'shell', name: 'CHITIN-SCHILD', hitMod: 1.15, dmgMod: 0.85, armor: 0.2, critBonus: 0, tag: 'LEICHT GEPANZERT (20%)' },
            { key: 'belly', name: 'BAUCH', hitMod: 0.92, dmgMod: 1.3, armor: 0, critBonus: 5, tag: 'WEICH · +SCHADEN' },
            { key: 'legs', name: 'BEINPAARE', hitMod: 1.0, dmgMod: 0.9, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        moleRat: [
            { key: 'head', name: 'GROSSER SCHÄDEL', hitMod: 0.90, dmgMod: 2.0, armor: 0, critBonus: 5, tag: 'GROSSER KOPF · +TREFFER' },
            { key: 'torso', name: 'KÖRPER', hitMod: 1.10, dmgMod: 1.0, armor: 0, critBonus: 0, tag: 'STANDARD-ZIEL' },
            { key: 'arms', name: 'GRABKRALLEN', hitMod: 0.82, dmgMod: 0.9, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'KRALLEN (-FEIND-DMG)' },
            { key: 'legs', name: 'HINTERLÄUFE', hitMod: 0.95, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'STOPPEN (-TREFFER)' }
        ],
        wildDog: [
            { key: 'head', name: 'SCHÄDEL', hitMod: 0.74, dmgMod: 2.0, armor: 0, critBonus: 6, tag: 'SCHWACHSTELLE' },
            { key: 'torso', name: 'FLANKE', hitMod: 1.05, dmgMod: 1.0, armor: 0, critBonus: 0, tag: 'STANDARD-ZIEL' },
            { key: 'arms', name: 'KIEFER', hitMod: 0.68, dmgMod: 1.3, armor: 0, critBonus: 5, effect: 'cripple_arm', tag: 'BISS SCHWÄCHEN (-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.90, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        raider: [
            { key: 'head', name: 'KOPF', hitMod: 0.65, dmgMod: 2.0, armor: 0, critBonus: 8, tag: 'KOPFSCHUSS · +KRIT' },
            { key: 'torso', name: 'TORSO (WESTE)', hitMod: 1.05, dmgMod: 1.0, armor: 0.15, critBonus: 0, tag: 'LEICHT GEPANZERT (15%)' },
            { key: 'arms', name: 'WAFFENARM', hitMod: 0.76, dmgMod: 0.9, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'ENTWAFFNEN (-FEIND-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.92, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' },
            { key: 'weak', name: 'MUNITIONSGURT', hitMod: 0.48, dmgMod: 1.7, armor: 0, critBonus: 20, tag: 'EXPLOSIV · ++KRIT' }
        ],
        bloatfly: [
            { key: 'sensor', name: 'FACETTENAUGEN', hitMod: 0.66, dmgMod: 1.95, armor: 0, critBonus: 8, effect: 'sensor_blind', tag: 'BLENDEN (-TREFFER)' },
            { key: 'belly', name: 'BLÄH-BAUCH', hitMod: 1.15, dmgMod: 1.25, armor: 0, critBonus: 5, tag: 'WEICH · GROSSES ZIEL' },
            { key: 'wings', name: 'FLÜGEL', hitMod: 1.05, dmgMod: 1.15, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'ABSTURZ (-TREFFER)' },
            { key: 'stinger', name: 'SÄURE-STACHEL', hitMod: 0.72, dmgMod: 1.35, armor: 0, critBonus: 6, effect: 'cripple_arm', tag: 'STACHEL (-FEIND-DMG)' }
        ],
        ghoul: [
            { key: 'head', name: 'KOPF', hitMod: 0.74, dmgMod: 2.15, armor: 0, critBonus: 10, tag: 'SCHWACHSTELLE · ++DMG' },
            { key: 'torso', name: 'TORSO', hitMod: 1.02, dmgMod: 1.0, armor: 0, critBonus: 0, tag: 'STANDARD-ZIEL' },
            { key: 'arms', name: 'KLAUENARM', hitMod: 0.82, dmgMod: 0.95, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'VERKRÜPPELN (-FEIND-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.92, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'STOPPEN (-TREFFER)' }
        ],
        mirelurk: [
            { key: 'weak', name: 'GESICHTSSCHLITZE', hitMod: 0.50, dmgMod: 2.35, armor: 0, critBonus: 15, tag: 'SCHWACHSTELLE · ++DMG' },
            { key: 'shell', name: 'RÜCKENPANZER', hitMod: 1.20, dmgMod: 0.65, armor: 0.55, critBonus: 0, tag: 'SCHWER GEPANZERT (55%)' },
            { key: 'claws', name: 'SCHEREN', hitMod: 0.78, dmgMod: 0.95, armor: 0.15, critBonus: 0, effect: 'cripple_arm', tag: 'SCHERE BRECHEN (-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.90, dmgMod: 0.90, armor: 0.10, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        radScorpion: [
            { key: 'head', name: 'KOPF & AUGEN', hitMod: 0.62, dmgMod: 1.95, armor: 0.10, critBonus: 6, tag: 'KOPFZIEL' },
            { key: 'shell', name: 'CHITIN-PANZER', hitMod: 1.12, dmgMod: 0.65, armor: 0.45, critBonus: 0, tag: 'GEPANZERT (45%)' },
            { key: 'claws', name: 'SCHEREN', hitMod: 0.80, dmgMod: 0.90, armor: 0.15, critBonus: 0, effect: 'cripple_arm', tag: 'SCHEREN (-FEIND-DMG)' },
            { key: 'stinger', name: 'GIFTSTACHEL', hitMod: 0.56, dmgMod: 1.45, armor: 0, critBonus: 12, effect: 'cripple_arm', tag: 'GIFT STOPPEN (--DMG)' }
        ],
        yaoGuai: [
            { key: 'head', name: 'BÄRENSCHÄDEL', hitMod: 0.78, dmgMod: 1.90, armor: 0.05, critBonus: 6, tag: 'GROSSER SCHÄDEL' },
            { key: 'torso', name: 'SCHULTERPANZER', hitMod: 1.10, dmgMod: 0.85, armor: 0.25, critBonus: 0, tag: 'ZÄHES FELL (25%)' },
            { key: 'claws', name: 'PRANKEN', hitMod: 0.76, dmgMod: 0.95, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'PRANKEN (-FEIND-DMG)' },
            { key: 'legs', name: 'HINTERLÄUFE', hitMod: 0.88, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        superMutant: [
            { key: 'head', name: 'RIESEN-SCHÄDEL', hitMod: 0.85, dmgMod: 1.90, armor: 0.05, critBonus: 6, tag: 'GROSSER KOPF · +TREFFER' },
            { key: 'torso', name: 'BRUSTPANZER', hitMod: 1.08, dmgMod: 0.80, armor: 0.35, critBonus: 0, tag: 'GEPANZERT (35%)' },
            { key: 'belly', name: 'BAUCH', hitMod: 0.95, dmgMod: 1.25, armor: 0, critBonus: 4, tag: 'UNGESCHÜTZT · +DMG' },
            { key: 'arms', name: 'WAFFENARM', hitMod: 0.80, dmgMod: 0.95, armor: 0.10, critBonus: 0, effect: 'cripple_arm', tag: 'ENTWAFFNEN (-FEIND-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.92, dmgMod: 0.85, armor: 0.10, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        deathclaw: [
            { key: 'head', name: 'KOPF & HÖRNER', hitMod: 0.48, dmgMod: 2.00, armor: 0.15, critBonus: 8, tag: 'SCHWERES ZIEL' },
            { key: 'shell', name: 'RÜCKENSCHUPPEN', hitMod: 1.08, dmgMod: 0.60, armor: 0.45, critBonus: 0, tag: 'SCHWER GEPANZERT (45%)' },
            { key: 'belly', name: 'WEICHER BAUCH', hitMod: 0.66, dmgMod: 2.25, armor: 0, critBonus: 15, tag: 'SCHWACHSTELLE · ++DMG' },
            { key: 'claws', name: 'TODESKLAUEN', hitMod: 0.74, dmgMod: 0.90, armor: 0.10, critBonus: 0, effect: 'cripple_arm', tag: 'KLAUEN (-FEIND-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.84, dmgMod: 0.85, armor: 0.10, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        gecko: [
            { key: 'head', name: 'KOPF', hitMod: 0.78, dmgMod: 1.95, armor: 0, critBonus: 6, tag: 'KOPFZIEL' },
            { key: 'shell', name: 'SCHUPPENRÜCKEN', hitMod: 1.08, dmgMod: 0.80, armor: 0.25, critBonus: 0, tag: 'GEPANZERT (25%)' },
            { key: 'belly', name: 'FEUERDRÜSE', hitMod: 0.76, dmgMod: 1.50, armor: 0, critBonus: 10, tag: 'SCHWACHSTELLE · +DMG' },
            { key: 'legs', name: 'SCHWANZ & BEINE', hitMod: 0.92, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        protectron: [
            { key: 'sensor', name: 'KUPPEL-SENSOR', hitMod: 0.72, dmgMod: 1.85, armor: 0.10, critBonus: 10, effect: 'sensor_blind', tag: 'SENSOR BLENDEN (-TREFFER)' },
            { key: 'shell', name: 'PANZER-TORSO', hitMod: 1.12, dmgMod: 0.60, armor: 0.45, critBonus: 0, tag: 'STAHLPANZER (45%)' },
            { key: 'arms', name: 'LASER-ARM', hitMod: 0.78, dmgMod: 0.95, armor: 0.20, critBonus: 0, effect: 'cripple_arm', tag: 'WAFFENARM (-FEIND-DMG)' },
            { key: 'legs', name: 'HYDRAULIK-BEINE', hitMod: 0.85, dmgMod: 0.85, armor: 0.20, critBonus: 0, effect: 'cripple_legs', tag: 'ANTRIEB (-TREFFER)' }
        ],
        cazador: [
            { key: 'head', name: 'KOPF & FÜHLER', hitMod: 0.52, dmgMod: 2.05, armor: 0, critBonus: 10, tag: 'KLEINES ZIEL · +KRIT' },
            { key: 'wings', name: 'FLÜGEL', hitMod: 0.95, dmgMod: 1.20, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'FLUGUNFÄHIG (--TREFFER)' },
            { key: 'torso', name: 'THORAX', hitMod: 0.88, dmgMod: 1.00, armor: 0.10, critBonus: 0, tag: 'LEICHT GEPANZERT (10%)' },
            { key: 'stinger', name: 'GIFTSTACHEL', hitMod: 0.56, dmgMod: 1.55, armor: 0, critBonus: 12, effect: 'cripple_arm', tag: 'GIFTDRÜSE (-FEIND-DMG)' }
        ],
        nightstalker: [
            { key: 'head', name: 'KOPF & REISSZÄHNE', hitMod: 0.64, dmgMod: 2.05, armor: 0, critBonus: 10, tag: 'SCHWACHSTELLE' },
            { key: 'torso', name: 'SCHUPPENFELL', hitMod: 1.02, dmgMod: 0.90, armor: 0.15, critBonus: 0, tag: 'LEICHT GEPANZERT (15%)' },
            { key: 'stinger', name: 'SCHWANZ-STACHEL', hitMod: 0.62, dmgMod: 1.35, armor: 0, critBonus: 8, effect: 'cripple_arm', tag: 'GIFT SCHWÄCHEN (-DMG)' },
            { key: 'legs', name: 'LÄUFE', hitMod: 0.86, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'TARNUNG BRECHEN (-TREFFER)' }
        ],
        gulper: [
            { key: 'head', name: 'BREITMAUL-KOPF', hitMod: 0.84, dmgMod: 1.90, armor: 0, critBonus: 6, tag: 'GROSSER KOPF · +TREFFER' },
            { key: 'shell', name: 'SCHUPPENHAUT', hitMod: 1.10, dmgMod: 0.80, armor: 0.25, critBonus: 0, tag: 'GEPANZERT (25%)' },
            { key: 'belly', name: 'SÄURE-BAUCH', hitMod: 0.82, dmgMod: 1.45, armor: 0, critBonus: 10, tag: 'WEICH · +SCHADEN' },
            { key: 'legs', name: 'BEINE & SCHWANZ', hitMod: 0.90, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        centaur: [
            { key: 'head', name: 'MUTANTEN-KOPF', hitMod: 0.88, dmgMod: 1.95, armor: 0, critBonus: 6, tag: 'GROSSER KOPF · +TREFFER' },
            { key: 'torso', name: 'FLEISCHKÖRPER', hitMod: 1.15, dmgMod: 1.00, armor: 0.10, critBonus: 0, tag: 'GROSSES ZIEL' },
            { key: 'stinger', name: 'SPUCKMAUL', hitMod: 0.72, dmgMod: 1.50, armor: 0, critBonus: 8, effect: 'cripple_arm', tag: 'SÄURE STOPPEN (-DMG)' },
            { key: 'arms', name: 'TENTAKEL', hitMod: 0.84, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'PEITSCHEN (-TREFFER)' }
        ],
        gunner: [
            { key: 'head', name: 'KOPF (HELM)', hitMod: 0.58, dmgMod: 1.95, armor: 0.15, critBonus: 10, tag: 'PRÄZISIONSZIEL · +KRIT' },
            { key: 'torso', name: 'KAMPFWESTE', hitMod: 1.05, dmgMod: 0.85, armor: 0.30, critBonus: 0, tag: 'KAMPFRÜSTUNG (30%)' },
            { key: 'arms', name: 'WAFFENARM', hitMod: 0.75, dmgMod: 0.95, armor: 0.10, critBonus: 0, effect: 'cripple_arm', tag: 'ENTWAFFNEN (-FEIND-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.90, dmgMod: 0.85, armor: 0.10, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' },
            { key: 'weak', name: 'FUNKGERÄT / PACK', hitMod: 0.50, dmgMod: 1.70, armor: 0, critBonus: 18, tag: 'SCHWACHSTELLE · ++KRIT' }
        ],
        sentryBot: [
            { key: 'sensor', name: 'OPTIK-SENSOR', hitMod: 0.54, dmgMod: 1.95, armor: 0.10, critBonus: 12, effect: 'sensor_blind', tag: 'BLENDEN (-TREFFER)' },
            { key: 'shell', name: 'SCHWER-CHASSIS', hitMod: 1.12, dmgMod: 0.50, armor: 0.55, critBonus: 0, tag: 'EXTREM GEPANZERT (55%)' },
            { key: 'arms', name: 'WAFFENLAFETTE', hitMod: 0.70, dmgMod: 0.95, armor: 0.25, critBonus: 0, effect: 'cripple_arm', tag: 'GESCHÜTZ (-FEIND-DMG)' },
            { key: 'core', name: 'FUSIONSKERN', hitMod: 0.42, dmgMod: 2.50, armor: 0, critBonus: 25, effect: 'core_overload', tag: 'SCHWACHSTELLE · 2.5x' },
            { key: 'legs', name: 'ANTRIEBSRÄDER', hitMod: 0.84, dmgMod: 0.85, armor: 0.20, critBonus: 0, effect: 'cripple_legs', tag: 'MOBILITÄT (-TREFFER)' }
        ],
        rustMutant: [
            { key: 'head', name: 'KOPF', hitMod: 0.70, dmgMod: 1.80, armor: 0.08, critBonus: 12, tag: 'SCHWACHSTELLE · 1.8x' },
            { key: 'shell', name: 'ROSTPANZER', hitMod: 1.10, dmgMod: 0.65, armor: 0.40, critBonus: 0, tag: 'KORRODIERTE PLATTE (40%)' },
            { key: 'arms', name: 'ROHRZANGE', hitMod: 0.82, dmgMod: 0.95, armor: 0.15, critBonus: 0, effect: 'cripple_arm', tag: 'ENTWAFFNEN (-FEIND-DMG)' },
            { key: 'weak', name: 'LECKER TANK', hitMod: 0.52, dmgMod: 2.05, armor: 0, critBonus: 20, tag: 'SCHWACHSTELLE · ++KRIT' },
            { key: 'legs', name: 'BEINE', hitMod: 0.90, dmgMod: 0.85, armor: 0.12, critBonus: 0, effect: 'cripple_legs', tag: 'VERKRÜPPELN (-TREFFER)' }
        ],
        sporeCarrier: [
            { key: 'head', name: 'SPOREN-SCHÄDEL', hitMod: 0.72, dmgMod: 1.95, armor: 0, critBonus: 10, tag: 'WEICH · +KRIT' },
            { key: 'torso', name: 'MYZEL-TORSO', hitMod: 1.05, dmgMod: 1.0, armor: 0.08, critBonus: 0, tag: 'STANDARD-ZIEL' },
            { key: 'weak', name: 'SPORENSACK', hitMod: 0.56, dmgMod: 2.15, armor: 0, critBonus: 18, tag: 'EXPLOSIV · ++KRIT' },
            { key: 'legs', name: 'WURZELBEINE', hitMod: 0.90, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'STOPPEN (-TREFFER)' }
        ],
        sporeBrute: [
            { key: 'head', name: 'PILZ-KRONE', hitMod: 0.68, dmgMod: 2.0, armor: 0.10, critBonus: 10, tag: 'SCHWACHSTELLE' },
            { key: 'shell', name: 'RINDENPANZER', hitMod: 1.10, dmgMod: 0.70, armor: 0.35, critBonus: 0, tag: 'GEPANZERT (35%)' },
            { key: 'weak', name: 'LEUCHT-SPORENKERN', hitMod: 0.48, dmgMod: 2.35, armor: 0, critBonus: 22, tag: 'FEUER-SCHWÄCHE · 2.35x' },
            { key: 'arms', name: 'RANKENARME', hitMod: 0.80, dmgMod: 0.95, armor: 0.10, critBonus: 0, effect: 'cripple_arm', tag: 'SCHWÄCHEN (-DMG)' }
        ],
        chronoDrone: [
            { key: 'sensor', name: 'PHASEN-OPTIK', hitMod: 0.58, dmgMod: 1.95, armor: 0.05, critBonus: 12, effect: 'sensor_blind', tag: 'BLENDEN (-TREFFER)' },
            { key: 'shell', name: 'TITAN-RING', hitMod: 1.08, dmgMod: 0.65, armor: 0.35, critBonus: 0, tag: 'GEPANZERT (35%)' },
            { key: 'core', name: 'ZEITKERN', hitMod: 0.46, dmgMod: 2.40, armor: 0, critBonus: 22, effect: 'core_overload', tag: 'SCHWACHSTELLE · 2.4x' },
            { key: 'arms', name: 'PULS-EMITTER', hitMod: 0.78, dmgMod: 0.95, armor: 0.15, critBonus: 0, effect: 'cripple_arm', tag: 'WAFFE (-DMG)' }
        ],
        phaseGhoul: [
            { key: 'head', name: 'SCHÄDEL', hitMod: 0.70, dmgMod: 2.05, armor: 0, critBonus: 10, tag: 'SCHWACHSTELLE' },
            { key: 'torso', name: 'PHASEN-KÖRPER', hitMod: 1.0, dmgMod: 1.0, armor: 0.10, critBonus: 0, tag: 'STANDARD-ZIEL' },
            { key: 'arms', name: 'KLAUEN', hitMod: 0.82, dmgMod: 0.95, armor: 0, critBonus: 0, effect: 'cripple_arm', tag: 'VERKRÜPPELN (-DMG)' },
            { key: 'legs', name: 'BEINE', hitMod: 0.92, dmgMod: 0.85, armor: 0, critBonus: 0, effect: 'cripple_legs', tag: 'STOPPEN (-TREFFER)' }
        ],
        vaultGuard: [
            { key: 'head', name: 'SICHERHEITS-HELM', hitMod: 0.60, dmgMod: 1.95, armor: 0.18, critBonus: 12, tag: 'KOPFZIEL · +KRIT' },
            { key: 'torso', name: 'OFFIZIERS-WESTE', hitMod: 1.05, dmgMod: 0.85, armor: 0.28, critBonus: 0, tag: 'PANZERWESTE (28%)' },
            { key: 'arms', name: 'WAFFENARM', hitMod: 0.76, dmgMod: 0.95, armor: 0.10, critBonus: 0, effect: 'cripple_arm', tag: 'ENTWAFFNEN (-DMG)' },
            { key: 'weak', name: 'FUNKMODUL', hitMod: 0.52, dmgMod: 1.85, armor: 0, critBonus: 18, tag: 'SCHWACHSTELLE · ++KRIT' }
        ],
        primeAutomaton: [
            { key: 'sensor', name: 'PRIME-VISOR', hitMod: 0.55, dmgMod: 1.95, armor: 0.12, critBonus: 14, effect: 'sensor_blind', tag: 'BLENDEN (-TREFFER)' },
            { key: 'shell', name: 'GOLD-PANZERUNG', hitMod: 1.12, dmgMod: 0.55, armor: 0.50, critBonus: 0, tag: 'SCHWER GEPANZERT (50%)' },
            { key: 'core', name: 'SUB-RAIL-KERN', hitMod: 0.42, dmgMod: 2.55, armor: 0, critBonus: 26, effect: 'core_overload', tag: 'SCHWACHSTELLE · 2.55x' },
            { key: 'arms', name: 'RAIL-LAFETTE', hitMod: 0.72, dmgMod: 0.95, armor: 0.22, critBonus: 0, effect: 'cripple_arm', tag: 'GESCHÜTZ (-DMG)' }
        ]
    },

    resolveEnemyId: function(enemy) {
        if (!enemy) return null;
        if (enemy.id && this.ANATOMIES[enemy.id]) return enemy.id;
        const name = String(enemy.name || '').toLowerCase();
        if (!name) return null;
        for (const [needle, id] of [
            ['sporen-mutter', 'sporeBrute'], ['pilz-koloss', 'sporeBrute'], ['sporen-träger', 'sporeCarrier'],
            ['chronos', 'chronoDrone'], ['phasen-drohne', 'chronoDrone'], ['riss-ghul', 'phaseGhoul'],
            ['warden', 'vaultGuard'], ['sicherheitswache', 'vaultGuard'],
            ['overseer prime', 'primeAutomaton'], ['prime-vollstrecker', 'primeAutomaton'],
            ['todeskralle', 'deathclaw'], ['deathclaw', 'deathclaw'], ['matriarchin', 'deathclaw'],
            ['wachbot', 'sentryBot'], ['sentry', 'sentryBot'], ['koloss', 'sentryBot'],
            ['rost-mutant', 'rustMutant'], ['rustmutant', 'rustMutant'],
            ['protectron', 'protectron'],
            ['söldner', 'gunner'], ['gunner', 'gunner'],
            ['zentaur', 'centaur'], ['centaur', 'centaur'],
            ['schlinger', 'gulper'], ['gulper', 'gulper'],
            ['nachtpirscher', 'nightstalker'], ['nightstalker', 'nightstalker'],
            ['cazador', 'cazador'],
            ['gecko', 'gecko'],
            ['supermutant', 'superMutant'], ['behemoth', 'superMutant'],
            ['yao guai', 'yaoGuai'],
            ['skorpion', 'radScorpion'],
            ['mirelurk', 'mirelurk'],
            ['ghul', 'ghoul'],
            ['blähfliege', 'bloatfly'],
            ['raider', 'raider'],
            ['hund', 'wildDog'],
            ['maulwurfsratte', 'moleRat'],
            ['kakerlake', 'radRoach']
        ]) {
            if (name.includes(needle)) return id;
        }
        return null;
    },

    getBodyParts: function(enemy) {
        const id = this.resolveEnemyId(enemy);
        const template = (id && this.ANATOMIES[id]) ? this.ANATOMIES[id] : this.DEFAULT_PARTS;
        return template.map(p => ({ ...p }));
    },

    getWeaponClass: function(weapon) {
        const wId = String((weapon && weapon.id) || 'fists').toLowerCase();
        const dbItem = (typeof Game !== 'undefined' && Game.items && Game.items[wId]) || {};
        const isRanged = Boolean(
            dbItem.usesAmmo || dbItem.ammoType ||
            ['pistol', 'rifle', 'gun', 'shotgun', 'smg', 'minigun', 'blaster', 'sniper', 'cannon', 'revolver', 'laser', 'plasma']
                .some(k => wId.includes(k))
        );
        if (wId === 'fists') return { id: wId, archetype: 'fists', label: 'FÄUSTE', isRanged: false, baseArmorPierce: 0 };
        if (['hunting_rifle', 'laser_rifle', 'unique_rusty_carbine', 'lever_rifle', 'gauss_rifle', 'unique_overlord_gauss', 'weapon_chrono_repeater', 'weapon_prime_railgun', 'sniper_rifle', 'pipe_sniper', 'pipe_rifle'].includes(wId)) {
            const pierceMap = { weapon_prime_railgun: 0.55, unique_overlord_gauss: 0.55, gauss_rifle: 0.50, weapon_chrono_repeater: 0.25, sniper_rifle: 0.25, laser_rifle: 0.15, pipe_sniper: 0.10, pipe_rifle: 0.08 };
            return { id: wId, archetype: 'sniper', label: (wId === 'gauss_rifle' || wId === 'unique_overlord_gauss' || wId === 'weapon_prime_railgun') ? 'GAUSS/AP' : 'PRÄZISION', isRanged: true, baseArmorPierce: pierceMap[wId] ?? 0.10 };
        }
        if (wId === 'unique_reaktor_plasma' || wId === 'weapon_mycelia_flamer') {
            return { id: wId, archetype: 'laser', label: wId === 'weapon_mycelia_flamer' ? 'THERMO' : 'ENERGIE', isRanged: true, baseArmorPierce: 0.20 };
        }
        if (wId === 'shotgun' || wId === 'combat_shotgun' || wId === 'riot_shotgun' || wId === 'laser_scatter') {
            return { id: wId, archetype: 'shotgun', label: 'STREUUNG', isRanged: true, baseArmorPierce: wId === 'laser_scatter' ? 0.15 : 0.08 };
        }
        if (wId === 'plasma_pistol' || wId === 'plasma_rifle' || wId === 'plasma_caster' || wId === 'alien_blaster') {
            return { id: wId, archetype: 'plasma', label: 'PLASMA/AP', isRanged: true, baseArmorPierce: 0.45 };
        }
        if (wId === 'laser_pistol' || wId === 'cryo_pistol') {
            return { id: wId, archetype: 'laser', label: wId === 'cryo_pistol' ? 'KRYO-OPTIK' : 'OPTIK-LASER', isRanged: true, baseArmorPierce: 0.12 };
        }
        if (['assault_rifle', 'minigun', 'carbine_10mm', 'lmg_308', 'gatling_laser', 'smg', 'weapon_warden_silenced'].includes(wId)) {
            const autoPierce = (wId === 'minigun' || wId === 'lmg_308' || wId === 'gatling_laser' || wId === 'weapon_warden_silenced') ? 0.22 : (wId === 'smg' ? 0.08 : 0.10);
            return { id: wId, archetype: 'auto', label: 'SCHNELLFEUER', isRanged: true, baseArmorPierce: autoPierce };
        }
        if (['pipe_pistol', 'pistol_10mm', 'revolver', 'pipe_revolver', 'revolver_44'].includes(wId)) {
            return { id: wId, archetype: 'pistol', label: 'FLINK-FEUER', isRanged: true, baseArmorPierce: wId === 'revolver_44' ? 0.12 : 0.05 };
        }
        if (['super_sledge', 'power_fist', 'combat_axe', 'chainsaw', 'sledgehammer', 'unique_citadel_fist'].includes(wId)) {
            const heavyPierce = wId === 'unique_citadel_fist' ? 0.65 : (wId === 'sledgehammer' ? 0.50 : 0.60);
            return { id: wId, archetype: 'heavy_melee', label: 'WUCHT-AP', isRanged: false, baseArmorPierce: heavyPierce };
        }
        if (['baseball_bat', 'bat_alum', 'bat_spiked', 'tire_iron', 'knuckles', 'rolling_pin', 'pipe_wrench', 'police_baton'].includes(wId)) {
            const bluntPierce = ['knuckles', 'rolling_pin', 'pipe_wrench', 'police_baton'].includes(wId) ? 0.20 : 0.35;
            return { id: wId, archetype: 'blunt', label: 'KRÜPPEL-SCHLAG', isRanged: false, baseArmorPierce: bluntPierce };
        }
        if (['knife', 'switchblade', 'machete', 'shishkebab', 'plasma_blade', 'ripper', 'deathclaw_gauntlet'].includes(wId)) {
            const bladePierce = wId === 'deathclaw_gauntlet' ? 0.45 : (wId === 'plasma_blade' ? 0.35 : (wId === 'ripper' ? 0.20 : 0.12));
            return { id: wId, archetype: 'blade', label: 'KLINGEN-KRIT', isRanged: false, baseArmorPierce: bladePierce };
        }
        return { id: wId, archetype: isRanged ? 'ranged' : 'melee', label: isRanged ? 'FERNKAMPF' : 'NAHKAMPF', isRanged, baseArmorPierce: 0 };
    },

    getActiveModIds: function(weapon) {
        if (!weapon || !weapon.mods || typeof weapon.mods !== 'object') return [];
        return Object.values(weapon.mods).filter(Boolean);
    },

    getWeaponBadges: function(weapon) {
        const cls = this.getWeaponClass(weapon);
        const badges = [];
        if (cls.label) badges.push({ id: cls.archetype, badge: `⚔️ ${cls.label}` });
        for (const mId of this.getActiveModIds(weapon)) {
            const info = this.MOD_ABILITIES[mId];
            if (info) badges.push({ id: mId, badge: info.badge, desc: info.short });
        }
        return badges;
    },

    getRangeModifiers: function(weapon, distance) {
        const dist = Math.max(1, Math.round(Number(distance) || 1));
        const cls = this.getWeaponClass(weapon);
        if (!cls.isRanged) {
            return { hitBonus: 0, dmgMult: 1.0, status: dist <= 1 ? 'optimal' : 'far', tag: dist <= 1 ? '⚔️ NAHKAMPF' : '🏃 VORRÜCKEN' };
        }
        if (cls.archetype === 'shotgun') {
            if (dist <= 1) return { hitBonus: 14, dmgMult: 1.25, status: 'optimal', tag: '🎯 STREU-OPTIMAL (+25% DMG)' };
            if (dist === 2) return { hitBonus: 8, dmgMult: 1.12, status: 'optimal', tag: '🎯 NAH-STREUUNG (+12% DMG)' };
            if (dist === 3) return { hitBonus: 0, dmgMult: 1.0, status: 'neutral', tag: '📏 STREUUNG (MITTEL)' };
            return {
                hitBonus: -Math.min(24, (dist - 3) * 8),
                dmgMult: Math.max(0.65, Number((1 - (dist - 3) * 0.12).toFixed(2))),
                status: 'far',
                tag: '⚠️ ZU WEIT FÜR SCHROT'
            };
        }
        if (cls.archetype === 'sniper') {
            if (dist <= 1) return { hitBonus: -8, dmgMult: 1.0, status: 'close', tag: '⚠️ ZU NAH FÜR OPTIK (-8% TREFFER)' };
            if (dist === 2) return { hitBonus: 4, dmgMult: 1.0, status: 'neutral', tag: '🎯 PRÄZISION' };
            return {
                hitBonus: Math.min(16, 4 + (dist - 2) * 4),
                dmgMult: Math.min(1.20, Number((1 + (dist - 2) * 0.06).toFixed(2))),
                status: 'optimal',
                tag: '🎯 FERN-OPTIMAL (+DMG/+TREFFER)'
            };
        }
        if (cls.archetype === 'pistol' || cls.archetype === 'auto') {
            if (dist <= 1) return { hitBonus: 0, dmgMult: 1.0, status: 'neutral', tag: null };
            if (dist <= 3) return { hitBonus: cls.archetype === 'pistol' ? 4 : 0, dmgMult: 1.0, status: 'optimal', tag: '🎯 IDEAL-DISTANZ' };
            if (dist <= 5) return { hitBonus: 0, dmgMult: 1.0, status: 'neutral', tag: null };
            return {
                hitBonus: -Math.min(14, (dist - 5) * 4),
                dmgMult: 0.92,
                status: 'far',
                tag: '⚠️ HOHE DISTANZ'
            };
        }
        if (dist <= 1) return { hitBonus: 0, dmgMult: 1.0, status: 'neutral', tag: null };
        if (dist <= 5) return { hitBonus: 4, dmgMult: 1.04, status: 'optimal', tag: '⚡ ENERGIE-OPTIMAL' };
        return {
            hitBonus: -Math.min(12, (dist - 6) * 4),
            dmgMult: 0.95,
            status: 'far',
            tag: '⚠️ STREUVERLUST'
        };
    },

    getGrenadePreview: function(itemDef, distance, enemy) {
        if (!itemDef || itemDef.type !== 'grenade') return null;
        const dist = Math.max(1, Math.round(Number(distance) || 1));
        const perBonus = Math.floor((typeof Game !== 'undefined' && typeof Game.getStat === 'function' ? Game.getStat('PER') : 5) * 1.5);
        const demoLvl = (typeof Game !== 'undefined' && typeof Game.getPerkLevel === 'function') ? Game.getPerkLevel('demolition_expert') : 0;
        let dmg = (itemDef.dmg || 25) + perBonus;
        if (demoLvl > 0) dmg = Math.floor(dmg * (1 + demoLvl * 0.25));
        if (dist > 6) dmg = Math.max(1, Math.floor(dmg * 0.85));
        const eId = enemy ? this.resolveEnemyId(enemy) : null;
        const isRobot = Boolean(enemy && (eId === 'protectron' || eId === 'sentryBot' || enemy.bossDungeonType === 'military'));
        if (itemDef.grenadeKind === 'emp') {
            if (isRobot) dmg = Math.floor(dmg * 2.5);
            const wxEmp = (typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
                ? window.WorldWeather.getTacticalEffects(Game.state) : null;
            if (wxEmp && Number(wxEmp.lightningEmpMult) > 1) dmg = Math.floor(dmg * Number(wxEmp.lightningEmpMult));
        }
        return {
            dmg: Math.max(1, Math.floor(dmg)),
            splashDmg: Math.max(4, Math.floor(dmg * 0.4)),
            splashRadius: 2,
            ignoresCover: true,
            longThrow: dist > 6
        };
    },

    getPartModifiers: function(weapon, part, enemy) {
        const cls = this.getWeaponClass(weapon);
        const mods = new Set(this.getActiveModIds(weapon));
        const key = (part && part.key) || 'torso';
        const armor = Math.max(0, Number((part && part.armor) || 0));
        const isPrecision = this.PRECISION_KEYS.has(key);
        const isBroad = this.BROAD_KEYS.has(key);
        const isLimb = this.LIMB_KEYS.has(key);
        const enemyId = this.resolveEnemyId(enemy);
        const isRobot = Boolean(enemyId && this.ROBOT_IDS.has(enemyId));

        const wpnDef = (typeof Game !== 'undefined' && Game.items && weapon && weapon.id) ? Game.items[weapon.id] : null;
        const wProps = (weapon && weapon.props) || {};
        let hitBonus = ((wpnDef && wpnDef.uniqueHitBonus) ? Number(wpnDef.uniqueHitBonus) : 0) + (Number(wProps.legendaryHitBonus) || 0);
        let dmgMultExtra = 1.0;
        let critBonus = Number((part && part.critBonus) || 0)
            + ((wpnDef && wpnDef.uniqueCritBonus) ? Number(wpnDef.uniqueCritBonus) : 0)
            + (Number(wProps.legendaryCritBonus) || 0);
        let armorPierce = (cls.baseArmorPierce || 0)
            + ((wpnDef && wpnDef.uniqueArmorPierce) ? Number(wpnDef.uniqueArmorPierce) : 0)
            + (Number(wProps.legendaryArmorPierce) || 0);
        let vsRobotMult = 1.0;
        let bleedOnHit = false;
        let followUpChance = 0;
        let crippleScale = 1.0;

        // 1. Waffen-Archetyp-Abstimmung
        if (cls.archetype === 'sniper' && isPrecision) {
            hitBonus += 12;
            critBonus += 10;
        } else if (cls.archetype === 'shotgun') {
            if (isBroad) hitBonus += 14;
            if (isPrecision && !mods.has('mod_scope')) hitBonus -= 8;
        } else if (cls.archetype === 'pistol' && isLimb) {
            hitBonus += 8;
        } else if (cls.archetype === 'laser' && (key === 'sensor' || key === 'head' || key === 'arms')) {
            hitBonus += 8;
        } else if (cls.archetype === 'auto' && (key === 'torso' || key === 'shell' || key === 'wings')) {
            hitBonus += 10;
        } else if (cls.archetype === 'blade' && armor <= 0.10) {
            critBonus += 10;
        } else if (cls.archetype === 'heavy_melee') {
            crippleScale += 0.25;
        } else if (cls.archetype === 'blunt') {
            crippleScale += 0.15;
        }

        // 2. Modding-Spezialfähigkeiten im V.A.T.S.
        if (mods.has('mod_scope') && isPrecision) {
            hitBonus += 12;
            critBonus += 10;
        }
        if (mods.has('mod_heavy_barrel') && (key === 'torso' || key === 'shell' || isLimb)) {
            hitBonus += 10;
            dmgMultExtra += 0.15;
        }
        if (mods.has('mod_receiver_hardened')) {
            armorPierce += 0.60;
        }
        if (mods.has('mod_overcharge_coil')) {
            armorPierce += 0.35;
            if (isRobot) vsRobotMult = 1.30;
            if (key === 'sensor' || key === 'core') critBonus += 15;
        }
        if (mods.has('mod_suppressor')) {
            if (isPrecision) critBonus += 15;
            const isNight = (typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.isNight === 'function')
                ? window.WorldWeather.isNight(Game.state) : false;
            if (isNight) critBonus += 20;
        }
        if (mods.has('mod_cryo_coil')) {
            armorPierce += 0.20;
            critBonus += 10;
        }
        if (mods.has('mod_serrated_blade') && armor <= 0.15) {
            bleedOnHit = true;
        }
        if (mods.has('mod_weighted_grip')) {
            crippleScale += 0.50;
            if (isLimb) critBonus += 10;
        }
        if (mods.has('mod_ext_mag')) {
            followUpChance = 0.25;
        }
        if (mods.has('mod_bayonet') && isLimb) {
            critBonus += 6;
        }
        if (mods.has('mod_hair_trigger')) {
            hitBonus += 4;
        }
        if (mods.has('mod_ultracite_receiver')) {
            armorPierce += 0.45;
        }
        if (mods.has('mod_beam_splitter') && isBroad) {
            hitBonus += 8;
        }
        if (mods.has('mod_kinetic_core')) {
            crippleScale += 0.35;
        }
        if (mods.has('mod_veteran_core')) {
            armorPierce += 0.45;
        }

        // 3. Begleiter-Meister-Perks
        if (typeof Game !== 'undefined' && Game.state && window.CompanionSystem && typeof window.CompanionSystem.getMasteryBonus === 'function') {
            const isEnergyWpn = cls.archetype === 'laser' || cls.archetype === 'plasma'
                || (window.WeaponMods && typeof window.WeaponMods.getWeaponCategory === 'function' && window.WeaponMods.getWeaponCategory(weapon && weapon.id) === 'energy');
            if (isEnergyWpn) {
                dmgMultExtra += window.CompanionSystem.getMasteryBonus('energy_dmg_mult', Game.state);
            }
            if (key === 'head') {
                dmgMultExtra += window.CompanionSystem.getMasteryBonus('headshot_dmg_mult', Game.state);
            }
        }

        armorPierce = Math.min(0.85, armorPierce);
        const effectiveArmor = Math.max(0, Number((armor * (1 - armorPierce)).toFixed(2)));
        const effectiveDmgMult = Number(((part ? part.dmgMod : 1) * (1 - effectiveArmor) * dmgMultExtra * vsRobotMult).toFixed(2));

        return {
            hitBonus,
            dmgMultExtra,
            critBonus,
            armorPierce,
            effectiveArmor,
            effectiveDmgMult,
            vsRobotMult,
            bleedOnHit,
            followUpChance,
            crippleScale
        };
    }
};

window.BestiaryMastery = {
    TIERS: [
        { min: 5, dmgPct: 5, critPct: 0, label: 'JÄGER I' },
        { min: 15, dmgPct: 10, critPct: 5, label: 'JÄGER II' },
        { min: 30, dmgPct: 15, critPct: 10, label: 'MEISTERJÄGER' }
    ],
    resolveId: function(enemyOrId) {
        if (!enemyOrId) return null;
        if (typeof enemyOrId === 'string') return enemyOrId;
        if (enemyOrId.bossBaseId) return enemyOrId.bossBaseId;
        if (enemyOrId.id) return enemyOrId.id;
        const name = String(enemyOrId.name || '').replace(/^Legendäre\s+/i, '').replace(/^Legendärer\s+/i, '').trim();
        if (typeof Game !== 'undefined' && Game.monsters) {
            for (const k of Object.keys(Game.monsters)) {
                if (Game.monsters[k] && Game.monsters[k].name === name) return k;
            }
        }
        if (typeof window !== 'undefined' && window.DungeonBosses && window.DungeonBosses.configs) {
            for (const cfg of Object.values(window.DungeonBosses.configs)) {
                if (cfg && cfg.name === name) return cfg.baseId;
            }
        }
        return null;
    },
    getKills: function(enemyOrId, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const id = this.resolveId(enemyOrId);
        if (!s || !id || !s.bestiary || typeof s.bestiary !== 'object') return 0;
        const n = Number(s.bestiary[id] || 0);
        return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
    },
    getBonus: function(enemyOrId, state) {
        const id = this.resolveId(enemyOrId);
        const kills = this.getKills(id, state);
        let activeTier = null;
        let nextThreshold = this.TIERS[0].min;
        for (const t of this.TIERS) {
            if (kills >= t.min) activeTier = t;
            else { nextThreshold = t.min; break; }
        }
        if (activeTier && kills >= this.TIERS[this.TIERS.length - 1].min) nextThreshold = null;
        const dmgPct = activeTier ? activeTier.dmgPct : 0;
        const critPct = activeTier ? activeTier.critPct : 0;
        return {
            id,
            kills,
            tier: activeTier ? activeTier.label : null,
            dmgPct,
            critPct,
            dmgMult: 1 + (dmgPct / 100),
            critBonus: critPct,
            nextThreshold
        };
    },
    recordKill: function(enemy, state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const id = this.resolveId(enemy);
        if (!s || !id) return { id: null, kills: 0, unlockedTier: null };
        if (!s.bestiary || typeof s.bestiary !== 'object') s.bestiary = {};
        const prev = Number(s.bestiary[id] || 0);
        const next = (Number.isFinite(prev) && prev > 0 ? Math.floor(prev) : 0) + 1;
        s.bestiary[id] = next;
        const unlockedTier = this.TIERS.find(t => t.min === next) || null;
        return { id, kills: next, unlockedTier };
    }
};

window.BossTelegraph = {
    PROFILES: {
        overcharge: {
            id: 'overcharge',
            icon: '⚡',
            title: 'ÜBERLADENER PLASMA-STRAHL',
            aoeLabel: 'PLASMA-SCHOCKWELLE (AoE)',
            mult: 1.8,
            ignoreDodge: false,
            counterParts: ['weak', 'head', 'core', 'sensor'],
            counterItems: ['emp_grenade', 'flash_grenade', 'stealth_boy'],
            counterHint: 'Konter: Leuchtende Schwachstelle / Kopf / Kern treffen, Ausweichen oder EMP/Blitz/Stealth'
        },
        frenzy: {
            id: 'frenzy',
            icon: '🔥',
            title: 'SPRUNG-RASEREI',
            aoeLabel: 'BODENBEBEN-SPRUNG (AoE)',
            mult: 1.75,
            ignoreDodge: true,
            counterParts: ['weak', 'legs'],
            counterItems: ['flash_grenade', 'emp_grenade', 'stealth_boy'],
            counterHint: 'Konter: Leuchtende Schwachstelle / Beine treffen, Ausweichen oder Blitz/EMP/Stealth'
        },
        smash: {
            id: 'smash',
            icon: '💥',
            title: 'WUCHT-SCHMETTERER',
            aoeLabel: 'SCHMETTER-DRUCKWELLE (AoE)',
            mult: 1.7,
            ignoreDodge: false,
            counterParts: ['weak', 'arms', 'weapon'],
            counterItems: ['flash_grenade', 'emp_grenade', 'stealth_boy'],
            counterHint: 'Konter: Leuchtende Schwachstelle / Arme / Waffe treffen, Ausweichen oder Blitz/EMP'
        }
    },
    syncPhase: function(enemy) {
        if (!enemy || !enemy.isBoss) return { phase: 1, changed: false };
        const maxHp = Math.max(1, Number(enemy.maxHp || enemy.hp || 1));
        const hpRatio = Math.max(0, Number(enemy.hp || 0) / maxHp);
        const nextPhase = hpRatio <= 0.33 ? 3 : (hpRatio <= 0.66 ? 2 : 1);
        const prevPhase = Number(enemy._bossPhase || 1);
        if (nextPhase > prevPhase) {
            enemy._bossPhase = nextPhase;
            return { phase: nextPhase, changed: true };
        }
        enemy._bossPhase = Math.max(1, prevPhase);
        return { phase: enemy._bossPhase, changed: false };
    },
    pickForEnemy: function(enemy) {
        if (!enemy || !enemy.isBoss) return null;
        const eId = (window.VatsSystem && typeof window.VatsSystem.resolveEnemyId === 'function')
            ? window.VatsSystem.resolveEnemyId(enemy)
            : (enemy.bossBaseId || enemy.id || '');
        const dType = enemy.bossDungeonType || '';
        const name = String(enemy.name || '').toLowerCase();
        let base = this.PROFILES.smash;
        if (dType === 'military' || eId === 'sentryBot' || eId === 'protectron' || name.includes('wachbot') || name.includes('koloss') || name.includes('robot')) {
            base = this.PROFILES.overcharge;
        } else if (dType === 'cave' || eId === 'deathclaw' || name.includes('todeskralle') || name.includes('matriarchin') || name.includes('königin') || name.includes('bestie')) {
            base = this.PROFILES.frenzy;
        }
        const phase = this.syncPhase(enemy).phase;
        const isAoe = phase >= 2;
        return {
            ...base,
            phase,
            isAoe,
            weakPart: 'weak',
            mult: Number((base.mult + (phase - 1) * 0.15).toFixed(2))
        };
    },
    syncChargeWeakPart: function(enemy, bodyParts) {
        if (!Array.isArray(bodyParts)) return;
        const hasTele = Boolean(enemy && enemy._bossTelegraph);
        const tempIdx = bodyParts.findIndex(p => p && p._isChargeWeak);
        if (hasTele) {
            const hasWeak = bodyParts.some(p => p && p.key === 'weak');
            if (!hasWeak) {
                bodyParts.push({
                    key: 'weak',
                    name: '⚡ SCHWACHSTELLE',
                    hitMod: 6,
                    dmgMod: 2.0,
                    armor: 0,
                    effect: 'core_overload',
                    _isChargeWeak: true
                });
            }
        } else if (tempIdx >= 0) {
            bodyParts.splice(tempIdx, 1);
        }
    },
    isPartCounter: function(telegraph, partKey) {
        if (!telegraph || !partKey) return false;
        if (partKey === 'weak') return true;
        return Boolean(Array.isArray(telegraph.counterParts) && telegraph.counterParts.includes(partKey));
    },
    isItemCounter: function(telegraph, itemId) {
        return Boolean(telegraph && itemId && Array.isArray(telegraph.counterItems) && telegraph.counterItems.includes(itemId));
    }
};

window.Combat = {
    enemy: null,
    turn: 'player', 
    ended: false,
    distance: 1,
    logData: [],

    setSpecialAmmo: function(kind) {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (typeof Game === 'undefined' || !Game.state || !window.SpecialAmmo) return null;
        const next = window.SpecialAmmo.setActive(Game.state, kind);
        if (typeof this.render === 'function') this.render();
        return next;
    }, 

    RANGED_ENEMY_IDS: new Set(['raider', 'gunner', 'superMutant', 'protectron', 'sentryBot', 'bloatfly']),
    FAST_MELEE_IDS: new Set(['wildDog', 'deathclaw', 'cazador', 'nightstalker', 'gecko']),

    getWeaponRange: function(wpnArg) {
        const wpn = wpnArg || this.getSafeWeapon();
        if (!wpn) return 1;
        const wCls = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn) : null;
        const dbItem = (typeof Game !== 'undefined' && Game.items && wpn.id) ? Game.items[wpn.id] : null;
        const ammoType = wpn.ammoType || (dbItem && dbItem.ammoType) || null;
        const isRanged = wCls ? Boolean(wCls.isRanged) : Boolean(ammoType && wpn.id !== 'fists' && wpn.id !== 'rifle_butt');
        if (!isRanged || wpn.id === 'fists' || wpn.id === 'rifle_butt') return 1;
        const explicit = Number((dbItem && dbItem.range) || wpn.range);
        if (Number.isFinite(explicit) && explicit >= 2) return Math.min(12, Math.floor(explicit));
        const id = String(wpn.id || '').toLowerCase();
        if (id.includes('sniper') || id.includes('gauss') || id.includes('fatman') || id.includes('missile') || id.includes('gatling') || id.includes('minigun')) {
            return 9;
        }
        if (id.includes('rifle') || id.includes('carbine') || id.includes('plasma_caster') || id.includes('unique_reaktor')) {
            return 7;
        }
        return 5;
    },

    isEnemyRanged: function(enemy) {
        if (!enemy) return false;
        if (enemy.isRanged === true) return true;
        const eId = (window.VatsSystem && typeof window.VatsSystem.resolveEnemyId === 'function')
            ? window.VatsSystem.resolveEnemyId(enemy)
            : (enemy.id || '');
        if (this.RANGED_ENEMY_IDS.has(eId)) return true;
        if (enemy.isBoss && ['military', 'raider', 'tower'].includes(enemy.bossDungeonType)) return true;
        return false;
    },

    canEngageAtRange: function(state, enemyOrPos, tx, ty) {
        const st = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!st || !st.player || st.inCityHub) return { ok: false, reason: 'no_state' };
        const px = Number(st.player.x);
        const py = Number(st.player.y);
        const gx = Number.isInteger(tx) ? tx : Number(enemyOrPos && enemyOrPos.x);
        const gy = Number.isInteger(ty) ? ty : Number(enemyOrPos && enemyOrPos.y);
        if (!Number.isInteger(gx) || !Number.isInteger(gy)) return { ok: false, reason: 'no_target' };
        const dist = Math.max(1, Math.round(Math.hypot(gx - px, gy - py)));
        const wpn = this.getSafeWeapon();
        const range = this.getWeaponRange(wpn);
        if (range <= 1) return { ok: false, reason: 'melee', dist, range };
        if (dist > range) return { ok: false, reason: 'out_of_range', dist, range };
        const stats = this.getWeaponStats(wpn);
        const wId = String((wpn && wpn.id) || '').toLowerCase();
        let ammoLeft = Infinity;
        if (stats && stats.ammoType && wId !== 'alien_blaster') {
            const inv = Array.isArray(st.inventory) ? st.inventory : [];
            ammoLeft = inv.filter(i => i && i.id === stats.ammoType).reduce((s, i) => s + (Number(i.count) || 0), 0);
            if (ammoLeft < (stats.ammoCost || 1)) {
                return { ok: false, reason: 'no_ammo', dist, range, ammoLeft };
            }
        }
        const hasLos = (typeof Game !== 'undefined' && typeof Game.checkLineOfSight === 'function')
            ? Game.checkLineOfSight(px, py, gx, gy)
            : true;
        if (!hasLos) return { ok: false, reason: 'no_los', dist, range, ammoLeft };
        return { ok: true, dist, range, ammoLeft, weapon: wpn };
    }, 
    selectedPart: 1, 
    
    bodyParts: window.VatsSystem.DEFAULT_PARTS.map(p => ({ ...p })),

    // [NEU] REPARATUR-TOOL: Heilt kaputte Spielstände (NaN Errors)
    repairState: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!Game.state) return;
        if (isNaN(Game.state.xp) || Game.state.xp === null) Game.state.xp = 0;
        if (isNaN(Game.state.lvl) || Game.state.lvl === null) Game.state.lvl = 1;
        if (isNaN(Game.state.caps) || Game.state.caps === null) Game.state.caps = 0;
        if (isNaN(Game.state.kills) || Game.state.kills === null) Game.state.kills = 0;
        if (isNaN(Game.state.hp) || Game.state.hp === null) Game.state.hp = Game.state.maxHp || 20;
    },

    start: function(enemyInput, opts = {}) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        this.repairState(); // Repariert den Spieler VOR dem Kampf
        if (this._enemyTurnTimer) { clearTimeout(this._enemyTurnTimer); this._enemyTurnTimer = null; }
        this._enemyTurnStartedAt = 0;
        if (typeof UI !== 'undefined') {
            UI._isAttacking = false;
            UI._combatLogOpen = Boolean(typeof window !== 'undefined' && window.PipSettings && window.PipSettings.get('combatLog'));
            UI._vatsInfoOpen = false;
        }

        let enemyData = enemyInput;
        
        if (typeof enemyInput === 'string') {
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
        Game.state.enemy._vatsDebuffs = { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] };
        Game.state.enemy._bossTelegraph = null;
        Game.state.enemy._bossTurnCount = 0;
        Game.state.enemy._bossPhase = 1;
        Game.state.enemy._aoeEvaded = false;

        const vetMod = (typeof window !== 'undefined' && window.VeteranPrestige)
            ? window.VeteranPrestige.getModifiers(Game.state)
            : null;
        if (vetMod && vetMod.active && !Game.state.enemy._veteranScaled) {
            const isBossLike = Boolean(Game.state.enemy.isBoss || Game.state.enemy.isApex || Game.state.enemy.isOverlord);
            const hpScale = isBossLike ? Number((vetMod.enemyHpMult * vetMod.bossMult).toFixed(2)) : vetMod.enemyHpMult;
            const dmgScale = vetMod.enemyDmgMult;
            Game.state.enemy.hp = Math.max(1, Math.round(Game.state.enemy.hp * hpScale));
            Game.state.enemy.maxHp = Game.state.enemy.hp;
            Game.state.enemy.dmg = Math.max(1, Math.round(Game.state.enemy.dmg * dmgScale));
            Game.state.enemy._veteranScaled = vetMod.tier;
        }

        this.enemy = Game.state.enemy;
        const reqDist = Number((opts && opts.startDistance) || (enemyData && enemyData.startDistance) || 1);
        this.distance = Math.max(1, Math.min(12, Math.round(Number.isFinite(reqDist) ? reqDist : 1)));
        this.bodyParts = window.VatsSystem.getBodyParts(this.enemy);
        this.playerElevation = (typeof window !== 'undefined' && window.TerrainSystem)
            ? window.TerrainSystem.getTacticalElevation(Game.state)
            : { isHighGround: false, vatsRangedHitBonus: 0, vatsMeleeHitBonus: 0 };
        this.playerCover = (typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getCombatCover === 'function')
            ? window.TerrainSystem.getCombatCover(Game.state)
            : { coverPct: 0, icon: '', label: '', tile: '.' };
        this.campTurretBonus = Boolean(typeof window !== 'undefined' && window.CampModules && window.CampModules.isTurretActiveNearPlayer(Game.state));
        const prevView = Game.state.view || 'map';
        Game.state.view = 'combat';
        
        this.logData = [];
        this.turn = 'player';
        this.ended = false;
        this.selectedPart = Math.min(1, Math.max(0, this.bodyParts.length - 1)); 
        
        this.log(`Kampf gestartet gegen: ${this.enemy.name}`, 'text-yellow-400 blink-red');
        if (this.distance > 1) {
            this.log(`🎯 FERNKAMPF-DISTANZ: ${this.distance} Felder (${this.isEnemyRanged(this.enemy) ? 'Feind bewaffnet' : 'Nahkämpfer rückt erst vor'})`, 'text-cyan-300 font-bold');
        }
        if (this.playerElevation && this.playerElevation.isHighGround) {
            this.log(`▲ ANHÖHE: +${this.playerElevation.vatsRangedHitBonus}% Fernkampf-V.A.T.S. (+${this.playerElevation.vatsMeleeHitBonus}% Nahkampf)`, 'text-yellow-300 text-xs');
        }
        if (this.playerCover && this.playerCover.coverPct > 0) {
            this.log(`${this.playerCover.icon} DECKUNG: ${this.playerCover.label}`, 'text-cyan-300 text-xs');
        }
        if (this.campTurretBonus) {
            this.log('🛡️ LAGER-WACHTURM: +15% V.A.T.S.-Treffer & automatische Eröffnungssalve!', 'text-[#39ff14] text-xs');
        }
        const mastery = window.BestiaryMastery ? window.BestiaryMastery.getBonus(this.enemy, Game.state) : null;
        if (mastery && mastery.tier) {
            this.log(`🏆 ${mastery.tier}: +${mastery.dmgPct}% DMG${mastery.critPct ? `, +${mastery.critPct}% KRIT` : ''}`, 'text-cyan-300 text-xs');
        }
        UI.switchView('combat').then((switched) => {
            if (switched === false) {
                const hasCombatDom = typeof document !== 'undefined' && document && Boolean(document.getElementById('enemy-name'));
                if (!hasCombatDom) {
                    if (Game.state && Game.state.view === 'combat') {
                        Game.state.view = prevView === 'combat' ? 'map' : prevView;
                        Game.state.enemy = null;
                    }
                    this.enemy = null;
                    this.ended = false;
                    return;
                }
            }
            this.render();
            this.moveSelection(0); 
        });
    },

    log: function(msg, color='text-gray-300') {
        this.logData.unshift({t: msg, c: color});
        if(this.logData.length > 6) this.logData.pop();
        this.renderLogs();
    },

    renderLogs: function() {
        if (typeof document === 'undefined' || !document) return;
        const el = document.getElementById('combat-log');
        if(!el) return;
        el.innerHTML = this.logData.map(l => `<div class="${l.c}">${l.t}</div>`).join('');
    },

    render: function() {
        if(typeof UI.renderCombat === 'function') UI.renderCombat();
        this.renderLogs();
    },

    moveSelection: function(dir) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const len = (this.bodyParts && this.bodyParts.length) ? this.bodyParts.length : 3;
        if (typeof this.selectedPart === 'undefined' || this.selectedPart >= len) this.selectedPart = Math.min(1, len - 1);
        this.selectedPart += dir;
        
        if (this.selectedPart < 0) this.selectedPart = len - 1;
        if (this.selectedPart >= len) this.selectedPart = 0;

        if (typeof UI !== 'undefined') UI._combatFocusEl = null;
        if (typeof document !== 'undefined' && document) {
            document.querySelectorAll('.key-focus').forEach(el => el.classList.remove('key-focus'));
            document.querySelectorAll('#vats-reticle-overlay [data-vats-node]').forEach(n => {
                const on = Number(n.getAttribute('data-vats-node')) === this.selectedPart;
                n.classList.toggle('vats-node-selected', on);
                n.classList.toggle('border-yellow-400', on);
                n.classList.toggle('text-yellow-300', on);
            });
            document.querySelectorAll('#vats-reticle-overlay [data-vats-anchor]').forEach(a => {
                const on = Number(a.getAttribute('data-vats-anchor')) === this.selectedPart;
                a.classList.toggle('vats-anchor-selected', on);
            });
            document.querySelectorAll('#vats-targets-container [data-vats-chip]').forEach(c => {
                const on = Number(c.getAttribute('data-vats-chip')) === this.selectedPart;
                c.classList.toggle('vats-chip-selected', on);
            });

            for(let i=0; i<len; i++) {
                const btn = document.getElementById(`btn-vats-${i}`);
                if(btn) {
                    const isCallout = btn.classList.contains('vats-node-callout');
                    btn.classList.remove('key-focus');
                    if (!isCallout) {
                        btn.classList.remove('vats-node-selected', 'border-yellow-400', 'text-yellow-400', 'bg-yellow-900/40');
                    }
                    if(i === this.selectedPart) {
                        if (isCallout) {
                            btn.classList.add('vats-node-selected', 'border-yellow-400', 'text-yellow-300');
                        } else {
                            btn.classList.add('border-yellow-400', 'text-yellow-400', 'bg-yellow-900/40');
                        }
                        if (typeof UI !== 'undefined' && UI.inputMethod === 'key') {
                            btn.classList.add('key-focus');
                            if (!isCallout && typeof btn.scrollIntoView === 'function') {
                                try { btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) {}
                            }
                        }
                    }
                }
            }
        }
        if (typeof UI !== 'undefined' && typeof UI.updateVatsTargetInspector === 'function') {
            UI.updateVatsTargetInspector(this.enemy);
        }
        const focusedPart = (this.bodyParts && this.bodyParts[this.selectedPart]) || null;
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setVatsPartFocus === 'function') {
            window.World3D.setVatsPartFocus(focusedPart ? focusedPart.key : 'torso');
        }
    },
    
    selectPart: function(index) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const len = (this.bodyParts && this.bodyParts.length) ? this.bodyParts.length : 3;
        if (index >= 0 && index < len) this.selectedPart = index;
        this.moveSelection(0); 
    },

    confirmSelection: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.ended && this.turn === 'player') {
            this.playerAttack();
        }
    },

    triggerFeedback: function(type, value, vfxKind) {
        if (typeof window !== 'undefined' && window.PipAudio) {
            window.PipAudio.play(type === 'crit' ? 'crit' : (type === 'hit' ? 'hit' : (type === 'damage' ? 'damage' : 'miss')));
        }
        if (typeof UI !== 'undefined' && typeof UI.spawnVatsWeaponVfx === 'function') {
            if (type === 'hit' || type === 'crit' || type === 'miss' || type === 'damage') {
                const resolvedKind = vfxKind || (typeof UI.resolveWeaponVfxKind === 'function'
                    ? UI.resolveWeaponVfxKind(typeof this.getSafeWeapon === 'function' ? this.getSafeWeapon() : null)
                    : 'gun');
                UI.spawnVatsWeaponVfx(resolvedKind, type, this.selectedPart);
            }
        }
        const layer = document.getElementById('combat-feedback-layer');
        if(!layer) return;

        const el = document.createElement('div');
        el.className = "float-text absolute font-bold text-4xl pointer-events-none z-50 text-shadow-black";
        
        const offset = Math.floor(Math.random() * 40) - 20;
        const offsetY = Math.floor(Math.random() * 40) - 20;
        el.style.transform = `translate(${offset}px, ${offsetY}px)`;

        if(type === 'hit') {
            el.innerHTML = `-${value}`;
            el.className += " text-yellow-400 animate-float-up"; 
        } else if(type === 'crit') {
            el.innerHTML = `CRIT! -${value}`;
            el.className += " text-red-500 text-6xl blink-red animate-float-up"; 
        } else if(type === 'miss') {
            el.innerHTML = "MISS";
            el.className += " text-gray-500 text-2xl animate-fade-out";
        } else if(type === 'damage') {
            el.innerHTML = `-${value}`;
            el.className += " text-red-600 animate-shake"; 
            
            const flash = document.getElementById('damage-flash');
            if(flash) {
                flash.classList.remove('hidden');
                flash.style.opacity = 0.5;
                setTimeout(() => { flash.style.opacity = 0; flash.classList.add('hidden'); }, 300);
            }
        } else if(type === 'dodge') {
            el.innerHTML = "AUSGEWICHEN";
            el.className += " text-blue-400 text-2xl animate-fade-out";
        }

        if(type === 'hit' || type === 'crit') {
            const scopeFrame = document.querySelector('.vats-monster-frame');
            if (scopeFrame && !(typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('animations'))) {
                const shotFlash = document.createElement('div');
                shotFlash.className = 'vats-shot-flash z-30';
                scopeFrame.appendChild(shotFlash);
                setTimeout(() => shotFlash.remove(), 300);
            }
        }

        layer.appendChild(el);
        setTimeout(() => { el.remove(); }, 1000);
    },

    getSafeWeapon: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!Game || !Game.state || !Game.state.equip) return { id: 'fists', name: 'Fäuste', baseDmg: 2 };
        let wpn = Game.state.equip.weapon;
        if (!wpn) return { id: 'fists', name: 'Fäuste', baseDmg: 2 };

        if (!wpn.id && wpn.name) {
            const foundId = Object.keys(Game.items).find(k => Game.items[k].name === wpn.name);
            if(foundId) wpn.id = foundId; 
            else return { id: 'fists', name: 'Fäuste (Fallback)', baseDmg: 2 };
        }
        
        if (!wpn.id) return { id: 'fists', name: 'Fäuste', baseDmg: 2 };

        return wpn;
    },

    getWeaponStats: function(item) {
        const dbItem = Game.items[item.id] || {};

        // Der Katalog führt Waffen mit `baseDmg`, nicht mit `dmg`. Vorher stand
        // hier `item.baseDmg || dbItem.dmg || 2` - das Inventar-Objekt ist aber
        // nur `{id, count}` und hat kein baseDmg, und dbItem.dmg gibt es nicht.
        // Ergebnis: jede Waffe machte 2 Schaden, ein Alien Blaster (80) so viel
        // wie die Fäuste. Der Katalogwert wurde nur in den Anzeigen gelesen
        // (docs/BEFUNDE.md, 10).
        // Reihenfolge: erst ein am Item festgeschriebener Wert (legendäre
        // Waffen tragen ihren Schaden in `dmg`), dann der Katalogwert, dann
        // der Notnagel 2.
        let dmg;
        if (item.dmg !== undefined && item.dmg !== null) {
            dmg = item.dmg;
        } else {
            dmg = dbItem.baseDmg || dbItem.dmg || item.baseDmg || 2;
            // Nur hier greift der Präfix-Wurf (`props.dmgMult`, z.B. 1.5 für
            // legendär). Ein festgeschriebener Wert hat ihn schon angewandt -
            // sonst würde doppelt multipliziert.
            const dmgMult = (item.props && item.props.dmgMult) || 1;
            dmg = Math.floor(dmg * dmgMult);
        }
        const modDmgMult = (item.props && item.props.modDmgMult) || 1;
        if (modDmgMult !== 1) dmg = Math.floor(dmg * modDmgMult);
        const upgradeDmgMult = (item.props && item.props.upgradeDmgMult) || 1;
        if (upgradeDmgMult !== 1) dmg = Math.floor(dmg * upgradeDmgMult);
        const legDmgMult = (item.props && item.props.legendaryDmgMult) || 1;
        if (legDmgMult !== 1) dmg = Math.floor(dmg * legDmgMult);

        const ammoType = item.ammoType || dbItem.ammoType || null;
        const baseAmmoCost = (item.ammoCost !== undefined) ? item.ammoCost : (dbItem.ammoCost || 1);
        const ammoRed = (item.props && item.props.ammoReduction) || 0;
        const ammoCost = ammoType ? Math.max(1, baseAmmoCost - ammoRed) : baseAmmoCost;

        return { dmg, ammoType, ammoCost };
    },

    calculateHitChance: function(partIndex) {
        const part = this.bodyParts[partIndex] || this.bodyParts[0] || { key: 'torso', hitMod: 1.0, dmgMod: 1.0, armor: 0 };
        const perception = Game.getStat('PER');
        
        let chance = 50 + (perception * 5);
        chance *= part.hitMod;
        
        const wpn = this.getSafeWeapon();
        const wCls = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn) : { isRanged: true };

        if (!wCls.isRanged) chance += 20;
        if (wpn.props && wpn.props.hitBonus) chance += wpn.props.hitBonus;
        if (wpn.props && wpn.props.upgradeHitBonus) chance += wpn.props.upgradeHitBonus;
        if (wpn.props && wpn.props.legendaryHitBonus) chance += wpn.props.legendaryHitBonus;
        if (window.CompanionSystem && typeof window.CompanionSystem.getHitBonus === 'function') {
            chance += window.CompanionSystem.getHitBonus(Game.state);
            if (part.key === 'head' && typeof window.CompanionSystem.getStage3PerkBonus === 'function') {
                chance += window.CompanionSystem.getStage3PerkBonus('headshot_hit', Game.state);
            }
        }
        if (part.key === 'head' && typeof Game.getPerkLevel === 'function') {
            const sniperLvl = Game.getPerkLevel('sniper');
            if (sniperLvl > 0) chance += sniperLvl * 4;
        }
        if (window.VatsSystem) {
            const pMod = window.VatsSystem.getPartModifiers(wpn, part, this.enemy);
            chance += pMod.hitBonus;
        }
        if (wCls.isRanged && typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function') {
            const wxFx = window.WorldWeather.getTacticalEffects(Game.state);
            if (wxFx && Number.isFinite(wxFx.hitMod) && wxFx.hitMod !== 0) {
                chance += wxFx.hitMod;
            }
        }
        const elev = this.playerElevation || ((typeof window !== 'undefined' && window.TerrainSystem && typeof Game !== 'undefined' && Game.state)
            ? window.TerrainSystem.getTacticalElevation(Game.state)
            : null);
        if (elev && elev.isHighGround && typeof Game !== 'undefined' && Game.state && !(Game.state.dungeonLevel > 0)) {
            chance += wCls.isRanged ? (elev.vatsRangedHitBonus || 10) : (elev.vatsMeleeHitBonus || 5);
        }
        if (this.campTurretBonus) {
            chance += 15;
        }
        const curDist = Math.max(1, Number(this.distance || 1));
        if (wCls.isRanged && window.VatsSystem && typeof window.VatsSystem.getRangeModifiers === 'function') {
            const rangeMod = window.VatsSystem.getRangeModifiers(wpn, curDist);
            if (rangeMod && Number.isFinite(rangeMod.hitBonus)) chance += rangeMod.hitBonus;
        } else if (wCls.isRanged && curDist > 1) {
            chance += Math.max(-18, Math.min(6, (3 - curDist) * 3));
        }
        if (this.enemy && this.enemy._vatsDebuffs && (this.enemy._vatsDebuffs.enemyCoverTurns || 0) > 0) {
            chance -= 12;
        }
        if (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getTeamSynergy === 'function') {
            const syn = window.CoopSession.getTeamSynergy();
            if (syn && syn.active && syn.hitBonusPct) chance += syn.hitBonusPct;
        }
        const arMod = window.WastelandArena?.getActiveModifiers ? window.WastelandArena.getActiveModifiers(Game.state) : null;
        if (arMod && arMod.active && arMod.hitBonus) chance += arMod.hitBonus;

        return Math.max(10, Math.min(95, Math.floor(chance)));
    },

    advanceDistance: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.enemy.hp <= 0 || this.turn !== 'player') return;
        const cur = Math.max(1, Number(this.distance || 1));
        if (cur <= 1) return;
        this.distance = Math.max(1, cur - 2);
        this.log(`🏃 Du rückst vor! Distanz: ${this.distance} ${this.distance === 1 ? 'Feld (Nahkampf)' : 'Felder'}`, 'text-cyan-300 font-bold');
        this.turn = 'enemy';
        this._enemyTurnStartedAt = Date.now();
        this.render();
        if (this._enemyTurnTimer) clearTimeout(this._enemyTurnTimer);
        this._enemyTurnTimer = setTimeout(() => { this._enemyTurnTimer = null; this.enemyTurn(); }, 550);
    },

    playerAttack: function(partIdx) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.ended || !this.enemy || this.enemy.hp <= 0 || this.enemy._defeated || this.turn !== 'player') return;

        if (Number.isInteger(partIdx) && partIdx >= 0 && partIdx < this.bodyParts.length) {
            this.selectedPart = partIdx;
        }
        const partIndex = Math.min(this.selectedPart, this.bodyParts.length - 1);
        const part = this.bodyParts[partIndex];
        const hitChance = this.calculateHitChance(partIndex);
        
        let wpn = this.getSafeWeapon();
        const stats = this.getWeaponStats(wpn);
        const wId = wpn.id.toLowerCase();
        const wClsCheck = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn) : { isRanged: Boolean(stats.ammoType) };
        if (Math.max(1, Number(this.distance || 1)) > 1 && (!wClsCheck.isRanged || wpn.id === 'fists' || wpn.id === 'rifle_butt')) {
            this.advanceDistance();
            return;
        }

        if(stats.ammoType && wId !== 'alien_blaster') { 
             const verfuegbar = (Game.state.inventory || []).reduce((sum, item) => sum + (item.id === stats.ammoType ? (Number(item.count) || 0) : 0), 0);
             const hasAmmo = verfuegbar >= stats.ammoCost && Game.removeFromInventory(stats.ammoType, stats.ammoCost);
             if(!hasAmmo) {
                 if(typeof UI.showCombatEffect === 'function') {
                     UI.showCombatEffect("* KLICK *", "MUNITION LEER!", "red", 2300);
                 }
                 this.log("WAFFE LEER! *KLICK*", "text-red-500 font-bold text-xl");
                 setTimeout(() => {
                     if (typeof Game.switchToBestMelee === 'function') {
                         Game.switchToBestMelee();
                     } else {
                         this.log("Manuell wechseln!", "text-yellow-400");
                     }
                     if (typeof this.render === 'function') this.render();
                 }, 350);
                 return; 
             }
        }

        const activeSpecAmmo = (stats.ammoType && window.SpecialAmmo)
            ? window.SpecialAmmo.getActive(Game.state)
            : null;
        if (activeSpecAmmo) {
            window.SpecialAmmo.consume(Game.state, activeSpecAmmo);
        }

        const roll = Math.random() * 100;

        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            const soundKind = !stats.ammoType || wpn.id === 'rifle_butt'
                ? 'shot_melee'
                : (wId.includes('plasma') || wId === 'alien_blaster' || wId === 'unique_reaktor_plasma')
                    ? 'shot_plasma'
                    : (wId.includes('laser') || stats.ammoType === 'ammo_cell' || stats.ammoType === 'ammo_micro')
                        ? 'shot_laser'
                        : 'shot_gun';
            window.PipAudio.play(soundKind);
        }

        const screen = document.getElementById('game-screen');
        if(screen) {
            screen.classList.add('shake-anim'); 
            setTimeout(() => screen.classList.remove('shake-anim'), 200);
        }

        if(roll <= hitChance) {
            let dmg = stats.dmg;

            const isRanged = stats.ammoType !== null; 

            if(!isRanged || wpn.id === 'rifle_butt') {
                dmg += Math.floor(Game.getStat('STR') / 2);
                const sluggerLvl = Game.getPerkLevel('slugger');
                if(sluggerLvl > 0) dmg = Math.floor(dmg * (1 + (sluggerLvl * 0.1)));
            }
            if (this.campTurretBonus && !this.enemy._turretFired) {
                this.enemy._turretFired = true;
                const turretDmg = Math.max(4, Math.floor((Game.state.lvl || 1) * 2.5));
                dmg += turretDmg;
                this.log(`🔫 Lager-Wachturm unterstützt deinen Angriff (+${turretDmg} DMG)!`, 'text-[#39ff14] text-xs');
            } else {
                const gunLvl = Game.getPerkLevel('gunslinger');
                if(gunLvl > 0) dmg = Math.floor(dmg * (1 + (gunLvl * 0.1)));
            }

            const pMod = window.VatsSystem
                ? window.VatsSystem.getPartModifiers(wpn, part, this.enemy)
                : { critBonus: 0, effectiveArmor: 0, dmgMultExtra: 1, vsRobotMult: 1, bleedOnHit: false, followUpChance: 0, crippleScale: 1 };

            dmg *= part.dmgMod;
            if (part.key === 'head' && typeof Game.getPerkLevel === 'function') {
                const sniperLvl = Game.getPerkLevel('sniper');
                if (sniperLvl > 0) dmg *= (1 + sniperLvl * 0.10);
            }
            if (pMod.effectiveArmor > 0) {
                const effArm = activeSpecAmmo === 'ap' ? pMod.effectiveArmor * 0.35 : pMod.effectiveArmor;
                dmg *= (1 - effArm);
            }
            if (activeSpecAmmo === 'ap') {
                dmg *= 1.15;
                this.log('🔩 PANZERBRECHEND (AP): 65 % Rüstung durchschlagen (+15 % DMG)!', 'text-amber-300 text-xs font-bold');
            } else if (activeSpecAmmo === 'incendiary') {
                dmg *= 1.18;
            }
            if (pMod.dmgMultExtra && pMod.dmgMultExtra !== 1) dmg *= pMod.dmgMultExtra;
            if (pMod.vsRobotMult && pMod.vsRobotMult !== 1) dmg *= pMod.vsRobotMult;
            if (activeSpecAmmo === 'emp') {
                const eIdSpec = window.VatsSystem ? window.VatsSystem.resolveEnemyId(this.enemy) : (this.enemy.id || '');
                if (eIdSpec === 'protectron' || eIdSpec === 'sentryBot' || this.enemy.bossDungeonType === 'military') {
                    dmg *= 1.50;
                    this.log('⚡ EMP-LADUNG: +50 % Spezialschaden gegen Robotik!', 'text-cyan-300 text-xs font-bold');
                }
            }
            if (isRanged && window.VatsSystem && typeof window.VatsSystem.getRangeModifiers === 'function') {
                const rangeMod = window.VatsSystem.getRangeModifiers(wpn, Math.max(1, Number(this.distance || 1)));
                if (rangeMod && Number.isFinite(rangeMod.dmgMult) && rangeMod.dmgMult !== 1) {
                    dmg *= rangeMod.dmgMult;
                }
            }

            const mastery = window.BestiaryMastery ? window.BestiaryMastery.getBonus(this.enemy, Game.state) : null;
            if (mastery && mastery.dmgMult > 1) dmg *= mastery.dmgMult;

            const isNightCombat = (window.WorldWeather && typeof window.WorldWeather.isNight === 'function' && window.WorldWeather.isNight(Game.state))
                || Boolean(this.enemy && this.enemy.isNocturnal);
            const nightStalkerLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('night_stalker') : 0;
            if (nightStalkerLvl > 0 && isNightCombat) {
                dmg *= (1 + nightStalkerLvl * 0.10);
            }
            if (typeof window !== 'undefined' && window.SeasonModifiers && Game.state) {
                const pipeMult = window.SeasonModifiers.getPipeDmgMult(Game.state, wId);
                if (pipeMult > 1) dmg *= pipeMult;
            }
            const vnMod = (typeof window !== 'undefined' && window.VaultNetwork && typeof window.VaultNetwork.getCombatModifiers === 'function')
                ? window.VaultNetwork.getCombatModifiers(Game.state, this.enemy)
                : null;
            if (vnMod && vnMod.playerDmgMult && vnMod.playerDmgMult !== 1) dmg *= vnMod.playerDmgMult;
            const arMod = window.WastelandArena?.getActiveModifiers ? window.WastelandArena.getActiveModifiers(Game.state) : null;
            if (arMod && arMod.active && arMod.dmgMult && arMod.dmgMult !== 1) dmg *= arMod.dmgMult;

            let isCrit = false;
            const stealthCrit = (this.enemy && this.enemy._vatsDebuffs && this.enemy._vatsDebuffs.stealthCrit) ? 25 : 0;
            const nightCrit = (nightStalkerLvl > 0 && isNightCombat) ? (nightStalkerLvl * 4) : 0;
            const dunAnom = (typeof Game !== 'undefined' && Game.state && (Game.state.dungeonLevel || 0) > 0 && window.DungeonMechanisms && typeof window.DungeonMechanisms.getAnomaly === 'function')
                ? window.DungeonMechanisms.getAnomaly(Game.state)
                : null;
            const cryoCrit = (dunAnom && dunAnom.id === 'cryo_leak') ? 15 : 0;
            let critChance = (Game.state.critChance || 5) + ((wpn.props && wpn.props.critBonus) || 0) + ((wpn.props && wpn.props.upgradeCritBonus) || 0) + (pMod.critBonus || 0) + (mastery ? mastery.critBonus : 0) + stealthCrit + nightCrit + cryoCrit + (vnMod ? (vnMod.critBonus || 0) : 0) + (arMod && arMod.active ? (arMod.critBonus || 0) : 0); 
            if (stealthCrit && this.enemy && this.enemy._vatsDebuffs) this.enemy._vatsDebuffs.stealthCrit = false; 
            
            if(Math.random() * 100 <= critChance) {
                dmg *= 2;
                isCrit = true;
                if (Game.state) {
                    if (!Game.state.statsLog) Game.state.statsLog = {};
                    Game.state.statsLog.vatsCrits = (Number(Game.state.statsLog.vatsCrits) || 0) + 1;
                }
                this.log(">> KRITISCHER TREFFER! <<", "text-yellow-400 font-bold animate-pulse");
                if(typeof UI.showCombatEffect === 'function') UI.showCombatEffect("CRITICAL!", "DOPPELTER SCHADEN", "yellow", 1500);
                
                if (Game.getPerkLevel('mysterious_stranger') > 0) {
                    this.log("Der Fremde hilft dir...", "text-gray-400 text-xs");
                }
            }

            dmg = Math.max(1, Math.floor(dmg));

            const activeWpnMods = window.VatsSystem ? window.VatsSystem.getActiveModIds(wpn) : [];
            const wpnArchetype = window.VatsSystem ? window.VatsSystem.getWeaponClass(wpn).archetype : '';
            const isElectricWpn = activeWpnMods.includes('mod_overcharge_coil') ||
                wId.includes('tesla') || wId.includes('gauss') || wId.includes('pulse') ||
                wId === 'alien_blaster' || wpnArchetype === 'laser' || wpnArchetype === 'plasma' ||
                (wpn.props && (wpn.props.damageType === 'emp' || wpn.props.damageType === 'electric'));
            if (isElectricWpn && typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function') {
                const wxEmp = window.WorldWeather.getTacticalEffects(Game.state);
                if (wxEmp && Number(wxEmp.lightningEmpMult) > 1) {
                    dmg = Math.max(1, Math.floor(dmg * Number(wxEmp.lightningEmpMult)));
                    this.log(`⚡ NÄSSE-/PFÜTZEN-LEITUNG: +${Math.round((wxEmp.lightningEmpMult - 1) * 100)}% Blitz-/EMP-Schaden!`, 'text-cyan-300 text-xs font-bold');
                }
                if (wxEmp && Number(wxEmp.energyDmgMult) > 1) {
                    dmg = Math.max(1, Math.floor(dmg * Number(wxEmp.energyDmgMult)));
                    this.log(`🔥 HITZE-RESONANZ: +${Math.round((wxEmp.energyDmgMult - 1) * 100)}% Energie-Schaden!`, 'text-orange-300 text-xs font-bold');
                }
            }
            if (isElectricWpn && dunAnom && dunAnom.id === 'overcharge_grid') {
                dmg = Math.max(1, Math.floor(dmg * 1.25));
                this.log('⚡ ÜBERLADUNGS-GITTER: +25% Energie-/EMP-Schaden!', 'text-yellow-300 text-xs font-bold');
            }
            if (isElectricWpn && Game.state && (Number(Game.state._plasmaOverchargeTurns) || 0) > 0) {
                dmg = Math.max(1, Math.floor(dmg * 1.20));
                Game.state._plasmaOverchargeTurns = Math.max(0, Number(Game.state._plasmaOverchargeTurns) - 1);
                this.log(`⚡ PLASMA-ÜBERLADUNG: +20% Energieschaden (${Game.state._plasmaOverchargeTurns} Züge übrig)`, 'text-cyan-300 text-xs');
            }

            if (pMod.followUpChance > 0 && Math.random() < pMod.followUpChance) {
                const bonusShot = Math.max(1, Math.floor(dmg * 0.5));
                dmg += bonusShot;
                this.log(`🔁 V.A.T.S.-DOPPELSCHUSS! +${bonusShot} Extraschaden`, "text-yellow-300 font-bold");
            }

            if (!this.enemy._vatsDebuffs) {
                this.enemy._vatsDebuffs = { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] };
            }
            if (this.enemy._bossTelegraph && window.BossTelegraph && (window.BossTelegraph.isPartCounter(this.enemy._bossTelegraph, part.key) || activeWpnMods.includes('mod_cryo_coil'))) {
                const interrupted = this.enemy._bossTelegraph;
                this.enemy._bossTelegraph = null;
                this.enemy._aoeEvaded = false;
                window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
                this.selectedPart = Math.max(0, Math.min(this.selectedPart, this.bodyParts.length - 1));
                this.enemy._vatsDebuffs.hitPenalty = Math.min(45, (this.enemy._vatsDebuffs.hitPenalty || 0) + 15);
                dmg = Math.max(1, Math.floor(dmg * 1.15));
                this.log(`🛡️ KONTER! ${part.name}-Treffer unterbricht ${interrupted.title} (+15% DMG)!`, 'text-cyan-300 font-bold');
                if (typeof UI !== 'undefined' && typeof UI.showCombatEffect === 'function') {
                    UI.showCombatEffect('KONTER!', 'BOSS-ANGRIFF UNTERBROCHEN', 'cyan', 1400);
                }
            }

            this.enemy.hp -= dmg;
            
            const wpnDef = (Game.items && wpn && wpn.id) ? Game.items[wpn.id] : null;
            const healOnHit = wpn.effectHeal || (wpn.props && wpn.props.legendaryEffectHeal) || (wpnDef && wpnDef.effectHeal) || 0;
            if(healOnHit) {
                Game.state.hp = Math.min(Game.getMaxHp(), Game.state.hp + healOnHit);
                this.log(`Vampir-Effekt: +${healOnHit} HP`, "text-green-400");
            }

            if (pMod.effectiveArmor >= 0.25) {
                this.log(`Panzerung dämpft Treffer (-${Math.round(pMod.effectiveArmor * 100)}%).`, 'text-yellow-500 text-xs');
            }
            if (pMod.vsRobotMult > 1) {
                this.log(`⚡ EMP-ÜBERLADUNG gegen Roboter!`, 'text-cyan-300 text-xs');
            }

            if (activeWpnMods.includes('mod_cryo_coil') && this.enemy.hp > 0) {
                this.enemy._vatsDebuffs.hitPenalty = Math.min(45, (this.enemy._vatsDebuffs.hitPenalty || 0) + 15);
                if (Math.random() < 0.25) {
                    this.enemy._vatsDebuffs.stunnedTurns = Math.max(this.enemy._vatsDebuffs.stunnedTurns || 0, 1);
                    this.log('❄️ KRYO-SCHOCK! Gegner eingefroren & betäubt!', 'text-cyan-300 font-bold');
                }
            }
            if (activeSpecAmmo === 'emp' && this.enemy.hp > 0) {
                this.enemy._vatsDebuffs.hitPenalty = Math.min(45, (this.enemy._vatsDebuffs.hitPenalty || 0) + 15);
                if (Math.random() < 0.45) {
                    this.enemy._vatsDebuffs.stunnedTurns = Math.max(this.enemy._vatsDebuffs.stunnedTurns || 0, 1);
                    this.log('⚡ EMP-KURZSCHLUSS! Gegner 1 Runde betäubt!', 'text-cyan-300 font-bold');
                }
            } else if (activeSpecAmmo === 'incendiary' && this.enemy.hp > 0) {
                this.enemy._vatsDebuffs.burnDmg = Math.max(this.enemy._vatsDebuffs.burnDmg || 0, 10);
                this.enemy._vatsDebuffs.burnTurns = Math.max(this.enemy._vatsDebuffs.burnTurns || 0, 2);
                this.log('🔥 BRAND-GESCHOSS! Ziel brennt (10 TP/Zug für 2 Züge).', 'text-orange-300 font-bold');
            }
            const debuffs = this.enemy._vatsDebuffs;
            if (part.effect && !debuffs.crippledParts.includes(part.key)) {
                debuffs.crippledParts.push(part.key);
                const scale = pMod.crippleScale || 1;
                if (part.effect === 'cripple_legs') {
                    const pen = Math.round(18 * scale);
                    debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + pen);
                    this.log(`💥 ${part.name} verkrüppelt! Feind-Treffer -${pen}%`, 'text-yellow-400 text-xs');
                } else if (part.effect === 'sensor_blind') {
                    const pen = Math.round(25 * scale);
                    debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + pen);
                    this.log(`👁️ ${part.name} geblendet! Feind-Treffer -${pen}%`, 'text-yellow-400 text-xs');
                } else if (part.effect === 'cripple_arm') {
                    const red = Math.min(0.40, 0.25 * scale);
                    debuffs.dmgMult = Math.max(0.55, Number(((debuffs.dmgMult || 1) * (1 - red)).toFixed(2)));
                    this.log(`💥 ${part.name} geschwächt! Feind-Schaden -${Math.round(red * 100)}%`, 'text-yellow-400 text-xs');
                } else if (part.effect === 'core_overload') {
                    debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + 18);
                    debuffs.dmgMult = Math.max(0.55, Number(((debuffs.dmgMult || 1) * 0.8).toFixed(2)));
                    this.log(`⚡ FUSIONSKERN ÜBERLADEN! Systeme gestört`, 'text-cyan-300 text-xs font-bold');
                }
            }
            if (pMod.bleedOnHit) {
                debuffs.bleedDmg = Math.max(debuffs.bleedDmg || 0, Math.max(2, Math.floor(dmg * 0.15)));
                debuffs.bleedTurns = 2;
                this.log(`🩸 BLUTUNG: ${debuffs.bleedDmg} DMG/Runde (2 Runden)`, 'text-red-400 text-xs');
            }
            
            this.log(`Treffer: ${part.name} für ${dmg} Schaden!`, 'text-green-400 font-bold');
            this.triggerFeedback(isCrit ? 'crit' : 'hit', dmg);

            const el = document.getElementById('enemy-img'); 
            if(el) {
                el.classList.add('animate-pulse');
                setTimeout(() => el.classList.remove('animate-pulse'), 200);
            }

            if(this.enemy.hp <= 0) {
                if (part && part.key === 'head' && window.BountyBoard && typeof window.BountyBoard.onDailyProgress === 'function') {
                    window.BountyBoard.onDailyProgress('vats_headshot', 1);
                }
                this.win();
                return;
            }
            if (this.enemy.isBoss && window.BossTelegraph && typeof window.BossTelegraph.syncPhase === 'function') {
                const ph = window.BossTelegraph.syncPhase(this.enemy);
                if (ph.changed) {
                    const phaseTg = window.BossTelegraph.pickForEnemy(this.enemy);
                    if (phaseTg) {
                        this.enemy._bossTelegraph = phaseTg;
                        window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
                        this.log(`🔥 BOSS-PHASE ${ph.phase}/3! ${this.enemy.name} lädt ${phaseTg.aoeLabel || phaseTg.title} — triff die leuchtende Schwachstelle oder weiche aus!`, 'text-red-300 font-bold');
                    }
                }
            }
        } else {
            this.log("Daneben!", 'text-gray-500');
            this.triggerFeedback('miss');
        }

        if (window.CompanionSystem && typeof window.CompanionSystem.performFollowUp === 'function' && this.enemy && this.enemy.hp > 0) {
            const fu = window.CompanionSystem.performFollowUp(this.enemy, this);
            if (fu && fu.dmg > 0 && typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerCompanionAttack === 'function') {
                window.World3D.triggerCompanionAttack(Boolean(fu.isCrit));
            }
            if (this.enemy.hp <= 0) {
                this.win();
                return;
            }
        }

        this.turn = 'enemy';
        this._enemyTurnStartedAt = Date.now();
        this.render();
        if (this._enemyTurnTimer) clearTimeout(this._enemyTurnTimer);
        this._enemyTurnTimer = setTimeout(() => { this._enemyTurnTimer = null; this.enemyTurn(); }, 1000);
    },

    useCombatItem: function(itemId) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.enemy.hp <= 0 || this.enemy._defeated || this.turn !== 'player') return false;
        if (!Game || !Game.state || !Array.isArray(Game.state.inventory)) return false;
        const itemDef = Game.items && Game.items[itemId];
        if (!itemDef) return false;
        const invCount = Game.state.inventory.filter(i => i && i.id === itemId).reduce((s, i) => s + (Number(i.count) || 0), 0);
        if (invCount <= 0) {
            this.log(`${itemDef.name} nicht mehr im Inventar!`, 'text-red-400');
            return false;
        }

        if (!this.enemy._vatsDebuffs) {
            this.enemy._vatsDebuffs = { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] };
        }
        const debuffs = this.enemy._vatsDebuffs;

        if (itemDef.type === 'grenade') {
            if (!Game.removeFromInventory(itemId, 1)) return false;
            const curDist = Math.max(1, Number(this.distance || 1));
            const preview = (window.VatsSystem && typeof window.VatsSystem.getGrenadePreview === 'function')
                ? window.VatsSystem.getGrenadePreview(itemDef, curDist, this.enemy)
                : null;
            let dmg = preview ? preview.dmg : ((itemDef.dmg || 25) + Math.floor((typeof Game.getStat === 'function' ? Game.getStat('PER') : 5) * 1.5));
            const eId = window.VatsSystem ? window.VatsSystem.resolveEnemyId(this.enemy) : null;
            const isRobot = eId === 'protectron' || eId === 'sentryBot' || this.enemy.bossDungeonType === 'military';

            if (itemDef.grenadeKind === 'frag') {
                debuffs.bleedDmg = Math.max(debuffs.bleedDmg || 0, 6);
                debuffs.bleedTurns = Math.max(debuffs.bleedTurns || 0, 2);
                this.enemy.hp -= dmg;
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('explosion');
                this.log(`💣 SPLITTERGRANATE! -${dmg} panzerbrechender DMG + Blutung!`, 'text-yellow-300 font-bold');
                this.triggerFeedback('crit', dmg, 'blast_arc');
            } else if (itemDef.grenadeKind === 'emp') {
                const wxEmp = (typeof Game !== 'undefined' && Game.state && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
                    ? window.WorldWeather.getTacticalEffects(Game.state)
                    : null;
                const empMult = (wxEmp && Number(wxEmp.lightningEmpMult) > 1) ? Number(wxEmp.lightningEmpMult) : 1;
                this.enemy.hp -= dmg;
                debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + 30);
                debuffs.stunnedTurns = Math.max(debuffs.stunnedTurns || 0, 1);
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('emp');
                const wetNote = empMult > 1 ? ` · 💧×${empMult.toFixed(2)} Nässe-Leitung!` : '';
                this.log(`⚡ EMP-GRANATE! -${dmg} DMG${isRobot ? ' (2.5× gegen Roboter!)' : ''}${wetNote} & BETÄUBT!`, 'text-cyan-300 font-bold');
                this.triggerFeedback(isRobot ? 'crit' : 'hit', dmg, 'emp_arc');
            } else if (itemDef.grenadeKind === 'flash') {
                this.enemy.hp -= dmg;
                debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + 35);
                debuffs.guaranteedFlee = true;
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('explosion');
                this.log(`💥 BLENDGRANATE! -${dmg} DMG, Feind geblendet (-35% Treffer, sichere Flucht)!`, 'text-yellow-200 font-bold');
                this.triggerFeedback('hit', dmg, 'blast_arc');
            }

            // Flächenschaden (AoE-Splash) auf bis zu 2 benachbarte Sektor-Kreaturen im Umkreis
            const st = Game.state;
            if (st && !st.inCityHub && !(st.dungeonLevel > 0) && Array.isArray(st.monsters) && st.monsters.length > 0 && st.player) {
                const splashDmg = preview ? preview.splashDmg : Math.max(4, Math.floor(dmg * 0.4));
                const px = Number(st.player.x || 0), py = Number(st.player.y || 0);
                let splashHits = 0, splashKills = 0;
                const survivors = [];
                for (const m of st.monsters) {
                    if (!m || m === this.enemy || (this.enemy.uid && m.uid === this.enemy.uid)) {
                        survivors.push(m);
                        continue;
                    }
                    const d = Math.max(Math.abs((m.x || 0) - px), Math.abs((m.y || 0) - py));
                    if (splashHits < 2 && d <= 4 && Number(m.hp) > 0) {
                        splashHits++;
                        m.hp = Number(m.hp) - splashDmg;
                        if (m.hp <= 0) {
                            splashKills++;
                            if (Array.isArray(st.currentMap) && st.currentMap[m.y] && st.currentMap[m.y][m.x] === 'M') {
                                st.currentMap[m.y][m.x] = m.underTile || '.';
                            }
                            continue;
                        }
                    }
                    survivors.push(m);
                }
                if (splashHits > 0) {
                    st.monsters = survivors;
                    if (st.sector && st.sectorMonsters) {
                        st.sectorMonsters[`${st.sector.x},${st.sector.y}`] = survivors;
                    }
                    this.log(`💥 Flächenschaden trifft ${splashHits} nahen Gegner (-${splashDmg} TP${splashKills ? `, ${splashKills} ausgeschaltet` : ''})!`, 'text-amber-300 text-xs font-bold');
                }
            }

            if (this.enemy.hp <= 0) {
                this.win();
                return true;
            }
            if (window.CompanionSystem && typeof window.CompanionSystem.performFollowUp === 'function' && this.enemy.hp > 0) {
                const fu = window.CompanionSystem.performFollowUp(this.enemy, this);
                if (fu && fu.dmg > 0 && typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerCompanionAttack === 'function') {
                    window.World3D.triggerCompanionAttack(Boolean(fu.isCrit));
                }
                if (this.enemy.hp <= 0) {
                    this.win();
                    return true;
                }
            }
        } else if (itemId === 'stimpack' || itemId === 'super_stimpack') {
            const effectiveMax = (Game.state.maxHp || 100) - (Game.state.rads || 0);
            if (Game.state.hp >= effectiveMax) {
                this.log('TP bereits voll — Stimpack gespart.', 'text-yellow-300');
                return false;
            }
            if (!Game.removeFromInventory(itemId, 1)) return false;
            const medicLvl = typeof Game.getPerkLevel === 'function' ? Game.getPerkLevel('medic') : 0;
            const val = Math.floor((itemDef.val || 40) * (1 + medicLvl * 0.2));
            Game.state.hp = Math.min(effectiveMax, Game.state.hp + val);
            this.log(`💉 ${itemDef.name}: +${val} TP im Gefecht!`, 'text-[#39ff14] font-bold');
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerPlayerHeal === 'function') {
                window.World3D.triggerPlayerHeal();
            }
        } else if (itemId === 'radaway') {
            if ((Game.state.rads || 0) <= 0) {
                this.log('Keine Strahlung vorhanden.', 'text-yellow-300');
                return false;
            }
            if (!Game.removeFromInventory(itemId, 1)) return false;
            if (typeof Game.addRadiation === 'function') Game.addRadiation(-50);
            this.log('☢️ RadAway injiziert (-50 RAD).', 'text-[#39ff14] font-bold');
        } else if (itemId === 'stealth_boy') {
            if (!Game.removeFromInventory(itemId, 1)) return false;
            if (typeof Game.applyBuff === 'function') Game.applyBuff(itemDef);
            debuffs.guaranteedFlee = true;
            debuffs.stealthCrit = true;
            this.log('👻 STEALTH BOY AKTIV! (+10 AGI, +25% Krit nächster Schuss, sichere Flucht!)', 'text-cyan-300 font-bold');
        } else if (itemId === 'jet' || itemId === 'buffout' || itemId === 'radx') {
            if (!Game.removeFromInventory(itemId, 1)) return false;
            if (typeof Game.applyBuff === 'function') Game.applyBuff(itemDef);
            this.log(`💊 ${itemDef.name} eingenommen!`, 'text-pink-400 font-bold');
        } else {
            return false;
        }

        if (this.enemy._bossTelegraph && window.BossTelegraph && window.BossTelegraph.isItemCounter(this.enemy._bossTelegraph, itemId)) {
            const interrupted = this.enemy._bossTelegraph;
            this.enemy._bossTelegraph = null;
            this.enemy._aoeEvaded = false;
            window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
            this.selectedPart = Math.max(0, Math.min(this.selectedPart, this.bodyParts.length - 1));
            debuffs.hitPenalty = Math.min(45, (debuffs.hitPenalty || 0) + 15);
            this.log(`🛡️ KONTER! ${itemDef.name} unterbricht ${interrupted.title}!`, 'text-cyan-300 font-bold');
            if (typeof UI !== 'undefined' && typeof UI.showCombatEffect === 'function') {
                UI.showCombatEffect('KONTER!', 'BOSS-ANGRIFF UNTERBROCHEN', 'cyan', 1400);
            }
        }

        if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
        this.turn = 'enemy';
        this._enemyTurnStartedAt = Date.now();
        this.render();
        if (this._enemyTurnTimer) clearTimeout(this._enemyTurnTimer);
        this._enemyTurnTimer = setTimeout(() => { this._enemyTurnTimer = null; this.enemyTurn(); }, 800);
        return true;
    },

    evadeTelegraph: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.enemy.hp <= 0 || this.turn !== 'player') return false;
        if (!this.enemy._bossTelegraph) return false;
        this.enemy._aoeEvaded = true;
        this.log('💨 AUSWEICH-MANÖVER! Du verlässt die rote AoE-Warnzone (-75% Spezialschaden)!', 'text-cyan-300 font-bold');
        if (typeof UI !== 'undefined' && typeof UI.showCombatEffect === 'function') {
            UI.showCombatEffect('AUSWEICHEN!', '-75% AoE-SCHADEN', 'cyan', 1100);
        }
        this.triggerFeedback('dodge');
        this.turn = 'enemy';
        this._enemyTurnStartedAt = Date.now();
        this.render();
        if (this._enemyTurnTimer) clearTimeout(this._enemyTurnTimer);
        this._enemyTurnTimer = setTimeout(() => { this._enemyTurnTimer = null; this.enemyTurn(); }, 800);
        return true;
    },

    enemyTurn: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        // Ein bereits geplanter Gegnerzug darf während einer künftigen
        // Übergangssperre keinen Permadeath und keine Löschung auslösen.
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if(!this.enemy || this.enemy.hp <= 0 || this.ended) return;

        try {
            const debuffs = this.enemy._vatsDebuffs || (this.enemy._vatsDebuffs = {});
            if ((debuffs.enemyCoverTurns || 0) > 0) debuffs.enemyCoverTurns -= 1;
            if (debuffs.bleedTurns > 0 && debuffs.bleedDmg > 0) {
                this.enemy.hp -= debuffs.bleedDmg;
                debuffs.bleedTurns -= 1;
                this.log(`🩸 Blutung: ${this.enemy.name} verliert ${debuffs.bleedDmg} TP`, 'text-red-400 text-xs');
                if (this.enemy.hp <= 0) {
                    this.win();
                    return;
                }
            }
            if (debuffs.burnTurns > 0 && debuffs.burnDmg > 0) {
                this.enemy.hp -= debuffs.burnDmg;
                debuffs.burnTurns -= 1;
                this.log(`🔥 Brandschaden: ${this.enemy.name} verliert ${debuffs.burnDmg} TP`, 'text-orange-400 text-xs');
                if (this.enemy.hp <= 0) {
                    this.win();
                    return;
                }
            }
            if ((debuffs.stunnedTurns || 0) > 0) {
                debuffs.stunnedTurns -= 1;
                if (this.enemy._bossTelegraph) {
                    this.enemy._bossTelegraph = null;
                    this.enemy._aoeEvaded = false;
                    if (window.BossTelegraph) window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
                    this.log(`⚡ Betäubung unterbricht den Boss-Spezialangriff!`, 'text-cyan-300 font-bold');
                }
                this.log(`⚡ ${this.enemy.name} ist betäubt und setzt diese Runde aus!`, 'text-cyan-300 font-bold');
                return;
            }
            
            const activeTelegraph = (this.enemy.isBoss && this.enemy._bossTelegraph) ? this.enemy._bossTelegraph : null;
            const didEvadeAoe = Boolean(this.enemy._aoeEvaded);
            this.enemy._aoeEvaded = false;
            if (activeTelegraph) {
                this.enemy._bossTelegraph = null;
                if (window.BossTelegraph) window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
                this.selectedPart = Math.max(0, Math.min(this.selectedPart, this.bodyParts.length - 1));
            }

            const curDist = Math.max(1, Number(this.distance || 1));
            const enemyIsRanged = this.isEnemyRanged(this.enemy);
            const eId = (window.VatsSystem && typeof window.VatsSystem.resolveEnemyId === 'function')
                ? window.VatsSystem.resolveEnemyId(this.enemy)
                : (this.enemy.id || '');
            const crippledLegs = Array.isArray(debuffs.crippledParts) && (debuffs.crippledParts.includes('legs') || debuffs.crippledParts.includes('wings'));

            // Taktischer Rückzug bei kritischen TP (<= 28% HP, einmalig pro Gefecht, außer verkrüppelte Beine/Bosse)
            const maxHp = Math.max(1, Number(this.enemy.maxHp || this.enemy.hp || 1));
            if (!this.enemy.isBoss && !this.enemy._retreatedLowHp && !crippledLegs && (this.enemy.hp / maxHp) <= 0.28 && curDist <= 6) {
                this.enemy._retreatedLowHp = true;
                this.distance = Math.min(8, curDist + 2);
                debuffs.enemyCoverTurns = 1;
                this.log(`↩️ ${this.enemy.name} weicht bei kritischen TP zurück (${this.distance} Felder, sucht Deckung)!`, 'text-amber-300 font-bold');
                return;
            }

            if (curDist > 1 && !enemyIsRanged) {
                const step = crippledLegs ? 1 : (this.FAST_MELEE_IDS.has(eId) ? 2 : 1);
                this.distance = Math.max(1, curDist - step);
                this.log(
                    this.distance === 1
                        ? `🐾 ${this.enemy.name} stürmt vor und erreicht Nahkampfreichweite (1 Feld)!`
                        : `🐾 ${this.enemy.name} rückt ${step} ${step === 1 ? 'Feld' : 'Felder'} vor! Distanz: ${this.distance} Felder.`,
                    'text-yellow-300 font-bold'
                );
                return;
            }
            if (curDist > 8 && enemyIsRanged) {
                this.distance = Math.max(1, curDist - 2);
                this.log(`🎯 ${this.enemy.name} verkürzt die Distanz auf ${this.distance} Felder!`, 'text-yellow-300');
                return;
            }

            const agi = Game.getStat('AGI');
            const distPenalty = (curDist > 2 && enemyIsRanged) ? Math.min(24, (curDist - 2) * 4) : 0;
            const coverInfo = this.playerCover || ((typeof window !== 'undefined' && window.TerrainSystem && typeof window.TerrainSystem.getCombatCover === 'function' && typeof Game !== 'undefined' && Game.state)
                ? window.TerrainSystem.getCombatCover(Game.state)
                : { coverPct: 0 });
            let coverPenalty = Number(coverInfo && coverInfo.coverPct) || 0;
            const canFlank = !crippledLegs && curDist <= 5 && ['raider', 'gunner', 'deathclaw', 'nightstalker', 'cazador', 'wildDog'].includes(eId);
            if (coverPenalty >= 12 && canFlank && Math.random() < 0.35) {
                coverPenalty = Math.floor(coverPenalty * 0.5);
                this.log(`⚠️ ${this.enemy.name} flankiert deine Deckung!`, 'text-amber-300 text-xs font-bold');
            }
            const enemyHitChance = activeTelegraph && activeTelegraph.ignoreDodge
                ? 100
                : Math.max(15, 85 - (agi * 3) - (debuffs.hitPenalty || 0) - distPenalty - coverPenalty); 
            
            const roll = Math.random() * 100;

            if(roll <= enemyHitChance) {
                const tgMult = activeTelegraph ? (activeTelegraph.mult || 1.7) : 1;
                const dunAnomEnemy = (typeof Game !== 'undefined' && Game.state && (Game.state.dungeonLevel || 0) > 0 && window.DungeonMechanisms && typeof window.DungeonMechanisms.getAnomaly === 'function')
                    ? window.DungeonMechanisms.getAnomaly(Game.state)
                    : null;
                const anomDmgMult = (dunAnomEnemy && dunAnomEnemy.id === 'rad_surge' && !dunAnomEnemy.stabilized) ? 1.10 : 1;
                const vnEnemyMod = (typeof window !== 'undefined' && window.VaultNetwork && typeof window.VaultNetwork.getCombatModifiers === 'function')
                    ? window.VaultNetwork.getCombatModifiers(Game.state, this.enemy)
                    : null;
                let dmg = Math.max(1, Math.round(this.enemy.dmg * tgMult * anomDmgMult * (vnEnemyMod ? (vnEnemyMod.enemyDmgMult || 1) : 1) * (debuffs.dmgMult || 1)));
                // Rüstungsschutz aus allen fünf Slots. Vorher las dieser Block
                // `equip[slot].def` - ein Feld, das kein Rüstungsteil besaß.
                // Rüstung schützte damit gar nicht (docs/BALANCE_BEFUNDE.md, B1).
                const arDefMod = window.WastelandArena?.getActiveModifiers ? window.WastelandArena.getActiveModifiers(Game.state) : null;
                const armor = ((typeof Game.equipDef === 'function') ? Game.equipDef() : 0) + (arDefMod && arDefMod.active ? (arDefMod.defBonus || 0) : 0);
                
                let dmgTaken = Math.max(1, dmg - Math.floor(armor / 2));
                if (activeTelegraph && didEvadeAoe) {
                    dmgTaken = Math.max(1, Math.round(dmgTaken * 0.25));
                }
                if (window.CompanionSystem && typeof window.CompanionSystem.getDefenseReduction === 'function') {
                    const red = window.CompanionSystem.getDefenseReduction(Game.state);
                    if (red > 0) {
                        const blocked = Math.max(1, Math.floor(dmgTaken * red));
                        dmgTaken = Math.max(1, dmgTaken - blocked);
                        const comp = window.CompanionSystem.getActive(Game.state);
                        if (comp) this.log(`🛡️ ${comp.name.split(' ')[0]} deckt dich (-${blocked} Schaden)!`, 'text-cyan-300 text-xs');
                    }
                }
                Game.state.hp -= dmgTaken;
                if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerEnemyCounterHit === 'function') {
                    window.World3D.triggerEnemyCounterHit();
                }
                if (activeTelegraph) {
                    if (didEvadeAoe) {
                        this.log(`💨 AUSGEWICHEN! ${activeTelegraph.aoeLabel || activeTelegraph.title} nur gestreift: -${dmgTaken} HP!`, 'text-cyan-300 font-bold');
                    } else {
                        this.log(`${activeTelegraph.icon} BOSS-SPEZIALANGRIFF (${activeTelegraph.isAoe ? activeTelegraph.aoeLabel : activeTelegraph.title}): -${dmgTaken} HP!`, 'text-red-400 font-bold');
                    }
                } else {
                    this.log(`${this.enemy.name} trifft dich: -${dmgTaken} HP`, 'text-red-500 font-bold');
                }
                this.triggerFeedback('damage', dmgTaken);

                if(Game.state.hp <= 0) {
                    Game.state.hp = 0;
                    Game.state.isGameOver = true;
                    this.ended = true;
                    if (this._enemyTurnTimer) { clearTimeout(this._enemyTurnTimer); this._enemyTurnTimer = null; }
                    
                    console.log("☠️ PERMADEATH: Player died. Initiating deletion...");
                    Game.state.deathCause = `Erschlagen von ${(this.enemy && this.enemy.name) || 'Ödland-Gegner'}`;
                    if (window.WastelandChronicle) {
                        window.WastelandChronicle.record(Game.state, '💀', Game.state.deathCause);
                    }

                    const slotToDelete = (Game.state.saveSlot !== undefined && Game.state.saveSlot !== null)
                        ? Game.state.saveSlot
                        : -1;
                    
                    if(typeof Network !== 'undefined' && Network.active) {
                        Network.registerDeath(Game.state);
                    }
                    
                    if (typeof Network !== 'undefined' && typeof Network.deleteSlot === 'function' && slotToDelete !== -1) {
                        Network.deleteSlot(slotToDelete)
                            .then(() => console.log(`✅ Slot ${slotToDelete} permanent entfernt.`))
                            .catch(err => console.error("❌ Firebase Delete Error:", err));
                    }

                    Game.state.saveSlot = -1;
                    if(typeof UI !== 'undefined' && UI.showGameOver) {
                        UI.showGameOver();
                    }

                    const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
                    setTimeout(() => {
                        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
                        if (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration)) return;
                        Game.state = null;
                        localStorage.removeItem('pipboy_save');
                    }, 1000);
                    return;
                }
            } else {
                this.log(`${this.enemy.name} verfehlt dich!`, 'text-blue-300');
                this.triggerFeedback('dodge');
            }

            if (this.enemy && this.enemy.isBoss && this.enemy.hp > 0 && !activeTelegraph && window.BossTelegraph) {
                this.enemy._bossTurnCount = (this.enemy._bossTurnCount || 0) + 1;
                if (this.enemy._bossTurnCount % 2 === 1) {
                    const nextTg = window.BossTelegraph.pickForEnemy(this.enemy);
                    if (nextTg) {
                        this.enemy._bossTelegraph = nextTg;
                        window.BossTelegraph.syncChargeWeakPart(this.enemy, this.bodyParts);
                        this.log(`⚠️ TELEGRAPH (Phase ${nextTg.phase || 1}/3): ${this.enemy.name} bereitet ${nextTg.icon} ${nextTg.isAoe ? nextTg.aoeLabel : nextTg.title} (${nextTg.mult}× DMG) vor! ${nextTg.counterHint}`, 'text-amber-300 font-bold');
                    }
                }
            }
        } catch (err) {
            console.error('Combat.enemyTurn error:', err);
        } finally {
            this._enemyTurnStartedAt = 0;
            if (!this.ended && this.enemy && this.enemy.hp > 0 && (!Game.state || !Game.state.isGameOver)) {
                this.turn = 'player';
                if (typeof UI !== 'undefined') {
                    UI._isAttacking = false;
                    if (typeof UI.update === 'function') UI.update();
                }
                if (typeof this.render === 'function') this.render();
            }
        }
    },

    // Einmal pro Begegnung würfeln; ein künftiger Koop-Kampf kann denselben
    // Wert allen Teilnehmern geben. Keine Spielstände werden hier verändert.
    wuerfleKampfErfahrung: function(enemy, zufall = Math.random) {
        let xp = 5;
        if (enemy && enemy.xp !== undefined) {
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
        const chance = drop.c !== undefined ? Number(drop.c) : 1;
        return !(zufall() >= chance);
    },

    win: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.ended || !this.enemy || this.enemy._defeated) return;
        this.ended = true;
        this.turn = 'ended';
        this.enemy._defeated = true;

        const wasLegendary = Boolean(this.enemy && this.enemy.isLegendary);
        const arenaEnemySnapshot = (this.enemy && this.enemy.isArenaEnemy) ? { ...this.enemy } : null;
        let triggerLegendaryDice = false;

        try {
            this.repairState(); // Sicherheitshalber vor dem Speichern nochmal reparieren

            const enemyName = (this.enemy && this.enemy.name) ? String(this.enemy.name) : "Kreatur";
            this.log(`${enemyName} besiegt!`, 'text-yellow-400 font-bold');
            
            const xpBase = this.wuerfleKampfErfahrung(this.enemy);

            if(typeof Game.gainExp === 'function') Game.gainExp(xpBase);
            
            if(this.enemy && this.enemy.loot !== undefined) {
                let maxLoot = Number(this.enemy.loot);
                if (!isNaN(maxLoot) && maxLoot > 0) {
                    let caps = Math.floor(Math.random() * maxLoot) + 1;
                    if (Game.state && Game.state.hardcoreMode) caps = Math.max(1, Math.floor(caps * 0.8));
                    if (typeof window !== 'undefined' && window.SeasonModifiers && Game.state) {
                        const lootMult = window.SeasonModifiers.getLootMult(Game.state);
                        if (lootMult > 1) caps = Math.max(1, Math.round(caps * lootMult));
                    }
                    if (typeof window !== 'undefined' && window.VeteranPrestige && Game.state) {
                        const vetMod = window.VeteranPrestige.getModifiers(Game.state);
                        if (vetMod && vetMod.active) caps = Math.max(1, Math.round(caps * vetMod.lootMult));
                    }
                    if(Game.state) Game.state.caps = (Game.state.caps || 0) + caps;
                    this.log(`Gefunden: ${caps} Kronkorken`, 'text-yellow-200');
                }
            }
            
            if(this.enemy && this.enemy.drops) {
                let dropsArr = Array.isArray(this.enemy.drops) ? this.enemy.drops : [this.enemy.drops];
                dropsArr.forEach(d => {
                    if (!this.wuerfleGegnerDrop(d)) return;
                    // Kronkorken sind kein Item, sondern die Währung. Roh ins
                    // Inventar gelegt landeten sie als unsichtbarer Eintrag ohne
                    // Item-Definition und das Guthaben blieb unverändert
                    // (docs/BEFUNDE.md, 5). safeGiveItem verbucht sie richtig.
                    const give = (typeof Game.safeGiveItem === 'function')
                        ? Game.safeGiveItem.bind(Game)
                        : (id, n) => {
                            if (id === 'caps') Game.state.caps = (Game.state.caps || 0) + n;
                            else Game.addToInventory(id, n);
                        };

                    // Waffen laufen über den Präfix-Würfel. Vorher fiel jede
                    // Waffe nackt aus einem Gegner, obwohl die Tabelle
                    // lootPrefixes bereitstand und generateLoot nie gerufen
                    // wurde (docs/BEFUNDE.md, 9).
                    const def = Game.items && Game.items[d.id];
                    if (def && def.type === 'weapon' && typeof Game.generateLoot === 'function') {
                        const loot = Game.generateLoot(d.id);
                        if (loot && loot.props) {
                            Game.addToInventory(loot);
                            this.log(`Besonderer Fund: ${loot.props.name}`, loot.props.color || 'text-yellow-300');
                            return; // forEach: dieser Drop ist erledigt
                        }
                    }
                    give(d.id, 1);
                });
            }

            if (window.CompanionSystem && typeof window.CompanionSystem.getStage3PerkBonus === 'function') {
                const extraStage3 = window.CompanionSystem.getStage3PerkBonus('extra_loot', Game.state);
                const extraMastery = (typeof window.CompanionSystem.getMasteryBonus === 'function')
                    ? window.CompanionSystem.getMasteryBonus('extra_loot', Game.state)
                    : 0;
                const extraChance = extraStage3 + extraMastery;
                if (extraChance > 0 && Math.random() < extraChance) {
                    const bonusPool = ['junk_metal', 'screws', 'adhesive', 'cloth'];
                    const pick = bonusPool[Math.floor(Math.random() * bonusPool.length)];
                    if (Game.items && Game.items[pick] && typeof Game.addToInventory === 'function') {
                        Game.addToInventory(pick, 1);
                        this.log(`🐕 Rex erschnüffelt Bonus-Material: 1× ${Game.items[pick].name}!`, 'text-cyan-300 font-bold');
                    }
                }
            }

            let mobId = (this.enemy && this.enemy.id) ? this.enemy.id : null;
            if(!mobId && typeof Game.monsters === 'object' && Game.monsters !== null) {
                const cleanName = enemyName.replace(/Legendäre /g, '').replace(/Legendärer /g, '');
                for(let k in Game.monsters) {
                    if(Game.monsters[k] && Game.monsters[k].name === cleanName) {
                        mobId = k;
                        break;
                    }
                }
            }
            
            if (window.BestiaryMastery && Game.state) {
                const rec = window.BestiaryMastery.recordKill(this.enemy, Game.state);
                if (!mobId && rec.id) mobId = rec.id;
                if (rec.unlockedTier) {
                    const t = rec.unlockedTier;
                    const msg = `🏆 BESTIARIUM ${t.label} (${enemyName}): +${t.dmgPct}% DMG${t.critPct ? `, +${t.critPct}% KRIT` : ''}!`;
                    this.log(msg, 'text-cyan-300 font-bold');
                    if (typeof UI !== 'undefined' && typeof UI.log === 'function') UI.log(msg, 'text-cyan-300 font-bold');
                }
            }

            if(mobId && typeof Game.updateQuestProgress === 'function') {
                Game.updateQuestProgress('kill', mobId, 1);
                Game.updateQuestProgress('kill_with_companion', mobId, 1);
            }
            if (window.BountyBoard && typeof window.BountyBoard.onKill === 'function') {
                window.BountyBoard.onKill(mobId, this.enemy);
            }
            if (window.BountyBoard && typeof window.BountyBoard.onDailyProgress === 'function') {
                window.BountyBoard.onDailyProgress('kills', 1);
                if (this.enemy && this.enemy.isBoss) window.BountyBoard.onDailyProgress('boss_kill', 1);
            }
            if (window.CityReputation && typeof window.CityReputation.onFactionOpProgress === 'function' && Game.state) {
                window.CityReputation.onFactionOpProgress('escort', 1, Game.state);
                if (['raider', 'protectron', 'superMutant', 'ghoul'].includes(mobId) || (Game.state.dungeonLevel || 0) > 0) {
                    window.CityReputation.onFactionOpProgress('sabotage', 1, Game.state);
                }
            }
            if (this.enemy && this.enemy.isBoss && Game.state) {
                if (!Game.state.statsLog) Game.state.statsLog = {};
                Game.state.statsLog.bossesKilled = (Number(Game.state.statsLog.bossesKilled) || 0) + 1;
                if (this.enemy.isApexBoss) {
                    Game.state.statsLog.apexKilled = (Number(Game.state.statsLog.apexKilled) || 0) + 1;
                    if (window.WastelandChronicle) {
                        window.WastelandChronicle.record(Game.state, '👑', `Apex-Weltboss besiegt: ${enemyName}`);
                    }
                    if (typeof Game.updateQuestProgress === 'function') {
                        Game.updateQuestProgress('apex_kill', this.enemy.apexId || 'any', 1);
                    }
                    if (typeof window.WastelandApex !== 'undefined' && typeof window.WastelandApex.onBossDefeated === 'function') {
                        window.WastelandApex.onBossDefeated(this.enemy);
                    }
                } else if (this.enemy.isGhostBoss) {
                    if (window.WastelandChronicle) {
                        window.WastelandChronicle.record(Game.state, '☢️', `Geisterstadt-Boss besiegt: ${enemyName}`);
                    }
                    Game.state._ghostBossLvl = Game.state.lvl;
                    if (typeof Game.safeGiveItem === 'function') {
                        Game.safeGiveItem('nuclear_mat', 2);
                        Game.safeGiveItem('fusion_core', 1);
                        if (!Game.state._ghostBossUnique) {
                            Game.state._ghostBossUnique = true;
                            Game.safeGiveItem('unique_reaktor_plasma', 1);
                            this.log('🌟 UNIKAT ERBEUTET: Grüner Zorn ★ (Plasmagewehr)!', 'text-yellow-300 font-bold');
                        }
                    }
                    this.log('☢️ GEISTERSTADT-BOSS BESIEGT! +2× Nukleares Material & +1× Fusionskern!', 'text-purple-300 font-bold');
                    if (typeof Game.updateQuestProgress === 'function') {
                        Game.updateQuestProgress('ghost_action', 'boss', 1);
                    }
                } else {
                    Game.state.dungeonBossDefeated = true;
                    if (window.WastelandChronicle) {
                        window.WastelandChronicle.record(Game.state, '☠️', `Endboss besiegt: ${enemyName}`);
                    }
                    this.log('☠️ BOSS BESIEGT! Die End-Tresor-Truhe (X) ist jetzt frei!', 'text-yellow-300 font-bold');
                    if (typeof Game.updateQuestProgress === 'function') {
                        Game.updateQuestProgress('dungeon_boss', 'any', 1);
                        if (this.enemy.bossDungeonType) {
                            Game.updateQuestProgress('dungeon_boss', this.enemy.bossDungeonType, 1);
                        }
                    }
                    if (this.enemy.bossDungeonType === 'vault00') {
                        this.log('👑 OVERSEER PRIME BESIEGT! Öffne jetzt die Tresor-Truhe (X) für den Sub-Rail-Kern!', 'text-yellow-300 font-bold animate-pulse');
                    } else if (this.enemy.bossDungeonType && String(this.enemy.bossDungeonType).startsWith('vault')) {
                        this.log('🚅 VAULT-BOSS BESIEGT! Öffne die Tresor-Truhe (X), um deine Kampagnen-Entscheidung zu treffen!', 'text-cyan-300 font-bold');
                    }
                }
            }

            if(Game.state) {
                if(isNaN(Game.state.kills)) Game.state.kills = 0;
                Game.state.kills++;
            }

            if (wasLegendary && typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                const luc = (typeof Game !== 'undefined' && typeof Game.getStat === 'function') ? (Game.getStat('LUC') || 5) : 5;
                const chance = Math.min(0.65, 0.40 + Math.max(0, luc - 5) * 0.03);
                if (Math.random() < chance) {
                    triggerLegendaryDice = true;
                    this.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
                    if (typeof UI.log === 'function') {
                        UI.log("★ LEGENDÄRE BEUTE-CHANCE! Würfle um starken Loot!", "text-yellow-400 font-bold animate-pulse");
                    }
                }
            }

            if(typeof Game.saveGame === 'function') Game.saveGame();
            if(typeof this.render === 'function') this.render();

        } catch (err) {
            console.error("Combat Win Error gesichert:", err);
            this.log("Systemfehler behoben.", "text-gray-500");
        } finally {
            setTimeout(() => {
                if(Game.state) Game.state.enemy = null;
                this.enemy = null;
                this.ended = false;
                if (arenaEnemySnapshot && window.WastelandArena?.onWaveWin) {
                    window.WastelandArena.onWaveWin(Game, arenaEnemySnapshot);
                } else if (triggerLegendaryDice && typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
                    UI.startMinigame('dice', () => {
                        if (typeof UI.switchView === 'function') UI.switchView('map');
                    });
                } else if(typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                    UI.switchView('map');
                }
            }, 1500);
        }
    },

    flee: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const staleEnemyTurn = this.turn === 'enemy' && this._enemyTurnStartedAt > 0 && (Date.now() - this._enemyTurnStartedAt > 4000);
        if (staleEnemyTurn) this.turn = 'player';
        if (this.ended || !this.enemy || this.turn !== 'player') return;
        this.repairState(); // Auch bei der Flucht aufräumen
        const guaranteed = Boolean(this.enemy._vatsDebuffs && this.enemy._vatsDebuffs.guaranteedFlee);
        const agiStat = (typeof Game.getStat === 'function') ? Game.getStat('AGI') : 5;
        const fleeChance = Math.max(0.35, Math.min(0.90, 0.50 + ((agiStat - 5) * 0.03)));
        if(guaranteed || Math.random() < fleeChance) {
            const wasArena = Boolean(this.enemy && this.enemy.isArenaEnemy);
            this.ended = true;
            this.turn = 'ended';
            if (this._enemyTurnTimer) { clearTimeout(this._enemyTurnTimer); this._enemyTurnTimer = null; }
            this.log("Flucht gelungen!", 'text-green-400');
            this.triggerFeedback('dodge'); 
            setTimeout(() => {
                if(Game.state) Game.state.enemy = null;
                this.enemy = null;
                this.ended = false;
                if (wasArena && window.WastelandArena?.abort) {
                    window.WastelandArena.abort(Game);
                    if (typeof UI?.openWastelandArena === 'function') { UI.openWastelandArena(); return; }
                }
                if(typeof UI.switchView === 'function') UI.switchView('map');
            }, 800);
        } else {
            this.log("Flucht fehlgeschlagen!", 'text-red-500');
            this.turn = 'enemy';
            this._enemyTurnStartedAt = Date.now();
            this.render();
            if (this._enemyTurnTimer) clearTimeout(this._enemyTurnTimer);
            this._enemyTurnTimer = setTimeout(() => { this._enemyTurnTimer = null; this.enemyTurn(); }, 800);
        }
    }
};
