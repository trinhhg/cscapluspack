/**
 * Full 2D PDF geometry extractor for 45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf.
 * Extracts:
 *   - 8 bilingual exam sources -> scripts/content/bilingual_pdfs/sources/45_01..45_08_*.md
 *   - 8 solution files        -> scripts/content/solutions/Giai_45_01..45_08_*.md
 * Validates 48/48 MCQs, 4 options each, 48/48 answers, and 0 KaTeX parse errors.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as pdfjs from '../../node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import katex from 'katex';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');
const PDF_PATH = path.join(ROOT, 'assets_pdfs', '45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf');
const SRC_DIR = path.join(ROOT, 'scripts', 'content', 'bilingual_pdfs', 'sources');
const SOL_DIR = path.join(ROOT, 'scripts', 'content', 'solutions');

const EXAMS = [
  { n: 1, zh: [9, 13], key: 112, sol: [113, 122] },
  { n: 2, zh: [15, 20], key: 123, sol: [124, 137] },
  { n: 3, zh: [22, 27], key: 138, sol: [139, 152] },
  { n: 4, zh: [29, 34], key: 153, sol: [154, 169] },
  { n: 5, zh: [36, 40], key: 170, sol: [171, 183] },
  { n: 6, zh: [42, 48], key: 184, sol: [185, 197] },
  { n: 7, zh: [50, 55], key: 198, sol: [199, 215] },
  { n: 8, zh: [57, 63], key: 216, sol: [217, 233] },
];

const TOPIC_MAP = [
  { kw: /集合|子集|交集|并集|补集|不等式/, ref: 'Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)' },
  { kw: /奇函数|偶函数|单调|定义域|值域|反函数|指数|对数|幂函数/, ref: 'Bài 04–05 (Ngày 03–04) · Sổ tay 02 (CT #11–#30)' },
  { kw: /sin|cos|tan|周期|三角|弧度/, ref: 'Bài 06–07 (Ngày 05–06) · Sổ tay 02 (CT #31–#48)' },
  { kw: /数列|等差|等比|前\s*\d*\s*项/, ref: 'Bài 08 (Ngày 07) · Sổ tay 02 (CT #49–#60)' },
  { kw: /导数|切线|极值|积分|∫/, ref: 'Bài 09–11 (Ngày 08–10) · Sổ tay 02 (CT #61–#82)' },
  { kw: /直线|斜率|圆|椭圆|双曲线|抛物线|准线|离心率/, ref: 'Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)' },
  { kw: /向量|正方体|三棱锥|球|直线与平面|垂直|平行|复数/, ref: 'Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)' },
  { kw: /概率|方差|平均数|排列|组合|二项式|硬币|骰子|抽/, ref: 'Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)' },
];

function inferRef(stem) {
  for (const t of TOPIC_MAP) {
    if (t.kw.test(stem)) return t.ref;
  }
  return 'Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)';
}

function normalizeMathChars(s) {
  let out = '';
  for (const ch of s) {
    const cp = ch.codePointAt(0);
    if (cp >= 0x1D400 && cp <= 0x1D419) { out += String.fromCharCode(65 + cp - 0x1D400); continue; }
    if (cp >= 0x1D41A && cp <= 0x1D433) { out += String.fromCharCode(97 + cp - 0x1D41A); continue; }
    if (cp >= 0x1D434 && cp <= 0x1D44D) { out += String.fromCharCode(65 + cp - 0x1D434); continue; }
    if (cp >= 0x1D44E && cp <= 0x1D467) { out += String.fromCharCode(97 + cp - 0x1D44E); continue; }
    if (cp >= 0x1D468 && cp <= 0x1D481) { out += String.fromCharCode(65 + cp - 0x1D468); continue; }
    if (cp >= 0x1D482 && cp <= 0x1D49B) { out += String.fromCharCode(97 + cp - 0x1D482); continue; }
    if (cp === 0x210E) { out += 'h'; continue; }
    if (cp === 0x1D70B) { out += 'π'; continue; }
    if (cp === 0x1D703) { out += 'θ'; continue; }
    if (cp === 0x1D6FC) { out += 'α'; continue; }
    if (cp === 0x1D6FD) { out += 'β'; continue; }
    if (cp === 0x1D714) { out += 'ω'; continue; }
    if (cp === 0x1D711) { out += 'φ'; continue; }
    if (cp === 0x1D6E5) { out += 'Δ'; continue; }
    if (cp === 0x1D706) { out += 'λ'; continue; }
    if (cp === 0x1D707) { out += 'μ'; continue; }
    if (cp === 0x1D70E) { out += 'σ'; continue; }
    out += ch;
  }
  return out
    .replace(/([A-Za-z])\u20D7/g, '\\vec{$1}')
    .replace(/\u20D7/g, '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

async function getPageTokens(doc, pageNum) {
  const page = await doc.getPage(pageNum);
  const tc = await page.getTextContent();
  const raw = [];
  for (const it of tc.items) {
    if (!it.str) continue;
    const x = it.transform[4];
    const y = it.transform[5];
    const h = it.height || Math.abs(it.transform[0]) || 12;
    const w = it.width || (it.str.length * h * 0.5);
    if (y > 798 || y < 35) continue;
    if (!it.str.trim()) continue;
    raw.push({ str: normalizeMathChars(it.str), x, y, w, h, x2: x + w });
  }
  return raw;
}

// Reconstruct sub-expression (such as fraction numerator or denominator) preserving inner superscripts/subscripts!
function renderMiniSpan(items) {
  if (!items.length) return '';
  const sorted = [...items].sort((a, b) => a.x - b.x);
  // Base y = lowest/tallest item
  const mainY = sorted.reduce((m, it) => (it.h >= m.h ? it : m), sorted[0]).y;
  let out = '';
  for (const it of sorted) {
    const dy = it.y - mainY;
    const s = it.str.trim();
    if (!s) continue;
    if (it.h <= 7.2 && dy >= 1.5 && out) {
      out += `^{${s}}`;
    } else if (it.h <= 7.2 && dy <= -1.5 && out) {
      out += `_{${s}}`;
    } else {
      out += it.str;
    }
  }
  return out.trim();
}

function renderRowItems(rowY, items) {
  const sorted = [...items].sort((a, b) => a.x - b.x);
  const merged = [];
  for (const it of sorted) {
    const prev = merged[merged.length - 1];
    if (prev && Math.abs(prev.y - it.y) <= 1.2 && it.x - prev.x2 < 1.5 && Math.abs(prev.h - it.h) < 1.5) {
      prev.str += it.str;
      prev.x2 = Math.max(prev.x2, it.x2);
      prev.w = prev.x2 - prev.x;
      continue;
    }
    merged.push({ ...it });
  }

  const tokens = [];
  let i = 0;
  while (i < merged.length) {
    const it = merged[i];
    const dy = it.y - rowY;

    if (/^[∫∑∏]$/.test(it.str.trim())) {
      let limX2 = it.x2 + 24;
      const upper = [];
      const lower = [];
      let j = i + 1;
      while (j < merged.length && merged[j].x <= limX2 && Math.abs(merged[j].y - rowY) > 2.2) {
        if (merged[j].y - rowY > 2.2) upper.push(merged[j]);
        else lower.push(merged[j]);
        limX2 = Math.max(limX2, merged[j].x2 + 4);
        j++;
      }
      if (upper.length || lower.length) {
        const upStr = renderMiniSpan(upper);
        const lowStr = renderMiniSpan(lower);
        const op = it.str.trim() === '∫' ? '\\int' : it.str.trim() === '∑' ? '\\sum' : '\\prod';
        let expr = op;
        if (lowStr) expr += `_{${lowStr}}`;
        if (upStr) expr += `^{${upStr}}`;
        tokens.push({ x: it.x, x2: merged[j - 1].x2, str: expr });
        i = j;
        continue;
      }
    }

    if (dy >= 3.2 || dy <= -2.2) {
      let blockX = it.x;
      let blockX2 = it.x2;
      const block = [it];
      let j = i + 1;
      while (j < merged.length) {
        const nxt = merged[j];
        const ndy = nxt.y - rowY;
        const overlapsX = nxt.x <= blockX2 + 2.5;
        if (Math.abs(ndy) >= 1.8 && overlapsX) {
          block.push(nxt);
          blockX = Math.min(blockX, nxt.x);
          blockX2 = Math.max(blockX2, nxt.x2);
          j++;
        } else {
          break;
        }
      }
      const ups = block.filter((b) => b.y - rowY >= 2.5);
      const downs = block.filter((b) => b.y - rowY <= -1.8);
      if (ups.length && downs.length) {
        const upX0 = Math.min(...ups.map((u) => u.x)), upX1 = Math.max(...ups.map((u) => u.x2));
        const dnX0 = Math.min(...downs.map((d) => d.x)), dnX1 = Math.max(...downs.map((d) => d.x2));
        if (Math.min(upX1, dnX1) - Math.max(upX0, dnX0) > -2) {
          const num = renderMiniSpan(ups);
          const den = renderMiniSpan(downs);
          tokens.push({ x: blockX, x2: blockX2, str: `\\frac{${num}}{${den}}` });
          i = j;
          continue;
        }
      }
    }

    const s = it.str;
    if (it.h <= 9.8 && dy >= 2.4) {
      if (s.trim() === '′' || s.trim() === "'") {
        tokens.push({ x: it.x, x2: it.x2, str: "'", gluePrev: true });
      } else {
        tokens.push({ x: it.x, x2: it.x2, str: `^{${s.trim()}}`, gluePrev: true });
      }
    } else if (it.h <= 9.8 && dy <= -1.8) {
      tokens.push({ x: it.x, x2: it.x2, str: `_{${s.trim()}}`, gluePrev: true });
    } else {
      tokens.push({ x: it.x, x2: it.x2, str: s });
    }
    i++;
  }

  // Track cumulative token joining for consecutive sub/superscripts
  let out = '';
  let prevX2 = null;
  for (const t of tokens) {
    if (prevX2 !== null && !t.gluePrev) {
      const gap = t.x - prevX2;
      if (gap >= 2.1 && !out.endsWith(' ') && !t.str.startsWith(' ')) out += ' ';
    }
    if (t.gluePrev && t.str.startsWith('^{') && /\^\{[^{}]+\}$/.test(out)) {
      out = out.slice(0, -1) + t.str.slice(2);
    } else if (t.gluePrev && t.str.startsWith('_{') && /_\{[^{}]+\}$/.test(out)) {
      out = out.slice(0, -1) + t.str.slice(2);
    } else {
      out += t.str;
    }
    prevX2 = t.x2;
  }
  return out
    .replace(/∫\s*\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '\\int_{$2}^{$1}')
    .replace(/\|\s*\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '\\Big|_{$2}^{$1}')
    .replace(/\^\{([^{}]+)\}\s*\^\{([^{}]+)\}/g, '^{$1$2}')
    .replace(/_\{([^{}]+)\}\s*_\{([^{}]+)\}/g, '_{$1$2}')
    .replace(/\s+/g, ' ')
    .trim();
}

function reconstructPage(items) {
  if (!items.length) return [];
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const anchors = [];
  for (const it of sorted) {
    if (it.h >= 10.2 && !anchors.some((by) => Math.abs(by - it.y) <= 4.5)) anchors.push(it.y);
  }
  for (const it of sorted) {
    if (!anchors.some((by) => Math.abs(by - it.y) <= 10.5)) anchors.push(it.y);
  }
  anchors.sort((a, b) => b - a);
  const rows = anchors.map((y) => ({ y, items: [] }));
  for (const it of sorted) {
    let best = null, bestD = Infinity;
    for (const r of rows) {
      const d = Math.abs(r.y - it.y);
      if (d < bestD) { bestD = d; best = r; }
    }
    if (best && bestD <= 10.5) best.items.push(it);
  }
  return rows.filter((r) => r.items.length).map((r) => renderRowItems(r.y, r.items)).filter(Boolean);
}

// Convert mixed raw equation text into clean LaTeX math segments wrapped in $...$
function formatLatexMath(raw) {
  let s = raw
    .replace(/\u2212/g, '-')
    .replace(/▪/g, '-')
    .replace(/‾/g, '')
    .replace(/%/g, '\\%')
    // Set difference: ℝ\{0}, U\A, U\(P ∪ Q) -> \setminus (before escaping backslashes)
    .replace(/([ℝℤℕℚℂA-Z}\)])\s*\\(?!frac|sqrt|vec|mathbb|int|sum|prod|Big|left|right|begin|end|le|ge|ne|in|notin|cup|cap|subset|varnothing|infty|pi|alpha|beta|theta|varphi|omega|Delta|lambda|sigma|mu|cdot|times|pm|circ|perp|parallel|implies|Rightarrow|iff|sin|cos|tan|cot|log|ln|lim|max|min|overline)/g, '$1 \\setminus ')
    .replace(/([A-Za-z])\|([0-9])/g, '$1 | $2')
    .replace(/√\s*\^\{([^}]+)\}\s*\(([^()]+)\)/g, '\\sqrt[$1]{$2}')
    .replace(/√\s*\^\{([^}]+)\}\s*([0-9A-Za-z]+)/g, '\\sqrt[$1]{$2}')
    .replace(/√\s*\(([^()]+)\)/g, '\\sqrt{$1}')
    .replace(/√([0-9]+|[A-Za-z])/g, '\\sqrt{$1}')
    .replace(/√/g, '\\sqrt')
    .replace(/ℝ/g, '\\mathbb{R}')
    .replace(/ℤ/g, '\\mathbb{Z}')
    .replace(/ℕ/g, '\\mathbb{N}')
    .replace(/ℚ/g, '\\mathbb{Q}')
    .replace(/ℂ/g, '\\mathbb{C}')
    .replace(/∅/g, '\\varnothing ')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/≠/g, '\\ne ')
    .replace(/∞/g, '\\infty ')
    .replace(/∈/g, '\\in ')
    .replace(/∉/g, '\\notin ')
    .replace(/⊆/g, '\\subseteq ')
    .replace(/⊂/g, '\\subset ')
    .replace(/∪/g, '\\cup ')
    .replace(/∩/g, '\\cap ')
    .replace(/⊥/g, '\\perp ')
    .replace(/∥/g, '\\parallel ')
    .replace(/⟹/g, '\\implies ')
    .replace(/⇒/g, '\\Rightarrow ')
    .replace(/⟺/g, '\\iff ')
    .replace(/π/g, '\\pi ')
    .replace(/α/g, '\\alpha ')
    .replace(/β/g, '\\beta ')
    .replace(/θ/g, '\\theta ')
    .replace(/φ/g, '\\varphi ')
    .replace(/ω/g, '\\omega ')
    .replace(/Δ/g, '\\Delta ')
    .replace(/λ/g, '\\lambda ')
    .replace(/σ/g, '\\sigma ')
    .replace(/μ/g, '\\mu ')
    .replace(/⋅/g, '\\cdot ')
    .replace(/×/g, '\\times ')
    .replace(/±/g, '\\pm ')
    .replace(/°/g, '^\\circ ')
    .replace(/\^\{([^{}]+)\}\s*\^\{([^{}]+)\}/g, '^{$1$2}')
    .replace(/_\{([^{}]+)\}\s*_\{([^{}]+)\}/g, '_{$1$2}')
    .replace(/([A-Za-z0-9])\s*(sin|cos|tan|cot|log|ln)\s*([A-Za-z0-9(αβθπφω])/g, '$1 \\$2 $3')
    .replace(/\b(sin|cos|tan|cot|log|ln)([A-Za-zαβθπφω])/g, '\\$1 $2')
    .replace(/\b(sin|cos|tan|cot|log|ln|lim|max|min)\b/g, '\\$1 ')
    .replace(/\\\\(sin|cos|tan|cot|log|ln|lim|max|min)\b/g, '\\$1 ')
    .replace(/\\frac\{1\}\{\\sqrt\s*([A-Za-z])-([0-9]+)\}/g, '\\frac{1}{\\sqrt{$1-$2}}')
    // Escape braces around explicit set notation e.g. \in \{0\}, \setminus \{a,b\} or \{x|...\}
    .replace(/\\setminus\s*\{([^{}]+)\}/g, '\\setminus \\{$1\\}')
    .replace(/\s+/g, ' ')
    .trim();

  // Fix cube/nth roots with extra space
  s = s.replace(/\\sqrt\s*\^\{([^}]+)\}\s*([0-9A-Za-z])/g, '\\sqrt[$1]{$2}');

  s = s.replace(/\{\s*([^,{}]+,\s*x[^;{}]+?)\s+([^,{}]+,\s*x[^;{}]+?)(?:\s*\})/g, (_, r1, r2) => {
    return `\\begin{cases} ${r1} \\\\ ${r2} \\end{cases}`;
  });
  return s;
}

// Heuristic wrapper: wraps non-prose spans containing math commands/operators/symbols into $...$
function wrapInlineMath(text) {
  let s = formatLatexMath(text);
  // First normalize CJK commas inside math-only choices? Keep CJK punctuation outside $...$.
  // Split around CJK / Vietnamese prose runs!
  // Wait: what distinguishes Vietnamese prose words from math like `sin`, `cos`, `dx`, `x`, `ab`?
  // Vietnamese prose has diacritics [À-ỹ] OR lowercase multi-letter non-math words!
  const MATH_FN = new Set(['sin', 'cos', 'tan', 'cot', 'log', 'ln', 'lim', 'max', 'min', 'dx', 'dy', 'dt', 'du', 'dr', 'vec', 'frac', 'sqrt', 'mathbb', 'varnothing', 'infty', 'alpha', 'beta', 'theta', 'varphi', 'omega', 'Delta', 'lambda', 'sigma', 'mu', 'pi', 'cdot', 'times', 'cup', 'cap', 'subset', 'subseteq', 'notin', 'perp', 'parallel', 'implies', 'Rightarrow', 'iff', 'int', 'sum', 'prod', 'le', 'ge', 'ne', 'in', 'pm', 'circ', 'begin', 'end', 'cases', 'text', 'Big']);

  // Tokenize by spaces while preserving CJK boundaries
  s = s.replace(/([\u4e00-\u9fff，。；：、（）！？《》“”【】])/g, ' $1 ');
  const parts = s.split(/\s+/).filter(Boolean);

  function isProseToken(tok) {
    if (/^[\u4e00-\u9fff，。；：、（）！？《》“”【】]+$/.test(tok)) return true;
    if (/[À-ỹ]/.test(tok)) return true;
    // Lowercase multi-letter English/Vietnamese words without digits/math operators/backslash
    if (/^[a-zA-Z]{2,}[.,;:!?]?$/.test(tok)) {
      const bare = tok.replace(/[.,;:!?]$/, '');
      if (MATH_FN.has(bare)) return false;
      if (/^(ax|bx|cx|mx|px|ab|ac|bc|dx|dt|dy|sinx|cosx|tanx|lnx)$/.test(bare)) return false;
      // Pairs of upper vars like AB, BC, AC, SA, ABC, AM, GM etc: keep math ONLY if uppercase!
      if (/^[A-Z]{2,3}$/.test(bare) && !['VA', 'LA', 'CO', 'MA', 'SAU', 'KHI', 'CHO', 'TIM', 'GIA'].includes(bare)) return false;
      // Regular prose words (vì, với, là, nếu, thì, vậy, nghiệm, giá, trị, hàm, hoặc...)
      return true;
    }
    if (/^—$|^:$|^;$|^\.$|^,$/.test(tok)) return true;
    return false;
  }

  function hasMathSignal(buf) {
    const joined = buf.join(' ');
    return /[=<>+\-*/^_{}|\\()\[\]]/.test(joined) || /\d/.test(joined) || /^[A-Za-z]$/.test(joined.trim()) || /^[A-Z]{2,3}$/.test(joined.trim());
  }

  let res = '';
  let mathBuf = [];
  const flushMath = () => {
    if (!mathBuf.length) return;
    let m = mathBuf.join(' ')
      .replace(/\\(frac|sqrt|vec|mathbb)\s+/g, '\\$1')
      .replace(/([_^])\s+/g, '$1')
      .replace(/\s+([,.)\]])/g, '$1')
      .replace(/([(\[])\s+/g, '$1')
      .trim();
    // Strip trailing punctuation into prose if outside parens
    let trail = '';
    if (/[.,;:!?]$/.test(m)) {
      trail = m.slice(-1);
      m = m.slice(0, -1).trim();
    }
    if (!m) { res += trail; mathBuf = []; return; }
    // Normalize consecutive sub/sup before brace balancing
    m = m
      .replace(/\^\{([^{}]+)\}\s*\^\{([^{}]+)\}/g, '^{$1$2}')
      .replace(/_\{([^{}]+)\}\s*_\{([^{}]+)\}/g, '_{$1$2}');
    // Convert set-notation braces `{...}` (not following `^`, `_`, `\cmd`, or `}` as 2nd \frac arg) to `\{...\}`
    {
      const braceKind = [];
      let outBrace = '';
      for (let k = 0; k < m.length; k++) {
        const ch = m[k];
        if (ch === '{' && m[k - 1] !== '\\') {
          const before = outBrace;
          const isTexArg = /(?:^|[A-Za-z])[_^]$|\\(?:frac|sqrt|vec|mathbb|overline|text|begin|end|Big)$/.test(before) ||
            /\\frac\{[^{}]+\}$/.test(before);
          braceKind.push(isTexArg ? 'arg' : 'set');
          outBrace += isTexArg ? '{' : '\\{';
        } else if (ch === '}' && m[k - 1] !== '\\') {
          const kind = braceKind.pop();
          outBrace += kind === 'arg' ? '}' : '\\}';
        } else {
          outBrace += ch;
        }
      }
      m = outBrace;
    }
    // Walk braces to detect any still-unmatched TeX braces
    const stack = [];
    const unmatchedClose = new Set();
    for (let k = 0; k < m.length; k++) {
      if (m[k] === '{' && m[k - 1] !== '\\') stack.push(k);
      else if (m[k] === '}' && m[k - 1] !== '\\') {
        if (stack.length) stack.pop();
        else unmatchedClose.add(k);
      }
    }
    if (stack.length || unmatchedClose.size) {
      const unmatchedOpen = new Set(stack);
      let rebuilt = '';
      for (let k = 0; k < m.length; k++) {
        if (unmatchedOpen.has(k) || unmatchedClose.has(k)) rebuilt += '\\' + m[k];
        else rebuilt += m[k];
      }
      m = rebuilt;
    }
    try {
      katex.renderToString(m, { throwOnError: true, strict: false });
    } catch {
      // Fallback: strip stray outer braces on prose fragments like `sinh}` or `BR)`
      m = m.replace(/\\?\{|\\?\}/g, (ch, idx) => (idx === 0 || idx === m.length - 1 ? '' : ch));
    }
    if (hasMathSignal([m])) {
      res += (res && !/[\u4e00-\u9fff，。；：、（）\s]$/.test(res) ? ' ' : '') + `$${m}$` + trail;
    } else {
      res += (res ? ' ' : '') + m + trail;
    }
    mathBuf = [];
  };

  for (const tok of parts) {
    if (isProseToken(tok)) {
      flushMath();
      const noSpaceBefore = /^[\u4e00-\u9fff，。；：、（）！？.,;:!?]$/.test(tok);
      const prevWasCjk = /[\u4e00-\u9fff，。；：、（）！？]$/.test(res);
      if (!res || noSpaceBefore || (prevWasCjk && /^[\u4e00-\u9fff]/.test(tok))) {
        res += tok;
      } else {
        res += ' ' + tok;
      }
    } else {
      mathBuf.push(tok);
    }
  }
  flushMath();
  return res
    .replace(/（\s*）/g, '（ ）')
    .replace(/\(\s*\)/g, '( )')
    .replace(/\s+([，。；：、])/g, '$1')
    .trim();
}

// Parse answer table (48 Q -> A/B/C/D)
function parseAnswerKey(lines) {
  const joined = lines.join(' ');
  // Find all numbers and letters sequentially
  const answers = {};
  for (let i = 0; i < lines.length - 1; i++) {
    const nums = lines[i].match(/\b(\d{1,2})\b/g);
    const lets = lines[i + 1].match(/\b([A-D])\b/g);
    if (nums && lets && nums.length === lets.length && nums.every((n) => +n >= 1 && +n <= 48)) {
      for (let k = 0; k < nums.length; k++) {
        answers[+nums[k]] = lets[k];
      }
    }
  }
  return answers;
}

// Parse questions 1..48 from ZH pages
function parseExamQuestions(lines) {
  const blocks = [];
  let curSection = '';
  let cur = null;
  let pendingPiecewiseTop = '';
  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    if (/TUYỂN TẬP CÂU HỎI/i.test(rawLine)) break;
    if (/^[一二三四]、/.test(rawLine)) {
      curSection = rawLine;
      continue;
    }
    // Check if an upper piecewise branch sits right before next N. line containing `= {`
    const nxt = lines[idx + 1] || '';
    if (!/^[A-D]\./.test(rawLine) && /^[^,]+,\s*x\s*[≥≤<>]/.test(rawLine) && /^\d{1,2}\.\s*.*=\s*\{/.test(nxt)) {
      pendingPiecewiseTop = rawLine.trim();
      continue;
    }
    const qm = rawLine.match(/^(\d{1,2})\.\s*(.*)$/);
    if (qm && +qm[1] >= 1 && +qm[1] <= 48 && (!cur || +qm[1] === cur.qNum + 1 || blocks.length === 0)) {
      if (cur) blocks.push(cur);
      let firstLine = qm[2];
      // Also handle piecewise branch attached right after `D.` on previous line!
      if (cur && cur.rawLines.length && pendingPiecewiseTop === '') {
        const lastIdx = cur.rawLines.length - 1;
        const mTail = cur.rawLines[lastIdx].match(/^(.*\S)\s+([^A-D][^,]*,\s*x\s*[≥≤<>].*)$/);
        if (mTail && /^\d{1,2}\.\s*.*=\s*\{/.test(rawLine)) {
          cur.rawLines[lastIdx] = mTail[1];
          pendingPiecewiseTop = mTail[2];
        }
      }
      if (pendingPiecewiseTop && /= *\{(?:_\{[^}]*\})?/.test(firstLine) && lines[idx + 1] && /,\s*x\s*[≥≤<>]/.test(lines[idx + 1])) {
        const branch2 = lines[idx + 1].trim().replace(/^_{2}/, '').replace(/^x\s*,/, 'x^{2},');
        firstLine = firstLine.replace(/=\s*\{(?:_\{[^}]*\})?/, `= \\begin{cases} ${pendingPiecewiseTop} \\\\ ${branch2} \\end{cases}`);
        idx++;
        pendingPiecewiseTop = '';
      }
      cur = { qNum: +qm[1], section: curSection, rawLines: [firstLine] };
      continue;
    }
    if (cur) cur.rawLines.push(rawLine);
  }
  if (cur) blocks.push(cur);

  return blocks.map((b) => {
    const combined = b.rawLines.join(' ').replace(/\s+/g, ' ').trim();
    // Split stem and A. B. C. D. options carefully
    // Options always follow A. ... B. ... C. ... D. ...
    const optMatch = combined.match(/^(.*?)(?:\s|^)A\.\s*(.*?)\s+B\.\s*(.*?)\s+C\.\s*(.*?)\s+D\.\s*(.*)$/);
    if (optMatch) {
      return {
        qNum: b.qNum,
        section: b.section,
        stem: optMatch[1].trim(),
        options: {
          A: optMatch[2].trim(),
          B: optMatch[3].trim(),
          C: optMatch[4].trim(),
          D: optMatch[5].trim(),
        },
      };
    }
    return { qNum: b.qNum, section: b.section, stem: combined, options: null };
  });
}

// Parse detailed Vietnamese solutions 1..48 from solution pages
function parseSolutions(lines) {
  const blocks = [];
  let cur = null;
  for (const rawLine of lines) {
    if (/^(I|II|III|IV)\.\s/.test(rawLine)) continue;
    const qm = rawLine.match(/^(\d{1,2})\.\s+(.*)$/);
    if (qm && +qm[1] >= 1 && +qm[1] <= 48 && (!cur || +qm[1] === cur.qNum + 1 || (+qm[1] === 1 && !blocks.length))) {
      if (cur) blocks.push(cur);
      cur = { qNum: +qm[1], lines: [qm[2]] };
      continue;
    }
    if (cur) cur.lines.push(rawLine);
  }
  if (cur) blocks.push(cur);

  return blocks.map((b) => {
    const full = b.lines.join('\n');
    const ansIdx = full.search(/❖\s*Đáp án:/);
    const solIdx = full.search(/❖\s*Lời giải:/);
    const viStem = (solIdx >= 0 ? full.slice(0, solIdx) : full.slice(0, ansIdx >= 0 ? ansIdx : undefined)).replace(/\s*\n\s*/g, ' ').trim();
    const solRaw = solIdx >= 0 ? full.slice(solIdx, ansIdx > solIdx ? ansIdx : undefined) : '';
    const solBody = solRaw.replace(/^❖\s*Lời giải:\s*/, '').trim();
    const ansLine = ansIdx >= 0 ? full.slice(ansIdx).replace(/^❖\s*Đáp án:\s*/, '').trim() : '';
    const letterM = ansLine.match(/^([A-D])\b/);
    return {
      qNum: b.qNum,
      viStem,
      solLines: solBody.split('\n').map((l) => l.trim()).filter(Boolean),
      ansLine,
      ansLetter: letterM ? letterM[1] : null,
    };
  });
}

// Render & test every $...$ in a markdown string using KaTeX
function countKatexErrors(text, ctxLabel = '') {
  let errs = 0;
  const re = /\$([^$]+)\$/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    try {
      katex.renderToString(m[1], { throwOnError: true, strict: false });
    } catch (e) {
      if (ctxLabel) console.log(`  [KaTeX ERR ${ctxLabel}] ${e.message} :: ${m[1]}`);
      errs++;
    }
  }
  return errs;
}

const rawBytes = new Uint8Array(fs.readFileSync(PDF_PATH));
const doc = await pdfjs.getDocument({ data: rawBytes, verbosity: 0 }).promise;

let totalKatexErr = 0;
let totalMissingOpts = 0;

for (const ex of EXAMS) {
  const zhLines = [];
  for (let p = ex.zh[0]; p <= ex.zh[1]; p++) zhLines.push(...reconstructPage(await getPageTokens(doc, p)));
  const keyLines = reconstructPage(await getPageTokens(doc, ex.key));
  const solLines = [];
  for (let p = ex.sol[0]; p <= ex.sol[1]; p++) solLines.push(...reconstructPage(await getPageTokens(doc, p)));

  const keyAns = parseAnswerKey(keyLines);
  const questions = parseExamQuestions(zhLines);
  const solutions = parseSolutions(solLines);

  const solByNum = new Map(solutions.map((s) => [s.qNum, s]));
  // Fill missing keys from solution letters if any
  for (const s of solutions) {
    if (!keyAns[s.qNum] && s.ansLetter) keyAns[s.qNum] = s.ansLetter;
  }

  const numStr = String(ex.n).padStart(2, '0');
  const srcName = `45_${numStr}_ZH_VI_Bo_08_De_So_${numStr}.md`;
  const solName = `Giai_45_${numStr}_Bo_08_De_So_${numStr}.md`;

  const srcOut = [];
  srcOut.push(`# CSCA 数学模拟试卷 ${ex.n}（48题完整版）· Bộ 08 Đề Tự Luyện — Đề Số ${numStr} (ZH – VI)`);
  srcOut.push('');
  srcOut.push(`> **Chế bản sạch chuẩn KaTeX** từ \`45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf\` (**Đề ${numStr} · 48 câu · 60 phút · Không máy tính**). Đáp án & Hướng dẫn giải chi tiết xem tại **\`${solName}\`**.`);
  srcOut.push('');
  srcOut.push('---');
  srcOut.push('');
  srcOut.push('## 48道单项选择题 · 48 Câu Trắc Nghiệm');
  srcOut.push('');

  let lastSec = '';
  let kErrSrc = 0;
  let kErrSol = 0;
  let missOpt = 0;

  for (const q of questions) {
    if (q.section && q.section !== lastSec) {
      lastSec = q.section;
      srcOut.push(`### ${q.section}`);
      srcOut.push('');
    }
    const cleanStem = wrapInlineMath(q.stem);
    kErrSrc += countKatexErrors(cleanStem, `${numStr}-Q${q.qNum}-stem`);
    srcOut.push(`${q.qNum}. ${cleanStem}  `);
    if (q.options) {
      const optA = wrapInlineMath(q.options.A);
      const optB = wrapInlineMath(q.options.B);
      const optC = wrapInlineMath(q.options.C);
      const optD = wrapInlineMath(q.options.D);
      kErrSrc += countKatexErrors(optA + optB + optC + optD, `${numStr}-Q${q.qNum}-opts`);
      srcOut.push(`   **A.** ${optA} &emsp; **B.** ${optB} &emsp; **C.** ${optC} &emsp; **D.** ${optD}`);
    } else {
      missOpt++;
      console.log(`  [MISS OPT ${numStr}-Q${q.qNum}] ${q.stem.slice(0, 90)}`);
      srcOut.push(`   *(Xem đủ 4 phương án A/B/C/D trong PDF gốc File 45 — Đề ${numStr})*`);
    }
  }

  fs.writeFileSync(path.join(SRC_DIR, srcName), srcOut.join('\n') + '\n', 'utf8');

  // Build quick answer table (4 columns x 12 rows = 48 questions)
  const solOut = [];
  solOut.push(`# Hướng dẫn giải chi tiết — Bộ 08 Đề Tự Luyện CSCA: Đề Số ${numStr} (48 câu)`);
  solOut.push('');
  solOut.push(`> Dùng cho **Đề ${numStr}** trong \`45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf\` và bản chế bản sạch \`45_${numStr}_ZH_VI_Bo_08_De_So_${numStr}.pdf\`.`);
  solOut.push('');
  solOut.push('## Bảng đáp án nhanh');
  solOut.push('');
  solOut.push('| Câu | ĐA | Câu | ĐA | Câu | ĐA | Câu | ĐA |');
  solOut.push('| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |');
  for (let r = 1; r <= 12; r++) {
    const c1 = r, c2 = r + 12, c3 = r + 24, c4 = r + 36;
    solOut.push(`| ${c1} | **${keyAns[c1] || '?'}** | ${c2} | **${keyAns[c2] || '?'}** | ${c3} | **${keyAns[c3] || '?'}** | ${c4} | **${keyAns[c4] || '?'}** |`);
  }
  solOut.push('');
  solOut.push('---');
  solOut.push('');
  solOut.push('## Hướng dẫn giải chi tiết từng câu');
  solOut.push('');

  for (let qn = 1; qn <= 48; qn++) {
    const q = questions.find((x) => x.qNum === qn);
    const s = solByNum.get(qn);
    const ans = keyAns[qn] || s?.ansLetter || '?';
    solOut.push(`### Câu ${qn}`);
    solOut.push(`- **1. Đáp án đúng:** **${ans}**${s?.ansLine ? ` (${wrapInlineMath(s.ansLine.replace(/^[A-D]\.\s*/, ''))})` : ''}`);
    if (s?.viStem) {
      const vi = wrapInlineMath(s.viStem);
      kErrSol += countKatexErrors(vi, `${numStr}-Sol${qn}-vi`);
      solOut.push(`- **2. Dịch đề Việt chuẩn:** ${vi}`);
    }
    solOut.push(`- **3. Công thức & Tham chiếu:** ${inferRef(q?.stem || '')}`);
    const bodyText = s?.solLines?.length
      ? s.solLines.map((l) => wrapInlineMath(l)).join('\n  ')
      : `Đối chiếu đáp án chuẩn **${ans}** theo bảng đáp án chính thức Đề ${numStr}.`;
    kErrSol += countKatexErrors(bodyText, `${numStr}-Sol${qn}-body`);
    solOut.push(`- **4. Hướng dẫn giải chi tiết:**\n  ${bodyText}`);
    solOut.push('');
  }

  fs.writeFileSync(path.join(SOL_DIR, solName), solOut.join('\n'), 'utf8');

  totalKatexErr += kErrSrc + kErrSol;
  totalMissingOpts += missOpt;
  const keyCount = Object.keys(keyAns).length;
  console.log(`Exam ${numStr}: Qs=${questions.length}/48, Keys=${keyCount}/48, Sols=${solutions.length}/48, MissOpts=${missOpt}, KaTeX_Err(src=${kErrSrc}, sol=${kErrSol})`);
}

console.log(`\nTOTAL across 8 exams (384 Qs): MissOpts=${totalMissingOpts}, KaTeX_Err=${totalKatexErr}`);
