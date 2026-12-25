import {normalizeCharacterName, resolveNameClaims} from './multiplayer/name-lookup.mjs';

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
    freigebenName: async function(name, expectedSlot) {
        const n = window.Network;
        if (!n || !n.db || !n.active || !n.myId || !n.sessionId || !n.auth || !n.auth.currentUser || n.auth.currentUser.uid !== n.myId) return false;
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return false;
        let cleanName;
        try { cleanName = this.namePruefen(name); } catch (_) { return false; }
        const uid = n.myId;
        const slot = expectedSlot !== undefined && expectedSlot !== null ? String(expectedSlot) : null;
        if (this._autoNameKey) {
            try {
                const parsed = JSON.parse(this._autoNameKey);
                if (Array.isArray(parsed) && parsed[0] === uid && parsed[3] === cleanName && (!slot || parsed[2] === slot)) {
                    this._autoNameKey = null;
                }
            } catch (_) { this._autoNameKey = null; }
        }
        let released = false;
        const nameRef = n.db.ref(`experimentalSocialNames/${cleanName}`);
        try {
            if (typeof nameRef.remove === 'function') {
                await nameRef.remove();
            } else {
                await nameRef.set(null);
            }
            released = true;
        } catch (_) { /* fremder Claim oder noch aktiver Charakter: Serverregel blockiert sicher */ }
        if (slot && ['0', '1', '2', '3', '4'].includes(slot)) {
            const phase = await this.caseIndexPhase().catch(() => 'disabled');
            if (phase !== 'disabled') {
                const key = normalizeCharacterName(cleanName);
                const removeNode = async path => {
                    const ref = n.db.ref(path);
                    try {
                        if (typeof ref.remove === 'function') await ref.remove();
                        else await ref.set(null);
                    } catch (_) { /* ignore */ }
                };
                await Promise.all([
                    removeNode(`experimentalSocialNameBindings/${uid}/${slot}`),
                    removeNode(`experimentalFoldedNames/${key}/${uid}/${slot}`)
                ]);
            }
        }
        return released;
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
    // Neue Regeln sind für bestehende Clients optional: bis zur abgeschlossenen
    // Migration bleibt die bisherige exakte Suche aktiv. Nur der Betreiber darf
    // nach geprüfter vollständiger Migration auf ready schalten.
    caseIndexPhase: async function() {
        try {
            const value = (await Network.db.ref('experimentalSocialCasePhase').once('value')).val();
            if (value === null || value === 'disabled') return 'disabled';
            if (value === 'building' || value === 'ready') return value;
            throw new Error('Ungültiger Zustand des Namensverzeichnisses.');
        } catch (error) {
            if (error && (error.code === 'PERMISSION_DENIED' || error.code === 'permission-denied')) return 'disabled';
            throw error;
        }
    },
    caseIndexSchreiben: async function(uid, session, slot, name) {
        const phase = await this.caseIndexPhase();
        if (!Network.active || Network.myId !== uid || Network.sessionId !== session || !Network.auth || !Network.auth.currentUser || Network.auth.currentUser.uid !== uid)
            throw new Error('Sitzung geändert.');
        if (phase === 'disabled') return;
        const key = normalizeCharacterName(name);
        await Network.db.ref(`experimentalSocialNameBindings/${uid}/${slot}`).set(name);
        if (!Network.active || Network.myId !== uid || Network.sessionId !== session || !Network.auth || !Network.auth.currentUser || Network.auth.currentUser.uid !== uid)
            throw new Error('Sitzung geändert.');
        await Network.db.ref(`experimentalFoldedNames/${key}/${uid}/${slot}`).set(name);
    },
    aktiviereName: async function() {
        const ctx = this.zugang(), name = this.namePruefen(ctx.state.playerName);
        const slot = String(ctx.state.saveSlot);
        if (!['0','1','2','3','4'].includes(slot)) throw new Error('Dieser Spielstand kann nicht registriert werden.');
        const save = (await Network.db.ref(`saves/${ctx.uid}/${slot}`).once('value')).val();
        this.nochAktiv(ctx);
        if (ctx.state.playerName !== name || String(ctx.state.saveSlot) !== slot || ctx.state.isGameOver)
            throw new Error('Charakter geändert. Bitte erneut versuchen.');
        if (!save || save._deleted || save.playerName !== name) throw new Error('Bitte den Charakter zuerst online speichern und erneut versuchen.');
        await Network.db.ref(`experimentalSocialNames/${name}`).set({uid:ctx.uid, slot, session:ctx.session});
        this.nochAktiv(ctx);
        await this.caseIndexSchreiben(ctx.uid, ctx.session, slot, name);
        this.nochAktiv(ctx);
        if (ctx.state.playerName !== name || String(ctx.state.saveSlot) !== slot || ctx.state.isGameOver)
            throw new Error('Charakter geändert. Bitte erneut versuchen.');
        return name;
    },
    // Migration bestehender Charaktere nach Anmeldung: Die Cloud-Regeln prüfen
    // jeden Slot unabhängig und verweigern fremde oder veraltete Einträge.
    // Keine fremden Namen überschreiben; einzelne Konflikte melden und die
    // übrigen Slots weiter verarbeiten. Ein offline gebliebener Account kann
    // erst nach seiner nächsten Anmeldung migriert werden.
    registriereGespeicherteCharaktere: async function(saves) {
        const n = window.Network, uid = n && n.myId, session = n && n.sessionId;
        const aktuell = () => n && n.active && n.myId === uid && n.sessionId === session &&
            n.auth && n.auth.currentUser && n.auth.currentUser.uid === uid;
        if (!uid || !session || !aktuell()) throw new Error('Keine aktive Online-Sitzung.');
        const errors = [];
        for (const slot of ['0','1','2','3','4']) {
            if (!aktuell()) throw new Error('Sitzung geändert.');
            const save = saves && saves[slot];
            if (!save || save._deleted || save.isGameOver) continue;
            let name;
            try { name = this.namePruefen(save.playerName); }
            catch (error) { errors.push({slot, message:error.message}); continue; }
            try {
                await n.db.ref(`experimentalSocialNames/${name}`).set({uid, slot, session});
                if (!aktuell()) throw new Error('Sitzung geändert.');
                await this.caseIndexSchreiben(uid, session, slot, name);
            } catch (_) { errors.push({slot, message:'Name konnte nicht registriert werden.'}); }
            if (!aktuell()) throw new Error('Sitzung geändert.');
        }
        return errors;
    },
    // Erneuter Versuch für sämtliche eigenen Slots, nicht nur den aktuell
    // ausgewählten Charakter. Nur die eigenen Saves werden gelesen; die
    // Schreibregeln prüfen jede Namensbindung erneut am Server.
    registriereAlleCharaktere: async function() {
        const ctx = this.zugang();
        const connected = (await Network.db.ref('.info/connected').once('value')).val();
        this.nochAktiv(ctx);
        if (connected !== true) throw new Error('Keine Online-Verbindung.');
        const saves = (await Network.db.ref(`saves/${ctx.uid}`).once('value')).val() || {};
        this.nochAktiv(ctx);
        const errors = await this.registriereGespeicherteCharaktere(saves);
        this.nochAktiv(ctx);
        if (errors.length) throw new Error('Mindestens ein Charakter konnte nicht registriert werden.');
        // Ein neuer Charakter kann sich noch im ersten Cloud-Save befinden.
        await this.automatischRegistrieren();
        this.nochAktiv(ctx);
    },
    // Registrierung ist ein Best-Effort-Hinweis, nie Teil des Cloud-Saves.
    // Ein Konflikt darf keinen anderen Account überschreiben. Die Ansicht
    // meldet Fehler und versucht es erneut; Saves bleiben davon unabhängig.
    automatischRegistrieren: async function() {
        const ctx = this.zugang();
        const key = JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]);
        if (this._autoNameKey === key) return;
        // Ist beim Speichern noch eine frühere Anmeldung in Arbeit, deren
        // Fehler abwarten und danach erneut versuchen. Sonst könnte der erste
        // Versuch vor dem bestätigten Save scheitern und der Save-Versuch
        // unbemerkt ausfallen.
        if (this._autoNamePending && this._autoNamePending.key === key) {
            try { await this._autoNamePending.promise; } catch (_) { /* erneuter Versuch */ }
            this.nochAktiv(ctx);
            if (this._autoNameKey === key) return;
            if (JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]) !== key) return;
            return this.automatischRegistrieren();
        }
        const promise = this.aktiviereName();
        this._autoNamePending = {key, promise};
        try {
            await promise;
            this.nochAktiv(ctx);
            if (JSON.stringify([ctx.uid, ctx.session, String(ctx.state.saveSlot), ctx.state.playerName]) === key)
                this._autoNameKey = key;
        } finally {
            if (this._autoNamePending && this._autoNamePending.promise === promise) this._autoNamePending = null;
        }
    },
    sucheDetail: async function(name) {
        const ctx = this.zugang(); name = this.namePruefen(name);
        const phase = await this.caseIndexPhase();
        this.nochAktiv(ctx);
        let uid, proof = null;
        if (phase !== 'ready') {
            // Solange der Folded-Index noch nicht global auf 'ready' steht,
            // kanonische Schreibweisen (exakt, GROSS, klein, Titel) prüfen und
            // bei mehreren verschiedenen Treffer-UIDs abbrechen.
            const nfc = name.normalize('NFC');
            const upper = nfc.toUpperCase().normalize('NFC');
            const lower = nfc.toLowerCase().normalize('NFC');
            const title = lower.charAt(0).toUpperCase() + lower.slice(1);
            const titleWords = lower.replace(/(^|[\s_-])(\S)/g, (_, sep, ch) => sep + ch.toUpperCase());
            const variants = [];
            for (const candidate of [name, upper, lower, title, titleWords]) {
                if (variants.includes(candidate)) continue;
                try { this.namePruefen(candidate); variants.push(candidate); } catch (_) {}
            }
            const foundUids = new Set();
            for (const variant of variants) {
                let val = null;
                try {
                    val = (await Network.db.ref(`experimentalSocialNames/${variant}/uid`).once('value')).val();
                } catch (err) {
                    this.nochAktiv(ctx);
                    const code = err && (err.code || err.message || '');
                    if (/permission[_ -]?denied/i.test(String(code))) continue;
                    throw err;
                }
                this.nochAktiv(ctx);
                if (typeof val === 'string' && val) foundUids.add(val);
            }
            if (foundUids.size > 1) throw new Error('Name ist mehrdeutig; bitte Identität klären.');
            uid = foundUids.size === 1 ? [...foundUids][0] : null;
        } else {
            const key = normalizeCharacterName(name);
            const raw = (await Network.db.ref(`experimentalFoldedNames/${key}`).once('value')).val();
            this.nochAktiv(ctx);
            if (raw !== null && (typeof raw !== 'object' || Array.isArray(raw))) throw new Error('Namensverzeichnis enthält ungültige Einträge.');
            const claims = [];
            for (const [owner, slots] of Object.entries(raw || {})) {
                if (!slots || typeof slots !== 'object') throw new Error('Namensverzeichnis enthält ungültige Einträge.');
                for (const [slot, original] of Object.entries(slots)) {
                    if (!/^[0-4]$/.test(slot)) throw new Error('Namensverzeichnis enthält ungültige Einträge.');
                    claims.push({uid:owner, slot:Number(slot), name:original});
                    if (claims.length > 50) throw new Error('Namensverzeichnis nicht sicher prüfbar.');
                }
            }
            uid = await resolveNameClaims(name, claims, async claim => {
                try {
                    const actual = (await Network.db.ref(`experimentalSocialNameBindings/${claim.uid}/${claim.slot}`).once('value')).val();
                    this.nochAktiv(ctx);
                    return actual === claim.name;
                } catch (err) {
                    this.nochAktiv(ctx);
                    const code = err && (err.code || err.message || '');
                    if (/permission[_ -]?denied/i.test(String(code))) return false;
                    throw err;
                }
            });
            const selected = claims.find(claim => claim.uid === uid);
            if (selected) proof = {lookupKey:key, lookupSlot:String(selected.slot), lookupName:selected.name};
        }
        this.nochAktiv(ctx);
        if (!uid) throw new Error('Kein registrierter Charakter mit diesem Namen gefunden.');
        if (uid === ctx.uid) throw new Error('Du kannst dich nicht selbst als Freund hinzufügen.');
        this.paar(ctx.uid, uid);
        return {uid, proof};
    },
    suche: async function(name) {
        return (await this.sucheDetail(name)).uid;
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
        const ctx = this.zugang(), result = await this.sucheDetail(name), other = result.uid;
        const pair = this.paar(ctx.uid, other);
        const vorhanden = await this.ladePaar(ctx.uid, other);
        this.nochAktiv(ctx);
        if (vorhanden.status === 'accepted') throw new Error('Ihr seid bereits befreundet.');
        if (vorhanden.status === 'pending') throw new Error(vorhanden.sender === ctx.uid ? 'Eine Anfrage an diesen Account ist bereits offen.' : 'Dieser Account hat dir bereits eine Anfrage gesendet.');
        // Der eigene Hinweis vor der Paar-Schreiboperation ermöglicht nach
        // einem Verbindungsabbruch beim nächsten Laden einen erneuten Zustellversuch.
        await this.hinweis(ctx.uid, other);
        this.nochAktiv(ctx);
        await Network.db.ref(`experimentalFriendPairs/${pair}`).set({sender:ctx.uid,status:'pending',session:ctx.session, ...(result.proof || {})});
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
    einladungEntscheiden: async function(other, status, expected = null) {
        const ctx = this.zugang(), pair = this.paar(ctx.uid,other);
        if (!['accepted','declined','cancelled','ended'].includes(status)) throw new Error('Ungültige Aktion.');
        const current = await this.einladungLaden(other), now = await this.serverZeit(ctx);
        this.nochAktiv(ctx);
        if (!current.sender || !Number.isFinite(current.expiresAt) || current.expiresAt <= now)
            throw new Error('Einladung abgelaufen. Bitte aktualisieren.');
        if (expected && (current.sender !== expected.sender || current.status !== expected.status || current.expiresAt !== expected.expiresAt))
            throw new Error('Einladung hat sich geändert. Bitte erneut prüfen.');
        await Network.db.ref(`experimentalInvitations/${pair}`).set({sender:current.sender,status,expiresAt:current.expiresAt,session:ctx.session});
        this.nochAktiv(ctx);
    },
    // Zeitlich begrenzte Trupp-Reservierung. Gegenseitige Reservierungen sind
    // Voraussetzung für "bereit"; sie betreten noch keine gemeinsame Welt.
    truppLease: async function(uid, now) {
        const ctx = this.zugang();
        if (uid !== ctx.uid) this.paar(ctx.uid,uid);
        const path = `experimentalTeamLeases/${uid}`;
        const read = async key => (await Network.db.ref(`${path}/${key}`).once('value')).val();
        const [state,until] = await Promise.all(['state','until'].map(read));
        this.nochAktiv(ctx);
        if (state !== 'held' || !Number.isFinite(until) || until <= now) return {state:'free'};
        const peer = await read('peer');
        const session = uid === ctx.uid ? await read('session') : null;
        this.nochAktiv(ctx);
        return {state,until,peer,session};
    },
    truppStatus: async function(other, invitation, now) {
        const ctx = this.zugang(); this.paar(ctx.uid,other);
        if (!invitation || invitation.status !== 'accepted' || invitation.expiresAt <= now) return {status:'inactive'};
        const own = await this.truppLease(ctx.uid,now);
        this.nochAktiv(ctx);
        if (own.state === 'held' && own.session !== ctx.session) return {status:'old',reserved:true};
        if (own.state === 'held') this._teamReservation = {uid:ctx.uid,session:ctx.session,peer:own.peer,until:own.until};
        if (own.state === 'held' && (own.peer !== other || own.until !== invitation.expiresAt)) return {status:'own-busy',reserved:true};
        let remote;
        try { remote = await this.truppLease(other,now); }
        catch (e) {
            if (e && (e.code === 'PERMISSION_DENIED' || e.code === 'permission-denied')) return {status:'peer-busy',reserved:own.state === 'held'};
            throw e;
        }
        this.nochAktiv(ctx);
        if (remote.state === 'held' && (remote.peer !== ctx.uid || remote.until !== invitation.expiresAt)) return {status:'peer-busy',reserved:own.state === 'held'};
        if (own.state === 'held') {
            this._teamReservation = {uid:ctx.uid,session:ctx.session,peer:other,until:own.until};
            return {status:remote.state === 'held' ? 'ready' : 'waiting'};
        }
        return {status:'available'};
    },
    truppReservieren: async function(other) {
        const ctx = this.zugang(), invitation = await this.einladungLaden(other), now = await this.serverZeit(ctx);
        const current = await this.truppStatus(other,invitation,now);
        this.nochAktiv(ctx);
        if (current.status !== 'available') throw new Error(current.status === 'inactive' ? 'Test-Einladung ist abgelaufen.' : 'Truppreservierung nicht verfügbar. Bitte aktualisieren.');
        const record = {peer:other,state:'held',until:invitation.expiresAt,session:ctx.session};
        await Network.db.ref(`experimentalTeamLeases/${ctx.uid}`).set(record);
        this.nochAktiv(ctx);
        this._teamReservation = {uid:ctx.uid,session:ctx.session,peer:other,until:record.until};
    },
    truppVerlassen: async function(expectedPeer) {
        const ctx = this.zugang(), path = `experimentalTeamLeases/${ctx.uid}`;
        const keys = ['peer','state','until'];
        const parts = await Promise.all(keys.map(k => Network.db.ref(`${path}/${k}`).once('value')));
        this.nochAktiv(ctx);
        const [peer,state,until] = parts.map(p=>p.val());
        if (state !== 'held') { this._teamReservation = null; return; }
        if (expectedPeer && peer !== expectedPeer) return;
        this.paar(ctx.uid,peer);
        if (!Number.isFinite(until)) throw new Error('Ungültige Truppreservierung.');
        await Network.db.ref(path).set({peer,state:'released',until,session:ctx.session});
        this.nochAktiv(ctx); this._teamReservation = null;
    },
    truppBeimLogoutFreigeben: async function() {
        const ctx = this.zugang(), record = this._teamReservation;
        if (!record || record.uid !== ctx.uid || record.session !== ctx.session) return;
        await Network.db.ref(`experimentalTeamLeases/${ctx.uid}`).set({peer:record.peer,state:'released',until:record.until,session:ctx.session});
        if (this._teamReservation === record) this._teamReservation = null;
    },
    // Lesende Kartenvorschau: niemals Game.state des Gastes verändern.
    // Nur die vom Gastgeber tatsächlich sichtbaren Felder werden übertragen.
    vorschauSenden: async function(other, invitation, now) {
        const ctx = this.zugang(), state = ctx.state;
        this.paar(ctx.uid,other);
        if (!invitation || invitation.status !== 'accepted' || invitation.sender !== ctx.uid ||
            invitation.expiresAt <= now || state.dungeonLevel || !['map','friends'].includes(state.view)) return false;
        if (!Array.isArray(state.currentMap) || state.currentMap.length !== 50 || !state.player || !state.sector ||
            !Number.isInteger(state.player.x) || !Number.isInteger(state.player.y) ||
            state.player.x < 0 || state.player.x >= 50 || state.player.y < 0 || state.player.y >= 50 ||
            typeof Game.checkLineOfSight !== 'function') return false;
        let map = '';
        for (let y=0; y<50; y++) {
            if (!Array.isArray(state.currentMap[y]) || state.currentMap[y].length !== 50) return false;
            for (let x=0; x<50; x++) {
                const tile = state.currentMap[y][x];
                if (typeof tile !== 'string' || tile.length !== 1) return false;
                const visible = Math.hypot(x-state.player.x,y-state.player.y) <= 10 && Game.checkLineOfSight(state.player.x,state.player.y,x,y);
                map += visible ? tile : ' ';
            }
        }
        const data = {map,x:state.player.x,y:state.player.y,sectorX:state.sector.x,sectorY:state.sector.y,
            updatedAt:Math.floor(now),expiresAt:invitation.expiresAt,session:ctx.session};
        this.nochAktiv(ctx);
        await Network.db.ref(`experimentalWorldPreview/${ctx.uid}/${other}`).set(data);
        this.nochAktiv(ctx);
        return true;
    },
    vorschauLaden: async function(host) {
        const ctx = this.zugang(); this.paar(ctx.uid,host);
        const invitation = await this.einladungLaden(host), now = await this.serverZeit(ctx);
        if (invitation.status !== 'accepted' || invitation.sender !== host || invitation.expiresAt <= now)
            throw new Error('Keine bestätigte Test-Einladung für diese Vorschau.');
        const path = `experimentalWorldPreview/${host}/${ctx.uid}`;
        const keys = ['map','x','y','sectorX','sectorY','updatedAt','expiresAt'];
        let values;
        try { values = await Promise.all(keys.map(k => Network.db.ref(`${path}/${k}`).once('value'))); }
        catch (_) { throw new Error('Noch keine aktuelle Vorschau verfügbar. Bitte in wenigen Sekunden erneut versuchen.'); }
        this.nochAktiv(ctx);
        const latest = await this.einladungLaden(host), latestNow = await this.serverZeit(ctx);
        this.nochAktiv(ctx);
        if (latest.status !== 'accepted' || latest.sender !== host || latest.expiresAt !== invitation.expiresAt || latest.expiresAt <= latestNow)
            throw new Error('Test-Einladung ist nicht mehr aktiv.');
        const result = Object.fromEntries(keys.map((k,i)=>[k,values[i].val()]));
        if (typeof result.map !== 'string' || result.map.length !== 2500 || result.expiresAt !== invitation.expiresAt ||
            !Number.isFinite(result.updatedAt) || latestNow - result.updatedAt >= 30000 || result.updatedAt > latestNow + 30000 ||
            !Number.isInteger(result.x) || !Number.isInteger(result.y) || result.x < 0 || result.x >= 50 || result.y < 0 || result.y >= 50 ||
            !Number.isInteger(result.sectorX) || !Number.isInteger(result.sectorY))
            throw new Error('Noch keine aktuelle Vorschau verfügbar. Bitte in wenigen Sekunden erneut versuchen.');
        result.remainingMs = Math.max(0, Math.min(result.expiresAt - latestNow, result.updatedAt + 30000 - latestNow));
        return result;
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
            let p = {};
            try {
                p = (await Network.db.ref(`players/${other}`).once('value')).val() || {};
            } catch (_) {
                p = {};
            }
            this.nochAktiv(ctx);
            const online = typeof p.lastSeen === 'number' && Date.now() - p.lastSeen < 120000 && Date.now() >= p.lastSeen - 30000;
            const lvl = Number.isInteger(p.lvl) && p.lvl > 0 ? p.lvl : null;
            const sector = p.sector && Number.isInteger(p.sector.x) && Number.isInteger(p.sector.y)
                ? {x:p.sector.x, y:p.sector.y} : null;
            const game = typeof p.game === 'string' && p.game.trim() ? p.game.trim().slice(0, 60) : (online ? 'Pip-Boy 3003' : null);
            const activity = typeof p.activity === 'string' && p.activity.trim() ? p.activity.trim().slice(0, 60) : null;
            result.push({uid:other, sender:pair.sender, status:pair.status, name:typeof p.name === 'string' ? p.name : 'Unbekannter Charakter', online, lvl, sector, game, activity});
        }
        return result;
    }
};
