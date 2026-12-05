// Experimenteller Client, nicht im Spiel aktiviert. Die relative URL benötigt
// später einen gleich-origin Server/Proxy; GitHub Pages alleine stellt keinen
// Backend-Endpunkt bereit. Ein HTTP-Fehler ist kein Beweis für einen Abbruch.
// Lesegrosse gilt in UTF-8-Bytes; echte Fetch-Antworten werden schon während
// des Streams begrenzt. Ein Fehler ist nie ein Beweis gegen einen Serverwrite.
async function boundedText(response,limit,check){
    const length=response.headers?.get?.('content-length');
    if(length!==null && length!==undefined && /^\d+$/.test(length) && Number(length)>limit)throw new Error('Truppantwort ungültig.');
    if(response.body && typeof response.body.getReader==='function'){
        const reader=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});let size=0,text='';
        try {
            while(true){const chunk=await reader.read();check();if(chunk.done)break;
                if(!(chunk.value instanceof Uint8Array))throw Error('Truppantwort ungültig.');
                size+=chunk.value.byteLength;if(size>limit)throw Error('Truppantwort ungültig.');
                text+=decoder.decode(chunk.value,{stream:true});
            }
            text+=decoder.decode();return text;
        } catch(error) {try {Promise.resolve(reader.cancel()).catch(()=>{});} catch (_) {} throw error;}
        finally {try {reader.releaseLock();} catch (_) {}}
    }
    const text=await response.text();check();
    if(typeof text!=='string'||new TextEncoder().encode(text).byteLength>limit)throw Error('Truppantwort ungültig.');
    return text;
}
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
        const text=await boundedText(response,kind==='slot-read'?1024*1024+8192:8192,check);check();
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
        findMyTeam:()=>call('my-team',{}),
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
        promoteLabSlot:(operationId,input)=>call('slot-promote',{operationId,input}),
        resolveLabSlotPromotion:(operationId,input)=>call('slot-promote-resolve',{operationId,input}),
        commitLabSlot:(operationId,input)=>call('slot-commit',{operationId,input}),
        adoptLabSlot:(operationId,input)=>call('slot-adopt',{operationId,input}),
        recoverLabSlotBoundary:(operationId,input)=>call('slot-boundary',{operationId,input}),
        // Experimenteller Kampf – nur an einen Emulator mit bereitgestellter
        // Autorität binden, keinesfalls freier Zugriff auf echte Spielstände.
        startLabCombat:(operationId,input)=>call('combat-start',{operationId,input}),
        actLabCombat:(operationId,input)=>call('combat-act',{operationId,input}),
        readLabCombat:id=>call('combat-read',{id}),
        resolveLabCombat:(operationId,commandKind,input)=>call('combat-resolve',{operationId,commandKind,input}),
        settleLabCombat:input=>call('combat-settle',{input}),
        settleLabCombatOutcome:input=>call('combat-settle-outcome',{input}),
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
