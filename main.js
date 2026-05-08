/* DesignVault — main.js */

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
if (cursor && ring) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
    rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
    requestAnimationFrame(animCursor);
  }
  animCursor();
}

/* ── NAV SCROLL ── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
}

/* ── INTERSECTION ANIMATIONS ── */
const animEls = document.querySelectorAll('[data-anim]');
if (animEls.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  animEls.forEach(el => obs.observe(el));
}

/* ── COUNT-UP ── */
function countUp(el, target, suffix) {
  let val = 0;
  const step = target / 40;
  const interval = setInterval(() => {
    val = Math.min(val + step, target);
    el.textContent = Math.round(val);
    if (val >= target) clearInterval(interval);
  }, 30);
}
const countEls = document.querySelectorAll('.stat-n[data-count]');
if (countEls.length) {
  const obs2 = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        countUp(el, parseInt(el.dataset.count), '');
        obs2.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  countEls.forEach(el => obs2.observe(el));
}

/* ── ACTIVE NAV LINK ── */
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(a => {
  const href = a.getAttribute('href');
  if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  else a.classList.remove('active');
});
