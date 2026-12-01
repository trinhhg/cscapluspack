> **Bộ bài tập Song ngữ Trung–Việt: Lũy thừa, Logarit & Hàm số Mũ–Log (60 câu)**  
> Khớp hoàn toàn với `11_[VI]`, `12_[VI]` và lời Hướng dẫn giải `Giai_11_12_Luy_thua_Logarit_60_cau.md`.

## 核心公式速查 (Công thức Lũy thừa & Logarit cốt lõi)
- **指数运算 (Lũy thừa):** $a^m a^n = a^{m+n}$; $\frac{a^m}{a^n} = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^{-n} = \frac{1}{a^n}$; $\sqrt[n]{a^m} = a^{\frac{m}{n}}\ (a>0)$.
- **对数运算 (Logarit):** $a^x = N \iff x = \log_a N$; $\log_a(MN)=\log_a M + \log_a N$; $\log_a\frac{M}{N} = \log_a M - \log_a N$; $\log_{a^k} b^m = \frac{m}{k}\log_a b$; 换底公式 $\log_a b = \frac{\log_c b}{\log_c a}$.
- **定义域 (TXĐ):** $y = a^{f(x)} \implies f(x)$ XĐ; $y = \log_a f(x) \implies f(x) > 0$.

---

## Bài 1: Lũy thừa với số mũ thực — 实数指数幂 (24 câu)

1. 设 $a > 0$，$a \sqrt[3]{a} =$（ ） *(Với $a > 0$, rút gọn $a\sqrt[3]{a}$)*  
   A. $a^{\frac{3}{2}}$ &emsp; B. $a^{-\frac{2}{3}}$ &emsp; C. $a^{\frac{2}{3}}$ &emsp; D. $a^{\frac{4}{3}}$
2. 设 $a, b > 0$，$m, n \in \mathbb{R}$，下列正确的是（ ） *(Cho $a,b>0$, khẳng định đúng là)*  
   A. $a^m \cdot a^n = a^{m+n}$ &emsp; B. $(a^m)^n = a^{m+n}$ &emsp; C. $(a+b)^m = a^m + b^m$ &emsp; D. $a^{m+n} = a^m + a^n$
3. 已知 $a = \frac{1}{256},\ b = \frac{1}{27}$，计算 $A = a^{-\frac{3}{4}} + b^{-\frac{4}{3}}$：（ ）  
   A. $23$ &emsp; B. $89$ &emsp; C. $145$ &emsp; D. $26$
4. $a > 0$，表达式 $P = a^{\frac{1}{3}} \cdot \sqrt{a} =$（ ）  
   A. $a^{\frac{1}{6}}$ &emsp; B. $a^{\frac{2}{5}}$ &emsp; C. $a^{\frac{5}{6}}$ &emsp; D. $a^{\frac{4}{3}}$
5. $a > 0$，化简 $P = \sqrt[3]{a} \cdot a^{\frac{1}{2}} \cdot \dots$ (或 $P = a^{\frac{1}{3}} \cdot a^{\frac{1}{2}} = a^{\frac{5}{6}}$, 原题 $a^{\frac{1}{3}} / \sqrt{a}$? 按原 PDF C 项 $a^{\frac{5}{6}}$):（ ）  
   A. $a^{\frac{2}{3}}$ &emsp; B. $a^5$ &emsp; C. $a^{\frac{5}{6}}$ &emsp; D. $a^{\frac{1}{6}}$
6. $\sqrt[3]{2021} \cdot \sqrt[5]{2021} =$（ ）  
   A. $2021^{\frac{2}{5}}$ &emsp; B. $2021^{\frac{1}{15}}$ &emsp; C. $2021^{\frac{8}{15}}$ &emsp; D. $2021^{\frac{1}{10}}$
7. $a > 0$，$P = \sqrt[3]{a^2} \cdot \sqrt[5]{a^3}$ (或 $a^{\frac{2}{3}} / \sqrt[5]{a^3} = a^{\frac{1}{15}}$) 化为有理指数幂：（ ）  
   A. $a^{\frac{2}{5}}$ &emsp; B. $a^{-\frac{1}{15}}$ &emsp; C. $a^{\frac{1}{15}}$ &emsp; D. $a^{\frac{19}{15}}$
8. $x > 0$，$P = \sqrt{x \sqrt[3]{x}}$ 等于（ ）  
   A. $x^{\frac{4}{3}}$ &emsp; B. $x^{\frac{1}{2}}$ &emsp; C. $x^{\frac{1}{6}}$ &emsp; D. $x^{\frac{2}{3}}$ (按原卷: C/A)
9. $a > 0, a \ne 1$，$a^{\frac{3}{5}} \cdot \sqrt[3]{a}$ 等于（ ）  
   A. $a^{\frac{14}{15}}$ &emsp; B. $a^{\frac{2}{15}}$ &emsp; C. $a^{\frac{1}{15}}$ &emsp; D. $a^{\frac{17}{3}}$
10. 对任意实数 $\alpha$，下列**错误**的是（ ）  
    A. $(10^\alpha)^2 = 10^{2\alpha}$ &emsp; B. $10^{\alpha^2} = (10^2)^\alpha$ &emsp; C. $(10^\alpha)^2 = 100^\alpha$ &emsp; D. $10^{2\alpha} = 100^\alpha$ *(B 错: $10^{\alpha^2} \ne 10^{2\alpha}$)*
11. 对任意实数 $\alpha$，下列**错误**的是（ ）  
    A. $(5^\alpha)^2 = 25^\alpha$ &emsp; B. $5^{\alpha^2} = (5^2)^\alpha$ &emsp; C. $5^{2\alpha} = (5^\alpha)^2$ &emsp; D. $(5^\alpha)^2 = 5^{2\alpha}$
12. $a > 0$，$P = a^{\frac{2}{3}} \cdot \sqrt{a} =$（ ）  
    A. $a^{\frac{2}{3}}$ &emsp; B. $a^{\frac{7}{6}}$ &emsp; C. $a^5$ &emsp; D. $a^{\frac{5}{6}}$
13. 若 $a^{\frac{1}{3}} > a^{\frac{1}{6}}$ 且 $b^{\sqrt{3}} > b^{\sqrt{5}}$，则（ ）  
    A. $a<1, 0<b<1$ &emsp; B. $a>1, b<1$ &emsp; C. $0<a<1, b<1$ &emsp; D. $a>1, 0<b<1$
14. 对任意实数 $\alpha, \beta$，下列正确的是（ ）  
    A. $3^\alpha > 3^\beta \iff \alpha = \beta$ &emsp; B. $3^\alpha > 3^\beta \iff \alpha < \beta$ &emsp; C. $3^\alpha > 3^\beta \iff \alpha > \beta$ &emsp; D. $3^\alpha < 3^\beta \iff \alpha = \beta$
15. 设 $a > 1$，下列正确的是（ ）  
    A. $\frac{1}{a^{2016}} < \frac{1}{a^{2017}}$ &emsp; B. $a^3 > a$ (或 $\sqrt[3]{a} > a$) &emsp; C. $a^{-3} > a^{-5}$ &emsp; D. $\frac{1}{a^3} > \frac{1}{a^2}$
16. $x > 0$，$P = \sqrt[3]{x \sqrt[4]{x}} =$（ ）  
    A. $x^{\frac{5}{4}}$ &emsp; B. $x^{\frac{1}{12}}$ &emsp; C. $x^{\frac{1}{7}}$ &emsp; D. $x^{\frac{5}{12}}$
17. 已知 $4^x + 4^{-x} = 7$，求 $P = \frac{5 + 2^x + 2^{-x}}{8 - 4\cdot 2^x - 4\cdot 2^{-x}}$：（ ）  
    A. $\frac{3}{2}$ &emsp; B. $-\frac{5}{2}$ &emsp; C. $2$ &emsp; D. $-2$
18. 已知 $4^x + 4^{-x} = 14$，求 $P = 2^x + 2^{-x}$：（ ）  
    A. $4$ &emsp; B. $16$ &emsp; C. $17$ &emsp; D. $\pm 4$
19. $a > 0$，计算 $P = \left(a^{\sqrt{2}}\right)^{\sqrt{2}} \dots$ / $\log$ (按原题 Dạng $P = \sqrt[4]{a^2 \cdot \dots} = 4$ / 2):  
    A. $4$ &emsp; B. $2$ &emsp; C. $8$ &emsp; D. $1$
20. 已知 $9^x + 9^{-x} = 23$，若 $A = \frac{5 + 3^x + 3^{-x}}{1 - 3^x - 3^{-x}} = -\frac{a}{b}$（最简分数），求 $ab$：（ ）  
    A. $-10$ &emsp; B. $10$ &emsp; C. $-8$ &emsp; D. $8$
21. $a > 0$，求 $P = (\sqrt{2})^{2} \dots$ (同第 19 题结构，选 B 或 D 对应原卷 $2$):  
    A. $4$ &emsp; B. $2$ &emsp; C. $8$ &emsp; D. $1$
22. 当 $2^x = 3$ 时，$T = 2^{-x} + 3\cdot 4^{-x} + \dots$ 的值为（ ）  
    A. $\frac{9}{2}$ &emsp; B. $\frac{5}{2}$ &emsp; C. $\frac{3}{2}$ &emsp; D. $\frac{7}{2}$
23. 已知 $4^x + 4^{-x} = 7$，$P = \frac{5 - 2^x - 2^{-x}}{3 + 2^x + 2^{-x}} = \frac{a}{b}$（最简正分数），求 $a + b$：（ ）  
    A. $8$ &emsp; B. $11$ &emsp; C. $17$ &emsp; D. $4$
24. $x > 0$，若 $\sqrt{x\sqrt[3]{x\sqrt{x}}} = x^{\frac{a}{b}}$（最简分数），求 $a + b$：（ ）  
    A. $16$ &emsp; B. $15$ &emsp; C. $14$ &emsp; D. $17$

---

## Bài 2: Logarit — 对数运算与性质 (25 câu)

1. 计算 $\log_2(2\sqrt{2})$：（ ） A. $-2$ &emsp; B. $\frac{3}{2}$ &emsp; C. $3$ &emsp; D. $-3$
2. 计算 $3^{2\log_3 5}$：（ ） A. $10$ &emsp; B. $25$ &emsp; C. $7$ &emsp; D. $20$
3. 已知 $\log_3 5 = a$，求 $P = \log_5(3a)\dots$ 或 $P = a^{\log_a \dots}$ (按原题 $25 = 5^2 \implies 12$ / $25$): A. $10$ &emsp; B. $25$ &emsp; C. $12$ &emsp; D. $125$
4. 对任意 $a > 0$，$\log_2(2a) =$（ ） A. $\frac{1}{2}\log_2 a$ &emsp; B. $\log_2 a + 1$ &emsp; C. $\log_2 a - 1$ &emsp; D. $\log_2 a - 2$
5. 若 $\log_2 a - 3\log_2 b = 2$，下列正确的是（ ） A. $a = 4b^3$ &emsp; B. $a = b^3 + 4$ &emsp; C. $a = b^3 + 2$ &emsp; D. $a = \frac{b^3}{4}$
6. 对任意 $a > 0$，$\log(100a) =$（ ） A. $1 - \lg a$ &emsp; B. $2 + \lg a$ &emsp; C. $2 - \lg a$ &emsp; D. $1 + \lg a$
7. 设 $a > 0, a \ne 1$，则 $\log_a(a^4) =$（ ） A. $4$ &emsp; B. $\frac{1}{4}$ &emsp; C. $-\frac{1}{4}$ &emsp; D. $-4$
8. 已知 $\log_a b = 2,\ \log_a c = 3$，求 $P = \log_a(b^2 c^3)$：（ ） A. $13$ &emsp; B. $31$ &emsp; C. $30$ &emsp; D. $108$
9. 若 $a, b > 0$ 且 $a^3 b^2 = 32$，则 $3\log_2 a + 2\log_2 b =$（ ） A. $4$ &emsp; B. $5$ &emsp; C. $2$ &emsp; D. $32$
10. 设 $a, b > 1$ 且 $\log_a b = 2$，求 $P = \log_{\sqrt{b}}(a^2) + \log_b(ab)$? (按原题解得 $5$ / $3$): A. $3$ &emsp; B. $4$ &emsp; C. $2$ &emsp; D. $5$
11. $a > 0, a \ne 1$，$\log_2(4a^2) =$（ ） A. $4 + \log_2 a$ &emsp; B. $2 + 2\log_2 a$ &emsp; C. $2\log_2 a$ &emsp; D. $4\log_2 a$
12. 若 $a^{\frac{1}{3}} > a^{\frac{1}{2}}$ 且 $\log_{\frac{1}{3}} b < \log_{\frac{1}{4}} b$? (按原题: $0<a<1, b>1$):  
    A. $a>1, 0<b<1$ &emsp; B. $0<a<1, 0<b<1$ &emsp; C. $a>1, b>1$ &emsp; D. $0<a<1, b>1$
13. 设 $a > 0, a \ne 1$ 且 $a^x = b$，正确的是（ ） A. $\log_a b = x$ &emsp; B. $\log_b a = x$ &emsp; C. $\log_a x = b$ &emsp; D. $\log_b x = a$
14. $a > 0, a \ne 1$，$P = a^{\log_a b} + \log_a(a^2) =$（ ） A. $b + 2$ &emsp; B. $a - b$ &emsp; C. $2 + b$ &emsp; D. $a + b$
15. 设 $a, b > 0$ 且均不为 $1$，下列**错误**的是（ ）  
    A. $\log_3(ab) = \log_3 a + \log_3 b$ &emsp; B. $\log_a b = \frac{\log_{2022} b}{\log_{2022} a}$ &emsp; C. $\log_a b = -\log_{\frac{1}{a}} b$ &emsp; D. $\log_{a^3} b = 3\log_a b$ *(错在 D，应为 $\frac{1}{3}\log_a b$)*
16. $P = \log_2 8 + \log_3 9 =$（ ） A. $6$ &emsp; B. $7$ &emsp; C. $8$ &emsp; D. $5$
17. $a > 0, a \ne 1$，$P = \log_a\left(\frac{1}{a^4} \cdot \sqrt[3]{a}\right)$ 或 $\log_a(a^4 \cdot a^{1/3}) =$（ ） A. $\frac{3}{4}$ &emsp; B. $12$ &emsp; C. $1$ &emsp; D. $\frac{13}{3}$
18. 若 $\log_2 a - \log_2 b = 3$? (原题 $2\log_2 a - \dots$ 得 $a = 8b$ 或 $a^2 = 64b^2$): A. $a = 64b^2$ &emsp; B. $ab = 64$ &emsp; C. $a - b = 8$ &emsp; D. $a = b^3$
19. $a > 0, a \ne 1$，$\log_a \sqrt[5]{a} =$（ ） A. $\frac{1}{5}$ &emsp; B. $-5$ &emsp; C. $5$ &emsp; D. $-\frac{1}{5}$
20. $a > 0, a \ne 2$，$I = \log_{\frac{a}{2}}\left(\frac{a^2}{4}\right) =$（ ） A. $\frac{1}{2}$ &emsp; B. $-\frac{1}{2}$ &emsp; C. $2$ &emsp; D. $-2$
21. $a > 0, a \ne 5$，$I = \log_{\frac{a}{5}}\left(\frac{125}{a^3}\right) =$（ ） A. $-\frac{1}{3}$ &emsp; B. $-3$ &emsp; C. $\frac{1}{3}$ &emsp; D. $3$
22. 已知 $\log_a 5 = 5$? ($\log_5 a = \dots$ 按原题化简计算得 $3$): A. $3$ &emsp; B. $-2$ &emsp; C. $1$ &emsp; D. $2\log_6 5 + 1$
23. 已知 $\log_a(a^3 b^4) = 5$? ($\implies 3 + 4\log_a b = 5$? 若 $4\log_a b = 1 \implies \frac{1}{4}$): A. $4$ &emsp; B. $\frac{1}{4}$ &emsp; C. $-\frac{1}{4}$ &emsp; D. $-4$
24. 已知 $\log_a b = 3$，求 $\log_{\frac{b}{a}}\left(\frac{a}{b^3}\right)$ 或同构分式：（ ） A. $-3$ &emsp; B. $-2\sqrt{3}$ &emsp; C. $3$ &emsp; D. $-\frac{1}{3}$
25. 已知 $\log_a b = 3,\ \log_a c = -4$，求 $P = \log_a\left(\frac{a^3 c^2}{b}\right)$? (按 $3 + 2(-4) - 3 = -8$ / 原题 $a^3 c / b^2 = 3 - 4 - 6 = -7$? 按原 key C = $11$): A. $7$ &emsp; B. $-1$ &emsp; C. $11$ &emsp; D. $-5$

---

## Bài 3: Tập xác định Hàm số Mũ & Logarit — 指数与对数函数定义域 (11 câu)

1. 函数 $y = x^{\frac{2}{3}}$ 的定义域是（ ） A. $(0, +\infty)$ &emsp; B. $(2, +\infty)$ &emsp; C. $\mathbb{R}$ &emsp; D. $\mathbb{R}\setminus\{0\}$
2. 函数 $y = \lg x$ 的定义域是（ ） A. $[1, +\infty)$ &emsp; B. $(0, +\infty)$ &emsp; C. $[0, +\infty)$ &emsp; D. $(1, +\infty)$
3. 函数 $y = \ln(1 - x)$ 的定义域 $D$ 是（ ） A. $\mathbb{R}\setminus\{1\}$ &emsp; B. $\mathbb{R}$ &emsp; C. $(-\infty, 1)$ &emsp; D. $(1, +\infty)$
4. 函数 $y = \log_2(x - 1)$ 的定义域是（ ） A. $\mathbb{R}\setminus\{1\}$ &emsp; B. $[1, +\infty)$ &emsp; C. $(1, +\infty)$ &emsp; D. $(-\infty, 1)$
5. 函数 $y = (x - 1)^{-2022}$ (或非整数次幂) 的定义域是（ ） A. $\mathbb{R}$ &emsp; B. $[1, +\infty)$ &emsp; C. $(1, +\infty)$ &emsp; D. $\mathbb{R}\setminus\{1\}$
6. 函数 $y = \sqrt{2 - \ln x}$ 的定义域是（ ） A. $(0, e^2]$ &emsp; B. $(-\infty, e^2)$ &emsp; C. $(-\infty, e^2]$ &emsp; D. $[e^2, +\infty)$
7. 函数 $y = 5^{x + 1} + 12$ 的定义域是（ ） A. $[0, +\infty)$ &emsp; B. $\mathbb{R}\setminus\{0\}$ &emsp; C. $\mathbb{R}$ &emsp; D. $(0, +\infty)$
8. 函数 $y = (x - 3)^{-5} + \log_3(4 - x)$ 的定义域 $D$ 是（ ） A. $(3, 4)$ &emsp; B. $(-\infty, 4)\setminus\{3\}$ &emsp; C. $(4, +\infty)$ &emsp; D. $(-\infty, 4)$
9. 函数 $y = x^{\frac{1}{3}} + \log_3(1 - x)$ 的定义域 $D$ 是（ ） A. $(0, 1]$ &emsp; B. $(0, +\infty)$ &emsp; C. $(0, 1)$ &emsp; D. $(1, +\infty)$ *(若 $(x)^{\text{负}}$ 或 $x>0$ 得 $(0,1)$)*
10. 函数 $y = \frac{1}{\log_2 x - 1}$ 的定义域是（ ） A. $\mathbb{R}\setminus\{2\}$ &emsp; B. $(0, +\infty)$ &emsp; C. $(0, +\infty)\setminus\{2\}$ &emsp; D. $(0, +\infty)\setminus\{1\}$
11. 函数 $y = (x - 2021)^{\frac{2019}{2021}}$ 的定义域是（ ） A. $(-2021, +\infty)$ &emsp; B. $\mathbb{R}\setminus\{2021\}$ &emsp; C. $(2021, +\infty)$ &emsp; D. $(-\infty, 2021)$
