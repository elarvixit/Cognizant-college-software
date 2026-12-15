// Shared page shell for every page (homepage and inner pages): theme start-up script,
// pill header with dropdowns + theme button, footer, and the mobile Call / Enquire dock.
// Styles: website/shell.css. Behaviour: website/shell.js.
const TEL1 = 'tel:+918096651111', TEL2 = 'tel:+918096671111';
const MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Ramnagar+80+Feet+Road+Ayyappa+Swamy+Temple+Anantapur';

const ICONS = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
};
const sic = (n) => `<svg class="sh-i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

// Default theme is Ivory & Ember. "cyan" is the original Midnight Cyan (the :root values).
const LOGOS = { cyan: 'logo-cyan', amethyst: 'logo-amethyst', oxblood: 'logo-oxblood', ivory: 'logo-clear' };
const THEME_META = { cyan: '#080B14', amethyst: '#0E0B1F', oxblood: '#14090C', ivory: '#F7F2E8' };

/** Goes in <head> before any stylesheet: picks the theme before the page paints. */
const headScript = () => `<meta name="theme-color" content="#F7F2E8" />
  <script>(function(){var d=document.documentElement,t='ivory';d.classList.add('js');try{var q=new URLSearchParams(location.search).get('theme');if(q)localStorage.setItem('cg-lp-theme',q);t=localStorage.getItem('cg-lp-theme')||'ivory'}catch(e){}if(!${JSON.stringify(LOGOS)}[t])t='ivory';if(t!=='cyan')d.dataset.theme=t;var m=${JSON.stringify(THEME_META)};document.querySelector('meta[name="theme-color"]').setAttribute('content',m[t]);window.__cgLogo=function(){var n=${JSON.stringify(LOGOS)}[d.dataset.theme||'cyan'];document.querySelectorAll('img.js-logo').forEach(function(i){i.src='images/'+n+'.png'})}})()</script>`;

const logo = (h) => `<img class="js-logo" src="images/logo-clear.png" alt="Cognizant – Institute for NEET and JEE" width="1200" height="408"${h ? ` style="height:${h}px"` : ''} />`;

/**
 * nav: [{ label, href, key, sub: [[key, label, href], ...] }]
 * active: key of the current page (inner pages); home: href of the homepage logo link.
 */
function header({ nav, active = '', home = 'index.html', enquire = 'contact.html#enquire' }) {
  const isOn = (n) => n.key === active || (n.sub && n.sub.some(([k]) => k === active));
  const cur = (k) => (k === active ? ' aria-current="page" class="is-active"' : '');
  const desk = nav.map((n) => {
    if (!n.sub) return `<a href="${n.href}"${n.key === active ? ' aria-current="page" class="is-active"' : ''}>${n.label}</a>`;
    return `<div class="sh-dd"><a href="${n.href}"${isOn(n) ? ' class="is-active"' : ''}>${n.label}${sic('chev')}</a>`
      + `<div class="sh-dd__menu">${n.sub.map(([k, l, h]) => `<a href="${h}"${cur(k)}>${l}</a>`).join('')}</div></div>`;
  }).join('');
  const sheet = nav.map((n, i) => {
    const link = `<a href="${n.href}"${isOn(n) ? ' class="is-active"' : ''}>${n.label}</a>`;
    if (!n.sub) return link;
    return `<div class="sh-acc">${link}<button type="button" class="sh-acc__btn" aria-expanded="false" aria-controls="shSub${i}" aria-label="Show ${n.label} pages">${sic('chev')}</button>`
      + `<div class="sh-acc__sub" id="shSub${i}" hidden>${n.sub.map(([k, l, h]) => `<a href="${h}"${cur(k)}>${l}</a>`).join('')}</div></div>`;
  }).join('');
  return `<header class="sh-nav" id="shNav">
    <div class="sh-wrap sh-nav__in">
      <a class="sh-brand" href="${home}" aria-label="Cognizant – Institute for NEET and JEE, home">${logo()}<script>__cgLogo()</script></a>
      <nav class="sh-links" aria-label="Main">${desk}</nav>
      <div class="sh-theme">
        <button class="sh-theme__btn" type="button" aria-expanded="false" aria-controls="shThemes" aria-label="Change colour theme" title="Colour theme"><span class="sh-theme__dot" aria-hidden="true"></span></button>
        <div class="sh-theme__panel" id="shThemes" role="radiogroup" aria-label="Colour theme" hidden><p>Colour themes</p></div>
      </div>
      <a class="sh-btn sh-btn--cta sh-nav__cta" href="${enquire}">Enquire Now</a>
      <button class="sh-nav__menu" type="button" aria-expanded="false" aria-controls="shSheet" aria-label="Open menu">${sic('menu')}</button>
    </div>
    <div class="sh-sheet" id="shSheet" hidden>
      ${sheet}
      <a class="sh-btn sh-btn--cta" href="${enquire}">Enquire Now</a>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="sh-foot">
    <div class="sh-wrap sh-foot__grid">
      <div class="sh-foot__brand">
        ${logo()}<script>__cgLogo()</script>
        <p>Cognizant was founded in 2022 by Mr. S V Ratnakar Prasad, an acclaimed IIT Mathematics Professor.</p>
      </div>
      <div>
        <h2>Programmes</h2>
        <ul><li><a href="meta-morph.html">Meta Morph</a></li><li><a href="eagle-eye.html">Eagle Eye</a></li><li><a href="pyrric-victors.html">Pyrric Victors</a></li></ul>
      </div>
      <div>
        <h2>Useful links</h2>
        <ul><li><a href="results.html">Results</a></li><li><a href="admissions.html">Admissions</a></li><li><a href="campus-life.html">Campus Life</a></li><li><a href="gurus.html">Our Gurus</a></li><li><a href="updates.html">Updates</a></li><li><a href="career.html">Careers</a></li></ul>
      </div>
      <div>
        <h2>Reach us</h2>
        <ul><li><a href="${MAP}" target="_blank" rel="noopener">Ramnagar 80 Feet Road, Opp. to Ayyappa Swamy Temple, Anantapur</a></li><li><a href="${TEL1}">80966 51111</a>, <a href="${TEL2}">80966 71111</a></li></ul>
      </div>
    </div>
    <div class="sh-wrap sh-foot__bottom">
      <p>© <span id="year">2026</span> Cognizant – Institute for NEET and JEE, Anantapur.</p>
      <nav aria-label="Footer"><a href="about.html">About us</a><a href="chairman-message.html">Chairman Message</a><a href="contact.html">Contact us</a></nav>
    </div>
  </footer>`;
}

const dock = (enquire = 'contact.html#enquire') => `<div class="sh-dock" aria-label="Quick actions">
    <a class="sh-btn sh-btn--ghost" href="${TEL1}">${sic('phone')}Call</a>
    <a class="sh-btn sh-btn--cta" href="${enquire}">Enquire Now</a>
  </div>`;

// Same structure as the old site's menu: real pages, with sub-pages in dropdowns.
const NAV = [
  { key: 'home', label: 'Home', href: 'index.html' },
  { key: 'about', label: 'About Cognizant', href: 'about.html', sub: [
    ['about', 'About us', 'about.html'], ['mission', 'Mission and Vision', 'mission-vision.html'],
    ['chairman', 'Chairman Message', 'chairman-message.html'], ['updates', 'Updates', 'updates.html'], ['career', 'Career', 'career.html'],
  ] },
  { key: 'programs', label: 'Programmes', href: 'programs.html', sub: [
    ['metamorph', 'M² (Meta Morph)', 'meta-morph.html'], ['eagleeye', 'E² (Eagle Eye)', 'eagle-eye.html'], ['pv', 'PV (Pyrric Victors)', 'pyrric-victors.html'],
  ] },
  { key: 'why', label: 'Why Cognizant', href: 'why-cognizant.html', sub: [
    ['quality', 'The Quality', 'the-quality.html'], ['winning', 'Winning Process', 'winning-process.html'],
    ['system', 'Cognizant System', 'cognizant-system.html'], ['campus', 'Campus Life', 'campus-life.html'],
  ] },
  { key: 'gurus', label: 'Our Gurus', href: 'gurus.html' },
  { key: 'results', label: 'Results', href: 'results.html' },
  { key: 'admissions', label: 'Admissions', href: 'admissions.html' },
];

module.exports = { headScript, header, footer, dock, NAV };
