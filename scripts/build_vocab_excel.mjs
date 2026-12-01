import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ExcelJS from 'exceljs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const VOCAB_JSON = path.join(ROOT, 'scripts', 'vocab_data.json');
const PATTERNS_JSON = path.join(ROOT, 'scripts', 'content', 'exam_patterns_50.json');
const OUT_XLSX = path.join(ROOT, 'dist', 'CSCA_75_Plus_Study_Pack_21_Ngay', '00_Tu_vung_Toan_CSCA.xlsx');

export const VOCAB = JSON.parse(fs.readFileSync(VOCAB_JSON, 'utf8'));
export const PATTERNS = JSON.parse(fs.readFileSync(PATTERNS_JSON, 'utf8'));

export async function buildVocabWorkbook(outPath = OUT_XLSX) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const wb = new ExcelJS.Workbook();
  wb.creator = 'CSCA 75+ Study Pack';
  wb.created = new Date();

  const thinBorder = {
    top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
    right: { style: 'thin', color: { argb: 'FFE2E8F0' } }
  };

  // Hidden Sheet: _Data (dynamic VOCAB.length terms)
  const wsData = wb.addWorksheet('_Data', { state: 'hidden' });
  wsData.addRow(['STT', 'Hanzi', 'NghiaChuan', 'Pinyin', 'NghiaPipe', 'English', 'DayTopic', 'DaysList']);
  VOCAB.forEach((v, i) => {
    const pipe = '|' + [...new Set([v.vi.toLowerCase(), ...(v.alt || []).map((a) => a.toLowerCase())])].join('|') + '|';
    const daysStr = Array.isArray(v.days) ? v.days.map((n) => `N${String(n).padStart(2, '0')}`).join(', ') : '';
    wsData.addRow([i + 1, v.zh, v.vi, v.pinyin, pipe, v.en, v.day, daysStr]);
  });

  // Hidden Sheet: _DataPatterns (for 50 exam patterns)
  const wsPatData = wb.addWorksheet('_DataPatterns', { state: 'hidden' });
  wsPatData.addRow(['ID', 'Category', 'ZH', 'Pinyin', 'VI', 'Trap', 'ExampleZH', 'ExampleVI']);
  PATTERNS.forEach((p) => {
    wsPatData.addRow([p.id, p.category, p.zh, p.pinyin, p.vi, p.trap, p.exampleZh, p.exampleVi]);
  });

  // Sheet 1: Luyen_Tu_Vung
  const ws = wb.addWorksheet('Luyen_Tu_Vung', {
    views: [{ state: 'frozen', ySplit: 6 }]
  });

  ws.mergeCells('A1:L1');
  ws.getCell('A1').value = 'LUYỆN TỪ VỰNG TOÁN HỌC CSCA (TIẾNG TRUNG — TIẾNG VIỆT — PINYIN)';
  ws.getCell('A1').font = { name: 'Segoe UI', size: 14, bold: true, color: { argb: 'FFFFFFFF' } };
  ws.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
  ws.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };
  ws.getRow(1).height = 32;

  ws.mergeCells('A2:L2');
  ws.getCell('A2').value = 'Hướng dẫn: Nhập chữ Hán (cột D) và nghĩa Tiếng Việt (cột F) để tự chấm ĐÚNG/SAI. Cả Pinyin (H→I) và Nghĩa gợi ý (J→K) đều mặc định ẨN — chọn "Xem" khi quên rồi đổi lại "Ẩn".';
  ws.getCell('A2').font = { name: 'Segoe UI', size: 10, italic: true, color: { argb: 'FF1E293B' } };
  ws.getCell('A2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEFF6FF' } };
  ws.getCell('A2').alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  ws.getRow(2).height = 24;

  // Control row 3
  ws.getCell('A3').value = 'Chế độ cột Từ gốc (C):';
  ws.mergeCells('A3:B3');
  ws.getCell('A3').font = { name: 'Segoe UI', size: 10, bold: true };
  ws.getCell('A3').alignment = { vertical: 'middle', horizontal: 'right' };

  ws.getCell('C3').value = 'Hiện chữ Hán';
  ws.getCell('C3').font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FF1D4ED8' } };
  ws.getCell('C3').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDBEAFE' } };
  ws.getCell('C3').alignment = { vertical: 'middle', horizontal: 'center' };
  ws.getCell('C3').dataValidation = {
    type: 'list',
    allowBlank: false,
    formulae: ['"Hiện chữ Hán,Ẩn để tự test viết"']
  };

  const lastRow = 6 + VOCAB.length;
  ws.getCell('D3').value = 'Tổng số từ:';
  ws.getCell('D3').font = { name: 'Segoe UI', size: 10, bold: true };
  ws.getCell('D3').alignment = { vertical: 'middle', horizontal: 'right' };
  ws.getCell('E3').value = VOCAB.length;
  ws.getCell('E3').font = { name: 'Segoe UI', size: 11, bold: true };
  ws.getCell('E3').alignment = { vertical: 'middle', horizontal: 'center' };

  ws.getCell('F3').value = 'Đúng chữ Hán:';
  ws.getCell('F3').font = { name: 'Segoe UI', size: 10, bold: true };
  ws.getCell('F3').alignment = { vertical: 'middle', horizontal: 'right' };
  ws.getCell('G3').value = { formula: `COUNTIF(E7:E${lastRow},"✅ ĐÚNG")` };
  ws.getCell('G3').font = { name: 'Segoe UI', size: 11, bold: true, color: { argb: 'FF15803D' } };
  ws.getCell('G3').alignment = { vertical: 'middle', horizontal: 'center' };

  ws.getCell('H3').value = 'Đúng nghĩa:';
  ws.getCell('H3').font = { name: 'Segoe UI', size: 10, bold: true };
  ws.getCell('H3').alignment = { vertical: 'middle', horizontal: 'right' };
  ws.getCell('I3').value = { formula: `COUNTIF(G7:G${lastRow},"✅ ĐÚNG")` };
  ws.getCell('I3').font = { name: 'Segoe UI', size: 11, bold: true, color: { argb: 'FF15803D' } };
  ws.getCell('I3').alignment = { vertical: 'middle', horizontal: 'center' };

  ws.mergeCells('J3:L3');
  ws.getCell('J3').value = { formula: `"Đạt nghĩa: "&TEXT(COUNTIF(G7:G${lastRow},"✅ ĐÚNG")/${VOCAB.length},"0%")` };
  ws.getCell('J3').font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FF1E3A8A' } };
  ws.getCell('J3').alignment = { vertical: 'middle', horizontal: 'center' };
  ws.getRow(3).height = 24;

  ws.mergeCells('A4:L4');
  ws.getCell('A4').value = 'Mẹo tự test: Đổi C3 thành "Ẩn để tự test viết" để che chữ Hán; cột H (Pinyin) & J (Nghĩa) mặc định "Ẩn" để tránh nhìn trước đáp án.';
  ws.getCell('A4').font = { name: 'Segoe UI', size: 9.5, color: { argb: 'FF475569' } };
  ws.getRow(4).height = 20;
  ws.getRow(5).height = 8;

  const headerRow = ws.getRow(6);
  headerRow.values = [
    'STT',
    'Ngày / Chuyên đề',
    'Từ vựng tiếng Trung',
    'Nhập từ (ZH)',
    'Đáp án Từ',
    'Nhập nghĩa (VI)',
    'Đáp án Nghĩa',
    'Bấm xem Pinyin',
    'Pinyin (Cách đọc)',
    'Bấm xem Nghĩa',
    'Nghĩa Tiếng Việt (Mặc định ẩn)',
    'Gợi ý (Tiếng Anh / Ký hiệu)'
  ];
  headerRow.height = 28;
  headerRow.eachCell((cell) => {
    cell.font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = thinBorder;
  });

  VOCAB.forEach((v, idx) => {
    const r = 7 + idx;
    const dr = 2 + idx;
    const row = ws.getRow(r);
    row.height = 23;
    row.getCell(1).value = idx + 1;
    row.getCell(2).value = v.day;
    row.getCell(3).value = { formula: `IF($C$3="Ẩn để tự test viết","•••• (Đang ẩn)",_Data!B${dr})` };
    row.getCell(4).value = '';
    row.getCell(5).value = { formula: `IF(TRIM(D${r})="","",IF(TRIM(D${r})=_Data!B${dr},"✅ ĐÚNG","❌ SAI"))` };
    row.getCell(6).value = '';
    row.getCell(7).value = { formula: `IF(TRIM(F${r})="","",IF(ISNUMBER(SEARCH("|"&LOWER(TRIM(F${r}))&"|",_Data!E${dr})),"✅ ĐÚNG","❌ SAI"))` };
    row.getCell(8).value = 'Ẩn';
    row.getCell(9).value = { formula: `IF(H${r}="Xem",_Data!D${dr},"🔒 Chọn 'Xem'")` };
    row.getCell(10).value = 'Ẩn';
    row.getCell(11).value = { formula: `IF(J${r}="Xem",_Data!C${dr},"🔒 Chọn 'Xem'")` };
    row.getCell(12).value = v.en;

    const dvToggle = { type: 'list', allowBlank: false, formulae: ['"Ẩn,Xem"'] };
    row.getCell(8).dataValidation = dvToggle;
    row.getCell(10).dataValidation = dvToggle;

    for (let c = 1; c <= 12; c++) {
      const cell = row.getCell(c);
      cell.font = { name: c === 3 || c === 4 ? 'Microsoft YaHei' : 'Segoe UI', size: c === 3 ? 11 : 10, bold: c === 3 || c === 5 || c === 7 };
      cell.alignment = {
        vertical: 'middle',
        horizontal: [1, 3, 5, 7, 8, 9, 10, 11].includes(c) ? 'center' : 'left',
        indent: [2, 4, 6, 12].includes(c) ? 1 : 0
      };
      cell.border = thinBorder;
      if (c === 4 || c === 6) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFBEB' } };
      } else if (c === 8 || c === 10) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      } else if (c === 9 || c === 11) {
        cell.font = { name: 'Segoe UI', size: 10, color: { argb: 'FF64748B' } };
      }
    }
  });

  const applyCheckFormat = (ref) => ws.addConditionalFormatting({
    ref,
    rules: [
      { type: 'containsText', operator: 'containsText', text: 'ĐÚNG', style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFDCFCE7' } }, font: { color: { argb: 'FF166534' }, bold: true } } },
      { type: 'containsText', operator: 'containsText', text: 'SAI', style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFFEE2E2' } }, font: { color: { argb: 'FF991B1B' }, bold: true } } }
    ]
  });
  applyCheckFormat(`E7:E${lastRow}`);
  applyCheckFormat(`G7:G${lastRow}`);
  ws.addConditionalFormatting({
    ref: `I7:I${lastRow}`,
    rules: [{ type: 'expression', formulae: ['H7="Xem"'], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFDBEAFE' } }, font: { color: { argb: 'FF1E40AF' }, bold: true } } }]
  });
  ws.addConditionalFormatting({
    ref: `K7:K${lastRow}`,
    rules: [{ type: 'expression', formulae: ['J7="Xem"'], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFDCFCE7' } }, font: { color: { argb: 'FF166534' }, bold: true } } }]
  });

  ws.autoFilter = `A6:L${lastRow}`;
  ws.columns = [
    { width: 6 }, { width: 24 }, { width: 20 }, { width: 18 }, { width: 13 },
    { width: 22 }, { width: 13 }, { width: 15 }, { width: 19 }, { width: 15 },
    { width: 24 }, { width: 26 }
  ];

  // Sheet 2: Mau_Cau_De_Thi_ZH (50 real exam sentence structures & traps)
  const wsPat = wb.addWorksheet('Mau_Cau_De_Thi_ZH', {
    views: [{ state: 'frozen', ySplit: 4 }]
  });
  wsPat.mergeCells('A1:I1');
  wsPat.getCell('A1').value = `SỔ TAY ${PATTERNS.length} MẪU CÂU & BẪY ĐỀ THI TOÁN CSCA TIẾNG TRUNG`;
  wsPat.getCell('A1').font = { name: 'Segoe UI', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
  wsPat.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF7C2D12' } };
  wsPat.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };
  wsPat.getRow(1).height = 30;

  wsPat.mergeCells('A2:I2');
  wsPat.getCell('A2').value = 'Hướng dẫn: Tập đọc hiểu trực tiếp cột Mẫu câu (C). Cột Pinyin mặc định ẨN (D→E); chọn "Xem" ở cột D khi cần kiểm tra cách đọc.';
  wsPat.getCell('A2').font = { name: 'Segoe UI', size: 10, italic: true, color: { argb: 'FF475569' } };
  wsPat.getCell('A2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF7ED' } };
  wsPat.getRow(2).height = 22;
  wsPat.getRow(3).height = 6;

  const patHeader = wsPat.getRow(4);
  patHeader.values = [
    'STT', 'Nhóm mẫu câu', 'Mẫu câu đề thi (ZH)', 'Bấm xem Pinyin', 'Pinyin',
    'Nghĩa Tiếng Việt', 'Bẫy sai & Lưu ý đọc đề', 'Ví dụ trong đề (ZH)', 'Dịch ví dụ (VI)'
  ];
  patHeader.height = 28;
  patHeader.eachCell((cell) => {
    cell.font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC2410C' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = thinBorder;
  });

  PATTERNS.forEach((p, idx) => {
    const r = 5 + idx;
    const dr = 2 + idx;
    const row = wsPat.getRow(r);
    row.height = 34;
    row.getCell(1).value = p.id;
    row.getCell(2).value = p.category;
    row.getCell(3).value = p.zh;
    row.getCell(4).value = 'Ẩn';
    row.getCell(5).value = { formula: `IF(D${r}="Xem",_DataPatterns!D${dr},"🔒 Chọn 'Xem'")` };
    row.getCell(6).value = p.vi;
    row.getCell(7).value = p.trap;
    row.getCell(8).value = p.exampleZh;
    row.getCell(9).value = p.exampleVi;

    row.getCell(4).dataValidation = { type: 'list', allowBlank: false, formulae: ['"Ẩn,Xem"'] };
    for (let c = 1; c <= 9; c++) {
      const cell = row.getCell(c);
      cell.font = { name: c === 3 || c === 8 ? 'Microsoft YaHei' : 'Segoe UI', size: c === 3 ? 10.5 : 9.5, bold: c === 3 };
      cell.alignment = { vertical: 'middle', horizontal: c === 1 || c === 4 || c === 5 ? 'center' : 'left', wrapText: true };
      cell.border = thinBorder;
      if (c === 4) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
    }
  });
  wsPat.addConditionalFormatting({
    ref: `E5:E${4 + PATTERNS.length}`,
    rules: [{ type: 'expression', formulae: ['D5="Xem"'], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFDBEAFE' } }, font: { color: { argb: 'FF1E40AF' }, bold: true } } }]
  });
  wsPat.columns = [
    { width: 6 }, { width: 24 }, { width: 32 }, { width: 15 }, { width: 24 },
    { width: 32 }, { width: 38 }, { width: 36 }, { width: 34 }
  ];

  // Sheet 3: Tu_Dien_Tra_Cuu
  const wsRef = wb.addWorksheet('Tu_Dien_Tra_Cuu', { views: [{ state: 'frozen', ySplit: 2 }] });
  wsRef.mergeCells('A1:G1');
  wsRef.getCell('A1').value = `TỪ ĐIỂN TRA CỨU TOÁN HỌC CSCA ĐẦY ĐỦ (${VOCAB.length} THUẬT NGỮ)`;
  wsRef.getCell('A1').font = { name: 'Segoe UI', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
  wsRef.getCell('A1').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F766E' } };
  wsRef.getCell('A1').alignment = { vertical: 'middle', horizontal: 'center' };
  wsRef.getRow(1).height = 30;

  const refHeader = wsRef.getRow(2);
  refHeader.values = ['STT', 'Nhóm chuyên đề', 'Tiếng Trung (ZH)', 'Pinyin (Cách đọc)', 'Nghĩa Tiếng Việt', 'Tiếng Anh & Ký hiệu', 'Gặp ở Ngày học'];
  refHeader.height = 26;
  refHeader.eachCell((cell) => {
    cell.font = { name: 'Segoe UI', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0D9488' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
  });

  VOCAB.forEach((v, idx) => {
    const row = wsRef.getRow(3 + idx);
    row.height = 22;
    const daysStr = Array.isArray(v.days) ? v.days.map((n) => `Ngày ${String(n).padStart(2, '0')}`).join(', ') : v.day;
    row.values = [idx + 1, v.day, v.zh, v.pinyin, v.vi, v.en, daysStr];
    for (let c = 1; c <= 7; c++) {
      const cell = row.getCell(c);
      cell.font = { name: c === 3 ? 'Microsoft YaHei' : 'Segoe UI', size: c === 3 ? 11 : 10, bold: c === 3 };
      cell.alignment = { vertical: 'middle', horizontal: c === 1 || c === 3 ? 'center' : 'left', indent: c === 1 || c === 3 ? 0 : 1 };
      cell.border = thinBorder;
    }
  });
  wsRef.autoFilter = `A2:G${2 + VOCAB.length}`;
  wsRef.columns = [
    { width: 6 }, { width: 26 }, { width: 18 }, { width: 22 }, { width: 28 }, { width: 30 }, { width: 34 }
  ];

  await wb.xlsx.writeFile(outPath);
  return { vocabCount: VOCAB.length, patternCount: PATTERNS.length, outPath };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const customOut = process.argv[2] ? path.resolve(process.argv[2]) : OUT_XLSX;
  const res = await buildVocabWorkbook(customOut);
  console.log(`Built ${res.outPath} (${res.vocabCount} vocab + ${res.patternCount} ZH patterns).`);
}
