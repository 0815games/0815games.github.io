// LABOR: persönliche Anzeige-/Erkundungsprojektion für einen Zielsektor.
// Keine persistierte Fortschrittszusage, Questfortschritt, RAD-Simulation oder
// Weltaktionen; die externen Eingabe-, Aktions- und Savesperren bleiben aktiv.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const pois=new Set(['V','C','O','Z','G','S','H','A','R','K']);
const names={wasteland:'Ödland',forest:'Verstrahlter Wald',swamp:'Todes-Sümpfe',desert:'Die Glühende See',mountain:'Felsengebirge',city:'Zerfallene Stadt',jungle:'Überwucherter Dschungel',glassed_crater:'Verglaste Krater-Zone',flooded_valley:'Überflutetes Industrie-Tal'};
export function captureSectorProjection(state){
 if(!obj(state)||!Array.isArray(state.visitedSectors)||state.visitedSectors.some(k=>typeof k!=='string')||
  (state.explored!==undefined&&!obj(state.explored))||(state.discoveredPOIs!==undefined&&!obj(state.discoveredPOIs))||
  (state.hiddenItems!==undefined&&!obj(state.hiddenItems))||(state.zone!==undefined&&typeof state.zone!=='string'))
  throw Error('Sektorfortschritt ungültig.');
 return {visitedSectors:copy(state.visitedSectors),explored:copy(state.explored||{}),discoveredPOIs:copy(state.discoveredPOIs||{}),
  hiddenItems:copy(state.hiddenItems||{}),zone:state.zone??null};
}
export function projectSectorEntry(source,target,spawn){
 if(!obj(source)||!obj(target)||!obj(target.sector)||!names[target.biome]||!Array.isArray(target.map)||!obj(spawn)||
  !Number.isInteger(spawn.x)||!Number.isInteger(spawn.y))throw Error('Sektorprojektion ungültig.');
 const next=copy(source),{x:sx,y:sy}=target.sector,key=`${sx},${sy}`;
 if(!next.visitedSectors.includes(key))next.visitedSectors.push(key);
 next.zone=`${names[target.biome]} (${sx},${sy})`;
 // Versteckte Funde sind ein separater, bisher unsynchronisierter Mechanismus.
 // Niemals alte lokale Koordinaten in die neue Karte übernehmen; kein Wurf.
 next.hiddenItems={};
 const map=target.map;
 for(let y=spawn.y-3;y<=spawn.y+3;y++)for(let x=spawn.x-3;x<=spawn.x+3;x++){
  if(y<0||y>=map.length||x<0||x>=map[y].length)continue;
  const tile=map[y][x],exploredKey=`${key}_${x},${y}`;
  if(!next.explored[exploredKey])next.explored[exploredKey]=tile;
  if(pois.has(tile)){
   const existing=next.discoveredPOIs[key];
   if(existing!==undefined&&(!Array.isArray(existing)||existing.some(v=>typeof v!=='string')))throw Error('Entdeckte Orte ungültig.');
   if(!existing)next.discoveredPOIs[key]=[];
   if(!next.discoveredPOIs[key].includes(tile))next.discoveredPOIs[key].push(tile);
  }
 }
 return next;
}
export function applySectorProjection(state,p){
 state.visitedSectors=copy(p.visitedSectors);state.explored=copy(p.explored);state.discoveredPOIs=copy(p.discoveredPOIs);
 state.hiddenItems=copy(p.hiddenItems);state.zone=p.zone;
}
