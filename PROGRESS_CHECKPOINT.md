# Tiến Độ Nâng Cấp Bộ Tự Học Toán CSCA 75+ (v4.0)

> Cập nhật sau khi hoàn thành nâng cấp toàn diện v4.0: Workspace full màn hình, 100% CBT số hóa mở tab mới theo slug, Bộ 08 đề #45 + #03B/#46B/#50B, chia tách #48a/b/c chống 404 Cloudflare và kiểm thử trình duyệt E2E.

## Phiên bản v4.0 — Full-Screen CBT New-Tab, 100% Digital Exam Bank & Cloudflare 404/Formatting Fixes
- [x] **Workspace Full Màn hình & Sửa Cắt Chữ Sidebar/Mobile:** Mở rộng `.wrap` toàn chiều ngang (`width: 100%`), sidebar trái tự xuống dòng 2 dòng kèm `title="..."` tooltip (`0px` cắt chữ), và sửa triệt để lỗi tràn ngang `Sổ Lỗi Sai` trên Mobile `390px`.
- [x] **Loại Bỏ OMR + PDF → 100% Phòng Thi CBT Số Hóa Toàn Màn Hình (`thi-cbt/<slug>/`):** Tạo [build_cbt_pages.mjs](scripts/lib/build_cbt_pages.mjs) sinh trang thi độc lập mở tab mới theo slug sạch (`74` bộ đề CBT với `4.089` câu hỏi + `/thi-cbt/so-loi-sai/`, `0` bộ OMR), hỗ trợ phím tắt `A/B/C/D`/`1-4`/`←`/`→`/`F`, **Soi từ khóa ZH + Pinyin** từng câu và bảng **KPI 75+ Readiness** (`csca_scores_v1` + `csca_mistakes_v1`).
- [x] **Sửa lỗi `<br>`, KaTeX xuống dòng & Đổi nhãn `Hướng dẫn giải`:** Sửa thoát `&lt;br&gt;` trong [cbt_builder.mjs](scripts/lib/cbt_builder.mjs), thêm `.katex { white-space: nowrap; }` trong [tokens.css](scripts/lib/tokens.css), và đổi đồng bộ toàn bộ nhãn `Giải 4 lớp` → `Hướng dẫn giải`.
- [x] **Số hóa Trọn Bộ 08 Đề `#45` & PDF Song Ngữ Mới:** Trích xuất hình học 2D [extract_45.mjs](scripts/tools/extract_45.mjs) thành `45_01..45_08` (`384/384` câu, `0` lỗi KaTeX) kèm `03B`, `46B`, `50B` và ánh xạ `47` Phần IV (`39`/`44`).
- [x] **Xử lý Lỗi 404 File `#48` trên Cloudflare:** Cắt Giáo trình `48` thành `48a` (`7.24 MB`), `48b` (`6.68 MB`), `48c` (`5.57 MB`) trực tiếp trong `assets_pdfs/` (`< 25 MiB` toàn bộ `web_dist/`).

## Phiên bản v3.0 — Workspace Cây Tuần Tự, Flashcard 221 Từ & Thi Trên Máy (CBT)
- [x] **Giao diện Workspace 2 cột tông Xanh Lá Emerald:** Đồng bộ màu chủ đạo Emerald/Teal (`#059669` / `#0d9488`) trên [tokens.css](scripts/lib/tokens.css) cho cả dashboard và toàn bộ 84 trang HTML.
- [x] **Bộ icon & Cờ Quốc gia Vector SVG:** Thay toàn bộ emoji giao diện và cờ `VN`/`CN`/`GB` bằng vector SVG tại [icons.mjs](scripts/lib/icons.mjs) để hiển thị chuẩn trên mọi hệ điều hành.
- [x] **Cây Lộ Trình Tuần Tự 4 Bước & Auto-Pinyin:** Phân nhánh rõ `Bước 1 (Từ vựng + Công thức trích nguyên văn + Tính tay)` → `Bước 2 (Lý thuyết)` → `Bước 3 (Bài tập Core 3A → Mở rộng 3B theo thứ tự tuần tự, tự lọc EN ở chế độ Việt–Trung)` → `Bước 4 (Checkpoint & Chốt ngày)`; sửa lỗi thoát `<summary>` và hiển thị sẵn Pinyin trong `Bai_hoc.html`.
- [x] **Trích Xuất Nguyên Văn Công Thức Sổ Tay `02`:** [handbook_index.mjs](scripts/lib/handbook_index.mjs) trích `CT #1–#136` kèm KaTeX đầy đủ nhúng thẳng vào Bước 1 từng ngày và đầu mỗi file lời giải `Giai_*.html`.
- [x] **Luyện Từ Vựng Kép (Gõ bảng + Flashcard 221 từ):** Bổ sung chế độ Flashcard lật thẻ (`Space` / `←` / `→`), đảo chiều `ZH ↔ VI`, đánh dấu `Đã thuộc / Cần ôn lại`, lọc chung theo Ngày học, Chuyên đề & `★`.
- [x] **Hệ Thống Thi Trên Máy (CBT / OMR Chia Đôi) & Sổ Lỗi Sai Tự Động:** [cbt_builder.mjs](scripts/lib/cbt_builder.mjs) đóng gói `63` bộ đề (`3.620` câu hỏi) nạp động qua `assets/cbt/*.js` (tương thích cả offline `file://` và Cloudflare `< 25 MiB`), tự chấm điểm trắc nghiệm, tự đối chiếu tự luận, OMR song song PDF, và tự gom câu sai vào Sổ Lỗi Sai.
