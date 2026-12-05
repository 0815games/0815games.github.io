// LABOR: bewusste Neu-Bindung der lokalen Truppidentität bei einem geschützten
// Weltwechsel. Keine Autorisierung und keine Absicherung anderer Tabs/Timer.
// Der Aufrufer muss Eingabe- UND Speichersperre während des gesamten Wechsels
// halten. Fehler nach Installation bleiben gesperrt und müssen separat
// behandelt werden; dieses Modul versucht keinen automatischen Rollback.
import {createTeamNetworkIdentity} from './team-network-identity.mjs';

export async function createTeamSwapIdentity({network,getState,isLocked,crypto}) {
    if (!network || typeof getState!=='function' || typeof isLocked!=='function') throw new Error('Weltwechsel-Identität unvollständig.');
    let identity=await createTeamNetworkIdentity(network,getState,crypto),busy=false,invalid=false,generation=0;
    const check=()=>{if(busy||invalid)throw new Error('Weltwechsel-Identität nicht verfügbar.');identity.check();};
    return Object.freeze({
        check,
        capture(){check();const captured=generation;return ()=>{check();if(generation!==captured)throw new Error('Weltwechsel während Truppaufruf.');};},
        getIdentity(){check();return identity.getIdentity();},
        async install(install,...args){
            if(typeof install!=='function')throw new Error('Weltinstallation fehlt.');
            check();if(isLocked()!==true)throw new Error('Weltwechsel ohne Sperre verweigert.');
            const old=getState(),uid=network.myId,session=network.sessionId,user=network.auth?.currentUser;
            const slot=old?.saveSlot,name=old?.playerName;
            busy=true;generation++;
            try {
                await install(...args);
                const next=getState();
                if(isLocked()!==true || !next || next===old || next.saveSlot!==slot || next.playerName!==name || next.isGameOver ||
                    network.myId!==uid || network.sessionId!==session || network.auth?.currentUser!==user)
                    throw new Error('Identität bei Weltwechsel geändert.');
                const bound=await createTeamNetworkIdentity(network,getState,crypto);
                if(isLocked()!==true || getState()!==next || network.myId!==uid || network.sessionId!==session || network.auth?.currentUser!==user ||
                    next.saveSlot!==slot || next.playerName!==name || next.isGameOver) throw new Error('Identität bei Weltwechsel geändert.');
                bound.check();identity=bound;
            } catch(error) {invalid=true;throw error;} finally {busy=false;}
        }
    });
}
