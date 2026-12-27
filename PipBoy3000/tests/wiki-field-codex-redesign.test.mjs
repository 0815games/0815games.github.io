import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupCodexDom() {
    const { window: w, dom } = loadBundle(join(ROOT, 'app.js'));

    const wikiTpl = fs.readFileSync(join(ROOT, 'templates', 'wiki.html'), 'utf8');
    w.document.body.innerHTML = `<div id="main-content"><div id="view-container">${wikiTpl}</div></div>`;

    w.Game.state = {
        name: 'Vault-Tester',
        lvl: 6,
        caps: 420,
        pos: { x: 14, y: 22 },
        stats: { STR: 6, PER: 8, END: 5, CHA: 5, INT: 7, AGI: 6, LUC: 5 },
        equip: { weapon: { id: 'pistol10', name: '10mm Pistole' } },
        perks: { gunslinger: 1, wasteland_chef: 2 },
        inventory: [
            { id: 'steel', count: 10 },
            { id: 'screws', count: 10 },
            { id: 'adhesive', count: 10 },
            { id: 'scrap', count: 20 },
            { id: 'cloth', count: 10 },
            { id: 'radroach_meat', count: 3 },
            { id: 'purified_water', count: 2 }
        ],
        knownRecipes: ['craft_pistol10'],
        discoveredLocs: ['Rusty Springs'],
        slainMonsters: { radRoach: 5, moleRat: 2 },
        completedQuests: ['q_start'],
        campLevel: 2
    };

    return { dom, w };
}

test('Wiki Field Codex: Telemetry-Strip, Mastery-Pill, V.A.T.S.-Simulator, Koch-Prognose & 9-Biom-Atlas', () => {
    const { w } = setupCodexDom();
    w.UI.renderWiki('manual');

    const telemetry = w.document.getElementById('wiki-telemetry-strip');
    const masteryPill = w.document.getElementById('wiki-mastery-pill');
    assert.ok(telemetry && telemetry.textContent.includes('Vault-Tester'), 'Telemetry zeigt Charakternamen');
    assert.ok(telemetry.textContent.includes('420 KK'), 'Telemetry zeigt Kronkorken');
    assert.ok(masteryPill && /KODEX \d+%/.test(masteryPill.textContent), 'Mastery-Pill zeigt Prozentwert');

    // 6-Pillar Live Hub bleibt intakt
    const jumpCards = w.document.querySelectorAll('.wiki-live-dashboard [data-wiki-jump-cat]');
    assert.equal(jumpCards.length, 6);

    // V.A.T.S.-Rechner live testen
    const simOut = w.document.getElementById('codex-sim-output');
    const simZone = w.document.getElementById('codex-sim-zone');
    assert.ok(simOut && simOut.textContent.includes('TREFFERCHANCE'), 'V.A.T.S.-Simulator initial gerendert');
    const beforeTxt = simOut.textContent;
    simZone.value = 'head';
    simZone.dispatchEvent(new w.Event('change'));
    assert.notEqual(simOut.textContent, beforeTxt, 'Zonenwechsel aktualisiert V.A.T.S.-Prognose sofort');

    // Koch-Prognose Tab testen
    const cookBtn = w.document.querySelector('[data-codex-tool="cook"]');
    cookBtn.click();
    const cookPanel = w.document.querySelector('[data-codex-panel="cook"]');
    assert.equal(cookPanel.classList.contains('hidden'), false);
    assert.ok(cookPanel.textContent.includes('Schmor-Risiko') && cookPanel.textContent.includes('STERNEKOCH 2/3'));

    // 9-Biom- & Sub-Rail-Atlas testen
    const atlasBtn = w.document.querySelector('[data-codex-tool="atlas"]');
    atlasBtn.click();
    const atlasPanel = w.document.querySelector('[data-codex-panel="atlas"]');
    assert.equal(atlasPanel.classList.contains('hidden'), false);
    assert.ok(atlasPanel.textContent.includes('Verglaste Krater-Zone'), '9. Biom Krater-Zone vorhanden');
    assert.ok(atlasPanel.textContent.includes('Überflutetes Industrie-Tal'), '9. Biom Industrie-Tal vorhanden');
    assert.ok(atlasPanel.textContent.includes('Vault 22') && atlasPanel.textContent.includes('Vault 00'), 'Sub-Rail Vaults vorhanden');
});

test('Wiki Field Codex: Item-Vergleichswaage, Crafting BEREIT-Filter & Akten-Codex Checkliste', () => {
    const { w } = setupCodexDom();

    // Items Vergleichs-Dock
    w.UI.renderWiki('items');
    const compareBtns = w.document.querySelectorAll('.wiki-compare-btn');
    assert.ok(compareBtns.length >= 2, 'Vergleichs-Buttons auf Waffen/Rüstungen vorhanden');
    compareBtns[0].click();
    compareBtns[1].click();
    const dock = w.document.getElementById('wiki-compare-dock');
    assert.equal(dock.classList.contains('hidden'), false, 'Vergleichs-Dock öffnet nach Klick');
    assert.ok(dock.textContent.includes('AUSRÜSTUNGS-VERGLEICH (2/2)'));
    w.document.getElementById('wiki-compare-clear').click();
    assert.equal(dock.classList.contains('hidden'), true, 'Leeren schließt Vergleichs-Dock');

    // Crafting BEREIT-Filter
    w.UI.renderWiki('crafting');
    const craftableBtn = w.document.querySelector('[data-crafting-filter="craftable"]');
    assert.ok(craftableBtn && craftableBtn.textContent.includes('BEREIT'));
    craftableBtn.click();
    const visibleRecipes = Array.from(w.document.querySelectorAll('[data-wiki-recipe]'))
        .filter(el => !el.classList.contains('hidden'));
    assert.ok(visibleRecipes.every(el => el.dataset.canBuild === '1'), 'BEREIT-Filter zeigt nur sofort herstellbare Rezepte');

    // Akten-Codex (Handbuch Interaktion)
    const box = w.document.createElement('div');
    box.innerHTML = `
        <h2 class="handbuch-kapitel-titel">1. Kampf &amp; V.A.T.S.</h2><p>Kampf-Text</p>
        <h2 class="handbuch-kapitel-titel">2. Basis &amp; Werkbank</h2><p>Basis-Text</p>
        <h2 class="handbuch-kapitel-titel">3. Welt &amp; Biome</h2><p>Welt-Text</p>
    `;
    w.UI.aktiviereHandbuchInteraktion(box);
    assert.equal(box.querySelectorAll('.handbuch-kapitel').length, 3);
    assert.ok(box.textContent.includes('AKTE 01') && box.textContent.includes('0/3 STUDIERT'));

    // Studiert-Toggle + Persistenz
    const firstReadBtn = box.querySelector('.handbuch-kapitel summary button');
    firstReadBtn.click();
    assert.ok(box.querySelector('.handbuch-leitstand').textContent.includes('1/3 STUDIERT'));
    assert.ok(w.localStorage.getItem('pipboy_manual_read_v1')?.includes('akte_1'));

    // Topic-Filter
    const worldTopicBtn = box.querySelector('[data-handbuch-topic="world"]');
    worldTopicBtn.click();
    const visibleDocs = Array.from(box.querySelectorAll('.handbuch-kapitel')).filter(d => !d.classList.contains('hidden'));
    assert.equal(visibleDocs.length, 1);
    assert.ok(visibleDocs[0].textContent.includes('Welt'));
});
