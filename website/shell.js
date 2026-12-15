/* Cognizant shared shell: mobile menu, sub-page accordions, colour theme picker,
   themed logos, app-only staff sign-in link, footer year. Used on every page. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;

  /* ---- Mobile menu ---- */
  var menuBtn = $('.sh-nav__menu'), sheet = $('#shSheet');
  function setMenu(open) {
    if (!sheet) return;
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn && sheet) {
    menuBtn.addEventListener('click', function () { setTheme(false); setMenu(sheet.hidden); });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    $$('.sh-acc__btn', sheet).forEach(function (b) {
      b.addEventListener('click', function () {
        var sub = document.getElementById(b.getAttribute('aria-controls'));
        var open = sub.hidden;
        sub.hidden = !open;
        b.setAttribute('aria-expanded', String(open));
      });
    });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }

  /* ---- Colour themes (remembered on this device; Ivory & Ember is the default) ---- */
  var THEMES = [
    { id: 'ivory', name: 'Ivory & Ember', note: 'Light: ivory, sand, logo orange', c: ['#F7F2E8', '#EADFCB', '#A3340A'], meta: '#F7F2E8', logo: 'logo-clear' },
    { id: 'cyan', name: 'Midnight Cyan', note: 'Midnight, slate, cyan', c: ['#080B14', '#171F30', '#35D6E8'], meta: '#080B14', logo: 'logo-cyan' },
    { id: 'amethyst', name: 'Royal Amethyst & Gold', note: 'Deep violet, plum, gold', c: ['#0E0B1F', '#221B3D', '#F5B942'], meta: '#0E0B1F', logo: 'logo-amethyst' },
    { id: 'oxblood', name: 'Oxblood & Champagne', note: 'Wine, mahogany, champagne', c: ['#14090C', '#2B161C', '#F0C08E'], meta: '#14090C', logo: 'logo-oxblood' },
  ];
  var tBtn = $('.sh-theme__btn'), tPanel = $('#shThemes');
  function setTheme(open) {
    if (!tPanel) return;
    tPanel.hidden = !open;
    tBtn.setAttribute('aria-expanded', String(open));
  }
  function current() { return root.dataset.theme || 'cyan'; }
  function apply(id) {
    var t = THEMES.filter(function (x) { return x.id === id; })[0] || THEMES[0];
    if (t.id === 'cyan') delete root.dataset.theme; else root.dataset.theme = t.id;
    try { localStorage.setItem('cg-lp-theme', t.id); } catch (_) { /* private mode */ }
    var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', t.meta);
    $$('img.js-logo').forEach(function (i) { i.src = 'images/' + t.logo + '.png'; });
    $$('.sh-theme__opt').forEach(function (o) { o.setAttribute('aria-checked', String(o.dataset.id === t.id)); });
  }
  if (tBtn && tPanel) {
    THEMES.forEach(function (t) {
      var o = document.createElement('button');
      o.type = 'button'; o.className = 'sh-theme__opt'; o.setAttribute('role', 'radio'); o.dataset.id = t.id;
      o.innerHTML = '<span class="sh-sw" aria-hidden="true">' + t.c.map(function (x) { return '<i style="background:' + x + '"></i>'; }).join('') + '</span><span>' + t.name + '<small>' + t.note + '</small></span>';
      o.addEventListener('click', function () {
        apply(t.id);
        setTimeout(function () { setTheme(false); tBtn.focus({ preventScroll: true }); }, 180); // close once picked
      });
      tPanel.appendChild(o);
    });
    $$('.sh-theme__opt').forEach(function (o) { o.setAttribute('aria-checked', String(o.dataset.id === current())); });
    tBtn.addEventListener('click', function (e) { e.stopPropagation(); setMenu(false); setTheme(tPanel.hidden); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.sh-theme')) setTheme(false); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); setTheme(false); } });

  /* ---- Enquire Now: go straight to the form and put the cursor in "Student name" ----
     The field is focused inside the tap itself, so phones open the keyboard right away. */
  function enquiryForm() { return $('#lpForm') || $('#enquiryForm'); }
  function goToForm(smooth) {
    var form = enquiryForm();
    if (!form) return false;
    var field = (form.elements && form.elements.student_name) || $('input:not([type="hidden"]):not([tabindex="-1"])', form);
    var nav = $('#shNav');
    var target = function () { return Math.max(0, form.getBoundingClientRect().top + window.pageYOffset - (nav ? nav.getBoundingClientRect().height : 80) - 12); };
    if (field) { try { field.focus({ preventScroll: true }); } catch (_) { field.focus(); } }
    window.scrollTo({ top: target(), behavior: smooth ? 'smooth' : 'auto' });
    // pictures loading above the form can push it down while scrolling: re-check once settled
    var touched = false, onTouch = function () { touched = true; };
    window.addEventListener('touchstart', onTouch, { once: true, passive: true });
    window.addEventListener('wheel', onTouch, { once: true, passive: true });
    [900, 1800].forEach(function (ms) {
      setTimeout(function () { if (!touched && Math.abs(window.pageYOffset - target()) > 8) window.scrollTo({ top: target(), behavior: 'smooth' }); }, ms);
    });
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hash !== '#enquire' || a.pathname.replace(/\/$/, '/index.html') !== location.pathname.replace(/\/$/, '/index.html')) return;
    if (!enquiryForm()) return;
    e.preventDefault();
    setMenu(false);
    if (location.hash !== '#enquire') history.pushState(null, '', '#enquire');
    goToForm(true);
  });
  if (location.hash === '#enquire' && enquiryForm()) {
    var arrive = function () { goToForm(false); };
    if (document.readyState === 'complete') setTimeout(arrive, 0); else window.addEventListener('load', function () { setTimeout(arrive, 0); }, { once: true });
  }

  /* ---- Android app only: staff sign-in link in the footer ---- */
  if (navigator.userAgent.indexOf('CognizantApp/') !== -1) {
    var fb = $('.sh-foot__bottom nav');
    if (fb) { var a = document.createElement('a'); a.href = 'app://staff'; a.className = 'sh-staff'; a.textContent = 'Staff sign-in'; fb.appendChild(a); }
  }

  /* ---- Year ---- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
