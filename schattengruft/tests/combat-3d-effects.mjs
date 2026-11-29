// 3D-Kämpfe: Kampf-Effekte (Slash/Hit/Heil/Flucht/Projectile/Glyph) werden im
// 3D-Kampf auf die Bühne rendert, statt als DOM-Effekte an den 2D-Porträts.
//
// Dieser Test prüft als Quelltext-Assertion, dass der Renderer die 3D-Kampf-
// Effektmethoden hat und combat-effects.js / ability-animations.js im 3D-Kampf
// dorthin leiten (und Schadenszahlen nicht doppelt via DOM anzeigen).

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const render = await readFile(
  new URL('../js/world/render.js', import.meta.url), 'utf8'
);
const combatEffects = await readFile(
  new URL('../js/systems/combat-effects.js', import.meta.url), 'utf8'
);
const abilityAnim = await readFile(
  new URL('../js/systems/ability-animations.js', import.meta.url), 'utf8'
);

/* ---------- 1. Renderer: 3D-Kampf-Effektmethoden ---------- */

for (const method of [
  'combatSlash', 'combatHit', 'combatHeal',
  'combatEscape', 'combatProjectile', 'combatGlyph'
]) {
  assert.ok(
    new RegExp('\\b' + method + '\\s*\\(').test(render),
    `Renderer hat keine ${method}()-Methode für 3D-Kampf-Effekte.`
  );
}

// Die Methoden nutzen die bestehende Effekt-Liste (Partikel/Wellen/Text),
// damit die 3D-Engine sie auf der Bühne rendert.
assert.ok(
  /combatSlash[\s\S]*?this\.(_burst|shockwave)/.test(render),
  'combatSlash() nutzt nicht die bestehende Effekt-Pipeline.'
);
assert.ok(
  /combatProjectile[\s\S]*?this\.particles\.push/.test(render),
  'combatProjectile() spawnt kein 3D-Partikel.'
);

/* ---------- 2. combat-effects.js: dynamischer 3D-Wrapper ---------- */

assert.ok(
  /const\s+r3d=\(\)=>window\.__rpg\?\.renderer/.test(combatEffects),
  'combat-effects.js erkennt den Renderer nicht (r3d()).'
);
assert.ok(
  /const\s+threeD=\(\)=>!!r3d\(\)\?\.world3d\?\.active/.test(combatEffects),
  'combat-effects.js erkennt den aktiven 3D-Kampf nicht (threeD()).'
);

// Im 3D-Kampf werden die Effekte an die Renderer-Kampfmethoden geleitet.
assert.ok(
  /slash:\s*\(\.\.\.a\)=>\{if\(threeD\(\)\)\{[\s\S]*?r3d\(\)\.combatSlash\(m\.x,m\.y\)/.test(combatEffects),
  'Der fx-Wrapper leitet slash() im 3D-Kampf nicht an combatSlash() weiter.'
);
assert.ok(
  /hit:\s*\(pos,color\)=>\{if\(threeD\(\)\)\{[\s\S]*?r3d\(\)\.combatHit\(m\.x,m\.y,color\)/.test(combatEffects),
  'Der fx-Wrapper leitet hit() im 3D-Kampf nicht an combatHit() weiter.'
);
assert.ok(
  /heal:\s*\(\.\.\.a\)=>\{if\(threeD\(\)\)\{[\s\S]*?r3d\(\)\.combatHeal\(p\.x,p\.y\)/.test(combatEffects),
  'Der fx-Wrapper leitet heal() im 3D-Kampf nicht an combatHeal() weiter.'
);
assert.ok(
  /projectile:\s*\(\.\.\.a\)=>\{if\(threeD\(\)\)\{[\s\S]*?r3d\(\)\.combatProjectile\(p\.x,p\.y,m\.x,m\.y\)/.test(combatEffects),
  'Der fx-Wrapper leitet projectile() im 3D-Kampf nicht an combatProjectile() weiter.'
);

// Schadenszahlen nicht doppelt: Im 3D-Kampf sind sie schon via gfx.text auf
// der Bühne; nur Werte (+TP/+MP/FLUCHT) via text().
assert.ok(
  /number:\(text,pos,color\)=>\{[\s\S]*?KRIT[\s\S]*?return[\s\S]*?r3d\(\)\.text\(t,/.test(combatEffects),
  'Der fx-Wrapper lässt Schadenszahlen im 3D-Kampf nicht aus (Doppelung) ' +
    'oder rendert Wertzahlen nicht via text().'
);

/* ---------- 3. ability-animations.js: 3D-Verzweigung in play() ---------- */

assert.ok(
  /function\s+play\(id\)\{[\s\S]*?if\(threeD\(\)\)[\s\S]*?r3d\(\)\.combatGlyph/.test(abilityAnim),
  'ability-animations.js play() hat keine 3D-Verzweigung, die combatGlyph() nutzt.'
);

console.log(
  'BESTANDEN: 3D-Kampf-Effekte sind an die Bühne angeschlossen. ' +
  'Kein WebGL-/Browser-End-to-End-Test.'
);
