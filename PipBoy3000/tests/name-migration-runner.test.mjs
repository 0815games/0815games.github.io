import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stageNameDirectory,createNameMigrationAdapter,auditNameDirectory} from '../src/multiplayer/name-migration-runner.mjs';
const fixture=()=>({alice:{0:{playerName:'Ada'},1:{playerName:'Bea'}},bob:{0:{playerName:'Cora'}}});
function setup() {
  let phase='building', saves=fixture(), online=true, writes=0;
  const binding={},claim={};
  const nested = data => {
    const root={};
    for (const [path,value] of Object.entries(data)) {
      const parts=path.split('/'), last=parts.pop(); let node=root;
      for (const part of parts) node=node[part] ||= {};
      node[last]=value;
    }
    return root;
  };
  const adapter={isCurrent:()=>online,readPhase:async()=>phase,readSaves:async()=>structuredClone(saves),
    writeBinding:async(uid,slot,name)=>{writes++;binding[`${uid}/${slot}`]=name;},
    writeClaim:async(key,uid,slot,name)=>{writes++;claim[`${key}/${uid}/${slot}`]=name;},
    readBinding:async(uid,slot)=>binding[`${uid}/${slot}`]??null,
    readClaim:async(key,uid,slot)=>claim[`${key}/${uid}/${slot}`]??null,
    readAllBindings:async()=>nested(binding),readAllClaims:async()=>nested(claim)};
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

test('Bestandsprüfung findet fehlende, falsche und veraltete Einträge ohne Freigabe',async()=>{
  const x=setup(); await stageNameDirectory(x.adapter);
  let audit=await auditNameDirectory(x.adapter);
  assert.equal(audit.issueCount,0); assert.equal(audit.inspectionOnly,true);
  delete x.binding['alice/0']; x.claim['BEA/alice/1']='FALSCH'; x.claim['ALT/bob/2']='Alt';
  audit=await auditNameDirectory(x.adapter); assert.equal(audit.issueCount,3);
  assert.ok(audit.issues.some(i=>i.kind==='binding'&&i.actual===null));
  assert.ok(audit.issues.some(i=>i.kind==='claim'&&i.expected==='Bea'&&i.actual==='FALSCH'));
  assert.ok(audit.issues.some(i=>i.kind==='claim'&&i.expected===null&&i.actual==='Alt'));
  assert.equal(audit.inspectionOnly,true);
});

test('Prüfung stoppt bei konkurrierenden Änderungen und fehlerhaftem Verzeichnis',async()=>{
  const x=setup(); await stageNameDirectory(x.adapter);
  let calls=0; x.adapter.readAllClaims=async()=>++calls===1?{ADA:{alice:{0:'Ada'}}}:{ADA:{alice:{0:'GEÄNDERT'}}};
  await assert.rejects(auditNameDirectory(x.adapter),/während der Prüfung geändert/);
  const y=setup(); y.adapter.readAllBindings=async()=>({alice:{0:{name:'Ada'}}});
  await assert.rejects(auditNameDirectory(y.adapter),/Ungültiges Namensverzeichnis/);
  const z=setup(); z.setPhase('ready'); await assert.rejects(auditNameDirectory(z.adapter),/building/);
});

test('Große Abweichungslisten bleiben begrenzt, Gesamtzahl wird erhalten',async()=>{
  const x=setup(); await stageNameDirectory(x.adapter);
  for(let i=0;i<110;i++) x.claim[`STALE${i}/bob/4`]='Alt';
  const audit=await auditNameDirectory(x.adapter);
  assert.equal(audit.issueCount,110); assert.equal(audit.issues.length,100); assert.equal(audit.truncated,true);
});
