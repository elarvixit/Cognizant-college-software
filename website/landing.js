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

/* Section jump (phones): a handle appears at the right edge while scrolling and for a few
   seconds after. Tap it for the list of homepage sections and tap one to go straight there;
   drag it to scroll like a scrollbar. */
(function () {
  const mq = window.matchMedia('(max-width: 900px)');
  const sections = Array.from(document.querySelectorAll('section[data-jump]'));
  if (!sections.length) return;
  const nav = document.getElementById('shNav');
  const navH = () => (nav ? nav.getBoundingClientRect().height : 70);
  const dockH = () => { const d = document.querySelector('.sh-dock'); return d && getComputedStyle(d).display !== 'none' ? d.getBoundingClientRect().height : 0; };

  const box = document.createElement('div');
  box.className = 'jump';
  box.innerHTML = '<button type="button" class="jump__thumb" aria-expanded="false" aria-controls="jumpList" aria-label="Jump to a section"><span class="jump__label"></span><i aria-hidden="true"></i></button>'
    + '<nav class="jump__list" id="jumpList" aria-label="Homepage sections" hidden><p>Go to section</p>'
    + sections.map((s, i) => `<button type="button" data-i="${i}">${s.dataset.jump}</button>`).join('') + '</nav>';
  document.body.appendChild(box);
  const thumb = box.querySelector('.jump__thumb'), label = box.querySelector('.jump__label'), list = box.querySelector('.jump__list');
  const items = Array.from(list.querySelectorAll('button'));

  const currentIndex = () => {
    const line = navH() + 60; let k = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) k = i; });
    return k;
  };
  const range = () => { const top = navH() + 8, bottom = window.innerHeight - dockH() - thumb.offsetHeight - 10; return [top, Math.max(top, bottom)]; };
  const place = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.pageYOffset / max : 0;
    const [a, b] = range();
    thumb.style.transform = `translateY(${a + (b - a) * p}px)`;
    const k = currentIndex();
    label.textContent = sections[k].dataset.jump;
    items.forEach((it, i) => it.classList.toggle('is-on', i === k));
  };
  let hideT = 0;
  const show = () => {
    if (!mq.matches) return;
    box.classList.add('is-on'); place();
    clearTimeout(hideT);
    hideT = setTimeout(() => { if (list.hidden && !dragging) box.classList.remove('is-on'); }, 2600);
  };
  const setList = (open) => {
    list.hidden = !open; thumb.setAttribute('aria-expanded', String(open));
    box.classList.toggle('is-open', open);
    if (!open) show();
  };
  const go = (i) => {
    const s = sections[i];
    const top = i === 0 ? 0 : s.getBoundingClientRect().top + window.pageYOffset - navH() - 8;
    setList(false);
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };
  items.forEach((it) => it.addEventListener('click', () => go(+it.dataset.i)));

  // Tap = open the list; drag = scroll the page
  let dragging = false, moved = false, startY = 0, startScroll = 0;
  thumb.addEventListener('pointerdown', (e) => {
    dragging = true; moved = false; startY = e.clientY; startScroll = window.pageYOffset;
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (!moved && Math.abs(dy) < 6) return;
    if (!moved) { moved = true; setList(false); box.classList.add('is-drag'); document.documentElement.style.scrollBehavior = 'auto'; }
    const [a, b] = range(), max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, startScroll + dy / Math.max(1, b - a) * max);
  });
  const end = () => {
    if (!dragging) return;
    dragging = false; box.classList.remove('is-drag'); document.documentElement.style.scrollBehavior = '';
    if (!moved) setList(list.hidden); else show();
  };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);
  thumb.addEventListener('click', (e) => e.preventDefault());
  document.addEventListener('click', (e) => { if (!list.hidden && !e.target.closest('.jump')) setList(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) setList(false); });

  window.addEventListener('scroll', show, { passive: true });
  window.addEventListener('resize', () => { if (!mq.matches) { setList(false); box.classList.remove('is-on'); } else place(); });
})();
