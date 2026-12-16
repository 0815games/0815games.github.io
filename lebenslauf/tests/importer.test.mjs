import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_IMPORT_TEXT_LENGTH, parseResumeText } from '../importer.mjs';

const readableResume = `Mara Winter
Senior Product Designerin
Berlin, Deutschland
mara.winter@example.com
+49 30 5550 1842
Profil
Ich gestalte digitale Produkte und mache komplexe Aufgaben verständlich.
Berufserfahrung
Senior Product Designerin
Nordlicht Digital
04/2022 – heute
• Verantwortete die Gestaltung einer B2B-Plattform.
Product Designerin
Studio Klarwerk
08/2019 – 03/2022
• Verbesserte den Onboarding-Prozess.
Ausbildung
M.A. Interaction Design
Hochschule für Gestaltung
10/2017 – 07/2019
Kenntnisse
Product Design, Figma, Nutzerforschung
Sprachen
Deutsch – Muttersprache
Englisch – C1
Projekte
Stadtgrün entdecken
Konzept & UX
2023
Ein Prototyp für lokale Grünflächen.`;

test('imports common German resume headings and extracts editable CV sections', () => {
  const result = parseResumeText(readableResume);
  assert.equal(result.data.profile.fullName, 'Mara Winter');
  assert.equal(result.data.profile.headline, 'Senior Product Designerin');
  assert.equal(result.data.profile.email, 'mara.winter@example.com');
  assert.equal(result.data.profile.phone, '+49 30 5550 1842');
  assert.equal(result.data.profile.location, 'Berlin, Deutschland');
  assert.match(result.data.profile.summary, /komplexe Aufgaben verständlich/);
  assert.equal(result.data.experiences.length, 2);
  assert.equal(result.data.experiences[0].role, 'Senior Product Designerin');
  assert.equal(result.data.experiences[0].employer, 'Nordlicht Digital');
  assert.equal(result.data.experiences[0].start, '04/2022');
  assert.equal(result.data.experiences[0].current, true);
  assert.match(result.data.experiences[1].highlights, /Onboarding-Prozess/);
  assert.equal(result.data.education[0].degree, 'M.A. Interaction Design');
  assert.equal(result.data.education[0].school, 'Hochschule für Gestaltung');
  assert.deepEqual(result.data.skills.map(item => item.name), ['Product Design', 'Figma', 'Nutzerforschung']);
  assert.deepEqual(result.data.languages.map(item => [item.language, item.proficiency]), [['Deutsch', 'Muttersprache'], ['Englisch', 'C1']]);
  assert.equal(result.data.projects[0].title, 'Stadtgrün entdecken');
  assert.equal(result.stats.hasContent, true);
  assert.equal(result.warnings.length, 0);
});

test('recognizes common English section names and splits inline experience dates', () => {
  const result = parseResumeText(`Alex Example\nUX Researcher\nalex@example.com\nSummary\nCurious researcher focused on accessible products.\nWork Experience\nResearch Lead at North Studio\n2021 - Present\nLed interviews and usability studies for the product team.\nEducation\nB.A. Human Computer Interaction\nCity University\n2017 - 2020\nSkills\nResearch, Accessibility, Figma`);
  assert.equal(result.data.profile.fullName, 'Alex Example');
  assert.equal(result.data.experiences.length, 1);
  assert.equal(result.data.experiences[0].role, 'Research Lead');
  assert.equal(result.data.experiences[0].employer, 'North Studio');
  assert.equal(result.data.experiences[0].current, true);
  assert.equal(result.data.education[0].degree, 'B.A. Human Computer Interaction');
  assert.equal(result.stats.skills, 3);
});

test('understands month-name ranges and current roles', () => {
  const result = parseResumeText(`Kira Beispiel\nUX Researcherin\nkira@example.de\nBerufserfahrung\nUX Researcherin\nStudio West\nApril 2021 – heute\nBegleitete qualitative Interviews.`);
  assert.equal(result.data.experiences[0].start, 'April 2021');
  assert.equal(result.data.experiences[0].current, true);
  assert.equal(result.data.experiences[0].employer, 'Studio West');
});

test('keeps a useful fallback when headings cannot be identified', () => {
  const result = parseResumeText(`Jordan Example\nA curious project coordinator with a background in community work.\nBuilt onboarding guides for a volunteer network and coordinated five local events.`);
  assert.equal(result.data.profile.fullName, 'Jordan Example');
  assert.match(result.data.profile.summary, /project coordinator/);
  assert.ok(result.warnings.some(message => /überschriften/iu.test(message)));
  assert.equal(result.stats.hasContent, true);
});

test('bounds imported text and reports an empty or scan-like file clearly', () => {
  const result = parseResumeText('x'.repeat(MAX_IMPORT_TEXT_LENGTH + 500));
  assert.equal(result.sourceLength, MAX_IMPORT_TEXT_LENGTH);
  assert.equal(result.stats.hasContent, true);
  const empty = parseResumeText('');
  assert.equal(empty.stats.hasContent, false);
  assert.ok(empty.warnings.some(message => /Füge zuerst/u.test(message)));
});
