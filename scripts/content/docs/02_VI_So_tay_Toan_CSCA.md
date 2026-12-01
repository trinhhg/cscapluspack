# Sổ Tay Công Thức Giải Nhanh & Cẩm Nang Tính Tay CSCA (CT #1 – #136)

> **Nguyên tắc sử dụng Sổ tay:** **KHÔNG học suông** một lượt cả 136 công thức ở Ngày 01! Mỗi chương bên dưới đều được gắn thẳng mã ngày học (`Ngày 02 → Ngày 14`). Học tới ngày nào, mở đúng **Mục 2.x** của ngày đó, đọc **Quy trình tính tay** ở Phần 3 rồi làm ngay bài tập áp dụng kèm lời Hướng dẫn giải.

---

## Phần 1: Bản Đồ Tra Cứu Nhanh Theo Ngày Học

| Mục | Chuyên đề trong Sổ tay | Mã Công thức | Áp dụng trực tiếp ở Ngày | Từ khóa Tiếng Trung cốt lõi |
| :---: | :--- | :---: | :---: | :--- |
| **2.1** | Tập hợp (Sets) | `CT #1 – #4` | **Ngày 02** | 集合, 子集, 真子集, 交集, 并集, 补集 |
| **2.2** | Hàm số, Mũ–Log & Giải tích | `CT #5 – #23` | **Ngày 01, 03, 04, 05, 14** | 定义域, 值域, 单调性, 奇偶性, 导数, 切线 |
| **2.3** | Dãy số, CSC & CSN | `CT #24 – #36` | **Ngày 08** | 等差数列, 等比数列, 通项, 前n项和, 裂项 |
| **2.4** | Lượng giác (Trigonometry) | `CT #37 – #49` | **Ngày 06, 07** | 象限角, 诱导公式, 二倍角, 周期, 正余弦定理 |
| **2.5** | Vectơ (Oxy & Oxyz) | `CT #50 – #57` | **Ngày 09, 13** | 向量, 数量积, 平行, 垂直, 夹角, 模长 |
| **2.6** | Hình học không gian | `CT #58 – #69` | **Ngày 09, 13, 18** | 空间几何, 外接球, 体积, 表面积, 法向量 |
| **2.7** | Hình học giải tích Oxy & Conic | `CT #70 – #104` | **Ngày 09, 10, 11** | 斜率, 直线, 圆, 椭圆, 双曲线, 抛物线, 离心率 |
| **2.8** | Xác suất & Thống kê | `CT #105 – #125` | **Ngày 13, 14** | 频率, 平均数, 方差, 古典概型, 排列组合, 期望 |
| **2.9** | Tọa độ cực & Phương trình tham số | `CT #126 – #136` | **Ngày 11, 14, 19** | 极坐标, 参数方程, 弦长, 截距 |

---

## Phần 2: Hệ Thống 136 Công Thức Giải Nhanh CSCA (Đã Chuẩn Hóa KaTeX)

### Mục 2.1: Chương 1 — Tập hợp (`CT #1 – #4`) · *Áp dụng: Ngày 02*
1. **CT #1 — Số tập con:** Tập hợp có $n$ phần tử $\implies$ có $2^n$ tập con (*子集*); $2^n - 1$ tập con thực sự (*真子集*); $2^n - 2$ tập con thực sự khác rỗng (*非空真子集*).
2. **CT #2 — Quan hệ bao hàm tương đương:** $A \cap B = A \iff A \subseteq B$; &emsp; $A \cup B = A \iff B \subseteq A$.
3. **CT #3 — Chiến thuật đọc phép toán:** Giao ($\cap$, `交集`) là **"đồng thời thỏa mãn"**; Hợp ($\cup$, `并集`) là **"gom hết / phân trường hợp"**; Hiệu ($A \setminus B$) là **"thuộc $A$ nhưng bỏ phần của $B$"**.
4. **CT #4 — Công thức cộng số phần tử:** $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.

### Mục 2.2: Chương 2 — Hàm số, Mũ–Log & Giải tích (`CT #5 – #23`) · *Áp dụng: Ngày 01, 03, 04, 05, 14*
5. **CT #5 — Hằng số xấp xỉ tính tay:** $\sqrt{2} \approx 1.414$, $\sqrt{3} \approx 1.732$, $\sqrt{5} \approx 2.236$, $\pi \approx 3.142$, $e \approx 2.718$.
6. **CT #6 — Lũy thừa hữu tỉ:** $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ ($a > 0, n \in \mathbb{N}^*$); $a^{-k} = \frac{1}{a^k}$; $a^0 = 1$ ($a \ne 0$).
7. **CT #7 — Đổi cơ số Logarit:** $\log_a b = \frac{\log_c b}{\log_c a} = \frac{1}{\log_b a}$; &emsp; $\log_{a^k} b^m = \frac{m}{k}\log_a b$ ($a,b,c > 0; a,c \ne 1$).
8. **CT #8 — Tính đơn điệu hàm hợp:** "Đồng + Đồng $\to$ Đồng", "Nghịch + Nghịch $\to$ Đồng", "Trái chiều $\to$ Nghịch". Với hàm $y = \frac{ax+b}{cx+d}$ hoặc $y = \frac{k}{x}$, hai khoảng rời nhau viết bằng chữ **"và" (`和`)**, cấm dùng dấu $\cup$.
9. **CT #9 — Tính Chẵn Lẻ (`奇偶性`):** Chẵn $\pm$ Chẵn = Chẵn; Lẻ $\pm$ Lẻ = Lẻ; Chẵn $\times$ Chẵn = Chẵn; Lẻ $\times$ Lẻ = Chẵn; Chẵn $\times$ Lẻ = Lẻ. *(Điều kiện tiên quyết: TXĐ phải đối xứng qua $0$!)*
10. **CT #10 — Phương trình tiếp tuyến (`切线方程`):** Tại điểm $M(x_0, y_0)$: $y - y_0 = f'(x_0)(x - x_0)$.
11. **CT #11 — Điều kiện có nghiệm trên đoạn:** $f(x) = 0$ có nghiệm trên $[a,b]$ (hàm liên tục) $\iff f_{\min} \le 0 \le f_{\max}$.
12. **CT #12 — Điều kiện vô nghiệm:** $f_{\max} < 0$ hoặc $f_{\min} > 0$.
13. **CT #13 — Chu kỳ hàm số (`周期`):** $f(x + a) = f(x + b) \implies$ một chu kỳ là $T = |b - a|$. Đặc biệt $f(x + a) = -f(x) \implies T = 2|a|$; $f(x+a) = \frac{1}{f(x)} \implies T = 2|a|$.
14. **CT #14 — Trục đối xứng & Tâm đối xứng:** $f(a + x) = f(b - x) \implies$ trục đối xứng $x = \frac{a+b}{2}$. Nếu $f(a+x) + f(b-x) = 2c \implies$ tâm đối xứng $\left(\frac{a+b}{2}, c\right)$.
15. **CT #15 — Nhận dạng nhanh Hàm Logarit:** $f(xy) = f(x) + f(y) \implies f(x) = \log_a x$.
16. **CT #16 — Nhận dạng nhanh Hàm Mũ:** $f(x + y) = f(x)f(y) \implies f(x) = a^x$.
17. **CT #17 — Nhận dạng nhanh Hàm Bậc nhất qua gốc:** $f(x + y) = f(x) + f(y) \implies f(x) = kx$.
18. **CT #18 — Nguyên hàm đạo hàm hằng:** $f'(x) = c \implies f(x) = cx + b$.
19. **CT #19 — Đặc trưng hàm $e^x$:** $f'(x) = f(x) \implies f(x) = ke^x$.
20. **CT #20 — Bất đẳng thức Logarit kinh điển:** $\ln(x + 1) \le x$ ($\forall x > -1$, dấu "=" khi $x = 0$).
21. **CT #21 — Bất đẳng thức Mũ kinh điển:** $e^x \ge x + 1$ ($\forall x \in \mathbb{R}$, dấu "=" khi $x = 0$).
22. **CT #22 — Quy tắc L'Hôpital tính nhanh giới hạn:** $\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}$ (áp dụng cho dạng vô định $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$).
23. **CT #23 — Bài toán tham số "Luôn đúng" (`恒成立`):** $m \ge f(x)\ \forall x \in D \iff m \ge f_{\max}$; &emsp; $m \le f(x)\ \forall x \in D \iff m \le f_{\min}$. *(Nếu bài hỏi "có nghiệm" `有解` thì đổi thành $m \ge f_{\min}$ hoặc $m \le f_{\max}$!)*

### Mục 2.3: Chương 3 — Dãy số, CSC & CSN (`CT #24 – #36`) · *Áp dụng: Ngày 08*
24. **CT #24 — Số hạng tổng quát CSC (`等差数列`):** $a_n = a_1 + (n - 1)d = a_m + (n - m)d$.
25. **CT #25 — Tổng $n$ số hạng đầu CSC (`前n项和`):** $S_n = \frac{n(a_1 + a_n)}{2} = na_1 + \frac{n(n - 1)}{2}d$.
26. **CT #26 — Số hạng tổng quát CSN (`等比数列`):** $a_n = a_1 q^{n - 1} = a_m q^{n - m}$.
27. **CT #27 — Tổng $n$ số hạng đầu CSN:** $S_n = \frac{a_1(1 - q^n)}{1 - q}$ ($q \ne 1$); &emsp; nếu $q = 1 \implies S_n = na_1$. Với CSN lùi vô hạn ($|q| < 1$): $S = \frac{a_1}{1 - q}$.
28. **CT #28 — Tính chất chỉ số CSC:** Nếu $m + n = p + q \implies a_m + a_n = a_p + a_q$.
29. **CT #29 — Tính chất chỉ số CSN:** Nếu $m + n = p + q \implies a_m a_n = a_p a_q$.
30. **CT #30 — Trung bình cộng (`等差中项`):** $a, b, c$ lập thành CSC $\iff 2b = a + c$.
31. **CT #31 — Trung bình nhân (`等比中项`):** $a, b, c$ lập thành CSN ($abc \ne 0$) $\iff b^2 = ac$. *(Lưu ý dấu của $b$: $b = \pm\sqrt{ac}$ nếu không có điều kiện dương!)*
32. **CT #32 — Sai phân chuẩn (`裂项相消` 1):** $\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}$.
33. **CT #33 — Sai phân cách 2:** $\frac{1}{n(n + 2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n + 2}\right)$.
34. **CT #34 — Sai phân CSC:** Với CSC công sai $d \ne 0$: $\frac{1}{a_n a_{n+1}} = \frac{1}{d}\left(\frac{1}{a_n} - \frac{1}{a_{n+1}}\right)$.
35. **CT #35 — Sai phân số lẻ:** $\frac{1}{(2n - 1)(2n + 1)} = \frac{1}{2}\left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right)$.
36. **CT #36 — Tổng hỗn hợp (CSC $\times$ CSN — `错位相减`):** Đặt $S$, nhân hai vế cho công bội $q$, rồi lấy $S - qS$ để triệt tiêu phần giữa.

### Mục 2.4: Chương 4 — Lượng giác (`CT #37 – #49`) · *Áp dụng: Ngày 06, 07*
37. **CT #37 — Định nghĩa theo tọa độ điểm $P(x,y)$ trên cạnh cuối:** $r = \sqrt{x^2 + y^2}$, $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$, $\tan\alpha = \frac{y}{x}$.
38. **CT #38 — Quy tắc cung liên kết (`诱导公式`):** *"Cos đối – Sin bù – Phụ chéo – Hơn $\pi$ giữ Tan/Cot"*. Quy tắc chung **"Chẵn giữ tên, Lẻ đổi tên, dấu theo góc phần tư gốc"**.
39. **CT #39 — Cộng/Trừ Sin:** $\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$.
40. **CT #40 — Cộng/Trừ Cos:** $\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$.
41. **CT #41 — Cộng/Trừ Tan:** $\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a\tan b}$.
42. **CT #42 — Nhân đôi Sin:** $\sin 2a = 2\sin a\cos a$.
43. **CT #43 — Nhân đôi Cos:** $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$.
44. **CT #44 — Nhân đôi Tan:** $\tan 2a = \frac{2\tan a}{1 - \tan^2 a}$.
45. **CT #45 — Công thức Hạ bậc (`降幂`):** $\sin^2 a = \frac{1 - \cos 2a}{2}$; &emsp; $\cos^2 a = \frac{1 + \cos 2a}{2}$.
46. **CT #46 — Hàm bậc nhất theo $\sin, \cos$:** $a\sin x + b\cos x = \sqrt{a^2 + b^2}\sin(x + \varphi) \in \left[-\sqrt{a^2+b^2}, \sqrt{a^2+b^2}\right]$.
47. **CT #47 — Định lý Sin (`正弦定理`):** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
48. **CT #48 — Định lý Cosin (`余弦定理`):** $a^2 = b^2 + c^2 - 2bc\cos A \implies \cos A = \frac{b^2+c^2-a^2}{2bc}$.
49. **CT #49 — Mẹo cực trị tam giác:** Khi đề hỏi GTLN/GTNN trong tam giác đối xứng $A, B, C$, kiểm tra ngay điểm rơi **tam giác đều** ($A=B=C=60^\circ$) hoặc **vuông cân**.

### Mục 2.5: Chương 5 — Vectơ (`CT #50 – #57`) · *Áp dụng: Ngày 09, 13*
50. **CT #50 — Quy tắc 3 điểm (Cộng):** $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. Quy tắc trung điểm $M$ của $AB$: $\overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})$.
51. **CT #51 — Quy tắc hiệu (Chung gốc):** $\overrightarrow{AC} - \overrightarrow{AB} = \overrightarrow{BC}$.
52. **CT #52 — Điều kiện cùng phương / song song (`平行`):** $\vec{a} \parallel \vec{b} \iff x_1 y_2 - x_2 y_1 = 0$ (trong Oxy).
53. **CT #53 — Điều kiện vuông góc (`垂直`):** $\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = x_1 x_2 + y_1 y_2 = 0$ (Oxyz thêm $+ z_1 z_2 = 0$).
54. **CT #54 — Tích vô hướng (`数量积`):** $\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2$.
55. **CT #55 — Góc giữa 2 vectơ:** $\cos\theta = \frac{x_1 x_2 + y_1 y_2}{\sqrt{x_1^2 + y_1^2}\sqrt{x_2^2 + y_2^2}}$.
56. **CT #56 — Vectơ đơn vị cùng hướng:** $\vec{e} = \frac{\vec{a}}{|\vec{a}|}$.
57. **CT #57 — Điều kiện 3 điểm $A, B, C$ thẳng hàng:** $\overrightarrow{PA} = x\overrightarrow{PB} + y\overrightarrow{PC}$ với $x + y = 1$.

### Mục 2.6: Chương 6 — Hình học không gian (`CT #58 – #69`) · *Áp dụng: Ngày 09, 13, 18*
58. **CT #58 — Góc giữa 2 đường thẳng:** $\cos\theta = \frac{|\vec{u}_1 \cdot \vec{u}_2|}{|\vec{u}_1||\vec{u}_2|} \in [0, 1]$ ($\theta \in [0^\circ, 90^\circ]$).
59. **CT #59 — Góc đường thẳng – mặt phẳng:** $\sin\theta = \frac{|\vec{u} \cdot \vec{n}|}{|\vec{u}||\vec{n}|}$.
60. **CT #60 — Góc giữa 2 mặt phẳng:** $\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$.
61. **CT #61 — Khoảng cách điểm $M$ tới mặt phẳng $(P)$:** $d(M,(P)) = \frac{|\overrightarrow{MA}\cdot\vec{n}|}{|\vec{n}|} = \frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$.
62. **CT #62 — Bán kính mặt cầu nội tiếp đa diện:** $r = \frac{3V}{S_{\text{tp}}}$.
63. **CT #63 — Mặt cầu ngoại tiếp Hình hộp chữ nhật ($a,b,c$):** $2R = \sqrt{a^2 + b^2 + c^2}$.
64. **CT #64 — Mặt cầu ngoại tiếp Lăng trụ đứng / Chóp cạnh bên vuông đáy:** $R^2 = r_{\text{đáy}}^2 + \left(\frac{h}{2}\right)^2$.
65. **CT #65 — Mặt cầu ngoại tiếp Chóp đều:** $R = \frac{h^2 + r_{\text{đáy}}^2}{2h}$ (từ $R^2 = r_{\text{đáy}}^2 + (h - R)^2$).
66. **CT #66 — Tam giác đều cạnh $a$:** Cao $h = \frac{\sqrt{3}}{2}a$; Diện tích $S = \frac{\sqrt{3}}{4}a^2$.
67. **CT #67 — Đường tròn nội/ngoại tiếp tam giác đều:** $r = \frac{\sqrt{3}}{6}a$, $R = \frac{\sqrt{3}}{3}a = 2r$.
68. **CT #68 — Tứ diện đều cạnh $a$:** Cao $h = \frac{\sqrt{6}}{3}a$; Thể tích $V = \frac{\sqrt{2}}{12}a^3$.
69. **CT #69 — Mặt cầu tứ diện đều:** $R_{\text{ngoại}} = 3r_{\text{nội}} = \frac{\sqrt{6}}{4}a$.

### Mục 2.7: Chương 7 — Hình học giải tích Oxy & Ba đường Conic (`CT #70 – #104`) · *Áp dụng: Ngày 09, 10, 11*
70. **CT #70 — Đường tròn đường kính $AB$:** $PA \perp PB \implies P$ nằm trên đường tròn đường kính $AB$: $(x-x_A)(x-x_B) + (y-y_A)(y-y_B) = 0$. Dạng chuẩn $(x-a)^2 + (y-b)^2 = R^2$; dạng tổng quát $x^2+y^2+Dx+Ey+F=0$ có tâm $I(-\frac{D}{2}, -\frac{E}{2})$, bán kính $R = \frac{\sqrt{D^2+E^2-4F}}{2}$ (điều kiện $D^2+E^2-4F > 0$).
71. **CT #71 — Định nghĩa Elip (`椭圆`):** $PF_1 + PF_2 = 2a > F_1F_2 = 2c$, với $a^2 = b^2 + c^2$.
72. **CT #72 — Định nghĩa Hypebol (`双曲线`):** $|PF_1 - PF_2| = 2a < F_1F_2 = 2c$, với $c^2 = a^2 + b^2$. Tiệm cận $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0 \iff y = \pm\frac{b}{a}x$.
73. **CT #73 — Định nghĩa Parabol (`抛物线`):** $d(M, F) = d(M, \Delta)$. Với $y^2 = 2px$ ($p>0$): Tiêu điểm $F(\frac{p}{2}, 0)$, Đường chuẩn $x = -\frac{p}{2}$.
74. **CT #74 — PT Đường thẳng hệ số góc:** $y = kx + b$, với $k = \tan\alpha$ (`倾斜角` $\alpha \in [0, \pi)$).
75. **CT #75 — PT Đoạn chắn (`截距式`):** Cắt $Ox$ tại $(a,0)$, $Oy$ tại $(0,b)$ ($ab\ne 0$): $\frac{x}{a} + \frac{y}{b} = 1$.
76. **CT #76 — Hai đường song song:** $k_1 = k_2$ và $b_1 \ne b_2$ (hoặc $\frac{A_1}{A_2} = \frac{B_1}{B_2} \ne \frac{C_1}{C_2}$).
77. **CT #77 — Hai đường vuông góc:** $k_1 \cdot k_2 = -1$ (hoặc $A_1 A_2 + B_1 B_2 = 0$).
78. **CT #78 — Khoảng cách 2 điểm:** $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
79. **CT #79 — Khoảng cách điểm $M(x_0, y_0)$ đến đường $Ax+By+C=0$:** $d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$.
80. **CT #80 — Khoảng cách 2 đường song song:** $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$ *(Phải quy đồng đưa về cùng cặp $(A, B)$ trước!)*.
81. **CT #81 — Công thức Điểm chia đôi dây cung (Điểm sai / Midpoint chord):** Dây cung $AB$ có trung điểm $M(x_0, y_0)$ trên Elip $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$: $k_{AB}\cdot k_{OM} = -\frac{b^2}{a^2}$; trên Hypebol: $k_{AB}\cdot k_{OM} = \frac{b^2}{a^2}$.
82. **CT #82 — Độ dài dây cung tổng quát:** $L = \sqrt{1 + k^2}|x_1 - x_2| = \sqrt{1 + k^2}\sqrt{(x_1+x_2)^2 - 4x_1x_2}$.
83. **CT #83 — Độ dài dây cung đường tròn:** $L = 2\sqrt{R^2 - d^2}$ (với $d$ là khoảng cách từ tâm tới đường thẳng).
84. **CT #84 — Bán kính qua tiêu Elip:** $r_1 = a + ex_0,\ r_2 = a - ex_0$.
85. **CT #85 — Bán kính qua tiêu Hypebol:** $r = |ex_0 \pm a|$.
86. **CT #86 — Bán kính qua tiêu Parabol ($y^2 = 2px$):** $r = x_0 + \frac{p}{2}$.
87. **CT #87 — PT cực qua tiêu:** $\rho = \frac{ep}{1 \pm e\cos\theta}$.
88. **CT #88 — Dây cung qua tiêu Elip:** $L = \frac{2b^2}{a(1 - e^2\cos^2\theta)}$.
89. **CT #89 — Dây cung qua tiêu Parabol:** $L = x_1 + x_2 + p = \frac{2p}{\sin^2\theta}$.
90. **CT #90 — Diện tích $\triangle PF_1F_2$ của Elip ($\widehat{F_1PF_2} = \alpha$):** $S = b^2\tan\frac{\alpha}{2}$.
91. **CT #91 — Diện tích $\triangle PF_1F_2$ của Hypebol ($\widehat{F_1PF_2} = \alpha$):** $S = b^2\cot\frac{\alpha}{2}$.
92. **CT #92 — Độ dài các trục Conic:** Elip: trục lớn $2a$, trục nhỏ $2b$; Hypebol: trục thực $2a$, trục ảo $2b$.
93. **CT #93 — Tâm sai Elip (`离心率`):** $e = \frac{c}{a} = \sqrt{1 - \frac{b^2}{a^2}} \in (0, 1)$.
94. **CT #94 — Tâm sai Hypebol:** $e = \frac{c}{a} = \sqrt{1 + \frac{b^2}{a^2}} > 1$. *(Parabol có $e = 1$).*
95. **CT #95 — Tâm sai qua góc tiêu điểm:** Trên $\triangle PF_1F_2$, theo định lý Sin: $e = \frac{\sin(\widehat{PF_1F_2} + \widehat{PF_2F_1})}{\sin\widehat{PF_1F_2} + \sin\widehat{PF_2F_1}}$ (Elip) hoặc hiệu tương ứng (Hypebol).
96. **CT #96 — Thông kinh (`通径` — Latus Rectum) Elip & Hypebol:** Dây cung đi qua tiêu điểm và vuông góc trục chính có độ dài $\frac{2b^2}{a}$.
97. **CT #97 — Thông kinh Parabol ($y^2 = 2px$):** Độ dài bằng $2p$.
98. **CT #98 — Tính chất tiếp xúc đường chuẩn Parabol:** Đường tròn nhận dây cung đi qua tiêu điểm làm đường kính luôn tiếp xúc với đường chuẩn $\Delta$.
99. **CT #99 — Nghịch đảo bán kính qua tiêu Parabol:** $\frac{1}{|AF|} + \frac{1}{|BF|} = \frac{2}{p}$.
100. **CT #100 — Vi-ét dây cung qua tiêu Parabol ($y^2=2px$):** $x_1 x_2 = \frac{p^2}{4}$; &emsp; $y_1 y_2 = -p^2$.
101. **CT #101 — Vectơ trong đường tròn:** $\overrightarrow{OA}\cdot\overrightarrow{OB} = x_1x_2 + y_1y_2$.
102. **CT #102 — Kiểm tra góc nhọn / tù:** Góc $\widehat{AOB}$ tù $\iff \overrightarrow{OA}\cdot\overrightarrow{OB} < 0$ (và $O, A, B$ không thẳng hàng).
103. **CT #103 — Vị trí điểm $M$ với đường tròn đường kính $AB$:** Dùng dấu $\overrightarrow{MA}\cdot\overrightarrow{MB}$: $<0$ nằm trong, $=0$ trên đường tròn, $>0$ nằm ngoài.
104. **CT #104 — Tính đối xứng hệ số góc:** $k_1 + k_2 = 0 \implies$ hai đường thẳng đối xứng qua phương ngang/dọc (góc tới = góc phản xạ).

### Mục 2.8: Chương 8 — Xác suất & Thống kê (`CT #105 – #125`) · *Áp dụng: Ngày 13, 14*
105. **CT #105 — Tần suất trong biểu đồ cột (`频率分布直方图`):** $f_i = S_{\text{hcn}} = \text{chiều cao} \times \text{độ rộng nhóm} = \frac{n_i}{N}$.
106. **CT #106 — Tổng diện tích cột:** $\sum f_i = 1$.
107. **CT #107 — Mốt (`众数` / Mode):** Hoành độ trung điểm đáy hình chữ nhật cao nhất.
108. **CT #108 — Số trung bình (`平均数`):** $\bar{x} = \sum x_i f_i$.
109. **CT #109 — Trung vị (`中位数` / Median):** Hoành độ chia tổng diện tích biểu đồ thành $0.5$ bên trái và $0.5$ bên phải.
110. **CT #110 — Phương sai mẫu (`方差`):** $s^2 = \sum (x_i - \bar{x})^2 f_i = \frac{1}{n}\sum (x_i - \bar{x})^2$. Độ lệch chuẩn $s = \sqrt{s^2}$.
111. **CT #111 — Xác suất cổ điển (`古典概型`):** $P(A) = \frac{n(A)}{n(\Omega)}$.
112. **CT #112 — Xác suất hình học (`几何概型`):** $P(A) = \frac{\text{Độ dài / Diện tích / Thể tích }(A)}{\text{Độ dài / Diện tích / Thể tích }(\Omega)}$.
113. **CT #113 — Hoán vị:** $P_n = n! = 1\cdot 2\cdots n$ ($0! = 1$).
114. **CT #114 — Chỉnh hợp (`排列`):** $A_n^m = \frac{n!}{(n - m)!}$.
115. **CT #115 — Tổ hợp (`组合`):** $C_n^m = \frac{n!}{m!(n - m)!}$.
116. **CT #116 — Tính chất đối xứng Tổ hợp:** $C_n^m = C_n^{n - m}$; &emsp; $C_n^0 + C_n^1 + \dots + C_n^n = 2^n$.
117. **CT #117 — Kỳ vọng rời rạc (`数学期望`):** $E(X) = \sum x_i p_i$. Tính chất tuyến tính: $E(aX + b) = aE(X) + b$.
118. **CT #118 — Phương sai rời rạc:** $D(X) = E(X^2) - [E(X)]^2$; &emsp; $D(aX + b) = a^2 D(X)$ *(hằng số $b$ không ảnh hưởng phương sai!)*.
119. **CT #119 — Quy tắc cộng xác suất:** $P(A \cup B) = P(A) + P(B) - P(AB)$; nếu xung khắc ($AB = \varnothing$) thì $P(A \cup B) = P(A) + P(B)$.
120. **CT #120 — Biến cố đối:** $P(\bar{A}) = 1 - P(A)$.
121. **CT #121 — Biến cố độc lập:** $P(AB) = P(A)P(B)$.
122. **CT #122 — Mẹo "Ít nhất 1" (`至少一个`):** $P(\text{ít nhất 1}) = 1 - P(\text{không có cái nào})$.
123. **CT #123 — Phân phối siêu bội:** Chọn $k$ phần tử từ $M$ phần tử loại tốt trong tổng $N$: $P = \frac{C_M^k C_{N-M}^{n-k}}{C_N^n}$.
124. **CT #124 — Phân phối nhị thức $X \sim B(n, p)$:** $P(X = k) = C_n^k p^k (1 - p)^{n - k}$.
125. **CT #125 — Tham số Nhị thức & Phân phối chuẩn:** Với $B(n,p)$: $E(X) = np,\ D(X) = np(1 - p)$. Với phân phối chuẩn $X \sim N(\mu, \sigma^2)$: đồ thị đối xứng qua $x = \mu$, $P(X > \mu) = 0.5$.

### Mục 2.9: Chương 9 — Tọa độ cực & Phương trình tham số (`CT #126 – #136`) · *Áp dụng: Ngày 11, 14, 19*
126. **CT #126 — Đổi Tọa độ cực $\leftrightarrow$ Đề-các:** $x = \rho\cos\theta,\ y = \rho\sin\theta$; &emsp; $\rho^2 = x^2 + y^2,\ \tan\theta = \frac{y}{x}$.
127. **CT #127 — Đường thẳng qua gốc cực:** $\theta = \alpha$ ($\rho \in \mathbb{R}$).
128. **CT #128 — Tia xuất phát từ gốc cực:** $\theta = \alpha$ ($\rho \ge 0$).
129. **CT #129 — Khoảng cách 2 điểm cực $A(\rho_1, \theta_1), B(\rho_2, \theta_2)$:** $|AB| = \sqrt{\rho_1^2 + \rho_2^2 - 2\rho_1\rho_2\cos(\theta_1 - \theta_2)}$.
130. **CT #130 — PT tham số Đường tròn:** $x = a + r\cos\theta,\ y = b + r\sin\theta$.
131. **CT #131 — PT tham số Đường thẳng chuẩn qua $P(x_0, y_0)$:** $x = x_0 + t\cos\alpha,\ y = y_0 + t\sin\alpha$ *(với $\cos^2\alpha+\sin^2\alpha=1$)*.
132. **CT #132 — PT tham số Elip:** $x = a\cos\theta,\ y = b\sin\theta$.
133. **CT #133 — Ý nghĩa hình học của $|t|$:** $|t| = |PM|$ (khoảng cách từ điểm gốc $P(x_0, y_0)$ tới điểm $M$ ứng với $t$).
134. **CT #134 — Tích phương tích qua $P$:** $|PA \cdot PB| = |t_1 t_2|$ (dùng Vi-ét khi thay vào đường tròn/Conic).
135. **CT #135 — Độ dài dây cung $AB$:** $|AB| = |t_1 - t_2| = \sqrt{(t_1 + t_2)^2 - 4t_1 t_2}$.
136. **CT #136 — Trung điểm $M$ của $AB$:** Ứng với tham số $t_M = \frac{t_1 + t_2}{2}$.

---

## Phần 3: Cẩm Nang Tính Tay & Mẹo Giải Nhanh Không Máy Tính (CSCA No-Calculator)

> **Quy định phòng thi CSCA:** Thí sinh **KHÔNG được mang máy tính cầm tay**. Đề thi 48 câu trong 60 phút ($\approx 75$ giây/câu) được thiết kế để tính nhẩm gọn nếu biết đúng mẹo.

### 1. Bộ Quy Ước Số Học & Xấp Xỉ Căn Thức (Nhớ Thuộc Lòng)
| Giá trị cần nhớ | Kết quả tính tay | Mẹo so sánh nhanh |
| :--- | :--- | :--- |
| **Căn cơ bản** | $\sqrt{2}\approx 1.414$, $\sqrt{3}\approx 1.732$, $\sqrt{5}\approx 2.236$, $\sqrt{6}\approx 2.449$, $\sqrt{7}\approx 2.646$ | Đưa vào trong căn: $2\sqrt{3} = \sqrt{12} < \sqrt{13} < 4 = \sqrt{16}$ |
| **Hằng số siêu việt** | $\pi \approx 3.1416$, $e \approx 2.718$, $\ln 2 \approx 0.693$, $\lg 2 \approx 0.301$ | $3 - \pi < 0$, $e < 3 < \pi$, $\frac{e}{\pi} < 1$ |
| **Lũy thừa của $2$ & $3$** | $2^5=32, 2^6=64, 2^7=128, 2^8=256, 2^{10}=1024$; $3^4=81, 3^5=243$ | Tính $1024^{\frac{3}{5}}$: tách $1024 = 2^{10} \implies (2^{10})^{3/5} = 2^6 = 64$ |
| **Bộ ba Pitago vàng** | $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ và bội số $(6,8,10)$ | Khi gặp $\sqrt{A^2+B^2}$ hoặc $\sin\alpha = \frac{3}{5}$, đọc ngay $\cos\alpha = \pm\frac{4}{5}$ không cần bình phương dài |

### 2. Bốn Kỹ Thuật Tính Tay Cứu Thua Trong Phòng Thi
1. **Giản ước trước, nhân sau (Tổ hợp, Phân thức & Định thức):**
   - *Sai lầm chậm:* Tính $C_{10}^3 = \frac{10!}{3!7!}$ bằng cách nhân $10\times 9\times 8 = 720$ rồi chia $6$.
   - *Tính tay chuẩn:* Viết $\frac{10 \times 9 \times 8}{3 \times 2 \times 1}$, gạch ngay $9/3 = 3$ và $8/2 = 4 \implies 10 \times 3 \times 4 = 120$ trong 2 giây!
2. **Quy đổi Mũ – Logarit về cơ số nguyên tố nhỏ ($2, 3, 5$):**
   - Ví dụ tính $\log_4 8 + \log_9 27$: viết $\log_{2^2} 2^3 + \log_{3^2} 3^3 = \frac{3}{2} + \frac{3}{2} = 3$ (dùng `CT #7`).
   - So sánh $a = \log_2 3$, $b = \log_5 2$, $c = 2^{-0.5}$: kẹp với mốc trung gian $0, \frac{1}{2}, 1$: $a > 1$ (vì $3 > 2$), $0 < b < \frac{1}{2}$ (vì $2 < \sqrt{5}$), $c = \frac{1}{\sqrt{2}} \approx 0.707 \implies a > c > b$!
3. **Nhẩm giá trị Lượng giác bằng "Quy tắc bàn tay / $\frac{\sqrt{n}}{2}$":**
   - Các góc $0^\circ, 30^\circ (\frac{\pi}{6}), 45^\circ (\frac{\pi}{4}), 60^\circ (\frac{\pi}{3}), 90^\circ (\frac{\pi}{2})$:
     - $\sin$ tăng dần theo $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$.
     - $\cos$ viết ngược lại từ $\frac{\sqrt{4}}{2}$ xuống $\frac{\sqrt{0}}{2}$.
     - $\tan$ lần lượt: $0, \frac{1}{\sqrt{3}}, 1, \sqrt{3}, \text{không XĐ}$.
4. **Chiến thuật Trắc Nghiệm "Thử Số Đặc Biệt & Loại Trừ" (Đặc trị Hàm số, Dãy số, Tham số):**
   - **Thử nghiệm biên tập nghiệm:** Với Bất phương trình chứa phân thức/trị tuyệt đối (dạng `解集`), chỉ cần thử $x = 0, x = 1$ hoặc điểm biên làm mẫu bằng $0$ để loại $2–3$ đáp án sai dấu ngoặc `(` vs `[` trong 5 giây!
   - **Thử $n = 1, n = 2$ cho Dãy số:** Với câu hỏi tìm công thức tổng $S_n$ hay số hạng $a_n$, tính bằng tay $a_1, a_2, S_2 = a_1 + a_2$ rồi thay $n=1, n=2$ vào 4 đáp án A/B/C/D.
   - **Thử điểm $x_0$ cho Tiếp tuyến / Đường thẳng:** Thay tọa độ điểm đi qua vào 4 phương trình A/B/C/D trước khi giải hệ; câu nào không thỏa mãn loại ngay!
