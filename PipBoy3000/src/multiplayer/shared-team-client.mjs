// Experimenteller Handschlag. Kein Nachweis für Spiel-/Weltaktionen und nicht
// an den Spielfluss angeschlossen. Regeln prüfen die eigentliche Autorisierung.
export function createSharedTeamClient(network, getState, other) {
    if (!network || typeof getState !== 'function') throw new Error('Netzwerk oder Spielzustand fehlt.');
    const uid = network.myId, session = network.sessionId, state = getState();
    const validId = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(x);
    if (!validId(uid) || !validId(other) || uid === other || typeof session !== 'string' || !session || !state)
        throw new Error('Ungültige Trupp-Sitzung.');
    const [a,b] = [uid,other].sort();
    const path = `experimentalSharedTeam/${a}/${b}`;
    const check = () => {
        if (!network.db || !network.active || network.myId !== uid || network.sessionId !== session ||
            !network.auth?.currentUser || network.auth.currentUser.uid !== uid || getState() !== state || state.isGameOver)
            throw new Error('Sitzung oder Charakter geändert.');
    };
    const expected = value => {
        if (!value || (value.host !== a && value.host !== b) || !Number.isSafeInteger(value.until) || value.until <= 0)
            throw new Error('Ungültige Truppdaten.');
    };
    // Bestätigung kann trotz lokalem Sitzungswechsel am Server erfolgt sein;
    // ein Fehler nach await darf deshalb nicht als Rücknahme verstanden werden.
    const write = async (method, value) => {
        check();
        const operation = network.db.ref(path)[method](value);
        if (!operation || typeof operation.then !== 'function') throw new Error('Serverbestätigung fehlt.');
        await operation;
        check();
    };
    return Object.freeze({
        async propose(until) {
            const record = {host:uid, status:'waiting', until, writer:uid, writerSession:session,
                [uid === a ? 'aSession' : 'bSession']:session};
            expected(record);
            await write('set',record);
        },
        async accept(proposal) {
            expected(proposal);
            if (proposal.host !== other || proposal.status !== 'waiting') throw new Error('Kein passender Truppvorschlag.');
            await write('update',{host:proposal.host,until:proposal.until,status:'active',writer:uid,writerSession:session,
                [uid === a ? 'aSession' : 'bSession']:session});
        },
        async end(observed) {
            expected(observed);
            if (observed.status !== 'waiting' && observed.status !== 'active') throw new Error('Keine laufende Truppanfrage.');
            await write('update',{host:observed.host,until:observed.until,status:'ended',writer:uid,writerSession:session});
        },
        async read() {
            check();
            // Parent und Sitzungsmarker sind absichtlich nicht lesbar. Die
            // einzelnen Werte können gleichzeitig geändert werden: nur Anzeige!
            const values = await Promise.all(['host','status','until'].map(async key =>
                (await network.db.ref(`${path}/${key}`).once('value')).val()));
            check();
            const [host,status,until] = values;
            if (host === null && status === null && until === null) return null;
            const result = {host,status,until}; expected(result);
            if (!['waiting','active','ended'].includes(status)) throw new Error('Ungültiger Truppstatus.');
            return result;
        }
    });
}
