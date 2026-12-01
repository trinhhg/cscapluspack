// Curriculum data for CSCA 75+ Study Pack (21 Days, 51 standardized files)
export const DAYS = [
  {
    day: 1,
    folder: 'Ngay_01_Tu_vung_va_Bang_cong_thuc',
    title: 'Bài 01: Từ vựng Tổng hợp (221 từ + Pinyin), 50 Mẫu câu & Kỹ thuật Tính tay Không Máy Tính',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Bắt buộc làm trước',
    duration: '90 phút',
    topicGroup: '01. Từ vựng & Công thức nền tảng',
    handbookRefs: {
      section: 'Mục 2.2 (CT #5) & Phần 3 Sổ tay 02',
      codes: 'CT #5 · Cẩm nang Tính tay Phần 3',
      summary: 'Không học suông 136 công thức ở Ngày 01! Sổ tay 02 được chia nhỏ vào đúng từng Ngày 02–14. Ngày 01 chỉ nắm hằng số xấp xỉ CT #5 và 4 mẹo tính tay nền tảng.'
    },
    handCalcGuide: `**Bước 1:** Thuộc 5 hằng số chuẩn (CT #5): $\\sqrt{2}\\approx 1.414$, $\\sqrt{3}\\approx 1.732$, $\\sqrt{5}\\approx 2.236$, $\\pi\\approx 3.142$, $e\\approx 2.718$.
**Bước 2:** Luyện nhẩm bộ ba Pitago $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ và lũy thừa cơ số $2$ ($2^{10}=1024$).
**Bước 3:** Làm quen nguyên tắc **Giản ước trước, nhân sau** và **Thử giá trị đặc biệt ($x=0, 1, -1$)** để loại trừ đáp án nhiễu mà không cần máy tính.`,
    goal: 'Làm chủ nhóm từ vựng Số học & Lệnh đề bài (50 từ gặp ngay ở Ngày 01 trong kho 221 từ có Pinyin), thuộc cấu trúc 50 Mẫu câu đề ZH và nắm vững 4 mẹo tính tay nền tảng.',
    kpi: {
      drillTarget: 'Gõ đúng ≥ 42/50 từ vựng gặp ở Ngày 01 + đọc hiểu 15 mẫu câu lệnh đề đầu tiên + giải tay 5 bài nhẩm nhanh trong Phần 3 Sổ tay `02`',
      timeBudget: '90 phút (35p từ vựng có Pinyin + 30p gõ test Excel/Web + 25p luyện Tính tay Phần 3 Sổ tay `02`)',
      passScore: '≥ 85% đúng cả chữ Hán và nghĩa Tiếng Việt'
    },
    theory: `### 1. Vì sao KHÔNG học vẹt 136 công thức một lượt ở Ngày 01?
- Học thuộc suông công thức khi chưa làm bài tập sẽ quên sạch sau 48 giờ. Từ bản nâng cấp này, **Sổ tay \`02\` được gắn mã \`CT #1–#136\` trực tiếp vào từng Ngày 02–14** để bạn học công thức nào, bấm tính tay & giải mẫu áp dụng ngay công thức đó trong ngày!
- **Nhóm lệnh đề hay gặp nhất:** \`求解\` (*qiújiě* — giải tìm nghiệm), \`求值\` (*qiúzhí* — tính giá trị), \`化简\` (*huàjiǎn* — rút gọn), \`满足\` (*mǎnzú* — thỏa mãn), \`取值范围\` (*qǔzhí fànwéi* — miền giá trị).

### 2. Ví dụ minh họa đọc đề song ngữ + Tính tay
**Ví dụ 1:** *"已知函数 $f(x) = x^2 - 4x + 3$，求 $f(x)$ 的值域。"*
- **Bước 1 (Giải mã từ khóa):** \`已知\` (cho biết) • \`函数\` (hàm số) • \`求\` (tìm) • \`值域\` (tập giá trị).
- **Bước 2 (Tính tay nhanh):** Tách bình phương $f(x) = (x-2)^2 - 1 \\ge -1 \\implies$ TGT là $[-1, +\\infty)$.

**Ví dụ 2 (Tính tay không máy tính):** So sánh $A = 2\\sqrt{3}$ và $B = \\sqrt{11}$, rồi xét dấu $3 - \\pi$.
- **Bước 1:** Đưa vào trong căn: $A = \\sqrt{4\\cdot 3} = \\sqrt{12} > \\sqrt{11} = B$.
- **Bước 2:** Dùng **CT #5** ($\\pi \\approx 3.142$) $\\implies 3 - \\pi \\approx -0.142 < 0$.

### 3. Bẫy kinh điển cần tránh
- Quên dấu thanh Pinyin làm nhầm \`余数\` (*yúshù* — số dư) với \`指数\` (*zhǐshù* — số mũ).
- Dùng Sổ tay \`02\` như từ điển theo ngày (xem bản đồ Phần 1 trang đầu của \`02\`), không cố nhồi hết trong 1 buổi.`,
    schedule: [
      'Phút 0–35: Mở `01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf`, học 50 từ mục I–II (có đầy đủ Pinyin) gặp ở Ngày 01 và 15 mẫu câu lệnh đề đầu.',
      'Phút 35–65: Mở `../../00_Tu_vung_Toan_CSCA.xlsx` hoặc tab **Luyện Từ vựng** trên `index.html`, lọc `Ngày 01` và gõ kiểm tra Đúng/Sai.',
      'Phút 65–90: Mở **Phần 3** của `02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf`, thực hành nhẩm tay hằng số CT #5, quy đổi căn và mẹo thử số.'
    ],
    vocabDayFilter: 'Ngày 01',
    files: [
      {
        num: '01',
        id: '1jA8G0g1Qu5bIU48l-zy2V4YrJd1X-u7r',
        cleanName: '01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf',
        rawName: '70 TỪ VỰNG TOÁN HỌC.pdf (Đã nâng cấp 221 từ có Pinyin)',
        lang: 'ZH',
        langLabel: 'Song ngữ Trung–Việt',
        topic: '01. Từ vựng & Công thức nền tảng',
        role: 'Bản Tổng hợp 221 từ vựng (đủ Pinyin + Ngày gặp)',
        pages: 7,
        ansStatus: 'Đồng bộ 100% Excel & Tab Từ vựng Web',
        outcome: 'Tra cứu trọn vẹn 221 thuật ngữ cốt lõi kèm Pinyin chuẩn; nắm chắc 50 từ Số học & Lệnh đề bài gặp ngay trong Ngày 01.'
      },
      {
        num: '02',
        id: '1yintlX6FZ6BSOvE_FU-1TJpycp8DHRiM',
        cleanName: '02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf',
        rawName: 'CSCA-Cheatsheet (1).pdf (Chế bản sạch 136 CT + Cẩm nang Tính tay)',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '01. Từ vựng & Công thức nền tảng',
        role: 'Sổ tay 136 công thức (CT #1–#136) & Cẩm nang Tính tay',
        pages: 10,
        ansStatus: 'Tra cứu theo từng Ngày 02–14 + Phần 3 Tính tay',
        outcome: 'Nắm bản đồ liên kết Mục 2.1–2.9 vào Ngày 02–14 và thuộc 4 kỹ thuật tính tay không máy tính ở Phần 3.'
      }
    ]
  },
  {
    day: 2,
    folder: 'Ngay_02_Tap_hop_va_Ky_hieu_N_Q_R_Z',
    title: 'Bài 02: Tập hợp, Phép toán tập hợp & Ký hiệu N, Z, Q, R',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '90 phút',
    topicGroup: '03. Tập hợp & Bất phương trình',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.1 Tập hợp',
      codes: 'CT #1 – #4',
      summary: 'CT #1 đếm tập con (2^n, 2^n-1), CT #2 quan hệ bao hàm, CT #3 chiến thuật giao/hợp/phần bù, CT #4 công thức phần tử n(A∪B).'
    },
    handCalcGuide: `**Bước 1:** Xác định đúng tập số ($\\mathbb{N}$ ở TQ tính từ $0$, $\\mathbb{N}^*$ từ $1$) và liệt kê phần tử nếu hữu hạn.\n**Bước 2:** Với khoảng/đoạn trên $\\mathbb{R}$, vẽ nhanh trục số 2 tầng rồi áp dụng **CT #3** (đảo ngoặc \`[\` $\\leftrightarrow$ \`)\` khi lấy phần bù).\n**Bước 3:** Đếm tập con dùng **CT #1** ($2^n$ hoặc $2^n - 1$ nếu là \`真子集\` tập con thực sự).`,
    goal: 'Áp dụng ngay Mục 2.1 (CT #1–#4) để thực hiện chính xác hợp, giao, hiệu, phần bù trên khoảng/đoạn và đếm số tập con qua trọn bộ 24 trắc nghiệm + 15 tự luận.',
    kpi: {
      drillTarget: 'Học 15p Mục 2.1 Sổ tay `02` + hoàn thành 24 câu trắc nghiệm & 10 bài tự luận trọng tâm file `04`/`03` (chấm qua `Giai_03_04`)',
      timeBudget: '90 phút (15p CT #1–#4 + 30p lý thuyết `03` + 30p thực hành `04` + 15p Từ vựng Ngày 02)',
      passScore: '≥ 20/24 câu trắc nghiệm đúng (≥ 83%)'
    },
    theory: `### 1. Công thức cốt lõi cần nhớ
- **Tập số chuẩn:** $\\mathbb{N}$ (tự nhiên: \`自然数\`), $\\mathbb{Z}$ (nguyên: \`整数\`), $\\mathbb{Q}$ (hữu tỉ: \`有理数\`), $\\mathbb{R}$ (thực: \`实数\`).
- **Số tập con của tập có $n$ phần tử:** $2^n$ tập con; số **tập con thực sự** (\`真子集\`) là $2^n - 1$; số **tập con khác rỗng** thực sự là $2^n - 2$.
- **Phép toán trên tập hợp:**
  - Giao (\`交集\`): $A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}$
  - Hợp (\`并集\`): $A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$
  - Phần bù (\`补集\`): $\\complement_U A = U \\setminus A$

### 2. Ví dụ minh họa giải từng bước
**Ví dụ 1:** Cho $A = \\{x \\in \\mathbb{Z} \\mid -2 < x \\le 3\\}$ và $B = \\{0, 2, 4\\}$. Tìm $A \\cap B$ và số tập con của $A$.
- **Bước 1:** Liệt kê phần tử $A = \\{-1, 0, 1, 2, 3\\}$ (có 5 phần tử, lưu ý $-2$ không lấy vì dấu $<$, số $3$ có lấy vì $\\le$).
- **Bước 2:** $A \\cap B = \\{0, 2\\}$. Số tập con của $A$ là $2^5 = 32$.

**Ví dụ 2:** Cho $M = [-1, 4)$ và $N = (2, +\\infty)$. Tìm $\\complement_{\\mathbb{R}}(M \\cap N)$.
- **Bước 1:** Vẽ trục số: $M \\cap N = (2, 4)$.
- **Bước 2:** Phần bù trong $\\mathbb{R}$ đảo ngoặc tròn thành ngoặc vuông: $\\complement_{\\mathbb{R}}(M \\cap N) = (-\\infty, 2] \\cup [4, +\\infty)$.

### 3. Bẫy kinh điển
- Ký hiệu $\\mathbb{N}$ ở một số đề Trung Quốc tính từ $0$ ($\\{0,1,2,\\dots\\}$), còn $\\mathbb{N}^*$ hay $\\mathbb{N}_+$ mới bỏ $0$.
- Quên đổi ngoặc $($ sang $]$ hoặc $[$ sang $)$ khi lấy phần bù $\\complement_U A$.
- Đề hỏi **tập con thực sự** (\`真子集\`) thì phải trừ $1$ (bỏ chính tập mẹ).`,
    schedule: [
      'Phút 0–35: Học phần lý thuyết & làm bài tập trang 1–9 trong `03_[VI]_Tap_hop_va_Phep_toan_tap_hop_Ly_thuyet.pdf`, tự đối chiếu đáp án ở trang 8–9.',
      'Phút 35–70: Mở song song `04_[ZH]_Tap_hop_va_Phep_toan_tap_hop_Luyen_tap.pdf`, đọc câu hỏi tiếng Trung và giải lại bằng trục số.',
      'Phút 70–90: Luyện 13 từ vựng nhóm `Ngày 02 - Tập hợp` trong `00_Tu_vung_Toan_CSCA.xlsx`.'
    ],
    vocabDayFilter: 'Ngày 02',
    solutionFiles: ['Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md'],
    files: [
      {
        num: '03',
        id: '1U7Skk0ZJFcGzqChmd5hPn4T3yA3Abcl8',
        cleanName: '03_[VI]_Tap_hop_va_Phep_toan_tap_hop_Ly_thuyet.pdf',
        rawName: 'C1-B2-TẬP HỢP và CÁC PHÉP TOÁN TRÊN TẬP HỢP-P3-GHÉP HS-đã gộp.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '03. Tập hợp & Bất phương trình',
        role: 'Lý thuyết & Bài tập (có ĐA + Hướng dẫn giải)',
        pages: 21,
        ansStatus: 'Có file hướng dẫn giải kèm theo (Giai_03_04)',
        solutionFile: 'Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md',
        outcome: 'Phân biệt chính xác ∈ với ⊂, liệt kê phần tử từ điều kiện biểu thức, tính nhanh giao/hợp/phần bù trên trục số và áp dụng đúng CT #1 ($2^n$, $2^n - 1$).'
      },
      {
        num: '04',
        id: '1OZMUrZnkMKtA4VPE7vT8RyPO6jg1JWoj',
        cleanName: '04_[ZH]_Tap_hop_va_Phep_toan_tap_hop_Luyen_tap.pdf',
        rawName: 'C1-B2-TẬP HỢP và CÁC PHÉP TOÁN TRÊN TẬP HỢP-P3-GHÉP HS-đã gộp zh-Hans.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '03. Tập hợp & Bất phương trình',
        role: '24 TN + 15 Tự luận Tiếng Trung (kèm ĐA)',
        pages: 4,
        ansStatus: 'Có bảng ĐA cuối PDF + Hướng dẫn giải (Giai_03_04)',
        solutionFile: 'Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md',
        outcome: 'Đọc hiểu trôi chảy câu hỏi tập hợp tiếng Trung: 自然数 (ℕ), 整数 (ℤ), 交集 (∩), 并集 (∪), 补集 (∁), 真子集 (tập con thực sự).'
      }
    ]
  },
  {
    day: 3,
    folder: 'Ngay_03_Bat_phuong_trinh_va_Bat_dang_thuc',
    title: 'Bài 03: Bất phương trình, Giá trị tuyệt đối & Bất đẳng thức',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '100 phút',
    topicGroup: '12. Bất phương trình & Bất đẳng thức',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.2 (CT #5, #8, #23)',
      codes: 'CT #5 · CT #23 + Mẹo tính tay Phần 3',
      summary: 'Dùng CT #23 cho bài toán tham số luôn đúng (恒成立) và kết hợp mẹo thử giá trị biên / quy tắc "trong trái – ngoài cùng" để loại đáp án nhanh.'
    },
    handCalcGuide: `**Bước 1:** Đặt điều kiện mẫu $\\ne 0$ và biểu thức dưới căn $\\ge 0$ trước khi biến đổi.\n**Bước 2:** Chuyển hết về 1 vế $=0$, lập trục xét dấu (tuyệt đối không nhân chéo khử mẫu khi chưa rõ dấu).\n**Bước 3 (Mẹo tính tay):** Thử nhanh $x = 0$, $x = 1$ và điểm làm mẫu $= 0$ để loại phương án sai dấu ngoặc \`(\` vs \`[\` trong 5 giây.`,
    goal: 'Áp dụng CT #23 và quy tắc xét dấu để giải thuần thục 50 câu bất phương trình bậc hai, phân thức, trị tuyệt đối và bất đẳng thức AM–GM bằng tay.',
    kpi: {
      drillTarget: 'Hoàn thành trọn vẹn 50/50 câu trong file `05` (EN) + đối chiếu thuật ngữ qua file `06` (ZH)',
      timeBudget: '100 phút (60p giải 50 câu + 20p chấm & sửa qua file Giải + 20p Excel từ vựng Ngày 03)',
      passScore: '≥ 40/50 câu đúng (≥ 80%)'
    },
    theory: `### 1. Công thức giải nhanh bất phương trình & bất đẳng thức
- **Tam thức bậc hai** $ax^2 + bx + c$ ($a > 0$) có 2 nghiệm $x_1 < x_2$:
  - *"Trong trái – ngoài cùng"*: $ax^2+bx+c > 0 \\iff x < x_1 \\text{ hoặc } x > x_2$; ngược lại $< 0 \\iff x_1 < x < x_2$.
- **Bất phương trình phân thức:** Không được quy đồng khử mẫu khi chưa biết dấu mẫu! Chuyển vế $\\frac{P(x)}{Q(x)} \\ge 0$ rồi xét dấu tử–mẫu (lưu ý loại nghiệm mẫu $Q(x)=0$).
- **Trị tuyệt đối:** $|A| < k \\iff -k < A < k$; $|A| > k \\iff A < -k \\text{ hoặc } A > k$ ($k > 0$).
- **Bất đẳng thức AM–GM (Cô-si):** Với $a, b > 0$: $a + b \\ge 2\\sqrt{ab}$, dấu "=" khi $a = b$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Giải bất phương trình $\\frac{x-1}{x+2} \\le 0$.
- Tử $= 0 \\Rightarrow x = 1$; Mẫu $= 0 \\Rightarrow x = -2$ (bỏ).
- Lập trục xét dấu $(x-1)/(x+2)$: miền âm nằm giữa hai nghiệm $\\Rightarrow x \\in (-2, 1]$.

**Ví dụ 2:** Cho $x > 0$, tìm giá trị nhỏ nhất của $P = x + \\frac{9}{x}$.
- Áp dụng AM–GM: $P \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 6$. Dấu "=" xảy ra khi $x = \\frac{9}{x} \\Rightarrow x = 3$.

### 3. Bẫy kinh điển
- Nhân chéo khử mẫu bất phương trình chứa ẩn $x$ làm mất trường hợp mẫu âm (sai chiều).
- Lấy nhầm dấu ngoặc vuông tại nghiệm của mẫu số.`,
    schedule: [
      'Phút 0–60: Bấm giờ giải trọn 50 câu trong `05_[EN]_Bai_tap_Bat_dang_thuc_va_Ham_so_50_cau.pdf`.',
      'Phút 60–80: Chấm điểm và đọc giải thích các câu sai trong `../../Dap_an_va_Loi_giai/Giai_05_06_Bat_dang_thuc_va_Ham_so_50_cau.md`.',
      'Phút 80–100: Đọc lại 10 câu tiêu biểu trong `06_[ZH]_Bai_tap_Bat_dang_thuc_va_Ham_so.pdf` + gõ 10 từ vựng `Ngày 03` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 03',
    solutionFiles: ['Giai_05_06_Bat_dang_thuc_va_Ham_so_50_cau.md'],
    files: [
      {
        num: '05',
        id: '1hRsgQk7W54DqMl-st0JBxHO65NJYIbAi',
        cleanName: '05_[EN]_Bai_tap_Bat_dang_thuc_va_Ham_so_50_cau.pdf',
        rawName: 'ÔN TẬP BẤT ĐẲNG THỨC VÀ HÀM SỐ.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '12. Bất phương trình & Bất đẳng thức',
        role: '50 câu trắc nghiệm luyện tập',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_05_06_Bat_dang_thuc_va_Ham_so_50_cau.md',
        outcome: 'Giải nhanh bất phương trình bậc hai bằng xét dấu Δ, xử lý an toàn bất phương trình phân thức/trị tuyệt đối (không quên điều kiện mẫu ≠ 0) và tìm min/max cơ bản bằng AM–GM.'
      },
      {
        num: '06',
        id: '1oINQB61p0L9yuY0wmlTvsEo6HzmMYPqP',
        cleanName: '06_[ZH]_Bai_tap_Bat_dang_thuc_va_Ham_so.pdf',
        rawName: 'ÔN TẬP BẤT ĐẲNG THỨC VÀ HÀM SỐ zh-Hans.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '12. Bất phương trình & Bất đẳng thức',
        role: 'Bản Tiếng Trung tương ứng của file 05',
        pages: 5,
        ansStatus: 'Dùng chung file giải 05–06',
        solutionFile: 'Giai_05_06_Bat_dang_thuc_va_Ham_so_50_cau.md',
        outcome: 'Nhận diện chính xác các cụm đề bất phương trình tiếng Trung: 解集 (tập nghiệm), 判别式 (Delta), 绝对值 (trị tuyệt đối), 最小值/最大值 (GTNN/GTLN).'
      }
    ]
  },
  {
    day: 4,
    folder: 'Ngay_04_Tinh_don_dieu_va_Tap_xac_dinh_ham_so',
    title: 'Bài 04: Tính đơn điệu, Tập xác định (Domain) & Tập giá trị (Range) + Checkpoint 1',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '120 phút',
    topicGroup: '02. Tính đơn điệu & Hàm số',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.2 (CT #8, #9, #13, #14, #23)',
      codes: 'CT #8 · CT #9 · CT #13 · CT #14 · CT #23',
      summary: 'CT #8 quy tắc hàm hợp (Đồng+Đồng=Đồng), CT #9 chẵn/lẻ, CT #13–#14 chu kỳ & trục đối xứng, CT #23 tham số 恒成立.'
    },
    handCalcGuide: `**Bước 1:** Kiểm tra tập xác định (căn $\\ge 0$, mẫu $\\ne 0$, $\\log > 0$) và tính đối xứng của TXĐ trước khi xét chẵn/lẻ.\n**Bước 2:** Tìm trục đối xứng parabol $x_0 = -\\frac{b}{2a}$ hoặc dấu $f'(x)$; tách khoảng rời nhau bằng chữ **"và" (\`和\`)**, không dùng $\\cup$.\n**Bước 3 (Mẹo tính tay):** Thay thử $x = 0$, $x = 1$ để kiểm tra đồng biến ($f(1) > f(0)$) và loại đáp án sai biên TXĐ.`,
    goal: 'Áp dụng CT #8–#14, #23 làm chủ đồng biến/nghịch biến, hàm chẵn/lẻ, TXĐ–TGT qua bộ câu hỏi cốt lõi (25 câu Đơn điệu + 25 câu TXĐ/TGT) và vượt qua Checkpoint 1.',
    kpi: {
      drillTarget: 'Học 15p Mục 2.2 + làm 25 câu đầu file `08`/`09` + 25 câu đầu file `10` + Checkpoint 01 (các câu 26–50 đánh dấu [Mở rộng tự luyện])',
      timeBudget: '110 phút (15p CT #8–#14 + 50p làm 50 câu cốt lõi + 15p Checkpoint 01 + 30p chấm & Từ vựng Ngày 04)',
      passScore: '≥ 80% các câu cốt lõi VÀ ≥ 8/10 câu Checkpoint 01'
    },
    theory: `### 1. Công thức & Nguyên tắc vàng về Hàm số
- **Tính đơn điệu (Monotonicity / \`单调性\`):**
  - Đồng biến trên $I$ nếu $x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$ (hoặc $f'(x) \\ge 0$).
  - Hàm bậc hai $y = ax^2 + bx + c$ ($a > 0$) có đỉnh $x_0 = -\\frac{b}{2a}$: nghịch biến trên $(-\\infty, x_0]$, đồng biến trên $[x_0, +\\infty)$.
- **Hàm chẵn / lẻ (Parity):** Tập xác định phải đối xứng ($x \\in D \\Rightarrow -x \\in D$).
  - Chẵn (\`偶函数\`): $f(-x) = f(x)$, đối xứng qua trục $Oy$.
  - Lẻ (\`奇函数\`): $f(-x) = -f(x)$, đối xứng qua gốc $O(0,0)$ (nếu $0 \\in D$ thì $f(0) = 0$).
- **Tập xác định (Domain / \`定义域\`):** Mẫu $\\ne 0$; trong căn bậc chẵn $\\ge 0$; trong $\\log > 0$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Tìm tập xác định của $f(x) = \\frac{\\sqrt{x+2}}{x-1}$.
- Điều kiện: $\\begin{cases} x+2 \\ge 0 \\\\ x-1 \\ne 0 \\end{cases} \\iff x \\in [-2, 1) \\cup (1, +\\infty)$.

**Ví dụ 2:** Cho hàm lẻ $f(x)$ xác định trên $\\mathbb{R}$, biết $x > 0$ thì $f(x) = x^2 - 3x$. Tính $f(-2)$.
- Do hàm lẻ: $f(-2) = -f(2) = -(2^2 - 3\\cdot 2) = -(-2) = 2$.

### 3. Bẫy kinh điển
- Không kiểm tra tính đối xứng của tập xác định trước khi kết luận hàm chẵn/lẻ (ví dụ $D = [-1, 2]$ thì chắc chắn **không chẵn không lẻ**).
- Viết sai khoảng đơn điệu khi hợp hai khoảng tách rời (ví dụ $y = -1/x$ đồng biến trên từng khoảng $(-\\infty, 0)$ và $(0, +\\infty)$, **KHÔNG** viết là $(-\\infty, 0) \\cup (0, +\\infty)$!).`,
    schedule: [
      'Phút 0–25: Đọc `07_[EN]_Bai_giang_Tinh_don_dieu_ham_so.pdf` (đối chiếu từ vựng với `08_[ZH]_...pdf`).',
      'Phút 25–80: Làm `09_[EN]_Bai_tap_Tinh_don_dieu_co_ban_49_cau.pdf` và `10_[EN]_Bai_tap_Tap_xac_dieu_va_Tap_gia_tri_50_cau.pdf`, sau đó chấm ngay bằng 2 file Giải.',
      'Phút 80–95: Làm nghiêm túc **Checkpoint 1** (`./Bai_kiem_tra_Moc_01_Dai_so_co_ban.md`) trong 15 phút.',
      'Phút 95–120: Đối chiếu đáp án Checkpoint 1 + luyện 11 từ `Ngày 04 - Hàm số` trong file Excel.'
    ],
    vocabDayFilter: 'Ngày 04',
    checkpointFile: 'Bai_kiem_tra_Moc_01_Dai_so_co_ban.md',
    solutionFiles: [
      'Giai_09_Tinh_don_dieu_co_ban_49_cau.md',
      'Giai_10_Tap_xac_dinh_va_Tap_gia_tri_50_cau.md'
    ],
    files: [
      {
        num: '07',
        id: '1W8Ai6RUYuNtvcop9x9bAfkRTiIMNwL4n',
        cleanName: '07_[EN]_Bai_giang_Tinh_don_dieu_ham_so.pdf',
        rawName: 'Bài giảng tính đơn điệu-đã gộp.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '02. Tính đơn điệu & Hàm số',
        role: 'Bài giảng + 49 câu Tính đơn điệu (EN)',
        pages: 9,
        ansStatus: 'Có file hướng dẫn giải kèm theo (Giai_09)',
        solutionFile: 'Giai_09_Tinh_don_dieu_co_ban_49_cau.md',
        outcome: 'Nắm chắc định nghĩa đồng biến/nghịch biến và giải được bộ 49 câu xét tính đơn điệu kèm trong tài liệu bằng tiếng Anh.'
      },
      {
        num: '08',
        id: '1GVXxSzNl5pRSstEHmx8cdVeTCGj8tCpE',
        cleanName: '08_[ZH]_Bai_giang_Tinh_don_dieu_ham_so.pdf',
        rawName: 'Bài giảng tính đơn điệu-đã gộp zh-Hans.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '02. Tính đơn điệu & Hàm số',
        role: '49 câu Tính đơn điệu Tiếng Trung (chế bản sạch)',
        pages: 5,
        ansStatus: 'Có ĐA cuối PDF + Hướng dẫn giải (Giai_09)',
        solutionFile: 'Giai_09_Tinh_don_dieu_co_ban_49_cau.md',
        outcome: 'Đọc được bộ từ vựng hàm số tiếng Trung: 定义域 (TXĐ), 值域 (TGT), 单调递增 (đồng biến), 单调递减 (nghịch biến) qua 49 câu chuẩn.'
      },
      {
        num: '09',
        id: '1nuw5NKRXtz8Z6LZf1yA9JI7B0mv5BE7-',
        cleanName: '09_[EN]_Bai_tap_Tinh_don_dieu_co_ban_49_cau.pdf',
        rawName: 'ÔN TẬP TÍNH ĐƠN ĐIỆU CỦA HÀM SỐ CƠ BẢN.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '02. Tính đơn điệu & Hàm số',
        role: '49 câu trắc nghiệm tính đơn điệu',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_09_Tinh_don_dieu_co_ban_49_cau.md',
        outcome: 'Phân tích nhanh dấu đạo hàm / đỉnh parabol để tìm khoảng đơn điệu, định tham số m để hàm đồng biến/nghịch biến trên khoảng cho trước.'
      },
      {
        num: '10',
        id: '1GWNsT-TUJES42Py5l5hCDIDOoh9FwZHL',
        cleanName: '10_[EN]_Bai_tap_Tap_xac_dieu_va_Tap_gia_tri_50_cau.pdf',
        rawName: 'Domain and Range (cont) (1).pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '02. Tính đơn điệu & Hàm số',
        role: '50 câu trắc nghiệm Domain & Range',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_10_Tap_xac_dinh_va_Tap_gia_tri_50_cau.md',
        outcome: 'Thành thạo tìm Domain và Range của hàm căn, hàm phân thức, hàm bậc hai, hàm trị tuyệt đối và hàm từng khúc (piecewise).'
      }
    ]
  },
  {
    day: 5,
    folder: 'Ngay_05_Ham_so_mu_Luy_thua_va_Logarit',
    title: 'Bài 05: Lũy thừa, Hàm số mũ & Logarit',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '110 phút',
    topicGroup: '10. Hàm số mũ & Logarit',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.2 (CT #6, #7, #8, #15, #16, #20, #21)',
      codes: 'CT #6 · CT #7 · CT #8 · CT #15–#16 · CT #20–#21',
      summary: 'CT #6 lũy thừa hữu tỉ, CT #7 đổi cơ số logarit, CT #15–#16 nhận diện hàm log/mũ, CT #20–#21 bất đẳng thức ln(x+1)≤x và e^x≥x+1.'
    },
    handCalcGuide: `**Bước 1:** Đặt điều kiện cơ số $0 < a \\ne 1$ và biểu thức trong $\\log$ phải $> 0$.\n**Bước 2:** Đưa các cơ số về số nguyên tố nhỏ ($2, 3, 5$) bằng **CT #6** và **CT #7** ($\\log_{a^k}b^m = \\frac{m}{k}\\log_a b$).\n**Bước 3 (Mẹo so sánh không máy tính):** Kẹp các giá trị với mốc $0$, $\\frac{1}{2}$ và $1$ (nhớ cơ số $0 < a < 1$ nghịch biến phải đảo chiều BPT!).`,
    goal: 'Áp dụng CT #6, #7, #15–#21 để biến đổi lũy thừa/logarit và so sánh các biểu thức mũ–logarit hoàn toàn bằng tay, giải trọn 30 câu cốt lõi + mở rộng.',
    kpi: {
      drillTarget: 'Học 15p CT #6–#7, #15–#21 + hoàn thành 35/60 câu cốt lõi ở `11`–`12` + 25/50 câu đầu ở `13` (phần còn lại [Mở rộng tự luyện])',
      timeBudget: '110 phút (15p CT Sổ tay `02` + 40p file 11–12 + 30p file 13 + 25p chấm giải & Từ vựng Ngày 05)',
      passScore: '≥ 80% số câu cốt lõi'
    },
    theory: `### 1. Công thức Logarit & Mũ bắt buộc thuộc
- **Điều kiện tồn tại $\\log_a b$:** $0 < a \\ne 1$ và $b > 0$.
- **5 công thức biến đổi cốt lõi:**
  1. $\\log_a(MN) = \\log_a M + \\log_a N$; $\\log_a(\\frac{M}{N}) = \\log_a M - \\log_a N$.
  2. $\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b$.
  3. Đổi cơ số: $\\log_a b = \\frac{\\ln b}{\\ln a} = \\frac{1}{\\log_b a}$.
  4. $a^{\\log_a b} = b$.
- **Tính đơn điệu để giải BPT / so sánh:**
  - Nếu **cơ số $a > 1$**: hàm đồng biến $\\Rightarrow$ giữ nguyên chiều BPT ($a^u > a^v \\iff u > v$).
  - Nếu **cơ số $0 < a < 1$**: hàm nghịch biến $\\Rightarrow$ **đảo chiều BPT** ($\\log_a u > \\log_a v \\iff 0 < u < v$).

### 2. Ví dụ minh họa
**Ví dụ 1:** Tính $P = \\log_4 27 : \\log_2 3$.
- $\\log_4 27 = \\log_{2^2}(3^3) = \\frac{3}{2}\\log_2 3 \\Rightarrow P = \\frac{3}{2}$.

**Ví dụ 2:** So sánh $a = 0.7^{0.8}$, $b = 0.7^{0.9}$, $c = \\log_{0.7} 0.8$.
- Vì cơ số $0.7 < 1$: hàm mũ nghịch biến nên $0.7^{0.8} > 0.7^{0.9} \\Rightarrow a > b$, và cả hai $< 1$. Còn $0 < 0.8 < 1 \\Rightarrow c = \\log_{0.7} 0.8 > 0$? Khoan: $\\log_{0.7} 0.8 < \\log_{0.7} 0.7 = 1$, thực tế chọn trung gian với $0.7^0 = 1$ và $\\log_{0.7} 1 = 0$ để xếp thứ tự chính xác từng giá trị.

### 3. Bẫy kinh điển
- Quên điều kiện $x > 0$ trước khi giải phương trình/bất phương trình logarit.
- Nhầm đồ thị hàm lũy thừa $y = x^\\alpha$ khi $\\alpha < 0$ (nghịch biến trên $(0, +\\infty)$) với $0 < \\alpha < 1$ (đồng biến, cong lõm xuống).`,
    schedule: [
      'Phút 0–45: Làm phần lý thuyết & 60 câu trong `11_[VI]_Ham_so_mu_va_Logarit_Phan_01.pdf` và `12_[VI]_Ham_so_mu_va_Logarit_Phan_02.pdf`.',
      'Phút 45–85: Bấm giờ giải `13_[EN]_Bai_tap_Ham_so_mu_va_Luy_thua.pdf` (50 câu).',
      'Phút 85–110: Đối chiếu 2 file Giải (`Giai_11_12...md` và `Giai_13...md`) + luyện 9 từ `Ngày 05 - Mũ & Logarit` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 05',
    solutionFiles: [
      'Giai_11_12_Luy_thua_Logarit_60_cau.md',
      'Giai_13_Ham_so_mu_va_Luy_thua_50_cau.md'
    ],
    files: [
      {
        num: '11',
        id: '1QQLTDr8-XFpS8P363fMS8Aad8Bt7b7ap',
        cleanName: '11_[VI]_Ham_so_mu_va_Logarit_Phan_01.pdf',
        rawName: 'hàm số mũ.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '10. Hàm số mũ & Logarit',
        role: 'Lý thuyết & Bài tập Phần 1',
        pages: 8,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_11_12_Luy_thua_Logarit_60_cau.md',
        outcome: 'Thuộc công thức biến đổi lũy thừa, căn thức bậc n, logarit cơ bản và rút gọn biểu thức mũ–logarit chứa biến.'
      },
      {
        num: '12',
        id: '1VhQXeY63okqI26h7yL2zaSw6XPCy6bxm',
        cleanName: '12_[VI]_Ham_so_mu_va_Logarit_Phan_02.pdf',
        rawName: 'hàm số mũ 2.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '10. Hàm số mũ & Logarit',
        role: 'Lý thuyết & Bài tập Phần 2',
        pages: 9,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_11_12_Luy_thua_Logarit_60_cau.md',
        outcome: 'Nhận dạng đúng đồ thị hàm số mũ/logarit theo cơ số $a>1$ hay $0<a<1$, tìm được TXĐ và giải bất phương trình mũ–logarit không bị thiếu điều kiện.'
      },
      {
        num: '13',
        id: '16yWH8rSwjAJGAxNLHvh4L0vJQF6jC7G6',
        cleanName: '13_[EN]_Bai_tap_Ham_so_mu_va_Luy_thua.pdf',
        rawName: 'HÀM SỐ MŨ VÀ HÀM LŨY THỪA.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '10. Hàm số mũ & Logarit',
        role: '50 câu trắc nghiệm Tiếng Anh',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_13_Ham_so_mu_va_Luy_thua_50_cau.md',
        outcome: 'Làm quen cách hỏi Exponential/Power/Logarithmic function trong đề CSCA EN, thành thạo bài toán so sánh số thực dạng $a^b$ với $\\log_c d$.'
      }
    ]
  },
  {
    day: 6,
    folder: 'Ngay_06_Gia_tri_luong_giac_va_Goc_dac_biet',
    title: 'Bài 06: Đường tròn lượng giác & Giá trị lượng giác góc đặc biệt',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '90 phút',
    topicGroup: '08. Lượng giác',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.4 (CT #37, #38)',
      codes: 'CT #37 · CT #38',
      summary: 'CT #37 định nghĩa tọa độ lượng giác x/r, y/r, y/x; CT #38 quy tắc cung liên kết "Cos đối, Sin bù, Phụ chéo, Khác π tan".'
    },
    handCalcGuide: `**Bước 1:** Trừ/cộng bội $2\\pi$ ($360^\\circ$) để đưa góc về khoảng $[0, 2\\pi)$.\n**Bước 2:** Xác định góc phần tư (**I: tất cả $+$, II: Sin $+$, III: Tan/Cot $+$, IV: Cos $+$**) để chốt dấu trước khi khai căn.\n**Bước 3 (Quy tắc bàn tay):** Nhẩm nhanh $\\sin$ góc $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$ theo công thức $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$.`,
    goal: 'Áp dụng CT #37–#38 và quy tắc bàn tay tính tay góc đặc biệt để giải trọn 14/14 câu file `15` (Việt & Song ngữ ZH–VI).',
    kpi: {
      drillTarget: 'Viết lại được bảng giá trị lượng giác góc đặc biệt không cần nhìn tài liệu + giải 14/14 câu file `15`',
      timeBudget: '90 phút (25p bảng góc + 40p file `15` + 25p chấm giải & Excel Ngày 06)',
      passScore: '≥ 12/14 câu đúng (≥ 85%)'
    },
    theory: `### 1. Bảng công thức lượng giác cốt lõi
- **Đổi độ ↔ Radian:** $180^\\circ = \\pi\\text{ rad}$; độ dài cung $l = R\\alpha$.
- **Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; $\\tan\\alpha \\cdot \\cot\\alpha = 1$.
- **Quy tắc dấu 4 góc phần tư:**
  - Phần tư I $(0, \\frac{\\pi}{2})$: **Tất cả dương**.
  - Phần tư II $(\\frac{\\pi}{2}, \\pi)$: **Chỉ $\\sin$ dương** ($\\cos, \\tan < 0$).
  - Phần tư III $(\\pi, \\frac{3\\pi}{2})$: **Chỉ $\\tan, \\cot$ dương**.
  - Phần tư IV $(\\frac{3\\pi}{2}, 2\\pi)$: **Chỉ $\\cos$ dương**.
- **Mẹo "Cos đối – Sin bù – Phụ chéo – Hơn kém $\\pi$ tan/cot".**

### 2. Ví dụ minh họa
**Ví dụ 1:** Cho $\\sin\\alpha = \\frac{3}{5}$ và $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$. Tính $\\cos\\alpha$ và $\\tan\\alpha$.
- $\\cos^2\\alpha = 1 - \\frac{9}{25} = \\frac{16}{25}$. Vì $\\alpha$ thuộc phần tư II nên $\\cos\\alpha < 0 \\Rightarrow \\cos\\alpha = -\\frac{4}{5}$, $\\tan\\alpha = -\\frac{3}{4}$.

**Ví dụ 2:** Cho $\\tan\\alpha = 2$. Tính $P = \\frac{3\\sin\\alpha + 2\\cos\\alpha}{4\\sin\\alpha - 3\\cos\\alpha}$.
- Chia cả tử và mẫu cho $\\cos\\alpha$: $P = \\frac{3\\tan\\alpha + 2}{4\\tan\\alpha - 3} = \\frac{6+2}{8-3} = \\frac{8}{5}$.

### 3. Bẫy kinh điển
- Khai căn $\\cos\\alpha = \\pm\\sqrt{1-\\sin^2\\alpha}$ mà quên xét góc phần tư để lấy dấu âm/dương.`,
    schedule: [
      'Phút 0–25: Xem `14_[IMG-VI]_Bang_gia_tri_luong_giac_dac_biet.jpg` và chép tay 1 lần các góc đặc biệt.',
      'Phút 25–65: Đọc lý thuyết & làm toàn bộ 14 câu trong `15_[VI]_Gia_tri_luong_giac_cua_mot_goc.pdf`.',
      'Phút 65–90: Chấm với `../../Dap_an_va_Loi_giai/Giai_15_Gia_tri_luong_giac_14_cau.md` + học từ vựng lượng giác `Ngày 06–07` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 06',
    solutionFiles: ['Giai_15_Gia_tri_luong_giac_14_cau.md'],
    files: [
      {
        num: '14',
        id: '1xosqmt3pqi6wHh8Na14EtoRd0YM41Pj9',
        cleanName: '14_[IMG-VI]_Bang_gia_tri_luong_giac_dac_biet.jpg',
        rawName: 'bang-gia-tri-luong-giac-cua-mot-so-cung-va-goc-dac-biet-cua-ham-so-luong-giac.jpg',
        lang: 'IMG',
        langLabel: 'Hình ảnh (VI)',
        topic: '08. Lượng giác',
        role: 'Bảng tra cứu thuộc lòng',
        pages: 1,
        ansStatus: 'Bảng công thức ảnh',
        outcome: 'Đọc phản xạ ngay trong 2 giây giá trị sin/cos/tan/cot tại $0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}, \\pi$ và các cung liên kết.'
      },
      {
        num: '15',
        id: '1kRwA3HSnMt_PwWN-jMz9Jx-whG9Ujnru',
        cleanName: '15_[VI]_Gia_tri_luong_giac_cua_mot_goc.pdf',
        rawName: 'C1-B2-GIÁ TRỊ LƯỢNG GIÁC CỦA 1 GÓC LƯỢNG GIÁC-P3-GHÉP HS.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '08. Lượng giác',
        role: 'Lý thuyết & 14 câu luyện tập',
        pages: 5,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_15_Gia_tri_luong_giac_14_cau.md',
        outcome: 'Tính thuần thục giá trị lượng giác còn lại khi biết 1 giá trị + góc phần tư, và rút gọn biểu thức đẳng cấp sin–cos bằng cách chia cho $\\cos\\alpha$.'
      }
    ]
  },
  {
    day: 7,
    folder: 'Ngay_07_Ham_so_va_Phuong_trinh_luong_giac',
    title: 'Bài 07: Công thức cộng/nhân đôi, Chu kỳ & Phương trình lượng giác',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '100 phút',
    topicGroup: '08. Lượng giác',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.4 (CT #39 – #49)',
      codes: 'CT #39 – #49',
      summary: 'CT #39–#45 công thức cộng, nhân đôi, hạ bậc; CT #46 góc phụ trợ a sin x + b cos x; CT #47–#49 định lý Sin, Cosin và cực trị tam giác.'
    },
    handCalcGuide: `**Bước 1:** Phá cung liên kết bằng **CT #38**, rồi dùng **CT #42–#45** đưa về cùng góc $x$ hoặc $2x$.\n**Bước 2:** Với biểu thức dạng $a\\sin x + b\\cos x$, chốt ngay biên độ $\\sqrt{a^2+b^2}$ (**CT #46**).\n**Bước 3 (Mẹo thử góc không máy tính):** Với câu rút gọn đẳng thức lượng giác, thay thẳng $\\alpha = 30^\\circ$ (hoặc $45^\\circ$) vào đề và 4 đáp án để chọn trong 15 giây!`,
    goal: 'Áp dụng CT #39–#49 tính chuẩn chu kỳ hàm lượng giác, công thức nhân đôi/hạ bậc và giải được phương trình lượng giác cơ bản qua 35 câu cốt lõi.',
    kpi: {
      drillTarget: 'Hoàn thành phần bài tập chọn lọc file `16` (13 trang) + đọc kỹ ghi chú trực quan file `17`',
      timeBudget: '100 phút (50p file `16` + 25p file `17` + 25p chấm giải & ôn công thức)',
      passScore: '≥ 80% các câu đã làm trong `Giai_16`'
    },
    theory: `### 1. Chu kỳ & Công thức biến đổi lượng giác hay thi CSCA
- **Chu kỳ hàm chuẩn:** $y = A\\sin(\\omega x + \\varphi)$ và $y = A\\cos(\\omega x + \\varphi)$ có chu kỳ $T = \\frac{2\\pi}{|\\omega|}$; $y = A\\tan(\\omega x + \\varphi)$ có $T = \\frac{\\pi}{|\\omega|}$.
- **Công thức cộng & nhân đôi:**
  - $\\sin(a\\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$; $\\cos(a\\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$.
  - $\\sin 2a = 2\\sin a\\cos a$; $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.
- **Công thức hạ bậc:** $\\cos^2 a = \\frac{1+\\cos 2a}{2}$; $\\sin^2 a = \\frac{1-\\cos 2a}{2}$.
- **Công thức phụ trợ $\\sin x + \\cos x$:** $a\\sin x + b\\cos x = \\sqrt{a^2+b^2}\\sin(x+\\varphi)$ nên đạt min/max tại $\\pm\\sqrt{a^2+b^2}$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Tìm chu kỳ và tập giá trị của $y = 3\\sin(2x - \\frac{\\pi}{4}) + 1$.
- Chu kỳ $T = \\frac{2\\pi}{2} = \\pi$.
- Vì $-1 \\le \\sin(\\dots) \\le 1 \\Rightarrow -2 \\le y \\le 4$, vậy tập giá trị là $[-2, 4]$.

**Ví dụ 2:** Tính $\\cos 2\\alpha$ biết $\\sin\\alpha = \\frac{1}{3}$.
- $\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 1 - 2(\\frac{1}{9}) = \\frac{7}{9}$.

### 3. Bẫy kinh điển
- Nhầm chu kỳ của $\\tan(\\omega x)$ là $\\frac{2\\pi}{|\\omega|}$ (đáp án đúng là $\\frac{\\pi}{|\\omega|}$).
- Quên điều kiện $\\cos x \\ne 0$ khi giải phương trình chứa $\\tan x$.`,
    schedule: [
      'Phút 0–50: Học và giải các dạng câu trong `16_[VI]_Chuong_01_Ham_so_luong_giac.pdf`.',
      'Phút 50–75: Xem sơ đồ tóm tắt bằng tay trong `17_[VI]_Ghi_chu_bo_sung_Luong_giac.pdf` để nhớ hình dáng đồ thị sin/cos/tan.',
      'Phút 75–100: Đối chiếu lời giải trong `../../Dap_an_va_Loi_giai/Giai_16_Ham_so_va_PT_luong_giac.md` + ôn tiếp từ vựng `Ngày 06` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 06',
    solutionFiles: ['Giai_16_Ham_so_va_PT_luong_giac.md'],
    files: [
      {
        num: '16',
        id: '13kbN_V9Wd3U2Javu3pzo2P14kzDZ1Zf5',
        cleanName: '16_[VI]_Chuong_01_Ham_so_luong_giac.pdf',
        rawName: 'CHƯƠNG 1 HÀM SỐ LƯỢNG GIÁC.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '08. Lượng giác',
        role: 'Bài giảng & Bài tập hàm số – PT lượng giác',
        pages: 13,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_16_Ham_so_va_PT_luong_giac.md',
        outcome: 'Tìm nhanh chu kỳ, tập xác định, min/max của hàm $A\\sin(\\omega x+\\varphi)+C$ và giải được nghiệm phương trình $\\sin x=m, \\cos x=m, \\tan x=m$.'
      },
      {
        num: '17',
        id: '1t2cEd70Lnc0RS0PMRCXNBQyt45XV5Nli',
        cleanName: '17_[VI]_Ghi_chu_bo_sung_Luong_giac.pdf',
        rawName: 'Ghi chú ngày 29 thg 12, 2025 (2).pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '08. Lượng giác',
        role: 'Ghi chú vẽ tay đường tròn & đồ thị',
        pages: 5,
        ansStatus: 'Tài liệu ghi chú ôn tập',
        outcome: 'Nhìn được hình ảnh đồ thị 4 hàm lượng giác và đọc trực tiếp các khoảng đồng biến/nghịch biến, trục đối xứng của sin và cos.'
      }
    ]
  },
  {
    day: 8,
    folder: 'Ngay_08_Day_so_Cap_so_cong_Cap_so_nhan',
    title: 'Bài 08: Dãy số, CSC, CSN & CSN lùi vô hạn + Checkpoint 2',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '120 phút',
    topicGroup: '09. Dãy số, CSC & CSN',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.3 (CT #24 – #36)',
      codes: 'CT #24 – #36',
      summary: 'CT #24–#27 công thức tổng quát & tổng CSC/CSN; CT #28–#29 mẹo chỉ số m+n=p+q; CT #32–#36 tách sai phân khử liên tiếp & tổng hỗn hợp.'
    },
    handCalcGuide: `**Bước 1:** Kiểm tra ngay xem đề có thể dùng **CT #28** ($m+n=p+q \\implies a_m+a_n=a_p+a_q$) hoặc $S_{2k-1}=(2k-1)a_k$ để khỏi giải hệ $(a_1, d)$.\n**Bước 2:** Dạng phân thức $\\frac{1}{n(n+1)}$ dùng ngay **CT #32–#35** triệt tiêu phần giữa.\n**Bước 3 (Mẹo thử nhanh):** Với câu tìm công thức $a_n$ hoặc $S_n$, tính bằng tay $a_1, a_2, S_2 = a_1+a_2$ rồi thế $n=1, 2$ vào A/B/C/D.`,
    goal: 'Áp dụng CT #24–#36 giải nhanh 35 câu cốt lõi CSC, CSN, CSN lùi vô hạn (các câu còn lại [Mở rộng]) và vượt qua Checkpoint 2.',
    kpi: {
      drillTarget: 'Thuộc 3 ảnh công thức `18–20` + giải 40 câu chọn lọc file `21` + hoàn thành Checkpoint 02 (10 câu)',
      timeBudget: '120 phút (20p ảnh công thức + 55p file `21` + 15p Checkpoint 02 + 30p chấm & Excel)',
      passScore: '≥ 80% ở file `21` VÀ ≥ 8/10 câu trong Bài kiểm tra Mốc 02'
    },
    theory: `### 1. Bộ 6 công thức CSC & CSN ăn điểm tuyệt đối
- **Cấp số cộng (AP / \`等差数列\`):** công sai $d = u_{n+1} - u_n$:
  - $u_n = u_1 + (n-1)d$
  - Tính chất 3 số hạng liên tiếp: $u_{k-1} + u_{k+1} = 2u_k$ (tổng quát: $m+n=p+q \\Rightarrow u_m+u_n=u_p+u_q$).
  - Tổng $n$ số đầu: $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$.
- **Cấp số nhân (GP / \`等比数列\`):** công bội $q = \\frac{u_{n+1}}{u_n}$:
  - $u_n = u_1 \\cdot q^{n-1}$
  - Tính chất: $u_{k-1} \\cdot u_{k+1} = u_k^2$.
  - Tổng $n$ số đầu ($q \\ne 1$): $S_n = u_1\\frac{1-q^n}{1-q}$.
  - **CSN lùi vô hạn** ($|q| < 1$): $S = \\frac{u_1}{1-q}$.
- **Mẹo hay thi:** $u_n = \\begin{cases} S_1 & (n=1) \\\\ S_n - S_{n-1} & (n \\ge 2) \\end{cases}$ và với CSN thì $S_k, S_{2k}-S_k, S_{3k}-S_{2k}$ lập thành một CSN mới với công bội $q^k$!

### 2. Ví dụ minh họa
**Ví dụ 1:** CSC có $u_3 + u_7 = 18$. Tính $S_9$.
- $u_1 + u_9 = u_3 + u_7 = 18 \\Rightarrow S_9 = \\frac{9(u_1+u_9)}{2} = \\frac{9 \\cdot 18}{2} = 81$.

**Ví dụ 2:** CSN có $S_2 = 4$, $S_4 = 20$ ($q > 0$). Tính $S_6$.
- $S_2 = 4$, $S_4 - S_2 = 16 \\Rightarrow q^2 = \\frac{16}{4} = 4 \\Rightarrow S_6 - S_4 = 16 \\cdot 4 = 64 \\Rightarrow S_6 = 20 + 64 = 84$.

### 3. Bẫy kinh điển
- Dùng $u_n = S_n - S_{n-1}$ cho $n=1$ mà không kiểm tra lại xem $u_1 = S_1$ có khớp công thức tổng quát không!
- Áp dụng công thức $S = \\frac{u_1}{1-q}$ khi $|q| \\ge 1$.`,
    schedule: [
      'Phút 0–20: Học 3 ảnh công thức `18`, `19`, `20`.',
      'Phút 20–75: Giải các dạng tiêu biểu trong `21_[VI]_On_tap_chuong_Day_so.pdf` (ưu tiên phần trắc nghiệm & câu tính $S_n$, kiểm tra lại trong `Giai_21...md`).',
      'Phút 75–90: Làm **Checkpoint 2** (`./Bai_kiem_tra_Moc_02_Mu_Log_Luong_giac_Day_so.md`) trong 15 phút.',
      'Phút 90–120: Chấm Checkpoint 2 + luyện từ vựng `Ngày 08 - Dãy số` trong Excel.'
    ],
    vocabDayFilter: 'Ngày 08',
    checkpointFile: 'Bai_kiem_tra_Moc_02_Mu_Log_Luong_giac_Day_so.md',
    solutionFiles: ['Giai_21_Day_so_CSC_CSN_92_cau.md'],
    files: [
      {
        num: '18',
        id: '1Eo8xmdPk6X3Evxe9w4QjEx-uajk3ot1c',
        cleanName: '18_[IMG-VI]_Cong_thuc_Cap_so_cong.png',
        rawName: 'cấp số cộng.png',
        lang: 'IMG',
        langLabel: 'Hình ảnh (VI)',
        topic: '09. Dãy số, CSC & CSN',
        role: 'Bảng công thức CSC',
        pages: 1,
        ansStatus: 'Bảng công thức ảnh',
        outcome: 'Nhớ ngay 4 công thức CSC: $u_n$, tính chất trung bình cộng $u_{k-1}+u_{k+1}=2u_k$ và $S_n$.'
      },
      {
        num: '19',
        id: '1g5bvvvy1nuNzYOuzGXAWMM3EDg19XNfs',
        cleanName: '19_[IMG-VI]_Cong_thuc_Cap_so_nhan.jpg',
        rawName: 'cong-thuc-cap-so-nhan-day-du-chi-tiet-min-642x375.jpg',
        lang: 'IMG',
        langLabel: 'Hình ảnh (VI)',
        topic: '09. Dãy số, CSC & CSN',
        role: 'Bảng công thức CSN',
        pages: 1,
        ansStatus: 'Bảng công thức ảnh',
        outcome: 'Nhớ công thức $u_n$, tính chất trung bình nhân $u_{k-1}u_{k+1}=u_k^2$ và tổng $S_n$ (lưu ý cả trường hợp $q=1$).'
      },
      {
        num: '20',
        id: '1jm6RZM2wrW99RVNCJBvMpwS3iTIqhBGE',
        cleanName: '20_[IMG-VI]_Cong_thuc_Cap_so_nhan_lui_vo_han.jpg',
        rawName: 'gen-h-z7528034888992_faba1d307ab496e558122266b6822cfe.jpg',
        lang: 'IMG',
        langLabel: 'Hình ảnh (VI)',
        topic: '09. Dãy số, CSC & CSN',
        role: 'Công thức CSN lùi vô hạn',
        pages: 1,
        ansStatus: 'Bảng công thức ảnh',
        outcome: 'Biết điều kiện $|q|<1$ và tính tổng vô hạn $S = \\frac{u_1}{1-q}$ cho bài toán dãy số hoặc số thập phân vô hạn tuần hoàn.'
      },
      {
        num: '21',
        id: '171dP3FzYofRTE6cchFWtbTMBw57w3kPl',
        cleanName: '21_[VI]_On_tap_chuong_Day_so.pdf',
        rawName: 'ôn tập chương dãy số.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '09. Dãy số, CSC & CSN',
        role: '92 câu ôn tập tổng hợp Dãy số',
        pages: 11,
        ansStatus: 'Có file giải kèm theo (cùng đáp án trang 1)',
        solutionFile: 'Giai_21_Day_so_CSC_CSN_92_cau.md',
        outcome: 'Xử lý thành thạo dãy truy hồi, tìm công sai/công bội từ hệ phương trình 2 ẩn $u_1, d$ (hoặc $q$) và tính tổng dãy số.'
      }
    ]
  },
  {
    day: 9,
    folder: 'Ngay_09_Phuong_trinh_duong_thang_va_duong_tron',
    title: 'Bài 09: Phương trình Đường thẳng & Lý thuyết Đường tròn',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '110 phút',
    topicGroup: '05 & 06. Đường thẳng & Đường tròn',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.5 (CT #50–#57) · Mục 2.6 (CT #58–#61) · Mục 2.7 (CT #70, #74–#80)',
      codes: 'CT #50–#61 · CT #70 · CT #74–#80',
      summary: 'Liên kết đầy đủ Đường thẳng Oxy (CT #74–#80), Vectơ song song/vuông góc/tích vô hướng (CT #50–#57) và Đường thẳng–Mặt phẳng Oxyz (CT #58–#61).'
    },
    handCalcGuide: `**Bước 1:** Với đường thẳng song song, kiểm tra **cùng bộ hệ số $(A, B)$** trước khi áp dụng **CT #80** ($d = \\frac{|C_1-C_2|}{\\sqrt{A^2+B^2}}$).\n**Bước 2:** Tận dụng bộ ba Pitago $(3,4,5), (5,12,13), (1,2,2\\to 3)$ ở mẫu $\\sqrt{A^2+B^2}$ để tính tay khoảng cách không căn lẻ.\n**Bước 3 (Mẹo thử điểm):** Thế thẳng tọa độ điểm đi qua vào 4 phương trình A/B/C/D để loại nhanh phương án sai.`,
    goal: 'Áp dụng CT #50–#61 & CT #74–#80 làm chủ Đường thẳng Oxy, Vectơ cơ bản và Lý thuyết Đường tròn qua `22`/`22B` và `23`.',
    kpi: {
      drillTarget: 'Hoàn thành 20 câu trọng tâm file `22` (Đường thẳng) + giải trọn file `23` (Đường tròn VI)',
      timeBudget: '110 phút (50p Đường thẳng + 40p Đường tròn + 20p chấm giải & Excel Ngày 09)',
      passScore: '≥ 80% các câu làm đúng'
    },
    theory: `### 1. Công thức Hình học giải tích phẳng Oxy
- **Đường thẳng $\\Delta: Ax + By + C = 0$:**
  - Vectơ pháp tuyến $\\vec{n}=(A; B)$, vectơ chỉ phương $\\vec{u}=(-B; A)$, hệ số góc $k = -\\frac{A}{B}$.
  - Hai đường thẳng song song: $\\frac{A_1}{A_2} = \\frac{B_1}{B_2} \\ne \\frac{C_1}{C_2}$; vuông góc: $A_1A_2 + B_1B_2 = 0$.
  - **Khoảng cách từ $M(x_0, y_0)$ đến $\\Delta$:** $d(M,\\Delta) = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2+B^2}}$.
- **Đường tròn $(C)$:**
  - Dạng 1 (chính tắc): $(x-a)^2 + (y-b)^2 = R^2 \\Rightarrow$ Tâm $I(a,b)$, bán kính $R$.
  - Dạng 2 (khai triển): $x^2 + y^2 + Dx + Ey + F = 0$ (hoặc $-2ax - 2by + c = 0$): Tâm $I(-\\frac{D}{2}, -\\frac{E}{2})$, điều kiện tồn tại $D^2 + E^2 - 4F > 0$, bán kính $R = \\frac{\\sqrt{D^2 + E^2 - 4F}}{2}$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Tìm $m$ để hai đường thẳng $mx + 2y - 1 = 0$ và $x + (m+1)y + 4 = 0$ song song.
- Điều kiện song song: $m(m+1) - 2\\cdot 1 = 0 \\iff m^2+m-2=0 \\iff m=1$ hoặc $m=-2$. Kiểm tra tỷ lệ hệ số tự do thấy cả 2 đều không trùng $\\Rightarrow m \\in \\{1, -2\\}$.

**Ví dụ 2:** Đường tròn $x^2 + y^2 - 4x + 6y - 3 = 0$ có tâm và bán kính là?
- $a = 2, b = -3, R = \\sqrt{2^2 + (-3)^2 - (-3)} = \\sqrt{16} = 4$.

### 3. Bẫy kinh điển
- Quên chia $-2$ khi đọc tâm đường tròn từ dạng khai triển, hoặc quên kiểm tra điều kiện $a^2+b^2-c > 0$.
- Thiếu giá trị tuyệt đối ở công thức khoảng cách $d(M,\\Delta)$.`,
    schedule: [
      'Phút 0–50: Học lý thuyết & giải các dạng cơ bản trong `22_[VI]_Phuong_trinh_duong_thang.pdf` (đối chiếu bảng đáp án trang 11 của PDF).',
      'Phút 50–90: Làm trọn file `23_[VI]_Phuong_trinh_duong_tron_Ly_thuyet.pdf`, chấm bằng `Giai_23_24_25...md`.',
      'Phút 90–110: Luyện từ vựng `Ngày 09 - Hình học Oxy` trong file Excel.'
    ],
    vocabDayFilter: 'Ngày 09',
    solutionFiles: [
      'Giai_22_Phuong_trinh_duong_thang.md',
      'Giai_23_24_25_Phuong_trinh_duong_tron.md'
    ],
    files: [
      {
        num: '22',
        id: '1a3Aq8GnqnX2Kpy0NoPxvvHUsCBA0ZCNR',
        cleanName: '22_[VI]_Phuong_trinh_duong_thang.pdf',
        rawName: 'PHƯƠNG TRÌNH ĐƯỜNG THẲNG.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '06. Phương trình đường thẳng',
        role: 'Lý thuyết & Bài tập Đường thẳng (có ĐA P11 + Giai_22)',
        pages: 50,
        ansStatus: 'Có ĐA trong PDF (P11) + Hướng dẫn giải (Giai_22)',
        solutionFile: 'Giai_22_Phuong_trinh_duong_thang.md',
        outcome: 'Viết được PT đường thẳng qua 2 điểm / biết pháp tuyến, xét song song–vuông góc có tham số và áp dụng chuẩn CT #79, #80.'
      },
      {
        num: '23',
        id: '13Im_IDdf9ycv3h3XKYsPDSNSkiGr0r5G',
        cleanName: '23_[VI]_Phuong_trinh_duong_tron_Ly_thuyet.pdf',
        rawName: 'PHƯƠNG TRÌNH ĐƯỜNG TRÒN.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '05. Phương trình đường tròn',
        role: 'Lý thuyết & Bài tập Đường tròn',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_23_24_25_Phuong_trinh_duong_tron.md',
        outcome: 'Xác định nhanh tâm, bán kính, điều kiện là đường tròn và viết được phương trình tiếp tuyến của đường tròn tại 1 điểm hoặc biết khoảng cách tâm.'
      }
    ]
  },
  {
    day: 10,
    folder: 'Ngay_10_Luyen_tap_Duong_tron_Anh_Trung',
    title: 'Bài 10: Thực hành Đường tròn Song ngữ Anh – Trung (Tương giao & Tiếp tuyến)',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '90 phút',
    topicGroup: '05. Phương trình đường tròn',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.7 (CT #70, #78, #79, #83, #101–#103)',
      codes: 'CT #70 · CT #78 · CT #79 · CT #83 · CT #101–#103',
      summary: 'CT #70 đọc tâm & bán kính đường tròn, CT #79 khoảng cách tâm–đường, CT #83 dây cung 2√(R²-d²), CT #101–#103 vectơ trong đường tròn.'
    },
    handCalcGuide: `**Bước 1:** Chia $-2$ hệ số $x, y$ để lấy tâm $I(-\\frac{D}{2}, -\\frac{E}{2})$, kiểm tra $a^2+b^2-F > 0$.\n**Bước 2:** Tính khoảng cách $d(I, \\Delta)$ bằng **CT #79**, so sánh với $R$ (nhẩm nhanh bình phương $d^2$ vs $R^2$ để khỏi khai căn).\n**Bước 3:** Tính dây cung bằng **CT #83**: $AB = 2\\sqrt{R^2 - d^2}$ (nhớ nhân đôi!).`,
    goal: 'Áp dụng CT #70, #79, #83 giải nhanh bài toán tương giao đường thẳng – đường tròn, độ dài dây cung và tiếp tuyến qua đề song ngữ Anh–Trung.',
    kpi: {
      drillTarget: 'Hoàn thành 100% câu hỏi trong file `24` (EN) và đối chiếu toàn bộ thuật ngữ qua file `25` (ZH)',
      timeBudget: '90 phút (40p làm EN + 25p đọc ZH + 25p chấm giải & Excel)',
      passScore: '≥ 80% đúng ở file `24`/`25`'
    },
    theory: `### 1. Vị trí tương đối Đường thẳng & Đường tròn (Dùng $d = d(I,\\Delta)$ vs $R$)
- $d > R$: Đường thẳng không cắt đường tròn (khoảng cách ngắn nhất từ điểm trên $(C)$ đến $\\Delta$ là $d - R$).
- $d = R$: **Tiếp xúc** (\`相切\` / *Tangent*). Đường thẳng là tiếp tuyến!
- $d < R$: **Cắt nhau tại 2 điểm** $A, B$. Công thức **độ dài dây cung (Chord / \`弦长\`)**:
  $$AB = 2\\sqrt{R^2 - d^2}$$

### 2. Ví dụ minh họa
**Ví dụ:** Đường tròn $(x-1)^2 + (y+2)^2 = 10$ cắt đường thẳng $x + y - 1 = 0$ theo dây cung dài bao nhiêu?
- Tâm $I(1, -2)$, $R^2 = 10$.
- $d(I, \\Delta) = \\frac{|1 - 2 - 1|}{\\sqrt{1^2+1^2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$.
- Độ dài dây cung $AB = 2\\sqrt{10 - 2} = 2\\sqrt{8} = 4\\sqrt{2}$.

### 3. Bẫy kinh điển
- Quên nhân $2$ khi tính dây cung $AB = 2\\sqrt{R^2 - d^2}$ (chỉ lấy $\\sqrt{R^2-d^2}$ là nửa dây cung!).
- Khi kiểm tra vị trí tương đối 2 đường tròn $(I_1, R_1)$ và $(I_2, R_2)$: tiếp xúc ngoài $\\iff I_1I_2 = R_1+R_2$, tiếp xúc trong $\\iff I_1I_2 = |R_1-R_2|$.`,
    schedule: [
      'Phút 0–40: Bấm giờ làm toàn bộ `24_[EN]_Bai_tap_Phuong_trinh_duong_tron.pdf`.',
      'Phút 40–65: Mở `25_[ZH]_Bai_tap_Phuong_trinh_duong_tron.pdf`, luyện phản xạ nhận diện từ: 圆心 (tâm), 半径 (bán kính), 切线 (tiếp tuyến), 弦长 (độ dài dây cung).',
      'Phút 65–90: Chấm điểm với `Giai_23_24_25_Phuong_trinh_duong_tron.md` + ôn tiếp từ vựng `Ngày 09` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 09',
    solutionFiles: ['Giai_23_24_25_Phuong_trinh_duong_tron.md'],
    files: [
      {
        num: '24',
        id: '1_Ots2YeN1ci2w2es8Rmwtt0I6aUxXzf2',
        cleanName: '24_[EN]_Bai_tap_Phuong_trinh_duong_tron.pdf',
        rawName: 'PHƯƠNG TRÌNH ĐƯỜNG TRÒN en-US.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '05. Phương trình đường tròn',
        role: 'Bài luyện Tiếng Anh',
        pages: 4,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_23_24_25_Phuong_trinh_duong_tron.md',
        outcome: 'Giải nhanh bài toán tương giao, độ dài dây cung $2\\sqrt{R^2-d^2}$, vị trí tương đối hai đường tròn và tiếp tuyến bằng tiếng Anh.'
      },
      {
        num: '25',
        id: '1NRGElnOGt5rXlQwOU1wQB25F4-abwlxC',
        cleanName: '25_[ZH]_Bai_tap_Phuong_trinh_duong_tron.pdf',
        rawName: 'PRACTICE CIRCLE EQUATION zh-Hans.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '05. Phương trình đường tròn',
        role: 'Bài luyện Tiếng Trung',
        pages: 5,
        ansStatus: 'Dùng chung file giải 23–25',
        solutionFile: 'Giai_23_24_25_Phuong_trinh_duong_tron.md',
        outcome: 'Đọc hiểu trực tiếp câu hỏi đường tròn tiếng Trung (相切 tiếp xúc, 相交 cắt nhau, 相离 không cắt).'
      }
    ]
  },
  {
    day: 11,
    folder: 'Ngay_11_Ba_duong_Conic',
    title: 'Bài 11: Ba đường Conic (Elip, Hypebol, Parabol) + Checkpoint 3',
    phase: 'Giai đoạn 1: Nền tảng & 8 Chuyên đề trọng tâm',
    priority: 'Trọng tâm cao (Top 8)',
    duration: '120 phút',
    topicGroup: '07. Ba đường Conic',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.7 (CT #71–#73, #81–#100)',
      codes: 'CT #71–#73 · CT #81–#100',
      summary: 'CT #71–#73 định nghĩa Elip/Hypebol/Parabol; CT #81 điểm sai chia đôi dây cung; CT #84–#97 bán kính qua tiêu, tâm sai e và thông kinh.'
    },
    handCalcGuide: `**Bước 1:** Kiểm tra trục chính nằm dưới $x^2$ hay $y^2$ (với Elip lấy mẫu lớn hơn làm $a^2$; với Hypebol lấy hạng tử dấu $+$ làm $a^2$).\n**Bước 2:** Nhớ dấu $c^2$: Elip $c^2 = a^2 - b^2$ ($e < 1$), Hypebol $c^2 = a^2 + b^2$ ($e > 1$).\n**Bước 3 (Mẹo tính tay):** Dây cung qua tiêu vuông góc trục (Thông kinh) lấy luôn **CT #96–#97** ($\\frac{2b^2}{a}$ hoặc $2p$), không cần lập hệ tọa độ giao điểm.`,
    goal: 'Áp dụng CT #71–#73 & #81–#100 thuộc bảng so sánh 3 đường Conic, giải 40 câu cốt lõi (phần còn lại [Mở rộng]) và vượt qua Checkpoint 3.',
    kpi: {
      drillTarget: 'Học hết phần lý thuyết + ví dụ trọng tâm file `26` (VI), làm luyện tập file `27` (EN) + thi Checkpoint 03 (10 câu)',
      timeBudget: '120 phút (40p file `26` + 40p file `27` + 15p Checkpoint 03 + 25p chấm & Excel Ngày 11)',
      passScore: '≥ 8/10 câu đúng trong Bài kiểm tra Mốc 03'
    },
    theory: `### 1. Bảng so sánh 3 đường Conic (Trục nằm ngang Ox)
| Đại lượng | Elip ($\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1, a>b>0$) | Hypebol ($\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$) | Parabol ($y^2 = 2px, p>0$) |
| :--- | :--- | :--- | :--- |
| **Quan hệ $a,b,c$** | $a^2 = b^2 + c^2$ ($a$ lớn nhất) | $c^2 = a^2 + b^2$ ($c$ lớn nhất) | Tiêu điểm $F(\\frac{p}{2}, 0)$ |
| **Tâm sai $e = \\frac{c}{a}$** | $0 < e < 1$ | $e > 1$ | $e = 1$ |
| **Định nghĩa** | $MF_1 + MF_2 = 2a$ | $|MF_1 - MF_2| = 2a$ | $MF = d(M, d_{\\text{chuẩn}})$ |
| **Tiệm cận / Chuẩn** | Đường chuẩn $x = \\pm \\frac{a^2}{c}$ | Tiệm cận $y = \\pm \\frac{b}{a}x$ | Đường chuẩn $x = -\\frac{p}{2}$ |

### 2. Ví dụ minh họa
**Ví dụ 1:** Hypebol $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ có tiêu cự, tâm sai và phương trình tiệm cận là gì?
- $a = 3, b = 4 \\Rightarrow c = \\sqrt{9+16} = 5$. Tiêu cự $2c = 10$, tâm sai $e = \\frac{5}{3}$, tiệm cận $y = \\pm\\frac{4}{3}x$.

**Ví dụ 2:** Parabol $y^2 = 8x$ đi qua điểm $M$ có hoành độ $x_M = 4$. Tính khoảng cách $MF$ đến tiêu điểm.
- $2p = 8 \\Rightarrow p = 4$. Khoảng cách $MF = x_M + \\frac{p}{2} = 4 + 2 = 6$.

### 3. Bẫy kinh điển
- Nhầm $a^2 = b^2 + c^2$ (Elip) với $c^2 = a^2 + b^2$ (Hypebol).
- Trong Elip dạng $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$, mẫu lớn hơn nằm dưới $y^2$ nên trục lớn nằm trên **trục $Oy$** ($a=5, b=3$)!`,
    schedule: [
      'Phút 0–40: Học phần lý thuyết và làm bài tập tiêu biểu trong `26_[VI]_Ba_duong_Conic_Ly_thuyet.pdf`.',
      'Phút 40–80: Làm đề luyện Tiếng Anh `27_[EN]_Ba_duong_Conic_Luyen_tap.pdf` để thuộc thuật ngữ Ellipse, Hyperbola, Parabola, Focus, Eccentricity, Asymptote.',
      'Phút 80–95: Làm **Checkpoint 3** (`./Bai_kiem_tra_Moc_03_Hinh_hoc_giai_tich.md`) trong 15 phút.',
      'Phút 95–120: Chấm với `Giai_26_27...md` + đáp án Checkpoint 3 + luyện từ vựng `Ngày 11 - Conic` trên Excel.'
    ],
    vocabDayFilter: 'Ngày 11',
    checkpointFile: 'Bai_kiem_tra_Moc_03_Hinh_hoc_giai_tich.md',
    solutionFiles: ['Giai_26_27_Ba_duong_Conic.md'],
    files: [
      {
        num: '26',
        id: '1gC906HHjrG70UntfICRqKGyOxtjv40dB',
        cleanName: '26_[VI]_Ba_duong_Conic_Ly_thuyet.pdf',
        rawName: 'BA ĐƯỜNG CONIC (1).pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '07. Ba đường Conic',
        role: 'Lý thuyết & Bài tập (VI)',
        pages: 15,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_26_27_Ba_duong_Conic.md',
        outcome: 'Nhận dạng phương trình chính tắc Elip/Hypebol/Parabol (kể cả trường hợp trục đứng $Oy$), tìm được tiêu điểm, tâm sai $e$, đường chuẩn và tiệm cận.'
      },
      {
        num: '27',
        id: '1mKNzBvCwnYBuhiZOnfk09IAW2-9jrtm6',
        cleanName: '27_[EN]_Ba_duong_Conic_Luyen_tap.pdf',
        rawName: 'BA ĐƯỜNG CONIC (1) en-US.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '07. Ba đường Conic',
        role: 'Bài luyện Tiếng Anh',
        pages: 19,
        ansStatus: 'Dùng chung file giải 26–27',
        solutionFile: 'Giai_26_27_Ba_duong_Conic.md',
        outcome: 'Làm quen 100% thuật ngữ Conic tiếng Anh: Vertex, Foci, Eccentricity, Asymptotes, Directrix, Major/Minor axis.'
      }
    ]
  },
  {
    day: 12,
    folder: 'Ngay_12_So_phuc',
    title: 'Bài 12: Số phức (Complex Numbers — Song ngữ Anh & Trung)',
    phase: 'Giai đoạn 2: Chuyên đề bổ sung & Hệ thống hóa',
    priority: 'Chuyên đề bổ sung',
    duration: '90 phút',
    topicGroup: '04. Số phức',
    handbookRefs: {
      section: 'Ngày 12 — Số phức · Bổ trợ Mục 2.4 (CT #37)',
      codes: 'i⁴ = 1 · (1±i)² = ±2i · |z₁/z₂| = |z₁|/|z₂|',
      summary: 'Nhẩm nhanh lũy thừa i^(n mod 4), mẹo chia số phức không cần nhân liên hợp bằng tính môđun hai vế và cặp biến đổi vàng (1+i)/(1-i)=i.'
    },
    handCalcGuide: `**Bước 1:** Với $i^n$, lấy $n$ chia $4$ lấy số dư ($i^1=i, i^2=-1, i^3=-i, i^4=1$).\n**Bước 2:** Thuộc cặp vàng: $(1+i)^2 = 2i$, $(1-i)^2 = -2i$, $\\frac{1+i}{1-i} = i$, $\\frac{1-i}{1+i} = -i$.\n**Bước 3 (Mẹo tính tay môđun):** Khi đề chỉ hỏi $|z|$ từ phương trình $(a+bi)z = c+di$, **lấy môđun 2 vế ngay** $|z| = \\frac{\\sqrt{c^2+d^2}}{\\sqrt{a^2+b^2}}$, khỏi giải tìm $z$!`,
    goal: 'Áp dụng mẹo chu kỳ $i^n$ và môđun hai vế để giải trọn 40/40 câu Số phức hoàn toàn bằng tay trong dưới 40 phút.',
    kpi: {
      drillTarget: 'Hoàn thành trọn vẹn 40/40 câu trong `28` (EN) + đối chiếu thuật ngữ với `29` (ZH)',
      timeBudget: '90 phút (45p làm 40 câu + 25p chấm giải từng câu + 20p Excel Ngày 12)',
      passScore: '≥ 34/40 câu đúng (≥ 85%)'
    },
    theory: `### 1. Toàn bộ công thức Số phức gói gọn trong 5 dòng
- **Đơn vị ảo:** $i^2 = -1$, chu kỳ lặp 4: $i^1=i, i^2=-1, i^3=-i, i^4=1$ (nên $i^n = i^{n \\bmod 4}$).
- **Số phức $z = a + bi$ ($a,b \\in \\mathbb{R}$):**
  - Phần thực (\`实部\` / Real part): $\\text{Re}(z) = a$.
  - **Phần ảo (\`虚部\` / Imaginary part): $\\text{Im}(z) = b$ (KHÔNG có chữ $i$ đi kèm!)**.
  - Số phức liên hợp (\`共轭复数\` / Conjugate): $\\bar{z} = a - bi$.
  - Môđun (\`模\` / Modulus): $|z| = \\sqrt{a^2 + b^2}$; tính chất: $|z_1 z_2| = |z_1||z_2|$, $|\\frac{z_1}{z_2}| = \\frac{|z_1|}{|z_2|}$, $z\\bar{z} = |z|^2$.
- **Phép chia số phức:** Nhân cả tử và mẫu với số phức liên hợp của mẫu: $\\frac{z_1}{z_2} = \\frac{z_1 \\bar{z}_2}{|z_2|^2}$.
- **Điểm biểu diễn trên mặt phẳng phức:** $M(a, b)$; $z$ là số thuần ảo khi $a = 0$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Tính $z = \\frac{1+2i}{1-i}$ và tìm phần ảo của $z$.
- $z = \\frac{(1+2i)(1+i)}{1^2+(-1)^2} = \\frac{1 + i + 2i + 2i^2}{2} = \\frac{-1 + 3i}{2} = -\\frac{1}{2} + \\frac{3}{2}i$.
- Phần ảo là $\\frac{3}{2}$ (**không viết** $\\frac{3}{2}i$!).

**Ví dụ 2:** Cho $(1+i)z = 2 - i$. Tính $|z|$.
- Lấy môđun hai vế không cần tìm $z$: $|1+i| \\cdot |z| = |2-i| \\Rightarrow \\sqrt{2}|z| = \\sqrt{5} \\Rightarrow |z| = \\sqrt{\\frac{5}{2}} = \\frac{\\sqrt{10}}{2}$.

### 3. Bẫy kinh điển
- Nhầm **phần ảo** của $3 - 2i$ là $-2i$ (đáp án đúng là số thực **$-2$**).
- Quên giải nhanh bằng tính chất $|z_1/z_2| = |z_1|/|z_2|$, mất thời gian khai triển dài dòng.`,
    schedule: [
      'Phút 0–45: Bấm giờ làm trọn 40 câu trong `28_[EN]_Bai_tap_So_phuc_40_cau.pdf`.',
      'Phút 45–70: Chấm từng câu bằng `../../Dap_an_va_Loi_giai/Giai_28_29_So_phuc_40_cau.md`, đọc lại các câu tương ứng trong `29_[ZH]_Bai_tap_So_phuc.pdf`.',
      'Phút 70–90: Luyện từ vựng `Ngày 12 - Số phức` trong file Excel.'
    ],
    vocabDayFilter: 'Ngày 12',
    solutionFiles: ['Giai_28_29_So_phuc_40_cau.md'],
    files: [
      {
        num: '28',
        id: '1NkivBI5iDyWY3hAP8vFAvh6Jn6kSUixb',
        cleanName: '28_[EN]_Bai_tap_So_phuc_40_cau.pdf',
        rawName: 'COMPLEX NUMBER PRACTICE (1).pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '04. Số phức',
        role: '40 câu luyện Số phức (EN)',
        pages: 3,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_28_29_So_phuc_40_cau.md',
        outcome: 'Làm chủ 4 phép tính số phức, tìm phần thực/ảo, liên hợp, môđun nhanh bằng tính chất $|z_1/z_2|=|z_1|/|z_2|$ và giải phương trình bậc hai hệ số thực trên $\\mathbb{C}$.'
      },
      {
        num: '29',
        id: '1ILwZMPvgQpIBidlJ06vhdDcfXTYlQjeK',
        cleanName: '29_[ZH]_Bai_tap_So_phuc.pdf',
        rawName: 'COMPLEX NUMBER PRACTICE (1) zh-Hans (1).pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '04. Số phức',
        role: '40 câu luyện Số phức (ZH)',
        pages: 4,
        ansStatus: 'Dùng chung file giải 28–29',
        solutionFile: 'Giai_28_29_So_phuc_40_cau.md',
        outcome: 'Nhận diện chuẩn thuật ngữ tiếng Trung: 复数 (số phức), 实部 (phần thực), 虚部 (phần ảo), 共轭复数 (liên hợp), 模 (môđun).'
      }
    ]
  },
  {
    day: 13,
    folder: 'Ngay_13_Xac_suat_thong_ke_va_Weekly_Drills',
    title: 'Bài 13: Xác suất Thống kê & Rà soát Weekly Drills (Tuần 1–6)',
    phase: 'Giai đoạn 2: Chuyên đề bổ sung & Hệ thống hóa',
    priority: 'Chuyên đề bổ sung',
    duration: '110 phút',
    topicGroup: '11 & 13. Xác suất thống kê & Bài tập theo tuần',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.8 (CT #105–#125) · Mục 2.6 (CT #62–#69)',
      codes: 'CT #105–#125 · CT #62–#69',
      summary: 'CT #105–#110 biểu đồ tần suất, trung vị, phương sai; CT #111–#125 tổ hợp, kỳ vọng E(aX+b), phương sai D(aX+b)=a²D(X), biến cố đối & nhị thức.'
    },
    handCalcGuide: `**Bước 1 (Thống kê):** Sắp xếp dãy tăng dần trước khi đọc trung vị (**CT #109**); với phương sai **CT #118**, nhớ hằng số $+b$ không ảnh hưởng tới phương sai ($D(aX+b)=a^2 D(X)$).\n**Bước 2 (Tổ hợp không máy tính):** Luôn **giản ước tử với mẫu trước khi nhân**, ví dụ $C_{10}^3 = \\frac{10\\cdot 9\\cdot 8}{3\\cdot 2\\cdot 1} = 10\\cdot 3\\cdot 4 = 120$.\n**Bước 3:** Gặp từ khóa \`至少\` (ít nhất 1), dùng ngay biến cố đối **CT #122**: $1 - P(\\text{không có cái nào})$.`,
    goal: 'Áp dụng CT #105–#125 tính tay chuẩn XSTK–Tổ hợp trong `30` và tổng rà soát 25 câu yếu nhất ở Weekly Drills `31` (các câu còn lại [Mở rộng]).',
    kpi: {
      drillTarget: 'Hoàn thành 100% câu hỏi XSTK trong file `30` + làm tối thiểu 25 câu thuộc các tuần còn yếu trong file `31`',
      timeBudget: '110 phút (40p XSTK + 45p Weekly Drills + 25p chấm giải & Excel Ngày 13)',
      passScore: '≥ 80% câu đúng'
    },
    theory: `### 1. Công thức Xác suất & Thống kê thi CSCA
- **Thống kê mô tả cho dãy $x_1, x_2, \\dots, x_n$:**
  - Số trung bình (Mean / \`平均数\`): $\\bar{x} = \\frac{x_1+\\dots+x_n}{n}$.
  - **Trung vị (Median / \`中位数\`):** **Phải sắp xếp mẫu tăng dần trước!** Lẻ thì lấy số ở giữa, chẵn thì lấy trung bình cộng 2 số ở giữa.
  - Yếu vị (Mode / \`众数\`): Giá trị xuất hiện **nhiều lần nhất**.
  - Phương sai (Variance / \`方差\`): $s^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2$; Độ lệch chuẩn: $s = \\sqrt{s^2}$.
- **Tổ hợp & Xác suất cổ điển:**
  - Chỉnh hợp $A_n^k = \\frac{n!}{(n-k)!}$ (có thứ tự); Tổ hợp $C_n^k = \\frac{n!}{k!(n-k)!}$ (không thứ tự).
  - Xác suất: $P(A) = \\frac{n(A)}{n(\\Omega)}$; biến cố đối: $P(\\bar{A}) = 1 - P(A)$.

### 2. Ví dụ minh họa
**Ví dụ 1:** Tìm trung vị và phương sai của mẫu số liệu: $4, 2, 8, 6, 5$.
- Sắp xếp tăng dần: $2, 4, 5, 6, 8 \\Rightarrow$ Trung vị $= 5$.
- Trung bình $\\bar{x} = \\frac{25}{5} = 5$. Phương sai $s^2 = \\frac{(2-5)^2+(4-5)^2+0^2+(6-5)^2+(8-5)^2}{5} = \\frac{9+1+0+1+9}{5} = 4$.

**Ví dụ 2:** Rút ngẫu nhiên 2 thẻ từ 6 thẻ đánh số $1..6$. Tính xác suất tổng 2 số là số lẻ.
- Tổng lẻ khi rút (1 lẻ, 1 chẵn): $C_3^1 \\cdot C_3^1 = 9$. Không gian mẫu $C_6^2 = 15 \\Rightarrow P = \\frac{9}{15} = \\frac{3}{5}$.

### 3. Bẫy kinh điển
- Tìm trung vị mà quên sắp xếp mẫu từ nhỏ đến lớn!
- Nhầm phương sai mẫu chia $n$ với chia $n-1$: trong chương trình phổ thông Trung Quốc & CSCA chuẩn (nếu không nói mẫu ước lượng) dùng công thức chia $n$: $s^2 = \\frac{1}{n}\\sum(x_i-\\bar{x})^2$.`,
    schedule: [
      'Phút 0–40: Học lý thuyết & giải trọn vẹn `30_[VI]_Xac_suat_Thong_ke_Ly_thuyet_va_Bai_tap.pdf`, đối chiếu `Giai_30_XSTK_7_cau_drill.md`.',
      'Phút 40–85: Mở `31_[EN]_Bai_tap_tuan_6_Chuong_trong_tam.pdf` (lưu ý: đây là bộ Weekly Drills Tuần 1–6 bằng tiếng Anh chứ không phải đề cương), chọn các tuần tương ứng chuyên đề bạn còn yếu để luyện & chấm với `Giai_31...md`.',
      'Phút 85–110: Luyện từ vựng `Ngày 13 - XSTK & Hình học` trong Excel.'
    ],
    vocabDayFilter: 'Ngày 13',
    solutionFiles: [
      'Giai_30_XSTK_7_cau_drill.md',
      'Giai_31_Bai_tap_tuan_6_Chuong_trong_tam.md'
    ],
    files: [
      {
        num: '30',
        id: '16-BvF2adVkKnCoJOxJOqmD25eWjgRujn',
        cleanName: '30_[VI]_Xac_suat_Thong_ke_Ly_thuyet_va_Bai_tap.pdf',
        rawName: 'XSTK.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '11. Xác suất & Thống kê',
        role: 'Lý thuyết & Bài tập XSTK',
        pages: 4,
        ansStatus: 'Có file giải kèm theo (cho cả phần 7 câu cuối)',
        solutionFile: 'Giai_30_XSTK_7_cau_drill.md',
        outcome: 'Tính đúng Mean, Median, Mode, Variance, dùng tổ hợp $C_n^k$ và biến cố đối $1-P(\\bar{A})$ để xử lý trọn câu XSTK trong đề CSCA.'
      },
      {
        num: '31',
        id: '1TPsyplZ-Ic9yejOJOhPjnh29TNMDRL22',
        cleanName: '31_[EN]_Bai_tap_tuan_6_Chuong_trong_tam.pdf',
        rawName: 'CSCA___Đề_cương (1).pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '13. Tổng ôn 12 chuyên đề',
        role: 'Bài tập 6 tuần (Weekly Drills)',
        pages: 19,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_31_Bai_tap_tuan_6_Chuong_trong_tam.md',
        outcome: 'Hệ thống lại bài tập thực hành Tiếng Anh của 6 cụm kiến thức cốt lõi (Tập hợp–BĐT, Hàm số, Mũ–Log, Lượng giác, Dãy số, Hình học giải tích) trước khi tổng ôn.'
      }
    ]
  },
  {
    day: 14,
    folder: 'Ngay_14_On_tap_tong_hop_kien_thuc',
    title: 'Bài 14: Khóa chặt 12 Chuyên đề (Tổng ôn Phần 1–3) + Checkpoint 4',
    phase: 'Giai đoạn 2: Chuyên đề bổ sung & Hệ thống hóa',
    priority: 'Chốt giai đoạn lý thuyết',
    duration: '120 phút',
    topicGroup: '13. Tổng ôn 12 chuyên đề',
    handbookRefs: {
      section: 'Sổ tay 02 — Mục 2.2 (CT #10–#12, #18–#23) · Mục 2.9 (CT #126–#136)',
      codes: 'CT #10–#12 · CT #22 · CT #126–#136',
      summary: 'Khóa chặt Giải tích/Đạo hàm/Tiếp tuyến (CT #10), Quy tắc L\'Hôpital (CT #22), Biện luận nghiệm (CT #11–#12, #23) và Tọa độ cực/Tham số (CT #126–#136).'
    },
    handCalcGuide: `**Bước 1 (Tiếp tuyến CT #10):** Tính $y(x_0)$ và $f'(x_0)$, rồi viết $y - y_0 = f'(x_0)(x - x_0)$.\n**Bước 2 (Giới hạn vô định CT #22):** Gặp dạng $\\frac{0}{0}$ hoặc $\\frac{\\infty}{\\infty}$, lấy đạo hàm tử chia đạo hàm mẫu ($L\\text{'Hôpital}$).\n**Bước 3 (Liên chương):** Luôn kiểm tra điều kiện xác định ngầm ($\\log > 0$, mẫu $\\ne 0$) trước khi giao tập nghiệm.`,
    goal: 'Áp dụng CT #10–#23 & tổng hợp Sổ tay `02` giải 3 bộ tổng ôn (`32`, `33`, `34`), rà soát kho 221 từ vựng và vượt qua Checkpoint 4.',
    kpi: {
      drillTarget: 'Hoàn thành 30 câu trọng tâm ở `32`–`34` (phần còn lại [Mở rộng]) + thi Checkpoint 04 (15 câu trong 22 phút)',
      timeBudget: '120 phút (15p Mục 2.2 & 2.9 + 50p làm `32–34` + 22p Checkpoint 04 + 33p chấm & rà 221 từ)',
      passScore: '≥ 80% ở file `32–34` VÀ ≥ 12/15 câu trong Bài kiểm tra Mốc 04'
    },
    theory: `### 1. Điểm chốt Giải tích & Đạo hàm bổ sung (trong file 34)
- Đạo hàm cơ bản: $(x^n)' = nx^{n-1}$; $(e^x)' = e^x$; $(\\ln x)' = \\frac{1}{x}$; $(\\sin x)' = \\cos x$; $(\\cos x)' = -\\sin x$.
- Hệ số góc tiếp tuyến đồ thị $y = f(x)$ tại $x_0$: $k = f'(x_0)$.
- Tổng hợp nhanh các dạng bài hay gộp nhiều chương trong một đề: Tập hợp + Logarit, Lượng giác + Dãy số, Đường thẳng + Parabol.

### 2. Ví dụ minh họa tổng hợp
**Ví dụ 1:** Viết phương trình tiếp tuyến của $y = x^3 - 3x + 1$ tại điểm có hoành độ $x_0 = 2$.
- $y(2) = 8 - 6 + 1 = 3$; $y'(x) = 3x^2 - 3 \\Rightarrow k = y'(2) = 9$.
- Tiếp tuyến: $y - 3 = 9(x - 2) \\iff y = 9x - 15$.

**Ví dụ 2:** Cho logarit kết hợp tập hợp: $A = \\{x \\mid \\log_2(x-1) < 2\\}$, $B = \\{x \\mid x^2 - 4x \\le 0\\}$. Tìm $A \\cap B$.
- $A: 0 < x-1 < 4 \\iff 1 < x < 5$. $B: 0 \\le x \\le 4$. Vậy $A \\cap B = (1, 4]$.

### 3. Bẫy kinh điển
- Khi chuyển sang làm đề thi tổng hợp, hay quên kiểm tra **điều kiện xác định ngầm** ($\log > 0$, mẫu $\\ne 0$) rồi lấy thừa nghiệm.`,
    schedule: [
      'Phút 0–65: Làm các câu trong `32_[EN]_On_tap_tong_hop_CSCA_Phan_01.pdf`, `33_[EN]_On_tap_tong_hop_CSCA_Phan_02.pdf`, `34_[EN]_On_tap_tong_hop_CSCA_Phan_03.pdf`, tự chấm ngay qua `Giai_32_33...md` và `Giai_34...md`.',
      'Phút 65–87: Làm **Checkpoint 4** (`./Bai_kiem_tra_Moc_04_Tong_hop_12_chuyen_de.md`) trong 22 phút để khóa chặt toàn bộ lý thuyết.',
      'Phút 87–120: Chấm Checkpoint 4 + rà soát cột Tổng hợp trong `00_Tu_vung_Toan_CSCA.xlsx` (mục tiêu ≥ 85% tổng 126 từ).'
    ],
    vocabDayFilter: 'Ngày 14',
    checkpointFile: 'Bai_kiem_tra_Moc_04_Tong_hop_12_chuyen_de.md',
    solutionFiles: [
      'Giai_32_33_On_tap_tong_hop_CSCA.md',
      'Giai_34_Bo_sung_XSTK_Giai_tich_So_phuc.md'
    ],
    files: [
      {
        num: '32',
        id: '1vJJhG-1kOoCsXnJzri_nuiqSFzDjXQXy',
        cleanName: '32_[EN]_On_tap_tong_hop_CSCA_Phan_01.pdf',
        rawName: 'ÔN TẬP TỔNG HỢP CSCA.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '13. Tổng ôn 12 chuyên đề',
        role: 'Tổng ôn hỗn hợp Phần 1',
        pages: 9,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_32_33_On_tap_tong_hop_CSCA.md',
        outcome: 'Chuyển đổi linh hoạt giữa nhiều chuyên đề (Tập hợp, Hàm số, Bất đẳng thức, Lượng giác) trong cùng 1 bài luyện Tiếng Anh.'
      },
      {
        num: '33',
        id: '10Iv02BlXZ5W07ak__skBKRooOVORr02Y',
        cleanName: '33_[EN]_On_tap_tong_hop_CSCA_Phan_02.pdf',
        rawName: 'ÔN TẬP TỔNG HỢP CSCA 2.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '13. Tổng ôn 12 chuyên đề',
        role: 'Tổng ôn hỗn hợp Phần 2',
        pages: 9,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_32_33_On_tap_tong_hop_CSCA.md',
        outcome: 'Rèn tốc độ đọc đề tổng hợp Anh ngữ cho nhóm Dãy số, Hình học Oxy, Số phức và loại trừ phương án nhiễu.'
      },
      {
        num: '34',
        id: '1tjP0sbD_uspoQqSmhmNFWIOOvr-oiU1p',
        cleanName: '34_[EN]_On_tap_tong_hop_CSCA_Phan_03.pdf',
        rawName: 'CSCA cont.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '13. Tổng ôn 12 chuyên đề',
        role: 'Tổng ôn bổ sung XSTK – Giải tích – Số phức',
        pages: 6,
        ansStatus: 'Có file giải kèm theo',
        solutionFile: 'Giai_34_Bo_sung_XSTK_Giai_tich_So_phuc.md',
        outcome: 'Nắm trọn các câu hỏi bổ sung về đạo hàm/tiếp tuyến, số phức và xác suất thống kê xuất hiện ở nhóm đề mở rộng.'
      }
    ]
  },
  {
    day: 15,
    folder: 'Ngay_15_De_mau_EN_co_loi_giai',
    title: 'Bài 15: Luyện Đề mẫu Chuẩn CSCA Tiếng Anh (Đề 01 & Đề 02 có lời giải)',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Thực chiến (Tuần 3)',
    duration: '130 phút',
    topicGroup: '14. Kho đề & Lời giải (EN)',
    handbookRefs: {
      section: 'Toàn bộ Sổ tay 02 (Mục 2.1–2.8 · CT #1–#125)',
      codes: 'CT #1–#125 · Cẩm nang Tính tay Phần 3',
      summary: 'Mỗi câu sai khi chấm đều đối chiếu đúng mã CT #... trong Giai_35 và Giai_37 để khắc phục ngay tận gốc.'
    },
    handCalcGuide: `**Vòng 1 (0–25p):** Làm nhanh 25 câu dễ dưới 45s/câu (Tập hợp, Số phức, Đường tròn, Góc đặc biệt).\n**Vòng 2 (25–50p):** Giải câu tính tay trung bình (AM–GM, CSC/CSN, Logarit, Conic) — ưu tiên thử giá trị đặc biệt và bộ Pitago.\n**Vòng 3 (50–60p):** Chốt 4–6 câu khó cuối đề & rà soát đáp án đã tô.`,
    goal: 'Thi thử nghiêm túc 60 phút với Đề mẫu số 01 (`35`/`35B`), tự chấm bằng bộ lời Hướng dẫn giải Tiếng Việt (`Giai_35`), còn Đề mẫu 02 (`37`/`37B`) làm [Mở rộng tự luyện].',
    kpi: {
      drillTarget: 'Hoàn thành full Đề mẫu 01 (60 phút bấm giờ) + chữa qua Hướng dẫn giải 100% câu sai (Đề mẫu 02 gắn [Mở rộng tự luyện])',
      timeBudget: '110 phút (60p thi Đề 01 + 35p chữa qua Hướng dẫn giải qua `Giai_35` + 15p ôn từ vựng đề Ngày 15)',
      passScore: '≥ 36/48 câu đúng (≥ 75%) ở Đề mẫu 01'
    },
    theory: `### 1. Chiến thuật làm bài thi 48 câu trong 60 phút (≈ 1.25 phút/câu)
- **Vòng 1 (0–25 phút):** Quét 1 lượt từ Câu 1 → Câu 48, làm ngay các câu nhận dạng dưới 45 giây (Tập hợp, Số phức cơ bản, Đọc tâm đường tròn, Giá trị lượng giác, Câu thống kê dễ).
- **Vòng 2 (25–50 phút):** Xử lý nhóm câu tính toán vừa (BĐT AM–GM, CSC/CSN biến đổi 2 bước, Phương trình logarit, Conic).
- **Vòng 3 (50–60 phút):** Dành cho 4–6 câu khó/dài cuối đề và kiểm tra lại đáp án đã tô. **Tuyệt đối không sa lầy quá 3 phút ở bất kỳ câu nào ở vòng 1!**

### 2. Cách chữa đề đúng chuẩn tăng điểm nhanh
- Đừng chỉ xem "Câu này chọn B". Với mỗi câu sai, hãy phân loại vào 1 trong 3 nguyên nhân: *(a) Sai từ vựng/đọc nhầm đề, (b) Quên công thức, (c) Sai tính toán/dấu*. Ghi 1 dòng sổ tay sai lầm.`,
    schedule: [
      'Phút 0–60: Bấm giờ nghiêm túc làm `35_[DE-EN]_De_thi_mau_CSCA_So_01.pdf` (KHÔNG mở file `36`).',
      'Phút 60–85: Mở `36_[GIAI-EN]_Loi_giai_De_mau_CSCA_So_01.pdf`, chấm điểm và đọc cách giải chuẩn Tiếng Anh của từng câu sai.',
      'Phút 85–130: Làm phần đề (10 trang đầu) trong `37_[DE-EN]_De_thi_mau_CSCA_So_02_kem_giai.pdf`, rồi đối chiếu phần lời giải ở trang 11–30.'
    ],
    vocabDayFilter: 'Ngày 15',
    solutionFiles: [
      'Giai_35_De_thi_mau_CSCA_So_01_48_cau.md',
      'Giai_37_De_thi_mau_CSCA_So_02_48_cau.md'
    ],
    files: [
      {
        num: '35',
        id: '1KeVKt8FcpKngBFc4tVAekyotFkxH9Ky5',
        cleanName: '35_[DE-EN]_De_thi_mau_CSCA_So_01.pdf',
        rawName: 'CSCA_math_1_question_en_pdf.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Đề mẫu chuẩn CSCA số 01 (48 câu)',
        pages: 9,
        ansStatus: 'Có giải 21 trang (36) + Hướng dẫn giải VI (Giai_35)',
        solutionFile: 'Giai_35_De_thi_mau_CSCA_So_01_48_cau.md',
        outcome: 'Trải nghiệm trọn vẹn nhịp độ và phân bổ độ khó của 1 đề CSCA chuẩn trong 60 phút.'
      },
      {
        num: '36',
        id: '11nf74AE5lcD2pjcpoas8w-Ofnbuf1qKc',
        cleanName: '36_[GIAI-EN]_Loi_giai_De_mau_CSCA_So_01.pdf',
        rawName: 'CSCA_math_1_solutions_en.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Lời giải chi tiết 21 trang (EN) cho Đề 01',
        pages: 21,
        ansStatus: 'File giải EN + đối chiếu Giai_35 Tiếng Việt',
        solutionFile: 'Giai_35_De_thi_mau_CSCA_So_01_48_cau.md',
        outcome: 'Học cách diễn giải, lập luận toán bằng tiếng Anh chuẩn mực và rút kinh nghiệm mọi câu làm sai ở Đề 01.'
      },
      {
        num: '37',
        id: '1u1-m86cknJMdJQ4oawr9wLfUgk7bpHSN',
        cleanName: '37_[DE-EN]_De_thi_mau_CSCA_So_02_kem_giai.pdf',
        rawName: 'CSCA_Math_2_en.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: '[Mở rộng tự luyện] Đề mẫu số 02 (trang 1–10) + Giải (11–30)',
        pages: 30,
        extra: true,
        ansStatus: 'Có giải trong PDF (P11–30) + Hướng dẫn giải VI (Giai_37)',
        solutionFile: 'Giai_37_De_thi_mau_CSCA_So_02_48_cau.md',
        outcome: 'Tăng tốc phản xạ giải đề từ 48 câu mẫu số 02 và nhận diện các câu vận dụng cao.'
      }
    ]
  },
  {
    day: 16,
    folder: 'Ngay_16_De_thi_thu_Tong_hop_va_File_chua_P1',
    title: 'Bài 16: Đề thi thử Tổng hợp 01 & 02 (Kèm đối chiếu lỗi File chữa tay)',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Thực chiến (Tuần 3)',
    duration: '130 phút',
    topicGroup: '14. Kho đề & Lời giải (EN)',
    handbookRefs: {
      section: 'Toàn bộ Sổ tay 02 (CT #1–#125)',
      codes: 'CT #1–#125',
      summary: 'Chấm đối chiếu chuẩn 100% qua Giai_38_40_43_49_51 và Giai_39_44 để tránh lỗi khoanh tay của file 40/44.'
    },
    handCalcGuide: `**Bước 1:** Làm trọn Đề Tổng hợp 01 (\`38\`) trong 60 phút không máy tính.\n**Bước 2:** Phân loại mọi câu sai thành 3 nhóm: (a) Từ vựng ZH/EN, (b) Quên CT #... trong Sổ tay \`02\`, (c) Sai tính tay/dấu.\n**Bước 3:** Đề 02 (\`39\`) có thể làm tiếp trong ngày hoặc làm ở mục [Mở rộng tự luyện].`,
    goal: 'Thi thử Đề tổng hợp 01 (`38`, 48 câu — chính là đề thật 12/2025), chữa qua Hướng dẫn giải kỹ lưỡng; Đề 02 (`39`) làm [Mở rộng tự luyện].',
    kpi: {
      drillTarget: 'Hoàn thành Đề 01 (`38`, 48 câu / 60p) + chữa 100% câu sai qua `Giai_38_40_43_49_51` (Đề 02 `39` là [Mở rộng])',
      timeBudget: '110 phút (60p Đề 01 + 35p chữa qua Hướng dẫn giải + 15p Từ vựng đề Ngày 16)',
      passScore: '≥ 36/48 câu đúng (≥ 75%)'
    },
    theory: `### 1. Lưu ý cực quan trọng về bộ Đề 01–04
- Khi rà soát toàn bộ kho tài liệu gốc, phát hiện:
  1. Đề \`38\`, \`43\`, \`49\` (đề thật 12/2025 EN) và \`51\` (đề thật 12/2025 ZH) thực chất là **cùng 1 đề thi thật ngày 21/12/2025 (48 câu)** ở các bản định dạng khác nhau! Làm kỹ \`38\` hôm nay nghĩa là bạn đã chinh phục đề thi thật 12/2025!
  2. File ghi chú viết tay \`40\` chỉ chữa ~16/48 câu và đôi chỗ ghi vắn tắt; còn \`44\` (cho đề \`39\`) có **5 câu bị khoanh/ghi sai trong bản viết tay gốc**. Vì vậy hãy dùng **2 file Giải Markdown chuẩn hóa** kèm theo để chấm điểm chính xác 100%!`,
    schedule: [
      'Phút 0–55: Bấm giờ giải `38_[DE-EN]_De_thi_thu_CSCA_Tong_hop_01.pdf` (48 câu).',
      'Phút 55–70: Chấm ngay với `../../Dap_an_va_Loi_giai/Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md` (có thể tham khảo thêm hình vẽ tay ở file `40`).',
      'Phút 70–115: Bấm giờ giải `39_[DE-EN]_De_thi_thu_CSCA_Tong_hop_02.pdf` (47 câu — lưu ý đề đánh số thiếu câu 15).',
      'Phút 115–130: Chấm với `../../Dap_an_va_Loi_giai/Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md` (đọc kỹ mục cảnh báo 5 lỗi sai của file chữa tay `44`).'
    ],
    vocabDayFilter: 'Ngày 16',
    solutionFiles: [
      'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
      'Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md'
    ],
    files: [
      {
        num: '38',
        id: '1-cPyiB_BxZMbWdfsBUdg5TazwlQpgvTk',
        cleanName: '38_[DE-EN]_De_thi_thu_CSCA_Tong_hop_01.pdf',
        rawName: 'đề của Mạnh.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Đề tổng hợp 01 (48 câu — đề 12/2025)',
        pages: 5,
        ansStatus: 'Có file giải chuẩn 48/48 câu (Giai_38_40_43_49_51)',
        solutionFile: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
        outcome: 'Chinh phục trọn bộ 48 câu cấu trúc thi thật 12/2025 bằng tiếng Anh và nhận diện chính xác mọi dạng bẫy thực tế.'
      },
      {
        num: '39',
        id: '14HotAlbtPU5eNo9IImZPEo8Acgz_f6CX',
        cleanName: '39_[DE-EN]_De_thi_thu_CSCA_Tong_hop_02.pdf',
        rawName: 'đề của Mạnh 2.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Đề tổng hợp 02 (47 câu)',
        pages: 4,
        ansStatus: 'Có file giải chuẩn 47/47 câu (Giai_39_44)',
        solutionFile: 'Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md',
        outcome: 'Tăng tốc giải 47 câu tổng hợp nâng cao, đặc biệt nhóm bất đẳng thức bậc ba $a^3>b^3$, xác suất xúc xắc/lá bài và số phức môđun.'
      },
      {
        num: '40',
        id: '11eRSMq9U-YgEJCsgAl6DAgG_l1Sq-Yw2',
        cleanName: '40_[GIAI-VI]_Ghi_chu_chua_De_tong_hop_01.pdf',
        rawName: 'đề của Mạnh 4.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt (chữa viết tay)',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Ghi chú viết tay cho Đề 01 (~16 câu)',
        pages: 6,
        ansStatus: 'Chữa tay một phần (bổ sung đầy đủ trong Giai_38_40_43_49_51)',
        solutionFile: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
        outcome: 'Tham khảo hướng tư duy nháp tay cho khoảng 16 câu trọng tâm và bổ khuyết phần còn thiếu qua file Giải Markdown đầy đủ.'
      }
    ]
  },
  {
    day: 17,
    folder: 'Ngay_17_De_thi_thu_Tong_hop_va_File_chua_P2',
    title: 'Bài 17: Đề thi thử số 03, Bộ 3 đề Mock & Soi lỗi Chữa tay Đề 02',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Thực chiến (Tuần 3)',
    duration: '140 phút',
    topicGroup: '14. Kho đề & Lời giải (EN)',
    handbookRefs: {
      section: 'Toàn bộ Sổ tay 02 (CT #1–#125)',
      codes: 'CT #1–#125',
      summary: 'Mỗi câu trong Đề 03 (41) và Bộ 3 đề Mock (42 — 144 câu) đều đã có Hướng dẫn giải chi tiết kèm mã CT Sổ tay 02.'
    },
    handCalcGuide: `**Bước 1:** Chỉ chọn **1 đề trọng tâm** trong ngày để bấm giờ 60 phút: Đề 03 (\`41\`/\`41B\`, 47 câu) hoặc Mock 1 trong \`42\`/\`42B\`.\n**Bước 2:** Chữa triệt để mọi câu sai qua \`Giai_41\` và \`Giai_42\` (144 câu).\n**Bước 3:** Mock 2, Mock 3, file \`43\` & \`44\` để ở mục **[Mở rộng tự luyện]** làm rải những ngày cuối.`,
    goal: 'Làm trọn 1 đề chính bấm giờ 60 phút (Đề 03 `41`/`41B`) + chữa qua Hướng dẫn giải; Bộ 3 đề Mock (`42`/`42B` 144 câu) chia vào mục [Mở rộng tự luyện] không dồn ép.',
    kpi: {
      drillTarget: 'Hoàn thành Đề 03 (`41`/`41B`, 47 câu / 60p) + chữa qua Hướng dẫn giải qua `Giai_41`; chọn thêm Mock 1 trong `42` nếu còn sức ([Mở rộng])',
      timeBudget: '110 phút (60p Đề 03 + 35p chữa `Giai_41` + 15p Từ vựng Ngày 17)',
      passScore: '≥ 36/47 câu đúng (≥ 76%)'
    },
    theory: `### 1. Lưu ý đối chiếu bộ file Ngày 17
- **File \`41\` (\`ĐỀ THI THỬ CSCA 3\`):** Có 47 câu (PDF đánh nhảy từ 14 → 16), một số câu in sai đáp án gốc như Câu 12 và lỗi dấu phần tư II ở Câu 34 — đã được phân tích rõ trong \`Giai_41_De_thi_thu_CSCA_So_03_47_cau.md\`.
- **File \`42\` (\`Bo_03_De_Mock_CSCA\`):** Gồm 3 đề hoàn chỉnh kèm bảng đáp án ở trang 6, 11 và 16.
- **File \`43\`:** Cùng bộ 48 câu với đề \`38\`/\`49\` (chỉ dùng để kiểm tra tốc độ giải lại những câu hôm qua từng làm sai).
- **File \`44\`:** Note viết tay chữa \`39\` — **đã phát hiện 5 câu bị giải sai** trong file gốc (Câu 33, 37, 41, 45 và đề lỗi Câu 32); xem chi tiết sửa lỗi trong \`Giai_39_44...\`.`,
    schedule: [
      'Phút 0–50: Bấm giờ làm trọn `41_[DE-EN]_De_thi_thu_CSCA_Tong_hop_03.pdf`, chấm bằng `../../Dap_an_va_Loi_giai/Giai_41_De_thi_thu_CSCA_So_03_47_cau.md`.',
      'Phút 50–110: Giải Đề 1 & Đề 2 trong `42_[DE-EN]_Bo_03_De_Mock_CSCA_kem_dap_an.pdf` và tự chấm bằng trang 6 & trang 11 của PDF.',
      'Phút 110–140: Dùng `43_[DE-EN]_De_thi_thu_CSCA_Tong_hop_04.pdf` + `44_[GIAI-VI]_Ghi_chu_chua_De_tong_hop_02.pdf` để kiểm tra lại những câu hôm qua còn vướng ở Đề 01/02.'
    ],
    vocabDayFilter: 'Ngày 17',
    solutionFiles: [
      'Giai_41_De_thi_thu_CSCA_So_03_47_cau.md',
      'Giai_42_Bo_03_De_Mock_CSCA_144_cau.md',
      'Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md',
      'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md'
    ],
    files: [
      {
        num: '41',
        id: '1M5OLe4z4ef-49fbyBw6YJy7QX1N_28iO',
        cleanName: '41_[DE-EN]_De_thi_thu_CSCA_Tong_hop_03.pdf',
        rawName: 'ĐỀ THI THỬ CSCA 3 (1).pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: 'Đề thi thử số 03 (47 câu — Đề chính Ngày 17)',
        pages: 5,
        ansStatus: 'Có file giải chuẩn 47/47 câu (Giai_41)',
        solutionFile: 'Giai_41_De_thi_thu_CSCA_So_03_47_cau.md',
        outcome: 'Giải thuần thục đề tổng hợp 03 và nhận ra ngay các lỗi in ấn thường gặp trong đề sưu tầm.'
      },
      {
        num: '42',
        id: '1noJ4iLlTQpkeJDQogOXkq1FyOyNDhMxv',
        cleanName: '42_[DE-EN]_Bo_03_De_Mock_CSCA_kem_dap_an.pdf',
        rawName: 'CSCA-mocktest.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: '[Mở rộng tự luyện] Bộ 3 đề Mock (144 câu + Hướng dẫn giải)',
        pages: 16,
        extra: true,
        ansStatus: 'Có bảng ĐA trong PDF + Hướng dẫn giải 144 câu (Giai_42)',
        solutionFile: 'Giai_42_Bo_03_De_Mock_CSCA_144_cau.md',
        outcome: 'Luyện rải Bộ 3 đề Mock (mức 65/75/85) để tăng sức bền trước ngày thi.'
      },
      {
        num: '43',
        id: '1BM5MPMysg1--HGfzWM8kVKPdop1VuWg1',
        cleanName: '43_[DE-EN]_De_thi_thu_CSCA_Tong_hop_04.pdf',
        rawName: 'mathcsca-2.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '14. Kho đề & Lời giải (EN)',
        role: '[Mở rộng tự luyện] Bản đánh máy sạch đề 12/2025 (48 câu)',
        pages: 10,
        extra: true,
        ansStatus: 'Dùng chung Giai_38_40_43_49_51',
        solutionFile: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
        outcome: 'Làm lại sạch sẽ các câu từng sai ở Đề 01/12-2025 để đo tiến bộ.'
      },
      {
        num: '44',
        id: '1vuQaaPH9ApgaCVvo2fWIgz4S0hPoYFIy',
        cleanName: '44_[GIAI-VI]_Ghi_chu_chua_De_tong_hop_02.pdf',
        rawName: 'đề của Mạnh 8 (1).pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt (chữa viết tay)',
        topic: '14. Kho đề & Lời giải (EN)',
        role: '[Tham khảo] Note chữa viết tay cho Đề 02 (file 39)',
        pages: 4,
        extra: true,
        ansStatus: 'Đã đối chiếu & đính chính 5 câu sai trong Giai_39_44',
        solutionFile: 'Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md',
        outcome: 'Không chép nhầm 5 đáp án sai của note gốc nhờ đối chiếu bản đính chính.'
      }
    ]
  },
  {
    day: 18,
    folder: 'Ngay_18_Bo_08_De_tu_luyen_Tieng_Viet',
    title: 'Bài 18: Bộ 08 Đề tự luyện Tiếng Việt (244 trang — Full lời giải)',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Thực chiến (Tuần 3)',
    duration: '150 phút',
    topicGroup: '15. Bộ 08 đề tự luyện (VI)',
    handbookRefs: {
      section: 'Mục 2.6 (HHKG CT #62–#69) · Toàn bộ Sổ tay 02',
      codes: 'CT #62–#69 · Guide 45G',
      summary: 'Mở Guide 45G để nhảy đúng trang 8 Đề ZH (tr. 8–62), 8 Đề VI (tr. 68–110) và Lời giải chi tiết (tr. 112–233).'
    },
    handCalcGuide: `**Bước 1:** Chỉ chọn **1 đề** (Đề 01 trong file \`45\`) bấm giờ 60 phút.\n**Bước 2:** Mở Guide \`45G\` để nhảy thẳng tới phần lời giải (tr. 112–233) đọc kỹ những câu Hình học & XSTK.\n**Bước 3:** 7 đề còn lại dùng làm kho **[Mở rộng tự luyện]** rải tới sát ngày thi.`,
    goal: 'Giải nghiêm túc 1 đề chính (Đề số 01) trong bộ 08 đề 244 trang (`45`) và đọc lời giải chi tiết trang 112–233; 7 đề còn lại để ở mục [Mở rộng tự luyện].',
    kpi: {
      drillTarget: 'Hoàn thành Đề 01 trong `45` (60p bấm giờ) + chữa 100% câu sai (Đề 02–08 là [Mở rộng tự luyện])',
      timeBudget: '110 phút (60p Đề 01 + 35p đọc lời giải tr. 112–233 + 15p Từ vựng Ngày 18)',
      passScore: '≥ 38/48 câu đúng (~80%)'
    },
    vocabDayFilter: 'Ngày 18',
    solutionFiles: [
      'Giai_45_01_Bo_08_De_So_01.md',
      'Giai_45_02_Bo_08_De_So_02.md',
      'Giai_45_03_Bo_08_De_So_03.md',
      'Giai_45_04_Bo_08_De_So_04.md',
      'Giai_45_05_Bo_08_De_So_05.md',
      'Giai_45_06_Bo_08_De_So_06.md',
      'Giai_45_07_Bo_08_De_So_07.md',
      'Giai_45_08_Bo_08_De_So_08.md'
    ],
    theory: `### 1. Thông tin đồng bộ tài liệu địa phương
- Tài liệu bạn bổ sung từ \`D:\\Documents\\tài liệu csca\\BỘ 8 ĐỀ TỰ LUYỆN THI CSCA TOÁN HỌC_ĐỖ ĐỨC THỊNH (1).pdf\` đã được kiểm tra bằng hàm băm **SHA256** và xác nhận **trùng khớp 100% từng byte** với file \`45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf\` (244 trang, 23.26 MB). Vì vậy bộ đóng gói gộp gọn thành 1 file chuẩn hóa duy nhất để tránh lặp dung lượng.
- **Cấu trúc 244 trang:**
  - Trang 1–110: Nội dung 08 đề tự luyện đầy đủ bằng Tiếng Việt.
  - Trang 111–233: **Lời giải chi tiết từng câu** cho cả 08 đề (kèm bảng đáp án ở các trang mốc 48, 63–66, 72, 99).
  - *Mẹo dùng hiệu quả:* Khi làm đề Tiếng Anh/Trung bị yếu chương nào, mở mục lời giải Tiếng Việt ở đây để hiểu tận gốc phương pháp.`,
    schedule: [
      'Phút 0–60: Bấm giờ giải trọn Đề 01 trong `45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf`.',
      'Phút 60–75: Lật thẳng tới phần lời giải Đề 01 (từ trang 111 trở đi) để chấm điểm và ghi chú lại phương pháp giải các câu sai.',
      'Phút 75–135: Bấm giờ giải tiếp Đề 02.',
      'Phút 135–150: Chấm Đề 02 và khoanh vùng các đề 03–08 để luyện rải rác ở Ngày 21 hoặc trước ngày thi.'
    ],
    files: [
      {
        num: '45',
        id: '1dVofQ9_Ly38H1XS9efCbnX68-DA0LJa0',
        cleanName: '45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf',
        rawName: 'BỘ 8 ĐỀ TỰ LUYỆN THI CSCA TOÁN HỌC_ĐỖ ĐỨC THỊNH.pdf',
        lang: 'VI',
        langLabel: 'Tiếng Việt',
        topic: '15. Bộ 08 đề tự luyện (VI)',
        role: 'Bộ 08 đề tự luyện + Full lời giải (244 trang)',
        pages: 244,
        ansStatus: 'Đã có full lời giải chi tiết trong PDF (trang 111–233)',
        outcome: 'Thành thạo giải trọn vẹn 1 đề 48 câu bằng tiếng Việt dưới 60 phút và nắm vững phương pháp giải tay cho các câu vận dụng qua phần giải chi tiết.'
      }
    ]
  },
  {
    day: 19,
    folder: 'Ngay_19_De_thi_thu_va_Giao_trinh_Tieng_Trung',
    title: 'Bài 19: Thực chiến Đề Tiếng Trung & Tra cứu Giáo trình Tinh giảng (ZH)',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Thực chiến (Tiếng Trung)',
    duration: '140 phút',
    topicGroup: '16. Đề & Giáo trình Tiếng Trung (ZH)',
    handbookRefs: {
      section: 'Guide 48G · Toàn bộ Sổ tay 02 (CT #1–#125)',
      codes: 'Guide 48G · Giai_46 · Giai_42 · Giai_39_44',
      summary: 'Mục lục Guide 48G giúp nhảy đúng chương trong Giáo trình #48 (PDF = Trang sách + 9) và cảnh báo 4 chuyên đề sách bị thiếu.'
    },
    handCalcGuide: `**Bước 1:** Làm trọn Đề thi thử 03 bản Tiếng Trung (\`46\`) trong 60 phút (không tra từ điển).\n**Bước 2:** Chấm đối chiếu với \`Giai_46\` (có mã CT Sổ tay \`02\` & mẹo tính tay) và lời giải trang 9–24 của PDF.\n**Bước 3:** Tuyển tập \`47\` (4 phần) và Giáo trình \`48\` dùng làm tài liệu **[Mở rộng & Tra cứu]** theo Guide \`48G\`.`,
    goal: 'Thi thử 1 đề Tiếng Trung thuần (`46`) trong 60 phút, chấm bằng `Giai_46`, và biết dùng Guide `48G` tra cứu Giáo trình `48` (tuyển tập `47` để ở [Mở rộng]).',
    kpi: {
      drillTarget: 'Hoàn thành trọn Đề 03 ZH (`46`, 60p) + chữa qua `Giai_46` (`47` & `48` dùng tra cứu / [Mở rộng tự luyện])',
      timeBudget: '110 phút (60p Đề 03 ZH + 30p chữa `Giai_46` + 20p tra 1–2 dạng yếu qua Guide `48G`)',
      passScore: '≥ 75% câu đúng khi đọc trực tiếp bản Tiếng Trung'
    },
    theory: `### 1. Hướng dẫn khai thác 3 file Tiếng Trung nặng đô
- **File \`46\` (\`De_thi_thu_CSCA_So_03.pdf\`, 24 trang):** Trang 1–8 là đề thi (ZH); **trang 9–24 là lời giải chi tiết tiếng Trung**.
- **File \`47\` (\`Tuyen_tap_De_thi_thu_CSCA_Tong_hop.pdf\`, 66 trang):** Gồm 3 đề luyện kèm bảng đáp án ở **trang 45, 52, 59**, và cuối file (trang 60–66) là bản Tiếng Trung của Đề 02 (\`39\`, dùng \`Giai_39_44...\` để tra giải).
- **File \`48\` (\`Giao_trinh_Toan_CSCA_Tinh_giang_tinh_luyen.pdf\`, 202 trang):** Sách scan 202 trang (~46 MB). **KHÔNG đọc từ trang 1 đến 202!** Hãy xem Mục lục để nhảy đúng vào chương bạn hay sai ở Ngày 15–18.`,
    schedule: [
      'Phút 0–55: Bấm giờ làm 8 trang đề của `46_[DE-ZH]_De_thi_thu_CSCA_So_03.pdf`, sau đó chấm bằng trang 9–24.',
      'Phút 55–110: Chọn 1 đề trong `47_[DE-ZH]_Tuyen_tap_De_thi_thu_CSCA_Tong_hop.pdf`, làm nghiêm túc và đối chiếu đáp án ở trang 45/52/59.',
      'Phút 110–140: Mở `48_[ZH]_Giao_trinh_Toan_CSCA_Tinh_giang_tinh_luyen.pdf`, tra 1–2 dạng bài mình vừa làm sai để học thuật ngữ và mẫu giải chuẩn Trung Quốc.'
    ],
    vocabDayFilter: 'Ngày 19',
    solutionFiles: [
      'Giai_46_De_thi_thu_CSCA_So_03_ZH.md',
      'Giai_42_Bo_03_De_Mock_CSCA_144_cau.md',
      'Giai_39_44_De_thi_thu_CSCA_So_02_47_cau.md'
    ],
    files: [
      {
        num: '46',
        id: '1nav00Q8EPoanPZriPA0K5ZbK5kemBjaZ',
        cleanName: '46_[DE-ZH]_De_thi_thu_CSCA_So_03.pdf',
        rawName: 'CSCA_Math_Mock_Test_3_ZH.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '16. Đề & Giáo trình Tiếng Trung (ZH)',
        role: 'Đề thi thử 03 ZH + Giải PDF & Hướng dẫn giải VI (Giai_46)',
        pages: 24,
        ansStatus: 'Có full giải PDF (P9–24) + Hướng dẫn giải VI (Giai_46)',
        solutionFile: 'Giai_46_De_thi_thu_CSCA_So_03_ZH.md',
        outcome: 'Đọc hiểu và giải hết 1 đề thi thử Tiếng Trung trong 60 phút không bị khựng bởi từ mới.'
      },
      {
        num: '47',
        id: '15S3rE-CwSzxrEbAARHDNZF1bUk5w8dTQ',
        cleanName: '47_[DE-ZH]_Tuyen_tap_De_thi_thu_CSCA_Tong_hop.pdf',
        rawName: 'ĐỀ THI THỬ CSCA 3-đã gộp zh-Hans.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '16. Đề & Giáo trình Tiếng Trung (ZH)',
        role: '[Mở rộng tự luyện] Tuyển tập 4 phần ZH (chế bản sạch)',
        pages: 66,
        extra: true,
        ansStatus: 'Có ĐA trong PDF + Hướng dẫn giải (Giai_46, Giai_31, Giai_42, Giai_39_44)',
        solutionFile: 'Giai_42_Bo_03_De_Mock_CSCA_144_cau.md',
        outcome: 'Rèn độ bền giải đề Tiếng Trung dài và đối chiếu chéo văn phong câu hỏi giữa các kỳ mock test.'
      },
      {
        num: '48a',
        id: '1U4Px34YONb-BcJytt9yz9g3iaw8uOd15_p1',
        cleanName: '48a_[ZH]_Giao_trinh_Toan_CSCA_Phan_1_Tr001_070.pdf',
        rawName: '数学精讲精练 (Phần 1/3 · Tr. 1–70)',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '16. Đề & Giáo trình Tiếng Trung (ZH)',
        role: '[Tra cứu chuyên sâu] Giáo trình Phần 1/3 (Tr. 1–70)',
        pages: 70,
        extra: true,
        ansStatus: 'Tra mục lục theo Guide 48G (bản tách <25MB tải trực tiếp 100%)',
        outcome: 'Tra cứu trực tiếp Chương 1–4 Giáo trình Tiếng Trung (Tr. 1–70) ngay trên trình duyệt không cần tải file 46MB.'
      },
      {
        num: '48b',
        id: '1U4Px34YONb-BcJytt9yz9g3iaw8uOd15_p2',
        cleanName: '48b_[ZH]_Giao_trinh_Toan_CSCA_Phan_2_Tr071_140.pdf',
        rawName: '数学精讲精练 (Phần 2/3 · Tr. 71–140)',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '16. Đề & Giáo trình Tiếng Trung (ZH)',
        role: '[Tra cứu chuyên sâu] Giáo trình Phần 2/3 (Tr. 71–140)',
        pages: 70,
        extra: true,
        ansStatus: 'Tra mục lục theo Guide 48G (bản tách <25MB tải trực tiếp 100%)',
        outcome: 'Tra cứu trực tiếp Chương 5–8 Giáo trình Tiếng Trung (Tr. 71–140) ngay trên trình duyệt.'
      },
      {
        num: '48c',
        id: '1U4Px34YONb-BcJytt9yz9g3iaw8uOd15_p3',
        cleanName: '48c_[ZH]_Giao_trinh_Toan_CSCA_Phan_3_Tr141_202.pdf',
        rawName: '数学精讲精练 (Phần 3/3 · Tr. 141–202)',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '16. Đề & Giáo trình Tiếng Trung (ZH)',
        role: '[Tra cứu chuyên sâu] Giáo trình Phần 3/3 (Tr. 141–202)',
        pages: 62,
        extra: true,
        ansStatus: 'Tra mục lục theo Guide 48G (bản tách <25MB tải trực tiếp 100%)',
        outcome: 'Tra cứu trực tiếp Chương 9–11 & đáp án Giáo trình Tiếng Trung (Tr. 141–202) ngay trên trình duyệt.'
      }
    ]
  },
  {
    day: 20,
    folder: 'Ngay_20_De_thi_that_cac_dot_2025_2026',
    title: 'Bài 20: Tổng duyệt với Đề thi thật các đợt (Tháng 12/2025 & 03/2026)',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Tổng duyệt đề thật',
    duration: '140 phút',
    topicGroup: '17. Đề thi thật các đợt (2025–2026)',
    handbookRefs: {
      section: 'Toàn bộ Sổ tay 02 · Tài liệu CSCA Syllabus 2025',
      codes: 'CT #1–#125 · Giai_50 · Giai_38_40_43_49_51',
      summary: 'Chấm trọn bộ đề thi thật mới nhất 03/2026 (file 50 qua Giai_50) và đề 12/2025 (file 49 & 51 qua Giai_38_40_43_49_51).'
    },
    handCalcGuide: `**Bước 1:** Thi thử chuẩn 60 phút đề thật 03/2026 (\`50\`, 48 câu ZH) không từ điển, không máy tính.\n**Bước 2:** Chấm ngay bằng \`Giai_50_De_thi_that_03_2026_48_cau.md\` để kiểm tra lỗ hổng từng mã CT Sổ tay \`02\`.\n**Bước 3:** Đối chiếu chéo đề 12/2025 (\`49\` chế bản sạch / \`51\` ZH) ở mục [Mở rộng & Đối chiếu].`,
    goal: 'Thi thử chuẩn 60 phút đề thi thật kỳ mới nhất 03/2026 (`50`, 48 câu ZH) và chấm qua `Giai_50`; đối chiếu lại đề 12/2025 (`49`/`51`).',
    kpi: {
      drillTarget: 'Thi thử nghiêm túc 60 phút đề thật 03/2026 (`50`) + chữa 100% câu sai qua `Giai_50` (`49`/`51` đối chiếu chéo)',
      timeBudget: '120 phút (60p thi `50` + 35p chữa `Giai_50` + 25p rà Syllabus ở `49`/`51`)',
      passScore: '≥ 38/48 câu đúng (~80%) ở đề thi thật 03/2026'
    },
    theory: `### 1. Phát hiện quan trọng về 3 file Đề thi thật
- **\`50_[DE-THAT-ZH]_De_thi_that_CSCA_03_2026_Phan_01.pdf\` (11 trang):** Đây là đề thi thật kỳ mới nhất **Tháng 03/2026 (48 câu)** bản Tiếng Trung, có **bảng đáp án ở trang 11**!
- **\`49\` (EN, kèm 2 trang Đề cương chính thức 2025 của CSCA ở trang 10–11? Lưu ý tổng 9 trang có phần Syllabus chính thức)** và **\`51\` (ZH):** Đều là đề thi thật ngày **21/12/2025 (48 câu)** — đã có đáp án & giải chi tiết từng câu trong \`Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md\`.`,
    schedule: [
      'Phút 0–60: Bấm giờ 60 phút như đi thi thật để làm toàn bộ 48 câu của `50_[DE-THAT-ZH]_De_thi_that_CSCA_03_2026_Phan_01.pdf`.',
      'Phút 60–85: Lật trang 11 của `50` để chấm điểm chính thức, ghi lại mọi câu làm sai vào danh sách ôn ngày mai.',
      'Phút 85–140: Đối chiếu đề thi thật 12/2025 ở cả 2 ngôn ngữ (`49` EN và `51` ZH) qua `Giai_38_40_43_49_51...md` và rà mục Đề cương chính thức cuối file `49`.'
    ],
    vocabDayFilter: 'Ngày 20',
    solutionFiles: [
      'Giai_50_De_thi_that_03_2026_48_cau.md',
      'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md'
    ],
    files: [
      {
        num: '49',
        id: '1u6BGN2_nPAqc4EGa1CAzBX4fdAQVpUrA',
        cleanName: '49_[DE-THAT-EN]_De_thi_that_CSCA_12_2025.pdf',
        rawName: '2025 Dec CSCA_Math @EliteXCSCA.pdf',
        lang: 'EN',
        langLabel: 'Tiếng Anh',
        topic: '17. Đề thi thật các đợt (2025–2026)',
        role: '[Đối chiếu EN–ZH] Đề thi thật 21/12/2025 + Syllabus CSCA',
        pages: 9,
        extra: true,
        ansStatus: 'Có ĐA cuối PDF + Giải chuẩn 48/48 câu (Giai_38_40_43_49_51)',
        solutionFile: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
        outcome: 'Kiểm chứng đề thi thật 12/2025 bản chế bản sạch và đối chiếu 100% mục trong CSCA Syllabus.'
      },
      {
        num: '50',
        id: '1eLxh0SBfNq9jfvwe-ONcP31XTL77a5IQ',
        cleanName: '50_[DE-THAT-ZH]_De_thi_that_CSCA_03_2026_Phan_01.pdf',
        rawName: '3-2026-merged zh-Hans (1)-pages-1.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '17. Đề thi thật các đợt (2025–2026)',
        role: 'Đề thi thật 03/2026 (48 câu + ĐA P11 + Hướng dẫn giải)',
        pages: 11,
        ansStatus: 'Có ĐA trang 11 + Hướng dẫn giải 48/48 câu (Giai_50)',
        solutionFile: 'Giai_50_De_thi_that_03_2026_48_cau.md',
        outcome: 'Đo chính xác điểm số thực tế trên đề thi thật kỳ 03/2026 mới nhất dưới áp lực 60 phút.'
      },
      {
        num: '51',
        id: '1UlKb5xJWpigqgxPU7EEPdzz_oopwSltE',
        cleanName: '51_[DE-THAT-ZH]_De_thi_that_CSCA_03_2026_Phan_02.pdf',
        rawName: '3-2026-merged zh-Hans (1)-pages-2.pdf',
        lang: 'ZH',
        langLabel: 'Tiếng Trung',
        topic: '17. Đề thi thật các đợt (2025–2026)',
        role: '[Đối chiếu ZH] Đề thi thật 21/12/2025 bản Tiếng Trung',
        pages: 6,
        extra: true,
        ansStatus: 'Có file giải chuẩn 48/48 câu (Giai_38_40_43_49_51)',
        solutionFile: 'Giai_38_40_43_49_51_De_thi_that_12_2025_48_cau.md',
        outcome: 'Luyện đối chiếu mượt mà đề thi thật song ngữ Anh–Trung cho cùng một bộ câu hỏi chuẩn.'
      }
    ]
  },
  {
    day: 21,
    folder: 'Ngay_21_Tong_on_va_Luyen_CSCA_App',
    title: 'Bài 21: Vét sạch lỗ hổng, Luyện CSCA App & Chốt công thức trước giờ G',
    phase: 'Giai đoạn 3: Luyện đề, Chữa đề & Thực chiến',
    priority: 'Về đích & Tăng tốc',
    duration: '120 phút',
    topicGroup: '18. Luyện trực tuyến & Tổng rà soát',
    handbookRefs: {
      section: 'Cheatsheet 1 Trang + Toàn bộ Sổ tay 02 (Phần 3 Tính tay)',
      codes: 'Cheatsheet 1 Trang · CT #1–#136',
      summary: 'Chốt lại Cheatsheet 1 Trang A4, 50 Mẫu câu ZH và các công thức CT #... bạn từng đánh dấu sai ở Ngày 15–20.'
    },
    handCalcGuide: `**Bước 1:** Chỉ ôn lại đúng danh sách các câu bạn từng làm sai và các từ đã bấm \`★\` trong Tab Từ vựng.\n**Bước 2:** Đọc lại **Cheatsheet 1 Trang A4** + Phần 3 Sổ tay \`02\` (nhẩm căn, Pitago, thử giá trị đặc biệt).\n**Bước 3:** Giữ nhịp bình tĩnh trước ngày thi; tuyệt đối không thức khuya nhồi dạng toán quá lạ.`,
    goal: 'Luyện 3 chuyên đề nâng cao trên web `csca.app` (Complex Numbers, Conic Sections, Sets), làm lại toàn bộ câu từng sai ở Ngày 15–20 và tổng kiểm tra kho 221 từ vựng.',
    kpi: {
      drillTarget: 'Hoàn thành 3 topic trên `csca.app` + kiểm tra lại 100% lỗi sai cũ + đạt ≥ 90% bộ 34 từ khóa bẫy đề Ngày 21 (và ≥ 85% tổng 221 từ)',
      timeBudget: '120 phút (50p csca.app + 40p ôn lại câu sai & Sổ tay 02 + 30p test lại từ đánh dấu ★)',
      passScore: '≥ 90% từ vựng trọng tâm + tự tin đạt ≥ 75/100 điểm đề thi thật'
    },
    theory: `### 1. Quy tắc ngày cuối cùng (KHÔNG nhồi kiến thức quá lạ!)
- Trên \`https://csca.app/en/math/practice\`, hãy luyện đúng 3 phần tác giả khuyến nghị: **Complex Numbers**, **Conic Sections**, **Sets**. Nếu gặp câu quá đánh đố của App, đọc hiểu ý tưởng rồi đi tiếp, đừng hoảng loạn.
- Mở lại \`00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.pdf\`, \`02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf\` (Phần 3 Tính tay), 3 ảnh Dãy số (\`18–20\`) và bảng Góc đặc biệt (\`14\`) để nạp lại bộ nhớ ngắn hạn trước ngày thi.
- Nếu còn thời gian trước ngày thi thật, dùng các đề 02–08 còn lại trong \`45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf\` làm mỗi ngày 1 đề giữ cảm giác tay.`,
    schedule: [
      'Phút 0–50: Truy cập https://csca.app/en/math/practice và làm 3 chuyên đề: Complex Numbers, Conic Sections, Sets.',
      'Phút 50–90: Mở sổ tay lỗi sai từ Ngày 15–20, làm lại không nhìn đáp án tất cả câu từng sai; đọc lại `Cheatsheet 1 Trang` + `02` + `14` + `18–20`.',
      'Phút 90–120: Bật chế độ `Ẩn chữ Hán` hoặc lọc các từ đánh dấu `★` trên `index.html` / `../../00_Tu_vung_Toan_CSCA.xlsx` để chốt sạch từ vựng bẫy đề.'
    ],
    vocabDayFilter: 'Ngày 21',
    files: [],
    externalLinks: [
      {
        title: 'Web luyện đề CSCA Toán trực tuyến (csca.app)',
        url: 'https://csca.app/en/math/practice',
        note: 'Nên luyện 3 phần: Complex Numbers, Conic Sections và Sets'
      }
    ]
  }
];
