/**
 * Generates static full-screen CBT exam pages under <outRoot>/thi-cbt/<slug>/index.html
 * plus <outRoot>/thi-cbt/so-loi-sai/index.html and shared <outRoot>/assets/cbt_formulas.js.
 */
import fs from 'node:fs';
import path from 'node:path';
import { escapeHtml } from './render_html.mjs';
import { HANDBOOK_FORMULAS } from './handbook_index.mjs';
import { ICONS, clientIconsMap } from './icons.mjs';

function relFromExam(relPath) {
  if (!relPath) return '';
  if (/^https?:\/\//i.test(relPath)) return relPath;
  return '../../' + encodeURI(relPath.replace(/^\/+/, ''));
}

function buildExamShellHtml({
  pageTitle,
  badgeText,
  dataScriptTag,
  setLoaderExpr,
  backHref,
  backLabel,
  pdfHref,
  solHref,
  isMistakeRunner = false,
}) {
  const clientIcons = clientIconsMap();
  return `<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(pageTitle)} — Phòng Thi CBT CSCA 75+</title>
<link rel="stylesheet" href="../../assets/tokens.css">
<link rel="stylesheet" href="../../assets/katex/katex.min.css">
<script>
(function(){
  try {
    var t = localStorage.getItem('csca_theme_v1') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
</script>
<style>
  html, body { height: 100%; }
  .exam-shell { min-height: 100vh; display: flex; flex-direction: column; width: 100%; }
  .exam-bar {
    position: sticky; top: 0; z-index: 40;
    background: var(--bg-surface); border-bottom: 1px solid var(--border-subtle);
    padding: 10px 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    box-shadow: var(--card-shadow);
  }
  .exam-title-grp { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
  .exam-title { font-weight: 800; font-size: 0.98rem; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .exam-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .pill-btn, a.pill-btn {
    display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 9px;
    border: 1px solid var(--border-subtle); background: var(--bg-surface-subtle);
    color: var(--text-primary); text-decoration: none; font-weight: 700; font-size: 0.82rem; cursor: pointer;
    white-space: nowrap;
  }
  .pill-btn:hover { border-color: var(--accent-primary); color: var(--accent-primary); }
  .pill-btn.primary { background: var(--accent-primary); border-color: var(--accent-primary); color: #fff; }
  .pill-btn.primary:hover { background: var(--accent-primary-hover); color: #fff; }
  .pill-btn.sol { background: var(--status-ok-bg); color: var(--status-ok-fg); border-color: var(--kpi-border); }
  .pill-btn.active { background: var(--accent-soft); color: var(--accent-fg); border-color: var(--accent-primary); }
  .badge { font-size: 0.74rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--border-subtle); display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
  .badge.step { background: var(--accent-primary); color: #fff; border-color: transparent; }
  .badge.ok { background: var(--status-ok-bg); color: var(--status-ok-fg); border-color: var(--kpi-border); }
  .badge.bad { background: var(--status-bad-bg); color: var(--status-bad-fg); border-color: var(--p-rose-600); }
  .badge.warn { background: var(--status-warn-bg); color: var(--status-warn-fg); border-color: transparent; }

  .timer-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 9px; background: var(--bg-surface-subtle); border: 1px solid var(--border-subtle); font-weight: 800; font-family: var(--p-font-mono); font-size: 0.94rem; }
  .timer-pill.warn { color: var(--status-warn-fg); border-color: var(--status-warn-fg); }
  .timer-pill.danger { color: var(--status-bad-fg); border-color: var(--p-rose-600); animation: pulse 1s infinite; }
  @keyframes pulse { 50% { opacity: 0.7; } }

  .exam-main {
    flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 18px;
    padding: 18px 22px 48px; align-items: start; max-width: 1680px; width: 100%; margin: 0 auto;
  }
  .q-stage { display: grid; gap: 14px; min-width: 0; }
  .palette-aside {
    position: sticky; top: 72px; background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: 14px; padding: 14px; box-shadow: var(--card-shadow); display: grid; gap: 12px;
  }
  .q-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
  .q-pill {
    border: 1px solid var(--border-subtle); background: var(--bg-surface-subtle); color: var(--text-primary);
    border-radius: 8px; padding: 7px 0; font-weight: 700; font-size: 0.8rem; cursor: pointer; position: relative;
  }
  .q-pill.cur { outline: 2px solid var(--accent-primary); outline-offset: 1px; }
  .q-pill.ans { background: var(--accent-soft); border-color: var(--accent-primary); color: var(--accent-fg); }
  .q-pill.ok { background: var(--status-ok-bg); border-color: var(--accent-primary); color: var(--status-ok-fg); }
  .q-pill.bad { background: var(--status-bad-bg); border-color: var(--p-rose-600); color: var(--status-bad-fg); }
  .q-pill.flagged::after { content: ''; position: absolute; top: 3px; right: 3px; width: 6px; height: 6px; border-radius: 99px; background: #f59e0b; }

  .q-card {
    background: var(--bg-surface); border: 1px solid var(--border-subtle);
    border-radius: 14px; padding: 18px 20px; box-shadow: var(--card-shadow); min-width: 0;
  }
  .q-card.is-ok { border-color: var(--accent-primary); }
  .q-card.is-bad { border-color: var(--p-rose-600); }
  .q-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
  .q-stem { font-size: 1.03rem; line-height: 1.65; color: var(--text-primary); max-width: 100%; overflow-x: auto; }
  .opts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; margin-top: 14px; }
  .opt-btn {
    text-align: left; border: 1.5px solid var(--border-subtle); background: var(--bg-surface-subtle);
    color: var(--text-primary); padding: 11px 14px; border-radius: 10px; cursor: pointer;
    font-size: 0.94rem; line-height: 1.5; display: flex; align-items: baseline; gap: 8px;
    max-width: 100%; overflow-x: auto;
  }
  .opt-btn:hover { border-color: var(--accent-primary); }
  .opt-btn.picked { background: var(--accent-soft); border-color: var(--accent-primary); font-weight: 700; }
  .opt-btn.right-key { background: var(--status-ok-bg); border-color: var(--accent-primary); color: var(--status-ok-fg); font-weight: 700; }
  .opt-btn.wrong-key { background: var(--status-bad-bg); border-color: var(--p-rose-600); color: var(--status-bad-fg); }

  .vocab-hint-wrap { margin-top: 10px; }
  .vocab-hint-chips {
    display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; padding: 10px;
    border-radius: 10px; background: var(--bg-surface-subtle); border: 1px dashed var(--border-strong);
  }
  .vocab-chip { font-size: 0.8rem; padding: 3px 8px; border-radius: 7px; background: var(--bg-surface); border: 1px solid var(--border-subtle); display: inline-flex; align-items: center; gap: 5px; }
  .vocab-chip code { color: var(--accent-primary); font-weight: 700; }

  .exp-box {
    margin-top: 12px; padding: 12px 15px; border-radius: 10px; background: var(--bg-surface-subtle);
    border-left: 4px solid var(--accent-primary); font-size: 0.9rem; color: var(--text-secondary);
    max-width: 100%; overflow-x: auto;
  }
  .exp-box ul, .exp-box ol { margin: 6px 0; padding-left: 20px; }
  .exp-box li { margin-bottom: 5px; }
  .formula-refs { margin-top: 10px; display: grid; gap: 6px; }
  .formula-ref-item { padding: 8px 11px; border-radius: 8px; background: var(--handbook-bg); border: 1px solid var(--handbook-border); font-size: 0.85rem; overflow-x: auto; }

  .score-banner {
    background: var(--hero-gradient); color: #fff; border-radius: 14px; padding: 16px 20px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  }
  .essay-inp { width: 100%; padding: 9px 12px; border-radius: 9px; border: 1px solid var(--border-strong); background: var(--input-bg); color: var(--text-primary); font-size: 0.92rem; }
  .focus-nav { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 16px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 12px; }
  .kbd { padding: 2px 6px; border-radius: 5px; border: 1px solid var(--border-strong); background: var(--bg-surface-subtle); font-family: var(--p-font-mono); font-size: 0.74rem; font-weight: 700; }

  @media (max-width: 960px) {
    .exam-main { grid-template-columns: 1fr; padding: 12px 10px 44px; }
    .palette-aside { position: static; order: -1; }
    .q-grid { grid-template-columns: repeat(8, minmax(0, 1fr)); }
  }
  @media (max-width: 540px) {
    .exam-bar { padding: 9px 10px; }
    .opts-grid { grid-template-columns: 1fr; }
    .q-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  }
</style>
</head>
<body>
<div class="exam-shell">
  <header class="exam-bar">
    <div class="exam-title-grp">
      <a class="pill-btn" href="${escapeHtml(backHref)}">${ICONS.home(14)} ${escapeHtml(backLabel)}</a>
      <span class="badge step">${escapeHtml(badgeText)}</span>
      <span class="exam-title" id="exam-title">${escapeHtml(pageTitle)}</span>
    </div>
    <div class="exam-actions">
      <span class="timer-pill" id="timer-pill">${ICONS.clock(15)} <span id="timer-clock">00:00</span></span>
      ${pdfHref ? `<a class="pill-btn" href="${escapeHtml(pdfHref)}" target="_blank" rel="noopener">${ICONS.filePdf(14)} Đề PDF</a>` : ''}
      ${solHref ? `<a class="pill-btn sol" href="${escapeHtml(solHref)}" target="_blank" rel="noopener">${ICONS.solution(14)} Hướng dẫn giải</a>` : ''}
      <button class="pill-btn" type="button" onclick="toggleTheme()">${ICONS.sunMoon(14)} Sáng/Tối</button>
      <button class="pill-btn primary" id="submit-btn" type="button" onclick="submitExam()">${ICONS.check(14)} Nộp bài &amp; Chấm</button>
    </div>
  </header>

  <main class="exam-main" id="exam-main">
    <div class="q-stage" id="q-stage"><div class="q-card">Đang tải đề thi...</div></div>
    <aside class="palette-aside" id="palette-aside"></aside>
  </main>
</div>

<script src="../../assets/cbt_formulas.js"></script>
${dataScriptTag}
<script>
const ICO = ${JSON.stringify(clientIcons)};
const STORAGE_THEME = 'csca_theme_v1';
const STORAGE_MISTAKES = 'csca_mistakes_v1';
const STORAGE_SCORES = 'csca_scores_v1';
const IS_MISTAKE_RUNNER = ${isMistakeRunner ? 'true' : 'false'};

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem(STORAGE_THEME, next); } catch (e) {}
}

let mistakeBank = {};
try { mistakeBank = JSON.parse(localStorage.getItem(STORAGE_MISTAKES) || '{}'); } catch (e) {}
function saveMistakes() { try { localStorage.setItem(STORAGE_MISTAKES, JSON.stringify(mistakeBank)); } catch (e) {} }

let scoreBank = {};
try { scoreBank = JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}'); } catch (e) {}
function saveScores() { try { localStorage.setItem(STORAGE_SCORES, JSON.stringify(scoreBank)); } catch (e) {} }

const examSet = (${setLoaderExpr});
const state = {
  curIdx: 0,
  viewAll: false,
  answers: {},
  flagged: new Set(),
  openHints: new Set(),
  selfGrade: {},
  submitted: false,
  onlyWrong: false,
  secLeft: (examSet && examSet.timeMin ? examSet.timeMin : 45) * 60,
  timerId: null
};

function fmtClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}
function updateClock() {
  const el = document.getElementById('timer-clock');
  const pill = document.getElementById('timer-pill');
  if (!el || !pill) return;
  el.textContent = fmtClock(state.secLeft);
  pill.className = 'timer-pill' + (state.secLeft <= 60 ? ' danger' : state.secLeft <= 300 ? ' warn' : '');
}
function startClock() {
  if (state.timerId) clearInterval(state.timerId);
  updateClock();
  state.timerId = setInterval(() => {
    if (state.submitted) return;
    if (state.secLeft > 0) {
      state.secLeft--;
      updateClock();
    } else {
      clearInterval(state.timerId);
    }
  }, 1000);
}

function getMistakeKey(q) { return (examSet ? examSet.id : 'ERR') + '_' + q.seq; }

function syncMistake(q, wrong) {
  const k = q._mKey || getMistakeKey(q);
  if (wrong || state.flagged.has(q.seq)) {
    mistakeBank[k] = {
      id: k,
      day: examSet.day || 0,
      setId: examSet.id,
      setTitle: examSet.title,
      qNum: q.qNum,
      stemHtml: q.stemHtml,
      options: q.options || [],
      answer: q.answer || '',
      userAns: state.answers[q.seq] || '',
      explainHtml: q.explainHtml || '',
      formulaIds: q.formulaIds || []
    };
  }
  saveMistakes();
}

function pickAns(seq, key) {
  if (state.submitted) return;
  state.answers[seq] = key;
  renderAll();
}
function toggleFlag(seq) {
  if (state.flagged.has(seq)) state.flagged.delete(seq);
  else state.flagged.add(seq);
  if (state.submitted) {
    const q = examSet.questions.find(x => x.seq === seq);
    if (q) syncMistake(q, false);
  }
  renderAll();
}
function toggleHint(seq) {
  if (state.openHints.has(seq)) state.openHints.delete(seq);
  else state.openHints.add(seq);
  renderAll();
}
function toggleViewAll() { state.viewAll = !state.viewAll; renderAll(); }
function goIdx(idx) {
  if (!examSet || !examSet.questions.length) return;
  state.curIdx = Math.max(0, Math.min(examSet.questions.length - 1, idx));
  renderAll();
  if (state.viewAll) {
    const el = document.getElementById('qcard-' + examSet.questions[state.curIdx].seq);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
function setEssayGrade(seq, ok) {
  state.selfGrade[seq] = ok;
  const q = examSet.questions.find(x => x.seq === seq);
  if (q) syncMistake(q, !ok);
  renderAll();
}

function computeStats() {
  const qs = examSet.questions;
  let gradable = 0, correct = 0;
  for (const q of qs) {
    const picked = state.answers[q.seq];
    if (q.type === 'mcq' && q.answer) {
      gradable++;
      if (picked === q.answer) correct++;
    } else if (state.selfGrade[q.seq] !== undefined) {
      gradable++;
      if (state.selfGrade[q.seq]) correct++;
    }
  }
  const score100 = gradable > 0 ? Math.round((correct / gradable) * 100) : 0;
  return { gradable, correct, score100, passed75: gradable > 0 && score100 >= 75 };
}

function submitExam() {
  if (!examSet || !examSet.questions.length) return;
  state.submitted = true;
  state.viewAll = true;
  if (state.timerId) clearInterval(state.timerId);
  for (const q of examSet.questions) {
    const picked = state.answers[q.seq];
    if (q.type === 'mcq' && q.answer) {
      if (picked !== q.answer || state.flagged.has(q.seq)) syncMistake(q, picked !== q.answer);
    } else if (state.flagged.has(q.seq)) {
      syncMistake(q, true);
    }
  }
  const st = computeStats();
  if (!IS_MISTAKE_RUNNER && st.gradable > 0) {
    const prev = scoreBank[examSet.id];
    const best = prev ? Math.max(prev.bestScore100 || 0, st.score100) : st.score100;
    scoreBank[examSet.id] = {
      id: examSet.id,
      slug: examSet.slug || '',
      title: examSet.title,
      day: examSet.day || 0,
      correct: st.correct,
      total: st.gradable,
      score100: st.score100,
      bestScore100: best,
      passed75: best >= 75,
      updatedAt: new Date().toISOString().slice(0, 16)
    };
    saveScores();
  }
  const subBtn = document.getElementById('submit-btn');
  if (subBtn) { subBtn.textContent = 'Đã chấm điểm'; subBtn.disabled = true; }
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function restartExam() {
  state.submitted = false;
  state.answers = {};
  state.selfGrade = {};
  state.flagged.clear();
  state.onlyWrong = false;
  state.viewAll = false;
  state.curIdx = 0;
  state.secLeft = (examSet && examSet.timeMin ? examSet.timeMin : 45) * 60;
  const subBtn = document.getElementById('submit-btn');
  if (subBtn) { subBtn.innerHTML = ICO.check + ' Nộp bài &amp; Chấm'; subBtn.disabled = false; }
  startClock();
  renderAll();
}

function renderQuestionCard(q, idx) {
  const picked = state.answers[q.seq] || '';
  const hasKey = q.type === 'mcq' && q.answer;
  const isRight = state.submitted && ((hasKey && picked === q.answer) || state.selfGrade[q.seq] === true);
  const isWrong = state.submitted && ((hasKey && picked !== q.answer) || state.selfGrade[q.seq] === false);
  const hintOpen = state.openHints.has(q.seq);
  const hints = q.vocabHints || [];
  const fMap = window.CSCA_FORMULAS || {};
  const fItems = (q.formulaIds || []).map(id => fMap[id]).filter(Boolean);

  return \`
    <article class="q-card \${isRight ? 'is-ok' : isWrong ? 'is-bad' : ''}" id="qcard-\${q.seq}">
      <div class="q-head">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge step">Câu \${q.qNum} / \${examSet.questions.length}</span>
          \${q.section ? \`<span class="badge">\${q.section}</span>\` : ''}
          \${state.submitted && hasKey ? (isRight ? '<span class="badge ok">Đúng ✓</span>' : \`<span class="badge bad">Sai · Đáp án đúng: \${q.answer}</span>\`) : ''}
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          \${hints.length ? \`<button class="pill-btn \${hintOpen?'active':''}" type="button" onclick="toggleHint(\${q.seq})">\${hintOpen ? ICO.eyeOff : ICO.eye} Soi từ khóa ZH + Pinyin (\${hints.length})</button>\` : ''}
          <button class="pill-btn \${state.flagged.has(q.seq)?'warn':''}" type="button" onclick="toggleFlag(\${q.seq})">\${ICO.flag} \${state.flagged.has(q.seq)?'Đã cắm cờ':'Cắm cờ'}</button>
        </div>
      </div>

      \${hintOpen && hints.length ? \`
        <div class="vocab-hint-chips">
          \${hints.map(h => \`<span class="vocab-chip"><strong>\${h.zh}</strong> <code>\${h.py}</code> <span>\${h.vi}</span></span>\`).join('')}
        </div>\` : ''}

      <div class="q-stem">\${q.stemHtml}</div>

      \${q.options && q.options.length ? \`
        <div class="opts-grid">
          \${q.options.map(opt => {
            let cls = 'opt-btn';
            if (state.submitted && hasKey) {
              if (opt.key === q.answer) cls += ' right-key';
              else if (opt.key === picked) cls += ' wrong-key';
            } else if (opt.key === picked) {
              cls += ' picked';
            }
            return \`<button class="\${cls}" type="button" onclick="pickAns(\${q.seq}, '\${opt.key}')"><strong>\${opt.key}.</strong> <span>\${opt.html}</span></button>\`;
          }).join('')}
        </div>\` : \`
        <div style="margin-top:12px;">
          <input class="essay-inp" placeholder="Ghi nháp đáp số tự luận của bạn..." value="\${picked.replace(/"/g,'&quot;')}" oninput="state.answers[\${q.seq}]=this.value">
          \${state.submitted ? \`
            <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap;">
              <span style="font-size:0.84rem;color:var(--text-muted);">Tự đối chiếu Hướng dẫn giải bên dưới:</span>
              <button class="pill-btn \${state.selfGrade[q.seq]===true?'primary':''}" type="button" onclick="setEssayGrade(\${q.seq}, true)">\${ICO.check} Tự chấm Đúng</button>
              <button class="pill-btn \${state.selfGrade[q.seq]===false?'bad':''}" type="button" onclick="setEssayGrade(\${q.seq}, false)">Sai (Lưu Sổ Lỗi Sai)</button>
            </div>\` : ''}
        </div>\`}

      \${state.submitted && q.explainHtml ? \`
        <div class="exp-box">
          <div style="font-weight:800;color:var(--accent-fg);margin-bottom:4px;">Hướng dẫn giải chi tiết:</div>
          \${q.explainHtml}
          \${fItems.length ? \`
            <div class="formula-refs">
              \${fItems.map(fm => \`<div class="formula-ref-item">\${fm.fullHtml}</div>\`).join('')}
            </div>\` : ''}
        </div>\` : ''}
    </article>\`;
}

function renderAll() {
  const stage = document.getElementById('q-stage');
  const aside = document.getElementById('palette-aside');
  if (!examSet || !examSet.questions || examSet.questions.length === 0) {
    stage.innerHTML = '<div class="q-card"><h3>Chưa có câu hỏi</h3><p>Hãy làm bài CBT và chọn sai hoặc cắm cờ câu hỏi để đưa vào Sổ Lỗi Sai trước nhé.</p><a class="pill-btn primary" href="../../index.html">Quay về Workspace</a></div>';
    aside.innerHTML = '';
    return;
  }

  const qs = examSet.questions;
  const answeredCount = qs.filter(q => state.answers[q.seq]).length;
  const st = computeStats();

  // Score Summary Banner (after submit)
  let topBanner = '';
  if (state.submitted) {
    topBanner = \`
      <div class="score-banner">
        <div>
          <div style="font-size:1.35rem;font-weight:800;">Kết quả: \${st.correct} / \${st.gradable} câu (\${st.score100}/100 điểm quy đổi)</div>
          <div style="font-size:0.86rem;opacity:0.94;">\${st.passed75 ? 'ĐẠT NGƯỠNG KPI 75+ MỤC TIÊU!' : 'Chưa đạt 75+ — Hãy lọc Chỉ câu sai và rà lại Sổ Lỗi Sai.'}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pill-btn" type="button" onclick="state.onlyWrong=!state.onlyWrong;renderAll()">\${state.onlyWrong ? 'Hiện tất cả câu' : 'Chỉ xem câu sai & cắm cờ'}</button>
          <a class="pill-btn" href="${escapeHtml(backHref)}">Xem Sổ Lỗi Sai</a>
          <button class="pill-btn primary" type="button" onclick="restartExam()">\${ICO.repeat} Làm lại đề này</button>
        </div>
      </div>\`;
  }

  // Filter questions if post-submit Only Wrong mode
  const visibleEntries = qs.map((q, idx) => ({ q, idx })).filter(({ q }) => {
    if (!state.submitted || !state.onlyWrong) return true;
    const picked = state.answers[q.seq];
    const wrong = (q.type === 'mcq' && q.answer && picked !== q.answer) || state.selfGrade[q.seq] === false;
    return wrong || state.flagged.has(q.seq);
  });

  if (state.viewAll) {
    stage.innerHTML = topBanner + (visibleEntries.length
      ? visibleEntries.map(({ q, idx }) => renderQuestionCard(q, idx)).join('')
      : '<div class="q-card">Tuyệt vời! Bạn không có câu sai hay câu cắm cờ nào trong đề này.</div>');
  } else {
    const curQ = qs[state.curIdx] || qs[0];
    const focusNav = \`
      <div class="focus-nav">
        <button class="pill-btn" type="button" onclick="goIdx(\${state.curIdx - 1})" \${state.curIdx <= 0 ? 'disabled' : ''}>← Câu trước</button>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span style="font-size:0.84rem;color:var(--text-muted);">Đang xem <strong>\${state.curIdx + 1} / \${qs.length}</strong></span>
          <button class="pill-btn" type="button" onclick="toggleViewAll()">Hiện tất cả \${qs.length} câu</button>
        </div>
        \${state.curIdx < qs.length - 1
          ? \`<button class="pill-btn primary" type="button" onclick="goIdx(\${state.curIdx + 1})">Câu tiếp theo →</button>\`
          : \`<button class="pill-btn primary" type="button" onclick="submitExam()">\${ICO.check} Nộp bài &amp; Chấm</button>\`}
      </div>\`;
    stage.innerHTML = topBanner + renderQuestionCard(curQ, state.curIdx) + focusNav;
  }

  aside.innerHTML = \`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <strong>Bảng điều hướng (\${answeredCount}/\${qs.length})</strong>
      <button class="pill-btn" type="button" onclick="toggleViewAll()" style="padding:4px 9px;font-size:0.76rem;">\${state.viewAll ? 'Chế độ 1 câu' : 'Xem tất cả'}</button>
    </div>
    <div style="font-size:0.78rem;color:var(--text-muted);display:flex;gap:8px;flex-wrap:wrap;">
      <span>Đã trả lời: <strong>\${answeredCount}</strong></span>
      <span>Cắm cờ: <strong>\${state.flagged.size}</strong></span>
    </div>
    <div class="q-grid">
      \${qs.map((q, idx) => {
        const p = state.answers[q.seq];
        let cls = 'q-pill';
        if (!state.viewAll && idx === state.curIdx) cls += ' cur';
        if (state.submitted && q.type === 'mcq' && q.answer) cls += (p === q.answer ? ' ok' : ' bad');
        else if (p) cls += ' ans';
        if (state.flagged.has(q.seq)) cls += ' flagged';
        return \`<button class="\${cls}" type="button" onclick="goIdx(\${idx})">\${q.qNum}</button>\`;
      }).join('')}
    </div>
    <div style="border-top:1px solid var(--border-subtle);padding-top:10px;font-size:0.76rem;color:var(--text-muted);display:grid;gap:4px;">
      <div><strong>Phím tắt phòng thi:</strong></div>
      <div><span class="kbd">A</span> <span class="kbd">B</span> <span class="kbd">C</span> <span class="kbd">D</span> hoặc <span class="kbd">1</span>–<span class="kbd">4</span> : Chọn đáp án</div>
      <div><span class="kbd">←</span> <span class="kbd">→</span> : Chuyển câu &nbsp;·&nbsp; <span class="kbd">F</span> : Cắm cờ</div>
    </div>\`;
}

document.addEventListener('keydown', (e) => {
  if (!examSet || !examSet.questions || !examSet.questions.length) return;
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  const curQ = examSet.questions[state.curIdx];
  if (!curQ) return;
  const k = e.key.toLowerCase();
  if (k === 'arrowleft') { e.preventDefault(); goIdx(state.curIdx - 1); }
  else if (k === 'arrowright') { e.preventDefault(); goIdx(state.curIdx + 1); }
  else if (k === 'f') { e.preventDefault(); toggleFlag(curQ.seq); }
  else if (!state.submitted && curQ.type === 'mcq') {
    const map = { a: 'A', b: 'B', c: 'C', d: 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
    if (map[k]) { e.preventDefault(); pickAns(curQ.seq, map[k]); }
  }
});

startClock();
renderAll();
</script>
</body>
</html>`;
}

export function buildCbtPages(outRoot, cbtBank, { days = [] } = {}) {
  // 1. Write shared Handbook formulas JS bundle cleanly once
  const formulaMap = {};
  for (const f of HANDBOOK_FORMULAS) {
    formulaMap[f.id] = { id: f.id, fullHtml: f.fullHtml };
  }
  const assetsDir = path.join(outRoot, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(
    path.join(assetsDir, 'cbt_formulas.js'),
    `window.CSCA_FORMULAS = ${JSON.stringify(formulaMap)};\n`,
    'utf8'
  );

  // 2. Write static full-screen page for every CBT set under thi-cbt/<slug>/index.html
  const dayMap = new Map(days.map((d) => [d.day, d]));
  let pageCount = 0;

  for (const [id, setObj] of Object.entries(cbtBank)) {
    const slug = setObj.slug;
    if (!slug) throw new Error(`Missing slug on CBT set ${id}`);
    const dir = path.join(outRoot, 'thi-cbt', slug);
    fs.mkdirSync(dir, { recursive: true });

    const d = dayMap.get(setObj.day);
    const backHref = d ? `../../index.html?ngay=${encodeURIComponent(d.folder)}` : '../../index.html';
    const backLabel = setObj.day ? `Về Ngày ${String(setObj.day).padStart(2, '0')}` : 'Về Trang chủ';

    const html = buildExamShellHtml({
      pageTitle: setObj.title,
      badgeText: `${id.startsWith('CP_') ? 'CHECKPOINT' : 'CBT TRỰC TIẾP'} · ${setObj.questions.length} CÂU`,
      dataScriptTag: `<script src="../../assets/cbt/${encodeURIComponent(id)}.js"></script>`,
      setLoaderExpr: `(window.CSCA_CBT_DATA && window.CSCA_CBT_DATA[${JSON.stringify(id)}]) || null`,
      backHref,
      backLabel,
      pdfHref: relFromExam(setObj.pdfUrl),
      solHref: relFromExam(setObj.solHtmlRel),
      isMistakeRunner: false,
    });

    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    pageCount++;
  }

  // 3. Dedicated full-screen Mistake Notebook runner (/thi-cbt/so-loi-sai/index.html)
  const errDir = path.join(outRoot, 'thi-cbt', 'so-loi-sai');
  fs.mkdirSync(errDir, { recursive: true });
  const errRunnerExpr = `(function(){
    var raw = {};
    try { raw = JSON.parse(localStorage.getItem('csca_mistakes_v1') || '{}'); } catch (e) {}
    var entries = Object.entries(raw);
    return {
      id: 'MISTAKE_REVIEW',
      day: 0,
      title: 'Ôn lại Sổ Lỗi Sai (' + entries.length + ' câu)',
      timeMin: Math.max(15, entries.length * 2),
      questions: entries.map(function(pair, i){
        var k = pair[0], m = pair[1];
        return {
          seq: i + 1,
          _mKey: k,
          qNum: m.qNum || (i + 1),
          section: m.setTitle || 'Sổ Lỗi Sai',
          type: (m.options && m.options.length === 4) ? 'mcq' : 'essay',
          stemHtml: m.stemHtml || '',
          options: m.options || [],
          answer: m.answer || '',
          explainHtml: m.explainHtml || '',
          formulaIds: m.formulaIds || [],
          vocabHints: m.vocabHints || []
        };
      })
    };
  })()`;

  const errHtml = buildExamShellHtml({
    pageTitle: 'Ôn tập Sổ Lỗi Sai CSCA',
    badgeText: 'MINI-CBT · SỔ LỖI SAI',
    dataScriptTag: '',
    setLoaderExpr: errRunnerExpr,
    backHref: '../../index.html?view=mistakes',
    backLabel: 'Về Sổ Lỗi Sai',
    pdfHref: '',
    solHref: '',
    isMistakeRunner: true,
  });
  fs.writeFileSync(path.join(errDir, 'index.html'), errHtml, 'utf8');
  pageCount++;

  return pageCount;
}
