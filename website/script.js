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

  /* ---- Real-time form validation (any <form data-validate>) ----
     Each field names its rule with data-v="name|mobile|email|select|text"; `required`
     makes it mandatory. Rules match the database checks in supabase/schema.sql.
     Timing: characters a field can never contain are removed as you type (with a note);
     "incomplete" messages wait until you leave the field (or submit); email waits for a
     short pause; an error clears the moment the value becomes valid. */
  const fmtN = (n) => n.toLocaleString('en-IN');
  const RULES = {
    name: {
      // letters only (any script, Telugu included) and spaces; no space at the start
      filter: (v) => v.replace(/[^\p{L}\p{M} ]/gu, '').replace(/^ +/, ''),
      refusedNote: (raw) => (/\d/.test(raw) ? 'Name cannot contain numbers.'
        : /[^\p{L}\p{M} ]/u.test(raw) ? 'Name can only contain letters and spaces.' : ''),
      tidy: (v) => v.replace(/ {2,}/g, ' ').trim(),
      check(v, el) {
        v = v.trim();
        if (!v) return el.required ? `Please enter ${el.dataset.label || 'a name'}.` : '';
        // the database needs at least 2 characters for the student's name (minlength="2" on that field)
        if (el.minLength > 1 && v.length < el.minLength) return 'Please enter the full name.';
        const max = el.maxLength > 0 ? el.maxLength : 100;
        if (v.length > max) return `Name can have up to ${max} characters.`;
        return '';
      },
    },
    mobile: {
      // digits only, at most 10; a +91 / 91 / 0 prefix (typed, pasted or autofilled) is dropped
      filter(v) {
        let d = v.replace(/\D/g, '');
        if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
        else if (d.length > 10 && d[0] === '0') d = d.slice(1);
        return d.slice(0, 10);
      },
      // separators people normally type in a phone number are dropped silently
      refusedNote: (raw) => (/[^\d\s+().-]/.test(raw) ? 'Only digits are allowed in the mobile number.' : ''),
      check(v, el) {
        if (!v) return el.required ? 'Please enter the mobile number.' : '';
        if (!/^[6-9]/.test(v)) return 'Indian mobile numbers start with 6, 7, 8 or 9.';
        if (v.length < 10) return 'Mobile number must have 10 digits.';
        return '';
      },
      early: (v) => !!v && !/^[6-9]/.test(v), // a wrong first digit is shown at once
      instantValid: true, // 10 correct digits are confirmed at once
      hint: (v) => (v ? `${v.length} / 10 digits` : '10 digits, starting with 6, 7, 8 or 9'),
    },
    email: {
      filter: (v) => v.replace(/\s/g, ''),
      refusedNote: () => 'Email addresses cannot contain spaces.',
      debounce: 700,
      check(v, el) {
        if (!v) return el.required ? 'Please enter your email address.' : '';
        const parts = v.split('@');
        if (parts.length === 1) return 'Email is missing the @ symbol.';
        if (parts.length > 2) return 'Email can contain only one @ symbol.';
        const [user, domain] = parts;
        if (!user) return 'Please add the part before the @.';
        if (!domain) return 'Please add the domain after the @, for example gmail.com.';
        if (/[^a-z0-9.-]/i.test(domain) || domain.includes('..') || !/^[a-z0-9].*\.[a-z]{2,}$/i.test(domain))
          return 'The domain after the @ looks incomplete, for example gmail.com.';
        if (v.length > 200) return 'Email must be 200 characters or fewer.';
        return '';
      },
    },
    select: {
      check: (v, el) => (el.required && !v ? 'Please select an option.' : ''),
    },
    text: {
      check(v, el) {
        const max = +el.getAttribute('maxlength') || Infinity;
        if (!v.trim()) return el.required ? 'This field is required.' : '';
        return v.length > max ? `Please keep this under ${fmtN(max)} characters.` : '';
      },
      hint(v, el) {
        const max = +el.getAttribute('maxlength');
        return max ? `${fmtN(v.length)} / ${fmtN(max)}${v.length >= max ? ' (limit reached)' : ''}` : '';
      },
    },
  };

  const guardForm = (formEl) => {
    const fields = $$('[data-v]', formEl).filter((el) => RULES[el.dataset.v]);
    const st = new Map(fields.map((el) => [el, { touched: false, timer: 0, note: '', shown: '' }]));
    const described = (el, cls) => (el.getAttribute('aria-describedby') || '').split(' ')
      .map((id) => id && document.getElementById(id)).find((n) => n && n.classList.contains(cls));

    const paint = (el, msg) => {
      const box = el.closest('.field'), err = described(el, 'field__error'), s = st.get(el);
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      if (err && err.textContent !== msg) err.textContent = msg;
      if (!box) return;
      box.classList.toggle('is-invalid', !!msg);
      const r = RULES[el.dataset.v];
      box.classList.toggle('is-valid', !msg && (s.touched || !!r.instantValid) && el.value.trim() !== '' && el.tagName !== 'SELECT' && !r.check(el.value, el));
    };
    const updateHint = (el) => {
      const r = RULES[el.dataset.v], h = described(el, 'field__hint');
      if (!h || !r.hint) return;
      h.textContent = r.hint(el.value, el);
      const max = +el.getAttribute('maxlength');
      h.classList.toggle('is-limit', !!max && el.value.length >= max);
    };
    // `all`: show any problem. Otherwise only problems that are certain while typing.
    const run = (el, all) => {
      const r = RULES[el.dataset.v], s = st.get(el);
      const msg = r.check(el.value, el);
      if (!msg) { paint(el, s.note); s.shown = s.note ? 'note' : ''; return true; }
      if (s.note) { paint(el, s.note); s.shown = 'note'; }
      // a field error already on screen stays up to date; a "character refused" note does not turn into one
      else if (all || s.touched || (r.early && r.early(el.value)) || s.shown === 'check') { paint(el, msg); s.shown = 'check'; }
      else { paint(el, ''); s.shown = ''; }
      return false;
    };

    fields.forEach((el) => {
      const r = RULES[el.dataset.v], s = st.get(el);
      const onInput = (e) => {
        if (e && e.isComposing) return; // let Telugu / Hindi keyboards finish composing a letter
        if (r.filter) {
          const raw = el.value, clean = r.filter(raw);
          if (clean !== raw) {
            // keep the caret where the user was typing
            const pos = el.selectionStart == null ? raw.length : el.selectionStart;
            const at = Math.min(clean.length, r.filter(raw.slice(0, pos)).length);
            el.value = clean;
            try { el.setSelectionRange(at, at); } catch (_) { /* not supported by this input type */ }
            s.note = r.refusedNote ? r.refusedNote(raw) : '';
          } else s.note = '';
        }
        updateHint(el);
        clearTimeout(s.timer);
        if (r.debounce && r.check(el.value, el)) {
          // email: wait for a pause before judging; a refused character is still explained at once
          if (s.note) paint(el, s.note);
          s.timer = setTimeout(() => { if (el.value) { s.touched = true; run(el, true); } }, r.debounce);
          return;
        }
        run(el, false);
      };
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', onInput);
      if (el.tagName !== 'SELECT') {
        el.addEventListener('change', onInput); // browser autofill
        el.addEventListener('compositionend', () => onInput());
      }
      el.addEventListener('blur', () => {
        clearTimeout(s.timer);
        const tidy = r.tidy ? r.tidy(el.value) : (el.tagName === 'TEXTAREA' ? el.value : el.value.trim());
        if (tidy !== el.value) el.value = tidy;
        s.note = '';
        // just tabbing through an empty field is not a mistake yet
        if (!el.value && !s.touched) { paint(el, ''); return; }
        s.touched = true;
        updateHint(el);
        run(el, true);
      });
      updateHint(el);
    });

    formEl.addEventListener('reset', () => setTimeout(() => fields.forEach((el) => {
      const s = st.get(el); s.touched = false; s.note = ''; s.shown = ''; clearTimeout(s.timer);
      paint(el, ''); updateHint(el);
    })));

    return {
      // before submitting: tidy every field, show every problem, focus the first one
      validateAll(focus = true) {
        let first = null;
        fields.forEach((el) => {
          const r = RULES[el.dataset.v], s = st.get(el);
          if (r.tidy) el.value = r.tidy(el.value); else if (el.tagName === 'INPUT') el.value = el.value.trim();
          s.touched = true; s.note = ''; clearTimeout(s.timer);
          updateHint(el);
          if (!run(el, true) && !first) first = el;
        });
        if (first && focus) first.focus();
        return !first;
      },
    };
  };

  /* ---- Enquiry form (contact.html) ---- */
  const form = $('#enquiryForm');
  if (form) {
    const status = $('#formStatus');
    const btn = $('button[type="submit"]', form);
    const say = (kind, html) => { status.className = `form-status is-${kind}`; status.innerHTML = html; };
    const CALL = 'Please call <a href="tel:+918096651111">80966 51111</a> or <a href="tel:+918096671111">80966 71111</a>.';
    const guard = guardForm(form);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.elements.website.value) return; // bot filled the hidden field
      if (!guard.validateAll()) { say('error', 'Please correct the highlighted fields.'); return; }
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
  }

  /* ---- Colour palette switcher (header) ----
     Each palette only sets the colour variables in styles.css. The choice is remembered on
     this device (localStorage); a tiny script in <head> re-applies it before the page paints.
     Every palette passes contrast checks for body text, links and buttons. */
  const PALETTES = [
    { id: 'default', name: 'Navy & Amber', note: 'Current colours', sw: ['#0b1530', '#13214a', '#f59e0b', '#fff7e6'] },
    { id: 'ivory', name: 'Royal Navy, Gold & Ivory', note: 'Quiet and premium', sw: ['#102747', '#1C426B', '#D5AC62', '#F5F2EA'],
      navy: ['#0b1d36', '#102747', '#1C426B'], accent: '#D5AC62', a600: '#87672a', a800: '#6e5322', a50: '#F5F2EA',
      gold: '#D5AC62', goldSoft: '#ecd9b0', gold300: '#e2c48a', on: '#102747', orange: '#b08a45',
      extra: '--ink:#243247;--text:#243247;--muted:#5f6a7c;--soft:#F5F2EA;--line:#e4ded0;' },
    { id: 'royal', name: 'Royal Blue & Saffron', note: 'Classic and Indian', sw: ['#0b1a55', '#16287a', '#ff9933', '#fff3e6'],
      navy: ['#06103a', '#0b1a55', '#16287a'], accent: '#ff9933', a600: '#b04a00', a800: '#8a3a00', a50: '#fff3e6',
      gold: '#ffb35c', goldSoft: '#ffd9ad', gold300: '#ffc27a', on: '#2a1200', orange: '#e8590c' },
    { id: 'green', name: 'Forest Green & Gold', note: 'Academic and calm', sw: ['#062a1a', '#0b3d27', '#e0a526', '#fdf6e3'],
      navy: ['#03190f', '#062a1a', '#0b3d27'], accent: '#e0a526', a600: '#8a5e00', a800: '#6b4800', a50: '#fdf6e3',
      gold: '#f2c14e', goldSoft: '#f8e2a8', gold300: '#f5d27a', on: '#1f1500', orange: '#c2410c' },
    { id: 'maroon', name: 'Maroon & Gold', note: 'Heritage and warm', sw: ['#2e0a12', '#4a1220', '#e8b130', '#fdf5e4'],
      navy: ['#1c0509', '#2e0a12', '#4a1220'], accent: '#e8b130', a600: '#8a5a00', a800: '#6e4600', a50: '#fdf5e4',
      gold: '#f4c95d', goldSoft: '#f9e3a8', gold300: '#f6d47f', on: '#241500', orange: '#c2410c' },
    { id: 'teal', name: 'Midnight & Teal', note: 'Modern and scientific', sw: ['#061e2d', '#0b2f45', '#14b8a6', '#e8f8f5'],
      navy: ['#03121c', '#061e2d', '#0b2f45'], accent: '#14b8a6', a600: '#0f766e', a800: '#115e59', a50: '#e8f8f5',
      gold: '#5eead4', goldSoft: '#a7f3e4', gold300: '#7eeedc', on: '#032320', orange: '#0d9488' },
    { id: 'indigo', name: 'Indigo & Coral', note: 'Young and friendly', sw: ['#17134a', '#272270', '#fb7185', '#fff0f2'],
      navy: ['#0d0a2b', '#17134a', '#272270'], accent: '#fb7185', a600: '#be123c', a800: '#9f1239', a50: '#fff0f2',
      gold: '#fda4af', goldSoft: '#fecdd3', gold300: '#fdb8c1', on: '#3b0613', orange: '#e11d48' },
    { id: 'oxford', name: 'Oxford Blue & Crimson', sw: ['#0e1a33', '#162a52', '#c8102e', '#fff1f2'],
      navy: ['#0a1428', '#0e1a33', '#162a52'], accent: '#c8102e', a600: '#a30d25', a800: '#7f0a1d', a50: '#fff1f2',
      gold: '#ff8a8a', goldSoft: '#ffc9c9', gold300: '#ffa8a8', on: '#ffffff', orange: '#e11d48' },
    { id: 'peacock', name: 'Peacock & Gold', sw: ['#032a33', '#0a3d4a', '#d4a72c', '#fbf6e6'],
      navy: ['#02222a', '#032a33', '#0a3d4a'], accent: '#d4a72c', a600: '#806200', a800: '#634c00', a50: '#fbf6e6',
      gold: '#f0cf6a', goldSoft: '#f7e4a8', gold300: '#f3d985', on: '#1d1600', orange: '#b7791f' },
    { id: 'plum', name: 'Plum & Marigold', sw: ['#2d1438', '#43205a', '#f4a300', '#fff6e0'],
      navy: ['#1e0c27', '#2d1438', '#43205a'], accent: '#f4a300', a600: '#8a5a00', a800: '#6b4600', a50: '#fff6e0',
      gold: '#ffc94d', goldSoft: '#ffe3a3', gold300: '#ffd677', on: '#2a1a00', orange: '#d97706' },
    { id: 'copper', name: 'Slate & Copper', sw: ['#1f2b38', '#2c3d50', '#c8743a', '#fbf1e8'],
      navy: ['#151d26', '#1f2b38', '#2c3d50'], accent: '#c8743a', a600: '#934a18', a800: '#733a13', a50: '#fbf1e8',
      gold: '#e8a46f', goldSoft: '#f4d2b6', gold300: '#eebb92', on: '#1a0d03', orange: '#b45f27' },
    { id: 'editorial', name: 'Editorial Black & Gold', sw: ['#121212', '#1c1c1c', '#c9a227', '#f8f5ec'],
      navy: ['#0c0c0c', '#121212', '#1c1c1c'], accent: '#c9a227', a600: '#7a6118', a800: '#5e4a12', a50: '#f8f5ec',
      gold: '#e2c35e', goldSoft: '#efdfa5', gold300: '#e8d07f', on: '#1a1400', orange: '#a8861f' },
    { id: 'vermilion', name: 'Ink & Vermilion', sw: ['#111316', '#1d2127', '#d1351f', '#fff1ee'],
      navy: ['#0b0d10', '#111316', '#1d2127'], accent: '#d1351f', a600: '#b42318', a800: '#8e1b12', a50: '#fff1ee',
      gold: '#ff9b8a', goldSoft: '#ffcfc6', gold300: '#ffb4a6', on: '#ffffff', orange: '#e34234' },
    { id: 'azure', name: 'Charcoal & Azure', sw: ['#161d27', '#222c3a', '#2563eb', '#eef4ff'],
      navy: ['#0d1117', '#161d27', '#222c3a'], accent: '#2563eb', a600: '#1d4ed8', a800: '#1e40af', a50: '#eef4ff',
      gold: '#7fb0ff', goldSoft: '#c2d8ff', gold300: '#9cc2ff', on: '#ffffff', orange: '#3b82f6' },
  ];
  // Font pairings: headings (display) + body text. Loaded from Google Fonts only when needed.
  const FONTS = [
    { id: 'default', name: 'Fraunces and Inter', display: '"Fraunces", Georgia, serif', body: "'Inter', system-ui, sans-serif" },
    { id: 'dm', name: 'DM Serif Display and DM Sans', display: '"DM Serif Display", Georgia, serif', body: "'DM Sans', system-ui, sans-serif",
      href: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700;800&display=swap' },
    { id: 'cormorant', name: 'Cormorant and Manrope', display: '"Cormorant Garamond", Georgia, serif', body: "'Manrope', system-ui, sans-serif",
      href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap' },
  ];
  const hexRgb = (h) => h.replace('#', '').match(/../g).map((x) => parseInt(x, 16)).join(',');
  const paletteCss = (p) => `:root{--navy-950:${p.navy[0]};--navy-900:${p.navy[1]};--navy-800:${p.navy[2]};`
    + `--navy-950-rgb:${hexRgb(p.navy[0])};--navy-900-rgb:${hexRgb(p.navy[1])};`
    + `--amber:${p.accent};--amber-rgb:${hexRgb(p.accent)};--amber-600:${p.a600};--amber-800:${p.a800};--amber-50:${p.a50};`
    + `--gold:${p.gold};--gold-rgb:${hexRgb(p.gold)};--gold-soft:${p.goldSoft};--gold-300:${p.gold300};--on-accent:${p.on};--orange:${p.orange};${p.extra || ''}}`;
  const themeBtn = $('#themeBtn'), themePanel = $('#themePanel');
  if (themeBtn && themePanel) {
    const store = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) { /* private mode */ } };
    const read = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
    const applyPalette = (id) => {
      const p = PALETTES.find((x) => x.id === id) || PALETTES[0];
      let tag = document.getElementById('paletteVars');
      if (p.id === 'default') { if (tag) tag.remove(); store('cg-palette', null); store('cg-palette-css', null); }
      else {
        if (!tag) { tag = document.createElement('style'); tag.id = 'paletteVars'; document.head.appendChild(tag); }
        tag.textContent = paletteCss(p);
        store('cg-palette', p.id); store('cg-palette-css', tag.textContent);
      }
      $$('.theme__opt', themePanel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === p.id)));
    };
    // swatches only; the name is kept for screen readers and as a hover tooltip
    themePanel.innerHTML = PALETTES.map((p) => `<button type="button" class="theme__opt" data-id="${p.id}" aria-pressed="false" aria-label="${p.name}" title="${p.name}">
          <span class="theme__sw" aria-hidden="true">${p.sw.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
        </button>`).join('')
      + `<span class="theme__rule" aria-hidden="true"></span>`
      + FONTS.map((f) => `<button type="button" class="theme__font" data-font="${f.id}" aria-pressed="false" aria-label="Fonts: ${f.name}" title="${f.name}">
          <span style="font-family:${f.display.replace(/"/g, "'")}">Aa</span><span style="font-family:${f.body.replace(/"/g, "'")}">Aa</span>
        </button>`).join('');
    // load each pairing's fonts so the "Aa" samples show in their own typeface
    FONTS.filter((f) => f.href && !document.querySelector(`link[href="${f.href}"]`)).forEach((f) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f.href; document.head.appendChild(l);
    });
    const applyFont = (id) => {
      const f = FONTS.find((x) => x.id === id) || FONTS[0];
      let tag = document.getElementById('fontVars');
      if (f.id === 'default') {
        if (tag) tag.textContent = '';
        store('cg-font', null); store('cg-font-css', null); store('cg-font-href', null);
      } else {
        if (!tag) { tag = document.createElement('style'); tag.id = 'fontVars'; document.head.appendChild(tag); }
        tag.textContent = `:root{--display:${f.display};--body:${f.body}}`;
        store('cg-font', f.id); store('cg-font-css', tag.textContent); store('cg-font-href', f.href);
      }
      $$('.theme__font', themePanel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.font === f.id)));
    };
    const curFont = read('cg-font') || 'default';
    $$('.theme__font', themePanel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.font === curFont)));
    const current = read('cg-palette') || 'default';
    $$('.theme__opt', themePanel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === current)));
    const openPanel = (open) => {
      themePanel.hidden = !open;
      themeBtn.setAttribute('aria-expanded', String(open));
      if (open) ($('.theme__opt[aria-pressed="true"]', themePanel) || $('.theme__opt', themePanel)).focus();
    };
    themeBtn.addEventListener('click', (e) => { e.stopPropagation(); openPanel(themePanel.hidden); });
    themePanel.addEventListener('click', (e) => {
      const b = e.target.closest('.theme__opt'); if (b) applyPalette(b.dataset.id);
      const f = e.target.closest('.theme__font'); if (f) applyFont(f.dataset.font);
    });
    document.addEventListener('click', (e) => { if (!themePanel.hidden && !e.target.closest('.theme')) openPanel(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !themePanel.hidden) { openPanel(false); themeBtn.focus(); } });
  }

  /* ---- Mobile action bar: the highlight follows the button you tap ---- */
  $$('.actionbar a').forEach((a) => a.addEventListener('pointerdown', () => {
    $$('.actionbar a').forEach((b) => b.classList.toggle('is-tapped', b === a));
  }));
  window.addEventListener('pageshow', () => $$('.actionbar a.is-tapped').forEach((b) => b.classList.remove('is-tapped')));

  /* ---- Year ---- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
