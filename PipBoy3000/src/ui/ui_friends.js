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
            if (anzahl && anfragen) {
                menu.textContent = `${anfragen}× FREUND · ${anzahl}× KOOP`;
            } else if (anzahl) {
                menu.textContent = anzahl > 1 ? `${anzahl}× KOOP-EINLADUNG` : 'KOOP-EINLADUNG';
            } else if (anfragen) {
                menu.textContent = anfragen > 1 ? `${anfragen}× FREUNDSCHAFTSANFRAGE` : 'FREUNDSCHAFTSANFRAGE';
            } else {
                menu.textContent = '';
            }
            menu.className = onlyCoop ? 'text-[11px] leading-tight text-cyan-300 font-bold shrink-0' : 'text-[11px] leading-tight text-yellow-400 font-bold shrink-0';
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
        const POPUP_AUTO_HIDE_SEC = 12;
        const popup = document.getElementById('social-popup');
        const popupTitle = document.getElementById('social-popup-title');
        const popupText = document.getElementById('social-popup-text');
        const popupError = document.getElementById('social-popup-error');
        const popupCountdownEl = document.getElementById('social-popup-countdown');
        const open = document.getElementById('social-popup-open');
        const accept = document.getElementById('social-popup-accept');
        const reject = document.getElementById('social-popup-reject');
        const coopReject = document.getElementById('social-popup-coop-reject');
        const coopJoin = document.getElementById('social-popup-coop-join');
        const popupBug = document.getElementById('social-popup-bug');
        let currentSignature = '', currentAction = null, currentCoopInvite = null, lastCoopInviteId = '';
        let dismissedFriendSig = '', dismissedCoopSig = '';
        let liveConnected = null;
        let knownRequestUids = new Set();
        let popupCountdown = 0;
        let trackedCoopInvite = null;
        let countdownTimeout = null;
        const handledCoopInviteIds = new Set();
        const notifiedExpiredInviteIds = new Set();
        const renderCountdownLabel = () => {
            if (!popupCountdownEl) return;
            const hasErr = !!(popupError && !popupError.hidden);
            if (!popup || popup.hidden || actionBusy || hasErr || popupCountdown <= 0) {
                popupCountdownEl.hidden = true;
                return;
            }
            popupCountdownEl.textContent = `Schließt in ${popupCountdown}s (weiter unter Freunde)`;
            popupCountdownEl.hidden = false;
        };
        const dismissPopupNow = () => {
            if (currentCoopInvite) dismissedCoopSig = `coop:${currentCoopInvite.id}`;
            else if (currentSignature) dismissedFriendSig = currentSignature;
            dismissed = currentSignature;
            popupCountdown = 0;
            if (popup) popup.hidden = true;
            renderCountdownLabel();
        };
        const notifyCoopExpired = (inviteId, hostName) => {
            if (!inviteId || notifiedExpiredInviteIds.has(inviteId) || handledCoopInviteIds.has(inviteId)) return;
            notifiedExpiredInviteIds.add(inviteId);
            const msg = `⌛ Koop-Einladung von ${hostName || 'Freund'} nach 3 Minuten ohne Antwort beendet.`;
            notifyToast(msg, 'text-yellow-400 font-bold');
            if (typeof this.log === 'function') this.log(msg, 'text-yellow-400');
            if (currentCoopInvite?.id === inviteId && popup) {
                popup.hidden = true;
                popupCountdown = 0;
                renderCountdownLabel();
            }
            if (Game.state.view === 'friends' && typeof this.refreshFriendsNow === 'function') {
                this.refreshFriendsNow();
            }
        };
        const scheduleCountdownTick = () => {
            if (countdownTimeout) { clearTimeout(countdownTimeout); countdownTimeout = null; }
            if (stopped) return;
            const needsPopupTick = !!(popup && !popup.hidden && !actionBusy && (!popupError || popupError.hidden) && popupCountdown > 0);
            const needsExpireTick = !!(trackedCoopInvite && trackedCoopInvite.inviteUntil && !handledCoopInviteIds.has(trackedCoopInvite.id) && !notifiedExpiredInviteIds.has(trackedCoopInvite.id));
            if (!needsPopupTick && !needsExpireTick) return;
            countdownTimeout = setTimeout(() => {
                countdownTimeout = null;
                if (stopped || !valid()) return;
                if (trackedCoopInvite && trackedCoopInvite.inviteUntil && Date.now() >= trackedCoopInvite.inviteUntil &&
                    !handledCoopInviteIds.has(trackedCoopInvite.id) && !notifiedExpiredInviteIds.has(trackedCoopInvite.id)) {
                    const expired = trackedCoopInvite;
                    trackedCoopInvite = null;
                    notifyCoopExpired(expired.id, expired.hostName);
                    scheduleRealtimeCheck();
                }
                if (popup && !popup.hidden && !actionBusy && (!popupError || popupError.hidden) && popupCountdown > 0) {
                    popupCountdown -= 1;
                    if (popupCountdown <= 0) {
                        dismissPopupNow();
                    } else {
                        renderCountdownLabel();
                    }
                }
                scheduleCountdownTick();
            }, 1000);
        };
        if (open) open.onclick = () => {
            if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
                if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                return;
            }
            dismissed = currentSignature;
            if (popup) popup.hidden = true;
            if (valid() && !Game.state.inDialog) {
                if (Game.state.view !== 'friends') this.switchView('friends');
                else if (typeof this.refreshFriendsNow === 'function') this.refreshFriendsNow();
            }
        };
        if (popupBug) popupBug.onclick = () => {
            const errTxt = (popupError && !popupError.hidden && popupError.textContent)
                ? popupError.textContent
                : 'Koop-Einladung fehlgeschlagen';
            if (typeof this.openQuickBugReport === 'function') {
                this.openQuickBugReport('coop-error', errTxt);
            }
        };
        const valid = () => {
            if (stopped || !Game.state || Game.state.isGameOver) return false;
            try { Social.nochAktiv(ctx); return true; } catch (_) { return false; }
        };
        const notifyToast = (msg, cls) => {
            if (typeof this.toast === 'function') this.toast(msg, cls);
            else if (typeof this.log === 'function') this.log(msg, cls);
        };
        const decide = async status => {
            if (actionBusy || !currentAction || !valid() || !popup || popup.hidden || Game.state.inDialog || ['combat', 'dead'].includes(Game.state.view)) return;
            const action = currentAction;
            let success = false;
            actionBusy = true;
            if (accept) accept.disabled = true;
            if (reject) reject.disabled = true;
            if (popupError) popupError.hidden = true;
            if (popupBug) popupBug.hidden = true;
            try {
                await Social.entscheide(action.uid, status);
                success = true;
                const actorName = action.name || 'Spieler';
                if (status === 'accepted') notifyToast(`🤝 Freundschaftsanfrage von ${actorName} angenommen!`, 'text-[#39ff14] font-bold');
                else if (status === 'declined') notifyToast(`❌ Freundschaftsanfrage von ${actorName} abgelehnt.`, 'text-yellow-400');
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
            if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
                if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                return;
            }
            if (actionBusy || !currentCoopInvite || !valid() || !window.CoopSession || typeof window.CoopSession.joinAsGuest !== 'function') return;
            const team = currentCoopInvite;
            actionBusy = true;
            coopJoin.disabled = true;
            if (coopReject) coopReject.disabled = true;
            if (popupError) popupError.hidden = true;
            if (popupBug) popupBug.hidden = true;
            try {
                await window.CoopSession.joinAsGuest(team);
                handledCoopInviteIds.add(team.id);
                notifyToast(`🤝 Koop mit ${team.hostName || 'Freund'} gestartet!`, 'text-[#39ff14] font-bold');
                if (valid() && popup) popup.hidden = true;
            } catch (err) {
                const msg = (err && err.message) || 'Koop-Beitritt fehlgeschlagen.';
                if (valid() && popupError) {
                    popupError.textContent = msg;
                    popupError.hidden = false;
                }
                if (valid() && popupBug) popupBug.hidden = false;
                renderCountdownLabel();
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
            if (popupBug) popupBug.hidden = true;
            try {
                await window.CoopSession.leave(team.id);
                handledCoopInviteIds.add(team.id);
                notifyToast(`❌ Koop-Einladung von ${team.hostName || 'Freund'} abgelehnt.`, 'text-yellow-400');
                if (valid() && popup) popup.hidden = true;
            } catch (err) {
                const msg = (err && err.message) || 'Koop-Einladung konnte nicht abgelehnt werden.';
                if (valid() && popupError) {
                    popupError.textContent = msg;
                    popupError.hidden = false;
                }
                if (valid() && popupBug) popupBug.hidden = false;
                renderCountdownLabel();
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
                const nowMs = Date.now();
                const inviteEnd = coopInvite && (Number.isSafeInteger(coopInvite.inviteUntil) ? coopInvite.inviteUntil : coopInvite.until);
                const coopInviteExpired = !!(coopInvite && coopInvite.state === 'waiting' && Number.isSafeInteger(inviteEnd) && inviteEnd <= nowMs);
                if (coopInviteExpired && coopInvite.guest === ctx.uid) {
                    notifyCoopExpired(coopInvite.id, coopInvite.hostName);
                }
                const hasCoopInvite = !!(coopInvite && coopInvite.state === 'waiting' && coopInvite.guest === ctx.uid && !coopInviteExpired);
                if (hasCoopInvite) {
                    trackedCoopInvite = {
                        id: coopInvite.id,
                        hostName: coopInvite.hostName || 'Freund',
                        inviteUntil: Number.isSafeInteger(coopInvite.inviteUntil) ? coopInvite.inviteUntil : (Number.isSafeInteger(coopInvite.until) ? coopInvite.until : null)
                    };
                } else if (trackedCoopInvite && !actionBusy && !handledCoopInviteIds.has(trackedCoopInvite.id) && !notifiedExpiredInviteIds.has(trackedCoopInvite.id)) {
                    const prev = trackedCoopInvite;
                    trackedCoopInvite = null;
                    if (prev.inviteUntil && nowMs >= prev.inviteUntil - 2000) {
                        notifyCoopExpired(prev.id, prev.hostName);
                    } else if (Network.db && typeof Network.db.ref === 'function') {
                        Network.db.ref(`coopDirect/teams/${prev.id}/meta`).once('value').then(snap => {
                            const meta = snap && typeof snap.val === 'function' ? snap.val() : null;
                            if (valid() && meta && meta.state === 'left' && meta.leftReason === 'expired') {
                                notifyCoopExpired(prev.id, prev.hostName);
                            }
                        }).catch(() => {});
                    }
                }
                const count = hasCoopInvite ? 1 : 0;
                this.socialNoticeAnzeige(count, requests.length);
                const friendSig = 'friend:' + JSON.stringify(requests.map(f => f.uid).sort());
                const coopSig = hasCoopInvite ? `coop:${coopInvite.id}` : '';
                if (!hasCoopInvite) dismissedCoopSig = '';
                if (!requests.length) dismissedFriendSig = '';
                // Strikte Trennung: Im Popup wird IMMER nur EINE Kategorie gezeigt (entweder Koop ODER Freundschaft), nie gemischt!
                const showCoop = hasCoopInvite && dismissedCoopSig !== coopSig;
                const showFriend = !showCoop && requests.length > 0 && dismissedFriendSig !== friendSig;
                const activeMode = showCoop ? 'coop' : (showFriend ? 'friend' : 'none');
                const nextSignature = activeMode === 'coop' ? coopSig : (activeMode === 'friend' ? friendSig : '');
                if (nextSignature !== currentSignature) {
                    if (popupError) popupError.hidden = true;
                    if (popupBug) popupBug.hidden = true;
                    popupCountdown = nextSignature ? POPUP_AUTO_HIDE_SEC : 0;
                }
                currentSignature = nextSignature;
                currentCoopInvite = activeMode === 'coop' ? coopInvite : null;
                currentAction = activeMode === 'friend' && requests.length === 1
                    ? {kind: 'friend', uid: requests[0].uid, name: requests[0].name || 'Spieler'} : null;
                if (accept) accept.hidden = !currentAction;
                if (reject) reject.hidden = !currentAction;
                if (coopReject) coopReject.hidden = activeMode !== 'coop';
                if (coopJoin) coopJoin.hidden = activeMode !== 'coop';
                if (open) open.hidden = !(activeMode === 'friend' && requests.length > 1);
                const newRequests = requests.filter(r => !knownRequestUids.has(r.uid));
                const removedRequests = [...knownRequestUids].some(uid => !requests.some(r => r.uid === uid));
                knownRequestUids = new Set(requests.map(r => r.uid));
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
                        notifyToast(`📡 Koop-Einladung von ${coopInvite.hostName || 'Freund'} erhalten!`, 'text-cyan-300 font-bold');
                        if (window.PipAudio && typeof window.PipAudio.play === 'function') window.PipAudio.play('open');
                    }
                } else if (!hasCoopInvite && lastCoopInviteId) {
                    lastCoopInviteId = '';
                    if (Game.state.view === 'friends' && typeof this.refreshFriendsNow === 'function') {
                        this.refreshFriendsNow();
                    }
                }
                if (activeMode === 'none') {
                    dismissed = '';
                    popupCountdown = 0;
                    if (popup) {
                        popup.hidden = true;
                        popup.classList.remove('social-popup--friend', 'social-popup--coop', 'social-popup--mixed');
                    }
                    renderCountdownLabel();
                } else if (popup && popupText) {
                    const popupsErlaubt = !window.PipSettings || window.PipSettings.get('socialPopups');
                    const viewAllowed = !['combat', 'dead'].includes(Game.state.view);
                    const safe = popupsErlaubt && viewAllowed && !Game.state.inDialog;
                    const wasHidden = popup.hidden;
                    popup.hidden = !safe || dismissed === currentSignature;
                    if (!popup.hidden && (wasHidden || popupCountdown <= 0) && dismissed !== currentSignature && (!popupError || popupError.hidden)) {
                        popupCountdown = POPUP_AUTO_HIDE_SEC;
                    }
                    popup.classList.remove('social-popup--friend', 'social-popup--coop', 'social-popup--mixed');
                    if (activeMode === 'coop') {
                        popup.classList.add('social-popup--coop');
                        if (popupTitle) popupTitle.textContent = '📡 KOOP-EINLADUNG';
                        popupText.textContent = `Koop-Einladung von ${coopInvite.hostName || 'Freund'}`;
                    } else {
                        popup.classList.add('social-popup--friend');
                        if (popupTitle) popupTitle.textContent = requests.length === 1 ? '👥 FREUNDSCHAFTSANFRAGE' : '👥 FREUNDSCHAFTSANFRAGEN';
                        const friend = requests[0];
                        popupText.textContent = requests.length === 1
                            ? `Freundschaftsanfrage: ${friend && friend.name ? friend.name : 'Spieler'} möchte mit dir befreundet sein.`
                            : `${requests.length} Freundschaftsanfragen warten auf deine Antwort.`;
                    }
                    renderCountdownLabel();
                }
                scheduleCountdownTick();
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
            if (countdownTimeout) { clearTimeout(countdownTimeout); countdownTimeout = null; }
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
        const coopTutBtn = document.getElementById('friends-coop-tutorial');
        const coopBanner = document.getElementById('friends-coop-banner');
        const coopBannerStart = document.getElementById('friends-coop-banner-start');
        const coopBannerHide = document.getElementById('friends-coop-banner-hide');
        const form = document.getElementById('friends-search');
        const name = document.getElementById('friends-name');
        if (!message || !list || !form || !name) return;
        if (coopTutBtn && !coopTutBtn.onclick) {
            coopTutBtn.onclick = () => { if (typeof this.openCoopTutorial === 'function') this.openCoopTutorial(); };
        }
        if (coopBanner) {
            const seen = Boolean(window.CoopTutorial && typeof window.CoopTutorial.hasSeen === 'function' && window.CoopTutorial.hasSeen());
            coopBanner.hidden = seen;
            if (coopBannerStart) {
                coopBannerStart.onclick = () => {
                    coopBanner.hidden = true;
                    if (typeof this.openCoopTutorial === 'function') this.openCoopTutorial();
                };
            }
            if (coopBannerHide) {
                coopBannerHide.onclick = () => {
                    coopBanner.hidden = true;
                    if (window.CoopTutorial && typeof window.CoopTutorial.markSeen === 'function') window.CoopTutorial.markSeen();
                };
            }
        }
        const runCardEl = document.getElementById('friends-run-chronicle-card');
        if (runCardEl && typeof Game !== 'undefined' && Game.state && window.WastelandChronicle && typeof window.WastelandChronicle.formatRunCard === 'function') {
            const card = window.WastelandChronicle.formatRunCard(Game.state);
            runCardEl.hidden = false;
            runCardEl.replaceChildren();
            const infoWrap = document.createElement('div');
            infoWrap.className = 'min-w-0 flex-1 space-y-0.5';
            const title = document.createElement('div');
            title.className = 'text-green-400 font-bold tracking-wider';
            title.textContent = `📜 DEIN RUN · ${card.playerName} (LVL ${card.lvl})`;
            const statsLine = document.createElement('div');
            statsLine.className = 'text-green-200/90 text-[11px] truncate';
            const seasonBit = (card.season && card.season.active)
                ? ` · ${card.season.trophyUnlocked ? `🏅 ${card.season.trophyLabel}` : card.season.label}`
                : '';
            statsLine.textContent = `👹 ${card.bossesKilled} Bosse · 🗺️ ${card.exploredCount}/100 Sek. · ☀️ ${card.daysSurvived} Tage${seasonBit}`;
            infoWrap.append(title, statsLine);
            const btnWrap = document.createElement('div');
            btnWrap.className = 'flex items-center gap-1.5 shrink-0';
            const btnShare = document.createElement('button');
            btnShare.type = 'button';
            btnShare.className = 'action-button text-[11px] border-cyan-500 text-cyan-300 py-0.5 px-2';
            btnShare.style.minHeight = '1.75rem';
            btnShare.textContent = '📋 TEILEN';
            btnShare.onclick = () => { if (typeof UI.copyRunChronicle === 'function') UI.copyRunChronicle(); };
            const btnCompare = document.createElement('button');
            btnCompare.type = 'button';
            btnCompare.className = 'action-button text-[11px] border-yellow-500 text-yellow-300 py-0.5 px-2';
            btnCompare.style.minHeight = '1.75rem';
            btnCompare.textContent = '🏆 VERGLEICHEN';
            btnCompare.onclick = () => { if (typeof UI.showHighscoreBoard === 'function') UI.showHighscoreBoard(); };
            btnWrap.append(btnShare, btnCompare);
            runCardEl.append(infoWrap, btnWrap);
        }
        this.stopFriendsRefresh();
        const ctxState = Game.state;
        let disposed = false, busy = false, polling = false, revision = 0, lastSignature = null, autoFehler = false;
        const sichtbar = () => !disposed && Game.state === ctxState && Game.state && Game.state.view === 'friends' && message.isConnected;

        const melden = (text, fehler = false, isCoopErr = false) => {
            if (!sichtbar()) return;
            message.replaceChildren();
            const span = document.createElement('span');
            span.textContent = text;
            message.appendChild(span);
            if (fehler && isCoopErr && typeof UI.openQuickBugReport === 'function') {
                const bugBtn = document.createElement('button');
                bugBtn.type = 'button';
                bugBtn.className = 'action-button text-xs border-red-500 text-red-300 ml-2 py-0.5 px-2 inline-flex';
                bugBtn.style.minHeight = '1.6rem';
                bugBtn.textContent = '🐞 BUG SENDEN';
                bugBtn.onclick = () => UI.openQuickBugReport('coop-error', text);
                message.appendChild(bugBtn);
            }
            message.className = fehler ? 'text-sm text-red-400 flex flex-wrap items-center gap-1' : 'text-sm text-green-300';
        };
        const setBusyControls = disabled => {
            const submitBtn = form.querySelector('button');
            if (submitBtn) submitBtn.disabled = disabled;
            if (refreshBtn) refreshBtn.disabled = disabled;
        };
        const running = async (fn, erfolg, opts = {}) => {
            if (busy) return;
            busy = true;
            setBusyControls(true);
            try {
                melden('VERBINDUNG LÄUFT …');
                await fn();
                if (erfolg) {
                    melden(erfolg);
                    if (opts.toast !== false && typeof UI.toast === 'function') {
                        UI.toast(erfolg, opts.toastClass || 'text-[#39ff14]');
                    }
                }
            }
            catch (e) {
                const code = e && e.code;
                const errMsg = code === 'PERMISSION_DENIED' || code === 'permission-denied'
                    ? 'Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Regeln nicht aktiv.'
                    : (e && e.message) || 'Verbindung fehlgeschlagen.';
                melden(errMsg, true, Boolean(opts.coopError));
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
            const isCoopPeerEntry = e => Boolean(e.status === 'accepted' && window.CoopSession && myCoopTeam && (myCoopTeam.host === e.uid || myCoopTeam.guest === e.uid));
            const sortedEntries = [...visibleEntries].sort((a, b) => {
                const rank = e => {
                    if (isCoopPeerEntry(e) && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId) return 0;
                    if (isCoopPeerEntry(e)) return 1;
                    if (e.status === 'pending' && e.sender !== Network.myId) return 2;
                    if (e.status === 'pending') return 3;
                    return 4;
                };
                return rank(a) - rank(b);
            });
            let lastSection = '';
            const addSectionHeader = (key, title, cls) => {
                if (lastSection === key) return;
                lastSection = key;
                const hdr = document.createElement('div');
                hdr.className = `text-[11px] font-mono font-bold tracking-widest uppercase pt-1 pb-0.5 border-b ${cls}`;
                hdr.textContent = title;
                list.appendChild(hdr);
            };
            for (const eintrag of sortedEntries) {
                const row = document.createElement('section');
                const isIncomingFriendReq = eintrag.status === 'pending' && eintrag.sender !== Network.myId;
                const isIncomingCoopInvite = Boolean(eintrag.status === 'accepted' && window.CoopSession && myCoopTeam && (myCoopTeam.host === eintrag.uid || myCoopTeam.guest === eintrag.uid) && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId);
                if (isIncomingCoopInvite) addSectionHeader('coop-in', '📡 EINGEHENDE KOOP-EINLADUNG', 'text-cyan-300 border-cyan-800');
                else if (isCoopPeerEntry(eintrag)) addSectionHeader('coop-active', '📡 AKTIVE KOOP-GRUPPE', 'text-cyan-400 border-cyan-900');
                else if (eintrag.status === 'pending') addSectionHeader('friend-req', '👥 FREUNDSCHAFTSANFRAGEN', 'text-yellow-300 border-yellow-800');
                else addSectionHeader('friends', '🤝 FREUNDE', 'text-green-400 border-green-900');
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
                        const feedbackMap = {
                            accepted: `🤝 Freundschaftsanfrage von ${eintrag.name} angenommen!`,
                            declined: `❌ Freundschaftsanfrage von ${eintrag.name} abgelehnt.`,
                            cancelled: `↩️ Freundschaftsanfrage an ${eintrag.name} zurückgezogen.`,
                            removed: `🗑️ ${eintrag.name} aus der Freundesliste entfernt.`
                        };
                        running(async () => { await Social.entscheide(eintrag.uid, aktion); await anzeigen(); }, feedbackMap[aktion] || 'Aktualisiert.');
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
                            const deadline = Number.isSafeInteger(myCoopTeam.inviteUntil) ? myCoopTeam.inviteUntil : myCoopTeam.until;
                            const secLeft = Number.isSafeInteger(deadline) ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : null;
                            const timeTxt = secLeft !== null ? ` (noch ${Math.floor(secLeft / 60)}:${String(secLeft % 60).padStart(2, '0')})` : '';
                            waitInfo.textContent = `KOOP-EINLADUNG: Warte auf ${eintrag.name}${timeTxt} …`;
                            beschreibung.appendChild(waitInfo);
                            const cancelBtn = document.createElement('button');
                            cancelBtn.type = 'button';
                            cancelBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            cancelBtn.textContent = 'KOOP ABBRECHEN';
                            cancelBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, `↩️ Koop-Einladung an ${eintrag.name} abgebrochen.`, { coopError: true });
                            primaryActions.appendChild(cancelBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId) {
                            const invInfo = document.createElement('span');
                            invInfo.className = 'block text-xs text-cyan-300 font-bold mt-1';
                            const deadline = Number.isSafeInteger(myCoopTeam.inviteUntil) ? myCoopTeam.inviteUntil : myCoopTeam.until;
                            const secLeft = Number.isSafeInteger(deadline) ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : null;
                            const timeTxt = secLeft !== null ? ` (noch ${Math.floor(secLeft / 60)}:${String(secLeft % 60).padStart(2, '0')})` : '';
                            invInfo.textContent = `📡 KOOP-EINLADUNG: ${eintrag.name} lädt dich ins Koop-Team ein!${timeTxt}`;
                            beschreibung.appendChild(invInfo);
                            const joinBtn = document.createElement('button');
                            joinBtn.type = 'button';
                            joinBtn.className = 'action-button text-xs border-cyan-400 text-cyan-300';
                            joinBtn.textContent = 'BEITRETEN';
                            joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, `🤝 Koop mit ${eintrag.name} gestartet!`, { coopError: true });
                            primaryActions.appendChild(joinBtn);
                            const rejectCoopBtn = document.createElement('button');
                            rejectCoopBtn.type = 'button';
                            rejectCoopBtn.className = 'action-button text-xs border-red-500 text-red-400';
                            rejectCoopBtn.textContent = 'ABLEHNEN';
                            rejectCoopBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, `❌ Koop-Einladung von ${eintrag.name} abgelehnt.`, { coopError: true, toastClass: 'text-yellow-400' });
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
                                joinBtn.textContent = 'BEITRETEN';
                                joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, `🤝 Koop mit ${eintrag.name} fortgesetzt!`, { coopError: true });
                                primaryActions.appendChild(joinBtn);
                            } else if (!window.CoopSession.isActive() && myCoopTeam.host === Network.myId && typeof window.CoopSession.resumeAsHost === 'function') {
                                const resumeBtn = document.createElement('button');
                                resumeBtn.type = 'button';
                                resumeBtn.className = 'action-button text-xs border-green-400 text-green-300';
                                resumeBtn.textContent = 'KOOP FORTSETZEN';
                                resumeBtn.onclick = () => running(async () => { await window.CoopSession.resumeAsHost(myCoopTeam); }, `🤝 Koop mit ${eintrag.name} fortgesetzt!`, { coopError: true });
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
                            leaveBtn.onclick = () => running(async () => { await window.CoopSession.leave(myCoopTeam.id); await anzeigen(); }, 'Koop verlassen.', { coopError: true, toastClass: 'text-yellow-400' });
                            primaryActions.appendChild(leaveBtn);
                        } else if (!myCoopTeam && !window.CoopSession.isActive()) {
                            const startBtn = document.createElement('button');
                            startBtn.type = 'button';
                            startBtn.className = 'action-button text-xs border-green-400 text-green-300';
                            startBtn.textContent = 'KOOP STARTEN';
                            startBtn.onclick = () => running(async () => { await window.CoopSession.startAsHost(eintrag.uid, eintrag.name); await anzeigen(); }, `📡 Koop-Einladung an ${eintrag.name} gesendet.`, { coopError: true, toast: false });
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
            running(async () => { await Social.sende(wert); name.value = ''; await anzeigen(); }, wert ? `Freundschaftsanfrage an ${wert} gesendet!` : 'Anfrage gesendet.');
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
