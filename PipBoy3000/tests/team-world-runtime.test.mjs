import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTeamWorldRuntime} from '../src/multiplayer/team-world-runtime.mjs';

const teamId='a'.repeat(32);
function setup(role='guest') {
    const calls=[], jobs=[];
    let team={id:teamId,status:'active',host:'h',until:123}, now=100, refresh=async()=>{}, load=async()=>({teamId,world:{world:'host'}});
    const transition={phase:'new',session:{failPending(){calls.push('failPending');}},
        async enter(world){calls.push(['enter',world]);this.phase='active';},
        async leave(){calls.push('leave');this.phase='closed';},
        checkpointFailed(){calls.push('quarantine');this.phase='failed';},
        async recover(){calls.push('recover');this.phase='closed';}};
    const positions={start(){calls.push('position-start');},stop(){calls.push('position-stop');},
        refresh(){calls.push('refresh');return refresh();},isActive(){return true;},getVisible(){return null;}};
    const runtime=createTeamWorldRuntime({role,teamId,host:'h',until:123,
        readTeam:async()=>{calls.push('team');return team;}, serverNow:async()=>now,
        publishSector:async (until,id)=>{assert.equal(id,teamId);calls.push(['publish',until]);},
        loadSector:async (until,id)=>{assert.equal(id,teamId);calls.push(['load',until]);return load();},transition,
        makePositions:id=>{assert.equal(id,teamId);calls.push('make');return positions;},
        showPositions:p=>{assert.equal(p,positions);calls.push('show');},clearPositions:()=>calls.push('clear'),
        setIntervalFn:fn=>{jobs.push(fn);return 7;},clearIntervalFn:id=>calls.push(['clear-timer',id])});
    return {runtime,calls,jobs,transition,setTeam:t=>team=t,setNow:t=>now=t,setRefresh:fn=>refresh=fn,setLoad:fn=>load=fn};
}

test('Gast lädt bestätigten Sektor vor Wechsel und startet Positionsanzeige erst danach',async()=>{
    const {runtime,calls}=setup(); await runtime.start();
    assert.deepEqual(calls.slice(0,7),['team',['load',123],'team',['enter',{world:'host'}],'make','position-start','show']);
    assert.equal(runtime.getPhase(),'active'); await runtime.stop();
    assert.equal(runtime.getPhase(),'closed'); assert.ok(calls.indexOf('position-stop')<calls.indexOf('leave'));
});

test('Gastgeber sendet bei Start und periodisch; kein paralleler Poll',async()=>{
    const {runtime,calls,jobs,setRefresh}=setup('host'); await runtime.start();
    let release; setRefresh(()=>new Promise(resolve=>release=resolve));
    const a=runtime.pulse(), b=runtime.pulse(); assert.equal(a,b);
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(calls.filter(c=>Array.isArray(c)&&c[0]==='publish').length,3);
    release(); await a; assert.equal(jobs.length,1); await runtime.stop();
});

test('Ende des Trupps sperrt Gast und verlangt explizite Recovery',async()=>{
    const {runtime,calls,setTeam}=setup(); await runtime.start();
    setTeam({id:teamId,status:'ended',host:'h',until:123});
    await assert.rejects(runtime.pulse(),/nicht mehr aktiv/);
    assert.equal(runtime.getPhase(),'failed');
    assert.ok(calls.includes('failPending')); assert.ok(calls.includes('quarantine'));
    await assert.rejects(runtime.stop(),/Wiederherstellung/);
    await runtime.recover(); assert.equal(runtime.getPhase(),'closed'); assert.ok(calls.includes('recover'));
});

test('Fehler nach Gastwechsel schützt den Gast auch bei fehlender Anzeige',async()=>{
    const {runtime,calls,setRefresh}=setup(); setRefresh(async()=>{throw Error('offline');});
    await assert.rejects(runtime.start(),/offline/); assert.equal(runtime.getPhase(),'failed');
    assert.ok(calls.includes('quarantine')); await runtime.recover();
});

test('Stop wartet auf den laufenden Netzwerkzugriff vor Rückkehr',async()=>{
    const {runtime,calls,setRefresh}=setup(); await runtime.start();
    let release; setRefresh(()=>new Promise(resolve=>release=resolve));
    const pending=runtime.pulse(); await new Promise(resolve=>setImmediate(resolve));
    const stopping=runtime.stop(); await new Promise(resolve=>setImmediate(resolve));
    assert.ok(!calls.includes('leave')); release(); await pending; await stopping;
    assert.equal(runtime.getPhase(),'closed'); assert.ok(calls.includes('leave'));
});

test('abgelaufene oder geänderte Sitzungsdaten vor Eintritt verhindern Weltwechsel',async()=>{
    const {runtime,calls,setLoad,setTeam}=setup();
    setLoad(async()=>{setTeam({id:teamId,status:'active',host:'h',until:124});return {teamId,world:{}};});
    await assert.rejects(runtime.start(),/nicht mehr aktiv/);
    assert.ok(!calls.some(c=>Array.isArray(c)&&c[0]==='enter'));
});

test('Serverzeit nach Ablauf unterbricht den Gast auch bei veraltetem aktivem Status',async()=>{
    const {runtime,calls,setNow}=setup(); await runtime.start(); setNow(123);
    await assert.rejects(runtime.pulse(),/nicht mehr aktiv/);
    assert.ok(calls.includes('quarantine')); await runtime.recover();
});

test('Ein neuer Trupp mit gleichem Gastgeber und Ablauf wird nicht verwechselt',async()=>{
    const {runtime,calls,setTeam}=setup(); await runtime.start();
    setTeam({id:'b'.repeat(32),status:'active',host:'h',until:123});
    await assert.rejects(runtime.pulse(),/nicht mehr aktiv/);
    assert.ok(calls.includes('quarantine')); await runtime.recover();
});

test('Sektor mit alter oder fehlender Generation darf nicht installiert werden',async()=>{
    for (const oldId of ['b'.repeat(32),undefined]) {
        const {runtime,calls,setLoad}=setup(); setLoad(async()=>({teamId:oldId,world:{}}));
        await assert.rejects(runtime.start(),/anderen Truppgeneration/);
        assert.ok(!calls.some(c=>Array.isArray(c)&&c[0]==='enter'));
    }
});
