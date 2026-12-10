// Einstiegspunkt. Nur hier werden die Teile verbunden.
//
// Zusage, die dieser Datei obliegt: Jede Ansicht ist auch ohne Netz, ohne Konto
// und ohne localStorage vollständig bedienbar. Was fehlt, wird gesagt — nicht
// stillschweigend weggelassen.
import { el, clear, formatTime } from './dom.mjs';
import { GameDialog, toast } from './dialog.mjs';
import { CrashGuard, runBoot, diagnostics, note } from './boot.mjs';
import { GameState } from '../game/state.mjs';
import { slotSummary } from '../game/city.mjs';
import { summarize } from '../game/workshop.mjs';
import { REPAIR_KINDS, KITTBUCH, MATERIALS, CORE, TOOLS } from '../data/data.mjs';
import { Network, isValidNotice } from '../network/network.mjs';
import { Sync } from '../network/sync.mjs';
import { noticeFromReceipt, mergeNotices, KINDS } from '../multiplayer/workshop-shared.mjs';
import { renderLogin, renderSlots, renderCity, renderKittbuch, renderSettings, renderBug } from './views.mjs';
import { Motion, Sound, Afk } from './styles-owned.mjs';

const VERSION = '0.1.4';
globalThis.__FLICKER_VERSION__ = VERSION;

const motion = new Motion().init();
const sound = new Sound();
const network = new Network(null);
const sync = new Sync({ network });
const main = document.getElementById('main-content');

let state = new GameState({ onChange: handleChange });
let currentSlot = null;
let view = 'login';
let selectedSpot = null;
let notices = [];
let tenders = [];
let afk = null;
let afkActive = false;

const seasonLabel = season => KITTBUCH.seasons?.[season]?.title ?? season;

/* ------------------------------------------------------------------ Kontext */

const ctxBase = () => ({
  state: state.state,
  network,
  readSlot: slot => state.readSlot(slot),
  currentSlot,
  notices,
  afkEnabled: afk?.enabled ?? true,
  afkActive,
  diagnostics,
  syncLabel: () => sync.describe(),
  hasTender: spotId => tenders.some(t => t.spotId === spotId && t.owner !== state.state?.profile?.name),
});

/* ------------------------------------------------------------------ Boot */

async function boot() {
  const guard = new CrashGuard({ onCrash: showCrash });
  guard.install();

  const bootNode = document.getElementById('boot-sequence');
  const line = document.getElementById('boot-line');
  const progress = document.getElementById('boot-progress');
  document.getElementById('boot-version').textContent = VERSION;

  await runBoot({
    lines: KITTBUCH.seasons.herbst.bootLines,
    duration: 1600,
    onLine: text => { line.textContent = text; },
    onTick: ratio => { progress.style.width = `${Math.round(ratio * 100)}%`; },
  });

  bootNode.classList.add('is-done');
  note('boot fertig');

  network.onChange(() => {
    paintTopbar();
    if (view === 'login' || view === 'slots' || view === 'settings') rerender();
    if (network.online) sync.flush();
  });
  void loadFirebaseConfig();
  sync.attach(window);

  afk = new Afk({
    onChange: active => {
      afkActive = active;
      const pill = document.getElementById('afk-state');
      if (pill) pill.textContent = active ? 'Pausiert — der Tag läuft nicht weiter.' : 'Das Spiel läuft.';
      if (active) toast('Pause. Zeit läuft nur, wenn du da bist.', { tone: 'warn' });
    },
  }).start();

  const restored = state.load();
  if (restored.ok) {
    currentSlot = state.slot;
    view = 'city';
    selectedSpot = firstOpenSpot();
    sound.setEnabled(state.state.profile.sound !== false);
    motion.apply(state.state.profile.reducedMotion ?? 'auto');
  }

  paintTopbar();
  rerender();
}

async function loadFirebaseConfig() {
  // Öffentliche Config im Spielordner. Fehlt sie, ist das kein Fehler.
  try {
    const response = await fetch(`firebase/config.json?v=${VERSION}`, { cache: 'no-store' });
    if (!response.ok) throw new Error('keine config');
    const config = await response.json();
    if (!config?.projectId) throw new Error('config unvollständig');
    network.connect(config);
  } catch {
    note('ohne konto-modus');
  }
}

/* ------------------------------------------------------------------ Rendern */

function rerender() {
  const ctx = ctxBase();
  clear(main);
  const renderers = { login: renderLogin, slots: renderSlots, city: renderCity, kittbuch: renderKittbuch, settings: renderSettings, bug: renderBug };
  const render = renderers[view] ?? renderLogin;

  const node = view === 'city'
    ? renderCity(cityCtx(ctx), { selected: selectedSpot })
    : view === 'slots'
      ? renderSlots(slotsCtx(ctx))
      : view === 'kittbuch'
        ? renderKittbuch(kittCtx(ctx))
        : view === 'settings'
          ? renderSettings(settingsCtx(ctx))
          : view === 'bug'
            ? renderBug(bugCtx(ctx))
            : renderLogin(loginCtx(ctx));

  main.append(node);
  paintTopbar();
}

/* ------------------------------------------------------------------ Login */

const loginCtx = ctx => ({
  ...ctx,
  onAuth: async (mode, values) => {
    const result = mode === 'login' ? await network.login(values) : await network.register(values);
    if (!result.ok) return result;
    toast('Angemeldet. Die gemeinsame Werkstatt ist offen.');
    await subscribeNotices();
    if (state.ready) rerender();
    else { view = 'slots'; rerender(); }
    return { ok: true };
  },
  onLocal: () => { view = 'slots'; rerender(); },
  onDiagnostics: () => GameDialog.info({ title: 'Diagnose', body: 'Genau diese Angaben hängen an einem Fehlerbericht.', note: diagnostics() }),
  onBug: () => { view = 'bug'; rerender(); },
});

/* ------------------------------------------------------------------ Plätze */

const slotsCtx = ctx => ({
  ...ctx,
  onSlot: async slot => {
    const existing = state.readSlot(slot);
    if (!existing) {
      const name = await askName();
      if (!name) return;
      state = new GameState({ onChange: handleChange });
      state.start(name, Date.now());
      state.saveToSlot(slot);
      currentSlot = slot;
      selectedSpot = firstOpenSpot();
      view = 'city';
      rerender();
      await GameDialog.info({
        title: 'Die Stadt',
        body: 'Fünf Stellen sind kaputt. Der Tag hat sechs Stunden. Du wirst nicht alles schaffen — das ist keine Drohung, sondern Rechnung.',
        note: 'Provisorium: 1 Stunde. Instandsetzung: 2 Stunden. Übergabe: 4 Stunden.',
      });
      return;
    }
    const ok = await GameDialog.ask({
      title: `Platz von ${existing.profile?.name ?? 'jemandem'} laden?`,
      body: 'Der Stand auf diesem Platz wird geöffnet. Andere Plätze bleiben unberührt.',
      confirm: 'Laden',
      cancel: 'Zurück',
    });
    if (!ok) return;
    const result = state.load(slot);
    if (!result.ok) {
      toast(result.reason === 'neuere-version'
        ? 'Dieser Stand stammt aus einer neueren Version.'
        : 'Der Stand ließ sich nicht laden.', { tone: 'warn' });
      return;
    }
    currentSlot = slot;
    state.slot = slot;
    selectedSpot = firstOpenSpot();
    view = 'city';
    rerender();
  },
  onLogout: async () => { await network.logout(); toast('Abgemeldet. Alles bleibt, wo es ist.'); rerender(); },
});

function askName() {
  // Die Knöpfe müssen auf `finish` zeigen, und `finish` braucht das Panel.
  // Also beides in derselben Reihenfolge bauen: erst Zustand, dann Knoten.
  const input = el('input', { type: 'text', maxlength: '24', placeholder: 'Dein Name', class: 'name-input', autocomplete: 'nickname' });
  let backdrop = null;

  return new Promise(resolve => {
    const finish = value => {
      backdrop?.remove();
      document.removeEventListener('keydown', onKey, true);
      const clean = String(value ?? '').trim().slice(0, 24);
      resolve(clean.length >= 2 ? clean : null);
    };

    const onKey = event => {
      if (event.key === 'Escape') finish(null);
      if (event.key === 'Enter' && event.target === input) { event.preventDefault(); finish(input.value); }
    };

    const panel = el('div', { class: 'dialog-panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'name-title' },
      el('p', { class: 'dialog-kicker', text: 'Neue Stadt' }),
      el('h2', { id: 'name-title', text: 'Wie soll man dich rufen?' }),
      el('p', { class: 'dialog-body', text: 'Der Name steht auf jedem Aushang und in jedem Kittbuch-Eintrag. Du kannst ihn später ändern.' }),
      el('label', { class: 'field' }, el('span', { text: 'Name' }), input),
      el('div', { class: 'dialog-actions' },
        el('button', { class: 'btn btn-ghost', type: 'button', text: 'Abbrechen', onclick: () => finish(null) }),
        el('button', { class: 'btn btn-primary', type: 'button', text: 'Losflicken', onclick: () => finish(input.value) }),
      ),
    );

    backdrop = el('div', { class: 'dialog-backdrop' }, panel);
    document.addEventListener('keydown', onKey, true);
    main.append(backdrop);
    requestAnimationFrame(() => input.focus());
  });
}

/* ------------------------------------------------------------------ Stadt */

const cityCtx = ctx => ({
  ...ctx,
  onSelectSpot: spotId => { selectedSpot = spotId; sound.page(); rerender(); },
  onRepair: (spotId, kind) => {
    const before = state.state.city.spots[spotId]?.state;
    const result = state.repair(spotId, kind, { tenders });
    if (!result.ok) { toast(explain(result), { tone: 'warn' }); return; }
    sound.tool(result.receipt.tool);
    toast(pickToast(result.receipt, result.summary), { tone: kind === 'provisorium' ? 'warn' : 'ok' });
    if (network.online) {
      const notice = noticeFromReceipt(result.receipt, { name: state.state.profile.name, slot: currentSlot ?? 1 });
      if (notice) sync.queue({ type: 'notice', notice });
    }
    if (before === null) selectedSpot = spotId;
    rerender();
  },
  onEndDay: async () => {
    const result = state.endDay();
    if (!result.ok) return;
    for (const event of result.events ?? []) {
      if (event.type === 'collapsed') {
        sound.collapse();
        toast(KITTBUCH.collapsed.replace('{spot}', state.state.city.spots[event.spotId]?.label ?? event.spotId), { tone: 'warn', ms: 3400 });
      }
      if (event.type === 'season') {
        sound.season();
        await GameDialog.info({
          title: KITTBUCH.seasons[event.season]?.title ?? event.season,
          body: KITTBUCH.seasons[event.season]?.subtitle ?? '',
          note: 'Ein neuer Abschnitt. Das Kittbuch schreibt weiter.',
        });
      }
    }
    if (currentSlot) state.saveToSlot(currentSlot);
    if (network.online) sync.queue({ type: 'save', slot: currentSlot ?? 1, payload: state.snapshot() });
    if (selectedSpot && state.state.city.spots[selectedSpot]?.state === 'verfallen') selectedSpot = firstOpenSpot();
    rerender();
  },
  onKittbuch: () => { view = 'kittbuch'; rerender(); },
});

/* ------------------------------------------------------------------ Kittbuch */

const kittCtx = ctx => ({
  ...ctx,
  onBack: () => { view = 'city'; rerender(); },
  onExport: async () => {
    const text = kittbuchText(state.state);
    try {
      await navigator.clipboard.writeText(text);
      toast('Kittbuch kopiert.');
    } catch {
      await GameDialog.info({ title: 'Kittbuch', body: 'Kopieren ging nicht. Hier ist es zum Abschreiben.', note: text });
    }
  },
});

/* ------------------------------------------------------------------ Einstellungen */

const settingsCtx = ctx => ({
  ...ctx,
  onBack: () => { view = state.ready ? 'city' : 'login'; rerender(); },
  onSetting: (key, value) => {
    if (key === 'reducedMotion') { motion.apply(value); state.setting('reducedMotion', value); rerender(); return; }
    if (key === 'sound') { sound.setEnabled(value && !afkActive); state.setting('sound', value); return; }
    if (key === 'afk') { afk?.setEnabled(value); return; }
    state.setting(key, value);
  },
  onLogin: async () => {
    if (!network.configured) {
      await GameDialog.info({
        title: 'Kein Konto-Backend verbunden',
        body: 'Es fehlt firebase/config.json. Das Spiel läuft vollständig ohne Konto — nur die gemeinsame Werkstatt bleibt zu.',
        note: 'Anleitung: docs/FIREBASE-SETUP.md',
      });
      return;
    }
    view = 'login';
    rerender();
  },
  onLogout: async () => { await network.logout(); toast('Abgemeldet.'); rerender(); },
  onSlots: async () => {
    if (currentSlot) state.saveToSlot(currentSlot);
    if (state.ready) {
      const go = await GameDialog.ask({ title: 'Plätze wechseln?', body: 'Dein aktueller Stand wird vorher gesichert.', confirm: 'Wechseln', cancel: 'Bleiben' });
      if (!go) return;
    }
    view = 'slots';
    rerender();
  },
});

/* ------------------------------------------------------------------ Fehlerbericht */

const bugCtx = ctx => ({
  ...ctx,
  onBack: () => { view = state.ready ? 'city' : 'login'; rerender(); },
  onBugSubmit: submitReport,
});

async function submitReport(report) {
  const payload = { ...report, version: VERSION, app: 'stadt-der-flicker' };

  // Zwei Wege, in dieser Reihenfolge: eigenes Bug-Board (falls konfiguriert),
  // sonst die Datenbank. Ist beides nicht da, wird der Bericht lokal gesichert —
  // ein verlorener Bericht ist schlimmer als ein nicht abgeschickter.
  const endpoint = document.documentElement.dataset.bugEndpoint;
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) return { ok: true, wo: 'board' };
    } catch { /* fällt unten auf die Datenbank zurück */ }
  }

  if (network.online) {
    const result = await network.postBug(payload);
    if (result.ok) return { ok: true, wo: 'datenbank' };
  }

  try {
    const key = `flicker-bug-${Date.now()}`;
    localStorage.setItem(key, JSON.stringify(payload));
    return { ok: true, local: true, wo: 'lokal' };
  } catch {
    return { ok: false, error: 'nicht-konfiguriert' };
  }
}

/* ------------------------------------------------------------------ Zustandsänderungen */

function handleChange({ events = [], receipt = null }) {
  paintTopbar();
  if (receipt) note('repair', receipt.spotId, receipt.kind);
  if (events.length) note('events', events.map(e => e.type).join(','));
}

function explain(result) {
  switch (result.error) {
    case 'no-time': return KITTBUCH.noTime.replace('{time}', formatTime(state.state.time));
    case 'missing-materials': return `${result.missing?.map(id => MATERIALS[id]?.label ?? id).join(', ')} fehlt.`;
    case 'no-tender': return 'Eine Übergabe braucht jemanden, der sie annimmt — aus der gemeinsamen Werkstatt.';
    case 'same-owner': return 'Du kannst dir nicht selbst etwas übergeben.';
    case 'already-done': return 'Das steht schon.';
    case 'already-broken': return 'Das ist zusammengefallen. Aufräumen gibt es noch nicht.';
    case 'no-tool': return 'Dafür fehlt das Werkzeug.';
    case 'kein-spiel': return 'Es ist noch keine Stadt geladen.';
    default: return `Das geht gerade nicht (${result.error}).`;
  }
}

function pickToast(receipt, summary) {
  if (receipt.kind === 'instandbesetzung') return KITTBUCH.handed;
  if (receipt.kind === 'provisorium') return `${receipt.spotLabel}: es hält. Aber man sieht die Schnur.`;
  return `${receipt.spotLabel} steht. ${summary.people} Menschen sind jetzt hier.`;
}

function firstOpenSpot() {
  const spots = state.state?.city?.spots;
  if (!spots) return null;
  return ['brunnen', 'schule', 'dach', 'wasserwerk', 'tor'].find(id => spots[id] && spots[id].state !== 'fertig') ?? 'brunnen';
}

function paintTopbar() {
  const stats = document.getElementById('topbar-stats');
  if (!stats) return;
  clear(stats);
  if (!state.ready) {
    stats.append(el('span', {}, network.configured
      ? (network.online ? 'Konto: verbunden' : 'Konto: getrennt')
      : 'Ohne Konto'));
    return;
  }
  const s = state.state;
  stats.append(
    el('span', {}, `${seasonLabel(s.season)} · Tag `, el('b', { text: String(s.day) })),
    el('span', {}, 'Zeit ', el('b', { text: formatTime(s.time) })),
    el('span', {}, 'Menschen ', el('b', { text: String(s.city.people) })),
    el('span', {}, sync.describe()),
  );
}

/* ------------------------------------------------------------------ Tastatur */

document.addEventListener('keydown', event => {
  if (view !== 'city' || GameDialog.openDialog) return;
  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (['1', '2', '3'].includes(event.key)) {
    const kind = KINDS[Number(event.key) - 1];
    if (kind && selectedSpot) {
      event.preventDefault();
      cityCtx(ctxBase()).onRepair(selectedSpot, kind);
    }
  }
  if (event.key === 'Escape' && selectedSpot) {
    selectedSpot = null;
    rerender();
  }
});

/* ------------------------------------------------------------------ Kittbuch-Export */

export function kittbuchText(s) {
  const summary = summarize(s);
  const receipts = [...s.city.receipts].sort((a, b) => a.day - b.day);
  return [
    'STADT DER FLICKER — KITTBUCH',
    `${s.profile.name} · ${seasonLabel(s.season)} · Tag ${s.day}`,
    '',
    `${summary.completed} Orte halten, ${summary.provisional} nur geflickt, ${summary.handed} übergeben.`,
    `${s.city.people} Menschen sind geblieben. Wärme: ${s.city.warmth}.`,
    '',
    'Was passiert ist:',
    ...receipts.map(r => `Tag ${r.day}: ${r.spotLabel} — ${REPAIR_KINDS[r.kind]?.label ?? r.kind} (${TOOLS[r.tool]?.verb ?? 'gefixt'})`),
    '',
    receiptsLine(s),
  ].join('\n');
}

function receiptsLine(s) {
  const prov = s.city.receipts.filter(r => r.kind === 'provisorium').length;
  if (prov === 0) return 'Keine Provisorien. Alles, was du gemacht hast, sollte für immer sein.';
  if (prov === 1) return 'Ein Provisorium. Es hat gereicht.';
  return `${prov} Provisorien. Man kennt dich hier für Flickwerk — und das ist keine Beleidigung.`;
}

/* ------------------------------------------------------------------ Aushang */

async function subscribeNotices() {
  if (!network.online) { notices = []; return; }
  const slot = currentSlot ?? 1;
  network.listenNotices(slot, list => {
    const valid = list.filter(isValidNotice);
    notices = mergeNotices(valid, { selfName: state.state?.profile?.name ?? null });
    tenders = valid.map(n => ({ spotId: n.spotId, owner: n.name }));
    if (view === 'slots' || view === 'city') rerender();
  }, () => note('aushang nicht lesbar'));
}

/* ------------------------------------------------------------------ Crash */

function showCrash(error) {
  const overlay = document.getElementById('crash-overlay');
  const detail = document.getElementById('crash-detail');
  const status = document.getElementById('crash-status');
  if (!overlay) return;
  overlay.hidden = false;
  detail.value = `${error?.message ?? error}\n\n${diagnostics()}`;
  status.textContent = 'Der Spielstand auf diesem Gerät ist unberührt.';

  overlay.querySelector('[data-crash="copy"]').onclick = async () => {
    try { await navigator.clipboard.writeText(detail.value); status.textContent = 'Kopiert. Damit kann man arbeiten.'; }
    catch { status.textContent = 'Kopieren ging nicht — bitte von Hand markieren.'; }
  };
  overlay.querySelector('[data-crash="report"]').onclick = async () => {
    const result = await submitReport({
      did: 'Absturz',
      happened: error?.message ?? String(error),
      severity: 'blockierend',
      diagnostics: detail.value,
    });
    status.textContent = result.ok ? 'Bericht gesichert. Danke.' : `Senden ging nicht (${result.error}). Kopieren geht.`;
  };
  overlay.querySelector('[data-crash="reload"]').onclick = () => location.reload();
}

/* ------------------------------------------------------------------ Start */

document.getElementById('open-settings')?.addEventListener('click', () => { view = 'settings'; rerender(); });
document.getElementById('open-bug')?.addEventListener('click', () => { view = 'bug'; rerender(); });
document.getElementById('open-kittbuch')?.addEventListener('click', () => {
  if (!state.ready) return;
  view = 'kittbuch';
  rerender();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) sound.suspend();
});

window.addEventListener('beforeunload', () => {
  if (state.ready && currentSlot) state.saveToSlot(currentSlot);
});

boot().catch(error => showCrash(error));

// Lesbar für Tests und die Konsole — aber nie die einzige Schnittstelle.
globalThis.Flicker = { state, motion, sound, network, sync, version: VERSION };
