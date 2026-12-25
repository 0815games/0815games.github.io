// SERVER-LABOR: atomarer Sektoraustausch, kein deployter Dienst. Der Host
// liefert untrusted Kartendaten; es gibt keine Autorität für Weltänderungen.
// Root-Transaktionen, Presence und Speicherjournal sind nicht produktionsreif.
import {assertActiveTeam} from './team-authority.mjs';
const record=x=>x!==null && typeof x==='object' && !Array.isArray(x);
const key=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const id=x=>typeof x==='string' && /^[a-f0-9]{32}$/.test(x);
const coord=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
const biomes=['wasteland','forest','swamp','desert','mountain','city','jungle','glassed_crater','flooded_valley'];
const copy=x=>JSON.parse(JSON.stringify(x));
const validPayload=x=>record(x) && Object.keys(x).sort().join(',')==='biome,map,sectorX,sectorY,seed,sequence,teamId,x,y' &&
    id(x.teamId) && Number.isSafeInteger(x.sequence) && x.sequence>0 && Number.isSafeInteger(x.seed) && x.seed>0 &&
    coord(x.x,50) && coord(x.y,50) && coord(x.sectorX,10) && coord(x.sectorY,10) && biomes.includes(x.biome) &&
    typeof x.map==='string' && /^[\x20-\x7e]{2500}$/.test(x.map);
const same=(a,b)=>['teamId','sequence','seed','x','y','sectorX','sectorY','biome','map'].every(k=>a[k]===b[k]);

export function createTeamSectorService({verifyIdentity,transact,readSnapshot,now=Date.now}) {
    if ([verifyIdentity,transact,readSnapshot,now].some(f=>typeof f!=='function')) throw new Error('Sektordienst unvollständig.');
    async function actor(request){const a=await verifyIdentity(request);if(!record(a)||!key(a.uid)||!key(a.session))throw new Error('Identität nicht bestätigt.');return {uid:a.uid,session:a.session};}
    return Object.freeze({
        async publish(request,input){
            if (!validPayload(input)) throw new Error('Ungültiger Sektorstand.');
            const value={...input},user=await actor(request);let invoked=false,confirmed=false;
            const result=await transact(root=>{
                invoked=true;confirmed=false;const time=now(),team=assertActiveTeam(root,value.teamId,user,time);
                if(user.uid!==team.host) throw new Error('Nur Gastgeber veröffentlicht Sektoren.');
                const counter=root.coopPositionSequenceLab?.[value.teamId]?.[user.uid];
                if(root.coopAuthority.teams[value.teamId].hostPositionSequence!==true || !record(counter) || counter.session!==user.session ||
                    !Number.isSafeInteger(counter.last) || counter.last<value.sequence) throw new Error('Sektorfolge nicht reserviert.');
                const registry=root.coopSectorLab;if(registry!=null && !record(registry)) throw new Error('Sektorregister ungültig.');
                const old=registry?.[value.teamId];
                if(old!==undefined){
                    if(!record(old)||old.session!==user.session||!validPayload(old.payload)||!Number.isSafeInteger(old.updatedAt))
                        throw new Error('Sektorregister ungültig.');
                    if(value.sequence<old.payload.sequence)throw new Error('Veraltete Sektorfolge.');
                    if(value.sequence===old.payload.sequence){if(!same(value,old.payload))throw new Error('Sektorfolge bereits anders verwendet.');confirmed=true;return root;}
                }
                const next=copy(root);if(next.coopSectorLab==null)next.coopSectorLab={};
                next.coopSectorLab[value.teamId]={session:user.session,updatedAt:time,payload:value};confirmed=true;return next;
            });
            if(!invoked||!confirmed||result?.committed!==true)throw new Error('Sektorstand nicht bestätigt.');
            return Object.freeze({teamId:value.teamId,sequence:value.sequence});
        },
        async read(request,teamId){
            if(!id(teamId))throw new Error('Ungültige Trupp-ID.');
            const user=await actor(request),root=await readSnapshot(),time=now(),team=assertActiveTeam(root,teamId,user,time);
            const registry=root.coopSectorLab;if(registry!=null && !record(registry))throw new Error('Sektorregister ungültig.');
            const entry=registry?.[teamId];if(entry===undefined)return null;
            if(!record(entry)||entry.session!==root.coopAuthority.teams[teamId].hostSession||!validPayload(entry.payload)||
                entry.payload.teamId!==team.id||!Number.isSafeInteger(entry.updatedAt)||entry.updatedAt>time)throw new Error('Sektorregister ungültig.');
            const validForMs=Math.min(30000-(time-entry.updatedAt),root.coopAuthority.teams[teamId].until-time);
            if(validForMs<=0)return null;
            return Object.freeze({...entry.payload,validForMs});
        }
    });
}
