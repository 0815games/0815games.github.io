import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createTeamWalkInput,createWalkJoystickStopper} from '../src/multiplayer/team-walk-input.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';

function fixture(){
 const dom=new JSDOM('<!doctype html><body><button id="chest">Kiste</button></body>',{url:'https://example.test/'}),window=dom.window;
 const game={MAP_W:5,MAP_H:5,state:{worldSeed:1,view:'map',sector:{x:1,y:1},player:{x:2,y:2},currentMap:Array.from({length:5},()=>Array(5).fill('.'))}};
 let phase='active',time=1000,allow=false,unsafe=0,normal=0;
 const walker=createTeamWalkOnly({game,isCurrent:()=>true,isInputLocked:()=>false,onMove:()=>{}});walker.start();
 const run={getPhase:()=>phase,move:(...d)=>walker.move(...d)};
 const input=createTeamWalkInput({window,run,stopExistingInput:()=>true,clock:()=>time,canRelease:()=>allow});input.start();
 window.addEventListener('keydown',()=>normal++);window.document.getElementById('chest').addEventListener('click',()=>unsafe++);
 const keyboard=(key,opts={})=>window.dispatchEvent(new window.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,...opts}));
 const pointer=(target,type='touch')=>{const e=new window.Event('pointerdown',{bubbles:true,cancelable:true});Object.defineProperty(e,'pointerType',{value:type});target.dispatchEvent(e);return e;};
 return {window,dom,game,input,walker,keyboard,pointer,setPhase:p=>phase=p,tick:n=>time+=n,setTime:n=>time=n,
  release:()=>allow=true,unsafe:()=>unsafe,normal:()=>normal};
}
test('Tastatur bewegt nur über abgesicherten Laufcontroller und stoppt andere Handler',()=>{
 const x=fixture();x.keyboard('ArrowUp');assert.equal(x.game.state.player.y,1);assert.equal(x.normal(),0);
 x.tick(150);x.keyboard('d');assert.equal(x.game.state.player.x,3);assert.equal(x.normal(),0);
 x.tick(150);x.keyboard('i');assert.equal(x.game.state.player.x,3);assert.equal(x.normal(),0);
 x.dom.window.close();
});
test('Touch- und Mausbuttons laufen schrittweise; andere Klicks bleiben blockiert',()=>{
 const x=fixture(),buttons=[...x.window.document.querySelectorAll('.coop-walk-lab-controls button')];
 const e=x.pointer(buttons[3]);assert.equal(e.defaultPrevented,true);assert.equal(x.game.state.player.x,3);
 x.tick(150);x.pointer(buttons[2],'mouse');assert.equal(x.game.state.player.y,3);
 x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),0);
 x.tick(150);x.pointer(x.window.document.getElementById('chest'));assert.equal(x.game.state.player.x,3);x.dom.window.close();
});
test('Tastenwiederholung und zu schnelle Eingaben führen nicht zu zusätzlichen Schritten',()=>{
 const x=fixture();x.keyboard('w');x.tick(50);x.keyboard('d');x.keyboard('d',{repeat:true});
 assert.deepEqual(x.game.state.player,{x:2,y:1,rot:0});x.tick(100);x.keyboard('d');assert.equal(x.game.state.player.x,3);x.dom.window.close();
});
test('Truppausfall unterbindet Bewegung und hält die Eingabesicherung',()=>{
 const x=fixture();x.setPhase('failed');x.keyboard('w');assert.equal(x.game.state.player.y,2);
 x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),0);
 assert.throws(()=>x.input.release(),/nicht bestätigt/);assert.equal(x.input.getPhase(),'active');x.dom.window.close();
});
test('Rückkehrnachweis ist für explizite Freigabe erforderlich',()=>{
 const x=fixture();assert.throws(()=>x.input.release(),/nicht bestätigt/);x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),0);
 x.release();x.input.release();assert.equal(x.input.getPhase(),'closed');assert.equal(x.window.document.querySelector('.coop-walk-lab-controls'),null);
 x.keyboard('i');x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),1);assert.equal(x.normal(),1);x.dom.window.close();
});
test('Zeitumkehr versetzt Eingabe in Fehlerzustand und hält alle Eingaben gesperrt',()=>{
 const x=fixture();x.keyboard('w');x.setTime(500);x.keyboard('d');assert.equal(x.input.getPhase(),'failed');
 assert.match(x.input.getError().message,/Laufuhr/);x.tick(1000);x.keyboard('d');assert.equal(x.game.state.player.x,2);
 x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),0);x.dom.window.close();
});
test('Fehler der Bewegung hält die Sperre bis zur geprüften Freigabe',()=>{
 const x=fixture();x.walker.stop();x.keyboard('w');assert.equal(x.input.getPhase(),'failed');
 x.window.document.getElementById('chest').click();assert.equal(x.unsafe(),0);assert.throws(()=>x.input.release(),/nicht bestätigt/);
 x.release();x.input.release();x.dom.window.close();
});

test('Vorhandene Joystickschleife wird vor Freigabe angehalten und nachgeprüft',()=>{
 const touchState={active:true,timer:9},ui={touchState,stopJoystick(){touchState.active=false;touchState.timer=null;}};
 const stop=createWalkJoystickStopper(ui);assert.equal(stop(),true);assert.equal(touchState.active,false);assert.equal(touchState.timer,null);
 ui.touchState={active:true,timer:9};ui.stopJoystick=()=>{};assert.equal(stop(),false);
 assert.throws(()=>createWalkJoystickStopper({}),/nicht bereit/);
});

test('Fehlender Joystick-Stopp verhindert Start und lässt Event-Sperre bestehen',()=>{
 const dom=new JSDOM('<body><button>Kiste</button></body>'),w=dom.window;let unsafe=0;
 const run={getPhase:()=> 'active',move:()=>{throw Error('Darf nicht laufen');}};
 const input=createTeamWalkInput({window:w,run,stopExistingInput:()=>false,canRelease:()=>false});
 assert.throws(()=>input.start(),/nicht gestoppt/);assert.equal(input.getPhase(),'failed');
 w.document.querySelector('button').addEventListener('click',()=>unsafe++);w.document.querySelector('button').click();assert.equal(unsafe,0);
 assert.throws(()=>input.release(),/nicht bestätigt/);dom.window.close();
});
