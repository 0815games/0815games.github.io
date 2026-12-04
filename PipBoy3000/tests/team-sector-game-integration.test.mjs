// Zwei echte, separate JSDOM-Spielkerne und ein simulierter RTDB-Transport.
// Kein Firebase-Emulator, keine echten Geräte und keine Freigabe von Spielständen.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash,webcrypto} from 'node:crypto';
import {createTeamSectorTransition} from '../src/multiplayer/team-sector-transition.mjs';
import {createTeamSectorTargetClient,fingerprintTeamTarget} from '../src/multiplayer/team-sector-target-client.mjs';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createTeamSectorTravelClient} from '../src/multiplayer/team-sector-travel-client.mjs';
import {createTeamSectorReadyClient} from '../src/multiplayer/team-sector-ready-client.mjs';
import {createTeamSectorHandoff} from '../src/multiplayer/team-sector-handoff.mjs';
import {createTeamSectorGameAdapter,captureTeamTargetSector,prepareTeamTargetSector} from '../src/multiplayer/team-sector-game-adapter.mjs';
import {createTeamWalkInput} from '../src/multiplayer/team-walk-input.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url)),until=1700000060000,now=1700000000000,clone=x=>JSON.parse(JSON.stringify(x));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const map=()=>Array.from({length:50},()=>Array(50).fill('.'));
function fixture(){
 const records=new Map();let seq=0;
 function create(uid,other,y){
  const {window:w,dom}=loadBundle(bundle),game=w.Game,source=map(),destination=map();destination[12][12]='X';
  game.state={saveSlot:0,playerName:uid,worldSeed:101,visitedSectors:['1,2'],view:'map',sector:{x:1,y:2},player:{x:49,y},currentMap:source,inventory:[{id:'stimpack',count:1}],xp:3,isGameOver:false};
  game.worldData={'1,2':{biome:'wasteland',layout:source},'2,2':{biome:'forest',layout:destination}};game.renderStaticMap=()=>{};game.draw=()=>{};
  const network={active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid}},db:{ref:path=>({
   once:async()=>({val:()=>{const k=path.endsWith('/payload')?path.slice(0,-8):path;return records.has(k)?clone(records.get(k).payload):null;}}),
   set:async v=>{records.set(path,clone(v));}
  })}};
  const travel=createTeamSectorTravelClient({network,getState:()=>game.state,other,until,serverNow:async()=>now,crypto:{getRandomValues:a=>{a.fill(++seq);return a;}}});
  const ready=createTeamSectorReadyClient({network,getState:()=>game.state,other}),action=w.CoopWalkActionGuard.acquire({canRelease:()=>true});
  const ui=w.CoopSectorTravelUI.open({travel,getState:()=>game.state,isCurrent:()=>network.active,uid});
  const input=createTeamWalkInput({window:w,run:{getPhase:()=> 'active',move:()=>{}},stopExistingInput:()=>true,canRelease:()=>false,sectorUI:ui});input.start();
  function lock(){const inputToken=w.CoopInputGuard.lock(),saveToken=w.CoopSaveGuard.lock();return {inputToken,saveToken};}
  function handoff(snapshot,transport){
   const protected_=()=>w.CoopInputGuard.isLocked()&&w.CoopSaveGuard.isLocked()&&w.CoopWalkActionGuard.isBlocked();
   const adapter=createTeamSectorGameAdapter({game,isProtected:protected_,isCurrent:()=>network.active,redraw:()=>game.draw()});
   const flow=createTeamSectorHandoff({travel,ready,isProtected:protected_,isCurrent:()=>network.active,
    prepareTarget:async p=>adapter.prepare(p,transport ? await transport.load() : snapshot),fingerprint:transport ? x=>fingerprintTeamTarget(x,webcrypto) : hash,installTarget:t=>adapter.install(t),getTarget:()=>adapter.getTarget()});
   return {adapter,flow};
  }
  return {w,dom,game,network,travel,ready,ui,input,lock,handoff,action};
 }
 return {a:create('alice','bob',8),b:create('bob','alice',17),records,close(){this.a.dom.window.close();this.b.dom.window.close();}};
}
const tick=()=>new Promise(r=>setImmediate(r));
function press(c,label){const b=[...c.ui.element.querySelectorAll('button')].find(e=>e.textContent===label);assert.ok(b,label);
 const e=new c.w.Event('pointerdown',{bubbles:true,cancelable:true});Object.defineProperty(e,'pointerType',{value:'touch'});b.dispatchEvent(e);assert.equal(e.defaultPrevented,true);}
test('Zwei Spielkerne fragen per UI, stimmen zu und installieren identische Hostkarte unter echten lokalen Sperren',async()=>{
 const f=fixture();try{
  await Promise.all([f.a.ui.refresh(),f.b.ui.refresh()]);press(f.a,'Osten');await tick();await f.b.ui.refresh();
  assert.match(f.b.ui.element.textContent,/Anfrage: Sektor 2, 2/);press(f.b,'Gemeinsam wechseln');await tick();await f.a.ui.refresh();
  assert.match(f.a.ui.element.textContent,/Vorbereitung läuft/);assert.equal(f.a.game.state.sector.x,1);assert.equal(f.b.game.state.sector.x,1);
  const target=captureTeamTargetSector(f.a.game,2,2),beforeA=clone(f.a.game.state.inventory),beforeB=clone(f.b.game.state.inventory);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  await a.flow.install();assert.equal(await a.flow.confirmPeer(),false);await b.flow.install();assert.equal(await a.flow.confirmPeer(),true);
  assert.equal(f.a.game.state.sector.x,2);assert.equal(f.b.game.state.sector.x,2);assert.equal(f.a.game.state.player.x,0);assert.equal(f.b.game.state.player.x,0);
  assert.equal(f.a.game.state.player.y,8);assert.equal(f.b.game.state.player.y,17);assert.equal(f.a.game.state.currentMap[12][12],'X');
  assert.deepEqual(clone(f.a.game.state.inventory),beforeA);assert.deepEqual(clone(f.b.game.state.inventory),beforeB);
  assert.ok(f.a.w.CoopInputGuard.isLocked()&&f.b.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Ablehnung aus UI verändert weder Karte noch Spielerposition',async()=>{
 const f=fixture();try{
  const beforeA=clone(f.a.game.state),beforeB=clone(f.b.game.state);await f.a.ui.refresh();press(f.a,'Osten');await tick();
  await f.b.ui.refresh();press(f.b,'Ablehnen');await tick();await f.a.ui.refresh();assert.match(f.a.ui.element.textContent,/abgelehnt/);
  assert.deepEqual(clone(f.a.game.state),beforeA);assert.deepEqual(clone(f.b.game.state),beforeB);
 }finally{f.close();}
});
test('Ungültiger Zielstand, abweichender Cache und gesperrter Rand stoppen vor Installation',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');f.a.lock();
  const other=captureTeamTargetSector(f.a.game,2,2),a=f.a.handoff(other);other.map[0][0]='X';
  await assert.rejects(a.flow.prepare(),/Kartenspeicher/);assert.equal(f.a.game.state.sector.x,1);
  const blocked=captureTeamTargetSector(f.a.game,2,2);for(const row of blocked.map)row[0]='X';f.a.game.worldData['2,2'].layout=clone(blocked.map);
  const b=f.a.handoff(blocked);await assert.rejects(b.flow.prepare(),/Randzugang/);assert.equal(f.a.game.state.sector.x,1);
 }finally{f.close();}
});
test('Fehler in der Darstellung hält UI gesperrt und berichtet fehlende Bestätigung',async()=>{
 const f=fixture();try{
  await f.a.ui.refresh();f.a.network.db.ref=()=>({once:async()=>{throw Error('offline');}});
  assert.equal(await f.a.ui.refresh(),false);assert.match(f.a.ui.element.textContent,/nicht geladen/);
  assert.equal(f.a.ui.element.querySelectorAll('button').length,0);assert.ok(f.a.w.CoopWalkActionGuard.isBlocked());
 }finally{f.close();}
});
test('Position nach Vorbereitung verändert: Installation wird verweigert',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');const target=captureTeamTargetSector(f.a.game,2,2);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  f.a.game.state.player.y++;await assert.rejects(a.flow.install(),/Vorbereiteter Sektor geändert/);assert.equal(f.a.game.state.sector.x,1);
 }finally{f.close();}
});
test('Darstellungsfehler nach Teilinstallation bleibt gesperrt und sendet keine Installationsmeldung',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');const target=captureTeamTargetSector(f.a.game,2,2);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  f.a.game.draw=()=>{throw Error('Zeichnen fehlgeschlagen');};await assert.rejects(a.flow.install(),/Zeichnen/);
  assert.equal(a.adapter.getPhase(),'failed');assert.equal(a.flow.getPhase(),'failed');assert.ok(f.a.w.CoopSaveGuard.isLocked());
  assert.ok([...f.records.values()].every(v=>v.payload?.status!=='installed'));
 }finally{f.close();}
});

test('Hostkarte läuft durch Transport und Web-Crypto in zwei gesperrte Spielkerne',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');f.a.lock();f.b.lock();
  const make=c=>createTeamSectorTargetClient({network:c.network,getState:()=>c.game.state,other:c===f.a?'bob':'alice',host:'alice',until,travel:c.travel,isProtected:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked()&&c.w.CoopWalkActionGuard.isBlocked(),serverNow:async()=>now});
  const host=make(f.a),guest=make(f.b),snapshot=captureTeamTargetSector(f.a.game,2,2);
  await assert.rejects(guest.publish(snapshot),/Gastgeber/);await host.publish(snapshot);
  const a=f.a.handoff(null,host),b=f.b.handoff(null,guest);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  await Promise.all([a.flow.install(),b.flow.install()]);assert.equal(await a.flow.confirmPeer(),true);
  assert.equal(f.b.game.state.currentMap[12][12],'X');assert.equal(f.b.game.state.sector.x,2);assert.ok(f.b.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Transport lehnt manipulierte oder alte Zielkarte und verlorene Sperre ab',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');f.a.lock();f.b.lock();let protected_=true;
  const make=c=>createTeamSectorTargetClient({network:c.network,getState:()=>c.game.state,other:c===f.a?'bob':'alice',host:'alice',until,travel:c.travel,isProtected:()=>protected_,serverNow:async()=>now});
  const a=make(f.a),b=make(f.b);await a.publish(captureTeamTargetSector(f.a.game,2,2));const record=f.records.get('experimentalTeamTravelTarget/alice/bob');
  record.payload.id='f'.repeat(32);await assert.rejects(b.load(),/ungültig/);record.payload.id=p.id;record.payload.map='x';await assert.rejects(b.load(),/ungültig/);
  protected_=false;await assert.rejects(b.load(),/nicht geschützt/);
 }finally{f.close();}
});

test('Kompletter Laborablauf verbindet Zustimmung, Hostübertragung, Web-Crypto und beide Installationen',async()=>{
 const f=fixture();try{
  await f.a.ui.refresh();press(f.a,'Osten');await tick();await f.b.ui.refresh();press(f.b,'Gemeinsam wechseln');await tick();
  const make=c=>createTeamSectorTransition({network:c.network,getState:()=>c.game.state,game:c.game,other:c===f.a?'bob':'alice',host:'alice',until,travel:c.travel,ready:c.ready,serverNow:async()=>now,isCurrent:()=>c.network.active,
   acquireLocks:async()=>c.lock(),isProtected:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked()&&c.w.CoopWalkActionGuard.isBlocked(),redraw:()=>c.game.draw(),crypto:webcrypto});
  const a=make(f.a),b=make(f.b);await a.prepare();assert.equal(await a.installWhenReady(),false);await b.prepare();
  await a.installWhenReady();assert.equal(await a.confirmPeer(),false);await b.installWhenReady();assert.equal(await a.confirmPeer(),true);
  assert.equal(a.getPhase(),'target-locked');assert.equal(b.getPhase(),'target-locked');assert.equal(f.b.game.state.sector.x,2);
 }finally{f.close();}
});

test('Neuer Sektor wird vom Host erzeugt, transportiert und in beiden Spielkernen installiert',async()=>{
 const f=fixture();try{
  delete f.a.game.worldData['2,2'];delete f.b.game.worldData['2,2'];
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');
  const original=clone(f.a.game.state),hostWorldGen=clone({seed:f.a.w.WorldGen._seed,locations:f.a.w.WorldGen.locations,roads:f.a.w.WorldGen.sectorRoads});
  const make=c=>createTeamSectorTransition({network:c.network,getState:()=>c.game.state,game:c.game,other:c===f.a?'bob':'alice',host:'alice',until,travel:c.travel,ready:c.ready,serverNow:async()=>now,isCurrent:()=>c.network.active,
   acquireLocks:async()=>c.lock(),isProtected:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked()&&c.w.CoopWalkActionGuard.isBlocked(),redraw:()=>c.game.draw(),worldGen:c.w.WorldGen,crypto:webcrypto});
  const a=make(f.a),b=make(f.b);await a.prepare();
  assert.equal(Object.hasOwn(f.a.game.worldData,'2,2'),false);assert.deepEqual(clone(f.a.game.state),original);
  assert.deepEqual(clone({seed:f.a.w.WorldGen._seed,locations:f.a.w.WorldGen.locations,roads:f.a.w.WorldGen.sectorRoads}),hostWorldGen);
  await b.prepare();await a.installWhenReady();await b.installWhenReady();assert.equal(await a.confirmPeer(),true);
  assert.deepEqual(clone(f.a.game.state.currentMap),clone(f.b.game.state.currentMap));assert.equal(f.a.game.state.sector.x,2);
  assert.ok(f.a.w.CoopSaveGuard.isLocked()&&f.b.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Isolierte Zielerzeugung entspricht WorldGen samt Wasserquellen ohne Änderungen am laufenden Generator',async()=>{
 const f=fixture();try{
  delete f.a.game.worldData['2,2'];const game=f.a.game,gen=f.a.w.WorldGen,p={status:'accepted',fromX:1,fromY:2,toX:2,toY:2};
  gen.setSeed(3123);gen.rand();const before=clone({seed:gen._seed,locations:gen.locations,roads:gen.sectorRoads});const source=clone(game.state);
  const target=prepareTeamTargetSector({game,worldGen:gen,proposal:p,isProtected:()=>true,isCurrent:()=>true});
  assert.deepEqual(clone({seed:gen._seed,locations:gen.locations,roads:gen.sectorRoads}),before);assert.deepEqual(clone(game.state),source);assert.equal(Object.hasOwn(game.worldData,'2,2'),false);
  gen.setSeed(game.state.worldSeed);const biome=gen.getSectorBiome(2,2),map=gen.createSector(50,50,2,2);gen.placeWaterSources(map,2,2);
  assert.equal(target.biome,biome);assert.deepEqual(target.map,clone(map));
 }finally{await tick();f.close();}
});
test('Vorhandene Hostkarte bleibt erhalten; abgelehnte, veränderte und ungeschützte Vorbereitung erzeugt nichts',async()=>{
 const f=fixture();try{
  const game=f.a.game,p={status:'accepted',fromX:1,fromY:2,toX:2,toY:2},args={game,worldGen:f.a.w.WorldGen,proposal:p,isProtected:()=>true,isCurrent:()=>true};
  const target=prepareTeamTargetSector(args);assert.equal(target.map[12][12],'X');target.map[12][12]='.';assert.equal(game.worldData['2,2'].layout[12][12],'X');
  delete game.worldData['2,2'];game.state.visitedSectors.push('2,2');assert.throws(()=>prepareTeamTargetSector(args),/bereits besucht/);game.state.visitedSectors.pop();assert.throws(()=>prepareTeamTargetSector({...args,proposal:{...p,status:'declined'}}),/nicht geschützt/);
  assert.throws(()=>prepareTeamTargetSector({...args,isProtected:()=>false}),/nicht geschützt/);assert.throws(()=>prepareTeamTargetSector({...args,worldGen:null}),/Weltgenerator/);
  let current=true;const bad={createIsolated:()=>{current=false;return f.a.w.WorldGen.createIsolated();}};
  assert.throws(()=>prepareTeamTargetSector({...args,worldGen:bad,isCurrent:()=>current}),/geändert/);assert.equal(Object.hasOwn(game.worldData,'2,2'),false);
 }finally{await tick();f.close();}
});
test('Sektorinstallation aktualisiert getrennte Erkundung und Anzeige ohne Save, Quest oder Weltereignisse',async()=>{
 const f=fixture();try{
  for(const c of [f.a,f.b]){
   c.game.worldData['2,2'].layout[8][1]='V';c.game.state.zone='Alt (1,2)';c.game.state.hiddenItems={'3,4':'screws'};
   c.game.state.explored={'1,2_1,1':'.'};c.game.state.discoveredPOIs={'1,2':['C']};c.game.state.activeQuests=[{id:'besuch'}];
   for(const method of ['reveal','saveGame','updateQuestProgress','baueRadWolken'])c.game[method]=()=>{throw Error('unerlaubte Nebenwirkung');};
  }
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');const target=captureTeamTargetSector(f.a.game,2,2);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  await a.flow.install();await b.flow.install();assert.equal(await a.flow.confirmPeer(),true);
  for(const c of [f.a,f.b]){
   assert.equal(c.game.state.zone,'Verstrahlter Wald (2,2)');assert.deepEqual(clone(c.game.state.visitedSectors),['1,2','2,2']);
   assert.deepEqual(clone(c.game.state.hiddenItems),{});assert.equal(c.game.state.explored['1,2_1,1'],'.');
   assert.deepEqual(clone(c.game.state.activeQuests),[{id:'besuch'}]);assert.ok(c.w.CoopSaveGuard.isLocked());
  }
  assert.equal(f.a.game.state.explored['2,2_1,8'],'V');assert.deepEqual(clone(f.a.game.state.discoveredPOIs['2,2']),['V']);
  assert.equal(f.b.game.state.explored['2,2_1,8'],undefined);assert.equal(f.b.game.state.discoveredPOIs['2,2'],undefined);
 }finally{f.close();}
});
test('Veränderter Erkundungsstand vor Montage stoppt Installation unter Sperren',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');const target=captureTeamTargetSector(f.a.game,2,2);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  f.a.game.state.visitedSectors.push('3,3');await assert.rejects(a.flow.install(),/Sektorfortschritt.*geändert/);
  assert.equal(f.a.game.state.sector.x,1);assert.ok(f.a.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Manipulation der installierten Sektorprojektion verhindert Partnerbestätigung',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');const target=captureTeamTargetSector(f.a.game,2,2);
  f.a.lock();f.b.lock();const a=f.a.handoff(target),b=f.b.handoff(target);await Promise.all([a.flow.prepare(),b.flow.prepare()]);
  await a.flow.install();await b.flow.install();f.a.game.state.zone='Falsche Zone';
  await assert.rejects(a.flow.confirmPeer(),/Sektorinstallation nicht bestätigt/);assert.equal(a.flow.getPhase(),'failed');assert.ok(f.a.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Gast wartet geschützt auf Hostkarte und setzt denselben Wechsel ohne erneutes Sperren fort',async()=>{
 const f=fixture();try{
  delete f.a.game.worldData['2,2'];delete f.b.game.worldData['2,2'];const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');
  const locks={alice:0,bob:0};const make=c=>createTeamSectorTransition({network:c.network,getState:()=>c.game.state,game:c.game,other:c===f.a?'bob':'alice',host:'alice',until,travel:c.travel,ready:c.ready,serverNow:async()=>now,isCurrent:()=>c.network.active,
   acquireLocks:async()=>{locks[c.network.myId]++;c.lock();},isProtected:()=>c.w.CoopInputGuard.isLocked()&&c.w.CoopSaveGuard.isLocked()&&c.w.CoopWalkActionGuard.isBlocked(),redraw:()=>c.game.draw(),worldGen:c.w.WorldGen,crypto:webcrypto});
  const a=make(f.a),b=make(f.b);assert.deepEqual(await b.prepare(),{status:'waiting-target'});assert.equal(b.getPhase(),'waiting-target');
  assert.equal(f.b.game.state.sector.x,1);assert.deepEqual(await b.prepare(),{status:'waiting-target'});assert.equal(locks.bob,1);
  await a.prepare();assert.equal((await b.prepare()).status,'prepared');assert.equal(locks.bob,1);
  await b.installWhenReady();await a.installWhenReady();assert.equal(await b.confirmPeer(),true);assert.ok(f.b.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
test('Gast beendet Warten ohne Montage, wenn sich die Zustimmung ändert',async()=>{
 const f=fixture();try{
  const p=await f.a.travel.request(2,2);await f.b.travel.respond(p,'accepted');
  const b=createTeamSectorTransition({network:f.b.network,getState:()=>f.b.game.state,game:f.b.game,other:'alice',host:'alice',until,travel:f.b.travel,ready:f.b.ready,serverNow:async()=>now,isCurrent:()=>true,
   acquireLocks:async()=>f.b.lock(),isProtected:()=>f.b.w.CoopInputGuard.isLocked()&&f.b.w.CoopSaveGuard.isLocked()&&f.b.w.CoopWalkActionGuard.isBlocked(),redraw:()=>f.b.game.draw(),crypto:webcrypto});
  assert.equal((await b.prepare()).status,'waiting-target');f.records.get('experimentalTeamTravel/alice/bob').payload.status='declined';
  await assert.rejects(b.prepare(),/Sektorentscheidung geändert/);assert.equal(b.getPhase(),'failed');assert.equal(f.b.game.state.sector.x,1);assert.ok(f.b.w.CoopSaveGuard.isLocked());
 }finally{f.close();}
});
