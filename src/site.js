// Open and close the menu on small screens.
const menu = document.querySelector('.menu');
const setMenu = (open) => menu.setAttribute('aria-expanded', String(open));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Dates can't be in the past.
const now = new Date();
const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelectorAll('input[type=date]').forEach((el) => { el.min = today; });

// Stop a double tap from sending the same request twice.
document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', () => {
    const button = form.querySelector('button');
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    // Coming back with the Back button must leave the form usable.
    window.addEventListener('pageshow', () => {
      button.disabled = false;
      button.textContent = label;
    }, { once: true });
  });
});

// Hide the sticky button while a form is already on screen.
const bar = document.querySelector('.sticky');
const forms = document.querySelectorAll('.request');
if (bar && forms.length && 'IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    bar.classList.toggle('away', visible.size > 0);
  });
  forms.forEach((form) => observer.observe(form));
}

// Record each tap on a phone link as a "phone-click" entry in Netlify Forms.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="tel:"]');
  if (!link) return;
  fetch('/', {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': 'phone-click', page: location.pathname }).toString(),
  }).catch(() => {});
});
