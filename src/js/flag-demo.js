// flagrm at work: the flag, struck out, gone, a check fails, the leftover goes, verified.
// The page ships the finished state, so without scripts or motion it reads as the result.
const STEPS = [
  [900, 'Feature flag: NewCheckout'],
  [1000, 'Removing the flag and its OFF path'],
  [1000, 'Running verify'],
  [1800, 'Verify failed, so the agent keeps going'],
  [1000, 'Removing the unused class'],
  [1000, 'Running verify again'],
  [0, 'Verified. Now it can finish.'],
];

export function initFlagDemo(demo) {
  if (!demo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const status = demo.querySelector('.demo-status');
  const again = demo.querySelector('button');
  let timer = 0;
  const show = (step) => {
    demo.dataset.step = String(step);
    status.textContent = STEPS[step][1];
    again.hidden = step !== STEPS.length - 1;
    if (STEPS[step][0]) timer = setTimeout(show, STEPS[step][0], step + 1);
  };
  // Back to the start in one cut, so the strikes don't play backwards.
  const rewind = () => {
    demo.classList.add('is-cut');
    demo.dataset.step = '0';
    void demo.offsetHeight;
    demo.classList.remove('is-cut');
  };
  const run = () => { clearTimeout(timer); rewind(); show(0); };
  // Hold the panel's full height so nothing below it moves while lines come and go.
  const code = demo.querySelector('.demo-code');
  const hold = () => { code.style.minHeight = ''; rewind(); code.style.minHeight = `${code.offsetHeight}px`; };
  hold();
  status.textContent = STEPS[0][1];
  again.addEventListener('click', () => { demo.focus({ preventScroll: true }); run(); });
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    run();
  }, { threshold: 0.55 });
  seen.observe(demo);
}
