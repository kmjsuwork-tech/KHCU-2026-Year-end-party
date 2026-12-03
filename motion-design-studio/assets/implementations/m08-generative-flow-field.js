// M08 Generative Flow Field — seeded value-noise vector field, particles accumulate trails
import { resolveOptions, isReduced, createLoop, fitCanvas, rng, QUALITY, observeVisible } from './core.js';

export const meta = { id: 'M08', name: 'Generative Flow Field', deps: [] };

// Seeded 2D value noise (no external library, reproducible per seed)
function makeNoise(seed) {
  const r = rng(seed), N = 256, perm = new Float32Array(N * N);
  for (let i = 0; i < perm.length; i++) perm[i] = r();
  const at = (x, y) => perm[((y & 255) << 8) | (x & 255)];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

export function mount(el, opts = {}) {
  const o = resolveOptions({ density: 1, quality: 'medium', seed: 11, speed: 1, ...opts });
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  el.appendChild(canvas);
  const { ctx, w, h } = fitCanvas(canvas, 2);
  const noise = makeNoise(o.seed);
  const r = rng(o.seed + 1);
  const count = Math.round(900 * QUALITY[o.quality] * o.density);
  const ps = Array.from({ length: count }, () => ({ x: r() * w, y: r() * h }));
  ctx.fillStyle = 'rgba(0,0,0,1)'; ctx.fillRect(0, 0, w, h);
  const reduced = isReduced(o);
  let time = 0;
  const step = () => {
    time += 0.004 * o.speed;
    ctx.fillStyle = 'rgba(0,0,0,0.06)';   // trail fade
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = o.color || '#9effd8';
    for (const p of ps) {
      const a = noise(p.x * 0.004, p.y * 0.004 + time) * Math.PI * 4;
      const nx = p.x + Math.cos(a) * 1.2, ny = p.y + Math.sin(a) * 1.2;
      ctx.fillRect(nx, ny, 1, 1);
      p.x = nx < 0 ? w : nx > w ? 0 : nx;
      p.y = ny < 0 ? h : ny > h ? 0 : ny;
    }
  };
  if (reduced) { for (let i = 0; i < 200; i++) step(); return { destroy() { canvas.remove(); } }; }
  const loop = createLoop(step);
  const stopVis = observeVisible(el, (v) => (v ? loop.start() : loop.stop()));
  loop.start();
  return { destroy() { loop.dispose(); stopVis(); canvas.remove(); } };
}
