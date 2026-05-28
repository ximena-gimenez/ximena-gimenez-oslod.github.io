/* ═══════════════════════════════════════════════════════════════
   XIMENA GIMENEZ — Portfolio Operativo Estratégico
   script.js · Interacciones y comportamiento
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── SCROLL REVEAL ─────────────────────────────────────────────── */
function initReveal() {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }),
    { threshold: 0.07, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ── NAV SCROLL SHADOW ─────────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── SMOOTH ANCHOR SCROLL ──────────────────────────────────────── */
function initAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // nav height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ── CASE STUDY ACCORDION ──────────────────────────────────────── */
function toggleCs(el) {
  const isOpen = el.classList.contains('open');
  // Cierra todos los demás
  document.querySelectorAll('.cs.open').forEach(cs => {
    if (cs !== el) cs.classList.remove('open');
  });
  el.classList.toggle('open', !isOpen);
}
// Exponer globalmente para onclick inline
window.toggleCs = toggleCs;

/* ── BAR ANIMATION RE-TRIGGER ──────────────────────────────────── */
function initBarAnims() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.bar-fill, .skill-fill, .tool-bar-fill').forEach(fill => {
          fill.style.animation = 'none';
          void fill.offsetHeight; // force reflow
          fill.style.animation = '';
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.bar-group, .skill-block, .tool-grid').forEach(el => io.observe(el));
}

/* ── ACTIVE NAV LINK ───────────────────────────────────────────── */
function initActiveNav() {
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!links.length) return;

  const sectionIds = Array.from(links).map(a => a.getAttribute('href').slice(1));
  const sections   = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--sage)' : '';
          a.style.borderBottomColor = a.getAttribute('href') === `#${id}` ? 'var(--sage)' : '';
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => io.observe(s));
}

/* ── INIT ──────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNav();
  initAnchors();
  initBarAnims();
  initActiveNav();
});
