// LAUFLABOR: nicht im Spiel eingebunden und keine Sicherheitsgrenze. Dieser
// Controller ist KEINE allgemeine Aktionssperre: UI, Timer, andere Game-Aufrufe,
// Saves und mehrere Tabs müssen vor einem echten Lauf-Test separat gesichert
// werden. Er umgeht Game.move absichtlich, da dieses Kampf, Loot, Events und
// Sektorwechsel auslösen kann. Kein clientseitiger Positionswert ist vertrauenswürdig.
const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const range=(x,max)=>Number.isInteger(x) && x>=0 && x<max;
const WALKABLE=new Set(['.',',','_',';', '"','=','+']);

export function createTeamWalkOnly({game,isCurrent,isInputLocked,onMove,onBoundary}) {
    if (!game || !Number.isInteger(game.MAP_W) || game.MAP_W<1 || !Number.isInteger(game.MAP_H) || game.MAP_H<1 ||
        [isCurrent,isInputLocked,onMove].some(fn=>typeof fn!=='function') || (onBoundary!==undefined && typeof onBoundary!=='function')) throw new Error('Laufcontroller unvollständig.');
    let phase='new',state=null,map=null,player=null,sector=null,sectorX=null,sectorY=null,worldSeed=null;
    const valid=()=>{
        if (isCurrent()!==true || isInputLocked()!==false || game.state!==state || !object(state) || state.player!==player ||
            state.currentMap!==map || state.sector!==sector || sector.x!==sectorX || sector.y!==sectorY || state.worldSeed!==worldSeed ||
            state.view!=='map' || state.isGameOver || state.inDialog || state.enemy || state.dungeonLevel ||
            !range(player.x,game.MAP_W) || !range(player.y,game.MAP_H)) throw new Error('Laufmodus nicht mehr sicher.');
    };
    return Object.freeze({
        getPhase:()=>phase,
        start(){
            if (phase!=='new') throw new Error('Laufmodus bereits gestartet.');
            state=game.state;map=state?.currentMap;player=state?.player;sector=state?.sector;
            try {
                if (!object(player) || !object(sector) || !Array.isArray(map) || map.length!==game.MAP_H ||
                    !map.every(row=>Array.isArray(row) && row.length===game.MAP_W && row.every(tile=>typeof tile==='string' && tile.length===1)))
                    throw new Error('Ungültige Laufkarte.');
                if (!Number.isInteger(sector.x) || !Number.isInteger(sector.y) || !Number.isSafeInteger(state.worldSeed) || state.worldSeed<=0)
                    throw new Error('Ungültige Laufwelt.');
                sectorX=sector.x;sectorY=sector.y;worldSeed=state.worldSeed;
                valid();phase='active';
            } catch(error) {phase='failed';throw error;}
        },
        move(dx,dy){
            if (phase!=='active') throw new Error('Laufmodus nicht aktiv.');
            try {
                valid();
                if (!Number.isInteger(dx) || !Number.isInteger(dy) || Math.abs(dx)+Math.abs(dy)!==1)
                    throw new Error('Ungültige Laufrichtung.');
                const x=player.x+dx,y=player.y+dy;
                if (!range(x,game.MAP_W) || !range(y,game.MAP_H)) {
                    // Kein Kartenwechsel: der Adapter darf lediglich eine
                    // Anfrage anstoßen. Eine Promise ist keine Bestätigung.
                    if(onBoundary){const notified=onBoundary({dx,dy,sectorX:sector.x,sectorY:sector.y});
                        if(notified && typeof notified.then==='function'){Promise.resolve(notified).catch(()=>{});throw Error('Sektoranfrage muss synchron eingeleitet werden.');}}
                    return false;
                }
                // Ausdrückliche Positivliste: Gebäude, Wasser, Monster, Türen,
                // Kisten und unbekannte Felder lösen niemals Interaktionen aus.
                if (!Array.isArray(map[y]) || !WALKABLE.has(map[y][x])) return false;
                player.x=x;player.y=y;
                player.rot=dx===1?Math.PI/2:dx===-1?-Math.PI/2:dy===1?Math.PI:0;
                // Nur synchrone Anzeige/Benachrichtigung. Dies bestätigt KEINEN
                // Serverwrite und ersetzt nicht das Positions-/Heartbeatprotokoll.
                const result=onMove({x,y,sectorX:sector.x,sectorY:sector.y});
                if (result && typeof result.then==='function') {
                    // Das bereits gestartete Promise ist nicht abgebrochen.
                    Promise.resolve(result).catch(()=>{});
                    throw new Error('Laufanzeige muss synchron sein.');
                }
                return true;
            } catch(error) {phase='failed';throw error;}
        },
        stop(){if (phase!=='active' && phase!=='failed') throw new Error('Laufmodus nicht aktiv.');phase='closed';}
    });
}
