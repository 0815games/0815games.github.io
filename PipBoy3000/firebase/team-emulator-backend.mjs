// NUR EMULATOR-LABOR: kein HTTP-Endpunkt, nicht im Spiel aktiviert und nicht
// für Produktion geeignet. Root-Transaktionen lesen/schreiben die GESAMTE DB;
// Latenz, Last, Retry und ein unbegrenztes Journal verbieten eine Freigabe.
// Die SDK-Funktionen kommen vom Firebase-v9/v10-Database-Modul; die
// Identitätsprüfung kommt von Firebase Admin Auth auf dem vertrauenswürdigen
// Server. Niemals Admin-Zugangsdaten an den Browser ausliefern.
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createSaveAuthorityService} from '../src/multiplayer/save-authority-service.mjs';
import {createSaveSlotAdmissionService} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';

export function createEmulatorTeamBackend({db,sdk,auth,now=Date.now,maxBytes=1024*1024}) {
    if (!db || !sdk || ['ref','onValue','runTransaction','get'].some(k=>typeof sdk[k]!=='function') ||
        !auth || typeof auth.verifyIdToken!=='function' || typeof now!=='function' ||
        !Number.isInteger(maxBytes) || maxBytes<1024 || maxBytes>4*1024*1024)
        throw new Error('Emulator-Backend unvollständig.');
    const root=sdk.ref(db);
    let url;
    try {url=new URL(root.toString());} catch {throw new Error('Nur lokaler Firebase-Emulator erlaubt.');}
    // Harte Sperre gegen echte Firebase-Projekte. Kein Umschalter, mit dem
    // dieser experimentelle Root-Adapter produktiv geöffnet werden könnte.
    if (url.protocol!=='http:' || !['localhost','127.0.0.1','[::1]'].includes(url.hostname) || !url.port)
        throw new Error('Nur lokaler Firebase-Emulator erlaubt.');
    const withinLimit=value=>{
        if (!value || typeof value!=='object' || Array.isArray(value)) throw new Error('Root-Snapshot fehlt.');
        const json=JSON.stringify(value);
        if (Buffer.byteLength(json,'utf8')>maxBytes) throw new Error('Emulator-Snapshot zu groß.');
        // Firebase-Client-SDK zerlegt lange Nachrichten im Emulator an
        // UTF-16-Grenzen. Ein getrenntes Surrogatpaar kann zu U+FFFD werden,
        // auch in einem fremden Teil des Roots. Bis zum verlustfreien Schema
        // JEDE Roottransaktion und jeden Lesesnapshot konservativ verweigern.
        if (/[\uD800-\uDFFF]/.test(json)) throw new Error('Emulator-Snapshot mit Surrogatpaaren nicht verlustfrei.');
        return value;
    };
    async function withListener(work){
        // Aktiver Listener hält Root im lokalen Firebase-Cache, bevor eine
        // Transaktion zum ersten Mal aufgerufen wird. SDK-Fehler brechen ab.
        let stop;
        try {
            await new Promise((resolve,reject)=>{stop=sdk.onValue(root,()=>resolve(),reject);});
            return await work();
        } finally {if(typeof stop==='function')stop();}
    }
    const transact=update=>withListener(async()=>{
        let cause=null;
        const result=await sdk.runTransaction(root,snapshot=>{
            // Firebase kann den Callback mit einem neuen Snapshot wiederholen.
            // Nie auf ein vorheriges Prüfergebnis zurückgreifen.
            cause=null;
            try {return withinLimit(update(withinLimit(snapshot)));}
            catch(error) {cause=error;return undefined;}
        },{applyLocally:false});
        if (!result?.committed && cause) throw cause;
        return {committed:result?.committed===true};
    });
    const readSnapshot=()=>withListener(async()=>withinLimit((await sdk.get(root)).val()));
    const verifyIdentity=async request=>{
        if (typeof request?.token!=='string' || !request.token || request.token.length>16384 ||
            typeof request.session!=='string' || !/^[A-Za-z0-9_-]{1,128}$/.test(request.session))
            throw new Error('Identität nicht bestätigt.');
        let decoded;
        try {decoded=await auth.verifyIdToken(request.token,true);} catch {throw new Error('Identität nicht bestätigt.');}
        if (!decoded || typeof decoded.uid!=='string' || !/^[A-Za-z0-9_-]{1,128}$/.test(decoded.uid))
            throw new Error('Identität nicht bestätigt.');
        // session ist untrusted und wird vom Dienst im atomaren Snapshot
        // gegen sessions/uid/id geprüft; kein clientseitiger UID-Parameter.
        return {uid:decoded.uid,session:request.session};
    };
    const team=createTeamService({verifyIdentity,transact,readSnapshot,now});
    const position=createTeamPositionService({verifyIdentity,transact,readSnapshot,now});
    const sector=createTeamSectorService({verifyIdentity,transact,readSnapshot,now});
    const save=createSaveAuthorityService({verifyIdentity,transact,readSnapshot});
    // Ausschließlich Emulator-Testdaten; niemals an eine produktive DB binden.
    const deps={verifyIdentity,transact},admission=createSaveSlotAdmissionService(deps),guest=createLockedGuestSaveService(deps),
        release=createSaveSlotReleaseService(deps),adopt=createSaveSlotAdoptionService(deps),boundary=createSaveSlotBoundaryRecoveryService(deps);
    const reader=createSaveSlotReadService({verifyIdentity,readSnapshot});
    const slots=Object.freeze({acquire:admission.acquire,write:guest.write,resolve:guest.resolve,release:release.release,adopt:adopt.adopt,recoverBoundary:boundary.recover,read:reader.read});
    return Object.freeze({...team,position,sector,save,slots});
}
