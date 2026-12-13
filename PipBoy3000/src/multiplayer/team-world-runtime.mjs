// Koordination eines experimentellen Weltablaufs. Noch NICHT im Spiel aktiviert:
// Einladungsdauer, Reload/Tabs, Weltänderungen, Kampf und echte Fehler-UI sind
// nicht gelöst. callback-Verträge müssen serverbestätigt und sitzungsgebunden
// sein; clientseitige Zustandsanzeige ist keine Sicherheitsgrenze. Nur die
// neueren Authority-Adapter binden die ID; ältere Clients tun dies nicht.
// readTeam und loadSector müssen jeweils konsistente, sitzungsgebundene
// Snapshots liefern; der Vergleich selbst ersetzt keine Serverregeln.
export function createTeamWorldRuntime({role,teamId,host,until,readTeam,serverNow,publishSector,loadSector,transition,
    makePositions,showPositions,clearPositions,setIntervalFn=setInterval,clearIntervalFn=clearInterval,intervalMs=3000,
    setTimeoutFn=setTimeout,clearTimeoutFn=clearTimeout,pulseTimeoutMs=12000,transientErrorLimit=1,
    onTransientError=null,onRecovered=null}) {
    if (!['host','guest'].includes(role) || typeof teamId!=='string' || !/^[a-f0-9]{32}$/.test(teamId) || typeof host!=='string' || !host || !Number.isSafeInteger(until) ||
        [readTeam,serverNow,makePositions,showPositions,clearPositions,setIntervalFn,clearIntervalFn,setTimeoutFn,clearTimeoutFn].some(fn=>typeof fn!=='function') ||
        (role==='host' && typeof publishSector!=='function') ||
        (role==='guest' && (typeof loadSector!=='function' || !transition || ['enter','leave','checkpointFailed'].some(k=>typeof transition[k]!=='function') || typeof transition.session?.failPending!=='function')) ||
        !Number.isInteger(intervalMs) || intervalMs<1000 || intervalMs>10000 ||
        !Number.isInteger(pulseTimeoutMs) || pulseTimeoutMs<1000 || pulseTimeoutMs>60000 ||
        !Number.isInteger(transientErrorLimit) || transientErrorLimit<1 || transientErrorLimit>10)
        throw new Error('Trupp-Weltablauf unvollständig.');
    let phase='new', timer=null, positions=null, inFlight=null, activePulse=null, generation=0, failure=null, consecutiveErrors=0;
    const isFatalTeamError=error=>/Trupp nicht mehr aktiv|Sektor gehört zu einer anderen|Sektorstand vor Eintritt abgelaufen/i.test(error?.message || '');
    const teamCheck=async()=>{
        const team=await readTeam();
        const now=await serverNow();
        if (!team || team.id!==teamId || team.status!=='active' || team.host!==host || team.until!==until || !Number.isFinite(now) || now>=until)
            throw new Error('Trupp nicht mehr aktiv.');
        return true;
    };
    const stopTimer=()=>{if(timer!==null){clearIntervalFn(timer);timer=null;}};
    const hide=()=>{if(positions) positions.stop();clearPositions();};
    const fail=error=>{
        failure=error; generation++; stopTimer(); hide();
        if (role==='guest' && transition.phase==='active') {
            // Der Netzwerkfehler kann ein noch laufender Write sein. Nichts
            // abbrechen vortäuschen; Recovery muss dessen Abschluss abwarten.
            transition.session.failPending(); transition.checkpointFailed();
        }
        phase='failed';
    };
    const tick=async run=>{
        await teamCheck(); if (run!==generation) return;
        if (role==='host') await publishSector(until,teamId);
        if (run!==generation) return;
        await positions.refresh();
        if (run!==generation) return;
        await teamCheck();
    };
    const pulse=()=>{
        if (phase!=='active') return Promise.resolve(false);
        if (activePulse) return activePulse;
        const run=generation, operation=tick(run);
        inFlight=operation;
        // Der Zeitablauf bricht KEINEN Netzwerkzugriff ab. Das tatsächliche
        // Promise bleibt für Stop/Recovery erhalten, bis es wirklich endet.
        operation.then(()=>{if(inFlight===operation)inFlight=null;},()=>{if(inFlight===operation)inFlight=null;});
        let timeout;
        const deadline=new Promise((_,reject)=>{timeout=setTimeoutFn(()=>reject(new Error('Truppverbindung antwortet nicht.')),pulseTimeoutMs);});
        const task=Promise.race([operation,deadline]).then(()=>{
            if (run===generation) {
                const hadErrors = consecutiveErrors > 0;
                consecutiveErrors=0;
                if (hadErrors && typeof onRecovered==='function') {
                    try { onRecovered(); } catch {}
                }
            }
            return run===generation;
        }, error=>{
            if (run===generation) {
                consecutiveErrors++;
                if (isFatalTeamError(error) || consecutiveErrors>=transientErrorLimit) fail(error);
                else if (typeof onTransientError==='function') {
                    try { onTransientError(error, consecutiveErrors, transientErrorLimit); } catch {}
                }
            }
            throw error;
        }).finally(()=>clearTimeoutFn(timeout));
        activePulse=task;
        task.then(()=>{if(activePulse===task)activePulse=null;},()=>{if(activePulse===task)activePulse=null;});
        return task;
    };
    return Object.freeze({
        getPhase:()=>phase,
        getFailure:()=>failure,
        async start(){
            if (phase!=='new') throw new Error('Trupp-Weltablauf bereits gestartet.');
            phase='starting';
            try {
                await teamCheck();
                if (role==='host') await publishSector(until,teamId);
                else {
                    const snapshot=await loadSector(until,teamId);
                    if (!snapshot || snapshot.teamId!==teamId || !snapshot.world ||
                        (snapshot.isFresh!==undefined && typeof snapshot.isFresh!=='function')) throw new Error('Sektor gehört zu einer anderen Truppgeneration.');
                    // Ältere Testadapter besitzen keine Frist; sie bleiben
                    // Labor-Stubs und dürfen nicht produktiv eingesetzt werden.
                    const entryCheck=async()=>{
                        await teamCheck();
                        if (snapshot.isFresh && snapshot.isFresh()!==true) throw new Error('Sektorstand vor Eintritt abgelaufen.');
                        return true;
                    };
                    await entryCheck();
                    await transition.enter(snapshot.world,entryCheck);
                }
                // Erst nach Weltwechsel erstellen: die Adapter binden sich an
                // die Identität des aktuell installierten Game.state.
                positions=makePositions(teamId);
                if (!positions || ['start','stop','refresh','isActive','getVisible'].some(k=>typeof positions[k]!=='function'))
                    throw new Error('Positionsanzeige fehlt.');
                positions.start(); showPositions(positions);
                phase='active'; generation++;
                await pulse();
                if (phase!=='active') throw failure || new Error('Truppverbindung unterbrochen.');
                timer=setIntervalFn(()=>{pulse().catch(()=>{});},intervalMs);
            } catch(error) { if (phase!=='failed') fail(error); throw error; }
        },
        pulse,
        async recover(){
            if (role!=='guest' || phase!=='failed' || typeof transition.recover!=='function')
                throw new Error('Trupp-Wiederherstellung nicht verfügbar.');
            phase='recovering'; stopTimer(); hide();
            try {
                if (inFlight) await inFlight.catch(()=>{});
                await transition.recover(); phase='closed'; failure=null;
            } catch(error) {phase='failed'; failure=error; throw error;}
        },
        async stop(){
            if (!['active','failed'].includes(phase)) throw new Error('Trupp-Weltablauf nicht aktiv.');
            const failed=phase==='failed'; phase='stopping'; generation++; stopTimer(); hide();
            // Ein bereits gestarteter Firebase-Write ist nicht storniert.
            if (inFlight) await inFlight.catch(()=>{});
            if (role==='guest') {
                try {
                    if (failed) throw new Error('Gast-Rückkehr benötigt gesonderte Wiederherstellung.');
                    await transition.leave();
                } catch(error) {phase='failed'; failure=error; throw error;}
            }
            phase='closed';
        }
    });
}
