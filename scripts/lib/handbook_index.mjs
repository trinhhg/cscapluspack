import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderInlineText } from './render_html.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const HANDBOOK_MD_PATH = path.join(ROOT, 'scripts', 'content', 'docs', '02_VI_So_tay_Toan_CSCA.md');

// Explicit mapping from each Day 01..21 to exact CT # formulas used that day
export const DAY_FORMULA_MAP = {
  1: [5],
  2: [1, 2, 3, 4],
  3: [8, 9, 20, 21, 23],
  4: [8, 9, 10, 11, 12, 13, 14],
  5: [6, 7, 15, 16, 17, 20, 21],
  6: [37, 38, 39, 40, 41],
  7: [42, 43, 44, 45, 46, 47, 48, 49],
  8: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
  9: [50, 51, 52, 53, 54, 55, 56, 57, 74, 75, 76, 77, 78, 79, 80, 104],
  10: [70, 78, 79, 82, 83, 101, 102, 103],
  11: [71, 72, 73, 81, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
  12: [5],
  13: [58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 105, 106, 107, 108, 109, 110],
  14: [10, 18, 19, 22, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125],
  15: [1, 3, 6, 7, 8, 9, 24, 26, 38, 42, 43, 48, 53, 70, 79, 93, 94, 111, 115],
  16: [2, 4, 13, 14, 22, 23, 25, 27, 45, 46, 71, 72, 73, 83, 89, 105, 117, 118, 122],
  17: [1, 3, 5, 7, 8, 9, 10, 22, 23, 24, 27, 38, 43, 53, 70, 79, 93, 115, 122],
  18: [5, 23, 38, 47, 48, 53, 61, 65, 70, 81, 83, 93, 94, 97, 115, 120, 122],
  19: [126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 5, 22, 23, 81, 93, 94],
  20: [5, 7, 8, 9, 22, 23, 24, 27, 38, 43, 48, 53, 65, 70, 81, 93, 115, 122, 126],
  21: [5, 8, 9, 23, 38, 45, 53, 79, 93, 115, 122],
};

function parseHandbookFormulas() {
  const md = fs.readFileSync(HANDBOOK_MD_PATH, 'utf8');
  const lines = md.split(/\r?\n/);
  const map = new Map();
  let currentSection = '';
  for (const raw of lines) {
    const line = raw.trim();
    const secMatch = line.match(/^###\s+(Mục\s+[\d.]+:[^·]+)/);
    if (secMatch) {
      currentSection = secMatch[1].replace(/\(`[^`]+`\)/g, '').trim();
      continue;
    }
    const fm = line.match(/^\d+\.\s+\*\*CT\s+#(\d+)\s+—\s+([^*]+?):\*\*\s*(.+)$/);
    if (fm) {
      const id = Number(fm[1]);
      const title = fm[2].trim();
      const bodyMd = fm[3].trim();
      const fullLineMd = `**CT #${id} — ${title}:** ${bodyMd}`;
      map.set(id, {
        id,
        section: currentSection,
        title,
        bodyMd,
        titleHtml: renderInlineText(title),
        bodyHtml: renderInlineText(bodyMd),
        fullHtml: renderInlineText(fullLineMd),
      });
    }
  }
  return map;
}

export const HANDBOOK_FORMULAS = parseHandbookFormulas();

export function getFormulasByIds(ids) {
  const out = [];
  const seen = new Set();
  for (const id of ids || []) {
    if (seen.has(id)) continue;
    const f = HANDBOOK_FORMULAS.get(Number(id));
    if (f) {
      seen.add(id);
      out.push(f);
    }
  }
  return out;
}

export function getFormulasForDay(dayNum, explicitIds = null) {
  return getFormulasByIds(explicitIds || DAY_FORMULA_MAP[dayNum] || []);
}

export function extractFormulaIdsFromText(text) {
  const ids = new Set();
  const str = String(text || '');
  // Match CT #12 or CT #12–#18 or CT #12-#18
  const rangeRe = /CT\s*#(\d+)\s*(?:[–—-]\s*#?(\d+))?/gi;
  let m;
  while ((m = rangeRe.exec(str)) !== null) {
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    if (b >= a && b - a <= 25) {
      for (let k = a; k <= b; k++) {
        if (HANDBOOK_FORMULAS.has(k)) ids.add(k);
      }
    } else if (HANDBOOK_FORMULAS.has(a)) {
      ids.add(a);
    }
  }
  // Also match standalone #10-#18 or #10 & #11 near "Sổ tay"
  const hashRe = /(?:Mục\s+2\.\d+[^.\n]*|#)(\d+)/g;
  // Safer: only parse explicit #N tokens inside lines mentioning Sổ tay 02 or CT
  for (const line of str.split(/\r?\n/)) {
    if (!/Sổ tay|CT\s*#|Mục\s+2\./i.test(line)) continue;
    const subRange = /#(\d+)\s*[–—-]\s*#?(\d+)/g;
    let rm;
    while ((rm = subRange.exec(line)) !== null) {
      const a = Number(rm[1]);
      const b = Number(rm[2]);
      if (b >= a && b - a <= 25) {
        for (let k = a; k <= b; k++) {
          if (HANDBOOK_FORMULAS.has(k)) ids.add(k);
        }
      }
    }
    const single = /#(\d+)/g;
    let sm;
    while ((sm = single.exec(line)) !== null) {
      const k = Number(sm[1]);
      if (HANDBOOK_FORMULAS.has(k)) ids.add(k);
    }
  }
  return [...ids].sort((a, b) => a - b);
}

export function buildSolutionFormulaBlockMd(solutionMd) {
  const ids = extractFormulaIdsFromText(solutionMd);
  if (ids.length === 0) return '';
  const items = getFormulasByIds(ids).slice(0, 24);
  const lines = [
    '',
    `## Công thức Sổ tay 02 Trích Nguyên Văn (${items.length} công thức dùng trong bài)`,
    '> Hiển thị đầy đủ ngay tại đây để bạn đối chiếu lời giải trực tiếp mà không phải mở chéo file Sổ tay 02.',
    '',
    ...items.map((f) => `- **CT #${f.id} — ${f.title}:** ${f.bodyMd}`),
    ''
  ];
  return lines.join('\n');
}
