// Pip-Boy 3003 — Monat 2: Taktische 3D-Kamera-Presets, Gewitter-/Radsturm-Blitze & Camp-Schutzkuppel

export const CAMERA_PRESETS = Object.freeze({
    iso: Object.freeze({
        id: 'iso',
        label: 'ISO',
        title: 'Isometrische Standard-Kamera',
        pitch: 0.78,
        distance: 18,
        targetLift: 0.35,
        followYaw: false
    }),
    chase: Object.freeze({
        id: 'chase',
        label: 'FOLGE',
        title: 'Nahe Verfolger-Kamera hinter dem Charakter',
        pitch: 0.44,
        distance: 10.5,
        targetLift: 0.58,
        followYaw: true
    }),
    top: Object.freeze({
        id: 'top',
        label: 'TAKTIK',
        title: 'Hohe Taktik-Übersicht über den Sektor',
        pitch: 1.18,
        distance: 23.5,
        targetLift: 0.22,
        followYaw: false
    }),
    fps: Object.freeze({
        id: 'fps',
        label: 'FPS',
        title: 'Ego-Shooter-Ansicht (First-Person)',
        pitch: 0.0,
        distance: 0.01,
        targetLift: 1.38,
        followYaw: false
    })
});

export const CAMERA_PRESET_ORDER = Object.freeze(['iso', 'chase', 'top']);

export function normalizeCameraPreset(id) {
    return Object.prototype.hasOwnProperty.call(CAMERA_PRESETS, id) ? id : 'iso';
}

export function getCameraPresetMeta(id) {
    return CAMERA_PRESETS[normalizeCameraPreset(id)];
}

export function nextCameraPreset(currentId) {
    const norm = normalizeCameraPreset(currentId);
    const idx = CAMERA_PRESET_ORDER.indexOf(norm);
    return CAMERA_PRESET_ORDER[(idx + 1) % CAMERA_PRESET_ORDER.length];
}

export function shortestAngleDelta(fromRad, toRad) {
    let diff = (Number(toRad) || 0) - (Number(fromRad) || 0);
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
}

export function computeSectorCameraPose({
    preset = 'iso',
    baseYaw = 0,
    basePitch = 0.78,
    baseDistance = 18,
    playerRot = 0,
    manualDragging = false,
    lastManualOrbitMs = 0,
    nowMs = 0,
    wantDialogCam = false,
    dialogBlend = 0,
    dialogYaw = 0
} = {}) {
    const meta = getCameraPresetMeta(preset);
    let yaw = Number(baseYaw) || 0;
    const pitch = Number.isFinite(basePitch) ? basePitch : meta.pitch;
    const distance = Number.isFinite(baseDistance) ? baseDistance : meta.distance;

    const recentlyDragged = manualDragging || (lastManualOrbitMs > 0 && (nowMs - lastManualOrbitMs) < 2600);
    if (meta.followYaw && !wantDialogCam && !recentlyDragged && Number.isFinite(playerRot)) {
        // Spieler schaut nach -playerRot im 3D-Raum; Kamera dahinter positionieren
        const desiredYaw = -playerRot + Math.PI;
        yaw += shortestAngleDelta(yaw, desiredYaw) * 0.08;
    }

    let effPitch = pitch;
    let effDist = distance;
    let effYaw = yaw;
    let targetLift = meta.targetLift;

    if (wantDialogCam || dialogBlend > 0.01) {
        const b = Math.max(0, Math.min(1, Number(dialogBlend) || 0));
        effPitch = pitch + (0.36 - pitch) * b;
        effDist = distance + (4.4 - distance) * b;
        targetLift = meta.targetLift + (0.52 - meta.targetLift) * b;
        if (wantDialogCam) {
            effYaw = yaw + shortestAngleDelta(yaw, dialogYaw) * b * 0.35;
        }
    }

    return {
        preset: meta.id,
        yaw,
        effYaw,
        pitch: effPitch,
        distance: effDist,
        targetLift
    };
}

export function createLightningState() {
    return {
        nextStrikeAt: 0,
        strikeStartAt: 0,
        activeKind: '',
        intensity: 0,
        colorHex: 0xe0f2fe,
        lastThunderAt: 0
    };
}

export function stepWeatherLightning(state, nowMs, weatherKind, isDungeon = false) {
    const st = state || createLightningState();
    const kind = String(weatherKind || 'clear');
    const stormActive = !isDungeon && (kind === 'radstorm' || kind === 'rain');
    if (!stormActive) {
        st.intensity = 0;
        st.activeKind = '';
        st.strikeStartAt = 0;
        return { intensity: 0, colorHex: 0xe0f2fe, peakTrigger: false, shouldPlayThunder: false };
    }

    const colorHex = kind === 'radstorm' ? 0x84cc16 : 0xe0f2fe;
    st.colorHex = colorHex;
    st.activeKind = kind;

    if (!st.nextStrikeAt || st.nextStrikeAt < nowMs - 20000) {
        const initialGap = kind === 'radstorm' ? 3200 : 5200;
        st.nextStrikeAt = nowMs + initialGap;
    }

    let peakTrigger = false;
    let shouldPlayThunder = false;

    if (nowMs >= st.nextStrikeAt && !st.strikeStartAt) {
        st.strikeStartAt = nowMs;
        peakTrigger = true;
        if (!st.lastThunderAt || (nowMs - st.lastThunderAt) >= 4200) {
            st.lastThunderAt = nowMs;
            shouldPlayThunder = true;
        }
        const seedMix = Math.abs(Math.sin(nowMs * 0.0017) * 43758.5453) % 1;
        const baseCooldown = kind === 'radstorm' ? 5400 : 8800;
        const jitter = kind === 'radstorm' ? 3400 : 4800;
        st.nextStrikeAt = nowMs + baseCooldown + Math.round(seedMix * jitter);
    }

    let intensity = 0;
    if (st.strikeStartAt > 0) {
        const elapsed = nowMs - st.strikeStartAt;
        if (elapsed < 0 || elapsed > 520) {
            st.strikeStartAt = 0;
            intensity = 0;
        } else if (elapsed < 95) {
            // Erster heller Hauptblitz
            intensity = 1.0 - (elapsed / 95) * 0.45;
        } else if (elapsed < 170) {
            // Kurze Pause zwischen Doppel-Blitz
            intensity = 0.14;
        } else if (elapsed < 310) {
            // Zweiter Nachblitz
            intensity = 0.82 * (1 - (elapsed - 170) / 140);
        } else {
            // Sanftes Nachglühen
            intensity = Math.max(0, 0.24 * (1 - (elapsed - 310) / 210));
        }
    }

    st.intensity = intensity;
    return {
        intensity,
        colorHex,
        peakTrigger,
        shouldPlayThunder
    };
}

export function computeCampDomeOpacity(darkness = 0, weatherKind = 'clear', timeMs = 0) {
    const darkBoost = Math.max(0, Math.min(1, Number(darkness) || 0)) * 0.14;
    const stormBoost = (weatherKind === 'radstorm' || weatherKind === 'rain' || weatherKind === 'sandstorm') ? 0.09 : 0;
    const pulse = 0.03 * Math.sin((Number(timeMs) || 0) * 0.0032);
    return Math.max(0.06, Math.min(0.32, 0.08 + darkBoost + stormBoost + pulse));
}

function normalizeDeg360(deg) {
    const m = Number(deg) % 360;
    const r = m < 0 ? m + 360 : m;
    return r === 0 ? 0 : r;
}

export function computeCompassHudState({
    cameraYaw = 0,
    sectorX = 0,
    sectorY = 0,
    navTargetX = null,
    navTargetY = null
} = {}) {
    const northDeg = Math.round(normalizeDeg360((-(Number(cameraYaw) || 0) * 180) / Math.PI)) % 360 || 0;
    const hasCoords = navTargetX !== null && navTargetX !== undefined && navTargetY !== null && navTargetY !== undefined
        && sectorX !== null && sectorX !== undefined && sectorY !== null && sectorY !== undefined
        && Number.isFinite(Number(navTargetX)) && Number.isFinite(Number(navTargetY))
        && Number.isFinite(Number(sectorX)) && Number.isFinite(Number(sectorY));
    if (!hasCoords) {
        return { northDeg, hasNavTarget: false, navBearingDeg: 0, navDist: 0 };
    }
    const dx = Number(navTargetX) - Number(sectorX);
    const dy = Number(navTargetY) - Number(sectorY);
    if (dx === 0 && dy === 0) {
        return { northDeg, hasNavTarget: false, navBearingDeg: 0, navDist: 0 };
    }
    // Sektor-Raster: Osten = +dx, Norden = -dy; relative Bildschirmpeilung = Weltpeilung + Kompass-Norden
    const worldBearingDeg = (Math.atan2(dx, -dy) * 180) / Math.PI;
    const navBearingDeg = Math.round(normalizeDeg360(worldBearingDeg + northDeg)) % 360 || 0;
    const navDist = Math.round(Math.hypot(dx, dy) * 10) / 10;
    return {
        northDeg,
        hasNavTarget: true,
        navBearingDeg,
        navDist
    };
}

export function computeCampFlickerIntensity(timeMs = 0, baseIntensity = 2.1, phase = 0) {
    const t = Number(timeMs) || 0;
    const p = Number(phase) || 0;
    const primary = Math.sin(t * 0.017 + p) * 0.28;
    const secondary = Math.sin(t * 0.031 + p * 1.7 + 1.1) * 0.14;
    return Math.max(0.4, Number(baseIntensity) + primary + secondary);
}
