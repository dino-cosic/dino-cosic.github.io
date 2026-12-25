// The hero portrait: one tangled thread runs in, then straightens stroke by stroke into the drawing.
// Afterwards the pointer parts the nearby lines. Drawing happens only while something moves.
import { buildThread, readStrokes } from './portrait.js';

const W = 640, H = 838, MARGIN = 0.1;
const RUN_IN = 0.8, RELEASE = 0.85, SPREAD = 0.75, STROKE = 0.8;
const END = RELEASE + SPREAD + STROKE;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t) => Math.min(1, Math.max(0, t));

export function initHeroScene({ canvas, svg }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  const thread = buildThread(readStrokes(svg), W, H);
  const colours = ['--white', '--yellow'].map((name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim());
  let scale = 1, start = 0, raf = 0, visible = true, push = 0, pushTo = 0;
  const at = { x: 0, y: 0 }, to = { x: 0, y: 0 };

  function draw(time) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, W * MARGIN * scale, H * MARGIN * scale);
    ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const shown = ease(clamp(time / RUN_IN));
    // Two passes, one per colour: thread still moving is yellow, settled line is white.
    for (const moving of [false, true]) {
      ctx.strokeStyle = colours[moving ? 1 : 0];
      ctx.beginPath();
      for (const { points, tangled, from, at: along } of thread) {
        if (from > shown) break;
        const t = clamp((time - RELEASE - from * SPREAD) / STROKE);
        if ((t > 0 && t < 0.92) !== moving) continue;
        for (let i = 0; i < points.length; i++) {
          // Released by position along the thread, so neighbouring ends travel together.
          const e = ease(clamp((time - RELEASE - along[i] * SPREAD) / STROKE));
          let x = tangled[i][0] + (points[i][0] - tangled[i][0]) * e;
          let y = tangled[i][1] + (points[i][1] - tangled[i][1]) * e;
          if (push > 0.004) {
            const dx = x - at.x, dy = y - at.y;
            const f = Math.exp(-(dx * dx + dy * dy) / 7000) * 0.3 * push;
            x += dx * f; y += dy * f;
          }
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
      }
      ctx.stroke();
    }
  }
  function frame(now) {
    raf = 0;
    start ||= now;
    const time = (now - start) / 1000;
    at.x += (to.x - at.x) * 0.18; at.y += (to.y - at.y) * 0.18;
    push += (pushTo - push) * 0.12;
    draw(time);
    const moving = time < END + 0.1 || Math.abs(pushTo - push) > 0.004 || Math.hypot(to.x - at.x, to.y - at.y) > 0.3;
    if (moving && visible) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };

  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    scale = canvas.width / (W * (1 + 2 * MARGIN));
    draw(start ? (performance.now() - start) / 1000 : 0);
    wake();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(canvas);

  addEventListener('pointermove', (e) => {
    if (!visible || e.pointerType === 'touch') return;
    const box = canvas.getBoundingClientRect();
    const inside = e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom;
    if (!inside && !pushTo) return;
    pushTo = inside ? 1 : 0;
    if (inside) {
      to.x = ((e.clientX - box.left) / box.width) * W * (1 + 2 * MARGIN) - W * MARGIN;
      to.y = ((e.clientY - box.top) / box.height) * H * (1 + 2 * MARGIN) - H * MARGIN;
      if (push < 0.02) { at.x = to.x; at.y = to.y; }
    }
    wake();
  }, { passive: true });
  return true;
}
