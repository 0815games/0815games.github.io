// Isolierter Planer, NICHT im Spiel und NICHT an den Kistendienst angeschlossen.
// Er modelliert ausschließlich einfache Itemstapel; einzigartige Items, Caps,
// Questfortschritt, Ammo-Synchronisation, UI und Speicherung sind NICHT gelöst.
// itemDefs und maxSlots müssen serverseitig vertrauenswürdig bestimmt werden.
// Eine clientseitige Simulation ist keine Autorisierung und kein atomarer Save.
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','prototype','constructor'].includes(x);
const record=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const simple=item=>record(item) && key(item.id) && Number.isSafeInteger(item.count) && item.count>0 &&
    Object.keys(item).every(k=>['id','count','isNew'].includes(k));
const limit=def=>def.type==='ammo'?100:['component','rare','consumable','junk'].includes(def.type)?20:1;

// Ausschließlich einfache {id,count}-Lootpakete und bekannter Itemkatalog.
// Alle Änderungen geschehen auf einer Kopie: ein voller Rucksack liefert
// niemals ein teilweise geändertes Inventar. Das reale addToInventory kann
// dagegen bei Platzmangel schon einen Teil des Stapels geändert haben.
export function planChestInventory({inventory,loot,itemDefs,maxSlots}) {
    if (!Array.isArray(inventory) || inventory.length>1000 || !Array.isArray(loot) || !loot.length || loot.length>100 ||
        !record(itemDefs) || !Number.isSafeInteger(maxSlots) || maxSlots<0 || maxSlots>1000)
        throw new Error('Inventarplan ungültig.');
    for (const entry of inventory) {
        if (!record(entry) || !key(entry.id) || !Number.isSafeInteger(entry.count) || entry.count<=0 || entry.count>10000)
            throw new Error('Inventar ungültig.');
    }
    for (const item of loot) {
        if (!record(item) || Object.keys(item).sort().join(',')!=='count,id' || !key(item.id) || item.id==='caps' ||
            !Number.isSafeInteger(item.count) || item.count<=0 || item.count>10000 ||
            !Object.hasOwn(itemDefs,item.id) || !record(itemDefs[item.id]) || typeof itemDefs[item.id].type!=='string')
            throw new Error('Kisteninhalt nicht unterstützt.');
    }
    const next=copy(inventory);
    for (const item of loot) {
        if (item.id==='camp_kit' && (item.count!==1 || next.some(entry=>entry.id==='camp_kit')))
            return Object.freeze({status:'cannot-add',reason:'camp-kit'});
        const stackLimit=limit(itemDefs[item.id]);let remaining=item.count;
        if (stackLimit>1) for (const entry of next) {
            if (entry.id!==item.id || !simple(entry) || entry.count>=stackLimit) continue;
            const amount=Math.min(stackLimit-entry.count,remaining);entry.count+=amount;remaining-=amount;
            if (remaining===0) break;
        }
        while (remaining>0) {
            if (next.length>=maxSlots) return Object.freeze({status:'cannot-add',reason:'full'});
            const amount=Math.min(stackLimit,remaining);
            next.push({id:item.id,count:amount,isNew:true});remaining-=amount;
        }
    }
    // Gewicht ist im Spiel eine Anzeige, keine Aufnahmegrenze. Es wird hier
    // nicht neu berechnet; die spätere Integration muss updateWeight aufrufen.
    return {status:'ready',inventory:next};
}
