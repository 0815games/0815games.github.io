// Experimentelle lokale Identitätsbindung für den Trupp-Vorgangsspeicher.
// Kein Authentifizierungsnachweis und nicht im Spiel aktiviert. Nach Reload
// erzeugt der reguläre Login derzeit eine NEUE Netzwerk-Session; ein altes
// Journal darf damit nicht automatisch erneut gesendet werden.
export async function createTeamNetworkIdentity(network,getState,crypto=globalThis.crypto) {
    if (!network || typeof getState!=='function' || !crypto?.subtle || typeof crypto.subtle.digest!=='function')
        throw new Error('Trupp-Identität unvollständig.');
    const uid=network.myId, session=network.sessionId, state=getState(), slot=state?.saveSlot, name=state?.playerName;
    const validUid=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
    if (!validUid(uid) || typeof session!=='string' || !session || session.length>256 || !state || state.isGameOver ||
        !Number.isInteger(slot) || slot<0 || slot>4 || typeof name!=='string' || !name || name.length>80)
        throw new Error('Ungültige Trupp-Sitzung.');
    const check=()=>{
        if (!network.db || !network.active || network.sessionLost || network.myId!==uid || network.sessionId!==session ||
            network.auth?.currentUser?.uid!==uid || getState()!==state || state.isGameOver || state.saveSlot!==slot || state.playerName!==name)
            throw new Error('Sitzung oder Charakter geändert.');
    };
    check();
    // Kontextspezifisch und eindeutig serialisiert; die eigentliche Session
    // wird nicht im lokalen Vorgangsjournal gespeichert. Kein Ersatz für
    // serverseitige Prüfung, keine Übernahme alter Sitzungen nach Reload.
    const bytes=new TextEncoder().encode(JSON.stringify(['pipboy-team-outbox-v1',uid,session,slot,name]));
    const digest=await crypto.subtle.digest('SHA-256',bytes);check();
    if (!(digest instanceof ArrayBuffer) || digest.byteLength!==32) throw new Error('Sitzungs-Fingerabdruck ungültig.');
    const sessionTag=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
    return Object.freeze({getIdentity(){check();return Object.freeze({account:uid,sessionTag});},check});
}
