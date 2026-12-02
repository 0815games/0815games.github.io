// ISOLIERTES SERVER-LABOR, nicht deployt oder im Spiel aktiviert. Die
// vertrauenswürdige Transaktion muss Trupp, Sessions, Presence und Positionen
// zusammen atomar prüfen. Clientgeschriebene Presence ist KEIN Nachweis eines
// korrekten Spielablaufs; Root-Transaktionen sind nicht produktionsfähig.
import {assertActiveTeam} from './team-authority.mjs';
const record=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const teamId=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const coord=(x,max)=>Number.isInteger(x) && x>=0 && x<max;
const copy=x=>JSON.parse(JSON.stringify(x));

// verifyIdentity ermittelt UID und Session aus vertrauenswürdiger Auth; die
// Session wird zusätzlich innerhalb des Snapshots geprüft. transact muss bei
// jedem Konflikt mit frischem Root erneut aufrufen und verbindlich bestätigen.
// readSnapshot muss einen konsistenten aktuellen Root liefern. Der Positions-
// stand ist kein Nachweis oder eine Autorisierung für spätere Aktionen.
export function createTeamPositionService({verifyIdentity,transact,readSnapshot,now=Date.now}) {
    if ([verifyIdentity,transact,readSnapshot,now].some(f=>typeof f!=='function')) throw new Error('Positionsdienst unvollständig.');
    async function identity(request){
        const value=await verifyIdentity(request);
        if (!record(value) || !key(value.uid) || !key(value.session)) throw new Error('Identität nicht bestätigt.');
        return {uid:value.uid,session:value.session};
    }
    return Object.freeze({
        async publish(request,input){
            if (!record(input) || Object.keys(input).sort().join(',')!=='sectorX,sectorY,sequence,teamId,x,y' ||
                !teamId(input.teamId) || !coord(input.x,50) || !coord(input.y,50) || !coord(input.sectorX,10) || !coord(input.sectorY,10) ||
                !Number.isSafeInteger(input.sequence) || input.sequence<1) throw new Error('Ungültige Truppposition.');
            const value={teamId:input.teamId,x:input.x,y:input.y,sectorX:input.sectorX,sectorY:input.sectorY,sequence:input.sequence};
            const actor=await identity(request);let invoked=false,confirmed=false;
            const result=await transact(root=>{
                invoked=true;confirmed=false;
                const time=now();assertActiveTeam(root,value.teamId,actor,time);
                const positions=root.coopPositionLab;
                if (positions!=null && !record(positions)) throw new Error('Positionsregister ungültig.');
                const teamPositions=positions?.[value.teamId];
                if (teamPositions!=null && !record(teamPositions)) throw new Error('Positionsregister ungültig.');
                const previous=teamPositions?.[actor.uid];
                if (previous!==undefined){
                    if (!record(previous) || previous.session!==actor.session || !Number.isSafeInteger(previous.sequence) || previous.sequence<1 ||
                        !Number.isSafeInteger(previous.updatedAt)) throw new Error('Positionsregister ungültig.');
                    if (value.sequence<previous.sequence) throw new Error('Veraltete Positionsfolge.');
                    if (value.sequence===previous.sequence){
                        if (previous.x!==value.x || previous.y!==value.y || previous.sectorX!==value.sectorX || previous.sectorY!==value.sectorY)
                            throw new Error('Positionsfolge bereits anders verwendet.');
                        // Derselbe Retry darf eine alte Position NICHT verlängern.
                        confirmed=true;return root;
                    }
                }
                const next=copy(root);
                if (next.coopPositionLab==null) next.coopPositionLab={};
                if (next.coopPositionLab[value.teamId]==null) next.coopPositionLab[value.teamId]={};
                next.coopPositionLab[value.teamId][actor.uid]={session:actor.session,sequence:value.sequence,
                    x:value.x,y:value.y,sectorX:value.sectorX,sectorY:value.sectorY,updatedAt:time};
                confirmed=true;return next;
            });
            if (!invoked || !confirmed || result?.committed!==true) throw new Error('Truppposition nicht bestätigt.');
            return Object.freeze({teamId:value.teamId,sequence:value.sequence});
        },
        async readOther(request,id){
            if (!teamId(id)) throw new Error('Ungültige Trupp-ID.');
            const actor=await identity(request),root=await readSnapshot(),time=now();
            const team=assertActiveTeam(root,id,actor,time),other=actor.uid===team.host?team.guest:team.host;
            const positions=root.coopPositionLab;
            if (positions!=null && !record(positions)) throw new Error('Positionsregister ungültig.');
            const teamPositions=positions?.[id];
            if (teamPositions!=null && !record(teamPositions)) throw new Error('Positionsregister ungültig.');
            const value=teamPositions?.[other];
            if (value===undefined) return null;
            const expectedSession=root.coopAuthority.teams[id][other===team.host?'hostSession':'guestSession'];
            if (!record(value) || value.session!==expectedSession || !Number.isSafeInteger(value.sequence) || value.sequence<1 ||
                !coord(value.x,50) || !coord(value.y,50) || !coord(value.sectorX,10) || !coord(value.sectorY,10) ||
                !Number.isSafeInteger(value.updatedAt) || value.updatedAt>time) throw new Error('Positionsregister ungültig.');
            const remaining=Math.min(15000-(time-value.updatedAt),root.coopAuthority.teams[id].until-time);
            if (remaining<=0) return null;
            return Object.freeze({teamId:id,x:value.x,y:value.y,sectorX:value.sectorX,sectorY:value.sectorY,sequence:value.sequence,validForMs:remaining});
        }
    });
}
