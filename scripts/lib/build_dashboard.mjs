import { FLAGS, ICONS, clientIconsMap } from './icons.mjs';

export function buildDashboardHtml(payload, escapeHtml) {
  const clientIcons = clientIconsMap();
  return `<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CSCA 75+ Study Pack — Workspace Lộ trình 21 Ngày & Thi CBT</title>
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
  .wrap { width: 100%; max-width: none; margin: 0 auto; padding: 14px 20px 68px; }
  .top-utility {
    position: sticky; top: 8px; z-index: 45;
    background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: 14px; padding: 9px 14px; margin-bottom: 12px;
    box-shadow: var(--card-shadow);
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
  }
  .utility-group { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .route-switch { display: inline-flex; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 3px; gap: 4px; }
  .route-btn { border: none; background: transparent; color: var(--text-secondary); padding: 6px 11px; border-radius: 8px; font-weight: 700; font-size: 0.82rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
  .route-btn.active { background: var(--accent-primary); color: #fff; }

  .timer-pill { display: inline-flex; align-items: center; gap: 7px; padding: 5px 10px; border-radius: 10px; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); font-size: 0.84rem; }
  .timer-clock { font-family: var(--p-font-mono); font-weight: 800; font-size: 0.98rem; color: var(--text-primary); min-width: 54px; text-align: center; }
  .timer-clock.warn { color: var(--status-warn-fg); }
  .timer-clock.danger { color: var(--status-bad-fg); }
  .timer-cue { font-size: 0.77rem; font-weight: 600; color: var(--text-muted); }

  .hero { background: var(--hero-gradient); color: #fff; border-radius: 18px; padding: 20px 24px; margin-bottom: 14px; box-shadow: 0 12px 28px rgba(6, 78, 59, 0.22); }
  .hero h1 { margin: 0 0 6px; font-size: 1.46rem; line-height: 1.3; }
  .hero p { margin: 0; opacity: 0.94; font-size: 0.91rem; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 12px; }
  .hero-btn { background: #fff; color: #064e3b; text-decoration: none; padding: 6px 12px; border-radius: 9px; font-weight: 700; font-size: 0.82rem; display: inline-flex; align-items: center; gap: 6px; border: none; cursor: pointer; }
  .hero-btn.ghost { background: rgba(255,255,255,0.16); color: #fff; border: 1px solid rgba(255,255,255,0.28); }
  .hero-btn.ghost:hover { background: rgba(255,255,255,0.25); }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 10px; margin-top: 12px; }
  .stat { background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.24); border-radius: 12px; padding: 9px 13px; }
  .stat .num { font-size: 1.12rem; font-weight: 800; }
  .stat .lbl { font-size: 0.76rem; opacity: 0.92; }

  .progress-box { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 10px 15px; margin-bottom: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  .progress-track { flex: 1; min-width: 180px; height: 10px; background: var(--border-subtle); border-radius: 999px; overflow: hidden; }
  .progress-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #059669, #10b981); transition: width 0.25s ease; }

  .toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .tabs, .filters { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  button.btn { border: 1px solid var(--border-subtle); background: var(--bg-surface); color: var(--text-primary); padding: 7px 12px; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 0.83rem; display: inline-flex; align-items: center; gap: 6px; }
  button.btn:hover { border-color: var(--accent-primary); }
  button.btn.active { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  button.btn.primary { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  button.btn.primary:hover { background: var(--accent-primary-hover); }
  input.search, select.select { border: 1px solid var(--border-subtle); background: var(--input-bg); color: var(--text-primary); padding: 7px 11px; border-radius: 10px; font-size: 0.85rem; outline: none; }
  input.search { min-width: 220px; }
  input.search:focus, select.select:focus { border-color: var(--accent-primary); }

  /* Workspace 2-Column Tree Layout */
  .ws-grid { display: grid; grid-template-columns: minmax(300px, 340px) minmax(0, 1fr); gap: 18px; align-items: start; }
  .ws-sidebar {
    position: sticky; top: 68px; max-height: calc(100vh - 84px); overflow-y: auto; overflow-x: hidden;
    background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: var(--card-radius); padding: 12px; box-shadow: var(--card-shadow);
  }
  .ws-side-hdr { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px solid var(--border-subtle); font-weight: 700; font-size: 0.88rem; color: var(--accent-fg); }
  .tree-phase { margin-bottom: 8px; min-width: 0; }
  .tree-phase-btn {
    width: 100%; text-align: left; border: none; background: var(--accent-soft); color: var(--accent-fg);
    padding: 7px 10px; border-radius: 9px; font-weight: 700; font-size: 0.8rem; cursor: pointer;
    display: flex; align-items: center; gap: 6px;
  }
  .tree-days { padding-left: 8px; margin-top: 4px; border-left: 2px solid var(--border-subtle); display: grid; gap: 3px; min-width: 0; }
  .tree-days > div { min-width: 0; }
  .tree-day-btn {
    width: 100%; min-width: 0; text-align: left; border: 1px solid transparent; background: transparent; color: var(--text-secondary);
    padding: 6px 8px; border-radius: 8px; font-size: 0.8rem; cursor: pointer;
    display: flex; align-items: flex-start; gap: 6px;
  }
  .tree-day-title {
    min-width: 0; flex: 1; white-space: normal; line-height: 1.32;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .tree-day-btn:hover { background: var(--bg-surface-hover); color: var(--text-primary); }
  .tree-day-btn.selected { background: var(--accent-soft); border-color: var(--accent-primary); color: var(--accent-fg); font-weight: 700; }
  .tree-day-btn.done .tree-dot { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  .tree-dot { width: 17px; height: 17px; margin-top: 1px; border-radius: 999px; border: 1.5px solid var(--border-strong); display: inline-flex; align-items: center; justify-content: center; font-size: 0.68rem; flex-shrink: 0; }
  .tree-steps { padding-left: 14px; margin: 3px 0 6px; border-left: 1.5px dashed var(--border-strong); display: grid; gap: 2px; min-width: 0; }
  .tree-step-link {
    width: 100%; border: none; background: transparent; text-align: left; cursor: pointer;
    display: flex; align-items: center; gap: 6px; text-decoration: none; font-size: 0.76rem;
    color: var(--text-muted); padding: 4px 8px; border-radius: 6px; font-family: inherit;
  }
  .tree-step-link:hover { background: var(--bg-surface-subtle); color: var(--accent-primary); }
  .mob-tree-btn { display: none; }

  .ws-main { min-width: 0; max-width: 100%; overflow-x: hidden; display: grid; gap: 14px; }
  .day-hero-card { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 16px 18px; box-shadow: var(--card-shadow); max-width: 100%; overflow-x: hidden; }
  .day-top { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-start; justify-content: space-between; }
  .day-title-row { display: flex; align-items: center; gap: 10px; }
  .day-check { width: 19px; height: 19px; accent-color: var(--accent-primary); cursor: pointer; flex-shrink: 0; }
  .day-title { font-size: 1.12rem; font-weight: 800; margin: 0; color: var(--text-primary); }
  .badges { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .badge { font-size: 0.74rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: var(--bg-surface-subtle); color: var(--text-secondary); border: 1px solid var(--border-subtle); display: inline-flex; align-items: center; gap: 4px; }
  .badge.prio { background: var(--status-warn-bg); color: var(--status-warn-fg); border-color: transparent; }
  .badge.extra { background: var(--extra-bg); color: var(--extra-fg); border-color: var(--border-subtle); }
  .badge.step { background: var(--accent-primary); color: #fff; border-color: transparent; }
  .badge.VI { background: var(--badge-vi-bg); color: var(--badge-vi-fg); border-color: transparent; }
  .badge.EN { background: var(--badge-en-bg); color: var(--badge-en-fg); border-color: transparent; }
  .badge.ZH { background: var(--badge-zh-bg); color: var(--badge-zh-fg); border-color: transparent; }
  .badge.ZH-VI { background: var(--badge-zhvi-bg); color: var(--badge-zhvi-fg); border-color: transparent; }
  .badge.IMG { background: var(--badge-img-bg); color: var(--badge-img-fg); border-color: transparent; }

  .seq-nav { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border-subtle); }
  .seq-pill { text-decoration: none; font-size: 0.78rem; font-weight: 700; padding: 5px 10px; border-radius: 8px; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); color: var(--text-secondary); display: inline-flex; align-items: center; gap: 5px; }
  .seq-pill:hover { border-color: var(--accent-primary); color: var(--accent-primary); }

  .step-card { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 16px 18px; box-shadow: var(--card-shadow); scroll-margin-top: 76px; max-width: 100%; overflow-x: hidden; }
  .step-hdr { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--border-subtle); }
  .step-title { margin: 0; font-size: 1rem; font-weight: 800; color: var(--accent-fg); display: flex; align-items: center; gap: 8px; }
  .step-num { background: var(--accent-primary); color: #fff; border-radius: 7px; padding: 2px 8px; font-size: 0.78rem; }

  .kpi-box { margin: 10px 0 0; padding: 10px 14px; background: var(--kpi-bg); border: 1px solid var(--kpi-border); border-radius: 10px; font-size: 0.84rem; display: grid; gap: 4px; color: var(--text-secondary); }
  .kpi-box strong { color: var(--status-ok-fg); }
  .goal { margin: 8px 0; color: var(--text-secondary); font-size: 0.9rem; }

  .formula-grid { display: grid; gap: 8px; margin-top: 8px; max-width: 100%; }
  .formula-item { padding: 9px 12px; border-radius: 9px; background: var(--handbook-bg); border: 1px solid var(--handbook-border); font-size: 0.86rem; color: var(--text-primary); max-width: 100%; overflow-x: auto; }
  .handcalc-card { background: var(--handcalc-bg); border: 1px solid var(--handcalc-border); border-radius: 10px; padding: 11px 14px; font-size: 0.85rem; color: var(--text-secondary); margin-top: 10px; max-width: 100%; overflow-x: auto; }
  .handcalc-card h4 { margin: 0 0 6px; font-size: 0.88rem; color: var(--text-primary); display: flex; align-items: center; gap: 6px; }
  .handcalc-card p { margin: 4px 0; }

  .theory-body { font-size: 0.88rem; color: var(--text-secondary); max-width: 100%; overflow-x: auto; }
  .theory-body h3, .theory-body h4 { margin: 12px 0 5px; color: var(--text-primary); }
  .theory-body table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.83rem; }
  .theory-body th, .theory-body td { border: 1px solid var(--border-subtle); padding: 6px 8px; text-align: left; }
  .theory-body th { background: var(--bg-surface-subtle); }

  .sub-tree-grp { margin-top: 12px; padding-left: 12px; border-left: 3px solid var(--accent-primary); }
  .sub-tree-grp.extra-grp { border-left-color: var(--border-strong); }
  .sub-tree-lbl { font-size: 0.84rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }

  .file-list { display: grid; gap: 8px; }
  .file-row { padding: 10px 12px; border: 1px solid var(--border-subtle); border-radius: 10px; background: var(--bg-surface-subtle); display: grid; gap: 6px; }
  .file-row-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
  .file-left { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
  .file-name { font-weight: 700; color: var(--text-primary); text-decoration: none; font-size: 0.88rem; word-break: break-word; }
  .file-name:hover { color: var(--accent-primary); text-decoration: underline; }
  .file-meta { font-size: 0.78rem; color: var(--text-muted); }
  .file-outcome { font-size: 0.83rem; color: var(--text-secondary); background: var(--formula-bg); padding: 6px 10px; border-radius: 8px; border-left: 3px solid var(--accent-primary); }
  .file-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .link-pill { font-size: 0.77rem; padding: 5px 10px; border-radius: 8px; text-decoration: none; font-weight: 700; border: 1px solid var(--border-subtle); color: var(--text-primary); background: var(--bg-surface); cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
  .link-pill:hover { border-color: var(--accent-primary); color: var(--accent-primary); }
  .link-pill.primary { background: var(--accent-primary); color: #fff; border-color: var(--accent-primary); }
  .link-pill.primary:hover { background: var(--accent-primary-hover); color: #fff; }
  .link-pill.sol { background: var(--status-ok-bg); color: var(--status-ok-fg); border-color: var(--kpi-border); }
  .link-pill.cbt { background: #0f766e; color: #fff; border-color: #0f766e; }
  .link-pill.cbt:hover { background: #115e59; color: #fff; }

  .cp-banner { padding: 12px 14px; border-radius: 10px; background: var(--status-warn-bg); color: var(--status-warn-fg); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; font-size: 0.86rem; }
  .day-footer-nav { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding-top: 12px; margin-top: 12px; border-top: 1px solid var(--border-subtle); }

  .table-card { background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--card-radius); padding: 16px 18px; margin-bottom: 14px; box-shadow: var(--card-shadow); min-width: 0; max-width: 100%; overflow-x: hidden; }
  .sym-table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.84rem; }
  .sym-table th, .sym-table td { border: 1px solid var(--border-subtle); padding: 7px 9px; text-align: left; vertical-align: middle; }
  .sym-table th { background: var(--bg-surface-subtle); color: var(--text-primary); font-weight: 700; }

  .vocab-controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .v-input { width: 100%; min-width: 110px; padding: 6px 8px; border: 1px solid var(--border-strong); background: var(--input-bg); color: var(--text-primary); border-radius: 7px; font-size: 0.85rem; }
  .v-input:focus { outline: 2px solid var(--accent-primary); border-color: var(--accent-primary); }
  .v-stat { font-weight: 700; font-size: 0.79rem; padding: 3px 7px; border-radius: 6px; display: inline-block; white-space: nowrap; }
  .v-stat.ok { background: var(--status-ok-bg); color: var(--status-ok-fg); }
  .v-stat.bad { background: var(--status-bad-bg); color: var(--status-bad-fg); }
  .reveal-btn { border: 1px solid var(--border-strong); background: var(--accent-soft); color: var(--accent-primary); padding: 4px 9px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.79rem; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; flex-shrink: 0; }
  .reveal-text { font-weight: 600; color: var(--accent-primary); font-size: 0.86rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
  .star-btn { border: none; background: transparent; cursor: pointer; padding: 2px 4px; color: #f59e0b; display: inline-flex; align-items: center; }
  .hanzi-hidden { filter: blur(6px); user-select: none; }
  .empty { text-align: center; padding: 36px; color: var(--text-muted); background: var(--bg-surface); border-radius: 14px; border: 1px dashed var(--border-subtle); }

  /* Flashcard Arena */
  .fc-shell { max-width: 680px; margin: 14px auto; display: grid; gap: 14px; }
  .fc-meta-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.84rem; color: var(--text-secondary); }
  .fc-card {
    min-height: 240px; padding: 28px 24px; border-radius: 18px;
    background: var(--bg-surface-subtle); border: 2px solid var(--border-strong);
    box-shadow: var(--card-shadow); cursor: pointer; user-select: none;
    display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 10px;
    transition: transform 0.16s ease, border-color 0.16s ease;
  }
  .fc-card:hover { border-color: var(--accent-primary); transform: translateY(-2px); }
  .fc-card.flipped { background: var(--accent-soft); border-color: var(--accent-primary); }
  .fc-main { font-size: 2.2rem; font-weight: 800; color: var(--text-primary); }
  .fc-py { font-size: 1.15rem; font-weight: 700; color: var(--accent-primary); font-family: var(--p-font-mono); }
  .fc-sub { font-size: 1.05rem; font-weight: 700; color: var(--text-primary); }
  .fc-hint { font-size: 0.78rem; color: var(--text-muted); }
  .fc-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }

  /* Document Reader Modal + Mobile-Safe Mistake Cards */
  .modal-backdrop { position: fixed; inset: 0; background: rgba(6, 24, 18, 0.76); z-index: 90; display: none; align-items: center; justify-content: center; padding: 12px; }
  .modal-backdrop.open { display: flex; }
  .modal-dialog { width: min(1380px, 100%); height: min(92vh, 960px); background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 16px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
  .modal-header { padding: 10px 14px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--bg-surface-subtle); }
  .modal-title { font-weight: 700; font-size: 0.94rem; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .modal-frame { flex: 1; width: 100%; border: none; background: #fff; }

  .cbt-qcard { padding: 14px 16px; border: 1px solid var(--border-subtle); border-radius: 12px; background: var(--bg-surface-subtle); min-width: 0; max-width: 100%; overflow-wrap: anywhere; }
  .cbt-qcard.is-bad { border-color: var(--p-rose-600); }
  .cbt-exp-box { margin-top: 10px; padding: 10px 12px; border-radius: 9px; background: var(--bg-surface); border-left: 3px solid var(--accent-primary); font-size: 0.84rem; color: var(--text-secondary); max-width: 100%; overflow-x: auto; overflow-wrap: anywhere; }
  .score-kpi-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; border: 1px solid var(--kpi-border); background: var(--kpi-bg); color: var(--accent-fg); }
  .score-kpi-pill.ok { background: var(--status-ok-bg); color: var(--status-ok-fg); }

  @media (max-width: 980px) {
    .ws-grid { grid-template-columns: 1fr; }
    .mob-tree-btn { display: inline-flex; }
    .ws-sidebar { display: none; position: static; max-height: 60vh; }
    .ws-sidebar.mob-open { display: block; margin-bottom: 8px; }
  }
  @media (max-width: 780px) {
    .wrap { padding: 10px 10px 56px; }
    .top-utility { position: static; }
    .hero { padding: 15px; }
    .hero h1 { font-size: 1.2rem; }
    .table-card, .cbt-qcard { padding: 12px 11px; }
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
      <button class="btn mob-tree-btn" id="mob-tree-btn" type="button" onclick="toggleMobTree()">${ICONS.menu(16)} Mục lục 21 Ngày</button>
      <div class="route-switch" role="group" aria-label="Chọn lộ trình ngôn ngữ">
        <button class="route-btn" id="route-all-btn" type="button" onclick="setRouteMode('all')">${ICONS.globe(15)} Đủ 3 Ngôn ngữ</button>
        <button class="route-btn" id="route-vizh-btn" type="button" onclick="setRouteMode('vi_zh')">${FLAGS.ZHVI} Lộ trình Việt–Trung (Thi ZH)</button>
      </div>
    </div>
    <div class="utility-group">
      <div class="timer-pill" aria-label="Đồng hồ phòng thi 60 phút">
        ${ICONS.clock(15)}
        <span class="timer-clock" id="timer-clock">60:00</span>
        <button class="btn" id="timer-start-btn" type="button" onclick="toggleTimer()" style="padding:4px 9px;font-size:0.78rem;">Bắt đầu</button>
        <button class="btn" type="button" onclick="resetTimer()" style="padding:4px 9px;font-size:0.78rem;">Đặt lại</button>
        <span class="timer-cue" id="timer-cue">48 câu / 60p</span>
      </div>
      <button class="btn" id="theme-btn" type="button" onclick="toggleTheme()" style="padding:6px 11px;">${ICONS.sunMoon(15)} Sáng/Tối</button>
    </div>
  </div>

  <div class="hero">
    <h1>CSCA 75+ Study Pack — Lộ trình 21 Ngày &amp; Thi Trên Máy (Không Máy Tính)</h1>
    <p>Workspace cây tuần tự <strong>Bước 1 → 4</strong> • <strong>Công thức Sổ tay 02 trích nguyên văn</strong> từng ngày • <strong>${payload.stats.vocabCount} Từ vựng</strong> (Gõ bảng + Flashcard) • <strong>Thi CBT tự chấm + Sổ Lỗi Sai</strong>.</p>
    <div class="hero-actions">
      <a class="hero-btn" href="./01_Tu_vung_Toan_CSCA_Tong_hop.html" onclick="return openModal(this.href, 'Từ vựng Tổng hợp (${payload.stats.vocabCount} từ + Pinyin)')">${ICONS.book(15)} ${payload.stats.vocabCount} Từ vựng Tổng hợp</a>
      <a class="hero-btn" href="./02_So_tay_Toan_CSCA.html" onclick="return openModal(this.href, 'Sổ tay 136 Công thức &amp; Mẹo Tính Tay')">${ICONS.formula(15)} Sổ tay 136 CT &amp; Tính tay</a>
      <a class="hero-btn ghost" href="./00_Tu_vung_Toan_CSCA.xlsx" target="_blank">${ICONS.download(15)} Excel Từ vựng</a>
      <a class="hero-btn ghost" href="./00_Cheatsheet_Song_ngu_Viet_Trung_1_Trang.html" onclick="return openModal(this.href, 'Tờ Công Thức 1 Trang Song ngữ')">${ICONS.layers(15)} Cheatsheet 1 Trang</a>
      <a class="hero-btn ghost" href="./00_50_Mau_cau_va_Bay_de_thi_ZH.html" onclick="return openModal(this.href, '50 Mẫu câu &amp; Bẫy đề Tiếng Trung')">${ICONS.alert(15)} 50 Mẫu câu ZH</a>
      <a class="hero-btn ghost" href="./00_Doi_chieu_CSCA_Syllabus_2025.html" onclick="return openModal(this.href, 'Đối chiếu CSCA Syllabus 2025')">${ICONS.target(15)} Syllabus 2025</a>
      <a class="hero-btn ghost" href="./README.html" onclick="return openModal(this.href, 'README &amp; Bảng đổi tên 01–51')">${ICONS.book(15)} README</a>
    </div>
    <div class="stats">
      <div class="stat"><div class="num" id="stat-files">${payload.stats.totalFiles} tài liệu</div><div class="lbl">${payload.stats.totalMB} MB • Chế độ 3 ngôn ngữ / Việt–Trung</div></div>
      <div class="stat"><div class="num">${payload.stats.cbtCount} Phòng thi CBT</div><div class="lbl">100% Trắc nghiệm &amp; Tự luận số hóa (Mở tab mới)</div></div>
      <div class="stat"><div class="num">${payload.stats.solCount} Hướng dẫn giải</div><div class="lbl">Kèm công thức KaTeX trích nguyên văn</div></div>
      <div class="stat"><div class="num">${payload.stats.vocabCount} Từ + 50 Mẫu câu</div><div class="lbl">Gõ bảng Excel + Flashcard theo ngày</div></div>
    </div>
  </div>

  <div class="progress-box">
    <strong id="prog-text">Tiến độ: 0 / 21 ngày (0%)</strong>
    <div class="progress-track"><div class="progress-fill" id="prog-fill"></div></div>
    <span class="score-kpi-pill" id="score-kpi-badge">CBT 75+ KPI: 0 đề</span>
    <button class="btn" type="button" onclick="resetProgress()" style="padding:5px 10px;font-size:0.8rem;">Đặt lại tiến độ</button>
  </div>

  <div class="toolbar">
    <div class="tabs">
      <button class="btn active" data-view="days" type="button">${ICONS.folderOpen(15)} Cây Lộ trình 21 Ngày</button>
      <button class="btn" data-view="vocab" type="button">${ICONS.cards(15)} Từ vựng &amp; Flashcard (${payload.stats.vocabCount})</button>
      <button class="btn" data-view="patterns" type="button">${ICONS.alert(15)} 50 Mẫu câu ZH</button>
      <button class="btn" data-view="mistakes" id="tab-mistakes-btn" type="button">${ICONS.repeat(15)} Sổ Lỗi Sai (0)</button>
      <button class="btn" data-view="topics" type="button">${ICONS.layers(15)} Chuyên đề</button>
      <button class="btn" data-view="langs" type="button">${ICONS.globe(15)} Ngôn ngữ</button>
    </div>
    <div class="filters" id="lang-filters">
      <button class="btn active" data-lang="ALL" type="button">Tất cả</button>
      <button class="btn" data-lang="VI" type="button">${FLAGS.VN} VI</button>
      <button class="btn" data-lang="ZH-VI" type="button">${FLAGS.ZHVI} ZH–VI</button>
      <button class="btn" data-lang="ZH" type="button">${FLAGS.CN} ZH</button>
      <button class="btn" data-lang="EN" type="button">${FLAGS.GB} EN</button>
      <button class="btn" data-lang="IMG" type="button">${ICONS.image(14)} Ảnh</button>
    </div>
    <input class="search" id="search" type="search" placeholder="Tìm ngày, file, CT #, từ vựng...">
  </div>

  <div id="content"></div>
</div>

<!-- Document Reader Modal -->
<div class="modal-backdrop" id="modal-backdrop" onclick="if(event.target===this) closeModal()">
  <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-header">
      <span class="modal-title" id="modal-title">Trình đọc tài liệu</span>
      <div class="utility-group">
        <a class="link-pill primary" id="modal-ext-link" href="#" target="_blank">${ICONS.external(13)} Mở tab mới</a>
        <button class="btn" type="button" onclick="closeModal()" style="padding:5px 10px;">${ICONS.close(14)} Đóng (Esc)</button>
      </div>
    </div>
    <iframe class="modal-frame" id="modal-frame" title="Nội dung tài liệu"></iframe>
  </div>
</div>

<script src="./assets/cbt_data.js"></script>
<script>
const DATA = ${JSON.stringify(payload)};
const ICO = ${JSON.stringify(clientIcons)};
const STORAGE_DONE = 'csca_21days_done_v2';
const STORAGE_ROUTE = 'csca_route_mode_v1';
const STORAGE_THEME = 'csca_theme_v1';
const STORAGE_STARS = 'csca_starred_vocab_v1';
const STORAGE_FC = 'csca_fc_mastered_v1';
const STORAGE_MISTAKES = 'csca_mistakes_v1';
const STORAGE_SCORES = 'csca_scores_v1';
const STORAGE_SEL_DAY = 'csca_selected_day_v1';

let currentView = 'days';
let currentLang = 'ALL';
let query = '';
let selectedDay = 1;
let mobTreeOpen = false;
const collapsedPhases = new Set();

// Vocab & Flashcard State
let vocabMode = 'table'; // 'table' | 'flashcard'
let vocabGroup = 'ALL';
let vocabDayNum = 0;
let hideHanzi = false;
let onlyStarred = false;
let onlyUnmastered = false;
let allPinyinShown = false;
let allMeaningShown = false;
const revealedPinyin = new Set();
const revealedMeaning = new Set();
const revealedPatternPinyin = new Set();
const vocabInputs = {};
let fcPos = 0;
let fcFlipped = false;
let fcReverse = false;
let fcShuffledIndices = null;

// Persisted User State + Clean Query/Slug Route Init (?ngay=...&view=...)
let routeMode = 'all';
try { routeMode = localStorage.getItem(STORAGE_ROUTE) || 'all'; } catch {}
try { const sd = Number(localStorage.getItem(STORAGE_SEL_DAY)); if (sd >= 1 && sd <= 21) selectedDay = sd; } catch {}
try {
  const sp = new URLSearchParams(window.location.search);
  const vParam = sp.get('view');
  if (vParam && ['days', 'vocab', 'patterns', 'mistakes', 'topics', 'langs'].includes(vParam)) currentView = vParam;
  const ngayParam = sp.get('ngay') || '';
  const pathMatch = (window.location.pathname || '').match(/ngay-0*(\d+)/i);
  const ngayNumMatch = ngayParam.match(/ngay[_-]?0*(\d+)/i);
  const urlDay = ngayParam ? (Number(ngayParam) || (ngayNumMatch && Number(ngayNumMatch[1]))) : (pathMatch && Number(pathMatch[1]));
  if (urlDay >= 1 && urlDay <= 21) selectedDay = urlDay;
  else if (ngayParam) {
    const hitDay = DATA.days.find(d => d.folder.toLowerCase() === ngayParam.toLowerCase());
    if (hitDay) selectedDay = hitDay.day;
  }
} catch {}
let starredSet = new Set();
try { starredSet = new Set(JSON.parse(localStorage.getItem(STORAGE_STARS) || '[]')); } catch {}
let fcMastered = new Set();
try { fcMastered = new Set(JSON.parse(localStorage.getItem(STORAGE_FC) || '[]')); } catch {}
let mistakeBank = {};
try { mistakeBank = JSON.parse(localStorage.getItem(STORAGE_MISTAKES) || '{}'); } catch {}
let scoreBank = {};
try { scoreBank = JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}'); } catch {}

function syncUrlState() {
  try {
    if (window.location.protocol === 'file:') return;
    const dObj = DATA.days.find(x => x.day === selectedDay);
    const sp = new URLSearchParams();
    if (currentView !== 'days') sp.set('view', currentView);
    if (dObj && currentView === 'days') sp.set('ngay', dObj.folder);
    const qStr = sp.toString();
    const nextUrl = qStr ? ('?' + qStr) : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  } catch {}
}

function loadUserBanks() {
  try { mistakeBank = JSON.parse(localStorage.getItem(STORAGE_MISTAKES) || '{}'); } catch {}
  try { scoreBank = JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}'); } catch {}
}

function saveMistakes() { try { localStorage.setItem(STORAGE_MISTAKES, JSON.stringify(mistakeBank)); } catch {} }
function updateMistakeBadge() {
  const cnt = Object.keys(mistakeBank).length;
  const btn = document.getElementById('tab-mistakes-btn');
  if (btn) btn.innerHTML = ICO.repeat + ' Sổ Lỗi Sai (' + cnt + ')';
}
function updateScoreKpiBadge() {
  const el = document.getElementById('score-kpi-badge');
  if (!el) return;
  const rows = Object.values(scoreBank || {});
  if (!rows.length) {
    el.className = 'score-kpi-pill';
    el.textContent = 'CBT 75+ KPI: Chưa có bài thi';
    return;
  }
  const avg = Math.round(rows.reduce((s, r) => s + (r.bestScore100 || r.score100 || 0), 0) / rows.length);
  const passCnt = rows.filter(r => (r.bestScore100 || r.score100 || 0) >= 75).length;
  el.className = 'score-kpi-pill' + (avg >= 75 ? ' ok' : '');
  el.textContent = \`CBT: \${rows.length} đề · TB \${avg}/100 (\${passCnt} đạt ≥75+)\`;
}

function getTheme() { return document.documentElement.getAttribute('data-theme') || 'light'; }
function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem(STORAGE_THEME, next); } catch {}
  const fr = document.getElementById('modal-frame');
  if (fr && fr.contentWindow) { try { fr.contentWindow.postMessage({ type: 'csca-theme', theme: next }, '*'); } catch {} }
}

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

// 60-minute Top Utility Countdown Timer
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
  clk.className = 'timer-clock' + (timerSec <= 600 ? ' danger' : timerSec <= 1500 ? ' warn' : '');
  btn.textContent = timerId ? 'Tạm dừng' : (timerSec < 3600 && timerSec > 0 ? 'Tiếp tục' : 'Bắt đầu');
  if (timerSec === 0) cue.textContent = 'Hết giờ 60p!';
  else if (timerSec <= 600) cue.textContent = 'Dưới 10p: Soát bài!';
  else if (timerSec <= 1500) cue.textContent = 'Mốc 25p: Chốt câu dễ';
  else cue.textContent = '48 câu / 60p';
}
function toggleTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; updateTimerUi(); return; }
  if (timerSec <= 0) timerSec = 3600;
  timerId = setInterval(() => { if (timerSec > 0) timerSec--; else { clearInterval(timerId); timerId = null; } updateTimerUi(); }, 1000);
  updateTimerUi();
}
function resetTimer() { clearInterval(timerId); timerId = null; timerSec = 3600; updateTimerUi(); }

// Document Modal Reader
function openModal(href, titleText) {
  const bd = document.getElementById('modal-backdrop');
  const fr = document.getElementById('modal-frame');
  document.getElementById('modal-title').textContent = titleText || 'Trình đọc tài liệu';
  document.getElementById('modal-ext-link').href = href;
  fr.src = href;
  fr.onload = () => { try { fr.contentWindow.postMessage({ type: 'csca-theme', theme: getTheme() }, '*'); } catch {} };
  bd.classList.add('open');
  return false;
}
function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.getElementById('modal-frame').src = 'about:blank';
}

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

function selectDay(day, anchorId) {
  selectedDay = day;
  try { localStorage.setItem(STORAGE_SEL_DAY, String(day)); } catch {}
  mobTreeOpen = false;
  if (currentView !== 'days') {
    currentView = 'days';
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'days'));
  }
  syncUrlState();
  render();
  if (anchorId) {
    setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  } else {
    window.scrollTo({ top: 140, behavior: 'smooth' });
  }
}
function toggleMobTree() { mobTreeOpen = !mobTreeOpen; const s = document.getElementById('ws-sidebar'); if (s) s.classList.toggle('mob-open', mobTreeOpen); }
function togglePhase(p) { if (collapsedPhases.has(p)) collapsedPhases.delete(p); else collapsedPhases.add(p); render(); }

function openDayVocab(dayNum, mode) {
  currentView = 'vocab';
  vocabMode = mode || 'table';
  vocabGroup = 'ALL';
  vocabDayNum = dayNum;
  fcPos = 0; fcFlipped = false; fcShuffledIndices = null;
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === 'vocab'));
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function langFlagHtml(lang) {
  if (lang === 'VI') return ICO.flagVN;
  if (lang === 'ZH') return ICO.flagCN;
  if (lang === 'ZH-VI') return ICO.flagZHVI;
  if (lang === 'EN') return ICO.flagGB;
  return ICO.image;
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

function getCbtMeta(id) {
  const meta = window.CSCA_CBT_META || {};
  return meta[id] || null;
}

function cbtUrl(cbt) {
  if (!cbt || !cbt.slug) return '#';
  return DATA.isWebTarget ? ('./thi-cbt/' + encodeURIComponent(cbt.slug) + '/') : ('./thi-cbt/' + encodeURIComponent(cbt.slug) + '/index.html');
}

function mistakeCbtUrl() {
  return DATA.isWebTarget ? './thi-cbt/so-loi-sai/' : './thi-cbt/so-loi-sai/index.html';
}

function fileRowHtml(f, stepPrefix = '', showDay = false) {
  const href = fileRelUrl(f);
  const solHref = f.solHtmlRel ? encodeURI(f.solHtmlRel) : '';
  const cbtId = 'FILE_' + f.num;
  const cbt = getCbtMeta(cbtId);
  const sc = scoreBank[cbtId];
  const openLabel = f.isExternalOnWeb ? (ICO.download + ' Tải ngoài (PDF)') : (ICO.filePdf + ' Mở PDF');
  const cbtLabel = cbt ? \`Làm trên máy (\${cbt.count} câu)\` : '';
  return \`
    <div class="file-row">
      <div class="file-row-top">
        <div class="file-left">
          \${stepPrefix ? \`<span class="badge step">\${stepPrefix}</span>\` : ''}
          <span class="badge \${f.lang}">\${langFlagHtml(f.lang)} #\${f.num} · \${f.langLabel}</span>
          \${f.extra ? '<span class="badge extra">Mở rộng</span>' : ''}
          \${sc ? \`<span class="badge \${sc.bestScore100 >= 75 ? 'VI' : 'ZH'}">\${sc.bestScore100}/100\${sc.bestScore100 >= 75 ? ' KPI' : ''}</span>\` : ''}
          <a class="file-name" href="\${href}" target="_blank" rel="noopener">\${f.cleanName}</a>
          <span class="file-meta">\${f.pages ? f.pages + ' tr · ' : ''}\${f.sizeHuman}\${showDay ? ' · Ngày ' + String(f.day).padStart(2,'0') : ''}</span>
        </div>
        <div class="file-actions">
          \${cbt ? \`<a class="link-pill cbt" href="\${cbtUrl(cbt)}" target="_blank" rel="noopener">\${ICO.play} \${cbtLabel} \${ICO.external}</a>\` : ''}
          \${solHref ? \`<a class="link-pill sol" href="\${solHref}" onclick="return openModal(this.href, 'Hướng dẫn giải — \${f.cleanName.replace(/'/g,'')}')">\${ICO.solution} Hướng dẫn giải</a>\` : ''}
          <a class="link-pill primary" href="\${href}" target="_blank" rel="noopener">\${openLabel}</a>
        </div>
      </div>
      <div class="file-outcome"><strong>Chuẩn đầu ra:</strong> \${f.outcomeHtml} <span class="file-meta">(\${f.ansStatusHtml})</span></div>
    </div>\`;
}

function sortAndSplitFiles(files) {
  const langScore = (f) => {
    if (routeMode === 'vi_zh') {
      return f.lang === 'ZH-VI' ? 1 : f.lang === 'VI' ? 2 : f.lang === 'ZH' ? 3 : f.lang === 'IMG' ? 4 : 5;
    }
    return f.lang === 'VI' ? 1 : f.lang === 'ZH-VI' ? 2 : f.lang === 'ZH' ? 3 : f.lang === 'IMG' ? 4 : 5;
  };
  const isPureTheory = (f) => ['01', '02', '14', '17', '18', '19', '20', '45G', '48G'].includes(f.num) || /^Lý thuyết & Bài tập Đường|^Bài giảng/i.test(f.role) && f.num === '23';
  const isSolNote = (f) => ['36', '40', '44'].includes(f.num);
  const rank = (f) => {
    if (isPureTheory(f)) return 10 + langScore(f);
    if (!f.extra && !isSolNote(f)) return 20 + langScore(f);
    if (isSolNote(f)) return 30 + langScore(f);
    return 40 + langScore(f);
  };
  const sorted = [...files].sort((a, b) => rank(a) - rank(b) || String(a.num).localeCompare(String(b.num)));
  return {
    theoryFiles: sorted.filter(f => isPureTheory(f)),
    coreDrills: sorted.filter(f => !isPureTheory(f) && !f.extra),
    extraDrills: sorted.filter(f => !isPureTheory(f) && f.extra),
  };
}

function renderDaysWorkspace() {
  const done = getDone();
  const q = query.toLowerCase();

  // If searching, allow sidebar to highlight matches; main pane shows selectedDay (or first matching day)
  const matchingDays = DATA.days.filter(d => {
    if (!q) return true;
    const fMatch = d.files.some(matchFile);
    const hb = d.handbookRefs ? (d.handbookRefs.section + ' ' + d.handbookRefs.codes + ' ' + d.handbookRefs.summary).toLowerCase() : '';
    return d.title.toLowerCase().includes(q) || d.goalText.toLowerCase().includes(q) || hb.includes(q) || fMatch;
  });
  if (q && matchingDays.length > 0 && !matchingDays.some(d => d.day === selectedDay)) {
    selectedDay = matchingDays[0].day;
  }

  // Group phases for Explorer Sidebar
  const phases = new Map();
  for (const d of matchingDays) {
    if (!phases.has(d.phase)) phases.set(d.phase, []);
    phases.get(d.phase).push(d);
  }

  let sidebarHtml = \`
    <aside class="ws-sidebar \${mobTreeOpen ? 'mob-open' : ''}" id="ws-sidebar" aria-label="Cây lộ trình 21 ngày">
      <div class="ws-side-hdr">
        <span>\${ICO.folderOpen} Cây Lộ Trình Tuần Tự</span>
        <span class="badge">\${routeMode === 'vi_zh' ? 'Việt–Trung' : '3 Ngôn ngữ'}</span>
      </div>\`;

  for (const [phaseName, list] of phases.entries()) {
    const isCollapsed = collapsedPhases.has(phaseName) && !q;
    sidebarHtml += \`
      <div class="tree-phase">
        <button class="tree-phase-btn" type="button" onclick="togglePhase('\${phaseName.replace(/'/g, "\\'")}')">
          \${isCollapsed ? ICO.chevronRight : ICO.chevronDown}
          <span>\${phaseName}</span>
        </button>
        \${isCollapsed ? '' : \`<div class="tree-days">
          \${list.map(d => {
            const isSel = d.day === selectedDay;
            const isDone = !!done[d.day];
            const shortTitle = d.title.replace(/^Bài \\d+:\\s*/, '');
            return \`
              <div>
                <button class="tree-day-btn \${isSel ? 'selected' : ''} \${isDone ? 'done' : ''}" type="button" onclick="selectDay(\${d.day})" title="Ngày \${String(d.day).padStart(2,'0')} · \${shortTitle.replace(/"/g,'&quot;')}">
                  <span style="display:flex;align-items:flex-start;gap:6px;min-width:0;width:100%;">
                    <span class="tree-dot">\${isDone ? ICO.check : d.day}</span>
                    <span class="tree-day-title"><strong>N\${String(d.day).padStart(2,'0')}</strong> · \${shortTitle}</span>
                  </span>
                </button>
                \${isSel ? \`
                  <div class="tree-steps">
                    <button class="tree-step-link" type="button" onclick="selectDay(\${d.day},'step-1')">1. Từ vựng &amp; Công thức</button>
                    <button class="tree-step-link" type="button" onclick="selectDay(\${d.day},'step-2')">2. Lý thuyết trọng tâm</button>
                    <button class="tree-step-link" type="button" onclick="selectDay(\${d.day},'step-3')">3. Thực hành &amp; Thi CBT</button>
                    <button class="tree-step-link" type="button" onclick="selectDay(\${d.day},'step-4')">4. Checkpoint &amp; Chốt ngày</button>
                  </div>\` : ''}
              </div>\`;
          }).join('')}
        </div>\`}
      </div>\`;
  }
  sidebarHtml += '</aside>';

  const d = DATA.days.find(x => x.day === selectedDay) || DATA.days[0];
  const rDir = activeRouteDir();
  const isDone = !!done[d.day];
  const lessonHref = \`\${rDir}/\${d.folder}/Bai_hoc.html\`;
  const cpHref = d.checkpointFile ? \`\${rDir}/\${d.folder}/\${encodeURI(d.checkpointFile.replace(/\\.md$/i, '.html'))}\` : '';
  const cpCbt = getCbtMeta('CP_' + d.day);
  const dayVocabItems = (d.vocabIndices || []).map(i => DATA.vocab[i]).filter(Boolean);
  const matchedFiles = d.files.filter(matchFile);
  const { theoryFiles, coreDrills, extraDrills } = sortAndSplitFiles(matchedFiles);
  const prevDay = d.day > 1 ? DATA.days[d.day - 2] : null;
  const nextDay = d.day < DATA.days.length ? DATA.days[d.day] : null;

  const mainHtml = \`
    <main class="ws-main">
      <div class="day-hero-card">
        <div class="day-top">
          <div class="day-title-row">
            <input class="day-check" type="checkbox" \${isDone ? 'checked' : ''} onchange="toggleDay(\${d.day})" aria-label="Đánh dấu hoàn thành Ngày \${d.day}">
            <h2 class="day-title">Ngày \${String(d.day).padStart(2,'0')} — \${d.titleHtml}</h2>
          </div>
          <div class="badges">
            <span class="badge prio">\${d.priority}</span>
            <span class="badge">\${ICO.clock} \${d.duration}</span>
            <a class="link-pill" href="\${lessonHref}" onclick="return openModal(this.href, 'Ngày \${String(d.day).padStart(2,'0')} — \${d.title.replace(/'/g,'')}')">\${ICO.book} Bản in .html</a>
          </div>
        </div>
        <p class="goal"><strong>Mục tiêu ngày học:</strong> \${d.goalHtml}</p>
        <div class="kpi-box">
          <div><strong>Định mức hoàn thành:</strong> \${d.kpiHtml.drillTarget}</div>
          <div><strong>Ngưỡng Đạt (KPI):</strong> \${d.kpiHtml.passScore} &middot; <strong>Phân bổ:</strong> \${d.kpiHtml.timeBudget}</div>
        </div>
        <div class="seq-nav">
          <button class="seq-pill" type="button" onclick="selectDay(\${d.day},'step-1')" style="cursor:pointer;">1. Từ vựng (\${dayVocabItems.length}) &amp; Công thức (\${(d.formulas||[]).length})</button>
          <button class="seq-pill" type="button" onclick="selectDay(\${d.day},'step-2')" style="cursor:pointer;">2. Lý thuyết &amp; Tài liệu (\${theoryFiles.length})</button>
          <button class="seq-pill" type="button" onclick="selectDay(\${d.day},'step-3')" style="cursor:pointer;">3. Bài tập tuần tự (\${coreDrills.length + extraDrills.length})</button>
          <button class="seq-pill" type="button" onclick="selectDay(\${d.day},'step-4')" style="cursor:pointer;">4. Checkpoint &amp; Tổng kết</button>
        </div>
      </div>

      <!-- BƯỚC 1: TỪ VỰNG AUTO PINYIN + CÔNG THỨC NGUYÊN VĂN + TÍNH TAY -->
      <section class="step-card" id="step-1">
        <div class="step-hdr">
          <h3 class="step-title"><span class="step-num">Bước 1</span> Nạp Công thức Sổ tay 02 (Nguyên văn), Tính tay &amp; Từ vựng Ngày \${String(d.day).padStart(2,'0')}</h3>
          <a class="link-pill" href="./02_So_tay_Toan_CSCA.html" onclick="return openModal(this.href, 'Sổ tay 136 CT &amp; Tính tay')">\${ICO.formula} Mở toàn bộ Sổ tay 02</a>
        </div>

        \${(d.formulas && d.formulas.length > 0) ? \`
          <div>
            <strong style="font-size:0.86rem;color:var(--accent-fg);">Công thức áp dụng trực tiếp trong Ngày \${String(d.day).padStart(2,'0')} (hiển thị đầy đủ — không cần tra ngược):</strong>
            <div class="formula-grid">
              \${d.formulas.map(fm => \`<div class="formula-item">\${fm.fullHtml}</div>\`).join('')}
            </div>
          </div>\` : ''}

        \${d.handCalcGuideHtml ? \`
          <div class="handcalc-card">
            <h4>\${ICO.handCalc} Quy trình Giải nhanh &amp; Tính tay Không Máy Tính</h4>
            <div>\${d.handCalcGuideHtml}</div>
          </div>\` : ''}

        \${dayVocabItems.length > 0 ? \`
          <div style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div>
                <strong style="font-size:0.88rem;color:var(--text-primary);">Từ vựng Tiếng Trung sẽ gặp hôm nay (\${dayVocabItems.length} từ — tự động hiện Pinyin để học nhanh)</strong>
              </div>
              <div class="utility-group">
                <button class="link-pill primary" type="button" onclick="openDayVocab(\${d.day}, 'flashcard')">\${ICO.cards} Luyện Flashcard Ngày \${String(d.day).padStart(2,'0')}</button>
                <button class="link-pill" type="button" onclick="openDayVocab(\${d.day}, 'table')">\${ICO.keyboard} Gõ kiểm tra</button>
              </div>
            </div>
            <div style="overflow-x:auto">
              <table class="sym-table">
                <thead><tr><th>#</th><th>Chữ Hán (ZH)</th><th>Pinyin</th><th>Nghĩa Tiếng Việt</th><th>Tiếng Anh &amp; Ký hiệu</th></tr></thead>
                <tbody>
                  \${dayVocabItems.map((v, idx) => \`
                    <tr>
                      <td>\${idx + 1}</td>
                      <td class="zh" style="font-weight:700;font-size:1.02rem;">\${v.zh}</td>
                      <td><code style="color:var(--accent-fg);font-weight:700;">\${v.pinyin}</code></td>
                      <td>\${v.vi}</td>
                      <td><span class="file-meta">\${v.en}</span></td>
                    </tr>\`).join('')}
                </tbody>
              </table>
            </div>
          </div>\` : ''}
      </section>

      <!-- BƯỚC 2: LÝ THUYẾT & TÀI LIỆU ĐỌC -->
      <section class="step-card" id="step-2">
        <div class="step-hdr">
          <h3 class="step-title"><span class="step-num">Bước 2</span> Lý thuyết trọng tâm &amp; Bẫy sai cần tránh</h3>
        </div>
        <div class="theory-body">\${d.theoryHtml}</div>
        \${theoryFiles.length > 0 ? \`
          <div class="sub-tree-grp" style="margin-top:14px;">
            <div class="sub-tree-lbl">\${ICO.folder} Tài liệu Lý thuyết &amp; Bảng tra đọc theo thứ tự (\${theoryFiles.length} file)</div>
            <div class="file-list">
              \${theoryFiles.map((f, i) => fileRowHtml(f, '2.' + (i + 1))).join('')}
            </div>
          </div>\` : ''}
      </section>

      <!-- BƯỚC 3: THỰC HÀNH & THI TRÊN MÁY (CBT / OMR) -->
      <section class="step-card" id="step-3">
        <div class="step-hdr">
          <h3 class="step-title"><span class="step-num">Bước 3</span> Bài tập &amp; Luyện đề theo thứ tự tuần tự (\${routeMode === 'vi_zh' ? 'Chế độ Việt–Trung tự lọc &amp; xếp sẵn' : 'Đủ 3 Ngôn ngữ'})</h3>
        </div>
        \${coreDrills.length > 0 ? \`
          <div class="sub-tree-grp">
            <div class="sub-tree-lbl">\${ICO.target} Phần 3A — Bắt buộc hoàn thành để đạt KPI (\${coreDrills.length} bài)</div>
            <div class="file-list">
              \${coreDrills.map((f, i) => fileRowHtml(f, '3.' + (i + 1))).join('')}
            </div>
          </div>\` : ''}
        \${extraDrills.length > 0 ? \`
          <div class="sub-tree-grp extra-grp">
            <div class="sub-tree-lbl">\${ICO.layers} Phần 3B — Mở rộng tự luyện thêm sau khi xong 3A (\${extraDrills.length} bài)</div>
            <div class="file-list">
              \${extraDrills.map((f, i) => fileRowHtml(f, '3B.' + (i + 1))).join('')}
            </div>
          </div>\` : ''}
        \${(d.externalLinks || []).length > 0 ? \`
          <div class="sub-tree-grp">
            <div class="sub-tree-lbl">\${ICO.globe} Luyện đề trực tuyến CSCA</div>
            <div class="file-list">
              \${d.externalLinks.map(ext => \`
                <div class="file-row">
                  <div class="file-row-top">
                    <div class="file-left">
                      <span class="badge EN">WEB</span>
                      <a class="file-name" href="\${ext.url}" target="_blank" rel="noopener">\${ext.title}</a>
                      <span class="file-meta">&middot; \${ext.note}</span>
                    </div>
                    <div class="file-actions"><a class="link-pill primary" href="\${ext.url}" target="_blank" rel="noopener">\${ICO.external} Mở web luyện đề</a></div>
                  </div>
                </div>\`).join('')}
            </div>
          </div>\` : ''}
        \${(coreDrills.length === 0 && extraDrills.length === 0 && !(d.externalLinks || []).length) ? '<div class="file-meta">Ngày này học tập trung Từ vựng, Công thức Sổ tay 02 và Lý thuyết nền ở Bước 1–2.</div>' : ''}
      </section>

      <!-- BƯỚC 4: CHECKPOINT & CHUYỂN NGÀY -->
      <section class="step-card" id="step-4">
        <div class="step-hdr">
          <h3 class="step-title"><span class="step-num">Bước 4</span> Kiểm tra Checkpoint &amp; Chốt hoàn thành Ngày \${String(d.day).padStart(2,'0')}</h3>
        </div>
        \${cpHref ? \`
          <div class="cp-banner">
            <div><strong>\${d.checkpointLabel}</strong></div>
            <div class="file-actions">
              \${cpCbt ? \`<a class="link-pill cbt" href="\${cbtUrl(cpCbt)}" target="_blank" rel="noopener">\${ICO.play} Thi Checkpoint trên máy (\${cpCbt.count} câu) \${ICO.external}</a>\` : ''}
              <a class="link-pill primary" href="\${cpHref}" onclick="return openModal(this.href, '\${d.checkpointLabel.replace(/'/g,'')}')">\${ICO.book} Xem bản in Đề &amp; ĐA</a>
            </div>
          </div>\` : '<p class="file-meta" style="margin:0;">Hôm nay không có bài Checkpoint riêng. Hãy rà soát lại các câu làm sai trong Sổ Lỗi Sai trước khi tích hoàn thành.</p>'}
        <div class="day-footer-nav">
          <label style="display:inline-flex;align-items:center;gap:8px;font-weight:700;cursor:pointer;">
            <input class="day-check" type="checkbox" \${isDone ? 'checked' : ''} onchange="toggleDay(\${d.day})">
            Đánh dấu đã hoàn thành Ngày \${String(d.day).padStart(2,'0')}
          </label>
          <div class="utility-group">
            \${prevDay ? \`<button class="btn" type="button" onclick="selectDay(\${prevDay.day})">Ngày \${String(prevDay.day).padStart(2,'0')} trước</button>\` : ''}
            \${nextDay ? \`<button class="btn primary" type="button" onclick="selectDay(\${nextDay.day})">Chuyển sang Ngày \${String(nextDay.day).padStart(2,'0')} \${ICO.arrowRight}</button>\` : ''}
          </div>
        </div>
      </section>
    </main>\`;

  return \`<div class="ws-grid">\${sidebarHtml}\${mainHtml}</div>\`;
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
    html += \`<div class="table-card"><h3>\${k} (\${list.length} file)</h3><div class="file-list">\${list.map((f, i) => fileRowHtml(f, '', true)).join('')}</div></div>\`;
  }
  return html || '<div class="empty">Không có tài liệu nào khớp bộ lọc.</div>';
}

function renderLangs() {
  const buckets = [
    { key: 'ZH-VI', flag: FLAGS.ZHVI, label: 'Song ngữ Trung–Việt (PDF biên soạn mới &amp; Guide tra cứu)' },
    { key: 'VI', flag: FLAGS.VN, label: 'Tiếng Việt (Sổ tay 136 CT, Lý thuyết, Chữa tay &amp; Bộ 8 đề VI)' },
    { key: 'ZH', flag: FLAGS.CN, label: 'Tiếng Trung (Từ vựng Tổng hợp Pinyin, Chế bản sạch zh-Hans &amp; Đề ZH)' },
    { key: 'EN', flag: FLAGS.GB, label: 'Tiếng Anh (Bài giảng, Bài luyện &amp; Kho đề EN)' },
    { key: 'IMG', flag: ICO.image, label: 'Hình ảnh Bảng công thức' }
  ];
  let html = '';
  for (const b of buckets) {
    if (routeMode === 'vi_zh' && b.key === 'EN') continue;
    const list = DATA.records.filter(r => r.lang === b.key && matchFile(r));
    if (list.length === 0) continue;
    html += \`<div class="table-card"><h3 style="display:flex;align-items:center;gap:8px;">\${b.flag} <span>\${b.label} — \${list.length} file</span></h3><div class="file-list">\${list.map(f => fileRowHtml(f, '', true)).join('')}</div></div>\`;
  }
  return html || '<div class="empty">Không có tài liệu nào khớp bộ lọc.</div>';
}

// Vocab Typing + Flashcard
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
  statEl.textContent = res === 'ok' ? 'ĐÚNG' : res === 'bad' ? 'SAI' : '—';
}
function onVocabKeyDown(e, pos, field) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const next = document.querySelector(\`input.v-input[data-field="\${field}"][data-row-pos="\${pos + 1}"]\`);
  if (next) { next.focus(); next.select(); }
}
function togglePinyinCell(idx) {
  if (revealedPinyin.has(idx)) revealedPinyin.delete(idx); else revealedPinyin.add(idx);
  const cell = document.getElementById(\`py-cell-\${idx}\`);
  if (!cell) return;
  const shown = revealedPinyin.has(idx);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="togglePinyinCell(\${idx})" title="Bấm để ẩn">\${DATA.vocab[idx].pinyin} \${ICO.eyeOff}</span>\`
    : \`<button class="reveal-btn" type="button" onclick="togglePinyinCell(\${idx})">\${ICO.eye} Xem Pinyin</button>\`;
}
function toggleMeaningCell(idx) {
  if (revealedMeaning.has(idx)) revealedMeaning.delete(idx); else revealedMeaning.add(idx);
  const cell = document.getElementById(\`vi-cell-\${idx}\`);
  if (!cell) return;
  const shown = revealedMeaning.has(idx);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="toggleMeaningCell(\${idx})" title="Bấm để ẩn">\${DATA.vocab[idx].vi} \${ICO.eyeOff}</span>\`
    : \`<button class="reveal-btn" type="button" onclick="toggleMeaningCell(\${idx})">\${ICO.eye} Xem nghĩa</button>\`;
}
function toggleAllPinyin() { allPinyinShown = !allPinyinShown; if (allPinyinShown) DATA.vocab.forEach((_, i) => revealedPinyin.add(i)); else revealedPinyin.clear(); render(); }
function toggleAllMeaning() { allMeaningShown = !allMeaningShown; if (allMeaningShown) DATA.vocab.forEach((_, i) => revealedMeaning.add(i)); else revealedMeaning.clear(); render(); }
function toggleHideHanzi() { hideHanzi = !hideHanzi; render(); }
function toggleStar(idx) {
  if (starredSet.has(idx)) starredSet.delete(idx); else starredSet.add(idx);
  try { localStorage.setItem(STORAGE_STARS, JSON.stringify([...starredSet])); } catch {}
  render();
}
function saveFcMastered() { try { localStorage.setItem(STORAGE_FC, JSON.stringify([...fcMastered])); } catch {} }
function markFc(idx, ok, totalLen) {
  if (ok) fcMastered.add(idx); else fcMastered.delete(idx);
  saveFcMastered();
  if (fcPos < totalLen - 1) fcPos++;
  fcFlipped = false;
  render();
}
function shuffleFc(rows) {
  const arr = rows.map(r => r.i);
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  fcShuffledIndices = arr;
  fcPos = 0; fcFlipped = false;
  render();
}

function getFilteredVocabRows() {
  const q = query.toLowerCase();
  const base = DATA.vocab.map((v, i) => ({ v, i })).filter(({ v, i }) => {
    if (onlyStarred && !starredSet.has(i)) return false;
    if (onlyUnmastered && fcMastered.has(i)) return false;
    if (vocabDayNum > 0 && (!Array.isArray(v.days) || !v.days.includes(vocabDayNum))) return false;
    if (vocabGroup !== 'ALL' && v.day !== vocabGroup) return false;
    if (!q) return true;
    return [v.zh, v.vi, v.en, v.day, v.pinyin].some(x => (x || '').toLowerCase().includes(q));
  });
  if (vocabMode === 'flashcard' && fcShuffledIndices) {
    const allowed = new Set(base.map(r => r.i));
    const ordered = fcShuffledIndices.filter(i => allowed.has(i)).map(i => ({ v: DATA.vocab[i], i }));
    const missing = base.filter(r => !fcShuffledIndices.includes(r.i));
    return [...ordered, ...missing];
  }
  return base;
}

function renderVocab() {
  const groups = ['ALL', ...new Set(DATA.vocab.map(v => v.day))];
  const rows = getFilteredVocabRows();
  if (fcPos >= rows.length) fcPos = Math.max(0, rows.length - 1);

  let html = \`
    <div class="table-card">
      <div class="vocab-controls">
        <div class="utility-group">
          <div class="route-switch">
            <button class="route-btn \${vocabMode==='table'?'active':''}" type="button" onclick="vocabMode='table';render()">\${ICO.keyboard} Gõ Bảng (Excel)</button>
            <button class="route-btn \${vocabMode==='flashcard'?'active':''}" type="button" onclick="vocabMode='flashcard';fcPos=0;fcFlipped=false;render()">\${ICO.cards} Flashcard Lật Thẻ</button>
          </div>
          <select class="select" onchange="vocabDayNum=Number(this.value);fcPos=0;fcFlipped=false;fcShuffledIndices=null;render()" aria-label="Lọc theo Ngày học">
            <option value="0" \${vocabDayNum===0?'selected':''}>Theo Ngày: Tất cả 21 ngày</option>
            \${DATA.days.map(d => \`<option value="\${d.day}" \${vocabDayNum===d.day?'selected':''}>Ngày \${String(d.day).padStart(2,'0')} (\${(d.vocabIndices||[]).length} từ)</option>\`).join('')}
          </select>
          <select class="select" onchange="vocabGroup=this.value;fcPos=0;fcFlipped=false;fcShuffledIndices=null;render()" aria-label="Lọc theo Chuyên đề">
            \${groups.map(g => \`<option value="\${g}" \${vocabGroup===g?'selected':''}>\${g==='ALL'?'Chuyên đề: Tất cả ('+DATA.vocab.length+')':g}</option>\`).join('')}
          </select>
          <button class="btn \${onlyStarred?'active':''}" type="button" onclick="onlyStarred=!onlyStarred;fcPos=0;render()">\${ICO.starOn} Từ khó (\${starredSet.size})</button>
          <button class="btn \${onlyUnmastered?'active':''}" type="button" onclick="onlyUnmastered=!onlyUnmastered;fcPos=0;render()">Chưa thuộc (\${DATA.vocab.length - fcMastered.size})</button>
        </div>
        <div class="utility-group">
          <a class="link-pill" href="./01_Tu_vung_Toan_CSCA_Tong_hop.html" onclick="return openModal(this.href, 'Tổng hợp \${DATA.stats.vocabCount} Từ vựng')">\${ICO.book} Bản Tổng hợp</a>
          <a class="link-pill primary" href="./00_Tu_vung_Toan_CSCA.xlsx" target="_blank">\${ICO.download} Excel (.xlsx)</a>
        </div>
      </div>\`;

  if (vocabMode === 'flashcard') {
    const masteredInFilter = rows.filter(r => fcMastered.has(r.i)).length;
    if (rows.length === 0) {
      html += '<div class="empty">Không còn thẻ nào khớp bộ lọc hiện tại. Hãy bỏ bớt bộ lọc để ôn tiếp.</div></div>';
      return html;
    }
    const cur = rows[fcPos];
    const isMast = fcMastered.has(cur.i);
    const isStar = starredSet.has(cur.i);
    const daysTxt = Array.isArray(cur.v.days) ? cur.v.days.map(n => 'N' + String(n).padStart(2,'0')).join(', ') : '';
    const frontHtml = fcReverse
      ? \`<div class="fc-sub">\${cur.v.vi}</div><div class="fc-hint">\${cur.v.en}</div>\`
      : \`<div class="fc-main zh">\${cur.v.zh}</div><div class="fc-hint">\${cur.v.day}</div>\`;
    const backHtml = fcReverse
      ? \`<div class="fc-main zh">\${cur.v.zh}</div><div class="fc-py">\${cur.v.pinyin}</div><div class="fc-hint">\${cur.v.vi} &middot; \${daysTxt}</div>\`
      : \`<div class="fc-py">\${cur.v.pinyin}</div><div class="fc-sub">\${cur.v.vi}</div><div class="fc-hint">\${cur.v.en} &middot; Xuất hiện: \${daysTxt}</div>\`;

    html += \`
      <div class="fc-shell">
        <div class="fc-meta-bar">
          <span>Thẻ <strong>\${fcPos + 1} / \${rows.length}</strong> &middot; Đã thuộc: <strong>\${masteredInFilter}/\${rows.length}</strong></span>
          <div class="utility-group">
            <button class="btn" type="button" onclick="fcReverse=!fcReverse;fcFlipped=false;render()">\${ICO.repeat} Đảo chiều: \${fcReverse ? 'VI → ZH' : 'ZH → VI'}</button>
            <button class="btn" type="button" onclick="shuffleFc(getFilteredVocabRows())">Trộn thẻ</button>
          </div>
        </div>
        <div class="fc-card \${fcFlipped ? 'flipped' : ''}" id="fc-card" onclick="fcFlipped=!fcFlipped;render()" tabindex="0">
          <div class="badges">
            <span class="badge">\${isMast ? 'Đã thuộc' : 'Đang ôn'}</span>
            \${isStar ? '<span class="badge prio">Từ khó ★</span>' : ''}
          </div>
          \${fcFlipped ? backHtml : frontHtml}
          <div class="fc-hint" style="margin-top:8px;">Bấm vào thẻ hoặc nhấn <strong>Space</strong> để lật &middot; Phím <strong>&larr; / &rarr;</strong> để chuyển thẻ</div>
        </div>
        <div class="fc-actions">
          <button class="btn" type="button" onclick="if(fcPos>0){fcPos--;fcFlipped=false;render();}">&larr; Thẻ trước</button>
          <button class="btn" type="button" onclick="markFc(\${cur.i}, false, \${rows.length})">Cần ôn lại</button>
          <button class="btn" type="button" onclick="toggleStar(\${cur.i})">\${isStar ? ICO.starOn : ICO.starOff} Đánh dấu</button>
          <button class="btn primary" type="button" onclick="markFc(\${cur.i}, true, \${rows.length})">\${ICO.check} Đã thuộc</button>
          <button class="btn" type="button" onclick="if(fcPos<\${rows.length - 1}){fcPos++;fcFlipped=false;render();}">Thẻ sau &rarr;</button>
        </div>
      </div></div>\`;
    return html;
  }

  // Typing Table Mode
  html += \`
    <div class="vocab-controls" style="margin-bottom:8px;">
      <div class="utility-group">
        <button class="btn" type="button" onclick="toggleHideHanzi()">\${hideHanzi ? ICO.eye + ' Hiện chữ Hán' : ICO.eyeOff + ' Ẩn chữ Hán'}</button>
        <button class="btn" type="button" onclick="toggleAllMeaning()">\${allMeaningShown ? ICO.eyeOff + ' Ẩn tất cả Nghĩa' : ICO.eye + ' Hiện tất cả Nghĩa'}</button>
        <button class="btn" type="button" onclick="toggleAllPinyin()">\${allPinyinShown ? ICO.eyeOff + ' Ẩn tất cả Pinyin' : ICO.eye + ' Hiện tất cả Pinyin'}</button>
      </div>
      <span class="file-meta">Đang hiển thị <strong>\${rows.length}</strong> / \${DATA.vocab.length} từ &middot; Gõ xong nhấn <strong>Enter</strong> để nhảy hàng.</span>
    </div>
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
        <td><button id="star-\${i}" class="star-btn" type="button" onclick="toggleStar(\${i})" title="Đánh dấu từ khó">\${isStar ? ICO.starOn : ICO.starOff}</button></td>
        <td>\${i+1}</td>
        <td><span class="badge">\${v.day}</span></td>
        <td style="font-size:1.08rem;font-weight:700;" class="zh \${hideHanzi?'hanzi-hidden':''}">\${v.zh}</td>
        <td><input class="v-input" data-field="zh" data-row-pos="\${pos}" value="\${valZh.replace(/"/g,'&quot;')}" oninput="onVocabInput(\${i},'zh',this)" onkeydown="onVocabKeyDown(event,\${pos},'zh')" placeholder="Gõ chữ Hán..."></td>
        <td><span id="vs-zh-\${i}" class="v-stat \${rZh}">\${rZh==='ok'?'ĐÚNG':rZh==='bad'?'SAI':'—'}</span></td>
        <td><input class="v-input" data-field="vi" data-row-pos="\${pos}" value="\${valVi.replace(/"/g,'&quot;')}" oninput="onVocabInput(\${i},'vi',this)" onkeydown="onVocabKeyDown(event,\${pos},'vi')" placeholder="Gõ nghĩa Việt..."></td>
        <td><span id="vs-vi-\${i}" class="v-stat \${rVi}">\${rVi==='ok'?'ĐÚNG':rVi==='bad'?'SAI':'—'}</span></td>
        <td id="vi-cell-\${i}">\${showVi ? \`<span class="reveal-text" onclick="toggleMeaningCell(\${i})">\${v.vi} \${ICO.eyeOff}</span>\` : \`<button class="reveal-btn" type="button" onclick="toggleMeaningCell(\${i})">\${ICO.eye} Xem nghĩa</button>\`}</td>
        <td id="py-cell-\${i}">\${showPy ? \`<span class="reveal-text" onclick="togglePinyinCell(\${i})">\${v.pinyin} \${ICO.eyeOff}</span>\` : \`<button class="reveal-btn" type="button" onclick="togglePinyinCell(\${i})">\${ICO.eye} Xem Pinyin</button>\`}</td>
        <td><span class="file-meta">\${v.en}</span></td>
      </tr>\`;
  });
  html += '</tbody></table></div></div>';
  return html;
}

function togglePatternPinyin(id) {
  if (revealedPatternPinyin.has(id)) revealedPatternPinyin.delete(id); else revealedPatternPinyin.add(id);
  const cell = document.getElementById(\`pat-py-\${id}\`);
  const pat = DATA.patterns.find(p => p.id === id);
  if (!cell || !pat) return;
  const shown = revealedPatternPinyin.has(id);
  cell.innerHTML = shown
    ? \`<span class="reveal-text" onclick="togglePatternPinyin(\${id})">\${pat.pinyin} \${ICO.eyeOff}</span>\`
    : \`<button class="reveal-btn" type="button" onclick="togglePatternPinyin(\${id})">\${ICO.eye} Xem</button>\`;
}

function renderPatterns() {
  const q = query.toLowerCase();
  const patRows = DATA.patterns.filter(p => !q || [p.zh, p.pinyin, p.vi, p.category, p.trap].some(x => (x || '').toLowerCase().includes(q)));
  return \`
    <div class="table-card">
      <div class="vocab-controls">
        <h3 style="margin:0;">50 Mẫu Câu &amp; Bẫy Đề Thi Tiếng Trung (\${patRows.length}/\${DATA.patterns.length} mẫu)</h3>
        <a class="link-pill primary" href="./00_50_Mau_cau_va_Bay_de_thi_ZH.html" onclick="return openModal(this.href, '50 Mẫu câu &amp; Bẫy đề Tiếng Trung')">\${ICO.book} Mở bản in đầy đủ</a>
      </div>
      <div style="overflow-x:auto">
      <table class="sym-table">
        <thead><tr><th>#</th><th>Nhóm</th><th>Mẫu câu ZH</th><th>Pinyin</th><th>Nghĩa Việt</th><th>Bẫy &amp; Ví dụ minh họa</th></tr></thead>
        <tbody>
          \${patRows.map(p => {
            const showP = revealedPatternPinyin.has(p.id);
            return \`
              <tr>
                <td><strong>\${p.id}</strong></td>
                <td><span class="badge">\${p.category}</span></td>
                <td class="zh" style="font-weight:700;">\${p.zhHtml}</td>
                <td id="pat-py-\${p.id}">\${showP ? \`<span class="reveal-text" onclick="togglePatternPinyin(\${p.id})">\${p.pinyin} \${ICO.eyeOff}</span>\` : \`<button class="reveal-btn" type="button" onclick="togglePatternPinyin(\${p.id})">\${ICO.eye} Xem</button>\`}</td>
                <td>\${p.viHtml}</td>
                <td><div>\${p.trapHtml}</div><div style="margin-top:4px;font-size:0.82rem;color:var(--text-muted);">VD: \${p.exampleZhHtml} <em>(\${p.exampleViHtml})</em></div></td>
              </tr>\`;
          }).join('')}
        </tbody>
      </table></div>
    </div>\`;
}

// Mistake Notebook & CBT Score History
function removeMistake(mKey) { delete mistakeBank[mKey]; saveMistakes(); updateMistakeBadge(); render(); }
function clearAllMistakes() { mistakeBank = {}; saveMistakes(); updateMistakeBadge(); render(); }
function clearAllScores() { scoreBank = {}; try { localStorage.removeItem(STORAGE_SCORES); } catch {} updateScoreKpiBadge(); render(); }

function renderScoreSummaryCard() {
  const rows = Object.values(scoreBank || {});
  if (!rows.length) return '';
  const avg = Math.round(rows.reduce((s, r) => s + (r.bestScore100 || r.score100 || 0), 0) / rows.length);
  return \`
    <div class="table-card">
      <div class="vocab-controls">
        <div>
          <h3 style="margin:0;">Lịch sử điểm CBT &amp; Tiến độ KPI 75+ (\${rows.length} bài thi — TB \${avg}/100)</h3>
          <span class="file-meta">Tự động lưu điểm cao nhất mỗi khi bạn nộp bài trên phòng thi CBT toàn màn hình.</span>
        </div>
        <button class="btn" type="button" onclick="clearAllScores()">Xóa lịch sử điểm</button>
      </div>
      <div style="overflow-x:auto;">
        <table class="sym-table">
          <thead><tr><th>Bài thi</th><th>Ngày</th><th>Số câu đúng</th><th>Điểm quy đổi /100</th><th>Trạng thái 75+</th></tr></thead>
          <tbody>
            \${rows.sort((a,b) => (a.day||99) - (b.day||99)).map(r => \`
              <tr>
                <td><strong>\${r.title || r.id}</strong></td>
                <td>\${r.day ? 'Ngày ' + String(r.day).padStart(2,'0') : '-'}</td>
                <td>\${r.correct}/\${r.total}</td>
                <td><strong style="color:var(--accent-primary);">\${r.bestScore100}/100</strong></td>
                <td><span class="badge \${r.bestScore100 >= 75 ? 'VI' : 'ZH'}">\${r.bestScore100 >= 75 ? 'Đạt 75+ ✓' : 'Cần ôn thêm'}</span></td>
              </tr>\`).join('')}
          </tbody>
        </table>
      </div>
    </div>\`;
}

function renderMistakes() {
  const items = Object.entries(mistakeBank);
  const scoreCard = renderScoreSummaryCard();
  if (items.length === 0) {
    return scoreCard + '<div class="empty">Sổ Lỗi Sai đang trống. Khi bạn làm bài CBT trên máy hoặc Checkpoint mà chọn sai / cắm cờ, câu hỏi sẽ tự lưu về đây kèm Hướng dẫn giải để ôn lại.</div>';
  }
  return scoreCard + \`
    <div class="table-card">
      <div class="vocab-controls">
        <div>
          <h3 style="margin:0;">Sổ Lỗi Sai Tự Động (\${items.length} câu cần khắc phục)</h3>
          <span class="file-meta">Tự động gom khi bạn làm sai hoặc cắm cờ trong các bài thi CBT.</span>
        </div>
        <div class="utility-group">
          <a class="btn primary" href="\${mistakeCbtUrl()}" target="_blank" rel="noopener" style="text-decoration:none;">\${ICO.play} Làm lại \${items.length} câu này (CBT Tab mới) \${ICO.external}</a>
          <button class="btn" type="button" onclick="clearAllMistakes()">Xóa toàn bộ sổ lỗi</button>
        </div>
      </div>
      <div style="display:grid;gap:10px;min-width:0;">
        \${items.map(([k, m]) => \`
          <div class="cbt-qcard is-bad">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;min-width:0;">
              <div class="badges" style="min-width:0;max-width:100%;">
                <span class="badge step">Ngày \${String(m.day || 0).padStart(2,'0')}</span>
                <span class="badge" style="white-space:normal;overflow-wrap:anywhere;">\${m.setTitle} · Câu \${m.qNum}</span>
                \${m.userAns ? \`<span class="badge ZH">Bạn chọn: \${m.userAns}</span>\` : ''}
                \${m.answer ? \`<span class="badge VI">Đáp án đúng: \${m.answer}</span>\` : ''}
              </div>
              <button class="link-pill" type="button" onclick="removeMistake('\${k.replace(/'/g,"\\'")}')">\${ICO.check} Đã hiểu · Gỡ câu này</button>
            </div>
            <div style="overflow-x:auto;max-width:100%;">\${m.stemHtml}</div>
            \${m.explainHtml ? \`<div class="cbt-exp-box">\${m.explainHtml}</div>\` : ''}
          </div>\`).join('')}
      </div>
    </div>\`;
}

function render() {
  updateProgress();
  updateRouteButtons();
  updateMistakeBadge();
  updateScoreKpiBadge();
  const visibleCount = routeMode === 'vi_zh' ? DATA.records.filter(r => r.lang !== 'EN').length : DATA.records.length;
  document.getElementById('stat-files').textContent = \`\${visibleCount} tài liệu\`;
  document.getElementById('lang-filters').style.display = (currentView === 'vocab' || currentView === 'patterns' || currentView === 'mistakes') ? 'none' : 'flex';
  const el = document.getElementById('content');
  if (currentView === 'days') el.innerHTML = renderDaysWorkspace();
  else if (currentView === 'vocab') el.innerHTML = renderVocab();
  else if (currentView === 'patterns') el.innerHTML = renderPatterns();
  else if (currentView === 'mistakes') el.innerHTML = renderMistakes();
  else if (currentView === 'topics') el.innerHTML = renderTopics();
  else el.innerHTML = renderLangs();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (currentView === 'vocab' && vocabMode === 'flashcard' && !document.querySelector('.modal-backdrop.open')) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
    if (e.code === 'Space') { e.preventDefault(); fcFlipped = !fcFlipped; render(); }
    else if (e.key === 'ArrowRight') { const rows = getFilteredVocabRows(); if (fcPos < rows.length - 1) { fcPos++; fcFlipped = false; render(); } }
    else if (e.key === 'ArrowLeft') { if (fcPos > 0) { fcPos--; fcFlipped = false; render(); } }
  }
});

document.querySelectorAll('[data-view]').forEach(btn => {
  btn.classList.toggle('active', btn.dataset.view === currentView);
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentView = btn.dataset.view;
    syncUrlState();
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
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_MISTAKES || e.key === STORAGE_SCORES) {
    loadUserBanks();
    render();
  }
});
document.getElementById('search').addEventListener('input', (e) => { query = e.target.value.trim(); render(); });
updateTimerUi();
syncUrlState();
render();
</script>
</body>
</html>`;
}
