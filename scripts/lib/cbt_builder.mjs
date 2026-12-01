import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderInlineText, renderMathMarkdown } from './render_html.mjs';
import { RETYPESET_SOURCES } from '../content/bilingual_pdfs/gen_retypeset_1.mjs';
import { extractFormulaIdsFromText } from './handbook_index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const SRC_DIR = path.join(ROOT, 'scripts', 'content', 'bilingual_pdfs', 'sources');
const SOL_DIR = path.join(ROOT, 'scripts', 'content', 'solutions');
const CP_DIR = path.join(ROOT, 'scripts', 'content', 'checkpoints');
const VOCAB_RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'vocab_data.json'), 'utf8'));
// Sort longest Chinese term first so multi-character terms match before substrings
const VOCAB_LOOKUP = [...VOCAB_RAW]
  .filter((v) => v && v.zh && /[\u4e00-\u9fff]/.test(v.zh))
  .sort((a, b) => b.zh.length - a.zh.length);

function extractVocabHints(rawText) {
  if (!rawText || !/[\u4e00-\u9fff]/.test(rawText)) return [];
  const hits = [];
  const seen = new Set();
  for (const v of VOCAB_LOOKUP) {
    if (seen.has(v.zh)) continue;
    // Skip very common 1-char structural words unless distinct
    if (v.zh.length === 1 && !/^[和差积商圆球根集线角面]$/.test(v.zh)) continue;
    if (rawText.includes(v.zh)) {
      seen.add(v.zh);
      hits.push({ zh: v.zh, py: v.pinyin || '', vi: v.vi || '' });
      if (hits.length >= 10) break;
    }
  }
  return hits;
}

function makeSlug(raw) {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

// Maps file num -> compiled markdown question source filename or retypeset key
const NUM_TO_MD_SOURCE = {
  '03B': { type: 'file', file: '03B_ZH_VI_Tap_hop_Ly_thuyet_va_24_cau.md', timeMin: 40 },
  '04': { type: 'retypeset', key: '04', timeMin: 40 },
  '06': { type: 'retypeset', key: '06', timeMin: 50 },
  '08': { type: 'retypeset', key: '08', timeMin: 50 },
  '09B': { type: 'file', file: '09_ZH_VI_Tinh_don_dieu_49_cau.md', timeMin: 50 },
  '10B': { type: 'file', file: '10_ZH_VI_Tap_xac_dinh_va_Tap_gia_tri_50_cau.md', timeMin: 50 },
  '11B': { type: 'file', file: '11_12_ZH_VI_Ham_so_mu_va_Logarit_60_cau.md', timeMin: 60 },
  '13B': { type: 'file', file: '13_ZH_VI_Ham_so_mu_va_Luy_thua_50_cau.md', timeMin: 50 },
  '15B': { type: 'file', file: '15_ZH_VI_Gia_tri_luong_giac_14_cau.md', timeMin: 20 },
  '16B': { type: 'file', file: '16_ZH_VI_Ham_so_va_PT_luong_giac_72_cau.md', timeMin: 65 },
  '21B': { type: 'file', file: '21_ZH_VI_Day_so_CSC_CSN_92_cau.md', timeMin: 75 },
  '22B': { type: 'file', file: '22_ZH_VI_Phuong_trinh_duong_thang_Core.md', timeMin: 30 },
  '25': { type: 'retypeset', key: '25', timeMin: 45 },
  '26B': { type: 'file', file: '26_27_ZH_VI_Ba_duong_Conic_102_cau.md', timeMin: 80 },
  '29': { type: 'retypeset', key: '29', timeMin: 45 },
  '30B': { type: 'file', file: '30_ZH_VI_XSTK_Ly_thuyet_va_7_cau.md', timeMin: 15 },
  '31B': { type: 'file', file: '31_ZH_VI_Weekly_Drills_85_cau.md', timeMin: 75 },
  '32B': { type: 'file', file: '32_33_ZH_VI_On_tap_tong_hop_CSCA.md', timeMin: 60 },
  '34B': { type: 'file', file: '34_ZH_VI_XSTK_Giai_tich_So_phuc_58_cau.md', timeMin: 60 },
  '35B': { type: 'file', file: '35_ZH_VI_De_thi_mau_CSCA_So_01_48_cau.md', timeMin: 60 },
  '37B': { type: 'file', file: '37_ZH_VI_De_thi_mau_CSCA_So_02_48_cau.md', timeMin: 60 },
  '39_PART4': { type: 'part4_47', file: '47_ZH_Tuyen_tap_De_thi_thu_Tong_hop.md', timeMin: 60 },
  '41B': { type: 'file', file: '41_ZH_VI_De_thi_thu_CSCA_So_03_47_cau.md', timeMin: 60 },
  '42B': { type: 'file', file: '42_ZH_VI_Bo_03_De_Mock_CSCA_144_cau.md', timeMin: 180 },
  '46B': { type: 'file', file: '46_ZH_VI_De_thi_thu_CSCA_So_03_48_cau.md', timeMin: 60 },
  '47': { type: 'file', file: '47_ZH_Tuyen_tap_De_thi_thu_Tong_hop.md', timeMin: 180 },
  '49': { type: 'file', file: '49_Dec2025_Real_Exam_va_Syllabus.md', timeMin: 60 },
  '50B': { type: 'file', file: '50_ZH_VI_De_thi_that_03_2026_48_cau.md', timeMin: 60 },
  '45_01': { type: 'file', file: '45_01_ZH_VI_Bo_08_De_So_01.md', timeMin: 60 },
  '45_02': { type: 'file', file: '45_02_ZH_VI_Bo_08_De_So_02.md', timeMin: 60 },
  '45_03': { type: 'file', file: '45_03_ZH_VI_Bo_08_De_So_03.md', timeMin: 60 },
  '45_04': { type: 'file', file: '45_04_ZH_VI_Bo_08_De_So_04.md', timeMin: 60 },
  '45_05': { type: 'file', file: '45_05_ZH_VI_Bo_08_De_So_05.md', timeMin: 60 },
  '45_06': { type: 'file', file: '45_06_ZH_VI_Bo_08_De_So_06.md', timeMin: 60 },
  '45_07': { type: 'file', file: '45_07_ZH_VI_Bo_08_De_So_07.md', timeMin: 60 },
  '45_08': { type: 'file', file: '45_08_ZH_VI_Bo_08_De_So_08.md', timeMin: 60 },
};

// Extract A/B/C/D options from a question block safely
function extractOptions(blockText) {
  const cleaned = blockText.replace(/&emsp;|&ensp;/g, '  ');
  const tryParse = (letters) => {
    const findOptStart = (txt, letter, fromIdx) => {
      const sub = txt.slice(fromIdx);
      const re = new RegExp(`(?:^|\\s)(?:\\*\\*)?${letter}\\.(?:\\*\\*)?\\s*`);
      const m = re.exec(sub);
      return m ? fromIdx + m.index + m[0].indexOf(letter) : -1;
    };
    const iA = findOptStart(cleaned, letters[0], 0);
    if (iA < 0) return null;
    const iB = findOptStart(cleaned, letters[1], iA + 2);
    const iC = iB >= 0 ? findOptStart(cleaned, letters[2], iB + 2) : -1;
    const iD = iC >= 0 ? findOptStart(cleaned, letters[3], iC + 2) : -1;
    if (iB < 0 || iC < 0 || iD < 0) return null;

    const trimOpt = (s) => s.replace(/^\*?\*?[A-Da-d]\.\*?\*?\s*/, '').replace(/\s*\*\*$/, '').trim();
    const stemPart = cleaned.slice(0, iA).replace(/^\s*\*\*\s*$/, '').trim();
    const optA = trimOpt(cleaned.slice(iA, iB));
    const optB = trimOpt(cleaned.slice(iB, iC));
    const optC = trimOpt(cleaned.slice(iC, iD));
    const optD = trimOpt(cleaned.slice(iD));
    if (!optA || !optB || !optC || !optD) return null;
    return {
      stemMd: stemPart.replace(/\*\*$/, '').trim(),
      options: [
        { key: 'A', html: renderInlineText(optA) },
        { key: 'B', html: renderInlineText(optB) },
        { key: 'C', html: renderInlineText(optC) },
        { key: 'D', html: renderInlineText(optD) },
      ]
    };
  };
  return tryParse(['A', 'B', 'C', 'D']) || tryParse(['a', 'b', 'c', 'd']);
}

function parseQuestionsFromMarkdown(mdText, options = {}) {
  const { stopBeforeHeading = null, skipBeforeHeading = null } = options;
  const lines = mdText.split(/\r?\n/);
  let started = !skipBeforeHeading;
  let currentSec = '';
  const items = [];
  let cur = null;

  const flushCur = () => {
    if (!cur) return;
    const rawBody = cur.lines.join('\n').trim();
    // Ignore non-question items (e.g., theory numbered lists in 04/08/30 before exercises start)
    const parsedOpts = extractOptions(rawBody);
    const stemMd = parsedOpts ? parsedOpts.stemMd : rawBody;
    const stemLines = stemMd.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const stemHtml = stemLines.length <= 1
      ? renderInlineText(stemLines[0] || '')
      : stemLines.map((l) => `<div class="cbt-stem-line">${renderInlineText(l)}</div>`).join('');
    items.push({
      seq: items.length + 1,
      qNum: cur.qNum,
      section: cur.section,
      type: parsedOpts ? 'mcq' : 'essay',
      stemHtml,
      options: parsedOpts ? parsedOpts.options : [],
      vocabHints: extractVocabHints(rawBody),
    });
    cur = null;
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (skipBeforeHeading && !started) {
      if (skipBeforeHeading.test(trimmed)) started = true;
      else continue;
    }
    if (stopBeforeHeading && stopBeforeHeading.test(trimmed)) {
      flushCur();
      break;
    }
    const hm = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      flushCur();
      currentSec = hm[2].replace(/\*/g, '').trim();
      continue;
    }
    // Skip reference answer section if already appended in source
    if (/^参考答案|Bảng đáp án/i.test(currentSec)) {
      continue;
    }
    const qm = raw.match(/^\s*(\d+)\.\s+(.+)$/);
    if (qm && !/^\s{2,}/.test(raw)) {
      flushCur();
      cur = { qNum: Number(qm[1]), section: currentSec, lines: [qm[2].trim()] };
    } else if (cur && trimmed && !/^---$/.test(trimmed)) {
      cur.lines.push(trimmed);
    }
  }
  flushCur();
  return items;
}

// Extract answer key + per-question 4-layer explanation from solution markdown
function parseSolutionData(solFile) {
  if (!solFile) return { quickAnswers: [], detailed: [] };
  const p = path.join(SOL_DIR, solFile);
  if (!fs.existsSync(p)) return { quickAnswers: [], detailed: [] };
  const txt = fs.readFileSync(p, 'utf8');
  const lines = txt.split(/\r?\n/);

  // 1. Parse quick answer keys in tables (ordered sequence)
  const quickAnswers = [];
  for (const line of lines) {
    const t = line.trim();
    if (!t.startsWith('|')) continue;
    // Pattern A: compact pairs like 1-D, 2-B, 3-A (used in 16, 26_27, 31, 32_33, 34, 42...)
    const compactMatches = [...t.matchAll(/(\d+)\s*-\s*([A-Da-d])\*?(?:\s*\/\s*[A-Da-d])?/g)];
    if (compactMatches.length >= 2) {
      for (const m of compactMatches) {
        quickAnswers.push({ qNum: Number(m[1]), ans: m[2].toUpperCase() });
      }
      continue;
    }
    // Pattern B: tabular rows like | 1 | **D** | 11 | **C** | or | 1 | [2,3] | **D** | **D** | **D** |
    const cells = t.slice(1, -1).split('|').map((c) => c.trim());
    if (cells.length >= 2 && cells.every((c) => !/^:?-{1,}:?$/.test(c))) {
      for (let i = 0; i < cells.length - 1; i++) {
        if (/^\d+$/.test(cells[i])) {
          const next = cells[i + 1];
          const am = next.match(/^\*{0,2}([A-D])(?:\s*\/\s*[A-D])?\*{0,3}(?:\s|\(|$)/i);
          if (am) {
            quickAnswers.push({ qNum: Number(cells[i]), ans: am[1].toUpperCase() });
          } else if (cells.length >= 5 && (i === 0 || (cells.length >= 10 && i === 5))) {
            // Special 5-col / 10-col comparison table in Giai_38_40_43_49_51
            const colAns = (cells[i + 2] || '').match(/\*\*([A-D])\*\*/i);
            if (colAns) quickAnswers.push({ qNum: Number(cells[i]), ans: colAns[1].toUpperCase() });
          }
        }
      }
    }
  }
  const uniqueQ = new Set(quickAnswers.map((q) => q.qNum));
  if (quickAnswers.length > 1 && uniqueQ.size === quickAnswers.length) {
    quickAnswers.sort((a, b) => a.qNum - b.qNum);
  }

  // 2. Parse detailed 4-layer question explanations sequentially
  const detailed = [];
  let cur = null;
  const pushCur = () => {
    if (!cur) return;
    const body = cur.lines.join('\n').trim();
    let ans = '';
    const am =
      body.match(/\*\*1\.\s*Đáp án đúng:\*\*\s*\*\*([A-D])\*\*/i) ||
      body.match(/\*\*Đáp án đúng:\*\*\s*\*\*([A-Da-d])\*\*/i) ||
      body.match(/Đáp án:\s*\*\*([A-D])\*\*/i);
    if (am) ans = am[1].toUpperCase();
    const formulaIds = extractFormulaIdsFromText(body);
    detailed.push({
      qNum: cur.qNum,
      ans,
      formulaIds,
      html: renderMathMarkdown(body),
    });
    cur = null;
  };

  for (const raw of lines) {
    const t = raw.trim();
    const hMatch =
      t.match(/^###\s*(?:Bài\s+\d+\s*[—-]\s*Câu|Basic|Advanced|Câu|\d+\.Q|Q)\s*(\d+)/i) ||
      (t.startsWith('### ') && !/Bảng đáp án|Phần|Nhóm|Dạng|Week|Mock|Sets|Functions|Trig|Sequences/i.test(t) && t.match(/(\d+)/));
    if (hMatch) {
      pushCur();
      cur = { qNum: Number(hMatch[1]), lines: [] };
      continue;
    }
    const inlineItem = t.match(/^(\d+)\.\s+\*\*ĐA:\s*([A-D])/i);
    if (inlineItem) {
      pushCur();
      cur = { qNum: Number(inlineItem[1]), lines: [t] };
      pushCur();
      continue;
    }
    if (/^##\s+/.test(t)) {
      pushCur();
      continue;
    }
    if (cur && t) cur.lines.push(t);
  }
  pushCur();

  return { quickAnswers, detailed };
}

function buildCheckpointSet(cpFile, dayNum) {
  const md = fs.readFileSync(path.join(CP_DIR, cpFile), 'utf8');
  const title = (md.match(/^#\s+(.+)$/m) || [])[1] || cpFile;
  const questions = parseQuestionsFromMarkdown(md, {
    skipBeforeHeading: /^##\s+Phần A/i,
    stopBeforeHeading: /^##\s+Phần B/i,
  });

  // Parse Phần B quick row + numbered explanations
  const partBIdx = md.search(/^##\s+Phần B/im);
  const partB = partBIdx >= 0 ? md.slice(partBIdx) : '';
  const ansMap = new Map();
  const expMap = new Map();

  for (const line of partB.split(/\r?\n/)) {
    const t = line.trim();
    if (t.startsWith('|') && /\*\*(?:Đáp án|ĐA)\*\*/i.test(t)) {
      const cells = t.slice(1, -1).split('|').map((c) => c.trim()).slice(1);
      cells.forEach((c, idx) => {
        const am = c.match(/\*\*([A-D])\*\*/i);
        if (am) ansMap.set(idx + 1, am[1].toUpperCase());
      });
    }
    const em = t.match(/^(?:[-*]\s+)?(?:\*\*(\d+)\s*\(([A-D])\):\*\*|(\d+)\.\s+\*\*([A-D]):\*\*)\s*(.+)$/i);
    if (em) {
      const qn = Number(em[1] || em[3]);
      const ans = (em[2] || em[4]).toUpperCase();
      if (!ansMap.has(qn)) ansMap.set(qn, ans);
      expMap.set(qn, renderInlineText(em[5].trim()));
    }
  }

  return {
    id: `CP_${dayNum}`,
    day: dayNum,
    mode: 'full',
    title,
    timeMin: questions.length >= 15 ? 22 : 15,
    questions: questions.map((q) => ({
      ...q,
      answer: ansMap.get(q.qNum) || '',
      explainHtml: expMap.get(q.qNum) || '',
      formulaIds: [],
    })),
  };
}

// Trim preamble theory items when a source begins with numbered theory rules before questions
function filterExerciseItems(num, items) {
  const dropTheory = (it) => !/TÓM TẮT|核心概念|核心知识|核心理论|Lý thuyết cốt lõi|单调性核心|核心词汇|公式速览|Ghi nhớ|Chú ý tính tay|Phần I:/i.test(it.section);
  if (num === '03B') {
    return items.filter(dropTheory);
  }
  if (num === '04') {
    return items.filter((it) => !/一、核心概念/.test(it.section));
  }
  if (num === '08') {
    return items.filter((it) => !/一、单调性核心/.test(it.section));
  }
  if (['15B', '16B', '21B', '30B'].includes(num)) {
    return items.filter(dropTheory);
  }
  return items;
}

const SIBLING_SOURCE_MAP = {
  '03': '03B',
  '05': '06',
  '07': '08',
  '09': '09B',
  '10': '10B',
  '11': '11B',
  '12': '11B',
  '13': '13B',
  '15': '15B',
  '16': '16B',
  '21': '21B',
  '22': '22B',
  '23': '25',
  '24': '25',
  '26': '26B',
  '27': '26B',
  '28': '29',
  '30': '30B',
  '31': '31B',
  '32': '32B',
  '33': '32B',
  '34': '34B',
  '35': '35B',
  '36': '35B',
  '37': '37B',
  '38': '49',
  '39': '39_PART4',
  '40': '49',
  '41': '41B',
  '42': '42B',
  '43': '49',
  '44': '39_PART4',
  '46': '46B',
  '50': '50B',
  '51': '49',
};

function loadSourceMarkdown(srcSpec) {
  if (srcSpec.type === 'retypeset') return RETYPESET_SOURCES[srcSpec.key];
  const raw = fs.readFileSync(path.join(SRC_DIR, srcSpec.file), 'utf8');
  if (srcSpec.type === 'part4_47') {
    const idx = raw.indexOf('# 第四部分');
    return idx >= 0 ? raw.slice(idx) : raw;
  }
  return raw;
}

export function buildCbtBank(daysData, allRecords) {
  const cbtSets = {};
  const usedSlugs = new Set();
  const assignSlug = (base) => {
    let s = makeSlug(base) || 'bai-thi';
    if (!usedSlugs.has(s)) { usedSlugs.add(s); return s; }
    let i = 2;
    while (usedSlugs.has(`${s}-${i}`)) i++;
    usedSlugs.add(`${s}-${i}`);
    return `${s}-${i}`;
  };

  const solutionCache = new Map();
  const getSol = (sf) => {
    if (!sf) return { quickAnswers: [], detailed: [] };
    if (!solutionCache.has(sf)) solutionCache.set(sf, parseSolutionData(sf));
    return solutionCache.get(sf);
  };

  // Build Checkpoints (zero OMR)
  for (const d of daysData) {
    if (d.checkpointFile) {
      const cpSet = buildCheckpointSet(d.checkpointFile, d.day);
      cpSet.slug = assignSlug(`checkpoint-ngay-${String(d.day).padStart(2, '0')}`);
      cbtSets[cpSet.id] = cpSet;
    }
  }

  // Build Digital File CBT Sets (zero OMR fallback!)
  for (const rec of allRecords) {
    if (!rec.solutionFile) continue;
    const sol = getSol(rec.solutionFile);
    const pairedSourceKey = NUM_TO_MD_SOURCE[rec.num] ? rec.num : (SIBLING_SOURCE_MAP[rec.num] || null);
    const srcSpec = pairedSourceKey ? NUM_TO_MD_SOURCE[pairedSourceKey] : null;
    if (!srcSpec) {
      throw new Error(`No extracted digital CBT source mapped for file #${rec.num} (${rec.cleanName})! OMR mode is disabled.`);
    }

    const mdRaw = loadSourceMarkdown(srcSpec);
    const parsed = filterExerciseItems(pairedSourceKey, parseQuestionsFromMarkdown(mdRaw));
    if (parsed.length === 0) {
      throw new Error(`Parsed 0 CBT questions for file #${rec.num} from source ${pairedSourceKey}`);
    }

    const useSeqQuick = sol.quickAnswers.length >= Math.floor(parsed.length * 0.7);
    const useSeqDet = sol.detailed.length >= Math.floor(parsed.length * 0.7);
    const detByQNum = new Map(sol.detailed.map((d) => [d.qNum, d]));
    const qaByQNum = new Map(sol.quickAnswers.map((a) => [a.qNum, a.ans]));

    const questions = parsed.map((q, idx) => {
      const det = useSeqDet ? sol.detailed[idx] : detByQNum.get(q.qNum);
      const qa = useSeqQuick ? (sol.quickAnswers[idx] && sol.quickAnswers[idx].ans) : qaByQNum.get(q.qNum);
      const answer = (det && det.ans) || qa || '';
      const solHints = det ? extractVocabHints(det.html.replace(/<[^>]+>/g, ' ')) : [];
      const mergedHints = [...(q.vocabHints || [])];
      for (const h of solHints) {
        if (!mergedHints.some((m) => m.zh === h.zh) && mergedHints.length < 10) mergedHints.push(h);
      }
      return {
        ...q,
        seq: idx + 1,
        answer,
        explainHtml: det ? det.html : '',
        formulaIds: det ? det.formulaIds : [],
        vocabHints: mergedHints,
      };
    });

    const slugBase = `de-${rec.num}-${rec.cleanName.replace(/\.pdf$/i, '')}`;
    cbtSets[`FILE_${rec.num}`] = {
      id: `FILE_${rec.num}`,
      fileNum: rec.num,
      day: rec.day,
      mode: 'full',
      slug: assignSlug(slugBase),
      title: rec.cleanName,
      solHtmlRel: rec.solHtmlRel,
      pdfUrl: rec.isExternalOnWeb ? rec.externalUrl : rec.relFromRoot,
      timeMin: srcSpec.timeMin || 45,
      questions,
    };
  }

  return cbtSets;
}
