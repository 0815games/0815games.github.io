// Account-Rules für das Admin-Konto (ADMIN-ACCOUNT-RULES-TO-PUBLISH.json):
// the maintenance gate, the operator's full character editor (roster listing,
// gender swap, skills, rename) and the LIVE player rules kept intact - the
// name-index claim flow, monotone XP and the immutable player gender.
import {after,before,describe,it} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {assertSucceeds,assertDenied} from 'firebase/testing';
import {ref,get,set,update} from 'firebase/database';

const ADMIN='fKrII8AGsHPhKlrS3IWy0LXQ3cp1';
const now=Date.now();
const authOptions={iat:now,auth_time:now-100,firebase:{sign_in_provider:'password',identities:{}}};
const adminOptions={...authOptions,uid:ADMIN,email:'admin@example.test'};
const testRulesetPath=file=>new URL(`../${file}`,import.meta.url);

let env;
const adminDb=()=>env.authenticatedContext(ADMIN,adminOptions).database();
const playerDb=uid=>env.authenticatedContext(uid,authOptions).database();
const guestDb=()=>env.unauthenticatedContext().database();

describe('maintenance control',()=>{
 before(async()=>{
  env=await initializeTestEnvironment({
   projectId:'demo-ironpath',
   database:{host:'127.0.0.1',port:9000,rules:readFileSync(testRulesetPath('ADMIN-ACCOUNT-RULES-TO-PUBLISH.json'),'utf8')},
  });
 });
 after(async()=>{await env?.cleanup();});

 it('blocks unauthenticated maintenance control and requires format version1',{timeout:25000},async()=>{
  const db=guestDb();
  await assertDenied(set(ref(db,'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:0}));
  await assertDenied(set(ref(adminDb(),'_ironpathMaintenance'),{format:0,mode:'open',authAfterMs:0}));
  await assertSucceeds(set(ref(adminDb(),'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:now-1000}));
 });

 it('keeps the published open-mode gate readable',{timeout:25000},async()=>{
  await assertSucceeds(get(ref(guestDb(),'_ironpathMaintenance')));
 });

 it('lets the operator publish a maintenance transition and closes it for players',{timeout:25000},async()=>{
  const admin=adminDb();
  await assertSucceeds(set(ref(admin,'_ironpathMaintenance/maintenance'),{format:1,mode:'maintenance',authAfterMs:now-1000}));
  await assertSucceeds(set(ref(admin,'_ironpathMaintenance/open'),{format:1,mode:'open',authAfterMs:now+600000}));
  await assertDenied(set(ref(playerDb('beta-user'),'players/beta-user/xp'),100));
 });

 it('shows the maintenance state to everyone and keeps admin access',{timeout:25000},async()=>{
  await assertSucceeds(get(ref(guestDb(),'_ironpathMaintenance/mode')));
  await assertSucceeds(set(ref(adminDb(),'_ironpathMaintenance/open'),{format:1,mode:'open',authAfterMs:now}));
  await assertSucceeds(get(ref(adminDb(),'players')));
 });
});

describe('operator character editor',()=>{
 const ALICE='beta-user';
 const BETA='gamma-player';
 before(async()=>{
  env=await initializeTestEnvironment({
   projectId:'demo-ironpath',
   database:{host:'127.0.0.1',port:9000,rules:readFileSync(testRulesetPath('ADMIN-ACCOUNT-RULES-TO-PUBLISH.json'),'utf8')},
  });
  await env.withSecurityRulesDisabled(async(context)=>{
   const db=context.database();
   await set(ref(db,'_ironpathMaintenance'),{format:1,mode:'open',authAfterMs:now-1000});
   await set(ref(db,`players/${ALICE}`),{name:'Richtlinie',gender:'female',xp:3400,avatar:'g:f|face:f1|hair:crop'});
   await set(ref(db,`players/${BETA}`),{name:'BetaTest',gender:'male',xp:900,skills:'v2;assault;2;1;11000000000000',avatar:'g:m|face:m1|hair:buzz'});
   await set(ref(db,'characterNames/richtlinie'),{uid:ALICE,name:'Richtlinie',at:now-2000});
   await set(ref(db,'characterNames/betatest'),{uid:BETA,name:'BetaTest',at:now-2000});
  });
 });
 after(async()=>{await env?.cleanup();});

 it('lets the operator list every account while players cannot',{timeout:25000},async()=>{
  const snap=await assertSucceeds(get(ref(adminDb(),'players')));
  assert.ok(snap.exists(),'roster lists accounts');
  await assertDenied(get(ref(playerDb(BETA),'players')));
  await assertSucceeds(get(ref(playerDb(BETA),`players/${BETA}`)));
 });

 it('gives the operator any XP while players stay monotone',{timeout:25000},async()=>{
  const admin=adminDb();
  await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),120));
  await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),9999999));
  await assertSucceeds(set(ref(admin,`players/${ALICE}/xp`),0));
  const beta=playerDb(BETA);
  await assertSucceeds(set(ref(beta,`players/${BETA}/xp`),950));
  await assertDenied(set(ref(beta,`players/${BETA}/xp`),900));
 });

 it('keeps names immutable for players but movable for the operator',{timeout:25000},async()=>{
  await assertDenied(set(ref(playerDb(BETA),`players/${BETA}/name`),'BetaTest2'));
  const admin=adminDb();
  await assertSucceeds(set(ref(admin,`players/${BETA}/name`),'BetaNeu'));
  await assertSucceeds(set(ref(admin,`players/${ALICE}/name`),'Richtlinie'));
 });

 it('keeps the gender immutable for players and swappable by the operator',{timeout:25000},async()=>{
  const beta=playerDb(BETA);
  await assertDenied(set(ref(beta,`players/${BETA}/gender`),'female'));
  await assertSucceeds(update(ref(beta,`players/${BETA}`),{gender:'male'}));
  const admin=adminDb();
  await assertSucceeds(update(ref(admin,`players/${BETA}`),{gender:'female',avatar:'g:f|face:f1|hair:crop'}));
  await assertDenied(set(ref(admin,`players/${BETA}/gender`),'sonstiges'));
 });

 it('writes operator skills in the V2 format and rejects broken strings',{timeout:25000},async()=>{
  const admin=adminDb();
  await assertSucceeds(set(ref(admin,`players/${BETA}/skills`),'v2;medic;3;0;00110000000000'));
  await assertDenied(set(ref(admin,`players/${BETA}/skills`),'v2;medic;9;0;00110000000000'));
  const beta=playerDb(BETA);
  await assertSucceeds(set(ref(beta,`players/${BETA}/skills`),'v2;recon;1;0;10000000000000'));
  await assertDenied(set(ref(beta,`players/${BETA}/skills`),'v2;recon;1;0;1000000000000X'));
 });

 it('lets players read their own account but never a foreign one',{timeout:25000},async()=>{
  const beta=playerDb(BETA);
  await assertSucceeds(get(ref(beta,`players/${BETA}`)));
  await assertDenied(get(ref(beta,`players/${ALICE}`)));
 });

 it('keeps the live name-claim flow readable and writable for players',{timeout:25000},async()=>{
  const beta=playerDb(BETA);
  await assertSucceeds(get(ref(beta,'characterNames/richtlinie')));
  await assertSucceeds(set(ref(beta,'characterNames/brandneu'),{uid:BETA,name:'Brandneu',at:now}));
  await assertDenied(update(ref(beta,'characterNames/richtlinie'),{uid:BETA}));
  await assertDenied(update(ref(beta,'characterNames/betatest'),{uid:ALICE,name:'Gestohlen',at:now}));
  await assertSucceeds(update(ref(beta,'characterNames/betatest'),{uid:BETA,name:'BetaTest',at:now}));
 });

 it('lets the operator rename a reservation and release the old key',{timeout:25000},async()=>{
  const admin=adminDb();
  await assertSucceeds(update(ref(admin,'characterNames/richtlinie'),{uid:ALICE,name:'Richtlinie',at:now}));
  await assertDenied(set(ref(admin,'characterNames/richtlinie'),{uid:ALICE}));
  await assertSucceeds(update(ref(admin,`players/${ALICE}/name`),'Neuliche'));
  await assertSucceeds(update(ref(admin,'characterNames/neuliche'),{uid:ALICE,name:'Neuliche',at:now}));
  await assertSucceeds(set(ref(admin,'characterNames/richtlinie'),null));
 });
});
