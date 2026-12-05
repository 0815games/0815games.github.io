// Serverseitiger Spielkatalog aus den kanonischen PipBoy3000-Spieldaten.
// Lädt Items, Monster und Präfixregeln ohne Browser-DOM oder Schreibzugriff.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createCombatLootPolicy} from '../src/multiplayer/shared-combat-loot.mjs';

const DATA_FILES = [
    '../src/data/data_core.js',
    '../src/data/data_items.js',
    '../src/data/data_monsters.js',
];

function loadGameCoreSnippet() {
    const src = readFileSync(new URL('../src/game/game_core.js', import.meta.url), 'utf8');
    const prefixMatch = /lootPrefixes:\s*(\{[\s\S]*?\n    \})/.exec(src);
    const chanceMatch = /lootChances:\s*(\[[\s\S]*?\n    \])/.exec(src);
    if (!prefixMatch || !chanceMatch) throw new Error('Beutepräfixe in game_core.js nicht gefunden.');
    const sandbox = {prefixes: null, chances: null};
    runInNewContext(`prefixes = ${prefixMatch[1]}; chances = ${chanceMatch[1]};`, sandbox);
    return {prefixes: sandbox.prefixes, chances: sandbox.chances};
}

let cachedCatalog = null;

export function getCoopGameCatalog() {
    if (cachedCatalog) return cachedCatalog;
    const sandbox = {window: {GameData: {}}};
    for (const rel of DATA_FILES) {
        runInNewContext(readFileSync(new URL(rel, import.meta.url), 'utf8'), sandbox);
    }
    const items = JSON.parse(JSON.stringify(sandbox.window.GameData.items || {}));
    const monsters = JSON.parse(JSON.stringify(sandbox.window.GameData.monsters || {}));
    const {prefixes, chances} = loadGameCoreSnippet();
    const lootPolicy = createCombatLootPolicy({itemDefs: items, prefixes, chances});
    cachedCatalog = Object.freeze({items, monsters, prefixes, chances, lootPolicy});
    return cachedCatalog;
}

function countItem(inventory, itemId) {
    if (!Array.isArray(inventory)) return 0;
    return inventory.reduce((sum, item) => sum + (item?.id === itemId && Number.isSafeInteger(item.count) && item.count > 0 ? item.count : 0), 0);
}

function buildPlayerProfile(uid, save, items) {
    const inv = Array.isArray(save?.inventory) ? save.inventory : [];
    const maxHp = Math.max(1, Math.min(100000, Number.isSafeInteger(save?.maxHp) ? save.maxHp : 50));
    const hp = Math.max(1, Math.min(maxHp, Number.isSafeInteger(save?.hp) ? save.hp : maxHp));
    const stats = save?.stats && typeof save.stats === 'object' ? save.stats : {};
    const stat = (k, def = 5) => Math.max(0, Math.min(100, Number.isSafeInteger(stats[k]) ? stats[k] : def));
    const weapon = save?.equip?.weapon && typeof save.equip.weapon === 'object' ? save.equip.weapon : null;
    const def = weapon?.id && Object.hasOwn(items, weapon.id) ? items[weapon.id] : null;
    const str = stat('STR', 5);
    const per = stat('PER', 5);
    const agi = stat('AGI', 5);
    const lck = stat('LUC', 5);
    let damage = weapon && Number.isFinite(weapon.dmg) ? weapon.dmg : (def && Number.isFinite(def.dmg) ? def.dmg : 6);
    const mult = weapon?.props && Number.isFinite(weapon.props.dmgMult) ? weapon.props.dmgMult : 1;
    const ranged = !!(weapon?.ammoType || def?.ammoType);
    const ammoId = weapon?.ammoType || def?.ammoType || 'ammo';
    const ammoCost = ranged ? Math.max(1, Math.min(100, Number.isSafeInteger(weapon?.ammoCost || def?.ammoCost) ? (weapon?.ammoCost || def?.ammoCost) : 1)) : 0;
    if (!ranged) damage += Math.max(0, Math.floor(str / 2));
    damage = Math.max(1, Math.min(100000, Math.floor(damage * mult)));
    const bodyArmor = Number.isSafeInteger(save?.equip?.body?.armor) ? save.equip.body.armor : 0;
    const headArmor = Number.isSafeInteger(save?.equip?.head?.armor) ? save.equip.head.armor : 0;
    const armor = Math.max(0, Math.min(100000, bodyArmor + headArmor));
    const v = save?._coopVitals;
    const stimpacks = v && Number.isSafeInteger(v.stimpacks) ? Math.min(100000, v.stimpacks) : Math.min(100000, countItem(inv, 'stimpack'));
    const ammo = v && Number.isSafeInteger(v.ammo) ? Math.min(1000000, v.ammo) : (ranged ? Math.min(1000000, countItem(inv, ammoId)) : 0);
    const heal = Math.max(1, Math.min(100000, 15 + stat('END', 5)));
    const crit = Math.max(0, Math.min(100, 5 + lck));
    const weaponPerk = 0;
    return {uid, hp, maxHp, str, per, agi, armor, damage, ranged, ammo, ammoCost, stimpacks, heal, crit, weaponPerk};
}

export function buildServerEncounter({sectorX, sectorY, hostUid, hostSave, guestUid, guestSave, rng = Math.random, catalog = getCoopGameCatalog()}) {
    const sx = Number.isInteger(sectorX) && sectorX >= 0 && sectorX < 10 ? sectorX : 0;
    const sy = Number.isInteger(sectorY) && sectorY >= 0 && sectorY < 10 ? sectorY : 0;
    const avgLvl = Math.max(1, Math.floor(((Number(hostSave?.lvl) || 1) + (Number(guestSave?.lvl) || 1)) / 2));
    const pool = Object.entries(catalog.monsters).filter(([, m]) =>
        m && typeof m.name === 'string' && Number.isSafeInteger(m.hp) && m.hp >= 1 &&
        Number.isSafeInteger(m.dmg) && m.dmg >= 1 && (Number(m.minLvl) || 1) <= avgLvl + 1
    );
    const chosenEntry = pool.length ? pool[Math.floor(rng() * pool.length) % pool.length] : ['radRoach', {
        name: 'Rad-Kakerlake', hp: 15, dmg: 3, xp: [10, 20], loot: 2, drops: [{id: 'junk_metal', c: 0.6}]
    }];
    const [chosenId, chosen] = chosenEntry;
    const minXp = Array.isArray(chosen.xp) ? Math.max(0, Number(chosen.xp[0]) || 10) : Math.max(0, Number(chosen.xp) || 10);
    const maxXp = Array.isArray(chosen.xp) ? Math.max(minXp, Number(chosen.xp[1]) || minXp) : minXp;
    const xp = [minXp, maxXp];
    const loot = Math.max(0, Math.min(1000000, Number.isSafeInteger(chosen.loot) ? chosen.loot : 0));
    const drops = Array.isArray(chosen.drops)
        ? chosen.drops
            .filter(d => d && typeof d.id === 'string' && (d.id === 'caps' || Object.hasOwn(catalog.items, d.id)) && Number(d.c) >= 0)
            .map(d => ({id: d.id, c: Math.min(1, Math.max(0, Number(d.c)))}))
        : [];
    const enemy = {
        id: String(chosenId).replace(/[^A-Za-z0-9_-]/g, '_'),
        name: String(chosen.name).slice(0, 120),
        hp: Math.max(1, Math.min(1000000, Math.round(chosen.hp * 1.4))),
        dmg: Math.max(0, Math.min(100000, chosen.dmg)),
        xp,
        loot,
        drops
    };
    return {
        sectorX: sx,
        sectorY: sy,
        enemy,
        players: [
            buildPlayerProfile(hostUid, hostSave, catalog.items),
            buildPlayerProfile(guestUid, guestSave, catalog.items)
        ]
    };
}
