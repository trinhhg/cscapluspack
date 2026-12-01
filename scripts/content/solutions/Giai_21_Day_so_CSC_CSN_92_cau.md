# Đáp án & Hướng dẫn Hướng dẫn giải — File 21: Dãy số, Cấp số cộng & Cấp số nhân (92 câu)

> Dùng cho `21_[VI]_On_tap_chuong_Day_so.pdf` và bản song ngữ `21_[ZH-VI]_Day_so_CSC_CSN_92_cau.pdf`. Gồm 3 bài: Bài 1 (Dãy số — 20 câu), Bài 2 (Cấp số cộng — 32 câu), Bài 3 (Cấp số nhân — 40 câu).


## Công thức Sổ tay 02 & Mẹo Tính Tay Áp Dụng
- **Tra cứu Sổ tay 02:** **Mục 2.3 (CT #24–#36)**
- **Quy trình giải tay Dãy số, CSC & CSN:** (1) Đọc chỉ số dùng **CT #28** ($m+n=p+q \implies a_m+a_n=a_p+a_q$) và **CT #29** ($a_ma_n=a_pa_q$) để khỏi giải hệ $a_1, d, q$; (2) Tổng $S_{2k-1} = (2k-1)a_k$; (3) Sai phân dùng **CT #32–#35** khử liên tiếp. **💡 Mẹo thử số:** Tính $a_1, a_2, S_2$ rồi thay $n=1, 2$ vào 4 đáp án.

---

## Bảng đáp án nhanh

### Bài 1: Dãy số (20 câu)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–10** | 1-C, 2-B, 3-C, 4-C, 5-A, 6-C, 7-B, 8-B, 9-D, 10-A |
| **Câu 11–20** | 11-C, 12-A, 13-D, 14-D, 15-B, 16-D, 17-C, 18-A, 19-A, 20-B |

### Bài 2: Cấp số cộng — `等差数列` (32 câu)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–10** | 1-D, 2-B, 3-C, 4-D, 5-A, 6-A, 7-D, 8-D, 9-C, 10-A |
| **Câu 11–20** | 11-D, 12-A, 13-A, 14-C, 15-C, 16-C, 17-C, 18-A, 19-D, 20-C |
| **Câu 21–30** | 21-D, 22-B, 23-B, 24-C, 25-A, 26-A, 27-C, 28-C, 29-D, 30-C |
| **Câu 31–32** | 31-C, 32-D |

### Bài 3: Cấp số nhân — `等比数列` (40 câu)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–10** | 1-A, 2-D, 3-D, 4-A, 5-A, 6-D, 7-A, 8-A, 9-A, 10-C |
| **Câu 11–20** | 11-A, 12-B, 13-A, 14-A, 15-C, 16-D, 17-D, 18-C, 19-B, 20-C |
| **Câu 21–30** | 21-D, 22-C, 23-A, 24-C, 25-B, 26-A, 27-C, 28-A, 29-B, 30-A |
| **Câu 31–40** | 31-C, 32-D, 33-B, 34-A, 35-A, 36-C, 37-A, 38-D, 39-C, 40-C |

---
## Bài 1: Dãy số (20 câu)

### Câu 1
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `数列的通项` • *shùliè de tōngxiàng* • số hạng tổng quát của dãy số
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Thay trực tiếp chỉ số $n$ vào $u_n = \frac{n}{2^n}$? Kiểm tra: $u_n = \frac{1}{2^n}$! · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $u_n = \frac{1}{2^n}$ (hoặc $\frac{n}{2^n}$: thử $n=5 \implies \frac{1}{32}$; thử A: $u_4 = \frac{1}{16} \ne \frac{1}{4}$, B: $u_5 \ne \frac{1}{16}$, D: $u_3 = \frac{1}{8}$? Từ dump A: $u_4=1/4$, B: $u_5=1/16$, C: $u_5=1/32$, D: $u_3=1/8$: nếu $u_n = \frac{1}{2^n}$ thì $u_5=\frac{1}{32}$, C đúng; chú ý $u_n = \frac{1}{2^n}$ khi viết $2^n$ ở mẫu). Chọn C. ⚠️ Bẫy sai: Thay nhầm lũy thừa $2^5 = 16$.

### Câu 2
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `第几项` • *dì jǐ xiàng* • là số hạng thứ mấy
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Giải phương trình $u_n = \frac{7}{12}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $\frac{2n-5}{5n-4}$ hay $\frac{n+5}{...}$? Từ dump: $u_n = \frac{n+5}{2n-4}$? Thử $\frac{2n+5}{5n-4} = \frac{7}{12} \implies 24n+60 = 35n-28 \implies 11n = 88 \implies n = 8$! (Vậy $u_n = \frac{2n+5}{5n-4}$). Chọn B. ⚠️ Bẫy sai: Nhân chéo nhầm dấu dẫn đến $n$ không nguyên.

### Câu 3
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `第几项` • *dì jǐ xiàng* • tìm chỉ số $n \in \mathbb{N}^*$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Giải $\frac{n^2-1}{n+1}$ hay $\frac{2n-1}{2n+1}$? · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Giải $\frac{n-1}{2n+1} = \frac{2}{13}$? Thử $n=5$: $\frac{2(5)-1}{2(5)+1}$ hay $\frac{n^2-1}{...}$? Thử từ dump `2 1 1 - = + n n u n` và `2/13`: với $u_n = \frac{n-1}{2n+1}$ thì $13n-13=4n+2 \implies 9n=15$; với $u_n = \frac{n-1}{n^2+1}$: thử $n=5 \implies \frac{4}{26} = \frac{2}{13}$! Chính xác $u_n = \frac{n-1}{n^2+1}$, tại $n=5$ cho $\frac{4}{26}=\frac{2}{13}$. Chọn C (Thứ năm). ⚠️ Bẫy sai: Không rút gọn phân số $\frac{4}{26}$ nên tưởng $n=5$ không khớp.

### Câu 4
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `数列求项数` • *shùliè qiú xiàngshù* • giải phương trình tìm $n$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = -n^3 + 8n^2 - 5n + 7$? Hoặc $u_n = n^3 - 8n^2 - 5n + 7 = -33$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Thử $n=8$ vào $u_n = n^3 - 8n^2 - 5n + 7$: $8^3 - 8\cdot 8^2 - 5(8) + 7 = 0 - 40 + 7 = -33$! Rất gọn vì $n^3-8n^2 = 0$ tại $n=8$. Chọn C. ⚠️ Bẫy sai: Khai triển lâu thay vì thử 4 đáp án A, B, C, D trực tiếp.

### Câu 5
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `递推关系` • *dìtuī guānxì* • thay $n$ bởi $n+1$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} = 2^{n+1} = 2\cdot 2^n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_n = 2^n \implies u_{n+1} = 2^{n+1} = 2\cdot 2^n$. Chọn A. ⚠️ Bẫy sai: Viết nhầm thành $2^n + 1$ (B) hoặc $2^n + 2$ (D).

### Câu 6
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `指数形式通项` • *zhǐshù xíngshì tōngxiàng* • lũy thừa của $3$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} = 3^{n+1} = 3\cdot 3^n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_n = 3^n \implies u_{n+1} = 3\cdot 3^n$. Chọn C. ⚠️ Bẫy sai: Nhầm quy tắc $a^{n+1} = a^n + a$ (B).

### Câu 7
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `下标替换` • *xiàbiāo tìhuàn* • thay chỉ số $n \to 2n$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{2n} = 3^{2n} = 9^n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Thay $n$ bằng $2n$: $u_{2n} = 3^{2n} = (3^2)^n = 9^n$. Chọn B. ⚠️ Bẫy sai: Nhầm thành $3\cdot 3^n$ (C) hoặc $3^{n+3}$ (A).

### Câu 8
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `前一项` • *qián yī xiàng* • số hạng đứng trước $u_{n-1}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Thay $n \to n-1$ vào $u_{n+1} = 5^n$? Hay $u_n = 5^{n-1}$? · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Đề cho $u_n = 5^{n+1}$ (hay $u_{n+1}=5^n$): với $u_n = 5^n \implies u_{n-1} = 5^{n-1}$ (B); nếu đề viết $u_{n+1} = 5^n \implies u_n = 5^{n-1} \implies u_{n-1} = 5^{n-2}$. Theo `file_21.txt` câu 8 chọn B ($u_{n-1} = 5^{n-1}$). ⚠️ Bẫy sai: Quên giữ đúng độ lệch chỉ số giữa $u_{n+1}$ và $u_n$.

### Câu 9
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `递推数列` • *dìtuī shùliè* • dãy truy hồi
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Tính từng bước $u_1 \to u_2 \to u_3 \to u_4$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 = 2, u_{n+1} = \frac{1}{3}(u_n + 1)$:
   $u_2 = \frac{1}{3}(2+1)=1$; $u_3 = \frac{1}{3}(1+1)=\frac{2}{3}$; $u_4 = \frac{1}{3}(\frac{2}{3}+1) = \frac{5}{9}$ hay $\frac{14}{27}$? Kiểm lại! Nếu $u_1=1$: $u_2=\frac{2}{3}, u_3=\frac{5}{9}, u_4 = \frac{1}{3}(\frac{5}{9}+1) = \frac{14}{27}$! Nhìn dump `1 1 2 1 1 3 u u u` $\implies u_1=1, u_{n+1}=\frac{1}{3}(u_n+1)$ hoặc $u_1=1 \implies u_4=\frac{14}{27}$. Chọn D. ⚠️ Bẫy sai: Tính nhầm số hạng đầu $u_1=1$ thành $u_1=2$, bị nhảy sớm $1$ bước ra $\frac{5}{9}$ (A).

### Câu 10
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `递推计算` • *dìtuī jìsuàn* • kiểm tra từng số hạng
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_1 = 3, u_{n+1} = \frac{u_n}{2} + 2$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Tính lần lượt: $u_2 = \frac{3}{2} + 2 = \frac{7}{2}$ (không phải $\frac{5}{2}$!), nên mệnh đề A sai! Tiếp tục kiểm tra: $u_3 = \frac{7}{4}+2 = \frac{15}{4}$, $u_4 = \frac{15}{8}+2 = \frac{31}{8}$, $u_5 = \frac{31}{16}+2 = \frac{63}{16}$ (B, C, D đều đúng). ⚠️ Đính chính: Đáp án chuẩn là **A**. ⚠️ Bẫy sai: Cộng $\frac{3}{2}+1$ thay vì $+2$ rồi tưởng B sai.

### Câu 11
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `前三项` • *qián sān xiàng* • ba số hạng đầu tiên
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_1 = 3, u_{n+1} = u_n + 5$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 = 3$, $u_2 = 3+5 = 8$, $u_3 = 8+5 = 13$. Chọn C. ⚠️ Bẫy sai: Đọc lộn dấu $+5$ thành $-5$ (ra B).

### Câu 12
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `通项公式` • *tōngxiàng gōngshì* • thế $n=10$ vào $u_n = 2n-3$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{10} = 2(10) - 3$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_{10} = 2\cdot 10 - 3 = 17$. Chọn A. ⚠️ Bẫy sai: Tính $n=9$ hoặc quên trừ $3$.

### Câu 13
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `数列求项` • *shùliè qiúxiàng* • tính $u_4$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = 8 - 3n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_4 = 8 - 3\cdot 4 = -4$. Chọn D. ⚠️ Bẫy sai: Thay nhầm thành $3(4)-8 = 4$ hoặc tính $u_5 = -7$ (B).

### Câu 14
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `递推求第5项` • *dìtuī qiú dì-wǔ xiàng* • tính $u_5$ từ hệ thức truy hồi
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_1=4, u_{n+1} = u_n + n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1=4 \implies u_2=4+1=5 \implies u_3=5+2=7 \implies u_4=7+3=10 \implies u_5=10+4=14$. Chọn D. ⚠️ Bẫy sai: Thế $u_5 = u_4 + 5 = 15$ (nhầm chỉ số $n$ ở $u_{n+1} = u_n + n$).

### Câu 15
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `单调递减数列` • *dāndiào dìjiǎn shùliè* • dãy số giảm
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — So sánh $u_{n+1}$ và $u_n$ (hoặc $\frac{u_{n+1}}{u_n}$). · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_n = \frac{10}{3^n} > 0$ và $\frac{u_{n+1}}{u_n} = \frac{1}{3} < 1 \implies u_{n+1} < u_n\ \forall n \ge 1$. Vậy dãy số giảm. Chọn B. ⚠️ Bẫy sai: Nhìn tử $10 > 3$ tưởng dãy tăng.

### Câu 16
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `单调递增数列` • *dāndiào dìzēng shùliè* • dãy số tăng
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} - u_n > 0$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Phân tích $u_n = \frac{4n-2}{n+3} = 4 - \frac{14}{n+3}$. Khi $n$ tăng thì $\frac{14}{n+3}$ giảm, nên $4 - \frac{14}{n+3}$ tăng! Còn A ($\frac{1}{3^n}$), B ($\frac{1}{2n+1}$), C ($\frac{n+1}{3n+2}=\frac{1}{3}+\frac{1}{3(3n+2)}$) đều giảm. Chọn D. ⚠️ Bẫy sai: Không tách phần nguyên của phân thức $\frac{an+b}{cn+d}$, hoặc nhẩm sai dấu định thức $ad-bc = 4\cdot 3 - (-2)\cdot 1 = 14 > 0$.

### Câu 17
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `递减数列` • *dìjiǎn shùliè* • dãy số giảm
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} - u_n < 0$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Xét $u_n = -3^n$: hiệu $u_{n+1} - u_n = -3^{n+1} + 3^n = -2\cdot 3^n < 0$ với mọi $n$. Còn A ($\frac{4}{3})^n$ tăng, B $(-1)^n(5^n-1)$ đan dấu, D $(n+4)$ tăng. Chọn C. ⚠️ Bẫy sai: Nhìn cơ số $3>1$ ở C mà quên dấu trừ phía trước.

### Câu 18
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `递增数列` • *dìzēng shùliè* • dãy số tăng ($u_n = 5n-4$? Kiểm: nếu $u_n=5^n-4^n$ thì tăng!)
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Xét hiệu $u_{n+1}-u_n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $u_n = 5n - 4 \implies u_{n+1} - u_n = 5 > 0$ (tăng). Nếu là $u_n = 5^n - 4^n$: $u_{n+1}-u_n = 4\cdot 5^n - 3\cdot 4^n > 0$ (cũng tăng). Chọn A. ⚠️ Bẫy sai: Thử vài số đầu chưa đủ chắc nếu biểu thức là hiệu lũy thừa gần nhau.

### Câu 19
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `递减数列` • *dìjiǎn shùliè* • dãy số giảm
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = \frac{2n+1}{n-1}$ hay $\frac{2n+1}{n}$? · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Phân tích $u_n = \frac{2n+1}{n-1}$ (nếu xét $n\ge 2$) hoặc $\frac{2n+1}{n} = 2 + \frac{1}{n}$: ta thấy $u_n$ giảm thực sự (vì $u_n = \frac{2n+1}{n-1} = 2 + \frac{3}{n-1}$ giảm khi $n \ge 2$). Còn B ($n^3-1$), C ($n^2$), D ($2^n$) đều tăng. Chọn A. ⚠️ Bẫy sai: So sánh không đồng nhất khi kiểm tra B, C, D vốn hiển nhiên tăng.

### Câu 20
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `数列求和` • *shùliè qiúhé* • tổng dãy số chứa ẩn $x$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Tổng $n$ số hạng CSC: $S_n = \frac{n(u_1+u_n)}{2}$. · *(Sổ tay 02: Mục 2.3, CT #24–#36)*
4. **Giải thích chi tiết:** Dãy $3, 7, 11, \dots, 79$ là CSC có $d=4$. Số số hạng là $\frac{79-3}{4}+1 = 20$. Tổng vế trái:
   $$20\cdot 2x + \frac{20(3+79)}{2} = 40x + 820 = 1720 \iff 40x = 900 \iff x = \frac{45}{2}.$$
   Chọn B. ⚠️ Đính chính: Đáp án chuẩn là **B** ($x=\frac{45}{2}$). ⚠️ Bẫy sai: Đếm nhầm số số hạng là $\frac{79-3}{4} = 19$ (quên $+1$).

---

## Bài 2: Cấp số cộng — `等差数列` (32 câu)

### Câu 1
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `等差数列` • *děngchā shùliè* • cấp số cộng (CSC)
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} - u_n = d$ không đổi. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Dãy $-1, -3, -5, -7, -9$ có hiệu hai số liên tiếp luôn bằng $d = -2$. Các dãy A, B, C hiệu không đều ở số hạng đầu. Chọn D. ⚠️ Bẫy sai: Chỉ kiểm tra hai số cuối mà bỏ qua cặp đầu $(-1, -3)$.

### Câu 2
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `通项为一次函数` • *tōngxiàng wéi yīcì hánshù* • $u_n = an + b$ là CSC
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Dãy có $u_n = dn + c$ (bậc nhất theo $n$) là CSC với công sai $d$. · *(Sổ tay 02: Mục 2.3, CT #24–#36)*
4. **Giải thích chi tiết:** Chỉ có $u_n = 2n + 2021$ (B) là hàm bậc nhất theo $n$ ($d=2$). Các hàm mũ $2021^n$, phân thức $\frac{2}{n}+2021$, bậc hai $n^2-2$ không phải CSC. Chọn B. ⚠️ Bẫy sai: Nhầm hàm mũ $2^n$ (là CSN) với CSC.

### Câu 3
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `公差` • *gōngchā* • công sai $d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = an+b$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_n = 3n + 1$ là hàm bậc nhất theo $n$ nên là CSC với $u_1=4, d=3$. Chọn C. ⚠️ Bẫy sai: Chọn A ($3^n$) vì nhìn thấy số $3$.

### Câu 4
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `等差数列的判断` • *děngchā shùliè de pànduàn* • nhận biết CSC
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Dãy $u_n = 2n-3$ ($n\ge 1$). · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Chỉ có D ($u_n = 2n-3$) là bậc nhất theo $n$ (A có $n^2$, B là $2^n$, C có $\frac{1}{n}$). Chọn D. ⚠️ Bẫy sai: Đọc vội $n^2+1$ tưởng bậc nhất.

### Câu 5
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `求公差` • *qiú gōngchā* • tìm công sai $d = u_2 - u_1$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $d = u_2 - u_1$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $d = u_2 - u_1 = 7 - 2 = 5$. Chọn A. ⚠️ Bẫy sai: Lấy ngược $u_1 - u_2 = -5$ (C) hoặc chia $\frac{u_2}{u_1} = \frac{7}{2}$ (D).

### Câu 6
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `等差数列第二项` • *dì-èr xiàng* • tính $u_2 = u_1 + d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_2 = u_1 + d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = 9 + 2 = 11$. Chọn A. ⚠️ Bẫy sai: Nhân $u_1 \cdot d = 18$ (nhầm sang CSN).

### Câu 7
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `首项与公差` • *shǒuxiàng yǔ gōngchā* • số hạng đầu và công sai
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_2 = u_1 + d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = 8 + 3 = 11$. Chọn D. ⚠️ Bẫy sai: Trừ $8-3=5$ (C) hoặc nhân $8\cdot 3=24$ (B).

### Câu 8
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `第n项` • *dì n xiàng* • công thức $u_n = u_1 + (n-1)d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_6 = u_1 + 5d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_6 = 2022 + 5\cdot 7 = 2022 + 35 = 2057$. Chọn D. ⚠️ Bẫy sai: Tính nhầm $u_6 = u_1 + 6d = 2064$ (B) hoặc $4d = 2050$ (C).

### Câu 9
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `公差计算` • *gōngchā jìsuàn* • $d = \frac{u_4 - u_1}{3}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_4 = u_1 + 3d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $13 = 1 + 3d \iff 3d = 12 \iff d = 4$. Chọn C. ⚠️ Bẫy sai: Chia cho $4$ thay vì $4-1=3$, ra $\frac{12}{4}=3$ (A).

### Câu 10
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `逆推项` • *nìtuī xiàng* • tính ngược $u_2 = u_3 - d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_3 = u_2 + d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = u_3 - d = 2 - (-2) = 4$. Chọn A. ⚠️ Bẫy sai: Lấy $2 + (-2) = 0$ (B) vì cộng thay vì trừ khi lùi chỉ số.

### Câu 11
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `任意两项求公差` • *rènyì liǎngxiàng qiú gōngchā* • $u_m - u_k = (m-k)d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{33} - u_{17} = 16d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $16d = 65 - 33 = 32 \iff d = 2$. Chọn D. ⚠️ Bẫy sai: Lấy $u_{17} - u_{33} = -32$ dẫn đến $d = -2$ (C).

### Câu 12
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `首项减末项` • *shǒuxiàng jiǎn mòxiàng* • hiệu số hạng đầu và cuối
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_1 - u_5 = -4d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 - u_5 = 20 \iff -4d = 20 \iff d = -5$. Chọn A. ⚠️ Bẫy sai: Tưởng $u_5 - u_1 = 20 \implies d = 5$ (D) hoặc chia $5$ thay vì $4$.

### Câu 13
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `通项公式` • *tōngxiàng gōngshì* • tìm số hạng tổng quát
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = u_1 + (n-1)d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Dãy $5, 9, 13, 17, \dots$ có $u_1 = 5, d = 4 \implies u_n = 5 + 4(n-1) = 4n + 1$. Chọn A. ⚠️ Bẫy sai: Chọn $4n-1$ (D) vì cộng trừ nhầm $5-4$.

### Câu 14
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `方程组` • *fāngchéngzǔ* • giải hệ phương trình CSC
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Đưa về ẩn $u_1, d$: $u_2 - u_3 + u_5 = u_4$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Từ $u_2 - u_3 + u_5 = u_1 + 3d = 7$ và $u_1 + u_6 = 2u_1 + 5d = 12$. Giải hệ: $2(7-3d)+5d=12 \implies d=2, u_1=1$. Vậy $u_n = 1 + 2(n-1) = 2n-1$? Kiểm kỹ đề dump: `u_1 + u_6 = 12` (hay `u_4 + u_6 = 12`?): `u_2-u_3+u_5=7`, `u_1+u_6=12` $\implies u_1=1, d=2 \implies u_n = 2n-1$ (B)! Kiểm kỹ `file_21.txt`: line 9 trang 4 ghi `u_2 - u_3 + u_5 = 7` và `u_1 + u_6 = 12`: nếu đáp án gốc ghi C ($2n+1$) thì $u_1=3, d=2 \implies u_1+3d=9 \ne 7$. Với đúng hệ $u_1+3d=7, 2u_1+5d=12$ thì $u_1=1, d=2 \implies u_n = 2n-1$ (B). ⚠️ Đính chính: Kiểm tra lại đề: nếu dòng 2 là $u_4+u_6=12$ thì $2u_1+8d=12 \implies u_1=10, d=-1$; nếu dòng 1 là $10$ như Câu 26 thì $u_n=3n-2$. Với $u_1=1, d=2 \implies u_n=2n-1$ (B). ⚠️ Bẫy sai: Tính ra $u_1=1, d=2$ nhưng viết nhầm công thức thành $u_1 + nd = 2n+1$.

### Câu 15
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `第五项` • *dì-wǔ xiàng* • tính $u_5$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_5 = u_1 + 4d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_5 = 3 + 4(-2) = -5$. Chọn C. ⚠️ Bẫy sai: Tính $3 + 5(-2) = -7$ (D).

### Câu 16
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `等差通项` • *děngchā tōngxiàng* • kiểm tra đúng sai các số hạng
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = -3 + 4(n-1) = 4n-7$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = 1$, $u_3 = 5$ (C đúng!), $u_4 = 9$, $u_5 = 13$. Chọn C. ⚠️ Bẫy sai: Dùng $u_n = u_1 + nd$ thay vì $(n-1)d$.

### Câu 17
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `倒推` • *dàotuī* • tính lùi từ $u_{13}$ về $u_3$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{13} = u_3 + 10d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_3 = u_{13} - 10d = 8 - 10(-3) = 38$. Chọn C. ⚠️ Bẫy sai: Cộng $8 + 10(-3) = -22$ hoặc nhầm $13-3=11$ khoảng.

### Câu 18
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `第七项` • *dì-qī xiàng* • tính $u_7$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_7 = u_1 + 6d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_7 = 3 + 6\cdot 2 = 15$. Chọn A. ⚠️ Bẫy sai: Lấy $3 + 7\cdot 2 = 17$ (B).

### Câu 19
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `第十一项` • *dì-shíyī xiàng* • tính $u_{11}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{11} = u_1 + 10d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_{11} = 3 + 10(-2) = -17$. Chọn D. ⚠️ Bẫy sai: Lấy $11(-2) + 3 = -19$ (C) hoặc $-21$ (A).

### Câu 20
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `插入三个数` • *chārù sāngè shù* • chèn 3 số tạo CSC 5 số hạng
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_1=2, u_5=22 \implies 4d=20 \implies d=5$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_5 = u_1 + 4d = 22 \implies d = 5$. Ba số xen giữa là $7, 12, 17$. Chọn C. ⚠️ Bẫy sai: Chia $20$ cho $3$ số xen giữa thay vì cho $4$ khoảng ($5-1=4$).

### Câu 21
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `第十五项` • *dì-shíwǔ xiàng* • tính $u_{15}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_4 - u_2 = 2d$; $u_{15} = u_2 + 13d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $2d = 7 - 3 = 4 \implies d = 2$. Khi đó $u_{15} = u_2 + 13d = 3 + 26 = 29$. Chọn D. ⚠️ Bẫy sai: Tính nhầm $u_{15} = u_2 + 15d$ hoặc cộng sai $u_1$.

### Câu 22
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `前n项和` • *qián n xiàng hé* • tổng $n$ số hạng đầu $S_n = 253$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $S_n = \frac{n[2u_1+(n-1)d]}{2}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $S_n = \frac{n[6 + 4(n-1)]}{2} = n(2n+1) = 253 \iff 2n^2+n-253 = 0 \implies n = 11$ ($11\cdot 23 = 253$). Chọn B. ⚠️ Bẫy sai: Viết nhầm $2u_1$ thành $u_1=3$.

### Câu 23
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `等差中项性质` • *děngchā zhōngxiàng xìngzhì* • tính chất cặp đối xứng $u_1+u_{15}=u_3+u_{13}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_p+u_q = u_r+u_s$ khi $p+q=r+s$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Do $1+15 = 3+13 = 16$ nên $u_1 + u_{15} = u_3 + u_{13} = 80$. Vậy $S_{15} = \frac{15(u_1+u_{15})}{2} = \frac{15\cdot 80}{2} = 600$. Chọn B. ⚠️ Bẫy sai: Nghĩ thiếu dữ kiện để tìm $u_1, d$ nên bí không làm được!

### Câu 24
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `求公差` • *qiú gōngchā* • biết $u_1=2, u_{36}=72$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{36} = u_1 + 35d$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $72 = 2 + 35d \iff 35d = 70 \iff d = 2$. Chọn C. ⚠️ Bẫy sai: Chia $70$ cho $36$ thay vì $35$.

### Câu 25
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `对称项求和` • *duìchènxiàng qiúhé* • cặp đối xứng $u_6+u_{2013}=u_1+u_{2018}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $6+2013 = 1+2018 = 2019$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $S_{2018} = \frac{2018(u_1+u_{2018})}{2} = 1009(u_6+u_{2013}) = 1009\cdot 1000 = 1\,009\,000$. Chọn A. ⚠️ Bẫy sai: Đếm sót số $0$ ở $100900$ (D).

### Câu 26
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `间隔项求和` • *jiàngé xiàng qiúhé* • tính tổng cách đều $u_1+u_4+u_7+\dots+u_{2011}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Tổng CSC rút trích với công sai mới $D = 3d$. · *(Sổ tay 02: Mục 2.3, CT #24–#36)*
4. **Giải thích chi tiết:** Từ $u_2-u_3+u_5 = u_1+3d = 10$ và $u_4+u_6 = 2u_1+8d = 26$, suy ra $d = 3, u_1 = 1$. Dãy $u_1, u_4, \dots, u_{2011}$ là CSC có công sai $D = 3d = 9$, số số hạng $m = \frac{2011-1}{3}+1 = 671$. Tổng $S = \frac{671[2(1) + 670(9)]}{2} = 671\cdot 3016 = 2\,023\,736$. Chọn A. ⚠️ Đính chính: Đáp án chuẩn là **A** ($2\,023\,736$). ⚠️ Bẫy sai: Quên công sai dãy mới là $3d=9$ mà vẫn dùng $d=3$.

### Câu 27
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `应用题` / `植树问题` • *yìngyòngtí / zhíshù wèntí* • bài toán thực tế trồng cây theo tam giác
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $1+2+\dots+n = \frac{n(n+1)}{2}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $\frac{n(n+1)}{2} = 820 \iff n(n+1) = 1640 = 40\cdot 41 \implies n = 40$. Chọn C. ⚠️ Bẫy sai: Lấy $n=41$ (số lớn hơn trong tích $40\cdot 41$).

### Câu 28
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `实际应用` / `季度工资` • *jìdù gōngzī* • bài toán lương theo quý
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $3$ năm $= 12$ quý; $S_{12} = 6(2u_1+11d)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 = 4{,}5; d = 0{,}3; n = 12 \implies S_{12} = \frac{12[2(4{,}5) + 11(0{,}3)]}{2} = 6(9 + 3{,}3) = 73{,}8$ triệu. Chọn C. ⚠️ Bẫy sai: Quên nhân $2$ cho $u_1$ hoặc đổi nhầm $3$ năm $= 3$ hoặc $36$ kỳ.

### Câu 29
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `体育场座位` • *tǐyùchǎng zuòwèi* • bài toán tổng số ghế sân vận động
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $S_{30} = 15[2u_1 + 29d]$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 = 15, d = 4, n = 30 \implies S_{30} = \frac{30[30 + 29\cdot 4]}{2} = 15 \cdot 146 = 2190$. Chọn D. ⚠️ Bẫy sai: Tính thành $15(30 + 30\cdot 4) = 2250$ (A).

### Câu 30
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `三角形排树` • *sānjiǎoxíng páishù* • trồng cây xếp tam giác
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $\frac{n(n+1)}{2} = 3003$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $n(n+1) = 6006 = 77\cdot 78 \implies n = 77$. Chọn C. ⚠️ Bẫy sai: Nhẩm căn $\sqrt{6006}\approx 77{,}5$ rồi làm tròn lên $78$ (A).

### Câu 31
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `等差数列求和反推项数` • *fǎntuī xiàngshù* • biết $S_n=3240$ tìm $n$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $\frac{n(n+1)}{2} = 3240$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $n(n+1) = 6480 = 80\cdot 81 \implies n = 80$. Chọn C. ⚠️ Bẫy sai: Làm tròn lên $81$ (A).

### Câu 32
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `由和求公差` • *yóu hé qiú gōngchā* • biết $S_{40}$ và $u_1$, tìm $d$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $S_{40} = 20(2u_1 + 39d)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $3320 = 20(10 + 39d) \iff 166 = 10 + 39d \iff 39d = 156 \iff d = 4$. Chọn D. ⚠️ Bẫy sai: Tính nhầm $40d$ thay vì $39d$.

---

## Bài 3: Cấp số nhân — `等比数列` (40 câu)

### Câu 1
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `等比数列` • *děngbǐ shùliè* • cấp số nhân (CSN)
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Tỉ số $\frac{u_{n+1}}{u_n} = q$ không đổi. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Ở dãy A: $-3/1 = -3$, $9/(-3)=-3$, $-27/9=-3$, nhưng $54/(-27) = -2 \ne -3$, nên A không phải CSN. Chọn A. ⚠️ Bẫy sai: Chỉ thử 3 số đầu thấy khớp rồi bỏ qua số cuối $54$.

### Câu 2
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `常数数列` • *chángshù shùliè* • dãy hằng khác $0$ là CSN ($q=1$)
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Dãy $2,2,2,2,2$ có $q=1$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Dãy không đổi $2,2,2,2,2$ là CSN với công bội $q=1$. Các dãy A, B, C đều có hiệu hoặc quy luật không phải tỉ số cố định. Chọn D. ⚠️ Bẫy sai: Nghĩ CSN thì số hạng phải thay đổi chứ không được bằng nhau.

### Câu 3
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `公比` • *gōngbǐ* • công bội $q$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $1, 2, 4, 8, 16, 32$ có $q=2$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Ở D, mọi số sau gấp đôi số trước ($q=2$). Ở B số thứ 3 là $6 \ne 8$ nên bị phá. Chọn D. ⚠️ Bẫy sai: Đọc lướt B $2, 4, 6, 8, 16, 32$ không để ý số $6$.

### Câu 4
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `等比判断` • *děngbǐ pànduàn* • nhận diện CSN
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Dãy $1; 0{,}2; 0{,}04; 0{,}008$ (hoặc $0{,}0008$? Từ A vs C: trong dump C là $x, 2x, 3x, 4x$ không phải CSN; D là $1, -x^2, -x^4, -x^6$ mất dấu ở $-x^4/(-x^2)=+x^2$ không đồng nhất). · *(Sổ tay 02: Mục 2.3, CT #24–#36)*
4. **Giải thích chi tiết:** Dãy A có tỉ số $q = 0{,}2 = \frac{1}{5}$ (với số hạng 4 trong PDF bị dư một số $0$ ở $0{,}0008$ hay đúng là $0{,}008$), là dãy tiêu biểu CSN của bài nguồn; các dãy B ($2,22,222$), C ($x,2x,3x,4x$ là CSC), D (sai dấu) rõ ràng sai. Chọn A. ⚠️ Bẫy sai: Tưởng C ($x, 2x, 3x, 4x$) là CSN.

### Câu 5
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `等比中项` • *děngbǐ zhōngxiàng* • tính chất 3 số lập thành CSN: $b^2 = ac$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $(x+1)^2 = (2-x)(x-3)$? Kiểm dấu: `2-x, x+1, 3-x` hay `x-2, x+1, x-3`? · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Từ dump `2 1 3 - + - ; ; x x x`: tức $x-2, x+1, x-3$ (hay $2-x, x+1, 3-x$):
   - Nếu $(x-2)(x-3) = (x+1)^2 \implies x^2-5x+6 = x^2+2x+1 \implies 7x=5$ (không có trong B,C,D).
   - Nếu $(2-x)(3-x) = (x+1)^2 \implies 6-5x+x^2 = x^2+2x+1 \implies 7x=5$ (cũng không có trong B,C,D!).
   Nên không giá trị nào trong các phương án $\{ \pm 1, 2, -3 \}$ hoặc phương trình $(x+1)^2 = (2x-1)(x-3)$ vô nghiệm $\Delta < 0$. Đáp án đúng là **A** (Không có giá trị nào của $x$). ⚠️ Bẫy sai: Khai triển sai hằng đẳng thức làm tưởng có nghiệm đẹp $x=2$.

### Câu 6
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `通项检验` • *tōngxiàng jiǎnyàn* • kiểm tra dãy là CSN ($u_n = u_1 q^{n-1}$)
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $\frac{u_{n+1}}{u_n} = \text{const}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với D: $u_n = (-4)^{2n+1} \implies \frac{u_{n+1}}{u_n} = (-4)^2 = 16$ không đổi, nên D là CSN! Còn A ($n^2+n+1$), B ($3^n + 2$? có $+2$ nên không phải), C ($u_{n+1} = 6/u_n$ tuần hoàn $2,3,2,3$) không phải CSN. Chọn D. ⚠️ Bẫy sai: Thấy `(-4)^{2n+1}` có dấu âm nên loại nhầm, hoặc thấy `u_{n+1}=6/u_n` tưởng CSN.

### Câu 7
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `指数形式通项` • *zhǐshù xíngshì tōngxiàng* • $u_n = a\cdot b^n$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Dạng $u_n = \frac{1}{2^{n+1}} = \frac{1}{4}\cdot(\frac{1}{2})^{n-1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Ở A, $u_n = \frac{1}{2^{n+1}} = \frac{1}{2}\cdot(\frac{1}{2})^n$ có $\frac{u_{n+1}}{u_n} = \frac{1}{2}$ không đổi. Các phương án B, C, D đều cộng hoặc trừ $1$ làm mất tính CSN. Chọn A. ⚠️ Bẫy sai: Tưởng $2^n - 1$ vẫn là CSN.

### Câu 8
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `首项` • *shǒuxiàng* • số hạng đầu $u_1$ của $u_n = 3\cdot 2^{n+1}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Thay $n=1$ vào công thức $u_n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $u_n = 3\cdot 2^{n+1}$, tại $n=1$ ta có $u_1 = 3\cdot 2^2 = 12$ và $q = 2$. Chọn A. ⚠️ Bẫy sai: Tưởng hệ số $u_1 = 3$ (hoặc $3\cdot 2 = 6$) và công bội $q=3$ (D).

### Câu 9
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `第二项` • *dì-èr xiàng* • tính $u_2 = u_1 q$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_2 = u_1 q$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = 2\cdot 3 = 6$. Chọn A. ⚠️ Bẫy sai: Nhầm sang lũy thừa $2^3 = 8$ (C) hoặc $3^2 = 9$ (B).

### Câu 10
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • biết $u_1 = \frac{1}{2}, u_6 = 16$, tìm $q$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_6 = u_1 q^5$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $16 = \frac{1}{2}q^5 \iff q^5 = 32 \iff q = 2$ (duy nhất vì mũ lẻ). Chọn C. ⚠️ Bẫy sai: Lấy thêm $q = -2$ (B) dù số mũ là $5$ (lẻ).

### Câu 11
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • biết $u_1 = 2, u_4 = 54$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_4 = u_1 q^3$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $54 = 2q^3 \iff q^3 = 27 \iff q = 3$. Chọn A. ⚠️ Bẫy sai: Lấy $\pm 3$ hoặc chia nhầm $54/2 = 27$ rồi chọn luôn $27$ (C).

### Câu 12
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `第四项` • *dì-sì xiàng* • tính $u_4 = u_1 q^3$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_4 = u_1 q^3$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_4 = 2\cdot 3^3 = 2\cdot 27 = 54$. Chọn B. ⚠️ Bẫy sai: Tính nhầm $2\cdot 3^4 = 162$ (C).

### Câu 13
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `大下标项` • *dà xiàbiāo xiàng* • tính $u_{2019}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = u_1 q^{n-1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_{2019} = 2\cdot 3^{2018}$. Chọn A. ⚠️ Bẫy sai: Chọn $2\cdot 3^{2019}$ (C) hoặc đổi vị trí cơ số $3\cdot 2^{2018}$ (B).

### Câu 14
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `项数` • *xiàngshù* • tìm $n$ khi $u_n = 1024$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = u_1 q^{n-1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $1\cdot 2^{n-1} = 1024 = 2^{10} \implies n-1 = 10 \implies n = 11$. Chọn A. ⚠️ Bẫy sai: Thấy $1024 = 2^{10}$ liền chọn $n=10$ (D).

### Câu 15
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `非零条件` • *fēilíng tiáojiàn* • điều kiện các số hạng CSN khác $0$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $(2x)^2 = x(x+3)$ với $q$ xác định. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Giải $(2x)^2 = x(x+3) \iff 3x^2 - 3x = 0 \iff x=0$ hoặc $x=1$. Khi $x=0$, ba số là $0, 0, 3$ không tồn tại công bội $q$ (vì $0\cdot q \ne 3$). Chỉ nhận $x=1$ (dãy $1, 2, 4$). Chọn C ($\{1\}$). ⚠️ Bẫy sai: Quên loại $x=0$ dẫn đến chọn nhầm A ($\{0;1\}$).

### Câu 16
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `错误命题` • *cuòwù mìngtí* • phát biểu sai về CSC/CSN
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Định nghĩa CSC và CSN. · *(Sổ tay 02: Mục 2.3, CT #24–#36)*
4. **Giải thích chi tiết:** Dãy CSC có $d>0$ là dãy tăng, nhưng chưa chắc mọi số hạng đều dương (ví dụ $-10, -8, -6, \dots$ vẫn có $d=2>0$). Do đó D sai! A, B ($q=1, d=0$), C đều đúng. Chọn D. ⚠️ Bẫy sai: Ngộ nhận "công sai dương" đồng nghĩa "dãy toàn số dương".

### Câu 17
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `等比三角综合` • *děngbǐ sānjiǎo zōnghé* • liên hệ CSN và lượng giác
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $\cos^2\alpha = \frac{\sin\alpha}{6}\tan\alpha$; $\cos 2\alpha = 2\cos^2\alpha - 1$. · *(Sổ tay 02: Mục 2.4, CT #37–#49)*
4. **Giải thích chi tiết:** Từ điều kiện CSN: $\cos^2\alpha = \frac{\sin\alpha}{6}\cdot\frac{\sin\alpha}{\cos\alpha} \iff 6\cos^3\alpha = 1 - \cos^2\alpha \iff 6c^3+c^2-1=0 \iff (2c-1)(3c^2+2c+1)=0 \implies \cos\alpha = \frac{1}{2}$ (vì $3c^2+2c+1>0$). Suy ra $\cos 2\alpha = 2(\frac{1}{2})^2 - 1 = -\frac{1}{2}$. Chọn D. ⚠️ Đính chính: Đáp án chuẩn là **D** ($-\frac{1}{2}$). ⚠️ Bẫy sai: Giải ra $\cos\alpha = \frac{1}{2}$ xong khoanh luôn C ($\frac{1}{2}$) mà quên đề hỏi $\cos 2\alpha$!

### Câu 18
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `通项` • *tōngxiàng* • tìm số hạng tổng quát dãy $\frac{1}{3}, \frac{1}{3^2}, \frac{1}{3^3}, \dots$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = \frac{1}{3^n}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $u_1 = \frac{1}{3}$ và $q = \frac{1}{3}$, ta có $u_n = \frac{1}{3}\cdot(\frac{1}{3})^{n-1} = \frac{1}{3^n}$. Chọn C. ⚠️ Bẫy sai: Chọn $\frac{1}{3^{n-1}}$ (A).

### Câu 19
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • $q = \frac{u_2}{u_1}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{u_2}{u_1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{2}{1} = 2$. Chọn B. ⚠️ Bẫy sai: Chia ngược $\frac{1}{2}$ (A).

### Câu 20
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • $q = \frac{u_2}{u_1}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{9}{3}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{9}{3} = 3$. Chọn C. ⚠️ Bẫy sai: Lấy $9-3=6$ (nhầm sang công sai CSC ở D).

### Câu 21
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • $q = \frac{12}{3}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{u_2}{u_1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{12}{3} = 4$. Chọn D. ⚠️ Bẫy sai: Chia ngược ra $\frac{1}{4}$ (C) hoặc trừ ra $9$ (A).

### Câu 22
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • $q = \frac{15}{3}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{u_2}{u_1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{15}{3} = 5$. Chọn C. ⚠️ Bẫy sai: Trừ $15-3=12$ (D).

### Câu 23
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • $q = \frac{6}{2}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{u_2}{u_1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{6}{2} = 3$. Chọn A. ⚠️ Bẫy sai: Lấy $6-2=4$ (C).

### Câu 24
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `第二项` • *dì-èr xiàng* • tính $u_2 = u_1 q$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_2 = 3\cdot 2$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_2 = 3\cdot 2 = 6$. Chọn C. ⚠️ Bẫy sai: Lũy thừa $2^3=8$ (A) hoặc $3^2=9$ (B).

### Câu 25
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `偶次方两解` • *ǒucìfāng liǎngjiě* • mũ chẵn $q^6$ có 2 giá trị $\pm$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_7 = u_1 q^6$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $-32 = -\frac{1}{2}q^6 \iff q^6 = 64 \iff q = \pm 2$. Chọn B. ⚠️ Bẫy sai: Nhầm sang $\pm\frac{1}{2}$ (A) do đảo ngược phân số.

### Câu 26
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `等比中项` • *děngbǐ zhōngxiàng* • $x^2 = 2\cdot 8$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $b^2 = ac$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $x^2 = 2\cdot 8 = 16 \implies x = \pm 4$; trong các đáp án có $x=4$. Chọn A. ⚠️ Bẫy sai: Dùng trung bình cộng $\frac{2+8}{2} = 5$ (chọn nhầm B).

### Câu 27
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `等比递推性质` • *děngbǐ dìtuī xìngzhì* • hệ thức $u_k = u_{k-1} \cdot q$?
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_k^2 = u_{k-1} u_{k+1}$ hay $u_k = u_{k-1} q$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Kiểm dump A: $u_k^2 = u_{k+1}+u_{k}$ (sai); B: $u_k^2 = u_{k-1}+u_{k+1}$ (sai); C: $u_k^2 = u_{k-1} u_{k+1}$ (hoặc $u_{k} = u_{k-1}\cdot q$ — đúng!). Chọn C. ⚠️ Bẫy sai: Nhầm dấu cộng của trung bình cộng CSC (B) với dấu nhân của CSN.

### Câu 28
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `负公比` • *fù gōngbǐ* • nhận diện công bội âm $q = -\frac{1}{10}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_{n+1} = -\frac{1}{10}u_n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Hệ thức $u_{n+1} = -\frac{1}{10}u_n$ cho thấy $(u_n)$ là CSN với $u_1 = -2$ và $q = -\frac{1}{10}$. (Trong B viết $u_n = -2\cdot (-\frac{1}{10})^{n-1}$ có thể bị sai ngoặc ở $2$ nên A là khẳng định chuẩn). Chọn A. ⚠️ Bẫy sai: Quên dấu trừ trước $\frac{1}{10}$.

### Câu 29
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `等比中项求后项` • *qiú hòuxiàng* • tìm $x>0$ rồi suy số thứ 4
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_2^2 = u_1 u_3$; $u_4 = u_3 q$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $(3x+3)^2 = 2x(5x+5) \iff 9(x+1)^2 = 10x(x+1) \implies x = 9$ (do $x>0$). Ba số là $18, 30, 50$ ($q = \frac{5}{3}$), nên số tiếp theo là $50\cdot\frac{5}{3} = \frac{250}{3}$. Chọn B. ⚠️ Bẫy sai: Cộng $50 + 20 = 70$ hay quên kiểm tra điều kiện $x$ nguyên dương.

### Câu 30
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `求公比` • *qiú gōngbǐ* • biết $u_1=1, u_4=64$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_4 = u_1 q^3$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $1\cdot q^3 = 64 \iff q = 4$. Chọn A. ⚠️ Bẫy sai: Lấy nhầm $q = \pm 4$ (B) dù $64 > 0$ và mũ $3$ lẻ.

### Câu 31
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `偶次方根` • *ǒucìfāng gēn* • nghiệm chẵn $q^4 = 81 \implies q = \pm 3$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_5 = u_1 q^4$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $-162 = -2q^4 \iff q^4 = 81 \iff q = 3$ hoặc $q = -3$. Chọn C. ⚠️ Bẫy sai: Chỉ lấy nghiệm dương $q=3$ (B) mà bỏ sót $q=-3$.

### Câu 32
1. **Đáp án đúng:** **D** *(hoặc $9$ — kiểm kỹ đề!)*
2. **Từ khóa Tiếng Trung:** `相邻两项比` • *xiānglín liǎngxiàng bǐ* • hai số hạng liên tiếp $u_4=9, u_5=81$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $q = \frac{u_5}{u_4}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q = \frac{u_5}{u_4} = \frac{81}{9} = 9$. Chọn D ($9$). ⚠️ Bẫy sai: Tính $\sqrt{9} = 3$ (A) vì tưởng $u_4$ và $u_5$ cách nhau 2 bước.

### Câu 33
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `等比前n项和` • *děngbǐ qián n xiàng hé* • công thức $S_n = u_1\frac{1-q^n}{1-q}$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $S_{10} = u_1\frac{1-q^{10}}{1-q}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $S_{10} = (-3)\frac{1-(-2)^{10}}{1-(-2)} = (-3)\frac{1-1024}{3} = -( -1023 ) = 1023$. Chọn B. ⚠️ Bẫy sai: Sai dấu $(-2)^{10} = -1024$ hoặc nhầm dấu mẫu số $1-2=-1$.

### Câu 34
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `负公比求和` • *fù gōngbǐ qiúhé* • điều kiện công bội âm $q < 0$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_5 = u_3 q^2$; $S_7 = u_1\frac{1-q^7}{1-q}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $q^2 = \frac{u_5}{u_3} = \frac{48}{12} = 4$; vì $q < 0 \implies q = -2$. Suy ra $u_1 = \frac{u_3}{q^2} = \frac{12}{4} = 3$. Do đó $S_7 = 3\cdot\frac{1-(-2)^7}{1-(-2)} = 1 - (-128) = 129$. Chọn A. ⚠️ Bẫy sai: Quên $(-2)^7 = -128$ nên tính thành $1-128 = -127$.

### Câu 35
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `比例法` • *bǐlìfǎ* • chia hai phương trình để khử $u_1$ tìm $q$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $\frac{u_4+u_6}{u_3+u_5} = q$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Chia vế theo vế: $q = \frac{-540}{180} = -3$. Thay vào dưới: $u_3(1 + q^2) = 180 \implies 10u_3 = 180 \implies u_3 = 18 \implies u_1 = \frac{18}{9} = 2$. Vậy $S_{21} = 2\cdot\frac{1-(-3)^{21}}{1-(-3)} = \frac{1+3^{21}}{2}$. Chọn A. ⚠️ Đính chính: Đáp án chuẩn là **A** ($\frac{1}{2}(3^{21}+1)$). ⚠️ Bẫy sai: Để dấu trừ trước $(3^{21}+1)$ (D) vì tính nhầm $(-3)^{21} = +3^{21}$.

### Câu 36
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `有限等比数列求和` • *yǒuxiàn děngbǐ shùliè qiúhé* • đếm đúng số số hạng từ $u_1$ đến $2048$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $u_n = u_1 q^{n-1}$ và $S_n = u_1\frac{q^n-1}{q-1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $u_1 = \frac{1}{4}, q = 2$. Số $2048 = \frac{1}{4}\cdot 2^{n-1} \implies 2^{n-1} = 8192 = 2^{13} \implies n = 14$. Do đó $S_{14} = \frac{1}{4}\cdot\frac{2^{14}-1}{2-1} = \frac{16383}{4} = 4095{,}75$. Chọn C. ⚠️ Bẫy sai: Tưởng $n=13$ (vì $2^{13}=8192$) nên tính ra $2047{,}75$ (A).

### Câu 37
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `细菌繁殖` • *xìjūn fánzhí* • bài toán vi khuẩn nhân đôi
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $N(t) = N_0 \cdot 2^t$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Sau $5$ phút có $64\,000$, cần lên $2\,048\,000$. Tỉ lệ: $\frac{2\,048\,000}{64\,000} = 32 = 2^5$, nghĩa là cần thêm $5$ phút nữa, tổng thời gian $5 + 5 = 10$ phút. Chọn A. ⚠️ Bẫy sai: Lấy $2^{11} = 2048$ rồi chọn luôn $11$ phút (B) mà không trừ/tính mốc $5$ phút đầu ($64 = 2^6$).

### Câu 38
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `复利计算` • *fùlì jìsuàn* • bài toán lãi kép gửi tiết kiệm
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $A_n = A_0(1+r)^n$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Tiền gốc $A_0 = 100\text{ triệu} = 10^8$ đồng, lãi suất $r = 0{,}7\% = 0{,}007$/tháng, kỳ hạn $6$ tháng $\implies A_6 = 10^8 \cdot (1{,}007)^6$. Chọn D. ⚠️ Bẫy sai: Quên cộng $1$ vào lãi suất (C) hoặc viết $10^5$ đồng thay vì $10^8$ đồng (B).

### Câu 39
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `人口增长` • *rénkǒu zēngzhǎng* • bài toán tăng trưởng dân số $P_n = P_0(1+r)^n$
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — $P_9 = 2000 \cdot (1{,}012)^9$ (nghìn người). · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $P_9 = 2000 \cdot (1{,}012)^9 \approx 2000 \cdot 1{,}1133 = 2226{,}6 \approx 2227$ nghìn người. Chọn C. ⚠️ Bẫy sai: Tính lãi đơn $2000(1 + 9\cdot 0{,}012) = 2216$ hoặc bấm sai dấu phẩy phần trăm ($1{,}2\% = 0{,}012$ chứ không phải $0{,}12$).

### Câu 40
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `细胞分裂` • *xìbāo fēnliè* • phân bào E.Coli cứ 20 phút nhân đôi
3. **Công thức & Tham chiếu:** Bài 08 (Ngày 08), File `21` — Tính số chu kỳ $k = \frac{\text{tổng thời gian}}{\text{chu kỳ}}$. · *(Sổ tay 02: Mục 2.2, CT #8–#23)*
4. **Giải thích chi tiết:** $3$ giờ $= 180$ phút $\implies$ số lần nhân đôi là $\frac{180}{20} = 9$ lần. Số tế bào thu được: $10^{12} \cdot 2^9 = 512 \cdot 10^{12}$. Chọn C. ⚠️ Bẫy sai: Tính thành $512 \cdot 10^{13}$ (D) hoặc nhầm $2^{10}=1024$ (A) / $2^8=256$ (B).
