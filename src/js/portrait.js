// Turns the traced portrait into one continuous thread: the strokes are put in an order where each
// starts near the end of the last, and the whole length is wound along a single knotted curve.
const NUM = /-?\d+(?:\.\d+)?/g;

export function readStrokes(svg) {
  return [...svg.querySelectorAll('path')].map((path) => {
    const n = path.getAttribute('d').match(NUM).map(Number);
    return Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2], n[i * 2 + 1]]);
  }).filter((points) => points.length > 1);
}

const gap = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;

export function threadOrder(strokes) {
  const left = [...strokes];
  // Begin where the shirt meets the stripe, bottom left.
  left.sort((a, b) => (b[0][1] - b[0][0]) - (a[0][1] - a[0][0]));
  const order = [left.shift()];
  while (left.length) {
    const end = order.at(-1).at(-1);
    let best = 0, distance = Infinity, flip = false;
    left.forEach((s, i) => {
      const head = gap(end, s[0]), tail = gap(end, s.at(-1));
      if (Math.min(head, tail) < distance) { distance = Math.min(head, tail); best = i; flip = tail < head; }
    });
    const [next] = left.splice(best, 1);
    order.push(flip ? next.reverse() : next);
  }
  return order;
}

// One smooth, never-repeating curve, wound like a dropped cable.
export function knot(u, width, height) {
  const t = u * Math.PI * 2;
  return [
    width * (0.5 + 0.27 * Math.sin(7.3 * t + 0.4) + 0.13 * Math.sin(17.1 * t) + 0.06 * Math.sin(3.1 * t)),
    height * (0.62 + 0.18 * Math.cos(5.9 * t) + 0.1 * Math.cos(15.7 * t + 1.1) + 0.05 * Math.sin(2.3 * t)),
  ];
}

export function buildThread(strokes, width, height) {
  const order = threadOrder(strokes);
  const lengths = order.map((s) => s.slice(1).reduce((sum, p, i) => sum + Math.sqrt(gap(p, s[i])), 0));
  const total = lengths.reduce((a, b) => a + b, 0);
  let run = 0;
  return order.map((points, i) => {
    const from = run / total;
    let along = 0;
    const at = [];
    const tangled = points.map((p, k) => {
      if (k) along += Math.sqrt(gap(p, points[k - 1]));
      at.push((run + along) / total);
      return knot((run + along) / total, width, height);
    });
    run += lengths[i];
    return { points, tangled, from, at };
  });
}
