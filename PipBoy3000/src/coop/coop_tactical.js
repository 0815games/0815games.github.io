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

if (typeof window !== 'undefined') {
    window.CoopTactical = Object.freeze({
        PING_TYPES: COOP_PING_TYPES,
        resolvePingPreset,
        getTeamSynergyBonus,
        formatPingLog,
    });
}
