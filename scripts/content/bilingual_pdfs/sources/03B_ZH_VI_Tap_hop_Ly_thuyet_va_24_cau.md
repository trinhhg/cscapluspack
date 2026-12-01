# 集合与集合运算（核心理论 + 24道精选题）· Tập hợp & Phép toán Tập hợp (Song ngữ ZH – VI)

> **Tài liệu song ngữ Trung – Việt** chuẩn hóa KaTeX cho Ngày 02 (`03_[VI]` + `04_[ZH]`), thay thế hoàn toàn các ký hiệu toán học bị lỗi font ở bản PDF gốc và đồng bộ 100% với **Hướng dẫn giải `Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md`**.

---

## 第一部分：核心理论与常用数集 · Phần I: Lý thuyết cốt lõi & Tập số chuẩn

### 1. Tập hợp & Cách biểu diễn (`集合与表示法`)
- **Phần tử thuộc tập hợp:** $x \in A$ (`属于` — *shǔyú*); không thuộc: $y \notin A$ (`不属于` — *bù shǔyú*).
- **Tập rỗng (`空集` — *kōngjí*):** $\varnothing$ là tập không chứa phần tử nào. Lưu ý: $\varnothing \subseteq A$ với mọi tập $A$, và $\varnothing \subsetneq A$ với mọi tập $A \ne \varnothing$.
- **Hai cách cho tập hợp:**
  1. **Liệt kê (`列举法`):** $A = \{1, 2, 3\}$.
  2. **Nêu tính chất đặc trưng (`描述法`):** $B = \{x \in \mathbb{R} \mid x^2 - 1 = 0\}$.

### 2. Bảng ký hiệu Tập số hay gặp (`常用数集`) — Chú ý quy ước Trung Quốc!
| Ký hiệu | Tiếng Trung (Pinyin) | Tiếng Việt | Lưu ý bẫy đề CSCA |
| :---: | :--- | :--- | :--- |
| **$\mathbb{N}$** | 自然数集 (*zìránshù jí*) | Số tự nhiên | **Ở Trung Quốc $\mathbb{N} = \{0, 1, 2, \dots\}$ (CÓ số $0$!)** |
| **$\mathbb{N}^*$ / $\mathbb{N}_+$** | 正整数集 (*zhèng zhěngshù jí*) | Số nguyên dương | **$\{1, 2, 3, \dots\}$ (KHÔNG có số $0$!)** |
| **$\mathbb{Z}$** | 整数集 (*zhěngshù jí*) | Số nguyên | $\{\dots, -2, -1, 0, 1, 2, \dots\}$ |
| **$\mathbb{Q}$** | 有理数集 (*yǒulǐshù jí*) | Số hữu tỉ | $\frac{p}{q}$ ($p, q \in \mathbb{Z}, q \ne 0$) |
| **$\mathbb{R}$** | 实数集 (*shíshù jí*) | Số thực | $(-\infty, +\infty)$ |

### 3. Quan hệ bao hàm & Phép toán tập hợp (`集合运算`)
- **Tập con (`子集`) & Tập con thực sự (`真子集`):** Tập hợp có $n$ phần tử có **$2^n$ tập con**, **$2^n - 1$ tập con thực sự**, và **$2^n - 2$ tập con thực sự khác rỗng**.
- **Giao (`交集`):** $A \cap B = \{x \mid x \in A \text{ và } x \in B\}$.
- **Hợp (`并集`):** $A \cup B = \{x \mid x \in A \text{ hoặc } x \in B\}$.
- **Hiệu (`差集`):** $A \setminus B = \{x \mid x \in A \text{ và } x \notin B\}$.
- **Phần bù (`补集`):** $\complement_U A = \{x \mid x \in U \text{ và } x \notin A\}$. *(Khi lấy phần bù trên $\mathbb{R}$, luôn đảo ngoặc `(` $\leftrightarrow$ `[` và `)` $\leftrightarrow$ `]`!)*

---

## 第二部分：24道选择题 · Phần II: 24 Câu Trắc Nghiệm Chuẩn (Kèm CBT & Hướng dẫn giải)

1. 给定集合 $A = \{x + 1 \mid x \in \mathbb{N},\ x \le 5\}$，则集合 $A$ 用列举法表示为（ ）  
   *Cho $A = \{x + 1 \mid x \in \mathbb{N},\ x \le 5\}$. Biểu diễn $A$ bằng phương pháp liệt kê:*  
   A. $\{1, 2, 3, 4\}$ &emsp; B. $\{2, 3, 4, 5\}$ &emsp; C. $\{0, 1, 2, 3, 4, 5\}$ &emsp; D. $\{1, 2, 3, 4, 5, 6\}$
2. 用列举法表示方程 $2x^2 - 5x + 3 = 0$ 的解集为（ ）  
   *Tập nghiệm của phương trình $2x^2 - 5x + 3 = 0$ là:*  
   A. $\{1, 3\}$ &emsp; B. $\left\{1, \frac{2}{3}\right\}$ &emsp; C. $\left\{-1, -\frac{3}{2}\right\}$ &emsp; D. $\left\{1, \frac{3}{2}\right\}$
3. 下列集合中，**不是空集**的是（ ）  
   *Tập hợp nào sau đây KHÔNG phải tập rỗng?*  
   A. $\{x \in \mathbb{R} \mid x^2 - x + 1 = 0\}$ &emsp; B. $\{x \in \mathbb{Q} \mid x^2 = 2\}$ &emsp; C. $\{x \in \mathbb{Z} \mid x^3 = 3\}$ &emsp; D. $\{x \in \mathbb{R} \mid x(x^2 + 3) = 0\}$
4. 设全集 $U = \mathbb{R}$，集合 $A = (2, +\infty)$，则 $\complement_U A =$（ ）  
   *Cho $U = \mathbb{R}$, $A = (2, +\infty)$. Tìm phần bù $\complement_U A$:*  
   A. $(-\infty, 2)$ &emsp; B. $[2, +\infty)$ &emsp; C. $(-\infty, 2]$ &emsp; D. $(2, +\infty)$
5. 已知集合 $A = \{1, 2\}$，$B = \{1, 2, 3, 4\}$，则下列关系正确的是（ ）  
   *Cho $A = \{1, 2\}$, $B = \{1, 2, 3, 4\}$. Khẳng định đúng là:*  
   A. $A \in B$ &emsp; B. $A \subseteq B$ &emsp; C. $B \subseteq A$ &emsp; D. $A = B$
6. 集合 $\{a, b, c\}$ 的**真子集**（tập con thực sự）个数是（ ）  
   *Số tập con thực sự của tập hợp $\{a, b, c\}$ là:*  
   A. $8$ &emsp; B. $6$ &emsp; C. $7$ &emsp; D. $5$
7. 设集合 $A = \{1, 3, 5\}$，$B = \{2, 3, 4, 5\}$，则 $A \cap B =$（ ）  
   *Tìm $A \cap B$:*  
   A. $\{1, 2, 3, 4, 5\}$ &emsp; B. $\{3, 5\}$ &emsp; C. $\{1, 5\}$ &emsp; D. $\{2, 4\}$
8. 已知集合 $A = [-1, 3)$，$B = (0, 5]$，则 $A \cup B =$（ ）  
   *Tìm hợp hai khoảng $A \cup B$:*  
   A. $(0, 3)$ &emsp; B. $[-1, 5]$ &emsp; C. $[-1, 5)$ &emsp; D. $(0, 5]$
9. 设全集 $U = \{1, 2, 3, 4, 5, 6\}$，$A = \{2, 4, 6\}$，则 $\complement_U A =$（ ）  
   *Tìm phần bù $\complement_U A$:*  
   A. $\{2, 4, 6\}$ &emsp; B. $\{1, 3\}$ &emsp; C. $\{3, 5\}$ &emsp; D. $\{1, 3, 5\}$
10. 已知集合 $A = \{x \mid x^2 - 4 \le 0\}$，$B = \{x \mid x > 1\}$，则 $A \cap B =$（ ）  
    *Cho $A = \{x \mid x^2 - 4 \le 0\}$, $B = \{x \mid x > 1\}$. Tìm $A \cap B$:*  
    A. $[-2, 2]$ &emsp; B. $(1, +\infty)$ &emsp; C. $[1, 2]$ &emsp; D. $(1, 2]$
11. 若集合 $A = \{x \mid -1 < x < 2\}$，$B = \{x \mid x < a\}$，且 $A \subseteq B$，则实数 $a$ 的取值范围是（ ）  
    *Để $A \subseteq B$ với $A=(-1,2), B=(-\infty,a)$, điều kiện của $a$ là:*  
    A. $a > 2$ &emsp; B. $a < 2$ &emsp; C. $a \ge 2$ &emsp; D. $a \le -1$
12. 已知集合 $M = \{(x, y) \mid x + y = 3\}$，$N = \{(x, y) \mid x - y = 1\}$，则 $M \cap N =$（ ）  
    *Tìm giao của hai tập hợp điểm $M \cap N$:*  
    A. $\{2, 1\}$ &emsp; B. $(2, 1)$ &emsp; C. $\{(2, 1)\}$ &emsp; D. $\varnothing$
13. 满足 $\{1, 2\} \subseteq M \subsetneq \{1, 2, 3, 4, 5\}$ 的集合 $M$ 的个数为（ ）  
    *Có bao nhiêu tập $M$ thỏa mãn $\{1, 2\} \subseteq M \subsetneq \{1, 2, 3, 4, 5\}$?*  
    A. $8$ &emsp; B. $6$ &emsp; C. $7$ &emsp; D. $15$
14. 若集合 $A = \{1, 3, a^2\}$，$B = \{1, a + 2\}$，且 $B \subseteq A$，则实数 $a$ 的值为（ ）  
    *Cho $A=\{1, 3, a^2\}$, $B=\{1, a+2\}$ và $B \subseteq A$. Tìm $a$:*  
    A. $-1$ hoặc $2$ &emsp; B. $1$ hoặc $-1$ &emsp; C. $2$ &emsp; D. $0$ hoặc $2$
15. 设集合 $A = [0, 4]$，$B = (-\infty, 2) \cup (3, +\infty)$，则 $A \cap (\complement_{\mathbb{R}} B) =$（ ）  
    *Tìm $A \cap (\complement_{\mathbb{R}} B)$:*  
    A. $(2, 3)$ &emsp; B. $[0, 2]$ &emsp; C. $[2, 3]$ &emsp; D. $[3, 4]$
16. 已知集合 $A = \{x \mid x^2 - 3x + 2 = 0\}$，$B = \{x \mid x^2 - 2x + a = 0\}$。若 $A \cup B = A$，则 $a$ 的取值范围是（ ）  
    *Biết $A \cup B = A$, tìm khoảng giá trị tham số $a$:*  
    A. $a \ge 1$ &emsp; B. $a > 1$ &emsp; C. $a = 1$ &emsp; D. $a \le 1$
17. 已知 $A = \{x \in \mathbb{N}^* \mid x \le 4\}$，$B = \{x \in \mathbb{Z} \mid -1 \le x \le 3\}$，则 $A \setminus B =$（ ）  
    *Cho $A = \{x \in \mathbb{N}^* \mid x \le 4\}$, $B = \{x \in \mathbb{Z} \mid -1 \le x \le 3\}$. Tính hiệu $A \setminus B$:*  
    A. $\{4\}$ &emsp; B. $\{0, 4\}$ &emsp; C. $\{-1, 0\}$ &emsp; D. $\{1, 2, 3\}$
18. 某班有 $45$ 名学生，参加数学小组的有 $28$ 人，参加英语小组的有 $25$ 人，两个小组都参加的有 $15$ 人，则两个小组**都不参加**的人数为（ ）  
    *Lớp có $45$ học sinh: $28$ học Toán, $25$ học Anh, $15$ học cả hai. Số học sinh không tham gia nhóm nào là:*  
    A. $5$ &emsp; B. $7$ &emsp; C. $8$ &emsp; D. $10$
19. 集合 $M = \left\{x \;\middle|\; x = \frac{k}{2} + \frac{1}{4},\ k \in \mathbb{Z}\right\}$，$N = \left\{x \;\middle|\; x = \frac{k}{4} + \frac{1}{2},\ k \in \mathbb{Z}\right\}$，则（ ）  
    *So sánh hai tập hợp $M$ và $N$:*  
    A. $M \subsetneq N$ &emsp; B. $N \subsetneq M$ &emsp; C. $M = N$ &emsp; D. $M \cap N = \varnothing$
20. 已知全集 $U = \mathbb{R}$，$A = \{x \mid x < -1 \text{ 或 } x > 2\}$，$B = \{x \mid 0 \le x \le 3\}$，则 $(\complement_U A) \cap B =$（ ）  
    *Tìm $(\complement_U A) \cap B$:*  
    A. $[0, 2]$ &emsp; B. $(-1, 3]$ &emsp; C. $[0, 2)$ &emsp; D. $[-1, 0]$
21. 集合 $P = \{y \mid y = x^2 - 1,\ x \in \mathbb{R}\}$，$Q = \{x \mid y = \sqrt{3 - x}\}$，则 $P \cap Q =$（ ）  
    *Cho $P = \{y \mid y = x^2 - 1\}$, $Q = \{x \mid y = \sqrt{3 - x}\}$. Tìm $P \cap Q$:*  
    A. $[-1, +\infty)$ &emsp; B. $(-\infty, 3]$ &emsp; C. $[-1, 3]$ &emsp; D. $(-1, 3)$
22. 已知集合 $A = \{x \mid ax = 1\}$，$B = \{1, 2\}$。若 $A \subseteq B$，则实数 $a$ 的所有可能取值构成的集合为（ ）  
    *Cho $A = \{x \mid ax = 1\} \subseteq B = \{1, 2\}$. Tập hợp các giá trị của $a$ là:*  
    A. $\left\{0, 1, \frac{1}{2}\right\}$ &emsp; B. $\left\{1, \frac{1}{2}\right\}$ &emsp; C. $\{0, 1\}$ &emsp; D. $\{1, 2\}$
23. 定义集合运算 $A \odot B = \{z \mid z = xy,\ x \in A,\ y \in B\}$。设 $A = \{1, 2\}$，$B = \{0, 2\}$，则集合 $A \odot B$ 的所有元素之和为（ ）  
    *Tổng các phần tử của tập $A \odot B = \{xy \mid x \in \{1, 2\}, y \in \{0, 2\}\}$ là:*  
    A. $4$ &emsp; B. $6$ &emsp; C. $8$ &emsp; D. $2$
24. 已知集合 $A = \{x \mid m - 1 \le x \le 2m + 1\}$，$B = \{x \mid -2 \le x \le 5\}$。若 $A \subseteq B$，则实数 $m$ 的取值范围是（ ）  
    *Tìm $m$ để $A = [m-1, 2m+1] \subseteq B = [-2, 5]$ (chú ý trường hợp $A = \varnothing$!):*  
    A. $(-\infty, 2]$ &emsp; B. $[-1, 2]$ &emsp; C. $(-\infty, -2) \cup [-1, 2]$ &emsp; D. $(-2, 2]$

---

## 第三部分：15道主观综合题 · Phần III: 15 Bài Tự Luận Củng Cố
1. 用列举法表示：$A = \{x \in \mathbb{N} \mid \frac{6}{6 - x} \in \mathbb{N}\}$。
2. 若 $-3 \in \{a - 3,\ 2a - 1,\ a^2 + 1\}$，求实数 $a$ 的值 *(Kiểm tra tính phân biệt phần tử!)*.
3. 设 $A = \{x \mid x^2 - 8x + 15 = 0\}$，$B = \{x \mid ax - 1 = 0\}$，若 $B \subseteq A$，求 $a$ 的集合。
4. 已知 $A = \{x \mid 2a \le x \le a + 3\}$，$B = \{x \mid x < -1 \text{ 或 } x > 5\}$，若 $A \cap B = \varnothing$，求 $a$ 的范围。
5. 设 $A = [a, a + 3]$，$B = (-\infty, -1) \cup (5, +\infty)$，若 $A \cup B = B$，求实数 $a$ 的取值范围。
6. 已知 $A = \{x \mid -2 \le x \le 5\}$，$B = \{x \mid m + 1 \le x \le 2m - 1\}$，且 $B \ne \varnothing$，$B \subseteq A$，求 $m$ 的范围。
7. 设 $U = \mathbb{R}$，$A = \{x \mid x^2 + px + 12 = 0\}$，$B = \{x \mid x^2 - 5x + q = 0\}$，若 $(\complement_U A) \cap B = \{2\}$，$A \cap (\complement_U B) = \{4\}$，求 $p, q$。
8. 已知集合 $A = \{x \mid 1 \le x \le 4\}$，$B = \{x \mid a < x < 2a + 1\}$，求 $A \cap B$（按 $a$ 分类讨论）。
9. 证明：对于任意两个有限集 $A, B$，都有 $n(A \cup B) = n(A) + n(B) - n(A \cap B)$。
10. 某年级 $100$ 名学生选修：物理 $56$ 人，化学 $48$ 人，生物 $42$ 人；同时选物理和化学的有 $22$ 人，物理和生物 $18$ 人，化学和生物 $16$ 人，三科全选 $6$ 人。求一科都没选的人数。
11. 已知集合 $M = \{x \mid x = 2n + 1,\ n \in \mathbb{Z}\}$，$P = \{x \mid x = 4k \pm 1,\ k \in \mathbb{Z}\}$，判断 $M$ 与 $P$ 的关系。
12. 设 $A = \{x \mid x^2 - 3x + 2 = 0\}$，$B = \{x \mid x^2 + 2(a+1)x + a^2 - 5 = 0\}$，若 $A \cap B = \{2\}$，求 $a$ 的值；若 $A \cup B = A$，求 $a$ 的取值范围。
13. 已知集合 $A = \{x \mid |x - a| \le 4\}$，$B = \{x \mid (x - 2)(x - 3) > 0\}$，若 $A \cup B = \mathbb{R}$，求实数 $a$ 的取值范围。
14. 设集合 $A = \left\{(x, y) \;\middle|\; y = ax + 1\right\}$，$B = \left\{(x, y) \;\middle|\; y = |x|\right\}$，若 $A \cap B$ 中**恰有 $2$ 个元素**，求 $a$ 的取值范围。
15. 已知集合 $S = \{1, 2, 3, 4, 5\}$，写出所有满足 $A \cup B = S$ 且 $A \cap B = \varnothing$ 的无序集合对 $\{A, B\}$ 的个数。
