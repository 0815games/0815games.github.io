// Coop 2.0: Taktische Ziel-Pings, Trupp-Synergie & gemeinsame Dungeon-Signale

export const COOP_PING_TYPES = Object.freeze({
    rally:  Object.freeze({ kind: 'rally',  label: 'HIERHIN',  icon: '📍', colorHex: '#22d3ee', color3d: 0x22d3ee }),
    danger: Object.freeze({ kind: 'danger', label: 'GEFAHR',   icon: '⚠️', colorHex: '#ef4444', color3d: 0xef4444 }),
    loot:   Object.freeze({ kind: 'loot',   label: 'BEUTE',    icon: '📦', colorHex: '#facc15', color3d: 0xfacc15 }),
    switch: Object.freeze({ kind: 'switch', label: 'SCHALTER', icon: '🔌', colorHex: '#39ff14', color3d: 0x39ff14 }),
});

export function resolvePingPreset(kindOrLabel) {
    const raw = String(kindOrLabel || 'rally').trim().toLowerCase();
    if (COOP_PING_TYPES[raw]) return COOP_PING_TYPES[raw];
    for (const preset of Object.values(COOP_PING_TYPES)) {
        if (preset.label.toLowerCase() === raw) return preset;
    }
    return COOP_PING_TYPES.rally;
}

export function getTeamSynergyBonus(state, partnerPos) {
    if (!state || !state.player || !partnerPos) {
        return { active: false, distance: Infinity, hitBonusPct: 0, defBonusPct: 0 };
    }
    if (!Number.isInteger(partnerPos.x) || !Number.isInteger(partnerPos.y)) {
        return { active: false, distance: Infinity, hitBonusPct: 0, defBonusPct: 0 };
    }
    if (partnerPos.sector && state.sector) {
        if (Number(partnerPos.sector.x) !== Number(state.sector.x) || Number(partnerPos.sector.y) !== Number(state.sector.y)) {
            return { active: false, distance: Infinity, hitBonusPct: 0, defBonusPct: 0 };
        }
    }
    const dist = Math.abs((state.player.x || 0) - partnerPos.x) + Math.abs((state.player.y || 0) - partnerPos.y);
    const active = dist <= 6;
    return {
        active,
        distance: dist,
        hitBonusPct: active ? 10 : 0,
        defBonusPct: active ? 10 : 0,
    };
}

export function formatPingLog(ping) {
    if (!ping) return '';
    const preset = resolvePingPreset(ping.kind || ping.label);
    return `${preset.icon} Taktik-Ping (${preset.label}) an [${ping.x},${ping.y}]!`;
}

export const COOP_SQUAD_ORDERS = Object.freeze({
    focus:   Object.freeze({ kind: 'focus',   icon: '🎯', label: 'FOKUSFEUER', chatText: '🎯 TRUPP-BEFEHL: Fokusfeuer auf Ziel!' }),
    regroup: Object.freeze({ kind: 'regroup', icon: '🛡️', label: 'SAMMELN',    chatText: '🛡️ TRUPP-BEFEHL: Bei mir sammeln (Synergie)!' }),
    breach:  Object.freeze({ kind: 'breach',  icon: '💥', label: 'STURM',      chatText: '💥 TRUPP-BEFEHL: Vorrücken & angreifen!' }),
});

export function resolveSquadOrder(kind) {
    const k = String(kind || 'focus').trim().toLowerCase();
    return COOP_SQUAD_ORDERS[k] || COOP_SQUAD_ORDERS.focus;
}

const SQUAD_CHALLENGE_POOL = Object.freeze([
    Object.freeze({ id: 'sq_combat', kind: 'combat', title: 'Trupp-Patrouille', desc: 'Gewinnt 2 gemeinsame Kämpfe.', max: 2, xp: 150, caps: 120 }),
    Object.freeze({ id: 'sq_dungeon', kind: 'dungeon', title: 'Trupp-Raubzug', desc: 'Säubert 1 Koop-Dungeon gemeinsam.', max: 1, xp: 200, caps: 160 }),
    Object.freeze({ id: 'sq_tactical', kind: 'tactical', title: 'Perfekte Koordination', desc: 'Setzt 3 Taktik-Pings oder Trupp-Truhen gemeinsam.', max: 3, xp: 130, caps: 100 }),
]);

export function getCoopSquadChallenge(teamId, dateStr) {
    const d = dateStr || new Date().toISOString().slice(0, 10);
    const seedStr = `${teamId || 'coop'}:${d}`;
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
        h ^= seedStr.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    const tmpl = SQUAD_CHALLENGE_POOL[(h >>> 0) % SQUAD_CHALLENGE_POOL.length];
    return { ...tmpl, date: d, progress: 0, completed: false, claimed: false };
}

export function advanceSquadChallenge(challenge, eventKind, amount = 1) {
    if (!challenge || challenge.completed) return { challenge, justCompleted: false };
    const matches = challenge.kind === eventKind ||
        (challenge.kind === 'tactical' && (eventKind === 'ping' || eventKind === 'chest' || eventKind === 'order'));
    if (!matches) return { challenge, justCompleted: false };
    const nextProg = Math.min(challenge.max, (Number(challenge.progress) || 0) + Math.max(1, Number(amount) || 1));
    const completed = nextProg >= challenge.max;
    return {
        challenge: { ...challenge, progress: nextProg, completed },
        justCompleted: completed && !challenge.completed,
    };
}

export function describeTeamCloseReason(closedMeta, {role, partnerName, nowMs, fallback} = {}) {
    const partner = partnerName || (role === 'guest' ? 'Gastgeber' : 'Partner');
    if (closedMeta && typeof closedMeta === 'object') {
        if (closedMeta.leftReason === 'expired' || (Number.isFinite(closedMeta.until) && Number.isFinite(nowMs) && nowMs >= closedMeta.until)) {
            return '⌛ Koop-Sitzung abgelaufen — Heimatstand wiederhergestellt.';
        }
        if (closedMeta.leftBy && closedMeta.host && closedMeta.leftBy === closedMeta.host && role === 'guest') {
            return `⚠️ Gastgeber ${partner} hat die Koop-Sitzung beendet — Heimatstand wiederhergestellt.`;
        }
        if (closedMeta.leftBy && closedMeta.guest && closedMeta.leftBy === closedMeta.guest && role === 'host') {
            return `⚠️ Gast ${partner} hat das Koop-Team verlassen.`;
        }
        if (closedMeta.state === 'left' || closedMeta.state === 'ended') {
            return role === 'guest'
                ? `⚠️ Koop-Sitzung mit ${partner} beendet — Heimatstand wiederhergestellt.`
                : `⚠️ Koop-Sitzung mit ${partner} beendet.`;
        }
    }
    if (typeof fallback === 'string' && /Truppverbindung antwortet nicht|offline|network|timeout/i.test(fallback)) {
        return `🔴 Verbindung zu ${partner} unterbrochen — Heimatstand wird sicher wiederhergestellt.`;
    }
    return fallback || (role === 'guest'
        ? `⚠️ Koop-Verbindung zu ${partner} beendet — Heimatstand wiederhergestellt.`
        : `⚠️ Koop-Verbindung zu ${partner} beendet.`);
}

if (typeof window !== 'undefined') {
    window.CoopTactical = Object.freeze({
        PING_TYPES: COOP_PING_TYPES,
        SQUAD_ORDERS: COOP_SQUAD_ORDERS,
        resolvePingPreset,
        resolveSquadOrder,
        getTeamSynergyBonus,
        formatPingLog,
        getCoopSquadChallenge,
        advanceSquadChallenge,
        describeTeamCloseReason,
    });
}
