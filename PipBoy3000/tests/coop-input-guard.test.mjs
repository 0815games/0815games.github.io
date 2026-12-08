import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
function setup() {
 const dom=new JSDOM('<!doctype html><body><button id="control">Karte</button><div id="touch"></div></body>',{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window; w.Game={state:{view:'map',player:{x:1,y:1},currentMap:[['.','.','.'],['.','.','.'],['.','.','.']]},MAP_W:3,MAP_H:3};
 w.UI={touchState:{active:false,timer:null,moveDir:{x:0,y:0}},stopJoystick(){this.touchState.active=false;this.touchState.timer=null;this.touchState.moveDir={x:0,y:0};}};
 w.eval(read('coop-input-guard.js')); w.eval(read('game/game_map.js'));
 return {dom,w,g:w.Game,guard:w.CoopInputGuard,button:w.document.getElementById('control')};
}
test('Eingaben werden nur während Übergang blockiert, Fokus und Bildschirmhinweis zurückgesetzt',()=>{
 const {dom,w,g,guard,button}=setup(); let clicks=0,keys=0,touch=0;
 button.addEventListener('click',()=>clicks++); w.addEventListener('keydown',()=>keys++); button.addEventListener('touchstart',()=>touch++);
 button.focus(); button.click(); assert.equal(clicks,1);
 const token=guard.lock(), status=w.document.querySelector('.coop-transition-lock');
 assert.equal(status.getAttribute('role'),'status'); assert.equal(w.document.activeElement,status);
 button.click(); const key=new w.KeyboardEvent('keydown',{key:'w',bubbles:true,cancelable:true}); button.dispatchEvent(key);
 const touchEvent=new w.Event('touchstart',{bubbles:true,cancelable:true}); button.dispatchEvent(touchEvent);
 assert.equal(clicks,1); assert.equal(keys,0); assert.equal(touch,0); assert.equal(key.defaultPrevented,true); assert.equal(touchEvent.defaultPrevented,true);
 g.move(1,0); assert.equal(g.state.player.x,1);
 assert.throws(()=>guard.unlock({}),/Freigabe/); assert.throws(()=>guard.lock(),/bereits aktiv/);
 guard.unlock(token); assert.equal(w.document.querySelector('.coop-transition-lock'),null); assert.equal(w.document.activeElement,button);
 button.click(); assert.equal(clicks,2); dom.window.close();
});
test('Aktiver Touch-Joystick wird gestoppt und läuft nach der Sperre nicht weiter',()=>{
 const {dom,w,guard}=setup(); let stopped=0;
 w.UI.touchState={active:true,timer:123,moveDir:{x:1,y:0}};
 w.UI.stopJoystick=function(){stopped++;this.touchState.active=false;this.touchState.timer=null;this.touchState.moveDir={x:0,y:0};};
 const token=guard.lock(); assert.equal(stopped,1); guard.unlock(token);
 assert.equal(w.UI.touchState.active,false); assert.equal(w.UI.touchState.timer,null); assert.equal(w.UI.touchState.moveDir.x,0);
 w.UI.touchState.timer=456; const next=guard.lock(); assert.equal(stopped,2); assert.equal(w.UI.touchState.timer,null);
 guard.unlock(next); dom.window.close();
});
test('Kampf, Dialog, Dungeon und defekte Touch-Sperre verhindern den Beginn',()=>{
 const {dom,w,g,guard}=setup();
 for(const change of [{view:'combat'},{inDialog:true},{enemy:{hp:1}},{isGameOver:true},{dungeonLevel:1},{player:null}]) {
  const before=g.state; g.state={...before,...change}; assert.throws(()=>guard.lock(),/freien Karte/); g.state=before;
 }
 w.UI.touchState={active:true,timer:123}; w.UI.stopJoystick=()=>{};
 assert.throws(()=>guard.lock(),/Touchsteuerung/); assert.equal(guard.isLocked(),false);
 assert.equal(w.document.querySelector('.coop-transition-lock'),null); dom.window.close();
});
test('Systemdialoge und Bug-Report-Overlay bleiben bei gesperrtem CoopInputGuard bedienbar',()=>{
 const {dom,w,guard,button}=setup();
 const modal=w.document.createElement('div'); modal.className='pip-system-dialog-layer';
 const okBtn=w.document.createElement('button'); modal.appendChild(okBtn); w.document.body.appendChild(modal);
 const bugOverlay=w.document.createElement('div'); bugOverlay.id='bug-report-overlay';
 const bugBtn=w.document.createElement('button'); bugOverlay.appendChild(bugBtn); w.document.body.appendChild(bugOverlay);
 let gameClicks=0,modalClicks=0,bugClicks=0,modalKeys=0;
 button.addEventListener('click',()=>gameClicks++);
 okBtn.addEventListener('click',()=>modalClicks++);
 bugBtn.addEventListener('click',()=>bugClicks++);
 w.addEventListener('keydown',()=>modalKeys++);
 const token=guard.lock();
 button.click();
 okBtn.click();
 bugBtn.click();
 okBtn.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 assert.equal(gameClicks,0);
 assert.equal(modalClicks,1);
 assert.equal(bugClicks,1);
 assert.equal(modalKeys,1);
 guard.unlock(token);
 dom.window.close();
});
