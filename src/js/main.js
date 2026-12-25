import './chrome.js';
import { initFlagDemo } from './flag-demo.js';
import { initHeroScene } from './hero-scene.js';
import { initStripe } from './stripe.js';

const root = document.documentElement;
const CAREER_START = new Date(2019, 2, 1); // March 2019

// ---- dynamic dates ----
const years = Math.floor((new Date() - CAREER_START) / (365.25 * 24 * 3600 * 1000));
document.querySelectorAll('[data-years]').forEach((el) => { el.textContent = String(years); });

const nav = document.getElementById('site-nav');

// ---- current section in the nav ----
// Only in-page links take part; "Writing" leads to /blog/ and has no section here.
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = document.querySelectorAll('main > section');
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    // A section without a link, such as the opening, clears the mark.
    links.forEach((a) => {
      if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => spy.observe(s));

// ---- contact: copy the address for people without a mail client ----
const copyBtn = document.querySelector('.copy');
const copyStatus = document.querySelector('.copy-status');
const copyLabel = document.querySelector('.copy-label');
if (copyBtn && navigator.clipboard) {
  copyBtn.hidden = false;
  let reset = 0;
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.classList.add('is-done');
      copyLabel.textContent = 'Copied';
      copyStatus.textContent = 'Email address copied';
    } catch {
      copyStatus.textContent = 'Could not copy. Select the address instead.';
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      copyBtn.classList.remove('is-done');
      copyLabel.textContent = 'Copy email';
      copyStatus.textContent = '';
    }, 2000);
  });
}

// ---- the stripe, the portrait and the flagrm demo ----
initStripe();
initFlagDemo(document.querySelector('.demo'));
// Reduced motion keeps the finished SVG drawing; so does a failure here.
if (root.classList.contains('threading')) {
  try {
    if (!initHeroScene({ canvas: document.getElementById('portrait-thread'), svg: document.getElementById('portrait') })) throw new Error('no canvas');
  } catch {
    root.classList.remove('threading');
  }
}
