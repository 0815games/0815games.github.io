// Pip-Boy 3003: Quick-Bug-Report mit Live-Screenshot & Notion-Upload
//
// Ausloeser:
//   1. EXP-Leiste oben (#game-header .hud-xp) 1 Sekunde gedrueckt halten
//   2. Strg + Shift + B auf dem PC
//   3. Direkt-Button im roten Fehler-Toast oder Systemmenue ("BUG MELDEN")
//
// Ablauf:
//   - Zuerst aktuellen Bildschirm einfrieren & erfassen (bevor das Modal oeffnet)
//   - Vorschau + Checkbox-Einverstaendnis zeigen (ohne E-Mail/Passwort/Tokens)
//   - Versand an Vercel-Serverless-Endpoint -> Notion "Bugs — Schnell-Liste"
//     plus schlanker Fallback an Firebase bug_reports (ohne Base64-Bild)

(function() {
    const DEFAULT_ENDPOINT = 'https://0815games-bug-api.vercel.app/api/bug-report';
    const HOLD_DURATION_MS = 1000;
    const HOLD_VISUAL_DELAY_MS = 140;
    const HOLD_MOVE_TOLERANCE_PX = 26;

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));
    }

    function sanitizeBugText(value, maxLength = 400) {
        if (value === null || value === undefined) return '';
        let text = String(value).replace(/\r\n?/g, '\n');
        text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email-redacted]');
        text = text.replace(/\bBearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [redacted]');
        text = text.replace(/\b(?:ntn|secret)_[A-Za-z0-9_-]{8,}/gi, '[token-redacted]');
        text = text.replace(/(password|passwort|passwd|token|secret)\s*([:=])\s*["']?[^\s"',}]{2,}/gi, '$1$2[redacted]');
        text = text.trim();
        if (text.length > maxLength) text = `${text.slice(0, Math.max(0, maxLength - 1))}…`;
        return text;
    }

    function getVersionStamp() {
        if (typeof document !== 'undefined') {
            const meta = document.querySelector('meta[name="pipboy-build"]');
            const metaVal = meta && meta.getAttribute('content') ? meta.getAttribute('content').trim() : '';
            if (metaVal && metaVal !== 'BUILD') return metaVal;
            const verEl = document.getElementById('version-display');
            if (verEl && verEl.textContent && verEl.textContent.trim() !== '...' && verEl.textContent.trim() !== 'UNBEKANNT') {
                return verEl.textContent.trim();
            }
        }
        return (typeof window !== 'undefined' && window.bekannteVersion) ? String(window.bekannteVersion) : 'unbekannt';
    }

    function getEndpointUrl() {
        if (typeof window !== 'undefined' && typeof window.PIPBOY_BUG_REPORT_URL === 'string' && window.PIPBOY_BUG_REPORT_URL.trim()) {
            return window.PIPBOY_BUG_REPORT_URL.trim();
        }
        return DEFAULT_ENDPOINT;
    }

    function detectCurrentView() {
        if (typeof Game !== 'undefined' && Game && Game.state && Game.state.view) {
            return String(Game.state.view);
        }
        if (typeof document !== 'undefined') {
            const crash = document.getElementById('crash-overlay');
            if (crash && crash.style.display === 'flex') return 'crash';
            const charSel = document.getElementById('char-select-screen');
            if (charSel && charSel.style.display && charSel.style.display !== 'none') return 'char-select';
            const login = document.getElementById('login-screen');
            if (login && !login.classList.contains('hidden') && login.style.display !== 'none') return 'login';
        }
        return 'unknown';
    }

    function collectSameOriginCss() {
        if (typeof document === 'undefined' || !document.styleSheets) return '';
        const chunks = [];
        for (const sheet of Array.from(document.styleSheets)) {
            try {
                if (sheet.href) {
                    const origin = typeof location !== 'undefined' ? location.origin : '';
                    if (origin && !sheet.href.startsWith(origin) && !sheet.href.startsWith('data:')) continue;
                }
                const rules = sheet.cssRules;
                if (!rules) continue;
                for (const rule of Array.from(rules)) {
                    const cssText = rule.cssText || '';
                    if (!cssText || /@import/i.test(cssText) || /url\(\s*(?!['"]?data:)/i.test(cssText)) continue;
                    chunks.push(cssText);
                }
            } catch (_) {
                // Fremde Stylesheets (z.B. Google Fonts) ueberspringen, damit SVG nicht tainted wird
            }
        }
        return chunks.join('\n');
    }

    function computeCanvasDrawBox(srcCanvas, cRect, targetRect) {
        const left = (cRect.left || 0) - (targetRect.left || 0);
        const top = (cRect.top || 0) - (targetRect.top || 0);
        const boxW = Math.max(1, cRect.width || srcCanvas.width || 1);
        const boxH = Math.max(1, cRect.height || srcCanvas.height || 1);
        const naturalW = srcCanvas.naturalWidth || srcCanvas.width || 0;
        const naturalH = srcCanvas.naturalHeight || srcCanvas.height || 0;
        let fit = 'fill';
        try {
            if (typeof getComputedStyle === 'function') {
                fit = getComputedStyle(srcCanvas).objectFit || 'fill';
            }
        } catch (_) {}
        if ((fit === 'contain' || fit === 'scale-down') && naturalW > 0 && naturalH > 0) {
            const scale = Math.min(boxW / naturalW, boxH / naturalH);
            const dw = naturalW * scale;
            const dh = naturalH * scale;
            return {
                dx: left + (boxW - dw) / 2,
                dy: top + (boxH - dh) / 2,
                dw,
                dh
            };
        }
        return { dx: left, dy: top, dw: boxW, dh: boxH };
    }

    function isElementVisibleForCapture(el) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
            if (cur.hidden) return false;
            if (cur.classList && cur.classList.contains('hidden')) return false;
            if (typeof getComputedStyle === 'function') {
                try {
                    const st = getComputedStyle(cur);
                    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return false;
                } catch (_) {}
            }
            cur = cur.parentElement;
        }
        return true;
    }

    function collectVisibleCanvases(target, targetRect, excludeSelector) {
        const result = [];
        const canvases = target.querySelectorAll('canvas');
        for (const srcCanvas of canvases) {
            if (excludeSelector && srcCanvas.closest && srcCanvas.closest(excludeSelector)) continue;
            if (!srcCanvas.width || !srcCanvas.height) continue;
            if (!isElementVisibleForCapture(srcCanvas)) continue;
            const cRect = typeof srcCanvas.getBoundingClientRect === 'function'
                ? srcCanvas.getBoundingClientRect()
                : { left: targetRect.left || 0, top: targetRect.top || 0, width: srcCanvas.width, height: srcCanvas.height };
            if (!cRect || cRect.width < 2 || cRect.height < 2) continue;

            const isOverlayRadar = srcCanvas.id === 'world3d-radar-canvas';
            const inModalOverlay = Boolean(srcCanvas.closest && srcCanvas.closest('#ui-dialog-overlay, #bug-report-overlay, #manual-overlay, #patch-notes-overlay, #player-list-overlay'));
            const isSceneCanvas = !isOverlayRadar && !inModalOverlay && (
                srcCanvas.id === 'game-canvas' ||
                srcCanvas.id === 'world-map-canvas' ||
                srcCanvas.id === 'char-silhouette-canvas' ||
                srcCanvas.id === 'world3d-canvas' ||
                srcCanvas.id === 'worldmap-holo-canvas' ||
                srcCanvas.id === 'vats-3d-canvas' ||
                srcCanvas.id === 'scene-3d-canvas' ||
                srcCanvas.id === 'vault-3d-canvas' ||
                srcCanvas.id === 'preview-3d-canvas' ||
                (cRect.width >= (targetRect.width || 320) * 0.4 && cRect.height >= (targetRect.height || 240) * 0.3)
            );

            let clipRect = null;
            const vc = srcCanvas.closest ? srcCanvas.closest('#view-container') : null;
            if (vc && typeof vc.getBoundingClientRect === 'function') {
                const vcRect = vc.getBoundingClientRect();
                if (vcRect && vcRect.width > 0 && vcRect.height > 0) {
                    clipRect = {
                        x: vcRect.left - (targetRect.left || 0),
                        y: vcRect.top - (targetRect.top || 0),
                        w: vcRect.width,
                        h: vcRect.height
                    };
                }
            }
            const box = computeCanvasDrawBox(srcCanvas, cRect, targetRect);
            let zOrder = 0;
            try {
                if (typeof getComputedStyle === 'function') {
                    let node = srcCanvas;
                    while (node && node !== target && node.nodeType === 1) {
                        const zi = parseInt(getComputedStyle(node).zIndex, 10);
                        if (Number.isFinite(zi)) { zOrder = zi; break; }
                        node = node.parentElement;
                    }
                }
            } catch (_) {}
            result.push({
                srcCanvas,
                isSceneCanvas,
                zOrder,
                domOrder: result.length,
                clipRect,
                dx: box.dx,
                dy: box.dy,
                dw: box.dw,
                dh: box.dh
            });
        }
        const hasVisible3DMap = result.some(item => item.srcCanvas && item.srcCanvas.id === 'world3d-canvas');
        const filtered = hasVisible3DMap
            ? result.filter(item => !(item.srcCanvas && item.srcCanvas.id === 'game-canvas'))
            : result;
        filtered.sort((a, b) => (a.zOrder - b.zOrder) || (a.domOrder - b.domOrder));
        return filtered;
    }

    function collectVisibleImages(target, targetRect, excludeSelector) {
        const result = [];
        const imgs = target.querySelectorAll('img');
        for (const srcImg of imgs) {
            if (excludeSelector && srcImg.closest && srcImg.closest(excludeSelector)) continue;
            if (!srcImg.complete || !srcImg.naturalWidth || !srcImg.naturalHeight) continue;
            if (!isElementVisibleForCapture(srcImg)) continue;
            const iRect = typeof srcImg.getBoundingClientRect === 'function'
                ? srcImg.getBoundingClientRect()
                : null;
            if (!iRect || iRect.width < 2 || iRect.height < 2) continue;
            const box = computeCanvasDrawBox(srcImg, iRect, targetRect);
            let clipRect = null;
            const vc = srcImg.closest ? srcImg.closest('#view-container') : null;
            if (vc && typeof vc.getBoundingClientRect === 'function') {
                const vcRect = vc.getBoundingClientRect();
                if (vcRect && vcRect.width > 0 && vcRect.height > 0) {
                    clipRect = {
                        x: vcRect.left - (targetRect.left || 0),
                        y: vcRect.top - (targetRect.top || 0),
                        w: vcRect.width,
                        h: vcRect.height
                    };
                }
            }
            result.push({
                srcImg,
                clipRect,
                dx: box.dx,
                dy: box.dy,
                dw: box.dw,
                dh: box.dh
            });
        }
        return result;
    }

    function prepareDomClone(target, excludeSelector, hasSceneCanvas = false, sceneCanvasIds = null) {
        const clone = target.cloneNode(true);
        const removeSelectors = ['#hud-xp-hold-fill'];
        if (excludeSelector) removeSelectors.push(excludeSelector);

        for (const sel of removeSelectors) {
            try {
                clone.querySelectorAll(sel).forEach(el => el.remove());
            } catch (_) {}
        }

        clone.querySelectorAll('.hud-xp-holding').forEach(el => el.classList.remove('hud-xp-holding'));

        const srcInputs = target.querySelectorAll('input, textarea, select');
        const dstInputs = clone.querySelectorAll('input, textarea, select');
        for (let i = 0; i < srcInputs.length && i < dstInputs.length; i++) {
            const src = srcInputs[i];
            const dst = dstInputs[i];
            const id = (src.id || '').toLowerCase();
            const type = (src.type || '').toLowerCase();
            const isSensitive = type === 'password' || type === 'email' || id.includes('email') || id.includes('pass');
            if (isSensitive) {
                dst.setAttribute('value', '••••••');
                dst.value = '••••••';
            } else if (dst.tagName === 'TEXTAREA') {
                dst.textContent = sanitizeBugText(src.value || '', 400);
            } else if (dst.tagName === 'INPUT') {
                if (type === 'checkbox' || type === 'radio') {
                    if (src.checked) dst.setAttribute('checked', 'checked');
                    else dst.removeAttribute('checked');
                } else {
                    dst.setAttribute('value', sanitizeBugText(src.value || '', 120));
                }
            }
        }

        // Auf iOS & macOS Safari zeichnet <foreignObject> keine externen oder verschachtelten <img>/<canvas>-Elemente zuverlaessig.
        // Live-<canvas>- und sichtbare <img>-Elemente werden daher als Platzhalter markiert und direkt auf das Ziel-Canvas gezeichnet.
        const dstCanvases = clone.querySelectorAll('canvas');
        for (const dstCanvas of dstCanvases) {
            const isSceneId = Boolean(sceneCanvasIds && dstCanvas.id && sceneCanvasIds.has(dstCanvas.id));
            const placeholder = document.createElement('div');
            placeholder.className = dstCanvas.className;
            placeholder.setAttribute('data-canvas-placeholder', '1');
            if (isSceneId) placeholder.setAttribute('data-scene-canvas-placeholder', '1');
            placeholder.setAttribute('style', `${dstCanvas.getAttribute('style') || ''};visibility:hidden;background:transparent;`);
            dstCanvas.replaceWith(placeholder);
        }

        const dstImages = clone.querySelectorAll('img');
        for (const dstImg of dstImages) {
            const placeholder = document.createElement('div');
            placeholder.className = dstImg.className;
            placeholder.setAttribute('data-img-placeholder', '1');
            placeholder.setAttribute('style', `${dstImg.getAttribute('style') || ''};visibility:hidden;background:transparent;`);
            dstImg.replaceWith(placeholder);
        }

        if (hasSceneCanvas) {
            const transparentSelectors = [
                '#game-screen',
                '#main-content',
                '#main-panel',
                '#view-container',
                '#map-view',
                '#world3d-stage',
                '#worldmap-holo-stage',
                '#vats-3d-stage',
                '#char-3d-stage',
                '#camp-3d-stage',
                '#town-3d-stage',
                '#minigame-3d-stage',
                '#inv-3d-preview-stage',
                '#shop-3d-item-stage',
                '#char-select-3d-stage',
                '#new-char-3d-stage',
                '#vault-anim-layer',
                '.vault-cinematic',
                '.vats-monster-frame',
                '.pip-window',
                '.pip-window--map',
                '.worldmap-stage',
                '.crt-glass-sheen'
            ];
            if (clone.id === 'pipboy-case') {
                clone.style.setProperty('background-color', 'transparent', 'important');
                clone.style.setProperty('background-image', 'none', 'important');
            }
            for (const sel of transparentSelectors) {
                clone.querySelectorAll(sel).forEach(el => {
                    el.style.setProperty('background', 'transparent', 'important');
                    el.style.setProperty('background-color', 'transparent', 'important');
                    el.style.setProperty('background-image', 'none', 'important');
                });
            }
            // Auch umschließende Karten-Container (z.B. Char-3D-Karte bg-[#021003]/90) transparent machen,
            // damit Layer 2 das darunterliegende WebGL-Canvas in Layer 1 nicht verdeckt.
            clone.querySelectorAll('[data-scene-canvas-placeholder="1"]').forEach(ph => {
                let cur = ph.parentElement;
                while (cur && cur !== clone) {
                    if (cur.id === 'ui-dialog-overlay' || cur.classList?.contains('pip-modal-box')) break;
                    cur.style.setProperty('background', 'transparent', 'important');
                    cur.style.setProperty('background-color', 'transparent', 'important');
                    cur.style.setProperty('background-image', 'none', 'important');
                    cur = cur.parentElement;
                }
            });
        }

        return clone;
    }

    function getActiveCaptureThemePalette() {
        const bodyTheme = (typeof document !== 'undefined' && document.body && document.body.dataset)
            ? document.body.dataset.pipTheme
            : '';
        const settingsTheme = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
            ? window.PipSettings.get('pipTheme')
            : '';
        const theme = (bodyTheme || settingsTheme || 'green').toLowerCase();
        if (theme === 'amber') {
            return { id: 'amber', bg: '#080500', barBg: '#140b00', accent: '#ffb000', text: '#fde68a', border: '#b45309' };
        }
        if (theme === 'cyan') {
            return { id: 'cyan', bg: '#01090d', barBg: '#02121a', accent: '#38bdf8', text: '#bae6fd', border: '#0284c7' };
        }
        return { id: 'green', bg: '#020a02', barBg: '#041404', accent: '#39ff14', text: '#86efac', border: '#166534' };
    }

    async function rasterizeForeignObject(target, rect, excludeSelector) {
        if (typeof XMLSerializer === 'undefined' || typeof Image === 'undefined') return null;
        if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '')) return null;
        const width = Math.max(320, Math.round(rect.width || (typeof window !== 'undefined' ? window.innerWidth : 440)));
        const height = Math.max(240, Math.round(rect.height || (typeof window !== 'undefined' ? window.innerHeight : 760)));
        const scale = Math.min(1, 960 / width);
        const outW = Math.max(240, Math.round(width * scale));
        const outH = Math.max(180, Math.round(height * scale));
        const themePal = getActiveCaptureThemePalette();

        const visibleCanvases = collectVisibleCanvases(target, rect, excludeSelector);
        const visibleImages = collectVisibleImages(target, rect, excludeSelector);
        const sceneCanvases = visibleCanvases.filter(c => c.isSceneCanvas);
        const overlayCanvases = visibleCanvases.filter(c => !c.isSceneCanvas);
        const hasSceneCanvas = sceneCanvases.length > 0;
        const sceneCanvasIds = new Set(sceneCanvases.map(c => c.srcCanvas && c.srcCanvas.id).filter(Boolean));

        const clone = prepareDomClone(target, excludeSelector, hasSceneCanvas, sceneCanvasIds);
        clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
        clone.style.setProperty('width', `${width}px`, 'important');
        clone.style.setProperty('height', `${height}px`, 'important');
        clone.style.setProperty('max-height', `${height}px`, 'important');
        clone.style.margin = '0';
        clone.style.position = 'relative';

        const cssText = collectSameOriginCss();
        // Wrapper als <body> mit aktivem data-pip-theme & Body-Klassen anlegen,
        // damit CSS-Selektoren wie body[data-pip-theme="cyan"] im Screenshot greifen.
        const wrapper = document.createElement('body');
        wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
        if (themePal.id && themePal.id !== 'green') {
            wrapper.setAttribute('data-pip-theme', themePal.id);
        }
        if (typeof document !== 'undefined' && document.body && document.body.className) {
            wrapper.className = document.body.className;
        }
        wrapper.setAttribute('style', `margin:0;padding:0;width:${width}px;height:${height}px;background:${hasSceneCanvas ? 'transparent' : themePal.bg};color:${themePal.accent};font-family:monospace;overflow:hidden;position:relative;`);
        if (cssText) {
            const styleEl = document.createElement('style');
            styleEl.textContent = cssText;
            wrapper.appendChild(styleEl);
        }
        wrapper.appendChild(clone);

        const serialized = new XMLSerializer().serializeToString(wrapper);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><foreignObject width="100%" height="100%">${serialized}</foreignObject></svg>`;
        const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

        const img = await new Promise(resolve => {
            let done = false;
            const finish = val => {
                if (done) return;
                done = true;
                resolve(val);
            };
            const timer = setTimeout(() => finish(null), 2000);
            const probe = new Image();
            probe.onload = () => { clearTimeout(timer); finish(probe); };
            probe.onerror = () => { clearTimeout(timer); finish(null); };
            probe.src = svgUrl;
        });

        if (!img) return null;

        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        if (!ctx || typeof ctx.drawImage !== 'function') return null;

        ctx.fillStyle = themePal.bg;
        ctx.fillRect(0, 0, outW, outH);

        // Ebene 1: Spielfeld-/Weltkarten-/Hintergrund-Canvases direkt zeichnen
        for (const item of sceneCanvases) {
            try {
                ctx.save();
                if (item.clipRect) {
                    ctx.beginPath();
                    ctx.rect(
                        item.clipRect.x * scale,
                        item.clipRect.y * scale,
                        item.clipRect.w * scale,
                        item.clipRect.h * scale
                    );
                    ctx.clip();
                }
                ctx.drawImage(item.srcCanvas, item.dx * scale, item.dy * scale, item.dw * scale, item.dh * scale);
                ctx.restore();
            } catch (_) {
                try { ctx.restore(); } catch (_) {}
            }
        }

        // Ebene 2: DOM-UI (Header, HUD-Badges, Rahmen, Overlays) darüber zeichnen
        ctx.drawImage(img, 0, 0, outW, outH);

        // Ebene 2.5: Sichtbare <img>-Elemente (Icons, Monster, Items) direkt zeichnen
        for (const item of visibleImages) {
            try {
                ctx.save();
                if (item.clipRect) {
                    ctx.beginPath();
                    ctx.rect(
                        item.clipRect.x * scale,
                        item.clipRect.y * scale,
                        item.clipRect.w * scale,
                        item.clipRect.h * scale
                    );
                    ctx.clip();
                }
                ctx.drawImage(item.srcImg, item.dx * scale, item.dy * scale, item.dw * scale, item.dh * scale);
                ctx.restore();
            } catch (_) {
                try { ctx.restore(); } catch (_) {}
            }
        }

        // Ebene 3: Kleine Overlay-Canvases (z.B. Navigations-Pfeil im HUD) direkt zeichnen
        for (const item of overlayCanvases) {
            try {
                ctx.drawImage(item.srcCanvas, item.dx * scale, item.dy * scale, item.dw * scale, item.dh * scale);
            } catch (_) {}
        }

        let dataUrl = canvas.toDataURL('image/png');
        if (!dataUrl || !dataUrl.startsWith('data:image/png;base64,') || dataUrl.length < 180) return null;
        if (dataUrl.length > 1_100_000) {
            const jpgUrl = canvas.toDataURL('image/jpeg', 0.85);
            if (jpgUrl && jpgUrl.startsWith('data:image/jpeg;base64,')) dataUrl = jpgUrl;
        }
        return {
            dataUrl,
            width: outW,
            height: outH,
            mode: 'dom',
            capturedAt: new Date().toISOString()
        };
    }

    function captureHybridFallback(target, rect, excludeSelector) {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        const width = Math.max(420, Math.min(720, Math.round(rect.width || 480)));
        const height = Math.max(360, Math.min(900, Math.round(rect.height || 640)));
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx || typeof ctx.fillRect !== 'function' || typeof canvas.toDataURL !== 'function') return null;

        const themePal = getActiveCaptureThemePalette();
        ctx.fillStyle = themePal.bg;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = themePal.accent;
        ctx.lineWidth = 2;
        ctx.strokeRect(4, 4, width - 8, height - 8);

        ctx.fillStyle = themePal.barBg;
        ctx.fillRect(6, 6, width - 12, 42);
        ctx.fillStyle = themePal.accent;
        ctx.font = 'bold 16px VT323, monospace';
        const ver = getVersionStamp();
        const view = detectCurrentView();
        const sector = (typeof Game !== 'undefined' && Game?.state?.sector)
            ? `${Game.state.sector.x},${Game.state.sector.y}`
            : '-';
        const player = (typeof Game !== 'undefined' && Game?.state?.playerName)
            ? sanitizeBugText(Game.state.playerName, 24)
            : 'Gast/Login';
        if (typeof ctx.fillText === 'function') {
            ctx.fillText(`PIP-BOY 3003 v${ver} | VIEW: ${view} | SEKTOR: ${sector}`, 14, 24);
            ctx.fillStyle = '#fde047';
            ctx.font = '14px VT323, monospace';
            const hp = (typeof Game !== 'undefined' && Game?.state) ? `${Math.round(Game.state.hp)}/${Math.round(Game.state.maxHp)}` : '-';
            ctx.fillText(`SPIELER: ${player} | TP: ${hp}`, 14, 42);
        }

        let drawY = 58;
        const visible3DCanvas = Array.from(target.querySelectorAll('#worldmap-holo-canvas, #world3d-canvas, #vats-3d-canvas, #scene-3d-canvas, #vault-3d-canvas, #preview-3d-canvas'))
            .find(c => {
                const st = typeof window.getComputedStyle === 'function' ? window.getComputedStyle(c) : null;
                return (!st || (st.display !== 'none' && st.visibility !== 'hidden')) && c.width > 0 && c.height > 0;
            });
        const liveCanvas = visible3DCanvas || target.querySelector('#world-map-canvas, #game-canvas, canvas');
        const enemyImg = !liveCanvas ? target.querySelector('#enemy-img') : null;
        if (liveCanvas && liveCanvas.width > 0 && liveCanvas.height > 0 && typeof ctx.drawImage === 'function') {
            try {
                const maxW = width - 24;
                const maxH = Math.min(280, height - 150);
                const fitScale = Math.min(maxW / liveCanvas.width, maxH / liveCanvas.height);
                const dw = Math.max(1, Math.round(liveCanvas.width * fitScale));
                const dh = Math.max(1, Math.round(liveCanvas.height * fitScale));
                const dx = Math.round(12 + (maxW - dw) / 2);
                ctx.drawImage(liveCanvas, dx, drawY, dw, dh);
                ctx.strokeStyle = themePal.border;
                ctx.strokeRect(dx, drawY, dw, dh);
                drawY += dh + 12;
            } catch (_) {}
        } else if (enemyImg && enemyImg.complete && enemyImg.naturalWidth > 0 && typeof ctx.drawImage === 'function') {
            try {
                const maxW = Math.min(180, width - 24);
                const maxH = Math.min(180, height - 180);
                const fitScale = Math.min(maxW / enemyImg.naturalWidth, maxH / enemyImg.naturalHeight);
                const dw = Math.max(1, Math.round(enemyImg.naturalWidth * fitScale));
                const dh = Math.max(1, Math.round(enemyImg.naturalHeight * fitScale));
                const dx = Math.round(12 + (width - 24 - dw) / 2);
                ctx.drawImage(enemyImg, dx, drawY, dw, dh);
                ctx.strokeStyle = themePal.border;
                ctx.strokeRect(dx, drawY, dw, dh);
                drawY += dh + 10;
            } catch (_) {}
        }

        const coopHud = target.querySelector('#coop-hud');
        if (coopHud && !coopHud.hidden && coopHud.textContent.trim()) {
            const snippet = sanitizeBugText(coopHud.textContent.replace(/\s+/g, ' '), 110);
            ctx.fillStyle = themePal.barBg;
            ctx.fillRect(12, drawY, width - 24, 34);
            ctx.strokeStyle = '#eab308';
            ctx.strokeRect(12, drawY, width - 24, 34);
            if (typeof ctx.fillText === 'function') {
                ctx.fillStyle = '#fde047';
                ctx.fillText(`KOOP: ${snippet}`, 18, drawY + 22);
            }
            drawY += 42;
        }

        const viewContainer = target.querySelector('#view-container');
        if (viewContainer && (!excludeSelector || !viewContainer.matches(excludeSelector))) {
            const lines = sanitizeBugText(viewContainer.textContent || '', 400)
                .split('\n')
                .map(s => s.trim())
                .filter(Boolean)
                .slice(0, 10);
            if (lines.length && typeof ctx.fillText === 'function') {
                ctx.fillStyle = themePal.text;
                ctx.font = '13px VT323, monospace';
                for (const line of lines) {
                    if (drawY > height - 20) break;
                    ctx.fillText(line.slice(0, 74), 14, drawY);
                    drawY += 17;
                }
            }
        }

        try {
            const dataUrl = canvas.toDataURL('image/png');
            if (!dataUrl || !dataUrl.startsWith('data:image/')) return null;
            return {
                dataUrl,
                width,
                height,
                mode: 'canvas-fallback',
                capturedAt: new Date().toISOString()
            };
        } catch (_) {
            return null;
        }
    }

    const triggerLabelMap = {
        'xp-hold': '1s EXP-Leiste',
        'hotkey': 'Strg+Shift+B',
        'error-toast': 'Fehler-Toast',
        'coop-error': 'Koop-Fehler / Ablehnung',
        'crash': 'Crash-Overlay',
        'manual': 'System-Menü'
    };

    Object.assign(UI, {
        bugReportEndpoint: DEFAULT_ENDPOINT,

        sanitizeBugText: sanitizeBugText,

        collectBugDiagnostics: function(trigger = 'manual', autoErrorMsg = null) {
            const state = (typeof Game !== 'undefined' && Game && Game.state) ? Game.state : null;
            const rawLogs = (typeof window !== 'undefined' && Array.isArray(window.logBuffer))
                ? window.logBuffer.slice(-35)
                : [];
            const coopInfo = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getState === 'function')
                ? window.CoopSession.getState()
                : null;
            return {
                game: 'Pip-Boy 3003',
                version: getVersionStamp(),
                trigger: String(trigger || 'manual'),
                view: detectCurrentView(),
                sector: state && state.sector ? `${state.sector.x},${state.sector.y}` : null,
                playerName: state && state.playerName ? sanitizeBugText(state.playerName, 40) : 'Gast/Login',
                lvl: state ? Number(state.lvl || 0) : 0,
                caps: state ? Number(state.caps || 0) : 0,
                error: autoErrorMsg ? sanitizeBugText(autoErrorMsg, 1200) : null,
                coop: coopInfo && coopInfo.phase !== 'idle' ? {
                    phase: coopInfo.phase,
                    role: coopInfo.role || null,
                    teamId: coopInfo.teamId || null,
                    partnerName: coopInfo.partnerName ? sanitizeBugText(coopInfo.partnerName, 40) : null,
                    lastError: coopInfo.lastError ? sanitizeBugText(coopInfo.lastError, 180) : null
                } : null,
                lastAction: (typeof window !== 'undefined' && window.letzteAktion)
                    ? sanitizeBugText(window.letzteAktion, 180)
                    : null,
                screen: (typeof window !== 'undefined') ? `${window.innerWidth}x${window.innerHeight}` : 'unknown',
                devicePixelRatio: (typeof window !== 'undefined' && window.devicePixelRatio) ? Number(window.devicePixelRatio) : 1,
                online: (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') ? navigator.onLine : true,
                userAgent: (typeof navigator !== 'undefined' && navigator.userAgent) ? sanitizeBugText(navigator.userAgent, 220) : '',
                logs: rawLogs.map(line => sanitizeBugText(line, 240)).filter(Boolean)
            };
        },

        captureBugScreenshot: async function(options = {}) {
            if (typeof document === 'undefined') return null;
            const excludeSelector = options.excludeSelector || '#bug-report-overlay';
            const target = document.getElementById('pipboy-case') ||
                document.getElementById('game-screen') ||
                document.body;
            if (!target) return null;

            const rect = typeof target.getBoundingClientRect === 'function'
                ? target.getBoundingClientRect()
                : {width: 480, height: 720};

            // Vor der Screenshot-Erfassung aktiven WebGL-3D-Puffer frisch rendern
            try {
                const eng = typeof window !== 'undefined' ? window.World3DEngine : null;
                if (eng) {
                    if (typeof eng.isMounted === 'function' && eng.isMounted() && typeof Game !== 'undefined' && typeof eng.sync === 'function') {
                        const nowMs = Date.now();
                        const wStatus3d = (typeof window.WorldWeather !== 'undefined' && typeof window.WorldWeather.getStatus === 'function')
                            ? window.WorldWeather.getStatus(Game.state, nowMs)
                            : null;
                        const cycle3d = 10 * 60 * 1000;
                        const phase3d = wStatus3d ? wStatus3d.phase : (((nowMs + 60000) % cycle3d) / cycle3d);
                        eng.sync(Game, Game.visualPos || Game.state?.player, phase3d, wStatus3d);
                    }
                    if (typeof eng.isWorldMapMounted === 'function' && eng.isWorldMapMounted() && typeof eng.renderWorldMapFrame === 'function') {
                        eng.renderWorldMapFrame();
                    }
                    if (typeof eng.isVatsMounted === 'function' && eng.isVatsMounted() && typeof eng.renderVatsFrame === 'function') {
                        eng.renderVatsFrame();
                    }
                    if (typeof eng.isSceneMounted === 'function' && eng.isSceneMounted() && typeof eng.renderSceneFrame === 'function') {
                        eng.renderSceneFrame();
                    }
                    if (typeof eng.isVaultMounted === 'function' && eng.isVaultMounted() && typeof eng.renderVaultFrame === 'function') {
                        eng.renderVaultFrame();
                    }
                    if (typeof eng.isPreviewMounted === 'function' && eng.isPreviewMounted() && typeof eng.renderPreviewFrame === 'function') {
                        eng.renderPreviewFrame();
                    }
                }
            } catch (_) {}

            try {
                const domShot = await rasterizeForeignObject(target, rect, excludeSelector);
                if (domShot) return domShot;
            } catch (_) {}

            return captureHybridFallback(target, rect, excludeSelector);
        },

        initBugReportTriggers: function() {
            if (this._bugTriggersInit || typeof document === 'undefined') return;
            this._bugTriggersInit = true;

            const xpBar = document.querySelector('#game-header .hud-xp');
            if (xpBar) {
                const fillEl = document.getElementById('hud-xp-hold-fill');
                let holdState = null;
                let xpDetailTimer = null;

                const toggleXpDetail = () => {
                    if (typeof Game === 'undefined' || !Game.state) return;
                    if (xpDetailTimer) { clearTimeout(xpDetailTimer); xpDetailTimer = null; }
                    if (this._xpDetailActive) {
                        this._xpDetailActive = false;
                        this._xpDetailUntil = 0;
                    } else {
                        this._xpDetailActive = true;
                        this._xpDetailUntil = Date.now() + 4500;
                        xpDetailTimer = setTimeout(() => {
                            xpDetailTimer = null;
                            this._xpDetailActive = false;
                            this._xpDetailUntil = 0;
                            if (typeof this.update === 'function') this.update();
                        }, 4600);
                    }
                    if (typeof this.update === 'function') this.update();
                };

                const cancelHold = (treatAsTap = false) => {
                    if (!holdState) return;
                    const activeState = holdState;
                    const wasQuickTap = treatAsTap && (Date.now() - activeState.startedAt < HOLD_VISUAL_DELAY_MS);
                    clearTimeout(activeState.visualTimer);
                    clearTimeout(activeState.fireTimer);
                    holdState = null;
                    if (activeState.pointerId !== undefined && typeof xpBar.releasePointerCapture === 'function') {
                        try {
                            if (typeof xpBar.hasPointerCapture !== 'function' || xpBar.hasPointerCapture(activeState.pointerId)) {
                                xpBar.releasePointerCapture(activeState.pointerId);
                            }
                        } catch (_) {}
                    }
                    xpBar.classList.remove('hud-xp-holding');
                    if (fillEl) {
                        fillEl.style.transition = 'none';
                        fillEl.style.width = '0%';
                    }
                    if (wasQuickTap && !document.getElementById('bug-report-overlay')) {
                        toggleXpDetail();
                    }
                };

                const startHold = (clientX, clientY, viaPointer, pointerId) => {
                    if (holdState || document.getElementById('bug-report-overlay')) return;
                    const state = {
                        startX: Number(clientX || 0),
                        startY: Number(clientY || 0),
                        startedAt: Date.now(),
                        viaPointer: Boolean(viaPointer),
                        pointerId: pointerId !== undefined && pointerId !== null ? pointerId : undefined,
                        visualTimer: null,
                        fireTimer: null
                    };
                    holdState = state;

                    state.visualTimer = setTimeout(() => {
                        if (holdState !== state) return;
                        xpBar.classList.add('hud-xp-holding');
                        if (fillEl) {
                            fillEl.style.transition = 'none';
                            fillEl.style.width = '0%';
                            void fillEl.offsetWidth;
                            fillEl.style.transition = `width ${HOLD_DURATION_MS - HOLD_VISUAL_DELAY_MS}ms linear`;
                            fillEl.style.width = '100%';
                        }
                    }, HOLD_VISUAL_DELAY_MS);

                    state.fireTimer = setTimeout(() => {
                        if (holdState !== state) return;
                        cancelHold(false);
                        if (typeof this.openQuickBugReport === 'function') {
                            this.openQuickBugReport('xp-hold');
                        }
                    }, HOLD_DURATION_MS);
                };

                const hasPointer = typeof window !== 'undefined' && typeof window.PointerEvent !== 'undefined';
                if (hasPointer) {
                    xpBar.addEventListener('pointerdown', e => {
                        if (e.pointerType === 'mouse' && e.button !== 0) return;
                        if (e.pointerId !== undefined && typeof xpBar.setPointerCapture === 'function') {
                            try { xpBar.setPointerCapture(e.pointerId); } catch (_) {}
                        }
                        startHold(e.clientX, e.clientY, true, e.pointerId);
                    });
                    xpBar.addEventListener('pointermove', e => {
                        if (!holdState) return;
                        if (holdState.pointerId !== undefined && e.pointerId !== undefined && e.pointerId !== holdState.pointerId) return;
                        const dx = Math.abs((e.clientX || 0) - holdState.startX);
                        const dy = Math.abs((e.clientY || 0) - holdState.startY);
                        if (dx > HOLD_MOVE_TOLERANCE_PX || dy > HOLD_MOVE_TOLERANCE_PX) cancelHold(false);
                    });
                    xpBar.addEventListener('pointerup', e => {
                        if (!holdState) return;
                        if (holdState.pointerId !== undefined && e.pointerId !== undefined && e.pointerId !== holdState.pointerId) return;
                        cancelHold(true);
                    });
                    xpBar.addEventListener('pointercancel', e => {
                        if (!holdState) return;
                        if (holdState.pointerId !== undefined && e.pointerId !== undefined && e.pointerId !== holdState.pointerId) return;
                        cancelHold(false);
                    });
                    xpBar.addEventListener('pointerleave', e => {
                        if (!holdState) return;
                        // Bei Touch/Pen und gesetztem Pointer-Capture darf leichtes vertikales Abrutschen
                        // aus der schmalen Landscape-Leiste den Hold nicht abbrechen; erst Toleranz/Cancel zaehlt.
                        if (e.pointerType && e.pointerType !== 'mouse') return;
                        const captured = e.pointerId !== undefined && typeof xpBar.hasPointerCapture === 'function' && xpBar.hasPointerCapture(e.pointerId);
                        if (!captured) cancelHold(false);
                    });
                }

                // Fallback fuer Umgebungen ohne PointerEvent oder Touch-Emulation
                xpBar.addEventListener('mousedown', e => {
                    if (e.button !== 0 || holdState) return;
                    startHold(e.clientX, e.clientY, false);
                });
                xpBar.addEventListener('mouseup', () => { if (holdState && !holdState.viaPointer) cancelHold(true); });
                xpBar.addEventListener('mouseleave', () => { if (holdState && !holdState.viaPointer) cancelHold(false); });
                xpBar.addEventListener('touchstart', e => {
                    if (e.cancelable) e.preventDefault();
                    if (holdState) return;
                    const t = e.touches && e.touches[0];
                    startHold(t ? t.clientX : 0, t ? t.clientY : 0, false);
                }, {passive: false});
                xpBar.addEventListener('touchmove', e => {
                    if (holdState && e.cancelable) e.preventDefault();
                    if (!holdState || holdState.viaPointer) return;
                    const t = e.touches && e.touches[0];
                    if (!t) return;
                    if (Math.abs(t.clientX - holdState.startX) > HOLD_MOVE_TOLERANCE_PX ||
                        Math.abs(t.clientY - holdState.startY) > HOLD_MOVE_TOLERANCE_PX) {
                        cancelHold(false);
                    }
                }, {passive: false});
                xpBar.addEventListener('touchend', () => { if (holdState && !holdState.viaPointer) cancelHold(true); });
                xpBar.addEventListener('touchcancel', () => { if (holdState && !holdState.viaPointer) cancelHold(false); });
                xpBar.addEventListener('selectstart', e => { e.preventDefault(); });

                xpBar.addEventListener('contextmenu', e => {
                    if (holdState) e.preventDefault();
                });
            }

            if (typeof window !== 'undefined' && !this._bugHotkeyBound) {
                this._bugHotkeyBound = true;
                window.addEventListener('keydown', e => {
                    const isB = (e.code === 'KeyB') || (typeof e.key === 'string' && e.key.toLowerCase() === 'b');
                    if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && isB) {
                        if (document.getElementById('bug-report-overlay')) return;
                        e.preventDefault();
                        e.stopPropagation();
                        if (typeof this.openQuickBugReport === 'function') {
                            this.openQuickBugReport('hotkey');
                        }
                    }
                }, true);
            }
        },

        openQuickBugReport: async function(trigger = 'xp-hold', autoErrorMsg = null) {
            if (typeof document === 'undefined') return;
            if (document.getElementById('bug-report-overlay') || this._openingBugReport) return;
            this._openingBugReport = true;
            try {
                if (typeof window !== 'undefined' && window.PipAudio) {
                    try { window.PipAudio.play('open'); } catch (_) {}
                }
                // Screenshot einfrieren BEVOR das Bug-Fenster geoeffnet wird!
                let screenshot = null;
                try {
                    screenshot = await this.captureBugScreenshot({excludeSelector: '#bug-report-overlay'});
                } catch (_) {
                    screenshot = null;
                }
                this.openBugModal(autoErrorMsg, {trigger, preCapturedScreenshot: screenshot});
            } finally {
                this._openingBugReport = false;
            }
        },

        openBugModal: function(autoErrorMsg = null, options = {}) {
            if (typeof document === 'undefined') return;
            if (document.getElementById('bug-report-overlay')) return;

            const trigger = options.trigger || (autoErrorMsg ? 'error-toast' : 'manual');
            this.schliesseMenueUndUnterfenster('bug-report-overlay');
            const coopPhase = (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.getState === 'function')
                ? window.CoopSession.getState()?.phase
                : null;
            const keepCoopMapActive = coopPhase === 'active' || coopPhase === 'combat';
            if (!keepCoopMapActive && typeof Game !== 'undefined' && Game.state) Game.state.inDialog = true;
            if (typeof this._trapEigeneOverlays === 'function') this._trapEigeneOverlays();

            const crashOverlay = document.getElementById('crash-overlay');
            const crashVisible = Boolean(crashOverlay && crashOverlay.style.display === 'flex');
            const blockingLayers = [...document.querySelectorAll('.pip-system-dialog-layer, .coop-transition-lock')];
            const blockingLayerVisible = blockingLayers.length > 0;
            const mountTarget = blockingLayerVisible
                ? document.body
                : (crashVisible
                    ? (document.getElementById('pipboy-case') || document.body)
                    : this.spielFensterZiel());

            const diagnostics = this.collectBugDiagnostics(trigger, autoErrorMsg);
            const title = autoErrorMsg ? 'SYSTEMFEHLER ERKANNT' : 'QUICK BUG REPORT';
            const triggerLabel = triggerLabelMap[trigger] || trigger;
            const subText = autoErrorMsg
                ? `CODE: "${escapeHtml(sanitizeBugText(autoErrorMsg, 180))}"`
                : `Auslöser: ${escapeHtml(triggerLabel)} · v${escapeHtml(diagnostics.version)} · Ansicht: ${escapeHtml(diagnostics.view)}`;

            const overlay = document.createElement('div');
            overlay.id = 'bug-report-overlay';
            overlay.className = 'unter-header-fenster';
            if (keepCoopMapActive) overlay.dataset.coopBugNoInDialog = '1';
            if (blockingLayerVisible) {
                overlay.style.position = 'fixed';
                overlay.style.inset = '0';
                overlay.style.zIndex = '2147483645';
                overlay._pausierteDialogLayer = blockingLayers.map(el => {
                    const saved = {
                        el,
                        pointerEvents: el.style.pointerEvents || '',
                        ariaHidden: el.getAttribute('aria-hidden')
                    };
                    el.style.pointerEvents = 'none';
                    el.setAttribute('aria-hidden', 'true');
                    return saved;
                });
            } else if (crashVisible) {
                overlay.style.zIndex = '10000';
            }
            overlay.onclick = e => { if (e.target === overlay) this.schliesseBugModal(); };

            overlay.innerHTML = `
                <div class="bug-modal-card rounded">
                    <h2 class="text-2xl text-red-500 font-bold mb-1 font-vt323 tracking-widest">${title}</h2>
                    <div class="text-red-300 text-xs font-mono mb-2 border-b border-red-900 pb-1.5">${subText}</div>
                    <div class="bug-modal-grid">
                        <div class="bug-modal-main flex flex-col">
                            <label for="bug-desc" class="block text-green-500 text-xs mb-1 uppercase tracking-wider">Was stimmt nicht? (1. Zeile = Titel, ganzer Text wird gespeichert)</label>
                            <textarea id="bug-desc" class="w-full bg-black border border-green-700 text-green-400 p-2 font-mono text-sm h-20 focus:border-green-400 outline-none mb-2" placeholder="Kurz beschreiben, was gerade passiert ist..."></textarea>
                            <label id="bug-consent-label" class="bug-consent-label">
                                <input type="checkbox" id="bug-consent-check">
                                <span>Upload ans 0815-Bug-Board (Notion) bestätigen — Screenshot &amp; Technik-Logs werden gesendet (ohne E-Mail/Passwort).</span>
                            </label>
                            <div id="bug-submit-status" class="text-xs font-mono text-yellow-400 min-h-[1.1rem] mb-2"></div>
                            <div class="flex gap-2">
                                <button id="btn-bug-send" type="button" class="action-button flex-1 border-red-500 text-red-400 py-2 font-bold">AN BUG-BOARD SENDEN</button>
                                <button id="btn-bug-close" type="button" class="action-button px-4 border-green-800 text-green-600">ABBRECHEN</button>
                            </div>
                        </div>
                        <div class="bug-modal-side">
                            <div id="bug-screenshot-preview" class="bug-preview-box">
                                <div class="flex justify-between items-center text-xs text-green-500 font-mono mb-1">
                                    <span>LIVE-SCREENSHOT</span>
                                    <span id="bug-screenshot-state" class="text-yellow-400">Wird erstellt…</span>
                                </div>
                                <img id="bug-screenshot-img" class="bug-preview-img hidden" alt="Live-Screenshot-Vorschau">
                                <label class="flex items-center gap-2 text-xs text-green-400 font-mono mt-1.5 cursor-pointer">
                                    <input type="checkbox" id="bug-include-screenshot" checked>
                                    <span>Screenshot + Diagnose (v${escapeHtml(diagnostics.version)}, ${escapeHtml(diagnostics.view)}, Logzeilen) anhängen</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            mountTarget.appendChild(overlay);

            let capturedShot = options.preCapturedScreenshot || null;
            const applyScreenshotPreview = shot => {
                capturedShot = shot;
                const imgEl = document.getElementById('bug-screenshot-img');
                const stateEl = document.getElementById('bug-screenshot-state');
                const includeEl = document.getElementById('bug-include-screenshot');
                if (!imgEl || !stateEl) return;
                if (shot && shot.dataUrl) {
                    imgEl.src = shot.dataUrl;
                    imgEl.classList.remove('hidden');
                    stateEl.textContent = `${shot.width}x${shot.height} bereit`;
                    stateEl.className = 'text-green-400';
                } else {
                    imgEl.classList.add('hidden');
                    stateEl.textContent = 'Kein Bild (nur Text/Logs)';
                    stateEl.className = 'text-yellow-400';
                    if (includeEl) includeEl.checked = false;
                }
            };

            if ('preCapturedScreenshot' in options) {
                applyScreenshotPreview(options.preCapturedScreenshot);
            } else {
                this.captureBugScreenshot({excludeSelector: '#bug-report-overlay'})
                    .then(shot => applyScreenshotPreview(shot))
                    .catch(() => applyScreenshotPreview(null));
            }

            const textArea = document.getElementById('bug-desc');
            if (textArea) {
                if (autoErrorMsg && trigger === 'error-toast') {
                    textArea.value = sanitizeBugText(autoErrorMsg, 200);
                }
                textArea.focus();
                const stopPropagation = e => { if (e.key !== 'Escape') e.stopPropagation(); };
                textArea.addEventListener('keydown', stopPropagation);
                textArea.addEventListener('keyup', stopPropagation);
                textArea.addEventListener('keypress', stopPropagation);
            }
            if (typeof this._trapEigeneOverlays !== 'function') {
                const onEsc = e => {
                    if (e.key === 'Escape' && document.getElementById('bug-report-overlay')) {
                        e.preventDefault();
                        e.stopPropagation();
                        this.schliesseBugModal();
                    }
                };
                document.addEventListener('keydown', onEsc);
                overlay._removeEscapeFallback = () => document.removeEventListener('keydown', onEsc);
            }

            const closeBtn = document.getElementById('btn-bug-close');
            if (closeBtn) closeBtn.onclick = () => this.schliesseBugModal();

            const sendBtn = document.getElementById('btn-bug-send');
            const consentEl = document.getElementById('bug-consent-check');
            const statusEl = document.getElementById('bug-submit-status');
            if (sendBtn) {
                sendBtn.onclick = async () => {
                    if (consentEl && !consentEl.checked) {
                        if (statusEl) {
                            statusEl.textContent = 'Bitte zuerst das Upload-Einverständnis anhaken.';
                            statusEl.className = 'text-xs font-mono text-red-400 min-h-[1.1rem] mb-2';
                        }
                        consentEl.focus();
                        return;
                    }
                    sendBtn.disabled = true;
                    sendBtn.textContent = 'SENDE…';
                    if (statusEl) {
                        statusEl.textContent = 'Übertrage Meldung ans Bug-Board…';
                        statusEl.className = 'text-xs font-mono text-yellow-400 min-h-[1.1rem] mb-2';
                    }
                    const desc = textArea ? textArea.value : '';
                    const includeShot = Boolean(document.getElementById('bug-include-screenshot')?.checked);
                    const errorType = autoErrorMsg || 'Manuelle Meldung';
                    await this.saveBugReport(errorType, desc, {
                        trigger,
                        consent: true,
                        diagnostics,
                        screenshotDataUrl: includeShot && capturedShot ? capturedShot.dataUrl : null
                    });
                    this.schliesseBugModal();
                };
            }
        },

        saveBugReport: async function(errorMsg, userDesc, options = {}) {
            const diagnostics = options.diagnostics || this.collectBugDiagnostics(options.trigger || 'manual', errorMsg);
            const cleanDesc = sanitizeBugText(userDesc || '', 1500) || 'Keine Beschreibung';
            const cleanError = sanitizeBugText(errorMsg || 'Manuelle Meldung', 1200);
            const consent = options.consent !== false;
            const screenshotDataUrl = options.screenshotDataUrl || null;

            const legacyReport = {
                timestamp: new Date().toISOString(),
                playerName: diagnostics.playerName || 'Unbekannt/Login',
                error: cleanError,
                description: cleanDesc,
                trigger: diagnostics.trigger,
                hasScreenshot: Boolean(screenshotDataUrl),
                gameState: {
                    view: diagnostics.view || 'null',
                    sector: diagnostics.sector || 'null',
                    caps: diagnostics.caps || 0,
                    lvl: diagnostics.lvl || 0
                },
                userAgent: diagnostics.userAgent
            };

            this.log('Sende Fehlerbericht ans Bug-Board...', 'text-yellow-400 blink-red');

            let notionOk = false;
            let notionUnconfigured = false;
            const endpoint = getEndpointUrl();
            if (consent && endpoint && typeof fetch === 'function') {
                const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
                const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;
                try {
                    const res = await fetch(endpoint, {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify({
                            consent: true,
                            trigger: diagnostics.trigger,
                            description: cleanDesc,
                            error: cleanError === 'Manuelle Meldung' ? '' : cleanError,
                            screenshotDataUrl,
                            diagnostics
                        }),
                        signal: controller ? controller.signal : undefined
                    });
                    if (res && res.ok) {
                        notionOk = true;
                    } else if (res && res.status === 503) {
                        notionUnconfigured = true;
                    }
                } catch (err) {
                    console.warn('Notion-Bug-Upload fehlgeschlagen:', err && err.message);
                } finally {
                    if (timeoutId) clearTimeout(timeoutId);
                }
            }

            let firebaseOk = false;
            if (typeof Network !== 'undefined' && Network.sendBugReport) {
                try {
                    firebaseOk = Boolean(await Network.sendBugReport(legacyReport));
                } catch (_) {
                    firebaseOk = false;
                }
            }

            if (notionOk) {
                this.log(
                    screenshotDataUrl ? '✅ Bug + Screenshot ans Notion-Board gemeldet.' : '✅ Bug ans Notion-Board gemeldet.',
                    'text-green-400 font-bold'
                );
                return true;
            }
            if (firebaseOk) {
                this.log(
                    notionUnconfigured
                        ? '⚠️ In Firebase gespeichert (Notion-Server braucht noch NOTION_TOKEN).'
                        : '⚠️ Im Spiel-Archiv gespeichert (Notion-Upload gerade offline).',
                    'text-yellow-400 font-bold'
                );
                return true;
            }
            this.log('❌ Bug report aktuell nicht möglich.', 'text-red-500 font-bold', {noBugButton: true});
            console.warn('Bug Report Senden fehlgeschlagen.');
            return false;
        }
    });
})();
