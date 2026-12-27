// Lazy-Chunk-Loader & Async-Stubs für ausgelagerte UI-Module (`views_town.js`,
// `views_combat.js`, `views_social.js`, `wiki.js`). Hält das Initial-Bundle
// `app.js` schlank (< 1600 kB) und lädt bei Bedarf automatisch nach.

(() => {
const CHUNK_SPECS = {
    town: { file: 'views_town.js', flag: 'TownViewsLoaded' },
    combat: { file: 'views_combat.js', flag: 'CombatViewsLoaded' },
    social: { file: 'views_social.js', flag: 'SocialViewsLoaded' },
    wiki: { file: 'wiki.js', flag: 'WikiRenderLoaded' }
};

function isChunkLoaded(key) {
    const spec = CHUNK_SPECS[key];
    if (!spec || typeof window === 'undefined') return false;
    if (key === 'wiki') return Boolean(window.WikiRenderLoaded && window.WikiRegistry);
    return Boolean(window[spec.flag]);
}

function loadChunkScript(key) {
    const spec = CHUNK_SPECS[key];
    if (!spec) return Promise.resolve(false);
    if (isChunkLoaded(key)) return Promise.resolve(true);

    if (typeof window !== 'undefined') {
        window._chunkPromises = window._chunkPromises || {};
        if (window._chunkPromises[key]) return window._chunkPromises[key];
    }
    if (typeof document === 'undefined' || !document.head) {
        return Promise.resolve(false);
    }

    const build = (document.querySelector('meta[name="pipboy-build"]') || {}).content || '';
    const src = spec.file + (build ? '?v=' + encodeURIComponent(build) : '');
    const promise = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        let settled = false;
        const finish = (ok) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            if (!ok) {
                try { s.remove(); } catch (_) {}
                if (typeof window !== 'undefined' && window._chunkPromises) {
                    window._chunkPromises[key] = null;
                }
            }
            resolve(ok);
        };
        const timer = setTimeout(() => finish(false), 15000);
        if (typeof timer?.unref === 'function') timer.unref();
        s.onload = () => finish(isChunkLoaded(key));
        s.onerror = () => finish(false);
        document.head.appendChild(s);
    });

    if (typeof window !== 'undefined') {
        window._chunkPromises[key] = promise;
        if (key === 'wiki') window._wikiChunkPromise = promise;
    }
    return promise;
}

function makeChunkStub(key, methodName, { loadingTargetId = null, loadingLabel = '' } = {}) {
    const fn = function(...args) {
        if (isChunkLoaded(key) && UI[methodName] && !UI[methodName]._isChunkStub) {
            return UI[methodName].apply(this, args);
        }
        if (loadingTargetId && typeof document !== 'undefined') {
            const el = document.getElementById(loadingTargetId);
            if (el && loadingLabel) {
                el.innerHTML = `<div class="p-4 text-center text-[#39ff14] font-mono text-sm animate-pulse">${loadingLabel}</div>`;
            }
        }
        return loadChunkScript(key).then((ok) => {
            if (ok && UI[methodName] && !UI[methodName]._isChunkStub) {
                return UI[methodName].apply(UI, args);
            }
            if (loadingTargetId && typeof document !== 'undefined') {
                const el = document.getElementById(loadingTargetId);
                if (el) {
                    el.innerHTML = '<div class="p-4 text-center text-red-400 font-mono text-sm">Modul konnte nicht geladen werden.</div>';
                }
            }
            return false;
        });
    };
    fn._isChunkStub = true;
    return fn;
}

if (typeof window !== 'undefined') {
    if (!window.Tutorial) {
        window.Tutorial = {
            offen: false,
            aktionLaeuft: false,
            ausblenden: function() { this.offen = false; },
            pruefen: function() {}
        };
    }
    if (!window.CoopTutorial) {
        window.CoopTutorial = {
            isOpen: function() { return false; },
            close: function() {}
        };
    }
}

Object.assign(UI, {
    loadChunk: loadChunkScript,
    loadTownChunk: function() { return loadChunkScript('town'); },
    loadCombatChunk: function() { return loadChunkScript('combat'); },
    loadSocialChunk: function() { return loadChunkScript('social'); },
    loadWikiChunk: function() { return loadChunkScript('wiki'); },

    hasMinigame: function(type) {
        return typeof MiniGames !== 'undefined' && !!MiniGames[type];
    },

    // views_town.js
    renderCity: makeChunkStub('town', 'renderCity'),
    renderShop: makeChunkStub('town', 'renderShop'),
    renderShopBuy: makeChunkStub('town', 'renderShopBuy'),
    renderClinic: makeChunkStub('town', 'renderClinic'),
    renderCrafting: makeChunkStub('town', 'renderCrafting'),
    renderCamp: makeChunkStub('town', 'renderCamp'),
    renderCampCooking: makeChunkStub('town', 'renderCampCooking'),
    openCaravanTrader: makeChunkStub('town', 'openCaravanTrader'),
    renderGhostCity: makeChunkStub('town', 'renderGhostCity'),
    renderTownSquare: makeChunkStub('town', 'renderTownSquare'),
    renderCaravanTravel: makeChunkStub('town', 'renderCaravanTravel'),
    renderCitadelArena: makeChunkStub('town', 'renderCitadelArena'),
    openWastelandArena: makeChunkStub('town', 'openWastelandArena'),
    renderCompanions: makeChunkStub('town', 'renderCompanions'),
    renderBountyBoard: makeChunkStub('town', 'renderBountyBoard'),

    // views_combat.js (V.A.T.S.-Combat-UI, Minispiele & Tutorials)
    renderCombat: makeChunkStub('combat', 'renderCombat'),
    renderVatsTargets: makeChunkStub('combat', 'renderVatsTargets'),
    updateVatsTargetInspector: makeChunkStub('combat', 'updateVatsTargetInspector'),
    resolveWeaponVfxKind: function(weapon) {
        if (!weapon) return 'gun';
        const id = String(weapon.id || '').toLowerCase();
        if (id.includes('emp')) return 'emp';
        if (weapon.type === 'grenade' || id.includes('grenade')) return 'blast';
        if (id.includes('plasma') || id.includes('alien')) return 'plasma';
        if (id.includes('laser')) return 'laser';
        if (weapon.type === 'melee' || id.includes('knife') || id.includes('bat') || id.includes('sledge') || id.includes('sword') || id.includes('fist')) return 'melee';
        return 'gun';
    },
    spawnVatsWeaponVfx: makeChunkStub('combat', 'spawnVatsWeaponVfx'),
    syncCombatLogVisibility: makeChunkStub('combat', 'syncCombatLogVisibility'),
    startMinigame: makeChunkStub('combat', 'startMinigame'),
    stopMinigame: makeChunkStub('combat', 'stopMinigame'),
    renderHacking: makeChunkStub('combat', 'renderHacking'),
    renderLockpicking: makeChunkStub('combat', 'renderLockpicking'),
    renderDefusal: makeChunkStub('combat', 'renderDefusal'),
    renderMemory: makeChunkStub('combat', 'renderMemory'),
    renderWiring: makeChunkStub('combat', 'renderWiring'),
    renderSafecracker: makeChunkStub('combat', 'renderSafecracker'),
    renderDice: makeChunkStub('combat', 'renderDice'),
    starteTutorial: makeChunkStub('combat', 'starteTutorial'),
    tutorialNachWarnung: makeChunkStub('combat', 'tutorialNachWarnung'),
    openCoopTutorial: makeChunkStub('combat', 'openCoopTutorial'),
    closeCoopTutorial: makeChunkStub('combat', 'closeCoopTutorial'),

    // views_social.js (Charakter, Weltkarte, Journal, Freunde, Overlays & Szenen)
    renderFullscreenWorldMap: makeChunkStub('social', 'renderFullscreenWorldMap'),
    renderStats: makeChunkStub('social', 'renderStats'),
    renderCharacterSelection: makeChunkStub('social', 'renderCharacterSelection', {
        loadingTargetId: 'char-slots-list',
        loadingLabel: 'LADE CHARAKTER-SLOTS…'
    }),
    syncCharCoopRecoveryBanner: makeChunkStub('social', 'syncCharCoopRecoveryBanner'),
    aktualisiereCharPunkte: makeChunkStub('social', 'aktualisiereCharPunkte'),
    openEquipMenu: makeChunkStub('social', 'openEquipMenu'),
    openBackpackManager: makeChunkStub('social', 'openBackpackManager'),
    showItemConfirm: makeChunkStub('social', 'showItemConfirm'),
    showEquippedDialog: makeChunkStub('social', 'showEquippedDialog'),
    renderQuests: makeChunkStub('social', 'renderQuests'),
    starteTutorialAusWiki: makeChunkStub('social', 'starteTutorialAusWiki'),
    updateQuestTracker: makeChunkStub('social', 'updateQuestTracker'),
    renderFriends: makeChunkStub('social', 'renderFriends'),
    startSocialNotice: makeChunkStub('social', 'startSocialNotice'),
    stopSocialNotice: makeChunkStub('social', 'stopSocialNotice'),
    refreshSocialNoticeNow: makeChunkStub('social', 'refreshSocialNoticeNow'),
    stopFriendsRefresh: makeChunkStub('social', 'stopFriendsRefresh'),
    syncGhostTownState: makeChunkStub('social', 'syncGhostTownState'),
    showIntroStory: makeChunkStub('social', 'showIntroStory'),
    showPermadeathWarning: makeChunkStub('social', 'showPermadeathWarning'),
    showLevelUp: makeChunkStub('social', 'showLevelUp'),
    flushPendingLevelUp: makeChunkStub('social', 'flushPendingLevelUp'),
    showQuestComplete: makeChunkStub('social', 'showQuestComplete'),
    showGameOver: makeChunkStub('social', 'showGameOver'),
    showDeathOverlay: makeChunkStub('social', 'showDeathOverlay'),
    showInfoDialog: makeChunkStub('social', 'showInfoDialog'),
    showOverlordEntrance: makeChunkStub('social', 'showOverlordEntrance'),
    showOverlordEndingChoice: makeChunkStub('social', 'showOverlordEndingChoice'),
    showOverlordEpilogue: makeChunkStub('social', 'showOverlordEpilogue'),
    playStoryCutscene: makeChunkStub('social', 'playStoryCutscene'),
    openStoryCinemaArchive: makeChunkStub('social', 'openStoryCinemaArchive'),
    openStoryDialogue: makeChunkStub('social', 'openStoryDialogue'),
    showWastelandEvent: makeChunkStub('social', 'showWastelandEvent'),
    showDungeonLocked: makeChunkStub('social', 'showDungeonLocked'),
    showDungeonVictory: makeChunkStub('social', 'showDungeonVictory'),
    showDungeonWarning: makeChunkStub('social', 'showDungeonWarning'),
    showWandererEncounter: makeChunkStub('social', 'showWandererEncounter'),
    showWaterSource: makeChunkStub('social', 'showWaterSource'),
    enterVault: makeChunkStub('social', 'enterVault'),
    enterCityCinematic: makeChunkStub('social', 'enterCityCinematic'),
    _cancelVaultCinematic: makeChunkStub('social', '_cancelVaultCinematic'),
    _cancelCityCinematic: makeChunkStub('social', '_cancelCityCinematic'),
    ladeHandbuch: makeChunkStub('social', 'ladeHandbuch'),
    showManualOverlay: makeChunkStub('social', 'showManualOverlay'),
    showHighscoreBoard: makeChunkStub('social', 'showHighscoreBoard'),

    // wiki.js
    renderWiki: makeChunkStub('wiki', 'renderWiki', {
        loadingTargetId: 'wiki-content',
        loadingLabel: 'LADE ÖDLAND-HANDBUCH…'
    })
});
})();
