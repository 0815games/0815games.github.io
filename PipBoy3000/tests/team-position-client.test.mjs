import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamPositionClient,createTeamPositionTracker} from '../src/multiplayer/team-position-client.mjs';
import {loadBundle} from './helpers/load-bundle.mjs';
import {fileURLToPath} from 'node:url';
const now=1700000000000, until=now+60000;
function setup(){
 let time=now; const data={};
 const db={ref:path=>({set:async v=>{data[path]=structuredClone(v);},once:async()=>({val:()=>structuredClone(data[path.replace(/\/payload$/,'')]?.payload ?? null)})})};
 const player=(uid,other)=>{
  const state={view:'map',sector:{x:1,y:2},player:{x:3,y:4}}, net={db,active:true,myId:uid,sessionId:uid+'-secret',auth:{currentUser:{uid}}};
  return {state,net,client:createTeamPositionClient(net,()=>state,other,async()=>time,until)};
 };
 return {a:player('alice','bob'),b:player('bob','alice'),data,setTime:v=>time=v};
}
test('Beide Positionen atomar austauschen, nur Koordinaten sichtbar',async()=>{
 const {a,b,data}=setup(); await a.client.publish(); await b.client.publish();
 const p=await a.client.read(); assert.equal(p.x,3); assert.equal(p.sectorY,2); assert.equal(p.validForMs,10000);
 assert.deepEqual(Object.keys(data['experimentalTeamPosition/alice/bob/alice'].payload).sort(),['sectorX','sectorY','until','updatedAt','x','y']);
 b.state.sector.x=4; b.state.player.x=20; await b.client.publish(); const next=await a.client.read(); assert.equal(next.sectorX,4); assert.equal(next.x,20);
});
test('Veraltete, ungültige und andere Sitzungen werden abgelehnt',async()=>{
 const f=setup(); await f.b.client.publish(); f.setTime(now+15000); await assert.rejects(f.a.client.read(),/abgelaufen/);
 f.setTime(now); f.data['experimentalTeamPosition/alice/bob/bob'].payload.x=1.5; await assert.rejects(f.a.client.read(),/ungültig/);
 f.a.net.sessionId='new'; await assert.rejects(f.a.client.publish(),/Sitzung/);
});
test('Anzeige verschwindet bei Sektorwechsel, Fehler, Frist und Stop; keine parallelen Polls',async()=>{
 const f=setup(); await f.b.client.publish(); let clock=0;
 const tracker=createTeamPositionTracker(f.a.client,()=>f.a.state,()=>clock);
 tracker.start(); assert.equal(await tracker.refresh(),true); assert.deepEqual(tracker.getVisible(),{x:3,y:4});
 f.a.state.sector.x=9; assert.equal(tracker.getVisible(),null); f.a.state.sector.x=1;
 clock=10000; assert.equal(tracker.getVisible(),null); clock=0;
 f.a.net.active=false; assert.equal(tracker.getVisible(),null); await assert.rejects(tracker.refresh(),/Sitzung/);
 f.a.net.active=true; assert.equal(tracker.getVisible(),null); tracker.stop(); assert.equal(tracker.getVisible(),null);
});
test('Abgebrochener Poll kann alte Position nach Stop nicht wieder anzeigen',async()=>{
 let done; const fake={isCurrent:()=>true,publish:async()=>{},read:()=>new Promise(r=>{done=r;})};
 const state={view:'map',sector:{x:1,y:2}}, t=createTeamPositionTracker(fake,()=>state,()=>0); t.start();
 const first=t.refresh(); await new Promise(r=>setImmediate(r)); assert.equal(await t.refresh(),false);
 t.stop(); done({x:1,y:2,sectorX:1,sectorY:2,validForMs:10000}); assert.equal(await first,false); t.start(); assert.equal(t.getVisible(),null); t.stop();
});
test('Kartenrenderer zeigt bei aktivem Trupp nur passende Position statt globaler Spieler',()=>{
 const {window:w,dom}=loadBundle(fileURLToPath(new URL('../app.js',import.meta.url)));
 w.Game.state={sector:{x:1,y:2}}; w.Network.otherPlayers={other:{x:1,y:1,sector:{x:1,y:2}}};
 const arcs=[],ctx={save(){},restore(){},beginPath(){},fill(){},arc(...v){arcs.push(v);}};
 w.CoopTeamPresence={isActive:()=>true,getVisible:()=>({x:3,y:4})}; w.Game.drawOtherPlayers(ctx);
 assert.equal(arcs.length,1); assert.equal(arcs[0][0],105); assert.equal(arcs[0][1],135);
 arcs.length=0; w.CoopTeamPresence.getVisible=()=>null; w.Game.drawOtherPlayers(ctx); assert.equal(arcs.length,0);
 w.CoopTeamPresence.isActive=()=>false; w.Game.drawOtherPlayers(ctx); assert.equal(arcs.length,1); dom.window.close();
});
