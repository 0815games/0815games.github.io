const STOP_WORDS = new Set([
  'aber', 'alle', 'allem', 'allen', 'aller', 'alles', 'als', 'also', 'am', 'an', 'and', 'andere', 'auch',
  'auf', 'aus', 'bei', 'beim', 'bereits', 'bis', 'bist', 'bitte', 'can', 'das', 'dass', 'dein', 'deine',
  'dem', 'den', 'der', 'des', 'die', 'dies', 'diese', 'diesem', 'diesen', 'dieser', 'dieses', 'does',
  'durch', 'ein', 'eine', 'einem', 'einen', 'einer', 'eines', 'eins', 'einige', 'einem', 'er', 'es',
  'etwas', 'für', 'from', 'had', 'has', 'have', 'here', 'how', 'ich', 'ihm', 'ihn', 'ihr', 'ihre',
  'ihrem', 'ihren', 'ihrer', 'ihres', 'im', 'in', 'into', 'ist', 'it', 'its', 'kann', 'kein', 'keine',
  'mit', 'nach', 'nicht', 'noch', 'nur', 'oder', 'our', 'sich', 'sie', 'sind', 'so', 'that', 'the',
  'their', 'them', 'there', 'they', 'this', 'through', 'to', 'und', 'uns', 'unser', 'unsere', 'unter',
  'von', 'vor', 'was', 'was', 'was', 'we', 'weiter', 'welche', 'welcher', 'welches', 'wenn', 'werden',
  'wie', 'will', 'with', 'wird', 'wir', 'you', 'your', 'zum', 'zur', 'über', 'mehr', 'sowie', 'dabei',
  'diese', 'einer', 'eines', 'damit', 'daher', 'dazu', 'diesen', 'dessen', 'dort', 'drei', 'seine', 'seiner',
  'suchen', 'sucht', 'gesucht', 'bieten', 'bietet', 'profil', 'aufgaben', 'anforderungen', 'unterstützen',
]);

function words(value) {
  return String(value || '').normalize('NFKC').toLocaleLowerCase('de').match(/[\p{L}\p{N}+#]+/gu) || [];
}

function countWords(value) {
  return words(value).filter(word => /\p{L}/u.test(word)).length;
}

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validContact(profile) {
  const email = String(profile.email || '').trim();
  const emailOkay = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneDigits = String(profile.phone || '').replace(/\D/g, '').length;
  return { emailOkay, phoneOkay: phoneDigits >= 7, anyValue: Boolean(email || profile.phone) };
}

function dateOrdinal(value) {
  const source = String(value || '').trim();
  let match = source.match(/^(\d{1,2})[./-](\d{4})$/);
  if (match) {
    const month = Number(match[1]);
    const year = Number(match[2]);
    return month >= 1 && month <= 12 ? year * 12 + month : null;
  }
  match = source.match(/^(\d{4})[./-](\d{1,2})$/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    return month >= 1 && month <= 12 ? year * 12 + month : null;
  }
  match = source.match(/^(\d{4})$/);
  return match ? Number(match[1]) * 12 : null;
}

function hasDateIssue(data) {
  const entries = [
    ...(data.experiences || []).map(item => ({ ...item, title: item.role || item.employer })),
    ...(data.education || []).map(item => ({ ...item, title: item.degree || item.school })),
  ].filter(item => hasText(item.title));
  return entries.some(item => {
    if (item.current && hasText(item.end)) return true;
    const start = dateOrdinal(item.start);
    const end = dateOrdinal(item.end);
    return start !== null && end !== null && end < start;
  });
}

export function auditResume(data) {
  const profile = data?.profile || {};
  const experiences = Array.isArray(data?.experiences) ? data.experiences : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills.filter(item => hasText(item.name)) : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const customSections = Array.isArray(data?.customSections) ? data.customSections : [];
  const contact = validContact(profile);
  const summaryWords = countWords(profile.summary);
  const experienceHasHighlights = experiences.some(item => hasText(item.highlights));
  const hasExperience = experiences.some(item => hasText(item.role) || hasText(item.employer));
  const hasEducation = education.some(item => hasText(item.degree) || hasText(item.school));
  const hasProject = projects.some(item => hasText(item.title))
    || customSections.some(section => (section.entries || []).some(item => hasText(item.title)));
  const hasEvidence = hasExperience || hasEducation || hasProject;
  const evidenceTab = hasExperience ? 'experience' : hasEducation ? 'education' : 'extras';

  const checks = [
    {
      id: 'name', status: hasText(profile.fullName) ? 'good' : 'missing', title: 'Name eingetragen',
      detail: hasText(profile.fullName) ? 'Dein Name steht an erster Stelle.' : 'Ergänze Vor- und Nachnamen im Profil.', tab: 'profile',
    },
    {
      id: 'role', status: hasText(profile.headline) ? 'good' : 'missing', title: 'Zielposition erkennbar',
      detail: hasText(profile.headline) ? 'Die Berufsbezeichnung macht die Richtung klar.' : 'Gib dem Lebenslauf eine passende Berufsbezeichnung.', tab: 'profile',
    },
    {
      id: 'contact', status: contact.emailOkay || contact.phoneOkay ? 'good' : contact.anyValue ? 'warning' : 'missing', title: 'Kontaktweg erreichbar',
      detail: contact.emailOkay ? 'Eine gültig formatierte E-Mail-Adresse ist eingetragen.' : contact.phoneOkay ? 'Eine Telefonnummer ist eingetragen; eine E-Mail-Adresse ist meist zusätzlich hilfreich.' : contact.anyValue ? 'Prüfe E-Mail-Adresse oder Telefonnummer.' : 'Ergänze mindestens E-Mail oder Telefonnummer.', tab: 'profile',
    },
    {
      id: 'summary', status: summaryWords >= 25 && summaryWords <= 100 ? 'good' : summaryWords ? 'warning' : 'missing', title: 'Kurzprofil auf den Punkt',
      detail: summaryWords ? `${summaryWords} Wörter · als Richtwert funktionieren etwa 25 bis 100.` : 'Ein kurzes, konkretes Profil hilft beim Einstieg.', tab: 'profile',
    },
    {
      id: 'evidence', status: hasEvidence ? 'good' : 'missing', title: 'Mindestens ein Nachweis deiner Erfahrung',
      detail: hasEvidence ? 'Beruf, Ausbildung, Projekt oder Engagement ist eingetragen.' : 'Füge eine berufliche Station, Ausbildung, ein Projekt oder Engagement hinzu.', tab: evidenceTab,
    },
    {
      id: 'skills', status: skills.length >= 3 ? 'good' : skills.length ? 'warning' : 'missing', title: 'Fachliche Kompetenzen',
      detail: skills.length ? `${skills.length} Kompetenzen eingetragen · drei oder mehr passende Begriffe sind ein guter Start.` : 'Ergänze konkrete Kenntnisse und Werkzeuge.', tab: 'skills',
    },
  ];
  const ready = checks.filter(item => item.status === 'good').length;
  const tips = [
    {
      id: 'impact', status: experienceHasHighlights && experiences.some(item => /\d/.test(item.highlights || '')) ? 'good' : 'tip',
      title: 'Ergebnisse greifbar machen',
      detail: experienceHasHighlights && experiences.some(item => /\d/.test(item.highlights || ''))
        ? 'Mindestens ein Ergebnis enthält eine Zahl oder messbare Wirkung.'
        : 'Wo es stimmt: Wirkung, Umfang oder Verbesserung mit konkreten Beispielen belegen.', tab: 'experience',
    },
    {
      id: 'dates', status: hasDateIssue(data) ? 'warning' : 'good', title: 'Zeiträume prüfen',
      detail: hasDateIssue(data) ? 'Ein Zeitraum wirkt widersprüchlich. Prüfe Start, Ende und die Markierung „aktuell“.' : 'Keine offensichtlichen Widersprüche in den Zeiträumen gefunden.', tab: 'experience',
    },
    {
      id: 'education', status: education.some(item => hasText(item.degree) || hasText(item.school)) ? 'good' : 'optional',
      title: 'Ausbildung ergänzen', detail: 'Nur aufnehmen, wenn sie für die Bewerbung relevant ist.', tab: 'education',
    },
    {
      id: 'languages', status: (data.languages || []).some(item => hasText(item.language)) ? 'good' : 'optional',
      title: 'Sprachkenntnisse', detail: 'Füge sie hinzu, wenn sie für die Stelle wichtig sind.', tab: 'languages',
    },
    {
      id: 'ats', status: data.design?.layout === 'single' && data.design?.skillDisplay !== 'bars' && !(data.design?.showPhoto && hasText(profile.photo)) ? 'good' : 'tip',
      title: 'Einfaches Layout für Bewerbungsportale',
      detail: data.design?.layout === 'single' && data.design?.skillDisplay !== 'bars' && !(data.design?.showPhoto && hasText(profile.photo))
        ? 'Einspaltig und ohne grafische Kompetenzbalken — gut maschinenlesbar.'
        : 'Einspaltig, klare Überschriften und einfache Kompetenzlisten können beim Einlesen durch Bewerbungsportale helfen.', tab: 'design',
    },
  ];
  return { score: Math.round(ready / checks.length * 100), ready, total: checks.length, checks, tips };
}

export function compareJobKeywords(data, limit = 12) {
  const jobText = String(data?.target?.jobDescription || '');
  if (!jobText.trim()) return { terms: [], present: [], missing: [], wordCount: 0 };
  const stopWords = STOP_WORDS;
  const frequencies = new Map();
  for (const word of words(jobText)) {
    if (word.length < 4 || stopWords.has(word) || /^\d+$/.test(word)) continue;
    frequencies.set(word, (frequencies.get(word) || 0) + 1);
  }
  const profile = data?.profile || {};
  const resumeParts = [
    profile.fullName, profile.headline, profile.summary, profile.location, profile.additionalContact,
    ...(data?.experiences || []).flatMap(item => [item.role, item.employer, item.location, item.highlights]),
    ...(data?.education || []).flatMap(item => [item.degree, item.school, item.location, item.description]),
    ...(data?.skills || []).flatMap(item => [item.name, item.category]),
    ...(data?.languages || []).flatMap(item => [item.language, item.proficiency, item.details]),
    ...(data?.projects || []).flatMap(item => [item.title, item.role, item.description]),
    ...(data?.certificates || []).flatMap(item => [item.title, item.issuer]),
    ...(data?.customSections || []).flatMap(section => [section.title, ...(section.entries || []).flatMap(item => [item.title, item.subtitle, item.description])]),
  ];
  const resumeWords = new Set(words(resumeParts.join(' ')));
  const max = Math.max(1, Math.min(40, Number(limit) || 12));
  const terms = [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'de'))
    .slice(0, max)
    .map(([term, count]) => ({ term, count, present: resumeWords.has(term) }));
  return {
    terms,
    present: terms.filter(item => item.present),
    missing: terms.filter(item => !item.present),
    wordCount: countWords(jobText),
  };
}
