// M05 Cinematic Spatial Scroll — scroll progress drives translateZ layers with inertia
import { resolveOptions, isReduced, lerp, createLoop } from './core.js';

export const meta = { id: 'M05', name: 'Cinematic Spatial Scroll', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ depth: 0.5, intensity: 60, ...opts });
  const layers = [...el.querySelectorAll('[data-depth]')];
  el.style.perspective = '900px';
  el.style.perspectiveOrigin = '50% 50%';
  el.style.transformStyle = 'preserve-3d';
  el.style.overflow = 'hidden';
  el.style.position = el.style.position || 'relative';
  if (isReduced(o)) return { destroy() {} };

  const max = 220 * o.depth * (o.intensity / 60);
  let target = 0, current = 0;
  const onScroll = () => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    target = p;
  };
  // Compositor-friendly path: layers are translated in Z (no layout reads inside the loop).
  const loop = createLoop(() => {
    current = lerp(current, target, 0.1);
    for (const layer of layers) {
      const d = parseFloat(layer.dataset.depth) || 0;
      const z = d * max * (current * 2 - 1);
      layer.style.transform = `translate3d(0,0,${z.toFixed(1)}px)`;
    }
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  loop.start();
  return {
    destroy() { loop.dispose(); window.removeEventListener('scroll', onScroll); layers.forEach((l) => (l.style.transform = '')); },
  };
}
