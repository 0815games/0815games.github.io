import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stageNameDirectory,createNameMigrationAdapter} from '../src/multiplayer/name-migration-runner.mjs';
const fixture=()=>({alice:{0:{playerName:'Ada'},1:{playerName:'Bea'}},bob:{0:{playerName:'Cora'}}});
function setup() {
  let phase='building', saves=fixture(), online=true, writes=0;
  const binding={},claim={};
  const adapter={isCurrent:()=>online,readPhase:async()=>phase,readSaves:async()=>structuredClone(saves),
    writeBinding:async(uid,slot,name)=>{writes++;binding[`${uid}/${slot}`]=name;},
    writeClaim:async(key,uid,slot,name)=>{writes++;claim[`${key}/${uid}/${slot}`]=name;},
    readBinding:async(uid,slot)=>binding[`${uid}/${slot}`]??null,
    readClaim:async(key,uid,slot)=>claim[`${key}/${uid}/${slot}`]??null};
  return {adapter,binding,claim,setPhase:p=>phase=p,setSaves:s=>saves=s,setOnline:v=>online=v,writes:()=>writes};
}
test('Backfill schreibt alle Slots, überprüft sie und schaltet nicht frei',async()=>{
  const x=setup(); const result=await stageNameDirectory(x.adapter);
  assert.deepEqual(result,{characters:3,keys:3,phase:'building'});
  assert.equal(x.binding['alice/1'],'Bea'); assert.equal(x.claim['BEA/alice/1'],'Bea');
  assert.equal(x.writes(),6);
  await stageNameDirectory(x.adapter); assert.equal(x.writes(),12); // Retry idempotent
});
test('Fehlende building-Phase und Kollisionen verhindern alle Writes',async()=>{
  const x=setup(); x.setPhase('ready'); await assert.rejects(stageNameDirectory(x.adapter),/building/); assert.equal(x.writes(),0);
  x.setPhase('building'); x.setSaves({a:{0:{playerName:'Ada'}},b:{0:{playerName:'ADA'}}});
  await assert.rejects(stageNameDirectory(x.adapter),/Konflikten/); assert.equal(x.writes(),0);
});
test('Abbruch, Fehler und Änderung während der Migration sind nicht erfolgreich',async()=>{
  const x=setup(); x.adapter.writeClaim=async()=>{throw new Error('offline');};
  await assert.rejects(stageNameDirectory(x.adapter),/offline/); assert.equal(x.writes(),1);
  const y=setup(); let reads=0; y.adapter.readSaves=async()=>++reads===1?fixture():{alice:{0:{playerName:'NEU'}}};
  await assert.rejects(stageNameDirectory(y.adapter),/Charakterdaten.*geändert/);
  const z=setup(); z.adapter.writeBinding=async()=>{z.setOnline(false);};
  await assert.rejects(stageNameDirectory(z.adapter),/Sitzung geändert/);
});
test('Fehlende Bestätigung und unpassende gelesene Einträge stoppen',async()=>{
  const x=setup(); x.adapter.writeBinding=()=>undefined; await assert.rejects(stageNameDirectory(x.adapter),/Serverbestätigung/);
  const y=setup(); y.adapter.readClaim=async()=>null; await assert.rejects(stageNameDirectory(y.adapter),/nicht bestätigt/);
});
test('Firebase-Adapter verwendet nur erwartete Pfade und keine Freigabe-Writes',async()=>{
  const paths=[], values={saves:fixture(),experimentalSocialCasePhase:'building'};
  const db={ref(path){return {once:async()=>({val:()=>values[path]??null}),set:async value=>{paths.push(path);values[path]=value;}};}};
  const a=createNameMigrationAdapter({db,isCurrent:()=>true}); await stageNameDirectory(a);
  assert.equal(paths.length,6); assert.ok(paths.every(p=>p.startsWith('experimentalSocialNameBindings/')||p.startsWith('experimentalFoldedNames/')));
  assert.equal(values.experimentalSocialCasePhase,'building');
});
