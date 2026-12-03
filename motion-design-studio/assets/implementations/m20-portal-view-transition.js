// M20 Portal View Transition — View Transition API with a clip-path circle fallback.
import { resolveOptions, isReduced } from './core.js';

export const meta = { id: 'M20', name: 'Portal View Transition', deps: ['View Transition API (browser built-in, fallback provided)'] };

// Run `update` (a function that swaps the DOM) through a portal transition from the element.
export function portalTransition(fromEl, update, opts = {}) {
  const o = resolveOptions({ duration: 0.9, easing: 'outExpo', ...opts });
  const dur = isReduced(o) ? 0 : (o.duration * 1000) / o.speed;
  if (!dur) return Promise.resolve(update());

  if (document.startViewTransition) {
    fromEl.style.viewTransitionName = 'portal';
    const vt = document.startViewTransition(() => update());
    return vt.finished.finally(() => { fromEl.style.viewTransitionName = ''; });
  }

  // Fallback: expand a clip-path circle from the origin, then swap content.
  const r = fromEl.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const max = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const overlay = document.createElement('div');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.cssText = `position:fixed;inset:0;z-index:9999;pointer-events:none;background:inherit;clip-path:circle(0px at ${x}px ${y}px);`;
  document.body.appendChild(overlay);
  return overlay.animate(
    [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${max}px at ${x}px ${y}px)` }],
    { duration: dur, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'forwards' }
  ).finished.then(() => { update(); overlay.remove(); });
}

export function mount(el, opts = {}) {
  const target = opts.href || el.getAttribute('href');
  const handler = (e) => {
    if (!target) return;
    e.preventDefault();
    portalTransition(el, () => { location.href = target; }, opts);
  };
  el.addEventListener('click', handler);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter') handler(e); });
  return { destroy() { el.removeEventListener('click', handler); } };
}
