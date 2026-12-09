import {test} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {createTeamSwapIdentity} from '../src/multiplayer/team-swap-identity.mjs';
import {createTeamHttpClient} from '../src/multiplayer/team-http-client.mjs';
async function setup(){
 let state={saveSlot:0,playerName:'Ada'},locked=true;
 const user={uid:'alice',getIdToken:async()=> 'alice'};
 const network={myId:'alice',sessionId:'AS',active:true,db:{},auth:{currentUser:user}};
 const identity=await createTeamSwapIdentity({network,getState:()=>state,isLocked:()=>locked,crypto:webcrypto});
 return {network,identity,get:()=>state,set:v=>state=v,lock:v=>locked=v};
}
test('Identität wird nur bei gesperrtem Wechsel auf denselben Charakter neu gebunden',async()=>{
 const f=await setup(),old=f.get(),prior=f.identity.getIdentity(),capture=f.identity.capture();
 f.lock(false);await assert.rejects(f.identity.install(()=>{f.set({...old});}),/Sperre/);f.identity.check();
 f.lock(true);await f.identity.install(()=>{f.set({...old,worldSeed:2});});
 assert.deepEqual(f.identity.getIdentity(),prior);assert.throws(capture,/Weltwechsel/);
 const outside={...f.get()};f.set(outside);assert.throws(()=>f.identity.check(),/Sitzung oder Charakter/);
});
test('Teilinstallation, veränderter Charakter und Sperrverlust invalidieren die Bindung',async()=>{
 for(const action of ['partial','character','unlocked','session']){
  const f=await setup();
  await assert.rejects(f.identity.install(()=>{
   const next={...f.get()};f.set(next);
   if(action==='partial')throw Error('Teilinstallation');
   if(action==='character')next.playerName='Mallory';
   if(action==='unlocked')f.lock(false);
   if(action==='session')f.network.sessionId='other';
  }));
  assert.throws(()=>f.identity.check(),/nicht verfügbar/);
 }
});
test('Aufruf vor Weltwechsel bleibt nach Neu-Bindung unbestätigt',async()=>{
 const f=await setup();let release;
 const http=createTeamHttpClient({network:f.network,identity:f.identity,fetcher:()=>new Promise(r=>{release=r;})});
 const pending=http.readActive('a'.repeat(32));await new Promise(r=>setImmediate(r));
 await f.identity.install(()=>f.set({...f.get(),worldSeed:2}));
 release({ok:true,text:async()=>'{"status":"active"}'});
 await assert.rejects(pending,/Weltwechsel/);f.identity.check();
});
test('Gleichzeitiger zweiter Wechsel und Bindungsprüfungen werden verweigert',async()=>{
 const f=await setup();let done;const promise=f.identity.install(()=>new Promise(resolve=>done=resolve));
 await assert.rejects(f.identity.install(()=>{}),/nicht verfügbar/);assert.throws(()=>f.identity.check(),/nicht verfügbar/);
 f.set({...f.get()});done();await promise;f.identity.check();
});
test('Erneuerte Firebase-User-Instanz mit derselben UID bricht den Weltwechsel nicht ab',async()=>{
 const f=await setup(),old=f.get();
 await f.identity.install(()=>{
  f.network.auth.currentUser={uid:'alice',getIdToken:async()=> 'alice-refreshed'};
  f.set({...old,worldSeed:42});
 });
 f.identity.check();
 await assert.rejects(f.identity.install(()=>{
  f.network.auth.currentUser={uid:'mallory',getIdToken:async()=> 'mallory'};
  f.set({...f.get(),worldSeed:43});
 }),/Identität bei Weltwechsel geändert \(.*authUid/);
});
