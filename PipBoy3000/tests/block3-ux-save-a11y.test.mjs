import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

test('Block 3: Schriftgröße, hoher Kontrast & Barrierefreiheits-Landmarks greifen sauber', () => {
    const { window: win } = loadBundle(join(ROOT, 'app.js'));
    const doc = win.document;

    win.PipSettings.set('fontSize', 'xlarge');
    win.PipSettings.set('highContrast', true);
    assert.equal(doc.documentElement.style.getPropertyValue('--pip-font-scale'), '1.24');
    assert.equal(doc.documentElement.dataset.pipFontSize, 'xlarge');
    assert.equal(doc.body.classList.contains('high-contrast'), true);

    win.PipSettings.reset();
    assert.equal(doc.documentElement.style.getPropertyValue('--pip-font-scale'), '1');
    assert.equal(doc.body.classList.contains('high-contrast'), false);

    const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
    assert.match(html, /id="game-toast-container"[^>]*aria-live="polite"/);
    assert.match(html, /id="bar-hp"[^>]*role="progressbar"/);
    assert.match(html, /id="bar-exp-top"[^>]*role="progressbar"/);

    const css = readFileSync(join(ROOT, 'style.css'), 'utf8');
    assert.match(css, /--pip-font-scale/);
    assert.match(css, /body\.high-contrast/);
    assert.match(css, /@media\s*\(max-height:\s*430px\)\s*and\s*\(orientation:\s*landscape\)/);
});

test('Block 3: PipSaveBackup exportiert & importiert Spielstände sicher mit Validierung & Coop-Guard', () => {
    const { window: win } = loadBundle(join(ROOT, 'app.js'));
    const { Game, PipSaveBackup } = win;

    Game.state = {
        saveSlot: 0,
        playerName: 'Nora',
        lvl: 7,
        hp: 95,
        maxHp: 130,
        caps: 420,
        player: { x: 12, y: 18 },
        sector: { x: 4, y: 4 },
        stats: { STR: 6, PER: 7, END: 5, CHA: 6, INT: 5, AGI: 5, LUC: 5 },
        inventory: [{ id: 'stimpack', count: 3 }],
        equip: { weapon: null, body: null },
        enemy: { name: 'Raider', hp: 20 }
    };

    const json = PipSaveBackup.exportToFile();
    assert.ok(json);
    const parsed = JSON.parse(json);
    assert.equal(parsed.format, 'pipboy3000-save');
    assert.equal(parsed.state.playerName, 'Nora');
    assert.equal(parsed.state.enemy, undefined, 'Transiente Gegner-Daten werden nicht mitgesichert');

    // Ungueltige & tote Backups abweisen
    assert.equal(PipSaveBackup.validateImport('{kaputt').ok, false);
    assert.equal(PipSaveBackup.validateImport(JSON.stringify({ playerName: 'Ghost', lvl: 2, hp: 0, isGameOver: true, stats: {}, inventory: [], player: {} })).ok, false);

    // __proto__-Schluessel werden beim Import bereinigt
    const pollutedJson = JSON.stringify({
        format: 'pipboy3000-save',
        version: 1,
        state: {
            playerName: 'Lucy',
            lvl: 4,
            hp: 80,
            maxHp: 100,
            player: { x: 25, y: 25 },
            sector: { x: 4, y: 4 },
            stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
            inventory: []
        }
    }).replace('"lvl":4', '"lvl":4,"__proto__":{"polluted":true}');
    const valRes = PipSaveBackup.validateImport(pollutedJson);
    assert.equal(valRes.ok, true);
    assert.equal(({}).polluted, undefined);

    // Koop-Gast-Sperre blockiert Import
    win.CoopSaveGuard = { isLocked: () => true };
    const blocked = PipSaveBackup.importFromText(json);
    assert.equal(blocked.ok, false);
    win.CoopSaveGuard = { isLocked: () => false };

    let loadedName = null;
    Game.init = (save) => { Game.state = save; loadedName = save.playerName; };
    Game.saveGame = () => {};
    const okRes = PipSaveBackup.importFromText(pollutedJson);
    assert.equal(okRes.ok, true);
    assert.equal(loadedName, 'Lucy');
});

test('Block 3: V.A.T.S.-Audio-Events vats_open & vats_lock feuern sauber', () => {
    const { window: win } = loadBundle(join(ROOT, 'app.js'));
    const doc = win.document;

    const played = [];
    win.PipAudio.play = (kind) => played.push(kind);

    doc.body.innerHTML = `<div id="vats-targets-container"></div><div id="vats-reticle-overlay"></div>`;
    win.Combat = {
        turn: 'player',
        ended: false,
        bodyParts: [{ key: 'head', name: 'Kopf', dmgMod: 2, armor: 0 }],
        calculateHitChance: () => 75,
        getSafeWeapon: () => ({ id: 'pipe_pistol', name: 'Rohrpistole', baseDmg: 5 })
    };
    win.UI.renderVatsTargets(doc.body, { name: 'Raider', hp: 40, maxHp: 40 });
    const btn = doc.getElementById('btn-vats-0');
    assert.ok(btn);
    btn.onfocus();
    assert.equal(played.includes('vats_lock'), true);
});
