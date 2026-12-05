// Experimentelle Anzeige, keine Autorisierung für Aktionen und nicht aktiviert.
export function createTeamPositionClient(network,getState,other,serverNow,until) {
    const uid=network?.myId, session=network?.sessionId, state=getState?.();
    const id=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x);
    if (!id(uid) || !id(other) || uid===other || typeof session!=='string' || !session || !state ||
        typeof serverNow!=='function' || !Number.isSafeInteger(until)) throw new Error('Ungültige Truppposition.');
    const [a,b]=[uid,other].sort(), path=`experimentalTeamPosition/${a}/${b}`;
    const check=()=>{
        if (!network.db || !network.active || network.myId!==uid || network.sessionId!==session ||
            network.auth?.currentUser?.uid!==uid || getState()!==state || state.isGameOver)
            throw new Error('Sitzung oder Charakter geändert.');
    };
    const validate=(p,now)=>{
        const range=(n,max)=>Number.isInteger(n) && n>=0 && n<max;
        if (!p || typeof p!=='object' || Array.isArray(p) || Object.keys(p).sort().join(',')!=='sectorX,sectorY,until,updatedAt,x,y' ||
            !range(p.x,50) || !range(p.y,50) || !range(p.sectorX,10) || !range(p.sectorY,10) || p.until!==until ||
            !Number.isSafeInteger(p.updatedAt) || !Number.isFinite(now) || p.until<=now || p.updatedAt<=now-15000 || p.updatedAt>now+15000)
            throw new Error('Truppposition ungültig oder abgelaufen.');
    };
    return Object.freeze({
        isCurrent(){try {check();return true;} catch {return false;}},
        async publish(){
            check(); const now=await serverNow(); check();
            if (state.view!=='map' || state.dungeonLevel || state.inDialog || state.enemy) throw new Error('Position nur auf der freien Karte.');
            const payload={x:state.player?.x,y:state.player?.y,sectorX:state.sector?.x,sectorY:state.sector?.y,updatedAt:Math.floor(now),until};
            validate(payload,now); const op=network.db.ref(`${path}/${uid}`).set({session,payload});
            if (!op || typeof op.then!=='function') throw new Error('Serverbestätigung fehlt.');
            await op; check();
        },
        async read(){
            check(); const snap=await network.db.ref(`${path}/${other}/payload`).once('value'); check();
            const payload=snap.val(); if (payload===null) return null;
            const now=await serverNow(); check(); validate(payload,now);
            return Object.freeze({...payload,validForMs:Math.max(0,Math.min(10000,15000-(now-payload.updatedAt),until-now))});
        }
    });
}

// Ein Poll gleichzeitig; nach Fehlern wird der angezeigte Punkt entfernt.
// Kein laufender Promise kann nach stop() eine alte Position wieder anzeigen.
export function createTeamPositionTracker(client,getState,clock=Date.now) {
    if (!client || typeof client.publish!=='function' || typeof client.read!=='function' || typeof client.isCurrent!=='function' ||
        typeof getState!=='function' || typeof clock!=='function') throw new Error('Positionsanzeige unvollständig.');
    let active=false, generation=0, busy=false, seen=null, receivedAt=0;
    return Object.freeze({
        start(){if(active) throw new Error('Positionsanzeige bereits aktiv.');active=true;generation++;},
        stop(){active=false;generation++;seen=null;},
        isActive(){return active;},
        async refresh(){
            if (!active || busy) return false;
            busy=true; const run=generation;
            try {
                await client.publish(); const position=await client.read();
                if (!active || generation!==run || !client.isCurrent()) return false;
                seen=position; receivedAt=clock(); return true;
            } catch(error) {
                if (active && generation===run) seen=null;
                throw error;
            } finally {busy=false;}
        },
        getVisible(){
            if (!active || !seen || !client.isCurrent() || !Number.isFinite(receivedAt)) return null;
            const elapsed=clock()-receivedAt, state=getState();
            if (!Number.isFinite(elapsed) || elapsed<0 || !Number.isFinite(seen.validForMs) || elapsed>=seen.validForMs || !state || state.view!=='map' || state.dungeonLevel ||
                !state.sector || state.sector.x!==seen.sectorX || state.sector.y!==seen.sectorY) return null;
            return {x:seen.x,y:seen.y};
        }
    });
}
