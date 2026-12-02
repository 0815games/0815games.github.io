import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamChestDelivery} from '../src/multiplayer/team-chest-delivery.mjs';

const worldId='b'.repeat(32),teamId='a'.repeat(32),claimId='1'.repeat(32);
const command={worldId,chestId:'box',claimOperationId:claimId};
const request=(uid='a',session=uid+'S')=>({identity:{uid,session}});
function initial(){return {
 sessions:{a:{id:'aS'},b:{id:'bS'}},saves:{a:{0:{playerName:'Ada'}},b:{0:{playerName:'Bob'}}},
 coopChestRequestLog:{a:{[claimId]:{status:'claimed',session:'aS',fingerprint:JSON.stringify([teamId,worldId,'box'])}}},
 coopWorldLab:{[worldId]:{chests:{box:{state:'claimed',claimedBy:'a',claimedSlot:0,claimedName:'Ada',teamId,operationId:claimId,
  contents:[{id:'stimpack',count:2},{id:'water',count:1}]}}}},
 coopInventoryLab:{a:{0:{name:'Ada',capacity:5,items:{stimpack:1}}},b:{0:{name:'Bob',capacity:5,items:{water:1}}}}
};}
function fixture(){let state=initial(),tail=Promise.resolve();
 const transact=fn=>{const op=tail.then(()=>{state=fn(structuredClone(state));return {committed:true};});tail=op.catch(()=>{});return op;};
 const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact});
 return {service,get:()=>state,mutate:fn=>{state=structuredClone(state);fn(state);}};}

test('Zustellung schreibt Inhalt und Abschluss atomar in den Laborbestand',async()=>{
 const f=fixture(),result=await f.service.deliver(request(),command);
 assert.deepEqual(result,{status:'delivered',worldId,chestId:'box',claimOperationId:claimId});
 assert.deepEqual(f.get().coopInventoryLab.a[0].items,{stimpack:3,water:1});
 assert.equal(f.get().coopWorldLab[worldId].chests.box.state,'delivered');
 assert.equal(f.get().saves.a[0].inventory,undefined);
});
test('Gleichzeitige Wiederholung liefert exakt einmal',async()=>{
 const f=fixture();const results=await Promise.all(Array.from({length:10},()=>f.service.deliver(request(),command)));
 assert.ok(results.every(x=>x.status==='delivered'));assert.deepEqual(f.get().coopInventoryLab.a[0].items,{stimpack:3,water:1});
});
test('Verlorene Antwort und neue Session bestätigen dasselbe Ergebnis ohne erneuten Loot',async()=>{
 let state=initial(),lose=true;
 const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact:async fn=>{
  state=fn(structuredClone(state));if(lose){lose=false;throw Error('Antwort verloren');}return {committed:true};}});
 await assert.rejects(service.deliver(request(),command),/Antwort verloren/);
 state.sessions.a.id='new';assert.equal((await service.deliver(request('a','new'),command)).status,'delivered');
 assert.deepEqual(state.coopInventoryLab.a[0].items,{stimpack:3,water:1});
});
test('Volles Inventar lässt den gesamten Inhalt im Anspruch bis Platz geschaffen wurde',async()=>{
 const f=fixture();f.mutate(r=>{r.coopInventoryLab.a[0].capacity=3;});const before=structuredClone(f.get());
 await assert.rejects(f.service.deliver(request(),command),/Inventar voll/);assert.deepEqual(f.get(),before);
 f.mutate(r=>{r.coopInventoryLab.a[0].capacity=4;});await f.service.deliver(request(),command);
 assert.deepEqual(f.get().coopInventoryLab.a[0].items,{stimpack:3,water:1});
});
test('Zustellung nach Truppende für denselben Anspruch möglich, fremder Account nicht',async()=>{
 const f=fixture();await assert.rejects(f.service.deliver(request('b'),command),/anspruch/i);
 await f.service.deliver(request(),command);assert.equal(f.get().coopWorldLab[worldId].chests.box.claimedBy,'a');
});
test('Kein Versand bei falschem Charakter, fehlendem Claim, manipuliertem Inhalt oder Register',async()=>{
 const changes=[
  r=>{r.saves.a[0].playerName='Other';},r=>{r.saves.a[0].isGameOver=true;},r=>{r.coopInventoryLab.a[0].name='Other';},
  r=>{r.coopWorldLab[worldId].chests.box.claimedSlot=1;},r=>{r.coopWorldLab[worldId].chests.box.operationId='2'.repeat(32);},
  r=>{r.coopWorldLab[worldId].chests.box.contents=[{id:'stimpack',count:-1}];},
  r=>{delete r.coopChestRequestLog.a[claimId];},r=>{r.coopInventoryLab.a[0].items.stimpack=-1;},
  r=>{r.coopWorldLab[worldId].chests.box.contents=[{id:'__proto__',count:1}];}
 ];
 for(const change of changes){const f=fixture();f.mutate(change);const before=structuredClone(f.get());
  await assert.rejects(f.service.deliver(request(),command));assert.deepEqual(f.get(),before);}
});
test('Konfliktretry prüft freien Platz erneut und übernimmt kein früheres Ergebnis',async()=>{
 const state=initial();let calls=0;
 const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact:async fn=>{
  fn(structuredClone(state));calls++;const updated=structuredClone(state);updated.coopInventoryLab.a[0].capacity=2;
  fn(updated);return {committed:true};}});
 await assert.rejects(service.deliver(request(),command),/voll/);assert.equal(calls,1);
 assert.equal(state.coopWorldLab[worldId].chests.box.state,'claimed');
});
test('Keine Erfolgsmeldung bei fehlendem Transaktionsaufruf oder fehlender Bestätigung',async()=>{
 for(const transact of [async()=>({committed:true}),async fn=>{fn(initial());return {committed:false};}]){
  const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact});
  await assert.rejects(service.deliver(request(),command),/nicht bestätigt/);
 }
});
test('Eingabe ist nach Beginn unveränderlich und Lootparameter werden verweigert',async()=>{
 let resolve;const wait=new Promise(r=>resolve=r),f=fixture();
 const service=createTeamChestDelivery({verifyIdentity:async r=>{await wait;return r.identity;},transact:async fn=>{fn(initial());return {committed:true};}});
 const input={...command},promise=service.deliver(request(),input);input.chestId='other';resolve();
 assert.equal((await promise).chestId,'box');
 await assert.rejects(f.service.deliver(request(),{...command,contents:[{id:'water',count:99}]}),/Zustellbefehl/);
});

test('RTDB-leeres Itemverzeichnis wird nur bei vorhandenem Inventar als leer behandelt',async()=>{
 const f=fixture();f.mutate(r=>{delete r.coopInventoryLab.a[0].items;});
 await f.service.deliver(request(),command);assert.deepEqual(f.get().coopInventoryLab.a[0].items,{stimpack:2,water:1});
 const g=fixture();g.mutate(r=>{delete r.coopInventoryLab.a[0];});await assert.rejects(g.service.deliver(request(),command),/inventar/i);
});

test('Stapelmodell füllt bestehende Spielstapel und schreibt Abschluss in derselben Transaktion',async()=>{
 let state=initial(),tail=Promise.resolve();
 state.coopInventoryLab.a[0]={name:'Ada',kind:'stacks-v1',maxSlots:2,stacks:[{id:'stimpack',count:19}]};
 state.coopWorldLab[worldId].chests.box.contents=[{id:'stimpack',count:3},{id:'water',count:1}];
 const transact=fn=>{const task=tail.then(()=>{state=fn(structuredClone(state));return {committed:true};});tail=task.catch(()=>{});return task;};
 const delivery=createTeamChestDelivery({verifyIdentity:async r=>r.identity,transact,itemDefs:{stimpack:{type:'consumable'},water:{type:'consumable'}}});
 // Es fehlen drei Slots bzw. freie Stapelplätze; kein Teil darf geschrieben werden.
 const before=structuredClone(state);await assert.rejects(delivery.deliver(request(),command),/voll/);assert.deepEqual(state,before);
 state.coopInventoryLab.a[0].maxSlots=3;
 await Promise.all([delivery.deliver(request(),command),delivery.deliver(request(),command)]);
 assert.deepEqual(state.coopInventoryLab.a[0].stacks,[{id:'stimpack',count:20},{id:'stimpack',count:2,isNew:true},{id:'water',count:1,isNew:true}]);
 assert.equal(state.coopWorldLab[worldId].chests.box.state,'delivered');
});

test('Stapel-Zustellung lehnt fehlende Kataloge, Caps und unbekannte Items ab',async()=>{
 for (const [itemDefs,contents] of [[undefined,[{id:'water',count:1}]],[{water:{type:'consumable'}},[{id:'caps',count:1}]],
  [{water:{type:'consumable'}},[{id:'unknown',count:1}]]]) {
  let state=initial();state.coopInventoryLab.a[0]={name:'Ada',kind:'stacks-v1',maxSlots:2};state.coopWorldLab[worldId].chests.box.contents=contents;
  const before=structuredClone(state),service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,itemDefs,
   transact:async fn=>{state=fn(structuredClone(state));return {committed:true};}});
  await assert.rejects(service.deliver(request(),command));assert.deepEqual(state,before);
 }
});

test('Stapelplan wird bei Transaktionsretry aus aktuellem Inventar neu berechnet',async()=>{
 const original=initial();original.coopInventoryLab.a[0]={name:'Ada',kind:'stacks-v1',maxSlots:1,stacks:[{id:'stimpack',count:18}]};
 original.coopWorldLab[worldId].chests.box.contents=[{id:'stimpack',count:2}];let called=0;
 const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,itemDefs:{stimpack:{type:'consumable'}},transact:async fn=>{
  fn(structuredClone(original));called++;const changed=structuredClone(original);changed.coopInventoryLab.a[0].stacks[0].count=19;
  fn(changed);return {committed:true};}});
 await assert.rejects(service.deliver(request(),command),/voll/);assert.equal(called,1);
 assert.equal(original.coopWorldLab[worldId].chests.box.state,'claimed');
});

test('Katalog kann nach Dienstinitialisierung nicht nachträglich umdefiniert werden',async()=>{
 let state=initial();state.coopInventoryLab.a[0]={name:'Ada',kind:'stacks-v1',maxSlots:1};
 state.coopWorldLab[worldId].chests.box.contents=[{id:'stimpack',count:2}];const itemDefs={stimpack:{type:'weapon'}};
 const service=createTeamChestDelivery({verifyIdentity:async r=>r.identity,itemDefs,transact:async fn=>{state=fn(state);return {committed:true};}});
 itemDefs.stimpack.type='consumable';await assert.rejects(service.deliver(request(),command),/voll/);
 assert.equal(state.coopWorldLab[worldId].chests.box.state,'claimed');
});
