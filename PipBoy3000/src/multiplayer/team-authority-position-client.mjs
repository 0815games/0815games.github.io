// LABOR-Adapter zwischen generationsgebundenem Positionsdienst und bestehendem
// Tracker. Kein Transport, kein Spielfeature. nextSequence muss für Account,
// Sitzung und Trupp generationstreu und tabübergreifend atomar sein; nach
// Speicherverlust darf er nicht still neu bei 1 beginnen. Eine solche dauerhafte
// Sequenzquelle und produktive Auth/Transport sind noch nicht implementiert.
const id=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const coord=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
export function createAuthorityPositionClient({teamId,getState,isCurrent,nextSequence,publishPosition,readOther,clock=Date.now}) {
    if (!id(teamId) || [getState,isCurrent,nextSequence,publishPosition,readOther,clock].some(x=>typeof x!=='function'))
        throw new Error('Positionsadapter unvollständig.');
    const state=getState();
    if (!record(state)) throw new Error('Spielzustand fehlt.');
    let inFlight=false,lastPeer=null;
    const check=()=>{if(isCurrent()!==true || getState()!==state || state.isGameOver) throw new Error('Sitzung oder Charakter geändert.');};
    return Object.freeze({
        isCurrent(){try {check();return true;} catch {return false;}},
        async publish(){
            check();if(inFlight) throw new Error('Positionsaufruf bereits aktiv.');inFlight=true;
            try {
                const sequence=await nextSequence(teamId);check();
                if (!Number.isSafeInteger(sequence) || sequence<1) throw new Error('Positionsfolge nicht bestätigt.');
                if (state.view!=='map' || state.dungeonLevel || state.inDialog || state.enemy) throw new Error('Position nur auf der freien Karte.');
                const input={teamId,sequence,x:state.player?.x,y:state.player?.y,sectorX:state.sector?.x,sectorY:state.sector?.y};
                if (!coord(input.x,50) || !coord(input.y,50) || !coord(input.sectorX,10) || !coord(input.sectorY,10))
                    throw new Error('Truppposition ungültig.');
                const result=await publishPosition(input);check();
                if (!record(result) || result.teamId!==teamId || result.sequence!==sequence) throw new Error('Positionsbestätigung fehlt.');
            } finally {inFlight=false;}
        },
        async read(){
            check();const start=clock();
            if (!Number.isFinite(start)) throw new Error('Positionsuhr ungültig.');
            const result=await readOther(teamId);check();const end=clock();
            if (!Number.isFinite(end) || end<start) throw new Error('Positionsuhr ungültig.');
            if (result===null) return null;
            if (!record(result) || result.teamId!==teamId || !coord(result.x,50) || !coord(result.y,50) ||
                !coord(result.sectorX,10) || !coord(result.sectorY,10) || !Number.isSafeInteger(result.sequence) || result.sequence<1 ||
                !Number.isFinite(result.validForMs) || result.validForMs<=0 || result.validForMs>15000)
                throw new Error('Truppposition ungültig.');
            if (lastPeer && (result.sequence<lastPeer.sequence || (result.sequence===lastPeer.sequence &&
                (result.x!==lastPeer.x || result.y!==lastPeer.y || result.sectorX!==lastPeer.sectorX || result.sectorY!==lastPeer.sectorY))))
                throw new Error('Veraltete oder widersprüchliche Truppposition.');
            lastPeer={sequence:result.sequence,x:result.x,y:result.y,sectorX:result.sectorX,sectorY:result.sectorY};
            // Serverlaufzeit ist schon beim Abschicken gemessen. Die gesamte
            // Roundtrip-Dauer konservativ abziehen; langsame Antworten dürfen
            // alte Positionen nicht länger anzeigen als vom Server erlaubt.
            const validForMs=Math.min(10000,Math.max(0,result.validForMs-(end-start)));
            if (validForMs===0) return null;
            return Object.freeze({x:result.x,y:result.y,sectorX:result.sectorX,sectorY:result.sectorY,validForMs});
        }
    });
}
