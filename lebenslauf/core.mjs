export const STORAGE_KEY = 'forma-cv-studio-v1';
export const SCHEMA_VERSION = 2;

export const SECTION_INFO = Object.freeze([
  { id: 'summary', title: 'Kurzprofil' },
  { id: 'experience', title: 'Berufserfahrung' },
  { id: 'education', title: 'Ausbildung' },
  { id: 'skills', title: 'Kompetenzen' },
  { id: 'languages', title: 'Sprachen' },
  { id: 'projects', title: 'Projekte' },
  { id: 'certificates', title: 'Zertifikate' },
]);

const TEMPLATE_IDS = new Set(['modern', 'classic', 'minimal', 'compact']);
const LAYOUT_IDS = new Set(['single', 'sidebar']);
const FONT_IDS = new Set(['sans', 'serif', 'humanist']);
const DENSITY_IDS = new Set(['compact', 'balanced', 'airy']);
const TEXT_SIZE_IDS = new Set(['small', 'normal', 'large']);
const PAPER_IDS = new Set(['a4', 'letter']);
const SKILL_DISPLAY_IDS = new Set(['tags', 'bars', 'plain']);
const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const PHOTO_DATA = /^data:image\/(?:png|jpe?g|webp);base64,[a-z0-9+/=\r\n]+$/i;

export function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `cv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createBlankResumeData() {
  const defaultTitles = Object.fromEntries(SECTION_INFO.map(section => [section.id, section.title]));
  return {
    target: { role: '', company: '', jobDescription: '' },
    profile: {
      fullName: '',
      headline: '',
      location: '',
      email: '',
      phone: '',
      website: '',
      linkedin: '',
      additionalContact: '',
      summary: '',
      photo: '',
    },
    experiences: [],
    education: [],
    skills: [],
    languages: [],
    projects: [],
    certificates: [],
    customSections: [],
    sectionOrder: SECTION_INFO.map(section => section.id),
    hiddenSections: [],
    design: {
      template: 'modern',
      layout: 'sidebar',
      accent: '#527563',
      font: 'sans',
      density: 'balanced',
      textSize: 'normal',
      paper: 'a4',
      skillDisplay: 'tags',
      documentLabel: 'LEBENSLAUF',
      showPhoto: true,
      sectionTitles: defaultTitles,
    },
  };
}

export function createSampleResumeData() {
  const data = createBlankResumeData();
  data.profile = {
    ...data.profile,
    fullName: 'Mara Winter',
    headline: 'Senior Product Designerin',
    location: 'Berlin, Deutschland',
    email: 'mara.winter@example.com',
    phone: '+49 30 5550 1842',
    website: 'marawinter.design',
    linkedin: 'linkedin.com/in/mara-winter',
    additionalContact: '',
    summary: 'Ich gestalte digitale Produkte, die komplexe Aufgaben einfach machen. In interdisziplinären Teams verbinde ich nutzerzentrierte Recherche mit klarer Gestaltung und messbaren Ergebnissen. Am liebsten dort, wo aus einer guten Idee ein Produkt wird, das Menschen wirklich weiterhilft.',
  };
  data.experiences = [
    {
      id: createId(),
      role: 'Senior Product Designerin',
      employer: 'Nordlicht Digital',
      location: 'Berlin',
      start: '04/2022',
      end: '',
      current: true,
      highlights: 'Verantwortete die Produktgestaltung für eine B2B-Plattform mit 18.000 aktiven Nutzer:innen.\nEtablierte ein Design-System, das die Übergabe an drei Produktteams vereinheitlichte.\nBegleitete Produktentscheidungen mit Interviews, Prototypen und qualitativen Tests.',
    },
    {
      id: createId(),
      role: 'Product Designerin',
      employer: 'Studio Klarwerk',
      location: 'Hamburg',
      start: '08/2019',
      end: '03/2022',
      current: false,
      highlights: 'Entwickelte Web- und Mobile-Erlebnisse von der ersten Skizze bis zur Übergabe.\nVerbesserte den Onboarding-Prozess und steigerte den erfolgreichen Abschluss um 24 %.',
    },
  ];
  data.education = [
    {
      id: createId(),
      degree: 'M.A. Interaction Design',
      school: 'Hochschule für Gestaltung',
      location: 'Berlin',
      start: '10/2017',
      end: '07/2019',
      description: 'Abschlussarbeit: Verständliche Datenvisualisierung für kommunale Mobilität · Note 1,3',
    },
    {
      id: createId(),
      degree: 'B.A. Kommunikationsdesign',
      school: 'HAW Hamburg',
      location: 'Hamburg',
      start: '10/2013',
      end: '07/2017',
      description: '',
    },
  ];
  data.skills = [
    { id: createId(), name: 'Product Design', category: 'Design', level: 5 },
    { id: createId(), name: 'Nutzerforschung', category: 'Research', level: 4 },
    { id: createId(), name: 'Figma & Prototyping', category: 'Tools', level: 5 },
    { id: createId(), name: 'Design-Systeme', category: 'Design', level: 4 },
    { id: createId(), name: 'Workshop-Facilitation', category: 'Zusammenarbeit', level: 4 },
  ];
  data.languages = [
    { id: createId(), language: 'Deutsch', proficiency: 'Muttersprache', details: '' },
    { id: createId(), language: 'Englisch', proficiency: 'C1', details: 'Verhandlungssicher' },
  ];
  data.projects = [
    {
      id: createId(),
      title: 'Stadtgrün entdecken',
      role: 'Konzept & UX',
      period: '2023',
      url: 'stadtgruen.example',
      description: 'Ein Prototyp, der lokale Grünflächen sichtbar macht und gemeinschaftliche Aktionen erleichtert.',
    },
  ];
  data.certificates = [
    { id: createId(), title: 'Service Design Essentials', issuer: 'This is Service Design Doing', date: '2023' },
    { id: createId(), title: 'Professional Scrum Product Owner I', issuer: 'Scrum.org', date: '2021' },
  ];
  return data;
}

export function createInitialWorkspace() {
  const id = createId();
  return {
    schemaVersion: SCHEMA_VERSION,
    demoMode: true,
    activeVariantId: id,
    variants: [{ id, name: 'Product Design', data: createSampleResumeData(), updatedAt: new Date().toISOString() }],
  };
}

function text(value, max = 5000) {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

function safePhoto(value) {
  const candidate = text(value, 1_500_000);
  return PHOTO_DATA.test(candidate) ? candidate : '';
}

function validId(value, used) {
  const candidate = typeof value === 'string' && /^[\w-]{1,100}$/.test(value) ? value : '';
  if (candidate && !used.has(candidate)) {
    used.add(candidate);
    return candidate;
  }
  let generated;
  do { generated = createId(); } while (used.has(generated));
  used.add(generated);
  return generated;
}

function sanitizeItem(item, fields, usedIds, limits = {}) {
  const source = item && typeof item === 'object' && !Array.isArray(item) ? item : {};
  const result = { id: validId(source.id, usedIds) };
  for (const [field, max] of Object.entries(fields)) {
    if (field === 'current') result.current = source.current === true;
    else if (field === 'level') result.level = Math.max(0, Math.min(5, Number.isFinite(Number(source.level)) ? Math.round(Number(source.level)) : 0));
    else result[field] = text(source[field], max || limits[field] || 2000);
  }
  return result;
}

const ITEM_FIELDS = Object.freeze({
  experiences: { role: 180, employer: 180, location: 140, start: 40, end: 40, current: 1, highlights: 3500 },
  education: { degree: 180, school: 180, location: 140, start: 40, end: 40, description: 1500 },
  skills: { name: 120, category: 100, level: 1 },
  languages: { language: 120, proficiency: 120, details: 240 },
  projects: { title: 180, role: 140, period: 80, url: 180, description: 1800 },
  certificates: { title: 200, issuer: 180, date: 80 },
});

export function sanitizeResumeData(raw) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const blank = createBlankResumeData();
  const profile = source.profile && typeof source.profile === 'object' && !Array.isArray(source.profile) ? source.profile : {};
  const target = source.target && typeof source.target === 'object' && !Array.isArray(source.target) ? source.target : {};
  const design = source.design && typeof source.design === 'object' && !Array.isArray(source.design) ? source.design : {};
  const usedIds = new Set();
  const result = {
    target: {
      role: text(target.role, 180),
      company: text(target.company, 180),
      jobDescription: text(target.jobDescription, 20_000),
    },
    profile: {
      fullName: text(profile.fullName, 160),
      headline: text(profile.headline, 180),
      location: text(profile.location, 180),
      email: text(profile.email, 180),
      phone: text(profile.phone, 100),
      website: text(profile.website, 180),
      linkedin: text(profile.linkedin, 180),
      additionalContact: text(profile.additionalContact, 180),
      summary: text(profile.summary, 2200),
      photo: safePhoto(profile.photo),
    },
    customSections: [],
  };

  for (const [collection, fields] of Object.entries(ITEM_FIELDS)) {
    const items = Array.isArray(source[collection]) ? source[collection].slice(0, 150) : [];
    result[collection] = items.map(item => sanitizeItem(item, fields, usedIds));
  }

  const rawCustom = Array.isArray(source.customSections) ? source.customSections.slice(0, 30) : [];
  const customSectionIds = new Set(SECTION_INFO.map(section => section.id));
  result.customSections = rawCustom.map(section => {
    const item = section && typeof section === 'object' && !Array.isArray(section) ? section : {};
    const id = validId(item.id, customSectionIds);
    const entries = Array.isArray(item.entries) ? item.entries.slice(0, 100) : [];
    return {
      id,
      title: text(item.title, 100) || 'Zusätzlicher Abschnitt',
      entries: entries.map(entry => sanitizeItem(entry, { title: 180, subtitle: 180, date: 80, description: 1600 }, usedIds)),
    };
  });

  const allSectionIds = new Set([...SECTION_INFO.map(section => section.id), ...result.customSections.map(section => section.id)]);
  const sectionOrder = Array.isArray(source.sectionOrder) ? source.sectionOrder.filter(key => typeof key === 'string' && allSectionIds.has(key)) : [];
  result.sectionOrder = [...new Set(sectionOrder)];
  for (const section of SECTION_INFO) if (!result.sectionOrder.includes(section.id)) result.sectionOrder.push(section.id);
  for (const section of result.customSections) if (!result.sectionOrder.includes(section.id)) result.sectionOrder.push(section.id);
  result.hiddenSections = Array.isArray(source.hiddenSections)
    ? [...new Set(source.hiddenSections.filter(key => typeof key === 'string' && allSectionIds.has(key)))].slice(0, 40)
    : [];

  const rawTitles = design.sectionTitles && typeof design.sectionTitles === 'object' && !Array.isArray(design.sectionTitles) ? design.sectionTitles : {};
  const sectionTitles = {};
  for (const section of SECTION_INFO) sectionTitles[section.id] = text(rawTitles[section.id], 80) || section.title;
  for (const section of result.customSections) sectionTitles[section.id] = text(rawTitles[section.id], 80) || section.title;
  const safeDesign = {
    template: TEMPLATE_IDS.has(design.template) ? design.template : blank.design.template,
    layout: LAYOUT_IDS.has(design.layout) ? design.layout : blank.design.layout,
    accent: typeof design.accent === 'string' && HEX_COLOR.test(design.accent) ? design.accent : blank.design.accent,
    font: FONT_IDS.has(design.font) ? design.font : blank.design.font,
    density: DENSITY_IDS.has(design.density) ? design.density : blank.design.density,
    textSize: TEXT_SIZE_IDS.has(design.textSize) ? design.textSize : blank.design.textSize,
    paper: PAPER_IDS.has(design.paper) ? design.paper : blank.design.paper,
    skillDisplay: SKILL_DISPLAY_IDS.has(design.skillDisplay) ? design.skillDisplay : blank.design.skillDisplay,
    documentLabel: typeof design.documentLabel === 'string' ? text(design.documentLabel, 60) : blank.design.documentLabel,
    showPhoto: design.showPhoto !== false,
    sectionTitles,
  };
  result.design = safeDesign;
  return result;
}

export function sanitizeWorkspace(raw) {
  const outer = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const source = outer.workspace && typeof outer.workspace === 'object' ? outer.workspace : outer;
  const variantsInput = Array.isArray(source.variants) ? source.variants.slice(0, 50) : [];
  const usedVariantIds = new Set();
  const variants = variantsInput.map((variant, index) => {
    const item = variant && typeof variant === 'object' && !Array.isArray(variant) ? variant : {};
    const id = validId(item.id, usedVariantIds);
    const name = text(item.name, 80).trim() || `Lebenslauf ${index + 1}`;
    return {
      id,
      name,
      data: sanitizeResumeData(item.data),
      updatedAt: text(item.updatedAt, 60) || new Date().toISOString(),
    };
  });
  if (!variants.length) return createInitialWorkspace();
  const activeVariantId = variants.some(variant => variant.id === source.activeVariantId) ? source.activeVariantId : variants[0].id;
  return { schemaVersion: SCHEMA_VERSION, demoMode: source.demoMode === true, activeVariantId, variants };
}

export function cloneResumeData(data) {
  return sanitizeResumeData(JSON.parse(JSON.stringify(data)));
}

export function getSectionKeys(data) {
  const allowed = new Set([
    ...SECTION_INFO.map(section => section.id),
    ...(Array.isArray(data?.customSections) ? data.customSections.map(section => section.id) : []),
  ]);
  const keys = Array.isArray(data?.sectionOrder) ? data.sectionOrder.filter(key => allowed.has(key)) : [];
  for (const section of SECTION_INFO) if (!keys.includes(section.id)) keys.push(section.id);
  for (const section of data?.customSections || []) if (!keys.includes(section.id)) keys.push(section.id);
  return keys;
}

export function getSectionTitle(data, key) {
  const custom = data?.customSections?.find(section => section.id === key);
  const standard = SECTION_INFO.find(section => section.id === key);
  return text(data?.design?.sectionTitles?.[key], 80) || custom?.title || standard?.title || 'Abschnitt';
}
