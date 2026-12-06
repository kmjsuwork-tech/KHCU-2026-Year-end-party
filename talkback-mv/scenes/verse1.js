// TALK BACK — verse 1, lines 1–4. Typography-only layer on black, 1920x1080.
// Built on motion-design-studio: core.js easing/rng, M01 mask slide, M02 displacement,
// M04 RGB-split glitch, plus a serif/expanded-chrome mix and a single paparazzi flash.
// Every frame is a pure function of song time, so the renderer's virtual clock gives exact frames.
import { ease, clamp, rng } from '/assets/implementations/core.js';
const inCubic = (t) => t * t * t; // core.js has no ease-in curve

// Song-time cues in seconds. Estimated from pitch tracking + a 107.7 BPM beat grid; adjust by ear.
export const CUES = {
  l1: { words: [17.48, 19.71, 20.83], airPeak: 21.1, exit: 22.2 },
  l2: { words: [22.6, 23.06, 24.17], echoes: [24.73, 25.29, 25.84], cut: 26.4 },
  l3: { words: [26.96, 27.51, 28.07, 28.63], turn: 29.19, whip: 29.62 },
  l4: { words: [30.1, 30.86, 31.97], flash: 34.2, black: 34.75 },
};

const CSS = `
#t{background:#080808;overflow:hidden;color:#f2eeec}
#t .line{position:absolute;left:150px;transform-origin:0 50%}
#t .row{display:block;white-space:nowrap}
#t .mask{display:inline-block;overflow:hidden;vertical-align:top;padding:.1em .08em .16em;margin:-.1em -.08em -.16em}
#t .in{display:inline-block}
#t .ko{font-family:'Black Han Sans',sans-serif;letter-spacing:-.01em;line-height:1.15}
#t .serif{font-family:'Playfair Display',serif;font-style:italic;font-weight:400;line-height:1.1}
#t .wide{font-family:'Archivo Variable',sans-serif;font-weight:900;font-stretch:125%;letter-spacing:-.02em;line-height:1.05}
#t .ca{position:relative;display:inline-block}
#t .ca>span{display:block}
#t .ca>.r,#t .ca>.c{position:absolute;left:0;top:0;mix-blend-mode:screen}
#t .ca>.r{color:#ff2a4a}#t .ca>.c{color:#22e6ff}
#t .chrome{background:linear-gradient(180deg,#fdfdfd 0%,#d9d9d9 34%,#5a5a5a 50%,#e4e4e4 68%,#8a8a8a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 16px rgba(255,255,255,.22))}
#t .echo{color:transparent;-webkit-text-stroke:2px rgba(236,232,230,.75)}
#t .flash{position:absolute;left:1500px;top:180px;width:400px;height:400px;margin:-200px 0 0 -200px;border-radius:50%;background:radial-gradient(circle,#fff 0 30%,rgba(255,255,255,.85) 45%,rgba(255,255,255,0) 70%);opacity:0}
`;

function make(tag, cls, text, parent) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}
// Word inside a mask (M01). With ca=true it carries red/cyan copies for chromatic aberration (M04).
function word(parent, text, cls, ca = false) {
  const m = make('span', 'mask', null, parent);
  const i = make('span', 'in', null, m);
  if (!ca) { i.classList.add(...cls.split(' ')); i.textContent = text; return { m, i }; }
  const box = make('span', 'ca ' + cls.replace('chrome', '').trim(), null, i);
  const r = make('span', 'r', text, box), c = make('span', 'c', text, box);
  const main = make('span', cls.includes('chrome') ? 'chrome' : '', text, box);
  return { m, i, r, c, main };
}
function space(parent) { make('span', null, '\u00A0', parent); } // a collapsible ' ' vanished between inline-blocks

// Slam in fast, then settle: 0.3 s ease-out-expo from below the mask.
const slam = (T, t0, dur = 0.3) => (T < t0 ? 1.15 : (1 - ease.outExpo(clamp((T - t0) / dur))) * 1.15);
const setCA = (w, dx, a = 0.75) => {
  if (!w.r) return;
  w.r.style.transform = `translateX(${dx}px)`; w.c.style.transform = `translateX(${-dx}px)`;
  w.r.style.opacity = w.c.style.opacity = String(dx === 0 ? 0 : a);
};

export function mount(stage, opts = {}) {
  const offset = opts.songOffset ?? 16.5; // song second shown at render time 0
  const style = make('style', null, CSS, document.head);
  const loads = ['black-han-sans/400.css', 'playfair-display/400-italic.css', 'archivo/wdth.css'].map((h) => {
    const l = make('link', null, null, document.head); l.rel = 'stylesheet'; l.href = '/project/fonts/' + h;
    return new Promise((r) => { l.onload = r; l.onerror = r; });
  });

  // SVG displacement filter for line 1 (M02 technique, driven by time instead of pointer).
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.position = 'absolute';
  svg.innerHTML = '<filter id="air" x="-10%" y="-60%" width="120%" height="220%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
  stage.appendChild(svg);
  const turb = svg.querySelector('feTurbulence'), disp = svg.querySelector('feDisplacementMap');

  // Line 1 — Korean, mask rise, air shimmer.
  const L1 = make('div', 'line', null, stage); L1.style.top = '430px'; L1.style.filter = 'url(#air)';
  const r1 = make('div', 'row ko', null, L1); r1.style.fontSize = '132px';
  const w1 = ['들어서자', '바뀌는', '공기'].map((t, i, a) => { const w = word(r1, t, 'ko'); if (i < a.length - 1) space(r1); return w; });

  // Line 2 — serif italic over expanded chrome, echoes of "the routine".
  const L2 = make('div', 'line', null, stage); L2.style.top = '150px';
  const r2a = make('div', 'row serif', null, L2); r2a.style.fontSize = '92px';
  const w2a = [word(r2a, 'Everybody', 'serif')]; space(r2a); w2a.push(word(r2a, 'knows', 'serif'));
  const r2b = make('div', 'row wide', null, L2); r2b.style.fontSize = '148px'; r2b.style.marginTop = '6px';
  const w2b = word(r2b, 'the routine', 'wide chrome', true);
  const echoes = [0.75, 0.45, 0.22].map((op) => {
    const row = make('div', 'row wide', null, L2); row.style.fontSize = '148px'; row.style.opacity = String(op); row.style.marginTop = '-12px';
    return word(row, 'the routine', 'wide echo');
  });

  // Line 3 — slide in from the right, "LOOK MY WAY" turns away in 3D.
  const L3 = make('div', 'line', null, stage); L3.style.top = '330px';
  const r3a = make('div', 'row serif', null, L3); r3a.style.fontSize = '92px';
  const w3a = [word(r3a, 'But you', 'serif')]; space(r3a); w3a.push(word(r3a, "don't even", 'serif'));
  const r3b = make('div', 'row wide', null, L3); r3b.style.fontSize = '150px'; r3b.style.marginTop = '10px';
  r3b.style.transformOrigin = '0 50%';
  const w3b = [word(r3b, 'LOOK', 'wide chrome', true)]; space(r3b); w3b.push(word(r3b, 'MY WAY', 'wide chrome', true));
  L3.style.perspective = '1200px';

  // Line 4 — Korean, nervous RGB-split glitch, then one flash burns it out.
  const L4 = make('div', 'line', null, stage); L4.style.top = '330px';
  const r4a = make('div', 'row ko', null, L4); r4a.style.fontSize = '128px';
  const w4a = [word(r4a, '그 무심한', 'ko')]; space(r4a); w4a.push(word(r4a, '눈빛이', 'ko'));
  const r4b = make('div', 'row ko', null, L4); r4b.style.fontSize = '168px'; r4b.style.marginTop = '24px';
  const w4b = word(r4b, '신경 쓰여', 'ko', true);
  const flash = make('div', 'flash', null, stage);

  const show = (e, on) => { e.style.visibility = on ? 'visible' : 'hidden'; };

  function render(T) {
    const { l1, l2, l3, l4 } = CUES;
    // ---- line 1
    const on1 = T >= l1.words[0] - 0.05 && T < l1.exit + 0.4; show(L1, on1);
    if (on1) {
      w1.forEach((w, i) => { w.i.style.transform = `translateY(${slam(T, l1.words[i], 0.4) * 100}%)`; });
      // shimmer rises as "공기" lands, peaks, then calms; exit boils it away
      const rise = clamp((T - l1.words[2]) / (l1.airPeak - l1.words[2]));
      const calm = clamp((T - l1.airPeak) / 0.9);
      let s = 26 * ease.outCubic(rise) * (1 - 0.75 * ease.inOutCubic(calm));
      const ex = clamp((T - l1.exit) / 0.35);
      s += 90 * ease.inOutCubic(ex);
      disp.setAttribute('scale', s.toFixed(2));
      turb.setAttribute('baseFrequency', `${(0.006 + 0.002 * Math.sin(T * 1.7)).toFixed(4)} ${(0.018 + 0.006 * Math.sin(T * 2.3)).toFixed(4)}`);
      L1.style.opacity = String(1 - ex);
      L1.style.transform = `translateY(${(-18 * ex).toFixed(1)}px)`;
    }
    // ---- line 2
    const on2 = T >= l2.words[0] - 0.05 && T < l2.cut; show(L2, on2);
    if (on2) {
      w2a[0].i.style.transform = `translateY(${slam(T, l2.words[0]) * 100}%)`;
      w2a[1].i.style.transform = `translateY(${slam(T, l2.words[1]) * 100}%)`;
      w2b.i.style.transform = `translateY(${slam(T, l2.words[2], 0.35) * 100}%)`;
      setCA(w2b, 3);
      echoes.forEach((e, i) => { e.i.style.transform = `translateY(${slam(T, l2.echoes[i], 0.28) * 100}%)`; });
      const push = clamp((T - l2.words[0]) / (l2.cut - l2.words[0]));
      L2.style.transform = `scale(${(1 + 0.035 * push).toFixed(4)})`; // slow drift between slams
    }
    // ---- line 3
    const on3 = T >= l3.words[0] - 0.05 && T < l3.whip + 0.32; show(L3, on3);
    if (on3) {
      const all = [w3a[0], w3a[1], w3b[0], w3b[1]];
      all.forEach((w, i) => {
        const p = clamp((T - l3.words[i]) / 0.3), k = ease.outExpo(p);
        w.i.style.transform = `translateX(${((1 - k) * 260).toFixed(1)}px)`;
        w.i.style.filter = p < 1 ? `blur(${((1 - k) * 14).toFixed(1)}px)` : 'none';
        w.i.style.opacity = T < l3.words[i] ? '0' : String(clamp(p * 4));
      });
      // turn away: "don't even look my way"
      const turn = ease.inOutCubic(clamp((T - l3.turn) / 0.36));
      r3b.style.transform = `rotateY(${(62 * turn).toFixed(2)}deg)`; // positive: right edge recedes, turning away
      r3b.style.opacity = String(1 - 0.45 * turn);
      w3b.forEach((w) => setCA(w, 3 + 11 * turn));
      // whip exit to the left with blur
      const wp = inCubic(clamp((T - l3.whip) / 0.3));
      L3.style.transform = `translateX(${(-2300 * wp).toFixed(1)}px)`;
      L3.style.filter = wp > 0 ? `blur(${(26 * wp).toFixed(1)}px)` : 'none';
    }
    // ---- line 4
    const on4 = T >= l4.words[0] - 0.05 && T < l4.flash + 0.3; show(L4, on4);
    if (on4) {
      w4a.forEach((w, i) => { w.i.style.transform = `translateY(${slam(T, l4.words[i], 0.4) * 100}%)`; });
      w4b.i.style.transform = `translateY(${slam(T, l4.words[2], 0.3) * 100}%)`;
      if (T >= l4.words[2]) {
        // nervous jitter: strong at first, settling to a small tremor; changes 15 times a second
        const step = Math.floor(T * 15), r = rng(1000 + step);
        const amp = 2 + 30 * Math.exp(-(T - l4.words[2]) / 0.7);
        setCA(w4b, (r() - 0.5) * 2 * amp, 0.8);
        w4b.main.style.transform = `translateX(${((r() - 0.5) * amp * 0.5).toFixed(1)}px)`;
        const band = 20 + r() * 60;
        w4b.r.style.clipPath = `inset(${band.toFixed(0)}% 0 ${(100 - band - 18).toFixed(0)}% 0)`;
        const band2 = 10 + r() * 70; // a second torn slice on the cyan copy
        w4b.c.style.clipPath = `inset(${band2.toFixed(0)}% 0 ${(100 - band2 - 14).toFixed(0)}% 0)`;
      } else setCA(w4b, 0);
      // flash burn: text over-exposes as the flash peaks
      const burn = clamp((T - l4.flash) / 0.12);
      L4.style.filter = burn > 0 ? `brightness(${(1 + 3 * burn).toFixed(2)}) blur(${(6 * burn).toFixed(1)}px)` : 'none';
    }
    // ---- single flash (one bright event, well under 3 flashes per second)
    const f = T - l4.flash;
    if (f >= 0 && T < l4.black) {
      const grow = ease.outExpo(clamp(f / 0.14));
      flash.style.opacity = String(f < 0.3 ? 1 : 1 - clamp((f - 0.3) / (l4.black - l4.flash - 0.3)));
      flash.style.transform = `scale(${(0.2 + 11 * grow).toFixed(3)})`;
    } else flash.style.opacity = '0';
  }

  let raf = 0;
  const tick = (now) => { render(offset + now / 1000); raf = requestAnimationFrame(tick); };
  const ready = Promise.all(loads)
    .then(() => Promise.all([
      document.fonts.load('132px "Black Han Sans"', '들어서자바뀌는공기그무심한눈빛이신경쓰여'),
      document.fonts.load('italic 400 92px "Playfair Display"', "Everybody knows But you don't even"),
      document.fonts.load('900 148px "Archivo Variable"', 'the routine LOOK MY WAY'),
    ]))
    .then(() => { render(offset); raf = requestAnimationFrame(tick); });

  return {
    ready,
    render,
    destroy() { cancelAnimationFrame(raf); stage.innerHTML = ''; style.remove(); },
  };
}
