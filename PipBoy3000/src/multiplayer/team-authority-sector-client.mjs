// Laboradapter für den generationsgebundenen Sektordienst. Kein Spielfeature,
// keine sichere Weltänderung und kein produktiver HTTP-/Auth-Transport.
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const coord=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
const same=(a,b)=>['sequence','teamId','biome','map','seed','x','y','sectorX','sectorY'].every(k=>a[k]===b[k]);
const valid=p=>object(p)&&id(p.teamId)&&Number.isSafeInteger(p.sequence)&&p.sequence>0&&Number.isSafeInteger(p.seed)&&p.seed>0&&
 coord(p.x,50)&&coord(p.y,50)&&coord(p.sectorX,10)&&coord(p.sectorY,10)&&
 ['wasteland','forest','swamp','desert','mountain','city','jungle','glassed_crater','flooded_valley'].includes(p.biome)&&typeof p.map==='string'&&/^[\x20-\x7e]{2500}$/.test(p.map);
export function createAuthoritySectorClient({teamId,until,getState,getWorldData,isCurrent,nextSequence,publishSector,readSector,clock=Date.now}) {
 if (!id(teamId)||!Number.isSafeInteger(until)||[getState,getWorldData,isCurrent,nextSequence,publishSector,readSector,clock].some(f=>typeof f!=='function'))
  throw new Error('Sektoradapter unvollständig.');
 const state=getState();if(!object(state))throw new Error('Spielzustand fehlt.');let last=null,busy=false;
 const check=()=>{if(isCurrent()!==true||getState()!==state||state.isGameOver)throw new Error('Sitzung oder Charakter geändert.');};
 const binding=(limit,group)=>{if(limit!==until||group!==teamId)throw new Error('Falsche Truppgeneration.');};
 return Object.freeze({
  async publish(limit,group){
   binding(limit,group);check();if(busy)throw new Error('Sektorschreiben bereits aktiv.');busy=true;
   try {
    const sequence=await nextSequence(teamId);check();
    if(state.view!=='map'||state.inDialog||state.enemy||state.dungeonLevel||!Array.isArray(state.currentMap)||state.currentMap.length!==50||
       state.currentMap.some(row=>!Array.isArray(row)||row.length!==50||row.some(t=>typeof t!=='string'||t.length!==1)))throw new Error('Gastgeber muss auf der freien Karte stehen.');
    const value={teamId,sequence,seed:state.worldSeed,x:state.player?.x,y:state.player?.y,sectorX:state.sector?.x,sectorY:state.sector?.y,
     biome:getWorldData()?.[`${state.sector?.x},${state.sector?.y}`]?.biome,map:state.currentMap.map(row=>row.join('')).join('')};
    if(!valid(value))throw new Error('Sektorstand ungültig.');
    const result=await publishSector(value);check();
    if(!object(result)||result.teamId!==teamId||result.sequence!==sequence)throw new Error('Sektorstand nicht bestätigt.');
   } finally {busy=false;}
  },
  async load(limit,group){
   binding(limit,group);check();const start=clock();if(!Number.isFinite(start))throw new Error('Sektoruhr ungültig.');
   const result=await readSector(teamId);check();const end=clock();
   if(!Number.isFinite(end)||end<start)throw new Error('Sektoruhr ungültig.');
   if(!valid(result)||result.teamId!==teamId||!Number.isFinite(result.validForMs)||result.validForMs<=0||result.validForMs>30000||end-start>=result.validForMs)
    throw new Error('Sektorstand ungültig oder abgelaufen.');
   if(last&&(result.sequence<last.sequence||(result.sequence===last.sequence&&!same(result,last))))throw new Error('Veralteter oder widersprüchlicher Sektorstand.');
   last={...result};
   const map=Array.from({length:50},(_,y)=>result.map.slice(y*50,(y+1)*50).split(''));
   const sector={x:result.sectorX,y:result.sectorY},key=`${sector.x},${sector.y}`;
   // Die Restlaufzeit gilt auch während der anschließenden Cloud-Barriere.
   // Ein rückwärts springender Zeitgeber oder Sitzungswechsel gilt als Ablauf.
   const isFresh=()=>{try{const t=clock();return isCurrent()===true&&Number.isFinite(t)&&t>=end&&t-start<result.validForMs;}catch{return false;}};
   return {teamId,isFresh,world:{state:{worldSeed:result.seed,sector,player:{x:result.x,y:result.y},currentMap:map,view:'map',explored:{},
    visitedSectors:[key],inDialog:false,isGameOver:false},worldData:{[key]:{layout:map,biome:result.biome}}}};
  }
 });
}
