// M17 Monolith Minimalism — one block sliced into slabs that re-stack with CSS 3D transforms
import { resolveOptions, isReduced } from './core.js';

export const meta = { id: 'M17', name: 'Monolith Minimalism', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 1.6, stagger: 0.06, intensity: 60, ...opts });
  const slabs = [...el.querySelectorAll('[data-slab]')];
  el.style.perspective = '1200px';
  el.style.position = el.style.position || 'relative';
  el.style.transformStyle = 'preserve-3d';
  const spread = 120 * (o.intensity / 60);
  const dur = isReduced(o) ? 0 : (o.duration * 1000) / o.speed;
  const apply = (k) => {
    slabs.forEach((s, i) => {
      const off = (i - (slabs.length - 1) / 2) * spread * k;
      const ry = (1 - k) * 25 * (i % 2 ? 1 : -1);
      s.style.transform = `translate3d(${off.toFixed(1)}px, 0, ${(k * 0).toFixed(1)}px) rotateY(${ry.toFixed(1)}deg)`;
    });
  };
  // Start as a monolith (k=0); play slices apart with staggered timing.
  slabs.forEach((s, i) => {
    s.style.transition = dur ? `transform ${dur}ms cubic-bezier(0.65,0,0.35,1) ${(i * o.stagger * 1000) / o.speed}ms` : 'none';
  });
  apply(0);
  const raf = requestAnimationFrame(() => requestAnimationFrame(() => apply(1)));
  return {
    destroy() { cancelAnimationFrame(raf); slabs.forEach((s) => { s.style.transform = ''; s.style.transition = ''; }); },
  };
}
