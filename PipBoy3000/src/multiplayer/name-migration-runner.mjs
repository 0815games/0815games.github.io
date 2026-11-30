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
        readClaim: (key,uid,slot) => read(`experimentalFoldedNames/${key}/${uid}/${slot}`),
        // Beide vollständigen Verzeichnisse sind ausschließlich für den
        // berechtigten Betreiber lesbar; normale Accounts lesen gezielt.
        readAllBindings: () => read('experimentalSocialNameBindings'),
        readAllClaims: () => read('experimentalFoldedNames')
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

// Vollständige Bestandsprüfung für den Betreiber. Die Ausgabe kann UIDs und
// Charakternamen enthalten und ist deshalb wie ein Datenbankbackup zu behandeln.
// Selbst ein fehlerfreier Befund beweist weder eine konsistente Server-Snapshot-
// Zeit noch, dass nach Abschluss keine Änderungen mehr stattfinden. Er ist
// ausdrücklich KEINE Freigabe für den ready-Zustand.
export async function auditNameDirectory(adapter) {
    const methods=['isCurrent','readPhase','readSaves','readAllBindings','readAllClaims'];
    if (!adapter || methods.some(method => typeof adapter[method] !== 'function')) throw new Error('Unvollständiger Prüfadapter.');
    const current = () => { if (!adapter.isCurrent()) throw new Error('Betreiber-Sitzung geändert.'); };
    const confirmed = async operation => {
        if (!operation || typeof operation.then !== 'function') throw new Error('Serverbestätigung fehlt.');
        const result=await operation; current(); return result;
    };
    const flatten = (tree, depth) => {
        const result=new Map();
        function walk(value, path) {
            if (value === null || value === undefined) return;
            if (path.length === depth) {
                if (typeof value !== 'string') throw new Error('Ungültiges Namensverzeichnis.');
                result.set(JSON.stringify(path), value); return;
            }
            if (typeof value !== 'object') throw new Error('Ungültiges Namensverzeichnis.');
            for (const [key,child] of Object.entries(value)) walk(child,[...path,key]);
        }
        walk(tree,[]); return result;
    };
    current();
    if (await confirmed(adapter.readPhase()) !== 'building') throw new Error('Prüfung benötigt die Phase building.');
    const initial=planNameMigration(await confirmed(adapter.readSaves()));
    validatePlan(initial);
    const expectedBindings=new Map(), expectedClaims=new Map();
    for (const [key,owners] of Object.entries(initial.index)) for (const [uid,slots] of Object.entries(owners)) for (const [slot,name] of Object.entries(slots)) {
        expectedBindings.set(JSON.stringify([uid,slot]),name);
        expectedClaims.set(JSON.stringify([key,uid,slot]),name);
    }
    const actualBindings=flatten(await confirmed(adapter.readAllBindings()),2);
    const actualClaims=flatten(await confirmed(adapter.readAllClaims()),3);
    const issues=[]; let total=0;
    const compare=(kind,expected,actual) => {
        for (const [path,value] of expected) {
            if (!actual.has(path) || actual.get(path) !== value) {
                total++; if (issues.length < 100) issues.push({kind,path:JSON.parse(path),expected:value,actual:actual.has(path)?actual.get(path):null});
            }
        }
        for (const [path,value] of actual) if (!expected.has(path)) {
            total++; if (issues.length < 100) issues.push({kind,path:JSON.parse(path),expected:null,actual:value});
        }
    };
    compare('binding',expectedBindings,actualBindings); compare('claim',expectedClaims,actualClaims);
    if (await confirmed(adapter.readPhase()) !== 'building') throw new Error('Migrationsphase geändert.');
    const latest=planNameMigration(await confirmed(adapter.readSaves())); validatePlan(latest);
    if (fingerprint(initial) !== fingerprint(latest)) throw new Error('Charakterdaten während der Prüfung geändert.');
    const stable = map => JSON.stringify([...map.entries()].sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0));
    const laterBindings=flatten(await confirmed(adapter.readAllBindings()),2);
    const laterClaims=flatten(await confirmed(adapter.readAllClaims()),3);
    if (stable(actualBindings) !== stable(laterBindings) || stable(actualClaims) !== stable(laterClaims))
        throw new Error('Namensverzeichnis während der Prüfung geändert.');
    if (await confirmed(adapter.readPhase()) !== 'building') throw new Error('Migrationsphase geändert.');
    return {characters:initial.characters, issueCount:total, issues, truncated:total>issues.length, inspectionOnly:true};
}
