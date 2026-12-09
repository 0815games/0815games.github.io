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
            const old=getState(),uid=network.myId,session=network.sessionId;
            const slot=old?.saveSlot,name=old?.playerName;
            busy=true;generation++;
            try {
                await install(...args);
                const next=getState();
                const reasons=[];
                if(isLocked()!==true) reasons.push('lock');
                if(!next) reasons.push('stateMissing');
                if(next===old) reasons.push('sameState');
                if(next?.saveSlot!==slot) reasons.push('saveSlot');
                if(next?.playerName!==name) reasons.push('playerName');
                if(next?.isGameOver) reasons.push('gameOver');
                if(network.myId!==uid) reasons.push('myId');
                if(network.sessionId!==session) reasons.push('sessionId');
                if(network.auth?.currentUser?.uid!==uid) reasons.push('authUid');
                if(reasons.length) throw new Error(`Identität bei Weltwechsel geändert (${reasons.join(', ')}).`);
                const bound=await createTeamNetworkIdentity(network,getState,crypto);
                const postReasons=[];
                if(isLocked()!==true) postReasons.push('lock');
                if(getState()!==next) postReasons.push('stateReplaced');
                if(network.myId!==uid) postReasons.push('myId');
                if(network.sessionId!==session) postReasons.push('sessionId');
                if(network.auth?.currentUser?.uid!==uid) postReasons.push('authUid');
                if(next.saveSlot!==slot) postReasons.push('saveSlot');
                if(next.playerName!==name) postReasons.push('playerName');
                if(next.isGameOver) postReasons.push('gameOver');
                if(postReasons.length) throw new Error(`Identität bei Weltwechsel geändert (${postReasons.join(', ')}).`);
                bound.check();identity=bound;
            } catch(error) {invalid=true;throw error;} finally {busy=false;}
        }
    });
}
