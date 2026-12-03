// M02 Liquid Refraction — SVG feTurbulence + feDisplacementMap driven by pointer speed
import { resolveOptions, isReduced, springStep, createLoop, pointerNorm } from './core.js';

export const meta = { id: 'M02', name: 'Liquid Refraction', deps: [] };
const NS = 'http://www.w3.org/2000/svg';

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 60, stiffness: 120, damping: 18, ...opts });
  const uid = `m02-${Math.random().toString(36).slice(2, 8)}`;
  el.style.position = el.style.position || 'relative';
  el.style.overflow = 'hidden';

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <filter id="${uid}" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="2" seed="${o.seed}" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
  el.appendChild(svg);
  const turb = svg.querySelector('feTurbulence');
  const disp = svg.querySelector('feDisplacementMap');
  el.style.filter = `url(#${uid})`;

  if (isReduced(o)) { el.style.filter = ''; return { destroy() { svg.remove(); } }; }

  const target = { s: 0, f: 0.008 };
  const state = { s: { x: 0, v: 0 }, f: { x: 0.008, v: 0 } };
  let px = 0.5, py = 0.5, lastX = 0.5;
  const unbind = pointerNorm(el, (x, y) => {
    const speed = Math.abs(x - lastX); lastX = x; px = x; py = y;
    target.s = Math.min(1, speed * 40) * o.intensity * 0.6;
    target.f = 0.006 + py * 0.01;
  });

  const loop = createLoop((dt) => {
    state.s = springStep(state.s, target.s, { stiffness: o.stiffness, damping: o.damping, dt });
    state.f = springStep(state.f, target.f, { stiffness: o.stiffness, damping: o.damping, dt });
    target.s *= 0.96; // decay when pointer stops
    disp.setAttribute('scale', Math.max(0, state.s.x).toFixed(2));
    turb.setAttribute('baseFrequency', Math.max(0.001, state.f.x).toFixed(4));
  });
  loop.start();
  return {
    destroy() { loop.dispose(); unbind(); svg.remove(); el.style.filter = ''; },
  };
}
