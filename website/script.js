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

  /* ---- Counting figures (stats strip) ---- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = $$('.count[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const fmtIN = (n) => n.toLocaleString('en-IN');
    const run = (el) => {
      const end = Number(el.dataset.count), t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmtIN(Math.round(end * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { run(en.target); cio.unobserve(en.target); }
    }), { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = '0'; cio.observe(el); });
  }

  /* ---- Horizontal achiever strip: arrow buttons ---- */
  $$('[data-scroller]').forEach((sc) => {
    const track = $('.scroller__track', sc);
    const [prev, next] = $$('.scroller__btn', sc);
    if (!track || !prev || !next) return;
    const update = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    [prev, next].forEach((b) => b.addEventListener('click', () => {
      track.scrollBy({ left: Number(b.dataset.dir) * track.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
    }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---- Campus photo filter ---- */
  const cfilters = $$('.cfilter');
  cfilters.forEach((f) => f.addEventListener('click', () => {
    const want = f.dataset.cat;
    cfilters.forEach((o) => { o.classList.toggle('is-active', o === f); o.setAttribute('aria-selected', String(o === f)); });
    $$('#campusGrid [data-cat]').forEach((it) => {
      it.hidden = !(want === 'all' || it.dataset.cat === want);
      it.classList.add('is-in');
    });
  }));

  /* ---- Gurus subject filter ---- */
  const filters = $$('.filter:not(.cfilter)');
  filters.forEach((f) => f.addEventListener('click', () => {
    const want = f.dataset.filter;
    filters.forEach((o) => { o.classList.toggle('is-active', o === f); o.setAttribute('aria-selected', String(o === f)); });
    $$('.guru').forEach((g) => {
      g.hidden = !(want === 'all' || g.dataset.subject === want);
      g.classList.add('is-in');
    });
  }));

  /* =====================================================================
     Supabase: live content + enquiry form
     Uses Supabase's REST API directly (no library). Settings in config.js.
     If not configured or unreachable, the built-in HTML content stays.
     ===================================================================== */
  const cfg = window.COGNIZANT_SUPABASE || {};
  const live = Boolean(cfg.url && cfg.anonKey);
  const api = (path, opts = {}) => fetch(`${cfg.url.replace(/\/$/, '')}/rest/v1/${path}`, {
    ...opts,
    headers: { apikey: cfg.anonKey, Authorization: `Bearer ${cfg.anonKey}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const SUBJECTS = ['Mathematics', 'Chemistry', 'Physics', 'Biology'];
  const getJson = async (path) => {
    const res = await api(path);
    if (!res.ok) throw new Error(`${res.status} ${path}`);
    return res.json();
  };

  /* ---- Faculty (gurus.html) ---- */
  const gurusEl = $('[data-live="faculty"]');
  if (live && gurusEl) {
    getJson('faculty?select=name,initials,subject,role,photo_url,highlights&order=sort_order.asc')
      .then((rows) => {
        if (!rows.length) return;
        gurusEl.innerHTML = rows.map((g, i) => `
          <article class="card guru is-in${g.role ? ' guru--lead' : ''}" data-subject="${esc(g.subject)}">
            <header class="guru__head">
              ${g.photo_url
                ? `<img class="avatar" src="${esc(g.photo_url)}" alt="" width="52" height="52" style="object-fit:cover" />`
                : `<div class="avatar avatar--${Math.max(0, SUBJECTS.indexOf(g.subject))}" aria-hidden="true">${esc(g.initials)}</div>`}
              <div>
                <span class="guru__subject">${esc(g.subject)}</span>
                <h3>Sri ${esc(g.name)}</h3>
                ${g.role ? `<span class="badge badge--amber">${esc(g.role)}</span>` : ''}
              </div>
            </header>
            <ul class="checklist">${(g.highlights || []).map((h) => `<li>${svg('check')}<span>${esc(h)}</span></li>`).join('')}</ul>
          </article>`).join('');
        const active = $('.filter.is-active');
        if (active && active.dataset.filter !== 'all') active.click();
      })
      .catch((e) => console.warn('Faculty: using built-in content.', e.message));
  }

  /* ---- Updates (updates.html) ---- */
  const updatesEl = $('[data-live="updates"]');
  if (live && updatesEl) {
    const KIND = { results: ['Results', 'amber'], event: ['Event', 'soft'], news: ['News', 'soft'] };
    // Supabase sends dates as "YYYY-MM-DD"; accept full timestamps too. Parsed as a local date.
    const fmtDate = (d) => {
      const [y, m, day] = String(d).slice(0, 10).split('-').map(Number);
      const dt = new Date(y, m - 1, day);
      return Number.isNaN(dt.getTime()) ? null : dt;
    };
    getJson('updates?select=kind,title,body,event_date,event_time,location,image_url&order=published_at.desc')
      .then((rows) => {
        if (!rows.length) return;
        updatesEl.innerHTML = rows.map((u) => {
          const [label, tone] = KIND[u.kind] || KIND.news;
          const d = u.event_date ? fmtDate(u.event_date) : null;
          const media = u.image_url
            ? `<div class="update__media"><img src="${esc(u.image_url)}" alt="${esc(u.title)}" loading="lazy" /></div>`
            : d ? `<div class="update__date"><strong>${d.getDate()}</strong><span>${d.toLocaleString('en-IN', { month: 'short' })} ${d.getFullYear()}</span></div>` : '';
          const meta = [
            d && `<li>${svg('cal')}${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</li>`,
            u.event_time && `<li>${svg('clock')}${esc(u.event_time)}</li>`,
            u.location && `<li>${svg('pin')}${esc(u.location)}</li>`,
          ].filter(Boolean).join('');
          return `
          <article class="card update is-in"${media ? '' : ' style="grid-template-columns:1fr"'}>
            ${media}
            <div class="update__body">
              <span class="badge badge--${tone}">${label}</span>
              <h2>${esc(u.title)}</h2>
              ${u.body ? `<p>${esc(u.body)}</p>` : ''}
              ${meta ? `<ul class="meta">${meta}</ul>` : ''}
            </div>
          </article>`;
        }).join('');
      })
      .catch((e) => console.warn('Updates: using built-in content.', e.message));
  }

  /* ---- Program list in the enquiry form ---- */
  const programSel = $('select[data-live="programs"]');
  if (live && programSel) {
    getJson('programs?select=slug,code,name,status&status=neq.closed&order=sort_order.asc')
      .then((rows) => {
        if (!rows.length) return;
        const keep = programSel.value;
        programSel.innerHTML = '<option value="">Not sure yet</option>' + rows.map((p) =>
          `<option value="${esc(p.slug)}">${esc(p.code)} (${esc(p.name)})${p.status === 'coming_soon' ? ' – coming soon' : ''}</option>`).join('');
        programSel.value = keep;
      })
      .catch((e) => console.warn('Programs: using built-in list.', e.message));
  }

  /* ---- Enquiry form (contact.html) ---- */
  const form = $('#enquiryForm');
  if (form) {
    const status = $('#formStatus');
    const btn = $('button[type="submit"]', form);
    const say = (kind, html) => { status.className = `form-status is-${kind}`; status.innerHTML = html; };
    const CALL = 'Please call <a href="tel:+918096651111">80966 51111</a> or <a href="tel:+918096671111">80966 71111</a>.';
    const setError = (input, errId, msg) => {
      const el = $(`#${errId}`);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (el) el.textContent = msg || '';
      return !msg;
    };
    // Mobile field: digits only, at most 10. A pasted "+91 98765 43210" or "098765 43210"
    // keeps just the 10-digit number (the +91 is shown in front of the field).
    const phoneInput = form.elements.phone;
    const toMobile = (v) => {
      let d = String(v).replace(/\D/g, '');
      if (d.length > 10 && /^91/.test(d)) d = d.slice(2);
      else if (d.length > 10 && d[0] === '0') d = d.slice(1);
      return d.slice(0, 10);
    };
    phoneInput.addEventListener('input', () => {
      const clean = toMobile(phoneInput.value);
      if (clean !== phoneInput.value) phoneInput.value = clean;
    });
    phoneInput.addEventListener('paste', (e) => {
      const text = (e.clipboardData || window.clipboardData)?.getData('text');
      if (text == null) return;
      e.preventDefault();
      phoneInput.value = toMobile(text);
      phoneInput.dispatchEvent(new Event('input'));
    });
    const validate = (focus = true) => {
      const f = form.elements;
      const name = f.student_name.value.trim();
      const phone = f.phone.value.trim();
      const email = f.email.value.trim();
      const okName = setError(f.student_name, 'e-student', name.length < 2 ? 'Please enter the student’s name.' : '');
      // Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix; spaces, dashes, brackets allowed.
      // Same rule as the database check in supabase/schema.sql.
      const mobileOk = /^[0-9+() -]{10,20}$/.test(phone) && /^(?:\+?91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, ''));
      const okPhone = setError(f.phone, 'e-phone', mobileOk ? '' : 'Please enter a 10-digit mobile number.');
      const okEmail = setError(f.email, 'e-email', email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Please enter a valid email, or leave it empty.' : '');
      const first = [!okName && f.student_name, !okPhone && f.phone, !okEmail && f.email].find(Boolean);
      if (first && focus) first.focus();
      return !first;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.elements.website.value) return; // bot filled the hidden field
      if (!validate()) { say('error', 'Please correct the highlighted fields.'); return; }
      if (!live) { say('info', `Online enquiries are not switched on yet. ${CALL}`); return; }

      const f = form.elements;
      const val = (k) => f[k].value.trim() || null;
      const payload = {
        student_name: f.student_name.value.trim(),
        parent_name: val('parent_name'),
        phone: f.phone.value.trim(),
        email: val('email'),
        program_slug: val('program_slug'),
        class_year: val('class_year'),
        message: val('message'),
        source_page: location.pathname.split('/').pop() || 'contact.html',
      };
      btn.disabled = true;
      say('info', 'Sending…');
      try {
        // return=minimal: visitors may add an enquiry but not read any back
        const res = await api('enquiries', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('success', `<strong>Thank you!</strong> We have received your enquiry and will call you back soon.`);
      } catch (err) {
        console.warn('Enquiry failed:', err.message);
        say('error', `Sorry, we could not send your enquiry right now. ${CALL}`);
      } finally {
        btn.disabled = false;
      }
    });
    $$('input', form).forEach((i) => i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && validate(false)));
  }

  /* ---- Year ---- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
