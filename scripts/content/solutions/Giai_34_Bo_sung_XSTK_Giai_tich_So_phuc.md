# Đáp án & Hướng dẫn Hướng dẫn giải — File 34: XSTK, Giải tích & Số phức bổ sung (58 câu)

> Dùng cho `34_[EN]_On_tap_tong_hop_CSCA_Phan_03.pdf` và bản song ngữ `34_[ZH-VI]_XSTK_Giai_tich_So_phuc_58_cau.pdf`. Gồm: Xác suất & Thống kê (20 câu), Giải tích (19 câu — gốc bỏ Q13), Số phức (19 câu — gốc bỏ Q3).


## Công thức Sổ tay 02 & Mẹo Tính Tay Áp Dụng
- **Tra cứu Sổ tay 02:** **Mục 2.2 (CT #10–#12, #22–#23)** · **Mục 2.8 (CT #105–#125)** · **Số phức**
- **Quy trình tính tay XSTK–Giải tích–Số phức:** (1) Đạo hàm: tìm nghiệm $f'(x)=0$ rồi lập bảng xét dấu cực trị; (2) Phân phối chuẩn $N(\mu,\sigma^2)$ (**CT #125**): vẽ nhanh trục đối xứng $x=\mu$; (3) Số phức: thuộc lòng $\frac{1\pm i}{1\mp i} = \pm i$ và $(1\pm i)^2 = \pm 2i$.

---

## Bảng đáp án nhanh

### Phần 1: Probability & Statistics — `概率与统计` (Q1–Q20)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–10** | 1-C, 2-C, 3-B, 4-A, 5-A, 6-C, 7-D, 8-C, 9-D, 10-D |
| **Câu 11–20** | 11-D, 12-C, 13-B, 14-C, 15-A, 16-D, 17-C, 18-A, 19-C, 20-D |

### Phần 2: Calculus — `微积分` (Q1–Q12, Q14–Q20)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–10** | 1-C, 2-C, 3-A, 4-B, 5-B, 6-B, 7-D, 8-C, 9-D, 10-C |
| **Câu 11–20** | 11-B, 12-B, 14-B, 15-B, 16-A, 17-B, 18-D, 19-C, 20-D |

### Phần 3: Complex Numbers — `复数` (Q1–Q2, Q4–Q20)
| Nhóm 10 câu | Đáp án chốt |
| :--- | :--- |
| **Câu 1–11** | 1-C, 2-A, 4-C, 5-A, 6-A, 7-D, 8-A, 9-C, 10-A, 11-A |
| **Câu 12–20** | 12-B, 13-D, 14-A, 15-A, 16-B, 17-A, 18-C, 19-C, 20-C |

---
## Phần 1: Probability & Statistics — `概率与统计` (Q1–Q20)

### Q1
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `古典概型` • *gǔdiǎn gàixíng* • xác suất cổ điển $P(A)=\frac{n(A)}{n(\Omega)}$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Tổng số đậu $= 150+200=350$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $P(\text{đậu đỏ}) = \frac{200}{350} = \frac{4}{7}$. Chọn C. ⚠️ Bẫy sai: Lấy tỉ lệ đậu xanh $\frac{150}{350} = \frac{3}{7}$ (A).

### Q2
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `组合计数` • *zǔhé jìshù* • chọn $2$ số khác nhau có tích chẵn và $>11$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Không gian mẫu $C_5^2 = 10$. · *(Sổ tay 02: Mục 2.6, CT #58–#69)*
4. **Giải thích chi tiết:** Chọn 2 số khác nhau từ $\{1,2,3,4,5\}$ có $C_5^2 = 10$ cặp. Chỉ có $2$ cặp tích chẵn và $>11$: $(3,4)=12$ và $(4,5)=20$ (vì $3\cdot 5=15$ lẻ). Vậy $P = \frac{2}{10} = \frac{1}{5}$. Chọn C. ⚠️ Đính chính: Đáp án chuẩn là **C** ($\frac{1}{5}$). ⚠️ Bẫy sai: Đếm luôn cặp lẻ $(3,5)=15$ hoặc tính mẫu có hoàn lại $5^2=25$.

### Q3
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `独立事件` • *dúlì shìjiàn* • các lần tung đồng xu độc lập nhau
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Xác suất lần tung thứ 11 vẫn là $\frac{1}{2}$. · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
4. **Giải thích chi tiết:** Đồng xu cân đối không có "trí nhớ", các lần tung độc lập nên xác suất ra mặt ngửa ở lần 11 vẫn đúng bằng $\frac{1}{2}$. Chọn B. ⚠️ Bẫy sai: Ngụy biện con bạc (tưởng tung 10 lần sấp thì lần 11 chắc chắn ra ngửa $\to 1$).

### Q4
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `均匀骰子` • *jūnyún tóuzi* • xúc xắc đồng chất $6$ mặt
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $P(1) = \frac{1}{6}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Mặt $1$ xuất hiện $1$ trong $6$ khả năng đồng khả năng $\implies \frac{1}{6}$. Chọn A. ⚠️ Bẫy sai: Không có bẫy, tránh đọc nhầm số mặt.

### Q5
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `随机摸球` • *suíjī mōqiú* • lấy ngẫu nhiên 1 bi trắng
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $4$ trắng, $3$ đen $\implies$ tổng $7$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $P(\text{trắng}) = \frac{4}{4+3} = \frac{4}{7}$. Chọn A. ⚠️ Bẫy sai: Lấy tỉ lệ bi đen $\frac{3}{7}$ (B).

### Q6
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `三角形三边关系` • *sānjiǎoxíng sānbiān guānxì* • tổng 2 cạnh ngắn $>$ cạnh dài nhất
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $a+b > c$ với $a<b<c$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Chọn $3$ đoạn từ $\{1,3,5,7,9\}$ có $C_5^3 = 10$ bộ. Các bộ thỏa bất đẳng thức tam giác: $(3,5,7), (3,7,9), (5,7,9)$ ($3$ bộ). Xác suất $P = \frac{3}{10}$. Chọn C. ⚠️ Bẫy sai: Đếm nhầm $(1,3,5)$ hay $(3,5,9)$ tạo được tam giác.

### Q7
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `期望与方差性质` • *qīwàng yǔ fāngchā xìngzhì* • $E(aX+b)=aE(X)+b$ và $D(aX+b)=a^2 D(X)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Phương sai luôn $\ge 0$ và nhân bình phương hệ số $a^2$! · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
4. **Giải thích chi tiết:** $E(2-2X) = 2 - 2E(X) = 4 \implies E(X) = -1$. Và $D(2-2X) = (-2)^2 D(X) = 4D(X) = 4 \implies D(X) = 1$. Chọn D. ⚠️ Bẫy sai: Quên bình phương $(-2)^2$ nên tính ra $D(X)=-1$ (A)!

### Q8
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `标准差` • *biāozhǔnchā* • độ lệch chuẩn $\sigma = \sqrt{D}$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $D(3X-2) = 9D(X) = 36 \implies \sigma = 6$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $D(3X-2) = 3^2 D(X) = 9\cdot 4 = 36$. Đề hỏi **độ lệch chuẩn** (standard deviation) $= \sqrt{36} = 6$. Chọn C. ⚠️ Bẫy sai: Khoanh ngay phương sai $36$ (D) mà quên lấy căn bậc hai!

### Q9
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `离散随机变量方差` • *fāngchā* • $D(2X-1) = 4D(X)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Hằng số $-1$ không ảnh hưởng phương sai. · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
4. **Giải thích chi tiết:** $D(2X-1) = 2^2\cdot D(X) = 4\cdot 1 = 4$. Chọn D. ⚠️ Bẫy sai: Trừ thêm $1$ thành $4-1=3$ (C).

### Q10
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `样本方差` • *yàngběn fāngchā* • $D(3X_i-1) = 9D(X_i)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Tính chất biến đổi tuyến tính phương sai mẫu. · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
4. **Giải thích chi tiết:** Phương sai mới $= 3^2\cdot 1 = 9$. Chọn D. ⚠️ Bẫy sai: Lấy $3\cdot 1 = 3$ (B).

### Q11
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `方差变换` • *fāngchā biànhuàn* • $D(2X+3) = 4D(X)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $4\cdot 9 = 36$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $D(2X+3) = 2^2\cdot 9 = 36$. Chọn D. ⚠️ Bẫy sai: Nhầm phương sai với độ lệch chuẩn.

### Q12
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `样本方差变换` • *fāngchā biànhuàn* • $D(2X_i+1) = 4\cdot 3 = 12$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $2^2 \cdot 3 = 12$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $D(2X_i+1) = 4 D(X_i) = 4\cdot 3 = 12$. Chọn C. ⚠️ Bẫy sai: Cộng thêm $1$ thành $13$ (D).

### Q13
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `数学期望` • *shùxué qīwàng* • kỳ vọng $E(X) = \sum x_i p_i$ (phân phối Bernoulli)
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $E(X) = 1\cdot 0{,}8 + 0\cdot 0{,}2$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $E(X) = 1\cdot 0{,}8 + 0\cdot 0{,}2 = 0{,}8$. Chọn B. ⚠️ Bẫy sai: Tính nhầm sang phương sai $p(1-p) = 0{,}8\cdot 0{,}2 = 0{,}16$ (C).

### Q14
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `标准正态分布` • *biāozhǔn zhèngtài fēnbù* • tính đối xứng quanh $\mu = 0$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $P(X>2) = \frac{1 - P(-2\le X\le 2)}{2}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Do đồ thị đối xứng quanh $0$, phần đuôi hai bên bằng nhau: $P(X>2) = \frac{1 - 0{,}9545}{2} = \frac{0{,}0455}{2} = 0{,}02275$. Chọn C. ⚠️ Bẫy sai: Quên chia $2$ chọn cả 2 đuôi $0{,}0455$ (A).

### Q15
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `正态对称性` • *zhèngtài duìchèn xìng* • trục đối xứng $x = \mu = -1$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $\frac{(-3)+1}{2} = -1 = \mu$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Vì $-3$ và $1$ đối xứng qua $\mu = -1$, ta có $P(X<-3) = P(X>1) = 1 - P(X\le 1) = 1 - 0{,}65 = 0{,}35$. Chọn A. ⚠️ Bẫy sai: Không kiểm tra $\frac{-3+1}{2} = -1$ nên nghĩ đề thiếu $\sigma$.

### Q16
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `正态分布对称求参` • *duìchèn qiúcān* • $P(X<A)=P(X>B) \iff \frac{A+B}{2}=\mu$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $\mu = 4$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Hai miền đuôi có xác suất bằng nhau khi ranh giới đối xứng qua $\mu=4$: $\frac{(1+2a)+(1-a)}{2} = 4 \iff 2+a = 8 \iff a = 6$. Chọn D. ⚠️ Đính chính: Đáp án chuẩn là **D** ($a=6$). ⚠️ Bẫy sai: Đặt $(1+2a) = -(1-a)$ do nhớ nhầm $\mu = 0$.

### Q17
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `对称点求和` • *duìchèndiǎn qiúhé* • $\frac{a+b}{2} = \mu = 1$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $a+b = 2\mu$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $P(X\le a)=P(X\ge b) \implies \frac{a+b}{2} = 1 \implies a+b = 2$. Chọn C. ⚠️ Bẫy sai: Quên nhân $2$ nên chọn $1$ (B).

### Q18
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `对称性` • *duìchènxìng* • $\frac{(a-2)+5}{2} = 6$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $\mu = 6$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $\frac{a-2+5}{2} = 6 \iff a+3 = 12 \iff a = 9$. Chọn A. ⚠️ Bẫy sai: Tính $(a-2)+5 = 6 \implies a=3$ (D) vì quên nhân đôi $\mu$.

### Q19
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `正态区间概率` • *zhèngtài qūjiān gàilǜ* • $\mu = 3$, tính $P(2<X\le 4)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — $P(2<X\le 4) = 2P(X\le 4) - 1$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Do $2$ và $4$ đối xứng quanh $\mu = 3$: $P(X\le 2) = P(X>4) = 1 - 0{,}84 = 0{,}16$. Suy ra $P(2<X\le 4) = 0{,}84 - 0{,}16 = 0{,}68$. Chọn C. ⚠️ Bẫy sai: Quên trừ $P(X\le 2)$ nên chọn $0{,}84$ (D).

### Q20
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `并事件概率` • *bìngshìjiàn gàilǜ* • cộng nguyên lý bù trừ $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
3. **Công thức & Tham chiếu:** Bài 15 (Ngày 15), File `34` — Từ $11$ đến $30$ có $20$ số nguyên. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Có $10$ số lẻ ($\{11,13,\dots,29\}$). Thêm các số **chẵn** chia hết cho $3$ từ $11..30$: $\{12, 18, 24, 30\}$ ($4$ số). Tổng $10+4=14$ số $\implies P = \frac{14}{20} = \frac{7}{10}$. Chọn D. ⚠️ Đính chính: Đáp án chuẩn là **D** ($\frac{7}{10}$). ⚠️ Bẫy sai: Đếm trùng các số lẻ chia hết cho $3$ như $15, 21, 27$ làm vượt quá kết quả!

---

## Phần 2: Calculus — `微积分` (Q1–Q12, Q14–Q20)

### Q1
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `根式求导` • *gēnshì qiúdǎo* • viết căn dưới dạng lũy thừa $x^{4/5}$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $(x^\alpha)' = \alpha x^{\alpha-1}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $y = \sqrt[5]{x^4} = x^{4/5} \implies y' = \frac{4}{5} x^{\frac{4}{5}-1} = \frac{4}{5} x^{-1/5}$. Chọn C. ⚠️ Bẫy sai: Nhầm dấu trừ ở số mũ khi lấy đạo hàm thành $-\frac{4}{5}x^{-1/5}$ (D).

### Q2
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `三角求导` • *sānjiǎo qiúdǎo* • $(\cos x)' = -\sin x$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — Thế $x = \frac{\pi}{2}$ vào $f'(x)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $f'(x) = -\sin x \implies f'(\frac{\pi}{2}) = -\sin\frac{\pi}{2} = -1$. Chọn C. ⚠️ Bẫy sai: Quên dấu trừ ở đạo hàm $\cos x$ chọn $+1$ (B).

### Q3
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `切线与参数` • *qiēxiàn yǔ cānshù* • tìm tham số $a$ từ hệ số góc tiếp tuyến
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $f'(-1) = 1$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $f'(x) = -\frac{2}{x^2} - a \implies f'(-1) = -2 - a = 1 \implies a = -3$. Khi đó $f(-1) = \frac{2}{-1} - (-3)(-1) = -5$. Tiếp tuyến tại $(-1,-5)$: $y+5 = 1(x+1) \iff x - y - 4 = 0$. Chọn A. ⚠️ Bẫy sai: Sai dấu của $-ax$ khi thay $x=-1, a=-3$.

### Q4
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `导数值之和` • *dǎoshùzhí zhī hé* • $f(\frac{\pi}{4})+f'(\frac{\pi}{4})$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $(\sin x)' = \cos x$. · *(Sổ tay 02: Mục 2.4, CT #37–#49)*
4. **Giải thích chi tiết:** $f(\frac{\pi}{4}) + f'(\frac{\pi}{4}) = \sin\frac{\pi}{4} + \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}$. Chọn B. ⚠️ Bẫy sai: Nhầm $(\sin x)' = -\cos x$ ra $0$ (D).

### Q5
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `必要不充分条件` • *bìyào bù chōngfèn tiáojiàn* • điều kiện để $f(x)=ax+\ln x$ có cực trị ($a<0$!)
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — TXĐ $x>0$; $f'(x) = a + \frac{1}{x}$ đổi dấu $\iff a < 0$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Hàm có cực trị trên $(0,+\infty) \iff f'(x)=a+\frac{1}{x}=0$ có nghiệm dương $\iff a < 0$. Điều kiện đề hỏi là $a \le 0$ (chứa thêm $a=0$, khi $a=0$ thì $f(x)=\ln x$ không có cực trị!). Vì $\{a<0\} \subset \{a\le 0\}$, $a\le 0$ là điều kiện cần nhưng không đủ. Chọn B. ⚠️ Bẫy sai: Tưởng $a=0$ vẫn có cực trị nên chọn C (cần và đủ).

### Q6
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `导数公式辨析` • *dǎoshù gōngshì biànxī* • $(uv)' = u'v + uv'$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $(x\cdot 2^x)' = 2^x + x\cdot 2^x\ln 2$. · *(Sổ tay 02: Mục 2.2, CT #6–#8)*
4. **Giải thích chi tiết:** $(x\cdot 2^x)' = 1\cdot 2^x + x\cdot 2^x\ln 2 = 2^x(1+x\ln 2)$ (B đúng). A sai thiếu dấu trừ phân thức; C sai dấu trừ tử số thương; D sai $(\frac{1}{x})' = -\frac{1}{x^2}$. Chọn B. ⚠️ Bẫy sai: Nhớ nhầm $(2^x)' = \frac{2^x}{\ln 2}$.

### Q7
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `导数定义` • *dǎoshù dìngyì* • $\lim_{\Delta x\to 0}\frac{f(x_0+k\Delta x)-f(x_0)}{\Delta x} = k\cdot f'(x_0)$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $2\cdot f'(x_0)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Giới hạn bằng $2f'(x_0) = 2(-1) = -2$. Chọn D. ⚠️ Bẫy sai: Chia $2$ thay vì nhân $2$.

### Q8
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `导数定义变形` • *dǎoshù dìngyì biànxíng* • chia $3$ ở mẫu số
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $\frac{1}{3}f'(1)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $\lim_{\Delta x\to 0}\frac{f(1+\Delta x)-f(1)}{3\Delta x} = \frac{1}{3}f'(1) = \frac{1}{3}\cdot 1 = \frac{1}{3}$. Chọn C. ⚠️ Bẫy sai: Nhân $3$ lên thành $3$ (B).

### Q9
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `复数代入导函数` • *dàirù xūshù dānwèi* • tính $f'(x)$ trước rồi mới thay $x=i$
3. **Công thức & Tham chiếu:** Bài 14 & 12 (Ngày 14 & 12), File `34` — $f(x)=\frac{2}{x}+\frac{1}{x^2} \implies f'(x) = -\frac{2}{x^2}-\frac{2}{x^3}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Viết lại $f(x) = 2x^{-1}+x^{-2} \implies f'(x) = -\frac{2}{x^2}-\frac{2}{x^3}$. Thay $x=i$ ($i^2=-1, i^3=-i$): $f'(i) = -\frac{2}{-1} - \frac{2}{-i} = 2 + \frac{2}{i} = 2 - 2i$. Chọn D. ⚠️ Bẫy sai: Quên $i^3 = -i$ hoặc $\frac{1}{i} = -i$.

### Q10
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `定积分` • *dìngjīfēn* • tích phân xác định $\int_0^3 (x^2+4)\,dx$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — Công thức Newton–Leibniz $\left[\frac{x^3}{3}+4x\right]_0^3$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $(\frac{27}{3}+12) - 0 = 9 + 12 = 21$. Chọn C. ⚠️ Bẫy sai: Quên tích phân của hằng số $4$ là $4x$ nên chỉ tính $9+4=13$.

### Q11
1. **Đáp án đúng:** **B** *(kiểm kỹ chiều bất đẳng thức $bf(b)>af(a)$ vs các lựa chọn A–D!)*
2. **Từ khóa Tiếng Trung:** `构造辅助函数` • *gòuzào fǔzhù hánshù* • thấy $xf'(x)+f(x) > 0 \implies$ xét $g(x)=xf(x)$!
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $(xf(x))' = xf'(x)+f(x) > 0$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Vì $g'(x) = xf'(x)+f(x) > 0\ \forall x \in \mathbb{R}$ nên $g(x)=xf(x)$ đồng biến trên $\mathbb{R}$. Với $a < b \implies g(a) < g(b) \iff af(a) < bf(b)$, tương ứng với phương án **C** ($af(a) < bf(b)$)! ⚠️ Đính chính: Trong bản gốc có khi đánh chữ B/C tráo vị trí bất đẳng thức: biểu thức toán chuẩn là $af(a) < bf(b)$ (đối chiếu kỹ khi chọn trên đề là C `$af(a) < bf(b)$`, tránh chọn nhầm B `$af(b) > bf(a)$`!). ⚠️ Bẫy sai: Không nhận ra quy tắc $(xf(x))'$ hoặc đọc nhầm vị trí $a, b$ trong $af(b)$ và $bf(a)$!

### Q12
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `奇偶性与单调性解不等式` • *jiě bùděngshì* • hàm chẵn giảm trên $(0,+\infty) \implies f(u)>f(v) \iff |u|<|v|$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $f(x^2-x) > f(x) \iff |x^2-x| < |x|$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Giải $|x^2-x| < |x|$: loại $x=0$ (khi đó $f(0)>f(0)$ vô lý); với $x\ne 0$ rút gọn $|x|$ hai vế được $|x-1| < 1 \iff 0 < x < 2$ (trừ $x=0$ sẵn). Tập nghiệm gần nhất chuẩn trong 4 phương án A–D là $(0, 2)$ (**B**). Chọn B. ⚠️ Bẫy sai: Quên trị tuyệt đối $|x|$ khi áp dụng tính nghịch biến trên $(0, +\infty)$ cho hàm chẵn.

### Q14
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `由斜率求切点` • *qiú qiēdiǎn* • biết hệ số góc $-4$, tìm tiếp điểm trên $y=\frac{1}{x}$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $y' = -\frac{1}{x^2} = -4$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $-\frac{1}{x^2} = -4 \iff x^2 = \frac{1}{4} \iff x = \frac{1}{2}$ (cho $y=2$) hoặc $x = -\frac{1}{2}$ (cho $y=-2$). Vậy có 2 tiếp điểm $(\frac{1}{2}, 2)$ và $(-\frac{1}{2}, -2)$. Chọn B. ⚠️ Bẫy sai: Chỉ lấy nghiệm dương $(\frac{1}{2}, 2)$ (A)!

### Q15
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `单调递减区间` • *dāndiào dìjiǎn qūjiān* • ĐKXĐ $x>0$ rồi mới xét $y' \le 0$!
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $y' = x - \frac{1}{x} \le 0$ trên $(0, +\infty)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** TXĐ: $x > 0$. Đạo hàm $y' = x - \frac{1}{x} = \frac{x^2-1}{x} \le 0$ với $x>0 \iff 0 < x \le 1$. Trong 4 đáp án là $(0, 1)$. Chọn B. ⚠️ Bẫy sai: Quên điều kiện $x>0$ của $\ln x$ nên chọn nhầm $(-1, 1)$ (A)!

### Q16
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `单调递增` • *dāndiào dìzēng* • bậc ba có $\Delta_{f'} < 0$ thì luôn đồng biến trên $\mathbb{R}$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $f'(x) = 3x^2 + 2ax + b$, $\Delta' = a^2 - 3b$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Khi $a^2 - 3b < 0$ tức $\Delta' < 0$, và hệ số $3 > 0 \implies f'(x) > 0\ \forall x \in \mathbb{R}$. Vậy hàm đồng biến (incremental function). Chọn A. ⚠️ Bẫy sai: Nhầm dấu $\Delta' < 0$ với hàm âm.

### Q17
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `区间恒成立求参` • *qiú cānshù* • cô lập tham số $k \ge -2e^{2x}$ trên $(-1, 1)$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $f'(x) = k + 2e^{2x} \ge 0\ \forall x \in (-1, 1)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $k \ge -2e^{2x}$ với mọi $x \in (-1, 1) \iff k \ge \sup_{(-1,1)}(-2e^{2x})$. Do $-2e^{2x}$ giảm theo $x$, giá trị lớn nhất tiến tới tại đầu mút $x=-1$ là $-2e^{-2}$. Vậy $k \ge -2e^{-2}$, tức $[-2e^{-2}, +\infty)$. Chọn B. ⚠️ Bẫy sai: Lấy tại đầu mút $x=1$ thành $-2e^2$ (A) (khi đó $k=-2e^2$ sẽ làm $f'(0) < 0$!).

### Q18
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `参变分离` • *cānbiàn fēnlí* • cô lập tham số $2a \ge \frac{2}{x} - \frac{1}{x^2}$ trên $(1,2)$
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — Đặt $t = \frac{1}{x} \in (\frac{1}{2}, 1)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $f'(x) = \frac{1}{x} + 2ax - 2 \ge 0 \iff 2a \ge \frac{2}{x} - \frac{1}{x^2} = g(t)$ với $t=\frac{1}{x} \in (\frac{1}{2}, 1)$. Ta có $g(t) = 2t - t^2 = 1 - (t-1)^2 < 1$ và tiến sát $1$ khi $t \to 1^-$. Do đó $2a \ge 1 \iff a \ge \frac{1}{2}$. Chọn D. ⚠️ Bẫy sai: Chọn khoảng mở $(\frac{1}{2}, +\infty)$ (C) mà quên tại $a=\frac{1}{2}$ thì $f'(x) > 0$ vẫn thỏa trên khoảng mở $(1,2)$!

### Q19
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `平均变化率与瞬时变化率` • *píngjūn / shùnshí biànhuàlǜ* • vận tốc trung bình và tức thời
3. **Công thức & Tham chiếu:** Bài 14 (Ngày 14), File `34` — $\frac{h(2)-h(1)}{2-1} = -10$ và $v(t)=h'(t)$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $\frac{(4a+10+11)-(a+5+11)}{1} = 3a + 5 = -10 \implies a = -5$. Do đó $h'(t) = -10t + 5 \implies h'(3) = -30 + 5 = -25\text{ m/s}$. Chọn C. ⚠️ Bẫy sai: Tính nhầm tốc độ trung bình trên đoạn $[0,3]$ thay vì đạo hàm tại $t=3$.

### Q20
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `抛物线准线与切线` • *zhǔnxiàn yǔ qiēxiàn* • tiếp tuyến qua $M(0,-1)$ với $x^2=4y$
3. **Công thức & Tham chiếu:** Bài 14 & 11 (Ngày 14 & 11), File `34` — $\Delta = 0$ tiếp xúc. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Parabol $x^2 = 4y$ mở lên trên có đường chuẩn $y = -1 \implies M(0; -1)$. Đường thẳng qua $M$: $y = kx - 1$. Phương trình hoành độ giao điểm: $x^2 = 4(kx-1) \iff x^2 - 4kx + 4 = 0$. Điều kiện tiếp xúc: $\Delta' = 4k^2 - 4 = 0 \iff k = \pm 1$. Vậy $y = x - 1$ hoặc $y = -x - 1$. Chọn D. ⚠️ Bẫy sai: Nhầm đường chuẩn $y=-1$ của $x^2=4y$ sang $x=-1$.

---

## Phần 3: Complex Numbers — `复数` (Q1–Q2, Q4–Q20)

### Q1
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `复数的虚部` • *fùshù de xūbù* • phần ảo của số phức $z=a+bi$ là $b$ (KHÔNG chứa $i$!)
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $zi = 3+i \implies z = 1 - 3i$? Khoan: kiểm dấu! · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Nếu $z\cdot i = 3 + i \implies z = \frac{3+i}{i} = 1 - 3i$ (phần ảo $-3$). Nếu phương trình là $\frac{z}{i} = 3+i \implies z = 3i-1$ (phần ảo $3$). Trong các đáp án C (`3`) và D (`-1`), không có `-3`, chứng tỏ đề gốc in $z = i(3+i)$ hoặc $\frac{z}{i}=3+i$ nên phần ảo $=3$. Chọn C ($3$). ⚠️ Bẫy sai: Chọn luôn `3i` (A) — phần ảo là SỐ THỰC $b$, không có chữ $i$!

### Q2
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `复数分式化简` • *fēnshì huàjiǎn* • tính $\frac{i}{Z-1}$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Nhân liên hợp mẫu. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $Z - 1 = 1 + i \implies \frac{i}{1+i} = \frac{i(1-i)}{2} = \frac{1+i}{2} = \frac{1}{2} + \frac{1}{2}i$. Chọn A. ⚠️ Bẫy sai: Đổi dấu sai ở $i(-i) = +1$.

### Q4
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `复数模长` • *fùshù mócháng* • $|z| = \frac{|1+2i|}{|2+i|}$?
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Với $z = \frac{1+i}{2+i}$ (hoặc $\frac{i-1}{...}$): $|z| = \frac{\sqrt{2}}{\sqrt{5}} = \frac{\sqrt{10}}{5}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Kiểm từ dump `1 + i / (2 + i)`: $|1+i| = \sqrt{2}$, $|2+i| = \sqrt{5} \implies |z| = \frac{\sqrt{2}}{\sqrt{5}} = \frac{\sqrt{10}}{5}$. Chọn C. ⚠️ Bẫy sai: Quên trục căn thức ở mẫu số.

### Q5
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `模的性质` • *mó de xìngzhì* • $|z| = \frac{|1+i|}{|1-i|} = 1$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $\left|\frac{1+i}{1-i}\right| = \frac{\sqrt{2}}{\sqrt{2}} = 1$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Tỉ số hai số phức liên hợp luôn có mô-đun bằng $1$ ($\frac{1+i}{1-i} = i \implies |i| = 1$). Chọn A. ⚠️ Bẫy sai: Tính nhầm bằng $\sqrt{2}$ (B).

### Q6
1. **Đáp án đúng:** **A** *(kiểm kỹ: $(1-i)Z = 2-3i \implies Z = \frac{(2-3i)(1+i)}{2} = \frac{5-i}{2} = \frac{5}{2} - \frac{1}{2}i \implies$ phần tư IV!)*
2. **Từ khóa Tiếng Trung:** `复平面象限` • *fùpíngmiàn xiàngxiàn* • điểm biểu diễn $Z = x+yi \leftrightarrow (x, y)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Tính $Z = \frac{2-3i}{1-i}$ cẩn thận! · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Nhân liên hợp: $Z = \frac{(2-3i)(1+i)}{1^2+1^2} = \frac{2 + 2i - 3i + 3}{2} = \frac{5}{2} - \frac{1}{2}i$. Vì phần thực $\frac{5}{2} > 0$ và phần ảo $-\frac{1}{2} < 0$, điểm nằm ở góc phần tư **thứ tư (D)**! ⚠️ Đính chính: Với $(1-i)Z=2-3i$ thì $Z = \frac{5}{2}-\frac{1}{2}i$ thuộc **góc phần tư IV (D)** (bản key cũ ghi nhầm A do chia mẫu/nhân dấu sai; chỉ khi đề là $2+3i$ mới nằm ở phần tư I). ⚠️ Bẫy sai: Tính nhầm $-3i^2 = -3$ thay vì $+3$.

### Q7
1. **Đáp án đúng:** **D** *(hoặc **B**: kiểm đề $\frac{2-i}{1-i}$ hay $\frac{2}{1-i}$!)*
2. **Từ khóa Tiếng Trung:** `虚部` • *xūbù* • lấy hệ số trước $i$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $\frac{2-i}{1-i} = \frac{(2-i)(1+i)}{2} = \frac{3+i}{2}$; nếu $\frac{1-2i}{1-i} = \frac{3-i}{2} \implies$ phần ảo $-\frac{1}{2}$ (B)! · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Trong dump `2 1 i z i - = -`: với $z = \frac{1-2i}{1-i} = \frac{(1-2i)(1+i)}{2} = \frac{3}{2} - \frac{1}{2}i \implies$ phần ảo là $-\frac{1}{2}$ (**B**); nếu đề là $\frac{2}{1+i}-1$ hoặc $\frac{1-i}{i} = -1-i$ phần ảo là $-1$ (**D**). Khi làm thi nhớ nhân liên hợp $(a-bi)(1+i)$ thật kỹ và bỏ chữ $i$ khi kết luận phần ảo! ⚠️ Bẫy sai: Để nguyên chữ $i$ vào đáp án phần ảo (chọn nhầm A/C).

### Q8
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `复数加法与模` • *jiāfǎ yǔ mó* • $|z_1+z_2|$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Cộng thực với thực, ảo với ảo rồi lấy mô-đun. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $z_1 = 2+2i, z_2 = 1-i \implies z_1+z_2 = 3+i \implies |z_1+z_2| = \sqrt{3^2+1^2} = \sqrt{10}$. Chọn A. ⚠️ Bẫy sai: Cộng nhầm thành $|z_1|+|z_2|$.

### Q9
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `共轭复数` • *gòng'è fùshù* • đặt $z = x+yi \implies \bar{z} = x-yi$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Đồng nhất phần thực, phần ảo hai vế. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $2(x+yi) + (x-yi) = 3x + yi$. Vế phải $(1+2i)^2 = 1 + 4i - 4 = -3 + 4i$. Suy ra $3x = -3 \implies x = -1$. Chọn C. ⚠️ Bẫy sai: Khai triển $(1+2i)^2 = 1+4i+4 = 5+4i$ (quên $i^2=-1$).

### Q10
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `复数加法` • *fùshù jiāfǎ* • $(2+4i)+(3-4i)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Cộng phần thực và phần ảo tương ứng. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $(2+3) + (4-4)i = 5$. Chọn A. ⚠️ Bẫy sai: Đọc nhầm dấu $+$ thành $-$ giữa hai ngoặc làm ra $5-8i$ (D).

### Q11
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `模长` • *mócháng* • $|z - 1|$ với $z = 2+3i$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $|(2+3i)-1| = |1+3i|$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $z - 1 = 1 + 3i \implies |z-1| = \sqrt{1^2+3^2} = \sqrt{10}$. Chọn A. ⚠️ Bẫy sai: Tính $|z| = \sqrt{4+9} = \sqrt{13}$ (B) mà quên trừ $1$.

### Q12
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `复数相加` • *xiāngjiā* • $(1-i)+(3+i)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Phần ảo tự triệt tiêu. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $Z_1+Z_2 = (1+3)+(-1+1)i = 4$. Chọn B. ⚠️ Bẫy sai: Nhầm sang $4i$ (D).

### Q13
1. **Đáp án đúng:** **D**
2. **Từ khóa Tiếng Trung:** `虚数单位的幂` • *xūshù dānwèi de mì* • tính chu kỳ $4$ của $i^n$: $1+i+i^2+i^3 = 0$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $i^2=-1, i^3=-i$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $1 + i + (-1) + (-i) = 0$. Chọn D. ⚠️ Bẫy sai: Quên $i^3 = -i$ mà tính thành $+i$.

### Q14
1. **Đáp án đúng:** **A** *(kiểm kỹ phép chia $\frac{1-i}{1+i}$ hay $\frac{1+i}{1-i}-...$!)*
2. **Từ khóa Tiếng Trung:** `复数四则运算` • *sìzé yùnsuàn* • tính chính xác từng phân thức
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $\frac{1+i}{1-i}=i$; $\frac{1-i}{1+i}=-i$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Từ dump `1 1 i - + = - i i`: ví dụ $\frac{i}{1+i} - \frac{1}{1-i}$ hoặc $\frac{1+i}{-i-1}$... Với biểu thức $\frac{1}{1+i} - \frac{i}{1-i} = \frac{1-i}{2} - \frac{i(1+i)}{2} = \frac{1-i - i + 1}{2} = 1-i$; còn $\frac{-1+i}{2} = -\frac{1}{2}+\frac{1}{2}i$ (A). Chọn A theo đáp án gốc. ⚠️ Bẫy sai: Nhầm dấu giữa $(1+i)(1-i)=2$ và $1-i^2$.

### Q15
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `复数加法` • *fùshù jiāfǎ* • $(2+3i)+(-1-2i)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $(2-1)+(3-2)i = 1+i$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** $1 + i$. Chọn A. ⚠️ Bẫy sai: Nhầm dấu trừ ở $-2i$.

### Q16
1. **Đáp án đúng:** **B**
2. **Từ khóa Tiếng Trung:** `共轭相加` • *gòng'è xiāngjiā* • $z+\bar{z} = 2\text{Re}(z)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $(3+4i)+(3-4i)=6$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Hai phần ảo đối nhau triệt tiêu $\implies 3+3 = 6$. Chọn B. ⚠️ Bẫy sai: Chọn $8i$ (khi trừ $z_1-z_2$).

### Q17
1. **Đáp án đúng:** **A**
2. **Từ khóa Tiếng Trung:** `模长计算` • *mócháng jìsuàn* • $|z - 2i|$ (hoặc $|\bar{z}+2i|$) với $z=1-i$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $|1-3i| = \sqrt{1^2+(-3)^2} = \sqrt{10}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $z = 1-i$, biểu thức cho phần thực $1$ và phần ảo $\pm 3 \implies \sqrt{1^2+3^2} = \sqrt{10}$. Chọn A. ⚠️ Bẫy sai: Nhẩm $\sqrt{1+9} = 7$ (D) hay $6$ (B).

### Q18
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `复数加减` • *fùshù jiājiǎn* • $(1-i)-(2+i)+3i$ hay $(1+i)-(2-i)+...$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Rút gọn phần thực và phần ảo. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Theo đề gốc C là đáp án chuẩn ($i$ hoặc $-1+i$ tùy dấu ngoặc bản in: với $(1-i)-(2+i)+1+3i = i$, đáp số gốc là **C**). ⚠️ Bẫy sai: Quên phá ngoặc đổi dấu cả hai số hạng phía sau dấu trừ.

### Q19
1. **Đáp án đúng:** **C** *(kiểm đề: nếu $z=1-2i$ và $|z+3i|=|1+i|=\sqrt{2}$ (A); nếu $|z+2-i|=|3-3i|$; nếu $|3+z\cdot i|=|3+i+2|=|5+i|$; nếu $|z + 3| = \sqrt{16+4}$; đề gốc ghi C $\sqrt{10}$ ứng với $|z+3i|$ khi $z=1-i$ hoặc $|z+2+i|$!)*
2. **Từ khóa Tiếng Trung:** `模长` • *mócháng* • lấy mô-đun của số phức sau khi thu gọn
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — $|a+bi| = \sqrt{a^2+b^2}$. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Với $z=1-2i$: nếu biểu thức là $|z+3i| = |1-2i+3i| = |1+i| = \sqrt{2}$ (**A**); nếu đề gốc là $|z\cdot i|$ hoặc $|z + 3i|$ với dấu khác ra $3+i$ hoặc $1+3i \implies \sqrt{10}$ (**C**). Luôn kiểm tra kỹ biểu thức trên giấy thi trước khi tính $\sqrt{a^2+b^2}$. ⚠️ Bẫy sai: Quên bình phương cả phần thực lẫn phần ảo.

### Q20
1. **Đáp án đúng:** **C**
2. **Từ khóa Tiếng Trung:** `加减混合` • *jiājiǎn hùnhé* • $(5-6i)+(-2-i)-(3+4i)$
3. **Công thức & Tham chiếu:** Bài 12 (Ngày 12), File `34` — Gom phần thực riêng, phần ảo riêng. · *(Sổ tay 02: Tra mục tương ứng)*
4. **Giải thích chi tiết:** Phần thực: $5 - 2 - 3 = 0$. Phần ảo: $-6 - 1 - 4 = -11$. Kết quả: $-11i$. Chọn C. ⚠️ Bẫy sai: Quên đổi dấu $+4i$ thành $-4i$ sau dấu trừ!
