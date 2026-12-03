// M18 Audio Reactive Geometry — Web Audio AnalyserNode split into bass / mid / treble.
// If no audio source is connected the module runs in SIMULATION mode and says so via data-mode.
import { resolveOptions, isReduced, createLoop, fitCanvas, lerp, clamp } from './core.js';

export const meta = { id: 'M18', name: 'Audio Reactive Geometry', deps: ['Web Audio API (browser built-in)'] };

export function mount(el, opts = {}) {
  const o = resolveOptions({ intensity: 60, ...opts });
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  el.style.position = el.style.position || 'relative';
  el.appendChild(canvas);
  const badge = document.createElement('div');
  badge.style.cssText = 'position:absolute;left:8px;top:8px;font:12px system-ui;color:#fff;background:rgba(0,0,0,.5);padding:2px 6px;border-radius:4px;';
  el.appendChild(badge);
  const { ctx, w, h } = fitCanvas(canvas, 2);

  let analyser = null, data = null, mode = 'simulation';
  const smooth = { bass: 0, mid: 0, treble: 0 };
  // Attack/release smoothing: rise fast, fall slowly.
  const follow = (key, v) => {
    const a = v > smooth[key] ? 0.6 : 0.12;
    smooth[key] = lerp(smooth[key], v, a);
    return smooth[key];
  };
  const bands = (arr) => {
    const n = arr.length;
    const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += arr[i]; return s / Math.max(1, b - a) / 255; };
    return { bass: avg(0, n * 0.05 | 0), mid: avg(n * 0.05 | 0, n * 0.35 | 0), treble: avg(n * 0.35 | 0, n * 0.8 | 0) };
  };

  // Caller can connect a source: mount(el, { audioNode }) where audioNode is a Web Audio node.
  if (o.audioNode && o.audioNode.context) {
    analyser = o.audioNode.context.createAnalyser();
    analyser.fftSize = 512;
    o.audioNode.connect(analyser);
    data = new Uint8Array(analyser.frequencyBinCount);
    mode = 'audio';
  }
  badge.textContent = mode === 'audio' ? 'AUDIO: live analysis' : 'SIMULATION MODE (no audio source)';
  el.dataset.mode = mode;

  const drawRing = (t, b) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, base = Math.min(w, h) * 0.2;
    const pulse = 1 + b.bass * 0.8 * (o.intensity / 60);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2 + b.treble * 6;
    ctx.beginPath(); ctx.arc(cx, cy, base * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#06d6a0'; ctx.lineWidth = 1 + b.mid * 4;
    ctx.beginPath(); ctx.arc(cx, cy, base * (1.5 + b.mid * 0.6), 0, Math.PI * 2); ctx.stroke();
  };

  const loop = createLoop((dt, now) => {
    let raw;
    if (analyser) { analyser.getByteFrequencyData(data); raw = bands(data); }
    else {
      // Simulation: deterministic sine mix, clearly labeled above.
      const t = now / 1000;
      raw = { bass: 0.5 + 0.5 * Math.sin(t * 2.1), mid: 0.5 + 0.5 * Math.sin(t * 3.7 + 1), treble: 0.5 + 0.5 * Math.sin(t * 6.3 + 2) };
    }
    const b = { bass: clamp(follow('bass', raw.bass)), mid: clamp(follow('mid', raw.mid)), treble: clamp(follow('treble', raw.treble)) };
    drawRing(now / 1000, b);
  });
  if (isReduced(o)) { drawRing(0, { bass: 0.2, mid: 0.2, treble: 0.2 }); return { destroy() { canvas.remove(); badge.remove(); } }; }
  loop.start();
  return { mode, destroy() { loop.dispose(); canvas.remove(); badge.remove(); } };
}
