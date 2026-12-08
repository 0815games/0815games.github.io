// „Neu in dieser Fassung“ — die Karte, die nach jedem Update einmal auftaucht.
//
// Vorher lagen die Patchnotes zwei Klicks tief im Tagebuch. Wer nicht
// zufällig nachsah, erfuhr nie, dass sich etwas geändert hat. Diese Karte
// schließt die Lücke: sie kommt von selbst, nennt die wichtigsten Punkte und
// verschwindet, sobald man sie bestätigt.

import { APP_VERSION, APP_VERSION_NAME, currentRelease, markVersionSeen } from './journal.js';

let card = null;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

const KIND_LABEL = { neu: 'Neu', besser: 'Besser', fix: 'Behoben', weg: 'Entfernt' };

/**
 * Zeigt die Karte. `entries` überschreibt den Changelog (für Tests und für
 * den Aufruf aus dem HUD, wo nur die aktuelle Fassung erscheint).
 */
export function showWhatsNew({ entries = null, version = APP_VERSION, name = APP_VERSION_NAME, releaseNotes = true } = {}) {
  const list = entries || (currentRelease()?.entries ?? []);
  if (!list.length) return null;
  hideWhatsNew();
  const el = document.createElement('div');
  el.className = 'whatsnew';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', `Neu in Fassung ${version}`);
  el.innerHTML = `
    <div class="wn-card" role="document">
    <div class="wn-head">
      <span class="wn-badge">Fassung ${escapeHtml(version)}</span>
      <small>${escapeHtml(name)}</small>
    </div>
    <h2 class="wn-title">Neu in dieser Fassung</h2>
    <ul class="wn-list">
      ${list.slice(0, 6).map(([kind, text]) => `
        <li class="t-${escapeHtml(kind)}"><i>${escapeHtml(KIND_LABEL[kind] || kind)}</i><span>${escapeHtml(text)}</span></li>`).join('')}
    </ul>
    ${list.length > 6 ? `<p class="wn-more">… und ${list.length - 6} weitere Punkte in den Patchnotes.</p>` : ''}
    <div class="wn-actions">
      ${releaseNotes ? '<button type="button" class="ghost" data-wn-all>Alle Patchnotes</button>' : ''}
      <button type="button" class="primary" data-wn-ok>Alles klar</button>
    </div>
    </div>`;
  document.body.append(el);
  card = el;
  requestAnimationFrame(() => el.classList.add('on'));
  el.querySelector('[data-wn-ok]')?.addEventListener('click', () => {
    markVersionSeen(version);
    hideWhatsNew();
  });
  el.querySelector('[data-wn-all]')?.addEventListener('click', () => {
    markVersionSeen(version);
    hideWhatsNew();
    window.dispatchEvent(new CustomEvent('stein:open-journal', { detail: { tab: 'patch' } }));
  });
  // Klick auf den Hintergrund schließt ebenfalls — und gilt als gesehen.
  el.addEventListener('click', e => {
    if (e.target === el) { markVersionSeen(version); hideWhatsNew(); }
  });
  return el;
}

export function hideWhatsNew() {
  if (!card) return;
  const el = card;
  card = null;
  el.classList.remove('on');
  setTimeout(() => el.remove(), 220);
}

export function isWhatsNewOpen() {
  return !!card;
}
