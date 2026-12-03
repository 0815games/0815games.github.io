import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSharedCombatPresenter} from '../src/multiplayer/shared-combat-presenter.mjs';
const teamId='a'.repeat(32), battleId='b'.repeat(32);
const state=revision=>({teamId,id:battleId,revision});
function fixture(){let pending=null,revision=0,fail=false,current=true,callbacks,updates=[];
 const client={pending:async()=>pending,begin:async(kind,input)=>{pending={kind,input};if(fail)throw Error('offline');pending=null;revision++;},
  retry:async()=>{if(fail)throw Error('offline');pending=null;revision++;},read:async()=>{if(pending)throw Error('ungeklärt');return state(revision);}};
 const ui={openCoopCombatView:options=>{callbacks=options;return {update:s=>updates.push(s),close:()=>{}};}};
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
