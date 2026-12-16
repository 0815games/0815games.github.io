import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCHEMA_VERSION,
  SECTION_INFO,
  cloneResumeData,
  createBlankResumeData,
  createInitialWorkspace,
  getSectionKeys,
  getSectionTitle,
  sanitizeResumeData,
  sanitizeWorkspace,
} from '../core.mjs';

test('the first workspace opens with editable German sample content', () => {
  const workspace = createInitialWorkspace();
  assert.equal(workspace.demoMode, true);
  assert.equal(workspace.schemaVersion, SCHEMA_VERSION);
  assert.deepEqual(workspace.variants[0]?.data.target, { role: '', company: '', jobDescription: '' });
  assert.equal(workspace.variants.length, 1);
  assert.equal(workspace.activeVariantId, workspace.variants[0].id);
  assert.equal(workspace.variants[0].data.profile.fullName, 'Mara Winter');
  assert.ok(workspace.variants[0].data.experiences.length > 0);
  assert.deepEqual(workspace.variants[0].data.sectionOrder, SECTION_INFO.map(section => section.id));
});

test('a cloned resume is independent and keeps its design and custom sections', () => {
  const original = createBlankResumeData();
  original.profile.fullName = 'Alex';
  original.customSections.push({ id: 'volunteering', title: 'Ehrenamt', entries: [{ id: 'volunteering-entry', title: 'Mentoring', subtitle: '', date: '', description: '' }] });
  original.sectionOrder.push('volunteering');
  original.design.sectionTitles.volunteering = 'Engagement';

  const copy = cloneResumeData(original);
  copy.profile.fullName = 'Robin';
  copy.customSections[0].entries[0].title = 'Anderes Engagement';
  copy.design.accent = '#345678';

  assert.equal(original.profile.fullName, 'Alex');
  assert.equal(original.customSections[0].entries[0].title, 'Mentoring');
  assert.equal(original.design.accent, '#527563');
  assert.equal(getSectionTitle(copy, 'volunteering'), 'Engagement');
  assert.ok(getSectionKeys(copy).includes('volunteering'));
});

test('import normalization drops unknown structure and repairs unsafe design values', () => {
  const imported = sanitizeWorkspace({
    app: 'Forma Lebenslauf Studio',
    workspace: {
      demoMode: false,
      activeVariantId: 'missing',
      variants: [{
        id: 'my-variant',
        name: '  UX Bewerbung  ',
        untrusted: { instruction: 'ignored' },
        data: {
          profile: { fullName: '<img src=x onerror=alert(1)>', extra: 'ignored' },
          design: { accent: 'url(javascript:alert(1))', template: 'foreign', sectionTitles: { experience: '<script>bad</script>' } },
          experiences: [{ id: 'entry-one', role: 'Gestaltung' }, { id: 'entry-one', role: 'Research' }],
          customSections: [{ id: 'skills', title: 'Darf nicht den Standardbereich überschreiben', entries: [] }],
          sectionOrder: ['skills', 'unknown', 'skills'],
          hiddenSections: ['skills', 'not-a-section'],
        },
      }],
    },
  });

  const variant = imported.variants[0];
  assert.equal(imported.activeVariantId, 'my-variant');
  assert.equal(imported.demoMode, false);
  assert.equal(variant.name, 'UX Bewerbung');
  assert.equal(variant.data.profile.fullName, '<img src=x onerror=alert(1)>');
  assert.equal(variant.data.design.accent, '#527563');
  assert.equal(variant.data.design.template, 'modern');
  assert.notEqual(variant.data.customSections[0].id, 'skills');
  assert.equal(new Set(variant.data.experiences.map(entry => entry.id)).size, 2);
  assert.deepEqual(variant.data.hiddenSections, ['skills']);
  assert.equal(imported.untrusted, undefined);
});

test('the import normalizer accepts the exported wrapper and replaces malformed item data with safe defaults', () => {
  const normalized = sanitizeWorkspace({
    app: 'Forma Lebenslauf Studio',
    exportedAt: 'not important',
    workspace: {
      activeVariantId: 'cv-one',
      variants: [{ id: 'cv-one', name: '   ', data: { profile: null, skills: [{ name: 'Figma', level: 99 }, null] } }],
    },
  });
  assert.equal(normalized.variants[0].name, 'Lebenslauf 1');
  assert.equal(normalized.variants[0].data.profile.fullName, '');
  assert.equal(normalized.variants[0].data.skills[0].level, 5);
  assert.equal(normalized.variants[0].data.skills[1].name, '');
  assert.equal(normalized.variants[0].data.design.showPhoto, true);
});

test('an empty or malformed workspace falls back to the usable sample', () => {
  const empty = sanitizeWorkspace({ variants: [] });
  assert.equal(empty.variants.length, 1);
  assert.equal(empty.demoMode, true);
  const invalid = sanitizeResumeData(null);
  assert.equal(invalid.profile.fullName, '');
  assert.equal(invalid.design.layout, 'sidebar');
});
