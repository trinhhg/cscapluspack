import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:\\Users\\Trinh Hg\\.gemini\\antigravity\\scratch\\csca-math-study-pack';
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'manifest.json');
const DL_DIR = path.join(ROOT, '_downloads');
const REPORT_PATH = path.join(ROOT, '_downloads', 'download_report.json');

fs.mkdirSync(DL_DIR, { recursive: true });

const items = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

function sanitizeFilename(name) {
  return name.normalize('NFC').replace(/[<>:"/\\|?*]/g, '_').trim();
}

function isBinaryMagic(buf, ext) {
  if (!buf || buf.length < 8) return false;
  if (ext === '.pdf') {
    return buf.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.png') {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  return true;
}

async function fetchDriveBinary(fileId, rawName) {
  const initialUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download`;
  let res = await fetch(initialUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    redirect: 'follow',
  });

  let contentType = res.headers.get('content-type') || '';
  if (contentType.includes('text/html')) {
    const html = await res.text();
    // Parse Google Drive virus scan confirmation form if present
    const formMatch = html.match(/<form[^>]*id="download-form"[^>]*action="([^"]+)"[^>]*>([\s\S]*?)<\/form>/i);
    if (formMatch) {
      const action = formMatch[1].replace(/&amp;/g, '&');
      const params = new URLSearchParams();
      const inputRe = /<input[^>]*name="([^"]+)"[^>]*value="([^"]*)"/gi;
      let m;
      while ((m = inputRe.exec(formMatch[2])) !== null) {
        params.set(m[1], m[2]);
      }
      const confirmUrl = `${action}?${params.toString()}`;
      res = await fetch(confirmUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
        redirect: 'follow',
      });
      contentType = res.headers.get('content-type') || '';
    } else {
      return { ok: false, status: res.status, reason: 'html_no_confirm_form', contentType };
    }
  }

  if (!res.ok) {
    return { ok: false, status: res.status, reason: `http_${res.status}`, contentType };
  }

  const arr = await res.arrayBuffer();
  const buf = Buffer.from(arr);
  const ext = path.extname(rawName).toLowerCase();
  if (!isBinaryMagic(buf, ext)) {
    const head = buf.subarray(0, 120).toString('utf8').replace(/\s+/g, ' ');
    return { ok: false, status: res.status, reason: `invalid_magic:${head}`, contentType };
  }

  return { ok: true, status: res.status, contentType, buf };
}

async function runPool(tasks, concurrency = 4) {
  const results = new Array(tasks.length);
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const current = idx++;
      results[current] = await tasks[current]();
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

const tasks = items.map((item, idx) => async () => {
  const safeName = sanitizeFilename(item.rawName);
  const outPath = path.join(DL_DIR, `${item.id}__${safeName}`);
  const ext = path.extname(safeName).toLowerCase();

  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 100) {
    const existing = fs.readFileSync(outPath);
    if (isBinaryMagic(existing, ext)) {
      console.log(`[SKIP] ${idx + 1}/${items.length} ${safeName} (${existing.length} bytes)`);
      return { ...item, safeName, localCache: outPath, ok: true, size: existing.length, cached: true };
    }
  }

  try {
    const r = await fetchDriveBinary(item.id, safeName);
    if (r.ok) {
      fs.writeFileSync(outPath, r.buf);
      console.log(`[OK]   ${idx + 1}/${items.length} ${safeName} (${(r.buf.length / 1024).toFixed(1)} KB)`);
      return { ...item, safeName, localCache: outPath, ok: true, size: r.buf.length, contentType: r.contentType };
    } else {
      console.log(`[FAIL] ${idx + 1}/${items.length} ${safeName} -> ${r.reason}`);
      return { ...item, safeName, ok: false, reason: r.reason, status: r.status };
    }
  } catch (err) {
    console.log(`[ERR]  ${idx + 1}/${items.length} ${safeName} -> ${err.message}`);
    return { ...item, safeName, ok: false, reason: err.message };
  }
});

const report = await runPool(tasks, 5);
fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2), 'utf8');
const okCount = report.filter((r) => r.ok).length;
const totalBytes = report.filter((r) => r.ok).reduce((s, r) => s + r.size, 0);
console.log(`\nDONE: ${okCount}/${report.length} files downloaded (${(totalBytes / (1024 * 1024)).toFixed(2)} MB).`);
