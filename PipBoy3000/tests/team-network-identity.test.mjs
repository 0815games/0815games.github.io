import {test} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {createTeamNetworkIdentity} from '../src/multiplayer/team-network-identity.mjs';
import {createIndexedTeamCommandStore,createTeamCommandOutbox} from '../src/multiplayer/team-command-outbox.mjs';
import {createTeamService} from '../src/multiplayer/team-service.mjs';

function fixture(){
    let state={saveSlot:0,playerName:'Ada',isGameOver:false};
    const network={active:true,myId:'alice',sessionId:'session-one',sessionLost:false,db:{},auth:{currentUser:{uid:'alice'}}};
    return {network,getState:()=>state,setState:s=>state=s};
}

test('Sitzungs-Fingerabdruck ist stabil und enthält keinen unveränderten Sessionwert',async()=>{
    const f=fixture(),first=await createTeamNetworkIdentity(f.network,f.getState,webcrypto);
    const same=await createTeamNetworkIdentity(f.network,f.getState,webcrypto);
    const value=first.getIdentity();assert.deepEqual(value,same.getIdentity());
    assert.equal(value.account,'alice');assert.match(value.sessionTag,/^[a-f0-9]{64}$/);
    assert.ok(!JSON.stringify(value).includes('session-one'));
    f.network.sessionId='session-two';
    assert.throws(()=>first.getIdentity(),/geändert/);
    const other=await createTeamNetworkIdentity(f.network,f.getState,webcrypto);
    assert.notEqual(other.getIdentity().sessionTag,value.sessionTag);
});

test('Abmeldung, Spielcharakterwechsel und Game Over verweigern die lokale Bindung',async()=>{
    for(const mutate of [f=>f.network.auth.currentUser=null,f=>f.network.sessionLost=true,
        f=>f.network.active=false,f=>f.setState({saveSlot:1,playerName:'Bob'}),f=>f.getState().saveSlot=1,
        f=>f.getState().playerName='Bob',f=>f.getState().isGameOver=true]){
        const f=fixture(),identity=await createTeamNetworkIdentity(f.network,f.getState,webcrypto);
        mutate(f);assert.throws(()=>identity.getIdentity(),/geändert/);
    }
});

test('Sitzungswechsel während der Fingerabdruck-Berechnung wird erkannt',async()=>{
    const f=fixture();let release;
    const slow={subtle:{digest:()=>new Promise(resolve=>release=resolve)}};
    const pending=createTeamNetworkIdentity(f.network,f.getState,slow);
    f.network.sessionId='new';release(new ArrayBuffer(32));
    await assert.rejects(pending,/geändert/);
});

test('Neue Login-Session nach Reload kann alte Vorgänge nicht blind wiederholen',async()=>{
    const f=fixture(),store=createIndexedTeamCommandStore(new IDBFactory());let sent=0;
    const bind=identity=>createTeamCommandOutbox({store,getIdentity:identity.getIdentity,send:async()=>{sent++;return {id:'a'.repeat(32)};},crypto:webcrypto});
    const old=bind(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    const started=await old.begin('create',{guest:'bob',slot:0,name:'Ada'});
    f.network.sessionId='session-two';
    const afterReload=bind(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    await assert.rejects(afterReload.retry(),/anderen Sitzung/);
    assert.equal(sent,0);assert.equal((await afterReload.pending()).operationId,started.operationId);
});

test('Auch derselbe Account und dieselbe Session trennen Charaktervorgänge',async()=>{
    const f=fixture(), first=await createTeamNetworkIdentity(f.network,f.getState,webcrypto), tag=first.getIdentity().sessionTag;
    f.getState().saveSlot=1; f.getState().playerName='Bob';
    const other=await createTeamNetworkIdentity(f.network,f.getState,webcrypto);
    assert.notEqual(other.getIdentity().sessionTag,tag);
    assert.throws(()=>first.getIdentity(),/geändert/);
});

test('Nach verlorener Antwort und neuer Session wird bestätigtes Ergebnis nur gelesen',async()=>{
    const f=fixture(),store=createIndexedTeamCommandStore(new IDBFactory()),now=200000;
    let server={sessions:{alice:{id:'session-one'},bob:{id:'bob-session'}},
        players:{alice:{_session:'session-one',lastSeen:now,name:'Ada',sector:{}},bob:{_session:'bob-session',lastSeen:now,name:'Bob',sector:{}}},
        saves:{alice:{0:{playerName:'Ada'}}},experimentalFriendPairs:{alice:{bob:{status:'accepted'}}},
        experimentalInvitations:{alice:{bob:{status:'accepted',sender:'alice',expiresAt:now+50000}}}};
    const service=createTeamService({verifyIdentity:async()=>({uid:'alice',session:f.network.sessionId}),now:()=>now,
        readSnapshot:async()=>structuredClone(server),transact:async update=>{server=update(structuredClone(server));return {committed:true};}});
    let sends=0;
    const send=async c=>{sends++;await service[c.action]({operationId:c.operationId},c.input);throw Error('Antwort verloren');};
    const lookup=c=>service.recoverOutcome({operationId:c.operationId},c.action,c.input);
    const resolve=c=>service.resolveOutcome({operationId:c.operationId},c.action,c.input);
    const make=identity=>createTeamCommandOutbox({store,getIdentity:identity.getIdentity,send,lookup,resolve,crypto:webcrypto});
    const old=make(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    const pending=await old.begin('create',{guest:'bob',slot:0,name:'Ada'});
    await assert.rejects(old.retry(),/Antwort verloren/);
    const id=server.coopAuthority.byAccount.alice;
    f.network.sessionId='session-two';server.sessions.alice.id='session-two';
    const afterReload=make(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    assert.deepEqual(await afterReload.inspectRecovery(),{status:'committed',id});
    assert.deepEqual(await afterReload.resolveRecovery(),{status:'committed',id});
    assert.equal(sends,1);assert.equal((await afterReload.pending()).operationId,pending.operationId);
    await assert.rejects(afterReload.retry(),/anderen Sitzung/);
    await assert.rejects(afterReload.consume(pending.operationId),/passende/);
    assert.deepEqual(await afterReload.consumeResolution(pending.operationId),{status:'committed',id});
    assert.equal(await afterReload.pending(),null);
});

test('Unbekannte oder geänderte Antwort gibt alten Vorgang nicht frei',async()=>{
    const f=fixture(),store=createIndexedTeamCommandStore(new IDBFactory());let resolve;
    const outbox=createTeamCommandOutbox({store,getIdentity:(await createTeamNetworkIdentity(f.network,f.getState,webcrypto)).getIdentity,
        send:async()=>{throw Error('nicht senden');},lookup:()=>new Promise(r=>resolve=r),crypto:webcrypto});
    const entry=await outbox.begin('create',{guest:'bob',slot:0,name:'Ada'});
    const p=outbox.inspectRecovery();while(!resolve) await new Promise(r=>setImmediate(r));
    resolve({status:'unknown'});assert.deepEqual(await p,{status:'unknown'});
    assert.equal((await outbox.pending()).operationId,entry.operationId);
    resolve=null;const q=outbox.inspectRecovery();while(!resolve) await new Promise(r=>setImmediate(r));
    resolve({status:'committed',id:'invalid'});
    await assert.rejects(q,/ungültig/);assert.ok(await outbox.pending());
});

test('Abschluss eines unbekannten Befehls aus einer alten Session sperrt verspäteten Write',async()=>{
    const f=fixture(),store=createIndexedTeamCommandStore(new IDBFactory()),now=200000;
    let state={sessions:{alice:{id:'session-one'}}};
    const service=createTeamService({verifyIdentity:async req=>req.identity,now:()=>now,
        readSnapshot:async()=>structuredClone(state),transact:async update=>{state=update(structuredClone(state));return {committed:true};}});
    const send=async()=>{throw Error('offline');};
    const make=identity=>createTeamCommandOutbox({store,getIdentity:identity.getIdentity,send,crypto:webcrypto,
        lookup:c=>service.recoverOutcome({operationId:c.operationId,identity:{uid:'alice',session:f.network.sessionId}},c.action,c.input),
        resolve:c=>service.resolveOutcome({operationId:c.operationId,identity:{uid:'alice',session:f.network.sessionId}},c.action,c.input)});
    const old=make(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    const entry=await old.begin('create',{guest:'bob',slot:0,name:'Ada'});
    f.network.sessionId='session-two';state.sessions.alice.id='session-two';
    const after=make(await createTeamNetworkIdentity(f.network,f.getState,webcrypto));
    assert.deepEqual(await after.inspectRecovery(),{status:'unknown'});
    assert.deepEqual(await after.resolveRecovery(),{status:'cancelled'});
    assert.deepEqual(await after.inspectRecovery(),{status:'cancelled'});
    assert.equal((await after.pending()).operationId,entry.operationId);
    await assert.rejects(service.create({operationId:entry.operationId,identity:{uid:'alice',session:'session-two'}},entry.input),/anders verwendet/);
    assert.deepEqual(await after.consumeResolution(entry.operationId),{status:'cancelled'});
    assert.equal(await after.pending(),null);assert.equal(state.coopAuthority,undefined);
});
