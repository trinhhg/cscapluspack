import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DAYS } from './curriculum_data.mjs';
import { GENERATED_ADDONS } from './content/bilingual_map.mjs';
import {
  copyOfflineAssets,
  escapeHtml,
  renderInlineText,
  renderMathMarkdown,
  renderStandalonePage
} from './lib/render_html.mjs';
import { buildDashboardHtml } from './lib/build_dashboard.mjs';
import { getFormulasForDay, buildSolutionFormulaBlockMd } from './lib/handbook_index.mjs';
import { buildCbtBank } from './lib/cbt_builder.mjs';
import { buildCbtPages } from './lib/build_cbt_pages.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const IS_WEB = process.argv.includes('--target=web');

const REPORT_PATH = path.join(ROOT, '_downloads', 'download_report.json');
const VOCAB_JSON_PATH = path.join(ROOT, 'scripts', 'vocab_data.json');
const PATTERNS_JSON_PATH = path.join(ROOT, 'scripts', 'content', 'exam_patterns_50.json');
const SOL_SRC_DIR = path.join(ROOT, 'scripts', 'content', 'solutions');
const CP_SRC_DIR = path.join(ROOT, 'scripts', 'content', 'checkpoints');
const DOCS_SRC_DIR = path.join(ROOT, 'scripts', 'content', 'docs');
const GEN_PDF_DIR = path.join(ROOT, 'scripts', 'generated_pdfs');
const ASSETS_PDF_DIR = path.join(ROOT, 'assets_pdfs');

const OUT_ROOT = IS_WEB
  ? path.join(ROOT, 'web_dist')
  : path.join(ROOT, 'dist', 'CSCA_75_Plus_Study_Pack_21_Ngay');
const ZIP_OUT = path.join(ROOT, 'CSCA_75_Plus_Study_Pack_21_Ngay.zip');
const RELEASE_BASE_URL = 'https://github.com/trinhhg/cscapluspack/releases/download/v2.0';

const CHECKPOINT_LABELS = {
  'Bai_kiem_tra_Moc_01_Dai_so_co_ban.md': 'Checkpoint 01 — Đại số cơ bản (10 câu / 15 phút / KPI ≥ 8/10)',
  'Bai_kiem_tra_Moc_02_Mu_Log_Luong_giac_Day_so.md': 'Checkpoint 02 — Mũ–Log, Lượng giác & Dãy số (10 câu / 15 phút / KPI ≥ 8/10)',
  'Bai_kiem_tra_Moc_03_Hinh_hoc_giai_tich.md': 'Checkpoint 03 — Đường thẳng, Đường tròn & Conic (10 câu / 15 phút / KPI ≥ 8/10)',
  'Bai_kiem_tra_Moc_04_Tong_hop_12_chuyen_de.md': 'Checkpoint 04 — Tổng hợp 12 Chuyên đề (15 câu / 22 phút / KPI ≥ 12/15)'
};

const ROOT_DOC_PAGES = [
  {
    srcMd: '00_50_Mau_cau_va_Bay_de_thi_ZH.md',
    outMd: '00_50_Mau_cau_va_Bay_de_thi_ZH.md',
    pdf: '00_50_Mau_cau_va_Bay_de_thi_ZH.pdf',
    title: '50 Mẫu Câu Đề Thi & Bẫy Ngôn Ngữ Tiếng Trung'
  },
  {
    srcMd: '00_Doi_chieu_CSCA_Syllabus_2025.md',
    outMd: '00_Doi_chieu_CSCA_Syllabus_2025.md',
    pdf: '00_Doi_chieu_CSCA_Syllabus_2025.pdf',
    title: 'Bảng Đối Chiếu 100% Đề Cương Chính Thức CSCA Toán 2025'
  },
  {
    srcMd: '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.md',
    outMd: '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.md',
    pdf: '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.pdf',
    title: 'Tờ Công Thức & Từ Khóa Song Ngữ 1 Trang A4'
  },
  {
    srcMd: '01_ZH_VI_Tu_vung_Toan_hoc_CSCA_Tong_hop.md',
    outMd: '01_Tu_vung_Toan_CSCA_Tong_hop.md',
    pdf: '01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf',
    title: 'Tổng Hợp Từ Vựng Toán Học CSCA Đầy Đủ (Trung – Pinyin – Việt – Anh)'
  },
  {
    srcMd: '02_VI_So_tay_Toan_CSCA.md',
    outMd: '02_So_tay_Toan_CSCA.md',
    pdf: '02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf',
    title: 'Sổ Tay 136 Công Thức Giải Nhanh & Cẩm Nang Tính Tay CSCA'
  }
];

function formatBytes(bytes) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function writeMdAndHtml({ outDir, mdName, mdContent, title, breadcrumb, assetPrefix, backHref }) {
  fs.writeFileSync(path.join(outDir, mdName), mdContent, 'utf8');
  const htmlName = mdName.replace(/\.md$/i, '.html');
  const bodyHtml = renderMathMarkdown(mdContent, { rewriteMdLinks: true });
  const pageHtml = renderStandalonePage({
    title,
    breadcrumb,
    bodyHtml,
    assetPrefix,
    backHref,
    mdHref: `./${mdName}`
  });
  fs.writeFileSync(path.join(outDir, htmlName), pageHtml, 'utf8');
  return htmlName;
}

const downloaded = fs.existsSync(REPORT_PATH) ? JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8')) : [];
const byId = new Map(downloaded.map((d) => [d.id, d]));

fs.rmSync(OUT_ROOT, { recursive: true, force: true });
fs.mkdirSync(OUT_ROOT, { recursive: true });
fs.mkdirSync(path.join(OUT_ROOT, 'Lo_trinh_21_ngay'), { recursive: true });
fs.mkdirSync(path.join(OUT_ROOT, 'Lo_trinh_21_ngay_VI_ZH'), { recursive: true });
fs.mkdirSync(path.join(OUT_ROOT, 'Dap_an_va_Loi_giai'), { recursive: true });
if (IS_WEB) {
  fs.mkdirSync(path.join(OUT_ROOT, 'pdfs'), { recursive: true });
}

// 1. Offline/Static KaTeX & token assets
copyOfflineAssets(OUT_ROOT);

// 2. Excel + vocab dataset
const xlsxOutPath = path.join(OUT_ROOT, '00_Tu_vung_Toan_CSCA.xlsx');
execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build_vocab_excel.mjs'), xlsxOutPath], { stdio: 'inherit' });
const VOCAB = JSON.parse(fs.readFileSync(VOCAB_JSON_PATH, 'utf8'));
const PATTERNS_RAW = JSON.parse(fs.readFileSync(PATTERNS_JSON_PATH, 'utf8'));
const PATTERNS = PATTERNS_RAW.map((p) => ({
  ...p,
  zhHtml: renderInlineText(p.zh),
  viHtml: renderInlineText(p.vi),
  trapHtml: renderInlineText(p.trap),
  exampleZhHtml: renderInlineText(p.exampleZh),
  exampleViHtml: renderInlineText(p.exampleVi)
}));

function getDayVocab(d) {
  return VOCAB.map((v, idx) => ({ ...v, _idx: idx })).filter((v) =>
    Array.isArray(v.days) ? v.days.includes(d.day) : (!d.vocabDayFilter || v.day.startsWith(d.vocabDayFilter))
  );
}

// 3. Solutions -> Dap_an_va_Loi_giai/*.md + *.html (embed full cited Sổ tay 02 formulas so learners never look up codes blindly)
const solutionFilesOnDisk = fs.readdirSync(SOL_SRC_DIR).filter((f) => f.endsWith('.md')).sort();
for (const sf of solutionFilesOnDisk) {
  let mdText = fs.readFileSync(path.join(SOL_SRC_DIR, sf), 'utf8');
  const formulaBlock = buildSolutionFormulaBlockMd(mdText);
  if (formulaBlock && !mdText.includes('Trích Nguyên Văn')) {
    const insertAt = mdText.search(/\n##\s+(?:Bảng đáp án|Phần|Bài|Hướng dẫn)/i);
    if (insertAt > 0) {
      mdText = `${mdText.slice(0, insertAt)}\n${formulaBlock}${mdText.slice(insertAt)}`;
    } else {
      mdText = `${mdText}\n${formulaBlock}`;
    }
  }
  const firstHeading = (mdText.match(/^#\s+(.+)$/m) || [])[1] || sf.replace(/\.md$/i, '');
  writeMdAndHtml({
    outDir: path.join(OUT_ROOT, 'Dap_an_va_Loi_giai'),
    mdName: sf,
    mdContent: mdText,
    title: firstHeading,
    breadcrumb: 'Kho Hướng Dẫn Giải • CSCA 75+',
    assetPrefix: '../assets',
    backHref: '../index.html'
  });
}

// 4. Root tactical & core reference docs (.md + .html + .pdf at OUT_ROOT)
for (const td of ROOT_DOC_PAGES) {
  const mdText = fs.readFileSync(path.join(DOCS_SRC_DIR, td.srcMd), 'utf8');
  writeMdAndHtml({
    outDir: OUT_ROOT,
    mdName: td.outMd,
    mdContent: mdText,
    title: td.title,
    breadcrumb: 'Tài Liệu Tham Chiếu • CSCA 75+',
    assetPrefix: './assets',
    backHref: './index.html'
  });
  const pdfSrc = path.join(GEN_PDF_DIR, td.pdf);
  if (!fs.existsSync(pdfSrc)) throw new Error(`Missing compiled PDF: ${pdfSrc}`);
  fs.copyFileSync(pdfSrc, path.join(OUT_ROOT, td.pdf));
}

// 5. Merge base day files with generated bilingual addons & guides
const addonsByDay = new Map();
for (const a of GENERATED_ADDONS) {
  if (!addonsByDay.has(a.day)) addonsByDay.set(a.day, []);
  addonsByDay.get(a.day).push(a);
}

const allRecords = [];
const manifestOut = [];

function resolveSourceFile(f) {
  const genPath = path.join(GEN_PDF_DIR, f.cleanName);
  if (fs.existsSync(genPath)) {
    return { srcPath: genPath, sizeBytes: fs.statSync(genPath).size, isGenerated: true, isExternalOnWeb: false };
  }
  const assetPath = path.join(ASSETS_PDF_DIR, f.cleanName);
  if (fs.existsSync(assetPath)) {
    return { srcPath: assetPath, sizeBytes: fs.statSync(assetPath).size, isGenerated: false, isExternalOnWeb: false };
  }
  const dl = f.id ? byId.get(f.id) : null;
  if (dl && dl.ok && fs.existsSync(dl.localCache)) {
    const sizeBytes = fs.statSync(dl.localCache).size;
    if (IS_WEB && (f.externalOnWeb || sizeBytes >= 25 * 1024 * 1024)) {
      return { srcPath: null, sizeBytes, isGenerated: false, isExternalOnWeb: true };
    }
    return { srcPath: dl.localCache, sizeBytes, isGenerated: false, isExternalOnWeb: false };
  }
  if (IS_WEB && (f.externalOnWeb || f.num === '48')) {
    return { srcPath: null, sizeBytes: 47000000, isGenerated: false, isExternalOnWeb: true };
  }
  throw new Error(`Missing source file for ${f.num} (${f.cleanName})`);
}

function classifyAndSortDayFiles(files, routeKey) {
  const langScore = (f) => {
    if (routeKey === 'vi_zh') {
      return f.lang === 'ZH-VI' ? 1 : f.lang === 'VI' ? 2 : f.lang === 'ZH' ? 3 : f.lang === 'IMG' ? 4 : 5;
    }
    return f.lang === 'VI' ? 1 : f.lang === 'ZH-VI' ? 2 : f.lang === 'ZH' ? 3 : f.lang === 'IMG' ? 4 : 5;
  };
  const isPureTheory = (f) => ['01', '02', '14', '17', '18', '19', '20', '45G', '48G'].includes(f.num) || (/^Lý thuyết/i.test(f.role) && f.num === '23');
  const isSolNote = (f) => ['36', '40', '44'].includes(f.num);
  const rank = (f) => {
    if (isPureTheory(f)) return 10 + langScore(f);
    if (!f.extra && !isSolNote(f)) return 20 + langScore(f);
    if (isSolNote(f)) return 30 + langScore(f);
    return 40 + langScore(f);
  };
  const sorted = [...files].sort((a, b) => rank(a) - rank(b) || String(a.num).localeCompare(String(b.num)));
  return {
    theoryFiles: sorted.filter((f) => isPureTheory(f)),
    coreDrills: sorted.filter((f) => !isPureTheory(f) && !f.extra),
    extraDrills: sorted.filter((f) => !isPureTheory(f) && f.extra),
  };
}

function buildDayMarkdown(d, filesForRoute, routeLabel, routeKey) {
  const dayVocab = getDayVocab(d);
  const dayFormulas = getFormulasForDay(d.day, d.formulaIds);
  const { theoryFiles, coreDrills, extraDrills } = classifyAndSortDayFiles(filesForRoute, routeKey);
  const mdLines = [
    `# ${d.title}`,
    '',
    `- **Chế độ lộ trình:** ${routeLabel}`,
    `- **Giai đoạn:** ${d.phase}`,
    `- **Mức độ ưu tiên:** ${d.priority}`,
    `- **Nhóm chuyên đề:** ${d.topicGroup}`,
    `- **Thời lượng gợi ý:** ${d.duration}`,
    `- **Sổ tay 136 CT & Tính tay:** [02_So_tay_Toan_CSCA.md](../../02_So_tay_Toan_CSCA.md) | **Tổng hợp ${VOCAB.length} Từ vựng:** [01_Tu_vung_Toan_CSCA_Tong_hop.md](../../01_Tu_vung_Toan_CSCA_Tong_hop.md) | [Excel](../../00_Tu_vung_Toan_CSCA.xlsx)`,
    '',
    `## Mục tiêu & KPI Bắt Buộc Của Ngày`,
    `${d.goal}`,
    '',
    `| Chỉ tiêu | Yêu cầu cụ thể |`,
    `| :--- | :--- |`,
    `| **Khối lượng hoàn thành** | ${d.kpi.drillTarget} |`,
    `| **Phân bổ thời gian** | ${d.kpi.timeBudget} |`,
    `| **Ngưỡng Đạt (KPI)** | **${d.kpi.passScore}** |`,
    ''
  ];

  mdLines.push(`## Bước 1: Công thức Sổ tay 02 (Trích nguyên văn), Mẹo Tính tay & Từ vựng Ngày ${String(d.day).padStart(2, '0')}`);
  if (dayFormulas.length > 0) {
    mdLines.push(`### 1.1 Công thức áp dụng trực tiếp trong Ngày ${String(d.day).padStart(2, '0')} (${dayFormulas.length} công thức — không cần tra ngược)`);
    for (const fm of dayFormulas) {
      mdLines.push(`- **CT #${fm.id} — ${fm.title}:** ${fm.bodyMd}`);
    }
    mdLines.push('');
  }
  if (d.handCalcGuide) {
    mdLines.push(`### 1.2 Quy trình Giải nhanh & Tính tay Không Máy Tính`, d.handCalcGuide, '');
  }
  if (dayVocab.length > 0) {
    mdLines.push(
      `### 1.3 Từ vựng Tiếng Trung sẽ gặp hôm nay (${dayVocab.length} từ — Tự động hiện Pinyin)`,
      `> Hiển thị đầy đủ Pinyin để bạn đọc hiểu ngay khi học bài; khi muốn tự kiểm tra gõ chữ hoặc lật Flashcard, dùng tab **Từ vựng & Flashcard** trên [\`index.html\`](../../index.html) hoặc [Excel](../../00_Tu_vung_Toan_CSCA.xlsx).`,
      '',
      `| Chữ Hán (ZH) | Pinyin | Nghĩa Tiếng Việt | Thuật ngữ Tiếng Anh |`,
      `| :---: | :--- | :--- | :--- |`
    );
    for (const v of dayVocab) {
      const viEsc = String(v.vi || '').replace(/\|/g, '\\|');
      const enEsc = String(v.en || '').replace(/\|/g, '\\|');
      mdLines.push(`| **${v.zh}** | \`${v.pinyin}\` | ${viEsc} | ${enEsc} |`);
    }
    mdLines.push('');
  }

  mdLines.push(
    `## Bước 2: Lý thuyết trọng tâm, Ví dụ mẫu & Bẫy cần tránh`,
    d.theory,
    ''
  );

  if (d.day === 2) {
    mdLines.push(
      `### Bảng ký hiệu tập số cần nhớ`,
      `| Ký hiệu | Tiếng Việt | Tiếng Anh | Tiếng Trung |`,
      `| :--- | :--- | :--- | :--- |`,
      `| **$\\mathbb{N}$ (N)** | Số tự nhiên ($\\ge 0$ ở TQ) | Natural numbers | 自然数 |`,
      `| **$\\mathbb{N}^*$ / $\\mathbb{N}_+$** | Số nguyên dương ($\\ge 1$) | Positive integers | 正整数 |`,
      `| **$\\mathbb{Z}$ (Z)** | Số nguyên | Integers | 整数 |`,
      `| **$\\mathbb{Q}$ (Q)** | Số hữu tỉ | Rational numbers | 有理数 |`,
      `| **$\\mathbb{R}$ (R)** | Số thực | Real numbers | 实数 |`,
      ''
    );
  }

  const formatFileRow = (m, stepTag) => {
    const ansCell = m.solRelFromRoot
      ? `${m.ansStatus} — [Xem hướng dẫn giải](../../${encodeURI(m.solRelFromRoot)})`
      : m.ansStatus;
    const pgTxt = m.pages ? `${m.pages} tr • ` : '';
    const fileHref = IS_WEB
      ? (m.isExternalOnWeb ? `${RELEASE_BASE_URL}/${encodeURI(m.cleanName)}` : `../../pdfs/${encodeURI(m.cleanName)}`)
      : `./${encodeURI(m.cleanName)}`;
    const extraTag = m.extra ? ` *(Mở rộng)*` : '';
    return `| **${stepTag}** | [${m.cleanName}](${fileHref})${extraTag} | ${m.langLabel} | ${pgTxt}${m.sizeHuman} | ${ansCell} | ${m.outcomeText} |`;
  };

  if (theoryFiles.length > 0) {
    mdLines.push(
      `### Tài liệu Lý thuyết & Bảng tra đọc theo thứ tự (${theoryFiles.length} file)`,
      `| Thứ tự | File học tập | Ngôn ngữ | Dung lượng | Tình trạng đáp án | Chuẩn đầu ra |`,
      `| :---: | :--- | :---: | :---: | :--- | :--- |`,
      ...theoryFiles.map((m, idx) => formatFileRow(m, `2.${idx + 1}`)),
      ''
    );
  }

  mdLines.push(
    `## Bước 3: Bài tập & Luyện đề theo thứ tự tuần tự (${coreDrills.length + extraDrills.length} file)`
  );
  if (coreDrills.length > 0) {
    mdLines.push(
      `### Phần 3A — Bắt buộc hoàn thành theo đúng thứ tự (${coreDrills.length} file)`,
      `| Thứ tự | File bài tập / Đề thi | Ngôn ngữ | Dung lượng | Đáp án & Lời giải | Học xong phải làm được |`,
      `| :---: | :--- | :---: | :---: | :--- | :--- |`,
      ...coreDrills.map((m, idx) => formatFileRow(m, `3.${idx + 1}`)),
      ''
    );
  }
  if (extraDrills.length > 0) {
    mdLines.push(
      `### Phần 3B — Mở rộng tự luyện sau khi xong 3A (${extraDrills.length} file)`,
      `| Thứ tự | File mở rộng | Ngôn ngữ | Dung lượng | Đáp án & Lời giải | Chuẩn đầu ra |`,
      `| :---: | :--- | :---: | :---: | :--- | :--- |`,
      ...extraDrills.map((m, idx) => formatFileRow(m, `3B.${idx + 1}`)),
      ''
    );
  }
  if (coreDrills.length === 0 && extraDrills.length === 0 && !(d.externalLinks && d.externalLinks.length)) {
    mdLines.push(`*(Ngày 01 tập trung nắm vững Từ vựng, Công thức nền và Mẹo Tính tay ở Bước 1–2.)*`, '');
  }

  if (d.solutionFiles && d.solutionFiles.length > 0) {
    mdLines.push(`### Kho Đáp án & Hướng dẫn Hướng dẫn giải dùng trong ngày`);
    for (const sf of d.solutionFiles) {
      mdLines.push(`- [Dap_an_va_Loi_giai/${sf}](../../Dap_an_va_Loi_giai/${encodeURI(sf)})`);
    }
    mdLines.push('');
  }

  if (d.externalLinks && d.externalLinks.length > 0) {
    mdLines.push(`### Luyện đề trực tuyến CSCA`);
    for (const ext of d.externalLinks) {
      mdLines.push(`- [${ext.title}](${ext.url}) — *${ext.note}*`);
    }
    mdLines.push('');
  }

  mdLines.push(`## Bước 4: Checkpoint chốt ngày & Lộ trình thời gian`);
  if (d.checkpointFile) {
    mdLines.push(
      `> [${CHECKPOINT_LABELS[d.checkpointFile] || d.checkpointFile}](./${encodeURI(d.checkpointFile)})`,
      `> Hãy bấm giờ 15–22 phút làm độc lập không máy tính (hoặc thi trực tiếp CBT trên \`index.html\`) trước khi đối chiếu đáp án.`,
      ''
    );
  }
  mdLines.push(...d.schedule.map((s, idx) => `${idx + 1}. ${s}`), '');

  mdLines.push(
    '',
    `## Checklist chốt ngày`,
    `- [ ] Đã đọc Mục Công thức Sổ tay \`02\` và thực hành mẹo tính tay không máy tính`,
    `- [ ] Đã hoàn thành định mức bài tập và đạt KPI (${d.kpi.passScore})`,
    d.checkpointFile ? `- [ ] Đã hoàn thành và đạt KPI bài kiểm tra Checkpoint` : `- [ ] Đã đối chiếu lời Hướng dẫn giải & ghi chú lại các câu làm sai`,
    `- [ ] Đã ôn và gõ kiểm tra ${dayVocab.length} từ vựng của Ngày ${String(d.day).padStart(2, '0')}`,
    '',
    `---`,
    `[⬅️ Về Mục lục chính (README)](../../README.md) | [📚 Theo Chuyên đề](../../00_Phan_loai_theo_kien_thuc.md) | [🌐 Theo Ngôn ngữ](../../00_Phan_loai_theo_ngon_ngu.md) | [📗 Tổng hợp ${VOCAB.length} Từ vựng](../../01_Tu_vung_Toan_CSCA_Tong_hop.md)`
  );

  return mdLines.join('\n');
}

const ROUTES = [
  { key: 'all', dir: 'Lo_trinh_21_ngay', label: 'Đủ 3 Ngôn ngữ (VI / EN / ZH + Song ngữ ZH–VI)', filter: () => true },
  { key: 'vi_zh', dir: 'Lo_trinh_21_ngay_VI_ZH', label: 'Chuyên biệt Việt – Trung (Thi Tiếng Trung)', filter: (r) => r.lang !== 'EN' }
];

const dayViewPayload = [];

for (const d of DAYS) {
  const combinedFiles = [...d.files, ...(addonsByDay.get(d.day) || [])];
  const dayRecords = [];

  for (const f of combinedFiles) {
    const src = resolveSourceFile(f);
    const solRelFromRoot = f.solutionFile ? `Dap_an_va_Loi_giai/${f.solutionFile}` : null;
    if (solRelFromRoot && !fs.existsSync(path.join(OUT_ROOT, solRelFromRoot))) {
      throw new Error(`Missing solution file referenced by ${f.cleanName}: ${solRelFromRoot}`);
    }
    const solHtmlRel = solRelFromRoot ? solRelFromRoot.replace(/\.md$/i, '.html') : null;

    if (IS_WEB && !src.isExternalOnWeb && src.srcPath) {
      const destPdf = path.join(OUT_ROOT, 'pdfs', f.cleanName);
      if (!fs.existsSync(destPdf)) fs.copyFileSync(src.srcPath, destPdf);
    }

    const record = {
      ...f,
      id: f.id || null,
      pages: f.pages || null,
      extra: !!f.extra,
      isExternalOnWeb: !!src.isExternalOnWeb,
      externalUrl: src.isExternalOnWeb ? `${RELEASE_BASE_URL}/${encodeURI(f.cleanName)}` : null,
      day: d.day,
      dayFolder: d.folder,
      dayTitle: d.title,
      relFromRoot: IS_WEB
        ? (src.isExternalOnWeb ? `${RELEASE_BASE_URL}/${encodeURI(f.cleanName)}` : `pdfs/${f.cleanName}`)
        : `Lo_trinh_21_ngay/${d.folder}/${f.cleanName}`,
      solRelFromRoot,
      solHtmlRel,
      sizeBytes: src.sizeBytes,
      sizeHuman: formatBytes(src.sizeBytes),
      ansStatusHtml: renderInlineText(f.ansStatus),
      outcomeText: f.outcome,
      outcomeHtml: renderInlineText(f.outcome),
      _srcPath: src.srcPath
    };
    dayRecords.push(record);
    allRecords.push(record);

    if (f.id) {
      manifestOut.push({
        num: f.num,
        id: f.id,
        cleanName: f.cleanName,
        rawName: f.rawName,
        day: d.day,
        topic: f.topic,
        lang: f.lang,
        langLabel: f.langLabel,
        role: f.role,
        pages: f.pages,
        ansStatus: f.ansStatus,
        solutionFile: f.solutionFile || null,
        outcome: f.outcome
      });
    }
  }

  for (const route of ROUTES) {
    const dayDir = path.join(OUT_ROOT, route.dir, d.folder);
    fs.mkdirSync(dayDir, { recursive: true });
    const filteredRecords = dayRecords.filter(route.filter);

    if (!IS_WEB) {
      for (const r of filteredRecords) {
        if (r._srcPath) fs.copyFileSync(r._srcPath, path.join(dayDir, r.cleanName));
      }
    }

    if (d.checkpointFile) {
      const cpMd = fs.readFileSync(path.join(CP_SRC_DIR, d.checkpointFile), 'utf8');
      writeMdAndHtml({
        outDir: dayDir,
        mdName: d.checkpointFile,
        mdContent: cpMd,
        title: CHECKPOINT_LABELS[d.checkpointFile] || d.checkpointFile,
        breadcrumb: `Ngày ${String(d.day).padStart(2, '0')} • Checkpoint`,
        assetPrefix: '../../assets',
        backHref: '../../index.html'
      });
    }

    const baiHocMd = buildDayMarkdown(d, filteredRecords, route.label, route.key);
    writeMdAndHtml({
      outDir: dayDir,
      mdName: 'Bai_hoc.md',
      mdContent: baiHocMd,
      title: `Ngày ${String(d.day).padStart(2, '0')} — ${d.title}`,
      breadcrumb: `${route.key === 'vi_zh' ? 'Việt–Trung' : '3 Ngôn ngữ'} • Ngày ${String(d.day).padStart(2, '0')}`,
      assetPrefix: '../../assets',
      backHref: '../../index.html'
    });
  }

  const dayVocabIndices = getDayVocab(d).map((v) => v._idx);
  dayViewPayload.push({
    day: d.day,
    folder: d.folder,
    title: d.title,
    titleHtml: renderInlineText(d.title),
    phase: d.phase,
    priority: d.priority,
    duration: d.duration,
    topicGroup: d.topicGroup,
    handbookRefs: d.handbookRefs || null,
    formulas: getFormulasForDay(d.day, d.formulaIds).map((fm) => ({ id: fm.id, fullHtml: fm.fullHtml })),
    handCalcGuideHtml: d.handCalcGuide ? renderMathMarkdown(d.handCalcGuide, { rewriteMdLinks: false }) : '',
    vocabIndices: dayVocabIndices,
    goalText: d.goal,
    goalHtml: renderInlineText(d.goal),
    kpiHtml: {
      drillTarget: renderInlineText(d.kpi.drillTarget),
      passScore: renderInlineText(d.kpi.passScore),
      timeBudget: renderInlineText(d.kpi.timeBudget)
    },
    theoryHtml: renderMathMarkdown(d.theory, { rewriteMdLinks: true }),
    schedule: d.schedule,
    checkpointFile: d.checkpointFile || null,
    checkpointLabel: d.checkpointFile ? CHECKPOINT_LABELS[d.checkpointFile] : null,
    solutionFiles: d.solutionFiles || [],
    externalLinks: d.externalLinks || [],
    files: dayRecords.map(({ _srcPath, ...pub }) => pub)
  });
}

// Keep scripts/manifest.json synced cleanly
manifestOut.sort((a, b) => Number(a.num) - Number(b.num));
fs.writeFileSync(path.join(ROOT, 'scripts', 'manifest.json'), JSON.stringify(manifestOut, null, 2), 'utf8');

const totalBytes = allRecords.reduce((s, r) => s + (r.isExternalOnWeb ? 0 : r.sizeBytes), 0);
const bilingualCount = allRecords.filter((r) => r.lang === 'ZH-VI').length;

// 6. Root catalogs (README, 00_Phan_loai_theo_kien_thuc, 00_Phan_loai_theo_ngon_ngu -> .md + .html)
const linkTarget = (r) => (r.isExternalOnWeb ? r.externalUrl : `./${encodeURI(r.relFromRoot)}`);

const readmeMd = [
  `# Lộ trình 21 Ngày Tự Học Toán CSCA 75+ (Phiên bản Thi Tiếng Trung & Không Máy Tính)`,
  '',
  `> Đóng gói đầy đủ **${allRecords.length} tài liệu học tập** (gồm \`01\`–\`51\` đã chế bản sạch + **${bilingualCount} PDF Song ngữ Trung–Việt**) + **${solutionFilesOnDisk.length} file Hướng dẫn giải chi tiết** (phủ 100% file có câu hỏi) + **4 Checkpoint** + **Sổ tay 136 CT & Cẩm nang Tính tay** + **2 bản Từ vựng (${VOCAB.length} từ tổng hợp + theo từng ngày)** + **50 Mẫu câu ZH**.`,
  '',
  `## Bắt đầu nhanh trong 3 bước`,
  `1. **Mở giao diện học tập tổng hợp:** Truy cập [\`index.html\`](./index.html) — hỗ trợ chuyển **Đủ 3 Ngôn ngữ ↔ Việt–Trung**, thanh nhảy nhanh 21 ngày, Sổ tay \`02\` & Mẹo tính tay từng ngày, **${VOCAB.length} từ vựng + Pinyin**, đồng hồ thi **60:00** và Modal Reader.`,
  `2. **Luyện từ vựng & 50 mẫu câu:** Mở [\`00_Tu_vung_Toan_CSCA.xlsx\`](./00_Tu_vung_Toan_CSCA.xlsx) hoặc [Bản Tổng Hợp ${VOCAB.length} Từ Vựng](./01_Tu_vung_Toan_CSCA_Tong_hop.md).`,
  `3. **Học theo đúng lộ trình bạn chọn:**`,
  `   - Thi bằng Tiếng Trung (khuyên dùng): Mở [Lộ trình Việt–Trung](./Lo_trinh_21_ngay_VI_ZH/Ngay_01_Tu_vung_va_Bang_cong_thuc/Bai_hoc.md) — chỉ gồm Tiếng Việt, Tiếng Trung & Song ngữ Trung–Việt.`,
  `   - Học đủ 3 ngôn ngữ Anh–Việt–Trung: Mở [Lộ trình 3 Ngôn ngữ](./Lo_trinh_21_ngay/Ngay_01_Tu_vung_va_Bang_cong_thuc/Bai_hoc.md).`,
  '',
  `## Tài liệu Chiến thuật & Tra cứu Cốt lõi`,
  `- [📗 Tổng hợp ${VOCAB.length} Từ vựng Toán học CSCA có Pinyin (Web .html)](./01_Tu_vung_Toan_CSCA_Tong_hop.md) | [Bản PDF](./01_%5BZH-VI%5D_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf)`,
  `- [📐 Sổ tay 136 Công thức & Cẩm nang Tính tay Không Máy Tính (Web .html)](./02_So_tay_Toan_CSCA.md) | [Bản PDF](./02_%5BVI%5D_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf)`,
  `- [🪤 50 Mẫu câu Đề thi & Bẫy Tiếng Trung (Web .html)](./00_50_Mau_cau_va_Bay_de_thi_ZH.md) | [Bản PDF](./00_50_Mau_cau_va_Bay_de_thi_ZH.pdf)`,
  `- [📋 Đối chiếu 100% Đề cương CSCA Toán 2025 (Web .html)](./00_Doi_chieu_CSCA_Syllabus_2025.md) | [Bản PDF](./00_Doi_chieu_CSCA_Syllabus_2025.pdf)`,
  `- [⚡ Cheatsheet Song ngữ Việt–Trung 1 Trang A4 (Web .html)](./00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.md) | [Bản PDF 1 trang](./00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.pdf)`,
  '',
  `## Mục lục nhanh`,
  `- [📚 Phân loại theo Kiến thức / Chuyên đề](./00_Phan_loai_theo_kien_thuc.md)`,
  `- [🌐 Phân loại theo Ngôn ngữ (ZH–VI / VI / ZH / EN / IMG)](./00_Phan_loai_theo_ngon_ngu.md)`,
  `- [📝 Kho ${solutionFilesOnDisk.length} file Đáp án & Hướng dẫn giải chi tiết](./Dap_an_va_Loi_giai/Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md)`,
  '',
  `## Bản đồ lộ trình & KPI 21 ngày`,
  `| Ngày | Bài học | KPI Ngưỡng Đạt | Chi tiết (3 Ngôn ngữ) | Chi tiết (Việt–Trung) |`,
  `| :---: | :--- | :--- | :---: | :---: |`,
  ...DAYS.map((d) => `| **Ngày ${String(d.day).padStart(2, '0')}** | ${d.title.replace(/^Bài \d+:\s*/, '')} | ${d.kpi.passScore} | [Mở bài](./Lo_trinh_21_ngay/${d.folder}/Bai_hoc.md) | [Việt–Trung](./Lo_trinh_21_ngay_VI_ZH/${d.folder}/Bai_hoc.md) |`),
  '',
  `## Bảng tra cứu toàn bộ ${allRecords.length} tài liệu`,
  `| STT | File trong lộ trình | Nguồn gốc | Ngôn ngữ | Ngày |`,
  `| :---: | :--- | :--- | :---: | :---: |`,
  ...allRecords.map((r) => `| **${r.num}** | [${r.cleanName}](${linkTarget(r)}) | \`${r.rawName}\` | ${r.langLabel} | [Ngày ${String(r.day).padStart(2, '0')}](./Lo_trinh_21_ngay/${r.dayFolder}/Bai_hoc.md) |`)
].join('\n');

writeMdAndHtml({
  outDir: OUT_ROOT,
  mdName: 'README.md',
  mdContent: readmeMd,
  title: 'CSCA 75+ Study Pack — Mục lục Chính 21 Ngày',
  breadcrumb: 'Trang Chủ Mục Lục',
  assetPrefix: './assets',
  backHref: './index.html'
});

const topicMap = new Map();
for (const r of allRecords) {
  if (!topicMap.has(r.topic)) topicMap.set(r.topic, []);
  topicMap.get(r.topic).push(r);
}
const sortedTopics = [...topicMap.keys()].sort((a, b) => a.localeCompare(b, 'vi'));
const topicLines = [
  `# Phân loại tài liệu theo Kiến thức / Chuyên đề`,
  '',
  `Tổng cộng **${allRecords.length} tài liệu** (gồm bộ chuẩn \`01\`–\`51\` đã chế bản sạch + **${bilingualCount} PDF Song ngữ Trung–Việt**) chia thành **${sortedTopics.length} nhóm kiến thức**.`,
  ''
];
for (const topic of sortedTopics) {
  const list = topicMap.get(topic);
  topicLines.push(`## ${topic} (${list.length} file)`);
  topicLines.push(`| STT | File học tập | Ngôn ngữ | Dung lượng | Tình trạng đáp án | Ngày học |`);
  topicLines.push(`| :---: | :--- | :---: | :---: | :--- | :---: |`);
  for (const r of list) {
    const ansLink = r.solRelFromRoot ? `${r.ansStatus} ([Giải](./${encodeURI(r.solRelFromRoot)}))` : r.ansStatus;
    topicLines.push(`| **${r.num}** | [${r.cleanName}](${linkTarget(r)}) | ${r.langLabel} | ${r.sizeHuman} | ${ansLink} | [Ngày ${String(r.day).padStart(2, '0')}](./Lo_trinh_21_ngay/${r.dayFolder}/Bai_hoc.md) |`);
  }
  topicLines.push('');
}
writeMdAndHtml({
  outDir: OUT_ROOT,
  mdName: '00_Phan_loai_theo_kien_thuc.md',
  mdContent: topicLines.join('\n'),
  title: 'Phân loại Tài liệu theo Kiến thức / Chuyên đề',
  breadcrumb: 'Mục lục Chuyên đề',
  assetPrefix: './assets',
  backHref: './index.html'
});

const langBuckets = [
  { key: 'ZH-VI', label: 'Song ngữ Trung–Việt (PDF biên soạn mới & Guide tra cứu 202–244p)' },
  { key: 'VI', label: 'Tiếng Việt (Sổ tay 136 CT, Lý thuyết nền, Chữa viết tay & Bộ 8 đề VI)' },
  { key: 'ZH', label: 'Tiếng Trung (Từ vựng 221 từ có Pinyin, Chế bản sạch zh-Hans & Đề/Giáo trình ZH)' },
  { key: 'EN', label: 'Tiếng Anh (Bài giảng, Bài luyện & Kho đề EN — ẩn khi bật Lộ trình Việt–Trung)' },
  { key: 'IMG', label: 'Hình ảnh Bảng công thức (Tiếng Việt)' }
];
const langLines = [
  `# Phân loại tài liệu theo Ngôn ngữ`,
  '',
  `> Đầy đủ **5 nhóm ngôn ngữ** (\`ZH-VI\`, \`VI\`, \`ZH\`, \`EN\`, \`IMG\`). Khi học theo [Lộ trình Việt–Trung](./Lo_trinh_21_ngay_VI_ZH/Ngay_01_Tu_vung_va_Bang_cong_thuc/Bai_hoc.md), toàn bộ file thuần Tiếng Anh đã được lược bỏ tự động.`,
  ''
];
for (const b of langBuckets) {
  const list = allRecords.filter((r) => r.lang === b.key);
  if (list.length === 0) continue;
  langLines.push(`## ${b.label} — ${list.length} file`);
  langLines.push(`| STT | File học tập | Chuyên đề | Vai trò | Ngày học | Hướng dẫn giải |`);
  langLines.push(`| :---: | :--- | :--- | :--- | :---: | :--- |`);
  for (const r of list) {
    const solCell = r.solRelFromRoot ? `[Mở lời giải](./${encodeURI(r.solRelFromRoot)})` : r.ansStatus;
    langLines.push(`| **${r.num}** | [${r.cleanName}](${linkTarget(r)}) | ${r.topic} | ${r.role} | [Ngày ${String(r.day).padStart(2, '0')}](./Lo_trinh_21_ngay/${r.dayFolder}/Bai_hoc.md) | ${solCell} |`);
  }
  langLines.push('');
}
writeMdAndHtml({
  outDir: OUT_ROOT,
  mdName: '00_Phan_loai_theo_ngon_ngu.md',
  mdContent: langLines.join('\n'),
  title: 'Phân loại Tài liệu theo Ngôn ngữ',
  breadcrumb: 'Mục lục Ngôn ngữ',
  assetPrefix: './assets',
  backHref: './index.html'
});

// 7. Build CBT Bank -> tiny metadata index (assets/cbt_data.js) + lazy per-set JS files (assets/cbt/*.js)
const publicRecords = allRecords.map(({ _srcPath, ...pub }) => pub);
const cbtBank = buildCbtBank(DAYS, publicRecords);
const cbtDir = path.join(OUT_ROOT, 'assets', 'cbt');
fs.mkdirSync(cbtDir, { recursive: true });
const cbtMeta = {};
for (const [id, setObj] of Object.entries(cbtBank)) {
  cbtMeta[id] = {
    id: setObj.id,
    mode: setObj.mode,
    slug: setObj.slug,
    count: (setObj.questions || []).length,
    timeMin: setObj.timeMin || 45,
    title: setObj.title
  };
  fs.writeFileSync(
    path.join(cbtDir, `${id}.js`),
    `window.CSCA_CBT_DATA = window.CSCA_CBT_DATA || {}; window.CSCA_CBT_DATA[${JSON.stringify(id)}] = ${JSON.stringify(setObj)};\n`,
    'utf8'
  );
}
fs.writeFileSync(
  path.join(OUT_ROOT, 'assets', 'cbt_data.js'),
  `window.CSCA_CBT_META = ${JSON.stringify(cbtMeta)};\n`,
  'utf8'
);

// Generate full-screen static CBT exam pages under thi-cbt/<slug>/index.html + thi-cbt/so-loi-sai/index.html
const cbtPageCount = buildCbtPages(OUT_ROOT, cbtBank, { days: DAYS });

// Clean static folder/query routing on Cloudflare Pages
if (IS_WEB) {
  const redirects = [
    ...DAYS.map((d) => `/ngay-${String(d.day).padStart(2, '0')} /index.html?ngay=${d.folder} 200`),
    ...DAYS.map((d) => `/${d.folder} /index.html?ngay=${d.folder} 200`),
    '/so-loi-sai /index.html?view=mistakes 200',
    '/tu-vung /index.html?view=vocab 200'
  ].join('\n') + '\n';
  fs.writeFileSync(path.join(OUT_ROOT, '_redirects'), redirects, 'utf8');
}

const dashboardPayload = {
  isWebTarget: IS_WEB,
  releaseBaseUrl: RELEASE_BASE_URL,
  days: dayViewPayload,
  records: publicRecords,
  vocab: VOCAB,
  patterns: PATTERNS,
  stats: {
    totalFiles: allRecords.length,
    totalMB: (totalBytes / (1024 * 1024)).toFixed(2),
    bilingualCount,
    solCount: solutionFilesOnDisk.length,
    vocabCount: VOCAB.length,
    cbtCount: Object.keys(cbtBank).length
  }
};
fs.writeFileSync(path.join(OUT_ROOT, 'index.html'), buildDashboardHtml(dashboardPayload, escapeHtml), 'utf8');

console.log(`Built ${IS_WEB ? 'WEB (Cloudflare Pages)' : 'FULL OFFLINE'} pack at: ${OUT_ROOT}`);
console.log(`Files: ${allRecords.length} (${bilingualCount} ZH-VI), Solutions: ${solutionFilesOnDisk.length}, Content: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);

// 8. Package ZIP only on full offline Windows build
if (!IS_WEB) {
  if (fs.existsSync(ZIP_OUT)) fs.rmSync(ZIP_OUT, { force: true });
  execFileSync('powershell.exe', [
    '-NoProfile',
    '-Command',
    `Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${OUT_ROOT}', '${ZIP_OUT}', [System.IO.Compression.CompressionLevel]::Optimal, $false)`
  ], { stdio: 'inherit' });
  const zipSizeMB = (fs.statSync(ZIP_OUT).size / (1024 * 1024)).toFixed(2);
  console.log(`Packaged ZIP: ${ZIP_OUT} (${zipSizeMB} MB)`);
}
