import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamWalkRuntime} from '../src/multiplayer/team-walk-runtime.mjs';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';
import {createTeamWalkOnly} from '../src/multiplayer/team-walk-only.mjs';
const id='a'.repeat(32),deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
function fixture(){
 let team={id,status:'active',host:'host',until:200},refresh=async()=>{},interval,timer,locked=false,positionVisible=false;
 const events=[],game={MAP_W:3,MAP_H:3,state:{worldSeed:1,view:'map',sector:{x:1,y:1},player:{x:1,y:1},currentMap:[['.','.','.'],['.','.','.'],['.','.','.']]}};
 const transition={phase:'new',session:{failPending(){events.push('failPending');}},async enter(w,check){await check();this.phase='active';events.push('enter');},
  async leave(){events.push('leave');this.phase='closed';},checkpointFailed(){locked=true;events.push('quarantine');this.phase='failed';},
  async recover(){events.push('recover');this.phase='closed';}};
 const positions={start(){events.push('positions-start');},stop(){events.push('positions-stop');},refresh(){return refresh();},isActive:()=>true,getVisible:()=>null};
 const runtime=createTeamWorldRuntime({role:'guest',teamId:id,host:'host',until:200,readTeam:async()=>team,serverNow:async()=>100,
  loadSector:async()=>({teamId:id,world:{}}),transition,makePositions:()=>positions,showPositions:()=>{positionVisible=true;},clearPositions:()=>{positionVisible=false;},
  setIntervalFn:fn=>{interval=fn;return 1;},clearIntervalFn:()=>{},setTimeoutFn:fn=>{timer=fn;return 2;},clearTimeoutFn:()=>{timer=null;}});
 let walker;
 const run=createTeamWalkRuntime({runtime,makeWalker:()=>{events.push('walker-created');walker=createTeamWalkOnly({game,isCurrent:()=>true,isInputLocked:()=>locked,onMove:()=>events.push('move')});return walker;}});
 return {run,runtime,game,events,transition,getWalker:()=>walker,setTeam:v=>team=v,setRefresh:f=>refresh=f,
  timer:()=>timer,interval:()=>interval,visible:()=>positionVisible};
}

test('Start wartet auf Eintritt und ersten Poll, dann ist Laufen erlaubt',async()=>{
 const x=fixture(),block=deferred();x.setRefresh(()=>block.promise);const start=x.run.start();
 await new Promise(r=>setImmediate(r));assert.equal(x.getWalker(),undefined);assert.throws(()=>x.run.move(1,0),/nicht aktiv/);
 block.resolve();await start;assert.ok(x.events.indexOf('enter')<x.events.indexOf('walker-created'));
 assert.equal(x.run.move(1,0),true);assert.equal(x.game.state.player.x,2);await x.run.stop();
 assert.equal(x.run.getPhase(),'closed');assert.ok(x.events.indexOf('positions-stop')<x.events.indexOf('leave'));
});
test('Truppende beim Poll sperrt Bewegung, verbirgt Position und quarantänisiert Gast',async()=>{
 const x=fixture();await x.run.start();x.setTeam({id,status:'ended',host:'host',until:200});
 await assert.rejects(x.run.pulse(),/nicht mehr aktiv/);assert.equal(x.run.getPhase(),'failed');
 assert.equal(x.getWalker().getPhase(),'closed');assert.equal(x.visible(),false);assert.ok(x.events.includes('quarantine'));
 assert.throws(()=>x.run.move(1,0),/nicht aktiv/);await x.run.recover();assert.equal(x.run.getPhase(),'closed');
});
test('Automatischer Pollfehler verhindert den nächsten Laufbefehl auch ohne direkten pulse-Aufruf',async()=>{
 const x=fixture();await x.run.start();x.setTeam({id,status:'ended',host:'host',until:200});x.interval()();
 await new Promise(r=>setImmediate(r));assert.equal(x.runtime.getPhase(),'failed');assert.equal(x.run.getPhase(),'failed');
 assert.throws(()=>x.run.move(1,0),/nicht aktiv/);assert.equal(x.getWalker().getPhase(),'closed');await x.run.recover();
});
test('Timeout blockiert sofort weiteres Laufen, Recovery wartet weiterhin auf alten Zugriff',async()=>{
 const x=fixture();await x.run.start();const block=deferred();x.setRefresh(()=>block.promise);
 const pulse=x.run.pulse(),rejected=assert.rejects(pulse,/antwortet nicht/);await new Promise(r=>setImmediate(r));x.timer()();await rejected;
 assert.throws(()=>x.run.move(1,0),/nicht aktiv/);let done=false;const recover=x.run.recover().then(()=>{done=true;});
 await new Promise(r=>setImmediate(r));assert.equal(done,false);block.resolve();await recover;assert.equal(x.run.getPhase(),'closed');
});
test('Stop sperrt Laufen, bevor er auf laufenden Poll und Gast-Rückkehr wartet',async()=>{
 const x=fixture();await x.run.start();const block=deferred();x.setRefresh(()=>block.promise);
 const pulse=x.run.pulse();await new Promise(r=>setImmediate(r));const stopping=x.run.stop();
 assert.throws(()=>x.run.move(1,0),/nicht aktiv/);assert.equal(x.getWalker().getPhase(),'closed');assert.ok(!x.events.includes('leave'));
 block.resolve();await pulse;await stopping;assert.ok(x.events.includes('leave'));
});
test('Ein gescheiterter Laufcontroller kann weder weiterlaufen noch Freigabe vortäuschen',async()=>{
 const x=fixture();await x.run.start();assert.throws(()=>x.run.move(1,1),/Laufrichtung/);
 assert.equal(x.run.getPhase(),'failed');assert.equal(x.getWalker().getPhase(),'closed');
 assert.throws(()=>x.run.move(1,0),/nicht aktiv/);await x.run.stop();assert.equal(x.run.getPhase(),'closed');
});
