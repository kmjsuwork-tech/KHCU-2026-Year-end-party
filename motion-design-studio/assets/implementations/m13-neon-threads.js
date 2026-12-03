// M13 Neon Threads — nodes attracted to the pointer, glowing links drawn with additive blending
import { resolveOptions, isReduced, createLoop, fitCanvas, rng, QUALITY, observeVisible, clamp } from './core.js';

export const meta = { id: 'M13', name: 'Neon Threads', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ density: 1, quality: 'medium', seed: 5, glow: 0.4, ...opts });
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  el.style.position = el.style.position || 'relative';
  el.appendChild(canvas);
  const { ctx, w, h } = fitCanvas(canvas, 2);
  const r = rng(o.seed);
  const N = Math.round(60 * QUALITY[o.quality] * o.density);
  const nodes = Array.from({ length: N }, () => ({ x: r() * w, y: r() * h, vx: 0, vy: 0 }));
  const pointer = { x: w / 2, y: h / 2, on: false };
  const onMove = (e) => {
    const b = canvas.getBoundingClientRect();
    pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top; pointer.on = true;
  };
  const onLeave = () => (pointer.on = false);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);
  const link = Math.min(w, h) * 0.22;
  const glowAmt = clamp(o.glow, 0, 1);

  const step = () => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(5,6,12,0.25)';
    ctx.fillRect(0, 0, w, h);
    for (const n of nodes) {
      if (pointer.on) {
        const dx = pointer.x - n.x, dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy) + 1;
        n.vx += (dx / d) * 0.05 * o.speed; n.vy += (dy / d) * 0.05 * o.speed;
      }
      n.vx *= 0.94; n.vy *= 0.94;
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 8 * glowAmt;
    ctx.shadowColor = o.color || '#39ff88';
    ctx.strokeStyle = o.color || '#39ff88';
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < link) {
        ctx.globalAlpha = 1 - d / link;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };
  if (isReduced(o)) { for (let i = 0; i < 120; i++) step(); return { destroy() { canvas.remove(); } }; }
  const loop = createLoop(step, { fps: o.quality === 'low' ? 30 : 60 });
  const stopVis = observeVisible(el, (v) => (v ? loop.start() : loop.stop()));
  loop.start();
  return {
    destroy() {
      loop.dispose(); stopVis();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      canvas.remove();
    },
  };
}
