# Tiến Độ Nâng Cấp Bộ Tự Học Toán CSCA 75+ (v2.0)

> Cập nhật tự động sau mỗi chặng hoàn thành để có thể nối tiếp ngay.

## Phiên bản v2.0 — Hoàn thiện Toàn Diện & Sẵn Sàng Web (Cloudflare Pages)
- [x] **M1 — Sửa lỗi đánh số & giãn cách câu hỏi PDF/Web:** Sửa bộ parse `<ol>` trong `scripts/lib/render_html.mjs` (không ngắt `<ol>` khi xuống dòng thụt lề / phương án A-B-C-D), xóa tiền tố lặp `1. 第 N 题：` / `1. Qn:`, bổ sung khoảng cách rõ giữa từng câu & đường phân cách sau mỗi 10 câu (`ol.q-list`), thêm bảng đáp án nhanh cuối PDF bài tập và sửa lỗi tách cột `|x|` / hàng `:-:`.
- [x] **M2 — Từ vựng Song song 221 từ + Đủ Pinyin:** Mở rộng `scripts/vocab_data.json` từ `126` lên `221` thuật ngữ gắn ánh xạ `days: number[]` cho từng ngày `01–21`. Biên soạn lại `01_[ZH-VI]_Tu_vung_Toan_hoc_CSCA_Tong_hop.pdf` (`11` trang, đủ Pinyin) thay bản cũ 3 trang thiếu Pinyin; tích hợp bộ lọc **Từ vựng sẽ gặp trong Ngày XX** vào từng bài học, Web Tab & Excel (`221` dòng).
- [x] **M3 — Kho Giải 4 lớp 25/25 & Sổ tay 02 + Mẹo Tính Tay:** Tạo mới 5 file giải còn thiếu (`Giai_03_04`, `Giai_22`, `Giai_35`, `Giai_37`, `Giai_42`) để đạt **100% file bài tập/đề có đáp án & lời giải**; biên soạn `02_[VI]_So_tay_Toan_CSCA_127_cong_thuc_giai_nhanh.pdf` (`CT #1–#136` + Phần 3 *Cẩm nang Tính tay Không Máy Tính*), gắn trực tiếp vào Ngày `01–21` và 25/25 file giải; gán tag `[Mở rộng]` cân tải các ngày nặng.
- [x] **M4 — Dual-Target Build (`full` + `web` Cloudflare Pages):** Đồng bộ `assets_pdfs/` (`40` file < 25 MiB), thêm `npm run build` (`dist/` + `.zip` `179.35 MB`) và `npm run build:web` (`web_dist/` `264` tệp đều `< 25 MiB`, tách `#48` `44.8 MB` sang link GitHub Releases `v2.0`).
- [x] **M5 — Kiểm thử E2E & Trình duyệt:** `npm run verify` và `npm run verify:web` đều đạt `0` lỗi (`84` HTML, `1322/1322` link, `221` từ vựng, `25` lời giải); đã kiểm tra trực quan `/browser` (Desktop `1280x800`, Mobile `390x844`, Dark/Light, Modal Giải, Tab Từ vựng lọc theo Ngày & phím `Enter`, PDF `01` & `04`).
