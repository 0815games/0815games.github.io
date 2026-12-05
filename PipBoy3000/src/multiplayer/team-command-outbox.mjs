// Labor-Client, nicht in den Spielfluss eingebunden. IndexedDB verhindert
// konkurrierende Einträge für denselben Account atomar, ist aber kein Ersatz
// für serverseitige Truppautorität und kann gelöscht/geräumt werden. Nach
// Verlust des lokalen Journals ist keine automatische Wiederholung sicher.
const DATABASE='pipboy-coop-command-v1', STORE='pending';
const validUid=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const validId=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const validTag=x=>typeof x==='string' && /^[a-f0-9]{64}$/.test(x);
const record=x=>x && typeof x==='object' && !Array.isArray(x);
const keys=(x,expected)=>record(x) && Object.keys(x).sort().join(',')===expected.split(',').sort().join(',');
function validateCommand(action,input) {
    if (!['create','join','leave'].includes(action)) return false;
    const expected=action==='create'?'guest,slot,name':action==='join'?'id,slot,name':'id';
    if (!keys(input,expected)) return false;
    if (action==='create' && !validUid(input.guest)) return false;
    if (action!=='create' && !validId(input.id)) return false;
    return action==='leave' || (Number.isInteger(input.slot) && input.slot>=0 && input.slot<=4 && typeof input.name==='string' && input.name.length>0 && input.name.length<=80);
}
function validEntry(e) {
    const done=record(e) && Object.hasOwn(e,'result'), resolved=record(e) && Object.hasOwn(e,'resolution');
    const fields='version,account,sessionTag,operationId,action,input'+(done?',result':'')+(resolved?',resolution':'');
    if (!keys(e,fields) || e.version!==1 || !validUid(e.account) || !validTag(e.sessionTag) || !validId(e.operationId) || !validateCommand(e.action,e.input)) return false;
    if (done && (!keys(e.result,'id') || !validId(e.result.id) || (e.action!=='create' && e.result.id!==e.input.id))) return false;
    if (resolved) {
        const r=e.resolution;
        if (!record(r) || !validTag(r.sessionTag)) return false;
        if (r.status==='cancelled') return keys(r,'status,sessionTag') && !done;
        if (r.status!=='committed' || !keys(r,'status,id,sessionTag') || !validId(r.id) ||
            (e.action!=='create' && r.id!==e.input.id) || (done && e.result.id!==r.id)) return false;
    }
    return true;
}
function frozen(e) {return Object.freeze({...e,input:Object.freeze({...e.input}),...(e.result?{result:Object.freeze({...e.result})}:{}),
    ...(e.resolution?{resolution:Object.freeze({...e.resolution})}:{})});}

// Adapter mit einer atomaren readwrite-Transaktion pro add/remove. Eine lokale
// compare-and-delete-Prüfung OHNE diese Transaktionsgrenze wäre tab-unsicher.
export function createIndexedTeamCommandStore(indexedDB) {
    if (!indexedDB || typeof indexedDB.open!=='function') throw new Error('IndexedDB fehlt.');
    function open() {
        return new Promise((resolve,reject)=>{
            let done=false; const request=indexedDB.open(DATABASE,1);
            request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE,{keyPath:'account'});};
            request.onerror=()=>{if(!done){done=true;reject(request.error || new Error('IndexedDB nicht verfügbar.'));}};
            request.onblocked=()=>{if(!done){done=true;reject(new Error('IndexedDB blockiert.'));}};
            request.onsuccess=()=>{if(done){request.result.close();return;}done=true;resolve(request.result);};
        });
    }
    async function transact(mode,operation) {
        const db=await open();
        try {
            return await new Promise((resolve,reject)=>{
                let output, failed=null;
                const tx=db.transaction(STORE,mode), store=tx.objectStore(STORE);
                tx.oncomplete=()=>resolve(output);
                tx.onabort=()=>reject(failed || tx.error || new Error('IndexedDB-Transaktion abgebrochen.'));
                tx.onerror=()=>{};
                try {operation(store,value=>{output=value;},error=>{failed=error;tx.abort();});}
                catch(error) {failed=error;tx.abort();}
            });
        } finally {db.close();}
    }
    return Object.freeze({
        read:account=>transact('readonly',(s,done)=>{const r=s.get(account);r.onsuccess=()=>done(r.result ?? null);}),
        add:entry=>transact('readwrite',(s,done)=>{const r=s.add(entry);r.onsuccess=()=>done(true);}),
        acknowledge:(entry,result)=>transact('readwrite',(s,done,abort)=>{
            const r=s.get(entry.account), finished={...entry,result:{id:result.id}};
            r.onsuccess=()=>{
                // Zweiter Tab kann dieselbe Antwort bereits abgelegt haben.
                if (JSON.stringify(r.result)===JSON.stringify(finished)) return done(true);
                if (!r.result || JSON.stringify(r.result)!==JSON.stringify(entry)) return abort(new Error('Vorgang geändert; Wiederherstellung erforderlich.'));
                const put=s.put(finished);put.onsuccess=()=>done(true);
            };
        }),
        saveResolution:(entry,resolution)=>transact('readwrite',(s,done,abort)=>{
            const r=s.get(entry.account), finished={...entry,resolution};
            r.onsuccess=()=>{
                if (JSON.stringify(r.result)===JSON.stringify(finished)) return done(true);
                if (!r.result || JSON.stringify(r.result)!==JSON.stringify(entry)) return abort(new Error('Vorgang geändert; Wiederherstellung erforderlich.'));
                const put=s.put(finished);put.onsuccess=()=>done(true);
            };
        }),
        removeMatching:entry=>transact('readwrite',(s,done,abort)=>{
            const r=s.get(entry.account);
            r.onsuccess=()=>{
                if (!r.result || JSON.stringify(r.result)!==JSON.stringify(entry)) return abort(new Error('Vorgang geändert; Wiederherstellung erforderlich.'));
                const del=s.delete(entry.account);del.onsuccess=()=>done(true);
            };
        })
    });
}

// getIdentity liefert {account, sessionTag}; sessionTag ist ein stabiler
// SHA-256-Fingerabdruck einer sitzungsgebundenen Kennung, KEIN Login-Token.
// send darf nur nach vertrauenswürdiger Serverbestätigung auflösen. Die
// Sitzungsbindung muss zusätzlich serverseitig erzwungen werden.
export function createTeamCommandOutbox({store,getIdentity,send,lookup,resolve,crypto=globalThis.crypto}) {
    if (!store || ['read','add','acknowledge','saveResolution','removeMatching'].some(k=>typeof store[k]!=='function') || typeof getIdentity!=='function' || typeof send!=='function' ||
        (lookup!==undefined && typeof lookup!=='function') || (resolve!==undefined && typeof resolve!=='function') || !crypto || typeof crypto.getRandomValues!=='function')
        throw new Error('Trupp-Vorgangsspeicher unvollständig.');
    const identity=()=>{
        const v=getIdentity();
        if (!v || !validUid(v.account) || !validTag(v.sessionTag)) throw new Error('Sitzung nicht bestätigt.');
        return {account:v.account,sessionTag:v.sessionTag};
    };
    const current=expected=>{const now=identity();if(now.account!==expected.account || now.sessionTag!==expected.sessionTag) throw new Error('Sitzung geändert.');};
    const read=async account=>{const e=await store.read(account);if(e===null)return null;if(!validEntry(e)||e.account!==account)throw new Error('Vorgangsspeicher beschädigt.');return frozen(e);};
    return Object.freeze({
        async pending(){const actor=identity();const e=await read(actor.account);current(actor);return e;},
        async begin(action,input){
            const actor=identity(); if(!validateCommand(action,input)) throw new Error('Ungültiger Truppbefehl.');
            const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
            const operationId=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
            const e={version:1,...actor,operationId,action,input:{...input}};
            // add statt read-then-write: nur eine konkurrierende Tab-Transaktion gewinnt.
            await store.add(e); current(actor);
            const saved=await read(actor.account);current(actor);
            if (!saved || JSON.stringify(saved)!==JSON.stringify(e)) throw new Error('Vorgangsspeicher nicht bestätigt.');
            return saved;
        },
        async retry(){
            const actor=identity(), e=await read(actor.account);current(actor);
            if (!e) throw new Error('Kein ausstehender Truppvorgang.');
            if (e.sessionTag!==actor.sessionTag) throw new Error('Vorgang gehört zu einer anderen Sitzung.');
            if (e.resolution) throw new Error('Vorgang bereits abgeschlossen; Quittierung erforderlich.');
            if (e.result) return Object.freeze({...e.result});
            const response=await send({operationId:e.operationId,action:e.action,input:{...e.input}});current(actor);
            if (!response || !validId(response.id) || (e.action!=='create' && response.id!==e.input.id)) throw new Error('Serverbestätigung ungültig.');
            // Bestätigung zuerst dauerhaft ablegen, auch wenn der Tab direkt
            // danach abstürzt. Ein älterer Poll darf nichts überschreiben.
            await store.acknowledge(e,{id:response.id});current(actor);
            return Object.freeze({id:response.id});
        },
        // Reine Auskunft nach Sitzungswechsel. Kein Retry, kein Löschen und
        // keine Freigabe bei unbekanntem Ergebnis. lookup muss serverseitig
        // authentifiziert sein und die vollständigen Parameter verifizieren.
        async inspectRecovery(){
            if (!lookup) throw new Error('Vorgangsabfrage nicht verfügbar.');
            const actor=identity(), e=await read(actor.account);current(actor);
            if (!e) throw new Error('Kein ausstehender Truppvorgang.');
            const result=await lookup({operationId:e.operationId,action:e.action,input:{...e.input}});current(actor);
            // Zwischenzeitliche Änderungen im selben Account nicht übersehen.
            const latest=await read(actor.account);current(actor);
            if (!latest || JSON.stringify(latest)!==JSON.stringify(e)) throw new Error('Vorgang geändert; Wiederherstellung erforderlich.');
            if (keys(result,'status') && ['unknown','cancelled'].includes(result.status)) {
                if ((result.status==='cancelled' && e.result) || (e.resolution && e.resolution.status!==result.status))
                    throw new Error('Vorgangsabfrage ungültig.');
                return Object.freeze({status:result.status});
            }
            if (!keys(result,'status,id') || result.status!=='committed' || !validId(result.id) ||
                (e.action!=='create' && result.id!==e.input.id) || (e.result && e.result.id!==result.id) ||
                (e.resolution && (e.resolution.status!=='committed' || e.resolution.id!==result.id)))
                throw new Error('Vorgangsabfrage ungültig.');
            return Object.freeze({status:'committed',id:result.id});
        },
        // Explizite serverseitige Abschluss-Schranke, keine erneute Ausführung.
        // Das Ergebnis bleibt bis zur ausdrücklichen Quittierung gespeichert.
        async resolveRecovery(){
            if (!resolve) throw new Error('Vorgangsabschluss nicht verfügbar.');
            const actor=identity(), e=await read(actor.account);current(actor);
            if (!e) throw new Error('Kein ausstehender Truppvorgang.');
            const result=await resolve({operationId:e.operationId,action:e.action,input:{...e.input}});current(actor);
            const latest=await read(actor.account);current(actor);
            if (!latest || JSON.stringify(latest)!==JSON.stringify(e)) throw new Error('Vorgang geändert; Wiederherstellung erforderlich.');
            const cancelled=keys(result,'status') && result.status==='cancelled' && !e.result;
            const committed=keys(result,'status,id') && result.status==='committed' && validId(result.id) &&
                (e.action==='create' || result.id===e.input.id) && (!e.result || e.result.id===result.id);
            if ((!cancelled && !committed) || (e.resolution &&
                (e.resolution.status!==result.status || (committed && e.resolution.id!==result.id))))
                throw new Error('Vorgangsabschluss ungültig.');
            const resolution=cancelled ? {status:'cancelled',sessionTag:actor.sessionTag} :
                {status:'committed',id:result.id,sessionTag:actor.sessionTag};
            await store.saveResolution(e,resolution);current(actor);
            return Object.freeze(cancelled?{status:'cancelled'}:{status:'committed',id:result.id});
        },
        async consume(operationId){
            const actor=identity(), e=await read(actor.account);current(actor);
            if (!validId(operationId) || !e || e.operationId!==operationId || e.sessionTag!==actor.sessionTag || !e.result || e.resolution)
                throw new Error('Keine passende bestätigte Antwort.');
            // Der Aufrufer darf erst nach dauerhafter Weiterverarbeitung
            // quittieren; auch dies ist kein Beweis eines aktiven Trupps.
            await store.removeMatching(e);current(actor);
            return Object.freeze({...e.result});
        },
        async consumeResolution(operationId){
            const actor=identity(), e=await read(actor.account);current(actor);
            if (!validId(operationId) || !e || e.operationId!==operationId || !e.resolution || e.resolution.sessionTag!==actor.sessionTag)
                throw new Error('Kein passender bestätigter Abschluss.');
            const outcome=e.resolution.status==='cancelled'?{status:'cancelled'}:{status:'committed',id:e.resolution.id};
            // Nur nach dauerhafter Weiterverarbeitung der eindeutigen Antwort.
            await store.removeMatching(e);current(actor);
            return Object.freeze(outcome);
        }
    });
}
