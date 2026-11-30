import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSharedTeamClient} from '../src/multiplayer/shared-team-client.mjs';

function fixture(uid='alice', other='bob') {
 const state={saveSlot:0}, store={}, writes=[];
 const network={myId:uid,sessionId:'session-'+uid,active:true,auth:{currentUser:{uid}},db:{ref(path){return {
  async set(v){writes.push({path,method:'set',value:v});Object.assign(store,v);},
  async update(v){writes.push({path,method:'update',value:v});Object.assign(store,v);},
  async once(){return {val:()=>store[path.split('/').pop()] ?? null};}
 };}}};
 return {state,network,store,writes,client:createSharedTeamClient(network,()=>state,other)};
}
test('Gastgeber schlägt eigenen Marker vor und beendet nur beobachteten Trupp',async()=>{
 const f=fixture(); await f.client.propose(12345);
 assert.deepEqual(f.writes[0],{path:'experimentalSharedTeam/alice/bob',method:'set',value:{host:'alice',status:'waiting',until:12345,writer:'alice',writerSession:'session-alice',aSession:'session-alice'}});
 const seen=await f.client.read(); assert.deepEqual(seen,{host:'alice',status:'waiting',until:12345});
 await f.client.end(seen); assert.deepEqual(f.writes[1].value,{host:'alice',until:12345,status:'ended',writer:'alice',writerSession:'session-alice'});
});
test('Gast bestätigt nur seinen eigenen Marker und schlägt niemals selber vor',async()=>{
 const f=fixture('bob','alice'); await f.client.accept({host:'alice',status:'waiting',until:12345});
 assert.deepEqual(f.writes[0].value,{host:'alice',status:'active',until:12345,writer:'bob',writerSession:'session-bob',bSession:'session-bob'});
 await assert.rejects(f.client.accept({host:'bob',status:'waiting',until:12345}),/passender/);
 await assert.rejects(f.client.end({host:'alice',status:'ended',until:12345}),/laufende/);
 assert.equal(f.writes.length,1);
});
test('Ungültige Identität und veränderte Sitzung verhindern neue Aktionen',async()=>{
 assert.throws(()=>fixture('alice','alice'),/Ungültige/);
 const f=fixture(); await assert.rejects(f.client.propose(NaN),/Ungültige/);
 f.network.sessionId='neu'; await assert.rejects(f.client.propose(123),/geändert/); assert.equal(f.writes.length,0);
});
test('Sitzungswechsel während ausstehendem Write meldet Unsicherheit statt Erfolg',async()=>{
 const f=fixture(); let release; f.network.db.ref=()=>({set:()=>new Promise(r=>{release=r;})});
 const pending=f.client.propose(12345); f.network.sessionId='neu'; release();
 await assert.rejects(pending,/geändert/);
});
test('Fehlende Serverbestätigung und inkonsistente Lesedaten werden abgewiesen',async()=>{
 const f=fixture(); f.network.db.ref=()=>({set:()=>undefined});
 await assert.rejects(f.client.propose(123),/Serverbestätigung/);
 const g=fixture(); g.store.host='alice'; g.store.status='waiting';
 await assert.rejects(g.client.read(),/Ungültige/);
});
