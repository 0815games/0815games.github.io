// LABOR, NICHT IM SPIEL AKTIVIERT. Ein originweiter Web Lock und ein
// persistenter Warnmarker koordinieren NUR kooperierende Tabs desselben
// Browserprofils. Andere Geräte, ältere Clients, bereits gestartete Writes,
// Speicherräumung, Browser-Crash und Server-Autorität sind nicht gelöst.
// Eine Browser-Sperre macht einen Netzwerk-Write nicht rückgängig.
const safeId=x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,128}$/.test(x) && !['__proto__','constructor','prototype'].includes(x);
const same=(a,b)=>!!a && !!b && ['version','account','slot','character','token'].every(k=>a[k]===b[k]);
export function createGuestTabCoordinator({locks,marker,fence,account,slot,character,isCurrent}) {
    if (!locks || typeof locks.request!=='function' || !marker || ['read','begin','clear'].some(k=>typeof marker[k]!=='function') ||
        (!fence || ['read','readPending','ensure','advance','begin','finish'].some(k=>typeof fence[k]!=='function')) ||
        !safeId(account) || !Number.isInteger(slot) || slot<0 || slot>4 || typeof character!=='string' || !character || character.length>80 ||
        typeof isCurrent!=='function') throw new Error('Tab-Koordination unvollständig.');
    // Der bestehende Marker gilt für die ganze Origin, nicht pro Account.
    // Deshalb müssen auch verschiedene Accounts dieselbe Sperre verwenden;
    // getrennte Account-Locks würden mit dem globalen Marker konkurrieren.
    const name='pipboy.coop.guest-saves.v1',issued=new WeakSet();
    const issue=revision=>{const ticket=Object.freeze({revision,account,slot,character});issued.add(ticket);return ticket;};
    const validTicket=ticket=>!!ticket && typeof ticket==='object' && issued.has(ticket) && ticket.account===account &&
        ticket.slot===slot && ticket.character===character && typeof ticket.revision==='string';
    const check=()=>{if(isCurrent()!==true)throw new Error('Sitzung oder Charakter geändert.');};
    // Nie bei einem fremden Tab warten und danach still speichern: der
    // zwischenzeitliche Charakterzustand wäre womöglich veraltet.
    const locked=fn=>locks.request(name,{mode:'exclusive',ifAvailable:true},async lock=>{
        if (!lock) throw new Error('Charakter in anderem Tab gesperrt.');
        check();return fn();
    });
    const noPending=()=>{if(fence.readPending()!==null)throw new Error('Ungewisser Schreibvorgang benötigt Klärung.');};
    const confirmed=async fn=>{
        if(typeof fn!=='function')throw new Error('Bestätigter Schreibvorgang fehlt.');
        const operation=fn();
        if(!operation || typeof operation.then!=='function')throw new Error('Schreibbestätigung fehlt.');
        if(await operation!==true)throw new Error('Schreibbestätigung fehlt.');
        check();
    };
    return Object.freeze({
        // Der aufrufende Tab muss den Heimatsave unter diesem Lock frisch
        // laden. Ein altes Speicherobjekt darf nicht mit einem neuen Ticket
        // kombiniert werden; das ist ein Vertrag, keine Serverautorisierung.
        async loadHome(load){
            return locked(async()=>{
                if(marker.read()!==null)throw new Error('Gast-Wiederherstellung erforderlich.');
                noPending();
                if(typeof load!=='function')throw new Error('Heimat-Ladevorgang fehlt.');
                const ticket=fence.ensure(),operation=load();
                if(!operation || typeof operation.then!=='function')throw new Error('Heimat-Ladebestätigung fehlt.');
                const home=await operation;check();
                if(!home || typeof home!=='object' || Array.isArray(home) || home.saveSlot!==slot || home.playerName!==character || home.isGameOver ||
                    marker.read()!==null || fence.read()!==ticket || fence.readPending()!==null)
                    throw new Error('Heimat-Ladebestätigung fehlt.');
                return Object.freeze({home,ticket:issue(ticket)});
            });
        },
        async ordinaryWrite(ticket,write){
            return locked(async()=>{
                if(marker.read()!==null)throw new Error('Gast-Wiederherstellung erforderlich.');
                noPending();
                if(!validTicket(ticket) || fence.read()!==ticket.revision)throw new Error('Veraltete Heimat-Schreibmarke.');
                // Vor dem Write drehen: auch ein verlorenes Ergebnis macht
                // alle anderen Snapshots ungültig und verlangt neues Laden.
                const pending=fence.begin(ticket.revision,{account,slot,character}),next=pending.token;
                await confirmed(write);
                if(marker.read()!==null || fence.read()!==next)throw new Error('Schreibmarke während Speicherung geändert.');
                fence.finish(pending);return Object.freeze({ticket:issue(next)});
            });
        },
        // Nur nach verlässlicher Aufklärung des früheren Server-Writes. Ein
        // lokales Timeout oder einfaches Lesen ist kein solcher Nachweis.
        async recoverOrdinary(expected,settle){
            return locked(async()=>{
                if(marker.read()!==null || !same(fence.readPending(),expected) || expected.account!==account || expected.slot!==slot || expected.character!==character || fence.read()!==expected.token)
                    throw new Error('Schreibvorgang stimmt nicht.');
                await confirmed(settle);
                if(marker.read()!==null || !same(fence.readPending(),expected) || fence.read()!==expected.token)
                    throw new Error('Schreibvorgang geändert.');
                fence.finish(expected);return true;
            });
        },
        async recover(expected,restore){
            return locked(async()=>{
                noPending();const found=marker.read();
                if (!same(found,expected) || found.account!==account || found.slot!==slot || found.character!==character)
                    throw new Error('Gastmarker oder Charakter stimmt nicht.');
                await confirmed(restore);
                if(!same(marker.read(),found))throw new Error('Gastmarker während Wiederherstellung geändert.');
                const previous=fence.ensure();fence.advance(previous);
                marker.clear(found);return true;
            });
        },
        startGuest(ticket){
            let deliver,deny,release;
            const ready=new Promise((resolve,reject)=>{deliver=resolve;deny=reject;});
            const hold=new Promise(resolve=>{release=resolve;});
            // Der tatsächliche Lock bleibt bis zur Auflösung von hold bestehen;
            // kein Timeout behauptet, dass ein laufender Write abgebrochen sei.
            const task=Promise.resolve().then(()=>locked(async()=>{
                noPending();if(marker.read()!==null)throw new Error('Ein Gastaufenthalt muss zuerst wiederhergestellt werden.');
                if(!validTicket(ticket) || fence.read()!==ticket.revision)throw new Error('Veraltete Heimat-Schreibmarke.');
                const revision=fence.advance(ticket.revision);
                const record=marker.begin({account,slot,character});check();
                let phase='active',pending=null;
                const markerCheck=()=>{check();if(!same(marker.read(),record) || fence.read()!==revision)throw new Error('Gastmarker oder Schreibmarke geändert.');};
                const run=fn=>{
                    if(phase!=='active' || pending)throw new Error('Gast-Tab nicht schreibbereit.');
                    markerCheck();
                    const op=(async()=>{await confirmed(fn);markerCheck();return true;})();
                    pending=op;
                    return op.then(value=>{pending=null;return value;},error=>{pending=null;phase='failed';throw error;});
                };
                const lease=Object.freeze({
                    getPhase:()=>phase,
                    record:Object.freeze({...record}),
                    checkpoint:run,
                    async finish(restore){
                        if(phase!=='active' || pending)throw new Error('Gast-Tab nicht rückkehrbereit.');
                        phase='closing';
                        try {
                            markerCheck();await confirmed(restore);markerCheck();marker.clear(record);
                            phase='closed';release();await task;return true;
                        } catch(error) {phase='failed';throw error;}
                    },
                    async abandon(){
                        if (!['active','failed'].includes(phase))throw new Error('Gast-Tab nicht abbrechbar.');
                        phase='abandoning';
                        // Promise-Ausgang statt Timeout abwarten; Marker bleibt.
                        if(pending) await pending.catch(()=>{});
                        phase='abandoned';release();await task;
                    }
                });
                deliver(lease);await hold;
            }));
            task.catch(deny);
            return ready;
        }
    });
}
