import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function makeElement(tag = 'div', id = '') {
    const classes = new Set();
    const attrs = {};
    const listeners = {};
    const children = [];
    const el = {
        tagName: String(tag).toUpperCase(),
        id,
        children,
        style: { cssText: '' },
        dataset: {},
        _innerHTML: '',
        textContent: '',
        parentElement: null,
        hidden: false,
        classList: {
            add: (...c) => c.forEach((x) => x && classes.add(x)),
            remove: (...c) => c.forEach((x) => classes.delete(x)),
            toggle: (x, force) => {
                if (force === true) { classes.add(x); return true; }
                if (force === false) { classes.delete(x); return false; }
                if (classes.has(x)) { classes.delete(x); return false; }
                classes.add(x); return true;
            },
            contains: (x) => classes.has(x)
        },
        set className(val) {
            classes.clear();
            String(val || '').split(/\s+/).filter(Boolean).forEach((x) => classes.add(x));
        },
        get className() {
            return Array.from(classes).join(' ');
        },
        set innerHTML(val) {
            this._innerHTML = String(val || '');
        },
        get innerHTML() {
            return this._innerHTML;
        },
        setAttribute(k, v) { attrs[k] = String(v); },
        getAttribute(k) { return attrs[k] ?? null; },
        appendChild(ch) {
            ch.parentElement = el;
            children.push(ch);
            return ch;
        },
        removeChild(ch) {
            const idx = children.indexOf(ch);
            if (idx >= 0) children.splice(idx, 1);
            ch.parentElement = null;
            return ch;
        },
        remove() {
            if (el.parentElement) el.parentElement.removeChild(el);
        },
        contains(other) {
            let cur = other;
            while (cur) {
                if (cur === el) return true;
                cur = cur.parentElement;
            }
            return false;
        },
        closest() { return null; },
        addEventListener(ev, fn) {
            if (!listeners[ev]) listeners[ev] = [];
            listeners[ev].push(fn);
        },
        removeEventListener(ev, fn) {
            if (!listeners[ev]) return;
            listeners[ev] = listeners[ev].filter((f) => f !== fn);
        },
        dispatchEvent(ev) {
            const list = listeners[ev.type] || [];
            for (const fn of list) fn(ev);
        },
        querySelector(sel) {
            if (sel === '#btn-loading-skip') {
                return children.find((c) => c.id === 'btn-loading-skip') || el._skipBtn || null;
            }
            return null;
        },
        querySelectorAll() { return []; },
        focus() {},
        getBoundingClientRect() { return { width: 440, height: 894, top: 0, left: 0 }; }
    };
    return el;
}

// 1. Mobile Safari Erkennung & Safari Bloom UnsignedByteType
{
    const { isSafariWebKit, isMobileSafari, resolveQualitySetting } = await import('../src/game/world3d/scenes_diorama.js');
    const origNavDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    try {
        Object.defineProperty(globalThis, 'navigator', {
            configurable: true,
            value: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1', maxTouchPoints: 5 }
        });
        assert.equal(isSafariWebKit(), true, 'iPhone Safari muss als SafariWebKit erkannt werden');
        assert.equal(isMobileSafari(), true, 'iPhone Safari muss als isMobileSafari erkannt werden');
        const q = resolveQualitySetting('medium');
        assert.equal(q.pixelRatioCap, 1.25, 'macOS/Safari resolveQualitySetting Vertrag bleibt unverändert');

        Object.defineProperty(globalThis, 'navigator', {
            configurable: true,
            value: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15', maxTouchPoints: 0 }
        });
        assert.equal(isSafariWebKit(), true);
        assert.equal(isMobileSafari(), false, 'Desktop macOS Safari darf nicht als Mobile Safari gelten');
    } finally {
        if (origNavDesc) Object.defineProperty(globalThis, 'navigator', origNavDesc);
    }

    const gfxSrc = fs.readFileSync(path.join(rootDir, 'src/game/world3d/gfx_pipeline.js'), 'utf8');
    assert.match(gfxSrc, /THREE\.HalfFloatType && !isSafari/, 'Safari WebGL2 muss UnsignedByteType statt HalfFloatType für Bloom-Targets verwenden');

    const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(p => fs.readFileSync(path.join(rootDir, p), 'utf8')).join('\n');
    assert.match(engineSrc, /webglcontextlost/, '3D-Engine muss WebGL Context Lost abfangen und auf 2D zurückfallen');
    assert.match(engineSrc, /ResizeObserver/, '3D-Engine muss Stage-Größenänderungen per ResizeObserver nachführen');
    assert.match(engineSrc, /const mobileSafari = isMobileSafari\(\);/, '3D-Engine muss isMobileSafari für schlanke iOS-Pipeline nutzen');

    const gameCoreSrc = fs.readFileSync(path.join(rootDir, 'src/game/game_core.js'), 'utf8');
    assert.match(gameCoreSrc, /_drawYieldTimer = setTimeout/, 'drawLoop muss nach schweren Frames kurz pausieren, um Touch-Events durchzulassen');
}

// 2. Loading-Screen: Duplikatschutz, responsives Layout, SVG-Emblem & Skip-Button
{
    const uiCoreSrc = fs.readFileSync(path.join(rootDir, 'src/ui/ui_core.js'), 'utf8');
    assert.match(uiCoreSrc, /w-\[min\(94vw,38rem\)\]/, 'Loading-Modal muss responsiv bis 94vw / 38rem skalieren');
    assert.match(uiCoreSrc, /btn-loading-skip/, 'Loading-Screen muss einen Skip-Button anbieten');
    assert.match(uiCoreSrc, /pip-loading-overlay/, 'Loading-Screen muss doppelte Overlays verhindern');
    assert.match(uiCoreSrc, /<svg viewBox="0 0 64 64"/, 'Loading-Screen muss Inline-Pip-Boy-Uplink-SVG einbinden');
    assert.match(uiCoreSrc, /2800/, 'Loading-Screen muss harten Safety-Timeout besitzen');
}

// 3. Burger-Menü Schließen auf iOS Safari & Desktop + Auto-Heal von verwaistem inDialog
{
    const navEl = makeElement('nav', 'main-nav');
    navEl.classList.add('flex', 'open');
    const btnToggle = makeElement('button', 'btn-menu-toggle');
    const btnToggleSpan = makeElement('span');
    btnToggle.appendChild(btnToggleSpan);
    const charCard = makeElement('div', 'char-card');
    const bodyEl = makeElement('body');
    const docListeners = {};

    const docStub = {
        body: bodyEl,
        hidden: false,
        contains: () => true,
        getElementById: (id) => {
            if (id === 'main-nav') return navEl;
            if (id === 'btn-menu-toggle') return btnToggle;
            if (id === 'char-card') return charCard;
            return null;
        },
        querySelectorAll: () => [],
        querySelector: () => null,
        addEventListener: (ev, fn, opts) => {
            if (!docListeners[ev]) docListeners[ev] = [];
            docListeners[ev].push({ fn, capture: Boolean(opts === true || opts?.capture) });
        }
    };

    const uiInputSrc = fs.readFileSync(path.join(rootDir, 'src/ui/ui_input.js'), 'utf8');
    assert.match(uiInputSrc, /pointerdown/, 'ui_input.js muss Capture-pointerdown zum zuverlässigen Schließen von #main-nav nutzen');
    assert.match(uiInputSrc, /btnMenu\.contains\(e\.target\)/, 'ui_input.js muss Klicks auf innere Spans im Menü-Button erkennen');

    const uiRenderSrc = fs.readFileSync(path.join(rootDir, 'src/ui/ui_render_core.js'), 'utf8');
    assert.match(uiRenderSrc, /if \(hasVisibleDialog\) return 'dialog';/, 'getMenuLockReason darf nur bei sichtbar offenem Dialog blockieren');
    assert.match(uiInputSrc, /if \(!isSystemSubwindow\) Game\.state\.inDialog = false;/, 'toggleMenu heilt verwaistes inDialog ohne sichtbares Overlay');

    // Simuliere pointerdown auf Charakter-Ansicht außerhalb des Menüs
    const ctx = {
        window: { addEventListener: () => {}, innerWidth: 440, innerHeight: 894, PipAudio: null, CoopSession: null, CoopInputGuard: null },
        document: docStub,
        Game: { state: { view: 'char', inDialog: false, isGameOver: false } },
        UI: {
            els: { navMenu: navEl, btnMenu: btnToggle },
            schliesseMenue() { navEl.classList.remove('open'); navEl.classList.add('hidden'); navEl.classList.remove('flex'); },
            menueSeite() {},
            refreshFocusables() {},
            isMenuLocked() { return false; },
            getMenuLockReason() { return null; },
            toggleMenu() { navEl.classList.toggle('open'); }
        },
        console,
        setTimeout,
        clearTimeout,
        requestAnimationFrame: (cb) => setTimeout(cb, 0)
    };
    vm.createContext(ctx);
    vm.runInContext(uiInputSrc, ctx);
    ctx.UI.initInput();

    assert.ok(Array.isArray(docListeners.pointerdown) && docListeners.pointerdown.some((l) => l.capture), 'Capture-pointerdown muss registriert sein');
    // Tipp auf inneres Span des Burger-Buttons darf NICHT vorab schließen
    docListeners.pointerdown.forEach((l) => l.fn({ target: btnToggleSpan, button: 0 }));
    assert.equal(navEl.classList.contains('open'), true, 'Tipp auf Burger-Button-Span darf Capture-Schließen nicht auslösen');
    // Tipp auf Charakter-Bereich schließt Menü zuverlässig
    docListeners.pointerdown.forEach((l) => l.fn({ target: charCard, button: 0 }));
    assert.equal(navEl.classList.contains('open'), false, 'Tipp außerhalb auf Charakter-Menü muss #main-nav schließen');
}

// 4. Einstellungs-Buttons & Bug-Report-Theme-Palette
{
    const styleCss = fs.readFileSync(path.join(rootDir, 'shell/style.css'), 'utf8');
    assert.match(styleCss, /\.action-button\.pip-setting-btn\b/, 'style.css muss .action-button.pip-setting-btn definieren');

    const settingsSrc = fs.readFileSync(path.join(rootDir, 'src/ui/ui_settings.js'), 'utf8');
    assert.match(settingsSrc, /pip-setting-btn/, 'ui_settings.js muss .pip-setting-btn nutzen');
    assert.match(settingsSrc, /<span class="block w-full truncate text-center">/, 'Radio-Track-Button muss Trunkierung in eigenem Span haben');

    const bugSrc = fs.readFileSync(path.join(rootDir, 'src/ui/ui_bug_report.js'), 'utf8');
    assert.match(bugSrc, /getActiveCaptureThemePalette/, 'ui_bug_report.js muss aktive Theme-Palette für Screenshots auslesen');
    assert.match(bugSrc, /wrapper\.setAttribute\('data-pip-theme',\s*themePal\.id\)/, 'SVG-Screenshot muss data-pip-theme am geklonten Body setzen');
}

console.log('UI & Mobile-Safari regression tests passed.');
