// ISOLIERTES LABOR, nicht für Spieler oder Produktion: kein Transport, keine
// Inventarvergabe und keine Integration in die echte Welt. Alle geprüften Daten,
// das Truppregister, Weltzustand und Journal müssen zusammen atomar und für
// Clients nicht schreibbar sein. `players` ist clientgeschriebene Presence und
// KEIN vertrauenswürdiger Standortnachweis. Root-Transaktionen und unbegrenzte
// Journale sind keine Produktionsarchitektur.
import {assertActiveTeam} from './team-authority.mjs';

const record=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const id=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const copy=x=>JSON.parse(JSON.stringify(x));

// Welten und Kisten müssen vorher durch eine vertrauenswürdige Instanz angelegt
// und dauerhaft an den Heimat-Slot gebunden werden. Dieser Dienst erzeugt sie
// absichtlich nicht aus Clientdaten. Ein Claim ist KEINE Itemgutschrift.
export function createTeamChestService({verifyIdentity,transact,now=Date.now}) {
    if ([verifyIdentity,transact,now].some(fn=>typeof fn!=='function')) throw new Error('Kistendienst unvollständig.');
    return Object.freeze({
        async claim(request,input) {
            if (!record(input) || Object.keys(input).sort().join(',')!=='chestId,teamId,worldId' ||
                !id(input.teamId) || !id(input.worldId) || !key(input.chestId) || !id(request?.operationId))
                throw new Error('Ungültiger Kistenbefehl.');
            // Kein späteres Ändern des vom Aufrufer gehaltenen Objekts darf
            // Autorisierung und Fingerabdruck auseinanderlaufen lassen.
            input={teamId:input.teamId,worldId:input.worldId,chestId:input.chestId};
            const operationId=request.operationId;
            const identity=await verifyIdentity(request);
            if (!record(identity) || !key(identity.uid) || !key(identity.session)) throw new Error('Identität nicht bestätigt.');
            const actor={uid:identity.uid,session:identity.session};
            const fingerprint=JSON.stringify([input.teamId,input.worldId,input.chestId]);
            let invoked=false, outcome=null;
            const result=await transact(root=>{
                invoked=true;outcome=null;
                if (!record(root) || root.sessions?.[actor.uid]?.id!==actor.session) throw new Error('Sitzung ungültig.');
                const log=root.coopChestRequestLog;
                if (log!=null && !record(log)) throw new Error('Ungültiges Kistenjournal.');
                const account=log?.[actor.uid];
                if (account!=null && !record(account)) throw new Error('Ungültiges Kistenjournal.');
                const previous=account?.[operationId];
                if (previous!==undefined) {
                    if (!record(previous) || previous.session!==actor.session || previous.fingerprint!==fingerprint || previous.status!=='claimed')
                        throw new Error('Vorgangs-ID bereits anders verwendet.');
                    // Ein historischer Beleg beweist keinen aktiven Trupp.
                    outcome={status:'claimed',worldId:input.worldId,chestId:input.chestId,operationId};
                    return root;
                }
                const team=assertActiveTeam(root,input.teamId,actor,now());
                const teamRecord=root.coopAuthority.teams[input.teamId];
                const world=root.coopWorldLab?.[input.worldId];
                if (!record(world) || world.id!==input.worldId || world.host!==team.host ||
                    world.hostSlot!==teamRecord.hostSlot || world.hostName!==teamRecord.hostName || !record(world.chests))
                    throw new Error('Heimatwelt nicht bestätigt.');
                const chest=world.chests[input.chestId];
                if (!record(chest) || chest.state!=='closed' || !record(chest.sector) ||
                    !Number.isSafeInteger(chest.sector.x) || chest.sector.x<0 ||
                    !Number.isSafeInteger(chest.sector.y) || chest.sector.y<0)
                    throw new Error('Kiste nicht verfügbar.');
                const sector=root.players?.[actor.uid]?.sector;
                if (!record(sector) || sector.x!==chest.sector.x || sector.y!==chest.sector.y)
                    throw new Error('Kiste in anderem Sektor.');
                const next=copy(root), opened=next.coopWorldLab[input.worldId].chests[input.chestId];
                opened.state='claimed';opened.claimedBy=actor.uid;opened.operationId=operationId;opened.teamId=input.teamId;
                opened.claimedSlot=actor.uid===team.host ? teamRecord.hostSlot : teamRecord.guestSlot;
                opened.claimedName=actor.uid===team.host ? teamRecord.hostName : teamRecord.guestName;
                if (next.coopChestRequestLog==null) next.coopChestRequestLog={};
                if (next.coopChestRequestLog[actor.uid]==null) next.coopChestRequestLog[actor.uid]={};
                next.coopChestRequestLog[actor.uid][operationId]={session:actor.session,fingerprint,status:'claimed'};
                outcome={status:'claimed',worldId:input.worldId,chestId:input.chestId,operationId};
                return next;
            });
            if (!invoked || !outcome || result?.committed!==true) throw new Error('Kistenänderung nicht bestätigt.');
            return Object.freeze(outcome);
        }
    });
}
