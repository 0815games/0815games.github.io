// NUR LABOR. Lokale zwei-Phasen-Sektormontage unter externen Sperren. Die
// callbacks für Snapshot, Fingerprint, Identität und Sperren sind nicht
// vertrauenswürdig, Reads nicht atomar und kein Altclient wird geschützt.
// Erfolg hält die Sperren bewusst weiter; kein Save- oder Gameplay-Release.
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const copy=x=>JSON.parse(JSON.stringify(x));
const stable=x=>Array.isArray(x)?'['+x.map(stable).join(',')+']':obj(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}':JSON.stringify(x);
const same=(a,b)=>a&&b&&['id','revision','teamUntil','mapDigest'].every(k=>a[k]===b[k]);
export function createTeamSectorHandoff({travel,ready,isProtected,isCurrent,prepareTarget,fingerprint,installTarget,getTarget}){
 if(!travel||typeof travel.read!=='function'||!ready||['prepare','installed','readOwn','readOther'].some(k=>typeof ready[k]!=='function')||
  [isProtected,isCurrent,prepareTarget,fingerprint,installTarget,getTarget].some(f=>typeof f!=='function'))throw Error('Sektorwechsel unvollständig.');
 let phase='new',proposal=null,target=null,digest=null;
 const check=()=>{if(isProtected()!==true||isCurrent()!==true)throw Error('Sektorwechsel nicht geschützt.');};
 const decision=async()=>{check();const value=await travel.read();check();
  if(!value||value.status!=='accepted'||(proposal&&stable(value)!==stable(proposal)))throw Error('Sektorentscheidung nicht bestätigt.');return value;};
 const verify=async()=>{check();const current=getTarget();if(!obj(current)||stable(current)!==stable(target))throw Error('Sektorinstallation nicht bestätigt.');const actual=await fingerprint(copy(current));check();if(stable(getTarget())!==stable(target)||actual!==digest)throw Error('Sektorinstallation nicht bestätigt.');};
 return Object.freeze({
  getPhase:()=>phase,
  async prepare(){
   if(phase!=='new')throw Error('Sektorwechsel bereits gestartet.');phase='preparing';
   try{
    proposal=copy(await decision());const snapshot=await prepareTarget(copy(proposal));check();
    if(!obj(snapshot)||snapshot.sector?.x!==proposal.toX||snapshot.sector?.y!==proposal.toY)throw Error('Zielsektor ungültig.');
    target=copy(snapshot);digest=await fingerprint(copy(target));check();if(typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest))throw Error('Sektordigest ungültig.');
    await decision();const own=await ready.prepare(copy(proposal),digest);check();
    if(!own||own.status!=='ready')throw Error('Frühere Installation benötigt Wiederherstellung.');
    await decision();phase='prepared';
    return Object.freeze({status:'prepared',id:proposal.id,mapDigest:digest});
   }catch(e){phase='failed';throw e;}
  },
  async install(){
   if(phase!=='prepared')throw Error('Sektor noch nicht vorbereitet.');phase='checking';
   try{
    await decision();const own=await ready.readOwn();check();const peer=await ready.readOther();check();
    const expected={id:proposal.id,revision:proposal.revision,teamUntil:proposal.teamUntil,mapDigest:digest};
    if(!same(own,expected)||!same(peer,expected)||!['ready','installed'].includes(own.status)||!['ready','installed'].includes(peer.status))
     throw Error('Partner hat denselben Sektor noch nicht vorbereitet.');
    await decision();phase='installing';await installTarget(copy(target));check();await verify();
    await decision();await ready.installed(copy(proposal),digest);check();await verify();await decision();phase='target-locked';
    return Object.freeze({status:'target-locked',id:proposal.id,mapDigest:digest});
   }catch(e){phase='failed';throw e;}
  },
  async confirmPeer(){
   if(phase!=='target-locked')throw Error('Sektorinstallation nicht verfügbar.');
   try{
    await decision();await verify();const own=await ready.readOwn();check();const peer=await ready.readOther();check();await verify();await decision();
    const expected={id:proposal.id,revision:proposal.revision,teamUntil:proposal.teamUntil,mapDigest:digest};
    if(!same(own,expected)||!same(peer,expected)||own.status!=='installed'||peer.status!=='installed')return false;
    return true; // Anzeigehinweis, kein Freigabebeweis.
   }catch(e){phase='failed';throw e;}
  }
 });
}
