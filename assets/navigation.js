(() => {
  const header = document.querySelector('.topbar');
  const menu = header.querySelector('.menu-toggle');
  const narrow = matchMedia('(max-width: 420px)');

  function setOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    header.classList.toggle('menu-open', open);
  }

  menu.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      menu.focus();
    }
  });
  narrow.addEventListener('change', () => setOpen(false));
  header.classList.add('menu-ready');
})();
