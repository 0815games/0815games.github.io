import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

test('Block 1: Lokale VT323-Fonts sind gebündelt, Offline-HTML verzichtet auf Google Fonts und SW cached WOFF2', () => {
    for (const file of ['vt323-latin-400-normal.woff2', 'vt323-latin-ext-400-normal.woff2']) {
        assert.equal(existsSync(join(ROOT, 'shell', 'fonts', file)), true, `shell/fonts/${file} fehlt`);
        assert.equal(existsSync(join(ROOT, 'fonts', file)), true, `fonts/${file} fehlt nach Build`);
    }

    const css = readFileSync(join(ROOT, 'style.css'), 'utf8');
    assert.match(css, /@font-face\s*\{[^}]*font-family:\s*'VT323'[^}]*fonts\/vt323-latin-400-normal\.woff2/s);
    assert.match(css, /@font-face\s*\{[^}]*font-family:\s*'VT323'[^}]*fonts\/vt323-latin-ext-400-normal\.woff2/s);

    const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
    const adminHtml = readFileSync(join(ROOT, 'admin.html'), 'utf8');
    assert.equal(indexHtml.includes('fonts.googleapis.com'), false, 'index.html darf kein Google-Fonts-CDN laden');
    assert.equal(adminHtml.includes('fonts.googleapis.com'), false, 'admin.html darf kein Google-Fonts-CDN laden');

    const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
    assert.equal(sw.includes('./fonts/vt323-latin-400-normal.woff2'), true);
    assert.equal(sw.includes('./fonts/vt323-latin-ext-400-normal.woff2'), true);
});

test('Block 1: UI.update nutzt Dirty-Checking und Ghost-Town-Sync läuft ohne 1s-Poller', () => {
    const { window: win } = loadBundle(join(ROOT, 'app.js'));
    const doc = win.document;

    doc.body.innerHTML = `
        <div id="header-char-info"></div>
        <span id="val-name"></span>
        <span id="val-lvl"></span>
        <span id="val-hp"></span>
        <div id="bar-hp"></div>
        <div id="bar-rads"></div>
        <span><span id="val-xp"></span>% XP</span>
        <div id="bar-exp-top"></div>
        <span id="val-caps"></span>
        <span title=""><span id="val-ammo"></span></span>
        <div id="val-sector-display"></div>
    `;
    win.UI.els = {
        name: doc.getElementById('val-name'),
        lvl: doc.getElementById('val-lvl'),
        xpTxt: doc.getElementById('val-xp'),
        expBarTop: doc.getElementById('bar-exp-top'),
        caps: doc.getElementById('val-caps'),
        ammo: doc.getElementById('val-ammo'),
        hpBar: doc.getElementById('bar-hp'),
        headerCharInfo: doc.getElementById('header-char-info')
    };

    win.Game.state = {
        playerName: 'Vault-Runner',
        lvl: 3,
        hp: 80,
        maxHp: 100,
        rads: 0,
        xp: 40,
        caps: 120,
        statPoints: 0,
        perkPoints: 0,
        view: 'map',
        zone: 'Ödland',
        sector: { x: 4, y: 4 },
        player: { x: 10, y: 10 },
        currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
        inventory: [],
        equip: { weapon: null, body: null },
        activeQuests: [],
        quests: []
    };

    win.UI.update(true);
    assert.equal(doc.getElementById('val-caps').textContent, '120');

    // Simuliere ungeaenderten Zustand: DOM wird bei erneutem Tick nicht ueberpinselt
    doc.getElementById('val-caps').textContent = 'CACHE-MARKER';
    win.UI.update();
    assert.equal(doc.getElementById('val-caps').textContent, 'CACHE-MARKER', 'Identische HUD-Signatur soll DOM-Updates überspringen');

    // Zustandsaenderung erzwingt sofortiges Update
    win.Game.state.caps = 135;
    win.UI.update();
    assert.equal(doc.getElementById('val-caps').textContent, '135');

    // Event-gesteuerter Ghost-Town-Sync ohne globalen 1s-Observer
    assert.equal(win.ghostTownObserverInit, undefined);
    win.UI.startGhostTownEffects = () => { win.UI._ghostTownActive = true; };
    win.UI.stopGhostTownEffects = () => { win.UI._ghostTownActive = false; };
    win.Game.state.zone = 'Geisterstadt';
    win.UI.update();
    assert.equal(win.UI._ghostTownActive, true);
    win.Game.state.zone = 'Ödland';
    win.UI.update();
    assert.equal(win.UI._ghostTownActive, false);
});
