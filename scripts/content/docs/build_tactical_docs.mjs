import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPdfDoc } from '../../lib/build_bilingual_pdfs.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../../..');
const DOCS_DIR = __dirname;

// 1. Generate 00_50_Mau_cau_va_Bay_de_thi_ZH.md from single source of truth: exam_patterns_50.json
const patterns = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'scripts/content/exam_patterns_50.json'), 'utf8')
);

const byCat = new Map();
for (const p of patterns) {
  if (!byCat.has(p.category)) byCat.set(p.category, []);
  byCat.get(p.category).push(p);
}

const patMd = [
  '# 50 Mẫu Câu Đề Thi & Bẫy Ngôn Ngữ Toán CSCA Tiếng Trung',
  '',
  `> Tổng hợp **${patterns.length} cấu trúc câu lệnh, liên từ logic và từ khóa bẫy kinh điển** hay xuất hiện trong đề thi CSCA Toán bằng Tiếng Trung. Học thuộc 50 mẫu này giúp bạn đọc hiểu >95% đề thi thật mà không cần từ điển. Pinyin từng mẫu có sẵn trong **Sheet \`Mau_Cau_De_Thi_ZH\`** của Excel và trên tab **🧠 Luyện Từ vựng & Pinyin** của \`index.html\`.`,
  ''
];

for (const [cat, list] of byCat.entries()) {
  patMd.push(`## ${cat} (${list.length} mẫu)`, '');
  patMd.push('| STT | Mẫu câu Tiếng Trung (Hán tự) | Pinyin | Nghĩa Tiếng Việt | Bẫy thường gặp & Ví dụ minh họa |');
  patMd.push('| :---: | :--- | :--- | :--- | :--- |');
  for (const p of list) {
    patMd.push(
      `| **${p.id}** | **${p.zh}** | *${p.pinyin}* | ${p.vi} | ${p.trap}<br>📌 *VD:* ${p.exampleZh} (*${p.exampleVi}*) |`
    );
  }
  patMd.push('');
}

const patMdPath = path.join(DOCS_DIR, '00_50_Mau_cau_va_Bay_de_thi_ZH.md');
fs.writeFileSync(patMdPath, patMd.join('\n'), 'utf8');

// 1b. Generate 01_ZH_VI_Tu_vung_Toan_hoc_CSCA_Tong_hop.md from single source of truth: vocab_data.json
const vocabList = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'scripts/vocab_data.json'), 'utf8')
);
const vocabByGroup = new Map();
for (const v of vocabList) {
  if (!vocabByGroup.has(v.day)) vocabByGroup.set(v.day, []);
  vocabByGroup.get(v.day).push(v);
}

const vocabMd = [
  `# Tổng Hợp ${vocabList.length} Từ Vựng Toán Học CSCA Đầy Đủ (Trung – Pinyin – Việt – Anh)`,
  '',
  `> **Bản Tổng Hợp Toàn Bộ Từ Vựng** (${vocabList.length} thuật ngữ rút trực tiếp từ đề thi thật & toàn bộ kho bài tập Tiếng Trung CSCA). Mỗi ngày học trong Lộ trình 21 Ngày đều có thêm **bản lọc Từ vựng sẽ gặp trong ngày** kèm chế độ **Ẩn/Hiện Pinyin** trên \`index.html\` và \`00_Tu_vung_Toan_CSCA.xlsx\`.`,
  ''
];

const escCell = (s) => String(s ?? '').replace(/\|/g, '\\|');
let vIdx = 0;
for (const [grp, list] of vocabByGroup.entries()) {
  vocabMd.push(`## ${grp} (${list.length} từ)`, '');
  vocabMd.push('| STT | Chữ Hán (ZH) | Pinyin | Nghĩa Tiếng Việt | Tiếng Anh & Ký hiệu | Gặp ở Ngày |');
  vocabMd.push('| :---: | :---: | :--- | :--- | :--- | :--- |');
  for (const v of list) {
    vIdx++;
    const daysTxt = Array.isArray(v.days) ? v.days.map((n) => `N${String(n).padStart(2, '0')}`).join(', ') : '';
    vocabMd.push(`| **${vIdx}** | **${escCell(v.zh)}** | \`${escCell(v.pinyin)}\` | ${escCell(v.vi)} | ${escCell(v.en)} | ${daysTxt} |`);
  }
  vocabMd.push('');
}

const vocabMdPath = path.join(DOCS_DIR, '01_ZH_VI_Tu_vung_Toan_hoc_CSCA_Tong_hop.md');
fs.writeFileSync(vocabMdPath, vocabMd.join('\n'), 'utf8');

function stripH1(s) {
  return s.replace(/^#\s+[^\r\n]+\r?\n+/, '');
}

// 2. Compile tactical & core reference PDFs into scripts/generated_pdfs/
const TACTICAL_PDFS = [
  {
    src: '00_50_Mau_cau_va_Bay_de_thi_ZH.md',
    outFile: '00_50_Mau_cau_va_Bay_de_thi_ZH.pdf',
    title: '50 Mẫu Câu Đề Thi & Bẫy Toán CSCA Tiếng Trung',
    subtitle: 'Bộ 50 cấu trúc đề thi chuẩn ZH • Pinyin • Nghĩa Việt • Bẫy sai kinh điển & Ví dụ KaTeX',
    badge: 'TÀI LIỆU CHIẾN THUẬT #01',
    compact: false
  },
  {
    src: '00_Doi_chieu_CSCA_Syllabus_2025.md',
    outFile: '00_Doi_chieu_CSCA_Syllabus_2025.pdf',
    title: 'Bảng Đối Chiếu 100% Đề Cương Chính Thức CSCA Toán 2025',
    subtitle: 'Mapping CSCA Syllabus 2025 ↔ Lộ trình 21 Ngày, Kho Hướng dẫn giải & Bù lỗ hổng Giáo trình 48',
    badge: 'TÀI LIỆU CHIẾN THUẬT #02',
    compact: false
  },
  {
    src: '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.md',
    outFile: '00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.pdf',
    title: 'Tờ Công Thức & Từ Khóa Song Ngữ Việt – Trung Cấp Tốc Trước Giờ G',
    subtitle: 'Tổng hợp 12 chuyên đề CSCA + Top từ vựng bẫy đề Tiếng Trung (Bản in gọn 1–2 trang A4)',
    badge: 'CHEATSHEET TRƯỚC GIỜ THI',
    compact: true
  },
  {
    src: '01_ZH_VI_Tu_vung_Toan_hoc_CSCA_Tong_hop.md',
    outFile: '01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf',
    title: `Từ Vựng Toán Học CSCA Tổng Hợp (${vocabList.length} Từ · Đủ Pinyin)`,
    subtitle: 'Bản Tổng hợp toàn bộ Chữ Hán – Pinyin – Nghĩa Việt – Tiếng Anh – Ngày áp dụng (Đồng bộ Excel & Web)',
    badge: 'FILE 01 · TỔNG HỢP TỪ VỰNG ZH–VI',
    compact: false
  },
  {
    src: '02_VI_So_tay_Toan_CSCA.md',
    outFile: '02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf',
    title: 'Sổ Tay 136 Công Thức Giải Nhanh & Cẩm Nang Tính Tay CSCA',
    subtitle: 'Chế bản sạch chuẩn KaTeX · Gắn mã CT #1–#136 theo từng Ngày học + Mẹo tính tay không máy tính',
    badge: 'FILE 02 · SỔ TAY CÔNG THỨC & TÍNH TAY',
    compact: false
  }
];

for (const doc of TACTICAL_PDFS) {
  const mdText = fs.readFileSync(path.join(DOCS_DIR, doc.src), 'utf8');
  const outPath = renderPdfDoc({
    outFile: doc.outFile,
    title: doc.title,
    subtitle: doc.subtitle,
    badge: doc.badge,
    bodyMd: stripH1(mdText),
    compact: doc.compact
  });
  console.log('Compiled tactical PDF:', path.basename(outPath));
}
