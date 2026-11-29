// UI der Freundschafts-Beta. Fremde Daten werden ausschließlich als Text
// eingesetzt; Spiel- und Firebase-Berechtigung bleiben unabhängig von der UI.
Object.assign(UI, {
    socialNoticeAnzeige: function(anzahl) {
        const badge = document.getElementById('friend-notice');
        const menu = document.getElementById('friend-notice-menu');
        const toggle = document.getElementById('btn-menu-toggle');
        if (badge) badge.hidden = !anzahl;
        if (menu) { menu.hidden = !anzahl; menu.textContent = anzahl === 1 ? 'TEST-EINLADUNG!' : `${anzahl} TEST-EINLADUNGEN!`; }
        if (toggle) {
            const label = anzahl ? `Menü öffnen – ${anzahl} offene Test-Einladung${anzahl === 1 ? '' : 'en'}` : 'Menü öffnen';
            toggle.setAttribute('aria-label', label); toggle.title = label;
        }
    },
    stopSocialNotice: function() {
        if (this._socialNoticeStop) this._socialNoticeStop();
        this._socialNoticeStop = null;
        this.socialNoticeAnzeige(0);
    },
    startSocialNotice: function() {
        this.stopSocialNotice();
        let ctx;
        try { ctx = Social.zugang(); } catch (_) { return; }
        let stopped = false, pending = false;
        const valid = () => {
            if (stopped || !Game.state || Game.state.isGameOver) return false;
            try { Social.nochAktiv(ctx); return true; } catch (_) { return false; }
        };
        const check = async () => {
            if (!valid()) { if (!stopped) this.stopSocialNotice(); return; }
            if (pending) return;
            pending = true;
            try {
                const connected = (await Network.db.ref('.info/connected').once('value')).val();
                if (!valid()) return;
                if (connected !== true) { this.socialNoticeAnzeige(0); return; }
                const friends = await Social.liste();
                const now = await Social.serverZeit(ctx);
                const accepted = friends.filter(f => f.status === 'accepted');
                const invitations = await Promise.all(accepted.map(f => Social.einladungLaden(f.uid)));
                if (!valid()) return;
                const count = invitations.filter((i, index) => i.status === 'pending' &&
                    i.sender === accepted[index].uid && Number.isFinite(i.expiresAt) && i.expiresAt > now).length;
                this.socialNoticeAnzeige(count);
            } catch (_) { if (valid()) this.socialNoticeAnzeige(0); }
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
        const register = document.getElementById('friends-register');
        const refresh = document.getElementById('friends-refresh');
        const form = document.getElementById('friends-search');
        const name = document.getElementById('friends-name');
        if (!message || !list || !register || !refresh || !form || !name) return;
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
            busy = true; register.disabled = refresh.disabled = true;
            form.querySelector('button').disabled = true;
            try { melden('VERBINDUNG LÄUFT …'); await fn(); if(erfolg) melden(erfolg); }
            catch (e) {
                const code = e && e.code;
                melden(code === 'PERMISSION_DENIED' || code === 'permission-denied'
                    ? 'Zugriff verweigert. Sitzung geändert, Aktion veraltet oder Beta-Regeln nicht aktiv.'
                    : (e && e.message) || 'Verbindung fehlgeschlagen.', true);
            } finally { busy = false; register.disabled = refresh.disabled = false; form.querySelector('button').disabled = false; }
        };
        const anzeigen = async (automatic = false) => {
            const callRevision = ++revision;
            const eintraege = await Social.liste();
            const serverNow = await Social.serverZeit(Social.zugang()).catch(() => null);
            const invites = await Promise.all(eintraege.map(async e => {
                if (e.status !== 'accepted') return null;
                try { return await Social.einladungLaden(e.uid); } catch (_) { return {error:true}; }
            }));
            if (!sichtbar() || callRevision !== revision || (automatic && busy)) return;
            const signature = JSON.stringify([eintraege, invites, serverNow === null,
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
            if (!eintraege.length) { if (focused) refresh.focus(); melden('Noch keine Freunde oder offenen Anfragen.'); return; }
            for (const [index, eintrag] of eintraege.entries()) {
                const row = document.createElement('section');
                row.className = 'border border-green-800 bg-green-950/30 p-3 flex flex-wrap gap-2 items-center';
                row.dataset.friendUid = eintrag.uid;
                const beschreibung = document.createElement('div'); beschreibung.className = 'flex-1 min-w-[12rem]';
                const titel = document.createElement('strong'); titel.className = 'block text-green-300';
                titel.textContent = eintrag.name;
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
                    const invitation = invites[index];
                    const note = document.createElement('span'); note.className = 'block text-xs text-green-300 mt-1';
                    beschreibung.appendChild(note);
                    const inviteButton = (label, action) => {
                        const button = document.createElement('button'); button.type = 'button'; button.className = 'action-button text-sm'; button.textContent = label;
                        button.onclick = () => running(async () => {
                            if (action === 'send') await Social.einladungSenden(eintrag.uid);
                            else await Social.einladungEntscheiden(eintrag.uid, action);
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
                        note.textContent = 'TEST BESTÄTIGT · NOCH KEINE GEMEINSAME WELT'; inviteButton('TEST BEENDEN','ended');
                    } else { note.textContent = 'Einladungstest verfügbar.'; inviteButton('TEST-EINLADUNG','send'); }
                    knopf('ENTFERNEN','removed');
                }
                list.appendChild(row);
            }
            if (focusedUid) {
                const row = [...list.children].find(el => el.dataset.friendUid === focusedUid);
                const next = row && [...row.querySelectorAll('button')].find(b => b.textContent === focusedText);
                (next || refresh).focus();
            }
            if (!automatic) melden('Stand aktualisiert.');
        };
        register.onclick = () => running(async () => { const registriert = await Social.aktiviereName(); melden(`Name registriert: ${registriert}`); });
        refresh.onclick = () => running(anzeigen);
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
            if (busy || polling) return;
            polling = true;
            try { await anzeigen(true); }
            catch (_) { if (sichtbar() && !busy) { autoFehler = true; melden('Aktualisierung fehlgeschlagen. Bitte Verbindung prüfen oder erneut aktualisieren.', true); } }
            finally { polling = false; }
        }, 10000);
        this._friendsRefreshStop = () => { disposed = true; ++revision; clearInterval(timer); };
    }
});
