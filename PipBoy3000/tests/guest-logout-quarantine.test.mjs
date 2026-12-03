import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const source=n=>readFileSync(new URL('../src/'+n,import.meta.url),'utf8');
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function setup(){
 const dom=new JSDOM('<!doctype html><body><div id="char"></div><div id="game"></div></body>',{url:'https://example.test',runScripts:'outside-only'}),w=dom.window;
 w.console={log(){},error(){}};w.eval(source('coop-input-guard.js'));w.eval(source('network.js'));w.eval(source('game/game_core.js'));w.eval(source('ui/ui_core.js'));
 const ui=w.UI,g=w.Game;g.state={saveSlot:0,playerName:'Ada',worldSeed:202,view:'map',player:{x:1,y:1},xp:42};g.isDirty=true;
 ui.log=()=>{};ui.els={charSelectScreen:w.document.getElementById('char'),gameScreen:w.document.getElementById('game')};
 return {dom,w,ui,g,guard:w.CoopSaveGuard};
}
test('Manueller und erzwungener Logout erhalten geschützten Gastzustand und sperren Eingaben',async()=>{
 for(const skip of [false,true]){
  const x=setup(),state=x.g.state;let disconnect=0,save=0;x.w.Network.disconnect=async()=>disconnect++;x.g.saveGame=()=>save++;
  x.guard.lock();assert.equal(await x.ui.logout('Sitzung verloren',skip),false);
  assert.equal(x.g.state,state);assert.equal(x.g.state.xp,42);assert.equal(x.g.isDirty,true);assert.equal(disconnect,0);assert.equal(save,0);
  assert.equal(x.w.CoopInputGuard.isLocked(),true);assert.equal(x.guard.isLocked(),true);x.dom.window.close();
 }
});
test('Während verzögerter Truppfreigabe aktivierte Gast-Sperre verhindert Logout',async()=>{
 const x=setup(),delay=deferred(),state=x.g.state;x.w.Social={_teamReservation:{},truppBeimLogoutFreigeben:()=>delay.promise};
 let disconnect=0;x.w.Network.disconnect=async()=>disconnect++;const wait=x.ui.logout('Logout');x.guard.lock();delay.resolve();
 assert.equal(await wait,false);assert.equal(x.g.state,state);assert.equal(disconnect,0);assert.equal(x.w.CoopInputGuard.isLocked(),true);x.dom.window.close();
});
test('Geschützter Spielstart und direkte Game.init-Aufrufe ersetzen Gastzustand nicht',async()=>{
 const x=setup(),state=x.g.state;x.guard.lock();let loading=0;x.ui.showLoadingSequence=async()=>loading++;
 assert.equal(await x.ui.startGame(null,1,'BOB'),false);x.g.init(null,null,1,'BOB');
 assert.equal(x.g.state,state);assert.equal(loading,0);x.dom.window.close();
});
test('Während Ladeanimation gesetzte und bereits gelöste Sperre bricht verspäteten Start ab',async()=>{
 const x=setup(),state=x.g.state,delay=deferred();x.ui.showLoadingSequence=()=>delay.promise;
 const wait=x.ui.startGame(null,1,'BOB'),token=x.guard.lock();x.guard.unlock(token);delay.resolve();
 assert.equal(await wait,false);assert.equal(x.g.state,state);x.dom.window.close();
});

test('Kurzzeitiger Gastübergang während Truppfreigabe bricht alten Logout ebenfalls ab',async()=>{
 const x=setup(),delay=deferred(),state=x.g.state;x.w.Social={_teamReservation:{},truppBeimLogoutFreigeben:()=>delay.promise};
 let disconnect=0;x.w.Network.disconnect=async()=>disconnect++;const wait=x.ui.logout('Logout');const token=x.guard.lock();x.guard.unlock(token);delay.resolve();
 assert.equal(await wait,false);assert.equal(x.g.state,state);assert.equal(disconnect,0);x.dom.window.close();
});
