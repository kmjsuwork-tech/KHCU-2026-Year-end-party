// M03 Particle Constellation — particles spring toward sampled text points (Canvas 2D)
import { resolveOptions, isReduced, springStep, createLoop, fitCanvas, QUALITY, rng, observeVisible } from './core.js';

export const meta = { id: 'M03', name: 'Particle Constellation', deps: [] };

function sampleText(text, w, h, step) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.font = `900 ${Math.floor(h * 0.35)}px system-ui, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2);
  const data = g.getImageData(0, 0, w, h).data;
  const pts = [];
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    if (data[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
  }
  return pts;
}

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 60, density: 1, quality: 'medium', seed: 7, ...opts });
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', o.text || el.getAttribute('aria-label') || '');
  el.appendChild(canvas);
  const { ctx, w, h } = fitCanvas(canvas, 2);
  const rand = rng(o.seed);
  const targets = sampleText(o.text || 'MOTION', Math.round(w), Math.round(h), Math.max(4, Math.round(w / 110)));
  const count = Math.min(targets.length, Math.round(2400 * QUALITY[o.quality] * o.density));
  const ps = [];
  for (let i = 0; i < count; i++) {
    const t = targets[Math.floor(rand() * targets.length)];
    ps.push({ x: rand() * w, y: rand() * h, vx: 0, vy: 0, tx: t[0], ty: t[1], d: rand() * 0.6 });
  }
  const reduced = isReduced(o);
  let t0 = 0;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = o.color || '#ffffff';
    for (const p of ps) { ctx.globalAlpha = 0.85; ctx.fillRect(p.x, p.y, 1.6, 1.6); }
    ctx.globalAlpha = 1;
  };
  if (reduced) {
    ps.forEach((p) => { p.x = p.tx; p.y = p.ty; });
    draw();
    return { destroy() { canvas.remove(); } };
  }
  const loop = createLoop((dt, now) => {
    t0 += dt;
    for (const p of ps) {
      if (t0 < p.d) continue;
      const sx = springStep({ x: p.x, v: p.vx }, p.tx, { stiffness: 90 * o.speed, damping: 14, dt });
      const sy = springStep({ x: p.y, v: p.vy }, p.ty, { stiffness: 90 * o.speed, damping: 14, dt });
      p.x = sx.x; p.vx = sx.v; p.y = sy.x; p.vy = sy.v;
    }
    draw();
  });
  const stopVis = observeVisible(el, (vis) => (vis ? loop.start() : loop.stop()));
  loop.start();
  return { destroy() { loop.dispose(); stopVis(); canvas.remove(); } };
}
