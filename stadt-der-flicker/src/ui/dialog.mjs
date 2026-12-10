// Eigene Dialoge statt alert/confirm/prompt.
//
// Ein Dialog hat genau einen Besitzer, einen Fokus, einen Rückweg. Er hängt im
// Hauptcontainer (nicht in <body>), damit Header und Kopfzeile erreichbar
// bleiben. Escape schließt, Enter bestätigt die Hauptaktion, der Fokus kehrt
// zum Auslöser zurück.
import { el, clear, focusLater } from './dom.mjs';

let current = null;

export class GameDialog {
  static get openDialog() {
    return current;
  }

  static info({ title, body = '', note = '', action = 'Verstanden', owner = null }) {
    return GameDialog.show({ title, body, note, action, owner, kind: 'info' });
  }

  /** Bestätigung mit zwei Wegen. Heißt absichtlich `ask`, nicht `confirm`:
   *  der Name `confirm` würde beim Lesen an window.confirm erinnern. */
  static ask({ title, body = '', note = '', confirm = 'Ja', cancel = 'Nein', owner = null }) {
    return GameDialog.show({ title, body, note, confirm, cancel, owner, kind: 'ask' });
  }

  static show({ title, body = '', note = '', action = null, confirm = null, cancel = null, owner = null, kind = 'info' }) {
    GameDialog.close();
    return new Promise(resolve => {
      const host = document.getElementById('main-content') ?? document.body;
      const titleId = 'dialog-title';
      const bodyId = 'dialog-body';
      const primary = el('button', {
        class: 'btn btn-primary',
        type: 'button',
        text: confirm ?? action ?? 'Verstanden',
        'aria-describedby': bodyId,
      });
      const secondary = cancel
        ? el('button', { class: 'btn btn-ghost', type: 'button', text: cancel })
        : null;

      const panel = el(
        'div',
        { class: 'dialog-panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId, 'aria-describedby': bodyId },
        el('p', { class: 'dialog-kicker', text: kind === 'confirm' ? 'Bevor du weitermachst' : 'Notiz' }),
        el('h2', { id: titleId, text: title }),
        body ? el('p', { id: bodyId, class: 'dialog-body', text: body }) : el('p', { id: bodyId, class: 'dialog-body', hidden: true }),
        note ? el('p', { class: 'dialog-note', text: note }) : null,
        el('div', { class: 'dialog-actions' }, secondary, primary),
      );
      const backdrop = el('div', { class: 'dialog-backdrop' }, panel);

      const finish = value => {
        document.removeEventListener('keydown', onKey, true);
        backdrop.classList.add('is-closing');
        const remove = () => backdrop.remove();
        setTimeout(remove, 120);
        current = null;
        focusLater(owner);
        resolve(value);
      };

      const onKey = event => {
        if (event.key === 'Escape') { event.stopPropagation(); finish(false); }
        if (event.key === 'Enter' && event.target === document.body) { event.preventDefault(); finish(true); }
        if (event.key === 'Tab') {
          const focusables = [...panel.querySelectorAll('button, [href], input, select, textarea')].filter(n => !n.disabled);
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      };

      primary.addEventListener('click', () => finish(true));
      secondary?.addEventListener('click', () => finish(false));
      backdrop.addEventListener('click', event => { if (event.target === backdrop) finish(false); });
      document.addEventListener('keydown', onKey, true);

      host.append(backdrop);
      current = backdrop;
      focusLater(primary);
    });
  }

  static close() {
    if (!current) return;
    current.remove();
    current = null;
  }
}

/** Sehr kurze Rückmeldung ohne Dialog — für Erfolge, die man sonst übersieht. */
export function toast(message, { tone = 'ok', ms = 2400 } = {}) {
  const host = document.getElementById('toast-host') ?? document.body;
  const node = el('p', { class: `toast toast-${tone}`, role: 'status', text: message });
  host.append(node);
  setTimeout(() => {
    node.classList.add('is-leaving');
    setTimeout(() => node.remove(), 200);
  }, ms);
  return node;
}
