// M07 Holographic Lenticular — pointer-driven tilt and angle-dependent iridescent gradient
import { resolveOptions, isReduced, springStep, createLoop, pointerNorm } from './core.js';

export const meta = { id: 'M07', name: 'Holographic Lenticular', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 60, glow: 0.4, stiffness: 150, damping: 15, ...opts });
  el.style.transformStyle = 'preserve-3d';
  el.style.willChange = 'transform';
  el.style.position = el.style.position || 'relative';
  const sheen = document.createElement('div');
  sheen.setAttribute('aria-hidden', 'true');
  sheen.style.cssText = `position:absolute;inset:0;pointer-events:none;border-radius:inherit;mix-blend-mode:color-dodge;opacity:${o.glow};
    background:linear-gradient(calc(var(--holo-angle,0deg)), rgba(255,0,128,.35), rgba(255,220,0,.35), rgba(0,255,200,.35), rgba(120,0,255,.35));
    background-size:200% 200%;background-position:var(--holo-x,50%) var(--holo-y,50%);`;
  el.appendChild(sheen);
  if (isReduced(o)) { sheen.remove(); return { destroy() {} }; }

  const max = 14 * (o.intensity / 60);
  const s = { rx: { x: 0, v: 0 }, ry: { x: 0, v: 0 }, a: { x: 0, v: 0 } };
  const t = { rx: 0, ry: 0, a: 0 };
  const unbind = pointerNorm(el, (x, y) => {
    t.ry = (x - 0.5) * 2 * max;
    t.rx = -(y - 0.5) * 2 * max;
    t.a = x * 180;
  });
  const leave = () => { t.rx = 0; t.ry = 0; t.a = 0; };
  el.addEventListener('pointerleave', leave);

  const loop = createLoop((dt) => {
    s.rx = springStep(s.rx, t.rx, { stiffness: o.stiffness, damping: o.damping, dt });
    s.ry = springStep(s.ry, t.ry, { stiffness: o.stiffness, damping: o.damping, dt });
    s.a = springStep(s.a, t.a, { stiffness: o.stiffness, damping: o.damping, dt });
    el.style.transform = `perspective(900px) rotateX(${s.rx.x.toFixed(2)}deg) rotateY(${s.ry.x.toFixed(2)}deg)`;
    el.style.setProperty('--holo-angle', `${s.a.x.toFixed(1)}deg`);
    el.style.setProperty('--holo-x', `${(50 + s.ry.x * 2).toFixed(1)}%`);
    el.style.setProperty('--holo-y', `${(50 + s.rx.x * 2).toFixed(1)}%`);
  });
  loop.start();
  return {
    destroy() {
      loop.dispose(); unbind(); el.removeEventListener('pointerleave', leave);
      sheen.remove(); el.style.transform = '';
    },
  };
}
