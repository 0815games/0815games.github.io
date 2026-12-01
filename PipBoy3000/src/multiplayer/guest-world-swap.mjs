// Laufzeit-Wechsel für den Spielkern. Noch NICHT für Spieler freigegeben:
// Hostdaten, Weltaktionen, Tabs, Reload, Timer und Autorisierung brauchen ein
// vollständiges Netzwerkprotokoll. Während beider Installationen muss eine
// externe Eingabe- und Speichersperre gehalten werden.
import {captureHome} from './guest-save.mjs';

// Nur diese Weltfelder kommen vom Gastgeber; Inventar/Account/Charakterdaten
// des Gastgebers dürfen nicht den Gast überschreiben. Diese Liste ist kein
// vollständiges Schema für beliebige künftige Spielfelder.
const WORLD_FIELDS = Object.freeze([
    'worldSeed','sector','startSector','worldPOIs','currentMap','explored',
    'visitedSectors','discoveredPOIs','hiddenItems','radClouds','zone','cooldowns',
    'dungeonLevel','dungeonType','savedPosition','sectorExploredCache'
]);
const copy = v => JSON.parse(JSON.stringify(v));
const object = v => !!v && typeof v === 'object' && !Array.isArray(v);

export function createGuestWorldSwap(game, worldGen, isLocked) {
    if (!game || !worldGen || typeof worldGen.setSeed !== 'function' || typeof isLocked !== 'function' ||
        !Number.isInteger(game.MAP_W) || !Number.isInteger(game.MAP_H) || !Number.isInteger(game.WORLD_W) || !Number.isInteger(game.WORLD_H))
        throw new Error('Weltadapter unvollständig.');
    let homeCache=null, phase='home';
    const locked=()=>{if (!isLocked()) throw new Error('Weltwechsel ohne Sperre verweigert.');};
    const coord=(p,w,h)=>object(p) && Number.isInteger(p.x) && p.x>=0 && p.x<w && Number.isInteger(p.y) && p.y>=0 && p.y<h;
    const mapValid=map=>Array.isArray(map) && map.length===game.MAP_H && map.every(row=>
        Array.isArray(row) && row.length===game.MAP_W && row.every(tile=>typeof tile==='string' && tile.length===1));
    const checkCache=cache=>{
        if (!object(cache) || Object.keys(cache).length>game.WORLD_W*game.WORLD_H) throw new Error('Ungültiger Kartenspeicher.');
        for (const [key,value] of Object.entries(cache)) {
            const match=/^(0|[1-9]\d*),(0|[1-9]\d*)$/.exec(key);
            if (!match || +match[1]>=game.WORLD_W || +match[2]>=game.WORLD_H || !object(value) ||
                typeof value.biome!=='string' || value.biome.length>40 || !mapValid(value.layout))
                throw new Error('Ungültiger Kartenspeicher.');
        }
    };
    const validate=(state,cache)=>{
        if (!object(state) || !Number.isSafeInteger(state.worldSeed) || state.worldSeed<=0 ||
            !coord(state.sector,game.WORLD_W,game.WORLD_H) || !coord(state.player,game.MAP_W,game.MAP_H) ||
            !mapValid(state.currentMap) || state.view!=='map' || state.dungeonLevel || state.inDialog || state.enemy || state.isGameOver)
            throw new Error('Weltzustand für Wechsel nicht geeignet.');
        checkCache(cache);
        const current=cache[`${state.sector.x},${state.sector.y}`];
        if (!current || JSON.stringify(current.layout)!==JSON.stringify(state.currentMap))
            throw new Error('Sektorkarte stimmt nicht mit Kartenspeicher überein.');
    };
    const redraw=()=>{
        worldGen.setSeed(game.state.worldSeed);
        if (typeof game.renderStaticMap==='function') game.renderStaticMap();
        if (typeof game.draw==='function') game.draw();
    };
    return Object.freeze({
        installGuest(host,home) {
            locked();
            if (phase!=='home') throw new Error('Weltwechsel bereits gestartet.');
            // Alles vor der ersten Mutation prüfen/kopieren. Der reale
            // Kartenspeicher liegt außerhalb von Game.state und muss separat
            // gesichert werden; currentMap zeigt auf dessen Sektor-Layout.
            validate(game.state,game.worldData);
            if (!host || !object(host.state)) throw new Error('Gastgeberwelt fehlt.');
            validate(host.state,host.worldData);
            const original=captureHome(home);
            if (JSON.stringify(original)!==JSON.stringify(game.state)) throw new Error('Heimatstand hat sich geändert.');
            const cache=copy(host.worldData), replacement=copy(original);
            for (const key of WORLD_FIELDS) {
                delete replacement[key];
                if (Object.hasOwn(host.state,key) && host.state[key]!==undefined) replacement[key]=copy(host.state[key]);
            }
            // Position ist eine Welteigenschaft für den Eintritt, nicht die
            // Identität oder das Inventar des Gastgebers.
            replacement.player=copy(host.state.player);
            // Lagerinventare sind weder geteilt noch für einen Transfer
            // autorisiert. Bis zu einem atomaren Lagerprotokoll nicht kopieren.
            replacement.camp=null; replacement.savedCampStorage=null; replacement.savedCampLevel=null;
            replacement.currentMap=cache[`${replacement.sector.x},${replacement.sector.y}`].layout;
            homeCache=copy(game.worldData);
            phase='installing';
            game.worldData=cache; game.state=replacement;
            redraw(); phase='guest';
        },
        installHome(restored) {
            locked();
            if (!homeCache || !['guest','installing','restoring'].includes(phase)) throw new Error('Heimat-Kartenspeicher fehlt.');
            const state=captureHome(restored), cache=copy(homeCache);
            validate(state,cache);
            state.currentMap=cache[`${state.sector.x},${state.sector.y}`].layout;
            phase='restoring'; game.worldData=cache; game.state=state;
            redraw(); phase='home'; homeCache=null;
        },
        getPhase:()=>phase
    });
}
