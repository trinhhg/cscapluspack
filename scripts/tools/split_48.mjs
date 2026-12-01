import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const SRC_PDF = path.join(ROOT, '_downloads', '1U4Px34YONb-BcJytt9yz9g3iaw8uOd15__数学精讲精练 (Tiu-Toán-Trung).pdf');
const OUT_DIR = path.join(ROOT, 'assets_pdfs');
const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const CHUNKS = [
  { start: 1, end: 70, name: '48a_[ZH]_Giao_trinh_Toan_CSCA_Phan_1_Tr001_070.pdf' },
  { start: 71, end: 140, name: '48b_[ZH]_Giao_trinh_Toan_CSCA_Phan_2_Tr071_140.pdf' },
  { start: 141, end: 202, name: '48c_[ZH]_Giao_trinh_Toan_CSCA_Phan_3_Tr141_202.pdf' },
];

const CHUNK_HTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  @page { size: A4; margin: 0; }
  html, body { margin: 0; padding: 0; background: #fff; }
  img.pg { display: block; width: 210mm; height: 297mm; object-fit: contain; page-break-after: always; }
  img.pg:last-child { page-break-after: auto; }
</style>
</head>
<body>
<div id="pages"></div>
<script type="module">
  window.addEventListener('error', (e) => { window.__CHUNK_ERR = e.message || String(e); });
  window.addEventListener('unhandledrejection', (e) => { window.__CHUNK_ERR = String(e.reason); });
  import * as pdfjsLib from '/pdfjs/pdf.mjs';
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.mjs';
  const qs = new URLSearchParams(location.search);
  const start = Number(qs.get('start'));
  const end = Number(qs.get('end'));
  const doc = await pdfjsLib.getDocument({ url: '/48.pdf', verbosity: 0 }).promise;
  const host = document.getElementById('pages');
  for (let p = start; p <= Math.min(end, doc.numPages); p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1.55 });
    const cv = document.createElement('canvas');
    cv.width = vp.width;
    cv.height = vp.height;
    await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    const img = document.createElement('img');
    img.className = 'pg';
    img.src = cv.toDataURL('image/jpeg', 0.82);
    host.appendChild(img);
    page.cleanup();
  }
  window.__CHUNK_READY = true;
</script>
</body>
</html>`;

const pdfjsDir = path.join(ROOT, 'node_modules', 'pdfjs-dist', 'build');

const server = http.createServer((req, res) => {
  const u = (req.url || '/').split('?')[0];
  if (u === '/chunk.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(CHUNK_HTML);
  }
  if (u === '/48.pdf') {
    res.writeHead(200, { 'Content-Type': 'application/pdf' });
    return fs.createReadStream(SRC_PDF).pipe(res);
  }
  if (u.startsWith('/pdfjs/')) {
    const fname = path.basename(u);
    const fp = path.join(pdfjsDir, fname);
    if (!fs.existsSync(fp)) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
    return fs.createReadStream(fp).pipe(res);
  }
  res.writeHead(404);
  res.end('Not found');
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const dbgPort = 9335;
const tmpProfile = fs.mkdtempSync(path.join(ROOT, '.tmp-edge48-'));

const edge = spawn(EDGE_PATH, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  `--remote-debugging-port=${dbgPort}`,
  `--user-data-dir=${tmpProfile}`,
  'about:blank'
], { stdio: 'ignore' });

async function waitForWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${dbgPort}/json/version`);
      if (r.ok) {
        const j = await r.json();
        if (j.webSocketDebuggerUrl) return j.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Edge CDP failed to start');
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    ws.onopen = () => resolve({
      send(method, params = {}, sessionId = undefined) {
        const id = nextId++;
        return new Promise((res, rej) => {
          pending.set(id, { res, rej });
          const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
          ws.send(JSON.stringify(payload));
        });
      },
      close() { ws.close(); }
    });
    ws.onmessage = (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    };
    ws.onerror = reject;
  });
}

try {
  console.log('Connecting CDP on port', dbgPort, 'HTTP port', port);
  const wsUrl = await waitForWsUrl();
  console.log('CDP WS connected');
  const cdp = await createCdpClient(wsUrl);
  for (const ch of CHUNKS) {
    console.log('Rendering', ch.name, `(${ch.start}-${ch.end})...`);
    const { targetId } = await cdp.send('Target.createTarget', { url: `http://127.0.0.1:${port}/chunk.html?start=${ch.start}&end=${ch.end}` });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    // Poll window.__CHUNK_READY (max 90s per chunk)
    let ready = false;
    for (let t = 0; t < 220; t++) {
      const evalRes = await cdp.send('Runtime.evaluate', { expression: 'Boolean(window.__CHUNK_READY)' }, sessionId);
      if (evalRes?.result?.value === true) { ready = true; break; }
      const errRes = await cdp.send('Runtime.evaluate', { expression: 'window.__CHUNK_ERR || ""' }, sessionId);
      if (errRes?.result?.value) throw new Error('Browser chunk error: ' + errRes.result.value);
      await new Promise((r) => setTimeout(r, 400));
    }
    if (!ready) throw new Error('Timeout waiting for chunk ' + ch.name);
    console.log('Printing to PDF:', ch.name);
    const { data } = await cdp.send('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
    }, sessionId);
    const buf = Buffer.from(data, 'base64');
    const outPath = path.join(OUT_DIR, ch.name);
    fs.writeFileSync(outPath, buf);
    const mb = (buf.length / (1024 * 1024)).toFixed(2);
    console.log(`Generated ${ch.name} (${mb} MB)`);
    if (buf.length >= 25 * 1024 * 1024) throw new Error(`${ch.name} exceeds 25 MiB (${mb} MB)`);
    await cdp.send('Target.closeTarget', { targetId });
  }
  cdp.close();
} finally {
  edge.kill();
  server.close();
  fs.rmSync(tmpProfile, { recursive: true, force: true });
}
