const footerYear = document.querySelector('#footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

const menuButton = document.querySelector('#nav-burger');
const navList = document.querySelector('#nav-list');

if (menuButton && navList) {
  const mobile = matchMedia('(max-width: 720px)');
  const nav = menuButton.closest('nav');

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navList.toggleAttribute('data-open', open);
  }

  function syncMenu() {
    const focusWasInMenu = navList.contains(document.activeElement);
    const focusWasOnButton = document.activeElement === menuButton;
    menuButton.hidden = !mobile.matches;
    setMenu(false);

    if (mobile.matches && focusWasInMenu) menuButton.focus();
    if (!mobile.matches && focusWasOnButton) navList.querySelector('a').focus();
  }

  navList.setAttribute('data-enhanced', '');
  syncMenu();
  mobile.addEventListener('change', syncMenu);

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menuButton.focus();
  });

  document.addEventListener('click', event => {
    if (!navList.hasAttribute('data-open') || nav.contains(event.target)) return;
    const focusWasInMenu = navList.contains(document.activeElement);
    setMenu(false);
    if (focusWasInMenu) menuButton.focus();
  });

  document.addEventListener('focusin', event => {
    if (navList.hasAttribute('data-open') && !nav.contains(event.target)) setMenu(false);
  });

  navList.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    setMenu(false);

    const hash = link.getAttribute('href');
    if (hash.startsWith('#')) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  });
}

const filterBar = document.querySelector('.filter-bar');
if (filterBar) {
  const filters = [...filterBar.querySelectorAll('button[data-filter]')];
  const cards = [...document.querySelectorAll('[data-categories]')];
  const count = document.querySelector('#project-count');

  filterBar.hidden = false;
  for (const button of filters) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const other of filters) other.setAttribute('aria-pressed', String(other === button));

      let visible = 0;
      for (const card of cards) {
        const matches = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
        card.hidden = !matches;
        if (matches) visible += 1;
      }
      count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'} shown`;
    });
  }
}
