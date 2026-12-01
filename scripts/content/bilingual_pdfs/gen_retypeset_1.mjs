import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPdfDoc, appendQuickAnswerFromSolution } from '../../lib/build_bilingual_pdfs.mjs';
import { renderMathMarkdown } from '../../lib/render_html.mjs';

const pdf04 = `
> **Tiếng Trung chuyên đề Tập hợp — 本文件专攻中文题型（集合与集合运算）**  
> Đã hiệu đính toàn bộ ký hiệu toán học chuẩn LaTeX, loại bỏ lỗi dịch máy và phần phụ lục thừa.

## 一、核心概念与数集 (Lý thuyết & Tập số)

1. **元素与集合 (Phần tử & Tập hợp):** $x \\in A$ (thuộc / 属于), $y \\notin A$ (không thuộc / 不属于).  
2. **常用数集 (Tập số hay gặp):**
   - $\\mathbb{N}^*$ (hoặc $\\mathbb{N}_+$): Chính số nguyên dương $\\{1, 2, 3, \\dots\\}$ (*正整数集*).
   - $\\mathbb{N}$: Tập số tự nhiên $\\{0, 1, 2, 3, \\dots\\}$ (*自然数集*).
   - $\\mathbb{Z}$: Tập số nguyên (*整数集*).
   - $\\mathbb{Q}$: Tập số hữu tỉ (*有理数集*, dạng $\\frac{a}{b}$ với $a,b \\in \\mathbb{Z}, b \\ne 0$).
   - $\\mathbb{R}$: Tập số thực (*实数集*). Quan hệ bao hàm: $\\mathbb{N}^* \\subset \\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.
3. **空集与子集 (Tập rỗng & Tập con):** Tập có $n$ phần tử có $2^n$ tập con (*子集*), $2^n - 1$ tập con thực sự (*真子集*), $2^n - 2$ tập con thực sự khác rỗng (*非空真子集*). Lưu ý: $a \\in A$ dùng cho phần tử, $\\{a\\} \\subseteq A$ dùng cho tập hợp.

| 名称 (Tên gọi) | 区间记法 (Khoảng/Đoạn) | 集合表示 (Biểu diễn tập) | Lưu ý ngoặc |
| :--- | :--- | :--- | :--- |
| 闭区间 (Đoạn) | $[a, b]$ | $\\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$ | Lấy cả $a$ và $b$ |
| 开区间 (Khoảng) | $(a, b)$ | $\\{x \\in \\mathbb{R} \\mid a < x < b\\}$ | Không lấy $a, b$ |
| 半开半闭区间 | $[a, b),\\ (a, b]$ | $\\{x \\mid a \\le x < b\\},\\ \\{x \\mid a < x \\le b\\}$ | $\\pm\\infty$ luôn dùng $( )$ |
| 交集 / 并集 / 差集 / 补集 | $A\\cap B,\\ A\\cup B,\\ A\\setminus B,\\ \\complement_U A$ | Giao / Hợp / Hiệu / Phần bù | Vẽ trục số khi làm bài |

---

## 二、选择题练习 (24 Câu Trắc Nghiệm — Chuẩn hóa ký hiệu)
1. 给定集合 $A = \\{x + 1 \\mid x \\in \\mathbb{N},\\ x \\le 5\\}$。集合 $A$ 是（ ）  
   A. $\\{1,2,3,4,5\\}$ &emsp; B. $\\{0,1,2,3,4,5,6\\}$ &emsp; C. $\\{0,1,2,3,4,5\\}$ &emsp; D. $\\{1,2,3,4,5,6\\}$
2. 用列举法表示集合 $X = \\{x \\in \\mathbb{R} \\mid 2x^2 - 5x + 3 = 0\\}$（ ）。  
   A. $\\{0\\}$ &emsp; B. $\\{1\\}$ &emsp; C. $\\{\\frac{3}{2}\\}$ &emsp; D. $\\{1, \\frac{3}{2}\\}$
3. 在下列集合中，哪个集合非空？（ ）  
   A. $\\{x \\in \\mathbb{R} \\mid x^2 + x + 1 = 0\\}$ &emsp; B. $\\{x \\in \\mathbb{Q} \\mid x^2 - 2 = 0\\}$ &emsp; C. $\\{x \\in \\mathbb{Z} \\mid (x^3-3)(x^2+1)=0\\}$ &emsp; D. $\\{x \\in \\mathbb{R} \\mid x(x^2+3)=0\\}$
4. 设全集为 $\\mathbb{R}$，集合 $A = (2, +\\infty)$。此时补集 $\\complement_{\\mathbb{R}} A$ 为（ ）  
   A. $[2, +\\infty)$ &emsp; B. $(2, +\\infty)$ &emsp; C. $(-\\infty, 2]$ &emsp; D. $(-\\infty, -2]$
5. 设集合 $A = \\{1, 2\\},\\ B = \\{1, 2, 3\\}$，下列表示 $A$ 是 $B$ 的子集的记法正确的是（ ）  
   A. $A \\in B$ &emsp; B. $A \\subseteq B$ &emsp; C. $B \\subseteq A$ &emsp; D. $A = B$
6. 设集合 $X = \\{a, b, c\\}$。$X$ 的子集个数是（ ）  
   A. $4$ &emsp; B. $6$ &emsp; C. $8$ &emsp; D. $12$
7. 设集合 $A = \\{1, 2, 5, 7\\}$ 和 $B = \\{1, 2, 3\\}$。共有多少个集合 $X$ 满足 $X \\subseteq A$ 且 $X \\subseteq B$？（ ）  
   A. $2$ &emsp; B. $4$ &emsp; C. $6$ &emsp; D. $8$
8. 在下列集合中，哪个集合恰有两个子集？（ ）  
   A. $\\{x, y\\}$ &emsp; B. $\\{x\\}$ &emsp; C. $\\{\\varnothing, x\\}$ &emsp; D. $\\{\\varnothing, x, y\\}$
9. 设集合 $X = \\{1, 5\\}$，$Y = \\{1, 3, 5\\}$。集合 $X \\cap Y$ 是（ ）  
   A. $\\{1\\}$ &emsp; B. $\\{1, 3\\}$ &emsp; C. $\\{1, 3, 5\\}$ &emsp; D. $\\{1, 5\\}$
10. 设集合 $X = \\{a, b\\}$，$Y = \\{a, b, c\\}$。$X \\cup Y$ 是（ ）  
    A. $\\{a, b, c, d\\}$ &emsp; B. $\\{a, b\\}$ &emsp; C. $\\{c\\}$ &emsp; D. $\\{a, b, c\\}$
11. 设两个非空集合 $A$ 和 $B$ 满足 $A \\subsetneqq B$。下列命题中，哪一个是**错误**的？（ ）  
    A. $A \\setminus B = \\varnothing$ &emsp; B. $A \\cap B = A$ &emsp; C. $B \\setminus A = B$ &emsp; D. $A \\cup B = B$
12. 设集合 $A = \\{2, 4, 6, 9\\}$，$B = \\{1, 2, 3, 4\\}$。下列哪个集合等于 $A \\setminus B$？（ ）  
    A. $\\{1, 2, 3, 5\\}$ &emsp; B. $\\{1, 2, 3, 4, 6, 9\\}$ &emsp; C. $\\{6, 9\\}$ &emsp; D. $\\varnothing$
13. 设集合 $A = \\{x \\in \\mathbb{R} \\mid x^2 - 7x + 6 = 0\\}$，$B = \\{x \\in \\mathbb{N} \\mid x < 4\\}$。此时正确的是（ ）  
    A. $A \\cup B = A$ &emsp; B. $A \\cap B = A \\cup B$ &emsp; C. $A \\setminus B \\subset A$ &emsp; D. $B \\setminus A = \\varnothing$
14. 使用区间符号表示集合 $A = \\{x \\in \\mathbb{R} \\mid 4 \\le x \\le 9\\}$：（ ）  
    A. $[4, 9]$ &emsp; B. $(4, 9]$ &emsp; C. $[4, 9)$ &emsp; D. $(4, 9)$
15. 设集合 $A = (-\\infty, -1]$，$B = (-2, +\\infty)$。此时 $A \\cup B$ 为（ ）  
    A. $(-2, +\\infty)$ &emsp; B. $(-2, -1]$ &emsp; C. $\\mathbb{R}$ &emsp; D. $\\varnothing$
16. 设两个集合 $A = [-5, 3)$，$B = (1, +\\infty)$。此时 $A \\cap B$ 为（ ）  
    A. $(1, 3)$ &emsp; B. $(1, 3]$ &emsp; C. $[-5, +\\infty)$ &emsp; D. $[-5, 1]$
17. 给定集合 $A = (1, 5]$，$B = (2, 7]$。集合 $A \\setminus B$ 是（ ）  
    A. $(1, 2]$ &emsp; B. $(2, 5)$ &emsp; C. $(-1, 7]$ &emsp; D. $(-1, 2)$
18. 给定三个集合 $A = [-2, 2]$，$B = [1, 5]$，$C = [0, 1)$。此时 $(A \\setminus B) \\cap C$ 为（ ）  
    A. $\\{0, 1\\}$ &emsp; B. $[0, 1)$ &emsp; C. $(-2, 1)$ &emsp; D. $[-2, 5]$
19. 设 $A = \\{x \\in \\mathbb{N} \\mid x + 3 < 4 + 2x\\}$，$B = \\{x \\in \\mathbb{N} \\mid 5x - 3 < 4x - 1\\}$。同时属于 $A$ 和 $B$ 的所有自然数是（ ）  
    A. $0$ 和 $1$ &emsp; B. $1$ &emsp; C. $0$ &emsp; D. 没有
20. 设 $A = [-4, 7]$，$B = (-\\infty, -2) \\cup (3, +\\infty)$。此时 $A \\cap B$ 为（ ）  
    A. $[-4, -2) \\cup (3, 7]$ &emsp; B. $[-4, -2) \\cup (3, 7)$ &emsp; C. $(-\\infty, 2] \\cup (3, +\\infty)$ &emsp; D. $(-\\infty, -2) \\cup [3, +\\infty)$
21. 设 $A = (-\\infty, -2]$，$B = [3, +\\infty)$，$C = (0, 4)$。此时 $(A \\cup B) \\cap C$ 为（ ）  
    A. $[3, 4]$ &emsp; B. $(-\\infty, -2] \\cup (3, +\\infty)$ &emsp; C. $[3, 4)$ &emsp; D. $(-\\infty, -2) \\cup [3, +\\infty)$
22. 设 $A = \\{x \\in \\mathbb{R} \\mid x + 2 \\ge 0\\}$，$B = \\{x \\in \\mathbb{R} \\mid 5 - x \\ge 0\\}$。此时 $A \\cap B$ 为（ ）  
    A. $[-2, 5]$ &emsp; B. $[-2, 6]$ &emsp; C. $[-5, 2]$ &emsp; D. $(-2, +\\infty)$
23. 给定两个集合 $A = [-2, 7)$，$B = (1, 9]$。求 $A \\cup B$：（ ）  
    A. $(1, 7)$ &emsp; B. $[-2, 9]$ &emsp; C. $[-2, 1)$ &emsp; D. $(7, 9]$
24. 设 $A = (-1, 5]$，$B = (2, 7)$。求 $A \\setminus B$：（ ）  
    A. $(-1, 2]$ &emsp; B. $(2, 5]$ &emsp; C. $(-1, 7)$ &emsp; D. $(-1, 2)$

---

## 三、综合不等式与极值巩固练习 (15 Bài Tự Luận Ngắn)

1. 设 $A = [-4, 3)$，$B = (1, +\\infty)$，求：(a) $A \\cup B$；(b) $A \\cap B$。
2. 设 $M = (-\\infty, 2]$，$N = [-2, 5]$，求：(a) $M \\setminus N$；(b) $\\complement_{\\mathbb{R}}(M \\cap N)$。
3. 设 $A = [m, m + 2]$ 且 $B = [1, 4]$。求使 $A \\subseteq B$ 成立的所有实数 $m$ 的取值范围。
4. 用列举法表示集合 $A = \\{x \\in \\mathbb{Z} \\mid 2x^2 - 5x + 2 \\le 0\\}$。
5. 设 $S = \\{x \\in \\mathbb{Z} \\mid -3 < x \\le 2\\}$，$T = \\{x \\in \\mathbb{N} \\mid x < 4\\}$，求 $S \\cap T$ 的元素个数。
6. 计算满足不等式 $|x - 1| \\le 2$ 的所有整数 $x$ 的平方和。
7. 解不等式 $(x - 1)(3 - 2x) \\ge 0$。
8. 解不等式 $\\frac{x + 1}{2x - 3} \\le 0$。
9. 解分式不等式 $\\frac{x + 1}{x - 2} \\ge 1$（严禁直接交叉相乘）。
10. 解绝对值不等式 $|3x - 1| \\le 5$。
11. 解绝对值不等式 $|2x + 5| > 7$。
12. 求不等式 $|x^2 - 4x| < 0$ 的解集。
13. 已知 $x > 0$，求函数 $y = x + \\frac{16}{x}$ 的最小值。
14. 已知 $x > 0$，求表达式 $P = \\frac{x^2 + 4x + 4}{x}$ 的最小值。
15. 已知 $x > 2$，求函数 $f(x) = x + \\frac{1}{x - 2}$ 的最小值。
`;

const pdf06 = `
> **Tiếng Trung chuẩn — 不等式与函数强化训练（50 题）**  
> Đã khôi phục công thức chuẩn cho Câu 12, 16, 24, 25, 27, 35, 45, 47, 48, 50 và đối chiếu khớp với <code>05_[EN]</code>.

## 选择题（共 50 题，每题仅选一个最佳答案）
1. 已知集合 $A = \\{1, 2, 3\\}$，$B = \\{2, 3, 4\\}$。则 $A \\cap B =$（ ）  
   A. $\\{2, 3\\}$ &emsp; B. $\\{1, 2, 3, 4\\}$ &emsp; C. $\\{1, 4\\}$ &emsp; D. $\\{2\\}$
2. 函数 $y = \\sqrt{x - 2}$ 的定义域是（ ）  
   A. $(2, +\\infty)$ &emsp; B. $[2, +\\infty)$ &emsp; C. $(-\\infty, 2]$ &emsp; D. $(0, +\\infty)$
3. $x^2 - 1 < 0$ 的解集是（ ）  
   A. $(-1, 1)$ &emsp; B. $(-\\infty, -1) \\cup (1, +\\infty)$ &emsp; C. $(0, 1)$ &emsp; D. $[-1, 1]$
4. 下列哪个函数是偶函数？（ ）  
   A. $y = x^2$ &emsp; B. $y = x^3$ &emsp; C. $y = x + 1$ &emsp; D. $y = \\cos x$ *(Chú ý: cả A và D đều chẵn; ưu tiên theo đề gốc A)*
5. 若 $f(x) = 2x + 3$，则 $f(3) =$（ ）  
   A. $6$ &emsp; B. $9$ &emsp; C. $3$ &emsp; D. $0$
6. 函数 $y = 2^x$ 在 $\\mathbb{R}$ 上的单调性是（ ）  
   A. 单调递增 &emsp; B. 单调递减 &emsp; C. 先增后减 &emsp; D. 先减后增
7. 已知 $M = \\{x \\mid x > 0\\}$。哪个数属于 $M$？（ ）  
   A. $-1$ &emsp; B. $0$ &emsp; C. $2$ &emsp; D. $-2$
8. 不等式 $\\frac{x - 1}{x + 2} \\le 0$ 的解集是（ ）  
   A. $[-2, 1]$ &emsp; B. $(-2, 1]$ &emsp; C. $(-\\infty, -2) \\cup [1, +\\infty)$ &emsp; D. $[1, +\\infty)$
9. 函数 $y = \\log_2 x$ 的定义域是（ ）  
   A. $(0, +\\infty)$ &emsp; B. $[0, +\\infty)$ &emsp; C. $(-\\infty, +\\infty)$ &emsp; D. $(1, +\\infty)$
10. 若 $a > b$ 且 $c > 0$，则下列哪个不等式成立？（ ）  
    A. $ac < bc$ &emsp; B. $ac > bc$ &emsp; C. $a - c < b - c$ &emsp; D. $\\frac{a}{c} < \\frac{b}{c}$
11. 函数 $y = x^2 + 1$ 的值域是（ ）  
    A. $(0, +\\infty)$ &emsp; B. $[1, +\\infty)$ &emsp; C. $[0, +\\infty)$ &emsp; D. $\\mathbb{R}$
12. 不等式 $|x| < 2$ 的解集是（ ）  
    A. $(0, 2)$ &emsp; B. $(-2, 2)$ &emsp; C. $(-\\infty, -2) \\cup (2, +\\infty)$ &emsp; D. $[-2, 2]$
13. 哪个函数与 $y = x$ 完全相同？（ ）  
    A. $y = (\\sqrt{x})^2$ &emsp; B. $y = \\sqrt{x^2}$ &emsp; C. $y = \\sqrt[3]{x^3}$ &emsp; D. $y = \\frac{x^2}{x}$
14. 函数 $f(x) = 3x - 1$ 的反函数是（ ）  
    A. $y = \\frac{x + 1}{3}$ &emsp; B. $y = \\frac{x - 1}{3}$ &emsp; C. $y = 3x + 1$ &emsp; D. $y = \\frac{1}{3x - 1}$
15. 不等式 $x^2 + 2x + 1 > 0$ 的解集是（ ）  
    A. $\\{x \\mid x \\ne -1\\}$ &emsp; B. $\\mathbb{R}$ &emsp; C. $\\varnothing$ &emsp; D. $\\{x \\mid x > -1\\}$
16. 函数 $y = \\frac{1}{x - 1}$ 的定义域是（ ）  
    A. $\\{x \\mid x \\ne 1\\}$ &emsp; B. $\\{x \\mid x > 1\\}$ &emsp; C. $\\{x \\mid x \\ne 0\\}$ &emsp; D. $\\{x \\mid x < 1\\}$
17. 不等式 $-x^2 + 4x > 0$ 的解集是（ ）  
    A. $(0, 4)$ &emsp; B. $(-\\infty, 0) \\cup (4, +\\infty)$ &emsp; C. $(0, 2)$ &emsp; D. $(-4, 0)$
18. 哪个点位于函数 $y = 2x$ 的图像上？（ ）  
    A. $(1, 1)$ &emsp; B. $(1, 2)$ &emsp; C. $(2, 1)$ &emsp; D. $(0, 1)$
19. 若 $2^x = 8$，则 $x =$（ ）  
    A. $2$ &emsp; B. $3$ &emsp; C. $4$ &emsp; D. $1$
20. 函数 $y = \\sin x$ 的最小正周期是（ ）  
    A. $\\pi$ &emsp; B. $2\\pi$ &emsp; C. $4\\pi$ &emsp; D. $\\frac{\\pi}{2}$
21. 不等式 $|x - 2| < 1$ 的解集是（ ）  
    A. $(1, 3)$ &emsp; B. $(-\\infty, 1) \\cup (3, +\\infty)$ &emsp; C. $(3, +\\infty)$ &emsp; D. $(-\\infty, 1)$
22. 函数 $f(x) = \\sqrt{x + 1} + \\sqrt{1 - x}$ 的定义域是（ ）  
    A. $[-1, 1]$ &emsp; B. $(-\\infty, 1]$ &emsp; C. $[-1, +\\infty)$ &emsp; D. $\\varnothing$
23. 若 $a < b < 0$，则 $a^2$ 与 $b^2$ 的大小关系是（ ）  
    A. $a^2 < b^2$ &emsp; B. $a^2 > b^2$ &emsp; C. $a^2 = b^2$ &emsp; D. 无法确定
24. 函数 $y = \\left(\\frac{1}{3}\\right)^x$ 在 $\\mathbb{R}$ 上是（ ）  
    A. 递增函数 &emsp; B. 递减函数 &emsp; C. 常函数 &emsp; D. 先减后增
25. 对数方程 $\\log_3 x = 2$ 的解是（ ）  
    A. $6$ &emsp; B. $8$ &emsp; C. $9$ &emsp; D. $5$
26. 若 $A = \\{1, 3, 5\\}$，$B = \\{1, 3\\}$，则 $A \\cup B =$（ ）  
    A. $\\{1, 3\\}$ &emsp; B. $\\{5\\}$ &emsp; C. $\\{1, 3, 5\\}$ &emsp; D. $\\{1, 3, 5, 1, 3\\}$
27. 分式不等式 $\\frac{x}{x - 3} \\ge 0$ 的解集是（ ）  
    A. $(0, 3)$ &emsp; B. $(-\\infty, 0] \\cup (3, +\\infty)$ &emsp; C. $[0, 3)$ &emsp; D. $(-\\infty, 0) \\cup (3, +\\infty)$
28. 函数 $y = \\ln(2x - 4)$ 的定义域是（ ）  
    A. $(2, +\\infty)$ &emsp; B. $[2, +\\infty)$ &emsp; C. $(4, +\\infty)$ &emsp; D. $(0, +\\infty)$
29. 设 $A = \\{x \\mid -1 < x < 3\\}$，$B = \\{x \\mid x > 0\\}$。则 $A \\cap B =$（ ）  
    A. $(0, 3)$ &emsp; B. $(-1, 0)$ &emsp; C. $(-1, +\\infty)$ &emsp; D. $(0, +\\infty)$
30. 哪个函数在 $(0, +\\infty)$ 上是递增的？（ ）  
    A. $y = \\frac{1}{x}$ &emsp; B. $y = -x + 2$ &emsp; C. $y = x^2$ &emsp; D. $y = |x - 2|$
31. 已知 $f(x) = x^2 + bx + c$，且 $f(0) = 1$。则 $c =$（ ）  
    A. $0$ &emsp; B. $1$ &emsp; C. $-1$ &emsp; D. $2$
32. 不等式 $(x - 1)(x - 2) < 0$ 的解集是（ ）  
    A. $(-\\infty, 1) \\cup (2, +\\infty)$ &emsp; B. $(1, 2)$ &emsp; C. $[1, 2]$ &emsp; D. $\\{1, 2\\}$
33. 函数 $y = 3^x$ 与 $y = \\log_3 x$ 的图像关于（ ）对称。  
    A. 原点 &emsp; B. $x$ 轴 &emsp; C. $y$ 轴 &emsp; D. 直线 $y = x$
34. 若 $x > y$ 且 $z < 0$，则下列不等式成立的是（ ）  
    A. $xz > yz$ &emsp; B. $xz < yz$ &emsp; C. $x + z < y + z$ &emsp; D. $\\frac{x}{z} > \\frac{y}{z}$
35. 函数 $y = \\frac{1}{4 - x^2}$ 的定义域是（ ）  
    A. $\\{-2, 2\\}$ &emsp; B. $[-2, 2]$ &emsp; C. $(-\\infty, -2) \\cup (2, +\\infty)$ &emsp; D. $\\{x \\mid x \\ne \\pm 2\\}$
36. 设 $U = \\{1, 2, 3, 4, 5\\}$，$A = \\{1, 3\\}$。在 $U$ 中，$A$ 的补集 $\\complement_U A$ 是（ ）  
    A. $\\{2, 4\\}$ &emsp; B. $\\{2, 4, 5\\}$ &emsp; C. $\\{5\\}$ &emsp; D. $\\{1, 3\\}$
37. 不等式 $x^2 + 4x + 4 \\le 0$ 的解集是（ ）  
    A. $\\varnothing$ &emsp; B. $\\{-2\\}$ &emsp; C. $\\mathbb{R}$ &emsp; D. $(-\\infty, -2]$
38. 函数 $f(x) = x^3$ 属于（ ）  
    A. 偶函数 &emsp; B. 奇函数 &emsp; C. 既非奇函数也非偶函数 &emsp; D. 既是奇函数又是偶函数
39. 若 $f(x) = \\frac{2x}{x + 1}$，则 $f(1) =$（ ）  
    A. $1$ &emsp; B. $0$ &emsp; C. $2$ &emsp; D. $-1$
40. 不等式 $|x - 1| > 2$ 的解集是（ ）  
    A. $(3, +\\infty)$ &emsp; B. $(-\\infty, -1) \\cup (3, +\\infty)$ &emsp; C. $(-1, 3)$ &emsp; D. $(1, 3)$
41. 函数 $y = 2^{-x}$ 的图像经过点（ ）  
    A. $(0, 0)$ &emsp; B. $(0, 1)$ &emsp; C. $(1, 2)$ &emsp; D. $(-1, 1)$
42. 若 $a < 0$，则一元一次不等式 $ax + b > 0$ 的解为（ ）  
    A. $x > -\\frac{b}{a}$ &emsp; B. $x < -\\frac{b}{a}$ &emsp; C. $x > \\frac{b}{a}$ &emsp; D. $x < \\frac{b}{a}$
43. 函数 $y = \\sqrt{x(x - 1)}$ 的定义域是（ ）  
    A. $(0, 1)$ &emsp; B. $[0, 1]$ &emsp; C. $(-\\infty, 0] \\cup [1, +\\infty)$ &emsp; D. $(-\\infty, 0) \\cup (1, +\\infty)$
44. 下列哪个函数的值域是 $(0, +\\infty)$？（ ）  
    A. $y = \\sqrt{x}$ &emsp; B. $y = x^2 + 1$ &emsp; C. $y = 2^x$ &emsp; D. $y = \\log_2 x$
45. 分式不等式 $\\frac{1}{x - 2} \\ge 1$ 的解集是（ ）  
    A. $(2, 3]$ &emsp; B. $[2, 3)$ &emsp; C. $(-\\infty, 3]$ &emsp; D. $(2, +\\infty)$
46. 若 $0 < a < 1$，比较 $\\log_a 2$ 与 $\\log_a 3$ 的大小：（ ）  
    A. $\\log_a 2 < \\log_a 3$ &emsp; B. $\\log_a 2 > \\log_a 3$ &emsp; C. $\\log_a 2 = \\log_a 3$ &emsp; D. 无法比较
47. 已知 $A \\cap B = \\varnothing$，这意味着（ ）  
    A. $A$ 为空集 &emsp; B. $B$ 为空集 &emsp; C. $A$ 和 $B$ 没有公共元素 &emsp; D. $A$ 和 $B$ 都是空集
48. 函数 $f(x) = \\frac{x^2}{x^2 + 1}$ 是（ ）  
    A. 奇函数 &emsp; B. 偶函数 &emsp; C. 既非奇函数也非偶函数 &emsp; D. 既是奇函数又是偶函数
49. 函数 $y = \\tan x$ 的定义域是（ ）  
    A. $\\{x \\mid x \\ne k\\pi\\}$ &emsp; B. $\\left\\{x \\mid x \\ne \\frac{\\pi}{2} + k\\pi\\right\\}$ &emsp; C. $\\mathbb{R}$ &emsp; D. $\\{x \\mid x \\ne 0\\}$
50. 无理不等式 $\\sqrt{x} < 2$ 的解集是（ ）  
    A. $(-\\infty, 4)$ &emsp; B. $(0, 4)$ &emsp; C. $[0, 4)$ &emsp; D. $(4, +\\infty)$
`;

const pdf08 = `
> **Tiếng Trung chuẩn (Đã loại bỏ phần lặp trang & lỗi phân số) — 基本函数的单调性练习（49 题）**

## 快速技巧总结 (Tóm tắt quy tắc xét tính đơn điệu)
- **一次函数 (Bậc 1):** $y = ax + b\\ (a\\ne 0)$: $a > 0 \\implies$ 递增 (đồng biến); $a < 0 \\implies$ 递减 (nghịch biến).
- **二次函数 (Bậc 2):** $y = ax^2 + bx + c$, 轴对称 (trục đối xứng) $x = -\\frac{b}{2a}$: chia hai miền trái/phải.
- **指对幂函数 (Mũ, Log, Lũy thừa):** $y = a^x, y = \\log_a x$: cơ số $a > 1$ thì 递增; $0 < a < 1$ thì 递减.
- **导数判别法 (Đạo hàm):** $f'(x) > 0$ trên $(a,b) \\implies$ 递增; $f'(x) < 0 \\implies$ 递减. *Lưu ý: Hai khoảng rời nhau $(-\\infty,0)$ và $(0,+\\infty)$ của $y=\\frac{k}{x}$ dùng chữ "和" (và), KHÔNG dùng $\\cup$!*

---

## 选择题练习（第 1 题 — 第 49 题）

1. 函数 $y = 3x - 1$ 在 $\\mathbb{R}$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 无法确定
2. 函数 $y = -5x + 2$ 在 $\\mathbb{R}$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 无法确定
3. 若函数 $f(x) = kx + 4$ 在 $\\mathbb{R}$ 上递增，则 $k$ 的取值范围是（ ） A. $k < 0$ &emsp; B. $k = 0$ &emsp; C. $k > 0$ &emsp; D. $k \\ge 0$
4. 函数 $y = \\frac{x}{3} + 1$ 的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 非单调 &emsp; D. 取决于 $x$
5. 下列哪个函数在 $(-\\infty, +\\infty)$ 区间上递减？（ ） A. $y = 2x$ &emsp; B. $y = x^3$ &emsp; C. $y = -x + 5$ &emsp; D. $y = \\sqrt{x}$
6. 函数 $y = x^2$ 在 $(0, +\\infty)$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 先减后增
7. 函数 $y = x^2$ 在 $(-\\infty, 0)$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 无法确定
8. 函数 $y = -2x^2$ 的递增区间是（ ） A. $(0, +\\infty)$ &emsp; B. $(-\\infty, 0)$ &emsp; C. $(-\\infty, +\\infty)$ &emsp; D. $(-1, 1)$
9. 函数 $y = (x - 1)^2$ 在区间 $[1, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 先减后增
10. 函数 $y = -x^2 + 4x$ 的对称轴为 $x = 2$。其递减区间是（ ） A. $(-\\infty, 2)$ &emsp; B. $(2, +\\infty)$ &emsp; C. $(0, 4)$ &emsp; D. $\\mathbb{R}$
11. 函数 $y = x^3$ 在 $\\mathbb{R}$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 偶函数 &emsp; D. 周期函数
12. 函数 $y = -x^3$ 在 $\\mathbb{R}$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 先减后增
13. 函数 $y = x^4$ 在 $(-\\infty, 0)$ 上的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 非单调 &emsp; D. 常函数
14. 函数 $f(x) = x^5$ 的单调性是（ ）  
    A. 在 $\\mathbb{R}$ 上单调递增 &emsp; B. 在 $\\mathbb{R}$ 上递减 &emsp; C. 在 $(0,+\\infty)$ 增、$(-\\infty,0)$ 减 &emsp; D. 在 $(0,+\\infty)$ 减、$(-\\infty,0)$ 增
15. 下列幂函数中，哪个在 $(0, +\\infty)$ 上递减？（ ） A. $y = x^2$ &emsp; B. $y = x^{1/2}$ &emsp; C. $y = x^{-1}$ &emsp; D. $y = x^3$
16. 函数 $y = \\frac{1}{x}$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 常函数
17. 函数 $y = -\\frac{2}{x}$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 常函数
18. 函数 $y = \\frac{3}{x}$ 的递减区间是（ ）  
    A. $\\mathbb{R}$ &emsp; B. $(-\\infty, 0) \\cup (0, +\\infty)$ &emsp; C. $(-\\infty, 0)$ 和 $(0, +\\infty)$ &emsp; D. $\\mathbb{R} \\setminus \\{0\\}$
19. 函数 $y = \\sqrt{x}$ 的定义域为 $[0, +\\infty)$。在此区间上，该函数是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
20. 函数 $y = \\frac{1}{\\sqrt{x}}$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 常函数
21. 已知 $f(x) = x^3 + x$，则 $f(x)$ 在 $\\mathbb{R}$ 上为（ ） A. 递增 &emsp; B. 递减 &emsp; C. 非单调 &emsp; D. 常函数
22. 函数 $y = x - \\sin x$ 在区间 $(0, \\pi)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 先增后减 &emsp; D. 先减后增
23. 函数 $y = 2x + \\ln x\\ (x > 0)$ 是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
24. 若对所有 $x \\in (a, b)$ 都有 $f'(x) < 0$ 成立，则 $f(x)$ 在该区间上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
25. 函数 $y = x^3 - 3x$ 在 $(1, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
26. 下列哪个函数在 $(0, 1)$ 区间上递增？（ ） A. $y = -x$ &emsp; B. $y = x^2$ &emsp; C. $y = \\frac{1}{x}$ &emsp; D. $y = |x - 2|$
27. 函数 $y = |x|$ 在 $(-2, -1)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 非单调 &emsp; D. 常函数
28. 设 $f(x) = ax + b$。若 $f(2) > f(1)$，则（ ） A. $a > 0$ &emsp; B. $a < 0$ &emsp; C. $a = 0$ &emsp; D. $b > 0$
29. 哪个函数在 $\\mathbb{R}$ 上是递减的？（ ） A. $y = 2^x$ &emsp; B. $y = \\log_2 x$ &emsp; C. $y = \\left(\\frac{1}{2}\\right)^x$ &emsp; D. $y = x$
30. 函数 $y = x + \\frac{1}{x}$ 在 $(2, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 非单调 &emsp; D. 常函数
31. 函数 $y = 4x - 5$ 的单调性是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 不确定 &emsp; D. 既增又减
32. 函数 $y = -0.5x + 1$ 在 $\\mathbb{R}$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
33. 函数 $y = x^2 + 1$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
34. 函数 $y = -x^2 - 2$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
35. 函数 $f(x) = \\frac{5}{x}$ 在 $(-\\infty, 0)$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
36. 函数 $y = -\\frac{4}{x}$ 在 $(-\\infty, 0)$ 上是（ ） A. 递增 &emsp; B. 无法确定 &emsp; C. 非单调 &emsp; D. 递减
37. 若一次函数 $y = (2m - 1)x$ 递减，则 $m$ 满足（ ） A. $m > \\frac{1}{2}$ &emsp; B. $m < \\frac{1}{2}$ &emsp; C. $m = \\frac{1}{2}$ &emsp; D. $m \\ge \\frac{1}{2}$
38. 函数 $y = \\sqrt{2x}$ 在 $[0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 常函数 &emsp; C. 非单调 &emsp; D. 递减
39. 函数 $y = x^3 + 1$ 与 $y = x^3$ 的单调性（ ） A. 相同 &emsp; B. 相反 &emsp; C. 无关 &emsp; D. 不确定
40. 函数 $y = e^x$（底数 $e > 1$）在 $\\mathbb{R}$ 上是（ ） A. 递增 &emsp; B. 奇函数 &emsp; C. 偶函数 &emsp; D. 递减
41. 函数 $y = \\ln x$ 在其定义域 $(0, +\\infty)$ 内是（ ） A. 递增 &emsp; B. 奇函数 &emsp; C. 偶函数 &emsp; D. 递减
42. 函数 $y = x^{-2} = \\frac{1}{x^2}$ 在 $(0, +\\infty)$ 上是（ ） A. 递增 &emsp; B. 非单调 &emsp; C. 先增后减 &emsp; D. 递减
43. 下列哪个函数在 $(0, 1)$ 区间上呈递减趋势？（ ） A. $y = x^3$ &emsp; B. $y = x + 1$ &emsp; C. $y = -x$ &emsp; D. $y = x^2$
44. 对于 $f(x) = x^3 - 3x^2$，当 $x < 0$ 时，$f'(x)$ 的符号是（ ） A. 正 ($+$) &emsp; B. 负 ($-$) &emsp; C. 零 ($0$) &emsp; D. 不确定
45. 承上题，在 $(-\\infty, 0)$ 区间内，$f(x) = x^3 - 3x^2$ 是（ ） A. 递增 &emsp; B. 常函数 &emsp; C. 非单调 &emsp; D. 递减
46. 函数 $y = 10x - 9$ 的单调递增区间是（ ） A. $(-\\infty, 0)$ &emsp; B. $(0, +\\infty)$ &emsp; C. $(-\\infty, +\\infty)$ &emsp; D. 不存在
47. 函数 $y = -x^3$ 在 $[-1, 1]$ 上的最大值位于（ ） A. $x = -1$ &emsp; B. $x = 0$ &emsp; C. $x = 1$ &emsp; D. 任意一点
48. 若函数 $f(x)$ 在 $\\mathbb{R}$ 上单调递增，且 $f(a) > f(1)$，则（ ） A. $a > 1$ &emsp; B. $a < 1$ &emsp; C. $a = 1$ &emsp; D. $a \\le 1$
49. 考虑函数 $y = x + \\sin x$ 在 $\\mathbb{R}$ 上（提示：$y' = 1 + \\cos x \\ge 0$），则该函数是（ ） A. 递增 &emsp; B. 递减 &emsp; C. 偶函数 &emsp; D. 周期函数
`;

const trigSvgsHtml = `
<div class="svg-row">
  <div class="svg-card">
    <svg width="245" height="220" viewBox="-125 -110 250 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="-125" y="-110" width="250" height="220" fill="#fff"/>
      <!-- Quadrant tints -->
      <rect x="0" y="-90" width="95" height="90" fill="#f0fdfa"/>
      <rect x="-95" y="-90" width="95" height="90" fill="#fefce8"/>
      <rect x="-95" y="0" width="95" height="90" fill="#fff1f2"/>
      <rect x="0" y="0" width="95" height="90" fill="#eff6ff"/>
      <!-- Axes -->
      <line x1="-108" y1="0" x2="108" y2="0" stroke="#334155" stroke-width="1.3"/>
      <line x1="0" y1="98" x2="0" y2="-98" stroke="#334155" stroke-width="1.3"/>
      <polygon points="110,0 103,-3 103,3" fill="#334155"/>
      <polygon points="0,-100 -3,-93 3,-93" fill="#334155"/>
      <circle cx="0" cy="0" r="70" fill="none" stroke="#0d9488" stroke-width="2"/>
      <!-- Point at 35 deg -->
      <line x1="0" y1="0" x2="57.3" y2="-40.1" stroke="#dc2626" stroke-width="2"/>
      <line x1="57.3" y1="0" x2="57.3" y2="-40.1" stroke="#dc2626" stroke-dasharray="3,2" stroke-width="1.2"/>
      <line x1="0" y1="-40.1" x2="57.3" y2="-40.1" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="1.2"/>
      <circle cx="57.3" cy="-40.1" r="3.5" fill="#dc2626"/>
      <text x="102" y="-5" font-size="9" fill="#334155">cos α (x)</text>
      <text x="4" y="-93" font-size="9" fill="#334155">sin α (y)</text>
      <text x="20" y="-6" font-size="9" fill="#dc2626">α</text>
      <text x="32" y="-65" font-size="8.5" fill="#0f766e" font-weight="bold">I: Cả 4 (+)</text>
      <text x="-88" y="-65" font-size="8.5" fill="#854d0e" font-weight="bold">II: Sin (+)</text>
      <text x="-90" y="72" font-size="8.5" fill="#9f1239" font-weight="bold">III: Tan/Cot (+)</text>
      <text x="26" y="72" font-size="8.5" fill="#1e40af" font-weight="bold">IV: Cos (+)</text>
    </svg>
    <div class="cap">Đường tròn lượng giác &amp; Dấu 4 góc phần tư (象限符号)</div>
  </div>
  <div class="svg-card">
    <svg width="310" height="220" viewBox="0 0 310 220" xmlns="http://www.w3.org/2000/svg">
      <rect width="310" height="220" fill="#fff"/>
      <line x1="15" y1="110" x2="298" y2="110" stroke="#334155" stroke-width="1.2"/>
      <line x1="30" y1="20" x2="30" y2="200" stroke="#334155" stroke-width="1.2"/>
      <line x1="15" y1="50" x2="295" y2="50" stroke="#e2e8f0" stroke-dasharray="3,3"/>
      <line x1="15" y1="170" x2="295" y2="170" stroke="#e2e8f0" stroke-dasharray="3,3"/>
      <!-- sin(x) over [0, 2pi] mapped x: 30..270 (1 pi = 120px) -->
      <path d="M 30 110 C 70 50, 80 50, 90 50 C 100 50, 110 50, 150 110 C 190 170, 200 170, 210 170 C 220 170, 230 170, 270 110" fill="none" stroke="#0d9488" stroke-width="2.2"/>
      <!-- cos(x) -->
      <path d="M 30 50 C 50 50, 70 80, 90 110 C 110 140, 130 170, 150 170 C 170 170, 190 140, 210 110 C 230 80, 250 50, 270 50" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="19" y="54" font-size="9" fill="#334155">1</text>
      <text x="15" y="174" font-size="9" fill="#334155">-1</text>
      <text x="86" y="123" font-size="8.5" fill="#475569">π/2</text>
      <text x="147" y="123" font-size="8.5" fill="#475569">π</text>
      <text x="202" y="123" font-size="8.5" fill="#475569">3π/2</text>
      <text x="264" y="123" font-size="8.5" fill="#475569">2π</text>
      <line x1="40" y1="18" x2="62" y2="18" stroke="#0d9488" stroke-width="2.2"/>
      <text x="66" y="21" font-size="9" fill="#0f766e" font-weight="bold">y = sin x (Lẻ)</text>
      <line x1="165" y1="18" x2="187" y2="18" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="191" y="21" font-size="9" fill="#1d4ed8" font-weight="bold">y = cos x (Chẵn)</text>
    </svg>
    <div class="cap">Đồ thị sin x &amp; cos x — Chu kỳ $T = 2\\pi$, miền giá trị $[-1, 1]$</div>
  </div>
</div>
`;

const pdf17Md = `
> **Bản số hóa sạch từ ghi chú viết tay gốc — 17_[VI]_Ghi_chu_bo_sung_Luong_giac**  
> Tổng hợp đầy đủ: Cung liên quan (诱导公式), Công thức cộng/nhân đôi/tổng-tích, Phương trình lượng giác cơ bản, Tính chẵn-lẻ và Đồ thị trực quan.

## 1. Dấu giá trị lượng giác & Góc liên quan (三角函数符号与诱导公式)
- **Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; &emsp; $1+\\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; &emsp; $1+\\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$; &emsp; $\\tan\\alpha\\cdot\\cot\\alpha = 1$.
- **Khẩu quyết nhớ nhanh:** **"Cos đối — Sin bù — Phụ chéo — Khác $\\pi$ thì Tan/Cot"**:
  - **Góc đối ($-\\alpha$):** $\\cos(-\\alpha)=\\cos\\alpha$; $\\sin(-\\alpha)=-\\sin\\alpha$; $\\tan(-\\alpha)=-\\tan\\alpha$.
  - **Góc bù ($\\pi - \\alpha$):** $\\sin(\\pi-\\alpha)=\\sin\\alpha$; $\\cos(\\pi-\\alpha)=-\\cos\\alpha$.
  - **Hơn kém $\\pi$ ($\\pi + \\alpha$):** $\\tan(\\pi+\\alpha)=\\tan\\alpha$; $\\sin(\\pi+\\alpha)=-\\sin\\alpha$; $\\cos(\\pi+\\alpha)=-\\cos\\alpha$.
  - **Phụ nhau ($\\frac{\\pi}{2} - \\alpha$):** $\\sin(\\frac{\\pi}{2}-\\alpha)=\\cos\\alpha$; $\\cos(\\frac{\\pi}{2}-\\alpha)=\\sin\\alpha$; $\\tan(\\frac{\\pi}{2}-\\alpha)=\\cot\\alpha$.
  - **Hơn kém $\\frac{\\pi}{2}$ ($\\frac{\\pi}{2} + \\alpha$):** $\\sin(\\frac{\\pi}{2}+\\alpha)=\\cos\\alpha$; $\\cos(\\frac{\\pi}{2}+\\alpha)=-\\sin\\alpha$.

SVG_BLOCK_HERE

## 2. Công thức Lượng giác Trọng tâm (和差角与倍角公式)
| Nhóm công thức | Công thức chuẩn cần thuộc | Từ khóa Tiếng Trung |
| :--- | :--- | :--- |
| **Cộng góc** | $\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$<br>$\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$<br>$\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}$ | 两角和差公式 (*liǎngjiǎo héchā*) |
| **Nhân đôi** | $\\sin 2a = 2\\sin a\\cos a$<br>$\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$<br>$\\tan 2a = \\frac{2\\tan a}{1-\\tan^2 a}$ | 二倍角公式 (*èrbèijiǎo*) |
| **Hạ bậc** | $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$, &emsp; $\\cos^2 a = \\frac{1 + \\cos 2a}{2}$ | 降幂公式 (*jiàngmì*) |
| **Tổng thành tích** | $\\sin a + \\sin b = 2\\sin\\frac{a+b}{2}\\cos\\frac{a-b}{2}$<br>$\\sin a - \\sin b = 2\\cos\\frac{a+b}{2}\\sin\\frac{a-b}{2}$<br>$\\cos a + \\cos b = 2\\cos\\frac{a+b}{2}\\cos\\frac{a-b}{2}$<br>$\\cos a - \\cos b = -2\\sin\\frac{a+b}{2}\\sin\\frac{a-b}{2}$ | 和差化积 (*héchā huàjī*) |

## 3. Phương trình lượng giác & Tính chẵn-lẻ (三角方程与奇偶性)
- $\\sin x = \\sin\\alpha \\iff \\left[\\begin{array}{l} x = \\alpha + k2\\pi \\\\ x = \\pi - \\alpha + k2\\pi \\end{array}\\right.\\ (k\\in\\mathbb{Z})$. Đặc biệt: $\\sin x = 0 \\iff x = k\\pi$; $\\sin x = \\pm 1 \\iff x = \\pm\\frac{\\pi}{2}+k2\\pi$.
- $\\cos x = \\cos\\alpha \\iff x = \\pm\\alpha + k2\\pi\\ (k\\in\\mathbb{Z})$. Đặc biệt: $\\cos x = 0 \\iff x = \\frac{\\pi}{2}+k\\pi$; $\\cos x = 1 \\iff x = k2\\pi$; $\\cos x = -1 \\iff x = \\pi+k2\\pi$.
- $\\tan x = \\tan\\alpha \\iff x = \\alpha + k\\pi\\ (x\\ne \\frac{\\pi}{2}+k\\pi)$; &emsp; $\\cot x = \\cot\\alpha \\iff x = \\alpha + k\\pi\\ (x\\ne k\\pi)$.
- **Tính chẵn – lẻ & Chu kỳ (奇偶性与周期):**
  - Hàm **chẵn** ($f(-x)=f(x)$): $y = \\cos x$ (chu kỳ $T=2\\pi$; đối với $\\cos(\\omega x+\\varphi)$ thì $T=\\frac{2\\pi}{|\\omega|}$).
  - Hàm **lẻ** ($f(-x)=-f(x)$): $y = \\sin x$ ($T=2\\pi$), $y = \\tan x$ ($T=\\pi$), $y = \\cot x$ ($T=\\pi$).
`;

const pdf25 = `
> **Tiếng Trung chuẩn (Đã sửa lỗi thiếu căn thức & loại bỏ watermark) — 圆的方程练习（40 题）**

## 选择题练习（第 1 题 — 第 40 题）
1. 在平面直角坐标系 $Oxy$ 中，下列哪个方程是圆的方程？（ ）  
   A. $x^2+2y^2-4x-8y+1=0$ &emsp; B. $x^2+y^2-4x+6y-12=0$ &emsp; C. $x^2+y^2-2x-8y+20=0$ &emsp; D. $4x^2+y^2-10x-6y-2=0$
2. 下列哪个方程是圆的方程？（ ）  
   A. $2x^2+y^2-6x-6y-8=0$ &emsp; B. $x^2+2y^2-4x-8y-12=0$ &emsp; C. $x^2+y^2-2x-8y+18=0$ &emsp; D. $2x^2+2y^2-4x+6y-12=0$
3. 下列哪个方程是圆的方程？（ ）  
   A. $x^2+y^2-4xy+2x+8y-3=0$ &emsp; B. $x^2+2y^2-4x+5y-1=0$ &emsp; C. $x^2+y^2-14x+2y+2018=0$ &emsp; D. $x^2+y^2-4x+5y+2=0$
4. 在平面 $Oxy$ 中，圆 $(C): x^2+y^2+4x+6y-12=0$ 的圆心位于哪个点？（ ）  
   A. $I(-2, -3)$ &emsp; B. $I(2, 3)$ &emsp; C. $I(4, 6)$ &emsp; D. $I(-4, -6)$
5. 圆 $x^2+y^2-10y-24=0$ 的半径是多少？（ ）  
   A. $49$ &emsp; B. $7$ &emsp; C. $1$ &emsp; D. $\\sqrt{29}$
6. 求圆 $(C): (x+1)^2+(y-2)^2=9$ 的圆心和半径。（ ）  
   A. $I(-1, 2),\\ R=3$ &emsp; B. $I(-1, 2),\\ R=9$ &emsp; C. $I(1, -2),\\ R=3$ &emsp; D. $I(1, -2),\\ R=9$
7. 求圆 $(C): x^2+y^2-2x+4y+1=0$ 的圆心和半径。（ ）  
   A. $I(-1, 2),\\ R=4$ &emsp; B. $I(1, -2),\\ R=2$ &emsp; C. $I(-1, 2),\\ R=2$ &emsp; D. $I(1, -2),\\ R=4$
8. 已知圆 $(C): (x-2)^2+(y+3)^2=9$。求该圆的圆心和半径。（ ）  
   A. $(2, 3),\\ R=9$ &emsp; B. $(2, -3),\\ R=3$ &emsp; C. $(-3, 2),\\ R=3$ &emsp; D. $(2, 3),\\ R=3$
9. 求圆 $(C): (x+2)^2+(y-5)^2=9$ 的圆心 $I$ 和半径 $R$。（ ）  
   A. $(-2, 5),\\ R=81$ &emsp; B. $(2, -5),\\ R=9$ &emsp; C. $(2, -5),\\ R=3$ &emsp; D. $I(-2, 5),\\ R=3$
10. 圆 $(C): x^2+y^2-2x+4y-3=0$ 的圆心 $I$ 和半径 $R$ 是（ ）  
    A. $I(-1, 2),\\ R=2\\sqrt{2}$ &emsp; B. $I(-1, 2),\\ R=2$ &emsp; C. $I(1, -2),\\ R=2\\sqrt{2}$ &emsp; D. $I(1, -2),\\ R=2$
11. 圆的圆心为 $I(1, 2)$，半径 $R=5$，其方程为（ ）  
    A. $x^2+y^2-2x-4y-20=0$ &emsp; B. $x^2+y^2+2x+4y+20=0$ &emsp; C. $x^2+y^2+2x+4y-20=0$ &emsp; D. $x^2+y^2-2x-4y+20=0$
12. 圆的圆心为 $I(-1, 2)$，半径 $R=3$，该圆方程是（ ）  
    A. $x^2+y^2+2x+4y-4=0$ &emsp; B. $x^2+y^2-2x-4y-4=0$ &emsp; C. $x^2+y^2+2x-4y-4=0$ &emsp; D. $x^2+y^2-2x+4y-4=0$
13. 下列哪个方程表示圆心为 $I(-1, 2)$、半径为 $3$ 的圆？（ ）  
    A. $(x-1)^2+(y+2)^2=9$ &emsp; B. $(x+1)^2+(y+2)^2=9$ &emsp; C. $(x-1)^2+(y-2)^2=9$ &emsp; D. $(x+1)^2+(y-2)^2=9$
14. 圆 $(C)$ 经过点 $A(1, 1)$、$B(5, 3)$，且圆心位于 $x$ 轴上，其方程是什么？（ ）  
    A. $(x+4)^2+y^2=10$ &emsp; B. $(x-4)^2+y^2=10$ &emsp; C. $(x-4)^2+y^2=\\sqrt{10}$ &emsp; D. $(x+4)^2+y^2=100$
15. 在平面 $Oxy$ 上，经过点 $A(0, 4)$、$B(2, 4)$、$C(2, 0)$ 的圆的圆心 $I$ 是（ ）  
    A. $I(1, 1)$ &emsp; B. $I(0, 0)$ &emsp; C. $I(1, 2)$ &emsp; D. $I(1, 0)$
16. 经过点 $A(1, 2)$、$B(5, 2)$、$C(1, -3)$ 的圆方程是（ ）  
    A. $x^2+y^2+25x+19y-49=0$ &emsp; B. $2x^2+y^2-6x+y-3=0$ &emsp; C. $x^2+y^2-6x+y-1=0$ &emsp; D. $x^2+y^2-6x+xy-1=0$
17. 在平面 $Oxy$ 中，下列哪个方程表示一个圆？（ ）  
    A. $x^2+y^2-4x+2y-1=0$ &emsp; B. $x^2-y^2-4x+2y-1=0$ &emsp; C. $2x^2+y-5=0$ &emsp; D. $x^2+2xy+y^2=0$
18. 求圆 $(C): (x-4)^2+(y+2)^2=25$ 的圆心和半径。（ ）  
    A. $I(4, -2),\\ R=5$ &emsp; B. $I(-4, 2),\\ R=5$ &emsp; C. $I(4, -2),\\ R=25$ &emsp; D. $I(-4, -2),\\ R=5$
19. 圆 $x^2+y^2+6x-8y=0$ 的圆心位于（ ）  
    A. $I(-3, 4)$ &emsp; B. $I(3, -4)$ &emsp; C. $I(-6, 8)$ &emsp; D. $I(6, -8)$
20. 圆 $x^2+y^2-2x+4y-4=0$ 的半径是多少？（ ）  
    A. $3$ &emsp; B. $\\sqrt{5}$ &emsp; C. $5$ &emsp; D. $2$
21. 下列哪个方程**不**表示一个圆？（ ）  
    A. $x^2+y^2+2x-4y+1=0$ &emsp; B. $x^2+y^2-9=0$ &emsp; C. $x^2-y^2+1=0$ &emsp; D. $(x+1)^2+(y-2)^2=4$
22. 写出以点 $I(2, -3)$ 为圆心、半径为 $4$ 的圆的方程。（ ）  
    A. $(x-2)^2+(y+3)^2=16$ &emsp; B. $(x+2)^2+(y-3)^2=16$ &emsp; C. $(x-2)^2+(y-3)^2=4$ &emsp; D. $(x+2)^2+(y+3)^2=16$
23. 求圆 $x^2+y^2-8x+6y-4=0$ 的圆心。（ ）  
    A. $I(4, -3)$ &emsp; B. $I(-4, 3)$ &emsp; C. $I(8, -6)$ &emsp; D. $I(-8, 6)$
24. 圆 $x^2+y^2+4x-2y-4=0$ 的半径是（ ）  
    A. $3$ &emsp; B. $\\sqrt{5}$ &emsp; C. $4$ &emsp; D. $2$
25. 哪个方程表示以原点为圆心、半径为 $5$ 的圆？（ ）  
    A. $x^2+y^2=25$ &emsp; B. $x^2+y^2=5$ &emsp; C. $x^2-y^2=25$ &emsp; D. $(x-5)^2+y^2=0$
26. 求圆 $(x+3)^2+(y-1)^2=9$ 的半径。（ ）  
    A. $9$ &emsp; B. $3$ &emsp; C. $6$ &emsp; D. $1$
27. 求圆 $(x-1)^2+(y+5)^2=4$ 的圆心。（ ）  
    A. $I(1, -5)$ &emsp; B. $(-1, 5)$ &emsp; C. $I(1, 5)$ &emsp; D. $I(-1, -5)$
28. 圆 $x^2+y^2-4x-6y+9=0$ 的半径是（ ）  
    A. $2$ &emsp; B. $3$ &emsp; C. $4$ &emsp; D. $5$
29. 下列哪个方程表示一个圆？（*注：原题 B 项若写作 $x^2+y^2-6=0$ 则成立，原印 $+6$ 无实解*）（ ）  
    A. $x^2+y^2+2xy-1=0$ &emsp; B. $x^2+y^2+6=0$ &emsp; C. $x^2-y^2-6x+2y=0$ &emsp; D. $x^2-y^2+4=0$
30. 圆心为 $I(-2, 1)$，半径为 $3$ 的圆的方程为（ ）  
    A. $(x+2)^2+(y-1)^2=9$ &emsp; B. $(x-2)^2+(y+3)^2=9$ &emsp; C. $(x+2)^2+(y+3)^2=3$ &emsp; D. $(x-2)^2+(y-3)^2=9$
31. 求圆 $x^2+y^2+2x+8y=0$ 的圆心。（ ）  
    A. $I(-1, -4)$ &emsp; B. $(1, 4)$ &emsp; C. $(-2, -8)$ &emsp; D. $(2, 8)$
32. 圆 $x^2+y^2-16=0$ 的半径为（ ）  
    A. $8$ &emsp; B. $16$ &emsp; C. $4$ &emsp; D. $2$
33. 哪个方程表示半径为 $2$ 的圆？（ ）  
    A. $x^2+y^2=4$ &emsp; B. $x^2+y^2=2$ &emsp; C. $x^2-y^2=4$ &emsp; D. $(x-2)^2+(y-2)^2=2$
34. 求圆 $x^2+y^2+4x+4y=0$ 的半径。（ ）  
    A. $\\sqrt{2}$ &emsp; B. $2$ &emsp; C. $4$ &emsp; D. $2\\sqrt{2}$
35. 下列哪个方程**不**表示一个圆？（ ）  
    A. $x^2+y^2+1=0$ &emsp; B. $x^2+y^2-4=0$ &emsp; C. $(x-1)^2+(y-1)^2=9$ &emsp; D. $x^2+y^2-2x=0$
36. 求圆 $x^2+y^2-6x+2y=0$ 的圆心。（ ）  
    A. $I(3, -1)$ &emsp; B. $I(-3, 1)$ &emsp; C. $I(6, -2)$ &emsp; D. $I(-6, 2)$
37. 圆 $(x+5)^2+(y-4)^2=1$ 的半径为（ ）  
    A. $1$ &emsp; B. $2$ &emsp; C. $4$ &emsp; D. $5$
38. 圆心为 $I(0, 3)$、半径为 $2$ 的圆的方程为（ ）  
    A. $x^2+(y-3)^2=4$ &emsp; B. $x^2+(y+3)^2=4$ &emsp; C. $(x-3)^2+y^2=4$ &emsp; D. $x^2+(y-2)^2=9$
39. 圆 $x^2+y^2-4x=0$ 的半径为（ ）  
    A. $1$ &emsp; B. $2$ &emsp; C. $4$ &emsp; D. $3$
40. 下列哪个方程表示以 $(1, 1)$ 为圆心、半径为 $3$ 的圆？（ ）  
    A. $(x-1)^2+(y-1)^2=9$ &emsp; B. $(x+1)^2+(y+1)^2=9$ &emsp; C. $(x-1)^2+(y-1)^2=3$ &emsp; D. $(x+1)^2+(y-1)^2=9$
`;

const pdf29 = `
> **Tiếng Trung chuẩn (Đã sửa lỗi chữ hoa I thành i và làm rõ ký hiệu) — 复数练习（40 题）**

## 选择题练习（第 1 题 — 第 40 题）

1. 已知复数 $z = 3 + 2i$。$z$ 的实部为（ ） A. $2$ &emsp; B. $3$ &emsp; C. $i$ &emsp; D. $-2$
2. 已知 $z = -1 - 4i$。$z$ 的虚部是（ ） A. $-1$ &emsp; B. $4$ &emsp; C. $-4$ &emsp; D. $i$
3. 下列哪个是纯虚数？（ ） A. $2+i$ &emsp; B. $i$ &emsp; C. $-3$ &emsp; D. $4-2i$
4. 以下哪个是实数？（ ） A. $2i$ &emsp; B. $1-i$ &emsp; C. $-5$ &emsp; D. $-i$
5. 设 $z = a + bi\\ (a,b \\in \\mathbb{R})$。下列哪项陈述正确？（ ）  
   A. 当 $a=0$ 时，$z$ 为实数 &emsp; B. 当 $b=0$ 时，$z$ 为纯虚数 &emsp; C. 当 $b=0$ 时，$z$ 为实数 &emsp; D. 当 $a\\ne 0$ 时，$z=0$
6. 已知 $z = 1 - i$。$z$ 的共轭复数 $\\overline{z}$ 为（ ） A. $1-i$ &emsp; B. $1+i$ &emsp; C. $-1+i$ &emsp; D. $-1-i$
7. 已知 $z = -2 + 5i$。则 $\\overline{z}$ 等于（ ） A. $-2-5i$ &emsp; B. $2+5i$ &emsp; C. $2-5i$ &emsp; D. $-5+2i$
8. 已知 $z = 0 + 3i$。点 $z$ 在复平面上位于（ ） A. 实轴 &emsp; B. 虚轴 &emsp; C. 第一象限 &emsp; D. 第二象限
9. 已知 $z = -4$。点 $z$ 位于（ ） A. 虚轴 &emsp; B. 实轴 &emsp; C. 第三象限 &emsp; D. 第四象限
10. 复数 $z = 3$ 的模为（ ） A. $3$ &emsp; B. $-3$ &emsp; C. $0$ &emsp; D. $\\sqrt{3}$
11. 复数 $z = -2i$ 的模为（ ） A. $-2$ &emsp; B. $2$ &emsp; C. $i$ &emsp; D. $4$
12. 设 $i$ 为虚数单位。则 $i^2$ 等于（ ） A. $1$ &emsp; B. $-1$ &emsp; C. $i$ &emsp; D. $-i$
13. $i^3$ 的值为（ ） A. $1$ &emsp; B. $-1$ &emsp; C. $i$ &emsp; D. $-i$
14. $i^4$ 的值为（ ） A. $1$ &emsp; B. $-1$ &emsp; C. $i$ &emsp; D. $-i$
15. 已知 $z = a + bi\\ (a,b\\in\\mathbb{R})$。下列哪项陈述正确？（ ）  
    A. $|z|=a+b$ &emsp; B. $|z|=\\sqrt{a^2+b^2}$ &emsp; C. $|z|=a^2+b^2$ &emsp; D. $|z|=\\sqrt{a+b}$
16. 复数 $z = 1 - i$ 的模为（ ） A. $1$ &emsp; B. $\\sqrt{2}$ &emsp; C. $2$ &emsp; D. $\\sqrt{3}$
17. 已知 $z = 0$。则 $|z| =$（ ） A. $1$ &emsp; B. $0$ &emsp; C. $-1$ &emsp; D. 未定义
18. 实数 $5$ 的共轭复数是（ ） A. $-5$ &emsp; B. $5i$ &emsp; C. $5$ &emsp; D. $-5i$
19. $3i$ 的共轭复数是（ ） A. $3i$ &emsp; B. $-3$ &emsp; C. $-3i$ &emsp; D. $3$
20. 已知 $z = a + bi$。则 $z + \\overline{z} =$（ ） A. $2a$ &emsp; B. $2bi$ &emsp; C. $a+b$ &emsp; D. $2i$
21. 计算 $(2 + 3i) + (1 - i)$：（ ） A. $3+2i$ &emsp; B. $1+4i$ &emsp; C. $3+4i$ &emsp; D. $1+2i$
22. 计算 $(4 - 2i) - (1 + 3i)$：（ ） A. $3-5i$ &emsp; B. $5+i$ &emsp; C. $3+i$ &emsp; D. $5-5i$
23. 计算 $(1 + i)^2$：（ ） A. $1+i$ &emsp; B. $2i$ &emsp; C. $2+2i$ &emsp; D. $-1$
24. 计算 $(2 - i)(1 + i)$：（ ） A. $3+i$ &emsp; B. $1+i$ &emsp; C. $3-i$ &emsp; D. $1-i$
25. 计算 $(3 + i)(3 - i)$：（ ） A. $6$ &emsp; B. $8$ &emsp; C. $9$ &emsp; D. $10$
26. 设 $z = 1 + 2i$。计算 $|z|^2$：（ ） A. $3$ &emsp; B. $4$ &emsp; C. $5$ &emsp; D. $\\sqrt{5}$
27. 已知 $z = -1 + i$。点 $z$ 所代表的位置位于（ ） A. 第一象限 &emsp; B. 第二象限 &emsp; C. 第三象限 &emsp; D. 第四象限
28. 已知 $z = 2 - 3i$。点 $z$ 所代表的位置位于（ ） A. 第一象限 &emsp; B. 第二象限 &emsp; C. 第三象限 &emsp; D. 第四象限
29. 设 $z = a + bi$，其中 $a > 0, b > 0$。点 $z$ 位于（ ） A. 第一象限 &emsp; B. 第二象限 &emsp; C. 第三象限 &emsp; D. 第四象限
30. 已知 $z = a + bi$。则 $z \\cdot \\overline{z} =$（ ） A. $a^2 - b^2$ &emsp; B. $a^2 + b^2$ &emsp; C. $a + b$ &emsp; D. $|z|$
31. 计算 $\\frac{1}{i}$：（ ） A. $i$ &emsp; B. $-i$ &emsp; C. $1$ &emsp; D. $-1$
32. 计算 $\\frac{i}{-i}$：（ ） A. $-1$ &emsp; B. $1$ &emsp; C. $i$ &emsp; D. $-i$
33. 已知 $z = 3 + 4i$。计算 $\\frac{z}{\\overline{z}}$（*注：准确值 $\\frac{-7+24i}{25}$，其模恒等于 $1$*）：（ ）  
    A. $1$ &emsp; B. $-1$ &emsp; C. $i$ &emsp; D. $-i$
34. 已知 $z = 1 - i$。计算 $z + \\overline{z}$：（ ） A. $0$ &emsp; B. $1$ &emsp; C. $2$ &emsp; D. $-2$
35. 已知 $z = 2 + i$。计算 $z - \\overline{z}$：（ ） A. $4$ &emsp; B. $2$ &emsp; C. $2i$ &emsp; D. $-2i$
36. 求 $z$ 使得 $z(1 - i) = 2$：（ ） A. $1+i$ &emsp; B. $1-i$ &emsp; C. $2+2i$ &emsp; D. $1$
37. 求 $z = \\frac{1}{1 + i}$ 的实部：（ ） A. $\\frac{1}{2}$ &emsp; B. $-\\frac{1}{2}$ &emsp; C. $1$ &emsp; D. $-1$
38. 设 $z = a + bi\\ (a,b\\in\\mathbb{R})$。若 $z^2$ 为实数，则（ ） A. $a=0$ &emsp; B. $b=0$ &emsp; C. $a=0$ 或 $b=0$ &emsp; D. $ab=0$
39. 求 $|(1 + i)(2 - i)|$：（ ） A. $\\sqrt{5}$ &emsp; B. $3$ &emsp; C. $\\sqrt{10}$ &emsp; D. $5$
40. 已知 $z = 2 + i$。计算 $|z| + |\\overline{z}|$：（ ） A. $\\sqrt{5}$ &emsp; B. $2\\sqrt{5}$ &emsp; C. $5$ &emsp; D. $2$
`;

export const RETYPESET_SOURCES = {
  '04': pdf04,
  '06': pdf06,
  '08': pdf08,
  '25': pdf25,
  '29': pdf29,
};

const pdf17BodyHtml = renderMathMarkdown(pdf17Md, { rewriteMdLinks: false }).replace('<p>SVG_BLOCK_HERE</p>', trigSvgsHtml);

const jobs = [
  { outFile: '04_[ZH]_Tap_hop_va_Phep_toan_tap_hop_Luyen_tap.pdf', badge: 'CHẾ BẢN SẠCH ZH • NGÀY 02', title: '第一章：集合与集合运算（精编清洁版）', subtitle: 'Chuyên đề Tập hợp Tiếng Trung (24 trắc nghiệm + 15 tự luận) • Không quảng cáo/watermark', bodyMd: appendQuickAnswerFromSolution(pdf04, 'Giai_03_04_Tap_hop_va_Phep_toan_tap_hop.md') },
  { outFile: '06_[ZH]_Bai_tap_Bat_dang_thuc_va_Ham_so.pdf', badge: 'CHẾ BẢN SẠCH ZH • NGÀY 03', title: '不等式与函数强化训练（50 题）', subtitle: '50 câu trắc nghiệm Bất đẳng thức & Hàm số (Tiếng Trung chuẩn KaTeX, khớp đề #05)', bodyMd: appendQuickAnswerFromSolution(pdf06, 'Giai_05_06_Bat_dang_thuc_va_Ham_so_50_cau.md') },
  { outFile: '08_[ZH]_Bai_giang_Tinh_don_dieu_ham_so.pdf', badge: 'CHẾ BẢN SẠCH ZH • NGÀY 04', title: '基本函数的单调性练习（49 题）', subtitle: '49 câu Tính đơn điệu Tiếng Trung (Đã gộp sạch bản trùng lặp & sửa phân số)', bodyMd: appendQuickAnswerFromSolution(pdf08, 'Giai_09_Tinh_don_dieu_co_ban_49_cau.md') },
  { outFile: '17_[VI]_Ghi_chu_bo_sung_Luong_giac.pdf', badge: 'SỐ HÓA SẠCH • NGÀY 07', title: 'Ghi chú Lượng giác Bổ sung (Công thức & Đồ thị Vector)', subtitle: 'Số hóa hoàn toàn từ bản viết tay #17 + Vòng tròn lượng giác & Đồ thị SVG chuẩn xác', bodyHtml: pdf17BodyHtml },
  { outFile: '25_[ZH]_Bai_tap_Phuong_trinh_duong_tron.pdf', badge: 'CHẾ BẢN SẠCH ZH • NGÀY 10', title: '圆的方程练习（40 题）', subtitle: '40 câu Phương trình đường tròn Tiếng Trung (Khôi phục căn thức & bỏ SĐT cá nhân)', bodyMd: appendQuickAnswerFromSolution(pdf25, 'Giai_23_24_25_Phuong_trinh_duong_tron.md') },
  { outFile: '29_[ZH]_Bai_tap_So_phuc.pdf', badge: 'CHẾ BẢN SẠCH ZH • NGÀY 12', title: '复数练习（40 题）', subtitle: '40 câu Số phức Tiếng Trung (Chuẩn hóa ký hiệu i & công thức)', bodyMd: appendQuickAnswerFromSolution(pdf29, 'Giai_28_29_So_phuc_40_cau.md') },
];

const __selfPath = path.resolve(fileURLToPath(import.meta.url));
if (process.argv[1] && path.resolve(process.argv[1]) === __selfPath) {
  for (const job of jobs) {
    const out = renderPdfDoc(job);
    console.log('Generated:', out);
  }
}
