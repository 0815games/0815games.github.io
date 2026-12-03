import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GuestTransition} from '../src/multiplayer/guest-transition.mjs';
const home=()=>({saveSlot:0,playerName:'Ada',worldSeed:1,sector:{x:1},player:{x:2},xp:0,isGameOver:false});
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject};};
function setup(overrides={}) {
 let state=home(), current=true; const events=[], writes=[];
 const adapter={
  acquire:async()=>{events.push('lock');return {};},
  release:async(_,mode)=>{events.push(`release:${mode}`);},
  getState:()=>state,
  installGuest:async(host,snapshot)=>{events.push('guest');state={...snapshot,worldSeed:host.seed,sector:{x:9},player:{x:9}};},
  installHome:async(s)=>{events.push('home');state=s;},
  flush:async()=>{events.push('flush');},
  write:async(s)=>{events.push('write');writes.push(structuredClone(s));},
  isCurrent:()=>current,
  ...overrides
 };
 return {transition:new GuestTransition(adapter),events,writes,getState:()=>state,setState:s=>state=s,setCurrent:v=>current=v};
}
test('Wechsel und Rückkehr warten auf Sperre und Heimat-Cloudspeicherung',async()=>{
 const x=setup(); await x.transition.enter({seed:2});
 assert.deepEqual(x.events,['lock','flush','write','guest','release:guest']);
 x.getState().xp=3; await x.transition.checkpoint(); x.getState().xp=4;
 await x.transition.leave();
 assert.deepEqual(x.events.slice(-4),['lock','write','home','release:home']);
 assert.equal(x.getState().worldSeed,1); assert.equal(x.getState().xp,4);
 assert.ok(x.writes.every(s=>s.worldSeed===1)); assert.equal(x.transition.phase,'closed');
});
test('Paralleler Ein- und Austritt sind ausgeschlossen',async()=>{
 const block=deferred(); const x=setup({acquire:()=>block.promise});
 const entering=x.transition.enter({seed:2});
 await assert.rejects(x.transition.enter({seed:3}),/bereits gestartet/);
 await assert.rejects(x.transition.leave(),/nicht aktiv/);
 block.resolve({}); await entering; assert.equal(x.transition.phase,'active');
});
test('Teilweise Installation und Schreibfehler bleiben gesperrt',async()=>{
 let released=0;
 const x=setup({installGuest:async()=>{throw Error('Installation');},release:async()=>released++});
 await assert.rejects(x.transition.enter({seed:2}),/Installation/);
 assert.equal(x.transition.phase,'failed'); assert.ok(x.transition.lock); assert.equal(released,0);
 const y=setup(); await y.transition.enter({seed:2}); y.setCurrent(false);
 await assert.rejects(y.transition.leave(),/Sitzung geändert/);
 assert.equal(y.transition.phase,'failed'); assert.ok(y.transition.lock);
 assert.equal(y.events.includes('release:home'),false);
});
test('Fehlende Sperre und fehlgeschlagene Freigabe verhindern Erfolg',async()=>{
 const x=setup({acquire:async()=>null}); await assert.rejects(x.transition.enter({seed:2}),/sperre fehlt/i);
 assert.equal(x.events.includes('write'),false);
 const y=setup({release:async()=>{throw Error('Sperre');}});
 await assert.rejects(y.transition.enter({seed:2}),/Sperre/);
 assert.equal(y.transition.phase,'failed'); assert.ok(y.transition.lock);
});

test('Hostwelt wird erst nach bestätigter eigener Speicherung installiert',async()=>{
 const pending=deferred(); let saves=0;
 const x=setup({write:()=>{saves++;return pending.promise;}});
 const entering=x.transition.enter({seed:2});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(saves,1); assert.equal(x.events.includes('guest'),false);
 pending.reject(Error('offline')); await assert.rejects(entering,/offline/);
 assert.equal(x.events.includes('guest'),false); assert.equal(x.events.includes('release:guest'),false);
 assert.ok(x.transition.lock);
});

test('Rückkehr wartet auf ausstehenden Checkpoint und sperrt weitere Aktionen',async()=>{
 const pending=deferred(), writes=[]; let count=0;
 const x=setup({write:async s=>{writes.push(structuredClone(s));if(++count===2) await pending.promise;}});
 await x.transition.enter({seed:2}); x.getState().xp=1; const checkpoint=x.transition.checkpoint();
 x.getState().xp=2; const leaving=x.transition.leave();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(x.events.includes('home'),false);
 assert.throws(()=>x.transition.checkpoint(),/nicht aktiv/);
 pending.resolve(); await Promise.all([checkpoint,leaving]);
 assert.deepEqual(writes.map(s=>s.xp),[0,1,2]);
 assert.equal(x.getState().xp,2); assert.equal(x.getState().worldSeed,1);
});

test('Savebrücke vor Eingabefreigabe aktivieren; paralleles Verlassen abweisen',async()=>{
 const block=deferred(), events=[]; let t;
 const bridge={attach(candidate){events.push('attach');assert.equal(candidate.phase,'active');return {};},detach(){events.push('detach');}};
 t=new GuestTransition({acquire:async()=>({}),release:async(_,mode)=>{events.push(`release:${mode}`);if(mode==='guest') await block.promise;},
  getState:home,installGuest:async()=>{},installHome:async()=>{},flush:async()=>{},write:async()=>{},isCurrent:()=>true,saveBridge:bridge});
 const entering=t.enter({}); await new Promise(resolve=>setImmediate(resolve)); assert.deepEqual(events,['attach','release:guest']);
 await assert.rejects(t.leave(),/nicht aktiv/); block.resolve(); await entering; await t.leave();
 assert.deepEqual(events,['attach','release:guest','detach','release:home']);
});

test('Savefehler während Freigabe friert nach Freigabe erneut ein',async()=>{
 const release=deferred(), write=deferred(); let count=0, quarantined=0, t;
 const bridge={attach(){return {};},detach(){}};
 t=new GuestTransition({acquire:async()=>({}),release:async()=>release.promise,quarantine:()=>{quarantined++;return {};},
  getState:home,installGuest:async()=>{},installHome:async()=>{},flush:async()=>{},
  write:()=>++count===1?Promise.resolve():write.promise,isCurrent:()=>true,saveBridge:bridge});
 const entering=t.enter({}); await new Promise(resolve=>setImmediate(resolve)); const p=t.checkpoint(); const rejected=assert.rejects(p,/offline/);
 write.reject(Error('offline')); await rejected; release.resolve();
 await assert.rejects(entering,/während der Freigabe/); assert.equal(quarantined,1); assert.equal(t.phase,'failed'); assert.ok(t.lock);
});

test('Hängender Checkpoint sperrt Eingaben; Recovery wartet auf den tatsächlich beendeten alten Write',async()=>{
 const hanging=deferred(), timers=[], writes=[], events=[]; let count=0, state=home();
 const t=new GuestTransition({acquire:async()=>({}),release:async(_,mode)=>events.push(`release:${mode}`),
  quarantine:()=>{events.push('quarantine');return {};},getState:()=>state,installGuest:async(host,s)=>{state={...s,worldSeed:host.seed};},
  installHome:async s=>{state=s;},flush:async()=>{},isCurrent:()=>true,
  write:async s=>{writes.push(structuredClone(s));if(++count===2) await hanging.promise;},
  checkpointTimeoutMs:20,setTimer:fn=>{timers.push(fn);return timers.length;},clearTimer:()=>{}});
 await t.enter({seed:2}); state.xp=10;
 const checkpoint=t.checkpoint(); const timed=assert.rejects(checkpoint,/dauert zu lange/);
 await new Promise(resolve=>setImmediate(resolve)); timers[0](); await timed;
 assert.equal(t.phase,'failed'); assert.deepEqual(events,['release:guest','quarantine']);
 state.xp=11; let finished=false; const recovery=t.recover().then(()=>{finished=true;});
 await new Promise(resolve=>setImmediate(resolve)); assert.equal(finished,false); assert.equal(writes.length,2);
 hanging.resolve(); await recovery;
 assert.deepEqual(writes.map(s=>s.xp),[0,10,11]); assert.ok(writes.every(s=>s.worldSeed===1));
 assert.equal(state.worldSeed,1);assert.equal(state.xp,11);assert.equal(t.phase,'closed');
});
test('Ungültiges Zeitlimit verhindert Einrichtung',()=>{
 assert.throws(()=>new GuestTransition({acquire:()=>{},release:()=>{},getState:()=>{},installGuest:()=>{},installHome:()=>{},
  flush:()=>{},write:()=>{},isCurrent:()=>{},checkpointTimeoutMs:0}),/Unvollständig/);
});

test('Eintritts-Recovery ist exklusiv und wartet auf den echten Abschluss der Heimatinstallation',async()=>{
 const pending=deferred();let installs=0,releaseCount=0,checks=0;
 let x;x=setup({installHome:async state=>{installs++;await pending.promise;x.setState(state);},release:async()=>{releaseCount++;}});
 await assert.rejects(x.transition.enter({seed:2},async()=>++checks===1),/Truppprüfung/);
 const restoring=x.transition.restoreFailedEntry();
 await assert.rejects(x.transition.restoreFailedEntry(),/nicht wiederherstellbar/);
 assert.equal(installs,1);assert.equal(x.transition.phase,'restoring-entry');assert.equal(releaseCount,0);
 pending.resolve();await restoring;assert.equal(x.transition.phase,'home-locked');assert.equal(releaseCount,0);
});

test('Fehler bei Heimatinstallation lässt Rückholversuch unter Sperre wiederholen',async()=>{
 let attempts=0,checks=0;
 let x;x=setup({installHome:async state=>{if(++attempts===1)throw Error('render');x.setState(state);}});
 await assert.rejects(x.transition.enter({seed:2},async()=>++checks===1),/Truppprüfung/);
 await assert.rejects(x.transition.restoreFailedEntry(),/render/);
 assert.equal(x.transition.phase,'failed');assert.ok(x.transition.lock);
 await x.transition.restoreFailedEntry();assert.equal(attempts,2);assert.equal(x.transition.phase,'home-locked');
 assert.equal(x.events.includes('release:home'),false);
});
test('Unvollständige oder nachträglich veränderte Heimatinstallation verhindert Rückkehrfreigabe',async()=>{
 for(const mode of ['noop','mutate']){
  let x;x=setup({installHome:async state=>{if(mode==='mutate'){state.xp=999;x.setState(state);}}});
  await x.transition.enter({seed:2});x.getState().xp=4;
  await assert.rejects(x.transition.leave(),/Heimatinstallation nicht bestätigt/);
  assert.ok(x.transition.lock);assert.equal(x.transition.phase,'failed');assert.equal(x.events.includes('release:home'),false);
 }
});
test('Recovery prüft bestätigte Heimatinstallation vor jeder Freigabe',async()=>{
 let x,fail=false;x=setup({write:async()=>{if(fail)throw Error('offline');},quarantine:()=>({}),installHome:async()=>{}});
 await x.transition.enter({seed:2});fail=true;await assert.rejects(x.transition.checkpoint(),/offline/);fail=false;
 await assert.rejects(x.transition.recover(),/Heimatinstallation nicht bestätigt/);assert.equal(x.transition.phase,'failed');
 assert.ok(x.transition.lock);assert.equal(x.events.includes('release:home'),false);
});
test('Eintrittsabbruch bestätigt die tatsächlich installierte Heimat und bleibt bei Abweichung gesperrt',async()=>{
 let checks=0;const x=setup({installHome:async()=>{}});
 await assert.rejects(x.transition.enter({seed:2},async()=>++checks===1),/Truppprüfung/);
 await assert.rejects(x.transition.restoreFailedEntry(),/Heimatinstallation nicht bestätigt/);
 assert.equal(x.transition.phase,'failed');assert.ok(x.transition.lock);assert.equal(x.events.includes('release:home'),false);
});
