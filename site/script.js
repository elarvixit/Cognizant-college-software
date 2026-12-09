(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const desktop = window.matchMedia('(min-width: 1080px)');

  /* ---- Mobile menu ---- */
  const nav = $('#nav'), btn = $('#menuBtn'), scrim = $('#scrim');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    if (open) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-visible')); }
    else { scrim.classList.remove('is-visible'); setTimeout(() => { scrim.hidden = true; }, 300); }
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  scrim.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false); });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { if (!desktop.matches) setMenu(false); }));
  desktop.addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---- Submenu accordions (mobile) ---- */
  $$('.sub-toggle').forEach((t) => t.addEventListener('click', () => {
    const li = t.closest('.has-sub');
    const open = !li.classList.contains('is-open');
    $$('.has-sub.is-open').forEach((o) => { if (o !== li) { o.classList.remove('is-open'); $('.sub-toggle', o).setAttribute('aria-expanded', 'false'); } });
    li.classList.toggle('is-open', open);
    t.setAttribute('aria-expanded', String(open));
  }));

  /* ---- Header shadow on scroll ---- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Reveal on scroll ---- */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  } else items.forEach((el) => el.classList.add('is-in'));

  /* ---- Results modal (shown once per visit, like the old popup) ---- */
  const modal = $('#resultsModal');
  if (modal && typeof modal.showModal === 'function') {
    const open = () => { modal.showModal(); document.body.style.overflow = 'hidden'; };
    const close = () => modal.close();
    modal.addEventListener('close', () => { document.body.style.overflow = ''; });
    $('#closeModal').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    $('#openPoster')?.addEventListener('click', open);
    try {
      if (!sessionStorage.getItem('cg-results-seen')) {
        sessionStorage.setItem('cg-results-seen', '1');
        setTimeout(open, 1200);
      }
    } catch (_) { /* storage blocked: skip auto popup */ }
  }

  /* ---- Gurus subject filter ---- */
  const filters = $$('.filter');
  filters.forEach((f) => f.addEventListener('click', () => {
    const want = f.dataset.filter;
    filters.forEach((o) => { o.classList.toggle('is-active', o === f); o.setAttribute('aria-selected', String(o === f)); });
    $$('.guru').forEach((g) => {
      g.hidden = !(want === 'all' || g.dataset.subject === want);
      g.classList.add('is-in');
    });
  }));

  /* ---- Year ---- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
