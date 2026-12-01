import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const ROOT = 'C:\\Users\\Trinh Hg\\.gemini\\antigravity\\scratch\\csca-math-study-pack';
const REPORT_PATH = path.join(ROOT, '_downloads', 'download_report.json');
const AUDIT_OUT = path.join(ROOT, '_downloads', 'pdf_audit.json');

const items = JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8'));

const results = [];
for (let idx = 0; idx < items.length; idx++) {
  const item = items[idx];
  const ext = path.extname(item.safeName).toLowerCase();
  if (ext !== '.pdf') {
    results.push({ idx: idx + 1, id: item.id, rawName: item.rawName, type: ext, pages: 1, hasAnswersHint: 'image_formula' });
    continue;
  }
  try {
    const data = new Uint8Array(fs.readFileSync(item.localCache));
    const doc = await pdfjsLib.getDocument({ data, verbosity: 0 }).promise;
    const numPages = doc.numPages;
    let firstText = '';
    let lastText = '';
    for (let p = 1; p <= Math.min(2, numPages); p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      firstText += tc.items.map((t) => t.str).join(' ') + '\n';
    }
    for (let p = Math.max(1, numPages - 2); p <= numPages; p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      lastText += tc.items.map((t) => t.str).join(' ') + '\n';
    }
    const combinedTail = lastText.toLowerCase();
    const hasAnswerMarkers = /(đáp án|lời giải|hướng dẫn giải|answer key|reference answers|solutions|参考答案|答案|解析)/.test(combinedTail);
    const hasSampleChars = firstText.trim().length > 20;
    results.push({
      idx: idx + 1,
      id: item.id,
      rawName: item.rawName,
      pages: numPages,
      textExtractable: hasSampleChars,
      hasAnswerMarkers,
      firstSnippet: firstText.replace(/\s+/g, ' ').slice(0, 180),
      lastSnippet: lastText.replace(/\s+/g, ' ').slice(-200)
    });
    console.log(`[${idx + 1}/51] pages=${numPages} text=${hasSampleChars} ans=${hasAnswerMarkers} | ${item.rawName}`);
  } catch (err) {
    results.push({ idx: idx + 1, id: item.id, rawName: item.rawName, error: err.message });
    console.log(`[${idx + 1}/51] ERR=${err.message} | ${item.rawName}`);
  }
}

fs.writeFileSync(AUDIT_OUT, JSON.stringify(results, null, 2), 'utf8');
console.log('Audit saved to', AUDIT_OUT);
