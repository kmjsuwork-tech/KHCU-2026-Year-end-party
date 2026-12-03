// M10 Spatial Cards — 3D card carousel with focus travel and FLIP expansion
import { resolveOptions, isReduced } from './core.js';

export const meta = { id: 'M10', name: 'Spatial Cards', deps: [] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ duration: 0.6, ...opts });
  const cards = [...el.querySelectorAll('[data-card]')];
  const n = cards.length;
  el.style.perspective = '1000px';
  el.style.position = 'relative';
  el.style.minHeight = '320px';
  let focus = 0;
  const dur = isReduced(o) ? 0 : (o.duration * 1000) / o.speed;

  const layout = () => {
    cards.forEach((c, i) => {
      const d = ((i - focus) % n + n) % n;
      const wrapped = d > n / 2 ? d - n : d;          // -n/2..n/2
      const z = -Math.abs(wrapped) * 120;
      const x = wrapped * 120;
      const ry = -wrapped * 18;
      c.style.transition = dur ? `transform ${dur}ms cubic-bezier(0.16,1,0.3,1), opacity ${dur}ms` : 'none';
      c.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg)`;
      c.style.opacity = Math.abs(wrapped) > 2 ? '0' : String(1 - Math.abs(wrapped) * 0.2);
      c.style.position = 'absolute';
      c.style.left = '50%'; c.style.top = '50%';
      c.setAttribute('aria-hidden', i === focus ? 'false' : 'true');
      c.tabIndex = i === focus ? 0 : -1;
    });
  };

  const expand = (card) => {
    // FLIP: record first rect, apply expanded class, play inverse transform.
    const first = card.getBoundingClientRect();
    card.classList.add('is-open');
    const last = card.getBoundingClientRect();
    if (!dur) return;
    card.animate([
      { transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})` },
      { transform: 'none' },
    ], { duration: dur, easing: 'cubic-bezier(0.16,1,0.3,1)' });
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { focus = (focus + 1) % n; layout(); }
    if (e.key === 'ArrowLeft') { focus = (focus - 1 + n) % n; layout(); }
    if (e.key === 'Enter') expand(cards[focus]);
  };
  const onClick = (e) => {
    const c = e.target.closest('[data-card]');
    if (!c) return;
    const i = cards.indexOf(c);
    if (i !== focus) { focus = i; layout(); } else expand(c);
  };
  el.addEventListener('keydown', onKey);
  el.addEventListener('click', onClick);
  layout();
  return {
    destroy() {
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('click', onClick);
      cards.forEach((c) => { c.style.transform = ''; c.style.transition = ''; c.style.opacity = ''; });
    },
  };
}
