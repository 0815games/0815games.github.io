import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {createEmulatorTeamHttpHandler} from '../firebase/team-emulator-http.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
import {runInNewContext} from 'node:vm';
import {startSharedCombat,advanceSharedCombat} from '../src/multiplayer/shared-combat-engine.mjs';
import {createSharedCombatService} from '../src/multiplayer/shared-combat-service.mjs';
import {createSharedCombatClient,createSharedCombatCommandStore} from '../src/multiplayer/shared-combat-client.mjs';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {applyTeamOperation} from '../src/multiplayer/team-authority.mjs';
const tid='a'.repeat(32),enc='b'.repeat(32),time=200000;
const player=(uid,overrides={})=>({uid,hp:30,maxHp:30,str:4,per:5,agi:4,armor:2,damage:6,ranged:false,ammo:0,ammoCost:0,stimpacks:2,heal:10,crit:0,weaponPerk:0,...overrides});
const enemy=(overrides={})=>({id:'radRoach',name:'Rad-Kakerlake',hp:15,dmg:3,xp:[10,20],loot:2,drops:[{id:'junk_metal',c:0.6},{id:'caps',c:0.5}],...overrides});
const start=(en=enemy(),players=[player('a'),player('b')])=>startSharedCombat({id:'c'.repeat(32),teamId:tid,sectorX:1,sectorY:2,enemy:en,players});
const move=(s,uid,action='attack',part=1,rng=()=>0.2)=>advanceSharedCombat(s,{uid,revision:s.revision,action,...(action==='attack'?{part}:{})},rng);
const queue=(...values)=>()=>{if(!values.length)throw Error('Zufallszahlen erschöpft');return values.shift();};
test('Abwechselnde Züge: Host, Gast und ein Gegnerzug gegen denselben Gegner',()=>{
 const first=start(enemy({hp:100})),host=move(first,'a');assert.equal(first.enemy.hp,100);assert.equal(host.enemy.hp,92);assert.equal(host.turn,1);
 const second=move(host,'b','attack',1,queue(0,0.5,0.8,0));assert.equal(second.enemy.hp,84);assert.equal(second.turn,0);assert.equal(second.round,2);
 assert.equal(second.lastEvent.type,'enemy');assert.equal(second.lastEvent.target,'b');assert.equal(second.players[1].hp,28);
});
test('Falscher Spieler, veraltete Revision und ungültige Zielteile ändern Zustand nicht',()=>{
 const s=start();assert.throws(()=>move(s,'b'),/nicht aktuell/);
 assert.throws(()=>advanceSharedCombat(s,{uid:'a',revision:5,action:'attack',part:1},()=>0),/nicht aktuell/);
 assert.throws(()=>move(s,'a','attack',7),/ungültig/);assert.equal(s.revision,0);assert.equal(s.enemy.hp,15);
});
test('Munition, Fehlversuch und Heilung ändern nur den jeweiligen Kämpfer',()=>{
 const s=start(enemy({hp:100}),[player('a',{ranged:true,ammo:1,ammoCost:1}),player('b',{hp:15})]);
 const miss=move(s,'a','attack',1,()=>0.999);assert.equal(miss.players[0].ammo,0);assert.equal(miss.enemy.hp,100);
 const healed=move(miss,'b','heal',undefined,queue(0,0.999));assert.equal(healed.players[1].hp,25);assert.equal(healed.players[1].stimpacks,1);
 assert.throws(()=>move(healed,'a'),/Munition/);
});
test('Sieg: gleiche EP und gleiche Kronkorken, pro Teilnehmer eigene Itemwürfe',()=>{
 const s=start(enemy({hp:1,xp:[10,20],loot:10,drops:[{id:'caps',c:0.5},{id:'knife',c:0.5},{id:'scrap',c:0.5}]}));
 const won=move(s,'a','attack',1,queue(0,0.5,0.4,0.2,0.1,0.2,0.9,0.9,0.2));
 assert.equal(won.status,'won');assert.deepEqual(won.reward,{xp:14,caps:4,items:{a:['knife'],b:['scrap']}});
 assert.throws(()=>move(won,'b'),/nicht aktuell/);
});
test('Niederlage beendet gemeinsamen Kampf ohne automatische Charakterlöschung',()=>{
 const s=start(enemy({hp:100,dmg:100}),[player('a',{hp:2}),player('b')]);const h=move(s,'a');const down=move(h,'b','attack',1,queue(0,0.5,0,0));
 assert.equal(down.status,'down');assert.equal(down.players[0].hp,0);assert.equal(down.reward,null);assert.equal(s.players[0].hp,2);
});
test('Flucht beendet den Kampf ohne Beute, ungültige RNG-Werte werden abgewiesen',()=>{
 const s=start();assert.equal(move(s,'a','flee',undefined,()=>0.1).status,'fled');assert.throws(()=>move(s,'a','flee',undefined,()=>1),/Zufallswert/);
});
test('Echte Gegnerliste kann als serverseitiges Kampfprofil verwendet werden',()=>{
 const sandbox={window:{}};runInNewContext(readFileSync(new URL('../src/data/data_monsters.js',import.meta.url),'utf8'),sandbox);
 const catalog=JSON.parse(JSON.stringify(sandbox.window.GameData.monsters.radRoach)),s=start({...catalog,id:'radRoach'});
 assert.equal(s.enemy.maxHp,15);assert.equal(s.enemy.drops[0].id,'junk_metal');
});
function serviceFixture(getRewardBindings,lootPolicy,bindVitals=false,players){
 let root={sessions:{a:{id:'aS'},b:{id:'bS'}},players:{a:{_session:'aS',lastSeen:time,name:'A',sector:{x:1,y:2}},b:{_session:'bS',lastSeen:time,name:'B',sector:{x:1,y:2}}},
  saves:{a:{0:{playerName:'A'}},b:{0:{playerName:'B'}}},experimentalFriendPairs:{a:{b:{status:'accepted'}}},experimentalInvitations:{a:{b:{sender:'a',status:'accepted',expiresAt:time+60000}}},
  readiness:{a:{ready:true,x:1,y:2},b:{ready:true,x:1,y:2}}};
 root=applyTeamOperation(root,{action:'create',id:tid,guest:'b',slot:0,name:'A'},{uid:'a',session:'aS'},time);
 root=applyTeamOperation(root,{action:'join',id:tid,slot:0,name:'B'},{uid:'b',session:'bS'},time);
 let tail=Promise.resolve(),drop=false;const transact=fn=>{const p=tail.then(()=>{root=fn(structuredClone(root));if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const authorizeAction=(r,t)=>['a','b'].every(uid=>r.readiness[uid]?.ready&&r.readiness[uid].x===1&&r.readiness[uid].y===2);
 const service=createSharedCombatService({verifyIdentity:async req=>req.identity||({uid:req.token,session:req.session}),transact,readSnapshot:async()=>structuredClone(root),now:()=>time,authorizeAction,getRewardBindings,lootPolicy,bindVitals,
  getEncounter:(r,t,actor,eid)=>eid===enc&&authorizeAction(r,t)?{sectorX:1,sectorY:2,enemy:enemy({hp:100}),players:players||[player('a'),player('b')]}:null});
 return {service,get:()=>structuredClone(root),mutate:fn=>fn(root),drop:v=>{drop=v;}};
}
const req=(uid,operationId)=>({identity:{uid,session:uid+'S'},operationId});
test('Zwei gleichzeitige Kampfauslöser erzeugen atomar nur eine Begegnung',async()=>{
 const f=serviceFixture(),r=await Promise.allSettled([f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc}),f.service.start(req('b','2'.repeat(32)),{teamId:tid,encounterId:enc})]);
 assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(r.filter(x=>x.status==='rejected').length,1);assert.equal((await f.service.read(req('a'),tid)).enemy.hp,100);
});
test('Verlorene Zugantwort wird idempotent geklärt und nicht doppelt ausgeführt',async()=>{
 const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc}),input={teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1};
 f.drop(true);await assert.rejects(f.service.act(req('a','2'.repeat(32)),input),/verloren/);f.drop(false);const confirmed=await f.service.act(req('a','2'.repeat(32)),input);
 assert.equal(confirmed.revision,1);assert.equal((await f.service.read(req('b'),tid)).revision,1);
 await assert.rejects(f.service.act(req('a','2'.repeat(32)),{...input,part:2}),/anders verwendet/);
});
test('Andere Sektoren, verlorene Bereitschaft und Sitzungswechsel sperren Kampfbefehle',async()=>{
 for(const mutate of [r=>r.readiness.b.x=4,r=>r.readiness.b.ready=false,r=>r.sessions.a.id='new']){
  const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});f.mutate(mutate);
  await assert.rejects(f.service.act(req('a','2'.repeat(32)),{teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1}));
 }
});
test('Ungültiger Kampfstart, falscher Account und doppelte veraltete Züge bleiben abgewiesen',async()=>{
 const f=serviceFixture();f.mutate(r=>{r.readiness.b.ready=false;});await assert.rejects(f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc}),/nicht bestätigt/);
 f.mutate(r=>{r.readiness.b.ready=true;});const started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 const moveA={teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1};await assert.rejects(f.service.act(req('b','2'.repeat(32)),moveA),/nicht aktuell/);
 await f.service.act(req('a','2'.repeat(32)),moveA);await assert.rejects(f.service.act(req('a','3'.repeat(32)),moveA),/nicht aktuell/);
});
test('Eine Begegnung kann auch nach Kampfende nicht erneut ausgelöst werden',async()=>{
 const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 f.mutate(root=>{const entry=root.coopCombatLab[tid],state=JSON.parse(entry.stateJson);state.status='fled';entry.status='fled';entry.stateJson=JSON.stringify(state);});
 await assert.rejects(f.service.start(req('a','2'.repeat(32)),{teamId:tid,encounterId:enc}),/bereits verwendet/);
 assert.equal(f.get().coopCombatEncounterLab[tid][enc],started.battleId);
});
test('Zwei Clients steuern dieselbe Begegnung über Labor-HTTP',async()=>{
 const f=serviceFixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin=`http://127.0.0.1:${server.address().port}`,unused=async()=>{throw Error('unbenutzt');};
 const service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
 handler=createEmulatorTeamHttpHandler({service,combatService:f.service,allowedOrigin:origin});
 const client=uid=>createTeamHttpClient({network:{sessionId:uid+'S',auth:{currentUser:{getIdToken:async()=>uid}}},identity:{check(){}},fetcher:(path,options)=>fetch(origin+path,options)});
 try{
  const a=client('a'),b=client('b'),began=await a.startLabCombat('1'.repeat(32),{teamId:tid,encounterId:enc});
  assert.equal((await b.readLabCombat(tid)).id,began.battleId);
  const act={teamId:tid,battleId:began.battleId,revision:0,action:'attack',part:1};
  await assert.rejects(b.actLabCombat('2'.repeat(32),act),/unbestätigt/);
  const first=await a.actLabCombat('3'.repeat(32),act);assert.equal(first.revision,1);
  const second=await b.actLabCombat('4'.repeat(32),{...act,revision:1});assert.equal(second.revision,2);
  const state=await a.readLabCombat(tid);assert.equal(state.revision,2);assert.equal(state.turn,0);assert.equal(state.round,2);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('Neuer Kampf darf einen ungeklärten Abschluss nicht überschreiben',async()=>{
 const f=serviceFixture();await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 f.mutate(root=>{const entry=root.coopCombatLab[tid],state=JSON.parse(entry.stateJson);state.status='won';entry.status='won';entry.stateJson=JSON.stringify(state);});
 await assert.rejects(f.service.start(req('a','2'.repeat(32)),{teamId:tid,encounterId:'d'.repeat(32)}),/nicht abgerechnet/);
 assert.equal(f.get().coopCombatLab[tid].status,'won');
});
test('Kampfclient klärt verlorene HTTP-Antwort mit derselben vorgemerkten Vorgangs-ID',async()=>{
 const f=serviceFixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin=`http://127.0.0.1:${server.address().port}`,unused=async()=>{throw Error('unbenutzt');};
 const service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
 handler=createEmulatorTeamHttpHandler({service,combatService:f.service,allowedOrigin:origin});
 try{
  let lose=false;const transport=createTeamHttpClient({network:{sessionId:'aS',auth:{currentUser:{getIdToken:async()=> 'a'}}},identity:{check(){}},fetcher:async(path,options)=>{const r=await fetch(origin+path,options);if(lose)throw Error('Antwort verloren');return r;}});
  const factory=new IDBFactory(),store=createSharedCombatCommandStore(factory),getIdentity=()=>({account:'a',session:'aS',sessionTag:'a'.repeat(64)});
  const client=()=>createSharedCombatClient({store,getIdentity,transport,crypto:webcrypto});
  lose=true;await assert.rejects(client().begin('start',{teamId:tid,encounterId:enc}),/Antwort verloren/);lose=false;
  const pending=await store.read(),result=await client().retry();assert.equal(result.revision,0);assert.equal(await store.read(),null);
  assert.equal((await client().read(tid)).id,result.battleId);assert.equal(f.get().coopCombatOperationsLab.u_a['op_'+pending.operationId].result.battleId,result.battleId);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('Kampfclient lässt bei Sitzungswechsel und falschem Beleg den Vorgang unverändert offen',async()=>{
 const store=createSharedCombatCommandStore(new IDBFactory());let session='aS';const identity=()=>({account:'a',session,sessionTag:'a'.repeat(64)});
 const transport={startLabCombat:async()=>({battleId:'c'.repeat(32),revision:99,status:'active'}),actLabCombat:async()=>({}),readLabCombat:async()=>({})};
 const client=createSharedCombatClient({store,getIdentity:identity,transport,crypto:webcrypto});
 await assert.rejects(client.begin('start',{teamId:tid,encounterId:enc}),/nicht bestätigt/);const before=await store.read();
 session='new';await assert.rejects(client.retry(),/Wiederherstellung/);assert.deepEqual(await store.read(),before);
});
test('Konkurrierende Tabs können nicht zwei lokale Kampfbefehle vormerken',async()=>{
 const store=createSharedCombatCommandStore(new IDBFactory()),getIdentity=()=>({account:'a',session:'aS',sessionTag:'a'.repeat(64)});
 const transport={startLabCombat:async()=>{throw Error('offline');},actLabCombat:async()=>({}),readLabCombat:async()=>({})};
 const c=()=>createSharedCombatClient({store,getIdentity,transport,crypto:webcrypto});
 const outcomes=await Promise.allSettled([c().begin('start',{teamId:tid,encounterId:enc}),c().begin('start',{teamId:tid,encounterId:enc})]);
 assert.equal(outcomes.filter(r=>r.status==='rejected').length,2);assert.ok(await store.read());
 assert.ok(outcomes.some(r=>/Klärung/.test(r.reason.message)));assert.ok(outcomes.some(r=>/offline/.test(r.reason.message)));
});

test('Zwei Labor-Kampfansichten synchronisieren Züge und klären einen Antwortverlust',async()=>{
 const {JSDOM}=await import('jsdom');const {createSharedCombatPresenter}=await import('../src/multiplayer/shared-combat-presenter.mjs');
 const source=readFileSync(new URL('../src/ui/ui_coop_combat.js',import.meta.url),'utf8'),f=serviceFixture();
 const started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 function setup(uid){
  const dom=new JSDOM('<body><main>SPIEL</main></body>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;
  w.UI={};w.CoopWalkActionGuard={isBlocked:()=>true,generation:()=>1};w.Game={state:{hp:30}};w.eval(source);
  let lose=false,scheduled=null;const transport={
   startLabCombat:(operationId,input)=>f.service.start(req(uid,operationId),input),
   actLabCombat:async(operationId,input)=>{const result=await f.service.act(req(uid,operationId),input);if(lose)throw Error('Antwort verloren');return result;},
   readLabCombat:teamId=>f.service.read(req(uid),teamId)
  };
  const store=createSharedCombatCommandStore(new IDBFactory()),client=createSharedCombatClient({store,transport,crypto:webcrypto,getIdentity:()=>({account:uid,session:uid+'S',sessionTag:'a'.repeat(64)})});
  const presenter=createSharedCombatPresenter({client,ui:w.UI,teamId:tid,uid,isCurrent:()=>true,canClose:()=>true,
   schedule:fn=>{scheduled=fn;return 1;},cancel:()=>{scheduled=null;}});
  const button=label=>[...w.document.querySelectorAll('button')].find(el=>el.textContent===label);
  return {dom,w,store,client,presenter,button,lose:v=>lose=v,poll:async()=>{const fn=scheduled;assert.ok(fn);scheduled=null;fn();for(let i=0;i<20;i++)await new Promise(r=>setImmediate(r));}};
 }
 const a=setup('a'),b=setup('b');const settle=async()=>{for(let i=0;i<30;i++)await new Promise(r=>setImmediate(r));};
 try{
  await a.presenter.open();await b.presenter.open();a.presenter.startPolling();b.presenter.startPolling();
  assert.equal(a.button('KÖRPER').disabled,false);assert.equal(b.button('KÖRPER').disabled,true);
  a.lose(true);a.button('KÖRPER').click();await settle();assert.ok(await a.store.read());assert.match(a.w.document.body.textContent,/UNGEKLÄRT/);
  await b.poll();assert.equal(b.button('KÖRPER').disabled,false);
  a.lose(false);a.button('VORGANG ERNEUT PRÜFEN').click();await settle();assert.equal(await a.store.read(),null);
  assert.equal((await a.client.read(tid)).revision,1);b.button('KÖRPER').click();await settle();
  await a.poll();assert.equal((await a.client.read(tid)).revision,2);assert.equal(a.button('KÖRPER').disabled,false);
  assert.equal(JSON.stringify(a.w.Game.state),'{"hp":30}');assert.equal(JSON.stringify(b.w.Game.state),'{"hp":30}');
  a.button('SCHLIESSEN').click();await a.presenter.open();assert.ok(a.button('KÖRPER'));assert.equal(started.battleId,(await a.client.read(tid)).id);
 }finally{a.presenter.stopPolling();b.presenter.stopPolling();a.dom.window.close();b.dom.window.close();}
});

const generationA='d'.repeat(32),generationB='e'.repeat(32);
const bindings=()=>[{uid:'a',slot:0,generation:generationA},{uid:'b',slot:0,generation:generationB}];
const progress=(generation,extra={})=>({generation,revision:0,xp:100,caps:50,inventoryJson:'[]',maxSlots:4,...extra});
async function rewardFixture(lootPolicy,extraItems={}){
 const {createSharedCombatRewardService}=await import('../src/multiplayer/shared-combat-rewards.mjs');
 const f=serviceFixture(bindings,lootPolicy);
 f.mutate(r=>{r.coopCombatProgressLab={u_a:{slot_0:progress(generationA)},u_b:{slot_0:progress(generationB)}};});
 const started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 // Reproduzierbarer Siegzustand aus serverseitigem Laborregister; kein echter Save.
 f.mutate(r=>{const entry=r.coopCombatLab[tid],s=JSON.parse(entry.stateJson);s.status='won';s.enemy.hp=0;s.reward={xp:12,caps:7,items:{a:['junk_metal'],b:['ammo']}};entry.status='won';entry.stateJson=JSON.stringify(s);});
 let tail=Promise.resolve(),drop=false;
 const transact=fn=>{const p=tail.then(()=>{f.mutate(root=>{const result=fn(structuredClone(root));for(const k of Object.keys(root))delete root[k];Object.assign(root,result);});if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const settlement=createSharedCombatRewardService({verifyIdentity:async r=>r.identity||{uid:r.token,session:r.session},transact,itemDefs:{junk_metal:{type:'junk'},ammo:{type:'ammo'},...extraItems},lootPolicy});
 return {...f,settlement,input:{teamId:tid,battleId:started.battleId},dropReward:x=>{drop=x;}};
}
test('Kampfsieg wird einmal atomar auf beide Labor-Konten mit individueller Beute verteilt',async()=>{
 const f=await rewardFixture();const [a,b]=await Promise.all([f.settlement.settle(req('a'),f.input),f.settlement.settle(req('b'),f.input)]);
 assert.equal(a.status,'settled');assert.deepEqual(a,b);const root=f.get(),pa=root.coopCombatProgressLab.u_a.slot_0,pb=root.coopCombatProgressLab.u_b.slot_0;
 assert.equal(pa.xp,112);assert.equal(pb.xp,112);assert.equal(pa.caps,57);assert.equal(pb.caps,57);assert.equal(pa.revision,1);assert.equal(pb.revision,1);
 assert.deepEqual(JSON.parse(pa.inventoryJson),[{id:'junk_metal',count:1,isNew:true}]);assert.deepEqual(JSON.parse(pb.inventoryJson),[{id:'ammo',count:1,isNew:true}]);
});
test('Abrechnungsantwortverlust und erneuter Versuch nach Sitzungswechsel zahlen nicht doppelt',async()=>{
 const f=await rewardFixture();f.dropReward(true);await assert.rejects(f.settlement.settle(req('a'),f.input),/verloren/);f.dropReward(false);
 f.mutate(r=>{r.sessions.a.id='new';});await f.settlement.settle({identity:{uid:'a',session:'new'}},f.input);
 const p=f.get().coopCombatProgressLab;assert.equal(p.u_a.slot_0.xp,112);assert.equal(p.u_b.slot_0.caps,57);assert.equal(p.u_a.slot_0.revision,1);
});
test('Voller Rucksack oder fremde Generation verhindern jegliche Teilgutschrift',async()=>{
 for(const mutate of [r=>r.coopCombatProgressLab.u_b.slot_0.maxSlots=0,r=>r.coopCombatProgressLab.u_b.slot_0.generation='f'.repeat(32)]){
  const f=await rewardFixture();f.mutate(mutate);const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Sitzung, Teilnehmer, Gewinnzustand und Belohnungsbindung werden geprüft',async()=>{
 for(const mutation of [r=>r.sessions.a.id='new',r=>delete r.coopCombatRewardBindingsLab[tid],r=>{r.coopCombatLab[tid].status='fled';}]){
  const f=await rewardFixture();f.mutate(mutation);const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);
 }
 const f=await rewardFixture();f.mutate(r=>{r.sessions.c={id:'cS'};});await assert.rejects(f.settlement.settle(req('c'),f.input),/Kein Kampfteilnehmer/);
});
test('Beschädigter Beleg oder unbekannte und als Caps getarnte Beute werden nicht gutgeschrieben',async()=>{
 for(const mutation of [
  r=>{r.coopCombatRewardReceiptsLab={[JSON.parse(r.coopCombatLab[tid].stateJson).id]:{bad:true}};},
  r=>{const entry=r.coopCombatLab[tid],s=JSON.parse(entry.stateJson);s.reward.items.b=['unknown'];entry.stateJson=JSON.stringify(s);},
  r=>{const entry=r.coopCombatLab[tid],s=JSON.parse(entry.stateJson);s.reward.items.b=['caps'];entry.stateJson=JSON.stringify(s);}
 ]){const f=await rewardFixture();f.mutate(mutation);const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);}
});
test('Fehlerhafte Generationenbindung verhindert schon den atomaren Kampfstart',async()=>{
 const f=serviceFixture(()=>[{uid:'a',slot:0,generation:generationA},{uid:'a',slot:0,generation:generationB}]);
 await assert.rejects(f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc}),/empfänger/);assert.equal(f.get().coopCombatLab,undefined);
});
test('Kampfmaschinen-Sieg kann mit unverändertem gemeinsamen Wurf abgerechnet werden',async()=>{
 const f=await rewardFixture();let reward;
 f.mutate(r=>{const entry=r.coopCombatLab[tid],s=JSON.parse(entry.stateJson);s.status='active';s.enemy.hp=1;s.reward=null;
  const won=advanceSharedCombat(s,{uid:'a',revision:s.revision,action:'attack',part:1},()=>0.2);assert.equal(won.status,'won');reward=won.reward;entry.stateJson=JSON.stringify(won);entry.status=won.status;});
 await f.settlement.settle(req('b'),f.input);const p=f.get().coopCombatProgressLab;
 for(const uid of ['a','b']){const account=p['u_'+uid].slot_0;assert.equal(account.xp,100+reward.xp);assert.equal(account.caps,50+reward.caps);
  assert.deepEqual(JSON.parse(account.inventoryJson).map(x=>x.id),reward.items[uid]);}
});
test('Überlauf und fehlerhafte Labor-Inventare verhindern eine vollständige Abrechnung',async()=>{
 for(const mutate of [r=>{r.coopCombatProgressLab.u_a.slot_0.xp=Number.MAX_SAFE_INTEGER;},r=>{r.coopCombatProgressLab.u_b.slot_0.inventoryJson='invalid';}]){
  const f=await rewardFixture();f.mutate(mutate);const before=f.get();await assert.rejects(f.settlement.settle(req('b'),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Beim Authentifizieren veränderte Aufrufdaten werden nicht als Abrechnungsziel übernommen',async()=>{
 const {createSharedCombatRewardService}=await import('../src/multiplayer/shared-combat-rewards.mjs');
 const f=await rewardFixture(),input={...f.input};let release;const wait=new Promise(r=>release=r);
 const service=createSharedCombatRewardService({verifyIdentity:async()=>{await wait;return {uid:'a',session:'aS'};},transact:async fn=>{f.mutate(r=>{const next=fn(structuredClone(r));Object.assign(r,next);});return {committed:true};},itemDefs:{junk_metal:{type:'junk'},ammo:{type:'ammo'}}});
 const pending=service.settle({},input);input.teamId='f'.repeat(32);release();assert.equal((await pending).battleId,f.input.battleId);
});

test('Besondere Waffen werden im Labor einzeln zugestellt und nicht erneut gewürfelt',async()=>{
 const {createCombatLootPolicy}=await import('../src/multiplayer/shared-combat-loot.mjs');
 const itemDefs={knife:{type:'weapon',name:'Messer'}},base=createCombatLootPolicy({itemDefs,prefixes:{special:{name:'Toll',dmgMult:1.5,valMult:2,color:'gold'}},chances:[{key:'special',bis:0.5}]});
 const policy={roll:(id,rng)=>base.roll(id,()=>0.1),verify:item=>base.verify(item)};const f=await rewardFixture(policy,itemDefs);
 f.mutate(r=>{const e=r.coopCombatLab[tid],s=JSON.parse(e.stateJson);s.status='active';s.enemy.hp=1;s.enemy.drops=[{id:'knife',c:1}];s.reward=null;e.stateJson=JSON.stringify(s);e.status='active';});
 // Es können Treffer verfehlen; ein Fehlversuch bleibt ein echter Zug, daher
 // höchstens zehn getrennte, weiterhin serverseitig autorisierte Runden.
 for(let i=0;i<20;i++){const s=await f.service.read(req(i%2?'b':'a'),tid);if(s.status==='won')break;const uid=s.players[s.turn].uid;await f.service.act(req(uid,(i+20).toString(16).padStart(32,'0')),{teamId:tid,battleId:s.id,revision:s.revision,action:'attack',part:1});}
 const result=await f.service.read(req('a'),tid);assert.equal(result.status,'won');assert.equal(result.reward.items.a[0].props.prefix,'special');
 await f.settlement.settle(req('a'),f.input);await f.settlement.settle(req('b'),f.input);
 const root=f.get();for(const uid of ['a','b']){const inv=JSON.parse(root.coopCombatProgressLab['u_'+uid].slot_0.inventoryJson);assert.equal(inv.length,1);assert.equal(inv[0].props.prefix,'special');assert.equal(inv[0].isNew,true);}
});
test('Manipulierte besondere Waffe oder voller Slot verhindern beide Gutschriften',async()=>{
 const {createCombatLootPolicy}=await import('../src/multiplayer/shared-combat-loot.mjs'),itemDefs={knife:{type:'weapon',name:'Messer'}};
 const policy=createCombatLootPolicy({itemDefs,prefixes:{special:{name:'Toll',dmgMult:1.5,valMult:2,color:'gold'}},chances:[{key:'special',bis:0.5}]});
 for(const tamper of [true,false]){const f=await rewardFixture(policy,itemDefs);f.mutate(r=>{const e=r.coopCombatLab[tid],s=JSON.parse(e.stateJson);s.reward.items.b=[policy.roll('knife',()=>0)];
  if(tamper)s.reward.items.b[0].props.dmgMult=999;else r.coopCombatProgressLab.u_b.slot_0.maxSlots=0;e.stateJson=JSON.stringify(s);});
  const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);}
});
test('Unbekannten Kampfbefehl atomar abbrechen verhindert verspätete Ausführung',async()=>{
 const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 const input={teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1},request=req('a','2'.repeat(32));
 assert.deepEqual(await f.service.resolve(request,'act',input),{status:'cancelled'});
 await assert.rejects(f.service.act(request,input),/abgebrochen/);assert.equal((await f.service.read(req('a'),tid)).revision,0);
 assert.deepEqual(await f.service.resolve(request,'act',input),{status:'cancelled'});
 await assert.rejects(f.service.resolve(request,'act',{...input,part:2}),/anders verwendet/);
});
test('Gleichzeitiger Zug und Abbruch liefern exklusiv einen Ausgang',async()=>{
 for(let i=0;i<8;i++){
  const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
  const input={teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1},request=req('a','2'.repeat(32));
  const actions=i%2?[f.service.act(request,input),f.service.resolve(request,'act',input)]:[f.service.resolve(request,'act',input),f.service.act(request,input)];
  const results=await Promise.allSettled(actions),resolved=results[i%2?1:0].value,state=await f.service.read(req('a'),tid);
  if(resolved.status==='cancelled'){assert.equal(state.revision,0);assert.equal(results[1].status,'rejected');}
  else{assert.equal(resolved.status,'committed');assert.equal(resolved.result.revision,1);assert.equal(state.revision,1);assert.equal(results[0].status,'fulfilled');}
 }
});
test('Auflösung findet festgeschriebenen Zug nach Teamablauf und blockiert falsche Sitzung',async()=>{
 const f=serviceFixture(),started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});
 const input={teamId:tid,battleId:started.battleId,revision:0,action:'attack',part:1},request=req('a','2'.repeat(32));
 await f.service.act(request,input);f.mutate(r=>{r.coopAuthority.teams[tid].until=time-1;});
 assert.equal((await f.service.resolve(request,'act',input)).status,'committed');
 f.mutate(r=>{r.sessions.a.id='other';});await assert.rejects(f.service.resolve(request,'act',input),/sitzung/i);
});
test('Labor-HTTP und IndexedDB klären abgewiesenen Zug und blockieren spätes Replay',async()=>{
 const f=serviceFixture();let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin=`http://127.0.0.1:${server.address().port}`,unused=async()=>{throw Error('unbenutzt');};
 const service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));handler=createEmulatorTeamHttpHandler({service,combatService:f.service,allowedOrigin:origin});
 const transport=createTeamHttpClient({network:{sessionId:'aS',auth:{currentUser:{getIdToken:async()=> 'a'}}},identity:{check(){}},fetcher:(path,options)=>fetch(origin+path,options)});
 const store=createSharedCombatCommandStore(new IDBFactory()),client=createSharedCombatClient({store,transport,crypto:webcrypto,getIdentity:()=>({account:'a',session:'aS',sessionTag:'a'.repeat(64)})});
 try{const start=await client.begin('start',{teamId:tid,encounterId:enc});
  // Heal bei vollem Leben wird serverseitig abgewiesen, bleibt aber lokal offen.
  const input={teamId:tid,battleId:start.battleId,revision:0,action:'heal'};await assert.rejects(client.begin('act',input));
  const pending=await store.read();assert.deepEqual(await client.resolve(),{status:'cancelled'});assert.equal(await store.read(),null);
  await assert.rejects(transport.actLabCombat(pending.operationId,input));assert.equal((await client.read(tid)).revision,0);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
test('Verlorene Auflösungsantwort behält den lokalen Vorgang und wird idempotent geklärt',async()=>{
 const f=serviceFixture();let lose=true;const store=createSharedCombatCommandStore(new IDBFactory());
 const transport={startLabCombat:(op,input)=>f.service.start(req('a',op),input),actLabCombat:(op,input)=>f.service.act(req('a',op),input),readLabCombat:team=>f.service.read(req('a'),team),
  resolveLabCombat:async(op,kind,input)=>{const r=await f.service.resolve(req('a',op),kind,input);if(lose)throw Error('Antwort verloren');return r;}};
 const client=createSharedCombatClient({store,transport,crypto:webcrypto,getIdentity:()=>({account:'a',session:'aS',sessionTag:'a'.repeat(64)})});
 const started=await client.begin('start',{teamId:tid,encounterId:enc});await assert.rejects(client.begin('act',{teamId:tid,battleId:started.battleId,revision:0,action:'heal'}));
 const before=await store.read();await assert.rejects(client.resolve(),/verloren/);assert.deepEqual(await store.read(),before);lose=false;
 assert.equal((await client.resolve()).status,'cancelled');assert.equal(await store.read(),null);
});
test('Auflösung eines ausgeführten Zuges bestätigt Beleg und löscht Vormerkung erst danach',async()=>{
 const f=serviceFixture(),store=createSharedCombatCommandStore(new IDBFactory());let lose=true;
 const transport={startLabCombat:(op,input)=>f.service.start(req('a',op),input),actLabCombat:async(op,input)=>{const r=await f.service.act(req('a',op),input);if(lose)throw Error('offline');return r;},readLabCombat:id=>f.service.read(req('a'),id),
  resolveLabCombat:(op,kind,input)=>f.service.resolve(req('a',op),kind,input)};
 const c=createSharedCombatClient({store,transport,crypto:webcrypto,getIdentity:()=>({account:'a',session:'aS',sessionTag:'a'.repeat(64)})});
 const start=await c.begin('start',{teamId:tid,encounterId:enc});await assert.rejects(c.begin('act',{teamId:tid,battleId:start.battleId,revision:0,action:'attack',part:1}));
 const result=await c.resolve();assert.equal(result.status,'committed');assert.equal(result.result.revision,1);assert.equal(await store.read(),null);assert.equal((await c.read(tid)).revision,1);
});
test('Unbestätigte Auflösung und Sitzungswechsel behalten die Vormerkung',async()=>{
 let session='aS';const store=createSharedCombatCommandStore(new IDBFactory());const transport={startLabCombat:async()=>{throw Error('offline');},actLabCombat:async()=>{},readLabCombat:async()=>{},resolveLabCombat:async()=>({status:'committed',result:{battleId:'c'.repeat(32),revision:4,status:'active'}})};
 const c=createSharedCombatClient({store,transport,crypto:webcrypto,getIdentity:()=>({account:'a',session,sessionTag:'a'.repeat(64)})});
 await assert.rejects(c.begin('start',{teamId:tid,encounterId:enc}));const before=await store.read();await assert.rejects(c.resolve(),/nicht bestätigt/);assert.deepEqual(await store.read(),before);
 session='new';await assert.rejects(c.resolve(),/Wiederherstellung/);assert.deepEqual(await store.read(),before);
});
async function vitalsFixture(){
 const {createSharedCombatRewardService}=await import('../src/multiplayer/shared-combat-rewards.mjs');
 const players=[player('a',{hp:20}),player('b',{ranged:true,ammo:10,ammoCost:2})],f=serviceFixture(bindings,undefined,true,players);
 const vit=(generation,p)=>({generation,revision:0,hp:p.hp,maxHp:p.maxHp,ammo:p.ammo,stimpacks:p.stimpacks});
 f.mutate(r=>{r.coopCombatVitalsLab={u_a:{slot_0:vit(generationA,players[0])},u_b:{slot_0:vit(generationB,players[1])}};
  r.coopCombatProgressLab={u_a:{slot_0:progress(generationA)},u_b:{slot_0:progress(generationB)}};});
 const started=await f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc});let tail=Promise.resolve(),drop=false;
 const transact=fn=>{const p=tail.then(()=>{f.mutate(root=>{const next=fn(structuredClone(root));for(const key of Object.keys(root))delete root[key];Object.assign(root,next);});if(drop)throw Error('Antwort verloren');return {committed:true};});tail=p.catch(()=>{});return p;};
 const settlement=createSharedCombatRewardService({verifyIdentity:async r=>r.identity||{uid:r.token,session:r.session},transact,itemDefs:{junk_metal:{type:'junk'},ammo:{type:'ammo'}}});
 return {...f,settlement,input:{teamId:tid,battleId:started.battleId},dropResult:x=>drop=x};
}
function setCombatState(f,fn){f.mutate(root=>{const entry=root.coopCombatLab[tid],s=fn(JSON.parse(entry.stateJson));entry.status=s.status;entry.stateJson=JSON.stringify(s);});}
test('Flucht übernimmt Heilmittel, Munition und Trefferpunkte beider Laborcharaktere einmalig',async()=>{
 const f=await vitalsFixture();setCombatState(f,s=>{s=advanceSharedCombat(s,{uid:'a',revision:0,action:'heal'},()=>0.1);
  s=advanceSharedCombat(s,{uid:'b',revision:1,action:'attack',part:1},()=>0.1);
  return advanceSharedCombat(s,{uid:'a',revision:2,action:'flee'},()=>0.1);});
 assert.equal((await f.service.read(req('a'),tid)).status,'fled');f.dropResult(true);await assert.rejects(f.settlement.settleOutcome(req('a'),f.input),/verloren/);f.dropResult(false);
 await f.settlement.settleOutcome(req('b'),f.input);const root=f.get(),a=root.coopCombatVitalsLab.u_a.slot_0,b=root.coopCombatVitalsLab.u_b.slot_0;
 assert.equal(a.hp,28);assert.equal(a.stimpacks,1);assert.equal(b.ammo,8);assert.equal(a.revision,1);assert.equal(b.revision,1);
 assert.equal(root.coopCombatProgressLab.u_a.slot_0.xp,100);assert.equal(root.coopCombatProgressLab.u_b.slot_0.caps,50);
});
test('Sieg rechnet Kampfwerte und gleiche Belohnung gemeinsam in einer Transaktion ab',async()=>{
 const f=await vitalsFixture();setCombatState(f,s=>{s.status='won';s.enemy.hp=0;s.players[0].hp=17;s.players[1].ammo=8;
  s.reward={xp:12,caps:7,items:{a:['junk_metal'],b:['ammo']}};return s;});
 await Promise.all([f.settlement.settle(req('a'),f.input),f.settlement.settleOutcome(req('b'),f.input)]);
 const r=f.get();assert.equal(r.coopCombatVitalsLab.u_a.slot_0.hp,17);assert.equal(r.coopCombatVitalsLab.u_b.slot_0.ammo,8);
 assert.equal(r.coopCombatProgressLab.u_a.slot_0.xp,112);assert.equal(r.coopCombatProgressLab.u_b.slot_0.caps,57);assert.equal(r.coopCombatVitalsLab.u_a.slot_0.revision,1);
});
test('Geänderte Kampfwerte und voller Rucksack verhindern jegliche Teilabrechnung',async()=>{
 for(const change of [r=>r.coopCombatVitalsLab.u_b.slot_0.revision++,r=>r.coopCombatProgressLab.u_b.slot_0.maxSlots=0]){
  const f=await vitalsFixture();setCombatState(f,s=>{s.status='won';s.enemy.hp=0;s.reward={xp:12,caps:7,items:{a:['junk_metal'],b:['ammo']}};return s;});f.mutate(change);
  const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Fehlende Pflichtbindung oder nachträglich erhöhte Ressourcen verhindern Gutschrift',async()=>{
 for(const change of [r=>delete r.coopCombatVitalsBindingsLab[tid],r=>{const e=r.coopCombatLab[tid],s=JSON.parse(e.stateJson);s.players[1].ammo=11;e.stateJson=JSON.stringify(s);}]){
  const f=await vitalsFixture();setCombatState(f,s=>{s.status='won';s.enemy.hp=0;s.reward={xp:12,caps:7,items:{a:[],b:[]}};return s;});f.mutate(change);
  const before=f.get();await assert.rejects(f.settlement.settle(req('a'),f.input));assert.deepEqual(f.get(),before);
 }
});
test('Niederlage bleibt ungelöst und löscht keinen Spielstand',async()=>{
 const f=await vitalsFixture();setCombatState(f,s=>{s.status='down';s.players[0].hp=0;return s;});const before=f.get();
 await assert.rejects(f.settlement.settleOutcome(req('a'),f.input));assert.deepEqual(f.get(),before);
});
test('Beim Kampfstart müssen zwei Charaktergenerationen und Profile zu den gespeicherten Kampfwerten passen',async()=>{
 for(const wrong of [p=>p.hp--,p=>p.generation='f'.repeat(32)]){
  const players=[player('a',{hp:20}),player('b',{ranged:true,ammo:10,ammoCost:2})],f=serviceFixture(bindings,undefined,true,players);
  f.mutate(r=>{r.coopCombatVitalsLab={u_a:{slot_0:{generation:generationA,revision:0,hp:20,maxHp:30,ammo:0,stimpacks:2}},
   u_b:{slot_0:{generation:generationB,revision:0,hp:30,maxHp:30,ammo:10,stimpacks:2}}};wrong(r.coopCombatVitalsLab.u_b.slot_0);});
  const before=f.get();await assert.rejects(f.service.start(req('a','1'.repeat(32)),{teamId:tid,encounterId:enc}));assert.deepEqual(f.get(),before);
 }
});
test('Laborwerte ohne erforderliche Bindung können keine Flucht abrechnen',async()=>{
 const f=await rewardFixture();setCombatState(f,s=>{s.status='fled';s.reward=null;return s;});const before=f.get();
 await assert.rejects(f.settlement.settleOutcome(req('a'),f.input),/Bindung fehlt/);assert.deepEqual(f.get(),before);
});
test('Labor-HTTP rechnet Flucht idempotent nach verlorenem Beleg ab',async()=>{
 const f=await vitalsFixture();setCombatState(f,s=>{s.status='fled';s.players[0].hp=12;s.players[1].ammo=8;return s;});
 let handler;const server=createServer((req,res)=>handler(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin=`http://127.0.0.1:${server.address().port}`,unused=async()=>{throw Error('unbenutzt');};
 const service=Object.fromEntries(['create','join','leave','recoverOutcome','resolveOutcome','readActive'].map(k=>[k,unused]));
 handler=createEmulatorTeamHttpHandler({service,combatService:f.service,combatRewardService:f.settlement,allowedOrigin:origin});let lose=true;
 const client=createTeamHttpClient({network:{sessionId:'aS',auth:{currentUser:{getIdToken:async()=> 'a'}}},identity:{check(){}},fetcher:async(path,options)=>{const r=await fetch(origin+path,options);if(lose)throw Error('Antwort verloren');return r;}});
 try{await assert.rejects(client.settleLabCombatOutcome(f.input),/verloren/);lose=false;assert.equal((await client.settleLabCombatOutcome(f.input)).status,'settled');
  const root=f.get();assert.equal(root.coopCombatVitalsLab.u_a.slot_0.hp,12);assert.equal(root.coopCombatVitalsLab.u_a.slot_0.revision,1);assert.equal(root.coopCombatVitalsLab.u_b.slot_0.ammo,8);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
