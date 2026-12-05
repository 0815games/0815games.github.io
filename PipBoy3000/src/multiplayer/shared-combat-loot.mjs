// LABOR: Präfixe analog Game.generateLoot anhand ausschließlich serverseitig
// bezogener, versionierter Spieltabellen. Keine Produktivautorisierung.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const key=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const clone=x=>JSON.parse(JSON.stringify(x));
const finite=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100;
export function createCombatLootPolicy({itemDefs,prefixes,chances}){
 if(!obj(itemDefs)||!obj(prefixes)||!Array.isArray(chances)||chances.length>100)throw Error('Beutetabellen ungültig.');
 const items=clone(itemDefs),defs=clone(prefixes),rolls=clone(chances);let last=0;
 for(const c of rolls){
  const p=defs[c?.key];if(!obj(c)||!key(c.key)||!finite(c.bis)||c.bis<=last||c.bis>1||!obj(p)||
   typeof p.name!=='string'||!p.name||p.name.length>120||!finite(p.dmgMult)||!finite(p.valMult)||
   typeof p.color!=='string'||p.color.length>120||p.effect!==undefined&&typeof p.effect!=='string'||
   p.bonus!==undefined&&(!obj(p.bonus)||Object.entries(p.bonus).some(([k,v])=>!key(k)||!finite(v))))throw Error('Präfixtabelle ungültig.');
  last=c.bis;
 }
 const definition=id=>{const d=Object.hasOwn(items,id)?items[id]:null;
  if(!key(id)||id==='caps'||!obj(d)||typeof d.type!=='string'||typeof d.name!=='string'||!d.name||d.name.length>120)throw Error('Beute unbekannt.');return d;};
 const special=(id,prefix)=>{const d=definition(id),p=Object.hasOwn(defs,prefix)?defs[prefix]:null;
  if(d.type!=='weapon'||!p||!rolls.some(c=>c.key===prefix))throw Error('Präfix ungültig.');
  return {id,count:1,props:{prefix,name:`${p.name} ${d.name}`,dmgMult:p.dmgMult||1,valMult:p.valMult||1,
   bonus:p.bonus||null,effect:p.effect||null,color:p.color}};
 };
 return Object.freeze({
  roll(id,rng){const d=definition(id);if(d.type!=='weapon')return id;
   if(typeof rng!=='function')throw Error('Zufall fehlt.');const value=rng();if(typeof value!=='number'||!Number.isFinite(value)||value<0||value>=1)throw Error('Zufallswert ungültig.');
   const result=rolls.find(c=>value<c.bis);return result?special(id,result.key):id;
  },
  verify(item){if(!obj(item)||!key(item.id)||!obj(item.props)||!key(item.props.prefix))throw Error('Besondere Beute ungültig.');
   const expected=special(item.id,item.props.prefix);if(JSON.stringify(item)!==JSON.stringify(expected))throw Error('Besondere Beute ungültig.');return clone(expected);
  }
 });
}
