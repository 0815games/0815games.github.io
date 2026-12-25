// Experimenteller Sektoraustausch; noch nicht in den Spielfluss eingebunden.
// Nur ein kurzlebiger Ausschnitt des aktuellen Sektors, keine Weltänderungen,
// kein exklusiver Aktionskanal und keine sichere Gastfreigabe.
export function createTeamSectorClient(network,getState,other,serverNow,getWorldData) {
    const uid=network?.myId, session=network?.sessionId, origin=getState?.();
    const id=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x);
    if (!id(uid) || !id(other) || uid===other || typeof session!=='string' || !session || !origin || typeof serverNow!=='function' || typeof getWorldData!=='function')
        throw new Error('Ungültige Sektorverbindung.');
    const [a,b]=[uid,other].sort(), path=`experimentalTeamSector/${a}/${b}`;
    const check=()=>{
        if (!network.db || !network.active || network.myId!==uid || network.sessionId!==session ||
            network.auth?.currentUser?.uid!==uid || getState()!==origin || origin.isGameOver)
            throw new Error('Sitzung oder Charakter geändert.');
    };
    const validate=(p,now,until)=>{
        const integer=(v,max)=>Number.isInteger(v) && v>=0 && v<max;
        if (!p || typeof p!=='object' || Array.isArray(p) || Object.keys(p).sort().join(',')!=='biome,map,sectorX,sectorY,seed,until,updatedAt,x,y' ||
            !['wasteland','forest','swamp','desert','mountain','city','jungle','glassed_crater','flooded_valley'].includes(p.biome) || typeof p.map!=='string' || p.map.length!==2500 || !Number.isSafeInteger(p.seed) || p.seed<=0 ||
            !integer(p.x,50) || !integer(p.y,50) || !integer(p.sectorX,10) || !integer(p.sectorY,10) ||
            !Number.isSafeInteger(p.until) || p.until!==until || !Number.isSafeInteger(p.updatedAt) ||
            !Number.isFinite(now) || p.until<=now || p.updatedAt<=now-30000 || p.updatedAt>now+30000)
            throw new Error('Sektorstand ungültig oder abgelaufen.');
    };
    return Object.freeze({
        async publish(until) {
            check(); const state=getState(), now=await serverNow(); check();
            if (state.view!=='map' || state.inDialog || state.enemy || state.dungeonLevel ||
                !Array.isArray(state.currentMap) || state.currentMap.length!==50 ||
                state.currentMap.some(row=>!Array.isArray(row) || row.length!==50 || row.some(tile=>typeof tile!=='string' || tile.length!==1)))
                throw new Error('Gastgeber muss auf der freien Karte stehen.');
            const payload={biome:getWorldData()?.[`${state.sector?.x},${state.sector?.y}`]?.biome,map:state.currentMap.map(row=>row.join('')).join(''),seed:state.worldSeed,x:state.player?.x,y:state.player?.y,
                sectorX:state.sector?.x,sectorY:state.sector?.y,updatedAt:Math.floor(now),until};
            validate(payload,now,until); check();
            const write=network.db.ref(path).set({session,payload});
            if (!write || typeof write.then!=='function') throw new Error('Serverbestätigung fehlt.');
            await write; check();
        },
        async load(until) {
            check(); const snapshot=await network.db.ref(`${path}/payload`).once('value'); check();
            const payload=snapshot.val(), now=await serverNow(); check(); validate(payload,now,until);
            const map=Array.from({length:50},(_,y)=>payload.map.slice(y*50,(y+1)*50).split(''));
            const sector={x:payload.sectorX,y:payload.sectorY}, key=`${sector.x},${sector.y}`;
            return {state:{worldSeed:payload.seed,sector,player:{x:payload.x,y:payload.y},currentMap:map,view:'map',
                explored:{},visitedSectors:[key],inDialog:false,isGameOver:false},worldData:{[key]:{layout:map,biome:payload.biome}}};
        }
    });
}
