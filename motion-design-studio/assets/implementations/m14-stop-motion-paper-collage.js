// M14 Stop-motion Paper Collage — layers advance on a fixed 12fps step with seeded jitter
import { resolveOptions, isReduced, rng } from './core.js';

export const meta = { id: 'M14', name: 'Stop-motion Paper Collage', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 1.6, seed: 9, intensity: 50, ...opts });
  const layers = [...el.querySelectorAll('[data-layer]')];
  el.style.position = el.style.position || 'relative';
  const r = rng(o.seed);
  // Each layer gets a fixed start offset and a final pose; jitter is pre-generated so it is reproducible.
  const plan = layers.map((l, i) => ({
    fromX: (r() - 0.5) * 240, fromY: (r() - 0.5) * 160, fromR: (r() - 0.5) * 40,
    jit: Array.from({ length: 16 }, () => (r() - 0.5) * 2 * (o.intensity / 100) * 1.5),
    delay: i * 0.12,
  }));
  if (isReduced(o)) { layers.forEach((l) => (l.style.transform = '')); return { destroy() {} }; }

  const fps = 12, frameMs = 1000 / fps / o.speed;
  let frame = 0, timer = 0;
  const totalFrames = Math.ceil((o.duration * 1000) / frameMs);
  const render = () => {
    const t = frame / totalFrames;
    layers.forEach((l, i) => {
      const p = plan[i];
      const local = Math.min(1, Math.max(0, (t - p.delay / o.duration) / (1 - p.delay / o.duration)));
      const k = 1 - Math.pow(1 - local, 3);             // ease, then quantized by 12fps frame step
      const j = p.jit[frame % p.jit.length] * (1 - k);  // jitter settles to 0 at the end
      l.style.transform = `translate(${(p.fromX * (1 - k) + j).toFixed(2)}px, ${(p.fromY * (1 - k)).toFixed(2)}px) rotate(${(p.fromR * (1 - k)).toFixed(2)}deg)`;
    });
    if (frame++ < totalFrames) timer = setTimeout(render, frameMs);
  };
  render();
  return { destroy() { clearTimeout(timer); layers.forEach((l) => (l.style.transform = '')); } };
}
