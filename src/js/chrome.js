// Header menu and footer year, shared by every page.
const root = document.documentElement;
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

const toggle = document.querySelector('.bar-toggle');
const nav = document.getElementById('site-nav');
const behind = document.querySelectorAll('main, .foot');
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('is-open', open);
  root.classList.toggle('menu-open', open);
  behind.forEach((el) => { el.inert = open; });
}
toggle.addEventListener('click', () => setMenu(!isOpen()));
nav.addEventListener('click', (e) => { if (e.target.closest('a') && isOpen()) setMenu(false); });
matchMedia('(min-width: 56.01rem)').addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) { setMenu(false); toggle.focus(); }
});
