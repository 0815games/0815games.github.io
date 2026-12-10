// Views: Anmelden, Plätze, Stadt, Kittbuch, Einstellungen, Fehlerbericht.
//
// Jede View ist eine Funktion `render*(context)`, die ein Element zurückgibt.
// Kein innerHTML, keine Template-Strings mit Daten. Alle Texte gehen durch
// el()/textContent, damit ein Name mit < oder & nichts anrichten kann.
import { el, $, clear, formatTime } from './dom.mjs';
import { GameDialog, toast } from './dialog.mjs';
import { CORE, MATERIALS, TOOLS, REPAIR_KINDS, KITTBUCH, SEASONS, spotLabel, spotTone, missingText } from '../data/data.mjs';
import { SLOT_IDS, slotSummary } from '../game/city.mjs';
import { summarize } from '../game/workshop.mjs';

const seasonTitle = season => KITTBUCH.seasons?.[season]?.title ?? season;
const seasonSubtitle = season => KITTBUCH.seasons?.[season]?.subtitle ?? '';

/* ------------------------------------------------------------------ Login */

export function renderLogin(ctx) {
  const view = el('section', { class: 'view view-login' });

  const error = el('p', { class: 'form-error', id: 'login-error', role: 'alert', hidden: true });
  const email = el('input', { type: 'email', name: 'email', autocomplete: 'username', required: true, placeholder: 'du@beispiel.de' });
  const password = el('input', { type: 'password', name: 'password', autocomplete: 'current-password', required: true, minlength: '6', placeholder: 'mindestens 6 Zeichen' });

  const submit = el('button', { class: 'btn btn-primary', type: 'submit', text: 'Anmelden' });
  const register = el('button', { class: 'btn', type: 'button', text: 'Konto anlegen' });

  let mode = 'login';
  register.addEventListener('click', () => {
    mode = mode === 'login' ? 'register' : 'login';
    submit.textContent = mode === 'login' ? 'Anmelden' : 'Konto anlegen';
    register.textContent = mode === 'login' ? 'Konto anlegen' : 'Ich habe schon ein Konto';
  });

  const form = el(
    'form',
    {
      class: 'form',
      id: 'login-form',
      novalidate: true,
      onsubmit: async event => {
        event.preventDefault();
        error.hidden = true;
        const values = { email: email.value.trim(), password: password.value };
        if (!values.email || !values.password) {
          error.textContent = 'E-Mail und Passwort fehlen.';
          error.hidden = false;
          return;
        }
        if (values.password.length < 6) {
          error.textContent = 'Das Passwort braucht mindestens 6 Zeichen.';
          error.hidden = false;
          return;
        }
        submit.disabled = true;
        submit.textContent = mode === 'login' ? 'Melde an …' : 'Lege an …';
        const result = await ctx.onAuth(mode, values);
        submit.disabled = false;
        submit.textContent = mode === 'login' ? 'Anmelden' : 'Konto anlegen';
        if (!result.ok) {
          error.textContent = authMessage(result.error);
          error.hidden = false;
        }
      },
    },
    el('label', { class: 'field' }, el('span', { text: 'E-Mail' }), email),
    el('label', { class: 'field' }, el('span', { text: 'Passwort' }), password),
    error,
    el('div', { class: 'form-actions' }, submit, register),
  );

  const net = el('p', { class: 'net-state', text: ctx.network?.configured ? 'Verbinde …' : 'Ohne Konto: dein Stand bleibt auf diesem Gerät.' });

  const panel = el(
    'div',
    { class: 'panel login-panel' },
    el('p', { class: 'kicker', text: 'Stadt der Flicker' }),
    el('h1', {}, 'Der Krieg ist vorbei.', el('br'), 'Jetzt kommt die Arbeit.'),
    el('p', { class: 'lede', text: CORE.description }),
    form,
    el(
      'div',
      { class: 'prelogin-tools' },
      el('button', { class: 'link-btn', type: 'button', text: 'Ohne Konto spielen', onclick: () => ctx.onLocal() }),
      el('button', { class: 'link-btn', type: 'button', text: 'Diagnose', onclick: () => ctx.onDiagnostics() }),
      el('button', { class: 'link-btn', type: 'button', text: 'Problem melden', onclick: () => ctx.onBug() }),
    ),
    net,
  );

  const aside = el(
    'aside',
    { class: 'panel login-aside' },
    el('p', { class: 'kicker', text: 'Was du hier tust' }),
    el('ul', { class: 'plain-list' },
      el('li', { text: 'Flicken statt fechten. Niemand wird besiegt, nur instand gesetzt.' }),
      el('li', { text: 'Zeit ist die einzige Grenze. Jede Reparatur ist eine Entscheidung darüber, was liegen bleibt.' }),
      el('li', { text: 'Ein Provisorium ist ehrlich. Es hält nur nicht ewig — und das sieht man.' }),
      el('li', { text: 'Das Kittbuch schreibt mit. Es ist dein Charakterbogen.' }),
    ),
  );

  view.append(panel, aside);
  setTimeout(() => email.focus({ preventScroll: true }), 120);
  return view;
}

function authMessage(code) {
  const map = {
    'auth/invalid-email': 'Diese E-Mail sieht nicht richtig aus.',
    'auth/missing-password': 'Das Passwort fehlt.',
    'auth/weak-password': 'Das Passwort ist zu kurz. Sechs Zeichen, mindestens.',
    'auth/email-already-in-use': 'Für diese E-Mail gibt es schon ein Konto. Melde dich an.',
    'auth/invalid-credential': 'E-Mail oder Passwort stimmt nicht.',
    'auth/wrong-password': 'E-Mail oder Passwort stimmt nicht.',
    'auth/user-not-found': 'Für diese E-Mail gibt es noch kein Konto.',
    'auth/too-many-requests': 'Zu viele Versuche. Warte einen Moment.',
    'auth/network-request-failed': 'Das Netz antwortet nicht. Du kannst auch ohne Konto spielen.',
    'nicht-verbunden': 'Keine Verbindung zum Konto-Server. Spiel ohne Konto — es geht alles außer der gemeinsamen Werkstatt.',
  };
  return map[code] ?? `Das hat nicht geklappt (${code ?? 'unbekannt'}).`;
}

/* ------------------------------------------------------------------ Slots */

export function renderSlots(ctx) {
  const view = el('section', { class: 'view view-slots' });
  const grid = el('ol', { class: 'slot-grid', id: 'slot-grid', 'aria-label': 'Speicherplätze' });

  for (const slot of SLOT_IDS) {
    const save = ctx.readSlot(slot);
    const info = slotSummary(save);
    const button = el(
      'button',
      {
        class: `slot${info.empty ? ' is-empty' : ''}${ctx.currentSlot === slot ? ' is-active' : ''}`,
        type: 'button',
        'data-action': `slot-${slot}`,
        onclick: () => ctx.onSlot(slot),
      },
      el('span', { class: 'slot-num', text: `Platz ${slot}` }),
      el('span', { class: 'slot-title', text: info.title }),
      el('span', { class: 'slot-meta', text: info.meta }),
    );
    grid.append(el('li', {}, button));
  }

  const sync = el('span', { class: `sync-pill${ctx.network?.online ? ' is-saved' : ' is-local'}`, text: ctx.syncLabel?.() ?? 'Nur auf diesem Gerät' });
  const logout = el('button', { class: 'btn btn-ghost', type: 'button', text: 'Abmelden', hidden: !ctx.network?.user, onclick: () => ctx.onLogout() });

  const head = el(
    'div',
    { class: 'view-head' },
    el('div', {},
      el('p', { class: 'kicker', text: 'Vor der Werkstatt' }),
      el('h1', { text: 'Welche Stadt?' }),
      el('p', { class: 'lede', text: 'Fünf Plätze. Jeder Platz ist eine eigene Stadt — auf diesem Gerät, und wenn du angemeldet bist, auch in der gemeinsamen Werkstatt.' }),
    ),
    el('div', { class: 'view-head-tools' }, sync, logout),
  );

  const sharedState = el('p', { class: 'shared-state', id: 'shared-state', text: ctx.notices?.length ? `${ctx.notices.length} Aushänge` : 'Kein Aushang in Sicht.' });
  const noticeList = el('ul', { class: 'notice-list', id: 'notice-list' });
  for (const notice of ctx.notices ?? []) {
    noticeList.append(
      el('li', { class: 'notice' },
        el('span', {}, el('b', { text: notice.name }), ` · ${citySpotLabel(notice.spotId)}`),
        el('span', { text: REPAIR_KINDS[notice.kind]?.label ?? notice.kind }),
      ),
    );
  }
  if (!noticeList.firstChild) {
    noticeList.append(el('li', { class: 'notice', text: 'Noch nichts ausgehängt. Repariere etwas und häng es auf.' }));
  }

  const shared = el(
    'div',
    { class: 'panel shared-panel' },
    el('div', { class: 'shared-head' }, el('h2', { text: 'Gemeinsame Werkstatt' }), sharedState),
    el('p', { class: 'shared-copy', text: 'Angemeldete Spieler:innen hängen an die Orte, die sie geflickt haben, einen Zettel. Geteilt werden nur Ort, Art der Reparatur und ein Name — kein Freitext, keine Uhrzeit. Ein Aushang ist ein Hinweis, kein Chat.' }),
    noticeList,
  );

  view.append(head, grid, shared);
  return view;
}

const citySpotLabel = id => CORE.city?.spots?.[id]?.label ?? id;

/* ------------------------------------------------------------------ Stadt */

export function renderCity(ctx, ui = {}) {
  const state = ctx.state;
  const view = el('section', { class: 'view view-city' });
  const summary = summarize(state);

  const head = el(
    'div',
    { class: 'city-head' },
    el('div', {},
      el('p', { class: 'kicker', id: 'city-season', text: `${seasonTitle(state.season)} · Tag ${state.day}` }),
      el('h1', { id: 'city-title', text: 'Die Stadt um halb sechs' }),
      el('p', { class: 'lede', id: 'city-lede', text: seasonSubtitle(state.season) }),
    ),
    el('div', { class: 'city-numbers', 'aria-live': 'polite' },
      counter('num-people', state.city.people, 'Menschen'),
      counter('num-done', summary.completed, 'hergerichtet'),
      counter('num-warmth', state.city.warmth, 'Wärme', 'counter-cold'),
    ),
  );

  const map = el('ol', { class: 'map', id: 'map', 'aria-label': 'Orte in der Stadt' });
  for (const spot of Object.values(state.city.spots)) {
    const tone = spotTone(spot);
    map.append(
      el('li', {},
        el('button', {
          class: `spot${ui.selected === spot.id ? ' is-selected' : ''}`,
          type: 'button',
          'data-spot': spot.id,
          'data-area': spot.area,
          'data-tone': tone,
          'data-action': `spot-${spot.id}`,
          onclick: () => ctx.onSelectSpot(spot.id),
          'aria-pressed': ui.selected === spot.id ? 'true' : 'false',
        },
          el('span', { class: 'spot-name', text: spot.label }),
          el('span', { class: 'spot-state', text: spotLabel(spot) }),
          spot.hand ? el('span', { class: 'spot-hand', text: spot.hand }) : null,
        ),
      ),
    );
  }

  const weather = el('p', { class: 'weather', id: 'city-weather', text: KITTBUCH.weather?.[state.season] ?? CORE.wordField[0] });
  const bench = el('aside', { class: 'bench', id: 'bench', 'aria-live': 'polite' });
  renderBench(bench, ctx, ui);

  const layout = el('div', { class: 'city-layout' },
    el('div', { class: 'map-wrap' }, map, weather),
    bench,
  );

  const fill = el('i', { id: 'day-fill' });
  fill.style.width = `${Math.max(0, Math.min(100, (state.time / Math.max(1, state.seasonLength)) * 100))}%`;
  const dayBar = el('div', { class: 'day-bar' },
    el('div', { class: 'day-clock' },
      el('span', { class: 'day-label' }, 'Tag ', el('b', { id: 'day-number', text: String(state.day) })),
      el('span', { class: 'day-time', id: 'day-time', text: `${formatTime(state.time)} übrig` }),
    ),
    el('div', { class: 'day-progress', 'aria-hidden': 'true' }, fill),
    el('div', { class: 'day-actions' },
      el('button', { class: 'btn btn-ghost', type: 'button', text: 'Kittbuch', onclick: () => ctx.onKittbuch() }),
      el('button', { class: 'btn btn-primary', type: 'button', text: 'Tag beenden', 'data-action': 'end-day', onclick: () => ctx.onEndDay() }),
    ),
  );

  view.append(head, layout, dayBar);
  return view;
}

function counter(id, value, label, extra = '') {
  return el('div', { class: `counter ${extra}`.trim() },
    el('span', { id, text: String(value) }),
    el('small', { text: label }),
  );
}

function renderBench(bench, ctx, ui) {
  clear(bench);
  const state = ctx.state;
  const spot = state.city.spots[ui.selected];
  bench.append(
    el('p', { class: 'kicker', text: 'Werkbank' }),
    el('h2', { id: 'bench-title', text: spot ? spot.label : 'Wähle einen Ort' }),
    el('p', { class: 'bench-copy', id: 'bench-copy', text: spot ? (state.season === 'winter' ? spot.winterLine : spot.line) : 'Fünf Stellen sind kaputt. Du wirst nicht alle retten, und das ist der Punkt.' }),
  );

  if (!spot) return;

  const body = el('div', { class: 'bench-body', id: 'bench-body' });
  body.append(el('p', { class: 'bench-who', text: spot.who }));

  const needs = el('div', { class: 'needs' });
  for (const id of spot.needs) {
    const have = (state.stock[id] ?? 0) > 0;
    needs.append(el('span', { class: `need${have ? '' : ' is-missing'}`, text: `${MATERIALS[id]?.label ?? id} ${have ? '' : '— fehlt'}`.trim() }));
  }
  body.append(needs);

  if (spot.state === 'fertig') {
    body.append(el('p', { class: 'bench-line', text: spot.fixKind === 'instandbesetzung' ? 'Übergeben. Jemand anderes macht es weiter.' : 'Steht. Du hast es gemacht.' }));
    const hire = el('button', { class: 'btn btn-ghost', type: 'button', text: 'Notiz dazu lesen', onclick: () => ctx.onKittbuch() });
    body.append(hire);
    bench.append(body);
    return;
  }

  const kinds = el('div', { class: 'kind-list' });
  for (const [id, def] of Object.entries(REPAIR_KINDS)) {
    const cost = state.city.costs[id] ?? 0;
    const afford = state.time >= cost;
    const missing = spot.needs.filter(m => (state.stock[m] ?? 0) <= 0);
    const blocked = !afford || missing.length > 0 || (id === 'instandbesetzung' && !ctx.hasTender?.(spot.id));
    const note = missing.length ? `${missingText(missing)} fehlt` : !afford ? `${formatTime(cost)} — hast du nicht` : id === 'instandbesetzung' && !ctx.hasTender?.(spot.id) ? 'Braucht eine Übergabe an jemanden' : def.note;

    kinds.append(
      el('button', {
        class: 'kind',
        type: 'button',
        'data-action': `repair-${id}-${spot.id}`,
        disabled: blocked,
        'aria-disabled': blocked ? 'true' : 'false',
        onclick: () => ctx.onRepair(spot.id, id),
      },
        el('span', { class: 'kind-head' },
          el('span', { class: 'kind-name', text: def.label }),
          el('span', { class: 'kind-cost', text: formatTime(cost) }),
        ),
        el('span', { class: 'kind-note', text: def.note }),
        blocked && note !== def.note ? el('span', { class: 'kind-why', text: note }) : null,
      ),
    );
  }
  body.append(kinds);
  bench.append(body);
}

/* ------------------------------------------------------------------ Kittbuch */

export function renderKittbuch(ctx) {
  const state = ctx.state;
  const view = el('section', { class: 'view view-kittbuch' });
  const summary = summarize(state);

  const head = el('div', { class: 'view-head' },
    el('div', {},
      el('p', { class: 'kicker', text: 'Kittbuch' }),
      el('h1', { text: 'Deine Handschrift' }),
      el('p', { class: 'lede', text: 'Kein Charakterbogen mit Zahlen. Eine Liste von Dingen, die jetzt halten — und von Dingen, die du liegen gelassen hast.' }),
    ),
    el('div', { class: 'view-head-tools' },
      el('button', { class: 'btn', type: 'button', text: 'Als Text sichern', onclick: () => ctx.onExport() }),
      el('button', { class: 'btn btn-ghost', type: 'button', text: 'Zurück', onclick: () => ctx.onBack() }),
    ),
  );

  const stats = el('div', { class: 'kitt-summary' },
    stat(summary.completed, 'Orte halten'),
    stat(summary.provisional, 'nur geflickt'),
    stat(summary.handed, 'übergeben'),
    stat(state.city.people, 'Menschen geblieben'),
    stat(state.city.warmth, 'Wärme'),
  );

  const list = el('ol', { class: 'receipt-list', id: 'receipt-list', 'aria-label': 'Reparaturen in zeitlicher Reihenfolge' });
  const receipts = [...state.city.receipts].sort((a, b) => a.day - b.day);
  if (receipts.length === 0) {
    list.append(el('li', { class: 'receipt-empty', text: 'Noch nichts. Das Kittbuch fängt beim ersten Flicken an.' }));
  }
  for (const receipt of receipts) {
    list.append(
      el('li', { class: 'receipt', 'data-kind': receipt.kind },
        el('span', { class: 'receipt-day', text: `Tag ${receipt.day}` }),
        el('span', { class: 'receipt-text' }, el('b', { text: receipt.spotLabel }), ` — ${TOOLS[receipt.tool]?.verb ?? 'gefixt'}`),
        el('span', { class: 'receipt-kind', text: REPAIR_KINDS[receipt.kind]?.label ?? receipt.kind }),
      ),
    );
  }

  const handwriting = el('ul', { class: 'handwriting-list', id: 'handwriting-list' });
  for (const line of handwritingOf(state)) handwriting.append(el('li', { text: line.text, ...(line.bold ? { class: 'is-bold' } : {}) }));

  view.append(head, stats, list,
    el('div', { class: 'panel kitt-handwriting' },
      el('h2', { text: 'Deine Handschrift' }),
      el('p', { class: 'shared-copy', text: 'Aus deinen Reparaturen abgeleitet — nicht eingestellt, nicht gewählt.' }),
      handwriting,
    ),
  );
  return view;
}

function stat(value, label) {
  return el('div', { class: 'kitt-stat' }, el('span', { text: String(value) }), el('small', { text: label }));
}

/** Ableitung, keine Auswahl: die Stadt beschreibt, wie du arbeitest. */
export function handwritingOf(state) {
  const receipts = state.city.receipts;
  const count = kind => receipts.filter(r => r.kind === kind).length;
  const lines = [];
  if (count('provisorium') >= 2) lines.push({ text: 'Man kennt dich für Flickwerk. Es hält, aber man sieht es.' });
  if (count('instandsetzung') >= 2) lines.push({ text: 'Man kennt dich für Arbeit, die man nicht mehr anfassen muss.' });
  if (count('instandbesetzung') >= 1) lines.push({ text: 'Man kennt dich dafür, dass du Dinge weitergibst, statt sie zu behalten.' });
  if (state.city.legacy >= 2) lines.push({ text: 'Zwei Häuser sind nicht mehr deine. Das ist der Punkt.' });
  if (receipts.length === 0) lines.push({ text: 'Noch keine Handschrift. Das Kittbuch ist leer, nicht unentschieden.' });
  return lines;
}

/* ------------------------------------------------------------------ Settings */

export function renderSettings(ctx) {
  const state = ctx.state;
  const view = el('section', { class: 'view view-settings' });
  const head = el('div', { class: 'view-head' },
    el('div', {},
      el('p', { class: 'kicker', text: 'Einstellungen' }),
      el('h1', { text: 'Wie es sich anfühlen soll' }),
      el('p', { class: 'lede', text: 'Alles hier lässt sich jederzeit ändern. Nichts davon kostet Zeit im Spiel.' }),
    ),
    el('div', { class: 'view-head-tools' }, el('button', { class: 'btn btn-ghost', type: 'button', text: 'Zurück', onclick: () => ctx.onBack() })),
  );

  const motion = el('fieldset', { class: 'radio-set' }, el('legend', { text: 'Animationen' }));
  for (const [value, label, small] of [
    ['auto', 'Wie das System', 'respektiert „Bewegung reduzieren"'],
    ['full', 'Volle Bewegung', 'Kapitelwechsel, Federn, Ebenen'],
    ['reduced', 'Ruhig', 'nur Zustandswechsel, keine Kamerafahrt'],
  ]) {
    const input = el('input', { type: 'radio', name: 'motion', value });
    input.checked = (state?.profile.reducedMotion ?? 'auto') === value;
    input.addEventListener('change', () => ctx.onSetting('reducedMotion', value));
    motion.append(el('label', { class: 'radio' }, input, el('span', {}, label, el('small', { text: small }))));
  }

  const sound = el('input', { type: 'checkbox', id: 'setting-sound' });
  sound.checked = state?.profile.sound ?? true;
  sound.addEventListener('change', () => ctx.onSetting('sound', sound.checked));

  const afk = el('input', { type: 'checkbox', id: 'setting-afk' });
  afk.checked = ctx.afkEnabled ?? true;
  afk.addEventListener('change', () => ctx.onSetting('afk', afk.checked));

  const left = el('div', { class: 'panel' },
    el('h2', { text: 'Bewegung' }), motion,
    el('h2', { text: 'Klang' }),
    el('label', { class: 'switch' }, sound, el('span', {}, 'Werkstattgeräusche', el('small', { text: 'prozedural erzeugt, keine Dateien' }))),
    el('h2', { text: 'AFK' }),
    el('label', { class: 'switch' }, afk, el('span', {}, 'Bei Inaktivität pausieren', el('small', { text: 'nach 5 Minuten ohne Eingabe' }))),
    el('p', { class: 'hint', id: 'afk-state', text: ctx.afkActive ? 'Pausiert.' : 'Das Spiel läuft.' }),
  );

  const account = el('p', { class: 'hint', id: 'settings-account', text: ctx.network?.user ? `Angemeldet als ${ctx.network.user.name || ctx.network.user.email}` : 'Nicht angemeldet. Dein Stand bleibt auf diesem Gerät.' });
  const loginBtn = el('button', { class: 'btn', type: 'button', text: 'Anmelden', onclick: () => ctx.onLogin() });
  const logoutBtn = el('button', { class: 'btn btn-ghost', type: 'button', text: 'Abmelden', hidden: !ctx.network?.user, onclick: () => ctx.onLogout() });

  const right = el('div', { class: 'panel' },
    el('h2', { text: 'Konto' }), account,
    el('div', { class: 'form-actions' }, loginBtn, logoutBtn),
    el('h2', { text: 'Speicherplatz' }),
    el('p', { class: 'hint' }, 'Dein Spielstand liegt auf Platz ', el('b', { text: String(ctx.currentSlot ?? '–') }), '. Beim Wechsel wird der aktuelle Stand zuerst gesichert.'),
    el('div', { class: 'form-actions' }, el('button', { class: 'btn', type: 'button', text: 'Plätze wechseln', onclick: () => ctx.onSlots() })),
    el('h2', { text: 'Was hier nicht passiert' }),
    el('ul', { class: 'plain-list tight' },
      el('li', { text: 'Kein Freitext an andere Spieler:innen.' }),
      el('li', { text: 'Keine Uhrzeiten, keine E-Mail-Adressen im Aushang.' }),
      el('li', { text: 'Kein Fortschritt, der ohne dein Zutun verloren geht.' }),
    ),
  );

  view.append(head, el('div', { class: 'settings-grid' }, left, right));
  return view;
}

/* ------------------------------------------------------------------ Bug */

export function renderBug(ctx) {
  const view = el('section', { class: 'view view-bug' });
  const did = el('textarea', { name: 'did', rows: 2, maxlength: '400', required: true, placeholder: 'z. B. „Am Brunnen ein Provisorium gesetzt und dann den Tag beendet"' });
  const happened = el('textarea', { name: 'happened', rows: 2, maxlength: '400', required: true, placeholder: 'z. B. „Der Brunnen ist sofort wieder verfallen"' });
  const attach = el('input', { type: 'checkbox', name: 'attachDiagnostics' });
  attach.checked = true;
  const error = el('p', { class: 'form-error', id: 'bug-error', role: 'alert', hidden: true });
  const status = el('p', { class: 'hint', id: 'bug-status' });
  const pre = el('pre', { id: 'bug-diagnostics', tabindex: '0', text: ctx.diagnostics() });

  const severity = el('fieldset', { class: 'radio-set' }, el('legend', { text: 'Wie schlimm?' }));
  for (const [value, label, small] of [
    ['stoerend', 'Störend', 'spielbar, aber falsch'],
    ['blockierend', 'Blockierend', 'ich komme nicht weiter'],
    ['datenverlust', 'Datenverlust', 'etwas ist weg'],
  ]) {
    const input = el('input', { type: 'radio', name: 'severity', value });
    if (value === 'stoerend') input.checked = true;
    severity.append(el('label', { class: 'radio' }, input, el('span', {}, label, el('small', { text: small }))));
  }

  const send = el('button', { class: 'btn btn-primary', type: 'submit', text: 'Bericht senden' });
  const copy = el('button', { class: 'btn', type: 'button', text: 'Kopieren' });

  const form = el('form', {
    class: 'form bug-form',
    id: 'bug-form',
    novalidate: true,
    onsubmit: async event => {
      event.preventDefault();
      error.hidden = true;
      if (!did.value.trim() || !happened.value.trim()) {
        error.textContent = 'Ohne „was getan" und „was passiert" kann niemand etwas finden.';
        error.hidden = false;
        return;
      }
      send.disabled = true;
      send.textContent = 'Sende …';
      const result = await ctx.onBugSubmit({
        did: did.value.trim().slice(0, 400),
        happened: happened.value.trim().slice(0, 400),
        severity: form.querySelector('input[name="severity"]:checked')?.value ?? 'stoerend',
        diagnostics: attach.checked ? ctx.diagnostics() : '',
      });
      send.disabled = false;
      send.textContent = 'Bericht senden';
      if (result.ok) {
        status.textContent = result.wo === 'lokal'
          ? 'Gesichert auf diesem Gerät. Ohne Anmeldung geht der Bericht nicht ins Netz — kopiere ihn, wenn er weiter soll.'
          : 'Angekommen. Danke — das war hilfreich.';
        did.value = '';
        happened.value = '';
      } else {
        error.textContent = result.error === 'nicht-konfiguriert'
          ? 'Es ist kein Bug-Board verbunden. Kopiere den Bericht — er ist vollständig.'
          : `Senden fehlgeschlagen (${result.error}). Kopieren geht immer.`;
        error.hidden = false;
      }
    },
  },
    el('label', { class: 'field' }, el('span', { text: 'Was hast du getan?' }), did),
    el('label', { class: 'field' }, el('span', { text: 'Was ist passiert?' }), happened),
    severity,
    el('label', { class: 'switch' }, attach, el('span', {}, 'Diagnose anhängen', el('small', { text: 'letzte Aktionen und Konsolenzeilen' }))),
    el('details', { class: 'diag' }, el('summary', { text: 'Was genau angehängt wird' }), pre),
    error,
    el('div', { class: 'form-actions' }, send, copy),
    status,
  );

  copy.addEventListener('click', async () => {
    const body = `${did.value.trim()}\n\n${happened.value.trim()}\n\n${attach.checked ? ctx.diagnostics() : ''}`;
    try {
      await navigator.clipboard.writeText(body);
      status.textContent = 'Kopiert.';
    } catch {
      status.textContent = 'Kopieren ging nicht — markiere den Text unten von Hand.';
    }
  });

  view.append(
    el('div', { class: 'view-head' },
      el('div', {},
        el('p', { class: 'kicker', text: 'Fehler melden' }),
        el('h1', { text: 'Was ist kaputt?' }),
        el('p', { class: 'lede', text: 'Ein Bericht ohne Diagnose ist ein Gerücht. Deshalb hängt hier alles dran, was das Spiel zuletzt getan hat — ohne deine E-Mail und ohne deinen Spielstand.' }),
      ),
      el('div', { class: 'view-head-tools' }, el('button', { class: 'btn btn-ghost', type: 'button', text: 'Zurück', onclick: () => ctx.onBack() })),
    ),
    form,
  );
  return view;
}

/** Gemeinsamer Einstieg: Template-Fragment oder direkter Aufbau. */
export { seasonTitle, seasonSubtitle };
