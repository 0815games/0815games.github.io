// Experimenteller Backfill für einen authentifizierten Betreiber. Der Runner
// schaltet den Index NIEMALS frei und löscht keine bestehenden Daten. Er prüft
// vor und nach dem Schreiben die sichtbaren Saves und alle geschriebenen
// Einträge. Gleichzeitige Änderungen nach der Prüfung, unvollständige Firebase-
// Caches, alte Clients und Bereinigung alter Einträge sind damit nicht gelöst.
import {planNameMigration} from './name-migration.mjs';

function fingerprint(plan) {
    return JSON.stringify(Object.keys(plan.index).sort().map(key => [key,
        Object.keys(plan.index[key]).sort().map(uid => [uid,
            Object.keys(plan.index[key][uid]).sort().map(slot => [slot,plan.index[key][uid][slot]])])]));
}
function validatePlan(plan) {
    if (!plan.internallyConsistent) throw new Error('Migration wegen ungültiger Namen oder Konflikten gestoppt.');
}
export function createNameMigrationAdapter({db, isCurrent}) {
    if (!db || typeof db.ref !== 'function' || typeof isCurrent !== 'function')
        throw new Error('Unvollständiger Migrationsadapter.');
    const read = async path => (await db.ref(path).once('value')).val();
    return {
        isCurrent,
        readPhase: () => read('experimentalSocialCasePhase'),
        readSaves: () => read('saves'),
        writeBinding: (uid,slot,name) => db.ref(`experimentalSocialNameBindings/${uid}/${slot}`).set(name),
        writeClaim: (key,uid,slot,name) => db.ref(`experimentalFoldedNames/${key}/${uid}/${slot}`).set(name),
        readBinding: (uid,slot) => read(`experimentalSocialNameBindings/${uid}/${slot}`),
        readClaim: (key,uid,slot) => read(`experimentalFoldedNames/${key}/${uid}/${slot}`)
    };
}

export async function stageNameDirectory(adapter) {
    const methods=['isCurrent','readPhase','readSaves','writeBinding','writeClaim','readBinding','readClaim'];
    if (!adapter || methods.some(method => typeof adapter[method] !== 'function')) throw new Error('Unvollständiger Migrationsadapter.');
    const current = () => { if (!adapter.isCurrent()) throw new Error('Betreiber-Sitzung geändert.'); };
    const confirmed = async operation => {
        if (!operation || typeof operation.then !== 'function') throw new Error('Serverbestätigung fehlt.');
        const result = await operation; current(); return result;
    };
    current();
    if (await confirmed(adapter.readPhase()) !== 'building') throw new Error('Migration benötigt die Phase building.');
    const initial = planNameMigration(await confirmed(adapter.readSaves()));
    validatePlan(initial);
    for (const key of Object.keys(initial.index).sort()) {
        for (const uid of Object.keys(initial.index[key]).sort()) {
            for (const slot of Object.keys(initial.index[key][uid]).sort()) {
                const name=initial.index[key][uid][slot];
                current();
                await confirmed(adapter.writeBinding(uid,slot,name));
                await confirmed(adapter.writeClaim(key,uid,slot,name));
                if (await confirmed(adapter.readBinding(uid,slot)) !== name || await confirmed(adapter.readClaim(key,uid,slot)) !== name)
                    throw new Error('Namenseintrag nicht bestätigt.');
            }
        }
    }
    if (await confirmed(adapter.readPhase()) !== 'building') throw new Error('Migrationsphase geändert.');
    const latest = planNameMigration(await confirmed(adapter.readSaves()));
    validatePlan(latest);
    if (fingerprint(initial) !== fingerprint(latest)) throw new Error('Charakterdaten während der Migration geändert.');
    return {characters:initial.characters, keys:Object.keys(initial.index).length, phase:'building'};
}
