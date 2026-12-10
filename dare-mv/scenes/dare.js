// DARE — kinetic typography for pre-chorus + chorus 1 (song 21.50–46.75 s = 25.25 s, the length of bg_chorus.mp4).
// Every frame is a pure function of SONG time T (seconds), so it lines up with DARE.srt and the audio.
// Timing comes from DARE.srt (Whisper word timestamps, matched to the lyric sheet).
// Type: English = Archivo variable (wght 100–900, wdth 62–125); Korean = Pretendard Black.
// Chants (NOT MINE / LET GO) = Archivo 900 at full width, all caps, orange. Centred unless a line has a reason.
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
};
export const WINDOW = [21.5, 46.75];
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
];

const CSS = `
@font-face{font-family:AR;font-weight:100 900;font-stretch:62% 125%;src:url(/project/fonts/Archivo-wdth.woff2) format("woff2")}
@font-face{font-family:PB;font-weight:900;src:url(/project/fonts/Pretendard-Black.woff2) format("woff2")}
#t{background:#05070a;overflow:hidden;color:#f2efe9}
#t .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#t .shade{position:absolute;inset:0;background:radial-gradient(55% 40% at 50% 50%,rgba(0,0,0,.62),rgba(0,0,0,0) 75%)}
#t .ln{position:absolute;left:50%;top:50%;white-space:nowrap;text-align:center;opacity:0}
#t .en,#t .ko{text-shadow:0 2px 28px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.5)}
#t .en{font-family:AR,sans-serif;font-size:112px;line-height:1;letter-spacing:-.01em}
#t .ko{font-family:PB,sans-serif;font-weight:900;font-size:110px;line-height:1.1;letter-spacing:-.035em}
#t .chant{font-family:AR,sans-serif;font-size:250px;line-height:.9;text-transform:uppercase;color:#ff5a1f;letter-spacing:-.02em;text-shadow:0 6px 40px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.6)}
#t .w,#t .c{display:inline-block;white-space:pre}
#t .em{color:#ff5a1f;text-shadow:0 0 34px rgba(255,90,31,.75)}
#t .rule{position:absolute;left:0;top:50%;height:3px;width:100%;background:#f2efe9;transform-origin:0 50%;box-shadow:0 0 18px rgba(255,140,80,.8)}
#t .frame{position:absolute;left:50%;top:50%;border:3px solid #ff5a1f;box-shadow:0 0 24px rgba(255,90,31,.6),inset 0 0 24px rgba(255,90,31,.25)}
#t .seg{position:absolute;left:50%;top:50%;background:#ff5a1f;box-shadow:0 0 16px rgba(255,90,31,.8)}
`;

function el(tag, cls, parent, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
const wv = (wght, wdth) => `font-weight:${Math.round(wght)};font-stretch:${wdth.toFixed(1)}%`;

export function mount(stage, opts = {}) {
  const textOnly = opts.layer === 'text';
  el('style', null, document.head).textContent = CSS;
  stage.innerHTML = '';
  const bg = el('img', 'bg', stage); if (textOnly) { bg.style.display = 'none'; stage.style.background = 'transparent'; }
  const shade = el('div', 'shade', stage);
  const rule = el('div', 'rule', stage);
  const frame = el('div', 'frame', stage);
  const segs = [0, 1, 2, 3].map(() => el('div', 'seg', stage));
  const root = el('div', null, stage); root.style.cssText = 'position:absolute;inset:0';

  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const built = LINES.map((L) => {
    const ko = /[가-힣]/.test(L.t);
    const ln = el('div', 'ln ' + (L.k === 'chant' ? 'chant' : ko ? 'ko' : 'en'), root);
    const letters = []; const words = [];
    for (const word of L.t.split(/(\s+)/)) {
      if (!word) continue;
      const w = el('span', 'w' + (/^dare$/i.test(word) ? ' em' : ''), ln);
      if (/\S/.test(word)) words.push(w);
      for (const ch of word) letters.push({ c: el('span', 'c', w, ch), dx: rnd() * 2 - 1, dy: rnd() * 2 - 1, r: rnd() * 2 - 1, d: rnd() });
    }
    return { L, ln, letters, words };
  });

  // the frame that closes in on "fit the frame", sits through "밖에", and bursts with the background
  const FW = 780, FH = 230;
  function drawFrame(T) {
    frame.style.opacity = '0'; segs.forEach((s) => (s.style.opacity = '0'));
    const f0 = 32.36, f1 = 34.32;
    if (T >= f0 - 0.1 && T < BURST) {
      const p = E.io3(clamp((T - f0) / (f1 - f0 - 0.2)));
      frame.style.opacity = String(clamp((T - f0 + 0.1) / 0.25));
      frame.style.width = (1680 - (1680 - FW) * p) + 'px'; frame.style.height = (420 - (420 - FH) * p) + 'px';
      frame.style.transform = `translate(-50%,-50%) rotate(${(-2 * clamp((T - f1) / 0.3)).toFixed(2)}deg)`;
    } else if (T >= BURST && T < BURST + 1.4) { // four bars fly apart
      const x = clamp((T - BURST) / 1.4), f = E.out3(x);
      const sides = [[0, -FH / 2, FW, 3], [0, FH / 2, FW, 3], [-FW / 2, 0, 3, FH], [FW / 2, 0, 3, FH]];
      segs.forEach((s, i) => { const [sx, sy, w, h] = sides[i]; s.style.opacity = String(1 - x); s.style.width = w + 'px'; s.style.height = h + 'px'; s.style.transform = `translate(-50%,-50%) translate(${(sx * (1 + 2.4 * f)).toFixed(1)}px,${(sy * (1 + 3.2 * f)).toFixed(1)}px) rotate(${((i % 2 ? 1 : -1) * 45 * f).toFixed(1)}deg)`; });
    }
  }

  function render(T) {
    if (opts.bgAt) bg.src = opts.bgAt(T);
    rule.style.opacity = '0';
    drawFrame(T);
    let anyText = 0;
    for (const b of built) {
      const { L, ln, letters, words } = b; const u = T - L.s; const o = T - L.e; const dur = L.e - L.s;
      if (u < -0.3 || o > 0.5) { ln.style.opacity = '0'; continue; }
      let op = clamp(u / 0.2) * (1 - clamp(o / 0.25));
      let tf = 'translate(-50%,-50%)'; let st = ''; let fl = ''; let clip = '';
      letters.forEach(({ c }) => { c.style.transform = ''; c.style.opacity = ''; c.style.filter = ''; });
      words.forEach((w) => { w.style.transform = ''; w.style.opacity = ''; });
      switch (L.k) {
        case 'rise': // Korean words slide up one after another (M01)
          words.forEach((w, i) => { const q = E.out3(clamp((u - i * 0.22) / 0.45)); w.style.transform = `translateY(${((1 - q) * 70).toFixed(1)}px)`; w.style.opacity = q.toFixed(3); });
          break;
        case 'soft': { // light weight, letters come out of a blur — nothing to explain
          st = wv(300, 100);
          letters.forEach(({ c }, i) => { const q = E.out3(clamp((u - i * 0.025) / 0.5)); c.style.opacity = q.toFixed(3); c.style.filter = `blur(${((1 - q) * 10).toFixed(1)}px)`; });
          break;
        }
        case 'recede': { // fading away without a sound: the line sinks into the tunnel
          const p = E.io3(clamp(u / (dur + 0.4)));
          tf += ` scale(${(1 - 0.32 * p).toFixed(4)})`; op *= 1 - 0.45 * p; fl = `blur(${(p * 3).toFixed(2)}px)`;
          break;
        }
        case 'unsaid': { // the words you never say: letters drop out one by one before the chorus hits
          st = wv(500, 100);
          letters.forEach(({ c, d }) => { const gone = clamp((u - 0.7 - d * (dur - 0.8)) / 0.18); c.style.opacity = (1 - gone * 0.92).toFixed(3); c.style.transform = `translateY(${(gone * 18).toFixed(1)}px)`; });
          break;
        }
        case 'draw': { // a light line sweeps left→right; words revealed behind it
          const p = E.io3(clamp(u / 1.3));
          rule.style.opacity = String(1 - clamp((T - 30.96) / 0.06)); rule.style.transform = `scaleX(${p.toFixed(4)})`;
          clip = `inset(-20% ${((1 - p) * 100).toFixed(2)}% -20% 0)`;
          st = wv(400 + 300 * p, 100); break;
        }
        case 'chant': { // slam on the beat: width snaps open, scale settles, RGB split decays
          const k = E.outExpo(clamp(u / 0.16));
          st = wv(900, 62 + 63 * k);
          tf += ` scale(${(1.35 - 0.35 * E.out3(clamp(u / 0.3))).toFixed(4)})`;
          const sp = (1 - clamp(u / 0.45)) * 14;
          fl = `drop-shadow(${sp.toFixed(1)}px 0 0 rgba(40,220,255,.85)) drop-shadow(${(-sp).toFixed(1)}px 0 0 rgba(255,40,80,.8))`;
          op = (u >= 0 ? 1 : 0) * (1 - clamp(o / 0.2));
          if (L.t === 'LET GO') { // release: letters let go and drift apart
            const r = clamp((u - 0.35) / 0.8);
            letters.forEach(({ c, dx, dy, r: rr }) => { c.style.transform = `translate(${(dx * 110 * E.in3(r)).toFixed(1)}px,${(dy * 60 * E.in3(r) - 50 * r).toFixed(1)}px) rotate(${(rr * 14 * r).toFixed(1)}deg)`; });
            op = (u >= 0 ? 1 : 0) * (1 - clamp(o / 0.35));
          }
          break;
        }
        case 'frame': // the frame closes in (drawFrame); the words refuse to shrink and push through it
          st = wv(600, 100 + 12 * E.io3(clamp(u / dur))); break;
        case 'outside': // the one intentional off-centre line: it sits OUTSIDE the frame (below), then the frame bursts
          tf = `translate(-50%,-50%) translateY(${(240 - 30 * E.out3(clamp(u / 0.5))).toFixed(1)}px)`;
          words.forEach((w, i) => { const q = E.out3(clamp((u - i * 0.18) / 0.35)); w.style.transform = `translateY(${((1 - q) * 50).toFixed(1)}px)`; w.style.opacity = q.toFixed(3); });
          break;
        case 'shatter': { // readable first, then the letters scatter like the frame did
          st = wv(700, 100);
          letters.forEach(({ c, dx, dy, r, d }) => {
            const q = clamp((u - 1.05 - d * 0.15) / 0.75);
            if (q > 0) { const f = E.out3(q); c.style.transform = `translate(${(dx * 520 * f).toFixed(1)}px,${(dy * 300 * f).toFixed(1)}px) rotate(${(r * 160 * f).toFixed(1)}deg) scale(${(1 - 0.4 * f).toFixed(3)})`; c.style.opacity = (1 - q).toFixed(3); c.style.filter = `blur(${(q * 6).toFixed(1)}px)`; }
          });
          op = clamp(u / 0.15); break;
        }
        case 'grow': { // the distance grows: tracking and width open across the line
          const p = E.io3(clamp(u / dur));
          st = wv(650, 62 + 63 * p) + `;letter-spacing:${(-0.02 + 0.3 * p).toFixed(3)}em`; break;
        }
        case 'air': { // weight lightens as the air opens
          const p = E.out3(clamp(u / dur));
          st = wv(800 - 500 * p, 125) + `;letter-spacing:${(0.02 + 0.07 * p).toFixed(3)}em`;
          tf += ` translateY(${(-18 * p).toFixed(1)}px)`; break;
        }
        case 'drift': // belonging nowhere: each word floats on its own path
          words.forEach((w, i) => { const q = E.out3(clamp((u - i * 0.22) / 0.5)); const yy = Math.sin(T * 1.6 + i * 1.7) * 14 + (1 - q) * 40; w.style.transform = `translateY(${yy.toFixed(1)}px)`; w.style.opacity = q.toFixed(3); });
          break;
        case 'dare': { // small, resting just above the horizon as it opens
          tf = 'translate(-50%,-50%) translateY(-110px)';
          st = wv(500, 112) + ';font-size:80px;letter-spacing:.06em';
          letters.forEach(({ c }, i) => { const q = E.out3(clamp((u - i * 0.035) / 0.5)); c.style.opacity = q.toFixed(3); c.style.filter = `blur(${((1 - q) * 8).toFixed(1)}px)`; });
          op = clamp(u / 0.2) * (1 - clamp((T - 46.2) / 0.5)); break;
        }
      }
      ln.style.cssText = st; ln.style.opacity = op.toFixed(3); ln.style.transform = tf; ln.style.filter = fl; ln.style.clipPath = clip;
      if (L.k !== 'chant') anyText = Math.max(anyText, op);
    }
    shade.style.opacity = (0.35 + 0.65 * anyText).toFixed(3);
  }

  // render loop on song time: songOffset (default: start of the window) + elapsed seconds
  const offset = Number(opts.songOffset ?? WINDOW[0]);
  let raf = 0;
  const tick = (now) => { render(offset + now / 1000); raf = requestAnimationFrame(tick); };
  const ready = Promise.all([document.fonts.load('600 96px AR', 'You'), document.fonts.load('900 110px PB', '네가')])
    .then(() => { render(offset); raf = requestAnimationFrame(tick); });
  return { ready, render, destroy() { cancelAnimationFrame(raf); stage.innerHTML = ''; } };
}
