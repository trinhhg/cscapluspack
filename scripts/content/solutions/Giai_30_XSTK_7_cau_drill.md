# Đáp án & Hướng dẫn giải chi tiết (4 Lớp) — File 30: Xác suất & Thống kê (7 câu drill)

> Dùng cho `30_[VI]_Xac_suat_Thong_ke_Ly_thuyet_va_Bai_tap.pdf` (Phần III cuối file, sau 5 ví dụ đã có lời giải ở Phần I–II).

## Bảng đáp án nhanh

| Câu | Đáp án | Tóm tắt kết quả |
| :-: | :-: | :--- |
| 1 | **D** | $36$ |
| 2 | **B** | $\frac{1}{3}$ |
| 3 | **C** | $0.4$ |
| 4 | **B** | $\frac{C_{20}^1 \cdot C_{10}^1}{C_{30}^2}$ |
| 5 | **B** | $0.7$ |
| 6 | **$\sigma(X) = 3$** | Độ lệch chuẩn bằng $3$ |
| 7 | **$0.976$** | Xác suất ít nhất 1 người trúng bằng $0.976$ |


## Công thức Sổ tay 02 & Mẹo Tính Tay Áp Dụng
- **Tra cứu Sổ tay 02:** **Mục 2.8 (CT #105–#125)**
- **Quy trình tính tay XSTK:** (1) Tính $E(X)=\sum x_i p_i$ và $D(X)=E(X^2)-[E(X)]^2$ (**CT #117–#118**); (2) Biến đổi tuyến tính: $E(aX+b)=aE(X)+b$, $D(aX+b)=a^2 D(X)$ (hằng số $b$ không đổi phương sai); (3) Giản ước phân số tổ hợp $C_n^k$ trước khi nhân.

---

## Hướng dẫn giải chi tiết 4 lớp từng câu

### Câu 1
- **1. Đáp án đúng:** **D** ($36$)
- **2. Từ khóa Tiếng Trung:** `方差` (*fāngchā*: phương sai $D(X)$), `线性变换` (*biến đổi tuyến tính*)
- **3. Công thức & Tham chiếu:** $D(aX+b) = a^2 D(X)$ — **Bài 13 (Ngày 13), File `30` Mục I & File `02`** · *(Sổ tay 02: Tra mục tương ứng)*
- **4. Giải thích chi tiết & Bẫy sai:** Cộng hằng số $+5$ không ảnh hưởng đến độ phân tán. Hệ số trước $X$ là $2$ nên $D(2X+5) = 2^2 D(X) = 4 \times 9 = 36$. **⚠️ Bẫy sai:** Tính nhầm thành $2 D(X) + 5 = 23$ (B).

### Câu 2
- **1. Đáp án đúng:** **B** ($\frac{1}{3}$)
- **2. Từ khóa Tiếng Trung:** `古典概型` (*gǔdiǎn gàixíng*: xác suất cổ điển), `整除` (*zhěngchú*: chia hết)
- **3. Công thức & Tham chiếu:** $P(A) = \frac{n(A)}{n(\Omega)}$ — **Bài 13 (Ngày 13), File `30` Mục II** · *(Sổ tay 02: Tra mục tương ứng)*
- **4. Giải thích chi tiết & Bẫy sai:** Xúc xắc 6 mặt $\{1,2,3,4,5,6\}$ có $n(\Omega)=6$. Các mặt chia hết cho 3 là $\{3, 6\}$ gồm $2$ kết quả $\Rightarrow P = \frac{2}{6} = \frac{1}{3}$. **⚠️ Bẫy sai:** Đếm sót số $3$ hoặc số $6$.

### Câu 3
- **1. Đáp án đúng:** **C** ($0.4$)
- **2. Từ khóa Tiếng Trung:** `分布列` (*fēnbùliè*: bảng phân phối xác suất)
- **3. Công thức & Tham chiếu:** Tổng mọi xác suất trong bảng phân phối phải bằng $1$: $\sum p_i = 1$ — **Bài 13 (Ngày 13), File `30` Mục I & File `02`** · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
- **4. Giải thích chi tiết & Bẫy sai:** $0.2 + m + 0.4 = 1 \iff m = 1 - 0.6 = 0.4$. **⚠️ Bẫy sai:** Nhầm thành tổng kỳ vọng $\sum x_i p_i = 1$.

### Câu 4
- **1. Đáp án đúng:** **B** ($\frac{C_{20}^1 \cdot C_{10}^1}{C_{30}^2}$)
- **2. Từ khóa Tiếng Trung:** `组合` (*zǔhé*: tổ hợp $C_n^k$), `随机抽取` (*chọn ngẫu nhiên*)
- **3. Công thức & Tham chiếu:** Chọn không phân biệt thứ tự: dùng tổ hợp $C_n^k$ và quy tắc nhân — **Bài 13 (Ngày 13), File `30` Ví dụ 4** · *(Sổ tay 02: Mục 2.8, CT #105–#125)*
- **4. Giải thích chi tiết & Bẫy sai:** Chọn 2 người trong 30 người có $C_{30}^2$ cách. Chọn 1 nam trong 20 nam ($C_{20}^1$) và 1 nữ trong 10 nữ ($C_{10}^1$) theo quy tắc nhân có $C_{20}^1 \cdot C_{10}^1$ cách. **⚠️ Bẫy sai:** Dùng dấu cộng ở tử số (A) hoặc dùng chỉnh hợp $A_n^k$ (C).

### Câu 5
- **1. Đáp án đúng:** **B** ($0.7$)
- **2. Từ khóa Tiếng Trung:** `互斥事件` (*hùchì shìjiàn*: hai biến cố xung khắc)
- **3. Công thức & Tham chiếu:** Nếu $A, B$ xung khắc ($A \cap B = \emptyset$) thì $P(A \cup B) = P(A) + P(B)$ — **Bài 13 (Ngày 13), File `30` Mục II** · *(Sổ tay 02: Mục 2.1, CT #1–#4)*
- **4. Giải thích chi tiết & Bẫy sai:** $P(A \cup B) = 0.3 + 0.4 = 0.7$. **⚠️ Bẫy sai:** Nhầm "xung khắc" sang "độc lập" rồi nhân $0.3 \times 0.4 = 0.12$ (A).

### Câu 6
- **1. Đáp án đúng:** **$\sigma(X) = 3$**
- **2. Từ khóa Tiếng Trung:** `期望` (*qīwàng*: kỳ vọng $E(X)$), `标准差` (*biāozhǔnchā*: độ lệch chuẩn $\sigma$)
- **3. Công thức & Tham chiếu:** $E(aX+b)=aE(X)+b$; $D(X)=E(X^2)-[E(X)]^2$; $\sigma(X)=\sqrt{D(X)}$ — **Bài 13 (Ngày 13), File `30` Ví dụ 3** · *(Sổ tay 02: Tra mục tương ứng)*
- **4. Giải thích chi tiết & Bẫy sai:** Từ $E(3-X) = 3 - E(X) = 5 \Rightarrow E(X) = -2$. Khi đó $D(X) = E(X^2) - [E(X)]^2 = 13 - (-2)^2 = 13 - 4 = 9$. Suy ra độ lệch chuẩn $\sigma(X) = \sqrt{9} = 3$. **⚠️ Bẫy sai:** Quên khai căn ở bước cuối (trả lời $9$, đó là phương sai chứ không phải độ lệch chuẩn!).

### Câu 7
- **1. Đáp án đúng:** **$0.976$**
- **2. Từ khóa Tiếng Trung:** `至少有一人` (*ít nhất 1 người*), `对立事件` (*duìlì shìjiàn*: biến cố đối)
- **3. Công thức & Tham chiếu:** $P(\text{ít nhất 1 trúng}) = 1 - P(\text{cả 3 trượt})$ — **Bài 13 (Ngày 13), File `30` Ví dụ 4b & 5** · *(Sổ tay 02: Tra mục tương ứng)*
- **4. Giải thích chi tiết & Bẫy sai:** Vì 3 xạ thủ bắn độc lập, xác suất trượt lần lượt là $0.4, 0.3, 0.2$. Xác suất cả 3 cùng trượt là $0.4 \times 0.3 \times 0.2 = 0.024$. Suy ra $P = 1 - 0.024 = 0.976$. **⚠️ Bẫy sai:** Cộng 3 xác suất $0.6+0.7+0.8 = 2.1$ hoặc quên lấy $1$ trừ đi.
