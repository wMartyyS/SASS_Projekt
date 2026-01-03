document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-btn');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const menu = document.getElementById('mobileMenu');
  const nav = document.getElementById('mobileNav');
  const pNav = document.getElementById('primary-nav');

  if (!btn || !overlay || !menu || !nav || !pNav) return;

  const toggle = (forceOpen) => {
    const isOpen = forceOpen ?? !overlay.classList.contains('open');
    overlay.classList.toggle('open', isOpen);
    overlay.setAttribute('aria-hidden', !isOpen);
    menu.setAttribute('aria-hidden', !isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);

    if (isOpen) {
      nav.innerHTML = '';
      const list = document.createElement('ul');
      list.className = 'mobile-nav-list';
      pNav.querySelectorAll('li').forEach(li => list.appendChild(li.cloneNode(true)));
      nav.appendChild(list);

      setTimeout(() => menu.querySelector('a, button')?.focus(), 260);
      document.addEventListener('keydown', onKey);
    } else {
      document.removeEventListener('keydown', onKey);
      btn.focus();
    }
  };

  const onKey = (e) => {
    if (e.key === 'Escape') return toggle(false);
    if (e.key === 'Tab') {
      const els = menu.querySelectorAll('a, button');
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  btn.addEventListener('click', () => toggle());
  overlay.addEventListener('click', (e) => e.target === overlay && toggle(false));
  window.addEventListener('resize', () => window.innerWidth > 1199 && toggle(false));
});
