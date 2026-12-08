/* Add verified contact details here before enabling email composition. */
const PORTFOLIO_EMAIL = '';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}));

const sectionLinks = [...document.querySelectorAll('.main-nav a')];
const observedSections = [...document.querySelectorAll('main section[id]')];
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}` || (entry.target.id === 'home' && link.hash === '#top')));
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
observedSections.forEach(section => activeObserver.observe(section));

const revealItems = document.querySelectorAll('.section-kicker, .section-title-row, .career-item, .expertise-card, .education-card, .project-placeholder, .impact-points article, .resume-card, .contact-form');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach(item => { item.classList.add('reveal'); revealObserver.observe(item); });
}

const backTop = document.querySelector('.back-top');
const updateBackTop = () => backTop.classList.toggle('visible', window.scrollY > 600);
window.addEventListener('scroll', updateBackTop, { passive: true });
updateBackTop();
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('.contact-form');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, textarea')];
  let valid = true;
  fields.forEach(field => {
    const error = field.parentElement.querySelector('.field-error');
    let message = '';
    if (!field.value.trim()) message = 'Please complete this field.';
    else if (field.type === 'email' && !emailPattern.test(field.value.trim())) message = 'Enter a valid email address.';
    else if (field.value.trim().length < Number(field.getAttribute('minlength') || 0)) message = `Please enter at least ${field.getAttribute('minlength')} characters.`;
    error.textContent = message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (message) valid = false;
  });
  const status = form.querySelector('.form-status');
  if (!valid) {
    status.textContent = 'Please check the highlighted fields and try again.';
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  if (!PORTFOLIO_EMAIL) {
    status.textContent = 'The form is valid, but email delivery is not configured yet. Add a verified address in script.js to enable email composition.';
    return;
  }
  const values = Object.fromEntries(new FormData(form).entries());
  const subject = encodeURIComponent(values.subject);
  const body = encodeURIComponent(`From: ${values.name} (${values.email})\n\n${values.message}`);
  status.textContent = 'Opening your email app with the message details. Sending still happens from your email app.';
  window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
});

document.querySelectorAll('[data-placeholder-link]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const label = link.firstChild.textContent.trim().toLowerCase();
  document.querySelector('.form-status').textContent = `Add a verified ${label} in index.html when available.`;
  document.querySelector('#contact .contact-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
}));
