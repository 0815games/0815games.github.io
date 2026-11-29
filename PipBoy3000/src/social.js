// Freundschafts-Beta: Hinweise im Index sind nie Autorität. Der einzige
// maßgebliche Status liegt im sitzungsgeschützten Account-Paar. Nicht für die
// Breiter freigeben erst, wenn die dokumentierten Namensrisiken gelöst sind.
window.Social = {
    zugang: function() {
        const n = window.Network, state = window.Game && Game.state;
        if (!n || !n.db || !n.active || !n.myId || !n.sessionId || !n.auth ||
            !n.auth.currentUser || n.auth.currentUser.uid !== n.myId || !state || state.isGameOver)
            throw new Error('Freunde benötigen eine aktive Online-Spielsitzung.');
        return {uid:n.myId, session:n.sessionId, state};
    },
    namePruefen: function(name) {
        if (typeof name !== 'string' || name !== name.trim() || name.length < 3 || name.length > 80 || /[.#$\[\]/\u0000-\u001f\u007f]/.test(name))
            throw new Error('Name nicht geeignet: 3–80 Zeichen, ohne . # $ / [ ] oder Steuerzeichen.');
        return name;
    },
    paar: function(a, b) {
        if (typeof a !== 'string' || typeof b !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(a) || !/^[A-Za-z0-9_-]{1,128}$/.test(b) || a === b)
            throw new Error('Ungültiges Account-Paar.');
        return a < b ? `${a}/${b}` : `${b}/${a}`;
    },
    nochAktiv: function(ctx) {
        if (Network.myId !== ctx.uid || Network.sessionId !== ctx.session || !Network.active || !Network.auth.currentUser || Network.auth.currentUser.uid !== ctx.uid || Game.state !== ctx.state)
            throw new Error('Sitzung geändert. Bitte erneut öffnen.');
    },
    aktiviereName: async function() {
        const ctx = this.zugang(), name = this.namePruefen(ctx.state.playerName);
        const slot = String(ctx.state.saveSlot);
        if (!['0','1','2','3','4'].includes(slot)) throw new Error('Dieser Spielstand kann nicht registriert werden.');
        const save = (await Network.db.ref(`saves/${ctx.uid}/${slot}`).once('value')).val();
        this.nochAktiv(ctx);
        if (!save || save._deleted || save.playerName !== name) throw new Error('Bitte den Charakter zuerst online speichern und erneut versuchen.');
        await Network.db.ref(`experimentalSocialNames/${name}`).set({uid:ctx.uid, slot, session:ctx.session});
        this.nochAktiv(ctx);
        return name;
    },
    suche: async function(name) {
        const ctx = this.zugang(); name = this.namePruefen(name);
        const uid = (await Network.db.ref(`experimentalSocialNames/${name}/uid`).once('value')).val();
        this.nochAktiv(ctx);
        if (!uid) throw new Error('Kein registrierter Charakter mit diesem Namen gefunden.');
        if (uid === ctx.uid) throw new Error('Du kannst dich nicht selbst als Freund hinzufügen.');
        this.paar(ctx.uid, uid);
        return uid;
    },
    ladePaar: async function(a, b) {
        const path = `experimentalFriendPairs/${this.paar(a,b)}`;
        const [sender, status] = await Promise.all(['sender','status'].map(k => Network.db.ref(`${path}/${k}`).once('value')));
        return {sender:sender.val(), status:status.val()};
    },
    hinweis: function(owner, other) {
        return Network.db.ref(`experimentalFriendIndex/${owner}/${other}`).set(true);
    },
    sende: async function(name) {
        const ctx = this.zugang(), other = await this.suche(name);
        const pair = this.paar(ctx.uid, other);
        const vorhanden = await this.ladePaar(ctx.uid, other);
        this.nochAktiv(ctx);
        if (vorhanden.status === 'accepted') throw new Error('Ihr seid bereits befreundet.');
        if (vorhanden.status === 'pending') throw new Error(vorhanden.sender === ctx.uid ? 'Eine Anfrage an diesen Account ist bereits offen.' : 'Dieser Account hat dir bereits eine Anfrage gesendet.');
        // Der eigene Hinweis vor der Paar-Schreiboperation ermöglicht nach
        // einem Verbindungsabbruch beim nächsten Laden einen erneuten Zustellversuch.
        await this.hinweis(ctx.uid, other);
        this.nochAktiv(ctx);
        await Network.db.ref(`experimentalFriendPairs/${pair}`).set({sender:ctx.uid,status:'pending',session:ctx.session});
        this.nochAktiv(ctx);
        try { await this.hinweis(other, ctx.uid); }
        catch (e) { throw new Error('Anfrage gespeichert, Zustellung offen. Bitte aktualisieren, um erneut zuzustellen.'); }
    },
    entscheide: async function(other, status) {
        const ctx = this.zugang(), pair = this.paar(ctx.uid, other);
        if (!['accepted','declined','cancelled','removed'].includes(status)) throw new Error('Ungültige Aktion.');
        const record = await this.ladePaar(ctx.uid, other);
        this.nochAktiv(ctx);
        if (!record.sender || !record.status) throw new Error('Anfrage nicht mehr vorhanden.');
        await Network.db.ref(`experimentalFriendPairs/${pair}`).set({sender:record.sender,status,session:ctx.session});
        this.nochAktiv(ctx);
    },
    // Einladungstest: Die Zusage betritt noch keine Welt. Nur Statussignale,
    // die Firebase-Regeln prüfen Freundschaft, Sitzung und Ablauf unabhängig.
    einladungLaden: async function(other) {
        const ctx = this.zugang(), path = `experimentalInvitations/${this.paar(ctx.uid, other)}`;
        const values = await Promise.all(['sender','status','expiresAt'].map(k => Network.db.ref(`${path}/${k}`).once('value')));
        this.nochAktiv(ctx);
        const [sender,status,expiresAt] = values.map(s => s.val());
        return {sender,status,expiresAt};
    },
    serverZeit: async function(ctx) {
        const offset = (await Network.db.ref('.info/serverTimeOffset').once('value')).val();
        this.nochAktiv(ctx);
        if (typeof offset !== 'number' || !Number.isFinite(offset)) throw new Error('Serverzeit nicht verfügbar. Bitte Verbindung prüfen.');
        return Date.now() + offset;
    },
    einladungSenden: async function(other) {
        const ctx = this.zugang(), pair = this.paar(ctx.uid,other);
        const friendship = await this.ladePaar(ctx.uid,other);
        this.nochAktiv(ctx);
        if (friendship.status !== 'accepted') throw new Error('Einladungen gehen nur an bestätigte Freunde.');
        const now = await this.serverZeit(ctx);
        const current = await this.einladungLaden(other);
        this.nochAktiv(ctx);
        if ((current.status === 'pending' || current.status === 'accepted') && current.expiresAt > now)
            throw new Error('Für diesen Freund ist bereits ein Einladungstest offen.');
        await Network.db.ref(`experimentalInvitations/${pair}`).set({sender:ctx.uid,status:'pending',expiresAt:Math.floor(now+90000),session:ctx.session});
        this.nochAktiv(ctx);
    },
    einladungEntscheiden: async function(other, status) {
        const ctx = this.zugang(), pair = this.paar(ctx.uid,other);
        if (!['accepted','declined','cancelled','ended'].includes(status)) throw new Error('Ungültige Aktion.');
        const current = await this.einladungLaden(other), now = await this.serverZeit(ctx);
        this.nochAktiv(ctx);
        if (!current.sender || !Number.isFinite(current.expiresAt) || current.expiresAt <= now)
            throw new Error('Einladung abgelaufen. Bitte aktualisieren.');
        await Network.db.ref(`experimentalInvitations/${pair}`).set({sender:current.sender,status,expiresAt:current.expiresAt,session:ctx.session});
        this.nochAktiv(ctx);
    },
    liste: async function() {
        const ctx = this.zugang();
        const index = (await Network.db.ref(`experimentalFriendIndex/${ctx.uid}`).once('value')).val() || {};
        const result = [];
        for (const other of Object.keys(index)) {
            this.nochAktiv(ctx);
            let pair;
            try { pair = await this.ladePaar(ctx.uid, other); } catch (_) { continue; }
            if (!pair.status || !pair.sender || ['removed','declined','cancelled'].includes(pair.status)) continue;
            // Hinweis für die andere Seite nach einem abgebrochenen Versand reparieren.
            if (pair.status === 'pending' && pair.sender === ctx.uid) {
                try { await this.hinweis(other, ctx.uid); } catch (_) { /* beim nächsten Aktualisieren erneut */ }
            }
            const p = (await Network.db.ref(`players/${other}`).once('value')).val() || {};
            this.nochAktiv(ctx);
            const online = typeof p.lastSeen === 'number' && Date.now() - p.lastSeen < 120000 && Date.now() >= p.lastSeen - 30000;
            result.push({uid:other, sender:pair.sender, status:pair.status, name:typeof p.name === 'string' ? p.name : 'Unbekannter Charakter', online});
        }
        return result;
    }
};
