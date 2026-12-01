# 概率与统计专题（期望·方差·古典概型）· Xác suất & Thống kê (Lý thuyết & 7 câu Drill)

> **Tài liệu song ngữ Trung – Việt** biên soạn từ `30_[VI]_Xac_suat_Thong_ke_Ly_thuyet_va_7_cau_drill.pdf`. Tra Hướng dẫn giải chi tiết tại `Giai_30_XSTK_7_cau_drill.md`.

---

## 第一部分：期望与方差 · Phần I: Kỳ vọng & Phương sai (Expectation & Variance)

### 1. 核心公式 · Lý thuyết cốt lõi
Cho biến ngẫu nhiên (**随机变量**) $X$ và các hằng số $a, b$:
- **数学期望 (Kỳ vọng / Mean):** $E(aX + b) = aE(X) + b$
- **方差 (Phương sai / Variance):** $D(aX + b) = a^2 D(X)$ *(Chú ý: hệ số $a$ phải **bình phương**, hằng số $b$ biến mất! Phương sai $\ge 0$)*
- **方差定义式 (Công thức gốc):** $D(X) = E(X^2) - [E(X)]^2$
- **标准差 (Độ lệch chuẩn):** $\sigma(X) = \sqrt{D(X)}$

### 2. 典型例题 · Ví dụ minh họa
- **例1 (Bảng phân phối):** Cho $X \in \{-1, 0, 2\}$ với xác suất tương ứng $P \in \{0.2, 0.3, 0.5\}$.
  - $E(X) = (-1)(0.2) + 0(0.3) + 2(0.5) = 0.8$
  - $E(X^2) = (-1)^2(0.2) + 0^2(0.3) + 2^2(0.5) = 2.2 \implies D(X) = 2.2 - 0.8^2 = 1.56$.
- **例2 (Biến đổi tuyến tính):** Biết $E(X)=2,\ D(X)=3$. Tính $E(3-4X) = 3 - 4(2) = -5$; $D(3-4X) = (-4)^2 D(X) = 16 \cdot 3 = 48$.
- **例3 (Bài toán ngược):** Cho $E(2X-3)=5$ và $E(X^2)=20$. Suy ra $2E(X)-3=5 \Rightarrow E(X)=4 \Rightarrow D(X)=20-4^2=4 \Rightarrow \sigma(X)=2$.

---

## 第二部分：概率计算 · Phần II: Tính xác suất (Probability Calculation)

1. **核心法则 · Quy tắc cốt lõi:**
   - **乘法原理 (Quy tắc nhân):** Biến cố đồng thời/độc lập (**相互独立事件**): $P(A\cap B) = P(A)\cdot P(B)$.
   - **加法原理 (Quy tắc cộng):** Biến cố xung khắc (**互斥事件**): $P(A\cup B) = P(A) + P(B)$.
   - **对立事件 / 补集法 (Biến cố đối — gặp từ "Ít nhất / 至少"):** $P(A) = 1 - P(\overline{A})$.
2. **例4 (Chọn bi dùng $C_n^k$):** Hộp có 4 bi Đỏ, 6 bi Xanh, lấy 3 bi ($C_{10}^3 = 120$):
   - a) 2 Đỏ, 1 Xanh: $P(A) = \frac{C_4^2 C_6^1}{120} = \frac{36}{120} = 0.3$.
   - b) Ít nhất 1 Đỏ: $P(B) = 1 - \frac{C_6^3}{120} = 1 - \frac{20}{120} = \frac{5}{6}$.
3. **例5 (Độc lập):** Hai xạ thủ bắn độc lập với xác suất trúng $0.7$ và $0.8$:
   - a) Cả hai trúng: $0.7 \times 0.8 = 0.56$.
   - b) Đúng 1 người trúng: $0.7\times 0.2 + 0.3\times 0.8 = 0.38$.

---

## 第三部分：7道专项练习题 · Phần III: 7 Câu rèn luyện (Song ngữ ZH – VI)

### Level 1: Nhận biết & Thông hiểu
1. 已知随机变量 $X$ 满足 $E(X) = 4$ 且 $D(X) = 9$，则 $D(2X + 5)$ 的值为 ( )  
   *Cho biến ngẫu nhiên $X$ có $E(X) = 4$ và $D(X) = 9$. Giá trị của $D(2X + 5)$ là:*  
   **A.** $13$ &emsp; **B.** $23$ &emsp; **C.** $18$ &emsp; **D.** $36$

2. 抛掷一枚质地均匀的骰子，朝上一面的点数能被 $3$ 整除的概率为 ( )  
   *Gieo một con xúc xắc cân đối. Xác suất để nhận được mặt có số chấm chia hết cho $3$ là:*  
   **A.** $\frac{1}{6}$ &emsp; **B.** $\frac{1}{3}$ &emsp; **C.** $\frac{1}{2}$ &emsp; **D.** $\frac{2}{3}$

### Level 2: Vận dụng
3. 设离散型随机变量 $X$ 的分布列如下，若使其为合法的概率分布，则 $m =$ ( )  
   *Cho $X$ có bảng phân phối xác suất sau, tìm $m$ để bảng phân phối hợp lệ:*  
   | $X$ | $1$ | $2$ | $3$ |
   | :---: | :---: | :---: | :---: |
   | $P$ | $0.2$ | $m$ | $0.4$ |  
   **A.** $0.2$ &emsp; **B.** $0.3$ &emsp; **C.** $0.4$ &emsp; **D.** $0.5$

4. 某班有 $20$ 名男生和 $10$ 名女生。随机选取 $2$ 人，选到 $1$ 名男生和 $1$ 名女生的概率为 ( )  
   *Một lớp có 20 nam và 10 nữ. Chọn ngẫu nhiên 2 người. Xác suất chọn được 1 nam và 1 nữ là:*  
   **A.** $\frac{C_{20}^1 + C_{10}^1}{C_{30}^2}$ &emsp; **B.** $\frac{C_{20}^1 \cdot C_{10}^1}{C_{30}^2}$ &emsp; **C.** $\frac{A_{20}^1 \cdot A_{10}^1}{A_{30}^2}$ &emsp; **D.** $1 - \frac{C_{20}^2}{C_{30}^2}$

5. 设 $A, B$ 为两个互斥事件，已知 $P(A) = 0.3,\ P(B) = 0.4$，则 $P(A \cup B) =$ ( )  
   *Cho hai biến cố $A$ và $B$ xung khắc. Biết $P(A)=0.3,\ P(B)=0.4$. Tính $P(A\cup B)$:*  
   **A.** $0.12$ &emsp; **B.** $0.7$ &emsp; **C.** $0.58$ &emsp; **D.** $0.1$

### Level 3: Vận dụng cao
6. 已知随机变量 $X$ 满足 $E(3 - X) = 5$ 且 $E(X^2) = 13$，求 $X$ 的标准差 $\sigma(X)$。  
   *Cho biến ngẫu nhiên $X$ thỏa mãn $E(3 - X) = 5$ và $E(X^2) = 13$. Tính độ lệch chuẩn của $X$.*

7. 三名射手独立向同一目标射击，击中目标的概率分别为 $0.6,\ 0.7,\ 0.8$。求至少有一名射手击中目标的概率。  
   *Ba xạ thủ cùng bắn vào bia độc lập với xác suất trúng lần lượt là $0.6,\ 0.7,\ 0.8$. Tính xác suất để có ít nhất một xạ thủ bắn trúng bia.*
