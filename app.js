(() => {
  'use strict';
  document.documentElement.classList.remove('no-js');
  const sidebar = document.getElementById('sidebar');
  const main = document.getElementById('hlavni-obsah');
  const menuOpen = document.getElementById('menu-open');
  const menuClose = document.getElementById('menu-close');
  const backdrop = document.getElementById('menu-backdrop');
  const narrow = window.matchMedia('(max-width: 800px)');
  const dialog = document.getElementById('search-dialog');
  const searchInput = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const resultCount = document.getElementById('search-count');
  const sections = [...document.querySelectorAll('.chapter')];
  const navLinks = [...document.querySelectorAll('.chapter-link')];
  const progress = document.querySelector('.reading-progress');
  let menuIsOpen = false;
  let searchOpener = null;
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('cs');
  const chapterIndex = sections.map(section => ({
    id: section.id,
    title: section.dataset.title,
    text: section.innerText.replace(/\s+/g, ' ').trim(),
    normalized: normalize(section.innerText.replace(/\s+/g, ' ').trim())
  }));

  function setMenu(open) {
    menuIsOpen = Boolean(open && narrow.matches);
    document.body.classList.toggle('menu-open', menuIsOpen);
    menuOpen.setAttribute('aria-expanded', String(menuIsOpen));
    backdrop.hidden = !menuIsOpen;
    main.inert = menuIsOpen;
    sidebar.inert = narrow.matches && !menuIsOpen;
    if (menuIsOpen) {
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      menuClose.focus();
    } else {
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
    }
  }
  menuOpen.addEventListener('click', () => setMenu(true));
  menuClose.addEventListener('click', () => { setMenu(false); menuOpen.focus(); });
  backdrop.addEventListener('click', () => { setMenu(false); menuOpen.focus(); });
  sidebar.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => setMenu(false)));
  narrow.addEventListener('change', () => setMenu(false));
  setMenu(false);

  function renderSearch() {
    const raw = searchInput.value.trim();
    const terms = normalize(raw).split(/\s+/).filter(Boolean);
    const matches = chapterIndex.filter(chapter => terms.every(term => chapter.normalized.includes(term)));
    matches.sort((a, b) => {
      const aTitle = terms.length && terms.every(term => normalize(a.title).includes(term));
      const bTitle = terms.length && terms.every(term => normalize(b.title).includes(term));
      return Number(bTitle) - Number(aTitle);
    });
    results.replaceChildren();
    resultCount.textContent = raw ? (matches.length ? `Nalezené kapitoly: ${matches.length}` : 'Tento pojem jsme v materiálu nenašli. Zkuste kratší výraz.') : 'Vyberte kapitolu nebo napište hledaný pojem.';
    for (const chapter of matches) {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = `#${chapter.id}`;
      const title = document.createElement('strong');
      title.textContent = chapter.title;
      const snippet = document.createElement('span');
      const pos = terms.length ? chapter.normalized.indexOf(terms[0]) : 0;
      const start = Math.max(0, pos - 45);
      snippet.textContent = `${start ? '…' : ''}${chapter.text.slice(start, start + 180)}${chapter.text.length > start + 180 ? '…' : ''}`;
      link.append(title, snippet);
      link.addEventListener('click', () => dialog.close());
      results.append(link);
    }
  }
  document.querySelectorAll('[data-open-search]').forEach(button => button.addEventListener('click', () => {
    searchOpener = button;
    if (menuIsOpen) setMenu(false);
    renderSearch();
    dialog.showModal();
    searchInput.focus();
  }));
  document.getElementById('search-close').addEventListener('click', () => dialog.close());
  searchInput.addEventListener('input', renderSearch);
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { if (searchOpener && !searchOpener.closest('[inert]')) searchOpener.focus(); });
  document.addEventListener('keydown', event => {
    const editing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((!editing && event.key === '/') || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
      event.preventDefault();
      const opener = narrow.matches ? document.querySelector('.mobile-bar [data-open-search]') : document.querySelector('.sidebar [data-open-search]');
      if (!dialog.open) opener.click(); else searchInput.focus();
    }
    if (event.key === 'Escape' && menuIsOpen) { setMenu(false); menuOpen.focus(); }
    if (event.key === 'Tab' && menuIsOpen && !dialog.open) {
      const focusable = [...sidebar.querySelectorAll('a,button')].filter(item => item.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  let scheduled = false;
  function updateReading() {
    scheduled = false;
    let active = null;
    for (const section of sections) { if (section.getBoundingClientRect().top < 180) active = section.id; else break; }
    for (const link of navLinks) {
      if (link.hash === `#${active}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    }
    const full = document.documentElement.scrollHeight - window.innerHeight;
    const value = full > 0 ? Math.min(100, Math.max(0, window.scrollY / full * 100)) : 0;
    progress.firstElementChild.style.width = `${value}%`;
    progress.setAttribute('aria-valuenow', String(Math.round(value)));
  }
  const queueReading = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateReading); } };
  window.addEventListener('scroll', queueReading, { passive: true });
  window.addEventListener('resize', queueReading);
  window.addEventListener('hashchange', queueReading);
  document.fonts.ready.then(queueReading);
  updateReading();
})();
