import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {createGuestSlotJournalStore,createGuestSlotJournal} from '../src/multiplayer/guest-slot-journal.mjs';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest=()=>({...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4});
function fixture(){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),session='S',drop=false;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const deps={verifyIdentity:async()=>({uid:'alice',session}),transact},admission=createSaveSlotAdmissionService(deps),saves=createLockedGuestSaveService(deps),finish=createSaveSlotReleaseService(deps),adoption=createSaveSlotAdoptionService(deps),boundary=createSaveSlotBoundaryRecoveryService(deps);
 const factory=new IDBFactory(),store=()=>createGuestSlotJournalStore(factory),identity=()=>({account:'alice',session,sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
 const client=extra=>createGuestSlotJournal({store:store(),crypto:webcrypto,getIdentity:identity,
  acquire:(operationId,input)=>admission.acquire({operationId},input),write:(operationId,input)=>saves.write({operationId},input),
  resolveWrite:(operationId,input)=>saves.resolve({operationId},input),release:(operationId,input)=>finish.release({operationId},input),
  adopt:(operationId,input)=>adoption.adopt({operationId},input),recoverBoundary:(operationId,input)=>boundary.recover({operationId},input),...extra});
 return {client,store,transact,saves,admission,get:()=>structuredClone(root),drop:v=>drop=v,session:v=>{session=v;root.sessions.alice.id=v;},factory};
}
test('Atomare lokale Vormerkung führt Eintritt, projektierten Save und Rückgabe aus',async()=>{
 const f=fixture(),a=f.client(),digest=fingerprintSlotSnapshot(home),lockId=await a.begin(0,digest);
 let r=await a.state();assert.equal(r.marker.phase,'entering');assert.equal(r.pending.operationId,lockId);await a.retry();
 const g=guest(),started=a.beginWrite(g);g.xp=99;await started;assert.equal((await a.state()).pending.input.guest.xp,4);
 await a.retry();r=await a.state();assert.equal(r.marker.phase,'active');assert.equal(f.get().saves.alice[0].xp,4);assert.equal(f.get().saves.alice[0].worldSeed,101);
 await a.beginRelease();await a.retry();r=await a.state();assert.equal(r.marker.phase,'released');assert.equal(r.pending,null);assert.equal(f.get().coopSaveLocks.alice[0],undefined);
 await assert.rejects(a.begin(0,digest),/Wiederherstellung/);await assert.rejects(a.beginWrite(guest()),/nicht bereit/);
});
test('Verlorene Eintrittsantwort: Reload wiederholt dieselbe Sperr-ID',async()=>{
 const f=fixture(),a=f.client(),lock=await a.begin(0,fingerprintSlotSnapshot(home));f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);
 const b=f.client();assert.equal((await b.state()).pending.operationId,lock);await b.retry();assert.equal((await b.state()).marker.phase,'active');
 assert.equal(f.get().coopSaveLocks.alice[0].operationId,lock);
});
test('Verlorene Gast-Saveantwort wird nach Reload geklärt und atomar in lokalen Marker übernommen',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();const op=await a.beginWrite(guest());
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);const b=f.client();assert.equal((await b.state()).pending.operationId,op);
 const confirmed=await b.resolveWrite();assert.equal(confirmed.status,'committed');assert.equal((await b.state()).marker.digest,confirmed.digest);
 assert.equal((await b.state()).pending,null);assert.equal(f.get().saves.alice[0].xp,4);
});
test('Abschluss-Schranke nach Reload schließt noch nicht gesendeten Write dauerhaft',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();const id=await a.beginWrite(guest()),p=(await a.state()).pending;
 const b=f.client();assert.equal((await b.resolveWrite()).status,'cancelled');assert.equal((await b.state()).marker.digest,fingerprintSlotSnapshot(home));
 await assert.rejects(f.saves.write({operationId:id},p.input),/geschlossen/);assert.equal(f.get().saves.alice[0].xp,1);
});
test('Verlorene Freigabeantwort bleibt bis bestätigtem Retry vorgemerkt; Marker wird nicht gelöscht',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();const id=await a.beginRelease();
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);const b=f.client();assert.equal((await b.state()).pending.operationId,id);
 await b.retry();assert.equal((await b.state()).marker.phase,'released');assert.equal((await b.state()).pending,null);
});
test('Tabs konkurrieren atomar; weiterer Vorgang erst nach Abschluss möglich',async()=>{
 const f=fixture(),a=f.client(),b=f.client(),d=fingerprintSlotSnapshot(home),r=await Promise.allSettled([a.begin(0,d),b.begin(0,d)]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);await a.retry();
 const writes=await Promise.allSettled([a.beginWrite(guest()),b.beginRelease()]);assert.equal(writes.filter(x=>x.status==='fulfilled').length,1);
 assert.ok((await a.state()).pending);
});
test('Sitzungs- oder Accountwechsel darf offene Vorgänge nicht wiederholen oder löschen',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));f.session('T');const b=f.client();
 assert.equal((await b.state()).marker.phase,'entering');await assert.rejects(b.retry(),/Kein passender/);
 const other=f.client({getIdentity:()=>({account:'bob',session:'T',sessionTag:'b'.repeat(64)})});await assert.rejects(other.state(),/Anderer Account/);
 assert.ok((await f.store().read()).pending);
});
test('Falsche Serverantwort verändert Journal nicht; verbogene Eingaben werden zurückgewiesen',async()=>{
 const f=fixture(),a=f.client({acquire:async()=>({version:1,operationId:'0'.repeat(32),session:'S',slot:0,digest:'0'.repeat(64)})});
 await a.begin(0,fingerprintSlotSnapshot(home));await assert.rejects(a.retry(),/ungültig/);assert.equal((await a.state()).marker.phase,'entering');
 const fresh=fixture(),b=fresh.client();await b.begin(0,fingerprintSlotSnapshot(home));await b.retry();
 const unsafe=guest();unsafe.self=unsafe;await assert.rejects(b.beginWrite(unsafe),/ungültig/);assert.equal((await b.state()).pending,null);
});
test('Verzögerte Serverantwort darf zwischenzeitlich abgeschlossenen Vorgang nicht überschreiben',async()=>{
 const f=fixture();let go,started;const ready=new Promise(r=>started=r);
 const a=f.client({write:async(id,input)=>{started();await new Promise(r=>{go=r;});return f.saves.write({operationId:id},input);}}),b=f.client();
 await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest());const pending=a.retry();await ready;
 assert.equal((await b.resolveWrite()).status,'cancelled');go();await assert.rejects(pending,/geschlossen/);assert.equal((await b.state()).pending,null);
});
test('Sitzungswechsel nach serverseitiger Bestätigung hält Eintritt lokal offen',async()=>{
 const f=fixture(),x=f.client({acquire:async(id,input)=>{const result=await f.admission.acquire({operationId:id},input);f.session('T');return result;}});
 await x.begin(0,fingerprintSlotSnapshot(home));await assert.rejects(x.retry(),/Sitzung geändert/);
 const local=await f.store().read();assert.equal(local.marker.phase,'entering');assert.ok(local.pending);assert.ok(f.get().coopSaveLocks.alice[0]);
});
test('Beschädigter lokaler Datensatz blockiert Lesen und jede Veränderung',async()=>{
 const f=fixture(),store=f.store();await store.read();
 const db=await new Promise((resolve,reject)=>{const r=f.factory.open('pipboy-coop-slot-journal-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 await new Promise((resolve,reject)=>{const tx=db.transaction('state','readwrite');tx.objectStore('state').put({key:'origin',version:1,epoch:1,marker:{},pending:null});tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);});db.close();
 await assert.rejects(f.client().state(),/beschädigt/);await assert.rejects(f.client().begin(0,fingerprintSlotSnapshot(home)),/beschädigt/);
});
test('Neue Sitzung übernimmt aktiven Lock und klärt offenen alten Save im selben lokalen Journal',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();const oldId=await a.beginWrite(guest());
 f.session('T');const b=f.client(),adoptId=await b.beginAdoption(),pending=(await b.state()).pending;
 assert.equal(pending.operationId,adoptId);assert.equal(pending.input.pending.operationId,oldId);
 const result=await b.retry();assert.equal(result.pendingStatus,'cancelled');
 const state=await b.state();assert.equal(state.marker.session,'T');assert.equal(state.pending,null);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
 await b.beginWrite(guest());await b.retry();assert.equal(f.get().saves.alice[0].xp,4);
});
test('Neue Sitzung übernimmt nach Antwortverlust einen zuvor bestätigten Gast-Save',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest());
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);f.session('T');
 const b=f.client();await b.beginAdoption();const result=await b.retry();assert.equal(result.pendingStatus,'committed');
 assert.equal((await b.state()).marker.digest,result.pendingDigest);assert.equal(f.get().saves.alice[0].xp,4);
});
test('Verlorene Übernahmeantwort bleibt über Reload mit gleicher Vorgangs-ID klärbar',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();f.session('T');
 const b=f.client(),id=await b.beginAdoption();f.drop(true);await assert.rejects(b.retry(),/verloren/);f.drop(false);
 const restarted=f.client();assert.equal((await restarted.state()).pending.operationId,id);await restarted.retry();
 assert.equal((await restarted.state()).marker.session,'T');assert.equal((await restarted.state()).pending,null);
});
test('Fremdfortschritt nach ausstehender Bestätigung wird nicht still übernommen',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginWrite(guest());
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);
 const saved=f.get().saves.alice[0],digest=fingerprintSlotSnapshot(saved),old=(await a.state()).pending;
 await f.saves.write({operationId:'d'.repeat(32)},{...old.input,expectedDigest:digest,guest:{...guest(),xp:17}});
 f.session('T');const b=f.client();await b.beginAdoption();await assert.rejects(b.retry(),/Heimatstand nicht bestätigt/);
 assert.equal((await b.state()).marker.session,'S');assert.equal((await b.state()).pending.kind,'adopt');
 assert.equal(f.get().coopSaveLocks.alice[0].session,'S');
});
test('Nicht abgeschlossener Eintritt oder Rückgabe werden nicht fälschlich als Write-Übernahme behandelt',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));f.session('T');
 await assert.rejects(f.client().beginAdoption(),/nicht übernehmbar/);
});
test('Unerledigter Eintritt wird bei neuer Sitzung geschlossen; lokaler Marker bleibt bestehen',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));f.session('T');const b=f.client();
 await b.beginBoundaryRecovery();assert.equal((await b.retry()).status,'cancelled');
 const state=await b.state();assert.equal(state.marker.phase,'aborted');assert.equal(state.marker.session,'T');assert.equal(state.pending,null);
 await assert.rejects(b.begin(0,fingerprintSlotSnapshot(home)),/Wiederherstellung/);
});
test('Verlorene Eintrittsantwort wird nach Sitzungswechsel als aktive Slotsperre übernommen',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);
 f.session('T');const b=f.client();await b.beginBoundaryRecovery();assert.equal((await b.retry()).status,'active');
 const state=await b.state();assert.equal(state.marker.phase,'active');assert.equal(state.marker.session,'T');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
});
test('Nicht gesendete Freigabe wird geschlossen, Slot bleibt in neuer Sitzung gesperrt',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginRelease();f.session('T');
 const b=f.client();await b.beginBoundaryRecovery();assert.equal((await b.retry()).status,'active');
 const state=await b.state();assert.equal(state.marker.phase,'active');assert.equal(state.marker.session,'T');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');
});
test('Verlorene Freigabeantwort wird nach Sitzungswechsel nur historisch bestätigt; Marker bleibt',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));await a.retry();await a.beginRelease();
 f.drop(true);await assert.rejects(a.retry(),/verloren/);f.drop(false);f.session('T');
 const b=f.client(),op=await b.beginBoundaryRecovery();f.drop(true);await assert.rejects(b.retry(),/verloren/);f.drop(false);
 const restarted=f.client();assert.equal((await restarted.state()).pending.operationId,op);assert.equal((await restarted.retry()).status,'released');
 const state=await restarted.state();assert.equal(state.marker.phase,'released');assert.equal(state.marker.session,'T');assert.equal(state.pending,null);
});
test('Ungültiger Grenz-Recoverybeleg hält den vollständigen lokalen Vorgang fest',async()=>{
 const f=fixture(),a=f.client();await a.begin(0,fingerprintSlotSnapshot(home));f.session('T');
 const b=f.client({recoverBoundary:async()=>({status:'active'})});await b.beginBoundaryRecovery();
 await assert.rejects(b.retry(),/nicht bestätigt/);assert.equal((await b.state()).pending.kind,'boundary');assert.equal((await b.state()).marker.phase,'entering');
});
