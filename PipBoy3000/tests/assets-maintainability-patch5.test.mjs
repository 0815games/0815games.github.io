import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('Patch 5: Quell-Artwork ausgelagert & Vault-Tür als kompaktes WebP/PNG ausgeliefert', () => {
  assert.equal(existsSync(join(ROOT, 'assets', 'app-icon-artwork.png')), false, '3-MB-Quell-Artwork darf nicht im Deploy-Ordner assets/ liegen');
  assert.equal(existsSync(join(ROOT, 'tools', 'assets', 'app-icon-artwork.png')), true, 'Quell-Artwork liegt in tools/assets/');

  const webpPath = join(ROOT, 'assets', 'vault-tuer.webp');
  const pngPath = join(ROOT, 'assets', 'vault-tuer.png');
  assert.equal(existsSync(webpPath), true, 'assets/vault-tuer.webp existiert');
  assert.ok(statSync(webpPath).size < 150 * 1024, 'vault-tuer.webp bleibt unter 150 KB');
  assert.ok(statSync(pngPath).size < 350 * 1024, 'optimiertes vault-tuer.png bleibt unter 350 KB');

  const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
  assert.match(css, /image-set\([^\n;]*vault-tuer\.webp[^\n;]*vault-tuer\.png/, 'style.css nutzt WebP mit PNG-Fallback via image-set');
});

test('Patch 5: Manifest erlaubt Landscape (orientation: any) & trägt aktuelle Build-Version', () => {
  const version = readFileSync(join(ROOT, 'shell', 'Version'), 'utf8').trim();
  const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.orientation, 'any');
  for (const icon of manifest.icons) {
    const v = new URL(icon.src, 'https://example.test/').searchParams.get('v');
    assert.equal(v, version, `Manifest-Icon ${icon.src} trägt Version ${version}`);
  }
});

test('Patch 5: V.A.T.S.-Kampf-Renderer ist sauber in src/ui/ui_view_combat.js entflochten', () => {
  const viewsSrc = readFileSync(join(ROOT, 'src', 'ui', 'ui_render_views.js'), 'utf8');
  const combatViewSrc = readFileSync(join(ROOT, 'src', 'ui', 'ui_view_combat.js'), 'utf8');
  assert.ok(!viewsSrc.includes('renderVatsTargets:'), 'renderVatsTargets wurde aus ui_render_views.js ausgelagert');
  assert.ok(combatViewSrc.includes('renderCombat:') && combatViewSrc.includes('renderVatsTargets:') && combatViewSrc.includes('spawnVatsWeaponVfx:'), 'ui_view_combat.js enthält alle V.A.T.S.-Darstellungsmethoden');
});
