export function buildDashboardHtml(payload, escapeHtml) {
  return `<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CSCA 75+ Study Pack — Lộ trình 21 Ngày (Thi Tiếng Trung · Không Máy Tính)</title>
<link rel="stylesheet" href="./assets/tokens.css">
<link rel="stylesheet" href="./assets/katex/katex.min.css">
<script>
(function(){
  try {
    var t = localStorage.getItem('csca_theme_v1') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
</script>
<style>
  .wrap { max-width: 1280px; margin: 0 auto; padding: 16px 18px 72px; }
  .top-utility {
    position: sticky; top: 8px; z-index: 40;
    background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: 14px; padding: 10px 14px; margin-bottom: 14px;
    box-shadow: var(--card-shadow);
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
  }
  .utility-group { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .route-switch { display: inline-flex; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 3px; gap: 4px; }
  .route-btn { border: none; background: transparent; color: var(--text-secondary); padding: 6px 11px; border-radius: 8px; font-weight: 700; font-size: 0.82rem; cursor: pointer; }
  .route-btn.active { background: var(--accent-primary); color: #fff; }

  .timer-pill { display: inline-flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 10px; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); font-size: 0.84rem; }
  .timer-clock { font-family: var(--p-font-mono); font-weight: 800; font-size: 1rem; color: var(--text-primary); min-width: 56px; text-align: center; }
  .timer-clock.warn { color: var(--status-warn-fg); }
  .timer-clock.danger { color: var(--status-bad-fg); }
  .timer-cue { font-size: 0.77rem; font-weight: 600; color: var(--text-muted); }

  .hero { background: var(--hero-gradient); color: #fff; border-radius: 18px; padding: 22px 26px; margin-bottom: 16px; box-shadow: 0 12px 28px rgba(37, 99, 235, 0.2); }
  .hero h1 { margin: 0 0 8px; font-size: 1.54rem; }
  .hero p { margin: 0; opacity: 0.94; font-size: 0.93rem; }
  .hero code { background: rgba(255,255,255,0.2); color: #fff; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
  .hero-btn { background: #fff; color: #1e3a8a; text-decoration: none; padding: 7px 13px; border-radius: 10px; font-weight: 700; font-size: 0.83rem; display: inline-flex; align-items: center; gap: 6px; border: none; cursor: pointer; }
  .hero-btn.ghost { background: rgba(255,255,255,0.16); color: #fff; border: 1px solid rgba(255,255,255,0.3); }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-top: 14px; }
  .stat { background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.24); border-radius: 12px; padding: 10px 14px; }
  .stat .num { font-size: 1.18rem; font-weight: 800; }
  .stat .lbl { font-size: 0.77rem; opacity: 0.92; }

  .progress-box { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 12px 16px; margin-bottom: 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .progress-track { flex: 1; min-width: 200px; height: 11px; background: var(--border-subtle); border-radius: 999px; overflow: hidden; }
  .progress-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #16a34a, #22c55e); transition: width 0.25s ease; }

  .day-jump-bar {
    display: flex; flex-wrap: wrap; gap: 6px; align-items: center;
    background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: 12px; padding: 10px 12px; margin-bottom: 14px;
  }
  .day-jump-pill {
    text-decoration: none; font-size: 0.78rem; font-weight: 700;
    padding: 4px 9px; border-radius: 8px;
    border: 1px solid var(--border-subtle); background: var(--bg-surface-subtle); color: var(--text-secondary);
  }
  .day-jump-pill:hover { border-color: var(--accent-primary); color: var(--accent-primary); }
  .day-jump-pill.done { background: var(--status-ok-bg); color: var(--status-ok-fg); border-color: var(--kpi-border); }

  .toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .tabs, .filters { display: flex; flex-wrap: wrap; gap: 7px; }
  button.btn { border: 1px solid var(--border-subtle); background: var(--bg-surface); color: var(--text-primary); padding: 7px 12px; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 0.84rem; }
  button.btn:hover { border-color: var(--accent-primary); }
  button.btn.active { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  input.search, select.select { border: 1px solid var(--border-subtle); background: var(--input-bg); color: var(--text-primary); padding: 7px 12px; border-radius: 10px; font-size: 0.86rem; outline: none; }
  input.search { min-width: 230px; }
  input.search:focus, select.select:focus { border-color: var(--accent-primary); }

  .phase-header { margin: 22px 0 10px; padding: 8px 14px; border-left: 4px solid var(--accent-primary); background: var(--accent-soft); border-radius: 8px; font-weight: 700; color: var(--accent-fg); }
  .day-card { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 16px 18px; margin-bottom: 14px; box-shadow: var(--card-shadow); scroll-margin-top: 78px; }
  .day-card.done { border-color: var(--kpi-border); }
  .day-top { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-start; justify-content: space-between; }
  .day-title-row { display: flex; align-items: center; gap: 10px; }
  .day-check { width: 19px; height: 19px; accent-color: #16a34a; cursor: pointer; flex-shrink: 0; }
  .day-title { font-size: 1.04rem; font-weight: 700; margin: 0; color: var(--text-primary); }
  .badges { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .badge { font-size: 0.74rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: var(--bg-surface-subtle); color: var(--text-secondary); border: 1px solid var(--border-subtle); }
  .badge.prio { background: var(--status-warn-bg); color: var(--status-warn-fg); border-color: transparent; }
  .badge.extra { background: var(--extra-bg); color: var(--extra-fg); border-color: var(--border-subtle); }
  .badge.VI { background: var(--badge-vi-bg); color: var(--badge-vi-fg); border-color: transparent; }
  .badge.EN { background: var(--badge-en-bg); color: var(--badge-en-fg); border-color: transparent; }
  .badge.ZH { background: var(--badge-zh-bg); color: var(--badge-zh-fg); border-color: transparent; }
  .badge.ZH-VI { background: var(--badge-zhvi-bg); color: var(--badge-zhvi-fg); border-color: transparent; }
  .badge.IMG { background: var(--badge-img-bg); color: var(--badge-img-fg); border-color: transparent; }

  .kpi-box { margin: 10px 0; padding: 10px 14px; background: var(--kpi-bg); border: 1px solid var(--kpi-border); border-radius: 10px; font-size: 0.85rem; display: grid; gap: 4px; color: var(--text-secondary); }
  .kpi-box strong { color: var(--status-ok-fg); }
  .goal { margin: 8px 0; color: var(--text-secondary); font-size: 0.9rem; }

  .guide-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 10px 0; }
  .handbook-card { background: var(--handbook-bg); border: 1px solid var(--handbook-border); border-radius: 10px; padding: 10px 12px; font-size: 0.84rem; color: var(--text-secondary); }
  .handcalc-card { background: var(--handcalc-bg); border: 1px solid var(--handcalc-border); border-radius: 10px; padding: 10px 12px; font-size: 0.84rem; color: var(--text-secondary); }
  .handbook-card h4, .handcalc-card h4 { margin: 0 0 6px; font-size: 0.86rem; color: var(--text-primary); display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
  .handcalc-card p { margin: 3px 0; }

  details.theory-box { margin: 10px 0; border: 1px solid var(--border-subtle); border-radius: 10px; padding: 8px 14px; background: var(--bg-surface-subtle); }
  details.theory-box summary { cursor: pointer; font-weight: 700; font-size: 0.87rem; color: var(--accent-primary); }
  .theory-body { margin-top: 8px; font-size: 0.87rem; color: var(--text-secondary); }
  .theory-body h3, .theory-body h4 { margin: 10px 0 4px; color: var(--text-primary); }
  .theory-body table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.83rem; }
  .theory-body th, .theory-body td { border: 1px solid var(--border-subtle); padding: 6px 8px; text-align: left; }
  .theory-body th { background: var(--bg-surface); }
  .cp-banner { margin: 10px 0; padding: 10px 14px; border-radius: 10px; background: var(--status-warn-bg); color: var(--status-warn-fg); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; font-size: 0.85rem; }

  .file-list { display: grid; gap: 8px; margin-top: 10px; }
  .file-row { padding: 10px 12px; border: 1px solid var(--border-subtle); border-radius: 10px; background: var(--bg-surface-subtle); display: grid; gap: 6px; }
  .file-row-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
  .file-left { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .file-name { font-weight: 700; color: var(--text-primary); text-decoration: none; font-size: 0.9rem; word-break: break-word; }
  .file-name:hover { color: var(--accent-primary); text-decoration: underline; }
  .file-meta { font-size: 0.78rem; color: var(--text-muted); }
  .file-outcome { font-size: 0.83rem; color: var(--text-secondary); background: var(--formula-bg); padding: 6px 10px; border-radius: 8px; border-left: 3px solid var(--accent-primary); }
  .file-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .link-pill { font-size: 0.77rem; padding: 4px 10px; border-radius: 8px; text-decoration: none; font-weight: 600; border: 1px solid var(--border-subtle); color: var(--text-primary); background: var(--bg-surface); cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
  .link-pill.primary { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  .link-pill.sol { background: var(--status-ok-bg); color: var(--status-ok-fg); border-color: var(--kpi-border); }

  .table-card { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 16px 18px; margin-bottom: 14px; box-shadow: var(--card-shadow); }
  .sym-table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.84rem; }
  .sym-table th, .sym-table td { border: 1px solid var(--border-subtle); padding: 7px 9px; text-align: left; vertical-align: middle; }
  .sym-table th { background: var(--bg-surface-subtle); color: var(--text-primary); font-weight: 700; }

  .vocab-controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .v-input { width: 100%; min-width: 115px; padding: 6px 8px; border: 1px solid var(--border-strong); background: var(--input-bg); color: var(--text-primary); border-radius: 7px; font-size: 0.85rem; }
  .v-input:focus { outline: 2px solid var(--accent-primary); border-color: var(--accent-primary); }
  .v-stat { font-weight: 700; font-size: 0.79rem; padding: 3px 7px; border-radius: 6px; display: inline-block; white-space: nowrap; }
  .v-stat.ok { background: var(--status-ok-bg); color: var(--status-ok-fg); }
  .v-stat.bad { background: var(--status-bad-bg); color: var(--status-bad-fg); }
  .reveal-btn { border: 1px solid var(--border-strong); background: var(--accent-soft); color: var(--accent-primary); padding: 4px 9px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.79rem; }
  .reveal-text { font-weight: 600; color: var(--accent-primary); font-size: 0.86rem; cursor: pointer; }
  .star-btn { border: none; background: transparent; cursor: pointer; font-size: 1.12rem; line-height: 1; padding: 2px 4px; color: #f59e0b; }
  .hanzi-hidden { filter: blur(6px); user-select: none; }
  .empty { text-align: center; padding: 36px; color: var(--text-muted); background: var(--bg-surface); border-radius: 14px; border: 1px dashed var(--border-subtle); }

  .modal-backdrop { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.72); z-index: 90; display: none; align-items: center; justify-content: center; padding: 14px; }
  .modal-backdrop.open { display: flex; }
  .modal-dialog { width: min(1160px, 100%); height: min(90vh, 940px); background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 16px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
  .modal-header { padding: 10px 14px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--bg-surface-subtle); }
  .modal-title { font-weight: 700; font-size: 0.94rem; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .modal-frame { flex: 1; width: 100%; border: none; background: #fff; }

  @media (max-width: 780px) {
    .wrap { padding: 10px 10px 56px; }
    .top-utility { position: static; }
    .guide-grid { grid-template-columns: 1fr; }
    .hero { padding: 16px; }
    .hero h1 { font-size: 1.24rem; }
    input.search { width: 100%; min-width: 0; }
    .modal-backdrop { padding: 0; }
    .modal-dialog { width: 100%; height: 100vh; border-radius: 0; }
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="top-utility">
    <div class="utility-group">
      <div class="route-switch" role="group" aria-label="Chọn lộ trình ngôn ngữ">
        <button class="route-btn" id="route-all-btn" onclick="setRouteMode('all')">🌐 Đủ 3 Ngôn ngữ (VI/EN/ZH)</button>
        <button class="route-btn" id="route-vizh-btn" onclick="setRouteMode('vi_zh')">🇨🇳🇻🇳 Lộ trình Việt–Trung (Thi ZH)</button>
      </div>
    </div>
    <div class="utility-group">
      <div class="timer-pill" aria-label="Đồng hồ phòng thi 60 phút">
        <span>⏱</span>
        <span class="timer-clock" id="timer-clock">60:00</span>
        <button class="btn" id="timer-start-btn" onclick="toggleTimer()" style="padding:4px 9px;font-size:0.78rem;">Bắt đầu</button>
        <button class="btn" onclick="resetTimer()" style="padding:4px 9px;font-size:0.78rem;">Đặt lại</button>
        <span class="timer-cue" id="timer-cue">48 câu / 60p</span>
      </div>
      <button class="btn" id="theme-btn" onclick="toggleTheme()" style="padding:6px 11px;">🌓 Nền Sáng/Tối</button>
    </div>
  </div>

  <div class="hero">
    <h1>CSCA 75+ Study Pack — Lộ trình 21 Ngày (Thi Tiếng Trung · Không Máy Tính)</h1>
    <p>Phủ <strong>100% đáp án & ${payload.stats.solCount} file Giải 4 lớp</strong> • Gắn mã <strong>Sổ tay 136 CT & Mẹo tính tay</strong> từng ngày • <strong>${payload.stats.vocabCount} Từ vựng + Pinyin</strong> (Tổng hợp & Theo ngày) • <strong>50 Mẫu câu ZH</strong>.</p>
    <div class="hero-actions">
      <a class="hero-btn" href="./01_Tu_vung_Toan_CSCA_Tong_hop.html" onclick="return openModal(this.href, 'Từ vựng Tổng hợp (${payload.stats.vocabCount} từ + Pinyin)')">📗 ${payload.stats.vocabCount} Từ vựng Tổng hợp</a>
      <a class="hero-btn" href="./02_So_tay_Toan_CSCA.html" onclick="return openModal(this.href, 'Sổ tay 136 Công thức & Mẹo Tính Tay')">📐 Sổ tay 136 CT & Tính tay</a>
      <a class="hero-btn ghost" href="./00_Tu_vung_Toan_CSCA.xlsx" target="_blank">📊 Tải Excel Từ vựng</a>
      <a class="hero-btn ghost" href="./00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.html" onclick="return openModal(this.href, 'Tờ Công Thức 1 Trang Song ngữ')">⚡ Cheatsheet 1 Trang</a>
      <a class="hero-btn ghost" href="./00_50_Mau_cau_va_Bay_de_thi_ZH.html" onclick="return openModal(this.href, '50 Mẫu câu & Bẫy đề Tiếng Trung')">🪤 50 Mẫu câu ZH</a>
      <a class="hero-btn ghost" href="./00_Doi_chieu_CSCA_Syllabus_2025.html" onclick="return openModal(this.href, 'Đối chiếu CSCA Syllabus 2025')">📋 Syllabus 2025</a>
      <a class="hero-btn ghost" href="./README.html" onclick="return openModal(this.href, 'README & Bảng đổi tên 01–51')">📖 README</a>
      <a class="hero-btn ghost" href="./00_Phan_loai_theo_kien_thuc.html" onclick="return openModal(this.href, 'Phân loại theo Chuyên đề')">📚 Chuyên đề</a>
    </div>
    <div class="stats">
      <div class="stat"><div class="num" id="stat-files">${payload.stats.totalFiles} tài liệu</div><div class="lbl">${payload.stats.totalMB} MB • Chế độ 3 ngôn ngữ / Việt–Trung</div></div>
      <div class="stat"><div class="num">${payload.stats.bilingualCount} Song ngữ ZH–VI</div><div class="lbl">Đánh số chuẩn • Giãn cách 10 câu</div></div>
      <div class="stat"><div class="num">${payload.stats.solCount} Giải 4 Lớp</div><div class="lbl">Phủ 100% file câu hỏi + CT Sổ tay 02</div></div>
      <div class="stat"><div class="num">${payload.stats.vocabCount} Từ + 50 Mẫu câu</div><div class="lbl">Bản Tổng hợp & Bản theo từng Ngày</div></div>
    </div>
  </div>

  <div class="progress-box">
    <strong id="prog-text">Tiến độ: 0 / 21 ngày (0%)</strong>
    <div class="progress-track"><div class="progress-fill" id="prog-fill"></div></div>
    <button class="btn" onclick="resetProgress()" style="padding:5px 10px;font-size:0.8rem;">Đặt lại tiến độ</button>
  </div>

  <div class="toolbar">
    <div class="tabs">
      <button class="btn active" data-view="days">📅 Lộ trình 21 ngày</button>
      <button class="btn" data-view="topics">📚 Theo Chuyên đề</button>
      <button class="btn" data-view="langs">🌐 Theo Ngôn ngữ</button>
      <button class="btn" data-view="vocab">🧠 Luyện Từ vựng & Pinyin (${payload.stats.vocabCount})</button>
    </div>
    <div class="filters" id="lang-filters">
      <button class="btn active" data-lang="ALL">Tất cả</button>
      <button class="btn" data-lang="VI">🇻🇳 VI</button>
      <button class="btn" data-lang="ZH-VI">🔁 ZH–VI</button>
      <button class="btn" data-lang="ZH">🇨🇳 ZH</button>
      <button class="btn" data-lang="EN">🇬🇧 EN</button>
      <button class="btn" data-lang="IMG">🖼️ Ảnh</button>
    </div>
    <input class="search" id="search" type="search" placeholder="Tìm ngày, file, công thức CT #, từ vựng...">
  </div>

  <div id="content"></div>
</div>

<div class="modal-backdrop" id="modal-backdrop" onclick="if(event.target===this) closeModal()">
  <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-header">
      <span class="modal-title" id="modal-title">Trình đọc tài liệu</span>
      <div class="utility-group">
        <a class="link-pill primary" id="modal-ext-link" href="#" target="_blank">↗ Mở tab mới</a>
        <button class="btn" onclick="closeModal()" style="padding:5px 10px;">✕ Đóng (Esc)</button>
      </div>
    </div>
    <iframe class="modal-frame" id="modal-frame" title="Nội dung tài liệu"></iframe>
  </div>
</div>

<script>
const DATA = ${JSON.stringify(payload)};
let currentView = 'days';
let currentLang = 'ALL';
let query = '';
let vocabGroup = 'ALL';
let vocabDayNum = 0;
let hideHanzi = false;
let onlyStarred = false;
let allPinyinShown = false;
let allMeaningShown = false;
const revealedPinyin = new Set();
const revealedMeaning = new Set();
const revealedPatternPinyin = new Set();
const vocabInputs = {};
const STORAGE_DONE = 'csca_21days_done_v2';
const STORAGE_ROUTE = 'csca_route_mode_v1';
const STORAGE_THEME = 'csca_theme_v1';
const STORAGE_STARS = 'csca_starred_vocab_v1';

let routeMode = 'all';
try { routeMode = localStorage.getItem(STORAGE_ROUTE) || 'all'; } catch {}
let starredSet = new Set();
try { starredSet = new Set(JSON.parse(localStorage.getItem(STORAGE_STARS) || '[]')); } catch {}

function activeRouteDir() { return routeMode === 'vi_zh' ? 'Lo_trinh_21_ngay_VI_ZH' : 'Lo_trinh_21_ngay'; }
function setRouteMode(mode) {
  routeMode = mode;
  try { localStorage.setItem(STORAGE_ROUTE, mode); } catch {}
  if (mode === 'vi_zh' && currentLang === 'EN') currentLang = 'ALL';
  render();
}
function updateRouteButtons() {
  document.getElementById('route-all-btn').classList.toggle('active', routeMode === 'all');
  document.getElementById('route-vizh-btn').classList.toggle('active', routeMode === 'vi_zh');
  const enBtn = document.querySelector('[data-lang="EN"]');
  if (enBtn) enBtn.style.display = routeMode === 'vi_zh' ? 'none' : '';
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
}

function getTheme() { return document.documentElement.getAttribute('data-theme') || 'light'; }
function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem(STORAGE_THEME, next); } catch {}
  const fr = document.getElementById('modal-frame');
  if (fr && fr.contentWindow) { try { fr.contentWindow.postMessage({ type: 'csca-theme', theme: next }, '*'); } catch {} }
}

// 60-minute Mock Exam Countdown Timer
let timerSec = 3600;
let timerId = null;
function formatClock(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}
function updateTimerUi() {
  const clk = document.getElementById('timer-clock');
  const cue = document.getElementById('timer-cue');
  const btn = document.getElementById('timer-start-btn');
  clk.textContent = formatClock(timerSec);
  clk.className = 'timer-clock' + (timerSec === 0 ? ' danger' : timerSec <= 600 ? ' danger' : timerSec <= 1500 ? ' warn' : '');
  btn.textContent = timerId ? 'Tạm dừng' : (timerSec < 3600 && timerSec > 0 ? 'Tiếp tục' : 'Bắt đầu');
  if (timerSec === 0) cue.textContent = '🔔 Hết giờ thi 60 phút!';
  else if (timerSec <= 600) cue.textContent = '⚠ Dưới 10p: Soát lại đáp án!';
  else if (timerSec <= 1500) cue.textContent = '📌 Mốc 25p: Chốt vòng 1 câu dễ';
  else cue.textContent = '48 câu / 60p';
}
function toggleTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; updateTimerUi(); return; }
  if (timerSec <= 0) timerSec = 3600;
  timerId = setInterval(() => {
    if (timerSec > 0) timerSec--;
    else { clearInterval(timerId); timerId = null; }
    updateTimerUi();
  }, 1000);
  updateTimerUi();
}
function resetTimer() { clearInterval(timerId); timerId = null; timerSec = 3600; updateTimerUi(); }

// Modal Reader
function openModal(href, titleText) {
  const bd = document.getElementById('modal-backdrop');
  const fr = document.getElementById('modal-frame');
  document.getElementById('modal-title').textContent = titleText || 'Trình đọc tài liệu';
  document.getElementById('modal-ext-link').href = href;
  fr.src = href;
  fr.onload = () => {
    try { fr.contentWindow.postMessage({ type: 'csca-theme', theme: getTheme() }, '*'); } catch {}
  };
  bd.classList.add('open');
  return false;
}
function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.getElementById('modal-frame').src = 'about:blank';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function getDone() { try { return JSON.parse(localStorage.getItem(STORAGE_DONE) || '{}'); } catch { return {}; } }
function toggleDay(day) { const done = getDone(); done[day] = !done[day]; localStorage.setItem(STORAGE_DONE, JSON.stringify(done)); render(); }
function resetProgress() { localStorage.removeItem(STORAGE_DONE); render(); }
function updateProgress() {
  const done = getDone();
  const count = DATA.days.filter(d => done[d.day]).length;
  const pct = Math.round((count / DATA.days.length) * 100);
  document.getElementById('prog-text').textContent = \`Tiến độ: \${count} / \${DATA.days.length} ngày (\${pct}%)\`;
  document.getElementById('prog-fill').style.width = pct + '%';
}

function openDayVocabInTab(dayNum) {
  currentView = 'vocab';
  vocabGroup = 'ALL';
  vocabDayNum = dayNum;
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'vocab'));
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function matchFile(f) {
  if (routeMode === 'vi_zh' && f.lang === 'EN') return false;
  if (currentLang !== 'ALL' && f.lang !== currentLang) return false;
  if (!query) return true;
  const q = query.toLowerCase();
  return [f.num, f.cleanName, f.rawName, f.topic, f.role, f.langLabel, f.outcomeText, 'ngày ' + f.day].some(x => (x || '').toLowerCase().includes(q));
}

function fileRelUrl(f) {
  if (f.isExternalOnWeb && f.externalUrl) return f.externalUrl;
  if (DATA.isWebTarget) return encodeURI('pdfs/' + f.cleanName);
  return encodeURI(\`\${activeRouteDir()}/\${f.dayFolder}/\${f.cleanName}\`);
}

function fileRowHtml(f, showDay = false) {
  const href = fileRelUrl(f);
  const solHref = f.solHtmlRel ? encodeURI(f.solHtmlRel) : '';
  const openLabel = f.isExternalOnWeb ? '⬇ Tải từ Release (44.8 MB)' : 'Mở file';
  return \`
    <div class="file-row">
      <div class="file-row-top">
        <div class="file-left">
          <span class="badge \${f.lang}">#\${f.num} • \${f.langLabel}</span>
          \${f.extra ? '<span class="badge extra">Mở rộng</span>' : ''}
          <a class="file-name" href="\${href}" target="_blank" rel="noopener">\${f.cleanName}</a>
          <span class="file-meta">• \${f.pages ? f.pages + ' tr • ' : ''}\${f.sizeHuman}\${showDay ? ' • Ngày ' + String(f.day).padStart(2,'0') : ''}</span>
        </div>
        <div class="file-actions">
          \${solHref ? \`<a class="link-pill sol" href="\${solHref}" onclick="return openModal(this.href, 'Lời giải 4 lớp — \${f.cleanName.replace(/'/g,'')}')">📝 Đáp án & Giải</a>\` : ''}
          <a class="link-pill primary" href="\${href}" target="_blank" rel="noopener">\${openLabel}</a>
        </div>
      </div>
      <div class="file-outcome"><strong>Chuẩn đầu ra:</strong> \${f.outcomeHtml} <span class="file-meta">(\${f.ansStatusHtml})</span></div>
    </div>\`;
}

function toggleInlinePy(btn, py) {
  const shown = btn.dataset.shown === '1';
  if (shown) {
    btn.dataset.shown = '0';
    btn.textContent = '👁 Xem Pinyin';
    btn.className = 'reveal-btn';
  } else {
    btn.dataset.shown = '1';
    btn.textContent = py + ' 🙈';
    btn.className = 'reveal-text';
  }
}

function renderDays() {
  const done = getDone();
  const jumpBar = \`
    <div class="day-jump-bar" aria-label="Nhảy nhanh 21 ngày">
      <strong style="font-size:0.8rem;color:var(--text-muted);margin-right:4px;">Nhảy nhanh:</strong>
      \${DATA.days.map(d => \`<a class="day-jump-pill \${done[d.day] ? 'done' : ''}" href="#day-card-\${d.day}">\${done[d.day] ? '✓ ' : ''}N\${String(d.day).padStart(2,'0')}</a>\`).join('')}
    </div>\`;

  let html = jumpBar;
  let lastPhase = '';
  const rDir = activeRouteDir();
  for (const d of DATA.days) {
    const matchedFiles = d.files.filter(matchFile);
    const q = query.toLowerCase();
    const hbText = d.handbookRefs ? (d.handbookRefs.section + ' ' + d.handbookRefs.codes + ' ' + d.handbookRefs.summary).toLowerCase() : '';
    const dayMatches = !q || d.title.toLowerCase().includes(q) || d.goalText.toLowerCase().includes(q) || hbText.includes(q) || matchedFiles.length > 0;
    if (!dayMatches) continue;
    if (currentLang !== 'ALL' && matchedFiles.length === 0) continue;

    if (d.phase !== lastPhase) {
      html += \`<div class="phase-header">\${d.phase}</div>\`;
      lastPhase = d.phase;
    }
    const isDone = !!done[d.day];
    const lessonHref = \`\${rDir}/\${d.folder}/Bai_hoc.html\`;
    const cpHref = d.checkpointFile ? \`\${rDir}/\${d.folder}/\${encodeURI(d.checkpointFile.replace(/\\.md$/i, '.html'))}\` : '';
    const dayVocabItems = (d.vocabIndices || []).map(i => DATA.vocab[i]).filter(Boolean);

    html += \`
      <div class="day-card \${isDone ? 'done' : ''}" id="day-card-\${d.day}">
        <div class="day-top">
          <div class="day-title-row">
            <input class="day-check" type="checkbox" \${isDone ? 'checked' : ''} onchange="toggleDay(\${d.day})">
            <h3 class="day-title">Ngày \${String(d.day).padStart(2,'0')} — \${d.titleHtml}</h3>
          </div>
          <div class="badges">
            <span class="badge prio">\${d.priority}</span>
            <span class="badge">⏱ \${d.duration}</span>
            <a class="link-pill primary" href="\${lessonHref}" onclick="return openModal(this.href, 'Ngày \${String(d.day).padStart(2,'0')} — \${d.title.replace(/'/g,'')}')">📖 Bài học chuẩn (.html)</a>
          </div>
        </div>
        <p class="goal"><strong>Mục tiêu:</strong> \${d.goalHtml}</p>
        <div class="kpi-box">
          <div><strong>🎯 KPI Định mức:</strong> \${d.kpiHtml.drillTarget}</div>
          <div><strong>✅ Ngưỡng Đạt:</strong> \${d.kpiHtml.passScore} • <strong>⏱ Phân bổ:</strong> \${d.kpiHtml.timeBudget}</div>
        </div>
        \${(d.handbookRefs || d.handCalcGuideHtml) ? \`
          <div class="guide-grid">
            \${d.handbookRefs ? \`
              <div class="handbook-card">
                <h4>
                  <span>📘 Công thức Sổ tay 02: \${d.handbookRefs.codes}</span>
                  <a class="link-pill" href="./02_So_tay_Toan_CSCA.html" onclick="return openModal(this.href, 'Sổ tay 136 CT & Tính tay')">Tra Sổ tay</a>
                </h4>
                <div><strong>\${d.handbookRefs.section}:</strong> \${d.handbookRefs.summary}</div>
              </div>\` : ''}
            \${d.handCalcGuideHtml ? \`
              <div class="handcalc-card">
                <h4>✋ Quy trình Giải nhanh & Tính tay Không Máy Tính</h4>
                <div>\${d.handCalcGuideHtml}</div>
              </div>\` : ''}
          </div>\` : ''}
        <details class="theory-box">
          <summary>📘 Bấm để xem Giảng giải lý thuyết, Ví dụ mẫu & Bẫy sai kinh điển</summary>
          <div class="theory-body">\${d.theoryHtml}</div>
        </details>
        \${dayVocabItems.length > 0 ? \`
          <details class="theory-box">
            <summary>🗂️ Từ vựng Tiếng Trung sẽ gặp trong Ngày \${String(d.day).padStart(2,'0')} (\${dayVocabItems.length} từ — Pinyin ẩn mặc định)</summary>
            <div style="margin-top:8px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
                <span class="file-meta">Đây là bộ từ vựng trích riêng cho bài tập ngày hôm nay.</span>
                <button class="link-pill primary" type="button" onclick="openDayVocabInTab(\${d.day})">✍ Gõ kiểm tra \${dayVocabItems.length} từ này</button>
              </div>
              <div style="overflow-x:auto">
                <table class="sym-table">
                  <thead><tr><th>Chữ Hán (ZH)</th><th>Nghĩa Tiếng Việt</th><th>Tiếng Anh & Ký hiệu</th><th>Pinyin</th></tr></thead>
                  <tbody>
                    \${dayVocabItems.map(v => \`
                      <tr>
                        <td class="zh" style="font-weight:700;font-size:1rem;">\${v.zh}</td>
                        <td>\${v.vi}</td>
                        <td><span class="file-meta">\${v.en}</span></td>
                        <td><button class="reveal-btn" type="button" onclick="toggleInlinePy(this, '\${v.pinyin.replace(/'/g, "\\'")}')">👁 Xem Pinyin</button></td>
                      </tr>\`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </details>\` : ''}
        \${cpHref ? \`
          <div class="cp-banner">
            <div><strong>🧪 \${d.checkpointLabel}</strong></div>
            <a class="link-pill primary" href="\${cpHref}" onclick="return openModal(this.href, '\${d.checkpointLabel.replace(/'/g,'')}')">Làm bài kiểm tra Checkpoint</a>
          </div>\` : ''}
        <div class="file-list">
          \${matchedFiles.map(f => fileRowHtml(f, false)).join('')}
          \${(d.externalLinks || []).map(ext => \`
            <div class="file-row">
              <div class="file-row-top">
                <div class="file-left">
                  <span class="badge EN">WEB</span>
                  <a class="file-name" href="\${ext.url}" target="_blank" rel="noopener">\${ext.title}</a>
                  <span class="file-meta">• \${ext.note}</span>
                </div>
                <div class="file-actions"><a class="link-pill primary" href="\${ext.url}" target="_blank" rel="noopener">Mở web luyện đề</a></div>
              </div>
            </div>\`).join('')}
        </div>
      </div>\`;
  }
  return html || '<div class="empty">Không tìm thấy ngày học nào khớp bộ lọc.</div>';
}

function renderTopics() {
  const groups = new Map();
  for (const r of DATA.records) {
    if (!matchFile(r)) continue;
    if (!groups.has(r.topic)) groups.set(r.topic, []);
    groups.get(r.topic).push(r);
  }
  const keys = [...groups.keys()].sort((a,b) => a.localeCompare(b, 'vi'));
  let html = '';
  for (const k of keys) {
    const list = groups.get(k);
    html += \`<div class="table-card"><h3>\${k} (\${list.length} file)</h3><div class="file-list">\${list.map(f => fileRowHtml(f, true)).join('')}</div></div>\`;
  }
  return html || '<div class="empty">Không có tài liệu nào khớp bộ lọc.</div>';
}

function renderLangs() {
  const buckets = [
    { key: 'ZH-VI', label: '🔁 Song ngữ Trung–Việt (PDF biên soạn mới & Guide tra cứu)' },
    { key: 'VI', label: '🇻🇳 Tiếng Việt (Sổ tay 136 CT, Lý thuyết, Chữa tay & Bộ 8 đề VI)' },
    { key: 'ZH', label: '🇨🇳 Tiếng Trung (Từ vựng Tổng hợp Pinyin, Chế bản sạch zh-Hans & Đề/Giáo trình ZH)' },
    { key: 'EN', label: '🇬🇧 Tiếng Anh (Bài giảng, Bài luyện & Kho đề EN)' },
    { key: 'IMG', label: '🖼️ Hình ảnh Bảng công thức' }
  ];
  let html = '';
  for (const b of buckets) {
    if (routeMode === 'vi_zh' && b.key === 'EN') continue;
    const list = DATA.records.filter(r => r.lang === b.key && matchFile(r));
    if (list.length === 0) continue;
    html += \`<div class="table-card"><h3>\${b.label} — \${list.length} file</h3><div class="file-list">\${list.map(f => fileRowHtml(f, true)).join('')}</div></div>\`;
  }
  return html || '<div class="empty">Không có tài liệu nào khớp bộ lọc.</div>';
}

function normStr(s) { return (s || '').trim().toLowerCase().replace(/\\s+/g, ' '); }
function checkVocabZh(idx) {
  const inp = normStr((vocabInputs[idx] || {}).zh);
  if (!inp) return '';
  return inp === normStr(DATA.vocab[idx].zh) ? 'ok' : 'bad';
}
function checkVocabVi(idx) {
  const inp = normStr((vocabInputs[idx] || {}).vi);
  if (!inp) return '';
  const v = DATA.vocab[idx];
  const accepted = [v.vi, ...(v.alt || [])].map(normStr);
  return accepted.includes(inp) ? 'ok' : 'bad';
}
function onVocabInput(idx, field, el) {
  vocabInputs[idx] = vocabInputs[idx] || {};
  vocabInputs[idx][field] = el.value;
  const statEl = document.getElementById(\`vs-\${field}-\${idx}\`);
  const res = field === 'zh' ? checkVocabZh(idx) : checkVocabVi(idx);
  statEl.className = 'v-stat ' + res;
  statEl.textContent = res === 'ok' ? '✓ ĐÚNG' : res === 'bad' ? '✗ SAI' : '—';
}
function onVocabKeyDown(e, pos, field) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const next = document.querySelector(\`input.v-input[data-field="\${field}"][data-row-pos="\${pos + 1}"]\`);
  if (next) { next.focus(); next.select(); }
}
function togglePinyinCell(idx) {
  if (revealedPinyin.has(idx)) revealedPinyin.delete(idx);
  else revealedPinyin.add(idx);
  const cell = document.getElementById(\`py-cell-\${idx}\`);
  if (!cell) return;
  const shown = revealedPinyin.has(idx);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="togglePinyinCell(\${idx})" title="Bấm để ẩn lại">\${DATA.vocab[idx].pinyin} 🙈</span>\`
    : \`<button class="reveal-btn" onclick="togglePinyinCell(\${idx})">👁 Xem Pinyin</button>\`;
}
function toggleMeaningCell(idx) {
  if (revealedMeaning.has(idx)) revealedMeaning.delete(idx);
  else revealedMeaning.add(idx);
  const cell = document.getElementById(\`vi-cell-\${idx}\`);
  if (!cell) return;
  const shown = revealedMeaning.has(idx);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="toggleMeaningCell(\${idx})" title="Bấm để ẩn lại">\${DATA.vocab[idx].vi} 🙈</span>\`
    : \`<button class="reveal-btn" onclick="toggleMeaningCell(\${idx})">👁 Xem nghĩa</button>\`;
}
function toggleAllPinyin() {
  allPinyinShown = !allPinyinShown;
  if (allPinyinShown) DATA.vocab.forEach((_, i) => revealedPinyin.add(i));
  else revealedPinyin.clear();
  render();
}
function toggleAllMeaning() {
  allMeaningShown = !allMeaningShown;
  if (allMeaningShown) DATA.vocab.forEach((_, i) => revealedMeaning.add(i));
  else revealedMeaning.clear();
  render();
}
function toggleHideHanzi() { hideHanzi = !hideHanzi; render(); }
function toggleStar(idx) {
  if (starredSet.has(idx)) starredSet.delete(idx);
  else starredSet.add(idx);
  try { localStorage.setItem(STORAGE_STARS, JSON.stringify([...starredSet])); } catch {}
  if (onlyStarred) { render(); return; }
  const btn = document.getElementById(\`star-\${idx}\`);
  if (btn) btn.textContent = starredSet.has(idx) ? '★' : '☆';
}
function togglePatternPinyin(id) {
  if (revealedPatternPinyin.has(id)) revealedPatternPinyin.delete(id);
  else revealedPatternPinyin.add(id);
  const cell = document.getElementById(\`pat-py-\${id}\`);
  const pat = DATA.patterns.find(p => p.id === id);
  if (!cell || !pat) return;
  const shown = revealedPatternPinyin.has(id);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="togglePatternPinyin(\${id})">\${pat.pinyin} 🙈</span>\`
    : \`<button class="reveal-btn" onclick="togglePatternPinyin(\${id})">👁 Xem</button>\`;
}

function renderVocab() {
  const groups = ['ALL', ...new Set(DATA.vocab.map(v => v.day))];
  const q = query.toLowerCase();
  const rows = DATA.vocab.map((v, i) => ({ v, i })).filter(({ v, i }) => {
    if (onlyStarred && !starredSet.has(i)) return false;
    if (vocabDayNum > 0 && (!Array.isArray(v.days) || !v.days.includes(vocabDayNum))) return false;
    if (vocabGroup !== 'ALL' && v.day !== vocabGroup) return false;
    if (!q) return true;
    return [v.zh, v.vi, v.en, v.day, v.pinyin].some(x => (x || '').toLowerCase().includes(q));
  });

  const patRows = DATA.patterns.filter(p => {
    if (!q) return true;
    return [p.zh, p.pinyin, p.vi, p.category, p.trap].some(x => (x || '').toLowerCase().includes(q));
  });

  let html = \`
    <div class="table-card">
      <div class="vocab-controls">
        <div class="utility-group">
          <select class="select" onchange="vocabDayNum=Number(this.value);render()" aria-label="Lọc theo từ sẽ gặp ở Ngày học">
            <option value="0" \${vocabDayNum===0?'selected':''}>📅 Theo Ngày học: Tất cả 21 ngày</option>
            \${DATA.days.map(d => \`<option value="\${d.day}" \${vocabDayNum===d.day?'selected':''}>Ngày \${String(d.day).padStart(2,'0')} (\${(d.vocabIndices||[]).length} từ sẽ gặp)</option>\`).join('')}
          </select>
          <select class="select" onchange="vocabGroup=this.value;render()" aria-label="Lọc theo Chuyên đề">
            \${groups.map(g => \`<option value="\${g}" \${vocabGroup===g?'selected':''}>\${g==='ALL'?'📚 Chuyên đề: Tất cả ('+DATA.vocab.length+' từ)':g}</option>\`).join('')}
          </select>
          <button class="btn" onclick="toggleHideHanzi()">\${hideHanzi ? '👁 Hiện chữ Hán' : '🙈 Ẩn chữ Hán'}</button>
          <button class="btn" onclick="toggleAllMeaning()">\${allMeaningShown ? '🙈 Ẩn tất cả Nghĩa' : '👁 Hiện tất cả Nghĩa'}</button>
          <button class="btn" onclick="toggleAllPinyin()">\${allPinyinShown ? '🙈 Ẩn tất cả Pinyin' : '👁 Hiện tất cả Pinyin'}</button>
          <button class="btn \${onlyStarred?'active':''}" onclick="onlyStarred=!onlyStarred;render()">★ Đánh dấu (\${starredSet.size})</button>
        </div>
        <div class="utility-group">
          <a class="link-pill" href="./01_Tu_vung_Toan_CSCA_Tong_hop.html" onclick="return openModal(this.href, 'Tổng hợp ${payload.stats.vocabCount} Từ vựng')">📖 Bản Tổng hợp</a>
          <a class="link-pill primary" href="./00_Tu_vung_Toan_CSCA.xlsx" target="_blank">📗 Excel (.xlsx)</a>
        </div>
      </div>
      <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">💡 Đang hiển thị <strong>\${rows.length}</strong> / \${DATA.vocab.length} từ. Bấm <strong>Enter</strong> trong ô <em>Nhập Tiếng Trung</em> hoặc <em>Nhập Nghĩa</em> để tự nhảy xuống hàng tiếp theo; cột <strong>Nghĩa Việt</strong> và <strong>Pinyin</strong> mặc định ẩn.</div>
      <div style="overflow-x:auto">
      <table class="sym-table">
        <thead>
          <tr>
            <th>★</th><th>#</th><th>Nhóm</th><th>Tiếng Trung</th><th>Nhập Tiếng Trung</th><th>KQ (ZH)</th>
            <th>Nhập Nghĩa Việt</th><th>KQ (Nghĩa)</th><th>Nghĩa Việt (Ẩn/Hiện)</th><th>Pinyin (Ẩn/Hiện)</th><th>Tiếng Anh</th>
          </tr>
        </thead>
        <tbody>\`;

  rows.forEach(({ v, i }, pos) => {
    const valZh = (vocabInputs[i] || {}).zh || '';
    const valVi = (vocabInputs[i] || {}).vi || '';
    const rZh = checkVocabZh(i);
    const rVi = checkVocabVi(i);
    const showPy = revealedPinyin.has(i);
    const showVi = revealedMeaning.has(i);
    const isStar = starredSet.has(i);
    html += \`
      <tr>
        <td><button id="star-\${i}" class="star-btn" onclick="toggleStar(\${i})" title="Đánh dấu từ khó">\${isStar ? '★' : '☆'}</button></td>
        <td>\${i+1}</td>
        <td><span class="badge">\${v.day}</span></td>
        <td style="font-size:1.08rem;font-weight:700;" class="zh \${hideHanzi?'hanzi-hidden':''}">\${v.zh}</td>
        <td><input class="v-input" data-field="zh" data-row-pos="\${pos}" value="\${valZh.replace(/"/g,'&quot;')}" oninput="onVocabInput(\${i},'zh',this)" onkeydown="onVocabKeyDown(event,\${pos},'zh')" placeholder="Gõ chữ Hán..."></td>
        <td><span id="vs-zh-\${i}" class="v-stat \${rZh}">\${rZh==='ok'?'✓ ĐÚNG':rZh==='bad'?'✗ SAI':'—'}</span></td>
        <td><input class="v-input" data-field="vi" data-row-pos="\${pos}" value="\${valVi.replace(/"/g,'&quot;')}" oninput="onVocabInput(\${i},'vi',this)" onkeydown="onVocabKeyDown(event,\${pos},'vi')" placeholder="Gõ nghĩa Việt..."></td>
        <td><span id="vs-vi-\${i}" class="v-stat \${rVi}">\${rVi==='ok'?'✓ ĐÚNG':rVi==='bad'?'✗ SAI':'—'}</span></td>
        <td id="vi-cell-\${i}">\${showVi ? \`<span class="reveal-text" onclick="toggleMeaningCell(\${i})">\${v.vi} 🙈</span>\` : \`<button class="reveal-btn" onclick="toggleMeaningCell(\${i})">👁 Xem nghĩa</button>\`}</td>
        <td id="py-cell-\${i}">\${showPy ? \`<span class="reveal-text" onclick="togglePinyinCell(\${i})">\${v.pinyin} 🙈</span>\` : \`<button class="reveal-btn" onclick="togglePinyinCell(\${i})">👁 Xem Pinyin</button>\`}</td>
        <td><span class="file-meta">\${v.en}</span></td>
      </tr>\`;
  });
  html += \`</tbody></table></div></div>
    <div class="table-card">
      <div class="vocab-controls">
        <h3 style="margin:0;">🪤 50 Mẫu Câu & Bẫy Đề Thi Tiếng Trung (\${patRows.length}/\${DATA.patterns.length} mẫu)</h3>
        <a class="link-pill primary" href="./00_50_Mau_cau_va_Bay_de_thi_ZH.html" onclick="return openModal(this.href, '50 Mẫu câu & Bẫy đề Tiếng Trung')">📖 Mở trang toàn màn hình</a>
      </div>
      <div style="overflow-x:auto">
      <table class="sym-table">
        <thead><tr><th>#</th><th>Nhóm</th><th>Mẫu câu ZH</th><th>Pinyin</th><th>Nghĩa Việt</th><th>Bẫy & Ví dụ minh họa</th></tr></thead>
        <tbody>\`;
  for (const p of patRows) {
    const showP = revealedPatternPinyin.has(p.id);
    html += \`
      <tr>
        <td><strong>\${p.id}</strong></td>
        <td><span class="badge">\${p.category}</span></td>
        <td class="zh" style="font-weight:700;">\${p.zhHtml}</td>
        <td id="pat-py-\${p.id}">\${showP ? \`<span class="reveal-text" onclick="togglePatternPinyin(\${p.id})">\${p.pinyin} 🙈</span>\` : \`<button class="reveal-btn" onclick="togglePatternPinyin(\${p.id})">👁 Xem</button>\`}</td>
        <td>\${p.viHtml}</td>
        <td><div>\${p.trapHtml}</div><div style="margin-top:4px;font-size:0.82rem;color:var(--text-muted);">📌 \${p.exampleZhHtml} <em>(\${p.exampleViHtml})</em></div></td>
      </tr>\`;
  }
  html += '</tbody></table></div></div>';
  return html;
}

function render() {
  updateProgress();
  updateRouteButtons();
  const visibleCount = routeMode === 'vi_zh' ? DATA.records.filter(r => r.lang !== 'EN').length : DATA.records.length;
  document.getElementById('stat-files').textContent = \`\${visibleCount} tài liệu\`;
  document.getElementById('lang-filters').style.display = currentView === 'vocab' ? 'none' : 'flex';
  const el = document.getElementById('content');
  if (currentView === 'days') el.innerHTML = renderDays();
  else if (currentView === 'topics') el.innerHTML = renderTopics();
  else if (currentView === 'langs') el.innerHTML = renderLangs();
  else el.innerHTML = renderVocab();
}

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentView = btn.dataset.view;
    render();
  });
});
document.querySelectorAll('[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentLang = btn.dataset.lang;
    render();
  });
});
document.getElementById('search').addEventListener('input', (e) => { query = e.target.value.trim(); render(); });
updateTimerUi();
render();
</script>
</body>
</html>`;
}
