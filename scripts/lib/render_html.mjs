import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { ICONS } from './icons.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');
const KATEX_DIST = path.join(ROOT, 'node_modules', 'katex', 'dist');

export function copyOfflineAssets(outRoot) {
  const assetsDir = path.join(outRoot, 'assets');
  const katexDest = path.join(assetsDir, 'katex');
  const fontsDest = path.join(katexDest, 'fonts');
  fs.mkdirSync(fontsDest, { recursive: true });

  fs.copyFileSync(path.join(ROOT, 'scripts', 'lib', 'tokens.css'), path.join(assetsDir, 'tokens.css'));
  fs.copyFileSync(path.join(KATEX_DIST, 'katex.min.css'), path.join(katexDest, 'katex.min.css'));

  // Copy only compact woff2 fonts so package size stays small & 100% offline-capable
  const fontSrc = path.join(KATEX_DIST, 'fonts');
  for (const file of fs.readdirSync(fontSrc)) {
    if (file.endsWith('.woff2')) {
      fs.copyFileSync(path.join(fontSrc, file), path.join(fontsDest, file));
    }
  }
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderKatexExpr(tex, displayMode) {
  const cleaned = tex.trim();
  if (!cleaned) return '';
  try {
    return katex.renderToString(cleaned, {
      displayMode,
      throwOnError: true,
      strict: 'ignore',
      output: 'html'
    });
  } catch (err) {
    // Graceful non-error-class diagnostic log & safe math fallback if odd syntax occurs
    console.warn(`KaTeX warning (${displayMode ? 'block' : 'inline'}): ${cleaned} -> ${err.message}`);
    return katex.renderToString(cleaned, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      output: 'html'
    });
  }
}

// Protect fenced code blocks and inline code, then render $$...$$ and $...$ into placeholder tokens
function extractCodeAndMath(src) {
  const tokens = [];
  const putToken = (html) => {
    const id = `\uE000TOK_${tokens.length}\uE001`;
    tokens.push(html);
    return id;
  };

  let text = String(src ?? '');

  // 1. Fenced code blocks ```...```
  text = text.replace(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g, (_, lang, body) => {
    return putToken(`<pre><code class="lang-${escapeHtml(lang || 'text')}">${escapeHtml(body)}</code></pre>`);
  });

  // 2. Inline code `...`
  text = text.replace(/`([^`\r\n]+)`/g, (_, body) => {
    return putToken(`<code>${escapeHtml(body)}</code>`);
  });

  // 3. Inline HTML <details>...</details> blocks (keep <summary> tag unescaped)
  text = text.replace(/<details>([\s\S]*?)<\/details>/g, (_, inner) => {
    const sumMatch = inner.match(/^(\s*<summary>([\s\S]*?)<\/summary>)([\s\S]*)$/i);
    if (sumMatch) {
      const sumHtml = `<summary>${renderInlineText(sumMatch[2])}</summary>`;
      const restHtml = renderInlineText(sumMatch[3]);
      return putToken(`<details>${sumHtml}${restHtml}</details>`);
    }
    const renderedInner = renderInlineText(inner);
    return putToken(`<details>${renderedInner}</details>`);
  });

  // 4. Display math $$...$$ (multi-line supported)
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    return putToken(renderKatexExpr(expr, true));
  });

  // 5. Inline math $...$ (single line; literal currency must be written \$ or lacks math operators & starts inside prose)
  text = text.replace(/(?<!\\)\$([^\r\n$]+?)(?<!\\)\$/g, (_, expr) => {
    return putToken(renderKatexExpr(expr, false));
  });

  // Unescape literal \$
  text = text.replace(/\\\$/g, '$');

  return { text, tokens };
}

function restoreTokens(html, tokens) {
  let out = html;
  for (let i = 0; i < 3; i++) {
    out = out.replace(/\uE000TOK_(\d+)\uE001/g, (_, idx) => tokens[Number(idx)] ?? '');
  }
  return out;
}

function renderInlineFormatting(str, options = {}) {
  // Preserve safe spacing entities like &emsp; while escaping untrusted < > &
  let s = String(str ?? '').replace(/&(emsp|ensp|nbsp);/g, '\uE002$1\uE003');
  s = escapeHtml(s).replace(/\uE002(emsp|ensp|nbsp)\uE003/g, '&$1;');
  // Markdown links [label](href) — rewrite .md links to .html when linkRewriteToHtml is set
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawHref) => {
    let href = rawHref.trim();
    if (options.rewriteMdLinks && !/^https?:\/\//i.test(href) && href.endsWith('.md')) {
      href = href.slice(0, -3) + '.html';
    }
    const isExt = /^https?:\/\//i.test(href);
    const target = isExt ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${escapeHtml(href)}"${target}>${label}</a>`;
  });
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\*])\*([^\*\n]+?)\*([^\*]|$)/g, '$1<em>$2</em>$3');
  return s;
}

export function renderInlineText(rawText, options = {}) {
  const { text, tokens } = extractCodeAndMath(rawText);
  return restoreTokens(renderInlineFormatting(text, options), tokens);
}

export function renderMathMarkdown(mdText, options = {}) {
  const { text, tokens } = extractCodeAndMath(mdText);
  const lines = text.split(/\r?\n/);
  const out = [];
  let inListType = null; // 'ul' | 'ol'
  let listOpenIdx = -1;
  let liOpen = false;
  let olNextNum = 1;
  let olItemCount = 0;
  let olLooksLikeQuestions = false;
  let inTable = false;
  let tableHeaderWritten = false;
  let inQuote = false;

  const closeLi = () => {
    if (liOpen) {
      out.push('</li>');
      liOpen = false;
    }
  };

  const closeList = () => {
    closeLi();
    if (inListType) {
      if (inListType === 'ol' && listOpenIdx >= 0 && (olLooksLikeQuestions || olItemCount >= 10)) {
        out[listOpenIdx] = out[listOpenIdx].replace(/^<ol/, '<ol class="q-list"');
      }
      out.push(`</${inListType}>`);
      inListType = null;
      listOpenIdx = -1;
      olNextNum = 1;
      olItemCount = 0;
      olLooksLikeQuestions = false;
    }
  };

  const closeListsAndQuote = () => {
    closeList();
    if (inTable) {
      out.push('</tbody></table></div>');
      inTable = false;
      tableHeaderWritten = false;
    }
    if (inQuote) {
      out.push('</blockquote>');
      inQuote = false;
    }
  };

  const peekNextNonEmpty = (startIdx) => {
    for (let j = startIdx; j < lines.length; j++) {
      if (lines[j].trim()) return lines[j];
    }
    return null;
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      if (inListType) {
        const nextRaw = peekNextNonEmpty(i + 1);
        const nextTrim = nextRaw ? nextRaw.trim() : '';
        const nextIsOl = nextTrim.match(/^(\d+)\.\s+/);
        const nextIsUl = /^[-*]\s+/.test(nextTrim);
        const nextIsIndented = nextRaw && /^\s{2,}\S/.test(nextRaw) && !/^(?:#{1,4}\s|---|\*\*\*|>|\|)/.test(nextTrim);
        if ((inListType === 'ol' && (nextIsOl || nextIsIndented)) || (inListType === 'ul' && (nextIsUl || nextIsIndented))) {
          continue;
        }
      }
      closeListsAndQuote();
      continue;
    }

    // Keep indented continuation lines (translations, A/B/C/D options, display math) inside current <li>
    if (inListType && liOpen && /^\s{2,}\S/.test(raw) && !/^(\d+)\.\s+/.test(trimmed) && !/^[-*]\s+/.test(trimmed) && !/^(?:#{1,4}\s|---|\*\*\*|>|\|)/.test(trimmed)) {
      if (/^\uE000TOK_\d+\uE001$/.test(trimmed)) {
        out.push(`<div class="li-sub block-tok">${trimmed}</div>`);
      } else {
        const isOpts = /^(?:\*\*)?A\.\s*/.test(trimmed) && /\bB\./.test(trimmed);
        if (isOpts) olLooksLikeQuestions = true;
        out.push(`<div class="li-sub${isOpts ? ' li-opts' : ''}">${renderInlineFormatting(trimmed, options)}</div>`);
      }
      continue;
    }

    // Standalone protected block token (e.g., <pre> or display math)
    if (/^\uE000TOK_\d+\uE001$/.test(trimmed)) {
      closeListsAndQuote();
      out.push(`<div class="block-tok">${trimmed}</div>`);
      continue;
    }

    if (trimmed === '---' || trimmed === '***') {
      closeListsAndQuote();
      out.push('<hr>');
      continue;
    }

    // Headings H1-H4
    const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      closeListsAndQuote();
      const lvl = hMatch[1].length;
      out.push(`<h${lvl}>${renderInlineFormatting(hMatch[2], options)}</h${lvl}>`);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      closeList();
      if (inTable) { out.push('</tbody></table></div>'); inTable = false; tableHeaderWritten = false; }
      if (!inQuote) {
        out.push('<blockquote>');
        inQuote = true;
      }
      out.push(`<p>${renderInlineFormatting(trimmed.replace(/^>\s?/, ''), options)}</p>`);
      continue;
    } else if (inQuote) {
      out.push('</blockquote>');
      inQuote = false;
    }

    // Table row (math pipes inside $...$ are already hidden in TOK_ placeholders; \| is escaped literal pipe)
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeList();
      const cells = trimmed
        .slice(1, -1)
        .split(/(?<!\\)\|/)
        .map((c) => c.trim().replace(/\\\|/g, '|'));
      if (cells.every((c) => /^:?-{1,}:?$/.test(c))) {
        tableHeaderWritten = true;
        continue;
      }
      if (!inTable) {
        out.push('<div style="overflow-x:auto"><table><thead><tr>' + cells.map((c) => `<th>${renderInlineFormatting(c, options)}</th>`).join('') + '</tr></thead><tbody>');
        inTable = true;
        tableHeaderWritten = false;
      } else {
        out.push('<tr>' + cells.map((c) => `<td>${renderInlineFormatting(c, options)}</td>`).join('') + '</tr>');
      }
      continue;
    } else if (inTable) {
      out.push('</tbody></table></div>');
      inTable = false;
      tableHeaderWritten = false;
    }

    // Checklists / Bullet list / Ordered list
    const ulMatch = trimmed.match(/^[-*]\s+(.*)$/);
    const olMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (ulMatch || olMatch) {
      const targetType = ulMatch ? 'ul' : 'ol';
      const itemNum = olMatch ? Number(olMatch[1]) : null;
      if (inListType && inListType !== targetType) {
        closeList();
      } else if (inListType === 'ol' && itemNum === 1 && olItemCount > 0 && olNextNum > 1) {
        // Explicit new list restarting at 1.
        closeList();
      }
      if (!inListType) {
        listOpenIdx = out.length;
        if (targetType === 'ol' && itemNum && itemNum !== 1) {
          out.push(`<ol start="${itemNum}">`);
        } else {
          out.push(`<${targetType}>`);
        }
        inListType = targetType;
        olNextNum = itemNum || 1;
        olItemCount = 0;
        olLooksLikeQuestions = false;
      }
      closeLi();
      let itemBody = ulMatch ? ulMatch[1] : olMatch[2];
      if (targetType === 'ol') {
        if (/[（(]\s*[)）]|\bA\.\s+.*\bB\./.test(itemBody)) olLooksLikeQuestions = true;
        const valAttr = itemNum && itemNum !== olNextNum ? ` value="${itemNum}"` : '';
        olNextNum = (itemNum || olNextNum) + 1;
        olItemCount++;
        out.push(`<li${valAttr}><div class="li-main">${renderInlineFormatting(itemBody, options)}</div>`);
        liOpen = true;
        continue;
      }
      if (itemBody.startsWith('[ ] ')) {
        itemBody = `<input type="checkbox" disabled> ` + itemBody.slice(4);
      } else if (/^\[x\]\s+/i.test(itemBody)) {
        itemBody = `<input type="checkbox" checked disabled> ` + itemBody.slice(4);
      }
      out.push(`<li>${renderInlineFormatting(itemBody, options)}`);
      liOpen = true;
      continue;
    } else if (inListType) {
      closeList();
    }

    out.push(`<p>${renderInlineFormatting(trimmed, options)}</p>`);
  }

  closeListsAndQuote();
  return restoreTokens(out.join('\n'), tokens);
}

export function renderStandalonePage({
  title,
  breadcrumb = 'CSCA 75+ Study Pack',
  bodyHtml,
  assetPrefix = './assets',
  backHref = './index.html',
  mdHref = null
}) {
  return `<!DOCTYPE html>
<html lang="vi" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="${assetPrefix}/tokens.css">
<link rel="stylesheet" href="${assetPrefix}/katex/katex.min.css">
<script>
(function(){
  try {
    var t = localStorage.getItem('csca_theme_v1') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
  window.addEventListener('message', function(ev){
    if (ev && ev.data && ev.data.type === 'csca-theme') {
      document.documentElement.setAttribute('data-theme', ev.data.theme);
    }
  });
})();
</script>
</head>
<body>
<div class="doc-shell">
  <div class="doc-topbar">
    <div class="doc-nav">
      <a class="doc-btn primary" href="${backHref}">${ICONS.home(15)} Về Trang chủ</a>
      <span style="color:var(--text-muted);font-weight:600;">${escapeHtml(breadcrumb)}</span>
    </div>
    <div class="doc-nav">
      ${mdHref ? `<a class="doc-btn" href="${escapeHtml(mdHref)}" target="_blank">${ICONS.filePdf(15)} Xem file .md gốc</a>` : ''}
      <button class="doc-btn" type="button" onclick="window.print()">${ICONS.printer(15)} In / Lưu PDF</button>
      <button class="doc-btn" type="button" id="theme-toggle-btn">${ICONS.sunMoon(15)} Đổi nền Sáng/Tối</button>
    </div>
  </div>
  <article class="doc-card">
    ${bodyHtml}
  </article>
</div>
<script>
document.getElementById('theme-toggle-btn').addEventListener('click', function(){
  var cur = document.documentElement.getAttribute('data-theme') || 'light';
  var next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('csca_theme_v1', next); } catch (e) {}
});
</script>
</body>
</html>`;
}
