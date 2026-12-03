// M01 Kinetic Editorial — word-level mask slide-up with stagger (Web Animations API)
import { resolveOptions, isReduced, ease } from './core.js';

export const meta = { id: 'M01', name: 'Kinetic Editorial', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 1.2, stagger: 0.04, easing: 'outCubic', ...opts });
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  el.textContent = '';
  const spans = words.map((w, i) => {
    const mask = document.createElement('span');
    mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;margin-right:0.25em;';
    const inner = document.createElement('span');
    inner.textContent = w;
    inner.setAttribute('aria-hidden', 'true');
    inner.style.display = 'inline-block';
    mask.appendChild(inner);
    el.appendChild(mask);
    return inner;
  });

  const cubic = o.easing === 'outCubic' ? 'cubic-bezier(0.16, 1, 0.3, 1)' : o.easing;
  if (isReduced(o)) return { destroy() {}, play() {} };

  const anims = [];
  const play = () => {
    anims.forEach((a) => a.cancel());
    anims.length = 0;
    spans.forEach((s, i) => {
      const a = s.animate(
        [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
        { duration: o.duration * 1000 / o.speed, delay: (o.delay + i * o.stagger) * 1000 / o.speed, easing: cubic, fill: 'both' }
      );
      anims.push(a);
    });
  };
  play();
  return {
    play,
    destroy() { anims.forEach((a) => a.cancel()); el.textContent = el.getAttribute('aria-label') || el.textContent; },
  };
}

export const _ease = ease; // re-export for tests
