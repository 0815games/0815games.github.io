import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupMobileCombatDom(enemyId = 'deathclaw') {
    const dom = loadBundle(join(ROOT, 'app.js'));
    const w = dom.window;
    const doc = w.document;
    w.localStorage.clear();
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'MobileRunner', { hardcoreMode: false });
    w.Game.saveGame = () => {};
    w.UI.log = () => {};
    w.UI.error = () => {};
    w.UI.toast = () => {};
    w.UI.update = () => {};

    const combatTpl = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    doc.body.innerHTML = `<div id="view-container">${combatTpl}</div>`;
    w.UI.els = { view: doc.getElementById('view-container') };

    const enemy = {
        id: enemyId,
        name: enemyId === 'sentryBot' ? 'Wachbot' : 'Todeskralle',
        hp: 240,
        maxHp: 240,
        level: 7,
        dmg: 18,
        xp: 120
    };
    w.Game.state.view = 'combat';
    w.Game.state.enemy = enemy;
    w.Game.state.inventory = [
        { id: 'stimpack', name: 'Stimpak', count: 3 },
        { id: 'super_stimpack', name: 'Super-Stimpak', count: 1 },
        { id: 'radaway', name: 'RadAway', count: 2 }
    ];
    w.Combat.enemy = enemy;
    w.Combat.turn = 'player';
    w.Combat.ended = false;
    w.Combat.bodyParts = w.VatsSystem.getBodyParts(enemy);
    w.Combat.selectedPart = 0;

    return { dom, w, doc };
}

test('V.A.T.S. Handy-Layout: Callouts sind randsicher verankert und überlappen bei 5-Teile-Gegnern nicht', () => {
    for (const enemyId of ['deathclaw', 'sentryBot', 'raider', 'radScorpion']) {
        const { dom, w, doc } = setupMobileCombatDom(enemyId);
        try {
            w.UI.renderCombat();
            const reticle = doc.getElementById('vats-reticle-overlay');
            const btns = Array.from(reticle.querySelectorAll('[data-vats-node]'));
            assert.ok(btns.length >= 4, `${enemyId} hat mind. 4 Callout-Buttons`);

            // Randsichere Verankerung: links-nahe Buttons nutzen left=2.5%+translate(0,-50%), rechts-nahe right=2.5%
            for (const b of btns) {
                const align = b.getAttribute('data-vats-align');
                assert.ok(['left', 'right', 'center'].includes(align), 'data-vats-align gesetzt');
                if (align === 'left') {
                    assert.equal(b.style.left, '2.5%');
                    assert.equal(b.style.transform, 'translate(0, -50%)');
                } else if (align === 'right') {
                    assert.equal(b.style.right, '2.5%');
                    assert.equal(b.style.transform, 'translate(0, -50%)');
                } else {
                    assert.equal(b.style.transform, 'translate(-50%, -50%)');
                }
            }

            // Gleiche horizontale Seite darf sich vertikal nicht überlappen (>= 14% Abstand)
            const layout = w.UI.resolveVatsNodeLayout(w.Combat.enemy, w.Combat.bodyParts);
            for (let i = 0; i < layout.length; i++) {
                for (let j = i + 1; j < layout.length; j++) {
                    const a = layout[i];
                    const b = layout[j];
                    const zoneA = a.bx <= 32 ? 'L' : (a.bx >= 68 ? 'R' : 'C');
                    const zoneB = b.bx <= 32 ? 'L' : (b.bx >= 68 ? 'R' : 'C');
                    if (zoneA === zoneB) {
                        assert.ok(Math.abs(a.by - b.by) >= 14, `${enemyId}: Callouts ${i}&${j} in Zone ${zoneA} zu nah (dy=${Math.abs(a.by - b.by)})`);
                    }
                }
            }
        } finally {
            dom.window.close();
        }
    }
});

test('V.A.T.S. Handy-Layout: Stimpak vs Super-Stimpak unterscheidbar, Chip-Leiste sichtbar & Mobile-CSS ausgewogen', () => {
    const { dom, w, doc } = setupMobileCombatDom('deathclaw');
    try {
        w.UI.renderCombat();
        const stimIcon = doc.querySelector('[data-tactical-item="stimpack"] .vats-tac-icon')?.textContent;
        const superIcon = doc.querySelector('[data-tactical-item="super_stimpack"] .vats-tac-icon')?.textContent;
        assert.ok(stimIcon && superIcon, 'Icons für Stimpak & Super-Stimpak vorhanden');
        assert.notEqual(stimIcon, superIcon, 'Auf Mobile ohne Textlabels müssen Stimpak & Super-Stimpak unterscheidbare Icons haben');

        const chipStrip = doc.querySelector('#vats-targets-container .vats-chip-strip');
        assert.ok(chipStrip, 'Daumen-Chip-Leiste existiert unter dem Gegnerbild');
        assert.equal(chipStrip.querySelectorAll('[data-vats-chip]').length, w.Combat.bodyParts.length);

        const styleCss = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
        assert.match(styleCss, /@media\s*\(max-width:\s*639px\)[\s\S]*\.vats-monster-frame\s*\{[^}]*width:\s*min\(82vw,\s*31dvh,\s*286px\)/,
            'Handy-Monster-Frame nutzt responsive Stage-Größe statt zu schmales min(56vw,210px)');
        assert.match(styleCss, /@media\s*\(max-width:\s*639px\)[\s\S]*\.vats-chip-strip\s*\{[^}]*display:\s*flex/,
            'Handy-V.A.T.S. zeigt die kompakte Chip-Leiste zum Daumen-Antippen');

        const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
        assert.match(combatHtml, /class="hidden sm:inline">\[ESC\] <\/span>FLUCHT/,
            'Desktop-[ESC]-Hinweis wird auf Smartphones ausgeblendet');
    } finally {
        dom.window.close();
    }
});
