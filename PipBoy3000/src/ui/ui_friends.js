// UI für Freunde & Koop-Teams. Fremde Daten werden ausschließlich als Text
// eingesetzt; Spiel- und Firebase-Berechtigung bleiben unabhängig von der UI.
Object.assign(UI, {
    socialNoticeAnzeige: function(anzahl, anfragen = 0) {
        const badge = document.getElementById('friend-notice');
        const menu = document.getElementById('friend-notice-menu');
        const toggle = document.getElementById('btn-menu-toggle');
        const friendsBtn = document.getElementById('btn-friends');
        const parts = [];
        if (anfragen) parts.push(`${anfragen} Freundschaftsanfrage${anfragen === 1 ? '' : 'n'}`);
        if (anzahl) parts.push(`${anzahl} Koop-Einladung${anzahl === 1 ? '' : 'en'}`);
        const active = parts.length > 0;
        const onlyCoop = anzahl > 0 && anfragen === 0;
        if (badge) {
            badge.hidden = !active;
            badge.classList.toggle('is-coop', onlyCoop);
            badge.textContent = onlyCoop ? 'K' : '!';
        }
        if (menu) {
            menu.hidden = !active;
            menu.textContent = parts.join(' · ').toUpperCase();
            menu.className = onlyCoop ? 'text-xs text-cyan-300 font-bold' : 'text-xs text-yellow-400 font-bold';
        }
        if (toggle) {
            const label = active ? `Menü öffnen – ${parts.join(' · ')}` : 'Menü öffnen';
            toggle.setAttribute('aria-label', label); toggle.title = label;
            toggle.classList.toggle('social-alert-glow', active);
            toggle.classList.toggle('social-alert-glow-coop', onlyCoop);
        }
        if (friendsBtn) {
            friendsBtn.classList.toggle('social-alert-glow', active);
            friendsBtn.classList.toggle('social-alert-glow-coop', onlyCoop);
        }
    },
    stopSocialNotice: function() {
        if (this._socialNoticeStop) this._socialNoticeStop();
        this._socialNoticeStop = null;
        this.refreshSocialNoticeNow = null;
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
        const popupTitle = document.getElementById('social-popup-title');
        const popupText = document.getElementById('social-popup-text');
        const popupError = document.getElementById('social-popup-error');
        const close = document.getElementById('social-popup-close');
        const open = document.getElementById('social-popup-open');
        const accept = document.getElementById('social-popup-accept');
        const reject = document.getElementById('social-popup-reject');
        const coopReject = document.getElementById('social-popup-coop-reject');
        const coopJoin = document.getElementById('social-popup-coop-join');
        let currentSignature = '', currentAction = null, currentCoopInvite = null, lastCoopInviteId = '';
        let liveConnected = null;
        let knownRequestUids = new Set();
        if (close) close.onclick = () => { dismissed = currentSignature; if (popup) popup.hidden = true; };
        if (open) open.onclick = () => {
            dismissed = currentSignature;
            if (popup) popup.hidden = true;
            if (valid() && !Game.state.inDialog) {
                if (Game.state.view !== 'friends') this.switchView('friends');
                else if (typeof this.refreshFriendsNow === 'function') this.refreshFriendsNow();
            }
        };
        const valid = () => {
            if (stopped || !Game.state || Game.state.isGameOver) return false;
            try { Social.nochAktiv(ctx); return true; } catch (_) { return false; }
        };
        const decide = async status => {
            if (actionBusy || !currentAction || !valid() || !popup || popup.hidden || Game.state.inDialog || ['combat', 'dead'].includes(Game.state.view)) return;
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
        if (coopJoin) coopJoin.onclick = async () => {
            if (actionBusy || !currentCoopInvite || !valid() || !window.CoopSession || typeof window.CoopSession.joinAsGuest !== 'function') return;
            const team = currentCoopInvite;
            actionBusy = true;
            coopJoin.disabled = true;
            if (coopReject) coopReject.disabled = true;
            if (popupError) popupError.hidden = true;
            try {
                await window.CoopSession.joinAsGuest(team);
                if (valid() && popup) popup.hidden = true;
            } catch (err) {
                if (valid() && popupError) {
                    popupError.textContent = (err && err.message) || 'Koop-Beitritt fehlgeschlagen.';
                    popupError.hidden = false;
                }
            } finally {
                actionBusy = false;
                coopJoin.disabled = false;
                if (coopReject) coopReject.disabled = false;
            }
            if (valid()) await check();
        };
        if (coopReject) coopReject.onclick = async () => {
            if (actionBusy || !currentCoopInvite || !valid() || !window.CoopSession || typeof window.CoopSession.leave !== 'function') return;
            const team = currentCoopInvite;
            actionBusy = true;
            coopReject.disabled = true;
            if (coopJoin) coopJoin.disabled = true;
            if (popupError) popupError.hidden = true;
            try {
                await window.CoopSession.leave(team.id);
                if (valid() && popup) popup.hidden = true;
            } catch (err) {
                if (valid() && popupError) {
                    popupError.textContent = (err && err.message) || 'Koop-Einladung konnte nicht abgelehnt werden.';
                    popupError.hidden = false;
                }
            } finally {
                actionBusy = false;
                coopReject.disabled = false;
                if (coopJoin) coopJoin.disabled = false;
            }
            if (valid()) await check();
        };
        const check = async () => {
            if (!valid()) { if (!stopped) this.stopSocialNotice(); return; }
            if (pending || actionBusy) return;
            pending = true;
            try {
                const connected = liveConnected === true
                    ? true
                    : (liveConnected === false
                        ? false
                        : (await Network.db.ref('.info/connected').once('value')).val());
                if (!valid()) return;
                if (connected !== true) { this.socialNoticeAnzeige(0); if (popup) popup.hidden = true; return; }
                const friends = await Social.liste().catch(() => []);
                if (!valid() || actionBusy) return;
                const coopInvite = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function' && !window.CoopSession.isActive()
                    ? await window.CoopSession.findMyTeam().catch(() => null) : null;
                if (!valid() || actionBusy) return;
                const requests = friends.filter(f => f.status === 'pending' && f.sender !== ctx.uid);
                const hasCoopInvite = !!(coopInvite && coopInvite.state === 'waiting' && coopInvite.guest === ctx.uid);
                const count = hasCoopInvite ? 1 : 0;
                this.socialNoticeAnzeige(count, requests.length);
                const nextSignature = JSON.stringify([requests.map(f => f.uid).sort(), hasCoopInvite ? coopInvite.id : '']);
                if (popupError && nextSignature !== currentSignature) popupError.hidden = true;
                currentSignature = nextSignature;
                currentCoopInvite = hasCoopInvite ? coopInvite : null;
                currentAction = requests.length === 1 && !hasCoopInvite
                    ? {kind:'friend', uid:requests[0].uid} : null;
                if (accept) accept.hidden = !currentAction;
                if (reject) reject.hidden = !currentAction;
                if (coopReject) coopReject.hidden = !(hasCoopInvite && !requests.length);
                if (coopJoin) coopJoin.hidden = !(hasCoopInvite && !requests.length);
                const newRequests = requests.filter(r => !knownRequestUids.has(r.uid));
                const removedRequests = [...knownRequestUids].some(uid => !requests.some(r => r.uid === uid));
                knownRequestUids = new Set(requests.map(r => r.uid));
                const notifyToast = (msg, cls) => {
                    if (typeof this.toast === 'function') this.toast(msg, cls);
                    else if (typeof this.log === 'function') this.log(msg, cls);
                };
                if (newRequests.length > 0 || removedRequests) {
                    if (Game.state.view === 'friends' && typeof this.refreshFriendsNow === 'function') {
                        this.refreshFriendsNow();
                    }
                    if (newRequests.length > 0 && (!window.PipSettings || window.PipSettings.get('socialPopups')) && !['combat', 'dead'].includes(Game.state.view)) {
                        const msg = newRequests.length === 1
                            ? `👥 Neue Freundschaftsanfrage von ${newRequests[0].name || 'Spieler'}!`
                            : `👥 ${newRequests.length} neue Freundschaftsanfragen erhalten!`;
                        notifyToast(msg, 'text-yellow-400 font-bold');
                        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('open');
                    }
                }
                if (hasCoopInvite && coopInvite.id !== lastCoopInviteId) {
                    lastCoopInviteId = coopInvite.id;
                    if (Game.state.view === 'friends' && typeof this.refreshFriendsNow === 'function') {
                        this.refreshFriendsNow();
                    }
                    if ((!window.PipSettings || window.PipSettings.get('socialPopups')) && !['combat', 'dead'].includes(Game.state.view)) {
                        notifyToast(`📡 Koop-Einladung von ${coopInvite.hostName || 'Freund'} erhalten! (siehe FREUNDE)`, 'text-cyan-300 font-bold');
                        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('open');
                    }
                } else if (!hasCoopInvite && lastCoopInviteId) {
                    lastCoopInviteId = '';
                    if (Game.state.view === 'friends' && typeof this.refreshFriendsNow === 'function') {
                        this.refreshFriendsNow();
                    }
                }
                if (!requests.length && !count) {
                    dismissed = '';
                    if (popup) {
                        popup.hidden = true;
                        popup.classList.remove('social-popup--friend', 'social-popup--coop', 'social-popup--mixed');
                    }
                } else if (popup && popupText) {
                    const popupsErlaubt = !window.PipSettings || window.PipSettings.get('socialPopups');
                    const viewAllowed = !['combat', 'dead'].includes(Game.state.view);
                    const safe = popupsErlaubt && viewAllowed && !Game.state.inDialog;
                    popup.hidden = !safe || dismissed === currentSignature;
                    popup.classList.remove('social-popup--friend', 'social-popup--coop', 'social-popup--mixed');
                    if (hasCoopInvite && requests.length) {
                        popup.classList.add('social-popup--mixed');
                        if (popupTitle) popupTitle.textContent = '👥 FREUNDSCHAFT & 📡 KOOP';
                    } else if (hasCoopInvite) {
                        popup.classList.add('social-popup--coop');
                        if (popupTitle) popupTitle.textContent = '📡 KOOP-EINLADUNG';
                    } else {
                        popup.classList.add('social-popup--friend');
                        if (popupTitle) popupTitle.textContent = requests.length === 1 ? '👥 FREUNDSCHAFTSANFRAGE' : '👥 FREUNDSCHAFTSANFRAGEN';
                    }
                    const parts = [];
                    if (requests.length) parts.push(`${requests.length} Freundschaftsanfrage${requests.length === 1 ? '' : 'n'}`);
                    if (hasCoopInvite) parts.push(`Koop-Einladung von ${coopInvite.hostName || 'Freund'} (siehe FREUNDE)`);
                    const friend = currentAction && requests[0];
                    popupText.textContent = parts.join(' · ') + (friend && friend.name ? ` · ${friend.name}` : '');
                }
            } catch (_) { if (valid()) { this.socialNoticeAnzeige(0); if (popup) popup.hidden = true; } }
            finally { pending = false; }
        };
        const listeners = [];
        let realtimeDebounce = null;
        const scheduleRealtimeCheck = () => {
            if (stopped) return;
            if (realtimeDebounce) clearTimeout(realtimeDebounce);
            realtimeDebounce = setTimeout(() => {
                realtimeDebounce = null;
                if (!stopped && valid()) check();
            }, 60);
        };
        this.refreshSocialNoticeNow = () => {
            if (!stopped && valid()) scheduleRealtimeCheck();
        };
        if (Network.db && typeof Network.db.ref === 'function') {
            for (const path of [`coopDirect/invites/${ctx.uid}`, `experimentalFriendIndex/${ctx.uid}`, '.info/connected']) {
                try {
                    const ref = Network.db.ref(path);
                    if (ref && typeof ref.on === 'function') {
                        let initial = true;
                        const fn = ref.on('value', snap => {
                            const val = snap && typeof snap.val === 'function' ? snap.val() : null;
                            if (path === '.info/connected') {
                                liveConnected = val === true ? true : (val === false ? false : null);
                            }
                            if (initial) {
                                initial = false;
                                if (path === '.info/connected') {
                                    if (val !== true) return;
                                } else if (!val || (typeof val === 'object' && !Object.keys(val).length)) {
                                    return;
                                }
                            }
                            scheduleRealtimeCheck();
                        });
                        listeners.push({ref, fn});
                    }
                } catch (_) { /* fallback polling handles updates */ }
            }
        }
        const timer = setInterval(check, 10000);
        this._socialNoticeStop = () => {
            stopped = true;
            this.refreshSocialNoticeNow = null;
            clearInterval(timer);
            if (realtimeDebounce) { clearTimeout(realtimeDebounce); realtimeDebounce = null; }
            for (const {ref, fn} of listeners) {
                try { if (typeof ref.off === 'function') ref.off('value', fn); } catch (_) { /* ignore */ }
            }
        };
        check();
    },
    stopFriendsRefresh: function() {
        if (this._friendsRefreshStop) this._friendsRefreshStop();
        this._friendsRefreshStop = null;
        this.refreshFriendsNow = null;
    },
    renderFriends: function() {
        const message = document.getElementById('friends-message');
        const list = document.getElementById('friends-list');
        const registrationError = document.getElementById('friends-registration-error');
        const summaryEl = document.getElementById('friends-online-summary');
        const refreshBtn = document.getElementById('friends-manual-refresh');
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
        const setBusyControls = disabled => {
            const submitBtn = form.querySelector('button');
            if (submitBtn) submitBtn.disabled = disabled;
            if (refreshBtn) refreshBtn.disabled = disabled;
        };
        const running = async (fn, erfolg) => {
            if (busy) return;
            busy = true;
            setBusyControls(true);
            try { melden('VERBINDUNG LÄUFT …'); await fn(); if(erfolg) melden(erfolg); }
            catch (e) {
                const code = e && e.code;
                melden(code === 'PERMISSION_DENIED' || code === 'permission-denied'
                    ? 'Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Regeln nicht aktiv.'
                    : (e && e.message) || 'Verbindung fehlgeschlagen.', true);
            } finally { busy = false; setBusyControls(false); }
        };
        const anzeigen = async (automatic = false) => {
            const callRevision = ++revision;
            const eintraege = await Social.liste();
            const myCoopTeam = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function'
                ? await window.CoopSession.findMyTeam().catch(() => null) : null;
            const coopSessionState = window.CoopSession && typeof window.CoopSession.getState === 'function'
                ? window.CoopSession.getState() : null;
            if (!sichtbar() || callRevision !== revision || (automatic && busy)) return;
            const isPeer = e => Boolean(myCoopTeam && (myCoopTeam.host === e.uid || myCoopTeam.guest === e.uid));
            const visibleEntries = eintraege.filter(e => e.status === 'pending' || e.online || isPeer(e));
            const onlineAccepted = eintraege.filter(e => e.status === 'accepted' && e.online).length;
            const offlineHidden = eintraege.filter(e => e.status === 'accepted' && !e.online && !isPeer(e)).length;
            if (summaryEl) {
                const parts = [`${onlineAccepted} ONLINE`];
                if (offlineHidden > 0) parts.push(`${offlineHidden} OFFLINE AUSGEBLENDET`);
                summaryEl.textContent = parts.join(' · ');
            }
            const signature = JSON.stringify([visibleEntries, offlineHidden, myCoopTeam, coopSessionState?.phase || 'idle']);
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
            if (!eintraege.length) {
                if (focused) name.focus();
                melden('Noch keine Freunde oder offenen Anfragen.');
                return;
            }
            if (!visibleEntries.length) {
                const emptyNote = document.createElement('p');
                emptyNote.className = 'text-xs text-yellow-400 border border-green-900 bg-green-950/20 p-3';
                emptyNote.textContent = offlineHidden > 0
                    ? `Kein Freund gerade online (${offlineHidden} Offline-Freund${offlineHidden === 1 ? '' : 'e'} ausgeblendet).`
                    : 'Keine sichtbaren Einträge.';
                list.appendChild(emptyNote);
                if (focused) name.focus();
                if (!automatic) melden('Stand aktualisiert.');
                return;
            }
            for (const eintrag of visibleEntries) {
                const row = document.createElement('section');
                const isIncomingFriendReq = eintrag.status === 'pending' && eintrag.sender !== Network.myId;
                const isIncomingCoopInvite = Boolean(eintrag.status === 'accepted' && window.CoopSession && myCoopTeam && (myCoopTeam.host === eintrag.uid || myCoopTeam.guest === eintrag.uid) && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId);
                row.className = isIncomingCoopInvite
                    ? 'border border-cyan-400 bg-cyan-950/25 p-3 flex flex-col gap-2'
                    : (isIncomingFriendReq
                        ? 'border border-yellow-500/80 bg-yellow-950/20 p-3 flex flex-col gap-2'
                        : 'border border-green-800 bg-green-950/30 p-3 flex flex-col gap-2');
                row.dataset.friendUid = eintrag.uid;
                const beschreibung = document.createElement('div'); beschreibung.className = 'w-full';
                const titel = document.createElement('strong'); titel.className = 'block text-green-300';
                const details = [];
                if (Number.isInteger(eintrag.lvl) && eintrag.lvl > 0) details.push(`LEVEL ${eintrag.lvl}`);
                if (eintrag.sector && Number.isInteger(eintrag.sector.x) && Number.isInteger(eintrag.sector.y)) details.push(`SEKTOR [${eintrag.sector.x}, ${eintrag.sector.y}]`);
                titel.textContent = [eintrag.name, ...details].join(' · ');
                const status = document.createElement('span');
                status.className = isIncomingFriendReq ? 'block text-xs text-yellow-300 font-bold mt-0.5' : 'block text-xs text-yellow-400 mt-0.5';
                status.textContent = eintrag.status === 'accepted' ? (eintrag.online ? 'ONLINE · aktueller Charakter' : 'OFFLINE · aktives Koop-Team') :
                    (eintrag.sender === Network.myId ? 'FREUNDSCHAFTSANFRAGE GESENDET' : '👥 FREUNDSCHAFTSANFRAGE');
                beschreibung.append(titel, status);
                if (eintrag.status === 'accepted') {
                    const gameInfo = document.createElement('span');
                    gameInfo.className = 'block text-xs text-cyan-300 mt-0.5';
                    const gameName = eintrag.game || (eintrag.online ? 'Pip-Boy 3003' : null);
                    if (gameName) {
                        gameInfo.textContent = `SPIEL: ${gameName}${eintrag.activity ? ` · ${eintrag.activity}` : ''}`;
                        beschreibung.appendChild(gameInfo);
                    }
                }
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
                            waitInfo.textContent = `KOOP-EINLADUNG: Warte auf ${eintrag.name} …`;
                            beschreibung.appendChild(waitInfo);
                            const cancelBtn = document.createElement('button');
                            cancelBtn.type = 'button';
                            cancelBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            cancelBtn.textContent = 'KOOP ABBRECHEN';
                            cancelBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Koop abgebrochen.');
                            primaryActions.appendChild(cancelBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId) {
                            const invInfo = document.createElement('span');
                            invInfo.className = 'block text-xs text-cyan-300 font-bold mt-1';
                            invInfo.textContent = `📡 KOOP-EINLADUNG: ${eintrag.name} lädt dich ins Koop-Team ein!`;
                            beschreibung.appendChild(invInfo);
                            const joinBtn = document.createElement('button');
                            joinBtn.type = 'button';
                            joinBtn.className = 'action-button text-xs border-cyan-400 text-cyan-300';
                            joinBtn.textContent = 'KOOP BEITRETEN';
                            joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Koop beigetreten.');
                            primaryActions.appendChild(joinBtn);
                            const rejectCoopBtn = document.createElement('button');
                            rejectCoopBtn.type = 'button';
                            rejectCoopBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            rejectCoopBtn.textContent = 'KOOP ABLEHNEN';
                            rejectCoopBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Koop-Einladung abgelehnt.');
                            primaryActions.appendChild(rejectCoopBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'active') {
                            const actInfo = document.createElement('span');
                            actInfo.className = 'block text-xs text-cyan-300 font-bold mt-1';
                            actInfo.textContent = 'KOOP-TEAM AKTIV';
                            beschreibung.appendChild(actInfo);
                            if (!window.CoopSession.isActive() && myCoopTeam.guest === Network.myId) {
                                const joinBtn = document.createElement('button');
                                joinBtn.type = 'button';
                                joinBtn.className = 'action-button text-xs border-green-400 text-green-300';
                                joinBtn.textContent = 'KOOP BEITRETEN';
                                joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Koop beigetreten.');
                                primaryActions.appendChild(joinBtn);
                            } else if (!window.CoopSession.isActive() && myCoopTeam.host === Network.myId && typeof window.CoopSession.resumeAsHost === 'function') {
                                const resumeBtn = document.createElement('button');
                                resumeBtn.type = 'button';
                                resumeBtn.className = 'action-button text-xs border-green-400 text-green-300';
                                resumeBtn.textContent = 'KOOP FORTSETZEN';
                                resumeBtn.onclick = () => running(async () => { await window.CoopSession.resumeAsHost(myCoopTeam); }, 'Koop fortgesetzt.');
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
                            leaveBtn.textContent = 'KOOP VERLASSEN';
                            leaveBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Koop verlassen.');
                            primaryActions.appendChild(leaveBtn);
                        } else if (!myCoopTeam && !window.CoopSession.isActive()) {
                            const startBtn = document.createElement('button');
                            startBtn.type = 'button';
                            startBtn.className = 'action-button text-xs border-green-400 text-green-300';
                            startBtn.textContent = 'KOOP STARTEN';
                            startBtn.onclick = () => running(async () => { await window.CoopSession.startAsHost(eintrag.uid, eintrag.name); await anzeigen(); }, `Koop-Einladung an ${eintrag.name} gesendet.`);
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
        if (refreshBtn) {
            refreshBtn.onclick = () => {
                if (!sichtbar()) return;
                running(async () => {
                    if (typeof Network !== 'undefined' && typeof Network.sendHeartbeat === 'function') {
                        await Promise.resolve(Network.sendHeartbeat()).catch(() => {});
                    }
                    nextRegistrationAttempt = 0;
                    await checkRegistration();
                    await anzeigen(false);
                }, 'Freundesliste aktualisiert.');
            };
        }
        this.refreshFriendsNow = () => {
            if (!sichtbar() || busy || polling) return;
            polling = true;
            anzeigen(true).catch(() => {}).finally(() => { polling = false; });
        };
        const listeners = [];
        let realtimeDebounce = null;
        if (typeof Network !== 'undefined' && Network.myId && Network.db && typeof Network.db.ref === 'function') {
            for (const path of [`coopDirect/invites/${Network.myId}`, `experimentalFriendIndex/${Network.myId}`]) {
                try {
                    const ref = Network.db.ref(path);
                    if (ref && typeof ref.on === 'function') {
                        let initial = true;
                        const fn = ref.on('value', snap => {
                            const val = snap && typeof snap.val === 'function' ? snap.val() : null;
                            if (initial) {
                                initial = false;
                                if (!val || (typeof val === 'object' && !Object.keys(val).length)) return;
                            }
                            if (realtimeDebounce) clearTimeout(realtimeDebounce);
                            realtimeDebounce = setTimeout(() => {
                                realtimeDebounce = null;
                                if (this.refreshFriendsNow) this.refreshFriendsNow();
                            }, 60);
                        });
                        listeners.push({ref, fn});
                    }
                } catch (_) { /* polling fallback active */ }
            }
        }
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
        this._friendsRefreshStop = () => {
            disposed = true;
            ++revision;
            clearInterval(timer);
            if (realtimeDebounce) { clearTimeout(realtimeDebounce); realtimeDebounce = null; }
            for (const {ref, fn} of listeners) {
                try { if (typeof ref.off === 'function') ref.off('value', fn); } catch (_) { /* ignore */ }
            }
        };
    }
});
