import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {normalizeCharacterName, resolveNameClaims} from '../../src/multiplayer/name-lookup.mjs';
import {createNameMigrationAdapter, stageNameDirectory, auditNameDirectory} from '../../src/multiplayer/name-migration-runner.mjs';
import {createSharedTeamClient} from '../../src/multiplayer/shared-team-client.mjs';
import {createTeamSectorClient} from '../../src/multiplayer/team-sector-client.mjs';
import {createTeamPositionClient} from '../../src/multiplayer/team-position-client.mjs';
import {ref as v10ref, get as v10get, set as v10set} from 'firebase/database';

const require = createRequire(import.meta.url);
const firebase = require('firebase8/app');
require('firebase8/auth'); require('firebase8/database');
const source = (await readFile(new URL('../../src/social.js', import.meta.url), 'utf8'))
  .replace(/^import \{normalizeCharacterName, resolveNameClaims\} from '\.\/multiplayer\/name-lookup\.mjs';\s*/,'');
const rules = await readFile(new URL('../database.rules.json', import.meta.url), 'utf8');
const config = {apiKey:'demo-key',authDomain:'demo-pipboy.firebaseapp.com',projectId:'demo-pipboy',databaseURL:'http://127.0.0.1:9000?ns=demo-pipboy'};
const limit = p => Promise.race([p, new Promise((_,reject) => setTimeout(() => reject(new Error('Zeitüberschreitung')), 8000))]);

async function client(label, name, session) {
  const app = firebase.initializeApp(config,label);
  const auth = app.auth(); auth.useEmulator('http://127.0.0.1:9099/');
  const db = app.database(); db.useEmulator('127.0.0.1',9000);
  const user = (await limit(auth.createUserWithEmailAndPassword(`${label}@example.invalid`, 'test-password-123'))).user;
  await limit(db.ref(`sessions/${user.uid}`).set({id:session,lastSeen:Date.now()}));
  await limit(db.ref(`saves/${user.uid}/0`).set({_session:session,playerName:name}));
  await limit(db.ref(`players/${user.uid}`).set({_session:session,name,lastSeen:Date.now()}));
  const Game = {checkLineOfSight:()=>true, state:{playerName:name,saveSlot:0,view:'friends',isGameOver:false}};
  const Network = {active:true,myId:user.uid,sessionId:session,auth,db};
  const window = {Network,Game};
  const context = vm.createContext({window,Network,Game,Date,Promise,Error,normalizeCharacterName,resolveNameClaims});
  vm.runInContext(source,context);
  return {app,auth,db,uid:user.uid,social:window.Social,Game};
}

test('zwei echte Firebase-8-Clients: Name, Anfrage, Annahme und Entfernen', {timeout:40000}, async () => {
  const env = await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
  let a,b;
  try {
    await env.clearDatabase();
    a = await client('friends-a','ADA','A'); b = await client('friends-b','BEA','B');
    assert.equal(await limit(a.social.aktiviereName()),'ADA');
    assert.equal(await limit(b.social.aktiviereName()),'BEA');
    await limit(a.social.sende('BEA'));
    let bList = await limit(b.social.liste());
    assert.equal(bList.length,1); assert.equal(bList[0].name,'ADA'); assert.equal(bList[0].status,'pending');
    await limit(b.social.entscheide(a.uid,'accepted'));
    let aList = await limit(a.social.liste());
    assert.equal(aList[0].name,'BEA'); assert.equal(aList[0].status,'accepted');
    await limit(a.social.einladungSenden(b.uid));
    assert.equal((await limit(b.social.einladungLaden(a.uid))).status,'pending');
    await limit(b.social.einladungEntscheiden(a.uid,'accepted'));
    assert.equal((await limit(a.social.einladungLaden(b.uid))).status,'accepted');
    Object.assign(a.Game.state,{currentMap:Array.from({length:50},()=>Array(50).fill('.')),player:{x:25,y:25},sector:{x:4,y:4}});
    const invitation = await limit(a.social.einladungLaden(b.uid));
    const now = await limit(a.social.serverZeit(a.social.zugang()));
    assert.equal(await limit(a.social.vorschauSenden(b.uid,invitation,now)),true);
    const guestBefore=JSON.stringify(b.Game.state);
    const image=await limit(b.social.vorschauLaden(a.uid));
    assert.equal(image.map.length,2500); assert.equal(image.map[0],' '); assert.equal(image.map[25*50+25],'.');
    assert.equal(image.x,25); assert.equal(image.sectorX,4); assert.equal(JSON.stringify(b.Game.state),guestBefore);
    await limit(a.social.truppReservieren(b.uid));
    assert.equal((await limit(a.social.truppStatus(b.uid,invitation,now))).status,'waiting');
    await limit(b.social.truppReservieren(a.uid));
    assert.equal((await limit(a.social.truppStatus(b.uid,invitation,now))).status,'ready');
    assert.equal((await limit(b.social.truppStatus(a.uid,invitation,now))).status,'ready');
    // Der experimentelle Client läuft nur im Emulator und verändert keine Welt.
    const teamA=createSharedTeamClient({db:a.db,auth:a.auth,active:true,myId:a.uid,sessionId:'A'},()=>a.Game.state,b.uid);
    const teamB=createSharedTeamClient({db:b.db,auth:b.auth,active:true,myId:b.uid,sessionId:'B'},()=>b.Game.state,a.uid);
    await limit(teamA.propose(invitation.expiresAt));
    const proposal=await limit(teamB.read());
    assert.equal(proposal.host,a.uid); assert.equal(proposal.status,'waiting');
    await limit(teamB.accept(proposal));
    const active=await limit(teamA.read()); assert.equal(active.status,'active');
    Object.assign(a.Game.state,{worldSeed:123,view:'map',inventory:[{id:'private'}],isGameOver:false});
    const netA={db:a.db,auth:a.auth,active:true,myId:a.uid,sessionId:'A'}, netB={db:b.db,auth:b.auth,active:true,myId:b.uid,sessionId:'B'};
    const hostClient=createTeamSectorClient(netA,()=>a.Game.state,b.uid,()=>a.social.serverZeit(a.social.zugang()),()=>({'4,4':{biome:'city'}}));
    const guestClient=createTeamSectorClient(netB,()=>b.Game.state,a.uid,()=>b.social.serverZeit(b.social.zugang()),()=>({}));
    await limit(hostClient.publish(invitation.expiresAt));
    const sector=await limit(guestClient.load(invitation.expiresAt));
    assert.equal(sector.state.worldSeed,123); assert.equal(sector.state.currentMap[25][25],'.');
    assert.equal(sector.worldData['4,4'].biome,'city'); assert.equal(sector.state.inventory,undefined);
    Object.assign(b.Game.state,{view:'map',player:{x:20,y:21},sector:{x:4,y:4}});
    const posA=createTeamPositionClient(netA,()=>a.Game.state,b.uid,()=>a.social.serverZeit(a.social.zugang()),invitation.expiresAt);
    const posB=createTeamPositionClient(netB,()=>b.Game.state,a.uid,()=>b.social.serverZeit(b.social.zugang()),invitation.expiresAt);
    await Promise.all([limit(posA.publish()),limit(posB.publish())]);
    assert.equal((await limit(posA.read())).x,20); assert.equal((await limit(posB.read())).x,25);
    b.Game.state.player.x=21; await limit(posB.publish()); assert.equal((await limit(posA.read())).x,21);
    await assert.rejects(limit(teamB.accept(proposal)));
    await limit(teamB.end(active)); assert.equal((await limit(teamA.read())).status,'ended');
    assert.equal(a.Game.state.worldSeed,123); assert.equal(b.Game.state.player.x,21);
    await limit(b.social.truppVerlassen());
    assert.equal((await limit(a.social.truppStatus(b.uid,invitation,now))).status,'waiting');
    await limit(a.social.truppVerlassen());
    await limit(a.social.einladungEntscheiden(b.uid,'ended'));
    assert.equal((await limit(b.social.einladungLaden(a.uid))).status,'ended');
    await limit(a.social.entscheide(b.uid,'removed'));
    assert.equal((await limit(b.social.liste())).length,0);
  } finally {
    if(a) await limit(a.app.delete()).catch(()=>{});
    if(b) await limit(b.app.delete()).catch(()=>{});
    await env.cleanup();
  }
});

test('Alle Slots mit echtem Client registrieren; Offline-Account über anderen Charakter finden', {timeout:40000}, async () => {
  const env = await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
  let a,b;
  try {
    await env.clearDatabase();
    a=await client('friends-slots-a','ADA','A'); b=await client('friends-slots-b','BEA','B');
    await limit(b.db.ref(`saves/${b.uid}/1`).set({_session:'B',playerName:'CORA'}));
    await limit(b.social.registriereAlleCharaktere());
    b.db.goOffline();
    assert.equal(await limit(a.social.suche('BEA')),b.uid);
    assert.equal(await limit(a.social.suche('CORA')),b.uid);
    await limit(a.social.sende('CORA'));
    b.db.goOnline();
    await limit(new Promise(resolve => {
      const connected=b.db.ref('.info/connected');
      const listener=snapshot => {
        if (snapshot.val() === true) { connected.off('value',listener); resolve(); }
      };
      connected.on('value',listener);
    }));
    const list=await limit(b.social.liste());
    assert.equal(list.length,1); assert.equal(list[0].sender,a.uid); assert.equal(list[0].status,'pending');
    await limit(b.social.entscheide(a.uid,'accepted'));
    await assert.rejects(limit(a.social.sende('BEA')),/bereits befreundet/);
  } finally {
    if(a) await limit(a.app.delete()).catch(()=>{});
    if(b) { b.db.goOnline(); await limit(b.app.delete()).catch(()=>{}); }
    await env.cleanup();
  }
});

test('Normalisierte Suche mit echten Clients erkennt Offline-Namen und Konflikte', {timeout:40000}, async () => {
  const env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
  let a,b,c;
  try {
    await env.clearDatabase();
    // Phase nur im Emulator per Admin-Hilfe setzen; keine Produktionsänderung.
    await env.withSecurityRulesDisabled(ctx=>setPhase(ctx.database(),'building'));
    a=await client('case-search-a','ADA','A'); b=await client('case-search-b','BeA','B');
    await limit(b.social.aktiviereName());
    await assert.rejects(limit(a.social.suche('bea')),/Kein registrierter/);
    await env.withSecurityRulesDisabled(ctx=>setPhase(ctx.database(),'ready'));
    assert.equal(await limit(a.social.suche('bEa')),b.uid);
    await limit(a.social.sende('bEa'));
    assert.equal((await limit(b.social.liste()))[0].status,'pending');
    await limit(b.social.entscheide(a.uid,'declined'));
    c=await client('case-search-c','BEA','C'); await limit(c.social.aktiviereName());
    await assert.rejects(limit(a.social.suche('bea')),/mehrdeutig/);
    await assert.rejects(limit(a.social.sende('bea')),/mehrdeutig/);
  } finally {
    if(a) await limit(a.app.delete()).catch(()=>{});
    if(b) await limit(b.app.delete()).catch(()=>{});
    if(c) await limit(c.app.delete()).catch(()=>{});
    await env.cleanup();
  }
});
async function setPhase(db,phase) {
  const {ref,set}=await import('firebase/database');
  await set(ref(db,'experimentalSocialCasePhase'),phase);
}

test('Betreiber-Backfill erfasst Offline-Slots und bleibt in building', {timeout:40000}, async () => {
  const env=await initializeTestEnvironment({projectId:'demo-pipboy',database:{host:'127.0.0.1',port:9000,rules}});
  let a,b;
  try {
    await env.clearDatabase();
    const admin=env.authenticatedContext('y7leFkzBmqN05Dj5M2f49fP3v0a2').database();
    await v10set(v10ref(admin,'experimentalSocialCasePhase'),'building');
    a=await client('case-migrate-a','ADA','A'); b=await client('case-migrate-b','Bea','B');
    await limit(b.db.ref(`saves/${b.uid}/1`).set({_session:'B',playerName:'Cora'}));
    b.db.goOffline();
    const compat={ref:path=>({once:()=>v10get(v10ref(admin,path)),set:value=>v10set(v10ref(admin,path),value)})};
    const adapter=createNameMigrationAdapter({db:compat,isCurrent:()=>true});
    const result=await limit(stageNameDirectory(adapter));
    assert.equal(result.characters,3); assert.equal(result.phase,'building');
    assert.equal((await v10get(v10ref(admin,'experimentalSocialCasePhase'))).val(),'building');
    assert.equal((await v10get(v10ref(admin,`experimentalFoldedNames/CORA/${b.uid}/1`))).val(),'Cora');
    let audit=await limit(auditNameDirectory(adapter));
    assert.equal(audit.issueCount,0); assert.equal(audit.inspectionOnly,true);
    await env.withSecurityRulesDisabled(ctx=>v10set(v10ref(ctx.database(),`experimentalFoldedNames/ALT/${b.uid}/1`),'Alt'));
    audit=await limit(auditNameDirectory(adapter));
    assert.equal(audit.issueCount,1); assert.equal(audit.issues[0].kind,'claim');
    // Nur zu Testzwecken die (durch Regeln gesperrte) ready-Phase simulieren.
    await env.withSecurityRulesDisabled(ctx=>setPhase(ctx.database(),'ready'));
    assert.equal(await limit(a.social.suche('cOrA')),b.uid);
  } finally {
    if(a) await limit(a.app.delete()).catch(()=>{});
    if(b) {b.db.goOnline();await limit(b.app.delete()).catch(()=>{});}
    await env.cleanup();
  }
});
