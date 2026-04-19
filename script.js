/* ── NAVBAR scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── HAMBURGER menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* close menu on outside click */
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* ── HERO reveal on load ── */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal-hero').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 220);
    });
  }, 150);
});

/* ── INTERSECTION OBSERVER scroll reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── SMOOTH ACTIVE nav link highlighting ── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

/* ── CONTACT FORM ── */
const form    = document.getElementById('interestForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  /* Simulate submission (replace with real endpoint as needed) */
  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 1000);
});

/* ── PARALLAX on hero decorative elements ── */
const decoElements = document.querySelectorAll('.deco');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  decoElements.forEach((el, i) => {
    const speed = (i % 3 === 0) ? 0.08 : (i % 3 === 1) ? 0.05 : 0.12;
    el.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });

/* ── Hover tilt on service & price cards ── */
function addTilt(selector) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
addTilt('.svc-card');
addTilt('.edu-card');

/* ── Bee floating animation stagger for spec items ── */
document.querySelectorAll('.spec-bee').forEach((bee, i) => {
  bee.style.animationDelay = `${i * 0.3}s`;
  bee.style.animation = `float ${2.5 + i * 0.2}s ease-in-out infinite`;
});

/* ── Smooth scroll polyfill for older browsers ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
