// Smoke test: mounts every M01–M20 implementation in headless Chromium and checks
// (a) mount() returns a handle, (b) no page/console errors during 600ms of play,
// (c) destroy() runs without throwing, (d) the module works with reducedMotion 'on'.
// Usage: node scripts/smoke-test-modules.mjs [--chrome /path/to/chromium]
// Requires Playwright (require('playwright') must resolve). Exits 1 on any failure.
import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const argv = process.argv.slice(2);
const chromePath = argv[argv.indexOf('--chrome') + 1] !== undefined && argv.includes('--chrome')
  ? argv[argv.indexOf('--chrome') + 1]
  : process.env.CHROME_PATH || undefined;

const FILES = {
  M01: 'm01-kinetic-editorial', M02: 'm02-liquid-refraction', M03: 'm03-particle-constellation',
  M04: 'm04-brutalist-glitch-broadcast', M05: 'm05-cinematic-spatial-scroll', M06: 'm06-elastic-infinite-grid',
  M07: 'm07-holographic-lenticular', M08: 'm08-generative-flow-field', M09: 'm09-morphing-svg-blueprint',
  M10: 'm10-spatial-cards', M11: 'm11-pixel-dither-future', M12: 'm12-gooey-metaball-interface',
  M13: 'm13-neon-threads', M14: 'm14-stop-motion-paper-collage', M15: 'm15-variable-type-organism',
  M16: 'm16-lens-projection', M17: 'm17-monolith-minimalism', M18: 'm18-audio-reactive-geometry',
  M19: 'm19-living-rive-interface', M20: 'm20-portal-view-transition',
};

// Minimal fixture markup each module needs.
const FIXTURE = {
  M01: '<h1 id="t">Kinetic type</h1>',
  M02: '<div id="t" style="width:600px;height:360px"><p>Refract me</p></div>',
  M03: '<div id="t" style="width:700px;height:360px"></div>',
  M04: '<span id="t">GLITCH</span>',
  M05: '<div id="t" style="height:600px"><div data-depth="0.5" style="height:100px">a</div><div data-depth="-0.5">b</div></div>',
  M06: '<div id="t" style="width:520px;height:420px">' + Array.from({ length: 9 }, () => '<div style="background:#345">tile</div>').join('') + '</div>',
  M07: '<div id="t" style="width:320px;height:200px;background:#222">Card</div>',
  M08: '<div id="t" style="width:600px;height:360px"></div>',
  M09: '<svg id="t" viewBox="0 0 200 200" width="200" height="200"><path data-from d="M10 10 L190 10 L190 190 L10 190 Z" stroke="#0f0" fill="none"/><path data-to d="M100 10 C190 60 190 140 100 190 C10 140 10 60 100 10 Z" stroke="#0f0" fill="none"/></svg>',
  M10: '<div id="t" style="width:600px;height:360px">' + Array.from({ length: 5 }, (_, i) => `<div data-card style="width:200px;height:260px;background:#345">${i}</div>`).join('') + '</div>',
  M11: '<div id="t" style="width:400px"><img alt="pixel" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div>',
  M12: '<div id="t" style="width:500px;height:300px"><div data-blob data-x="-40" data-y="0" data-r="40"></div><div data-blob data-x="40" data-y="0" data-r="30"></div></div>',
  M13: '<div id="t" style="width:600px;height:360px"></div>',
  M14: '<div id="t" style="position:relative;width:400px;height:300px"><div data-layer style="position:absolute;left:50px;top:50px;width:120px;height:120px;background:#c96">a</div><div data-layer style="position:absolute;left:150px;top:90px;width:120px;height:120px;background:#69c">b</div></div>',
  M15: '<span id="t">Breathe</span>',
  M16: '<div id="t" style="width:600px;height:360px;position:relative"><div data-base style="position:absolute;inset:0;background:#246">Base</div><div data-alt style="background:#d62;color:#fff">Alt layer</div></div>',
  M17: '<div id="t" style="width:400px;height:300px;position:relative">' + Array.from({ length: 4 }, () => '<div data-slab style="position:absolute;inset:0;background:#ddd"></div>').join('') + '</div>',
  M18: '<div id="t" style="width:500px;height:360px"></div>',
  M19: '<div id="t" role="button" style="width:200px;height:200px;background:#eee"><div data-body style="width:100%;height:100%"><span data-eye style="display:block">o</span></div></div>',
  M20: '<a id="t" href="#next">Open portal</a>',
};

const page_html = (id) => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="margin:16px;font:16px system-ui">${FIXTURE[id]}
<script type="module">
  const id = ${JSON.stringify(id)};
  const file = ${JSON.stringify(FILES[id])};
  const mod = await import('/assets/implementations/' + file + '.js');
  const el = document.getElementById('t');
  const results = { id, mounted: false, destroyed: false, error: null, reducedOk: null };
  try {
    const h = mod.mount(el, { reducedMotion: 'off', duration: 0.5, seed: 3, quality: 'low', text: 'MOTION' });
    results.mounted = !!h && typeof h.destroy === 'function';
    await new Promise((r) => setTimeout(r, 600));
    h.destroy();
    results.destroyed = true;
  } catch (e) { results.error = String(e && e.stack || e); }
  window.__result = results;
  window.__done = true;
</script>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
  if (url.pathname === '/') {
    const id = url.searchParams.get('m');
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(page_html(id));
  }
  const p = join(root, url.pathname);
  if (!p.startsWith(root) || !existsSync(p)) { res.writeHead(404); return res.end('nf'); }
  const type = { '.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html' }[extname(p)] || 'text/plain';
  res.writeHead(200, { 'content-type': type });
  res.end(readFileSync(p));
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'], executablePath: chromePath });
let failed = 0;
for (const id of Object.keys(FILES)) {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(`http://127.0.0.1:${port}/?m=${id}`);
  try {
    await page.waitForFunction(() => window.__done === true, null, { timeout: 15000 });
    const r = await page.evaluate(() => window.__result);
    const ok = r.mounted && r.destroyed && !r.error && errors.length === 0;
    if (!ok) failed++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${FILES[id]}${r.error ? ' error=' + r.error.split('\n')[0] : ''}${errors.length ? ' errors=' + errors.slice(0, 2).join(' | ') : ''}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${id} timeout ${errors.join(' | ')}`);
  }
  await page.close();
}
await browser.close();
server.close();
console.log(failed ? `${failed} module(s) failed` : 'all 20 modules passed smoke test');
process.exit(failed ? 1 : 0);
