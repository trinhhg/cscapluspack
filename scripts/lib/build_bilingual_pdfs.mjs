import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { renderMathMarkdown, escapeHtml } from './render_html.mjs';

const ROOT = 'C:\\Users\\Trinh Hg\\.gemini\\antigravity\\scratch\\csca-math-study-pack';
const KATEX_DIST = path.join(ROOT, 'node_modules', 'katex', 'dist');
const OUT_PDF_DIR = path.join(ROOT, 'scripts', 'generated_pdfs');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

export function buildPdfHtml({ title, subtitle = '', badge = 'CSCA MATH 75+', bodyMd = '', bodyHtml = '', compact = false }) {
  const katexCssUrl = pathToFileURL(path.join(KATEX_DIST, 'katex.min.css')).href;
  const rendered = bodyHtml || renderMathMarkdown(bodyMd, { rewriteMdLinks: false });

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="${katexCssUrl}">
<style>
  @page {
    size: A4;
    margin: ${compact ? '9mm 10mm 10mm 10mm' : '15mm 14mm 16mm 14mm'};
  }
  * { box-sizing: border-box; }
  .katex { white-space: nowrap; font-size: 0.98em; }
  p, li, td, .li-main, .li-sub { overflow-wrap: break-word; }
  html, body {
    margin: 0; padding: 0;
    background: #ffffff;
    color: #0f172a;
    font-family: 'Noto Sans SC', 'Microsoft YaHei', 'PingFang SC', 'Segoe UI', Arial, sans-serif;
    font-size: ${compact ? '9.2pt' : '10.3pt'};
    line-height: ${compact ? '1.38' : '1.52'};
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .doc-banner {
    border-bottom: 2.5px solid #0d9488;
    padding-bottom: ${compact ? '6px' : '10px'};
    margin-bottom: ${compact ? '8px' : '14px'};
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 12px;
  }
  .doc-banner .badge {
    display: inline-block;
    background: #0d9488;
    color: #ffffff;
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 2px 8px;
    border-radius: 999px;
    margin-bottom: 4px;
  }
  .doc-banner h1 {
    margin: 0;
    font-size: ${compact ? '13.5pt' : '15.5pt'};
    color: #0f172a;
    line-height: 1.25;
  }
  .doc-banner .sub {
    margin: 3px 0 0;
    font-size: ${compact ? '8.2pt' : '9pt'};
    color: #475569;
  }
  .doc-banner .brand {
    font-size: 8pt;
    color: #0f766e;
    font-weight: 600;
    white-space: nowrap;
  }
  h2 {
    font-size: ${compact ? '10.5pt' : '12.2pt'};
    color: #0f766e;
    border-left: 4px solid #0d9488;
    padding-left: 8px;
    margin: ${compact ? '8px 0 5px' : '16px 0 8px'};
    page-break-after: avoid;
  }
  h3 {
    font-size: ${compact ? '9.6pt' : '10.8pt'};
    color: #1e293b;
    margin: ${compact ? '6px 0 3px' : '12px 0 5px'};
    page-break-after: avoid;
  }
  p { margin: ${compact ? '3px 0' : '5px 0'}; }
  ul, ol { margin: ${compact ? '3px 0' : '6px 0'}; padding-left: 20px; }
  li { margin: ${compact ? '1.5px 0' : '4px 0'}; }
  ol.q-list { padding-left: 24px; margin: ${compact ? '4px 0' : '10px 0'}; }
  ol.q-list > li {
    margin: ${compact ? '5px 0 7px' : '10px 0 13px'};
    padding-bottom: ${compact ? '4px' : '8px'};
    border-bottom: 1px dashed #e2e8f0;
    page-break-inside: avoid;
  }
  ol.q-list > li:nth-child(10n):not(:last-child) {
    margin-bottom: ${compact ? '14px' : '26px'};
    padding-bottom: ${compact ? '8px' : '16px'};
    border-bottom: 2px solid #0d9488;
  }
  ol.q-list > li::marker { font-weight: 700; color: #0f766e; }
  .li-main { color: #0f172a; }
  .li-sub { margin-top: 3px; color: #334155; font-size: 0.94em; }
  .li-sub.li-opts { margin-top: 4px; color: #0f172a; font-size: 0.96em; }
  blockquote {
    margin: ${compact ? '5px 0' : '9px 0'};
    padding: ${compact ? '5px 9px' : '8px 12px'};
    background: #f0fdfa;
    border-left: 3.5px solid #0d9488;
    border-radius: 4px;
    color: #134e4a;
    page-break-inside: avoid;
  }
  blockquote.trap, .trap-box {
    background: #fef2f2;
    border-left-color: #dc2626;
    color: #7f1d1d;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin: ${compact ? '5px 0' : '9px 0'};
    font-size: ${compact ? '8.2pt' : '9.2pt'};
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: ${compact ? '3px 5px' : '5px 7px'};
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
  }
  tr { page-break-inside: avoid; }
  code {
    font-family: Consolas, 'Courier New', monospace;
    background: #f1f5f9;
    color: #0f766e;
    padding: 1px 4px;
    border-radius: 3px;
    font-size: 0.9em;
  }
  .q-block {
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: ${compact ? '4px 7px' : '7px 10px'};
    margin: ${compact ? '4px 0' : '7px 0'};
    background: #ffffff;
    page-break-inside: avoid;
  }
  .q-zh { color: #0f172a; font-weight: 500; }
  .q-vi { color: #334155; font-size: 0.93em; margin-top: 2px; }
  .opts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3px 12px;
    margin-top: 4px;
  }
  .opts.col4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .opts.col1 { grid-template-columns: 1fr; }
  .svg-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
    margin: 10px 0;
    page-break-inside: avoid;
  }
  .svg-card {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px;
    background: #ffffff;
    text-align: center;
    page-break-inside: avoid;
  }
  .svg-card .cap { font-size: 8.5pt; font-weight: 600; color: #334155; margin-top: 4px; }
  .katex { font-size: 1.02em; }
  .katex-display { margin: 5px 0; }
  .cheat-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .cheat-card {
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 6px 8px;
    background: #f8fafc;
    page-break-inside: avoid;
  }
  .cheat-card h3 { margin: 0 0 4px; font-size: 9.4pt; color: #0f766e; border-bottom: 1px solid #cbd5e1; padding-bottom: 2px; }
  hr { border: 0; border-top: 1px solid #e2e8f0; margin: 10px 0; }
</style>
</head>
<body>
  <div class="doc-banner">
    <div>
      <span class="badge">${escapeHtml(badge)}</span>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<p class="sub">${escapeHtml(subtitle)}</p>` : ''}
    </div>
    <div class="brand">CSCA 75+ Study Pack</div>
  </div>
  <main>
    ${rendered}
  </main>
</body>
</html>`;
}

export function renderPdfFromHtml(htmlContent, outPdfFilename) {
  fs.mkdirSync(OUT_PDF_DIR, { recursive: true });
  const outPdfPath = path.isAbsolute(outPdfFilename)
    ? outPdfFilename
    : path.join(OUT_PDF_DIR, outPdfFilename);
  fs.mkdirSync(path.dirname(outPdfPath), { recursive: true });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'csca-pdf-'));
  const htmlPath = path.join(tmpDir, 'doc.html');
  const userDataDir = path.join(tmpDir, 'edge-profile');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');

  try {
    execFileSync(
      EDGE_PATH,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        `--user-data-dir=${userDataDir}`,
        '--no-pdf-header-footer',
        `--print-to-pdf=${outPdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'pipe', timeout: 60000 }
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  if (!fs.existsSync(outPdfPath) || fs.statSync(outPdfPath).size < 1024) {
    throw new Error(`Failed to generate valid PDF: ${outPdfPath}`);
  }
  return outPdfPath;
}

export function appendQuickAnswerFromSolution(bodyMd, solutionFile) {
  if (!solutionFile) return bodyMd;
  const solPath = path.join(ROOT, 'scripts', 'content', 'solutions', solutionFile);
  if (!fs.existsSync(solPath)) return bodyMd;
  const solTxt = fs.readFileSync(solPath, 'utf8');
  const startMatch = solTxt.match(/##\s*(?:Bảng đáp án nhanh|Bảng đáp án chuẩn)/i);
  if (!startMatch) return bodyMd;
  const afterStart = solTxt.slice(startMatch.index);
  const endIdx = afterStart.search(/\n---|\n##\s+(?:Phần|Bài|Hướng dẫn|Chiến thuật)/i);
  const keyBlock = (endIdx > 0 ? afterStart.slice(0, endIdx) : afterStart).trim();
  return `${bodyMd.trim()}\n\n---\n\n${keyBlock.replace(/^##\s+.+/, '## 参考答案 · Bảng Đáp Án Chốt Nhanh')}\n`;
}

export function renderPdfDoc(opts) {
  const html = buildPdfHtml(opts);
  return renderPdfFromHtml(html, opts.outFile);
}
