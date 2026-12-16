function positionedTextItems(items) {
  return (Array.isArray(items) ? items : [])
    .filter(item => item && typeof item.str === 'string' && item.str.trim())
    .map(item => {
      const transform = item.transform;
      if (!Array.isArray(transform) || !Number.isFinite(transform[4]) || !Number.isFinite(transform[5])) return null;
      return { text: item.str.trim(), x: transform[4], y: transform[5], height: Number(item.height) || 0 };
    })
    .filter(Boolean);
}

function linesInColumn(items) {
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  for (const item of sorted) {
    const current = lines.at(-1);
    const tolerance = Math.max(2.25, Math.min(4.5, item.height * .28 || 2.25));
    if (current && Math.abs(current.y - item.y) <= tolerance) {
      current.items.push(item);
      current.y = (current.y * (current.items.length - 1) + item.y) / current.items.length;
    } else lines.push({ y: item.y, items: [item] });
  }
  return lines.map(line => line.items.sort((a, b) => a.x - b.x).map(item => item.text).join(' ').replace(/\s+/gu, ' ').trim()).filter(Boolean);
}

function isDateLikeLine(value) {
  return /^(?:(?:\p{L}{3,12}\.?)\s+)?(?:\d{1,2}[./-])?\d{4}(?:\s*(?:–|—|-|bis|to)\s*(?:(?:(?:\p{L}{3,12}\.?)\s+)?(?:\d{1,2}[./-])?\d{4}|heute|aktuell|gegenwart|present|current|laufend))?$/iu.test(String(value || '').trim());
}

function splitColumns(items, pageWidth) {
  if (items.length < 6) return null;
  const sorted = [...items].sort((a, b) => a.x - b.x);
  const width = Number.isFinite(pageWidth) && pageWidth > 0
    ? pageWidth
    : Math.max(...sorted.map(item => item.x)) - Math.min(...sorted.map(item => item.x));
  const minGap = Math.max(48, width * .12);
  let splitAt = -1;
  let biggestGap = minGap;
  for (let index = 1; index < sorted.length; index += 1) {
    const gap = sorted[index].x - sorted[index - 1].x;
    if (gap > biggestGap && index >= 3 && sorted.length - index >= 3) {
      biggestGap = gap;
      splitAt = index;
    }
  }
  if (splitAt < 0) return null;
  const left = sorted.slice(0, splitAt);
  const right = sorted.slice(splitAt);
  if (left.filter(item => !isDateLikeLine(item.text)).length < 3 || right.filter(item => !isDateLikeLine(item.text)).length < 3) return null;
  return [left, right];
}

function fallbackLines(items) {
  let line = '';
  const lines = [];
  for (const item of items || []) {
    if (!item || typeof item.str !== 'string') continue;
    line += item.str;
    if (item.hasEOL) {
      if (line.trim()) lines.push(line.trim());
      line = '';
    } else line += ' ';
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

/** Reconstruct human reading lines from PDF.js text items, including line endings that PDFs omit. */
export function extractPageText(items, pageWidth = 0) {
  const visibleItems = (Array.isArray(items) ? items : []).filter(item => item && typeof item.str === 'string' && item.str.trim());
  if (visibleItems.length < 2) return fallbackLines(visibleItems).join('\n');
  const positioned = positionedTextItems(visibleItems);
  if (positioned.length !== visibleItems.length) return fallbackLines(visibleItems).join('\n');
  const columns = splitColumns(positioned, pageWidth);
  const text = (columns || [positioned]).map(linesInColumn).map(lines => lines.join('\n')).filter(Boolean).join('\n\n');
  return text || fallbackLines(visibleItems).join('\n');
}
