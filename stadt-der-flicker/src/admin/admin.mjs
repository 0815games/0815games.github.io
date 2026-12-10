// Verwaltung — lesend, absichtlich.
//
// Was sie darf: zeigen, wie viele Aushänge es gibt, welche Slots belegt sind,
// und die Version. Was sie nicht darf: Spielstände ändern, Rules umgehen,
// Feuer löschen. Ein Admin-Knopf, der Daten schreibt, ist ein Bug mit Berechtigung.
import { initializeApp, getApps, getAuth, onAuthStateChanged } from '../network/firebase-sdk.mjs';
import { getDatabase, ref, get } from '../network/firebase-sdk.mjs';
import { el, clear } from '../ui/dom.mjs';

const VERSION = '0.1.1';
const state = { config: null, app: null, auth: null, db: null, user: null, adminUid: null };

const root = document.getElementById('admin-root');
const panels = document.getElementById('admin-panels');
const topState = document.getElementById('admin-state');

bootstrap().catch(error => {
  panels.append(el('div', { class: 'panel' },
    el('h2', { text: 'Verwaltung nicht erreichbar' }),
    el('p', { class: 'hint', text: error?.message ?? String(error) }),
  ));
});

async function bootstrap() {
  const response = await fetch(`firebase/config.json?v=${VERSION}`, { cache: 'no-store' });
  if (!response.ok) throw new Error('firebase/config.json fehlt — siehe docs/FIREBASE-SETUP.md');
  const config = await response.json();
  state.config = config;
  state.adminUid = config.adminUid ?? null;

  state.app = getApps()[0] ?? initializeApp(config);
  state.auth = getAuth(state.app);
  state.db = getDatabase(state.app);

  onAuthStateChanged(state.auth, async user => {
    state.user = user;
    paintTopbar();
    await render();
  });

  document.getElementById('admin-refresh').addEventListener('click', () => render());
  await render();
}

async function render() {
  clear(panels);
  paintTopbar();

  if (!state.user) {
    panels.append(panel('Anmeldung', [
      'Die Verwaltung liest nur mit einem angemeldeten Konto.',
      'Bitte im Spiel anmelden und diese Seite neu laden.',
    ]));
    return;
  }

  const isAdmin = state.adminUid ? state.user.uid === state.adminUid : false;
  panels.append(panel('Konto', [
    `Angemeldet: ${state.user.email ?? state.user.uid}`,
    state.adminUid ? (isAdmin ? 'Rolle: Verwaltung' : 'Rolle: Spieler:in (nur Lesen)') : 'Rolle: nicht konfiguriert (adminUid fehlt)',
  ]));

  if (!isAdmin) {
    panels.append(panel('Leserechte', [
      'Aushänge und Zählungen sind nur der Verwaltung sichtbar.',
      'Das ist Absicht: ein öffentlicher Blick auf alle Spielstände wäre ein Datenleck.',
    ]));
    return;
  }

  await Promise.all([noticeStats(), saveStats(), presenceStats()]);
}

function panel(title, lines) {
  const node = el('div', { class: 'panel' }, el('h2', { text: title }));
  for (const line of lines) node.append(el('p', { class: 'hint', text: line }));
  return node;
}

async function noticeStats() {
  const box = panel('Aushänge', []);
  panels.append(box);
  try {
    const snapshot = await get(ref(state.db, 'notice'));
    const value = snapshot.val() ?? {};
    const perSlot = Object.entries(value).map(([slot, spots]) => `${slot}: ${Object.keys(spots ?? {}).length} Orte`);
    box.append(el('p', { class: 'hint', text: perSlot.length ? perSlot.join(' · ') : 'Keine Aushänge.' }));
  } catch (error) {
    box.append(el('p', { class: 'hint', text: `Nicht lesbar: ${error?.code ?? error}` }));
  }
}

async function saveStats() {
  const box = panel('Spielstände', ['Nur die Anzahl belegter Plätze, keine Inhalte.']);
  panels.append(box);
  try {
    const snapshot = await get(ref(state.db, 'saves'));
    const value = snapshot.val() ?? {};
    const users = Object.keys(value);
    const slots = users.reduce((sum, uid) => sum + Object.keys(value[uid]?.slots ?? {}).length, 0);
    box.append(el('p', { class: 'hint', text: `${users.length} Konten, ${slots} belegte Plätze.` }));
  } catch (error) {
    box.append(el('p', { class: 'hint', text: `Nicht lesbar: ${error?.code ?? error}` }));
  }
}

async function presenceStats() {
  const box = panel('Anwesenheit', ['Wer gerade die gemeinsame Werkstatt offen hat.']);
  panels.append(box);
  try {
    const snapshot = await get(ref(state.db, 'presence'));
    const value = snapshot.val() ?? {};
    const rows = Object.entries(value).flatMap(([slot, people]) => Object.values(people ?? {}).map(person => `${person?.name ?? 'Flicker'} (Platz ${slot})`));
    box.append(el('p', { class: 'hint', text: rows.length ? rows.join(' · ') : 'Niemand gerade.' }));
  } catch (error) {
    box.append(el('p', { class: 'hint', text: `Nicht lesbar: ${error?.code ?? error}` }));
  }
}

function paintTopbar() {
  clear(topState);
  topState.append(el('span', {}, `Version `, el('b', { text: VERSION })));
  topState.append(el('span', {}, state.user ? 'Konto verbunden' : 'Kein Konto'));
}
