## 1. Tập hợp & Bất đẳng thức (`集合与不等式`)
- **Ký hiệu:** $\mathbb{N}$ (`自然数`), $\mathbb{Z}$ (`整数`), $\mathbb{Q}$ (`有理数`), $\mathbb{R}$ (`实数`), $\varnothing$ (`空集`). Giao $A\cap B$ (`交集`), Hợp $A\cup B$ (`并集`), Phần bù $\complement_U A$ (`补集`). Tập có $n$ phần tử có **$2^n$ tập con**, **$2^n-1$ tập con khác rỗng**, **$2^n-2$ tập con thực sự khác rỗng**.
- **Điều kiện Cần & Đủ:** $P \Rightarrow Q$ ($P$ **充分条件** đủ của $Q$); $Q \Rightarrow P$ ($P$ **必要条件** cần của $Q$). Mẹo tập hợp: $A \subsetneq B \implies A$ là *đủ không cần*, $B$ là *cần không đủ*.
- **BĐT & Giải BPT:** $a>0, b>0 \implies a+b \ge 2\sqrt{ab}$ (`当且仅当` $a=b$). **BPT phân thức:** $\frac{f(x)}{g(x)} \le 0 \iff f(x)g(x)\le 0 \text{ và } g(x)\ne 0$ *(Cấm nhân chéo khử mẫu khi chưa biết dấu!)*. $\Delta = b^2-4ac < 0, a>0 \implies ax^2+bx+c > 0\ \forall x\in\mathbb{R}$ (`恒成立`).

## 2. Hàm số (`函数`), Mũ–Logarit (`指数·对数`) & Lũy thừa (`幂函数`)
- **Tính chất:** **Chẵn (`偶函数`):** $f(-x)=f(x)$ (đối xứng trục $Oy$); **Lẻ (`奇函数`):** $f(-x)=-f(x)$ (đối xứng gốc $O$, nếu xác định tại $0 \implies f(0)=0$). **Đỉnh Parabol $y=ax^2+bx+c$:** $x_0 = -\frac{b}{2a}$.
- **Mũ & Logarit ($a>0, a\ne 1$):** $a>1 \implies$ đồng biến (`单调递增`); $0<a<1 \implies$ nghịch biến (`单调递减`). Luôn nhớ $a^x > 0$ và điều kiện $\log_a u \implies u > 0$. Công thức đổi cơ số: $\log_a b = \frac{\ln b}{\ln a}$, $\log_{a^m} b^n = \frac{n}{m}\log_a b$, $a^{\log_a N}=N$.

## 3. Lượng giác (`三角函数`) & Dãy số (`数列`)
- **Góc phần tư:** *"Nhất cả, nhì sin (`II: sin+`), tam tan (`III: tan+,cot+`), tứ cos (`IV: cos+`)"*. $\sin^2\alpha+\cos^2\alpha=1$; $1+\tan^2\alpha=\frac{1}{\cos^2\alpha}$.
- **Công thức cộng & Nhân đôi:** $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$; $\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$; $\sin 2a=2\sin a\cos a$; $\cos 2a=\cos^2 a-\sin^2 a=2\cos^2 a-1=1-2\sin^2 a$. Chu kỳ `最小正周期` của $A\sin(\omega x+\varphi)+C$: $T=\frac{2\pi}{|\omega|}$; của $\tan(\omega x+\varphi)$: $T=\frac{\pi}{|\omega|}$.
- **Cấp số cộng (`等差数列`):** $a_n=a_1+(n-1)d$; $S_n=\frac{n(a_1+a_n)}{2}=na_1+\frac{n(n-1)}{2}d$; $m+n=p+q \implies a_m+a_n=a_p+a_q$.
- **Cấp số nhân (`等比数列`):** $a_n=a_1 q^{n-1}$; $S_n=\frac{a_1(1-q^n)}{1-q}\ (q\ne 1)$; $S_\infty=\frac{a_1}{1-q}\ (|q|<1)$. Liên hệ tổng quát: $a_n = S_n - S_{n-1}\ (n\ge 2)$, kiểm tra $n=1$ riêng!

## 4. Đạo hàm (`导数`), Đường thẳng (`直线`), Đường tròn (`圆`) & Conic (`圆锥曲线`)
- **Đạo hàm:** $(x^n)'=nx^{n-1}$, $(e^x)'=e^x$, $(a^x)'=a^x\ln a$, $(\ln x)'=\frac{1}{x}$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$. Tiếp tuyến (`切线`) tại $x_0$: $y - f(x_0) = f'(x_0)(x - x_0)$. $\int_a^b f(x)dx = F(b)-F(a)$.
- **Đường thẳng $Ax+By+C=0$:** Hệ số góc $k=-\frac{A}{B}=\tan\alpha$ ($\alpha\in[0,\pi)$). Song song `平行`: $A_1B_2=A_2B_1$; Vuông góc `垂直`: $A_1A_2+B_1B_2=0$ ($k_1k_2=-1$). Khoảng cách: $d(M_0,\Delta)=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.
- **Đường tròn:** $(x-a)^2+(y-b)^2=R^2$; $x^2+y^2+Dx+Ey+F=0 \implies$ tâm $(-\frac{D}{2},-\frac{E}{2})$, $R=\frac{\sqrt{D^2+E^2-4F}}{2}$. Dây cung (`弦长`): $AB=2\sqrt{R^2-d^2}$.
- **Ba đường Conic:**
  - **Elip (`椭圆`):** $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a>b>0)$, $c^2=a^2-b^2$, $MF_1+MF_2=2a$, tâm sai $e=\frac{c}{a}<1$.
  - **Hypebol (`双曲线`):** $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$, $c^2=a^2+b^2$, $|MF_1-MF_2|=2a$, tiệm cận (`渐近线`) $y=\pm\frac{b}{a}x$, $e=\frac{c}{a}>1$.
  - **Parabol (`抛物线`):** $y^2=2px\ (p>0)$, tiêu điểm (`焦点`) $F(\frac{p}{2},0)$, đường chuẩn (`准线`) $x=-\frac{p}{2}$, $MF=x_M+\frac{p}{2}$.

## 5. Vectơ (`向量`), Số phức (`复数`), Không gian (`立体几何`) & XSTK (`概率统计`)
- **Vectơ:** $\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2=|\vec{a}||\vec{b}|\cos\theta$; hình chiếu (`投影`) lên $\vec{b}$ là $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$. Chóp/Cầu/Nón/Trụ: $V_{\text{chóp}}=\frac{1}{3}Sh$, $V_{\text{cầu}}=\frac{4}{3}\pi R^3$, $S_{\text{cầu}}=4\pi R^2$.
- **Số phức $z=a+bi$:** $i^2=-1$; môđun (`模`) $|z|=\sqrt{a^2+b^2}$; liên hợp (`共轭`) $\overline{z}=a-bi$; phần ảo (`虚部`) là **$b$** (KHÔNG có chữ $i$!).
- **XSTK:** Kỳ vọng $E(aX+b)=aE(X)+b$; Phương sai **bình phương hệ số**: $D(aX+b)=a^2D(X)=E(X^2)-[E(X)]^2$. Nhị thức $X\sim B(n,p) \implies E=np,\ D=np(1-p)$. Phân phối chuẩn $X\sim N(\mu,\sigma^2)$ đối xứng qua $x=\mu$; "cao gầy" $\iff \sigma$ nhỏ (ổn định hơn).

## 6. Từ vựng Bẫy Đọc Đề Nhanh (中文高频陷阱)
| Chữ Hán (Pinyin) | Nghĩa & Bẫy cần tránh | Chữ Hán (Pinyin) | Nghĩa & Bẫy cần tránh |
| :--- | :--- | :--- | :--- |
| **错误的是 / 不正确的是** (*cuòwù*) | Chọn câu **SAI** (đừng khoanh A đúng!) | **实轴 / 虚轴** (*shízhóu / xūzhóu*) | Trục thực $2a$ / Trục ảo $2b$ (lấy cả $2\times$) |
| **焦距** (*jiāojù*) | Tiêu cự $= 2c$ (**cấm** chọn $c$!) | **虚部** (*xūbù*) | Phần ảo của $a+bi$ là $b$ (**bỏ** $i$) |
| **截距** (*jiéjù*) | Giao điểm trục tọa độ (**có thể âm!**) | **至少** (*zhìshǎo*) | Ít nhất $\implies 1 - P(\text{Không có cái nào})$ |
