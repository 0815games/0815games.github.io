// LABOR-MODELL: kein Spielfeature, kein echtes Inventar und kein HTTP-Endpunkt.
// Der isolierte Testbestand, die Kisteninhalte und das gesamte Journal müssen
// ausschließlich von einer vertrauenswürdigen Autorität verwaltet und zusammen
// atomar gespeichert werden. Die normalen clientgeschriebenen Spielstände sind
// dafür ungeeignet. Keine Bereinigung ohne dauerhaftes Replay-Schutzkonzept.
import {planChestInventory} from './chest-inventory-plan.mjs';
const record=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const id=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const contentsValid=items=>Array.isArray(items) && items.length>0 && items.length<=100 && items.every(item=>
    record(item) && Object.keys(item).sort().join(',')==='count,id' && key(item.id) &&
    Number.isSafeInteger(item.count) && item.count>0 && item.count<=10000);

// Zwei isolierte Laborschemata: das ältere zählt einen Platz pro Item, das
// neuere modelliert einfache Spielstapel. Katalog und Slotlimit müssen aus
// vertrauenswürdigen Daten stammen. Beide sind KEIN echtes Spielinventar.
export function createTeamChestDelivery({verifyIdentity,transact,itemDefs}) {
    if ([verifyIdentity,transact].some(fn=>typeof fn!=='function') || (itemDefs!==undefined && !record(itemDefs)))
        throw new Error('Kistenzustellung unvollständig.');
    // Nicht vom Aufrufer während einer laufenden Transaktion veränderbar.
    const catalog=itemDefs===undefined ? null : copy(itemDefs);
    return Object.freeze({
        async deliver(request,input) {
            if (!record(input) || Object.keys(input).sort().join(',')!=='chestId,claimOperationId,worldId' ||
                !id(input.worldId) || !key(input.chestId) || !id(input.claimOperationId))
                throw new Error('Ungültiger Zustellbefehl.');
            input={worldId:input.worldId,chestId:input.chestId,claimOperationId:input.claimOperationId};
            const identity=await verifyIdentity(request);
            if (!record(identity) || !key(identity.uid) || !key(identity.session)) throw new Error('Identität nicht bestätigt.');
            const actor={uid:identity.uid,session:identity.session};
            let invoked=false,outcome=null;
            const result=await transact(root=>{
                invoked=true;outcome=null;
                if (!record(root) || root.sessions?.[actor.uid]?.id!==actor.session) throw new Error('Sitzung ungültig.');
                const chest=root.coopWorldLab?.[input.worldId]?.chests?.[input.chestId];
                if (!record(chest) || !['claimed','delivered'].includes(chest.state) ||
                    chest.claimedBy!==actor.uid || chest.operationId!==input.claimOperationId || !id(chest.teamId) ||
                    !Number.isInteger(chest.claimedSlot) || chest.claimedSlot<0 || chest.claimedSlot>4 ||
                    typeof chest.claimedName!=='string' || !chest.claimedName || chest.claimedName.length>80)
                    throw new Error('Kistenanspruch nicht bestätigt.');
                const receipt=root.coopChestRequestLog?.[actor.uid]?.[input.claimOperationId];
                const fingerprint=JSON.stringify([chest.teamId,input.worldId,input.chestId]);
                if (!record(receipt) || receipt.status!=='claimed' || !key(receipt.session) || receipt.fingerprint!==fingerprint)
                    throw new Error('Kistenbeleg fehlt.');
                // Ein abgeschlossener Vorgang bleibt nach Sitzungswechsel
                // abfragbar, aber nur für denselben authentifizierten Account.
                if (chest.state==='delivered') {
                    if (chest.deliveryOperationId!==input.claimOperationId) throw new Error('Zustellbeleg ungültig.');
                    outcome={status:'delivered',worldId:input.worldId,chestId:input.chestId,claimOperationId:input.claimOperationId};
                    return root;
                }
                const saved=root.saves?.[actor.uid]?.[chest.claimedSlot];
                const inventory=root.coopInventoryLab?.[actor.uid]?.[chest.claimedSlot];
                if (!record(saved) || saved._deleted===true || saved.isGameOver===true || saved.playerName!==chest.claimedName ||
                    !record(inventory) || inventory.name!==chest.claimedName)
                    throw new Error('Empfängerinventar nicht bestätigt.');
                if (!contentsValid(chest.contents)) throw new Error('Kisteninhalt ungültig.');
                let plannedStacks=null;
                if (inventory.kind==='stacks-v1') {
                    if (!catalog || (inventory.stacks!=null && !Array.isArray(inventory.stacks)))
                        throw new Error('Stapel-Inventar nicht bestätigt.');
                    const plan=planChestInventory({inventory:inventory.stacks ?? [],loot:chest.contents,itemDefs:catalog,maxSlots:inventory.maxSlots});
                    if (plan.status!=='ready') throw new Error(plan.reason==='full'?'Inventar voll.':'Kisteninhalt nicht zustellbar.');
                    plannedStacks=plan.inventory;
                } else {
                    if (inventory.kind!==undefined || !Number.isSafeInteger(inventory.capacity) || inventory.capacity<0 ||
                        inventory.capacity>10000 || (inventory.items!=null && !record(inventory.items)))
                        throw new Error('Empfängerinventar nicht bestätigt.');
                }
                // RTDB entfernt leere Objekte. Nur ein vorhandenes, ansonsten
                // gültiges Inventar darf einen fehlenden Itemknoten als leer lesen.
                const items=inventory.items ?? {};
                if (plannedStacks===null) {
                    let used=0;
                    for (const [item,count] of Object.entries(items)) {
                        if (!key(item) || !Number.isSafeInteger(count) || count<=0 || count>10000) throw new Error('Inventar ungültig.');
                        used+=count;
                    }
                    if (used>inventory.capacity) throw new Error('Inventar ungültig.');
                    const additions={};
                    for(const item of chest.contents) {
                        additions[item.id]=(additions[item.id]||0)+item.count;
                        if (additions[item.id]>10000 || (items[item.id]||0)+additions[item.id]>10000)
                            throw new Error('Inventargrenze überschritten.');
                        used+=item.count;
                    }
                    if (used>inventory.capacity) throw new Error('Inventar voll.');
                }
                const next=copy(root), destination=next.coopInventoryLab[actor.uid][chest.claimedSlot];
                if (plannedStacks!==null) destination.stacks=plannedStacks;
                else {
                    if (destination.items==null) destination.items={};
                    for (const item of chest.contents) destination.items[item.id]=(destination.items[item.id]||0)+item.count;
                }
                const delivered=next.coopWorldLab[input.worldId].chests[input.chestId];
                delivered.state='delivered';delivered.deliveryOperationId=input.claimOperationId;
                // Der vertrauliche Inhalt bleibt serverseitig als historischer
                // Beleg; aus dem Ergebnis wird kein zweites Lootpaket erzeugt.
                outcome={status:'delivered',worldId:input.worldId,chestId:input.chestId,claimOperationId:input.claimOperationId};
                return next;
            });
            if (!invoked || !outcome || result?.committed!==true) throw new Error('Kistenzustellung nicht bestätigt.');
            return Object.freeze(outcome);
        }
    });
}
