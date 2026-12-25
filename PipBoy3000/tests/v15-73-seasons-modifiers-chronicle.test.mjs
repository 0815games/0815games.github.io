import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = process.cwd();
const APP_PATH = join(ROOT, 'app.js');
const WIKI_PATH = join(ROOT, 'wiki.js');

function setupGame(dom, name, opts = {}) {
    const w = dom.window;
    w.localStorage.clear();
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.saveGame = () => {};
    w.UI.log = () => {};
    w.UI.update = () => {};
    w.UI.showToast = () => {};
    w.UI.toast = () => {};
    w.UI.drawVaultBoy = () => {};
    w.Game.init(null, null, 0, name, opts);
    return w;
}

test('v15.73: Season-Modifikatoren (Radioaktiver Winter, Nur Rohrwaffen, Eiserner Plünderer)', () => {
    const dom = loadBundle(APP_PATH);

    // 1. Radioaktiver Winter: +30% XP, +40% RAD, -1 Sicht im Freien
    const wWinter = setupGame(dom, 'WinterRunner', { hardcoreMode: false, seasonModifier: 'rad_winter' });
    assert.equal(wWinter.Game.state.seasonModifier, 'rad_winter');
    assert.match(wWinter.Game.state.seasonKey, /^\d{4}-\d{2}$/);
    const xpBefore = wWinter.Game.state.xp;
    wWinter.Game.gainExp(50);
    assert.equal(wWinter.Game.state.xp - xpBefore, 65);

    wWinter.Game.state.stats.END = 5;
    wWinter.Game.state.equip.body = null;
    wWinter.Game.state.radRest = 0;
    const doseWinter = wWinter.Game.strahlungsDosis(10, true);
    assert.equal(doseWinter, 14);

    wWinter.Game.state.dungeonLevel = 0;
    wWinter.Game.state.inCity = false;
    wWinter.Game.state.view = 'map';
    wWinter.Game.state.zone = 'Ödland';
    wWinter.Game.state.weather = { kind: 'clear', turnsLeft: 10 };
    const wxFx = wWinter.WorldWeather.getTacticalEffects(wWinter.Game.state);
    assert.equal(wxFx.losRadiusMod, -1);
    assert.match(wxFx.label, /Radioaktiver Winter/);

    // 2. Nur Rohrwaffen: Startet mit Rohrzange statt Springmesser, blockiert Nicht-Rohrwaffen
    const wPipe = setupGame(dom, 'PipeRunner', { hardcoreMode: false, seasonModifier: 'pipe_only' });
    assert.ok(wPipe.Game.state.inventory.some(i => i.id === 'pipe_wrench'));
    assert.ok(!wPipe.Game.state.inventory.some(i => i.id === 'switchblade'));
    wPipe.Game.state.inventory.push({ id: 'pistol_10mm', count: 1 });
    const badIdx = wPipe.Game.state.inventory.findIndex(i => i.id === 'pistol_10mm');
    wPipe.Game.useItem(badIdx);
    assert.equal(wPipe.Game.state.equip.weapon.id, 'fists', 'Nicht-Rohrwaffe darf nicht ausgerüstet werden');

    wPipe.Game.useItem('pipe_pistol');
    assert.equal(wPipe.Game.state.equip.weapon.id, 'pipe_pistol', 'Rohrpistole muss erlaubt sein');
    assert.equal(wPipe.SeasonModifiers.getPipeDmgMult(wPipe.Game.state, 'pipe_pistol'), 1.25);

    // 3. Eiserner Plünderer: -20% Heilung & +15% Loot-Multiplikator
    const wScav = setupGame(dom, 'ScavRunner', { hardcoreMode: false, seasonModifier: 'iron_scavenger' });
    wScav.Game.state.hp = 10;
    wScav.Game.state.maxHp = 100;
    wScav.Game.state.rads = 0;
    wScav.Game.useItem('stimpack');
    assert.equal(wScav.Game.state.hp, 10 + Math.floor(40 * 0.8));
    assert.equal(wScav.SeasonModifiers.getLootMult(wScav.Game.state), 1.15);
});

test('v15.73: Überlebenstage, Run-Chronik & Freunde-Vergleich', () => {
    const dom = loadBundle(APP_PATH);
    const w = setupGame(dom, 'ChronikHeld', { hardcoreMode: true, seasonModifier: 'pipe_only' });
    assert.equal(w.Game.state.daysSurvived, 1);

    // Mitternacht-Übergang erhöht daysSurvived
    w.Game.state.worldMinutes = 23 * 60 + 50;
    w.WorldWeather.tickStep(w.Game.state);
    assert.equal(w.Game.state.daysSurvived, 2);

    // Schlafen im Camp erhöht ebenfalls daysSurvived
    w.Game.state.camp = { level: 1, storage: [], sector: { x: 4, y: 4 } };
    w.Game.restInCamp();
    assert.equal(w.Game.state.daysSurvived, 3);

    // Season-Trophäe schaltet ab 1 Boss frei
    w.Game.state.statsLog = { bossesKilled: 2, dungeonsCleared: 1, vatsCrits: 4, scrapped: 7 };
    w.Game.state.explored = { '4,4': true, '4,5': true, '5,4': true };
    const card = w.WastelandChronicle.formatRunCard(w.Game.state);
    assert.equal(card.bossesKilled, 2);
    assert.equal(card.exploredCount, 3);
    assert.equal(card.daysSurvived, 3);
    assert.equal(card.season.trophyUnlocked, true);
    assert.match(card.summaryLine, /2 Bosse.*3\/100 Sek\..*3 Tage.*ROHR-MEISTER/);

    // Status-Tab zeigt Tage, Season-Badge & Run-Chronik-Button
    w.document.body.innerHTML = '<div id="view-container"></div><div id="friends-run-chronicle-card" hidden></div><div id="friends-message"></div><div id="friends-list"></div><form id="friends-search"><input id="friends-name"/><button type="submit"></button></form>';
    w.UI.renderStats();
    assert.match(w.document.getElementById('char-survival-stats').textContent, /TAGE:3/);
    assert.ok(w.document.getElementById('char-season-badge'));
    assert.ok(w.document.getElementById('btn-copy-run-chronicle'));

    // Freunde-Menü zeigt kompakte Run-Chronik-Karte mit Vergleichs-Button
    w.Game.state.view = 'friends';
    w.Social = {
        zugang: () => ({}),
        liste: async () => ({ friends: [], incoming: [], outgoing: [] }),
        onListe: () => () => {},
    };
    w.UI.renderFriends();
    const friendsCard = w.document.getElementById('friends-run-chronicle-card');
    assert.equal(friendsCard.hidden, false);
    assert.match(friendsCard.textContent, /2 Bosse.*3\/100 Sek\..*3 Tage.*ROHR-MEISTER/);
    assert.match(friendsCard.textContent, /VERGLEICHEN/);
    w.UI.stopFriendsRefresh();
});

test('v15.73: Season-Trophäen im Leaderboard (Network & Vault Legends)', () => {
    const dom = loadBundle(APP_PATH);
    const w = dom.window;
    const wikiCode = readFileSync(WIKI_PATH, 'utf8');
    w.eval(wikiCode);

    const written = {};
    w.Network.active = true;
    w.Network.myId = 'uid-season-1';
    w.Network.auth = { currentUser: { uid: 'uid-season-1' } };
    w.Network.db = {
        ref(path) {
            return {
                update: async (val) => { written[path] = val; },
                set: async (val) => { written[path] = val; },
                remove: async () => {},
            };
        }
    };

    const st = {
        playerName: 'FrostVault',
        lvl: 6,
        xp: 120,
        kills: 18,
        daysSurvived: 4,
        hardcoreMode: false,
        seasonModifier: 'rad_winter',
        seasonKey: '2026-11',
        explored: { '4,4': true, '3,4': true },
        statsLog: { bossesKilled: 1, dungeonsCleared: 1 },
    };
    w.Network.updateHighscore(st);
    const saved = written['leaderboard/FrostVault'];
    assert.ok(saved);
    assert.equal(saved.seasonModifier, 'rad_winter');
    assert.equal(saved.seasonKey, '2026-11');
    assert.equal(saved.seasonTrophy, '❄️ WINTER-TROPHÄE');
    assert.equal(saved.seasonTrophyUnlocked, true);
    assert.equal(saved.daysSurvived, 4);
    assert.equal(saved.exploredCount, 2);

    // Vault Legends zeigt Season-Filter & Trophäe
    const overlay = w.document.createElement('div');
    w.document.body.appendChild(overlay);
    const scores = [
        saved,
        { name: 'NormRunner', lvl: 8, xp: 9000, kills: 30, bossesKilled: 2, daysSurvived: 5, exploredCount: 10, status: 'alive' },
    ];
    w.UI._renderHighscoreBox(scores, overlay);
    const seasonFilter = overlay.querySelector('[data-legend-filter="season"]');
    assert.ok(seasonFilter, 'Vault Legends braucht 🏅 SEASON Filter-Button');
    assert.match(seasonFilter.textContent, /SEASON \(1\)/);
    seasonFilter.click();
    const listText = overlay.querySelector('#highscore-list').textContent;
    assert.match(listText, /FrostVault/);
    assert.match(listText, /WINTER-TROPHÄE/);
    assert.match(listText, /4 Tage/);
    assert.doesNotMatch(listText, /NormRunner/);
});
