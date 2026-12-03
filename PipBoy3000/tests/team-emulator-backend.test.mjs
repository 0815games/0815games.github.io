import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createEmulatorTeamBackend} from '../firebase/team-emulator-backend.mjs';
const now=200000, op='a'.repeat(32);
function initial(){return {sessions:{alice:{id:'AS'},bob:{id:'BS'}},
 players:{alice:{_session:'AS',lastSeen:now,name:'A',sector:{}},bob:{_session:'BS',lastSeen:now,name:'B',sector:{}}},
 saves:{alice:{0:{playerName:'A'}},bob:{0:{playerName:'B'}}},
 experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},
 experimentalInvitations:{alice:{bob:{status:'accepted',sender:'alice',expiresAt:now+60000}}}};}
function fixture(url='http://127.0.0.1:9000/'){
 let state=initial(), listeners=0, verifyArgs=[], transactCalls=0, commit=true;
 const sdk={ref:()=>({toString:()=>url}),onValue:(_ref,success)=>{listeners++;queueMicrotask(()=>success({val:()=>state}));return ()=>listeners--;},
  get:async()=>({val:()=>structuredClone(state)}),runTransaction:async(_ref,update)=>{transactCalls++;const result=update(structuredClone(state));
   if(result===undefined || !commit)return {committed:false};state=result;return {committed:true};}};
 const auth={verifyIdToken:async(token,revoked)=>{verifyArgs.push([token,revoked]);if(token==='bad')throw Error('secret');return {uid:token==='bob-token'?'bob':'alice'};}};
 const create=()=>createEmulatorTeamBackend({db:{},sdk,auth,now:()=>now});
 return {sdk,auth,create,get:()=>state,getListeners:()=>listeners,getVerify:()=>verifyArgs,getCalls:()=>transactCalls,set:r=>state=r,setCommit:v=>commit=v};
}
const req=(token='alice-token',session='AS',operationId=op)=>({token,session,operationId});

test('Emulator-Adapter prüft Token mit Widerruf und bindet Session atomar',async()=>{
 const f=fixture(),service=f.create(), input={guest:'bob',slot:0,name:'A'};
 const {id}=await service.create(req(),input);assert.match(id,/^[a-f0-9]{32}$/);
 assert.deepEqual(f.getVerify(),[['alice-token',true]]);assert.equal(f.getListeners(),0);
 assert.equal(f.get().coopAuthority.byAccount.alice,id);
 await assert.rejects(service.join(req('bob-token','WRONG','b'.repeat(32)),{id,slot:0,name:'B'}),/Sitzung/);
 assert.equal(f.get().coopAuthority.teams[id].state,'waiting');assert.equal(f.getListeners(),0);
 await service.join(req('bob-token','BS','b'.repeat(32)),{id,slot:0,name:'B'});
 assert.equal((await service.readActive(req(),id)).status,'active');assert.equal(f.getListeners(),0);
});

test('Echte Projekt-URLs und ungültige Zugangsdaten werden abgewiesen',async()=>{
 for(const url of ['https://project.firebaseio.com/','http://10.0.0.1:9000/','http://127.0.0.1/','https://localhost:9000/'])
  assert.throws(()=>fixture(url).create(),/Emulator/);
 const f=fixture(),service=f.create();
 await assert.rejects(service.create(req('bad'),{guest:'bob',slot:0,name:'A'}),/Identität/);
 await assert.rejects(service.create(req('', 'AS'),{guest:'bob',slot:0,name:'A'}),/Identität/);
 assert.equal(f.getCalls(),0);assert.equal(f.getListeners(),0);
});

test('Snapshot-Grenze, Transaktionsabbruch und ungültiger Callback sind fail-closed',async()=>{
 const f=fixture(),service=createEmulatorTeamBackend({db:{},sdk:f.sdk,auth:f.auth,now:()=>now,maxBytes:1024});
 const big=initial();big.payload='x'.repeat(3000);f.set(big);
 await assert.rejects(service.create(req(),{guest:'bob',slot:0,name:'A'}),/zu groß/);assert.equal(f.getListeners(),0);
 f.set(initial());f.setCommit(false);
 await assert.rejects(service.create(req(),{guest:'bob',slot:0,name:'A'}),/nicht bestätigt/);
 assert.equal(f.get().coopAuthority,undefined);assert.equal(f.getListeners(),0);
});
test('Roottransaktion mit Surrogatpaar in einem beliebigen Feld wird vor Schreiben verweigert',async()=>{
 const f=fixture(),state=initial();state.unrelated={text:'🧪'.repeat(9000)};f.set(state);const service=f.create();
 await assert.rejects(service.create(req(),{guest:'bob',slot:0,name:'A'}),/Surrogatpaaren/);
 assert.equal(f.get().coopAuthority,undefined);assert.equal(f.get().unrelated.text,state.unrelated.text);assert.equal(f.getListeners(),0);
});
