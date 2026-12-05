// UI der Freundschafts-Beta. Fremde Daten werden ausschließlich als Text
// eingesetzt; Spiel- und Firebase-Berechtigung bleiben unabhängig von der UI.
Object.assign(UI, {
    socialNoticeAnzeige: function(anzahl, anfragen = 0) {
        const badge = document.getElementById('friend-notice');
        const menu = document.getElementById('friend-notice-menu');
        const toggle = document.getElementById('btn-menu-toggle');
        const parts = [];
        if (anfragen) parts.push(`${anfragen} Freundschaftsanfrage${anfragen === 1 ? '' : 'n'}`);
        if (anzahl) parts.push(`${anzahl} offene Test-Einladung${anzahl === 1 ? '' : 'en'}`);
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
                if (action.kind === 'friend') await Social.entscheide(action.uid, status);
                else await Social.einladungEntscheiden(action.uid, status, action.invite);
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
                if (!valid()) return;
                const requests = friends.filter(f => f.status === 'pending' && f.sender !== ctx.uid);
                // Eine fehlende Serverzeit oder einzelne nicht lesbare Einladung
                // darf Freundschaftsanfragen nicht unsichtbar machen.
                const now = await Social.serverZeit(ctx).catch(() => null);
                const accepted = friends.filter(f => f.status === 'accepted');
                const invitations = await Promise.all(accepted.map(f => Social.einladungLaden(f.uid).catch(() => null)));
                if (!valid() || actionBusy) return;
                const incoming = invitations.map((i, index) => ({invite:i, friend:accepted[index]})).filter(({invite:i, friend}) =>
                    now !== null && i && i.status === 'pending' && i.sender === friend.uid && Number.isFinite(i.expiresAt) && i.expiresAt > now);
                const coopInvite = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function' && !window.CoopSession.isActive()
                    ? await window.CoopSession.findMyTeam().catch(() => null) : null;
                const hasCoopInvite = !!(coopInvite && coopInvite.state === 'waiting' && coopInvite.guest === ctx.uid);
                const count = incoming.length + (hasCoopInvite ? 1 : 0);
                this.socialNoticeAnzeige(count, requests.length);
                const nextSignature = JSON.stringify([requests.map(f => f.uid).sort(), incoming.map(({friend,invite}) => `${friend.uid}:${invite.expiresAt}`).sort(), hasCoopInvite ? coopInvite.id : '']);
                if (popupError && nextSignature !== currentSignature) popupError.hidden = true;
                currentSignature = nextSignature;
                currentAction = requests.length + incoming.length === 1 && !hasCoopInvite
                    ? (requests.length ? {kind:'friend',uid:requests[0].uid} : {kind:'invite',uid:incoming[0].friend.uid,invite:incoming[0].invite}) : null;
                if (accept) accept.hidden = !currentAction;
                if (reject) reject.hidden = !currentAction;
                if (!requests.length && !count) { dismissed = ''; if (popup) popup.hidden = true; }
                else if (popup && popupText) {
                    const safe = Game.state.view === 'map' && !Game.state.inDialog;
                    popup.hidden = !safe || dismissed === currentSignature;
                    const parts = [];
                    if (requests.length) parts.push(`${requests.length} Freundschaftsanfrage${requests.length === 1 ? '' : 'n'}`);
                    if (incoming.length) parts.push(`${incoming.length} Test-Einladung${incoming.length === 1 ? '' : 'en'} (noch kein Weltbeitritt)`);
                    if (hasCoopInvite) parts.push(`Koop-Trupp von ${coopInvite.hostName || 'Freund'} (siehe FREUNDE)`);
                    const friend = currentAction && (requests.length ? requests[0] : incoming[0].friend);
                    popupText.textContent = parts.join(' · ') + (friend && friend.name ? ` · ${friend.name}` : '');
                }
                // Nur der Einladende veröffentlicht seine sichtbare Umgebung;
                // ein Fehler darf das Einladungssignal nicht unterdrücken.
                await Promise.allSettled(accepted.map((f,i) =>
                    invitations[i] && now !== null && invitations[i].status === 'accepted' && invitations[i].sender === ctx.uid && invitations[i].expiresAt > now
                        ? Social.vorschauSenden(f.uid, invitations[i], now) : Promise.resolve()));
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
        const activeTeam = document.getElementById('friends-team-active');
        const releaseTeam = document.getElementById('friends-team-release');
        const preview = document.getElementById('friends-preview');
        const previewStatus = document.getElementById('friends-preview-status');
        const previewCanvas = document.getElementById('friends-preview-canvas');
        const previewRefresh = document.getElementById('friends-preview-refresh');
        const previewClose = document.getElementById('friends-preview-close');
        if (!message || !list || !form || !name) return;
        this.stopFriendsRefresh();
        const ctxState = Game.state;
        let disposed = false, busy = false, polling = false, revision = 0, lastSignature = null, autoFehler = false;
        const sichtbar = () => !disposed && Game.state === ctxState && Game.state && Game.state.view === 'friends' && message.isConnected;

        let previewHost = null, previewRevision = 0, previewTimer = null;
        const closePreview = () => { previewHost = null; ++previewRevision; if (previewTimer) clearTimeout(previewTimer); previewTimer = null; if (preview) preview.hidden = true; };
        const drawPreview = data => {
            const ctx = previewCanvas.getContext('2d');
            if (!ctx) throw new Error('Kartenvorschau auf diesem Gerät nicht verfügbar.');
            ctx.fillStyle='#020b02'; ctx.fillRect(0,0,300,300);
            for (let y=0; y<50; y++) for (let x=0; x<50; x++) {
                const t=data.map[y*50+x]; if (t === ' ') continue;
                ctx.fillStyle = '~bp'.includes(t) ? '#428d9c' : '#^Y'.includes(t) ? '#7d9173' : 'X?'.includes(t) ? '#f4d657' : 'VCGSHARK'.includes(t) ? '#c5ef94' : 't"'.includes(t) ? '#288f43' : '#385b35';
                ctx.fillRect(x*6,y*6,6,6);
            }
            ctx.fillStyle='#f5ee51'; ctx.fillRect(data.x*6,data.y*6,6,6);
            previewCanvas.hidden = false;
            previewStatus.textContent = `MOMENTAUFNAHME · SEKTOR ${data.sectorX},${data.sectorY} · GELB = GASTGEBER · NUR SICHTBARE UMGEBUNG`;
        };
        const loadPreview = async host => {
            if (!preview || !previewStatus || !previewCanvas) return;
            previewHost = host; const token = ++previewRevision; preview.hidden = false;
            if (previewTimer) clearTimeout(previewTimer); previewTimer = null;
            previewCanvas.hidden = true;
            previewStatus.textContent = 'KARTENAUSSCHNITT WIRD GELADEN …';
            try {
                const data = await Social.vorschauLaden(host);
                if (sichtbar() && previewHost === host && previewRevision === token) {
                    drawPreview(data);
                    const remaining = Number.isFinite(data.remainingMs) ? data.remainingMs : 30000;
                    previewTimer = setTimeout(() => {
                        if (!sichtbar() || previewHost !== host || previewRevision !== token) return;
                        previewCanvas.hidden = true;
                        previewStatus.textContent = 'MOMENTAUFNAHME ABGELAUFEN · BITTE AKTUALISIEREN';
                    }, remaining);
                }
            }
            catch (e) { if (sichtbar() && previewHost === host && previewRevision === token) previewStatus.textContent = (e && e.message) || 'Vorschau nicht verfügbar.'; }
        };
        if (previewRefresh) previewRefresh.onclick = () => { if (previewHost) loadPreview(previewHost); };
        if (previewClose) previewClose.onclick = closePreview;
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
                    ? 'Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Beta-Regeln nicht aktiv.'
                    : (e && e.message) || 'Verbindung fehlgeschlagen.', true);
            } finally { busy = false; form.querySelector('button').disabled = false; }
        };
        const anzeigen = async (automatic = false) => {
            const callRevision = ++revision;
            const eintraege = await Social.liste();
            const serverNow = await Social.serverZeit(Social.zugang()).catch(() => null);
            const invites = await Promise.all(eintraege.map(async e => {
                if (e.status !== 'accepted') return null;
                try { return await Social.einladungLaden(e.uid); } catch (_) { return {error:true}; }
            }));
            let ownTeam = null;
            if (serverNow !== null && typeof Social.truppLease === 'function') {
                try { ownTeam = await Social.truppLease(Network.myId,serverNow); } catch (_) { /* manuell erneut versuchen */ }
            }
            const myCoopTeam = window.CoopSession && typeof window.CoopSession.findMyTeam === 'function'
                ? await window.CoopSession.findMyTeam().catch(() => null) : null;
            const coopSessionState = window.CoopSession && typeof window.CoopSession.getState === 'function'
                ? window.CoopSession.getState() : null;
            const teams = await Promise.all(eintraege.map(async (e,i) => {
                if (e.status !== 'accepted' || !invites[i] || invites[i].status !== 'accepted' || serverNow === null || invites[i].expiresAt <= serverNow) return null;
                try { return await Social.truppStatus(e.uid,invites[i],serverNow); } catch (_) { return {status:'error'}; }
            }));
            if (!sichtbar() || callRevision !== revision || (automatic && busy)) return;
            if (activeTeam) activeTeam.hidden = !ownTeam || ownTeam.state !== 'held';
            if (previewHost && !eintraege.some((e,i) => e.uid === previewHost && e.status === 'accepted' && invites[i] && invites[i].status === 'accepted' && invites[i].sender === previewHost && invites[i].expiresAt > serverNow)) closePreview();
            const signature = JSON.stringify([eintraege, invites, teams, ownTeam, myCoopTeam, coopSessionState?.phase || 'idle', serverNow === null,
                invites.map(i => !!(i && i.expiresAt > serverNow))]);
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
            for (const [index, eintrag] of eintraege.entries()) {
                const row = document.createElement('section');
                row.className = 'border border-green-800 bg-green-950/30 p-3 flex flex-wrap gap-2 items-center';
                row.dataset.friendUid = eintrag.uid;
                const beschreibung = document.createElement('div'); beschreibung.className = 'flex-1 min-w-[12rem]';
                const titel = document.createElement('strong'); titel.className = 'block text-green-300';
                const details = [];
                if (Number.isInteger(eintrag.lvl) && eintrag.lvl > 0) details.push(`LEVEL ${eintrag.lvl}`);
                if (eintrag.sector && Number.isInteger(eintrag.sector.x) && Number.isInteger(eintrag.sector.y)) details.push(`SEKTOR [${eintrag.sector.x}, ${eintrag.sector.y}]`);
                titel.textContent = [eintrag.name, ...details].join(' · ');
                const status = document.createElement('span'); status.className = 'text-xs text-yellow-400';
                status.textContent = eintrag.status === 'accepted' ? (eintrag.online ? 'ONLINE · aktueller Charakter' : 'OFFLINE · zuletzt gespielter Charakter') :
                    (eintrag.sender === Network.myId ? 'ANFRAGE GESENDET' : 'FREUNDSCHAFTSANFRAGE');
                beschreibung.append(titel,status); row.appendChild(beschreibung);
                const knopf = (label, aktion) => {
                    const button = document.createElement('button'); button.type = 'button'; button.className = 'action-button text-sm'; button.textContent = label;
                    button.onclick = async () => {
                        if (aktion === 'removed' && !(await window.PipDialog.confirm({titel:'FREUNDSCHAFT ENTFERNEN?', text:`${eintrag.name} aus deiner Freundesliste entfernen?`, bestaetigen:'ENTFERNEN', abbrechen:'ABBRECHEN'}))) return;
                        if (!sichtbar()) return;
                        running(async () => { await Social.entscheide(eintrag.uid, aktion); await anzeigen(); }, 'Aktualisiert.');
                    };
                    row.appendChild(button);
                };
                if (eintrag.status === 'pending' && eintrag.sender !== Network.myId) { knopf('ANNEHMEN','accepted'); knopf('ABLEHNEN','declined'); }
                else if (eintrag.status === 'pending') knopf('ZURÜCKZIEHEN','cancelled');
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
                            cancelBtn.className = 'action-button text-sm border-red-500 text-red-400';
                            cancelBtn.textContent = 'TRUPP ABBRECHEN';
                            cancelBtn.onclick = () => running(async () => { await window.CoopSession.leave(); await anzeigen(); }, 'Trupp abgebrochen.');
                            row.appendChild(cancelBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'waiting' && myCoopTeam.guest === Network.myId) {
                            const invInfo = document.createElement('span');
                            invInfo.className = 'block text-xs text-green-300 font-bold mt-1';
                            invInfo.textContent = `${eintrag.name} lädt dich in seinen Koop-Trupp ein!`;
                            beschreibung.appendChild(invInfo);
                            const joinBtn = document.createElement('button');
                            joinBtn.type = 'button';
                            joinBtn.className = 'action-button text-sm border-green-400 text-green-300';
                            joinBtn.textContent = 'TRUPP BEITRETEN';
                            joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Trupp beigetreten.');
                            row.appendChild(joinBtn);
                        } else if (isCoopPeer && myCoopTeam.state === 'active') {
                            const actInfo = document.createElement('span');
                            actInfo.className = 'block text-xs text-cyan-300 font-bold mt-1';
                            actInfo.textContent = 'KOOP-TRUPP AKTIV';
                            beschreibung.appendChild(actInfo);
                            if (!window.CoopSession.isActive() && myCoopTeam.guest === Network.myId) {
                                const joinBtn = document.createElement('button');
                                joinBtn.type = 'button';
                                joinBtn.className = 'action-button text-sm border-green-400 text-green-300';
                                joinBtn.textContent = 'TRUPP BEITRETEN';
                                joinBtn.onclick = () => running(async () => { await window.CoopSession.joinAsGuest(myCoopTeam); }, 'Trupp beigetreten.');
                                row.appendChild(joinBtn);
                            } else {
                                const mapBtn = document.createElement('button');
                                mapBtn.type = 'button';
                                mapBtn.className = 'action-button text-sm';
                                mapBtn.textContent = 'ZUR KARTE';
                                mapBtn.onclick = () => UI.switchView('map');
                                row.appendChild(mapBtn);
                            }
                            const leaveBtn = document.createElement('button');
                            leaveBtn.type = 'button';
                            leaveBtn.className = 'action-button text-sm border-red-500 text-red-400';
                            leaveBtn.textContent = 'TRUPP VERLASSEN';
                            leaveBtn.onclick = () => running(async () => { await window.CoopSession.leave(); await anzeigen(); }, 'Trupp verlassen.');
                            row.appendChild(leaveBtn);
                        } else if (!myCoopTeam && !window.CoopSession.isActive()) {
                            const startBtn = document.createElement('button');
                            startBtn.type = 'button';
                            startBtn.className = 'action-button text-sm border-green-400 text-green-300';
                            startBtn.textContent = 'TRUPP STARTEN';
                            startBtn.onclick = () => running(async () => { await window.CoopSession.startAsHost(eintrag.uid, eintrag.name); await anzeigen(); }, `Trupp mit ${eintrag.name} gestartet.`);
                            row.appendChild(startBtn);
                        }
                    }
                    const invitation = invites[index];
                    const note = document.createElement('span'); note.className = 'block text-xs text-green-300 mt-1';
                    beschreibung.appendChild(note);
                    const inviteButton = (label, action) => {
                        const button = document.createElement('button'); button.type = 'button'; button.className = 'action-button text-sm'; button.textContent = label;
                        button.onclick = () => running(async () => {
                            if (action === 'send') await Social.einladungSenden(eintrag.uid);
                            else { if (action === 'ended') await Social.truppVerlassen(eintrag.uid); await Social.einladungEntscheiden(eintrag.uid, action); }
                            await anzeigen();
                        }, 'Einladungstest aktualisiert.');
                        row.appendChild(button);
                    };
                    if (invitation && invitation.error || serverNow === null) {
                        note.textContent = 'Einladungstest nicht verfügbar. Regeln oder Verbindung prüfen.';
                    } else if (invitation && invitation.expiresAt > serverNow && invitation.status === 'pending') {
                        if (invitation.sender === Network.myId) { note.textContent = 'TEST-EINLADUNG GESENDET'; inviteButton('ZURÜCKZIEHEN','cancelled'); }
                        else { note.textContent = 'TEST-EINLADUNG ERHALTEN · KEIN WELTBEITRITT'; inviteButton('TEST ANNEHMEN','accepted'); inviteButton('ABLEHNEN','declined'); }
                    } else if (invitation && invitation.expiresAt > serverNow && invitation.status === 'accepted') {
                        note.textContent = 'TEST BESTÄTIGT · NOCH KEINE GEMEINSAME WELT';
                        const team = teams[index] || {status:'error'};
                        const teamNote = document.createElement('span'); teamNote.className = 'block text-xs text-yellow-400 mt-1';
                        teamNote.textContent = ({available:'TRUPPTEST: BEIDE MÜSSEN RESERVIEREN', waiting:'TRUPPTEST: WARTE AUF FREUND', ready:'TRUPPTEST: BEIDE RESERVIERT · KEIN WELTBEITRITT',
                            old:'ALTE RESERVIERUNG BITTE FREIGEBEN', 'own-busy':'DU BIST BEREITS FÜR EINEN ANDEREN TRUPP RESERVIERT',
                            'peer-busy':'FREUND BELEGT ODER NICHT VERFÜGBAR', error:'TRUPPTEST NICHT VERFÜGBAR · REGELN ODER VERBINDUNG PRÜFEN'})[team.status] || 'TRUPPTEST ABGELAUFEN';
                        beschreibung.appendChild(teamNote);
                        if (team.status === 'available') {
                            const button = document.createElement('button'); button.type='button'; button.className='action-button text-sm'; button.textContent='TRUPPTEST RESERVIEREN';
                            button.onclick = () => running(async () => { await Social.truppReservieren(eintrag.uid); await anzeigen(); }, 'Trupptest reserviert.'); row.appendChild(button);
                        } else if (['waiting','ready','old','own-busy'].includes(team.status) || team.reserved) {
                            const button = document.createElement('button'); button.type='button'; button.className='action-button text-sm'; button.textContent='RESERVIERUNG LÖSEN';
                            button.onclick = () => running(async () => { await Social.truppVerlassen(); await anzeigen(); }, 'Reservierung gelöst.'); row.appendChild(button);
                        }
                        if (invitation.sender === eintrag.uid && preview) {
                            const button = document.createElement('button'); button.type = 'button'; button.className = 'action-button text-sm'; button.textContent = 'KARTE ANSEHEN';
                            button.onclick = () => loadPreview(eintrag.uid); row.appendChild(button);
                        }
                        inviteButton('TEST BEENDEN','ended');
                    } else { note.textContent = 'Einladungstest verfügbar.'; inviteButton('TEST-EINLADUNG','send'); }
                    knopf('ENTFERNEN','removed');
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
        if (releaseTeam) releaseTeam.onclick = () => running(async () => { await Social.truppVerlassen(); await anzeigen(); }, 'Reservierung gelöst.');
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
        this._friendsRefreshStop = () => { disposed = true; ++revision; closePreview(); clearInterval(timer); };
    }
});
