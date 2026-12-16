import test from 'node:test';
import assert from 'node:assert/strict';
import { extractPageText } from '../pdf-text.mjs';

function item(str, x, y, height = 10) {
  return { str, width: str.length * 5, height, transform: [1, 0, 0, 1, x, y] };
}

test('rebuilds text lines from PDF positions even when hasEOL is missing', () => {
  const text = extractPageText([
    item('Berufserfahrung', 40, 750),
    item('Senior Product Designerin', 40, 720),
    item('Nordlicht Digital', 40, 705),
    item('04/2022 – heute', 40, 690),
    item('Profil', 40, 780),
  ], 612);
  assert.equal(text, 'Profil\nBerufserfahrung\nSenior Product Designerin\nNordlicht Digital\n04/2022 – heute');
});

test('keeps two-column PDFs in column order instead of interleaving same-height lines', () => {
  const text = extractPageText([
    item('Profil', 40, 750),
    item('Kenntnisse', 340, 750),
    item('Berlin, Deutschland', 40, 730),
    item('Figma, Recherche', 340, 730),
    item('Kontakt', 40, 710),
    item('Prototyping', 340, 710),
  ], 612);
  assert.equal(text, 'Profil\nBerlin, Deutschland\nKontakt\n\nKenntnisse\nFigma, Recherche\nPrototyping');
});

test('does not mistake a right-aligned date column for a second text column', () => {
  const text = extractPageText([
    item('Berufserfahrung', 40, 780),
    item('Product Designerin', 40, 750),
    item('2022 – heute', 470, 750),
    item('Studio Nord', 40, 730),
    item('UX Designerin', 40, 700),
    item('2019 – 2022', 470, 700),
    item('Studio West', 40, 680),
    item('Project Lead', 40, 650),
    item('2017 – 2019', 470, 650),
    item('Studio Süd', 40, 630),
  ], 612);
  assert.equal(text, 'Berufserfahrung\nProduct Designerin 2022 – heute\nStudio Nord\nUX Designerin 2019 – 2022\nStudio West\nProject Lead 2017 – 2019\nStudio Süd');
});

test('uses text item line-ending metadata if positions are unavailable', () => {
  const text = extractPageText([
    { str: 'Mara Winter', hasEOL: true },
    { str: 'Product Designerin', hasEOL: true },
    { str: 'Kontakt', hasEOL: false },
  ]);
  assert.equal(text, 'Mara Winter\nProduct Designerin\nKontakt');
});
