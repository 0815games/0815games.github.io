import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {createIndexedTeamCommandStore,createTeamCommandOutbox} from '../src/multiplayer/team-command-outbox.mjs';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {webcrypto} from 'node:crypto';

const now=200000, tag='a'.repeat(64), input={guest:'b',slot:0,name:'A'};
function root(){return {sessions:{a:{id:'aS'},b:{id:'bS'}},players:{a:{_session:'aS',lastSeen:now,name:'A',sector:{}},b:{_session:'bS',lastSeen:now,name:'B',sector:{}}},
    saves:{a:{0:{playerName:'A'}}},experimentalFriendPairs:{a:{b:{status:'accepted'}}},
    experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:now+60000}}}};}
function fixture(){
    const idb=new IDBFactory(),store=createIndexedTeamCommandStore(idb);
    let current={account:'a',sessionTag:tag}, state=root(), lose=false;
    const service=createTeamService({verifyIdentity:async()=>({uid:'a',session:'aS'}),now:()=>now,
        transact:async update=>{state=update(structuredClone(state));return {committed:true};}});
    const send=async command=>{const result=await service[command.action]({operationId:command.operationId},command.input);if(lose)throw Error('offline');return result;};
    const make=()=>createTeamCommandOutbox({store,getIdentity:()=>current,send,crypto:webcrypto});
    return {store,make,getState:()=>state,setIdentity:v=>current=v,setLose:v=>lose=v};
}

test('Verlorene Serverantwort und Reload wiederholen denselben Vorgang',async()=>{
    const f=fixture(), client=f.make(), prepared=await client.begin('create',input);
    f.setLose(true);await assert.rejects(client.retry(),/offline/);
    assert.equal((await f.make().pending()).operationId,prepared.operationId);
    const id=f.getState().coopAuthority.byAccount.a;
    f.setLose(false);assert.deepEqual(await f.make().retry(),{id});
    assert.deepEqual((await client.pending()).result,{id});
    assert.deepEqual(await f.make().consume(prepared.operationId),{id});
    assert.equal(await client.pending(),null);assert.equal(Object.keys(f.getState().coopAuthority.teams).length,1);
});

test('IndexedDB verhindert gleichzeitig zwei neue Befehle desselben Accounts',async()=>{
    const f=fixture(), a=f.make(),b=f.make();
    const outcomes=await Promise.allSettled([a.begin('create',input),b.begin('create',input)]);
    assert.equal(outcomes.filter(x=>x.status==='fulfilled').length,1);
    const winner=outcomes.find(x=>x.status==='fulfilled').value;
    assert.equal((await a.pending()).operationId,winner.operationId);
});

test('Andere Sitzung darf ausstehenden Vorgang nicht erneut senden',async()=>{
    const f=fixture(),client=f.make();await client.begin('create',input);
    f.setIdentity({account:'a',sessionTag:'b'.repeat(64)});
    await assert.rejects(client.retry(),/anderen Sitzung/);
    assert.equal(f.getState().coopAuthority,undefined);
    assert.ok(await client.pending());
});

test('Beschädigter Speicher und fehlende Bestätigung verhindern stilles Löschen',async()=>{
    const f=fixture(); await f.store.add({account:'a',operationId:'kaputt'});
    await assert.rejects(f.make().pending(),/beschädigt/);
    const store=createIndexedTeamCommandStore(new IDBFactory());
    const client=createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),send:async()=>({id:'kaputt'}),crypto:webcrypto});
    await client.begin('create',input);await assert.rejects(client.retry(),/Serverbestätigung/);
    assert.ok(await client.pending());
});

test('Verspätete Antwort löscht keinen zwischenzeitlich ersetzten Vorgang',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let finish;
    const client=createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),
        send:()=>new Promise(resolve=>finish=resolve),crypto:webcrypto});
    const first=await client.begin('create',input), pending=client.retry();
    while(!finish) await new Promise(resolve=>setImmediate(resolve));
    await store.removeMatching(first);
    const second=await client.begin('create',input);
    finish({id:'b'.repeat(32)});
    await assert.rejects(pending,/geändert/);
    assert.equal((await client.pending()).operationId,second.operationId);
});

test('Sitzungswechsel während eines Sends erhält den offenen Vorgang',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let finish,identity={account:'a',sessionTag:tag};
    const client=createTeamCommandOutbox({store,getIdentity:()=>identity,send:()=>new Promise(resolve=>finish=resolve),crypto:webcrypto});
    const first=await client.begin('create',input), pending=client.retry();
    while(!finish) await new Promise(resolve=>setImmediate(resolve));
    identity={account:'a',sessionTag:'b'.repeat(64)};finish({id:'b'.repeat(32)});
    await assert.rejects(pending,/Sitzung geändert/);
    assert.equal((await client.pending()).operationId,first.operationId);
});

test('Bestätigtes Ergebnis überlebt Reload und wird ohne erneutes Senden gelesen',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let calls=0;
    const make=()=>createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),
        send:async()=>{calls++;return {id:'b'.repeat(32)};},crypto:webcrypto});
    const started=await make().begin('create',input), result=await make().retry();
    assert.equal(calls,1);assert.deepEqual(await make().retry(),result);assert.equal(calls,1);
    await assert.rejects(make().begin('create',input));
    await assert.rejects(make().consume('f'.repeat(32)),/passende/);
    assert.deepEqual((await make().pending()).result,result);
    await make().consume(started.operationId);assert.equal(await make().pending(),null);
});

test('Gleichzeitige Bestätigungen desselben Vorgangs sind idempotent',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let releases=[];
    const make=()=>createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),
        send:()=>new Promise(resolve=>releases.push(resolve)),crypto:webcrypto});
    const started=await make().begin('create',input), a=make().retry(), b=make().retry();
    while(releases.length<2) await new Promise(resolve=>setImmediate(resolve));
    releases.forEach(resolve=>resolve({id:'b'.repeat(32)}));
    assert.deepEqual(await Promise.all([a,b]),[{id:'b'.repeat(32)},{id:'b'.repeat(32)}]);
    assert.equal((await make().pending()).operationId,started.operationId);
    await make().consume(started.operationId);
});

test('Nicht bestätigter oder fremder Vorgang darf nicht quittiert werden',async()=>{
    const f=fixture(),client=f.make(), entry=await client.begin('create',input);
    await assert.rejects(client.consume(entry.operationId),/passende/);
    f.setIdentity({account:'a',sessionTag:'b'.repeat(64)});
    await assert.rejects(client.consume(entry.operationId),/passende/);
    assert.equal((await client.pending()).operationId,entry.operationId);
});

test('Abweichende parallele Antworten überschreiben keine vorhandene Bestätigung',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let releases=[];
    const make=()=>createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),
        send:()=>new Promise(resolve=>releases.push(resolve)),crypto:webcrypto});
    await make().begin('create',input);const a=make().retry(),b=make().retry();
    while(releases.length<2) await new Promise(resolve=>setImmediate(resolve));
    releases[0]({id:'b'.repeat(32)});await a;
    releases[1]({id:'c'.repeat(32)});await assert.rejects(b,/geändert/);
    assert.equal((await make().pending()).result.id,'b'.repeat(32));
});

test('Abschluss überlebt Reload und kann nur von bestätigender Session quittiert werden',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let actor={account:'a',sessionTag:tag},queries=0;
    const make=()=>createTeamCommandOutbox({store,getIdentity:()=>actor,crypto:webcrypto,
        send:async()=>{throw Error('nicht senden');},resolve:async()=>{queries++;return {status:'cancelled'};}});
    const entry=await make().begin('create',input);actor={account:'a',sessionTag:'b'.repeat(64)};
    assert.deepEqual(await make().resolveRecovery(),{status:'cancelled'});
    assert.equal((await make().pending()).resolution.sessionTag,actor.sessionTag);
    actor={account:'a',sessionTag:'c'.repeat(64)};
    await assert.rejects(make().consumeResolution(entry.operationId),/passender/);
    // Neue Sitzung holt ihre eigene Bestätigung, bevor sie quittieren darf.
    assert.deepEqual(await make().resolveRecovery(),{status:'cancelled'});assert.equal(queries,2);
    assert.deepEqual(await make().consumeResolution(entry.operationId),{status:'cancelled'});
    assert.equal(await make().pending(),null);
});

test('Fehlender Speichercommit oder widersprüchliche Ergebnisse bleiben gesperrt',async()=>{
    const base=createIndexedTeamCommandStore(new IDBFactory());
    const store={...base,saveResolution:async()=>{throw Error('Quota');}};
    const make=(adapter,resolve)=>createTeamCommandOutbox({store:adapter,getIdentity:()=>({account:'a',sessionTag:tag}),
        send:async()=>{throw Error('offline');},resolve,crypto:webcrypto});
    const client=make(store,async()=>({status:'cancelled'}));await client.begin('create',input);
    await assert.rejects(client.resolveRecovery(),/Quota/);
    assert.equal((await client.pending()).resolution,undefined);
    await make(base,async()=>({status:'cancelled'})).resolveRecovery();
    await assert.rejects(make(base,async()=>({status:'committed',id:'b'.repeat(32)})).resolveRecovery(),/ungültig/);
    assert.equal((await client.pending()).resolution.status,'cancelled');
});

test('Ein veralteter Abschluss darf einen neu angelegten Vorgang nicht überschreiben',async()=>{
    const store=createIndexedTeamCommandStore(new IDBFactory());let finish;
    const client=createTeamCommandOutbox({store,getIdentity:()=>({account:'a',sessionTag:tag}),crypto:webcrypto,
        send:async()=>{throw Error('offline');},resolve:()=>new Promise(r=>finish=r)});
    const first=await client.begin('create',input),pending=client.resolveRecovery();
    while(!finish) await new Promise(r=>setImmediate(r));
    await store.removeMatching(first);const second=await client.begin('create',input);
    finish({status:'cancelled'});await assert.rejects(pending,/geändert/);
    assert.equal((await client.pending()).operationId,second.operationId);
});
