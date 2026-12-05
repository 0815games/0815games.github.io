// LABOR-Koordination, nicht vom Spiel gestartet. Kein Release von Sperren:
// Ein clientgeschriebener Marker beweist weder sichere Geräteexklusivität noch
// persistierte Welt-/Heimatspeicher. Recovery nach Teilmontage bleibt offen.
import {createTeamSectorHandoff} from './team-sector-handoff.mjs';
import {prepareTeamTargetSector,createTeamSectorGameAdapter} from './team-sector-game-adapter.mjs';
import {createTeamSectorTargetClient,fingerprintTeamTarget} from './team-sector-target-client.mjs';
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const eq=(a,b)=>a&&b&&['id','revision','teamUntil','mapDigest'].every(k=>a[k]===b[k]);
export function createTeamSectorTransition({network,getState,game,other,host,until,travel,ready,serverNow,isCurrent,
 acquireLocks,isProtected,redraw,worldGen,crypto=globalThis.crypto}){
 if(!network||typeof getState!=='function'||game?.state!==getState()||!travel||typeof travel.read!=='function'||
  !ready||['readOwn','readOther','prepare','installed'].some(k=>typeof ready[k]!=='function')||
  [serverNow,isCurrent,acquireLocks,isProtected,redraw].some(f=>typeof f!=='function'))throw Error('Sektorablauf nicht bereit.');
 let phase='new',error=null,flow=null,prepared=null,proposal=null,busy=false,target=null;
 const check=()=>{if(isCurrent()!==true||isProtected()!==true||game.state!==getState())throw Error('Sektorablauf nicht geschützt.');};
 const run=async fn=>{if(busy)throw Error('Sektorablauf bereits beschäftigt.');busy=true;try{return await fn();}catch(e){error=e;phase='failed';throw e;}finally{busy=false;}};
 return Object.freeze({
  getPhase:()=>phase,getError:()=>error,
  async prepare(){return run(async()=>{
   if(!['new','waiting-target'].includes(phase))throw Error('Sektorablauf bereits gestartet.');
   if(phase==='new'){
    phase='locking';
    // Partial acquisition never unlocks; the caller must keep all locks.
    await acquireLocks();check();proposal=await travel.read();check();
    if(!proposal||proposal.status!=='accepted')throw Error('Sektorentscheidung nicht bestätigt.');
    target=createTeamSectorTargetClient({network,getState,other,host,until,travel,isProtected,serverNow});
    if(network.myId===host){await target.publish(prepareTeamTargetSector({game,worldGen,proposal,isProtected,isCurrent}));check();}
   }
   check();const before=await travel.read();check();
   if(stable(before)!==stable(proposal))throw Error('Sektorentscheidung geändert.');
   const snapshot=await target.tryLoad();check();
   if(snapshot===null){phase='waiting-target';return Object.freeze({status:'waiting-target'});}
   const after=await travel.read();check();if(stable(after)!==stable(proposal))throw Error('Sektorentscheidung geändert.');
   const adapter=createTeamSectorGameAdapter({game,isProtected,isCurrent,redraw});
   flow=createTeamSectorHandoff({travel,ready,isProtected,isCurrent,
    prepareTarget:async p=>{if(stable(p)!==stable(proposal))throw Error('Sektorentscheidung geändert.');return adapter.prepare(p,snapshot);},
    fingerprint:x=>fingerprintTeamTarget(x,crypto),installTarget:x=>adapter.install(x),getTarget:()=>adapter.getTarget()});
   prepared=await flow.prepare();check();phase='prepared';return prepared;
  });},
  async installWhenReady(){return run(async()=>{
   if(phase!=='prepared')throw Error('Sektorablauf nicht vorbereitet.');check();
   const own=await ready.readOwn();check();const peer=await ready.readOther();check();
   const expected={id:prepared.id,revision:proposal.revision,teamUntil:proposal.teamUntil,mapDigest:prepared.mapDigest};
   if(!eq(own,expected)||own.status!=='ready')throw Error('Eigene Vorbereitung nicht bestätigt.');
   if(!peer)return false;
   if(!eq(peer,expected)||!['ready','installed'].includes(peer.status))throw Error('Partnerkarte widerspricht Vorbereitung.');
   await flow.install();check();phase='target-locked';return true;
  });},
  async confirmPeer(){return run(async()=>{
   if(phase!=='target-locked')throw Error('Zielsektor nicht installiert.');check();const result=await flow.confirmPeer();check();return result;
  });}
 });
}
