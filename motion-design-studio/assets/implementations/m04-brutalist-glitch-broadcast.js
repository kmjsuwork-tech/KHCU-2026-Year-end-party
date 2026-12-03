// M04 Brutalist Glitch Broadcast — seeded channel cuts with RGB split, rate-limited
import { resolveOptions, isReduced, rng } from './core.js';

export const meta = { id: 'M04', name: 'Brutalist Glitch Broadcast', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 50, duration: 0.8, seed: 3, ...opts });
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.setAttribute('data-glitch', '');
  el.style.position = 'relative';
  el.style.display = 'inline-block';
  const layers = ['r', 'b'].map((c) => {
    const s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.textContent = text;
    s.style.cssText = `position:absolute;left:0;top:0;opacity:0;pointer-events:none;color:${c === 'r' ? '#ff2d55' : '#00e5ff'};mix-blend-mode:screen;`;
    el.appendChild(s);
    return s;
  });
  if (isReduced(o)) { layers.forEach((s) => s.remove()); return { destroy() {} }; }

  const rand = rng(o.seed);
  const cuts = Math.max(3, Math.round((o.intensity / 100) * 6 + 2));
  const stepMs = Math.max(40, Math.min(120, (o.duration * 1000) / cuts)); // 40–120ms cuts
  let timer = 0, n = 0;
  const cut = () => {
    const amp = (o.intensity / 100) * 8;
    layers[0].style.transform = `translate(${(rand() - 0.5) * amp}px, ${(rand() - 0.5) * 2}px)`;
    layers[1].style.transform = `translate(${(rand() - 0.5) * -amp}px, 0)`;
    layers.forEach((s) => (s.style.opacity = rand() > 0.4 ? '0.8' : '0'));
    el.style.transform = `translateX(${rand() > 0.7 ? (rand() - 0.5) * amp : 0}px)`;
    if (++n >= cuts) return finish();
    timer = setTimeout(cut, stepMs / o.speed);
  };
  const finish = () => {
    layers.forEach((s) => (s.style.opacity = '0'));
    el.style.transform = '';
  };
  timer = setTimeout(cut, 0);
  return {
    destroy() { clearTimeout(timer); layers.forEach((s) => s.remove()); el.style.transform = ''; },
  };
}
