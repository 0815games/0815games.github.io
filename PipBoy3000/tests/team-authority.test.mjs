import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyTeamOperation as apply,assertActiveTeam as access} from '../src/multiplayer/team-authority.mjs';
const now=200000, actor=uid=>({uid,session:uid+'S'});
const root=()=>({sessions:{a:{id:'aS'},b:{id:'bS'},c:{id:'cS'}},
 players:Object.fromEntries(['a','b','c'].map(uid=>[uid,{_session:uid+'S',lastSeen:now-1,name:uid.toUpperCase(),sector:{x:1,y:2}}])),
 saves:Object.fromEntries(['a','b','c'].map(uid=>[uid,{0:{playerName:uid.toUpperCase()}}])),
 experimentalFriendPairs:{a:{b:{status:'accepted'},c:{status:'accepted'}}},
 experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:now+60000},c:{status:'accepted',sender:'a',expiresAt:now+60000}}},
 other:{untouched:true}});
const create=(r,id='T',guest='b')=>apply(r,{action:'create',id,guest,slot:0,name:'A'},actor('a'),now);
const join=(r,id='T')=>apply(r,{action:'join',id,slot:0,name:'B'},actor('b'),now);

test('Atomarer Vorschlag reserviert beide Accounts, erst Gastbestätigung aktiviert',()=>{
 const r=root(), one=create(r); assert.equal(r.coopAuthority,undefined); assert.deepEqual(one.other,r.other);
 assert.deepEqual(one.coopAuthority.byAccount,{a:'T',b:'T'});
 assert.throws(()=>access(one,'T',actor('a'),now),/nicht aktiv/);
 const two=join(one); assert.deepEqual(access(two,'T',actor('a'),now),{id:'T',host:'a',guest:'b'});
 assert.deepEqual(access(two,'T',actor('b'),now),{id:'T',host:'a',guest:'b'});
 assert.throws(()=>access(two,'T',actor('c'),now),/nicht aktiv/);
});
test('Bei Transaktions-Retry gewinnt nur einer der gleichzeitig vorgeschlagenen Trupps',()=>{
 const original=root(); const first=create(original,'T','b'), concurrent=create(original,'U','c');
 assert.equal(concurrent.coopAuthority.byAccount.a,'U');
 assert.throws(()=>create(first,'U','c'),/bereits im Trupp/);
 assert.equal(first.coopAuthority.byAccount.a,'T'); assert.equal(first.coopAuthority.byAccount.c,undefined);
});
test('Verlassen entfernt beide Bindungen; Fremde und verdrängte Sitzungen dürfen nicht verlassen',()=>{
 const active=join(create(root()));
 assert.throws(()=>apply(active,{action:'leave',id:'T'},actor('c'),now),/Kein Truppmitglied/);
 const taken=structuredClone(active); taken.sessions.b.id='bNew';
 assert.throws(()=>apply(taken,{action:'leave',id:'T'},actor('b'),now),/Sitzung ungültig/);
 const released=apply(active,{action:'leave',id:'T'},actor('b'),now);
 assert.deepEqual(released.coopAuthority,{teams:{},byAccount:{},usedIds:{T:true}}); assert.equal(active.coopAuthority.teams.T.state,'active');
});
test('Abgelaufene Bindungen atomar räumen, inkonsistente Daten verweigern',()=>{
 const old=create(root()); const future=now+60001;
 old.players.a.lastSeen=future-1;old.players.c.lastSeen=future-1;old.experimentalInvitations.a.c.expiresAt=future+60000;
 const next=apply(old,{action:'create',id:'U',guest:'c',slot:0,name:'A'},actor('a'),future);
 assert.deepEqual(next.coopAuthority.byAccount,{a:'U',c:'U'}); assert.equal(next.coopAuthority.teams.T,undefined);
 const broken=create(root()); delete broken.coopAuthority.byAccount.b;
 assert.throws(()=>apply(broken,{action:'leave',id:'T'},actor('a'),now),/Inkonsistente/);
});
test('Widerruf, Ablauf, Präsenz-, Sitzungs- und Charakterwechsel sperren Aktionen',()=>{
 const active=join(create(root()));
 const mutations=[r=>r.experimentalFriendPairs.a.b.status='removed',r=>r.experimentalInvitations.a.b.status='ended',
  r=>r.sessions.b.id='new',r=>r.players.b.lastSeen=1,r=>r.saves.a[0]._deleted=true,
  r=>r.players.b.name='Other'];
 for (const mutate of mutations) {const r=structuredClone(active);mutate(r);assert.throws(()=>access(r,'T',actor('a'),now));}
 assert.throws(()=>access(active,'T',actor('a'),now+60000),/nicht aktiv/);
 const waiting=create(root());waiting.sessions.a.id='new';assert.throws(()=>join(waiting),/Sitzung ungültig/);
});
test('Nur Gastgeber mit bestätigter Einladung kann eröffnen; Parameter fail-closed',()=>{
 const r=root(); r.experimentalInvitations.a.b.sender='b'; assert.throws(()=>create(r),/Einladung/);
 assert.throws(()=>apply(root(),{action:'create',id:'__proto__',guest:'b',slot:0,name:'A'},actor('a'),now));
 assert.throws(()=>apply(root(),{action:'create',id:'T',guest:'a',slot:0,name:'A'},actor('a'),now));
 assert.throws(()=>apply(root(),{action:'create',id:'T',guest:'b',slot:1,name:'A'},actor('a'),now));
 assert.throws(()=>apply(root(),{action:'create',id:'T',guest:'b',slot:0,name:'A'},actor('a'),NaN));
});

test('Truppgeneration bleibt nach Ende belegt und schützt neuen Trupp vor alten Aktionen',()=>{
 const active=join(create(root()));
 const ended=apply(active,{action:'leave',id:'T'},actor('a'),now);
 assert.throws(()=>create(ended,'T'),/Trupp-ID/);
 // Firebase lässt leere Maps weg; das verbrauchte ID-Register bleibt bestehen.
 delete ended.coopAuthority.teams; delete ended.coopAuthority.byAccount;
 const next=join(create(ended,'U'),'U');
 assert.throws(()=>apply(next,{action:'leave',id:'T'},actor('a'),now));
 assert.throws(()=>apply(next,{action:'join',id:'T',slot:0,name:'B'},actor('b'),now));
 assert.equal(next.coopAuthority.teams.U.state,'active');
 assert.deepEqual(next.coopAuthority.usedIds,{T:true,U:true});
});

test('Abgelaufene Generation bleibt nach automatischer Bereinigung gesperrt',()=>{
 const old=create(root()); const future=now+60001;
 old.players.a.lastSeen=future-1;old.players.c.lastSeen=future-1;old.experimentalInvitations.a.c.expiresAt=future+60000;
 const newTeam=apply(old,{action:'create',id:'U',guest:'c',slot:0,name:'A'},actor('a'),future);
 assert.equal(newTeam.coopAuthority.usedIds.T,true);
 assert.throws(()=>apply(newTeam,{action:'create',id:'T',guest:'b',slot:0,name:'A'},actor('a'),future),/Trupp-ID/);
 const broken=structuredClone(newTeam); delete broken.coopAuthority.usedIds;
 assert.throws(()=>apply(broken,{action:'leave',id:'U'},actor('a'),future),/Truppverzeichnis/);
 assert.throws(()=>access(broken,'U',actor('a'),future));
});
