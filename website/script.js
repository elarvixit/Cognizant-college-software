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

  /* ---- Mobile action bar: the highlight follows the button you tap ---- */
  $$('.actionbar a').forEach((a) => a.addEventListener('pointerdown', () => {
    $$('.actionbar a').forEach((b) => b.classList.toggle('is-tapped', b === a));
  }));
  window.addEventListener('pageshow', () => $$('.actionbar a.is-tapped').forEach((b) => b.classList.remove('is-tapped')));

  /* ---- Year ---- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
