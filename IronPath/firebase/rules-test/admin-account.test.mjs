// Admin account tools against the exact file that would be published:
// ADMIN-ACCOUNT-RULES-TO-PUBLISH.json (the file the operator publishes).
// The operator gets the full character editor on top of the LIVE rules: roster
// listing, arbitrary XP, rename with reservation move, gender swap and V2
// skills - while the maintenance gate, the player name-claim flow, monotone XP
// and the immutable player gender stay exactly as published.
import {after,before,test} from 'node:test';
import assert from 'node:assert/strict';
import {initializeTestEnvironment,assertSucceeds} from '@firebase/rules-unit-testing';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {ref,get,set,update} from 'firebase/database';
import {characterNameKey} from '../../core/character-name.mjs';

const ADMIN='fKrII8AGsHPhKlrS3IWy0LXQ3cp1';
// Two clocks, like the original suite: JWT claims count in seconds, the
// maintenance gate and characterNames 'at' compare against request.time in ms.
const now=Math.floor(Date.now()/1000);
const clock=Date.now();
const authOptions={iat:now,auth_time:now-100,firebase:{sign_in_provider:'password',identities:{}}};
// The uid travels as the first authenticatedContext argument; mockUserToken in
// firebase v10 rejects a 'uid' claim inside the options (it wants 'sub').
const ALICE='beta-user';
const BETA='gamma-player';
// Claim keys are hex digests of the display name (characterNameKey), exactly
// what the game writes - the live rules reject any other shape.
const KEY_R=characterNameKey('Richtlinie');
const KEY_B=characterNameKey('BetaTest');
const KEY_NEW=characterNameKey('Brandneu');
const KEY_ADMIN_NEW=characterNameKey('Neuliche');
let env=null;
function testRulesetPath(relative){
 return fileURLToPath(new URL(relative,import.meta.url));
}
async function assertDenied(run){
 let outcome='allowed';
 try{
  await run();
 }catch(error){
  outcome=String(error?.message||error);
 }
 // Emulator messages vary: 'Permission denied', 'permission_denied', …
 assert.match(outcome,/permission[ _]denied/i,`denial expected, got: ${outcome}`);
}
// Emit a GitHub annotation on any failure: the CI job log lives on a host the
// sandbox cannot reach, annotations are the readable channel for diagnosis.
function annotate(title,error){
 const text=String(error&&error.stack||error).replace(/\r?\n/g,' | ');
 console.error(`::error title=${title}::${text}`);
}
function phase(name,...rest){
 const fn=rest[rest.length-1];
 if(typeof fn!=='function')return test(name,...rest);
 rest[rest.length-1]=async(...args)=>{
  try{return await fn(...args);}
  catch(error){annotate(name,error);throw error;}
 };
 return test(name,...rest);
}
const adminDb=()=>env.authenticatedContext(ADMIN,authOptions).database();
const playerDb=uid=>env.authenticatedContext(uid,authOptions).database();
const guestDb=()=>env.unauthenticatedContext().database();

async function seed(){
 await env.withSecurityRulesDisabled(async context=>{
  const db=context.database();
  await set(ref(db,'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:0});
  await set(ref(db,`players/${ALICE}`),{name:'Richtlinie',gender:'female',xp:3400,avatar:'g:f|face:f1|hair:crop'});
  await set(ref(db,`players/${BETA}`),{name:'BetaTest',gender:'male',xp:900,skills:'v2;assault;2;1;11000000000000',avatar:'g:m|face:m1|hair:buzz'});
  await set(ref(db,`characterNames/${KEY_R}`),{uid:ALICE,name:'Richtlinie',at:clock-2000});
  await set(ref(db,`characterNames/${KEY_B}`),{uid:BETA,name:'BetaTest',at:clock-2000});
 });
}

before(async()=>{
 try{
  env=await initializeTestEnvironment({
   projectId:'demo-ironpath',
   database:{host:'127.0.0.1',port:9000,rules:readFileSync(testRulesetPath('../ADMIN-ACCOUNT-RULES-TO-PUBLISH.json'),'utf8')},
  });
 }catch(error){annotate('admin-account env init',error);throw error;}
});
after(async()=>{if(env)await env.cleanup();});

phase('blocks unauthenticated maintenance control and requires format version1',{timeout:25000},async()=>{
 console.error('[phase] maintenance gate start');
 await seed();
 await assertDenied(()=>set(ref(guestDb(),'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:0}));
 await assertDenied(()=>set(ref(adminDb(),'_ironpathMaintenance'),{format:0,mode:'open',authAfterMs:0}));
 // The root write is transition-only: open→maintenance keeps authAfterMs, and
 // that is the one direct grant the published rule gives the operator.
 await assertSucceeds(set(ref(adminDb(),'_ironpathMaintenance'),{format:1,mode:'maintenance',authAfterMs:0}));
});

phase('keeps the published open-mode gate readable for everyone',{timeout:25000},async()=>{
 console.error('[phase] gate readable start');
 await seed();
 await assertSucceeds(get(ref(guestDb(),'_ironpathMaintenance')));
});

phase('lets the operator publish a maintenance transition and closes it for players',{timeout:25000},async()=>{
 console.error('[phase] transition start');
 await seed();
 await assertSucceeds(set(ref(adminDb(),'_ironpathMaintenance'),{format:1,mode:'maintenance',authAfterMs:0}));
 await assertDenied(()=>set(ref(playerDb(BETA),`players/${BETA}/xp`),100));
 await env.withSecurityRulesDisabled(context=>set(ref(context.database(),'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:0}));
});

phase('shows the maintenance state to everyone and keeps the roster admin-only',{timeout:25000},async()=>{
 console.error('[phase] roster read start');
 await seed();
 await assertSucceeds(get(ref(guestDb(),'_ironpathMaintenance/mode')));
 const snap=await assertSucceeds(get(ref(adminDb(),'players')));
 assert.ok(snap.exists(),'roster lists accounts');
 await assertDenied(()=>get(ref(playerDb(BETA),'players')));
 await assertSucceeds(get(ref(playerDb(BETA),`players/${BETA}`)));
});

phase('gives the operator any XP while players stay monotone',{timeout:25000},async()=>{
 console.error('[phase] xp start');
 await seed();
 const admin=adminDb();
 await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),120));
 await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),9999999));
 await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),0));
 const beta=playerDb(BETA);
 await assertSucceeds(set(ref(beta,`players/${BETA}/xp`),950));
 await assertDenied(()=>set(ref(beta,`players/${BETA}/xp`),900));
});

phase('lets owners rename themselves but never a foreign account',{timeout:25000},async()=>{
 console.error('[phase] name start');
 await seed();
 const beta=playerDb(BETA);
 // Live rule: the owner may move their own name when the friend-search key is
 // not published (the character-rename flow); foreign names stay closed.
 await assertSucceeds(set(ref(beta,`players/${BETA}/name`),'BetaTest2'));
 await assertDenied(()=>set(ref(beta,`players/${ALICE}/name`),'Hacked'));
 const admin=adminDb();
 await assertSucceeds(set(ref(admin,`players/${BETA}/name`),'BetaNeu'));
 await assertSucceeds(set(ref(admin,`players/${ALICE}/name`),'Richtlinie'));
});

phase('keeps the gender immutable for players and swappable by the operator',{timeout:25000},async()=>{
 console.error('[phase] gender start');
 await seed();
 const beta=playerDb(BETA);
 await assertDenied(()=>set(ref(beta,`players/${BETA}/gender`),'female'));
 await assertSucceeds(update(ref(beta,`players/${BETA}`),{gender:'male'}));
 const admin=adminDb();
 await assertSucceeds(update(ref(admin,`players/${BETA}`),{gender:'female',avatar:'g:f|face:f1|hair:crop'}));
 await assertDenied(()=>set(ref(admin,`players/${BETA}/gender`),'sonstiges'));
});

phase('writes operator skills in the V2 format and rejects broken strings',{timeout:25000},async()=>{
 console.error('[phase] skills start');
 await seed();
 const admin=adminDb();
 await assertSucceeds(set(ref(admin,`players/${BETA}/skills`),'v2;medic;3;0;00110000000000'));
 await assertDenied(()=>set(ref(admin,`players/${BETA}/skills`),'v2;medic;9;0;00110000000000'));
 const beta=playerDb(BETA);
 await assertSucceeds(set(ref(beta,`players/${BETA}/skills`),'v2;recon;1;0;10000000000000'));
 await assertDenied(()=>set(ref(beta,`players/${BETA}/skills`),'v2;recon;1;0;1000000000000X'));
});

phase('lets players read their own account but never a foreign one',{timeout:25000},async()=>{
 console.error('[phase] own/foreign start');
 await seed();
 const beta=playerDb(BETA);
 await assertSucceeds(get(ref(beta,`players/${BETA}`)));
 await assertDenied(()=>get(ref(beta,`players/${ALICE}`)));
});

phase('keeps the live name-claim flow readable and writable for players',{timeout:25000},async()=>{
 console.error('[phase] claim flow start');
 await seed();
 const beta=playerDb(BETA);
 await assertSucceeds(get(ref(beta,`characterNames/${KEY_R}`)));
 await assertSucceeds(set(ref(beta,`characterNames/${KEY_NEW}`),{uid:BETA,name:'Brandneu',at:clock}));
 await assertDenied(()=>update(ref(beta,`characterNames/${KEY_R}`),{uid:BETA}));
 await assertDenied(()=>update(ref(beta,`characterNames/${KEY_B}`),{uid:ALICE,name:'Gestohlen',at:clock}));
 await assertSucceeds(update(ref(beta,`characterNames/${KEY_B}`),{uid:BETA,name:'BetaTest',at:clock}));
});

phase('lets the operator rename a reservation and release the old key',{timeout:25000},async()=>{
 console.error('[phase] operator rename start');
 await seed();
 const admin=adminDb();
 await assertSucceeds(update(ref(admin,`characterNames/${KEY_R}`),{uid:ALICE,name:'Richtlinie',at:clock}));
 await assertDenied(()=>set(ref(admin,`characterNames/${KEY_R}`),{uid:ALICE}));
 await assertSucceeds(set(ref(admin,`players/${ALICE}/name`),'Neuliche'));
 await assertSucceeds(set(ref(admin,`characterNames/${KEY_ADMIN_NEW}`),{uid:ALICE,name:'Neuliche',at:clock}));
 await assertSucceeds(set(ref(admin,`characterNames/${KEY_R}`),null));
});
