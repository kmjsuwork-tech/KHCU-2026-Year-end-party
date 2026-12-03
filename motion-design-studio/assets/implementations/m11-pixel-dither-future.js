// M11 Pixel Dither Future — 4x4 Bayer ordered dithering with step-quantized block size
import { resolveOptions, isReduced, createLoop, fitCanvas } from './core.js';

export const meta = { id: 'M11', name: 'Pixel Dither Future', deps: [] };
const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 2.4, ...opts });
  const img = el.querySelector('img');
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:auto;display:block;image-rendering:pixelated;';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', img?.alt || el.getAttribute('aria-label') || '');
  el.appendChild(canvas);
  const { ctx, w, h } = fitCanvas(canvas, 1);
  const off = document.createElement('canvas');
  const src = img || null;

  const draw = (block) => {
    const sw = Math.max(1, Math.round(w / block)), sh = Math.max(1, Math.round(h / block));
    off.width = sw; off.height = sh;
    const g = off.getContext('2d');
    // A broken or not-yet-loaded image has naturalWidth 0; drawing it throws, so guard on that.
    if (src && src.complete && src.naturalWidth > 0) g.drawImage(src, 0, 0, sw, sh);
    else { g.fillStyle = '#888'; g.fillRect(0, 0, sw, sh); }
    const data = g.getImageData(0, 0, sw, sh);
    const d = data.data;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const i = (y * sw + x) * 4;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const v = lum > BAYER4[(y & 3) * 4 + (x & 3)] ? 255 : 0;   // ordered dither
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    g.putImageData(data, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(off, 0, 0, w, h);
  };

  if (isReduced(o)) { draw(1); return { destroy() { canvas.remove(); } }; }
  const steps = 8;
  const ms = (o.duration * 1000) / o.speed;
  let start = 0;
  const loop = createLoop((dt, now) => {
    if (!start) start = now;
    const t = Math.min(1, (now - start) / ms);
    // Pixel fragmentation: block grows 1 -> 16 in 8 quantized steps, then reconstructs.
    const phase = t < 0.5 ? t * 2 : (1 - t) * 2;
    const block = 1 + Math.floor(phase * steps) * 2;
    draw(block);
    if (t >= 1) loop.stop();
  });
  loop.start();
  return { destroy() { loop.dispose(); canvas.remove(); } };
}
