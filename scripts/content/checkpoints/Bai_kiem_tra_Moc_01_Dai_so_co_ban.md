# Bài kiểm tra Checkpoint Mốc 01 — Nền tảng Đại số (Cuối Ngày 04)

> **Phạm vi kiểm tra:** Tập hợp & ký hiệu $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$, Bất phương trình, Tính đơn điệu, Tập xác định & Tập giá trị (Ngày 01–04).
> **Nguồn câu hỏi:** Trích chọn từ đề thi thật CSCA 12/2025 & các đề mẫu chuẩn (`37`, `42`, `49`).
> **Thời gian làm bài:** 15 phút | **KPI Đạt:** **≥ 8/10 câu đúng (80%)**. Nếu < 8 câu, xem lại phần giảng giải Ngày 02–04 trước khi sang Ngày 05.

---

## Phần A — Đề làm bài (Không nhìn đáp án!)

1. **(Đề thi thật CSCA 12/2025)** Let $A = (-1, 3)$ and $B = [2, 4)$. Find $A \cap B$.
   A. $[2, 3]$ &emsp; B. $[2, 3)$ &emsp; C. $(2, 3]$ &emsp; D. $(2, 3)$
2. **(Đề mẫu 2)** Given the universal set $U = \mathbb{R}$, set $A = \{x \mid x^2 - x - 6 \le 0\}$, and $B = \left\{x \mid \frac{x+1}{x-4} > 0\right\}$, then $A \cap (\complement_U B) =$
   A. $\{x \mid -2 \le x < 4\}$ &emsp; B. $\{x \mid x \le 3 \text{ or } x \ge 4\}$ &emsp; C. $\{x \mid -2 \le x < -1\}$ &emsp; D. $\{x \mid -1 \le x \le 3\}$
3. **(Đề thi thật CSCA 12/2025)** The solution set of $\frac{x-1}{x-2} \le 1$ is:
   A. $(2, +\infty)$ &emsp; B. $[1, 2]$ &emsp; C. $(-\infty, 2)$ &emsp; D. $(-\infty, 1]$
4. **(Đề mẫu Mock 3)** Solve $|2x - 5| > |x + 1|$.
   A. $x < 4/3 \text{ or } x > 6$ &emsp; B. $x \le 4/3 \text{ or } x \ge 6$ &emsp; C. $x < 6$ &emsp; D. $x > 4/3$
5. **(Đề mẫu 2)** Given that the domain of $y = f(x)$ is $[-4, 5]$, the domain of $y = \frac{f(x-1)}{\sqrt{x+2}}$ is:
   A. $[-2, 4]$ &emsp; B. $[-2, 6]$ &emsp; C. $(-2, 4]$ &emsp; D. $(-2, 6]$
6. **(Đề thi thật CSCA 12/2025)** Which of the following is an **odd** function?
   A. $y = x\sin x$ &emsp; B. $y = x^4$ &emsp; C. $y = \cos x$ &emsp; D. $y = x + x^3$
7. **(Đề mẫu 2)** Given $f(x)$ is an even function on $\mathbb{R}$, and $f(x)$ is monotonically increasing on $(0, +\infty)$, then:
   A. $f(-1) = -f(1)$ &emsp; B. $f(-2) < f(1)$ &emsp; C. $f(-1) < f(2)$ &emsp; D. $f(1) > f(2)$
8. **(Đề mẫu Mock 3)** For $f(x) = \frac{x-1}{x+2}$, which statement is true?
   A. Strictly increasing on $(-\infty, -2)$ and $(-2, +\infty)$ &emsp; B. Strictly decreasing on those intervals
   C. Increasing only on $(-2, +\infty)$ &emsp; D. Neither increasing nor decreasing
9. **(Đề mẫu 2)** Given $f(x)$ is an odd function defined on $\mathbb{R}$, and when $x < 0$, $f(x) = 2^x$. Then the range of $f(x)$ is:
   A. $[-1, 1]$ &emsp; B. $(-\infty, -1) \cup (1, +\infty)$ &emsp; C. $(-1, 1)$ &emsp; D. $(-1, 0) \cup (0, 1)$
10. **(Đề thi thật CSCA 12/2025)** Which function is identical to $y = |x|$?
    A. $y = \sqrt[3]{x^3}$ &emsp; B. $y = (\sqrt{x})^2$ &emsp; C. $y = x$ &emsp; D. $y = \sqrt{x^2}$

---

## Phần B — Đáp án & Giải thích tự chấm KPI

| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Đáp án** | **B** | **D** | **C** | **A** | **D** | **D** | **C** | **A** | **C** | **D** |

1. **B:** $(-1, 3) \cap [2, 4) = [2, 3)$.
2. **D:** $A = [-2, 3]$; $B = (-\infty, -1) \cup (4, +\infty) \Rightarrow \complement_U B = [-1, 4] \Rightarrow A \cap \complement_U B = [-1, 3]$.
3. **C:** $\frac{x-1}{x-2} - 1 = \frac{1}{x-2} \le 0 \iff x - 2 < 0 \iff x < 2$. *(Không nhân chéo $x-2$!)*
4. **A:** Bình phương hai vế: $(2x-5)^2 > (x+1)^2 \iff (x-6)(3x-4) > 0 \iff x < \frac{4}{3}$ hoặc $x > 6$.
5. **D:** $\begin{cases} -4 \le x-1 \le 5 \\ x+2 > 0 \end{cases} \iff \begin{cases} -3 \le x \le 6 \\ x > -2 \end{cases} \iff (-2, 6]$.
6. **D:** $f(-x) = (-x) + (-x)^3 = -(x+x^3) = -f(x)$. (A, B, C đều là hàm chẵn).
7. **C:** Hàm chẵn nên $f(-1) = f(1)$; đồng biến trên $(0, +\infty)$ nên $f(1) < f(2) \Rightarrow f(-1) < f(2)$.
8. **A:** $f(x) = 1 - \frac{3}{x+2}$ có $f'(x) = \frac{3}{(x+2)^2} > 0$ trên từng khoảng xác định.
9. **C:** Với $x<0$: $2^x \in (0, 1)$. Vì hàm lẻ nên $f(0)=0$, và với $x>0$: $f(x) = -f(-x) \in (-1, 0)$. Hợp lại: $(-1, 1)$.
10. **D:** $y = \sqrt{x^2} = |x|$ xác định với mọi $x \in \mathbb{R}$.
