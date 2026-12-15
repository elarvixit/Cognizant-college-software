/* Cognizant landing page: menu, entrance animations, card glow, enquiry form. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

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
  const links = $$('.sh-links a[href^="#"]');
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
      source_page: location.pathname.split('/').pop() || 'index.html',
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

/* Auto-scroll: when the homepage opens at the top, it glides slowly down the page.
   Any touch, wheel, key, click or manual scroll hands control back to the visitor at once.
   Skipped when the visitor asked their device for reduced motion, or the link has a #section. */
(function () {
  if (location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SPEED = window.innerWidth < 700 ? 110 : 140; // pixels per second
  const DELAY = 1200;                                 // let the hero be seen first
  const root = document.documentElement;
  const STOP_ON = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let running = false, pos = 0, last = 0, raf = 0, timer = 0;
  const cleanup = () => STOP_ON.forEach((ev) => window.removeEventListener(ev, stop, { capture: true }));
  function stop() {
    clearTimeout(timer);
    if (running) { running = false; cancelAnimationFrame(raf); root.style.scrollBehavior = ''; }
    cleanup();
  }
  STOP_ON.forEach((ev) => window.addEventListener(ev, stop, { capture: true, passive: true }));
  const step = (now) => {
    if (!running) return;
    if (Math.abs(window.scrollY - Math.round(pos)) > 4) { stop(); return; } // scrolled by hand (e.g. scrollbar)
    const dt = Math.min(now - last, 50); last = now;
    const max = root.scrollHeight - window.innerHeight;
    pos = Math.min(pos + SPEED * dt / 1000, max);
    window.scrollTo(0, pos);
    if (pos >= max) { stop(); return; }
    raf = requestAnimationFrame(step);
  };
  const start = () => {
    if (window.scrollY > 40) { stop(); return; } // the visitor already moved
    running = true; pos = window.scrollY; root.style.scrollBehavior = 'auto';
    last = performance.now(); raf = requestAnimationFrame(step);
  };
  const begin = () => { timer = setTimeout(start, DELAY); };
  if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin, { once: true });
})();
