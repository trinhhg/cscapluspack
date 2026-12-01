# Tiến Độ Nâng Cấp Bộ Tự Học Toán CSCA 75+ (v3.0)

> Cập nhật sau khi hoàn thành toàn bộ bản nâng cấp Workspace 2 cột, Flashcard & CBT tự chấm điểm.

## Phiên bản v3.0 — Workspace Cây Tuần Tự, Flashcard 221 Từ & Thi Trên Máy (CBT)
- [x] **Giao diện Workspace 2 cột tông Xanh Lá Emerald:** Đồng bộ màu chủ đạo Emerald/Teal (`#059669` / `#0d9488`) trên [tokens.css](scripts/lib/tokens.css) cho cả dashboard và toàn bộ 84 trang HTML.
- [x] **Bộ icon & Cờ Quốc gia Vector SVG:** Thay toàn bộ emoji giao diện và cờ `VN`/`CN`/`GB` bằng vector SVG tại [icons.mjs](scripts/lib/icons.mjs) để hiển thị chuẩn trên mọi hệ điều hành.
- [x] **Cây Lộ Trình Tuần Tự 4 Bước & Auto-Pinyin:** Phân nhánh rõ `Bước 1 (Từ vựng + Công thức trích nguyên văn + Tính tay)` → `Bước 2 (Lý thuyết)` → `Bước 3 (Bài tập Core 3A → Mở rộng 3B theo thứ tự tuần tự, tự lọc EN ở chế độ Việt–Trung)` → `Bước 4 (Checkpoint & Chốt ngày)`; sửa lỗi thoát `<summary>` và hiển thị sẵn Pinyin trong `Bai_hoc.html`.
- [x] **Trích Xuất Nguyên Văn Công Thức Sổ Tay `02`:** [handbook_index.mjs](scripts/lib/handbook_index.mjs) trích `CT #1–#136` kèm KaTeX đầy đủ nhúng thẳng vào Bước 1 từng ngày và đầu mỗi file lời giải `Giai_*.html`.
- [x] **Luyện Từ Vựng Kép (Gõ bảng + Flashcard 221 từ):** Bổ sung chế độ Flashcard lật thẻ (`Space` / `←` / `→`), đảo chiều `ZH ↔ VI`, đánh dấu `Đã thuộc / Cần ôn lại`, lọc chung theo Ngày học, Chuyên đề & `★`.
- [x] **Hệ Thống Thi Trên Máy (CBT / OMR Chia Đôi) & Sổ Lỗi Sai Tự Động:** [cbt_builder.mjs](scripts/lib/cbt_builder.mjs) đóng gói `63` bộ đề (`3.620` câu hỏi) nạp động qua `assets/cbt/*.js` (tương thích cả offline `file://` và Cloudflare `< 25 MiB`), tự chấm điểm trắc nghiệm, tự đối chiếu tự luận, OMR song song PDF, và tự gom câu sai vào Sổ Lỗi Sai.
