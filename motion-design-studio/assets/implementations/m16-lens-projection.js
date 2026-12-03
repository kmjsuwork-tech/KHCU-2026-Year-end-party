// M16 Lens & Projection — circular clip-path reveals an alternate layer under a moving lens
import { resolveOptions, isReduced, springStep, createLoop, pointerNorm, lerp } from './core.js';

export const meta = { id: 'M16', name: 'Lens & Projection', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ stiffness: 170, damping: 22, ...opts });
  const base = el.querySelector('[data-base]');
  const alt = el.querySelector('[data-alt]');
  if (!base || !alt) throw new Error('M16 requires [data-base] and [data-alt] children');
  el.style.position = el.style.position || 'relative';
  el.style.overflow = 'hidden';
  alt.style.position = 'absolute';
  alt.style.inset = '0';
  alt.style.pointerEvents = 'none';
  const radius = o.radius || 120;
  const s = { x: { x: 0.5, v: 0 }, y: { x: 0.5, v: 0 }, r: { x: 0, v: 0 } };
  const t = { x: 0.5, y: 0.5, r: 0 };
  const unbind = pointerNorm(el, (x, y) => { t.x = x; t.y = y; t.r = radius; });
  const onLeave = () => (t.r = 0);
  el.addEventListener('pointerleave', onLeave);
  // Keyboard: arrows move the lens, Escape closes it (keyboard parity).
  el.tabIndex = 0;
  const onKey = (e) => {
    const step = 0.04;
    if (e.key === 'ArrowLeft') t.x = Math.max(0, t.x - step);
    if (e.key === 'ArrowRight') t.x = Math.min(1, t.x + step);
    if (e.key === 'ArrowUp') t.y = Math.max(0, t.y - step);
    if (e.key === 'ArrowDown') t.y = Math.min(1, t.y + step);
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) t.r = radius;
    if (e.key === 'Escape') t.r = 0;
  };
  el.addEventListener('keydown', onKey);
  if (isReduced(o)) return { destroy() { unbind(); el.removeEventListener('pointerleave', onLeave); el.removeEventListener('keydown', onKey); } };

  const loop = createLoop((dt) => {
    s.x = springStep(s.x, t.x, { stiffness: o.stiffness, damping: o.damping, dt });
    s.y = springStep(s.y, t.y, { stiffness: o.stiffness, damping: o.damping, dt });
    s.r = springStep(s.r, t.r, { stiffness: o.stiffness, damping: o.damping, dt });
    const W = el.clientWidth, H = el.clientHeight;
    const cx = s.x.x * W, cy = s.y.x * H, rr = Math.max(0, s.r.x);
    alt.style.clipPath = `circle(${rr.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
    alt.style.filter = `hue-rotate(${lerp(0, 40, rr / radius).toFixed(1)}deg)`;
  });
  loop.start();
  return {
    destroy() {
      loop.dispose(); unbind();
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('keydown', onKey);
      alt.style.clipPath = ''; alt.style.filter = '';
    },
  };
}
