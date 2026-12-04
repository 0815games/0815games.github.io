import {test,before,beforeEach,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {ref,set,get,update} from 'firebase/database';
let env,a,b,c;
const lease=(peer,until,session,state='held')=>({peer,until,session,state});
const session=uid=>uid.toUpperCase();
before(async()=>{env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules:await readFile(new URL('../database.rules.json',import.meta.url),'utf8')}});a=env.authenticatedContext('alice').database();b=env.authenticatedContext('bob').database();c=env.authenticatedContext('carol').database();});
beforeEach(async()=>{await env.clearDatabase();for(const [db,uid] of [[a,'alice'],[b,'bob'],[c,'carol']]) await set(ref(db,'sessions/'+uid),{id:session(uid),lastSeen:1});});
after(()=>env.cleanup());
async function makeAccepted(first,firstId,second,secondId,end) {
 const [x,y]=[firstId,secondId].sort(), p=`experimentalFriendPairs/${x}/${y}`, inv=`experimentalInvitations/${x}/${y}`;
 await set(ref(first,p),{sender:firstId,status:'pending',session:session(firstId)});
 await set(ref(second,p),{sender:firstId,status:'accepted',session:session(secondId)});
 await set(ref(first,inv),{sender:firstId,status:'pending',session:session(firstId),expiresAt:end});
 await set(ref(second,inv),{sender:firstId,status:'accepted',session:session(secondId),expiresAt:end});
}
test('Beide bestätigen selbst, kein Dritter darf schreiben oder Marker lesen',async()=>{
 const end=Date.now()+60000;await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await makeAccepted(a,'alice',b,'bob',end);
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await assertSucceeds(set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,session('bob'))));
 assert.equal((await assertSucceeds(get(ref(a,'experimentalTeamLeases/bob/peer')))).val(),'alice');
 await assertFails(get(ref(c,'experimentalTeamLeases/alice/peer')));
 await assertFails(get(ref(b,'experimentalTeamLeases/alice/session')));
 await assertFails(get(ref(b,'experimentalTeamLeases/alice')));
 await assertFails(set(ref(c,'experimentalTeamLeases/alice'),lease('carol',end,session('carol'))));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'alt')));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),{...lease('bob',end,session('alice')),email:'geheim'}));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'),'released')));
});
test('Gleichzeitige Reservierungen auf einen Account erlauben höchstens einen Partner',async()=>{
 const end=Date.now()+60000;await makeAccepted(a,'alice',b,'bob',end);await makeAccepted(a,'alice',c,'carol',end);
 const result=await Promise.allSettled([set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))),set(ref(a,'experimentalTeamLeases/alice'),lease('carol',end,session('alice')))]);
 assert.equal(result.filter(x=>x.status==='fulfilled').length,1);
 const peer=(await get(ref(a,'experimentalTeamLeases/alice/peer'))).val();assert.ok(['bob','carol'].includes(peer));
});
test('Abgelaufene Reservierung ist ersetzbar; Sitzungswechsel sperrt alte Schreiber',async()=>{
 const end=Date.now()+60000;await makeAccepted(a,'alice',b,'bob',end);
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'experimentalTeamLeases/alice'),lease('carol',Date.now()-1000,session('alice'))));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'))));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await assertFails(get(ref(b,'experimentalTeamLeases/alice/peer')));
 await assertFails(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice'),'released')));
 await assertSucceeds(set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'A2','released')));
});


const shared=(host,until,uid)=>({host,status:'waiting',until,writer:uid,writerSession:session(uid),[uid==='alice'?'aSession':'bSession']:session(uid)});
async function mutual(end) {
 await makeAccepted(a,'alice',b,'bob',end);
 await set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice')));
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,session('bob')));
}
const teamPath='experimentalSharedTeam/alice/bob';
test('Gemeinsamer Trupp braucht beide Reservierungen und ausdrückliche Gastbestätigung',async()=>{
 const end=Date.now()+60000; await makeAccepted(a,'alice',b,'bob',end);
 await set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,session('alice')));
 await assertFails(set(ref(a,teamPath),shared('alice',end,'alice')));
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,session('bob')));
 await assertFails(set(ref(b,teamPath),shared('bob',end,'bob'))); // Einladender ist alice
 await assertSucceeds(set(ref(a,teamPath),shared('alice',end,'alice')));
 assert.equal((await assertSucceeds(get(ref(b,teamPath+'/status')))).val(),'waiting');
 await assertFails(get(ref(b,teamPath))); await assertFails(get(ref(b,teamPath+'/aSession')));
 await assertFails(get(ref(c,teamPath+'/status')));
 await assertFails(update(ref(a,teamPath),{status:'active',writer:'alice',writerSession:'ALICE',bSession:'BOB'}));
 await assertFails(update(ref(c,teamPath),{status:'active',writer:'carol',writerSession:'CAROL',bSession:'BOB'}));
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'OLD'}));
 await assertSucceeds(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
 assert.equal((await get(ref(a,teamPath+'/status'))).val(),'active');
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',extra:'nein'}));
 await assertSucceeds(update(ref(a,teamPath),{status:'ended',writer:'alice',writerSession:'ALICE'}));
 assert.equal((await get(ref(b,teamPath+'/status'))).val(),'ended');
});
test('Sitzungswechsel des Gastgebers verhindert alte Zustimmung selbst bei erneuerter Reservierung',async()=>{
 const end=Date.now()+60000; await mutual(end);
 await set(ref(a,teamPath),shared('alice',end,'alice'));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'A2'));
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
 // Der neu angemeldete Account darf die alte wartende Sitzung beenden.
 await assertSucceeds(update(ref(a,teamPath),{status:'ended',writer:'alice',writerSession:'A2'}));
 await assertSucceeds(set(ref(a,teamPath),{...shared('alice',end,'alice'),writerSession:'A2',aSession:'A2'}));
 await assertSucceeds(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
});
test('Freundschaftsverlust oder freigegebene Reservierung verhindert Gastbeitritt, Ende bleibt möglich',async()=>{
 const end=Date.now()+60000; await mutual(end); await set(ref(a,teamPath),shared('alice',end,'alice'));
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,'BOB','released'));
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
 await assertSucceeds(update(ref(b,teamPath),{status:'ended',writer:'bob',writerSession:'BOB'}));
});
test('Konkurrierende Einladungen können mit einer Reservierung keine zwei gemeinsamen Trupps öffnen',async()=>{
 const end=Date.now()+60000; await makeAccepted(a,'alice',b,'bob',end); await makeAccepted(a,'alice',c,'carol',end);
 await set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'ALICE'));
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,'BOB'));
 await set(ref(c,'experimentalTeamLeases/carol'),lease('alice',end,'CAROL'));
 await assertFails(set(ref(a,'experimentalSharedTeam/alice/carol'),shared('alice',end,'alice')));
 await assertSucceeds(set(ref(a,teamPath),shared('alice',end,'alice')));
});

test('Gastgeber kann auch der alphabetisch zweite Account sein',async()=>{
 const end=Date.now()+60000; await makeAccepted(b,'bob',a,'alice',end);
 await set(ref(a,'experimentalTeamLeases/alice'),lease('bob',end,'ALICE'));
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,'BOB'));
 await assertSucceeds(set(ref(b,teamPath),shared('bob',end,'bob')));
 await assertSucceeds(update(ref(a,teamPath),{status:'active',writer:'alice',writerSession:'ALICE',aSession:'ALICE'}));
 await assertSucceeds(update(ref(b,teamPath),{status:'ended',writer:'bob',writerSession:'BOB'}));
});
test('Doppelte gleichzeitige Gastbestätigung aktiviert nur einmal',async()=>{
 const end=Date.now()+60000; await mutual(end); await set(ref(a,teamPath),shared('alice',end,'alice'));
 const confirm={status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'};
 const results=await Promise.allSettled([update(ref(b,teamPath),confirm),update(ref(b,teamPath),confirm)]);
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
});
test('Ablauf und Freundschaftsentzug verhindern eine neue Bestätigung',async()=>{
 const end=Date.now()+60000; await mutual(end); await set(ref(a,teamPath),shared('alice',end,'alice'));
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'experimentalFriendPairs/alice/bob/status'),'removed'));
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
 await env.withSecurityRulesDisabled(async ctx=>{
  const db=ctx.database();
  await set(ref(db,'experimentalFriendPairs/alice/bob/status'),'accepted');
  await set(ref(db,'experimentalInvitations/alice/bob/expiresAt'),Date.now()-1);
 });
 await assertFails(update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'}));
});

const sectorPayload=end=>({biome:'city',map:'.'.repeat(2500),seed:100,x:4,y:5,sectorX:1,sectorY:2,updatedAt:Date.now(),until:end});
async function activeTeam(end) {
 await mutual(end); await set(ref(a,teamPath),shared('alice',end,'alice'));
 await update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'});
}
const sectorPath='experimentalTeamSector/alice/bob';
test('Sektordaten atomar nur für den aktiven Trupp, Sitzungsmarker nicht lesbar',async()=>{
 const end=Date.now()+60000, payload=sectorPayload(end); await mutual(end);
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload}));
 await set(ref(a,teamPath),shared('alice',end,'alice'));
 await update(ref(b,teamPath),{status:'active',writer:'bob',writerSession:'BOB',bSession:'BOB'});
 await assertFails(set(ref(b,sectorPath),{session:'BOB',payload}));
 await assertFails(set(ref(a,sectorPath),{session:'OLD',payload}));
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload:{...payload,inventory:'private'}}));
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload:{...payload,map:'x'}}));
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload:{...payload,biome:'invalid'}}));
 await assertSucceeds(set(ref(a,sectorPath),{session:'ALICE',payload}));
 assert.deepEqual((await assertSucceeds(get(ref(b,sectorPath+'/payload')))).val(),payload);
 await assertFails(get(ref(b,sectorPath))); await assertFails(get(ref(b,sectorPath+'/session')));
 await assertFails(get(ref(c,sectorPath+'/payload')));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await assertFails(get(ref(b,sectorPath+'/payload')));
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload}));
});
test('Truppende und Reservierungsverlust entziehen Zugriff auf Sektorstand',async()=>{
 const end=Date.now()+60000; await activeTeam(end);
 await set(ref(a,sectorPath),{session:'ALICE',payload:sectorPayload(end)});
 await set(ref(b,'experimentalTeamLeases/bob'),lease('alice',end,'BOB','released'));
 await assertFails(get(ref(b,sectorPath+'/payload')));
 await assertFails(set(ref(a,sectorPath),{session:'ALICE',payload:sectorPayload(end)}));
 await assertSucceeds(update(ref(a,teamPath),{status:'ended',writer:'alice',writerSession:'ALICE'}));
});
test('Veralteter Sektorstand wird nicht mehr ausgeliefert',async()=>{
 const end=Date.now()+60000; await activeTeam(end);
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),sectorPath),{session:'ALICE',payload:{...sectorPayload(end),updatedAt:Date.now()-31000}}));
 await assertFails(get(ref(b,sectorPath+'/payload')));
});

const posPath='experimentalTeamPosition/alice/bob';
const position=(end,x=5)=>({x,y:6,sectorX:1,sectorY:2,updatedAt:Date.now(),until:end});
test('Trupppositionen: beide schreiben nur eigene, lesen nur gültige Partnerdaten',async()=>{
 const end=Date.now()+60000, payload=position(end); await activeTeam(end);
 await assertFails(set(ref(b,posPath+'/alice'),{session:'ALICE',payload}));
 await assertFails(set(ref(a,posPath+'/alice'),{session:'OLD',payload}));
 await assertFails(set(ref(a,posPath+'/alice'),{session:'ALICE',payload:{...payload,inventory:'private'}}));
 await assertFails(set(ref(a,posPath+'/carol'),{session:'ALICE',payload}));
 await assertSucceeds(set(ref(a,posPath+'/alice'),{session:'ALICE',payload}));
 await assertSucceeds(set(ref(b,posPath+'/bob'),{session:'BOB',payload:position(end,9)}));
 assert.equal((await assertSucceeds(get(ref(b,posPath+'/alice/payload')))).val().x,5);
 await assertFails(get(ref(b,posPath+'/alice'))); await assertFails(get(ref(b,posPath+'/alice/session')));
 await assertFails(get(ref(c,posPath+'/alice/payload')));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await assertFails(get(ref(b,posPath+'/alice/payload'))); await assertFails(get(ref(a,posPath+'/bob/payload')));
});
test('Truppposition verfällt und ist nach Beenden nicht mehr abrufbar',async()=>{
 const end=Date.now()+60000; await activeTeam(end);
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),posPath+'/alice'),{session:'ALICE',payload:{...position(end),updatedAt:Date.now()-16000}}));
 await assertFails(get(ref(b,posPath+'/alice/payload')));
 await set(ref(a,posPath+'/alice'),{session:'ALICE',payload:position(end)});
 await update(ref(b,teamPath),{status:'ended',writer:'bob',writerSession:'BOB'});
 await assertFails(get(ref(b,posPath+'/alice/payload')));
});

const travelPath='experimentalTeamTravel/alice/bob';
const travel=(end,id='a'.repeat(32))=>({id,revision:1,initiator:'alice',fromX:1,fromY:2,toX:2,toY:2,teamUntil:end,deadline:Date.now()+30000,status:'pending'});
async function readyTravel(end){await activeTeam(end);await set(ref(a,posPath+'/alice'),{session:'ALICE',payload:position(end)});await set(ref(b,posPath+'/bob'),{session:'BOB',payload:position(end,9)});}
test('Gemeinsamer Sektorwechsel braucht Zustimmung des Partners und bindet Team und Positionen',async()=>{
 const end=Date.now()+60000,p=travel(end);await readyTravel(end);
 await assertFails(set(ref(c,travelPath),{session:'CAROL',payload:p}));
 await assertFails(set(ref(a,travelPath),{session:'ALICE',payload:{...p,toX:3}}));
 await assertSucceeds(set(ref(a,travelPath),{session:'ALICE',payload:p}));
 assert.deepEqual((await assertSucceeds(get(ref(b,travelPath+'/payload')))).val(),p);
 await assertFails(get(ref(c,travelPath+'/payload')));await assertFails(get(ref(b,travelPath+'/session')));
 await assertFails(set(ref(a,travelPath),{session:'ALICE',payload:{...p,status:'accepted'}}));
 await assertFails(set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted',toX:3}}));
 const results=await Promise.allSettled([set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}}),set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}})]);
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
 const next={...p,id:'b'.repeat(32),revision:2,fromX:2,toX:3,deadline:Date.now()+30000,status:'pending'};
 await assertFails(set(ref(a,travelPath),{session:'ALICE',payload:next}));
 for(const [db,uid,sessionId] of [[a,'alice','ALICE'],[b,'bob','BOB']])await set(ref(db,`${posPath}/${uid}`),{session:sessionId,payload:{...position(end),sectorX:2}});
 await assertFails(set(ref(a,travelPath),{session:'ALICE',payload:next}));
 const ready={id:p.id,revision:p.revision,teamUntil:end,mapDigest:'a'.repeat(64),status:'ready'};
 await set(ref(a,'experimentalTeamTravelReady/alice/bob/alice'),{session:'ALICE',payload:ready});
 await set(ref(b,'experimentalTeamTravelReady/alice/bob/bob'),{session:'BOB',payload:ready});
 await set(ref(a,'experimentalTeamTravelReady/alice/bob/alice'),{session:'ALICE',payload:{...ready,status:'installed'}});
 await set(ref(b,'experimentalTeamTravelReady/alice/bob/bob'),{session:'BOB',payload:{...ready,status:'installed'}});
 await assertSucceeds(set(ref(a,travelPath),{session:'ALICE',payload:next}));
});
test('Ablehnung, Abbruch, Ablauf und gleichzeitige Anfragen bewahren eindeutigen Ausgang',async()=>{
 const end=Date.now()+60000,p=travel(end);await readyTravel(end);
 const other={...p,id:'b'.repeat(32),initiator:'bob'};
 const results=await Promise.allSettled([set(ref(a,travelPath),{session:'ALICE',payload:p}),set(ref(b,travelPath),{session:'BOB',payload:other})]);
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
 const chosen=(await get(ref(a,travelPath+'/payload'))).val(),recipient=chosen.initiator==='alice'?b:a,sessionId=chosen.initiator==='alice'?'BOB':'ALICE';
 await assertSucceeds(set(ref(recipient,travelPath),{session:sessionId,payload:{...chosen,status:'declined'}}));
 await assertFails(set(ref(recipient,travelPath),{session:sessionId,payload:{...chosen,status:'accepted'}}));
 const next={...travel(end,'c'.repeat(32)),revision:2};await assertSucceeds(set(ref(a,travelPath),{session:'ALICE',payload:next}));
 await assertFails(set(ref(b,travelPath),{session:'BOB',payload:{...next,status:'cancelled'}}));
 await assertSucceeds(set(ref(a,travelPath),{session:'ALICE',payload:{...next,status:'cancelled'}}));
 const expired={...travel(end,'d'.repeat(32)),revision:3,deadline:Date.now()-1};
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),travelPath),{session:'ALICE',payload:expired}));
 await assertFails(set(ref(b,travelPath),{session:'BOB',payload:{...expired,status:'accepted'}}));
 await assertSucceeds(set(ref(b,travelPath),{session:'BOB',payload:{...expired,status:'expired'}}));
});
test('Veraltete oder abweichende Positionen und Sitzungswechsel verweigern Sektorwechsel',async()=>{
 const end=Date.now()+60000,p=travel(end);await readyTravel(end);
 await set(ref(b,posPath+'/bob'),{session:'BOB',payload:{...position(end),sectorX:3}});
 await assertFails(set(ref(a,travelPath),{session:'ALICE',payload:p}));
 await set(ref(b,posPath+'/bob'),{session:'BOB',payload:position(end)});await assertSucceeds(set(ref(a,travelPath),{session:'ALICE',payload:p}));
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),posPath+'/bob/payload/updatedAt'),Date.now()-16000));
 await assertFails(set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}}));
 await set(ref(a,'sessions/alice'),{id:'A2',lastSeen:1});
 await assertFails(set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'declined'}}));
 await assertFails(get(ref(b,travelPath+'/payload')));
});
test('Zielvorbereitung braucht Zustimmung beider und gleiche Karte vor jeder Installationsmeldung',async()=>{
 const end=Date.now()+60000,p=travel(end);await readyTravel(end);
 const ap='experimentalTeamTravelReady/alice/bob/alice',bp='experimentalTeamTravelReady/alice/bob/bob';
 const v={id:p.id,revision:p.revision,teamUntil:end,mapDigest:'a'.repeat(64),status:'ready'};
 await set(ref(a,travelPath),{session:'ALICE',payload:p});await assertFails(set(ref(a,ap),{session:'ALICE',payload:v}));
 await set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}});
 await assertFails(set(ref(c,ap),{session:'CAROL',payload:v}));await assertFails(set(ref(b,ap),{session:'BOB',payload:v}));
 await assertSucceeds(set(ref(a,ap),{session:'ALICE',payload:v}));
 await assertFails(set(ref(a,ap),{session:'ALICE',payload:{...v,status:'installed'}}));
 await assertSucceeds(set(ref(b,bp),{session:'BOB',payload:{...v,mapDigest:'b'.repeat(64)}}));
 await assertFails(set(ref(a,ap),{session:'ALICE',payload:{...v,status:'installed'}}));
 await assertFails(set(ref(b,bp),{session:'BOB',payload:v}));
 // Neue Anfrage nach fehlerhafter Vorbereitung ist nicht automatisch freigegeben.
 assert.equal((await get(ref(a,travelPath+'/payload'))).val().status,'accepted');
});
test('Beide dürfen passende Zielinstallation jeweils einmal bestätigen; Sitzungsmarker bleiben privat',async()=>{
 const end=Date.now()+60000,p=travel(end);await readyTravel(end);await set(ref(a,travelPath),{session:'ALICE',payload:p});
 await set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}});
 const ap='experimentalTeamTravelReady/alice/bob/alice',bp='experimentalTeamTravelReady/alice/bob/bob',v={id:p.id,revision:1,teamUntil:end,mapDigest:'a'.repeat(64),status:'ready'};
 await set(ref(a,ap),{session:'ALICE',payload:v});await set(ref(b,bp),{session:'BOB',payload:v});
 await assertSucceeds(set(ref(a,ap),{session:'ALICE',payload:{...v,status:'installed'}}));
 await assertSucceeds(set(ref(b,bp),{session:'BOB',payload:{...v,status:'installed'}}));
 await assertFails(set(ref(a,ap),{session:'ALICE',payload:v}));await assertFails(get(ref(b,ap+'/session')));await assertFails(get(ref(c,ap+'/payload')));
 assert.equal((await get(ref(b,ap+'/payload'))).val().status,'installed');
});
test('Zielkarte nur vom Gastgeber nach Zustimmung; Mitglieder lesen, Änderung und Dritte verboten',async()=>{
 const end=Date.now()+60000,p=travel(end),path='experimentalTeamTravelTarget/alice/bob';await readyTravel(end);
 const payload={id:p.id,revision:p.revision,teamUntil:end,sectorX:p.toX,sectorY:p.toY,seed:101,biome:'forest',map:'.'.repeat(2500)};
 await set(ref(a,travelPath),{session:'ALICE',payload:p});
 await assertFails(set(ref(a,path),{session:'ALICE',payload}));
 await set(ref(b,travelPath),{session:'BOB',payload:{...p,status:'accepted'}});
 await assertFails(set(ref(b,path),{session:'BOB',payload}));
 await assertFails(set(ref(a,path),{session:'ALICE',payload:{...payload,map:'.'.repeat(2499)}}));
 await assertFails(set(ref(a,path),{session:'ALICE',payload:{...payload,sectorX:9}}));
 await assertSucceeds(set(ref(a,path),{session:'ALICE',payload}));
 assert.equal((await assertSucceeds(get(ref(b,path+'/payload')))).val().map.length,2500);
 await assertFails(get(ref(c,path+'/payload')));
 await assertSucceeds(set(ref(a,path),{session:'ALICE',payload}));
 await assertFails(set(ref(a,path),{session:'ALICE',payload:{...payload,map:'X'+'.'.repeat(2499)}}));
 await set(ref(b,'sessions/bob'),{id:'B2',lastSeen:1});
 await assertFails(get(ref(b,path+'/payload')));
 await assertFails(set(ref(a,path),{session:'ALICE',payload}));
});
