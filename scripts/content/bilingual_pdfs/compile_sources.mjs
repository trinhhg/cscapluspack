import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderPdfDoc, appendQuickAnswerFromSolution } from '../../lib/build_bilingual_pdfs.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SOURCES_DIR = path.join(__dirname, 'sources');

const MANIFEST = [
  {
    src: '47_ZH_Tuyen_tap_De_thi_thu_Tong_hop.md',
    outFile: '47_[DE-ZH]_Tuyen_tap_De_thi_thu_CSCA_Tong_hop.pdf',
    title: 'CSCA数学全真模拟试卷汇编（清洁重排中文版）',
    subtitle: 'Tuyển tập Đề thi thử Tổng hợp CSCA Tiếng Trung (Chế bản sạch — 4 phần: Đề 3, Weekly Drills, Bộ 3 Mock, Đề 2) · Không watermark',
    badge: 'FILE 47 · RE-TYPESET ZH'
  },
  {
    src: '49_Dec2025_Real_Exam_va_Syllabus.md',
    outFile: '49_[DE-THAT-EN]_De_thi_that_CSCA_12_2025.pdf',
    title: '2025年12月21日 CSCA数学真题卷（48题）与官方考纲',
    subtitle: 'Đề thi thật CSCA 21/12/2025 (48 câu EN + ZH) & Đề cương CSCA Toán 2025 chính thức · Bản chế bản sạch thay thế bản scan',
    badge: 'FILE 49 · REAL EXAM 12/2025',
    sol: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md'
  },
  {
    src: '03B_ZH_VI_Tap_hop_Ly_thuyet_va_24_cau.md',
    outFile: '03_[ZH-VI]_Tap_hop_Ly_thuyet_va_24_cau.pdf',
    title: '集合与集合运算（核心理论 + 24道精选题 · 中越双语）',
    subtitle: 'Ngày 02 · Tập hợp & Phép toán Tập hợp (Lý thuyết + 24 câu trắc nghiệm + 15 tự luận · Song ngữ ZH–VI)',
    badge: 'NGÀY 02 · SONG NGỮ ZH–VI',
    sol: 'Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md'
  },
  {
    src: '09_ZH_VI_Tinh_don_dieu_49_cau.md',
    outFile: '09_[ZH-VI]_Tinh_don_dieu_49_cau.pdf',
    title: '函数的单调性基础训练（49题 · 中越双语）',
    subtitle: 'Ngày 04 · Tính đơn điệu của hàm số cơ bản (49 câu Song ngữ Trung – Việt · Giữ 100% số liệu File 09)',
    badge: 'NGÀY 04 · SONG NGỮ ZH–VI',
    sol: 'Giai_09_Tinh_don_dieu_co_ban_49_cau.md'
  },
  {
    src: '10_ZH_VI_Tap_xac_dinh_va_Tap_gia_tri_50_cau.md',
    outFile: '10_[ZH-VI]_Tap_xac_dinh_va_Tap_gia_tri_50_cau.pdf',
    title: '函数的定义域与值域专项（50题 · 中越双语）',
    subtitle: 'Ngày 04 · Tập xác định & Tập giá trị hàm số (50 câu Song ngữ Trung – Việt · Giữ 100% số liệu File 10)',
    badge: 'NGÀY 04 · SONG NGỮ ZH–VI',
    sol: 'Giai_10_Tap_xac_dinh_va_Tap_gia_tri_50_cau.md'
  },
  {
    src: '11_12_ZH_VI_Ham_so_mu_va_Logarit_60_cau.md',
    outFile: '11_12_[ZH-VI]_Ham_so_mu_va_Logarit_60_cau.pdf',
    title: '指数函数与对数函数精讲与60题训练（中越双语）',
    subtitle: 'Ngày 05 · Lý thuyết & 60 câu Mũ – Logarit (Song ngữ Trung – Việt · Tổng hợp File 11 & File 12)',
    badge: 'NGÀY 05 · SONG NGỮ ZH–VI',
    sol: 'Giai_11_12_Luy_thua_Logarit_60_cau.md'
  },
  {
    src: '13_ZH_VI_Ham_so_mu_va_Luy_thua_50_cau.md',
    outFile: '13_[ZH-VI]_Ham_so_mu_va_Luy_thua_50_cau.pdf',
    title: '指数函数与幂函数专项训练（50题 · 中越双语）',
    subtitle: 'Ngày 05 · Hàm số mũ & Hàm lũy thừa (50 câu Song ngữ Trung – Việt · Giữ 100% số liệu File 13)',
    badge: 'NGÀY 05 · SONG NGỮ ZH–VI',
    sol: 'Giai_13_Ham_so_mu_va_Luy_thua_50_cau.md'
  },
  {
    src: '15_ZH_VI_Gia_tri_luong_giac_14_cau.md',
    outFile: '15_[ZH-VI]_Gia_tri_luong_giac_14_cau.pdf',
    title: '任意角的三角函数与14题训练（中越双语）',
    subtitle: 'Ngày 06 · Giá trị lượng giác của 1 góc lượng giác (Lý thuyết + 14 câu Song ngữ Trung – Việt · File 15)',
    badge: 'NGÀY 06 · SONG NGỮ ZH–VI',
    sol: 'Giai_15_Gia_tri_luong_giac_14_cau.md'
  },
  {
    src: '16_ZH_VI_Ham_so_va_PT_luong_giac_72_cau.md',
    outFile: '16_[ZH-VI]_Ham_so_va_PT_luong_giac_72_cau.pdf',
    title: '三角恒等变换与三角方程（72题 · 中越双语）',
    subtitle: 'Ngày 07 · Công thức lượng giác & Phương trình lượng giác cơ bản (72 câu Song ngữ ZH–VI · File 16)',
    badge: 'NGÀY 07 · SONG NGỮ ZH–VI',
    sol: 'Giai_16_Ham_so_va_PT_luong_giac.md'
  },
  {
    src: '21_ZH_VI_Day_so_CSC_CSN_92_cau.md',
    outFile: '21_[ZH-VI]_Day_so_CSC_CSN_92_cau.pdf',
    title: '数列、等差数列与等比数列专项（92题 · 中越双语）',
    subtitle: 'Ngày 08 · Dãy số (20) + Cấp số cộng (32) + Cấp số nhân (40) · Song ngữ Trung – Việt (File 21)',
    badge: 'NGÀY 08 · SONG NGỮ ZH–VI',
    sol: 'Giai_21_Day_so_CSC_CSN_92_cau.md'
  },
  {
    src: '22_ZH_VI_Phuong_trinh_duong_thang_Core.md',
    outFile: '22_[ZH-VI]_Phuong_trinh_duong_thang_Core.pdf',
    title: '直线方程核心精讲与双语训练（2D Oxy + 3D Oxyz）',
    subtitle: 'Ngày 09 · Trọng tâm Đường thẳng mặt phẳng Oxy (CSCA) & Không gian Oxyz (Tinh tuyển File 22)',
    badge: 'NGÀY 09 · SONG NGỮ ZH–VI'
  },
  {
    src: '26_27_ZH_VI_Ba_duong_Conic_102_cau.md',
    outFile: '26_27_[ZH-VI]_Ba_duong_Conic_102_cau.pdf',
    title: '圆锥曲线专项训练：椭圆·双曲线·抛物线（102题）',
    subtitle: 'Ngày 11 · Lý thuyết & 102 câu Ba đường Conic (Song ngữ Trung – Việt · Từ File 26 & 27)',
    badge: 'NGÀY 11 · SONG NGỮ ZH–VI',
    sol: 'Giai_26_27_Ba_duong_Conic.md'
  },
  {
    src: '30_ZH_VI_XSTK_Ly_thuyet_va_7_cau.md',
    outFile: '30_[ZH-VI]_XSTK_Ly_thuyet_va_7_cau.pdf',
    title: '概率与统计专题：期望·方差·古典概型（中越双语）',
    subtitle: 'Ngày 13 · Kỳ vọng, Phương sai, Xác suất cổ điển & 7 câu Drill (Song ngữ ZH–VI · File 30)',
    badge: 'NGÀY 13 · SONG NGỮ ZH–VI',
    sol: 'Giai_30_XSTK_7_cau_drill.md'
  },
  {
    src: '31_ZH_VI_Weekly_Drills_85_cau.md',
    outFile: '31_[ZH-VI]_Weekly_Drills_85_cau.pdf',
    title: 'CSCA数学每周专项训练（1–6周 · 85题 · 中越双语）',
    subtitle: 'Ngày 13 · 6 tuần chuyên đề trọng tâm (85 câu Song ngữ Trung – Việt · Từ File 31)',
    badge: 'NGÀY 13 · SONG NGỮ ZH–VI',
    sol: 'Giai_31_Bai_tap_tuan_6_Chuong_trong_tam.md'
  },
  {
    src: '32_33_ZH_VI_On_tap_tong_hop_CSCA.md',
    outFile: '32_33_[ZH-VI]_On_tap_tong_hop_CSCA.pdf',
    title: 'CSCA数学全面综合复习（复旦·交大·样题 · 77题）',
    subtitle: 'Ngày 14 · Tổng ôn 13 chuyên đề Fudan & SJTU (77 câu Song ngữ Trung – Việt · Từ File 32 & 33)',
    badge: 'NGÀY 14 · SONG NGỮ ZH–VI',
    sol: 'Giai_32_33_On_tap_tong_hop_CSCA.md'
  },
  {
    src: '34_ZH_VI_XSTK_Giai_tich_So_phuc_58_cau.md',
    outFile: '34_[ZH-VI]_XSTK_Giai_tich_So_phuc_58_cau.pdf',
    title: '概率统计、微积分与复数补充训练（58题 · 中越双语）',
    subtitle: 'Ngày 14 · XSTK (20) + Giải tích/Đạo hàm (19) + Số phức (19) · Song ngữ ZH–VI (File 34)',
    badge: 'NGÀY 14 · SONG NGỮ ZH–VI',
    sol: 'Giai_34_Bo_sung_XSTK_Giai_tich_So_phuc.md'
  },
  {
    src: '35_ZH_VI_De_thi_mau_CSCA_So_01_48_cau.md',
    outFile: '35_[ZH-VI]_De_thi_mau_CSCA_So_01_48_cau.pdf',
    title: 'CSCA数学模拟样卷一（48题 · 含参考答案 · 中越双语）',
    subtitle: 'Ngày 15 · Đề thi mẫu CSCA Số 01 (48 câu + Đáp án chuẩn · Song ngữ ZH–VI từ File 35 & 36)',
    badge: 'NGÀY 15 · SONG NGỮ ZH–VI'
  },
  {
    src: '37_ZH_VI_De_thi_mau_CSCA_So_02_48_cau.md',
    outFile: '37_[ZH-VI]_De_thi_mau_CSCA_So_02_48_cau.pdf',
    title: 'CSCA数学模拟样卷二（48题 · 含参考答案 · 中越双语）',
    subtitle: 'Ngày 15 · Đề thi mẫu CSCA Số 02 (48 câu + Đáp án chuẩn · Song ngữ ZH–VI từ File 37)',
    badge: 'NGÀY 15 · SONG NGỮ ZH–VI'
  },
  {
    src: '41_ZH_VI_De_thi_thu_CSCA_So_03_47_cau.md',
    outFile: '41_[ZH-VI]_De_thi_thu_CSCA_So_03_47_cau.pdf',
    title: 'CSCA数学模拟试卷三（47题 · 含勘误说明 · 中越双语）',
    subtitle: 'Ngày 17 · Đề thi thử CSCA Số 03 (47 câu Song ngữ ZH–VI từ File 41 · Kèm lưu ý đính chính)',
    badge: 'NGÀY 17 · SONG NGỮ ZH–VI',
    sol: 'Giai_41_De_thi_thu_CSCA_So_03_47_cau.md'
  },
  {
    src: '42_ZH_VI_Bo_03_De_Mock_CSCA_144_cau.md',
    outFile: '42_[ZH-VI]_Bo_03_De_Mock_CSCA_144_cau.pdf',
    title: 'CSCA数学三套全真模拟卷（144题含答案 · 中越双语）',
    subtitle: 'Ngày 17 · Bộ 03 Đề Mock CSCA (Độ khó 65/75/85 · 144 câu Song ngữ ZH–VI từ File 42)',
    badge: 'NGÀY 17 · SONG NGỮ ZH–VI'
  },
  {
    src: '45_ZH_VI_Muc_luc_Bo_08_De_244p.md',
    outFile: '45_[ZH-VI]_Muc_luc_Bo_08_De_244p.pdf',
    title: '《CSCA数学8套模拟卷》双语目录与页码指南（File 45）',
    subtitle: 'Ngày 18 · Hướng dẫn tra cứu nhanh Bộ 08 Đề Tiếng Việt & Tiếng Trung (244 trang — Lệch +1 trang PDF)',
    badge: 'NGÀY 18 · GUIDE FILE 45'
  },
  ...Array.from({ length: 8 }, (_, idx) => {
    const n = String(idx + 1).padStart(2, '0');
    return {
      src: `45_${n}_ZH_VI_Bo_08_De_So_${n}.md`,
      outFile: `45_${n}_[ZH-VI]_Bo_08_De_So_${n}.pdf`,
      title: `CSCA 数学模拟试卷 ${idx + 1}（48题完整版 · Bộ 08 Đề Tự Luyện）`,
      subtitle: `Ngày 18 · Bộ 08 Đề Tự Luyện CSCA — Đề Số ${n} (48 câu Tiếng Trung chuẩn + Bảng ĐA)`,
      badge: `NGÀY 18 · ĐỀ ${n} (48 CÂU)`,
      sol: `Giai_45_${n}_Bo_08_De_So_${n}.md`
    };
  }),
  {
    src: '46_ZH_VI_De_thi_thu_CSCA_So_03_48_cau.md',
    outFile: '46_[ZH-VI]_De_thi_thu_CSCA_So_03_48_cau.pdf',
    title: 'CSCA 数学模拟卷 3（48题完整版 · 中越双语清洁版）',
    subtitle: 'Ngày 19 · Đề thi thử CSCA Số 03 Tiếng Trung (48 câu chuẩn KaTeX + Bảng ĐA · Từ File 46)',
    badge: 'NGÀY 19 · SONG NGỮ ZH–VI',
    sol: 'Giai_46_De_thi_thu_CSCA_So_03_ZH.md'
  },
  {
    src: '50_ZH_VI_De_thi_that_03_2026_48_cau.md',
    outFile: '50_[ZH-VI]_De_thi_that_03_2026_48_cau.pdf',
    title: '2026年3月 CSCA 数学真题（48题 · 中越双语清洁版）',
    subtitle: 'Ngày 20 · Đề thi thật CSCA Tháng 03/2026 (48 câu sạch watermark + Bảng ĐA · Từ File 50)',
    badge: 'NGÀY 20 · ĐỀ THẬT 03/2026',
    sol: 'Giai_50_De_thi_that_03_2026_48_cau.md'
  },
  {
    src: '48_ZH_VI_Muc_luc_Giao_trinh_202p.md',
    outFile: '48_[ZH-VI]_Muc_luc_Giao_trinh_202p.pdf',
    title: '《数学·精讲精练》双语目录与CSCA对照指南（File 48）',
    subtitle: 'Ngày 19 · Mục lục Giáo trình Tinh giảng 202 trang (PDF = Sách + 9) & 4 chuyên đề CSCA sách bị thiếu',
    badge: 'NGÀY 19 · GUIDE FILE 48'
  }
];

function stripTopHeading(md) {
  return md.replace(/^#\s+[^\r\n]+\r?\n+/, '');
}

const filterArg = process.argv[2] || '';
let count = 0;
for (const item of MANIFEST) {
  if (filterArg && !item.outFile.includes(filterArg) && !item.src.includes(filterArg)) continue;
  const srcPath = path.join(SOURCES_DIR, item.src);
  const rawMd = fs.readFileSync(srcPath, 'utf8');
  const bodyMd = appendQuickAnswerFromSolution(stripTopHeading(rawMd), item.sol);
  const outPath = renderPdfDoc({
    outFile: item.outFile,
    title: item.title,
    subtitle: item.subtitle,
    badge: item.badge,
    bodyMd
  });
  console.log(`[${++count}/${MANIFEST.length}] Compiled ${path.basename(outPath)}`);
}
console.log(`Done. Total compiled in run: ${count}`);
