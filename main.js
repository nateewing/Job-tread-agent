/* ============================================
   ALASKA YACHT SERVICES — MAIN JS
   ============================================ */

// Sticky nav scroll effect
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.querySelectorAll('span').forEach((s, i) => {
    if (open) {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (i === 1) s.style.opacity = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      s.style.transform = '';
      s.style.opacity = '';
    }
  });
});

// Close mobile nav on link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.service-card, .region-feature, .process-step, .about-content, .strip-item, .contact-info, .contact-form-wrap'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// Contact form — basic client-side feedback
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('.btn-submit');
  const name = form.querySelector('#name').value.trim();
  const email = form.querySelector('#email').value.trim();
  const message = form.querySelector('#message').value.trim();

  if (!name || !email) {
    showFormMsg('Please enter your name and email address.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFormMsg('Please enter a valid email address.', 'error');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending…';

  // Simulate async submission (replace with real endpoint)
  setTimeout(() => {
    showFormMsg('Thank you! We\'ll be in touch within the hour.', 'success');
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }, 1200);
});

function showFormMsg(text, type) {
  let msg = form.querySelector('.form-feedback');
  if (!msg) {
    msg = document.createElement('p');
    msg.className = 'form-feedback';
    form.appendChild(msg);
  }
  msg.textContent = text;
  msg.style.cssText = `
    text-align:center;
    font-size:0.82rem;
    padding:0.75rem;
    border-radius:4px;
    margin-top:0.5rem;
    background:${type === 'success' ? 'rgba(201,168,76,0.15)' : 'rgba(220,50,50,0.15)'};
    color:${type === 'success' ? '#c9a84c' : '#e05555'};
    border:1px solid ${type === 'success' ? 'rgba(201,168,76,0.3)' : 'rgba(220,50,50,0.3)'};
  `;
  setTimeout(() => msg.remove(), 5000);
}
