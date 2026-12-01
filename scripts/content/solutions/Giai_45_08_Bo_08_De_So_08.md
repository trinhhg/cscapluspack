# Hướng dẫn giải chi tiết — Bộ 08 Đề Tự Luyện CSCA: Đề Số 08 (48 câu)

> Dùng cho **Đề 08** trong `45_[DE-VI]_Bo_08_De_tu_luyen_Toan_CSCA.pdf` và bản chế bản sạch `45_08_ZH_VI_Bo_08_De_So_08.pdf`.

## Bảng đáp án nhanh

| Câu | ĐA | Câu | ĐA | Câu | ĐA | Câu | ĐA |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | **B** | 13 | **A** | 25 | **C** | 37 | **B** |
| 2 | **C** | 14 | **A** | 26 | **D** | 38 | **D** |
| 3 | **A** | 15 | **B** | 27 | **B** | 39 | **C** |
| 4 | **C** | 16 | **B** | 28 | **A** | 40 | **A** |
| 5 | **D** | 17 | **C** | 29 | **A** | 41 | **B** |
| 6 | **D** | 18 | **A** | 30 | **D** | 42 | **A** |
| 7 | **A** | 19 | **C** | 31 | **C** | 43 | **B** |
| 8 | **C** | 20 | **B** | 32 | **C** | 44 | **A** |
| 9 | **B** | 21 | **D** | 33 | **A** | 45 | **C** |
| 10 | **C** | 22 | **C** | 34 | **B** | 46 | **B** |
| 11 | **D** | 23 | **C** | 35 | **B** | 47 | **C** |
| 12 | **D** | 24 | **A** | 36 | **D** | 48 | **B** |

---

## Hướng dẫn giải chi tiết từng câu

### Câu 1
- **1. Đáp án đúng:** **B** ($2^\{13\} - 1$)
- **2. Dịch đề Việt chuẩn:** Biết tập hợp $A = \{x \in \mathbb{Z}|5 < x \le 18\}$, thì số lượng tập con thực sự của tập hợp $A$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  Tập hợp $A = \{6,7,8,9,10,11,12,13,14,15,16,17,18\}$.
  Số phần tử của $A$ là $18 - 6 + 1 = 13$. Vậy $|A| = 13$.
  Số lượng tập con của $A$ là $2^\{|A|\} = 2^\{13\}$.
  Số lượng tập con thực sự của $A$ là số lượng tập con trừ đi chính tập hợp $A$.
  Số tập con thực sự $= 2^\{13\} - 1$.

### Câu 2
- **1. Đáp án đúng:** **C** ($(8,11]$)
- **2. Dịch đề Việt chuẩn:** Cho tập hợp $M = \{x|(x - 7)(x - 11) \le 0\}, N = \{x | 8 < x < 17\}$, thì $M \cap N$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  $(x - 7)(x - 11) \le 0 \Rightarrow 7 \le x \le 11$. Vậy $M = [7,11]$.
  $N = (8,17)$.
  $M \cap N = [7,11] \cap (8,17)$.
  Phần giao của hai khoảng là $(8,11]$.

### Câu 3
- **1. Đáp án đúng:** **A** ($8$)
- **2. Dịch đề Việt chuẩn:** Biết tập hợp phổ quát $U = \{x \in \mathbb{Z}|5 \le x \le 15\}$, tập hợp $A = \{x|x^{2} - 6x + 5 \le 0\}$, tập hợp $B = \{x|log_{2}(x - 6) < 2\}$, thì số lượng phần tử của $A \cup (C_{U}B)$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  $U = \{5,6,7,8,9,10,11,12,13,14,15\}$. (Có $15 - 5 + 1 = 11$ phần tử).
  $x^{2} - 6x + 5 \le 0 \Rightarrow (x - 1)(x - 5) \le 0 \Rightarrow 1 \le x \le 5$. Trong $U, A = \{5\}$.
  Điều kiện cho $log_{2}(x - 6): x - 6 > 0 \Rightarrow x > 6. log_{2}(x - 6) < 2 \Rightarrow x - 6 < 2^\{2\} \Rightarrow x - 6 <$
  $4 \Rightarrow x < 10$. Kết hợp với $x > 6$, ta có $6 < x < 10$. Trong $U, B = \{7,8,9\}$.
  $C_{U}B = U \setminus B = \{5,6,10,11,12,13,14,15\}$.
  $A \cup (C_{U}B) = \{5\} \cup \{5,6,10,11,12,13,14,15\} = \{5,6,10,11,12,13,14,15\}$.
  Số lượng phần tử của $A \cup (C_{U}B)$ là $8$.

### Câu 4
- **1. Đáp án đúng:** **C** ($(-\infty,2] \cup [10,+\infty)$)
- **2. Dịch đề Việt chuẩn:** Tập nghiệm của bất đẳng thức $x^{2} - 12x + 20 \ge 0$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  Xét phương trình $x^{2} - 12x + 20 = 0$.
  $\Delta ' = (-6)^\{2\} - 1(20) = 36 - 20 = 16$.
  $x = \frac{-(-6)\pm \sqrt{16}}\{1\} = \frac{6\pm 4}{1}$.
  $x_{1} = 6 - 4 = 2$.
  $x_{2} = 6 + 4 = 10$.
  Vì hệ số $a = 1 > 0$, parabol quay lên. Bất đẳng thức $x^{2} - 12x + 20 \ge 0$ khi $x \le 2$ hoặc $x \ge$
  $10$.
  Tập nghiệm là $(-\infty,2] \cup [10,+\infty)$.

### Câu 5
- **1. Đáp án đúng:** **D** ($14$)
- **2. Dịch đề Việt chuẩn:** Nếu tập nghiệm của bất đẳng thức $(x - a)(x - b) < 0$ đối với $x$ là $(5,9)$, thì giá trị của $a + b$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  Bất đẳng thức $(x - a)(x - b) < 0$ có tập nghiệm là $(a, b)$ nếu $a < b$, hoặc $(b,a)$ nếu $b < a$.
  Trong trường hợp này, tập nghiệm là $(5,9)$, suy ra $a = 5$ và $b = 9$ (hoặc ngược lại).
  Khi đó, $a + b = 5 + 9 = 14$.

### Câu 6
- **1. Đáp án đúng:** **D** ($(-5,-2]$)
- **2. Dịch đề Việt chuẩn:** Tập nghiệm của bất đẳng thức $\frac{|x-1|}{x+5} \ge 1$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  $\frac{|x-1|}{x+5} \ge 1 \Rightarrow \frac{|x-1|}{x+5} - 1 \ge 0 \Rightarrow \frac{|x-1|-(x+5)}{x+5} \ge 0 \Rightarrow \frac{|x-1|-x-5}{x+5} \ge 0$.
  $-$ Trường hợp $1: x \ge 1$.
  $\frac{x-1-x-5}{x+5} \ge 0 \Rightarrow \frac{-6}{x+5} \ge 0 \Rightarrow x + 5 < 0 \Rightarrow x < -5$.
  Không có nghiệm vì mâu thuẫn với $x \ge 1$.
  $-$ Trường hợp $2: x < 1$.
  $\frac{1-x-x-5}{x+5} \ge 0 \Rightarrow \frac{-2x-4}{x+5} \ge 0 \Rightarrow \frac{2x+4}{x+5} \le 0$.
  $2x + 4 = 0 \Rightarrow x = -2; x + 5 = 0 \Rightarrow x = -5$
  Lập bảng xét dấu cho thấy $\frac{2x+4}{x+5} \le 0$ khi $-5 < x \le -2$.
  Kết hợp với điều kiện $x < 1$, ta được $-5 < x \le -2$.
  Vậy, tập nghiệm của bất đẳng thức là $(-5,-2]$.

### Câu 7
- **1. Đáp án đúng:** **A** ($(4,9)$)
- **2. Dịch đề Việt chuẩn:** Biết tập hợp $P = \{x||2x - 13| < 5\}$, tập hợp $Q = \{x | 10 - x > 0\}$, thì $P \cap Q$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  $|2x - 13| < 5 \Rightarrow -5 < 2x - 13 < 5 \Rightarrow 8 < 2x < 18 \Rightarrow 4 < x < 9$. Vậy $P = (4,9)$.
  $10 - x > 0 \Rightarrow 10 > x \Rightarrow x < 10$. Vậy $Q = (-\infty,10)$.
  $P \cap Q = (4,9) \cap (-\infty,10) = (4,9)$.

### Câu 8
- **1. Đáp án đúng:** **C** ($7$)
- **2. Dịch đề Việt chuẩn:** Cho $A = \{x|x^{2} - (m + 10)x + 10m < 0\}$, nếu $A = (7,10)$, thì giá trị của $m$ là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Bất đẳng thức $x^{2} - (m + 10)x + 10m < 0$ có dạng $x^{2} - (x_{1} + x_{2})x + x_{1}x_{2} < 0$.
  Nếu $A = (7,10)$, thì $7$ và $10$ là hai nghiệm của phương trình $x^{2} - (m + 10)x + 10m = 0$.
  $-$ Theo định lý Viète:
  Tổng các nghiệm: $7 + 10 = m + 10 \Rightarrow 17 = m + 10 \Rightarrow m = 7$.
  Tích các nghiệm: $7 \times 10 = 10m \Rightarrow 70 = 10m \Rightarrow m = 7$.
  Cả hai đều cho $m = 7$.

### Câu 9
- **1. Đáp án đúng:** **B** ($8$)
- **2. Dịch đề Việt chuẩn:** Nếu tập hợp $A = \{x|(k - 1)x^{2} - (k + 5)x + 6 = 0\}$ chỉ có một phần tử, thì tổng tất cả các giá trị có thể của số thực $k$ là
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  Tập hợp $A$ chỉ có một phần tử có nghĩa là phương trình $(k - 1)x^{2} - (k + 5)x + 6 = 0$ có
  nghiệm kép, hoặc nó trở thành phương trình bậc nhất có một nghiệm.
  $-$ Trường hợp $1: k - 1 = 0 \Rightarrow k = 1$.
  Phương trình trở thành $-(1 + 5)x + 6 = 0 \Rightarrow -6x + 6 = 0 \Rightarrow -6x = -6 \Rightarrow x = 1$.
  Phương trình có một nghiệm duy nhất $x = 1$. Vậy $k = 1$ là một giá trị thỏa mãn.
  $-$ Trường hợp $2: k - 1 \ne 0 \Rightarrow k \ne 1$.
  Đây là phương trình bậc hai. Để có nghiệm kép, biệt thức $\Delta = 0$.
  $\Delta = (-(k + 5))^\{2\} - 4(k - 1)(6) = 0$.
  $⇔ (k + 5)^\{2\} - 24(k - 1) = 0$.
  $⇔ k^{2} + 10k + 25 - 24k + 24 = 0$.
  $⇔ k^{2} - 14k + 49 = 0$.
  $⇔ (k - 7)^\{2\} = 0 ⇔ k = 7$. Giá trị $k = 7$ cũng thỏa mãn (vì $7 \ne 1)$.
  Các giá trị của $k$ là $1$ và $7$.
  Tổng tất cả các giá trị của $k$ là $1 + 7 = 8$.

### Câu 10
- **1. Đáp án đúng:** **C** (ka $<$ kb $(k > 0)$)
- **2. Dịch đề Việt chuẩn:** Biết $a,b \in \mathbb{R}$, và $a < b$, thì bất đẳng thức nào sau đây luôn đúng
- **3. Công thức & Tham chiếu:** Bài 02–03 (Ngày 02) · Sổ tay 02 (CT #1–#10)
- **4. Hướng dẫn giải chi tiết:**
  $- A. a^{2} > b^{2}$: Sai.
  Ví dụ $a = -3,b = -2. a^{2} = 9,b^{2} = 4. 9 ≯ 4$.
  $- B. \frac{1}{a} < \frac{1}{b}$: Sai.
  Ví dụ $a = -2,b = 1. \frac{1}{-2} < \frac{1}{1}$ (đúng).
  Nhưng $a = 1,b = 2. \frac{1}{1} > \frac{1}{2} (sai)$.
  Hoặc $a = -2,b = -1. \frac{1}{-2} < \frac{1}{-1}$ (đúng). Chỉ đúng khi a, b cùng dấu.
  $- C$. ka $<$ kb $(k > 0)$: Đúng.
  Khi nhân cả hai vế bất đẳng thức với một số dương, chiều bất đẳng thức không đổi.
  $- D. |a| > |b|$: Sai.
  Ví dụ $a = -5,b = 1: | - 5| = 5,|1| = 1 \Rightarrow 5 > 1$ (đúng).
  Nhưng $a = -2,b = 3: | - 2| = 2,|3| = 3 \Rightarrow 2 < 3 (sai)$.

### Câu 11
- **1. Đáp án đúng:** **D** ($(6,+\infty)$)
- **2. Dịch đề Việt chuẩn:** Tập xác định của hàm số $f(x) = \frac{1}{\sqrt{x}^\{2\}-8x+12} + \frac{1}{\ln (x-5)}$ là
- **3. Công thức & Tham chiếu:** Bài 04–05 (Ngày 03–04) · Sổ tay 02 (CT #11–#30)
- **4. Hướng dẫn giải chi tiết:**
  Điều kiện cho $\sqrt{x}^\{2\} - 8x + 12: x^{2} - 8x + 12 > 0$ (vì nằm ở mẫu số).
  $x^{2} - 8x + 12 = (x - 2)(x - 6)$.
  $(x - 2)(x - 6) > 0 \Rightarrow x < 2$ hoặc $x > 6$.
  Điều kiện cho $\ln (x - 5)$:
  $x - 5 > 0 \Rightarrow x > 5$.
  $\ln (x - 5) \ne 0 \Rightarrow x - 5 \ne e^{0} \Rightarrow x - 5 \ne 1 \Rightarrow x \ne 6$.
  Kết hợp tất cả các điều kiện: Tập xác định là $(6,+\infty)$.

### Câu 12
- **1. Đáp án đúng:** **D** ($f(x) = log_{0.5}(x - 4) x + 5, x < 7$)
- **2. Dịch đề Việt chuẩn:** Trong các hàm số sau, hàm số nào là hàm nghịch biến trên khoảng $(5,10)$
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Để một hàm số nghịch biến trên một khoảng, đạo hàm của nó phải âm trên khoảng đó (hoặc
  cơ số $< 1$ đối với hàm mũ).
  $- A. f(x) = x^{2} - 12x + 30 \Rightarrow f'(x) = 2x - 12$.
  Trên $(5,10)$, ví dụ: $x = 5.5 \Rightarrow f'(5.5) = 11 - 12 = -1 < 0$.
  $x = 6.5 \Rightarrow f'(6.5) = 13 - 12 = 1 > 0 \Rightarrow$ Không phải.
  $- B. f(x) = |x - 8|$.
  Trên $(5,8), f(x) = -(x - 8) = 8 - x \Rightarrow f'(x) = -1 < 0$ (nghịch biến).
  Trên $(8,10), f(x) = x - 8 \Rightarrow f'(x) = 1 > 0$ (đồng biến) $\Rightarrow$ Không phải.
  $- C. f(x) = 2^\{x-10\}$. Đây là hàm mũ với cơ số $2 > 1$. Hàm này luôn đồng biến trên $\mathbb{R}$.
  $- D. f(x) = log_{0.5}(x - 4)$.
  Đây là hàm $\log$ arit với cơ số $0.5 < 1$. Hàm $\log$ arit với cơ số nhỏ hơn $1$ là hàm nghịch biến.
  Miền xác định là $x - 4 > 0 \Rightarrow x > 4$. Khoảng $(5,10)$ nằm hoàn toàn trong miền xác định
  này. Vậy $f(x) = log_{0.5}(x - 4)$ là hàm nghịch biến trên $(5,10)$.

### Câu 13
- **1. Đáp án đúng:** **A** ($91$)
- **2. Dịch đề Việt chuẩn:** Biết hàm số $f(x) = \{_\{2\}$ thì giá trị của $f(f(6))$ là $x - 3x + 3, x \ge 7$
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Đầu tiên, tính $f(6)$. Vì $6 < 7$, sử dụng công thức trên: $f(6) = 6 + 5 = 11$.
  Tiếp theo, tính $f(f(6)) = f(11)$. Vì $11 \ge 7$, sử dụng công thức dưới: $f(11) = 11^\{2\} -$
  $3(11) + 3$.
  $f(11) = 121 - 33 + 3 = 88 + 3 = 91$.

### Câu 14
- **1. Đáp án đúng:** **A** ($0 _\{1\} x-10$)
- **2. Dịch đề Việt chuẩn:** Nếu hàm số $f(x) = \frac{ax+15}{x-a}$ là hàm lẻ, thì giá trị của số thực $a$ là
- **3. Công thức & Tham chiếu:** Bài 04–05 (Ngày 03–04) · Sổ tay 02 (CT #11–#30)
- **4. Hướng dẫn giải chi tiết:**
  Để $f(x)$ là hàm lẻ, ta cần $f(-x) = -f(x)$ và tập xác định đối xứng.
  Tập xác định của $f(x)$ là $D = \mathbb{R} \setminus \{a\}$. Để $D$ đối xứng, ta cần $a = 0$.
  Nếu $a = 0$, thì $f(x) = \frac{15}{x}$.
  Đây là hàm lẻ: $f(-x) = \frac{15}{-x} = -\frac{15}{x} = -f(x)$.
  Kiểm tra nếu $a \ne 0$:
  $f(-x) = \frac{a(-x)+15}{-x-a} = \frac{-ax+15}{-(x+a)} = \frac{ax-15}{x+a}$.
  $-f(x) = -\frac{ax+15}{x-a} = \frac{-(ax+15)}{x-a} = \frac{-ax-15}{x-a}$.
  Để $f(-x) = -f(x)$, ta cần $\frac{ax-15}{x+a} = \frac{-ax-15}{x-a}$.
  $\Rightarrow (ax - 15)(x - a) = (-ax - 15)(x + a)$.
  $\Rightarrow ax^{2} - a^{2}x - 15x + 15a = -ax^{2} - a^{2}x - 15x - 15a$.
  $\Rightarrow ax^{2} + 15a = -ax^{2} - 15a$.
  $\Rightarrow 2ax^{2} + 30a = 0$.
  $\Rightarrow 2a(x^{2} + 15) = 0$.
  Điều này phải đúng với mọi $x$ trong miền xác định chỉ khi $2a = 0 \Rightarrow a = 0$.

### Câu 15
- **1. Đáp án đúng:** **B** ($(0,+\infty)$)
- **2. Dịch đề Việt chuẩn:** Miền giá trị của hàm số $f(x) = (_\{2\})$ là
- **3. Công thức & Tham chiếu:** Bài 04–05 (Ngày 03–04) · Sổ tay 02 (CT #11–#30)
- **4. Hướng dẫn giải chi tiết:**
  $_{1} x-10_\{1\}$
  Hàm số $y = (_\{2\})$ là hàm mũ với cơ số $0 <_\{2\} < 1$.
  $_{11} x-10$
  Vì cơ số_{2} $> 0$, nên $(_\{2\})$ luôn dương với mọi giá trị của $x$. Tức là $f(x) > 0$.
  $_{1} x-10$
  Khi $x → +\infty$, $x - 10 → +\infty$, thì $f(x) = (_\{2\}) → 0$ (tiệm cận với $0$ từ phía dương).
  $_{1} x-10$
  Khi $x → -\infty$, $x - 10 → -\infty$, thì $f(x) = (_\{2\}) = 2^\{-(x-10)\} = 2^\{10-x\} → +\infty$.

### Câu 16
- **1. Đáp án đúng:** **B** ($49$)
- **2. Dịch đề Việt chuẩn:** Biết $log_{7}x = 2$, thì giá trị của $x$ là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Theo định nghĩa $\log$ arit, nếu $log_{b}a = c$ thì $a = b^{c}$.
  Ở đây, $b = 7,a = x,c = 2$.
  $x = 7^\{2\} = 49$.

### Câu 17
- **1. Đáp án đúng:** **C** ($\frac{\pi }{2}$)
- **2. Dịch đề Việt chuẩn:** Chu kỳ dương nhỏ nhất của hàm số $f(x) = \sin (4x - \frac{\pi }{3})$ là
- **3. Công thức & Tham chiếu:** Bài 06–07 (Ngày 05–06) · Sổ tay 02 (CT #31–#48)
- **4. Hướng dẫn giải chi tiết:**
  Hàm số có dạng $\sin (ax + b)$ có chu kỳ $T = \frac{2\pi }{|a|}$.
  Ở đây, $a = 4$.
  Chu kỳ $T = \frac{2\pi }{|4|} = \frac{2\pi }{4} = \frac{\pi }{2}$.

### Câu 18
- **1. Đáp án đúng:** **A** ($\frac{5}{3}$)
- **2. Dịch đề Việt chuẩn:** Biết $\tan \alpha = 7$, thì giá trị của $\frac{2sin\alpha +\cos \alpha }{\sin \alpha +2cos\alpha }$ là
- **3. Công thức & Tham chiếu:** Bài 06–07 (Ngày 05–06) · Sổ tay 02 (CT #31–#48)
- **4. Hướng dẫn giải chi tiết:**
  Chia cả tử và mẫu cho $\cos \alpha$ (vì $\tan \alpha = 7 \ne 0$, nên $\cos \alpha \ne 0)$.
  $_{2sin\alpha +\cos \alpha } 2sin\alpha _\{+\}\cos \alpha _\{2tan\alpha +1\}$
  $_{\sin \alpha +2cos\alpha } = \frac{\cos \alpha }{\sin \alpha } \frac{\cos \alpha }{2cos\alpha } =_\{\tan \alpha +2\}$.
  $\cos \alpha ^\{+\} \cos \alpha$
  Thay $\tan \alpha = 7$ vào: $\frac{2(7)+1}{7+2} = \frac{14+1}{9} = \frac{15}{9} = \frac{5}{3}$.

### Câu 19
- **1. Đáp án đúng:** **C** ($11$)
- **2. Dịch đề Việt chuẩn:** Trong dãy số cấp số cộng $\{a_{n}\}$, biết $a_{5} = 15,a_{7} = 19$, thì giá trị của $a_{3}$ là
- **3. Công thức & Tham chiếu:** Bài 08 (Ngày 07) · Sổ tay 02 (CT #49–#60)
- **4. Hướng dẫn giải chi tiết:**
  Công thức số hạng tổng quát của cấp số cộng: $a_{n} = a_{1} + (n - 1)d$.
  $a_{5} = a_{1} + 4d = 15$.
  $a_{7} = a_{1} + 6d = 19$.
  Trừ hai phương trình: $(a_{1} + 6d) - (a_{1} + 4d) = 19 - 15$.
  $2d = 4 \Rightarrow d = 2$.
  Thay $d = 2$ vào $a_{5} = 15: a_{1} + 4(2) = 15 \Rightarrow a_{1} + 8 = 15 \Rightarrow a_{1} = 7$.
  Tính $a_{3} = a_{1} + 2d = 7 + 2(2) = 7 + 4 = 11$.
  $-$ Mẹo: Trong cấp số cộng, số hạng ở giữa là trung bình cộng của các số hạng đối xứng.
  $a_{5} = \frac{a_{3}+a_{7}}\{2\}$ (nếu $a_{3},a_{5},a_{7}$ là $3$ số liên tiếp).
  Hoặc $a_{5} = a_{3} + 2d; a_{7} = a_{5} + 2d$.
  $19 = 15 + 2d \Rightarrow 2d = 4 \Rightarrow d = 2$.
  $a_{3} = a_{5} - 2d = 15 - 2(2) = 15 - 4 = 11$.

### Câu 20
- **1. Đáp án đúng:** **B** ($(-4,-2)$)
- **2. Dịch đề Việt chuẩn:** Biết đồ thị của hàm số $y = f'(x)$ là đường cong bên dưới. Các khoảng đồng biến của hàm số $y = f(x)$ là
- **3. Công thức & Tham chiếu:** Bài 04–05 (Ngày 03–04) · Sổ tay 02 (CT #11–#30)
- **4. Hướng dẫn giải chi tiết:**
  $-$ Hàm số $f(x)$ đồng biến khi $f'(x) \ge 0$. Từ đồ thị $f'(x)$:
  $f'(x) \ge 0$ trên khoảng $(-4,-2)$.
  $f'(x) \ge 0$ trên khoảng $(2,+\infty)$.
  Vậy, các khoảng đồng biến của hàm số $f(x)$ là: $(-4,-2) \cup (2,+\infty)$

### Câu 21
- **1. Đáp án đúng:** **D** ($9$)
- **2. Dịch đề Việt chuẩn:** Dãy số $\{a_{n}\}$ có tổng $n$ số hạng đầu tiên là $S_{n} = n^{2} + 4n$, thì giá trị của $a_{3}$ là
- **3. Công thức & Tham chiếu:** Bài 08 (Ngày 07) · Sổ tay 02 (CT #49–#60)
- **4. Hướng dẫn giải chi tiết:**
  Công thức liên hệ giữa $a_{n}$ và $S_{n}: a_{n} = S_{n} - S_{n-1}$ (với $n \ge 2)$, và $a_{1} = S_{1}$.
  Tính $a_{3}: a_{3} = S_{3} - S_{2}$.
  $S_{3} = 3^\{2\} + 4(3) = 9 + 12 = 21$.
  $S_{2} = 2^\{2\} + 4(2) = 4 + 8 = 12$.
  $a_{3} = 21 - 12 = 9$.

### Câu 22
- **1. Đáp án đúng:** **C** ($13$)
- **2. Dịch đề Việt chuẩn:** Giá trị của đạo hàm $f'(x)$ của hàm số $f(x) = (x^{2} + 5)(x - 1)$ tại $x = 2$ là
- **3. Công thức & Tham chiếu:** Bài 09–11 (Ngày 08–10) · Sổ tay 02 (CT #61–#82)
- **4. Hướng dẫn giải chi tiết:**
  $-$ Cách $1$ (Nhân ra rồi đạo hàm):
  $f(x) = x^{3} - x^{2} + 5x - 5$.
  $f'(x) = 3x^{2} - 2x + 5$.
  $f'(2) = 3(2^\{2\}) - 2(2) + 5 = 3(4) - 4 + 5 = 12 - 4 + 5 = 8 + 5 = 13$.
  $-$ Cách $2$ (Đạo hàm tích $u'v + uv')$:
  $f'(x) = (2x)(x - 1) + (x^{2} + 5)(1) = 2x^{2} - 2x + x^{2} + 5 = 3x^{2} - 2x + 5$.
  $f'(2) = 3(2^\{2\}) - 2(2) + 5 = 13$.

### Câu 23
- **1. Đáp án đúng:** **C** ($17$)
- **2. Dịch đề Việt chuẩn:** Tính tích phân xác định $\int_{1}^\{2\}(6x^{2} + 2x)dx$ bằng
- **3. Công thức & Tham chiếu:** Bài 09–11 (Ngày 08–10) · Sổ tay 02 (CT #61–#82)
- **4. Hướng dẫn giải chi tiết:**
  Nguyên hàm của $6x^{2} + 2x$ là $F(x) = \frac{6x^{3}}\{3\} + \frac{2x^{2}}\{2\} = 2x^{3} + x^{2}$.
  Tích phân xác định: $\int_{1}^\{2\}(6x^{2} + 2x)dx = (2x^{3} + x^{2})\Big|_\{1\}^\{2\}$.
  $= (2(2^\{3\}) + 2^\{2\}) - (2(1^\{3\}) + 1^\{2\})$.
  $= (2(8) + 4) - (2(1) + 1)$.
  $= (16 + 4) - (2 + 1)$.
  $= 20 - 3 = 17$.

### Câu 24
- **1. Đáp án đúng:** **A** ($\frac{85}{2}$)
- **2. Dịch đề Việt chuẩn:** Nếu hàm số $f(x) = \frac{1}{3}x^{3} + ax^{2} + bx$ đạt cực trị tại $x = 5$ và $x = 10$, thì giá trị của $a + b$ là
- **3. Công thức & Tham chiếu:** Bài 09–11 (Ngày 08–10) · Sổ tay 02 (CT #61–#82)
- **4. Hướng dẫn giải chi tiết:**
  Hàm số đạt cực trị tại $x = 5$ và $x = 10$ khi đạo hàm $f'(x)$ bằng $0$ tại các điểm đó.
  $f'(x) = \frac{1}{3}(3x^{2}) + 2ax + b = x^{2} + 2ax + b$.
  Vì $f'(5) = 0$ và $f'(10) = 0$, nên $5$ và $10$ là hai nghiệm của phương trình $f'(x) = 0$.
  Theo định lý Viète:
  Tổng các nghiệm: $5 + 10 = -2a \Rightarrow 15 = -2a \Rightarrow a = -\frac{15}{2}$.
  Tích các nghiệm: $5 \times 10 = b \Rightarrow b = 50$.
  Giá trị của $a + b = -\frac{15}{2} + 50 = -\frac{15}{2} + \frac{100}{2} = \frac{85}{2}$.

### Câu 25
- **1. Đáp án đúng:** **C** ($ln15$)
- **2. Dịch đề Việt chuẩn:** Cho hàm số $f(x) = (x - c)e^{x}$, nếu $f'(c) = 15$, thì giá trị của $c$ là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tính đạo hàm $f'(x)$ bằng quy tắc đạo hàm tích: $(uv)' = u'v + uv'$.
  $f'(x) = (1)e^{x} + (x - c)e^{x} = e^{x}(1 + x - c)$.
  Tính $f'(c): f'(c) = e^{c}(1 + c - c) = e^{c}(1) = e^{c}$.
  Theo đề bài, $f'(c) = 15$.
  Vậy $e^{c} = 15$.
  Lấy $\ln$ cả hai vế: $c = ln15$.

### Câu 26
- **1. Đáp án đúng:** **D** ($5x + 3y - 11 = 0$)
- **2. Dịch đề Việt chuẩn:** Phương trình đường thẳng đi qua điểm $(4, -3)$ và vuông góc với đường thẳng $3x - 5y + 6 = 0$ là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  Vector pháp tuyến của đường thẳng này là $n_{1} = (3,-5)$.
  $\Rightarrow$ Vector chỉ phương của đường thẳng cần tìm là $d= (3,-5)$.
  Vector pháp tuyến của đường thẳng cần tìm sẽ là $n_{2} = (5,3)$ (hoán đổi tọa độ và đổi dấu
  một trong $hai)$.
  Phương trình đường thẳng cần tìm có dạng $5x + 3y + C = 0$.
  Đường thẳng này đi qua điểm $(4,-3)$.
  Thay tọa độ điểm $(4,-3)$ vào phương trình:
  $5(4) + 3(-3) + C = 0 \Rightarrow 20 - 9 + C = 0 \Rightarrow 11 + C = 0 \Rightarrow C = -11$.
  Phương trình đường thẳng là $5x + 3y - 11 = 0$.

### Câu 27
- **1. Đáp án đúng:** **B** ($-2$)
- **2. Dịch đề Việt chuẩn:** Hai đường thẳng kx $- 4y + 1 = 0$ và $(k + 4)x - y - 3 = 0$ vuông góc với nhau, thì giá trị của $k$ là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  Vector pháp tuyến của đường thẳng $L_{1}$: kx $- 4y + 1 = 0$ là $n_{1} = (k,-4)$.
  Vector pháp tuyến của đường thẳng $L_{2}:(k + 4)x - y - 3 = 0$ là $n_{2} = (k + 4, -1)$.
  Hai đường thẳng vuông góc $\Rightarrow n_{1}. n_{2} = 0$.
  $\Rightarrow (k)(k + 4) + (-4)(-1) = 0$.
  $\Rightarrow k^{2} + 4k + 4 = 0$.
  $\Rightarrow (k + 2)^\{2\} = 0 \Rightarrow k = -2$.

### Câu 28
- **1. Đáp án đúng:** **A** ($(5,-6),r = 2$)
- **2. Dịch đề Việt chuẩn:** Tọa độ tâm và bán kính của đường tròn $x^{2} + y^{2} - 10x + 12y + 57 = 0$ lần lượt là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  $-$ Dạng tổng quát của phương trình đường tròn là $x^{2} + y^{2} - 2Ax - 2By + C = 0$.
  $-$ Tâm của đường tròn là $I(A,B)$ và bán kính $R = \sqrt{A}^\{2\} + B^{2} - C$.
  So sánh với phương trình đã cho:
  $-2A = -10 \Rightarrow A = 5$.
  $-2B = 12 \Rightarrow B = -6$.
  $C = 57$.
  Tâm của đường tròn là $I(5,-6)$.
  Bán kính $R = \sqrt{5}^\{2\} + (-6)^\{2\} - 57 = \sqrt{25} + 36 - 57 = \sqrt{61} - 57 = \sqrt{4} = 2$.

### Câu 29
- **1. Đáp án đúng:** **A** ($(2,0)$或$(12,0)$)
- **2. Dịch đề Việt chuẩn:** Biết điểm $A(7,12)$, điểm $B$ nằm trên trục $x$. Nếu đoạn thẳng $AB$ có độ dài là $13$, thì tọa độ của điểm $B$ là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Điểm $B$ nằm trên trục $x$, nên tọa độ của $B$ có dạng $(x_{B},0)$.
  Khoảng cách $AB = 13$. Công thức khoảng cách giữa hai điểm:
  $AB = \sqrt{x_{B} - x_{A}}^\{2\} + (y_{B} - y_{A})^\{2\}$.
  $\Rightarrow 13 = \sqrt{x_{B} - 7}^\{2\} + (0 - 12)^\{2\}$.
  $\Rightarrow 13^\{2\} = (x_{B} - 7)^\{2\} + (-12)^\{2\}$.
  $\Rightarrow 169 = (x_{B} - 7)^\{2\} + 144$.
  $\Rightarrow (x_{B} - 7)^\{2\} = 169 - 144 = 25$.
  $\Rightarrow x_{B} - 7 = \pm \sqrt{25} = \pm 5$.
  $-$ Trường hợp $1: x_{B} - 7 = 5 \Rightarrow x_{B} = 12$. Tọa độ $B(12,0)$.
  $-$ Trường hợp $2: x_{B} - 7 = -5 \Rightarrow x_{B} = 2$. Tọa độ $B(2,0)$.
  Vậy tọa độ của điểm $B$ là $(2,0)$ hoặc $(12,0)$.

### Câu 30
- **1. Đáp án đúng:** **D** ($(0,\pm \sqrt{75})$ (vì $\sqrt{75} = 5\sqrt{3})$)
- **2. Dịch đề Việt chuẩn:** Tọa độ tiêu điểm của elip $\frac{x^{2}}\{25\} + \frac{y^{2}}\{100\} = 1$ là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  Dạng chuẩn của Elip là $\frac{x^{2}}\{a^{2}\} + \frac{y^{2}}\{b^{2}\} = 1$.
  Trong trường hợp này, mẫu số dưới $y^{2}$ lớn hơn mẫu số dưới $x^{2}$, tức là $b^{2} > a^{2}$.
  $b^{2} = 100 \Rightarrow b = 10$. (Bán trục lớn)
  $a^{2} = 25 \Rightarrow a = 5$. (Bán trục nhỏ)
  Mối quan hệ giữa $a,b,c: c^{2} = b^{2} - a^{2}$.
  $c^{2} = 100 - 25 = 75 \Rightarrow c = \sqrt{75} = 5\sqrt{3}$.
  Vì $b^{2}$ là dưới $y^{2}$, tiêu điểm nằm trên trục Oy, có tọa độ là $(0,\pm c)$.
  Tọa độ tiêu điểm là $(0,\pm 5\sqrt{3})$.

### Câu 31
- **1. Đáp án đúng:** **C** ($\frac{\sqrt{41}}\{5\}$)
- **2. Dịch đề Việt chuẩn:** Tâm sai của hypebol $\frac{y^{2}}\{100\} - \frac{x^{2}}\{64\} = 1$ là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  Dạng chuẩn của Hyperbol là $\frac{y^{2}}\{a^{2}\} - \frac{x^{2}}\{b^{2}\} = 1$.
  $a^{2} = 100 \Rightarrow a = 10$.
  $b^{2} = 64 \Rightarrow b = 8$.
  Mối quan hệ giữa $a,b,c: c^{2} = a^{2} + b^{2}$.
  $c^{2} = 100 + 64 = 164 \Rightarrow c = \sqrt{164} = \sqrt{4}.41 = 2\sqrt{41}$.
  Tâm sai $e = \frac{c}{a}$.
  $e = \frac{2\sqrt{41}}\{10\}$.

### Câu 32
- **1. Đáp án đúng:** **C** ($(3,0)$)
- **2. Dịch đề Việt chuẩn:** Biết vector $a= (7,-10), b = (2,-5)$, thì $a- 2b$ bằng
- **3. Công thức & Tham chiếu:** Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)
- **4. Hướng dẫn giải chi tiết:**
  $2b= 2(2,-5) = (2 \times 2,2 \times (-5)) = (4,-10)$.
  $a- 2b= (7,-10) - (4,-10)$.
  $= (7 - 4,-10 - (-10)) = (3,0)$.

### Câu 33
- **1. Đáp án đúng:** **A** ($-25$)
- **2. Dịch đề Việt chuẩn:** Biết vector $u= (x,15), v = (5,-3)$, nếu $u//v$, thì giá trị của $x$ là
- **3. Công thức & Tham chiếu:** Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)
- **4. Hướng dẫn giải chi tiết:**
  Hai vector song song (hoặc cùng phương) khi tọa độ của chúng tỷ lệ với nhau.
  $\frac{x}{5} = \frac{15}{-3} = -5$.
  $\Rightarrow x = -5 \times 5 = -25$.

### Câu 34
- **1. Đáp án đúng:** **B** ($4$)
- **2. Dịch đề Việt chuẩn:** Phần ảo của số phức $z = \frac{10+5i}{2-i}$ là
- **3. Công thức & Tham chiếu:** Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)
- **4. Hướng dẫn giải chi tiết:**
  Để tìm phần ảo, ta nhân cả tử và mẫu với liên hợp của mẫu.
  Liên hợp của $2 - i$ là $2 + i$.
  $z = \frac{(10+5i)(2+i)}{(2-i)(2+i)}$.
  Mẫu số: $(2 - i)(2 + i) = 2^\{2\} - i^{2} = 4 - (-1) = 4 + 1 = 5$.
  Tử số: $(10 + 5i)(2 + i) = 10(2) + 10(i) + 5i(2) + 5i(i)$.
  $= 20 + 10i + 10i + 5i^{2} = 20 + 20i - 5 = 15 + 20i$.
  $z = \frac{15+20i}{5} = \frac{15}{5} + \frac{20i}{5} = 3 + 4i$.
  Phần ảo của $z$ là $4$.

### Câu 35
- **1. Đáp án đúng:** **B** ($13$)
- **2. Dịch đề Việt chuẩn:** Biết số phức $z_{1} = 6 + 8i, z_{2} = -1 + 4i$, thì $|z_{1} + z_{2}|$ bằng
- **3. Công thức & Tham chiếu:** Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)
- **4. Hướng dẫn giải chi tiết:**
  Tính tổng $z_{1} + z_{2}: z_{1} + z_{2} = (6 + 8i) + (-1 + 4i) = (6 - 1) + (8 + 4)i = 5 + 12i$.
  Tính môđun của $z_{1} + z_{2}: |a + bi| = \sqrt{a}^\{2\} + b^{2}$.
  $|z_{1} + z_{2}| = |5 + 12i| = \sqrt{5}^\{2\} + 12^\{2\} = \sqrt{25} + 144 = \sqrt{169} = 13$.

### Câu 36
- **1. Đáp án đúng:** **D** ($(x - 1)^\{2\} + (y - 2)^\{2\} + (z - 1)^\{2\} = 36$)
- **2. Dịch đề Việt chuẩn:** Trong hệ tọa độ Descartes không gian Oxyz, cho hai điểm $M(3;-2;5), N(-1;6;-3)$. Phương trình của mặt cầu có đường kính $MN$ là
- **3. Công thức & Tham chiếu:** Bài 16–18 (Ngày 14–15) · Sổ tay 02 (CT #96–#112)
- **4. Hướng dẫn giải chi tiết:**
  Tâm $I$ của mặt cầu là trung điểm của đoạn thẳng $MN$.
  $I = (\frac{x_{M}+x_{N}}\{2\}$, $\frac{y_{M}+y_{N}}\{2\},\frac{z_{M}+z_{N}}\{2\})$.
  $I = (\frac{3+(-1)}{2}, \frac{-2+6}{2},\frac{5+(-3)}{2}) = (\frac{2}{2},\frac{4}{2},\frac{2}{2}) = (1,2,1)$.
  Bán kính $R$ của mặt cầu bằng một nửa chiều dài đường kính $MN$.
  Chiều dài đường kính $MN = \sqrt{-1 - 3}^\{2\} + (6 - (-2))^\{2\} + (-3 - 5)^\{2\}$.
  $MN = \sqrt{-4}^\{2\} + (8)^\{2\} + (-8)^\{2\} = \sqrt{16} + 64 + 64 = \sqrt{144} = 12$.
  Bán kính $R = \frac{MN}{2} = \frac{12}{2} = 6$.
  Phương trình mặt cầu có tâm $(x_{0},y_{0}, z_{0})$ và bán kính $R$ là $(x - x_{0})^\{2\} + (y - y_{0})^\{2\} + (z -$
  $z_{0})^\{2\} = R^{2}$.
  $(x - 1)^\{2\} + (y - 2)^\{2\} + (z - 1)^\{2\} = 6^\{2\} = 36$.

### Câu 37
- **1. Đáp án đúng:** **B** ($(10,-15,0)$)
- **2. Dịch đề Việt chuẩn:** Biết $A(10,0,0)$ và $B(0,15,0)$, thì một vector chỉ phương của đường thẳng $AB$ có thể là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  Vector chỉ phương của đường thẳng $AB$ là bất kỳ vector nào cùng phương với vector $AB$
  hoặc vector $BA$.
  $AB = (x_{B} - x_{A},y_{B} - y_{A}, z_{B} - z_{A})$.
  $AB = (0 - 10,15 - 0,0 - 0) = (-10,15,0)$.
  $BA = -AB = (10,-15,0)$.
  Ta có thể chia các tọa độ cho một số để đơn giản hóa.
  Ví dụ, nếu chia cho $-5$ ta được $(2,-3,0)$, nếu chia cho $5$ ta được $(-2,3,0)$.
  Kiểm tra các lựa chọn:
  $- A. (10,15,0) -$ không cùng phương.
  $- B. (10,-15,0) -$ cùng phương.
  $- C. (-10,-15,0) -$ không cùng phương
  $- D. (0,0,0) -$ không phải vector chỉ phương.

### Câu 38
- **1. Đáp án đúng:** **D** ($60^\{∘\}$)
- **2. Dịch đề Việt chuẩn:** Biết hình chóp S.ABC có $AB = a$. Biết $SA$ vuông góc với mặt phẳng $(ABC)$ và $SA = a\sqrt{3}$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ là
- **3. Công thức & Tham chiếu:** Bài 12–15 (Ngày 11–13) · Sổ tay 02 (CT #66–#95)
- **4. Hướng dẫn giải chi tiết:**
  $SA⟂(ABC)$, nên hình chiếu của $S$ lên mặt phẳng $(ABC)$ là điểm $A$.
  Hình chiếu của đường thẳng $SB$ lên mặt phẳng $(ABC)$ là đoạn thẳng $AB$.
  Góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ là góc giữa $SB$ và hình chiếu của nó $AB$, tức
  là góc ̂SBA.
  Xét tam giác vuông $SAB$ tại $A$ (vì $SA⟂(ABC)$ nên $SA⟂AB)$.
  Ta có $\tan$ (̂SBA) $= \frac{SA}{AB.}$
  $\Rightarrow \tan$ (̂SBA) $= \frac{a\sqrt{3}}\{a\} = \sqrt{3}$.
  $\Rightarrow$ ̂SBA $= 60∘$.

### Câu 39
- **1. Đáp án đúng:** **C** ($\frac{C_{10}^\{3\}}\{C_{20}^\{3\}\}$ (Đây là biểu thức, nếu tính ra thì là $\frac{2}{19})$.)
- **2. Dịch đề Việt chuẩn:** Từ $20$ lá bài được đánh số $1, 2,..., 20$, chọn ngẫu nhiên $3$ lá bài. Xác suất để cả $3$ lá bài được chọn đều là số chẵn là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tổng số lá bài là $20$.
  Số lá bài chẵn từ $1$ đến $20$ là: $\{2, 4,..., 20\}$. Có $20/2 = 10$ lá bài chẵn.
  Số lá bài lẻ từ $1$ đến $20$ là: $\{1, 3,..., 19\}$. Có $10$ lá bài lẻ.
  Tổng số cách chọn $3$ lá bài từ $20$ lá là $C\frac{3}{20} = \frac{20\times 19\times 18}{3\times 2\times 1} = 10 \times 19 \times 6 = 1140$.
  Số cách chọn $3$ lá bài đều là số chẵn từ $10$ lá chẵn là $C\frac{3}{10} = \frac{10\times 9\times 8}{3\times 2\times 1} = 10 \times 3 \times 4 = 120$.
  Xác suất để cả $3$ lá bài được chọn đều là số chẵn là $\frac{C_{10}^\{3\}}\{C_{20}^\{3\}\} = \frac{120}{1140} = \frac{12}{114} = \frac{2}{19}$.

### Câu 40
- **1. Đáp án đúng:** **A** ($1 - \frac{C_{15}^\{5\}+C_{10}^\{1\}C_{15}^\{4\}}\{C_{25}^\{5\}\}$)
- **2. Dịch đề Việt chuẩn:** Một lớp có $10$ nam và $15$ nữ $\sin h$. Chọn ngẫu nhiên $5$ người để lập một ủy ban, xác suất để có ít nhất $2$ nam $\sin h$ là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tổng số học $\sin h: 10 + 15 = 25$.
  Tổng số cách chọn $5$ người từ $25$ người là $C\frac{5}{25}$.
  Sự kiện "ít nhất $2$ nam $\sin h"$ có thể là $2$ nam, $3$ nam, $4$ nam, hoặc $5$ nam.
  Cách dễ hơn là dùng phần bù: P(ít nhất $2 nam) = 1 -$ P(ít hơn $2 nam)$.
  "Ít hơn $2 nam"$ có nghĩa là $0$ nam hoặc $1$ nam.
  $0$ nam (chọn $5$ nữ): $C\frac{0}{10} \times C\frac{5}{15} = 1 \times C\frac{5}{15}$.
  $1$ nam (chọn $1$ nam, $4$ nữ): $C\frac{1}{10} \times C\frac{4}{15}$.
  P(ít hơn $2 nam) = \frac{C_{10}^\{0\}C_{15}^\{5\}+C_{10}^\{1\}C_{15}^\{4\}}\{C_{25}^\{5\}\}$.
  P(ít nhất $2 nam) = 1 - \frac{C_{15}^\{5\}+C_{10}^\{1\}C_{15}^\{4\}}\{C_{25}^\{5\}\}$.

### Câu 41
- **1. Đáp án đúng:** **B** ($0.68$)
- **2. Dịch đề Việt chuẩn:** Hai sự kiện độc lập $A$ và $B$ có xác suất lần lượt là $P(A) = 0.6,P(B) = 0.2$, thì xác suất sự kiện $A \cup B$ xảy ra là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Công thức xác suất của hợp hai sự kiện bất kỳ: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
  Vì $A$ và $B$ là hai sự kiện độc lập, nên $P(A \cap B) = P(A) \times P(B)$.
  $P(A \cap B) = 0.6 \times 0.2 = 0.12$.
  $P(A \cup B) = 0.6 + 0.2 - 0.12 = 0.8 - 0.12 = 0.68$.

### Câu 42
- **1. Đáp án đúng:** **A** ($C\frac{9}{10}(0.95)^\{9\}(0.05)^\{1\}$)
- **2. Dịch đề Việt chuẩn:** Một nhà máy sản xuất các bộ phận có tỷ lệ đạt chất lượng là $0.95$. Từ các bộ phận do nhà máy này sản xuất, chọn ngẫu nhiên $10$ bộ phận, xác suất để có đúng $9$ bộ phận đạt chất lượng có biểu thức là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Đây là bài toán phân phối nhị thức.
  Số lần thử $n = 10$.
  Xác suất thành công (sản phẩm đạt chất lượng) $p = 0.95$.
  Xác suất thất bại (sản phẩm không đạt) $q = 1 - p = 1 - 0.95 = 0.05$.
  Ta muốn tìm xác suất để có đúng $k = 9$ bộ phận đạt chất lượng.
  Công thức phân phối nhị thức: $P(X = k) = C\frac{k}{n}p^{k}q^{n-k}$.
  $P(X = 9) = C\frac{9}{10}(0.95)^\{9\}(0.05)^\{10-9\} = C\frac{9}{10}(0.95)^\{9\}(0.05)^\{1\}$.

### Câu 43
- **1. Đáp án đúng:** **B** ($5.2$)
- **2. Dịch đề Việt chuẩn:** Phương sai của một tập dữ liệu $7,8,10,12,13$ là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Bước $1$: Tính giá trị trung bình của tập dữ liệu. $x = \frac{7+8+10+12+13}{5} = \frac{50}{5} = 10$.
  Bước $2$: Tính bình phương độ lệch của từng giá trị so với trung bình.
  $(7 - 10)^\{2\} = (-3)^\{2\} = 9$.
  $(8 - 10)^\{2\} = (-2)^\{2\} = 4$.
  $(10 - 10)^\{2\} = 0^\{2\} = 0$.
  $(12 - 10)^\{2\} = 2^\{2\} = 4$.
  $(13 - 10)^\{2\} = 3^\{2\} = 9$.
  Bước $3$: Tính tổng các bình phương độ lệch. $9 + 4 + 0 + 4 + 9 = 26$.
  Bước $4$: Tính phương sai.
  $-$ Nếu là phương sai quần thể, chia cho $N$.
  $-$ Nếu là phương sai mẫu, chia cho $N - 1$.
  Thường trong thống kê cơ bản, nếu không nói rõ là mẫu, ta tính phương sai quần thể.
  $\sigma ^\{2\} = \frac{∑(x_{i}-x)^\{2\}}\{N\} = \frac{26}{5} = 5.2$.

### Câu 44
- **1. Đáp án đúng:** **A** ($85$)
- **2. Dịch đề Việt chuẩn:** Trong một kỳ thi, điểm của $10$ học $\sin h$ như sau: $65,70,75,80,85,85,85,90,90,100$. Trung vị của tập dữ liệu này là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tập dữ liệu đã được sắp xếp theo thứ tự tăng dần.
  Số lượng phần tử $n = 10$.
  Vì $n$ là số chẵn, trung vị là trung bình cộng của hai giá trị ở giữa, đó là giá trị thứ $\frac{n}{2}$ và giá trị
  thứ $\frac{n}{2} + 1$.
  Giá trị thứ $\frac{10}{2} = 5$ là $85$.
  Giá trị thứ $\frac{10}{2} + 1 = 6$ là $85$.
  Trung vị $= \frac{85+85}{2} = 85$.

### Câu 45
- **1. Đáp án đúng:** **C** ($40$)
- **2. Dịch đề Việt chuẩn:** Trong một kỳ thi, biểu đồ tần suất phân bố điểm của $100$ học $\sin h$ như sau: Phân đoạn điểm $[50,60) [60,70) [70,80) [80,90) [90,100]$ Tần suất $0.1 0.2 0.4 0.2 0.1$ Số lượng học $\sin h$ có điểm trong khoảng $[70,80)$ là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tổng số học $\sin h$ là $100$.
  Tần suất của khoảng $[70,80)$ là $0.4$.
  Số lượng học $\sin h$ có điểm trong khoảng $[70,80) =$ Tần suất $\times$ Tổng số học $\sin h$.
  Số lượng học $\sin h = 0.4 \times 100 = 40$.

### Câu 46
- **1. Đáp án đúng:** **B** (大部分学生的身高在$160cm$到$170cm$之间)
- **2. Dịch đề Việt chuẩn:** Nếu một lớp có $40$ học $\sin h$, chiều cao trung bình là $165cm$, độ lệch chuẩn là $5cm$, thì tuyên bố hợp lý nhất là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Đây là một câu hỏi liên quan đến quy tắc chuẩn của phân bố dữ liệu (đặc biệt là phân bố
  chuẩn hoặc quy tắc $68-95-99.7)$.
  Trung bình $\mu = 165cm$. Độ lệch chuẩn $\sigma = 5cm$.
  Khoảng $(\mu - \sigma,\mu + \sigma) = (165 - 5,165 + 5) = (160,170)cm$.
  Theo quy tắc $68-95-99.7$, khoảng $160cm$ đến $170cm$ (tức là $\mu \pm \sigma)$ chứa khoảng $68\%$ dữ
  liệu (nếu dữ liệu phân bố chuẩn).
  $- A$. "Tất cả học $\sin h$ đều có chiều cao trong khoảng $160cm$ đến $170cm"$: Sai, chỉ khoảng $68\%$
  (phần lớn).
  $- B$. "Phần lớn học $\sin h$ có chiều cao trong khoảng $160cm$ đến $170cm"$: Hợp lý nhất, vì $68\%$
  thường được coi là "phần lớn".
  $- C$. "Ít nhất một nửa số học $\sin h$ có chiều cao trên $165cm"$: Chưa hợp lý, vì $165cm$ là trung
  bình, nếu phân bố đối xứng, khoảng $50\%$ học $\sin h$ có chiều cao trên $165cm$. "Ít nhất một
  nửa" là một tuyên bố có thểđúng. Tuy nhiên, nếu phân phối bị lệch, có thểít hơn hoặc nhiều
  hơn một nửa.
  $- D$. "Số học $\sin h$ có chiều cao $165cm$ là nhiều nhất": Chưa hợp lý, trong một phân phối chuẩn,
  giá trị trung bình $(165cm)$ cũng là mode và median. Điều này có nghĩa là xung quanh $165cm$
  sẽ có mật độ học $\sin h$ cao nhất. Tuy nhiên, với dữ liệu liên tục như chiều cao, việc nói là
  nhiều nhất thường không chính xác, vì rất ít khi có ai đó có chiều cao chính xác là
  $165.000...cm$. Thay vào đó, chúng ta thường nói rằng khoảng chiều cao gần $165cm$ có mật
  độ học $\sin h$ cao nhất. Tuyên bố này có thể gây hiểu lầm.

### Câu 47
- **1. Đáp án đúng:** **C** ($80$)
- **2. Dịch đề Việt chuẩn:** Bảng phân bố tần suất điểm thi cuối kỳ môn Toán của học $\sin h$ một lớp như sau: Điểm $60 70 80 90 100$ Số lượng người $2 5 8 7 2$ Trung vị của điểm thi Toán của lớp này là
- **3. Công thức & Tham chiếu:** Sổ tay 02 — Tổng hợp Mục 2.1–2.8 (CT #1–#125)
- **4. Hướng dẫn giải chi tiết:**
  Tổng số học $\sin h = 2 + 5 + 8 + 7 + 2 = 24$ học $\sin h$.
  Vì tổng số học $\sin h$ là số chẵn $(24)$, trung vị sẽ là trung bình cộng của hai giá trị ở vị trí $\frac{n}{2}$ và
  $\frac{n}{2} + 1$.
  Vị trí trung vị: $\frac{n}{2} = \frac{24}{2} = 12$.
  $\Rightarrow \frac{n}{2} + 1 = 12 + 1 = 13$.
  Chúng ta cần tìm điểm của học $\sin h$ thứ $12$ và thứ $13$.
  Có $2$ học $\sin h$ đạt $60$ điểm.
  Có $2 + 5 = 7$ học $\sin h$ đạt $70$ điểm trở xuống.
  Có $7 + 8 = 15$ học $\sin h$ đạt $80$ điểm trở xuống.
  Điều này có nghĩa là học $\sin h$ thứ $8$ đến thứ $15$ đều đạt $80$ điểm. Do đó, học $\sin h$ thứ $12$ và
  thứ $13$ đều đạt $80$ điểm.
  Trung vị $=$ \frac{Điểmcủahọc $\sin$ hthứ12+Điểmcủahọc $\sin$ hthứ13}{2} $= \frac{80+80}{2} = 80$.

### Câu 48
- **1. Đáp án đúng:** **B** ($5\%$)
- **2. Dịch đề Việt chuẩn:** Khi tiến hành kiểm định giả thuyết, nếu mức ý nghĩa $\alpha = 0.05$, thì xác suất mắc lỗi loại $I$ là
- **3. Công thức & Tham chiếu:** Bài 19–20 (Ngày 16–17) · Sổ tay 02 (CT #113–#125)
- **4. Hướng dẫn giải chi tiết:**
  Trong kiểm định giả thuyết, mức ý nghĩa $\alpha$ là xác suất bác bỏ giả thuyết null khi giả thuyết
  null đúng (tức là xác suất mắc lỗi loại $I)$.
  Đề bài cho mức ý nghĩa $\alpha = 0.05$. Do đó, xác suất mắc lỗi loại $I$ là $0.05$.
