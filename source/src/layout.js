// Shared page shell: <head>, header, footer, mobile action bar, icon sprite.
const PHONE1 = '+918096651111';
const PHONE2 = '+918096671111';
const MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=Ramnagar+80+Feet+Road+Ayyappa+Swamy+Temple+Anantapur';
const LOGO = 'images/logo.png';
const RESULTS = 'images/results-jee-advanced-2026.jpg';        // full size, used in the popup
const RESULTS_SM = 'images/results-jee-advanced-2026-720.jpg'; // lighter copy for cards

const icon = (name, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

const NAV = [
  { key: 'home', label: 'Home', href: 'index.html' },
  { key: 'about', label: 'About Cognizant', href: 'about.html', sub: [
    ['about', 'About us', 'about.html'],
    ['mission', 'Mission and Vision', 'mission-vision.html'],
    ['chairman', 'Chairman Message', 'chairman-message.html'],
    ['updates', 'Updates', 'updates.html'],
    ['career', 'Career', 'career.html'],
  ] },
  { key: 'programs', label: 'Programs', href: 'programs.html', sub: [
    ['metamorph', 'M² (Meta Morph)', 'meta-morph.html'],
    ['eagleeye', 'E² (Eagle Eye)', 'eagle-eye.html'],
    ['pv', 'PV (Pyrric Victors)', 'pyrric-victors.html'],
  ] },
  { key: 'why', label: 'Why Cognizant', href: 'why-cognizant.html', sub: [
    ['quality', 'The Quality', 'the-quality.html'],
    ['winning', 'Winning Process', 'winning-process.html'],
    ['system', 'Cognizant System', 'cognizant-system.html'],
    ['campus', 'Campus Life', 'campus-life.html'],
  ] },
  { key: 'gurus', label: 'Our Gurus', href: 'gurus.html' },
  { key: 'results', label: 'Results', href: 'results.html' },
  { key: 'admissions', label: 'Admissions', href: 'admissions.html' },
];

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-chev-r" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>
    <symbol id="i-chev-l" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>
    <symbol id="i-flask" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-vector" viewBox="0 0 24 24"><path d="M4 20 20 4M20 4h-7M20 4v7"/><circle cx="4" cy="20" r="1.5"/></symbol>
    <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M8.2 13 7 22l5-3 5 3-1.2-9"/></symbol>
    <symbol id="i-trophy" viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></symbol>
    <symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2V10Z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>
    <symbol id="i-map" viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></symbol>
    <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z"/></symbol>
    <symbol id="i-quote" viewBox="0 0 24 24"><path d="M3 21c3 0 7-1 7-8V5H3v7h4c0 4-2 6-4 6v3ZM14 21c3 0 7-1 7-8V5h-7v7h4c0 4-2 6-4 6v3Z"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></symbol>
    <symbol id="i-building" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></symbol>
    <symbol id="i-brain" viewBox="0 0 24 24"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2ZM14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2Z"/></symbol>
    <symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></symbol>
    <symbol id="i-briefcase" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></symbol>
    <symbol id="i-mic" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></symbol>
  </svg>`;

function navHtml(active) {
  const items = NAV.map((n) => {
    const isActive = n.key === active || (n.sub && n.sub.some(([k]) => k === active));
    const cur = (k) => (k === active ? ' aria-current="page" class="is-active"' : '');
    if (!n.sub) return `<li><a href="${n.href}"${n.key === active ? ' aria-current="page" class="is-active"' : ''}>${n.label}</a></li>`;
    return `<li class="has-sub">
            <a href="${n.href}"${isActive ? ' class="is-active"' : ''}>${n.label}</a>
            <button class="sub-toggle" aria-expanded="false" aria-label="Open ${n.label} submenu">${icon('chev')}</button>
            <ul class="sub">
              ${n.sub.map(([k, l, h]) => `<li><a href="${h}"${cur(k)}>${l}</a></li>`).join('\n              ')}
            </ul>
          </li>`;
  }).join('\n          ');
  return items;
}

/** Compact hero used at the top of every inner page. */
function pageHero({ eyebrow, title, lead, crumbs = [] }) {
  const trail = [['Home', 'index.html'], ...crumbs];
  return `<section class="page-hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="container page-hero__inner">
        <nav class="crumbs" aria-label="Breadcrumb">
          <ol>
            ${trail.map(([l, h]) => `<li><a href="${h}">${l}</a>${icon('chev-r')}</li>`).join('\n            ')}
            <li aria-current="page">${title}</li>
          </ol>
        </nav>
        ${eyebrow ? `<span class="eyebrow eyebrow--light">${eyebrow}</span>` : ''}
        <h1>${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
      </div>
    </section>`;
}

/** Closing call-to-action band shared by inner pages. */
const ctaBand = (title = 'Ready to begin your NEET / JEE journey?', text = 'Visit the campus or call us to talk to our team about admissions.') => `
    <section class="section section--tight">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>${title}</h2>
            <p>${text}</p>
          </div>
          <div class="cta-band__actions">
            <a href="tel:${PHONE1}" class="btn btn--dark">${icon('phone')}Call 80966 51111</a>
            <a href="contact.html" class="btn btn--light">Contact us ${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </section>`;

function layout({ title, description, active, body, modal = false }) {
  const fullTitle = active === 'home' ? 'Cognizant – Institute for NEET and JEE, Anantapur' : `${title} – Cognizant, Institute for NEET and JEE`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${fullTitle}</title>
  <meta name="description" content="${description}" />
  <meta name="theme-color" content="#0b1530" />
  <link rel="icon" href="images/favicon-32.jpg" sizes="32x32" />
  <link rel="apple-touch-icon" href="images/apple-touch-icon.jpg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
  <script>try{var c=localStorage.getItem('cg-palette-css'),p=localStorage.getItem('cg-palette');if(c&&p&&p!=='default'){var t=document.createElement('style');t.id='paletteVars';t.textContent=c;document.head.appendChild(t)}var fc=localStorage.getItem('cg-font-css'),fh=localStorage.getItem('cg-font-href');if(fc&&fh){var k=document.createElement('link');k.rel='stylesheet';k.href=fh;document.head.appendChild(k);var u=document.createElement('style');u.id='fontVars';u.textContent=fc;document.head.appendChild(u)}}catch(e){}</script>
</head>
<body>
  <!-- Generated by build.js from src/ – edit the files in src/, not this file. -->
  <a class="skip-link" href="#main">Skip to content</a>
  ${SPRITE}

  <div class="topbar">
    <div class="container topbar__inner">
      <a href="tel:${PHONE1}" class="topbar__item">${icon('phone')}+91 80966 51111, 80966 71111</a>
      <span class="topbar__item">${icon('pin')}Ramnagar 80 Feet Road, Near Ayyappaswamy Temple, Anantapur</span>
    </div>
  </div>

  <header class="header" id="header">
    <div class="container header__inner">
      <a href="index.html" class="brand" aria-label="Cognizant home">
        <img src="${LOGO}" alt="Cognizant – Institute for NEET and JEE" width="189" height="56" />
      </a>

      <nav class="nav" id="nav" aria-label="Main">
        <ul class="nav__list">
          ${navHtml(active)}
        </ul>
        <div class="nav__mobile-cta">
          <a href="tel:${PHONE1}" class="btn btn--primary btn--block">${icon('phone')}Call 80966 51111</a>
          <a href="tel:${PHONE2}" class="btn btn--ghost btn--block">Call 80966 71111</a>
        </div>
      </nav>

      <div class="header__actions">
        <div class="theme">
          <button class="theme__btn" id="themeBtn" type="button" aria-label="Colour palette" aria-expanded="false" aria-controls="themePanel"><span class="theme__dot" aria-hidden="true"></span></button>
          <div class="theme__panel" id="themePanel" role="dialog" aria-label="Choose a colour palette" hidden></div>
        </div>
        <a href="contact.html#enquire" class="btn btn--primary btn--sm header__cta">Enquire</a>
        <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
          ${icon('menu', 'ico--lg')}
        </button>
      </div>
    </div>
  </header>
  <div class="scrim" id="scrim" hidden></div>

  <main id="main">
${body}
  </main>

  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="${LOGO}" alt="Cognizant" width="170" height="50" />
        <p>Cognizant was founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor.</p>
      </div>
      <div>
        <h4>Programs</h4>
        <ul>
          <li><a href="meta-morph.html">Meta Morph</a></li>
          <li><a href="eagle-eye.html">Eagle Eye</a></li>
          <li><a href="pyrric-victors.html">Pyrric Victors</a></li>
        </ul>
      </div>
      <div>
        <h4>Useful links</h4>
        <ul>
          <li><a href="results.html">Results</a></li>
          <li><a href="admissions.html">Admissions</a></li>
          <li><a href="campus-life.html">Campus Life</a></li>
          <li><a href="gurus.html">Our Gurus</a></li>
          <li><a href="updates.html">Updates</a></li>
          <li><a href="career.html">Careers</a></li>
        </ul>
      </div>
      <div>
        <h4>Reach us</h4>
        <ul>
          <li>Ramnagar 80 Feet Road, Opp. to Ayyappa Swamy Temple, Anantapur</li>
          <li><a href="tel:${PHONE1}">80966 51111</a>, <a href="tel:${PHONE2}">80966 71111</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer__bottom">
      <p>© <span id="year">2026</span> Cognizant. All rights reserved.</p>
      <nav aria-label="Footer">
        <a href="about.html">About us</a>
        <a href="chairman-message.html">Chairman Message</a>
        <a href="contact.html">Contact us</a>
      </nav>
    </div>
  </footer>

  <div class="actionbar" role="navigation" aria-label="Quick actions">
    <a href="index.html"${active === 'home' ? ' aria-current="page"' : ''}>${icon('home')}Home</a>
    <a href="programs.html"${['programs', 'metamorph', 'eagleeye', 'pv'].includes(active) ? ' aria-current="page"' : ''}>${icon('layers')}Programs</a>
    <a href="contact.html#enquire" class="actionbar__main"${active === 'contact' ? ' aria-current="page"' : ''}>${icon('mail')}Enquire</a>
  </div>
${modal ? `
  <dialog class="modal" id="resultsModal" aria-label="JEE Advanced 2026 results">
    <button class="modal__close" id="closeModal" aria-label="Close">${icon('close', 'ico--lg')}</button>
    <img src="${RESULTS}" alt="Cognizant JEE Advanced 2026 results poster" />
  </dialog>
` : ''}
  <script src="config.js" defer></script>
  <script src="script.js" defer></script>
</body>
</html>
`;
}

module.exports = { layout, pageHero, ctaBand, icon, PHONE1, PHONE2, MAPS, LOGO, RESULTS, RESULTS_SM };
