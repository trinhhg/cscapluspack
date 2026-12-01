import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { DAYS } from './curriculum_data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const argTarget = process.argv.find((a) => a.startsWith('--target='));
const TARGET = argTarget ? argTarget.split('=')[1] : 'full';
const IS_WEB = TARGET === 'web';

const OUT_ROOT = IS_WEB
  ? path.join(ROOT, 'web_dist')
  : path.join(ROOT, 'dist', 'CSCA_75_Plus_Study_Pack_21_Ngay');
const ZIP_OUT = path.join(ROOT, 'CSCA_75_Plus_Study_Pack_21_Ngay.zip');
const VOCAB_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'vocab_data.json'), 'utf8'));

let failures = 0;
function fail(msg) {
  failures++;
  console.error('❌ FAIL:', msg);
}
function pass(msg) {
  console.log('✅', msg);
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

async function extractPdfText(pdfPath) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(pdfPath)), verbosity: 0 }).promise;
  let fullText = '';
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    fullText += tc.items.map((it) => it.str).join(' ') + '\n';
  }
  return { numPages: doc.numPages, text: fullText };
}

console.log(`=== Verify Pack (target=${TARGET}) -> ${OUT_ROOT} ===`);
if (!fs.existsSync(OUT_ROOT)) {
  fail(`Missing build output directory: ${OUT_ROOT}`);
  process.exit(1);
}

// 1. Crawl all HTML files: KaTeX errors, raw $ outside code/script/style, broken local links
const allFiles = walk(OUT_ROOT);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
let linkCount = 0;
let katexErrFiles = 0;
let rawDollarFiles = 0;
let brokenLinks = 0;

for (const hf of htmlFiles) {
  const html = fs.readFileSync(hf, 'utf8');
  if (html.includes('katex-error')) {
    katexErrFiles++;
    fail(`KaTeX error class in ${path.relative(OUT_ROOT, hf)}`);
  }
  if (/<td>:?-{1,}:?<\/td>/i.test(html)) {
    fail(`Unparsed markdown table separator row in ${path.relative(OUT_ROOT, hf)}`);
  }
  if (path.basename(hf) === 'Bai_hoc.html' && (/&lt;summary&gt;|<summary>Xem<\/summary>/i.test(html))) {
    fail(`Escaped or hidden Pinyin <summary> leaked in ${path.relative(OUT_ROOT, hf)}`);
  }

  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<[^>]+>/g, ' ');
  const m = stripped.match(/\$[^$\r\n]{1,120}\$/g);
  if (m) {
    const realMath = m.filter((s) => /[a-zA-Z\\^_=+\-*/{}()[\]<>]/.test(s.slice(1, -1)));
    if (realMath.length > 0) {
      rawDollarFiles++;
      fail(`Unrendered $...$ in ${path.relative(OUT_ROOT, hf)}: ${realMath.slice(0, 3).join(' | ')}`);
    }
  }

  const linkRegex = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = linkRegex.exec(html)) !== null) {
    const rawHref = match[1];
    if (!rawHref || rawHref === '#' || /^(https?:|mailto:|javascript:|data:)/i.test(rawHref) || rawHref.includes('${')) continue;
    const cleanRel = decodeURIComponent(rawHref.split('#')[0].split('?')[0]);
    if (!cleanRel) continue;
    linkCount++;
    const resolved = path.resolve(path.dirname(hf), cleanRel);
    if (!fs.existsSync(resolved)) {
      brokenLinks++;
      fail(`Broken link in ${path.relative(OUT_ROOT, hf)}: ${rawHref} -> ${resolved}`);
    }
  }
}
if (katexErrFiles === 0) pass(`HTML KaTeX check: ${htmlFiles.length} HTML files, 0 .katex-error`);
if (rawDollarFiles === 0) pass(`HTML raw-$ check: 0 unrendered $...$ math expressions across ${htmlFiles.length} HTML files`);
if (brokenLinks === 0) pass(`HTML local link audit: ${linkCount}/${linkCount} href/src links valid`);

// 1b. Audit index.html embedded JSON rendered HTML fields (patterns + days + formulas + vocab) & SVG icons
const indexHtml = fs.readFileSync(path.join(OUT_ROOT, 'index.html'), 'utf8');
if (/🇻🇳|🇨🇳|🇬🇧/.test(indexHtml)) {
  fail('OS country flag emoji found in index.html; expected inline SVG flags');
} else {
  pass('SVG Flag & Icon audit: 0 OS country flag emojis in index.html');
}
const dataMatch = indexHtml.match(/const DATA = (\{[\s\S]*?\});\r?\nconst ICO/);
if (!dataMatch) {
  fail('Could not extract DATA payload from index.html');
} else {
  const dataObj = JSON.parse(dataMatch[1]);
  let dataMathFails = 0;
  const checkRenderedHtml = (ctx, htmlVal) => {
    const plain = String(htmlVal || '').replace(/<[^>]+>/g, ' ');
    if (/\$[^$\r\n]{1,120}\$/.test(plain)) {
      dataMathFails++;
      fail(`Unrendered $...$ in index.html DATA (${ctx}): ${plain.slice(0, 80)}`);
    }
    if (String(htmlVal || '').includes('katex-error')) {
      dataMathFails++;
      fail(`katex-error in index.html DATA (${ctx})`);
    }
  };
  for (const p of dataObj.patterns || []) {
    for (const k of ['zhHtml', 'viHtml', 'trapHtml', 'exampleZhHtml', 'exampleViHtml']) {
      checkRenderedHtml(`pattern#${p.id}.${k}`, p[k]);
    }
  }
  for (const d of dataObj.days || []) {
    checkRenderedHtml(`day#${d.day}.titleHtml`, d.titleHtml);
    checkRenderedHtml(`day#${d.day}.goalHtml`, d.goalHtml);
    checkRenderedHtml(`day#${d.day}.theoryHtml`, d.theoryHtml);
    checkRenderedHtml(`day#${d.day}.handCalcGuideHtml`, d.handCalcGuideHtml);
    if (!Array.isArray(d.formulas) || d.formulas.length === 0) {
      fail(`Day #${d.day} missing embedded full KaTeX formulas`);
    } else {
      for (const fm of d.formulas) checkRenderedHtml(`day#${d.day}.formula#${fm.id}`, fm.fullHtml);
    }
    for (const f of d.files || []) checkRenderedHtml(`day#${d.day}.file#${f.num}.outcomeHtml`, f.outcomeHtml);
  }
  if ((dataObj.vocab || []).length !== VOCAB_DATA.length) {
    fail(`index.html DATA.vocab count mismatch: ${(dataObj.vocab || []).length} vs ${VOCAB_DATA.length}`);
  } else {
    pass(`index.html DATA.vocab verified: ${VOCAB_DATA.length} terms with per-day mapping`);
  }
  if (dataMathFails === 0) pass(`Dashboard DATA KaTeX audit: 0 unrendered $ or .katex-error across ${(dataObj.days || []).length} days & ${(dataObj.patterns || []).length} patterns`);

  // 1c. Audit assets/cbt_data.js (CSCA_CBT_META) & per-set assets/cbt/*.js
  const cbtJsPath = path.join(OUT_ROOT, 'assets', 'cbt_data.js');
  const cbtDirPath = path.join(OUT_ROOT, 'assets', 'cbt');
  if (!fs.existsSync(cbtJsPath) || !fs.existsSync(cbtDirPath)) {
    fail('Missing assets/cbt_data.js or assets/cbt/ directory');
  } else {
    const metaRaw = fs.readFileSync(cbtJsPath, 'utf8').replace(/^window\.CSCA_CBT_META\s*=\s*/, '').replace(/;\s*$/, '');
    const metaObj = JSON.parse(metaRaw);
    const setIds = Object.keys(metaObj);
    let cbtMathFails = 0;
    const scanCbt = (ctx, v) => {
      const plain = String(v || '')
        .replace(/<pre[\s\S]*?<\/pre>/gi, '')
        .replace(/<code[\s\S]*?<\/code>/gi, '')
        .replace(/<[^>]+>/g, ' ');
      const m = plain.match(/\$[^$\r\n]{1,120}\$/g);
      if (m && m.some((s) => /[a-zA-Z\\^_=+\-*/{}()[\]<>]/.test(s.slice(1, -1)))) {
        cbtMathFails++;
        fail(`Unrendered $...$ in CBT (${ctx})`);
      }
      if (String(v || '').includes('katex-error')) {
        cbtMathFails++;
        fail(`katex-error in CBT (${ctx})`);
      }
    };
    let totalCbtQ = 0;
    let omrCount = 0;
    let cbtBrLeaks = 0;
    let missingSlugs = 0;
    for (const sid of setIds) {
      if (metaObj[sid].mode === 'omr') {
        omrCount++;
        fail(`Legacy OMR mode forbidden: ${sid}`);
      }
      const slug = metaObj[sid].slug;
      const slugPage = slug ? path.join(OUT_ROOT, 'thi-cbt', slug, 'index.html') : '';
      if (!slug || !fs.existsSync(slugPage)) {
        missingSlugs++;
        fail(`Missing full-screen CBT slug page for ${sid}: ${slugPage}`);
      }
      const fPath = path.join(cbtDirPath, `${sid}.js`);
      if (!fs.existsSync(fPath)) {
        fail(`Missing lazy CBT file: assets/cbt/${sid}.js`);
        continue;
      }
      const raw = fs.readFileSync(fPath, 'utf8');
      if (raw.includes('&lt;br&gt;')) {
        cbtBrLeaks++;
        fail(`Literal escaped &lt;br&gt; leaked in assets/cbt/${sid}.js`);
      }
      const eqIdx = raw.indexOf('] = ');
      if (eqIdx < 0) { fail(`Malformed CBT JS: ${sid}.js`); continue; }
      const setObj = JSON.parse(raw.slice(eqIdx + 4).replace(/;\s*$/, ''));
      for (const q of setObj.questions || []) {
        totalCbtQ++;
        scanCbt(`${sid}.q${q.seq}`, q.stemHtml);
        for (const o of q.options || []) scanCbt(`${sid}.q${q.seq}.${o.key}`, o.html);
        scanCbt(`${sid}.q${q.seq}.exp`, q.explainHtml);
      }
    }
    if (!fs.existsSync(path.join(OUT_ROOT, 'thi-cbt', 'so-loi-sai', 'index.html'))) {
      fail('Missing thi-cbt/so-loi-sai/index.html mistake runner page');
    }
    if (/Giải 4 [Ll]ớp/i.test(indexHtml)) {
      fail('Legacy label "Giải 4 lớp" still present in index.html');
    }
    if (cbtMathFails === 0 && omrCount === 0 && cbtBrLeaks === 0 && missingSlugs === 0) {
      pass(`CBT Bank audit passed: ${setIds.length} digital CBT exam sets (${totalCbtQ} Qs), 0 OMR, 0 <br> leaks, 0 missing slug pages, 0 KaTeX errors`);
    }
  }
}

// 2. Dual Route hygiene & Solution Coverage
const viZhFiles = walk(path.join(OUT_ROOT, 'Lo_trinh_21_ngay_VI_ZH'));
const enInViZh = viZhFiles.filter((f) => /_\[(EN|DE-EN|GIAI-EN|DE-THAT-EN)\]_/i.test(path.basename(f)));
if (enInViZh.length > 0) fail(`EN-only files leaked into Lo_trinh_21_ngay_VI_ZH: ${enInViZh.join(', ')}`);
else pass(`Dual route VI_ZH check: 0 EN-only PDFs inside Lo_trinh_21_ngay_VI_ZH (${viZhFiles.length} files total)`);

// Check curriculum solution coverage
let missingSols = 0;
for (const d of DAYS) {
  for (const f of d.files) {
    const needsSol = /Bài tập|Luyện đề|Đề thi|Đề mẫu|Bộ đề|Mock|Thư viện Đề/i.test(f.role) || f.num === '04' || f.num === '06' || f.num === '08' || f.num === '25' || f.num === '29' || f.num === '30';
    if (needsSol && !f.solutionFile) {
      missingSols++;
      fail(`Exercise file #${f.num} (${f.cleanName}) missing solutionFile link`);
    }
    if (f.solutionFile) {
      const solOut = path.join(OUT_ROOT, 'Dap_an_va_Loi_giai', f.solutionFile);
      const solHtmlOut = solOut.replace(/\.md$/i, '.html');
      if (!fs.existsSync(solOut) || !fs.existsSync(solHtmlOut)) {
        missingSols++;
        fail(`Missing built solution file for #${f.num}: ${f.solutionFile}`);
      }
    }
  }
}
if (missingSols === 0) pass('100% exercise/exam files across curriculum have valid built Hướng dẫn giải solutions');

// Watermark hygiene across filenames & generated text
const wmRegex = /(Subscribe to DeepL|Made in Azerbaijan|Loigiaihay|0334360203|EliteXCSCA|Nguyễn Hải Hà|Nguyen Hai Ha|阮海哈|Đỗ Đức Thịnh|của Mạnh|Tiu-Toán-Trung)/i;
for (const fp of allFiles) {
  const rel = path.relative(OUT_ROOT, fp);
  if (wmRegex.test(rel)) fail(`Watermark in path: ${rel}`);
  if ((fp.endsWith('.md') || fp.endsWith('.html')) && !rel.startsWith('assets')) {
    const txt = fs.readFileSync(fp, 'utf8');
    if (/Subscribe to DeepL|0334360203|Made in Azerbaijan/i.test(txt)) {
      fail(`Leaked watermark string in ${rel}`);
    }
  }
}
pass('Filename & generated text hygiene check completed');

// 3. Audit Tactical & Compiled PDFs (numbering, Pinyin, Sổ tay 02, watermarks)
const findPdf = (name) => allFiles.find((f) => path.basename(f) === name);

const cheatPdf = path.join(OUT_ROOT, '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.pdf');
const cheatParsed = await extractPdfText(cheatPdf);
if (cheatParsed.numPages > 2) fail(`Cheatsheet PDF exceeds 2 pages: ${cheatParsed.numPages}`);
else pass(`Cheatsheet PDF verified: ${cheatParsed.numPages} page(s) A4`);

const vocabPdf = findPdf('01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf');
if (!vocabPdf) {
  fail('Missing 01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf');
} else {
  const vp = await extractPdfText(vocabPdf);
  if (!/shù|zhǐ|jíhé/i.test(vp.text) || !vp.text.includes(String(VOCAB_DATA.length))) {
    fail(`Vocab 01 PDF missing Pinyin or ${VOCAB_DATA.length} count`);
  } else {
    pass(`Vocab 01 PDF verified: ${vp.numPages} pages, includes Pinyin & ${VOCAB_DATA.length} terms`);
  }
}

const handbookPdf = findPdf('02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf');
if (!handbookPdf) {
  fail('Missing 02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf');
} else {
  const hp = await extractPdfText(handbookPdf);
  if (!hp.text.includes('#136') || !/Tính tay/i.test(hp.text)) {
    fail('Handbook 02 PDF missing CT #136 or Hand-Calc section');
  } else {
    pass(`Handbook 02 PDF verified: ${hp.numPages} pages, CT #1-#136 + Hand-Calc section`);
  }
}

const sampleCompiledPdfs = [
  { name: '04_[ZH]_Tap_hop_va_Phep_toan_tap_hop_Luyen_tap.pdf', mustNotMatch: /1\.\s*第\s*\d+\s*题/, mustContain: '16.' },
  { name: '09_[ZH-VI]_Tinh_don_dieu_49_cau.pdf', mustContain: '15.' },
  { name: '25_[ZH]_Bai_tap_Phuong_trinh_duong_tron.pdf', mustNotMatch: /1\.\s*第\s*\d+\s*题/, mustContain: 'Bảng đáp án' },
  { name: '35_[ZH-VI]_De_thi_mau_CSCA_So_01_48_cau.pdf', mustContain: 'Bảng đáp án' },
  { name: '42_[ZH-VI]_Bo_03_De_Mock_CSCA_144_cau.pdf', mustContain: 'Bảng đáp án' },
  { name: '49_[DE-THAT-EN]_De_thi_that_CSCA_12_2025.pdf', mustNotMatch: /1\.\s*Q\d+:/, mustContain: 'Bảng đáp án' },
];
for (const sp of sampleCompiledPdfs) {
  const p = findPdf(sp.name);
  if (!p) {
    fail(`Missing compiled PDF ${sp.name}`);
    continue;
  }
  const parsed = await extractPdfText(p);
  if (sp.mustNotMatch && sp.mustNotMatch.test(parsed.text)) {
    fail(`Duplicate prefix found in ${sp.name}`);
  }
  if (sp.mustContain && !parsed.text.toLowerCase().includes(sp.mustContain.toLowerCase())) {
    fail(`Expected "${sp.mustContain}" not found in ${sp.name}`);
  }
  if (/Subscribe to DeepL|0334360203|Made in Azerbaijan/i.test(parsed.text)) {
    fail(`Watermark leaked inside ${sp.name}`);
  }
}
pass('Compiled exercise PDFs (numbering, answer keys, watermark audit) passed');

// 4. Audit Excel workbook
const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(path.join(OUT_ROOT, '00_Tu_vung_Toan_CSCA.xlsx'));
const wsVocab = wb.getWorksheet('Luyen_Tu_Vung');
const wsPat = wb.getWorksheet('Mau_Cau_De_Thi_ZH');
if (!wsVocab || !wsPat) {
  fail('Missing expected Excel sheets (Luyen_Tu_Vung / Mau_Cau_De_Thi_ZH)');
} else {
  let hiddenOk = 0;
  const maxRow = 6 + VOCAB_DATA.length;
  for (let r = 7; r <= maxRow; r++) {
    const row = wsVocab.getRow(r);
    if (row.getCell(8).value === 'Ẩn' && row.getCell(10).value === 'Ẩn') hiddenOk++;
  }
  let patHiddenOk = 0;
  for (let r = 5; r <= 54; r++) {
    const row = wsPat.getRow(r);
    if (row.getCell(4).value === 'Ẩn') patHiddenOk++;
  }
  if (hiddenOk === VOCAB_DATA.length && patHiddenOk === 50) {
    pass(`Excel audit passed: ${VOCAB_DATA.length}/${VOCAB_DATA.length} vocab rows (Nghĩa & Pinyin default Ẩn) + 50/50 pattern rows`);
  } else {
    fail(`Excel audit mismatch: vocabHidden=${hiddenOk}/${VOCAB_DATA.length}, patHidden=${patHiddenOk}/50`);
  }
}

// 5. Target-specific final checks
if (IS_WEB) {
  const MAX_BYTES = 25 * 1024 * 1024; // 26,214,400 bytes Cloudflare Pages limit
  const oversized = allFiles.filter((f) => fs.statSync(f).size >= MAX_BYTES);
  if (oversized.length > 0) {
    for (const f of oversized) fail(`Cloudflare >25MiB file in web_dist: ${path.relative(OUT_ROOT, f)} (${(fs.statSync(f).size / (1024 * 1024)).toFixed(2)} MB)`);
  } else {
    pass(`Cloudflare Pages size check passed: all ${allFiles.length} files in web_dist/ are < 25 MiB`);
  }
  const has48Raw = allFiles.some((f) => path.basename(f) === '48_[ZH]_Giao_trinh_Toan_CSCA_Tinh_giang_tinh_luyen.pdf');
  const split48Ok = ['48a_', '48b_', '48c_'].every((p) => allFiles.some((f) => path.basename(f).startsWith(p)));
  if (has48Raw) fail('Unsplit oversized #48 PDF must NOT be inside web_dist/');
  else if (!split48Ok) fail('Split #48a/#48b/#48c PDFs missing from web_dist/');
  else pass('Split #48a/#48b/#48c (<25 MiB) verified directly inside web_dist/ (zero 404)');
} else {
  if (!fs.existsSync(ZIP_OUT)) {
    fail(`Missing ZIP file: ${ZIP_OUT}`);
  } else {
    const zipCheck = execFileSync('powershell.exe', [
      '-NoProfile',
      '-Command',
      `Add-Type -AssemblyName System.IO.Compression.FileSystem; $z=[System.IO.Compression.ZipFile]::OpenRead('${ZIP_OUT}'); $cnt=$z.Entries.Count; $hasIdx=($z.Entries | Where-Object {$_.FullName -eq 'index.html'}).Count; $hasViZh=($z.Entries | Where-Object {$_.FullName.Replace('\\','/') -like 'Lo_trinh_21_ngay_VI_ZH/*'}).Count; $z.Dispose(); Write-Output "$cnt|$hasIdx|$hasViZh"`
    ], { encoding: 'utf8' }).trim();
    const [cnt, hasIdx, hasViZh] = zipCheck.split('|').map(Number);
    if (cnt > 150 && hasIdx === 1 && hasViZh > 60) {
      pass(`ZIP audit passed: ${cnt} entries, index.html present, ${hasViZh} entries in Lo_trinh_21_ngay_VI_ZH/ (${(fs.statSync(ZIP_OUT).size / (1024 * 1024)).toFixed(2)} MB)`);
    } else {
      fail(`ZIP audit unexpected: ${zipCheck}`);
    }
  }
}

if (failures > 0) {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
console.log(`\n🎉 ALL PACK VERIFICATIONS PASSED WITH 0 ERRORS (target=${TARGET})!`);
