import { createBlankResumeData, createId } from './core.mjs';

export const MAX_IMPORT_TEXT_LENGTH = 80_000;
const MAX_IMPORT_ENTRIES = 150;

const SECTION_ALIASES = Object.freeze({
  summary: ['profil', 'profile', 'kurzprofil', 'über mich', 'ueber mich', 'about me', 'summary', 'professional summary', 'profile summary', 'personal profile', 'objective'],
  experience: ['berufserfahrung', 'beruflicher werdegang', 'berufliche stationen', 'beruflicher weg', 'work experience', 'professional experience', 'employment history', 'career history', 'employment', 'experience'],
  education: ['ausbildung', 'bildung', 'studium', 'schulbildung', 'education', 'education and training', 'academic background', 'academic qualifications', 'qualifications'],
  skills: ['kenntnisse', 'kenntnisse und fähigkeiten', 'kenntnisse und faehigkeiten', 'kompetenzen', 'fachliche kompetenzen', 'fähigkeiten', 'faehigkeiten', 'technical skills', 'core skills', 'skills', 'expertise', 'tools'],
  languages: ['sprachen', 'sprachkenntnisse', 'languages', 'language skills'],
  projects: ['projekte', 'ausgewählte projekte', 'ausgewaehlte projekte', 'projects', 'selected projects'],
  certificates: ['zertifikate', 'zertifikate und lizenzen', 'weiterbildungen', 'fortbildungen', 'lizenzen', 'certifications', 'certifications and licenses', 'certificates', 'certificates and licenses', 'licenses'],
});

const GENERIC_HEADINGS = new Set([
  'lebenslauf', 'curriculum vitae', 'resume', 'cv', 'bewerbungsunterlagen', 'application', 'personal details',
  'kontakt', 'contact', 'kontaktinformationen', 'contact information', 'persönliche daten', 'persoenliche daten',
]);
const EMAIL_CANDIDATE = /[\w.!#$%&'*+/=?^_`{|}~-]{1,180}@[\w.-]{1,180}\.[a-z]{2,24}/iu;
const MONTH_NAME = String.raw`(?:jan(?:uary|uar)?|feb(?:ruary|ruar)?|mar(?:ch)?|märz|maerz|apr(?:il)?|may|mai|jun(?:e|i)?|jul(?:y|i)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?|dez(?:ember)?)\.?`;
const DATE_TOKEN = String.raw`(?:(?:0?[1-9]|1[0-2])[./-]\d{4}|${MONTH_NAME}\s+\d{4}|\d{4})`;
const DATE_RANGE = new RegExp(String.raw`(${DATE_TOKEN})\s*(?:–|—|-|\bbis\b|\bto\b)\s*(${DATE_TOKEN}|heute|aktuell|gegenwart|present|current|laufend)`, 'iu');
const CURRENT_DATE = new RegExp(String.raw`\b(?:seit|ab)\s*(${DATE_TOKEN})\b`, 'iu');

function normalizeHeading(value) {
  return String(value || '')
    .toLocaleLowerCase('de')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function sectionForHeading(line) {
  const cleaned = String(line || '').replace(/^[\s•·▪*#—–-]+|[\s:：—–-]+$/gu, '').trim();
  if (!cleaned || cleaned.length > 58 || /[.!?]/u.test(cleaned)) return '';
  const normalized = normalizeHeading(cleaned);
  for (const [section, aliases] of Object.entries(SECTION_ALIASES)) {
    if (aliases.some(alias => normalizeHeading(alias) === normalized)) return section;
  }
  return '';
}

function normalizeLines(value) {
  return String(value || '')
    .slice(0, MAX_IMPORT_TEXT_LENGTH)
    .replace(/^\uFEFF/u, '')
    .replace(/\u0000/g, ' ')
    .replace(/\u00ad/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\t\u00a0 ]+/g, ' ')
    .replace(/[ ]*\n[ ]*/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .split('\n');
}

function isContactLine(line) {
  const value = String(line || '');
  return (value.includes('@') && EMAIL_CANDIDATE.test(value))
    || /(?:https?:\/\/|www\.)\S+/iu.test(value)
    || /(?:e-?mail|telefon|phone|mobile|mobil|tel\.?|kontakt|address|adresse|wohnort|standort)\s*:/iu.test(value)
    || /(?:\+?\d[\d ()./\-]{6,}\d)/u.test(value);
}

function removeBullet(line) {
  return String(line || '').replace(/^\s*(?:[•·▪◦‣*–—-]+)\s*/u, '').trim();
}

function findEmail(text) {
  const value = String(text || '');
  return value.includes('@') ? value.match(EMAIL_CANDIDATE)?.[0] || '' : '';
}

function findPhone(lines) {
  for (const line of lines) {
    const match = String(line).match(/(?:\+?\d[\d ()./\-]{6,}\d)/u)?.[0]?.trim();
    if (match && match.replace(/\D/g, '').length >= 7) return match;
  }
  return '';
}

function findWebsite(lines) {
  for (const line of lines) {
    const match = String(line).match(/(?:https?:\/\/|www\.)[\w.-]+\.[a-z]{2,}(?:\/[^\s,;]*)?|\b(?:linkedin\.com|github\.com|behance\.net|portfolio\.[a-z]{2,})\/[^\s,;]+/iu)?.[0];
    if (match) return match.replace(/^https?:\/\//iu, '');
  }
  return '';
}

function looksLikeName(line) {
  const candidate = String(line || '').split(/\s+[|•·]\s+/u, 1)[0].trim();
  if (!candidate || candidate.length > 75) return false;
  if (GENERIC_HEADINGS.has(normalizeHeading(candidate)) || isContactLine(candidate)) return false;
  if (/\d|@|https?:\/\//u.test(candidate)) return false;
  const words = candidate.split(/\s+/u).filter(Boolean);
  return words.length >= 1 && words.length <= 6 && /\p{L}/u.test(candidate);
}

function parseDateRange(block) {
  const combined = block.join(' ');
  const range = combined.match(DATE_RANGE);
  if (range) {
    const start = range[1].trim();
    const end = range[2].trim();
    return { start, end: /^(?:heute|aktuell|gegenwart|present|current|laufend)$/iu.test(end) ? '' : end, current: /^(?:heute|aktuell|gegenwart|present|current|laufend)$/iu.test(end) };
  }
  const since = combined.match(CURRENT_DATE);
  if (since) return { start: since[1].trim(), end: '', current: true };
  return { start: '', end: '', current: false };
}

function cleanEntryLines(block) {
  return block
    .map(line => removeBullet(line).replace(DATE_RANGE, '').replace(CURRENT_DATE, '').replace(/\s{2,}/gu, ' ').trim())
    .filter(line => line && !/^\d{1,2}[./-]\d{4}$/u.test(line));
}

function looksLikeEntryTitle(line) {
  const value = removeBullet(line);
  const words = value.split(/\s+/u).filter(Boolean);
  return Boolean(value)
    && !/^\s*[•·▪◦‣*-]/u.test(line)
    && value.length <= 100
    && words.length <= 9
    && !/[.!?]$/u.test(value)
    && !/^(?:ich |wir |i |we |entwickelte?r?\b|leitete\b|verantwortete\b|betreute\b|unterstützte\b|unterstuetzte\b|führte\b|fuehrte\b|baute\b|steigerte\b|verbesserte\b|erstellte\b|konzipierte\b|managed\b|created\b|built\b|led\b|designed\b|developed\b|improved\b|supported\b|responsible\b)/iu.test(value);
}

function looksLikeDescription(line) {
  const value = removeBullet(line);
  return /^\s*[•·▪◦‣*-]/u.test(line)
    || /[.!?]$/u.test(value)
    || value.split(/\s+/u).filter(Boolean).length > 9
    || /^(?:ich |wir |i |we |entwickelte?r?\b|leitete\b|verantwortete\b|betreute\b|unterstützte\b|unterstuetzte\b|führte\b|fuehrte\b|baute\b|steigerte\b|verbesserte\b|erstellte\b|konzipierte\b|managed\b|created\b|built\b|led\b|designed\b|developed\b|improved\b|supported\b)/iu.test(value);
}

function blockGroups(lines) {
  const groups = [];
  let current = [];
  const flush = () => {
    if (current.some(line => removeBullet(line)) && groups.length < MAX_IMPORT_ENTRIES) groups.push(current);
    current = [];
  };
  for (const rawLine of lines) {
    const line = String(rawLine || '').trim();
    if (!line) {
      flush();
      continue;
    }
    const hasDate = DATE_RANGE.test(line) || CURRENT_DATE.test(line);
    const groupHasDate = current.some(item => DATE_RANGE.test(item) || CURRENT_DATE.test(item));
    const dateIndex = current.findIndex(item => DATE_RANGE.test(item) || CURRENT_DATE.test(item));
    const hasDescriptionAfterDate = dateIndex >= 0 && current.slice(dateIndex + 1).some(looksLikeDescription);
    if ((hasDate && groupHasDate) || (groupHasDate && hasDescriptionAfterDate && looksLikeEntryTitle(line))) flush();
    current.push(line);
  }
  flush();
  return groups;
}

function splitInlineRoleCompany(value) {
  const match = String(value || '').match(/^(.+?)\s+(?:bei|at|@)\s+(.+)$/iu);
  return match ? { role: match[1].trim(), company: match[2].trim() } : { role: value || '', company: '' };
}

function parseExperience(lines) {
  return blockGroups(lines).map(block => {
    const dates = parseDateRange(block);
    const clean = cleanEntryLines(block);
    if (!clean.length) return null;
    const { role, company } = splitInlineRoleCompany(clean[0]);
    const employer = company || clean[1] || '';
    const highlights = clean.slice(company ? 1 : 2).join('\n');
    return { id: createId(), role: role.slice(0, 180), employer: employer.slice(0, 180), location: '', start: dates.start, end: dates.end, current: dates.current, highlights: highlights.slice(0, 3500) };
  }).filter(Boolean);
}

function parseEducation(lines) {
  return blockGroups(lines).map(block => {
    const dates = parseDateRange(block);
    const clean = cleanEntryLines(block);
    if (!clean.length) return null;
    return { id: createId(), degree: clean[0].slice(0, 180), school: (clean[1] || '').slice(0, 180), location: '', start: dates.start, end: dates.end, description: clean.slice(2).join(' ').slice(0, 1500) };
  }).filter(Boolean);
}

function parseProjects(lines) {
  return blockGroups(lines).map(block => {
    const dates = parseDateRange(block);
    const clean = cleanEntryLines(block);
    if (!clean.length) return null;
    return { id: createId(), title: clean[0].slice(0, 180), role: (clean[1] || '').slice(0, 140), period: [dates.start, dates.current ? 'heute' : dates.end].filter(Boolean).join(' – ').slice(0, 80), url: '', description: clean.slice(2).join(' ').slice(0, 1800) };
  }).filter(Boolean);
}

function parseCertificates(lines) {
  return blockGroups(lines).map(block => {
    const dates = parseDateRange(block);
    const clean = cleanEntryLines(block);
    if (!clean.length) return null;
    const title = clean[0];
    const date = dates.start || clean.find(line => /^\d{4}$/u.test(line)) || '';
    const issuer = clean.slice(1).filter(line => line !== date).join(' ');
    return { id: createId(), title: title.slice(0, 200), issuer: issuer.slice(0, 180), date: date.slice(0, 80) };
  }).filter(Boolean);
}

function splitTerms(lines) {
  return lines
    .flatMap(line => removeBullet(line).split(/[,;|•·]+/u))
    .map(value => value.trim())
    .filter(value => value && value.length <= 120)
    .slice(0, 80);
}

function parseLanguages(lines) {
  return splitTerms(lines).map(value => {
    const match = value.match(/^(.+?)\s*(?:[|:–—-]|\(([^)]+)\))\s*(.*)$/u);
    if (match) {
      const language = match[1].trim();
      const proficiency = (match[2] || match[3] || '').trim();
      return { id: createId(), language: language.slice(0, 120), proficiency: proficiency.slice(0, 120), details: '' };
    }
    return { id: createId(), language: value.slice(0, 120), proficiency: '', details: '' };
  });
}

function addRawSection(data, title, content) {
  const value = String(content || '').trim();
  if (!value) return;
  const chunks = value.match(/[\s\S]{1,1500}/gu) || [];
  const id = createId();
  data.customSections.push({
    id,
    title,
    entries: chunks.slice(0, 100).map((description, index) => ({
      id: createId(),
      title: chunks.length > 1 ? `Importierter Text ${index + 1}` : 'Importierter Text',
      subtitle: '',
      date: '',
      description,
    })),
  });
  data.sectionOrder.push(id);
  data.design.sectionTitles[id] = title;
}

function inspectContent(data) {
  return {
    hasContent: Boolean(
      data.profile.fullName || data.profile.headline || data.profile.email || data.profile.phone || data.profile.summary
      || data.experiences.length || data.education.length || data.skills.length || data.languages.length
      || data.projects.length || data.certificates.length || data.customSections.length
    ),
    experiences: data.experiences.length,
    education: data.education.length,
    skills: data.skills.length,
    languages: data.languages.length,
    projects: data.projects.length,
    certificates: data.certificates.length,
    hasName: Boolean(data.profile.fullName),
    hasContact: Boolean(data.profile.email || data.profile.phone),
  };
}

/**
 * Turn selectable PDF text or pasted resume text into a conservative, editable CV draft.
 * Parsing is heuristic and never sends data anywhere; the user reviews the text before creating a variant.
 */
export function parseResumeText(rawText) {
  const source = String(rawText || '').slice(0, MAX_IMPORT_TEXT_LENGTH);
  const lines = normalizeLines(source);
  const buckets = { intro: [], summary: [], experience: [], education: [], skills: [], languages: [], projects: [], certificates: [] };
  let activeSection = 'intro';
  let recognizedSections = 0;
  for (const line of lines) {
    const section = sectionForHeading(line);
    if (section) {
      activeSection = section;
      recognizedSections += 1;
      continue;
    }
    buckets[activeSection].push(line);
  }

  const data = createBlankResumeData();
  const headerLines = buckets.intro.filter(line => line.trim());
  const allText = lines.join('\n');
  const email = findEmail(allText);
  const phone = findPhone(headerLines);
  const website = findWebsite(headerLines);
  const nameIndex = headerLines.findIndex(looksLikeName);
  const nameLine = nameIndex >= 0 ? headerLines[nameIndex] : '';
  if (nameLine) data.profile.fullName = nameLine.split(/\s+[|•·]\s+/u, 1)[0].trim().slice(0, 160);

  const headerWithoutName = headerLines.filter((line, index) => index !== nameIndex && !isContactLine(line));
  const headline = headerWithoutName.find(line => line.length <= 180 && line.split(/\s+/u).filter(Boolean).length <= 8 && !/[.!?]$/u.test(line) && !GENERIC_HEADINGS.has(normalizeHeading(line)) && !DATE_RANGE.test(line));
  if (headline) data.profile.headline = headline.slice(0, 180);
  data.profile.email = email.slice(0, 180);
  data.profile.phone = phone.slice(0, 100);
  data.profile.website = website.slice(0, 180);

  const locationLine = headerLines.find(line => /(?:\b\d{5}\b|\b(?:ort|wohnort|standort|address|adresse)\s*:)/iu.test(line) && !isContactLine(line))
    || headerLines.find((line, index) => index > nameIndex && line !== headline && !isContactLine(line) && line.split(/\s+/u).filter(Boolean).length <= 3 && /^[\p{L}\p{M} ,.\-]+$/u.test(line));
  if (locationLine) data.profile.location = locationLine.replace(/^(?:ort|wohnort|standort|address|adresse)\s*:\s*/iu, '').slice(0, 180);

  const summaryLines = buckets.summary.filter(line => line.trim());
  const introSummary = headerLines.filter((line, index) => index !== nameIndex && line !== headline && !isContactLine(line) && line !== locationLine);
  const summary = summaryLines.length ? summaryLines.join(' ') : introSummary.join(' ');
  data.profile.summary = summary.slice(0, 2200);

  data.experiences = parseExperience(buckets.experience);
  data.education = parseEducation(buckets.education);
  data.skills = splitTerms(buckets.skills).map(name => ({ id: createId(), name: name.slice(0, 120), category: '', level: 0 }));
  data.languages = parseLanguages(buckets.languages);
  data.projects = parseProjects(buckets.projects);
  data.certificates = parseCertificates(buckets.certificates);

  const knownSections = recognizedSections > 0;
  if (!knownSections) {
    const fallbackLines = lines.filter(line => line.trim() && line !== nameLine && line !== headline && !isContactLine(line));
    const fallback = fallbackLines.join('\n');
    if (fallback.length > 2200) addRawSection(data, 'Weitere Angaben aus PDF', fallback.slice(2200));
  }

  const stats = inspectContent(data);
  const warnings = [];
  if (!source.trim()) warnings.push('Füge zuerst PDF-Text oder eine Textdatei ein.');
  else if (source.trim().length < 25) warnings.push('Es wurde nur sehr wenig Text gefunden. Prüfe, ob dein PDF auswählbaren Text enthält.');
  if (source.trim() && !knownSections) warnings.push('Abschnittsüberschriften waren schwer zu erkennen. Bitte prüfe Profil und importierte Angaben besonders sorgfältig.');
  if (source.trim() && !stats.hasName) warnings.push('Ein Name wurde nicht sicher erkannt. Du kannst ihn nach dem Import ergänzen.');
  if (source.trim() && !stats.experiences && !stats.education) warnings.push('Berufserfahrung oder Ausbildung wurden nicht sicher erkannt. Der Text bleibt in der Vorschau zur Kontrolle verfügbar.');

  return { data, stats, warnings, recognizedSections, sourceLength: source.length };
}
