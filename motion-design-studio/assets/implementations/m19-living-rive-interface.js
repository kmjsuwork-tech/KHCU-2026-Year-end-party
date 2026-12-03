// M19 Living Rive Interface — SVG state machine (idle / attentive / pressed / celebrate).
// Not a Rive runtime: .riv files are NOT used here. Differences are stated in references/m19-*.md.
import { resolveOptions, isReduced, createLoop } from './core.js';

export const meta = { id: 'M19', name: 'Living Rive Interface (SVG FSM fallback)', deps: [] };

const TRANSITIONS = {
  idle:      { pointerenter: 'attentive', press: 'pressed', success: 'celebrate' },
  attentive: { pointerleave: 'idle', press: 'pressed', success: 'celebrate' },
  pressed:   { release: 'attentive', success: 'celebrate' },
  celebrate: { done: 'idle' },
};
const DURATION = { idle: 0, attentive: 300, pressed: 150, celebrate: 800 };

export function mount(el, opts = {}) {
  const o = resolveOptions({ ...opts });
  const eye = el.querySelector('[data-eye]');
  const body = el.querySelector('[data-body]');
  let state = 'idle', enteredAt = 0, px = 0, py = 0;
  const send = (ev) => {
    const next = TRANSITIONS[state][ev];
    if (!next) return;
    state = next; enteredAt = performance.now();
    el.dataset.state = state;
  };
  const onEnter = () => send('pointerenter');
  const onLeave = () => send('pointerleave');
  const onDown = () => send('press');
  const onUp = () => send('release');
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width));
    py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
  };
  const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { send('press'); setTimeout(() => send('release'), 150); } };
  el.tabIndex = 0;
  el.setAttribute('role', 'button');
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('pointerleave', onLeave);
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('keydown', onKey);
  el.dataset.state = state;

  // External state input, e.g. el.dispatchEvent(new CustomEvent('rive:success'))
  const onExternal = () => send('success');
  el.addEventListener('rive:success', onExternal);

  const loop = createLoop((dt, now) => {
    const t = now / 1000;
    if (state === 'celebrate' && now - enteredAt > DURATION.celebrate) send('done');
    const breathe = isReduced(o) ? 0 : Math.sin(t * 2) * 0.02;
    const lift = state === 'attentive' ? -2 : state === 'pressed' ? 2 : 0;
    if (body) body.style.transform = `translateY(${(lift + breathe * 10).toFixed(2)}px) scale(${(1 + breathe).toFixed(3)})`;
    if (eye) eye.style.transform = `translate(${(px * 6).toFixed(2)}px, ${(py * 6).toFixed(2)}px)`;
  });
  loop.start();
  return {
    state: () => state,
    destroy() {
      loop.dispose();
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('rive:success', onExternal);
    },
  };
}
