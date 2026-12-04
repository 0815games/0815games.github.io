// Verdrahtung des gemeinsamen Kampfs mit zwei echten JSDOM-Spielkernen,
// UI.openCoopCombatView, Loopback-HTTP und Gast-Slotjournal-Checkpoint.
// KEIN Produktivpfad und kein echter Zwei-Geräte-Browsertest.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {webcrypto} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {IDBFactory} from 'fake-indexeddb';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createTeamPositionService} from '../src/multiplayer/team-position-service.mjs';
import {createTeamSectorService} from '../src/multiplayer/team-sector-service.mjs';
import {createSaveSlotAdmissionService} from '../src/multiplayer/save-slot-admission-service.mjs';
import {createLockedGuestSaveService} from '../src/multiplayer/locked-guest-save-service.mjs';
import {createSaveSlotReleaseService} from '../src/multiplayer/save-slot-release-service.mjs';
import {createSaveSlotAdoptionService} from '../src/multiplayer/save-slot-adoption-service.mjs';
import {createSaveSlotBoundaryRecoveryService} from '../src/multiplayer/save-slot-boundary-recovery-service.mjs';
import {createSaveSlotReadService} from '../src/multiplayer/save-slot-read-service.mjs';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {createTeamSwapIdentity} from '../src/multiplayer/team-swap-identity.mjs';
import {createGuestSlotGameRuntime} from '../src/multiplayer/guest-slot-game-runtime.mjs';
import {createSharedCombatService} from '../src/multiplayer/shared-combat-service.mjs';
import {createSharedCombatRewardService} from '../src/multiplayer/shared-combat-rewards.mjs';
import {createCombatLootPolicy} from '../src/multiplayer/shared-combat-loot.mjs';
import {createSharedCombatGameRuntime} from '../src/multiplayer/shared-combat-game-runtime.mjs';

const bundle=fileURLToPath(new URL('../app.js',import.meta.url));
const now=1700000000000,until=now+60000;
const clone=x=>JSON.parse(JSON.stringify(x));
const map=()=>Array.from({length:50},()=>Array(50).fill('.'));
const tick=()=>new Promise(r=>setTimeout(r,10));
async function waitFor(fn,msg='Timeout'){
 for(let i=0;i<200;i++){if(await fn())return;await tick();}
 throw Error(msg);
}
const genA='a'.repeat(32),genB='b'.repeat(32),enc='e'.repeat(32);

async function setup({enemyHp=5,enemyDmg=1,dropId='junk_metal',loot=10,bobRanged=false}={}){
 let root={
  sessions:{bob:{id:'bobS'},alice:{id:'aliceS'}},
  players:{
   bob:{_session:'bobS',lastSeen:now,name:'Bob',sector:{x:4,y:5}},
   alice:{_session:'aliceS',lastSeen:now,name:'Alice',sector:{x:1,y:2}}
  },
  saves:{bob:{0:{playerName:'Bob'}},alice:{0:{playerName:'Alice'}}},
  experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},
  experimentalInvitations:{alice:{bob:{status:'accepted',sender:'bob',expiresAt:until}}}
 };
 let tail=Promise.resolve();
 const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));return {committed:true};});tail=p.catch(()=>{});return p;};
 const verifyIdentity=async r=>{if(!['alice','bob'].includes(r.token))throw Error('invalid');return {uid:r.token,session:r.session};};
 const config={verifyIdentity,transact,readSnapshot:async()=>structuredClone(root),now:()=>now};
 const service=createTeamService(config),positionService=createTeamPositionService(config),sectorService=createTeamSectorService(config);
 const admission=createSaveSlotAdmissionService(config),saves=createLockedGuestSaveService({...config,snapshotMode:'json-v1'}),release=createSaveSlotReleaseService(config),
  adopt=createSaveSlotAdoptionService(config),boundary=createSaveSlotBoundaryRecoveryService(config),reader=createSaveSlotReadService(config);
 const slotService={acquire:admission.acquire,write:saves.write,resolve:saves.resolve,release:release.release,adopt:adopt.adopt,recoverBoundary:boundary.recover,read:reader.read};

 const itemDefs={
  stimpack:{type:'consumable',name:'Stimpack'},
  ammo:{type:'ammo',name:'Munition'},
  junk_metal:{type:'junk',name:'Altmetall'},
  knife:{type:'weapon',name:'Kampfmesser'}
 };
 const prefixes={sharp:{name:'Scharfes',dmgMult:1.2,valMult:1.2,color:'text-green-400'}};
 const lootPolicy=createCombatLootPolicy({itemDefs,prefixes,chances:[{key:'sharp',bis:1}]});
 const db={ref:()=>({set:async()=>{}})};

 function makeGame(uid,name,seed,sector,player,inv,ranged){
  const {window:w,dom}=loadBundle(bundle),game=w.Game;
  game.state={
   saveSlot:0,playerName:name,view:'map',worldSeed:seed,sector,player,currentMap:map(),
   explored:{home:1},visitedSectors:[`${sector.x},${sector.y}`],
   inventory:clone(inv),xp:3,caps:12,hp:20,maxHp:30,ammo:ranged?10:0,
   equip:{weapon:ranged?{id:'pistol',ammoType:'ammo'}:{id:'knife'}},
   isGameOver:false,inDialog:false
  };
  game.worldData={[`${sector.x},${sector.y}`]:{layout:game.state.currentMap,biome:'wasteland'}};
  game.items={...game.items,...itemDefs};
  game.renderStaticMap=()=>{};game.draw=()=>{};
  Object.assign(w.Network,{active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid,getIdToken:async()=>uid}},db});
  return {w,dom,game,network:w.Network};
 }

 const host=makeGame('bob','Bob',202,{x:4,y:5},{x:7,y:8},[{id:'stimpack',count:2},{id:'ammo',count:10}],bobRanged);
 const guest=makeGame('alice','Alice',101,{x:1,y:2},{x:3,y:4},[{id:'stimpack',count:2}],false);
 root.saves.alice[0]=clone(guest.game.state);

 for(const c of [host,guest]){
  c.identity=await createTeamSwapIdentity({network:c.network,getState:()=>c.game.state,
   isLocked:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked(),crypto:webcrypto});
  c.http=createTeamHttpClient({network:c.network,identity:c.identity,fetcher:async(path,opts)=>fetch(origin+path,opts)});
 }

 const profile=(uid,ranged)=>({uid,hp:20,maxHp:30,str:10,per:10,agi:5,armor:2,damage:20,ranged,ammo:ranged?10:0,ammoCost:ranged?2:0,stimpacks:2,heal:10,crit:0,weaponPerk:0});
 const combatService=createSharedCombatService({
  verifyIdentity,transact,readSnapshot:async()=>structuredClone(root),now:()=>now,
  lootPolicy,bindVitals:true,
  getEncounter:(_root,team,_who,encounterId)=>{
   assert.equal(encounterId,enc);
   return {sectorX:4,sectorY:5,enemy:{id:'radroach',name:'Rad-Kakerlake',hp:enemyHp,dmg:enemyDmg,xp:15,loot,drops:[{id:dropId,c:1}]},
    players:[profile(team.host,bobRanged),profile(team.guest,false)]};
  },
  authorizeAction:(_root,team,who,state)=>state.teamId===team.id&&state.players.some(p=>p.uid===who.uid),
  getRewardBindings:()=>[{uid:'bob',slot:0,generation:genB},{uid:'alice',slot:0,generation:genA}]
 });
 const combatRewardService=createSharedCombatRewardService({verifyIdentity,transact,itemDefs,lootPolicy});

 let handle;const server=createServer((req,res)=>handle(req,res));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin=`http://127.0.0.1:${server.address().port}`;
 handle=createEmulatorTeamHttpHandler({service,positionService,sectorService,slotService,combatService,combatRewardService,allowedOrigin:origin,slotMaxBytes:1024*1024+8192});

 const {id:teamId}=await host.http.send({operationId:'1'.repeat(32),action:'create',input:{guest:'alice',slot:0,name:'Bob'}});
 await guest.http.send({operationId:'2'.repeat(32),action:'join',input:{id:teamId,slot:0,name:'Alice'}});

 root.coopCombatProgressLab={
  u_bob:{slot_0:{generation:genB,revision:0,xp:3,caps:12,inventoryJson:JSON.stringify(host.game.state.inventory),maxSlots:15}},
  u_alice:{slot_0:{generation:genA,revision:0,xp:3,caps:12,inventoryJson:JSON.stringify(guest.game.state.inventory),maxSlots:15}}
 };
 root.coopCombatVitalsLab={
  u_bob:{slot_0:{generation:genB,revision:0,hp:20,maxHp:30,ammo:bobRanged?10:0,stimpacks:2}},
  u_alice:{slot_0:{generation:genA,revision:0,hp:20,maxHp:30,ammo:0,stimpacks:2}}
 };

 const guestRuntime=await createGuestSlotGameRuntime({window:guest.w,http:guest.http,identity:guest.identity,crypto:webcrypto,indexedDB:new IDBFactory()});
 await guestRuntime.transition.enter({state:host.game.state,worldData:host.game.worldData},async()=>true);

 host.w.CoopWalkActionGuard.acquire({canRelease:()=>false});
 guest.w.CoopWalkActionGuard.acquire({canRelease:()=>false});

 const timers=new Set();
 const schedule=(fn,ms)=>{const t=setTimeout(fn,ms);timers.add(t);return t;};
 const cancel=t=>{clearTimeout(t);timers.delete(t);};
 const hostCombat=await createSharedCombatGameRuntime({
  window:host.w,http:host.http,teamId,identity:host.identity,crypto:webcrypto,indexedDB:new IDBFactory(),
  itemDefs,lootPolicy,pollInterval:60000,schedule,cancel
 });
 const guestCombat=await createSharedCombatGameRuntime({
  window:guest.w,http:guest.http,teamId,identity:guest.identity,crypto:webcrypto,indexedDB:new IDBFactory(),
  itemDefs,lootPolicy,pollInterval:60000,schedule,cancel,
  onSettled:async()=>{await guestRuntime.transition.checkpoint();}
 });
 return {
  origin,teamId,host,guest,hostCombat,guestCombat,guestRuntime,
  root:()=>structuredClone(root),
  button:(win,label)=>[...win.document.querySelectorAll('button')].find(b=>b.textContent===label),
  clickTurn:async(combat,win,label)=>{
   const before=(await combat.client.read(teamId)).revision;
   const btn=[...win.document.querySelectorAll('button')].find(b=>b.textContent===label);
   assert.ok(btn&&!btn.disabled,`Button ${label} nicht klickbar: ${win.document.body.textContent}`);
   btn.click();
   await waitFor(async()=>{
    if(win.document.body.textContent.includes('DEIN ZUG'))return false;
    if(await combat.client.pending())return false;
    try{return (await combat.client.read(teamId)).revision>before;}catch{return false;}
   },`Zug ${label} nicht abgeschlossen`);
  },
  close:async()=>{
   hostCombat.stop();guestCombat.stop();
   for(const t of timers)clearTimeout(t);
   await tick();
   host.dom.window.close();guest.dom.window.close();
   await new Promise(r=>server.close(r));
  }
 };
}

test('Gemeinsamer Kampf mit zwei echten Spielkernen: Sieg, UI-Züge, gleiche Kronkorken, Loot & Gast-Checkpoint',async()=>{
 const f=await setup({enemyHp:5,dropId:'knife',loot:10});
 try{
  await f.hostCombat.start(enc);
  await f.guestCombat.openExisting();

  assert.match(f.host.w.document.body.textContent,/GEMEINSAMER KAMPF/);
  assert.match(f.guest.w.document.body.textContent,/GEMEINSAMER KAMPF/);

  // Über echte UI-Klicks kämpfen bis Gegner besiegt ist.
  for(let i=0;i<10;i++){
   const st=await f.hostCombat.client.read(f.teamId);
   if(st.status==='won')break;
   const actor=st.players[st.turn].uid==='bob'?f.host:f.guest;
   const actorCombat=actor===f.host?f.hostCombat:f.guestCombat;
   await actorCombat.presenter.refresh();
   await f.clickTurn(actorCombat,actor.w,'KÖRPER');
  }
  await f.hostCombat.presenter.refresh();
  await f.guestCombat.presenter.refresh();

  assert.match(f.host.w.document.body.textContent,/GEGNER BESIEGT/);
  assert.match(f.guest.w.document.body.textContent,/GEGNER BESIEGT/);
  // Vor Abrechnung keine Gutschrift und kein Schließen erlaubt.
  assert.equal(f.guest.game.state.xp,3);
  assert.equal(f.guest.game.state.caps,12);
  assert.throws(()=>f.guestCombat.presenter.close(),/nicht bestätigt/);

  const resHost=await f.hostCombat.settleAndApply();
  const resGuest=await f.guestCombat.settleAndApply();
  assert.equal(resHost.status,'settled');
  assert.equal(resGuest.status,'settled');

  // Gleiche XP und gleicher gewürfelter Kronkorkenbetrag für beide.
  assert.equal(f.host.game.state.xp,18);
  assert.equal(f.guest.game.state.xp,18);
  assert.equal(f.host.game.state.caps,f.guest.game.state.caps);
  assert.ok(f.host.game.state.caps>12);

  // Individuelle Waffe mit Präfix im echten Inventar.
  const hostWeapon=f.host.game.state.inventory.find(i=>i.id==='knife');
  const guestWeapon=f.guest.game.state.inventory.find(i=>i.id==='knife');
  assert.equal(hostWeapon?.props?.prefix,'sharp');
  assert.equal(guestWeapon?.props?.prefix,'sharp');

  // Gast-Checkpoint hat Fortschritt sicher in die Heimat projiziert ohne worldSeed zu überschreiben.
  const marker=(await f.guestRuntime.journal.state()).marker;
  const savedGuest=(await f.guest.http.readLabSlot({slot:0,lockId:marker.lockId,expectedDigest:marker.digest})).save;
  assert.equal(savedGuest.worldSeed,101);
  assert.equal(savedGuest.xp,18);
  assert.equal(savedGuest.caps,f.guest.game.state.caps);
  assert.ok(savedGuest.inventory.some(i=>i.id==='knife'&&i.props?.prefix==='sharp'));

  // Zweite Abrechnung ist idempotent ohne Doppelgutschrift.
  const again=await f.guestCombat.settleAndApply();
  assert.equal(again.alreadyApplied,true);
  assert.equal(f.guest.game.state.xp,18);

  // Nach Abschluss ist das Kampf-Overlay geschlossen.
  assert.equal(f.host.w.document.querySelector('[aria-label="Gemeinsamer Kampf"]'),null);
  assert.equal(f.guest.w.document.querySelector('[aria-label="Gemeinsamer Kampf"]'),null);
 }finally{await f.close();}
});

test('Flucht überträgt verbrauchte Stimpacks, Munition und TP ohne Belohnung in echte Spielstände',async()=>{
 const f=await setup({enemyHp:100,enemyDmg:2,bobRanged:true});
 try{
  await f.hostCombat.start(enc);
  await f.guestCombat.openExisting();

  // Host schießt mit Munition auf KÖRPER (2 Munition verbraucht).
  await f.clickTurn(f.hostCombat,f.host.w,'KÖRPER');
  await f.guestCombat.presenter.refresh();

  // Gast heilt mit Stimpack (1 Stimpack verbraucht), dann Gegnerzug, dann Host flieht.
  await f.clickTurn(f.guestCombat,f.guest.w,'HEILEN');
  await f.hostCombat.presenter.refresh();

  // Flucht versuchen (50%-Wurf -> ggf. mehrere Runden bis fled).
  for(let i=0;i<25;i++){
   const state=await f.hostCombat.client.read(f.teamId);
   if(state.status==='fled')break;
   const actor=state.players[state.turn].uid==='bob'?f.host:f.guest;
   const actorCombat=actor===f.host?f.hostCombat:f.guestCombat;
   await actorCombat.presenter.refresh();
   await f.clickTurn(actorCombat,actor.w,'FLUCHT');
  }
  const final=await f.hostCombat.client.read(f.teamId);
  assert.equal(final.status,'fled');

  await f.hostCombat.settleAndApply();
  await f.guestCombat.settleAndApply();

  assert.equal(f.host.game.state.xp,3);
  assert.equal(f.guest.game.state.xp,3);
  assert.equal(f.host.game.state.inventory.find(i=>i.id==='ammo')?.count,8);
  assert.equal(f.host.game.state.ammo,8);
  assert.equal(f.guest.game.state.inventory.find(i=>i.id==='stimpack')?.count,1);
  const marker=(await f.guestRuntime.journal.state()).marker;
  const savedGuest=(await f.guest.http.readLabSlot({slot:0,lockId:marker.lockId,expectedDigest:marker.digest})).save;
  assert.equal(savedGuest.inventory.find(i=>i.id==='stimpack')?.count,1);
 }finally{await f.close();}
});

test('Niederlage und Sitzungswechsel sperren Abrechnung und Schließen des Kampf-Overlays',async()=>{
 const f=await setup({enemyHp:10000,enemyDmg:100});
 try{
  await f.hostCombat.start(enc);
  await f.guestCombat.openExisting();

  for(let i=0;i<20;i++){
   const state=await f.hostCombat.client.read(f.teamId);
   if(state.status==='down')break;
   const actor=state.players[state.turn].uid==='bob'?f.host:f.guest;
   const actorCombat=actor===f.host?f.hostCombat:f.guestCombat;
   await actorCombat.presenter.refresh();
   await f.clickTurn(actorCombat,actor.w,'KOPF');
  }
  const downState=await f.hostCombat.client.read(f.teamId);
  assert.equal(downState.status,'down');
  await assert.rejects(f.hostCombat.settleAndApply(),/nicht abgerechnet|nicht abgerechnet werden/);
  assert.throws(()=>f.hostCombat.presenter.close(),/nicht bestätigt/);

  // Sitzungswechsel sperrt weitere Aktionen sofort.
  f.guest.network.sessionId='other';
  assert.equal(f.guestCombat.isCurrent(),false);
  await assert.rejects(f.guestCombat.settleAndApply(),/geändert/);
 }finally{await f.close();}
});
