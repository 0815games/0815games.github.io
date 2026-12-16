import {
  SECTION_INFO,
  SCHEMA_VERSION,
  STORAGE_KEY,
  cloneResumeData,
  createBlankResumeData,
  createId,
  createInitialWorkspace,
  createSampleResumeData,
  getSectionKeys,
  getSectionTitle,
  sanitizeWorkspace,
} from './core.mjs';
import { auditResume, compareJobKeywords } from './review.mjs';
import { MAX_IMPORT_TEXT_LENGTH, parseResumeText } from './importer.mjs';
import { extractPageText } from './pdf-text.mjs';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const editorContent = $('#editor-content');
const preview = $('#resume-preview');
const printRoot = $('#print-root');
const workspaceElement = $('#workspace');
const saveState = $('#save-state');
const saveLabel = $('#save-label');
const toastElement = $('#toast');
const variantSelect = $('#variant-select');
const dialogConfirm = $('#confirm-dialog');
const confirmForm = $('#confirm-form');

const TAB_INFO = {
  profile: { step: '01', label: 'DEIN LEBENSLAUF', title: 'Dein Profil', intro: 'Der erste Eindruck zählt. Starte mit den wichtigsten Informationen — den Rest kannst du jederzeit ergänzen.' },
  experience: { step: '02', label: 'STATIONEN', title: 'Dein Weg bis hierher.', intro: 'Zeig, was du bewegt hast. Die neueste Station steht zuerst — mit den Pfeilen kannst du die Reihenfolge ändern.' },
  education: { step: '03', label: 'WISSEN & AUSBILDUNG', title: 'Was dich geprägt hat.', intro: 'Ausbildung, Studium und Weiterbildungen: Ergänze, was für deine nächste Rolle relevant ist.' },
  skills: { step: '04', label: 'DEINE STÄRKEN', title: 'Worin du richtig gut bist.', intro: 'Wähle Fähigkeiten, die zur Zielposition passen. Reihenfolge und Darstellung legst du unter Design & Aufbau fest.' },
  languages: { step: '05', label: 'SPRACHEN', title: 'In jeder Sprache zuhause.', intro: 'Nenne dein Niveau so, wie es in der Branche üblich ist — zum Beispiel B2, fließend oder Muttersprache.' },
  extras: { step: '06', label: 'PROFIL ERWEITERN', title: 'Mehr von dir.', intro: 'Projekte, Zertifikate und eigene Abschnitte geben deinem Lebenslauf genau den Raum, den er braucht.' },
  design: { step: '07', label: 'DEIN AUFTRITT', title: 'Mach ihn zu deinem.', intro: 'Ein ruhiges Layout, klare Schwerpunkte und genug Luft. Dein Design lässt sich jederzeit ändern — ohne Inhalte zu verlieren.' },
  check: { step: '08', label: 'VOR DEM PDF', title: 'Einmal kurz gegenchecken.', intro: 'Ein ruhiger Check für die wichtigsten Basics — plus ein lokaler Abgleich mit der Stellenanzeige. Kein KI-Urteil, sondern hilfreiche Hinweise, die du selbst bewertest.' },
  import: { step: '↥', label: 'PDF NEU GESTALTEN', title: 'Aus deinem PDF wird ein frischer Entwurf.', intro: 'Importiere einen textbasierten Lebenslauf aus Indeed oder einer anderen Quelle. Der Inhalt wird lokal erkannt und als neue Variante angelegt.' },
};

const TEMPLATE_INFO = {
  modern: { title: 'Modern', detail: 'Klare Seitenleiste, markante Akzente.', layout: 'sidebar' },
  classic: { title: 'Klassisch', detail: 'Zentriert, ruhig und zeitlos.', layout: 'single' },
  minimal: { title: 'Minimal', detail: 'Viel Weißraum, feine Linien.', layout: 'single' },
  compact: { title: 'Kompakt', detail: 'Mehr Inhalt auf weniger Raum.', layout: 'single' },
};
const COLOR_PRESETS = ['#527563', '#465f86', '#8d5b4e', '#8a713b', '#665d87', '#343c43'];
const LIST_TO_COLLECTION = {
  experiences: 'experiences',
  education: 'education',
  skills: 'skills',
  languages: 'languages',
  projects: 'projects',
  certificates: 'certificates',
};
const GUIDE_SEEN_KEY = 'forma-cv-guide-seen-v1';
const GUIDE_PROGRESS_KEY = 'forma-cv-guide-progress-v1';
const GUIDE_STEPS = Object.freeze([
  { tab: 'profile', short: 'Profil', title: 'Wer bist du — und wohin möchtest du?', help: 'Name, Zielposition und erreichbare Kontaktdaten zuerst. Das Kurzprofil darf knapp sein; alles lässt sich später ändern.' },
  { tab: 'experience', short: 'Erfahrung', title: 'Was hast du schon bewegt?', help: 'Ergänze passende Stationen. Ein bis drei konkrete Ergebnisse sind oft hilfreicher als eine lange Aufgabenliste.' },
  { tab: 'education', short: 'Ausbildung', title: 'Was hast du gelernt?', help: 'Studium, Ausbildung oder Weiterbildung — nimm nur auf, was für dein Ziel relevant ist.' },
  { tab: 'skills', short: 'Stärken', title: 'Welche Fähigkeiten passen zur Stelle?', help: 'Wähle konkrete Kenntnisse und Werkzeuge. Drei bis acht passende Kompetenzen sind ein guter Anfang.' },
  { tab: 'extras', short: 'Extras', title: 'Gibt es noch etwas, das dich auszeichnet?', help: 'Projekte, Zertifikate und eigene Abschnitte sind optional. Wenn nichts passt, geh einfach weiter.' },
  { tab: 'design', short: 'Design', title: 'Gib dem Ganzen deinen Stil.', help: 'Vorlage, Ein- oder Zwei-Spalten-Aufbau und Abstände ändern nur das Aussehen — nicht deine Inhalte.' },
  { tab: 'check', short: 'Prüfen & PDF', title: 'Einmal durchsehen — dann als PDF speichern.', help: 'Der Check gibt dir letzte Hinweise. Wenn alles passt, erstelle dein PDF über den Knopf oben rechts.' },
]);
const MAX_IMPORT_FILE_BYTES = 15 * 1024 * 1024;
const MAX_IMPORT_PDF_PAGES = 40;
let importText = '';
let importFileName = '';
let importDraft = null;
let importStatus = { kind: 'info', message: 'Nur der Text wird verarbeitet. Das PDF wird nicht hochgeladen oder gespeichert.' };

function readGuideProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(GUIDE_PROGRESS_KEY) || 'null');
    return Number.isInteger(saved?.step) && saved.step >= 0 && saved.step < GUIDE_STEPS.length ? saved : null;
  } catch {
    return null;
  }
}

function hasSeenGuide() {
  try { return localStorage.getItem(GUIDE_SEEN_KEY) === 'yes'; } catch { return false; }
}

const savedGuideProgress = readGuideProgress();
let state = loadWorkspace();
let activeTab = savedGuideProgress ? GUIDE_STEPS[savedGuideProgress.step].tab : hasSeenGuide() ? 'profile' : 'guide';
let guidedMode = Boolean(savedGuideProgress);
let guidedStep = savedGuideProgress?.step ?? 0;
let pendingConfirm = null;
let printMode = 'current';
let saveTimer = 0;
let toastTimer = 0;

function persistGuideProgress() {
  try { localStorage.setItem(GUIDE_PROGRESS_KEY, JSON.stringify({ step: guidedStep })); } catch {}
}

function rememberGuideSeen() {
  try {
    localStorage.setItem(GUIDE_SEEN_KEY, 'yes');
    localStorage.removeItem(GUIDE_PROGRESS_KEY);
  } catch {}
}

function loadWorkspace() {
  let saved;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    reportStorageUnavailable(error);
    return createInitialWorkspace();
  }
  if (!saved) {
    const initial = createInitialWorkspace();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    } catch (error) {
      reportStorageUnavailable(error);
    }
    return initial;
  }
  try {
    return sanitizeWorkspace(JSON.parse(saved));
  } catch (error) {
    console.warn('Forma konnte den gespeicherten Entwurf nicht lesen.', error);
    const initial = createInitialWorkspace();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      showToast('Der gespeicherte Entwurf war beschädigt. Ein frischer Beispiel-Lebenslauf wurde angelegt.', 'error');
    } catch (storageError) {
      reportStorageUnavailable(storageError);
    }
    return initial;
  }
}

function reportStorageUnavailable(error) {
  console.warn('Forma kann nicht auf den lokalen Speicher zugreifen.', error);
  setSaveStatus('error', 'Speicher nicht verfügbar');
  showToast('Der Browser blockiert den lokalen Speicher. Deine Inhalte bleiben nur bis zum Schließen dieser Seite erhalten — lade regelmäßig eine JSON-Sicherung herunter.', 'error');
}

function activeVariant() {
  let variant = state.variants.find(item => item.id === state.activeVariantId);
  if (!variant) {
    variant = state.variants[0];
    state.activeVariantId = variant?.id || '';
  }
  return variant;
}

function activeData() {
  return activeVariant()?.data;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function textWithBreaks(value) {
  return escapeHTML(value).replace(/\r?\n/g, '<br>');
}

function setSaveStatus(kind, label) {
  saveState.classList.toggle('is-saving', kind === 'saving');
  saveState.classList.toggle('is-error', kind === 'error');
  saveLabel.textContent = label;
}

function saveNow(showSaved = true) {
  window.clearTimeout(saveTimer);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setSaveStatus('saved', showSaved ? 'Lokal gespeichert' : 'Gespeichert');
    return true;
  } catch (error) {
    console.error('Forma konnte nicht lokal speichern.', error);
    setSaveStatus('error', 'Speicher voll');
    showToast('Der Browser-Speicher ist voll. Sichere deine Daten als JSON und verkleinere gegebenenfalls dein Profilfoto.', 'error');
    return false;
  }
}

window.addEventListener('pagehide', () => {
  if (saveTimer) saveNow(false);
});

function markChanged({ render = true, updateDemo = true } = {}) {
  if (updateDemo) {
    state.demoMode = false;
    $('.demo-note')?.remove();
  }
  const variant = activeVariant();
  if (variant) variant.updatedAt = new Date().toISOString();
  setSaveStatus('saving', 'Speichert …');
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => saveNow(), 280);
  if (render) {
    renderPreview();
    refreshEditorIndicators();
  }
}

function showToast(message, kind = 'success') {
  window.clearTimeout(toastTimer);
  toastElement.textContent = message;
  toastElement.classList.toggle('is-error', kind === 'error');
  toastElement.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toastElement.classList.remove('is-visible'), 3600);
}

function field({ label, value = '', bind, list, id, fieldKey, sectionId, customTitle, type = 'text', placeholder = '', hint = '', full = false, rows = 0, tall = false, maxLength = 500 }) {
  const attributes = [];
  if (bind) attributes.push(`data-bind="${escapeHTML(bind)}"`);
  if (list) attributes.push(`data-list="${escapeHTML(list)}"`);
  if (id) attributes.push(`data-id="${escapeHTML(id)}"`);
  if (fieldKey) attributes.push(`data-field="${escapeHTML(fieldKey)}"`);
  if (sectionId) attributes.push(`data-section-id="${escapeHTML(sectionId)}"`);
  if (customTitle) attributes.push(`data-custom-title="${escapeHTML(customTitle)}"`);
  const wide = full ? ' field-full' : '';
  const control = rows
    ? `<textarea class="field-input${tall ? ' tall' : ''}" ${attributes.join(' ')} rows="${rows}" maxlength="${maxLength}" placeholder="${escapeHTML(placeholder)}">${escapeHTML(value)}</textarea>`
    : `<input class="field-input" type="${escapeHTML(type)}" ${attributes.join(' ')} value="${escapeHTML(value)}" maxlength="${maxLength}" placeholder="${escapeHTML(placeholder)}" autocomplete="off">`;
  return `<label class="field${wide}"><span class="field-label">${escapeHTML(label)}</span>${control}${hint ? `<span class="field-hint">${escapeHTML(hint)}</span>` : ''}</label>`;
}

function selectField({ label, value = '', bind, list, id, sectionId, options, full = false }) {
  const attributes = [bind ? `data-bind="${escapeHTML(bind)}"` : '', list ? `data-list="${escapeHTML(list)}"` : '', id ? `data-id="${escapeHTML(id)}"` : '', sectionId ? `data-section-id="${escapeHTML(sectionId)}"` : ''].filter(Boolean).join(' ');
  return `<label class="field${full ? ' field-full' : ''}"><span class="field-label">${escapeHTML(label)}</span><select class="field-input" ${attributes}>${options.map(option => `<option value="${escapeHTML(option.value)}"${option.value === value ? ' selected' : ''}>${escapeHTML(option.label)}</option>`).join('')}</select></label>`;
}

function pageShell(tab, body) {
  const info = TAB_INFO[tab];
  const totalSteps = String(Object.keys(TAB_INFO).filter(key => key !== 'import').length).padStart(2, '0');
  const stepLabel = tab === 'import' ? 'LOKALER IMPORT' : `${info.step} / ${totalSteps}`;
  return `<div class="editor-page page-${tab}">
    <div class="page-kicker"><span>${escapeHTML(info.label)}</span><span class="page-step">${escapeHTML(stepLabel)}</span></div>
    <h1>${escapeHTML(info.title)}</h1>
    <p class="page-intro">${escapeHTML(info.intro)}</p>
    ${body}
  </div>`;
}

function renderProfile(data) {
  const profile = data.profile;
  const completeness = getCompleteness(data);
  const photoInitials = initials(profile.fullName);
  const demoNote = state.demoMode
    ? `<div class="demo-note"><span aria-hidden="true">✳</span><p><strong>Du siehst Beispieldaten.</strong> Ersetze sie direkt mit deinen eigenen — diese Demo verlässt deinen Browser nicht.</p></div>`
    : '';
  const photo = profile.photo
    ? `<img src="${escapeHTML(profile.photo)}" alt="Profilfoto von ${escapeHTML(profile.fullName || 'dir')}">`
    : `<span>${escapeHTML(photoInitials || '＋')}</span>`;
  const photoControls = profile.photo
    ? `<button class="small-button" type="button" data-action="choose-photo">Foto ändern</button><button class="small-button" type="button" data-action="remove-photo">Entfernen</button>`
    : `<button class="small-button" type="button" data-action="choose-photo">Foto hinzufügen</button>`;
  const body = `${demoNote}
    <div class="completion-box" aria-label="Profil-Vollständigkeit ${completeness}%">
      <span class="completion-label">Profil-Vollständigkeit</span><span class="completion-value">${completeness} %</span>
      <div class="completion-track" style="--progress:${completeness}%"><span></span></div>
      <p class="completion-note">${completeness >= 90 ? 'Starkes Fundament — jetzt auf die Zielposition zuschneiden.' : 'Ein guter Start. Ergänze die offenen Punkte, wenn sie für deine Bewerbung passen.'}</p>
    </div>
    <div class="editor-card">
      <div class="editor-card-head"><div><h2>Persönliche Angaben</h2><p>Nur aufnehmen, was dich bei dieser Bewerbung stärkt.</p></div></div>
      <div class="profile-photo-row"><div class="photo-avatar">${photo}</div><div class="photo-copy"><strong>Profilfoto <span class="optional-label">· optional</span></strong><span>Quadratisch oder Hochformat · bleibt auf deinem Gerät</span></div><div class="photo-actions">${photoControls}</div></div>
      <div class="field-grid">
        ${field({ label: 'Vor- und Nachname', value: profile.fullName, bind: 'profile.fullName', placeholder: 'z. B. Alex Beispiel', full: true, maxLength: 160 })}
        ${field({ label: 'Zielposition / Berufsbezeichnung', value: profile.headline, bind: 'profile.headline', placeholder: 'z. B. Projektmanagerin', full: true, maxLength: 180, hint: 'Passe die Überschrift pro Variante an.' })}
        ${field({ label: 'Wohnort', value: profile.location, bind: 'profile.location', placeholder: 'Stadt, Land', maxLength: 180 })}
        ${field({ label: 'E-Mail', value: profile.email, bind: 'profile.email', type: 'email', placeholder: 'name@example.com', maxLength: 180 })}
        ${field({ label: 'Telefon', value: profile.phone, bind: 'profile.phone', type: 'tel', placeholder: '+49 …', maxLength: 100 })}
        ${field({ label: 'Website / Portfolio', value: profile.website, bind: 'profile.website', placeholder: 'dein-portfolio.de', maxLength: 180 })}
        ${field({ label: 'LinkedIn / Profil-Link', value: profile.linkedin, bind: 'profile.linkedin', placeholder: 'linkedin.com/in/name', maxLength: 180 })}
        ${field({ label: 'Weitere Angabe', value: profile.additionalContact, bind: 'profile.additionalContact', placeholder: 'z. B. GitHub, Aufenthaltsort', maxLength: 180 })}
        ${field({ label: 'Kurzprofil', value: profile.summary, bind: 'profile.summary', placeholder: 'Was bringst du mit? Was suchst du? Drei bis fünf klare Sätze reichen.', rows: 5, full: true, tall: true, maxLength: 2200, hint: 'Tipp: Nenne Stärken, Fachgebiet und Wirkung — ohne Floskeln.' })}
      </div>
    </div>
    <div class="privacy-inline"><span aria-hidden="true">⌑</span><span><strong>Privat by design.</strong> Dein Lebenslauf wird nicht hochgeladen. Export und Speicherung laufen direkt in diesem Browser.</span></div>`;
  return pageShell('profile', body);
}

function entryActions(list, id, index, length, sectionId = '') {
  const sectionAttr = sectionId ? ` data-section-id="${escapeHTML(sectionId)}"` : '';
  return `<div class="entry-actions">
    <button class="entry-action" type="button" data-action="move-item" data-list="${escapeHTML(list)}" data-id="${escapeHTML(id)}" data-dir="up"${sectionAttr}${index === 0 ? ' disabled' : ''} aria-label="Nach oben verschieben" title="Nach oben">↑</button>
    <button class="entry-action" type="button" data-action="move-item" data-list="${escapeHTML(list)}" data-id="${escapeHTML(id)}" data-dir="down"${sectionAttr}${index === length - 1 ? ' disabled' : ''} aria-label="Nach unten verschieben" title="Nach unten">↓</button>
    <button class="entry-action remove" type="button" data-action="delete-item" data-list="${escapeHTML(list)}" data-id="${escapeHTML(id)}"${sectionAttr} aria-label="Eintrag löschen" title="Löschen">×</button>
  </div>`;
}

function entryCard({ list, item, index, length, title, fields, sectionId = '' }) {
  const sectionAttr = sectionId ? ` data-section-id="${escapeHTML(sectionId)}"` : '';
  const listMarkup = fields.map(itemField => {
    const common = { label: itemField.label, value: item[itemField.key] ?? '', list, id: item.id, fieldKey: itemField.key, sectionId, placeholder: itemField.placeholder || '', full: itemField.full || false, hint: itemField.hint || '', maxLength: itemField.maxLength || 2000 };
    if (itemField.kind === 'checkbox') {
      return `<label class="entry-current"><span class="inline-check"><input type="checkbox" data-list="${escapeHTML(list)}" data-id="${escapeHTML(item.id)}" data-field="${escapeHTML(itemField.key)}"${sectionAttr}${item[itemField.key] ? ' checked' : ''}>${escapeHTML(itemField.label)}</span></label>`;
    }
    if (itemField.kind === 'range') {
      return `<label class="field"><span class="field-label">${escapeHTML(itemField.label)}</span><input class="field-input" type="range" min="0" max="5" step="1" value="${Number(item[itemField.key]) || 0}" data-list="${escapeHTML(list)}" data-id="${escapeHTML(item.id)}" data-field="${escapeHTML(itemField.key)}"${sectionAttr}><span class="field-hint">${Number(item[itemField.key]) ? `${Number(item[itemField.key])} von 5` : 'Nicht anzeigen'}</span></label>`;
    }
    if (itemField.kind === 'textarea') return field({ ...common, rows: itemField.rows || 3, tall: itemField.tall, type: undefined });
    return field({ ...common, type: itemField.type || 'text' });
  }).join('');
  return `<article class="entry-card" data-entry-id="${escapeHTML(item.id)}">
    <div class="entry-card-head"><div class="entry-identity"><span class="entry-index">${String(index + 1).padStart(2, '0')}</span><span class="entry-title">${escapeHTML(title || 'Neuer Eintrag')}</span></div>${entryActions(list, item.id, index, length, sectionId)}</div>
    <div class="entry-fields">${listMarkup}</div>
  </article>`;
}

function emptyState(title, text, symbol = '＋') {
  return `<div class="empty-card"><span class="empty-symbol" aria-hidden="true">${symbol}</span><strong>${escapeHTML(title)}</strong><p>${escapeHTML(text)}</p></div>`;
}

function addButton(list, label, sectionId = '') {
  const sectionAttr = sectionId ? ` data-section-id="${escapeHTML(sectionId)}"` : '';
  return `<button class="add-entry-button" type="button" data-action="add-item" data-list="${escapeHTML(list)}"${sectionAttr}><span aria-hidden="true">＋</span>${escapeHTML(label)}</button>`;
}

function collectionPage({ tab, collection, list, emptyTitle, emptyText, addLabel, fields, titleOf, note = '' }) {
  const data = activeData();
  const items = data[collection] || [];
  const cards = items.length
    ? `<div class="entry-list">${items.map((item, index) => entryCard({ list, item, index, length: items.length, title: titleOf(item), fields })).join('')}</div>`
    : emptyState(emptyTitle, emptyText);
  const body = `<div class="editor-card">
    <div class="editor-card-head"><div><h2>${escapeHTML(TAB_INFO[tab].title.replace(/[.!?]$/, ''))}</h2><p>${escapeHTML(note || `${items.length} ${items.length === 1 ? 'Eintrag' : 'Einträge'} · frei sortierbar`)}</p></div></div>
    ${cards}${addButton(list, addLabel)}
  </div>`;
  return pageShell(tab, body);
}

function renderExperience(data) {
  const items = data.experiences;
  return collectionPage({
    tab: 'experience', collection: 'experiences', list: 'experiences',
    emptyTitle: 'Dein nächster Schritt beginnt hier.',
    emptyText: 'Füge deine letzte oder aktuelle Position hinzu. Ein paar konkrete Ergebnisse wirken stärker als eine lange Aufgabenliste.',
    addLabel: 'Berufserfahrung hinzufügen',
    titleOf: item => item.role || item.employer || 'Neue Station',
    note: `${items.length} ${items.length === 1 ? 'Station' : 'Stationen'} · neueste zuerst`,
    fields: [
      { key: 'role', label: 'Position / Rolle', placeholder: 'z. B. Projektmanagerin', full: true },
      { key: 'employer', label: 'Unternehmen', placeholder: 'Unternehmen oder Organisation' },
      { key: 'location', label: 'Ort', placeholder: 'Stadt / remote' },
      { key: 'start', label: 'Von', placeholder: 'MM/JJJJ' },
      { key: 'end', label: 'Bis', placeholder: 'MM/JJJJ' },
      { key: 'current', label: 'Das ist meine aktuelle Position', kind: 'checkbox' },
      { key: 'highlights', label: 'Ergebnisse & Aufgaben', placeholder: 'Ein Punkt pro Zeile. Starte mit einem starken Tätigkeitswort.', kind: 'textarea', rows: 4, full: true, tall: true, hint: 'Wenn möglich: Wirkung oder Zahlen ergänzen.' },
    ],
  });
}

function renderEducation(data) {
  const items = data.education;
  return collectionPage({
    tab: 'education', collection: 'education', list: 'education',
    emptyTitle: 'Wissen, das dich weiterbringt.',
    emptyText: 'Studium, Ausbildung und passende Weiterbildungen kannst du hier ergänzen.',
    addLabel: 'Ausbildung hinzufügen',
    titleOf: item => item.degree || item.school || 'Neuer Bildungsweg',
    note: `${items.length} ${items.length === 1 ? 'Eintrag' : 'Einträge'} · frei sortierbar`,
    fields: [
      { key: 'degree', label: 'Abschluss / Fachrichtung', placeholder: 'z. B. B.A. Kommunikationsdesign', full: true },
      { key: 'school', label: 'Institution', placeholder: 'Hochschule, Betrieb, Akademie' },
      { key: 'location', label: 'Ort', placeholder: 'Stadt' },
      { key: 'start', label: 'Von', placeholder: 'MM/JJJJ' },
      { key: 'end', label: 'Bis', placeholder: 'MM/JJJJ' },
      { key: 'description', label: 'Schwerpunkt / Ergänzung', placeholder: 'Schwerpunkt, Note oder relevante Inhalte', kind: 'textarea', rows: 2, full: true },
    ],
  });
}

function renderSkills(data) {
  return collectionPage({
    tab: 'skills', collection: 'skills', list: 'skills',
    emptyTitle: 'Mach deine Stärken sichtbar.',
    emptyText: 'Nenne konkrete Kompetenzen statt allgemeiner Eigenschaften. Eine Kategorie ist optional.',
    addLabel: 'Kompetenz hinzufügen',
    titleOf: item => item.name || 'Neue Kompetenz',
    fields: [
      { key: 'name', label: 'Kompetenz', placeholder: 'z. B. Datenanalyse', full: true },
      { key: 'category', label: 'Kategorie · optional', placeholder: 'z. B. Tools, Fachwissen' },
      { key: 'level', label: 'Niveau · für Balken', kind: 'range' },
    ],
    note: `${data.skills.length} ${data.skills.length === 1 ? 'Kompetenz' : 'Kompetenzen'} · Darstellung frei wählbar`,
  });
}

function renderLanguages(data) {
  return collectionPage({
    tab: 'languages', collection: 'languages', list: 'languages',
    emptyTitle: 'Sprachen einfach ergänzen.',
    emptyText: 'Nenne deine Sprachkenntnisse — ein Zertifikat oder eine Selbsteinschätzung ist optional.',
    addLabel: 'Sprache hinzufügen',
    titleOf: item => item.language || 'Neue Sprache',
    fields: [
      { key: 'language', label: 'Sprache', placeholder: 'z. B. Deutsch', full: true },
      { key: 'proficiency', label: 'Niveau', placeholder: 'z. B. C1, fließend, Muttersprache' },
      { key: 'details', label: 'Nachweis · optional', placeholder: 'z. B. Cambridge Certificate' },
    ],
    note: `${data.languages.length} ${data.languages.length === 1 ? 'Sprache' : 'Sprachen'}`,
  });
}

function renderExtras(data) {
  const projects = data.projects;
  const certificates = data.certificates;
  const projectCards = projects.length
    ? `<div class="entry-list">${projects.map((item, index) => entryCard({ list: 'projects', item, index, length: projects.length, title: item.title || 'Neues Projekt', fields: [
      { key: 'title', label: 'Projekt', placeholder: 'Projektname', full: true },
      { key: 'role', label: 'Deine Rolle', placeholder: 'z. B. Konzept & UX' },
      { key: 'period', label: 'Zeitraum', placeholder: 'z. B. 2024' },
      { key: 'url', label: 'Link · optional', placeholder: 'projekt.de' },
      { key: 'description', label: 'Kurzbeschreibung', placeholder: 'Was war deine Aufgabe oder Wirkung?', kind: 'textarea', rows: 3, full: true },
    ] })).join('')}</div>`
    : emptyState('Projekte mit Wirkung.', 'Ein gutes Projekt zeigt, was du konkret beigetragen hast.', '↗');
  const certificateCards = certificates.length
    ? `<div class="entry-list">${certificates.map((item, index) => entryCard({ list: 'certificates', item, index, length: certificates.length, title: item.title || 'Neues Zertifikat', fields: [
      { key: 'title', label: 'Zertifikat / Auszeichnung', placeholder: 'Titel', full: true },
      { key: 'issuer', label: 'Ausgestellt von', placeholder: 'Organisation' },
      { key: 'date', label: 'Jahr / Datum', placeholder: 'z. B. 2024' },
    ] })).join('')}</div>`
    : emptyState('Relevantes belegen.', 'Zertifikate, Lizenzen oder Auszeichnungen — nur wenn sie zum Ziel passen.', '✳');
  const customBlocks = data.customSections.map(section => {
    const entries = section.entries.length
      ? `<div class="entry-list">${section.entries.map((item, index) => entryCard({ list: 'customEntries', sectionId: section.id, item, index, length: section.entries.length, title: item.title || 'Neuer Eintrag', fields: [
        { key: 'title', label: 'Eintrag', placeholder: 'Titel / Thema', full: true },
        { key: 'subtitle', label: 'Zusatz', placeholder: 'Rolle, Ort oder Organisation' },
        { key: 'date', label: 'Zeitraum', placeholder: 'z. B. 2022–2024' },
        { key: 'description', label: 'Beschreibung · optional', placeholder: 'Die wichtigsten Details in ein bis zwei Sätzen.', kind: 'textarea', rows: 3, full: true },
      ] })).join('')}</div>`
      : emptyState('Noch keine Einträge.', 'Füge passende Details zu diesem Abschnitt hinzu.', '＋');
    return `<section class="extra-section" data-custom-section="${escapeHTML(section.id)}">
      <div class="extra-section-head"><div><h2>${escapeHTML(section.title)}</h2><p>Eigener Abschnitt · frei benennbar</p></div><button class="small-button remove-custom" type="button" data-action="delete-custom-section" data-section-id="${escapeHTML(section.id)}">Abschnitt entfernen</button></div>
      ${field({ label: 'Überschrift im PDF', value: getSectionTitle(data, section.id), customTitle: section.id, placeholder: 'Abschnittsname', maxLength: 80 })}
      ${entries}${addButton('customEntries', 'Eintrag hinzufügen', section.id)}
    </section>`;
  }).join('');
  const body = `<div class="editor-card">
      <div class="editor-card-head"><div><h2>Projekte</h2><p>Eigeninitiative, Ergebnisse und Arbeitsproben.</p></div><span class="page-step">${projects.length}</span></div>
      ${projectCards}${addButton('projects', 'Projekt hinzufügen')}
    </div>
    <div class="editor-card">
      <div class="editor-card-head"><div><h2>Zertifikate &amp; Auszeichnungen</h2><p>Relevante Qualifikationen kompakt aufführen.</p></div><span class="page-step">${certificates.length}</span></div>
      ${certificateCards}${addButton('certificates', 'Zertifikat hinzufügen')}
    </div>
    <div class="design-block-title custom-sections-title"><h2>Eigene Abschnitte</h2><span>${data.customSections.length} angelegt</span></div>
    ${customBlocks || `<div class="add-custom-row"><p>Was macht dein Profil besonders?</p><button class="small-button" type="button" data-action="add-custom-section">＋ Abschnitt anlegen</button></div>`}
    ${customBlocks ? `<button class="add-entry-button" type="button" data-action="add-custom-section"><span aria-hidden="true">＋</span>Eigenen Abschnitt hinzufügen</button>` : ''}`;
  return pageShell('extras', body);
}

function templateCard(id, selected) {
  const info = TEMPLATE_INFO[id];
  const previewClasses = { modern: 'modern-mini', classic: 'classic-mini', minimal: 'minimal-mini', compact: 'compact-mini' }[id];
  return `<button type="button" class="template-card${selected === id ? ' is-selected' : ''}" data-template="${id}" aria-pressed="${selected === id}">
    <span class="template-mini ${previewClasses}" aria-hidden="true"><span></span><i></i></span><strong>${escapeHTML(info.title)}</strong><small>${escapeHTML(info.detail)}</small>
  </button>`;
}

function renderDesign(data) {
  const design = data.design;
  const keys = getSectionKeys(data);
  const orderRows = keys.map((key, index) => {
    const visible = !data.hiddenSections.includes(key);
    const custom = data.customSections.find(section => section.id === key);
    const defaultTitle = SECTION_INFO.find(section => section.id === key)?.title || custom?.title || 'Abschnitt';
    const title = getSectionTitle(data, key);
    return `<div class="order-row${visible ? '' : ' order-hidden'}" data-order-key="${escapeHTML(key)}">
      <div class="order-arrows"><button type="button" class="entry-action" data-action="move-section" data-key="${escapeHTML(key)}" data-dir="up"${index === 0 ? ' disabled' : ''} aria-label="${escapeHTML(title)} nach oben" title="Nach oben">↑</button><button type="button" class="entry-action" data-action="move-section" data-key="${escapeHTML(key)}" data-dir="down"${index === keys.length - 1 ? ' disabled' : ''} aria-label="${escapeHTML(title)} nach unten" title="Nach unten">↓</button></div>
      <span class="order-name">${escapeHTML(defaultTitle)}</span>
      <input class="field-input" type="text" value="${escapeHTML(title)}" maxlength="80" data-section-title="${escapeHTML(key)}" aria-label="Überschrift für ${escapeHTML(title)}">
      <label class="switch" title="${visible ? 'Abschnitt ausblenden' : 'Abschnitt einblenden'}"><input type="checkbox" data-section-visible="${escapeHTML(key)}"${visible ? ' checked' : ''} aria-label="${visible ? 'Abschnitt anzeigen' : 'Abschnitt ausblenden'}: ${escapeHTML(title)}"><span class="switch-track"></span></label>
    </div>`;
  }).join('');
  const body = `<div class="design-block">
      <div class="design-block-title"><h2>Vorlage</h2><span>Jederzeit änderbar</span></div>
      <div class="template-grid">${Object.keys(TEMPLATE_INFO).map(id => templateCard(id, design.template)).join('')}</div>
    </div>
    <div class="design-block">
      <div class="design-block-title"><h2>Spaltenaufbau</h2><span>Bestimmt die Seitenstruktur</span></div>
      <div class="option-grid">
        <button type="button" class="choice-button${design.layout === 'single' ? ' is-selected' : ''}" data-layout="single" aria-pressed="${design.layout === 'single'}"><span class="choice-radio"></span>Eine Spalte</button>
        <button type="button" class="choice-button${design.layout === 'sidebar' ? ' is-selected' : ''}" data-layout="sidebar" aria-pressed="${design.layout === 'sidebar'}"><span class="choice-radio"></span>Mit Seitenleiste</button>
      </div>
    </div>
    <div class="design-block">
      <div class="design-block-title"><h2>Deine Akzentfarbe</h2><span>Dezent und professionell</span></div>
      <div class="color-controls"><label class="field"><span class="field-label">Frei wählen</span><input type="color" value="${escapeHTML(design.accent)}" data-bind="design.accent" aria-label="Akzentfarbe frei wählen"></label><div class="color-swatches" aria-label="Farbvorschläge">${COLOR_PRESETS.map(color => `<button type="button" class="color-swatch${design.accent.toLowerCase() === color.toLowerCase() ? ' is-selected' : ''}" style="background:${color}" data-color="${color}" aria-label="Akzentfarbe ${color}" title="${color}"></button>`).join('')}</div></div>
    </div>
    <div class="design-block">
      <div class="design-block-title"><h2>Feinschliff</h2><span>Für deinen Stil und Umfang</span></div>
      <div class="design-selects">
        ${selectField({ label: 'Schriftbild', value: design.font, bind: 'design.font', options: [{ value: 'sans', label: 'Klar & modern' }, { value: 'humanist', label: 'Offen & freundlich' }, { value: 'serif', label: 'Klassisch & editorial' }] })}
        ${selectField({ label: 'Seitengröße', value: design.paper, bind: 'design.paper', options: [{ value: 'a4', label: 'A4 · Europa' }, { value: 'letter', label: 'US Letter' }] })}
        ${selectField({ label: 'Textgröße', value: design.textSize, bind: 'design.textSize', options: [{ value: 'small', label: 'Kompakt' }, { value: 'normal', label: 'Standard' }, { value: 'large', label: 'Großzügig' }] })}
        ${selectField({ label: 'Abstände', value: design.density, bind: 'design.density', options: [{ value: 'compact', label: 'Kompakt' }, { value: 'balanced', label: 'Ausgewogen' }, { value: 'airy', label: 'Luftig' }] })}
        ${selectField({ label: 'Kompetenzen zeigen als', value: design.skillDisplay, bind: 'design.skillDisplay', options: [{ value: 'tags', label: 'Schlagwörter' }, { value: 'bars', label: 'Balken' }, { value: 'plain', label: 'Einfache Liste' }] })}
      </div>
      <div class="toggle-row"><div class="toggle-copy"><strong>Profilfoto anzeigen</strong><small>Ein Foto ist optional — das Layout passt sich an.</small></div><label class="switch"><input type="checkbox" data-bind="design.showPhoto"${design.showPhoto ? ' checked' : ''} aria-label="Profilfoto im Lebenslauf anzeigen"><span class="switch-track"></span></label></div>
    </div>
    <div class="design-block">
      <div class="design-block-title"><h2>Kopfzeile</h2><span>Auch leer möglich</span></div>
      ${field({ label: 'Kleine Zeile über deinem Namen', value: design.documentLabel, bind: 'design.documentLabel', placeholder: 'z. B. Lebenslauf oder Portfolio', maxLength: 60 })}
    </div>
    <div class="design-block">
      <div class="design-block-title"><h2>Abschnitte &amp; Reihenfolge</h2><span>Einblenden, ausblenden, sortieren</span></div>
      <div class="order-list">${orderRows}</div>
      <div class="design-footnote"><span aria-hidden="true">↕</span><div>Die Reihenfolge gilt innerhalb der gewählten Spalte. Nicht benötigte Bereiche kannst du ausblenden — deine Inhalte bleiben gespeichert.</div></div>
    </div>`;
  return pageShell('design', body);
}

function auditRow(item, type = 'check') {
  const statusLabels = { good: 'Passt', warning: 'Prüfen', missing: 'Offen', optional: 'Optional', tip: 'Tipp' };
  const symbols = { good: '✓', warning: '!', missing: '×', optional: '·', tip: '↗' };
  return `<article class="review-row status-${escapeHTML(item.status)}">
    <span class="review-symbol" aria-hidden="true">${symbols[item.status] || '·'}</span>
    <div class="review-copy"><div class="review-title-row"><strong>${escapeHTML(item.title)}</strong><span class="review-status">${statusLabels[item.status] || 'Hinweis'}</span></div><p>${escapeHTML(item.detail)}</p></div>
    <button class="small-button review-jump" type="button" data-action="go-tab" data-go-tab="${escapeHTML(item.tab)}" aria-label="${escapeHTML(item.title)} bearbeiten">Ansehen</button>
  </article>`;
}

function renderKeywordResults(data) {
  const result = compareJobKeywords(data);
  if (!data.target.jobDescription.trim()) {
    return `<div class="keyword-empty"><span aria-hidden="true">⌕</span><div><strong>Noch keine Stellenanzeige eingefügt.</strong><p>Die wichtigsten Begriffe daraus werden mit deinen echten CV-Inhalten verglichen. Die Anzeige selbst wird nie ins PDF übernommen.</p></div></div>`;
  }
  if (!result.terms.length) {
    return `<div class="keyword-empty"><span aria-hidden="true">⌕</span><div><strong>Keine passenden Suchbegriffe erkannt.</strong><p>Füge etwas mehr Text ein. Sehr kurze oder häufige Wörter werden ignoriert.</p></div></div>`;
  }
  const chips = items => items.length
    ? `<div class="keyword-chips">${items.map(item => `<span class="keyword-chip"><span>${escapeHTML(item.term)}</span>${item.count > 1 ? `<small>×${item.count}</small>` : ''}</span>`).join('')}</div>`
    : `<p class="keyword-none">Keine in den häufigsten Begriffen.</p>`;
  return `<div class="keyword-overview"><div class="keyword-stat"><strong>${result.present.length}</strong><span>bereits im Lebenslauf</span></div><div class="keyword-stat keyword-stat-open"><strong>${result.missing.length}</strong><span>nicht gefunden</span></div><span class="keyword-words">${result.wordCount} Wörter geprüft</span></div>
    <div class="keyword-columns"><section><h3>Schon sichtbar</h3>${chips(result.present)}</section><section><h3>Noch nicht gefunden</h3>${chips(result.missing)}</section></div>
    <p class="keyword-caution">Ein fehlender Begriff ist kein To-do, wenn er nicht zu deiner echten Erfahrung passt. Kein Text wird automatisch in deinen Lebenslauf geschrieben.</p>`;
}

function renderCheck(data) {
  const review = auditResume(data);
  const completeText = review.score === 100
    ? 'Die wichtigsten Grundlagen sind da. Lies den Lebenslauf trotzdem einmal laut und prüfe, ob er zur Stelle passt.'
    : `${review.ready} von ${review.total} Grundlagen sind abgehakt. Die offenen Punkte sind Hinweise, keine Bewertung deiner Person.`;
  const body = `<section class="review-score-card">
      <div class="review-score-gauge" style="--score:${review.score}%" role="img" aria-label="${review.score} Prozent der Basis-Punkte abgehakt"><span>${review.score}<small>%</small></span></div>
      <div class="review-score-copy"><span class="eyebrow">DEIN BASIS-CHECK</span><h2>${review.ready} / ${review.total} Punkte abgehakt</h2><p>${escapeHTML(completeText)}</p></div>
    </section>
    <div class="review-disclaimer"><span aria-hidden="true">ⓘ</span>Ein lokaler Plausibilitäts-Check, keine automatische Qualitätsnote und keine Rechts- oder Karriereberatung.</div>
    <section class="review-section"><div class="review-section-head"><div><h2>Die Grundlagen</h2><p>Mit einem Klick springst du direkt zum passenden Bereich.</p></div><span class="review-section-count">${review.total} PUNKTE</span></div><div class="review-list">${review.checks.map(item => auditRow(item)).join('')}</div></section>
    <section class="review-section"><div class="review-section-head"><div><h2>Der letzte Feinschliff</h2><p>Optionale Hinweise — nur verwenden, wenn sie wirklich passen.</p></div></div><div class="review-list">${review.tips.map(item => auditRow(item, 'tip')).join('')}</div></section>
    <section class="review-panel ats-panel">
      <div class="review-panel-heading"><span class="review-panel-icon" aria-hidden="true">A</span><div><span class="eyebrow">OPTIONALER PRESET</span><h2>Einfaches Layout für Bewerbungsportale</h2><p>Einspaltig, klare Überschriften, keine Kompetenzbalken. Das kann die maschinelle Erkennung erleichtern — garantiert aber kein bestimmtes ATS-Ergebnis.</p></div></div>
      <button class="button button-quiet ats-button" type="button" data-action="apply-ats">${data.design.layout === 'single' && data.design.skillDisplay !== 'bars' && !(data.design.showPhoto && data.profile.photo) ? 'Preset erneut anwenden' : 'Einfaches Layout anwenden'} <span aria-hidden="true">↗</span></button>
    </section>
    <section class="review-panel job-match-panel">
      <div class="review-panel-heading"><span class="review-panel-icon" aria-hidden="true">⌕</span><div><span class="eyebrow">LOKALER TEXTABGLEICH</span><h2>Stellenanzeige mitdenken</h2><p>Vergleiche häufige Begriffe der Anzeige mit deinen CV-Inhalten, bevor du diese Variante anpasst.</p></div></div>
      <div class="field-grid target-fields">
        ${field({ label: 'Zielrolle · nur für dich', value: data.target.role, bind: 'target.role', placeholder: 'z. B. Product Designerin', maxLength: 180 })}
        ${field({ label: 'Unternehmen · nur für dich', value: data.target.company, bind: 'target.company', placeholder: 'Unternehmen', maxLength: 180 })}
        ${field({ label: 'Stellenanzeige einfügen', value: data.target.jobDescription, bind: 'target.jobDescription', placeholder: 'Text hier einfügen. Die Anzeige bleibt lokal und wird nicht gedruckt.', rows: 7, full: true, maxLength: 20_000, hint: 'Bis zu 20.000 Zeichen. Kein Upload, keine externe Analyse.' })}
      </div>
      <div class="keyword-actions"><span>Nur Wortvergleich · keine KI · keine automatische Übernahme</span><button class="small-button" type="button" data-action="clear-job-description">Anzeige leeren</button></div>
      <div id="keyword-results" aria-live="polite">${renderKeywordResults(data)}</div>
    </section>`;
  return pageShell('check', body);
}

function renderImportAnalysis() {
  if (!importDraft) return '';
  const { stats, warnings } = importDraft;
  const countCards = [
    { label: 'Berufserfahrung', value: stats.experiences },
    { label: 'Ausbildung', value: stats.education },
    { label: 'Kompetenzen', value: stats.skills },
    { label: 'Sprachen', value: stats.languages },
    { label: 'Projekte & Zertifikate', value: stats.projects + stats.certificates },
  ];
  const data = importDraft.data;
  const previewRows = [
    ['Berufsbezeichnung', data.profile.headline],
    ['Kurzprofil', data.profile.summary],
    ['Letzte Station', data.experiences[0] ? [data.experiences[0].role, data.experiences[0].employer].filter(Boolean).join(' · ') : ''],
    ['Ausbildung', data.education[0] ? [data.education[0].degree, data.education[0].school].filter(Boolean).join(' · ') : ''],
    ['Kompetenzen', data.skills.slice(0, 6).map(item => item.name).join(' · ')],
  ].filter(([, value]) => value).map(([label, value]) => `<div class="import-preview-row"><span>${escapeHTML(label)}</span><strong>${escapeHTML(String(value).slice(0, 260))}</strong></div>`).join('');
  const warningsMarkup = warnings.length
    ? `<ul class="import-warnings">${warnings.map(warning => `<li>${escapeHTML(warning)}</li>`).join('')}</ul>`
    : '<p class="import-success-note">Die wichtigsten Bereiche wurden erkannt. Schau den Text bitte trotzdem durch — der Import ist eine erste Sortierung, keine perfekte automatische Übernahme.</p>';
  return `<section class="import-analysis" id="import-analysis" aria-live="polite">
    <div class="import-analysis-head"><span class="import-analysis-icon" aria-hidden="true">✦</span><div><span class="eyebrow">VORSCHAU · NOCH NICHT GESPEICHERT</span><h2>Das haben wir erkannt</h2><p>${stats.hasName ? `Profil für ${escapeHTML(importDraft.data.profile.fullName)}.` : 'Einige Angaben brauchen nach dem Import noch deinen Blick.'} ${stats.hasContact ? 'Mindestens ein Kontaktweg wurde gefunden.' : 'Kontaktdaten wurden nicht sicher erkannt.'}</p></div></div>
    <div class="import-count-grid">${countCards.map(card => `<div class="import-count-card"><strong>${card.value}</strong><span>${escapeHTML(card.label)}</span></div>`).join('')}</div>
    ${previewRows ? `<div class="import-preview-list" aria-label="Beispiele der erkannten Inhalte">${previewRows}</div>` : ''}
    ${warningsMarkup}
    <div class="import-analysis-foot"><p>Es entsteht eine <strong>neue Variante</strong>. Bestehende Lebensläufe werden nicht verändert. Das ursprüngliche PDF wird nicht gespeichert.</p><button class="button button-primary" type="button" data-action="create-imported-variant"${stats.hasContent ? '' : ' disabled'}>Als neuen Lebenslauf übernehmen <span aria-hidden="true">↗</span></button></div>
  </section>`;
}

function renderImportPage() {
  const statusMarkup = importStatus.message
    ? `<div class="import-status is-${escapeHTML(importStatus.kind)}" id="import-status" role="status" aria-live="polite"><span aria-hidden="true">${importStatus.kind === 'error' ? '!' : importStatus.kind === 'success' ? '✓' : 'ⓘ'}</span><p>${escapeHTML(importStatus.message)}</p></div>`
    : '<div id="import-status" role="status" aria-live="polite"></div>';
  const fileMarkup = importFileName
    ? `<p class="import-file-name"><span aria-hidden="true">▤</span>${escapeHTML(importFileName)}</p>`
    : '';
  const body = `<section class="import-start-card"><div class="import-start-icon" aria-hidden="true">↥</div><div><span class="eyebrow">DEIN PDF BLEIBT DEINS</span><h2>Inhalte behalten. Auftritt erneuern.</h2><p>Indeed-PDF oder anderen textbasierten Lebenslauf einlesen, kurz prüfen und daraus eine neue, gestaltbare Variante machen. Danach kannst du sie mit einer von vier Vorlagen auffrischen.</p></div></section>
    <section class="import-upload-card">
      <div class="import-upload-heading"><div><h2>1. Datei auswählen</h2><p>Unterstützt textbasierte PDF-Dateien und einfache TXT-Dateien bis 15 MB.</p></div><span class="import-upload-mark" aria-hidden="true">PDF</span></div>
      <div class="import-upload-actions"><button class="button button-quiet" type="button" data-action="choose-resume-import">PDF oder TXT auswählen <span aria-hidden="true">↗</span></button>${fileMarkup}</div>
      <input class="visually-hidden" type="file" id="resume-import-file" accept="application/pdf,.pdf,text/plain,.txt" tabindex="-1">
      <p class="import-privacy-note"><strong>Nur lokal.</strong> Es wird nichts hochgeladen. Das Original-PDF bleibt außerhalb des Lebenslauf-Speichers; übernommen werden erst die Angaben, die du bestätigst.</p>
    </section>
    <div class="import-or-divider"><span>ODER</span></div>
    <section class="import-text-card">
      <div class="import-upload-heading"><div><h2>2. Text prüfen und sortieren</h2><p>Du kannst den erkannten Inhalt vor der Übernahme korrigieren — oder Text aus einer PDF hier einfügen.</p></div></div>
      ${statusMarkup}
      <label class="field"><span class="field-label" for="resume-import-text">Erkannter oder eingefügter Lebenslauftext</span><textarea class="field-input import-textarea" id="resume-import-text" maxlength="${MAX_IMPORT_TEXT_LENGTH}" rows="12" placeholder="Nach der Dateiauswahl erscheint der Text hier. Du kannst ihn auch aus einem PDF kopieren und einfügen.">${escapeHTML(importText)}</textarea><span class="field-hint">Bis zu ${MAX_IMPORT_TEXT_LENGTH.toLocaleString('de-DE')} Zeichen. Überschriften wie „Berufserfahrung“, „Ausbildung“ und „Kenntnisse“ helfen beim Sortieren.</span></label>
      <div class="import-text-actions"><span>Text-PDF: Inhalte werden auslesbar · Scan-PDF: bitte Text kopieren oder eine TXT-Datei nutzen</span><button class="button button-primary" type="button" data-action="analyze-import-text">Inhalte erkennen <span aria-hidden="true">→</span></button></div>
    </section>
    ${renderImportAnalysis()}`;
  return pageShell('import', body);
}

function renderGuideHome() {
  const current = activeVariant();
  const sampleCopy = state.demoMode
    ? 'Das Beispiel ist nur zum Anschauen da. Du kannst es ersetzen oder mit einem leeren Dokument anfangen.'
    : `Du arbeitest gerade an „${current?.name || 'deiner Variante'}“. Deine vorhandenen Inhalte bleiben erhalten.`;
  const primaryAction = guidedMode ? 'guide-resume' : 'guide-use-current';
  const primaryTitle = guidedMode
    ? `Weiter: ${GUIDE_STEPS[guidedStep].short}`
    : state.demoMode ? 'Mit dem Beispiel loslegen' : 'Mit dieser Variante weitermachen';
  const primaryDetail = guidedMode
    ? `Du bist bei Schritt ${guidedStep + 1} von ${GUIDE_STEPS.length}. Deine bisherigen Eingaben bleiben erhalten.`
    : state.demoMode ? 'Du kannst Mara Winter direkt mit deinen eigenen Angaben überschreiben.' : 'Wir gehen deine aktuelle Variante gemeinsam durch.';
  return `<div class="editor-page page-guide">
    <div class="page-kicker"><span>DEIN EINFACHER START</span><span class="page-step">7 SCHRITTE · IN DEINEM TEMPO</span></div>
    <h1>Wir machen das zusammen.</h1>
    <p class="page-intro">Ich führe dich vom Profil bis zum PDF. Du kannst jeden Schritt überspringen, später weitermachen oder jederzeit frei bearbeiten.</p>
    <div class="guide-welcome-card"><div class="guide-welcome-mark" aria-hidden="true">✦</div><div><span class="eyebrow">KEIN PERFEKTIONSDRUCK</span><h2>Erst ein guter Entwurf. Dann der Feinschliff.</h2><p>${escapeHTML(sampleCopy)} Deine Daten bleiben auf diesem Gerät.</p></div></div>
    <div class="guide-start-options">
      <button class="guide-start-option guide-start-primary" type="button" data-action="${primaryAction}"><span class="guide-option-index">01</span><span class="guide-option-copy"><strong>${escapeHTML(primaryTitle)}</strong><small>${escapeHTML(primaryDetail)}</small></span><span class="guide-option-arrow" aria-hidden="true">→</span></button>
      <button class="guide-start-option" type="button" data-action="guide-new-blank"><span class="guide-option-index">＋</span><span class="guide-option-copy"><strong>Ganz leer anfangen</strong><small>Legt eine neue Variante an. Deine bestehenden Lebensläufe bleiben unangetastet.</small></span><span class="guide-option-arrow" aria-hidden="true">→</span></button>
    </div>
    <button class="guide-skip-link" type="button" data-action="guide-free">Ich kenne mich aus — direkt frei bearbeiten</button>
    <button class="guide-import-link" type="button" data-action="go-tab" data-go-tab="import">Schon einen Lebenslauf als PDF? Inhalte übernehmen und neu gestalten →</button>
    <div class="guide-privacy-note"><span aria-hidden="true">⌑</span><span><strong>Dein Tempo, deine Daten.</strong> Es gibt keine Pflichtfelder und keinen Upload. Du kannst jeden Schritt überspringen.</span></div>
  </div>`;
}

function renderGuidedBanner() {
  const step = GUIDE_STEPS[guidedStep] || GUIDE_STEPS[0];
  const isFirst = guidedStep === 0;
  const isLast = guidedStep === GUIDE_STEPS.length - 1;
  const progress = Math.round((guidedStep + 1) / GUIDE_STEPS.length * 100);
  return `<section class="guided-banner" aria-label="Geführter Ablauf">
    <div class="guided-banner-top"><span class="guided-step-tag">SCHRITT ${guidedStep + 1} VON ${GUIDE_STEPS.length}</span><button class="guide-exit-button" type="button" data-action="guide-exit">Assistent beenden <span aria-hidden="true">×</span></button></div>
    <div class="guided-progress" role="progressbar" aria-label="Fortschritt im geführten Ablauf" aria-valuemin="0" aria-valuemax="${GUIDE_STEPS.length}" aria-valuenow="${guidedStep + 1}"><span style="width:${progress}%"></span></div>
    <h2>${escapeHTML(step.title)}</h2><p>${escapeHTML(step.help)}</p>
    <div class="guided-banner-actions"><button class="small-button" type="button" data-action="guide-previous"${isFirst ? ' disabled' : ''}>← Zurück</button><span>Felder sind optional — du kannst einfach weitergehen.</span><button class="button button-primary guided-next" type="button" data-action="${isLast ? 'guide-finish' : 'guide-next'}">${isLast ? 'Fertig — zum PDF' : `Weiter: ${escapeHTML(GUIDE_STEPS[guidedStep + 1].short)} →`}</button></div>
  </section>`;
}

function renderEditor() {
  const data = activeData();
  if (!data) return;
  const page = activeTab === 'guide' ? renderGuideHome() : ({
    profile: () => renderProfile(data),
    experience: () => renderExperience(data),
    education: () => renderEducation(data),
    skills: () => renderSkills(data),
    languages: () => renderLanguages(data),
    extras: () => renderExtras(data),
    design: () => renderDesign(data),
    check: () => renderCheck(data),
    import: () => renderImportPage(),
  }[activeTab]?.() || renderProfile(data));
  const isCurrentGuideStep = activeTab === GUIDE_STEPS[guidedStep]?.tab;
  editorContent.innerHTML = `${guidedMode && isCurrentGuideStep ? renderGuidedBanner() : ''}${page}`;
  $$('.nav-item', document).forEach(button => {
    const active = button.dataset.tab === activeTab;
    button.classList.toggle('is-active', active);
    button.classList.toggle('is-guiding', button.dataset.tab === 'guide' && guidedMode);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  refreshEditorIndicators();
}

function getCompleteness(data) {
  const profile = data.profile;
  const checks = [
    Boolean(profile.fullName.trim()), Boolean(profile.headline.trim()), Boolean(profile.email.trim()),
    Boolean(profile.summary.trim()), data.experiences.length > 0, data.education.length > 0,
    data.skills.length > 0, data.languages.length > 0,
  ];
  return Math.round(checks.filter(Boolean).length / checks.length * 100);
}

function initials(name) {
  return String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('');
}

function refreshEditorIndicators() {
  const data = activeData();
  if (!data) return;
  const completion = getCompleteness(data);
  const completionValue = $('.completion-value');
  if (completionValue) completionValue.textContent = `${completion} %`;
  const completionBar = $('.completion-track span');
  if (completionBar) $('.completion-track').style.setProperty('--progress', `${completion}%`);
  const status = $('[data-status-for="profile"]');
  if (status) status.classList.toggle('is-complete', completion >= 75);
  const counts = {
    experiences: data.experiences.length,
    education: data.education.length,
    skills: data.skills.length,
    languages: data.languages.length,
    extras: data.projects.length + data.certificates.length + data.customSections.reduce((sum, section) => sum + section.entries.length, 0),
  };
  $$('[data-count-for]').forEach(element => {
    const count = counts[element.dataset.countFor] || 0;
    element.textContent = count ? String(count) : '';
  });
  const checkScore = $('[data-check-score]');
  if (checkScore) checkScore.textContent = `${auditResume(data).score}%`;
  const guideProgress = $('[data-guide-progress]');
  if (guideProgress) guideProgress.textContent = guidedMode ? `${guidedStep + 1}/${GUIDE_STEPS.length}` : '';
}

function safeContactItems(profile) {
  return [profile.location, profile.email, profile.phone, profile.website, profile.linkedin, profile.additionalContact]
    .map(value => String(value || '').trim())
    .filter(Boolean);
}

function formattedDates(start, end, current = false) {
  const first = String(start || '').trim();
  const last = current ? 'heute' : String(end || '').trim();
  if (first && last) return `${first} – ${last}`;
  return first || last;
}

function sectionHeading(data, key) {
  return `<h2 class="cv-section-title">${escapeHTML(getSectionTitle(data, key))}</h2>`;
}

function nonEmpty(item, keys) {
  return keys.some(key => String(item[key] ?? '').trim());
}

function renderExperienceSection(data) {
  const items = data.experiences.filter(item => nonEmpty(item, ['role', 'employer', 'location', 'highlights']));
  if (!items.length) return '';
  const entries = items.map(item => {
    const date = formattedDates(item.start, item.end, item.current);
    const meta = [item.employer, item.location].filter(value => String(value || '').trim()).join(' · ');
    const bullets = String(item.highlights || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    return `<div class="cv-entry">
      <div class="cv-entry-head"><strong class="cv-entry-title">${escapeHTML(item.role || item.employer || 'Berufserfahrung')}</strong>${date ? `<span class="cv-entry-date">${escapeHTML(date)}</span>` : ''}</div>
      ${meta ? `<p class="cv-entry-subtitle">${escapeHTML(meta)}</p>` : ''}
      ${bullets.length ? `<ul class="cv-bullets">${bullets.map(line => `<li>${escapeHTML(line)}</li>`).join('')}</ul>` : ''}
    </div>`;
  }).join('');
  return `<section class="cv-section" data-section="experience">${sectionHeading(data, 'experience')}${entries}</section>`;
}

function renderSummarySection(data) {
  if (!data.profile.summary.trim()) return '';
  return `<section class="cv-section cv-summary" data-section="summary">${sectionHeading(data, 'summary')}<p>${textWithBreaks(data.profile.summary)}</p></section>`;
}

function renderEducationSection(data) {
  const items = data.education.filter(item => nonEmpty(item, ['degree', 'school', 'location', 'description']));
  if (!items.length) return '';
  const entries = items.map(item => {
    const date = formattedDates(item.start, item.end);
    const meta = [item.school, item.location].filter(value => String(value || '').trim()).join(' · ');
    return `<div class="cv-entry">
      <div class="cv-entry-head"><strong class="cv-entry-title">${escapeHTML(item.degree || item.school || 'Ausbildung')}</strong>${date ? `<span class="cv-entry-date">${escapeHTML(date)}</span>` : ''}</div>
      ${meta ? `<p class="cv-entry-subtitle">${escapeHTML(meta)}</p>` : ''}
      ${item.description ? `<p class="cv-entry-description">${textWithBreaks(item.description)}</p>` : ''}
    </div>`;
  }).join('');
  return `<section class="cv-section" data-section="education">${sectionHeading(data, 'education')}${entries}</section>`;
}

function renderSkillsSection(data) {
  const items = data.skills.filter(item => String(item.name || '').trim());
  if (!items.length) return '';
  let content = '';
  if (data.design.skillDisplay === 'plain') {
    content = `<div class="cv-skill-plain">${items.map(item => `<span>${escapeHTML(item.name)}</span>`).join('')}</div>`;
  } else if (data.design.skillDisplay === 'bars') {
    content = `<div class="cv-skill-bars">${items.map(item => `<div class="cv-skill-bar-row"><strong>${escapeHTML(item.name)}</strong><span>${item.level ? `${item.level}/5` : ''}</span><span class="cv-skill-bar" aria-hidden="true">${[1, 2, 3, 4, 5].map(level => `<i${level <= item.level ? ' class="is-filled"' : ''}></i>`).join('')}</span></div>`).join('')}</div>`;
  } else {
    const categories = [...new Set(items.map(item => String(item.category || '').trim()).filter(Boolean))];
    if (categories.length) {
      const groups = new Map();
      for (const item of items) {
        const category = String(item.category || '').trim() || 'Weitere';
        if (!groups.has(category)) groups.set(category, []);
        groups.get(category).push(item);
      }
      content = [...groups.entries()].map(([category, group]) => `${category !== 'Weitere' ? `<span class="cv-skill-category">${escapeHTML(category)}</span>` : ''}<div class="cv-skill-list">${group.map(item => `<span class="cv-skill-tag">${escapeHTML(item.name)}</span>`).join('')}</div>`).join('');
    } else content = `<div class="cv-skill-list">${items.map(item => `<span class="cv-skill-tag">${escapeHTML(item.name)}</span>`).join('')}</div>`;
  }
  return `<section class="cv-section sidebar-section" data-section="skills">${sectionHeading(data, 'skills')}${content}</section>`;
}

function renderLanguagesSection(data) {
  const items = data.languages.filter(item => nonEmpty(item, ['language', 'proficiency', 'details']));
  if (!items.length) return '';
  return `<section class="cv-section sidebar-section" data-section="languages">${sectionHeading(data, 'languages')}<div class="cv-language-list">${items.map(item => `<div class="cv-language"><div class="cv-language-copy"><strong>${escapeHTML(item.language || 'Sprache')}</strong><span>${escapeHTML(item.proficiency)}</span></div>${item.details ? `<small>${escapeHTML(item.details)}</small>` : ''}</div>`).join('')}</div></section>`;
}

function renderProjectsSection(data) {
  const items = data.projects.filter(item => nonEmpty(item, ['title', 'role', 'period', 'url', 'description']));
  if (!items.length) return '';
  const entries = items.map(item => `<div class="cv-entry">
    <div class="cv-entry-head"><strong class="cv-entry-title">${escapeHTML(item.title || 'Projekt')}</strong>${item.period ? `<span class="cv-entry-date">${escapeHTML(item.period)}</span>` : ''}</div>
    ${item.role ? `<p class="cv-entry-subtitle">${escapeHTML(item.role)}</p>` : ''}
    ${item.description ? `<p class="cv-entry-description">${textWithBreaks(item.description)}</p>` : ''}
    ${item.url ? `<p class="cv-entry-meta">${escapeHTML(item.url)}</p>` : ''}
  </div>`).join('');
  return `<section class="cv-section" data-section="projects">${sectionHeading(data, 'projects')}${entries}</section>`;
}

function renderCertificatesSection(data) {
  const items = data.certificates.filter(item => nonEmpty(item, ['title', 'issuer', 'date']));
  if (!items.length) return '';
  const entries = items.map(item => `<div class="cv-entry">
    <div class="cv-entry-head"><strong class="cv-entry-title">${escapeHTML(item.title || 'Zertifikat')}</strong>${item.date ? `<span class="cv-entry-date">${escapeHTML(item.date)}</span>` : ''}</div>
    ${item.issuer ? `<p class="cv-entry-subtitle">${escapeHTML(item.issuer)}</p>` : ''}
  </div>`).join('');
  return `<section class="cv-section sidebar-section" data-section="certificates">${sectionHeading(data, 'certificates')}${entries}</section>`;
}

function renderCustomSection(data, key) {
  const section = data.customSections.find(item => item.id === key);
  if (!section) return '';
  const entries = section.entries.filter(item => nonEmpty(item, ['title', 'subtitle', 'date', 'description']));
  if (!entries.length) return '';
  return `<section class="cv-section" data-section="${escapeHTML(key)}">${sectionHeading(data, key)}${entries.map(item => `<div class="cv-entry cv-custom-entry">
    <div class="cv-entry-head"><strong class="cv-entry-title">${escapeHTML(item.title || item.subtitle || 'Eintrag')}</strong>${item.date ? `<span class="cv-entry-date">${escapeHTML(item.date)}</span>` : ''}</div>
    ${item.subtitle ? `<p class="cv-entry-subtitle">${escapeHTML(item.subtitle)}</p>` : ''}
    ${item.description ? `<p class="cv-entry-description">${textWithBreaks(item.description)}</p>` : ''}
  </div>`).join('')}</section>`;
}

function renderSection(data, key) {
  if (data.hiddenSections.includes(key)) return '';
  switch (key) {
    case 'summary': return renderSummarySection(data);
    case 'experience': return renderExperienceSection(data);
    case 'education': return renderEducationSection(data);
    case 'skills': return renderSkillsSection(data);
    case 'languages': return renderLanguagesSection(data);
    case 'projects': return renderProjectsSection(data);
    case 'certificates': return renderCertificatesSection(data);
    default: return renderCustomSection(data, key);
  }
}

function renderResumeHTML(data) {
  const design = data.design;
  const profile = data.profile;
  const template = ['modern', 'classic', 'minimal', 'compact'].includes(design.template) ? design.template : 'modern';
  const layout = design.layout === 'sidebar' ? 'sidebar' : 'single';
  const accent = /^#[0-9a-f]{6}$/i.test(design.accent) ? design.accent : '#527563';
  const allSections = getSectionKeys(data).map(key => ({ key, html: renderSection(data, key) })).filter(item => item.html);
  const sideKeys = new Set(['skills', 'languages', 'certificates']);
  const sidebar = allSections.filter(item => sideKeys.has(item.key) && !data.customSections.some(section => section.id === item.key));
  const main = allSections.filter(item => !sideKeys.has(item.key) || data.customSections.some(section => section.id === item.key));
  const content = layout === 'sidebar'
    ? `<div class="cv-body layout-sidebar"><div class="cv-sidebar">${sidebar.map(item => item.html).join('')}</div><div class="cv-main">${main.map(item => item.html).join('')}</div></div>`
    : `<div class="cv-body layout-single"><div class="cv-column">${allSections.map(item => item.html).join('')}</div></div>`;
  const contacts = safeContactItems(profile);
  const photo = design.showPhoto && profile.photo
    ? `<div class="cv-photo"><img src="${escapeHTML(profile.photo)}" alt="Profilfoto${profile.fullName ? ` von ${escapeHTML(profile.fullName)}` : ''}"></div>`
    : '';
  const name = profile.fullName.trim() || 'Dein Name';
  const headline = profile.headline.trim();
  const contactMarkup = contacts.length ? `<div class="cv-contact">${contacts.map(item => `<span class="cv-contact-item">${escapeHTML(item)}</span>`).join('')}</div>` : '';
  const documentLabel = String(design.documentLabel || '').trim();
  return `<article class="resume-paper template-${template} layout-${layout} font-${design.font} density-${design.density} size-${design.textSize} paper-${design.paper}" style="--cv-accent:${accent}">
    <header class="cv-header"><div class="cv-header-copy">${documentLabel ? `<span class="cv-overline">${escapeHTML(documentLabel)}</span>` : ''}<h1>${escapeHTML(name)}</h1>${headline ? `<p class="cv-headline">${escapeHTML(headline)}</p>` : ''}${contactMarkup}</div>${photo}</header>
    ${content}
    <footer class="cv-footer"><span>${escapeHTML(name)}</span><span>${escapeHTML(headline || 'Lebenslauf')}</span></footer>
  </article>`;
}

function renderPreview() {
  const variant = activeVariant();
  if (!variant) return;
  preview.innerHTML = renderResumeHTML(variant.data);
  $('#preview-name').textContent = variant.name;
  $('#paper-label').textContent = variant.data.design.paper === 'letter' ? 'US LETTER' : 'A4';
  requestAnimationFrame(() => {
    const paper = $('.resume-paper', preview);
    const frame = $('#paper-frame');
    if (paper && frame) {
      const ratio = Math.max(.1, Math.min(1, frame.clientWidth / 793.7));
      $('.preview-scale').textContent = `${Math.round(ratio * 100)} %`;
    }
  });
}

function renderPrintRoot() {
  if (printMode === 'all') {
    printRoot.innerHTML = state.variants.map(variant => `<div class="print-page print-size-${variant.data.design.paper === 'letter' ? 'letter' : 'a4'}">${renderResumeHTML(variant.data)}</div>`).join('');
  } else {
    const variant = activeVariant();
    printRoot.innerHTML = variant ? `<div class="print-page print-size-${variant.data.design.paper === 'letter' ? 'letter' : 'a4'}">${renderResumeHTML(variant.data)}</div>` : '';
  }
}

function updateVariantSelect() {
  const active = activeVariant();
  variantSelect.innerHTML = state.variants.map(variant => `<option value="${escapeHTML(variant.id)}"${variant.id === active?.id ? ' selected' : ''}>${escapeHTML(variant.name)}</option>`).join('');
  $('#preview-name').textContent = active?.name || 'Dein Lebenslauf';
  $$('[data-action="delete-variant"]').forEach(button => {
    button.disabled = state.variants.length <= 1;
    button.title = state.variants.length <= 1 ? 'Mindestens eine Variante muss bleiben.' : 'Aktive Variante löschen';
  });
}

function renderAll() {
  updateVariantSelect();
  renderEditor();
  renderPreview();
  renderPrintRoot();
}

function openDialog(id) {
  const dialog = document.getElementById(id);
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function closeDialog(id) {
  const dialog = document.getElementById(id);
  if (dialog?.open) dialog.close();
}

function closeMoreMenu() {
  $('#more-menu').open = false;
}

function updateBinding(element) {
  const data = activeData();
  if (!data) return false;
  const rawValue = element.type === 'checkbox' ? element.checked : element.value;
  if (element.dataset.bind) {
    const [group, key] = element.dataset.bind.split('.');
    if (!['profile', 'design', 'target'].includes(group) || !key || !Object.hasOwn(data[group], key)) return false;
    data[group][key] = group === 'design' && key === 'accent' ? String(rawValue).toLowerCase() : rawValue;
    return true;
  }
  if (element.dataset.sectionTitle) {
    data.design.sectionTitles[element.dataset.sectionTitle] = String(rawValue).slice(0, 80);
    return true;
  }
  if (element.dataset.customTitle) {
    const section = data.customSections.find(item => item.id === element.dataset.customTitle);
    if (!section) return false;
    section.title = String(rawValue).slice(0, 80);
    data.design.sectionTitles[section.id] = section.title;
    return true;
  }
  if (element.dataset.sectionVisible) {
    const key = element.dataset.sectionVisible;
    data.hiddenSections = data.hiddenSections.filter(item => item !== key);
    if (!element.checked) data.hiddenSections.push(key);
    return true;
  }
  if (element.dataset.list && element.dataset.id && element.dataset.field) {
    const item = findItem(data, element.dataset.list, element.dataset.id, element.dataset.sectionId);
    if (!item) return false;
    let value = rawValue;
    if (element.dataset.field === 'level') value = Math.max(0, Math.min(5, Number(rawValue) || 0));
    item[element.dataset.field] = value;
    return true;
  }
  return false;
}

function findItem(data, list, id, sectionId = '') {
  const collection = LIST_TO_COLLECTION[list];
  if (collection) return data[collection]?.find(item => item.id === id);
  if (list === 'customEntries') return data.customSections.find(section => section.id === sectionId)?.entries.find(item => item.id === id);
  return null;
}

function getList(data, list, sectionId = '') {
  const collection = LIST_TO_COLLECTION[list];
  if (collection) return data[collection];
  if (list === 'customEntries') return data.customSections.find(section => section.id === sectionId)?.entries;
  return null;
}

function makeItem(list) {
  const id = createId();
  switch (list) {
    case 'experiences': return { id, role: '', employer: '', location: '', start: '', end: '', current: false, highlights: '' };
    case 'education': return { id, degree: '', school: '', location: '', start: '', end: '', description: '' };
    case 'skills': return { id, name: '', category: '', level: 0 };
    case 'languages': return { id, language: '', proficiency: '', details: '' };
    case 'projects': return { id, title: '', role: '', period: '', url: '', description: '' };
    case 'certificates': return { id, title: '', issuer: '', date: '' };
    case 'customEntries': return { id, title: '', subtitle: '', date: '', description: '' };
    default: return null;
  }
}

function addItem(list, sectionId = '') {
  const data = activeData();
  const items = getList(data, list, sectionId);
  if (!items) return;
  items.push(makeItem(list));
  state.demoMode = false;
  markChanged({ render: false });
  renderEditor();
  renderPreview();
  const lastCard = $('.entry-card:last-of-type', editorContent);
  const focus = lastCard?.querySelector('input, textarea');
  if (focus) focus.focus();
}

function removeItem(list, id, sectionId = '') {
  const data = activeData();
  const items = getList(data, list, sectionId);
  if (!items) return;
  const index = items.findIndex(item => item.id === id);
  if (index < 0) return;
  items.splice(index, 1);
  markChanged({ render: false });
  renderAll();
}

function moveItem(list, id, direction, sectionId = '') {
  const items = getList(activeData(), list, sectionId);
  if (!items) return;
  const index = items.findIndex(item => item.id === id);
  const next = index + (direction === 'up' ? -1 : 1);
  if (index < 0 || next < 0 || next >= items.length) return;
  [items[index], items[next]] = [items[next], items[index]];
  markChanged({ render: false });
  renderAll();
}

function moveSection(key, direction) {
  const data = activeData();
  const order = getSectionKeys(data);
  const index = order.indexOf(key);
  const next = index + (direction === 'up' ? -1 : 1);
  if (index < 0 || next < 0 || next >= order.length) return;
  [order[index], order[next]] = [order[next], order[index]];
  data.sectionOrder = order;
  markChanged({ render: false });
  renderDesignPageKeepScroll();
  renderPreview();
}

function renderDesignPageKeepScroll() {
  const scrollTop = $('.editor-area').scrollTop;
  renderEditor();
  $('.editor-area').scrollTop = scrollTop;
}

function startGuidedFlow({ blank = false } = {}) {
  if (blank) {
    if (state.variants.length >= 50) {
      showToast('Du hast die Höchstzahl von 50 Varianten erreicht.', 'error');
      return;
    }
    const variant = {
      id: createId(),
      name: uniqueVariantName('Neuer Lebenslauf'),
      data: createBlankResumeData(),
      updatedAt: new Date().toISOString(),
    };
    state.variants.push(variant);
    state.activeVariantId = variant.id;
    state.demoMode = false;
    markChanged({ render: false, updateDemo: false });
  }
  guidedMode = true;
  guidedStep = 0;
  activeTab = GUIDE_STEPS[0].tab;
  rememberGuideSeen();
  persistGuideProgress();
  renderAll();
  if (blank) showToast('Leerer Lebenslauf angelegt — wir starten mit deinem Profil.');
}

function changeGuidedStep(nextStep) {
  const safeStep = Math.max(0, Math.min(GUIDE_STEPS.length - 1, nextStep));
  guidedMode = true;
  guidedStep = safeStep;
  activeTab = GUIDE_STEPS[safeStep].tab;
  rememberGuideSeen();
  persistGuideProgress();
  renderEditor();
  $('.editor-area').scrollTop = 0;
}

function resumeGuidedFlow() {
  if (!guidedMode) {
    startGuidedFlow();
    return;
  }
  activeTab = GUIDE_STEPS[guidedStep].tab;
  renderEditor();
  $('.editor-area').scrollTop = 0;
}

function exitGuidedFlow({ finish = false } = {}) {
  guidedMode = false;
  if (activeTab === 'guide') activeTab = finish ? 'check' : 'profile';
  rememberGuideSeen();
  renderAll();
  showToast(finish ? 'Der geführte Ablauf ist abgeschlossen. Mit „PDF erstellen“ kannst du exportieren.' : 'Du kannst jederzeit frei weiterbearbeiten.');
}

function openVariantDialog({ name, source } = {}) {
  if (state.variants.length >= 50) {
    showToast('Du hast die Höchstzahl von 50 Varianten erreicht.', 'error');
    return;
  }
  $('#variant-name-input').value = name || `${activeVariant()?.name || 'Lebenslauf'} — Neue Variante`;
  $('#variant-source-select').value = source || 'current';
  openDialog('variant-dialog');
  window.setTimeout(() => $('#variant-name-input').select(), 30);
}

function uniqueVariantName(wanted) {
  const existing = new Set(state.variants.map(variant => variant.name.toLocaleLowerCase('de')));
  if (!existing.has(wanted.toLocaleLowerCase('de'))) return wanted;
  let index = 2;
  while (existing.has(`${wanted} ${index}`.toLocaleLowerCase('de'))) index += 1;
  return `${wanted} ${index}`;
}

$('#variant-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#variant-name-input').value.trim();
  if (!name) return;
  const source = $('#variant-source-select').value;
  let data;
  if (source === 'sample') data = createSampleResumeData();
  else if (source === 'blank') data = createBlankResumeData();
  else data = cloneResumeData(activeData());
  const variant = { id: createId(), name: uniqueVariantName(name.slice(0, 80)), data, updatedAt: new Date().toISOString() };
  state.variants.push(variant);
  state.activeVariantId = variant.id;
  if (source !== 'sample') state.demoMode = false;
  markChanged({ render: false, updateDemo: false });
  closeDialog('variant-dialog');
  if (guidedMode) {
    guidedStep = 0;
    activeTab = GUIDE_STEPS[0].tab;
    rememberGuideSeen();
    persistGuideProgress();
  } else activeTab = 'profile';
  renderAll();
  showToast(`„${variant.name}“ ist startklar. Jede Variante lässt sich unabhängig bearbeiten.`);
});

$('#rename-form').addEventListener('submit', event => {
  event.preventDefault();
  const value = $('#rename-input').value.trim();
  if (!value) return;
  const variant = activeVariant();
  if (!variant) return;
  variant.name = value.slice(0, 80);
  markChanged({ render: false });
  closeDialog('rename-dialog');
  renderAll();
  showToast('Variante umbenannt.');
});

function requestConfirm({ type, title, copy, accept = 'Löschen', danger = true, payload = null }) {
  pendingConfirm = { type, payload };
  $('#confirm-title').textContent = title;
  $('#confirm-copy').textContent = copy;
  const button = $('#confirm-accept');
  button.textContent = accept;
  button.classList.toggle('button-danger', danger);
  button.classList.toggle('button-primary', !danger);
  openDialog('confirm-dialog');
}

function deleteActiveVariant() {
  if (state.variants.length <= 1) {
    showToast('Mindestens eine Variante muss vorhanden bleiben. Leere sie stattdessen oder erstelle eine neue.', 'error');
    return;
  }
  const variant = activeVariant();
  requestConfirm({ type: 'delete-variant', title: 'Variante löschen?', copy: `„${variant.name}“ und alle darin gespeicherten Inhalte werden aus diesem Browser entfernt.`, accept: 'Variante löschen' });
}

function resetDemo() {
  requestConfirm({ type: 'reset-demo', title: 'Alles durch die Demo ersetzen?', copy: 'Alle Varianten und Inhalte in diesem Browser werden durch einen neuen Beispiel-Lebenslauf ersetzt. Lade vorher eine JSON-Sicherung herunter, wenn du etwas behalten möchtest.', accept: 'Beispiel neu laden' });
}

function setImportStatus(kind, message) {
  importStatus = { kind, message };
  const status = $('#import-status', editorContent);
  if (!status) return;
  status.className = `import-status is-${kind}`;
  const icon = $('span', status);
  const copy = $('p', status);
  if (icon) icon.textContent = kind === 'error' ? '!' : kind === 'success' ? '✓' : 'ⓘ';
  if (copy) copy.textContent = message;
}

function analyzeResumeImportText() {
  const field = $('#resume-import-text', editorContent);
  importText = String(field?.value || '').slice(0, MAX_IMPORT_TEXT_LENGTH);
  importDraft = parseResumeText(importText);
  if (importDraft.stats.hasContent) {
    setImportStatus('success', 'Text wurde lokal sortiert. Prüfe die erkannte Vorschau, bevor du eine neue Variante erstellst.');
  } else {
    setImportStatus('error', 'Es wurden noch keine verwertbaren Angaben erkannt. Füge Text ein oder wähle eine Text-PDF/TXT-Datei.');
  }
  renderEditor();
}

async function extractPdfText(file) {
  const signature = new TextDecoder('latin1').decode(await file.slice(0, 1024).arrayBuffer());
  if (!signature.includes('%PDF-')) throw new Error('Die Datei hat keinen gültigen PDF-Dateikopf.');
  const pdfjs = await import('./vendor/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    useSystemFonts: true,
    isEvalSupported: false,
    enableXfa: false,
  });
  let pdf;
  try {
    pdf = await loadingTask.promise;
    if (pdf.numPages > MAX_IMPORT_PDF_PAGES) throw new Error(`Das PDF hat mehr als ${MAX_IMPORT_PDF_PAGES} Seiten. Bitte exportiere nur deinen Lebenslauf.`);
    let text = '';
    for (let pageNumber = 1; pageNumber <= pdf.numPages && text.length < MAX_IMPORT_TEXT_LENGTH; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageWidth = page.view?.[2] - page.view?.[0];
      const pageText = extractPageText(content.items, pageWidth);
      text += `${text ? '\n\n' : ''}${pageText}`;
      page.cleanup();
    }
    return { text: text.slice(0, MAX_IMPORT_TEXT_LENGTH), pages: pdf.numPages, truncated: text.length > MAX_IMPORT_TEXT_LENGTH };
  } finally {
    if (pdf) await pdf.destroy();
    else await loadingTask.destroy();
  }
}

async function processResumeImportFile(file) {
  if (!file) return;
  importDraft = null;
  importText = '';
  importFileName = file.name || 'Lebenslauf-Datei';
  setImportStatus('info', 'Datei wird ausschließlich auf diesem Gerät gelesen …');
  if (activeTab === 'import') renderEditor();
  if (file.size > MAX_IMPORT_FILE_BYTES) {
    setImportStatus('error', 'Die Datei ist größer als 15 MB. Bitte exportiere eine kleinere PDF- oder TXT-Datei.');
    if (activeTab === 'import') renderEditor();
    return;
  }
  try {
    let extracted;
    const extension = file.name?.split('.').pop()?.toLocaleLowerCase('de');
    if (extension === 'txt' || file.type === 'text/plain') {
      extracted = { text: await file.text(), pages: 0, truncated: false };
    } else if (extension === 'pdf' || file.type === 'application/pdf' || file.type === 'application/x-pdf') {
      setImportStatus('info', 'PDF wird auf diesem Gerät gelesen …');
      extracted = await extractPdfText(file);
    } else {
      throw new Error('Bitte wähle eine PDF- oder TXT-Datei aus.');
    }
    const source = String(extracted.text || '');
    importText = source.slice(0, MAX_IMPORT_TEXT_LENGTH);
    importDraft = parseResumeText(importText);
    if (!source.trim()) {
      setImportStatus('warning', 'In dieser PDF wurde kein auswählbarer Text gefunden. Sie ist möglicherweise ein Scan. Kopiere Text aus dem PDF hier hinein oder nutze eine TXT-Datei.');
    } else if (!importDraft.stats.hasContent) {
      setImportStatus('warning', 'Der Text konnte nicht sicher sortiert werden. Du kannst ihn unten korrigieren und erneut erkennen lassen.');
    } else if (extracted.truncated || source.length > MAX_IMPORT_TEXT_LENGTH) {
      setImportStatus('warning', `Text lokal extrahiert, auf ${MAX_IMPORT_TEXT_LENGTH.toLocaleString('de-DE')} Zeichen begrenzt. Prüfe den Ausschnitt vor der Übernahme.`);
    } else {
      const sourceLabel = extracted.pages ? `${extracted.pages} PDF-Seite${extracted.pages === 1 ? '' : 'n'}` : 'TXT-Datei';
      setImportStatus('success', `${sourceLabel} lokal ausgelesen. Prüfe den Text und die erkannte Vorschau, bevor du eine neue Variante erstellst.`);
    }
    if (activeTab === 'import') renderEditor();
  } catch (error) {
    console.warn('Lebenslauf-Datei konnte nicht gelesen werden.', error);
    importText = '';
    importDraft = null;
    const message = error?.message?.includes('15 MB') || error?.message?.includes(`${MAX_IMPORT_PDF_PAGES} Seiten`) || error?.message?.includes('gültigen PDF') || error?.message?.includes('Bitte wähle')
      ? error.message
      : /password|encrypted/iu.test(error?.message || '')
        ? 'Das PDF ist geschützt. Entferne den Passwortschutz und versuche es erneut.'
        : 'Die Datei konnte nicht gelesen werden. Prüfe, ob sie beschädigt oder passwortgeschützt ist.';
    setImportStatus('error', message);
    if (activeTab === 'import') renderEditor();
  }
}

function createImportedVariant() {
  if (!importDraft?.stats.hasContent) {
    showToast('Erkenne zuerst verwertbare Inhalte aus einer PDF, TXT-Datei oder eingefügtem Text.', 'error');
    return;
  }
  if (state.variants.length >= 50) {
    showToast('Du hast die Höchstzahl von 50 Varianten erreicht.', 'error');
    return;
  }
  const data = importDraft.data;
  data.design.template = 'modern';
  data.design.layout = 'sidebar';
  const nameStart = data.profile.fullName ? `${data.profile.fullName.slice(0, 49)} · neu gestaltet` : 'PDF-Entwurf';
  const variant = { id: createId(), name: uniqueVariantName(nameStart.slice(0, 80)), data, updatedAt: new Date().toISOString() };
  state.variants.push(variant);
  state.activeVariantId = variant.id;
  state.demoMode = false;
  importText = '';
  importFileName = '';
  importDraft = null;
  importStatus = { kind: 'info', message: 'Nur der Text wird verarbeitet. Das PDF wird nicht hochgeladen oder gespeichert.' };
  if (guidedMode) {
    guidedStep = 0;
    activeTab = GUIDE_STEPS[0].tab;
    rememberGuideSeen();
    persistGuideProgress();
  } else activeTab = 'design';
  saveNow(false);
  renderAll();
  $('.editor-area').scrollTop = 0;
  showToast(guidedMode
    ? `„${variant.name}“ ist als neue Variante angelegt. Wir starten mit dem Profil.`
    : `„${variant.name}“ ist als neue Variante angelegt. Wähle unter Design & Aufbau eine der vier Vorlagen.`);
}

function importJSON() {
  $('#json-import-input').click();
}

function exportJSON() {
  saveNow(false);
  const payload = { app: 'Forma Lebenslauf Studio', schemaVersion: SCHEMA_VERSION, exportedAt: new Date().toISOString(), workspace: state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `forma-lebenslaeufe-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showToast('Sicherung heruntergeladen. Bewahre sie an einem sicheren Ort auf.');
}

function startPrint(mode = 'current') {
  printMode = mode;
  renderPrintRoot();
  closeMoreMenu();
  if (mode === 'all') showToast('Druckdialog geöffnet — alle Varianten sind enthalten. Als PDF speichern.');
  window.print();
}

window.addEventListener('beforeprint', renderPrintRoot);
window.addEventListener('afterprint', () => {
  printMode = 'current';
  renderPrintRoot();
});

function safeFieldBinding(target) {
  return target instanceof HTMLElement && (
    target.matches('[data-bind], [data-list][data-id][data-field], [data-section-title], [data-custom-title], [data-section-visible]')
  );
}

function handleFieldChange(event) {
  const target = event.target;
  if (!safeFieldBinding(target)) return;
  if (target.dataset.sectionVisible && target.type === 'checkbox') {
    const row = target.closest('.order-row');
    row?.classList.toggle('order-hidden', !target.checked);
  }
  const changed = updateBinding(target);
  if (!changed) return;
  const isPrivateTargetField = target.dataset.bind?.startsWith('target.');
  markChanged({ render: !isPrivateTargetField });
  if (target.dataset.bind === 'target.jobDescription') {
    const keywordResults = $('#keyword-results');
    if (keywordResults) keywordResults.innerHTML = renderKeywordResults(activeData());
  }
  if (target.dataset.customTitle) {
    const section = activeData().customSections.find(item => item.id === target.dataset.customTitle);
    const heading = target.closest('.extra-section')?.querySelector('.extra-section-head h2');
    if (heading && section) heading.textContent = section.title || 'Zusätzlicher Abschnitt';
  }
  if (target.dataset.list && target.dataset.field && target.dataset.field !== 'current') {
    const entry = target.closest('.entry-card');
    const title = entry?.querySelector('.entry-title');
    if (title) title.textContent = getEntryTitle(target.dataset.list, findItem(activeData(), target.dataset.list, target.dataset.id, target.dataset.sectionId));
  }
  if (target.type === 'range') {
    const hint = target.parentElement.querySelector('.field-hint');
    if (hint) hint.textContent = Number(target.value) ? `${target.value} von 5` : 'Nicht anzeigen';
  }
  if (target.dataset.bind === 'profile.fullName') {
    const avatar = $('.photo-avatar');
    if (avatar && !activeData().profile.photo) avatar.textContent = initials(activeData().profile.fullName) || '＋';
  }
}

function getEntryTitle(list, item) {
  if (!item) return 'Neuer Eintrag';
  const byList = {
    experiences: item.role || item.employer,
    education: item.degree || item.school,
    skills: item.name,
    languages: item.language,
    projects: item.title,
    certificates: item.title,
    customEntries: item.title || item.subtitle,
  };
  return byList[list] || 'Neuer Eintrag';
}

editorContent.addEventListener('input', handleFieldChange);
editorContent.addEventListener('change', handleFieldChange);
editorContent.addEventListener('input', event => {
  if (event.target.id !== 'resume-import-text') return;
  importText = event.target.value.slice(0, MAX_IMPORT_TEXT_LENGTH);
  importDraft = null;
  setImportStatus('info', 'Text geändert. Lass die Inhalte erneut erkennen, damit die Vorschau aktuell bleibt.');
  const analysis = $('#import-analysis', editorContent);
  if (analysis) analysis.hidden = true;
});
editorContent.addEventListener('change', event => {
  if (event.target.id === 'resume-import-file') processResumeImportFile(event.target.files?.[0]);
});

function handleClick(event) {
  const target = event.target.closest('button, [data-template], [data-layout], [data-color]');
  if (!target) return;

  if (target.matches('[data-tab]')) {
    const requestedTab = target.dataset.tab;
    if (requestedTab === 'guide') {
      activeTab = 'guide';
    } else {
      if (activeTab === 'guide' && !guidedMode) rememberGuideSeen();
      activeTab = requestedTab;
      const matchingStep = GUIDE_STEPS.findIndex(step => step.tab === requestedTab);
      if (guidedMode && matchingStep >= 0) {
        guidedStep = matchingStep;
        persistGuideProgress();
      }
    }
    renderEditor();
    $('.editor-area').scrollTop = 0;
    if (window.innerWidth <= 800) workspaceElement.dataset.mobileView = 'edit';
    return;
  }
  if (target.dataset.mobileTarget) {
    const view = target.dataset.mobileTarget;
    workspaceElement.dataset.mobileView = view;
    $$('.mobile-view-switch button').forEach(button => {
      const selected = button.dataset.mobileTarget === view;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    return;
  }
  if (target.dataset.template) {
    const data = activeData();
    data.design.template = target.dataset.template;
    data.design.layout = TEMPLATE_INFO[target.dataset.template]?.layout || data.design.layout;
    markChanged({ render: false });
    renderDesignPageKeepScroll();
    renderPreview();
    return;
  }
  if (target.dataset.layout) {
    activeData().design.layout = target.dataset.layout;
    markChanged({ render: false });
    renderDesignPageKeepScroll();
    renderPreview();
    return;
  }
  if (target.dataset.color) {
    activeData().design.accent = target.dataset.color;
    markChanged({ render: false });
    renderDesignPageKeepScroll();
    renderPreview();
    return;
  }
  const action = target.dataset.action;
  if (!action) return;
  switch (action) {
    case 'guide-use-current':
      startGuidedFlow();
      break;
    case 'guide-resume':
      resumeGuidedFlow();
      break;
    case 'guide-new-blank':
      startGuidedFlow({ blank: true });
      break;
    case 'guide-free':
      guidedMode = false;
      activeTab = 'profile';
      rememberGuideSeen();
      renderAll();
      break;
    case 'guide-next':
      changeGuidedStep(guidedStep + 1);
      break;
    case 'guide-previous':
      changeGuidedStep(guidedStep - 1);
      break;
    case 'guide-exit':
      exitGuidedFlow();
      break;
    case 'guide-finish':
      exitGuidedFlow({ finish: true });
      break;
    case 'new-variant':
      closeMoreMenu();
      openVariantDialog();
      break;
    case 'duplicate-variant':
      closeMoreMenu();
      openVariantDialog({ name: `${activeVariant()?.name || 'Lebenslauf'} — Kopie`, source: 'current' });
      break;
    case 'rename-variant':
      closeMoreMenu();
      $('#rename-input').value = activeVariant()?.name || '';
      openDialog('rename-dialog');
      window.setTimeout(() => $('#rename-input').select(), 30);
      break;
    case 'delete-variant':
      closeMoreMenu();
      deleteActiveVariant();
      break;
    case 'print-current':
      startPrint('current');
      break;
    case 'print-all':
      startPrint('all');
      break;
    case 'export-json':
      closeMoreMenu();
      exportJSON();
      break;
    case 'import-json':
      closeMoreMenu();
      importJSON();
      break;
    case 'choose-resume-import':
      $('#resume-import-file')?.click();
      break;
    case 'analyze-import-text':
      analyzeResumeImportText();
      break;
    case 'create-imported-variant':
      createImportedVariant();
      break;
    case 'reset-demo':
      closeMoreMenu();
      resetDemo();
      break;
    case 'add-item':
      addItem(target.dataset.list, target.dataset.sectionId || '');
      break;
    case 'delete-item':
      removeItem(target.dataset.list, target.dataset.id, target.dataset.sectionId || '');
      break;
    case 'move-item':
      moveItem(target.dataset.list, target.dataset.id, target.dataset.dir, target.dataset.sectionId || '');
      break;
    case 'add-custom-section':
      $('#custom-section-input').value = '';
      openDialog('custom-section-dialog');
      window.setTimeout(() => $('#custom-section-input').focus(), 30);
      break;
    case 'delete-custom-section': {
      const section = activeData().customSections.find(item => item.id === target.dataset.sectionId);
      if (section) requestConfirm({ type: 'delete-custom-section', title: 'Eigenen Abschnitt entfernen?', copy: `„${section.title}“ und seine Einträge werden aus dieser Variante entfernt.`, accept: 'Abschnitt entfernen', payload: section.id });
      break;
    }
    case 'move-section':
      moveSection(target.dataset.key, target.dataset.dir);
      break;
    case 'go-tab': {
      const nextTab = target.dataset.goTab;
      if (TAB_INFO[nextTab]) {
        closeMoreMenu();
        if (activeTab === 'guide' && !guidedMode) rememberGuideSeen();
        activeTab = nextTab;
        const matchingStep = GUIDE_STEPS.findIndex(step => step.tab === nextTab);
        if (guidedMode && matchingStep >= 0) {
          guidedStep = matchingStep;
          persistGuideProgress();
        }
        renderEditor();
        $('.editor-area').scrollTop = 0;
        if (window.innerWidth <= 800) workspaceElement.dataset.mobileView = 'edit';
      }
      break;
    }
    case 'apply-ats': {
      const design = activeData().design;
      design.template = 'minimal';
      design.layout = 'single';
      design.font = 'sans';
      design.skillDisplay = 'plain';
      design.showPhoto = false;
      markChanged({ render: false });
      renderAll();
      showToast('Einfaches Layout angewendet. Deine Inhalte und das Foto bleiben gespeichert.');
      break;
    }
    case 'clear-job-description': {
      activeData().target.jobDescription = '';
      const jobDescription = $('[data-bind="target.jobDescription"]', editorContent);
      if (jobDescription) jobDescription.value = '';
      markChanged({ render: false });
      const keywordResults = $('#keyword-results');
      if (keywordResults) keywordResults.innerHTML = renderKeywordResults(activeData());
      showToast('Stellenanzeige aus dieser Variante entfernt.');
      break;
    }
    case 'choose-photo':
      $('#photo-input').click();
      break;
    case 'remove-photo':
      activeData().profile.photo = '';
      markChanged();
      renderEditor();
      showToast('Profilfoto entfernt.');
      break;
  }
}

workspaceElement.addEventListener('click', event => {
  // Mark before handling: rendering can detach the clicked button before bubbling reaches document.
  event.__formaWorkspaceHandled = true;
  handleClick(event);
});
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action], button[data-template], button[data-layout], button[data-color], [data-mobile-target]');
  if (button && !event.__formaWorkspaceHandled) handleClick(event);
  const closeButton = event.target.closest('[data-close-dialog]');
  if (closeButton) closeDialog(closeButton.dataset.closeDialog);
  if ($('#more-menu').open && !event.target.closest('#more-menu')) closeMoreMenu();
});

variantSelect.addEventListener('change', () => {
  state.activeVariantId = variantSelect.value;
  if (guidedMode) activeTab = GUIDE_STEPS[guidedStep].tab;
  else {
    if (activeTab === 'guide') rememberGuideSeen();
    activeTab = 'profile';
  }
  saveNow(false);
  renderAll();
  if (window.innerWidth <= 800) workspaceElement.dataset.mobileView = 'edit';
});

$('#custom-section-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('#custom-section-input').value.trim();
  if (!title) return;
  const data = activeData();
  const section = { id: createId(), title: title.slice(0, 80), entries: [] };
  data.customSections.push(section);
  data.design.sectionTitles[section.id] = section.title;
  data.sectionOrder.push(section.id);
  state.demoMode = false;
  markChanged({ render: false });
  closeDialog('custom-section-dialog');
  activeTab = 'extras';
  renderAll();
  showToast(`Abschnitt „${section.title}“ hinzugefügt.`);
});

confirmForm.addEventListener('submit', event => {
  event.preventDefault();
  const action = pendingConfirm;
  if (!action) return;
  closeDialog('confirm-dialog');
  if (action.type === 'delete-variant') {
    const oldName = activeVariant()?.name || 'Variante';
    state.variants = state.variants.filter(variant => variant.id !== state.activeVariantId);
    state.activeVariantId = state.variants[0].id;
    state.demoMode = false;
    markChanged({ render: false });
    if (guidedMode) { guidedStep = 0; activeTab = GUIDE_STEPS[0].tab; persistGuideProgress(); }
    else activeTab = 'profile';
    renderAll();
    showToast(`„${oldName}“ wurde gelöscht.`);
  } else if (action.type === 'reset-demo') {
    state = createInitialWorkspace();
    if (guidedMode) { guidedStep = 0; activeTab = GUIDE_STEPS[0].tab; persistGuideProgress(); }
    else activeTab = 'profile';
    saveNow(false);
    renderAll();
    showToast('Beispieldaten wurden neu geladen.');
  } else if (action.type === 'delete-custom-section') {
    const id = action.payload;
    const data = activeData();
    data.customSections = data.customSections.filter(section => section.id !== id);
    data.sectionOrder = data.sectionOrder.filter(key => key !== id);
    data.hiddenSections = data.hiddenSections.filter(key => key !== id);
    delete data.design.sectionTitles[id];
    markChanged({ render: false });
    renderAll();
    showToast('Eigener Abschnitt entfernt.');
  } else if (action.type === 'import') {
    state = action.payload;
    if (guidedMode) { guidedStep = 0; activeTab = GUIDE_STEPS[0].tab; persistGuideProgress(); }
    else activeTab = 'profile';
    saveNow(false);
    renderAll();
    showToast('Sicherung importiert — deine Varianten sind wieder da.');
  }
  pendingConfirm = null;
});

dialogConfirm.addEventListener('close', () => { pendingConfirm = null; });

$('#json-import-input').addEventListener('change', async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > 12 * 1024 * 1024) {
    showToast('Die Sicherung ist größer als 12 MB und wurde nicht geöffnet.', 'error');
    return;
  }
  try {
    const parsed = JSON.parse(await file.text());
    const candidate = parsed?.workspace ?? parsed;
    if (!Array.isArray(candidate?.variants) || candidate.variants.length === 0) throw new Error('Keine Forma-Varianten gefunden');
    const imported = sanitizeWorkspace(parsed);
    requestConfirm({
      type: 'import',
      title: 'Sicherung wirklich importieren?',
      copy: `Die aktuelle Arbeitsfläche wird durch ${imported.variants.length} Variante${imported.variants.length === 1 ? '' : 'n'} aus „${file.name}“ ersetzt. Exportiere vorher eine Sicherung, wenn du den aktuellen Stand behalten möchtest.`,
      accept: 'Importieren',
      danger: false,
      payload: imported,
    });
  } catch (error) {
    console.warn('Sicherung konnte nicht gelesen werden.', error);
    showToast('Die Datei ist keine gültige Forma-JSON-Sicherung.', 'error');
  }
});

$('#photo-input').addEventListener('change', async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    showToast('Bitte ein JPG-, PNG- oder WebP-Foto auswählen.', 'error');
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast('Das Foto ist größer als 8 MB. Bitte wähle eine kleinere Datei.', 'error');
    return;
  }
  try {
    const photo = await compressPhoto(file);
    activeData().profile.photo = photo;
    markChanged({ render: false });
    renderAll();
    showToast('Profilfoto hinzugefügt. Es bleibt lokal auf deinem Gerät.');
  } catch (error) {
    console.error('Foto konnte nicht verarbeitet werden.', error);
    showToast('Das Foto konnte nicht verarbeitet werden. Bitte versuche eine andere Datei.', 'error');
  }
});

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const limit = 700;
      const scale = Math.min(1, limit / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas ist nicht verfügbar'));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', .84));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Bild konnte nicht geladen werden'));
    };
    image.src = url;
  });
}

$$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => closeDialog(button.dataset.closeDialog)));

// Escape closes the popover naturally; Ctrl/Cmd+S performs an immediate local save.
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault();
    saveNow();
    showToast('Dein Entwurf ist lokal gespeichert.');
  }
});

renderAll();
