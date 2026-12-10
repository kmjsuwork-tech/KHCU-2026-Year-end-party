// DARE — kinetic typography for pre-chorus + chorus 1 (song 21.50–46.75 s = 25.25 s, the length of bg_chorus.mp4).
// Every frame is a pure function of SONG time T (seconds), so it lines up with DARE.srt and the audio.
// Timing comes from DARE.srt (Whisper word timestamps, matched to the lyric sheet).
// Type: English = Instrument Serif Italic; Korean = Pretendard Black.
// Chants (NOT MINE / LET GO) = Instrument Serif (roman) caps, orange. Centred unless a line has a reason.
// Instrument Serif has one weight and no width axis, so motion uses scale, tracking, opacity and blur.
// Motion language (kept restrained on purpose): words rise out of masks, letters come into focus from a soft blur
// while tracking settles, lines dissolve out with a slight lift and opened tracking. Long expo ease-outs, no bounce,
// no RGB split, no spinning letters. Signature moments (hairline, frame, release) stay thin and quiet.
//
// Background (bg_chorus.mp4, the 5 joined clips re-timed so the pictures land on the words):
//   21.50–28.62 clip1 shattered tunnel   pre-chorus: walking a strange road toward the light
//   28.62–34.36 clip2 glowing wire frame "draw your lines / NOT MINE / fit the frame"
//   34.36–37.70 clip3 frame explodes     "네가 정한 세상 밖에" breaks out as the frame bursts; "Nothing has to stay the same"
//   37.70–41.98 clip4 grid cage→tunnel   "Let the distance grow / LET GO / open air"
//   41.98–46.75 clip5 tunnel→horizon     "어디에도 속하지 않아", the horizon opens on "Find me if you dare"
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  out3: (t) => 1 - (1 - t) ** 3,
  in3: (t) => t * t * t,
  io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  outExpo: (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t)),
  inOutQuint: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2),
};
export const WINDOW = [21.5, 56.8]; // pre-chorus + chorus 1 + the start of the chant (clips 6–7 appended), fades out at the end
export const BURST = 34.6; // the frame explosion in the background

export const LINES = [
  { s: 21.50, e: 23.48, t: '낯선 길도 내겐 익숙해', k: 'rise' },
  { s: 23.52, e: 25.42, t: 'No reason to explain', k: 'soft' },
  { s: 25.46, e: 26.86, t: '소리 없이 멀어지는', k: 'recede' },
  { s: 26.90, e: 28.58, t: 'All the words you never say', k: 'unsaid' },
  { s: 28.62, e: 30.92, t: 'You can draw your lines', k: 'draw' },
  { s: 30.96, e: 32.32, t: 'NOT MINE', k: 'chant' },
  { s: 32.36, e: 34.32, t: "I won't move to fit the frame", k: 'frame' },
  { s: 34.36, e: 35.96, t: '네가 정한 세상 밖에', k: 'outside' },
  { s: 36.00, e: 37.66, t: 'Nothing has to stay the same', k: 'shatter' },
  { s: 37.70, e: 39.21, t: 'Let the distance grow', k: 'grow' },
  { s: 39.25, e: 39.92, t: 'LET GO', k: 'chant' },
  { s: 39.96, e: 41.94, t: 'I can feel the open air', k: 'air' },
  { s: 41.98, e: 43.92, t: '어디에도 속하지 않아', k: 'drift' },
  { s: 43.96, e: 46.47, t: 'Find me if you dare', k: 'dare' },
  // chant: call (italic, cream) and response (NOT MINE, orange). The held NOT MINE echoes three times in the vocal.
  { s: 46.12, e: 48.50, t: 'YOUR LINES', k: 'call' },
  { s: 48.62, e: 55.10, t: 'NOT MINE', k: 'chant', echo: [50.20, 51.94, 53.68] },
  { s: 55.28, e: 56.10, t: 'YOUR TIME', k: 'call' },
  { s: 56.22, e: 58.70, t: 'NOT MINE', k: 'chant' },
];

const CSS = `
@font-face{font-family:ISI;src:url(/project/fonts/InstrumentSerif-Italic.woff2) format("woff2")}
@font-face{font-family:ISR;src:url(/project/fonts/InstrumentSerif-Regular.woff2) format("woff2")}
@font-face{font-family:PB;font-weight:900;src:url(/project/fonts/Pretendard-Black.woff2) format("woff2")}
#t{background:#05070a;overflow:hidden;color:#f3ece2;font-synthesis:none}
#t .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#t .shade{position:absolute;inset:0;background:radial-gradient(58% 42% at 50% 50%,rgba(0,0,0,.6),rgba(0,0,0,0) 76%)}
#t .ln{position:absolute;left:50%;top:50%;white-space:nowrap;text-align:center;opacity:0;will-change:transform,opacity,filter}
#t .en,#t .ko{text-shadow:0 2px 30px rgba(0,0,0,.7)}
#t .en{font-family:ISI,serif;font-size:128px;line-height:1.05;letter-spacing:-.01em}
#t .ko{font-family:PB,sans-serif;font-weight:900;font-size:104px;line-height:1.15;letter-spacing:-.035em}
#t .chant{font-family:ISR,serif;font-size:330px;line-height:.92;text-transform:uppercase;color:#ff6a2a;letter-spacing:-.02em;text-shadow:0 0 70px rgba(0,0,0,.85),0 4px 18px rgba(0,0,0,.7)}
#t .call{font-size:170px;letter-spacing:.03em}
#t .ghost{color:transparent!important;-webkit-text-stroke:1.5px rgba(255,120,60,.85);text-shadow:none!important}
#t .w,#t .c,#t .in{display:inline-block;white-space:pre}
#t .ko .w{overflow:hidden;vertical-align:top;padding:.08em .04em .14em;margin:-.08em -.04em -.14em}
#t .em{color:#ff6a2a;text-shadow:0 0 30px rgba(255,106,42,.55)}
#t .rule{position:absolute;left:0;top:50%;height:1px;width:100%;background:linear-gradient(90deg,rgba(243,236,226,0),rgba(243,236,226,.95) 30%,rgba(243,236,226,.95) 70%,rgba(243,236,226,0));transform-origin:0 50%}
#t .side{position:absolute;left:50%;top:50%;background:rgba(243,226,206,.85);box-shadow:0 0 10px rgba(255,140,80,.35)}
`;

// vertical (Reels, 1080x1920): smaller type, long lines wrap at the space nearest the middle, chants stack word over word
const CSS_V = `
#t.v .en{font-size:116px;line-height:1.08}
#t.v .ko{font-size:98px;line-height:1.2}
#t.v .chant{font-size:350px;line-height:.86}
#t.v .call{font-size:180px;line-height:.95}
#t.v .shade{background:radial-gradient(75% 38% at 50% 50%,rgba(0,0,0,.6),rgba(0,0,0,0) 78%)}
`;
const estW = (t) => [...t].reduce((a, c) => a + (/[가-힣]/.test(c) ? 0.9 : c === ' ' ? 0.27 : 0.46), 0) * 100; // width at 100px
function splitMid(t) { const mid = t.length / 2; let best = -1; for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)]; }
function rowsFor(L, V) {
  if (!V) return [L.t];
  if (L.k === 'chant' || L.k === 'call') return L.t.split(' ');
  const ko = /[가-힣]/.test(L.t); const px = L.k === 'dare' ? 84 : ko ? 98 : 116;
  return estW(L.t) * px / 100 > 900 ? splitMid(L.t) : [L.t];
}

function el(tag, cls, parent, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }

export function mount(stage, opts = {}) {
  const textOnly = opts.layer === 'text';
  const SW = stage.clientWidth || 1920, SH = stage.clientHeight || 1080;
  const V = SH > SW;
  el('style', null, document.head).textContent = CSS + (V ? CSS_V : '');
  stage.innerHTML = ''; stage.classList.toggle('v', V);
  const bg = el('img', 'bg', stage); if (textOnly) { bg.style.display = 'none'; stage.style.background = 'transparent'; }
  const shade = el('div', 'shade', stage);
  const rule = el('div', 'rule', stage);
  const sides = [0, 1, 2, 3].map(() => el('div', 'side', stage)); // hairline frame: top, bottom, left, right
  const root = el('div', null, stage); root.style.cssText = 'position:absolute;inset:0';

  const built = LINES.map((L) => {
    const ko = /[가-힣]/.test(L.t);
    const ln = el('div', 'ln ' + (L.k === 'chant' ? 'chant' : ko ? 'ko' : L.k === 'call' ? 'en call' : 'en'), root);
    const rows = rowsFor(L, V);
    const ghost = L.echo ? el('div', 'ln chant ghost', root) : null; // outline copy that blooms on each echo
    if (ghost) rows.forEach((r, i) => { if (i) el('br', null, ghost); ghost.appendChild(document.createTextNode(r)); });
    const letters = []; const words = [];
    for (const word of rows.flatMap((r, i) => (i ? ['\n', ...r.split(/(\s+)/)] : r.split(/(\s+)/)))) {
      if (word === '\n') { el('br', null, ln); continue; }
      if (!word) continue;
      const w = el('span', 'w' + (/^dare$/i.test(word) ? ' em' : ''), ln);
      const inner = ko && /\S/.test(word) ? el('span', 'in', w) : w; // Korean words rise inside a mask
      if (/\S/.test(word)) words.push({ w, inner });
      for (const ch of word) letters.push({ c: el('span', 'c', inner, ch) });
    }
    return { L, ln, letters, words, ko, ghost };
  });

  // letter positions relative to line centre (-1..1), used for left→right staggers and the centre-out release
  function measure() {
    for (const b of built) {
      b.ln.style.display = 'block'; b.ln.style.transform = 'translate(-50%,-50%)';
      if (b.L.k === 'dare') b.ln.style.fontSize = V ? '84px' : '92px';
      b.fit = Math.min(1, (SW * 0.9) / Math.max(1, b.ln.offsetWidth)); // safety: never wider than 90% of the frame
      const r = b.ln.getBoundingClientRect();
      b.letters.forEach((l) => { const q = l.c.getBoundingClientRect(); l.x = r.width ? ((q.left + q.width / 2 - r.left) / r.width) * 2 - 1 : 0; });
      b.ln.style.display = '';
    }
  }

  // hairline frame: drawn around "fit the frame", closes in a little, then its sides slide apart on the burst
  const FW = V ? 880 : 1500, FH = V ? 400 : 300, PX = V ? 300 : 520, PY = V ? 420 : 260;
  function drawFrame(T) {
    sides.forEach((s) => (s.style.opacity = '0'));
    const f0 = 32.36;
    if (T < f0 || T > BURST + 0.9) return;
    const draw = E.inOutQuint(clamp((T - f0) / 0.9));
    const close = E.io3(clamp((T - f0 - 0.6) / 1.3));
    const w = FW * (1 - 0.42 * close), h = FH * (1 - 0.18 * close);
    const out = E.out3(clamp((T - BURST) / 0.9));
    const geo = [[0, -h / 2, w * draw, 1.5], [0, h / 2, w * draw, 1.5], [-w / 2, 0, 1.5, h * draw], [w / 2, 0, 1.5, h * draw]];
    sides.forEach((s, i) => {
      const [x, y, sw, sh] = geo[i];
      const push = i < 2 ? [0, (i ? 1 : -1) * PY * out] : [(i === 2 ? -1 : 1) * PX * out, 0];
      s.style.width = sw + 'px'; s.style.height = sh + 'px';
      s.style.transform = `translate(-50%,-50%) translate(${(x + push[0]).toFixed(1)}px,${(y + push[1]).toFixed(1)}px)`;
      s.style.opacity = String((clamp((T - f0) / 0.2) * (1 - out)).toFixed(3));
    });
  }

  // default entrances / exit
  const enterEn = (b, u, dly = 0, dur = 0.75, stag = 0.022) => b.letters.forEach(({ c, x }, i) => {
    const q = E.outExpo(clamp((u - dly - i * stag) / dur));
    c.style.opacity = q.toFixed(3); c.style.filter = q < 0.999 ? `blur(${((1 - q) * 9).toFixed(2)}px)` : '';
    c.style.transform = `translateY(${((1 - q) * 0.22).toFixed(3)}em)`;
  });
  const enterKo = (b, u, dly = 0, stag = 0.09) => b.words.forEach(({ inner }, i) => {
    const q = E.outExpo(clamp((u - dly - i * stag) / 0.8));
    inner.style.transform = `translateY(${((1 - q) * 108).toFixed(2)}%)`;
  });
  const settle = (u, from = 0.07, to = -0.01, d = 1.2) => from + (to - from) * E.outExpo(clamp(u / d)); // tracking settle (em)

  function render(T) {
    if (opts.bgAt) bg.src = opts.bgAt(T);
    rule.style.opacity = '0';
    drawFrame(T);
    let anyText = 0;
    for (const b of built) {
      const { L, ln, letters, words } = b; const u = T - L.s; const dur = L.e - L.s;
      // exit finishes just as the next line arrives, so two lines never sit on top of each other
      const nx = LINES[LINES.indexOf(L) + 1];
      const OUT = L.k === 'chant' ? 0.2 : 0.3;
      const xs = nx ? Math.min(L.e, nx.s - OUT + 0.04) : L.e;
      const o = T - xs;
      if (u < -0.05 || o > OUT) { ln.style.opacity = '0'; if (b.ghost) b.ghost.style.opacity = '0'; continue; }
      letters.forEach(({ c }) => { c.style.transform = ''; c.style.opacity = ''; c.style.filter = ''; });
      words.forEach(({ inner }) => { inner.style.transform = ''; });
      // exit: soft dissolve with a slight lift and opening tracking
      const x = E.io3(clamp(o / OUT));
      let op = 1 - x;
      let push = 1 + 0.02 * E.io3(clamp(u / Math.max(dur, 1))); // slow push-in while the line holds
      let ty = -10 * x, ls = 0.05 * x, blur = 7 * x, extra = '', clip = '', base = null;
      switch (L.k) {
        case 'rise': enterKo(b, u); break;
        case 'soft': enterEn(b, u, 0, 0.9, 0.03); base = settle(u, 0.09, 0.0, 1.6); break;
        case 'recede': { // sinks quietly into the tunnel
          enterKo(b, u);
          const p = E.io3(clamp((u - 0.5) / (dur + 0.4)));
          push = 1 - 0.12 * p; op *= 1 - 0.35 * p; blur += 2.2 * p; break;
        }
        case 'unsaid': { // the unsaid words fade out of the line, letter by letter, left to right
          enterEn(b, u);
          letters.forEach(({ c, x: lx }) => { const g = clamp((u - 0.95 - (lx + 1) * 0.28) / 0.25); if (g > 0) c.style.opacity = (1 - 0.82 * E.io3(g)).toFixed(3); });
          base = settle(u); break;
        }
        case 'draw': { // a hairline sweeps across; letters focus in just behind it
          const p = E.inOutQuint(clamp(u / 1.1));
          rule.style.opacity = String((1 - clamp((u - 1.3) / 0.5)).toFixed(3)); rule.style.transform = `scaleX(${p.toFixed(4)})`;
          letters.forEach(({ c, x: lx }) => {
            const q = E.outExpo(clamp((u - (lx + 1) * 0.5 * 1.0) / 0.6));
            c.style.opacity = q.toFixed(3); c.style.filter = q < 0.999 ? `blur(${((1 - q) * 8).toFixed(2)}px)` : '';
          });
          base = settle(u, 0.05); break;
        }
        case 'chant': { // a quiet, heavy arrival: opens from the centre and comes into focus
          const q = E.outExpo(clamp(u / 0.45));
          clip = `inset(-10% ${((1 - q) * 50).toFixed(2)}% -10% ${((1 - q) * 50).toFixed(2)}%)`;
          push = 1.06 - 0.06 * q + 0.015 * E.io3(clamp(u / Math.max(dur, 0.6)));
          blur += (1 - q) * 6; base = -0.02;
          if (L.t === 'LET GO') { // release: letters drift apart from the centre and fade
            const r = E.io3(clamp((u - 0.32) / 0.55));
            letters.forEach(({ c, x: lx }) => { c.style.transform = `translateX(${(lx * 0.22 * r).toFixed(3)}em)`; });
            op *= 1 - 0.85 * r; blur += 5 * r;
          }
          if (L.echo && b.ghost) { // each echo: the word breathes and an outline copy blooms outward and fades
            const te = L.echo.filter((e) => e <= T).pop();
            const g = te === undefined ? 1 : clamp((T - te) / 1.1);
            if (te !== undefined) push *= 1 + 0.025 * (1 - E.out3(clamp((T - te) / 0.45)));
            b.ghost.style.opacity = te === undefined ? '0' : (0.55 * (1 - E.io3(g)) * (1 - x)).toFixed(3);
            b.ghost.style.transform = `translate(-50%,-50%) scale(${((1 + 0.16 * E.out3(g)) * b.fit).toFixed(4)})`;
            b.ghost.style.filter = `blur(${(2.5 * g).toFixed(2)}px)`;
          }
          break;
        }
        case 'frame': enterEn(b, u); base = settle(u); push = 1 + 0.05 * E.io3(clamp((u - 0.6) / 1.3)); break; // the words widen against the closing frame
        case 'outside': // the one intentional off-centre line: below, outside the frame
          enterKo(b, u); ty += V ? 330 : 250; break;
        case 'shatter': { // reads first, then comes apart from the centre outward
          enterEn(b, u, 0, 0.6, 0.015);
          const r = E.io3(clamp((u - 0.95) / 0.75));
          letters.forEach(({ c, x: lx }) => {
            if (r <= 0) return;
            const k = Math.abs(lx);
            c.style.transform = `translateX(${(lx * 0.9 * r).toFixed(3)}em) translateY(${(-0.12 * r * (1 - k)).toFixed(3)}em)`;
            c.style.opacity = (1 - r * (0.6 + 0.4 * k)).toFixed(3); c.style.filter = `blur(${(r * 6 * (0.4 + k)).toFixed(2)}px)`;
          });
          base = settle(u); break;
        }
        case 'grow': // the distance grows: tracking opens across the whole line
          enterEn(b, u); base = -0.01 + 0.36 * E.inOutQuint(clamp(u / (dur + 0.3))); break;
        case 'air': // lightens as it lifts
          enterEn(b, u, 0, 0.9, 0.025); base = settle(u, 0.12, 0.04, 2.0); ty -= 14 * E.io3(clamp(u / dur)); op *= 1 - 0.15 * clamp(u / dur); break;
        case 'drift': // belonging nowhere: words float on their own slow paths
          enterKo(b, u, 0, 0.12);
          words.forEach(({ w }, i) => { w.style.transform = `translateY(${(Math.sin(T * 1.3 + i * 1.9) * 5).toFixed(2)}px)`; });
          break;
        case 'dare': // small, just above the horizon; slow focus pull, held, then dissolves
          enterEn(b, u, 0.05, 1.1, 0.04); base = settle(u, 0.16, 0.03, 2.2); ty += V ? -190 : -110; break;
        case 'call': // the call: wide italic caps settling in, quietly
          enterEn(b, u, 0, 0.9, 0.04); base = settle(u, 0.2, 0.05, 1.8); break;
      }
      ln.style.cssText = L.k === 'dare' ? `font-size:${V ? 84 : 92}px` : '';
      push *= b.fit;
      if (base !== null || ls) ln.style.letterSpacing = `${((base ?? 0) + ls).toFixed(4)}em`;
      ln.style.opacity = op.toFixed(3);
      ln.style.transform = `translate(-50%,-50%) translateY(${ty.toFixed(1)}px) scale(${push.toFixed(4)})`;
      ln.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
      ln.style.clipPath = clip;
      anyText = Math.max(anyText, op);
    }
    shade.style.opacity = (0.35 + 0.65 * anyText).toFixed(3);
  }

  // render loop on song time: songOffset (default: start of the window) + elapsed seconds
  const offset = Number(opts.songOffset ?? WINDOW[0]);
  let raf = 0;
  const tick = (now) => { render(offset + now / 1000); raf = requestAnimationFrame(tick); };
  const ready = Promise.all([document.fonts.load('128px ISI', 'You'), document.fonts.load('330px ISR', 'NOT MINE'), document.fonts.load('900 104px PB', '네가')])
    .then(() => { measure(); render(offset); raf = requestAnimationFrame(tick); });
  return { ready, render, destroy() { cancelAnimationFrame(raf); stage.innerHTML = ''; } };
}
