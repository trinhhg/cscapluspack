import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const ROOT = 'C:\\Users\\Trinh Hg\\.gemini\\antigravity\\scratch\\csca-math-study-pack';
const items = JSON.parse(fs.readFileSync(path.join(ROOT, '_downloads', 'download_report.json'), 'utf8'));
const out = [];

for (let i = 0; i < items.length; i++) {
  const it = items[i];
  if (!it.rawName.endsWith('.pdf')) {
    out.push({ idx: i + 1, id: it.id, rawName: it.rawName, pages: 1, ansPages: [], p1: 'IMAGE' });
    continue;
  }
  if (it.id === '1U4Px34YONb-BcJytt9yz9g3iaw8uOd15') {
    out.push({ idx: i + 1, id: it.id, rawName: it.rawName, pages: 202, ansPages: ['scanned_book'], p1: 'Scanned Chinese textbook (202 pages)' });
    continue;
  }
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(it.localCache)), verbosity: 0 }).promise;
  const ansPages = [];
  let p1 = '';
  for (let p = 1; p <= doc.numPages; p++) {
    const pg = await doc.getPage(p);
    const tc = await pg.getTextContent();
    const s = tc.items.map((x) => x.str).join(' ').replace(/\s+/g, ' ');
    if (p === 1) p1 = s.slice(0, 180);
    if (/(đáp án|lời giải|answer key|reference answers|detailed solution|参考答案|答案|解析|hướng dẫn giải|chọn [abcd]|select [abcd]|correct answer)/i.test(s)) {
      ansPages.push(p);
    }
  }
  out.push({ idx: i + 1, id: it.id, rawName: it.rawName, pages: doc.numPages, ansPages, p1 });
  console.log(`${i + 1} | ${doc.numPages}p | ansPages=${JSON.stringify(ansPages)} | ${it.rawName}`);
}

fs.writeFileSync(path.join(ROOT, '_downloads', 'pdf_scan_details.json'), JSON.stringify(out, null, 2), 'utf8');
