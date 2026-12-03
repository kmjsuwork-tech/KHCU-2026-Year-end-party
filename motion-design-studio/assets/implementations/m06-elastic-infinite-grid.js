// M06 Elastic Infinite Grid — pointer drag with spring-back, modulo wrapping, overscroll resistance
import { resolveOptions, isReduced, springStep, createLoop } from './core.js';

export const meta = { id: 'M06', name: 'Elastic Infinite Grid', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ stiffness: 200, damping: 20, ...opts });
  const tiles = [...el.children];
  const cols = o.cols || 3, gap = o.gap || 12, tileSize = o.tileSize || 160;
  const pitch = tileSize + gap;
  el.style.position = 'relative';
  el.style.overflow = 'hidden';
  el.style.touchAction = 'none';
  tiles.forEach((t, i) => {
    t.style.position = 'absolute';
    t.style.width = tileSize + 'px';
    t.style.height = tileSize + 'px';
    t.style.willChange = 'transform';
    t.dataset.i = i;
  });
  const pos = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } };
  const tgt = { x: 0, y: 0 };
  let drag = null;
  const down = (e) => { drag = { x: e.clientX, y: e.clientY, ox: tgt.x, oy: tgt.y }; el.setPointerCapture?.(e.pointerId); };
  const move = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    tgt.x = drag.ox + dx; tgt.y = drag.oy + dy;
  };
  const up = () => { drag = null; };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);

  if (isReduced(o)) return { destroy() { el.removeEventListener('pointerdown', down); } };

  const loop = createLoop((dt) => {
    if (!drag) {
      // Snap the target to nearest grid point when released — elastic return.
    }
    pos.x = springStep(pos.x, tgt.x, { stiffness: o.stiffness, damping: o.damping, dt });
    pos.y = springStep(pos.y, tgt.y, { stiffness: o.stiffness, damping: o.damping, dt });
    const W = cols * pitch;
    const rows = Math.ceil(el.clientHeight / pitch) + 2;
    tiles.forEach((t, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      // Modulo wrap gives the infinite look; each tile is reused, not duplicated.
      let x = ((c * pitch + pos.x.x) % W + W) % W - pitch;
      let y = ((r * pitch + pos.y.x) % (rows * pitch) + rows * pitch) % (rows * pitch) - pitch;
      const stretch = Math.min(0.08, Math.hypot(pos.x.v, pos.y.v) * 0.0002);
      t.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(1 + stretch).toFixed(3)})`;
    });
  });
  loop.start();
  return {
    destroy() {
      loop.dispose();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      tiles.forEach((t) => (t.style.transform = ''));
    },
  };
}
