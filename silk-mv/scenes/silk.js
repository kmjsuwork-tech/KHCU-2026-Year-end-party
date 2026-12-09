// SILK — full lyric video, 1920x1080. Background plates (Higgsfield SOUL Cinema stills) + typography.
// Every frame is a pure function of song time T, so the renderer's virtual clock gives exact frames.
// Lyrics/timing come from /project/lyrics.srt (hand-timed). Text is centred unless a line has a reason not to be.
// Text motion uses motion-design-studio techniques on a song-time clock (the modules themselves are pointer-driven):
//   M01 Kinetic Editorial  — Korean words slide up out of masks
//   M02 Liquid Refraction  — English lines settle out of an SVG turbulence/displacement ripple, and melt away on exit
//   M03 Particle Constellation — ember particles gather into the 'fire' and final-chorus lines, then drift up as sparks
//   M15 Variable Type Organism — tracking breathes on 'Take it slow' and the bridge
//   M16 Lens & Projection  — bridge lines are revealed by a moving circular lens
//   M20 Portal             — the big 'Silk' outline opens through an iris; 'silk off' pops in
import { ease, clamp } from '/assets/implementations/core.js';

const PLATES = ['a', 'macro', 'bridge', 'ribbon', 'night', 'chorus', 'embers', 'frame'];

// Plate timeline: [start, plate, fade-in seconds]. 'black' = no plate.
// Plate timeline lives in /project/shots.json (also read by build_bg.py for the video-plate pass).
let SHOTS = [[0, 'black', 0]];

// Line index (1-based) -> section style.
const SECTION = (n) =>
  n <= 8 ? 'verse' : n <= 12 ? 'pre' : n <= 20 ? 'chorus' : n <= 24 ? 'hook' : n <= 32 ? 'v2' :
  n <= 36 ? 'pre' : n <= 44 ? 'chorus' : n <= 48 ? 'bridge' : n <= 56 ? 'chorus3' : n <= 62 ? 'hook' : 'end';
const EMPH = /^(silhouette|etiquette|night|fire|wild|freedom|underneath)$/i;

const CSS = `
@font-face{font-family:PB;font-weight:900;src:url(/project/fonts/Pretendard-Black.woff2) format("woff2")}
@font-face{font-family:BM;font-style:italic;font-weight:400;src:url(/project/fonts/bodoni-moda-latin-400-italic.woff2) format("woff2")}
@font-face{font-family:BM;font-style:italic;font-weight:800;src:url(/project/fonts/bodoni-moda-latin-800-italic.woff2) format("woff2")}
#t{background:#050405;overflow:hidden;color:#f3ead9}
#t .pl{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;will-change:transform,opacity}
#t .shade{position:absolute;inset:0;background:radial-gradient(60% 46% at 50% 50%,rgba(0,0,0,.55),rgba(0,0,0,0) 70%);opacity:0}
#t .vig{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 50%,rgba(0,0,0,0) 55%,rgba(0,0,0,.7));pointer-events:none}
#t .grain{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:overlay;opacity:.16;image-rendering:pixelated}
#t .big{position:absolute;left:50%;top:50%;font:italic 800 560px/1 BM,serif;color:transparent;-webkit-text-stroke:2px rgba(255,106,42,.45);white-space:nowrap;opacity:0;transform:translate(-50%,-54%)}
#t .title{position:absolute;left:50%;top:50%;font:italic 800 300px/1 BM,serif;color:#efe4d2;white-space:nowrap;opacity:0;transform:translate(-50%,-55%);letter-spacing:-.01em}
#t .ln{position:absolute;left:50%;top:50%;text-align:center;display:none;white-space:nowrap}
#t .row{display:block;position:relative}
#t .ko{font:900 112px/1.12 PB,sans-serif;letter-spacing:-.035em;color:#f5ecdc}
#t .en{font:italic 400 118px/1.08 BM,serif;letter-spacing:-.01em;color:#efe4d2}
#t .mix .en,#t .em{color:#ff6a2a}
#t .ch{display:inline-block;white-space:pre}
#t .mask{display:inline-block;overflow:hidden;vertical-align:top;padding:.1em .03em .18em;margin:-.1em -.03em -.18em}
#t .pc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#t .box{position:absolute;left:50%;top:50%;border:3px solid rgba(239,228,210,.85);opacity:0}
#t .bridge .ko{font-size:68px;color:#fff;letter-spacing:.02em}
#t .bridge .en{font-size:76px;color:#fff}
#t .hook .en{font-size:150px}
#t .hook .ko{font-size:124px}
#t .chorus3 .ch{text-shadow:0 0 28px rgba(255,90,30,.55)}
`;
// vertical (Reels 1080x1920): smaller type, more rows, lines sit a little above centre (clear of the caption UI)
const CSS_V = `
#t.v .ln{top:47%}
#t.v .ko{font-size:96px}
#t.v .en{font-size:104px}
#t.v .hook .en{font-size:128px}
#t.v .hook .ko{font-size:108px}
#t.v .bridge .ko{font-size:72px}
#t.v .bridge .en{font-size:80px}
#t.v .big{font-size:430px;top:47%}
#t.v .title{font-size:280px}
`;
let VERT = false;

function parseSrt(txt) {
  const T = (h, m, s, ms) => +h * 3600 + +m * 60 + +s + +ms / 1000;
  const out = [];
  for (const b of txt.replace(/\r/g, '').trim().split(/\n\s*\n/)) {
    const m = b.match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)\s*\n([\s\S]*)/);
    if (m) out.push({ s: T(m[1], m[2], m[3], m[4]), e: T(m[5], m[6], m[7], m[8]), text: m[9].trim().replace(/\n/g, ' ') });
  }
  out.sort((a, b) => a.s - b.s);
  // overlapping cues: a line leaves when the next one arrives
  out.forEach((l, i) => { const nx = out[i + 1]; l.out = nx ? Math.min(l.e, nx.s - 0.02) : l.e; });
  return out;
}

const isKo = (c) => /[ㄱ-힝]/.test(c);
const estW = (t) => [...t].reduce((a, c) => a + (/[가-힣]/.test(c) ? 0.9 : c === ' ' ? 0.27 : 0.46), 0) * 100;
function splitMid(t) { const mid = t.length / 2; let best = -1; for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)]; }
function rowsOf(text, n) {
  if (VERT) {
    let rows = [text]; let c = -1;
    for (let i = text.indexOf(', '); i >= 0; i = text.indexOf(', ', i + 1)) if (c < 0 || Math.abs(i - text.length / 2) < Math.abs(c - text.length / 2)) c = i;
    if (c > 3 && c < text.length - 4 && estW(text) > 900) rows = [text.slice(0, c + 1), text.slice(c + 2)];
    return rows.flatMap((r) => (estW(r) > 920 ? splitMid(r) : [r]));
  }
  if (n === 7 || text.length > 27) {
    const c = text.indexOf(', ');
    if (c > 6 && c < text.length - 6) return [text.slice(0, c + 1), text.slice(c + 2)];
    if (text.length > 30) { const mid = text.length / 2; let best = -1; for (let i = 0; i < text.length; i++) if (text[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; return [text.slice(0, best), text.slice(best + 1)]; }
  }
  return [text];
}

function el(tag, cls, parent, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }

const SVGNS = 'http://www.w3.org/2000/svg';
function buildLine(root, line, n, defs) {
  const sec = SECTION(n);
  // M02: one turbulence/displacement filter per line
  const f = document.createElementNS(SVGNS, 'filter'); f.id = 'liq' + n;
  for (const [k, v] of [['x', '-15%'], ['y', '-40%'], ['width', '130%'], ['height', '180%']]) f.setAttribute(k, v);
  const turb = document.createElementNS(SVGNS, 'feTurbulence');
  turb.setAttribute('type', 'fractalNoise'); turb.setAttribute('baseFrequency', '0.011 0.03'); turb.setAttribute('numOctaves', '2'); turb.setAttribute('seed', String(n)); turb.setAttribute('result', 'nz');
  const disp = document.createElementNS(SVGNS, 'feDisplacementMap');
  disp.setAttribute('in', 'SourceGraphic'); disp.setAttribute('in2', 'nz'); disp.setAttribute('scale', '0'); disp.setAttribute('xChannelSelector', 'R'); disp.setAttribute('yChannelSelector', 'G');
  f.append(turb, disp); defs.appendChild(f);
  const ln = el('div', 'ln ' + sec, root);
  const hasKo = /[가-힣]/.test(line.text), hasEn = /[A-Za-z]/.test(line.text);
  if (hasKo && hasEn) ln.classList.add('mix');
  const letters = [];
  let part = 0;
  const rows = rowsOf(line.text, n).map((rt, ri) => {
    const row = el('span', 'row', ln);
    // group into script runs
    let run = null, runKo = null;
    for (const word of rt.split(/(\s+)/)) {
      if (!word) continue;
      const ko = /[가-힣]/.test(word) || (/^\s+$/.test(word) && runKo);
      if (!run || ko !== runKo) { run = el('span', ko ? 'ko' : 'en', row); runKo = ko; }
      const wspan = el('span', (EMPH.test(word.replace(/[^A-Za-z]/g, '')) ? 'em ' : '') + (ko && /\S/.test(word) ? 'mask' : ''), run);
      for (const ch of word) { const c = el('span', 'ch', wspan, ch); c.dataset.ko = isKo(ch) ? 1 : 0; letters.push({ c, ri, part }); }
      if (/,$/.test(word)) part = 1;
    }
    return row;
  });
  let box = null;
  if (n === 25 || n === 26) box = el('div', 'box', root);
  return { ln, rows, letters, sec, n, box, line, turb, disp, parts: null };
}

export function mount(stage, opts = {}) {
  const offset = Number(opts.songOffset || 0);
  const textOnly = opts.layer === 'text'; // video plates are composited later by build_bg.py
  const SW = stage.clientWidth || 1920, SH = stage.clientHeight || 1080;
  VERT = SH > SW; if (VERT) stage.classList.add('v');
  const style = el('style', null, document.head); style.textContent = CSS + (VERT ? CSS_V : '');
  stage.innerHTML = '';
  const imgs = {}; const loads = [];
  for (const k of PLATES) {
    const im = el('img', 'pl', stage); im.src = '/project/plates/' + k + '.jpg'; imgs[k] = im;
    loads.push(im.decode().catch(() => {}));
  }
  if (textOnly) stage.style.background = 'transparent';
  const grain = el('canvas', 'grain', stage); if (textOnly) grain.style.display = 'none'; grain.width = 480; grain.height = 270;
  const gctx = grain.getContext('2d'); const tiles = [];
  for (let k = 0; k < 6; k++) { const id = gctx.createImageData(480, 270); let s = 1234 + k * 999; for (let i = 0; i < id.data.length; i += 4) { s = s * 16807 % 2147483647; const v = s % 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } tiles.push(id); }
  const shade = el('div', 'shade', stage);
  const big = el('div', 'big', stage, 'Silk');
  const title = el('div', 'title', stage, 'Silk');
  const svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.position = 'absolute';
  const defs = document.createElementNS(SVGNS, 'defs'); svg.appendChild(defs); stage.appendChild(svg);
  const pc = el('canvas', 'pc', stage); pc.width = SW; pc.height = SH; const pctx = pc.getContext('2d');
  const textRoot = el('div', null, stage); textRoot.style.cssText = 'position:absolute;inset:0';
  el('div', 'vig', stage);

  let lines = [], built = [];
  const shotsP = fetch('/project/shots.json').then((r) => r.json()).then((j) => { SHOTS = j.shots; });
  const srt = fetch('/project/lyrics.srt').then((r) => r.text()).then((t) => { lines = parseSrt(t); built = lines.map((l, i) => buildLine(textRoot, l, i + 1, defs)); });
  const SPARK = (b) => b.sec === 'chorus3' || /fire underneath/i.test(b.line.text);
  // M03: sample letter boxes in the line's resting layout, then seed particles that gather into them
  function measure() {
    const sr = stage.getBoundingClientRect();
    let seed = 99;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (const b of built) {
      b.ln.style.display = 'block'; b.ln.style.transform = 'translate(-50%,-50%)';
      b.fit = Math.min(1, (SW * 0.9) / Math.max(1, b.ln.offsetWidth));
      if (!SPARK(b)) { b.ln.style.display = 'none'; continue; }
      b.ln.style.transform = `translate(-50%,-50%) scale(${b.fit})`; b.ln.style.opacity = '1';
      const boxes = b.letters.filter(({ c }) => /\S/.test(c.textContent)).map(({ c }) => { const r = c.getBoundingClientRect(); return [r.left - sr.left, r.top - sr.top, r.width, r.height]; });
      b.ln.style.display = 'none';
      b.parts = Array.from({ length: 240 }, () => {
        const [x, y, w, h] = boxes[Math.floor(rnd() * boxes.length)];
        const tx = x + w * (0.15 + 0.7 * rnd()), ty = y + h * (0.25 + 0.6 * rnd());
        return { tx, ty, sx: tx + (rnd() - 0.5) * 620, sy: ty + 220 + rnd() * 320, r: 1.1 + rnd() * 2.2, ph: rnd() * 6.28, sp: 0.6 + rnd() * 0.9, d: rnd() * 0.35 };
      });
    }
  }

  function plateAt(T) {
    let i = 0; for (let k = 0; k < SHOTS.length; k++) if (SHOTS[k][0] <= T) i = k;
    return i;
  }
  function hookGate(T) {
    // "Silk on, silk off": plate on for the first half of the line, off for the second
    const l = lines.find((x) => /^Silk on, silk off/i.test(x.text) && T >= x.s && T < x.out + 0.4);
    if (!l) return 1;
    return T < (l.s + l.out) / 2 ? 1 : 0.08;
  }

  function render(T) {
    // ---- plates
    const si = plateAt(T);
    const [s0, key0, fade] = SHOTS[si];
    const prev = si > 0 ? SHOTS[si - 1] : null;
    const shotEnd = SHOTS[si + 1] ? SHOTS[si + 1][0] : 195;
    const alpha = fade > 0 ? ease.inOutCubic(clamp((T - s0) / fade)) : 1;
    for (const k of PLATES) imgs[k].style.opacity = '0';
    const show = (keyRaw, a, start, end, idx) => {
      if (keyRaw === 'black' || a <= 0) return;
      const hook = keyRaw.startsWith('hook:');
      const key = hook ? keyRaw.slice(5) : keyRaw;
      const im = imgs[key]; const p = clamp((T - start) / Math.max(1, end - start));
      const dir = idx % 2 ? 1 : -1;
      const sc = 1.04 + 0.07 * p + (hook ? 0.03 * Math.sin(T * 1.2) : 0);
      const punch = lines.length && T >= 173.8 && T < 174.8 ? 0.06 * (1 - ease.outCubic(clamp((T - 173.8) / 0.4))) : 0;
      im.style.transform = `translate(${(dir * (p - 0.5) * 2.2).toFixed(3)}%,${(-0.6 * p).toFixed(3)}%) scale(${(sc + punch).toFixed(4)})`;
      im.style.opacity = String((a * (hook ? hookGate(T) : 1)).toFixed(3));
      im.style.filter = key === 'bridge' ? 'brightness(.7) contrast(1.15)' : '';
    };
    if (prev && alpha < 1) show(prev[1], 1, prev[0], s0, si - 1);
    show(key0, alpha, s0, shotEnd, si);
    if (prev && alpha < 1 && prev[1] !== 'black' && key0 !== 'black') {
      const pk = prev[1].replace('hook:', '');
      if (pk !== key0.replace('hook:', '')) imgs[pk].style.opacity = String((1 - alpha).toFixed(3));
    }
    if (key0 === 'black' && prev) { const pk = prev[1].replace('hook:', ''); if (pk !== 'black') { show(prev[1], 1 - alpha, prev[0], s0, si - 1); } }

    if (textOnly) for (const k of PLATES) imgs[k].style.opacity = '0';
    // ---- grain
    if (!textOnly) gctx.putImageData(tiles[Math.floor(T * 24) % tiles.length], 0, 0);

    // ---- title cards
    const tIn = clamp((T - 5.5) / 2.2), tOut = clamp((T - 12.6) / 1.2);
    const eIn = clamp((T - 189.2) / 2.0), eOut = clamp((T - 192.6) / 1.8);
    const tv = T < 20 ? ease.outCubic(tIn) * (1 - ease.inOutCubic(tOut)) : ease.outCubic(eIn) * (1 - ease.inOutCubic(eOut));
    title.style.opacity = tv.toFixed(3);
    const tb = T < 20 ? (1 - tIn) * 18 + tOut * 10 : (1 - eIn) * 18 + eOut * 10;
    title.style.filter = `blur(${tb.toFixed(2)}px)`;
    title.style.letterSpacing = `${(0.06 * (1 - ease.outCubic(T < 20 ? tIn : eIn)) - 0.01).toFixed(3)}em`;

    // ---- lyric lines
    let anyText = 0, bigOn = 0, bigIn = 0;
    pctx.clearRect(0, 0, SW, SH);
    built.forEach((b, i) => {
      const L = b.line; const u = T - L.s; const o = T - L.out;
      if (b.parts) drawSparks(b, T);
      if (u < -0.05 || o > 0.45) { if (b.ln.style.display !== 'none') b.ln.style.display = 'none'; if (b.box) b.box.style.opacity = '0'; return; }
      b.ln.style.display = 'block';
      const vis = 1 - clamp(o / 0.4);
      anyText = Math.max(anyText, Math.min(clamp(u / 0.3), vis));
      if (/^Silk, silk/i.test(L.text)) { bigOn = Math.max(bigOn, Math.min(clamp(u / 0.6), vis) * (1 + 0.08 * clamp(u / (L.out - L.s)))); bigIn = Math.max(bigIn, clamp(u / 0.7)); }
      let tf = 'translate(-50%,-50%)' + (b.fit < 1 ? ` scale(${b.fit.toFixed(4)})` : '');
      if (b.n === 8) tf += ` rotate(${(-6 * ease.inOutCubic(clamp((u - 0.55) / 0.6))).toFixed(3)}deg)`;
      if (b.sec === 'chorus3' || b.sec === 'chorus') tf += ` scale(${(1 + 0.025 * clamp(u / 3)).toFixed(4)})`;
      const exitY = -14 * ease.outCubic(clamp(o / 0.4));
      b.ln.style.transform = tf + ` translateY(${exitY.toFixed(2)}px)`;
      b.ln.style.opacity = vis.toFixed(3);
      // M02 ripple: strong on entry, settles, returns as the line melts away
      const liquid = b.sec !== 'hook' && b.sec !== 'bridge' && /[A-Za-z]/.test(L.text);
      const dsc = liquid ? 58 * (1 - ease.outCubic(clamp(u / 0.95))) + 80 * ease.inOutCubic(clamp(o / 0.4)) : 0;
      let fl = '';
      if (dsc > 0.4) { b.disp.setAttribute('scale', dsc.toFixed(2)); b.turb.setAttribute('baseFrequency', `${(0.010 + 0.004 * Math.sin(T * 0.9 + b.n)).toFixed(4)} ${(0.03 + 0.008 * Math.cos(T * 0.7)).toFixed(4)}`); fl += `url(#liq${b.n}) `; }
      if (o > 0) fl += `blur(${(10 * clamp(o / 0.4)).toFixed(2)}px)`;
      b.ln.style.filter = fl.trim();
      // M16 lens reveal for the bridge
      if (b.sec === 'bridge') { const lp = ease.inOutCubic(clamp(u / 1.7)); b.ln.style.clipPath = lp >= 1 ? '' : `circle(${(14 + 170 * lp ** 4).toFixed(2)}% at ${(-12 + 124 * lp).toFixed(2)}% 50%)`; }
      // M15 breathing tracking
      if (b.n === 6) b.ln.style.letterSpacing = `${(0.2 * (1 - ease.outCubic(clamp(u / (L.out - L.s))))).toFixed(4)}em`;
      else if (b.sec === 'bridge') b.ln.style.letterSpacing = `${(0.03 + 0.03 * Math.sin(T * 1.3)).toFixed(4)}em`;
      // rows (line 7 crosses in from opposite sides)
      b.rows.forEach((r, ri) => {
        if (b.n === 7) { const p = ease.outCubic(clamp((u - ri * 0.45) / 0.7)); const x = (ri ? 1 : -1) * ((VERT ? 50 : 150) + (1 - p) * 220); r.style.transform = `translateX(${x.toFixed(1)}px)`; r.style.opacity = p.toFixed(3); }
        else r.style.transform = '';
      });
      // letters
      const N = b.letters.length; const dur = L.out - L.s; const span = Math.min(0.55, Math.max(0.12, dur * 0.25)); const pin = Math.min(0.42, Math.max(0.18, dur * 0.3));
      b.letters.forEach(({ c, ri, part }, k) => {
        const ko = c.dataset.ko === '1';
        let st = k / Math.max(1, N - 1) * span;
        if (b.n === 7) st = 0;
        const p = clamp((u - st) / (b.sec === 'bridge' ? 0.9 : pin));
        let t = '', op = 1, bl = 0;
        if (b.sec === 'hook') {
          op = u >= st * 0.4 ? 1 : 0;
          t = `translateY(${((1 - ease.outCubic(clamp(u / 0.18))) * 26).toFixed(1)}px)`;
          if (/^Silk on, silk off/i.test(L.text)) { const half = (L.s + L.out) / 2; op = part === 0 ? (T < half ? 1 : 0.22) : (T >= half ? 1 : 0); if (part === 1 && T >= half) t = `scale(${(1 + 0.35 * (1 - ease.outExpo(clamp((T - half) / 0.3)))).toFixed(3)})`; }
        } else if (b.sec === 'bridge') {
          op = ease.inOutCubic(p); bl = (1 - p) * 6;
        } else if (ko) {
          // M01: slide up out of the word mask
          const q = ease.outCubic(clamp((u - st) / 0.5));
          op = 1; t = `translateY(${((1 - q) * 118).toFixed(1)}%)`;
        } else {
          op = ease.outCubic(p); bl = (1 - p) * 14;
          const fl = (b.sec === 'chorus' || b.sec === 'chorus3' || b.sec === 'pre') ? Math.sin(T * 2.1 + k * 0.42) * 5 : 0;
          t = `translateY(${((1 - ease.outCubic(p)) * 22 + fl).toFixed(1)}px)`;
        }
        if (b.parts) op *= clamp((u - 0.12) / 0.35);
        c.style.opacity = op.toFixed(3); c.style.transform = t; c.style.filter = bl > 0.05 ? `blur(${bl.toFixed(2)}px)` : '';
      });
      // V2: the box that twists (25) and breaks (26)
      if (b.box) {
        const w = b.ln.offsetWidth * (b.fit || 1) + (VERT ? 70 : 120), h = b.ln.offsetHeight * (b.fit || 1) + 80;
        b.box.style.width = w + 'px'; b.box.style.height = h + 'px';
        if (b.n === 25) { const tw = ease.inOutCubic(clamp(u / (L.out - L.s))); b.box.style.transform = `translate(-50%,-50%) rotate(${(-9 * tw).toFixed(2)}deg) skewX(${(6 * tw).toFixed(2)}deg)`; b.box.style.opacity = (clamp(u / 0.25) * vis).toFixed(3); }
        else { const br = ease.outExpo(clamp(u / 0.6)); b.box.style.transform = `translate(-50%,-50%) rotate(-9deg) scale(${(1 + br * 1.6).toFixed(3)})`; b.box.style.opacity = ((1 - br) * 0.9).toFixed(3); }
      }
    });
    shade.style.opacity = (anyText * 0.9).toFixed(3);
    big.style.opacity = (Math.min(1, bigOn) * 0.9).toFixed(3);
    big.style.clipPath = bigIn >= 1 || bigOn <= 0 ? '' : `circle(${(80 * ease.outExpo(bigIn)).toFixed(2)}% at 50% 50%)`; // M20 iris
    big.style.transform = `translate(-50%,-54%) scale(${(0.96 + 0.08 * Math.max(0, bigOn - 1) * 12).toFixed(4)})`;
  }

  function drawSparks(b, T) {
    const L = b.line, t0 = L.s - 0.75, e = T - L.out;
    if (T < t0 || e > 1.6) return;
    for (const q of b.parts) {
      const cv = ease.outCubic(clamp((T - t0 - q.d) / 0.95));
      let x = q.sx + (q.tx - q.sx) * cv + Math.sin(T * 3 + q.ph) * 3 * (1 - cv);
      let y = q.sy + (q.ty - q.sy) * cv;
      let a = clamp((T - t0 - q.d) / 0.25) * (cv < 1 ? 1 : 0.45 + 0.25 * Math.sin(T * 5 + q.ph));
      if (e > 0) { y -= (e * e * 110 + e * 70) * q.sp; x += Math.sin(e * 2.4 + q.ph) * 24 * e; a *= 1 - clamp(e / 1.6); }
      if (a <= 0.01) continue;
      pctx.fillStyle = `rgba(255,120,45,${(a * 0.18).toFixed(3)})`; pctx.beginPath(); pctx.arc(x, y, q.r * 3.2, 0, 6.283); pctx.fill();
      pctx.fillStyle = `rgba(255,${190 + Math.round(40 * Math.sin(q.ph))},120,${a.toFixed(3)})`; pctx.beginPath(); pctx.arc(x, y, q.r, 0, 6.283); pctx.fill();
    }
  }

  let raf = 0;
  const tick = (now) => { render(offset + now / 1000); raf = requestAnimationFrame(tick); };
  const ready = Promise.all([srt, shotsP, ...loads])
    .then(() => Promise.all([
      document.fonts.load('900 112px PB', '검은조명아래번진'),
      document.fonts.load('italic 400 118px BM', 'silhouette'),
      document.fonts.load('italic 800 300px BM', 'Silk'),
    ]))
    .then(() => { measure(); render(offset); raf = requestAnimationFrame(tick); });
  return { ready, render, destroy() { cancelAnimationFrame(raf); stage.innerHTML = ''; style.remove(); } };
}
