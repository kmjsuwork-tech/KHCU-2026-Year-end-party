// Capture keyframe PNGs (progress 0%, 25%, 50%, 75%, 100%) for one module using a real browser.
// Usage:
//   node scripts/capture-keyframes.mjs --module m01-kinetic-editorial [--out ./keyframes] [--width 1280 --height 720]
// Requires playwright (require('playwright') or a Playwright install with Chromium).
// The page used is a generated harness that imports the module from assets/implementations/.
// Progress is set by advancing the module's own clock: modules expose duration; this script
// captures at fixed wall-clock offsets, so exact progress is approximate for rAF-driven modules.
// NOTE: this script has not been run against all 20 modules in the packaging environment; see references/quality-assurance.md.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith('--')) acc.push([a.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : 'true']);
  return acc;
}, []));

const mod = args.module;
if (!mod) { console.error('usage: --module <file-stem>'); process.exit(2); }
const outDir = resolve(args.out || join(root, 'keyframes', mod));
const W = Number(args.width || 1280), H = Number(args.height || 720);
const modUrl = pathToFileURL(join(root, 'assets', 'implementations', `${mod}.js`)).href;
mkdirSync(outDir, { recursive: true });

const html = `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#0b0b0f;color:#fff;font:600 96px system-ui">
<div id="t" style="width:${W}px;height:${H}px;position:relative">MOTION</div>
<script type="module">
  const mod = await import(${JSON.stringify(modUrl)});
  const el = document.getElementById('t');
  window.__h = mod.mount(el, { reducedMotion: 'off', duration: 2, seed: 1 });
  window.__ready = true;
</script>`;
const harnessPath = join(outDir, 'harness.html');
writeFileSync(harnessPath, html);

const browser = await chromium.launch({ args: ['--no-sandbox'], executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(pathToFileURL(harnessPath).href);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 10000 });

const marks = [0, 0.25, 0.5, 0.75, 1];
const DURATION_MS = 2000; // harness duration
let elapsed = 0;
for (const p of marks) {
  const target = p * DURATION_MS;
  await page.waitForTimeout(Math.max(0, target - elapsed));
  elapsed = target;
  const name = `${String(Math.round(p * 100)).padStart(3, '0')}.png`;
  await page.screenshot({ path: join(outDir, name) });
}
await browser.close();
if (errors.length) { console.error('console errors:', errors); process.exit(1); }
console.log(`captured ${marks.length} frames to ${outDir}`);
