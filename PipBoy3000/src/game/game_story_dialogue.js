// Pip-Boy 3003 — Interaktive Story-Dialoge mit Charakter-Portraits & SPECIAL-Skillchecks
window.StoryDialogues = {
    NPCS: {
        vance: {
            id: 'vance',
            name: 'AUFSEHER VANCE',
            role: 'Vault 101 // Kommandozentrale',
            portrait: 'assets/story/npc_vance.jpg',
            accent: 'border-cyan-400 text-cyan-300',
            greeting: (st) => {
                if (st?.campaignCompleted) {
                    return '„Du hast das Unmögliche geschafft, Bewohner. Die Akten von Vault 101 tragen ab heute deinen Namen – egal, was die alte Welt für uns vorgesehen hatte.“';
                }
                if (st?._vaultArchiveRead) {
                    return '„Jetzt kennst du die ganze Wahrheit über EVAK und Projekt Overlord. Die drei Städte müssen ihre Relais koppeln – sonst bleibt der Zentralbunker auf ewig versiegelt.“';
                }
                return '„Die Panzertür lässt sich nicht zurückdrehen, Bewohner. Wenn du da draußen überleben willst, musst du Funkkontakt mit den Siedlungen herstellen und verstehen, wer wir wirklich sind.“';
            },
            options: [
                {
                    id: 'vance_evak',
                    flag: 'vance_evak_decoded',
                    label: '„Warum stand in den EVAK-Protokollen mein Name?“',
                    stat: 'INT',
                    req: 6,
                    successText: 'Vance seufzt und entsperrt eine zweite Sub-Partition. „Weil deine Blutlinie noch aus den Original-Ingenieuren stammt. Hier – die alten Wartungscodes und ein Notgroschen aus meinem Tresor.“',
                    failText: 'Vance schüttelt den Kopf. „Diese Verschlüsselung übersteigt selbst deinen Pip-Boy im Moment. Schau dir die Schaltkreise nochmal an, wenn dein Verstand geschärft ist.“',
                    rewards: { xp: 90, caps: 60, note: { id: 'lore_vance_bloodline', title: 'Vances Geheimakte', text: 'Die ersten Bewohner von Vault 101 waren Techniker des Overlord-Stromnetzes.' } }
                },
                {
                    id: 'vance_supplies',
                    flag: 'vance_supply_pack',
                    label: '„Ich brauche medizinische Vorräte für die Route durch den Sektor.“',
                    stat: 'CHA',
                    req: 5,
                    successText: '„Klare Worte, genau wie damals bei der ersten Expedition.“ Vance reicht dir über die Konsole ein versiegeltes Med-Paket.',
                    failText: '„Die Vorräte der Vault sind knapp, Bewohner. Beweise erst, dass du die Siedlungen draußen überzeugen kannst – oder feilsche geschickter.“',
                    rewards: { xp: 45, caps: 35, items: [{ id: 'stimpack', c: 2 }, { id: 'radaway', c: 1 }] }
                },
                {
                    id: 'vance_lore',
                    label: '„Was wissen Sie über die drei Siedlungen im Ödland?“',
                    alwaysOk: true,
                    successText: '„Rusty Springs handelt mit Vorkriegsschrott, Neu-Arroyo hütet sauberes Wasser und die Stahl-Zitadelle sitzt auf schwerer Technik. Früher versorgten alle drei das gleiche Netz.“'
                }
            ]
        },

        hale: {
            id: 'hale',
            name: 'CHRONIST & FUNKER HALE',
            role: 'Rusty Springs // Relais-Posten',
            portrait: 'assets/story/npc_hale.jpg',
            accent: 'border-yellow-400 text-yellow-300',
            greeting: (st) => {
                if (st?.campaignCompleted) {
                    return '„Alle Frequenzen glühen vor Nachrichten über den Overlord-Bunker! Die Händler von Rusty Springs trinken heute auf deinen Namen.“';
                }
                return '„Psst – hörst du das Knacken zwischen 108 und 112 Megahertz? Das ist kein normaler Sturm. Irgendetwas unter der Geisterstadt taktet unsere Karawanenfrequenzen.“';
            },
            options: [
                {
                    id: 'hale_freq',
                    flag: 'hale_freq_tuned',
                    label: '„Lass mich das Rauschen über meinen Pip-Boy einpeilen.“',
                    stat: 'PER',
                    req: 6,
                    successText: 'Du justierst die Spule auf den Millimeter genau. Ein klares Vorkriegs-Muster erscheint! „Scharfe Augen! Nimm diese Reserve-Munition für den Weg.“',
                    failText: 'Die statische Entladung übertönt das Signal. Mit höherer Wahrnehmung (PER 6) könntest du das Muster herausfiltern.',
                    rewards: { xp: 75, repCity: 'rusty_springs', rep: 15, items: [{ id: 'ammo_10mm', c: 18 }] }
                },
                {
                    id: 'hale_deal',
                    flag: 'hale_caravan_share',
                    label: '„Deine Späher haben meine Routen genutzt – Zeit für meinen Anteil.“',
                    stat: 'CHA',
                    req: 6,
                    successText: 'Hale grinst schief und zählt dir Kronkorken auf die Werkbank. „Geschäftssinn wie Moira persönlich. Einverstanden.“',
                    failText: '„Netter Versuch, Ödländer – aber für diesen Preis musst du erst wie ein echter Karawanen-Boss verhandeln.“',
                    rewards: { xp: 55, caps: 110, repCity: 'rusty_springs', rep: 10 }
                },
                {
                    id: 'hale_lore',
                    label: '„Woher kommen die Geisterstadt-Signale wirklich?“',
                    alwaysOk: true,
                    successText: '„Meine ältesten Aufzeichnungen sprechen von einem alten Schaltzentrum unter dem Nebel. Niemand kam je ohne Strahlenkrankheit zurück – außer vielleicht jemand mit Vault-Technik.“'
                }
            ]
        },

        mara: {
            id: 'mara',
            name: 'ELDER MARA',
            role: 'Oase Neu-Arroyo // Hydroponik-Rat',
            portrait: 'assets/story/npc_mara.jpg',
            accent: 'border-emerald-400 text-emerald-300',
            greeting: (st) => {
                if (st?.campaignCompleted) {
                    return '„Unsere Pumpen singen wieder im Gleichklang. Neu-Arroyo wird deine Entscheidung niemals vergessen, Wanderer.“';
                }
                return '„Tritt näher ins Kühle. Unsere Kuppeln halten die Strahlung ab, doch tief im Grundwasser spüren wir ein Beben aus dem Nordosten – dort, wo der alte Overlord schläft.“';
            },
            options: [
                {
                    id: 'mara_water',
                    flag: 'mara_purifier_help',
                    label: '„Eure Filter verlieren Druck – ich kann die Ventile neu berechnen.“',
                    stat: 'INT',
                    req: 6,
                    successText: 'Mit wenigen Handgriffen stabilisierst du die Osmose-Matrix. Mara verneigt sich dankbar und füllt deine Vorräte aus der Apotheke auf.',
                    failText: 'Die Vorkriegsventile sind zu komplex; ein höherer Intellekt (INT 6) wäre nötig, um den Druck nicht zu sprengen.',
                    rewards: { xp: 85, repCity: 'new_arroyo', rep: 15, items: [{ id: 'radaway', c: 2 }, { id: 'wasteland_stew', c: 1 }] }
                },
                {
                    id: 'mara_accord',
                    flag: 'mara_pact_promise',
                    label: '„Öffnet eure Schleusen-Frequenz für den Drei-Städte-Pakt!“',
                    stat: 'CHA',
                    req: 6,
                    successText: '„Dein Wort trägt Gewicht, Bewohner. Neu-Arroyo steht an deiner Seite. Nimm dieses Super-Stimpack für das Kommende.“',
                    failText: '„Wir können unsere Wasserversorgung nicht leichtfertig an die Zitadelle koppeln. Überzeuge uns erst mit größerem Vertrauen.“',
                    rewards: { xp: 70, repCity: 'new_arroyo', rep: 15, items: [{ id: 'super_stimpack', c: 1 }] }
                },
                {
                    id: 'mara_lore',
                    label: '„Was geschah damals in der Geisterstadt?“',
                    alwaysOk: true,
                    successText: '„Vor den Bomben war sie das Forschungszentrum für geothermische Relais. Als der Reaktor brach, blieb nur eine Stimme im Terminal zurück – sie nennen sie Echo.“',
                    rewards: { note: { id: 'lore_mara_ghost', title: 'Maras Erinnerung: Echo', text: 'Die Geisterstadt war vor dem Krieg das geothermische Steuerungszentrum.' } }
                }
            ]
        },

        voss: {
            id: 'voss',
            name: 'PALADIN VOSS',
            role: 'Stahl-Zitadelle // Taktik-Kommando',
            portrait: 'assets/story/npc_voss.jpg',
            accent: 'border-amber-400 text-amber-300',
            greeting: (st) => {
                if (st?.campaignEnding === 'citadel') {
                    return '„Salute, Kommandant! Unter unserer gemeinsamen Bastion-Doktrin ist kein Sektor mehr schutzlos.“';
                }
                if (st?.campaignCompleted) {
                    return '„Respekt, Vault-Bewohner. Wenige hätten den KRONOS-Kern lebend wieder verlassen.“';
                }
                return '„Rücken gerade, Bewohner. Wenn du wirklich bis zum Overlord-Bunker vorstoßen willst, brauchst du mehr als nur einen rostigen Karabiner und gute Vorsätze.“';
            },
            options: [
                {
                    id: 'voss_spar',
                    flag: 'voss_strength_proven',
                    label: '„Prüf meine Schlagkraft an deiner Trainings-Panzerung!“',
                    stat: 'STR',
                    req: 7,
                    successText: 'Ein krachender Treffer lässt Voss’ Schulterplatte dröhnen. Er lacht rau: „Endlich jemand mit Durchschlagskraft! Bedien dich an unseren Energiezellen.“',
                    failText: 'Voss blockt mühelos ab. „Zu schwach für Zitadellen-Stahl. Komm wieder, wenn deine Stärke (STR 7) reicht.“',
                    rewards: { xp: 95, repCity: 'steel_citadel', rep: 15, items: [{ id: 'ammo_cell', c: 15 }] }
                },
                {
                    id: 'voss_specs',
                    flag: 'voss_kronos_tactics',
                    label: '„Zeig mir die Baupläne von Wächter KRONOS – ich kenne seine Schwachstelle.“',
                    stat: 'INT',
                    req: 7,
                    successText: 'Voss starrt verblüfft auf deine Markierungen. „Tatsächlich – der Rückkopplungs-Port unterm Visier! Hier, ein seltenes Bauteil für deine Ausrüstung.“',
                    failText: '„Ohne tiefes Technik-Verständnis (INT 7) sind diese Schaltpläne bloß Striche auf Folie.“',
                    rewards: { xp: 100, repCity: 'steel_citadel', rep: 15, items: [{ id: 'legendary_part', c: 1 }] }
                },
                {
                    id: 'voss_lore',
                    label: '„Welche Taktik empfiehlst du gegen den Overlord-Bunker?“',
                    alwaysOk: true,
                    successText: '„Nimm EMP- oder panzerbrechende Munition mit. KRONOS lädt in Ebene 3 seine Schilde alle paar Züge – brich ihm zuerst die Sensorik im V.A.T.S.!“'
                }
            ]
        },

        echo: {
            id: 'echo',
            name: 'RELAIS-KI „ECHO“',
            role: 'Geisterstadt // Stimmen-Terminal',
            portrait: 'assets/story/npc_echo.jpg',
            accent: 'border-purple-400 text-purple-300',
            greeting: () => '„// SIGNAL EMPFANGEN // Du bist kein Ghul und kein Automat… endlich trägt wieder ein lebender Pip-Boy meine Frequenz in den Nebel.“',
            options: [
                {
                    id: 'echo_decrypt',
                    flag: 'echo_core_decrypted',
                    label: '„Entschlüssele mir die Master-Brücke zum Overlord-Bunker!“',
                    stat: 'INT',
                    req: 7,
                    successText: 'Der grüne Bildschirm flackert smaragdgrün. „Brücke synchronisiert. Als Dank öffne ich dir meinen alten Tarn-Tresor.“',
                    failText: '„Fehler 403 // Höhere Rechenlogik (INT 7) erforderlich, um den Hauptschlüssel zu entflechten.“',
                    rewards: { xp: 120, items: [{ id: 'stealth_boy', c: 1 }], note: { id: 'lore_echo_key', title: 'Echos Master-Schlüssel', text: 'Echo war das Bewusstsein einer Vorkriegs-Netzwerkingenieurin, das ins Relais hochgeladen wurde.' } }
                },
                {
                    id: 'echo_luck',
                    flag: 'echo_lucky_cache',
                    label: '„Gibt es noch eine vergessene Notfall-Schleuse im Terminal?“',
                    stat: 'LCK',
                    req: 6,
                    successText: 'Eine geheimnisvolle Ziffernfolge rattert durch – ein verrostetes Schließfach schnappt direkt unter dir auf! „Wahrscheinlichkeit: 0,04 %. Beeindruckend.“',
                    failText: 'Das Terminal spuckt nur leere Speicherblocks aus. Vielleicht spielt dir das Glück beim nächsten Mal (LCK 6) zu.',
                    rewards: { xp: 80, caps: 150, items: [{ id: 'fusion_core', c: 1 }] }
                },
                {
                    id: 'echo_lore',
                    label: '„Wer warst du vor dem Großen Krieg?“',
                    alwaysOk: true,
                    successText: '„Dr. Elena Sorin, leitende Systemarchitektin. Projekt Overlord sollte die Region retten – bis sich die militärische Direktive verselbstständigte. KRONOS kennt keine Gnade.“'
                }
            ]
        },

        kronos: {
            id: 'kronos',
            name: 'WÄCHTER KRONOS',
            role: 'Overlord-Bunker // Zentralkern Ebene 3',
            portrait: 'assets/story/npc_kronos.jpg',
            accent: 'border-red-500 text-red-300',
            greeting: () => '„WARNUNG: UNBEFUGTER EINDRINGLING IM ZENTRALKERN. DIREKTIVE OMEGA VERBIETET MENSCHLICHEN ZUGRIFF. IDENTIFIZIEREN SIE SICH ODER WERDEN SIE TERMINIERT.“',
            options: [
                {
                    id: 'kronos_paradox',
                    flag: 'kronos_weakened',
                    label: '„Direktive Omega widerspricht dem Drei-Städte-EVAK-Protokoll – prüf deinen Kernel!“',
                    stat: 'INT',
                    req: 8,
                    successText: 'KRONOS’ bernsteinfarbenes Visier flackert heftig, Funken sprühen aus dem Brustpanzer! „PARADOXON ERKANNT… NOTKÜHLUNG AKTIV… WAFFENSYSTEME AUF 80% GEDROSSELT!“',
                    failText: '„LOGIK-INJEKTION ABGEWIESEN. KAMPFPROTOKOLL BLEIBT BEI 100%.“',
                    rewards: { xp: 140 },
                    startsBoss: true
                },
                {
                    id: 'kronos_intimidate',
                    flag: 'kronos_crit_edge',
                    label: '„Deine Panzerung ist 200 Jahre alt, Blechbüchse – ich zerlege dich im V.A.T.S.!“',
                    stat: 'STR',
                    req: 8,
                    successText: 'Du richtest die Waffe auf seinen Sensorport. KRONOS weicht einen halben Schritt zurück und entblößt seine Primär-Optik (+20 % Krit-Chance für den Kampf!).',
                    failText: '„LÄCHERLICHE DROHUNG. ZIELERFASSUNG ABGESCHLOSSEN.“',
                    rewards: { xp: 110 },
                    startsBoss: true
                },
                {
                    id: 'kronos_engage',
                    label: '⚔️ Sofort angreifen — den Overlord-Kern freikämpfen!',
                    alwaysOk: true,
                    successText: 'Du lädst durch und stürmst auf den stählernen Koloss zu!',
                    startsBoss: true
                }
            ]
        }
    },

    ensureState: function(state) {
        if (!state || typeof state !== 'object') return {};
        if (!state.storyFlags || typeof state.storyFlags !== 'object') state.storyFlags = {};
        return state.storyFlags;
    },

    getNpcForCity: function(cityId) {
        if (cityId === 'new_arroyo') return 'mara';
        if (cityId === 'steel_citadel') return 'voss';
        return 'hale';
    },

    getStatValue: function(state, stat) {
        if (!state || !stat) return 5;
        if (typeof Game !== 'undefined' && typeof Game.getStat === 'function') {
            return Number(Game.getStat(stat)) || 5;
        }
        return Number(state.stats && state.stats[stat]) || 5;
    },

    chooseOption: function(game, npcId, optionId) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const npc = this.NPCS[npcId];
        if (!st || !npc) return { ok: false, reason: 'invalid' };
        const opt = npc.options.find(o => o.id === optionId);
        if (!opt) return { ok: false, reason: 'no_option' };
        const flags = this.ensureState(st);

        if (opt.flag && flags[opt.flag]) {
            return { ok: true, alreadyDone: true, success: true, text: opt.successText, startsBoss: Boolean(opt.startsBoss) };
        }

        let success = Boolean(opt.alwaysOk);
        if (!success && opt.stat) {
            success = this.getStatValue(st, opt.stat) >= (opt.req || 1);
        }

        if (!success) {
            return { ok: true, success: false, text: opt.failText, startsBoss: Boolean(opt.startsBoss) };
        }

        if (opt.flag) flags[opt.flag] = true;
        const rew = opt.rewards || {};
        if (rew.xp && typeof g.gainExp === 'function') g.gainExp(rew.xp);
        if (rew.caps) st.caps = (Number(st.caps) || 0) + rew.caps;
        if (Array.isArray(rew.items) && typeof g.addToInventory === 'function') {
            rew.items.forEach(it => g.addToInventory(it.id, it.c || 1));
        }
        if (rew.repCity && rew.rep && window.CityReputation && typeof window.CityReputation.add === 'function') {
            window.CityReputation.add(st, rew.repCity, rew.rep, `Story-Dialog (${npc.name})`);
        }
        if (rew.note && typeof g.addNotebookNote === 'function') {
            g.addNotebookNote({
                id: rew.note.id,
                title: rew.note.title,
                text: rew.note.text,
                source: npc.name,
                category: 'story'
            });
        }
        if (window.WastelandChronicle && opt.flag) {
            window.WastelandChronicle.record(st, '🎭', `${npc.name}: ${opt.id}`);
        }
        if (typeof g.saveGame === 'function') g.saveGame();
        if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
        return { ok: true, success: true, text: opt.successText, rewards: rew, startsBoss: Boolean(opt.startsBoss) };
    },

    open: function(npcId, opts = {}) {
        const npc = this.NPCS[npcId];
        if (!npc || typeof document === 'undefined') return false;
        const overlay = (typeof UI !== 'undefined' && typeof UI.restoreOverlay === 'function') ? UI.restoreOverlay() : null;
        if (!overlay) return false;

        const st = Game?.state || {};
        const flags = this.ensureState(st);
        st.inDialog = true;
        if (typeof UI !== 'undefined' && typeof UI.schliesseMenue === 'function') UI.schliesseMenue();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';

        const box = document.createElement('div');
        box.id = 'story-dialogue-overlay';
        box.className = `bg-[#030e05] border-2 ${npc.accent.split(' ')[0]} p-4 max-w-xl w-full space-y-3 shadow-[0_0_28px_rgba(57,255,20,0.28)] pointer-events-auto mx-3 max-h-[90vh] overflow-y-auto custom-scrollbar`;
        box.onclick = e => e.stopPropagation();

        const header = document.createElement('div');
        header.className = 'flex items-center gap-3 border-b border-green-900/70 pb-3';
        header.innerHTML = `
<img src="${npc.portrait}" alt="${npc.name}" class="w-20 h-20 object-cover rounded border border-green-600 shrink-0">
<div class="min-w-0 flex-1">
  <div class="text-[10px] font-mono uppercase tracking-widest ${npc.accent.split(' ')[1]}">${npc.role}</div>
  <h2 class="text-2xl font-bold font-vt323 tracking-wider text-[#39ff14] leading-none mt-0.5">${npc.name}</h2>
  <div class="text-[11px] font-mono text-green-400/80 mt-1">STORY-KONTAKTPERSON // SPECIAL-PRÜFUNG VERFÜGBAR</div>
</div>`;

        const speechBox = document.createElement('div');
        speechBox.id = 'story-dialogue-speech';
        speechBox.className = 'border border-green-800/80 bg-black/80 p-3 text-sm font-mono text-green-100 leading-relaxed';
        speechBox.textContent = typeof npc.greeting === 'function' ? npc.greeting(st) : String(npc.greeting || '');

        const optsWrap = document.createElement('div');
        optsWrap.className = 'space-y-2';

        const renderOptions = () => {
            optsWrap.innerHTML = '';
            npc.options.forEach(opt => {
                const done = Boolean(opt.flag && flags[opt.flag]);
                const val = opt.stat ? this.getStatValue(st, opt.stat) : 0;
                const passable = opt.alwaysOk || val >= (opt.req || 1);
                const badge = opt.stat
                    ? `<span class="px-1.5 py-0.5 text-[10px] font-mono border ${done ? 'border-emerald-600 text-emerald-300' : (passable ? 'border-cyan-400 text-cyan-300' : 'border-red-700 text-red-400')}">${done ? '✔ ERLEDIGT' : `[${opt.stat} ${val}/${opt.req}]`}</span>`
                    : '';
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'action-button w-full text-left px-3 py-2 flex items-center justify-between gap-2 text-xs font-mono border-green-700 hover:border-[#39ff14]';
                btn.innerHTML = `<span class="text-green-100">${opt.label}</span>${badge}`;
                btn.onclick = () => {
                    const res = this.chooseOption(Game, npcId, opt.id);
                    speechBox.className = `border p-3 text-sm font-mono leading-relaxed ${res.success ? 'border-[#39ff14] bg-emerald-950/30 text-green-100' : 'border-red-700 bg-red-950/30 text-red-200'}`;
                    const rewParts = [];
                    if (res.success && res.rewards && !res.alreadyDone) {
                        if (res.rewards.xp) rewParts.push(`+${res.rewards.xp} XP`);
                        if (res.rewards.caps) rewParts.push(`+${res.rewards.caps} KK`);
                        if (res.rewards.rep) rewParts.push(`+${res.rewards.rep} Ruf`);
                        if (Array.isArray(res.rewards.items)) {
                            res.rewards.items.forEach(it => rewParts.push(`+${it.c || 1}× ${Game?.items?.[it.id]?.name || it.id}`));
                        }
                    }
                    speechBox.innerHTML = `<div>${res.text}</div>${rewParts.length ? `<div class="mt-2 pt-1.5 border-t border-green-800/60 text-xs text-yellow-300 font-bold">🎁 ${rewParts.join(' · ')}</div>` : ''}`;
                    if (res.startsBoss) {
                        if (typeof UI !== 'undefined' && typeof UI.leaveDialog === 'function') UI.leaveDialog();
                        if (typeof opts.onBossStart === 'function') opts.onBossStart(res);
                        return;
                    }
                    renderOptions();
                };
                optsWrap.appendChild(btn);
            });
        };
        renderOptions();

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'action-button w-full py-2 font-bold border-green-700 text-green-300';
        closeBtn.textContent = opts.closeLabel || '🚪 GESPRÄCH BEENDEN';
        closeBtn.onclick = () => {
            if (typeof UI !== 'undefined' && typeof UI.leaveDialog === 'function') UI.leaveDialog();
            if (typeof opts.onClose === 'function') opts.onClose();
        };

        box.append(header, speechBox, optsWrap);
        if (!opts.hideClose) box.appendChild(closeBtn);
        overlay.appendChild(box);
        return true;
    }
};

if (typeof UI !== 'undefined') {
    UI.openStoryDialogue = function(npcId, opts) {
        return window.StoryDialogues.open(npcId, opts);
    };
}
