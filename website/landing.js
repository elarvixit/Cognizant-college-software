/* Cognizant landing page: menu, entrance animations, card glow, enquiry form. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* Mobile menu */
  const menuBtn = $('.nav__menu'), sheet = $('#sheet');
  const setMenu = (open) => { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  menuBtn.addEventListener('click', () => setMenu(sheet.hidden));
  $$('a', sheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Entrance animations */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  } else items.forEach((el) => el.classList.add('is-in'));

  /* Card glow follows the pointer */
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* Active nav link while scrolling */
  const links = $$('.nav__links a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
    }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* Enquiry form: same table, columns and request as the Contact page form */
  const form = $('#lpForm');
  if (!form) return;
  const status = $('#lpStatus');
  const btn = $('button[type="submit"]', form);
  const cfg = window.COGNIZANT_SUPABASE || {};
  const live = Boolean(cfg.url && cfg.anonKey);
  const CALL = 'Please call <a href="tel:+918096651111">80966 51111</a> or <a href="tel:+918096671111">80966 71111</a>.';
  const say = (kind, html) => { status.className = `form__status is-${kind}`; status.innerHTML = html; };
  const f = form.elements;
  f.phone.addEventListener('input', () => { f.phone.value = f.phone.value.replace(/\D/g, '').slice(0, 10); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (f.website.value) return; // bot
    const name = f.student_name.value.trim().replace(/\s+/g, ' ');
    const phone = f.phone.value.trim();
    const bad = [];
    f.student_name.setAttribute('aria-invalid', String(name.length < 2));
    f.phone.setAttribute('aria-invalid', String(!/^[6-9]\d{9}$/.test(phone)));
    if (name.length < 2) bad.push('the student’s name');
    if (!/^[6-9]\d{9}$/.test(phone)) bad.push('a 10-digit mobile number starting with 6, 7, 8 or 9');
    if (bad.length) { say('err', `Please enter ${bad.join(' and ')}.`); (name.length < 2 ? f.student_name : f.phone).focus(); return; }
    if (!live) { say('err', `Online enquiries are not switched on yet. ${CALL}`); return; }

    const val = (k) => (f[k].value.trim() || null);
    const payload = {
      student_name: name,
      parent_name: val('parent_name'),
      phone,
      email: null,
      program_slug: val('program_slug'),
      class_year: val('class_year'),
      message: null,
      source_page: location.pathname.split('/').pop() || 'landing.html',
    };
    btn.disabled = true;
    say('info', 'Sending…');
    try {
      const res = await fetch(`${cfg.url.replace(/\/$/, '')}/rest/v1/enquiries`, {
        method: 'POST',
        headers: { apikey: cfg.anonKey, Authorization: `Bearer ${cfg.anonKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say('ok', 'Thank you! We have received your enquiry and will call you back soon.');
      try { if (window.CognizantApp && window.CognizantApp.enquirySent) window.CognizantApp.enquirySent(payload.student_name); } catch (_) { /* not in the app */ }
    } catch (err) {
      console.warn('Enquiry failed:', err.message);
      say('err', `Sorry, we could not send your enquiry right now. ${CALL}`);
    } finally {
      btn.disabled = false;
    }
  });
})();

/* Colour system switcher (remembered on this device) */
(function () {
  const THEMES = [
    { id: '', name: 'Midnight Cyan', note: 'The original brief', c: ['#080B14', '#171F30', '#35D6E8'], meta: '#080B14' },
    { id: 'amethyst', name: 'Royal Amethyst & Gold', note: 'Deep violet, plum, gold', c: ['#0E0B1F', '#221B3D', '#F5B942'], meta: '#0E0B1F' },
    { id: 'oxblood', name: 'Oxblood & Champagne', note: 'Wine, mahogany, champagne', c: ['#14090C', '#2B161C', '#F0C08E'], meta: '#14090C' },
    { id: 'ivory', name: 'Ivory & Ember', note: 'Light: ivory, sand, logo orange', c: ['#F7F2E8', '#EADFCB', '#A3340A'], meta: '#F7F2E8' },
  ];
  const root = document.documentElement;
  const panel = document.getElementById('themerPanel');
  const btn = document.querySelector('.themer__btn');
  if (!panel || !btn) return;
  const sw = (c) => `<span class="sw" aria-hidden="true">${c.map((x) => `<i style="background:${x}"></i>`).join('')}</span>`;
  const current = () => root.dataset.theme || '';
  const apply = (id) => {
    if (id) root.dataset.theme = id; else delete root.dataset.theme;
    try { if (id) localStorage.setItem('cg-lp-theme', id); else localStorage.removeItem('cg-lp-theme'); } catch (_) {}
    const t = THEMES.find((x) => x.id === id) || THEMES[0];
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t.meta);
    const logo = document.getElementById('brandLogo');
    if (logo) logo.src = 'images/' + ({ amethyst: 'logo-amethyst', oxblood: 'logo-oxblood', ivory: 'logo-clear' }[id] || 'logo-cyan') + '.png';
    btn.querySelectorAll('.sw i').forEach((el, i) => { el.style.background = t.c[i]; });
    panel.querySelectorAll('.themer__opt').forEach((o) => o.setAttribute('aria-checked', String(o.dataset.id === id)));
  };
  THEMES.forEach((t) => {
    const o = document.createElement('button');
    o.type = 'button'; o.className = 'themer__opt'; o.setAttribute('role', 'radio'); o.dataset.id = t.id;
    o.innerHTML = `${sw(t.c)}<span>${t.name}<small>${t.note}</small></span>`;
    o.addEventListener('click', () => apply(t.id));
    panel.appendChild(o);
  });
  const open = (v) => { panel.hidden = !v; btn.setAttribute('aria-expanded', String(v)); };
  btn.addEventListener('click', () => open(panel.hidden));
  document.addEventListener('click', (e) => { if (!e.target.closest('.themer')) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
  apply(current());
})();
