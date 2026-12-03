// M09 Morphing SVG Blueprint — stroke draw + point-matched path morph (same point count)
import { resolveOptions, isReduced, ease } from './core.js';

export const meta = { id: 'M09', name: 'Morphing SVG Blueprint', deps: [] };

// Resample a path element to N points by sampling its geometry.
function samplePoints(path, n) {
  const len = path.getTotalLength();
  const pts = [];
  for (let i = 0; i < n; i++) {
    const p = path.getPointAtLength((len * i) / n);
    pts.push([p.x, p.y]);
  }
  return pts;
}
const toD = (pts) => 'M' + pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join(' L') + ' Z';

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 2.4, easing: 'inOutCubic', ...opts });
  const from = el.querySelector('[data-from]');
  const to = el.querySelector('[data-to]');
  if (!from || !to) throw new Error('M09 requires [data-from] and [data-to] <path> elements');
  const N = o.points || 120;
  const a = samplePoints(from, N), b = samplePoints(to, N);
  const ms = (o.duration * 1000) / o.speed;
  from.style.fill = 'none';
  from.setAttribute('stroke-dasharray', String(from.getTotalLength()));
  to.setAttribute('stroke-dasharray', String(to.getTotalLength()));
  to.setAttribute('stroke-dashoffset', String(to.getTotalLength()));
  if (isReduced(o)) { from.setAttribute('d', toD(b)); from.removeAttribute('stroke-dasharray'); to.removeAttribute('stroke-dasharray'); to.removeAttribute('stroke-dashoffset'); return { destroy() {} }; }

  let raf = 0, start = 0;
  const tick = (now) => {
    if (!start) start = now;
    const t = Math.min(1, (now - start) / ms);
    const k = ease.inOutCubic(t);
    const mid = a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k]);
    from.setAttribute('d', toD(mid));
    to.setAttribute('stroke-dashoffset', String(to.getTotalLength() * (1 - k)));
    if (t < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return { destroy() { cancelAnimationFrame(raf); } };
}
