// motion-design-studio — shared runtime (dependency-free ES module)
// Every M01–M20 module imports from here. Nothing here touches the DOM
// beyond what a caller passes in, so modules stay independently testable.

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const mapRange = (v, i0, i1, o0, o1) => o0 + ((v - i0) / (i1 - i0)) * (o1 - o0);

// Standard easings (t in 0..1)
export const ease = {
  linear: (t) => t,
  outCubic: (t) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outExpo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  outBack: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};

// Damped spring step. Returns new {x, v}. Semi-implicit Euler, stable for dt <= 1/30.
export function springStep(state, target, { stiffness = 170, damping = 26, mass = 1, dt = 1 / 60 } = {}) {
  const f = -stiffness * (state.x - target) - damping * state.v;
  const v = state.v + (f / mass) * dt;
  return { x: state.x + v * dt, v };
}

// Seeded PRNG (mulberry32) so generative output is reproducible for a given seed.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// rAF loop that pauses when the tab is hidden and can be disposed cleanly.
export function createLoop(fn, { fps = 60 } = {}) {
  let raf = 0, last = 0, running = false;
  const interval = 1000 / fps;
  const tick = (now) => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (now - last < interval) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    fn(dt, now);
  };
  const onVis = () => { if (document.hidden) stop(); else if (!running) start(); };
  const start = () => { if (running) return; running = true; last = 0; raf = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  document.addEventListener('visibilitychange', onVis);
  return {
    start, stop,
    dispose() { stop(); document.removeEventListener('visibilitychange', onVis); },
  };
}

// Pause work when the element is off-screen.
export function observeVisible(el, onChange) {
  const io = new IntersectionObserver(([e]) => onChange(e.isIntersecting), { threshold: 0 });
  io.observe(el);
  return () => io.disconnect();
}

// Canvas sized to its container at devicePixelRatio, capped for performance.
export function fitCanvas(canvas, maxDpr = 2) {
  const dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
  const r = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.round(r.width * dpr));
  canvas.height = Math.max(1, Math.round(r.height * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height, dpr };
}

// Quality tiers: scales particle counts / resolution for low-spec devices.
export const QUALITY = { low: 0.35, medium: 0.6, high: 1, ultra: 1.4 };

// Pointer position normalized to element (0..1), works for mouse and touch.
export function pointerNorm(el, onMove) {
  const h = (e) => {
    const r = el.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    onMove(clamp((p.clientX - r.left) / r.width), clamp((p.clientY - r.top) / r.height));
  };
  el.addEventListener('pointermove', h);
  el.addEventListener('pointerdown', h);
  return () => { el.removeEventListener('pointermove', h); el.removeEventListener('pointerdown', h); };
}

// Common option defaults shared by all modules (see assets/config-schema.json).
export function resolveOptions(opts = {}) {
  return {
    intensity: 60, speed: 1, duration: 1.2, delay: 0, stagger: 0.04,
    easing: 'outCubic', damping: 26, stiffness: 170, mass: 1, amplitude: 1,
    density: 1, distortion: 0.5, depth: 0.5, glow: 0.4, blur: 0,
    direction: 1, loop: false, trigger: 'load', seed: 1, quality: 'medium',
    reducedMotion: 'auto', ...opts,
  };
}

// Reduced-motion gate: 'auto' follows the OS setting; 'on'/'off' force it.
export function isReduced(opts) {
  if (opts.reducedMotion === 'on') return true;
  if (opts.reducedMotion === 'off') return false;
  return reducedMotion();
}
