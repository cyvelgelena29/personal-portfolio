/**
 * EDIT YOUR DETAILS HERE, THEN SAVE AND REFRESH THE BROWSER.
 * If you don't have a GitHub or LinkedIn URL ready yet, leave it blank.
 */
const PORTFOLIO = {
  name: 'Cyvel',
  initials: 'CG',
  role: 'Full-Stack Software Engineer',
  email: 'cyvelgelena@gmail.com',
  github: 'https://github.com/cyvelgelena29',
  linkedin: 'https://www.linkedin.com/in/cyvel-gelena/'
};

// Update shared identity and metadata from one configuration object.
document.querySelectorAll('[data-name]').forEach(el => {
  el.textContent = PORTFOLIO.name;
});
document.querySelectorAll('[data-name-short]').forEach(el => {
  el.textContent = PORTFOLIO.initials;
});

document.title = `${PORTFOLIO.name} — ${PORTFOLIO.role}`;
document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);

const emailLink = document.querySelector('[data-email-link]');
if (emailLink) {
  emailLink.textContent = PORTFOLIO.email;
  emailLink.href = `mailto:${PORTFOLIO.email}`;
}

const emailHint = document.querySelector('.contact-card-small');
if (emailHint && !PORTFOLIO.email.endsWith('@example.com')) {
  emailHint.remove();
}

const copyBtn = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('[data-copy-status]');
let copyResetTimer;

if (copyBtn && copyStatus) {
  copyBtn.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PORTFOLIO.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const tempInput = document.createElement('input');
      tempInput.value = PORTFOLIO.email;
      document.body.appendChild(tempInput);
      tempInput.select();
      copied = document.execCommand('copy');
      tempInput.remove();
    }

    copyStatus.textContent = copied ? 'Email copied to clipboard.' : 'Copy failed — please use the email link.';
    copyBtn.textContent = copied ? 'Copied' : 'Copy';
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      copyStatus.textContent = '';
      copyBtn.textContent = 'Copy';
    }, 2500);
  });
}

const configureSocial = (selector, value) => {
  const link = document.querySelector(selector);
  if (!link) return;
  if (/^https:\/\//i.test(value)) {
    link.href = value;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.classList.remove('is-unset');
    link.removeAttribute('aria-disabled');
  } else {
    link.addEventListener('click', event => event.preventDefault());
  }
};

configureSocial('[data-github]', PORTFOLIO.github);
configureSocial('[data-linkedin]', PORTFOLIO.linkedin);

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile navigation drawer with accessible Escape handling.
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav-links');

const setMenuState = open => {
  if (!menu || !nav) return;
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
};

if (menu && nav) {
  menu.addEventListener('click', () => {
    setMenuState(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenuState(false);
      menu.focus();
    }
  });
}

// Highlight active navigation link for visible section.
const navLinks = [...document.querySelectorAll('#nav-links a[href^="#"]:not(.nav-cta)')];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      }
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}
