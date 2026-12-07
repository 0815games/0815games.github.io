// Stein & Stahl — gemalte Symbole für die Oberfläche.
// Alles hier wird mit Canvas 2D gezeichnet; es gibt keine Emojis und keine
// Bilddateien. Die Symbole landen als CSS-Variablen (--icon-act-*).

import { makeCanvas } from './sprites.js';

const INK = '#efe7d2';

// Ein Symbol auf eine kleine Steinplatte malen.
function plate(size, paint) {
  const canvas = makeCanvas(size, size);
  const c = canvas.getContext('2d');
  c.translate(size / 2, size / 2);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.strokeStyle = INK;
  c.fillStyle = INK;
  c.lineWidth = size * 0.072;
  paint(c, size);
  return canvas;
}

// Sonne, die gerade aufgeht.
function sunUp(c, s) {
  c.lineWidth = s * 0.06;
  c.beginPath();
  c.arc(0, s * 0.12, s * 0.2, Math.PI, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.moveTo(-s * 0.34, s * 0.12);
  c.lineTo(s * 0.34, s * 0.12);
  c.stroke();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + (i / 4) * Math.PI;
    c.beginPath();
    c.moveTo(Math.cos(a) * s * 0.26, s * 0.12 + Math.sin(a) * s * 0.26);
    c.lineTo(Math.cos(a) * s * 0.35, s * 0.12 + Math.sin(a) * s * 0.35);
    c.stroke();
  }
}

// Sonne hoch am Himmel.
function sunHigh(c, s) {
  c.beginPath();
  c.arc(0, 0, s * 0.16, 0, Math.PI * 2);
  c.fill();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    c.beginPath();
    c.moveTo(Math.cos(a) * s * 0.24, Math.sin(a) * s * 0.24);
    c.lineTo(Math.cos(a) * s * 0.35, Math.sin(a) * s * 0.35);
    c.stroke();
  }
}

// Untergehende Sonne mit Horizont.
function sunDown(c, s) {
  c.beginPath();
  c.arc(0, s * 0.04, s * 0.18, Math.PI, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(-s * 0.36, s * 0.1);
  c.lineTo(s * 0.36, s * 0.1);
  c.stroke();
  c.globalAlpha = 0.65;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(-s * 0.24 + i * s * 0.03, s * 0.2 + i * s * 0.07);
    c.lineTo(s * 0.24 - i * s * 0.03, s * 0.2 + i * s * 0.07);
    c.stroke();
  }
  c.globalAlpha = 1;
}

// Mond mit Sternen.
function moon(c, s) {
  c.beginPath();
  c.arc(-s * 0.04, -s * 0.02, s * 0.22, 0, Math.PI * 2);
  c.fill();
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  c.arc(s * 0.08, -s * 0.1, s * 0.18, 0, Math.PI * 2);
  c.fill();
  c.globalCompositeOperation = 'source-over';
  for (const [x, y, r] of [[s * 0.2, s * 0.18, s * 0.035], [s * 0.28, -s * 0.14, s * 0.026], [-s * 0.26, s * 0.2, s * 0.022]]) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
}

// Schild mit Kreuz — offene Aufträge.
function shield(c, s) {
  c.lineWidth = s * 0.062;
  c.beginPath();
  c.moveTo(0, -s * 0.3);
  c.lineTo(s * 0.24, -s * 0.2);
  c.lineTo(s * 0.22, s * 0.08);
  c.quadraticCurveTo(s * 0.18, s * 0.28, 0, s * 0.34);
  c.quadraticCurveTo(-s * 0.18, s * 0.28, -s * 0.22, s * 0.08);
  c.lineTo(-s * 0.24, -s * 0.2);
  c.closePath();
  c.stroke();
  c.beginPath();
  c.moveTo(0, -s * 0.18);
  c.lineTo(0, s * 0.16);
  c.moveTo(-s * 0.12, -s * 0.02);
  c.lineTo(s * 0.12, -s * 0.02);
  c.stroke();
}

// Notizblock mit Stift — Patchnotes.
function notes(c, s) {
  c.lineWidth = s * 0.055;
  c.beginPath();
  c.rect(-s * 0.24, -s * 0.28, s * 0.44, s * 0.56);
  c.stroke();
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(-s * 0.15, -s * 0.15 + i * s * 0.13);
    c.lineTo(s * 0.05, -s * 0.15 + i * s * 0.13);
    c.stroke();
  }
  c.save();
  c.rotate(0.7);
  c.fillRect(s * 0.06, -s * 0.3, s * 0.07, s * 0.34);
  c.beginPath();
  c.moveTo(s * 0.06, s * 0.02);
  c.lineTo(s * 0.13, s * 0.02);
  c.lineTo(s * 0.095, s * 0.1);
  c.closePath();
  c.fill();
  c.restore();
}

// Zahnrad — Einstellungen.
function gear(c, s) {
  c.lineWidth = s * 0.055;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    c.beginPath();
    c.moveTo(Math.cos(a) * s * 0.2, Math.sin(a) * s * 0.2);
    c.lineTo(Math.cos(a) * s * 0.32, Math.sin(a) * s * 0.32);
    c.stroke();
  }
  c.beginPath();
  c.arc(0, 0, s * 0.2, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.arc(0, 0, s * 0.07, 0, Math.PI * 2);
  c.fill();
}

// Sprechblase mit Ausrufezeichen — Meldungen.
function bell(c, s) {
  c.lineWidth = s * 0.055;
  c.beginPath();
  c.moveTo(-s * 0.26, s * 0.06);
  c.quadraticCurveTo(-s * 0.2, -s * 0.26, 0, -s * 0.26);
  c.quadraticCurveTo(s * 0.2, -s * 0.26, s * 0.26, s * 0.06);
  c.closePath();
  c.stroke();
  c.beginPath();
  c.arc(0, s * 0.18, s * 0.05, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(0, -s * 0.16);
  c.lineTo(0, 0);
  c.stroke();
}

// Waage — Quittung/Bilanz.
function balance(c, s) {
  c.lineWidth = s * 0.05;
  c.beginPath();
  c.moveTo(0, -s * 0.26);
  c.lineTo(0, s * 0.26);
  c.moveTo(-s * 0.16, s * 0.26);
  c.lineTo(s * 0.16, s * 0.26);
  c.stroke();
  c.beginPath();
  c.moveTo(-s * 0.28, -s * 0.16);
  c.lineTo(s * 0.28, -s * 0.16);
  c.stroke();
  for (const side of [-1, 1]) {
    c.beginPath();
    c.arc(side * s * 0.24, -s * 0.02, s * 0.1, 0, Math.PI);
    c.stroke();
  }
}

// Standard: schlichtes Kreuz als Rückfall.
function fallbackGlyph(c, s) {
  c.beginPath();
  c.moveTo(-s * 0.2, -s * 0.2);
  c.lineTo(s * 0.2, s * 0.2);
  c.moveTo(s * 0.2, -s * 0.2);
  c.lineTo(-s * 0.2, s * 0.2);
  c.stroke();
}

const PAINTERS = {
  sun: sunUp,
  'sun-high': sunHigh,
  'sun-down': sunDown,
  moon,
  shield,
  notes,
  gear,
  bell,
  balance,
};

// Baut ein Symbol als Canvas. Unbekannte Namen bekommen ein neutrales Zeichen,
// damit ein Tippfehler nie einen leeren Knopf hinterlässt.
export function buildPanelGlyph(kind, size = 34) {
  return plate(size, PAINTERS[kind] || fallbackGlyph);
}

// Tageszeit-Symbol: folgt dem Spielverlauf (Morgen, Mittag, Abend, Nacht).
export function buildPhaseGlyph(phase, size = 34) {
  const paint = phase === 'Morgen' ? sunUp
    : phase === 'Mittag' ? sunHigh
      : phase === 'Abend' ? sunDown
        : moon;
  return plate(size, paint);
}
