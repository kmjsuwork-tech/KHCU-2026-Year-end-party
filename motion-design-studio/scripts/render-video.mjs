// Frame-accurate MP4 renderer for one motion module. Output is always 1920x1080 (16:9 landscape).
//
// Usage:
//   node scripts/render-video.mjs --module m01-kinetic-editorial \
//     [--html fixture.html] [--options '{"intensity":60}'] \
//     [--duration 4] [--fps 30] [--out renders/m01.mp4] [--chrome /path/to/chromium]
//
// How it works:
//   1. Chromium is loaded with a VIRTUAL CLOCK: performance.now, requestAnimationFrame,
//      setTimeout and Web Animations are driven by this script, not by wall-clock time.
//   2. For each frame i, time is set to i * 1000 / fps ms, timers and rAF callbacks due by then
//      are run, and WAAPI animations are seeked to the same time.
//   3. Each frame is captured as PNG and encoded by ffmpeg (libx264, yuv420p, faststart).
// Limits: real-time pointer/scroll input is not simulated here; modules are rendered with their
// default trigger (load). Frames that depend on the browser compositor for CSS transitions are
// approximated by seeking WAAPI; plain CSS transitions are not seeked and may lag.
import http from 'node:http';
import { readFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const W = 1920, H = 1080; // fixed 16:9 landscape

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 && process.argv[i + 1] !== undefined ? process.argv[i + 1] : fallback;
}

const moduleStem = arg('module');
if (!moduleStem) {
  console.error('usage: node scripts/render-video.mjs --module <file-stem> [--html f.html] [--options json] [--duration s] [--fps n] [--out f.mp4]');
  process.exit(2);
}
const modulePath = join(root, 'assets', 'implementations', `${moduleStem}.js`);
if (!existsSync(modulePath)) { console.error(`module not found: ${modulePath}`); process.exit(2); }

const duration = Number(arg('duration', '4'));
const fps = Number(arg('fps', '30'));
if (!(duration > 0 && duration <= 120)) { console.error('--duration must be 0 < s <= 120'); process.exit(2); }
if (![24, 25, 30, 60].includes(fps)) { console.error('--fps must be 24, 25, 30 or 60'); process.exit(2); }
const options = JSON.parse(arg('options', '{}'));
const fixture = arg('html') ? readFileSync(resolve(arg('html')), 'utf8')
  : '<h1 id="t" style="font:800 220px system-ui;color:#fff;margin:0;text-align:center;padding-top:380px">MOTION</h1>';
const outPath = resolve(arg('out', join(root, 'renders', `${moduleStem}-${Date.now()}.mp4`)));
const chromePath = arg('chrome', process.env.CHROME_PATH || undefined);

const ffCheck = spawnSync('ffmpeg', ['-version']);
if (ffCheck.status !== 0) { console.error('ffmpeg is required on PATH'); process.exit(2); }

// Virtual clock injected before any page script runs.
const CLOCK = `(() => {
  let vt = 0, id = 0; const raf = new Map(); let timers = [];
  performance.now = () => vt;
  window.requestAnimationFrame = (cb) => { const i = ++id; raf.set(i, cb); return i; };
  window.cancelAnimationFrame = (i) => { raf.delete(i); };
  window.setTimeout = (fn, ms = 0, ...a) => { const i = ++id; timers.push({ i, at: vt + (ms || 0), fn, a }); return i; };
  window.clearTimeout = (i) => { timers = timers.filter((t) => t.i !== i); };
  window.__advance = (t) => {
    vt = t;
    for (let guard = 0; guard < 1000; guard++) {
      const due = timers.filter((x) => x.at <= vt).sort((a, b) => a.at - b.at)[0];
      if (!due) break;
      timers = timers.filter((x) => x !== due);
      due.fn(...due.a);
    }
    const batch = [...raf.entries()]; raf.clear();
    for (const [, cb] of batch) cb(vt);
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = vt; }
  };
})();`;

const harness = `<!doctype html><meta charset="utf-8">
<style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#0b0b0f}#stage{position:relative;width:${W}px;height:${H}px}</style>
<body><div id="stage">${fixture}</div>
<script type="module">
  const mod = await import('/assets/implementations/${moduleStem}.js');
  const el = document.getElementById('t');
  window.__handle = mod.mount(el, Object.assign({ reducedMotion: 'off', seed: 1 }, ${JSON.stringify(options)}));
  window.__ready = true;
</script>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (url.pathname === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(harness); }
  const p = join(root, url.pathname);
  if (!p.startsWith(root) || !existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': extname(p) === '.js' ? 'text/javascript' : 'text/plain' });
  res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const framesDir = join(root, 'renders', `.frames-${basename(outPath, '.mp4')}`);
rmSync(framesDir, { recursive: true, force: true });
mkdirSync(framesDir, { recursive: true });
mkdirSync(dirname(outPath), { recursive: true });

const browser = await chromium.launch({ args: ['--no-sandbox'], executablePath: chromePath });
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await context.addInitScript(CLOCK);
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${port}/`);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });

const total = Math.round(duration * fps);
for (let f = 0; f < total; f++) {
  const t = (f * 1000) / fps;
  await page.evaluate((tt) => window.__advance(tt), t);
  await page.screenshot({ path: join(framesDir, `${String(f).padStart(5, '0')}.png`) });
}
await browser.close();
server.close();

if (errors.length) {
  console.error('render aborted, page errors:', errors.slice(0, 3));
  process.exit(1);
}

const enc = spawnSync('ffmpeg', [
  '-y', '-loglevel', 'error',
  '-framerate', String(fps), '-i', join(framesDir, '%05d.png'),
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', '-s', `${W}x${H}`, outPath,
], { encoding: 'utf8' });
if (enc.status !== 0) { console.error('ffmpeg failed:', enc.stderr); process.exit(1); }
rmSync(framesDir, { recursive: true, force: true });
console.log(`rendered ${total} frames @ ${fps}fps, ${W}x${H} -> ${outPath}`);
