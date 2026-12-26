// [2026-02-22 02:00:00] network.js - Safe Name Release & RIP Highscore Logic

// Noch nicht durch einen Weltbeitritt aktiviert. Die Sperre verhindert die
// bekannten Save-/Lösch-Einstiegspunkte während eines Übergangs. Sie ist kein
// serverseitiges Sicherheitsmerkmal, keine Eingabesperre und keine
// Absturzsicherung. Ausschließlich ein mit dem Sperrtoken gebundener Heimat-
// Snapshot darf über eine konservative Projektion in den Cloud-Slot gelangen.
window.CoopSaveGuard = (() => {
    let token = null, generation = 0, binding = null;
    return Object.freeze({
        isLocked: () => token !== null,
        generation: () => generation,
        lock: () => {
            if (token !== null) throw new Error('Speicherschutz bereits aktiv.');
            generation++; token = Object.freeze({}); return token;
        },
        bindHome: proof => {
            if (token === null || proof !== token || binding) throw new Error('Ungültige Speicherschutz-Bindung.');
            const network=window.Network, state=window.Game && window.Game.state, projection=window.CoopGuestProjection;
            if (!projection || typeof projection.captureHome !== 'function' || typeof projection.mergeGuestProgress !== 'function' ||
                !network || !network.active || !network.myId || !network.sessionId || !network.auth || !network.auth.currentUser ||
                network.auth.currentUser.uid !== network.myId) throw new Error('Gast-Speicherschutz nicht bereit.');
            const home=projection.captureHome(state);
            binding={uid:network.myId,session:network.sessionId,home,projection,baseRevision:network.saveRevision};
        },
        project: (proof, slot, state) => {
            const network=window.Network, current=window.Game && window.Game.state;
            if (token === null || proof !== token || !binding) throw new Error('Speicherschutz aktiv.');
            if (!network || !network.active || network.myId !== binding.uid || network.sessionId !== binding.session ||
                !network.auth || !network.auth.currentUser || network.auth.currentUser.uid !== binding.uid ||
                !current || current.saveSlot !== binding.home.saveSlot || current.playerName !== binding.home.playerName || current.isGameOver ||
                slot !== binding.home.saveSlot) throw new Error('Sitzung oder Charakter geändert.');
            return binding.projection.mergeGuestProgress(binding.home,state);
        },
        noteConfirmed: (proof, slot, state, revision) => {
            if (token !== null && proof === token && binding && slot === binding.home.saveSlot &&
                (!binding.confirmed || revision > binding.confirmed.revision))
                binding.confirmed={revision, state:JSON.parse(JSON.stringify(state))};
        },
        releaseHome: async proof => {
            if (token === null || proof !== token || !binding) throw new Error('Ungültige Speicherschutz-Freigabe.');
            const network=window.Network, captured=binding;
            // Beim Vergleich wird die Reihenfolge der Objektschlüssel ignoriert;
            // alle nicht persönlichen Felder müssen aus dem Heimatstand stammen.
            const stable = value => JSON.stringify(value, function(key, item) {
                if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
                return Object.fromEntries(Object.keys(item).sort().map(k=>[k,item[k]]));
            });
            const check = () => {
                if (binding !== captured || token !== proof) throw new Error('Speicherschutz geändert.');
                const state=window.Game && window.Game.state;
                const expected=window.CoopSaveGuard.project(proof,captured.home.saveSlot,state);
                if (stable(state) !== stable(expected)) throw new Error('Heimatwelt noch nicht wiederhergestellt.');
            };
            check();
            await network.flushSavesForSlot(captured.home.saveSlot);
            check();
            const key=JSON.stringify([captured.uid,captured.session,String(captured.home.saveSlot)]);
            const outcome=network.saveOutcomes.get(key);
            if (!outcome || !(outcome.saved > captured.baseRevision) || !captured.confirmed ||
                captured.confirmed.revision !== outcome.started || captured.confirmed.revision !== outcome.saved ||
                stable(window.Game.state) !== stable(captured.confirmed.state))
                throw new Error('Aktueller Heimatstand nicht bestätigt.');
            binding=null; token=null;
        },
        // Nur experimenteller Slotjournal-Pfad, nicht im Produktivfluss
        // aktiviert. Ein Callback und ein lokaler Beleg sind kein Beweis für
        // einen vertrauenswürdigen Server oder vollständige Geräteexklusivität.
        // Nach unklarer Serverantwort bleiben lokale Sperren aktiv, auch wenn
        // der Server die Freigabe möglicherweise schon durchgeführt hat.
        releaseJournalHome: async (proof, expected, releaseSlot) => {
            if (token===null || proof!==token || !binding || !expected || typeof releaseSlot!=='function' ||
                !Number.isInteger(expected.slot) || !/^[a-f0-9]{32}$/.test(expected.lockId) || !/^[a-f0-9]{64}$/.test(expected.digest))
                throw new Error('Slotjournal-Freigabe nicht bereit.');
            const network=window.Network,captured=binding;
            const stable=value=>JSON.stringify(value,function(key,item){return item && typeof item==='object' && !Array.isArray(item)?
                Object.fromEntries(Object.keys(item).sort().map(k=>[k,item[k]])):item;});
            const check=()=>{
                if(binding!==captured||token!==proof||!window.CoopInputGuard?.isLocked()||!window.CoopWalkActionGuard?.isBlocked()||
                    !network.active||network.myId!==captured.uid||network.sessionId!==captured.session||network.auth?.currentUser?.uid!==captured.uid||
                    expected.slot!==captured.home.saveSlot)throw new Error('Slotjournal-Freigabe nicht geschützt.');
                const state=window.Game && window.Game.state,projected=window.CoopSaveGuard.project(proof,expected.slot,state);
                if(stable(state)!==stable(projected))throw new Error('Heimatwelt noch nicht wiederhergestellt.');
                return stable(state);
            };
            const before=check();await network.flushSavesForSlot(expected.slot);
            if(check()!==before)throw new Error('Heimatstand vor Freigabe geändert.');
            const result=await releaseSlot();
            if(!result||result.status!=='released'||result.slot!==expected.slot||result.lockId!==expected.lockId||result.digest!==expected.digest)
                throw new Error('Slotfreigabe nicht bestätigt.');
            if(check()!==before)throw new Error('Heimatstand während Freigabe geändert.');
            binding=null;token=null;
        },
        unlock: proof => {
            if (token === null || proof !== token || binding) throw new Error('Ungültige Speicherschutz-Freigabe.');
            token = null;
        },
        // Nur für nachweislich vor dem Weltwechsel (ohne aktiven Server-Lock und
        // ohne Bootmarker) abgebrochene Koop-Beitrittsversuche.
        abortPreSwap: proof => {
            if (token === null || proof !== token) throw new Error('Ungültige Speicherschutz-Freigabe.');
            if (window.CoopReloadBarrier && typeof window.CoopReloadBarrier.isBlocked === 'function' && window.CoopReloadBarrier.isBlocked()) {
                throw new Error('Wiederherstellungsmarker noch aktiv.');
            }
            binding = null;
            token = null;
        }
    });
})();

const Network = window.Network = {
    db: null,
    auth: null,
    myId: null,
    myDisplayName: null,
    otherPlayers: {},
    active: false,
    heartbeatInterval: null,
    consecutiveHeartbeatFails: 0,
    connectionOnline: true,
    lastConnectedAt: 0,
    _connectedRef: null,
    _connectedListener: null,
    _browserMonitorAttached: false,
    _reconnecting: false,
    sessionId: null,
    sessionRef: null,
    sessionListener: null,
    sessionLost: false,
    serverTimeOffset: 0,
    SESSION_STALE_MS: 5 * 60 * 1000,
    pendingSaves: new Set(),
    // Für eine spätere sichere Gastwelt: Abschluss und Fehler jedes Cloud-
    // Saves werden bis zu einem nachfolgenden bestätigten Save gemerkt.
    pendingSaveMeta: new Map(),
    saveRevision: 0,
    saveOutcomes: new Map(),
    // Nur dieser JS-Kontext: bekannte Aktivitäten desselben Account-Slots
    // bleiben über Loginwechsel hinweg sichtbar. Kein dauerhafter Serverlock.
    saveSlotActivity: new Map(),

    config: {
        apiKey: "AIzaSyCgSK4nJ3QOVMBd7m9RSmURflSRWN4ejBY",
        authDomain: "pipboy-rpg.firebaseapp.com",
        databaseURL: "https://pipboy-rpg-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "pipboy-rpg",
        storageBucket: "pipboy-rpg.firebasestorage.app",
        messagingSenderId: "1023458799306",
        appId: "1:1023458799306:web:2d8c1abc23b02beac14e33",
        measurementId: "G-DYGLZTMWWT"
    },

    init: function() {
        this.active = true;
        const hasModular = typeof window !== 'undefined'
            && window.FirebaseModular
            && typeof window.FirebaseModular.createClient === 'function';
        const hasLegacy = typeof firebase !== 'undefined';

        // Fehlt das gebündelte Firebase-SDK (z.B. isolierter Testlauf) oder
        // schlägt die Initialisierung fehl, öffnet window.pruefeNetzwerk()
        // den Offline-Weg im Login statt einer Sackgasse.
        if (!hasModular && !hasLegacy) {
            this.active = false;
            if (typeof window !== 'undefined' && typeof window.pruefeNetzwerk === 'function') {
                window.pruefeNetzwerk();
            }
            return;
        }
        if (!this.db) {
            try {
                if (hasModular) {
                    const client = window.FirebaseModular.createClient(this.config);
                    this.app = client.app;
                    this.db = client.db;
                    this.auth = client.auth;
                } else {
                    if (!firebase.apps.length) firebase.initializeApp(this.config);
                    this.db = firebase.database();
                    this.auth = firebase.auth();
                }

                this.auth.onAuthStateChanged((user) => {
                    if (!user && this.myId) {
                        console.warn("Session expired or logged out.");
                        this.disconnect(); 
                        if (typeof UI !== 'undefined' && UI.logout) {
                            UI.logout("VERBINDUNG GETRENNT");
                        }
                    }
                });
                this.monitorConnection();

            } catch (e) {
                console.error("Firebase Init Error:", e);
                this.active = false;
                if (typeof window !== 'undefined' && typeof window.pruefeNetzwerk === 'function') {
                    window.pruefeNetzwerk();
                }
            }
        }
    },

    register: async function(email, password, name) {
        this.init();
        if(!this.active) throw new Error("Netzwerk nicht aktiv (Init Failed)");
        const isFree = await this.checkNameAvailability(name);
        if (!isFree) throw new Error("Dieser Name ist bereits vergeben (Charakter lebt noch).");

        try {
            const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;
            await user.updateProfile({ displayName: name });
            this.myId = user.uid;
            this.myDisplayName = name;
            await this.acquireSession(user.uid);
            return {};
        } catch (e) {
            // Firebase meldet sich mit `code` und einer englischen Nachricht.
            // Ohne diese Übersetzung stand im Login nur "Script error." oder
            // "auth/network-request-failed" - für den Spieler nicht deutbar.
            throw new Error(this.fehlerText(e));
        }
    },

    // Firebase-Fehlercodes in verständliche Sätze. Bewusst hier gebündelt:
    // der Login zeigt nur noch `error.message`, und die stammte vorher
    // ungefiltert aus dem fremden Skript.
    fehlerText: function(e) {
        const code = (e && e.code) || '';
        const tabelle = {
            'auth/network-request-failed': 'Kein Netz. Bitte Verbindung prüfen.',
            'auth/invalid-email': 'Die E-Mail-Adresse ist ungültig.',
            'auth/user-not-found': 'Kein Account mit dieser E-Mail.',
            'auth/wrong-password': 'Passwort falsch.',
            'auth/invalid-credential': 'E-Mail oder Passwort falsch.',
            'auth/too-many-requests': 'Zu viele Versuche. Bitte kurz warten.',
            'auth/email-already-in-use': 'Diese E-Mail ist schon registriert.',
            'auth/weak-password': 'Das Passwort ist zu kurz (min. 6 Zeichen).',
            'auth/operation-not-allowed': 'Anmeldung ist für dieses Projekt gesperrt.'
        };
        if (tabelle[code]) return tabelle[code];
        // Unbekannter Code: wenigstens etwas Lesbares statt "Script error."
        const roh = (e && e.message) || String(e);
        return `Anmeldung fehlgeschlagen (${code || 'unbekannt'}).`;
    },

    serverNow: function() {
        return Date.now() + (Number.isFinite(this.serverTimeOffset) ? this.serverTimeOffset : 0);
    },

    refreshServerTimeOffset: async function() {
        if (!this.db || typeof this.db.ref !== 'function') return this.serverTimeOffset || 0;
        let timer = null;
        try {
            const snap = await Promise.race([
                this.db.ref('.info/serverTimeOffset').once('value'),
                new Promise(resolve => { timer = setTimeout(() => resolve(null), 3000); })
            ]);
            const val = snap && typeof snap.val === 'function' ? snap.val() : null;
            if (typeof val === 'number' && Number.isFinite(val)) this.serverTimeOffset = val;
        } catch (_) {
        } finally {
            if (timer) clearTimeout(timer);
        }
        return this.serverTimeOffset || 0;
    },

    monitorConnection: function() {
        if (typeof window !== 'undefined' && !this._browserMonitorAttached) {
            this._browserMonitorAttached = true;
            window.addEventListener('online', () => {
                if (this.active && this.sessionId) {
                    this.reconnect().catch(() => {});
                } else if (typeof UI !== 'undefined' && UI.setConnectionState) {
                    UI.setConnectionState(this.active ? 'online' : 'offline');
                }
            });
            window.addEventListener('offline', () => {
                this.connectionOnline = false;
                if (typeof UI !== 'undefined' && UI.setConnectionState) UI.setConnectionState('offline');
                try {
                    window.dispatchEvent(new CustomEvent('pipboy:network-degraded', { detail: { offline: true } }));
                } catch (_) {}
            });
            if (typeof document !== 'undefined') {
                document.addEventListener('visibilitychange', () => {
                    if (!document.hidden && this.active && this.sessionId) {
                        this.reconnect().catch(() => {});
                    }
                });
            }
        }
        if (this.db && typeof this.db.ref === 'function' && !this._connectedListener) {
            try {
                const ref = this.db.ref('.info/connected');
                if (ref && typeof ref.on === 'function') {
                    this._connectedRef = ref;
                    this._connectedListener = snap => {
                        const isOnline = Boolean(snap && typeof snap.val === 'function' ? snap.val() : false);
                        const wasOnline = this.connectionOnline;
                        this.connectionOnline = isOnline;
                        if (isOnline) {
                            this.lastConnectedAt = Date.now();
                            this.consecutiveHeartbeatFails = 0;
                            if (typeof UI !== 'undefined' && UI.setConnectionState) {
                                UI.setConnectionState(this.active ? 'online' : 'offline');
                            }
                            if (!wasOnline && this.active && this.sessionId) {
                                this.refreshServerTimeOffset().catch(() => {});
                                this.sendHeartbeat().catch(() => {});
                                if (typeof window !== 'undefined') {
                                    try { window.dispatchEvent(new CustomEvent('pipboy:network-restored')); } catch (_) {}
                                }
                            }
                        } else if (this.active) {
                            const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
                            if (typeof UI !== 'undefined' && UI.setConnectionState) {
                                UI.setConnectionState(offline ? 'offline' : 'reconnecting');
                            }
                            if (typeof window !== 'undefined') {
                                try { window.dispatchEvent(new CustomEvent('pipboy:network-degraded', { detail: { offline } })); } catch (_) {}
                            }
                        }
                    };
                    ref.on('value', this._connectedListener);
                }
            } catch (_) { /* mock DB without .info/connected */ }
        }
    },

    reconnect: async function() {
        if (this._reconnecting) return { ok: false, busy: true, online: this.connectionOnline };
        this._reconnecting = true;
        try {
            if (typeof navigator !== 'undefined' && navigator.onLine === false) {
                this.connectionOnline = false;
                if (typeof UI !== 'undefined' && UI.setConnectionState) UI.setConnectionState('offline');
                return { ok: false, online: false };
            }
            if (this.db && typeof this.db.goOnline === 'function') {
                try { this.db.goOnline(); } catch (_) {}
            }
            await this.refreshServerTimeOffset();
            await this.sendHeartbeat();
            this.connectionOnline = true;
            this.consecutiveHeartbeatFails = 0;
            if (typeof UI !== 'undefined' && UI.setConnectionState) {
                UI.setConnectionState(this.active ? 'online' : 'offline');
            }
            if (typeof window !== 'undefined') {
                try { window.dispatchEvent(new CustomEvent('pipboy:network-restored')); } catch (_) {}
            }
            return { ok: true, online: true };
        } catch (err) {
            if (typeof UI !== 'undefined' && UI.setConnectionState) {
                UI.setConnectionState((typeof navigator !== 'undefined' && navigator.onLine === false) ? 'offline' : 'reconnecting');
            }
            return { ok: false, online: false, error: err };
        } finally {
            this._reconnecting = false;
        }
    },

    tabSessionKey: function(uid) {
        return uid ? `pipboy.session.${uid}` : null;
    },

    getTabSessionId: function(uid) {
        try {
            const key = this.tabSessionKey(uid);
            return key && typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(key) : null;
        } catch (_) { return null; }
    },

    setTabSessionId: function(uid, id) {
        try {
            const key = this.tabSessionKey(uid);
            if (!key || typeof sessionStorage === 'undefined') return;
            if (id) sessionStorage.setItem(key, id);
            else sessionStorage.removeItem(key);
        } catch (_) {}
    },

    clearTabSessionId: function(uid, expectedId) {
        try {
            const key = this.tabSessionKey(uid);
            if (!key || typeof sessionStorage === 'undefined') return;
            if (!expectedId || sessionStorage.getItem(key) === expectedId) sessionStorage.removeItem(key);
        } catch (_) {}
    },

    formatSessionAge: function(ageMs) {
        if (!Number.isFinite(ageMs) || ageMs < 60000) return 'gerade eben';
        const mins = Math.max(1, Math.round(ageMs / 60000));
        return `vor ca. ${mins} Min.`;
    },

    // Eine Session wird per Transaktion übernommen. Frische Sitzungen eines
    // anderen Tabs/Geräts fragen nach; verwaiste Sitzungen (>= 5 Min ohne
    // Heartbeat) und Reloads desselben Tabs (sessionStorage) übernehmen still.
    acquireSession: async function(uid) {
        const ref = this.db.ref('sessions/' + uid);
        const id = this.db.ref().push().key;
        await this.refreshServerTimeOffset();
        // Ein aktiver Listener hält den zuletzt gelesenen Wert im lokalen
        // Firebase-Cache. Ohne ihn kann transaction zuerst null sehen und
        // eine bestehende Sitzung fälschlich als geändert ablehnen.
        const keepCached = () => {};
        ref.on('value', keepCached);
        let result;
        try {
            const initial = (await ref.once('value')).val();
            const ownTabSession = this.getTabSessionId(uid);
            const isSameTab = Boolean(initial && initial.id && ownTabSession && initial.id === ownTabSession);
            const lastSeen = initial && typeof initial.lastSeen === 'number' && Number.isFinite(initial.lastSeen) ? initial.lastSeen : null;
            const ageMs = lastSeen !== null ? Math.max(0, this.serverNow() - lastSeen) : Infinity;
            const isStale = Boolean(initial && initial.id && ageMs >= this.SESSION_STALE_MS);
            const busy = Boolean(initial && initial.id && !isSameTab && !isStale);
            if (busy && !(await window.PipDialog.confirm({
                titel: 'SITZUNG AKTIV',
                text: `Dieser Account war ${this.formatSessionAge(ageMs)} bereits auf einem anderen Gerät/Tab verbunden. Möchtest du die bestehende Sitzung ersetzen? Noch nicht gespeicherter Fortschritt kann verloren gehen.`,
                bestaetigen: 'SITZUNG ERSETZEN',
                abbrechen: 'ABBRECHEN'
            }))) {
                throw new Error('Anmeldung abgebrochen. Die bestehende Sitzung bleibt aktiv.');
            }
            const initialId = initial && initial.id || null;
            for (let txAttempt = 0; txAttempt < 2; txAttempt++) {
                const now = this.serverNow();
                result = await ref.transaction(current => {
                    if ((current && current.id || null) !== initialId) return;
                    return {id, lastSeen: now};
                }, undefined, false);
                if (result.committed) break;
                const latest = (await ref.once('value').catch(() => null))?.val?.() || null;
                if ((latest && latest.id || null) !== initialId || txAttempt === 1) break;
                await new Promise(resolve => setTimeout(resolve, 80));
            }
        } finally {
            ref.off('value', keepCached);
        }
        if (!result.committed) throw new Error('Die Sitzung hat sich geändert. Bitte erneut anmelden.');
        this.sessionId = id;
        this.sessionRef = ref;
        this.sessionLost = false;
        this.setTabSessionId(uid, id);
        this.sessionListener = snap => {
            if (!this.sessionId || (snap.val() && snap.val().id === this.sessionId)) return;
            const oldId = this.sessionId;
            this.sessionLost = true;
            this.sessionId = null;
            this.clearTabSessionId(uid, oldId);
            if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
            if (typeof Game !== 'undefined' && Game.saveTimer) {
                clearTimeout(Game.saveTimer); Game.saveTimer = null;
                // Ungesicherter Gastfortschritt darf beim Sitzungsverlust nicht
                // als gespeichert markiert werden. Der Logout quarantänisiert.
                if (!window.CoopSaveGuard || !window.CoopSaveGuard.isLocked()) Game.isDirty = false;
            }
            if (typeof UI !== 'undefined' && UI.logout) UI.logout('SITZUNG AUF EINEM ANDEREN GERÄT ERSETZT', true);
        };
        ref.on('value', this.sessionListener);
        if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = setInterval(() => {
            if (typeof document !== 'undefined' && document.hidden) return;
            this.sendHeartbeat(true);
        }, 5000);
    },

    login: async function(email, password) {
        this.init();
        if (!this.active) throw new Error('Verbindung zu Vault-Tec unterbrochen. Spiel ohne Anmeldung möglich.');
        try {
            const user = (await this.auth.signInWithEmailAndPassword(email, password)).user;
            this.myId = user.uid;
            this.myDisplayName = user.displayName || 'Unknown';
            await this.acquireSession(user.uid);
            const snapshot = await this.db.ref('saves/' + user.uid).once('value');
            const saves = snapshot.val() || {};
            for (const key of Object.keys(saves)) if (saves[key] && saves[key]._deleted) delete saves[key];
            return saves;
        } catch(e) {
            if (this.sessionId) await this.disconnect();
            if (e.code) throw new Error(this.fehlerText(e));
            throw e;
        }
    },

    checkNameAvailability: async function(charName) {
        if (!this.db || !charName) return true;
        const safeName = charName.replace(/[.#$\[\]]/g, "_");
        const ref = this.db.ref(`leaderboard/${safeName}`);
        
        const snap = await ref.once('value');
        if (snap.exists()) {
            const val = snap.val();
            // Wenn der Eintrag noch da und 'alive' ist, ist der Name blockiert
            if (val.status === 'alive') return false; 
        }
        return true;
    },

    updateHighscore: function(gameState) {
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if(!this.active || !this.myId || !gameState || !this.auth.currentUser) return;
        
        const safeName = (gameState.playerName || "Unknown").replace(/[.#$\[\]]/g, "_");
        const chron = (typeof window !== 'undefined' && window.WastelandChronicle)
            ? window.WastelandChronicle.getSummary(gameState)
            : null;
        const entry = {
            name: gameState.playerName || "Unknown",
            lvl: gameState.lvl,
            kills: gameState.kills || 0,
            xp: gameState.xp + (gameState.lvl * 1000),
            bossesKilled: chron ? chron.bossesKilled : Number((gameState.statsLog && gameState.statsLog.bossesKilled) || 0),
            dungeonsCleared: chron ? chron.dungeonsCleared : Number((gameState.statsLog && gameState.statsLog.dungeonsCleared) || 0),
            daysSurvived: chron ? chron.daysSurvived : Math.max(1, Number(gameState.daysSurvived || 1)),
            exploredCount: chron ? chron.exploredCount : (gameState.explored ? Object.keys(gameState.explored).length : 0),
            badgesCount: chron ? chron.badgesUnlocked : 0,
            badgesTotal: chron ? chron.badgesTotal : 12,
            seal: chron ? chron.seal.label : '☢️ ÖDLAND',
            hardcoreMode: Boolean(gameState.hardcoreMode),
            veteranTier: Number(gameState.veteranTier || 0),
            seasonModifier: chron && chron.season ? chron.season.modifierId : (gameState.seasonModifier || null),
            seasonKey: chron && chron.season ? chron.season.seasonKey : (gameState.seasonKey || ''),
            seasonTrophy: chron && chron.season ? chron.season.trophyLabel : '',
            seasonTrophyUnlocked: Boolean(chron && chron.season && chron.season.trophyUnlocked),
            status: 'alive',
            owner: this.myId,
            timestamp: Date.now()
        };
        
        this.db.ref(`leaderboard/${safeName}`).update(entry).catch(e => {}); 
    },

    // --- NEU: SICHERER TODES-EINTRAG (RIP LOGIK) ---
    registerDeath: function(gameState) {
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
        if(!this.active || !gameState || !this.auth.currentUser) return;
        if (gameState._deathRegistered) return;
        gameState._deathRegistered = true;
        
        const safeName = (gameState.playerName || "Unknown").replace(/[.#$\[\]]/g, "_");
        const ts = Date.now();
        // Wir erstellen einen einzigartigen Key für tote Charaktere
        const deadSafeName = safeName + "_RIP_" + ts;
        const chron = (typeof window !== 'undefined' && window.WastelandChronicle)
            ? window.WastelandChronicle.getSummary(gameState)
            : null;
        
        const entry = {
            name: gameState.playerName || "Unknown", // Der Anzeigename bleibt sauber!
            lvl: gameState.lvl,
            kills: gameState.kills || 0,
            xp: gameState.xp + (gameState.lvl * 1000),
            bossesKilled: chron ? chron.bossesKilled : Number((gameState.statsLog && gameState.statsLog.bossesKilled) || 0),
            dungeonsCleared: chron ? chron.dungeonsCleared : Number((gameState.statsLog && gameState.statsLog.dungeonsCleared) || 0),
            daysSurvived: chron ? chron.daysSurvived : Math.max(1, Number(gameState.daysSurvived || 1)),
            exploredCount: chron ? chron.exploredCount : (gameState.explored ? Object.keys(gameState.explored).length : 0),
            badgesCount: chron ? chron.badgesUnlocked : 0,
            badgesTotal: chron ? chron.badgesTotal : 12,
            seal: chron ? chron.seal.label : '☢️ ÖDLAND',
            hardcoreMode: Boolean(gameState.hardcoreMode),
            veteranTier: Number(gameState.veteranTier || 0),
            seasonModifier: chron && chron.season ? chron.season.modifierId : (gameState.seasonModifier || null),
            seasonKey: chron && chron.season ? chron.season.seasonKey : (gameState.seasonKey || ''),
            seasonTrophy: chron && chron.season ? chron.season.trophyLabel : '',
            seasonTrophyUnlocked: Boolean(chron && chron.season && chron.season.trophyUnlocked),
            deathCause: String(gameState.deathCause || 'Ödland-Tod').slice(0, 80),
            status: 'dead', 
            owner: this.myId,
            deathTime: ts
        };
        
        // 1. In die Legendenliste als Toter eintragen
        this.db.ref(`leaderboard/${deadSafeName}`).set(entry).catch(e => console.error(e));
        
        // 2. Den originalen Namen aus dem Leaderboard und Sozialverzeichnis freigeben!
        this.db.ref(`leaderboard/${safeName}`).remove().catch(e => console.error(e));
        if (typeof window !== 'undefined' && window.Social && typeof window.Social.freigebenName === 'function' && gameState.playerName) {
            window.Social.freigebenName(gameState.playerName, gameState.saveSlot).catch(() => {});
        }
    },

    getHighscores: async function() {
        if(!this.active) return [];
        const snap = await this.db.ref('leaderboard').once('value');
        const list = [];
        snap.forEach(child => {
            list.push(child.val());
        });
        return list;
    },

    saveToSlot: function(slotIndex, gameState, protection) {
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked() &&
            !(window.CoopSaveGuard && window.CoopSaveGuard.isLocked())) throw new Error('Gast-Wiederherstellung erforderlich.');
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
            // Auch mit Token niemals den gelieferten Zustand direkt schreiben.
            gameState = window.CoopSaveGuard.project(protection, slotIndex, gameState);
        } else if (protection !== undefined) throw new Error('Speicherschutz nicht aktiv.');
        if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId) return;
        const uid = this.myId, session = this.sessionId;
        const key = JSON.stringify([uid, session, String(slotIndex)]);
        const seq = ++this.saveRevision;
        const slotKey = JSON.stringify([uid, String(slotIndex)]);
        const activity = this.saveSlotActivity.get(slotKey) || {started:0, sessions:new Map(), confirmed:new Map()};
        activity.started = seq; activity.sessions.set(session, seq); this.saveSlotActivity.set(slotKey, activity);
        const slotOverlaps = [...this.pendingSaveMeta.values()].some(meta => meta.slotKey === slotKey);
        const outcome = this.saveOutcomes.get(key) || {started:0,ok:0,failed:0};
        outcome.started = seq; this.saveOutcomes.set(key, outcome);
        // Überlappende Saves können in anderer Reihenfolge ankommen. Die
        // Bestätigung des neueren Vorgangs beweist dann keinen finalen Stand.
        // Nach jeder Überlappung verlangt die Eintrittsbarriere einen weiteren
        // bestätigten Save, der erst nach Abschluss aller älteren gestartet wurde.
        const overlapping = [...this.pendingSaveMeta.values()].filter(meta => meta.key === key);
        if (overlapping.length) outcome.needsOrderedSaveAfter = seq;
        // Löschungen lesen vor ihrem Schreiben asynchron und benötigen dieselbe
        // konservative Nachspeicherung, mit eigener Fehlermeldung.
        if (overlapping.some(meta => meta.kind === 'delete')) outcome.needsSaveAfter = seq;
        let saveObj;
        try {
            saveObj = JSON.parse(JSON.stringify(gameState));
            saveObj._userEmail = this.auth.currentUser.email || null;
            saveObj._lastSeen = Date.now();
            saveObj._session = session;
        } catch (e) { outcome.failed = Math.max(outcome.failed,seq); throw e; }
        let operation;
        try { operation = this.db.ref(`saves/${uid}/${slotIndex}`).set(saveObj); }
        catch (e) { outcome.failed = Math.max(outcome.failed,seq); throw e; }
        this.pendingSaves.add(operation);
        this.pendingSaveMeta.set(operation, {key,slotKey,session,seq});
        operation.then(() => {
            outcome.ok = Math.max(outcome.ok,seq);
            outcome.saved = Math.max(outcome.saved || 0,seq);
            if (!slotOverlaps) activity.confirmed.set(session, Math.max(activity.confirmed.get(session) || 0, seq));
            if (protection !== undefined && window.CoopSaveGuard)
                window.CoopSaveGuard.noteConfirmed(protection, slotIndex, gameState, seq);
            // Nur ein bestätigter Save des noch aktiven Charakters darf die
            // automatische Namensregistrierung anstoßen. Fehler beeinflussen
            // den bereits bestätigten Spielstand nicht.
            const state = window.Game && window.Game.state;
            if (this.active && this.myId === uid && this.sessionId === session && this.auth && this.auth.currentUser && this.auth.currentUser.uid === uid &&
                state && !state.isGameOver && String(state.saveSlot) === String(slotIndex) && state.playerName === saveObj.playerName &&
                window.Social && typeof window.Social.automatischRegistrieren === 'function') {
                window.Social.automatischRegistrieren().catch(e => console.warn('Namensregistrierung:', e));
            }
        }, e => {
            outcome.failed = Math.max(outcome.failed,seq);
            console.error('Save Error:', e);
            if (typeof UI !== 'undefined' && UI.log) UI.log('CLOUD-SPEICHERN FEHLGESCHLAGEN', 'text-red-500');
        }).finally(() => { this.pendingSaves.delete(operation); this.pendingSaveMeta.delete(operation); });
        return operation;
    },

    // Barriere für einen einzelnen Account/Slot und dessen aktuelle Sitzung.
    // Der Aufrufer muss währenddessen Aktionen und neue Saves unterbinden:
    // falls trotzdem ein neuer Schreibvorgang beginnt, schlägt die Barriere fehl.
    // Ein bereits abgeschlossener Fehler bleibt relevant, bis ein späterer Save
    // desselben Slots bestätigt wurde. Ein lokaler Cache zählt nicht als Erfolg.
    flushSavesForSlot: async function(slotIndex) {
        if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId)
            throw new Error('Keine aktive Online-Sitzung.');
        const uid = this.myId, session = this.sessionId;
        const key = JSON.stringify([uid, session, String(slotIndex)]);
        const outcome = this.saveOutcomes.get(key) || {started:0,ok:0,failed:0};
        const slotKey = JSON.stringify([uid, String(slotIndex)]);
        const activity = this.saveSlotActivity.get(slotKey);
        const slotRevision = activity ? activity.started : 0;
        const revision = outcome.started;
        const pendingEntries = [...this.pendingSaveMeta.entries()].filter(([,meta]) => meta.slotKey === slotKey);
        if (pendingEntries.some(([,meta]) => meta.session !== session))
            throw new Error('Ältere Sitzung hat einen offenen Slotvorgang.');
        const pending = pendingEntries.map(([promise]) => promise);
        await Promise.allSettled(pending);
        if (!this.active || this.myId !== uid || this.sessionId !== session || !this.auth.currentUser || this.auth.currentUser.uid !== uid)
            throw new Error('Sitzung während des Speicherns geändert.');
        if ((this.saveOutcomes.get(key) || outcome).started !== revision ||
            (this.saveSlotActivity.get(slotKey)?.started || 0) !== slotRevision)
            throw new Error('Während der Speicherprüfung wurde erneut gespeichert.');
        // Frühere Sitzungen in diesem Tab dürfen nicht durch einen bloßen
        // Loginwechsel unsichtbar werden. Ein späterer isolierter Save der
        // aktuellen Sitzung ist nötig; er ersetzt kein authentisches Neuladen.
        if (activity) {
            const foreign = Math.max(0,...[...activity.sessions].filter(([id]) => id !== session).map(([,seq]) => seq));
            if (foreign && (activity.confirmed.get(session) || 0) <= foreign)
                throw new Error('Slotvorgang einer anderen Sitzung benötigt einen späteren bestätigten Save.');
        }
        if (outcome.failed > outcome.ok) throw new Error('Cloud-Speicherung nicht bestätigt. Bitte erneut speichern.');
        // Eine bestätigte Löschung ist kein bestätigter Charakterstand: Der
        // Gastbeitritt darf einen gelöschten Slot nicht wiederherstellen.
        if ((outcome.needsSaveAfter || 0) >= (outcome.saved || 0) && outcome.needsSaveAfter)
            throw new Error('Slot wurde gelöscht oder die Löschung war gleichzeitig aktiv.');
        if ((outcome.needsOrderedSaveAfter || 0) >= (outcome.saved || 0) && outcome.needsOrderedSaveAfter)
            throw new Error('Überlappende Cloud-Saves: späteren bestätigten Save abwarten.');
    },

    // Auch Löschvorgänge gehören in die Slot-Barriere. Sie beginnen mit einem
    // asynchronen Lesen und könnten sonst nach flushSavesForSlot noch schreiben.
    // Ein Tombstone trägt den ursprünglich erfassten Sitzungsmarker.
    deleteSlot: function(slotIndex) {
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return Promise.reject(new Error('Gast-Wiederherstellung erforderlich.'));
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return Promise.reject(new Error('Speicherschutz aktiv.'));
        if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId)
            return Promise.reject(new Error('Keine aktive Sitzung'));
        const uid = this.myId, session = this.sessionId;
        const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
        const key = JSON.stringify([uid, session, String(slotIndex)]);
        const seq = ++this.saveRevision;
        const slotKey = JSON.stringify([uid, String(slotIndex)]);
        const activity = this.saveSlotActivity.get(slotKey) || {started:0, sessions:new Map(), confirmed:new Map()};
        activity.started = seq; activity.sessions.set(session, seq); this.saveSlotActivity.set(slotKey, activity);
        const outcome = this.saveOutcomes.get(key) || {started:0,ok:0,failed:0};
        outcome.started = seq; outcome.needsSaveAfter = seq; this.saveOutcomes.set(key, outcome);
        const operation = (async () => {
            const ref = this.db.ref(`saves/${uid}/${slotIndex}`);
            const save = (await ref.once('value')).val();
            if ((window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) ||
                (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration)))
                throw new Error('Speicherschutz aktiv oder zwischenzeitlich geändert.');
            if (!this.active || this.myId !== uid || this.sessionId !== session || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== uid)
                throw new Error('Sitzung während der Löschung geändert.');
            await ref.set({_deleted: true, _session: session});
            if (save && save.playerName) {
                const safeName = save.playerName.replace(/[.#$\[\]]/g, '_');
                const lbRef = this.db.ref(`leaderboard/${safeName}`);
                const entry = (await lbRef.once('value')).val();
                if (entry && entry.status === 'alive') {
                    const ts = Date.now();
                    await this.db.ref(`leaderboard/${safeName}_RIP_${ts}`).set({...entry, status: 'dead', deathTime: ts});
                    await lbRef.remove();
                }
                if (typeof window !== 'undefined' && window.Social && typeof window.Social.freigebenName === 'function') {
                    await window.Social.freigebenName(save.playerName, slotIndex).catch(() => {});
                }
            }
        })();
        this.pendingSaves.add(operation);
        this.pendingSaveMeta.set(operation, {key,slotKey,session,seq,kind:'delete'});
        operation.then(() => {
            outcome.ok = Math.max(outcome.ok,seq);
        }, () => { outcome.failed = Math.max(outcome.failed,seq); })
            .finally(() => { this.pendingSaves.delete(operation); this.pendingSaveMeta.delete(operation); });
        return operation;
    },

    compactSlots: function(compactedSaves, movedFromSlots) {
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return Promise.resolve(false);
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return Promise.resolve(false);
        if (!this.active || !this.myId || !this.sessionId || !this.auth || !this.auth.currentUser || this.auth.currentUser.uid !== this.myId || !this.db) {
            return Promise.resolve(false);
        }
        const uid = this.myId, session = this.sessionId;
        const guardGeneration = window.CoopSaveGuard && window.CoopSaveGuard.generation();
        const op = (async () => {
            for (const key of Object.keys(compactedSaves || {})) {
                const slot = Number(key);
                const save = compactedSaves[key];
                if (!Number.isInteger(slot) || slot < 0 || slot > 4 || !save) continue;
                if ((window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) ||
                    (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration))) {
                    return false;
                }
                const cleanSave = JSON.parse(JSON.stringify(save));
                cleanSave.saveSlot = slot;
                cleanSave._session = session;
                delete cleanSave._deleted;
                await this.db.ref(`saves/${uid}/${slot}`).set(cleanSave);
            }
            for (const oldSlot of (movedFromSlots || [])) {
                if (!Number.isInteger(oldSlot) || oldSlot < 0 || oldSlot > 4) continue;
                if (compactedSaves && compactedSaves[oldSlot]) continue;
                if ((window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) ||
                    (window.CoopSaveGuard && (window.CoopSaveGuard.isLocked() || window.CoopSaveGuard.generation() !== guardGeneration))) {
                    return false;
                }
                await this.db.ref(`saves/${uid}/${oldSlot}`).set({ _deleted: true, _session: session });
            }
            return true;
        })();
        this.pendingSaves.add(op);
        op.finally(() => { this.pendingSaves.delete(op); });
        return op;
    },

    save: function(gameState) {
        if (typeof Game !== 'undefined' && Game.state && Game.state.saveSlot !== undefined) {
            return this.saveToSlot(Game.state.saveSlot, gameState);
        } else {
            console.error("No Save Slot defined!");
        }
    },
    
    deleteSave: function() {
        if (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked()) return;
        if(!this.active || !this.myId) return;
        if (typeof Game !== 'undefined' && Game.state && Game.state.saveSlot !== undefined) {
            this.deleteSlot(Game.state.saveSlot);
        }
    },

    startPresence: function() {
        if (!this.myId || !this.sessionId || !this.auth.currentUser) return;
        // Kein onDisconnect auf einem gemeinsam genutzten Pfad: ein alter Tab
        // dürfte sonst die Presence seines Nachfolgers löschen.
        this.db.ref('players').on('value', snapshot => {
            if (!this.active) return;
            const rawData = snapshot.val() || {}, cleanData = {}, now = this.serverNow();
            for (const pid in rawData) {
                if (pid === this.myId) continue;
                const p = rawData[pid];
                if (!p.lastSeen || now - p.lastSeen > 120000) continue;
                cleanData[p.name || pid] = p;
            }
            this.otherPlayers = cleanData;
            if (typeof UI !== 'undefined') {
                const el = document.getElementById('val-players');
                if (el) el.textContent = `${Object.keys(cleanData).length + 1}`;
                if (UI.els.spawnScreen && UI.els.spawnScreen.style.display !== 'none') UI.renderSpawnList(cleanData);
                if (UI.els.playerList && UI.els.playerList.style.display !== 'none' && !UI.els.playerList.classList.contains('hidden')) {
                    UI.updatePlayerList();
                }
            }
            if (typeof Game !== 'undefined' && Game.state && Game.draw && !Game.loopId &&
                !(window.CoopSession && typeof window.CoopSession.isActive === 'function' && window.CoopSession.isActive())) {
                Game.draw();
            }
        });
        this.monitorConnection();
        if (typeof UI !== 'undefined') UI.setConnectionState('online');
        this.sendHeartbeat();
    },

    disconnect: async function() {
        const ref = this.sessionRef, id = this.sessionId, uid = this.myId;
        this.sessionId = null;
        this.clearTabSessionId(uid, id);
        if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = null;
        if (this._connectedRef && this._connectedListener && typeof this._connectedRef.off === 'function') {
            try { this._connectedRef.off('value', this._connectedListener); } catch (_) {}
        }
        this._connectedRef = null;
        this._connectedListener = null;
        const listener = this.sessionListener;
        this.sessionRef = null; this.sessionListener = null;
        if (this.db) this.db.ref('players').off();
        if (id && ref) {
            // Vor Freigabe auf bestätigte Saves warten, ohne unbegrenzt offline
            // zu hängen. Regeln verweigern verspätete Writes nach Freigabe.
            await Promise.race([Promise.allSettled([...this.pendingSaves]), new Promise(resolve => setTimeout(resolve, 3000))]);
            try {
                await Promise.race([
                    ref.transaction(current => current && current.id === id ? null : undefined, undefined, false),
                    new Promise(resolve => setTimeout(resolve, 3000))
                ]);
            } catch (e) { console.error('Sitzung konnte nicht freigegeben werden', e); }
        }
        if (ref && listener) ref.off('value', listener);
        this.active = false; this.myId = null;
    },

    sendHeartbeat: function(force = false) {
        if (!this.active || !this.myId || !this.sessionId || !this.auth?.currentUser) return Promise.resolve();
        const nowMs = Date.now();
        if (this._heartbeatInFlight) return this._heartbeatInFlight;
        if (!force && this._lastHeartbeatAt && (nowMs - this._lastHeartbeatAt) < 2500) {
            return Promise.resolve();
        }
        const id = this.sessionId;
        const now = this.serverNow();
        const ops = [];
        if (this.sessionRef && typeof this.sessionRef.transaction === 'function') {
            ops.push(
                Promise.resolve(
                    this.sessionRef.transaction(current => current && current.id === id ? {...current, lastSeen: now} : undefined, undefined, false)
                )
            );
        }
        if (this.db && typeof this.db.ref === 'function' && typeof Game !== 'undefined' && Game.state && !Game.state.isGameOver && Game.state.player && Game.state.sector) {
            let activity = 'Ödland';
            if (Game.state.view === 'combat') activity = 'Im Kampf';
            else if (Game.state.dungeonLevel) activity = `Dungeon E${Game.state.dungeonLevel}`;
            else if (window.CoopSession && typeof window.CoopSession.isActive === 'function' && window.CoopSession.isActive()) activity = 'Koop-Trupp';
            else if (Game.state.view === 'city') activity = 'In der Stadt';
            else if (Game.state.view === 'friends') activity = 'Freunde-Menü';
            ops.push(
                Promise.resolve(
                    this.db.ref('players/' + this.myId).set({
                        _session: id, lastSeen: now, name: Game.state.playerName || this.myDisplayName,
                        x: Game.state.player.x, y: Game.state.player.y, sector: Game.state.sector, lvl: Game.state.lvl,
                        game: 'Pip-Boy 3003', activity
                    })
                )
            );
        }
        if (!ops.length) return Promise.resolve();
        this._lastHeartbeatAt = nowMs;
        let timer = null;
        const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Heartbeat timeout')), 8000); });
        const req = Promise.race([Promise.all(ops), timeout]).then(() => {
            this.consecutiveHeartbeatFails = 0;
            this.connectionOnline = true;
            if (typeof UI !== 'undefined' && UI.setConnectionState && this.active) UI.setConnectionState('online');
        }, e => {
            this.consecutiveHeartbeatFails = (this.consecutiveHeartbeatFails || 0) + 1;
            if (this.consecutiveHeartbeatFails >= 2) {
                this.connectionOnline = false;
                if (typeof UI !== 'undefined' && UI.setConnectionState) {
                    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
                    UI.setConnectionState(offline ? 'offline' : 'reconnecting');
                }
                if (this.db && typeof this.db.goOnline === 'function') {
                    try { this.db.goOnline(); } catch (_) {}
                }
            }
            console.error('Heartbeat:', e);
        }).finally(() => {
            if (timer) clearTimeout(timer);
            if (this._heartbeatInFlight === req) this._heartbeatInFlight = null;
        });
        this._heartbeatInFlight = req;
        return req;
    },

    sendBugReport: async function(reportData) {
        if (!this.db) return false;
        try { await this.db.ref("bug_reports").push(reportData); return true; } 
        catch (e) { console.error(e); return false; }
    }
};
