// Server-Labor, kein HTTP-Endpunkt und nicht deployt. Nur mit vertrauenswürdiger
// Authentifizierung UND einer atomaren Transaktion über ALLE von der Autorität
// geprüften Daten verwendbar. Niemals im Browser oder mit Admin-Credentials im
// Client betreiben. Root-Transaktionen sind keine produktionsreife Architektur.
import {createServerTeamId} from './server-team-id.mjs';
import {applyTeamOperation,assertActiveTeam} from './team-authority.mjs';

const validId=id=>typeof id==='string' && /^[a-f0-9]{32}$/.test(id);
const validKey=key=>typeof key==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(key) && !['__proto__','prototype','constructor'].includes(key);
const record=value=>value && typeof value==='object' && !Array.isArray(value);
function commandValues(action,input) {
    if (!['create','join','leave'].includes(action) || !record(input)) throw new Error('Ungültiger Truppbefehl.');
    const allowed=action==='create' ? ['guest','slot','name'] : action==='join' ? ['id','slot','name'] : ['id'];
    if (Object.keys(input).sort().join(',')!==allowed.sort().join(',')) throw new Error('Ungültiger Truppbefehl.');
    if (action!=='create' && !validId(input.id)) throw new Error('Ungültige Trupp-ID.');
    if ((action==='create' && !validKey(input.guest)) ||
        (action!=='leave' && (!Number.isInteger(input.slot) || input.slot<0 || input.slot>4 || typeof input.name!=='string' || !input.name || input.name.length>80)))
        throw new Error('Ungültiger Truppbefehl.');
    return {id:input.id,guest:input.guest,slot:input.slot,name:input.name};
}
function fingerprintFor(action,values) {
    return JSON.stringify(action==='create' ? [action,values.guest,values.slot,values.name] :
        action==='join' ? [action,values.id,values.slot,values.name] : [action,values.id]);
}

// verifyIdentity(request) muss UID UND aktuelle Session vertrauenswürdig
// ableiten, nicht aus ungeprüften Request-Parametern. transact(update) muss
// update bei Konflikten mit dem jeweils aktuellen Snapshot neu aufrufen, nur
// dessen vollständiges Ergebnis atomar committen und erst nach Bestätigung
// {committed:true} zurückgeben. now() muss eine vertrauenswürdige Uhr sein.
// request.operationId ist eine 128-Bit-Vorgangs-ID, die der Client bei einem
// Retry unverändert behalten muss; sie ist KEIN Authentifizierungsmerkmal.
// Das Journal ist ein unbegrenztes Labormodell, nicht produktionsreif. Es muss
// zusammen mit dem Trupp atomar und für Clients unzugänglich gespeichert werden.
// Keine Abhängigkeit davon, dass ein fehlgeschlagener/abgelaufener Request
// einen bereits laufenden Datenbank-Write abgebrochen hätte.
export function createTeamService({verifyIdentity,transact,readSnapshot,now=Date.now}) {
    if ([verifyIdentity,transact,now].some(f=>typeof f!=='function') || (readSnapshot!==undefined && typeof readSnapshot!=='function')) throw new Error('Truppdienst unvollständig.');
    async function execute(request, action, input) {
        const values=commandValues(action,input);
        if (!validId(request?.operationId)) throw new Error('Ungültige Vorgangs-ID.');
        const operationId=request.operationId;
        const identity=await verifyIdentity(request);
        if (!identity || !validKey(identity.uid) || !validKey(identity.session)) throw new Error('Identität nicht bestätigt.');
        const actor={uid:identity.uid,session:identity.session};
        // Ein einzelner, serverseitiger Zufallswert pro Anfrage; bei Konflikt
        // bleibt er für denselben Transaktionsversuch stabil. Kollisionen
        // werden atomar vom Nutzungsregister abgelehnt, nie blind überschrieben.
        const id=action==='create' ? createServerTeamId() : values.id;
        const command=action==='create' ? {action,id,guest:values.guest,slot:values.slot,name:values.name} :
            action==='join' ? {action,id,slot:values.slot,name:values.name} : {action,id};
        // Das Journal bindet die clientseitige Vorgangs-ID an Identität,
        // Session und sämtliche Befehlsparameter, nicht nur an den Trupp.
        // Ein bestätigter früherer Erfolg ist kein Nachweis eines noch aktiven Trupps.
        const fingerprint=fingerprintFor(action,values);
        let invoked=false, confirmedId=null;
        const result=await transact(snapshot=>{
            invoked=true; confirmedId=null;
            if (!record(snapshot) || snapshot.sessions?.[actor.uid]?.id!==actor.session) throw new Error('Sitzung ungültig.');
            const log=snapshot.coopRequestLog;
            if (log!=null && !record(log)) throw new Error('Ungültiges Vorgangsregister.');
            const account=log?.[actor.uid];
            if (account!=null && !record(account)) throw new Error('Ungültiges Vorgangsregister.');
            const previous=account?.[operationId];
            if (previous!==undefined) {
                if (!record(previous) || previous.session!==actor.session || previous.fingerprint!==fingerprint || previous.status!==undefined || !validId(previous.id))
                    throw new Error('Vorgangs-ID bereits anders verwendet.');
                confirmedId=previous.id; return snapshot;
            }
            // Uhr und vollständige Autorisierung bei jedem Retry neu prüfen.
            const next=applyTeamOperation(snapshot,command,actor,now());
            if (next.coopRequestLog==null) next.coopRequestLog={};
            if (next.coopRequestLog[actor.uid]==null) next.coopRequestLog[actor.uid]={};
            next.coopRequestLog[actor.uid][operationId]={session:actor.session,fingerprint,id};
            confirmedId=id; return next;
        });
        if (!invoked || !confirmedId || !result || result.committed!==true) throw new Error('Truppänderung nicht bestätigt.');
        return Object.freeze({id:confirmedId});
    }
    return Object.freeze({
        create:(request,input)=>execute(request,'create',input),
        join:(request,input)=>execute(request,'join',input),
        leave:(request,input)=>execute(request,'leave',input),
        // Nur lesen, NIE den Befehl erneut ausführen. Ein fehlender Eintrag
        // ist ungewiss: ein alter Write kann noch unterwegs sein oder das
        // Register kann beschädigt/gelöscht sein. Er ist KEIN Abbruchbeweis.
        async recoverOutcome(request,action,input){
            const values=commandValues(action,input), operationId=request?.operationId;
            if (!validId(operationId) || !readSnapshot) throw new Error('Vorgangsabfrage nicht verfügbar.');
            const identity=await verifyIdentity(request);
            if (!identity || !validKey(identity.uid) || !validKey(identity.session)) throw new Error('Identität nicht bestätigt.');
            const actor={uid:identity.uid,session:identity.session};
            const root=await readSnapshot();
            if (!record(root) || root.sessions?.[actor.uid]?.id!==actor.session) throw new Error('Sitzung ungültig.');
            const log=root.coopRequestLog;
            if (log!=null && !record(log)) throw new Error('Ungültiges Vorgangsregister.');
            const account=log?.[actor.uid];
            if (account!=null && !record(account)) throw new Error('Ungültiges Vorgangsregister.');
            const previous=account?.[operationId];
            if (previous===undefined) return Object.freeze({status:'unknown'});
            if (!record(previous) || !validKey(previous.session) || previous.fingerprint!==fingerprintFor(action,values))
                throw new Error('Vorgangs-ID bereits anders verwendet.');
            if (previous.status==='cancelled' && previous.id===undefined) return Object.freeze({status:'cancelled'});
            if (previous.status!==undefined || !validId(previous.id)) throw new Error('Ungültiges Vorgangsregister.');
            return Object.freeze({status:'committed',id:previous.id});
        },
        // Abschluss-Schranke: nur innerhalb derselben atomaren Transaktion wie
        // execute sicher. Ein fehlender Journal-Eintrag wird durch einen
        // dauerhaften Cancel-Tombstone ersetzt. Ein vorher bestätigter Befehl
        // bleibt bestätigt. Journalverlust/Bereinigung zerstört die Garantie.
        async resolveOutcome(request,action,input){
            const values=commandValues(action,input), operationId=request?.operationId;
            if (!validId(operationId)) throw new Error('Ungültige Vorgangs-ID.');
            const identity=await verifyIdentity(request);
            if (!identity || !validKey(identity.uid) || !validKey(identity.session)) throw new Error('Identität nicht bestätigt.');
            const actor={uid:identity.uid,session:identity.session}, fingerprint=fingerprintFor(action,values);
            let outcome=null, invoked=false;
            const result=await transact(snapshot=>{
                invoked=true; outcome=null;
                if (!record(snapshot) || snapshot.sessions?.[actor.uid]?.id!==actor.session) throw new Error('Sitzung ungültig.');
                const log=snapshot.coopRequestLog;
                if (log!=null && !record(log)) throw new Error('Ungültiges Vorgangsregister.');
                const account=log?.[actor.uid];
                if (account!=null && !record(account)) throw new Error('Ungültiges Vorgangsregister.');
                const previous=account?.[operationId];
                if (previous!==undefined) {
                    if (!record(previous) || !validKey(previous.session) || previous.fingerprint!==fingerprint)
                        throw new Error('Vorgangs-ID bereits anders verwendet.');
                    if (previous.status==='cancelled' && previous.id===undefined) outcome={status:'cancelled'};
                    else if (previous.status===undefined && validId(previous.id)) outcome={status:'committed',id:previous.id};
                    else throw new Error('Ungültiges Vorgangsregister.');
                    return snapshot;
                }
                const next=JSON.parse(JSON.stringify(snapshot));
                if (next.coopRequestLog==null) next.coopRequestLog={};
                if (next.coopRequestLog[actor.uid]==null) next.coopRequestLog[actor.uid]={};
                next.coopRequestLog[actor.uid][operationId]={session:actor.session,fingerprint,status:'cancelled'};
                outcome={status:'cancelled'};
                return next;
            });
            if (!invoked || !outcome || !result || result.committed!==true) throw new Error('Vorgangsabschluss nicht bestätigt.');
            return Object.freeze(outcome);
        },
        // Nur Momentaufnahme für Anzeige und weitere Koordination. readSnapshot
        // muss alle Prüfdaten zusammenhängend und aktuell vom Server lesen.
        // Weltaktionen müssen ihre Berechtigung dennoch atomar neu prüfen.
        async readActive(request,id){
            if (!validId(id) || !readSnapshot) throw new Error('Truppstatus nicht verfügbar.');
            const identity=await verifyIdentity(request);
            if (!identity || !validKey(identity.uid) || !validKey(identity.session)) throw new Error('Identität nicht bestätigt.');
            const actor={uid:identity.uid,session:identity.session};
            const root=await readSnapshot();
            const team=assertActiveTeam(root,id,actor,now());
            return Object.freeze({id:team.id,status:'active',host:team.host,until:root.coopAuthority.teams[id].until});
        }
    });
}
