// M15 Variable Type Organism — per-glyph wght/wdth breathing with phase offset (needs a variable font)
import { resolveOptions, isReduced, createLoop } from './core.js';

export const meta = { id: 'M15', name: 'Variable Type Organism', deps: ['variable font file (user-provided, check license)'] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 60, speed: 1, ...opts });
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  // Verify the font actually supports the variation axes; otherwise the effect silently does nothing.
  const supportsVar = typeof CSS !== 'undefined' && CSS.supports?.('font-variation-settings', "'wght' 400");
  const glyphs = [...text].map((ch) => {
    const s = document.createElement('span');
    s.textContent = ch;
    s.setAttribute('aria-hidden', 'true');
    s.style.display = 'inline-block';
    el.appendChild(s);
    return s;
  });
  if (!supportsVar || isReduced(o)) return { destroy() { el.textContent = text; } };

  const amp = (o.intensity / 100);
  const period = 2.4 / o.speed;
  const loop = createLoop((dt, now) => {
    const t = now / 1000;
    glyphs.forEach((g, i) => {
      const phase = i * 0.45;
      const wght = 400 + Math.sin((2 * Math.PI * t) / period + phase) * 300 * amp;   // 100–700 band
      const wdth = 100 + Math.sin((2 * Math.PI * t) / period + phase * 0.7) * 20 * amp;
      g.style.fontVariationSettings = `'wght' ${wght.toFixed(0)}, 'wdth' ${wdth.toFixed(1)}`;
    });
  });
  loop.start();
  return {
    destroy() { loop.dispose(); el.textContent = text; },
  };
}
