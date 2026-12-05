import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamService} from '../src/multiplayer/team-service.mjs';
import {createServerTeamId} from '../src/multiplayer/server-team-id.mjs';

const time=200000;
function initial() {
    const ids=['a','b','c'];
    return {sessions:Object.fromEntries(ids.map(id=>[id,{id:id+'S'}])),
        players:Object.fromEntries(ids.map(id=>[id,{_session:id+'S',lastSeen:time,name:id.toUpperCase(),sector:{x:0,y:0}}])),
        saves:Object.fromEntries(ids.map(id=>[id,{0:{playerName:id.toUpperCase()}}])),
        experimentalFriendPairs:{a:{b:{status:'accepted'},c:{status:'accepted'}}},
        experimentalInvitations:{a:{b:{status:'accepted',sender:'a',expiresAt:time+60000},c:{status:'accepted',sender:'a',expiresAt:time+60000}}}};
}
function fixture() {
    let state=initial(), tail=Promise.resolve();
    const verifyIdentity=async request=>request.identity;
    const transact=update=>{
        const op=tail.then(()=>{state=update(structuredClone(state));return {committed:true};});
        tail=op.catch(()=>{}); return op;
    };
    const service=createTeamService({verifyIdentity,transact,readSnapshot:async()=>structuredClone(state),now:()=>time});
    return {service,get:()=>state,set:r=>state=r};
}
const request=id=>({operationId:createServerTeamId(),identity:{uid:id,session:id+'S'}});

test('Server vergibt Kennung, Gast bestätigt und beide können verlassen',async()=>{
    const f=fixture(), made=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
    assert.match(made.id,/^[a-f0-9]{32}$/); assert.equal(f.get().coopAuthority.teams[made.id].state,'waiting');
    assert.deepEqual(await f.service.join(request('b'),{id:made.id,slot:0,name:'B'}),made);
    assert.equal(f.get().coopAuthority.teams[made.id].state,'active');
    await f.service.leave(request('a'),{id:made.id});
    assert.equal(f.get().coopAuthority.teams[made.id],undefined);
    await assert.rejects(f.service.leave(request('b'),{id:made.id}));
    assert.equal(f.get().coopAuthority.usedIds[made.id],true);
});

test('Konkurrierende Einladungen reservieren beide Accounts nur einmal',async()=>{
    const f=fixture();
    const results=await Promise.allSettled(['b','c'].map(guest=>f.service.create(request('a'),{guest,slot:0,name:'A'})));
    assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
    assert.equal(Object.keys(f.get().coopAuthority.teams).length,1);
});

test('Identität stammt ausschließlich aus verifiziertem Kontext; Fremde dürfen nicht beitreten',async()=>{
    const f=fixture();
    await assert.rejects(f.service.create({operationId:createServerTeamId(),identity:null},{guest:'b',slot:0,name:'A'}),/Identität/);
    await assert.rejects(f.service.create(request('a'),{guest:'b',slot:0,name:'A',id:'a'.repeat(32)}),/Truppbefehl/);
    const {id}=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
    await assert.rejects(f.service.join(request('c'),{id,slot:0,name:'C'}));
    await assert.rejects(f.service.join(request('b'),{id:'BAD',slot:0,name:'B'}),/Trupp-ID/);
    assert.equal(f.get().coopAuthority.teams[id].state,'waiting');
});

test('Jeder Transaktionsretry prüft aktuelle Uhr und aktuellen Snapshot erneut',async()=>{
    const r=initial(); let ticks=0, calls=0, attemptedId;
    const service=createTeamService({verifyIdentity:async()=>request('a').identity,now:()=>++ticks===1?time:time+60000,
        transact:async update=>{calls++;const first=update(structuredClone(r));attemptedId=Object.keys(first.coopAuthority.teams)[0];
            update(structuredClone(r));return {committed:true};}});
    await assert.rejects(service.create(request('a'),{guest:'b',slot:0,name:'A'}),/Einladung/);
    assert.equal(calls,1); assert.match(attemptedId,/^[a-f0-9]{32}$/); assert.equal(ticks,2);
    assert.equal(r.coopAuthority,undefined);
});

test('Keine Erfolgsmeldung ohne Transaktionsaufruf oder Serverbestätigung',async()=>{
    for (const transact of [async()=>({committed:true}),async update=>{update(initial());return {committed:false};},async update=>{update(initial());return undefined;}]) {
        const service=createTeamService({verifyIdentity:async()=>request('a').identity,transact,now:()=>time});
        await assert.rejects(service.create(request('a'),{guest:'b',slot:0,name:'A'}),/nicht bestätigt/);
    }
});

test('Sitzungswechsel, Freundschaftswiderruf und abgelaufene Einladung verhindern Bestätigung',async()=>{
    for (const mutate of [r=>r.sessions.b.id='neu',r=>r.experimentalFriendPairs.a.b.status='removed',r=>r.experimentalInvitations.a.b.status='ended']) {
        const f=fixture(); const {id}=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
        const changed=structuredClone(f.get());mutate(changed);f.set(changed);
        await assert.rejects(f.service.join(request('b'),{id,slot:0,name:'B'}));
        assert.equal(f.get().coopAuthority.teams[id].state,'waiting');
    }
});
test('Retry verwendet dieselbe generierte ID und eine erneute Identitätsprüfung im Snapshot',async()=>{
    const r=initial(), observed=[];
    const service=createTeamService({verifyIdentity:async()=>request('a').identity,now:()=>time,
        transact:async update=>{
            const one=update(structuredClone(r)); observed.push(Object.keys(one.coopAuthority.teams)[0]);
            const two=update(structuredClone(r)); observed.push(Object.keys(two.coopAuthority.teams)[0]);
            return {committed:true};
        }});
    const {id}=await service.create(request('a'),{guest:'b',slot:0,name:'A'});
    assert.deepEqual(observed,[id,id]);
});

test('Verdrängte Gast-Sitzung im frischen Transaktionssnapshot verhindert Beitritt',async()=>{
    const f=fixture();const {id}=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
    const state=structuredClone(f.get());state.sessions.b.id='bNew';f.set(state);
    await assert.rejects(f.service.join(request('b'),{id,slot:0,name:'B'}),/Sitzung/);
});

test('Verlorene Antwort und erneute Anfrage erzeugen keinen zweiten Trupp',async()=>{
    let state=initial(), lose=true;
    const transact=async update=>{state=update(structuredClone(state));if(lose){lose=false;throw Error('Antwort verloren');}return {committed:true};};
    const service=createTeamService({verifyIdentity:async r=>r.identity,transact,now:()=>time});
    const req=request('a'), payload={guest:'b',slot:0,name:'A'};
    await assert.rejects(service.create(req,payload),/Antwort verloren/);
    const id=state.coopAuthority.byAccount.a;
    assert.equal((await service.create(req,payload)).id,id);
    assert.equal(Object.keys(state.coopAuthority.teams).length,1);
    assert.equal(Object.keys(state.coopAuthority.usedIds).length,1);
    await assert.rejects(service.create(req,{...payload,guest:'c'}),/anders verwendet/);
    await assert.rejects(service.leave(req,{id}),/anders verwendet/);
    assert.equal(state.coopAuthority.teams[id].state,'waiting');
});

test('Alte Bestätigung ist nach Verlassen keine aktive Trupp-Autorisierung',async()=>{
    const f=fixture(), createRequest=request('a');
    const made=await f.service.create(createRequest,{guest:'b',slot:0,name:'A'});
    await f.service.leave(request('a'),{id:made.id});
    assert.deepEqual(await f.service.create(createRequest,{guest:'b',slot:0,name:'A'}),made);
    assert.equal(f.get().coopAuthority.teams[made.id],undefined);
    const changed=structuredClone(f.get());changed.sessions.a.id='neu';f.set(changed);
    await assert.rejects(f.service.create(createRequest,{guest:'b',slot:0,name:'A'}),/Sitzung/);
});

test('Vorgangs-ID ist zwingend und ein kaputtes Journal wird nicht überschrieben',async()=>{
    const f=fixture();
    await assert.rejects(f.service.create({identity:request('a').identity},{guest:'b',slot:0,name:'A'}),/Vorgangs-ID/);
    const bad=initial();bad.coopRequestLog={a:'kaputt'};f.set(bad);
    await assert.rejects(f.service.create(request('a'),{guest:'b',slot:0,name:'A'}),/Vorgangsregister/);
    assert.equal(f.get().coopRequestLog.a,'kaputt');
});

test('Statusabfrage liefert minimale bestätigte Momentaufnahme nur für aktive Mitglieder',async()=>{
    const f=fixture(), {id}=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
    await assert.rejects(f.service.readActive(request('a'),id),/nicht aktiv/);
    await f.service.join(request('b'),{id,slot:0,name:'B'});
    const status=await f.service.readActive(request('a'),id);
    assert.deepEqual(status,{id,status:'active',host:'a',until:time+60000});
    await assert.rejects(f.service.readActive(request('c'),id),/nicht aktiv/);
    await f.service.leave(request('b'),{id});
    await assert.rejects(f.service.readActive(request('a'),id));
});

test('Statusabfrage verweigert widerrufene Freundschaft, Sitzungswechsel und veraltete Charaktere',async()=>{
    for(const mutate of [r=>r.experimentalFriendPairs.a.b.status='removed',r=>r.sessions.b.id='neu',r=>r.saves.b[0]._deleted=true]){
        const f=fixture(),{id}=await f.service.create(request('a'),{guest:'b',slot:0,name:'A'});
        await f.service.join(request('b'),{id,slot:0,name:'B'});
        const bad=structuredClone(f.get());mutate(bad);f.set(bad);
        await assert.rejects(f.service.readActive(request('a'),id));
    }
});

test('Neue Sitzung fragt ein bereits bestätigtes Ergebnis nur lesend ab',async()=>{
    const f=fixture(), original=request('a'), input={guest:'b',slot:0,name:'A'};
    const {id}=await f.service.create(original,input);
    const changed=structuredClone(f.get());changed.sessions.a.id='neu';f.set(changed);
    const newRequest={...original,identity:{uid:'a',session:'neu'}};
    const before=structuredClone(f.get());
    assert.deepEqual(await f.service.recoverOutcome(newRequest,'create',input),{status:'committed',id});
    assert.deepEqual(f.get(),before);
    await assert.rejects(f.service.recoverOutcome(newRequest,'create',{...input,guest:'c'}),/anders verwendet/);
    await assert.rejects(f.service.recoverOutcome(original,'create',input),/Sitzung/);
    assert.deepEqual(await f.service.recoverOutcome({...newRequest,identity:{uid:'b',session:'bS'}},'create',input),{status:'unknown'});
});

test('Fehlender Registereintrag bleibt ungewiss und erzeugt keinen Vorgang',async()=>{
    const f=fixture(), before=structuredClone(f.get());
    assert.deepEqual(await f.service.recoverOutcome(request('a'),'create',{guest:'b',slot:0,name:'A'}),{status:'unknown'});
    assert.deepEqual(f.get(),before);
});

test('Abschlussschranke sperrt unbekannten Vorgang dauerhaft gegen verspätete Ausführung',async()=>{
    const f=fixture(), req=request('a'), input={guest:'b',slot:0,name:'A'};
    assert.deepEqual(await f.service.resolveOutcome(req,'create',input),{status:'cancelled'});
    assert.deepEqual(await f.service.resolveOutcome(req,'create',input),{status:'cancelled'});
    assert.deepEqual(await f.service.recoverOutcome(req,'create',input),{status:'cancelled'});
    await assert.rejects(f.service.create(req,input),/anders verwendet/);
    await assert.rejects(f.service.resolveOutcome(req,'create',{...input,guest:'c'}),/anders verwendet/);
    assert.equal(f.get().coopAuthority,undefined);
});

test('Abschlussschranke erhält ein bereits bestätigtes Ergebnis auch nach Sitzungswechsel',async()=>{
    const f=fixture(),req=request('a'),input={guest:'b',slot:0,name:'A'};
    const {id}=await f.service.create(req,input);
    const changed=structuredClone(f.get());changed.sessions.a.id='aNew';f.set(changed);
    const newReq={...req,identity:{uid:'a',session:'aNew'}};
    assert.deepEqual(await f.service.resolveOutcome(newReq,'create',input),{status:'committed',id});
    assert.deepEqual(await f.service.resolveOutcome(newReq,'create',input),{status:'committed',id});
    await assert.rejects(f.service.resolveOutcome(req,'create',input),/Sitzung/);
});

test('Gleichzeitige Ausführung und Abschluss ergeben genau ein konsistentes Ergebnis',async()=>{
    for (const cancelFirst of [true,false]) {
        const f=fixture(),req=request('a'),input={guest:'b',slot:0,name:'A'};
        const ops=cancelFirst ? [()=>f.service.resolveOutcome(req,'create',input),()=>f.service.create(req,input)] :
            [()=>f.service.create(req,input),()=>f.service.resolveOutcome(req,'create',input)];
        const result=await Promise.allSettled(ops.map(op=>op()));
        const resolved=result[cancelFirst?0:1];assert.equal(resolved.status,'fulfilled');
        if(resolved.value.status==='cancelled') {
            assert.equal(result[cancelFirst?1:0].status,'rejected');
            assert.equal(f.get().coopAuthority,undefined);
        } else {
            assert.equal(resolved.value.status,'committed');
            assert.equal(result[cancelFirst?1:0].value.id,resolved.value.id);
            assert.equal(Object.keys(f.get().coopAuthority.teams).length,1);
        }
    }
});

test('Ohne bestätigte Transaktion ist kein sicherer Vorgangsabschluss bekannt',async()=>{
    const service=createTeamService({verifyIdentity:async()=>request('a').identity,now:()=>time,
        transact:async update=>{update(initial());return {committed:false};}});
    await assert.rejects(service.resolveOutcome(request('a'),'create',{guest:'b',slot:0,name:'A'}),/nicht bestätigt/);
});
