// The painted stripe. Each [data-route] section owns one length of it, and the lengths meet at the
// section edges, so together they read as one stripe running down the page. It is painted along
// its route as the page scrolls and stays painted. Reduced motion gets it finished.
const NS = 'http://www.w3.org/2000/svg';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function geometry(el) {
  const w = el.clientWidth, h = el.clientHeight;
  const b = el.querySelector('.route-ruler').offsetWidth;
  const wide = innerWidth > 896;
  const r = b * 0.73;
  const gutter = Math.min(72, Math.max(20, w * 0.0335));
  const right = wide ? w - gutter - b / 2 : w - b / 2;
  const left = wide ? gutter + b / 2 : b / 2;
  // Hard against the screen edge, for the rows the stripe opens into.
  const edge = w - b / 2;
  return { el, w, h, b, r, left, right, edge, wide };
}

const ROUTES = {
  // In from the left, one loop, out along the right edge.
  loop({ w, h, b, r, right, wide }) {
    const y = h - r, c = wide ? w * (w < 1200 ? 0.49 : 0.504) : w * 0.27, q = b * (wide ? 1.13 : 1.2);
    return { d: `M0 ${y}H${c}A${q} ${q} 0 1 0 ${c - 0.1} ${y}H${right - r}A${r} ${r} 0 0 1 ${right} ${h}`, b };
  },
  rightToLeft({ h, b, r, left, right }) {
    const y = h - r;
    return { d: `M${right} 0V${y - r}A${r} ${r} 0 0 1 ${right - r} ${y}H${left + r}A${r} ${r} 0 0 0 ${left} ${h}`, b };
  },
  leftToRight({ h, b, r, left, edge }) {
    const y = h - r;
    return { d: `M${left} 0V${y - r}A${r} ${r} 0 0 0 ${left + r} ${y}H${edge - r}A${r} ${r} 0 0 1 ${edge} ${h}`, b };
  },
  // Straight down behind the rows its bands open into (see .habit in site.css).
  open({ el, b, edge }) {
    const rows = el.querySelector('.habits');
    return { d: `M${edge} 0V${rows.offsetTop + rows.offsetHeight - b * 0.3}`, b };
  },
  // In from the right, down the side of the photograph, and out left underneath it.
  frame({ el, w, h, b, r, wide }) {
    const photo = el.querySelector('.about-art');
    if (!wide) return { d: `M${w} ${photo.offsetTop + photo.offsetHeight + b / 2}H0`, b };
    const x = photo.offsetLeft + photo.offsetWidth + b / 2, top = b * 0.95, foot = h - b / 2;
    return { d: `M${w} ${top}H${x + r}A${r} ${r} 0 0 0 ${x} ${top + r}V${foot - r}A${r} ${r} 0 0 1 ${x - r} ${foot}H0`, b };
  },
  // The stripe writes the one-line D of the logo.
  mark({ w, h, b, wide }) {
    const s = wide ? Math.min(w * 0.0095, 17) : Math.min(w / 62, 8);
    const x = wide ? w - 58 * s - w * 0.02 : w - 60 * s;
    const y = wide ? b * 0.6 - 10.8 * s : h - 62 * s;
    const p = (px, py) => `${(x + px * s).toFixed(1)} ${(y + py * s).toFixed(1)}`;
    return {
      d: `M${-b} ${(y + 14 * s).toFixed(1)}L${p(35, 14)}A${18 * s} ${18 * s} 0 0 1 ${p(35, 50)}C${p(26, 50)} ${p(21, 43.2)} ${p(15.2, 43.7)}C${p(8.6, 44.3)} ${p(8.2, 54.2)} ${p(14.4, 55.2)}C${p(19.4, 56)} ${p(23, 51)} ${p(23, 42)}V${(y + 14 * s).toFixed(1)}`,
      b: 5.6 * s,
    };
  },
};

// The share of the route that lies above a depth, read between samples so the tip moves evenly.
function reachedAt(reach, depth) {
  let i = reach.length - 1;
  while (i > 0 && reach[i] > depth) i -= 1;
  const step = (reach[i + 1] ?? 0) - reach[i];
  return Math.min(1, (i + (step > 0 ? Math.max(0, (depth - reach[i]) / step) : 0)) / (reach.length - 1));
}

const BANDS = [1, 0.627, 0.227];

export function initStripe() {
  const routes = [...document.querySelectorAll('[data-route]')].map((el) => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'route');
    svg.setAttribute('aria-hidden', 'true');
    const lines = BANDS.map((_, i) => {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('class', `route-${i + 1}`);
      svg.append(path);
      return path;
    });
    const ruler = document.createElement('i');
    ruler.className = 'route-ruler';
    ruler.style.cssText = 'position:absolute;width:var(--stripe);height:0;visibility:hidden';
    el.prepend(svg, ruler);
    return { el, lines, kind: el.dataset.route, length: 0, done: still ? 1 : 0, reach: [] };
  });

  function paint(route) {
    const { length, done } = route;
    for (const { style } of route.lines) {
      // A finished length drops its dash, so it meets the next section without a gap.
      style.strokeDasharray = done >= 1 ? 'none' : `${length} ${length + 10}`;
      style.strokeDashoffset = done >= 1 ? '0' : String(length * (1 - done));
    }
    // In the opened section the tip runs ahead, past the foot of the screen, so no gap shows beside
    // the rows. Each row is painted out of its band when the tip is well past its top.
    if (route.kind !== 'open') return;
    const list = route.el.querySelector('.habits');
    for (const row of list.children) row.classList.toggle('is-waiting', done < 1 && length * done < list.offsetTop + row.offsetTop + innerHeight * 0.18);
  }
  function measure(route) {
    const { d, b } = ROUTES[route.kind](geometry(route.el));
    route.lines.forEach((line, i) => { line.setAttribute('d', d); line.style.strokeWidth = `${b * BANDS[i]}px`; });
    route.length = route.lines[0].getTotalLength();
    // How deep into the section each point of the route lies, so scroll depth maps to painted length.
    let deepest = 0;
    route.reach = Array.from({ length: 61 }, (_, i) => {
      deepest = Math.max(deepest, route.lines[0].getPointAtLength((route.length * i) / 60).y);
      return deepest;
    });
    paint(route);
  }
  routes.forEach(measure);
  const sizes = new ResizeObserver((entries) => {
    for (const { target } of entries) measure(routes.find((r) => r.el === target));
    if (!still) wake();
  });
  routes.forEach((r) => sizes.observe(r.el));
  if (still) return;

  let raf = 0, last = 0;
  const start = performance.now();
  function frame(now) {
    raf = 0;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    let busy = false;
    routes.forEach((route, i) => {
      if (route.done >= 1) return;
      const box = route.el.getBoundingClientRect();
      const before = routes[i - 1];
      let target;
      if (route.kind === 'loop') {
        // The opening paints itself, whatever the scroll position.
        // It sets off at once and slows a little through the loop and the turn.
        const t = Math.min(1, Math.max(0, (now - start) / 1500));
        route.done = 1 - (1 - t) ** 1.4;
        paint(route);
        busy ||= t < 1;
        return;
      }
      if (box.bottom < 0) target = 1;
      else {
        const waiting = before && before.done < 0.995 && before.el.getBoundingClientRect().bottom > 0;
        const depth = innerHeight * (route.kind === 'open' ? 1.04 : 0.82) - box.top;
        if (waiting) target = 0;
        else if (atEnd && i === routes.length - 1) target = 1;
        else target = depth <= 0 ? 0 : reachedAt(route.reach, depth);
      }
      const gap = target - route.done;
      if (box.bottom < 0) route.done = 1;
      else if (gap > 0.0005) {
        const fastest = (3600 * dt) / route.length;
        route.done = Math.min(1, route.done + Math.min(fastest, gap * (1 - Math.exp(-9 * dt)) + 0.0004));
        if (route.done > 0.998) route.done = 1;
        busy = true;
      } else return;
      paint(route);
    });
    if (busy) raf = requestAnimationFrame(frame); else last = 0;
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  addEventListener('scroll', wake, { passive: true });
  wake();
}
