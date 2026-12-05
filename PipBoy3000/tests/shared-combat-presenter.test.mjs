import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSharedCombatPresenter} from '../src/multiplayer/shared-combat-presenter.mjs';
const teamId='a'.repeat(32), battleId='b'.repeat(32);
const state=revision=>({teamId,id:battleId,revision});
function fixture(){let pending=null,revision=0,fail=false,current=true,callbacks,updates=[];
 const client={pending:async()=>pending,begin:async(kind,input)=>{pending={kind,input};if(fail)throw Error('offline');pending=null;revision++;},
  retry:async()=>{if(fail)throw Error('offline');pending=null;revision++;},read:async()=>{if(pending)throw Error('ungeklärt');return state(revision);}};
 const ui={openCoopCombatView:options=>{callbacks=options;return {update:s=>updates.push(s),setConnection:()=>{},setRefreshing:()=>{},close:()=>{}};}};
 const presenter=createSharedCombatPresenter({client,ui,teamId,uid:'alice',isCurrent:()=>current,canClose:()=>false});
 return {presenter,client,get callbacks(){return callbacks;},updates,setFail:x=>fail=x,setCurrent:x=>current=x};}
test('Presenter verbindet Befehle, erneutes Lesen und Aktualisierung',async()=>{
 const f=fixture();await f.presenter.open();assert.equal(f.callbacks.state.revision,0);
 const result=await f.callbacks.onAction({teamId,battleId,revision:0,action:'attack',part:1});assert.equal(result.revision,1);
 await f.presenter.refresh();assert.equal(f.updates[0].revision,1);
});
test('Presenter stellt ungeklärten Vorgang wieder her und sendet nicht doppelt',async()=>{
 const f=fixture();await f.presenter.open();f.setFail(true);await assert.rejects(f.callbacks.onAction({teamId,battleId,revision:0,action:'heal'}));
 assert.ok(await f.client.pending());f.setFail(false);assert.equal((await f.callbacks.onRetry()).revision,1);assert.equal(await f.client.pending(),null);
 assert.equal((await f.callbacks.onRetry()).revision,1);
});
test('Vorgemerkter Vorgang muss vor dem Öffnen nach Reload geklärt werden',async()=>{
 const f=fixture();f.setFail(true);await assert.rejects(f.client.begin('act',{teamId,battleId,revision:0,action:'heal'}));
 await assert.rejects(f.presenter.open());f.setFail(false);assert.equal((await f.presenter.recover()).revision,1);await f.presenter.open();assert.equal(f.callbacks.state.revision,1);
});
test('Sitzungswechsel sperrt Presenter',async()=>{const f=fixture();await f.presenter.open();f.setCurrent(false);await assert.rejects(f.presenter.refresh(),/geändert/);assert.throws(()=>f.presenter.close(),/geändert/);});
test('Polling sperrt bei Verbindungsfehler, erneuert den Zustand und lässt nach Stopp keine späte Antwort wirken',async()=>{
 let timer,reads=0,offline=false,resolveRead,connections=[],updates=[];
 const client={pending:async()=>null,begin:async()=>{},retry:async()=>{},read:async()=>{reads++;if(offline)throw Error('offline');if(resolveRead)return new Promise(r=>{resolveRead=r;});return state(reads-1);}};
 const ui={openCoopCombatView:()=>({update:s=>updates.push(s),setConnection:v=>connections.push(v),setRefreshing(){},close:()=>{}})};
 const p=createSharedCombatPresenter({client,ui,teamId,uid:'alice',isCurrent:()=>true,canClose:()=>true,schedule:fn=>(timer=fn,1),cancel:()=>{timer=null;}});
 const tick=async()=>{const fn=timer;timer=null;fn();await new Promise(r=>setImmediate(r));};
 await p.open();p.startPolling();offline=true;await tick();assert.deepEqual(connections,[false]);
 offline=false;await tick();assert.deepEqual(connections,[false,true]);assert.equal(updates.length,1);
 resolveRead=true;await tick();p.stopPolling();resolveRead(state(100));await new Promise(r=>setImmediate(r));assert.equal(updates.length,1);assert.equal(timer,null);
});
test('Sichtbar geschlossene Ansicht kann vom Presenter erneut geöffnet werden',async()=>{
 let callbacks,closed=0;const client={pending:async()=>null,begin:async()=>{},retry:async()=>{},read:async()=>state(0)};
 const ui={openCoopCombatView:o=>(callbacks=o,{update(){},setConnection(){},setRefreshing(){},close(){closed++;o.onClosed();}})};
 const p=createSharedCombatPresenter({client,ui,teamId,uid:'alice',isCurrent:()=>true,canClose:()=>true});
 const first=await p.open();first.close();await p.open();p.close();assert.equal(closed,2);assert.ok(callbacks);
});
test('Abbruchbeleg bleibt bei Lesefehler im Presenter erhalten und wird nicht doppelt angefordert',async()=>{
 let pending=true,offline=true,resolves=0,options;
 const client={pending:async()=>pending,begin:async()=>{},retry:async()=>{},resolve:async()=>{resolves++;pending=false;return {status:'cancelled'};},read:async()=>{if(offline)throw Error('offline');return state(0);}};
 const ui={openCoopCombatView:o=>(options=o,{update(){},setConnection(){},setRefreshing(){},close(){}})};
 const p=createSharedCombatPresenter({client,ui,teamId,uid:'alice',isCurrent:()=>true,canClose:()=>true});offline=false;await p.open();offline=true;
 await assert.rejects(options.onResolve());offline=false;const result=await options.onResolve();assert.equal(result.outcome,'cancelled');assert.equal(resolves,1);
});
