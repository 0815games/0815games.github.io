// Experimenteller Client, nicht im Spiel aktiviert. Die relative URL benötigt
// später einen gleich-origin Server/Proxy; GitHub Pages alleine stellt keinen
// Backend-Endpunkt bereit. Ein HTTP-Fehler ist kein Beweis für einen Abbruch.
export function createTeamHttpClient({network,identity,fetcher=globalThis.fetch}) {
    if (!network || !identity || typeof identity.check!=='function' || typeof fetcher!=='function')
        throw new Error('Truppverbindung unvollständig.');
    async function call(kind,payload){
        identity.check();
        // Optionale generationsgebundene Bindung: ein während des
        // Weltwechsels laufender Aufruf darf nach Neu-Bindung nicht gültig
        // aussehen. Ein bereits gestarteter Serverwrite bleibt ungewiss.
        const binding=typeof identity.capture==='function' ? identity.capture() : null;
        if (binding!==null && typeof binding!=='function') throw new Error('Truppbindung ungültig.');
        const user=network.auth?.currentUser, session=network.sessionId;
        if (!user || typeof user.getIdToken!=='function' || typeof session!=='string' || !session) throw new Error('Trupp-Anmeldung fehlt.');
        const check=()=>{identity.check();if(binding)binding();if(network.auth?.currentUser!==user || network.sessionId!==session)throw new Error('Sitzung geändert.');};
        const token=await user.getIdToken();check();
        if (typeof token!=='string' || !token || token.length>16384 || /\s/.test(token)) throw new Error('Trupp-Anmeldung fehlt.');
        const response=await fetcher('/api/coop/team',{method:'POST',headers:{'content-type':'application/json','authorization':`Bearer ${token}`},
            body:JSON.stringify({kind,session,...payload}),credentials:'omit',cache:'no-store',redirect:'error'});check();
        if (!response || !response.ok || typeof response.text!=='function') throw new Error('Truppantwort unbestätigt.');
        const text=await response.text();check();
        if (typeof text!=='string' || text.length>8192) throw new Error('Truppantwort ungültig.');
        let result;try {result=JSON.parse(text);}catch{throw new Error('Truppantwort ungültig.');}
        if (!result || typeof result!=='object' || Array.isArray(result)) throw new Error('Truppantwort ungültig.');
        return result;
    }
    const command=(kind,c)=>{
        if (!c || typeof c!=='object') throw new Error('Truppbefehl fehlt.');
        return call(kind,{operationId:c.operationId,action:c.action,input:c.input});
    };
    return Object.freeze({
        send:c=>command('command',c),lookup:c=>command('inspect',c),resolve:c=>command('resolve',c),
        readActive:id=>call('status',{id}),
        // Ausschließlich isolierter Emulator-Speicher, nicht der echte Savepfad.
        readLabSave:slot=>call('save-read',{slot}),
        writeLabSave:(operationId,input)=>call('save-write',{operationId,input}),
        inspectLabSave:(operationId,input)=>call('save-inspect',{operationId,input}),
        resolveLabSave:(operationId,input)=>call('save-resolve',{operationId,input}),
        // Nur Loopback-/Emulator-Labor. Dies sind keine produktiven Savepfade.
        readLabSlot:input=>call('slot-read',{input}),
        acquireLabSlot:(operationId,input)=>call('slot-acquire',{operationId,input}),
        writeLabSlot:(operationId,input)=>call('slot-write',{operationId,input}),
        resolveLabSlot:(operationId,input)=>call('slot-resolve',{operationId,input}),
        releaseLabSlot:(operationId,input)=>call('slot-release',{operationId,input}),
        adoptLabSlot:(operationId,input)=>call('slot-adopt',{operationId,input}),
        recoverLabSlotBoundary:(operationId,input)=>call('slot-boundary',{operationId,input}),
        async reservePosition(id){
            const value=await call('position-reserve',{id});
            if (!Number.isSafeInteger(value.sequence) || value.sequence<1 || Object.keys(value).join(',')!=='sequence')
                throw new Error('Positionsfolge nicht bestätigt.');
            return value.sequence;
        },
        publishPosition:input=>call('position-publish',{input}),
        publishSector:input=>call('sector-publish',{input}),
        async readSector(id){
            const value=await call('sector-read',{id});
            if (Object.keys(value).join(',')!=='sector' || (value.sector!==null && (!value.sector || typeof value.sector!=='object' || Array.isArray(value.sector))))
                throw new Error('Sektorantwort ungültig.');
            return value.sector;
        },
        async readPosition(id){
            const value=await call('position-read',{id});
            if (Object.keys(value).join(',')!=='position' || (value.position!==null && (!value.position || typeof value.position!=='object' || Array.isArray(value.position))))
                throw new Error('Positionsantwort ungültig.');
            return value.position;
        }
    });
}
