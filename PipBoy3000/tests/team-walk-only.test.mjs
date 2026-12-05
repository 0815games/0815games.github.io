import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';
import {createTeamPositionClient,createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
const bundle=fileURLToPath(new URL('../app.js',import.meta.url));
const clone=x=>JSON.parse(JSON.stringify(x));
function fixture(){
 const {window,dom}=loadBundle(bundle),game=window.Game;
 game.state={view:'map',worldSeed:1,sector:{x:2,y:3},player:{x:4,y:4,rot:0},currentMap:Array.from({length:50},()=>Array(50).fill('.')),
  hiddenItems:{'5,4':'loot'},explored:{},inventory:[],xp:1,isGameOver:false,inDialog:false};
 let current=true,locked=false;const moves=[];
 const control=createTeamWalkOnly({game,isCurrent:()=>current,isInputLocked:()=>locked,onMove:p=>moves.push(p)});
 return {game,window,dom,control,moves,current:v=>current=v,locked:v=>locked=v};
}
test('Laufen im echten Spielzustand verändert nur Position und Ausrichtung',()=>{
 const f=fixture(),before=clone(f.game.state);f.control.start();assert.equal(f.control.move(1,0),true);
 assert.equal(f.game.state.player.x,5);assert.equal(f.game.state.player.rot,Math.PI/2);
 const after=clone(f.game.state);after.player=before.player;assert.deepEqual(after,before);
 assert.deepEqual(f.moves,[{x:5,y:4,sectorX:2,sectorY:3}]);f.control.stop();f.dom.window.close();
});
test('Keine Interaktionen, Kämpfe oder Sektorwechsel durch gefährliche und unbekannte Felder',()=>{
 const f=fixture();f.control.start();let calls=0;
 for(const method of ['changeSector','startCombat','interactWithChest','showWaterSource','enterCity','tryEnterDungeon'])f.game[method]=()=>{calls++;};
 for(const tile of ['X','b','p','v','?','V','C','S','H','A','R','K','M','#','t','~','F','!']){
  f.game.state.currentMap[4][5]=tile;assert.equal(f.control.move(1,0),false,tile);
 }
 f.game.state.player.x=49;assert.equal(f.control.move(1,0),false);assert.equal(calls,0);assert.equal(f.game.state.player.x,49);
 f.dom.window.close();
});
test('Nur ein einzelner orthogonaler Schritt, keine diagonalen Sprünge',()=>{
 for(const [dx,dy] of [[1,1],[2,0],[0,0],[0.1,0],['1',0],[NaN,0]]){
  const f=fixture();f.control.start();assert.throws(()=>f.control.move(dx,dy),/Laufrichtung/);
  assert.equal(f.control.getPhase(),'failed');assert.equal(f.game.state.player.x,4);f.dom.window.close();
 }
});
test('Sperre, andere Sitzung, Welt- oder Sektorwechsel stoppen weitere Schritte',()=>{
 const changes=[f=>f.current(false),f=>f.locked(true),f=>{f.game.state.sector.x++;},f=>{f.game.state.worldSeed++;},
  f=>{f.game.state.currentMap=clone(f.game.state.currentMap);},f=>{f.game.state.view='combat';},f=>{f.game.state.inDialog=true;},
  f=>{f.game.state.player=clone(f.game.state.player);},f=>{f.game.state=clone(f.game.state);}];
 for(const change of changes){const f=fixture();f.control.start();change(f);assert.throws(()=>f.control.move(1,0),/nicht mehr sicher/);
  assert.equal(f.control.getPhase(),'failed');assert.equal(f.moves.length,0);f.dom.window.close();}
});
test('Spielkern-Laufpositionen werden von zwei Labor-Trackern gegenseitig gelesen',async()=>{
 const a=fixture(),b=fixture(),now=1700000000000,until=now+60000,dbData={};
 const db={ref:path=>({set:async v=>{dbData[path]=clone(v);},once:async()=>({val:()=>dbData[path.replace('/payload','')]?.payload??null})})};
 const net=uid=>({active:true,myId:uid,sessionId:uid+'S',auth:{currentUser:{uid}},db});
 const ac=createTeamPositionClient(net('a'),()=>a.game.state,'b',async()=>now,until);
 const bc=createTeamPositionClient(net('b'),()=>b.game.state,'a',async()=>now,until);
 const at=createTeamPositionTracker(ac,()=>a.game.state,()=>now),bt=createTeamPositionTracker(bc,()=>b.game.state,()=>now);
 a.control.start();b.control.start();at.start();bt.start();a.control.move(1,0);b.control.move(0,1);
 await Promise.all([ac.publish(),bc.publish()]);await Promise.all([at.refresh(),bt.refresh()]);
 assert.deepEqual(at.getVisible(),{x:4,y:5});assert.deepEqual(bt.getVisible(),{x:5,y:4});
 for (const [f,tracker,peer] of [[a,at,{x:4,y:5}],[b,bt,{x:5,y:4}]]) {
  f.window.CoopTeamPresence=tracker;const arcs=[],ctx={save(){},restore(){},beginPath(){},fill(){},arc(...v){arcs.push(v);}};
  f.game.drawOtherPlayers(ctx);assert.equal(arcs.length,1);
  assert.equal(arcs[0][0],peer.x*f.game.TILE+f.game.TILE/2);assert.equal(arcs[0][1],peer.y*f.game.TILE+f.game.TILE/2);
 }
 a.control.stop();b.control.stop();at.stop();bt.stop();a.dom.window.close();b.dom.window.close();
});
test('Ohne bestätigte Identität oder bei aktiver Sperre kein Start',()=>{
 for(const mode of ['current','lock']){const f=fixture();if(mode==='current')f.current(false);else f.locked(true);
  assert.throws(()=>f.control.start(),/nicht mehr sicher/);assert.equal(f.control.getPhase(),'failed');f.dom.window.close();}
});

test('Generierte Bodenarten sind ohne Einzelspieleraktionen begehbar',()=>{
 const f=fixture();f.control.start();let actions=0;f.game.startCombat=()=>actions++;f.game.addToInventory=()=>actions++;
 for(const tile of [',','_',';', '"']){f.game.state.player.x=4;f.game.state.currentMap[4][5]=tile;assert.equal(f.control.move(1,0),true,tile);}
 assert.equal(actions,0);assert.deepEqual(clone(f.game.state.inventory),[]);f.control.stop();f.dom.window.close();
});
