// [2026-01-18 14:00:00] admin.js - Updated for SPECIAL 20 & Backpack System

const Admin = window.Admin = {
    // UID ist öffentlich und keine Zugangsdaten. Die Firebase-Regeln setzen
    // die tatsächliche Berechtigung unabhängig von dieser Anzeige durch.
    adminUid: "y7leFkzBmqN05Dj5M2f49fP3v0a2",
    dbData: {},
    bugData: {},
    lbData: {},
    currentPath: null,
    currentUserData: null,
    itemsList: [],
    isLoaded: false,
    authStarted: false,
    generation: 0,
    refs: [],
    invFilter: {search: "", category: "ALL"},

    escape: function(value) {
        return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
    },

    resetAdmin: function() {
        this.generation++;
        this.refs.forEach(ref => ref.off('value'));
        this.refs = [];
        this.dbData = {}; this.bugData = {}; this.lbData = {};
        this.currentPath = null; this.currentUserData = null; this.isLoaded = false;
        document.getElementById('app-ui').classList.add('hidden');
        document.getElementById('admin-loader').classList.add('hidden');
        document.getElementById('gate-screen').classList.remove('hidden');
        document.getElementById('editor-content').classList.add('hidden');
        document.getElementById('no-selection').classList.remove('hidden');
        for (const id of ['user-list', 'bug-list', 'lb-list']) {
            const el = document.getElementById(id);
            if (el) el.textContent = '';
        }
        for (const id of ['bug-overlay', 'lb-overlay', 'admin-confirm-overlay', 'admin-item-editor-overlay']) {
            const el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        }
    },

    startAuth: function() {
        if (this.authStarted) return;
        try {
            Network.init();
            if (!Network.auth || !Network.db) throw new Error('Firebase nicht erreichbar');
            this.authStarted = true;
            Network.auth.onAuthStateChanged(user => {
                this.resetAdmin();
                const msg = document.getElementById('gate-msg');
                if (!user) { msg.textContent = 'Bitte mit deinem Spielkonto anmelden.'; return; }
                if (user.uid !== this.adminUid) {
                    msg.textContent = 'Dieses Konto hat keinen Admin-Zugriff. Anmeldung mit anderem Spielkonto möglich.';
                    return;
                }
                document.getElementById('gate-screen').classList.add('hidden');
                document.getElementById('admin-loader').classList.remove('hidden');
                this.updateLoader(30, 'BERECHTIGUNG WIRD GEPRÜFT...');
                this.initData();
            }, () => {
                this.authStarted = false;
                this.resetAdmin();
                document.getElementById('gate-msg').textContent = 'Anmeldung konnte nicht geprüft werden. Bitte erneut versuchen.';
            });
        } catch (e) {
            this.authStarted = false;
            document.getElementById('gate-msg').textContent = 'Firebase nicht erreichbar. Bitte Verbindung prüfen und erneut versuchen.';
        }
    },

    unlock: async function() {
        this.startAuth();
        if (!this.authStarted) return;
        const email = document.getElementById('gate-email').value.trim();
        const pass = document.getElementById('gate-pass');
        const msg = document.getElementById('gate-msg');
        try {
            msg.textContent = 'Anmeldung läuft...';
            await Network.auth.signInWithEmailAndPassword(email, pass.value);
        } catch (e) {
            msg.textContent = (Network.fehlerText && Network.fehlerText(e)) || 'Anmeldung fehlgeschlagen.';
        } finally { pass.value = ''; }
    },

    updateLoader: function(percent, text) {
        const bar = document.getElementById('loader-bar');
        const status = document.getElementById('loader-status');
        if(bar) bar.style.width = percent + '%';
        if(status) status.textContent = text;
    },

    listen: function(path, callback, generation) {
        if (generation !== this.generation) return;
        const ref = Network.db.ref(path);
        this.refs.push(ref);
        ref.on('value', snap => {
            if (generation === this.generation) callback(snap);
        }, () => {
            if (generation !== this.generation) return;
            this.resetAdmin();
            document.getElementById('gate-msg').textContent = 'Zugriff verweigert oder Datenbank nicht erreichbar. Firebase-Regeln prüfen.';
        });
    },

    initData: function() {
        // Sicherstellen, dass Items geladen sind (auch wenn Game noch nicht init ist)
        const items = (window.GameData && window.GameData.items) ? window.GameData.items : ((typeof Game !== 'undefined' && Game.items) ? Game.items : {});
        if (typeof Game !== 'undefined' && window.GameData && window.GameData.items) {
            Game.items = window.GameData.items;
        }
        this.itemsList = Object.entries(items).map(([k, v]) => ({id: k, ...v}));
        
        this.updateLoader(50, "LISTENING TO VAULT-TEC FREQUENCIES...");

        const generation = this.generation;
        this.listen('saves', snap => {
            this.dbData = snap.val() || {};
            this.renderUserList();
            
            if(this.currentPath) {
                const parts = this.currentPath.split('/'); 
                if(this.dbData[parts[1]] && this.dbData[parts[1]][parts[2]]) {
                    this.selectUser(this.currentPath, true); 
                }
            }

            if(!this.isLoaded) {
                this.isLoaded = true;
                this.updateLoader(100, "SYSTEM READY.");
                document.getElementById('admin-loader').classList.add('hidden');
                const app = document.getElementById('app-ui');
                app.classList.remove('hidden', 'opacity-0');
            }
        }, generation);

        this.listen('bug_reports', snap => {
            this.bugData = snap.val() || {};
            const count = Object.keys(this.bugData).length;
            
            const counter = document.getElementById('bug-count');
            const badge = document.getElementById('menu-bug-badge');
            
            if(counter) counter.textContent = count;
            if(badge) {
                if(count > 0) badge.classList.remove('hidden');
                else badge.classList.add('hidden');
            }
            
            if(!document.getElementById('bug-overlay').classList.contains('hidden')) {
                this.renderBugs();
            }
        }, generation);

        this.listen('leaderboard', snap => {
            this.lbData = snap.val() || {};
            if(document.getElementById('lb-overlay') && !document.getElementById('lb-overlay').classList.contains('hidden')) {
                this.renderLeaderboard();
            }
        }, generation);
    },

    toggleSystemMenu: function() {
        const menu = document.getElementById('system-menu');
        if(menu) menu.classList.toggle('hidden');
    },

    setupMenuClose: function() {
        document.addEventListener('click', (e) => {
            const menu = document.getElementById('system-menu');
            const btn = document.querySelector('button[onclick="Admin.toggleSystemMenu()"]');
            if(menu && !menu.classList.contains('hidden') && !menu.contains(e.target) && (!btn || !btn.contains(e.target))) {
                menu.classList.add('hidden');
            }
        });
    },

    showToast: function(msg, type='info') {
        const container = document.getElementById('toast-container');
        if(!container) return;

        const el = document.createElement('div');
        let colors = "border-green-500 text-green-400 bg-black";
        if(type === 'warning') colors = "border-yellow-500 text-yellow-400 bg-black";
        if(type === 'error') colors = "border-red-500 text-red-400 bg-black";
        
        el.className = `flex items-center justify-between p-3 border-l-4 ${colors} shadow-[0_0_15px_rgba(0,0,0,0.8)] min-w-[250px] animate-slide-in pointer-events-auto bg-opacity-90 transition-all duration-300 transform translate-x-0 mb-2`;
        
        el.innerHTML = `
            <div class="font-mono text-xs font-bold mr-4 uppercase tracking-widest flex items-center gap-2">
                <span>${type === 'warning' ? '⚠️' : (type === 'error' ? '❌' : 'ℹ️')}</span>
                ${this.escape(msg)}
            </div>
            <button class="text-xs opacity-50 hover:opacity-100 font-bold px-1">X</button>
        `;

        el.querySelector('button').onclick = () => el.remove();
        container.appendChild(el);

        setTimeout(() => {
            el.classList.add('opacity-0', 'translate-x-10');
            setTimeout(() => el.remove(), 300);
        }, 4000);
    },

    confirm: function(title, text, callback) {
        const overlay = document.getElementById('admin-confirm-overlay');
        const elTitle = document.getElementById('admin-confirm-title');
        const elText = document.getElementById('admin-confirm-text');
        const btnYes = document.getElementById('admin-confirm-yes');
        const btnNo = document.getElementById('admin-confirm-no');

        if(!overlay) {
            window.PipDialog.confirm({titel: title, text: text.replace(/<[^>]*>/g, '')}).then(yes => { if (yes) callback(); });
            return;
        }

        elTitle.textContent = title;
        elText.innerHTML = text; 
        
        btnYes.onclick = null;
        btnNo.onclick = null;

        btnYes.onclick = () => {
            overlay.classList.add('hidden');
            callback();
        };
        btnNo.onclick = () => {
            overlay.classList.add('hidden');
        };

        overlay.classList.remove('hidden');
    },

    showLeaderboard: function() {
        let overlay = document.getElementById('lb-overlay');
        if(!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'lb-overlay';
            overlay.className = "fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 admin-font";
            overlay.innerHTML = `
                <div class="panel-box w-full max-w-4xl h-[80vh] flex flex-col shadow-[0_0_30px_#aa0] border-2 border-yellow-500">
                    <div class="p-4 border-b border-yellow-900 flex justify-between items-center bg-yellow-900/20 shrink-0">
                        <h2 class="text-xl font-bold text-yellow-400 tracking-widest">VAULT LEGENDS MANAGER</h2>
                        <button onclick="document.getElementById('lb-overlay').classList.add('hidden')" class="text-red-500 font-bold border border-red-500 px-3 py-1 hover:bg-red-900">CLOSE</button>
                    </div>
                    <div class="p-2 bg-black border-b border-gray-800 text-[10px] text-gray-400 font-mono shrink-0">
                        INFO: 'DEAD' Status means the name is free to take. 'ALIVE' locks the name. DELETE removes the entry entirely.
                    </div>
                    <div class="flex-1 overflow-hidden relative flex flex-col">
                        <div class="bg-black border-b border-yellow-900 text-yellow-600 text-xs font-bold grid grid-cols-12 p-2 shrink-0 z-10">
                            <div class="col-span-3">NAME</div>
                            <div class="col-span-1">LVL</div>
                            <div class="col-span-2">XP</div>
                            <div class="col-span-2">STATUS</div>
                            <div class="col-span-4 text-right">ACTIONS</div>
                        </div>
                        <div class="flex-1 custom-scroll p-2 bg-black/50">
                            <div id="lb-list" class="flex flex-col gap-1"></div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        overlay.classList.remove('hidden');
        this.renderLeaderboard();
        document.getElementById('system-menu')?.classList.add('hidden');
    },

    renderLeaderboard: function() {
        const list = document.getElementById('lb-list');
        if(!list) return;
        list.innerHTML = '';

        const entries = Object.entries(this.lbData).map(([key, val]) => ({...val, key}));
        entries.sort((a,b) => b.lvl - a.lvl || b.xp - a.xp);

        entries.forEach(entry => {
            const isDead = entry.status === 'dead';
            const div = document.createElement('div');
            div.className = "grid grid-cols-12 gap-2 items-center p-2 border-b border-gray-900 hover:bg-[#002200] transition-colors text-sm font-mono";
            const statusColor = isDead ? "text-red-500" : "text-green-500";
            const statusIcon = isDead ? "❌ DEAD" : "💚 ALIVE";

            div.innerHTML = `
                <div class="col-span-3 text-white font-bold truncate" title="${this.escape(entry.name)}">${this.escape(entry.name)}</div>
                <div class="col-span-1 text-gray-300">${this.escape(entry.lvl)}</div>
                <div class="col-span-2 text-gray-500 text-xs">${this.escape(entry.xp)}</div>
                <div class="col-span-2 ${statusColor} font-bold text-xs">${statusIcon}</div>
                <div class="col-span-4 text-right flex gap-1 justify-end">
                    ${!isDead ? 
                        `<button data-action="kill" class="bg-red-900/30 text-red-400 border border-red-900 px-2 py-1 text-[10px] hover:bg-red-500 hover:text-black">☠️ KILL</button>` :
                        `<button data-action="revive" class="bg-green-900/30 text-green-400 border border-green-900 px-2 py-1 text-[10px] hover:bg-green-500 hover:text-black">❤️ REVIVE</button>`
                    }
                    <button data-action="delete" class="bg-gray-800 text-gray-400 border border-gray-600 px-2 py-1 text-[10px] hover:bg-gray-200 hover:text-black">🗑️ DEL</button>
                </div>
            `;
            div.querySelectorAll('[data-action]').forEach(button => {
                button.onclick = () => this.lbAction(entry.key, button.dataset.action);
            });
            list.appendChild(div);
        });
    },

    lbAction: function(key, action) {
        const ref = Network.db.ref('leaderboard/' + key);
        if(action === 'kill') {
            this.confirm("MARK AS DEAD", `Mark <b>${this.escape(key)}</b> as DEAD?<br>This frees the name for new players.`, () => {
                ref.update({ status: 'dead', deathTime: Date.now() });
                this.showToast("LEGEND MARKED DEAD", "warning");
            });
        } else if(action === 'revive') {
            ref.update({ status: 'alive' });
            this.showToast("LEGEND REVIVED");
        } else if(action === 'delete') {
            this.confirm("DELETE LEGEND", `PERMANENTLY DELETE <b>${this.escape(key)}</b> from highscores?<br>This cannot be undone.`, () => {
                ref.remove();
                this.showToast("LEGEND DELETED", "error");
            });
        }
    },

    // --- BUGS (UPDATED) ---
    showBugs: function() {
        document.getElementById('bug-overlay').classList.remove('hidden');
        document.getElementById('system-menu')?.classList.add('hidden');
        this.renderBugs();
    },

    renderBugs: function() {
        const list = document.getElementById('bug-list');
        list.innerHTML = '';
        const reports = [];
        for(let key in this.bugData) { reports.push({ ...this.bugData[key], id: key }); }
        reports.sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));

        if(reports.length === 0) {
            list.innerHTML = '<div class="text-center text-green-500 italic mt-10">NO BUGS REPORTED. SYSTEM CLEAN.</div>';
            return;
        }

        reports.forEach(bug => {
            const date = new Date(bug.timestamp).toLocaleString();
            const div = document.createElement('div');
            div.className = "border border-red-500 bg-red-900/20 p-4 relative mb-4 shadow-[0_0_15px_rgba(255,0,0,0.2)]";
            
            // Format für die Zwischenablage
            const copyData = JSON.stringify(bug, null, 2);

            div.innerHTML = `
                <div class="flex justify-between items-start mb-2 border-b border-red-800 pb-2">
                    <div>
                        <span class="text-red-400 font-bold text-lg block">${this.escape(bug.error || "UNKNOWN ERROR")}</span>
                        <div class="text-xs text-gray-400">${date} | Player: <span class="text-white font-bold">${this.escape(bug.playerName)}</span></div>
                    </div>
                    <div class="flex gap-2">
                        <button data-action="copy" class="btn border-cyan-500 text-cyan-500 text-xs px-2 py-1 hover:bg-cyan-900">COPY JSON</button>
                        <button data-action="delete" class="btn btn-danger text-xs px-2 py-1">DELETE</button>
                    </div>
                </div>
                <div class="text-sm text-gray-300 font-mono mb-2 bg-black/50 p-2 border border-red-900/50">
                    <span class="text-red-600 font-bold">DESC:</span> ${this.escape(bug.description)}
                </div>
                <div class="text-[10px] text-gray-500 font-mono bg-black p-2 border border-gray-800">
                    LOC: ${this.escape(bug.gameState?.sector || 'Unknown')} | VIEW: ${this.escape(bug.gameState?.view)} | CAPS: ${this.escape(bug.gameState?.caps || 0)} | AGENT: ${this.escape(bug.userAgent)}
                </div>
            `;
            const copyButton = div.querySelector('[data-action="copy"]');
            copyButton.setAttribute('data-bug', copyData);
            copyButton.onclick = () => this.copyBugReport(copyButton);
            div.querySelector('[data-action="delete"]').onclick = () => this.deleteBug(bug.id);
            list.appendChild(div);
        });
    },

    copyBugReport: function(btn) {
        const data = btn.getAttribute('data-bug');
        navigator.clipboard.writeText(data).then(() => {
            this.showToast("REPORT COPIED TO CLIPBOARD", "info");
        }).catch(err => {
            this.showToast("COPY FAILED", "error");
            console.error(err);
        });
    },

    deleteBug: function(id) {
        this.confirm("DELETE BUG REPORT", "Diesen Bug Report wirklich löschen?", () => {
            Network.db.ref('bug_reports/' + id).remove();
            this.showToast("BUG DELETED");
        });
    },

    refresh: function() { location.reload(); },

    toggleSidebar: function() {
        const sb = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sb.classList.contains('-translate-x-full')) {
            sb.classList.remove('-translate-x-full'); overlay.classList.remove('hidden');
        } else {
            sb.classList.add('-translate-x-full'); overlay.classList.add('hidden');
        }
    },

    renderUserList: function() {
        const list = document.getElementById('user-list');
        const filter = document.getElementById('search-player').value.toLowerCase();
        list.innerHTML = '';
        let count = 0;
        
        for(let uid in this.dbData) {
            const slots = this.dbData[uid];
            for(let slotIdx in slots) {
                const save = slots[slotIdx];
                if (!save || save._deleted) continue;
                const name = (save.playerName || "Unknown").toLowerCase();
                const path = `saves/${uid}/${slotIdx}`;
                
                if(filter && !name.includes(filter) && !uid.includes(filter)) continue;

                const div = document.createElement('div');
                const isSelected = this.currentPath === path;
                const isDead = (save.hp <= 0);
                
                div.className = `p-2 cursor-pointer border-b border-[#1a331a] flex justify-between items-center hover:bg-[#39ff14] hover:text-black transition-colors ${isSelected ? 'bg-[#39ff14] text-black font-bold' : 'text-[#39ff14]'}`;
                
                div.onclick = () => {
                    this.selectUser(path);
                    const sb = document.getElementById('sidebar');
                    if(!sb.classList.contains('-translate-x-full')) { this.toggleSidebar(); }
                };
                
                div.innerHTML = `
                    <div class="flex flex-col overflow-hidden">
                        <span class="truncate uppercase">${isDead ? '💀 ' : ''}${this.escape(save.playerName || 'NO_NAME')}</span>
                        <span class="text-[10px] opacity-60 font-mono">${this.escape(save._userEmail || uid.substr(0,8))}</span>
                    </div>
                    <div class="text-right text-xs">
                        <div>LVL ${this.escape(save.lvl || 1)}</div>
                        <div>SEC ${save.sector ? `${this.escape(save.sector.x)},${this.escape(save.sector.y)}` : '?,?'}</div>
                    </div>
                `;
                list.appendChild(div);
                count++;
            }
        }
        document.getElementById('user-count').textContent = count;
    },

    selectUser: function(path, silent = false) {
        // Eigene Spielstände bleiben sitzungsgeschützt: das Admin-Panel
        // hat keinen Session-Marker und darf sie nicht direkt überschreiben.
        if (path.split('/')[1] === this.adminUid) {
            if (!silent) this.showToast('Eigener Spielstand: Bearbeitung nur im Spiel.', 'warning');
            return;
        }
        try {
            this.currentPath = path;
            const parts = path.split('/');
            const uid = parts[1];
            const slot = parts[2];
            this.currentUserData = this.dbData[uid][slot];
            const d = this.currentUserData;

            if(!silent) this.tab('general');

            document.getElementById('no-selection').classList.add('hidden');
            document.getElementById('editor-content').classList.remove('hidden');
            document.getElementById('editor-error').classList.add('hidden'); 
            
            document.getElementById('edit-name').textContent = d.playerName || "Unknown";
            document.getElementById('edit-uid').textContent = uid;
            document.getElementById('edit-slot').textContent = slot;
            document.getElementById('edit-email').textContent = d._userEmail || "No Email";
            
            document.getElementById('quick-lvl').value = d.lvl || 1;
            document.getElementById('quick-xp').value = d.xp || 0;

            this.fillGeneral(d);
            this.fillStats(d);
            this.fillInv(d);
            this.fillWorld(d);
            this.fillCamp(d); 
            this.fillRaw(d);
            
            if(!silent) this.renderUserList(); 

        } catch (e) {
            console.error(e);
            const errBox = document.getElementById('editor-error');
            errBox.textContent = "RENDER ERROR: " + e.message;
            errBox.classList.remove('hidden');
        }
    },

    fillGeneral: function(d) {
        document.getElementById('inp-hp').value = Math.round(d.hp || 0);
        document.getElementById('inp-maxhp').value = d.maxHp || 10;
        document.getElementById('inp-rads').value = d.rads || 0;
        document.getElementById('inp-caps').value = d.caps || 0;
    },

    fillStats: function(d) {
        const container = document.getElementById('special-container');
        container.innerHTML = '';
        const stats = d.stats || { STR:1, PER:1, END:1, CHA:1, INT:1, AGI:1, LUC:1 };
        
        for(let key of ['STR', 'PER', 'END', 'CHA', 'INT', 'AGI', 'LUC']) {
            const val = Number(stats[key]) || 1;
            const div = document.createElement('div');
            div.className = "panel-box p-2 flex justify-between items-center";
            // [UPDATED] Max 20 Slider
            div.innerHTML = `
                <span class="font-bold text-xl w-12">${key}</span>
                <input type="range" min="1" max="20" value="${val}" class="flex-grow mx-2 accent-[#39ff14]" 
                    oninput="document.getElementById('val-${key}').textContent=this.value"
                    onchange="Admin.saveStat('${key}', this.value)">
                <span id="val-${key}" class="font-bold text-xl w-6 text-right">${val}</span>
            `;
            container.appendChild(div);
        }
        document.getElementById('inp-statPoints').value = d.statPoints || 0;
        document.getElementById('inp-perkPoints').value = d.perkPoints || 0;

        const perkContainer = document.getElementById('perk-list-container');
        if(perkContainer) {
            perkContainer.innerHTML = '';
            
            const allPerks = (window.GameData && window.GameData.perks) ? window.GameData.perks : [];
            const userPerks = d.perks || {};

            if(allPerks.length === 0) {
                perkContainer.innerHTML = '<div class="col-span-2 text-gray-500">No Perk Definitions found via GameData.</div>';
            } else {
                allPerks.forEach(p => {
                    let lvl = Number(userPerks[p.id]) || 0;
                    if(Array.isArray(userPerks)) lvl = userPerks.includes(p.id) ? 1 : 0;
                    const maxLvl = p.max || 1;
                    const div = document.createElement('div');
                    div.className = "panel-box p-2 flex justify-between items-center";
                    div.innerHTML = `
                        <span class="font-bold text-sm w-32 truncate text-[#39ff14]" title="${p.name}">${p.name}</span>
                        <input type="range" min="0" max="${maxLvl}" value="${lvl}" class="flex-grow mx-2 accent-[#39ff14]"
                            oninput="document.getElementById('perk-val-${p.id}').textContent=this.value"
                            onchange="Admin.savePerk('${p.id}', this.value)">
                        <span id="perk-val-${p.id}" class="font-bold text-xl w-6 text-right">${lvl}</span>
                    `;
                    perkContainer.appendChild(div);
                });
            }
        }
    },

    saveStat: function(stat, val) {
        if(!this.currentPath) return;
        Network.db.ref(this.currentPath + '/stats/' + stat).set(Number(val));
        this.showToast(`UPDATED ${stat}. SYNC REQUIRED!`, "warning");
    },

    savePerk: function(perkId, val) {
        if(!this.currentPath) return;
        const valNum = Number(val);
        Network.db.ref(this.currentPath + '/perks/' + perkId).set(valNum);
        this.showToast(`PERK ${perkId} UPDATED. SYNC!`, "warning");
    },

    fillInv: function(d) {
        const invTab = document.getElementById('tab-inv');
        
        // [ADDED] Calculate Capacity for Display
        const str = (d.stats && d.stats.STR) ? d.stats.STR : 5;
        let sbLvl = 0;
        if(d.perks) {
            if(Array.isArray(d.perks)) { if(d.perks.includes('strong_back')) sbLvl = 1; }
            else { sbLvl = d.perks['strong_back'] || 0; }
        }
        let packBonus = 0;
        if(d.equip && d.equip.back) {
             if(d.equip.back.bonus && d.equip.back.bonus.slots) packBonus = d.equip.back.bonus.slots;
             else if(d.equip.back.props && d.equip.back.props.bonus && d.equip.back.props.bonus.slots) packBonus = d.equip.back.props.bonus.slots;
        }
        
        const maxSlots = 10 + str + (sbLvl * 5) + packBonus;
        const usedSlots = d.inventory ? d.inventory.length : 0;
        const loadColor = usedSlots > maxSlots ? "text-red-500 animate-pulse" : "text-gray-400";

        invTab.innerHTML = `
            <div class="flex flex-col h-full gap-2">
                <div class="flex justify-between items-center px-2 py-1 bg-[#001100] border border-[#1a551a]">
                    <span class="text-[10px] text-green-600">INVENTORY LOAD (CALC)</span>
                    <span class="text-xs font-bold ${loadColor}">${usedSlots} / ${this.escape(maxSlots)}</span>
                </div>
                <div class="panel-box p-2 shrink-0">
                    <div class="flex justify-between items-center border-b border-[#1a551a] mb-1 pb-1">
                        <h3 class="text-yellow-400 font-bold text-xs">EQUIPPED (KLICK EDIT/MOD)</h3>
                        <button type="button" onclick="Admin.giveLegendaryWeapon()" class="btn text-[10px] px-2 py-0.5 border-yellow-500 text-yellow-300">✨ LEGENDÄRE WAFFE</button>
                    </div>
                    <div id="equip-list" class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[10px]"></div>
                </div>
                <div class="panel-box flex flex-col flex-1 min-h-0 overflow-hidden relative">
                    <div class="bg-[#002200] p-2 border-b border-[#1a551a] shrink-0 z-10">
                        <div class="flex gap-2 mb-1">
                            <input type="text" id="admin-item-search" 
                                class="w-full bg-black border border-green-500 text-green-300 text-xs p-1 uppercase font-mono"
                                placeholder="SEARCH..." 
                                value="${this.escape(this.invFilter.search)}"
                                onkeyup="Admin.updateItemFilter(this.value)">
                        </div>
                        <div class="flex flex-wrap gap-1 justify-center" id="filter-btns"></div>
                    </div>
                    <div class="flex-1 custom-scroll bg-black relative">
                        <table class="w-full text-left border-collapse">
                            <thead class="bg-[#001100] text-gray-500 text-[9px] sticky top-0 z-20 border-b border-[#1a551a]">
                                <tr>
                                    <th class="p-1 pl-2">ITEM NAME</th>
                                    <th class="p-1 w-24 hidden md:table-cell">ID</th>
                                    <th class="p-1 w-20 text-right pr-2">ADD</th>
                                </tr>
                            </thead>
                            <tbody id="admin-item-table-body" class="text-xs font-mono"></tbody>
                        </table>
                    </div>
                </div>
                <div class="panel-box p-2 h-1/3 shrink-0 flex flex-col">
                    <h3 class="text-gray-400 font-bold text-[10px] mb-1">PLAYER INVENTORY (EDIT / MOD / EQUIP)</h3>
                    <div class="flex-1 custom-scroll bg-black border border-[#1a551a]">
                        <table class="w-full text-left border-collapse">
                            <thead class="text-[9px] text-gray-400 bg-[#001100] sticky top-0">
                                <tr><th class="p-1">ITEM</th><th class="p-1 text-center">QTY</th><th class="p-1 text-right">ACT</th></tr>
                            </thead>
                            <tbody id="inv-table-body" class="text-[10px] font-mono"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        const equipList = document.getElementById('equip-list');
        const itemsMap = (window.GameData && window.GameData.items) ? window.GameData.items : {};
        if(d.equip) {
            for(let slot in d.equip) {
                const item = d.equip[slot];
                if(item) {
                    const modCount = item.mods ? Object.values(item.mods).filter(Boolean).length : 0;
                    const dispName = (item.props && item.props.name) || item.name || (itemsMap[item.id] && itemsMap[item.id].name) || item.id;
                    const div = document.createElement('div');
                    div.className = "flex justify-between items-center bg-black/50 p-1 border border-[#1a551a] gap-1";
                    div.innerHTML = `
                        <div class="truncate"><span class="text-gray-500 mr-1">${this.escape(slot.toUpperCase())}:</span><span class="text-green-300">${this.escape(dispName)}</span>${modCount ? ` <span class="text-cyan-400">[M${modCount}]</span>` : ''}</div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button data-action="edit" class="text-cyan-300 border border-cyan-800 px-1 hover:bg-cyan-900 text-[9px]">MOD/EDIT</button>
                            <button data-action="unequip" class="text-red-500 hover:text-white px-1 font-bold">×</button>
                        </div>
                    `;
                    div.querySelector('[data-action="edit"]').onclick = () => this.openItemEditor('equip', slot);
                    div.querySelector('[data-action="unequip"]').onclick = () => this.forceUnequip(slot);
                    equipList.appendChild(div);
                }
            }
        }

        const tbody = document.getElementById('inv-table-body');
        const inv = d.inventory || [];
        const items = itemsMap;
        const equipTypes = new Set(['weapon', 'body', 'head', 'arms', 'legs', 'feet', 'back']);

        inv.forEach((item, idx) => {
            const tr = document.createElement('tr');
            tr.className = "border-b border-[#1a331a] hover:bg-[#002200]";
            const def = items[item.id];
            let name = item.id;
            if(def) name = def.name;
            if(item.name) name = item.name;
            if(item.props && item.props.name) name = item.props.name;
            const modCount = item.mods ? Object.values(item.mods).filter(Boolean).length : 0;
            const itemType = item.type || (def && def.type) || '';
            const canEquip = equipTypes.has(itemType) && item.id !== 'fists';

            tr.innerHTML = `
                <td class="p-1 truncate max-w-[160px]" title="${this.escape(name)}">${this.escape(name)}${item.isLegendary ? ' <span class="text-yellow-400">★</span>' : ''}${modCount ? ` <span class="text-cyan-400">[M${modCount}]</span>` : ''}</td>
                <td class="p-1 text-center text-yellow-500">${this.escape(item.count)}</td>
                <td class="p-1 text-right whitespace-nowrap">
                    ${canEquip ? `<button data-action="equip" class="text-green-400 border border-green-800 px-1 hover:bg-green-900 mr-1">EQ</button>` : ''}
                    <button data-action="edit" class="text-cyan-300 border border-cyan-800 px-1 hover:bg-cyan-900 mr-1">EDIT</button>
                    <button data-action="del" class="text-red-500 hover:text-white font-bold px-1">DEL</button>
                </td>
            `;
            if (canEquip) tr.querySelector('[data-action="equip"]').onclick = () => this.adminEquipFromInv(idx);
            tr.querySelector('[data-action="edit"]').onclick = () => this.openItemEditor('inv', idx);
            tr.querySelector('[data-action="del"]').onclick = () => this.invDelete(idx);
            tbody.appendChild(tr);
        });

        const baseCats = ['ALL', 'WEAPON', 'APPAREL', 'MODS', 'AID', 'JUNK', 'NOTES'];
        const extraCats = [...new Set(this.itemsList.map(i => this.getItemCategory(i.type)))]
            .filter(c => !baseCats.includes(c));
        const cats = [...baseCats, ...extraCats];
        const btnContainer = document.getElementById('filter-btns');
        cats.forEach(c => {
            const btn = document.createElement('button');
            const active = this.invFilter.category === c;
            btn.className = `px-2 py-0.5 text-[9px] border ${active ? 'bg-green-500 text-black border-green-500 font-bold' : 'bg-black text-green-500 border-green-800 hover:border-green-500'}`;
            btn.textContent = c;
            btn.onclick = () => { this.invFilter.category = c; this.refreshItemBrowser(); };
            btnContainer.appendChild(btn);
        });

        this.refreshItemBrowser();
    },

    updateItemFilter: function(val) {
        this.invFilter.search = val.toLowerCase();
        this.refreshItemBrowser();
    },

    getItemCategory: function(type) {
        if (!type) return 'MISC';
        if (type === 'weapon' || type === 'ammo' || type === 'combat' || type === 'grenade') return 'WEAPON';
        if (type === 'weapon_mod' || type === 'armor_mod') return 'MODS';
        if (['body', 'head', 'legs', 'feet', 'arms', 'back'].includes(type)) return 'APPAREL';
        if (type === 'consumable') return 'AID';
        if (type === 'blueprint') return 'NOTES';
        if (['junk', 'component', 'rare', 'tool'].includes(type)) return 'JUNK';
        return 'MISC';
    },

    refreshItemBrowser: function() {
        const tbody = document.getElementById('admin-item-table-body');
        if(!tbody) return;
        tbody.innerHTML = '';
        const allItems = [...this.itemsList]; 
        let count = 0;
        allItems.sort((a,b) => a.name.localeCompare(b.name));

        allItems.forEach(item => {
            const cat = this.getItemCategory(item.type);
            if(this.invFilter.category !== 'ALL' && cat !== this.invFilter.category) return;
            if(this.invFilter.search) {
                const searchStr = (item.name + " " + item.id).toLowerCase();
                if(!searchStr.includes(this.invFilter.search)) return;
            }
            const tr = document.createElement('tr');
            tr.className = "border-b border-[#1a331a] hover:bg-[#003300] transition-colors group";
            
            let icon = "📦";
            if(item.type === 'weapon') icon = "🔫";
            if(item.type === 'ammo') icon = "🧨";
            if(item.type === 'combat' || item.type === 'grenade') icon = "💣";
            if(item.type === 'weapon_mod' || item.type === 'armor_mod') icon = "🔧";
            if(item.type === 'consumable') icon = "💉";
            if(item.type === 'back') icon = "🎒";
            if(['body','head','arms','legs','feet'].includes(item.type)) icon = "🛡️";

            tr.innerHTML = `
                <td class="p-1 pl-2 flex items-center gap-2 overflow-hidden">
                    <span class="opacity-50 text-[10px]">${icon}</span>
                    <div class="flex flex-col min-w-0">
                        <span class="text-green-300 font-bold truncate group-hover:text-white">${item.name}</span>
                        <span class="text-[8px] text-gray-500 md:hidden">${item.id}</span>
                    </div>
                </td>
                <td class="p-1 hidden md:table-cell text-[9px] text-gray-500 font-mono">${item.id}</td>
                <td class="p-1 pr-2 text-right whitespace-nowrap">
                    <button onclick="Admin.invAddDirect('${item.id}', 1)" class="bg-[#1a331a] text-green-400 text-[9px] px-1.5 py-0.5 border border-green-900 hover:bg-green-500 hover:text-black transition">+1</button>
                    <button onclick="Admin.invAddDirect('${item.id}', 10)" class="bg-[#1a331a] text-green-400 text-[9px] px-1.5 py-0.5 border border-green-900 hover:bg-green-500 hover:text-black transition ml-1">+10</button>
                </td>
            `;
            tbody.appendChild(tr);
            count++;
        });

        if(count === 0) {
            tbody.innerHTML = `<tr><td colspan="3" class="text-center text-gray-500 text-xs py-4 italic">- NO ITEMS FOUND -</td></tr>`;
        }
    },

    invAddDirect: function(id, count) {
        if(!this.currentPath || !this.currentUserData) return;
        const inv = [...(this.currentUserData.inventory || [])];
        let found = false;
        for(let item of inv) {
            if(item.id === id && !item.props) {
                item.count += count;
                found = true;
                break;
            }
        }
        if(!found) { inv.push({id: id, count: count, isNew: true}); }
        Network.db.ref(this.currentPath + '/inventory').set(inv);
        this.showToast(`ADDED ${count}x ${id}. PLEASE SYNC.`, "warning");
    },

    fillCamp: function(d) {
        const container = document.getElementById('camp-data-content');
        let html = '';
        
        if(!d.camp) {
            html += `<div class="mb-4 text-gray-500 italic">No camp deployed.</div>`;
            
            const savedLvl = d.savedCampLevel || 1;
            const savedStore = Array.isArray(d.savedCampStorage) ? d.savedCampStorage : [];
            html += `
                <div class="panel-box p-3 border border-gray-700 mb-4">
                    <label class="block text-xs text-gray-500 mb-1">STORED CAMP LEVEL</label>
                    <div class="flex items-center gap-2">
                         <input type="number" value="${this.escape(savedLvl)}" class="text-xl font-bold w-16 text-center bg-black border border-gray-600 text-gray-300" onchange="Admin.saveVal('savedCampLevel', this.value)">
                         <span class="text-[10px] text-gray-600">Persisted Level (${savedStore.length} eingelagerte Items)</span>
                    </div>
                </div>
            `;
            
            html += `<button onclick="Admin.action('force-camp')" class="btn border-yellow-500 text-yellow-500 w-full text-sm">FORCE DEPLOY (Using Stored Lvl)</button>`;
        } else {
            const cLvl = d.camp.level || 1;
            const maxSlots = 10 + (cLvl - 1) * 5;
            const storage = Array.isArray(d.camp.storage) ? d.camp.storage : [];
            const itemsMap = (window.GameData && window.GameData.items) ? window.GameData.items : {};
            const storageList = storage.length
                ? storage.map(s => `<div class="flex justify-between border-b border-green-900/40 py-0.5 text-xs"><span>${this.escape((itemsMap[s.id]?.name) || s.id)}</span><span class="text-yellow-400">×${this.escape(s.count || 1)}</span></div>`).join('')
                : '<div class="text-gray-500 italic text-xs">Lagerschrank leer</div>';
            html += `
                <div class="grid grid-cols-2 gap-4">
                    <div><label class="block text-xs text-green-600 mb-1">LEVEL</label><input type="number" value="${this.escape(cLvl)}" class="text-2xl font-bold w-20 text-center" onchange="Admin.saveVal('camp/level', this.value)"></div>
                    <div><label class="block text-xs text-green-600 mb-1">LOCATION</label><div class="text-xs text-gray-400">Sektor: ${this.escape(d.camp.sector?.x ?? '?')},${this.escape(d.camp.sector?.y ?? '?')} · Tile: ${this.escape(d.camp.x ?? '?')},${this.escape(d.camp.y ?? '?')}</div></div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#1a551a]">
                    <div class="text-xs text-yellow-400 font-bold mb-1">LAGERSCHRANK (${storage.length} / ${maxSlots})</div>
                    <div class="max-h-36 overflow-y-auto custom-scroll bg-black/50 p-2 border border-[#1a331a]">${storageList}</div>
                </div>
                <button onclick="Admin.action('destroy-camp')" class="btn btn-danger w-full mt-4">DESTROY CAMP</button>`;
        }
        
        container.innerHTML = html;
    },

    getPlayerLocations: function(d) {
        const fallback = { vault: {x:4, y:4}, city: {x:7, y:7}, oasis: {x:2, y:3}, citadel: {x:8, y:2}, ghostTown: {x:2, y:8} };
        if (typeof window !== 'undefined' && window.WorldGen && typeof window.WorldGen.createIsolated === 'function') {
            try {
                const wg = window.WorldGen.createIsolated();
                wg.setSeed(Number(d && d.worldSeed) || 12345);
                return wg.locations || fallback;
            } catch (e) { /* fallback */ }
        }
        return fallback;
    },

    fillWorld: function(d) {
        const sx = d.sector ? d.sector.x : 0;
        const sy = d.sector ? d.sector.y : 0;
        document.getElementById('view-sector').textContent = `${sx},${sy}`;
        document.getElementById('tele-x').value = sx;
        document.getElementById('tele-y').value = sy;

        const locs = this.getPlayerLocations(d);
        const poiMeta = (window.GameData && window.GameData.worldPois) ? window.GameData.worldPois : {};
        const warpBox = document.getElementById('world-quick-warps');
        if (warpBox) {
            warpBox.innerHTML = '';
            Object.entries(locs).forEach(([key, pos]) => {
                if (!pos || pos.x === undefined || pos.y === undefined) return;
                const label = (poiMeta[key] && poiMeta[key].label) ? poiMeta[key].label : key;
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'btn text-[10px] px-2 py-1 border-cyan-700 text-cyan-300';
                b.textContent = `${label} [${pos.x},${pos.y}]`;
                b.onclick = () => this.teleportTo(pos.x, pos.y);
                warpBox.appendChild(b);
            });
        }

        const repBox = document.getElementById('admin-city-rep');
        if (repBox) {
            const rep = d.cityRep || {};
            const baseCities = (window.GameData && Array.isArray(window.GameData.cities)) ? window.GameData.cities : [];
            const knownIds = new Set(baseCities.map(c => c.id));
            const dbExtraCities = Object.keys(rep).filter(id => !knownIds.has(id)).map(id => ({ id, name: id }));
            const cities = [...baseCities, ...dbExtraCities];
            const ranks = (window.GameData && Array.isArray(window.GameData.reputationRanks))
                ? window.GameData.reputationRanks
                : [{ min: 0, label: 'FREMDER' }];
            repBox.innerHTML = '';
            cities.forEach(c => {
                const pts = Number(rep[c.id]) || 0;
                const rankObj = ranks.find(r => pts >= r.min) || ranks[ranks.length - 1];
                const rank = rankObj ? rankObj.label : 'FREMDER';
                const row = document.createElement('div');
                row.className = 'flex items-center justify-between gap-2 border-b border-[#1a331a] pb-1';
                row.innerHTML = `
                    <span class="text-green-300">${this.escape(c.name)} <span class="text-cyan-400">(${this.escape(rank)})</span></span>
                    <input type="number" min="0" max="200" value="${pts}" class="w-16 text-right">
                `;
                row.querySelector('input').onchange = (e) => this.saveVal(`cityRep/${c.id}`, e.target.value);
                repBox.appendChild(row);
            });
        }

        const compBox = document.getElementById('admin-companions-info');
        if (compBox) {
            const comp = d.companions || { unlocked: [], active: null, xp: {} };
            const unlocked = Array.isArray(comp.unlocked) ? comp.unlocked : [];
            const active = comp.active || null;
            const xpMap = comp.xp || {};
            const catalog = (window.GameData && window.GameData.companions) ? window.GameData.companions : {};
            const allCompIds = [...new Set([...Object.keys(catalog), ...unlocked])];
            const killed = Number(d.kills) || 0;
            const visited = Array.isArray(d.visitedSectors) ? d.visitedSectors.length : 0;

            compBox.innerHTML = `
                <div class="text-[11px] text-gray-400 mb-2">Besiegte Gegner: <span class="text-green-300">${this.escape(killed)}</span> · Sektoren: <span class="text-green-300">${this.escape(visited)}</span> · Zone: <span class="text-purple-300">${this.escape(d.zone || 'Unbekannt')}</span></div>
                <div id="admin-comp-rows" class="space-y-1.5"></div>
            `;
            const rowsEl = compBox.querySelector('#admin-comp-rows');
            allCompIds.forEach(cid => {
                const cDef = catalog[cid] || { id: cid, name: cid, icon: '🐾' };
                const isUnlocked = unlocked.includes(cid);
                const isActive = active === cid;
                const assists = Number(xpMap[cid]) || 0;
                const row = document.createElement('div');
                row.className = 'flex flex-wrap items-center justify-between gap-1 border-b border-[#1a331a] pb-1';
                row.innerHTML = `
                    <span class="font-bold ${isActive ? 'text-yellow-300' : (isUnlocked ? 'text-green-300' : 'text-gray-500')}">${this.escape(cDef.icon || '')} ${this.escape(cDef.name || cid)}</span>
                    <div class="flex items-center gap-1">
                        <input type="number" min="0" max="999" value="${assists}" title="Einsätze/Loyalität" class="w-12 text-right text-[10px]">
                        <button data-act="toggle-unlock" class="btn text-[10px] px-1.5 py-0.5 ${isUnlocked ? 'border-green-500 text-green-300' : 'border-gray-600 text-gray-400'}">${isUnlocked ? 'FREI' : 'GESP.'}</button>
                        <button data-act="toggle-active" class="btn text-[10px] px-1.5 py-0.5 ${isActive ? 'border-yellow-400 text-yellow-300 font-bold' : 'border-cyan-700 text-cyan-300'}">${isActive ? 'AKTIV' : 'WÄHLEN'}</button>
                    </div>
                `;
                row.querySelector('input').onchange = (e) => this.saveVal(`companions/xp/${cid}`, Math.max(0, Number(e.target.value) || 0));
                row.querySelector('[data-act="toggle-unlock"]').onclick = () => this.toggleCompanionUnlock(cid);
                row.querySelector('[data-act="toggle-active"]').onclick = () => this.toggleCompanionActive(cid);
                rowsEl.appendChild(row);
            });
        }

        const qList = document.getElementById('quest-list');
        qList.innerHTML = '';
        const active = Array.isArray(d.activeQuests) ? d.activeQuests : (Array.isArray(d.quests) ? d.quests : []);
        const completed = Array.isArray(d.completedQuests) ? d.completedQuests : [];
        const questDefs = (window.GameData && Array.isArray(window.GameData.questDefs)) ? window.GameData.questDefs : [];

        // Quest hinzufügen (aus GameData.questDefs)
        if (questDefs.length > 0) {
            const addBar = document.createElement('div');
            addBar.className = 'flex gap-2 mb-2 pb-2 border-b border-[#1a551a]';
            const sel = document.createElement('select');
            sel.className = 'flex-1 bg-black border border-green-700 text-green-300 text-xs p-1 font-mono';
            questDefs.forEach(qd => {
                const opt = document.createElement('option');
                opt.value = qd.id;
                opt.textContent = `${qd.title} (${qd.id})`;
                sel.appendChild(opt);
            });
            const addBtn = document.createElement('button');
            addBtn.type = 'button';
            addBtn.className = 'btn text-xs px-2 py-1 border-green-500 text-green-300';
            addBtn.textContent = '+ QUEST STARTEN';
            addBtn.onclick = () => this.adminAddQuest(sel.value);
            addBar.appendChild(sel);
            addBar.appendChild(addBtn);
            qList.appendChild(addBar);
        }

        if(active.length === 0 && completed.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'text-gray-500 italic text-xs';
            empty.textContent = 'No quest data found.';
            qList.appendChild(empty);
        }
        active.forEach((q, idx) => {
            const id = q.id || q;
            const def = questDefs.find(x => x.id === id);
            const targetMax = q.amount ?? def?.amount ?? q.max ?? 1;
            const progressVal = Number(q.progress) || 0;
            const div = document.createElement('div');
            div.className = "flex justify-between items-center gap-2 border-b border-[#1a331a] p-2 text-sm bg-yellow-900/20";
            div.innerHTML = `
                <div class="min-w-0">
                    <span class="font-bold text-yellow-400">${this.escape(def ? def.title : id)}</span> <span class="text-[10px] text-gray-500">(${this.escape(id)})</span>
                    <div class="text-xs opacity-70">Progress: ${this.escape(progressVal)}/${this.escape(targetMax)}</div>
                </div>
                <div class="flex gap-1 shrink-0">
                    <button data-act="step" class="btn text-[10px] px-1.5 py-0.5 border-cyan-600 text-cyan-300">+1</button>
                    <button data-act="done" class="btn text-[10px] px-1.5 py-0.5 border-green-500 text-green-300">FERTIG</button>
                    <button data-act="del" class="btn btn-danger text-[10px] px-1.5 py-0.5">DEL</button>
                </div>
            `;
            div.querySelector('[data-act="step"]').onclick = () => this.adminQuestAction('step', idx);
            div.querySelector('[data-act="done"]').onclick = () => this.adminQuestAction('done', idx);
            div.querySelector('[data-act="del"]').onclick = () => this.adminQuestAction('del-active', idx);
            qList.appendChild(div);
        });
        completed.forEach((qid, idx) => {
            const def = questDefs.find(x => x.id === qid);
            const div = document.createElement('div');
            div.className = "flex justify-between items-center gap-2 border-b border-[#1a331a] p-2 text-sm opacity-75";
            div.innerHTML = `
                <span class="text-gray-400">${this.escape(def ? def.title : qid)} <span class="text-[10px]">(${this.escape(qid)})</span></span>
                <div class="flex items-center gap-1 shrink-0">
                    <span class="text-green-500 text-xs mr-1">DONE</span>
                    <button data-act="del" class="btn btn-danger text-[10px] px-1.5 py-0.5">DEL</button>
                </div>
            `;
            div.querySelector('[data-act="del"]').onclick = () => this.adminQuestAction('del-done', idx);
            qList.appendChild(div);
        });
    },

    fillRaw: function(d) { document.getElementById('raw-json').value = JSON.stringify(d, null, 2); },

    tab: function(id) {
        document.querySelectorAll('[id^="tab-btn-"]').forEach(b => { b.classList.replace('active-tab', 'inactive-tab'); });
        const btn = document.getElementById('tab-btn-' + id);
        if(btn) btn.classList.replace('inactive-tab', 'active-tab');
        ['general', 'stats', 'inv', 'camp', 'world', 'raw'].forEach(t => {
            const el = document.getElementById('tab-' + t);
            if(el) el.classList.add('hidden');
        });
        const target = document.getElementById('tab-' + id);
        if(target) target.classList.remove('hidden');
    },

    // Save Logic with Reminder
    saveVal: function(key, val) {
        if(!this.currentPath) return;
        if(!isNaN(val) && val !== "") val = Number(val);
        Network.db.ref(this.currentPath + '/' + key).set(val);
        this.showToast("VALUE SAVED. SYNC LATER.", "warning");
    },

    modVal: function(key, amount) {
        if(!this.currentUserData) return;
        let current = this.currentUserData[key] || 0;
        this.saveVal(key, current + amount);
    },

    action: function(type) {
        if(!this.currentPath) return;
        const updates = {};
        const p = this.currentPath;
        
        const performUpdate = () => { 
            Network.db.ref(p).update(updates); 
            this.showToast("ACTION PERFORMED. PLEASE SYNC.", "warning");
        };

        if (type === 'heal') { updates['hp'] = this.currentUserData.maxHp || 100; updates['rads'] = 0; updates['isGameOver'] = false; performUpdate(); }
        else if (type === 'de-rad') { updates['rads'] = 0; performUpdate(); }
        else if (type === 'kill') { this.confirm("KILL PLAYER", "Dies setzt HP auf 0...", () => { updates['hp'] = 0; updates['isGameOver'] = true; performUpdate(); }); }
        else if (type === 'revive') { updates['hp'] = 10; updates['isGameOver'] = false; performUpdate(); }
        else if (type === 'delete') { this.confirm("DELETE SAVE", "Permanent löschen?", () => { Network.db.ref(p).remove(); this.currentPath = null; document.getElementById('editor-content').classList.add('hidden'); document.getElementById('no-selection').classList.remove('hidden'); this.showToast("SAVE DELETED."); }); }
        else if (type === 'reset-vault') {
            const locs = this.getPlayerLocations(this.currentUserData);
            const vLoc = locs.vault || { x: 4, y: 4 };
            this.confirm("RESET TO VAULT", `Zurück zu Vault 101 (${vLoc.x},${vLoc.y})?`, () => {
                updates['sector'] = { x: vLoc.x, y: vLoc.y };
                updates['player'] = { x: 25, y: 25 };
                updates['view'] = 'map';
                performUpdate();
            });
        }
        else if (type === 'destroy-camp') { this.confirm("DESTROY CAMP", "Camp löschen?", () => { Network.db.ref(p + '/camp').remove(); this.showToast("CAMP DESTROYED. SYNC!", "warning"); }); }
        else if (type === 'force-camp') { 
            const sec = this.currentUserData.sector || {x:4, y:4}; 
            const pos = this.currentUserData.player || {x:25, y:25}; 
            // [UPDATED] Use Stored Level
            const lvl = this.currentUserData.savedCampLevel || 1;
            updates['camp'] = { sector: sec, x: pos.x, y: pos.y, level: lvl }; 
            performUpdate(); 
        }
    },

    teleportTo: function(x, y) {
        if (!this.currentPath) return;
        const nx = Math.max(0, Math.min(9, Number(x) || 0));
        const ny = Math.max(0, Math.min(9, Number(y) || 0));
        Network.db.ref(this.currentPath + '/sector').set({ x: nx, y: ny });
        Network.db.ref(this.currentPath + '/player').set({ x: 25, y: 25 });
        const tx = document.getElementById('tele-x');
        const ty = document.getElementById('tele-y');
        if (tx) tx.value = nx;
        if (ty) ty.value = ny;
        this.showToast(`WARPED TO [${nx},${ny}]. SYNC!`, "warning");
    },

    teleport: function() {
        const x = Number(document.getElementById('tele-x').value);
        const y = Number(document.getElementById('tele-y').value);
        Network.db.ref(this.currentPath + '/sector').set({x:x, y:y});
        Network.db.ref(this.currentPath + '/player').set({x:25, y:25}); 
        this.showToast("PLAYER TELEPORTED. SYNC!", "warning");
    },

    invUpdate: function(idx, val) {
        val = Number(val);
        if(val <= 0) { this.invDelete(idx); } else { Network.db.ref(`${this.currentPath}/inventory/${idx}/count`).set(val); this.showToast("INV UPDATED. SYNC!", "warning"); }
    },

    invDelete: function(idx) {
        this.confirm("DELETE ITEM", "Item wirklich löschen?", () => {
            const inv = [...(this.currentUserData.inventory || [])];
            inv.splice(idx, 1);
            Network.db.ref(this.currentPath + '/inventory').set(inv);
            this.showToast("ITEM DELETED. SYNC!", "warning");
        });
    },

    forceUnequip: function(slot) {
        this.confirm("UNEQUIP", `${this.escape(slot)} ablegen?`, () => {
            const item = this.currentUserData.equip[slot];
            if(!item) return;
            const inv = [...(this.currentUserData.inventory || [])];
            const copy = JSON.parse(JSON.stringify(item));
            copy.count = 1;
            inv.push(copy);
            Network.db.ref(this.currentPath + '/inventory').set(inv);
            Network.db.ref(this.currentPath + '/equip/' + slot).remove();
            this.showToast("FORCED UNEQUIP. SYNC!", "warning");
        });
    },

    adminEquipFromInv: function(idx) {
        if (!this.currentPath || !this.currentUserData) return;
        const inv = JSON.parse(JSON.stringify(this.currentUserData.inventory || []));
        const item = inv[idx];
        if (!item) return;
        const itemsMap = (window.GameData && window.GameData.items) ? window.GameData.items : {};
        const def = itemsMap[item.id] || {};
        const slot = item.type || def.type;
        if (!['weapon', 'body', 'head', 'arms', 'legs', 'feet', 'back'].includes(slot)) return;

        const equip = JSON.parse(JSON.stringify(this.currentUserData.equip || {}));
        const prev = equip[slot];
        if ((item.count || 1) > 1) {
            item.count -= 1;
        } else {
            inv.splice(idx, 1);
        }
        if (prev && prev.id && prev.id !== 'fists') {
            const prevCopy = JSON.parse(JSON.stringify(prev));
            prevCopy.count = 1;
            inv.push(prevCopy);
        }
        const eqItem = JSON.parse(JSON.stringify(item));
        eqItem.count = 1;
        eqItem.name = eqItem.name || def.name || eqItem.id;
        eqItem.type = eqItem.type || def.type;
        equip[slot] = eqItem;

        Network.db.ref(this.currentPath).update({ inventory: inv, equip });
        this.showToast(`EQUIPPED ${eqItem.name} -> ${slot.toUpperCase()}.`, "warning");
    },

    giveLegendaryWeapon: function() {
        if (!this.currentPath || !this.currentUserData) return;
        if (typeof Game !== 'undefined' && window.GameData?.items) Game.items = window.GameData.items;
        const itemsMap = (window.GameData && window.GameData.items) ? window.GameData.items : {};
        const weapons = Object.entries(itemsMap).filter(([id, d]) => d && d.type === 'weapon' && id !== 'fists');
        if (weapons.length === 0) return;
        const [baseId, baseItem] = weapons[Math.floor(Math.random() * weapons.length)];
        const prefixes = [
            { name: "Brutale", dmgMod: 1.3, desc: "+30% Schaden" },
            { name: "Doppelschuss", dmgMod: 1.5, ammoMod: 2, desc: "Doppelter Schaden, doppelter Verbrauch" },
            { name: "Vampir", hpDrain: 5, desc: "Heilt 5 TP pro Treffer" },
            { name: "Atomare", dmgMod: 1.2, rads: 5, desc: "Verstrahlt den Gegner" },
            { name: "Leichte", weightMod: 0.5, desc: "50% weniger Gewicht" }
        ];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const legendaryItem = JSON.parse(JSON.stringify(baseItem));
        legendaryItem.id = baseId;
        legendaryItem.uid = 'LEGEND_' + Date.now();
        legendaryItem.name = `${prefix.name} ${baseItem.name} ★`;
        legendaryItem.isLegendary = true;
        legendaryItem.desc = prefix.desc;
        legendaryItem.count = 1;
        const basisSchaden = baseItem.baseDmg || baseItem.dmg || 1;
        const basisWert = baseItem.cost || baseItem.value || 10;
        legendaryItem.value = basisWert * 5;
        if (prefix.dmgMod) legendaryItem.dmg = Math.floor(basisSchaden * prefix.dmgMod);
        else delete legendaryItem.dmg;
        legendaryItem.ammoType = baseItem.ammoType;
        legendaryItem.ammoCost = prefix.ammoMod ? (baseItem.ammoCost || 1) * prefix.ammoMod : (baseItem.ammoCost || 1);
        if (prefix.hpDrain) legendaryItem.effectHeal = prefix.hpDrain;
        if (prefix.rads) legendaryItem.effectRad = prefix.rads;
        if (prefix.weightMod) legendaryItem.weight = (baseItem.weight || 1) * prefix.weightMod;

        const inv = [...(this.currentUserData.inventory || []), legendaryItem];
        Network.db.ref(this.currentPath + '/inventory').set(inv);
        this.showToast(`LEGENDÄR HINZUGEFÜGT: ${legendaryItem.name}`, "warning");
    },

    openItemEditor: function(targetType, targetKey) {
        if (!this.currentPath || !this.currentUserData) return;
        if (typeof Game !== 'undefined' && window.GameData?.items) Game.items = window.GameData.items;
        const itemsMap = (window.GameData && window.GameData.items) ? window.GameData.items : {};

        const rawItem = targetType === 'equip'
            ? (this.currentUserData.equip && this.currentUserData.equip[targetKey])
            : (this.currentUserData.inventory && this.currentUserData.inventory[targetKey]);
        if (!rawItem) return;

        const workingItem = JSON.parse(JSON.stringify(rawItem));
        const def = itemsMap[workingItem.id] || {};
        const isWeapon = (workingItem.type || def.type) === 'weapon' && workingItem.id !== 'fists';
        const isArmor = !!(window.ArmorMods && window.ArmorMods.getArmorCategory(workingItem));

        let overlay = document.getElementById('admin-item-editor-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'admin-item-editor-overlay';
            overlay.className = 'fixed inset-0 bg-black/90 z-[2100] flex items-center justify-center p-4 admin-font';
            document.body.appendChild(overlay);
        }

        const modEngine = isWeapon ? window.WeaponMods : (isArmor ? window.ArmorMods : null);
        const compatibleMods = modEngine
            ? Object.entries(itemsMap)
                .map(([id, m]) => ({ id, ...m }))
                .filter(m => modEngine.isCompatible(workingItem, m))
            : [];

        const slotsMap = new Map();
        compatibleMods.forEach(m => {
            const slot = m.modSlot || (isWeapon ? 'barrel' : 'lining');
            if (!slotsMap.has(slot)) slotsMap.set(slot, []);
            slotsMap.get(slot).push(m);
        });

        const currentMods = (workingItem.mods && typeof workingItem.mods === 'object') ? workingItem.mods : {};
        const modSectionHtml = modEngine ? `
            <div class="border border-cyan-800 bg-cyan-950/20 p-3 space-y-2">
                <div class="text-xs font-bold text-cyan-300 tracking-wider">MODIFIKATIONEN (${isWeapon ? `MAX ${modEngine.MAX_MODS} WAFFEN-MODS` : `MAX ${modEngine.MAX_MODS} RÜSTUNGS-MODS`})</div>
                <div id="edit-mod-slots" class="grid grid-cols-1 md:grid-cols-2 gap-2"></div>
                ${isWeapon ? `
                    <label class="flex items-center gap-2 text-xs text-yellow-300 pt-1 cursor-pointer">
                        <input type="checkbox" id="edit-caravan-tuned" ${workingItem.props?.caravanTuned ? 'checked' : ''}>
                        Karawanen-Feinjustierung (+15% DMG, +10% Treffer)
                    </label>
                ` : ''}
            </div>
        ` : '';

        const curName = (workingItem.props && workingItem.props.name) || workingItem.name || def.name || workingItem.id;
        const curDmg = workingItem.dmg ?? def.baseDmg ?? def.dmg ?? '';
        const curDef = workingItem.def ?? def.def ?? '';
        const curWeight = workingItem.weight ?? def.weight ?? '';
        const curMaxDur = workingItem.maxDurability ?? workingItem.props?.maxDurability ?? def.maxDurability ?? '';
        const curDur = workingItem.durability ?? workingItem.props?.durability ?? curMaxDur;

        overlay.innerHTML = `
            <div class="panel-box w-full max-w-2xl max-h-[90vh] flex flex-col border-2 border-cyan-500 shadow-[0_0_25px_#0aa]">
                <div class="p-3 border-b border-cyan-900 flex justify-between items-center bg-cyan-950/30 shrink-0">
                    <div>
                        <h3 class="text-lg font-bold text-cyan-300">ITEM &amp; MOD EDITOR</h3>
                        <div class="text-[11px] text-gray-400 font-mono">${this.escape(targetType.toUpperCase())}:${this.escape(targetKey)} · ID: ${this.escape(workingItem.id)}</div>
                    </div>
                    <button id="edit-item-close" class="btn btn-danger text-xs px-3 py-1">SCHLIESSEN</button>
                </div>
                <div class="p-4 overflow-y-auto custom-scroll space-y-3 text-xs">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-green-500 mb-1">ANZEIGENAME</label>
                            <input id="edit-item-name" type="text" value="${this.escape(curName)}" class="w-full p-1.5">
                        </div>
                        ${targetType === 'inv' ? `
                        <div>
                            <label class="block text-green-500 mb-1">MENGE (COUNT)</label>
                            <input id="edit-item-count" type="number" min="1" value="${this.escape(workingItem.count || 1)}" class="w-full p-1.5">
                        </div>` : `<div>
                            <label class="block text-green-500 mb-1">SLOT</label>
                            <div class="p-1.5 border border-green-900 text-yellow-300 font-bold">${this.escape(targetKey.toUpperCase())}</div>
                        </div>`}
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <div>
                            <label class="block text-green-500 mb-1">SCHADEN (DMG)</label>
                            <input id="edit-item-dmg" type="number" placeholder="-" value="${this.escape(curDmg)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">RÜSTUNG (DEF)</label>
                            <input id="edit-item-def" type="number" placeholder="-" value="${this.escape(curDef)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">GEWICHT</label>
                            <input id="edit-item-weight" type="number" step="0.1" placeholder="-" value="${this.escape(curWeight)}" class="w-full p-1">
                        </div>
                        <div class="flex items-end pb-1">
                            <label class="flex items-center gap-2 text-yellow-300 cursor-pointer">
                                <input type="checkbox" id="edit-item-legendary" ${workingItem.isLegendary ? 'checked' : ''}>
                                Legendär ★
                            </label>
                        </div>
                    </div>
                    <div class="grid grid-cols-3 gap-2 items-end">
                        <div>
                            <label class="block text-green-500 mb-1">HALTBARKEIT</label>
                            <input id="edit-item-dur" type="number" min="0" placeholder="-" value="${this.escape(curDur)}" class="w-full p-1">
                        </div>
                        <div>
                            <label class="block text-green-500 mb-1">MAX HALTBARKEIT</label>
                            <input id="edit-item-maxdur" type="number" min="1" placeholder="-" value="${this.escape(curMaxDur)}" class="w-full p-1">
                        </div>
                        <button type="button" id="edit-item-repair" class="btn border-green-500 text-green-300 py-1">🔧 100% REPARIEREN</button>
                    </div>
                    ${modSectionHtml}
                </div>
                <div class="p-3 border-t border-cyan-900 flex justify-end gap-2 bg-black shrink-0">
                    <button id="edit-item-save" class="btn border-green-500 text-green-300 px-4 py-1.5 font-bold">💾 ÄNDERUNGEN SPEICHERN</button>
                </div>
            </div>
        `;

        const modSlotsBox = overlay.querySelector('#edit-mod-slots');
        if (modSlotsBox && modEngine) {
            if (slotsMap.size === 0) {
                modSlotsBox.innerHTML = '<div class="text-gray-500 italic">Keine kompatiblen Mods im Katalog.</div>';
            } else {
                slotsMap.forEach((modsForSlot, slot) => {
                    const wrap = document.createElement('div');
                    const slotLabel = (modEngine.SLOT_LABELS && modEngine.SLOT_LABELS[slot]) || slot;
                    const sel = document.createElement('select');
                    sel.dataset.modSlot = slot;
                    sel.className = 'w-full bg-black border border-cyan-800 text-cyan-200 p-1 font-mono text-xs';
                    const noneOpt = document.createElement('option');
                    noneOpt.value = '';
                    noneOpt.textContent = `— ${slotLabel}: Kein Mod —`;
                    sel.appendChild(noneOpt);
                    modsForSlot.forEach(m => {
                        const opt = document.createElement('option');
                        opt.value = m.id;
                        opt.textContent = `${m.name}`;
                        if (currentMods[slot] === m.id) opt.selected = true;
                        sel.appendChild(opt);
                    });
                    wrap.innerHTML = `<label class="block text-[10px] text-cyan-400 mb-0.5">${this.escape(slotLabel.toUpperCase())}</label>`;
                    wrap.appendChild(sel);
                    modSlotsBox.appendChild(wrap);
                });
            }
        }

        overlay.classList.remove('hidden');
        overlay.querySelector('#edit-item-close').onclick = () => overlay.classList.add('hidden');
        overlay.querySelector('#edit-item-repair').onclick = () => {
            const maxVal = Number(overlay.querySelector('#edit-item-maxdur').value) || 100;
            overlay.querySelector('#edit-item-maxdur').value = maxVal;
            overlay.querySelector('#edit-item-dur').value = maxVal;
        };

        overlay.querySelector('#edit-item-save').onclick = () => {
            const newName = overlay.querySelector('#edit-item-name').value.trim();
            const dmgRaw = overlay.querySelector('#edit-item-dmg').value;
            const defRaw = overlay.querySelector('#edit-item-def').value;
            const weightRaw = overlay.querySelector('#edit-item-weight').value;
            const durRaw = overlay.querySelector('#edit-item-dur').value;
            const maxDurRaw = overlay.querySelector('#edit-item-maxdur').value;
            const isLeg = overlay.querySelector('#edit-item-legendary').checked;

            if (targetType === 'inv') {
                workingItem.count = Math.max(1, Number(overlay.querySelector('#edit-item-count').value) || 1);
            }
            if (dmgRaw !== '') workingItem.dmg = Number(dmgRaw);
            else delete workingItem.dmg;
            if (defRaw !== '') workingItem.def = Number(defRaw);
            else delete workingItem.def;
            if (weightRaw !== '') workingItem.weight = Number(weightRaw);
            else delete workingItem.weight;
            if (maxDurRaw !== '') workingItem.maxDurability = Number(maxDurRaw);
            if (durRaw !== '') workingItem.durability = Number(durRaw);

            workingItem.isLegendary = isLeg;
            if (!workingItem.props) workingItem.props = {};
            if (newName) {
                workingItem.name = newName;
                workingItem._baseName = newName;
                workingItem._preModName = newName;
                workingItem.props.name = newName;
            }

            if (modEngine) {
                const nextMods = {};
                let selectedCount = 0;
                overlay.querySelectorAll('#edit-mod-slots select[data-mod-slot]').forEach(sel => {
                    if (sel.value && selectedCount < modEngine.MAX_MODS) {
                        nextMods[sel.dataset.modSlot] = sel.value;
                        selectedCount++;
                    }
                });
                workingItem.mods = nextMods;
                if (isWeapon) {
                    const tuned = !!overlay.querySelector('#edit-caravan-tuned')?.checked;
                    if (tuned) workingItem.props.caravanTuned = true;
                    else delete workingItem.props.caravanTuned;
                }
                modEngine.recalcProps(workingItem);
            }

            const dbPath = targetType === 'equip'
                ? `${this.currentPath}/equip/${targetKey}`
                : `${this.currentPath}/inventory/${targetKey}`;
            Network.db.ref(dbPath).set(workingItem);
            overlay.classList.add('hidden');
            this.showToast(`ITEM AKTUALISIERT (${workingItem.props?.name || workingItem.name || workingItem.id})!`, "warning");
        };
    },

    toggleCompanionUnlock: function(cid) {
        if (!this.currentPath || !this.currentUserData) return;
        const comp = JSON.parse(JSON.stringify(this.currentUserData.companions || { unlocked: [], active: null, xp: {} }));
        if (!Array.isArray(comp.unlocked)) comp.unlocked = [];
        if (comp.unlocked.includes(cid)) {
            comp.unlocked = comp.unlocked.filter(x => x !== cid);
            if (comp.active === cid) comp.active = null;
        } else {
            comp.unlocked.push(cid);
        }
        Network.db.ref(this.currentPath + '/companions').set(comp);
        this.showToast(`BEGLEITER ${cid.toUpperCase()} AKTUALISIERT.`, "warning");
    },

    toggleCompanionActive: function(cid) {
        if (!this.currentPath || !this.currentUserData) return;
        const comp = JSON.parse(JSON.stringify(this.currentUserData.companions || { unlocked: [], active: null, xp: {} }));
        if (!Array.isArray(comp.unlocked)) comp.unlocked = [];
        if (comp.active === cid) {
            comp.active = null;
        } else {
            if (!comp.unlocked.includes(cid)) comp.unlocked.push(cid);
            comp.active = cid;
        }
        Network.db.ref(this.currentPath + '/companions').set(comp);
        this.showToast(`AKTIVER BEGLEITER: ${comp.active || 'KEINER'}.`, "warning");
    },

    adminAddQuest: function(questId) {
        if (!this.currentPath || !this.currentUserData || !questId) return;
        const questDefs = (window.GameData && Array.isArray(window.GameData.questDefs)) ? window.GameData.questDefs : [];
        const def = questDefs.find(x => x.id === questId);
        const active = JSON.parse(JSON.stringify(this.currentUserData.activeQuests || this.currentUserData.quests || []));
        if (active.some(q => (q.id || q) === questId)) {
            this.showToast(`QUEST ${questId} BEREITS AKTIV.`, "warning");
            return;
        }
        active.push({ id: questId, progress: 0, amount: (def && def.amount) || 1 });
        Network.db.ref(this.currentPath + '/activeQuests').set(active);
        this.showToast(`QUEST GESTARTET: ${def ? def.title : questId}.`, "warning");
    },

    adminQuestAction: function(action, idx) {
        if (!this.currentPath || !this.currentUserData) return;
        const questDefs = (window.GameData && Array.isArray(window.GameData.questDefs)) ? window.GameData.questDefs : [];
        const activeKey = Array.isArray(this.currentUserData.activeQuests) ? 'activeQuests' : (Array.isArray(this.currentUserData.quests) ? 'quests' : 'activeQuests');
        const active = JSON.parse(JSON.stringify(this.currentUserData[activeKey] || []));
        const completed = JSON.parse(JSON.stringify(this.currentUserData.completedQuests || []));

        if (action === 'step' && active[idx]) {
            const q = active[idx];
            const def = questDefs.find(x => x.id === (q.id || q));
            const max = q.amount ?? def?.amount ?? 1;
            q.progress = Math.min(max, (Number(q.progress) || 0) + 1);
            Network.db.ref(`${this.currentPath}/${activeKey}`).set(active);
        } else if (action === 'done' && active[idx]) {
            const q = active.splice(idx, 1)[0];
            const qid = q.id || q;
            if (!completed.includes(qid)) completed.push(qid);
            Network.db.ref(this.currentPath).update({ [activeKey]: active, completedQuests: completed });
        } else if (action === 'del-active') {
            active.splice(idx, 1);
            Network.db.ref(`${this.currentPath}/${activeKey}`).set(active);
        } else if (action === 'del-done') {
            completed.splice(idx, 1);
            Network.db.ref(`${this.currentPath}/completedQuests`).set(completed);
        }
        this.showToast("QUEST LOG AKTUALISIERT.", "warning");
    },

    saveRaw: function() {
        try {
            const data = JSON.parse(document.getElementById('raw-json').value);
            this.confirm("RAW OVERWRITE", "WARNUNG: Datenbank wird direkt überschrieben. Dies ist destruktiv!", () => {
                Network.db.ref(this.currentPath).set(data);
                this.showToast("RAW DATA WRITTEN. SYNC NOW!", "error");
            });
        } catch(e) {
            window.PipDialog.info({titel: 'UNGÜLTIGES JSON', text: e.message});
        }
    }
};

Admin.startAuth();
setTimeout(() => Admin.setupMenuClose(), 1000);
