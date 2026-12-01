# Bài kiểm tra Checkpoint Mốc 02 — Mũ, Logarit, Lượng giác & Dãy số (Cuối Ngày 08)

> **Phạm vi kiểm tra:** Hàm mũ, Logarit, Giá trị & Phương trình lượng giác, Dãy số – CSC – CSN (Ngày 05–08).
> **Nguồn câu hỏi:** Trích từ đề thi thật CSCA 12/2025 & các đề mẫu (`37`, `42`, `49`).
> **Thời gian làm bài:** 15 phút | **KPI Đạt:** **≥ 8/10 câu đúng (80%)**.

---

## Phần A — Đề làm bài

1. **(Đề thi thật CSCA 12/2025)** Compute $\log_2 32 + \log_{1/2} 32$:
   A. $-5$ &emsp; B. $10$ &emsp; C. $0$ &emsp; D. $5$
2. **(Đề mẫu 2)** Given $a = \log_{0.9} 1.1$, $b = 2^{-0.9}$, $c = \sin\frac{\pi}{6}$, then:
   A. $a < b < c$ &emsp; B. $a < c < b$ &emsp; C. $c < b < a$ &emsp; D. $c < a < b$
3. **(Đề mẫu Mock 3)** Solve $\log_2(x-1) + \log_2(x+3) = 3$.
   A. $-1 + 2\sqrt{3}$ &emsp; B. $1 + 2\sqrt{3}$ &emsp; C. $-1 - 2\sqrt{3}$ &emsp; D. $2\sqrt{3}$
4. **(Đề thi thật CSCA 12/2025)** Given $\sin\alpha = \frac{3}{5}$ and $\alpha$ is in quadrant II, find $\cos\alpha$:
   A. $\frac{4}{5}$ &emsp; B. $-\frac{4}{5}$ &emsp; C. $\frac{3}{4}$ &emsp; D. $-\frac{3}{4}$
5. **(Đề thi thật CSCA 12/2025)** Given $\cos\alpha = -\frac{1}{2}$, $\alpha \in (\frac{\pi}{2}, \pi)$, find $\sin\frac{\alpha}{2}$:
   A. $-\frac{\sqrt{3}}{2}$ &emsp; B. $\frac{\sqrt{3}}{2}$ &emsp; C. $\frac{1}{2}$ &emsp; D. $-\frac{1}{2}$
6. **(Đề thi thật CSCA 12/2025)** Given $\frac{\cos\alpha - \sin\alpha}{\cos\alpha + \sin\alpha} = \frac{1}{3}$, find $\tan\alpha$:
   A. $\frac{1}{2}$ &emsp; B. $\frac{1}{4}$ &emsp; C. $\frac{2}{3}$ &emsp; D. $\frac{1}{3}$
7. **(Đề mẫu 2)** $\sin 65^\circ\cos 85^\circ + \cos 65^\circ\sin 85^\circ =$
   A. $\frac{\sqrt{3}}{2}$ &emsp; B. $-\frac{\sqrt{3}}{2}$ &emsp; C. $\frac{1}{2}$ &emsp; D. $-\frac{1}{2}$
8. **(Đề thi thật CSCA 12/2025)** Arithmetic sequence $\{a_n\}$ satisfies $3(a_2 + a_6) + 2(a_6 + a_{10} + a_{14}) = 24$. Find $S_{13}$:
   A. $104$ &emsp; B. $52$ &emsp; C. $39$ &emsp; D. $26$
9. **(Đề mẫu 2)** Let $S_n$ denote the sum of the first $n$ terms of $\{a_n\}$. If $S_n = 2a_n - 3$, then $S_n =$
   A. $2^n + 1$ &emsp; B. $2^{n+1} - 1$ &emsp; C. $3\cdot 2^n - 3$ &emsp; D. $3\cdot 2^n - 1$
10. **(Đề mẫu Mock 1)** Sum to infinity of geometric series $a_1 = 2$, $r = \frac{1}{4}$ equals:
    A. $2$ &emsp; B. $\frac{8}{3}$ &emsp; C. $\frac{7}{3}$ &emsp; D. $3$

---

## Phần B — Đáp án & Giải thích

| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Đáp án** | **C** | **B** | **A** | **B** | **B** | **A** | **C** | **D** | **C** | **B** |

1. **C:** $5 + (-5) = 0$.
2. **B:** $a = \log_{0.9} 1.1 < 0$; $c = \frac{1}{2}$; $b = 2^{-0.9} > 2^{-1} = \frac{1}{2} \Rightarrow a < c < b$.
3. **A:** ĐK $x > 1$. $\log_2[(x-1)(x+3)] = 3 \iff x^2 + 2x - 3 = 8 \iff x^2 + 2x - 11 = 0 \Rightarrow x = -1 + 2\sqrt{3}$ (nhận).
4. **B:** Góc phần tư II $\Rightarrow \cos\alpha = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$.
5. **B:** $\alpha = \frac{2\pi}{3} \Rightarrow \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$.
6. **A:** Chia tử mẫu cho $\cos\alpha$: $\frac{1 - \tan\alpha}{1 + \tan\alpha} = \frac{1}{3} \iff 3 - 3\tan\alpha = 1 + \tan\alpha \iff \tan\alpha = \frac{1}{2}$.
7. **C:** $\sin(65^\circ + 85^\circ) = \sin 150^\circ = \frac{1}{2}$.
8. **D:** $3(2a_4) + 2(3a_{10}) = 6(a_4 + a_{10}) = 12a_7 = 24 \Rightarrow a_7 = 2 \Rightarrow S_{13} = 13a_7 = 26$.
9. **C:** $n=1: a_1 = 2a_1 - 3 \Rightarrow a_1 = 3$. Với $n\ge 2$: $a_n = S_n - S_{n-1} = 2a_n - 2a_{n-1} \Rightarrow a_n = 2a_{n-1} \Rightarrow S_n = \frac{3(2^n-1)}{2-1} = 3\cdot 2^n - 3$.
10. **B:** $S_\infty = \frac{a_1}{1-r} = \frac{2}{1 - 1/4} = \frac{8}{3}$.
