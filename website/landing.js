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

/* Section jump (phones and desktop). The slim handle at the right edge is the page's only
   scrollbar: drag it to scroll. While scrolling, a chip beside it names the current section;
   tap the chip (or the handle) for a small menu of all sections and tap one to go there. */
(function () {
  const sections = Array.from(document.querySelectorAll('section[data-jump]'));
  if (!sections.length) return;
  const root = document.documentElement;
  const nav = document.getElementById('shNav');
  const navH = () => (nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 70); // bottom edge of the header row
  const dockH = () => { const d = document.querySelector('.sh-dock'); return d && getComputedStyle(d).display !== 'none' ? d.getBoundingClientRect().height : 0; };

  const box = document.createElement('div');
  box.className = 'jump';
  box.innerHTML = '<button type="button" class="jump__thumb" aria-label="Page scrollbar: drag to scroll, tap for sections"><i aria-hidden="true"></i></button>'
    + '<button type="button" class="jump__tip" aria-expanded="false" aria-controls="jumpMenu"><span class="jump__name"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 10 4 4 4-4"/></svg></button>'
    + '<nav class="jump__menu" id="jumpMenu" aria-label="Homepage sections" hidden>'
    + sections.map((s, i) => `<button type="button" data-i="${i}">${s.dataset.jump}</button>`).join('') + '</nav>';
  document.body.appendChild(box);
  const thumb = box.querySelector('.jump__thumb'), tip = box.querySelector('.jump__tip'), name = box.querySelector('.jump__name'), menu = box.querySelector('.jump__menu');
  const items = Array.from(menu.querySelectorAll('button'));

  const currentIndex = () => {
    const line = navH() + 60; let k = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) k = i; });
    return k;
  };
  const range = () => { const top = navH() + 18, bottom = window.innerHeight - dockH() - thumb.offsetHeight - 8; return [top, Math.max(top, bottom)]; };
  let thumbY = 0;
  const place = () => {
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
    const [a, b] = range();
    thumbY = a + (b - a) * p;
    thumb.style.transform = `translateY(${thumbY}px)`;
    tip.style.transform = `translateY(${thumbY + thumb.offsetHeight / 2}px) translateY(-50%)`;
    const k = currentIndex();
    name.textContent = sections[k].dataset.jump;
    tip.setAttribute('aria-label', `Current section: ${sections[k].dataset.jump}. Show all sections`);
    items.forEach((it, i) => { it.classList.toggle('is-on', i === k); if (i === k) it.setAttribute('aria-current', 'true'); else it.removeAttribute('aria-current'); });
  };
  const placeMenu = () => {
    const h = menu.offsetHeight, top = navH() + 14, bottom = window.innerHeight - dockH() - 8;
    let y = thumbY + thumb.offsetHeight / 2 - h / 2;
    y = Math.max(top, Math.min(y, bottom - h));
    menu.style.top = `${y}px`;
  };

  // the section chip shows while scrolling and for a moment after
  let hideT = 0;
  const show = () => {
    place();
    box.classList.add('is-on');
    clearTimeout(hideT);
    hideT = setTimeout(() => { if (menu.hidden && !dragging && !box.matches(':hover')) box.classList.remove('is-on'); }, 2600);
  };
  const setMenu = (open) => {
    menu.hidden = !open; tip.setAttribute('aria-expanded', String(open));
    box.classList.toggle('is-open', open);
    if (open) { place(); placeMenu(); (menu.querySelector('.is-on') || items[0]).focus({ preventScroll: true }); } else show();
  };
  const go = (i) => {
    const top = i === 0 ? 0 : sections[i].getBoundingClientRect().top + window.pageYOffset - navH() - 8;
    setMenu(false);
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };
  items.forEach((it) => it.addEventListener('click', () => go(+it.dataset.i)));
  tip.addEventListener('click', () => setMenu(menu.hidden));

  // handle: tap = menu, drag = scroll
  let dragging = false, moved = false, startY = 0, startScroll = 0;
  thumb.addEventListener('pointerdown', (e) => {
    dragging = true; moved = false; startY = e.clientY; startScroll = window.pageYOffset;
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (!moved && Math.abs(dy) < 5) return;
    if (!moved) { moved = true; setMenu(false); box.classList.add('is-drag'); root.style.scrollBehavior = 'auto'; }
    const [a, b] = range(), max = root.scrollHeight - window.innerHeight;
    window.scrollTo(0, startScroll + dy / Math.max(1, b - a) * max);
  });
  const end = () => {
    if (!dragging) return;
    dragging = false; box.classList.remove('is-drag'); root.style.scrollBehavior = '';
    if (!moved) setMenu(menu.hidden); else show();
  };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);
  thumb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMenu(menu.hidden); } });
  box.addEventListener('focusin', show);
  box.addEventListener('mouseleave', show);
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.jump')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); tip.focus(); } });

  window.addEventListener('scroll', () => { if (menu.hidden) show(); else setMenu(false); }, { passive: true });
  window.addEventListener('resize', () => { if (!menu.hidden) setMenu(false); place(); });
  place();
  window.addEventListener('load', place);
})();

/* "Which path is yours?": highlight the programme that fits */
(function () {
  const btns = Array.from(document.querySelectorAll('.path__btn'));
  const cards = Array.from(document.querySelectorAll('.prog[data-prog]'));
  btns.forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b && on)));
    cards.forEach((c) => { const hit = on && c.dataset.prog === b.dataset.path; c.classList.toggle('is-picked', hit); c.classList.toggle('is-dim', on && !hit); });
    const pick = cards.find((c) => c.classList.contains('is-picked'));
    if (pick && window.innerWidth < 980) pick.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
})();

/* "The CAT in 30 seconds": tap to reveal the pattern */
(function () {
  const cat = document.querySelector('.cat');
  if (cat) cat.addEventListener('click', () => cat.setAttribute('aria-expanded', String(cat.getAttribute('aria-expanded') !== 'true')));
})();
