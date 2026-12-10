// DOM-Werkzeug. Klein, absichtlich ohne Framework.
//
// Zwei harte Regeln, die hier durchgesetzt werden:
//   1. Kein `innerHTML` mit Nutzerdaten. Text geht durch `textContent`.
//   2. Kein natives `alert`/`confirm`/`prompt`. Dialoge kommen aus dialog.mjs.

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
    else if (key === 'aria') for (const [a, v] of Object.entries(value)) node.setAttribute(`aria-${a}`, v);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat(4)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** Sicherer Textknoten. Nutze das, wenn du nie über die Herkunft nachdenken willst. */
export function text(value) {
  return document.createTextNode(String(value ?? ''));
}

export function clear(node) {
  while (node?.firstChild) node.removeChild(node.firstChild);
}

/** Fokus zurückgeben — Pflicht nach jedem Dialog. */
export function focusLater(target) {
  if (!target) return;
  requestAnimationFrame(() => {
    try { target.focus({ preventScroll: true }); } catch { /* egal */ }
  });
}

export function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/** Bewegung, die respektiert, dass manche Leute keine wollen. */
export function withMotion(fn, reduced = prefersReducedMotion()) {
  if (reduced) return undefined;
  return fn();
}

export function formatTime(minutes) {
  const value = Math.max(0, Math.round(minutes));
  if (value === 0) return 'keine Zeit';
  if (value === 1) return '1 Stunde';
  return `${value} Stunden`;
}
