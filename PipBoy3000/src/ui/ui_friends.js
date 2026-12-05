// UI für Freunde & Zweiertrupp-Koop. Fremde Daten werden ausschließlich als Text
// eingesetzt; Spiel- und Firebase-Berechtigung bleiben unabhängig von der UI.
Object.assign(UI, {
    socialNoticeAnzeige: function(anzahl, anfragen = 0) {
        const badge = document.getElementById('friend-notice');
        const menu = document.getElementById('friend-notice-menu');
        const toggle = document.getElementById('btn-menu-toggle');
        const parts = [];
        if (anfragen) parts.push(`${anfragen} Freundschaftsanfrage${anfragen === 1 ? '' : 'n'}`);
        if (anzahl) parts.push(`${anzahl} Koop-Einladung${anzahl === 1 ? '' : 'en'}`);
        if (badge) badge.hidden = !parts.length;
        if (menu) { menu.hidden = !parts.length; menu.textContent = parts.join(' · ').toUpperCase(); }
        if (toggle) {
            const label = parts.length ? `Menü öffnen – ${parts.join(' · ')}` : 'Menü öffnen';
            toggle.setAttribute('aria-label', label); toggle.title = label;
        }
    },
    stopSocialNotice: function() {
        if (this._socialNoticeStop) this._socialNoticeStop();
        this._socialNoticeStop = null;
        this.socialNoticeAnzeige(0);
        const popup = document.getElementById('social-popup');
        if (popup) popup.hidden = true;
    },
    startSocialNotice: function() {
        this.stopSocialNotice();
        let ctx;
        try { ctx = Social.zugang(); } catch (_) { return; }
        let stopped = false, pending = false, actionBusy = false, dismissed = '';
        const popup = document.getElementById('social-popup');
        const popupText = document.getElementById('social-popup-text');
        const popupError = document.getElementById('social-popup-error');
        const close = document.getElementById('social-popup-close');
        const open = document.getElementById('social-popup-open');
        const accept = document.getElementById('social-popup-accept');
        const reject = document.getElementById('social-popup-reject');
        let currentSignature = '', currentAction = null;
        if (close) close.onclick = () => { dismissed = currentSignature; if (popup) popup.hidden = true; };
        if (open) open.onclick = () => {
            dismissed = currentSignature;
            if (popup) popup.hidden = true;
            if (valid() && Game.state.view === 'map' && !Game.state.inDialog) this.switchView('friends');
        };
        const valid = () => {
            if (stopped || !Game.state || Game.state.isGameOver) return false;
            try { Social.nochAktiv(ctx); return true; } catch (_) { return false; }
        };
        const decide = async status => {
            if (actionBusy || !currentAction || !valid() || !popup || popup.hidden || Game.state.view !== 'map' || Game.state.inDialog) return;
            const action = currentAction;
            let success = false;
            actionBusy = true;
            if (accept) accept.disabled = true;
            if (reject) reject.disabled = true;
            if (popupError) popupError.hidden = true;
            try {
                await Social.entscheide(action.uid, status);
                success = true;
                if (valid()) { popup.hidden = true; currentAction = null; }
            } catch (_) {
                if (valid() && popupError) {
                    popupError.textContent = 'Anfrage konnte nicht beantwortet werden. Bitte Verbindung und aktuellen Status prüfen.';
                    popupError.hidden = false;
                }
            } finally {
                actionBusy = false;
                if (accept) accept.disabled = false;
                if (reject) reject.disabled = false;
            }
            if (success && valid()) await check();
        };
        if (accept) accept.onclick = () => decide('accepted');
        if (reject) reject.onclick = () => decide('declined');
        const check = async () => {
            if (!valid()) { if (!stopped) this.stopSocialNotice(); return; }
            if (pending || actionBusy) return;
            pending = true;
            try {
                const connected = (await Network.db.ref('.info/connected').once('value')).val();
                if (!valid()) return;
                if (connected !== true) { this.socialNoticeAnzeige(0); if (popup) popup.hidden = true; return; }
                const friends = await Social.liste();
                if (!valid() || actionBusy) return;
                const requests = friends.filter(f => f.status === 'pending' && f.sender !== ctx.uid);
                const coopInvite = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function' && !window.CoopSession.isActive()
                    ? await window.CoopSession.findMyTeam().catch(() => null) : null;
                if (!valid() || actionBusy) return;
                const hasCoopInvite = !!(coopInvite && coopInvite.state === 'waiting' && coopInvite.guest === ctx.uid);
                const count = hasCoopInvite ? 1 : 0;
                this.socialNoticeAnzeige(count, requests.length);
                const nextSignature = JSON.stringify([requests.map(f => f.uid).sort(), hasCoopInvite ? coopInvite.id : '']);
                if (popupError && nextSignature !== currentSignature) popupError.hidden = true;
                currentSignature = nextSignature;
                currentAction = requests.length === 1 && !hasCoopInvite
                    ? {kind:'friend', uid:requests[0].uid} : null;
                if (accept) accept.hidden = !currentAction;
                if (reject) reject.hidden = !currentAction;
                if (!requests.length && !count) { dismissed = ''; if (popup) popup.hidden = true; }
                else if (popup && popupText) {
                    const popupsErlaubt = !window.PipSettings || window.PipSettings.get('socialPopups');
                    const safe = popupsErlaubt && Game.state.view === 'map' && !Game.state.inDialog;
                    popup.hidden = !safe || dismissed === currentSignature;
                    const parts = [];
                    if (requests.length) parts.push(`${requests.length} Freundschaftsanfrage${requests.length === 1 ? '' : 'n'}`);
                    if (hasCoopInvite) parts.push(`Koop-Trupp von ${coopInvite.hostName || 'Freund'} (siehe FREUNDE)`);
                    const friend = currentAction && requests[0];
                    popupText.textContent = parts.join(' · ') + (friend && friend.name ? ` · ${friend.name}` : '');
                }
            } catch (_) { if (valid()) { this.socialNoticeAnzeige(0); if (popup) popup.hidden = true; } }
            finally { pending = false; }
        };
        const timer = setInterval(check, 10000);
        this._socialNoticeStop = () => { stopped = true; clearInterval(timer); };
        check();
    },
    stopFriendsRefresh: function() {
        if (this._friendsRefreshStop) this._friendsRefreshStop();
        this._friendsRefreshStop = null;
    },
    renderFriends: function() {
        const message = document.getElementById('friends-message');
        const list = document.getElementById('friends-list');
        const registrationError = document.getElementById('friends-registration-error');
        const form = document.getElementById('friends-search');
        const name = document.getElementById('friends-name');
        if (!message || !list || !form || !name) return;
        this.stopFriendsRefresh();
        const ctxState = Game.state;
        let disposed = false, busy = false, polling = false, revision = 0, lastSignature = null, autoFehler = false;
        const sichtbar = () => !disposed && Game.state === ctxState && Game.state && Game.state.view === 'friends' && message.isConnected;

        const melden = (text, fehler = false) => {
            if (!sichtbar()) return;
            message.textContent = text;
            message.className = fehler ? 'text-sm text-red-400' : 'text-sm text-green-300';
        };
        const running = async (fn, erfolg) => {
            if (busy) return;
            busy = true;
            form.querySelector('button').disabled = true;
            try { melden('VERBINDUNG LÄUFT …'); await fn(); if(erfolg) melden(erfolg); }
            catch (e) {
                const code = e && e.code;
                melden(code === 'PERMISSION_DENIED' || code === 'permission-denied'
                    ? 'Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Regeln nicht aktiv.'
                    : (e && e.message) || 'Verbindung fehlgeschlagen.', true);
            } finally { busy = false; form.querySelector('button').disabled = false; }
        };
        const anzeigen = async (automatic = false) => {
            const callRevision = ++revision;
            const eintraege = await Social.liste();
            const myCoopTeam = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function'
                ? await window.CoopSession.findMyTeam().catch(() => null) : null;
            const coopSessionState = window.CoopSession && typeof window.CoopSession.getState === 'function'
                ? window.CoopSession.getState() : null;
            if (!sichtbar() || callRevision !== revision || (automatic && busy)) return;
            const signature = JSON.stringify([eintraege, myCoopTeam, coopSessionState?.phase || 'idle']);
            if (automatic && signature === lastSignature) {
                if (autoFehler) { autoFehler = false; melden('Verbindung wiederhergestellt.'); }
                return;
            }
            autoFehler = false;
            lastSignature = signature;
            const focused = list.contains(document.activeElement) ? document.activeElement : null;
            const focusedRow = focused && focused.closest('section');
            const focusedUid = focusedRow && focusedRow.dataset.friendUid;
            const focusedText = focused && focused.textContent;
            list.replaceChildren();
            if (!eintraege.length) { if (focused) name.focus(); melden('Noch keine Freunde oder offenen Anfragen.'); return; }
            for (const eintrag of eintraege) {
                const row = document.createElement('section');
                row.className = 'border border-green-800 bg-green-950/30 p-3 flex flex-col gap-2';
                row.dataset.friendUid = eintrag.uid;
                const beschreibung = document.createElement('div'); beschreibung.className = 'w-full';
                const titel = document.createElement('strong'); titel.className = 'block text-green-300';
                const details = [];
                if (Number.isInteger(eintrag.lvl) && eintrag.lvl > 0) details.push(`LEVEL ${eintrag.lvl}`);
                if (eintrag.sector && Number.isInteger(eintrag.sector.x) && Number.isInteger(eintrag.sector.y)) details.push(`SEKTOR [${eintrag.sector.x}, ${eintrag.sector.y}]`);
                titel.textContent = [eintrag.name, ...details].join(' · ');
                const status = document.createElement('span'); status.className = 'block text-xs text-yellow-400 mt-0.5';
                status.textContent = eintrag.status === 'accepted' ? (eintrag.online ? 'ONLINE · aktueller Charakter' : 'OFFLINE · zuletzt gespielter Charakter') :
                    (eintrag.sender === Network.myId ? 'ANFRAGE GESENDET' : 'FREUNDSCHAFTSANFRAGE');
                beschreibung.append(titel, status);
                const actionsRow = document.createElement('div');
                actionsRow.className = 'flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-green-900/50';
                const primaryActions = document.createElement('div');
                primaryActions.className = 'flex flex-wrap items-center gap-2';
                const secondaryActions = document.createElement('div');
                secondaryActions.className = 'flex flex-wrap items-center gap-2 ml-auto';
                actionsRow.append(primaryActions, secondaryActions);
                row.append(beschreibung, actionsRow);
                const knopf = (label, aktion, target = primaryActions, extraClass = '') => {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = `action-button text-xs ${extraClass}`.trim();
                    button.textContent = label;
                    button.onclick = async () => {
                        if (aktion === 'removed' && !(await window.PipDialog.confirm({titel:'FREUNDSCHAFT ENTFERNEN?', text:`${eintrag.name} aus deiner Freundesliste entfernen?`, bestaetigen:'ENTFERNEN', abbrechen:'ABBRECHEN'}))) return;
                        if (!sichtbar()) return;
                        running(async () => { await Social.entscheide(eintrag.uid, aktion); await anzeigen(); }, 'Aktualisiert.');
                    };
                    target.appendChild(button);
                };
                if (eintrag.status === 'pending' && eintrag.sender !== Network.myId) { knopf('ANNEHMEN', 'accepted'); knopf('ABLEHNEN', 'declined'); }
                else if (eintrag.status === 'pending') knopf('ZURÜCKZIEHEN', 'cancelled');
                else if (eintrag.status === 'accepted') {
                    if (window.CoopSession) {
                        const isCoopPeer = myCoopTeam && (myCoopTeam.host === eintrag.uid || myCoopTeam.guest === eintrag.uid);
                        if (isCoopPeer && myCoopTeam.state === 'waiting' && myCoopTeam.host === Network.myId) {
                            const waitInfo = document.createElement('span');
                            waitInfo.className = 'block text-xs text-yellow-300 mt-1';
                            waitInfo.textContent = `KOOP-TRUPP: Warte auf ${eintrag.name} …`;
                            beschreibung.appendChild(waitInfo);
                            const cancelBtn = document.createElement('button');
                            cancelBtn.type = 'button';
                            cancelBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            cancelBtn.textContent = 'TRUPP ABBRECHEN';
                            cancelBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Trupp abgebrochen.');
                            primaryActions.appendChild(cancelBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId) {
                            const invInfo = document.createElement('span');
                            invInfo.className = 'block text-xs text-green-300 font-bold mt-1';
                            invInfo.textContent = `${eintrag.name} lädt dich in seinen Koop-Trupp ein!`;
                            beschreibung.appendChild(invInfo);
                            const joinBtn = document.createElement('button');
                            joinBtn.type = 'button';
                            joinBtn.className = 'action-button text-xs border-green-400 text-green-300';
                            joinBtn.textContent = 'TRUPP BEITRETEN';
                            joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Trupp beigetreten.');
                            primaryActions.appendChild(joinBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'active') {
                            const actInfo = document.createElement('span');
                            actInfo.className = 'block text-xs text-cyan-300 font-bold mt-1';
                            actInfo.textContent = 'KOOP-TRUPP AKTIV';
                            beschreibung.appendChild(actInfo);
                            if (!window.CoopSession.isActive() && myCoopTeam.guest === Network.myId) {
                                const joinBtn = document.createElement('button');
                                joinBtn.type = 'button';
                                joinBtn.className = 'action-button text-xs border-green-400 text-green-300';
                                joinBtn.textContent = 'TRUPP BEITRETEN';
                                joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Trupp beigetreten.');
                                primaryActions.appendChild(joinBtn);
                            } else if (!window.CoopSession.isActive() && myCoopTeam.host === Network.myId && typeof window.CoopSession.resumeAsHost === 'function') {
                                const resumeBtn = document.createElement('button');
                                resumeBtn.type = 'button';
                                resumeBtn.className = 'action-button text-xs border-green-400 text-green-300';
                                resumeBtn.textContent = 'TRUPP FORTSETZEN';
                                resumeBtn.onclick = () => running(async () => { await window.CoopSession.resumeAsHost(myCoopTeam); }, 'Trupp fortgesetzt.');
                                primaryActions.appendChild(resumeBtn);
                            } else {
                                const mapBtn = document.createElement('button');
                                mapBtn.type = 'button';
                                mapBtn.className = 'action-button text-xs';
                                mapBtn.textContent = 'ZUR KARTE';
                                mapBtn.onclick = () => UI.switchView('map');
                                primaryActions.appendChild(mapBtn);
                            }
                            const leaveBtn = document.createElement('button');
                            leaveBtn.type = 'button';
                            leaveBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            leaveBtn.textContent = 'TRUPP VERLASSEN';
                            leaveBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Trupp verlassen.');
                            primaryActions.appendChild(leaveBtn);
                        } else if (!myCoopTeam && !window.CoopSession.isActive()) {
                            const startBtn = document.createElement('button');
                            startBtn.type = 'button';
                            startBtn.className = 'action-button text-xs border-green-400 text-green-300';
                            startBtn.textContent = 'TRUPP STARTEN';
                            startBtn.onclick = () => running(async () => { await window.CoopSession.startAsHost(eintrag.uid, eintrag.name); await anzeigen(); }, `Trupp mit ${eintrag.name} gestartet.`);
                            primaryActions.appendChild(startBtn);
                        }
                    }
                    knopf('ENTFERNEN', 'removed', secondaryActions, 'border-red-500/70 text-red-400');
                }
                list.appendChild(row);
            }
            if (focusedUid) {
                const row = [...list.children].find(el => el.dataset.friendUid === focusedUid);
                const next = row && [...row.querySelectorAll('button')].find(b => b.textContent === focusedText);
                (next || name).focus();
            }
            if (!automatic) melden('Stand aktualisiert.');
        };
        let registrationPending = false, registrationComplete = false, nextRegistrationAttempt = 0;
        const checkRegistration = async () => {
            if (!sichtbar() || registrationComplete || registrationPending || Date.now() < nextRegistrationAttempt || typeof Social.registriereAlleCharaktere !== 'function') return;
            registrationPending = true;
            nextRegistrationAttempt = Date.now() + 30000;
            try {
                await Social.registriereAlleCharaktere();
                registrationComplete = true;
                if (sichtbar() && registrationError) registrationError.hidden = true;
            } catch (_) {
                if (sichtbar() && registrationError) {
                    registrationError.textContent = 'Mindestens ein Charakter ist möglicherweise nicht auffindbar. Bitte Verbindung und Namenskonflikte prüfen; erneuter Versuch läuft automatisch.';
                    registrationError.hidden = false;
                }
            } finally { registrationPending = false; }
        };
        checkRegistration();
        form.onsubmit = event => {
            event.preventDefault();
            const wert = name.value.trim();
            running(async () => { await Social.sende(wert); name.value = ''; await anzeigen(); }, 'Anfrage gesendet.');
        };
        running(anzeigen);
        // Nur solange die Ansicht sichtbar ist, nie parallele Polls starten.
        // Manuelle Aktionen haben Vorrang vor verzögerten automatischen Antworten.
        const timer = setInterval(async () => {
            if (!sichtbar()) { this.stopFriendsRefresh(); return; }
            checkRegistration();
            if (busy || polling) return;
            polling = true;
            try { await anzeigen(true); }
            catch (_) { if (sichtbar() && !busy) { autoFehler = true; melden('Aktualisierung fehlgeschlagen. Bitte Verbindung prüfen; erneuter Versuch läuft automatisch.', true); } }
            finally { polling = false; }
        }, 10000);
        this._friendsRefreshStop = () => { disposed = true; ++revision; clearInterval(timer); };
    }
});
