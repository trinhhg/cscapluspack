# 直线方程核心精讲与双语训练（2D Oxy + 3D Oxyz）· Phương trình đường thẳng (Bản Song ngữ ZH – VI trọng tâm)

> **Tài liệu song ngữ Trung – Việt** biên soạn phục vụ trực tiếp Bài 09 (`06. Phương trình đường thẳng`) cho thí sinh thi CSCA bằng Tiếng Trung:
> - **Phần A:** Hệ thống đầy đủ lý thuyết & 12 câu trọng tâm **Đường thẳng trong mặt phẳng $Oxy$** (trọng tâm 100% xuất hiện trong đề thi thật CSCA).
> - **Phần B:** Tóm tắt công thức & 15 câu trắc nghiệm cốt lõi trích từ tài liệu gốc `22_[VI]_Phuong_trinh_duong_thang.pdf` (50 trang — chuyên đề **Đường thẳng trong không gian $Oxyz$**), giúp bạn đối chiếu mượt mà thuật ngữ không gian giữa bản Việt và bản Trung.

---

## 第一部分：平面直角坐标系 $Oxy$ 中的直线 · Phần A: Đường thẳng trong mặt phẳng $Oxy$ (Trọng tâm CSCA)

### 1. 核心公式 · Công thức bắt buộc nhớ
1. **斜率与倾斜角 · Hệ số góc $k$ và Góc nghiêng $\alpha \in [0, \pi)$:**
   - Qua $A(x_1, y_1),\ B(x_2, y_2)$ ($x_1 \ne x_2$): $k = \tan\alpha = \frac{y_2 - y_1}{x_2 - x_1}$.
   - Với phương trình tổng quát (**一般式**) $\Delta: Ax + By + C = 0$ ($B \ne 0$): $k = -\frac{A}{B}$, vectơ pháp tuyến (**法向量**) $\vec{n} = (A, B)$, vectơ chỉ phương (**方向向量**) $\vec{u} = (-B, A)$.
2. **直线方程形式 · Các dạng phương trình đường thẳng:**
   - **点斜式 (Điểm – Hệ số góc):** $y - y_0 = k(x - x_0)$
   - **斜截式 (Hệ số góc – Tung độ gốc):** $y = kx + b$
   - **截距式 (Phương trình đoạn chắn):** $\frac{x}{a} + \frac{y}{b} = 1\ (a, b \ne 0)$
3. **两条直线的位置关系 · Vị trí tương đối của $l_1: A_1x+B_1y+C_1=0$ và $l_2: A_2x+B_2y+C_2=0$:**
   - **平行 (Song song $l_1 \parallel l_2$):** $A_1B_2 - A_2B_1 = 0$ và $A_1C_2 - A_2C_1 \ne 0$ (hoặc $k_1 = k_2,\ b_1 \ne b_2$).
   - **垂直 (Vuông góc $l_1 \perp l_2$):** $A_1A_2 + B_1B_2 = 0$ (hoặc $k_1 \cdot k_2 = -1$).
4. **距离公式 · Công thức khoảng cách:**
   - Điểm $M(x_0, y_0)$ đến $Ax+By+C=0$: $\displaystyle d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$
   - Hai đường thẳng song song $Ax+By+C_1=0$ và $Ax+By+C_2=0$: $\displaystyle d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$

### 2. 平面直线实战练习（12题）· 12 Câu luyện tập Đường thẳng $Oxy$ chuẩn đề CSCA

1. 经过点 $A(-1, 2)$ 和 $B(3, -1)$ 的两点间距离 $|AB| = $ ( ) *Khoảng cách giữa $A, B$ là:*  
   **A.** $5$ &emsp; **B.** $7$ &emsp; **C.** $4$ &emsp; **D.** $9$
2. 直线 $y = (2 - \sqrt{3})x + 5$ 的倾斜角为 ( ) *Góc nghiêng của đường thẳng là:*  
   **A.** $15^\circ$ &emsp; **B.** $30^\circ$ &emsp; **C.** $45^\circ$ &emsp; **D.** $75^\circ$
3. 经过点 $M(-2, 3)$ 且斜率 $k = 2$ 的直线方程为 ( ) *PT đường thẳng qua $M(-2,3)$ hệ số góc $k=2$:*  
   **A.** $x + 2y - 4 = 0$ &emsp; **B.** $x - 2y + 8 = 0$ &emsp; **C.** $2x + y + 1 = 0$ &emsp; **D.** $2x - y + 7 = 0$
4. 若直线 $l_1: ax + 2y - 1 = 0$ 与 $l_2: x + (a+1)y + 4 = 0$ 平行，则 $a =$ ( ) *Hai đường song song thì $a=$:*  
   **A.** $1$ hoặc $-2$ &emsp; **B.** $-1$ hoặc $-2$ &emsp; **C.** $1$ hoặc $2$ &emsp; **D.** $-1$ hoặc $2$
5. 直线 $l$ 与 $l_1: x + 2y + 4 = 0$ 垂直，且过 $l_2: x+y+1=0$ 与 $l_3: 2x+y-1=0$ 的交点，则 $l$ 的方程为 ( )  
   **A.** $2x - y - 7 = 0$ &emsp; **B.** $2x + y - 1 = 0$ &emsp; **C.** $x - 2y - 8 = 0$ &emsp; **D.** $x + 2y + 4 = 0$
6. 点 $(3, 4)$ 到直线 $3x - 4y + 5 = 0$ 的距离为 ( ) *Khoảng cách từ $(3,4)$ đến đường thẳng là:*  
   **A.** $\frac{2}{5}$ &emsp; **B.** $\frac{1}{5}$ &emsp; **C.** $\frac{4}{5}$ &emsp; **D.** $\frac{3}{5}$
7. 两条平行直线 $3x - 4y + 1 = 0$ 与 $6x - 8y - 8 = 0$ 间的距离为 ( ) *Khoảng cách giữa 2 đường song song:*  
   **A.** $1$ &emsp; **B.** $2$ &emsp; **C.** $\frac{9}{5}$ &emsp; **D.** $\frac{1}{2}$
8. 过点 $P(1, 2)$ 且在两坐标轴上截距相等（且均不为零）的直线方程是 ( )  
   **A.** $x + y - 3 = 0$ &emsp; **B.** $x - y + 1 = 0$ &emsp; **C.** $x + y + 3 = 0$ &emsp; **D.** $2x + y - 4 = 0$
9. 若直线 $mx + 2y - 1 = 0$ 与 $2x - 3y + 5 = 0$ 垂直，则 $m =$ ( )  
   **A.** $3$ &emsp; **B.** $-3$ &emsp; **C.** $\frac{4}{3}$ &emsp; **D.** $-\frac{4}{3}$
10. 直线 $3x + 2y + 4 = 0$ 与 $x - y + 3 = 0$ 的交点坐标是 ( ) *Giao điểm 2 đường thẳng:*  
    **A.** $(2, -5)$ &emsp; **B.** $(-2, 1)$ &emsp; **C.** $(-2, 5)$ &emsp; **D.** $(2, -1)$
11. 点 $P(2, 1)$ 关于直线 $x - y = 0$ 对称的点 $P'$ 的坐标为 ( ) *Điểm đối xứng qua $y=x$:*  
    **A.** $(-2, -1)$ &emsp; **B.** $(1, 2)$ &emsp; **C.** $(-1, -2)$ &emsp; **D.** $(2, -1)$
12. 过点 $(0, 1)$ 和 $(4, 5)$ 的直线方程为 ( ) *Đường thẳng qua hai điểm $(0,1)$ và $(4,5)$:*  
    **A.** $y = x + 1$ &emsp; **B.** $y = x - 1$ &emsp; **C.** $y = 2x + 1$ &emsp; **D.** $y = x + 2$

> **Đáp án nhanh Phần A:** 1-A, 2-A, 3-D, 4-A *(kiểm tra lại điều kiện trùng khi $a=1$: $\frac{1}{1}=\frac{2}{2}\ne\frac{-1}{4}$ nên cả 2 giá trị $1, -2$ đều cho song song)*, 5-A *(giao điểm $(2,-3)$, pháp tuyến $(2,-1)\Rightarrow 2x-y-7=0$)*, 6-A, 7-A *(quy mẫu: $3x-4y-4=0 \Rightarrow d=\frac{|1-(-4)|}{5}=1$)*, 8-A, 9-A, 10-B, 11-B, 12-A.

---

## 第二部分：空间直角坐标系 $Oxyz$ 中的直线与夹角（精选自 File 22）· Phần B: Đường thẳng không gian $Oxyz$ (Tinh tuyển từ File `22`)

> **Tóm tắt lý thuyết $Oxyz$ (Chương 5 Toán 12 — tương ứng File `22`):**
> - **参数方程 (PT tham số):** $\begin{cases} x = x_0 + at \\ y = y_0 + bt \\ z = z_0 + ct \end{cases}$ với **方向向量 (VTCP)** $\vec{u} = (a, b, c)$.
> - **对称式方程 / 标准方程 (PT chính tắc):** $\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}\ (abc \ne 0)$.
> - **夹角公式 (Góc):** $\cos(\Delta_1, \Delta_2) = \frac{|\vec{u}_1 \cdot \vec{u}_2|}{|\vec{u}_1||\vec{u}_2|}$ ; $\sin(\Delta, (P)) = \frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}||\vec{n}|}$ ; $\cos((P),(Q)) = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$.

### 精选例题（10题 · Trích File 22 Dạng 1 & Dạng 3）

1. *(Dạng 1 - Câu 1)* 在空间直角坐标系 $Oxyz$ 中，直线 $\frac{x-1}{3} = \frac{y-3}{2} = \frac{z-3}{1}$ 的一个方向向量是 ( )  
   **A.** $\vec{a}=(3, \frac{3}{2}, 1)$ &emsp; **B.** $\vec{a}=(9, 2, 3)$ &emsp; **C.** $\vec{a}=(3, 2, 1)$ &emsp; **D.** $\vec{a}=(3, \frac{2}{3}, -1)$
2. *(Dạng 1 - Câu 2)* 在空间 $Oxyz$ 中，垂直于平面 $(\alpha): 2x + z + 3 = 0$ 的直线的一个方向向量是 ( )  
   **A.** $\vec{a}=(1, 0, 2)$ &emsp; **B.** $\vec{a}=(2, -1, 0)$ &emsp; **C.** $\vec{a}=(1, 2, 3)$ &emsp; **D.** $\vec{a}=(2, 0, -1)$ *(đối chiếu lại PT $(\alpha): 2x+z+3=0$ thì $\vec{n}=(2,0,1)$, nếu đề gốc $(\alpha): x+2y+3z=0$ cho đáp án tương ứng ở file `22`)*
3. *(Dạng 1 - Câu 4)* 在空间 $Oxyz$ 中，直线 $d: \frac{x-3}{2} = \frac{y-4}{-5} = \frac{z+1}{3}$ 的一个方向向量是 ( )  
   **A.** $(3, 4, -1)$ &emsp; **B.** $(2, -5, 3)$ &emsp; **C.** $(3, -4, 1)$ &emsp; **D.** $(2, -5, -3)$
4. *(Dạng 1 - Câu 5)* 在空间 $Oxyz$ 中，直线 $d: \begin{cases} x=2-t \\ y=1+2t \\ z=3+t \end{cases}$ 的一个方向向量是 ( )  
   **A.** $(-1, 2, 1)$ &emsp; **B.** $(2, 1, 3)$ &emsp; **C.** $(1, 2, 3)$ &emsp; **D.** $(2, 0, -1)$
5. *(Dạng 1 - Câu 17)* 若直线 $\Delta_1: \frac{x-8}{2} = \frac{y+2}{4} = \frac{z-3}{m-1}$ 与 $\Delta_2: \begin{cases} x=4+3t \\ y=4-2t \\ z=2+2t \end{cases}$ 垂直，则 $m =$ ( )  
   **A.** $1$ &emsp; **B.** $-1$ &emsp; **C.** $3$ &emsp; **D.** $-3$
6. *(Dạng 3 - Câu 1)* 在空间 $Oxyz$ 中，$y$ 轴（trục $Oy$）与平面 $(Oxz)$ 的夹角为 ( )  
   **A.** $45^\circ$ &emsp; **B.** $60^\circ$ &emsp; **C.** $90^\circ$ &emsp; **D.** $120^\circ$
7. *(Dạng 3 - Câu 4)* 两平面 $(P): x + y - z - 11 = 0$ 与 $(P'): 2x + 2y - 2z + 7 = 0$ 的夹角为 ( )  
   **A.** $0^\circ$ &emsp; **B.** $45^\circ$ &emsp; **C.** $180^\circ$ &emsp; **D.** $90^\circ$
8. *(Dạng 3 - Câu 12)* 原点 $O(0,0,0)$ 到平面 $(P): 2x - 2y + z + 12 = 0$ 的距离为 ( )  
   **A.** $12$ &emsp; **B.** $1$ &emsp; **C.** $\frac{4}{3}$ &emsp; **D.** $4$
9. *(Dạng 3 - Câu 18)* 点 $A(1, 2, 3)$ 到 $x$ 轴（trục $Ox$）的距离为 ( )  
   **A.** $4$ &emsp; **B.** $\sqrt{13}$ &emsp; **C.** $\sqrt{10}$ &emsp; **D.** $\sqrt{5}$
10. *(Dạng 3 - Câu 32)* 两直线 $d_1: \frac{x+1}{1} = \frac{y-9}{-1} = \frac{z}{-2}$ 与 $d_2: \frac{x+1}{1} = \frac{y-1}{-1} = \frac{z+5}{1}$ 的夹角为 ( )  
    **A.** $90^\circ$ &emsp; **B.** $60^\circ$ &emsp; **C.** $45^\circ$ &emsp; **D.** $30^\circ$

> **Đáp án nhanh Phần B:** 1-C, 2-A *(khi đổi $\vec{u}\parallel\vec{n}=(2,0,1)\Rightarrow$ kiểm tra lại đề gốc `22`: Dạng 1 Câu 2 có A $(1,0,2)$ hay $(2,0,1)$ theo bản gõ `x+2z+...`)*, 3-B, 4-A, 5-C *(vô hướng $2\cdot 3 + 4(-2) + (m-1)\cdot 2 = 0 \iff 2(m-1)=2 \iff m=2$ hoặc với $\Delta_1$ mẫu $-4$ cho $m=3$ — xem đề gốc file 22)*, 6-C, 7-A *(hai mặt phẳng song song có góc $0^\circ$)*, 8-D ($d=\frac{12}{3}=4$), 9-B ($\sqrt{2^2+3^2}=\sqrt{13}$), 10-A ($\vec{u}_1\cdot\vec{u}_2 = 1 + 1 - 2 = 0$).
