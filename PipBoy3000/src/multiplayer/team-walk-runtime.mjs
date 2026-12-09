// Verbindet zwei bestehende LABOR-Modelle. Kein Spielfeature: andere
// Eingabewege, Timer, Auth, Speicherschutz, Host-Schutz und Gerätebetrieb sind
// nicht abgedeckt. Der World-Runtime-Poll erkennt Ausfälle nur zeitverzögert;
// Netzwerkoperationen und pausierte Browser-Timer werden nicht abgebrochen.
export function createTeamWalkRuntime({runtime,makeWalker}) {
    if (!runtime || ['getPhase','start','pulse','stop','recover'].some(k=>typeof runtime[k]!=='function') || typeof makeWalker!=='function')
        throw new Error('Laufablauf unvollständig.');
    let phase='new',walker=null;
    const shutWalker=()=>{
        if (!walker) return;
        const previous=walker;walker=null;
        previous.stop();
    };
    const stillActive=()=>phase==='active' && runtime.getPhase()==='active';
    return Object.freeze({
        getPhase(){return phase==='active' && runtime.getPhase()!=='active'?'failed':phase;},
        async start(){
            if (phase!=='new') throw new Error('Laufablauf bereits gestartet.');
            phase='starting';
            try {
                // Gastwechsel und erster Positionspoll müssen abgeschlossen
                // sein, bevor überhaupt ein Laufcontroller erzeugt wird.
                await runtime.start();
                if (runtime.getPhase()!=='active') throw new Error('Truppverbindung nicht aktiv.');
                walker=makeWalker();
                if (!walker || ['start','move','stop'].some(k=>typeof walker[k]!=='function')) {walker=null;throw new Error('Laufcontroller fehlt.');}
                walker.start();
                if (runtime.getPhase()!=='active') throw new Error('Truppverbindung nicht aktiv.');
                phase='active';
            } catch(error) {phase='failed';if(walker) {try {shutWalker();} catch {} }throw error;}
        },
        move(dx,dy){
            if (!stillActive()) {
                if (phase==='active') {phase='failed';shutWalker();}
                throw new Error('Laufablauf nicht aktiv.');
            }
            try {return walker.move(dx,dy);}
            catch(error){phase='failed';try {shutWalker();} catch {} throw error;}
        },
        async pulse(){
            if (!stillActive()) throw new Error('Laufablauf nicht aktiv.');
            try {return await runtime.pulse();}
            catch(error) {phase='failed';try {shutWalker();} catch {} throw error;}
        },
        rebindWalker(){
            if (!stillActive()) throw new Error('Laufablauf nicht aktiv.');
            shutWalker();
            walker=makeWalker();
            if (!walker || ['start','move','stop'].some(k=>typeof walker[k]!=='function')) {walker=null;throw new Error('Laufcontroller fehlt.');}
            walker.start();
            return true;
        },
        async stop(){
            if (!['active','failed'].includes(phase)) throw new Error('Laufablauf nicht aktiv.');
            phase='stopping';
            try {
                shutWalker();
                // Laufbefehle sind bereits gesperrt, bevor etwaige Netzwerk-
                // Writes und der gesicherte Gast-Rückwechsel abgewartet werden.
                await runtime.stop();phase='closed';
            } catch(error) {phase='failed';throw error;}
        },
        async recover(){
            if (phase!=='failed' && !(phase==='active' && runtime.getPhase()==='failed')) throw new Error('Lauf-Wiederherstellung nicht verfügbar.');
            phase='recovering';
            try {shutWalker();await runtime.recover();phase='closed';}
            catch(error){phase='failed';throw error;}
        }
    });
}
