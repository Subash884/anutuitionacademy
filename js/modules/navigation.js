export function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const siteHeader = document.getElementById('siteHeader');
  if (!menuToggle || !navLinks || !siteHeader) return;

  const closeMenu = () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('[data-focus-enquiry]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setTimeout(() => {
        document.getElementById('parentName')?.focus();
      }, 350);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  const navAnchors = Array.from(document.querySelectorAll('.nav-link'));
  const trackedSections = ['home', 'about', 'classes', 'subjects', 'faq']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    const scrollPos = window.scrollY + 140;
    let currentId = 'home';
    trackedSections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active-link', a.getAttribute('href') === `#${currentId}`);
    });
  });
}
