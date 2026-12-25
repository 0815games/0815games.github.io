// EXPERIMENTELL: montiert einen vorbereiteten Zielsektor im echten Game-Kern.
// Keine Netzautorisierung, keine laufenden Aktionen/Timer, keine Sicherung
// anderer Tabs, keine Quest-/Weltereignisse und kein automatischer Save oder
// Release. Aufruf nur mit gehaltenen Eingabe-, Aktions- UND Savesperren.
import {captureSectorProjection,projectSectorEntry,applySectorProjection} from './team-sector-projection.mjs';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':obj(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const integer=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
const biomes=new Set(['wasteland','forest','swamp','desert','mountain','city','jungle','glassed_crater','flooded_valley']);
const walkable=new Set(['.',',','_',';', '"','=','+']);
function validate(game,v){
 if(!obj(v)||Object.keys(v).sort().join(',')!=='biome,map,sector,seed'||!obj(v.sector)||
  Object.keys(v.sector).sort().join(',')!=='x,y'||!integer(v.sector.x,game.WORLD_W)||!integer(v.sector.y,game.WORLD_H)||
  !Number.isSafeInteger(v.seed)||v.seed<=0||!biomes.has(v.biome)||!Array.isArray(v.map)||v.map.length!==game.MAP_H||
  v.map.some(row=>!Array.isArray(row)||row.length!==game.MAP_W||row.some(t=>typeof t!=='string'||t.length!==1||t.charCodeAt(0)<32||t.charCodeAt(0)>126)))
  throw Error('Zielkarte ungültig.');
}
// Existierende Hostkarte als isolierte Kopie; keine Kartenänderung.
export function captureTeamTargetSector(game,x,y){
 if(!game||!obj(game.state)||!integer(x,game.WORLD_W)||!integer(y,game.WORLD_H)||!obj(game.worldData))throw Error('Zielkarte nicht verfügbar.');
 const entry=game.worldData[`${x},${y}`];if(!obj(entry)||!Array.isArray(entry.layout))throw Error('Zielkarte muss vorbereitet sein.');
 const target={sector:{x,y},seed:game.state.worldSeed,biome:entry.biome,map:copy(entry.layout)};validate(game,target);return target;
}
// Prepare only a snapshot: no cache entry, player movement, quest progress,
// save or live WorldGen mutation. The caller must maintain all local locks.
// Existing host maps always take precedence over generating a fresh map.
export function prepareTeamTargetSector({game,worldGen,proposal,isProtected,isCurrent}){
 if(typeof isProtected!=='function'||typeof isCurrent!=='function'||isProtected()!==true||isCurrent()!==true||
  !game||!obj(game.state)||!obj(game.worldData)||!obj(proposal)||proposal.status!=='accepted'||
  !integer(proposal.fromX,game.WORLD_W)||!integer(proposal.fromY,game.WORLD_H)||
  !integer(proposal.toX,game.WORLD_W)||!integer(proposal.toY,game.WORLD_H)||
  Math.abs(proposal.toX-proposal.fromX)+Math.abs(proposal.toY-proposal.fromY)!==1||
  game.state.sector?.x!==proposal.fromX||game.state.sector?.y!==proposal.fromY||game.state.view!=='map'||
  game.state.inDialog||game.state.enemy||game.state.dungeonLevel||game.state.isGameOver||
  !Number.isSafeInteger(game.state.worldSeed)||game.state.worldSeed<=0||game.MAP_W!==50||game.MAP_H!==50)
  throw Error('Zielkartenerzeugung nicht geschützt.');
 const state=game.state,cache=game.worldData,seed=state.worldSeed,key=`${proposal.toX},${proposal.toY}`;
 if(Object.hasOwn(cache,key))return captureTeamTargetSector(game,proposal.toX,proposal.toY);
 // A previously visited sector with a missing cache may have lost changes.
 // Regenerating it would silently overwrite world progress.
 if(!Array.isArray(state.visitedSectors)||state.visitedSectors.includes(key))throw Error('Zielsektor war bereits besucht oder Besuchsstand fehlt.');
 if(!worldGen||typeof worldGen.createIsolated!=='function')throw Error('Weltgenerator nicht verfügbar.');
 const generator=worldGen.createIsolated();
 if(!generator||generator===worldGen||['setSeed','getSectorBiome','createSector','placeWaterSources'].some(k=>typeof generator[k]!=='function'))
  throw Error('Isolierter Weltgenerator nicht verfügbar.');
 generator.setSeed(seed);
 const biome=generator.getSectorBiome(proposal.toX,proposal.toY);
 const map=generator.createSector(game.MAP_W,game.MAP_H,proposal.toX,proposal.toY);
 generator.placeWaterSources(map,proposal.toX,proposal.toY);
 const target={sector:{x:proposal.toX,y:proposal.toY},seed,biome,map};validate(game,target);
 if(isProtected()!==true||isCurrent()!==true||game.state!==state||game.worldData!==cache||state.worldSeed!==seed||
  state.sector?.x!==proposal.fromX||state.sector?.y!==proposal.fromY||Object.hasOwn(cache,key))
  throw Error('Welt während Zielkartenerzeugung geändert.');
 return copy(target);
}
export function createTeamSectorGameAdapter({game,isProtected,isCurrent,redraw}){
 if(!game||![game.MAP_W,game.MAP_H,game.WORLD_W,game.WORLD_H].every(n=>Number.isInteger(n)&&n>0)||
  [isProtected,isCurrent,redraw].some(f=>typeof f!=='function'))throw Error('Sektoradapter unvollständig.');
 const state=game.state,player=state?.player,origin=copy(state?.sector),seed=state?.worldSeed,cache=game.worldData;
 if(!obj(state)||!obj(player)||!obj(origin)||!obj(cache)||!integer(origin.x,game.WORLD_W)||!integer(origin.y,game.WORLD_H)||
  !integer(player.x,game.MAP_W)||!integer(player.y,game.MAP_H)||!Number.isSafeInteger(seed)||seed<=0)throw Error('Ausgangssektor ungültig.');
 let phase='new',target=null,spawn=null,originPosition=null,originProgress=null,targetProgress=null;
 const check=()=>{
  if(isProtected()!==true||isCurrent()!==true||game.state!==state||state.player!==player||game.worldData!==cache||state.worldSeed!==seed||
   state.isGameOver||state.view!=='map'||state.inDialog||state.enemy||state.dungeonLevel)throw Error('Sektorwechsel nicht geschützt.');
 };
 const pick=(proposal,map)=>{
  const dx=proposal.toX-proposal.fromX,dy=proposal.toY-proposal.fromY;
  // Enger Einstieg ohne Kollisionseffekte, Truhen, Gegner oder Kartenänderung.
  // Keine Manipulation der Hostkarte, auch wenn einzelne Felder blockiert sind.
  const positions=[];
  if(dx){const x=dx>0?0:game.MAP_W-1;for(let y=0;y<game.MAP_H;y++)positions.push({x,y,delta:Math.abs(y-player.y)});}
  else {const y=dy>0?0:game.MAP_H-1;for(let x=0;x<game.MAP_W;x++)positions.push({x,y,delta:Math.abs(x-player.x)});}
  positions.sort((a,b)=>a.delta-b.delta||a.y-b.y||a.x-b.x);
  const p=positions.find(v=>walkable.has(map[v.y][v.x]));if(!p)throw Error('Kein sicherer Randzugang zum Zielsektor.');return {x:p.x,y:p.y};
 };
 return Object.freeze({
  prepare(proposal,snapshot){
   check();if(phase!=='new'||!obj(proposal)||proposal.status!=='accepted'||proposal.fromX!==origin.x||proposal.fromY!==origin.y||
    !integer(proposal.toX,game.WORLD_W)||!integer(proposal.toY,game.WORLD_H)||Math.abs(proposal.toX-origin.x)+Math.abs(proposal.toY-origin.y)!==1||
    state.sector?.x!==origin.x||state.sector?.y!==origin.y)throw Error('Ausgangssektor nicht bestätigt.');
   validate(game,snapshot);if(snapshot.seed!==seed||snapshot.sector.x!==proposal.toX||snapshot.sector.y!==proposal.toY)throw Error('Zielkarte gehört nicht zur Welt.');
   target=copy(snapshot);const existing=cache[`${target.sector.x},${target.sector.y}`];
   if(existing&&(existing.biome!==target.biome||stable(existing.layout)!==stable(target.map)))throw Error('Zielkarte widerspricht lokalem Kartenspeicher.');
   spawn=pick(proposal,target.map);originPosition={x:player.x,y:player.y};
   originProgress=captureSectorProjection(state);targetProgress=projectSectorEntry(originProgress,target,spawn);phase='prepared';return copy(target);
  },
  install(snapshot){
   check();if(phase!=='prepared'||stable(snapshot)!==stable(target)||state.sector?.x!==origin.x||state.sector?.y!==origin.y||player.x!==originPosition.x||player.y!==originPosition.y)
    throw Error('Vorbereiteter Sektor geändert.');
   if(stable(captureSectorProjection(state))!==stable(originProgress))throw Error('Sektorfortschritt während Wechsel geändert.');
   const key=`${target.sector.x},${target.sector.y}`,existing=cache[key];
   if(existing&&(existing.biome!==target.biome||stable(existing.layout)!==stable(target.map)))throw Error('Zielkarte während Wechsel geändert.');
   phase='installing';
   const map=copy(target.map);cache[key]={...(existing||{}),biome:target.biome,layout:map};state.sector.x=target.sector.x;state.sector.y=target.sector.y;
   state.currentMap=map;player.x=spawn.x;player.y=spawn.y;applySectorProjection(state,targetProgress);
   // Bei einem Darstellungsfehler kann der Spielkern bereits verändert sein:
   // kein Rollback oder Freigabe vortäuschen, sondern unter Sperren bleiben.
   try{redraw();check();phase='installed';}catch(e){phase='failed';throw e;}
  },
  getTarget(){
   check();if(phase!=='installed'||state.sector?.x!==target.sector.x||state.sector?.y!==target.sector.y||
    state.currentMap!==cache[`${target.sector.x},${target.sector.y}`]?.layout||player.x!==spawn.x||player.y!==spawn.y||
    stable(captureSectorProjection(state))!==stable(targetProgress))return null;
   return {sector:copy(state.sector),seed:state.worldSeed,biome:cache[`${target.sector.x},${target.sector.y}`].biome,map:copy(state.currentMap)};
  },
  getPhase:()=>phase
 });
}
