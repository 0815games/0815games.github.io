// Zusammengesetzter Labortest: zwei jsdom-Spielkerne, simulierter Trupp- und
// Datenbankadapter. Kein Firebase-/Gerätetest und kein echter Gastweltwechsel.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createTeamPositionClient,createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';
import {createTeamWalkRuntime} from '../src/multiplayer/team-walk-runtime.mjs';
import {createTeamWalkInput} from '../src/multiplayer/team-walk-input.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url)),id='a'.repeat(32),until=1700000060000,now=1700000000000;
const clone=x=>JSON.parse(JSON.stringify(x));

test('Zwei Test-Spielkerne laufen per Tastatur/Touch und rendern gegenseitige Positionen',async()=>{
 const data={},db={ref:path=>({set:async v=>{data[path]=clone(v);},once:async()=>({val:()=>data[path.replace('/payload','')]?.payload??null})})};
 let team={id,status:'active',host:'a',until};
 function make(uid,role){
  const {window:w,dom}=loadBundle(bundle),game=w.Game,peer=uid==='a'?'b':'a';
  game.state={worldSeed:1,view:'map',sector:{x:1,y:1},player:{x:4,y:4},currentMap:Array.from({length:50},()=>Array(50).fill('.'))};
  const network={active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid}},db};
  const positions=createTeamPositionTracker(createTeamPositionClient(network,()=>game.state,peer,async()=>now,until),()=>game.state,()=>now);
  const transition={phase:'new',session:{failPending(){}},async enter(_,check){await check();this.phase='active';},
   async leave(){this.phase='closed';},checkpointFailed(){this.phase='failed';},async recover(){this.phase='closed';}};
  const runtime=createTeamWorldRuntime({role,teamId:id,host:'a',until,readTeam:async()=>team,serverNow:async()=>now,
   publishSector:async()=>{},loadSector:async()=>({teamId:id,world:{}}),transition,makePositions:()=>positions,
   showPositions:p=>{w.CoopTeamPresence=p;},clearPositions:()=>{w.CoopTeamPresence=null;},setIntervalFn:()=>1,clearIntervalFn:()=>{}});
  const run=createTeamWalkRuntime({runtime,makeWalker:()=>createTeamWalkOnly({game,isCurrent:()=>true,isInputLocked:()=>false,onMove:()=>{}})});
  let ticks=1000;
  return {w,dom,game,positions,runtime,run,transition,createInput(){return createTeamWalkInput({window:w,run,stopExistingInput:()=>true,clock:()=>ticks,canRelease:()=>run.getPhase()==='closed'});},tick(){ticks+=150;}};
 }
 const a=make('a','host'),b=make('b','guest');
 try {
  await a.run.start();await b.run.start();const ia=a.createInput(),ib=b.createInput();ia.start();ib.start();
  a.w.dispatchEvent(new a.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
  const button=[...b.w.document.querySelectorAll('.coop-walk-lab-controls button')].find(x=>x.textContent==='Runter');
  const pointer=new b.w.Event('pointerdown',{bubbles:true,cancelable:true});Object.defineProperty(pointer,'pointerType',{value:'touch'});button.dispatchEvent(pointer);
  await Promise.all([a.run.pulse(),b.run.pulse()]);
  // Host may read before guest write, so one additional poll establishes both views.
  await Promise.all([a.run.pulse(),b.run.pulse()]);
  for(const [player,expected] of [[a,{x:4,y:5}],[b,{x:5,y:4}]]){
   const arcs=[],ctx={save(){},restore(){},beginPath(){},fill(){},arc(...v){arcs.push(v);}};
   player.game.drawOtherPlayers(ctx);assert.equal(arcs.length,1);
   assert.equal(arcs[0][0],expected.x*player.game.TILE+player.game.TILE/2);assert.equal(arcs[0][1],expected.y*player.game.TILE+player.game.TILE/2);
  }
  team={...team,status:'ended'};await assert.rejects(b.run.pulse(),/nicht mehr aktiv/);
  b.tick();b.w.dispatchEvent(new b.w.KeyboardEvent('keydown',{key:'w',bubbles:true,cancelable:true}));assert.equal(b.game.state.player.y,5);
  assert.throws(()=>ib.release(),/nicht bestätigt/);await b.run.recover();ib.release();
  await a.run.stop();ia.release();
 } finally {a.dom.window.close();b.dom.window.close();}
});
