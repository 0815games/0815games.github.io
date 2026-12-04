import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {createGuestSlotJournalStore,createGuestSlotJournal} from '../src/multiplayer/guest-slot-journal.mjs';
import {createGuestSlotBootFence} from '../src/multiplayer/guest-slot-boot-fence.mjs';
import {createGuestSlotRecoveryFlow} from '../src/multiplayer/guest-slot-recovery-flow.mjs';
import {createGuestSlotExclusiveScope} from '../src/multiplayer/guest-slot-exclusive-scope.mjs';
import {createSaveSlotAdmissionService,fingerprintSlotSnapshot} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
const home={saveSlot:0,playerName:'Ada',worldSeed:101,sector:{x:1,y:2},player:{x:3,y:4},xp:1,caps:12,inventory:[{id:'med',count:1}],_session:'S'};
const guest={...home,worldSeed:202,sector:{x:8,y:8},player:{x:9,y:9},xp:4};
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function fixture(){
 let root={sessions:{alice:{id:'S'}},saves:{alice:{0:structuredClone(home)}}},tail=Promise.resolve(),session='S',drop=false,locked=true,runtime=structuredClone(guest),storageValue=null;
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const deps={verifyIdentity:async()=>({uid:'alice',session}),transact},admission=createSaveSlotAdmissionService(deps),saves=createLockedGuestSaveService(deps),release=createSaveSlotReleaseService(deps),adoption=createSaveSlotAdoptionService(deps),boundary=createSaveSlotBoundaryRecoveryService(deps);
 const store=createGuestSlotJournalStore(new IDBFactory()),identity=()=>({account:'alice',session,sessionTag:session==='S'?'a'.repeat(64):'b'.repeat(64)});
 const client=()=>createGuestSlotJournal({store,crypto:webcrypto,getIdentity:identity,acquire:(id,input)=>admission.acquire({operationId:id},input),
  write:(id,input)=>saves.write({operationId:id},input),resolveWrite:(id,input)=>saves.resolve({operationId:id},input),release:(id,input)=>release.release({operationId:id},input),
  adopt:(id,input)=>adoption.adopt({operationId:id},input),recoverBoundary:(id,input)=>boundary.recover({operationId:id},input)});
 const storage={getItem:()=>storageValue,setItem:(_,v)=>{storageValue=v;}},journal=client(),fence=createGuestSlotBootFence({storage,journal});
 const options=extra=>({journal:client(),getIdentity:identity,isLocked:()=>locked,
  verifyLock:async m=>{const lock=root.coopSaveLocks?.alice?.[m.slot];return !!lock&&lock.operationId===m.lockId&&lock.session===m.session;},
  loadHome:async slot=>structuredClone(root.saves.alice[slot]),fingerprint:fingerprintSlotSnapshot,
  installHome:async state=>{runtime=state;},getState:()=>runtime,...extra});
 return {journal,fence,flow:extra=>createGuestSlotRecoveryFlow(options(extra)),transact,get:()=>structuredClone(root),
  session:v=>{session=v;root.sessions.alice.id=v;},drop:v=>{drop=v;},locked:v=>{locked=v;},runtime:()=>runtime,marker:()=>storageValue};
}
async function begin(f){await f.fence.begin(0,fingerprintSlotSnapshot(home));await f.journal.retry();}
test('Reload mit ausstehendem Save installiert Heimat unter erhaltener Sperre',async()=>{
 const f=fixture();await begin(f);await f.journal.beginWrite(guest);f.drop(true);await assert.rejects(f.journal.retry(),/verloren/);f.drop(false);
 const flow=f.flow(),out=await flow.restore();assert.equal(out.status,'home-locked');assert.equal(out.save.worldSeed,101);assert.equal(out.save.xp,4);
 assert.deepEqual(f.runtime(),out.save);assert.ok(f.marker());assert.equal(f.get().coopSaveLocks.alice[0].session,'S');assert.equal(flow.getPhase(),'home-locked');
});
test('Ungesendeter Gast-Save wird durch Tombstone ausgeschlossen',async()=>{
 const f=fixture();await begin(f);await f.journal.beginWrite(guest);const op=(await f.journal.state()).pending.operationId;
 const result=await f.flow().restore();assert.equal(result.save.xp,1);assert.equal(f.get().coopLockedSaveJournalLab.u_alice['op_'+op].status,'cancelled');assert.ok(f.marker());
});
test('Neue Sitzung klärt offenen Gast-Save vor Heimatinstallation',async()=>{
 const f=fixture();await begin(f);await f.journal.beginWrite(guest);f.drop(true);await assert.rejects(f.journal.retry(),/verloren/);f.drop(false);f.session('T');
 const result=await f.flow().restore();assert.equal(result.save.xp,4);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');assert.ok(f.marker());
});
test('Sitzungswechsel während unbestätigtem Eintritt ohne Gastinstallation',async()=>{
 const f=fixture();await f.fence.begin(0,fingerprintSlotSnapshot(home));f.session('T');const result=await f.flow().restore();
 assert.equal(result.status,'aborted');assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());
});
test('Bereits erfolgte Rückgabe bleibt historischer Beleg ohne Installation',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();f.drop(true);await assert.rejects(f.journal.retry(),/verloren/);f.drop(false);f.session('T');
 const flow=f.flow(),result=await flow.restore();assert.equal(result.status,'released');assert.equal(flow.getPhase(),'terminal-locked');assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());
});
test('Fehlende Serversperre verhindert Installation und lässt Marker stehen',async()=>{
 const f=fixture();await begin(f);const before=await f.journal.state(),flow=f.flow({verifyLock:async()=>false});
 await assert.rejects(flow.restore(),/Serversperre/);assert.equal(flow.getPhase(),'failed');assert.deepEqual(await f.journal.state(),before);assert.ok(f.marker());
});
test('Fehlerhafte Heimatinstallation wird nicht als abgeschlossen behandelt',async()=>{
 const f=fixture();await begin(f);const flow=f.flow({installHome:async()=>{throw Error('Teilinstallation');}});
 await assert.rejects(flow.restore(),/Teilinstallation/);assert.equal(flow.getPhase(),'failed');assert.equal(f.get().coopSaveLocks.alice[0].session,'S');assert.ok(f.marker());
});
test('Heimatänderung nach Installation verhindert Recoveryabschluss',async()=>{
 const f=fixture();await begin(f);let reads=0;const flow=f.flow({loadHome:async()=>{const state=structuredClone(f.get().saves.alice[0]);if(++reads===2)state.xp=77;return state;}});
 await assert.rejects(flow.restore(),/während Recovery geändert/);assert.equal(flow.getPhase(),'failed');assert.ok(f.marker());
});
test('Sperrverlust oder Sitzungswechsel beim Laden stoppt vor Installation',async()=>{
 for(const action of [f=>f.locked(false),f=>f.session('T')]){
  const f=fixture();await begin(f);const gate=deferred(),started=deferred(),flow=f.flow({loadHome:async()=>{started.resolve();await gate.promise;return structuredClone(home);}});
  const pending=flow.restore();await started.promise;action(f);gate.resolve();await assert.rejects(pending,/Sperre oder Sitzung verloren/);
  assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());
 }
});
test('Neue offene Journaloperation während Installation stoppt Recovery',async()=>{
 const f=fixture();await begin(f);const flow=f.flow({installHome:async()=>{await f.journal.beginWrite(guest);}});
 await assert.rejects(flow.restore(),/Heimatinstallation nicht bestätigt|Slotjournal/);assert.equal((await f.journal.state()).pending.kind,'write');assert.ok(f.marker());
});
test('Verlorene Übernahmeantwort bleibt nach Reload wiederholbar',async()=>{
 const f=fixture();await begin(f);f.session('T');f.drop(true);const first=f.flow();await assert.rejects(first.restore(),/verloren/);f.drop(false);
 const before=await f.journal.state();assert.equal(before.pending.kind,'adopt');const result=await f.flow().restore();
 assert.equal(result.status,'home-locked');assert.equal((await f.journal.state()).pending,null);assert.ok(f.marker());
});
test('Verlorene Eintrittsantwort wird bei gleicher Sitzung wiederholt und Heimat installiert',async()=>{
 const f=fixture();await f.fence.begin(0,fingerprintSlotSnapshot(home));f.drop(true);await assert.rejects(f.journal.retry(),/verloren/);f.drop(false);
 assert.equal((await f.flow().restore()).status,'home-locked');assert.equal(f.get().coopSaveLocks.alice[0].session,'S');assert.ok(f.marker());
});
test('Neue Sitzung schließt ungesendete Freigabe und stellt gesperrte Heimat wieder her',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();f.session('T');
 assert.equal((await f.flow().restore()).status,'home-locked');assert.equal(f.get().coopSaveLocks.alice[0].session,'T');assert.ok(f.marker());
});
test('Sitzungswechsel während ungelöster Übernahme verweigert falschen Retry',async()=>{
 const f=fixture();await begin(f);f.session('T');f.drop(true);await assert.rejects(f.flow().restore(),/verloren/);f.drop(false);f.session('U');
 await assert.rejects(f.flow().restore(),/anderen Sitzung/);assert.equal((await f.journal.state()).pending.kind,'adopt');assert.ok(f.marker());
});
test('Bootschutz und Recovery unter gemeinsamem originweitem Web-Lock',async()=>{
 const f=fixture();let held=false;const locks={request:async(_name,_options,fn)=>{
  if(held)return fn(null);held=true;try{return await fn({});}finally{held=false;}
 }};
 const scope=createGuestSlotExclusiveScope({locks,isCurrent:()=>true}),other=createGuestSlotExclusiveScope({locks,isCurrent:()=>true});
 await scope.run(async lease=>{
  assert.equal(lease.isLocked(),true);await f.fence.begin(0,fingerprintSlotSnapshot(home));await f.journal.retry();
  await assert.rejects(other.run(async()=>{}),/anderem Tab/);
  const result=await f.flow({isLocked:lease.isLocked}).restore();assert.equal(result.status,'home-locked');assert.ok(f.marker());
 });
 await other.run(async lease=>assert.equal(lease.isLocked(),true));
});
test('Nach Markerwechsel oder unbekanntem Heimatstand keine scheinbar erfolgreiche Installation',async()=>{
 const f=fixture();await begin(f);const flow=f.flow({loadHome:async()=>({...home,xp:999})});
 await assert.rejects(flow.restore(),/Heimatstand nicht bestätigt/);assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());
});
test('Labor-Recovery installiert in echtem Game-Objekt, Bootmarker blockiert weiter Saves und Start',async()=>{
 const f=fixture(),dom=new JSDOM('<body><div id="char"></div><div id="game"></div><div id="status"></div></body>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;
 w.console={log(){},error(){}};
 for(const path of ['coop-reload-barrier.js','network.js','game/game_core.js','ui/ui_core.js'])w.eval(readFileSync(new URL('../src/'+path,import.meta.url),'utf8'));
 w.UI.els={charSelectScreen:w.document.getElementById('char'),gameScreen:w.document.getElementById('game'),loginStatus:w.document.getElementById('status')};w.UI.log=()=>{};
 w.Game.state=structuredClone(guest);w.Game.isDirty=true;let writes=0;
 Object.assign(w.Network,{active:true,myId:'alice',sessionId:'S',auth:{currentUser:{uid:'alice'}},db:{ref:()=>({set:async()=>writes++})}});
 const browserFence=createGuestSlotBootFence({storage:w.localStorage,journal:f.journal});await browserFence.begin(0,fingerprintSlotSnapshot(home));await f.journal.retry();
 const result=await f.flow({installHome:async state=>{w.Game.state=state;},getState:()=>w.Game.state}).restore();
 assert.equal(result.status,'home-locked');assert.equal(w.Game.state.worldSeed,101);assert.equal(w.CoopReloadBarrier.isBlocked(),true);
 assert.equal(await w.UI.startGame(null,0,'Bob'),false);w.Game.performSave();assert.equal(w.Game.isDirty,true);
 assert.throws(()=>w.Network.saveToSlot(0,w.Game.state),/Wiederherstellung/);await assert.rejects(w.Network.deleteSlot(0),/Wiederherstellung/);assert.equal(writes,0);
 dom.window.close();
});
test('Nach verlorener Freigabe und Reload sperrt neue Sitzung den unveränderten Slot erneut',async()=>{
 const f=fixture();await begin(f);await f.journal.beginWrite(guest);await f.journal.retry();await f.journal.beginRelease();
 f.drop(true);await assert.rejects(f.journal.retry(),/verloren/);f.drop(false);f.session('T');
 const previous=(await f.journal.state()).marker.lockId,result=await f.flow({reacquireReleased:true}).restore();
 const marker=(await f.journal.state()).marker;assert.equal(result.status,'home-locked');assert.equal(result.save.xp,4);assert.equal(result.save.worldSeed,101);
 assert.notEqual(marker.lockId,previous);assert.equal(marker.phase,'active');assert.equal(marker.session,'T');
 assert.equal(f.get().coopSaveLocks.alice[0].operationId,marker.lockId);assert.ok(f.marker());
});
test('Bereits lokal gespeicherter Freigabebeleg genügt nicht: neue Slotsperre ist erforderlich',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();const old=(await f.journal.state()).marker.lockId;
 f.session('T');const result=await f.flow({reacquireReleased:true}).restore(),m=(await f.journal.state()).marker;
 assert.equal(result.status,'home-locked');assert.notEqual(m.lockId,old);assert.equal(f.get().coopSaveLocks.alice[0].operationId,m.lockId);assert.ok(f.marker());
});
test('Ein neuer fremder Lock verhindert erneute Sperre anhand eines alten Freigabebelegs',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();
 await f.transact(root=>{root.coopSaveLocks.alice[0]={version:1,operationId:'f'.repeat(32),session:'S',slot:0,digest:fingerprintSlotSnapshot(home)};return root;});
 const flow=f.flow({reacquireReleased:true});await assert.rejects(flow.restore(),/bereits gesperrt/);
 assert.equal((await f.journal.state()).pending.kind,'acquire');assert.equal(f.runtime().worldSeed,202);assert.equal(f.get().coopSaveLocks.alice[0].operationId,'f'.repeat(32));assert.ok(f.marker());
});
test('Zwischenzeitlich geänderter Heimatstand verhindert Neuaufnahme und Installation',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();await f.transact(root=>{root.saves.alice[0].xp=999;return root;});
 await assert.rejects(f.flow({reacquireReleased:true}).restore(),/Heimatstand.*geändert/);assert.equal(f.runtime().worldSeed,202);
 assert.equal((await f.journal.state()).pending.kind,'acquire');assert.equal(f.get().saves.alice[0].xp,999);assert.ok(f.marker());
});
test('Verlorene Antwort der erneuten Sperre bleibt über Reload wiederholbar',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();let first=true;
 const flow=f.flow({reacquireReleased:true,verifyLock:async m=>{const lock=f.get().coopSaveLocks?.alice?.[m.slot];return !!lock&&lock.operationId===m.lockId;}});
 // drop the response from the fresh admission, after it committed.
 f.drop(true);await assert.rejects(flow.restore(),/verloren/);f.drop(false);const pending=await f.journal.state();
 assert.equal(pending.pending.kind,'acquire');assert.equal(f.get().coopSaveLocks.alice[0].operationId,pending.marker.lockId);
 const result=await f.flow({reacquireReleased:true}).restore();assert.equal(result.status,'home-locked');assert.equal((await f.journal.state()).pending,null);assert.ok(f.marker());
});
test('Sitzungswechsel bei verlorener Neuaufnahme überträgt nur die frische Sperre',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();f.drop(true);
 await assert.rejects(f.flow({reacquireReleased:true}).restore(),/verloren/);f.drop(false);const lock=(await f.journal.state()).marker.lockId;f.session('T');
 const result=await f.flow({reacquireReleased:true}).restore();assert.equal(result.status,'home-locked');
 assert.equal(f.get().coopSaveLocks.alice[0].operationId,lock);assert.equal(f.get().coopSaveLocks.alice[0].session,'T');assert.ok(f.marker());
});
test('Parallele Neuaufnahme erstellt nur einen Journalvorgang',async()=>{
 const f=fixture();await begin(f);await f.journal.beginRelease();await f.journal.retry();
 const result=await Promise.allSettled([f.journal.beginReacquire(),f.journal.beginReacquire()]);
 assert.equal(result.filter(x=>x.status==='fulfilled').length,1);assert.equal(result.filter(x=>x.status==='rejected').length,1);
 const state=await f.journal.state();assert.equal(state.pending.kind,'acquire');assert.equal(state.pending.operationId,state.marker.lockId);assert.ok(f.marker());
});
test('Web-Crypto-Recovery stoppt vor Installation, wenn die Sperre während des Digests verloren geht',async()=>{
 const f=fixture();await begin(f);const gate=deferred(),started=deferred();
 const flow=f.flow({fingerprint:async value=>{started.resolve();await gate.promise;return fingerprintSlotSnapshot(value);}});
 const pending=flow.restore();await started.promise;f.locked(false);gate.resolve();await assert.rejects(pending,/Sperre oder Sitzung verloren/);
 assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());assert.ok(f.get().coopSaveLocks.alice[0]);
});
test('Während des asynchronen Digests geänderte geladene Heimat wird nicht installiert',async()=>{
 const f=fixture();await begin(f);const gate=deferred(),started=deferred(),loaded=structuredClone(home);
 const flow=f.flow({loadHome:async()=>loaded,fingerprint:async value=>{started.resolve();await gate.promise;return fingerprintSlotSnapshot(value);}});
 const pending=flow.restore();await started.promise;loaded.xp=99;gate.resolve();await assert.rejects(pending,/Heimatstand nicht bestätigt/);
 assert.equal(f.runtime().worldSeed,202);assert.ok(f.marker());assert.equal(f.get().saves.alice[0].xp,1);
});
test('Reload-Recovery akzeptiert echten asynchronen Browser-SHA-256-Digest',async()=>{
 const {fingerprintSlotSnapshotWeb}=await import('../src/multiplayer/slot-snapshot-fingerprint.mjs');
 const f=fixture();await begin(f);await f.journal.beginWrite(guest);await f.journal.retry();
 const result=await f.flow({fingerprint:x=>fingerprintSlotSnapshotWeb(x,webcrypto)}).restore();
 assert.equal(result.status,'home-locked');assert.equal(result.save.xp,4);assert.equal(result.save.worldSeed,101);assert.ok(f.marker());
});
