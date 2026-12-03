// M12 Gooey Metaball Interface — SVG gooey filter merges blobs that spring toward a pointer
import { resolveOptions, isReduced, springStep, createLoop, pointerNorm } from './core.js';

export const meta = { id: 'M12', name: 'Gooey Metaball Interface', deps: [] };
const NS = 'http://www.w3.org/2000/svg';

export function mount(el, opts = {}) {
  const o = resolveOptions({ stiffness: 180, damping: 16, ...opts });
  const uid = `m12-${Math.random().toString(36).slice(2, 8)}`;
  el.style.position = 'relative';
  el.style.isolation = 'isolate';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;';
  svg.innerHTML = `<defs><filter id="${uid}">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${o.blur || 10}" result="b"/>
      <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12" result="g"/>
      <feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></defs>`;
  const layer = document.createElement('div');
  layer.style.cssText = `position:absolute;inset:0;filter:url(#${uid});pointer-events:none;`;
  el.prepend(svg);
  el.appendChild(layer);

  const blobs = [...el.querySelectorAll('[data-blob]')];
  const home = blobs.map((b) => ({ x: parseFloat(b.dataset.x) || 0, y: parseFloat(b.dataset.y) || 0, r: parseFloat(b.dataset.r) || 40 }));
  const s = blobs.map(() => ({ x: { x: 0, v: 0 }, y: { x: 0, v: 0 } }));
  const tgt = { x: 0.5, y: 0.5 };
  const unbind = pointerNorm(el, (x, y) => { tgt.x = x; tgt.y = y; });

  // Blobs are rendered as absolutely positioned circles inside the filtered layer.
  const dots = home.map((h) => {
    const d = document.createElement('div');
    d.style.cssText = `position:absolute;border-radius:50%;background:${o.color || '#7cf'};width:${h.r * 2}px;height:${h.r * 2}px;`;
    layer.appendChild(d);
    return d;
  });
  if (isReduced(o)) return { destroy() { svg.remove(); layer.remove(); unbind(); } };

  const loop = createLoop((dt) => {
    const W = el.clientWidth, H = el.clientHeight;
    home.forEach((h, i) => {
      // Pull toward the pointer with an offset so blobs cluster and merge.
      const tx = tgt.x * W + h.x * 0.25 * (1 + i * 0.1);
      const ty = tgt.y * H + h.y * 0.25 * (1 + i * 0.1);
      s[i].x = springStep(s[i].x, tx, { stiffness: o.stiffness, damping: o.damping, dt });
      s[i].y = springStep(s[i].y, ty, { stiffness: o.stiffness, damping: o.damping, dt });
      dots[i].style.transform = `translate(${s[i].x.x - h.r}px, ${s[i].y.x - h.r}px)`;
    });
  });
  loop.start();
  return { destroy() { loop.dispose(); unbind(); svg.remove(); layer.remove(); } };
}
