import {
  SECTION_INFO,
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
  design: { step: '✳', label: 'DEIN AUFTRITT', title: 'Mach ihn zu deinem.', intro: 'Ein ruhiges Layout, klare Schwerpunkte und genug Luft. Dein Design lässt sich jederzeit ändern — ohne Inhalte zu verlieren.' },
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

let state = loadWorkspace();
let activeTab = 'profile';
let pendingConfirm = null;
let printMode = 'current';
let saveTimer = 0;
let toastTimer = 0;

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
  const tabNames = Object.keys(TAB_INFO);
  return `<div class="editor-page page-${tab}">
    <div class="page-kicker"><span>${escapeHTML(info.label)}</span><span class="page-step">${escapeHTML(info.step)} / 07</span></div>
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

function renderEditor() {
  const data = activeData();
  if (!data) return;
  const page = {
    profile: () => renderProfile(data),
    experience: () => renderExperience(data),
    education: () => renderEducation(data),
    skills: () => renderSkills(data),
    languages: () => renderLanguages(data),
    extras: () => renderExtras(data),
    design: () => renderDesign(data),
  }[activeTab]?.() || renderProfile(data);
  editorContent.innerHTML = page;
  $$('.nav-item', document).forEach(button => {
    const active = button.dataset.tab === activeTab;
    button.classList.toggle('is-active', active);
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
    if (!['profile', 'design'].includes(group) || !key || !Object.hasOwn(data[group], key)) return false;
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
  activeTab = 'profile';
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

function importJSON() {
  $('#json-import-input').click();
}

function exportJSON() {
  saveNow(false);
  const payload = { app: 'Forma Lebenslauf Studio', schemaVersion: 1, exportedAt: new Date().toISOString(), workspace: state };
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
  markChanged();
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

function handleClick(event) {
  const target = event.target.closest('button, [data-template], [data-layout], [data-color]');
  if (!target) return;

  if (target.matches('[data-tab]')) {
    activeTab = target.dataset.tab;
    renderEditor();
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
  activeTab = 'profile';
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
    activeTab = 'profile';
    renderAll();
    showToast(`„${oldName}“ wurde gelöscht.`);
  } else if (action.type === 'reset-demo') {
    state = createInitialWorkspace();
    activeTab = 'profile';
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
    activeTab = 'profile';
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
