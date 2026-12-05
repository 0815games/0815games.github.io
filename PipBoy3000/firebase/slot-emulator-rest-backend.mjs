// EMULATOR-LABOR: authentifizierte Slotdienste über REST-Root-CAS. Keine
// Bereitstellung, kein produktiver Admin-Zugriff und keine Spielerintegration.
// Die Autorität "owner" existiert nur im Emulator; Root-CAS, unbegrenzte
// Journale und unvalidierter Spielfortschritt sind nicht produktionsfähig.
import {createSlotEmulatorRest} from './slot-emulator-rest.mjs';
import {createSaveSlotAdmissionService} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createSaveSlotPromoteService} from '../src/multiplayer/save-slot-promote-service.mjs';
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','prototype','constructor'].includes(x);
export function createRestEmulatorSlotBackend({origin,projectId,auth,fetcher,maxBytes,maxAttempts,snapshotMode='raw'}){
 if(!auth||typeof auth.verifyIdToken!=='function')throw Error('Emulator-Authentifizierung fehlt.');
 const rest=createSlotEmulatorRest({origin,projectId,fetcher,maxBytes,maxAttempts});
 const verifyIdentity=async request=>{
  if(typeof request?.token!=='string'||!request.token||request.token.length>16384||/\s/.test(request.token)||!key(request.session))
   throw Error('Identität nicht bestätigt.');
  let decoded;try{decoded=await auth.verifyIdToken(request.token,true);}catch{throw Error('Identität nicht bestätigt.');}
  if(!decoded||!key(decoded.uid))throw Error('Identität nicht bestätigt.');
  // Session wird danach im selben CAS-Snapshot serverseitig verglichen.
  return {uid:decoded.uid,session:request.session};
 };
 const deps={...rest,verifyIdentity},admission=createSaveSlotAdmissionService(deps),guest=createLockedGuestSaveService({...deps,snapshotMode}),
  release=createSaveSlotReleaseService(deps),adopt=createSaveSlotAdoptionService(deps),boundary=createSaveSlotBoundaryRecoveryService(deps),reader=createSaveSlotReadService(deps),promoter=createSaveSlotPromoteService(deps);
 return Object.freeze({acquire:admission.acquire,write:guest.write,resolve:guest.resolve,release:release.release,adopt:adopt.adopt,recoverBoundary:boundary.recover,read:reader.read,promote:promoter.promote,resolvePromote:promoter.resolve});
}
