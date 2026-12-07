// Stein & Stahl — Einstellungen als Oberfläche.
// Baut die Schalter aus SETTING_GROUPS und hält sie mit dem gespeicherten
// Zustand synchron. Wird an zwei Stellen benutzt: im Startbildschirm und als
// eigener Reiter im Tagebuch.

import { SETTING_GROUPS, describeValue } from './settings.js';

function controlHtml(item, settings) {
  const value = settings[item.key];
  if (item.type === 'toggle') {
    return `<label class="set-switch">
      <input type="checkbox" data-set="${item.key}" ${value ? 'checked' : ''}>
      <span class="set-track" aria-hidden="true"><i></i></span>
      <span class="set-state" data-set-value="${item.key}">${value ? 'an' : 'aus'}</span>
    </label>`;
  }
  if (item.type === 'range') {
    return `<div class="set-range">
      <input type="range" data-set="${item.key}" min="${item.min}" max="${item.max}"
        step="${item.step}" value="${Number(value)}" aria-label="${item.label}">
      <b data-set-value="${item.key}">${describeValue(item, value)}</b>
    </div>`;
  }
  return `<div class="set-choice" role="radiogroup" aria-label="${item.label}">
    ${item.options.map(([opt, label]) => `<button type="button" data-set="${item.key}"
      data-set-value="${opt}" role="radio"
      aria-checked="${opt === value}"
      class="${opt === value ? 'on' : ''}">${label}</button>`).join('')}
  </div>`;
}

/** Alle Gruppen als HTML. `only` beschränkt auf eine Gruppe. */
export function settingsHtml(settings, only = null) {
  const groups = SETTING_GROUPS.filter(g => !only || g.id === only);
  return groups.map(group => `<section class="set-group" data-group="${group.id}">
    <h3>${group.title}</h3>
    ${group.items.map(item => `<div class="set-row" data-item="${item.key}">
      <div class="set-label">
        <b>${item.label}</b>
        ${item.hint ? `<small>${item.hint}</small>` : ''}
      </div>
      ${controlHtml(item, settings)}
    </div>`).join('')}
  </section>`).join('');
}

/** Werte ohne Neuaufbau der Oberfläche nachziehen. */
export function syncSettings(root, settings) {
  if (!root) return;
  for (const group of SETTING_GROUPS) {
    for (const item of group.items) {
      const row = root.querySelector(`.set-row[data-item="${item.key}"]`);
      if (!row) continue;
      const value = settings[item.key];
      if (item.type === 'toggle') {
        const box = row.querySelector('input[type="checkbox"]');
        if (box) box.checked = !!value;
      } else if (item.type === 'range') {
        const range = row.querySelector('input[type="range"]');
        if (range) range.value = String(value);
      }
      row.querySelectorAll('button[data-set-value]').forEach(btn => {
        const on = String(btn.dataset.setValue) === String(value);
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      const out = row.querySelector('b[data-set-value], .set-state[data-set-value]');
      if (out) out.textContent = describeValue(item, value);
    }
  }
}

/** Rohwerte aus dem DOM in den richtigen Typ bringen (Zahl bleibt Zahl). */
function coerce(item, raw) {
  if (item.type === 'toggle') return raw === true || raw === 'true' || raw === 'on';
  if (item.type === 'range') return Number(raw);
  const hit = (item.options || []).find(o => String(o[0]) === String(raw));
  if (!hit) return raw;
  return typeof hit[0] === 'number' ? Number(hit[0]) : hit[0];
}

/**
 * Schalter verdrahten. `onChange(key, wert)` bekommt den schon umgewandelten
 * Wert; das Zurückgeben des neuen Zustands ist nicht nötig.
 */
export function bindSettings(root, onChange) {
  if (!root) return;
  for (const group of SETTING_GROUPS) {
    for (const item of group.items) {
      const row = root.querySelector(`.set-row[data-item="${item.key}"]`);
      if (!row) continue;
      if (item.type === 'toggle') {
        row.querySelector('input[type="checkbox"]')?.addEventListener('change', ev => {
          onChange(item.key, coerce(item, ev.target.checked));
        });
      } else if (item.type === 'range') {
        row.querySelector('input[type="range"]')?.addEventListener('input', ev => {
          onChange(item.key, coerce(item, ev.target.value));
        });
      } else {
        row.querySelectorAll('button[data-set-value]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (btn.dataset.set === 'reset-settings') return;
            onChange(item.key, coerce(item, btn.dataset.setValue));
          });
        });
      }
    }
  }
}
